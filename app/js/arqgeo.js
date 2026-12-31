/*RA:f5260939cc7c18f580b76ed381499dbc:b5bf0886aaa21fd0b5cb6adaef68ac32*/
(function (a) {
"use strict";
var b = 1e-9;
function c(u) { return typeof u === "number" && isFinite(u); }
function d(u) { return Array.isArray(u) ? u : []; }
function e(u) {
var v = 0, w = u.length;
for (var x = 0, y = w - 1; x < w; y = x++) v += (u[y][0] + u[x][0]) * (u[y][1] - u[x][1]);
return v / 2;
}
function f(u) { return Math.abs(e(u)); }
function g(u) {
var v = 0;
for (var w = 0; w < u.length; w++) { var x = u[w], y = u[(w + 1) % u.length]; v += Math.sqrt((y[0] - x[0]) * (y[0] - x[0]) + (y[1] - x[1]) * (y[1] - x[1])); }
return v;
}
function h(u) {
var v = Infinity, w = Infinity, x = -Infinity, y = -Infinity;
d(u).forEach(function (z) { if (z[0] < v) v = z[0]; if (z[0] > x) x = z[0]; if (z[1] < w) w = z[1]; if (z[1] > y) y = z[1]; });
return v === Infinity ? null : [v, w, x, y];
}
function i(u) {
var v = 0, w = 0, x = 0;
for (var y = 0, z = u.length - 1; y < u.length; z = y++) {
var A = u[z][0] * u[y][1] - u[y][0] * u[z][1];
v += A; w += (u[z][0] + u[y][0]) * A; x += (u[z][1] + u[y][1]) * A;
}
if (Math.abs(v) < b) { var B = h(u); return B ? [(B[0] + B[2]) / 2, (B[1] + B[3]) / 2] : [0, 0]; }
return [w / (3 * v), x / (3 * v)];
}
function j(u, v, w, x, y) {
var z = Math.cos(y || 0), A = Math.sin(y || 0), B = w / 2, C = x / 2, D = [];
[[-B, -C], [B, -C], [B, C], [-B, C]].forEach(function (E) {
D.push([u + E[0] * z + E[1] * A, v - E[0] * A + E[1] * z]);
});
return D;
}
function k(u, v) {
var w = false;
for (var x = 0, y = v.length - 1; x < v.length; y = x++) {
var z = v[x][0], A = v[x][1], B = v[y][0], C = v[y][1];
if ((A > u[1]) !== (C > u[1]) && u[0] < (B - z) * (u[1] - A) / (C - A) + z) w = !w;
}
return w;
}
function l(u, v, w) {
var x = w[0] - v[0], y = w[1] - v[1], z = x * x + y * y, A = z > b ? ((u[0] - v[0]) * x + (u[1] - v[1]) * y) / z : 0;
A = Math.max(0, Math.min(1, A));
var B = v[0] + A * x, C = v[1] + A * y;
return Math.sqrt((u[0] - B) * (u[0] - B) + (u[1] - C) * (u[1] - C));
}
function m(u, v, w, x) {
var y = v[0] - u[0], z = v[1] - u[1], A = x[0] - w[0], B = x[1] - w[1], C = y * B - z * A;
if (Math.abs(C) < b) return null;
var D = ((w[0] - u[0]) * B - (w[1] - u[1]) * A) / C, E = ((w[0] - u[0]) * z - (w[1] - u[1]) * y) / C;
if (D < -1e-9 || D > 1 + 1e-9 || E < -1e-9 || E > 1 + 1e-9) return null;
return [u[0] + D * y, u[1] + D * z, D, E];
}
function n(u, v, w) {
var x = Infinity, y, z;
for (y = 0; y < u.length; y++) {
var A = u[y], B = u[(y + 1) % u.length];
if (m(A, B, v, w)) return 0;
z = l(A, v, w); if (z < x) x = z;
z = l(v, A, B); if (z < x) x = z;
z = l(w, A, B); if (z < x) x = z;
}
return x;
}
function o(u, v, w) {
var x = [0, 1], y;
for (y = 0; y < w.length; y++) { var z = m(u, v, w[y], w[(y + 1) % w.length]); if (z) x.push(z[2]); }
x.sort(function (C, D) { return C - D; });
var A = [];
for (y = 0; y + 1 < x.length; y++) {
if (x[y + 1] - x[y] < 1e-9) continue;
var B = (x[y] + x[y + 1]) / 2;
if (k([u[0] + B * (v[0] - u[0]), u[1] + B * (v[1] - u[1])], w)) {
if (A.length && Math.abs(A[A.length - 1][1] - x[y]) < 1e-9) A[A.length - 1][1] = x[y + 1]; else A.push([x[y], x[y + 1]]);
}
}
return A;
}
function p(u) {
var v = d(u).filter(function (M) { return M && M.length >= 3; });
if (!v.length) return 0;
var w = [], x = [];
v.forEach(function (M, N) {
for (var O = 0; O < M.length; O++) {
var P = M[O], Q = M[(O + 1) % M.length];
x.push(P[0]);
if (Math.abs(Q[0] - P[0]) < b) continue;
w.push(P[0] < Q[0] ? { p: N, x0: P[0], z0: P[1], x1: Q[0], z1: Q[1] } : { p: N, x0: Q[0], z0: Q[1], x1: P[0], z1: P[1] });
}
});
var y, z;
for (y = 0; y < w.length; y++) for (z = y + 1; z < w.length; z++) {
var A = w[y], B = w[z];
if (A.x1 <= B.x0 + b || B.x1 <= A.x0 + b) continue;
var C = m([A.x0, A.z0], [A.x1, A.z1], [B.x0, B.z0], [B.x1, B.z1]);
if (C) x.push(C[0]);
}
x.sort(function (M, N) { return M - N; });
var D = 0;
for (var E = 0; E + 1 < x.length; E++) {
var F = x[E], G = x[E + 1];
if (G - F < 1e-9) continue;
var H = (F + G) / 2, I = {};
w.forEach(function (M) {
if (M.x0 < H && M.x1 > H) {
var N = M.z0 + (M.z1 - M.z0) * (H - M.x0) / (M.x1 - M.x0);
(I[M.p] = I[M.p] || []).push(N);
}
});
var J = [];
Object.keys(I).forEach(function (M) {
var N = I[M].sort(function (P, Q) { return P - Q; });
for (var O = 0; O + 1 < N.length; O += 2) J.push([N[O], N[O + 1]]);
});
J.sort(function (M, N) { return M[0] - N[0]; });
var K = 0, L = -Infinity;
J.forEach(function (M) {
if (M[1] <= L) return;
K += M[1] - Math.max(M[0], L); L = M[1];
});
D += K * (G - F);
}
return D;
}
function q(u, v) {
return Math.max(0, p(u) + p(v) - p(d(u).concat(d(v))));
}
function r(u, v) {
return Math.max(0, p(u) - q(u, v));
}
function s(u, v, w) {
var x = h(u); if (!x || !(v > 0)) return [];
var y = (w == null ? 45 : w) * Math.PI / 180, z = Math.cos(y), A = -Math.sin(y), B = -A, C = z;
var D = u.map(function (O) { return O[0] * B + O[1] * C; }), E = Math.min.apply(null, D), F = Math.max.apply(null, D), G = [];
var H = Math.sqrt((x[2] - x[0]) * (x[2] - x[0]) + (x[3] - x[1]) * (x[3] - x[1])) + 1;
var I = [(x[0] + x[2]) / 2, (x[1] + x[3]) / 2];
for (var J = Math.ceil(E / v) * v; J <= F + 1e-9; J += v) {
var K = I[0] * B + I[1] * C, L = [I[0] + (J - K) * B, I[1] + (J - K) * C];
var M = [L[0] - z * H, L[1] - A * H], N = [L[0] + z * H, L[1] + A * H];
o(M, N, u).forEach(function (O) {
G.push([M[0] + (N[0] - M[0]) * O[0], M[1] + (N[1] - M[1]) * O[0], M[0] + (N[0] - M[0]) * O[1], M[1] + (N[1] - M[1]) * O[1]]);
});
}
return G;
}
var t = {
EPS: b, fin: c, areaSinal: e, areaPol: f, perimetro: g, bbox: h, centroide: i, retCaixa: j,
pontoEmPol: k, distPontoSeg: l, interSegSeg: m, distPolSeg: n, recortarSeg: o,
uniaoArea: p, intersecaoArea: q, diferencaArea: r, hachuraLinhas: s
};
a.ArqGeo = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
