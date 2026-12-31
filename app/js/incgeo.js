/*RA:c383ae9d9c0f0e29e869bdd702ff62f5:df7a7eb051e5db2bbcdc74ff5188625c*/
(function (a) {
"use strict";
function b(w) { return Array.isArray(w) ? w : []; }
function c(w, x) { var y = Number(w); return w != null && w !== "" && isFinite(y) ? y : x; }
function d(w) { return [Math.cos(w), -Math.sin(w)]; }
function e(w) { return [Math.sin(w), Math.cos(w)]; }
function f(w, x, y) { var z = d(w.rotY), A = e(w.rotY); return [w.cx + z[0] * x + A[0] * y, w.cz + z[1] * x + A[1] * y]; }
function g(w, x) {
var y = false;
for (var z = 0, A = x.length - 1; z < x.length; A = z++) {
var B = x[z], C = x[A];
if ((B[1] > w[1]) !== (C[1] > w[1]) && w[0] < (C[0] - B[0]) * (w[1] - B[1]) / (C[1] - B[1] + 1e-15) + B[0]) y = !y;
}
return y;
}
function h(w, x, y, z) {
function A(F, G, H) { return (G[0] - F[0]) * (H[1] - F[1]) - (G[1] - F[1]) * (H[0] - F[0]); }
var B = A(w, x, y), C = A(w, x, z), D = A(y, z, w), E = A(y, z, x);
return ((B > 0 && C < 0) || (B < 0 && C > 0)) && ((D > 0 && E < 0) || (D < 0 && E > 0));
}
var i = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
var j = 0.20;
var k = 60000;
function l(w, x) { return b(w.vaos).filter(function (y) { return y.parede === x.id && y.tipo === "porta"; }).map(function (y) { return [y.t - y.largura / 2, y.t + y.largura / 2, y]; }); }
function m(w, x, y) {
y = y || {};
var z = b(w.ambientes).filter(function (Z) { return Z.pav === x && b(Z.pts).length >= 3; });
var A = b(w.paredes).filter(function (Z) { return Z.pav === x; });
if (!z.length) return null;
var B = Infinity, C = -Infinity, D = Infinity, E = -Infinity;
z.forEach(function (Z) { Z.pts.forEach(function (_) { B = Math.min(B, _[0]); C = Math.max(C, _[0]); D = Math.min(D, _[1]); E = Math.max(E, _[1]); }); });
B -= 0.5; D -= 0.5; C += 0.5; E += 0.5;
var F = c(y.h, j), G = (C - B) * (E - D);
if (G / (F * F) > k) F = Math.sqrt(G / k);
var H = Math.max(1, Math.ceil((C - B) / F)), I = Math.max(1, Math.ceil((E - D) / F));
var J = [], K = [];
A.forEach(function (Z) {
var _ = c(Z.comprimento, 0) / 2, $ = l(w, Z).sort(function (ba, ca) { return ba[0] - ca[0]; }), aa = -_;
$.forEach(function (ba) {
if (ba[0] > aa + 1e-6) J.push([f(Z, aa, 0), f(Z, Math.min(ba[0], _), 0), Z.id]);
aa = Math.max(aa, ba[1]);
var ca = c(Z.espessura, 0.15) / 2 + 0.12;
K.push({ id: ba[2].id, parede: Z.id, t: ba[2].t, largura: ba[2].largura, pts: [f(Z, ba[0], -ca), f(Z, ba[1], -ca), f(Z, ba[1], ca), f(Z, ba[0], ca)], v: ba[2], w: Z });
});
if (aa < _ - 1e-6) J.push([f(Z, aa, 0), f(Z, _, 0), Z.id]);
});
var L = 2, M = {};
function N(Z, _) { return Z + ":" + _; }
J.forEach(function (Z, _) {
var $ = Math.floor((Math.min(Z[0][0], Z[1][0]) - B) / L), aa = Math.floor((Math.max(Z[0][0], Z[1][0]) - B) / L);
var ba = Math.floor((Math.min(Z[0][1], Z[1][1]) - D) / L), ca = Math.floor((Math.max(Z[0][1], Z[1][1]) - D) / L);
for (var da = $; da <= aa; da++) for (var ea = ba; ea <= ca; ea++) { var fa = N(da, ea); (M[fa] = M[fa] || []).push(_); }
});
var O = new Array(H * I), P = new Array(H * I), Q = [];
for (var R = 0; R < I; R++) for (var S = 0; S < H; S++) {
var T = R * H + S, U = [B + (S + 0.5) * F, D + (R + 0.5) * F], V = null, W;
for (W = 0; W < z.length; W++) if (g(U, z[W].pts)) { V = z[W].id; break; }
var X = V != null;
if (!X) for (W = 0; W < K.length; W++) if (g(U, K[W].pts)) { X = true; V = "porta:" + K[W].id; break; }
O[T] = X; P[T] = V; if (X) Q.push(T);
}
var Y = { pav: x, h: F, nx: H, nz: I, x0: B, z0: D, livre: O, lista: Q, amb: P, portas: K, segs: J, idx: M, B: L };
return Y;
}
function n(w, x) { var y = x % w.nx, z = (x - y) / w.nx; return [w.x0 + (y + 0.5) * w.h, w.z0 + (z + 0.5) * w.h]; }
function o(w, x, y) {
var z = {}, A = Math.floor((Math.min(x[0], y[0]) - w.x0) / w.B), B = Math.floor((Math.max(x[0], y[0]) - w.x0) / w.B);
var C = Math.floor((Math.min(x[1], y[1]) - w.z0) / w.B), D = Math.floor((Math.max(x[1], y[1]) - w.z0) / w.B);
for (var E = A; E <= B; E++) for (var F = C; F <= D; F++) {
var G = w.idx[E + ":" + F]; if (!G) continue;
for (var H = 0; H < G.length; H++) { var I = w.segs[G[H]]; if (z[G[H]]) continue; z[G[H]] = 1; if (h(x, y, I[0], I[1])) return true; }
}
return false;
}
function p(w) {
if (w.adj) return w.adj;
var x = {};
w.lista.forEach(function (y) {
var z = y % w.nx, A = (y - z) / w.nx, B = n(w, y), C = [];
for (var D = 0; D < i.length; D++) {
var E = z + i[D][0], F = A + i[D][1]; if (E < 0 || F < 0 || E >= w.nx || F >= w.nz) continue;
var G = F * w.nx + E; if (!w.livre[G]) continue;
if (Math.abs(i[D][0]) + Math.abs(i[D][1]) > 2) { var H = z + Math.round(i[D][0] / 2), I = A + Math.round(i[D][1] / 2); if (!w.livre[I * w.nx + H]) continue; }
if (Math.abs(i[D][0]) === 1 && Math.abs(i[D][1]) === 1 && (!w.livre[A * w.nx + E] || !w.livre[F * w.nx + z])) continue;
var J = n(w, G);
if (o(w, B, J)) continue;
C.push(G, w.h * Math.sqrt(i[D][0] * i[D][0] + i[D][1] * i[D][1]));
}
x[y] = C;
});
w.adj = x;
return x;
}
function q(w, x, y) {
var z = -1, A = Infinity, B = c(y, 1.0), C = Math.floor((x[0] - w.x0) / w.h), D = Math.floor((x[1] - w.z0) / w.h), E = Math.ceil(B / w.h) + 1;
for (var F = Math.max(0, D - E); F <= Math.min(w.nz - 1, D + E); F++) for (var G = Math.max(0, C - E); G <= Math.min(w.nx - 1, C + E); G++) {
var H = F * w.nx + G; if (!w.livre[H]) continue;
var I = n(w, H), J = Math.sqrt((I[0] - x[0]) * (I[0] - x[0]) + (I[1] - x[1]) * (I[1] - x[1]));
if (J < A - 1e-12 && J <= B && !o(w, x, I)) { A = J; z = H; }
}
return z < 0 ? null : { i: z, d: A };
}
function r(w, x, y) {
var z = w.nx * w.nz, A = new Float64Array(z), B = p(w), C = y == null ? Infinity : y, D;
for (D = 0; D < z; D++) A[D] = Infinity;
var E = [], F = [];
function G(O, P) { E.push(P); F.push(O); var Q = E.length - 1; while (Q > 0) { var R = (Q - 1) >> 1; if (E[R] <= E[Q]) break; var S = E[R]; E[R] = E[Q]; E[Q] = S; S = F[R]; F[R] = F[Q]; F[Q] = S; Q = R; } }
function H() { var O = E.pop(), P = F.pop(); if (E.length) { E[0] = O; F[0] = P; var Q = 0, R = E.length; for (;;) { var S = 2 * Q + 1, T = S + 1, U = Q; if (S < R && E[S] < E[U]) U = S; if (T < R && E[T] < E[U]) U = T; if (U === Q) break; var V = E[U]; E[U] = E[Q]; E[Q] = V; V = F[U]; F[U] = F[Q]; F[Q] = V; Q = U; } } }
b(x).forEach(function (O) {
var P = O && O.i != null ? O : q(w, O);
if (!P) return;
if (P.d < A[P.i]) { A[P.i] = P.d; G(P.i, P.d); }
});
while (E.length) {
var I = E[0], J = F[0]; H();
if (I > A[J] || I > C) continue;
var K = B[J] || [];
for (var L = 0; L < K.length; L += 2) { var M = K[L], N = I + K[L + 1]; if (N < A[M]) { A[M] = N; if (N <= C) G(M, N); } }
}
return A;
}
function s(w, x, y, z) {
var A = p(w), B = [n(w, y)], C = y, D = 0, E = z || 4000;
while (D++ < E && x[C] > w.h * 0.75) {
var F = A[C] || [], G = -1, H = x[C];
for (var I = 0; I < F.length; I += 2) if (x[F[I]] < H - 1e-9) { H = x[F[I]]; G = F[I]; }
if (G < 0) break;
C = G; B.push(n(w, C));
}
return B;
}
function t(w, x, y) {
var z = -1, A = -1;
w.lista.forEach(function (B) { if (y && !y(B)) return; var C = x[B]; if (isFinite(C) && C > A) { A = C; z = B; } });
return z < 0 ? null : { i: z, d: A, p: n(w, z), amb: w.amb[z] };
}
function u(w, x, y) { return w.lista.filter(function (z) { return (!y || y(z)) && !isFinite(x[z]); }); }
var v = { rede: m, distancias: r, celula: q, centro: n, caminho: s, maisLonge: t, semCaminho: u, bloqueado: o,
ptParede: f, eixoU: d, eixoN: e, dentro: g, PASSO: j };
a.IncGeo = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
