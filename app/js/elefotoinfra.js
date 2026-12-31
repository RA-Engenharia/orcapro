/*RA:95d55ea76bc91adda186f1db710a0b13:857faa7dd3c8395e53a7945e04724b00*/
(function (a) {
"use strict";
var b = Math.PI;
function c(L, M) { if (a[L]) return a[L]; if (typeof require === "function") { try { return require(M); } catch (N) { return null; } } return null; }
function d() { return c("HidPecaFoto", "./hidpecafoto.js"); }
function e() { return c("EleFotoDin", "./elefotodin.js"); }
function f(L, M) { M.forEach(function (N) { if (!(L[N] > 0)) throw new Error("cota " + N + " fora do esperado (" + L[N] + ")"); }); }
function g(L) { return L === 0 ? 40 : L === 1 ? 20 : 12; }
function h() {
var L = {}, M = [];
return { G: L, L: M, m: function (N, O, P, Q) { if (!L[N]) { L[N] = d().Bruta(); L[N].luz = true; M.push([N, N, O, P, Q]); } return L[N]; } };
}
function i(L, M, N, O, P, Q) {
var R = d(), S = R.chapa, T = [], U, V = [], W, X;
function Y(ba) { var ca = S.area(ba) < 0 ? ba.slice().reverse() : ba, da = [], ea; for (ea = 0; ea < ca.length; ea++) { da.push(T.length); T.push(ca[ea]); } return da; }
U = Y(M); (N || []).forEach(function (ba) { V.push(Y(ba)); });
var Z = S.triangular(T, U, V);
R.abrir(L); var _ = L.v.length;
for (W = 0; W < T.length; W++) L.v.push(Q(T[W][0], T[W][1], O));
var $ = L.v.length; for (W = 0; W < T.length; W++) L.v.push(Q(T[W][0], T[W][1], P));
Z.forEach(function (ba) { R.tri(L, _ + ba[0], _ + ba[2], _ + ba[1]); R.tri(L, $ + ba[0], $ + ba[1], $ + ba[2]); });
function aa(ba, ca) { for (X = 0; X < ba.length; X++) { var da = ba[X], ea = ba[(X + 1) % ba.length]; if (ca) { R.tri(L, _ + da, $ + ea, _ + ea); R.tri(L, _ + da, $ + da, $ + ea); } else { R.tri(L, _ + da, _ + ea, $ + ea); R.tri(L, _ + da, $ + ea, $ + da); } } }
aa(U, false); V.forEach(function (ba) { aa(ba, true); });
R.fechar(L);
}
function j(L, M, N) { return [L, M, N]; }
function k(L, M, N, O, P, Q) {
var R = [], S, T = [[M - P, N + P, -90], [M - P, O - P, 0], [L + P, O - P, 90], [L + P, N + P, 180]];
T.forEach(function (U) { for (S = 0; S <= Q; S++) { var V = (U[2] + 90 * S / Q) * b / 180; R.push([U[0] + P * Math.cos(V), U[1] + P * Math.sin(V)]); } });
return R;
}
function l(L, M, N, O, P, Q) { var R = [], S; for (S = 0; S <= Q; S++) { var T = (O + (P - O) * S / Q) * b / 180; R.push([L + N * Math.cos(T), M + N * Math.sin(T)]); } return R; }
function m(L, M, N, O) { return l(L, M, N, 0, 360 - 360 / O, O - 1); }
function n(L, M) { return M.map(function (N) { return [N[0], N[1], L]; }); }
var o = [{ k: "baixo", t: [1, 0], n: [0, -1] }, { k: "dir", t: [0, 1], n: [1, 0] }, { k: "cima", t: [-1, 0], n: [0, 1] }, { k: "esq", t: [0, -1], n: [-1, 0] }];
function p(L, M, N) {
var O = d(), P = {}; O.abrir(L);
function Q(R, S, T, U) { var V = R.t[0] * S + R.n[0] * T, W = R.t[1] * S + R.n[1] * T, X = Math.round(V * 1e4) + "," + Math.round(W * 1e4) + "," + Math.round(U * 1e4); if (P[X] == null) { P[X] = L.v.length; L.v.push([V, W, U]); } return P[X]; }
o.forEach(function (R, S) {
var T = (S % 2 ? M.A : M.L) / 2, U = (S % 2 ? M.L : M.A) / 2, V = T - M.r, W = U - M.r, X = M.r - M.w, Y = [], Z;
function _(ja, ka) { var la = Math.abs(ja) - V; if (la <= 1e-9) return W + ka; if (la >= ka) throw new Error("a entrada passa do canto da caixa"); return W + Math.sqrt(ka * ka - la * la); }
function $(ja, ka) { var la = ka * b / 180, ma = Math.sin(la), na = Math.cos(la); Y.push({ ot: ja * (V + M.r * ma), on: W + M.r * na, it: ja * (V + X * ma), inn: W + X * na }); }
var aa = (N[R.k] || []).slice().sort(function (ja, ka) { return ja.c - ka.c; });
function ba(ja, ka) { if (!ja) return -1; var la = ka * ja.c + ja.R - V, ma = ka * ja.c + ja.r - V; return Math.max(la > 0 ? Math.asin(Math.min(1, la / M.r)) : -0.1, ma > 0 ? Math.asin(Math.min(1, ma / X)) : -0.1) * 180 / b; }
var ca = ba(aa[0], -1), da = ba(aa[aa.length - 1], 1);
for (Z = M.nc; Z >= 0; Z--) if (Z === M.nc || 45 * Z / M.nc > ca + 4) $(-1, 45 * Z / M.nc);
aa.forEach(function (ja, ka) {
for (Z = M.n / 2; Z >= 0; Z--) {
var la = 2 * b * Z / M.n, ma = Math.cos(la), na = Math.sin(la), oa = ja.c + ja.R * ma, pa = ja.c + ja.r * ma, qa = Z === 0 || Z === M.n / 2;
Y.push({ furo: ka, ponta: qa, ot: oa, on: _(oa, M.r), it: pa, inn: _(pa, X), ol: ja.z - (qa ? 0 : ja.R * na), oh: ja.z + (qa ? 0 : ja.R * na), il: ja.z - (qa ? 0 : ja.r * na), ih: ja.z + (qa ? 0 : ja.r * na) });
}
});
for (Z = 0; Z <= M.nc; Z++) if (Z === M.nc || 45 * Z / M.nc > da + 4) $(1, 45 * Z / M.nc);
Y.forEach(function (ja) {
ja.O = [Q(R, ja.ot, ja.on, M.z0), Q(R, ja.ot, ja.on, M.z1)]; ja.I = [Q(R, ja.it, ja.inn, M.z0), Q(R, ja.it, ja.inn, M.z1)];
if (ja.furo != null) { ja.OF = [Q(R, ja.ot, ja.on, ja.ol), Q(R, ja.ot, ja.on, ja.oh)]; ja.IF = [Q(R, ja.it, ja.inn, ja.il), Q(R, ja.it, ja.inn, ja.ih)]; }
});
function ea(ja, ka, la, ma) { O.tri(L, ja, ka, la); O.tri(L, ja, la, ma); }
function fa(ja, ka, la, ma, na, oa, pa) {
function qa(sa, ta, ua, va) { if (pa) ea(sa, va, ua, ta); else ea(sa, ta, ua, va); }
function ra(sa, ta, ua) { if (pa) O.tri(L, sa, ua, ta); else O.tri(L, sa, ta, ua); }
if (la && oa) { qa(ja, ma, oa[0], la[0]); qa(la[1], oa[1], na, ka); }
else if (oa) { ra(ja, ma, oa[0]); ra(ja, oa[0], ka); ra(ka, oa[0], na); }
else if (la) { ra(ja, ma, la[0]); ra(ma, na, la[0]); ra(la[0], na, ka); }
else qa(ja, ma, na, ka);
}
for (Z = 0; Z + 1 < Y.length; Z++) {
var ga = Y[Z], ha = Y[Z + 1], ia = ga.furo != null && ga.furo === ha.furo;
fa(ga.O[0], ga.O[1], ga.OF, ha.O[0], ha.O[1], ha.OF, false); fa(ga.I[0], ga.I[1], ga.IF, ha.I[0], ha.I[1], ha.IF, true);
ea(ga.O[1], ha.O[1], ha.I[1], ga.I[1]); ea(ga.O[0], ga.I[0], ha.I[0], ha.O[0]);
if (ia) { ea(ga.OF[0], ha.OF[0], ha.IF[0], ga.IF[0]); ea(ga.OF[1], ga.IF[1], ha.IF[1], ha.OF[1]); }
}
});
O.fechar(L);
}
function q(L) { return function (M, N, O) { return [L.o[0] + L.d[0] * M + L.u[0] * N + L.w[0] * O, L.o[1] + L.d[1] * M + L.u[1] * N + L.w[1] * O, L.o[2] + L.d[2] * M + L.u[2] * N + L.w[2] * O]; }; }
function r(L, M, N, O) {
var P = q(M), Q;
d().loft(L, N.map(function (R) { var S = []; for (Q = 0; Q < O; Q++) { var T = 2 * b * Q / O; S.push(P(R[0], R[1] * Math.cos(T), (R[2] || 0) + R[1] * Math.sin(T))); } return S; }), { volta: true });
}
function s(L, M, N, O) { var P = q(M), Q; d().loft(L, N.map(function (R) { var S = []; for (Q = 0; Q < O; Q++) { var T = 2 * b * Q / O; S.push(P(R[0], R[1] * Math.cos(T), R[1] * Math.sin(T))); } return S; })); }
function t(L, M, N, O, P, Q, R, S, T, U) {
var V = q(M);
function W(X, Y) { return l(0, 0, Y, N, O, U).concat(l(0, 0, T, O, N, U)).map(function (Z) { return V(X, Z[0], Z[1]); }); }
d().loft(L, [W(P, R), W(Q, S)]);
}
function u(L, M, N, O, P, Q) {
var R = d(), S = Q === 0 ? 20 : Q === 1 ? 12 : 8, T = L.m("parafusos", "Parafusos da tampa", "aço galvanizado estampado");
R.torno(T, [[-1.6, P * 0.62], [0.35, P], [1.05, P * 0.86], [1.5, P * 0.45], [1.6, 0]], S, { eixo: [0, 0, 1], c: [M, N, O] });
if (Q < 2) {
var U = L.m("fenda", "Fenda dos parafusos", "borracha preta", "plana"), V = 0.17 * P, W = 0.52 * P, X = O + 1.62;
[[W, V], [V, W]].forEach(function (Y) { var Z = U.v.length; [[-Y[0], -Y[1]], [Y[0], -Y[1]], [Y[0], Y[1]], [-Y[0], Y[1]]].forEach(function (_) { U.v.push([M + _[0], N + _[1], X]); }); R.tri(U, Z, Z + 1, Z + 2); R.tri(U, Z, Z + 2, Z + 3); });
}
}
function v(L, M, N, O, P, Q, R, S, T) {
var U = L.m(M, N, "@"), V = P + Q, W = T || 1.3, X = Math.min(1.6, R);
d().loft(U, [n(P, O(0)), n(V - W, O(0)), n(V - W * 0.42, O(W * 0.2)), n(V - W * 0.1, O(W * 0.6)), n(V, O(W)), n(V, O(W + 0.3)), n(V - R, O(W + 0.3)), n(V - R, O(X)), n(P, O(X))], { volta: true });
i(U, O(W + 0.3), S, V - R, V, j);
}
var w = 2.6, x = 8, y = 26, z = 22.25, A = -22.25;
function B(L) {
var M = L.L / 2, N = L.A / 2, O = L.n > 5.5;
return [
{ k: 1, lado: "dir", c: 0, E: { o: [M, 0, y], d: [1, 0, 0], u: [0, 1, 0], w: [0, 0, -1] }, usa: L.e1 },
{ k: 2, lado: "esq", c: 0, E: { o: [-M, 0, y], d: [-1, 0, 0], u: [0, 1, 0], w: [0, 0, -1] }, usa: L.e2 },
{ k: 3, lado: "fundo", E: { o: [A, 0, 0], d: [0, 0, -1], u: [0, 1, 0], w: [1, 0, 0] }, usa: L.e3 },
{ k: 4, lado: "baixo", c: O ? -z : 0, E: { o: [O ? -z : 0, -N, y], d: [0, -1, 0], u: [1, 0, 0], w: [0, 0, -1] }, usa: L.e4 },
{ k: 5, lado: "cima", c: O ? -z : 0, E: { o: [O ? z : 0, N, y], d: [0, 1, 0], u: [1, 0, 0], w: [0, 0, -1] }, usa: L.e5 }
].concat(O ? [{ k: 6, lado: "baixo", c: z, E: { o: [z, -N, y], d: [0, -1, 0], u: [1, 0, 0], w: [0, 0, -1] }, usa: L.e6 }] : []);
}
function C(L, M) {
f(L, ["L", "A", "H1", "E", "D1", "n", "Dt", "et", "e", "dn", "Da", "D2", "La"]);
if (!(L.D2 > L.dn && L.D1 > L.dn)) throw new Error("o eletroduto não cabe na entrada");
var N = h(), O = g(M), P = M === 0 ? 5 : M === 1 ? 3 : 1, Q = N.m("caixa", "Caixa do condulete", "@"), R = L.L / 2, S = L.A / 2, T = L.D1 / 2, U = B(L), V = {};
var W = L.H1 - 2.1, X = L.H1 - 1.1, Y = x - w, Z = 1.5;
U.forEach(function (ga) { if (ga.lado !== "fundo") (V[ga.lado] = V[ga.lado] || []).push({ c: ga.c, z: y, R: T + 0.35, r: T }); });
i(Q, k(-R, R, -S, S, x, P * 2), [m(A, 0, T, O)], 0, w, j);
p(Q, { L: L.L, A: L.A, r: x, w: w, z0: w, z1: W, nc: P, n: O }, V);
function _(ga, ha, ia, ja) {
function ka(la, ma) { var na = [[R - la, 10]].concat(l(R - x, S - x, ma, 0, 90, P * 2), l(-R + x, S - x, ma, 90, 180, P * 2), [[-R + la, 10]]); return na; }
i(Q, ka(ha, x - ha).concat(ka(w, Y).reverse()).map(function (la) { return [la[0], ga * la[1]]; }), [], ia, ja, j);
}
[1, -1].forEach(function (ga) { _(ga, 0, W, X); _(ga, Z, X, L.H1); });
var $ = L.E / 2, aa = R - w + 0.4, ba = 4.8, ca = M === 0 ? 8 : 4;
function da(ga, ha, ia, ja) {
var ka = [[aa, -10], [aa, 10]].concat([[R - w - 0.4, 9.2], [R - w - 1.1, 7.4], [R - w - 1.7, 5.8]], l($, 0, ba, 65, 295, ca), [[R - w - 1.7, -5.8], [R - w - 1.1, -7.4], [R - w - 0.4, -9.2]]);
i(Q, ka.map(function (la) { return [ga * la[0], la[1]]; }), ha ? [m(ga * $, 0, 1.5, M === 0 ? 12 : 8)] : [], ia, ja, j);
}
function ea(ga, ha, ia, ja) {
var ka = l(0, y, T - 1.35, ha, ia, ca), la = R - w - 1.1, ma = R - 0.9;
i(Q, ka.concat([[ka[ca][0], ja], [ka[0][0], ja]]), [], la, ma, function (na, oa, pa) { return [ga * pa, na, oa]; });
}
if (M < 2) [1, -1].forEach(function (ga) { da(ga, true, W - 3.4, W); da(ga, false, w, y - T + 1.35); ea(ga, 54.5, 125.5, W - 0.05); ea(ga, 234.5, 305.5, w); });
if (M === 0) {
[[0, 0, 2.8]].concat([[39.5, 21.7, 4.05], [-39.5, 21.7, 4.05], [39.5, -21.7, 4.05], [-39.5, -21.7, 4.05]]).forEach(function (ga) { d().torno(Q, [[w - 0.1, ga[2]], [w + 0.25, ga[2]]], 20, { eixo: [0, 0, 1], c: [ga[0], ga[1], 0] }); });
[90, 270].forEach(function (ga) { i(Q, l(0, 11.3, 2.8, ga + 14, ga + 166, 8).concat(l(0, 11.3, 1.5, ga + 166, ga + 14, 8)), [], w, 8.5, j); });
[1, -1].forEach(function (ga) { i(Q, [[ga * 2.6, w], [ga * 4.6, w], [ga * 2.6, 7]], [], 10.9, 11.7, function (ha, ia, ja) { return [ha, ja, ia]; }); });
}
U.forEach(function (ga) {
var ha = ga.E, ia;
if (ga.usa < 0.5) {
var ja = N.m("tampinhas", "Tampinhas das entradas sem uso", "@"), ka = T - 0.04, la = L.Dt / 2;
s(ja, ha, [[-w, ka], [-0.3, ka], [0, ka - 0.3]], O);
if (M < 2) [35, 145, 215, 325].forEach(function (ta) { t(ja, ha, ta - 17, ta + 17, -w - 0.1, -L.et, la, la - 0.5, la - 2.4, M === 0 ? 5 : 2); });
return;
}
var ma = N.m("adaptadores", "Adaptadores", "@"), na = L.dn / 2 + 0.1, oa = T - 0.04, pa = L.exc || 0, qa = 3, ra, sa;
if (pa < 0.01) {
ra = L.La - 6.7; sa = 4;
r(ma, ha, [[-qa, oa], [0, oa], [0, L.Da / 2], [sa, L.Da / 2], [sa, L.D2 / 2], [ra, L.D2 / 2], [ra, na], [1.5, na], [1.5, na - 0.7], [-qa, na - 0.7]], O);
if (M < 2) [0, 180].forEach(function (ta) { for (ia = -1; ia <= 1; ia++) t(ma, ha, ta + ia * 35.5 - 17.2, ta + ia * 35.5 + 17.2, -qa + 0.05, -6.7, oa + 0.4, oa - 0.3, na - 0.9, M === 0 ? 5 : 2); });
} else {
qa = 2.6; ra = L.La - qa;
r(ma, ha, [[-qa, oa], [0, oa], [0, L.Da / 2 - 0.3], [1, L.Da / 2], [2, L.Da / 2 - 0.5], [2.7, L.Da / 2 - 1.8, pa * 0.3], [3.1, L.D2 / 2 + 0.6, pa], [3.9, L.D2 / 2, pa], [ra, L.D2 / 2, pa], [ra, na, pa], [0.6, na, pa], [0.6, na - 0.6, pa], [-qa, na - 0.6, pa]], O);
if (M < 2) [0, 180].forEach(function (ta) { t(ma, ha, ta - 14, ta + 14, -qa + 0.05, -qa - 3, oa + 0.4, oa - 0.2, oa - 2.2, M === 0 ? 5 : 2); });
}
});
if (L.tampa > 0.5) {
var fa = P * 2; function ct(ga) { return k(-R + ga, R - ga, -S + ga, S - ga, x - ga, fa); }
v(N, "tampa", "Tampa cega", ct, X, L.e, 2.4, M < 2 ? [m($, 0, 2.3, M === 0 ? 20 : 12), m(-$, 0, 2.3, M === 0 ? 20 : 12)] : []);
[1, -1].forEach(function (ga) { i(N.G.tampa, [[ga * (R - 2.4), -9.9], [ga * (R - 0.05), -9.9], [ga * (R - 0.05), 9.9], [ga * (R - 2.4), 9.9]], [], W, X + 0.1, j); });
[1, -1].forEach(function (ga) { u(N, ga * $, 0, X + L.e, 3.5, M); });
}
D(N, L.giro || 0);
return [N.G, N.L];
}
function D(L, M) {
if (!M) return; var N = Math.cos(M * b / 180), O = Math.sin(M * b / 180); if (Math.abs(N) < 1e-9) N = 0; if (Math.abs(O) < 1e-9) O = 0;
Object.keys(L.G).forEach(function (P) { L.G[P].v = L.G[P].v.map(function (Q) { return [Q[0] * N - Q[1] * O, Q[0] * O + Q[1] * N, Q[2], Q[3] || 0]; }); });
}
var E = [[[0, 4.4], [2.5, 3.6], [23, 2.5], [46, 1.7], [70, 0.8]], [[0, 11], [5.5, 8.7], [11, 6.8], [16.5, 5.2], [22, 3.5], [27.5, 2.3], [33, 1.5], [40, 0.9], [60, 0.5]]];
var F = {
15: { furo: 65, apoio: [[65, 33], [65, -9.5]] },
20: { furo: 72, encaixe: [[84, 0]], pino: [[107, 17], [107, -17]] },
30: { furo: 160, apoio: [[142, 102], [142, 61], [142, -44], [142, -86]], pino: [[155, 43], [155, -28], [34, 170], [34, -160]] },
40: { furo: 190, encaixe: [[176, 142], [176, 48], [176, -47], [176, -142]], pino: [[208, 16], [208, -16]] }
};
function G(L, M) {
f(L, ["L", "A", "C", "Cb", "r", "px", "py1", "dn", "zb", "kx", "ky"]);
if (!(L.C > L.Cb && L.zb + L.dn / 2 < L.Cb && L.zb > L.dn / 2)) throw new Error("a boca do eletroduto não cabe na profundidade da caixa");
var N = h(), O = d(), P = g(M), Q = M === 0 ? 6 : M === 1 ? 3 : 1, R = L.Ra > 0 ? (M === 0 ? 14 : M === 1 ? 8 : 4) : 1, S = L.L / 2, T = L.A / 2, U = 2.2, V = L.Ra > 0;
var W = [T - L.py1].concat(L.py2 > 0 ? [T - L.py2] : []), X = L.forma > 0.5;
function Y(wa) { return X ? L.r + da(wa) * 1.3 : L.r; }
function Z(wa, xa, ya) {
var za = [], Aa = ya || Math.max(0.6, L.r - wa), Ba = S - wa, Ca = T - wa, Da = Ba - Aa, Ea, Fa, Ga = V ? -T + L.Ra : 0, Ha = L.Ra - wa, Ia = V ? Ga - Math.sqrt((Ha - Aa) * (Ha - Aa) - Da * Da) : -Ca + Aa, Ja = V ? Math.atan2(Ia - Ga, Da) * 180 / b : -90;
for (Ea = 0; Ea < R; Ea++) { Fa = (-180 - Ja + (2 * Ja + 180) * Ea / R) * b / 180; za.push(V ? [Ha * Math.cos(Fa), Ga + Ha * Math.sin(Fa)] : [-Da, -Ca]); }
za = za.concat(l(Da, Ia, Aa, Ja, 0, Q));
W.slice().reverse().forEach(function (Ka) { [[-7.2, 0], [-6, 1], [6, 1], [7.2, 0]].forEach(function (La) { za.push([Ba - (xa || 0) * La[1], Ka + La[0]]); }); });
za = za.concat(l(Da, Ca - Aa, Aa, 0, 90, Q), l(-Da, Ca - Aa, Aa, 90, 180, Q));
W.forEach(function (Ka) { [[7.2, 0], [6, 1], [-6, 1], [-7.2, 0]].forEach(function (La) { za.push([-Ba + (xa || 0) * La[1], Ka + La[0]]); }); });
return za.concat(l(-Da, Ia, Aa, 180, 360 - 180 - Ja, Q).slice(0, Q + (V ? 0 : 1)));
}
var _ = E[X ? 1 : 0].filter(function (wa) { return wa[0] < L.Cb - 6; }), $ = [], aa = 14, ba = X ? 5 : 0, ca;
function da(wa) { for (ca = 1; ca < _.length; ca++) if (wa <= _[ca][0]) return _[ca - 1][1] + (_[ca][1] - _[ca - 1][1]) * (wa - _[ca - 1][0]) / (_[ca][0] - _[ca - 1][0]); return _[_.length - 1][1] * Math.max(0, (L.Cb - wa) / (L.Cb - _[_.length - 1][0])); }
function ea(wa) { return wa < aa ? ba + da(0) - da(wa) : 0; }
var fa = _.map(function (wa) { return wa[0]; }); if (X) fa = fa.filter(function (wa) { return Math.abs(wa - aa) > 1; }).concat([aa - 0.01, aa]).sort(function (wa, xa) { return wa - xa; });
if (M === 2) fa = fa.filter(function (wa, xa) { return !(xa % 2) || wa >= L.Cb - 40 || Math.abs(wa - aa) < 0.02; });
fa.forEach(function (wa) { $.push(n(wa, Z(da(wa), ea(wa), Y(wa)))); });
[[L.Cb - 0.9, 0.1], [L.Cb - 0.8, 0.9], [L.Cb, 0.9]].forEach(function (wa) { $.push(n(wa[0], Z(wa[1]))); });
$.push(n(L.Cb, Z(U + 0.9)));
fa.slice().reverse().forEach(function (wa) { if (wa > U + 1) $.push(n(wa + (wa < aa ? 0 : 1.2) * (X && wa <= aa + 0.5 ? 1 : 0), Z(da(wa) + U, ea(wa), Math.max(0.8, Y(wa) - U)))); });
$.push(n(U, Z(da(U) + U + (X ? 1.5 : 0.4), ea(U), Math.max(0.8, Y(U) - U))));
if (M === 0) [12, 34].forEach(function (wa) { $.push(n(U, Z(da(U) + U + wa, 0, Math.max(0.8, Y(U) - U)))); });
O.loft(N.m("corpo", "Corpo da caixa", "@"), $);
if (M < 2) {
var ga = N.m("pastilhas", "Riscos das pastilhas", "borracha preta", "plana");
[[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(function (wa) { [16.4, 12.7].forEach(function (xa) { [[U + 0.05, 1], [-0.05, -1]].forEach(function (ya) {
for (var za = 0; za < 4; za++) { var Aa = l(wa[0] * L.kx, wa[1] * L.ky + L.k0, xa, za * 90 + 5, za * 90 + 85, M === 0 ? 8 : 4), Ba = l(wa[0] * L.kx, wa[1] * L.ky + L.k0, xa - 0.7, za * 90 + 5, za * 90 + 85, M === 0 ? 8 : 4), Ca = ga.v.length, Da;
Aa.forEach(function (Ga) { ga.v.push([Ga[0], Ga[1], ya[0]]); }); Ba.forEach(function (Ga) { ga.v.push([Ga[0], Ga[1], ya[0]]); });
for (Da = 0; Da + 1 < Aa.length; Da++) { var Ea = Ca + Da, Fa = Ca + Aa.length + Da; if (ya[1] > 0) { O.tri(ga, Ea, Ea + 1, Fa + 1); O.tri(ga, Ea, Fa + 1, Fa); } else { O.tri(ga, Ea, Fa + 1, Ea + 1); O.tri(ga, Ea, Fa, Fa + 1); } } }
}); }); });
var ha = F[Math.round(L.mod)];
if (ha && M === 0) {
(ha.apoio || []).forEach(function (wa) { [1, -1].forEach(function (xa) { i(N.G.corpo, k(xa * wa[0] - 5.5, xa * wa[0] + 5.5, wa[1] - 5.5, wa[1] + 5.5, 0.8, 1), [], U - 0.1, U + 3, j); }); });
(ha.pino || []).forEach(function (wa) { [1, -1].forEach(function (xa) { O.torno(N.G.corpo, [[U - 0.2, 4.4], [L.Cb - 24, 3.9]], 14, { eixo: [0, 0, 1], c: [xa * wa[0], wa[1], 0] }); }); });
(ha.encaixe || []).forEach(function (wa) { [1, -1].forEach(function (xa) {
var ya = ga.v.length, za = xa * wa[0]; [[-4.5, -6], [4.5, -6], [4.5, 6], [-4.5, 6]].forEach(function (Aa) { ga.v.push([za + Aa[0], wa[1] + Aa[1], U + 0.05]); }); O.tri(ga, ya, ya + 1, ya + 2); O.tri(ga, ya, ya + 2, ya + 3);
i(N.G.corpo, [[za + xa * 0.5, wa[1] - 5], [za + xa * 4.6, wa[1] - 5], [za + xa * 4.6, wa[1] + 5], [za + xa * 0.5, wa[1] + 5]].slice(), [], U - 0.1, U + 7, j);
}); });
var ia = N.m("pendurar", "Marca do furo de pendurar", "@", "plana"), ja = l(0, ha.furo, 4.6, 120, 420, 14).concat([[1.8, ha.furo + 9], [-1.8, ha.furo + 9]]), ka = ia.v.length, la; ia.v.push([0, ha.furo, U + 0.05, -0.12]); ja.forEach(function (wa) { ia.v.push([wa[0], wa[1], U + 0.05, -0.12]); });
for (la = 0; la < ja.length; la++) O.tri(ia, ka, ka + 1 + la, ka + 1 + (la + 1) % ja.length);
}
var ma = Math.min(4.6, S - da(X ? aa : 0) - L.px - 0.3);
W.forEach(function (wa) { [1, -1].forEach(function (xa) { O.torno(N.G.corpo, [[X ? aa + 1 : U - 0.2, ma], [L.Cb - 3, 3.9], [L.Cb - 3, 1.5], [L.Cb - 14, 1.5]], M === 0 ? 16 : 10, { eixo: [0, 0, 1], c: [xa * L.px, wa, 0] }); }); });
}
function na(wa, xa) {
var ya = N.m("bocas", "Bocas abertas", "borracha preta", "plana"), za = Math.abs(xa[2]) > 0.5 ? [1, 0, 0] : [0, 0, 1], Aa = [xa[1] * za[2] - xa[2] * za[1], xa[2] * za[0] - xa[0] * za[2], xa[0] * za[1] - xa[1] * za[0]], Ba = ya.v.length, Ca;
ya.v.push(wa); for (Ca = 0; Ca < P; Ca++) { var Da = 2 * b * Ca / P, Ea = Math.cos(Da) * L.dn / 2, Fa = Math.sin(Da) * L.dn / 2; ya.v.push([wa[0] + za[0] * Ea + Aa[0] * Fa, wa[1] + za[1] * Ea + Aa[1] * Fa, wa[2] + za[2] * Ea + Aa[2] * Fa]); }
for (Ca = 0; Ca < P; Ca++) O.tri(ya, Ba, Ba + 1 + Ca, Ba + 1 + (Ca + 1) % P);
}
var oa = da(L.zb), pa = 0.35 + Math.max(0, da(L.zb) - da(L.zb + L.dn / 2));
if (L.b1 > 0.5) na([S - oa + pa, 0, L.zb], [1, 0, 0]);
if (L.b2 > 0.5) na([-S + oa - pa, 0, L.zb], [-1, 0, 0]);
if (L.b3 > 0.5) na([0, T - oa + pa, L.zb], [0, 1, 0]);
if (L.b4 > 0.5) na([0, -T + oa - pa, L.zb], [0, -1, 0]);
if (L.b5 > 0.5) na([-L.kx, L.ky + L.k0, -0.1], [0, 0, -1]);
if (L.tampa > 0.5) {
var qa = 4.4, ra = []; if (M < 2) W.forEach(function (wa) { [1, -1].forEach(function (xa) { ra.push(m(xa * L.px, wa, qa, M === 0 ? 20 : 12)); }); });
v(N, "tampa", "Tampa branca", function (wa) { return Z(wa); }, L.Cb, L.C - L.Cb, 2.4, ra, 2.8);
W.forEach(function (wa) { [1, -1].forEach(function (xa) { u(N, xa * L.px, wa, L.C - 1.75, 4.2, M); if (M < 2) O.torno(N.G.tampa, [[L.C - 2.6, qa + 0.8], [L.C - 1.9, qa + 0.8]], 12, { eixo: [0, 0, 1], c: [xa * L.px, wa, 0] }); }); });
if (M === 0 && e()) {
var sa = N.m("marca", "Marca em relevo", "@", "plana"), ta = sa.v.length, ua, va = Math.min(8, L.A * 0.035); e().texto(sa, "TIGRE", 0, -T + L.A * 0.07, va, function (wa, xa) { return [wa, xa, L.C + 0.05]; }, { alinha: "centro", peso: 0.2 });
for (ua = ta; ua < sa.v.length; ua++) sa.v[ua][3] = -0.1;
}
}
return [N.G, N.L];
}
var H = { ele_condulete: C, ele_caixa_sobrepor: G };
var I = { ele_condulete: 14000, ele_caixa_sobrepor: 12000 };
var J = {};
var K = { VERSAO: 1, GERADORES: H, ORCAMENTO: I, TEXTOS: J, FURO_Z: y, DESL: z, FUNDO_X: A, ESP: w };
a.EleFotoInfra = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
