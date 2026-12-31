/*RA:89634c361b899e12b33489f248be6562:67c9c0a562d311b7b102dc22e13c425a*/
(function (a) {
"use strict";
var b = 0.376, c = 9.80665;
function d(D) { return typeof D === "number" && isFinite(D); }
function e(D, E) { if (D == null || D === "") return E; var F = Number(D); return isFinite(F) ? F : E; }
function f(D) { return Array.isArray(D) ? D : []; }
function g() { return a.InfDren || (typeof require === "function" ? require("./infdren.js") : null); }
function h() { return a.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
function i(D) { return e(D.W, 0) > 0 ? D.Sx + e(D.a, 0) / D.W : D.Sx; }
function j(D, E, F, G) { return b / D * Math.pow(E, 5 / 3) * Math.sqrt(F) * Math.pow(G, 8 / 3); }
function k(D) { return e(D.W, 0) > 0 && e(D.a, 0) > 1e-9; }
function l(D, E) {
if (!(E > 0)) return 0;
if (!k(D)) return j(D.n, D.Sx, D.SL, E);
var F = D.W, G = i(D);
if (E <= F) return j(D.n, G, D.SL, E);
var H = G / D.Sx, I = E / F - 1, J = b / D.n * Math.pow(D.Sx, 5 / 3) * Math.sqrt(D.SL);
return J * Math.pow(F, 8 / 3) * (Math.pow(I + H, 8 / 3) + (H - 1) * Math.pow(I, 8 / 3)) / H;
}
function m(D, E) {
var F = D.W, G = i(D) / D.Sx; if (!(E > F)) return 1;
var H = E / F - 1; return 1 / (1 + G / (Math.pow(1 + G / H, 8 / 3) - 1));
}
function n(D, E) {
if (!(E > 0)) return 0;
var F = 0, G = 1, H; while (l(D, G) < E && G < 1e4) G *= 2;
for (H = 0; H < 200; H++) { var I = (F + G) / 2; if (l(D, I) < E) F = I; else G = I; }
return (F + G) / 2;
}
function o(D, E) { return k(D) ? (E <= D.W ? i(D) * E : D.Sx * E + e(D.a, 0)) : D.Sx * E; }
function p(D, E) {
if (!(E > 0)) return 0;
if (!k(D)) return 0.5 * D.Sx * E * E;
var F = D.W, G = i(D); if (E <= F) return 0.5 * G * E * E;
var H = E - F, I = D.Sx * H, J = I + G * F; return 0.5 * H * I + F * (I + J) / 2;
}
function q(D, E) { var F = l(D, E), G = p(D, E); return { T: E, Q: F, y: o(D, E), A: G, V: G > 0 ? F / G : 0 }; }
function r(D, E, F) {
var G = E;
if (e(F, null) != null && F > 0) {
var H = 0, I = Math.max(G, 1) * 4, J; if (o(D, I) < F) return G;
for (J = 0; J < 100; J++) { var K = (H + I) / 2; if (o(D, K) < F) H = K; else I = K; }
G = Math.min(G, (H + I) / 2);
}
return G;
}
function s(D, E, F) {
if (k(D) && Math.abs(F - D.W) < 1e-6) return m(D, E);
return 1 - Math.pow(Math.max(0, 1 - F / E), 8 / 3);
}
function t(D) { return e(D.Vo, null); }
function u(D, E, F, G) {
var H = n(E, F), I = q(E, H), J = [], K = 0, L = {}, M = D.tipo || "guia";
if (!(F > 0)) return { E: 0, Ead: 0, fator: 1, Qi: 0, Qb: 0, T: 0, V: 0, y: 0, detalhe: {}, pend: [] };
if (M === "grelha" || M === "combinada") {
var N = e(D.Wg, e(E.W, 0.6)), O = e(D.L, NaN), P = t(D);
if (!(O > 0)) J.push("Informar o comprimento da grelha.");
if (P == null) J.push("Informar a velocidade de splash-over Vo da grelha (HEC-22 Figura 7.8, p. 93): sem Vo a eficiencia de grelha nao e calculada.");
if (!J.length) {
var Q = N >= H ? 1 : s(E, H, N), R = Math.min(1, 1 - 0.295 * (I.V - P)), S = 1 / (1 + 0.0828 * Math.pow(I.V, 1.8) / (E.Sx * Math.pow(O, 2.3)));
if (R < 0) R = 0; K = R * Q + S * (1 - Q); L = { Eo: Q, Rf: R, Rs: S, V: I.V, Vo: P, L: O, Wg: N };
}
} else {
var T = e(D.L, NaN); if (!(T > 0)) J.push("Informar o comprimento da abertura (guia).");
if (!J.length) {
var U = k(E) ? E.Sx + e(E.a, 0) / E.W * m(E, H) : E.Sx, V = 0.817 * Math.pow(F, 0.42) * Math.pow(E.SL, 0.3) * Math.pow(1 / (E.n * U), 0.6);
K = T >= V ? 1 : 1 - Math.pow(1 - T / V, 1.8); L = { LT: V, Se: U, L: T };
}
}
var W = e(D.reducao, null); if (W == null) { var X = h(); W = X ? X.reducaoBL(G === "baixo" ? "baixo" : "intermediario", M) : null; if (W == null) W = 1; }
var Y = Math.min(1, K * W);
return { E: K, fator: W, Ead: Y, Qi: Y * F, Qb: F - Y * F, T: H, V: I.V, y: I.y, detalhe: L, pend: J };
}
function v(D, E) {
if (!(E > 0)) return 0; var F = D.tipo || "guia";
if (F === "grelha" || F === "combinada") {
var G = e(D.L, 0), H = e(D.Wg, 0.6), I = e(D.abertura, 0.8), J = G + 2 * H, K = I * G * H;
var L = 0.37 * Math.sqrt(2 * c) * J * Math.pow(E, 1.5), M = 0.67 * K * Math.sqrt(2 * c * E); return Math.min(L, M);
}
var N = e(D.L, 0), O = e(D.h, 0.15), P = E / O, Q = 1.703 * N * Math.pow(E, 1.5), R = E - O / 2, S = R > 0 ? 3.101 * N * Math.pow(O, 1.5) * Math.sqrt(R / O) : 0;
if (P <= 1) return Q; if (P >= 2) return S; return Math.min(Q, S);
}
function w(D, E) {
if (!(E > 0)) return 0; var F = 0, G = 0.05, H; while (v(D, G) < E && G < 50) G *= 2;
for (H = 0; H < 200; H++) { var I = (F + G) / 2; if (v(D, I) < E) F = I; else G = I; }
return (F + G) / 2;
}
function x(D, E) {
if (k(D)) { var F = i(D) * D.W; return E <= F ? E / i(D) : D.W + (E - F) / D.Sx; }
return E / D.Sx;
}
function y(D, E, F, G) {
var H = o(E, G), I = 0.1, J = 40, K; var L = function (N) { var O = Object.assign({}, D, { L: N }); return v(O, H); };
if (L(J) < F) return null; for (K = 0; K < 100; K++) { var M = (I + J) / 2; if (L(M) < F) I = M; else J = M; }
return (I + J) / 2;
}
function z(D, E) {
var F; for (F = 0; F + 1 < D.length; F++) if (E <= D[F + 1].s + 1e-9) { var G = D[F + 1].s > D[F].s ? (E - D[F].s) / (D[F + 1].s - D[F].s) : 0; return { x: D[F].x + (D[F + 1].x - D[F].x) * G, z: D[F].z + (D[F + 1].z - D[F].z) * G, y: D[F].y + (D[F + 1].y - D[F].y) * G }; }
var H = D[D.length - 1]; return { x: H.x, z: H.z, y: H.y };
}
function A(D, E) {
var F = [], G, H = [];
for (G = 0; G + 1 < D.length; G++) {
var I = D[G + 1].s - D[G].s; if (!(I > 1e-9)) continue; var J = (D[G].y - D[G + 1].y) / I, K = J > 0 ? 1 : -1, L = Math.abs(J) < E;
F.push({ s0: D[G].s, s1: D[G + 1].s, SL: Math.max(Math.abs(J), E), dir: K, plana: L });
}
var M = [];
F.forEach(function (N) { var O = M[M.length - 1]; if (O && O.dir === N.dir) { O.segs.push(N); O.s1 = N.s1; } else M.push({ dir: N.dir, s0: N.s0, s1: N.s1, segs: [N] }); });
return M;
}
function B(D, E) {
E = E || {}; var F = [], G = [], H = [], I = [], J = g(), K = Math.max(0.1, e(E.passo, 0.5)), L = e(E.slMin, 0.0005), M = e(E.espMin, 1);
var N = e(E.Tadm, NaN), O = f(D.pts);
if (O.length < 2) return { ok: false, motivo: "Calha sem pontos.", avisos: F, pendencias: G };
if (!d(N) || !(N > 0)) G.push("Informar a largura de alagamento admissivel (m) para a sarjeta (norma municipal; a Tabela 5.1 do HEC-22 e so exemplo).");
G = G.concat(J.pendenciasChuva(E.idf, E.Tr));
["n", "Sx"].forEach(function (ca) { if (!(e(D[ca], 0) > 0)) G.push("Calha " + D.id + ": informar " + (ca === "n" ? "o Manning da sarjeta (HEC-22 Tabela 5.3, p. 47)" : "a declividade transversal Sx") + "."); });
if (!(e(D.largContrib, 0) > 0)) G.push("Calha " + D.id + ": informar a largura de contribuicao (m) ao longo da sarjeta.");
if (!d(e(D.C, NaN))) G.push("Calha " + D.id + ": informar o coeficiente de escoamento C da faixa de contribuicao.");
if (!d(e(D.tEntrada, NaN))) G.push("Calha " + D.id + ": informar o tempo de entrada (min) (IPR-724 Tabela 48, p. 303, e padrao editavel).");
if (G.length) return { ok: false, motivo: G[0], avisos: F, pendencias: G };
var P = A(O, L), Q = E.colocar !== false, R = e(E.tcMin, 0), S = f(E.bocasFixas).slice().sort(function (ca, da) { return ca.s - da.s; }), T = {};
var U = E.boca || { tipo: "guia", L: 1.0, h: 0.15 };
var V = {};
var W = [], X = 0, Y = 0;
function Z(ca) { return J.intensidade(E.idf, Number(E.Tr), Math.max(ca, R, 0.01)); }
function _(ca, da, ea, fa) { return ca + da * ea * (fa / 1e4) / 360; }
function $(ca) { return { n: D.n, Sx: D.Sx, SL: ca, W: e(D.W, 0), a: e(D.a, 0) }; }
function aa(ca, da, ea, fa, ga, ha, ia) {
var ja = u(da, ga, fa, ea), ka = z(O, ca);
var la = { id: D.id + "-BL" + (++X), calha: D.id, lado: D.lado, s: ca, x: ka.x, z: ka.z, y: ka.y, tipo: da.tipo || "guia", L: e(da.L, null), Wg: e(da.Wg, null), h: e(da.h, null), local: ea, Qapp: fa, E: ja.E, fator: ja.fator, Ead: ja.Ead, Qi: ja.Qi, Qb: ja.Qb,
T: ja.T, V: ja.V, y2: ja.y, SL: ga.SL, motivo: ha, detalhe: ja.detalhe, fixa: !!ia, pend: ja.pend, g: { n: ga.n, Sx: ga.Sx, SL: ga.SL, W: ga.W, a: ga.a } };
ja.pend.forEach(function (ma) { if (G.indexOf(ma) < 0) G.push(ma); });
H.push(la); return la;
}
P.forEach(function (ca, da) {
var ea = ca.dir, fa = ea > 0 ? ca.s0 : ca.s1, ga = ea > 0 ? ca.s1 : ca.s0;
var ha = 0, ia = 0, ja = e(D.tEntrada, 10), ka = -1e9, la = fa, ma = 0, na = 0;
var oa = function (Oa) { var Pa = ca.segs[0], Qa; for (Qa = 0; Qa < ca.segs.length; Qa++) if (Oa >= ca.segs[Qa].s0 - 1e-9 && Oa <= ca.segs[Qa].s1 + 1e-9) { Pa = ca.segs[Qa]; break; } return Pa; };
while (Math.abs(ga - la) > 1e-9 && na++ < 200000) {
var pa = Math.min(K, Math.abs(ga - la)), qa = la + ea * pa;
var ra = S.filter(function (Oa) { return !T[Oa.s] && ((ea > 0 && Oa.s > la + 1e-9 && Oa.s <= qa + 1e-9) || (ea < 0 && Oa.s < la - 1e-9 && Oa.s >= qa - 1e-9)); })[0];
if (ra) { qa = ra.s; pa = Math.abs(qa - la); }
var sa = (la + qa) / 2, ta = oa(sa), ua = $(ta.SL), va = r(ua, N, D.h), wa = e(D.C, 0.9);
var xa = e(D.largContrib, 0) * pa, ya = Z(ja), za = l(ua, va), Aa = _(ha, wa, ya, ia), Ba = _(ha, wa, ya, ia + xa);
function avancaTc(Oa) { ja += pa / Math.max(0.05, q(ua, n(ua, Math.max(Oa, 1e-9))).V) / 60; }
if (ra) {
T[ra.s] = 1; var Ca = aa(ra.s, Object.assign({}, U, ra), "intermediario", Ba, ua, "boca existente (verificacao)", true);
avancaTc(Ba); ha = Ca.Qb; ia = 0; ka = ra.s; la = qa; ma = ha; continue;
}
if (Ba > za * (1 + 1e-9) && Q && Math.abs(la - ka) >= M - 1e-9) {
var Da = Ba > Aa ? Math.max(0, Math.min(1, (za - Aa) / (Ba - Aa))) : 0, Ea = la + ea * pa * Da;
var Fa = aa(Ea, U, "intermediario", za, ua, "alagamento chegou ao limite de " + N.toFixed(2) + " m", null);
if (Fa.Qb >= za * (1 - 1e-6)) F.push("Boca " + Fa.id + ": a eficiencia e tao baixa que o desvio ja enche a sarjeta; aumentar a abertura/comprimento ou a depressao (a boca atual nao fecha sozinha).");
ha = Fa.Qb; ia = e(D.largContrib, 0) * Math.abs(qa - Ea); ka = Ea;
ma = _(ha, wa, ya, ia); avancaTc(ma); I.push({ s: qa, Q: ma, T: n(ua, ma), V: 0 }); la = qa; continue;
}
ia += xa; var Ga = _(ha, wa, ya, ia), Ha = n(ua, Ga), Ia = q(ua, Ha);
avancaTc(Ga); ma = Ga;
if (Ha > va + 1e-9) { var Ja = W[W.length - 1]; if (Ja && Math.abs(Ja.s1 - la) < 1e-6) { Ja.s1 = qa; Ja.Tmax = Math.max(Ja.Tmax, Ha); } else W.push({ s0: Math.min(la, qa), s1: Math.max(la, qa), Tmax: Ha, limite: va }); }
I.push({ s: qa, Q: Ga, T: Ha, V: Ia.V }); la = qa;
}
var Ka = P[da + ea], La = $(oa(ga).SL);
if (Ka && Ka.dir === -ea) { var Ma = ga.toFixed(3); V[Ma] = V[Ma] || { s: ga, Q: 0, g: La }; V[Ma].Q += ma; }
else if (!Ka) {
if (ma > 1e-6 && E.bocaNoFim !== false && Q && Math.abs(ga - ka) >= M - 1e-9) { var Na = aa(ga, U, "fim", ma, La, "fim da sarjeta: ha vazao de passagem", null); ma = Na.Qb; }
Y += ma;
}
});
Object.keys(V).forEach(function (ca) {
var da = V[ca], ea = Object.assign({}, U); var fa = S.filter(function (ra) { return Math.abs(ra.s - da.s) < 1e-6; })[0]; if (fa) ea = Object.assign(ea, fa);
var ga = w(ea, da.Q), ha = x(da.g, ga), ia = z(O, da.s), ja = r(da.g, N, D.h);
var ka = e(ea.reducao, null); if (ka == null) { var la = h(); ka = la ? la.reducaoBL("baixo", ea.tipo === "combinada" ? "combinada" : (ea.tipo || "guia")) : 1; if (ka == null) ka = 1; }
var ma = da.Q / ka;
var na = w(ea, ma), oa = x(da.g, na), pa = y(ea, da.g, ma, ja);
var qa = { id: D.id + "-BL" + (++X), calha: D.id, lado: D.lado, s: da.s, x: ia.x, z: ia.z, y: ia.y, tipo: ea.tipo || "guia", L: e(ea.L, null), Wg: e(ea.Wg, null), h: e(ea.h, null), local: "baixo", Qapp: da.Q, E: 1, fator: ka, Ead: 1, Qi: da.Q, Qb: 0,
T: oa, V: 0, y2: na, SL: da.g.SL, motivo: "ponto baixo da sarjeta (boca obrigatoria)", detalhe: { y: na, yTeorica: ga, T: oa, Lnecessario: pa, yLimite: o(da.g, ja) }, fixa: !!fa, pend: [] };
if (oa > ja + 1e-9) { qa.excede = true; F.push("Ponto baixo em s = " + da.s.toFixed(1) + " m (" + D.id + "): alagamento " + oa.toFixed(2) + " m acima do limite de " + ja.toFixed(2) + " m" + (pa ? "; comprimento necessario " + pa.toFixed(2) + " m" : "; nenhuma abertura de ate 40 m fecha: dobrar a boca ou usar bocas flanqueadoras (HEC-22 7.4.3)") + "."); }
H.push(qa);
});
H.sort(function (ca, da) { return ca.s - da.s; });
var ba = { ok: true, calha: D.id, bocas: H, perfil: I, violacoes: W, passagem: Y, avisos: F, pendencias: G, limiteT: N,
resumo: { n: H.length, nBaixo: H.filter(function (ca) { return ca.local === "baixo"; }).length, QcaptadoTotal: H.reduce(function (ca, da) { return ca + da.Qi; }, 0) } };
return ba;
}
var C = { VERSAO: 1, KU: b, vazao: l, espalhamento: n, profundidade: o, areaMolhada: p, estado: q, eoComposta: m, limiteT: r, qUniforme: j, Sw: i,
captura: u, capacidadeSag: v, profundidadeSag: w, espalhamentoSag: x, comprimentoSag: y, varrer: B, posAt: z, secoes: A };
a.InfDrenSarjeta = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
