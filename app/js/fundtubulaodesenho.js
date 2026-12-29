/* =====================================================================
 * fundtubulaodesenho.js — desenhos (SVG) do tubulão: corte e planta. Motor PURO (ES5): recebe o resultado do
 * FundTubulao. Cotas em cm.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", ACO = "#c0392b", CONC = "#e9ecef";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function cotaV(y1, y2, x, s) { return linha(x, y1, x, y2, CINZA) + linha(x - 4, y1, x + 4, y1, CINZA) + linha(x - 4, y2, x + 4, y2, CINZA) + '<text transform="translate(' + r1(x - 4) + "," + r1((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + s + "</text>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }

  function corte(res) {
    var d = res.dims, W = 520, A = Math.max(d.D + d.x, d.fuste), L = d.L * 100;
    var k = Math.min(280 / A, 380 / L), cx = W / 2, topo = 30, fundo = topo + L * k;
    function X(x) { return cx + x * k; } function Y(y) { return fundo - y * k; }
    var c = linha(60, topo, W - 60, topo, "#7d5a3c", 1.5) + texto(W - 62, topo - 5, "terreno", ' text-anchor="end"');
    if (d.H > 0) c += poli([[X(-d.fuste / 2), Y(L)], [X(d.fuste / 2), Y(L)], [X(d.fuste / 2), Y(d.H)], [X(A / 2), Y(d.rodape)], [X(A / 2), Y(0)], [X(-A / 2), Y(0)], [X(-A / 2), Y(d.rodape)], [X(-d.fuste / 2), Y(d.H)]], CONC, "#1d2733", 1.4);
    else c += poli([[X(-d.fuste / 2), Y(L)], [X(d.fuste / 2), Y(L)], [X(d.fuste / 2), Y(0)], [X(-d.fuste / 2), Y(0)]], CONC, "#1d2733", 1.4);
    var comp = res.arranque.comp, r = d.fuste / 2 - 8;
    [-r, -r / 3, r / 3, r].forEach(function (x) { c += linha(X(x), Y(L + 40), X(x), Y(L - comp), ACO, 1.4); });
    for (var y = 5; y < comp; y += res.arranque.passo || 20) c += linha(X(-r - 1), Y(L - y), X(r + 1), Y(L - y), ACO, 0.6);
    c += cotaH(X(-d.fuste / 2), X(d.fuste / 2), Y(Math.max(d.H + 20, (L - comp + d.H) / 2)), "Ø" + fmt(d.fuste));
    c += cotaH(X(-A / 2), X(A / 2), fundo + 20, (d.x > 0 ? "A + B = " : "Ø base = ") + fmt(A));
    c += cotaV(topo, fundo, 40, "L = " + fmt(d.L, 2) + " m");
    if (d.H > 0) c += cotaV(Y(d.H), fundo, X(A / 2) + 26, "H = " + fmt(d.H)) + texto(X(A / 2) + 34, Y(d.rodape / 2) + 4, "rodapé " + fmt(d.rodape), ' text-anchor="start"');
    c += texto(cx, fundo + 40, "CORTE — arranque " + res.arranque.n + " Ø" + fmt(res.arranque.phi, res.arranque.phi % 1 ? 1 : 0) + " com " + fmt(comp) + (res.arranque.armado ? " cm (todo o fuste)" : " cm; fuste sem armadura abaixo"));
    return svg(W, fundo + 50, c, "Corte do tubulão");
  }

  function planta(res) {
    var d = res.dims, A = Math.max(d.D + d.x, d.fuste), B = Math.max(d.D, d.fuste), k = Math.min(360 / A, 280 / B), W = 520, cx = W / 2, cy = 20 + B * k / 2;
    var pts = dep("FundTubulao", "./fundtubulao.js").contorno(B, d.x, 64);
    var c = poli(pts.map(function (p) { return [cx + p[0] * k, cy + p[1] * k]; }), CONC, "#1d2733", 1.4);
    c += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(d.fuste / 2 * k) + '" fill="#dfe3e8" stroke="#1d2733" stroke-dasharray="6 3"/>';
    c += texto(cx, cy + 4, "fuste Ø" + fmt(d.fuste));
    c += cotaH(cx - A / 2 * k, cx + A / 2 * k, cy + B / 2 * k + 18, fmt(A));
    c += cotaV(cy - B / 2 * k, cy + B / 2 * k, cx - A / 2 * k - 16, fmt(B));
    c += texto(cx, cy + B / 2 * k + 38, "PLANTA — base " + (d.x > 0 ? "em falsa elipse, B = " + fmt(d.D) + ", trecho reto " + fmt(d.x) : "circular") + " · área " + fmt(d.Ab, 2) + " m²");
    return svg(W, cy + B / 2 * k + 48, c, "Planta da base do tubulão");
  }

  /* diagramas ao longo do fuste (z para baixo): momento e, com kh, a pressão no solo */
  function diagramas(res) {
    var m = res.momento, L = res.dims.L, W = 520, H = 330, topo = 40, alt = 250, pts = m.curva;
    function grafico(x0, larg, campo, cor, titulo, un) {
      var mx = 0; pts.forEach(function (p) { mx = Math.max(mx, Math.abs(p[campo])); });
      var eixo = x0 + (campo === "p" ? larg / 2 : 20), k = mx > 0 ? (campo === "p" ? larg / 2 - 10 : larg - 40) / mx : 0;
      var cp = [[eixo, topo]].concat(pts.map(function (p) { return [eixo + p[campo] * k, topo + p.z / L * alt]; }), [[eixo, topo + alt]]);
      return poli(cp, "rgba(192,57,43,0.12)", cor, 1.4) + linha(eixo, topo, eixo, topo + alt, "#1d2733", 1) + texto(x0 + larg / 2, 20, titulo) + texto(x0 + larg / 2, topo + alt + 18, "máx. " + fmt(mx, 1) + " " + un);
    }
    var c = grafico(40, m.comSolo ? 210 : 430, "M", ACO, "Momento no fuste", "kN·m");
    if (m.comSolo) c += grafico(280, 210, "p", "#2c6e9b", "Pressão lateral no solo", "kPa");
    c += texto(14, topo + 4, "0", ' text-anchor="start"') + texto(14, topo + alt, fmt(L, 1) + " m", ' text-anchor="start"');
    return svg(W, H, c, "Diagramas do fuste");
  }

  function figuras(res) {
    var f = [{ titulo: "Corte", svg: corte(res) }, { titulo: "Planta da base", svg: planta(res) }];
    if (res.momento) f.push({ titulo: "Momento e pressão no fuste", svg: diagramas(res) });
    return f;
  }

  var FundTubulaoDesenho = { figuras: figuras, corte: corte, planta: planta };
  global.FundTubulaoDesenho = FundTubulaoDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundTubulaoDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
