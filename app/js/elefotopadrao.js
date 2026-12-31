/*RA:34261c93de5a8755cc6de8a863c4926f:9be3de708f2aff9dc72b23b0acfe32c9*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
function f() { return d("EleFoto", "./elefoto.js"); }
function g() { return d("EleFotoChao", "./elefotochao.js"); }
function h() { return d("EleGeo", "./elegeo.js"); }
function i() { return e().chapa; }
function j(N, O) { return [N[0] - O[0], N[1] - O[1], N[2] - O[2]]; }
function k(N, O, P) { return [N[0] + O[0] * P, N[1] + O[1] * P, N[2] + O[2] * P]; }
function l(N, O) { return N[0] * O[0] + N[1] * O[1] + N[2] * O[2]; }
function m(N, O) { return [N[1] * O[2] - N[2] * O[1], N[2] * O[0] - N[0] * O[2], N[0] * O[1] - N[1] * O[0]]; }
function n(N) { var O = Math.sqrt(l(N, N)); return O > 1e-12 ? [N[0] / O, N[1] / O, N[2] / O] : [0, 0, 0]; }
function o(N, O, P) { var Q = N.v.length; O.v.forEach(function (R) { var S = P ? P(R) : R; N.v.push([S[0], S[1], S[2], R[3] || 0]); }); O.f.forEach(function (R) { N.f.push([R[0] + Q, R[1] + Q, R[2] + Q]); }); N.luz = true; }
function p(N, O, P, Q, R, S, T) { e().loft(N, [[[O, Q, S], [O, R, S], [O, R, T], [O, Q, T]], [[P, Q, S], [P, R, S], [P, R, T], [P, Q, T]]]); }
function q(N, O, P) {
var Q = [N[0]], R, S;
for (R = 1; R < N.length - 1; R++) {
var T = n(j(N[R - 1], N[R])), U = n(j(N[R + 1], N[R])), V = Math.max(-1, Math.min(1, l(T, U))), W = Math.acos(V); if (W > c - 0.02) { Q.push(N[R]); continue; }
var X = Math.sqrt(l(j(N[R - 1], N[R]), j(N[R - 1], N[R]))), Y = Math.sqrt(l(j(N[R + 1], N[R]), j(N[R + 1], N[R]))), Z = Math.min(O / Math.tan(W / 2), X * 0.49, Y * 0.49), _ = Z * Math.tan(W / 2), $ = n([T[0] + U[0], T[1] + U[1], T[2] + U[2]]);
var aa = k(N[R], $, _ / Math.sin(W / 2)), ba = n(j(k(N[R], T, Z), aa)), ca = j(k(N[R], U, Z), aa), da = n(k(ca, ba, -l(ca, ba))), ea = c - W;
for (S = 0; S <= P; S++) { var fa = ea * S / P; Q.push([aa[0] + _ * (ba[0] * Math.cos(fa) + da[0] * Math.sin(fa)), aa[1] + _ * (ba[1] * Math.cos(fa) + da[1] * Math.sin(fa)), aa[2] + _ * (ba[2] * Math.cos(fa) + da[2] * Math.sin(fa))]); }
}
Q.push(N[N.length - 1]); return Q;
}
function r(N, O, P, Q, R) {
var S = O.map(function (Y, Z) { return n(j(O[Math.min(O.length - 1, Z + 1)], O[Math.max(0, Z - 1)])); }), T = Math.abs(S[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], U = [], V;
for (V = 0; V < O.length; V++) { T = n(k(T, S[V], -l(T, S[V]))); U.push(T); }
function W(Y, Z) { var _ = m(S[Y], U[Y]), $ = [], aa, ba; for (aa = 0; aa < Q; aa++) { ba = b * aa / Q; $.push([O[Y][0] + Z * (U[Y][0] * Math.cos(ba) + _[0] * Math.sin(ba)), O[Y][1] + Z * (U[Y][1] * Math.cos(ba) + _[1] * Math.sin(ba)), O[Y][2] + Z * (U[Y][2] * Math.cos(ba) + _[2] * Math.sin(ba))]); } return $; }
var X = O.map(function (Y, Z) { return W(Z, P); }); if (R > 0) for (V = O.length - 1; V >= 0; V--) X.push(W(V, R));
e().loft(N, X, R > 0 ? { volta: true } : null);
}
function s(N, O, P, Q, R, S, T) { return f().poli(f().ret(N, O), 0, Math.max(0.3, P), Q).map(function (U) { return [U[0] + (S || 0), U[1] + (T || 0), R]; }); }
function t(N) {
var O = N.xl * 1000, P = N.xp * 1000, Q = N.xh * 1000, R = N.xm < 0.5;
if (!(O > 150 && P > 90 && Q > 200)) throw new Error("medida da caixa de medição fora do esperado");
return R ? { aco: true, A: O, B: P, C: Q, frente: P, furo: [O / 2 - (O > 300 ? 50 : 40), O > 300 ? 55 : 60], visor: [-0.184 * O, -0.317 * Q, 0.267 * O, 0.18 * Q], janela: [0.35 * O, -0.535 * Q, 0.155 * O, 0.2 * Q], lacre: [0.007 * O, -0.822 * Q] }
: { aco: false, A: O, B: P, C: Q, frente: P - 13, furo: [80, 80], visor: [0, -142, 100, 120], janela: [77, -417 + (520 - Q), 81, 45], lacre: [1.5, -493 + (520 - Q)] };
}
function u(N, O, P, Q) {
var R = e(), S = Q === 0 ? 3 : 1, T = O.A, U = O.C, V = O.frente, W = -U / 2, X, Y, Z = Math.max(1, Math.min(3, Math.round(P.nf)));
function _(Ba, Ca, Da, Ea) { return s(Ba, Ca, Da, S, Ea, 0, W); }
X = R.Bruta(); X.luz = true;
R.loft(X, Q === 2 ? [_(T, U, 4, 0), _(T, U, 4, V)] : [_(T, U, 6, 0), _(T, U, 6, V), _(T - 14, U - 14, 4, V), _(T - 14, U - 14, 4, V - 12), _(T - 6, U - 6, 4, V - 12), _(T - 6, U - 6, 4, 3)]);
o(O.aco ? N.aco : N.corpo, X);
if (Q === 2) return;
var $ = O.visor, aa = O.janela, ba = V - 6, ca = O.aco ? V + 3 : O.B;
if (!O.aco) {
X = R.Bruta(); X.luz = true; R.loft(X, [_(T - 24, U - 34, 10, ca), _(T - 16, U - 26, 12, ca - 5), _(T - 16, U - 26, 12, ba), _(T - 21, U - 31, 10, ba), _(T - 27, U - 37, 9, ca - 2.6)]); o(N.transp, X);
R.loft(N.vidro, [s($[2], $[3], 2, 1, ca - 1, $[0], $[1]), s($[2], $[3], 2, 1, ca + 1.4, $[0], $[1])]);
} else {
X = R.Bruta(); var da = i().Obra(X); R.abrir(X);
var ea = function (Ba, Ca, Da, Ea, Fa) { return f().poli(f().ret(Ba, Ca), 0, Da, S).map(function (Ga) { return [Ga[0] + Ea, Ga[1] - Fa]; }); };
var fa = da.anel(ea(T - 4, U - 4, 6, 0, W), ca - 1.2), ga = da.anel(ea(T - 6, U - 6, 5, 0, W), ca), ha = da.anel(ea(T - 4, U - 4, 6, 0, W), V + 0.4); da.faixa(ga, fa); da.faixa(fa, ha);
var ia = [[$[2] + 3, $[3] + 3, 3, $[0], $[1]], [aa[2] + 6, aa[3] + 6, 3, aa[0], aa[1]]].map(function (Ba) { var Ca = da.anel(ea.apply(null, Ba), ca), Da = da.anel(ea.apply(null, Ba), V + 0.4), Ea = da.anel(ea(Ba[0] + 13, Ba[1] + 13, 6, Ba[3], Ba[4]), ca); da.faixa(Ca, Da, true); da.faixa(Ea, Ca, true); return [Ea, Da]; });
da.regiao(ga, [ia[0][0], ia[1][0]], true); da.regiao(ha, [ia[0][1], ia[1][1]], false); R.fechar(X);
o(N.aco, X, function (Ba) { return [Ba[0], -Ba[2], Ba[1]]; });
R.loft(N.vidro, [s($[2] + 8, $[3] + 8, 2, 1, V - 1.5, $[0], $[1]), s($[2] + 8, $[3] + 8, 2, 1, V + 0.2, $[0], $[1])]);
}
function ja(Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) { R.loft(Ba, [s(Ca + 2 * Ia, Da + 2 * Ia, 4, S, Ga, Ea, Fa), s(Ca + 2 * Ia, Da + 2 * Ia, 4, S, Ha, Ea, Fa), s(Ca, Da, 2, S, Ha, Ea, Fa), s(Ca, Da, 2, S, Ga, Ea, Fa)], { volta: true }); }
ja(N.preto, $[2], $[3], $[0], $[1], ca - 0.5, ca + 2, 3.5);
ja(O.aco ? N.aco : N.transp, aa[2], aa[3], aa[0], aa[1], ca - 0.5, ca + 5, 6);
var ka = O.lacre, la = Q === 0 ? 24 : 12; function ma(Ba, Ca, Da) { return i().circulo(1, la).map(function (Ea) { return [ka[0] + Ea[0] * Ba, ka[1] + Ea[1] * Ca, Da]; }); }
R.loft(O.aco ? N.aco : N.transp, [ma(45, 34, ca - 0.5), ma(45, 34, ca + 4), ma(29, 15, ca + 4), ma(29, 15, ca - 0.5)], { volta: true });
R.torno(N.latao, [[0, 5], [3, 5], [5, 3.2]], 10, { eixo: [0, 0, 1], c: [ka[0], ka[1] - 25, ca + 3.5] }); R.torno(N.latao, [[0, 5], [3, 5], [5, 3.2]], 10, { eixo: [0, 0, 1], c: [ka[0], ka[1] + 25, ca + 3.5] });
var na = Math.min(170, T * 0.62), oa = $[1] + 100, pa = Math.max(-U * 0.53, oa - 226), qa = Math.min(118, V - 34), ra = aa[1], sa = V - 74;
if (!O.aco || Q === 0) {
R.loft(N.medidor, [s(na, oa - pa, 14, S, 14, $[0], (oa + pa) / 2), s(na, oa - pa, 14, S, qa - 10, $[0], (oa + pa) / 2), s(na - 12, oa - pa - 12, 12, S, qa, $[0], (oa + pa) / 2)]);
R.loft(N.preto, [s(76, 28, 3, 1, qa - 1, $[0], $[1] + 14), s(76, 28, 3, 1, qa + 1.5, $[0], $[1] + 14)]);
R.loft(N.preto, [s(na - 20, 52, 6, 1, qa - 1, $[0], pa + 34), s(na - 20, 52, 6, 1, qa + 3, $[0], pa + 34)]);
if (Q === 0) { p(N.metal, $[0] - T * 0.4, $[0] + T * 0.4, pa - 14, pa + 2, 3, 13); p(N.metal, aa[0] - 40, aa[0] + 40, ra - 17.5, ra + 17.5, sa - 7.5, sa); }
}
for (Y = 0; Y < Z; Y++) {
var ta = aa[0] + (Y - (Z - 1) / 2) * 18;
if (!O.aco || Q === 0) R.loft(N.disj, [s(17.4, 85, 1.5, 1, sa, ta, ra), s(17.4, 85, 1.5, 1, sa + 46, ta, ra)]);
R.loft(N.disj, [s(17.4, 45, 1, 1, sa + 40, ta, ra), s(17.4, 45, 1, 1, V - 8, ta, ra)]); p(N.preto, ta - 5, ta + 5, ra - 2, ra + 11, V - 9, V + 4);
}
if (Q === 0) R.torno(N.latao, [[0, 6], [5, 6], [5, 4], [14, 4], [14, 7], [18, 6]], 8, { eixo: [0, 0, 1], c: [-T / 2 + 63, -U + 55 - (O.aco ? 20 : 0), 3] });
if (!O.aco && Q === 0) {
r(N.verde, q([[-T / 2 + 63, -U + 55, 18], [-T / 2 + 63, -U + 55, 34], [O.furo[0] - 14, -U + 46, 40], [O.furo[0] - 14, -U, O.furo[1] - 10]], 14, 2), Math.min(5.5, P.rf * 1000) * 0.9, 6);
var ua = Math.min(5.5, P.rf * 1000), va = O.furo[0], wa = O.furo[1], xa = Z + 1; for (Y = 0; Y < xa; Y++) {
var ya = Y < Z ? N.cabo : N.neutro, za = (Y - (xa - 1) / 2) * 2.1 * ua, Aa = $[0] - na * 0.36 + na * 0.2 * Y;
r(ya, q([[-va + za, 0, wa], [-va + za, -30, wa], [-T / 2 + 14 + ua, -70 - 8 * Y, 60 + za], [-T / 2 + 14 + ua, pa - 40 - 9 * Y, 60 + za], [Aa, pa - 40 - 9 * Y, 60], [Aa, pa + 14, 60]], 26, 2), ua, 6);
if (Y < Z) r(ya, q([[Aa + 12, pa + 14, 60], [Aa + 12, pa - 24 - 9 * Y, 52], [aa[0] + (Y - (Z - 1) / 2) * 18, pa - 24 - 9 * Y, 52], [aa[0] + (Y - (Z - 1) / 2) * 18, ra + 40, sa + 20]], 20, 2), ua, 6);
r(ya, q(Y < Z ? [[aa[0] + (Y - (Z - 1) / 2) * 18, ra - 40, sa + 20], [aa[0] + (Y - (Z - 1) / 2) * 18, ra - 62, sa], [va + za, -U + 38, wa], [va + za, -U, wa]] : [[Aa + 12, pa + 14, 60], [Aa + 12, pa - 66, 40], [va + za, -U + 60, wa], [va + za, -U, wa]], 16, 2), ua, 6);
}
}
}
function v(N, O, P, Q, R) {
var S = e(), T = P > 45 ? [66, 55, 50, 85] : P > 34 ? [54, 44, 50, 85] : [38, 31, 20, 55], U = T[0] / 2, V = T[2], W = T[3], X = T[0] + 14, Y = 5, Z = R === 0 ? 12 : 6, _ = O[1] + V * 0.45, $, aa = [], ba = O[0] - Q * (U + 6), ca = [ba + Q * W, _, O[2]];
S.torno(N, [[-V * 0.55, U], [V * 0.45, U], [V * 0.45, U + 5], [V * 0.45 + 4, U + 5]], R === 0 ? 20 : 10, { eixo: [0, 1, 0], c: O });
for ($ = 0; $ <= Z; $++) { var da = c - (c * 5 / 6) * $ / Z, ea = Math.sin(da), fa = function (ga) { return ca[0] + Q * Math.cos(da) * ga; }; aa.push([[fa(W), ca[1] + ea * W, O[2] - X / 2], [fa(W), ca[1] + ea * W, O[2] + X / 2], [fa(W - Y), ca[1] + ea * (W - Y), O[2] + X / 2], [fa(W - Y), ca[1] + ea * (W - Y), O[2] - X / 2]]); }
S.loft(N, aa);
[-1, 1].forEach(function (ga) {
var ha = [], ia = O[2] + ga * (X / 2 - Y); ha.push([ca[0], ca[1]]); for ($ = 0; $ <= Z; $++) { da = c - (c * 5 / 6) * $ / Z; ha.push([ca[0] + Q * Math.cos(da) * (W - 1), ca[1] + Math.sin(da) * (W - 1)]); }
S.loft(N, [ha.map(function (ja) { return [ja[0], ja[1], ia]; }), ha.map(function (ja) { return [ja[0], ja[1], ia + ga * Y]; })]);
});
if (R === 0) S.torno(N, [[0, 4], [22, 4], [22, 7], [27, 7]], 8, { eixo: [-Q, 0, 0], c: [O[0] - Q * U, O[1] - V * 0.2, O[2]] });
return [ca[0] + Q * W * 0.35, ca[1] + 6, O[2]];
}
function w(N, O, P, Q, R) {
var S = e(), T = 5, U = 50, V = 100, W = 125, X = N.galv; p(X, O - U / 2, O + U / 2, P - V / 2 - 20, P + V / 2 + 20, Q, Q + T); [-1, 1].forEach(function (_) { p(X, O - U / 2, O + U / 2, P + _ * V / 2 - T / 2, P + _ * V / 2 + T / 2, Q + T, Q + W); });
var Y = [O, P, Q + W - 36], Z = R === 0 ? 24 : 12;
S.torno(N.porcelana, [[-39, 39], [-32, 39], [-27, 33], [-14, 25], [0, 22], [14, 25], [27, 33], [32, 39], [39, 39]], Z, { eixo: [0, 1, 0], c: Y });
S.torno(X, [[-75, 8], [62, 8], [62, 13], [75, 13]], 10, { eixo: [0, 1, 0], c: [Y[0], Y[1], Y[2]] }); if (R === 0) S.torno(X, [[52.8, 17], [55, 17]], 12, { eixo: [0, 1, 0], c: Y });
return [O, P, Y[2] + 24];
}
function x(N, O, P, Q, R, S) {
var T = e(), U = Q + 22, V = U + 66, W = S === 0 ? 3 : 1, X, Y; function Z(ha, ia, ja) { return f().poli(f().ret(ha, ha), 0, ia, W).map(function (ka) { return [O + ka[0], ja, P - ka[1]]; }); }
T.loft(N, [Z(V, 24, -R), Z(V, 24, 0), Z(U + 26, 14, 0), Z(U + 26, 14, -9), Z(U + 6, 6, -9), Z(U + 6, 6, -R)], { volta: true });
T.loft(N, [Z(U + 22, 12, -14), Z(U + 22, 12, -3), Z(U + 18, 10, -1.5)]);
if (S > 0) return;
var _ = 27, $ = 14.5, aa = 9.5, ba = 6, ca = Math.floor((U - 14) / 2 / _), da = Math.floor((U - 14) / 2 / $);
for (Y = -da; Y <= da; Y++) for (X = -ca; X <= ca; X++) {
var ea = O + (X + (Math.abs(Y) % 2 ? 0.5 : 0)) * _, fa = P + Y * $; if (Math.abs(ea - O) > U / 2 - aa || (Math.abs(ea - O) < 46 && Math.abs(fa - P + U * 0.27) < 24)) continue;
T.loft(N, [[[ea - aa, -2.2, fa], [ea, -2.2, fa + ba], [ea + aa, -2.2, fa], [ea, -2.2, fa - ba]], [[ea - aa * 0.6, 0, fa], [ea, 0, fa + ba * 0.6], [ea + aa * 0.6, 0, fa], [ea, 0, fa - ba * 0.6]]]);
}
var ga = P - U * 0.27; T.loft(N, [[-34, 34], [-28, 28]].map(function (ha, ia) { return [[O + ha[0], ia ? 0 : -2.2, ga - 13 + ia * 4], [O + ha[0], ia ? 0 : -2.2, ga + 13 - ia * 4], [O + ha[1], ia ? 0 : -2.2, ga + 13 - ia * 4], [O + ha[1], ia ? 0 : -2.2, ga - 13 + ia * 4]]; }));
}
function y(N, O, P, Q, R, S, T) {
e().torno(N, [[-9, R + 0.2], [-9, R + 1.8], [9, R + 1.8], [9, R + 0.2]], T === 0 ? 16 : 8, { volta: true, eixo: [0, 1, 0], c: [O, P, Q] });
[-1, 1].forEach(function (U) { p(N, Math.min(O + U * (R + 1), O + U * (R + 20)), Math.max(O + U * (R + 1), O + U * (R + 20)), P - 9, P + 9, S, S + 2); if (T === 0) e().torno(N, [[0, 4], [2.5, 4], [4, 2]], 6, { eixo: [0, 0, 1], c: [O + U * (R + 12), P, S + 2] }); });
}
function z(N, O, P, Q, R) { function S(T, U) { return O(T).map(function (V) { return [V[0], U, V[1]]; }); } e().loft(N, [S(0.2, P - Q / 2), S(R, P - Q / 2), S(R, P + Q / 2), S(0.2, P + Q / 2)], { volta: true }); }
function A(N, O, P, Q) {
var R = B(O), S = Q === 0 ? 8 : 0, T = 2.76, U = 8 * T, V = [], W, X;
function Y(Z, _) { return R.map(function ($) { return [$[0] + $[2] * Z, _, $[1] + $[3] * Z]; }); }
V.push(Y(0.1, P - U / 2)); if (S) for (W = 0; W < S; W++) for (X = 0; X < 3; X++) V.push(Y(X === 1 ? T : T * 0.45, P - U / 2 + (W + (X + 0.5) / 3) * T)); else V.push(Y(T, P - U / 2), Y(T, P + U / 2)); V.push(Y(0.1, P + U / 2));
e().loft(N, V, { volta: true });
}
function B(N) {
var O = N.slice().sort(function (T, U) { return T[0] - U[0] || T[1] - U[1]; }), P = [], Q, R;
function S(T, U, V) { return (U[0] - T[0]) * (V[1] - T[1]) - (U[1] - T[1]) * (V[0] - T[0]); }
for (Q = 0; Q < O.length; Q++) { while (P.length > 1 && S(P[P.length - 2], P[P.length - 1], O[Q]) <= 1e-9) P.pop(); P.push(O[Q]); } R = P.length + 1;
for (Q = O.length - 2; Q >= 0; Q--) { while (P.length >= R && S(P[P.length - 2], P[P.length - 1], O[Q]) <= 1e-9) P.pop(); P.push(O[Q]); } P.pop();
return P.map(function (T, U) { var V = P[(U + P.length - 1) % P.length], W = P[(U + 1) % P.length], X = n([T[1] - V[1], V[0] - T[0], 0]), Y = n([W[1] - T[1], T[0] - W[0], 0]), Z = n([X[0] + Y[0], X[1] + Y[1], 0]); return [T[0], T[1], Z[0], Z[1]]; });
}
function C(N, O, P) {
var Q = e(), R = N.mureta, S = O.x0, T = O.x1;
if (O.canal) { if (-O.canal - S > 1) p(R, S, -O.canal, 0, O.h, O.z0, O.z1); p(R, -O.canal, O.canal, 0, O.h, O.z0, O.zc); S = O.canal; }
if (P === 2) p(R, S, T, 0, O.h, O.z0, O.z1);
else {
var U = Q.Bruta(), V = i().Obra(U), W = O.nicho; Q.abrir(U); function rt(ba, ca, da, ea) { return [[ba, -da], [ca, -da], [ca, -ea], [ba, -ea]]; }
var X = V.anel(rt(S, T, 0, O.h), O.z1), Y = V.anel(rt(S, T, 0, O.h), O.z0), Z = V.anel(rt(W[0], W[1], W[2], W[3]), O.z1, 0), _ = V.anel(rt(W[0], W[1], W[2], W[3]), W[4], 0.2);
V.faixa(X, Y); V.faixa(Z, _, true); V.regiao(X, [Z], true); V.regiao(Y, [], false); V.regiao(_, [], true); Q.fechar(U); o(R, U, function (ba) { return [ba[0], -ba[2], ba[1]]; });
}
var $ = 30, aa = 40; Q.loft(N.pingadeira, [[[O.x0 - $, O.h, O.z0 - $], [O.x1 + $, O.h, O.z0 - $], [O.x1 + $, O.h, O.z1 + $], [O.x0 - $, O.h, O.z1 + $]], [[O.x0 - $, O.h + aa * 0.6, O.z0 - $], [O.x1 + $, O.h + aa * 0.6, O.z0 - $], [O.x1 + $, O.h + aa * 0.6, O.z1 + $], [O.x0 - $, O.h + aa * 0.6, O.z1 + $]],
[[O.x0 - $, O.h + aa, O.z0 + 60], [O.x1 + $, O.h + aa, O.z0 + 60], [O.x1 + $, O.h + aa, O.z1 - 60], [O.x0 - $, O.h + aa, O.z1 - 60]]]);
}
var D = { li: 280, par: 55, prof: 400, brita: 100, te: 50, folga: 300 };
function E(N, O) {
if (!(N > 0.5)) return { D: 0, av: 0, L: 0 };
var P = Math.max(Math.SQRT1_2, 1 - N / (2 * O)), Q = Math.acos(P), R = Math.sin(Q), S = Math.max(0, N - 2 * O * (1 - P)), T = O * Q, U = S * Math.SQRT2, V = 2 * T + U, W = 2 * O * R + S;
return { D: N, R: O, av: W, L: V, em: function (X) {
var Y; if (X <= T) { Y = Math.max(0, X) / O; return [O * Math.sin(Y), -O * (1 - Math.cos(Y)), Y]; }
if (X >= T + U) { Y = Math.max(0, V - X) / O; return [W - O * Math.sin(Y), -N + O * (1 - Math.cos(Y)), Y]; }
Y = (X - T) * Math.SQRT1_2; return [O * R + Y, -O * (1 - P) - Y, Q];
} };
}
function F(N, O, P, Q, R, S, T) {
var U = O.desce, V = h().cotas("elet_pead", Q), W = V.de / 2, X = V.di / 2, Y = U.L + R, Z = P.n, _ = [Z[2], 0, -Z[0]], $ = [O.cx.x + Z[0] * (O.cx.X - R), O.cx.y, O.cx.z + Z[2] * (O.cx.X - R)], aa;
function ba(ha) { var ia = ha < R ? [ha - R, 0, 0] : U.em(ha - R), ja = ia[0] + R, ka = [Z[0] * Math.cos(ia[2]), -Math.sin(ia[2]), Z[2] * Math.cos(ia[2])]; return { p: [$[0] + Z[0] * ja, $[1] + ia[1], $[2] + Z[2] * ja], t: ka, u: _, v: m(ka, _) }; }
if (S > 0) { var ca = [], da = S === 1 ? 14 : 6; for (aa = 0; aa <= da; aa++) ca.push(ba(Y * aa / da).p); r(N, ca, W - 0.35 * V.altura, S === 1 ? 10 : 6, X); return; }
var ea = new (h().Malha)(), fa = []; for (aa = 1; aa < 24; aa++) fa.push(Y * aa / 24);
h()._cascaHelice(ea, { L: Y, curvas: true, marcas: fa, em: ba }, Y, { ro: W, h: V.altura, e: V.e, ri: X, passo: V.passo, segs: T, nr: 3, jan: Y, janInt: 0 });
var ga = { v: [], f: [] }; for (aa = 0; aa < ea.pos.length; aa += 3) ga.v.push([ea.pos[aa], ea.pos[aa + 1], ea.pos[aa + 2]]); for (aa = 0; aa < ea.idx.length; aa += 3) ga.f.push([ea.idx[aa], ea.idx[aa + 1], ea.idx[aa + 2]]); o(N, ga);
}
function G(N) {
var O = t(N), P = Math.round(N.mt), Q = P > 1, R = P === 3 || (P < 2 && N.pt < 1.5), S = P < 2 && N.pt > 0.5 && R, T = N.pl * 1000, U = P === 3 ? N.hr * 1000 + 100 : T - N.pe * 1000, V = U - T, W = N.dn / 2, X = N.yt * 1000, Y = N.me * 1000, Z = 0, _;
function $(ja) { return (N.pa + (N.pb - N.pa) * (S ? (ja - V) / T : 0)) * 500; }
var aa = { q: O, m: P, par: Q, poste: R, conc: S, topo: U, base: V, mei: $, re: W, yt: X, yb: X - O.C, px: 0, pz: 0 };
if (P === 1) { aa.zf = R ? $(0) + 2 * W + 24 : Y / 2; aa.z0 = aa.zf - Y; Z = R ? $(0) + 90 + O.A / 2 : 0; _ = aa.zf - O.frente + 4; } else _ = Q ? N.sl * 1000 - O.B : $(X - O.C) + 8;
aa.xc = Z; aa.zb = _; aa.ent = [Z - O.furo[0], _ + O.furo[1]]; aa.sai = [Z + O.furo[0], _ + O.furo[1]];
if (Q) aa.zq = aa.ent[1] > W + 4 ? W + 1.5 : aa.ent[1];
if (P === 3) { aa.pz = aa.zq - $(0) - W - 1.5; aa.px = aa.ent[0] + Math.min($(0) * 0.35, 28); }
aa.yr = P === 2 ? N.hr * 1000 : U - 100;
var ba = N.cp > 0.5 && !Q, ca = (N.ccx / 2 + N.cpa) * 1000, da = -N.rc * 1000, ea = ba ? (N.cyb - N.cte - N.cch) * 1000 : -N.ps * 1000, fa = aa.sai[0], ga = aa.desce = E(ba ? ea + N.ps * 1000 : 0, 8 * g().furoDe(N.cdn)), ha = ca + ga.av, ia = ea - ga.D;
aa.cp = ba; aa.cx = { x: fa, z: da, X: ca, y: ea };
aa.saidas = Q ? [{ lado: "parede", p: [fa, N.sd > 0.5 ? X + N.sc * 1000 : aa.yb - N.sc * 1000, aa.sai[1]], n: [0, N.sd > 0.5 ? 1 : -1, 0] }]
: ba ? [{ lado: "direita", f: 0, p: [fa + ha, ia, da], n: [1, 0, 0] }, { lado: "esquerda", f: 1, p: [fa - ha, ia, da], n: [-1, 0, 0] }, { lado: "fundos", f: 3, p: [fa, ia, da - ha], n: [0, 0, -1] }]
: [{ lado: "duto", p: [fa, ea, da], n: [0, 0, -1] }];
aa.za = P === 1 && !R ? { x: aa.ent[0], y: -(D.prof - D.brita - W - 45), z: aa.zf + D.folga + D.li / 2 + D.par } : null;
aa.rede = aa.za ? { p: [aa.za.x, aa.za.y, aa.za.z + D.li / 2 + D.par], n: [0, 0, 1] } : { p: [P === 2 ? aa.ent[0] - 300 : aa.px, aa.yr, (P === 2 ? 0 : aa.pz + $(aa.yr) + 3) + 113], n: [0, 0, 1] };
aa.xt = Q ? -330 : R ? -($(0) + 330) : -(N.ml * 500 + 260); aa.zt = Q ? N.ad * 500 + 90 : R ? aa.ent[1] : aa.zf + 160;
aa.terra = { p: [aa.xt - N.ad * 500 - 3, -200, aa.zt], n: [-1, 0, 0] };
return aa;
}
var H = ["poste", "concreto", "base", "tampao", "galv", "porcelana", "eletro", "aco", "corpo", "transp", "vidro", "preto", "latao", "medidor", "metal", "disj", "cabo", "neutro", "verde", "mureta", "pingadeira", "haste", "grampo", "ccorpo", "ctampa", "pre", "ferro", "brita", "gola", "fofo", "pead"];
function I(N, O) {
var P = e(), Q = {}, R, S = O === 0 ? 24 : O === 1 ? 14 : 8, T, U = S > 14 ? 16 : 8;
H.forEach(function (ab) { Q[ab] = P.Bruta(); Q[ab].luz = true; });
["xl", "xp", "xh", "yt", "dn", "rf"].forEach(function (ab) { if (!(N[ab] > 0.001)) throw new Error("cota " + ab + " fora do esperado (" + N[ab] + ")"); });
R = G(N); var V = R.q, W = R.re, X = O === 0 ? 5 : 2, Y = R.px, Z = R.pz;
if (R.m === 0 && !R.poste) throw new Error("sem poste, a caixa de medição precisa ir em mureta ou na parede");
if (R.poste && R.m < 2 && !(N.pl > N.pe + 2.5 && N.pe > 0.3)) throw new Error("poste de " + N.pl + " m com " + N.pe + " m enterrado não chega à altura do ramal");
if (R.par && !(R.yr - 320 > R.yt + 400)) throw new Error("a roldana a " + N.hr + " m fica perto demais da caixa de medição");
if (R.m === 3 && R.base < R.yt + 60) throw new Error("o pontalete de " + N.pl + " m com a roldana a " + N.hr + " m desce até a caixa de medição: suba a roldana ou use o pontalete menor");
if (R.m === 1 && N.me * 1000 < V.frente + 40) throw new Error("a mureta de " + Math.round(N.me * 100) + " cm não abriga a caixa de " + Math.round(V.B) + " mm de profundidade");
if (R.yb < 300) throw new Error("a caixa de medição ficou a menos de 30 cm do chão: confira a altura do topo");
if (R.cp && R.cx.z + R.cx.X > (R.m === 1 ? R.z0 : -R.mei(0)) - 20) throw new Error("a caixa de passagem bate no padrão: aumente a distância dela");
function _(ab, bb) { var cb = R.mei(ab); return (R.conc ? f().poli([[-cb, -cb], [cb, -cb], [cb, cb], [-cb, cb]], -bb, 8 + bb, O === 0 ? 3 : 1) : i().circulo(cb + bb, S)).map(function (db) { return [db[0] + Y, db[1] + Z]; }); }
function $(ab, bb) { return _(ab, bb).map(function (cb) { return [cb[0], ab, cb[1]]; }); }
function aa(ab, bb, cb) { if (O === 0) P.torno(Q.eletro, [[-24, W + 0.2], [-24, W + 2.6], [24, W + 2.6], [24, W + 0.2]], 16, { volta: true, eixo: [0, 1, 0], c: [ab, bb, cb] }); }
function ba(ab, bb, cb) { if (O === 0) P.torno(Q.metal, [[0, W + 0.2], [0, W + 9], [6, W + 9], [8, W + 5], [8, W + 0.2]], 8, { volta: true, eixo: [0, cb, 0], c: [ab[0], bb, ab[1]] }); }
var ca = N.rf * 1000, da = Math.max(1, Math.round(N.nf)), ea = da + 1, fa = R.ent[0], ga = R.ent[1];
if (R.poste) {
if (R.conc) P.loft(Q.concreto, [$(R.base, 0), $(0, 0), $(R.topo - 6, 0), $(R.topo, -6)]);
else {
var ha = R.mei(0), ia = { eixo: [0, 1, 0], c: [Y, 0, Z] }; P.torno(Q.poste, [[R.base, ha], [R.topo, ha]], S, ia);
P.torno(Q.tampao, [[R.topo - 28, ha + 0.3], [R.topo - 28, ha + 2.6], [R.topo - 3, ha + 2.6], [R.topo, ha + 9], [R.topo + 4, ha + 9], [R.topo + 22, ha * 0.86], [R.topo + 25, ha * 0.6]], S, ia);
}
if (N.bc > 0.5 && R.m < 2) {
var ja = R.conc ? [200, 300, 200] : N.pa > 0.095 && N.pl > 6.5 ? [250, 500, 300] : [100, 300, 200]; if (!R.conc) ja[0] = Math.max(ja[0], R.mei(0) + 60);
[[-4, -ja[1]], [R.base + ja[2] - 4, R.base - 60]].forEach(function (ab) { P.torno(Q.base, [[-ab[0], ja[0]], [-ab[1], ja[0]]], S, { eixo: [0, -1, 0] }); });
}
}
if (!R.za) {
var ka = R.yr, la = ka - 300, ma, na, oa;
if (R.poste) {
var pa = w(Q, Y, ka, Z + R.mei(ka) + 3, O), qa = function (ab) { return Z + R.mei(ab) + W + 1.5; }, ra = Y - Math.min(R.mei(0) * 0.35, 28), sa = [ra, la, qa(la)], ta;
z(Q.galv, function (ab) { return _(ka, ab); }, ka, 32, 4);
ta = R.m === 1 ? Math.min(N.mh * 1000 - 60, R.yt + 190) : R.yt + 420;
na = R.m === 1 ? [sa, [ra, ta, qa(ta)], [fa, ta, ga], [fa, R.yt - 4, ga]] : R.m === 0 ? [sa, [ra, ta, qa(ta)], [fa, ta - 210, ga], [fa, R.yt - 4, ga]] : Math.abs(R.zq - ga) < 1 ? [sa, [fa, R.yt - 4, ga]] : [sa, [fa, ta, R.zq], [fa, ta - 210, ga], [fa, R.yt - 4, ga]];
if (N.tc > 0.5) {
var ua = Math.max(48, 1.6 * N.dn), va = []; for (T = 0; T <= X * 3; T++) { var wa = c * T / (X * 3); va.push([ra - ua + ua * Math.cos(wa), la + ua * Math.sin(wa), sa[2]]); } va.reverse(); va.unshift([va[0][0], la - 40, sa[2]]);
r(Q.eletro, va.concat(q(na, 90, X).slice(1)), W, U, W * 0.84); ma = [va[0][0], la - 40, sa[2]];
} else { r(Q.eletro, q(na, 90, X), W, U, W * 0.84); ma = v(Q.eletro, sa, N.dn, -1, O); }
var xa = R.m === 1 ? N.mh * 1000 + 90 : ta + 110; if (O < 2) for (T = R.m === 3 ? 2 : 0; T < 3; T++) { var ya = xa + (la - 130 - xa) * T / 2; A(Q.galv, _(ya, 0.3).concat(i().circulo(W + 0.3, 12).map(function (ab) { return [ab[0] + ra, ab[1] + qa(ya)]; })), ya, O); }
if (R.m === 0 && O < 2) [R.yt - 90, R.yb + 90].forEach(function (ab) { z(Q.galv, function (bb) { return _(ab, bb); }, ab, 30, 3.5); p(Q.galv, -22, 22, ab - 15, ab + 15, R.mei(ab) + 2, R.zb + 1); });
aa(ra, la - 1100, qa(la - 1100));
oa = function (ab, bb) { var cb = 150 + 26 * bb; return [[ma[0], ma[1] + (N.tc > 0.5 ? 12 : 0), ma[2] + ab * 0.6], [ma[0] - 40, ma[1] - 30, ma[2] + ab * 0.8], [ma[0] - cb * 0.7, ma[1] - cb * 0.8, ma[2] + 50 + ab], [ma[0] - 60, ma[1] - cb * 1.1, ma[2] + 130 + ab], [Y + 40 + ab, ka - 190, pa[2] + 70 + 9 * bb], [pa[0] + ab * 0.4, ka - 14 + 6 * bb, pa[2] + 70 + 9 * bb], [pa[0] + ab * 0.4, ka - 12 + 7 * bb, pa[2] + 230]]; };
} else {
la = ka - 200; pa = w(Q, fa - 300, ka, 0, O); var za = 170, Aa = 62; ta = R.yt + 420;
if (O === 0) [-52, 52].forEach(function (ab) { P.torno(Q.galv, [[0, 11], [4, 11], [4, 8], [13, 8], [14, 5]], 6, { eixo: [0, 0, 1], c: [fa - 300, ka + ab, 5] }); });
na = [[fa, la - Aa, za + Aa], [fa, la, za], [fa, la, R.zq]].concat(Math.abs(R.zq - ga) < 1 ? [] : [[fa, ta, R.zq], [fa, ta - 210, ga]], [[fa, R.yt - 4, ga]]);
r(Q.eletro, q(na, 75, X), W, U, W * 0.84); ma = [fa, la - Aa, za + Aa]; aa(fa, la - 1100, R.zq);
if (O < 2) {
P.torno(Q.eletro, [[-10, W + 0.2], [-10, W + 4], [3, W + 4], [3, W + 0.2]], U, { volta: true, eixo: n([0, -1, 1]), c: ma });
if (R.zq > W) [la - 220, (la + ta) / 2, ta + 120].forEach(function (ab) { y(Q.galv, fa, ab, R.zq, W, 0, O); });
var Ba = la - 300; P.torno(Q.galv, [[-40, 6], [34, 6]], 8, { eixo: [0, 0, 1], c: [fa + 60, Ba, 0] }); var Ca = []; for (T = 0; T < 8; T++) Ca.push([6 * Math.sin(b * T / 8), 28 + 6 * Math.cos(b * T / 8)]); P.torno(Q.galv, Ca, O === 0 ? 20 : 10, { volta: true, eixo: [1, 0, 0], c: [fa + 60, Ba, 60] });
}
oa = function (ab, bb) { var cb = 120 + 24 * bb; return [[ma[0] + ab * 0.6, ma[1] + 12, ma[2] - 12], [ma[0] + ab * 0.7, ma[1] - 30, ma[2] + 30], [ma[0] - 40 + ab, ma[1] - cb, ma[2] + 60 + 6 * bb], [ma[0] - 150, ma[1] - cb * 0.8, ma[2] + 60 + 9 * bb], [pa[0] + 60 + ab, ka - 150, pa[2] + 70 + 9 * bb], [pa[0] + ab * 0.4, ka - 14 + 6 * bb, pa[2] + 70 + 9 * bb], [pa[0] + ab * 0.4, ka - 12 + 7 * bb, pa[2] + 230]]; };
}
if (O < 2) {
for (T = 0; T < ea; T++) r(T < da ? Q.cabo : Q.neutro, q(oa((T - (ea - 1) / 2) * (2 * ca + 3), T), 60, O === 0 ? 4 : 2), ca, O === 0 ? 8 : 5);
r(Q.cabo, [[pa[0] - 60, ka, pa[2] + 40], [pa[0], ka, pa[2] + 2], [pa[0] + 60, ka, pa[2] + 40]], ca * 0.8, 6);
}
ba(R.ent, R.yt, 1);
} else {
var Da = R.za; r(Q.eletro, q([[fa, R.yb + 6, ga], [fa, Da.y, ga], [fa, Da.y, Da.z - D.li / 2 + 12]], 150, X), W, U, W * 0.84); ba(R.ent, R.yb, -1);
J(Q, { cx: D.li / 1000, cz: D.li / 1000, ch: (D.prof - D.brita - D.te) / 1000, pa: D.par / 1000, te: D.te / 1000, br: D.brita / 1000, fb: 0.02, dn: N.dn, yb: (W + 45) / 1000, f0: 0, f1: 0, f2: 1, f3: 1, t: 0, ab: 1 }, Da.x, Da.z, O, true);
x(Q.fofo, Da.x, Da.z, D.li, D.te, O);
}
var Ea = R.sai, Fa = R.saidas, Ga = R.cx;
if (R.par) { var Ha = N.sd > 0.5; r(Q.eletro, [[Ea[0], Ha ? R.yt - 4 : R.yb + 6, Ea[1]], Fa[0].p], W, U, W * 0.84); ba(Ea, Ha ? R.yt : R.yb, Ha ? 1 : -1); }
else {
var Ia = R.cp ? Ga.z + Ga.X - N.cpa * 1000 - 12 : Ga.z; r(Q.eletro, q([[Ea[0], R.yb + 6, Ea[1]], [Ea[0], Ga.y, Ea[1]], [Ea[0], Ga.y, Ia]], 150, X), W, U, W * 0.84); ba(Ea, R.yb, -1);
if (R.cp) {
J(Q, { cx: N.ccx, cz: N.ccx, ch: N.cch, pa: N.cpa, te: N.cte, br: N.cbr, fb: N.cfb, dn: N.cdn, yb: N.cyb, f0: N.f0, f1: N.f1, f2: 1, f3: N.f3, t: 0, ab: N.ab }, Ga.x, Ga.z, O, !(N.ab > 0.5));
var Ja = Fa.filter(function (ab) { return N["f" + ab.f] > 0.5; }); if (R.desce.L > 0) Ja.forEach(function (ab) { F(Q.pead, R, ab, Math.round(N.cdn), N.cpa * 1000 + 8, O, Ja.length > 2 ? 7 : 10); });
var Ka = (g().furoDe(N.cdn) + 12) / 2; if (O < 2 && Ka > W + 1) [[Ga.z + Ga.X, 1], [Ga.z + Ga.X - N.cpa * 1000, -1]].forEach(function (ab) { P.torno(Q.gola, [[-8, W], [0.5, W], [0.5, Ka + 1], [-8, Ka + 1]], S, { volta: true, eixo: [0, 0, ab[1]], c: [Ga.x, Ga.y, ab[0]] }); });
if (N.ab > 0.5 && O < 2) Fa.forEach(function (ab) {
if (!(N["f" + ab.f] > 0.5)) return; var bb = Ga.X - N.cpa * 1000 + 25;
for (T = 0; T < ea + 1; T++) { var cb = (T - ea / 2) * (2 * ca + 1.5), db = (T % 2 ? 1 : -1) * ca * 0.9, eb = [Ga.x + cb * 0.5, Ga.y + db, Ga.z + bb], fb = [Ga.x + ab.n[0] * bb + (ab.n[0] ? 0 : cb * 0.5), Ga.y + db, Ga.z + ab.n[2] * bb + (ab.n[0] ? cb * 0.5 : 0)];
r(T < da ? Q.cabo : T === da ? Q.neutro : Q.verde, q([eb, [eb[0] + cb * 0.8, eb[1] + 6, Ga.z + bb * 0.45], [Ga.x + cb * 1.6 + ab.n[0] * bb * 0.2, Ga.y - 20 + T * 3, Ga.z + ab.n[2] * bb * 0.1 + (ab.n[0] ? cb : 0)], [Ga.x + ab.n[0] * bb * 0.6 + (ab.n[0] ? 0 : cb * 1.2), fb[1] + 4, Ga.z + ab.n[2] * bb * 0.6 + (ab.n[0] ? cb * 1.2 : 0)], fb], 45, O === 0 ? 4 : 2), ca, O === 0 ? 8 : 5); }
});
}
}
var La = {}; H.forEach(function (ab) { La[ab] = P.Bruta(); }); u(La, V, N, O); H.forEach(function (ab) { if (La[ab].f.length) o(Q[ab], La[ab], function (bb) { return [bb[0] + R.xc, bb[1] + R.yt, bb[2] + R.zb]; }); });
if (R.m === 1 && N.mh > 0.1) { var Ma = N.ml * 1000, Na = R.poste ? R.mei(0) + 26 : 0, Oa = R.poste ? R.xc + V.A / 2 + 110 : Ma / 2; C(Q, { x0: Oa - Ma, x1: Oa, h: N.mh * 1000, z0: R.z0, z1: R.zf, zc: -R.mei(0) - 6, canal: Na, nicho: [R.xc - V.A / 2 - 1, R.xc + V.A / 2 + 1, R.yb - 1, R.yt + 1, R.zb - 1] }, O); }
if (N.at > 0.5) {
var Pa = R.xt, Qa = R.zt, Ra = R.xc - V.A / 2 + 63, Sa = g().GERADORES, Ta = N.ab > 0.5 ? O : Math.max(1, O), Ua = { d: N.ad, h: N.ah, t: 0, ab: N.ab }, Va = Sa.ele_haste({ d: N.hd, l: N.hl, yt: 0.15, gr: 1, yg: 0.05 }, Ta)[0], Wa = Sa.ele_caixa_aterramento(Ua, O)[0], Xa = Ta === O ? Wa : Sa.ele_caixa_aterramento(Ua, Ta)[0];
function vai(ab) { return [ab[0] + Pa, ab[1], ab[2] + Qa]; } o(Q.haste, Va.haste, vai); o(Q.grampo, Va.grampo, vai); o(Q.ccorpo, Xa.corpo, vai); o(Q.ctampa, Wa.tampa, vai);
if (O < 2) { var Ya = -190, Za = R.zb + (V.aco ? 30 : 40), _a = Math.atan2(Za - Qa, Ra - Pa), $a = N.ad * 430; r(Q.eletro, q([[Ra, R.yb + 5, Za], [Ra, Ya, Za], [Pa + $a * Math.cos(_a), Ya, Qa + $a * Math.sin(_a)]], 60, X), 10, 8, 8); r(Q.latao, q([[Pa + ($a + 5) * Math.cos(_a), Ya, Qa + ($a + 5) * Math.sin(_a)], [Pa + 40 * Math.cos(_a), Ya, Qa + 40 * Math.sin(_a)], [Pa + 14, -196, Qa]], 20, 2), 1.8, 6); }
}
return [Q, [["poste", "poste", R.m === 3 ? "Pontalete de aço galvanizado" : "Poste de aço galvanizado", "aço galvanizado"], ["concreto", "poste-c", "Poste de concreto", "Concreto da peça"], ["base", "base", "Base concretada", "Concreto da peça"], ["tampao", "tampao", "Tampão do poste", "Alumínio natural da peça"], ["galv", "ferragem", "Ferragens e arame", "aço galvanizado"],
["porcelana", "roldana", "Isolador roldana", "Porcelana do isolador"], ["eletro", "eletroduto", "Eletroduto de PVC, cabeçote e curvas", "PVC preto do eletroduto"], ["aco", "caixa-aco", "Caixa de medição de aço", "Aço pintado da caixa"], ["corpo", "caixa-pc", "Caixa de medição de policarbonato", "Policarbonato cinza da caixa"],
["transp", "tampa-pc", "Tampa transparente", "Policarbonato transparente"], ["vidro", "visor", "Visor", "Vidro do visor"], ["preto", "preto", "Mostrador, moldura e alavancas", "Borracha da peça"], ["latao", "latao", "Lacre, terminal e cabo de cobre nu", "Bronze do conector"], ["medidor", "medidor", "Medidor da concessionária", "Plástico claro do medidor"],
["metal", "metal", "Trilho, suporte e buchas", "aço galvanizado estampado"], ["disj", "disjuntor", "Disjuntor", "Plástico cinza DIN"], ["cabo", "fase", "Condutores de fase", "Isolação preta"], ["neutro", "neutro", "Condutor neutro", "Isolação azul"], ["verde", "terra", "Condutor de proteção", "Isolação verde"], ["mureta", "mureta", "Mureta de alvenaria", "Argamassa da peça"],
["pingadeira", "pingadeira", "Pingadeira", "Concreto da peça"], ["haste", "haste", "Haste de aterramento", "Haste cobreada"], ["grampo", "grampo", "Grampo da haste", "Bronze do conector"], ["ccorpo", "cx-terra", "Caixa de inspeção do aterramento", "Polipropileno preto da caixa"], ["ctampa", "cx-terra-tampa", "Tampa da caixa do aterramento", "Polipropileno preto da caixa"],
["pre", "cx-pass", "Caixa de passagem de concreto", "Concreto da peça"], ["ferro", "alca", "Alça da tampa", "aço preto oxidado"], ["brita", "brita", "Fundo de brita", "Brita da peça"], ["gola", "gola", "Arremate dos eletrodutos", "Argamassa da peça"], ["fofo", "tampa-passeio", "Aro e tampa de ferro fundido", "ferro fundido"], ["pead", "duto-saida", "Duto corrugado de PEAD da saída", "PEAD preto do duto"]]];
}
function J(N, O, P, Q, R, S) {
var T = g().GERADORES.ele_caixa_enterrada, U = T(O, R)[0], V = S && R === 0 ? T(O, 1)[0] : U;
[["corpo", "pre", V], ["peca", "pre", V], ["tampa", "pre", U], ["ferro", "ferro", U], ["brita", "brita", V], ["gola", "gola", V]].forEach(function (W) { var X = W[2][W[0]]; if (X && X.f.length) o(N[W[1]], X, function (Y) { return [Y[0] + P, Y[1], Y[2] + Q]; }); });
}
var K = { ele_padrao_entrada: I }, L = { ele_padrao_entrada: 26000 };
var M = { VERSAO: 1, GERADORES: K, ORCAMENTO: L, lugares: G };
a.EleFotoPadrao = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
