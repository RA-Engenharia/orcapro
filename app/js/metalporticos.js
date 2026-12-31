/*RA:10280dcb83eebcfcc96bef11d44e16b1:85b5294a0a2cfdd918e59b38405b6d58*/
(function (a) {
"use strict";
function b(fb, gb) {
if (a[fb]) return a[fb];
if (typeof require === "function") { try { return require(gb); } catch (hb) {} }
return null;
}
function c() { return b("MetalCriar", "./metalcriar.js"); }
function d() { return b("BimMetalGalpao", "./metalgalpao.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return b("AcoModeloLivre", "./acomodelolivre.js"); }
function g() { return b("AcoEnvoltorio", "./acoenvoltorio.js"); }
function h() { return b("AcoDimLivre", "./acodimlivre.js"); }
function i() { return b("AcoDimensionar", "./acodimensionar.js"); }
function j() { return b("MetalProntas", "./metalprontas.js"); }
function k() { return b("MetalElemento", "./metalelemento.js"); }
function l(fb, gb) { if (fb == null || fb === "") return gb; var hb = Number(String(fb).replace(",", ".")); return isFinite(hb) ? hb : gb; }
function m(fb) { return typeof fb === "number" && isFinite(fb); }
function n(fb) { return Math.round(fb * 1e6) / 1e6; }
function o(fb) { return Math.round(fb * 100) / 100; }
function p(fb) { return Array.isArray(fb) ? fb : []; }
function q(fb) { return fb == null ? fb : JSON.parse(JSON.stringify(fb)); }
function r(fb, gb) { gb = gb == null ? 2 : gb; return (Math.round(l(fb, 0) * Math.pow(10, gb)) / Math.pow(10, gb)).toFixed(gb).replace(".", ","); }
function s(fb) { return String(fb == null ? "" : fb).replace(/[&<>"]/g, function (gb) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[gb]; }); }
var t = {
vao: 15, peDireito: 6, inclinacao: 10, espacamento: 6, nPorticos: 5, base: "rotulada", cota: 0, x0: 0, z0: 0,
fechamento: "fechado", contraventamento: "X-barra", barraCv: "BR 5/8\" (D 15,88 mm) Gerdau", cantoneiraCv: "L64X64X6.4",
pilar: "W 310 x 38,7 Gerdau", viga: "W 310 x 32,7 Gerdau", terca: "Ue 200 x 75 x 25 x 3,00", espTercas: 1.8, correntes: 1, barraCorrente: "BR 3/8\" (D 9,53 mm) Gerdau",
tapamento: "TR 150 x 100 x 5 VMB", espTapamento: 6, permanenteExtra: 0.10,
tipoTerca: "auto", tercaTrelBanzo: "TQ 50 x 50 x 2,65 Tuper", tercaTrelBanzoInf: "", tercaTrelAlma: "BR 3/4\" (D 19,05 mm) Gerdau", tercaTrelTravamento: "TQ 40 x 40 x 2,65 Tuper", alturaTercaTrel: 0,
aco: "ASTM A572 Gr.50", acoFrio: "NBR 6650 CF-26", acoTubo: "VMB 350", acoTuboCostura: "NBR 8261 Gr A (quadrado/retangular)", acoTuboCosturaCirc: "NBR 8261 Gr A (circular)", acoBarra: "ASTM A36"
};
var u = { banzo: "TQ 100 x 100 x 5,6 VMB", diagonal: "TQ 70 x 70 x 4 VMB", montante: "TQ 60 x 60 x 3,6 VMB", escora: "TQ 90 x 90 x 4 VMB", padrao: "pratt", paineis: 0 };
function v(fb, gb, hb, ib, jb, kb) {
var lb = q(t); Object.keys(kb || {}).forEach(function (mb) { lb[mb] = kb[mb]; });
return { id: fb, rotulo: gb, grupo: hb, motor: ib, desc: jb, PADRAO: lb };
}
function w(fb) { var gb = q(u); Object.keys(fb).forEach(function (hb) { gb[hb] = fb[hb]; }); return gb; }
var x = {
"alma-cheia-1": v("alma-cheia-1", "Alma cheia — uma água", "Alma cheia", "galpao", "Pórtico de alma cheia com a água caindo de um pilar para o outro: telheiro, galpão encostado, garagem de máquinas.", { aguas: 1, base: "engastada", vao: 12, tapamento: "W 200 x 15,0 Gerdau" }),
"alma-cheia-2": v("alma-cheia-2", "Alma cheia — duas águas", "Alma cheia", "galpao", "O galpão mais comum: pilares e vigas I, cumeeira no meio do vão.", { aguas: 2, base: "engastada", tapamento: "W 200 x 15,0 Gerdau" }),
"misula": v("misula", "Duas águas com mísula", "Alma cheia", "livre", "Alma cheia com mísula no joelho: mais altura onde o momento é maior, viga mais leve no vão.", { misulaComprimento: 0, misulaAltura: 0, degraus: 3, base: "engastada" }),
"trelica-paralelos": v("trelica-paralelos", "Treliçado de banzos paralelos", "Treliçado", "livre", "Treliça de banzos paralelos (uma ou duas águas) apoiada nos pilares pelos dois banzos: vãos grandes com pouco aço.", w({ aguas: 2, alturaTrelica: 1.2, vao: 20, inclinacao: 5, base: "engastada" })),
"trelica-trapezoidal": v("trelica-trapezoidal", "Treliçado trapezoidal", "Treliçado", "livre", "Banzo de cima em duas águas, banzo de baixo reto: altura no apoio para o pórtico e mais altura no meio do vão.", w({ alturaTrelica: 0.8, vao: 20, padrao: "howe", base: "engastada" })),
"tesoura": v("tesoura", "Tesoura (Howe, Pratt, Warren)", "Treliçado", "livre", "Treliça triangular apoiada no topo dos pilares (pilares engastados na base): cobertura de vão médio com inclinação maior.", w({ vao: 15, inclinacao: 25, base: "engastada", padrao: "howe" })),
"shed": v("shed", "Shed (dente de serra)", "Coberturas especiais", "livre", "Dentes de uma água com a face vertical envidraçada: iluminação natural uniforme em fábricas.", { dentes: 3, vaoDente: 8, alturaDente: 2, vao: 24, base: "engastada", pilar: "W 410 x 75,0 Gerdau", viga: "W 250 x 25,3 Gerdau" }),
"multivao": v("multivao", "Multivão com pilar central", "Coberturas especiais", "livre", "Dois a quatro vãos com pilares internos: uma cobertura única em duas águas ou geminada (uma duas águas por vão).", { vaos: 2, vaoCada: 12, cobertura: "unica", pilarInterno: "W 310 x 38,7 Gerdau", ligInterna: "rigida", vao: 24, base: "engastada", pilar: "W 200 x 35,9 Gerdau", viga: "W 250 x 38,5 Gerdau" }),
"ponte": v("ponte", "Com ponte rolante", "Industrial pesado", "livre", "Alma cheia com consoles nos pilares e viga de rolamento biapoiada em cada vão; as cargas das rodas vêm do fabricante da ponte.", { base: "engastada", vao: 18, peDireito: 8, pilar: "W 460 x 74,0 Gerdau", viga: "W 360 x 51,0 Gerdau", tapamento: "TR 200 x 150 x 6,4 VMB", cotaConsole: 0, excentricidade: 0.75, console: "W 250 x 32,7 Gerdau", vigaRolamento: "W 530 x 74,0 Gerdau", capacidade: 5, vaoPonte: 0, rodaMax: "", rodaMin: "", rodaTransv: "", forcaLong: "", entreEixos: 3.0 }),
"mezanino": v("mezanino", "Com mezanino interno", "Industrial pesado", "livre", "Alma cheia com mezanino ao longo de uma lateral: vigas apoiadas no pilar do pórtico e numa fila de pilares própria.", { vao: 18, peDireito: 8, base: "engastada", pilar: "W 460 x 82,0 Gerdau", viga: "W 410 x 46,1 Gerdau", tapamento: "TR 180 x 130 x 6,4 VMB", largura: 5, cotaPiso: 3.5, vigaMez: "W 310 x 28,3 Gerdau", secMez: "W 310 x 32,7 Gerdau", pilarMez: "W 310 x 28,3 Gerdau", espSec: 1.5, uso: "industrial-adm", qInformado: "", gPiso: 0.5 }),
"atirantado": v("atirantado", "Pórtico atirantado", "Alma cheia", "livre", "Duas águas com tirante de barra redonda entre os joelhos (e pendural na cumeeira): o tirante leva o empuxo das vigas.", { tirante: "BR 3/4\" (D 19,05 mm) Gerdau", pendural: "BR 5/8\" (D 15,88 mm) Gerdau", base: "engastada", pilar: "W 250 x 38,5 Gerdau", viga: "W 200 x 31,3 Gerdau" }),
"tesoura-leve": v("tesoura-leve", "Tesoura com coluna treliçada (perfil leve)", "Treliçado", "livre", "Galpão leve de serralheria: coluna treliçada de dois U com travejamento em cantoneira e tesoura de banzos paralelos (ou trapezoidal) em duas águas apoiada pelos dois banzos na coluna; terças em metalon.",
w({ vao: 20, peDireito: 6, inclinacao: 10, base: "rotulada", forma: "paralelos", sistemaTrelica: "tubo", chapaNo: 8, alturaTrelica: 0, larguraColuna: 0, painelColuna: 0, subPaineis: 0, padrao: "howe", secaoColuna: "plana", profColuna: 0, montanteColuna: "TQ 90 x 90 x 4 VMB",
maoFrancesa: "L 63,5 x 4,76 (serie pol) ArcelorMittal", banzoColuna: "U 100 x 40 x 4,76", travejamento: "L 25,4 x 3,17 (serie pol) ArcelorMittal", banzo: "U 100 x 40 x 3,04", diagonal: "L 25,4 x 3,17 (serie pol) ArcelorMittal", montante: "L 25,4 x 3,17 (serie pol) ArcelorMittal",
terca: "TR 40 x 100 x 2 Tuper", tercaBorda: "Ue 250 x 85 x 25 x 2,66", barraCv: "BR 3/8\" (D 9,53 mm) Gerdau", pilar: "U 100 x 40 x 4,76", viga: "U 100 x 40 x 3,04", escora: "TQ 80 x 80 x 2 Tuper", escoraColuna: "TQ 90 x 90 x 4 VMB" })),
"coluna-trelicada": v("coluna-trelicada", "Coluna treliçada", "Industrial pesado", "livre", "Pilar treliçado (dois banzos e travejamento em zigue-zague) com viga de alma cheia: pé-direito alto e rigidez com pouco aço.", { vao: 20, peDireito: 10, larguraColuna: 0, banzoColuna: "W 200 x 26,6 Gerdau", secaoColuna: "plana", profColuna: 0, montanteColuna: "TQ 100 x 100 x 5,6 VMB", travejamento: "TQ 60 x 60 x 3,6 VMB", painelColuna: 0, escora: "TQ 90 x 90 x 4 VMB", viga: "W 460 x 52,0 Gerdau", tapamento: "TR 250 x 150 x 7,1 VMB" })
};
var y = {
misula: ["a mísula cônica (o cálculo usa a mísula em degraus de I soldado com a menor altura de cada trecho)"],
shed: ["o vento da cobertura em shed (telhado múltiplo: NBR 6123, Tabelas 7 e 8 — não estão no motor)"],
multivao: ["com cobertura GEMINADA: o vento (telhado múltiplo — NBR 6123, Tabelas 7 e 8)"],
ponte: ["a fadiga (NBR 8800, Anexo K)", "as flechas e a torção da viga de rolamento", "o limite de deslocamento próprio de galpão com ponte rolante (Tabela C.1)", "sem as cargas das rodas (fabricante): a ponte não entra"],
mezanino: ["a vibração do piso do mezanino (NBR 8800, Anexo L)"],
"tesoura-leve": ["a esbeltez equivalente da cantoneira simples ligada por uma aba (NBR 8800, 5.3.4.4) na alma da tesoura e no travejamento da coluna — o motor usa L/r mínimo (com rz); a conta complementar sai à parte e não aprova sozinha",
"os nós soldados das barras da alma na alma do U simples (excentricidade entre os eixos e a solda)"]
};
Object.keys(y).forEach(function (fb) { x[fb].naoVerifica = y[fb]; });
Object.keys(x).forEach(function (fb) {
if (!x[fb].naoVerifica) x[fb].naoVerifica = [];
if (x[fb].motor === "livre") x[fb].naoVerifica = x[fb].naoVerifica.concat(["as ligações e placas de base que a tipologia declara (o cálculo da estrutura desenhada não as dimensiona)"]);
});
var z = ["alma-cheia-1", "alma-cheia-2", "misula", "atirantado", "trelica-paralelos", "trelica-trapezoidal", "tesoura", "shed", "multivao", "ponte", "mezanino", "coluna-trelicada", "tesoura-leve"];
var A = ["vao", "comprimento", "espacamentoDesejado", "peDireito", "inclinacao", "espacamento", "nPorticos", "cota", "x0", "z0", "espTercas", "espTapamento", "permanenteExtra", "correntes", "aguas", "misulaComprimento", "misulaAltura", "degraus",
"alturaTrelica", "paineis", "dentes", "vaoDente", "alturaDente", "vaos", "vaoCada", "cotaConsole", "excentricidade", "capacidade", "vaoPonte", "entreEixos", "largura", "cotaPiso", "espSec", "gPiso",
"larguraColuna", "painelColuna", "subPaineis", "profColuna", "alturaTercaTrel"];
var B = { howe: "Howe", pratt: "Pratt", warren: "Warren" };
function C(fb) { var gb = x[fb]; return gb ? q(gb.PADRAO) : null; }
var D = 2.0;
var E = ["BR 1/4\" (D 6,35 mm) Gerdau", "BR 3/8\" (D 9,53 mm) Gerdau", "BR 1/2\" (D 12,70 mm) Gerdau", "BR 5/8\" (D 15,88 mm) Gerdau", "BR 3/4\" (D 19,05 mm) Gerdau", "BR 1\" (D 25,40 mm) Gerdau"];
function F(fb) { var gb = /D ([0-9]+,[0-9]+) mm/.exec(String(fb)); var hb = gb ? Number(gb[1].replace(",", ".")) : 0; return Math.PI * hb * hb / 4; }
function G(fb, gb, hb) {
var ib = F(fb) / (Math.max(1, gb) * Math.max(hb, 0.2)), jb = c();
if (!(hb > 0.2)) return fb;
for (var kb = 0; kb < E.length; kb++) { var lb = E[kb]; if (F(lb) >= ib - 1e-9 && F(lb) >= F(fb) && (!jb || !jb.perfilCat || jb.perfilCat(lb))) return lb; }
return E[E.length - 1];
}
function H(fb) { return Math.max(1, Math.min(3, Math.ceil(fb / D - 1e-9) - 1)); }
function I(fb, gb) {
gb = gb || {}; fb = l(fb, 0);
if (!(fb > 0)) return { ok: false, motivo: "Comprimento do galpão inválido." };
var hb = gb.modo === "espacamento" ? "espacamento" : "numero", ib = gb.ajuste === "pontas" ? "pontas" : "iguais", jb = [], kb = "", lb = l(gb.s, 0), mb = [], nb = null, ob;
if (hb === "numero") {
var pb = Math.max(2, Math.round(l(gb.n, 5))), qb = fb / (pb - 1);
for (ob = 0; ob < pb - 1; ob++) jb.push(qb);
kb = r(fb, 2) + " m com " + pb + " pórticos = " + (pb - 1) + " vãos iguais de " + r(qb, 3) + " m.";
} else {
if (!(lb > 0)) return { ok: false, motivo: "Espaçamento desejado inválido." };
var rb = fb / lb, sb = Math.max(1, Math.ceil(rb - 1e-9));
var tb = []; for (ob = 1; ob <= 200; ob++) { var ub = fb / ob; if (Math.abs(Math.round(ub * 100) / 100 - ub) < 1e-9 && ub >= 0.5 * lb && ub <= 2 * lb) tb.push({ v: n(ub), m: ob }); }
var vb = tb.filter(function (Fb) { return Fb.v > lb + 1e-9; }).sort(function (Fb, Gb) { return Fb.v - Gb.v; })[0], wb = tb.filter(function (Fb) { return Fb.v < lb - 1e-9; }).sort(function (Fb, Gb) { return Gb.v - Fb.v; })[0];
if (vb) mb.push(vb); if (wb) mb.push(wb);
var xb = Math.abs(rb - Math.round(rb)) > 1e-9;
if (ib === "pontas" && sb >= 3) {
var yb = (fb - (sb - 2) * lb) / 2;
if (yb >= 0.5 * lb - 1e-9) { jb.push(yb); for (ob = 0; ob < sb - 2; ob++) jb.push(lb); jb.push(yb); nb = { internos: sb - 2, s: lb, ponta: yb, juntou: false }; }
else if (sb >= 4) { jb.push(lb + yb); for (ob = 0; ob < sb - 4; ob++) jb.push(lb); jb.push(lb + yb); nb = { internos: sb - 4, s: lb, ponta: lb + yb, juntou: true }; }
}
if (!jb.length) { for (ob = 0; ob < sb; ob++) jb.push(fb / sb); }
if (nb) kb = r(fb, 2) + " m: " + nb.internos + " vão(s) de " + r(lb, 2) + " m no meio + 2 vãos de pontas de " + r(nb.ponta, 3) + " m (" + (jb.length + 1) + " pórticos)" + (nb.juntou ? " — a sobra da ponta ficou menor que metade de " + r(lb, 2) + " m e foi juntada ao vão vizinho" : "") + ".";
else {
kb = r(fb, 2) + " m ÷ " + r(lb, 2) + " = " + r(rb, 2) + " → " + sb + (sb === 1 ? " vão" : " vãos iguais") + " de " + r(fb / sb, 3) + " m (" + (sb + 1) + " pórticos).";
if (xb && mb.length) kb += " Espaçamento exato sem sobra: escolha " + mb.map(function (Fb) { return r(Fb.v, 2) + " (" + Fb.m + " vãos)"; }).join(" ou ") + ".";
}
}
var zb = [0], Ab = 0; jb.forEach(function (Fb) { Ab += Fb; zb.push(n(Ab)); });
zb[zb.length - 1] = n(fb);
var Bb = []; for (var Cb = 0; Cb + 1 < zb.length; Cb++) Bb.push(n(zb[Cb + 1] - zb[Cb]));
var Db = Math.max.apply(null, Bb), Eb = Math.min.apply(null, Bb);
return { ok: true, modo: hb, ajuste: nb ? "pontas" : "iguais", comprimento: n(fb), pos: zb, vaos: Bb, n: zb.length, vaoMax: Db, vaoMin: Eb, uniforme: Db - Eb < 1e-6, explicacao: kb, sugestoes: mb, pontas: nb };
}
function J(fb, gb) {
var hb = x[fb]; if (!hb) return null;
var ib = q(hb.PADRAO);
Object.keys(gb || {}).forEach(function (tb) { if (gb[tb] != null && gb[tb] !== "") ib[tb] = q(gb[tb]); });
A.forEach(function (tb) { if (tb in hb.PADRAO || tb in (gb || {})) ib[tb] = l(ib[tb], l(hb.PADRAO[tb], 0)); });
ib.nPorticos = Math.max(2, Math.round(l(ib.nPorticos, 5)));
ib.ligacao = ib.ligacao === "parafusada" || ib.ligacao === "soldada" ? ib.ligacao : "padrao";
var jb = gb && Array.isArray(gb.posicoes) ? gb.posicoes : null, kb = null;
ib.posicoes = null; ib.posicoesInfo = null;
if ((ib.definirPor === "numero" || ib.definirPor === "espacamento") && l(ib.comprimento, 0) > 0) {
kb = I(ib.comprimento, { modo: ib.definirPor, n: ib.nPorticos, s: l(ib.espacamentoDesejado, 0) > 0 ? ib.espacamentoDesejado : ib.espacamento, ajuste: hb.motor === "galpao" ? "iguais" : ib.ajuste });
} else if (jb && jb.length >= 2) {
var lb = l(jb[0], 0), mb = jb.map(function (tb) { return n(l(tb, 0) - lb); });
if (mb.every(function (tb, ub) { return ub === 0 || tb > mb[ub - 1] + 1e-6; })) {
var nb = []; for (var ob = 0; ob + 1 < mb.length; ob++) nb.push(n(mb[ob + 1] - mb[ob]));
var pb = Math.max.apply(null, nb), qb = Math.min.apply(null, nb);
kb = { ok: true, pos: mb, vaos: nb, n: mb.length, comprimento: mb[mb.length - 1], vaoMax: pb, vaoMin: qb, uniforme: pb - qb < 1e-6, explicacao: "Posições informadas: " + mb.length + " pórticos.", sugestoes: [] };
}
}
if (hb.motor === "galpao" && (ib.definirPor === "numero" || ib.definirPor === "espacamento")) ib.ajuste = "iguais";
if (kb && kb.ok) { if (ib.definirPor === "espacamento") ib.espacamentoDesejado = l(ib.espacamentoDesejado, 0) > 0 ? ib.espacamentoDesejado : ib.espacamento;
ib.posicoes = kb.pos; ib.posicoesInfo = kb; ib.nPorticos = kb.n; ib.espacamento = kb.vaoMax; ib.espacamentoMin = kb.vaoMin; ib.comprimento = kb.comprimento; }
else ib.espacamentoMin = ib.espacamento;
var rb = !gb || gb.correntes == null || gb.correntes === "";
ib.correntes = rb ? H(l(ib.espacamento, 6)) : Math.max(0, Math.min(3, Math.round(l(ib.correntes, 1))));
ib.correntesAuto = rb;
ib.base = ib.base === "engastada" ? "engastada" : "rotulada";
ib.fechamento = ib.fechamento === "aberto" ? "aberto" : "fechado";
ib.semAberturasDominantes = ib.semAberturasDominantes === true;
if (ib.fechamento === "fechado" && !ib.semAberturasDominantes) {
if ((!gb || gb.barraCorrente == null || gb.barraCorrente === "") && ib.barraCorrente === "BR 3/8\" (D 9,53 mm) Gerdau") ib.barraCorrente = "BR 1/2\" (D 12,70 mm) Gerdau";
if ((!gb || gb.tercaBorda == null || gb.tercaBorda === "") && !ib.tercaBorda && ib.terca === "Ue 200 x 75 x 25 x 3,00") ib.tercaBorda = "Ue 200 x 75 x 25 x 3,75";
}
ib.contraventamento = /^(X-barra|X-cantoneira|nenhum)$/.test(String(ib.contraventamento)) ? ib.contraventamento : "X-barra";
ib.tipoTerca = /^(auto|perfil|trelicada)$/.test(String(ib.tipoTerca)) ? ib.tipoTerca : "auto";
if (fb === "coluna-trelicada" || fb === "tesoura-leve") {
var sb = Math.ceil(ib.peDireito / 15 / 0.05 - 1e-9) * 0.05;
ib.larguraColunaPedida = ib.larguraColuna > 0 ? ib.larguraColuna : 0;
ib.larguraColunaMin = n(sb);
ib.larguraColuna = n(ib.larguraColuna > 0 ? Math.max(ib.larguraColuna, sb) : Math.max(0.30, sb));
}
if (fb === "shed") { ib.dentes = Math.round(ib.dentes); ib.vao = n(ib.dentes * ib.vaoDente); ib.inclinacao = n(100 * ib.alturaDente / ib.vaoDente); }
if (fb === "multivao") { ib.vaos = Math.round(ib.vaos); ib.vao = n(ib.vaos * ib.vaoCada); ib.cobertura = ib.cobertura === "geminada" ? "geminada" : "unica"; ib.ligInterna = ib.ligInterna === "rotulada" ? "rotulada" : "rigida"; }
if (fb === "alma-cheia-1") ib.aguas = 1;
if (fb === "alma-cheia-2" || fb === "trelica-trapezoidal" || fb === "tesoura" || fb === "tesoura-leve") ib.aguas = 2;
if (fb === "tesoura-leve") {
ib.base = "rotulada"; ib.forma = ib.forma === "trapezoidal" ? "trapezoidal" : "paralelos";
ib.alturaAuto = !(ib.alturaTrelica > 0);
if (ib.alturaAuto) ib.alturaTrelica = Math.max(0.3, Math.round(ib.vao / 15 / 0.05) * 0.05);
ib.subPaineis = Math.max(0, Math.round(l(ib.subPaineis, 0)));
za(ib, ib.peDireito - ib.alturaTrelica);
ib.sistemaTrelica = ib.sistemaTrelica === "cantoneira" ? "cantoneira" : "tubo";
ib.chapaNo = l(ib.chapaNo, 8);
}
if (fb === "coluna-trelicada" || fb === "tesoura-leve") {
ib.secaoColuna = ib.secaoColuna === "espacial" ? "espacial" : "plana";
}
if (fb === "coluna-trelicada" && ib.larguraColuna > 0 && ib.peDireito > 0) za(ib, ib.peDireito);
if (fb === "trelica-paralelos") ib.aguas = l(ib.aguas, 2) === 1 ? 1 : 2;
if (ib.padrao != null) ib.padrao = B[ib.padrao] ? ib.padrao : "pratt";
if (fb === "misula") { ib.degraus = Math.max(2, Math.min(6, Math.round(l(ib.degraus, 3)))); }
if (!ib.posicoes) ib.comprimento = n((ib.nPorticos - 1) * ib.espacamento);
N(ib);
return ib;
}
var K = 3, L = ["escora", "escoraColuna", "tapamento", "pilarInterno"];
function M(fb, gb, hb, ib) {
var jb = gb === "escora" || gb === "escoraColuna", kb = jb ? l(fb.espacamento, 6) * 1000 / 200 : 0;
return ib.listar(hb.serie).map(function (lb) { return ib.obter(lb); }).filter(function (lb) {
if (!lb || lb.forma !== hb.forma || !(lb.t >= K - 1e-9) || !(lb.A > 0)) return false;
if (jb) return Math.sqrt(Math.min(lb.Ix, lb.Iy) / lb.A) >= kb - 1e-6;
return lb.A >= hb.A - 1e-6 && lb.Ix >= hb.Ix - 1e-6 && lb.Iy >= hb.Iy - 1e-6;
}).sort(function (lb, mb) { return lb.A - mb.A || lb.h - mb.h; }).map(function (lb) { return lb.nome; });
}
function N(fb) {
var gb = e(); fb.trocasParede = [];
if (!fb.trocarParedeSolda) return;
if (!gb || !gb.obter || !gb.listar) return;
L.forEach(function (hb) {
var ib = fb[hb] ? gb.obter(fb[hb]) : null;
if (!ib || !/^tubo/.test(ib.forma || "") || !(ib.t > 0) || ib.t >= K - 1e-9) return;
var jb = M(fb, hb, ib, gb); if (!jb.length) return;
fb.trocasParede.push({ grupo: hb, de: ib.nome, para: jb[0], candidatos: jb.slice(0, 4) });
fb[hb] = jb[0];
});
}
function O(fb) { return x[fb] ? x[fb].motor : null; }
function P(fb) { var gb = c(); return !!(gb && fb && gb.perfilCat(fb)); }
function Q(fb) { var gb = e(), hb = c(); var ib = hb && hb.perfilCat(fb); return ib && gb ? gb.paraPerfil(ib) : null; }
function R(fb, gb, hb, ib, jb) { return fb >= gb && fb <= hb ? null : ib + " entre " + r(gb, gb % 1 ? 1 : 0) + " e " + r(hb, hb % 1 ? 1 : 0) + " " + jb + "."; }
function S(fb, gb) {
var hb = J(fb, gb); if (!hb) return "Tipologia desconhecida: " + fb + ".";
var ib = R(hb.vao, 4, 60, "Vão", "m") || R(hb.peDireito, 2.5, 25, "Pé-direito", "m") || R(hb.espacamento, 2, 15, "Espaçamento dos pórticos", "m") || (hb.posicoes && (R(hb.espacamentoMin, 1.5, 15, "Menor vão entre pórticos", "m") || R(hb.comprimento, 3, 300, "Comprimento do galpão", "m"))) ||
R(hb.nPorticos, 2, 40, "Número de pórticos", "") || R(hb.espTercas, 0.6, 3, "Espaçamento máximo das terças", "m");
if (ib) return ib;
if (fb !== "shed" && (ib = R(hb.inclinacao, fb === "trelica-paralelos" ? 3 : 2, 60, "Inclinação do telhado", "%"))) return ib;
var jb = ["pilar", "terca"];
if (fb === "alma-cheia-1" || fb === "alma-cheia-2" || fb === "misula" || fb === "atirantado" || fb === "ponte" || fb === "mezanino" || fb === "multivao" || fb === "shed" || fb === "coluna-trelicada") jb.push("viga");
if (/^trelica|^tesoura/.test(fb)) jb = jb.concat(["banzo", "diagonal", "montante", "escora"]);
if (fb === "tesoura-leve") jb = jb.concat(["banzoColuna", "travejamento", "escoraColuna"]).concat(hb.maoFrancesa ? ["maoFrancesa"] : []);
if (hb.tercaBorda) jb.push("tercaBorda");
if (hb.tercaCumeeira) jb.push("tercaCumeeira");
if (hb.escoraColunaBorda) jb.push("escoraColunaBorda");
if (x[fb].motor === "livre" && qa(hb)) jb = jb.concat(["tercaTrelBanzo", "tercaTrelAlma", "tercaTrelTravamento"]).concat(hb.tercaTrelBanzoInf ? ["tercaTrelBanzoInf"] : []);
if (hb.fechamento === "fechado") jb.push("tapamento");
if (hb.correntes > 0) jb.push("barraCorrente");
if (hb.contraventamento === "X-barra") jb.push("barraCv"); else if (hb.contraventamento === "X-cantoneira") jb.push("cantoneiraCv");
if (fb === "multivao") jb.push("pilarInterno");
if (fb === "ponte") jb = jb.concat(["console", "vigaRolamento"]);
if (fb === "mezanino") jb = jb.concat(["vigaMez", "secMez", "pilarMez"]);
if (fb === "atirantado") jb = jb.concat(["tirante", "pendural"]);
if (fb === "coluna-trelicada") jb = jb.concat(["banzoColuna", "travejamento", "escora"]);
if ((fb === "coluna-trelicada" || fb === "tesoura-leve") && hb.secaoColuna === "espacial") jb.push("montanteColuna");
var kb = jb.filter(function (zb) { return !P(hb[zb]); });
if (kb.length) return "Perfil não encontrado no catálogo: " + kb.map(function (zb) { return zb + " = " + hb[zb]; }).join(", ") + ".";
if (hb.contraventamento === "X-barra" && Q(hb.barraCv).forma !== "circ") return "Contraventamento em X de barra redonda: escolha uma barra redonda (BR) do catálogo.";
var lb = /^trelica|^tesoura/.test(fb) ? ["diagonal", "montante"] : (fb === "coluna-trelicada" ? ["travejamento"] : []);
var mb = fb === "tesoura-leve" ? [] : lb.filter(function (zb) { var Ab = Q(hb[zb]); return Ab && Ab.forma === "L"; });
if (mb.length) return "Cantoneira simples na alma comprimida (" + mb.map(function (zb) { return zb + " = " + hb[zb]; }).join(", ") + "): a esbeltez equivalente da cantoneira ligada por uma aba (NBR 8800, 5.3.4.4) não está no motor — use tubo (TQ/TR/TC).";
if (/^trelica|^tesoura/.test(fb)) {
if (fb !== "tesoura" && (ib = R(hb.alturaTrelica, 0.3, 4, "Altura da treliça no apoio", "m"))) return ib;
if (fb !== "tesoura" && hb.alturaTrelica > hb.vao / 4) return "Altura da treliça no apoio de no máximo 1/4 do vão.";
if (fb === "trelica-trapezoidal" && hb.alturaTrelica >= hb.peDireito - 1) return "A treliça no apoio tem de deixar pelo menos 1 m de pilar abaixo do banzo inferior.";
if (fb === "trelica-paralelos" && hb.alturaTrelica >= hb.peDireito - 1) return "A treliça tem de deixar pelo menos 1 m de pilar abaixo do banzo inferior.";
if (fb !== "tesoura" && hb.alturaTrelica < U(hb.banzo, hb.banzo)) return "Treliça: " + r(hb.alturaTrelica, 2) + " m entre os banzos no apoio é menos que a seção deles (" + r(U(hb.banzo, hb.banzo), 2) + " m): o cálculo juntaria os dois banzos no pilar.";
if (hb.paineis && (ib = R(hb.paineis, 2, 30, "Número de painéis", ""))) return ib;
}
if (fb === "tesoura-leve") {
if ((ib = R(hb.larguraColuna, 0.15, 1.2, "Largura da coluna treliçada (entre eixos dos banzos)", "m") || R(hb.painelColuna, 0.3, 3, "Altura do painel do travejamento", "m"))) return ib;
if (hb.larguraColuna < U(hb.banzoColuna, hb.travejamento) + 0.02) return "Coluna treliçada: " + r(hb.larguraColuna, 2) + " m entre os banzos é pouco para a seção deles (mínimo " + r(U(hb.banzoColuna, hb.travejamento) + 0.02, 2) + " m): o cálculo juntaria os dois banzos.";
if (hb.alturaTrelica > hb.peDireito - 2) return "A tesoura tem de deixar pelo menos 2 m de coluna abaixo do banzo inferior.";
if (hb.sistemaTrelica === "cantoneira") {
var nb = ["diagonal", "montante", "banzo"].filter(function (zb) { var Ab = Q(hb[zb]); return !(Ab && (Ab.forma === "2L" || (zb === "banzo" && Ab.forma === "frio"))); });
if (nb.length) return "Sistema da treliça CANTONEIRA: " + nb.map(function (zb) { return zb + " = " + hb[zb]; }).join(", ") + " — use dupla cantoneira 2L (banzo também pode ser U dobrado); cantoneira simples na alma da tesoura não tem a chapa de nó verificada.";
var ob = ["diagonal", "montante", "banzo"].filter(function (zb) { var Ab = Q(hb[zb]); return Ab && Ab.forma === "2L" && Math.abs(Ab.e * 1000 - hb.chapaNo) > 0.05; });
if (ob.length) return "Sistema da treliça CANTONEIRA: a folga da 2L tem de ser a espessura da chapa de nó (" + r(hb.chapaNo, 2) + " mm) — " + ob.map(function (zb) { return zb + " = " + hb[zb]; }).join(", ") + ".";
var pb = Q(hb.travejamento); if (!(pb && pb.forma === "L")) return "Sistema da treliça CANTONEIRA: travejamento da coluna em cantoneira simples (L), soldada na aba do U.";
}
var qb = Ca(hb); if (qb.dx < U(hb.banzo, hb.diagonal) + 0.05) return "Tesoura: o painel da alma (" + r(qb.dx, 2) + " m) ficou menor que a seção das peças — diminua os subpainéis.";
if (hb.painelColuna < U(hb.travejamento, hb.travejamento) + 0.05) return "Painel do travejamento menor que a seção da cantoneira.";
if (hb.maoFrancesa && Q(hb.maoFrancesa) && Q(hb.maoFrancesa).forma === "circ") return "Mão-francesa em barra redonda (" + hb.maoFrancesa + "): ela trava o banzo de baixo comprimido e trabalha à compressão — use cantoneira (L) ou tubo.";
if (hb.ligMaoFrancesa && !/^(parafusada|soldada)$/.test(hb.ligMaoFrancesa)) return "Ligação da mão-francesa: parafusada ou soldada.";
}
if (fb === "shed") { if ((ib = R(hb.dentes, 2, 6, "Número de dentes", "") || R(hb.vaoDente, 4, 20, "Vão de cada dente", "m") || R(hb.alturaDente, 0.5, 6, "Altura do dente (face envidraçada)", "m"))) return ib; if (hb.alturaDente / hb.vaoDente > 0.6) return "Dente com mais de 60 % de inclinação: aumente o vão ou baixe a altura do dente.";
if (hb.alturaDente < U(hb.viga, hb.viga)) return "Shed: a face envidraçada de " + r(hb.alturaDente, 2) + " m é menor que a seção das vigas (" + r(U(hb.viga, hb.viga), 2) + " m): o cálculo juntaria as pontas das duas vigas no pilar — aumente o dente."; }
if (fb === "multivao" && (ib = R(hb.vaos, 2, 4, "Número de vãos", "") || R(hb.vaoCada, 4, 40, "Vão de cada módulo", "m"))) return ib;
if (fb === "atirantado" && hb.inclinacao / 100 * hb.vao / 2 < U(hb.viga, hb.pendural)) return "Atirantado: a cumeeira fica só " + r(hb.inclinacao / 100 * hb.vao / 2, 2) + " m acima do tirante (menos que a seção da viga): aumente a inclinação.";
if (fb === "misula") {
if (hb.misulaAltura && (ib = R(hb.misulaAltura, 0.1, 1.5, "Altura acrescida pela mísula", "m"))) return ib;
var rb = W(hb);
if (hb.misulaComprimento && (ib = R(hb.misulaComprimento, rb.min, hb.vao / 4, "Comprimento da mísula (em planta; o mínimo são 2 degraus de 1,1 × a altura da seção)", "m"))) return ib;
if (rb.Lm > hb.vao / 4) return "Mísula: com esta viga a mísula precisa de " + r(rb.min, 2) + " m em planta, mais que 1/4 do vão — aumente o vão ou use viga mais baixa.";
var sb = Q(hb.viga), tb = 345, ub = (sb.d + rb.dm * (1 - 1 / rb.N) - 2 * sb.tf) / sb.tw, vb = 5.70 * Math.sqrt(200000 / tb);
if (ub > vb) return "Mísula: o degrau mais alto fica com alma esbelta (h/tw = " + r(ub, 1) + " > 5,70·√(E/fy) = " + r(vb, 1) + "; NBR 8800, Anexo H, não coberto pelo motor) — baixe a altura da mísula ou use viga de alma mais grossa.";
}
if (fb === "ponte") {
var wb = V(hb); if ((ib = R(wb, 2, hb.peDireito - 0.5, "Cota do topo do console", "m"))) return ib;
if ((ib = R(hb.excentricidade, 0.25, 1.5, "Distância do eixo do pilar ao eixo da viga de rolamento", "m"))) return ib;
if (hb.excentricidade < U(hb.pilar, hb.vigaRolamento)) return "Ponte: a viga de rolamento fica a " + r(hb.excentricidade, 2) + " m do eixo do pilar, menos que a meia seção dos dois (" + r(U(hb.pilar, hb.vigaRolamento), 2) + " m): o cálculo juntaria a viga ao pilar — afaste a viga (excentricidade).";
if ((ib = R(hb.entreEixos, 0.5, 2 * hb.espacamentoMin - 0.2, "Distância entre as rodas de um lado", "m"))) return ib;
if (hb.nPorticos < 3) return "Ponte rolante: pelo menos 3 pórticos (o pórtico do meio recebe a ponte).";
var xb = ["rodaMax", "rodaMin", "rodaTransv", "forcaLong"].filter(function (zb) { return hb[zb] !== "" && hb[zb] != null; });
if (xb.some(function (zb) { return !(l(hb[zb], NaN) >= 0); })) return "Cargas da ponte: valores em kN, zero ou mais.";
if (l(hb.rodaMax, 0) > 0 && l(hb.rodaMin, 0) > l(hb.rodaMax, 0)) return "Cargas da ponte: a reação mínima da roda não pode passar da máxima.";
if (l(hb.rodaMax, 0) > 0 && ["rodaMin", "rodaTransv", "forcaLong"].some(function (zb) { return hb[zb] === "" || hb[zb] == null; })) return "Cargas da ponte: com a reação máxima, informe também a mínima, a força transversal por roda e a longitudinal por trilho (do fabricante; zero só se ele disser).";
}
if (fb === "mezanino") { if ((ib = R(hb.largura, 1, hb.vao - 1, "Largura do mezanino", "m") || R(hb.cotaPiso, 2, hb.peDireito - 1, "Cota do piso do mezanino", "m") || R(hb.espSec, 0.5, 3, "Espaçamento das vigas secundárias", "m"))) return ib; }
if (fb === "coluna-trelicada") { if ((ib = R(hb.larguraColuna, 0.3, 2, "Largura da coluna treliçada (entre eixos dos banzos)", "m") || R(hb.painelColuna, 0.25, 3, "Altura do painel do travejamento", "m"))) return ib; if (hb.larguraColuna > hb.vao / 4) return "Coluna treliçada com no máximo 1/4 do vão de largura.";
if (hb.larguraColuna < U(hb.banzoColuna, hb.banzoColuna)) return "Coluna treliçada: " + r(hb.larguraColuna, 2) + " m entre os banzos é menos que a seção deles (" + r(U(hb.banzoColuna, hb.banzoColuna), 2) + " m): o cálculo juntaria os dois banzos — alargue a coluna."; }
if ((fb === "coluna-trelicada" || fb === "tesoura-leve") && hb.secaoColuna === "espacial") {
if ((ib = R(ra(hb), 0.15, 2, "Profundidade da coluna espacial (fora do plano)", "m"))) return ib;
var yb = U(hb.montanteColuna, hb.travejamento) + 0.02;
if (ra(hb) / 2 < Math.max(U(hb.viga, hb.montanteColuna), U(hb.banzo, hb.montanteColuna))) return "Coluna espacial: a profundidade de " + r(ra(hb), 2) + " m deixa o nó de ligação do topo dentro da seção dos montantes (o cálculo juntaria os dois) — aprofunde a coluna.";
if (ra(hb) < yb || hb.larguraColuna < yb) return "Coluna espacial: " + r(Math.min(ra(hb), hb.larguraColuna), 2) + " m entre os montantes é pouco para a seção deles (mínimo " + r(yb, 2) + " m): o cálculo juntaria os montantes.";
if (ra(hb) > hb.espacamentoMin / 3) return "Coluna espacial: a profundidade passa de 1/3 do vão entre pórticos.";
}
if (x[fb].motor === "livre" && qa(hb) && hb.alturaTercaTrel && (ib = R(hb.alturaTercaTrel, 0.2, 1.5, "Altura da terça treliçada", "m"))) return ib;
return null;
}
function T(fb) { var gb = Q(fb); if (!gb) return 0; return Math.max(l(gb.d, 0), l(gb.h, 0), l(gb.bw, 0), l(gb.bf, 0), l(gb.b, 0), l(gb.a, 0)); }
function U(fb, gb) { return 1.1 * (0.01 + 0.5 * (T(fb) + T(gb))); }
function V(fb) { return fb.cotaConsole > 0 ? fb.cotaConsole : o(Math.max(2, 0.7 * fb.peDireito)); }
function W(fb) {
var gb = Q(fb.viga); if (!gb) return { Lm: 0, dm: 0, N: 2, min: 0 };
var hb = fb.misulaAltura > 0 ? fb.misulaAltura : gb.d, ib = 1.1 * (gb.d + hb), jb = 2 * ib;
var kb = fb.misulaComprimento > 0 ? fb.misulaComprimento : Math.min(fb.vao / 4, Math.ceil(Math.max(fb.vao / 10, 3 * ib) * 20) / 20);
var lb = Math.max(2, Math.min(fb.degraus, Math.floor(kb / ib + 1e-9)));
return { Lm: n(kb), dm: n(hb), N: lb, min: n(jb) };
}
function X(fb, gb) {
var hb = { pts: {}, mem: [], tel: [], esc: [], parede: {}, colX: [], aguas: [], extra: {}, nv: [], dec: [] };
hb.P = function (ib, jb, kb, lb) { hb.pts[ib] = lb ? [n(jb), n(kb), n(lb)] : [n(jb), n(kb)]; return ib; };
hb.M = function (ib, jb, kb) { var lb = {}; Object.keys(kb || {}).forEach(function (mb) { lb[mb] = kb[mb]; }); lb.a = ib; lb.b = jb; lb.calc = lb.calc || {}; hb.mem.push(lb); return lb; };
return hb;
}
function Y(fb, gb, hb, ib) { var jb = { ferr: "pilar", cat: gb || fb.pilar, just: "centro", papel: "Pilar", grupo: "pilar", aco: fb.aco, calc: hb || {} }; Object.keys(ib || {}).forEach(function (kb) { jb[kb] = ib[kb]; }); return jb; }
function Z(fb, gb, hb, ib) { var jb = { ferr: "viga", cat: gb || fb.viga, just: "topo", papel: "Viga de cobertura", grupo: "viga", aco: fb.aco, calc: hb || {} }; Object.keys(ib || {}).forEach(function (kb) { jb[kb] = ib[kb]; }); return jb; }
function _(fb) { return /tuper/i.test(String(fb || "")); }
function $(fb, gb) { var hb = Q(gb); if (!hb) return fb.aco; return hb.forma === "frio" ? fb.acoFrio : hb.forma === "tubo-ret" || hb.forma === "tubo-circ" ? (_(gb) ? (hb.forma === "tubo-circ" ? fb.acoTuboCosturaCirc : fb.acoTuboCostura) : fb.acoTubo) : hb.forma === "circ" ? fb.acoBarra : hb.forma === "L" || hb.forma === "2L" ? "ASTM A36" : fb.aco; }
function aa(fb, gb, hb, ib, jb, kb) { var lb = { ferr: hb === "Banzo superior" || hb === "Banzo inferior" ? "viga" : "diagonal", cat: gb, just: "centro", papel: hb, grupo: ib, aco: $(fb, gb), calc: jb || {} }; Object.keys(kb || {}).forEach(function (mb) { lb[mb] = kb[mb]; }); return lb; }
function ba(fb, gb) { return n(Math.atan2(-fb, gb) * 180 / Math.PI); }
function ca(fb, gb) { fb.tel.forEach(function (hb) { if (Math.abs(hb.x - gb) < 1e-6) hb.aguas = ["esquerda", "direita"]; }); }
function da(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = ib[0] - hb[0], ob = ib[1] - hb[1], pb = Math.sqrt(nb * nb + ob * ob); if (!(pb > 1e-6)) return [];
var qb = Math.max(1, Math.ceil(pb / gb.espTercas - 1e-9)), rb = [], sb = -ob / pb, tb = nb / pb; if (tb < 0) { sb = -sb; tb = -tb; }
for (var ub = 0; ub <= qb; ub++) {
if (ub === qb && !lb) break;
var vb = hb[0] + nb * ub / qb, wb = hb[1] + ob * ub / qb, xb = fb.P(kb + ub, vb, wb);
rb.push({ pt: xb, x: n(vb), y: n(wb + l(mb, 0)), giro: ba(sb, tb), agua: jb, normal: [n(sb), n(tb)] });
}
rb.forEach(function (yb) { fb.tel.push(yb); });
return rb;
}
function ea(fb, gb, hb) {
var ib = gb.vao, jb = gb.peDireito, kb = gb.inclinacao / 100, lb = ib / 2, mb = jb + kb * lb, nb = x[hb].rotulo;
var ob = function (zb) { return jb + kb * Math.min(zb, ib - zb); };
fb.P("BL", 0, 0); fb.P("EL", 0, jb); fb.P("BR", ib, 0); fb.P("ER", ib, jb); fb.P("C", lb, mb);
if (hb === "mezanino") { fb.P("ML", 0, gb.cotaPiso); fb.M("BL", "ML", Y(gb, null, { base: gb.base })); fb.M("ML", "EL", Y(gb, null, {})); }
else fb.M("BL", "EL", Y(gb, null, { base: gb.base }));
fb.M("BR", "ER", Y(gb, null, { base: gb.base }));
fb.colX.push(0, ib);
fb.parede = { esq: ["BL", "EL"], dir: ["BR", "ER"] };
fb.topoTap = function (zb) { return [zb, ob(zb)]; };
fb.yR = ob;
if (hb === "misula") {
var pb = Q(gb.viga), qb = W(gb), rb = qb.Lm, sb = qb.dm, tb = qb.N;
if (qb.N < gb.degraus) fb.dec.push("Mísula: " + (qb.N - 1) + " degrau(s) no cálculo (pedidos " + (gb.degraus - 1) + "): cada degrau precisa de pelo menos 1,1 × a altura da seção em planta (" + r(1.1 * (pb.d + sb), 2) + " m) — o cálculo junta as pontas mais próximas que meia seção.");
fb.extra.misula = { comprimento: rb, altura: sb, degraus: tb, viga: gb.viga };
var ub = [{ tema: "Mísula de seção variável", motivo: "a mísula (" + r(rb, 2) + " m em planta, + " + r(sb * 1000, 0) + " mm no joelho) foi modelada e calculada em " + (tb - 1) + " degraus de I soldado de seção constante, cada um com a MENOR altura do seu trecho (a favor da segurança na resistência); a peça CÔNICA fabricada não é verificada pelo motor (a NBR 8800 não traz o procedimento de barra de seção variável) — nem a diferença de rigidez entre ela e os degraus, que leva um pouco mais de momento ao joelho" }];
[["L", 0, 1, "EL"], ["R", ib, -1, "ER"]].forEach(function (zb) {
var Ab = zb[3];
for (var Bb = 1; Bb <= tb; Bb++) {
var Cb = zb[1] + zb[2] * rb * Bb / tb, Db = fb.P("M" + zb[0] + Bb, Cb, ob(Cb));
if (Bb < tb) {
var Eb = pb.d + sb * (1 - Bb / tb), Fb = { forma: "I", d: n(Eb), bf: pb.bf, tw: pb.tw, tf: pb.tf, r: 0, soldadoCalc: true, rotulo: "PS " + Math.round(Eb * 1000) + " x " + Math.round(pb.bf * 1000) + " x " + r(pb.tw * 1000, 1) + " x " + r(pb.tf * 1000, 1) + " (mísula " + Bb + ")" };
fb.M(Ab, Db, Z(gb, null, { ini: Bb === 1 ? "rigida" : "continua", fim: "continua", naoVerificado: ub }, { cat: null, perfil: Fb, papel: "Mísula", grupo: "misula", nome: "Mísula " + (zb[0] === "L" ? "esquerda" : "direita") + " — degrau " + Bb }));
Ab = Db;
} else fb.M(Ab, "C", Z(gb, null, { ini: "continua", fim: "rigida" }));
}
});
} else {
fb.M("EL", "C", Z(gb, null, { ini: "rigida", fim: "rigida" })); fb.M("ER", "C", Z(gb, null, { ini: "rigida", fim: "rigida" }));
}
da(fb, gb, [0, jb], [lb, mb], "esquerda", "TL", true);
da(fb, gb, [ib, jb], [lb, mb], "direita", "TR", false);
ca(fb, lb);
fb.aguas.push({ agua: "esquerda", x0: 0, x1: lb, normal: [-Math.sin(Math.atan(kb)), Math.cos(Math.atan(kb))] }, { agua: "direita", x0: lb, x1: ib, normal: [Math.sin(Math.atan(kb)), Math.cos(Math.atan(kb))] });
if (hb === "atirantado") {
fb.P("T", lb, jb);
fb.M("EL", "ER", { ferr: "diagonal", cat: gb.tirante, just: "centro", papel: "Tirante do pórtico", grupo: "tirante", aco: $(gb, gb.tirante), calc: {} });
fb.M("C", "T", { ferr: "diagonal", cat: gb.pendural, just: "centro", papel: "Pendural", grupo: "pendural", aco: $(gb, gb.pendural), calc: {} });
fb.dec.push("Tirante de barra redonda entre os joelhos: trabalha só à tração (sai do modelo quando comprimido — vento de sucção); o pendural da cumeeira segura o tirante no meio do vão.");
}
if (hb === "ponte") {
var vb = V(gb), wb = gb.excentricidade;
fb.P("CL0", 0, vb); fb.P("CL1", wb, vb); fb.P("CR0", ib, vb); fb.P("CR1", ib - wb, vb);
fb.M("CL0", "CL1", Z(gb, gb.console, { ini: "rigida", fim: "rigida" }, { papel: "Console", grupo: "console", nome: "Console esquerdo" }));
fb.M("CR0", "CR1", Z(gb, gb.console, { ini: "rigida", fim: "rigida" }, { papel: "Console", grupo: "console", nome: "Console direito" }));
fb.extra.consoles = { esq: "CL1", dir: "CR1", cota: vb, e: wb };
}
if (hb === "mezanino") {
var xb = gb.largura, yb = gb.cotaPiso;
fb.P("MB", xb, 0); fb.P("MT", xb, yb); fb.P("ML", 0, yb);
fb.M("MB", "MT", Y(gb, gb.pilarMez, { base: "rotulada" }, { papel: "Pilar do mezanino", grupo: "pilarMez" }));
fb.M("ML", "MT", Z(gb, gb.vigaMez, { ini: "rotulada", fim: "rotulada", naoVerificado: [{ tema: "Vibração do piso do mezanino", motivo: "a vibração do piso (NBR 8800, Anexo L — frequência natural e aceleração de pico) NÃO foi verificada pelo motor" }] }, { papel: "Viga do mezanino", grupo: "vigaMez" }));
fb.extra.mez = { largura: xb, cota: yb };
}
}
function fa(fb, gb) {
var hb = gb.vao, ib = gb.peDireito, jb = gb.inclinacao / 100;
fb.P("BL", 0, 0); fb.P("EL", 0, ib); fb.P("BR", hb, 0); fb.P("ER", hb, ib + jb * hb);
fb.M("BL", "EL", Y(gb)); fb.M("BR", "ER", Y(gb)); fb.M("EL", "ER", Z(gb));
fb.colX.push(0, hb); fb.parede = { esq: ["BL", "EL"], dir: ["BR", "ER"] };
fb.yR = function (kb) { return ib + jb * kb; };
da(fb, gb, [0, ib], [hb, ib + jb * hb], "unica", "TL", true);
}
function ga(fb, gb, hb) {
var ib = gb.vao, jb = gb.peDireito, kb = gb.inclinacao / 100, lb = gb.aguas !== 1, mb = hb === "tesoura" ? 0 : gb.alturaTrelica;
var nb = Q(gb.banzo), ob = Math.max(nb.d || 0, nb.h || 0, nb.bw || 0, 0.05);
var pb = function (Db) { return jb + kb * (lb ? Math.min(Db, ib - Db) : Db); };
var qb = hb === "trelica-paralelos" ? function (Db) { return pb(Db) - mb; } : function () { return jb - mb; };
var rb = lb ? ib / 2 : ib, sb = ia(gb, hb), tb = sb.n, ub = sb.sub;
var vb = lb ? [["L", 0, 1], ["R", ib, -1]] : [["L", 0, 1]];
var wb = function (Db, Eb) { return Eb === tb && lb ? "TC" : "T" + Db + Eb; }, xb = function (Db, Eb) { return Eb === tb && lb ? "DC" : "D" + Db + Eb; };
var yb = { ini: "rotulada", fim: lb ? "continua" : "rotulada" };
vb.forEach(function (Db) {
for (var Eb = 0; Eb <= tb; Eb++) {
var Fb = Db[1] + Db[2] * rb * Eb / tb;
if (!(Eb === tb && lb && Db[0] === "R")) { fb.P(wb(Db[0], Eb), Fb, pb(Fb)); fb.P(xb(Db[0], Eb), Fb, qb(Fb)); }
}
});
fb.P("BL", 0, 0); fb.P("BR", ib, 0);
fb.M("BL", "TL0", Y(gb, null, { base: gb.base })); fb.M("BR", lb ? "TR0" : "TL" + tb, Y(gb, null, { base: gb.base }));
fb.colX.push(0, ib); fb.parede = { esq: ["BL", "TL0"], dir: ["BR", lb ? "TR0" : "TL" + tb] };
fb.topoTap = function (Db) { return [Db, pb(Db)]; };
fb.yR = pb;
vb.forEach(function (Db) {
fb.M(wb(Db[0], 0), wb(Db[0], tb), aa(gb, gb.banzo, "Banzo superior", "banzoSup", yb, { papel: "Banzo superior" }));
if (hb === "trelica-paralelos" || !lb) fb.M(xb(Db[0], 0), xb(Db[0], tb), aa(gb, gb.banzo, "Banzo inferior", "banzoInf", yb));
});
if (hb !== "trelica-paralelos" && lb) fb.M("DL0", "DR0", aa(gb, gb.banzo, "Banzo inferior", "banzoInf", { ini: "rotulada", fim: "rotulada" }));
if (hb === "tesoura") { }
var zb = { papel: "diagonal" }, Ab = gb.padrao, Bb = function (Db) { return pb(Db) - qb(Db); };
vb.forEach(function (Db) {
var Eb = function (Tb) { return Db[1] + Db[2] * rb * Tb / tb; };
for (var Fb = 1; Fb <= tb; Fb++) {
if (Fb === tb && lb && Db[0] === "R") continue;
var Gb = Ab !== "warren" || Fb === tb || (hb === "tesoura" && Fb === 1);
if (Gb && Bb(Eb(Fb)) > 0.15) fb.M(xb(Db[0], Fb), wb(Db[0], Fb), aa(gb, gb.montante, "Montante", "montante", zb));
}
for (var Hb = 0; Hb < tb; Hb++) {
if (hb === "tesoura" && Hb === 0) continue;
var Ib;
if (Ab === "howe") Ib = true; else if (Ab === "pratt") Ib = false; else Ib = (Hb - (hb === "tesoura" ? 1 : 0)) % 2 === 0;
var Jb = Ib ? wb(Db[0], Hb) : xb(Db[0], Hb), Kb = Ib ? xb(Db[0], Hb + 1) : wb(Db[0], Hb + 1);
if (Bb(Eb(Ib ? Hb + 1 : Hb)) < 0.15 && Bb(Eb(Ib ? Hb : Hb + 1)) < 0.15) continue;
fb.M(Jb, Kb, aa(gb, gb.diagonal, "Diagonal", "diagonal", zb));
}
for (var Lb = 0; Lb <= tb; Lb++) {
if (Lb % ub && Lb !== tb) continue;
if (Lb === tb && lb && Db[0] === "R") continue;
var Mb = wb(Db[0], Lb), Nb = fb.pts[Mb], Ob = Math.atan(kb), Pb = Lb === tb && lb ? 0 : -Db[2] * Math.sin(Ob), Qb = Lb === tb && lb ? 1 : Math.cos(Ob);
if (!lb) { Pb = -Math.sin(Ob); Qb = Math.cos(Ob); }
fb.tel.push({ pt: Mb, x: Nb[0], y: n(Nb[1] + ob / 2 / Math.cos(Ob)), giro: ba(Pb, Qb), agua: lb ? (Db[0] === "L" ? "esquerda" : "direita") : "unica", normal: [n(Pb), n(Qb)], aguas: Lb === tb && lb ? ["esquerda", "direita"] : null });
}
var Rb = Math.max(1, Math.round(3.0 / (rb / tb)));
for (var Sb = Rb; Sb <= tb; Sb += Rb) { if (Sb === tb && lb && Db[0] === "R") continue; if (Bb(Eb(Sb)) > 0.15 || hb !== "tesoura") fb.esc.push({ pt: xb(Db[0], Sb), topo: wb(Db[0], Sb) }); }
if (lb && Db[0] === "L" && tb % Rb) fb.esc.push({ pt: "DC", topo: "TC" });
});
var Cb = Math.atan(kb);
if (lb) fb.aguas.push({ agua: "esquerda", x0: 0, x1: ib / 2, normal: [-Math.sin(Cb), Math.cos(Cb)] }, { agua: "direita", x0: ib / 2, x1: ib, normal: [Math.sin(Cb), Math.cos(Cb)] });
else fb.aguas.push({ agua: "unica", x0: 0, x1: ib, normal: [-Math.sin(Cb), Math.cos(Cb)] });
fb.extra.trelica = { paineis: lb ? 2 * tb : tb, painel: n(rb / tb), altura: mb, padrao: B[Ab], dch: ob, subPaineis: ub, angMin: n(sb.angMin), angMax: n(sb.angMax) };
fb.dec.push("Painel da treliça: " + r(rb / tb, 2) + " m (" + (lb ? 2 * tb : tb) + " painéis" + (ub > 1 ? ", terça a cada " + ub : "") + "), diagonais entre " + r(sb.angMin, 0) + "° e " + r(sb.angMax, 0) + "° com o banzo" + (sb.auto ? " — automático pela altura e pelo espaçamento das terças (faixa 35°–60°, alvo 45°" + (sb.pedido ? "; os " + sb.pedido + " painéis pedidos saíam fora da faixa" : "") + (sb.angOk ? "" : "; a tesoura triangular tem altura zero no apoio: o 1º painel fica abaixo de 35° em qualquer divisão") + ")" : " (o pedido, dentro da faixa)") + ".");
fb.dec.push("Treliça " + B[Ab] + (hb === "tesoura" ? " (tesoura)" : "") + ": banzos contínuos, diagonais e montantes articulados nos nós; banzos rotulados no pilar" + (mb > 0 ? " — os dois banzos ligados ao pilar formam o pórtico (o binário dos banzos leva o momento)" : " — tesoura apoiada no topo do pilar: a estabilidade do pórtico vem da base " + gb.base) + "; terças em todos os nós do banzo de cima; escoras longitudinais no banzo de baixo (travam o banzo comprimido pela sucção) ancoradas por X vertical entre as treliças dos vãos extremos.");
}
function ha(fb, gb, hb) {
var ib = fb.vao, jb = fb.peDireito, kb = fb.inclinacao / 100, lb = fb.aguas !== 1, mb = gb === "tesoura" ? 0 : fb.alturaTrelica, nb = lb ? ib / 2 : ib;
var ob = function (yb) { return jb + kb * (lb ? Math.min(yb, ib - yb) : yb); }, pb = gb === "trelica-paralelos" ? function (yb) { return ob(yb) - mb; } : function () { return jb - mb; };
var qb = function (yb) { return nb * yb / hb; }, rb = function (yb) { return ob(yb) - pb(yb); }, sb = [], tb = fb.padrao;
for (var ub = 0; ub < hb; ub++) {
if (gb === "tesoura" && ub === 0) continue;
var vb = tb === "howe" ? true : tb === "pratt" ? false : (ub - (gb === "tesoura" ? 1 : 0)) % 2 === 0;
if (rb(qb(vb ? ub + 1 : ub)) < 0.15 && rb(qb(vb ? ub : ub + 1)) < 0.15) continue;
var wb = vb ? [qb(ub), ob(qb(ub))] : [qb(ub), pb(qb(ub))], xb = vb ? [qb(ub + 1), pb(qb(ub + 1))] : [qb(ub + 1), ob(qb(ub + 1))];
sb.push(xa(xb[0] - wb[0], xb[1] - wb[1], 1, kb));
}
return sb;
}
function ia(fb, gb) {
var hb = fb.aguas !== 1, ib = hb ? fb.vao / 2 : fb.vao, jb = Math.max(2, Math.ceil(ib / fb.espTercas - 1e-9));
var kb = fb.paineis ? Math.max(2, Math.round(hb ? fb.paineis / 2 : fb.paineis)) : 0, lb = null;
if (kb) { var mb = ya(ha(fb, gb, kb)); if (mb.ok && ib / kb <= fb.espTercas + 1e-9) return { n: kb, sub: 1, auto: false, pedido: 0, angMin: mb.min, angMax: mb.max, angOk: true }; }
for (var nb = rb(); nb <= jb + 4; nb++) for (var ob = 1; ob <= 4; ob++) {
var pb = ya(ha(fb, gb, nb * ob)), qb = pb.fora * 1e4 + nb * 100 + pb.dev + 0.01 * ob;
if (!lb || qb < lb.sc - 1e-9) lb = { n: nb * ob, sub: ob, sc: qb, nt: pb };
}
function rb() { return jb; }
return { n: lb.n, sub: lb.sub, auto: true, pedido: kb ? (hb ? 2 * kb : kb) : 0, angMin: lb.nt.min, angMax: lb.nt.max, angOk: lb.nt.ok };
}
function ja(fb, gb) {
var hb = gb.dentes, ib = gb.vaoDente, jb = gb.alturaDente, kb = gb.peDireito, lb = hb * ib, mb = Math.atan(jb / ib);
for (var nb = 0; nb <= hb; nb++) {
var ob = nb * ib; fb.P("B" + nb, ob, 0); fb.P("E" + nb, ob, nb === 0 ? kb : kb + jb); if (nb > 0 && nb < hb) fb.P("M" + nb, ob, kb);
fb.M("B" + nb, "E" + nb, Y(gb, null, { base: gb.base })); fb.colX.push(ob);
}
for (var pb = 0; pb < hb; pb++) {
var qb = pb === 0 ? "E0" : "M" + pb;
fb.M(qb, "E" + (pb + 1), Z(gb, null, { ini: "rigida", fim: "rigida" }, { nome: "Viga do dente " + (pb + 1) }));
da(fb, gb, fb.pts[qb], fb.pts["E" + (pb + 1)], "dente" + (pb + 1), "T" + pb + "_", true);
fb.aguas.push({ agua: "dente" + (pb + 1), x0: pb * ib, x1: (pb + 1) * ib, normal: [-Math.sin(mb), Math.cos(mb)] });
}
fb.parede = { esq: ["B0", "E0"], dir: ["B" + hb, "E" + hb] };
fb.topoTap = function (rb) { var sb = Math.min(hb - 1, Math.floor(rb / ib)), tb = rb - sb * ib; return [rb, kb + jb * tb / ib]; };
fb.yR = function (rb) { return fb.topoTap(rb)[1]; };
fb.dec.push("Shed de " + hb + " dentes de " + r(ib, 2) + " m: viga de cada dente rígida nos pilares; a face vertical (envidraçada) é o trecho de cima do pilar.");
}
function ka(fb, gb) {
var hb = gb.vaos, ib = gb.vaoCada, jb = hb * ib, kb = gb.peDireito, lb = gb.inclinacao / 100, mb = gb.cobertura !== "geminada";
var nb = mb ? function (Jb) { return kb + lb * Math.min(Jb, jb - Jb); } : function (Jb) { var Kb = Math.min(hb - 1, Math.floor(Jb / ib + 1e-9)), Lb = Jb - Kb * ib; return kb + lb * Math.min(Lb, ib - Lb); };
for (var ob = 0; ob <= hb; ob++) {
var pb = ob * ib, qb = ob > 0 && ob < hb; fb.P("B" + ob, pb, 0); fb.P("E" + ob, pb, nb(pb));
fb.M("B" + ob, "E" + ob, Y(gb, qb ? gb.pilarInterno : null, qb ? { base: gb.base, fim: gb.ligInterna === "rotulada" ? "rotulada" : null } : { base: gb.base }, qb ? { papel: "Pilar interno", grupo: "pilarInterno" } : null));
fb.colX.push(pb);
}
var rb = []; for (var sb = 0; sb <= hb; sb++) rb.push(sb * ib);
if (mb) { if (rb.every(function (Jb) { return Math.abs(Jb - jb / 2) > 1e-6; })) rb.push(jb / 2); } else for (var tb = 0; tb < hb; tb++) rb.push(tb * ib + ib / 2);
rb.sort(function (Jb, Kb) { return Jb - Kb; });
var ub = function (Jb) { var Kb = Math.round(Jb / ib); return Math.abs(Jb - Kb * ib) < 1e-6 ? "E" + Kb : fb.P("K" + Math.round(Jb * 1000), Jb, nb(Jb)); };
for (var vb = 0; vb + 1 < rb.length; vb++) {
var wb = rb[vb], xb = rb[vb + 1], yb = ub(wb), zb = ub(xb), Ab = nb(xb) > nb(wb) + 1e-9;
var Bb = Ab ? yb : zb, Cb = Ab ? zb : yb, Db = Ab ? wb : xb;
var Eb = function (Jb) { return Math.abs(Jb) < 1e-6 || Math.abs(Jb - jb) < 1e-6; };
fb.M(Bb, Cb, Z(gb, null, { ini: Eb(Db) ? "rigida" : (mb ? "continua" : "rigida"), fim: mb ? "continua" : "rigida" }));
var Fb = (mb ? (wb < jb / 2 - 1e-6 ? "esquerda" : "direita") : "vao" + (Math.floor((wb + 1e-6) / ib) + 1) + (wb - Math.floor((wb + 1e-6) / ib) * ib < ib / 2 - 1e-6 ? "e" : "d"));
da(fb, gb, fb.pts[Bb], fb.pts[Cb], Fb, "T" + vb + "_", true);
var Gb = Math.atan(lb), Hb = (Ab ? -1 : 1) * Math.sin(Gb);
fb.aguas.push({ agua: Fb, x0: wb, x1: xb, normal: [Hb, Math.cos(Gb)] });
}
var Ib = {}; fb.tel = fb.tel.filter(function (Jb) { var Kb = Math.round(Jb.x * 1000) + ":" + Math.round(Jb.y * 1000); if (Ib[Kb]) { Ib[Kb].aguas = (Ib[Kb].aguas || [Ib[Kb].agua]).concat([Jb.agua]); return false; } Ib[Kb] = Jb; return true; });
fb.parede = { esq: ["B0", "E0"], dir: ["B" + hb, "E" + hb] };
fb.topoTap = function (Jb) { return [Jb, nb(Jb)]; };
fb.yR = nb;
fb.dec.push("Multivão de " + hb + " vãos de " + r(ib, 2) + " m, cobertura " + (mb ? "única em duas águas (vigas contínuas sobre os pilares internos)" : "GEMINADA (uma duas águas por vão, calhas sobre os pilares internos)") + "; pilares internos " + (gb.ligInterna === "rotulada" ? "ROTULADOS no topo (pendulares)" : "rígidos com as vigas") + ".");
}
function la(fb, gb, hb) {
var ib = hb.ld, jb = hb.niveis.length, kb = hb.bz / 2, lb = ["P", "N"], mb = { O: hb.xo, I: hb.xi };
function nb(sb, tb, ub) { return "S" + ib + sb + tb + ub; }
["O", "I"].forEach(function (sb) { lb.forEach(function (tb) { hb.P(nb(sb, tb, 0), mb[sb], 0, tb === "P" ? kb : -kb); for (var ub = 1; ub <= jb; ub++) hb.P(nb(sb, tb, ub), mb[sb], sb === "O" ? hb.niveis[ub - 1].yO : hb.niveis[ub - 1].yI, tb === "P" ? kb : -kb); }); });
["O", "I"].forEach(function (sb) { lb.forEach(function (tb) { hb.M(nb(sb, tb, 0), nb(sb, tb, jb), hb.pecaMont(sb, tb)); }); });
var ob = function () { return hb.pecaTrav("Travejamento"); }, pb = function () { return hb.pecaTrav("Diagonal da coluna"); };
lb.forEach(function (sb) { for (var tb = 0; tb < jb; tb++) { var ub = tb % 2 ? "I" : "O", vb = tb % 2 ? "O" : "I"; hb.M(nb(ub, sb, tb), nb(vb, sb, tb + 1), pb()); } });
["O", "I"].forEach(function (sb, tb) {
for (var ub = 0; ub < jb - 1; ub++) { var vb = (ub + tb) % 2 ? "N" : "P", wb = vb === "P" ? "N" : "P"; hb.M(nb(sb, vb, ub), nb(sb, wb, ub + 1), pb()); }
var xb = sb === "O" ? hb.attO : hb.attI; lb.forEach(function (yb) { hb.M(nb(sb, yb, jb - 1), xb, hb.pecaTrav("Diagonal do apoio da coluna")); });
});
for (var qb = 1; qb < jb; qb++) { hb.M(nb("O", "P", qb), nb("O", "N", qb), ob()); hb.M(nb("I", "P", qb), nb("I", "N", qb), ob()); lb.forEach(function (sb) { hb.M(nb("O", sb, qb), nb("I", sb, qb), ob()); }); }
lb.forEach(function (sb) { hb.M(nb("O", sb, jb), hb.attO, ob()); hb.M(nb("I", sb, jb), hb.attI, ob()); hb.M(nb("O", sb, jb), nb("I", sb, jb), ob()); });
var rb = 0; p(hb.esc).forEach(function (sb) { if (sb > 0 && sb < jb) { hb.M(nb("O", "P", sb), nb("I", "N", sb), hb.pecaTrav("Diafragma da coluna")); rb++; } });
lb.forEach(function (sb) { hb.M(hb.attO, nb("I", sb, jb), hb.pecaTrav("Diafragma da coluna")); });
if (hb.topoAcima) { lb.forEach(function (sb) { hb.M(nb("O", sb, jb), hb.topoAcima.nome, hb.pecaTrav("Diagonal do apoio da coluna")); }); }
return { nm: nb, n: jb, diafragmas: rb + 1,
cadeias: function (sb, tb) { return [nb(sb, tb, 0)].concat(p(hb.esc).filter(function (ub) { return ub > 0 && ub < jb; }).map(function (ub) { return nb(sb, tb, ub); })).concat([nb(sb, tb, jb)]); } };
}
function ma(fb, gb, hb) { var ib = Math.max(2, Math.round(fb / hb)), jb = fb / ib, kb = []; for (var lb = 1; lb < ib; lb++) kb.push({ yO: n(lb * jb), yI: n(lb * jb) }); kb.push({ yO: n(fb), yI: n(gb) }); return kb; }
function na(fb, gb) { var hb = fb.length, ib = Math.max(1, Math.round(gb / 3)), jb = []; for (var kb = 1; kb < ib; kb++) { var lb = Math.round(hb * kb / ib); if (lb > 0 && lb < hb && jb.indexOf(lb) < 0) jb.push(lb); } return jb; }
function oa(fb) { return fb.secaoColuna === "espacial"; }
var pa = 9;
function qa(fb) { return fb.tipoTerca === "trelicada" || (fb.tipoTerca === "auto" && l(fb.espacamento, 0) > pa + 1e-9); }
function ra(fb) {
if (fb.profColuna > 0) return fb.profColuna;
var gb = Math.max(U(fb.viga, fb.montanteColuna), U(fb.banzo, fb.montanteColuna)) + 0.02;
return n(Math.max(fb.larguraColuna, Math.ceil(2 * gb / 0.05 - 1e-9) * 0.05));
}
function sa(fb, gb) { var hb = Q(fb.banzoColuna); return hb && (hb.forma === "U" || (hb.forma === "frio" && (hb.tipoFrio === "U" || hb.tipoFrio === "Ue"))) ? (gb < 0 ? 270 : 90) : 0; }
function ta(fb, gb) {
var hb = gb.vao, ib = gb.peDireito, jb = gb.inclinacao / 100, kb = gb.larguraColuna, lb = hb / 2, mb = ib + jb * lb, nb = gb.painelColuna;
var ob = function (qb) { return ib + jb * Math.min(qb, hb - qb); };
fb.P("C", lb, mb);
[["L", 0, 1], ["R", hb, -1]].forEach(function (qb) {
var rb = qb[1], sb = qb[1] + qb[2] * kb, tb = ob(sb);
if (oa(gb)) {
var ub = qb[0] === "L" ? "esquerda" : "direita", vb = ma(ib, tb, nb), wb = na(vb, ib);
fb.P("EO" + qb[0], rb, ib); fb.P("EI" + qb[0], sb, tb);
var xb = la(fb, gb, { ld: qb[0], xo: rb, xi: sb, bz: ra(gb), niveis: vb, attO: "EO" + qb[0], attI: "EI" + qb[0], esc: wb, P: fb.P, M: fb.M,
pecaMont: function (Hb, Ib) { return Y(gb, gb.montanteColuna, { base: "rotulada", fim: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", aco: $(gb, gb.montanteColuna), coluna: qb[0], nome: "Coluna treliçada " + ub + " — montante " + (Hb === "O" ? "de fora" : "de dentro") + " " + (Ib === "P" ? "+z" : "−z") }); },
pecaTrav: function (Hb) { return aa(gb, gb.travejamento, Hb, "travejamento", { papel: "diagonal" }); } });
fb.M("EO" + qb[0], "C", Z(gb, null, { ini: "rotulada", fim: "rigida" }));
wb.forEach(function (Hb) { ["O", "I"].forEach(function (Ib) { fb.esc.push({ pt: xb.nm(Ib, "P", Hb), ptB: xb.nm(Ib, "N", Hb), coluna: true }); }); });
fb.extra.colEsp = fb.extra.colEsp || []; fb.extra.colEsp.push({ ld: qb[0], O: { a: xb.cadeias("O", "P"), b: xb.cadeias("O", "N") }, I: { a: xb.cadeias("I", "P"), b: xb.cadeias("I", "N") }, diafragmas: xb.diafragmas, niveis: vb.length });
return;
}
fb.P("BO" + qb[0], rb, 0); fb.P("EO" + qb[0], rb, ib); fb.P("BI" + qb[0], sb, 0); fb.P("EI" + qb[0], sb, tb);
fb.M("BO" + qb[0], "EO" + qb[0], Y(gb, gb.banzoColuna, { base: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", coluna: qb[0], eixoCG: true, giro: sa(gb, -qb[2]), nome: "Coluna treliçada " + (qb[0] === "L" ? "esquerda" : "direita") + " — banzo de fora" }));
fb.M("BI" + qb[0], "EI" + qb[0], Y(gb, gb.banzoColuna, { base: "rotulada", fim: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", coluna: qb[0], eixoCG: true, giro: sa(gb, qb[2]), nome: "Coluna treliçada " + (qb[0] === "L" ? "esquerda" : "direita") + " — banzo de dentro" }));
var yb = Math.max(2, Math.round(ib / nb)), zb = ib / yb;
for (var Ab = 1; Ab <= yb; Ab++) {
var Bb = Ab === yb ? ib - 0.05 : Ab * zb;
fb.P("TO" + qb[0] + Ab, rb, Bb); fb.P("TI" + qb[0] + Ab, sb, Bb);
fb.M("TO" + qb[0] + Ab, "TI" + qb[0] + Ab, aa(gb, gb.travejamento, "Travejamento", "travejamento", { papel: "diagonal" }));
var Cb = Ab === 1 ? ("BO" + qb[0]) : (Ab % 2 ? "TO" + qb[0] + (Ab - 1) : "TI" + qb[0] + (Ab - 1));
fb.M(Cb, Ab % 2 ? "TI" + qb[0] + Ab : "TO" + qb[0] + Ab, aa(gb, gb.travejamento, "Diagonal da coluna", "travejamento", { papel: "diagonal" }));
}
fb.M("EO" + qb[0], "C", Z(gb, null, { ini: "rotulada", fim: "rigida" }));
var Db = Math.max(1, Math.round(ib / 3)), Eb = [];
for (var Fb = 1; Fb < Db; Fb++) { var Gb = Math.round(yb * Fb / Db); if (Gb > 0 && Gb < yb && Eb.indexOf(Gb) < 0) Eb.push(Gb); }
fb.extra.colNiveis = fb.extra.colNiveis || { L: [], R: [] };
Eb.forEach(function (Hb) { fb.esc.push({ pt: "TO" + qb[0] + Hb, coluna: true }); fb.esc.push({ pt: "TI" + qb[0] + Hb, coluna: true }); });
fb.extra.colNiveis[qb[0]] = ["BO" + qb[0]].concat(Eb.map(function (Hb) { return "TO" + qb[0] + Hb; })).concat(["EO" + qb[0]]);
fb.extra.colNiveisI = fb.extra.colNiveisI || {};
fb.extra.colNiveisI[qb[0]] = ["BI" + qb[0]].concat(Eb.map(function (Hb) { return "TI" + qb[0] + Hb; })).concat(["TI" + qb[0] + yb]);
});
fb.colX.push(0, kb, hb - kb, hb);
fb.parede = { esq: ["BOL", "EOL"], dir: ["BOR", "EOR"] };
if (oa(gb)) fb.paredesPaineis = [].concat.apply([], fb.extra.colEsp.map(function (qb) { return [qb.O, qb.I]; }));
else fb.paredesPaineis = [fb.extra.colNiveis.L, fb.extra.colNiveis.R, fb.extra.colNiveisI.L, fb.extra.colNiveisI.R];
fb.topoTap = function (qb) { return [qb, ob(qb)]; };
fb.yR = ob;
da(fb, gb, [0, ib], [lb, mb], "esquerda", "TL", true);
da(fb, gb, [hb, ib], [lb, mb], "direita", "TR", false);
ca(fb, lb);
var pb = Math.atan(jb);
fb.aguas.push({ agua: "esquerda", x0: 0, x1: lb, normal: [-Math.sin(pb), Math.cos(pb)] }, { agua: "direita", x0: lb, x1: hb, normal: [Math.sin(pb), Math.cos(pb)] });
fb.dec.push("Travejamento da coluna: painel de " + r(gb.painelColuna, 2) + " m, diagonal a " + r(gb.anguloColuna, 0) + "° com a horizontal" + (gb.painelColunaAuto ? " (automático pela largura: faixa 35°–60°, alvo 45°" + (gb.painelColunaPedido ? "; o painel pedido de " + r(gb.painelColunaPedido, 2) + " m saía fora da faixa" : "") + ")" : " (o painel pedido, dentro da faixa 35°–60°)") + ".");
fb.dec.push("Coluna treliçada de " + r(kb, 2) + " m entre eixos dos banzos: os dois banzos rotulados na base e no topo (a coluna é engastada pelo binário dos banzos), travejamento em zigue-zague articulado; a viga passa contínua sobre o banzo de dentro.");
}
var ua = 35, va = 60, wa = 45;
function xa(fb, gb, hb, ib) { var jb = Math.abs(fb * hb + gb * ib) / (Math.sqrt(fb * fb + gb * gb) * Math.sqrt(hb * hb + ib * ib) || 1); return Math.acos(Math.min(1, jb)) * 180 / Math.PI; }
function ya(fb) { var gb = 0, hb = 0; fb.forEach(function (ib) { gb += Math.max(0, ua - ib, ib - va); hb += Math.abs(ib - wa); }); return { fora: gb, dev: fb.length ? hb / fb.length : 0, ok: gb < 1e-6, min: fb.length ? Math.min.apply(null, fb) : null, max: fb.length ? Math.max.apply(null, fb) : null }; }
function za(fb, gb) {
var hb = fb.painelColuna > 0 ? fb.painelColuna : 0, ib = hb ? Math.max(2, Math.round(gb / hb)) : 0, jb = ib ? Math.atan(gb / ib / fb.larguraColuna) * 180 / Math.PI : 0;
fb.painelColunaPedido = hb;
if (hb && jb >= ua - 1e-6 && jb <= va + 1e-6) { fb.painelColunaAuto = false; fb.anguloColuna = n(jb); return; }
var kb = Aa(gb, fb.larguraColuna); fb.painelColuna = kb.h; fb.painelColunaAuto = true; fb.anguloColuna = n(kb.ang);
}
function Aa(fb, gb) {
var hb = null;
for (var ib = 2; ib <= 80; ib++) { var jb = fb / ib, kb = Math.atan(jb / gb) * 180 / Math.PI, lb = ya([kb]), mb = lb.fora * 100 + lb.dev; if (!hb || mb < hb.sc - 1e-9) hb = { n: ib, h: n(jb), ang: kb, sc: mb, ok: lb.ok }; }
return hb;
}
function Ba(fb, gb, hb, ib) {
var jb = fb.inclinacao / 100, kb = fb.peDireito, lb = function (qb) { return kb + jb * qb; }, mb = fb.forma === "trapezoidal" ? function () { return kb - gb; } : function (qb) { return lb(qb) - gb; }, nb = [];
for (var ob = 0; ob < ib; ob++) { var pb = ob * hb; nb.push(xa(hb, mb(pb + hb) - lb(pb), 1, jb)); if (fb.padrao === "warren") nb.push(xa(hb, lb(pb + hb) - mb(pb), 1, jb)); }
return nb;
}
function Ca(fb) {
var gb = fb.vao / 2, hb = fb.alturaTrelica, ib = Math.max(2, Math.ceil(gb / fb.espTercas - 1e-9)), jb = gb / ib;
var kb = function (sb) { return ya(Ba(fb, hb, jb / sb, ib * sb)); }, lb = 0, mb = true;
if (fb.subPaineis > 0 && kb(fb.subPaineis).ok) { lb = fb.subPaineis; mb = false; }
else { var nb = null; for (var ob = 1; ob <= 8; ob++) { var pb = kb(ob), qb = pb.fora * 100 + pb.dev; if (!nb || qb < nb.sc - 1e-9) nb = { s: ob, sc: qb }; } lb = nb.s; }
var rb = kb(lb);
return { meio: gb, he: hb, nTer: ib, lt: jb, sub: lb, n: ib * lb, dx: jb / lb, subAuto: mb, pedido: fb.subPaineis > 0 ? fb.subPaineis : 0, angMin: rb.min, angMax: rb.max, angOk: rb.ok };
}
function Da(fb, gb) {
var hb = gb.vao, ib = gb.peDireito, jb = gb.inclinacao / 100, kb = gb.larguraColuna, lb = Ca(gb), mb = lb.he, nb = lb.n, ob = lb.dx, pb = lb.sub, qb = gb.padrao;
var rb = function (Kb) { return ib + jb * Math.min(Kb, hb - Kb); };
var sb = gb.forma === "trapezoidal" ? function () { return ib - mb; } : function (Kb) { return rb(Kb) - mb; };
var tb = Q(gb.banzo), ub = tb.forma === "2L" ? tb.a : Math.max(tb.b || 0, tb.bf || 0) || Math.max(tb.d || 0, tb.h || 0, tb.bw || 0, 0.05), vb = {}, wb = {};
function xb(Kb, Lb, Mb, Nb) { wb[Kb] = Nb ? [Lb, Mb, Nb] : [Lb, Mb]; return Kb; }
function yb(Kb, Lb, Mb) { vb[Kb] = 1; vb[Lb] = 1; fb.M(Kb, Lb, Mb); }
var zb = function (Kb, Lb) { return Lb === nb ? "TC" : "T" + Kb + Lb; }, Ab = function (Kb, Lb) { return Lb === nb ? "DC" : "D" + Kb + Lb; };
var Bb = [["L", 0, 1], ["R", hb, -1]], Cb = { papel: "diagonal" }, Db = { ini: "rotulada", fim: "continua" };
var Eb = [{ tema: "Cantoneira simples ligada por uma aba", motivo: "a cantoneira da alma/travejamento é ligada por uma aba (solda ou parafuso numa aba só): a esbeltez equivalente da NBR 8800, 5.3.4.4, não está no motor — ele verifica a compressão com L/r mínimo (inclui rz) e a tração; a conta complementar (72 + 0,75·L/rx ou 32 + 1,25·L/rx, a do js/acotanque.js) sai à parte" }];
var Fb = [{ tema: "Nós soldados de U simples", motivo: "as barras da alma soldadas na alma do U simples: a excentricidade entre os eixos das barras no nó e a solda dos nós NÃO são verificadas pelo motor (treliça calculada com nós articulados nos eixos)" }];
function Gb(Kb, Lb, Mb, Nb) {
var Ob = q(Nb || {}), Pb = Q(Kb);
if (Pb && Pb.forma === "L" && gb.sistemaTrelica === "cantoneira") { Ob.umaAba = true; Ob.soldaAba = true; }
else if (Pb && Pb.forma === "L") Ob.naoVerificado = q(Eb);
if (Pb && Pb.forma === "2L") Ob.chapaNo = true;
if (/^Banzo/.test(Lb) && Pb && Pb.forma === "frio") Ob.naoVerificado = p(Ob.naoVerificado).concat(q(Fb));
if (Pb && /^tubo/.test(Pb.forma)) Ob.tuboSoldado = true;
return aa(gb, Kb, Lb, Mb, Ob, /^Banzo/.test(Lb) && !(Pb && Pb.forma === "2L") ? { giro: 90 } : null);
}
function Hb(Kb) { return Kb < 0 ? 270 : 90; }
var Ib = {};
Bb.forEach(function (Kb) {
var Lb = function (Ec) { return Kb[1] + Kb[2] * ob * Ec; };
for (var Mb = 0; Mb <= nb; Mb++) { if (Mb === nb && Kb[0] === "R") continue; xb(zb(Kb[0], Mb), Lb(Mb), rb(Lb(Mb))); xb(Ab(Kb[0], Mb), Lb(Mb), sb(Lb(Mb))); }
var Nb = Kb[1] + Kb[2] * kb, Ob = Math.round(kb / ob), Pb;
var Qb = null;
var Rb = Math.abs(Ob * ob - kb), Sb = Ob >= 1 && Ob < nb, Tb = Sb && Ob * ob >= l(gb.larguraColunaMin, 0) - 1e-9;
if ((Tb && Rb < 0.35 * ob) || (Sb && Rb < U(gb.banzo, gb.banzoColuna) + 0.02)) Pb = Ab(Kb[0], Ob);
else { Pb = xb("DI" + Kb[0], Nb, sb(Nb)); xb("TI" + Kb[0] + "x", Nb, rb(Nb)); Qb = { k0: Math.floor(kb / ob + 1e-9), nT: "TI" + Kb[0] + "x", nD: "DI" + Kb[0] }; }
var Ub = wb[Pb][0];
var Vb = sb(Kb[1]), Wb = Math.max(2, Math.round(Vb / gb.painelColuna)), Xb = Vb / Wb, Yb = "D" + Kb[0] + "0", Zb = Kb[0] === "L" ? "esquerda" : "direita";
if (oa(gb)) {
var _b = ma(Vb, wb[Pb][1], gb.painelColuna), $b = na(_b, Vb);
var ac = la(fb, gb, { ld: Kb[0], xo: Kb[1], xi: Ub, bz: ra(gb), niveis: _b, attO: Yb, attI: Pb, topoAcima: { nome: zb(Kb[0], 0) }, esc: $b, P: xb, M: yb,
pecaMont: function (Ec, Fc) { return Y(gb, gb.montanteColuna, { base: "rotulada", fim: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", aco: $(gb, gb.montanteColuna), coluna: Kb[0], nome: "Coluna treliçada " + Zb + " — montante " + (Ec === "O" ? "de fora" : "de dentro") + " " + (Fc === "P" ? "+z" : "−z") }); },
pecaTrav: function (Ec) {
var Fc = Gb(gb.travejamento, Ec, "travejamento", { papel: "diagonal" }); delete Fc.calc.soldaAba;
Fc.calc.naoVerificado = p(Fc.calc.naoVerificado).concat([{ tema: "Nós da coluna espacial", motivo: "o travejamento soldado nos montantes da coluna de 4 montantes (nó tubo/cantoneira): a solda e a excentricidade do nó NÃO são verificadas pelo motor (barras articuladas nos eixos)" }]);
return Fc; } });
yb(Yb, zb(Kb[0], 0), Gb(gb.montante, "Montante", "montante", Cb));
$b.forEach(function (Ec) { ["O", "I"].forEach(function (Fc) { fb.esc.push({ pt: ac.nm(Fc, "P", Ec), ptB: ac.nm(Fc, "N", Ec), coluna: true }); }); });
Ib[Kb[0]] = { o: { a: ac.cadeias("O", "P"), b: ac.cadeias("O", "N") }, i: { a: ac.cadeias("I", "P"), b: ac.cadeias("I", "N") }, xi: Ub, diafragmas: ac.diafragmas, niveis: _b.length };
} else {
xb("BO" + Kb[0], Kb[1], 0); xb("BI" + Kb[0], Ub, 0);
yb("BO" + Kb[0], zb(Kb[0], 0), Y(gb, gb.banzoColuna, { base: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", coluna: Kb[0], aco: $(gb, gb.banzoColuna), eixoCG: true, giro: Hb(-Kb[2]), nome: "Coluna treliçada " + Zb + " — banzo de fora" }));
yb("BI" + Kb[0], Pb, Y(gb, gb.banzoColuna, { base: "rotulada", fim: "rotulada" }, { papel: "Banzo da coluna", grupo: "banzoColuna", coluna: Kb[0], aco: $(gb, gb.banzoColuna), eixoCG: true, giro: Hb(Kb[2]), nome: "Coluna treliçada " + Zb + " — banzo de dentro" }));
var bc = wb[Pb][0];
for (var cc = 1; cc < Wb; cc++) {
var dc = cc * Xb;
xb("TO" + Kb[0] + cc, Kb[1], dc); xb("TI" + Kb[0] + cc, Ub, dc);
yb("TO" + Kb[0] + cc, "TI" + Kb[0] + cc, Gb(gb.travejamento, "Travejamento", "travejamento", { papel: "diagonal" }));
if (cc === 1) { yb("BO" + Kb[0], "TI" + Kb[0] + "1", Gb(gb.travejamento, "Diagonal da coluna", "travejamento", { papel: "diagonal" })); yb("BI" + Kb[0], "TO" + Kb[0] + "1", Gb(gb.travejamento, "Diagonal da coluna", "travejamento", { papel: "diagonal" })); }
else yb(cc % 2 ? "TO" + Kb[0] + (cc - 1) : "TI" + Kb[0] + (cc - 1), cc % 2 ? "TI" + Kb[0] + cc : "TO" + Kb[0] + cc, Gb(gb.travejamento, "Diagonal da coluna", "travejamento", { papel: "diagonal" }));
}
yb("TI" + Kb[0] + (Wb - 1), Yb, Gb(gb.travejamento, "Diagonal da coluna", "travejamento", { papel: "diagonal" }));
var ec = Math.max(1, Math.round(Vb / 3)), fc = [];
for (var gc = 1; gc < ec; gc++) { var hc = Math.round(Wb * gc / ec); if (hc > 0 && hc < Wb && fc.indexOf(hc) < 0) fc.push(hc); }
fc.forEach(function (Ec) { fb.esc.push({ pt: "TO" + Kb[0] + Ec, coluna: true }); fb.esc.push({ pt: "TI" + Kb[0] + Ec, coluna: true }); });
Ib[Kb[0]] = { o: ["BO" + Kb[0]].concat(fc.map(function (Ec) { return "TO" + Kb[0] + Ec; })).concat([Yb]), i: ["BI" + Kb[0]].concat(fc.map(function (Ec) { return "TI" + Kb[0] + Ec; })).concat([Pb]), xi: Ub };
}
yb(zb(Kb[0], 0), zb(Kb[0], nb), Gb(gb.banzo, "Banzo superior", "banzoSup", Db));
if (gb.forma === "paralelos") yb(Ab(Kb[0], 0), Ab(Kb[0], nb), Gb(gb.banzo, "Banzo inferior", "banzoInf", Db));
var ic = [];
for (var jc = 0; jc <= nb; jc++) { if (jc === nb && Kb[0] === "R") { ic.push({ nT: "TC", nD: "DC", fim: true }); continue; } ic.push({ nT: zb(Kb[0], jc), nD: Ab(Kb[0], jc), m: qb !== "warren" || jc % pb === 0 }); if (Qb && jc === Qb.k0) ic.push({ nT: Qb.nT, nD: Qb.nD, m: true, ins: true }); }
for (var kc = 1; kc < ic.length; kc++) if (!ic[kc].fim && ic[kc].m) yb(ic[kc].nD, ic[kc].nT, Gb(gb.montante, "Montante", "montante", Cb));
for (var lc = 0; lc + 1 < ic.length; lc++) {
var mc = qb === "warren" ? (lc === 0 || ic[lc].ins || lc % 2 === 0) : true;
var nc = lc === 0 && ic[1] && ic[1].ins;
if (nc) fb.extra.anguloJoelho = n(xa(wb[ic[1].nD][0] - wb[ic[0].nT][0], wb[ic[1].nD][1] - wb[ic[0].nT][1], Kb[2], jb));
yb(mc ? ic[lc].nT : ic[lc].nD, mc ? ic[lc + 1].nD : ic[lc + 1].nT, Gb(gb.diagonal, nc ? "Diagonal do joelho" : "Diagonal", "diagonal", Cb));
}
var oc = Math.atan(jb);
for (var pc = 0; pc <= nb; pc += pb) {
if (pc === nb && Kb[0] === "R") continue;
var qc = zb(Kb[0], pc), rc = wb[qc], sc = pc === nb ? 0 : -Kb[2] * Math.sin(oc), tc = pc === nb ? 1 : Math.cos(oc);
vb[qc] = 1;
if (gb.maoFrancesa && pc > 0) (fb.extra.maos = fb.extra.maos || []).push({ pt: Ab(Kb[0], pc), x: n(rc[0]), y: n(rc[1] + ub / 2 / Math.cos(oc)) });
fb.tel.push({ pt: qc, x: n(rc[0]), y: n(rc[1] + ub / 2 / Math.cos(oc)), giro: ba(sc, tc), agua: Kb[0] === "L" ? "esquerda" : "direita", normal: [n(sc), n(tc)], aguas: pc === nb ? ["esquerda", "direita"] : null });
}
var uc = Math.max(1, Math.round(3.0 / lb.lt)) * pb, vc = {};
var wc = gb.fechamento === "fechado" && l(gb.espTapamento, 0) > 0, xc = wc ? Math.max(0, Math.ceil(gb.vao / gb.espTapamento - 1e-9) - 1) : 0;
for (var yc = 1; yc <= xc; yc++) { var zc = gb.vao * yc / (xc + 1), Ac = Math.min(zc, hb - zc), Bc = Math.max(1, Math.round(Ac / lb.lt)), Cc = Math.min(nb, Bc * pb); if ((zc <= hb / 2) === (Kb[0] === "L") || Cc >= nb) vc[Cc] = 1; }
if (!(wc && gb.maoFrancesa && xc > 0)) for (var Dc = uc; Dc <= nb; Dc += uc) vc[Dc] = 1;
Object.keys(vc).map(Number).sort(function (Ec, Fc) { return Ec - Fc; }).forEach(function (Ec) { if (Ec === nb) return; if (vb[Ab(Kb[0], Ec)] && vb[zb(Kb[0], Ec)]) fb.esc.push({ pt: Ab(Kb[0], Ec), topo: zb(Kb[0], Ec) }); });
if (Kb[0] === "L") fb.esc.push({ pt: "DC", topo: "TC" });
});
if (gb.forma === "trapezoidal") yb("DL0", "DR0", Gb(gb.banzo, "Banzo inferior", "banzoInf", { ini: "rotulada", fim: "rotulada" }));
Object.keys(wb).forEach(function (Kb) { if (vb[Kb]) fb.P(Kb, wb[Kb][0], wb[Kb][1], wb[Kb][2]); });
fb.colX.push(0, Ib.L.xi, Ib.R.xi, hb);
fb.parede = { esq: ["BOL", "TL0"], dir: ["BOR", "TR0"] };
fb.paredesPaineis = [Ib.L.o, Ib.R.o, Ib.L.i, Ib.R.i];
fb.topoTap = function (Kb) { return [Kb, rb(Kb)]; };
fb.snapTap = function (Kb) { var Lb = Math.min(Kb, hb - Kb), Mb = Math.max(1, Math.round(Lb / lb.lt)), Nb = Math.min(lb.meio, Mb * lb.lt); return n(Kb <= hb / 2 ? Nb : hb - Nb); };
fb.yR = rb;
var Jb = Math.atan(jb);
fb.aguas.push({ agua: "esquerda", x0: 0, x1: hb / 2, normal: [-Math.sin(Jb), Math.cos(Jb)] }, { agua: "direita", x0: hb / 2, x1: hb, normal: [Math.sin(Jb), Math.cos(Jb)] });
fb.extra.trelica = { paineis: 2 * nb, painel: n(ob), altura: mb, padrao: B[qb], dch: ub, forma: gb.forma, subPaineis: pb, painelTercas: n(lb.lt) };
fb.extra.colunaLeve = { largura: kb, painel: gb.painelColuna };
fb.extra.trelica.angMin = n(lb.angMin); fb.extra.trelica.angMax = n(lb.angMax);
if (fb.extra.anguloJoelho) fb.dec.push("Diagonal do joelho (do banzo de cima no banzo de fora ao nó do banzo de dentro, " + r(kb, 2) + " m): " + r(fb.extra.anguloJoelho, 0) + "° com o banzo" + (fb.extra.anguloJoelho > va ? " — ACIMA de 60°: só entra na faixa com a coluna mais larga (b ≥ h·cotg 60° ≈ " + r(mb / Math.tan(va * Math.PI / 180), 2) + " m) ou a tesoura mais baixa; fica como pendência de projeto" : "") + ".");
fb.dec.push("Painel da alma da tesoura: " + pb + " por painel de terça (" + r(ob, 2) + " m), diagonais entre " + r(lb.angMin, 0) + "° e " + r(lb.angMax, 0) + "° com o banzo" + (lb.subAuto ? " — automático pela altura e pelo espaçamento das terças (faixa 35°–60°, alvo 45°" + (lb.pedido ? "; os " + lb.pedido + " subpainéis pedidos saíam fora da faixa" : "") + ")" : " (o pedido, dentro da faixa)") + ".");
fb.dec.push("Tesoura leve " + (gb.forma === "trapezoidal" ? "trapezoidal (banzo de baixo reto)" : "de banzos paralelos") + " em duas águas, altura " + r(mb, 2) + " m" + (gb.alturaAuto ? " (vão/15: o limite baixo da faixa usual L/10 a L/15; premissa editável)" : " (escolha do engenheiro)") + ", " + B[qb] + " com painel de alma de " + r(ob, 2) + " m (" + pb + " por painel de terça de " + r(lb.lt, 2) + " m): banzos contínuos, alma articulada; a tesoura apoia nos DOIS banzos da coluna (banzo de cima no banzo de fora, banzo de baixo nos dois).");
fb.dec.push("Travejamento da coluna: painel de " + r(gb.painelColuna, 2) + " m, diagonal a " + r(gb.anguloColuna, 0) + "° com a horizontal" + (gb.painelColunaAuto ? " (automático pela largura: faixa 35°–60°, alvo 45°" + (gb.painelColunaPedido ? "; o painel pedido de " + r(gb.painelColunaPedido, 2) + " m saía fora da faixa" : "") + ")" : " (o painel pedido, dentro da faixa 35°–60°)") + ".");
fb.dec.push("Coluna treliçada de " + r(kb, 2) + " m entre eixos dos banzos (" + gb.banzoColuna + "), travejamento em zigue-zague " + gb.travejamento + " a cada ~" + r(gb.painelColuna, 2) + " m: os dois banzos ROTULADOS na base (um chumbador por banzo) — o engaste do pórtico vem do binário dos banzos, sem momento na placa de base.");
fb.dec.push("U dos banzos (coluna e tesoura) com a ALMA perpendicular ao plano do pórtico e as abas voltadas para a alma da treliça (a cantoneira entra entre as abas, soldada nelas — o detalhe usual da serralharia): o eixo forte do U trava a flambagem fora do plano (entre escoras/terças) e o fraco fica no plano, entre nós da alma.");
fb.dec.push("Pórtico triangular puro (altura zero no apoio) não é oferecido nesta tipologia: sem altura no apoio a coluna treliçada não recebe o binário dos banzos e o pórtico perde a rigidez lateral; a alternativa é a forma trapezoidal (banzo de baixo reto).");
}
function Ea(fb, gb) {
var hb = X(gb, fb);
if (fb === "alma-cheia-1") fa(hb, gb);
else if (fb === "alma-cheia-2" || fb === "misula" || fb === "atirantado" || fb === "ponte" || fb === "mezanino") ea(hb, gb, fb);
else if (fb === "trelica-paralelos" || fb === "trelica-trapezoidal" || fb === "tesoura") ga(hb, gb, fb);
else if (fb === "shed") ja(hb, gb);
else if (fb === "multivao") ka(hb, gb);
else if (fb === "coluna-trelicada") ta(hb, gb);
else if (fb === "tesoura-leve") Da(hb, gb);
if (fb === "coluna-trelicada" || fb === "tesoura-leve") hb.dec.push("Largura da coluna treliçada " + r(gb.larguraColuna, 2) + " m (mínimo H/15 = " + r(gb.larguraColunaMin, 2) + " m, arredondado a 50 mm — premissa de proporção da F2, editável para cima)" + (gb.larguraColunaPedida && gb.larguraColunaPedida < gb.larguraColuna - 1e-9 ? ": a largura pedida de " + r(gb.larguraColunaPedida, 2) + " m ficava abaixo de H/15 e subiu" : !gb.larguraColunaPedida ? " — automática" : "") + ".");
if ((fb === "coluna-trelicada" || fb === "tesoura-leve") && oa(gb)) hb.dec.push("Seção do pilar ESPACIAL: 4 montantes " + gb.montanteColuna + " nos cantos de " + r(gb.larguraColuna, 2) + " × " + r(ra(gb), 2) + " m (no plano × fora dele), travejamento " + gb.travejamento + " em zigue-zague nas 4 faces com os nós na mesma cota, horizontais em todo nível e diafragma a cada ~3 m e no topo; os 4 montantes rotulados na base (uma placa por coluna, um chumbador por montante) e o pórtico ligado no meio das arestas do topo (V nas faces laterais e diafragma). Prática de fabricação (docs/alumetal/PADROES-METALICA-BR.md, 1.2): sem fonte normativa escrita.");
return hb;
}
function Fa(fb, gb) {
var hb = S(fb, gb); if (hb) return { ok: false, motivo: hb };
var ib = J(fb, gb), jb = x[fb], kb = Ea(fb, ib), lb = ib.espacamento, mb = ib.nPorticos;
var nb = {}, ob = [], pb = {}, qb = [], rb = kb.dec.slice(), sb = jb.rotulo;
function tb(wc, xc, yc) { return [n(ib.x0 + wc), n(ib.cota + xc), n(ib.z0 + yc)]; }
function ub(wc, xc, yc, zc) { nb[wc] = tb(xc, yc, zc); return wc; }
function vb(wc) { wc.id = "b" + (ob.length + 1); wc.calc = wc.calc ? q(wc.calc) : {}; wc.calc.tipologia = sb; wc.calc.grupoTip = wc.grupo; wc.calc.barraId = wc.id; if (wc.coluna) wc.calc.coluna = wc.coluna; wc.calc.ligGeral = ib.ligacao === "parafusada" || ib.ligacao === "soldada" ? ib.ligacao : "padrao"; if (ib.fckFundacao > 0) wc.calc.fckFundacao = +ib.fckFundacao; if (fb !== "mezanino") wc.calc.umPavimento = true; ob.push(wc); pb[wc.grupo] = (pb[wc.grupo] || 0) + 1; return wc; }
var wb = []; for (var xb = 0; xb < mb; xb++) wb.push(ib.posicoes ? n(ib.posicoes[xb]) : n(xb * lb));
function yb(wc) { return n(wb[Math.min(mb - 1, wc + 1)] - wb[Math.max(0, wc)]); }
wb.forEach(function (wc, xc) {
Object.keys(kb.pts).forEach(function (yc) { ub(xc + ":" + yc, kb.pts[yc][0], kb.pts[yc][1], wc + (kb.pts[yc][2] || 0)); });
kb.mem.forEach(function (yc) {
var zc = q(yc); zc.a = xc + ":" + yc.a; zc.b = xc + ":" + yc.b; zc.portico = xc + 1; if (yc.coluna) zc.coluna = xc + ":" + yc.coluna;
zc.nome = (yc.nome || yc.papel) + " — pórtico " + (xc + 1);
var Ac = k(), Bc = kb.pts[yc.a], Cc = kb.pts[yc.b];
if (Ac && Bc && Cc) { var Dc = Ac.chaveQuadro(yc.grupo, xc, (Bc[0] + Cc[0]) / 2, { vao: ib.vao, colX: kb.colX, porFila: fb === "multivao" || fb === "shed" }); if (Dc) zc.elem = Dc; }
vb(zc);
});
});
var zb = {}, Ab = qa(ib), Bb = 0, Cb = [];
function Db(wc, xc, yc, zc, Ac, Bc, Cc) {
var Dc = Ac - zc, Ec = ib.alturaTercaTrel > 0 ? ib.alturaTercaTrel : Math.max(0.25, Math.round(Dc / 20 / 0.05) * 0.05), Fc = Math.max(2, Math.round(Dc / (2 * Ec)));
var Gc = yc.normal ? yc.normal[0] : 0, Hc = yc.normal ? yc.normal[1] : 1, Ic = "tt" + wc + ":" + xc + ":", Jc = ib.tercaTrelBanzoInf || ib.tercaTrelBanzo;
Cb.push(Ec);
var Kc = vb({ a: Bc, b: Cc, ferr: "terca", cat: ib.tercaTrelBanzo, just: "base", giro: yc.giro, papel: "Terça treliçada — banzo de cima", grupo: "terca", aco: $(ib, ib.tercaTrelBanzo), nome: "Terça treliçada " + (xc + 1) + " — vão " + (wc + 1) + " — banzo de cima", calc: { tercaTrelicada: true } });
var Lc = [Bc], Mc = [];
for (var Nc = 1; Nc < Fc; Nc++) Lc.push(ub(Ic + "s" + Nc, yc.x, yc.y, zc + Dc * Nc / Fc));
Lc.push(Cc);
for (var Oc = 0; Oc < Fc; Oc++) Mc.push(ub(Ic + "i" + Oc, yc.x - Gc * Ec, yc.y - Hc * Ec, zc + Dc * (Oc + 0.5) / Fc));
vb({ a: Mc[0], b: Mc[Fc - 1], ferr: "viga", cat: Jc, just: "centro", giro: yc.giro, papel: "Terça treliçada — banzo de baixo", grupo: "tercaTrelica", aco: $(ib, Jc), nome: "Terça treliçada " + (xc + 1) + " — vão " + (wc + 1) + " — banzo de baixo", calc: { ini: "rotulada", fim: "rotulada", tercaTrelicada: true } });
for (var Pc = 0; Pc < Fc; Pc++) [[Lc[Pc], Mc[Pc]], [Mc[Pc], Lc[Pc + 1]]].forEach(function (Qc) {
vb({ a: Qc[0], b: Qc[1], ferr: "diagonal", cat: ib.tercaTrelAlma, just: "centro", papel: "Terça treliçada — alma", grupo: "tercaTrelica", aco: $(ib, ib.tercaTrelAlma), nome: "Terça treliçada " + (xc + 1) + " — vão " + (wc + 1) + " — alma", calc: { papel: "viga", compressao: true, ini: "rigida", fim: "rigida", tercaTrelicada: true } });
});
Bb++;
(Eb[wc] = Eb[wc] || {})[xc] = Mc;
return Kc;
}
var Eb = {};
wb.forEach(function (wc, xc) {
if (xc + 1 >= mb) return;
kb.tel.forEach(function (yc, zc) {
var Ac = ub("t" + xc + ":" + zc, yc.x, yc.y, wc), Bc = ub("t" + (xc + 1) + ":" + zc + "'", yc.x, yc.y, wb[xc + 1]);
var Cc = ib.terca, Dc = Math.min(ib.peDireito, 0.15 * ib.vao), Ec = !!ib.tercaBorda && (yc.x < Dc - 1e-6 || yc.x > ib.vao - Dc + 1e-6 || wb[xc] < Dc - 1e-6 || wb[xc + 1] > wb[mb - 1] - Dc + 1e-6);
if (Ec) Cc = ib.tercaBorda;
var Fc = !!ib.tercaCumeeira && yc.aguas && yc.aguas.length === 2;
if (Fc) Cc = ib.tercaCumeeira;
if (Ab) { var Gc = Db(xc, zc, yc, wc, wb[xc + 1], Ac, Bc); (yc.aguas || [yc.agua]).forEach(function (Ic) { (zb[Ic] = zb[Ic] || []).push(Gc.id); }); return; }
var Hc = vb({ a: Ac, b: Bc, ferr: "terca", cat: Cc, just: "base", giro: yc.giro, papel: Fc ? "Terça da cumeeira" : Ec ? "Terça de borda" : "Terça", grupo: "terca", aco: $(ib, Cc), nome: (Fc ? "Terça da cumeeira " : Ec ? "Terça de borda " : "Terça ") + (zc + 1) + " — vão " + (xc + 1), calc: {} });
(yc.aguas || [yc.agua]).forEach(function (Ic) { (zb[Ic] = zb[Ic] || []).push(Hc.id); });
});
});
var Fb = 0;
if (Ab) wb.forEach(function (wc, xc) {
if (xc + 1 >= mb || !Eb[xc]) return;
var yc = Math.max(1, ib.correntes || 1);
kb.aguas.forEach(function (zc) {
var Ac = []; kb.tel.forEach(function (Gc, Hc) { if ((Gc.aguas || [Gc.agua]).indexOf(zc.agua) >= 0 && Eb[xc][Hc]) Ac.push({ x: Gc.x, j: Hc }); });
Ac.sort(function (Gc, Hc) { return Gc.x - Hc.x; });
for (var Bc = 1; Bc <= yc; Bc++) for (var Cc = 0; Cc + 1 < Ac.length; Cc++) {
var Dc = Eb[xc][Ac[Cc].j], Ec = Eb[xc][Ac[Cc + 1].j], Fc = Math.max(0, Math.min(Dc.length - 1, Math.round(Dc.length * Bc / (yc + 1) - 0.5)));
if (!Ec[Fc]) continue;
vb({ a: Dc[Fc], b: Ec[Fc], ferr: "viga", cat: ib.tercaTrelTravamento, just: "centro", papel: "Travamento da terça treliçada", grupo: "tercaTrelica", aco: $(ib, ib.tercaTrelTravamento), nome: "Travamento do banzo de baixo das terças — vão " + (xc + 1), calc: { ini: "rotulada", fim: "rotulada" } });
Fb++;
}
});
});
var Gb = Q(Ab ? ib.tercaTrelBanzo : ib.terca), Hb = Gb ? (Gb.bw || Gb.d || Gb.h || 0.15) : 0.15, Ib = 0, Jb = 0, Kb = [];
if (Bb) rb.push("Terças TRELIÇADAS (" + (ib.tipoTerca === "trelicada" ? "escolha do engenheiro" : "automáticas: " + r(lb, 2) + " m entre pórticos, acima de 9 m — Manual Gerdau de galpões") + "): " + Bb + " terças, banzos " + ib.tercaTrelBanzo + (ib.tercaTrelBanzoInf && ib.tercaTrelBanzoInf !== ib.tercaTrelBanzo ? " / " + ib.tercaTrelBanzoInf : "") + ", alma em zigue-zague " + ib.tercaTrelAlma + " a ~45°, altura " + r(Math.min.apply(null, Cb), 2) + (Math.max.apply(null, Cb) > Math.min.apply(null, Cb) + 1e-9 ? " a " + r(Math.max.apply(null, Cb), 2) : "") + " m (vão/20 — prática L/20 a L/25, sem fonte normativa; editável); apoiadas pelo banzo de cima nos pórticos; alma soldada (rígida) nos banzos e o banzo de baixo travado por " + Fb + " barras " + ib.tercaTrelTravamento + " de terça a terça nas linhas de corrente.");
if (ib.correntes > 0) wb.forEach(function (wc, xc) {
if (xc + 1 >= mb) return;
kb.aguas.forEach(function (yc) {
var zc = kb.tel.filter(function (Pc) { return (Pc.aguas || [Pc.agua]).indexOf(yc.agua) >= 0; }).sort(function (Pc, Qc) { return Pc.x - Qc.x; });
var Ac = yc.normal[0], Bc = yc.normal[1];
for (var Cc = 0; Cc + 1 < zc.length; Cc++) for (var Dc = 1; Dc <= ib.correntes; Dc++) {
var Ec = wc + yb(xc) * Dc / (ib.correntes + 1), Fc = zc[Cc], Gc = zc[Cc + 1];
var Hc = ub("cr" + xc + ":" + yc.agua + ":" + Cc + ":" + Dc, Fc.x + Ac * Hb / 2, Fc.y + Bc * Hb / 2, Ec), Ic = ub("cr" + xc + ":" + yc.agua + ":" + Cc + ":" + Dc + "'", Gc.x + Ac * Hb / 2, Gc.y + Bc * Hb / 2, Ec);
vb({ a: Hc, b: Ic, ferr: "diagonal", cat: ib.barraCorrente, just: "centro", papel: "Corrente de terça", grupo: "corrente", aco: $(ib, ib.barraCorrente), nome: "Corrente — vão " + (xc + 1), calc: {} });
Ib++;
}
if (zc.length >= 2) {
var Jc = 0; zc.forEach(function (Pc, Qc) { if (Pc.y > zc[Jc].y + 1e-9) Jc = Qc; });
if (Jc === 0 || Jc === zc.length - 1) {
var Kc = kb.tel.indexOf(zc[Jc]), Lc = Jc === 0 ? 0 : zc.length - 2;
for (var Mc = 1; Mc <= ib.correntes; Mc++) {
var Nc = "cr" + xc + ":" + yc.agua + ":" + Lc + ":" + Mc + (Jc === 0 ? "'" : ""), Oc = [];
if (2 * Mc <= ib.correntes + 1) Oc.push("t" + xc + ":" + Kc);
if (2 * Mc >= ib.correntes + 1) Oc.push("t" + (xc + 1) + ":" + Kc + "'");
Oc.forEach(function (Pc) {
if (!nb[Nc] || !nb[Pc]) return;
var Qc = nb[Nc], Rc = nb[Pc], Sc = [zc[Jc].x - zc[Lc === 0 && Jc === 0 ? 1 : zc.length - 2].x, zc[Jc].y - zc[Lc === 0 && Jc === 0 ? 1 : zc.length - 2].y, 0], Tc = [Rc[0] - Qc[0], Rc[1] - Qc[1], Rc[2] - Qc[2]];
var Uc = Math.sqrt(Sc[0] * Sc[0] + Sc[1] * Sc[1]) || 1, Vc = Math.sqrt(Tc[0] * Tc[0] + Tc[1] * Tc[1] + Tc[2] * Tc[2]) || 1, Wc = Math.abs((Sc[0] * Tc[0] + Sc[1] * Tc[1]) / (Uc * Vc));
var Xc = G(ib.barraCorrente, Oc.length, Wc);
vb({ a: Nc, b: Pc, ferr: "diagonal", cat: Xc, just: "centro", papel: "Corrente de terça", grupo: "corrente", aco: $(ib, Xc), nome: "Corrente diagonal (ancoragem) — vão " + (xc + 1), calc: {} });
if (Xc !== ib.barraCorrente && Kb.indexOf(Xc) < 0) Kb.push(Xc);
Jb++;
});
}
}
}
});
});
if (Ib) rb.push("Correntes de terça: " + ib.correntes + " linha(s) por vão de barra redonda " + ib.barraCorrente + " (só tração), encadeadas do beiral à cumeeira em cada água e ANCORADAS por corrente diagonal até a terça da cumeeira no pórtico (" + Jb + " diagonais) — travam as terças no eixo fraco" + (Kb.length ? " — diagonal de ancoragem " + Kb.join(", ") + " (A ≥ A da corrente/(n·cos β): leva a força da linha / cos β)" : "") + (ib.correntesAuto ? "; " + ib.correntes + " linha(s) pela regra do cálculo: o trecho do eixo fraco entre correntes ancoradas até " + String(D).replace(".", ",") + " m (vão " + String(lb).replace(".", ",") + " m / " + (ib.correntes + 1) + ")" : " (escolha do engenheiro)") + ".");
wb.forEach(function (wc, xc) { if (xc + 1 >= mb) return; kb.esc.forEach(function (yc, zc) { var Ac = yc.coluna && ib.escoraColuna ? ib.escoraColuna : ib.escora;
if (yc.coluna && ib.escoraColunaBorda && (xc === 0 || xc + 2 === mb)) Ac = ib.escoraColunaBorda; vb({ a: xc + ":" + yc.pt, b: (xc + 1) + ":" + (yc.ptB || yc.pt), ferr: "viga", cat: Ac, just: "centro", papel: yc.coluna ? "Escora da coluna" : "Escora do banzo inferior", grupo: "escora", aco: $(ib, Ac), nome: "Escora " + (zc + 1) + " — vão " + (xc + 1), calc: { papel: "terca", ini: "rotulada", fim: "rotulada", escora: true } }); }); });
var Lb = 0, Mb = Q(ib.maoFrancesa), Nb = ib.ligMaoFrancesa === "soldada" ? "soldada" : "parafusada";
var Ob = { compressao: true, ligacao: Nb, umaAba: !!(Mb && Mb.forma === "L"), naoVerificado: false ? [{ tema: "Cantoneira simples ligada por uma aba", motivo: "mão-francesa em cantoneira simples ligada por uma aba (" + Nb + "): o motor verifica a compressão com L/r mínimo (rz); a esbeltez equivalente da NBR 8800, 5.3.4.4, sai na conta da mão-francesa (js/acoligcalc.js, maoFrancesa)" }] : [] };
if (kb.extra.maos && ib.maoFrancesa) wb.forEach(function (wc, xc) {
kb.extra.maos.forEach(function (yc, zc) {
var Ac = kb.pts[yc.pt]; if (!Ac) return; var Bc = Math.max(0.4, Math.min(Math.min(xc > 0 ? yb(xc - 1) : 1e9, xc + 1 < mb ? yb(xc) : 1e9) / 3 - 0.3, yc.y - Ac[1]));
[-1, 1].forEach(function (Cc) {
var Dc = wc + Cc * Bc; if (Dc < -1e-9 || Dc > wb[mb - 1] + 1e-9) return;
var Ec = ub("mf" + xc + ":" + zc + ":" + Cc, yc.x, yc.y, Dc);
vb({ a: xc + ":" + yc.pt, b: Ec, ferr: "diagonal", cat: ib.maoFrancesa, just: "centro", papel: "Mão-francesa", grupo: "maoFrancesa", aco: $(ib, ib.maoFrancesa), nome: "Mão-francesa — pórtico " + (xc + 1), calc: Ob });
Lb++;
});
});
});
if (Lb) rb.push("Mãos-francesas: " + Lb + " barras " + ib.maoFrancesa + " (ligação " + Nb + ") do banzo de baixo de cada tesoura às terças, em par (compressão e tração): travam o banzo de baixo fora do plano em cada terça — sem elas, com a sucção do vento o banzo de baixo comprimido flamba entre as escoras (a análise de 2ª ordem não fecha).");
var Pb = { esq: [], dir: [] };
if (kb.extra.consoles) wb.forEach(function (wc, xc) {
if (xc + 1 >= mb) return;
["esq", "dir"].forEach(function (yc) {
var zc = [{ tema: "Ponte rolante — fadiga", motivo: "a viga de rolamento, os consoles e as ligações deles NÃO foram verificados à FADIGA (NBR 8800, Anexo K) — obrigatória no projeto de ponte rolante" },
{ tema: "Ponte rolante — viga de rolamento", motivo: "as flechas vertical e horizontal da viga de rolamento (NBR 8800, Tabela C.1) e a torção pela força transversal no topo do trilho NÃO foram verificadas pelo motor" },
{ tema: "Ponte rolante — deslocamento dos pilares", motivo: "o deslocamento horizontal dos pilares foi conferido com o limite de galpão comum (H/300); o limite próprio de galpão com ponte rolante da NBR 8800 (Tabela C.1) não está no motor — não verificado" }];
var Ac = vb({ a: xc + ":" + kb.extra.consoles[yc], b: (xc + 1) + ":" + kb.extra.consoles[yc], ferr: "viga", cat: ib.vigaRolamento, just: "base", papel: "Viga de rolamento", grupo: "rolamento", aco: ib.aco, nome: "Viga de rolamento " + (yc === "esq" ? "esquerda" : "direita") + " — vão " + (xc + 1),
calc: { ini: "rotulada", fim: "rotulada", naoVerificado: zc } });
Pb[yc].push(Ac.id);
});
});
var Qb = [];
if (kb.extra.mez) {
var Rb = kb.extra.mez.largura, Sb = kb.extra.mez.cota, Tb = Math.max(1, Math.ceil(Rb / ib.espSec - 1e-9));
wb.forEach(function (wc, xc) {
if (xc + 1 >= mb) return;
for (var yc = 0; yc <= Tb; yc++) {
var zc = Rb * yc / Tb, Ac = ub("ms" + xc + ":" + yc, zc, Sb, wc), Bc = ub("ms" + (xc + 1) + ":" + yc + "'", zc, Sb, wb[xc + 1]);
Qb.push(vb({ a: Ac, b: Bc, ferr: "viga", cat: ib.secMez, just: "topo", papel: "Viga secundária do mezanino", grupo: "secMez", aco: ib.aco, nome: "Secundária do mezanino " + (yc + 1) + " — vão " + (xc + 1), calc: { ini: "rotulada", fim: "rotulada" } }).id);
}
});
}
var Ub = ib.contraventamento === "X-barra" ? ib.barraCv : ib.contraventamento === "X-cantoneira" ? ib.cantoneiraCv : null;
var Vb = mb > 2 ? [0, mb - 2] : [0], Wb = 0;
function Xb(wc, xc, yc) { vb({ a: wc, b: xc, ferr: "diagonal", cat: Ub, just: "centro", papel: yc, grupo: "contravento", aco: $(ib, Ub), nome: yc, calc: ib.contraventamento === "X-cantoneira" ? { tracao: true } : {} }); Wb++; }
if (Ub) Vb.forEach(function (wc) {
if (kb.paredesPaineis) kb.paredesPaineis.forEach(function (yc) { var zc = Array.isArray(yc) ? yc : yc.a, Ac = Array.isArray(yc) ? yc : yc.b;
for (var Bc = 0; Bc + 1 < zc.length; Bc++) { Xb(wc + ":" + zc[Bc], (wc + 1) + ":" + Ac[Bc + 1], "Contravento da coluna"); Xb((wc + 1) + ":" + Ac[Bc], wc + ":" + zc[Bc + 1], "Contravento da coluna"); } });
else ["esq", "dir"].forEach(function (yc) { var zc = kb.parede[yc]; if (!zc) return; Xb(wc + ":" + zc[0], (wc + 1) + ":" + zc[1], "Contravento da parede"); Xb((wc + 1) + ":" + zc[0], wc + ":" + zc[1], "Contravento da parede"); });
var xc = {}; kb.tel.forEach(function (yc) { (yc.aguas || [yc.agua]).forEach(function (zc) { (xc[zc] = xc[zc] || []).push(yc); }); });
Object.keys(xc).forEach(function (yc) {
var zc = xc[yc], Ac = kb.aguas.filter(function (Fc) { return Fc.agua === yc; })[0]; if (!Ac || zc.length < 2) return;
zc.sort(function (Fc, Gc) { return Math.abs(Fc.x - Ac.x0) - Math.abs(Gc.x - Ac.x0); });
var Bc = Math.abs(zc[1].x - zc[0].x) || 1, Cc = Math.max(1, Math.round(yb(wc) / Bc));
for (var Dc = 0; Dc < zc.length - 1; Dc += Cc) {
var Ec = Math.min(Dc + Cc, zc.length - 1); if (Ec === Dc) break;
Xb(wc + ":" + zc[Dc].pt, (wc + 1) + ":" + zc[Ec].pt, "Contravento da cobertura"); Xb((wc + 1) + ":" + zc[Dc].pt, wc + ":" + zc[Ec].pt, "Contravento da cobertura");
}
});
kb.esc.forEach(function (yc) { if (!yc.topo) return; Xb(wc + ":" + yc.pt, (wc + 1) + ":" + yc.topo, "Contravento vertical entre treliças"); Xb((wc + 1) + ":" + yc.pt, wc + ":" + yc.topo, "Contravento vertical entre treliças"); });
if (kb.extra.mez) { Xb(wc + ":MB", (wc + 1) + ":MT", "Contravento do mezanino"); Xb((wc + 1) + ":MB", wc + ":MT", "Contravento do mezanino"); }
});
else qb.push("Sem contraventamento: a estabilidade longitudinal fica sem caminho — o cálculo da estrutura desenhada vai acusar o mecanismo.");
var Yb = 0;
if (ib.fechamento === "fechado" && kb.topoTap) {
var Zb = Math.max(0, Math.ceil(ib.vao / ib.espTapamento - 1e-9) - 1);
[0, mb - 1].forEach(function (wc) {
for (var xc = 1; xc <= Zb; xc++) {
var yc = kb.snapTap ? kb.snapTap(ib.vao * xc / (Zb + 1)) : ib.vao * xc / (Zb + 1), zc = U(ib.tapamento, ib.pilar) + 0.1; if (kb.colX.some(function (Dc) { return Math.abs(Dc - yc) < zc; })) continue;
if (kb.extra.mez && Math.abs(yc - kb.extra.mez.largura) < zc) continue;
var Ac = kb.topoTap(yc), Bc = ub("tap" + wc + ":" + xc, yc, 0, wb[wc]), Cc = ub("tap" + wc + ":" + xc + "t", Ac[0], Ac[1], wb[wc]);
vb({ a: Bc, b: Cc, ferr: "pilar", cat: ib.tapamento, just: "centro", giro: 90, papel: "Coluna de tapamento", grupo: "tapamento", aco: ib.aco, nome: "Coluna de tapamento — oitão " + (wc ? "fundo" : "frente"), calc: { base: "rotulada", fim: "rotulada" } });
Yb++;
}
});
}
var _b = g() && g().telhaInfo ? g().telhaInfo(g().telhaPadrao("trapezoidal")) : null, $b = _b && _b.peso != null ? _b.peso : null;
var ac = kb.aguas.map(function (wc) {
var xc = Math.atan2(Math.abs(wc.normal[0]), wc.normal[1]), yc = Math.cos(xc), zc = wb[mb - 1];
var Ac = ib.x0 + Math.min(wc.x0, wc.x1), Bc = ib.x0 + Math.max(wc.x0, wc.x1);
var Cc = ($b != null ? $b / yc : 0);
return { id: "cob-" + wc.agua, nome: "Cobertura — " + (wc.agua === "unica" ? "água única" : "água " + wc.agua), poligono: [[n(Ac), n(ib.z0)], [n(Bc), n(ib.z0)], [n(Bc), n(ib.z0 + zc)], [n(Ac), n(ib.z0 + zc)]],
vigas: (zb[wc.agua] || []).slice(), normal: [n(wc.normal[0]), n(wc.normal[1]), 0], g: n(Cc), gCategoria: "G-industrializado",
gTexto: (_b ? _b.nome + " (" + r($b, 3) + " kN/m² na superfície ÷ cos θ = " + r($b / yc, 3) + " kN/m² em planta)" : "telha sem peso no catálogo"),
uso: "cobertura", inclinacaoPct: n(Math.tan(xc) * 100), cobertura: true, direcao: "auto", agua: wc.agua };
});
if (l(ib.permanenteExtra, 0) > 0) ac.slice().forEach(function (wc) {
if (!wc.cobertura) return;
ac.push({ id: wc.id + "-inst", nome: wc.nome + " — instalações/forro/solar", poligono: q(wc.poligono), vigas: wc.vigas.slice(), normal: wc.normal.slice(), g: n(l(ib.permanenteExtra, 0)), gCategoria: "G-removivel",
gTexto: "instalações/forro/placas solares " + r(ib.permanenteExtra, 2) + " kN/m² (premissa; removível: não alivia a sucção — NBR 8681)", cobertura: false, direcao: wc.direcao, agua: wc.agua, inclinacaoPct: wc.inclinacaoPct });
});
if ($b == null) qb.push("A telha de partida não tem peso no catálogo: o peso da telha não entra nas áreas de cobertura.");
if (Qb.length) {
var bc = kb.extra.mez.largura, cc = wb[mb - 1];
ac.push({ id: "piso-mezanino", nome: "Piso do mezanino", poligono: [[n(ib.x0), n(ib.z0)], [n(ib.x0 + bc), n(ib.z0)], [n(ib.x0 + bc), n(ib.z0 + cc)], [n(ib.x0), n(ib.z0 + cc)]], cota: n(ib.cota + kb.extra.mez.cota),
vigas: Qb.slice(), g: l(ib.gPiso, 0), gCategoria: "G-geral", gTexto: "piso do mezanino (revestimento/chapa) " + r(ib.gPiso, 2) + " kN/m² — valor de partida, conferir com o piso escolhido", uso: ib.uso, qInformado: ib.qInformado === "" ? null : l(ib.qInformado, null), direcao: "auto" });
}
var dc = [], ec = [];
if (kb.extra.consoles) {
var fc = l(ib.rodaMax, 0), gc = l(ib.rodaMin, 0), hc = l(ib.rodaTransv, 0), ic = l(ib.forcaLong, 0), jc = ib.entreEixos, kc = Math.floor((mb - 1) / 2), lc = wb[kc];
if (!(fc > 0)) ec.push({ tema: "Ponte rolante — cargas", motivo: "as cargas das rodas da ponte não foram informadas (fabricante): o pórtico foi calculado SEM a ponte rolante" });
else {
var mc = function (wc) { var xc = 0; for (var yc = 0; yc + 1 < mb; yc++) if (wb[yc] <= wc + 1e-9) xc = yc; return { vao: xc, s: n(wc - wb[xc]) }; };
var nc = function (wc) { return [wc - jc / 2, wc + jc / 2].filter(function (xc) { return xc >= -1e-9 && xc <= wb[mb - 1] + 1e-9; }); };
var oc = [["PR1", "esq", 1, lc, "máx. no trilho esquerdo, transversal +x"], ["PR2", "esq", -1, lc, "máx. no trilho esquerdo, transversal −x"], ["PR3", "dir", 1, lc, "máx. no trilho direito, transversal +x"], ["PR4", "dir", -1, lc, "máx. no trilho direito, transversal −x"]];
var pc = Math.max(0, kc - 1), qc = wb[pc] + yb(pc) / 2 + jc / 4; if (jc >= yb(pc) * 0.586) qc = wb[pc] + yb(pc) / 2;
oc.push(["PR5", "esq", 1, qc, "maior momento na viga de rolamento esquerda do vão " + (pc + 1)]);
oc.forEach(function (wc) {
var xc = { id: wc[0], nome: "Ponte rolante — " + wc[4], categoria: "Q-ponte", exclusivo: "ponte" };
var yc = wc[0] === "PR5" ? (jc >= yb(pc) * 0.586 ? [wc[3]] : [wc[3] - jc / 2, wc[3] + jc / 2]) : nc(wc[3]);
["esq", "dir"].forEach(function (zc) {
var Ac = zc === wc[1] ? fc : gc;
yc.forEach(function (Bc, Cc) {
var Dc = mc(Bc);
dc.push({ barra: Pb[zc][Dc.vao], s: Dc.s, F: [wc[2] * hc, -Ac, ic / Math.max(1, yc.length)], casoDef: xc, nome: xc.nome + " — roda " + (Cc + 1) + " " + (zc === "esq" ? "esquerda" : "direita") });
});
});
});
rb.push("Ponte rolante: reação por roda " + r(fc, 1) + " kN (máx., com impacto) / " + r(gc, 1) + " kN (mín.), transversal " + r(hc, 1) + " kN por roda, longitudinal " + r(ic, 1) + " kN por trilho — valores do FABRICANTE informados pelo engenheiro; " + oc.length + " posições excludentes entre si (as rodas simétricas ao pórtico " + (kc + 1) + " para a maior reação no console, com a transversal nos dois sentidos, e a do maior momento numa viga); ψ0 = ψ1 = ψ2 = 1,0 (sem redução — a linha das pontes rolantes da Tabela 2 da NBR 8800 não está transcrita no motor)");
}
if (ec.length) ob.forEach(function (wc) { if (wc.grupo === "rolamento") wc.calc.naoVerificado = p(wc.calc.naoVerificado).concat(ec); });
}
var rc = function (wc) { var xc = Q(wc.cat); return !!(xc && /^tubo/.test(xc.forma)); };
var sc = [];
if (ob.some(function (wc) { return wc.calc.ini === "rigida" || wc.calc.fim === "rigida"; })) sc.push("ligações RÍGIDAS (joelho, cumeeira" + (kb.extra.consoles ? ", console" : "") + ")");
if (ob.some(function (wc) { return wc.calc.base === "engastada"; })) sc.push("placas de base ENGASTADAS (momento na fundação)"); else sc.push("placas de base");
if (ob.some(function (wc) { return /^(diagonal|montante|banzoSup|banzoInf|travejamento|escora)$/.test(wc.grupo) && rc(wc); })) sc.push("nós SOLDADOS de tubo das treliças/travejamento (NBR 16239 — não está no motor)");
if (ob.some(function (wc) { return wc.calc.chapaNo || wc.calc.soldaAba; })) sc.push("nós com CHAPA das treliças em cantoneira (verificados à parte)");
sc.push("ligações rotuladas (vigas, terças, escoras e contraventamento)");
var tc = { tema: "Ligações da tipologia", motivo: "a tipologia DECLARA as condições de ligação que o cálculo usou — " + sc.join("; ") + " — e o cálculo da estrutura desenhada NÃO as dimensiona: dimensionar e detalhar cada ligação e placa de base com os esforços deste cálculo antes de emitir" };
ob.forEach(function (wc) { wc.calc.naoVerificado = p(wc.calc.naoVerificado).concat([tc]); });
var uc = []; ob.forEach(function (wc) { p(wc.calc.naoVerificado).forEach(function (xc) { if (!uc.some(function (yc) { return yc.tema === xc.tema; })) uc.push(xc); }); });
if (k()) k().marcar(ob, nb, { xc: ib.x0 + ib.vao / 2 });
var vc = sb + ": " + r(ib.vao, 2) + " × " + r(ib.comprimento, 2) + " m, " + mb + " pórticos " + (ib.posicoes && !ib.posicoesInfo.uniforme ? "em vãos de " + r(ib.espacamentoMin, 2) + " a " + r(ib.espacamento, 2) + " m" : "a cada " + r(lb, 2) + " m") + ", pé-direito " + r(ib.peDireito, 2) + " m — " +
Object.keys(pb).map(function (wc) { return pb[wc] + " " + (Ga[wc] || wc); }).join(", ") + ".";
return { ok: true, tipo: fb, par: ib, nos: nb, barras: ob, areas: ac, pontuais: dc, contagem: pb, avisos: qb, decisoes: rb, naoVerificados: uc, resumo: vc,
quadro: { pts: kb.pts, mem: kb.mem.length, extra: kb.extra }, medidas: { tercasPorAgua: zb, rolamento: Pb, nContraventos: Wb, nTapamentos: Yb } };
}
var Ga = { pilar: "pilares", viga: "vigas", misula: "degraus de mísula", terca: "terças", contravento: "contraventos", tapamento: "colunas de tapamento", banzoSup: "banzos superiores", banzoInf: "banzos inferiores",
montante: "montantes", diagonal: "diagonais", escora: "escoras", console: "consoles", rolamento: "vigas de rolamento", pilarMez: "pilares do mezanino", vigaMez: "vigas do mezanino", secMez: "secundárias do mezanino",
tirante: "tirantes", pendural: "pendurais", corrente: "correntes", pilarInterno: "pilares internos", banzoColuna: "banzos de coluna", travejamento: "barras de travejamento", maoFrancesa: "mãos-francesas", tercaTrelica: "barras de terça treliçada (banzo de baixo e alma)" };
function Ha(fb, gb) {
var hb = J(fb, gb);
if (hb._legadoBIM) {
var ib = q(hb._legadoBIM);
var jb = hb._legadoMapa || {};
Ka.forEach(function (kb) { if (hb[kb] != null && hb[kb] !== "" && JSON.stringify(hb[kb]) !== JSON.stringify(jb[kb])) ib[kb === "cota" ? "base" : kb] = hb[kb]; });
return ib;
}
return { vao: hb.vao, comprimento: hb.comprimento, espacamento: hb.espacamento, peDireito: hb.peDireito, inclinacao: hb.inclinacao, aguas: hb.aguas, base: hb.cota, x0: hb.x0, z0: hb.z0, tipo: "alma-cheia",
pilar: hb.pilar, viga: hb.viga, terca: hb.terca, espTercas: hb.espTercas, contraventos: hb.contraventamento !== "nenhum", contravento: hb.contraventamento === "X-cantoneira" ? hb.cantoneiraCv : "L51X51X4.8",
tapamento: hb.tapamento, tapamentos: hb.fechamento === "fechado" ? Math.max(0, Math.ceil(hb.vao / hb.espTapamento - 1e-9) - 1) : 0, tirantes: true, ligacoes: true };
}
function Ia(fb, gb) {
var hb = J(fb, gb), ib = hb.fechamento === "fechado" ? "telha" : "aberto";
var jb = { geometria: { vao: hb.vao, comprimento: hb.comprimento, espacamento: hb.espacamento, peDireito: hb.peDireito, inclinacaoPct: hb.inclinacao, aguas: hb.aguas, base: hb.base, tipoPortico: "alma-cheia", ladoAlto: hb.aguas === 1 ? "direita" : undefined },
perfis: { pilar: hb.pilar, viga: hb.viga, tapamento: hb.tapamento },
fechamentos: { frente: { tipo: ib }, fundo: { tipo: ib }, esquerda: { tipo: ib }, direita: { tipo: ib } },
contraventamento: hb.contraventamento === "nenhum" ? "nenhum" : (hb.contraventamento === "X-cantoneira" ? "X-cantoneira" : "X-barra"),
cargas: { permanenteExtra: hb.permanenteExtra } };
if (hb.contraventamento === "X-barra") { var kb = Q(hb.barraCv); if (kb) jb.contraventoDiametro = o(kb.d * 1000); }
if (hb.contraventamento === "X-cantoneira") jb.perfis.contravento = hb.cantoneiraCv;
if (hb.vento) jb.vento = q(hb.vento);
return jb;
}
var Ja = "orcapro:metal:portico:";
var Ka = ["vao", "comprimento", "espacamento", "peDireito", "inclinacao", "aguas", "x0", "z0", "cota", "pilar", "viga", "terca", "espTercas", "tapamento"];
function La(fb) {
var gb = ["frente", "fundo", "esquerda", "direita"], hb = 0;
gb.forEach(function (ib) { if (fb && fb[ib] && fb[ib].tipo === "aberto") hb++; });
return fb && hb === gb.length ? "aberto" : "fechado";
}
function Ma(fb) { return String(fb == null || fb === "" ? "geral" : fb); }
function Na(fb) {
if (!fb || typeof fb !== "object") return null;
var gb = l(fb.aguas, 2) === 1 ? 1 : 2, hb = "alma-cheia-" + gb, ib = x[hb].PADRAO;
var jb = fb.contraventos === false ? "nenhum" : (fb.contravento && fb.contravento !== "L51X51X4.8" ? "X-cantoneira" : "X-barra");
var kb = { vao: l(fb.vao, ib.vao), comprimento: l(fb.comprimento, 18), espacamento: l(fb.espacamento, ib.espacamento), peDireito: l(fb.peDireito, ib.peDireito), inclinacao: l(fb.inclinacao, ib.inclinacao),
aguas: gb, cota: l(fb.base, 0), x0: l(fb.x0, 0), z0: l(fb.z0, 0), base: ib.base,
fechamento: l(fb.tapamentos, 0) > 0 || fb.vedacao ? "fechado" : "aberto", contraventamento: jb, _legadoBIM: q(fb) };
["pilar", "viga", "terca", "tapamento"].forEach(function (nb) { if (fb[nb]) kb[nb] = String(fb[nb]); });
if (fb.espTercas != null) kb.espTercas = l(fb.espTercas, ib.espTercas);
if (jb === "X-cantoneira") kb.cantoneiraCv = String(fb.contravento);
kb.nPorticos = Math.max(2, Math.round(kb.comprimento / Math.max(0.1, kb.espacamento)) + 1);
var lb = J(hb, kb), mb = {};
Ka.forEach(function (nb) { mb[nb] = q(lb[nb]); });
kb._legadoMapa = mb;
return { tipo: hb, par: kb, trelicado: fb.tipo === "trelicado" };
}
function Oa(fb) {
var gb = { vento: null, fechamento: null };
if (!fb) return gb;
var hb = fb.local || {}, ib = fb.vento || {};
if (hb.lat != null && hb.lon != null && hb.lat !== "" && hb.lon !== "" && isFinite(+hb.lat) && isFinite(+hb.lon)) {
gb.vento = { lat: +hb.lat, lon: +hb.lon, categoria: ib.categoria || "III", grupoS3: l(ib.grupoS3, 2) };
if (hb.usarV0 && l(hb.v0Manual, 0) > 0) gb.vento.v0 = l(hb.v0Manual, 0);
}
if (fb.fechamentos) gb.fechamento = La(fb.fechamentos);
return gb;
}
function Pa(fb) {
if (!fb || !fb.geometria) return null;
var gb = fb.geometria, hb = l(gb.aguas, 2) === 1 ? 1 : 2, ib = "alma-cheia-" + hb, jb = fb.contraventamento;
var kb = { vao: l(gb.vao, 15), comprimento: l(gb.comprimento, 30), espacamento: l(gb.espacamento, 6), peDireito: l(gb.peDireito, 6), inclinacao: l(gb.inclinacaoPct, 10), aguas: hb,
base: gb.base === "rotulada" ? "rotulada" : "engastada", fechamento: La(fb.fechamentos),
contraventamento: jb === "nenhum" ? "nenhum" : (jb === "X-cantoneira" ? "X-cantoneira" : "X-barra") };
kb.definirPor = "numero"; kb.nPorticos = Math.max(1, Math.round(kb.comprimento / Math.max(0.1, kb.espacamento))) + 1;
var lb = fb.perfis || {};
if (lb.modo && lb.modo !== "auto") ["pilar", "viga", "tapamento"].forEach(function (nb) { if (lb[nb]) kb[nb] = String(lb[nb]); });
var mb = Oa(fb); if (mb.vento) kb.vento = mb.vento;
return { tipo: ib, par: kb, modelo: fb.modelo || null };
}
function Qa(fb) {
if (!fb || !fb.geometria) return null;
var gb = Pa({ geometria: fb.geometria, fechamentos: fb.fechamentos, contraventamento: (fb.extra && fb.extra.contraventamento) || "auto" });
gb.id = fb.id; gb.rotulo = fb.nome; gb.desc = fb.desc || ""; gb.modelo = fb.id;
return gb;
}
function Ra(fb, gb) { try { var hb = fb && fb.getItem ? fb.getItem(gb) : null; return hb ? JSON.parse(hb) : null; } catch (ib) { return null; } }
function Sa(fb, gb) { var hb = Ra(gb, Ja + Ma(fb)); return hb && hb.versao === 2 && x[hb.tipo] ? hb : null; }
function Ta(fb, gb, hb) {
if (!gb || !x[gb.tipo] || !hb || !hb.setItem) return null;
var ib = { versao: 2, tipo: gb.tipo, par: q(gb.par || {}), origem: gb.origem || "entrada", ref: gb.ref || null, em: gb.em || new Date().toISOString() };
try { hb.setItem(Ja + Ma(fb), JSON.stringify(ib)); } catch (jb) { return null; }
return ib;
}
function Ua(fb, gb, hb) {
var ib = Ma(fb), jb = [], kb = {}, lb = {}, mb = [], nb = [];
(Array.isArray(gb) ? gb : []).forEach(function (qb) {
if (!qb) return;
if (qb.portico) { var rb = String(qb.portico); if (!kb[rb]) { kb[rb] = { pecas: [], info: null }; mb.push(rb); } kb[rb].pecas.push(String(qb.id)); if (qb.porticoInfo) kb[rb].info = qb.porticoInfo; }
else if (qb.galpao) { var sb = String(qb.galpao); if (!lb[sb]) { lb[sb] = { pecas: [], info: null }; nb.push(sb); } lb[sb].pecas.push(String(qb.id)); if (qb.galpaoInfo) lb[sb].info = qb.galpaoInfo; }
});
mb.forEach(function (qb) { var rb = kb[qb]; if (rb.info && x[rb.info.tipo]) jb.push({ origem: "portico", id: qb, tipo: rb.info.tipo, par: q(rb.info.par || {}), pecas: rb.pecas, n: rb.pecas.length }); });
nb.forEach(function (qb) {
var rb = lb[qb], sb = rb.info || {}, tb = null;
if (sb.porticoTipo && x[sb.porticoTipo]) tb = { tipo: sb.porticoTipo, par: q(sb.porticoPar || {}) };
else tb = Na(sb.par);
if (tb) jb.push({ origem: sb.calc ? "galpao-calculo" : "galpao", id: qb, tipo: tb.tipo, par: tb.par, trelicado: !!tb.trelicado, pecas: rb.pecas, n: rb.pecas.length, doCalculo: !!sb.calc });
});
var ob = Ra(hb, "orcapro:metal:calc:" + ib);
if (ob && ob.estado) { var pb = Pa(ob.estado); if (pb) jb.push({ origem: "assistente", id: "calc:" + ib, tipo: pb.tipo, par: pb.par, modelo: pb.modelo, galpaoId: ob.estado.galpaoId || null, ultimo: ob.ultimo || null }); }
return { obra: ib, itens: jb, salvo: Sa(ib, hb), livreSalvo: !!Ra(hb, "orcapro:metal:livre:" + ib) };
}
function Va(fb, gb, hb, ib) {
ib = ib || {};
var jb = S(fb, gb); if (jb) return { ok: false, motivo: jb };
if (typeof hb !== "function") return { ok: false, motivo: "Sem gerador de id." };
var kb = J(fb, gb);
if (x[fb].motor === "galpao") {
var lb = d(); if (!lb) return { ok: false, motivo: "O gerador do galpão (js/metalgalpao.js) não carregou." };
var mb = lb.gerar(Ha(fb, kb), hb); if (!mb.ok) return mb;
mb.motor = "galpao"; mb.tipo = fb; mb.parPortico = kb; mb.parGalpao = Ha(fb, kb);
return mb;
}
var nb = Fa(fb, kb); if (!nb.ok) return nb;
var ob = c(); if (!ob) return { ok: false, motivo: "O motor das peças (js/metalcriar.js) não carregou." };
var pb = ib.porticoId ? String(ib.porticoId) : "portico-" + String(hb()), qb = [], rb = [], sb = {}, tb = [];
var ub = k(), vb = ib.edicoes || null;
nb.barras.forEach(function (Eb) {
var Fb = { ferr: Eb.ferr, just: Eb.just, giro: Eb.giro || 0, eixoCG: !!Eb.eixoCG, papel: Eb.papel, aco: Eb.aco, nome: Eb.nome };
if (Eb.perfil) Fb.perfil = Eb.perfil; else Fb.cat = Eb.cat;
var Gb = ub && Eb.elem ? ub.edicaoDaBarra(Eb, vb) : null;
if (Gb && Gb.mud) { if (Gb.mud.cat && P(Gb.mud.cat)) { Fb.cat = Gb.mud.cat; delete Fb.perfil; } else if (Gb.mud.cat) delete Gb.mud.cat; if (Gb.mud.aco) Fb.aco = Gb.mud.aco; if (Gb.mud.giro != null) Fb.giro = l(Gb.mud.giro, Fb.giro); }
var Hb = ob.barra(nb.nos[Eb.a], nb.nos[Eb.b], Fb);
if (!Hb || Hb.erro) { tb.push(Eb.nome + ": " + (Hb ? Hb.erro : "falhou")); return; }
Hb.id = String(hb()); Hb.metal.calc = q(Eb.calc); Hb.portico = pb;
if (Eb.elem) { Hb.elemMetal = { el: Eb.elem.el, cat: Eb.elem.cat, rot: Eb.elem.rot, slot: Eb.elem.slot, tipo: Gb ? Gb.tipo : Eb.elem.tipo, tipoBase: Eb.elem.tipoBase }; if (Gb && Gb.mud && Object.keys(Gb.mud).length) Hb.elemMetal.mud = q(Gb.mud); }
if (!rb.length) { Hb.porticoInfo = { id: pb, tipo: fb, par: q(kb.posicoes ? kb : (gb || {})), em: new Date().toISOString(), v: 1 }; if (vb && vb.log && vb.log.length) Hb.porticoInfo.elemLog = q(vb.log); }
sb[Eb.id] = Hb.id; rb.push(Hb); qb.push({ op: "criar", id: Hb.id, caixa: Hb });
});
if (tb.length) return { ok: false, motivo: "Peças que não deu para desenhar: " + tb.slice(0, 4).join("; ") + (tb.length > 4 ? "…" : "") };
var wb = nb.areas.map(function (Eb) { var Fb = q(Eb); Fb.vigas = Eb.vigas.map(function (Gb) { return sb[Gb]; }).filter(Boolean); return Fb; });
var xb = nb.pontuais.map(function (Eb) { var Fb = q(Eb); Fb.peca = sb[Eb.barra]; delete Fb.barra; return Fb; });
var yb = { ok: true, motor: "livre", tipo: fb, par: kb, op: { op: "lote", id: String(hb()), origem: "metal-porticos", pedido: "Pórtico paramétrico: " + x[fb].rotulo + " — " + r(kb.vao, 2) + " × " + r(kb.comprimento, 2) + " m, " + $a(kb), ops: qb }, pecas: rb, mapa: sb, porticoId: pb,
areas: wb, pontuais: xb, contagem: nb.contagem, resumo: nb.resumo, avisos: nb.avisos, decisoes: nb.decisoes, naoVerificados: nb.naoVerificados, modelo: nb };
var zb = ib.semAcabamento ? null : b("MetalPorticosAcab", "./metalporticosacab.js");
if (zb) {
var Ab = {}; ["acab", "telhaId", "telhaFechamento", "ligacoes", "vedacao", "corTelha", "ligDim"].forEach(function (Eb) { if (Eb in ib) Ab[Eb] = ib[Eb]; });
var Bb = zb.completar(fb, kb, yb, hb, Ab);
var Cb = Bb.ok && ib.ligacoes !== false ? b("MetalParafusos", "./metalparafusos.js") : null, Db = null;
if (Cb) { yb.acab = Bb; Db = Cb.completar(fb, kb, yb, hb, { ligDim: ib.ligDim || null }); }
if (Bb.ok) { yb.acab = Bb; Bb.ops.forEach(function (Eb) { qb.push(Eb); }); if (Bb.resumo) yb.resumo = yb.resumo + " Acabamento: " + Bb.resumo + "."; yb.avisos = p(yb.avisos).concat(Bb.avisos); }
if (Db && Db.ok) { yb.fixacao = Db; Db.ops.forEach(function (Eb) { qb.push(Eb); }); yb.avisos = p(yb.avisos).concat(Db.avisos); }
}
return yb;
}
function Wa(fb, gb, hb) {
var ib = f(), jb = g(); if (!ib || !jb) return {};
var kb = ib.ler(fb, { ids: gb }); if (!kb.pecas.length) return {};
var lb; try { lb = ib.montar(kb, { basePadrao: hb.base }); } catch (pb) { return {}; }
var mb = jb.ler(lb, {}), nb = {}, ob = hb.fechamento === "fechado" ? "telha-trapezoidal" : "aberta";
p(mb.faces).forEach(function (pb) { nb[jb.chaveFace(pb)] = { tipo: ob }; nb[[pb.a[0], pb.a[1], pb.b[0], pb.b[1]].map(function (qb) { return Math.round(qb * 20) / 20; }).join(",")] = { tipo: ob }; });
return nb;
}
function Xa(fb, gb, hb, ib) {
var jb = J(fb, gb), kb = p(hb && hb.pecas).map(function (lb) { return String(lb.id); });
return { apoios: { basePadrao: jb.base, bases: {} }, ligacoes: { vigaPilar: "rotulada", vigaViga: "rotulada", pontas: {} }, areas: q(p(hb && hb.areas)), pontuais: q(p(hb && hb.pontuais)),
envoltorio: { situacao: "livre", porChave: Wa(ib || p(hb && hb.pecas), kb, jb), cobertura: { tipo: "sem" } }, portico: hb && hb.porticoId, ids: kb };
}
function Ya(fb, gb, hb, ib) {
ib = ib || {};
var jb = J(fb, gb), kb = ib.caixas || p(hb && hb.pecas), lb = Xa(fb, jb, hb, kb);
var mb = ib.vento || jb.vento || null;
if (mb && jb.semAberturasDominantes) { mb = q(mb); mb.semAberturasDominantes = true; }
return {
caixas: kb, ids: lb.ids, apoios: lb.apoios, ligacoes: lb.ligacoes,
cargas: { areas: lb.areas, pontuais: lb.pontuais, escadas: [], acrescimoLigacoes: 0.05, vento: mb ? q(mb) : null },
envoltorio: { situacao: ib.situacao === "interna" ? "interna" : "livre", porChave: lb.envoltorio.porChave, cobertura: { tipo: "sem" }, eixos: [] },
otimizar: !!ib.otimizar
};
}
function Za(fb, gb, hb) {
hb = hb || {};
var ib = S(fb, gb); if (ib) return { ok: false, motivo: ib };
var jb = J(fb, gb);
if (x[fb].motor === "galpao") {
var kb = i(); if (!kb) return { ok: false, motivo: "O cálculo do galpão (js/acodimensionar.js) não carregou." };
var lb = Ia(fb, jb); if (hb.vento) lb.vento = q(hb.vento);
if (lb.vento && jb.semAberturasDominantes) lb.vento.semAberturasDominantes = true;
if (!lb.vento) return { ok: false, motor: "galpao", motivo: "Falta o local da obra (ou o V0): o vento da NBR 6123 depende dele." };
var mb = kb.calcular(lb, hb.calc || {});
return { ok: !!(mb && mb.ok), motor: "galpao", tipo: fb, r: mb, par: lb, situacao: mb && mb.ok ? (mb.aprovado ? "aprovado" : "reprovado") : "nao-calculou", naoVerificados: [] };
}
var nb = 0, ob = Va(fb, jb, hb.novoId || function () { return "pt" + (++nb); }, { semAcabamento: true }); if (!ob.ok) return ob;
var pb = Ya(fb, jb, ob, hb), qb = h(); if (!qb) return { ok: false, motivo: "O cálculo da estrutura desenhada (js/acodimlivre.js) não carregou." };
var rb = qb.calcular(pb, hb.calc || {});
var sb = [];
for (var tb = 0; tb < 3 && rb && rb.ok && jb.correntes > 0 && gb.barraCorrente == null; tb++) {
var ub = rb.correntesVentoLocal || {}, vb = 0;
Object.keys(ub).forEach(function (Ab) { if (isFinite(ub[Ab].razao) && ub[Ab].razao > vb) vb = ub[Ab].razao; });
if (!(vb > 1)) break;
var wb = F(jb.barraCorrente) * vb * 1.05, xb = null;
for (var yb = 0; yb < E.length && !xb; yb++) if (F(E[yb]) >= wb && F(E[yb]) > F(jb.barraCorrente)) xb = E[yb];
if (!xb) break;
sb.push(jb.barraCorrente + " → " + xb + " (razão " + String(Math.round(vb * 1000) / 1000).replace(".", ",") + ")");
jb.barraCorrente = xb; nb = 0;
ob = Va(fb, jb, hb.novoId || function () { return "pt" + (++nb); }); if (!ob.ok) return ob;
pb = Ya(fb, jb, ob, hb); rb = qb.calcular(pb, hb.calc || {});
}
if (sb.length && rb && rb.ok) rb.decisoes = p(rb.decisoes).concat([{ tema: "Correntes — bitola pela força do cálculo", decisao: "corrente de terça " + sb.join("; "), motivo: "a reação do eixo fraco das terças (vento local do cpe médio, NBR 6123:2023 6.1.2) acumulada na linha passou da resistência da barra redonda (NBR 8800 5.2 e 6.3.3.1): a menor bitola do catálogo com área ≥ a necessária; a diagonal de ancoragem pela regra A ≥ A da linha/(n·cos β)" }]);
if (jb.trocasParede && jb.trocasParede.length && rb && rb.ok) rb.decisoes = p(rb.decisoes).concat([{ tema: "Ligações — parede do tubo para a solda", decisao: jb.trocasParede.map(function (Ab) { return Ab.grupo + ": " + Ab.de + " → " + Ab.para + (Ab.para !== Ab.candidatos[0] ? " (o mais leve, " + Ab.candidatos[0] + ", reprovava a estrutura)" : ""); }).join("; "),
motivo: "a chapa de ligação da ponta rotulada é soldada na parede do tubo: filete mínimo 3 mm (ABNT NBR 8800:2008, Tabela 10) e a perna não passa da parede (6.2.6.2) — o tubo mais leve da mesma série com t ≥ 3 mm (escora: r ≥ L/200; pilar: A, Ix, Iy ≥ os do original) ; calculado com ele" }]);
if (rb && rb.ok && jb.fechamento === "fechado") rb.decisoes = p(rb.decisoes).concat([jb.semAberturasDominantes
? { tema: "Vento — aberturas dominantes", decisao: "ATENÇÃO: declarado SEM aberturas dominantes (cpi −0,3 ou 0, NBR 6123:2023 6.3.2.1-b)", motivo: "o engenheiro declarou que portas e portões ficam fechados e são dimensionados para o vento. Se algum portão, porta de enrolar ou janela grande puder ficar aberto num temporal, esta declaração está ERRADA: desmarque e calcule de novo (a sucção na cobertura sobe cerca de 1,8×)" }
: { tema: "Vento — aberturas dominantes", decisao: "portão aberto suposto em cada face fechada (NBR 6123:2023 6.3.2.1-c): cpi +0,8 com o portão a barlavento, Ce da face a sotavento, Ce do local / −0,9 na face paralela; envoltória com o 6.3.2.1-b (−0,3/0)", motivo: "galpão tem portão e ele pode estar aberto num temporal; o cálculo leva ao modelo o menor e o maior cpi de cada direção (a pressão é linear em cpi). Só se tira isso declarando \"sem aberturas dominantes\"" }]);
var zb = rb && rb.situacao ? rb.situacao.id : (rb && rb.ok ? (rb.aprovado ? "aprovado" : "reprovado") : "nao-calculou");
return { ok: !!(rb && rb.ok), motor: "livre", tipo: fb, r: rb, entrada: pb, gerado: ob, situacao: zb, naoVerificados: p(rb && rb.naoVerificados) };
}
function _a(fb, gb, hb) {
hb = hb || {};
var ib = J(fb, gb); if (!ib) return "";
var jb = S(fb, ib), kb = jb ? null : Ea(fb, ib);
var lb = l(hb.w, 420), mb = l(hb.h, 220), nb = 18;
if (!kb) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + lb + " " + mb + '" width="' + lb + '" height="' + mb + '"><text x="10" y="24" font-size="12" fill="currentColor">' + s(jb || "—") + "</text></svg>";
var ob = [], pb = []; Object.keys(kb.pts).forEach(function (Bb) { ob.push(kb.pts[Bb][0]); pb.push(kb.pts[Bb][1]); });
var qb = Math.min.apply(null, ob), rb = Math.max.apply(null, ob), sb = Math.min.apply(null, pb), tb = Math.max.apply(null, pb);
var ub = Math.min((lb - 2 * nb) / Math.max(1e-6, rb - qb), (mb - 2 * nb) / Math.max(1e-6, tb - sb));
function vb(Bb) { return o(nb + (Bb - qb) * ub); } function wb(Bb) { return o(mb - nb - (Bb - sb) * ub); }
var xb = { pilar: "#1d4a74", viga: "#0d6ebd", misula: "#e9a23b", banzoSup: "#0d6ebd", banzoInf: "#0d6ebd", montante: "#55677a", diagonal: "#55677a", console: "#e9a23b", tirante: "#c81e25", pendural: "#c81e25",
pilarMez: "#15803d", vigaMez: "#15803d", pilarInterno: "#1d4a74", banzoColuna: "#1d4a74", travejamento: "#55677a" };
var yb = kb.mem.map(function (Bb) { var Cb = kb.pts[Bb.a], Db = kb.pts[Bb.b], Eb = Bb.grupo; return '<line x1="' + vb(Cb[0]) + '" y1="' + wb(Cb[1]) + '" x2="' + vb(Db[0]) + '" y2="' + wb(Db[1]) + '" stroke="' + (xb[Eb] || "#55677a") + '" stroke-width="' + (/pilar|viga|banzo|misula/.test(Eb) ? 3 : 1.6) + '" stroke-linecap="round" data-grupo="' + Eb + '"/>'; });
var zb = kb.tel.map(function (Bb) { return '<circle cx="' + vb(Bb.x) + '" cy="' + wb(Bb.y) + '" r="2" fill="#e9a23b"/>'; });
var Ab = '<line x1="' + vb(qb) + '" y1="' + wb(0) + '" x2="' + vb(rb) + '" y2="' + wb(0) + '" stroke="#9db0c4" stroke-dasharray="4 3"/>';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + lb + " " + mb + '" width="' + lb + '" height="' + mb + '" data-tipologia="' + s(fb) + '" role="img" aria-label="' + s(x[fb].rotulo) + '">' + Ab + yb.join("") + zb.join("") + "</svg>";
}
function $a(fb) { return fb.nPorticos + " pórticos " + (fb.posicoes && fb.posicoesInfo && !fb.posicoesInfo.uniforme ? "em vãos de " + r(fb.espacamentoMin, 2) + " a " + r(fb.espacamento, 2) + " m" : "a cada " + r(fb.espacamento, 2) + " m"); }
function ab(fb, gb, hb) {
hb = hb || {};
var ib = J(fb, gb); if (!ib) return "";
var jb = l(hb.w, 320), kb = l(hb.h, 78), lb = 16, mb = ib.posicoes || (function () { var wb = []; for (var xb = 0; xb < ib.nPorticos; xb++) wb.push(n(xb * ib.espacamento)); return wb; })();
var nb = mb[mb.length - 1] || 1, ob = (jb - 2 * lb) / nb, pb = 26, qb = kb - 20, rb = [], sb, tb = [];
for (sb = 0; sb + 1 < mb.length; sb++) rb.push(n(mb[sb + 1] - mb[sb]));
var ub = Math.max.apply(null, rb);
tb.push('<rect x="' + lb + '" y="' + pb + '" width="' + o(nb * ob) + '" height="' + (qb - pb) + '" fill="none" stroke="#9db0c4" stroke-dasharray="4 3"/>');
mb.forEach(function (wb) { tb.push('<line x1="' + o(lb + wb * ob) + '" y1="' + (pb - 3) + '" x2="' + o(lb + wb * ob) + '" y2="' + (qb + 3) + '" stroke="#0d6ebd" stroke-width="2.4"/>'); });
var vb = rb.length <= 10;
rb.forEach(function (wb, xb) { var yb = lb + (mb[xb] + wb / 2) * ob, zb = ib.posicoesInfo && ib.posicoesInfo.ajuste === "pontas" && (xb === 0 || xb === rb.length - 1); if (vb || xb === 0 || xb === rb.length - 1) tb.push('<text x="' + o(yb) + '" y="' + (pb - 8) + '" font-size="' + (vb ? 9 : 8) + '" text-anchor="middle" fill="' + (zb ? "#e9732b" : "currentColor") + '"' + (zb ? ' font-weight="700"' : "") + ">" + r(wb, 2) + "</text>"); });
tb.push('<text x="' + o(jb / 2) + '" y="' + (kb - 5) + '" font-size="10" text-anchor="middle" fill="currentColor">' + s("comprimento " + r(nb, 2) + " m · " + mb.length + " pórticos · " + (ib.posicoesInfo && ib.posicoesInfo.uniforme !== false ? "vãos de " + r(ub, 2) + " m" : "vãos de " + r(Math.min.apply(null, rb), 2) + " a " + r(ub, 2) + " m")) + "</text>");
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + jb + " " + kb + '" width="' + jb + '" height="' + kb + '" data-planta="' + mb.length + '" role="img" aria-label="Posição dos pórticos ao longo do comprimento">' + tb.join("") + "</svg>";
}
var bb = {
"pedido-gabriel": {
rotulo: "Pedido Gabriel — galpão 20 × 30 m (Alumetal)", tipo: "tesoura-leve",
base: { vao: 20, comprimento: 30, definirPor: "numero", nPorticos: 6, espacamento: 6, inclinacao: 10, alturaTrelica: 1.35, subPaineis: 2, larguraColuna: 0.6, painelColuna: 0.6,
sistemaTrelica: "cantoneira", chapaNo: 8, fckFundacao: 25,
banzo: "2L 76,2 x 6 (serie pol) ArcelorMittal ch 8", diagonal: "2L 63,5 x 4,5 (serie pol) ArcelorMittal ch 8",
montante: "2L 44,45 x 3,17 (serie pol) ArcelorMittal ch 8",
travejamento: "L 50,8 x 4,76 (serie pol) ArcelorMittal", terca: "Ue 300 x 85 x 25 x 1,90", tercaBorda: "Ue 300 x 85 x 25 x 2,28", tercaCumeeira: "Ue 300 x 85 x 25 x 3,00", banzoColuna: "U 250 x 100 x 4,75",
escora: "TQ 100 x 100 x 2 Tuper", escoraColuna: "TQ 130 x 130 x 5 VMB", escoraColunaBorda: "TQ 130 x 130 x 5 VMB", tapamento: "TR 180 x 130 x 6,4 VMB",
barraCorrente: "BR 1/2\" (D 12,70 mm) Gerdau", barraCv: "BR 1/2\" (D 12,70 mm) Gerdau", maoFrancesa: "L 63,5 x 4,76 (serie pol) ArcelorMittal", ligMaoFrancesa: "parafusada",
vento: { lat: -1.30, lon: -47.92, categoria: "II", grupoS3: 2 } },
sistemas: {
cantoneira: { sistemaTrelica: "cantoneira" },
tubo: { sistemaTrelica: "tubo", diagonal: "TQ 50 x 50 x 2,65 Tuper", montante: "TQ 50 x 50 x 2,65 Tuper", travejamento: "TQ 40 x 40 x 3 Tuper", banzo: "TR 50 x 100 x 3,75 Tuper",
terca: "Ue 250 x 85 x 25 x 2,65", tercaBorda: "Ue 300 x 85 x 25 x 2,66", banzoColuna: "U 300 x 100 x 3,75", escora: "TQ 88,9 x 88,9 x 2 Tuper", escoraColuna: "TQ 110 x 110 x 5 VMB" }
},
solar: 0.15, instalacoes: 0.10,
variantes: [{ id: "pd8-sem-solar", rotulo: "PD 8 m, sem solar", peDireito: 8, solar: false }, { id: "pd8-solar", rotulo: "PD 8 m, com solar", peDireito: 8, solar: true },
{ id: "pd6-sem-solar", rotulo: "PD 6 m, sem solar", peDireito: 6, solar: false }, { id: "pd6-solar", rotulo: "PD 6 m, com solar", peDireito: 6, solar: true }]
}
};
function cb(fb, gb) {
var hb = bb[fb]; if (!hb) return null;
var ib = hb.variantes.filter(function (kb) { return kb.id === gb; })[0] || hb.variantes[0], jb = q(hb.base);
jb.peDireito = ib.peDireito; jb.permanenteExtra = n(hb.instalacoes + (ib.solar ? hb.solar : 0));
return jb;
}
function db(fb) {
var gb = bb[fb]; if (!gb) return [];
return gb.variantes.map(function (hb, ib) { var jb = cb(fb, hb.id); jb.x0 = ib * (jb.vao + 10); return { id: hb.id, rotulo: hb.rotulo, tipo: gb.tipo, par: jb }; });
}
var eb = { esquemaPlanta: ab, posicoesPorticos: I, PRESETS: bb, presetPar: cb, presetVariantes: db, TIPOS: x, ORDEM: z, COMUM: t, PADROES: B, padrao: C, normalizar: J, validar: S, motorDe: O, modelo: Fa, gerar: Va,
misulaMedidas: W, tolLeitor: U, tercaTrelicada: qa, VAO_TERCA_TRELICADA: pa, parGalpaoBIM: Ha, parGalpao: Ia, lerLegado: Ua, lerPortico: Sa, salvarPortico: Ta, parDoGalpaoBIM: Na, parDoAssistente: Pa, parDoModeloPronto: Qa, dadosObra: Oa, CHAVE_PORTICO: Ja, entradaLivre: Ya, presetLivre: Xa, NAO_VERIFICA: y, calcular: Za, esquema: _a, consoleCota: V };
a.MetalPorticos = eb;
if (typeof module !== "undefined" && module.exports) module.exports = eb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
