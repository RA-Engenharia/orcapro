/*RA:a80eaad33526a483d11005f432bae421:396f78bc37c2ce02c7cdb9b8b2fcff60*/
(function (a) {
"use strict";
var b = a.AcoSecao || (typeof require === "function" ? require("./acosecao.js") : null);
var c = Math.PI;
function d(J) { return typeof J === "number" && isFinite(J); }
var e = [0.5 - 0.5 * 0.8611363115940526, 0.5 - 0.5 * 0.3399810435848563, 0.5 + 0.5 * 0.3399810435848563, 0.5 + 0.5 * 0.8611363115940526];
var f = [0.5 * 0.3478548451374538, 0.5 * 0.6521451548625461, 0.5 * 0.6521451548625461, 0.5 * 0.3478548451374538];
function g() { var J = []; for (var K = 0; K < 8; K++) { J.push([0, 0, 0, 0, 0, 0, 0, 0]); } return J; }
function h(J, K, L, M, N) {
for (var O = 0; O < K.length; O++) for (var P = 0; P < K.length; P++) J[K[O]][K[P]] += N * L[O] * M[P];
}
function i(J, K, L, M, N, O) {
var P = L / (1 - M * M), Q = L / (2 * (1 + M));
var R = L * K * K * K / (12 * (1 - M * M)), S = Q * K * K * K / 12;
var T = g(), U = g(), V = g(), W = g(), X = g();
var Y = [0, 1, 2, 3], Z = [4, 5, 6, 7];
for (var _ = 0; _ < 4; _++) {
var $ = e[_], aa = f[_] * J, ba = $ * $, ca = ba * $;
var da = 1 - $, ea = $, fa = -1 / J, ga = 1 / J;
var ha = [fa, 0, ga, 0], ia = [0, -da, 0, -ea], ja = [da, 0, ea, 0], ka = [0, fa, 0, ga];
h(T, Y, ha, ha, K * P * aa); h(T, Y, ka, ka, K * Q * aa);
h(U, Y, ha, ia, K * M * P * aa); h(U, Y, ia, ha, K * M * P * aa);
h(U, Y, ja, ka, K * Q * aa); h(U, Y, ka, ja, K * Q * aa);
h(V, Y, ia, ia, K * P * aa); h(V, Y, ja, ja, K * Q * aa);
var la = [1 - 3 * ba + 2 * ca, J * ($ - 2 * ba + ca), 3 * ba - 2 * ca, J * (ca - ba)];
var ma = [(-6 * $ + 6 * ba) / J, 1 - 4 * $ + 3 * ba, (6 * $ - 6 * ba) / J, 3 * ba - 2 * $];
var na = [(-6 + 12 * $) / (J * J), (-4 + 6 * $) / J, (6 - 12 * $) / (J * J), (6 * $ - 2) / J];
var oa = [-na[0], -na[1], -na[2], -na[3]], pa = [2 * ma[0], 2 * ma[1], 2 * ma[2], 2 * ma[3]];
h(T, Z, oa, oa, R * aa);
h(V, Z, oa, la, M * R * aa); h(V, Z, la, oa, M * R * aa);
h(V, Z, pa, pa, S * aa);
h(W, Z, la, la, R * aa);
var qa = (N * da + O * ea) * K * aa, ra = [da, ea];
h(X, [0, 2], ra, ra, qa); h(X, [1, 3], ra, ra, qa);
h(X, Z, la, la, qa);
}
return { A0: T, A1: U, A2: V, A4: W, G: X };
}
function j(J, K, L) {
var M = g();
M[0][0] = K; M[0][1] = L; M[1][2] = 1; M[2][4] = K; M[2][5] = L; M[3][6] = 1;
M[4][0] = -L; M[4][1] = K; M[5][3] = 1; M[6][4] = -L; M[6][5] = K; M[7][7] = 1;
var N = g(), O, P, Q;
var R = g();
for (O = 0; O < 8; O++) for (P = 0; P < 8; P++) { var S = 0; for (Q = 0; Q < 8; Q++) S += J[O][Q] * M[Q][P]; R[O][P] = S; }
for (O = 0; O < 8; O++) for (P = 0; P < 8; P++) { var T = 0; for (Q = 0; Q < 8; Q++) T += M[Q][O] * R[Q][P]; N[O][P] = T; }
return N;
}
function k(J, K) {
var L = +K.t, M = +K.bw, N = +K.bf, O = +(K.D || 0);
var P = (M - L) / 2, Q = N - L, R = O - L / 2;
J = String(J || "").replace(/\s+/g, "");
if (J === "U") return [[Q, P], [0, P], [0, -P], [Q, -P]];
if (J === "Ue") return [[Q, P - R], [Q, P], [0, P], [0, -P], [Q, -P], [Q, -P + R]];
if (J === "Z90" || J === "Z") {
if (O > L) return [[Q, P - R], [Q, P], [0, P], [0, -P], [-Q, -P], [-Q, -P + R]];
return [[Q, P], [0, P], [0, -P], [-Q, -P]];
}
if (J === "Z45") { var S = Math.cos(c / 4); return [[Q - R * S, P - R * S], [Q, P], [0, P], [0, -P], [-Q, -P], [-Q + R * S, -P + R * S]]; }
if (J === "Cr") { var T = (N - L) / 2, U = M - L; return [[-T - R, 0], [-T, 0], [-T, U], [T, U], [T, 0], [T + R, 0]]; }
return null;
}
function l(J, K) {
if (b && b.paredeFina) return b.paredeFina(J, K);
throw new Error("acofsm: js/acosecao.js não carregado");
}
function m(J, K) {
K = K || {};
var L = +(J.t || K.t), M;
if (K.cantos === "retos" && J.tipo) M = k(J.tipo, J);
else M = J.pontos || J.linhaMedia;
if (!M || M.length < 2 || !(L > 0)) return null;
var N = l(M, L);
var O = 0, P = [], Q = [];
M.forEach(function (ha) { P.push(ha[0]); Q.push(ha[1]); });
O = Math.max(Math.max.apply(null, P) - Math.min.apply(null, P), Math.max.apply(null, Q) - Math.min.apply(null, Q));
var R = d(K.hmax) ? K.hmax : O / 10;
var S = d(K.faixasMin) ? K.faixasMin : 2;
var T = d(K.segCurto) ? K.segCurto : 2 * L;
var U = [[M[0][0], M[0][1]]], V = [false], W, X;
for (W = 0; W + 1 < M.length; W++) {
var Y = M[W], Z = M[W + 1], _ = Math.sqrt((Z[0] - Y[0]) * (Z[0] - Y[0]) + (Z[1] - Y[1]) * (Z[1] - Y[1]));
if (_ < 1e-9) continue;
var $ = _ <= T ? 1 : Math.max(S, Math.ceil(_ / R - 1e-9));
if (_ <= T) { V[V.length - 1] = true; }
for (X = 1; X <= $; X++) { U.push([Y[0] + (Z[0] - Y[0]) * X / $, Y[1] + (Z[1] - Y[1]) * X / $]); V.push(_ <= T); }
}
var aa = [];
if (K.cantos === "retos" || !V.some(function (ha) { return ha; })) {
var ba = 0;
for (W = 1; W + 1 < M.length; W++) {
var ca = [M[W][0] - M[W - 1][0], M[W][1] - M[W - 1][1]], da = [M[W + 1][0] - M[W][0], M[W + 1][1] - M[W][1]];
var ea = ca[0] * da[1] - ca[1] * da[0], fa = Math.sqrt((ca[0] * ca[0] + ca[1] * ca[1]) * (da[0] * da[0] + da[1] * da[1]));
if (fa > 0 && Math.abs(ea) / fa > 0.05) {
for (ba = 0; ba < U.length; ba++) if (Math.abs(U[ba][0] - M[W][0]) < 1e-7 && Math.abs(U[ba][1] - M[W][1]) < 1e-7) { aa.push(ba); break; }
}
}
} else {
V.forEach(function (ha, ia) { if (ha) aa.push(ia); });
}
var ga = [];
for (W = 0; W + 1 < U.length; W++) ga.push({ i: W, j: W + 1, t: L });
return { nos: U, faixas: ga, cantos: aa, extremos: [0, U.length - 1], t: L, props: N,
cantosRetos: K.cantos === "retos", pontos: M };
}
function n(J, K) {
var L = J.props, M = [];
if (K && typeof K.tensao === "function") { J.nos.forEach(function (T) { M.push(+K.tensao(T[0], T[1])); }); return M; }
var N = +(K && K.N || 0), O = +(K && K.Mx || 0), P = +(K && K.My || 0);
var Q, R;
if (K && K.restrito) { Q = P / L.Iy; R = O / L.Ix; }
else {
var S = L.Ix * L.Iy - L.Ixy * L.Ixy;
Q = (P * L.Ix - O * L.Ixy) / S; R = (O * L.Iy - P * L.Ixy) / S;
}
J.nos.forEach(function (T) { M.push(N / L.A + Q * (T[0] - L.xc) + R * (T[1] - L.yc)); });
return M;
}
var o = { ux: 0, uy: 1, v: 2, theta: 3 };
function p(J, K, L) {
var M = d(L.E) ? L.E : 200000, N = d(L.nu) ? L.nu : 0.3;
var O = J.nos.length, P = 4 * O, Q = [], R = {}, S;
(L.apoios || []).forEach(function ($) { var aa = 4 * $.no + (typeof $.gdl === "number" ? $.gdl : o[$.gdl]); R[aa] = true; });
var T = 0; for (S = 0; S < P; S++) { Q.push(R[S] ? -1 : T); if (!R[S]) T++; }
var U = 0;
J.faixas.forEach(function ($) {
var aa = []; [$.i, $.j].forEach(function (da) { for (var ea = 0; ea < 4; ea++) { var fa = Q[4 * da + ea]; if (fa >= 0) aa.push(fa); } });
var ba = Math.max.apply(null, aa), ca = Math.min.apply(null, aa); if (ba - ca > U) U = ba - ca;
});
var V = U + 1;
var W = new Float64Array(T * V), X = new Float64Array(T * V), Y = new Float64Array(T * V), Z = new Float64Array(T * V), _ = new Float64Array(T * V);
J.faixas.forEach(function ($) {
var aa = J.nos[$.i], ba = J.nos[$.j], ca = ba[0] - aa[0], da = ba[1] - aa[1], ea = Math.sqrt(ca * ca + da * da);
var fa = ca / ea, ga = da / ea, ha = i(ea, $.t, M, N, K[$.i], K[$.j]);
var ia = [4 * $.i, 4 * $.i + 1, 4 * $.i + 2, 4 * $.i + 3, 4 * $.j, 4 * $.j + 1, 4 * $.j + 2, 4 * $.j + 3];
[["A0", W], ["A1", X], ["A2", Y], ["A4", Z], ["G", _]].forEach(function (ja) {
var ka = j(ha[ja[0]], fa, ga), la = ja[1];
for (var ma = 0; ma < 8; ma++) {
var na = Q[ia[ma]]; if (na < 0) continue;
for (var oa = 0; oa < 8; oa++) { var pa = Q[ia[oa]]; if (pa < na) continue; la[na * V + (pa - na)] += ka[ma][oa]; }
}
});
});
return { n: T, W: V, bw: U, B0: W, B1: X, B2: Y, B4: Z, BG: _, mapa: Q, nn: O };
}
function q(J, K, L) {
var M = K * K, N = M * M, O = J.n * J.W;
for (var P = 0; P < O; P++) L[P] = J.B0[P] + K * J.B1[P] + M * J.B2[P] + N * J.B4[P];
return L;
}
function r(J, K, L, M) {
var N = J.n, O = J.W, P = J.bw, Q, R, S, T = 0, U = 0;
for (Q = 0; Q < N * O; Q++) M[Q] = K[Q] - L * J.BG[Q];
for (Q = 0; Q < N; Q++) U = Math.max(U, Math.abs(M[Q * O]));
var V = 1e-14 * (U || 1);
for (Q = 0; Q < N; Q++) {
var W = Q * O, X = M[W];
if (Math.abs(X) < V) X = X < 0 ? -V : V;
if (X < 0) T++;
var Y = Math.min(N - 1, Q + P);
for (R = Q + 1; R <= Y; R++) {
var Z = M[W + (R - Q)]; if (Z === 0) continue;
var _ = Z / X, $ = R * O;
for (S = R; S <= Y; S++) M[$ + (S - R)] -= _ * M[W + (S - Q)];
}
for (R = Q + 1; R <= Y; R++) M[W + (R - Q)] /= X;
M[W] = X;
}
return T;
}
function s(J, K, L) {
var M = J.n, N = J.W, O = J.bw, P = new Float64Array(L), Q, R;
for (Q = 0; Q < M; Q++) { var S = P[Q], T = Math.min(M - 1, Q + O); for (R = Q + 1; R <= T; R++) P[R] -= K[Q * N + (R - Q)] * S; }
for (Q = 0; Q < M; Q++) P[Q] /= K[Q * N];
for (Q = M - 1; Q >= 0; Q--) { var U = P[Q], V = Math.min(M - 1, Q + O); for (R = Q + 1; R <= V; R++) U -= K[Q * N + (R - Q)] * P[R]; P[Q] = U; }
return P;
}
function t(J, K, L) {
var M = J.n, N = J.W, O = J.bw, P = new Float64Array(M), Q, R;
for (Q = 0; Q < M; Q++) {
P[Q] += K[Q * N] * L[Q];
var S = Math.min(M - 1, Q + O);
for (R = Q + 1; R <= S; R++) { var T = K[Q * N + (R - Q)]; P[Q] += T * L[R]; P[R] += T * L[Q]; }
}
return P;
}
function u(J, K, L, M, N, O) {
O = O || 1e-10; M = M || 1;
function P(V) { return r(J, K, V, L); }
var Q = N > 0 ? N : 1, R = 0, S;
if (P(Q) < M) {
R = Q;
for (S = 0; S < 400; S++) { Q *= 2; if (P(Q) >= M) break; R = Q; }
if (S >= 400) return Infinity;
} else {
for (S = 0; S < 400; S++) { var T = Q / 2; if (P(T) < M) { R = T; break; } Q = T; }
if (S >= 400) return 0;
}
for (S = 0; S < 200 && Q - R > O * Q; S++) { var U = 0.5 * (R + Q); if (P(U) >= M) Q = U; else R = U; }
return 0.5 * (R + Q);
}
function v(J, K) {
K = K || {};
var L = J && J.faixas && J.nos ? J : m(J, K);
if (!L) return null;
var M = n(L, K.carga || { N: L.props.A });
var N = p(L, M, K);
N.mod = L; N.sig = M; N.K = new Float64Array(N.n * N.W); N.F = new Float64Array(N.n * N.W);
return N;
}
function w(J, K, L, M) {
var N = c / K, O = [], P = M;
q(J, N, J.K);
for (var Q = 1; Q <= (L || 1); Q++) {
var R = u(J, J.K, J.F, Q, P ? P * N * N : 0);
O.push(R / (N * N)); P = O[O.length - 1];
}
return O;
}
function x(J, K, L) {
var M = c / K, N = L * M * M, O = J.n, P;
q(J, M, J.K);
r(J, J.K, N * (1 - 1e-7), J.F);
var Q = new Float64Array(O);
for (P = 0; P < O; P++) Q[P] = 1 + 0.37 * Math.sin(1.7 * P + 0.3);
for (var R = 0; R < 6; R++) {
var S = s(J, J.F, t(J, J.BG, Q)), T = 0;
for (P = 0; P < O; P++) if (Math.abs(S[P]) > T) T = Math.abs(S[P]);
for (P = 0; P < O; P++) Q[P] = S[P] / (T || 1);
}
var U = t(J, J.K, Q), V = t(J, J.BG, Q), W = 0, X = 0;
for (P = 0; P < O; P++) { W += Q[P] * U[P]; X += Q[P] * V[P]; }
var Y = [];
for (var Z = 0; Z < J.nn; Z++) {
var _ = [];
for (var $ = 0; $ < 4; $++) { var aa = J.mapa[4 * Z + $]; _.push(aa >= 0 ? Q[aa] : 0); }
Y.push({ ux: _[0], uy: _[1], v: _[2], theta: _[3] });
}
return { nos: Y, fatorRayleigh: (W / X) / (M * M) };
}
function y(J, K) {
var L = K.nos.map(function ($) { return Math.sqrt($.ux * $.ux + $.uy * $.uy); });
var M = Math.max.apply(null, L) || 1;
var N = J.cantos, O = 0;
N.forEach(function ($) { if (L[$] / M > O) O = L[$] / M; });
var P = N.concat(J.extremos), Q = 0, R = 0, S = 0, T = 0;
P.forEach(function ($) { Q += J.nos[$][0]; R += J.nos[$][1]; S += K.nos[$].ux; T += K.nos[$].uy; });
Q /= P.length; R /= P.length; S /= P.length; T /= P.length;
var U = 0, V = 0;
P.forEach(function ($) { var aa = J.nos[$][0] - Q, ba = J.nos[$][1] - R; U += aa * K.nos[$].uy - ba * K.nos[$].ux; V += aa * aa + ba * ba; });
var W = V > 0 ? U / V : 0, X = 0, Y = 0;
P.forEach(function ($) {
var aa = J.nos[$][0] - Q, ba = J.nos[$][1] - R, ca = K.nos[$];
var da = S - W * ba, ea = T + W * aa;
X += (ca.ux - da) * (ca.ux - da) + (ca.uy - ea) * (ca.uy - ea); Y += ca.ux * ca.ux + ca.uy * ca.uy;
});
var Z = Y > 0 ? Math.sqrt(X / Y) : 1;
var _ = O < 0.3 ? "local" : (Z < 0.2 ? "global" : "distorcional");
return { tipo: _, cantos: O, corpoRigido: Z };
}
function z(J, K, L, M) {
var N = Math.log(K), O = Math.log(L), P = (Math.sqrt(5) - 1) / 2;
var Q = O - P * (O - N), R = N + P * (O - N);
var S = w(J, Math.exp(Q), 1, M)[0], T = w(J, Math.exp(R), 1, M)[0];
for (var U = 0; U < 40 && (O - N) > 1e-4; U++) {
if (S < T) { O = R; R = Q; T = S; Q = O - P * (O - N); S = w(J, Math.exp(Q), 1, S)[0]; }
else { N = Q; Q = R; S = T; R = N + P * (O - N); T = w(J, Math.exp(R), 1, T)[0]; }
}
return S < T ? { L: Math.exp(Q), fator: S } : { L: Math.exp(R), fator: T };
}
function A(J, K) {
var L = J.props;
var M = Math.max(L.caixa.xmax - L.caixa.xmin, L.caixa.ymax - L.caixa.ymin);
var N = Math.min(L.caixa.xmax - L.caixa.xmin, L.caixa.ymax - L.caixa.ymin);
var O = d(K.Lmin) ? K.Lmin : 0.15 * N, P = d(K.Lmax) ? K.Lmax : 60 * M;
if (d(K.comprimentoBarra)) P = Math.max(P, K.comprimentoBarra);
var Q = d(K.pontosPorDecada) ? K.pontosPorDecada : 16, R = Math.ceil(Math.log(P / O) / Math.LN10 * Q), S = [];
for (var T = 0; T <= R; T++) S.push(O * Math.pow(P / O, T / R));
return S;
}
function B(J, K, L) {
var M = L.carga || { N: J.mod.props.A }, N = -Infinity;
J.sig.forEach(function (P) { if (P > N) N = P; });
var O = { fator: K, fcr: K * N };
if (d(M.N) && M.N) O.Ncr = K * M.N;
if (d(M.Mx) && M.Mx) O.Mxcr = K * M.Mx;
if (d(M.My) && M.My) O.Mycr = K * M.My;
return O;
}
function C(J, K) { for (var L in K) if (Object.prototype.hasOwnProperty.call(K, L)) J[L] = K[L]; return J; }
function D(J, K) {
K = K || {};
var L = v(J, K);
if (!L) return null;
var M = L.mod, N = [];
var O = (K.comprimentos && K.comprimentos.length) ? K.comprimentos.slice().sort(function (ja, ka) { return ja - ka; }) : A(M, K);
var P = [], Q = 0, R;
for (R = 0; R < O.length; R++) { var S = w(L, O[R], 1, Q)[0]; P.push({ L: O[R], fator: S }); if (isFinite(S)) Q = S; }
if (!(K.comprimentos && K.comprimentos.length)) {
for (var T = 0; T < 12 && P.length > 1 && P[0].fator < P[1].fator; T++) {
var U = P[0].L / 1.25; P.unshift({ L: U, fator: w(L, U, 1, P[0].fator)[0] });
}
}
var V = [];
for (R = 1; R + 1 < P.length; R++) {
if (isFinite(P[R].fator) && P[R].fator < P[R - 1].fator && P[R].fator <= P[R + 1].fator) {
var W = z(L, P[R - 1].L, P[R + 1].L, P[R].fator);
var X = x(L, W.L, W.fator), Y = y(M, X);
V.push(C({ L: W.L, tipo: Y.tipo, indicadores: { cantos: Y.cantos, corpoRigido: Y.corpoRigido }, modo: X }, B(L, W.fator, K)));
}
}
function Z(ja) { var ka = null; V.forEach(function (la) { if (la.tipo === ja && (!ka || la.fator < ka.fator)) ka = la; }); return ka; }
var _ = Z("local"), $ = Z("distorcional");
if (!$ && K.distorcionalIndistinto !== "nenhum") {
var aa = F(J);
if (aa) {
var ba = w(L, aa, 1, 0)[0];
if (isFinite(ba)) {
var ca = x(L, aa, ba), da = y(M, ca);
$ = C({ L: aa, tipo: "distorcional", indistinto: true, modoEmLd: da.tipo,
indicadores: { cantos: da.cantos, corpoRigido: da.corpoRigido }, modo: ca }, B(L, ba, K));
N.push("mínimo distorcional não distinto: fator do 1º modo em Ld = " + aa.toFixed(0) + " mm (Hancock) — limite inferior, a favor da segurança");
}
} else if (E(J)) N.push("sem mínimo distorcional distinto na curva");
}
if (!_) {
var ea = $ ? $.L : (V.length ? V[0].L : P[P.length - 1].L), fa = null;
P.forEach(function (ja) { if (ja.L <= ea * 1.0001 && isFinite(ja.fator) && (!fa || ja.fator < fa.fator)) fa = ja; });
if ($ && (!fa || $.fator < fa.fator)) fa = { L: $.L, fator: $.fator };
if (fa) {
_ = C({ L: fa.L, tipo: "local", substituto: true }, B(L, fa.fator, K));
N.push("mínimo local não identificado na curva: usado o menor fator até L = " + ea.toFixed(0) + " mm (a favor da segurança)");
}
}
var ga = null;
if (d(K.comprimentoBarra) && K.comprimentoBarra > 0) {
var ha = w(L, K.comprimentoBarra, 1, 0)[0];
var ia = isFinite(ha) ? x(L, K.comprimentoBarra, ha) : null;
ga = C({ L: K.comprimentoBarra, tipo: ia ? y(M, ia).tipo : null }, B(L, ha, K));
}
return { curva: P, minimos: V, local: _, distorcional: $, global: ga,
referencia: { carga: K.carga || { N: M.props.A }, sigmaMax: Math.max.apply(null, L.sig) },
malha: { nos: M.nos, faixas: M.faixas.length, cantos: M.cantos, gdl: L.n, banda: L.bw },
props: M.props, avisos: N };
}
function E(J) {
return !!(J && /^(Ue|Z90|Z|Z45|Cr)$/.test(String(J.tipo || "")) && +(J.D || 0) > +(J.t || 0));
}
function F(J) {
if (!J || !/^(Ue|Z90|Z)$/.test(String(J.tipo || "")) || !(+J.D > +J.t)) return null;
var K = +J.t, L = +J.bf - K, M = +J.D - K / 2, N = +J.bw - K;
if (!(L > 0 && M > 0 && N > 0)) return null;
var O = -0.5 * M * M / (L + M);
var P = L * K * K * K / 12 + K * M * M * M / 12 + L * K * O * O + M * K * (0.5 * M + O) * (0.5 * M + O);
return 4.80 * Math.pow(0.5 * P * L * L * N / (K * K * K), 0.25);
}
function G(J, K, L, M) {
var N = v(J, M || {});
return N ? w(N, K, L || 1, 0) : null;
}
function H(J, K, L) {
var M = v(J, L || {});
if (!M) return null;
var N = w(M, K, 1, 0)[0], O = x(M, K, N);
return C({ L: K, classificacao: y(M.mod, O), modo: O }, B(M, N, L || {}));
}
var I = { modelo: m, assinatura: D, autovalores: G, modo: H,
tensoesNos: n, linhaRetos: k, meiaOndaDistorcional: F,
classificar: y, _faixaLocal: i };
a.AcoFSM = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
