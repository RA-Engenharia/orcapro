/*RA:14c673969f23716af2ee5e5ef819f204:c47e360a3e61cfcf7df34a681e37c5a0*/
(function (a) {
"use strict";
function b(q) { return String(q == null ? "" : q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(q) { return (Math.round(q * 10) / 10).toFixed(1).replace(".", ","); }
function d(q) { return (Math.round(q * 100) / 100).toFixed(2).replace(".", ","); }
function e(q, r, s, t) { t = t || {}; return '<text x="' + q + '" y="' + r + '" font-size="' + (t.s || 11) + '" text-anchor="' + (t.a || "start") + '" fill="' + (t.c || "#1d2733") + '"' + (t.b ? ' font-weight="bold"' : "") + ">" + b(s) + "</text>"; }
function f(q, r, s, t, u, v, w) { return '<line x1="' + q + '" y1="' + r + '" x2="' + s + '" y2="' + t + '" stroke="' + (u || "#1d2733") + '" stroke-width="' + (v || 1.5) + '"' + (w ? ' stroke-dasharray="' + w + '"' : "") + "/>"; }
function g(q, r, s) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + q + " " + r + '" width="100%" style="max-width:' + q + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + s + "</svg>"; }
var h = "#b87333", i = "#c0392b", j = "#27ae60", k = "#2d6cdf";
function l(q) {
var r = q.e, s = 560, t = Math.min(440 / (r.L + 2), 320 / (r.W + 2)), u = s / 2, v = 40 + (r.W + 2) * t / 2, w = v + (r.W + 2) * t / 2 + 70, x;
function y(C) { return u + C * t; } function z(C) { return v + C * t; }
var A = e(10, 18, "Planta: captação, descidas e anel de aterramento", { b: 1, s: 13 });
A += '<rect x="' + y(-r.L / 2 - 1) + '" y="' + z(-r.W / 2 - 1) + '" width="' + (r.L + 2) * t + '" height="' + (r.W + 2) * t + '" fill="none" stroke="' + j + '" stroke-width="1.6" stroke-dasharray="6 3"/>';
A += '<rect x="' + y(-r.L / 2) + '" y="' + z(-r.W / 2) + '" width="' + r.L * t + '" height="' + r.W * t + '" fill="#f1f3f5" stroke="' + h + '" stroke-width="2.4"/>';
if (q.malha) {
for (x = 1; x < q.malha.mx; x++) A += f(y(-r.L / 2 + x * q.malha.dx), z(-r.W / 2), y(-r.L / 2 + x * q.malha.dx), z(r.W / 2), h, 1.4);
for (x = 1; x < q.malha.my; x++) A += f(y(-r.L / 2), z(-r.W / 2 + x * q.malha.dy), y(r.L / 2), z(-r.W / 2 + x * q.malha.dy), h, 1.4);
}
(q.ligacoes || []).forEach(function (C) { A += f(y(-r.L / 2), z(C), y(r.L / 2), z(C), h, 1.4); });
q.hastes.forEach(function (C) { A += '<circle cx="' + y(C[0]) + '" cy="' + z(C[1]) + '" r="4" fill="' + h + '" stroke="#1d2733"/>'; });
q.descidas.forEach(function (C) { A += '<rect x="' + (y(C[0]) - 4) + '" y="' + (z(C[1]) - 4) + '" width="8" height="8" fill="' + i + '"/>'; if (q.lv > 0) A += '<circle cx="' + y(C[0]) + '" cy="' + z(C[1]) + '" r="7" fill="none" stroke="' + j + '" stroke-width="1.4"/>'; });
A += e(y(0), z(-r.W / 2 - 1) - 6, c(r.L) + " m", { a: "middle", b: 1 }) + e(y(-r.L / 2 - 1) - 6, z(0), c(r.W) + " m", { a: "end", b: 1 });
var B = w - 34;
A += f(20, B - 4, 40, B - 4, h, 2.4) + e(46, B, "captação" + (q.malha ? " (malha " + c(q.malha.dx) + " × " + c(q.malha.dy) + " m)" : ""), { s: 10 });
A += '<rect x="250" y="' + (B - 8) + '" width="8" height="8" fill="' + i + '"/>' + e(264, B, q.nd + " descidas", { s: 10 });
if (q.hastes.length) A += '<circle cx="380" cy="' + (B - 4) + '" r="4" fill="' + h + '"/>' + e(390, B, q.hastes.length + " captores de " + d(q.hHaste) + " m", { s: 10 });
A += f(20, B + 14, 40, B + 14, j, 1.6, "6 3") + e(46, B + 18, "anel a 1 m das paredes, enterrado" + (q.lv > 0 ? " (+ haste " + d(q.lv) + " m por descida)" : ""), { s: 10 });
return g(s, w, A);
}
function m(q) {
var r = q.e, s = q.K.esfera, t = 620, u = 380, v = q.hastes.length ? r.L / (q.nx - 1) : r.L, w = q.hHaste;
var x = r.H < s ? -r.L / 2 - Math.sqrt(s * s - Math.pow(s - r.H, 2)) : -r.L / 2 - s;
var y = Math.min(x - 2, -r.L / 2 - 4), z = r.L / 2 + 4, A = r.H + Math.max(w, 1) + 6;
var B = Math.min((t - 40) / (z - y), (u - 80) / A), C = 20 - y * B, D = u - 40;
function E(W) { return C + W * B; } function F(W) { return D - W * B; }
var G = e(10, 18, "Elevação com a esfera rolante de " + s + " m (classe " + q.classe + ")", { b: 1, s: 13 });
G += f(10, F(0), t - 10, F(0), "#7f8c8d", 2);
G += '<rect x="' + E(-r.L / 2) + '" y="' + F(r.H) + '" width="' + r.L * B + '" height="' + r.H * B + '" fill="#eef1f4" stroke="#1d2733"/>';
G += f(E(-r.L / 2), F(r.H), E(r.L / 2), F(r.H), h, 3);
var H = r.H < s ? x : -r.L / 2 - s, I = s, J = [], K, L = -Math.PI / 2, M = r.H < s ? Math.atan2(r.H - I, -r.L / 2 - H) : 0;
for (K = 0; K <= 40; K++) { var N = L + (M - L) * K / 40; J.push(E(H + s * Math.cos(N)).toFixed(1) + "," + F(I + s * Math.sin(N)).toFixed(1)); }
G += '<polyline points="' + J.join(" ") + '" fill="none" stroke="' + k + '" stroke-width="1.8" stroke-dasharray="5 3"/>';
if (q.hastes.length) {
for (K = 0; K < q.nx; K++) { var O = -r.L / 2 + v * K; G += f(E(O), F(r.H), E(O), F(r.H + w), h, 3); }
if (v / 2 < s) {
var P = r.H + w + Math.sqrt(s * s - v * v / 4);
for (K = 0; K < q.nx - 1; K++) {
var Q = -r.L / 2 + v * (K + 0.5), R = Math.atan2(r.H + w - P, -v / 2), S = Math.atan2(r.H + w - P, v / 2), T = [];
for (var U = 0; U <= 20; U++) { var V = R + (S - R) * U / 20; T.push(E(Q + s * Math.cos(V)).toFixed(1) + "," + F(P + s * Math.sin(V)).toFixed(1)); }
G += '<polyline points="' + T.join(" ") + '" fill="none" stroke="' + k + '" stroke-width="1.8"/>';
}
if (isFinite(q.flecha)) G += e(E(0), F(r.H + w) - 6, "flecha entre captores " + d(q.flecha) + " m (na diagonal)", { a: "middle", s: 10, c: k });
}
if (!isFinite(q.flecha)) G += e(E(0), F(r.H + w) - 6, "a esfera passa entre os captores (diagonal maior que o diâmetro)", { a: "middle", s: 10, c: i, b: 1 });
}
if (r.hObj > 0) G += '<rect x="' + E(-0.8) + '" y="' + F(r.H + r.hObj) + '" width="' + 1.6 * B + '" height="' + r.hObj * B + '" fill="#9fb3c2" stroke="#1d2733"/>';
G += e(E(r.L / 2) + 4, F(r.H / 2), c(r.H) + " m", { s: 10 }) + e(E(0), F(0) + 16, c(r.L) + " m", { a: "middle", s: 10 });
return g(t, u, G);
}
function n(q) {
var r = 640, s = 290, t = 40, u, v = Math.log(1e-8), w = Math.log(1e-2);
q.casos.forEach(function (C) { w = Math.max(w, Math.log(C.R1 * 2)); });
function x(C) { return s + Math.max(0, (Math.log(Math.max(C, 1e-8)) - v) / (w - v)) * 250; }
var y = e(10, 18, "Risco de perda de vida R1 por proteção", { b: 1, s: 13 });
for (u = 0; u < q.casos.length; u++) {
var z = q.casos[u], A = z.R1 <= q.RT1, B = A ? "#1f9d55" : "#d93025";
y += e(10, t + 11, z.rot, { s: 10, b: z === q.indicado }) + '<rect x="' + s + '" y="' + t + '" width="' + Math.max(1, x(z.R1) - s) + '" height="14" fill="' + B + '"/>' + e(r - 10, t + 11, z.R1 > 0 ? (z.R1 / 1e-5 >= 0.01 ? d(z.R1 / 1e-5) : "< 0,01") + " × 10⁻⁵" : "0", { a: "end", s: 10 });
t += 22;
}
y += f(x(q.RT1), 32, x(q.RT1), t, "#1d2733", 1.6, "4 3") + e(x(q.RT1), t + 14, "tolerável 10⁻⁵", { a: "middle", s: 10 });
return g(r, t + 24, y);
}
function o(q) {
var r = q.e, s = [], t = [], u = [], v, w = r.L * 50, x = r.W * 50, y = r.H * 100, z = q.hHaste * 100, A = q.K.esfera * 100;
var B = Math.max(80, Math.max(r.L, r.W, r.H) * 6), C = y + B / 20;
s.push({ base: [[-w, -x], [w, -x], [w, x], [-w, x]], y0: 0, y1: y, cor: "#cfd6dd", opacidade: 0.45, grupo: "concreto" });
function D(W, X, Y, Z) { t.push({ pontos: W, phi: Z || B, cor: X, grupo: "aco", etapa: Y }); }
D([[-w, C, -x], [w, C, -x], [w, C, x], [-w, C, x], [-w, C, -x]], h, 2);
if (q.malha) {
for (v = 1; v < q.malha.mx; v++) { var E = -w + v * q.malha.dx * 100; D([[E, C, -x], [E, C, x]], h, 2); }
for (v = 1; v < q.malha.my; v++) { var F = -x + v * q.malha.dy * 100; D([[-w, C, F], [w, C, F]], h, 2); }
}
(q.ligacoes || []).forEach(function (W) { D([[-w, C, W * 100], [w, C, W * 100]], h, 2); });
q.hastes.forEach(function (W) { D([[W[0] * 100, y, W[1] * 100], [W[0] * 100, y + z, W[1] * 100]], h, 3, B * 1.4); });
q.descidas.forEach(function (W) {
var X = W[0] * 100 * (1 + 0.1 / Math.max(r.L, 1)), Y = W[1] * 100 * (1 + 0.1 / Math.max(r.W, 1));
D([[W[0] * 100, C, W[1] * 100], [X, C, Y], [X, -50, Y], [X * (r.L + 2) / r.L, -50, Y * (r.W + 2) / r.W]], i, 1);
if (q.lv > 0) D([[X * (r.L + 2) / r.L, -50, Y * (r.W + 2) / r.W], [X * (r.L + 2) / r.L, -50 - q.lv * 100, Y * (r.W + 2) / r.W]], j, 0);
});
for (v = 1; v <= q.aneis; v++) { var G = y * v / (q.aneis + 1); D([[-w, G, -x], [w, G, -x], [w, G, x], [-w, G, x], [-w, G, -x]], i, 1); }
var H = w + 100, I = x + 100;
D([[-H, -50, -I], [H, -50, -I], [H, -50, I], [-H, -50, I], [-H, -50, -I]], j, 0);
var J = y < A ? -w - Math.sqrt(A * A - Math.pow(A - y, 2)) : -w - A, K = -Math.PI / 2, L = y < A ? Math.atan2(y - A, -w - J) : 0, M = [];
for (v = 0; v <= 32; v++) { var N = K + (L - K) * v / 32; M.push([J + A * Math.cos(N), A + A * Math.sin(N), x]); }
D(M, k, 4, B * 0.7);
if (q.hastes.length && r.L / (q.nx - 1) / 2 < q.K.esfera) {
var O = r.L / (q.nx - 1) * 100, P = y + z + Math.sqrt(A * A - O * O / 4);
for (v = 0; v < q.nx - 1; v++) {
var Q = -w + O * (v + 0.5), R = Math.atan2(y + z - P, -O / 2), S = Math.atan2(y + z - P, O / 2), T = [];
for (var U = 0; U <= 16; U++) { var V = R + (S - R) * U / 16; T.push([Q + A * Math.cos(V), P + A * Math.sin(V), x]); }
D(T, k, 4, B * 0.7);
}
}
if (r.hObj > 0) s.push({ base: [[-80, -60], [80, -60], [80, 60], [-80, 60]], y0: y, y1: y + r.hObj * 100, cor: "#7c99ad", grupo: "concreto" });
u.push({ x: w, y: y + z + 120, z: x, texto: "SPDA classe " + q.classe + " · " + q.nd + " descidas", escala: 0.8, grupo: "solo" });
return { solidos: s, barras: t, rotulos: u, etapas: 5, alturaPeca: y + z, cargas: [] };
}
var p = { planta: l, elevacao: m, risco: n, cena: o };
a.EleSpdaDesenho = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
