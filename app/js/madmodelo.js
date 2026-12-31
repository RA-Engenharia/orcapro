/*RA:763de9e079b13ca79ca8d617aca53628:6eb3c198cd5e80e60647dab8f6ca567b*/
(function (a) {
"use strict";
var b = {};
b.QUIOSQUE = {
sistema: "madeira V18 (revit_madeira): x ao longo do quiosque, y transversal, z = 0 no piso acabado (+17,5)",
fonte: "madeira_quiosque.json + v18_sobreposicao.json + calc_piso_v18.json (08/10/2026)",
chaveNivelApoio: "topo_concreto",
chavePilaretes: "pilaretes_v18",
vergaFrenteBar: { grupo: "WF_VERGA", nomeContem: "frente do bar", grupoCype: "VERGA" },
semTravar: { "14": "frente do bar aberta acima do peitoril (V18)" },
cotaCobInf: 3.0,
chaveCobInterna: "coberturas internas dos blocos (apoiadas nas paredes)",
hipoteses: { CP: 1, SCpiso: 2, SCcob: 3, V1: 4, V2: 5, V3: 6, V4: 7 },
familia: { PISO_VIGA: "VP", PISO_BARROTE: "BAR", PISO_REQUADRO: "BAR", PISO_TESTEIRA: "TEST", PISO_DORMENTE: "DORM",
COB_INF_VIGA: "COB", COB_INF_BLOQ: "COB", COB_SUP_VIGA: "COB", FORRO_BARROTE: "FORRO", WF_GUIA_SUP: "GUIA", VERGA: "VERGA" },
material: { Tatajuba: ["Dicotiledônea C40, 2ª categoria", 1000.0], Pinus: ["Conífera C25", 600.0] },
prioridade: { VP: 6, GUIA: 5, DORM: 5, BAR: 4, COB: 4, VERGA: 3, FORRO: 3, TEST: 2 },
travamento: {
S: 0.16, B_CHAPA: 1.20, T_CHAPA: 11.0, G_CHAPA: 500.0, D: 2.4, LP: 38.1, RHO_M_MAD: 420.0, RED_RIGIDEZ: 0.50,
PREGO_REF: [2.7, 48.3],
REFORCO: {
"01": [2, 0.050],
"11": [2, 0.040, [3.4, 55.2]],
"09": [2, 0.075],
"02": [2, 0.075],
"10": [2, 0.075]
}
}
};
b.REGRAS = [
"(cada uma com o porquê):",
" 1. Peça horizontal = barra no EIXO da peça (z do eixo); pilar composto 4×(7×7) = uma barra no centro do conjunto, S-140×140",
"    (mesma área, como no R01). Peças \"dupla\" lado a lado (mesmo grupo, paralelas, encostadas) = uma barra com b somado.",
" 2. Peça apoiada EM CIMA de outra (folga entre faces ≤ 5 cm — o Painel Wall de 4 cm fica entre o dormente e o barrote) = barra",
"    vertical curta (etiqueta LIG_ROT) do eixo da de baixo ao eixo da de cima, rotulada do lado da de baixo: o barrote é contínuo",
"    sobre a VP mas não torce a VP (tirefond inclinado L10 não transmite momento).",
" 3. Ponta de peça encostada na LATERAL de outra no mesmo nível (cantoneira L08/L14/L15, tirefond L04, requadro, testeira) =",
"    conector curto (LIG_ROT) do eixo da que recebe até a ponta, rotulado do lado da que recebe.",
" 4. Cobertura no pilar composto (L03: viga no vão do pilar, barras M10 atravessando) = ligação RÍGIDA (LIG_RIG) — mesma premissa",
"    do R01/R02 (pórtico; a favor do pilar). Barrote da fila no pilar (L15, cantoneiras) = rotulado (regra 3).",
" 5. Apoio da madeira no pilarete: nó engastado no topo do concreto (−0,66, cota ÚNICA para o CYPECAD importar) e barra curta até o",
"    eixo da VP em GARFO (só o giro de flexão da VP livre; torção presa — rótula nos 2 planos fazia a viga rolar no R02).",
"    Pé do pilar (L01, uma barra M16 colada) = rótula (LIG_ROT do apoio até −0,62).",
" 6. Parede de wood frame = PLACA por trecho cheio (sem vão de porta, b ≥ h/4), entre o eixo do dormente e o da guia superior,",
"    material genérico com E da rigidez da chapa pregada (paineis_travamento.k_trecho, mesma fórmula do R01: placas_travamento.py);",
"    peso ≈ 0 (o peso da parede vai como CP no dormente — calc_piso_v18 \"paredes\").",
" 7. Nós a menos de 1 cm viram um (barras de 4–17 mm do R02 não se clicam no CYPE)."
].join("\n");
var c = {
tolNo: 0.01,
tolSeg: 0.04,
folgaApoio: 0.05,
hParede: 2.45,
rPilar: 0.105,
scCob: 0.50,
ventoBorda: 0.725,
ventoPilar: 0.343,
prefixoArquivo: "c3d_V18_",
rotulaVertical: "baixo",
garfoBarrote: true
};
function d(D, E) {
if (!isFinite(D)) { return String(D); }
var F = D < 0 || (D === 0 && 1 / D < 0);
var G = Math.abs(D);
var H = G.toFixed(E);
var I = G.toFixed(Math.min(100, E + 40));
var J = I.indexOf(".");
var K = I.slice(J + 1);
var L = K.slice(E);
if (L.length && L.charAt(0) === "5" && /^50*$/.test(L)) {
var M = I.slice(0, J + 1 + E);
if (E === 0) { M = I.slice(0, J); }
var N = M.charAt(M.length - 1);
if ((parseInt(N, 10) % 2) === 0) { H = M; }
}
return (F ? "-" : "") + H;
}
function e(D, E) {
if (D === 0) { return D; }
return parseFloat(d(D, E));
}
function f(D) {
if (D === 0) { return "0"; }
var E = parseInt(D.toExponential(5).split("e")[1], 10);
if (E < -4 || E >= 6) {
var F = D.toExponential(5).split("e");
var G = F[0].indexOf(".") >= 0 ? F[0].replace(/0+$/, "").replace(/\.$/, "") : F[0];
var H = parseInt(F[1], 10);
return G + "e" + (H < 0 ? "-" : "+") + (Math.abs(H) < 10 ? "0" : "") + Math.abs(H);
}
var I = D.toPrecision(6);
if (I.indexOf(".") >= 0) { I = I.replace(/0+$/, "").replace(/\.$/, ""); }
return I;
}
function g(D, E) {
var F = D % E;
var G = (D - F) / E;
if (F !== 0 && ((E < 0) !== (F < 0))) { G -= 1; }
var H;
if (G !== 0) {
H = Math.floor(G);
if (G - H > 0.5) { H += 1; }
} else {
H = 0;
}
return H;
}
function h(D) {
var E = D.length, F, G, H;
if (E < 8) {
H = 0;
for (F = 0; F < E; F++) { H += D[F]; }
return H;
}
if (E <= 128) {
var I = [];
for (G = 0; G < 8; G++) { I[G] = D[G]; }
for (F = 8; F < E - (E % 8); F += 8) {
for (G = 0; G < 8; G++) { I[G] += D[F + G]; }
}
H = ((I[0] + I[1]) + (I[2] + I[3])) + ((I[4] + I[5]) + (I[6] + I[7]));
for (; F < E; F++) { H += D[F]; }
return H;
}
var J = E >> 1; J -= J % 8;
return h(D.slice(0, J)) + h(D.slice(J));
}
function i(D) { return h(D) / D.length; }
function j(D, E, F) {
var G = F - 1, H = E - D, I = H / G, J = [], K;
for (K = 0; K < F; K++) { J.push(I === 0 ? (K / G) * H + D : K * I + D); }
J[F - 1] = E;
return J;
}
function k(D) { var E = 0, F; for (F = 0; F < D.length; F++) { E += D[F]; } return E; }
function l(D) { var E = D[0], F; for (F = 1; F < D.length; F++) { if (D[F] < E) { E = D[F]; } } return E; }
function m(D) { var E = D[0], F; for (F = 1; F < D.length; F++) { if (D[F] > E) { E = D[F]; } } return E; }
function n(D, E, F) { return Math.min(Math.max(D, E), F); }
function o(D) { return Math.ceil(D); }
function p(D) { return D.slice().sort(function (E, F) { return E - F; }); }
function q(D) {
if (typeof D === "number") { return String(D); }
var E = D.indexOf("'") >= 0 && D.indexOf("\"") < 0 ? "\"" : "'";
return E + D.replace(/\\/g, "\\\\").replace(new RegExp(E, "g"), "\\" + E) + E;
}
function r(D) {
var E = [], F;
for (F in D) { if (Object.prototype.hasOwnProperty.call(D, F)) { E.push(q(F) + ": " + D[F]); } }
return "{" + E.join(", ") + "}";
}
function s(D, E) { var F = [], G; for (G = 0; G < D.length; G++) { F.push(D[G] - E[G]); } return F; }
function t(D, E) { var F = [], G; for (G = 0; G < D.length; G++) { F.push(D[G] + E[G]); } return F; }
function u(D, E) { var F = [], G; for (G = 0; G < D.length; G++) { F.push(D[G] * E); } return F; }
function v(D, E) { var F = 0, G; for (G = 0; G < D.length; G++) { F += D[G] * E[G]; } return F; }
function w(D) { return Math.sqrt(v(D, D)); }
function x(D, E) { return [D[1] * E[2] - D[2] * E[1], D[2] * E[0] - D[0] * E[2], D[0] * E[1] - D[1] * E[0]]; }
function y(D, E) { return D[0] * E[1] - D[1] * E[0]; }
function z(D) { var E = [], F; for (F = 0; F < D.length; F++) { E.push(e(D[F], 4)); } return E; }
function A(D) { return [D[0], D[1]]; }
function B(D) {
var E = Math.pow(D.RHO_M_MAD, 1.5) * Math.pow(D.D, 0.8) / 30.0;
function F(J) { return Math.pow(D.RHO_M_MAD, 1.5) * Math.pow(J, 0.8) / 30.0; }
var G = F(D.PREGO_REF[0]);
function H(J, K, L, M) {
var N = J * J / L * (J / 6 + K / 2);
var O = K * K / L * (J / 2 + K / 6);
var P = M * N * O / ((N + O) * K * K);
var Q = D.G_CHAPA * D.T_CHAPA * (J * 1000) / (K * 1000);
return 1.0 / (1.0 / P + 1.0 / Q);
}
function I(J, K, L, M, N) {
var O = g(J, D.B_CHAPA), P = J - O * D.B_CHAPA;
var Q = O * H(D.B_CHAPA, K, L, N);
if (P > 0.05) { Q += H(P, K, L, N); }
return Q * D.RED_RIGIDEZ * M;
}
return { S: D.S, REFORCO: D.REFORCO, KSER: E, KSER_REF: G, kserPrego: F, kTrecho: I };
}
b.gerar = function (D, E) {
E = E || {};
var F, G = {};
for (F in c) { G[F] = (E[F] !== undefined) ? E[F] : c[F]; }
var H = E.obra || b.QUIOSQUE;
var I = E.sobreposicao, J = E.calcPiso, K = E.cargasCype, L = E.ventoParedes;
if (!D || !D.pecas || !I || !J || !K || !L) {
throw new Error("MadModelo.gerar: faltam fonte.pecas, opcoes.sobreposicao, calcPiso, cargasCype ou ventoParedes");
}
if (G.rotulaVertical !== "baixo" && G.rotulaVertical !== "cima") throw new Error("MadModelo.gerar: rotulaVertical deve ser \"baixo\" ou \"cima\"");
var M = B(H.travamento);
var N = G.tolNo, O = G.tolSeg, P = G.folgaApoio, Q = G.hParede, R = G.rPilar;
var S = D.piso_pw.niveis[H.chaveNivelApoio];
var T = L.q_kPa, U = L.Ca;
var V = K.cobertura_g_kN_m2, W = G.scCob;
var X = K.parede_kN_por_parcela[H.chaveCobInterna];
var Y = G.ventoBorda, Z = G.ventoPilar;
var _ = H.hipoteses;
var $ = [["V1", [1.0, 0, 0]], ["V2", [-1.0, 0, 0]], ["V3", [0, 1.0, 0]], ["V4", [0, -1.0, 0]]];
var aa = H.familia, ba = H.material, ca = H.prioridade;
var da = [];
var ea = [];
function fa(sg, tg, ug, vg, wg, xg, yg, zg, Ag, Bg) {
this.id = sg; this.grupo = tg; this.fam = ug;
this.a = vg.slice(); this.b = wg.slice();
this.L = w(s(this.b, this.a));
this.u = [(this.b[0] - this.a[0]) / this.L, (this.b[1] - this.a[1]) / this.L, (this.b[2] - this.a[2]) / this.L];
this.hw = xg / 2.0; this.hv = yg / 2.0;
this.larg = xg; this.alt = yg; this.esp = zg; this.ids = Ag; this.nome = Bg;
this.pts = [0.0, this.L];
}
fa.prototype.P = function (sg) { return [this.a[0] + this.u[0] * sg, this.a[1] + this.u[1] * sg, this.a[2] + this.u[2] * sg]; };
fa.prototype.s_de = function (sg) { return v(s(sg, this.a), this.u); };
fa.prototype.z = function (sg) { return this.P(sg)[2]; };
fa.prototype.horizontal = function () { return Math.abs(this.u[2]) < 0.3; };
fa.prototype.etiq = function () {
if (this.fam === "PILAR") { return "PILAR"; }
if (this.fam === "COB" && (this.a[2] + this.u[2] * this.L / 2) < H.cotaCobInf) {
return "COBINF_" + f(e(this.larg * 100, 1)) + "x" + f(e(this.alt * 100, 1));
}
return this.fam + "_" + f(e(this.larg * 100, 1)) + "x" + f(e(this.alt * 100, 1));
};
function ga(sg) {
var tg = sg.p0, ug = sg.p1;
var vg = s(ug, tg), wg = w(vg);
var xg = [vg[0] / wg, vg[1] / wg, vg[2] / wg];
var yg = sg.dir_largura.slice();
var zg = v(yg, xg);
yg = s(yg, u(xg, zg));
var Ag = w(yg);
yg = [yg[0] / Ag, yg[1] / Ag, yg[2] / Ag];
var Bg = x(xg, yg);
var Cg = sg.extensoes_m[1], Dg = sg.extensoes_m[2];
var Eg = Math.abs(yg[2]) * Cg + Math.abs(Bg[2]) * Dg;
var Fg = sg.secao_cm[0] / 100.0, Gg = sg.secao_cm[1] / 100.0;
return (Math.abs(Eg - Gg) <= Math.abs(Eg - Fg)) ? [Fg, Gg] : [Gg, Fg];
}
function ha(sg) {
if (Object.prototype.hasOwnProperty.call(sg, "grupo_cype")) { return sg.grupo_cype; }
var tg = H.vergaFrenteBar;
if (tg && sg.grupo === tg.grupo && sg.nome.indexOf(tg.nomeContem) >= 0) { return tg.grupoCype; }
return sg.grupo;
}
var ia = [], ja, ka, la, ma;
for (ja = 0; ja < D.pecas.length; ja++) {
if (Object.prototype.hasOwnProperty.call(aa, ha(D.pecas[ja]))) { ia.push(D.pecas[ja]); }
}
var na = [];
var oa = {};
var pa, qa, ra, sa, ta, ua, va, wa, xa, ya, za, Aa;
for (ja = 0; ja < ia.length; ja++) {
la = ia[ja];
if (oa[la.id]) { continue; }
za = ga(la); qa = za[0]; ra = za[1];
sa = la.p0; ta = la.p1;
pa = null;
for (ka = ja + 1; ka < ia.length; ka++) {
ma = ia[ka];
if (oa[ma.id] || ha(ma) !== ha(la)) { continue; }
ua = ma.p0; va = ma.p1;
if (Math.min(w(s(ua, sa)) + w(s(va, ta)), w(s(ua, ta)) + w(s(va, sa))) < 2 * (qa + 0.02)) {
Aa = ga(ma); wa = Aa[0]; xa = Aa[1];
var Ba = [((ua[0] + va[0]) - (sa[0] + ta[0])) / 2, ((ua[1] + va[1]) - (sa[1] + ta[1])) / 2, ((ua[2] + va[2]) - (sa[2] + ta[2])) / 2];
if (Math.abs(xa - ra) < 0.005 && w(Ba) <= (qa + wa) / 2 + 0.01) { pa = ma; break; }
}
}
ya = ((la.especie || "").indexOf("Pinus") >= 0) ? "Pinus" : "Tatajuba";
if (pa !== null) {
oa[pa.id] = true;
wa = ga(pa)[0];
ua = pa.p0; va = pa.p1;
if (w(s(ua, sa)) > w(s(ua, ta))) { var Ca = ua; ua = va; va = Ca; }
na.push(new fa("M" + na.length, la.grupo, aa[ha(la)],
[(sa[0] + ua[0]) / 2, (sa[1] + ua[1]) / 2, (sa[2] + ua[2]) / 2], [(ta[0] + va[0]) / 2, (ta[1] + va[1]) / 2, (ta[2] + va[2]) / 2],
qa + wa, ra, ya, [la.id, pa.id], la.nome + " (dupla)"));
} else {
na.push(new fa("M" + na.length, la.grupo, aa[ha(la)], sa, ta, qa, ra, ya, [la.id], la.nome));
}
oa[la.id] = true;
}
var Da = {}, Ea = [];
for (ja = 0; ja < D.pecas.length; ja++) {
la = D.pecas[ja];
if (la.grupo === "PILAR_PECA") {
if (!Da[la.pilar]) { Da[la.pilar] = []; Ea.push(la.pilar); }
Da[la.pilar].push(la);
}
}
Ea.sort(function (sg, tg) { return parseInt(sg.slice(1), 10) - parseInt(tg.slice(1), 10); });
var Fa = [];
for (ja = 0; ja < Ea.length; ja++) {
var Ga = Ea[ja], Ha = Da[Ga];
var Ia = [], Ja = [], Ka = [], La = [];
for (ka = 0; ka < Ha.length; ka++) {
Ia.push(Ha[ka].p0[0]); Ja.push(Ha[ka].p0[1]);
Ka.push(Math.min(Ha[ka].p0[2], Ha[ka].p1[2])); La.push(Math.max(Ha[ka].p0[2], Ha[ka].p1[2]));
}
var Ma = k(Ia) / Ha.length, Na = k(Ja) / Ha.length;
var Oa = [];
for (ka = 0; ka < Ha.length; ka++) { Oa.push(Ha[ka].id); }
var Pa = new fa("M" + na.length, "PILAR_PECA", "PILAR", [Ma, Na, l(Ka)], [Ma, Na, m(La)],
0.21, 0.21, "Tatajuba", Oa, "Pilar composto " + Ga + " 4x(7x7)");
Pa.pilar = Ga;
na.push(Pa); Fa.push(Pa);
}
var Qa = [];
for (ja = 0; ja < na.length; ja++) { if (na[ja].fam !== "PILAR") { Qa.push(na[ja]); } }
var Ra = 0;
for (ja = 0; ja < Qa.length; ja++) { if (Qa[ja].ids.length > 1) { Ra++; } }
ea.push("barras-peça: " + Qa.length + " horizontais (" + Ra + " duplas fundidas) + " + Fa.length + " pilares");
var Sa = [];
function Ta(sg, tg) {
var ug = y(A(sg.u), A(tg.u));
if (Math.abs(ug) < 1e-6) { return null; }
var vg = [tg.a[0] - sg.a[0], tg.a[1] - sg.a[1]];
var wg = y(vg, A(tg.u)) / ug;
var xg = y(vg, A(sg.u)) / ug;
return [wg / Math.hypot(sg.u[0], sg.u[1]), xg / Math.hypot(tg.u[0], tg.u[1])];
}
function Ua(sg, tg) {
var ug = ca[sg.fam] !== undefined ? ca[sg.fam] : 1, vg = ca[tg.fam] !== undefined ? ca[tg.fam] : 1;
if (ug !== vg) { return ug > vg; }
return sg.larg * sg.alt >= tg.larg * tg.alt;
}
function Va(sg, tg, ug) { return tg < ug || tg > sg.L - ug; }
function Wa(sg, tg, ug, vg, wg) {
Sa.push({ tipo: sg, i: tg, j: ug, origem: vg, rot_livre: wg === undefined ? null : wg });
var xg = [tg, ug], yg;
for (yg = 0; yg < 2; yg++) {
if (xg[yg][0] instanceof fa) { xg[yg][0].pts.push(Math.min(Math.max(xg[yg][1], 0.0), xg[yg][0].L)); }
}
}
function Xa(sg, tg, ug) {
if (G.rotulaVertical === "cima") { Wa("LIG_ROT", sg, tg, ug); return; }
Wa("LIG_ROT", tg, sg, ug);
Sa[Sa.length - 1].vertical = true;
}
function Ya() {
if (G.rotulaVertical !== "baixo" || !G.garfoBarrote) return 0;
var sg = {}, tg, ug = 0;
for (tg = 0; tg < Sa.length; tg++) {
[Sa[tg].i[0], Sa[tg].j[0]].forEach(function (vg, wg) {
if (!(vg instanceof fa)) return;
var xg = sg[vg.id] || (sg[vg.id] = { M: vg, ok: true, ligs: [] });
if (Sa[tg].tipo === "LIG_ROT" && Sa[tg].vertical && wg === 1) xg.ligs.push(Sa[tg]); else xg.ok = false;
});
}
Object.keys(sg).forEach(function (vg) {
var wg = sg[vg], xg = wg.M;
if (!wg.ok || xg.grupo !== "PISO_BARROTE" || !wg.ligs.length) return;
var yg = x([0, 0, 1.0], xg.u), zg = w(yg); yg = z([yg[0] / zg, yg[1] / zg, yg[2] / zg]);
wg.ligs.forEach(function (Ag) { Ag.tipo = Math.abs(xg.u[0]) >= Math.abs(xg.u[1]) ? "GARFO_X" : "GARFO_Y"; Ag.rot_livre = yg; Ag.origem += " (garfo)"; ug++; });
});
return ug;
}
var Za = {};
function _a(sg, tg) { Za[sg] = (Za[sg] || 0) + (tg === undefined ? 1 : tg); }
var $a, ab, bb, cb, db, eb, fb, gb, hb, ib, jb, kb, lb, mb, nb, ob, pb, qb, rb, sb, tb, ub, vb, wb, xb, yb, zb, Ab, Bb, Cb, Db, Eb, Fb, Gb, Hb, Ib, Jb, Kb;
var Lb;
for ($a = 0; $a < Qa.length; $a++) {
bb = Qa[$a];
for (ab = $a + 1; ab < Qa.length; ab++) {
cb = Qa[ab];
if (!(bb.horizontal() && cb.horizontal())) { continue; }
db = Ta(bb, cb);
if (db === null) {
eb = Math.abs(y(A(bb.u), [cb.a[0] - bb.a[0], cb.a[1] - bb.a[1]]));
if (eb > bb.hw + cb.hw + 0.01) { continue; }
Lb = [bb.s_de(cb.a), bb.s_de(cb.b)];
fb = Math.min(Lb[0], Lb[1]); gb = Math.max(Lb[0], Lb[1]);
if (gb < 0.06 || fb > bb.L - 0.06) {
var Mb = [[bb.a, 0.0], [bb.b, bb.L]], Nb = [[cb.a, 0.0], [cb.b, cb.L]], Ob, Pb;
for (Ob = 0; Ob < 2; Ob++) {
for (Pb = 0; Pb < 2; Pb++) {
ib = Mb[Ob][0]; ob = Mb[Ob][1]; jb = Nb[Pb][0]; pb = Nb[Pb][1];
if (w(s(ib, jb)) < 0.08 && Math.abs(ib[2] - jb[2]) < bb.hv + cb.hv) {
if (Ua(bb, cb)) { kb = bb; lb = cb; mb = ob; nb = pb; } else { kb = cb; lb = bb; mb = pb; nb = ob; }
Wa("LIG_ROT", [kb, mb], [lb, nb], "topo de " + lb.etiq() + " com " + kb.etiq());
_a("de topo");
}
}
}
continue;
}
fb = Math.max(fb, 0.0); gb = Math.min(gb, bb.L);
if (gb - fb < 0.10) { continue; }
qb = (fb + gb) / 2;
rb = cb.z(cb.s_de(bb.P(qb))) - bb.z(qb);
sb = bb.hv + cb.hv;
if (Math.abs(rb) < sb - 0.02) {
if (Ua(bb, cb)) { kb = bb; lb = cb; } else { kb = cb; lb = bb; }
var Qb = [fb + 0.05, gb - 0.05], Rb;
for (Rb = 0; Rb < 2; Rb++) {
xb = bb.P(Qb[Rb]);
Wa("LIG_ROT", [kb, kb.s_de(xb)], [lb, lb.s_de(xb)], lb.etiq() + " encostada em " + kb.etiq());
}
_a("lado a lado", 2);
continue;
}
if (!(sb - 0.02 <= Math.abs(rb) && Math.abs(rb) <= sb + P)) { continue; }
if (rb > 0) { tb = bb; ub = cb; } else { tb = cb; ub = bb; }
vb = Math.max(2, Math.ceil((gb - fb - 0.10) / 0.60) + 1);
for (wb = 0; wb < vb; wb++) {
var Sb = fb + 0.05 + (gb - fb - 0.10) * wb / (vb - 1);
xb = bb.P(Sb);
Xa([ub, ub.s_de(xb)], [tb, tb.s_de(xb)], "apoio paralelo " + ub.etiq() + " sobre " + tb.etiq());
}
_a("paralelo", vb);
continue;
}
yb = db[0]; zb = db[1];
Ab = cb.hw + (bb.fam === "VERGA" ? 0.20 : 0.06); Bb = bb.hw + (cb.fam === "VERGA" ? 0.20 : 0.06);
if (!(-Ab <= yb && yb <= bb.L + Ab && -Bb <= zb && zb <= cb.L + Bb)) { continue; }
Cb = Math.min(Math.max(yb, 0.0), bb.L); Db = Math.min(Math.max(zb, 0.0), cb.L);
rb = cb.z(Db) - bb.z(Cb);
sb = bb.hv + cb.hv;
if (sb - 0.02 <= Math.abs(rb) && Math.abs(rb) <= sb + P) {
if (rb > 0) { tb = bb; ub = cb; Gb = Cb; nb = Db; } else { tb = cb; ub = bb; Gb = Db; nb = Cb; }
xb = ub.P(nb);
Gb = Math.min(Math.max(tb.s_de(xb), 0.0), tb.L);
Xa([ub, nb], [tb, Gb], ub.etiq() + " sobre " + tb.etiq());
_a("em cima");
} else if (Math.abs(rb) < sb - 0.02) {
Eb = Va(bb, yb, Ab); Fb = Va(cb, zb, Bb);
if (Eb && !Fb) {
kb = cb; lb = bb; mb = Db; nb = (yb < bb.L / 2 ? 0.0 : bb.L);
} else if (Fb && !Eb) {
kb = bb; lb = cb; mb = Cb; nb = (zb < cb.L / 2 ? 0.0 : cb.L);
} else if (Eb && Fb) {
if (Ua(bb, cb)) { kb = bb; lb = cb; mb = Cb; nb = (zb < cb.L / 2 ? 0.0 : cb.L); }
else { kb = cb; lb = bb; mb = Db; nb = (yb < bb.L / 2 ? 0.0 : bb.L); }
} else {
Jb = bb.P(Cb); Kb = cb.P(Db);
if (w(s(Jb, Kb)) < N) {
Wa("UNIR", [bb, Cb], [cb, Db], "cruzamento no mesmo nível");
} else {
if (Kb[2] > Jb[2]) { tb = bb; ub = cb; Gb = Cb; nb = Db; } else { tb = cb; ub = bb; Gb = Db; nb = Cb; }
Xa([ub, nb], [tb, Gb], "cruzamento " + bb.etiq() + " × " + cb.etiq());
}
_a("cruzamento");
continue;
}
Hb = lb.P(nb);
mb = Math.min(Math.max(kb.s_de(Hb), 0.0), kb.L);
Ib = kb.P(mb);
if (w(s(Hb, Ib)) < O) {
nb = nb + (nb === 0.0 ? (O + 0.005) : -(O + 0.005));
lb.pts.push(nb);
}
Wa("LIG_ROT", [kb, mb], [lb, nb], "ponta de " + lb.etiq() + " na lateral de " + kb.etiq());
_a("ponta na lateral");
}
}
}
var Tb, Ub, Vb, Wb, Xb, Yb, Zb, _b;
for (ja = 0; ja < Fa.length; ja++) {
Tb = Fa[ja];
Vb = A(Tb.a);
for (ka = 0; ka < Qa.length; ka++) {
Ub = Qa[ka];
if (!Ub.horizontal()) { continue; }
var $b = [Vb[0] - Ub.a[0], Vb[1] - Ub.a[1]];
var ac = Ub.u[0] * Ub.u[0] + Ub.u[1] * Ub.u[1];
Sb = Math.min(Math.max(v($b, A(Ub.u)) / Math.max(ac, 1e-9), 0.0), Ub.L);
Xb = Ub.P(Sb);
Wb = w([Xb[0] - Vb[0], Xb[1] - Vb[1]]);
if (!(Tb.a[2] - 0.01 <= Xb[2] && Xb[2] <= Tb.b[2] + 0.12)) { continue; }
if (Ub.fam === "COB" && Wb <= R + Ub.hw + 0.03) {
Yb = Math.min(Xb[2], Tb.b[2]);
Zb = Yb - Tb.a[2];
if (Wb < N && Math.abs(Xb[2] - Yb) < N) {
Wa("UNIR", [Tb, Zb], [Ub, Sb], Ub.etiq() + " no pilar " + Tb.pilar + " (L03)");
} else {
Wa("UNIR", [Tb, Zb], [Ub, Sb], Ub.etiq() + " no pilar " + Tb.pilar + " (L03, rígida: nó comum, excentricidade " + d(Wb * 1000, 0) + " mm)");
}
_a("cobertura no pilar");
} else if (Ub.grupo === "PISO_BARROTE" && Wb <= R + 0.10 && Va(Ub, Sb, 0.25)) {
Zb = Xb[2] - Tb.a[2];
_b = Sb < Ub.L / 2 ? 0.0 : Ub.L;
Wa("LIG_ROT", [Tb, Zb], [Ub, _b], "barrote da fila no pilar " + Tb.pilar + " (L15)");
_a("barrote no pilar");
}
}
}
var bc = I[H.chavePilaretes];
var cc = [], dc, ec, fc, gc, hc, ic, jc, kc, lc, mc, nc, oc;
for (ja = 0; ja < bc.length; ja++) {
dc = bc[ja];
ec = dc.xt - dc.dx_t / 2 - 0.02; fc = dc.yt - dc.dy_t / 2 - 0.02;
gc = dc.xt + dc.dx_t / 2 + 0.02; hc = dc.yt + dc.dy_t / 2 + 0.02;
ic = 0;
for (ka = 0; ka < Qa.length; ka++) {
Ub = Qa[ka];
if (Ub.grupo !== "PISO_VIGA") { continue; }
jc = C(Ub.a[0], Ub.a[1], Ub.b[0], Ub.b[1], ec, fc, gc, hc);
if (jc === null || jc.comprimento < 0.02) { continue; }
Sb = Ub.s_de([jc.mx, jc.my, Ub.a[2]]);
Sb = Math.min(Math.max(Sb, 0.0), Ub.L);
xb = Ub.P(Sb);
lc = x([0, 0, 1.0], Ub.u); nc = w(lc); lc = [lc[0] / nc, lc[1] / nc, lc[2] / nc];
mc = Math.abs(Ub.u[0]) >= Math.abs(Ub.u[1]) ? "APOIO_X" : "APOIO_Y";
if (Math.min(Math.abs(Ub.u[0]), Math.abs(Ub.u[1])) > 0.1) {
oc = Math.atan2(Math.abs(Ub.u[1]), Math.abs(Ub.u[0])) * (180.0 / Math.PI);
da.push(Ub.etiq() + " (" + Ub.nome.slice(0, 30) + ") inclinada " + d(oc, 0) + "° em planta: garfo no plano " + mc + " mais próximo (aproximação)");
lc = mc === "APOIO_X" ? [0, 1.0, 0] : [1.0, 0, 0];
}
Wa(mc, ["apoio", [xb[0], xb[1], S], dc.id], [Ub, Sb], "VP no pilarete " + dc.id + " (L09)", z(lc));
ic++;
}
for (ka = 0; ka < Fa.length; ka++) {
Tb = Fa[ka];
if (ec < Tb.a[0] && Tb.a[0] < gc && fc < Tb.a[1] && Tb.a[1] < hc) {
Wa("PE_PILAR", [Tb, 0.0], ["apoio", [Tb.a[0], Tb.a[1], S], dc.id], "pé do pilar " + Tb.pilar + " no pilarete " + dc.id + " (L01)");
ic++;
}
}
if (!ic) { da.push("pilarete " + dc.id + " sem madeira em cima"); }
cc.push(dc.id);
}
for (ja = 0; ja < Fa.length; ja++) {
Tb = Fa[ja];
var pc = false;
for (ka = 0; ka < Sa.length; ka++) { if (Sa[ka].i[0] === Tb && Sa[ka].j[0] === "apoio") { pc = true; break; } }
if (!pc) { da.push("pilar " + Tb.pilar + " fora de pilarete"); }
}
var qc = 0, rc = 0;
for (ja = 0; ja < Sa.length; ja++) {
if (Sa[ja].tipo.indexOf("APOIO") === 0) { qc++; }
if (Sa[ja].tipo === "PE_PILAR") { rc++; }
}
var sc = Ya();
ea.push("ligações: " + r(Za) + " | apoios VP " + qc + ", pés de pilar " + rc + (sc ? " | garfos em barrotes só apoiados em VP " + sc : ""));
for (ja = 0; ja < Fa.length; ja++) {
Tb = Fa[ja];
var tc = [];
for (ka = 0; ka < Sa.length; ka++) { if (Sa[ka].i[0] === Tb) { tc.push(Sa[ka].i[1]); } }
for (ka = 0; ka < Sa.length; ka++) { if (Sa[ka].j[0] === Tb) { tc.push(Sa[ka].j[1]); } }
var uc = tc.length ? m(tc) : Tb.L;
if (uc < Tb.L - 0.01) {
Tb.b = t(Tb.a, u(Tb.u, uc)); Tb.L = uc;
Tb.pts = Tb.pts.filter(function (sg) { return sg <= uc + 1e-6; });
}
}
var vc = {}, wc = {}, xc, yc;
for (ja = 0; ja < Qa.length; ja++) {
Ub = Qa[ja];
xc = /PN-(\d+)/.exec(Ub.nome) || /painel de wood frame (\d+)/.exec(Ub.nome);
if (!xc) { continue; }
yc = ("0" + parseInt(xc[1], 10)).slice(-2);
if (parseInt(xc[1], 10) >= 100) { yc = String(parseInt(xc[1], 10)); }
if (Ub.fam === "DORM") { (vc[yc] = vc[yc] || []).push(Ub); }
else if (Ub.fam === "GUIA") { (wc[yc] = wc[yc] || []).push(Ub); }
}
var zc = {};
for (ja = 0; ja < D.pecas.length; ja++) {
la = D.pecas[ja];
if (la.grupo === "WF_VERGA" && la.painel && la.nome.indexOf("Peitoril") < 0) {
yc = la.painel.slice(3);
(zc[yc] = zc[yc] || []).push([la.p0, la.p1]);
}
}
var Ac = H.semTravar;
var Bc = [];
var Cc = Object.keys(vc).sort();
var Dc, Ec, Fc, Gc, Hc, Ic, Jc, Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc, Vc, Wc, Xc, Yc, Zc, _c, $c, ad, bd, cd, dd;
for (ja = 0; ja < Cc.length; ja++) {
wb = Cc[ja];
if (Object.prototype.hasOwnProperty.call(Ac, wb)) {
da.push("painel " + wb + " não trava: " + Ac[wb]);
continue;
}
for (bd = 0; bd < vc[wb].length; bd++) {
Dc = vc[wb][bd];
Fc = [];
var ed = wc[wb] || [];
for (ad = 0; ad < ed.length; ad++) {
Ec = ed[ad];
if (Math.abs(Math.abs(v(A(Ec.u), A(Dc.u))) - 1) < 0.02 &&
Math.abs(y(A(Dc.u), [Ec.a[0] - Dc.a[0], Ec.a[1] - Dc.a[1]])) < 0.03) { Fc.push(Ec); }
}
if (!Fc.length) {
da.push("painel " + wb + ": sem guia superior no plano do dormente — sem placa");
continue;
}
Ec = Fc[0];
for (ad = 1; ad < Fc.length; ad++) { if ((Fc[ad].a[2] + Fc[ad].b[2]) > (Ec.a[2] + Ec.b[2])) { Ec = Fc[ad]; } }
Lb = [Dc.s_de(Ec.a), Dc.s_de(Ec.b)];
Gc = Math.min(Lb[0], Lb[1]); Hc = Math.max(Lb[0], Lb[1]);
Ic = Math.max(0.0, Gc); Jc = Math.min(Dc.L, Hc);
Kc = [];
var fd = zc[wb] || [];
for (cd = 0; cd < fd.length; cd++) {
var gd = Dc.s_de(fd[cd][0]) - 0.05, hd = Dc.s_de(fd[cd][1]) + 0.05;
Kc.push(gd <= hd ? [gd, hd] : [hd, gd]);
}
Kc.sort(function (sg, tg) { return sg[0] !== tg[0] ? sg[0] - tg[0] : sg[1] - tg[1]; });
Lc = []; Mc = Ic;
for (cd = 0; cd < Kc.length; cd++) {
if (Kc[cd][1] < Ic || Kc[cd][0] > Jc) { continue; }
if (Kc[cd][0] - Mc > 0.05) { Lc.push([Mc, Kc[cd][0]]); }
Mc = Math.max(Mc, Kc[cd][1]);
}
if (Jc - Mc > 0.05) { Lc.push([Mc, Jc]); }
for (cd = 0; cd < Lc.length; cd++) {
Oc = Lc[cd][0]; Pc = Lc[cd][1];
Nc = Pc - Oc;
if (Nc < 0.20) { continue; }
if (Nc < Q / 4) {
da.push("painel " + wb + ": trecho " + d(Nc, 2) + " m < h/4 — placa só para sustentar a guia (não conta no travamento)");
}
Dc.pts.push(Oc, Pc);
Qc = Ec.s_de(Dc.P(Oc)); Rc = Ec.s_de(Dc.P(Pc));
Ec.pts.push(Math.min(Math.max(Qc, 0), Ec.L), Math.min(Math.max(Rc, 0), Ec.L));
_c = M.REFORCO[wb];
if (_c) { Sc = _c[0]; Tc = _c[1]; } else { Sc = 1; Tc = M.S; }
Uc = _c ? (_c.length > 2 ? M.kserPrego(_c[2][0]) : M.KSER_REF) : M.KSER;
Vc = i([Ec.z(Math.min(Math.max(Qc, 0), Ec.L)), Ec.z(Math.min(Math.max(Rc, 0), Ec.L))]) - Dc.z(Oc);
Wc = M.kTrecho(Nc, Q, Tc, Sc, Uc);
Xc = Wc * Q / Vc;
Yc = Vc / Nc;
Zc = Xc * (2.6 * Yc + Math.pow(Yc, 3)) / 0.10;
Bc.push({ painel: wb, dormente: Dc, guia: Ec, trecho: [Oc, Pc], b_m: e(Nc, 3), H_m: e(Vc, 3),
conta_travamento: Nc >= Q / 4, faces: Sc, s_m: Tc, reforco: !!_c,
K_trecho_kN_m: e(Wc, 1), K_modelo_kN_m: e(Xc, 1), E_MPa: e(Zc / 1000.0, 1), t_m: 0.10, nu: 0.30 });
}
}
}
ea.push("placas (paredes que travam): " + Bc.length);
var id = [];
var jd = {};
function kd(sg) {
var tg = Math.floor(sg[0] / N), ug = Math.floor(sg[1] / N), vg = Math.floor(sg[2] / N);
var wg, xg, yg, zg, Ag, Bg;
for (wg = -1; wg <= 1; wg++) {
for (xg = -1; xg <= 1; xg++) {
for (yg = -1; yg <= 1; yg++) {
zg = jd[(tg + wg) + "," + (ug + xg) + "," + (vg + yg)];
if (!zg) { continue; }
for (Ag = 0; Ag < zg.length; Ag++) {
if (w(s(id[zg[Ag]], sg)) < N) { return zg[Ag] + 1; }
}
}
}
}
id.push(z(sg));
Bg = tg + "," + ug + "," + vg;
(jd[Bg] = jd[Bg] || []).push(id.length - 1);
return id.length;
}
for (ja = 0; ja < na.length; ja++) {
Ub = na[ja];
hb = p(Ub.pts);
var ld = [hb[0]];
for (ka = 1; ka < hb.length; ka++) {
Sb = hb[ka];
if (Sb - ld[ld.length - 1] >= O) { ld.push(Sb); }
else if (Sb >= Ub.L - 1e-9) { ld[ld.length - 1] = Ub.L; }
}
if (ld.length > 1 && ld[ld.length - 1] - ld[ld.length - 2] < O) { ld.splice(ld.length - 2, 1); }
Ub.nos_s = ld;
Ub.nos = ld.map(function (sg) { return kd(this.P(sg)); }, Ub);
}
function md(sg, tg) {
var ug = 0, vg = Math.abs(sg.nos_s[0] - tg), wg, xg;
for (wg = 1; wg < sg.nos_s.length; wg++) {
xg = Math.abs(sg.nos_s[wg] - tg);
if (xg < vg) { vg = xg; ug = wg; }
}
if (Math.abs(sg.nos_s[ug] - tg) > O + 1e-6) {
throw new Error("ponto " + d(tg, 3) + " fora dos nós de " + sg.id + " (" + sg.nome + ")");
}
return sg.nos[ug];
}
var nd = [];
function od(sg, tg, ug, vg) {
if (sg === tg) { return null; }
var wg = { id: nd.length + 1, i: sg, j: tg, grupo: ug }, xg;
for (xg in vg) { if (Object.prototype.hasOwnProperty.call(vg, xg) && vg[xg] !== null && vg[xg] !== undefined) { wg[xg] = vg[xg]; } }
nd.push(wg);
return wg.id;
}
var pd = {};
for (ja = 0; ja < na.length; ja++) {
Ub = na[ja];
pd[Ub.id] = [];
for (wb = 0; wb < Ub.nos.length - 1; wb++) {
var qd = od(Ub.nos[wb], Ub.nos[wb + 1], Ub.etiq(), {
desc: Ub.nome.slice(0, 60) + " " + (Ub.fam !== "PILAR" ? Ub.ids.join("/").slice(0, 40) : Ub.pilar), membro: Ub.id, seg: wb });
if (qd) { pd[Ub.id].push([Ub.nos_s[wb], Ub.nos_s[wb + 1], qd]); }
}
}
var rd = {};
var sd = [];
function td(sg) {
if (sg[0] === "apoio") {
var tg = kd(sg[1]); rd[tg] = sg[2];
return tg;
}
return md(sg[0], sg[1]);
}
for (ja = 0; ja < Sa.length; ja++) {
var ud = Sa[ja];
var vd = td(ud.i), wd = td(ud.j);
if (ud.tipo === "UNIR") {
if (vd !== wd) { sd.push([vd, wd]); }
continue;
}
var xd = { desc: ud.origem };
if (ud.tipo === "LIG_ROT" || ud.tipo === "PE_PILAR") { xd.art_ini = true; }
else if (ud.tipo.indexOf("APOIO") === 0 || ud.tipo.indexOf("GARFO") === 0) { xd.garfo_fim = true; xd.rot_livre = ud.rot_livre; }
od(vd, wd, ud.tipo, xd);
}
var yd = {};
function zd(sg) {
while (yd[sg] !== undefined && yd[sg] !== sg) { sg = yd[sg]; }
return sg;
}
for (ja = 0; ja < sd.length; ja++) {
var Ad = zd(sd[ja][0]), Bd = zd(sd[ja][1]);
if (Ad !== Bd) { yd[Bd] = Ad; }
}
for (ja = 0; ja < nd.length; ja++) { nd[ja].i = zd(nd[ja].i); nd[ja].j = zd(nd[ja].j); }
nd = nd.filter(function (sg) { return sg.i !== sg.j; });
var Cd = {};
for (ja = 0; ja < na.length; ja++) { Cd[na[ja].id] = na[ja]; }
function Dd(sg) { return sg === "LIG_ROT" || sg === "PE_PILAR" || sg === "APOIO_X" || sg === "APOIO_Y" || sg === "GARFO_X" || sg === "GARFO_Y"; }
function Ed(sg) {
if (Dd(sg.grupo)) { return -1.0; }
var tg = Cd[sg.membro];
return ((tg && tg.larg) || 0.14) * ((tg && tg.alt) || 0.14);
}
var Fd = {}, Gd = [];
for (ja = 0; ja < nd.length; ja++) {
var Hd = Math.min(nd[ja].i, nd[ja].j) + "," + Math.max(nd[ja].i, nd[ja].j);
if (!Fd[Hd]) { Fd[Hd] = []; Gd.push(Hd); }
Fd[Hd].push(nd[ja]);
}
var Id = [], Jd = [];
for (ja = 0; ja < Gd.length; ja++) {
var Kd = Fd[Gd[ja]], Ld = Kd[0];
for (ka = 1; ka < Kd.length; ka++) { if (Ed(Kd[ka]) > Ed(Ld)) { Ld = Kd[ka]; } }
Jd.push(Ld);
for (ka = 0; ka < Kd.length; ka++) { if (Kd[ka] !== Ld) { Id.push([Kd[ka], Ld]); } }
}
if (Id.length) {
var Md = {};
for (ja = 0; ja < Id.length; ja++) { var Nd = Id[ja][0].grupo + " sob " + Id[ja][1].grupo; Md[Nd] = (Md[Nd] || 0) + 1; }
da.push(Id.length + " barras repetidas no mesmo par de nós retiradas (CYPE recusa): " + r(Md));
}
nd = nd.filter(function (sg) { return Jd.indexOf(sg) >= 0; });
for (ja = 0; ja < nd.length; ja++) { nd[ja].id = ja + 1; }
for (ja = 0; ja < na.length; ja++) { na[ja].nos = na[ja].nos.map(zd); }
pd = {};
for (ja = 0; ja < na.length; ja++) { pd[na[ja].id] = []; }
for (ja = 0; ja < nd.length; ja++) {
if (nd[ja].membro !== undefined) {
Ub = Cd[nd[ja].membro]; wb = nd[ja].seg;
pd[Ub.id].push([Ub.nos_s[wb], Ub.nos_s[wb + 1], nd[ja].id]);
}
}
for (ja = 0; ja < Id.length; ja++) {
if (Id[ja][0].membro !== undefined) {
Ub = Cd[Id[ja][0].membro]; wb = Id[ja][0].seg;
pd[Ub.id].push([Ub.nos_s[wb], Ub.nos_s[wb + 1], Id[ja][1].id]);
}
}
var Od = {};
for (wb in rd) { if (Object.prototype.hasOwnProperty.call(rd, wb)) { Od[zd(parseInt(wb, 10))] = rd[wb]; } }
rd = Od;
var Pd = {}, Qd = [];
for (ja = 0; ja < nd.length; ja++) { if (!Pd[nd[ja].grupo]) { Pd[nd[ja].grupo] = true; Qd.push(nd[ja].grupo); } }
function Rd(sg) { return sg.indexOf("LIG") === 0 || sg.indexOf("APOIO") === 0 || sg.indexOf("GARFO") === 0; }
var Sd = Qd.sort(function (sg, tg) {
var ug = Rd(sg), vg = Rd(tg);
if (ug !== vg) { return ug ? 1 : -1; }
return sg < tg ? -1 : (sg > tg ? 1 : 0);
});
ea.push("nós " + id.length + " | barras " + nd.length + " | etiquetas " + Sd.length + ": " + Sd.join(", "));
var Td = [];
for (ja = 0; ja < nd.length; ja++) {
if (w(s(id[nd[ja].i - 1], id[nd[ja].j - 1])) < 0.03) { Td.push(nd[ja]); }
}
if (Td.length) {
da.push(Td.length + " barras com menos de 3 cm (CYPE não clica): [" + Td.slice(0, 10).map(function (sg) {
return "(" + sg.id + ", " + q(sg.grupo) + ", " + q(sg.desc.slice(0, 40)) + ")"; }).join(", ") + "]");
}
var Ud = {}, Vd;
for (ja = 0; ja < na.length; ja++) {
Ub = na[ja];
Vd = Ub.etiq();
if (Ud[Vd]) { continue; }
if (Ub.fam === "PILAR") {
Ud[Vd] = { serie: "Maciça h140", perfil: "S-140x140", b_cm: 14, h_cm: 14, material: ba.Tatajuba[0] };
} else {
Ud[Vd] = { serie: "RA Quiosque", perfil: f(e(Ub.larg * 100, 1)) + "x" + f(e(Ub.alt * 100, 1)),
b_cm: e(Ub.larg * 100, 1), h_cm: e(Ub.alt * 100, 1), material: ba[Ub.esp][0], especie: Ub.esp };
}
}
var Wd = { LIG_ROT: "rótula nos 2 planos no nó i", PE_PILAR: "rótula nos 2 planos no nó i (pé do pilar)",
APOIO_X: "garfo no nó j (VP): giro livre em torno de Y global — engastamento (1,1,0,1)",
APOIO_Y: "garfo no nó j (VP): giro livre em torno de X global — engastamento (1,1,1,0)",
GARFO_X: "garfo no nó j (barrote sobre VP): giro livre em torno de Y global — engastamento (1,1,0,1)",
GARFO_Y: "garfo no nó j (barrote sobre VP): giro livre em torno de X global — engastamento (1,1,1,0)" };
var Xd = ["LIG_ROT", "PE_PILAR", "APOIO_X", "APOIO_Y"];
if (Pd.GARFO_X) Xd.push("GARFO_X");
if (Pd.GARFO_Y) Xd.push("GARFO_Y");
for (ja = 0; ja < Xd.length; ja++) {
Ud[Xd[ja]] = { serie: "genérico", perfil: "aço 10x10", b_cm: 10, h_cm: 10, E_MPa: 200000.0, nu: 0.25, gama_kN_m3: 0.01, liberacao: Wd[Xd[ja]] };
}
var Yd = [];
var Zd = {};
function _d(sg, tg) { Zd[sg] = (Zd[sg] || 0) + tg; }
function $d(sg, tg, ug) {
return pd[sg.id].filter(function (vg) { return vg[1] > tg + 1e-6 && vg[0] < ug - 1e-6; });
}
function ae(sg, tg, ug, vg, wg, xg, yg) {
var zg = $d(sg, tg, ug), Ag, Bg, Cg;
for (Ag = 0; Ag < zg.length; Ag++) {
Bg = Math.max(zg[Ag][0], tg); Cg = Math.min(zg[Ag][1], ug);
if (Cg - Bg < 1e-4) { continue; }
_d(wg, vg * (Cg - Bg));
if (Bg - zg[Ag][0] < 0.005 && zg[Ag][1] - Cg < 0.005) {
Yd.push({ tipo: "uniforme", hip: _[wg], dir: xg, q: vg, barras: [zg[Ag][2]], origem: yg });
} else {
Yd.push({ tipo: "faixa", hip: _[wg], dir: xg, q: vg, a: e(Bg - zg[Ag][0], 4), b: e(Cg - zg[Ag][0], 4),
barras: [zg[Ag][2]], origem: yg });
}
}
}
function be(sg) {
var tg = 0, ug = Math.abs(sg[0]);
if (Math.abs(sg[1]) > ug) { tg = 1; ug = Math.abs(sg[1]); }
if (Math.abs(sg[2]) > ug) { tg = 2; }
return (sg[tg] > 0 ? "+" : "-") + "XYZ".charAt(tg);
}
var ce = {};
for (ja = 0; ja < na.length; ja++) { for (ka = 0; ka < na[ja].ids.length; ka++) { ce[na[ja].ids[ka]] = na[ja]; } }
var de = {};
for (ja = 0; ja < D.pecas.length; ja++) { if (de[D.pecas[ja].id] === undefined) { de[D.pecas[ja].id] = D.pecas[ja]; } }
var ee = Object.keys(J.cargas_area_barrotes), fe, ge, he, ie = [["CP", "G"], ["SCpiso", "Q"]], je, ke, le, me, ne, oe, pe, qe, re;
for (ja = 0; ja < ee.length; ja++) {
var se = ee[ja];
Ub = ce[se];
if (Ub === undefined) { da.push("barrote " + se + " do cálculo não está no modelo"); continue; }
fe = J.cargas_area_barrotes[se];
la = de[se];
if (la === undefined) { throw new Error("peça " + se + " não encontrada na fonte"); }
ge = la.p0;
var te = s(la.p1, ge), ue = w(te);
he = [te[0] / ue, te[1] / ue, te[2] / ue];
for (je = 0; je < 2; je++) {
ke = [];
var ve = fe[ie[je][1]];
for (le = 0; le < ve.length; le++) {
var we = Ub.s_de(t(ge, u(he, ve[le][0]))), xe = Ub.s_de(t(ge, u(he, ve[le][1])));
ke.push([Math.min(we, xe), Math.max(we, xe), ve[le][2]]);
}
qe = pd[Ub.id];
for (re = 0; re < qe.length; re++) {
me = 0.0;
for (le = 0; le < ke.length; le++) {
ne = Math.max(qe[re][0], ke[le][0]); oe = Math.min(qe[re][1], ke[le][1]);
if (oe > ne) { me += ke[le][2] * (oe - ne); }
}
if (me > 1e-6) {
pe = o(me / (qe[re][1] - qe[re][0]) * 100) / 100.0;
Yd.push({ tipo: "uniforme", hip: _[ie[je][0]], dir: "-Z", q: pe, barras: [qe[re][2]], origem: "piso (calc_piso_v18)" });
_d(ie[je][0], pe * (qe[re][1] - qe[re][0]));
}
}
}
}
var ye, ze, Ae, Be, Ce;
for (ja = 0; ja < J.paredes.length; ja++) {
ye = J.paredes[ja];
Ce = ye.painel.slice(3);
ze = [ye.a[0], ye.a[1], 0]; Ae = [ye.b[0], ye.b[1], 0];
var De = vc[Ce] || [];
for (bd = 0; bd < De.length; bd++) {
Dc = De[bd];
var Ee = [Dc.s_de([ze[0], ze[1], Dc.a[2]]), Dc.s_de([Ae[0], Ae[1], Dc.a[2]])];
fb = Math.min(Ee[0], Ee[1]); gb = Math.max(Ee[0], Ee[1]);
if (Math.abs(y(A(Dc.u), [ze[0] - Dc.a[0], ze[1] - Dc.a[1]])) > 0.05) { continue; }
ae(Dc, Math.max(fb, 0), Math.min(gb, Dc.L), e(ye.g_kN_m, 3), "CP", "-Z", "parede " + ye.painel + " (peso)");
}
}
var Fe, Ge, He, Ie, Je, Ke, Le, Me, Ne, Oe, Pe, Qe, Re, Se, Te, Ue, Ve, We;
for (Fe = 0; Fe < $.length; Fe++) {
Ge = $[Fe][0]; He = $[Fe][1];
Ie = [];
for (Te = 0; Te < J.paredes.length; Te++) {
Ke = J.paredes[Te];
var Xe = Ke.b[0] - Ke.a[0], Ye = Ke.b[1] - Ke.a[1], Ze = Math.sqrt(Xe * Xe + Ye * Ye);
if (Math.abs((Xe / Ze) * He[0] + (Ye / Ze) * He[1]) < 0.1) { Ie.push(Ke); }
}
Je = Math.abs(He[0]) > 0 ? 1 : 0;
for (Te = 0; Te < Ie.length; Te++) {
Ke = Ie[Te];
Ic = Math.min(Ke.a[Je], Ke.b[Je]); Jc = Math.max(Ke.a[Je], Ke.b[Je]);
Le = j(Ic, Jc, 21);
Me = [];
for (Re = 0; Re < Le.length; Re++) {
Ve = 0;
for (Ue = 0; Ue < Ie.length; Ue++) {
Se = Ie[Ue];
if (Math.min(Se.a[Je], Se.b[Je]) - 1e-3 <= Le[Re] && Le[Re] <= Math.max(Se.a[Je], Se.b[Je]) + 1e-3) { Ve++; }
}
Me.push(Ve);
}
Ne = U * T * Q * i(Me.map(function (sg) { return 1.0 / sg; }));
wb = Ke.painel.slice(3);
Qe = [];
var _e = vc[wb] || [], $e = wc[wb] || [];
for (bd = 0; bd < _e.length; bd++) { Qe.push([_e[bd], 0.5]); }
for (ad = 0; ad < $e.length; ad++) { Qe.push([$e[ad], 0.5]); }
for (Re = 0; Re < Qe.length; Re++) {
Oe = Qe[Re][0]; Pe = Qe[Re][1];
if (Math.abs(y(A(Oe.u), [Ke.a[0] - Oe.a[0], Ke.a[1] - Oe.a[1]])) > 0.06) { continue; }
var af = [Oe.s_de([Ke.a[0], Ke.a[1], Oe.a[2]]), Oe.s_de([Ke.b[0], Ke.b[1], Oe.a[2]])];
fb = Math.max(Math.min(af[0], af[1]), 0); gb = Math.min(Math.max(af[0], af[1]), Oe.L);
if (gb - fb > 0.05) {
var bf = (Oe.fam === "GUIA" && $e.length > 1 && Pe) ? $e.length : 1;
ae(Oe, fb, gb, e(Ne * Pe / bf, 3), Ge, be(He), "vento na parede " + Ke.painel);
}
}
}
}
var cf = Qa.filter(function (sg) { return sg.grupo === "COB_SUP_VIGA"; });
var df = cf.filter(function (sg) { return Math.abs(sg.u[0]) > 0.9; });
var ef = cf.filter(function (sg) { return Math.abs(sg.u[1]) > 0.9; });
var ff = {}, gf = [];
for (ja = 0; ja < df.length; ja++) {
var hf = e((df[ja].a[1] + df[ja].b[1]) / 2, 2);
if (!ff[hf]) { ff[hf] = true; gf.push(hf); }
}
gf = p(gf);
var jf = l(cf.map(function (sg) { return Math.min(sg.a[1], sg.b[1]) - sg.hw; }));
var kf = m(cf.map(function (sg) { return Math.max(sg.a[1], sg.b[1]) + sg.hw; }));
var lf = l(cf.map(function (sg) { return Math.min(sg.a[0], sg.b[0]) - sg.hw; }));
var mf = m(cf.map(function (sg) { return Math.max(sg.a[0], sg.b[0]) + sg.hw; }));
var nf = {}, pf, qf;
for (wb = 0; wb < gf.length; wb++) {
pf = wb === 0 ? jf : (gf[wb - 1] + gf[wb]) / 2;
qf = wb === gf.length - 1 ? kf : (gf[wb + 1] + gf[wb]) / 2;
nf[gf[wb]] = qf - pf;
}
var rf = (mf - lf) * (kf - jf);
var sf = [["CP", V], ["SCcob", W]], tf;
for (ja = 0; ja < df.length; ja++) {
Ub = df[ja];
tf = nf[e((Ub.a[1] + Ub.b[1]) / 2, 2)];
for (ka = 0; ka < sf.length; ka++) {
ae(Ub, 0, Ub.L, e(sf[ka][1] * tf, 3), sf[ka][0], "-Z", "cobertura superior (" + sf[ka][0] + "), faixa " + d(tf, 2) + " m");
}
for (Fe = 0; Fe < $.length; Fe++) {
ae(Ub, 0, Ub.L, e(1.0 * T * tf, 3), $[Fe][0], "+Z", "sucção na cobertura, faixa " + d(tf, 2) + " m");
}
}
var uf, vf;
for (Fe = 0; Fe < $.length; Fe++) {
Ge = $[Fe][0]; He = $[Fe][1];
if (Math.abs(He[1]) > 0) {
uf = df[0];
for (ja = 1; ja < df.length; ja++) { if (He[1] > 0 ? df[ja].a[1] < uf.a[1] : df[ja].a[1] > uf.a[1]) { uf = df[ja]; } }
vf = df.filter(function (sg) { return Math.abs(sg.a[1] - uf.a[1]) < 0.02; });
} else {
uf = ef[0];
for (ja = 1; ja < ef.length; ja++) { if (He[0] > 0 ? ef[ja].a[0] < uf.a[0] : ef[ja].a[0] > uf.a[0]) { uf = ef[ja]; } }
vf = ef.filter(function (sg) { return Math.abs(sg.a[0] - uf.a[0]) < 0.02; });
}
for (ja = 0; ja < vf.length; ja++) { ae(vf[ja], 0, vf[ja].L, Y, Ge, be(He), "vento na borda da cobertura"); }
for (ja = 0; ja < Fa.length; ja++) {
ae(Fa[ja], 0.0, Fa[ja].L, Z, Ge, be(He), "vento no pilar (pilar inteiro)");
}
}
var wf = Qa.filter(function (sg) { return sg.fam === "FORRO" && Math.abs(sg.u[1]) > 0.9; });
var xf = 0;
for (ja = 0; ja < D.pecas.length; ja++) { if (D.pecas[ja].grupo === "FORRO_BARROTE") { xf += (D.pecas[ja].massa_kg || 0); } }
xf = xf * 9.80665e-3;
var yf = X - xf;
var zf = {}, Af, Bf;
for (ja = 0; ja < wf.length; ja++) {
Ub = wf[ja];
Af = [];
for (ka = 0; ka < wf.length; ka++) {
Bf = wf[ka];
if (Bf !== Ub && Math.abs(Bf.a[0] - Ub.a[0]) > 0.05 &&
Math.min(Bf.a[1], Bf.b[1]) < Math.max(Ub.a[1], Ub.b[1]) && Math.max(Bf.a[1], Bf.b[1]) > Math.min(Ub.a[1], Ub.b[1])) {
Af.push(Math.abs(Bf.a[0] - Ub.a[0]));
}
}
Af = p(Af);
zf[Ub.id] = Af.length ? Math.min(Af[0], 1.2) / 2 * 2 : 0.6;
}
var Cf = 0;
for (ja = 0; ja < wf.length; ja++) { Cf += zf[wf[ja].id] * wf[ja].L; }
for (ja = 0; ja < wf.length; ja++) {
ae(wf[ja], 0, wf[ja].L, e(yf * zf[wf[ja].id] / Cf, 3), "CP", "-Z", "cobertura interna do bloco (vidro + forro ripado)");
}
var Df = 0;
for (ja = 0; ja < D.pecas.length; ja++) { if (D.pecas[ja].grupo === "PILAR_BLOQ") { Df += (D.pecas[ja].massa_kg || 0); } }
Df = Df * 9.80665e-3;
var Ef = 0;
for (ja = 0; ja < Fa.length; ja++) { Ef += Fa[ja].L; }
var Ff = o(Df / Ef * 1000) / 1000.0;
for (ja = 0; ja < Fa.length; ja++) {
ae(Fa[ja], 0.0, Fa[ja].L, Ff, "CP", "-Z", "bloqueadores do pilar (" + d(Df, 2) + " kN no total)");
}
var Gf = {}, Hf = [], If, Jf, Kf;
function Lf(sg) { return sg === undefined ? "None" : String(sg); }
for (ja = 0; ja < Yd.length; ja++) {
If = Yd[ja];
Jf = [If.tipo, If.hip, If.dir, Lf(If.q), Lf(If.F), Lf(If.a), Lf(If.b)].join("|");
if (Gf[Jf]) {
Gf[Jf].barras = Gf[Jf].barras.concat(If.barras);
} else {
Kf = {};
for (wb in If) { if (Object.prototype.hasOwnProperty.call(If, wb)) { Kf[wb] = If[wb]; } }
Kf.barras = If.barras.slice();
Gf[Jf] = Kf; Hf.push(Jf);
}
}
var Mf = [], Nf = [], Of, Pf, Qf, Rf, Sf, Tf;
function Uf(sg, tg, ug) {
var vg = {}, wg;
for (wg in sg) { if (Object.prototype.hasOwnProperty.call(sg, wg)) { vg[wg] = sg[wg]; } }
vg.grupo = tg; vg.barras = ug;
return vg;
}
for (ja = 0; ja < Hf.length; ja++) {
Tf = Gf[Hf[ja]];
Of = {}; Pf = [];
for (ka = 0; ka < Tf.barras.length; ka++) {
Sf = nd[Tf.barras[ka] - 1].grupo;
if (!Of[Sf]) { Of[Sf] = []; Pf.push(Sf); }
Of[Sf].push(Tf.barras[ka]);
}
for (ka = 0; ka < Pf.length; ka++) {
Qf = Pf[ka]; Rf = Of[Qf];
if (Qf.indexOf("COBINF") === 0 && Pf.length > 1) { Nf.push(Uf(Tf, Qf, Rf)); }
else { Mf.push(Uf(Tf, Qf, Rf)); }
}
}
Yd = Mf.concat(Nf);
var Vf = [], Wf, Xf, Yf;
for (ja = 0; ja < Bc.length; ja++) {
Wf = Bc[ja];
Dc = Wf.dormente; Ec = Wf.guia; Oc = Wf.trecho[0]; Pc = Wf.trecho[1];
Xf = []; Yf = [];
for (ka = 0; ka < Dc.nos_s.length; ka++) { if (Oc - N <= Dc.nos_s[ka] && Dc.nos_s[ka] <= Pc + N) { Xf.push(Dc.nos[ka]); } }
var Zf = [Ec.s_de(Dc.P(Oc)), Ec.s_de(Dc.P(Pc))];
Qc = Math.min(Zf[0], Zf[1]); Rc = Math.max(Zf[0], Zf[1]);
for (ka = 0; ka < Ec.nos_s.length; ka++) { if (Qc - N <= Ec.nos_s[ka] && Ec.nos_s[ka] <= Rc + N) { Yf.push(Ec.nos[ka]); } }
if (v(Ec.u, Dc.u) > 0) { Yf.reverse(); }
Wf.vertices = Xf.concat(Yf);
Vf.push([ja + 1].concat(Wf.vertices));
}
var _f = {}, $f = [];
function ag(sg) { if (!_f[sg]) { _f[sg] = true; $f.push(sg); } }
for (ja = 0; ja < nd.length; ja++) { ag(nd[ja].i); }
for (ja = 0; ja < nd.length; ja++) { ag(nd[ja].j); }
for (ja = 0; ja < Vf.length; ja++) { for (ka = 1; ka < Vf[ja].length; ka++) { ag(Vf[ja][ka]); } }
$f = p($f);
var bg = {}, cg = [], dg = [];
for (ja = 0; ja < $f.length; ja++) { bg[$f[ja]] = ja + 1; }
for (ja = 0; ja < $f.length; ja++) {
cg.push({ id: ja + 1, x: id[$f[ja] - 1][0], y: id[$f[ja] - 1][1], z: id[$f[ja] - 1][2] });
dg.push(id[$f[ja] - 1]);
}
id = dg;
for (ja = 0; ja < nd.length; ja++) { nd[ja].i = bg[nd[ja].i]; nd[ja].j = bg[nd[ja].j]; }
Vf = Vf.map(function (sg) { return [sg[0]].concat(sg.slice(1).map(function (tg) { return bg[tg]; })); });
for (ja = 0; ja < Bc.length; ja++) { Bc[ja].vertices = Vf[ja].slice(1); }
var eg = [];
for (wb in rd) { if (Object.prototype.hasOwnProperty.call(rd, wb)) { eg.push([bg[parseInt(wb, 10)], rd[wb]]); } }
eg.sort(function (sg, tg) { return sg[0] - tg[0]; });
var fg = {
sistema: H.sistema, fonte: H.fonte, z_apoios: S, nos: cg, barras: nd,
apoios: eg.map(function (sg) { return { no: sg[0], pilarete: sg[1] }; }),
etiquetas: Sd, secoes: Ud, avisos: da, regras: b.REGRAS
};
var gg = Bc.map(function (sg) {
var tg = {}, ug;
for (ug in sg) {
if (Object.prototype.hasOwnProperty.call(sg, ug) && ug !== "dormente" && ug !== "guia") { tg[ug] = sg[ug]; }
}
tg.dormente = sg.dormente.id; tg.guia = sg.guia.id;
return tg;
});
var hg = {};
for (wb in Zd) { if (Object.prototype.hasOwnProperty.call(Zd, wb)) { hg[wb] = e(Zd[wb], 2); } }
var ig = {};
for (wb in _) { if (Object.prototype.hasOwnProperty.call(_, wb)) { ig[String(_[wb])] = wb; } }
var jg = {}, kg = G.prefixoArquivo, lg, mg, ng, og, pg, qg;
function rg(sg) {
var tg = id[sg - 1];
return sg + " X=" + d(tg[0], 4) + " Y=" + d(tg[1], 4) + " Z=" + d(tg[2], 4);
}
for (ja = 0; ja < Sd.length; ja++) {
Vd = Sd[ja];
mg = nd.filter(function (sg) { return sg.grupo === Vd; });
ng = {}; og = [];
mg.forEach(function (sg) { ng[sg.i] = true; ng[sg.j] = true; });
for (pg in ng) { if (Object.prototype.hasOwnProperty.call(ng, pg)) { og.push(parseInt(pg, 10)); } }
og = p(og);
lg = ["NUDOS"];
for (ka = 0; ka < og.length; ka++) { lg.push(rg(og[ka])); }
lg.push("BARRAS");
for (ka = 0; ka < mg.length; ka++) { lg.push(mg[ka].id + " " + mg[ka].i + " " + mg[ka].j); }
jg[kg + Vd + ".txt"] = lg.join("\r\n") + "\r\n";
}
if (Vf.length) {
ng = {}; og = [];
Vf.forEach(function (sg) { sg.slice(1).forEach(function (tg) { ng[tg] = true; }); });
for (pg in ng) { if (Object.prototype.hasOwnProperty.call(ng, pg)) { og.push(parseInt(pg, 10)); } }
og = p(og);
lg = ["NUDOS"];
for (ka = 0; ka < og.length; ka++) { lg.push(rg(og[ka])); }
lg.push("LAMINAS");
for (ka = 0; ka < Vf.length; ka++) { lg.push(Vf[ka].join(" ")); }
jg[kg + "PAINEL.txt"] = lg.join("\r\n") + "\r\n";
}
ea.push("cargas: " + Yd.length + " operações | balanço (kN): " + JSON.stringify(hg));
ea.push("avisos (" + da.length + ")");
return {
modelo: fg, placas: gg, ops: Yd, balanco: hg, hipoteses: ig, textosCype: jg, log: ea,
idsPorEtiqueta: (function () { var sg = {}; na.forEach(function (tg) { var ug = tg.etiq(); (sg[ug] = sg[ug] || []).push.apply(sg[ug], tg.ids); }); return sg; })(),
resumo: { nos: cg.length, barras: nd.length, etiquetas: Sd.length, placas: gg.length, ops: Yd.length,
avisos: da.length, areaCoberturaM2: rf }
};
};
function C(D, E, F, G, H, I, J, K) {
var L = F - D, M = G - E, N = 0.0, O = 1.0;
var P = [-L, L, -M, M], Q = [D - H, J - D, E - I, K - E], R, S;
for (R = 0; R < 4; R++) {
if (P[R] === 0) {
if (Q[R] < 0) { return null; }
} else {
S = Q[R] / P[R];
if (P[R] < 0) { if (S > O) { return null; } if (S > N) { N = S; } }
else { if (S < N) { return null; } if (S < O) { O = S; } }
}
}
if (O < N) { return null; }
var T = D + L * N, U = E + M * N, V = D + L * O, W = E + M * O;
return { comprimento: Math.sqrt((V - T) * (V - T) + (W - U) * (W - U)), mx: (T + V) / 2, my: (U + W) / 2 };
}
b._util = { pyRound: e, pyFixed: d, pyG: f, pyFloorDiv: g, npSoma: h, npLinspace: j };
if (typeof module !== "undefined" && module.exports) { module.exports = b; }
a.MadModelo = b;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
