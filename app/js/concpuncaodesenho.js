/* =====================================================================
 * concpuncaodesenho.js — onde vão as barras de punção e os desenhos (SVG). Motor PURO (ES5): recebe o resultado do
 * ConcPuncao. Coordenadas em cm com origem no eixo do pilar; x é a direção de c1 (na borda, para dentro da laje).
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var PI = Math.PI;

  /* o contorno a `r` cm do pilar, como lista de pontos; na borda e no canto ele é aberto (começa e termina na borda livre) */
  function caminho(g, r) {
    var p = [], i, a = g.c1 / 2, b = g.c2 / 2;
    function arco(cx, cz, de) { for (i = 0; i <= 12; i++) { var w = de - i * PI / 24; p.push([cx + r * Math.cos(w), cz + r * Math.sin(w)]); } }
    if (g.forma === "circ") { for (i = 0; i <= 72; i++) p.push([(g.D / 2 + r) * Math.cos(i * PI / 36), (g.D / 2 + r) * Math.sin(i * PI / 36)]); return { pontos: p, fechado: true }; }
    if (g.posicao === "interno") { arco(a, b, PI / 2); arco(a, -b, 0); arco(-a, -b, -PI / 2); arco(-a, b, -PI); p.push(p[0].slice()); return { pontos: p, fechado: true }; }
    p.push([-a, b + r]); arco(a, b, PI / 2);
    if (g.posicao === "borda") { arco(a, -b, 0); p.push([-a, -b - r]); }
    else p.push([a + r, -b]);
    return { pontos: p, fechado: false };
  }
  /* n pontos igualmente espaçados no caminho */
  function repartir(c, n) {
    var p = c.pontos, L = [0], i, out = [], k = 0;
    for (i = 1; i < p.length; i++) L.push(L[i - 1] + Math.sqrt(Math.pow(p[i][0] - p[i - 1][0], 2) + Math.pow(p[i][1] - p[i - 1][1], 2)));
    var tot = L[L.length - 1];
    for (i = 0; i < n; i++) {
      var s = tot * (i + 0.5) / n;
      while (L[k + 1] < s && k < p.length - 2) k++;
      var t = (s - L[k]) / ((L[k + 1] - L[k]) || 1);
      out.push([p[k][0] + (p[k + 1][0] - p[k][0]) * t, p[k][1] + (p[k + 1][1] - p[k][1]) * t]);
    }
    return out;
  }
  function pinos(res) {
    var a = res.armadura, out = [], i;
    if (!a) return out;
    for (i = 0; i < a.linhas; i++) repartir(caminho(res.geo, a.s0 + i * a.sr), a.porLinha).forEach(function (q) { out.push([q[0], q[1], i]); });
    return out;
  }
  /* o trecho de laje que o desenho mostra: {x0, x1, z0, z1} */
  function moldura(res) {
    var g = res.geo, a = (g.forma === "circ" ? g.D : g.c1) / 2, b = (g.forma === "circ" ? g.D : g.c2) / 2, m = (res.armadura ? res.armadura.rUltima : 0) + 2 * res.d + 15;
    return { x0: g.posicao === "interno" ? -a - m : -a, x1: a + m, z0: g.posicao === "canto" ? -b : -b - m, z1: b + m };
  }

  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }

  function planta(res) {
    var m = moldura(res), g = res.geo, k = Math.min(520 / (m.x1 - m.x0), 420 / (m.z1 - m.z0)), M = 30;
    function X(x) { return M + (x - m.x0) * k; }
    function Y(z) { return M + (m.z1 - z) * k; }
    function linha(c, cor, extra) { return '<polyline fill="none" stroke="' + cor + '" stroke-width="1.5" points="' + c.pontos.map(function (q) { return r1(X(q[0])) + "," + r1(Y(q[1])); }).join(" ") + '"' + (extra || "") + "/>"; }
    var c = '<rect x="' + M + '" y="' + M + '" width="' + r1((m.x1 - m.x0) * k) + '" height="' + r1((m.z1 - m.z0) * k) + '" fill="#eef1f4"/>';
    if (g.posicao !== "interno") c += '<line x1="' + r1(X(m.x0)) + '" y1="' + r1(Y(m.z0)) + '" x2="' + r1(X(m.x0)) + '" y2="' + r1(Y(m.z1)) + '" stroke="#1d2733" stroke-width="2.5"/>' + texto(X(m.x0) + 4, Y(m.z1) + 12, "borda livre", ' text-anchor="start"');
    if (g.posicao === "canto") c += '<line x1="' + r1(X(m.x0)) + '" y1="' + r1(Y(m.z0)) + '" x2="' + r1(X(m.x1)) + '" y2="' + r1(Y(m.z0)) + '" stroke="#1d2733" stroke-width="2.5"/>';
    c += g.forma === "circ" ? '<circle cx="' + r1(X(0)) + '" cy="' + r1(Y(0)) + '" r="' + r1(g.D / 2 * k) + '" fill="#8b97a6"/>' : '<rect x="' + r1(X(-g.c1 / 2)) + '" y="' + r1(Y(g.c2 / 2)) + '" width="' + r1(g.c1 * k) + '" height="' + r1(g.c2 * k) + '" fill="#8b97a6"/>';
    c += linha(caminho(g, 2 * res.d), "#1b4f8a", ' stroke-dasharray="7 4"');
    var c2d = caminho(g, 2 * res.d).pontos[0];
    c += texto(X(c2d[0]) + 4, Y(c2d[1]) - 4, "C' (2d)", ' text-anchor="start"');
    if (res.armadura) {
      var u = res.armadura.rUltima + 2 * res.d, cu = caminho(g, u);
      c += linha(cu, "#c0392b", ' stroke-dasharray="3 3"') + texto(X(cu.pontos[0][0]) + 4, Y(cu.pontos[0][1]) - 4, "C''", ' text-anchor="start"');
      pinos(res).forEach(function (q) { c += '<circle cx="' + r1(X(q[0])) + '" cy="' + r1(Y(q[1])) + '" r="' + r1(Math.max(1.8, res.armadura.phi / 20 * k)) + '" fill="#c0392b"/>'; });
    }
    var H = (m.z1 - m.z0) * k + 2 * M;
    c += texto(M + (m.x1 - m.x0) * k / 2, H - 8, res.armadura ? "PLANTA — " + res.armadura.linhas + " linhas de " + res.armadura.porLinha + " Ø" + fmt(res.armadura.phi, res.armadura.phi % 1 ? 1 : 0) + " (s0 " + fmt(res.armadura.s0, 1) + ", sr " + fmt(res.armadura.sr, 1) + " cm)" : "PLANTA — sem armadura de punção");
    return svg((m.x1 - m.x0) * k + 2 * M, H, c, "Planta da punção");
  }

  /* barras: tensão solicitante × resistente em cada contorno */
  function tensoes(res) {
    var l = [["C (face)", res.C.tau * 10, res.tauRd2]];
    l.push(res.armadura ? ["C' com armadura", res.Cl.tau * 10, res.armadura.tauRd3] : ["C' (2d)", res.Cl.tau * 10, res.tauRd1]);
    if (res.armadura && res.Cll) l.push(["C''", res.Cll.tau * 10, res.tauRd1]);
    var max = 0, c = "", y = 16; l.forEach(function (q) { max = Math.max(max, q[1], q[2]); });
    l.forEach(function (q) {
      var ws = 360 * q[1] / max, wr = 360 * q[2] / max;
      c += texto(10, y + 17, q[0], ' text-anchor="start"') + '<rect x="130" y="' + y + '" width="' + r1(wr) + '" height="24" fill="#dbe2ea"/><rect x="130" y="' + (y + 5) + '" width="' + r1(ws) + '" height="14" fill="' + (q[1] <= q[2] + 1e-9 ? "#1b4f8a" : "#c0392b") + '"/>';
      c += texto(136 + Math.max(ws, wr), y + 17, fmt(q[1], 2) + " / " + fmt(q[2], 2) + " MPa", ' text-anchor="start"'); y += 34;
    });
    return svg(640, y + 6, c + "", "Tensões por contorno");
  }

  function figuras(res) { return [{ titulo: "Planta com os contornos e a armadura", svg: planta(res) }, { titulo: "Tensão solicitante (barra estreita) e resistente", svg: tensoes(res) }]; }

  var ConcPuncaoDesenho = { caminho: caminho, repartir: repartir, pinos: pinos, moldura: moldura, figuras: figuras, planta: planta, tensoes: tensoes };
  global.ConcPuncaoDesenho = ConcPuncaoDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcPuncaoDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
