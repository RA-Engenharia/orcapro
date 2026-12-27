/* =====================================================================
 * fundblocodesenho.js — desenhos (SVG) do bloco sobre estacas calculado: planta (cargas nas estacas, tirantes) e corte
 * (bielas e ângulo). Motor PURO (ES5): recebe o resultado do FundBloco. Cotas em cm, tudo vem do cálculo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", ACO = "#c0392b", CONC = "#e9ecef", BIELA = "#1b4f8a";
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function circ(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function cotaV(y1, y2, x, s) { return linha(x, y1, x, y2, CINZA) + linha(x - 4, y1, x + 4, y1, CINZA) + linha(x - 4, y2, x + 4, y2, CINZA) + '<text transform="translate(' + r1(x - 4) + "," + r1((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + s + "</text>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function barrasDe(p) { return p.barras || p.copias.map(function (c) { return p.pontos.map(function (v) { return [v[0] + c[0], v[1] + c[1], v[2] + c[2]]; }); }); }

  function planta(res) {
    var d = res.dims, k = 340 / Math.max(d.Bx, d.Wz), W = d.Bx * k + 120, H = d.Wz * k + 80, ox = 70 + d.Bx * k / 2, oy = 20 + d.Wz * k / 2;
    function P(x, z) { return [ox + x * k, oy + z * k]; }
    var c = poli([P(-d.Bx / 2, -d.Wz / 2), P(d.Bx / 2, -d.Wz / 2), P(d.Bx / 2, d.Wz / 2), P(-d.Bx / 2, d.Wz / 2)], CONC, "#1d2733", 1.4);
    res.estacas.forEach(function (e, i) { var p = P(e.u, e.w); c += circ(p[0], p[1], d.de / 2 * k, "none", CINZA); });
    res.detalhe.posicoes.forEach(function (p) {
      if (p.nome.indexOf("tirante") !== 0) return;
      barrasDe(p).forEach(function (b) { var a = P(b[1][0], b[1][2]), z = P(b[2][0], b[2][2]); c += linha(a[0], a[1], z[0], z[1], ACO, 0.8); });
    });
    c += poli([P(-d.ap / 2, -d.bp / 2), P(d.ap / 2, -d.bp / 2), P(d.ap / 2, d.bp / 2), P(-d.ap / 2, d.bp / 2)], "#8b97a5", "#1d2733", 1);
    res.estacas.forEach(function (e, i) { var p = P(e.u, e.w); c += '<rect x="' + r1(p[0] - 30) + '" y="' + r1(p[1] - 8) + '" width="60" height="15" rx="3" fill="#fff" stroke="' + CINZA + '" stroke-width="0.5"/>' + texto(p[0], p[1] + 3, "E" + (i + 1) + " " + fmt(e.R) + " kN"); });
    c += cotaH(P(-d.Bx / 2, 0)[0], P(d.Bx / 2, 0)[0], oy + d.Wz * k / 2 + 28, fmt(d.Bx));
    c += cotaV(P(0, -d.Wz / 2)[1], P(0, d.Wz / 2)[1], 36, fmt(d.Wz));
    c += texto(ox, oy + d.Wz * k / 2 + 46, "PLANTA — " + res.n + " estaca(s) Ø" + fmt(d.de) + ", e = " + fmt(d.e) + " cm");
    return svg(W, H + 16, c, "Planta do bloco");
  }

  /* corte pela direção A: as estacas e as bielas projetadas no plano x-y */
  function corte(res) {
    var d = res.dims, baixo = Math.min(60, d.de * 1.6), k = 340 / Math.max(d.Bx, 1.6 * (d.h + baixo)), W = d.Bx * k + 120, base = 30 + (d.h + 40) * k, ox = 60 + d.Bx * k / 2;
    function P(x, y) { return [ox + x * k, base - y * k]; }
    var c = "", us = {};
    res.estacas.forEach(function (e) { us[Math.round(e.u)] = 1; });
    Object.keys(us).forEach(function (u) { var x = +u; c += poli([P(x - d.de / 2, -baixo), P(x + d.de / 2, -baixo), P(x + d.de / 2, 5), P(x - d.de / 2, 5)], "#d9dde2", CINZA, 0.8); });
    c += poli([P(-d.Bx / 2, 0), P(d.Bx / 2, 0), P(d.Bx / 2, d.h), P(-d.Bx / 2, d.h)], "rgba(233,236,239,0.85)", "#1d2733", 1.4);
    c += poli([P(-d.ap / 2, d.h), P(d.ap / 2, d.h), P(d.ap / 2, d.h + 40), P(-d.ap / 2, d.h + 40)], "#dfe3e8", CINZA, 1);
    var yT = d.dL;
    Object.keys(us).forEach(function (u) {
      var x = +u; if (!x) return;
      var a = P(Math.sign(x) * d.ap / 4, d.h), b = P(x, yT); c += linha(a[0], a[1], b[0], b[1], BIELA, 2, ' stroke-dasharray="7 4"');
    });
    res.detalhe.posicoes.forEach(function (p) {
      if (p.nome.indexOf("tirante") !== 0) return;
      var b = barrasDe(p)[0]; if (Math.abs(b[1][0] - b[2][0]) < 1) return; /* tirante na outra direção: de lado vira um risco */ c += '<polyline points="' + b.map(function (v) { var q = P(v[0], v[1]); return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="none" stroke="' + ACO + '" stroke-width="2"/>';
    });
    if (res.biela) c += texto(ox, P(0, d.h / 2)[1], "α = " + fmt(res.biela.alfa, 1) + "°");
    c += cotaV(P(0, d.h)[1], P(0, 0)[1], 30, "h = " + fmt(d.h));
    c += cotaV(P(0, d.h - 0)[1], P(0, yT)[1], W - 28, "d = " + fmt(d.d));
    c += cotaH(P(-d.Bx / 2, 0)[0], P(d.Bx / 2, 0)[0], base + baixo * k + 22, fmt(d.Bx));
    c += texto(ox, base + baixo * k + 40, "CORTE na direção A — bielas (tracejado) e tirante (vermelho)");
    return svg(W, base + baixo * k + 50, c, "Corte do bloco");
  }

  var FundBlocoDesenho = { planta: planta, corte: corte };
  global.FundBlocoDesenho = FundBlocoDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundBlocoDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
