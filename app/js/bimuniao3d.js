/*RA:f248649009a13677d354186974091a6d:aea7f55c655b10e8c13b78d306c9006c*/
(function (a) {
"use strict";
var b = 1e-3;
var c = 24;
var d = 1;
var e = 1e-4;
var f = 2e-3;
function g(C) { return Array.isArray(C) ? C : []; }
function h(C) {
var D = [], E = [], F, G, H = g(C && C.pts).length;
if (H < 3) return null;
for (F = 0; F < H; F++) {
G = C.pts[F];
var I = Array.isArray(C.ytopo) ? C.ytopo[F] : C.ytopo, J = D.length ? D[D.length - 1] : null;
if (J && Math.abs(J[0] - G[0]) < 1e-6 && Math.abs(J[1] - G[1]) < 1e-6) continue;
D.push([+G[0], +G[1]]); E.push(+I);
}
if (D.length > 2 && Math.abs(D[0][0] - D[D.length - 1][0]) < 1e-6 && Math.abs(D[0][1] - D[D.length - 1][1]) < 1e-6) { D.pop(); E.pop(); }
var K = D.length; if (K < 3) return null;
var L = 0; for (F = 0; F < K; F++) { var M = D[F], N = D[(F + 1) % K]; L += M[0] * N[1] - N[0] * M[1]; }
if (Math.abs(L) < 1e-10) return null;
var O = L > 0 ? 1 : -1, P = { P: D, T: E, y0: +C.y0, k: C.k == null ? "" : String(C.k), n: K, L: [], conv: true,
x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y1: -Infinity };
for (F = 0; F < K; F++) {
var Q = D[F], R = D[(F + 1) % K], S = R[0] - Q[0], T = R[1] - Q[1], U = Math.sqrt(S * S + T * T) || 1;
P.L.push([-T / U * O, S / U * O, (T * Q[0] - S * Q[1]) / U * O]);
if (Q[0] < P.x0) P.x0 = Q[0]; if (Q[0] > P.x1) P.x1 = Q[0]; if (Q[1] < P.z0) P.z0 = Q[1]; if (Q[1] > P.z1) P.z1 = Q[1];
if (E[F] > P.y1) P.y1 = E[F];
}
for (F = 0; F < K && P.conv; F++) for (var V = 0; V < K; V++) if (P.L[F][0] * D[V][0] + P.L[F][1] * D[V][1] + P.L[F][2] < -1e-5) { P.conv = false; break; }
var W = 0, X = null, Y, Z;
for (Y = 1; Y < K - 1; Y++) for (Z = Y + 1; Z < K; Z += Math.max(1, Math.floor(K / 8))) {
var _ = Math.abs((D[Y][0] - D[0][0]) * (D[Z][1] - D[0][1]) - (D[Z][0] - D[0][0]) * (D[Y][1] - D[0][1]));
if (_ > W) { W = _; X = [0, Y, Z]; }
}
P.top = [0, 0, P.y1];
if (X) {
var $ = D[X[0]], aa = D[X[1]], ba = D[X[2]], ca = aa[0] - $[0], da = aa[1] - $[1], ea = ba[0] - $[0], fa = ba[1] - $[1], ga = ca * fa - ea * da;
var ha = E[X[1]] - E[X[0]], ia = E[X[2]] - E[X[0]], ja = (ha * fa - ia * da) / ga, ka = (ia * ca - ha * ea) / ga;
if (Math.abs(ja) < 1e-9) ja = 0; if (Math.abs(ka) < 1e-9) ka = 0;
P.top = [ja, ka, E[X[0]] - ja * $[0] - ka * $[1]];
}
return P;
}
function i(C, D, E, F) {
if (D < C.x0 || D > C.x1 || F < C.z0 || F > C.z1 || E <= C.y0 || E > C.y1) return false;
if (E >= C.top[0] * D + C.top[1] * F + C.top[2]) return false;
var G, H;
if (C.conv) { for (G = 0; G < C.n; G++) { H = C.L[G]; if (H[0] * D + H[1] * F + H[2] <= 0) return false; } return true; }
var I = false, J = C.P, K = C.n - 1;
for (G = 0; G < C.n; K = G++) if ((J[G][1] > F) !== (J[K][1] > F) && D < (J[K][0] - J[G][0]) * (F - J[G][1]) / (J[K][1] - J[G][1]) + J[G][0]) I = !I;
return I;
}
var j = [], k = [];
(function () { for (var C = 0; C < c; C++) { var D = (C + 0.5) * 2 * Math.PI / c; j.push(Math.cos(D) * b); k.push(Math.sin(D) * b); } })();
function l(C, D, E, F) {
var G, H, I, J, K, L;
if (Math.abs(D[1]) > 0.999999) { G = F.L[0][0]; H = 0; I = F.L[0][1]; J = -I; K = 0; L = G; }
else {
G = -D[1] * D[0]; H = 1 - D[1] * D[1]; I = -D[1] * D[2];
var M = Math.sqrt(G * G + H * H + I * I); G /= M; H /= M; I /= M;
J = D[1] * I - D[2] * H; K = D[2] * G - D[0] * I; L = D[0] * H - D[1] * G;
}
var N = [], O = 0, P, Q;
for (P = 0; P < c; P++) {
var R = C[0] + j[P] * G + k[P] * J, S = C[1] + j[P] * H + k[P] * K, T = C[2] + j[P] * I + k[P] * L, U = null;
for (Q = 0; Q < E.length; Q++) if (i(E[Q], R, S, T)) { U = E[Q].k; if (U === F.k) break; }
N.push(U); if (U !== null) O++;
}
if (!O || O >= c - 1) return "";
var V = -1, W = 0;
for (P = 0; P < c; P++) { var X = N[(P + c - 1) % c]; if ((N[P] === null) !== (X === null)) { W++; if (N[P] !== null) V = P; } }
if (W > 2) return "canto";
if (Math.abs(O - c / 2) > d) return "canto";
return N[V] === N[(V + O - 1) % c] ? "" : "tipo";
}
function m(C) {
var D = [], E, F = C.n;
for (E = 0; E < F; E++) {
var G = (E + 1) % F, H = C.P[E], I = C.P[G];
D.push([[H[0], C.y0, H[1]], [I[0], C.y0, I[1]]], [[H[0], C.T[E], H[1]], [I[0], C.T[G], I[1]]]);
if (C.T[E] - C.y0 > f) D.push([[H[0], C.y0, H[1]], [H[0], C.T[E], H[1]]]);
}
return D;
}
function n(C, D) {
var E = g(C).map(function (I, J) { var K = h(I); if (K) K.i = J; return K; }).filter(Boolean);
if (!E.length) return [];
var F = E.concat(g(D).map(function (I) { return I && I.L ? I : h(I); }).filter(Boolean)), G = [], H = 3 * b;
E.forEach(function (I) {
var J = F.filter(function (K) { return K.x0 <= I.x1 + H && K.x1 >= I.x0 - H && K.z0 <= I.z1 + H && K.z1 >= I.z0 - H && K.y0 <= I.y1 + H && K.y1 >= I.y0 - H; });
m(I).forEach(function (K) {
var L = K[0], M = K[1], N = [M[0] - L[0], M[1] - L[1], M[2] - L[2]], O = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]);
if (O < f) return;
N[0] /= O; N[1] /= O; N[2] /= O;
var P = Math.min(L[0], M[0]) - H, Q = Math.max(L[0], M[0]) + H, R = Math.min(L[1], M[1]) - H, S = Math.max(L[1], M[1]) + H, T = Math.min(L[2], M[2]) - H, U = Math.max(L[2], M[2]) + H;
var V = J.filter(function (da) { return da.x0 <= Q && da.x1 >= P && da.z0 <= U && da.z1 >= T && da.y0 <= S && da.y1 >= R; });
var W = [0, O];
function X(da, ea) { if ((da > 0) !== (ea > 0) && Math.abs(da - ea) > 1e-9) { var fa = da / (da - ea) * O; if (fa > e && fa < O - e) W.push(fa); } }
V.forEach(function (da) {
for (var ea = 0; ea < da.n; ea++) { var fa = da.L[ea]; X(fa[0] * L[0] + fa[1] * L[2] + fa[2], fa[0] * M[0] + fa[1] * M[2] + fa[2]); }
X(L[1] - da.y0, M[1] - da.y0);
X(L[1] - (da.top[0] * L[0] + da.top[1] * L[2] + da.top[2]), M[1] - (da.top[0] * M[0] + da.top[1] * M[2] + da.top[2]));
});
W.sort(function (da, ea) { return da - ea; });
var Y = null, Z = null, _;
function $() { if (Y !== null && Z - Y >= f) G.push({ a: [L[0] + N[0] * Y, L[1] + N[1] * Y, L[2] + N[2] * Y], b: [L[0] + N[0] * Z, L[1] + N[1] * Z, L[2] + N[2] * Z], de: I.i }); Y = null; }
for (_ = 0; _ + 1 < W.length; _++) {
var aa = W[_], ba = W[_ + 1]; if (ba - aa < 1e-7) continue;
if (ba - aa < 2 * b && W.length > 2) { if (Y !== null) Z = ba; continue; }
var ca = (aa + ba) / 2;
if (l([L[0] + N[0] * ca, L[1] + N[1] * ca, L[2] + N[2] * ca], N, V, I)) { if (Y === null) Y = aa; Z = ba; } else $();
}
$();
});
});
return o(G);
}
function o(C) {
var D, E;
C = C.map(function (R) {
var S = [R.b[0] - R.a[0], R.b[1] - R.a[1], R.b[2] - R.a[2]], T = Math.sqrt(S[0] * S[0] + S[1] * S[1] + S[2] * S[2]);
S = [S[0] / T, S[1] / T, S[2] / T];
if (S[0] < -1e-6 || (Math.abs(S[0]) <= 1e-6 && (S[1] < -1e-6 || (Math.abs(S[1]) <= 1e-6 && S[2] < 0)))) S = [-S[0], -S[1], -S[2]];
return { a: R.a, b: R.b, de: R.de, d: S };
});
var F = [];
for (D = 0; D < C.length; D++) {
if (F[D]) continue;
var G = C[D], H = true;
while (H) {
H = false;
for (E = D + 1; E < C.length; E++) {
if (F[E]) continue;
var I = C[E];
if (Math.abs(G.d[0] * I.d[0] + G.d[1] * I.d[1] + G.d[2] * I.d[2]) < 0.9999995) continue;
var J = p(G, I.a), K = p(G, I.b), L = p(G, G.b);
if (J.fora > e || K.fora > e) continue;
var M = Math.min(J.t, K.t), N = Math.max(J.t, K.t), O = Math.min(0, L.t), P = Math.max(0, L.t);
if (M > P + 2 * e || N < O - 2 * e) continue;
var Q = [[0, G.a], [L.t, G.b], [J.t, I.a], [K.t, I.b]].sort(function (R, S) { return R[0] - S[0]; });
G.a = Q[0][1]; G.b = Q[3][1]; if (I.de < G.de) G.de = I.de;
F[E] = true; H = true;
}
}
}
return C.filter(function (R, S) { return !F[S]; }).map(function (R) { return { a: R.a, b: R.b, de: R.de }; });
}
function p(C, D) {
var E = [D[0] - C.a[0], D[1] - C.a[1], D[2] - C.a[2]], F = E[0] * C.d[0] + E[1] * C.d[1] + E[2] * C.d[2];
var G = E[0] - C.d[0] * F, H = E[1] - C.d[1] * F, I = E[2] - C.d[2] * F;
return { t: F, fora: Math.sqrt(G * G + H * H + I * I) };
}
function q(C) {
if (!C || !(C.comprimento > 0)) return null;
var D = C.comprimento / 2 + (C.espessura || 0) * 2 + 0.05;
var E = Math.abs(Math.cos(C.rotY || 0)), F = Math.abs(Math.sin(C.rotY || 0)), G = (C.espessura || 0) + 0.02;
var H = C.arco ? 2 * D : D * E + G * F, I = C.arco ? 2 * D : D * F + G * E, J = C.cy + (C.altura || 0) / 2;
g(C.topo).forEach(function (K) { if (isFinite(K.a)) J = Math.max(J, K.a + Math.abs(K.b || 0) * D); });
return { c: C, id: C.id == null ? null : String(C.id), x0: C.cx - H, x1: C.cx + H, z0: C.cz - I, z1: C.cz + I, y0: C.cy - (C.altura || 0) / 2 - 0.01, y1: J + 0.01 };
}
function r(C, D, E) {
var F = { lista: g(C).map(q).filter(function (G) { return G && G.id != null; }), memo: {} };
F.prismas = function (G) {
var H = F.memo[G.id];
if (!H) { var I = E(G.c); H = F.memo[G.id] = g(D(G.c)).map(function (J) { return h({ pts: J.pts, y0: J.y0, ytopo: J.ytopo, k: I }); }).filter(Boolean); }
return H;
};
F.vizinhos = function (G) {
if (!G || G.unir === false) return [];
var H = q(G), I = [], J = G.id == null ? null : String(G.id); if (!H) return [];
F.lista.forEach(function (K) {
if (K.id === J || K.c.unir === false || K.x0 > H.x1 || K.x1 < H.x0 || K.z0 > H.z1 || K.z1 < H.z0 || K.y0 > H.y1 || K.y1 < H.y0) return;
I.push.apply(I, F.prismas(K));
});
return I;
};
return F;
}
var s = {}, t = {}, u = 0, v = 4000;
function w(C, D) {
var E = 0x811c9dc5, F = 0x9e3779b9, G = 0;
function H(J) { var K = Math.round(J * 1e5) | 0; E = Math.imul(E ^ K, 0x01000193); F = Math.imul(F + K, 0x85ebca6b) ^ (F >>> 13); G++; }
function I(J) { for (var K = 0; K < J.length; K++) H(J.charCodeAt(K)); }
C.forEach(function (J) { H(J.pts.length); J.pts.forEach(function (K) { H(K[0]); H(K[1]); }); H(J.y0); (Array.isArray(J.ytopo) ? J.ytopo : [J.ytopo]).forEach(H); I(String(J.k || "")); });
H(-7);
D.forEach(function (J) { H(J.n); J.P.forEach(function (K) { H(K[0]); H(K[1]); }); H(J.y0); J.T.forEach(H); I(J.k); });
return G + ":" + (E >>> 0).toString(36) + ":" + (F >>> 0).toString(36);
}
function x(C, D) {
var E = w(C, D), F = s[E];
if (F) { B.contas.guardadas++; return F; }
F = t[E];
if (++u > v) { t = s; s = {}; u = 1; }
if (F) { B.contas.guardadas++; return (s[E] = F); }
B.contas.feitas++;
return (s[E] = n(C, D));
}
function y(C) { return Math.round(C[0] * 1e5) + "," + Math.round(C[1] * 1e5); }
function z(C) {
var D = {};
C.forEach(function (E) { E.pts.forEach(function (F, G) { var H = y(F); (D[H] = D[H] || []).push(E.y0, E.ytopo[G]); }); });
return function (E) {
return function (F) {
var G = E.y0, H = E.ytopo[F], I = (D[y(E.pts[F])] || []).filter(function (J) { return J > G + 1e-5 && J < H - 1e-5; });
if (I.length > 1) { I.sort(function (J, K) { return J - K; }); I = I.filter(function (J, K) { return K === 0 || J - I[K - 1] > 1e-5; }); }
return I;
};
};
}
function A(C) {
var D = {};
function E(F, G, H) {
var I = y(F.pts[G]), J = y(F.pts[H]); if (I === J) return null;
var K = I < J;
return { k: K ? I + "|" + J : J + "|" + I, pc: F, ida: K, y0: F.y0, ya: F.ytopo[K ? G : H], yb: F.ytopo[K ? H : G] };
}
C.forEach(function (F) { F.pts.forEach(function (G, H) { var I = E(F, H, (H + 1) % F.pts.length); if (I) (D[I.k] = D[I.k] || []).push(I); }); });
return function (F) {
return function (G, H) {
var I = E(F, G, H), J = [], K = -Infinity; if (!I || !D[I.k]) return J;
D[I.k].forEach(function (L) {
if (L.pc === F || L.ida === I.ida) return;
var M = Math.max(I.y0, L.y0), N = Math.min(I.ya, L.ya), O = Math.min(I.yb, L.yb);
if (N - M > 1e-4 && O - M > 1e-4) J.push(I.ida ? [M, N, O] : [M, O, N]);
});
J.sort(function (L, M) { return L[0] - M[0]; });
return J.filter(function (L) { if (L[0] < K - 1e-4) return false; K = Math.max(L[1], L[2]); return true; });
};
};
}
var B = { RAIO: b, NDIR: c, preparar: h, linhas: n, emendar: o, novo: r, daParede: x, niveis: z, tapadas: A, contas: { feitas: 0, guardadas: 0 } };
a.BimUniao3d = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
