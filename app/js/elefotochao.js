/*RA:acceacc03d7043f9dd5edf49beb3d56a:32928f613632a0b526dbfd759cc94966*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
function f() { return d("HidCaixaFoto", "./hidcaixafoto.js"); }
function g() { return d("EleFoto", "./elefoto.js"); }
function h() { return e().chapa; }
function i(I) { var J = I || 1; return function () { J = (J * 16807) % 2147483647; return J / 2147483647; }; }
function j(I, J, K, L, M) {
var N = I.v[J], O = I.v[K], P = I.v[L], Q = [O[0] - N[0], O[1] - N[1], O[2] - N[2]], R = [P[0] - N[0], P[1] - N[1], P[2] - N[2]];
var S = (Q[1] * R[2] - Q[2] * R[1]) * M[0] + (Q[2] * R[0] - Q[0] * R[2]) * M[1] + (Q[0] * R[1] - Q[1] * R[0]) * M[2];
if (S >= 0) e().tri(I, J, K, L); else e().tri(I, J, L, K);
}
function k(I, J, K, L, M, N, O) { var P = I.v.length; e().loft(I, [[[J, L, N], [J, M, N], [J, M, O], [J, L, O]], [[K, L, N], [K, M, N], [K, M, O], [K, L, O]]]); return P; }
var l = [{ n: [1, 0], u: [0, -1] }, { n: [-1, 0], u: [0, 1] }, { n: [0, 1], u: [1, 0] }, { n: [0, -1], u: [-1, 0] }];
function m(I, J, K, L) { return [I.n[0] * J + I.u[0] * K, L, I.n[1] * J + I.u[1] * K]; }
function n(I, J) {
var K = e(), L = h(), M, N, O = {}, P = [J.X, J.Z], Q = J.n >= 20 ? 3 : 1;
function R(V, W) { var X = Math.round(V[0] * 100) + "," + Math.round(V[1] * 100) + "," + Math.round(V[2] * 100); if (O[X] == null) { O[X] = I.v.length; I.v.push([V[0], V[1], V[2], W || 0]); } return O[X]; }
function S(V, W) { j(I, V[0], V[1], V[2], W); j(I, V[0], V[2], V[3], W); }
function T(V) { var W = [], X, Y, Z; for (X = 0; X < V.length; X++) { Y = V[(X + 1) % V.length]; for (Z = 0; Z < Q; Z++) W.push([V[X][0] + (Y[0] - V[X][0]) * Z / Q, V[X][1] + (Y[1] - V[X][1]) * Z / Q]); } return W; }
function U(V, W) { var X = []; for (var Y = V; Y < W; Y++) X.push(Y); return X; }
K.abrir(I); I.luz = true;
l.forEach(function (V, W) {
var X = V.n[0] ? P[0] : P[1], Y = V.n[0] ? P[1] : P[0], Z = J.furos[W] || 0, _ = [];
[[X, Y, 1], [X - J.t, Y - J.t, -1]].forEach(function (da) {
var ea = [V.n[0] * da[2], 0, V.n[1] * da[2]], fa = T([[-da[1], J.y0], [da[1], J.y0], [da[1], J.y1], [-da[1], J.y1]]), ga = fa.length, ha = fa.map(function (qa) { return R(m(V, da[0], qa[0], qa[1])); });
if (!Z && Q === 1) { S(ha, ea); return; }
if (!Z) { L.triangular(fa, U(0, ga), []).forEach(function (qa) { j(I, ha[qa[0]], ha[qa[1]], ha[qa[2]], ea); }); return; }
var ia = Math.min(Z + 34, Y - 6, J.y1 - J.yf - 3, J.yf - J.y0 - 3), ja = L.circulo(Z, J.n).map(function (qa) { return [qa[0], J.yf + qa[1]]; }), ka = ja.map(function (qa) { return R(m(V, da[0], qa[0], qa[1]), 0.05); });
var la = ka, ma = ja; if (ia > Z + 4) {
ma = L.circulo(ia, J.n).map(function (qa) { return [qa[0], J.yf + qa[1]]; }); la = ma.map(function (qa) { return R(m(V, da[0], qa[0], qa[1]), 0); });
for (var na = 0; na < J.n; na++) S([ka[na], ka[(na + 1) % J.n], la[(na + 1) % J.n], la[na]], ea);
}
var oa = fa.concat(ma), pa = ha.concat(la);
L.triangular(oa, U(0, ga), [U(ga, ga + J.n)]).forEach(function (qa) { j(I, pa[qa[0]], pa[qa[1]], pa[qa[2]], ea); });
_.push(ka);
});
if (Z) for (N = 0; N < J.n; N++) {
M = (N + 1) % J.n; var $ = (N + 0.5) / J.n * b, aa = Math.cos($), ba = Math.sin($), ca = [-V.u[0] * aa, -ba, -V.u[1] * aa];
j(I, _[0][N], _[0][M], _[1][M], ca); j(I, _[0][N], _[1][M], _[1][N], ca);
}
});
[[J.y1, 1], [J.y0, -1]].forEach(function (V) {
var W = [[1, 1], [-1, 1], [-1, -1], [1, -1]], X = T(W.map(function (Z) { return [Z[0] * J.X, Z[1] * J.Z]; })), Y = T(W.map(function (Z) { return [Z[0] * (J.X - J.t), Z[1] * (J.Z - J.t)]; }));
X = X.map(function (Z) { return R([Z[0], V[0], Z[1]]); }); Y = Y.map(function (Z) { return R([Z[0], V[0], Z[1]]); });
for (N = 0; N < X.length; N++) { M = (N + 1) % X.length; S([X[N], X[M], Y[M], Y[N]], [0, V[1], 0]); }
});
K.fechar(I);
}
function o(I, J, K, L, M) {
var N = e(), O = g(), P = I.tampa, Q = h().Obra(P), R = M === 0 ? 2 : 1, S = M === 0 ? 5 : 0.01, T = Math.min(J, K) >= 400, U = M < 2 ? (T ? [-J * 0.52, J * 0.52] : [0]) : [];
function V(_, $, aa) { return Q.anel(O.poli(O.ret(2 * J, 2 * K), _, 4, R), $, aa); }
N.abrir(P);
var W = M === 0 ? V(S, 0, 0.05) : V(0, 0), X = V(M === 0 ? 4 : 0, -L), Y = M === 0 ? [W, V(0, -S), V(0, -L + 4), X] : [W, X], Z = []; Q.regiao(Q.volta(Y), [], false);
U.forEach(function (_) {
var $ = O.poli(O.ret(46, 110), 0, 22.9, M === 0 ? 4 : 2).map(function (da) { return [da[0] + _, da[1]]; }), aa = O.poli(O.ret(46, 110), 6, 16.9, M === 0 ? 4 : 2).map(function (da) { return [da[0] + _, da[1]]; });
var ba = Q.anel($, 0), ca = Q.anel(aa, -22); Q.faixa(ba, ca, true); Q.regiao(ca, [], true); Z.push(ba);
});
Q.regiao(W, Z, true); N.fechar(P);
U.forEach(function (_) {
var $ = [[-49, -34], [-49, -14], [-43, -8], [43, -8], [49, -14], [49, -34]], aa = M === 0 ? 8 : 5, ba = 4, ca = $.map(function (da, ea) { var fa = $[Math.max(0, ea - 1)], ga = $[Math.min($.length - 1, ea + 1)], ha = ga[0] - fa[0], ia = ga[1] - fa[1], ja = Math.sqrt(ha * ha + ia * ia); return [ha / ja, ia / ja]; });
N.loft(I.ferro, $.map(function (da, ea) { return h().circulo(ba, aa).map(function (fa) { return [_ + fa[0], da[1] + fa[1] * ca[ea][0], da[0] - fa[1] * ca[ea][1]]; }); }));
});
}
function p(I, J) {
var K = Math.max(1, Math.round((J.y1 - J.y0) / (J.h + J.junta))), L = (J.y1 - J.y0) / K, M = Math.min(J.h, L - 4), N, O;
if (J.nivel) { for (N = 0; N < K; N++) { var P = J.y0 + N * L + L - M, Q = J.X, R = J.Z, S = J.t - 6; n(I, { X: Q, Z: R, t: S, y0: P, y1: P + M, furos: [0, 0, 0, 0], yf: 0, n: 0 }); } return; }
for (N = 0; N < K; N++) for (O = 0; O < 4; O++) {
var T = l[O], U = N % 2, V = T.n[0] ? J.X : J.Z, W = T.n[0] ? J.Z : J.X, X = J.y0 + N * L + (L - M), Y = -W + (U ? J.t + J.junta : 0), Z = W - (U ? 0 : J.t + J.junta), _ = [];
var $ = Z - Y, aa = Y, ba = J.furos[O] ? J.furos[O] + 14 : 0, ca = U ? 1 : 0;
while (aa < Z - 1) { var da = Math.min(Z, aa + J.c); if (Z - da < 45 && Z - da > 0) da = Math.min(Z, aa + (Z - aa) * 0.5); _.push([aa, da]); aa = da + J.junta; }
if (ca) _ = _.map(function (ea) { return [Y + Z - ea[1], Y + Z - ea[0]]; });
_.forEach(function (ea) {
var fa = [ea]; if (ba && X < J.yf + ba && X + M > J.yf - ba) { fa = []; if (ea[0] < -ba) fa.push([ea[0], Math.min(ea[1], -ba)]); if (ea[1] > ba) fa.push([Math.max(ea[0], ba), ea[1]]); }
fa.forEach(function (ga) { if (ga[1] - ga[0] < 12) return; var ha = V - (J.t - 6), ia = [m(T, ha, ga[0], 0), m(T, V, ga[1], 0)]; k(I, Math.min(ia[0][0], ia[1][0]), Math.max(ia[0][0], ia[1][0]), X, X + M, Math.min(ia[0][2], ia[1][2]), Math.max(ia[0][2], ia[1][2])); });
});
void $;
}
}
function q(I, J, K, L, M, N) {
var O = e(), P = N() * b, Q = [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]].map(function (T) { var U = M * (0.75 + 0.45 * N()), V = Math.cos(P), W = Math.sin(P); return [J + (T[0] * V - T[2] * W) * U, K + (N() - 0.5) * M * 0.5, L + (T[0] * W + T[2] * V) * U]; });
O.abrir(I); var R = I.v.length; Q.forEach(function (T) { I.v.push(T); }); I.v.push([J + (N() - 0.5) * M * 0.5, K + M * (0.6 + 0.3 * N()), L + (N() - 0.5) * M * 0.5], [J, K - M * 0.75, L]);
for (var S = 0; S < 4; S++) { O.tri(I, R + S, R + 4, R + (S + 1) % 4); O.tri(I, R + (S + 1) % 4, R + 5, R + S); } O.fechar(I);
}
function r(I, J) {
var K = i(Math.round(J.X * 7 + J.xi)), L, M, N, O, P, Q; k(I, -J.X, J.X, J.y0, J.y1 - (J.nivel ? 0 : 5), -J.Z, J.Z); if (J.nivel) return;
N = Math.max(27, 2 * J.xi / 13); P = Math.max(2, Math.floor(2 * J.xi / N)); O = Math.max(27, 2 * J.zi / 13); Q = Math.max(2, Math.floor(2 * J.zi / O));
for (L = 0; L < P; L++) for (M = 0; M < Q; M++) { var R = 11 + 7 * K(); q(I, -J.xi + (L + 0.5 + (K() - 0.5) * 0.6) * 2 * J.xi / P, J.y1 - 3, -J.zi + (M + 0.5 + (K() - 0.5) * 0.6) * 2 * J.zi / Q, R, K); }
l.forEach(function (S) { var T = S.n[0] ? J.X : J.Z, U = S.n[0] ? J.Z : J.X, V = Math.min(16, Math.round(2 * U / 42)); for (L = 0; L < V; L++) for (M = 0; M < 3; M++) { var W = m(S, T - 2, -U + (L + 0.5 + (K() - 0.5) * 0.7) * 2 * U / V, 0); q(I, W[0], J.y0 + (M + 0.5 + (K() - 0.5) * 0.5) * (J.y1 - J.y0) / 3, W[2], 11 + 8 * K(), K); } });
}
var s = { 50: 56, 60: 59.1, 63: 63.4, 75: 74.9, 85: 87.6, 90: 89.5, 100: 124.5, 110: 112.7 };
function t(I) { return s[Math.round(I)] || I; }
function u(I, J) {
var K = e(), L = {}, M; ["corpo", "peca", "tampa", "ferro", "brita", "gola"].forEach(function (Z) { L[Z] = K.Bruta(); L[Z].luz = true; });
["cx", "cz", "ch", "pa", "te", "br"].forEach(function (Z) { if (!(I[Z] > 0.01)) throw new Error("cota " + Z + " fora do esperado (" + I[Z] + " m)"); });
var N = Math.round(I.t), O = I.pa * 1000, P = I.cx * 500 + O, Q = I.cz * 500 + O, R = I.te * 1000, S = -R, T = S - I.ch * 1000, U = T + I.yb * 1000, V = (t(I.dn) + 12) / 2, W = [0, 1, 2, 3].map(function (Z) { return I["f" + Z] > 0.5 && J < 2 ? V : 0; });
if (W.some(function (Z) { return Z > 0; }) && (U - V < T + 4 || U + V > S - 4)) throw new Error("o furo de " + Math.round(2 * V) + " mm não cabe na altura da caixa: confira a altura das bocas");
if (W.some(function (Z) { return Z > 0; }) && V > Math.min(I.cx, I.cz) * 500 - 10) throw new Error("o eletroduto não cabe na largura da caixa");
if (N === 0) n(L.corpo, { X: P, Z: Q, t: O, y0: T, y1: S, furos: W, yf: U, n: J === 0 ? 24 : 12 });
else {
var X = J < 2 ? 4 : 0, Y = N === 2;
n(L.corpo, { X: P - X, Z: Q - X, t: O - X, y0: T, y1: S - 1.5, furos: W, yf: U, n: J === 0 ? 24 : 12 });
if (J < 2) p(L.peca, { X: P, Z: Q, t: O, y0: T, y1: S, c: Y ? 390 : 200, h: Y ? 190 : 50, junta: 10, furos: W, yf: U, nivel: J });
}
if (J === 0) l.forEach(function (Z, _) { if (W[_]) { var $ = Z.n[0] ? P : Q; K.torno(L.gola, [[-6, V], [3, V], [3.5, V + 4], [1.5, V + 13], [-6, V + 17]], 24, { volta: true, eixo: [Z.n[0], 0, Z.n[1]], c: [Z.n[0] * $, U, Z.n[1] * $] }); } });
if (!(I.ab > 0.5)) o(L, P, Q, R, J);
r(L.brita, { X: P + I.fb * 1000, Z: Q + I.fb * 1000, xi: P - O, zi: Q - O, y0: T - I.br * 1000, y1: T, nivel: J });
M = N === 0 ? "Concreto da peça" : "Argamassa da peça";
return [L, [["corpo", "corpo", N === 0 ? "Corpo de concreto pré-moldado" : "Junta e revestimento de argamassa", M], ["peca", "peca", N === 2 ? "Blocos de concreto 9 × 19 × 39" : "Tijolos maciços 5 × 10 × 20", N === 2 ? "Bloco de concreto da peça" : "Tijolo maciço da peça"],
["gola", "gola", "Arremate do eletroduto", "Argamassa da peça"], ["tampa", "tampa", "Tampa de concreto", "Concreto da peça"], ["ferro", "alca", "Alça de vergalhão", "aço preto oxidado"], ["brita", "brita", "Fundo de brita", "Brita da peça"]]];
}
var v = [[110, 12], [85, 6], [75, 5.5], [60, 4.5], [50, 4], [40, 4], [32, 3.5], [25, 3.5]], w = 57, x = 71;
function y(I, J, K, L, M, N) { return h().circulo(L, M).map(function (O) { var P = O[0], Q = Math.sqrt(Math.max(0, J * J - P * P)) + N; return m(I, Q, P, K + O[1]); }); }
function z(I, J, K, L, M) { return h().circulo(L, M).map(function (N) { return m(I, J, N[0], K + N[1]); }); }
function A(I, J) {
var K = e(), L = h(), M = {}; ["corpo", "adapt"].forEach(function (U) { M[U] = K.Bruta(); M[U].luz = true; });
["d", "h", "lt", "la", "et", "yb"].forEach(function (U) { if (!(I[U] > 0.01)) throw new Error("cota " + U + " fora do esperado (" + I[U] + " m)"); });
var N = I.d * 500, O = -I.h * 1000, P = -I.yb * 1000, Q = J === 0 ? 48 : J === 1 ? 28 : 14, R = f().tampa({ lado: I.lt * 1000, aba: I.la * 1000, esp: I.et * 1000, Rcol: N - 4.9, nervuras: 8, nivel: J, girada: true, sulco: 1 }), S = 3.5, T = -34;
M.tampa = R.tampa; M.sulcos = R.sulcos; M.porta = R.porta;
L.torno(M.corpo, J === 0 ? [[N, T], [N, O + 12], [N - 0.5, O + 11], [N - 0.6, O + 7], [N - 2.4, O + 2.2], [N - 7, O, 0.1], [0.5, O], [0.5, O + S], [N - 9, O + S], [N - S, O + 9], [N - S, T]] : [[N, T], [N, O + 5], [N - 6, O], [0.5, O], [0.5, O + S], [N - S, O + S], [N - S, T]], Q);
if (J < 2) l.forEach(function (U, V) {
var W = J === 0 ? 32 : 18, X = N + 1.6, Y;
if (!(I["f" + V] > 0.5)) {
K.loft(M.corpo, [y(U, N, P, w + 3, W, -0.8), y(U, N, P, w + 1.8, W, 1.7), y(U, N, P, w - 1.4, W, 1.7), y(U, N, P, w - 2.6, W, -0.8)], { volta: true });
if (J === 0) K.torno(M.corpo, [[-0.5, 1.4], [0.8, 1.2]], 6, { eixo: [U.n[0], 0, U.n[1]], c: m(U, N, 0, P) }); return;
}
var Z = [y(U, N, P, x - 1, W, -2), y(U, N, P, x, W, 0), y(U, N, P, x, W, 6), y(U, N, P, x - 1.5, W, 7.5)], _ = N + 5, $ = false;
for (Y = 0; Y < v.length; Y++) {
var aa = v[Y][0] / 2 + 2, ba = v[Y][1];
if (!Y) Z.push(y(U, N, P, aa + 0.5, W, 7.5));
if (I.dn > v[Y][0] + 1) { $ = true; break; }
if (Y) Z.push(z(U, _, P, aa, W));
Z.push(z(U, _ + ba - 1.2, P, aa, W), z(U, _ + ba, P, aa - 1.2, W)); _ += ba;
if (I.dn >= v[Y][0] - 3 || (v[Y + 1] && I.dn > v[Y + 1][0] + 1)) { $ = true; break; }
}
if ($) { var ca = Math.min(I.dn, 110) / 2; Z.push(z(U, _, P, ca, W), z(U, _ - 10, P, ca, W)); }
K.loft(M.adapt, Z);
void X;
});
return [M, [["corpo", "corpo", "Corpo de PVC", "PVC azulado da caixa de piso"], ["porta", "porta-tampa", "Porta-tampa com nervuras", "PVC azulado da caixa de piso"], ["tampa", "tampa", "Tampa reforçada", "Tampa preta Tigre"], ["sulcos", "sulcos", "Sulcos da tampa", "Sombra da peça"], ["adapt", "adaptador", "Adaptador de borracha", "Borracha da peça"]]];
}
function B(I) { var J = 5, K; for (K = 0; K < v.length; K++) { if (I > v[K][0] + 1) break; J += v[K][1]; if (I >= v[K][0] - 3 || (v[K + 1] && I > v[K + 1][0] + 1)) break; } return J; }
function C(I, J, K, L) {
var M = e(), N = h(), O = g(), P = J / 14.3, Q = N.Obra(I.grampo), R = 6 * P, S = L === 0 ? 3 : 1;
function T(ja) { return ja.map(function (ka) { return [ka[0] * P, ka[1] * P]; }); }
var U = T([[-14, -3.6], [-5.4, -14], [15.2, -14], [24.2, -5.4], [24.2, 5.4], [15.2, 14], [-5.4, 14], [-14, 3.6]]), V = T([[-9.8, 0], [-3.4, -9.6], [13.6, -9.6], [19.8, 0], [13.6, 9.6], [-3.4, 9.6]]), W = L === 0 ? 0.9 * P : 0.01;
function X(ja, ka) { return Q.anel(O.poli(U, ja, 3.6 * P - ja, S), ka); }
function Y(ja, ka) { return Q.anel(O.poli(V, -ja, 3.6 * P + ja, S), ka); }
M.abrir(I.grampo);
var Z = X(W, K + R), _ = X(W, K - R), $ = Y(W, K + R), aa = Y(W, K - R); Q.volta([Z, X(0, K + R - W), X(0, K - R + W), _]); Q.volta([$, Y(0, K + R - W), Y(0, K - R + W), aa], true); Q.regiao(Z, [$], true); Q.regiao(_, [aa], false); M.fechar(I.grampo);
function ba(ja, ka) { return [[-7, -3.4], [-4.4, -6], [4.4, -6], [7, -3.4], [7, 3.4], [4.4, 6], [-4.4, 6], [-7, 3.4]].map(function (la) { return [ja * P, K + la[1] * P * ka, la[0] * P * ka]; }); }
M.loft(I.grampo, [ba(21, 0.97), ba(30.4, 0.97), ba(31.4, 0.86)]);
var ca = 9.5 * P, da = 38 * P, ea = 5 * P, fa = 1.5 * P, ga = [[ca, ea * 0.72]], ha = ca + 0.8 * P, ia = L === 0 ? 14 : 7;
if (L === 0) while (ha < da - fa) { ga.push([ha, ea * 0.84], [ha + fa * 0.5, ea]); ha += fa; } else ga.push([ha, ea]);
ga.push([da, ea * 0.9]); M.torno(I.grampo, ga, ia, { eixo: [1, 0, 0], c: [0, K, 0] });
M.torno(I.grampo, [[da, 7.2 * P], [da + 0.7 * P, 8.4 * P], [da + 6.2 * P, 8.4 * P], [da + 7 * P, 7.2 * P]], 6, { eixo: [1, 0, 0], c: [0, K, 0], fase: c / 6 });
}
function D(I, J) {
var K = e(), L = { haste: K.Bruta(), grampo: K.Bruta() }, M = I.d / 2, N = -I.yt * 1000, O = N - I.l * 1000, P = J === 0 ? 20 : J === 1 ? 10 : 6;
if (!(I.d > 8 && I.d < 30)) throw new Error("diâmetro da haste fora do esperado (" + I.d + " mm)"); if (!(I.l > 0.5)) throw new Error("comprimento da haste fora do esperado (" + I.l + " m)");
K.torno(L.haste, [[0, M - 1.2], [1.2, M], [I.l * 1000 - 28, M], [I.l * 1000 - 3, 1.8], [I.l * 1000, 0]], P, { eixo: [0, -1, 0], c: [0, N, 0] }); void O;
if (I.gr > 0.5 && J < 2) C(L, I.d, N - I.yg * 1000, J);
return [L, [["haste", "haste", "Haste de aço cobreada", "Haste cobreada"], ["grampo", "grampo", "Grampo olhal", "Bronze do conector"]]];
}
function E(I, J) {
var K = e(), L = h(), M = {}, N = Math.round(I.t), O = I.d * 500, P = -I.h * 1000, Q = J === 0 ? 48 : J === 1 ? 24 : 12, R; ["corpo", "tampa", "relevo"].forEach(function (ca) { M[ca] = K.Bruta(); M[ca].luz = true; });
if (!(I.d > 0.1 && I.h > 0.1)) throw new Error("cota da caixa de aterramento fora do esperado");
if (N === 0) {
var S = O * 0.86, T = 3, U = 26, V = [[O + T, -8], [O + 14, -8], [O + 14, -26], [O + 11.5, -26], [O + 11.5, -11.5], [O + T, -11.5]], W = J === 0 ? 5 : 2;
for (R = 0; R <= W; R++) { var X = c / 2 * R / W; V.push([S + T - U + U * Math.cos(X), P + U - U * Math.sin(X), 0.05]); }
V.push([60, P], [60, P + T]); for (R = W; R >= 0; R--) { X = c / 2 * R / W; V.push([S - U + (U - T) * Math.cos(X) + T * 0, P + U - (U - T) * Math.sin(X)]); } V.push([O, -11.5]);
L.torno(M.corpo, V, Q);
} else if (N === 1) L.torno(M.corpo, [[O + 4, -12], [O + 4, P], [O, P], [O, -12]], Q);
else L.torno(M.corpo, [[O + 30, -30], [O + 30, P + 4], [O + 27, P], [O + 3, P], [O, P + 4], [O, -30]], Q);
if (!(I.ab > 0.5)) {
if (N === 0) {
L.torno(M.tampa, [[O + 17, -2, 0.1], [O + 17.5, -4], [O + 17.5, -20], [O + 15, -20], [O + 15, -7.5], [0.5, -7.5], [0.5, 0], [O + 15.5, 0]], Q);
if (J === 0) [0.9, 0.62, 0.34].forEach(function (ca) { L.torno(M.tampa, [[O * ca, -1], [O * ca + 1, 1.6], [O * ca + 4, 1.6], [O * ca + 5, -1]], Q); });
} else if (N === 1) {
L.torno(M.corpo, [[O + 22, -1], [O + 22, -13], [O - 6, -13], [O - 6, -9], [O + 7, -9], [O + 7, 0], [O + 21, 0]], Q); L.torno(M.tampa, [[O + 5, -1], [O + 5, -8.5], [0.5, -8.5], [0.5, -0.5], [O + 4, -0.5]], Q);
if (J === 0) for (R = -5; R <= 5; R++) for (var Y = -5; Y <= 5; Y++) { var Z = R * O / 5.6, _ = Y * O / 5.6; if (Z * Z + _ * _ < (O - 12) * (O - 12) && !(Math.abs(Y) === 4 && !R)) { var $ = (R + Y) % 2 ? 1 : 0, aa = O / 13; k(M.relevo, Z - ($ ? aa : 3), Z + ($ ? aa : 3), -1.5, 1.4, _ - ($ ? 3 : aa), _ + ($ ? 3 : aa)); } }
} else {
L.torno(M.tampa, [[O + 30, -5], [O + 30, -30], [0.5, -30], [0.5, 0], [O + 25, 0]], Q);
if (J === 0) K.loft(M.relevo, [[-46, -8], [-46, 14], [-38, 22], [38, 22], [46, 14], [46, -8]].map(function (ca, da, ea) { var fa = ea[Math.max(0, da - 1)], ga = ea[Math.min(5, da + 1)], ha = ga[0] - fa[0], ia = ga[1] - fa[1], ja = Math.sqrt(ha * ha + ia * ia); return L.circulo(4, 8).map(function (ka) { return [ca[0] - ka[1] * ia / ja, ca[1] + ka[1] * ha / ja, ka[0]]; }); }));
}
}
var ba = [["Polipropileno preto da caixa", "Polipropileno preto da caixa", "Polipropileno preto da caixa"], ["pvc", "ferro fundido", "ferro fundido"], ["Concreto da peça", "Concreto da peça", "aço preto oxidado"]][N];
return [M, [["corpo", "corpo", "Corpo da caixa", ba[0]], ["tampa", "tampa", "Tampa", ba[1]], ["relevo", "relevo", N === 2 ? "Alça da tampa" : "Relevo da tampa", ba[2]]]];
}
var F = { ele_caixa_enterrada: u, ele_caixa_piso_pvc: A, ele_haste: D, ele_caixa_aterramento: E };
var G = { ele_caixa_enterrada: 9000, ele_caixa_piso_pvc: 9000, ele_haste: 2000, ele_caixa_aterramento: 4200 };
var H = { VERSAO: 1, GERADORES: F, ORCAMENTO: G, saidaAdaptador: B, furoDe: t, DEGRAUS: v, LADOS: l };
a.EleFotoChao = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
