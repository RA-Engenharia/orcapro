/* =====================================================================
 * concreservatoriodesenho.js — corte com os empuxos e mapas de momento das paredes do reservatório (SVG). Motor PURO
 * (ES5): recebe o resultado do ConcReservatorio.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function ret(x, y, w, h, fill) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="#1d2733" stroke-width="0.8"/>'; }

  function corte(res) {
    var t = res.t / 100, tf = res.tf / 100, tc = res.tc / 100, Wt = res.a + 2 * t, Ht = res.H + tf + tc, k = Math.min(360 / Wt, 280 / (Ht + res.terra)), M = 110, Yt = 30 + res.terra * k;
    var W = Wt * k + 2 * M, Hh = Yt + Ht * k + 50, yf = Yt + (tc + res.H) * k, c = "";
    if (res.tipo === "enterrado") c += '<rect x="20" y="' + r1(Yt - res.terra * k) + '" width="' + r1(W - 40) + '" height="' + r1((Ht + res.terra) * k + 8) + '" fill="#efe6d2"/>';
    c += ret(M + t * k, yf - res.hw * k, res.a * k, res.hw * k, "#bcd8f2");
    c += ret(M, Yt, t * k, Ht * k, "#dbe2ea") + ret(M + (t + res.a) * k, Yt, t * k, Ht * k, "#dbe2ea") + ret(M + t * k, yf, res.a * k, tf * k, "#dbe2ea");
    if (tc) c += ret(M + t * k, Yt, res.a * k, tc * k, "#dbe2ea"); else c += ret(M + t * k, Yt, res.a * k, res.H * k - res.hw * k + 0.001, "#fff");
    /* empuxo da água sobre a parede esquerda, por dentro */
    var x0 = M + t * k, lp = Math.min(70, res.a * k / 3);
    c += '<polygon points="' + [r1(x0) + "," + r1(yf - res.hw * k), r1(x0) + "," + r1(yf), r1(x0 + lp) + "," + r1(yf)].join(" ") + '" fill="none" stroke="#1b4f8a" stroke-width="1.4"/>';
    c += texto(x0 + lp + 4, yf - 14, fmt(10 * res.hw, 1) + " kN/m²", ' text-anchor="start"');
    c += texto(M + (t + res.a / 2) * k, yf - res.hw * k / 2, "água " + fmt(res.hw, 2) + " m");
    if (res.apoio) c += ret(M - 2, Yt + Ht * k, t * k + 4, 16, "#8b97a6") + ret(M + (t + res.a) * k - 2, Yt + Ht * k, t * k + 4, 16, "#8b97a6");
    res.elementos.forEach(function (el) {
      if (!el.vp || el.lado !== "a") return; var y = yf - 5;
      c += '<line x1="' + r1(M + 4) + '" y1="' + r1(y) + '" x2="' + r1(M + Wt * k - 4) + '" y2="' + r1(y) + '" stroke="#c0392b" stroke-width="2.4"/>' + texto(M + Wt * k + 6, y + 4, "tirante " + el.vp.arm.n + " Ø" + fmt(el.vp.arm.phi, el.vp.arm.phi % 1 ? 1 : 0), ' text-anchor="start"');
    });
    if (res.na != null && res.tipo === "enterrado") { var yn = Yt - res.terra * k + res.na * k; c += '<line x1="20" y1="' + r1(yn) + '" x2="' + r1(M) + '" y2="' + r1(yn) + '" stroke="#1b4f8a" stroke-dasharray="6 3"/>' + texto(24, yn - 4, "N.A.", ' text-anchor="start"'); }
    c += texto(M + Wt * k / 2, Hh - 28, fmt(res.a, 2) + " × " + fmt(res.b, 2) + " × " + fmt(res.H, 2) + " m internos · " + fmt(res.volume * 1000, 0) + " litros");
    c += texto(M + Wt * k / 2, Hh - 10, "paredes " + fmt(res.t, 0) + " cm · fundo " + fmt(res.tf, 0) + " cm" + (res.tc ? " · tampa " + fmt(res.tc, 0) + " cm" : " · sem tampa"));
    return svg(W, Hh, c, "Corte do reservatório");
  }

  /* mapa da parede (água): azul = traciona por dentro, vermelho = por fora */
  function mapa(el, campo) {
    var n = el.mapa.n, v = el.mapa[campo], c = n + 1, max = 0, i, j;
    v.forEach(function (m) { max = Math.max(max, Math.abs(m)); });
    var k = Math.min(420 / el.L, 260 / el.H), W = el.L * k + 40, H = el.H * k + 56, out = "";
    var dx = el.L * k / n, dy = el.H * k / n;
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var m = (v[j * c + i] + v[j * c + i + 1] + v[(j + 1) * c + i] + v[(j + 1) * c + i + 1]) / 4, a = max ? Math.min(1, Math.abs(m) / max) : 0;
      var cor = m < 0 ? "rgb(" + Math.round(255 - 228 * a) + "," + Math.round(255 - 176 * a) + "," + Math.round(255 - 117 * a) + ")" : "rgb(" + Math.round(255 - 63 * a) + "," + Math.round(255 - 198 * a) + "," + Math.round(255 - 212 * a) + ")";
      out += '<rect x="' + r1(20 + i * dx) + '" y="' + r1(26 + (n - 1 - j) * dy) + '" width="' + r1(dx + 0.6) + '" height="' + r1(dy + 0.6) + '" fill="' + cor + '"/>';
    }
    out += '<rect x="20" y="26" width="' + r1(el.L * k) + '" height="' + r1(el.H * k) + '" fill="none" stroke="#1d2733"/>';
    out += texto(W / 2, 16, el.nome + " — momento " + (campo === "My" ? "vertical" : "horizontal") + " (máx. " + fmt(max, 2) + " kN·m/m)");
    out += texto(W / 2, H - 8, "azul: traciona por dentro · vermelho: por fora");
    return svg(W, H, out, "Mapa de momento");
  }

  function figuras(res) {
    var out = [{ titulo: "Corte com o empuxo da água", svg: corte(res) }];
    res.elementos.forEach(function (el) { if (el.tipo === "parede") { out.push({ titulo: el.nome + ": barras verticais", svg: mapa(el, "My") }); out.push({ titulo: el.nome + ": barras horizontais", svg: mapa(el, "Mx") }); } });
    return out;
  }

  var ConcReservatorioDesenho = { corte: corte, mapa: mapa, figuras: figuras };
  global.ConcReservatorioDesenho = ConcReservatorioDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcReservatorioDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
