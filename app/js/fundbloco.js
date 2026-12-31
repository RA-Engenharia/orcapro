/*RA:6d9185cc90346146cc297a575c4e9694:99c2262d571a83d2c8b8bad3d6fe7d5d*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) { } } return null; }
function c() { return b("FundDados", "./funddados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e() { return b("NativArmadura", "./nativarmadura.js"); }
function f() { return b("BimFundacao", "./bimfundacao.js"); }
function g() { return b("ConcViga", "./concviga.js"); }
function h() { return b("ConcDetalhe", "./concdetalhe.js"); }
function i(C, D) { var E = c(); return E ? E.v(C, D) : D; }
function j(C) { var D = c(); return D ? D.fonteDe(C) : ""; }
function k(C, D) { if (C == null || C === "") return D; var E = Number(String(C).replace(",", ".")); return isFinite(E) ? E : D; }
function l(C, D) { return (Math.round(C * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ","); }
function m(C, D) { return Math.ceil(C / D - 1e-7) * D; }
function n(C) { return Math.PI * C * C / 400; }
var o = [6.3, 8, 10, 12.5, 16, 20, 25];
var p = { premoldada: "Pré-moldada", moldada: "Moldada no local" };
function q(C, D) { return f().arranjo(C, D).map(function (E) { return { u: E[0], w: E[1] }; }); }
function r(C, D, E, F) {
var G = 0, H = 0; C.forEach(function (I) { G += Math.pow(I.u / 100, 2); H += Math.pow(I.w / 100, 2); });
return C.map(function (I) { return D / C.length + (G > 1e-12 ? E * (I.u / 100) / G : 0) + (H > 1e-12 ? F * (I.w / 100) / H : 0); });
}
function s(C, D, E, F, G) {
if (C === 2) return D / 2 - E / 4;
if (C === 3) return D * Math.sqrt(3) / 3 - 0.3 * G;
if (C === 4 || C === 5) return (D / 2 - G / 4) * Math.SQRT2;
if (C === 6) return Math.sqrt(Math.pow(D - E / 4, 2) + Math.pow(D / 2 - F / 4, 2));
return 0;
}
function t(C, D, E, F, G) {
if (C === 2) return [0.5 * (D - E / 2), 0.71 * (D - E / 2)];
if (C === 3) return [0.58 * (D - G / 2), 0.825 * (D - G / 2)];
if (C === 4 || C === 5) return [0.71 * (D - G / 2), D - G / 2];
var H = s(C, D, E, F, G); return [H, H * Math.tan(i("blocoAnguloMax", 55) * Math.PI / 180)];
}
function u(C, D) {
var E = D.n, F = q(E, D.e), G = E === 1 ? i("blocoBordaUmaCm", 10) : i("blocoBordaEstacaCm", 15), H = 0, I = 0;
F.forEach(function (R) { H = Math.max(H, Math.abs(R.u)); I = Math.max(I, Math.abs(R.w)); });
var J = m(Math.max(2 * (H + D.de / 2 + G), D.ap + 2 * 10), 5), K = m(Math.max(2 * (I + D.de / 2 + G), D.bp + 2 * 10), 5);
var L = Math.sqrt(D.ap * D.bp), M = Math.sqrt(Math.PI) / 2 * D.de;
var N = k(D.dLinha, 0) > 0 ? k(D.dLinha) : Math.max(i("blocoDlinhaMinCm", 5), Math.round(M / 5));
var O = E === 1 ? [D.de, 1.2 * D.de] : t(E, D.e, D.ap, D.bp, L);
var P = k(D.h, 0);
if (!(P > 0)) {
var Q = E === 1 ? i("blocoUmaDFator", 1.1) * D.de : (O[0] + O[1]) / 2;
P = m(Math.max(Q, D.lbPilar) + N, 5);
}
return { ests: F, borda: G, Bx: J, Wz: K, h: P, d: P - N, dL: N, faixa: O, apEq: L, aest: M };
}
function v(C) { return d().invalido("bloco", C); }
function w(C) {
C = C || {};
var D = d(), E = C.pilar || {}, F = C.cargas || {}, G = C.estaca || {}, H = C.mat || {}, I = C.geo || {}, J = C.opc || {};
var K = k(E.ap, 0), L = k(E.bp, 0), M = k(F.N, 0), N = k(G.d, 0), O = k(G.Radm, 0), P = k(G.L, 0);
if (!(K > 0 && L > 0)) return v("Informe as dimensões do pilar (ap e bp).");
if (!(M > 0)) return v("Informe a carga vertical característica do pilar (compressão).");
if (!(N >= 10)) return v("Informe o diâmetro da estaca.");
if (!(O > 0)) return v("Informe a carga admissível da estaca (do laudo, da sondagem ou do fabricante).");
var Q = k(H.fck, 25), R = g(), S = R.material(Q, i("fykMPa", 500), {});
if (!S || S.ok === false) return v((S && S.motivo) || "fck fora do intervalo do motor (C20 a C50).");
var T = G.tipo === "moldada" ? "moldada" : "premoldada", U = k(H.cob, i("blocoCobrimentoCm", 4)), V = k(E.phi, 12.5), W = E.gancho !== false;
var X = k(F.MA, 0), Y = k(F.MB, 0), Z = k(F.HA, 0), _ = k(F.HB, 0), $ = i("gammaF", 1.4), aa = k(J.kmaj, i("kmajBloco", 1.1)), ba = k(J.KR, i("blocoKR", 0.95));
var ca = T === "moldada" ? i("blocoEspacamentoMoldada", 3) : i("blocoEspacamentoPre", 2.5);
var da = R.ancoragemNecessaria(V, S, 1, 1, { gancho: W }).lbNec;
var ea = Math.round(k(G.n, 0)), fa = k(G.e, 0);
if (ea < 0 || ea > 6) return v("O bloco vai de 1 a 6 estacas. Para mais estacas é outro cálculo.");
var ga = Math.sqrt(K * L);
function ha(Qa) { return ca * N * (Qa === 5 ? Math.SQRT2 : 1); }
function ia(Qa) {
var Ra = fa > 0 ? fa : m(ha(Qa), 5);
if (!(fa > 0) && Qa > 1) while (s(Qa, Ra, K, L, ga) <= 0.2 * N && Ra < 2000) Ra += 5;
return { n: Qa, e: Ra, de: N, ap: K, bp: L, h: k(I.h, 0), dLinha: J.dLinha, lbPilar: da };
}
function ja(Qa) {
var Ra = ia(Qa), Sa = u(C, Ra), Ta = r(Sa.ests, aa * M, X + Z * Sa.h / 100, Y + _ * Sa.h / 100);
return { c: Ra, g: Sa, R: Ta, max: Math.max.apply(null, Ta), min: Math.min.apply(null, Ta) };
}
var ka = ea, la = null;
if (!ka) {
for (ka = 1; ka <= 6; ka++) { la = ja(ka); if (la.max <= O * (1 + 1e-9) && la.min >= -1e-9) break; }
if (ka > 6) return v("Nem 6 estacas de " + l(O, 0) + " kN atendem estas ações: aumente a estaca ou use outro arranjo (mais de 6 estacas).");
} else la = ja(ka);
var ma = la.c, na = la.g, oa = la.R, pa = la.max, qa = na.Bx, ra = na.Wz, sa = na.h, ta = na.d, ua = ma.e;
if (!(ta > 0)) return v("Altura menor que d' (" + l(na.dL, 0) + " cm): aumente h.");
var va = D.novo("bloco");
va.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
va.premissa("Estaca", p[T] + " Ø" + l(N, 0) + " cm, carga admissível " + l(O, 0) + " kN (informada)", "projetista");
va.premissa("Espaçamento entre estacas", l(ua, 0) + " cm" + (fa > 0 ? " (informado)" : " (mínimo)"), fa > 0 ? "projetista" : j(T === "moldada" ? "blocoEspacamentoMoldada" : "blocoEspacamentoPre"));
va.premissa("Concreto e aço", "C" + Q + ", CA-50", "projetista");
va.premissa("Cobrimento", l(U, 1) + " cm", j("blocoCobrimentoCm"));
va.premissa("Majorador do peso próprio e solo (Kmaj)", l(aa, 2), j("kmajBloco"));
va.premissa("γf, γc, γs", l($, 2) + " / " + l(i("gammaC", 1.4), 2) + " / " + l(i("gammaS", 1.15), 2), j("gammaF"));
va.premissa("Método", "bielas e tirantes (Blévot), com todas as estacas na maior carga", j("blocoKR"));
if (ka === 6) va.premissa("Bloco de 6 estacas", "retangular 2×3: tirantes pelo equilíbrio da treliça; limites de tensão do bloco de 5", j("blocoLimiteBiela"));
va.pendencia("Estaca não verificada como peça (tensão no concreto e armadura da NBR 6122): conferir com o fabricante ou o projeto da estaca.");
va.pendencia("Recalque do grupo de estacas não calculado.");
va.ver("Carga na estaca mais carregada", pa, O, "kN", { fonte: j("kmajBloco") });
va.ver("Tração em estaca (não admitida)", Math.max(0, -la.min), 0, "kN", { obs: la.min < 0 ? "há estaca tracionada: este motor não dimensiona estaca à tração" : "" });
if (fa > 0) va.ver(ka === 5 ? "Espaçamento mínimo (estaca do meio até as outras)" : "Espaçamento mínimo entre estacas", ca * N, ka === 5 ? ua / Math.SQRT2 : ua, "cm", { soAviso: true, fonte: j(T === "moldada" ? "blocoEspacamentoMoldada" : "blocoEspacamentoPre") });
var wa = 0, xa = 0; na.ests.forEach(function (Qa) { wa += Qa.u * Qa.u; xa += Qa.w * Qa.w; });
if (wa < 1e-9 && (X || Z)) va.pendencia("Momento/força na direção A não é equilibrado por este bloco: prever viga de travamento ou mais estacas nessa direção.");
if (xa < 1e-9 && (Y || _)) va.pendencia("Momento/força na direção B não é equilibrado por este bloco: prever viga de travamento ou mais estacas nessa direção.");
if (Z || _) va.pendencia("Força horizontal no topo das estacas não verificada (estaca sob esforço lateral).");
if (ka === 2) va.aviso("Bloco sobre 2 estacas pede viga de travamento na direção perpendicular à linha das estacas.");
if (ka === 1) va.aviso("Bloco sobre 1 estaca pede vigas de travamento nas duas direções e excentricidade executiva absorvida por elas.");
var ya = $ * ka * pa, za = S.fcd, Aa = S.fyd, Ba = s(ka, ua, K, L, na.apEq), Ca = ka > 1 ? Math.atan(ta / Ba) * 180 / Math.PI : null, Da = null;
va.ver("Ancoragem das barras do pilar no bloco", da, ta, "cm", { norma: "NBR 6118", item: "22.7.4.1.4", obs: "φ" + l(V, 1) + (W ? " com gancho" : " reta") });
if (ka === 1) {
va.ver("Altura útil mínima (d ≥ φ da estaca)", na.faixa[0], ta, "cm", { fonte: j("blocoUmaDFator") });
} else {
va.ver("Inclinação da biela: mínimo " + i("blocoAnguloMin", 45) + "°", i("blocoAnguloMin", 45), Ca, "°", { soAviso: Ca >= i("blocoAnguloAceito", 40), fonte: j("blocoAnguloMin") });
va.ver("Inclinação da biela: máximo " + i("blocoAnguloMax", 55) + "°", Ca, i("blocoAnguloMax", 55), "°", { soAviso: true, fonte: j("blocoAnguloMax") });
var Ea = i("blocoLimiteBiela", { "2": 1.4, "3": 1.75, "4": 2.1, "5pil": 2.6, "5est": 2.1 });
var Fa = ka >= 5 ? Ea["5pil"] : Ea[String(ka)], Ga = ka >= 5 ? Ea["5est"] : Ea[String(ka)];
var Ha = K * L, Ia = Math.PI * N * N / 4, Ja = Math.pow(Math.sin(Ca * Math.PI / 180), 2);
Da = { alfa: Ca, sigPil: ya / (Ha * Ja) * 10, limPil: Fa * ba * za * 10, sigEst: ya / (ka * Ia * Ja) * 10, limEst: Ga * ba * za * 10 };
va.ver("Tensão na biela junto ao pilar", Da.sigPil, Da.limPil, "MPa", { fonte: j("blocoLimiteBiela") });
va.ver("Tensão na biela junto à estaca", Da.sigEst, Da.limEst, "MPa", { fonte: j("blocoLimiteBiela") });
}
var Ka = x(ka, ya, ta, ua, K, L, na.apEq, Aa, N, qa, ra);
var La = A({ n: ka, ests: na.ests, Bx: qa, Wz: ra, h: sa, d: ta, dL: na.dL, de: N, ap: K, bp: L, borda: na.borda, cob: U, t: Ka, m: S, fyd: Aa, Nd: ya, phiP: V, gancho: W, nPilar: k(E.n, 0), nx: k(E.nx, 0), nz: k(E.nz, 0), L: P, e: ua });
La.verif.forEach(function (Qa) { va.ver.apply(va, Qa); });
La.avisos.forEach(function (Qa) { va.aviso(Qa); });
va.aviso("A apostila não fixa armadura mínima para o tirante do bloco: conferir a taxa adotada.");
if (!(P > 0)) va.aviso("Comprimento da estaca não informado: as estacas não entram no quantitativo.");
var Ma = qa * ra * sa / 1e6, Na = i("lastroMinimoCm", 5), Oa = La.tabela;
var Pa = { concretoM3: Ma, lastroM3: (qa + 10) * (ra + 10) * Na / 1e6, formaM2: 2 * (qa + ra) * sa / 1e4, estacas: ka, estacasM: P > 0 ? ka * P : null,
concretoEstacasM3: P > 0 ? ka * Math.PI * N * N / 4 / 1e4 * P : null, acoKg: Oa ? Oa.totalKg : null, taxaKgM3: Oa && Ma > 0 ? Oa.totalKg / Ma : null };
return va.fechar({
assinatura: D.assinatura(C), n: ka, imposto: !!ea, tipoEstaca: T,
dims: { Bx: qa, Wz: ra, h: sa, d: ta, dL: na.dL, ap: K, bp: L, e: ua, de: N, borda: na.borda, L: P, lastro: Na, cob: U, faixaD: na.faixa },
estacas: na.ests.map(function (Qa, Ra) { return { u: Qa.u, w: Qa.w, R: oa[Ra] }; }), Rmax: pa, Rmin: la.min, Radm: O, Nd: ya, biela: Da, tirantes: Ka, lbPilar: da, kmaj: aa,
detalhe: La, quantitativos: Pa
});
}
function x(C, D, E, F, G, H, I, J, K, L, M) {
var N = { principais: [], malha: null, superior: null, peleFace: null, peleModo: "", suspensao: null, fretagem: null };
var O = C >= 3 ? D / (i("blocoSuspensaoDiv", 1.5) * C * J) : null;
if (C === 1) { N.fretagem = i("blocoFretagemFracao", 0.25) * D / J; return N; }
if (C === 2) N.principais.push({ id: "A", nome: "sobre as estacas", As: i("blocoFator2Estacas", 1.15) * D * (2 * F - G) / (8 * E * J), qtd: 1 });
if (C === 3) N.principais.push({ id: "L", nome: "de cada lado", As: Math.sqrt(3) * D * (F * Math.sqrt(3) - 0.9 * I) / (27 * E * J), qtd: 3 });
if (C === 4) N.principais.push({ id: "L", nome: "de cada lado", As: D * (2 * F - I) / (16 * E * J), qtd: 4 });
if (C === 5) N.principais.push({ id: "L", nome: "de cada lado", As: D * (2 * F - I) / (20 * E * J), qtd: 4 });
if (C === 6) {
N.principais.push({ id: "X", nome: "de cada fileira (direção A)", As: D * (F - G / 4) / (6 * E * J), qtd: 2 });
N.principais.push({ id: "Z", nome: "de cada coluna (direção B)", As: D * (2 * F - H) / (24 * E * J), qtd: 3 });
}
var P = N.principais.reduce(function (S, T) { return S + T.As * T.qtd; }, 0), Q = Math.max.apply(null, N.principais.map(function (S) { return S.As; }));
N.superior = C === 2 ? i("blocoAsSupFracao", 0.2) * P : i("blocoAsSupFracao", 0.2) * P / 2;
if (C === 2) { N.peleFace = i("blocoPeleMinCoef", 0.075) * M; N.peleModo = "cm²/m"; }
else {
var R = C === 3 ? 3 : 4; N.suspensao = O; N.suspensaoFace = O / R;
N.malha = Math.max(i(C === 3 ? "blocoMalha3" : "blocoMalha4", C === 3 ? 0.2 : 0.25) * Q, O / R);
N.peleFace = P / i("blocoPeleDiv", 8); N.peleModo = "cm² por face";
}
N.total = P;
return N;
}
function y(C, D, E) {
var F, G, H = null;
for (F = 0; F < o.length; F++) {
var I = o[F]; if (I < E - 1e-9) continue;
var J = Math.max(2, Math.ceil(C / n(I) - 1e-7)), K = Math.floor((D + 2) / (I / 10 + 2));
G = { phi: I, n: J, As: J * n(I), camadas: Math.ceil(J / Math.max(1, K)) };
if (G.camadas === 1) { if (J <= 6) return G; if (!H) H = G; }
}
return H || G;
}
function z(C, D, E, F) {
var G, H;
for (G = 0; G < o.length; G++) {
var I = o[G]; if (I < F - 1e-9) continue;
var J = Math.max(Math.ceil(C / n(I) - 1e-7), Math.ceil(D / E - 1e-7) + 1, 2);
H = { phi: I, n: J, s: D / (J - 1), As: J * n(I) };
if (H.s >= 8) return H;
}
return H;
}
function A(C) {
var D = e(), E = h(), F = g(), G = [], H = [], I = [], J = C.cob, K = C.n;
var L = Math.max(C.dL, i("blocoEmbutimentoCm", 5) + 1), M = 0;
function N() { M++; return "N" + M; }
function O(wa, xa) { return [wa.u, xa, wa.w]; }
function P(wa, xa, ya, za) {
var Aa = y(xa.As, C.de, 10), Ba = F.ancoragemBasica(Aa.phi, C.m, {}).lb, Ca = Math.max(0.7 * Ba * xa.As / Aa.As, 0.3 * Ba, Aa.phi, 10);
var Da = Math.ceil(Aa.n / Aa.camadas), Ea = D.distribuir(Da, Math.min(C.de - Aa.phi / 10, (Da - 1) * (Aa.phi / 10 + 6)));
var Fa = [], Ga = 1e9, Ha = 1e9, Ia = 0;
wa.forEach(function (Ja, Ka) {
var La = Q[Ja[0]], Ma = Q[Ja[1]], Na = Ma.u - La.u, Oa = Ma.w - La.w, Pa = Math.sqrt(Na * Na + Oa * Oa), Qa = Na / Pa, Ra = Oa / Pa, Sa = -Ra, Ta = Qa;
function Ua(eb, fb, gb) { var hb = 1e9; if (Math.abs(fb) > 1e-9) hb = Math.min(hb, (C.Bx / 2 - J - eb.u * Math.sign(fb)) / Math.abs(fb)); if (Math.abs(gb) > 1e-9) hb = Math.min(hb, (C.Wz / 2 - J - eb.w * Math.sign(gb)) / Math.abs(gb)); return Math.min(hb, C.de / 2 + C.borda - J); }
var Va = ya + (za ? za(Ka) : 0);
for (var Wa = 0; Wa < Aa.n; Wa++) {
var Xa = Ea[Wa % Da], Ya = Va + Math.floor(Wa / Da) * (Aa.phi / 10 + 2);
var Za = Ua({ u: La.u + Sa * Xa, w: La.w + Ta * Xa }, -Qa, -Ra), _a = Ua({ u: Ma.u + Sa * Xa, w: Ma.w + Ta * Xa }, Qa, Ra), $a = Math.min(Za, _a) + C.de / 2;
var ab = Math.round(Math.min(Math.max(E.ganchoTracao(Aa.phi, 90), Ca - $a), C.h - Ya - J));
Ga = Math.min(Ga, $a); Ha = Math.min(Ha, ab);
var bb = [La.u - Qa * Za + Sa * Xa, Ya, La.w - Ra * Za + Ta * Xa], cb = [Ma.u + Qa * _a + Sa * Xa, Ya, Ma.w + Ra * _a + Ta * Xa];
var db = [[bb[0], Ya + ab, bb[2]], bb, cb, [cb[0], Ya + ab, cb[2]]];
Fa.push(db); Ia += D.comprimentoPolilinha(db);
}
});
G.push({ id: N(), elemento: "Bloco", nome: "tirante " + xa.nome, aco: E.acoDe(Aa.phi), phi: Aa.phi, qtd: Fa.length, comprimentoCm: Math.round(Ia / Fa.length * 100) / 100, pontos: null, copias: [], barras: Fa });
if (Aa.camadas > 1) I.push("Tirante " + xa.nome + ": " + Aa.n + " barras em " + Aa.camadas + " camadas sobre a estaca; conferir o d.");
H.push(["Armadura do tirante " + xa.nome, xa.As, Aa.As, "cm²", { fonte: j(K === 2 ? "blocoFator2Estacas" : "blocoKR") }]);
if (Ca <= Ga + 1e-6) H.push(["Ancoragem do tirante " + xa.nome + " (da face interna da estaca)", Ca, Ga, "cm", { norma: "NBR 6118", item: "22.7.4.1.1" }]);
else H.push(["Ancoragem do tirante " + xa.nome + " (da face interna da estaca)", Ca, Ga + Ha, "cm", { norma: "NBR 6118", item: "22.7.4.1.1", ressalva: true, obs: "completada pela perna vertical" }]);
}
var Q = C.ests, R = C.t.principais;
if (K === 2) P([[0, 1]], R[0], L);
if (K === 3) P([[0, 1], [1, 2], [2, 0]], R[0], L, function (wa) { return wa * 1.2; });
if (K === 4 || K === 5) P([[0, 1], [3, 2], [0, 3], [1, 2]], R[0], L, function (wa) { return wa < 2 ? 0 : 1.6; });
if (K === 6) { P([[0, 2], [3, 5]], R[0], L); P([[0, 3], [1, 4], [2, 5]], R[1], L + 1.6); }
function S(wa, xa, ya, za, Aa) {
var Ba = z(xa, C.Wz - 2 * J, 20, 8), Ca = z(xa, C.Bx - 2 * J, 20, 8);
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: wa + " direção A", phi: Ba.phi, pontos: D.barraComGanchos("x", C.Bx - 2 * J, Aa ? 0 : 10), copias: D.distribuir(Ba.n, C.Wz - 2 * J).map(function (Da) { return [0, ya, Da]; }) }));
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: wa + " direção B", phi: Ca.phi, pontos: D.barraComGanchos("z", C.Wz - 2 * J, Aa ? 0 : 10), copias: D.distribuir(Ca.n, C.Bx - 2 * J).map(function (Da) { return [Da, ya + Ba.phi / 10, 0]; }) }));
H.push(["Armadura " + wa + " (cada direção)", xa, Math.min(Ba.As, Ca.As), "cm²", { fonte: za }]);
}
if (C.t.malha != null) S("em malha inferior", C.t.malha, L + 3.2, j(K === 3 ? "blocoMalha3" : "blocoMalha4"));
if (C.t.superior != null) {
var T = C.h - J - 2;
if (K === 2) {
var U = z(C.t.superior, C.Wz - 2 * J, 20, 8);
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "superior", phi: U.phi, pontos: D.barraComGanchos("x", C.Bx - 2 * J, 0), copias: D.distribuir(U.n, C.Wz - 2 * J).map(function (wa) { return [0, T, wa]; }) }));
H.push(["Armadura superior", C.t.superior, U.As, "cm²", { fonte: j("blocoAsSupFracao") }]);
} else S("superior", C.t.superior, T - 1.6, j("blocoAsSupFracao"), true);
}
var V = 8;
if (K === 1) {
var W = C.t.fretagem, X = W / (2 * n(8)) > 12 ? 10 : 8, Y = Math.max(3, Math.ceil(W / (2 * n(X)) - 1e-7), Math.ceil((C.h - 2 * J) / 20) + 1);
var Z = D.estriboRet(C.Bx, C.Wz, J, X, "xz"), _ = D.distribuir(Y, C.h - 2 * J - 4).map(function (wa) { return [0, C.h / 2 + wa, 0]; });
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "estribo horizontal (fretagem)", phi: X, pontos: Z.pontos, comprimentoCm: Z.comprimentoCm, copias: _ }));
var $ = D.estriboRet(C.Wz, C.h, J, X, "zy"), aa = [];
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "estribo vertical direção A", phi: X, pontos: $.pontos, comprimentoCm: $.comprimentoCm, copias: D.distribuir(Y, C.Bx - 2 * J - 4).map(function (wa) { return [wa, C.h / 2, 0]; }) }));
var ba = D.estriboRet(C.Bx, C.h, J, X, "zy"); ba.pontos.forEach(function (wa) { aa.push([wa[2], wa[1], wa[0]]); });
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "estribo vertical direção B", phi: X, pontos: aa, comprimentoCm: ba.comprimentoCm, copias: D.distribuir(Y, C.Wz - 2 * J - 4).map(function (wa) { return [0, C.h / 2, wa]; }) }));
H.push(["Armadura de fretagem", W, Y * 2 * n(X), "cm²", { fonte: j("blocoFretagemFracao") }]);
} else {
var ca = L + 8, da = C.h - J - 8, ea = Math.max(8, Math.min(20, C.d / 3)), fa = K === 2 ? C.t.peleFace * C.h / 100 : C.t.peleFace;
var ga = Math.max(2, Math.ceil((da - ca) / ea - 1e-7) + 1), ha = Math.max(ga, Math.floor((da - ca) / 8 + 1e-7) + 1), ia = ga, ja, ka = 6.3;
for (ja = 0; ja < o.length; ja++) { ka = o[ja]; ia = Math.max(ga, Math.ceil(fa / n(ka) - 1e-7)); if (ia <= ha) break; }
var la = D.estriboRet(C.Bx, C.Wz, J, ka, "xz"), ma = [], na;
for (na = 0; na < ia; na++) ma.push([0, ca + (da - ca) * na / Math.max(1, ia - 1), 0]);
if (da > ca) {
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "armadura de pele", phi: ka, pontos: la.pontos, comprimentoCm: la.comprimentoCm, copias: ma }));
H.push(["Armadura de pele (por face)", fa, ia * n(ka), "cm²", { fonte: j(K === 2 ? "blocoPeleMinCoef" : "blocoPeleDiv") }]);
}
if (K === 2) {
var oa = i("blocoEstriboSobreEstacaCm", 15), pa = i("blocoPeleMinCoef", 0.075) * C.Wz / 100 * oa, qa = 6.3;
for (ja = 0; ja < o.length; ja++) { qa = o[ja]; if (n(qa) >= pa - 1e-7) break; }
var ra = Math.floor((C.Bx - 2 * J) / oa) + 1, sa = D.estriboRet(C.Wz, C.h, J, qa, "zy");
G.push(D.posicao({ id: N(), elemento: "Bloco", nome: "estribo vertical c/" + l((C.Bx - 2 * J - 4) / Math.max(1, ra - 1), 1), phi: qa, pontos: sa.pontos, comprimentoCm: sa.comprimentoCm, copias: D.distribuir(ra, C.Bx - 2 * J - 4).map(function (wa) { return [wa, C.h / 2, 0]; }) }));
H.push(["Estribos verticais (por face, s = " + oa + " cm)", pa, n(qa), "cm²", { fonte: j("blocoPeleMinCoef") }]);
}
}
if (E) {
var ta = m(E.traspasseComprimida(C.phiP, C.m, {}).l0c, 5);
D.esperas({ ap: C.ap, bp: C.bp, nx: C.nx, nz: C.nz, n: C.nPilar, phi: C.phiP, yb: L + 4.8, alto: C.h + ta, ys: [C.h - 10, C.h + ta / 3, C.h + 2 * ta / 3], elemento: "Bloco", traspasse: ta }).forEach(function (wa) { wa.id = N(); G.push(wa); });
}
var ua = C.L > 0 ? Math.min(90, C.L * 100) : 90, va = [{ tipo: "prisma", base: D.ret(C.Bx, C.Wz), y0: 0, y1: C.h }, { tipo: "prisma", base: D.ret(C.ap, C.bp), y0: C.h, y1: C.h + 40, esboco: true }];
C.ests.forEach(function (wa) { va.push({ tipo: "cilindro", cx: wa.u, cz: wa.w, r: C.de / 2, y0: -ua, y1: i("blocoEmbutimentoCm", 5), estaca: true }); });
return { posicoes: G, tabela: E ? E.tabelaAco(G) : null, concreto: va, verif: H, avisos: I };
}
var B = { calcular: w, reacoes: r, posicoesEstacas: q, braco: s, faixaD: t, TIPOS: p };
a.FundBloco = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
