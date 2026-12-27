/* =====================================================================
 * fundsapatadesenho.js — desenhos (SVG) da sapata isolada calculada: planta, corte e pressão no solo.
 * Motor PURO (ES5): recebe o resultado do FundSapata e devolve texto SVG. Cotas em cm, tudo vem do cálculo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var AZUL = "#1b4f8a", CINZA = "#5f6b78", ACO = "#c0392b", ACO2 = "#8e44ad", CONC = "#e9ecef";

  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function caminho(pts, cor, esp) { return '<polyline points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="none" stroke="' + cor + '" stroke-width="' + (esp || 1.2) + '" stroke-linejoin="round"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function cotaV(y1, y2, x, s) { return linha(x, y1, x, y2, CINZA) + linha(x - 4, y1, x + 4, y1, CINZA) + linha(x - 4, y2, x + 4, y2, CINZA) + '<text transform="translate(' + r1(x - 4) + "," + r1((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + s + "</text>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }

  function copiasDe(p) { return p.barras || p.copias.map(function (c) { return p.pontos.map(function (v) { return [v[0] + c[0], v[1] + c[1], v[2] + c[2]]; }); }); }

  function planta(res) {
    var d = res.dims, A = d.A, B = d.B, k = 340 / Math.max(A, B), W = A * k + 120, H = B * k + 80, ox = 60 + A * k / 2, oy = 30 + B * k / 2;
    function P(x, z) { return [ox + x * k, oy + z * k]; }
    function ret(a, b, fill, st, esp) { return poli([P(-a / 2, -b / 2), P(a / 2, -b / 2), P(a / 2, b / 2), P(-a / 2, b / 2)], fill, st, esp); }
    var c = ret(A, B, CONC, "#1d2733", 1.4) + ret(d.ap + 6, d.bp + 6, "none", CINZA, 0.8);
    res.detalhe.posicoes.forEach(function (p) {
      if (p.id !== "N1" && p.id !== "N2") return;
      var cor = p.id === "N1" ? ACO : ACO2;
      copiasDe(p).forEach(function (b) { c += caminho(b.map(function (v) { return P(v[0], v[2]); }), cor, 0.8); });
    });
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { c += linha(P(0, 0)[0] + s[0] * d.ap / 2 * k, P(0, 0)[1] + s[1] * d.bp / 2 * k, P(0, 0)[0] + s[0] * (d.ap / 2 + 3) * k, P(0, 0)[1] + s[1] * (d.bp / 2 + 3) * k, CINZA, 0.6); });
    c += ret(d.ap, d.bp, "#8b97a5", "#1d2733", 1);
    c += cotaH(P(-A / 2, 0)[0], P(A / 2, 0)[0], oy + B * k / 2 + 28, "A = " + fmt(A));
    c += cotaV(P(0, -B / 2)[1], P(0, B / 2)[1], 30, "B = " + fmt(B));
    c += texto(ox, oy + B * k / 2 + 46, "PLANTA — pilar " + fmt(d.ap) + " × " + fmt(d.bp) + " cm");
    return svg(W, H + 20, c, "Planta da sapata");
  }

  function corte(res) {
    var d = res.dims, A = d.A, h = d.h, h0 = d.h0, ap = d.ap, k = 340 / Math.max(A, 2.2 * h), extra = 60;
    var W = A * k + 120, base = 30 + (h + extra) * k, ox = 60 + A * k / 2;
    function P(x, y) { return [ox + x * k, base - y * k]; }
    var mesa = 3, c = "";
    c += poli([P(-A / 2 - 5, 0), P(A / 2 + 5, 0), P(A / 2 + 5, -d.lastro), P(-A / 2 - 5, -d.lastro)], "#cfc6b8", "#7a6f60", 0.6);
    c += poli([P(-A / 2, 0), P(A / 2, 0), P(A / 2, h0), P(ap / 2 + mesa, h), P(-ap / 2 - mesa, h), P(-A / 2, h0)], CONC, "#1d2733", 1.4);
    c += poli([P(-ap / 2, h), P(ap / 2, h), P(ap / 2, h + extra), P(-ap / 2, h + extra)], "#dfe3e8", CINZA, 1);
    res.detalhe.posicoes.forEach(function (p) {
      var cs = copiasDe(p);
      if (p.id === "N1") c += caminho(cs[Math.floor(cs.length / 2)].map(function (v) { return P(v[0], v[1]); }), ACO, 2);
      else if (p.id === "N2") cs.forEach(function (b) { var v = b[Math.floor(b.length / 2)], q = P(v[0], v[1]); c += '<circle cx="' + r1(q[0]) + '" cy="' + r1(q[1]) + '" r="2.2" fill="' + ACO2 + '"/>'; });
      else if (p.id === "N3") cs.forEach(function (b) { c += caminho(b.map(function (v) { return P(v[0], Math.min(v[1], h + extra)); }), "#1d6b3f", 1.2); });
      else if (p.id === "N4") cs.forEach(function (b) { var y = b[0][1]; c += linha(P(-ap / 2 + 2.5, y)[0], P(0, y)[1], P(ap / 2 - 2.5, y)[0], P(0, y)[1], "#1d6b3f", 1); });
    });
    c += cotaH(P(-A / 2, 0)[0], P(A / 2, 0)[0], base + d.lastro * k + 22, fmt(A));
    c += cotaV(P(0, h)[1], P(0, 0)[1], 34, "h = " + fmt(h));
    c += cotaV(P(0, h0)[1], P(0, 0)[1], W - 28, "h0 = " + fmt(h0));
    c += texto(ox, base + d.lastro * k + 40, "CORTE na direção A — lastro de " + fmt(d.lastro) + " cm, cobrimento " + fmt(d.cob, 1) + " cm");
    return svg(W, base + d.lastro * k + 50, c, "Corte da sapata");
  }

  function pressao(res) {
    var d = res.dims, pr = res.solo.pressao, A = d.A, k = 340 / A, W = 460, ox = 230, y0 = 40, max = Math.max(res.solo.sigmaAdm, pr && pr.ok ? pr.max : res.solo.sigmaMed), ke = 110 / max;
    var c = linha(ox - A * k / 2, y0, ox + A * k / 2, y0, "#1d2733", 3), seg = [];
    if (pr && pr.ok) {
      var xs = [], i; for (i = 0; i <= 40; i++) xs.push(-pr.A / 2 + pr.A * i / 40);
      xs.forEach(function (x) { var s = Math.max(0, pr.a + pr.b * x); seg.push([ox + x * 100 * k, y0 + s * ke]); });
      c += poli([[ox - A * k / 2, y0]].concat(seg, [[ox + A * k / 2, y0]]), "rgba(214,137,16,0.35)", "#b9770e", 1);
      var sA = Math.max(0, pr.a - pr.b * pr.A / 2), sB = Math.max(0, pr.a + pr.b * pr.A / 2);
      c += texto(ox - A * k / 2, y0 + sA * ke + 14, fmt(sA) + " kPa") + texto(ox + A * k / 2, y0 + sB * ke + 14, fmt(sB) + " kPa");
    }
    c += linha(ox - A * k / 2 - 8, y0 + res.solo.sigmaAdm * ke, ox + A * k / 2 + 8, y0 + res.solo.sigmaAdm * ke, "#c0392b", 1, ' stroke-dasharray="6 4"');
    c += texto(ox, y0 + res.solo.sigmaAdm * ke + 14, "σadm = " + fmt(res.solo.sigmaAdm) + " kPa"); /* no meio: nas pontas estão os valores da pressão */
    c += texto(ox, 24, "Pressão no solo na direção A (média da faixa central), com Kmaj = " + fmt(res.solo.kmaj, 2));
    return svg(W, y0 + 110 + 36, c, "Pressão no solo");
  }

  var FundSapataDesenho = { planta: planta, corte: corte, pressao: pressao };
  global.FundSapataDesenho = FundSapataDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundSapataDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
