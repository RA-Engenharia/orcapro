/* =====================================================================
 * fundradierdesenho.js — desenhos (SVG) do radier: planta com os pilares e mapas de cores da tensão no solo, do
 * recalque e dos momentos. Motor PURO (ES5): recebe o resultado do FundRadier. Medidas em m.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78";
  function linha(x1, y1, x2, y2, cor, esp) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"/>'; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function ret(x, y, w, h, fill, stroke) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '"' : "") + "/>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  /* azul (baixo) → amarelo → vermelho (alto) */
  function cor(t) {
    t = Math.max(0, Math.min(1, t));
    var a = [[43, 108, 176], [236, 201, 75], [197, 48, 48]], i = t < 0.5 ? 0 : 1, f = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    return "rgb(" + [0, 1, 2].map(function (k) { return Math.round(a[i][k] + (a[i + 1][k] - a[i][k]) * f); }).join(",") + ")";
  }

  function quadro(res, W) {
    var A = res.dims.A, B = res.dims.B, k = Math.min((W - 90) / A, 420 / B), x0 = 50, y0 = 14;
    return { k: k, W: W, H: y0 + B * k + 70, X: function (x) { return x0 + x * k; }, Y: function (y) { return y0 + (B - y) * k; }, x0: x0, y0: y0 };
  }
  function pilares(res, Q) {
    return res.pilares.map(function (p) { return ret(Q.X(p.x - p.ap / 200), Q.Y(p.y + p.bp / 200), p.ap / 100 * Q.k, p.bp / 100 * Q.k, "#3b4652", "#fff") + texto(Q.X(p.x), Q.Y(p.y + p.bp / 200) - 3, p.nome); }).join("");
  }
  function cotas(res, Q) {
    var A = res.dims.A, B = res.dims.B, yb = Q.Y(0) + 16;
    return linha(Q.X(0), yb, Q.X(A), yb, CINZA) + texto(Q.X(A / 2), yb - 3, "A = " + fmt(A, 2) + " m") + '<text transform="translate(' + r1(Q.X(0) - 10) + "," + r1(Q.Y(B / 2)) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">B = ' + fmt(B, 2) + " m</text>";
  }

  /* mapa de um valor por nó, pintado célula a célula pela média dos quatro cantos */
  function mapa(res, valor, titulo, un, casas) {
    var f = res.fem, Q = quadro(res, 640), c = f.nx + 1, vals = f.nos.map(valor), min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), s = "", i, j, dv = max - min || 1;
    for (j = 0; j < f.ny; j++) for (i = 0; i < f.nx; i++) {
      var m = (vals[j * c + i] + vals[j * c + i + 1] + vals[(j + 1) * c + i] + vals[(j + 1) * c + i + 1]) / 4;
      s += ret(Q.X(i * f.dx), Q.Y((j + 1) * f.dy), f.dx * Q.k + 0.6, f.dy * Q.k + 0.6, cor((m - min) / dv));
    }
    s += ret(Q.X(0), Q.Y(res.dims.B), res.dims.A * Q.k, res.dims.B * Q.k, "none", "#1d2733") + pilares(res, Q) + cotas(res, Q);
    var yl = Q.Y(0) + 30, xl = Q.X(0), larg = 220;
    for (i = 0; i < 44; i++) s += ret(xl + i * larg / 44, yl, larg / 44 + 0.5, 9, cor(i / 43));
    s += texto(xl, yl + 21, fmt(min, casas), ' text-anchor="start"') + texto(xl + larg, yl + 21, fmt(max, casas), ' text-anchor="end"') + texto(xl + larg + 14, yl + 9, titulo + " (" + un + ")", ' text-anchor="start"');
    return svg(Math.max(560, res.dims.A * Q.k + 90), Q.H, s, titulo);
  }

  function figuras(res) {
    return [{ titulo: "Tensão no solo", svg: mapa(res, function (o) { return o.p; }, "Tensão no solo", "kPa", 0) },
      { titulo: "Recalque", svg: mapa(res, function (o) { return o.w * 1000; }, "Recalque pelo kv", "mm", 2) },
      { titulo: "Momento na direção A", svg: mapa(res, function (o) { return o.Mx; }, "Momento Mx (positivo traciona embaixo)", "kN·m/m", 0) },
      { titulo: "Momento na direção B", svg: mapa(res, function (o) { return o.My; }, "Momento My (positivo traciona embaixo)", "kN·m/m", 0) }];
  }

  var FundRadierDesenho = { figuras: figuras, mapa: mapa, cor: cor };
  global.FundRadierDesenho = FundRadierDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundRadierDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
