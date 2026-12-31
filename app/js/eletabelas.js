/*RA:b5d17f90431f95b55d1dd7b87efaa9a5:f5cb46ccb4848c7ec38d5344822d6034*/
(function (a) {
"use strict";
function b(_) { return Array.isArray(_) ? _ : []; }
var c = "NBR 5410:2004 (versão corrigida de 2008)";
var d = { id: "ABNT NBR 5410:2004", edicaoLida: "versão corrigida de 17.03.2008, com a Errata 1", vigente: "ABNT NBR 5410:2004 Versão Corrigida 2008",
exemplarLicenciado: false, conferidaEm: "2026-12-29", citar: c,
ressalva: "Valores e itens da NBR 5410:2004, versão corrigida de 2008 (com a Errata 1)." };
function e(_) { return c + ", " + _; }
var f = {
NBR: c + " — valor com o item",
CEMIG: "CEMIG ND-5.1 rev. MAR/2026 (edificações individuais, rede aérea, 127/220 V)",
SIL: "SIL, catálogo \"Cabo Flexsil 750 V\" (NBR NM 247-3), p. 4 — fabricante",
PLASTUBOS: "Plastubos, ficha técnica FTC000076 \"Eletroduto Corrugado\", p. 2 — fabricante",
LAPP: "LAPP, tabela técnica T11 \"Resistência e estrutura do condutor\" (reproduz a IEC 60228:2004 = NBR NM 280, não lida) — fabricante",
SINAPI: "SINAPI MG 06/2026 (não desonerado), código e descrição conferidos na base"
};
var g = {
item: "Tabela 33", fonte: f.NBR, conferido: "imagem PDF p. 98 e 100",
parede: { metodo: 7, ref: "B1", nivel: "N", desc: "condutores isolados em eletroduto de seção circular embutido em alvenaria" },
laje: { metodo: 7, ref: "B1", nivel: "C", desc: "eletroduto embutido na laje de concreto lido como \"embutido em alvenaria\" (a Tabela 33 não tem linha própria para laje — critério RA)" },
forro: { metodo: 22, ref: "B2", nivel: "N", desc: "condutores isolados em eletroduto de seção circular em espaço de construção, 1,5 De ≤ V < 20 De (B2; com V ≥ 20 De seria B1 — o motor fica no B2, conservador)" },
aparente: { metodo: 3, ref: "B1", nivel: "N", desc: "condutores isolados em eletroduto aparente de seção circular sobre parede" },
parede_isolante: { metodo: 1, ref: "A1", nivel: "N", desc: "condutores isolados em eletroduto embutido em parede termicamente isolante (drywall com isolante)" }
};
var h = ["A1", "A2", "B2", "B1", "C", "D"];
var i = {
item: "Tabela 36", fonte: f.NBR, conferido: "imagem PDF p. 109 (norma p. 101), cobre 1,5 a 95 mm²",
secoes: [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95],
dados: [
[14.5, 13.5, 14, 13, 17.5, 15.5, 16.5, 15, 19.5, 17.5, 22, 18],
[19.5, 18, 18.5, 17.5, 24, 21, 23, 20, 27, 24, 29, 24],
[26, 24, 25, 23, 32, 28, 30, 27, 36, 32, 38, 31],
[34, 31, 32, 29, 41, 36, 38, 34, 46, 41, 47, 39],
[46, 42, 43, 39, 57, 50, 52, 46, 63, 57, 63, 52],
[61, 56, 57, 52, 76, 68, 69, 62, 85, 76, 81, 67],
[80, 73, 75, 68, 101, 89, 90, 80, 112, 96, 104, 86],
[99, 89, 92, 83, 125, 110, 111, 99, 138, 119, 125, 103],
[119, 108, 110, 99, 151, 134, 133, 118, 168, 144, 148, 122],
[151, 136, 139, 125, 192, 171, 168, 149, 213, 184, 183, 151],
[182, 164, 167, 150, 232, 207, 201, 179, 258, 223, 216, 179]
],
colunas: ["A1", "A2", "B1", "B2", "C", "D"]
};
var j = {
fonte: f.NBR + ", Tabela 36", conferido: "imagem PDF p. 109 (norma p. 101), cobre 120 a 1 000 mm²",
secoes: [120, 150, 185, 240, 300, 400, 500, 630, 800, 1000],
dados: [
[210, 188, 192, 172, 269, 239, 232, 206, 299, 259, 246, 203],
[240, 216, 219, 196, 309, 275, 265, 236, 344, 299, 278, 230],
[273, 245, 248, 223, 353, 314, 300, 268, 392, 341, 312, 258],
[321, 286, 291, 261, 415, 370, 351, 313, 461, 403, 361, 297],
[367, 328, 334, 298, 477, 426, 401, 358, 530, 464, 408, 336],
[438, 390, 398, 355, 571, 510, 477, 425, 634, 557, 478, 394],
[502, 447, 456, 406, 656, 587, 545, 486, 729, 642, 540, 445],
[578, 514, 526, 467, 758, 678, 626, 559, 843, 743, 614, 506],
[669, 593, 609, 540, 881, 788, 723, 645, 978, 865, 700, 577],
[767, 679, 698, 618, 1012, 906, 827, 738, 1125, 996, 792, 652]
]
};
var k = {
fonte: f.NBR + ", Tabela 38", conferido: "imagem PDF p. 111 (norma p. 103), cobre 120 a 1 000 mm²",
secoes: [120, 150, 185, 240, 300, 400, 500, 630, 800, 1000],
dados: [
[328, 276, 352, 308, 321, 396, 362],
[379, 319, 406, 356, 372, 456, 419],
[434, 364, 463, 409, 427, 521, 480],
[514, 430, 546, 485, 507, 615, 569],
[593, 497, 629, 561, 587, 709, 659],
[715, 597, 754, 656, 689, 852, 795],
[826, 689, 868, 749, 789, 982, 920],
[958, 798, 1005, 855, 905, 1138, 1070],
[1118, 930, 1169, 971, 1119, 1325, 1251],
[1292, 1073, 1346, 1079, 1296, 1528, 1448]
]
};
var l = {
item: "Tabela 38", fonte: f.NBR, conferido: "imagem PDF p. 111 (norma p. 103), cobre 0,5 a 95 mm²",
secoes: [0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95],
dados: [
[11, 9, 11, 8, 9, 12, 10],
[14, 12, 14, 11, 11, 16, 13],
[17, 14, 17, 13, 14, 19, 16],
[22, 18.5, 22, 17, 18, 24, 21],
[30, 25, 31, 24, 25, 34, 29],
[40, 34, 41, 33, 34, 45, 39],
[51, 43, 53, 43, 45, 59, 51],
[70, 60, 73, 60, 63, 81, 71],
[94, 80, 99, 82, 85, 110, 97],
[119, 101, 131, 110, 114, 146, 130],
[148, 126, 162, 137, 143, 181, 162],
[180, 153, 196, 167, 174, 219, 197],
[232, 196, 251, 216, 225, 281, 254],
[282, 238, 304, 264, 275, 341, 311]
],
colunas: ["E2", "E3", "F2", "F3trifolio", "F3plano", "Gh", "Gv"]
};
function m(_, $, aa) {
var ba = l.secoes.indexOf(Number(aa)), ca = k.secoes.indexOf(Number(aa)), da = ba >= 0 ? l.dados[ba] : (ca >= 0 ? k.dados[ca] : null), ea = Number($) === 3;
if (!da) return null;
if (_ === "E") return ea ? da[1] : da[0];
if (_ === "F") return ea ? (da[3] == null || da[4] == null ? null : Math.min(da[3], da[4])) : da[2];
if (_ === "G") return da[5];
return null;
}
function n(_, $, aa) {
var ba = i.secoes.indexOf(Number(aa)), ca = j.secoes.indexOf(Number(aa)), da = i.colunas.indexOf(_), ea = da * 2 + (Number($) === 3 ? 1 : 0);
if (da < 0) return null;
if (ba >= 0) return i.dados[ba][ea];
if (ca >= 0) { var fa = j.dados[ca][ea]; return fa == null ? null : fa; }
return null;
}
var o = { item: "Tabela 40", fonte: f.NBR, conferido: "imagem PDF p. 114 (norma p. 106)", referencia_C: 30,
pvc: [[10, 1.22], [15, 1.17], [20, 1.12], [25, 1.06], [30, 1.00], [35, 0.94], [40, 0.87], [45, 0.79], [50, 0.71], [55, 0.61], [60, 0.50]] };
function p(_) {
var $ = Number(_); if (!isFinite($)) $ = 30;
for (var aa = 0; aa < o.pvc.length; aa++) if (o.pvc[aa][0] >= $ - 1e-9) return o.pvc[aa][1];
return null;
}
var q = { item: "Tabela 42, referência 1", fonte: f.NBR, conferido: "imagem PDF p. 116 (norma p. 108)",
feixe: [[1, 1.00], [2, 0.80], [3, 0.70], [4, 0.65], [5, 0.60], [6, 0.57], [7, 0.54], [8, 0.52], [11, 0.50], [15, 0.45], [19, 0.41], [Infinity, 0.38]] };
function r(_) {
var $ = Math.max(1, Math.round(Number(_) || 1));
for (var aa = 0; aa < q.feixe.length; aa++) if ($ <= q.feixe[aa][0]) return q.feixe[aa][1];
return q.feixe[q.feixe.length - 1][1];
}
var s = 0.30;
var t = { item: "Tabela 46", fonte: f.NBR, conferido: "imagem PDF p. 120 (norma p. 112)",
monofasico2: 2, monofasico3: 2, duasFasesSemNeutro: 2, duasFasesComNeutro: 3, trifasicoSemNeutro: 3, trifasicoComNeutro: "3 ou 4 (6.2.5.6.1)" };
var u = { item: "Tabela 47", fonte: f.NBR, conferido: "imagem PDF p. 121 (norma p. 113)", iluminacao: 1.5, forca: 2.5, sinal: 0.5,
nota: "instalações fixas, condutores e cabos isolados de cobre; nota 2: circuitos de tomadas são circuitos de força; nota 1: mínimos por razões mecânicas" };
var v = { item: "Tabela 58", fonte: f.NBR, conferido: "imagem PDF p. 158 (norma p. 150)" };
var w = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
function x(_) {
_ = Number(_); if (_ <= 16) return _; if (_ <= 35) return 16;
var $ = _ / 2; for (var aa = 0; aa < w.length; aa++) if (w[aa] >= $ - 1e-9) return w[aa];
return $;
}
var y = { item: "6.5.4.7 / Tabela 59", fonte: f.NBR, conferido: "imagem PDF p. 165 (norma p. 157)" };
function z(_) { _ = Number(_) || 0; return _ <= 6 ? 2 : (_ <= 12 ? 3 : (_ <= 30 ? 4 : Math.ceil(0.15 * _))); }
var A = { item: "6.2.7.1 c) e 6.2.7.2", fonte: f.NBR, entregaSecundaria_pct: 5, trafoProprio_pct: 7, terminal_pct: 4,
texto: "5 % a partir do ponto de entrega com fornecimento em tensão secundária (6.2.7.1 c); em nenhum caso mais de 4 % no circuito terminal (6.2.7.2); calculada com a corrente de projeto (6.2.7.4)" };
var B = { item: "6.2.11.1.6 e 6.2.11.1.7", fonte: f.NBR,
taxa_pct: { 1: 53, 2: 31, 3: 40 }, trechoInterno_m: 15, trechoExterno_m: 30, reducaoPorCurva_m: 3, curvasMax: 3,
texto: "taxa de ocupação ≤ 53 % (1 condutor), 31 % (2), 40 % (3 ou mais) — a); trecho contínuo sem caixa ≤ 15 m interno / 30 m externo, menos 3 m por curva de 90° — b); no máximo 3 curvas de 90° entre caixas (6.2.11.1.7); caixa em toda emenda/derivação (6.2.11.1.9 b, 6.2.11.1.11)" };
var C = { item: "5.3.4.1", fonte: f.NBR, conferido: "imagem PDF p. 71 (norma p. 63)", texto: "a) IB ≤ In ≤ Iz; b) I2 ≤ 1,45 Iz",
i2: { valor: 1.45, nivel: "S", fonte: "IEC 60898-1 / NBR NM 60898 (norma do produto): corrente convencional de atuação I2 = 1,45 In em 1 h, a 30 °C — lido em fonte secundária (Schneider Electric, FAQ FA369327, disjuntor Acti 9 iC60, 20/11/2026); com ele, a condição b) se reduz a In ≤ Iz" } };
var D = { item: "5.1.3.2.2", fonte: f.NBR,
casos: {
a: "circuitos que sirvam a pontos de utilização em locais contendo banheira ou chuveiro (ver 9.1)",
b: "circuitos que alimentem tomadas em áreas externas à edificação",
c: "circuitos de tomadas em áreas internas que possam alimentar equipamentos no exterior",
d: "em habitação, circuitos que sirvam a pontos em cozinhas, copas-cozinhas, lavanderias, áreas de serviço, garagens e demais dependências molhadas ou sujeitas a lavagens",
e: "em edificação não residencial, circuitos que sirvam a pontos de tomada em cozinhas, copas-cozinhas, lavanderias, áreas de serviço, garagens e áreas internas molhadas ou sujeitas a lavagens"
},
nota1_tomadaAte_A: 32, nota3_luzAltura_m: 2.50,
notas: "nota 1: para tomadas, vale até 32 A; nota 3: na alínea d) admite-se excluir os pontos de iluminação a 2,50 m ou mais" };
var E = { item: "5.4.2.1.1, 6.3.5.2.1 e Tabela 49", fonte: f.NBR, conferido: "Tabela 49 na imagem PDF p. 141 (norma p. 133)",
quando: "linha de alimentação total ou parcialmente aérea em região AQ2 (mais de 25 dias de trovoada por ano) — a); ou região AQ3 — b)",
ucTNS: { faseNeutro: 1.1, fasePE: 1.1, neutroPE: 1.0, base: "Uo (fase-neutro)" },
inMin_kA: 5, inNPE_mono_kA: 10, inNPE_tri_kA: 20,
onde: "junto ao ponto de entrada ou no quadro de distribuição principal o mais próximo possível dele (6.3.5.2.1 a)" };
var F = { fonte: f.NBR,
luzTomadaSeparados: "4.2.5.5 — circuitos terminais distintos para iluminação e para tomadas",
equilibrio: "4.2.5.6 — cargas distribuídas entre as fases com o maior equilíbrio possível",
exclusivo10A: "9.5.3.1 — ponto para equipamento com corrente nominal superior a 10 A constitui circuito independente",
cozinhaServico: "9.5.3.2 — tomadas de cozinhas, copas, áreas de serviço, lavanderias e análogos em circuitos exclusivos dessas tomadas",
excecaoHabitacao: "9.5.3.3 — em habitação, luz + tomadas num circuito comum só com IB ≤ 16 A e sem concentrar toda a luz ou todas as tomadas num só (o motor NÃO usa a exceção)",
multipolar: "9.5.4 — o dispositivo de proteção secciona todas as fases (multipolar no circuito de duas fases)",
cores: "6.1.5.3 — neutro azul-claro; PE verde-amarelo ou verde; fase qualquer outra cor (não só amarelo)",
excecao16A: 16 };
var G = { fonte: f.SIL, url: "docs/eletrica/pesquisa (endereço público do documento; fora do pacote — test-privacidade)", nivel: "A",
mm: { 1.5: 2.9, 2.5: 3.4, 4: 4.0, 6: 4.5, 10: 5.9, 16: 7.0, 25: 8.8, 35: 9.9, 50: 11.8, 70: 13.7, 95: 16.2 } };
var H = { fonte: f.PLASTUBOS, url: "docs/eletrica/pesquisa (endereço público do documento; fora do pacote — test-privacidade)", nivel: "A",
dn: {
1.5: [20, 20, 20, 20, 25, 25, 25, 25, 32],
2.5: [20, 20, 20, 25, 25, 25, 32, 32, 32],
4: [20, 25, 25, 25, 25, 32, 32, 32, 32],
6: [20, 25, 25, 25, 32, 32, 32, 32, null],
10: [20, 32, 32, 32, 32, null, null, null, null],
16: [20, 32, 32, null, null, null, null, null, null]
},
regra: "mais de uma seção no mesmo eletroduto: todos contados como a MAIOR seção (critério RA conservador — a ficha só traz seção única)" };
function I(_, $) {
var aa = H.dn[Number($)], ba = Math.round(Number(_));
if (!aa || !(ba >= 1)) return null;
return ba > aa.length ? null : aa[ba - 1];
}
var J = { fonte: f.LAPP, url: "docs/eletrica/pesquisa (endereço público do documento; fora do pacote — test-privacidade)", nivel: "A",
r20: { 1.5: 13.3, 2.5: 7.98, 4: 4.95, 6: 3.30, 10: 1.91, 16: 1.21, 25: 0.780, 35: 0.554, 50: 0.386, 70: 0.272, 95: 0.206, 120: 0.161, 150: 0.129, 185: 0.106, 240: 0.0801, 300: 0.0641 },
r20c2: { 1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83, 16: 1.15, 25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268, 95: 0.193, 120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754, 300: 0.0601 },
alfa: { valor: 0.00393, nivel: "S", fonte: "cobre recozido: α20 = 0,00393 /°C (IEC 60228, Anexo B — fator 254,5/(234,5 + t)), lido em fonte secundária (mycableengineering.com, \"Conductor resistance\", 20/11/2026)" },
tCondutor: 70 };
function K(_) { var $ = J.r20[Number(_)]; return $ == null ? null : $ * (1 + J.alfa.valor * (J.tCondutor - 20)); }
function L(_) {
var $ = J.r20[Number(_)], aa = J.r20c2[Number(_)]; if ($ == null || aa == null) return null;
return { min20: Math.min($, aa), max70: Math.max($, aa) * (1 + J.alfa.valor * (J.tCondutor - 20)) };
}
var M = { fonte: f.SINAPI,
cabo: { 1.5: "91924", 2.5: "91926", 4: "91928", 6: "91930", 10: "91932", 16: "91934" },
cabo1kv: { 1.5: "91925", 2.5: "91927", 4: "91929", 6: "91931", 10: "91933", 16: "91935", 25: "92984", 35: "92986", 50: "92988", 70: "92990", 95: "92992" },
disjuntor: {
1: { 10: "93653", 16: "93654", 20: "93655", 25: "93656", 32: "93657", 40: "93658", 50: "93659" },
2: { 10: "93660", 16: "93661", 20: "93662", 25: "93663", 32: "93664", 40: "93665", 50: "93666" },
3: { 10: "93667", 16: "93668", 20: "93669", 25: "93670", 32: "93671", 40: "93672", 50: "93673", 63: "106020" }
},
dr: { 2: { 25: "93674", 40: "93675", 63: "106030" }, 4: { 25: "93676", 40: "97711" } },
dps: "106027",
quadro: [
[3, "pvc", "embutir", "", "101877"], [6, "pvc", "embutir", "", "101876"], [12, "aco", "embutir", "100A", "101875"], [18, "aco", "embutir", "100A", "101883"],
[24, "aco", "embutir", "100A", "101879"], [28, "aco", "embutir", "100A", "106021"], [30, "aco", "embutir", "150A", "101880"], [36, "aco", "embutir", "100A", "106022"],
[40, "aco", "embutir", "100A", "101881"], [48, "aco", "embutir", "100A", "106023"]
] };
var N = [
[63, "106020", "DISJUNTOR TRIPOLAR DIN 63A", 3, 63],
[100, "101894", "DISJUNTOR TRIPOLAR TIPO NEMA, CORRENTE NOMINAL DE 60 ATÉ 100A", 3, 60],
[125, "101895", "DISJUNTOR TERMOMAGNÉTICO TRIPOLAR, CORRENTE NOMINAL DE 125A", 3, 125],
[200, "101896", "DISJUNTOR TERMOMAGNÉTICO TRIPOLAR, CORRENTE NOMINAL DE 200A", 3, 200],
[250, "101897", "DISJUNTOR TERMOMAGNÉTICO TRIPOLAR, CORRENTE NOMINAL DE 250A", 3, 250]
];
var O = [10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250];
var P = { 25: "92984", 35: "92986", 50: "92988", 70: "92990", 95: "92992" };
var Q = { 32: "91872", 40: "91873", 50: "93008", 60: "93009", 75: "93010" };
function R(_, $) {
var aa = Number(_), ba = Number($), ca = (M.disjuntor[aa] || {})[ba];
if (ca) return { codigo: ca, provisorio: false };
for (var da = 0; da < N.length; da++) {
var ea = N[da]; if (ba > ea[0] + 1e-9) continue;
var fa = aa === ea[3] && ba >= ea[4] - 1e-9;
return { codigo: ea[1], provisorio: !fa, motivo: fa ? "" : "provisório — cotar com o fornecedor: a SINAPI MG 06/2026 não tem o disjuntor " + aa + "P " + ba + " A; orçado pelo de maior preço que o cobre (" + ea[1] + " " + ea[2] + ")" };
}
return null;
}
var S = [10, 16, 20, 25, 32, 40, 50];
var T = [25, 40, 63];
var U = [1.5, 2.5, 4, 6, 10, 16];
var V = { fonte: f.CEMIG, url: "docs/eletrica/pesquisa (endereço público do documento; fora do pacote — test-privacidade)",
tipos: {
A: { item: "4.5.1.1", fios: 2, fases: 1, ate_kW: 8, texto: "2 fios (F-N, 127 V), carga instalada até 8 kW, sem motor monofásico > 2 cv nem solda > 2 kVA" },
B: { item: "4.5.1.2", fios: 3, fases: 2, ate_kW: 16, texto: "3 fios (2F-N), até 16 kW" },
C: { item: "4.5.1.3", fios: 4, fases: 3, ate_kW: 75, demandaAte_kVA: 75, texto: "4 fios (3F-N), 16,1 a 75,0 kW e demanda provável até 75 kVA" }
},
tabela1: { item: "Tabela 1 (p. 61)", base: "carga instalada (kW)", dados: [["A1", 0, 8, 2, 1, 63, 16, 32, 25, 10, 1, 16], ["B1", 8.1, 16, 3, 2, 63, 16, 32, 25, 10, 1, 16]] },
tabela2: { item: "Tabela 2 (p. 62)", base: "demanda provável (kVA)", dados: [["C1", 0, 24.0, 4, 3, 63, 16, 32, 25, 10, 2, 16], ["C2", 24.1, 30.5, 4, 3, 80, 25, 40, 32, 10, 2, 16], ["C3", 30.6, 38.1, 4, 3, 100, 35, 40, 32, 10, 2, 16],
["C4", 38.2, 47.6, 4, 3, 125, 50, 50, 40, 10, 2, 25], ["C5", 47.7, 57.1, 4, 3, 150, 70, 60, 50, 10, 3, 35], ["C6", 57.2, 75.0, 4, 3, 200, 95, 75, 65, 10, 3, 35]] },
tabela10: { item: "Tabela 10 (p. 72)", dados: [[1, 0.86], [2, 0.81], [3, 0.76], [4, 0.72], [5, 0.68], [6, 0.64], [7, 0.60], [8, 0.57], [9, 0.54], [10, 0.52], [Infinity, 0.45]],
nota: "tomadas e lâmpadas de descarga: kVA = kW / 0,92" },
tabela12: { item: "Tabela 12 (p. 74)", dados: [[1, 0.80, 1.00], [2, 0.75, 1.00], [3, 0.70, 0.80], [4, 0.66, 0.65], [5, 0.62, 0.55], [6, 0.59, 0.50], [7, 0.56, 0.45], [8, 0.53, 0.43], [9, 0.51, 0.40], [10, 0.49, 0.36], [11, 0.47, 0.35], [12, 0.45, 0.34]],
nota: "fornos e fogões: coluna até 3,5 kW / acima de 3,5 kW; kW = kVA" },
tabela13: { item: "Tabela 13 (p. 75)", dados: [[1, 100], [2, 92], [3, 84], [4, 76], [5, 70], [6, 65], [7, 60], [8, 57], [9, 54], [10, 52], [11, 49], [12, 48], [13, 46], [14, 45], [15, 44], [16, 43], [17, 42], [18, 41], [19, 40], [20, 40], [21, 39], [22, 39], [23, 39], [24, 38], [25, 38], [30, 37], [40, 36], [50, 35], [60, 34], [Infinity, 33]],
nota: "aplicada à carga de cada grupo separadamente; aquecimento: kW = kVA; demais: kVA = kW / 0,92" },
demanda: { item: "8.2.3 (pp. 56-57)", formula: "D = a + b + c + d + e + f (kVA)",
termos: "a iluminação e tomadas (Tabela 10); b aparelhos por grupo (Tabela 13; b3 fornos e fogões pela Tabela 12): b1 chuveiros, torneiras e cafeteiras; b2 aquecedores de água; b3 fornos, fogões e grill; b4 lavar/secar roupa, lava-louças e ferro; b5 demais; c condicionadores de ar (Tabela 13); d motores (Tabelas 14 e 15)" }
};
function W(_) { var $ = V.tabela10.dados; for (var aa = 0; aa < $.length; aa++) if (_ <= $[aa][0] + 1e-9) return $[aa][1]; return $[$.length - 1][1]; }
function X(_) { var $ = V.tabela13.dados; for (var aa = 0; aa < $.length; aa++) if (_ <= $[aa][0]) return $[aa][1] / 100; return 0.33; }
function Y(_, $) { var aa = V.tabela12.dados, ba = Math.max(1, Math.min(12, Math.round(_))); return aa[ba - 1][$ ? 2 : 1]; }
var Z = {
NORMA: d, CIT: c, FONTES: f, n5410: e,
AGRUP30: s, T33: g, ORDEM_METODO: h, T36: i, T40: o, T42: q, T46: t, T47: u, T58: v, T59: y,
QUEDA: A, ELETRODUTO: B, COORD: C, DR: D, DPS: E, DIVISAO: F,
DIAMETRO_CABO: G, OCUPACAO: H, RESISTENCIA: J, SINAPI: M, CEMIG: V,
DISJUNTORES_A: S, DR_A: T, SECOES: U, SECOES_PADRAO: w, GERAL_A: O, DISJ_MAIOR: N, CABO_MAIOR: P,
ELETRODUTO_ALIM: Q, disjuntorCodigo: R,
iz: n, izEFG: m, T38: l, T36X: j, T38X: k, fatorTemperatura: p, fatorAgrupamento: r, secaoPE: x, reserva: z,
dnMinimo: I, r70: K, rCurto: L, fdTabela10: W, fdTabela12: Y, fdTabela13: X, arr: b
};
a.EleTabelas = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
