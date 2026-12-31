/*RA:25dec79c17f2a0282d970767b0a04e12:4437ac628ede1d8851c89776bd0028e3*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("InfPonteDados", "./infpontedados.js"); }
function d(A) { return Array.isArray(A) ? A : []; }
function e(A) { return typeof A === "number" && isFinite(A); }
function f(A, B) { if (A == null || A === "") return B; var C = Number(String(A).replace(",", ".")); return isFinite(C) ? C : B; }
var g = "NÃO VERIFICADO CONTRA A NORMA: a NBR 7188 e a NBR 7187 não estão na biblioteca da RA; trem-tipo, multidão e coeficientes são premissas (fonte secundária ou não conferida).";
function h(A, B) {
B = B || {}; var C = c().COEF, D = f(B.civLimite, C.civLimiteInf.valor), E = f(B.civConstante, C.civConstante.valor), F = f(B.civLimiteSup, C.civLimiteSup.valor);
A = f(A, NaN); if (!e(A) || A <= 0) return { valor: NaN, formula: "vão inválido", aviso: "vão inválido" };
if (A < D) return { valor: E, formula: "CIV = " + String(E).replace(".", ",") + " (L < " + D + " m)", aviso: "" };
var G = 1 + 1.06 * (20 / (A + 50));
return { valor: G, formula: "CIV = 1 + 1,06 · 20/(L + 50)", aviso: A > F ? "vão acima de " + F + " m: a norma pede estudo específico do impacto" : "" };
}
function i(A, B) {
B = B || {}; var C = f(B.cnfMin, c().COEF.cnfMin.valor); A = Math.max(0, Math.round(f(A, 2)));
if (A <= 2) return { valor: 1, formula: "CNF = 1,00 (n ≤ 2)", n: A };
return { valor: Math.max(C, 1 - 0.05 * (A - 2)), formula: "CNF = 1 − 0,05·(n − 2) ≥ " + String(C).replace(".", ","), n: A };
}
function j(A, B, C) {
C = C || {}; if (C.cia === false || C.aplicarCIA === false) return 1;
var D = c().COEF, E = f(C.ciaDist, D.ciaDist.valor), F = f(C.ciaValor, C.estrutura === "aco" ? D.ciaAco.valor : D.ciaConcreto.valor);
return (A <= E + 1e-9 || B - A <= E + 1e-9) ? F : 1;
}
function k(A, B) {
var C = A.length, D = [], E, F = 0, G = 0;
for (E = 0; E < C; E++) { D.push(B && e(B[E]) && B[E] > 0 ? B[E] : 1); F += D[E]; G += D[E] * A[E]; }
var H = G / F, I = 0; for (E = 0; E < C; E++) I += D[E] * (A[E] - H) * (A[E] - H);
return { n: C, xs: A, I: D, SI: F, xc: H, S2: I };
}
function l(A, B) {
var C = A.xs[B] - A.xc, D = A.S2 > 0 ? A.I[B] * C / A.S2 : 0, E = A.I[B] / A.SI - D * A.xc;
return { a: E, b: D };
}
function m(A, B, C) { var D = k(A, C); return A.map(function (E, F) { var G = l(D, F); return G.a + G.b * B; }); }
function n(A, B, C) {
if (C <= B) return 0;
var D = A.a + A.b * B, E = A.a + A.b * C;
if (D >= 0 && E >= 0) return (D + E) / 2 * (C - B);
if (D <= 0 && E <= 0) return 0;
var F = B + (C - B) * D / (D - E);
return D > 0 ? D / 2 * (F - B) : E / 2 * (C - F);
}
function o(A, B, C, D) { return [Math.max(A, C), Math.min(B, D)]; }
function p(A) {
var B = c(), C = B.VEICULO, D = B.MULTIDAO; A = A || {};
return { P: f(A.P, C.cargaRoda.valor), entreRodas: f(A.entreRodas, C.entreRodas.valor), entreEixos: f(A.entreEixos, C.entreEixos.valor), nEixos: Math.max(1, Math.round(f(A.nEixos, C.eixos.valor))),
faixaLarg: f(A.faixaLarg, C.faixaLarg.valor), faixaComp: f(A.faixaComp, C.faixaComp.valor), pPista: f(A.pPista, D.pista.valor), pPasseio: f(A.pPasseio, D.passeio.valor) };
}
function q(A, B, C, D) {
var E = p(C), F = D || k(A.xs, A.I), G = l(F, B), H = A.pista, I = d(A.passeios), J = E.entreRodas / 2, K = E.faixaLarg / 2, L;
function M(ba) { return G.a + G.b * ba; }
var N = E.pPista * n(G, H[0], H[1]), O = 0; I.forEach(function (ba) { O += E.pPasseio * n(G, ba[0], ba[1]); });
var P = H[0] + K, Q = H[1] - K;
if (Q < P) { P = Q = (H[0] + H[1]) / 2; }
function R(ba) { var ca = o(ba - K, ba + K, H[0], H[1]); return E.pPista * n(G, ca[0], ca[1]); }
function S(ba) { return E.P * (M(ba - J) + M(ba + J)); }
function T(ba) { return S(ba) * E.nEixos - R(ba) * E.faixaComp; }
var U = P, V = -Infinity, W = 0.02, X;
for (X = P; X <= Q + 1e-9; X += W) { var Y = T(X); if (Y > V + 1e-12) { V = Y; U = X; } }
var Z = T(Q); if (Z > V + 1e-12) { V = Z; U = Q; }
var _ = S(U), $ = -(E.nEixos - 1) / 2 * E.entreEixos, aa = []; for (L = 0; L < E.nEixos; L++) aa.push($ + L * E.entreEixos);
return { i: B, xv: U, eta: G, etaRodas: [M(U - J), M(U + J)], Q: _, eixos: aa, qPas: O, q2: N + O, q1: N + O - R(U), faixaComp: E.faixaComp, J: V, P: E.P,
etaPista: [M(H[0]), M(H[1])], prm: E };
}
function r(A, B) { var C = k(A.xs, A.I); return A.xs.map(function (D, E) { return q(A, E, B, C); }); }
function s(A, B, C) { if (C < 0 || C > A) return 0; return C <= B ? C * (A - B) / A : B * (A - C) / A; }
function t(A, B, C) { if (C < 0 || C > A) return 0; return C < B ? -C / A : (A - C) / A; }
function u(A, B, C, D, E, F) {
var G = E === "M" ? s : t, H = 0, I, J = C.faixaComp / 2;
for (I = 0; I < C.eixos.length; I++) H += C.Q * G(A, B, D + C.eixos[I]);
var K = [0, A, B, D - J, D + J].filter(function (U) { return U >= -1e-12 && U <= A + 1e-12; }).sort(function (U, V) { return U - V; }), L;
for (L = 0; L + 1 < K.length; L++) {
var M = K[L], N = K[L + 1], O = N - M; if (O < 1e-12) continue;
var P = (M + N) / 2, Q = (P > D - J && P < D + J) ? C.q1 : C.q2, R, S;
if (E === "V") { R = P < B ? -M / A : (A - M) / A; S = P < B ? -N / A : (A - N) / A; } else { R = G(A, B, M); S = G(A, B, N); }
var T = (R + S) / 2 * O; if (F * T > 0) H += Q * T;
}
return H;
}
function v(A, B, C, D, E) {
var F = C.faixaComp / 2, G = [-F - 1, A + F + 1], H;
function I(U) { if (U >= -F - 1 && U <= A + F + 1) G.push(U); }
for (H = 0; H < C.eixos.length; H++) { I(B - C.eixos[H]); I(-C.eixos[H]); I(A - C.eixos[H]); }
[B, 0, A].forEach(function (U) { I(U - F); I(U + F); });
G.sort(function (U, V) { return U - V; });
var J = null, K;
function L(U) { var V = E * u(A, B, C, U, D, E); if (!J || V > J.f + 1e-12) J = { f: V, c: U }; }
for (K = 0; K < G.length; K++) L(G[K]);
for (K = 0; K + 1 < G.length; K++) {
var M = G[K], N = G[K + 1]; if (N - M < 1e-9) continue;
var O = E * u(A, B, C, M, D, E), P = E * u(A, B, C, (M + N) / 2, D, E), Q = E * u(A, B, C, N, D, E), R = 2 * (O + Q - 2 * P), S = Q - O - R;
if (R < -1e-12) { var T = -S / (2 * R); if (T > 0 && T < 1) L(M + T * (N - M)); }
}
return { valor: E * J.f, c: J.c };
}
function w(A, B, C, D) {
D = D || {}; var E = c(), F = Math.max(2, Math.min(200, Math.round(f(D.n, 20)))), G = f(D.gammaQ, E.COMB.gammaQ.valor), H = f(D.psi1, E.COMB.psi1.valor), I = f(D.psi2, E.COMB.psi2.valor);
var J = f(D.civ, 1), K = f(D.cnf, 1), L = { L: A, x: [], Mg: [], Vg: [], MgELU: [], VgELU: [], Mq: [], VqMax: [], VqMin: [], cia: [], Mqk: [], VqkMax: [], VqkMin: [], MsdELU: [], VsdELU: [], VsdNeg: [], MfreqELS: [], MqpELS: [], MraraELS: [], posM: [], posVmax: [], posVmin: [] };
var M, N = d(C), O = Math.max(0, f(D.ponta, 0)), P = 0, Q = 0;
N.forEach(function (ia) { P += ia.g; Q += (ia.gamma || 1) * ia.g; });
var R = D.majorarPasseio === false && B.qPas > 0, S = B;
if (R) { S = {}; Object.keys(B).forEach(function (ia) { S[ia] = B[ia]; }); S.q1 = B.q1 - B.qPas; S.q2 = B.q2 - B.qPas; }
for (M = 0; M <= F; M++) {
var T = A * M / F, U = 0, V = 0, W = 0, X = 0;
N.forEach(function (ia) { var ja = ia.g * T * (A - T) / 2, ka = ia.g * (A / 2 - T); U += ja; V += ka; W += (ia.gamma || 1) * ja; X += (ia.gamma || 1) * ka; });
var Y = v(A, T, S, "M", 1), Z = v(A, T, S, "V", 1), _ = v(A, T, S, "V", -1), $ = j(T, A, D.cia || {}), aa = J * K * $, ba = 0, ca = 0, da = 0;
if (R) { ba = B.qPas * T * (A - T) / 2; ca = B.qPas * (A - T) * (A - T) / (2 * A); da = -B.qPas * T * T / (2 * A); }
var ea = Y.valor * aa + ba, fa = Z.valor * aa + ca, ga = _.valor * aa + da;
Y = { valor: Y.valor + ba, c: Y.c }; Z = { valor: Z.valor + ca, c: Z.c }; _ = { valor: _.valor + da, c: _.c };
L.x.push(T); L.Mg.push(U); L.Vg.push(V); L.MgELU.push(W); L.VgELU.push(X); L.Mq.push(Y.valor); L.VqMax.push(Z.valor); L.VqMin.push(_.valor); L.cia.push($);
L.Mqk.push(ea); L.VqkMax.push(fa); L.VqkMin.push(ga); L.posM.push(Y.c); L.posVmax.push(Z.c); L.posVmin.push(_.c);
L.MsdELU.push(W + G * ea); L.VsdELU.push((V >= 0 ? X : V) + G * fa); L.VsdNeg.push((V <= 0 ? X : V) + G * ga);
L.MfreqELS.push(U + H * ea); L.MqpELS.push(U + I * ea); L.MraraELS.push(U + ea);
}
function ha(ia) { var ja = -Infinity; ia.forEach(function (ka) { if (ka > ja) ja = ka; }); return ja; }
L.resumo = { MsdMax: ha(L.MsdELU), VsdMax: Math.max(ha(L.VsdELU), -Math.min.apply(null, L.VsdNeg)), MgMax: ha(L.Mg), MqkMax: ha(L.Mqk), VqkMax: ha(L.VqkMax), Rg: L.Vg[0] + P * O, RqCar: L.VqMax[0], Rqk: L.VqkMax[0],
Rsd: L.VsdELU[0] + Q * O, ponta: O, MfreqMax: ha(L.MfreqELS), MqpMax: ha(L.MqpELS), MraraMax: ha(L.MraraELS), civ: J, cnf: K, gammaQ: G, psi1: H, psi2: I };
return L;
}
function x(A, B, C, D) {
var E = 80, F, G = [], H = D === "M" ? s : t;
for (F = 0; F <= E; F++) { var I = A * F / E; if (D === "V" && Math.abs(I - B) < 1e-9) { G.push([I, H(A, B, I - 1e-9)]); G.push([I, H(A, B, I + 1e-9)]); } else G.push([I, H(A, B, I)]); }
var J = v(A, B, C, D, 1);
return { pontos: G, c: J.c, valor: J.valor, eixos: C.eixos.map(function (K) { return J.c + K; }) };
}
function y(A, B, C, D) {
return { pontos: [[C, B.eta.a + B.eta.b * C], [D, B.eta.a + B.eta.b * D]], xv: B.xv, rodas: [B.xv - B.prm.entreRodas / 2, B.xv + B.prm.entreRodas / 2], etaRodas: B.etaRodas, Q: B.Q };
}
var z = { VERSAO: 1, AVISO_NORMA: g, civ: h, cnf: i, ciaEm: j, courbonModelo: k, coefCourbon: l, courbon: m, intPos: n, parametros: p,
tremTipoLongarina: q, tremTipoTodas: r, liM: s, liV: t, efeito: u, extremo: v, envoltoria: w, graficoLI: x, graficoTransversal: y };
a.InfPonteCarga = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
