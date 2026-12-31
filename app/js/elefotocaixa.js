/*RA:0209a93ab090af3e73878a08051dd143:f9ef5a2d565367a23cb3dd628a9a9544*/
(function (a) {
"use strict";
var b = Math.PI, c = b * 2;
function d() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (K) { return null; } } return null; }
function e() { if (a.EleFotoDin) return a.EleFotoDin; if (typeof require === "function") { try { return require("./elefotodin.js"); } catch (K) { return null; } } return null; }
function f(K, L, M, N, O) {
var P = [], Q = K / 2 - M, R = L / 2 - M; N = Math.max(0.05, Math.min(N, Q - 0.1, R - 0.1));
[[1, -1, -b / 2], [1, 1, 0], [-1, 1, b / 2], [-1, -1, b]].forEach(function (S) { for (var T = 0; T <= O; T++) { var U = S[2] + b / 2 * T / O; P.push([S[0] * (Q - N) + N * Math.cos(U), S[1] * (R - N) + N * Math.sin(U)]); } });
return P;
}
function h(K) { var L = [], M = K / 2 / Math.cos(b / 8), N; for (N = 0; N < 8; N++) { var O = b / 8 + c * N / 8 - b / 4; L.push([M * Math.cos(O), M * Math.sin(O)]); } return L; }
function i(K, L, M, N) { var O = [], P; for (P = 0; P < L; P++) O.push([(M || 0) + K * Math.cos(c * P / L), (N || 0) + K * Math.sin(c * P / L)]); return O; }
function j(K, L, M, N) {
var O = 1.35 / K, P = 0.8 / K, Q = 1.2, R = [], S;
for (S = 0; S < 2; S++) {
var T = M + b * S + O, U = M + b * (S + 1) - O, V = [], W; function em(X, Y) { V.push([X * Math.cos(Y), X * Math.sin(Y)]); }
em(K - L / 2, T); em(K + L / 2 + Q, T); em(K + L / 2 + Q, T + P);
for (W = 0; W <= N; W++) em(K + L / 2, T + P + (U - T - 2 * P) * W / N);
em(K + L / 2 + Q, U - P); em(K + L / 2 + Q, U); em(K - L / 2, U);
for (W = 1; W < N; W++) em(K - L / 2, U - (U - T) * W / N);
R.push(V);
}
return R;
}
function k(K, L, M, N) { return d().anel(K, L.map(function (O) { return [O[0], O[1], M, N || 0]; })); }
function l(K, L, M, N) {
var O = d(), P = [], Q = [], R = [], S = [], T; function U(V, W) { for (T = 0; T < V.n; T++) { W.push(Q.length); Q.push(V.i + T); var X = K.v[V.i + T]; P.push([X[0], X[1]]); } }
U(L, R); M.forEach(function (V) { var W = []; U(V, W); S.push(W); });
O.chapa.triangular(P, R, S).forEach(function (V) { if (N) O.tri(K, Q[V[0]], Q[V[1]], Q[V[2]]); else O.tri(K, Q[V[0]], Q[V[2]], Q[V[1]]); });
}
function m(K, L, M, N, O) {
var P = d(), Q = L.n, R; for (R = 0; R < Q; R++) { if (O && O(R)) continue; var S = (R + 1) % Q; if (N) { P.tri(K, L.i + S, L.i + R, M.i + R); P.tri(K, L.i + S, M.i + R, M.i + S); } else { P.tri(K, L.i + R, L.i + S, M.i + S); P.tri(K, L.i + R, M.i + S, M.i + R); } }
}
function n(K, L, M, N, O) {
var P = d(), Q = [], R = [], S = [], T = []; function U(V, W) { var X = N(V[0], V[1]); K.v.push([X[0], X[1], X[2], 0]); R.push(K.v.length - 1); Q.push(V); W.push(R.length - 1); }
L.forEach(function (V) { U(V, S); }); M.forEach(function (V) { var W = []; V.forEach(function (X) { U(X, W); }); T.push(W); });
P.chapa.triangular(Q, S, T).forEach(function (V) { if (O) P.tri(K, R[V[0]], R[V[2]], R[V[1]]); else P.tri(K, R[V[0]], R[V[1]], R[V[2]]); });
return T.map(function (V) { return V.map(function (W) { return R[W]; }); });
}
function o(K, L) { return L.map(function (M) { var N = K.v[M]; K.v.push([N[0], N[1], N[2], -0.45]); return K.v.length - 1; }); }
function p(K) { var L = [], M; for (M = 0; M < K.n; M++) L.push(K.i + M); return L; }
function q(K, L, M) { L = o(K, L); M = o(K, M); var N = d(), O = L.length, P; for (P = 0; P < O; P++) { var Q = (P + 1) % O; N.tri(K, L[Q], L[P], M[P]); N.tri(K, L[Q], M[P], M[Q]); } }
function r(K, L, M, N, O, P, Q) { var R = K.v.length; [[M, O], [N, O], [N, P], [M, P]].forEach(function (S) { var T = L(S[0], S[1]); K.v.push([T[0], T[1], T[2], Q]); }); d().tri(K, R, R + 1, R + 2); d().tri(K, R, R + 2, R + 3); }
function s(K, L, M, N, O, P, Q, R) { for (var S = 0; S < 2; S++) for (var T = 0; T < P; T++) { var U = R == null ? 0.14 : R, V = O + b * S + U + (b - 2 * U) * T / P, W = O + b * S + U + (b - 2 * U) * (T + 1) / P, X = K.v.length; [[M - N, V], [M + N, V], [M + N, W], [M - N, W]].forEach(function (Y) { var Z = L(Y[0] * Math.cos(Y[1]), Y[0] * Math.sin(Y[1])); K.v.push([Z[0], Z[1], Z[2], Q]); }); d().tri(K, X, X + 1, X + 2); d().tri(K, X, X + 2, X + 3); } }
function t(K, L, M, N, O, P) {
var Q = d(); Q.abrir(K); var R = k(K, P || L, M), S = k(K, L, N), T = []; m(K, R, S, false); l(K, R, [], false);
(O || []).forEach(function (U) { var V = k(K, U.p, N), W = k(K, U.p, U.fundo); m(K, W, V, true); l(K, W, [], true); T.push(V); });
l(K, S, T, true); Q.fechar(K);
}
function u(K, L, M) {
var N = L.nv, O = L.fora.map(function ($) { return k(K, $.c, $.z); }), P = L.dentro.map(function ($) { return k(K, $.c, $.z); }), Q, R = L.lados || {}, S = N === 0, T = 9;
function U($) { var aa = []; $.forEach(function (ba) { j(ba.R, L.w, ba.a || 0, T).forEach(function (ca) { aa.push(ca.map(function (da) { return [ba.u + da[0], ba.z + da[1]]; })); }); }); return aa; }
function V($) { return S && !!R[$]; }
for (Q = 1; Q < O.length; Q++) m(K, O[Q - 1], O[Q], false, Q - 1 === L.faixaF ? V : null);
for (Q = 1; Q < P.length; Q++) m(K, P[Q - 1], P[Q], true, Q - 1 === L.faixaD ? V : null);
function W($, aa, ba) {
var ca = $[aa], da = $[aa + 1], ea = ca.c.length, fa = ca.c[ba], ga = ca.c[(ba + 1) % ea], ha = da.c[ba], ia = da.c[(ba + 1) % ea], ja = Math.sqrt((ga[0] - fa[0]) * (ga[0] - fa[0]) + (ga[1] - fa[1]) * (ga[1] - fa[1])), ka = Math.sqrt((ia[0] - ha[0]) * (ia[0] - ha[0]) + (ia[1] - ha[1]) * (ia[1] - ha[1])), la = (ga[0] - fa[0]) / ja, ma = (ga[1] - fa[1]) / ja;
function na(oa, pa) { var qa = (pa - ca.z) / (da.z - ca.z); return [(fa[0] + ga[0]) / 2 * (1 - qa) + (ha[0] + ia[0]) / 2 * qa + la * oa, (fa[1] + ga[1]) / 2 * (1 - qa) + (ha[1] + ia[1]) / 2 * qa + ma * oa, pa]; }
return { P: na, quad: [[-ja / 2, ca.z], [ja / 2, ca.z], [ka / 2, da.z], [-ka / 2, da.z]], nx: ma, ny: -la };
}
Object.keys(R).forEach(function ($) {
$ = +$; var aa = W(L.fora, L.faixaF, $), ba = W(L.dentro, L.faixaD, $);
if (S) { var ca = U(R[$]), da = n(K, aa.quad, ca, aa.P, false), ea = n(K, ba.quad, ca, ba.P, true); da.forEach(function (ha, ia) { q(K, ea[ia], ha); }); }
if (M) {
var fa = function (ha, ia) { var ja = aa.P(ha, ia); return [ja[0] + aa.nx * 0.05, ja[1] + aa.ny * 0.05, ja[2]]; }, ga = function (ha, ia) { var ja = ba.P(-ha, ia); return [ja[0] - ba.nx * 0.05, ja[1] - ba.ny * 0.05, ja[2]]; };
R[$].forEach(function (ha) { M(fa, ha.u, ha.z, ha, true); M(ga, -ha.u, ha.z, ha, false); }); if (L.risca) L.risca($, fa, ga);
}
});
var X = [], Y = [], Z = O[0], _ = P[0];
if (L.fundo) {
if (S) L.fundo.forEach(function ($) { j($.R, L.w, $.a || 0, T).forEach(function (aa) { var ba = aa.map(function (ea) { return [$.x + ea[0], $.y + ea[1]]; }), ca = k(K, ba, L.fora[0].z), da = k(K, ba, L.dentro[0].z); q(K, p(ca), p(da)); X.push(ca); Y.push(da); }); });
l(K, Z, X, false); l(K, _, Y, true);
if (M) L.fundo.forEach(function ($) { M(function (aa, ba) { return [-aa, ba, L.fora[0].z - 0.05]; }, -$.x, $.y, $, true); M(function (aa, ba) { return [aa, ba, L.dentro[0].z + 0.05]; }, $.x, $.y, $, false); });
} else w(K, Z, _, false);
return { fora: O, dentro: P };
}
function v(K, L) { w(K, L.fora[L.fora.length - 1], L.dentro[L.dentro.length - 1], true); }
function w(K, L, M, N) { var O = d(), P; for (P = 0; P < L.n; P++) { var Q = (P + 1) % L.n; if (N) { O.tri(K, L.i + P, L.i + Q, M.i + Q); O.tri(K, L.i + P, M.i + Q, M.i + P); } else { O.tri(K, L.i + P, M.i + Q, L.i + Q); O.tri(K, L.i + P, M.i + P, M.i + Q); } } }
function x(K, L, M, N, O, P, Q, R, S, T, U) {
var V = Math.cos(N - b / 2), W = Math.sin(N - b / 2), X = T === 0 ? 6 : 2, Y, Z = [], _ = [], $ = [], aa = U == null ? -0.8 : U; function ba(ga) { return [L + ga[0] * V - ga[1] * W, M + ga[0] * W + ga[1] * V]; }
Z.push([P, O], [-P, O]); var ca = Math.min(0.9, (P - Q) / O), da = b - ca * 0.9, ea = c + ca * 0.9; for (Y = 0; Y <= X; Y++) { var fa = da + (ea - da) * Y / X; Z.push([Q * Math.cos(fa), Q * Math.sin(fa)]); }
_ = Z.map(function (ga, ha) { return ha < 2 ? ga : [ga[0] * 1.15, ga[1] + (O - ga[1]) * 0.55]; });
if (T === 0) {
$.push({ p: i(1.5, 8), fundo: aa - R * 0.8 });
function xb(ga) { var ha = Q * Math.cos(ea), ia = Q * Math.sin(ea); return ha + (P - ha) * (ga - ia) / (O - ia); }
if (S === 1) $.push({ p: [[-2.1, 3.1], [2.1, 3.1], [2.1, O - 1.2], [-2.1, O - 1.2]], fundo: aa - R * 0.6 });
else if (O > 6) [1, -1].forEach(function (ga) { var ha = 2.6, ia = O - 1.5, ja = [[0.75, ha + 0.3], [xb(ha) - 1.3, ha], [xb(ia) - 1.5, ia], [0.75, ia]]; if (ga < 0) ja = ja.map(function (ka) { return [-ka[0], ka[1]]; }).reverse(); $.push({ p: ja, fundo: aa - R * 0.6 }); });
}
t(K, Z.map(ba), aa - R, aa, $.map(function (ga) { return { p: ga.p.map(ba), fundo: ga.fundo }; }), _.map(ba));
}
function y() { var K = {}, L = d(); ["corpo", "risco", "marca"].forEach(function (M) { K[M] = L.Bruta(); K[M].luz = true; }); return K; }
var z = 1;
var A = { P: 10.5, M: 13, G: 16.5 };
function B(K, L, M) {
return K.filter(function (N) { return Math.abs(N.u != null ? N.u : N.x) + N.R + 1.4 < L && Math.abs(N.u != null ? 0 : N.y) + N.R + 1.4 < M; });
}
function C(K, L) {
var M = Math.round(K.mod || 0), N = K.W * 1000, O = K.H * 1000, P = K.D * 1000, Q = K.t * 1000, R = K.fv * 1000, S = (K.fh || 0) * 1000, T = L || 0, U = y(), V = T === 0 ? 3 : 1, W = U.corpo;
if (!(N > 35 && O > 35 && P > 25 && Q > 0.5 && Q < 8)) throw new Error("medida fora do esperado (" + [N, O, P].join(" × ") + ", parede " + Q + " mm)");
var X = N > 85, Y = -P / 2, Z, _, $, aa, ba = -0.42, ca = {}, da, ea, fa, ga = d();
function ha(Ca, Da, Ea) { return { z: Ca, c: f(N, O, Da, Ea, V) }; }
if (M === 2) {
var ia = Math.min(5, P * 0.12); Z = T === 2 ? [ha(-P, 0, 4), ha(0, 0, 4)] : [ha(-P, ia, 3), ha(-P + ia * 0.3, ia * 0.3, 5.5), ha(-P + ia, 0, 6.5), ha(0, 0, 6.5)];
_ = T === 2 ? [ha(-P + Q, Q, 3), ha(0, Q, 3)] : [ha(-P + Q, ia, 2.5), ha(-P + ia, Q, 5.5), ha(0, Q, 5.5)]; $ = Z.length - 2; aa = _.length - 2; ea = [1.2, 0.7];
} else if (M === 1) {
Z = T === 2 ? [ha(-P, 4.4, 2), ha(0, 1.4, 2)] : [ha(-P, 5.6, 1.4), ha(-P + 1.4, 4.4, 2.4), ha(-7, 2.5, 3), ha(-7, 0, 3), ha(-4.2, 0, 3), ha(-4.2, 1.5, 3), ha(0, 1.4, 3)];
_ = T === 2 ? [ha(-P + Q, 4.4 + Q, 2), ha(0, 1.4 + Q, 2)] : [ha(-P + Q, 4.4 + Q, 1.6), ha(-7, 2.6 + Q, 2.4), ha(0, 1.4 + Q, 2.4)]; $ = T === 2 ? 0 : 1; aa = 0;
} else {
Z = T === 2 ? [ha(-P, 3, 4), ha(0, 1, 4)] : [ha(-P, 5.4, 2.5), ha(-P + 0.8, 3.9, 4), ha(-P + 2.4, 3.3, 4.5), ha(-P + 3.4, 3.3, 4.5), ha(-P + 3.4, 2.1, 5), ha(-9.3, 2.1, 5), ha(-9.3, 0, 5.5), ha(-7.3, 0, 5.5), ha(-7.3, 1, 5), ha(0, 1, 5)];
_ = T === 2 ? [ha(-P + Q, 3 + Q, 3), ha(0, 1 + Q, 3)] : [ha(-P + Q, 3.3 + Q, 3), ha(-P + 5.2, 3.3 + Q, 3), ha(-P + 5.2, 2.1 + Q, 3.4), ha(-9.3, 2.1 + Q, 3.4), ha(-7.3, 1 + Q, 3.8), ha(0, 1 + Q, 3.8)]; $ = T === 2 ? 0 : 4; aa = T === 2 ? 0 : 2;
}
var ja = Math.max(Z[$].z, _[aa].z), ka = Z[$ + 1].z, la = Math.min(Y - ja, ka - Y) - 0.9;
function ma(Ca) { return B(Ca, 1e9, 1e9).filter(function (Da) { return Da.R + 0.3 < la; }); }
var na, oa; if (M === 2) { na = [[-0.216 * O, 14.3], [0.216 * O, 14.3]]; oa = X ? [[-0.216 * N, 14.3], [0.216 * N, 14.3]] : [[0, 14.3]]; }
else if (M === 1) { na = [[-39.5, A.P], [0, A.M], [39.5, A.P]]; oa = X ? na : [[0, A.M]]; }
else { na = [[-32, A.M], [0, A.P], [32, A.M]]; oa = X ? na : [[-14.7, A.P], [12.5, A.M]]; }
var pa = M === 1 ? 1.1 : M === 2 ? 0.4 : 0;
function qa(Ca, Da, Ea) { return ma(Ca.map(function (Fa) { return { u: Fa[0] * (Ea || 1), z: Y, R: Fa[1], a: pa }; }).filter(function (Fa) { return Math.abs(Fa.u) + Fa.R + 1.6 < Da; })); }
var ra = V + 1; ca[V] = qa(na, O / 2 - 7); ca[V + ra] = qa(oa, N / 2 - 7, -1); ca[V + 2 * ra] = qa(na, O / 2 - 7, -1); ca[V + 3 * ra] = qa(oa, N / 2 - 7);
Object.keys(ca).forEach(function (Ca) { if (!ca[Ca].length) delete ca[Ca]; });
if (M === 2) da = X ? [[-0.23 * N, 0.23 * O], [0.23 * N, 0.23 * O], [-0.23 * N, -0.23 * O], [0.23 * N, -0.23 * O]].map(function (Ca) { return { x: Ca[0], y: Ca[1], R: 14.3, a: 0.4 }; }) : [{ x: 0, y: 0.235 * O, R: 14.3, a: 0.4 }, { x: 0, y: -0.235 * O, R: 14.3, a: 0.4 }];
else if (M === 1) da = X ? [{ x: -31.7, y: 22.3, R: A.M, a: 1.9 }, { x: 28.4, y: 17.8, R: A.G, a: 1.1 }, { x: 0, y: 0, R: A.P, a: b / 2 }, { x: -29, y: -17.3, R: A.G, a: 1.1 }, { x: 30.9, y: -21.4, R: A.M, a: 1.9 }] : [{ x: 0, y: 0, R: A.M, a: 1.1 }];
else da = X ? [{ x: -26, y: 24.7, R: A.M }, { x: 26, y: 24.7, R: A.G }, { x: 0, y: 0, R: A.M }, { x: -26, y: -24.3, R: A.G }, { x: 26, y: -24.3, R: A.M }] : [{ x: 0, y: 33, R: A.M }, { x: 0, y: 0, R: A.G, a: -0.6 }, { x: 0, y: -33, R: A.M }];
da = B(da, N / 2 - 4.5, O / 2 - 4.5); if (T === 2) { ca = {}; da = []; }
function sa(Ca, Da, Ea, Fa, Ga) {
function Ha(Ia, Ja) { return Ca(Da + Ia, Ea + Ja); } if (T === 2) return;
if (T === 1) { if (Ga || M !== 2) s(U.risco, Ha, Fa.R, 0.45, Fa.a || 0, 6, ba); return; }
if (M === 2) { s(U.risco, Ha, 11.3, 0.22, (Fa.a || 0) + 0.5, 12, -0.3, 0.05); if (Ga) s(U.risco, Ha, 3.2, 1.2, 0, 5, -0.12, 0); }
}
ga.abrir(W);
fa = u(W, { fora: Z, dentro: _, faixaF: $, faixaD: aa, lados: ca, fundo: da, nv: T, w: z,
risca: M === 0 && T === 0 ? function (Ca, Da) {
var Ea = Ca === V || Ca === V + 2 * ra, Fa = Ea ? O / 2 : N / 2, Ga = -P + 5.8, Ha = -11.6; if (Fa < 40) return; [-1, 1].forEach(function (Ia) { [Ga, Ha].forEach(function (Ja) { r(U.risco, Da, Ia * 15.5 - 10.5, Ia * 15.5 + 10.5, Ja - 0.3, Ja + 0.3, -0.3); }); });
} : null }, sa);
v(W, fa); ga.fechar(W);
if (T === 2) return U;
var ta = (M === 1 ? 1.4 : M === 2 ? 0 : 1) + Q, ua = O / 2 - ta + 0.5 - R / 2, va = S > 5 ? [-S / 2, S / 2] : [0];
if (ua > 2 && R > 20) va.forEach(function (Ca) { [1, -1].forEach(function (Da) {
if (M === 2) {
var Ea = T === 0 ? 8 : 4, Fa, Ga = [[6.6, ua], [-6.6, ua]]; for (Fa = 0; Fa <= Ea; Fa++) Ga.push([6.6 * Math.cos(b + b * Fa / Ea), 6 * Math.sin(b + b * Fa / Ea)]); Ga = Ga.map(function (Oa) { return Da > 0 ? [Ca + Oa[0], R / 2 + Oa[1]] : [Ca - Oa[0], -R / 2 - Oa[1]]; });
ga.abrir(W); var Ha = k(W, Ga, -0.4 - Q), Ia = k(W, Ga, -0.4), Ja = [], Ka = []; m(W, Ha, Ia, false); if (T === 0) { var La = i(1.6, 10, Ca, Da * R / 2), Ma = k(W, La, -0.4 - Q), Na = k(W, La, -0.4); m(W, Ma, Na, true); Ja.push(Ma); Ka.push(Na); } l(W, Ha, Ja, false); l(W, Ia, Ka, true); ga.fechar(W);
} else x(W, Ca, Da * R / 2, Da * b / 2, ua, M === 1 ? 5.4 : 8.8, M === 1 ? 5.2 : 4, M === 1 ? 14 : 11, M, T);
}); });
if (M === 2) return U;
var wa = M === 1 ? 23 : X ? 14 : 20; if (T === 0) [[0, N, O], [1, O, N], [2, N, O], [3, O, N]].forEach(function (Ca) {
if (!X && Ca[0] % 2) return; if (Ca[2] / 2 < wa + 8) return; var Da = Math.cos(Ca[0] * b / 2), Ea = Math.sin(Ca[0] * b / 2), Fa = Ca[1] / 2;
function Ga(Ha, Ia, Ja, Ka, La, Ma) { var Na = [[Ha, Ja], [Ia, Ja], [Ia, Ka], [Ha, Ka]].map(function (Oa) { return [Oa[0] * Da - Oa[1] * Ea, Oa[0] * Ea + Oa[1] * Da]; }); t(W, Na, La, Ma); }
[-wa, wa].forEach(function (Ha) {
if (M === 0) Ga(Fa - 1.6, Fa - 0.15, Ha - 0.8, Ha + 0.8, -7.6, -0.5);
else { Ga(Fa - 1.9, Fa - 0.04, Ha - 2.8, Ha + 2.8, -8.2, -2); var Ia = [[Fa - 5.2, Ha - 4.6], [Fa - 3.7, Ha - 4.6], [Fa - 3.7, Ha + 4.6], [Fa - 5.2, Ha + 4.6]], Ja = [[Fa - 3.4, Ha - 2.9], [Fa - 1.7, Ha - 2.9], [Fa - 1.7, Ha + 2.9], [Fa - 3.4, Ha + 2.9]]; function g(Ka) { return [Ka[0] * Da - Ka[1] * Ea, Ka[0] * Ea + Ka[1] * Da]; } t(W, Ja.map(g), -P + 1.4, -7.4, [], Ia.map(g)); }
});
});
if (T === 0 && M === 0) {
var xa = -P + Q + 0.05, ya = function (Ca, Da) { return [Ca, Da, xa]; }, za = function (Ca, Da) { return [-Ca, Da, -P - 0.05]; };
[ya, za].forEach(function (Ca) { if (X) { [-1, 1].forEach(function (Da) { r(U.risco, Ca, Da * 44 - 0.7, Da * 44 + 0.7, -8, 8, -0.3); r(U.risco, Ca, -7.5, 7.5, Da * 43 - 0.7, Da * 43 + 0.7, -0.3); }); } else [-1, 1].forEach(function (Da) { [-1, 1].forEach(function (Ea) { r(U.risco, Ca, Da * 22.4 - 0.3, Da * 22.4 + 0.3, Ea * 17.5 - 10.5, Ea * 17.5 + 10.5, -0.3); }); }); });
}
if (T === 0 && M === 1 && X && e()) { var Aa = e(), Ba = function (Ca, Da) { return [Ca, Da, -P + Q + 0.05]; }; Aa.texto(U.risco, "100 X 100", 0, -20, 3.4, Ba, { alinha: "centro", peso: 0.14, luz: 0.5 }); Aa.texto(U.risco, "4 X 4", 0, -25, 3.4, Ba, { alinha: "centro", peso: 0.14, luz: 0.5 }); Aa.texto(U.risco, "NBR 5431", 0, -30, 3.4, Ba, { alinha: "centro", peso: 0.14, luz: 0.5 }); }
return U;
}
function D(K, L) {
var M = Math.round(K.mod || 0), N = K.A * 1000, O = K.B * 1000, P = K.D * 1000, Q = K.t * 1000, R = L || 0, S = Math.max(0, Math.min((K.recuo || 0) * 1000, P * 0.55)), T = y(), U = T.corpo, V = d(), W = R === 0 ? 40 : R === 1 ? 24 : 12, X;
if (!(O > 50 && P > 30 && Q > 0.5 && Q < 8 && N >= O - 0.1)) throw new Error("medida fora do esperado (aro " + N + ", corpo " + O + ", altura " + P + " mm)");
var Y = -0.55 * P, Z = -0.42, _ = {}, $, aa = 0;
function ba(nb, ob, pb, qb, rb) { function sb(tb, ub) { return nb(ob + tb, pb + ub); } if (R === 2) return; if (R === 1) { if (rb || M !== 2) s(T.risco, sb, qb.R, 0.45, qb.a || 0, 6, Z); return; } if (M === 2) { s(T.risco, sb, 11.3, 0.22, (qb.a || 0) + 0.5, 12, -0.3, 0.05); if (rb) s(T.risco, sb, 3.2, 1.2, 0, 5, -0.12, 0); } }
function ca(nb, ob, pb, qb) { return nb.R + 1.72 < ob / 2 && nb.z - nb.R - 1.4 > pb && nb.z + nb.R + 1.4 < qb; }
function da(nb, ob, pb, qb) { var rb = {}, sb = (nb - 2 * Q) * Math.tan(b / 8); for (var tb = 0; tb < 8; tb++) { var ub = qb(tb); if (!ub) continue; var vb = { u: 0, z: Y, R: ub, a: aa }; if (ca(vb, sb, ob, pb)) rb[tb] = [vb]; } return R === 2 ? {} : rb; }
function ea(nb, ob, pb, qb, rb) {
var sb = rb || i(ob, W), tb = [], ub = []; V.abrir(U); var vb = k(U, sb, nb), wb = k(U, sb, nb + pb); m(U, vb, wb, false);
if (R === 0) qb.forEach(function (yb) { j(yb.R, z, yb.a || 0, 9).forEach(function (zb) { var Ab = zb.map(function (Db) { return [yb.x + Db[0], yb.y + Db[1]]; }), Bb = k(U, Ab, nb), Cb = k(U, Ab, nb + pb); q(U, p(Bb), p(Cb)); tb.push(Bb); ub.push(Cb); }); });
l(U, vb, tb, false); l(U, wb, ub, true); V.fechar(U);
if (R < 2) qb.forEach(function (yb) { ba(function (zb, Ab) { return [-zb, Ab, nb - 0.05]; }, -yb.x, yb.y, yb, true); ba(function (zb, Ab) { return [zb, Ab, nb + pb + 0.05]; }, yb.x, yb.y, yb, false); });
}
function fa(nb, ob, pb, qb, rb, sb, tb) {
var ub = R === 0 ? 10 : 4, vb = [[ob, -tb], [pb - tb, -tb]], wb; for (wb = 1; wb < ub; wb++) { var yb = -b / 2 + b * wb / ub; vb.push([pb - tb + tb * Math.cos(yb), tb * Math.sin(yb)]); } vb.push([pb - tb, tb], [ob, tb]);
function zb(Hb) { return [Hb[0] * Math.cos(nb) - Hb[1] * Math.sin(nb), Hb[0] * Math.sin(nb) + Hb[1] * Math.cos(nb)]; } V.abrir(U); var Ab = k(U, vb.map(zb), qb), Bb = k(U, vb.map(zb), rb), Cb = [], Db = []; m(U, Ab, Bb, false);
if (R === 0) { var Eb = i(sb, 10, pb - tb, 0).map(zb), Fb = k(U, Eb, qb), Gb = k(U, Eb, rb); m(U, Fb, Gb, true); Cb.push(Fb); Db.push(Gb); } l(U, Ab, Cb, false); l(U, Bb, Db, true); V.fechar(U);
}
if (M === 2) {
aa = 0.4; var ga = h(O), ha = h(O - 2 * Q); _ = da(O, -P, 0, function () { return 14.3; });
V.abrir(U); $ = u(U, { fora: [{ z: -P + Q, c: ga }, { z: 0, c: ga }], dentro: [{ z: -P + Q, c: ha }, { z: 0, c: ha }], faixaF: 0, faixaD: 0, lados: _, fundo: null, nv: R, w: z }, ba);
v(U, $); V.fechar(U); var ia = O / 2 / Math.cos(b / 8) + 0.6;
if (S > 1) ea(-P + S, 0, Q, [], h(O - 2 * Q - 0.6)); else ea(-P, R === 2 ? ia : ia, Q, R === 2 ? [] : [{ x: 0, y: 0, R: 14.3, a: 0.4 }, { x: 32.5, y: 0, R: 14.3, a: 0.4 }, { x: -32.5, y: 0, R: 14.3, a: 0.4 }, { x: 0, y: 32.5, R: 14.3, a: 0.4 }, { x: 0, y: -32.5, R: 14.3, a: 0.4 }].filter(function (nb) { return Math.sqrt(nb.x * nb.x + nb.y * nb.y) + nb.R + 1.4 < O / 2; }));
if (R < 2) [0, 1].forEach(function (nb) { var ob = b / 8 * 0 + b / 4 + b * nb, pb = ob + b / 2, qb = O / 2 - Q; fa(ob, O / 2 - 0.4, O / 2 + 14, -1 - Q, -1, 1.9, 7); var rb = Math.cos(pb), sb = Math.sin(pb), tb = R === 0 ? 8 : 4, ub = [[6.6, 0.4], [-6.6, 0.4]], vb; for (vb = 0; vb <= tb; vb++) ub.push([6.6 * Math.cos(b + b * vb / tb), -7 + 6 * Math.sin(b + b * vb / tb)]); ub = ub.map(function (Eb) { var Fb = qb + Eb[1]; return [Eb[0] * sb + Fb * rb, -Eb[0] * rb + Fb * sb]; });
V.abrir(U); var wb = k(U, ub, -0.4 - Q), yb = k(U, ub, -0.4), zb = [], Ab = []; m(U, wb, yb, false); if (R === 0) { var Bb = i(1.6, 10, (qb - 7) * rb, (qb - 7) * sb), Cb = k(U, Bb, -0.4 - Q), Db = k(U, Bb, -0.4); m(U, Cb, Db, true); zb.push(Cb); Ab.push(Db); } l(U, wb, zb, false); l(U, yb, Ab, true); V.fechar(U); });
return E(T);
}
if (R === 2) { V.abrir(U); $ = u(U, { fora: [{ z: -P + S, c: i((N + O) / 4, W) }, { z: 0, c: i(N / 2, W) }], dentro: [{ z: -P + S + Q, c: i((N + O) / 4 - Q, W) }, { z: 0, c: i(N / 2 - Q, W) }], faixaF: 0, faixaD: 0, lados: {}, fundo: [], nv: 2, w: 1 }, null); v(U, $); V.fechar(U); return E(T); }
var ja = M === 1 ? O : O + 2 * Q, ka = ja - 2 * Q, la = h(ja), ma = h(ka), na = M === 1 ? 13 : 13, oa = N / 2;
_ = da(ja, -P + (M === 1 ? 2 : 8), -na, function (nb) { return M === 1 ? (nb % 2 ? 0 : A.M - 0.25) : (nb === 0 || nb === 4 ? A.P : A.M); });
V.abrir(U);
if (M === 1) {
var pa = h(ja - 2.4), qa = k(U, pa, -P), ra = k(U, la, -P + 1.2), sa = k(U, la, -na + 1), ta = k(U, ma, -P + Q), ua = k(U, ma, -na + 1), va = [], wa = [];
m(U, qa, ra, false); ib(ra, sa, la, ta, ua, ma, -P + 1.2, -na + 1, -P + Q);
var xa = [{ x: 22.4, y: 0, R: A.M, a: 0 }, { x: -22.4, y: 0, R: A.M, a: 0 }, { x: 0, y: 22.6, R: A.P, a: b / 2 }, { x: 0, y: -22.6, R: A.P, a: b / 2 }].filter(function (nb) { return Math.abs(nb.x) + Math.abs(nb.y) + nb.R + 1.2 < ka / 2; });
if (R === 0) xa.forEach(function (nb) { j(nb.R, z, nb.a, 9).forEach(function (ob) { var pb = ob.map(function (sb) { return [nb.x + sb[0], nb.y + sb[1]]; }), qb = k(U, pb, -P), rb = k(U, pb, -P + Q); q(U, p(qb), p(rb)); va.push(qb); wa.push(rb); }); });
l(U, qa, va, false); l(U, ta, wa, true); l(U, sa, [ua], true); V.fechar(U);
xa.forEach(function (nb) { ba(function (ob, pb) { return [-ob, pb, -P - 0.05]; }, -nb.x, nb.y, nb, true); ba(function (ob, pb) { return [ob, pb, -P + Q + 0.05]; }, nb.x, nb.y, nb, false); });
if (R === 0) for (X = 0; X < 8; X += 2) if (_[X]) jb(X, ja, _[X][0]);
var ya = oa - Q, za = R === 0 ? 48 : 24; V.abrir(U); var Aa = [[oa - 0.5, -na], [oa, -na + 0.6], [oa, -0.5], [oa - 0.5, 0], [ya + 0.3, 0], [ya, -0.4], [ya, -na]].map(function (nb) { return k(U, i(nb[0], za), nb[1]); });
for (X = 0; X < 3; X++) m(U, Aa[X], Aa[X + 1], false); m(U, Aa[3], Aa[4], false); m(U, Aa[5], Aa[4], true); m(U, Aa[6], Aa[5], true); m(U, Aa[6], Aa[0], false); V.fechar(U);
var Ba = i(oa - 0.8, za), Ca = h(ja - 0.2), Da = k(U, Ba, -na + 0.3), Ea, Fa, Ga; V.abrir(U); Ea = k(U, Ba, -na + 1.5); Fa = k(U, Ca, -na + 0.3); Ga = k(U, Ca, -na + 1.5); m(U, Da, Ea, false); m(U, Fa, Ga, true); l(U, Da, [Fa], false); l(U, Ea, [Ga], true); V.fechar(U);
[0.38, 0.38 + b].forEach(function (nb) { var ob = 32.5; x(U, ob * Math.cos(nb), ob * Math.sin(nb), nb, ya + 0.5 - ob, 6.6, 3.6, 11, 0, R, -0.6); });
return E(T);
}
var Ha = oa - 2.6, Ia = oa, Ja = Ha - Q, Ka = -P + 8, La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa;
La = k(U, i(Ha, W), 0); Ma = k(U, i(Ha, W), -4); Na = k(U, i(Ia, W), -4); Oa = k(U, i(Ia, W), -na + 0.8); Pa = k(U, i(Ia - 0.8, W), -na);
m(U, Ma, La, false); l(U, Na, [Ma], true); m(U, Oa, Na, false); m(U, Pa, Oa, false);
Ta = k(U, la, -na); l(U, Pa, [Ta], false); Ua = k(U, la, Ka);
Va = k(U, ma, -na); Wa = k(U, ma, Ka);
ib(Ua, Ta, la, Wa, Va, ma, Ka, -na, Ka);
Qa = k(U, i(Ja, W), 0); Ra = k(U, i(Ja, W), -na); m(U, Ra, Qa, true); l(U, Ra, [Va], true); l(U, La, [Qa], true);
Sa = k(U, i(Ia, W), Ka); l(U, Sa, [Ua], true); Xa = k(U, i(Ia, W), -P); m(U, Xa, Sa, false);
var Ya = Ia - 1.7, Za = k(U, i(Ya, W), -P), _a = k(U, i(Ya, W), Ka - Q); m(U, Za, _a, true); l(U, Xa, [Za], false); l(U, _a, [$a(Ka - Q)], false); V.fechar(U);
function $a(nb) { var ob = k(U, ma, nb); m(U, ob, Wa, true); return ob; }
if (R === 0) for (X = 0; X < 8; X++) { var ab = b / 8 + b / 4 * X, bb = Math.cos(ab), cb = Math.sin(ab), db = ja / 2 / Math.cos(b / 8); kb(bb, cb, db - 0.8, Ia - 0.6, Ka + 0.0, Ka + 9); }
var eb = [{ x: 29.5, y: 0, R: A.G, a: b / 2 }, { x: -28.7, y: 0, R: A.M, a: b / 2 }, { x: 0, y: 28.9, R: A.P }, { x: 0, y: -27.8, R: A.P }], fb = S > 1; ea(-P + (fb ? S : 0.3), fb ? ka / 2 - 0.4 : Ya - 0.2, Q, eb.filter(function (nb) { return Math.abs(nb.x) + Math.abs(nb.y) + nb.R + 1.2 < ka / 2 + (fb ? 0 : 6); }));
if (R === 0) {
var gb = -P + (fb ? S : 0.3) + Q, hb = [[-6, 0], [6, 0], [6, 8]]; for (X = 1; X < 6; X++) hb.push([6 * Math.cos(b * X / 6), 8 + 6 * Math.sin(b * X / 6)]); hb.push([-6, 8]); lb(hb, gb - 0.3); [-1, 1].forEach(function (nb) { r(T.risco, function (ob, pb) { return [ob, pb, gb + 0.05]; }, 2, 20, nb * 7 - 0.3, nb * 7 + 0.3, -0.35); });
}
[b / 8, b / 8 + b].forEach(function (nb) { fa(nb, Ia - 1.2, Ia + 7.6, -8.4, -5.6, 1.6, 5.4); });
[b / 8 + b / 2, b / 8 + b * 1.5].forEach(function (nb) { var ob = 41.75; x(U, ob * Math.cos(nb), ob * Math.sin(nb), nb, Ja + 0.4 - ob, 8.2, 4.2, 14, 0, R, -0.8); });
return E(T);
function ib(nb, ob, pb, qb, rb, sb, tb, ub, vb) {
function wb(zb, Ab, Bb, Cb) { var Db = zb[Cb], Eb = zb[(Cb + 1) % 8], Fb = Math.sqrt((Eb[0] - Db[0]) * (Eb[0] - Db[0]) + (Eb[1] - Db[1]) * (Eb[1] - Db[1])), Gb = (Eb[0] - Db[0]) / Fb, Hb = (Eb[1] - Db[1]) / Fb, Ib = (Db[0] + Eb[0]) / 2, Jb = (Db[1] + Eb[1]) / 2; return { P: function (Kb, Lb) { return [Ib + Gb * Kb, Jb + Hb * Kb, Lb]; }, quad: [[-Fb / 2, Ab], [Fb / 2, Ab], [Fb / 2, Bb], [-Fb / 2, Bb]], nx: Hb, ny: -Gb }; }
function yb(zb) { return R === 0 && !!_[zb]; } m(U, nb, ob, false, yb); m(U, qb, rb, true, yb);
Object.keys(_).forEach(function (zb) {
zb = +zb; var Ab = wb(pb, tb, ub, zb), Bb = wb(sb, vb, ub, zb), Cb = _[zb][0];
if (R === 0) { var Db = j(Cb.R, z, Cb.a || 0, 9).map(function (Gb) { return Gb.map(function (Hb) { return [Cb.u + Hb[0], Cb.z + Hb[1]]; }); }), Eb = n(U, Ab.quad, Db, Ab.P, false), Fb = n(U, Bb.quad, Db, Bb.P, true); Eb.forEach(function (Gb, Hb) { q(U, Fb[Hb], Gb); }); }
ba(function (Gb, Hb) { var Ib = Ab.P(Gb, Hb); return [Ib[0] + Ab.nx * 0.05, Ib[1] + Ab.ny * 0.05, Ib[2]]; }, Cb.u, Cb.z, Cb, true); ba(function (Gb, Hb) { var Ib = Bb.P(-Gb, Hb); return [Ib[0] - Bb.nx * 0.05, Ib[1] - Bb.ny * 0.05, Ib[2]]; }, -Cb.u, Cb.z, Cb, false);
});
}
function jb(nb, ob, pb) {
var qb = b / 4 * nb, rb = Math.cos(qb), sb = Math.sin(qb), tb = 24, ub = ob / 2 - 0.3, vb = ob / 2 + 0.7, wb = pb.R + 0.9, yb = pb.R + 2.1;
function zb(Eb, Fb) { return d().anel(U, i(Eb, tb).map(function (Gb) { return [Fb * rb - Gb[0] * sb, Fb * sb + Gb[0] * rb, pb.z + Gb[1], 0]; })); }
V.abrir(U); var Ab = zb(yb, ub), Bb = zb(yb, vb), Cb = zb(wb, vb), Db = zb(wb, ub); [[Ab, Bb], [Bb, Cb], [Cb, Db], [Db, Ab]].forEach(function (Eb) { V.liga(U, Eb[0], Eb[1]); }); V.fechar(U);
}
function kb(nb, ob, pb, qb, rb, sb) {
var tb = 0.8, ub = [[pb, rb - 0.4], [qb, rb - 0.4], [pb, sb]], vb = d(); vb.abrir(U); var wb = vb.anel(U, ub.map(function (zb) { return [zb[0] * nb + tb * ob, zb[0] * ob - tb * nb, zb[1], 0]; })), yb = vb.anel(U, ub.map(function (zb) { return [zb[0] * nb - tb * ob, zb[0] * ob + tb * nb, zb[1], 0]; }));
vb.liga(U, wb, yb); vb.tri(U, wb.i, wb.i + 2, wb.i + 1); vb.tri(U, yb.i, yb.i + 1, yb.i + 2); vb.fechar(U);
}
function lb(nb, ob) { var pb = d(), qb = 1.2; pb.abrir(U); var rb = pb.anel(U, nb.map(function (wb) { return [0 - qb, wb[0], ob + wb[1], 0]; })), sb = pb.anel(U, nb.map(function (wb) { return [qb, wb[0], ob + wb[1], 0]; })); pb.liga(U, rb, sb); var tb = i(1.7, 8, 0, 7.5), ub = pb.anel(U, tb.map(function (wb) { return [-qb, wb[0], ob + wb[1], 0]; })), vb = pb.anel(U, tb.map(function (wb) { return [qb, wb[0], ob + wb[1], 0]; })); pb.liga(U, vb, ub);
mb(rb, ub, true); mb(sb, vb, false); pb.fechar(U); }
function mb(nb, ob, pb) { var qb = d(), rb = [], sb = [], tb = [], ub = [], vb; for (vb = 0; vb < nb.n; vb++) { tb.push(sb.length); rb.push(nb.i + vb); sb.push([U.v[nb.i + vb][1], U.v[nb.i + vb][2]]); } for (vb = 0; vb < ob.n; vb++) { ub.push(sb.length); rb.push(ob.i + vb); sb.push([U.v[ob.i + vb][1], U.v[ob.i + vb][2]]); } qb.chapa.triangular(sb, tb, [ub]).forEach(function (wb) { if (pb) qb.tri(U, rb[wb[0]], rb[wb[2]], rb[wb[1]]); else qb.tri(U, rb[wb[0]], rb[wb[1]], rb[wb[2]]); }); }
}
function E(K) { Object.keys(K).forEach(function (L) { K[L].v = K[L].v.map(function (M) { return [M[0], -M[2], M[1], M[3] || 0]; }); }); return K; }
var F = [["corpo", "corpo", "Caixa", "@"], ["risco", "risco", "Medalhas e fendas de recorte", "@", "plana"]];
function G(K, L) { return [C(K, L), F]; }
function H(K, L) { return [D(K, L), F]; }
function I(K) { return Math.round(K.mod || 0) === 2 ? 1 : 0.6; }
var J = { VERSAO: 1, GERADORES: { ele_caixa_luz: G, ele_caixa_oct: H }, ORCAMENTO: { ele_caixa_luz: 6500, ele_caixa_oct: 6500 }, SOMBRA: { ele_caixa_luz: I, ele_caixa_oct: I }, TOM_A_PARTE: true, MEDALHA: A, rasgos: j };
a.EleFotoCaixa = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
