/*RA:1bf1134d08eab554bcc9fbc381dfcd25:2752e3adfccb3689a15591f407cf0277*/
(function (a) {
"use strict";
function b(O, P) { if (O == null || O === "") return P; var Q = Number(O); return isFinite(Q) ? Q : P; }
function c(O) { return Math.round(O * 10) / 10; }
function d(O) { return Array.isArray(O) ? O : []; }
var e = 25.4;
var f = "ABNT NBR 8800:2008";
var g = "conferido em duas transcrições da norma (IME — Ligações parafusadas; TCC IFMG 2023)";
var h = "valor de partida, editável — conferir na norma impressa";
var i = "ISO 4014 (cabeça), ISO 4032 (porca), ISO 7089 (arruela), ISO 261 (passo) — valor de catálogo, conferir no fornecedor";
var j = "ASME B18.2.6 (cabeça sextavada pesada), ASTM A563 DH (porca), ASTM F436 (arruela), ASME B1.1 UNC (passo) — valor de catálogo, conferir no fornecedor";
function k(O) { return Math.round(O * e * 100) / 100; }
var l = [
{ id: "M12", sistema: "ISO", d: 12, passo: 1.75, s: 18, k: 7.5, m: 10.8, arr: { d1: 13, d2: 24, h: 2.5 } },
{ id: "M16", sistema: "ISO", d: 16, passo: 2, s: 24, k: 10, m: 14.8, arr: { d1: 17, d2: 30, h: 3 } },
{ id: "M20", sistema: "ISO", d: 20, passo: 2.5, s: 30, k: 12.5, m: 18, arr: { d1: 21, d2: 37, h: 3 } },
{ id: "M22", sistema: "ISO", d: 22, passo: 2.5, s: 34, k: 14, m: 19.4, arr: { d1: 23, d2: 39, h: 3 } },
{ id: "M24", sistema: "ISO", d: 24, passo: 3, s: 36, k: 15, m: 21.5, arr: { d1: 25, d2: 44, h: 4 } },
{ id: "M27", sistema: "ISO", d: 27, passo: 3, s: 41, k: 17, m: 23.8, arr: { d1: 28, d2: 50, h: 4 } },
{ id: "M30", sistema: "ISO", d: 30, passo: 3.5, s: 46, k: 18.7, m: 25.6, arr: { d1: 31, d2: 56, h: 4 } },
{ id: "M36", sistema: "ISO", d: 36, passo: 4, s: 55, k: 22.5, m: 31, arr: { d1: 37, d2: 66, h: 5 } },
{ id: "1/2\"", sistema: "POL", d: k(0.5), passo: k(1 / 13), s: k(7 / 8), k: k(5 / 16), m: k(31 / 64), arr: { d1: k(17 / 32), d2: k(17 / 16), h: 4 } },
{ id: "5/8\"", sistema: "POL", d: k(0.625), passo: k(1 / 11), s: k(17 / 16), k: k(25 / 64), m: k(39 / 64), arr: { d1: k(11 / 16), d2: k(21 / 16), h: 4 } },
{ id: "3/4\"", sistema: "POL", d: k(0.75), passo: k(1 / 10), s: k(5 / 4), k: k(15 / 32), m: k(47 / 64), arr: { d1: k(13 / 16), d2: k(47 / 32), h: 4 } },
{ id: "7/8\"", sistema: "POL", d: k(0.875), passo: k(1 / 9), s: k(23 / 16), k: k(35 / 64), m: k(55 / 64), arr: { d1: k(15 / 16), d2: k(7 / 4), h: 4 } },
{ id: "1\"", sistema: "POL", d: k(1), passo: k(1 / 8), s: k(13 / 8), k: k(39 / 64), m: k(63 / 64), arr: { d1: k(9 / 8), d2: k(2), h: 4 } },
{ id: "1.1/8\"", sistema: "POL", d: k(1.125), passo: k(1 / 7), s: k(29 / 16), k: k(11 / 16), m: k(71 / 64), arr: { d1: k(5 / 4), d2: k(9 / 4), h: 4 } },
{ id: "1.1/4\"", sistema: "POL", d: k(1.25), passo: k(1 / 7), s: k(2), k: k(25 / 32), m: k(39 / 32), arr: { d1: k(11 / 8), d2: k(5 / 2), h: 4 } }
];
l.forEach(function (O) { O.fonte = O.sistema === "ISO" ? i : j; });
var m = {
"A325": { nome: "ASTM A325", norma: "ASTM F3125 grau A325 (antiga ASTM A325)", tipo: "estrutural" },
"A490": { nome: "ASTM A490", norma: "ASTM F3125 grau A490 (antiga ASTM A490)", tipo: "estrutural" },
"A307": { nome: "ASTM A307", norma: "ASTM A307 grau A (parafuso comum)", tipo: "comum" },
"8.8": { nome: "ISO 8.8", norma: "ISO 898-1 classe 8.8", tipo: "estrutural" },
"10.9": { nome: "ISO 10.9", norma: "ISO 898-1 classe 10.9", tipo: "estrutural" },
"F1554-36": { nome: "ASTM F1554 grau 36", norma: "ASTM F1554 grau 36 (chumbador)", tipo: "chumbador" }
};
function n(O) {
var P = String(O == null ? "" : O).replace(/\s+/g, "").replace(/,/g, ".").toUpperCase();
for (var Q = 0; Q < l.length; Q++) if (l[Q].id.toUpperCase() === P) return l[Q];
var R = Number(P.replace(/^M/, ""));
if (isFinite(R)) for (var S = 0; S < l.length; S++) if (Math.abs(l[S].d - R) < 0.05) return l[S];
return null;
}
var o = {
alargado: function (O) { return O <= 24 ? O + 5 : (O <= 27 ? O + 6 : O + 8); },
pouco: function (O) { return O <= 24 ? O + 6 : (O <= 27 ? O + 8 : O + 9.5); },
muito: function (O) { return 2.5 * O; }
};
var p = { tabela14: null, folgaFuro: null };
function q(O, P) {
O = b(O, NaN); if (!(O > 0)) return null;
var Q = O + (p.folgaFuro != null ? p.folgaFuro : 1.5);
if (!P || P === "padrao") return { d: c(Q), l: c(Q), tipo: "padrao", fonte: f + ", 6.3.6 / Tabela 12 — furo-padrão db + 1,5 mm (" + g + ")", conferido: true };
if (P === "alargado") { var R = o.alargado(O); return { d: c(R), l: c(R), tipo: P, fonte: f + ", Tabela 12 — furo alargado (" + h + ")", conferido: false }; }
if (P === "pouco" || P === "muito") return { d: c(Q), l: c(o[P](O)), tipo: P, fonte: f + ", Tabela 12 — furo " + (P === "pouco" ? "pouco" : "muito") + " alongado (" + h + ")", conferido: false };
return null;
}
var r = [
[k(0.5), 22, 19], [16, 29, 22], [k(0.625), 29, 22], [k(0.75), 32, 26], [20, 35, 27], [22, 38, 29], [k(0.875), 38, 29],
[24, 42, 31], [k(1), 44, 32], [27, 48, 34], [k(1.125), 51, 38], [30, 53, 38], [k(1.25), 57, 41], [36, 64, 46]
];
function s() { return p.tabela14 || r; }
function t(O, P) {
O = b(O, NaN); if (!(O > 0)) return null;
var Q = P === "serra", R = s().slice().sort(function (V, W) { return V[0] - W[0]; }), S = null, T = null;
for (var U = 0; U < R.length; U++) if (R[U][0] >= O - 0.05) { T = R[U]; break; }
if (T) S = Q ? T[1] : T[2];
else S = Math.ceil((Q ? 1.75 : 1.25) * O);
return { e: S, borda: Q ? "serra" : "laminada", fonte: f + ", 6.3.11 / Tabela 14 (" + h + ")", conferido: false };
}
function u(O) { O = b(O, 0); return { e: Math.min(12 * O, 150), fonte: f + ", 6.3.12 — 12 t e 150 mm (" + g + ")", conferido: true }; }
function v(O) { O = b(O, 0); return { min: c(2.7 * O), pref: c(3 * O), fonte: f + ", 6.3.9 — 2,7 db (de preferência 3 db) (" + g + ")", conferido: true }; }
function w(O, P) {
O = b(O, 0);
return P ? { e: Math.min(14 * O, 180), fonte: f + ", 6.3.10 b) — 14 t e 180 mm (aço resistente à corrosão, não pintado) (" + g + ")", conferido: true }
: { e: Math.min(24 * O, 300), fonte: f + ", 6.3.10 a) — 24 t e 300 mm (" + g + ")", conferido: true };
}
var x = [[6.35, 3], [12.5, 5], [19, 6], [Infinity, 8]];
function y(O) {
var P = b(O, 0), Q = x[x.length - 1][1];
for (var R = 0; R < x.length; R++) if (P <= x[R][0]) { Q = x[R][1]; break; }
return { perna: Q, fonte: f + ", Tabela 10 — tamanho mínimo da perna do filete (" + h + ")", conferido: false };
}
function z(O) {
O = O || {};
var P = O.tipo === "topo" ? "Topo" : "Filete", Q = O.lados === "um" ? "1 lado" : (O.lados === "contorno" ? "contorno" : "2 lados");
return P + " " + b(O.perna, 0) + " mm (" + Q + (O.campo ? ", campo" : ", oficina") + ")";
}
function A(O) {
O = O || {};
var P = n(O.id || O.d), Q = b(O.aperto, NaN);
if (!P || !(Q > 0)) return null;
var R = Math.max(0, Math.round(b(O.arruelas, 1))), S = Math.max(1, b(O.fios, 3));
var T = Math.max(0, b(O.ancoragem, 0));
var U = Q + R * P.arr.h + P.m + S * P.passo + T;
var V = P.sistema === "POL" ? e / 4 : 5;
var W = Math.ceil((U - 1e-6) / V) * V;
return { L: Math.round(W * 10) / 10, Lmin: Math.round(U * 10) / 10, passoComercial: V, fios: S, arruelas: R,
fonte: "aperto + " + R + " arruela(s) + porca + " + S + " fios de projeção, arredondado para " + (P.sistema === "POL" ? "1/4\"" : "5 mm") + " (" + h + ")" };
}
function B(O, P, Q) {
var R = Q[0] - P[0], S = Q[1] - P[1], T = R * R + S * S, U = T > 0 ? ((O[0] - P[0]) * R + (O[1] - P[1]) * S) / T : 0;
U = Math.max(0, Math.min(1, U));
var V = P[0] + U * R - O[0], W = P[1] + U * S - O[1]; return Math.sqrt(V * V + W * W);
}
function C(O, P) {
var Q = false;
for (var R = 0, S = P.length - 1; R < P.length; S = R++) {
var T = P[R], U = P[S];
if (((T[1] > O[1]) !== (U[1] > O[1])) && (O[0] < (U[0] - T[0]) * (O[1] - T[1]) / (U[1] - T[1]) + T[0])) Q = !Q;
}
return Q;
}
function D(O) {
O = O || {};
var P = d(O.furos), Q = d(O.contorno), R = b(O.t, 0), S = [], T = O.nome ? O.nome + ": " : "", U = { bordaMin: null, espMin: null };
function V(da, ea, fa, ga, ha, ia) { S.push({ tipo: da, texto: T + ea, item: fa, furo: ga != null ? ga : null, valor: ha, limite: ia }); }
P.forEach(function (da, ea) {
var fa = b(da.db, 0), ga = "furo " + (da.id || ea + 1) + " (Ø" + fa + ")";
if (Q.length >= 3) {
var ha = Infinity;
for (var ia = 0; ia < Q.length; ia++) ha = Math.min(ha, B([da.x, da.y], Q[ia], Q[(ia + 1) % Q.length]));
if (!C([da.x, da.y], Q)) { V("fora", ga + " está FORA da chapa", f, ea, 0, 0); return; }
var ja = t(fa, O.borda), ka = u(R);
U.bordaMin = U.bordaMin == null ? ha : Math.min(U.bordaMin, ha);
if (ha < ja.e - 0.05) V("bordaMin", ga + ": " + c(ha) + " mm até a borda — mínimo " + ja.e + " mm (borda " + (ja.borda === "serra" ? "cortada com serra ou tesoura" : "laminada ou cortada a maçarico") + ")", "6.3.11 / Tabela 14", ea, c(ha), ja.e);
if (R > 0 && !O.ignorarMaxBorda && ha > ka.e + 0.05) V("bordaMax", ga + ": " + c(ha) + " mm até a borda — máximo " + c(ka.e) + " mm (12 t, até 150 mm)", "6.3.12", ea, c(ha), c(ka.e));
}
});
for (var W = 0; W < P.length; W++) {
var X = Infinity;
for (var Y = 0; Y < P.length; Y++) {
if (W === Y) continue;
var Z = P[W], _ = P[Y], $ = Math.sqrt(Math.pow(Z.x - _.x, 2) + Math.pow(Z.y - _.y, 2));
X = Math.min(X, $);
if (Y > W) {
var aa = Math.max(b(Z.db, 0), b(_.db, 0)), ba = v(aa);
U.espMin = U.espMin == null ? $ : Math.min(U.espMin, $);
if ($ < ba.min - 0.05) V("espMin", "furos " + (Z.id || W + 1) + " e " + (_.id || Y + 1) + ": " + c($) + " mm entre centros — mínimo 2,7 db = " + ba.min + " mm", "6.3.9", W, c($), ba.min);
else if ($ < ba.pref - 0.05) V("espPref", "furos " + (Z.id || W + 1) + " e " + (_.id || Y + 1) + ": " + c($) + " mm entre centros — a norma recomenda 3 db = " + ba.pref + " mm", "6.3.9", W, c($), ba.pref);
}
}
if (P.length > 1 && R > 0 && !O.ignorarMaxEsp && isFinite(X)) {
var ca = w(R, O.intemperismo);
if (X > ca.e + 0.05) V("espMax", "furo " + (P[W].id || W + 1) + ": " + c(X) + " mm até o furo vizinho — máximo " + c(ca.e) + " mm", "6.3.10", W, c(X), c(ca.e));
}
}
return { ok: !S.some(function (da) { return da.tipo !== "espPref"; }), avisos: S, medidas: U };
}
function E(O, P) {
var Q = t(O, P), R = v(O);
return { borda: Math.ceil(Q.e / 5) * 5, passo: Math.ceil(R.pref / 5) * 5 };
}
var F = {
cisalRosca: { v: 0.40, item: "6.3.3.2", texto: "Fv,Rd = 0,40·Ab·fub/γa2 por plano de corte, rosca no plano (0,50 fora do plano)" },
cisalFora: { v: 0.50, item: "6.3.3.2", texto: "Fv,Rd = 0,50·Ab·fub/γa2 por plano de corte, rosca fora do plano" },
tracao: { v: 0.75, item: "6.3.3.1", texto: "Ft,Rd = 0,75·Ab·fub/γa2" },
interacao: { item: "6.3.3.4", texto: "(Ft,Sd/Ft,Rd)² + (Fv,Sd/Fv,Rd)² ≤ 1,0" },
contato1: { v: 1.2, item: "6.3.3.3", texto: "Fc,Rd = 1,2·lf·t·fu/γa2 (rasgamento entre furos ou furo-borda)" },
contato2: { v: 2.4, item: "6.3.3.3", texto: "Fc,Rd ≤ 2,4·db·t·fu/γa2 (pressão de contato), furo-padrão, deformação no furo considerada" },
bloco: { item: "6.5.6", texto: "Fr,Rd = (0,60·fu·Anv + Cts·fu·Ant)/γa2 ≤ (0,60·fy·Agv + Cts·fu·Ant)/γa2" },
liquida: { item: "5.2.3 e 5.2.5", texto: "Nt,Rd = Ae·fu/γa2, Ae = Ct·An; An com furo + 2,0 mm (5.2.4.1); Ct = 1 − ec/lc (cantoneira/perfil parafusado; 0,60 ≤ Ct ≤ 0,90)" },
furoLiq: { v: 2.0, item: "5.2.4.1", texto: "diâmetro do furo nas áreas líquidas = furo-padrão + 2,0 mm" },
solda: { item: "6.2.5 / Tabela 8", texto: "filete: Fw,Rd = 0,60·Aw·fw/γw2 (Aw = 0,707·dw·Lw); metal-base 0,60·AMB·fy/γa1" },
soldaMin: { item: "Tabela 10", texto: "perna mínima do filete pela parte menos espessa" },
soldaComp: { item: "6.2.6.2", texto: "comprimento efetivo do filete ≥ 4·dw e ≥ 40 mm" },
concreto: { item: "6.6.1", texto: "σc,Rd = fck·√(A2/A1)/(γc·γn) ≤ fck/γc (pressão de contato na área carregada), γc = γn = 1,4" },
gamas: { item: "Tabela 3 e 6.2.5", texto: "γa1 = 1,10; γa2 = 1,35; γw2 = 1,35" }
};
var G = {
"2008": { ano: "2008", deslocPequena: 1.10, deslocMedia: 1.40, itemDesloc: "4.9.4 (pequena ≤ 1,1; média ≤ 1,4)", itemComp: "5.3 e Anexo F (fator Q)", itemEsb: "5.3.4.1 (≤ 200)" },
"2024": { ano: "2024", deslocPequena: 1.13, deslocMedia: 1.55, itemDesloc: "4.10 (limites 1,13 e 1,55)", itemComp: "5.3 e Anexo E (área efetiva)", itemEsb: "5.3.7.1 (recomendado ≤ 200)" }
};
function H() { var O = String(N.EDICAO_8800 || "2008"); return G[O] ? O : "2008"; }
function I() { return G[H()]; }
function J() { return "NBR 8800:" + H(); }
function K(O) { var P = I(); return O <= P.deslocPequena ? "pequena" : O <= P.deslocMedia ? "média" : "grande"; }
var L = [
{ tema: "Compressão", item: "5.3.2 e Anexo F.3.2", texto: "tensão σ para a largura efetiva de elementos AA: usada σ = χ·fy com o χ de Q = 1,0 (a opção σ = fy, conservadora, fica em AcoDim8800.opcoes.sigmaQa2008)" },
{ tema: "Compressão", item: "Anexo F, Tabela F.1", texto: "kc = 4/√(h/tw) com 0,35 ≤ kc ≤ 0,76 nas mesas de perfis soldados (grupo 5)" },
{ tema: "Compressão", item: "5.3.4.4", texto: "esbeltez equivalente da cantoneira simples ligada por uma aba (72 + 0,75·L/rx1; 32 + 1,25·L/rx1)" },
{ tema: "FLT", item: "Anexo G, Tabela G.1", texto: "λr e Mcr de perfil I/U (β1 = (fy − σr)·W/(E·J); σr = 0,30·fy) e Cb multiplicando a reta inelástica, limitado a Mpl" },
{ tema: "FLT", item: "5.4.2.3", texto: "Cb = 12,5·Mmáx/(2,5·Mmáx + 3·MA + 4·MB + 3·MC) ≤ 3,0 (sem o fator Rm de seção monossimétrica)" },
{ tema: "Ligações", item: "6.3.3.2", texto: "parafuso ao cisalhamento Fv,Rd = 0,40·Ab·fub/γa2 com a rosca no plano de corte e 0,50 fora (js/acoligcalc.js)" },
{ tema: "Ligações", item: "6.6.1", texto: "pressão no concreto σc,Rd = fck·√(A2/A1)/(γc·γn) ≤ fck, com γn = 1,4 e √(A2/A1) ≤ 2 (js/acoligcalc.js)" },
{ tema: "Ligações", item: "5.3.4.4 e Anexo F", texto: "mão-francesa de cantoneira simples: esbeltez efetiva do AISC 360-16 E5 (a 2008 tem expressão própria em 5.3.4.4) e Q do grupo 3 (abas de cantoneira)" },
{ tema: "Ligações", item: "6.2.5, Tabela 8 e Tabela 10", texto: "tubo soldado na alma do U (js/metaltubou.js): filete no contorno da pegada com Fw,Rd = 0,60·Aw·fw/γw2 sem o acréscimo direcional; perna mínima pela parte MENOS espessa (Tabela 10) e perna ≤ parede (critério do projeto)" },
{ tema: "Ligações", item: "fora da NBR 8800/16239", texto: "alma do U sob a ponta de tubo: EN 1993-1-8:2005 Tabela 7.11 (face do banzo RHS, nó T/Y) e kn da 7.5.2.1 POR ANALOGIA, fora da validade da Tabela 7.8 (β < 0,25; b0/t0 > 35) — de memória, conferir no texto do EN" },
{ tema: "Ligações", item: "fora da NBR 8800", texto: "alma do U sob chapa de ligação: AISC 360-16 Tabela K1.2 com Qf = 1 − 0,3·U·(1 + U) (js/metalligdim.js almaU) — o Qf do AISC para HSS RETANGULAR é outro (conferir); a correção do tubo no U reaproveita essa verificação" },
{ tema: "Análise", item: "4.9.4 e 4.9.7", texto: "deslocabilidade pequena ≤ 1,1 e média ≤ 1,4; média → rigidez reduzida a 80 %; forças nocionais 0,3 %" }
];
function M(O) { var P = F[O]; return P ? f + ", " + P.item + " (conferir no texto)" : f; }
var N = {
LIGDIM: F, itemLig: M,
EDICAO_8800: "2008", EDICOES_8800: G, ed8800: H, dados8800: I, norma8800: J, deslocabilidade: K, CONFERIR_8800: L,
FONTE_8800: f, PARTIDA: h, PARAFUSOS: l, CLASSES: m, TAB14: r, TAB10: x, RHO_ACO: 7850,
AJUSTES: p,
parafuso: n, furo: q, bordaMin: t, bordaMax: u, espMin: v, espMax: w,
soldaMin: y, soldaRotulo: z, comprimento: A, conferir: D, partida: E,
fontes: function () {
return [
{ regra: "Furo-padrão = db + 1,5 mm", item: "NBR 8800:2008, 6.3.6 / Tabela 12", situacao: "conferido" },
{ regra: "Furo alargado e alongados", item: "NBR 8800:2008, Tabela 12", situacao: "valor de partida, editável" },
{ regra: "Espaçamento mínimo 2,7 db (preferível 3 db)", item: "NBR 8800:2008, 6.3.9", situacao: "conferido" },
{ regra: "Espaçamento máximo 24 t / 300 mm (14 t / 180 mm sem pintura)", item: "NBR 8800:2008, 6.3.10", situacao: "conferido" },
{ regra: "Distância mínima à borda", item: "NBR 8800:2008, 6.3.11 / Tabela 14", situacao: "valor de partida, editável" },
{ regra: "Distância máxima à borda 12 t / 150 mm", item: "NBR 8800:2008, 6.3.12", situacao: "conferido" },
{ regra: "Perna mínima do filete", item: "NBR 8800:2008, Tabela 10", situacao: "valor de partida, editável" },
{ regra: "Cabeça, porca e arruela do parafuso", item: "ISO 4014/4032/7089; ASME B18.2.6, ASTM A563, ASTM F436", situacao: "catálogo, conferir no fornecedor" },
{ regra: "Projeção do parafuso além da porca (3 fios)", item: "prática de montagem", situacao: "valor de partida, editável" }
];
}
};
a.BimMetalNorma = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
