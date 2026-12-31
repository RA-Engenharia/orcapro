/*RA:2df41317874bb0127050088cea0a0e47:c2215bba01d1b3cd7d51a954f0946646*/
(function (a) {
"use strict";
function b(na, oa) { if (a[na]) return a[na]; if (typeof require === "function") { try { return require(oa); } catch (pa) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js"), e = b("EleFamilias3", "./elefamilias3.js"),
f = b("EleTerminais", "./eleterminais.js"), g = b("EleFiacao3D", "./elefiacao3d.js");
var h = e.util.P, i = e.util.comuns, j = e.util.familia, k = e.util.soMaterial;
function l(na) { return String(na).replace(".", ","); }
function m(na) { return String(na).replace(/[.,\/ ]/g, "_").toLowerCase(); }
function n(na, oa, pa, qa, ra, sa) { var ta = h(na, oa, pa, qa, ra, "instancia"); if (sa) ta.opcoes = sa; return ta; }
function o(na, oa, pa) {
var qa = i(na, oa);
qa.forEach(function (ra) { if (ra.nome === "Altura_montagem") ra.descricao = "Altura em que a peça fica, a partir do nível do piso"; if (ra.nome === "Nivel_fonte") ra.valor = "primaria-lida"; });
return qa.concat([h("Preco_pendente", "texto", pa || "", "Catálogo e preço", "Por que a peça sai sem preço")]);
}
function p() { return h("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a ficha lida não traz o peso"); }
var q = "ABNT NBR 5410, 6.2.8 (conexões: continuidade durável, escolha pela seção, crimpagem com ferramenta adequada)",
r = "ABNT NBR 5410, 6.1.5.2 (linhas identificáveis) e 6.5.4.9 (correspondência entre componente e circuito, legível e indelével)";
function s(na) { return h("Norma", "texto", na, "Propriedades físicas"); }
function t(na) { return { id: "peca", nome: na.nome, forma: "gerada", gerador: na.gerador, x: "0", y: "Altura_montagem", z: "0", material: na.material, p: na.p, env: { x: "0", y: "0", z: "0", dx: na.dx, dy: na.dy, dz: na.dz } }; }
var u = ["fase", "neutro", "terra", "retorno"];
function v() { return n("Condutor", "texto", "fase", "Elétrica", "Cor da capa do cabo: fase vermelho, neutro azul-claro, terra verde, retorno preto (a NBR 5410, 6.1.5.3, fixa a do neutro e a do terra)", u); }
var w = Object.keys(f.SIMPLES).map(Number).sort(function (na, oa) { return na - oa; });
function x(na) { return Math.round(g.diametroCabo(na).mm * 100) / 100; }
function y(na) { var oa = String(x(w[w.length - 1])), pa; for (pa = w.length - 2; pa >= 0; pa--) oa = "se(" + na + " <= " + w[pa] + "; " + x(w[pa]) + "; " + oa + ")"; return oa; }
var z = "Crimper, catálogo 2025, p. 15 (comprimento, tubo e código); Ø do tubo e da luva: Enel PM-Br 770.01.1, ABB/T&B (DIN 46228-4) e Arvi 2024",
A = "Crimper, catálogo 2025, p. 16 (comprimento, tubo e código); Ø do tubo e luva oval: American Electrical",
B = "a SINAPI não tem insumo nem composição de terminal tubular: cotar";
function C(na, oa) { return { Secao: na.secao, Comprimento_mm: na.L, Tubo_mm: na.tubo, Diam_tubo_mm: na.d, Material_luva: na.material, Cor_luva: na.cor, Peca_catalogo: na.codigo, Diam_cabo_mm: x(na.secao), Fonte: oa }; }
function D(na) {
return [h("Secao", "numero", 2.5, "Elétrica", "Seção do condutor (mm²)"), h("Comprimento_mm", "numero", 14, "Dimensões", "Comprimento total (mm)"), h("Tubo_mm", "numero", 8, "Dimensões", "Comprimento da ponta metálica que entra no borne (mm)"),
h("Diam_tubo_mm", "numero", 2.6, "Dimensões", "Diâmetro externo do tubo (mm)")].concat(na).concat([
h("Cor_luva", "texto", "azul", "Elétrica", "Cor da luva pela seção (DIN 46228-4)"), h("Material_luva", "texto", "terminal azul", "Propriedades físicas"),
h("Diam_cabo_mm", "numero", 3.4, "Dimensões", "Diâmetro externo do cabo isolado 750 V dessa seção (mm)"),
n("Com_cabo", "simnao", false, "Construção", "Mostra 40 mm de cabo entrando no terminal"), v(), s(q)]);
}
var E = j({
id: "ele-terminal-tubular", nome: "Terminal tubular (ilhós) para cabo flexível", ifc: "IFCCABLEFITTING",
descricao: "Terminal tubular de cobre estanhado com luva isolante na cor da seção (DIN 46228-4), para a ponta do cabo flexível antes de prender no borne do disjuntor, do DR ou do DPS. Um tipo por seção, de 0,5 a 50 mm², no comprimento curto.",
parametros: D([h("Diam_luva_mm", "numero", 4.2, "Dimensões", "Diâmetro externo da luva (mm)")]).concat(o(p(), "Espessura da parede do tubo e conicidade da luva: proporção da foto", B)),
tipos: Object.keys(f.SIMPLES).map(Number).sort(function (na, oa) { return na - oa; }).map(function (na) {
var oa = f.tubular(na), pa = C(oa, z); pa.Diam_luva_mm = oa.D;
return { id: "s" + m(na), nome: l(na) + " mm² (luva " + oa.cor + ", " + oa.codigo + ")", valores: pa };
}),
solidos: [t({ nome: "Terminal tubular", gerador: "ele_term_tubular", material: "Material_luva", p: { sec: "Secao", L: "Comprimento_mm", tubo: "Tubo_mm", d: "Diam_tubo_mm", D: "Diam_luva_mm", cab: "se(Com_cabo; 1; 0)", dc: "Diam_cabo_mm", cond: "@Condutor" },
dx: "Comprimento_mm/1000", dy: "Diam_luva_mm/1000", dz: "Diam_luva_mm/1000" })]
});
var F = j({
id: "ele-terminal-tubular-duplo", nome: "Terminal tubular duplo (dois cabos no mesmo borne)", ifc: "IFCCABLEFITTING",
descricao: "Terminal tubular duplo, com luva oval para dois cabos da mesma seção e um só tubo no borne. Um tipo por seção, de 2 × 1,5 a 2 × 16 mm².",
parametros: D([h("Luva_menor_mm", "numero", 4, "Dimensões", "Luva oval: largura menor (mm)"), h("Luva_maior_mm", "numero", 7.5, "Dimensões", "Luva oval: largura maior (mm)")]).concat(o(p(), "Espessura da parede e formato do oval: proporção da foto", B)),
tipos: Object.keys(f.DUPLO).map(Number).sort(function (na, oa) { return na - oa; }).map(function (na) {
var oa = f.duplo(na), pa = C(oa, A); pa.Luva_menor_mm = oa.a; pa.Luva_maior_mm = oa.b;
return { id: "d" + m(na), nome: "2 × " + l(na) + " mm² (luva " + oa.cor + ", " + oa.codigo + ")", valores: pa };
}),
solidos: [t({ nome: "Terminal tubular duplo", gerador: "ele_term_duplo", material: "Material_luva", p: { sec: "Secao", L: "Comprimento_mm", tubo: "Tubo_mm", d: "Diam_tubo_mm", a: "Luva_menor_mm", b: "Luva_maior_mm", cab: "se(Com_cabo; 1; 0)", dc: "Diam_cabo_mm", cond: "@Condutor" },
dx: "Comprimento_mm/1000", dy: "Luva_menor_mm/1000", dz: "Luva_maior_mm/1000" })]
});
var G = [["AT7201", "2,5", "M5", 21, 9, 5.4, 2.4, 4, "1570", 1.32], ["AT7210", "4", "M5", 27, 10, 5.4, 3.6, 5.6, "1571", 1.71], ["AT7211", "6", "M6", 29, 13, 7, 3.6, 5.6, "1573", 2.04],
["AT7217", "10", "M6", 29, 10, 7, 5, 7, "1574", 2.21], ["AT7218", "10", "M8", 32, 14, 9, 5, 7], ["AT7223", "16", "M6", 37, 11, 7, 6, 8, "1575", 2.62], ["AT7224", "16", "M8", 37, 14, 9, 6, 8],
["AT7228", "25", "M6", 40, 13, 7, 6.8, 8.8], ["AT7229", "25", "M8", 40, 13, 9, 6.8, 8.8, "1576", 3.63], ["AT7233", "35", "M6", 42, 15, 7, 8, 10], ["AT7234", "35", "M8", 42, 15, 9, 8, 10, "1577", 4.09],
["AT7246", "50", "M8", 49, 19, 9, 10, 13, "1578", 7.09]];
var H = "ATENÇÃO: as composições SINAPI de disjuntor, DR e DPS já trazem o terminal de compressão. Se o orçamento usar essas composições, não some este terminal de novo.";
var I = j({
id: "ele-terminal-olhal", nome: "Terminal olhal de compressão (cobre estanhado)", ifc: "IFCCABLEFITTING",
descricao: "Terminal de cobre estanhado a compressão, um furo e uma compressão, para parafuso de fixação. Um tipo por seção e parafuso. " + H,
parametros: [h("Secao_cabo", "texto", "2,5", "Elétrica", "Seção do cabo (mm²)"), h("Parafuso", "texto", "M5", "Elétrica", "Parafuso de fixação"), h("Comprimento_mm", "numero", 21, "Dimensões", "Comprimento total (mm)"), h("Largura_mm", "numero", 9, "Dimensões", "Largura da língua (mm)"),
h("Furo_mm", "numero", 5.4, "Dimensões", "Diâmetro do furo (mm)"), h("Barril_int_mm", "numero", 2.4, "Dimensões", "Diâmetro interno do barril (mm)"), h("Barril_ext_mm", "numero", 4, "Dimensões", "Diâmetro externo do barril (mm)"), s(q)]
.concat(o(p(), "Comprimento do barril, pescoço e espessura da língua: proporção da foto (a ficha cota comprimento, largura, furo e os diâmetros do barril)")),
tipos: G.map(function (na) {
var oa = { Secao_cabo: na[1], Parafuso: na[2], Comprimento_mm: na[3], Largura_mm: na[4], Furo_mm: na[5], Barril_int_mm: na[6], Barril_ext_mm: na[7], Peca_catalogo: na[0], Fonte: "Crimper, catálogo 2025, p. 18, " + na[0] };
if (na[8]) { k(oa, na[8], na[9], na[0]); } else oa.Preco_pendente = "a SINAPI não tem insumo de " + na[1] + " mm² para parafuso " + na[2] + ": cotar";
return { id: na[0].toLowerCase(), nome: na[1] + " mm², parafuso " + na[2] + " (" + na[0] + ")", valores: oa };
}),
solidos: [t({ nome: "Terminal olhal", gerador: "ele_term_olhal", material: "cobre estanhado", p: { L: "Comprimento_mm", W: "Largura_mm", F: "Furo_mm", De: "Barril_ext_mm", Di: "Barril_int_mm" },
dx: "Comprimento_mm/1000", dy: "Barril_ext_mm/1000", dz: "Largura_mm/1000" })]
});
var J = { "0,25 a 1,6": ["vermelho", 4, 0.8, 1.9], "1,3 a 2,6": ["azul", 4.6, 0.8, 2.3], "2,7 a 6,6": ["amarelo", 6.5, 1, 2.8], "10": ["vermelho", 8.2, 1.2, 4.5], "16": ["azul", 9.8, 1.4, 0], "25": ["amarelo", 12, 1.6, 0], "35": ["vermelho", 13.5, 1.8, 0], "50": ["vermelho", 15.5, 2, 0] };
var K = { M3: 3.2, M4: 4.3, M5: 5.3, M6: 6.4, M8: 8.4 };
function L(na) {
return j({
id: na.id, nome: na.nome, ifc: "IFCCABLEFITTING", descricao: na.descricao,
parametros: [h("Secao_cabo", "texto", "1,3 a 2,6", "Elétrica", "Faixa de seção do cabo (mm²)"), h("Comprimento_mm", "numero", 19.9, "Dimensões", "Comprimento total (mm)"), h("Cor_luva", "texto", "azul", "Elétrica", "Cor da luva, pela ficha"),
h("Material_luva", "texto", "terminal azul", "Propriedades físicas"), h("Diam_luva_mm", "numero", 4.6, "Dimensões", "Diâmetro externo da luva (mm)"), s(q)].concat(na.params).concat(o(p(), na.cotas, "a SINAPI não tem insumo de terminal pré-isolado: cotar")),
tipos: na.tipos,
solidos: [t({ nome: na.nome, gerador: na.gerador, material: "Material_luva", p: na.p, dx: "Comprimento_mm/1000", dy: "Diam_luva_mm/1000", dz: na.dz })]
});
}
function M(na, oa, pa, qa) { var ra = J[na]; return { Secao_cabo: na, Comprimento_mm: oa, Cor_luva: ra[0], Material_luva: "terminal " + ra[0], Diam_luva_mm: ra[1], Peca_catalogo: pa, Fonte: "Crimper, catálogo 2025, p. " + qa + ", " + pa }; }
var N = ["Parafuso", "Largura_mm", "Furo_mm", "Espessura_mm"];
function O(na) { return [h("Parafuso", "texto", "M5", "Elétrica", "Parafuso de fixação"), h("Largura_mm", "numero", 7.9, "Dimensões", "Largura da língua (mm)"), h("Furo_mm", "numero", 5.3, "Dimensões", na), h("Espessura_mm", "numero", 0.8, "Dimensões", "Espessura da língua (mm)")]; }
function P(na, oa, pa) { var qa = M(na, oa[3], oa[0], pa); qa[N[0]] = oa[1]; qa[N[1]] = oa[2]; qa[N[2]] = K[oa[1]]; qa[N[3]] = J[na][2]; return { id: oa[0].toLowerCase().replace(/-/g, "_"), nome: na + " mm², parafuso " + oa[1] + " (" + oa[0] + ")", valores: qa }; }
var Q = { "0,25 a 1,6": [["AN2419-C", "M4", 7.9, 20.2], ["AN2420-C", "M5", 7.9, 20.2]], "2,7 a 6,6": [["AN2449", "M4", 9.45, 26.4], ["AN2451", "M6", 13.2, 32.5]],
"10": [["AN3200", "M4", 9.7, 31.5], ["AN3202", "M5", 9.7, 31.5], ["AN3204", "M6", 9.7, 31.5], ["AN3206", "M8", 15.1, 38]], "16": [["AN3212", "M5", 12, 38.5], ["AN3213", "M6", 12, 38.5], ["AN3214", "M8", 16.1, 41]],
"25": [["AN3223", "M6", 14.4, 42], ["AN3224", "M8", 16.9, 43]], "35": [["AN3233", "M6", 15.4, 48], ["AN3235", "M8", 17.9, 49]], "50": [["AN3243", "M8", 22.6, 64]] };
var R = { "0,25 a 1,6": [["FR2462-C", "M3", 6.4, 19.9], ["FR2464-C", "M4", 6.4, 19.9], ["FR2466-C", "M5", 7.9, 19.9]], "1,3 a 2,6": [["FR2477-C", "M3", 6.4, 19.9], ["FR2479-C", "M4", 6.4, 19.9], ["FR2481-C", "M5", 7.9, 19.9]],
"2,7 a 6,6": [["FR2492", "M4", 7.9, 26.7], ["FR2493", "M5", 7.9, 26.7], ["FR2496", "M6", 12.9, 32.5]], "10": [["FR2504", "M5", 13, 34.5], ["FR2505", "M6", 13, 34.5]] };
function S(na, oa) { var pa = []; ["0,25 a 1,6", "1,3 a 2,6", "2,7 a 6,6", "10", "16", "25", "35", "50"].forEach(function (qa) { (na[qa] || []).forEach(function (ra) { pa.push(P(qa, ra, oa)); }); }); return pa; }
var T = L({
id: "ele-terminal-anel", nome: "Terminal olhal pré-isolado (anel)", gerador: "ele_term_anel",
descricao: "Terminal pré-isolado em anel, para cabo flexível preso por parafuso. A cor da luva é a da tabela do fabricante para cada faixa de seção.",
params: O("Diâmetro do furo (mm)"), cotas: "Diâmetro e comprimento da luva, espessura da língua e folga do furo: proporção da foto (a ficha dá parafuso, largura e comprimento total)",
tipos: S(Q, 4), p: { L: "Comprimento_mm", W: "Largura_mm", dp: "Furo_mm", D: "Diam_luva_mm", th: "Espessura_mm" }, dz: "max(Largura_mm; Diam_luva_mm)/1000"
});
var U = L({
id: "ele-terminal-forquilha", nome: "Terminal forquilha pré-isolado", gerador: "ele_term_forquilha",
descricao: "Terminal pré-isolado em forquilha: entra no parafuso sem soltá-lo por inteiro.",
params: O("Vão da forquilha (mm)"), cotas: "Diâmetro e comprimento da luva, vão, espessura da língua: proporção da foto (a ficha dá parafuso, largura e comprimento total)",
tipos: S(R, 5), p: { L: "Comprimento_mm", W: "Largura_mm", dp: "Furo_mm", D: "Diam_luva_mm", th: "Espessura_mm" }, dz: "max(Largura_mm; Diam_luva_mm)/1000"
});
var V = [["PI2685", "0,25 a 1,6", 22.3, 10.2, 1], ["PI2686", "0,25 a 1,6", 19.2, 8, 1], ["PI2687", "1,3 a 2,6", 22.3, 10.2, 0], ["PI2688", "1,3 a 2,6", 19.2, 8, 0], ["PI2689", "2,7 a 6,6", 26.9, 10.2, 1], ["PI2701", "10", 28.9, 10.9, 1]];
var W = L({
id: "ele-terminal-pino", nome: "Terminal pino pré-isolado", gerador: "ele_term_pino",
descricao: "Terminal pré-isolado em pino, para borne de aperto por gaiola ou parafuso.",
params: [h("Pino_mm", "numero", 10.2, "Dimensões", "Comprimento do pino (mm)"), h("Diam_pino_mm", "numero", 1.9, "Dimensões", "Diâmetro do pino (mm)")],
cotas: "Diâmetro do pino, diâmetro da luva e, nos códigos PI2687 e PI2688, o comprimento do pino: proporção (a ficha não traz)",
tipos: V.map(function (na) { var oa = M(na[1], na[2], na[0], 8); oa.Pino_mm = na[3]; oa.Diam_pino_mm = J[na[1]][3]; if (!na[4]) oa.Cotas_a_conferir = "comprimento do pino (a ficha não traz o X deste código), diâmetro do pino e da luva: proporção"; return { id: na[0].toLowerCase(), nome: na[1] + " mm², comprimento " + l(na[2]) + " mm (" + na[0] + ")", valores: oa }; }),
p: { L: "Comprimento_mm", X: "Pino_mm", dp: "Diam_pino_mm", D: "Diam_luva_mm" }, dz: "Diam_luva_mm/1000"
});
var X = Math.round((f.anilha(3).D - 3) * 1000) / 1000;
var Y = [1.5, 2.5, 6, 10, 35];
var Z = j({
id: "ele-anilha", nome: "Anilha de identificação de cabo (um anel por caractere)", ifc: "IFCCABLEFITTING",
descricao: "Anilhas de encaixe no cabo, uma por caractere, com o número do circuito gravado (e a fase, quando informada). Amarela com letra preta ou no código internacional de cores dos algarismos. Um tipo por faixa de cabo; a peça mostra um pedaço do cabo.",
parametros: [
h("Cabo_min_mm", "numero", 2, "Dimensões", "Menor diâmetro de cabo que a anilha aceita (mm)"), h("Cabo_max_mm", "numero", 5, "Dimensões", "Maior diâmetro de cabo que a anilha aceita (mm)"), h("Anel_mm", "numero", 3.6, "Dimensões", "Comprimento de cada anel no cabo (mm)"),
n("Secao", "numero", 2.5, "Elétrica", "Seção do cabo (mm²)"), n("Circuito", "texto", "1", "Texto", "Número do circuito: um anel para cada caractere"), n("Fase", "texto", "", "Texto", "Fase (A, B, C ou R, S, T), depois de um traço; vazio = sem"),
n("Cor", "texto", "amarela", "Construção", "Cor dos anéis", ["amarela", "código de cores"]), v(),
{ nome: "Diam_cabo_mm", tipoDado: "numero", escopo: "instancia", formula: y("Secao"), grupo: "Dimensões", descricao: "Diâmetro externo do cabo isolado 750 V dessa seção (mm)" },
{ nome: "Diam_anilha_mm", tipoDado: "numero", escopo: "instancia", formula: "Diam_cabo_mm + " + X, grupo: "Dimensões", descricao: "Diâmetro externo da anilha no cabo (mm)" },
s(r)
].concat(o(p(), "Diâmetro externo do anel (parede): medida de desenho, a ficha não traz; comprimento do pedaço de cabo é só ilustração", "a SINAPI não tem insumo de anilha: cotar")),
tipos: f.MHG.map(function (na, oa) {
return { id: m(na[0]), nome: na[0] + ", cabo de " + l(na[1]) + " a " + l(na[2]) + " mm de diâmetro", valores: { Cabo_min_mm: na[1], Cabo_max_mm: na[2], Anel_mm: na[3], Secao: Y[oa], Peca_catalogo: na[0], Fonte: "HellermannTyton, ficha da anilha MHG: faixa de diâmetro e comprimento" } };
}),
solidos: [t({ nome: "Anilha no cabo", gerador: "ele_anilha", material: "anilha amarela", p: { dc: "Diam_cabo_mm", D: "Diam_anilha_mm", l: "Anel_mm", sec: "Secao", dmin: "Cabo_min_mm", dmax: "Cabo_max_mm", circ: "@Circuito", fase: "@Fase", cores: "@Cor", cond: "@Condutor" },
dx: "0.03", dy: "Diam_anilha_mm/1000", dz: "Diam_anilha_mm/1000" })]
});
var _ = "HellermannTyton, ";
var $ = [];
[["CMS1", 2.2, 3, 1.5], ["CMS2", 3.6, 6, 4], ["CMS2/3", 6, 9.4, 16], ["CMS3", 7.8, 14.5, 25]].forEach(function (na) {
[[15, 9], [18, 11], [25, 15]].forEach(function (oa) {
$.push({ id: m(na[0]) + "_" + oa[0], nome: "Porta-etiqueta " + na[0] + " × " + oa[0] + " mm (cabo " + l(na[1]) + " a " + l(na[2]) + " mm)", valores: { Tipo_etiqueta: 0, Comprimento_mm: oa[0], Diam_min_mm: na[1], Diam_max_mm: na[2], Secao: na[3], Caracteres: oa[1], Peca_catalogo: na[0] + " " + oa[0], Fonte: _ + "catálogo de identificação, p. 23 (porta-etiqueta) e p. 24 (cartão)" } });
});
});
[["TAG63L", 25.4, 12.7, 33.7, 3.8, 7.6, 4], ["TAG9L", 25.4, 25.4, 57.2, 3.8, 8, 4], ["TAG52L", 50.8, 11.93, 33.8, 5.8, 11.6, 10], ["TAG2L", 12.7, 12.7, 36.5, 3.8, 7.6, 4]].forEach(function (na) {
$.push({ id: m(na[0]), nome: "Autolaminada " + na[0] + " " + l(na[1]) + " × " + l(na[2]) + " mm (cabo " + l(na[4]) + " a " + l(na[5]) + " mm)", valores: { Tipo_etiqueta: 1, Largura_mm: na[1], Altura_mm: na[2], Altura_total_mm: na[3], Diam_min_mm: na[4], Diam_max_mm: na[5], Secao: na[6], Peca_catalogo: na[0], Fonte: _ + "catálogo de identificação, p. 34" } });
});
$.push({ id: "bandeira_596_97003", nome: "Bandeira FlagTag 596-97003", valores: { Tipo_etiqueta: 2, Largura_mm: 25.4, Altura_mm: 28.5, Cinta_mm: 6.4, Secao: 6, Peca_catalogo: "596-97003", Fonte: _ + "ficha 596-97003: largura 25,4 e cauda 44,5 mm",
Cotas_a_conferir: "altura do painel (28,5) e largura da cauda (6,4): lidas no desenho da ficha na escala das medidas dela; a ficha não traz faixa de diâmetro" } });
[["TLFX32", 2, 3, 5, 1.5], ["TLFX64", 3.6, 4.7, 10, 4], ["TLFX95", 6.2, 7.5, 15, 16], ["TLFX127", 9, 10.6, 20, 35], ["TLFX190", 6.4, 19.1, 30, 50]].forEach(function (na) {
$.push({ id: m(na[0]), nome: "Termoencolhível impressa " + na[0] + " × " + na[3] + " mm", valores: { Tipo_etiqueta: 3, Comprimento_mm: na[3], Diam_min_mm: na[1], Diam_max_mm: na[2], Secao: na[4], Peca_catalogo: na[0], Fonte: _ + "catálogo de identificação, p. 25 (luva 3:1)",
Cotas_a_conferir: na[0] === "TLFX190" ? "faixa de cabo: a ficha não traz; usado o diâmetro contraído e o fornecido do tubo" : "parede encolhida desenhada um pouco mais grossa que os 0,17 mm da ficha" } });
});
[["IT18FL", 20.5, 9, 2.5, 1.5, 19, 110, 10], ["IT18R", 25, 8, 2.5, 6, 22, 100, 14], ["IT50R", 28, 12.9, 4.6, 9.5, 44.5, 203.2, 20], ["IT50L", 56, 12.8, 4.7, 19, 100, 390, 36]].forEach(function (na) {
$.push({ id: m(na[0]), nome: "Abraçadeira com placa " + na[0] + " " + l(na[1]) + " × " + l(na[2]) + " mm", valores: { Tipo_etiqueta: 4, Largura_mm: na[1], Altura_mm: na[2], Cinta_mm: na[3], Diam_min_mm: na[4], Diam_max_mm: na[5], Comprimento_mm: na[6], Diam_feixe_mm: na[7], Peca_catalogo: na[0], Fonte: _ + "catálogo geral 2024, abraçadeiras com placa " + na[0] } });
});
var aa = j({
id: "ele-etiqueta-cabo", nome: "Etiqueta de identificação de cabo e de feixe", ifc: "IFCCABLEFITTING",
descricao: "Identificação com texto: porta-etiqueta transparente com cartão, etiqueta autolaminada, bandeira, luva termoencolhível impressa e abraçadeira com placa (esta, para um feixe). O texto é de cada peça; se não couber, a letra diminui.",
parametros: [
h("Tipo_etiqueta", "inteiro", 0, "Construção", "Código do desenho: 0 porta-etiqueta · 1 autolaminada · 2 bandeira · 3 termoencolhível · 4 abraçadeira com placa"),
h("Comprimento_mm", "numero", 18, "Dimensões", "Comprimento no cabo (porta-etiqueta e termoencolhível) ou da cinta (abraçadeira) (mm)"), h("Largura_mm", "numero", 25.4, "Dimensões", "Largura da etiqueta ou da placa (mm)"), h("Altura_mm", "numero", 12.7, "Dimensões", "Altura impressa, do painel ou da placa (mm)"),
h("Altura_total_mm", "numero", 33.7, "Dimensões", "Altura total da autolaminada, com a parte transparente (mm)"), h("Cinta_mm", "numero", 2.5, "Dimensões", "Largura da cinta ou da cauda (mm)"),
h("Diam_min_mm", "numero", 0, "Dimensões", "Menor diâmetro de cabo ou feixe da ficha (0 = a ficha não traz)"), h("Diam_max_mm", "numero", 0, "Dimensões", "Maior diâmetro da ficha (0 = a ficha não traz)"), h("Caracteres", "numero", 0, "Texto", "Quantos caracteres cabem no cartão CMFS (porta-etiqueta)"),
n("Texto", "texto", "C1", "Texto", "O que vai escrito na peça"), n("Secao", "numero", 4, "Elétrica", "Seção do cabo (mm²)"), n("Diam_feixe_mm", "numero", 14, "Dimensões", "Diâmetro do feixe, na abraçadeira com placa (mm)"),
n("Cor_marcador", "texto", "branca", "Construção", "Cor do cartão, da luva ou da placa", ["branca", "amarela", "preta"]), v(),
{ nome: "Diam_cabo_mm", tipoDado: "numero", escopo: "instancia", formula: y("Secao"), grupo: "Dimensões", descricao: "Diâmetro externo do cabo isolado 750 V dessa seção (mm)" },
{ nome: "Diam_mm", tipoDado: "numero", escopo: "instancia", formula: "se(Tipo_etiqueta > 3; Diam_feixe_mm; Diam_cabo_mm)", grupo: "Dimensões", descricao: "Diâmetro que a peça abraça (mm)" },
s(r)
].concat(o(p(), "Espessura das paredes, posição do cartão e cabeça da cinta: proporção da foto", "a SINAPI não tem insumo de etiqueta nem de porta-etiqueta: cotar")),
tipos: $,
solidos: [t({ nome: "Etiqueta no cabo", gerador: "ele_etiqueta", material: "anilha branca", p: { t: "Tipo_etiqueta", d: "Diam_mm", sec: "Secao", ct: "Comprimento_mm", W: "Largura_mm", H: "Altura_mm", H2: "Altura_total_mm", wc: "Cinta_mm", dmin: "Diam_min_mm", dmax: "Diam_max_mm", txt: "@Texto", cor: "@Cor_marcador", cond: "@Condutor" },
dx: "0.04", dy: "Diam_mm/1000 + 0.002", dz: "Diam_mm/1000 + 0.002" })]
});
var ba = "HellermannTyton, ficha técnica ", ca = "Crimper, catálogo 2025, p. 26, ";
var da = [
["t18r", "HellermannTyton T18R", 100, 2.5, 1, 22, 4.5, 4.5, 3.7, ba + "111-01919", "414", 0.06, "largura e comprimento da cabeça: proporção (a ficha dá só a altura, 3,7 mm)", 12],
["t30r", "HellermannTyton T30R", 150, 3.5, 1.2, 35, 6.2, 6, 5, ba + "111-03219", "410", 0.15, "cabeça: proporção (a ficha não traz)", 16],
["t50r", "HellermannTyton T50R", 200, 4.6, 1.2, 50, 7.8, 7, 5.8, ba + "111-05013", "411", 0.19, "cabeça: proporção (a ficha não traz)", 22],
["cab255", "Crimper CAB255", 108, 2.5, 1, 22, 4.5, 4.5, 4, ca + "CAB255", "414", 0.06, "espessura e cabeça: proporção (a ficha não traz)", 12],
["cab261", "Crimper CAB261", 151, 3.6, 1.2, 37, 6.4, 6.2, 5.2, ca + "CAB261", "410", 0.15, "espessura e cabeça: proporção (a ficha não traz)", 16],
["cab258", "Crimper CAB258", 202, 3.7, 1.2, 51, 6.4, 6.2, 5.2, ca + "CAB258", "", 0, "espessura e cabeça: proporção (a ficha não traz)", 22],
["cab272", "Crimper CAB272", 206, 4.7, 1.2, 51, 7.8, 7, 5.8, ca + "CAB272", "411", 0.19, "espessura e cabeça: proporção (a ficha não traz)", 22],
["cab273", "Crimper CAB273", 283, 4.8, 1.4, 76, 8.1, 7.3, 6.2, ca + "CAB273", "", 0, "espessura e cabeça: proporção (a ficha não traz)", 30]];
var ea = j({
id: "ele-abracadeira-nylon", nome: "Abraçadeira de nylon (amarração de cabos)", ifc: "IFCCABLEFITTING",
descricao: "Abraçadeira de nylon fechada em volta de um feixe de cabos do diâmetro que você informar, com a ponta cortada rente ou inteira.",
parametros: [
h("Comprimento_mm", "numero", 100, "Dimensões", "Comprimento da cinta (mm)"), h("Largura_mm", "numero", 2.5, "Dimensões", "Largura da cinta (mm)"), h("Espessura_mm", "numero", 1, "Dimensões", "Espessura da cinta (mm)"), h("Feixe_max_mm", "numero", 22, "Dimensões", "Maior feixe que a ficha admite (mm)"),
h("Cabeca_largura_mm", "numero", 4.5, "Dimensões", "Cabeça: largura (mm)"), h("Cabeca_comp_mm", "numero", 4.5, "Dimensões", "Cabeça: ao longo da cinta (mm)"), h("Cabeca_altura_mm", "numero", 4, "Dimensões", "Cabeça: altura (mm)"),
n("Diam_feixe_mm", "numero", 12, "Dimensões", "Diâmetro do feixe abraçado (mm)"), n("Ponta_cortada", "simnao", true, "Construção", "Desligado mostra a cinta inteira, como vem na embalagem"), n("Cor", "texto", "natural", "Construção", "Nylon natural ou preto (sufixo P)", ["natural", "preta"]),
s(q)
].concat(o(p(), "Espessura e cabeça: proporção")),
tipos: da.map(function (na) {
var oa = { Comprimento_mm: na[2], Largura_mm: na[3], Espessura_mm: na[4], Feixe_max_mm: na[5], Cabeca_largura_mm: na[6], Cabeca_comp_mm: na[7], Cabeca_altura_mm: na[8], Diam_feixe_mm: na[13], Fonte: na[9], Peca_catalogo: na[1], Cotas_a_conferir: na[12] };
if (na[10]) { k(oa, na[10], na[11], na[1]); oa.Motivo_preco += " (insumo do tamanho nominal mais próximo)"; } else oa.Preco_pendente = "a SINAPI não tem a abraçadeira de " + na[2] + " × " + l(na[3]) + " mm: cotar";
return { id: na[0], nome: na[1] + ", " + na[2] + " × " + l(na[3]) + " mm (feixe até " + na[5] + " mm)", valores: oa };
}),
solidos: [t({ nome: "Abraçadeira no feixe", gerador: "ele_abracadeira", material: "plástico branco", p: { d: "Diam_feixe_mm", w: "Largura_mm", e: "Espessura_mm", k1: "Cabeca_largura_mm", k2: "Cabeca_comp_mm", k3: "Cabeca_altura_mm", comp: "Comprimento_mm", dmax: "Feixe_max_mm", cort: "se(Ponta_cortada; 1; 0)", cor: "@Cor" },
dx: "Cabeca_largura_mm/1000", dy: "(Diam_feixe_mm + Cabeca_altura_mm*2)/1000", dz: "(Diam_feixe_mm + Cabeca_altura_mm*2)/1000" })]
});
var fa = "Metaltex, ficha BDB: largura, altura, profundidade, corrente e bornes por polo", ga = "Siemens, catálogo de acessórios, p. 5: dimensões, módulos, corrente e bornes";
var ha = [
["bdb407", "Metaltex", "BDB407", 65, 87, 50, 4, "100 A", "3x4.5;3x5.5;1x8.5", "", "500 V", ""],
["bdb415", "Metaltex", "BDB415", 130, 87, 50, 4, "100 A", "6x4.5;7x5.5;2x8.5", "", "500 V", ""],
["bdb207", "Metaltex", "BDB207", 64.5, 48, 50, 2, "100 A", "3x4.5;3x5.5;1x8.5", "", "500 V", "quantidade e diâmetro dos bornes do bipolar: a ficha não separa; usado o do tetrapolar da mesma largura"],
["bdb215", "Metaltex", "BDB215", 130, 48, 50, 2, "100 A", "6x4.5;7x5.5;2x8.5", "", "500 V", "quantidade e diâmetro dos bornes do bipolar: a ficha não separa; usado o do tetrapolar da mesma largura"],
["s504", "Siemens", "5ST2 504", 27, 66, 47, 1, "80 A", "4x4.5;2x6;1x6", "", "", "diâmetro das bocas: proporção sobre a seção do cabo"],
["s505", "Siemens", "5ST2 505", 27, 74, 47, 1, "125 A", "6x6;1x9;1x6.5", "", "", "diâmetro das bocas: proporção sobre a seção do cabo"],
["s501", "Siemens", "5ST2 501", 85, 88, 54, 4, "80 A", "8x5;1x6", "", "500 V", "diâmetro das bocas: proporção sobre a seção do cabo"],
["s502", "Siemens", "5ST2 502", 98, 75, 46, 4, "125 A", "5x4;2x6;1x9", "4x4;6x6;1x9", "690 V", "diâmetro das bocas: proporção sobre a seção do cabo"]];
var ia = j({
id: "ele-bloco-distribuicao", nome: "Bloco de distribuição para trilho DIN", ifc: "IFCJUNCTIONBOX",
descricao: "Bloco de distribuição com um barramento de latão por polo, bornes a parafuso e tampa transparente, encaixado no trilho DIN de 35 mm.",
parametros: [
h("Marca", "texto", "Metaltex", "Catálogo e preço"), h("Modelo", "texto", "BDB407", "Catálogo e preço"), h("Largura", "comprimento", 0.065, "Dimensões"), h("Altura", "comprimento", 0.087, "Dimensões"), h("Profundidade", "comprimento", 0.05, "Dimensões"),
h("Polos", "inteiro", 4, "Elétrica"), h("Corrente", "texto", "100 A", "Elétrica", "Corrente nominal da ficha"), h("Tensao", "texto", "500 V", "Elétrica", "Tensão de isolação da ficha"),
h("Bornes", "texto", "3x4.5;3x5.5;1x8.5", "Elétrica", "Bornes por polo: quantidade x diâmetro da boca (mm)"), h("Bornes_neutro", "texto", "", "Elétrica", "Quando o neutro é diferente das fases"),
h("Desenho", "inteiro", 0, "Construção", "Código do desenho: 0 tampa laranja com parafusos de frente · 1 tampa cristal com o neutro azul"), s(q)
].concat(o(p(), "Posição e tamanho dos bornes, desenho da base e das tampas: proporção da foto", "a SINAPI não tem insumo deste bloco de distribuição: cotar")),
tipos: ha.map(function (na) {
var oa = { Marca: na[1], Modelo: na[2], Largura: na[3] / 1000, Altura: na[4] / 1000, Profundidade: na[5] / 1000, Polos: na[6], Corrente: na[7], Bornes: na[8], Bornes_neutro: na[9], Tensao: na[10], Desenho: na[1] === "Siemens" ? 1 : 0, Peca_catalogo: na[2], Fonte: na[1] === "Siemens" ? ga : fa };
if (na[11]) oa.Cotas_a_conferir = na[11] + "; desenho da base e das tampas: proporção da foto";
return { id: na[0], nome: na[1] + " " + na[2] + ", " + na[6] + (na[6] > 1 ? " polos " : " polo ") + na[7] + " (" + l(na[3]) + " × " + na[4] + " × " + na[5] + " mm)", valores: oa };
}),
solidos: [t({ nome: "Bloco de distribuição", gerador: "ele_bloco_dist", material: "plástico cinza din", p: { L: "Largura*1000", A: "Altura*1000", Pr: "Profundidade*1000", polos: "Polos", m: "Desenho", furos: "@Bornes", furosn: "@Bornes_neutro", marca: "@Marca", cod: "@Modelo", corr: "@Corrente" },
dx: "Largura", dy: "Altura", dz: "Profundidade" })]
});
var ja = j({
id: "ele-barra-neutro-dr", nome: "Barra de neutro independente para DR", ifc: "IFCJUNCTIONBOX",
descricao: "Barra de latão com suportes isolantes nas pontas, para separar o neutro dos circuitos protegidos por um DR (o neutro depois do DR não pode voltar a se juntar com o dos outros circuitos) ou para a barra de terra.",
parametros: [
h("Comprimento", "comprimento", 0.077, "Dimensões", "Comprimento da barra, do catálogo"), h("Altura_barra", "comprimento", 0.0096, "Dimensões", "Altura da face dos furos"), h("Espessura_barra", "comprimento", 0.0063, "Dimensões"),
h("Furo_grande", "comprimento", 0.0055, "Dimensões", "Diâmetro dos dois furos grandes"), h("Furo_pequeno", "comprimento", 0.0033, "Dimensões", "Diâmetro dos furos pequenos"),
n("Terra", "simnao", false, "Construção", "Desligado: suporte azul (neutro). Ligado: suporte verde (terra)"), s("ABNT NBR 5410, 6.1.5.3 (cores do neutro e do condutor de proteção) e 6.5.4.9 (identificação)")
].concat(o(p(), "Suportes das pontas e parafusos: proporção da foto", "a SINAPI publica o barramento sem preço em MG: cotar")),
tipos: [[8, 63], [12, 77], [24, 133], [36, 184]].map(function (na) { return { id: "c" + na[1], nome: na[1] + " mm (kit do quadro de " + na[0] + " disjuntores)", valores: { Comprimento: na[1] / 1000, Fonte: "Amanco Wavin, kit de barramento do quadro, p. 7 e 8" } }; }),
solidos: [t({ nome: "Barra com suportes", gerador: "ele_barra_nt", material: "latão borne", p: { L: "Comprimento", B: "Altura_barra", C: "Espessura_barra", D: "Furo_grande", E: "Furo_pequeno", cor: "se(Terra; 1; 0)", vert: "0" },
dx: "Comprimento", dy: "Altura_barra + 0.008", dz: "Espessura_barra + 0.008" })]
});
var ka = [E, F, I, T, U, W, Z, aa, ea, ia, ja];
var la = { "cobre estanhado": "#c9cdd1", "policarbonato laranja translúcido": "#ee8a1f", "policarbonato azul translúcido": "#4a93cf" };
if (d && d.CORES) Object.keys(la).forEach(function (na) { if (!d.CORES[na]) d.CORES[na] = la[na]; });
if (c && c.registrar) c.registrar(ka);
var ma = { VERSAO: 1, familias: ka, ids: ka.map(function (na) { return na.id; }), MATERIAIS_NOVOS: la, dCabo: x };
a.EleFamilias5 = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
