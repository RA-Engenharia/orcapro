/*RA:7980ebf5e41a01975363b8fcc73ad5d9:8e4b8ec0d468a991cfe3a82334013658*/
(function (a) {
"use strict";
function b(A, B) { return a[A] || (typeof require === "function" ? require("./" + B) : null); }
var c = b("MadT5", "madt5.js"), d = b("MadT5Calc", "madt5calc.js"), e = c._util, f = e.br, g = e.copia, h = e.norm, i = e.hyp, j = e.rd;
function k() { return { MM: b("MadMateriais", "madmateriais.js"), ML: b("MadLig", "madligacoes.js"), MD: b("MadDim", "maddim7190.js"), L3: b("MadT3Lig", "madt3lig.js") }; }
var l = c.FOLGA, m = 0.008;
function n(A, B, C, D, E, F) {
var G = B.d || 0.012, H = G + 0.0035, I = G + 0.0015, J = B.nc || 1, K = C * D * A.fy * 1e3 / A.gamaA1, L = C * Math.max(0.001, D - J * H), M = L * A.fu * 1e3 / 1.35;
var N = B.a1 || (5 * G), O = B.a3 || (7 * G), P = Math.max(0.001, Math.min(N - I, O - I / 2)), Q = Math.min(1.2 * P * C, 2.4 * G * C) * A.fu * 1e3 / 1.35, R = (B.Fmax || 0) * (F > 0 ? E / F : 1);
var S = E / K, T = E / M, U = R / Q, V = Math.max(S, T, U);
return { Rd: Math.min(K, M), Rd_bruta: K, Rd_liquida: M, Rd_esmagamento_por_pino: Q, eta_bruta: S, eta_liquida: T, eta_esmagamento: U, eta: V, ok: V <= 1 + 1e-9, t_mm: Math.round(C * 1000), largura_mm: Math.round(D * 1000), furo_mm: H * 1000, F_pino_aco: R,
passos: ["Chapa " + f(C * 1000, 0) + " × " + f(D * 1000, 0) + " mm (NBR 8800): bruta N,Rd = t·h·fy/γa1 = " + f(K) + " kN → η = " + f(S, 3) + "; LÍQUIDA Ae·fu/γa2 = " + f(L * 1e4, 2) + " cm² × " + f(A.fu, 0) + " MPa / 1,35 = " + f(M) + " kN (" + J + " furo(s) de Ø" + f(H * 1000, 1) + " mm na seção) → η = " + f(T, 3) + "; ESMAGAMENTO por pino (lf = " + f(P * 1000, 0) + " mm) mín(1,2·lf·t·fu; 2,4·d·t·fu)/1,35 = " + f(Q) + " kN, pino mais carregado " + f(R) + " kN → η = " + f(U, 3) + "."] };
}
function o(A, B, C, D, E, F, G, H, I) {
var J = [0.016, 0.012, 0.010], K = null, L, M;
function N(S, T) { return function (U) { return A.chapaInterna(S, T, U, B.rhok, B.fu, B.k90Tipo); }; }
for (L = 0; L < J.length; L++) for (M = 2; M >= 1; M--) {
var O = J[L], P = (G - I) / 2, Q = M === 1 ? 0 : H / 2 - 4 * O, R;
if (M === 2 && Q <= 0) continue; if (M === 2 && 2 * Q < A.bordas(O, Math.PI / 2, B.pinoTipo).a2 - 1e-9) continue;
R = A.dimGrupo({ nome: C + " (pinos Ø" + Math.round(O * 1000) + ", " + M + " coluna" + (M > 1 ? "s" : "") + ")", cap: N(O, P), nc: M, a: Q, d: O, M: F || 0, N: D, H: E || 0, nrMax: 16, nrMin: 2, kmod: B.kmod, gLig: B.gLig, pinoTipo: B.pinoTipo, tMadeira: P });
if (R.ok) { R.chapa = I; R.M_kNm = F || 0; return R; }
if (!K || (R.d || 0) > (K.d || 0)) K = R;
}
return K || { nome: C, ok: false, eta: Infinity, passos: [C + ": peça estreita demais para a chapa (b = " + f(G * 100, 0) + " cm)."] };
}
function p(A, B, C, D, E, F, G, H, I) {
var J = o(A, B, C, E, G, 0, H.b, H.h, m), K = Math.max(0.03, H.h - 0.05), L = Math.sqrt(D * D + F * F), M = n(B, J, m, K, L, Math.sqrt(E * E + G * G));
var N = { pinos: J, chapa: M, F_d: D, F_eq: E, S_d: F, S_eq: G, ok: J.ok && M.ok, eta: Math.max(J.eta, M.eta), passos: J.passos.concat(M.passos) };
if (I) Object.keys(I).forEach(function (O) { N[O] = I[O]; }); return N;
}
function q(A, B, C, D, E, F) {
var G = A.fendilhamentoF90Rk(D.b, E, D.h), H = G * B.kmod / B.gLig, I = C / H, J = { F90_Rk: G, F90_Rd: H, F_perp: C, he: E, eta: I, ok: I <= 1 + 1e-9, reforco: null };
if (!J.ok) { var K = A.reforcoTracaoNormal({ F: C, he_h: E / D.h, Rax_d: F, minimo: 2 }); J.reforco = K; J.ok = K.ok; J.eta = K.eta; J.passos = ["Fendilhamento: F,90,Rd = " + f(H) + " kN < " + f(C) + " kN → REFORÇO com " + K.parafusos + " parafusos de rosca total (Ft,90 = " + f(K.Ft90_d) + " kN; Rax,d = " + f(F) + " kN)."]; }
else J.passos = ["Fendilhamento: F,90,Rd = " + f(H) + " kN ≥ " + f(C) + " kN → η = " + f(I, 3) + "."];
return J;
}
function r(A, B) {
var C = k().L3, D = A.membros.map(function (M) { var N = {}; Object.keys(M).forEach(function (O) { N[O] = M[O]; }); N.eixo0 = M.p0.slice(); N.eixo1 = M.p1.slice(); return N; }), E = [], F = A.info;
function G(M) { return B[M] || { b: 0.1, h: 0.1 }; }
function H(M, N, O) { var P = G(M.g); return C.caixa(N || M.p0, O || M.p1, c.upDe(M), P.b, P.h); }
function I(M, N) { var O = [N[0] - M[0], N[1] - M[1], N[2] - M[2]], P = Math.sqrt(O[0] * O[0] + O[1] * O[1] + O[2] * O[2]); return [O[0] / P, O[1] / P, O[2] / P]; }
function J(M) { var N = M.hospede === "VP" ? D.filter(function (O) { return O.g === "VP" && Math.abs(O.linha - M.linha) < 1e-6; })[0] : D.filter(function (O) { return O.g === "VS" && Math.abs(O.z - M.zP) < 1e-6; })[0]; return N; }
D.filter(function (M) { return M.g === "MF"; }).forEach(function (M) {
var N = D.filter(function (_) { return _.g === "P" && Math.abs(_.linha - M.linha) < 1e-6 && Math.abs(_.p0[1] - M.zP) < 1e-6; })[0], O = J(M); if (!N || !O) return;
var P = I(M.eixo0, M.eixo1), Q = h(M.eixo0, M.eixo1), R = H(N), S = H(O), T = 0, U = 0, V, W = 0, X = 0;
function Y(_, $) {
var aa = H(M, [M.eixo0[0] + P[0] * _, M.eixo0[1] + P[1] * _, M.eixo0[2] + P[2] * _], [M.eixo1[0] - P[0] * $, M.eixo1[1] - P[1] * $, M.eixo1[2] - P[2] * $]), ba = Q - _ - $;
var ca = (M.pilarEm[0] - R.c[0]) * R.e[0][0] + (M.pilarEm[1] - R.c[1]) * R.e[0][1] + (M.pilarEm[2] - R.c[2]) * R.e[0][2], da = (M.vigaEm[0] - S.c[0]) * S.e[0][0] + (M.vigaEm[1] - S.c[1]) * S.e[0][1] + (M.vigaEm[2] - S.c[2]) * S.e[0][2];
return { dP: C.distCaixas(aa, R, [-ba / 2, -ba / 2 + 0.45], [ca - 0.4, ca + 0.4], 0.004), dH: C.distCaixas(aa, S, [ba / 2 - 0.45, ba / 2], [da - 0.4, da + 0.4], 0.004), L: ba };
}
for (V = 0; V < 200; V++) { var Z = Y(T, U); W = Z.dP; X = Z.dH; if (Z.dP < l + 0.0004) T += 0.004; if (Z.dH < l + 0.0004) U += 0.004; if (Z.dP >= l + 0.0004 && Z.dH >= l + 0.0004) break; if (Q - T - U < 0.3) break; }
M.p0 = [M.eixo0[0] + P[0] * T, M.eixo0[1] + P[1] * T, M.eixo0[2] + P[2] * T].map(function (_) { return j(_, 4); }); M.p1 = [M.eixo1[0] - P[0] * U, M.eixo1[1] - P[1] * U, M.eixo1[2] - P[2] * U].map(function (_) { return j(_, 4); });
M.bisel = { tipo: "mao-francesa", aparo: [j(T, 4), j(U, 4)] }; M.folga = { pilar: W, viga: X };
E.push({ peca: M.id, contra: "pilar " + N.id, folga_mm: W * 1000 }); E.push({ peca: M.id, contra: (M.hospede === "VP" ? "viga principal " : "caibro ") + O.id, folga_mm: X * 1000 });
});
var K = E.map(function (M) { return M.folga_mm; }), L = 0; D.forEach(function (M) { if (M.bisel) L = Math.max(L, M.bisel.aparo[0], M.bisel.aparo[1]); });
return { membros: D, folgas: E, resumo: { n: E.length, minimo_mm: K.length ? Math.min.apply(null, K) : null, aparoMax_m: L } };
}
var s = [[0.010, 58], [0.012, 84.3], [0.016, 157], [0.020, 245]];
function t(A, B) { return Math.ceil((Math.max(A.b, A.h) + 0.12) * 100) / 100; }
function u(A) {
var B = function (I) { return Math.round(I[0] * 1000) + "," + Math.round(I[1] * 1000) + "," + Math.round(I[2] * 1000); }, C = A.filter(function (I) { return I.g === "MF"; }), D = A.filter(function (I) { return I.g === "P"; }), E = A.filter(function (I) { return I.g === "VS"; }), F = A.filter(function (I) { return I.g === "VP"; });
var G = {}; C.forEach(function (I) { G[B(I.eixo0 || I.p0)] = (G[B(I.eixo0 || I.p0)] || 0) + 1; });
var H = 0; E.forEach(function (I) { F.forEach(function (J) { var K = I.z; if (K >= J.p0[1] - 1e-6 && K <= J.p1[1] + 1e-6 && I.p0[0] <= J.linha + 1e-6 && I.p1[0] >= J.linha - 1e-6) H++; }); });
return { nosMFPilar: Object.keys(G).length, pontasMF: 2 * C.length, cabecas: D.length, bases: D.length, caibroVP: H, caibroParede: E.filter(function (I) { return I.parede; }).length, mfNaViga: C.filter(function (I) { return I.hospede === "VP"; }).length, mfNoCaibro: C.filter(function (I) { return I.hospede === "VS"; }).length };
}
function v(A, B, C, D, E) {
var F = k(), G = F.ML, H = F.MM, I = H.classe2022(A.classe), J = d.perfilFn(A), K = D.info, L = C.nosForca, M = E ? E.membros : D.membros;
var N = { kmod: C.kmodRef, kmod1: C.kmod1Ref, kmod2: C.kmod2Ref, rhok: I.rhok, k90Tipo: I.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, O = G.cfg(N), P = { tipologia: "T5", ligacoes: {}, verificacoes: [], avisos: [], cfg: { kmod: O.kmod, rhok: O.rhok, gLig: O.gLig } };
var Q = G.PARAFUSOS["WT-T-8,2"], R = G.roscaRaxd({ Rk_ref: Q.RaxK_cruzado150, lefRef: Q.lefRef, lefA: Q.lefRef * 0.8, lefB: Q.lefRef * 0.8, kmod: O.kmod }).Rd, S = u(M);
var T = function (Aa) { return Math.max(0.05, Aa || 0); };
P.ligacoes.mfPilarBarra = p(G, O, "mão-francesa (ponta no pilar)", T(L.mf.N), T(L.mf.NEq), 0.05, 0.05, B.MF, { descricao: "Ponta da mão-francesa no pilar: chapa interna t = 8 mm + pinos inox na barra; a ponta é aparada (folga ≥ 10 mm do pilar) e a carga passa SÓ por chapa e pinos." });
P.ligacoes.mfPilarNo = p(G, O, "pilar no nó das mãos-francesas (resultante do nó)", T(L.pilarMF.Nax), T(L.pilarMF.NaxEq), T(L.pilarMF.Ntr), T(L.pilarMF.NtrEq), B.P, { descricao: "UMA chapa em cruz por nó do pilar (as mãos-francesas dos dois planos chegam ao mesmo ponto): grupo de pinos no pilar para a resultante vetorial das barras do nó (axial e transversal).", barrasPorNo: "até 4" });
["VP", "VS"].forEach(function (Aa) {
var Ba = Aa === "VP" ? "mfViga" : "mfCaibro", Ca = M.some(function (Ea) { return Ea.g === "MF" && Ea.hospede === Aa; }); if (!Ca) return;
var Da = p(G, O, "mão-francesa na " + (Aa === "VP" ? "viga principal" : "viga secundária (caibro)"), T(L.mfViga.ax), T(L.mfViga.axEq), T(L.mfViga.tr), T(L.mfViga.trEq), B[Aa], { descricao: "Nó da mão-francesa na " + (Aa === "VP" ? "viga principal" : "viga secundária") + ": chapa interna + pinos na peça hospedeira (componente axial e transversal da força da barra)." });
Da.f90 = q(G, O, T(L.mfViga.trEq), B[Aa], B[Aa].h / 2, R); Da.ok = Da.ok && Da.f90.ok; Da.eta = Math.max(Da.eta, Da.f90.eta); Da.passos = Da.passos.concat(Da.f90.passos); P.ligacoes[Ba] = Da;
});
var U = L.cabeca, V = o(G, O, "cabeça do pilar (grupo no pilar)", T(U.NtEq), T(U.SEq), 0, B.P.b, B.P.h, m), W = o(G, O, "cabeça do pilar (grupo na viga principal, ⊥ às fibras)", 0, i(T(U.NtEq), T(U.SEq)), 0, B.VP.b, B.VP.h, m);
var X = n(O, V, m, Math.max(0.03, B.P.h - 0.05), i(T(U.Nt), T(U.S)), i(T(U.NtEq), T(U.SEq))), Y = q(G, O, T(U.NtEq), B.VP, B.VP.h / 2, R);
P.ligacoes.cabeca = { descricao: "Cabeça do pilar: a viga principal APOIA no topo do pilar (apoio ⊥ às fibras verificado à parte) e é presa por UMA chapa interna de aço + pinos inox no pilar e na viga, que resistem ao arrancamento (sucção do vento) e ao cortante horizontal.", pinosPilar: V, pinosViga: W, pinos: V, chapa: X, f90: Y, N_arrancamento_kN: U.Nt, S_kN: U.S, ok: V.ok && W.ok && X.ok && Y.ok, eta: Math.max(V.eta, W.eta, X.eta, Y.eta), passos: V.passos.concat(W.passos).concat(X.passos).concat(Y.passos) };
var Z = L.caibro, _ = Math.sqrt(Math.pow(Z.upEq, 2) + Math.pow(Z.HEq, 2) + Math.pow(Z.VEq, 2)), $ = Math.min(150, B.VS.h * 1000 * Math.SQRT2 - 20), aa = Math.min(150, B.VP.h * 1000 * Math.SQRT2 - 20);
var ba = G.roscaRaxd({ Rk_ref: Q.RaxK_cruzado150, lefRef: Q.lefRef, lefA: $, lefB: aa, kmod: O.kmod }).Rd, ca = 2, da;
while (ca < 24) { da = G.roscaInclinada({ F: Math.max(_, 0.05), n: ca, Rax_d: ba, anguloGraus: 45 }); if (da.ok) break; ca += 2; }
P.ligacoes.caibroVP = { descricao: "Caibro sobre a viga principal: parafusos de rosca total (WT-T 8,2) a 45°, em pares cruzados, resistem ao arrancamento e ao deslocamento horizontal; o apoio vertical é por contato ⊥ às fibras.", porApoio: ca, parafuso: "WT-T-8,2", Rax_d: ba, lef_mm: [$, aa], F_eq: _, arrancamento_kN: Z.up, horizontal_kN: Z.H, cortante_kN: Z.V, ok: da.ok, eta: da.eta, passos: ["Rosca total WT-T 8,2: Rax,d = " + f(ba) + " kN (lef " + f($, 0) + " / " + f(aa, 0) + " mm); F = √(arrancamento² + H² + V²) = " + f(_) + " kN"].concat(da.passos) };
var ea = L.base, fa = o(G, O, "base do pilar (grupo no pilar)", T(ea.NtEq), T(ea.HEq), 0, B.P.b, B.P.h, m), ga = n(O, fa, m, Math.max(0.03, B.P.h - 0.05), i(T(ea.Nt), T(ea.H)), i(T(ea.NtEq), T(ea.HEq)));
var ha = t(B.P), ia = null, ja;
for (ja = 0; ja < s.length; ja++) { var ka = s[ja][0], la = s[ja][1], ma = Math.PI / 4 * ka * ka * 1e6; ia = G.placaBase({ lp: ha, M: 0, Ntracao: ea.Nt, Ncompressao: ea.Nc, H: ea.H, FtRd: G.chumbadorFtRd(500, la, 1.25), FvRd: G.chumbadorFvRd(500, ma), espessura_mm: 25, tChapa: m, hpChapa: Math.max(0.05, ha - 0.10), nChapas: 1, cfg: O }); ia.chumbDiametro_mm = ka * 1000; if (ia.ok) break; }
P.ligacoes.base = { descricao: "Base ROTULADA do pilar (sem momento, decisão da estabilidade por mão-francesa): chapa interna t = 8 mm em fenda no pé do pilar + pinos inox; placa de base e chumbadores químicos sobre a fundação (arrancamento por sucção do vento e cortante).", pinos: fa, chapa: ga, placaBase: ia, N_tracao_kN: ea.Nt, N_compressao_kN: ea.Nc, H_kN: ea.H, ok: fa.ok && ga.ok && ia.ok, eta: Math.max(fa.eta, ga.eta, ia.eta), passos: fa.passos.concat(ga.passos).concat(ia.passos || []) };
P.ligacoes.base.passos.push("A rotação da base é desprezada no modelo (rótula): a chapa em UMA coluna de pinos no pé do pilar não transmite momento relevante; a fundação recebe só força (sem momento).");
if (K.encostado) {
var na = L.parede, oa = 0.06, pa = 0.10, qa = p(G, O, "caibro no estribo da parede", T(na.RxEq), T(na.RxEq), i(T(Math.max(na.RyEq, na.RyUpEq)), T(na.RzEq)), i(T(Math.max(na.RyEq, na.RyUpEq)), T(na.RzEq)), B.VS, { descricao: "Caibro no estribo de aço (chapa interna em fenda + pinos inox) preso à parede/viga existente por chumbadores químicos: apoia por contato (peso) e resiste ao arrancamento e ao cortante." });
var ra = q(G, O, T(Math.max(na.RyEq, na.RyUpEq)), B.VS, B.VS.h / 2, R), sa = null, ta = 2, ua = null;
for (ja = 0; ja < s.length && !ua; ja++) [2, 4].forEach(function (Aa) { if (ua) return; var Ba = s[ja][0], Ca = s[ja][1], Da = G.chumbadorFtRd(500, Ca, 1.25), Ea = G.chumbadorFvRd(500, Math.PI / 4 * Ba * Ba * 1e6), Fa = Math.max(na.Rx, 0) / Aa + Math.max(na.Ry, na.RyUp) * oa / pa / (Aa / 2), Ga = i(Math.max(na.Ry, na.RyUp), na.Rz) / Aa, Ha = Fa / Da + Ga / Ea; if (Ha <= 1) ua = { d: Ba, n: Aa, As: Ca, T: Fa, V: Ga, FtRd: Da, FvRd: Ea, eta: Ha }; });
if (!ua) { var va = s[s.length - 1], wa = G.chumbadorFtRd(500, va[1], 1.25), xa = G.chumbadorFvRd(500, Math.PI / 4 * va[0] * va[0] * 1e6), ya = Math.max(na.Rx, 0) / 4 + Math.max(na.Ry, na.RyUp) * oa / pa / 2, za = i(Math.max(na.Ry, na.RyUp), na.Rz) / 4; ua = { d: va[0], n: 4, As: va[1], T: ya, V: za, FtRd: wa, FvRd: xa, eta: ya / wa + za / xa }; }
P.ligacoes.parede = { descricao: "Ligação do caibro com a parede/viga existente: estribo de aço galvanizado (chapa interna t = 8 mm em fenda) + chumbadores químicos. A CAPACIDADE DA PAREDE e do substrato (arrancamento do chumbador, esmagamento) é verificação do RT: as reações abaixo são entregues a ele.", pinos: qa.pinos, chapa: qa.chapa, f90: ra, chumbadores: ua, reacoes: { Rx_kN: na.Rx, Ry_kN: na.Ry, RyUp_kN: na.RyUp, Rz_kN: na.Rz, excentricidade_m: oa, braco_m: pa }, ok: qa.ok && ra.ok && ua.eta <= 1 + 1e-9, eta: Math.max(qa.eta, ra.eta, ua.eta), passos: qa.passos.concat(ra.passos).concat(["Chumbadores M" + Math.round(ua.d * 1000) + " × " + ua.n + " por caibro: tração = Rx/n + Ry·e/(z·n/2) = " + f(ua.T) + " kN (e = " + f(oa * 100, 0) + " cm da face ao eixo da chapa; z = " + f(pa * 100, 0) + " cm), cortante " + f(ua.V) + " kN → η = " + f(ua.eta, 3) + " (interação linear). Reação na parede por caibro: Ry↓ " + f(na.Ry) + " kN, Ry↑ " + f(na.RyUp) + " kN, Rx " + f(na.Rx) + " kN, Rz " + f(na.Rz) + " kN — verificação do RT."]) };
}
Object.keys(P.ligacoes).forEach(function (Aa) { var Ba = P.ligacoes[Aa]; P.verificacoes.push({ nome: Aa, eta: Ba.eta, ok: Ba.ok }); });
P.ok = P.verificacoes.every(function (Aa) { return Aa.ok; }); P.multiplicidade = S;
P.avisos.push("T5: ligações dimensionadas pela NBR 7190-1:2022 (cap. 7: pinos, Johansen, n_ef, espaçamentos Tab. 14, γ_lig = 1,4) e NBR 8800 (chapa: bruta, líquida, esmagamento); MLC pela EN 14080 (fonte secundária). Uma chapa por nó; pinos contados pela geometria.");
return P;
}
function w(A) {
var B = [], C = A.G, D = C.info, E = A.aparo, F = A.res;
function G(L, M, N, O) { B.push({ regra: L, peca: M, mensagem: N, correcao: O }); }
if (E && E.folgas) E.folgas.forEach(function (L) { if (L.folga_mm < l * 1000 - 0.5) G("folga-construtiva", L.peca, "Folga de " + L.folga_mm.toFixed(1).replace(".", ",") + " mm contra " + L.contra + " (mínimo 10 mm).", "Aumentar o aparo da ponta."); });
if (!E || !E.folgas || !E.folgas.length) G("folga-nao-medida", "T5", "As folgas construtivas não foram medidas.", "Rodar o aparo (aparar).");
var H = Math.max(C.p.balCaibro, C.p.balViga); if (C.p.balCaibro > D.vao / 3 + 1e-9) G("balanco-caibro", "VS", "Balanço do caibro (" + f(C.p.balCaibro) + " m) maior que 1/3 do vão (" + f(D.vao / 3) + " m).", "Reduzir o balanço ou aumentar a seção.");
if (D.zP.length >= 2 && C.p.balViga > (D.zP[1] - D.zP[0]) / 2 + 1e-9) G("balanco-viga", "VP", "Balanço da viga principal (" + f(C.p.balViga) + " m) maior que metade do vão entre pilares.", "Reduzir o balanço ou aumentar a seção.");
if (A.G.membros.filter(function (L) { return L.g === "P"; }).length < 2) G("pilar-sem-apoio", "P", "Menos de 2 pilares: a estrutura não tem apoio.", "Revisar a geometria.");
var I = D.Hl - (A.sec.VP ? A.sec.VP.h / 2 : 0) - (A.sec.VS ? A.sec.VS.h / 2 : 0); if (I < 2.0) G("pe-direito-livre", "P", "Pé-direito livre no lado baixo = " + f(I) + " m (< 2,00 m).", "Subir o pé-direito ou reduzir a inclinação/seções.");
Object.keys((F && F.esbeltez) || {}).forEach(function (L) { if (F.esbeltez[L].lambdaMax > 140) G("esbeltez", L, "Esbeltez " + F.esbeltez[L].lambdaMax.toFixed(0) + " > 140 no grupo " + L + ".", "Engrossar a peça."); });
var J = A.lig && A.lig.verificacoes ? A.lig.verificacoes : []; J.forEach(function (L) { if (!L.ok) G("ligacao-t5", L.nome, "Ligação '" + L.nome + "' reprova (η = " + (isFinite(L.eta) ? L.eta.toFixed(2).replace(".", ",") : "sem solução") + ").", "Aumentar a seção, a chapa ou os pinos e recalcular."); });
var K = {}; B.forEach(function (L) { K[L.regra] = (K[L.regra] || 0) + 1; });
return { achados: B, porRegra: K, ok: B.length === 0 };
}
function x(A, B, C, D) {
var E = A.limites[C] || { hMax: 0.5, bMax: 0.25 }, F = B[C], G = A.passo.altura, H = A.passo.largura; if (!F) return null; var I = { b: F.b, h: F.h };
if (C === "P") { if (F.b + H > E.bMax + 1e-9) return null; F.b = e.r2(F.b + H); F.h = F.b; return I; }
var J = D === "h" ? ["h", "b"] : ["b", "h"], K;
for (K = 0; K < 2; K++) { if (J[K] === "h" && F.h + G <= E.hMax + 1e-9) { F.h = e.r2(F.h + G); return I; } if (J[K] === "b" && F.b + H <= E.bMax + 1e-9) { F.b = e.r2(F.b + H); return I; } }
return null;
}
function y(A, B, C) {
C = C || {}; var D = [], E = g(B), F, G, H, I, J, K, L, M = [];
var N = { mfPilarBarra: ["MF"], mfPilarNo: ["P"], mfViga: ["VP"], mfCaibro: ["VS"], cabeca: ["P", "VP"], caibroVP: ["VS"], base: ["P"], parede: ["VS"] };
for (H = 0; H < (C.voltasLig || 8); H++) {
F = d.dimensionar(A, E, C); J = A._pad5; I = c.geometria(J.params); K = r(I, F.secoes); G = v(J, F.secoes, F.resultado, I, K);
if (G.ok || F.semSolucao) break;
var O = false; G.verificacoes.forEach(function (Q) { if (Q.ok) return; var R = G.ligacoes[Q.nome], S = R && R.chapa && R.chapa.ok === false ? "h" : "b"; (N[Q.nome] || []).forEach(function (T) { var U = x(J, F.secoes, T, S); if (U) { O = true; D.push({ volta: H + 1, ligacao: Q.nome, grupo: T, dimensao: S, antes: U, depois: { b: F.secoes[T].b, h: F.secoes[T].h } }); } }); });
if (!O) break; M.push("T5: ligação reprovada (" + G.verificacoes.filter(function (Q) { return !Q.ok; }).map(function (Q) { return Q.nome; }).join(", ") + ") — seção crescida (volta " + (H + 1) + ")."); E = g(F.secoes);
}
F.resultado.avisos = F.resultado.avisos.concat(M);
L = c.fonte(J.params, F.secoes, { classe: J.classe }, K);
var P = { secoes: F.secoes, resultado: F.resultado, historico: F.historico, semSolucao: F.semSolucao, pior: F.pior, ligacoes: { ok: G.ok, verificacoes: G.verificacoes, avisos: [] }, tipologia: "T5", aparo: { folgas: K.folgas, resumo: K.resumo } };
P.fonte = { pecas: L.pecas, volume_por_material_m3: c.volumePorMaterial(L.pecas) };
P.t5 = { params: J.params, info: { vao: I.info.vao, comp: I.info.comp, incl: I.info.incl, sc: I.info.sc, Hh: I.info.Hh, Hl: I.info.Hl, z0: I.info.z0, zN: I.info.zN, xa: I.info.xa, xb: I.info.xb, zP: I.info.zP, zC: I.info.zC, linhas: I.info.linhas, mfD: I.info.mfD, encostado: I.info.encostado, ladoEnc: I.info.ladoEnc, ripa: I.info.ripa, areaCob: I.info.areaCob, areaPlanta: I.info.areaPlanta, nCaibros: I.info.nCaibros, nPilares: I.info.nPilares, temMFX: I.info.temMFX },
membros: K.membros.map(function (Q) { return { id: Q.id, g: Q.g, sub: Q.sub || null, p0: Q.p0, p1: Q.p1, eixo0: Q.eixo0, eixo1: Q.eixo1, nos: Q.nos || [], bisel: Q.bisel || null, linha: Q.linha == null ? null : Q.linha, z: Q.z == null ? null : Q.z, zP: Q.zP == null ? null : Q.zP, hospede: Q.hospede || null, parede: Q.parede || null, pilarEm: Q.pilarEm || null, vigaEm: Q.vigaEm || null }; }), folgas: K.folgas };
P.lacoLigacao = D; P.ligacoesT5 = G; P.auditoria = w({ G: I, sec: F.secoes, res: F.resultado, lig: G, aparo: K });
return P;
}
var z = { aparar: r, ligacoes: v, auditar: w, projetar: y, multGeo: u, chapaNBR8800: n, pinosMom: o, fendilha: q, crescerDim: x, CHUMB: s, TCH: m };
if (typeof module !== "undefined" && module.exports) module.exports = z;
else a.MadT5Lig = z;
})(typeof window !== "undefined" ? window : this);
