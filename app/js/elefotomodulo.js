/*RA:968bc3197445b7261bbd264ed13c3025:58bbdd72cc3ad1d8a96c997bda36ea34*/
(function (a) {
"use strict";
var b = Math.PI;
function c(P, Q) { if (a[P]) return a[P]; if (typeof require === "function") { try { return require(Q); } catch (R) { return null; } } return null; }
function d() { return c("HidPecaFoto", "./hidpecafoto.js"); }
function e() { return c("EleFoto", "./elefoto.js"); }
function f() { return c("EleFotoDin", "./elefotodin.js"); }
var g = 9.6;
var h = [40.5, 19, 35, 30, 40.5];
var i = 11.72;
var j = 5.8, k = -1.1, l = 2.8, m = 8.4;
var n = 10.4, o = 9.2, p = 17.6;
function q(P, Q) { return [P, -Q]; }
function r(P, Q) { return function (R) { return [R[0] + P, R[1] + Q]; }; }
function s(P, Q, R, S, T, U, V) {
var W = d().chapa; W.caixinha(P, W.virado(e().ret(S, T).map(function (X) { return q(X[0] + Q, X[1] + R); })), U, V);
}
function t(P, Q) { return d().chapa.circulo(P, Q); }
function u(P, Q, R) {
var S = [], T = P / 2, U = Q / 2 - T, V, W;
for (V = 0; V <= R; V++) { W = b * V / R; S.push([T * Math.cos(W), U + T * Math.sin(W)]); }
for (V = 0; V <= R; V++) { W = b + b * V / R; S.push([T * Math.cos(W), -U + T * Math.sin(W)]); }
return S;
}
function v(P, Q, R, S, T) {
var U = d(); U.abrir(P); var V = R.map(function (Y) { return q(Y[0], Y[1]); });
var W = Q.anel(V, T), X = Q.anel(V, S); Q.faixa(W, X); Q.regiao(W, [], true); Q.regiao(X, [], false); U.fechar(P);
}
function w(P, Q, R) {
var S = d(), T = Q.length, U = Q.map(function (V, W) {
var X = Q[Math.max(0, W - 1)], Y = Q[Math.min(T - 1, W + 1)], Z = [Y[0] - X[0], Y[1] - X[1], Y[2] - X[2]], _ = Math.sqrt(Z[0] * Z[0] + Z[1] * Z[1] + Z[2] * Z[2]) || 1;
Z = [Z[0] / _, Z[1] / _, Z[2] / _];
var $ = Math.abs(Z[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], aa = $[0] * Z[0] + $[1] * Z[1] + $[2] * Z[2];
var ba = [$[0] - Z[0] * aa, $[1] - Z[1] * aa, $[2] - Z[2] * aa], ca = Math.sqrt(ba[0] * ba[0] + ba[1] * ba[1] + ba[2] * ba[2]); ba = [ba[0] / ca, ba[1] / ca, ba[2] / ca];
var da = [Z[1] * ba[2] - Z[2] * ba[1], Z[2] * ba[0] - Z[0] * ba[2], Z[0] * ba[1] - Z[1] * ba[0]], ea = [], fa, ga;
for (fa = 0; fa < 6; fa++) { ga = 2 * b * fa / 6; ea.push([V[0] + (ba[0] * Math.cos(ga) + da[0] * Math.sin(ga)) * R, V[1] + (ba[1] * Math.cos(ga) + da[1] * Math.sin(ga)) * R, V[2] + (ba[2] * Math.cos(ga) + da[2] * Math.sin(ga)) * R]); }
return ea;
});
S.loft(P, U);
}
function x(P, Q, R, S) {
var T = e(), U = d(), V = U.chapa, W = P.modulo, X = V.Obra(W), Y = T.MODULO, Z = Q === 0 ? 3 : 1;
function _(ea, fa) { return X.anel((Q === 2 ? T.ret(Y.u - 2 * ea, Y.v - 2 * ea) : T.poli(T.ret(Y.u - 2 * ea, Y.v - 2 * ea), 0, Math.max(0.3, 1.4 - ea), Z)).map(function (ga) { return q(ga[0], ga[1]); }), fa); }
function $(ea, fa) { return X.anel(ea.map(function (ga) { return q(ga[0], ga[1]); }), fa); }
U.abrir(W);
var aa = Q === 0 ? [_(0.9, g), _(0.3, g - 0.35), _(0, g - 1.2), _(0, -2)] : Q === 1 ? [_(0.5, g), _(0, g - 1), _(0, -2)] : [_(0, g), _(0, 0.2)];
var ba = [], ca = [];
if (Q < 2) R.forEach(function (ea) {
var fa = $(ea.p, g), ga; ba.push(fa);
if (ea.passa) { ga = $(ea.p, -2); X.faixa(fa, ga, true); ca.push(ga); return; }
ga = $(ea.p, g - ea.fundo); X.faixa(fa, ga, true);
if (!ea.dentro) { X.regiao(ga, [], true); return; }
var ha = $(ea.dentro.p, g - ea.fundo), ia = $(ea.dentro.p, g - ea.dentro.fundo); X.regiao(ga, [ha], true); X.faixa(ha, ia, true); X.regiao(ia, [], true);
});
X.regiao(aa[0], ba, true); var da = X.volta(aa); X.regiao(da, ca, false); U.fechar(W);
if (Q === 2) R.forEach(function (ea) { var fa = V.Obra(P.escuro); v(P.escuro, fa, ea.p, g, g + 0.05); });
if (S) s(W, 0, 0, 44.4, 23.6, -1.9, -0.05);
else [-1, 1].forEach(function (ea) { [[-9.2, 3.6], [0, 7.5], [9.2, 3.6]].forEach(function (fa) { s(W, ea * 21.5, fa[0], 1.4, fa[1], -1.9, -0.3); }); });
}
function y(P, Q) { if (Q > 0) return; [-1, 1].forEach(function (R) { [-9.2, 9.2].forEach(function (S) { s(P.modulo, R * 19.1, S, 3.6, 3.5, -9.4, -1.9); }); }); }
function z(P, Q) {
var R = e(), S = d(), T = S.chapa;
var U = [], V, W; for (V = 0; V <= 16; V++) { W = b / 2 - b * V / 16; U.push([-13.2 + 9.4 * Math.cos(W), 4.75 * Math.sin(W)]); }
if (Q < 2) {
var X = T.Obra(P.relevo), Y = function (_) { return g + 2.3 * _ / (R.MODULO.u / 2); };
[U, t(1.4, Q === 0 ? 14 : 8).map(r(-15.6, 0))].forEach(function (_) {
var $ = 0, aa = 0; _.forEach(function (fa) { $ += fa[0] / _.length; aa += fa[1] / _.length; });
function ba(fa, ga) { return X.anel(_.map(function (ha) { var ia = ha[0] - $, ja = ha[1] - aa, ka = Math.sqrt(ia * ia + ja * ja) || 1, la = Math.max(0, ka - fa) / ka; return q($ + ia * la, aa + ja * la); }), function (ha) { return Y(ha) + ga; }, ga < 0.5 ? -0.08 : -0.02); }
S.abrir(P.relevo);
var ca = ba(0, -0.2), da = ba(0, 0.05), ea = ba(0.55, 0.75);
X.faixa(ea, da); X.faixa(da, ca); X.regiao(ea, [], true); X.regiao(ca, [], false); S.fechar(P.relevo);
});
}
var Z = i - h[0];
s(P.corpo, 0, 0, 39, 21, -18.9, -1.9);
if (Q === 2) return;
[-1, 9].forEach(function (_) {
s(P.corpo, _, 0, 7.6, 15, Z + 0.6, -18.9);
s(P.latao, _, 0, 5.4, 5.4, Z + 0.25, Z + 0.6);
if (Q === 0) { S.torno(P.metal, [[Z, 2], [Z + 0.25, 2.3]], 12, { eixo: [0, 1, 0], c: [_, 0, 0] }); s(P.escuro, _, 0, 3, 0.6, Z - 0.02, Z + 0.02); s(P.escuro, _, 0, 0.6, 3, Z - 0.02, Z + 0.02); }
});
}
function A(P, Q, R) { x(P, Q, [{ p: t(4.75, Q === 0 ? 28 : 16), passa: true }], R); y(P, Q); }
function B(P, Q, R) {
var S = d(), T = Q === 0 ? 24 : 12, U = o / 2, V = n / Math.sqrt(3), W, X;
x(P, Q, [], R); y(P, Q);
var Y = []; for (W = 0; W < 6; W++) Y.push([V * Math.cos(b * (13 + 60 * W) / 180), V * Math.sin(b * (13 + 60 * W) / 180)]);
v(P.metal, S.chapa.Obra(P.metal), Y, g - 0.1, 11.9);
var Z = [[3.1, 11.8], [U, 11.8]];
if (Q === 0) for (W = 0, X = 12.2; W < 6; W++, X += 0.75) Z.push([U, X], [U - 0.4, X + 0.37]);
Z.push([U, 16.8], [U - 0.6, p], [3.1, p]);
S.chapa.torno(P.metal, Z, T);
S.torno(P.isolante, [[11.7, 3.08], [17.2, 3.08]], T, { eixo: [0, 1, 0], c: [0, 0, 0] });
S.torno(P.escuro, [[17.18, 0.65], [17.23, 0.65]], 8, { eixo: [0, 1, 0], c: [0, 0, 0] });
var _ = p - h[2];
S.torno(P.metal, [[-4.2, V - 0.8], [-1.9, V - 0.8]], 6, { eixo: [0, 1, 0], c: [0, 0, 0] });
S.torno(P.metal, [[_, 2.8], [_ + 0.6, 3.5], [-4.1, 3.5]], T, { eixo: [0, 1, 0], c: [0, 0, 0] });
}
function C(P, Q, R) {
var S = d(), T;
var U = [[-9.3, -7], [2.2, -7], [2.2, 7], [-9.3, 7]];
var V = [[-5.3, -6.3], [1.9, -6.3], [1.9, 6.1], [-5.3, 6.1], [-5.3, 3.1], [-8.5, 3.1], [-8.5, -3.6], [-5.3, -3.6]];
var W = [[6.5, -3.5], [8.7, -3.5], [8.7, 3.5], [6.5, 3.5]];
x(P, Q, [{ p: U, fundo: 0.8, dentro: { p: V, fundo: 7 } }, { p: W, fundo: 0.8 }], R);
if (Q < 2) {
s(P.etiqueta, 7.6, 0, 2, 6.8, g - 0.79, g - 0.7);
s(P.escuro, -7, -0.25, 2.2, 5, g - 6.99, g - 6.4);
s(P.escuro, -0.1, -0.1, 3.8, 12, g - 6.99, g - 6.9);
for (T = 0; T < 8; T++) s(P.latao, 0.2, 3.8 - T * 0.97, 3.2, 0.55, g - 6.89, g - 2.2 - (Q === 0 ? T % 2 * 0.15 : 0));
}
s(P.corpo, -3.5, 0, 16, 19, g - h[3], -1.9);
if (Q === 0) [-1, 1].forEach(function (X) { [-6, -1].forEach(function (Y) { s(P.escuro, Y, X * 9.5, 1.2, 0.5, g - h[3] + 1, g - h[3] + 9); }); });
}
function D(P, Q, R) {
var S = d(), T = S.chapa, U = Q === 0 ? 8 : 4;
var V = [-j, j].map(function (X) { return { p: u(l + 0.4, m + 0.4, U).map(r(X, k)), fundo: 6 }; });
x(P, Q, V, R);
if (Q < 2) [-j, j].forEach(function (X) {
var Y = T.Obra(P.metal);
function Z(ca, da, ea) { return Y.anel(u(ca, da, U).map(r(X, k)).map(function (fa) { return q(fa[0], fa[1]); }), ea); }
S.abrir(P.metal);
var _ = Z(l + 0.38, m + 0.38, g - 0.1), $ = Z(l + 0.38, m + 0.38, g - 5.9), aa = Z(l - 0.4, m - 0.4, g - 0.1), ba = Z(l - 0.4, m - 0.4, g - 5.9);
Y.faixa(_, $); Y.faixa(aa, ba, true); Y.regiao(_, [aa], true); Y.regiao($, [ba], false); S.fechar(P.metal);
s(P.escuro, X, k, 1.6, 6.6, g - 5.99, g - 5.6);
s(P.isolante, X, k, 0.7, 6, g - 5.6, g - 0.7);
});
var W = g - h[4];
s(P.corpo, 0, 0, 39, 21, W, -1.9);
if (Q === 2) return;
if (Q === 0) [-1, 1].forEach(function (X) { [-12, -8, 8, 12].forEach(function (Y) { s(P.escuro, Y, X * 10.5, 1.2, 0.3, W + 3, W + 14); }); });
[[-4, "fio_a"], [4, "fio_m"]].forEach(function (X) { w(P[X[1]], [[X[0], W + 6, 10.3], [X[0], W + 5.6, 13], [X[0] * 1.3, W + 3, 15.5], [X[0] * 1.6, W - 1, 17]], 1.1); });
}
var E = ["modulo", "relevo", "corpo", "latao", "escuro", "metal", "isolante", "etiqueta", "fio_a", "fio_m", "suporte", "parafuso"];
function F(P) {
return [["placa", "placa", "Espelho (placa)", "@"], ["modulo", "modulo", "Módulo", "@"], ["relevo", "relevo", "Sino em relevo", "@"],
["corpo", "corpo", "Corpo do módulo, atrás da placa", P === 0 ? "plástico grafite do módulo" : "plástico branco"], ["latao", "contato", "Contatos de latão", "latão borne"],
["escuro", "fundo", "Vãos e fundos", "borracha preta"], ["metal", "metal", P === 2 ? "Conector F" : P === 4 ? "Capas das portas" : "Parafusos dos bornes", P === 0 ? "aço galvanizado estampado" : "metal cromado"],
["isolante", "isolante", "Isolante", "plástico branco"], ["etiqueta", "etiqueta", "Janela da etiqueta", "etiqueta do rj45"], ["fio_a", "fio_azul", "Rabicho azul", "isolação azul"], ["fio_m", "fio_marrom", "Rabicho marrom", "isolação marrom"],
["suporte", "sup", "Suporte", "plástico branco"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"]];
}
var G = [z, A, B, C, D];
function H(P, Q) {
var R = e(), S = d(), T = Math.round(P.k), U = {}, V = P.pl * 1000, W = P.pa * 1000;
if (!(T >= 0 && T <= 4)) throw new Error("módulo desconhecido (" + P.k + ")");
if (Math.round(P.placa) === 1 && !(V >= 60 && V <= 200 && W >= 90 && W <= 200)) throw new Error("medida da placa fora do esperado (" + V + " × " + W + " mm)");
E.forEach(function (_) { U[_] = S.Bruta(); U[_].luz = true; });
G[T](U, Q, Math.round(P.placa) === 1);
var X = null;
if (T === 0) X = R.conjunto({ n: 1, tipo: "tecla", furo: 0, esquema: 0, pl: V, pa: W, cl: 50.8, ca: 101.6, prof: 45, nivel: Q, semPlaca: true }).modulo;
if (Math.round(P.placa) === 1) {
var Y = R.arranjo(1), Z = { L: W, W: V, deitada: false, quadrada: false, janelas: Y.janelas, nivel: Q };
U.placa = R.placa(Z); if (Q < 2) R.suporte(Z, U);
}
Object.keys(U).forEach(function (_) { R.naParede(U[_], 0); });
if (X) U.modulo = X;
return [U, F(T)];
}
var I = 15, J = 10.8, K = 17.8;
function L(P, Q, R, S, T) {
var U = d(), V = [[0, 1, 0]], W, X;
function Y(ca, da) { var ea = ca * b / 180, fa = da * b / 180; return [Math.cos(fa) * Math.cos(ea), Math.sin(fa), Math.cos(fa) * Math.sin(ea)]; }
for (W = 0; W < 6; W++) V.push(Y(W * 60, 56));
for (W = 0; W < 12; W++) V.push(Y(W * 30 + 15, 27));
for (W = 0; W < 12; W++) V.push(Y(W * 30, 0));
function Z(ca, da) { return ca[0] * da[0] + ca[1] * da[1] + ca[2] * da[2]; }
function _(ca, da, ea) {
var fa = [], ga, ha, ia, ja, ka;
for (ga = 0; ga < ca.length; ga++) {
ia = ca[ga]; ja = ca[(ga + 1) % ca.length]; var la = Z(ia, da) - ea, ma = Z(ja, da) - ea;
if (la <= 1e-9) fa.push(ia);
if ((la < -1e-9 && ma > 1e-9) || (la > 1e-9 && ma < -1e-9)) { ka = la / (la - ma); ha = [ia[0] + (ja[0] - ia[0]) * ka, ia[1] + (ja[1] - ia[1]) * ka, ia[2] + (ja[2] - ia[2]) * ka]; fa.push(ha); }
}
return fa;
}
function $(ca, da) { P.v.push([ca[0] * Q, R + ca[1] * S, ca[2] * Q + T, da]); return P.v.length - 1; }
var aa = [];
U.abrir(P);
V.forEach(function (ca) {
var da = Math.abs(ca[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], ea = Z(da, ca), fa = [da[0] - ca[0] * ea, da[1] - ca[1] * ea, da[2] - ca[2] * ea], ga = Math.sqrt(Z(fa, fa)); fa = [fa[0] / ga, fa[1] / ga, fa[2] / ga];
var ha = [ca[1] * fa[2] - ca[2] * fa[1], ca[2] * fa[0] - ca[0] * fa[2], ca[0] * fa[1] - ca[1] * fa[0]];
var ia = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (oa) { return [ca[0] + 2 * (oa[0] * fa[0] + oa[1] * ha[0]), ca[1] + 2 * (oa[0] * fa[1] + oa[1] * ha[1]), ca[2] + 2 * (oa[0] * fa[2] + oa[1] * ha[2])]; });
V.forEach(function (oa) { if (oa !== ca && ia.length) ia = _(ia, oa, 1); });
if (ia.length) ia = _(ia, [0, -1, 0], 0);
if (ia.length < 3) return;
var ja = [0, 0, 0]; ia.forEach(function (oa) { for (X = 0; X < 3; X++) ja[X] += oa[X] / ia.length; });
var ka = $(ja, -0.04), la = [], ma = [];
ia.forEach(function (oa) {
var pa = oa[1] < 1e-7, qa = pa ? 1 : 0.94;
la.push($([ja[0] + (oa[0] - ja[0]) * 0.82, ja[1] + (oa[1] - ja[1]) * 0.82, ja[2] + (oa[2] - ja[2]) * 0.82], -0.04));
ma.push($([oa[0] * qa, pa ? 0 : oa[1] * qa, oa[2] * qa], -0.1));
});
for (W = 0; W < ia.length; W++) {
var na = (W + 1) % ia.length;
P.f.push([ka, la[W], la[na]], [la[W], ma[W], ma[na]], [la[W], ma[na], la[na]]);
if (ia[W][1] < 1e-7 && ia[na][1] < 1e-7) aa.push([ia[W], ia[na]]);
}
});
var ba = $([0, -0.08, 0], 0);
aa.forEach(function (ca) {
var da = $([ca[0][0], 0, ca[0][2]], -0.1), ea = $([ca[1][0], 0, ca[1][2]], -0.1), fa = $([ca[0][0], -0.08, ca[0][2]], 0), ga = $([ca[1][0], -0.08, ca[1][2]], 0);
P.f.push([ea, da, fa], [ea, fa, ga], [ga, fa, ba]);
});
U.fechar(P);
}
var M = -I;
function N(P, Q) {
var R = e(), S = d(), T = S.chapa, U = P.pl * 1000, V = P.pa * 1000, W = {}, X, Y;
if (!(U >= 70 && U <= 160 && V >= 100 && V <= 200)) throw new Error("medida da placa fora do esperado (" + U + " × " + V + " mm)");
["suporte", "corpo", "lente", "marca", "fio_a", "fio_v", "fio_m", "escuro"].forEach(function (aa) { W[aa] = S.Bruta(); W[aa].luz = true; });
W.placa = R.placa({ L: V, W: U, deitada: false, quadrada: false, janelas: [], nivel: Q });
var Z = [[8.6, J], [10.3, J], [10.6, 10]], _ = Q === 1 ? 5 : 3;
if (Q === 0) Z.push([10.6, 0]);
else for (X = 1; X <= _; X++) { Y = b / 2 * X / _; Z.push([10.4 + (K - 10.4) * Math.sin(Y), X === _ ? 0 : 10 * Math.cos(Y)]); }
S.torno(W.lente, Z, Q === 0 ? 32 : Q === 1 ? 16 : 10, { eixo: [0, 1, 0], c: [0, 0, M] });
if (Q === 0) L(W.lente, 9.8, 10.4, K - 10.4, M);
s(W.suporte, 0, 0, 44.5, 97, -2, -0.05);
var $ = -23.2;
s(W.corpo, 0, -4.4, 43, 70, $, -2);
if (Q < 2) {
s(W.escuro, 9, -28, 6, 6, $ - 0.05, $ + 0.02);
[["fio_a", 0], ["fio_v", 1], ["fio_m", 2]].forEach(function (aa) { var ba = 7 + aa[1] * 2; w(W[aa[0]], [[ba, $ + 0.5, 28], [ba, $ - 3, 30], [ba + 1, $ - 4, 37], [ba + 3 + aa[1], $ - 3, 45]], 1.1); });
}
if (Q === 0) f().texto(W.marca, "TRAMONTINA", 26.9, -46.8, 1.65, function (aa, ba) { return [aa, R.alturaPlaca(-ba, V) + 0.05, -ba]; }, { alinha: "direita", peso: 0.22, luz: -0.2 });
Object.keys(W).forEach(function (aa) { R.naParede(W[aa], 0); });
return [W, [["placa", "placa", "Placa do sensor", "@"], ["lente", "lente", "Lente", "lente leitosa do sensor"], ["marca", "marca", "Marca impressa", "plástico cinza da marca", "plana"], ["suporte", "sup", "Suporte", "plástico branco"], ["corpo", "corpo", "Corpo de embutir", "plástico branco"], ["escuro", "fundo", "Saída dos fios", "borracha preta"],
["fio_a", "fio_azul", "Fio azul", "isolação azul"], ["fio_v", "fio_vermelho", "Fio vermelho", "isolação vermelha"], ["fio_m", "fio_marrom", "Fio marrom", "isolação marrom"]]];
}
var O = { VERSAO: 1, GERADORES: { ele_modulo: H, ele_sensor_parede: N }, ORCAMENTO: { ele_modulo: 9000, ele_sensor_parede: 9000 },
SOMBRA: { ele_modulo: 0.3, ele_sensor_parede: 0.25 }, TOM_A_PARTE: true, PROF: h, ZF: g };
a.EleFotoModulo = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
