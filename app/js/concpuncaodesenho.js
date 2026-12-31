/*RA:2d206e67115736bf92f31eaa529c82c3:1cb2b142cf9e283a2c16d13e535bb42b*/
(function (a) {
"use strict";
function b(o, p) { p = p == null ? 0 : p; return (Math.round(o * Math.pow(10, p)) / Math.pow(10, p)).toFixed(p).replace(".", ","); }
function c(o) { return Math.round(o * 10) / 10; }
var d = Math.PI;
function e(o, p) {
var q = [], r, s = o.c1 / 2, t = o.c2 / 2;
function u(v, w, x) { for (r = 0; r <= 12; r++) { var y = x - r * d / 24; q.push([v + p * Math.cos(y), w + p * Math.sin(y)]); } }
if (o.forma === "circ") { for (r = 0; r <= 72; r++) q.push([(o.D / 2 + p) * Math.cos(r * d / 36), (o.D / 2 + p) * Math.sin(r * d / 36)]); return { pontos: q, fechado: true }; }
if (o.posicao === "interno") { u(s, t, d / 2); u(s, -t, 0); u(-s, -t, -d / 2); u(-s, t, -d); q.push(q[0].slice()); return { pontos: q, fechado: true }; }
q.push([-s, t + p]); u(s, t, d / 2);
if (o.posicao === "borda") { u(s, -t, 0); q.push([-s, -t - p]); }
else q.push([s + p, -t]);
return { pontos: q, fechado: false };
}
function f(o, p) {
var q = o.pontos, r = [0], s, t = [], u = 0;
for (s = 1; s < q.length; s++) r.push(r[s - 1] + Math.sqrt(Math.pow(q[s][0] - q[s - 1][0], 2) + Math.pow(q[s][1] - q[s - 1][1], 2)));
var v = r[r.length - 1];
for (s = 0; s < p; s++) {
var w = v * (s + 0.5) / p;
while (r[u + 1] < w && u < q.length - 2) u++;
var x = (w - r[u]) / ((r[u + 1] - r[u]) || 1);
t.push([q[u][0] + (q[u + 1][0] - q[u][0]) * x, q[u][1] + (q[u + 1][1] - q[u][1]) * x]);
}
return t;
}
function g(o) {
var p = o.armadura, q = [], r;
if (!p) return q;
for (r = 0; r < p.linhas; r++) f(e(o.geo, p.s0 + r * p.sr), p.porLinha).forEach(function (s) { q.push([s[0], s[1], r]); });
return q;
}
function h(o) {
var p = o.geo, q = (p.forma === "circ" ? p.D : p.c1) / 2, r = (p.forma === "circ" ? p.D : p.c2) / 2, s = (o.armadura ? o.armadura.rUltima : 0) + 2 * o.d + 15;
return { x0: p.posicao === "interno" ? -q - s : -q, x1: q + s, z0: p.posicao === "canto" ? -r : -r - s, z1: r + s };
}
function i(o, p, q, r) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(o) + " " + c(p) + '" width="' + c(o) + '" height="' + c(p) + '" role="img" aria-label="' + r + '" style="max-width:100%;height:auto;background:#fff">' + q + "</svg>"; }
function j(o, p, q, r) { return '<text x="' + c(o) + '" y="' + c(p) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (r || ' text-anchor="middle"') + ">" + q + "</text>"; }
function k(o) {
var p = h(o), q = o.geo, r = Math.min(520 / (p.x1 - p.x0), 420 / (p.z1 - p.z0)), s = 30;
function t(B) { return s + (B - p.x0) * r; }
function u(B) { return s + (p.z1 - B) * r; }
function v(B, C, D) { return '<polyline fill="none" stroke="' + C + '" stroke-width="1.5" points="' + B.pontos.map(function (E) { return c(t(E[0])) + "," + c(u(E[1])); }).join(" ") + '"' + (D || "") + "/>"; }
var w = '<rect x="' + s + '" y="' + s + '" width="' + c((p.x1 - p.x0) * r) + '" height="' + c((p.z1 - p.z0) * r) + '" fill="#eef1f4"/>';
if (q.posicao !== "interno") w += '<line x1="' + c(t(p.x0)) + '" y1="' + c(u(p.z0)) + '" x2="' + c(t(p.x0)) + '" y2="' + c(u(p.z1)) + '" stroke="#1d2733" stroke-width="2.5"/>' + j(t(p.x0) + 4, u(p.z1) + 12, "borda livre", ' text-anchor="start"');
if (q.posicao === "canto") w += '<line x1="' + c(t(p.x0)) + '" y1="' + c(u(p.z0)) + '" x2="' + c(t(p.x1)) + '" y2="' + c(u(p.z0)) + '" stroke="#1d2733" stroke-width="2.5"/>';
w += q.forma === "circ" ? '<circle cx="' + c(t(0)) + '" cy="' + c(u(0)) + '" r="' + c(q.D / 2 * r) + '" fill="#8b97a6"/>' : '<rect x="' + c(t(-q.c1 / 2)) + '" y="' + c(u(q.c2 / 2)) + '" width="' + c(q.c1 * r) + '" height="' + c(q.c2 * r) + '" fill="#8b97a6"/>';
w += v(e(q, 2 * o.d), "#1b4f8a", ' stroke-dasharray="7 4"');
var x = e(q, 2 * o.d).pontos[0];
w += j(t(x[0]) + 4, u(x[1]) - 4, "C' (2d)", ' text-anchor="start"');
if (o.armadura) {
var y = o.armadura.rUltima + 2 * o.d, z = e(q, y);
w += v(z, "#c0392b", ' stroke-dasharray="3 3"') + j(t(z.pontos[0][0]) + 4, u(z.pontos[0][1]) - 4, "C''", ' text-anchor="start"');
g(o).forEach(function (B) { w += '<circle cx="' + c(t(B[0])) + '" cy="' + c(u(B[1])) + '" r="' + c(Math.max(1.8, o.armadura.phi / 20 * r)) + '" fill="#c0392b"/>'; });
}
var A = (p.z1 - p.z0) * r + 2 * s;
w += j(s + (p.x1 - p.x0) * r / 2, A - 8, o.armadura ? "PLANTA — " + o.armadura.linhas + " linhas de " + o.armadura.porLinha + " Ø" + b(o.armadura.phi, o.armadura.phi % 1 ? 1 : 0) + " (s0 " + b(o.armadura.s0, 1) + ", sr " + b(o.armadura.sr, 1) + " cm)" : "PLANTA — sem armadura de punção");
return i((p.x1 - p.x0) * r + 2 * s, A, w, "Planta da punção");
}
function l(o) {
var p = [["C (face)", o.C.tau * 10, o.tauRd2]];
p.push(o.armadura ? ["C' com armadura", o.Cl.tau * 10, o.armadura.tauRd3] : ["C' (2d)", o.Cl.tau * 10, o.tauRd1]);
if (o.armadura && o.Cll) p.push(["C''", o.Cll.tau * 10, o.tauRd1]);
var q = 0, r = "", s = 16; p.forEach(function (t) { q = Math.max(q, t[1], t[2]); });
p.forEach(function (t) {
var u = 360 * t[1] / q, v = 360 * t[2] / q;
r += j(10, s + 17, t[0], ' text-anchor="start"') + '<rect x="130" y="' + s + '" width="' + c(v) + '" height="24" fill="#dbe2ea"/><rect x="130" y="' + (s + 5) + '" width="' + c(u) + '" height="14" fill="' + (t[1] <= t[2] + 1e-9 ? "#1b4f8a" : "#c0392b") + '"/>';
r += j(136 + Math.max(u, v), s + 17, b(t[1], 2) + " / " + b(t[2], 2) + " MPa", ' text-anchor="start"'); s += 34;
});
return i(640, s + 6, r + "", "Tensões por contorno");
}
function m(o) { return [{ titulo: "Planta com os contornos e a armadura", svg: k(o) }, { titulo: "Tensão solicitante (barra estreita) e resistente", svg: l(o) }]; }
var n = { caminho: e, repartir: f, pinos: g, moldura: h, figuras: m, planta: k, tensoes: l };
a.ConcPuncaoDesenho = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
