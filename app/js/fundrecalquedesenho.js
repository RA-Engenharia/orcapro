/* =====================================================================
 * fundrecalquedesenho.js — desenhos (SVG) do recalque: perfil com as camadas, as sapatas e a curva do acréscimo de
 * tensão, e o recalque por camada. Motor PURO (ES5): recebe o resultado do FundRecalque.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", CORES = ["#efe3cf", "#e2cfae", "#d6bc91", "#c9a878", "#e8d9bd"];
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function ret(x, y, w, h, fill, stroke) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '"' : "") + "/>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }

  function perfil(res) {
    var W = 680, H = 400, total = res.Df + res.camadas.reduce(function (s, c) { return s + c.H; }, 0), ky = (H - 40) / total, y0 = 20;
    function Y(p) { return y0 + p * ky; }
    var s2 = res.sapatas[1], larg = (s2 ? res.dist + s2.B / 2 : res.sapatas[0].B / 2) + res.sapatas[0].B / 2, kx = Math.min(330 / (larg + 1), 90), x0 = 20 + (res.sapatas[0].B / 2 + 0.4) * kx, c = "", p = res.Df;
    c += ret(20, Y(0), 400, res.Df * ky, "#f6efe2");
    res.camadas.forEach(function (cm, i) { c += ret(20, Y(p), 400, cm.H * ky, CORES[i % CORES.length], "#b59a73"); c += texto(24, Y(p) + 13, "Es " + (cm.E > 0 ? fmt(cm.E, 1) + " MPa" : "-") + (cm.Cc > 0 ? " · Cc " + fmt(cm.Cc, 2) : ""), ' text-anchor="start"'); p += cm.H; });
    c += linha(20, Y(0), 420, Y(0), "#7d5a3c", 1.5);
    if (res.NA != null && res.NA < total) c += linha(20, Y(res.NA), 420, Y(res.NA), "#1b4f8a", 1, ' stroke-dasharray="6 4"') + texto(418, Y(res.NA) - 3, "NA " + fmt(res.NA, 1) + " m", ' text-anchor="end"');
    res.sapatas.forEach(function (s, i) {
      var x = x0 + s.x * kx;
      c += ret(x - s.B / 2 * kx, Y(res.Df) - 14, s.B * kx, 14, "#8b97a6", "#1d2733") + ret(x - 5, Y(0) - 8, 10, Y(res.Df) - 14 - Y(0) + 8, "#aab4c0", "#1d2733");
      /* o recalque vai junto do nome, acima do terreno: embaixo da sapata ele batia no texto da camada */
      c += texto(x, Y(0) - 11, "S" + (i + 1) + ": " + fmt(s.total, 1) + " mm");
    });
    /* curva Δσ sob o centro da primeira sapata */
    var s = res.sapatas[0], xg = 460, wg = 190, qm = Math.max(s.q, 1);
    c += linha(xg, Y(res.Df), xg, Y(total), CINZA) + linha(xg, Y(res.Df), xg + wg, Y(res.Df), CINZA) + texto(xg + wg / 2, Y(res.Df) - 6, "Δσ sob a S1 (0 a " + fmt(qm, 0) + " kPa)");
    var pts = s.perfil.map(function (q) { return r1(xg + wg * Math.min(1, q.ds / qm)) + "," + r1(Y(res.Df + q.z)); }).join(" ");
    c += '<polyline points="' + pts + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
    c += texto(W / 2, H - 4, "PERFIL — base a " + fmt(res.Df, 2) + " m, " + res.camadas.length + " camada(s)");
    return svg(W, H, c, "Perfil do terreno e recalque");
  }

  function porCamada(res) {
    var s = res.sapatas, W = 620, n = res.camadas.length, max = 1e-9, i, j;
    s.forEach(function (x) { x.camadas.forEach(function (c) { max = Math.max(max, c.imediato + c.adensamento); }); });
    var c = "", y = 20;
    for (i = 0; i < n; i++) {
      c += texto(10, y + 11, "Camada " + (i + 1) + " (" + fmt(s[0].camadas[i].de, 1) + "–" + fmt(s[0].camadas[i].ate, 1) + " m)", ' text-anchor="start"');
      for (j = 0; j < s.length; j++) {
        var k = s[j].camadas[i], wi = 330 * k.imediato / max, wa = 330 * k.adensamento / max;
        c += ret(170, y, wi, 13, "#1b4f8a") + ret(170 + wi, y, wa, 13, "#c0392b") + texto(176 + wi + wa, y + 11, (s.length > 1 ? "S" + (j + 1) + ": " : "") + fmt(k.imediato + k.adensamento, 1) + " mm", ' text-anchor="start"');
        y += 17;
      }
      y += 8;
    }
    c += ret(170, y, 12, 10, "#1b4f8a") + texto(188, y + 9, "imediato", ' text-anchor="start"') + ret(260, y, 12, 10, "#c0392b") + texto(278, y + 9, "adensamento", ' text-anchor="start"');
    return svg(W, y + 18, c, "Recalque por camada");
  }

  function figuras(res) { return [{ titulo: "Perfil e acréscimo de tensão", svg: perfil(res) }, { titulo: "Recalque por camada", svg: porCamada(res) }]; }

  var FundRecalqueDesenho = { figuras: figuras, perfil: perfil, porCamada: porCamada };
  global.FundRecalqueDesenho = FundRecalqueDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundRecalqueDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
