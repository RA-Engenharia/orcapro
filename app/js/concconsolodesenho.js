/* =====================================================================
 * concconsolodesenho.js — desenhos (SVG) do consolo curto e do dente Gerber: elevação com a armadura e planta do
 * tirante. Motor PURO (ES5): recebe o resultado do ConcConsolo. Cotas em cm.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", ACO = "#c0392b", COST = "#2c6e9b", EST = "#2e7d32", CONC = "#e9ecef";
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function cotaV(y1, y2, x, s) { return linha(x, y1, x, y2, CINZA) + linha(x - 4, y1, x + 4, y1, CINZA) + linha(x - 4, y2, x + 4, y2, CINZA) + '<text transform="translate(' + r1(x - 4) + "," + r1((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + s + "</text>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }

  function caminho(pts, P, cor, esp) { return '<polyline points="' + pts.map(function (p) { var q = P(p); return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="none" stroke="' + cor + '" stroke-width="' + (esp || 1.4) + '"/>'; }

  function elevacao(res) {
    var g = res.geo, ger = res.tipo === "gerber", W = 560;
    var atras = ger ? Math.max(g.hv, -res.detalhe.posicoes[0].pontos[res.detalhe.posicoes[0].pontos.length - 1][0] + 10) : g.hp + 10;
    var alt = ger ? g.hv : g.h + 30, k = Math.min(380 / (atras + g.lc), 300 / alt), x0 = 90 + atras * k, base = 40 + alt * k;
    function P(p) { return [x0 + p[0] * k, base - p[1] * k]; }
    var c = "";
    if (ger) {
      c += poli([P([-atras, 0]), P([0, 0]), P([0, g.yBase]), P([g.lc, g.yBase]), P([g.lc, g.hv]), P([-atras, g.hv])], CONC, "#1d2733", 1.4);
      c += poli([P([g.a - g.lp / 2, g.yBase]), P([g.a + g.lp / 2, g.yBase]), P([g.a + g.lp / 2, g.yBase - 2]), P([g.a - g.lp / 2, g.yBase - 2])], "#4a4f57", "#1d2733");
    } else {
      c += poli([P([-g.hp, -20]), P([0, -20]), P([0, g.h + 30]), P([-g.hp, g.h + 30])], "#dfe3e8", "#1d2733", 1.2);
      c += poli([P([0, 0]), P([g.lc, g.h - g.he]), P([g.lc, g.h]), P([0, g.h])], CONC, "#1d2733", 1.4);
      c += poli([P([g.a - g.lp / 2, g.h]), P([g.a + g.lp / 2, g.h]), P([g.a + g.lp / 2, g.h + 2]), P([g.a - g.lp / 2, g.h + 2])], "#4a4f57", "#1d2733");
    }
    var tir = res.detalhe.posicoes[0].pontos, meio = tir.slice(0, Math.ceil(tir.length / 2));
    c += caminho(meio, P, ACO, 2.2);
    res.costuraLinhas.forEach(function (q) { c += linha(P([res.detalhe.posicoes[1].pontos[0][0], q.y])[0], P([0, q.y])[1], P([q.xf, q.y])[0], P([0, q.y])[1], COST, 1); });
    res.estribos.linhas.forEach(function (e) { c += caminho([e[0], e[1]], P, EST, 1); });
    if (res.suspensao) res.detalhe.posicoes[3].copias.forEach(function (d) { c += caminho([res.detalhe.posicoes[3].pontos[0], res.detalhe.posicoes[3].pontos[1]].map(function (p) { return [p[0] + d[0], p[1], 0]; }), P, "#8e44ad", 1.6); });
    var seta = ger ? [P([g.a, g.yBase - 18]), P([g.a, g.yBase - 3])] : [P([g.a, g.h + 22]), P([g.a, g.h + 3])];
    c += linha(seta[0][0], seta[0][1], seta[1][0], seta[1][1], "#d93025", 2) + poli([[seta[1][0], seta[1][1]], [seta[1][0] - 4, seta[1][1] + (ger ? 8 : -8)], [seta[1][0] + 4, seta[1][1] + (ger ? 8 : -8)]], "#d93025", "#d93025");
    c += texto(seta[0][0] + 6, seta[0][1] + (ger ? 10 : 0), "V = " + fmt(res.Vk, 0) + " kN", ' text-anchor="start"');
    var pe = ger ? base : base + 20 * k;   /* o pé do desenho (o toco do pilar desce 20 cm) */
    c += cotaH(x0, P([g.a, 0])[0], 24, "a = " + fmt(g.a, 1)) + cotaH(x0, P([g.lc, 0])[0], pe + 22, fmt(g.lc, 0));
    c += cotaV(P([0, g.yBase + g.h])[1], P([0, g.yBase])[1], P([g.lc, 0])[0] + 22, "h = " + fmt(g.h, 0));
    if (ger) c += cotaV(P([0, g.hv])[1], P([0, 0])[1], 40, "hv = " + fmt(g.hv, 0));
    c += texto(W / 2, pe + 44, "Tirante " + res.tirante.n + " pernas Ø" + fmt(res.tirante.phi, res.tirante.phi % 1 ? 1 : 0) + " · costura " + res.costura.n + " U Ø" + fmt(res.costura.phi, res.costura.phi % 1 ? 1 : 0) +
      (res.suspensao ? " · suspensão " + res.suspensao.n + " Ø" + fmt(res.suspensao.phi, res.suspensao.phi % 1 ? 1 : 0) : ""));
    return svg(W, pe + 54, c, ger ? "Elevação do dente Gerber" : "Elevação do consolo");
  }

  function planta(res) {
    var g = res.geo, pos = res.detalhe.posicoes[0], W = 560, xi = pos.pontos[0][0];
    var comp = g.lc - Math.min(xi, -g.hp), k = Math.min(380 / comp, 200 / g.b), x0 = 90 - Math.min(xi, -g.hp) * k, cy = 30 + g.b * k / 2;
    function P(p) { return [x0 + p[0] * k, cy + p[2] * k]; }
    var c = poli([[x0, cy - g.b / 2 * k], [x0 + g.lc * k, cy - g.b / 2 * k], [x0 + g.lc * k, cy + g.b / 2 * k], [x0, cy + g.b / 2 * k]], CONC, "#1d2733", 1.4);
    pos.copias.forEach(function (d) { c += caminho(pos.pontos.filter(function (p) { return p[1] === pos.pontos[1][1]; }).map(function (p) { return [p[0], p[1], p[2] + d[2]]; }), P, ACO, 2); });
    c += poli([P([g.a - g.lp / 2, 0, -g.bp / 2]), P([g.a + g.lp / 2, 0, -g.bp / 2]), P([g.a + g.lp / 2, 0, g.bp / 2]), P([g.a - g.lp / 2, 0, g.bp / 2])], "none", "#4a4f57", 1.2);
    c += cotaV(cy - g.b / 2 * k, cy + g.b / 2 * k, x0 + g.lc * k + 22, "b = " + fmt(g.b, 0));
    c += texto(W / 2, cy + g.b / 2 * k + 24, "PLANTA — laços do tirante e placa de apoio " + fmt(g.lp, 0) + " × " + fmt(g.bp, 0));
    return svg(W, cy + g.b / 2 * k + 34, c, "Planta do tirante");
  }

  function figuras(res) { return [{ titulo: "Elevação", svg: elevacao(res) }, { titulo: "Planta do tirante", svg: planta(res) }]; }

  var ConcConsoloDesenho = { figuras: figuras, elevacao: elevacao, planta: planta };
  global.ConcConsoloDesenho = ConcConsoloDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcConsoloDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
