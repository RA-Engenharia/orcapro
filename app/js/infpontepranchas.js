/*RA:9a5a00a8c9f50c1a379bc4c04250b4a2:568e34dd1b12ec511fa56357375af38f*/
(function (a) {
"use strict";
function b(H, I) { if (a[H]) return a[H]; if (typeof require === "function") { try { return require(I); } catch (J) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e(H) { return Array.isArray(H) ? H : []; }
function f(H) { return H == null ? "" : String(H); }
function g(H) { return typeof H === "number" && isFinite(H); }
function h(H) { return g(H) ? String(Math.round(H * 1000) / 1000) : "NaN"; }
function i(H) { return f(H).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(H, I) { return H != null && g(Number(H)) ? (Math.round(Number(H) * Math.pow(10, I)) / Math.pow(10, I)).toFixed(I).replace(".", ",") : "PENDENTE"; }
function k(H) { return ("0" + H).slice(-2); }
function l() { var H = new Date(); return k(H.getDate()) + "/" + k(H.getMonth() + 1) + "/" + H.getFullYear(); }
function m(H) { return f(H).toUpperCase().replace(/[ÁÀÂÃ]/g, "A").replace(/[ÉÊ]/g, "E").replace(/Í/g, "I").replace(/[ÓÔÕ]/g, "O").replace(/Ú/g, "U").replace(/Ç/g, "C"); }
var n = "#c00000", o = [20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 2500, 5000];
function p(H, I, J, K) { var L; for (L = 0; L < o.length; L++) if (H * 1000 / o[L] <= J && I * 1000 / o[L] <= K) return o[L]; return o[o.length - 1]; }
function q(H, I, J, K, L, M, N, O, P, Q) {
var R = [], S, T, U; N.forEach(function (ca) { ca.pts.forEach(function (da) { R.push(da[1]); }); });
T = Math.max.apply(null, R.concat([0])); U = Math.min.apply(null, R.concat([0])); if (T - U < 1e-9) T = U + 1;
var V = 24, W = 10, X = 12, Y = J + V, Z = K + W, _ = L - V - 6, $ = M - W - X;
function aa(ca) { return Y + ca / (Q || 1) * _; } function ba(ca) { return Z + $ - (ca - U) / (T - U) * $; }
H.ret(J, K, L, M, "MET-TABELA"); H.texto(J + 2, K + 5, O, I.nota * 0.8, { peso: 0.2 });
H.linha(Y, ba(0), Y + _, ba(0), "MET-FINA"); H.linha(Y, Z, Y, Z + $, "MET-FINA");
N.forEach(function (ca) { H.poli(ca.pts.map(function (da) { return [aa(da[0]), ba(da[1])]; }), ca.est || "MET-PRINCIPAL", false, ca.tr ? ' stroke-dasharray="2 1"' : ""); });
H.texto(J + 1, ba(T) + 2, j(T, 0), I.nota * 1.0, {}); H.texto(J + 1, ba(0) + 2, "0", I.nota * 1.0, {}); if (U < 0) H.texto(J + 1, ba(U) + 1, j(U, 0), I.nota * 1.0, {});
H.texto(Y, K + M - 3, "0", I.nota * 1.0, {}); H.texto(Y + _ - 12, K + M - 3, j(Q, 2) + " M", I.nota * 1.0, {}); H.texto(Y + _ / 2 - 12, K + M - 3, P, I.nota * 1.0, {});
}
function r(H, I, J) {
var K = H.D, L = H.E.T, M = H.el;
K.tabela(I, J, [{ t: "VAO", w: 17 }, { t: "DE - ATE", w: 62 }, { t: "L EIXO (M)", w: 31 }, { t: "Lt (M)", w: 25 }, { t: "VIGA (M)", w: 28 }, { t: "FACE INF. MIN (M)", w: 42 }], M.vaos.map(function (O) { return [String(O.n), O.estaca0 + " - " + O.estaca1, j(O.L, 2), j(O.Lt, 2), j(O.Lv, 2), j(O.yFundoMin, 2)]; }), { fs: L.nota * 1.1, fsc: L.nota * 1.1, hl: 7 });
var N = I + 205 + 14;
K.tabela(N, J, [{ t: "APOIO", w: 20 }, { t: "TIPO", w: 31 }, { t: "ESTACA", w: 36 }, { t: "GREIDE (M)", w: 31 }, { t: "TOPO TRAV. (M)", w: 37 }, { t: "BASE (M)", w: 28 }, { t: "APARELHOS", w: 31 }], M.apoios.map(function (O) { return [String(O.k), O.tipo === "encontro" ? "ENCONTRO" : "PILAR", O.estaca, j(O.yGreide, 3), j(O.capTopo, 3), O.base == null ? "PENDENTE" : j(O.base, 2), String(O.aparelhos)]; }), { fs: L.nota * 1.1, fsc: L.nota * 1.1, hl: 7 });
return 9 + Math.max(M.vaos.length, M.apoios.length) * 7 + 6;
}
function s(H) {
var I = H.D, J = H.E.T, K = H.geo.area, L = H.el, M = L._g, N = H.ds, O = M.P, P = M.G, Q = L.op;
I.texto(K.x + 4, K.y + 8, "PLANTA E ELEVACAO LONGITUDINAL - " + m(L.nome), J.titulo, { peso: 0.3 });
var R = [K.x + 2, K.y + 12, K.x + K.w - 2, K.y + K.h - 2];
var S = N.planta, T = S.eixo, U = T[0], V = T[T.length - 1], W = Math.atan2(V[1] - U[1], V[0] - U[0]), X = Math.cos(-W), Y = Math.sin(-W);
function Z(Ka) { var La = Ka[0] - U[0], Ma = Ka[1] - U[1]; return [La * X - Ma * Y, La * Y + Ma * X]; }
var _ = []; S.esq.concat(S.dir).forEach(function (Ka) { _.push(Z(Ka)); });
S.encontros.forEach(function (Ka) { [Ka.parede, Ka.alaE, Ka.alaD, Ka.transicao].forEach(function (La) { La.forEach(function (Ma) { _.push(Z(Ma)); }); }); });
var $ = Math.min.apply(null, _.map(function (Ka) { return Ka[0]; })), aa = Math.max.apply(null, _.map(function (Ka) { return Ka[0]; })), ba = Math.min.apply(null, _.map(function (Ka) { return Ka[1]; })), ca = Math.max.apply(null, _.map(function (Ka) { return Ka[1]; }));
var da = aa - $, ea = Math.max(ca - ba, P.B), fa = K.x + 10, ga = K.w - 20, ha = K.y + 16;
var ia = p(da + 6, ea + 3, ga - 16, K.h * 0.30 - 30), ja = 1000 / ia, ka = ea * ja + 34, la = fa + (ga - da * ja) / 2, ma = ha + 14 + (ea * ja) / 2 - ((ba + ca) / 2) * ja;
function na(Ka) { var La = Z(Ka); return [la + (La[0] - $) * ja, ma + La[1] * ja]; }
I.ret(fa, ha, ga, ka, "MET-TABELA");
function oa(Ka, La, Ma, Na) { I.poli(Ka.map(na), La, Ma, Na); }
if (S.esq.length > 1) { oa(S.esq, "MET-PRINCIPAL", false); oa(S.dir, "MET-PRINCIPAL", false); } oa(S.pistaE, "MET-FINA", false); oa(S.pistaD, "MET-FINA", false); if (Q.tipo !== "laje") S.longs.forEach(function (Ka) { oa(Ka, "MET-OCULTA", false); }); oa(S.eixo, "MET-EIXO", false);
S.encontros.forEach(function (Ka) { oa(Ka.parede, "MET-PRINCIPAL", true); oa(Ka.alaE, "MET-FINA", true); oa(Ka.alaD, "MET-FINA", true); oa(Ka.transicao, "MET-OCULTA", true); });
S.apoios.forEach(function (Ka) { oa(Ka.poly, "MET-PRINCIPAL", true); });
S.pilares.forEach(function (Ka) { var La = na([Ka.x, Ka.z]); if (Ka.forma === "circular") I.circ(La[0], La[1], Ka.r * ja, "MET-PRINCIPAL"); else I.ret(La[0] - Ka.r * ja, La[1] - Ka.r * ja, 2 * Ka.r * ja, 2 * Ka.r * ja, "MET-PRINCIPAL"); });
M.apoios.forEach(function (Ka) { var La = M.T.ponto(Ka.s, 0, 0), Ma = na([La[0], La[2]]); I.textoLivre([Ma[0], ha + 9], (Ka.tipo === "encontro" ? "E" : "P") + Ka.k + " " + Ka.estaca, J.nota * 0.8, R, { passo: 0.5, al: "C" }); });
I.texto(fa + 4, ha + ka - 3, "PLANTA - ESCALA 1:" + ia + " - COTAS EM METROS - EIXO TRACO-PONTO - LONGARINAS E LAJE DE TRANSICAO EM TRACO OCULTO - BARREIRAS ENTRE A BORDA E A PISTA", J.nota * 1.0, {});
var pa = N.elev, qa = [];
pa.greide.forEach(function (Ka) { qa.push(Ka[1]); }); pa.terreno.forEach(function (Ka) { qa.push(Ka[1]); }); M.apoios.forEach(function (Ka) { qa.push(Ka.capTopo - O.pilar.hT); if (Ka.base != null) qa.push(Ka.base); }); if (pa.aguaCota != null) qa.push(pa.aguaCota);
var ra = Math.min.apply(null, qa) - 0.6, sa = Math.max.apply(null, qa) + 1.2, ta = pa.s0, ua = pa.s1, va = ua - ta, wa = sa - ra;
var xa = ha + ka + 8, ya = p(va, wa, ga - 16, K.h * 0.40 - 40), za = 1000 / ya, Aa = wa * za + 40, Ba = fa + (ga - va * za) / 2, Ca = xa + 6 + wa * za;
function Da(Ka, La) { return [Ba + (Ka - ta) * za, Ca - (La - ra) * za]; }
I.ret(fa, xa, ga, Aa, "MET-TABELA");
if (pa.terreno.length > 1) I.poli(pa.terreno.map(function (Ka) { return Da(Ka[0], Ka[1]); }), "MET-CONTEXTO", false);
if (pa.aguaCota != null) { var Ea = Da(ta, pa.aguaCota), Fa = Da(ua, pa.aguaCota); I.linha(Ea[0], Ea[1], Fa[0], Fa[1], "MET-FINA", ' stroke-dasharray="3 1.5"'); I.textoLivre([Ea[0] + 4, Ea[1] - 2], (M.gab.tipo === "agua" ? "N.A. DE PROJETO " : "GREIDE DA VIA INFERIOR ") + j(pa.aguaCota, 2), J.nota * 0.8, R, { passo: 0.5 }); }
I.poli(pa.greide.map(function (Ka) { return Da(Ka[0], Ka[1]); }), "MET-EIXO", false);
pa.fundo.forEach(function (Ka) { var La = [Da(Ka.topo[0][0], Ka.topo[0][1]), Da(Ka.topo[1][0], Ka.topo[1][1]), Da(Ka.pts[1][0], Ka.pts[1][1]), Da(Ka.pts[0][0], Ka.pts[0][1])]; I.poli(La, "MET-PRINCIPAL", true); });
pa.apoios.forEach(function (Ka) {
var La = Ka.capTopo, Ma = Ka.hT, Na = Ka.bT;
if (Ka.tipo === "pilar") {
var Oa = Da(Ka.s - Na / 2, La), Pa = Da(Ka.s + Na / 2, La - Ma); I.ret(Oa[0], Oa[1], Pa[0] - Oa[0], Pa[1] - Oa[1], "MET-PRINCIPAL");
if (Ka.base != null) { var Qa = Da(Ka.s - O.pilar.D / 2, La - Ma), Ra = Da(Ka.s + O.pilar.D / 2, Ka.base); I.ret(Qa[0], Qa[1], Ra[0] - Qa[0], Ra[1] - Qa[1], "MET-PRINCIPAL"); }
} else if (Ka.base != null) { var Sa = Da(Ka.s - Na / 2, Ka.yGreide - P.ePav), Ta = Da(Ka.s + Na / 2, Ka.base); I.ret(Sa[0], Sa[1], Ta[0] - Sa[0], Ta[1] - Sa[1], "MET-PRINCIPAL"); }
var Ua = Da(Ka.s, ra + 0.25); I.textoLivre([Ua[0], Ua[1]], (Ka.tipo === "encontro" ? "E" : "P") + Ka.k, J.nota * 0.85, R, { passo: 0.5, al: "C" });
});
var Ga = Math.max.apply(null, pa.greide.map(function (Ka) { return Ka[1]; }));
M.vaos.forEach(function (Ka) { var La = Da(Ka.sApoio0, Ga), Ma = Da(Ka.sApoio1, Ga); I.cota(La[0], La[1] - 2, Ma[0], Ma[1] - 2, 10, j(Ka.L * 100, 0)); });
var Ha = xa + Aa - 14;
I.texto(fa + 4, Ha, "ELEVACAO LONGITUDINAL - ESCALA 1:" + ya + " - COTAS DE VAO EM CM (EIXO A EIXO) - NIVEIS EM METROS - CINZA = TERRENO", J.nota * 0.85, {});
I.texto(fa + 4, Ha + 5, "FACE INFERIOR DA SUPERESTRUTURA: " + M.vaos.map(function (Ka) { return "V" + Ka.n + " " + j(Ka.yFundoMin, 2); }).join(" - ") + " M", J.nota * 0.8, {});
var Ia = M.gab; if (Ia && Ia.tipo !== "nenhum") I.texto(fa + 4, Ha + 10, "GABARITO SOB A PONTE: " + m(Ia.status) + (Ia.folga != null ? " - FOLGA MINIMA ENCONTRADA " + j(Ia.folga, 2) + " M" : ""), J.nota, Ia.status === "NAO atende" || /pendente/.test(Ia.status) ? { cor: n } : {});
var Ja = xa + Aa + 8; I.texto(fa + 4, Ja + 4, "QUADRO DE VAOS E APOIOS", J.nota, { peso: 0.2 }); r(H, fa + 4, Ja + 8);
return { escala: "1:" + ia + " / 1:" + ya };
}
function t(H) {
var I = H.D, J = H.E.T, K = H.geo.area, L = H.el, M = L._g, N = H.ds, O = L.op, P = M.P, Q = M.G, R = N.secVao;
I.texto(K.x + 4, K.y + 8, "SECAO TRANSVERSAL NO VAO E NO APOIO - " + m(L.nome), J.titulo, { peso: 0.3 });
var S = [K.x + 2, K.y + 12, K.x + K.w - 2, K.y + K.h - 2], T = O.tipo === "laje" ? 0 : P.viga.h;
var U = P.secao.barreiraAlt + 0.3, V = R.hLajeTopo(0) - R.hL - T, W = Q.B + 1.6, X = U + (-V) + 0.5, Y = K.x + 8, Z = K.w - 16, _ = K.y + 16;
var $ = p(W, X, Z - 20, K.h * 0.34 - 36), aa = 1000 / $, ba = X * aa + 36, ca = Y + Z / 2, da = _ + 12 + (P.secao.barreiraAlt + 0.2) * aa + 6;
function ea(Sa, Ta) { return [ca + Sa * aa, da - Ta * aa]; }
I.ret(Y, _, Z, ba, "MET-TABELA");
I.poli(R.laje.map(function (Sa) { return ea(Sa[0], Sa[1]); }), "MET-PRINCIPAL", true);
I.poli(R.pav.map(function (Sa) { return ea(Sa[0], Sa[1]); }), "MET-FINA", true);
R.vigas.forEach(function (Sa) { I.poli(Sa.map(function (Ta) { return ea(Ta[0], Ta[1]); }), "MET-PRINCIPAL", true); });
if (R.barreira) {
var fa = P.secao.passeioEsq, ga = P.secao.passeioDir;
I.poli(R.barreira.map(function (Sa) { return ea(R.xL + fa + Sa[0], R.hPav(R.xL + fa + R.wb / 2) + Sa[1]); }), "MET-PRINCIPAL", true);
I.poli(R.barreira.map(function (Sa) { return ea(R.xR - ga - Sa[0], R.hPav(R.xR - ga - R.wb / 2) + Sa[1]); }), "MET-PRINCIPAL", true);
}
R.passeios.forEach(function (Sa) { var Ta = R.hLajeTopo((Sa[0] + Sa[1]) / 2), Ua = P.secao.hPasseio; I.poli([ea(Sa[0], Ta), ea(Sa[1], Ta), ea(Sa[1], R.hPav(Sa[1]) + Ua), ea(Sa[0], R.hPav(Sa[0]) + Ua)], "MET-PRINCIPAL", true); });
var ha = Math.max(P.secao.barreiraAlt, 0.3) + 0.15, ia = ea(R.xL, ha), ja = ea(R.xR, ha);
I.cota(ia[0], ia[1], ja[0], ja[1], 8, j(Q.B * 100, 0) + " (LARGURA TOTAL)");
var ka = function (Sa) { return R.hLajeTopo(Sa) - R.hL - T; };
if (R.xs.length > 1) { var la; for (la = 0; la + 1 < R.xs.length; la++) { var ma = ea(R.xs[la], ka(R.xs[la])), na = ea(R.xs[la + 1], ka(R.xs[la + 1])); I.cota(ma[0], ma[1], na[0], na[1], -9, j(Q.esp * 100, 0)); } }
var oa = ea(R.xR, R.hLajeTopo(R.xR)), pa = ea(R.xR, ka(R.xR)); I.cota(oa[0], oa[1], pa[0], pa[1], -10, j((R.hL + T) * 100, 0) + " (H TOTAL)");
I.texto(Y + 4, _ + ba - 3, "SECAO CORRENTE NO VAO - ESCALA 1:" + $ + " - MEDIDAS EM CM - " + (O.tipo === "laje" ? "LAJE MACICA h = " + j(R.hL * 100, 0) : "LONGARINAS h = " + j(P.viga.h * 100, 0) + " - LAJE e = " + j(R.hL * 100, 0)) + " - DECLIVIDADE " + j(P.secao.decl, 1) + " %", J.nota * 0.85, {});
var qa = _ + ba + 8, ra = K.y + K.h - 8 - qa, sa = Math.round(Z * 0.62), ta = M.apoios.filter(function (Sa) { return Sa.tipo === "pilar"; })[0];
I.ret(Y, qa, sa, ra, "MET-TABELA");
if (ta) {
var ua = ta.travessa.B, va = P.pilar.bT, wa = P.pilar.hT, xa = ta.hPilar != null ? ta.hPilar : 3, ya = ta.capTopo - ta.yGreide;
var za = Math.max(ua, Q.B) + 1.2, Aa = U + 0.2 + (-ya) + wa + xa + 0.3, Ba = p(za, Aa, sa - 20, ra - 34), Ca = 1000 / Ba, Da = Y + sa / 2, Ea = qa + 12 + (U + 0.2) * Ca;
var Fa = function (Sa, Ta) { return [Da + Sa * Ca, Ea - Ta * Ca]; };
var Ga = Fa(-ua / 2, ya), Ha = Fa(ua / 2, ya - wa); I.ret(Ga[0], Ga[1], Ha[0] - Ga[0], Ha[1] - Ga[1], "MET-PRINCIPAL");
I.poli(R.laje.map(function (Sa) { return Fa(Sa[0], Sa[1]); }), "MET-FINA", true);
R.vigas.forEach(function (Sa) { I.poli(Sa.map(function (Ta) { return Fa(Ta[0], Ta[1]); }), "MET-FINA", true); });
var Ia = P.pilar.nPil, Ja = (O.tipo === "laje" ? Q.B : (R.xs[R.xs.length - 1] - R.xs[0])) / 2, Ka;
for (Ka = 0; Ka < Ia; Ka++) { var La = Ia === 1 ? 0 : -Ja + 2 * Ja * Ka / (Ia - 1), Ma = Fa(La - P.pilar.D / 2, ya - wa), Na = Fa(La + P.pilar.D / 2, ya - wa - xa); I.ret(Ma[0], Ma[1], Na[0] - Ma[0], Na[1] - Ma[1], "MET-PRINCIPAL"); }
var Oa = Fa(-ua / 2, ya), Pa = Fa(ua / 2, ya); I.cota(Oa[0], Oa[1], Pa[0], Pa[1], 8, j(ua * 100, 0) + " (TRAVESSA)");
I.texto(Y + 4, qa + ra - 3, "APOIO INTERMEDIARIO (P" + ta.k + ") - ESCALA 1:" + Ba + " - " + Ia + " PILAR(ES) " + (P.pilar.forma === "circular" ? "CIRCULAR(ES) D = " : "QUADRADO(S) L = ") + j(P.pilar.D * 100, 0) + " CM - TRAVESSA " + j(va * 100, 0) + " X " + j(wa * 100, 0), J.nota * 0.85, {});
} else I.textoLivre([Y + 10, qa + 20], "SEM PILAR INTERMEDIARIO (PONTE DE UM VAO): OS APOIOS SAO OS ENCONTROS", J.nota, S, { passo: 0.5 });
var Qa = L.aparelho, Ra = Y + sa + 10;
I.texto(Ra, qa + 6, "APARELHO DE APOIO (NEOPRENE)", J.nota, { peso: 0.2 });
I.tabela(Ra, qa + 10, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 56 }], [["DIMENSOES a x b (CM)", j(Qa.a * 100, 0) + " x " + j(Qa.b * 100, 0)], ["ESPESSURA t (MM)", j(Qa.t * 1000, 0)], ["AFASTAMENTO DO EIXO DO APOIO (M)", j(P.apoio.afast, 2)], ["QUANTIDADE TOTAL", j(M.apoios.reduce(function (Sa, Ta) { return Sa + Ta.aparelhos; }, 0), 0)], ["VERIFICACAO DO APARELHO", "PENDENTE (PARTE 2)"]], { fs: J.nota * 0.8, fsc: J.nota * 0.8, hl: 5 });
I.texto(Ra, qa + 48, "A TENSAO MEDIA E INFORMATIVA: SEM LIMITE CONFERIDO (FONTE FORA DA BIBLIOTECA).", J.nota * 0.75, { cor: n });
return { escala: "1:" + $ };
}
function u(H) {
var I = H.D, J = H.E.T, K = H.geo.area, L = H.el, M = L._g, N = L.quantitativos, O = L.carga, P = K.y + 10, Q = K.x + 4;
I.texto(Q, P, "ESFORCOS NA LONGARINA, ENVOLTORIAS E QUANTITATIVOS - " + m(L.nome), J.titulo, { peso: 0.3 }); P += 8;
I.texto(Q, P, "MAXIMO ENTRE AS LONGARINAS (LONG. = MAIOR MSd) - NAO VERIFICADO CONTRA A NORMA (NBR 7188/7187 FORA)", J.nota, { peso: 0.2, cor: n }); P += 4;
I.tabela(Q, P, [{ t: "VAO", w: 18 }, { t: "Lt", w: 24 }, { t: "CIV", w: 24 }, { t: "LONG.", w: 21 }, { t: "Mg", w: 30 }, { t: "Mqk", w: 30 }, { t: "MSd ELU", w: 33 }, { t: "VSd ELU", w: 33 }, { t: "Rg", w: 27 }, { t: "Rqk", w: 27 }], O.vaos.map(function (aa) { return [String(aa.n), j(aa.Lt, 2), j(aa.civ, 3), String(aa.longarinaCritica), j(aa.MgMax, 0), j(aa.MqkMax, 0), j(aa.MsdMax, 0), j(aa.VsdMax, 0), j(aa.Rg, 0), j(aa.Rqk, 0)]; }), { fs: J.nota * 1.1, fsc: J.nota * 1.1, hl: 7 });
var R = P + 9 + O.vaos.length * 7 + 3;
I.texto(Q, R, "MOMENTOS EM kN.M, FORCAS EM kN. ELU NORMAL (NBR 8681:2025) - SEM FRENAGEM, VENTO, TEMPERATURA OU EMPUXO (PARTE 2)", J.nota * 0.85, {}); R += 8;
var S = Q + 285, T = e(N.pecas).map(function (aa) { return [m(aa.item).slice(0, 70), m(aa.unidade), aa.quantidade == null ? "PENDENTE" : j(aa.quantidade, 2), "PENDENTE"]; });
I.texto(S, P - 4, "QUANTITATIVOS (AREA DA SECAO x COMPRIMENTO)", J.nota, { peso: 0.2 });
I.tabela(S, P, [{ t: "QUANTITATIVO", w: 168 }, { t: "UN.", w: 14 }, { t: "QUANT.", w: 32 }, { t: "SINAPI/SICRO", w: 34 }], T, { fs: J.nota * 1.05, fsc: J.nota * 1.05, hl: 6.6 });
var U = P + 9 + T.length * 6.6 + 6;
var V = 0, W = -1; O.vaos.forEach(function (aa, ba) { if (aa.MsdMax > W) { W = aa.MsdMax; V = ba; } });
var X = M.cargaInterna[V], Y = X.envs[X.melhor], Z = Math.max(0.5, X.vao.Lt), _ = Math.max(R, U) + 4, $ = Math.min(190, K.y + K.h - _ - 12);
if ($ >= 40) {
I.texto(Q, _, "ENVOLTORIAS DO VAO " + X.vao.n + " (MAIOR MSd), LONGARINA " + (X.melhor + 1) + " - Lt = " + j(Z, 2) + " M", J.nota, { peso: 0.2 });
q(I, J, Q, _ + 3, 300, $, [{ pts: Y.x.map(function (aa, ba) { return [aa, Y.MsdELU[ba]]; }), est: "MET-PRINCIPAL" }, { pts: Y.x.map(function (aa, ba) { return [aa, Y.Mg[ba]]; }), est: "MET-SECUNDARIO", tr: true }, { pts: Y.x.map(function (aa, ba) { return [aa, Y.MqpELS[ba]]; }), est: "MET-FINA", tr: true }], "MOMENTO: ELU (CHEIO), Mg (TRACEJADO), ELS Q.PERM. (FINO) - kN.M", "x (M)", Z);
q(I, J, Q + 315, _ + 3, 300, $, [{ pts: Y.x.map(function (aa, ba) { return [aa, Y.VsdELU[ba]]; }), est: "MET-PRINCIPAL" }, { pts: Y.x.map(function (aa, ba) { return [aa, Y.VsdNeg[ba]]; }), est: "MET-SECUNDARIO" }], "CORTANTE ELU: MAXIMO E MINIMO - kN", "x (M)", Z);
}
return { escala: "-" };
}
function v() { return b("PadraoDet", "./padraodet.js"); }
function w(H, I, J) { return v().fmtBarra(I, { q: J, pos: f(H.id).replace(/^N/, ""), bit: H.phi, comp: Math.round(H.comprimentoCm) }); }
function x(H, I, J) { return v().fmtEstribo(I, { q: J, pos: f(H.id).replace(/^N/, ""), bit: H.phi, esp: H.s != null ? H.s : "", comp: Math.round(H.comprimentoCm) }); }
function y(H) { return /60/.test(H) ? "60B" : "50A"; }
function z(H, I, J, K, L, M, N) {
var O = b("ConcDetalhe", "./concdetalhe.js"), P = O.tabelaAco(L), Q = L.map(function (R) { return [y(R.aco), f(R.id).replace(/^N/, ""), j(R.phi, 1).replace(",", "."), String(R.qtd), String(Math.round(R.comprimentoCm)), String(Math.round(R.qtd * R.comprimentoCm))]; });
H.texto(J, K, M, I.nota, { peso: 0.2 });
H.tabela(J, K + 3, [{ t: "ACO", w: 14 }, { t: "POS", w: 12 }, { t: "BIT (MM)", w: 18 }, { t: "QUANT", w: 18 }, { t: "C UNIT (CM)", w: 26 }, { t: "C TOTAL (CM)", w: 28 }], Q, { fs: I.nota * 1.0, fsc: I.nota * 1.0, hl: N || 5.4 });
return { tb: P, altura: 9 + Q.length * (N || 5.4) + 4 };
}
function A(H, I, J, K, L) {
H.texto(J, K, "RESUMO POR BITOLA (ACO LIQUIDO, SEM PERDA)", I.nota, { peso: 0.2 });
var M = L.resumo.map(function (O) { return [y(O.aco), j(O.phi, 1).replace(",", "."), j(O.comprimentoM, 1), String(Math.round(O.kg))]; });
H.tabela(J, K + 3, [{ t: "ACO", w: 16 }, { t: "BIT (MM)", w: 20 }, { t: "COMPR (M)", w: 28 }, { t: "PESO (KG)", w: 26 }], M, { fs: I.nota * 1.0, fsc: I.nota * 1.0, hl: 5.4 });
var N = K + 9 + M.length * 5.4 + 3;
Object.keys(L.porAco).forEach(function (O, P) { H.texto(J, N + P * 4.5, "PESO TOTAL " + y(O) + " = " + Math.round(L.porAco[O]) + " KG", I.nota * 1.1, { peso: 0.2 }); });
H.texto(J, N + Object.keys(L.porAco).length * 4.5 + 1, "COM " + Math.round(L.perda * 100) + " % DE PERDA = " + Math.round(L.totalKgComPerda) + " KG (PERDA EDITAVEL, NAO ENTRA NA TABELA)", I.nota * 0.9, {});
return N + Object.keys(L.porAco).length * 4.5 + 6;
}
function B(H) {
var I = H.D, J = H.E.T, K = H.geo.area, L = H.el, M = L._g, N = L.armadura, O = v().padraoRA(), P = M.G, Q = M.P;
I.texto(K.x + 4, K.y + 8, "ARMACAO DAS LONGARINAS - " + m(L.nome), J.titulo, { peso: 0.3 });
var R = [K.x + 2, K.y + 12, K.x + K.w - 2, K.y + K.h - 2];
if (!N || !N.longarinas || !N.longarinas.length) { I.textoLivre([K.x + 10, K.y + 24], L.op.tipo === "vigas" ? "SEM ARMADURA DE LONGARINA: A VERIFICACAO NAO FECHOU (VEJA A LISTA DE PENDENCIAS)" : "ESTE TIPO DE PONTE NAO TEM LONGARINA DE CONCRETO ARMADO DETALHADA AQUI", J.nota, R, { passo: 0.5, cor: n }); return { escala: "-" }; }
var S = 0, T = -1; N.verificacao.vaos.forEach(function (Ca, Da) { if (Ca.flexao && Ca.flexao.Md > T) { T = Ca.flexao.Md; S = Da; } }); var U = N.longarinas[Math.min(S, N.longarinas.length - 1)], V = U.geo;
var W = N.posicoes.filter(function (Ca) { return Ca.geo && Ca.geo.v === V.v && /Longarina/.test(Ca.elemento); }), X = V.n;
var Y = K.x + 8, Z = K.w - 16, _ = K.y + 16, $ = V.hV + V.hL, aa = V.Lv;
var ba = p(aa + 1.5, $ + 1, Z - 24, 150), ca = 1000 / ba, da = Y + 12 + (Z - 24 - aa * ca) / 2, ea = _ + 14 + $ * ca;
function fa(Ca) { return da + (Ca + V.ex) * ca; }
I.texto(Y + 2, _ + 6, "ELEVACAO DA LONGARINA - VAO " + V.v + " (CRITICO) - ESCALA 1:" + ba + " - " + X + " LONGARINAS IGUAIS - MEDIDAS EM CM", J.nota, { peso: 0.2 });
I.ret(fa(-V.ex), ea - $ * ca, aa * ca, $ * ca, "MET-PRINCIPAL");
I.linha(fa(-V.ex), ea - V.hL * ca, fa(aa - V.ex), ea - V.hL * ca, "MET-FINA", ' stroke-dasharray="2 1"');
[0, V.Lt].forEach(function (Ca) { I.linha(fa(Ca), ea, fa(Ca), ea + 4, "MET-EIXO"); I.texto(fa(Ca) - 6, ea + 8, "EIXO DO APARELHO", J.nota * 0.8, {}); });
var ga = ea - 3.5, ha = W.filter(function (Ca) { return Ca.geo.kind === "long"; });
ha.forEach(function (Ca, Da) {
var Ea = ga - Ca.geo.camada * 4.2, Fa = fa(Ca.geo.ini), Ga = fa(Ca.geo.fim); I.linha(Fa, Ea, Ga, Ea, "MET-PRINCIPAL");
I.textoLivre([(Fa + Ga) / 2, Ea - 1.2 - Da * 0.2], w(Ca, O, Ca.geo.nBars) + (X > 1 ? " (X" + X + " LONG.)" : ""), J.nota, R, { passo: 0.5, al: "C" });
});
var ia = W.filter(function (Ca) { return Ca.geo.kind === "porta"; })[0]; if (ia) { var ja = ea - ($ - 0.04) * ca; I.linha(fa(-V.ex + 0.03), ja, fa(V.Lt + V.ex - 0.03), ja, "MET-FINA"); I.textoLivre([fa(V.Lt / 2), ja - 1.2], w(ia, O, 2) + " (PORTA-ESTRIBO)", J.nota * 0.9, R, { passo: 0.5, al: "C" }); }
var ka = W.filter(function (Ca) { return Ca.geo.kind === "pele"; })[0]; if (ka) { var la = ea - ($ * 0.5) * ca; I.linha(fa(-V.ex + 0.03), la, fa(V.Lt + V.ex - 0.03), la, "MET-OCULTA"); I.textoLivre([fa(V.Lt * 0.25), la - 1.2], w(ka, O, ka.geo.nPorFace) + " (PELE, CADA FACE)", J.nota * 0.9, R, { passo: 0.5, al: "C" }); }
var ma = ea + 14;
W.filter(function (Ca) { return Ca.geo.kind === "estribo" && Ca.geo.parte === "alma"; }).forEach(function (Ca, Da) {
var Ea = Ca.geo, Fa; for (Fa = Ea.a0; Fa <= Ea.a1 + 1e-9; Fa += Math.max(Ea.s, Math.ceil(4 / (Ea.s * ca)) * Ea.s)) I.linha(fa(Fa), ea - 0.08 * ca, fa(Fa), ea - ($ - 0.08) * ca, "MET-FINA");
I.cota(fa(Ea.a0), ma, fa(Ea.a1), ma, 8, j((Ea.a1 - Ea.a0) * 100, 0)); I.textoLivre([(fa(Ea.a0) + fa(Ea.a1)) / 2, ma + 14 + (Da % 2) * 5], x(Ca, O, Math.round(Ca.qtd / X)) + (Ca.obs && /fadiga/.test(Ca.obs) ? " (GOVERNA FADIGA)" : ""), J.nota, R, { passo: 0.5, al: "C" });
});
var na = ma + 32; I.texto(Y + 2, na - 4, "BARRAS DESDOBRADAS (COMPRIMENTO NA MESMA ESCALA; EMENDAS POR TRASPASSE INCLUIDAS NO COMPRIMENTO)", J.nota, { peso: 0.2 });
W.filter(function (Ca) { return Ca.geo.kind === "long" || Ca.geo.kind === "porta" || Ca.geo.kind === "pele"; }).forEach(function (Ca, Da) {
var Ea = na + Da * 8, Fa = Ca.comprimentoCm / 100 * ca; I.linha(da, Ea, da + Fa, Ea, "MET-PRINCIPAL");
if (Ca.ganchos && Ca.ganchos.length) { I.linha(da, Ea, da, Ea - 3, "MET-PRINCIPAL"); I.linha(da + Fa, Ea, da + Fa, Ea - 3, "MET-PRINCIPAL"); }
I.textoLivre([da + 2, Ea - 2.4], w(Ca, O, Ca.geo.kind === "long" ? Ca.geo.nBars : (Ca.geo.kind === "pele" ? Ca.geo.nPorFace * 2 : 2)), J.nota, R, { passo: 0.5, al: "E" });
});
var oa = ha.length, pa = na + (ha.length + 3) * 8 + 14, qa = 100, ra = Q.viga.bs, sa = da + 40;
I.texto(Y + 2, pa - 24, "CORTE TRANSVERSAL NO MEIO DO VAO - ESCALA 1:10", J.nota, { peso: 0.2 });
var ta = M.polyVigas[0], ua = Math.min.apply(null, ta.map(function (Ca) { return Ca[1]; })), va = sa + 40, wa = pa + 6 + $ * qa / 100 * 0 + (Q.viga.h) * qa / 1;
function xa(Ca, Da) { return [va + (Ca - P.xs[0]) * qa, wa - (Da - ua) * qa]; }
I.poli(ta.map(function (Ca) { return xa(Ca[0], Ca[1]); }), "MET-PRINCIPAL", true);
var ya = [xa(P.xs[0] - 0.6, ua + Q.viga.h + V.hL), xa(P.xs[0] + 0.6, ua + Q.viga.h + V.hL), xa(P.xs[0] + 0.6, ua + Q.viga.h), xa(P.xs[0] - 0.6, ua + Q.viga.h)]; I.poli(ya, "MET-FINA", true);
var za = V.cob / 100, Aa = Q.viga.tw / 2 - za;
I.ret(xa(P.xs[0] - Aa, ua + Q.viga.h + V.hL - za)[0], xa(P.xs[0] - Aa, ua + Q.viga.h + V.hL - za)[1], 2 * Aa * qa, (Q.viga.h + V.hL - 2 * za - 0.0) * qa, "MET-OCULTA");
ha.forEach(function (Ca) {
var Da = Ca.phi / 1000, Ea = Q.viga.bi - 2 * (za + 0.01) - Da, Fa = Ca.geo.nBars, Ga = Fa > 1 ? Ea / (Fa - 1) : 0, Ha, Ia = ua + za + 0.008 + Da / 2 + Ca.geo.camada * (Da + 0.032);
for (Ha = 0; Ha < Fa; Ha++) { var Ja = xa(P.xs[0] - Ea / 2 + Ha * Ga, Ia); I.circ(Ja[0], Ja[1], Math.max(0.8, Da / 2 * qa), "MET-PRINCIPAL"); }
});
I.textoLivre([va + 30, wa - 20], "ESTRIBO DA ALMA (RETANGULO OCULTO) E ESTRIBO DO BULBO COMPLETAM A SECAO; FORMA SIMPLIFICADA - CONFERIR O DETALHE NO PERFIL I", J.nota * 0.9, R, { passo: 0.5, cor: n });
var Ba = Y + Z - 190; z(I, J, Math.max(Ba, va + 80), pa - 6, W, "TABELA DE ACO - LONGARINAS DO VAO " + V.v + " (TODAS AS " + X + " LONGARINAS)", 5.2);
I.texto(Y + 2, K.y + K.h - 8, "APOIO: ANCORAGEM " + (U.apoio.ok ? "ATENDE" : "NAO CABE NO BALANCO DA VIGA (DISPONIVEL " + j(U.apoio.disp, 1) + " CM, NECESSARIO " + j(U.apoio.need, 1) + " CM): PENDENTE - PROJETISTA DEFINE LACO/GANCHO EM U") + " - ARMADURA MINIMA E CALCULO: NBR 6118 (VER MEMORIAL)", J.nota * 0.85, U.apoio.ok ? {} : { cor: n });
return { escala: "1:" + ba + " / 1:10" };
}
function C(H) {
var I = H.D, J = H.E.T, K = H.geo.area, L = H.el, M = L._g, N = L.armadura, O = v().padraoRA(), P = M.G, Q = M.P;
I.texto(K.x + 4, K.y + 8, "ARMACAO DA LAJE E DA MESOESTRUTURA, TABELA DE ACO - " + m(L.nome), J.titulo, { peso: 0.3 });
var R = [K.x + 2, K.y + 12, K.x + K.w - 2, K.y + K.h - 2];
if (!N || !N.posicoes.length) { I.textoLivre([K.x + 10, K.y + 24], "SEM ARMADURA CALCULADA (VERIFICACAO NAO FECHOU): VEJA A LISTA DE PENDENCIAS", J.nota, R, { passo: 0.5, cor: n }); return { escala: "-" }; }
var S = K.x + 8, T = K.w - 16, U = K.y + 16, V = H.ds.secVao, W = L.op.tipo === "laje" ? 0 : Q.viga.h;
var X = p(P.B + 1, W + P.hL + 0.6, T * 0.55, 90), Y = 1000 / X, Z = S + 10 + (P.B / 2 + 0.5) * Y, _ = U + 14 + (W + P.hL + 0.3) * Y;
function $(ja, ka) { return [Z + ja * Y, _ - ka * Y]; }
I.texto(S + 2, U + 6, "SECAO TRANSVERSAL DO TABULEIRO - ARMADURA DA LAJE - ESCALA 1:" + X + " - MEDIDAS EM CM", J.nota, { peso: 0.2 });
I.poli(V.laje.map(function (ja) { return $(ja[0], ja[1]); }), "MET-PRINCIPAL", true);
V.vigas.forEach(function (ja) { I.poli(ja.map(function (ka) { return $(ka[0], ka[1]); }), "MET-FINA", true); });
var aa = N.posicoes.filter(function (ja) { return ja.geo && (ja.geo.kind === "laje-transv" || ja.geo.kind === "laje-long"); }), ba = V.hLajeTopo(0) - V.hL / 2;
aa.forEach(function (ja, ka) {
var la = ja.geo.sub, ma = ja.geo.kind === "laje-transv" ? x(ja, O, ja.qtd) : x(ja, O, ja.qtd);
if (la === "pos") { var na; for (na = 0; na + 1 < P.n; na++) { var oa = $(P.xs[na] + Q.viga.tw / 2, ba - 0.03), pa = $(P.xs[na + 1] - Q.viga.tw / 2, ba - 0.03); I.linha(oa[0], oa[1], pa[0], pa[1], "MET-PRINCIPAL"); } var qa = $((P.xs[0] + P.xs[1]) / 2, ba - 0.03); I.textoLivre([qa[0], qa[1] + 6], ma + " (POSITIVA)", J.nota, R, { passo: 0.5, al: "C" }); }
else if (la === "neg") { var ra; for (ra = 0; ra < P.n; ra++) { var sa = $(P.xs[ra] - 0.5, ba + 0.03), ta = $(P.xs[ra] + 0.5, ba + 0.03); I.linha(sa[0], sa[1], ta[0], ta[1], "MET-PRINCIPAL"); } var ua = $(P.xs[1], ba + 0.03); I.textoLivre([ua[0], ua[1] - 8], ma + " (NEGATIVA)", J.nota, R, { passo: 0.5, al: "C" }); }
else if (la === "bal") { var va = $(P.xL + 0.05, ba + 0.03), wa = $(P.xs[0] + 0.5, ba + 0.03), xa = $(P.xR - 0.05, ba + 0.03), ya = $(P.xs[P.n - 1] - 0.5, ba + 0.03); I.linha(va[0], va[1], wa[0], wa[1], "MET-PRINCIPAL"); I.linha(xa[0], xa[1], ya[0], ya[1], "MET-PRINCIPAL"); I.textoLivre([va[0] + 10, va[1] - 12], ma + " (BALANCO)", J.nota, R, { passo: 0.5, al: "E" }); }
else { I.textoLivre([Z - P.B / 2 * Y + 10, _ + 6 + ka * 4], ma + " (DISTRIBUICAO LONGITUDINAL, A PONTE TODA)", J.nota * 0.9, R, { passo: 0.5, al: "E" }); }
});
I.texto(S + 2, _ + 24, "FAIXA DE 1 M DA VERIFICACAO (RUSCH FORA DA BIBLIOTECA: FAIXA SIMPLIFICADA DECLARADA NO MEMORIAL); NEGATIVA 0,25 L DE CADA LADO = REGRA PRATICA, NAO CONFERIDA", J.nota * 0.85, { cor: n });
var ca = _ + 34, da = {}; N.posicoes.filter(function (ja) { return ja.grupoAco === "meso"; }).forEach(function (ja) { da[ja.elemento] = (da[ja.elemento] || 0) + ja.kg; });
I.texto(S + 2, ca, "MESOESTRUTURA - SO ARMADURA MINIMA POR GEOMETRIA (NAO DIMENSIONADA)", J.nota, { peso: 0.2, cor: n });
var ea = Object.keys(da).map(function (ja) { return [m(ja).slice(0, 52), String(Math.round(da[ja]))]; });
I.tabela(S + 2, ca + 3, [{ t: "PECA", w: 120 }, { t: "PESO (KG)", w: 28 }], ea, { fs: J.nota, fsc: J.nota, hl: 5.2 });
var fa = S + T * 0.60, ga = N.posicoes.filter(function (ja) { return ja.grupoAco === "laje" || ja.grupoAco === "meso"; }), ha = z(I, J, fa, U + 4, ga.slice(0, 38), "TABELA DE ACO - LAJE E MESOESTRUTURA", 5.0);
var ia = U + 4 + ha.altura + 6; if (ga.length > 38) I.texto(fa, ia - 2, "(" + (ga.length - 38) + " POSICOES A MAIS NA PLANILHA DO MEMORIAL)", J.nota * 0.85, {});
A(I, J, fa, Math.min(ia + 4, K.y + K.h - 70), N.tabela);
return { escala: "1:" + X };
}
function D(H) {
var I = H.armadura, J = []; e(I && I.pendencias).concat(e(I && I.avisos)).forEach(function (K) { J.push({ t: K, cor: n }); });
return [
{ titulo: "NOTAS GERAIS - ARMACAO", numerar: true, itens: [
"Cobrimento, ancoragem, traspasse, decalagem e estribos pela NBR 6118 (motor de concreto armado da RA; fontes com pagina no memorial).",
"Aco CA-50. Pesos LIQUIDOS pela massa linear nominal (kg/m = 0,006165 x bitola ao quadrado); perda de 10 % indicada a parte.",
"Barras comerciais de 12 M (premissa, nao conferida): o que passa disso leva traspasse, ja somado ao comprimento.",
"Estribo do perfil I simplificado (alma + bulbo). Encontros, cortinas, alas, travessas, pilares e transversinas: SO armadura minima; fundacoes nao armadas.",
"Verificacao ELU, ELS e fadiga em memorial; trem-tipo e coeficientes como premissa (NBR 7187/7188 fora da biblioteca)." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: J.length ? J : ["Sem pendencias registradas."] }];
}
function E(H, I) {
var J = [], K = b("InfPonteDados", "./infpontedados.js");
e(I.pendencias).concat(e(I.avisos)).forEach(function (L) { J.push({ t: L, cor: n }); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Ponte de vaos biapoiados (isostaticos) com aparelhos de neoprene; vao teorico Lt = vao eixo a eixo - 2 x afastamento do aparelho.",
"Dimensoes das pecas sao pre-dimensionamento ilustrativo do projetista, nao de norma; as armaduras e a verificacao das secoes ficam para a parte 2.",
"Distribuicao transversal por Engesser-Courbon; trem-tipo TB-450 e multidao como premissas (NBR 7188 e NBR 7187 fora da biblioteca da RA): esforcos NAO VERIFICADOS CONTRA A NORMA.",
"Combinacoes pela NBR 8681:2025 (pp. 14-17). Quantitativos por area da secao x comprimento; codigos SINAPI/SICRO e aco: PENDENTES.",
"Cotas e niveis em metros; medidas de pecas em centimetros." ] },
{ titulo: "PENDENCIAS E AVISOS", numerar: false, itens: J.length ? J : ["Sem pendencias registradas."] }];
}
function F(H, I) {
I = I || {};
var J = [], K = c(), L = d(), M = b("InfPonte", "./infponte.js");
if (!K || !L || !L.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
if (!H || !H.ponte || !H.ponte.op || !H.ponte._g) return { ok: false, folhas: [], avisos: ["Sem ponte resolvida: crie a ponte antes de gerar as pranchas."] };
var N = H.ponte, O = M.desenho(N), P = "A1", Q = L.geometria(P, "paisagem", "RA"), R = K.estilo(I.padrao), S = K.Desenho;
var T = [{ id: "geral", titulo: "PLANTA E ELEVACAO LONGITUDINAL", fn: s }, { id: "secao", titulo: "SECAO TRANSVERSAL E APARELHO", fn: t }, { id: "quadro", titulo: "ESFORCOS, ENVOLTORIAS E QUANTITATIVOS", fn: u }];
var U = I.conjunto === "armacao";
if (U) T = [{ id: "armlong", titulo: "ARMACAO DAS LONGARINAS", fn: B }, { id: "armlaje", titulo: "ARMACAO DA LAJE, MESOESTRUTURA E TABELA DE ACO", fn: C }];
var V = f(I.codigo).trim() || "PONTE", W = (f(I.revisao).trim() || "R00").toUpperCase(), X = f(I.data).trim() || l(), Y = W.replace(/^R/i, "") || "00";
var Z = I.empresa, _ = Z && typeof Z === "object" ? Z : null, $ = T.length, aa = [];
T.forEach(function (ea, fa) {
var ga = new S(R, null), ha = { D: ga, E: R, geo: Q, d: H, el: N, ds: O, avisos: J, opcoes: I }, ia = {};
try { ia = ea.fn(ha) || {}; } catch (ja) { J.push("Folha " + k(fa + 1) + " (" + ea.titulo + "): " + (ja && ja.message ? ja.message : ja)); ga.texto(Q.area.x + 10, Q.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ja && ja.message ? ja.message : ja), R.T.nota, {}); }
aa.push({ def: ea, D: ga, escala: ia.escala || "INDICADA", rotulo: k(fa + 1) });
});
var ba = U ? D(N) : E(H, { pendencias: N.pendencias.concat((N.premissasAuto || []).map(function (ea) { return "Premissa automatica: " + ea; })), avisos: N.avisos.concat(J) });
var ca = L.normalizar({ id: "ponte", nome: "Ponte", formato: P, orientacao: "paisagem", origem: "ponte",
carimbo: { modelo: "RA", empresa: _ ? "" : f(Z), responsavel: f(I.responsavel), registro: f(I.registro), titulo: f(I.tituloProfissional), obra: f(I.obra), proprietario: f(I.proprietario),
contratante: f(I.contratante), local: f(I.local), codigo: V, data: X, revisoes: [[Y, f(I.descricaoRevisao) || (U ? "EMISSAO INICIAL - ARMACAO (PARTE 2)" : "EMISSAO INICIAL - PONTE (PARTE 1)"), X]] },
folhas: aa.map(function (ea, fa) { return { id: ea.def.id, n: fa + 1, conteudo: ea.def.titulo, escala: ea.escala, numero: V + " " + W }; }) });
var da = [];
aa.forEach(function (ea, fa) {
var ga = new S(R, null), ha = ca.folhas[fa], ia = Q.papel.w, ja = Q.papel.h, ka = Q.moldura;
ga.ret(ka.x, ka.y, ka.w, ka.h, "MET-MOLDURA");
if (!K.colunaNotas(ga, Q, ba) && fa === 0) J.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
K.carimbo(ga, ca, ha, Q, _, I.logo || null, ea.rotulo + "/" + k($));
var la = V + "-PNT-" + ea.rotulo;
var ma = '<svg xmlns="http://www.w3.org/2000/svg" width="' + h(ia) + 'mm" height="' + h(ja) + 'mm" viewBox="0 0 ' + h(ia) + " " + h(ja) + '" font-family="' + K.FONTE + '" data-folha="' + ea.def.id + '" data-numero="' + i(la) + '">' +
"<title>" + i(la + " - " + ea.def.titulo + " - " + W) + "</title>" + '<rect x="0" y="0" width="' + h(ia) + '" height="' + h(ja) + '" fill="#fff"/>' + '<g data-corpo="1">' + ea.D.svg() + "</g>" + ga.svg() + "</svg>";
da.push({ id: ea.def.id, rotulo: ea.rotulo, numero: la, titulo: ea.def.titulo, formato: P, escala: ea.escala, svg: ma, caixas: ea.D.tb.concat(ga.tb), area: Q.area });
});
da.forEach(function (ea) { if (/NaN|undefined/.test(ea.svg)) J.push("Folha " + ea.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: da, avisos: J };
}
var G = { VERSAO: 1, gerar: F };
a.InfPontePranchas = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
