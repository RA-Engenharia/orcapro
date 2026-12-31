/*RA:3e2e1fe2962e589e8e6a29f8c7f3c098:1f23f03e3a29f569dbc9201e921338e2*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f(z) { return Array.isArray(z) ? z : []; }
function g(z) { return z == null ? "" : String(z); }
function h(z) { return typeof z === "number" && isFinite(z); }
function i(z) { return h(z) ? String(Math.round(z * 1000) / 1000) : "NaN"; }
function j(z) { return g(z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(z, A) { return z != null && h(Number(z)) ? (Math.round(Number(z) * Math.pow(10, A)) / Math.pow(10, A)).toFixed(A).replace(".", ",") : "—"; }
function l(z) { return ("0" + z).slice(-2); }
function m() { var z = new Date(); return l(z.getDate()) + "/" + l(z.getMonth() + 1) + "/" + z.getFullYear(); }
var n = "#c00000", o = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000], p = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
function q(z, A, B) {
var C = f(z.nos), D = f(z.trechos), E, F, G = { no: {}, tr: {} };
B = B || {};
for (E = 0; E < A.nos.length; E++) { var H = Infinity, I = -Infinity, J = 0; A.passos.forEach(function (Q, R) { var S = Q.pressao[E]; if (S == null) return; if (S < H) { H = S; J = R; } if (S > I) I = S; }); G.no[A.nos[E]] = { pMin: isFinite(H) ? H : null, pMax: isFinite(I) ? I : null, tPior: J, cota: C[E].cota, idx: E }; }
for (F = 0; F < A.trechos.length; F++) { var K = 0, L = 0, M = 0; A.passos.forEach(function (Q) { if (Math.abs(Q.vazao[F]) > K) K = Math.abs(Q.vazao[F]); if (Math.abs(Q.velocidade[F]) > L) L = Math.abs(Q.velocidade[F]); if (Q.gradiente[F] > M) M = Q.gradiente[F]; }); G.tr[A.trechos[F]] = { q: K, v: L, j: M, idx: F }; }
var N = a.InfRedeDim || (typeof require === "function" ? (function () { try { return require("./infrededim.js"); } catch (Q) { return null; } })() : null);
var O = B.pMax != null && B.pMax !== "" && h(Number(B.pMax)), P = O && N && N.pressaoMaxComFator ? N.pressaoMaxComFator(z, 0) : null;
Object.keys(G.no).forEach(function (Q) { var R = G.no[Q], S = C[R.idx]; R.pEstatica = P && P[Q] != null ? P[Q] : null; var T = O && (R.pEstatica != null ? R.pEstatica > Number(B.pMax) + 1e-9 : R.pMax > Number(B.pMax) + 1e-9); R.fora = (S.tipo === "juncao" || !S.tipo) && R.pMin != null && ((h(Number(B.pMin)) && B.pMin !== "" && B.pMin != null && R.pMin < Number(B.pMin)) || T); });
Object.keys(G.tr).forEach(function (Q) { var R = G.tr[Q]; R.fora = (B.velMax != null && B.velMax !== "" && h(Number(B.velMax)) && R.v > Number(B.velMax) + 1e-9) || (B.jMax != null && B.jMax !== "" && h(Number(B.jMax)) && R.j > Number(B.jMax) + 1e-9); });
return G;
}
function r(z, A, B, C) {
var D = f(z.trechos), E = A.passos[C], F = {}, G = [B], H = {}, I = B, J = 0, K = {};
f(z.nos).forEach(function (N) { K[N.id] = N.tipo; });
A.trechos.forEach(function (N, O) { F[N] = O; }); H[I] = 1;
while (J++ < 1000) {
if (K[I] && K[I] !== "juncao") break;
var L = null, M = 0;
D.forEach(function (N) { var O = E.vazao[F[N.id]], P = (N.para === I && O > 0) || (N.de === I && O < 0); if (P && Math.abs(O) > M) { M = Math.abs(O); L = N; } });
if (!L) break;
I = L.de === I ? L.para : L.de;
if (H[I]) break; H[I] = 1; G.push(I);
}
return G.reverse();
}
function s(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = z.d, F = E.modelo, G = z.R, H = D.area, I = e();
var J = f(F.nos), K = f(F.trechos), L = {};
J.forEach(function (ja, ka) { L[ja.id] = ka; });
A.texto(H.x + 4, H.y + 8, "PLANTA DA REDE DE ÁGUA" + (/REDE DE [AÁ]GUA/.test(g(E.nome).toUpperCase()) || !g(E.nome) ? "" : " — " + g(E.nome).toUpperCase()), C.titulo, { peso: 0.3 });
var M = H.x + 4, N = H.y + 16, O = H.w - 8, P = H.h - 16 - 24, Q = Infinity, R = -Infinity, S = Infinity, T = -Infinity;
J.forEach(function (ja) { if (ja.x < Q) Q = ja.x; if (ja.x > R) R = ja.x; if (ja.z < S) S = ja.z; if (ja.z > T) T = ja.z; });
var U = Math.max(R - Q, 1), V = Math.max(T - S, 1), W = o[o.length - 1], X;
for (X = 0; X < o.length; X++) if (U * 1000 / o[X] <= O - 50 && V * 1000 / o[X] <= P - 40) { W = o[X]; break; }
if (U * 1000 / W > O - 50 || V * 1000 / W > P - 40) z.avisos.push("A rede não cabe na planta nem na menor escala da serie (1:" + W + ").");
var Y = 1000 / W, Z = M + (O - U * Y) / 2, _ = N + (P - V * Y) / 2;
function $(ja, ka) { return [Z + (ja - Q) * Y, _ + (ka - S) * Y]; }
var aa = [M, N, M + O, N + P];
A.ret(M, N, O, P, "MET-TABELA");
if (E.S && E.S.ok && I && I.curvas) {
var ba = Math.max(0.5, Math.round((E.S.zmax - E.S.zmin) / 20 * 2) / 2 || 1), ca = b("InfTerraPranchas", "./infterrapranchas.js");
var da = A.sg ? A.sg.length : -1;
try { I.curvas(E.S, ba).forEach(function (ja) { var ka = ja.pts.map(function (la) { return $(la[0], la[1]); }); (ca && ca.recortar ? ca.recortar(ka, aa) : [ka]).forEach(function (la) { A.poli(la, ja.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); z.passoCurvas = ba; } catch (ja) { z.avisos.push("Curvas de nivel não desenhadas: " + (ja && ja.message ? ja.message : ja)); }
if (da >= 0 && A.sg && A.sg.length >= da) A.sg.length = da;
}
var ea = [];
K.forEach(function (ja) {
var ka = J[L[ja.de]], la = J[L[ja.para]]; if (!ka || !la) return;
var ma = $(ka.x, ka.z), na = $(la.x, la.z), oa = G.tr[ja.id], pa = oa && oa.fora;
var qa = ja.tipo === "bomba" || ja.tipo === "valvula" ? "MET-SECUNDARIO" : (pa ? "MET-PEND" : "MET-PRINCIPAL");
A.linha(ma[0], ma[1], na[0], na[1], qa);
var ra = (ma[0] + na[0]) / 2, sa = (ma[1] + na[1]) / 2, ta = na[0] - ma[0], ua = na[1] - ma[1], va = Math.sqrt(ta * ta + ua * ua) || 1, wa = -ua / va, xa = ta / va;
var ya = ja.tipo === "bomba" ? "BOMBA " + ja.id : (ja.tipo === "valvula" ? "PRV " + ja.id : "DN " + k(ja.diam, 0) + " · " + k(ja.comp, 1) + " m");
ea.push({ pref: [ra + wa * 2.4, sa + xa * 2.4], t: ya, pend: pa });
if (ja.tipo === "tubo") { var za = 2.2, Aa = ta / va, Ba = ua / va, Ca = oa ? oa.idx : null;
var Da = Ca != null ? (z.d.sim.passos[z.tPico] ? z.d.sim.passos[z.tPico].vazao[Ca] : 0) : 0, Ea = Da >= 0 ? 1 : -1;
if (va > 12) { A.linha(ra - Aa * za * Ea * 0.6, sa - Ba * za * Ea * 0.6, ra + Aa * za * Ea * 0.6, sa + Ba * za * Ea * 0.6, "MET-FINA"); A.linha(ra + Aa * za * Ea * 0.6, sa + Ba * za * Ea * 0.6, ra + Aa * za * Ea * 0.6 - (Aa + wa * 0.6) * 1.3 * Ea, sa + Ba * za * Ea * 0.6 - (Ba + xa * 0.6) * 1.3 * Ea, "MET-FINA"); A.linha(ra + Aa * za * Ea * 0.6, sa + Ba * za * Ea * 0.6, ra + Aa * za * Ea * 0.6 - (Aa - wa * 0.6) * 1.3 * Ea, sa + Ba * za * Ea * 0.6 - (Ba - xa * 0.6) * 1.3 * Ea, "MET-FINA"); }
}
});
var fa = [];
J.forEach(function (ja) {
var ka = $(ja.x, ja.z), la = G.no[ja.id], ma = ja.tipo && ja.tipo !== "juncao";
if (ma) { A.ret(ka[0] - 2.2, ka[1] - 2.2, 4.4, 4.4, "MET-PRINCIPAL"); A.circ(ka[0], ka[1], 1.2, "MET-PRINCIPAL"); }
else A.circ(ka[0], ka[1], 1.1, la && la.fora ? "MET-PEND" : "MET-PRINCIPAL");
var na = ja.id + (ma ? (ja.tipo === "tanque" ? " (TANQUE)" : " (RESERV.)") : ""), oa = ma ? "CARGA " + k(ja.tipo === "tanque" ? ja.cota + ja.nivelIni : ja.carga, 2) : "COTA " + k(ja.cota, 2) + " · P " + k(la && la.pMin, 1);
fa.push({ pref: [ka[0] + 2.5, ka[1] - 3.6], t: na, pend: false }); fa.push({ pref: [ka[0] + 2.5, ka[1] + 3.4], t: oa, pend: la && la.fora });
});
ea.concat(fa).forEach(function (ja) { A.textoLivre(ja.pref, ja.t, C.nota * 0.8, [M + 1, N + 1, M + O - 1, N + P - 1], { passo: 0.6, cor: ja.pend ? n : undefined }); });
var ga = M + O - 14, ha = N + 22; A.linha(ga, ha, ga, ha - 14, "MET-PRINCIPAL"); A.linha(ga, ha - 14, ga - 2, ha - 9, "MET-PRINCIPAL"); A.linha(ga, ha - 14, ga + 2, ha - 9, "MET-PRINCIPAL"); A.texto(ga, ha + 5, "N", C.nota, { al: "C" });
var ia = N + P + 6;
A.texto(M, ia, "ESCALA 1:" + W + " · COTAS E COMPRIMENTOS EM METROS · P = PRESSÃO MÍNIMA DO PERÍODO (mca) · SETA = SENTIDO DA VAZÃO NA HORA DE MAIOR CONSUMO", C.nota * 0.9, {});
A.texto(M, ia + 7, "TRAÇO CHEIO = DENTRO DO CRITÉRIO · TRAÇO VERMELHO TRACEJADO = NÓ OU TRECHO FORA DO CRITÉRIO INFORMADO · CURVAS DE NÍVEL DO TERRENO EM CINZA", C.nota * 0.9, {});
return { escala: "1:" + W };
}
function t(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = z.d, F = E.modelo, G = z.R, H = E.sim, I = D.area, J = f(F.nos), K = {}, L = f(F.trechos), M, N;
J.forEach(function (sa, ta) { K[sa.id] = ta; });
var O = z.caminho, P = H.passos[z.tCaminho];
A.texto(I.x + 4, I.y + 8, "PERFIL DO CAMINHO " + O[0] + " → " + O[O.length - 1] + " — LINHA PIEZOMÉTRICA NA HORA DE MENOR PRESSÃO", C.titulo, { peso: 0.3 });
var Q = [], R = [0];
for (M = 0; M + 1 < O.length; M++) {
var S = J[K[O[M]]], T = J[K[O[M + 1]]], U = L.filter(function (sa) { return (sa.de === O[M] && sa.para === O[M + 1]) || (sa.para === O[M] && sa.de === O[M + 1]); })[0];
var V = Math.sqrt((T.x - S.x) * (T.x - S.x) + (T.z - S.z) * (T.z - S.z)); Q.push({ a: S, b: T, t: U, dh: V }); R.push(R[M] + V);
}
var W = R[R.length - 1] || 1, X = I.x + 34, Y = I.w - 34 - 8, Z = I.y + 16, _ = 140;
var $ = o[o.length - 1], aa = typeof E.terreno === "function" ? E.terreno : null, ba = h(Number(E.prof)) ? Number(E.prof) : null;
for (M = 0; M < o.length; M++) if (W * 1000 / o[M] <= Y) { $ = o[M]; break; }
var ca = 1000 / $, da = [], ea = Infinity, fa = -Infinity;
Q.forEach(function (sa, ta) {
var ua = Math.max(2, Math.ceil(sa.dh / Math.max(1, sa.dh / 40)));
for (var va = 0; va <= ua; va++) { var wa = va / ua, xa = sa.a.x + (sa.b.x - sa.a.x) * wa, ya = sa.a.z + (sa.b.z - sa.a.z) * wa, za = aa ? aa(xa, ya) : (sa.a.cota + (sa.b.cota - sa.a.cota) * wa); if (za == null) za = sa.a.cota + (sa.b.cota - sa.a.cota) * wa; da.push({ s: R[ta] + sa.dh * wa, y: za }); if (za < ea) ea = za; if (za > fa) fa = za; }
});
O.forEach(function (sa, ta) { var ua = P.carga[K[sa]]; if (ua != null) { if (ua > fa) fa = ua; if (ua < ea) ea = ua; } if (ba != null && da.length) { var va = J[K[sa]].cota - ba; if (va < ea) ea = va; } });
ea = Math.floor(ea - 1); fa = Math.ceil(fa + 1);
var ga = p[p.length - 1]; for (M = 0; M < p.length; M++) if ((fa - ea) * 1000 / p[M] <= _ - 10) { ga = p[M]; break; }
var ha = 1000 / ga;
function ia(sa, ta) { return [X + sa * ca, Z + _ - 5 - (ta - ea) * ha]; }
A.ret(X, Z, Y, _, "MET-TABELA");
var ja = Math.max(1, Math.ceil((fa - ea) / 8)); for (var ka = ea; ka <= fa; ka += ja) { var la = ia(0, ka); A.linha(X - 2, la[1], X, la[1], "MET-FINA"); A.texto(X - 3, la[1], k(ka, 0), C.nota * 0.8, { al: "D", meio: true }); }
A.poli(da.map(function (sa) { return ia(sa.s, sa.y); }), "MET-CONTEXTO", false);
if (ba != null) A.poli(da.map(function (sa) { return ia(sa.s, sa.y - ba); }), "MET-SECUNDARIO", false);
var ma = O.map(function (sa, ta) { var ua = P.carga[K[sa]]; return ua == null ? null : ia(R[ta], ua); }).filter(function (sa) { return sa; });
if (ma.length > 1) A.poli(ma, "MET-PRINCIPAL", false);
O.forEach(function (sa, ta) {
var ua = X + R[ta] * ca, va = P.carga[K[sa]], wa = da.filter(function (xa) { return Math.abs(xa.s - R[ta]) < 1e-6; })[0];
A.linha(ua, Z + 1, ua, Z + _ - 1, "MET-FINA");
if (va != null) A.circ(ua, ia(0, va)[1], 0.9, "MET-PRINCIPAL");
A.textoLivre([ua, Z + 6 + (ta % 3) * 5], sa, C.nota * 0.85, [ua - 14, Z + 2, ua + 14, Z + _ - 2], { passo: 0.6 });
});
var na = Z + _ + 8, oa = Math.min(40, Math.max(22, (I.w - 8 - 66) / Math.max(O.length, 1))), pa = [{ t: "NÓ", w: 66 }].concat(O.map(function (sa) { return { t: sa, w: oa }; }));
function qa(sa, ta) { return [sa].concat(O.map(function (ua, va) { return ta(ua, va); })); }
var ra = [
qa("DISTÂNCIA ACUMULADA (m)", function (sa, ta) { return k(R[ta], 1); }),
qa("COTA DO TERRENO (m)", function (sa) { return k(J[K[sa]].cota, 2); }),
qa("COTA DA GERATRIZ INFERIOR DA VALA (m)", function (sa) { return ba != null ? k(J[K[sa]].cota - ba, 2) : "—"; }),
qa("COTA PIEZOMÉTRICA (m)", function (sa) { var ta = P.carga[K[sa]]; return ta == null ? "—" : k(ta, 2); }),
qa("PRESSÃO NO INSTANTE (mca)", function (sa) { var ta = P.pressao[K[sa]]; return ta == null ? "—" : k(ta, 2); }),
qa("PRESSÃO MÍN. / MÁX. DO PERÍODO (mca)", function (sa) { var ta = G.no[sa]; return ta && ta.pMin != null ? k(ta.pMin, 1) + " / " + k(ta.pMax, 1) : "—"; }),
["TRECHO ATÉ O PRÓXIMO: DN (mm) · L (m)"].concat(O.map(function (sa, ta) { var ua = Q[ta]; if (!ua || !ua.t) return ""; var va = G.tr[ua.t.id]; return "DN " + k(ua.t.diam, 0) + " · " + k(ua.t.comp, 0) + " m"; })),
["VAZÃO (L/s) · VELOCIDADE (m/s)"].concat(O.map(function (sa, ta) { var ua = Q[ta]; if (!ua || !ua.t) return ""; var va = G.tr[ua.t.id]; return k(Math.abs(P.vazao[va.idx]), 2) + " · " + k(Math.abs(P.velocidade[va.idx]), 2); }))
];
A.tabela(I.x + 4, na, pa, ra, { fs: C.nota * 0.8, fsc: C.nota * 0.8, hl: 5.2 });
A.texto(I.x + 4, Z + _ + 3.5, "ESCALA H 1:" + $ + " · V 1:" + ga + " (EXAGERO VERTICAL " + k($ / ga, 0) + "×) · LINHA CHEIA = LINHA PIEZOMÉTRICA · LINHA FINA CINZA = TERRENO · TRACEJADA = FUNDO DA VALA", C.nota * 0.85, {});
return { escala: "H 1:" + $ + " V 1:" + ga };
}
function u(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = D.area, F = E.y + 10, G = z.pagina;
A.texto(E.x + 4, F, "QUADROS DA REDE — " + G.titulo + (G.n > 1 ? " (" + G.i + "/" + G.n + ")" : ""), C.titulo, { peso: 0.3 }); F += 8;
var H = A.tabela(E.x + 4, F, G.cols, G.linhas, { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 });
return { escala: "—" };
}
function v(z, A, B) {
var C = z.modelo, D = f(C.nos), E = f(C.trechos), F = z.sim, G = [], H = 34;
function I(L, M, N) { var O = Math.max(1, Math.ceil(N.length / H)), P; for (P = 0; P < O; P++) G.push({ titulo: L, cols: M, linhas: N.slice(P * H, (P + 1) * H), i: P + 1, n: O }); }
var J = D.map(function (L) { var M = A.no[L.id]; return [L.id, L.tipo === "tanque" ? "TANQUE" : (L.tipo === "reservatorio" ? "RESERVATÓRIO" : "JUNÇÃO"), k(L.cota, 2), L.tipo && L.tipo !== "juncao" ? "—" : k(L.demanda, 3), M && M.pMin != null ? k(M.pMin, 2) : "—", M && M.pMax != null ? k(M.pMax, 2) : "—", M && M.pMin != null ? k(F.passos[M.tPior].t / 3600, 1) + " h" : "—", M && M.fora ? "FORA DO CRITÉRIO" : ""]; });
I("NÓS (PRESSÃO = ENVELOPE DO PERÍODO)", [{ t: "NÓ", w: 24 }, { t: "TIPO", w: 30 }, { t: "COTA (m)", w: 24 }, { t: "DEMANDA BASE (L/s)", w: 36 }, { t: "P MÍN. (mca)", w: 26 }, { t: "P MÁX. (mca)", w: 26 }, { t: "HORA DA P MÍN.", w: 30 }, { t: "SITUAÇÃO", w: 40 }], J);
var K = E.map(function (L) { var M = A.tr[L.id]; return [L.id, L.de, L.para, L.tipo === "bomba" ? "BOMBA" : (L.tipo === "valvula" ? "VÁLVULA " + (L.valvTipo || "") : "TUBO"), L.material || "—", L.tipo === "tubo" || L.tipo === "valvula" ? k(L.diam, 0) : "—", L.tipo === "tubo" ? k(L.comp, 1) : "—", L.tipo === "tubo" ? k(L.rug, L.rug < 5 ? 3 : 0) : "—", k(M.q, 2), k(M.v, 2), L.tipo === "tubo" ? k(M.j, 2) : "—", M.fora ? "V > MÁX." : ""]; });
I("TRECHOS (VAZÃO E VELOCIDADE MÁXIMAS DO PERÍODO)", [{ t: "TRECHO", w: 22 }, { t: "DE", w: 20 }, { t: "PARA", w: 20 }, { t: "TIPO", w: 28 }, { t: "MATERIAL", w: 26 }, { t: "DN (mm)", w: 20 }, { t: "L (m)", w: 20 }, { t: "RUG.", w: 18 }, { t: "Q MÁX. (L/s)", w: 26 }, { t: "V MÁX. (m/s)", w: 24 }, { t: "J (m/km)", w: 20 }, { t: "SITUAÇÃO", w: 24 }], K);
if (z.qto && f(z.qto.itens).length) I("QUANTITATIVOS (CHAVE ESTÁVEL · CÓDIGO SÓ COM CANDIDATO ÚNICO)", [{ t: "CHAVE", w: 56 }, { t: "DESCRIÇÃO", w: 120 }, { t: "UN", w: 14 }, { t: "QUANT.", w: 24 }, { t: "SITUAÇÃO", w: 28 }, { t: "CÓDIGO", w: 22 }],
z.qto.itens.map(function (L) { return [L.chave, L.descricao, L.un, k(L.qtd, 2), L.status || "PENDENTE", L.codigo || "—"]; }));
return G;
}
function w(z, A, B) {
var C = [], D = z.criterio || {}, E = a.InfRedeTabelas || b("InfRedeTabelas", "./infredetabelas.js");
(E ? E.pendenciasCriterio(D) : []).forEach(function (F) { C.push({ t: F, cor: n }); });
f(z.sim && z.sim.avisos).concat(f(B.avisos), f(z.pendencias)).forEach(function (F) { C.push({ t: F, cor: n }); });
if (!(z.terreno || (z.S && z.S.ok))) C.push({ t: "Sem superficie de terreno: cotas dos nos vem do modelo; perfil sem terreno amostrado.", cor: n });
if (!(h(Number(z.prof)))) C.push({ t: "Profundidade de assentamento não informada: geratriz da vala não desenhada.", cor: n });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Rede resolvida pelo Método do Gradiente Global (Todini e Pilati, 1988; o mesmo algoritmo do EPANET 2.2), com perda de carga " + (z.modelo.opcoes && z.modelo.opcoes.formula === "DW" ? "Darcy-Weisbach (fator de atrito de Swamee-Jain)" : "Hazen-Williams") + ". Período simulado de " + k((z.modelo.opcoes || {}).duracao || 0, 0) + " h.",
"Pressão = carga hidráulica - cota do terreno no nó, em metros de coluna de água (mca). Valores de pressão nas pranchas: mínimo e máximo do período.",
"Cotas, comprimentos e diâmetros em metros e milímetros; vazões em L/s; velocidades em m/s. Diâmetro = interno nominal da lista de projeto (conferir com o catálogo do fabricante).",
"Critérios de pressão, velocidade e diâmetro: informados pelo projetista, com a fonte registrada no memorial; nenhum valor de norma foi assumido pelo programa.",
"Escalas declaradas em cada folha. Traço vermelho tracejado = nó ou trecho fora do critério informado." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: C.length ? C : ["Sem pendencias registradas."] }
];
}
function x(z, A) {
A = A || {};
var B = [], C = c(), D = d();
if (!C || !D || !D.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
if (!z || !z.modelo || !z.sim || !z.sim.ok || !f(z.sim.passos).length) return { ok: false, folhas: [], avisos: ["Sem resultado de calculo da rede: calcule antes de gerar as pranchas."] };
var E = z.modelo, F = z.sim, G = q(E, F, z.criterio), H = "A1", I = D.geometria(H, "paisagem", "RA"), J = C.estilo(A.padrao), K = C.Desenho;
var L = 0, M = -1; F.passos.forEach(function (ba, ca) { var da = 0; ba.demanda.forEach(function (ea, fa) { if (ea > 0) da += ea; }); if (da > M) { M = da; L = ca; } });
var N = f(z.caminho).length >= 2 ? z.caminho.map(String) : null, O = L, P = null;
if (!N) {
Object.keys(G.no).forEach(function (ba) { var ca = f(E.nos)[G.no[ba].idx]; if ((ca.tipo === "juncao" || !ca.tipo) && G.no[ba].pMin != null && (!P || G.no[ba].pMin < G.no[P].pMin)) P = ba; });
if (P) { O = G.no[P].tPior; N = r(E, F, P, O); }
}
if (!N || N.length < 2) { B.push("Não foi possivel montar um caminho para o perfil."); N = null; }
var Q = v(z, G, A);
var R = [{ id: "planta", titulo: "PLANTA DA REDE DE ÁGUA", fn: function (ba) { return s(Object.assign({}, ba, { R: G, tPico: L, avisos: B })); } }];
if (N) R.push({ id: "perfil", titulo: "PERFIL DO CAMINHO", fn: function (ba) { return t(Object.assign({}, ba, { R: G, caminho: N, tCaminho: O, avisos: B })); } });
Q.forEach(function (ba, ca) { R.push({ id: "quadro" + (ca + 1), titulo: "QUADROS DA REDE", fn: function (da) { return u(Object.assign({}, da, { pagina: ba })); } }); });
var S = g(A.codigo).trim() || "REDE", T = (g(A.revisao).trim() || "R00").toUpperCase(), U = g(A.data).trim() || m(), V = T.replace(/^R/i, "") || "00";
var W = A.empresa, X = W && typeof W === "object" ? W : null, Y = R.length, Z = [];
R.forEach(function (ba, ca) {
var da = new K(J, null), ea = { D: da, E: J, geo: I, d: z, opcoes: A }, fa = {};
try { fa = ba.fn(ea) || {}; } catch (ga) { B.push("Folha " + l(ca + 1) + " (" + ba.titulo + "): " + (ga && ga.message ? ga.message : ga)); da.texto(I.area.x + 10, I.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ga && ga.message ? ga.message : ga), J.T.nota, {}); }
Z.push({ def: ba, D: da, escala: fa.escala || "INDICADA", rotulo: l(ca + 1) });
});
var _ = w(z, A, { avisos: B });
var $ = D.normalizar({ id: "rede", nome: "Rede de agua", formato: H, orientacao: "paisagem", origem: "rede",
carimbo: { modelo: "RA", empresa: X ? "" : g(W), responsavel: g(A.responsavel), registro: g(A.registro), titulo: g(A.tituloProfissional), obra: g(A.obra), proprietario: g(A.proprietario),
contratante: g(A.contratante), local: g(A.local), codigo: S, data: U, revisoes: [[V, g(A.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DA REDE DE ÁGUA", U]] },
folhas: Z.map(function (ba, ca) { return { id: ba.def.id, n: ca + 1, conteudo: ba.def.titulo, escala: ba.escala, numero: S + " " + T }; }) });
var aa = [];
Z.forEach(function (ba, ca) {
var da = new K(J, null), ea = $.folhas[ca], fa = I.papel.w, ga = I.papel.h, ha = I.moldura;
da.ret(ha.x, ha.y, ha.w, ha.h, "MET-MOLDURA");
if (!C.colunaNotas(da, I, _) && ca === 0) B.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
C.carimbo(da, $, ea, I, X, A.logo || null, ba.rotulo + "/" + l(Y));
var ia = S + "-AGU-" + ba.rotulo;
var ja = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(fa) + 'mm" height="' + i(ga) + 'mm" viewBox="0 0 ' + i(fa) + " " + i(ga) + '" font-family="' + C.FONTE + '" data-folha="' + ba.def.id + '" data-numero="' + j(ia) + '">' +
"<title>" + j(ia + " - " + ba.def.titulo + " - " + T) + "</title>" + '<rect x="0" y="0" width="' + i(fa) + '" height="' + i(ga) + '" fill="#fff"/>' + '<g data-corpo="1">' + ba.D.svg() + "</g>" + da.svg() + "</svg>";
aa.push({ id: ba.def.id, rotulo: ba.rotulo, numero: ia, titulo: ba.def.titulo, formato: H, escala: ba.escala, svg: ja, caixas: ba.D.tb.concat(da.tb), area: I.area });
});
aa.forEach(function (ba) { if (/NaN|undefined/.test(ba.svg)) B.push("Folha " + ba.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: aa, avisos: B, caminho: N, resumo: G };
}
var y = { VERSAO: 1, gerar: x, resumo: q, caminhoAte: r };
a.InfRedePranchas = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
