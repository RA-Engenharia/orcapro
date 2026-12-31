/*RA:6ea683057701649b45254a0b6231cf1f:6e59b3e6e7ffa17d0fd6c94a87f044af*/
(function (a) {
"use strict";
var b = 1e-9;
function c(z, A, B) { z[0] = A[0] - B[0]; z[1] = A[1] - B[1]; z[2] = A[2] - B[2]; return z; }
function d(z, A, B) { z[0] = A[1] * B[2] - A[2] * B[1]; z[1] = A[2] * B[0] - A[0] * B[2]; z[2] = A[0] * B[1] - A[1] * B[0]; return z; }
function e(z, A) { return z[0] * A[0] + z[1] * A[1] + z[2] * A[2]; }
function f(z, A, B, C, D, E) {
var F, G;
if (C * D > 0) { F = B + (z - B) * E / (E - C); G = B + (A - B) * E / (E - D); }
else if (C * E > 0) { F = A + (z - A) * D / (D - C); G = A + (B - A) * D / (D - E); }
else if (D * E > 0 || C !== 0) { F = z + (A - z) * C / (C - D); G = z + (B - z) * C / (C - E); }
else if (D !== 0) { F = A + (z - A) * D / (D - C); G = A + (B - A) * D / (D - E); }
else if (E !== 0) { F = B + (z - B) * E / (E - C); G = B + (A - B) * E / (E - D); }
else return null;
return F <= G ? [F, G] : [G, F];
}
function g(z, A, B, C) {
var D = (C[0] - B[0]) * (z[1] - B[1]) - (C[1] - B[1]) * (z[0] - B[0]);
var E = (C[0] - B[0]) * (A[1] - B[1]) - (C[1] - B[1]) * (A[0] - B[0]);
var F = (A[0] - z[0]) * (B[1] - z[1]) - (A[1] - z[1]) * (B[0] - z[0]);
var G = (A[0] - z[0]) * (C[1] - z[1]) - (A[1] - z[1]) * (C[0] - z[0]);
if (((D > b && E < -b) || (D < -b && E > b)) && ((F > b && G < -b) || (F < -b && G > b))) return true;
if (Math.abs(D) <= b && Math.abs(E) <= b && Math.abs(F) <= b && Math.abs(G) <= b) {
var H = Math.abs(A[0] - z[0]) >= Math.abs(A[1] - z[1]) ? 0 : 1;
var I = Math.min(z[H], A[H]), J = Math.max(z[H], A[H]);
var K = Math.min(B[H], C[H]), L = Math.max(B[H], C[H]);
return Math.min(J, L) - Math.max(I, K) > b;
}
return false;
}
function h(z, A, B, C) {
var D = (B[0] - A[0]) * (z[1] - A[1]) - (B[1] - A[1]) * (z[0] - A[0]);
var E = (C[0] - B[0]) * (z[1] - B[1]) - (C[1] - B[1]) * (z[0] - B[0]);
var F = (A[0] - C[0]) * (z[1] - C[1]) - (A[1] - C[1]) * (z[0] - C[0]);
return (D > b && E > b && F > b) || (D < -b && E < -b && F < -b);
}
function i(z, A, B, C, D, E, F) {
var G = Math.abs(z[0]), H = Math.abs(z[1]), I = Math.abs(z[2]);
var J, K;
if (G >= H && G >= I) { J = 1; K = 2; } else if (H >= I) { J = 0; K = 2; } else { J = 0; K = 1; }
var L = [[A[J], A[K]], [B[J], B[K]], [C[J], C[K]]];
var M = [[D[J], D[K]], [E[J], E[K]], [F[J], F[K]]];
for (var N = 0; N < 3; N++) for (var O = 0; O < 3; O++) {
if (g(L[N], L[(N + 1) % 3], M[O], M[(O + 1) % 3])) return true;
}
if (h(L[0], M[0], M[1], M[2])) return true;
if (h(M[0], L[0], L[1], L[2])) return true;
return false;
}
var j = [0, 0, 0], k = [0, 0, 0], l = [0, 0, 0], m = [0, 0, 0], n = [0, 0, 0];
var o = 1e-20;
function p(z, A, B, C, D, E) {
c(j, D, C); c(k, E, C); d(m, j, k);
if (e(m, m) < o) return false;
var F = -e(m, C);
var G = e(m, z) + F, H = e(m, A) + F, I = e(m, B) + F;
var J = b * Math.max(1, Math.sqrt(e(m, m)));
if (Math.abs(G) < J) G = 0; if (Math.abs(H) < J) H = 0; if (Math.abs(I) < J) I = 0;
if (G === 0 && H === 0 && I === 0) {
return i(m, z, A, B, C, D, E);
}
if (!((G < 0 || H < 0 || I < 0) && (G > 0 || H > 0 || I > 0))) return false;
c(j, A, z); c(k, B, z); d(l, j, k);
if (e(l, l) < o) return false;
var K = -e(l, z);
var L = e(l, C) + K, M = e(l, D) + K, N = e(l, E) + K;
var O = b * Math.max(1, Math.sqrt(e(l, l)));
if (Math.abs(L) < O) L = 0; if (Math.abs(M) < O) M = 0; if (Math.abs(N) < O) N = 0;
if (L === 0 && M === 0 && N === 0) return i(l, z, A, B, C, D, E);
if (!((L < 0 || M < 0 || N < 0) && (L > 0 || M > 0 || N > 0))) return false;
d(n, l, m);
var P = Math.abs(n[0]), Q = Math.abs(n[1]), R = Math.abs(n[2]);
var S = 0; if (Q > P) { S = 1; P = Q; } if (R > P) S = 2;
var T = f(z[S], A[S], B[S], G, H, I);
var U = f(C[S], D[S], E[S], L, M, N);
if (T === null || U === null) return false;
return Math.min(T[1], U[1]) - Math.max(T[0], U[0]) > b;
}
function q(z, A) {
var B = Math.min(z[A], z[A + 3], z[A + 6]), C = Math.max(z[A], z[A + 3], z[A + 6]);
var D = Math.min(z[A + 1], z[A + 4], z[A + 7]), E = Math.max(z[A + 1], z[A + 4], z[A + 7]);
var F = Math.min(z[A + 2], z[A + 5], z[A + 8]), G = Math.max(z[A + 2], z[A + 5], z[A + 8]);
return [B, D, F, C, E, G];
}
function r(z, A, B, C, D) {
var E = D, F = (D + 1) % 3, G = (D + 2) % 3;
var H = [z, A, B], I = H[E], J = H[F], K = H[G];
var L = Math.floor(C.length / 9), M = 0;
for (var N = 0; N < L; N++) {
var O = N * 9;
var P = C[O + E], Q = C[O + F], R = C[O + G];
var S = C[O + 3 + E] - P, T = C[O + 3 + F] - Q, U = C[O + 3 + G] - R;
var V = C[O + 6 + E] - P, W = C[O + 6 + F] - Q, X = C[O + 6 + G] - R;
var Y = U * W - T * X;
if (Y > -1e-12 && Y < 1e-12) continue;
var Z = 1 / Y;
var _ = I - P, $ = J - Q, aa = K - R;
var ba = (aa * W - $ * X) * Z;
if (ba < 0 || ba > 1) continue;
var ca = ($ * U - aa * T) * Z;
if (ca < 0 || ba + ca > 1) continue;
var da = (V * ($ * U - aa * T) + W * (aa * S - _ * U) + X * (_ * T - $ * S)) * Z;
if (da > 1e-9) M++;
}
return M;
}
function s(z, A) {
var B = 1.2345678e-7, C = 2.3456789e-7, D = 0;
for (var E = 0; E < 3; E++) {
var F = [z[0], z[1], z[2]];
F[(E + 1) % 3] += B; F[(E + 2) % 3] += C;
if (r(F[0], F[1], F[2], A, E) % 2 === 1) D++;
}
return D >= 2;
}
function t(z) { return z < 0 ? 0 : (z > 1 ? 1 : z); }
function u(z, A, B, C) {
var D = [A[0] - z[0], A[1] - z[1], A[2] - z[2]];
var E = [C[0] - B[0], C[1] - B[1], C[2] - B[2]];
var F = [z[0] - B[0], z[1] - B[1], z[2] - B[2]];
var G = e(D, D), H = e(E, E), I = e(E, F);
var J, K, L, M, N;
if (G <= b && H <= b) return e(F, F);
if (G <= b) { J = 0; K = t(I / H); }
else {
L = e(D, F);
if (H <= b) { K = 0; J = t(-L / G); }
else {
M = e(D, E); N = G * H - M * M;
J = N !== 0 ? t((M * I - L * H) / N) : 0;
K = (M * J + I) / H;
if (K < 0) { K = 0; J = t(-L / G); }
else if (K > 1) { K = 1; J = t((M - L) / G); }
}
}
var O = (z[0] + D[0] * J) - (B[0] + E[0] * K);
var P = (z[1] + D[1] * J) - (B[1] + E[1] * K);
var Q = (z[2] + D[2] * J) - (B[2] + E[2] * K);
return O * O + P * P + Q * Q;
}
function v(z, A, B, C) {
var D = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
var E = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
var F = [z[0] - A[0], z[1] - A[1], z[2] - A[2]];
var G = e(D, F), H = e(E, F);
var I, J, K, L, M, N;
if (G <= 0 && H <= 0) { I = A[0]; J = A[1]; K = A[2]; }
else {
var O = [z[0] - B[0], z[1] - B[1], z[2] - B[2]];
var P = e(D, O), Q = e(E, O);
if (P >= 0 && Q <= P) { I = B[0]; J = B[1]; K = B[2]; }
else {
var R = G * Q - P * H;
if (R <= 0 && G >= 0 && P <= 0) {
L = (G - P) !== 0 ? G / (G - P) : 0;
I = A[0] + D[0] * L; J = A[1] + D[1] * L; K = A[2] + D[2] * L;
} else {
var S = [z[0] - C[0], z[1] - C[1], z[2] - C[2]];
var T = e(D, S), U = e(E, S);
if (U >= 0 && T <= U) { I = C[0]; J = C[1]; K = C[2]; }
else {
var V = T * H - G * U;
if (V <= 0 && H >= 0 && U <= 0) {
M = (H - U) !== 0 ? H / (H - U) : 0;
I = A[0] + E[0] * M; J = A[1] + E[1] * M; K = A[2] + E[2] * M;
} else {
var W = P * U - T * Q;
if (W <= 0 && (Q - P) >= 0 && (T - U) >= 0) {
N = (Q - P) + (T - U);
M = N !== 0 ? (Q - P) / N : 0;
I = B[0] + (C[0] - B[0]) * M; J = B[1] + (C[1] - B[1]) * M; K = B[2] + (C[2] - B[2]) * M;
} else {
N = W + V + R;
if (N === 0) { I = A[0]; J = A[1]; K = A[2]; }
else {
L = V / N; M = R / N;
I = A[0] + D[0] * L + E[0] * M;
J = A[1] + D[1] * L + E[1] * M;
K = A[2] + D[2] * L + E[2] * M;
}
}
}
}
}
}
}
var X = z[0] - I, Y = z[1] - J, Z = z[2] - K;
return X * X + Y * Y + Z * Z;
}
function w(z, A, B, C, D, E) {
if (p(z, A, B, C, D, E)) return 0;
var F = [z, A, B], G = [C, D, E], H = Infinity, I, J, K;
for (I = 0; I < 3; I++) for (J = 0; J < 3; J++) {
K = u(F[I], F[(I + 1) % 3], G[J], G[(J + 1) % 3]);
if (K < H) H = K;
}
for (I = 0; I < 3; I++) {
K = v(F[I], C, D, E); if (K < H) H = K;
K = v(G[I], z, A, B); if (K < H) H = K;
}
return H <= 0 ? 0 : Math.sqrt(H);
}
function x(z, A, B) {
B = B || {};
var C = B.limite != null ? +B.limite : 0;
var D = B.maxTestes != null ? B.maxTestes : 2000000;
var E = B.maxIter != null ? B.maxIter : 4000000;
var F = Math.floor(z.length / 9), G = Math.floor(A.length / 9);
var H = 0, I = 0, J = Infinity;
var K = new Array(G), L;
for (L = 0; L < G; L++) K[L] = q(A, L * 9);
var M = [0, 0, 0], N = [0, 0, 0], O = [0, 0, 0], P = [0, 0, 0], Q = [0, 0, 0], R = [0, 0, 0];
for (var S = 0; S < F; S++) {
var T = S * 9, U = q(z, T);
M[0] = z[T]; M[1] = z[T + 1]; M[2] = z[T + 2];
N[0] = z[T + 3]; N[1] = z[T + 4]; N[2] = z[T + 5];
O[0] = z[T + 6]; O[1] = z[T + 7]; O[2] = z[T + 8];
for (var V = 0; V < G; V++) {
if (++I > E) return { distancia: J <= C ? J : null, abaixo: J <= C, exato: false, testes: H, estourou: true };
var W = K[V];
if (U[3] + C < W[0] || W[3] + C < U[0] || U[4] + C < W[1] || W[4] + C < U[1] || U[5] + C < W[2] || W[5] + C < U[2]) continue;
if (++H > D) return { distancia: J <= C ? J : null, abaixo: J <= C, exato: false, testes: H - 1, estourou: true };
var X = V * 9;
P[0] = A[X]; P[1] = A[X + 1]; P[2] = A[X + 2];
Q[0] = A[X + 3]; Q[1] = A[X + 4]; Q[2] = A[X + 5];
R[0] = A[X + 6]; R[1] = A[X + 7]; R[2] = A[X + 8];
var Y = w(M, N, O, P, Q, R);
if (Y < J) J = Y;
if (Y === 0) return { distancia: 0, abaixo: true, exato: true, testes: H, estourou: false };
}
}
return { distancia: J <= C ? J : null, abaixo: J <= C, exato: true, testes: H, estourou: false };
}
var y = {
EPS: b,
triTri: p,
distTriTri: w,
distSegSeg2: u,
distPtTri2: v,
distMalhas: x,
dentroVoto: s,
algumIntersecta: function (z, A, B) {
var C = Math.floor(z.length / 9), D = Math.floor(A.length / 9);
var E = (B != null ? B : 2000000), F = 0;
var G = 0, H = 4000000;
var I = new Array(D);
for (var J = 0; J < D; J++) I[J] = q(A, J * 9);
var K = [0, 0, 0], L = [0, 0, 0], M = [0, 0, 0], N = [0, 0, 0], O = [0, 0, 0], P = [0, 0, 0];
for (var Q = 0; Q < C; Q++) {
var R = Q * 9, S = q(z, R);
K[0] = z[R]; K[1] = z[R + 1]; K[2] = z[R + 2];
L[0] = z[R + 3]; L[1] = z[R + 4]; L[2] = z[R + 5];
M[0] = z[R + 6]; M[1] = z[R + 7]; M[2] = z[R + 8];
for (var T = 0; T < D; T++) {
if (++G > H) return { confirmado: false, testes: F, estourou: true };
var U = I[T];
if (S[3] < U[0] || U[3] < S[0] || S[4] < U[1] || U[4] < S[1] || S[5] < U[2] || U[5] < S[2]) continue;
if (++F > E) return { confirmado: false, testes: F - 1, estourou: true };
var V = T * 9;
N[0] = A[V]; N[1] = A[V + 1]; N[2] = A[V + 2];
O[0] = A[V + 3]; O[1] = A[V + 4]; O[2] = A[V + 5];
P[0] = A[V + 6]; P[1] = A[V + 7]; P[2] = A[V + 8];
if (p(K, L, M, N, O, P)) return { confirmado: true, testes: F };
}
}
return { confirmado: false, testes: F };
}
};
a.BIMTri = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : globalThis);
