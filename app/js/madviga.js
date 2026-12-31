/*RA:c7411e48fb6b34818bb3a9113feaa1df:c27ec419cb984010d13d81b505db3cf0*/
(function (a) {
"use strict";
var b = {};
var c = 0.03;
function d(j) { return Math.round(j * 1e6) / 1e6; }
function e(j, k, l) { return Math.min(Math.max(j, k), l); }
function f(j, k) {
var l = 0, m = Infinity;
for (var n = 0; n < j.length; n++) {
var o = Math.abs(j[n] - k);
if (o < m) { m = o; l = n; }
}
return l;
}
function g(j, k) {
var l = k.length, m = new Array(l), n, o, p, q;
for (n = 0; n < l; n++) m[n] = new Float64Array(l);
for (n = 0; n < l; n++) {
for (o = 0; o <= n; o++) {
q = j[n][o];
for (p = 0; p < o; p++) q -= m[n][p] * m[o][p];
if (n === o) {
if (q <= 0) throw new Error("madviga: matriz não positiva (viga hipostática — faltam apoios)");
m[n][n] = Math.sqrt(q);
} else m[n][o] = q / m[o][o];
}
}
var r = new Float64Array(l), s = new Float64Array(l);
for (n = 0; n < l; n++) { q = k[n]; for (p = 0; p < n; p++) q -= m[n][p] * r[p]; r[n] = q / m[n][n]; }
for (n = l - 1; n >= 0; n--) { q = r[n]; for (p = n + 1; p < l; p++) q -= m[p][n] * s[p]; s[n] = q / m[n][n]; }
return s;
}
b.resolver = function (j, k, l, m, n, o) {
l = l || []; m = m || []; o = o || [];
var p = [0, j], q, r;
k.forEach(function (X) { p.push(e(X, 0, j)); });
o.forEach(function (X) { p.push(e(X, 0, j)); });
l.forEach(function (X) { p.push(e(X[0], 0, j)); p.push(e(X[1], 0, j)); });
var s = i(p);
var t = [];
for (q = 0; q + 1 < s.length; q++) {
var u = s[q], v = s[q + 1];
var w = Math.max(1, Math.ceil((v - u) / (b.passo || c)));
for (var x = 0; x < w; x++) t.push(u + (v - u) * x / w);
}
t.push(j);
t = i(t.map(d));
var y = t.length, z = 2 * y;
var A = new Array(z);
for (q = 0; q < z; q++) A[q] = new Float64Array(z);
var B = new Float64Array(z);
var C = [];
for (r = 0; r < y - 1; r++) {
var D = t[r + 1] - t[r];
var E = n / (D * D * D);
var F = [
[12 * E, 6 * D * E, -12 * E, 6 * D * E],
[6 * D * E, 4 * D * D * E, -6 * D * E, 2 * D * D * E],
[-12 * E, -6 * D * E, 12 * E, -6 * D * E],
[6 * D * E, 2 * D * D * E, -6 * D * E, 4 * D * D * E]];
var G = [2 * r, 2 * r + 1, 2 * r + 2, 2 * r + 3];
var H = (t[r] + t[r + 1]) / 2;
var I = 0;
l.forEach(function (X) { if (X[0] - 1e-9 <= H && H <= X[1] + 1e-9) I += X[2]; });
var J = [I * D / 2, I * D * D / 12, I * D / 2, -I * D * D / 12];
for (var K = 0; K < 4; K++) {
B[G[K]] += J[K];
for (var L = 0; L < 4; L++) A[G[K]][G[L]] += F[K][L];
}
C.push({ idx: G, k: F, fe: J });
}
m.forEach(function (X) { B[2 * f(t, X[0])] += X[1]; });
var M = {}, N = [];
k.forEach(function (X) { var Y = 2 * f(t, X); if (!M[Y]) { M[Y] = true; N.push(Y); } });
N.sort(function (X, Y) { return X - Y; });
var O = [];
for (q = 0; q < z; q++) if (!M[q]) O.push(q);
var P = O.map(function (X) { var Y = new Float64Array(O.length); for (var Z = 0; Z < O.length; Z++) Y[Z] = A[X][O[Z]]; return Y; });
var Q = O.map(function (X) { return B[X]; });
var R = g(P, Q);
var S = new Float64Array(z);
O.forEach(function (X, Y) { S[X] = R[Y]; });
var T = {};
N.forEach(function (X) {
var Y = -B[X];
for (var Z = 0; Z < z; Z++) Y += A[X][Z] * S[Z];
T[String(h(t[X / 2]))] = -Y;
});
var U = new Float64Array(y), V = new Float64Array(y);
C.forEach(function (X, Y) {
var Z = [0, 0, 0, 0];
for (var _ = 0; _ < 4; _++) {
var $ = -X.fe[_];
for (var aa = 0; aa < 4; aa++) $ += X.k[_][aa] * S[X.idx[aa]];
Z[_] = $;
}
U[Y] = Z[1];
U[Y + 1] = -Z[3];
V[Y] = Math.max(Math.abs(V[Y]), Math.abs(Z[0]));
V[Y + 1] = Math.max(Math.abs(V[Y + 1]), Math.abs(Z[2]));
});
var W = new Float64Array(y);
for (q = 0; q < y; q++) W[q] = -S[2 * q];
return { nos: t, M: U, V: V, w: W, reacoes: T };
};
function h(j) { return Math.round(j * 1e4) / 1e4; }
function i(j) {
var k = j.slice().sort(function (n, o) { return n - o; }), l = [];
for (var m = 0; m < k.length; m++) if (!l.length || k[m] !== l[l.length - 1]) l.push(k[m]);
return l;
}
b.juntarApoios = function (j, k, l) {
l = l == null ? 0.15 : l;
var m = j.map(function (o, p) { return [o, k ? k[p] : p]; }).sort(function (o, p) { return o[0] - p[0]; });
var n = [];
m.forEach(function (o) {
var p = n[n.length - 1];
if (p && o[0] - p[p.length - 1][0] < l) p.push(o); else n.push([o]);
});
return {
apoios: n.map(function (o) { return o.reduce(function (p, q) { return p + q[0]; }, 0) / o.length; }),
quem: n.map(function (o) { return o.map(function (p) { return p[1]; }); })
};
};
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.MadViga = b;
})(typeof window !== "undefined" ? window : this);
