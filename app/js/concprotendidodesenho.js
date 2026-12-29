/* =====================================================================
 * concprotendidodesenho.js — desenhos (SVG) da viga/laje protendida: elevação com o traçado do cabo (altura em cada
 * décimo do vão, que é o que o armador marca) e seção no meio do vão e no apoio. Motor PURO (ES5). Medidas em cm.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", CABO = "#c0392b", ACO = "#2c6e9b", EST = "#2e7d32", CONC = "#e9ecef", TINTA = "#1d2733";
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="' + TINTA + '"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function ret(x, y, w, h, fill, stroke) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>'; }
  function bola(x, y, r, cor) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(Math.max(2, r)) + '" fill="' + cor + '"/>'; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }

  function elevacao(r) {
    var W = 710, x0 = 70, larg = 600, alt = Math.max(70, Math.min(140, larg * r.secao.h / (r.L * 100) * 2.5)), k = alt / r.secao.h, topo = 30, base = topo + alt;
    function X(x) { return x0 + larg * x / r.L; }
    function Y(y) { return base - y * k; }
    var c = ret(x0, topo, larg, alt, CONC, TINTA);
    /* apoios */
    [x0, x0 + larg].forEach(function (x) { c += '<polygon points="' + r1(x) + "," + r1(base) + " " + r1(x - 7) + "," + r1(base + 11) + " " + r1(x + 7) + "," + r1(base + 11) + '" fill="#fff" stroke="' + TINTA + '"/>'; });
    /* linha do centro de gravidade */
    c += linha(x0, Y(r.secao.yb), x0 + larg, Y(r.secao.yb), CINZA, 0.8, ' stroke-dasharray="8 3 2 3"') + texto(x0 + larg + 4, Y(r.secao.yb) + 4, "CG", ' text-anchor="start"');
    var pts = [], i;
    for (i = 0; i <= 40; i++) { var x = r.L * i / 40, e = r.sistema === "pre" ? r.ep : r.ep * 4 * x * (r.L - x) / (r.L * r.L); pts.push(r1(X(x)) + "," + r1(Y(r.secao.yb - e))); }
    c += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + CABO + '" stroke-width="2"/>';
    /* altura do cabo a cada décimo do vão */
    var yc = base + 30;
    r.tracado.forEach(function (p) {
      c += linha(X(p.x), Y(p.y), X(p.x), base, CINZA, 0.7, ' stroke-dasharray="3 2"') + texto(X(p.x), yc, fmt(p.y, 1)) + texto(X(p.x), yc + 14, fmt(p.x, 2));
    });
    c += texto(x0 - 22, yc, "y (cm)", ' text-anchor="end"') + texto(x0 - 22, yc + 14, "x (m)", ' text-anchor="end"');
    c += texto(x0 + larg / 2, 18, "Vão " + fmt(r.L, 2) + " m · " + r.n + " cordoalhas CP-190 RB " + fmt(Number(r.cord), 1) + (r.sistema === "pre" ? " retas" : " em parábola, " + r.nCabos + (r.nCabos === 1 ? " cabo" : " cabos")) + " · y = da face de baixo ao centro do cabo");
    return svg(W, yc + 24, c, "Elevação com o traçado do cabo");
  }

  function secao(r, noApoio) {
    var S = r.secao, W = 320, maxB = 0; S.faixas.forEach(function (f) { maxB = Math.max(maxB, f.b); });
    var k = Math.min(220 / maxB, 220 / S.h), cx = 150, topo = 26, c = "";
    S.faixas.forEach(function (f) { c += ret(cx - f.b * k / 2, topo + f.y0 * k, f.b * k, (f.y1 - f.y0) * k, CONC, TINTA); });
    var laje = r.tipo === "laje", bb = laje ? 100 : S.faixas[S.faixas.length - 1].b, base = topo + S.h * k;
    /* cordoalhas (e bainhas, na pós-tração com aderência) */
    var P = global.ConcProtendido || require("./concprotendido.js"), yc = noApoio && r.sistema !== "pre" ? S.yb : r.ycg, onde = P.posicoes(r, yc);
    onde.bainhas.forEach(function (d) { c += '<circle cx="' + r1(cx + d.z * k) + '" cy="' + r1(base - d.y * k) + '" r="' + r1(d.d / 2 * k) + '" fill="#fff" stroke="' + CABO + '" stroke-width="1"/>'; });
    onde.cordoalhas.forEach(function (p) { c += bola(cx + p.z * k, base - p.y * k, 0.65 * k, CABO); });
    /* barras comuns e estribo */
    function barras(b, y, larg) { if (!b) return ""; var n = b.n || Math.max(2, Math.floor(larg / b.s)), o = "", q; for (q = 0; q < n; q++) o += bola(cx + (-(larg - 2 * r.cob - 2) / 2 + (larg - 2 * r.cob - 2) * q / (n - 1 || 1)) * k, y, b.phi / 20 * k, ACO); return o; }
    c += barras(r.barrasInf, base - (r.cob + 1) * k, bb);
    c += barras(r.barrasSup, topo + (r.cob + 1) * k, laje ? 100 : S.faixas[0].b);
    if (r.cisalhamento.estribo) { var bw = S.bw; c += '<rect x="' + r1(cx - (bw / 2 - r.cob) * k) + '" y="' + r1(topo + r.cob * k) + '" width="' + r1((bw - 2 * r.cob) * k) + '" height="' + r1((S.h - 2 * r.cob) * k) + '" fill="none" stroke="' + EST + '" stroke-width="1.2"/>'; }
    c += linha(cx - S.faixas[0].b * k / 2, topo - 8, cx + S.faixas[0].b * k / 2, topo - 8, CINZA) + texto(cx, topo - 12, fmt(S.faixas[0].b, 0));
    var xd = cx + maxB * k / 2 + 14;
    c += linha(xd, topo, xd, base, CINZA) + texto(xd + 4, topo + S.h * k / 2, "h = " + fmt(S.h, 0), ' text-anchor="start"');
    c += texto(W / 2 - 10, base + 18, (noApoio ? "No apoio" : "No meio do vão") + (noApoio ? "" : ": cabo a " + fmt(r.ycg, 1) + " cm da base"));
    var y2 = base + 32;
    if (!noApoio) {
      var l = [];
      if (r.barrasInf) l.push("embaixo " + r.barrasInf.texto);
      if (r.barrasSup) l.push("em cima " + r.barrasSup.texto);
      if (r.cisalhamento.estribo) l.push("estribo Ø" + fmt(r.cisalhamento.estribo.phi, r.cisalhamento.estribo.phi % 1 ? 1 : 0) + " c/ " + r.cisalhamento.estribo.s);
      if (l.length) { c += texto(W / 2 - 10, y2, l.join(" · ")); y2 += 12; }
    }
    return svg(W, y2 + 4, c, noApoio ? "Seção no apoio" : "Seção no meio do vão");
  }

  function figuras(r) {
    var l = [{ titulo: "Traçado do cabo", svg: elevacao(r) }, { titulo: "Seção no meio do vão", svg: secao(r, false) }];
    if (r.sistema !== "pre") l.push({ titulo: "Seção no apoio", svg: secao(r, true) });
    return l;
  }

  var ConcProtendidoDesenho = { figuras: figuras, elevacao: elevacao, secao: secao };
  global.ConcProtendidoDesenho = ConcProtendidoDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcProtendidoDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
