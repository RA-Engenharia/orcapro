/*RA:557c771d0d49b98044f9cd1cd5e83332:45f320ee5761b10227ce94908211d313*/
(function (a) {
"use strict";
function b(q, r) { return a[q] || (typeof require === "function" ? require("./" + r) : null); }
var c = b("MadMateriais", "madmateriais.js"), d = b("MadDim", "maddim7190.js"), e = b("MadEspecie", "madespecie.js");
var f = b("MadPiso", "madpiso.js"), g = b("MadModelo", "madmodelo.js"), h = b("MadAnalise", "madanalise.js");
var i = b("MadMercado", "madmercado.js");
function j(q, r) { try { return b(q, r); } catch (s) { return null; } }
var k = j("MadWoodFrame", "madwoodframe.js"), l = j("MadLigCalc", "madligcalc.js");
function m(q, r) { return (Math.round(q * Math.pow(10, r == null ? 2 : r)) / Math.pow(10, r == null ? 2 : r)).toFixed(r == null ? 2 : r).replace(".", ","); }
var n = {};
n.QUIOSQUE = {
grupoEspecie: [
[/^PILAR$|^COB_|^COBINF_/, "itauba"],
[/^GUIA_10x20$|^VERGA_10x20$/, "tatajuba"],
[/^BAR_|^VP_|^DORM_|^TEST_/, "tatajuba"],
[/^FORRO_|^GUIA_10x5$/, "pinus_cca"]
],
decisoesRT: {
FORRO_5x15: { b_cm: 10, h_cm: 15, especie: "tatajuba", grupoFonte: "FORRO_BARROTE",
motivo: "DEFINIÇÃO RA (RT, 12/10/2026): barrotes do forro em Pinus 5×15 reprovavam (η até 2,96 — escora do vento no topo das paredes); alternativas testadas: Tatajuba 10×15 η 0,61 (adotada: mais folga, largura da viga de topo, mesma compra do piso), Pinus 10×15 η 0,84 (sem bitola no catálogo), Tatajuba 7×15 η 0,82" }
},
verificar: /^PILAR$|^COB_|^COBINF_|^GUIA_10x20$|^VERGA_10x20$|^FORRO_/,
pilar: /^PILAR$/,
funcoes: { PILAR: "Pilares compostos 4×(7×7)", COB_7x20: "Vigas da cobertura superior 7×20", COBINF_7x20: "Vigas e bloqueadores da cobertura inferior 7×20",
GUIA_10x20: "Viga de topo das paredes 10×20", VERGA_10x20: "Verga da frente do bar", FORRO_5x15: "Barrotes do forro (coberturas internas)" },
diagnostico: {
FORRO_5x15: {
mecanismo: "No modelo analítico os barrotes do forro estão ligados às paredes e aos pilares sem liberação de giro. Com o vento, o topo das paredes desloca e o forro passa a trabalhar como escora horizontal entre as paredes: compressão axial somada à flexão no eixo fraco da seção 5×15 de Pinus (kc baixo no plano de 5 cm). Os bloqueadores do forro recebem torção e cortante pela mesma ligação rígida. A reprovação vem desse papel de contraventamento que o modelo atribui ao forro, não da carga de gravidade do forro.",
alternativas: [
"Rotular as ligações do forro (barrote e bloqueador) no modelo, para que o forro não participe do contraventamento, e garantir na execução a ligação correspondente (fixação que não transmita momento) — recalcular.",
"Manter o forro como escora e trocar a seção ou a espécie dos barrotes e bloqueadores (madeira dura ou seção maior no plano fraco) — recalcular.",
"Travar o topo das paredes por outro elemento (viga de topo contínua ou diafragma do forro com chapa pregada) que leve a força horizontal, deixando o forro só para a gravidade — recalcular.",
"Conferir a rigidez das paredes de contraventamento adotada (chapa, pregação, redução de 50 %): parede mais rígida reduz o deslocamento do topo e a força no forro."
]
}
}
};
n.ligacoesEmitidas = function (q, r, s) {
if (!l || !q || !q.premissas) return { lista: [], difs: ["MadLigCalc ou calc_ligacoes ausente"] };
var t = l, u = q.premissas, v = u.rho_k.Tatajuba, w = u.fub, x = u.gama_lig, y = [], z = [];
function A(qa) { var ra = /1,4V/.test(qa) && /\+ 1,4V/.test(qa), sa = ra ? u.kmod1_curta : u.kmod1_longa; return { k: sa * u.kmod2, txt: "kmod = " + m(sa, 1) + " (" + (ra ? "curta — vento principal" : "longa") + ") × " + m(u.kmod2, 1) + " (umidade 3) = " + m(sa * u.kmod2, 2) }; }
function B(qa) { return Math.round(qa * 100) / 100; }
function C(qa, ra) { return qa.slice().sort(function (sa, ta) { return ra(ta) - ra(sa); })[0]; }
function D(qa, ra, sa) { if (Math.abs(ra - sa) > 0.01 + 0.01 * Math.abs(sa)) z.push(qa + ": refeito " + ra + " × emitido " + sa); }
var E = {};
((r && r.ligacoes) || []).forEach(function (qa) { var ra = qa.codigo.split("-")[0]; if (!E[ra]) E[ra] = { tipo: qa.tipo, descricao: qa.descricao, status: qa.status, regra: qa.regra, n: 0 }; E[ra].n++; });
function F(qa) { return E[qa] || { tipo: qa, descricao: "", n: null }; }
if (q.L01) {
var G = C(q.L01, function (qa) { return Math.max(qa.eta_H, qa.eta_T); }), H = t.acoPino(16, w), I = t.myRk(16, w), J = t.fhAlfa(16, v, 90) / 3, K = t.corteSimples(J, J, 200, 200, 16, I);
var L = A(G.combo_H), M = A(G.combo_T), N = t.rd(K.Rk, L.k) / 1000, O = t.rd(t.barraColadaRaxK(16, 200), M.k) / 1000, P = Math.max(G.eta_H, G.eta_T);
D("L01 Rd madeira", B(N), G.Rd_madeira_kN); D("L01 Rax,d", B(O), G.Rax_d_kN); D("L01 Fv,Rd aço", B(H.FvRd), G.Fv_Rd_aco);
y.push({ codigo: "L01", tipo: F("L01").tipo, descricao: F("L01").descricao, quantidade: F("L01").n, governante: "pilar " + G.pilar, eta: P, ok: P <= 1,
norma: "EN 1995-1-1:2004+A2:2014 8.2 (Johansen); EN 1993-1-8 Tab. 3.4 (aço do pino); DIN 1052:2008 (barra colada)",
passos: [
"Barra M16 A4-70 (fub = " + w + " MPa, As = " + m(H.As, 0) + " mm²): Fv,Rd = 0,6·fub·As/γM2 = " + m(H.FvRd) + " kN; Ft,Rd = 0,9·fub·As/γM2 = " + m(H.FtRd) + " kN (γM2 = 1,25).",
"Madeira (ρk = " + v + " kg/m³): fh,90,k = 0,081·(1 − 0,01·d)·ρk/(k90·sen²α + cos²α) = " + m(t.fhAlfa(16, v, 90)) + " MPa, reduzido a 1/3 no topo = " + m(J) + " MPa; My,Rk = 0,3·fu·d^2,6 = " + m(I / 1000, 1) + " N·m.",
"Corte simples madeira–madeira 200/200 mm (EN 1995-1-1 eq. 8.6): Rk = " + m(K.Rk / 1000) + " kN (modo " + K.modo + "); " + L.txt + "; Rd = kmod·Rk/γlig = " + m(N) + " kN (γlig = " + m(x, 1) + ").",
"Arrancamento da barra colada (DIN 1052:2008): Rax,k = π·d·ℓad·f1,k = π·16·200·4,0 = " + m(t.barraColadaRaxK(16, 200) / 1000) + " kN; " + M.txt + "; Rax,d = " + m(O) + " kN.",
"Esforços (pilar " + G.pilar + "): H = " + m(G.H_kN) + " kN (" + G.combo_H + ") → η = H/Rd = " + m(G.eta_H, 3) + "; T = " + m(G.T_kN) + " kN (" + G.combo_T + ") → η = T/Rax,d = " + m(G.eta_T, 3) + "."],
lista: q.L01.map(function (qa) { return { id: qa.pilar, combo: qa.combo_H + " / " + qa.combo_T, Sd: "H " + m(qa.H_kN) + " / T " + m(qa.T_kN) + " kN", Rd: m(qa.Rd_madeira_kN) + " / " + m(qa.Rax_d_kN) + " kN", eta: Math.max(qa.eta_H, qa.eta_T) }; }) });
}
if (q.L02) {
var Q = C(q.L02, function (qa) { return qa.eta; }), R = A(Q.combo), S = t.fhAlfa(10, v, 90), T = t.corteDuplo(S, S, 70, 70, 10, t.myRk(10, w)), U = t.rd(2 * T.Rk, R.k) / 1000 * 2;
q.L02.forEach(function (qa) { D("L02 " + qa.pilar, B(t.rd(2 * T.Rk, A(qa.combo).k) / 1000 * 2), qa.Rd_bloqueador_kN); });
y.push({ codigo: "L02", tipo: F("L02").tipo, descricao: F("L02").descricao, quantidade: F("L02").n, governante: "pilar " + Q.pilar, eta: Q.eta, ok: Q.eta <= 1, norma: "EN 1995-1-1:2004+A2:2014 8.2.2 (corte duplo, eq. 8.7)",
passos: [
"Barra M10 A4-70 em corte duplo madeira–madeira, peças de 70 mm (7 + 7 + 7), força a 90° das fibras: fh,90,k = " + m(S) + " MPa; My,Rk = " + m(t.myRk(10, w) / 1000, 1) + " N·m.",
"Rk por plano = " + m(T.Rk / 1000) + " kN (modo " + T.modo + "); 2 planos por barra, 2 barras por braço: Rd = kmod·(2·Rk)/γlig × 2 = " + m(U) + " kN (" + R.txt + ").",
"Vd = " + m(Q.Vd_kN) + " kN (" + Q.combo + ", pilar " + Q.pilar + ") → η = Vd/Rd = " + m(Q.eta, 3) + "."],
lista: q.L02.map(function (qa) { return { id: qa.pilar, combo: qa.combo, Sd: m(qa.Vd_kN) + " kN", Rd: m(qa.Rd_bloqueador_kN) + " kN", eta: qa.eta }; }) });
}
if (q.L03) {
var V = C(q.L03, function (qa) { return qa.eta; }), W = A(V.combo), X = Math.atan2(V.Fh_kN, V.Fv_kN) * 180 / Math.PI;
var Y = t.fhAlfa(10, v, X), Z = t.fhAlfa(10, v, 90 - X), _ = t.corteDuplo(Y, Z, 70, 70, 10, t.myRk(10, w)), $ = t.nef(2, 100, 10), aa = t.rd(2 * _.Rk, W.k) / 1000 * 2 * $;
D("L03 governante", B(aa), V.Rd_kN);
y.push({ codigo: "L03", tipo: F("L03").tipo, descricao: F("L03").descricao, quantidade: F("L03").n, governante: "pilar " + V.pilar + ", nó z = " + m(V.no_z, 3) + " m (" + V.cobertura + ")", eta: V.eta, ok: V.eta <= 1,
norma: "EN 1995-1-1:2004+A2:2014 8.2.2 (eq. 8.7), 8.1.2 (nef, eq. 8.34), eq. 8.31 (fh,α)",
passos: [
"Resultante Fd = √(Fv² + Fh²) = √(" + m(V.Fv_kN) + "² + " + m(V.Fh_kN) + "²) = " + m(V.Fd_kN) + " kN; α = " + m(X, 1) + "° → fh,α,pilar = " + m(Y, 1) + " MPa; fh,viga = " + m(Z, 1) + " MPa.",
"Rk por plano = " + m(_.Rk / 1000) + " kN (modo " + _.modo + "); nef = mín(n; n^0,9·(a1/13d)^0,25) = " + m($, 2) + " (n = 2, a1 = 100 mm); Rd = kmod·2·Rk/γlig × 2 × nef = " + m(aa) + " kN (" + W.txt + ").",
"η = Fd/Rd = " + m(V.Fd_kN) + "/" + m(aa) + " = " + m(V.eta, 3) + " (" + V.combo + ")."],
lista: q.L03.map(function (qa) { return { id: qa.pilar + " z " + m(qa.no_z, 3), combo: qa.combo, Sd: m(qa.Fd_kN) + " kN", Rd: m(qa.Rd_kN) + " kN", eta: qa.eta }; }) });
}
var ba = 1.1 * 7, ca = t.fhAlfa(ba, v, 90);
if (q.L04) {
var da = t.corteSimples(ca, ca, 70, 80, ba, t.myRk(ba, w)).Rk / 3;
["bloqueador", "longarina"].forEach(function (qa) {
var ra = q.L04[qa]; if (!ra) return;
var sa = A(ra.combo), ta = t.rd(2 * da, sa.k) / 1000;
D("L04 " + qa, B(ta), ra.Rd_2_tirefonds_topo_kN);
y.push({ codigo: "L04", sub: qa, tipo: F("L04").tipo + " — " + qa, descricao: F("L04").descricao, quantidade: qa === "bloqueador" ? F("L04").n : null, governante: ra.peca, eta: ra.eta, ok: ra.eta <= 1, substituidaPor: ra.eta > 1 && q.L08 ? "L08" : null,
norma: "EN 1995-1-1:2004+A2:2014 8.2.2 (eq. 8.6) com diâmetro efetivo 1,1·d1 (8.7.1)",
passos: [
"Tirefond DIN 571 10×150 A4: diâmetro efetivo d,ef = 1,1 × 7 = " + m(ba, 1) + " mm; fh,90,k = " + m(ca) + " MPa; corte simples 70/80 mm.",
"Rk = " + m(da * 3 / 1000) + " kN, reduzido a 1/3 por entrar no topo da peça = " + m(da / 1000) + " kN; 2 tirefonds: Rd = kmod·2·Rk/γlig = " + m(ta) + " kN (" + sa.txt + ").",
"Fd = " + m(ra.Fd_kN) + " kN (" + ra.combo + "; " + ra.peca + ") → η = " + m(ra.eta, 3) + (ra.eta > 1 && q.L08 ? ". Não atende: na longarina de topo a ligação foi substituída pela L08 (cantoneiras de apoio)." : ".")] });
});
}
if (q.L08) {
var ea = q.L08, fa = A(ea.combo), ga = 50 - 6.35, ha = t.acoMadeiraSimples(ca, ga, ba, t.myRk(ba, w), 1), ia = t.rd(ha.Rk, fa.k) / 1000 * 4;
D("L08 Rk", B(ha.Rk / 1000), ea.Rk_tirefond_kN); D("L08 Rd", B(ia), ea.Rd_4_tirefonds_kN);
y.push({ codigo: "L08", tipo: F("L08").tipo, descricao: F("L08").descricao, quantidade: F("L08").n, governante: ea.peca, eta: ea.eta, ok: ea.eta <= 1, norma: "EN 1995-1-1:2004+A2:2014 8.2.3 (aço–madeira, eq. 8.9)",
passos: [
"Tirefond DIN 571 10×50 A4 na cantoneira inox 76×76×6,35: madeira t1 = 50 − 6,35 = " + m(ga) + " mm; d,ef = " + m(ba, 1) + " mm; chapa tratada como fina (t ≤ 0,5·d), como no cálculo emitido R03.",
"Modos (eq. 8.9): a = 0,4·fh·t1·d = " + m(ha.modos.a / 1000) + " kN; b = 1,15·√(2·My·fh·d) = " + m(ha.modos.b / 1000) + " kN → Rk = " + m(ha.Rk / 1000) + " kN (modo " + ha.modo + ").",
"4 tirefonds por peça: Rd = kmod·Rk/γlig × 4 = " + m(ia) + " kN (" + fa.txt + "); Fd = " + m(ea.Fd_kN) + " kN (" + ea.combo + ") → η = " + m(ea.eta, 3) + "."] });
}
var ja = (s && s.binarios) || [], ka = false;
if (ja.length && q.L08 && E.L15) {
var la = A("1,4G + 1,4Q"), ma = t.acoMadeiraSimples(ca, 50 - 6.35, ba, t.myRk(ba, w), 1), na = t.rd(ma.Rk, la.k) / 1000 * 4;
var oa = ja.map(function (qa) { var ra = 1.4 * Math.max(0, -qa.R_G_kN) + 1.4 * Math.max(0, -qa.R_Q_kN); return { b: qa, Fd: ra, eta: ra / na }; });
var pa = C(oa, function (qa) { return qa.eta; });
y.push({ codigo: "L15", tipo: E.L15.tipo, descricao: E.L15.descricao, quantidade: E.L15.n, governante: pa.b.marca, eta: pa.eta, ok: pa.eta <= 1, norma: "EN 1995-1-1:2004+A2:2014 8.2.3 (aço–madeira, eq. 8.9) — igual à L08",
passos: ["Barrote " + pa.b.marca + " em binário: preso no pilar composto" + (pa.b.pilar ? " (" + pa.b.pilar + ")" : "") + " e apoiado na VP, balanço de " + m(pa.b.balanco_m) + " m; reação no pilar (característica) G = " + m(pa.b.R_G_kN) + " kN, Q = " + m(pa.b.R_Q_kN) + " kN (negativa = arrancamento).",
"Fd = 1,4·|G| + 1,4·|Q| = " + m(pa.Fd) + " kN (vertical, perpendicular às fibras do barrote).",
"Rk por tirefond = " + m(ma.Rk / 1000) + " kN (modo " + ma.modo + "); 4 tirefonds na peça: Rd = kmod·Rk/γlig × 4 = " + m(na) + " kN (" + la.txt + ") → η = " + m(pa.eta, 3) + "."] });
ka = true;
}
["L05", "L06", "L07", "L09", "L10", "L11", "L12", "L13", "L14", "L15"].forEach(function (qa) {
var ra = E[qa]; if (!ra || (qa === "L15" && ka)) return;
y.push({ codigo: qa, tipo: ra.tipo, descricao: ra.descricao, quantidade: ra.n, eta: null, status: ra.status, regra: ra.regra,
nota: qa === "L06" && q.L06 ? "Cortante de vento de cálculo na base de todo o quiosque: " + m(q.L06.H_vento_total_d_kN) + " kN — " + q.L06.nota + "." : null });
});
return { lista: y, difs: z, premissas: u };
};
function o(q, r, s) {
var t = q.filter(function (w) { return w.acimaFicha; }).length;
var u = q.length && q.every(function (w) { return w.atendeReferencia; });
var v = (u ? "Atende pela tabela de referência nas " + q.length + " zonas, mas o " : "") + "G + Q característico " + (u ? "fica " : "") + "acima do valor publicado na ficha (4,90 kN/m² a ≤ 1,25 m) em " + t + " de " + q.length + " zonas; a ficha não diz se o valor é admissível, característico ou de ruptura.";
if (q.some(function (w) { return w.capReferencia_kN_m2 != null; })) {
v += " Pela tabela de referência (" + (s && s.produto || "Decorlit") + ") com o vão de cada zona: " + q.map(function (w) {
return w.zona + " " + m(w.total, 2) + " kN/m²" + (w.gParedeFora ? " (sem as paredes de tijolo, " + m(w.gParedeFora, 2) + " kN/m², que descem pelos barrotes)" : "") + " a " + m(w.vao_m, 2) + " m → " + (w.atendeReferencia ? "atende" : "NÃO atende") + " (" + m(w.capReferencia_kN_m2, 2) + (w.foraTabela ? ", vão abaixo da tabela: adotado o do menor vão" : "") + ")";
}).join("; ") + ".";
}
return v + " Liberar o piso só com a carta do fabricante (Eternit/Nibra) com a carga para esses vãos e a natureza do valor.";
}
n.painelPiso = function (q, r, s) {
if (!q || !s || !s.produto || !r || !r.cargasZona) return null;
var t = s.produto(q.produtoId); if (!t) return null;
var u = t.dados_tecnicos || {}, v = u.carga_distribuida_kN_m2_40mm_conversao, w = r.cargasZona.G_Z_kN_m2, x = r.cargasZona.Q_Z_kN_m2;
var y = Object.keys(w).map(function (N) {
var O = (q.vaoPorZona && q.vaoPorZona[N]) || q.vaoApoios_m;
var P = q.paredesNosBarrotes && q.paredesNosBarrotes[N] && r.gTijolo && r.zonaTijolo === N ? r.gTijolo : 0;
var Q = w[N] - P + x[N];
return { zona: N, G: w[N] - P, Q: x[N], total: Q, vao_m: O, acimaFicha: Q > v, gParedeFora: P || null,
vaoLivre_m: q.larguraBarrotePorZona && q.larguraBarrotePorZona[N] ? O - q.larguraBarrotePorZona[N] : null };
});
var z = null, A = q.referenciaVaoCarga ? s.produto(q.referenciaVaoCarga) : null;
if (A) {
var B = (A.tabelas_resistencia || [])[0];
if (B) {
var C = B.linhas.filter(function (N) { return N[0] === q.espessuraMm; })[0], D = B.colunas.slice(1).map(function (N) { return Number(/(\d+)_mm/.exec(N)[1]) / 1000; });
var E = []; D.forEach(function (N, O) { if (C && C[O + 1] != null) E.push([N, C[O + 1], B.linhas_kN_m2_conversao.filter(function (P) { return P[0] === q.espessuraMm; })[0][O + 1]]); });
var F = null, G = q.vaoApoios_m;
for (var H = 0; H + 1 < E.length; H++) if (G >= E[H][0] && G <= E[H + 1][0]) { var I = (G - E[H][0]) / (E[H + 1][0] - E[H][0]); F = { kgf: E[H][1] + I * (E[H + 1][1] - E[H][1]), kN: E[H][2] + I * (E[H + 1][2] - E[H][2]) }; }
z = { produto: [A.fabricante, A.linha].filter(Boolean).join(" "), pagina: B.pagina, url: B.url, titulo: B.titulo, hipoteses: B.hipoteses, pontos: E, noVao: F };
}
}
if (z && z.pontos && z.pontos.length) {
y.forEach(function (N) {
var O = z.pontos, P = N.vao_m, Q = null, R;
if (P <= O[0][0]) { Q = O[0][2]; N.foraTabela = P < O[0][0]; }
else for (R = 0; R + 1 < O.length; R++) if (P >= O[R][0] && P <= O[R + 1][0]) { Q = O[R][2] + (P - O[R][0]) / (O[R + 1][0] - O[R][0]) * (O[R + 1][2] - O[R][2]); }
N.capReferencia_kN_m2 = Q; N.atendeReferencia = Q != null && N.total <= Q;
});
}
var J = q.criterio === "desempenho";
var K = y.map(function (N) {
return { zona: N.zona, vao_m: N.vao_m, vaoLivre_m: N.vaoLivre_m, cargaServicoMin_kN_m2: Math.ceil(N.total * 100 - 1e-9) / 100,
cargaServicoMin_kgf_m2: Math.ceil(N.total / 0.00980665 - 1e-9), referencia_kN_m2: N.capReferencia_kN_m2, referenciaAtende: !!N.atendeReferencia };
});
var L = J && K.filter(function (N) { return !N.referenciaAtende; });
var M = J
? (L.length ? "Nem o produto de referência atende em " + L.map(function (N) { return N.zona; }).join(", ") + ": aproximar os barrotes nessa zona. " : "") +
"Especificação de desempenho: o painel de piso de 40 mm (Painel Wall da Eternit, da Decorlit ou equivalente) deve ter carga distribuída ADMISSÍVEL (de serviço), declarada pelo fabricante, de no mínimo " +
K.map(function (N) { return m(N.cargaServicoMin_kN_m2, 2) + " kN/m² (" + N.cargaServicoMin_kgf_m2 + " kgf/m²) com apoios a " + m(N.vao_m, 2) + " m na zona " + N.zona; }).join("; ") +
". Referência que atende: " + (z ? z.produto : "tabela publicada") + " (" + K.map(function (N) { return N.zona + " " + m(N.referencia_kN_m2, 2) + " kN/m²"; }).join("; ") + "). A troca de fabricante é livre desde que a capacidade declarada atenda."
: o(y, q, z);
return { produto: [t.fabricante, t.linha].filter(Boolean).join(" "), produtoId: t.id, pagina: u.pagina, link: t.link,
criterio: J ? "desempenho" : "ficha", requisitos: K,
ficha: { carga_kgf_m2: u.carga_distribuida_kgf_m2_40mm, carga_kN_m2: v, apoios: u.apoios_minimos_por_painel, vaoMax_m: u.vao_maximo_entre_apoios_piso_mm_40mm / 1000,
concentrada_kgf: u.carga_concentrada_vertical_kgf_40mm, hipoteses: u.carga_distribuida_hipoteses },
fabricanteConfirmado: !!(t.item_orcamento_nibra && t.item_orcamento_nibra.fabricante_do_item_confirmado), obsFabricante: t.item_orcamento_nibra && t.item_orcamento_nibra.obs,
vaoApoios_m: q.vaoApoios_m, fonteVao: q.fonteVao, premissaR03: q.premissaR03, zonas: y, referencia: z,
impedeUso: J ? L.length > 0 : y.some(function (N) { return N.acimaFicha; }),
conclusao: M };
};
function p(q, r) {
for (var s = 0; s < r.length; s++) if (r[s][0].test(q)) return r[s][1];
return null;
}
n.combinacoes = function (q) {
var r = { PP: 1.4, CP: 1.4 }, s = [];
function t(v, w, x) { var y = {}; Object.keys(w).forEach(function (z) { if (q.indexOf(z) >= 0) y[z] = w[z]; }); s.push({ nome: v, fatores: y, carregamento: x }); }
function u(v, w) { var x = {}; [v, w].forEach(function (y) { Object.keys(y).forEach(function (z) { x[z] = y[z]; }); }); return x; }
t("1,4G + 1,4Q", u(r, { SCpiso: 1.4, SCcob: 1.4 }), "longa");
["V1", "V2", "V3", "V4"].forEach(function (v) {
var w = {}; w[v] = 1.4;
t("1,4G + 1,4" + v + " + 0,98Q", u(u(r, w), { SCpiso: 0.98, SCcob: 0.98 }), "curta");
var x = {}; x[v] = 0.84;
t("1,4G + 1,4Q + 0,84" + v, u(u(r, { SCpiso: 1.4, SCcob: 1.4 }), x), "longa");
var y = {}; y[v] = 1.4;
t("1,0G + 1,4" + v, u({ PP: 1.0, CP: 1.0 }, y), "curta");
});
return s;
};
n.calcular = function (q) {
var r = Date.now(), s = q.grupos || n.QUIOSQUE;
var t = q.classes || { tatajuba: "nativa:D40", itauba: "nativa:D40", pinus_cca: "peca:C20" };
var u = q.perfil || { umidade: 3, limVao: 350, limBalanco: 175, psi2: 0.4 };
var v = [], w = [], x = [], y = [];
var z = e.aplicar(q.fonte.pecas, q.especies || e.QUIOSQUE);
z.conferir.forEach(function (xa) { v.push("Confirmar com o cliente (" + xa.n + " peças): " + xa.nota); });
Object.keys(t).forEach(function (xa) {
var ya = c.especie(xa), za = c.classe2022(t[xa]);
y.push({ item: "Classe de resistência — " + ya.nome, valor: za.nome, fonte: za.fonte, confianca: "premissa conservadora do RT" });
});
var A = q.entradasPiso ? f.calcular(q.entradasPiso, { reacaoPorNo: true }) : null;
if (!A) x.push("Piso seco: entradas do MadPiso não informadas.");
var B = g.gerar(q.fonte, { sobreposicao: q.sobreposicao, calcPiso: q.calcPiso, cargasCype: q.cargasCype, ventoParedes: q.ventoParedes, rotulaVertical: "baixo" });
var C = JSON.parse(JSON.stringify(B.modelo)), D = {};
var E = q.trocaSecao || (q.semDecisoesRT ? {} : (s.decisoesRT || {}));
var F = {}; z.pecas.forEach(function (xa) { F[xa.id] = xa.para; });
var G = {}; q.fonte.pecas.forEach(function (xa) { G[xa.id] = xa.volume_m3 || 0; });
var H = {};
Object.keys(B.idsPorEtiqueta || {}).forEach(function (xa) {
var ya = {}; B.idsPorEtiqueta[xa].forEach(function (Aa) { var Ba = F[Aa]; if (Ba) ya[Ba] = (ya[Ba] || 0) + (G[Aa] || 1e-6); });
var za = Object.keys(ya).sort(function (Aa, Ba) { return ya[Ba] - ya[Aa]; }); if (za.length) H[xa] = za[0];
});
var I = {};
Object.keys(E).forEach(function (xa) {
var ya = C.secoes[xa], za = E[xa];
if (!ya) {
if (q.trocaSecao) throw new Error("trocaSecao: grupo " + xa + " não existe no modelo");
return;
}
if (za.b_cm) ya.b_cm = za.b_cm; if (za.h_cm) ya.h_cm = za.h_cm; ya.perfil = ya.b_cm + "x" + ya.h_cm;
if (za.especie) I[xa] = za.especie;
if (za.especie) { (s = JSON.parse(JSON.stringify(s, function (Aa, Ba) { return Ba instanceof RegExp ? { __re: Ba.source } : Ba; }), function (Aa, Ba) { return Ba && Ba.__re ? new RegExp(Ba.__re) : Ba; })).grupoEspecie.unshift([new RegExp("^" + xa + "$"), za.especie]); }
y.push({ item: "Seção alterada pelo RT — " + xa, valor: ya.b_cm + "×" + ya.h_cm + (za.especie ? " " + za.especie : ""), fonte: za.motivo || "decisão de projeto", confianca: "decisão do RT" });
});
Object.keys(C.secoes).forEach(function (xa) {
var ya = C.secoes[xa], za = I[xa] || H[xa] || p(xa, s.grupoEspecie);
if (!za || ya.E_MPa) return;
var Aa = c.especie(za), Ba = c.classe2022(t[za]);
ya.especie = Aa.nome; ya.especieId = za; ya.classe = t[za];
ya.material = Aa.nome + " — " + Ba.nome;
ya.E_MPa = Ba.Ec0m;
D[ya.material] = Aa.gamaCarga;
});
y.push({ item: "Rigidez na análise global", valor: "E0,med da classe adotada (nativa D40: 14 500 MPa; C20: 9 500 MPa)", fonte: "NBR 7190-1:2022", confianca: "premissa do RT" });
var J = q.analise || { placa: "casca", cortante: true };
var K = h.montar(C, { placas: B.placas }, { placa: J.placa || "casca", cortante: J.cortante !== false, gama: D });
var L = h.cargas(K, { hipoteses: B.hipoteses, ops: B.ops }, { cargaNodal: "consistente" });
var M = h.resolver(K, L);
var N = h.esforcos(K, L, M, { estacoes: 5 });
var O = n.combinacoes(M.hips);
var P = h.combinar(N, O.map(function (xa) { return { nome: xa.nome, fatores: xa.fatores }; }));
var Q = {}, R = null, S = {}, T = null;
if (typeof h.estabilidade === "function") {
try {
var U = h.estabilidade(K, L, M, { grupos: ["PILAR"] });
R = U.alphaCrMin;
T = { alphaCrMin: U.alphaCrMin, combinacaoCritica: U.combinacaoCritica, alphaRefPilares: U.alphaRefPilares, grupos: ["PILAR"] };
Object.keys(U.betaPorPilar || {}).forEach(function (xa) {
var ya = U.betaPorPilar[xa], za = ya && isFinite(ya.beta) ? ya.beta : null;
Q[xa] = za == null ? 1.0 : Math.max(1.0, za);
S[xa] = { N: ya ? ya.N : null, L: ya ? ya.L : null, L0: ya ? ya.L0 : null, betaAutovalor: za, betaProjeto: Q[xa] };
});
y.push({ item: "Estabilidade global", valor: "α_cr = " + R.toFixed(1).replace(".", ",") + (R >= 10 ? " ≥ 10 → estrutura indeslocável (efeitos de 2ª ordem globais desprezíveis)" : " < 10 → considerar 2ª ordem"),
fonte: "autovalor (K + α·Kg)φ = 0, Kg dos pilares, combinações ELU com vento", confianca: "cálculo do sistema" });
y.push({ item: "Comprimento de flambagem dos pilares", valor: "L0 = máx(1,0; β do autovalor)·L, L = altura total do pilar (pé ao topo)", fonte: "decisão de projeto (RT)", confianca: "a favor da segurança" });
if (R < 10) w.push("α_cr = " + R.toFixed(1) + " < 10: estrutura deslocável — verificar 2ª ordem global.");
var V = 0; (C.barras || []).forEach(function (xa) { if (/^GARFO_/.test(xa.grupo)) V++; });
var W = null;
if (J.estabilidadeCompleta) { try { W = h.estabilidade(K, L, M, {}); T.alphaCrTodas = W.alphaCrMin; T.combinacaoCriticaTodas = W.combinacaoCritica; } catch (xa) { W = null; } }
if (W && !(W.alphaCrMin >= 1)) v.push("Mecanismo local no modelo analítico: com a Kg de todas as barras α_cr = " + m(W.alphaCrMin, 2) + " — conferir as ligações dos barrotes (garfos: " + V + ").");
else y.push({ item: "Torção dos barrotes apoiados só em VPs", valor: (V ? V + " ligações com GARFO no barrote (giro de flexão livre, torção presa pelo Painel Wall parafusado e pelos bloqueadores)" : "nenhum barrote só apoiado em VPs") +
(W ? "; autovalor com a Kg de todas as barras: α_cr = " + m(W.alphaCrMin, 1) + " (sem mecanismo local)" : ""), fonte: "decisão do RT (13/10/2026); regra 2 do gerador", confianca: W ? "cálculo do sistema" : "decisão de modelagem" });
} catch (xa) { v.push("Estabilidade global não calculada: " + xa.message); }
} else v.push("Estabilidade global (β dos pilares por autovalor) ainda não disponível no motor — pilares verificados com β = 1,0 (na V18 o estudo deu β 1,2): reverificar.");
var X = {};
C.barras.forEach(function (xa) {
if (!s.verificar.test(xa.grupo)) return;
(X[xa.membro] = X[xa.membro] || []).push(xa);
});
var Y = [];
Object.keys(X).forEach(function (xa) {
var ya = X[xa].sort(function (Ia, Ja) { return Ia.seg - Ja.seg; });
var za = ya[0].grupo, Aa = C.secoes[za];
var Ba = ya.map(function (Ia) { return N.porId[Ia.id].L; }), Ca = Ba.reduce(function (Ia, Ja) { return Ia + Ja; }, 0);
var Da = Math.max.apply(null, Ba), Ea = s.pilar.test(za);
var Fa = Ea ? (/\b(P\d+)\b/.exec(String(ya[0].desc || "")) || [])[1] : null;
var Ga = Ea ? (Q[Fa] || Q[ya[0].id] || Q[xa] || 1.0) : 1.0;
var Ha = null;
O.forEach(function (Ia) {
var Ja = c.perfil2022({ carregamento: Ia.carregamento, umidade: u.umidade, limVao: u.limVao, limBalanco: u.limBalanco, psi2: u.psi2 });
ya.forEach(function (Ka) {
var La = P.porId[Ka.id].casos[Ia.nome];
La.est.forEach(function (Ma) {
var Na = d.barra2022({ N: Ma.N, My: Ma.My, Mz: Ma.Mz, Vy: Ma.Vy, Vz: Ma.Vz, T: Ma.T, b: Aa.b_cm / 100, h: Aa.h_cm / 100,
L0y: Ea ? Ga * Ca : Ca, L0z: Ea ? Ga * Ca : Da, L1: Da, classe: Aa.classe, perfil: Ja });
if (!Ha || Na.eta > Ha.r.eta) Ha = { r: Na, comb: Ia.nome, barra: Ka.id, x: Ma.x, esf: Ma };
});
});
});
Y.push({ membro: xa, grupo: za, funcao: (s.funcoes || {})[za] || za, pilar: Fa, desc: ya[0].desc, especie: Aa.especie, classe: Aa.classe, secao: Aa.b_cm + "×" + Aa.h_cm,
L: Ca, beta: Ea ? Ga : null, L0: Ea ? Ga * Ca : null, eta: Ha.r.eta, ok: Ha.r.ok, governa: Ha.r.governa, combinacao: Ha.comb,
esforcos: { N: Ha.esf.N, My: Ha.esf.My, Mz: Ha.esf.Mz, Vy: Ha.esf.Vy, Vz: Ha.esf.Vz, T: Ha.esf.T },
verif: Ha.r.verif, norma: "NBR 7190-1:2022" });
});
Y.sort(function (xa, ya) { return ya.eta - xa.eta; });
x.push("Flecha das vigas das coberturas que apoiam o vidro: conferir com a flecha admissível do apoio informada pelo vidraceiro (NBR 7199:2025).");
x.push("Ligações a partir dos esforços desta análise global: nesta versão valem os esforços do cálculo emitido PROJ-EST R03 (calc_ligacoes), com as resistências refeitas.");
var Z = q.ventoParedes && isFinite(q.ventoParedes.q_kPa) ? Number(q.ventoParedes.q_kPa) : null;
y.push({ item: "Vidro laminado da cobertura — fornecimento", valor: "Espessura, composição, calços, vedação e fixação dimensionados e garantidos pelo fabricante/vidraceiro conforme a ABNT NBR 7199:2025, para as ações desta estrutura: peso próprio, sobrecarga de cobertura de 0,50 kN/m² (NBR 6120:2019, 6.4)" +
(Z != null ? " e vento com pressão dinâmica q = " + m(Z, 2) + " kN/m² (NBR 6123:2023; coeficientes de pressão da cobertura pela mesma norma)" : " e vento da NBR 6123:2023") + ". As vigas da cobertura que apoiam o vidro são verificadas neste memorial; o vidraceiro informa a flecha admissível do apoio.",
fonte: "decisão do RT (13/10/2026)", confianca: "especificação de fornecimento" });
x.push("Vibração do piso (NBR 7190-1:2022).");
var _ = M.reacoes.map(function (xa) {
var ya = { pilarete: xa.id }, za = xa.casos;
ya.G = { N: (za.PP ? za.PP.N : 0) + (za.CP ? za.CP.N : 0) };
ya.Q = { N: (za.SCpiso ? za.SCpiso.N : 0) + (za.SCcob ? za.SCcob.N : 0) };
["V1", "V2", "V3", "V4"].forEach(function (Aa) { if (za[Aa]) ya[Aa] = { N: za[Aa].N, Vx: za[Aa].Vx, Vy: za[Aa].Vy }; });
return ya;
});
var $ = null;
if (i && q.catalogoMadeira) {
var aa = {}; z.pecas.forEach(function (xa) { aa[xa.id] = xa.para; });
var ba = q.fonte.pecas.filter(function (xa) { return xa.secao_cm && aa[xa.id]; }).map(function (xa) {
var ya = null;
Object.keys(E).forEach(function (za) { if (E[za].grupoFonte === xa.grupo) ya = E[za]; });
return { id: xa.id, grupo: xa.grupo, especie: ya && ya.especie ? ya.especie : aa[xa.id], b_cm: ya ? ya.b_cm : xa.secao_cm[0], h_cm: ya ? ya.h_cm : xa.secao_cm[1], comprimento_m: xa.comprimento_m };
});
var ca = q.sobMedida;
if (!ca) {
ca = [];
ba.forEach(function (xa) {
if (ca.some(function (za) { return za.especie === xa.especie; })) return;
if (q.catalogoMadeira.some(function (za) { return za.especie === xa.especie; })) return;
var ya = c.ESPECIES && c.ESPECIES[xa.especie];
ca.push({ especie: xa.especie, nome: ya ? ya.nome : xa.especie, fornecedor: "Madeireira (serrada sob medida)", obs: "cotar por m³ com a lista de corte; madeira seca ao ar, classe de resistência do memorial, sem medula nem nó na região de ligação" });
});
}
$ = i.listaDeCompra(ba, q.catalogoMadeira, { sobMedida: ca, comporGrupo: /BLOQ/ });
if (q.catalogoMadeiraFonte) $.catalogoFonte = q.catalogoMadeiraFonte;
$.pendencias.forEach(function (xa) { v.push("Compra: " + xa); });
($.cotacao || []).forEach(function (xa) { w.push("Cotação: " + m(xa.volume_m3, 2) + " m³ de " + xa.nomeEspecie + " em " + xa.fornecedor + " (" + xa.secoes.length + " seções; maior peça " + m(xa.maiorPeca_m, 2) + " m)."); });
$.grupos.filter(function (xa) { return xa.origem; }).forEach(function (xa) { w.push("Compra: " + xa.secao + " de " + xa.especie + " — " + xa.origem.texto + "."); });
}
var da = null, ea = null;
if (k && q.paineis) {
ea = q.premissasParedes || k.EVOPLY_12;
da = k.calcular(q.paineis, ea, q.planos || []);
delete da.bruto;
if (ea.catalogo) {
y.push({ item: "Chapa de contraventamento das paredes", valor: ea.catalogo.produto + " (" + m(ea.catalogo.largura_m, 2) + " × " + m(ea.catalogo.altura_m, 2) + " m, " + ea.catalogo.massa_kg + " kg), montantes ≤ " + ea.catalogo.montantesMaxCm + " cm", fonte: ea.catalogo.fonte + (ea.catalogo.decisaoRT ? "; " + ea.catalogo.decisaoRT : ""), confianca: ea.catalogo.decisaoRT ? "decisão do RT" : "premissa pelo orçamento recebido — confirmar" });
y.push({ item: "G e ρk da chapa", valor: "G = " + ea.gChapa + " MPa; ρk = " + ea.rhoKChapa + " kg/m³", fonte: ea.fonte, confianca: "premissa do RT (catálogo não informa)" });
if (!ea.catalogo.decisaoRT) v.push("Confirmar o " + ea.catalogo.produto + " como chapa de contraventamento das paredes (no lugar do OSB do modelo R03).");
}
x.push("Solicitação de cálculo de cada painel de parede e dos hold-downs a partir da análise com casca (o memorial traz a resistência e a rigidez dos painéis, sem η).");
}
var fa = [];
if (q.calcLigacoes) {
var ga = ((A && A.pecas) || []).filter(function (xa) { return xa.binarioPilar; }).map(function (xa) { var ya = xa.binarioPilar; return { marca: xa.marca, pilar: ya.pilar, balanco_m: ya.balanco_m, R_G_kN: ya.R_G_kN, R_Q_kN: ya.R_Q_kN }; });
var ha = n.ligacoesEmitidas(q.calcLigacoes, q.ligacoesFonte, { binarios: ga });
fa = ha.lista;
ha.difs.forEach(function (xa) { w.push("Ligação — resistência refeita difere do emitido: " + xa); });
if (ha.premissas) y.push({ item: "Ligações — coeficientes", valor: "γlig = " + m(ha.premissas.gama_lig, 1) + "; kmod1 " + m(ha.premissas.kmod1_longa, 1) + " (longa) / " + m(ha.premissas.kmod1_curta, 1) + " (curta); kmod2 " + m(ha.premissas.kmod2, 1) + "; ρk " + ha.premissas.rho_k.Tatajuba + " kg/m³ (folhosa) e " + ha.premissas.rho_k.Pinus + " kg/m³ (Pinus); fub " + ha.premissas.fub + " MPa (inox A4-70)", fonte: l.PAR.fonte, confianca: "premissa do RT (cálculo emitido R03)" });
fa.filter(function (xa) { return xa.eta == null; }).forEach(function (xa) { x.push("Ligação " + xa.codigo + " (" + xa.tipo + "): especificada, sem verificação de resistência."); });
}
var ia = n.painelPiso(q.painelPiso, A, q.catalogo), ja = [];
if (ia && ia.impedeUso) ja.push("Painel Wall 40 mm do piso: " + ia.conclusao);
else if (ia && ia.criterio === "desempenho") y.push({ item: "Painel do piso (40 mm) — especificação de desempenho", valor: ia.conclusao, fonte: "cálculo do sistema (G + Q característico por zona, NBR 6120:2019) e tabela publicada do produto de referência", confianca: "decisão do RT (13/10/2026)" });
if (A && f.PADRAO) {
try { var ka = c.perfil(f.PADRAO.perfil); y.push({ item: "Perfil de cálculo do piso", valor: ka.nome + " — kmod " + m(ka.kmod, 3) + ", γ " + m(ka.gamaG, 1) + ", ψ2 " + m(ka.psi2, 1) + ", φ " + m(ka.phi, 1) + ", L/" + ka.limVao + " e L/" + ka.limBalanco, fonte: ka.fonte, confianca: "regressão do emitido R03" }); } catch (xa) {}
A.classe = A.classe || f.PADRAO.classe; A.perfil = A.perfil || f.PADRAO.perfil;
(A.avisos || []).forEach(function (xa) { v.push("Piso: " + xa + " — só a faixa de carga foi calculada (sem verificação)."); });
(A.informacoes || []).forEach(function (xa) { w.push("Piso: " + xa + "."); });
}
var la = c.ESPECIES && c.ESPECIES.pinus_cca;
if (la && la.duvida) v.push(la.duvida + ".");
var ma = ["Conferir com o texto da NBR 7190-1:2022 (convênio Confea) os valores usados de fonte técnica secundária: classes D/C, kmod1/kmod2, γw, kc (βc), kM, βM, φ e flecha final."];
(q.pendenciasObra || []).forEach(function (xa) { v.push(xa); });
var na = [];
if (A && f.PADRAO) { try { var oa = c.perfil(f.PADRAO.perfil); na.push({ tipo: "ELU", expressao: m(oa.gamaG, 1) + "G + " + m(oa.gamaQ, 1) + "Q", kmod: oa.kmod, kmodTxt: oa.kmodPartes.replace(/\./g, ","), uso: "piso seco (perfil " + f.PADRAO.perfil + ", verificação local)" }); } catch (xa) {} }
O.forEach(function (xa) {
var ya = c.perfil2022({ carregamento: xa.carregamento, umidade: u.umidade, limVao: u.limVao, limBalanco: u.limBalanco, psi2: u.psi2 });
na.push({ tipo: "ELU", expressao: xa.nome, kmod: ya.kmod, kmodTxt: ya.kmodPartes, uso: "análise global e verificação das barras" + (xa.carregamento === "curta" ? " (vento principal)" : ""), fatores: xa.fatores });
});
na.push({ tipo: "ELS", expressao: "G + " + m(u.psi2, 1) + "·Q (quase permanente), flecha final com fluência", kmod: null, uso: "flecha do piso seco" });
var pa = {};
if (A) A.reacoesPilaretes.pilaretes.forEach(function (xa) { pa[xa.id] = xa; });
_.forEach(function (xa) {
var ya = pa[xa.pilarete]; if (!ya) return;
xa.x = ya.xt; xa.y = ya.yt; xa.Gpiso = ya.casos_kN.G.piso; xa.Qpiso = ya.casos_kN.Q.piso;
});
var qa = f.QUIOSQUE && f.QUIOSQUE.cypeParaMadeira;
var ra = "Reações características por hipótese da análise global (barras + casca das paredes): N > 0 = compressão no pilarete; Vx, Vy = forças horizontais nos eixos do MODELO de madeira (x ao longo do quiosque, y transversal)" +
(qa ? "; eixos da fundação (concepção): x_f = y + " + m(-qa.yt0, 3) + " m, y_f = " + m(qa.xt0, 3) + " − x m" : "") + ". G = peso próprio + permanentes; Q = sobrecarga do piso + da cobertura; V1 a V4 = vento. M no topo do pilarete = 0 (sela inox sobre graute: articulação). As combinações da fundação ficam a cargo do projetista da fundação.";
var sa = q.fonte.pecas.map(function (xa) {
var ya = null;
Object.keys(E).forEach(function (Aa) { if (E[Aa].grupoFonte && E[Aa].grupoFonte === xa.grupo) ya = E[Aa]; });
if (ya && xa.secao_cm) {
var za = [ya.b_cm || xa.secao_cm[0], ya.h_cm || xa.secao_cm[1]];
return { id: xa.id, grupo: xa.grupo, nome: xa.nome, marca: xa.marca || null, secao_cm: za, secaoFonte_cm: xa.secao_cm,
volume_m3: (xa.comprimento_m || 0) * za[0] * za[1] / 1e4, comprimento_m: xa.comprimento_m, p0: xa.p0, p1: xa.p1,
dir_largura: xa.dir_largura, extensoes_m: xa.extensoes_m ? [xa.extensoes_m[0], za[1] / 100, za[0] / 100] : null,
etapa_montagem: xa.etapa_montagem || null, especie: ya.especie || null, ifc: xa.ifc || null, decisaoRT: ya.motivo };
}
return { id: xa.id, grupo: xa.grupo, nome: xa.nome, marca: xa.marca || null, secao_cm: xa.secao_cm, volume_m3: xa.volume_m3, comprimento_m: xa.comprimento_m,
p0: xa.p0, p1: xa.p1, dir_largura: xa.dir_largura, extensoes_m: xa.extensoes_m, etapa_montagem: xa.etapa_montagem || null,
especie: (z.pecas.filter(function (Aa) { return Aa.id === xa.id; })[0] || {}).para || null, ifc: xa.ifc || null };
});
var ta = {};
sa.forEach(function (xa) {
if (!xa.secao_cm || !xa.especie) return;
var ya = ta[xa.especie] = ta[xa.especie] || { n: 0, volume_m3: 0, m: 0 };
ya.n++; ya.volume_m3 += xa.volume_m3 || 0; ya.m += xa.comprimento_m || 0;
});
z.porEspecieFonte = z.porEspecie; z.porEspecie = ta;
var ua = Y.filter(function (xa) { return !xa.ok; });
ua.forEach(function (xa) { w.push(xa.desc + " (" + xa.secao + ", " + xa.especie + "): η = " + m(xa.eta, 2) + " em " + xa.governa + " — " + xa.combinacao); });
var va = [], wa = {};
ua.forEach(function (xa) { (wa[xa.grupo] = wa[xa.grupo] || []).push(xa); });
Object.keys(wa).forEach(function (xa) {
var ya = (s.diagnostico || {})[xa], za = wa[xa], Aa = (s.funcoes || {})[xa] || xa, Ba = Math.max.apply(null, za.map(function (Ca) { return Ca.eta; }));
ja.push(za.length + " membro(s) de " + Aa + " não atendem (η até " + m(Ba, 2) + ").");
va.push({ grupo: xa, funcao: Aa, membros: za.map(function (Ca) { return Ca.membro; }), etaMax: Ba, mecanismo: ya ? ya.mecanismo : null, alternativas: ya ? ya.alternativas.slice() : [] });
v.unshift("IMPEDE O USO — decisão do RT: " + za.length + " membro(s) de " + Aa + " não atendem (η até " + m(Ba, 2) + ")" + (ya ? "; alternativas: " + ya.alternativas.map(function (Ca, Da) { return "(" + (Da + 1) + ") " + Ca; }).join(" ") : "") + ".");
});
return {
ok: ja.length === 0, impedimentos: ja, versao: "MadDimensionar 1 (12/10/2026)", ms: Date.now() - r,
premissas: y, especies: z, piso: A,
analise: { hips: M.hips, somas: M.somas, reacoes: M.reacoes, alphaCr: R, beta: Q, betaDetalhe: S, estabilidade: T, opcoes: J,
criterioBeta: "L0 = máx(1,0; β do autovalor)·L, L = altura total do pilar (pé ao topo); β do autovalor = π·√(E·I/(α_ref·N))/L, com α_ref do modo em que os pilares levam ≥ 30 % do deslocamento",
combinacoes: O.map(function (xa) { return { nome: xa.nome, carregamento: xa.carregamento }; }) },
modelo: { nos: C.nos.length, barras: C.barras.length, placas: B.placas.length, regras: g.REGRAS, textosCype: B.textosCype,
modelo: C, placasLista: B.placas, hipoteses: B.hipoteses, ops: B.ops, balanco: B.balanco, resumo: B.resumo },
verificacoes: Y, reprovacoes: va, reacoesFundacao: _, reacoesConvencao: ra, compra: $,
ligacoes: fa, paredes: da, paredesPremissas: ea, painelWall: ia, combinacoes: na,
acoes: { camadasPiso: q.camadasPiso || null, cargasCype: q.cargasCype || null, ventoParedes: q.ventoParedes || null },
pecas: sa,
niveisFonte: (q.fonte.piso_pw && q.fonte.piso_pw.niveis) || null, classes: t,
nivel: { deltaPisoCm: 0, mensagem: "Nenhuma seção do piso foi alterada nesta rodada: o nível do piso acabado e o topo dos pilaretes não mudam." },
pendencias: v, avisos: w, naoAbrangido: x, conferenciaInterna: ma
};
};
if (typeof module !== "undefined" && module.exports) module.exports = n;
else a.MadDimensionar = n;
})(typeof window !== "undefined" ? window : this);
