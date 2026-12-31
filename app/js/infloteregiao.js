/*RA:15fc36e9b54f12d67179de6e67e77d45:79cc52190be9b15644ef155ef47f3ea2*/
(function (a) {
"use strict";
var b = 1e-6, c = Math.PI;
function d(L) { return typeof L === "number" && isFinite(L); }
function e(L) { return Array.isArray(L) ? L : []; }
function f(L) { var M = 0, N = L.length, O; for (O = 0; O < N; O++) { var P = L[O], Q = L[(O + 1) % N]; M += P[0] * Q[1] - Q[0] * P[1]; } return M / 2; }
function g(L) { var M = 0, N = L.length, O; for (O = 0; O < N; O++) { var P = L[O], Q = L[(O + 1) % N]; M += Math.sqrt(Math.pow(Q[0] - P[0], 2) + Math.pow(Q[1] - P[1], 2)); } return M; }
function h(L) {
var M = L.p.length, N = [], O = [], P;
for (P = 0; P < M; P++) N.push(L.p[M - 1 - P]);
for (P = 0; P < M; P++) O.push(L.t[((M - 2 - P) % M + M) % M]);
return { p: N, t: O };
}
function i(L, M) {
var N = [], O;
e(L).forEach(function (S) { var T = Array.isArray(S) ? [+S[0], +S[1]] : [+S.x, +S.z]; if (d(T[0]) && d(T[1])) N.push(T); });
var P = [];
N.forEach(function (S) { var T = P[P.length - 1]; if (!T || Math.abs(T[0] - S[0]) > b || Math.abs(T[1] - S[1]) > b) P.push(S); });
while (P.length > 1 && Math.abs(P[0][0] - P[P.length - 1][0]) <= b && Math.abs(P[0][1] - P[P.length - 1][1]) <= b) P.pop();
var Q = []; for (O = 0; O < P.length; O++) Q.push(M == null ? "" : M);
var R = { p: P, t: Q };
if (P.length >= 3 && f(P) < 0) R = h(R);
return R;
}
function j(L, M) { var N = i(L, M); return N.p.length >= 3 && Math.abs(f(N.p)) > 1e-12 ? [N] : []; }
function k(L) { var M = 0; e(L).forEach(function (N) { M += f(N.p); }); return M; }
function l(L) { var M = 0; e(L).forEach(function (N) { M += g(N.p); }); return M; }
function m(L) { return e(L).map(function (M) { return { p: M.p.map(function (N) { return [N[0], N[1]]; }), t: M.t.slice() }; }); }
function n(L) {
var M = [];
e(L).forEach(function (N) { var O = N.p.length, P; for (P = 0; P < O; P++) M.push({ a: N.p[P], b: N.p[(P + 1) % O], tag: N.t[P] }); });
return M;
}
function o(L) {
var M = Infinity, N = Infinity, O = -Infinity, P = -Infinity;
e(L).forEach(function (Q) { Q.p.forEach(function (R) { if (R[0] < M) M = R[0]; if (R[0] > O) O = R[0]; if (R[1] < N) N = R[1]; if (R[1] > P) P = R[1]; }); });
return { x0: M, z0: N, x1: O, z1: P };
}
function p(L) {
var M = f(L), N = 0, O = 0, P = L.length, Q;
if (Math.abs(M) < 1e-12) { L.forEach(function (U) { N += U[0]; O += U[1]; }); return [N / P, O / P]; }
for (Q = 0; Q < P; Q++) { var R = L[Q], S = L[(Q + 1) % P], T = R[0] * S[1] - S[0] * R[1]; N += (R[0] + S[0]) * T; O += (R[1] + S[1]) * T; }
return [N / (6 * M), O / (6 * M)];
}
function q(L, M, N, O) { return L * O - M * N; }
function r(L, M) {
var N = L.b[0] - L.a[0], O = L.b[1] - L.a[1], P = N * N + O * O, Q = Math.sqrt(P), R = [], S;
if (Q < 1e-12) return R;
var T = Math.min(L.a[0], L.b[0]) - b, U = Math.max(L.a[0], L.b[0]) + b, V = Math.min(L.a[1], L.b[1]) - b, W = Math.max(L.a[1], L.b[1]) + b, X = b / Q;
for (S = 0; S < M.length; S++) {
var Y = M[S];
if (Math.max(Y.a[0], Y.b[0]) < T || Math.min(Y.a[0], Y.b[0]) > U || Math.max(Y.a[1], Y.b[1]) < V || Math.min(Y.a[1], Y.b[1]) > W) continue;
var Z = Y.b[0] - Y.a[0], _ = Y.b[1] - Y.a[1], $ = Math.sqrt(Z * Z + _ * _); if ($ < 1e-12) continue;
var aa = q(N, O, Z, _), ba = Y.a[0] - L.a[0], ca = Y.a[1] - L.a[1];
if (Math.abs(aa) > 1e-9 * Q * $) {
var da = q(ba, ca, Z, _) / aa, ea = q(ba, ca, N, O) / aa, fa = b / $;
if (ea >= -fa && ea <= 1 + fa && da > X && da < 1 - X) R.push(da);
} else if (Math.abs(q(ba, ca, N, O)) / Q < b) {
var ga = (ba * N + ca * O) / P, ha = ((Y.b[0] - L.a[0]) * N + (Y.b[1] - L.a[1]) * O) / P;
if (ga > X && ga < 1 - X) R.push(ga); if (ha > X && ha < 1 - X) R.push(ha);
}
}
R.sort(function (ia, ja) { return ia - ja; });
return R.filter(function (ia, ja) { return ja === 0 || ia - R[ja - 1] > X; });
}
function s(L, M) {
var N = [];
L.forEach(function (O) {
var P = [0].concat(r(O, M), [1]), Q = O.b[0] - O.a[0], R = O.b[1] - O.a[1], S;
function T(W) { return W === 0 ? O.a : (W === 1 ? O.b : [O.a[0] + Q * W, O.a[1] + R * W]); }
for (S = 0; S + 1 < P.length; S++) {
var U = T(P[S]), V = T(P[S + 1]);
if (Math.abs(V[0] - U[0]) + Math.abs(V[1] - U[1]) < 1e-7) continue;
N.push({ a: U, b: V, tag: O.tag });
}
});
return N;
}
function t(L, M, N) {
var O = 0, P;
for (P = 0; P < N.length; P++) {
var Q = N[P], R = Q.b[0] - Q.a[0], S = Q.b[1] - Q.a[1], T = R * R + S * S;
if (T < 1e-18) continue;
var U = ((L[0] - Q.a[0]) * R + (L[1] - Q.a[1]) * S) / T, V = Math.max(0, Math.min(1, U)), W = Q.a[0] + R * V - L[0], X = Q.a[1] + S * V - L[1];
if (W * W + X * X < b * b) return (M[0] * R + M[1] * S) > 0 ? 2 : 3;
if ((Q.a[1] <= L[1]) !== (Q.b[1] <= L[1])) {
var Y = Q.a[0] + (L[1] - Q.a[1]) / (Q.b[1] - Q.a[1]) * R;
if (Y > L[0]) O += Q.b[1] > Q.a[1] ? 1 : -1;
}
}
return O !== 0 ? 1 : 0;
}
function u(L, M, N) {
if (M) {
if (L === "uniao") return N === 0 || N === 2;
if (L === "inter") return N === 1 || N === 2;
return N === 0 || N === 3;
}
if (L === "uniao") return N === 0;
if (L === "inter") return N === 1;
return N === 1;
}
function v(L) { return Math.round(L[0] * 1e6) + "," + Math.round(L[1] * 1e6); }
function w(L, M) { return Math.atan2(M, L); }
function x(L) {
var M = {}, N, O = [];
L.forEach(function (S) { S.ka = v(S.a); S.kb = v(S.b); });
L = L.filter(function (S) { return S.ka !== S.kb; });
L.forEach(function (S) { var T = S.ka + ">" + S.kb; (M[T] = M[T] || []).push(S); });
var P = [];
L.forEach(function (S) {
if (S._morta) return;
var T = M[S.kb + ">" + S.ka], U;
if (T) { for (U = 0; U < T.length; U++) if (!T[U]._morta && T[U] !== S) { T[U]._morta = true; S._morta = true; break; } }
if (!S._morta) P.push(S);
});
var Q = {};
P.forEach(function (S, T) { S.i = T; (Q[S.ka] = Q[S.ka] || []).push(S); });
var R = {};
P.forEach(function (S) {
if (R[S.i]) return;
var T = [S], U = S, V = false, W = 0;
R[S.i] = true;
while (W++ < 100000) {
if (U.kb === S.ka) { V = true; break; }
var X = (Q[U.kb] || []).filter(function (ca) { return !R[ca.i]; });
if (!X.length) break;
var Y = X[0];
if (X.length > 1) {
var Z = w(U.a[0] - U.b[0], U.a[1] - U.b[1]), _ = Infinity;
X.forEach(function (ca) {
var da = w(ca.b[0] - ca.a[0], ca.b[1] - ca.a[1]), ea = Z - da;
while (ea <= 1e-12) ea += 2 * c; while (ea > 2 * c + 1e-12) ea -= 2 * c;
if (ea < _) { _ = ea; Y = ca; }
});
}
R[Y.i] = true; T.push(Y); U = Y;
}
if (!V || T.length < 3) return;
var $ = T.map(function (ca) { return [ca.a[0], ca.a[1]]; }), aa = T.map(function (ca) { return ca.tag; });
var ba = y({ p: $, t: aa });
if (ba.p.length >= 3 && Math.abs(f(ba.p)) > 1e-9) O.push(ba);
});
return O;
}
function y(L) {
var M = L.p.slice(), N = L.t.slice(), O = true;
while (O && M.length > 3) {
O = false;
for (var P = 0; P < M.length; P++) {
var Q = M.length, R = (P + Q - 1) % Q, S = M[R], T = M[P], U = M[(P + 1) % Q];
var V = T[0] - S[0], W = T[1] - S[1], X = U[0] - T[0], Y = U[1] - T[1], Z = Math.sqrt(V * V + W * W), _ = Math.sqrt(X * X + Y * Y);
if (Z < 1e-7 || _ < 1e-7) { M.splice(P, 1); N.splice(Z < 1e-7 ? R : P, 1); O = true; break; }
if (Math.abs(q(V, W, X, Y)) / (Z * _) < 1e-9 && V * X + W * Y > 0 && N[R] === N[P]) { M.splice(P, 1); N.splice(P, 1); O = true; break; }
}
}
return { p: M, t: N };
}
function z(L, M, N) {
L = e(L); M = e(M);
if (!L.length && !M.length) return [];
if (!M.length) return N === "inter" ? [] : m(L);
if (!L.length) return N === "uniao" ? m(M) : [];
var O = n(L), P = n(M), Q = s(O, P), R = s(P, O), S = [];
Q.forEach(function (T) {
var U = [(T.a[0] + T.b[0]) / 2, (T.a[1] + T.b[1]) / 2], V = t(U, [T.b[0] - T.a[0], T.b[1] - T.a[1]], P);
if (u(N, true, V)) S.push({ a: T.a, b: T.b, tag: T.tag });
});
R.forEach(function (T) {
var U = [(T.a[0] + T.b[0]) / 2, (T.a[1] + T.b[1]) / 2], V = t(U, [T.b[0] - T.a[0], T.b[1] - T.a[1]], O);
if (u(N, false, V)) S.push(N === "diferenca" ? { a: T.b, b: T.a, tag: T.tag } : { a: T.a, b: T.b, tag: T.tag });
});
return x(S);
}
function A(L, M) { return z(L, M, "uniao"); }
function B(L, M) { return z(L, M, "inter"); }
function C(L, M) { return z(L, M, "diferenca"); }
function D(L) {
var M = e(L).filter(function (P) { return e(P).length; });
if (!M.length) return [];
while (M.length > 1) { var N = [], O; for (O = 0; O < M.length; O += 2) N.push(O + 1 < M.length ? A(M[O], M[O + 1]) : M[O]); M = N; }
return M[0];
}
function E(L, M) {
var N = [];
e(L).forEach(function (O) {
var P = i([O[0], O[1], O[2]], M), Q = P.p.length, R;
if (Q < 3) return;
for (R = 0; R < Q; R++) N.push({ a: P.p[R], b: P.p[(R + 1) % Q], tag: M });
});
return x(N);
}
function F(L, M, N) { return t([M, N], [1, 0], n(L)) !== 0; }
function G(L, M, N, O) {
var P = O[0] - N[0], Q = O[1] - N[1], R = P * P + Q * Q, S = R > 0 ? Math.max(0, Math.min(1, ((L - N[0]) * P + (M - N[1]) * Q) / R)) : 0;
return Math.sqrt(Math.pow(N[0] + P * S - L, 2) + Math.pow(N[1] + Q * S - M, 2));
}
function H(L, M, N) { var O = Infinity, P; for (P = 0; P + 1 < N.length; P++) O = Math.min(O, G(L, M, N[P], N[P + 1])); return O; }
function I(L, M, N) {
N = N || {};
var O = [], P = N.tag == null ? "" : N.tag, Q = N.juncao === "redondo" ? "redondo" : "bisel", R = [], S;
e(L).forEach(function (ga) { var ha = Array.isArray(ga) ? [+ga[0], +ga[1]] : [+ga.x, +ga.z]; var ia = O[O.length - 1]; if (d(ha[0]) && d(ha[1]) && (!ia || Math.abs(ia[0] - ha[0]) + Math.abs(ia[1] - ha[1]) > 1e-9)) O.push(ha); });
if (O.length < 2 || !(M > 0)) return [];
function T(ga, ha) { var ia = ha[0] - ga[0], ja = ha[1] - ga[1], ka = Math.sqrt(ia * ia + ja * ja); return [-ja / ka, ia / ka, ia / ka, ja / ka]; }
for (S = 0; S + 1 < O.length; S++) {
var U = O[S], V = O[S + 1], W = T(U, V);
var X = j([[U[0] + W[0] * M, U[1] + W[1] * M], [V[0] + W[0] * M, V[1] + W[1] * M], [V[0] - W[0] * M, V[1] - W[1] * M], [U[0] - W[0] * M, U[1] - W[1] * M]], P);
if (X.length) R.push(X);
}
for (S = 1; S + 1 < O.length; S++) {
var Y = T(O[S - 1], O[S]), Z = T(O[S], O[S + 1]), _ = O[S], $ = q(Y[2], Y[3], Z[2], Z[3]);
if (Math.abs($) < 0.0087) continue;
if (Q === "redondo") {
var aa = 16, ba = M / Math.cos(c / aa), ca = [], da;
for (da = 0; da < aa; da++) ca.push([_[0] + ba * Math.cos(2 * c * (da + 0.5) / aa), _[1] + ba * Math.sin(2 * c * (da + 0.5) / aa)]);
R.push(j(ca, P));
} else {
var ea = $ > 0 ? -1 : 1;
var fa = j([[_[0], _[1]], [_[0] + ea * Y[0] * M, _[1] + ea * Y[1] * M], [_[0] + ea * Z[0] * M, _[1] + ea * Z[1] * M]], P);
if (fa.length) R.push(fa);
}
}
return D(R);
}
function J(L, M) {
var N = e(L).map(function (Q) { return Array.isArray(Q) ? [+Q[0], +Q[1]] : [+Q.x, +Q.z]; });
if (N.length < 3) return N;
var O = new Array(N.length), P; for (P = 0; P < N.length; P++) O[P] = false; O[0] = O[N.length - 1] = true;
(function Q(R, S) {
var T = 0, U = -1, V;
for (V = R + 1; V < S; V++) { var W = G(N[V][0], N[V][1], N[R], N[S]); if (W > T) { T = W; U = V; } }
if (T > M && U >= 0) { O[U] = true; Q(R, U); Q(U, S); }
})(0, N.length - 1);
return N.filter(function (Q, R) { return O[R]; });
}
var K = { VERSAO: 1, EPS: b, anel: i, regiao: j, area: k, areaPts: f, perimetro: l, perimetroPts: g, clonar: m, arestas: n, caixa: o, centroide: p,
uniao: A, intersecao: B, diferenca: C, uniaoLista: D, deTriangulos: E, contem: F, distSeg: G, distPolilinha: H,
buffer: I, simplificar: J, inverter: h, limpar: y };
a.InfLoteRegiao = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
