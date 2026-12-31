/*RA:db2e4f863702e888befd46f02d0d2461:40921aeacf39e68622aac930321ac55c*/
(function (a) {
"use strict";
function b(ld, md) {
if (a[ld]) return a[ld];
if (typeof require === "function") { try { return require("./" + md); } catch (nd) { return null; } }
return null;
}
var c = b("HidCatalogo", "hidcatalogo.js");
var d = b("Familia", "familia.js");
var e = b("OpFormato", "opformato.js");
function f(ld) { return ld == null ? "" : String(ld); }
function g(ld) { return Array.isArray(ld) ? ld : []; }
function h(ld) { return Math.round(ld * 10) / 10000; }
function i(ld) { return Math.round(ld * 10000) / 10000; }
var j = "RA_Hidro";
var k = j;
var l = { parede: [0, 0, -1], piso: [0, -1, 0], cima: [0, 1, 0], esq: [-1, 0, 0], dir: [1, 0, 0], frente: [0, 0, 1] };
function m(ld) { var md = l[ld]; return { x: md[0], y: md[1], z: md[2] }; }
function n(ld) { return function (md) { var nd = md.dim[ld]; return nd == null ? null : { v: h(nd), origem: "interpretado", letra: ld, bruto: nd }; }; }
function o(ld) { return function (md) { var nd = md.dim[ld]; return nd == null ? null : { v: h(nd), origem: "catalogo" }; }; }
function p(ld) {
return function (md) {
var nd = /(\d+(?:[.,]\d+)?)\s*X\s*(\d+(?:[.,]\d+)?)\s*X\s*DN\s*(\d+)/i.exec(md.descricao);
if (!nd) return null;
return { v: h(parseFloat(nd[ld].replace(",", "."))), origem: "catalogo" };
};
}
function q(ld, md) { return function (nd) { var od = nd.dados[ld]; return typeof od === "number" ? { v: md ? h(od) : od, origem: "catalogo" } : null; }; }
function r(ld) { return c ? c.porCodigo("Deca", ld) : null; }
function s(ld, md) {
var nd = r(ld), od = nd ? g(nd.conectores) : [], pd;
for (pd = 0; pd < od.length; pd++) if (od[pd].sistema === md) return od[pd];
return null;
}
function t(ld, md, nd) {
return function () {
var od = s(ld, md);
if (!od) return null;
if (nd === "dn") return typeof od.dn === "number" ? { v: od.dn, origem: "interpretado" } : null;
var pd = od.pos_mm || {};
return { v: h(typeof pd[nd] === "number" ? pd[nd] : 0), origem: "interpretado" };
};
}
function u(ld, md) { return function () { var nd = r(ld), od = nd && nd.dados ? nd.dados.opcoesLateraisPontoAgua_mm : null, pd = od ? od[md] : null; return typeof pd === "number" ? { v: h(2 * pd), origem: "interpretado" } : null; }; }
var v = 0.35;
var w = 0.11, x = 0.55, y = { def: 0.13, min: 0.08, max: 0.3 };
function z(ld) {
var md = B(O, "esgotoCubaValvulaOculta_abaixoDoTampo_mm")();
var nd = f(ld && ld.descricao), od = /APOIO/i.test(nd) ? 0 : (/SEMI/i.test(nd) ? 2 : 1);
if (od === 0 && !/OCULTA/i.test(nd)) { var pd = b("Marmoraria", "marmoraria.js"), qd = pd && pd.REGRA && pd.REGRA.esgoto ? pd.REGRA.esgoto.apoio : null; return { v: typeof qd === "number" && qd > 0 ? qd : v, origem: "interpretado" }; }
if (!md || od === 0) return md;
var rd = ld && ld.dim ? n("C")(ld) : null, sd = rd && rd.v >= y.min && rd.v <= y.max ? rd.v : y.def;
var td = od === 1 ? sd : sd * x;
return { v: Math.max(md.v, Math.round((td + w) * 1000) / 1000), origem: "interpretado" };
}
function A(ld) {
return function (md) {
if (!Ca || !Ca.existe("valvula_descarga")) return null;
var nd = Ca.gerar("valvula_descarga", { W: 0.09, H: 0.089, P: 0.122, emb: 0.05, cod: md ? f(md.codigo) : "" }, { nivel: 2 });
if (!nd || !nd.ok) return null;
var od = 1e9, pd = -1e9, qd = ld, rd;
nd.partes.forEach(function (sd) { for (rd = 0; rd < sd.v.length; rd += 3) { od = Math.min(od, sd.v[rd + qd]); pd = Math.max(pd, sd.v[rd + qd]); } });
return { v: Math.round((pd - od) * 10000) / 10000, origem: "interpretado" };
};
}
function B(ld, md) { return function () { var nd = r(ld), od = nd && nd.dados ? nd.dados[md] : null; return typeof od === "number" ? { v: h(od), origem: "interpretado" } : null; }; }
function C(ld) { return function (md) { var nd = md.dim || {}; return typeof nd[ld] === "number" && typeof nd.D === "number" && typeof nd.C === "number" ? { v: h(nd[ld] - (nd.D - nd.C)), origem: "interpretado" } : null; }; }
function D(ld, md, nd, od, pd) { return { nome: ld, tipoDado: "comprimento", def: md, faixa: nd, le: od, desc: pd, grupo: "Dimensões" }; }
function E(ld, md, nd, od) { return { nome: ld, tipoDado: "comprimento", def: md, faixa: null, le: nd, desc: od, grupo: "Instalação" }; }
function F(ld, md, nd) { return { nome: ld, tipoDado: "numero", def: 0, faixa: null, le: md, desc: (nd || "") + " (mm). 0 = o dimensionamento (HidES/HidAF) define", grupo: k, ehDN: true }; }
function G(ld) { return function (md) { var nd = ld(md); return typeof nd === "number" ? { v: nd, origem: "catalogo" } : null; }; }
function H(ld) { return function (md) { var nd = ld(md); return typeof nd === "number" ? { v: nd, origem: "interpretado" } : null; }; }
function I(ld) {
return function (md) {
var nd = md.dimReferenciasDN ? f(md.dimReferenciasDN[ld]) : "", od = /DN\s*(\d+)/g, pd, qd = null;
while ((pd = od.exec(nd))) { var rd = parseInt(pd[1], 10); if (qd == null || rd > qd) qd = rd; }
return qd == null ? null : { v: qd, origem: "catalogo" };
};
}
function J(ld) {
return function (md) {
var nd = g(md.conectores), od;
for (od = 0; od < nd.length; od++) if (f(nd[od].papel).indexOf(ld) === 0 && typeof nd[od].dn === "number") return { v: nd[od].dn, origem: "catalogo" };
return null;
};
}
var K = "DECA-INST-BACIA-CAIXA-ACOPLADA", L = "DECA-INST-BACIA-CONVENCIONAL", M = "DECA-INST-LAVATORIO-COM-COLUNA",
N = "DECA-INST-LAVATORIO-COLUNA-SUSPENSA", O = "DECA-INST-CUBA-DE-APOIO", P = "DECA-INST-VALVULA-DESCARGA-HYDRA";
var Q = "Cotas lidas pelas LETRAS do desenho da ficha (sem legenda em texto): interpretação a conferir na imagem da página.";
var R = "Posição dos conectores sem cota no catálogo: colocada na extremidade do corpo; conferir.";
var S = "Posições de instalação = sugestão do catálogo Deca (regras das págs. 68-69/116), aplicadas a qualquer marca: confirmar com o folheto do modelo.";
var T = "Volume envolvente esquemático (sem cota no catálogo): conferir antes de usar em desenho ou compatibilização.";
var U = [
{ id: "hid-bacia-caixa-acoplada", nome: "Bacia sanitária com caixa acoplada", categoria: "loucas", sistemas: ["esgoto", "agua_fria"], tipos: ["bacia_caixa_acoplada"],
descricao: "Bacia de piso com caixa acoplada. Origem = eixo da saída de esgoto, no piso; a parede fica em Z = −Esgoto_parede.",
avisos: [Q, S, R],
geo: [
D("Comprimento", 0.65, [0.4, 0.9], n("A"), "Profundidade em planta (letra A da ficha)"),
D("Largura", 0.36, [0.25, 0.5], n("B"), "Largura em planta (letra B)"),
D("Altura_borda", 0.4, [0.3, 0.55], n("C"), "Altura da borda/assento (letra C)"),
D("Altura_total", 0.8, [0.6, 1.1], n("D"), "Altura total com a caixa (letra D)"),
D("Prof_caixa", 0.2, null, null, "Profundidade da caixa acoplada (o catálogo só dá a caixa em ficha à parte)"),
E("Esgoto_parede", 0, t(K, "esgoto", "y"), "Eixo do esgoto até a parede acabada"),
E("Agua_altura", 0, t(K, "agua_fria", "z"), "Altura do ponto de água sobre o piso"),
E("Agua_lateral", 0, t(K, "agua_fria", "x"), "Afastamento lateral do ponto de água ao eixo do esgoto (− = à esquerda)"),
F("DN_esgoto", t(K, "esgoto", "dn"), "DN da saída de esgoto"),
F("DN_agua", null, "DN do ponto de água")
],
solidos: [
{ id: "corpo", nome: "Bacia", forma: "caixa", x: "0", y: "0", z: "-Esgoto_parede + Comprimento/2", dx: "Largura", dy: "Altura_borda", dz: "Comprimento", material: "Material" },
{ id: "caixa", nome: "Caixa acoplada", forma: "caixa", x: "0", y: "Altura_borda", z: "-Esgoto_parede + Prof_caixa/2", dx: "Largura", dy: "Altura_total - Altura_borda", dz: "Prof_caixa", material: "Material" }
],
conectores: [
{ id: "esgoto", nome: "Saída de esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: m("piso"), origemPos: "regra", aConferir: "saída pelo PISO (a família não tem opção de saída pela parede)" },
{ id: "af", nome: "Água fria (caixa)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_lateral", y: "Agua_altura", z: "-Esgoto_parede", papel: "entrada", dir: m("parede"), origemPos: "regra" }
], material: "Louça branca" },
{ id: "hid-bacia-convencional", nome: "Bacia sanitária convencional (válvula de descarga)", categoria: "loucas", sistemas: ["esgoto", "agua_fria"], tipos: ["bacia_convencional"],
descricao: "Bacia de piso para válvula de descarga ou caixa alta. Origem = eixo da saída de esgoto, no piso; a parede fica em Z = −Esgoto_parede.",
avisos: [Q, S, R],
geo: [
D("Comprimento", 0.6, [0.4, 0.9], n("A"), "Profundidade em planta (letra A da ficha)"),
D("Largura", 0.36, [0.25, 0.5], n("B"), "Largura em planta (letra B)"),
D("Altura_borda", 0.4, [0.3, 0.55], n("C"), "Altura da borda/assento (letra C)"),
E("Esgoto_parede", 0, t(L, "esgoto", "y"), "Eixo do esgoto até a parede acabada"),
E("Agua_altura", 0, t(L, "agua_fria", "z"), "Altura do tubo de ligação sobre o piso"),
E("Agua_lateral", 0, t(L, "agua_fria", "x"), "Afastamento lateral do ponto de água ao eixo do esgoto"),
F("DN_esgoto", t(L, "esgoto", "dn"), "DN da saída de esgoto"),
F("DN_agua", null, "DN do ponto de água (válvula de descarga)")
],
solidos: [{ id: "corpo", nome: "Bacia", forma: "caixa", x: "0", y: "0", z: "-Esgoto_parede + Comprimento/2", dx: "Largura", dy: "Altura_borda", dz: "Comprimento", material: "Material" }],
conectores: [
{ id: "esgoto", nome: "Saída de esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: m("piso"), origemPos: "regra", aConferir: "saída pelo PISO (a família não tem opção de saída pela parede)" },
{ id: "af", nome: "Água fria (tubo de ligação)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_lateral", y: "Agua_altura", z: "-Esgoto_parede", papel: "entrada", dir: m("parede"), origemPos: "regra" }
], material: "Louça branca" },
{ id: "hid-lavatorio-coluna", nome: "Lavatório com coluna", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["lavatorio_coluna"],
descricao: "Lavatório de pedestal. Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
avisos: [Q, S, R, "Água quente à esquerda de quem olha a parede (convenção); conferir."],
geo: [
D("Largura", 0.55, [0.3, 0.8], n("B"), "Largura (letra B da ficha)"),
D("Profundidade", 0.45, [0.25, 0.65], n("A"), "Profundidade (letra A)"),
D("Altura_borda", 0.82, [0.7, 1], n("D"), "Altura da borda sobre o piso (letra D)"),
D("Altura_cuba", 0.16, null, null, "Espessura vertical da cuba (sem cota no catálogo)"),
D("Raio_coluna", 0.06, null, null, "Raio da coluna (sem cota no catálogo)"),
E("Agua_altura", 0, t(M, "agua_fria", "z"), "Altura dos pontos de água"),
E("Esgoto_altura", 0, t(M, "esgoto", "z"), "Altura do ponto de esgoto"),
E("Agua_afastamento", 0, B(M, "afastamentoEntrePontosAgua_mm"), "Afastamento entre os dois pontos de água"),
F("DN_esgoto", null, "DN do esgoto"), F("DN_agua", null, "DN da água")
],
solidos: [
{ id: "cuba", nome: "Lavatório", forma: "caixa", x: "0", y: "Altura_borda - Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" },
{ id: "coluna", nome: "Coluna", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "-Profundidade/2 + Raio_coluna", raio: "Raio_coluna", altura: "Altura_borda - Altura_cuba", material: "Material" }
],
conectores: [
{ id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: m("parede"), origemPos: "regra" },
{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "regra" },
{ id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "regra" }
], material: "Louça branca" },
{ id: "hid-lavatorio-suspenso", nome: "Lavatório suspenso (coluna suspensa)", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["lavatorio_suspenso"],
descricao: "Lavatório com coluna suspensa. Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
avisos: [Q, S, R, "Água quente à esquerda de quem olha a parede (convenção); conferir."],
geo: [
D("Largura", 0.55, [0.3, 0.8], n("B"), "Largura (letra B da ficha)"),
D("Profundidade", 0.45, [0.25, 0.65], n("A"), "Profundidade (letra A)"),
D("Altura_borda", 0.82, [0.7, 1], n("D"), "Altura da borda sobre o piso (letra D)"),
D("Altura_cuba", 0.16, null, null, "Espessura vertical da cuba (sem cota no catálogo)"),
E("Agua_altura", 0, t(N, "agua_fria", "z"), "Altura dos pontos de água"),
E("Esgoto_altura", 0, t(N, "esgoto", "z"), "Altura do ponto de esgoto"),
E("Agua_afastamento", 0, u(N, "interno"), "Afastamento entre os dois pontos de água: 2 × o ponto INTERNO do Deca (70 mm do eixo do esgoto, pág. 68; o externo é 340 mm)"),
F("DN_esgoto", null, "DN do esgoto"), F("DN_agua", null, "DN da água")
],
solidos: [{ id: "cuba", nome: "Lavatório", forma: "caixa", x: "0", y: "Altura_borda - Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
conectores: [
{ id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: m("parede"), origemPos: "regra" },
{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "regra" },
{ id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "regra" }
], material: "Louça branca" },
{ id: "hid-cuba-apoio", nome: "Cuba / lavatório de bancada", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["cuba"],
descricao: "Cuba de apoio, de embutir ou de semi-encaixe. Origem = superfície do tampo, centro da cuba; ela sobe Altura_cuba acima do tampo.",
avisos: [Q, S, R, "Esgoto 'abaixo do tampo' é a cota de cuba com válvula oculta (pág. 116); cuba comum varia por produto (tabela 3, pág. 115)."],
geo: [
D("Largura", 0.45, [0.25, 0.8], n("A"), "Largura (letra A da ficha)"),
D("Profundidade", 0.4, [0.2, 0.65], n("B"), "Profundidade (letra B; ficha de cuba redonda só traz A e B)"),
D("Altura_cuba", 0.13, [0.08, 0.3], n("C"), "Altura da cuba (letra C)"),
E("Esgoto_abaixo_tampo", 0, z, "Ponto de esgoto abaixo do tampo (apoio: Deca p.115 tabela 3, 350 mm — 160 mm só com válvula oculta, p.116; embutir/semi-encaixe: abaixo da bacia + válvula + sifão, a conferir)"),
F("DN_esgoto", null, "DN do esgoto")
],
solidos: [{ id: "cuba", nome: "Cuba", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
conectores: [{ id: "esgoto", nome: "Esgoto (saída do sifão, na parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "-Esgoto_abaixo_tampo", z: "se(Distancia_parede > Profundidade/2; -Distancia_parede; 0)", papel: "saida", dir: m("parede"), origemPos: "regra", aConferir: "cota do esgoto abaixo do tampo varia por produto (Deca p.115 tabela 3)" },
{ id: "af", nome: "Água fria (torneira da cuba)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", z: "-Distancia_parede", papel: "entrada", dir: m("parede"), origemPos: "regra" },
{ id: "aq", nome: "Água quente (misturador da cuba)", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", z: "-Distancia_parede", visivel: "Agua_quente", papel: "entrada", dir: m("parede"), origemPos: "regra" }],
material: "Louça branca" },
{ id: "hid-pia-cozinha", nome: "Pia de cozinha", categoria: "mobiliario", sistemas: ["esgoto"], tipos: [], generico: true,
descricao: "Pia de cozinha. O catálogo extraído (F2) NÃO tem pia: família GENÉRICA, todas as cotas a conferir. Origem = superfície do tampo, centro da pia.",
avisos: ["Sem produto de pia nos catálogos extraídos: todas as cotas são padrão de reserva — conferir ou preencher com o fabricante escolhido.", R],
geo: [
D("Largura", 1.2, [0.4, 2.5], null, "Largura da pia"),
D("Profundidade", 0.55, [0.35, 0.8], null, "Profundidade da pia"),
D("Altura_cuba", 0.2, [0.1, 0.4], null, "Profundidade da cuba"),
F("DN_esgoto", null, "DN do esgoto")
],
solidos: [{ id: "cuba", nome: "Pia", forma: "caixa", x: "0", y: "-Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
conectores: [{ id: "esgoto", nome: "Esgoto (saída do sifão, na parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "-Altura_cuba - 0.06", z: "-se(Distancia_parede > 0; Distancia_parede; Profundidade/2)", papel: "saida", dir: m("parede"), origemPos: "desenho", aConferir: "sem ficha de pia no catálogo: posição do desenho do sifão" }], material: "Aço inox" },
{ id: "hid-tanque-lavar", nome: "Tanque de lavar roupa", categoria: "loucas", sistemas: ["esgoto"], tipos: ["tanque"],
descricao: "Tanque de louça (laundry sink). Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
avisos: [Q, R, "A torneira é outra família (hid-torneira)."],
geo: [
D("Largura", 0.59, [0.4, 0.9], n("B"), "Largura (letra B da ficha)"),
D("Profundidade", 0.52, [0.35, 0.7], n("A"), "Profundidade (letra A)"),
D("Altura", 0.845, [0.6, 1.1], n("D"), "Altura total sobre o piso (letra D)"),
F("DN_esgoto", null, "DN do esgoto")
],
solidos: [{ id: "corpo", nome: "Tanque", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: [{ id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "-Profundidade/2", papel: "saida", dir: m("parede"), origemPos: "extremidade", aConferir: "altura do esgoto do tanque sem cota na ficha (colocado no piso, na parede de trás)" }], material: "Louça branca" },
{ id: "hid-mictorio", nome: "Mictório", categoria: "loucas", sistemas: ["agua_fria", "esgoto"], tipos: ["mictorio"],
descricao: "Mictório de louça. Origem na base do aparelho, centro; a parede fica em Z = −Profundidade/2.",
avisos: [Q, R, "A válvula de descarga é desenhada com os metais e está na composição do mictório (100858)."],
geo: [
D("Largura", 0.315, [0.2, 0.6], n("A"), "Largura (letra A da ficha)"),
D("Profundidade", 0.345, [0.2, 0.6], n("B"), "Profundidade (letra B)"),
D("Altura", 0.565, [0.4, 1.1], n("C"), "Altura do corpo (letra C; a letra D, 940 mm, pode ser altura de instalação)"),
F("DN_agua", null, "DN da água"), F("DN_esgoto", null, "DN do esgoto"),
Fa("Tipo_descarga", "inteiro", 0, "Instalação", "Tipo de descarga (NBR 8160:1999, Tabela 3 — muda o UHC e o DN do ramal de descarga): 0 = válvula de descarga (padrão declarado: maior UHC e DN, lado seguro), 1 = caixa de descarga, 2 = descarga automática, 3 = de calha (UHC por metro: informe Comprimento_calha)"),
Fa("Comprimento_calha", "comprimento", 0, "Instalação", "Mictório de calha (Tipo_descarga = 3): comprimento da calha em m — a Tabela 3 da NBR 8160 dá o UHC por metro; 0 = não informado"),
E("Agua_altura", 0.675, C("F"), "Altura do ponto de água sobre a base da louça (letra F − (D − C) da pág. 52)"),
E("Esgoto_altura", 0.115, C("E"), "Altura da saída de esgoto sobre a base da louça (letra E − (D − C) da pág. 52)")
],
solidos: [{ id: "corpo", nome: "Mictório", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: [
{ id: "af", nome: "Água fria (válvula)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "interpretado" },
{ id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: m("parede"), origemPos: "interpretado" }
], material: "Louça branca" }
];
function V(ld, md, nd, od, pd, qd, rd) {
return {
id: ld, nome: md, categoria: "loucas", sistemas: od, tipos: nd, volume: true,
descricao: qd + " Origem = ponto de alimentação de água (o catálogo não traz cotas de instalação): coloque a instância na altura do ponto.",
avisos: [T].concat(rd || [], ["Pressão e temperatura do Docol são as impressas na PÁGINA do produto, não necessariamente de cada código."]),
geo: [
D("Largura", 0.06, null, null, "Largura do volume envolvente"),
D("Altura", 0.12, null, null, "Altura do volume envolvente"),
D("Profundidade", 0.15, null, null, "Projeção a partir do ponto de água"),
F("DN_agua", H(function (sd) { return sd.dn; }), "DN da ligação (bitola do catálogo convertida pela correspondência polegada→DN dos catálogos)")
],
solidos: [{ id: "corpo", nome: "Volume envolvente", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: pd, material: "Metal cromado"
};
}
var W = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "o catálogo Docol não traz cotas de instalação: ponto na origem da família, tubo chegando pela parede" }];
var X = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0.04", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" },
{ id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-0.04", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" }];
function Y(ld) { var md = {}, nd; for (nd in ld) md[nd] = ld[nd]; md.dirf = { x: "0", y: "se(No_teto; 1; 0)", z: "se(No_teto; 0; -1)" }; return md; }
function Z(ld) { ld.visivel = "1 - Misturador_externo"; return ld; }
function _(ld) { var md = Y(ld); md.id = "mist"; md.nome = "Água misturada (vem do misturador de embutir)"; md.sistema = "agua_quente"; md.visivel = "Misturador_externo"; return md; }
var $ = [Z(Y(W[0])), { id: "aq", nome: "Água quente (misturador de parede, na altura do RP)", sistema: "agua_quente", dn: "DN_agua", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "0", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", papel: "entrada", dir: m("parede"), origemPos: "interpretado", aConferir: "afastamento lateral entre os registros sem cota no catálogo (desnível CH − RP da Tigre p.40)" }, _(W[0])];
U.push(V("hid-chuveiro", "Chuveiro / ducha", ["chuveiro"], ["agua_fria", "agua_quente"], $, "Chuveiro e ducha de parede ou de teto (Docol). A ducha recebe água fria e água quente pelo misturador de parede (dois registros); o chuveiro elétrico, só água fria.",
["Afastamento lateral entre o registro de água fria e o de água quente do misturador sem cota no catálogo: conferir."]));
U[U.length - 1].avisos.push("Chuveiros Docol com desenho cotado no catálogo geral (págs. 181 a 194): forma e medidas do próprio modelo. Os sem desenho usam o do Docol Clássico (pág. 186): conferir o modelo. O chuveiro ELÉTRICO mantém o desenho de chuveiro elétrico.");
U[U.length - 1].geo.push(
Fa("Eletrico", "simnao", false, "Instalação", "Chuveiro elétrico (corpo com resistência) no lugar da ducha metálica — só água fria (sem o ponto de água quente)"),
Fa("Misturador_externo", "simnao", false, "Instalação", "O misturador de embutir está montado na parede: o chuveiro recebe só o tubo da água misturada (o programa liga e desliga)"),
E("Misturador_desnivel", 1.1, null, "Desnível do braço (ponto CH) ao ponto de água quente do misturador (registro na altura RP): CH − RP da Tigre p.40 (2,20 − 1,10)"),
E("Misturador_afastamento", 0.15, null, "Afastamento lateral do ponto de água quente do misturador ao eixo do braço (sem cota no catálogo: a conferir)"));
U.push(V("hid-ducha-higienica", "Ducha higiênica", ["ducha_higienica"], ["agua_fria"], W, "Ducha higiênica com registro (Docol).", []));
U.push(V("hid-torneira", "Torneira", ["torneira"], ["agua_fria"], W, "Torneira de lavatório, cozinha, jardim e tanque (Docol).", []));
U.push(V("hid-misturador", "Misturador (água fria + quente)", ["misturador"], ["agua_fria", "agua_quente"], X, "Misturador de lavatório, cozinha, bidê e chuveiro (Docol).",
["Afastamento entre os pontos de água fria e quente do misturador sem cota no catálogo: conferir."]));
function aa(ld, md, nd, od) {
return {
id: ld, nome: md, categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: nd, volume: true,
descricao: od + " Em linha: origem no centro do corpo, tubo ao longo do X.",
avisos: [T, "DN do registro = o do catálogo (PVC soldável = diâmetro externo em mm; roscável/metal = bitola em polegada convertida pelos catálogos)."],
geo: [
D("Comprimento", 0.07, null, null, "Comprimento do corpo entre as pontas"),
D("Altura", 0.08, null, null, "Altura do corpo com a manopla"),
D("Profundidade", 0.05, null, null, "Largura do corpo"),
F("DN_agua", G(function (pd) { return pd.dn; }), "DN do registro")
],
solidos: [{ id: "corpo", nome: "Corpo do registro", forma: "caixa", x: "0", y: "-Altura/2", z: "0", dx: "Comprimento", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: [
{ id: "a", nome: "Ponta A (entrada)", sistema: "agua_fria", dn: "DN_agua", x: "-Comprimento/2", y: "0", z: "0", papel: "entrada", dir: m("esq"), bidirecional: true, origemPos: "extremidade", aConferir: "comprimento do corpo é de reserva (o catálogo não cota)" },
{ id: "b", nome: "Ponta B (saída)", sistema: "agua_fria", dn: "DN_agua", x: "Comprimento/2", y: "0", z: "0", papel: "saida", dir: m("dir"), bidirecional: true, origemPos: "extremidade", aConferir: "comprimento do corpo é de reserva (o catálogo não cota)" }
], material: "Metal"
};
}
U.push(aa("hid-registro-gaveta", "Registro de gaveta", ["registro_gaveta"], "Registro de gaveta."));
U.push(aa("hid-registro-pressao", "Registro de pressão", ["registro_pressao"], "Registro de pressão (chuveiro/torneira)."));
U.push(aa("hid-registro-esfera", "Registro de esfera", ["registro_esfera"], "Registro de esfera, soldável e roscável."));
U.push({
id: "hid-valvula-descarga", nome: "Válvula de descarga", categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: ["valvula_descarga"], volume: true,
descricao: "Válvula de descarga Deca (Hydra e Slim). Origem = ponto da entrada de água; a bitola (DN32/DN40) é a do catálogo. Forma da BASE: ficha técnica da base de válvula de descarga 1 1/2\" embutida do fabricante (122 × 89 mm, orelhas a 80 mm, 90 mm de largura), enviada pelo usuário em 15/11/2026.",
avisos: [T, "Vazão em L/s não consta do catálogo Deca (só o volume de descarga, em texto): fica por conta do motor de norma."],
geo: [
D("Largura", 0.09, null, A(0), "Largura do volume envolvente: a base com as orelhas (ficha: 90 mm) ou a placa de acabamento do modelo, a maior"),
D("Altura", 0.089, null, A(1), "Altura do volume envolvente: a base (ficha: 89 mm) ou a placa de acabamento do modelo, a maior"),
D("Profundidade", 0.122, null, A(2), "Comprimento do volume envolvente: da face de trás do corpo (ficha: 122 mm até a ponta do acionador) à frente do acabamento do modelo"),
Fa("Altura_base", "comprimento", 0.089, "Dimensões", "Altura total da BASE, do topo do sextavado ao pé da porca de nylon (ficha da base de válvula de descarga 1 1/2\": 89 mm); a entrada (topo) e a saída (pé) ficam nas pontas", null),
E("Altura_acionamento", 0, B(P, "alturaDoAcionamentoDaValvula_mm"), "Altura do acionamento sobre o piso (dica de instalação Hydra, pág. 31)"),
F("DN_agua", function (ld) { var md = g(ld.conectores)[0]; return md && typeof md.dn === "number" ? { v: md.dn, origem: "catalogo" } : null; }, "DN da entrada"),
Fa("Formato_acabamento", "inteiro", 0, "Forma 3D", "Acabamento de parede quando não há o modelo do catálogo (Código): 0 = placa cromada redonda com botão, 1 = quadrada com botão"),
Fa("Pressao_recomendada", "texto", "2 a 40 mca", "Instalação", "Pressão de serviço recomendada na ficha da base (informativo; o cálculo usa a norma e o catálogo)"),
Fa("Instalacao_eixo", "texto", "1,10 a 1,20 m do piso", "Instalação", "Altura do eixo do acionador (ficha; informativo): tubo de descarga DN 40 (1 1/2\") até a bacia"),
Fa("Embutir", "comprimento", 0.05, "Instalação", "Eixo do corpo atrás da face da parede (m): o kit passa o mesmo do tubo embutido. Válvula EM LINHA: entrada no topo do corpo, saída no pé, sem joelho")
],
solidos: [{ id: "corpo", nome: "Volume envolvente", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: [{ id: "af", nome: "Entrada de água", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "Altura_base*0.5", z: "-Embutir", papel: "entrada", dir: m("cima"), origemPos: "extremidade", aConferir: "a ficha Deca só dá o acionamento; entrada no topo do corpo (em linha), proporção a conferir" },
{ id: "descarga", nome: "Saída para a bacia (descarga)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "-Altura_base*0.5", z: "-Embutir", papel: "saida", dir: m("piso"), origemPos: "desenho", aConferir: "pé do corpo, no mesmo prumo da entrada (sem cota no catálogo)" }], material: "Metal"
});
U.push({
id: "hid-caixa-descarga-embutida", nome: "Caixa de descarga embutida", categoria: "equipamento", sistemas: ["agua_fria"], tipos: ["caixa_descarga_embutida"], volume: true,
descricao: "Caixa de descarga embutida Deca (Hydra), mecânica ou pneumática. Origem = ponto da entrada de água, centro da caixa.",
avisos: [T, "Altura, largura e espessura da caixa: vistas cotadas do Catálogo Hydra (págs. impressas 426-428); na 2502 (drywall) a profundidade é regulável 120–180 mm: adotada a mínima."],
geo: [
D("Largura", 0.46, null, q("largura_mm", true), "Largura (catálogo)"),
D("Espessura", 0.08, null, q("espessura_mm", true), "Espessura da caixa (catálogo)"),
D("Altura", 0.6, null, q("altura_mm", true), "Altura da caixa (cota do desenho do catálogo Hydra, págs. 426-428)"),
F("DN_agua", function (ld) { var md = /DN\s*(\d+)/i.exec(f(ld.dados.registroIntegrado)); return md ? { v: parseInt(md[1], 10), origem: "catalogo" } : null; }, "DN do registro integrado")
],
solidos: [{ id: "corpo", nome: "Caixa embutida", forma: "caixa", x: "0", y: "0", z: "-Espessura/2", dx: "Largura", dy: "Altura", dz: "Espessura", material: "Material" }],
conectores: [{ id: "af", nome: "Entrada de água", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "ponto de entrada sem cota no catálogo (caixa embutida: o tubo chega pela parede)" }], material: "Plástico"
});
var ba = [{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "-Altura", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }];
var ca = [
{ id: "entrada", nome: "Entrada 1", sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; -Diametro_corpo/2; -Largura/2)", y: "-Entrada_prof - Prolongador", z: "0", papel: "entrada", dir: m("esq"), origemPos: "extremidade", aConferir: "tipo da ficha: Ø do corpo e altura das entradas da tabela das peças (a mesma do motor de bocas); demais tipos: posição não cotada" }
];
(function () {
var ld = [
["0", "Profundidade/2", "frente"], ["0", "-Profundidade/2", "parede"], ["-Largura/4", "Profundidade/2", "frente"],
["-Largura/4", "-Profundidade/2", "parede"], ["Largura/4", "Profundidade/2", "frente"], ["Largura/4", "-Profundidade/2", "parede"]
], md;
for (md = 0; md < ld.length; md++) {
var nd = { "0": "0", "-Largura/4": "-0.7071*Diametro_corpo/2", "Largura/4": "0.7071*Diametro_corpo/2" }[ld[md][0]], od = (ld[md][0] === "0" ? "" : "0.7071*") + "Diametro_corpo/2";
ca.push({ id: "entrada" + (md + 2), nome: "Entrada " + (md + 2), sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; " + nd + "; " + ld[md][0] + ")", y: "-Entrada_prof - Prolongador",
z: "se(Diametro_corpo > 0; " + (/^-/.test(ld[md][1]) ? "-" : "") + od + "; " + ld[md][1] + ")", visivel: "Entradas >= " + (md + 2),
papel: "entrada", dir: m(ld[md][2]), opcional: true, origemPos: "extremidade", aConferir: "posição das bocas de entrada não cotada na ficha; boca não usada fica tampada" });
}
})();
U.push({
id: "hid-caixa-sifonada", nome: "Caixa sifonada / caixa seca", categoria: "equipamento", sistemas: ["esgoto"], tipos: ["caixa_sifonada", "caixa_seca"], cortaPiso: true,
descricao: "Caixa sifonada ou seca de PVC (Amanco, Tigre). Origem = piso acabado, centro da caixa; o corpo desce Altura abaixo do piso.",
avisos: ["Amanco: Largura e Altura são os números 1º e 2º do nome do modelo (C×A×DN; a ficha confirma A = altura nominal). Tigre: o catálogo não define o significado de '100 x 140 x 50' — cotas a conferir.", R],
geo: [
D("Largura", 0.15, [0.08, 0.35], p(1), "Lado da caixa em planta"),
D("Profundidade", 0.15, [0.08, 0.35], p(1), "Lado da caixa em planta (caixa quadrada)"),
D("Altura", 0.1, [0.05, 0.3], p(2), "Altura nominal do corpo"),
F("DN_entrada", J("entrada"), "DN das entradas"), F("DN_saida", J("saida"), "DN da saída"),
E("Entrada_prof", 0, null, "Profundidade do eixo das bocas de entrada abaixo do piso acabado (m); 0 = no topo do corpo (a ficha não cota)")
],
extraDados: [["Fecho_hidrico_mm", "fechoHidrico_mm", "Fecho hídrico"], ["Entradas", "entradas", "Número de entradas"]],
solidos: ba,
conectores: ca.concat([
{ id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Diametro_corpo > 0; Diametro_corpo/2; Largura/2)", y: "se(Saida_altura > 0; -Altura + Saida_altura; -Altura) - Prolongador", z: "0", papel: "saida", dir: m("dir"), origemPos: "extremidade", aConferir: "tipo da ficha: hSaida e Ø do corpo da tabela das peças (a mesma do motor de bocas); demais tipos: no fundo, lado oposto à 1ª entrada" }
]), material: "PVC"
});
U.push({
id: "hid-ralo", nome: "Ralo", categoria: "equipamento", sistemas: ["esgoto"], tipos: ["ralo"], cortaPiso: true,
descricao: "Ralo seco ou sifonado de PVC (Amanco, Tigre). Origem = piso acabado, centro; o corpo desce Altura abaixo do piso.",
avisos: ["Amanco: Largura e Altura são os números do nome do modelo (grelha × altura × DN). Tigre: o catálogo não traz cotas — conferir.", R],
geo: [
D("Largura", 0.1, [0.05, 0.3], function (ld) { var md = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(ld.descricao); return md ? { v: h(parseInt(md[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"),
D("Profundidade", 0.1, [0.05, 0.3], function (ld) { var md = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(ld.descricao); return md ? { v: h(parseInt(md[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"),
D("Altura", 0.06, [0.02, 0.3], p(2), "Altura do corpo"),
F("DN_saida", J("saida"), "DN da saída")
],
extraDados: [["Fecho_hidrico_mm", "fechoHidrico_mm", "Fecho hídrico"]],
solidos: ba,
conectores: [{ id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Saida_lateral; Saida_x; 0)", y: "se(Saida_lateral; -Saida_eixo; -Altura)", z: "0", papel: "saida", dir: m("piso"), dirf: { x: "se(Saida_lateral; 1; 0)", y: "se(Saida_lateral; 0; -1)", z: "0" }, origemPos: "extremidade", aConferir: "tipo de saída de lado (Amanco): no bocal lateral, na cota C da ficha; demais tipos: pelo fundo do corpo (DN da ficha)" }], material: "PVC"
});
var da = F("DN_saida", null, "DN da saída do ralo linear"); da.def = 40;
U.push({
id: "hid-ralo-linear", nome: "Ralo linear", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true, cortaPiso: true,
descricao: "Ralo linear (canal de inox com grelha de fendas ou tampa lisa para porcelanato) embutido no piso. Origem = piso acabado, centro do canal; o corpo desce abaixo do piso e a saída fica no fundo.",
avisos: ["Medidas de reserva (sem marca): Largura, Altura do canal, corpo de saída e DN a conferir com o produto comprado.", R],
geo: [
D("Comprimento", 0.7, [0.3, 1.5], function (ld) { var md = /Linear[^0-9]*(\d+)\s*(?:cm)?\s*(?:Flat|\b|$)/i.exec(String(ld.descricao || "")); return md ? { v: h(parseInt(md[1], 10) * 10), origem: "catalogo" } : null; }, "Comprimento do canal (a grelha)"),
D("Largura", 0.07, [0.04, 0.15], null, "Largura da grelha"),
D("Altura", 0.06, [0.02, 0.15], null, "Altura do canal (do piso acabado ao fundo do canal)"),
D("Altura_saida", 0.04, [0.01, 0.12], null, "Corpo de saída abaixo do canal (até o eixo da saída no fundo)"),
da,
Ea("Saida_pos", "inteiro", 0, "Instalação", "Posição da saída: 0 = centro do canal; 1 = ponta (a 5 cm da extremidade)"),
Ea("Grelha_lisa", "simnao", false, "Forma 3D", "Grelha: não = com fendas transversais; sim = tampa lisa rebaixada que recebe a peça de porcelanato (ralo oculto)"),
Ea("Desenho_ralo", "inteiro", 0, "Forma 3D", "Forma da ficha do fabricante: 0 = a genérica; 1 grelha branca, 2 cinza, 3 cromada, 4 inox lisa, 5 invisível")
],
solidos: [],
conectores: [{ id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Saida_pos > 0.5; Comprimento/2 - 0.05; 0)", y: "-Altura - Altura_saida", z: "0", papel: "saida", dir: m("piso"), origemPos: "extremidade", aConferir: "saída pelo fundo do corpo de saída; posição (centro ou ponta) escolhida na instância" }], material: "Inox",
tiposFicha: [["t-generico-linear-70", "Ralo linear 70 cm (genérico)", 0.7, false], ["t-generico-linear-50", "Ralo linear 50 cm (genérico)", 0.5, false], ["t-generico-linear-90", "Ralo linear 90 cm (genérico)", 0.9, false],
["t-generico-linear-120", "Ralo linear 120 cm (genérico)", 1.2, false], ["t-generico-linear-oculto-70", "Ralo linear oculto (porcelanato) 70 cm (genérico)", 0.7, true]].map(function (ld) {
return jb(ld[0], ld[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: ld[1], Comprimento: ld[2], Largura: 0.07, Altura: 0.06, Altura_saida: 0.04, DN_saida: 40, Grelha_lisa: ld[3] },
"Tipo genérico RA (sem fabricante): comprimento nominal; demais medidas de reserva", ["Largura, Altura, Altura_saida e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Comprimento: medida nominal do tipo genérico (sem fabricante)"]);
})
});
function ea(ld, md, nd, od, pd, qd) {
qd = qd || "esgoto";
return {
id: ld, nome: md, categoria: "equipamento", sistemas: [qd], tipos: [nd],
descricao: pd + " Origem = piso acabado, centro; o corpo desce Altura abaixo do piso.",
avisos: [Q, R, "Diâmetro = DN nominal do catálogo (DN300 nas caixas Amanco); Tigre sem cotas."],
geo: [
D("Diametro", 0.3, [0.15, 0.6], function (rd) { return typeof rd.dn === "number" && rd.dn >= 200 ? { v: h(rd.dn), origem: "catalogo" } : null; }, "Diâmetro nominal da caixa"),
D("Altura", 0.42, [0.2, 0.9], n(od), "Altura do corpo (letra " + od + ")"),
F("DN_entrada", I("D2"), "DN da entrada"), F("DN_saida", I("D1"), "DN da saída")
],
extraDados: [["Volume_retencao_L", "volumeRetencaoCaixaGordura_L", "Volume de retenção"]],
solidos: [{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "-Altura", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" }],
conectores: [
{ id: "entrada", nome: "Entrada", sistema: qd, dn: "DN_entrada", x: "-Diametro/2", y: "0", z: "0", papel: "entrada", dir: m("esq"), origemPos: "extremidade", aConferir: "cota da entrada: letras do desenho da ficha, sem legenda em texto" },
{ id: "saida", nome: "Saída", sistema: qd, dn: "DN_saida", x: "Diametro/2", y: "-Altura", z: "0", papel: "saida", dir: m("dir"), origemPos: "extremidade", aConferir: "cota da saída: no fundo do corpo (abaixo da entrada); a ficha só dá letras do desenho" }
], material: "PVC"
};
}
U.push(ea("hid-caixa-gordura", "Caixa de gordura", "caixa_gordura", "C", "Caixa de gordura de PVC (Amanco DN300, Tigre)."));
U.push(ea("hid-caixa-inspecao", "Caixa de inspeção", "caixa_inspecao", "C1", "Caixa de inspeção de PVC (Amanco DN300, Tigre)."));
U.forEach(function (ld) {
if (ld.id !== "hid-caixa-gordura" && ld.id !== "hid-caixa-inspecao") return;
ld.conectores.forEach(function (nd) {
var od = "-Altura - Prolongador";
if (nd.id === "entrada") { nd.x = "se(Estilo_amanco; -Bocal_entrada; se(Estilo_tigre; -Largura_bocais/2; -Diametro/2))"; nd.y = "se(Estilo_amanco; Desnivel_entrada - Altura - Prolongador; se(Estilo_tigre; " + od + "; 0))"; }
if (nd.id === "saida") { nd.x = "se(Estilo_amanco; Bocal_saida; se(Estilo_tigre; Largura_bocais/2; Diametro/2))"; nd.y = "se(Estilo_amanco; " + od + "; se(Estilo_tigre; " + od + "; " + nd.y + "))"; nd.aConferir = "tipo Tigre da ficha: entrada e saída na MESMA cota, a Bocas_abaixo_topo do topo do corpo, na ponta das bolsas; demais tipos: " + nd.aConferir; }
if (nd.id === "entrada") nd.aConferir = "tipo Tigre da ficha: na cota das bocas (Bocas_abaixo_topo), na ponta da bolsa; demais tipos: " + nd.aConferir;
});
if (ld.id !== "hid-caixa-inspecao") return;
var md = ld.conectores.filter(function (nd) { return nd.id === "entrada"; })[0];
[["entrada2", "Entrada 2 (de lado)", "", "frente"], ["entrada3", "Entrada 3 (de lado)", "-", "parede"]].forEach(function (nd) {
ld.conectores.push({ id: nd[0], nome: nd[1], sistema: md.sistema, dn: "DN_entrada", x: "0", y: md.y, z: nd[2] + "se(Estilo_amanco; Bocal_entrada; Largura_bocais_z/2)", visivel: "se(Estilo_amanco; 1; se(Estilo_tigre; 1; 0))",
papel: "entrada", dir: m(nd[3]), opcional: true, origemPos: "extremidade", aConferir: "boca de lado da ficha (4 × DN 100 em cruz), na cota da entrada; boca sem tubo fica tampada" });
});
});
U.push(ea("hid-caixa-areia", "Caixa de areia / inspeção (pluvial)", "caixa_inspecao", "C1", "Caixa de areia ou de inspeção do pluvial (produtos de caixa de inspeção do catálogo).", "pluvial"));
function fa(ld, md, nd, od, pd, qd) {
return {
id: ld, nome: md, categoria: "equipamento", sistemas: ["agua_fria"], tipos: [nd],
descricao: qd + " Origem = centro da base, no piso.",
avisos: [R, "Cotas do catálogo em metros aproximados (Fortlev); Amanco só traz o volume (cotas só em desenho). Extravasor e limpeza não estão modelados nesta versão."],
geo: [
D("Diametro", 1.2, [0.4, 4], o(od), "Diâmetro externo (" + od + ")"),
D("Altura", 1, [0.3, 5], o(pd), "Altura total (" + pd + ")"),
F("DN_entrada", null, "DN da entrada"), F("DN_saida", null, "DN da saída")
],
extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"], ["Flange_saida_max_mm", "flangeSaidaMaximo_mm", "Flange de saída: bitola máxima (mm); NÃO é o DN de projeto"]],
solidos: [{ id: "corpo", nome: "Reservatório", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" }],
conectores: [
{ id: "entrada", nome: "Entrada (alimentação)", sistema: "agua_fria", dn: "DN_entrada", x: "-Diametro/2", y: "Altura", z: "0" },
{ id: "saida", nome: "Saída (consumo)", sistema: "agua_fria", dn: "DN_saida", x: "Diametro/2", y: "0", z: "0" }
], material: "Polietileno"
};
}
var ga = "0.19";
var ha = "se(Y_saida > 0; Y_saida; 0.03)";
U.push(fa("hid-caixa-dagua", "Caixa d'água", "reservatorio_caixa_dagua", "diametro_com_tampa_mm", "altura_com_tampa_mm", "Caixa d'água de polietileno (Fortlev)."));
U.push(fa("hid-cisterna", "Cisterna", "reservatorio_cisterna", "diametro_base_mm", "altura_total_mm", "Cisterna (Fortlev e Amanco)."));
U.push(fa("hid-reservatorio-tanque", "Reservatório tipo tanque (polietileno)", "reservatorio_tanque", "diametro_total_mm", "altura_total_mm",
"Tanques Fortlev (uso geral, verde, industrial) — são reservatórios, não o tanque de lavar roupa. Alguns são retangulares: comprimento × largura ficam em Cotas_ficha."));
(function () {
var ld = {
"hid-caixa-dagua": { R: "se(Diametro_corpo > 0; Diametro_corpo; Diametro*0.993)/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.784)", kE: "0.97" },
"hid-cisterna": { R: "Diametro/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.93)", kE: "0.96" },
"hid-reservatorio-tanque": { R: "Diametro/2", B: "Altura*0.93", kE: "0.96" }
};
U.forEach(function (md) {
var nd = ld[md.id]; if (!nd) return;
md.conectores = [
{ id: "entrada", nome: "Entrada (alimentação, no corpo)", sistema: "agua_fria", dn: "DN_entrada", x: "-(" + nd.R + "*" + nd.kE + " + 0.056)", y: md.id === "hid-cisterna" ? "(" + nd.B + ")*0.86" : "se(Y_entrada > 0; Y_entrada; (" + nd.B + ")*0.86)", z: "0",
porta: "alimentacao", papel: "entrada", dir: m("esq"), origemPos: "desenho", aConferir: "furo feito na obra (a ficha Fortlev não cota): altura = proporção do desenho, com a boia" },
{ id: "saida", nome: "Saída (consumo, na base)", sistema: "agua_fria", dn: "DN_saida", x: nd.R + " + " + (md.id === "hid-caixa-dagua" ? ga : "0.026"), y: md.id === "hid-cisterna" ? "0.03" : ha, z: "0",
porta: "distribuicao", papel: "saida", dir: m("dir"), origemPos: "desenho", aConferir: "furo feito na obra: 3 cm acima do fundo (não puxa sedimento); a ficha não cota" },
{ id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: "DN_extravasor", x: "0", y: "(" + nd.B + ")*0.93", z: nd.R,
porta: "extravasor", papel: "saida", dir: m("frente"), origemPos: "desenho", aConferir: "posição e DN do extravasor: a ficha Fortlev só dá orientação em desenho; altura = proporção do desenho acima da alimentação; furo na parede do corpo (o 3D ainda não desenha o adaptador dele)" },
{ id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: "DN_limpeza", x: "0", y: "0", z: "-(" + nd.R + ")",
porta: "limpeza", papel: "saida", dir: m("parede"), origemPos: "desenho", aConferir: "posição e DN da limpeza: a ficha só dá orientação em desenho; no fundo do corpo" },
{ id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: "DN_ventilacao", x: "0", y: "(" + nd.B + ")", z: "0",
porta: "ventilacao", papel: "respiro", dir: m("cima"), opcional: true, origemPos: "desenho", aConferir: "opcional: a tampa da caixa de polietileno já tem respiro; posição no topo, a ficha não cota" }
];
md.geo.push(F("DN_extravasor", null, "DN do extravasor"), F("DN_limpeza", null, "DN da limpeza"), F("DN_ventilacao", null, "DN da ventilação (opcional)"));
md.avisos = md.avisos.map(function (od) { return od.replace(" Extravasor e limpeza não estão modelados nesta versão.", " Extravasor, limpeza e ventilação: posição e DN a conferir (a ficha Fortlev só dá orientação em desenho)."); });
if (md.id !== "hid-cisterna") md.conectores.forEach(function (od) {
if (od.id !== "extravasor" && od.id !== "limpeza") return;
var pd = "Ad_" + od.id, qd = "Ang_" + od.id, rd = "Y_" + od.id;
var sd = md.id === "hid-caixa-dagua" ? "se(Diametro_corpo > Diametro; Diametro_corpo; Diametro)/2" : nd.R;
od.x = "se(" + pd + " > 0; (" + sd + " + 0.003 + " + pd + "/2000)*cos(" + qd + "*57.2957795); " + od.x + ")";
od.y = "se(" + pd + " > 0; " + rd + "; " + od.y + ")";
od.z = "se(" + pd + " > 0; -(" + sd + " + 0.003 + " + pd + "/2000)*sen(" + qd + "*57.2957795); " + od.z + ")";
});
if (md.id === "hid-cisterna") md.conectores.push({ id: "succao", nome: "Sucção da bomba", sistema: "agua_fria", dn: "DN_succao", x: "(" + nd.R + ")*0.7071", y: "0.05", z: "(" + nd.R + ")*0.7071",
porta: "succao", papel: "succao", dir: m("dir"), origemPos: "desenho", aConferir: "sucção da bomba da cisterna: posição e DN de reserva (o dimensionamento da bomba define)" }), md.geo.push(F("DN_succao", null, "DN da sucção da bomba (cisterna)"));
if (md.id !== "hid-cisterna") md.conectores.push({ id: "saida2", nome: "2ª saída (válvula de descarga)", sistema: "agua_fria", dn: "Ad_saida2", visivel: "Ad_saida2 > 0", porta: "distribuicao", papel: "saida", dir: m("dir"), origemPos: "desenho", aConferir: "a direção acompanha Ang_saida2 (aqui, no ângulo 0)",
x: "(" + nd.R + " + " + (md.id === "hid-caixa-dagua" ? ga : "0.026") + ")*cos(Ang_saida2*57.2957795)", y: ha, z: "-(" + nd.R + " + " + (md.id === "hid-caixa-dagua" ? ga : "0.026") + ")*sen(Ang_saida2*57.2957795)" });
});
})();
var ia = "Sem cotas do produto nos catálogos extraídos: todas as cotas são padrão de reserva — conferir ou preencher com o modelo escolhido.";
U.push({
id: "hid-bomba", nome: "Bomba centrífuga (motor + voluta + base)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Bomba centrífuga de eixo horizontal. Origem = piso, centro da base; eixo da bomba ao longo do X; sucção em −X, recalque para cima.",
avisos: [ia, R],
geo: [
D("Comprimento", 0.55, [0.2, 1.5], null, "Comprimento da base (eixo da bomba)"),
D("Largura", 0.25, [0.12, 0.8], null, "Largura da base e da voluta"),
D("Altura", 0.32, [0.15, 1], null, "Altura total até a boca de recalque"),
F("DN_succao", null, "DN da sucção"), F("DN_recalque", null, "DN do recalque"),
Fa("Eixo_succao", "comprimento", 0, "Dimensões", "Altura do eixo da sucção acima do piso (letra C da ficha); 0 = proporção antiga (0,03 + Largura/2)"),
Fa("Recuo_recalque", "comprimento", 0, "Dimensões", "Distância da face da sucção ao eixo do recalque (letras B + J da ficha); 0 = proporção antiga (30 % do comprimento)")
],
solidos: [],
conectores: [
{ id: "succao", nome: "Sucção", sistema: "agua_fria", dn: "DN_succao", x: "-Comprimento/2", y: "se(Eixo_succao > 0; Eixo_succao; 0.03 + Largura/2)", z: "0", papel: "succao", dir: m("esq"), origemPos: "desenho", aConferir: "tipo genérico: bocais de reserva; nos tipos Dancor, letra C da ficha" },
{ id: "recalque", nome: "Recalque", sistema: "agua_fria", dn: "DN_recalque", x: "-Comprimento/2 + se(Recuo_recalque > 0; Recuo_recalque; Comprimento*0.3)", y: "Altura", z: "0", papel: "recalque", dir: m("cima"), origemPos: "desenho", aConferir: "tipo genérico: bocais de reserva; nos tipos Dancor, letras B + J e D da ficha" }
], material: "Azul",
tiposFicha: [["14", "1/4 cv", 0.186, 6.1], ["13", "1/3 cv", 0.186, 6.1], ["12", "1/2 cv", 0.211, 6.4]].map(function (ld) {
return jb("t-dancor-cam-w4c-" + ld[0], "Dancor CAM-W4C " + ld[1] + " — " + Math.round((ld[2] + 0.055) * 1000) + " × 156 × 170 mm, sucção 1\", recalque 3/4\"",
{ Fabricante: "Dancor", Linha: "Série CAM — CAM W-4C (centrífuga de aplicação múltipla)", Codigo: "CAM-W4C " + ld[1], Descricao_ficha: "Motobomba centrífuga CAM-W4C " + ld[1] + ", monofásica, 3.500 rpm",
Link_ficha: "https://www.dancor.com.br/wp-content/uploads/2021/11/cam-w4c-pbe_cat-1.pdf", Edicao_ficha: "Catálogo Geral 60 Hz, página 160 (arquivo publicado em 11/2021)", Pagina_ficha: 1, Pagina_cotas: 1,
Cotas_ficha: "A=" + Math.round(ld[2] * 1000) + "; B=55; C=76; D=170; E=137; F=156; G=173,5; H=69,8; I=8,7; J=40; peso " + String(ld[3]).replace(".", ",") + " kg",
Comprimento: Math.round((ld[2] + 0.055) * 1000) / 1000, Largura: 0.156, Altura: 0.17, Eixo_succao: 0.076, Recuo_recalque: 0.095, DN_succao: 25, DN_recalque: 20 },
"Dancor, Catálogo Geral 60 Hz, CAM W-4C, p.160 (Dimensionais): A " + Math.round(ld[2] * 1000) + ", B 55, C 76, D 170, F 156, J 40 mm", ["Recuo_recalque (B + J: leitura do desenho lateral)"]);
}) });
function ja(ld, md, nd) { var od = E(ld, md, null, nd); od.semConferir = true; return od; }
U.push({
id: "hid-base-caixa", nome: "Base de apoio da caixa d'água (madeira ou metálica)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Torre de apoio da caixa d'água elevada: 4 pilares, 2 vigas, barrotes, tablado, travessas e contraventamento em X nas 4 faces. Origem = centro da base, no apoio (laje/forro); o topo do tablado é a base da caixa. Seções pelo dimensionamento (peso da caixa CHEIA).",
avisos: ["As seções e as cotas vêm do pré-dimensionamento (Corrigir da pressão / Montar barrilete): o vento (NBR 6123) e a ligação na laje de apoio ficam com o RT."],
geo: [
ja("Lado", 1.3, "Lado do tablado (m)"), ja("Altura", 1.0, "Altura do apoio ao topo do tablado (m)"), ja("Secao_pilar", 0.15, "Seção quadrada do pilar (m)"),
ja("Base_viga", 0.06, "Base da viga principal (m)"), ja("Altura_viga", 0.16, "Altura da viga principal (m)"), ja("Base_barrote", 0.06, "Base do barrote (m)"),
ja("Altura_barrote", 0.12, "Altura do barrote (m)"), ja("Espessura_tablado", 0.025, "Espessura do tablado (m)"),
Fa("N_barrotes", "numero", 4, "Instalação", "Número de barrotes sobre as vigas"), Fa("Metalica", "simnao", false, "Instalação", "Estrutura metálica (tubo quadrado, chapa xadrez); não = madeira serrada"),
Fa("Peso_cheio_kN", "numero", 0, "Instalação", "Peso da caixa CHEIA que o apoio recebe (kN, característico) — do dimensionamento"),
Fa("Preco_unitario", "numero", 0, "Instalação", "Preço da base (R$) quando não há composição SINAPI (a metálica): referência pública"),
Fa("Fonte_preco", "texto", "", "Instalação", "Fonte do preço (base pública, código, data)"), Fa("Peca_catalogo", "texto", "", "Instalação", "Identificação da referência de preço"),
Fa("Preco_provisorio", "simnao", false, "Instalação", "Preço provisório (cotar com o fornecedor)"), Fa("Motivo_preco", "texto", "", "Instalação", "Por que o preço é provisório"), Fa("Data_preco", "texto", "", "Instalação", "Data-base do preço")
],
solidos: [], conectores: [], material: "madeira escura",
servicos: [
{ id: "pilares", descricao: "Pilares da base (4 × a altura do pilar)", unidade: "m", quantidade: "4 * max(Secao_pilar; Altura - Espessura_tablado - Altura_barrote - Altura_viga)", codigo: "" },
{ id: "vigas", descricao: "Vigas principais (2 × o lado)", unidade: "m", quantidade: "2 * Lado", codigo: "" },
{ id: "barrotes", descricao: "Barrotes (n × o lado)", unidade: "m", quantidade: "N_barrotes * Lado", codigo: "" },
{ id: "contravento", descricao: "Travessas e diagonais (X nas 4 faces)", unidade: "m", quantidade: "4 * (Lado - Secao_pilar) + 8 * raiz((Lado - 2 * Secao_pilar) * (Lado - 2 * Secao_pilar) + (Altura - Espessura_tablado - Altura_barrote - Altura_viga) * (Altura - Espessura_tablado - Altura_barrote - Altura_viga))", codigo: "" },
{ id: "tablado", descricao: "Tablado (lado × lado)", unidade: "m2", quantidade: "Lado * Lado", codigo: "" }
] });
U.push({
id: "hid-hidrante-abrigo", nome: "Abrigo de hidrante (mangueira + registro)", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
descricao: "Abrigo de mangueira com porta de vidro. Origem = piso, centro da caixa; a parede fica em Z = −Profundidade/2.",
avisos: [ia, R],
tiposFicha: [jb("t-abrigo-sobrepor-90x60x17", "Abrigo de sobrepor 90 × 60 × 17 cm (chapa de aço, porta com visor)",
{ Fabricante: "(catálogo genérico — EstriboFire/AECweb)", Linha: "Abrigo para mangueira de sobrepor", Codigo: "EstriboFire 90x60x17 (AECweb 95368)", Descricao_ficha: "Abrigo para mangueira de incêndio, de sobrepor, 90 × 60 × 17 cm, chapa de aço com pintura vermelha e visor (a mesma descrição do insumo SINAPI 20963)",
Link_ficha: "https://www.aecweb.com.br/produto/abrigo-para-mangueira-com-tampa-de-vidro-sobrepor/95368", Edicao_ficha: "descrição do insumo SINAPI 20963 + página do produto EstriboFire no AECweb, lidas em 13/11/2026", Pagina_ficha: 1, Pagina_cotas: 1,
Cotas_ficha: "altura 900; largura 600; profundidade 170 mm", Largura: 0.6, Altura: 0.9, Profundidade: 0.17 },
"SINAPI insumo 20963 (abrigo de sobrepor 90 × 60 × 17 cm) e EstriboFire/AECweb 95368 — cota genérica de catálogo", ["Largura, Altura e Profundidade: cota genérica (SINAPI 20963), sem desenho cotado de fabricante — conferir o abrigo comprado", "posição do registro dentro do abrigo: desenho"])],
geo: [
D("Largura", 0.75, [0.3, 1.5], null, "Largura do abrigo"),
D("Altura", 0.9, [0.4, 1.8], null, "Altura do abrigo"),
D("Profundidade", 0.3, [0.15, 0.6], null, "Profundidade do abrigo"),
F("DN_ramal", null, "DN da ligação do registro")
],
solidos: [],
conectores: [{ id: "entrada", nome: "Entrada do registro", sistema: "incendio", dn: "DN_ramal", x: "-Largura*0.25", y: "Altura*0.35", z: "-Profundidade/2", papel: "entrada", dir: m("parede"), origemPos: "desenho", aConferir: "abrigo genérico: posição do registro de reserva" }], material: "Vermelho" });
U.push({
id: "hid-extintor", nome: "Extintor portátil", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
descricao: "Extintor portátil. Origem = piso, centro do cilindro. Sem conector: não liga a rede. A família com fabricante, capacidade e preço por tipo é a inc-extintor (IT 16); esta fica para o Hidro (cálculo e templates).",
avisos: [ia],
tiposFicha: [{ id: "t-kidde-kb-p4abc55", nome: "Kidde Brasil KB-P4ABC55 — pó ABC 4 kg, 445 × Ø137 mm",
valores: { Fabricante: "Kidde Brasil", Linha: "Convencional", Codigo: "KB-P4ABC55", Descricao_ficha: "Extintor portátil com carga de pó ABC, 2-A:20-B:C, ABNT NBR 15808", Link_ficha: "https://www.aecweb.com.br/produto/extintor-portatil-com-carga-de-po-abc-linha-convencional/38687", Edicao_ficha: "página de produto no AECweb (Kidde Brasil), lida em 28/10/2026", Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "altura 445 mm; diâmetro 137 mm; peso bruto aprox. 6,1 kg", Diametro: 0.137, Altura: 0.445, A_conferir: false, Conferir: "" },
fonte: "Kidde Brasil, KB-P4ABC55, página de produto no AECweb (Convencional): altura 445 mm, Ø 137 mm" }],
geo: [
D("Diametro", 0.18, [0.08, 0.4], null, "Diâmetro do cilindro"),
D("Altura", 0.55, [0.3, 1.2], null, "Altura total com a válvula")
],
solidos: [], conectores: [], material: "Vermelho" });
U.push({
id: "hid-sprinkler", nome: "Chuveiro automático (sprinkler pendente)", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
descricao: "Sprinkler pendente. Origem = a rosca de ligação, no teto; o corpo desce Altura abaixo dela.",
avisos: [ia, R],
tiposFicha: [{ id: "t-reliable-kfr56", nome: "Reliable KFR56 — pendente 1/2\" NPT, K 5,6, 57 mm, defletor Ø 24 mm",
valores: { Fabricante: "Reliable", Linha: "KFR56 (SIN RA3614)", Codigo: "KFR56 pendente", Descricao_ficha: "Sprinkler pendente de resposta rápida, K 5,6 (80 métrico), rosca 1/2\" NPT ou ISO7-1R1/2", Link_ficha: "https://www.reliablesprinkler.com/files/bulletins/036.pdf", Edicao_ficha: "Reliable Bulletin 036, julho/2025", Pagina_ficha: 2, Pagina_cotas: 2, Cotas_ficha: "figura 1 (p.2): altura total 2 1/4\" (57 mm), defletor 1\" (24 mm); com protetor S-1 opcional 3 1/4\" (83 mm)", Diametro: 0.024, Altura: 0.057, A_conferir: true, Conferir: "DN_ramal (DN: o dimensionamento define)" },
fonte: "Reliable, Bulletin 036 (jul/2025), p.2, Figura 1: altura 57 mm e defletor Ø 24 mm (cotas no desenho, lidas na imagem)" }],
geo: [
D("Diametro", 0.06, [0.03, 0.12], null, "Diâmetro do defletor"),
D("Altura", 0.06, [0.03, 0.15], null, "Altura da rosca ao defletor"),
F("DN_ramal", null, "DN da rosca de ligação")
],
solidos: [],
conectores: [{ id: "entrada", nome: "Rosca de ligação", sistema: "incendio", dn: "DN_ramal", x: "0", y: "0", z: "0", papel: "entrada", dir: m("cima"), origemPos: "extremidade", aConferir: "sprinkler genérico: pendente, o ramal chega por cima" }], material: "Metal cromado" });
function ka(ld) { return String(ld); }
function la(ld, md, nd, od, pd, qd, rd, sd, td, ud) {
var vd = { id: ld, nome: md, forma: "caixa", x: ka(nd), y: ka(od), z: ka(pd), dx: ka(qd), dy: ka(rd), dz: ka(sd), material: td || "Material" };
if (ud) vd.visivel = ud;
return vd;
}
function ma(ld, md, nd, od, pd, qd, rd, sd, td, ud) {
var vd = { id: ld, nome: md, forma: "cilindro", eixo: nd, x: ka(od), y: ka(pd), z: ka(qd), raio: ka(rd), altura: ka(sd), material: td || "Material" };
if (ud) vd.visivel = ud;
return vd;
}
function na(ld, md, nd, od, pd, qd, rd) {
rd = rd || {};
var sd = { id: ld, nome: md, forma: "revolucao", x: ka(nd), y: ka(od), z: ka(pd), perfil: qd.map(function (td) { return [ka(td[0]), ka(td[1])]; }), material: rd.mat || "Material" };
if (rd.ex) sd.ex = ka(rd.ex);
if (rd.ez) sd.ez = ka(rd.ez);
if (rd.rot) sd.rot = ka(rd.rot);
if (rd.eixo) sd.eixo = rd.eixo;
if (rd.segmentos) sd.segmentos = rd.segmentos;
if (rd.fechar) sd.fechar = rd.fechar;
if (rd.vis) sd.visivel = rd.vis;
return sd;
}
var oa = "Metal cromado", pa = "Inox", qa = "Louça branca", ra = "Vidro";
function sa(ld, md) {
return na("corpo", "Bacia", "0", "0", ld, [["0.55", "0"], ["0.66", md + "*0.3"], ["0.9", md + "*0.66"], ["1", md + "*0.86"], ["1", md + "*0.92"],
["0.8", md + "*0.92"], ["0.7", md + "*0.8"], ["0.3", md + "*0.74"], ["0", md + "*0.72"]], { ex: "Largura/2", ez: "Comprimento/2", mat: qa });
}
function ta(ld, md) {
return na("assento", "Assento", "0", "0", ld, [["1", md + "*0.92"], ["1", md], ["0.74", md], ["0.74", md + "*0.92"]], { ex: "Largura/2", ez: "Comprimento/2", fechar: "perfil", mat: "Branco" });
}
function ua(ld, md, nd, od, pd, qd, rd) {
return [
la(ld + "-fundo", "Fundo", "0", md, "0", od, qd, pd, rd),
la(ld + "-frente", "Parede frontal", "0", md, "(" + pd + ")/2 - " + qd + "/2", od, nd, qd, rd),
la(ld + "-fundo-p", "Parede de trás", "0", md, "-(" + pd + ")/2 + " + qd + "/2", od, nd, qd, rd),
la(ld + "-esq", "Parede esquerda", "-(" + od + ")/2 + " + qd + "/2", md, "0", qd, nd, "(" + pd + ") - 2*" + qd, rd),
la(ld + "-dir", "Parede direita", "(" + od + ")/2 - " + qd + "/2", md, "0", qd, nd, "(" + pd + ") - 2*" + qd, rd)
];
}
var va = {
"hid-bacia-caixa-acoplada": function () {
var ld = "-Esgoto_parede + Comprimento/2", md = "-Esgoto_parede + Prof_caixa/2";
return [sa(ld, "Altura_borda"), ta(ld, "Altura_borda"),
la("caixa", "Caixa acoplada", "0", "Altura_borda", md, "Largura*0.92", "Altura_total - Altura_borda - 0.045", "Prof_caixa", qa),
la("tampa-caixa", "Tampa da caixa", "0", "Altura_total - 0.045", "-Esgoto_parede + Prof_caixa/2 + 0.01", "Largura*0.96", "0.03", "Prof_caixa + 0.02", qa),
ma("botao", "Botão de descarga", "y", "0", "Altura_total - 0.015", md, "0.022", "0.015", oa)];
},
"hid-bacia-convencional": function () {
var ld = "-Esgoto_parede + Comprimento/2";
return [sa(ld, "Altura_borda"), ta(ld, "Altura_borda")];
},
"hid-lavatorio-coluna": function () {
var ld = "Altura_cuba", md = "Altura_borda - Altura_cuba";
return [na("cuba", "Lavatório", "0", md, "0", [["0.38", "0"], ["0.8", ld + "*0.4"], ["1", ld + "*0.82"], ["1", ld], ["0.84", ld], ["0.74", ld + "*0.5"], ["0", ld + "*0.4"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
la("respaldo", "Respaldo", "0", md, "-Profundidade/2 + 0.015", "Largura*0.9", ld, "0.03", qa),
na("coluna", "Coluna", "0", "0", "-Profundidade/2 + Raio_coluna*1.5", [["Raio_coluna*1.5", "0"], ["Raio_coluna*1.5", "0.03"], ["Raio_coluna", "0.12"], ["Raio_coluna*1.1", md]], { mat: qa })];
},
"hid-lavatorio-suspenso": function () {
var ld = "Altura_cuba", md = "Altura_borda - Altura_cuba";
return [na("cuba", "Lavatório", "0", md, "0", [["0.38", "0"], ["0.8", ld + "*0.4"], ["1", ld + "*0.82"], ["1", ld], ["0.84", ld], ["0.74", ld + "*0.5"], ["0", ld + "*0.4"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
la("respaldo", "Respaldo", "0", md, "-Profundidade/2 + 0.015", "Largura*0.9", ld, "0.03", qa),
la("semicoluna", "Coluna suspensa", "0", "(" + md + ")*0.6", "-Profundidade/2 + 0.06", "0.1", "(" + md + ")*0.4", "0.12", qa)];
},
"hid-cuba-apoio": function () {
var ld = "Altura_cuba";
return [na("cuba", "Cuba", "0", "0", "0", [["0.5", "0"], ["0.85", ld + "*0.3"], ["1", ld + "*0.7"], ["1", ld], ["0.88", ld], ["0.78", ld + "*0.35"], ["0", ld + "*0.28"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
ma("valvula", "Válvula e sifão", "y", "0", "-Esgoto_abaixo_tampo", "0", "0.02", "Esgoto_abaixo_tampo", oa, "Esgoto_abaixo_tampo > 0")];
},
"hid-pia-cozinha": function () {
var ld = "Largura*0.5", md = "(Profundidade - 0.1)", nd = "(Largura - " + ld + ")/2";
return [la("tampo-frente", "Tampo (frente)", "0", "-0.02", "Profundidade/2 - 0.025", "Largura", "0.02", "0.05"),
la("tampo-tras", "Tampo (fundo)", "0", "-0.02", "-Profundidade/2 + 0.025", "Largura", "0.02", "0.05"),
la("tampo-esq", "Escorredor (esquerda)", "-(Largura + " + ld + ")/4", "-0.02", "0", nd, "0.02", md),
la("tampo-dir", "Escorredor (direita)", "(Largura + " + ld + ")/4", "-0.02", "0", nd, "0.02", md)
].concat(ua("cuba", "-Altura_cuba", "Altura_cuba", ld, md, "0.01"));
},
"hid-tanque-lavar": function () {
var ld = "Altura*0.55", md = ua("cuba", ld, "Altura*0.4", "Largura", "Profundidade", "0.025", qa);
md[2] = la("cuba-respaldo", "Respaldo", "0", ld, "-Profundidade/2 + 0.0125", "Largura", "Altura*0.45", "0.025", qa);
return [la("coluna", "Coluna", "0", "0", "-Profundidade/2 + Profundidade*0.2", "Largura*0.45", ld, "Profundidade*0.4", qa)].concat(md);
},
"hid-mictorio": function () {
return [la("placa", "Placa traseira", "0", "0", "-Profundidade/2 + Profundidade*0.15", "Largura", "Altura", "Profundidade*0.3", qa),
na("concha", "Concha", "0", "0", "Profundidade*0.1", [["0.45", "0"], ["0.75", "Altura*0.2"], ["1", "Altura*0.5"], ["0.9", "Altura*0.8"], ["0.6", "Altura*0.97"], ["0.3", "Altura"]],
{ ex: "Largura/2*0.92", ez: "Profundidade*0.4", mat: qa })];
},
"hid-chuveiro": function () {
return [ma("haste", "Haste", "y", "0", "0", "0.012", "0.012", "Altura", oa),
ma("braco", "Braço", "z", "0", "Altura - 0.012", "0", "0.012", "Profundidade - Largura/2", oa),
na("crivo", "Crivo", "0", "Altura - 0.012 - Altura*0.3", "Profundidade - Largura/2", [["1", "0"], ["1", "Altura*0.06"], ["0.35", "Altura*0.3"]], { ex: "Largura/2", ez: "Largura/2", mat: oa })];
},
"hid-ducha-higienica": function () {
var ld = "Largura/2";
return [ma("canopla", "Canopla", "z", "0", ld, "0", "Largura/2 - 0.005", "0.01", oa),
ma("corpo", "Corpo do registro", "z", "0", ld, "0.01", "0.014", "Profundidade*0.6", oa),
ma("volante", "Volante", "y", "0", ld + " + 0.014", "Profundidade*0.4", "0.018", "0.012", oa),
ma("ducha", "Ducha", "y", "0", "0.04", "Profundidade - 0.014", "0.011", "Altura - 0.04", oa)];
},
"hid-torneira": function () {
var ld = "Largura/2";
return [ma("canopla", "Canopla", "y", "0", "0", ld, "Largura*0.4", "0.02", oa),
ma("corpo", "Corpo", "y", "0", "0", ld, "0.015", "Altura*0.85", oa),
ma("bica", "Bica", "z", "0", "Altura*0.85 - 0.012", ld, "0.01", "Profundidade - Largura/2", oa),
ma("arejador", "Arejador", "y", "0", "Altura*0.85 - 0.032", "Profundidade - 0.012", "0.012", "0.02", oa),
ma("volante", "Volante", "y", "0", "Altura*0.85", ld, "Largura/2", "Altura*0.15", oa)];
},
"hid-misturador": function () {
var ld = "Largura/2";
return [ma("canopla-af", "Canopla (fria)", "z", "0.04", "0.03", "0", "0.03", "0.01", oa),
ma("canopla-aq", "Canopla (quente)", "z", "-0.04", "0.03", "0", "0.03", "0.01", oa),
ma("corpo-af", "Registro (frio)", "z", "0.04", "0.03", "0.01", "0.015", "Profundidade*0.4", oa),
ma("corpo-aq", "Registro (quente)", "z", "-0.04", "0.03", "0.01", "0.015", "Profundidade*0.4", oa),
ma("volante-af", "Volante (frio)", "z", "0.04", "0.03", "Profundidade*0.4", "0.025", "0.015", oa),
ma("volante-aq", "Volante (quente)", "z", "-0.04", "0.03", "Profundidade*0.4", "0.025", "0.015", oa),
ma("cruzeta", "Cruzeta", "x", "-0.04", "0.03", "0.012", "0.01", "0.08", oa),
ma("coluna-central", "Coluna central", "y", "0", "0.03", "0.012", "0.012", "Altura - 0.042", oa),
ma("bica", "Bica", "z", "0", "Altura - 0.012", "0", "0.011", "Profundidade", oa)];
}
};
function wa(ld) {
return function () {
var md = "Profundidade/2", nd = "Altura - Profundidade/2";
var od = [ma("corpo", "Corpo", "x", "-Comprimento/2", "0", "0", md, "Comprimento", oa),
ma("castelo", "Castelo", "y", "0", "0", "0", "Profundidade*0.35", "(" + nd + ")*0.4", oa)];
if (ld === "esfera") {
od.push(ma("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + nd + ") - 0.008", oa));
od.push(la("alavanca", "Alavanca", "0", "(" + nd + ") - 0.008", "0", "Comprimento*0.8", "0.008", "Profundidade*0.3", "Vermelho"));
} else {
od.push(ma("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + nd + ") - 0.012", oa));
od.push(ma("volante", "Volante", "y", "0", "(" + nd + ") - 0.012", "0", ld === "pressao" ? "Profundidade*0.4" : md, "0.012", ld === "pressao" ? oa : "Vermelho"));
}
return od;
};
}
va["hid-registro-gaveta"] = wa("gaveta");
va["hid-registro-pressao"] = wa("pressao");
va["hid-registro-esfera"] = wa("esfera");
va["hid-valvula-descarga"] = function () {
var ld = "-Embutir-0.045";
return [ma("corpo", "Corpo da base", "z", "0", "0", ld, "0.026", "0.083", "Latão"),
ma("flange", "Flange do assento do castelo", "z", "0", "0", ld + "+0.0745", "0.034", "0.0085", "Latão"),
ma("entrada", "Bocal de entrada (rosca fêmea)", "y", "0", "0", "-Embutir", "0.0215", "Altura_base*0.5-0.0125", "Latão"),
ma("sextavado", "Sextavado da entrada", "y", "0", "Altura_base*0.5-0.0125", "-Embutir", "0.018", "0.0125", "Latão"),
ma("saida", "Bocal de saída", "y", "0", "-Altura_base*0.5+0.009", "-Embutir", "0.0155", "Altura_base*0.5-0.009-0.014", "Latão"),
ma("porca-nylon", "Porca de nylon da saída", "y", "0", "-Altura_base*0.5", "-Embutir", "0.0285", "0.025", "Branco"),
la("orelha-esq", "Orelha de fixação esquerda", "-0.03125", "0", ld + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
la("orelha-dir", "Orelha de fixação direita", "0.03125", "0", ld + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
ma("castelo", "Castelo", "z", "0", "0", ld + "+0.0825", "0.0205", "0.018", "Latão"),
ma("haste", "Haste de acionamento", "z", "0", "0", ld + "+0.1003", "0.005", "0.0162", oa),
la("plaqueta", "Plaqueta cromada", "0", "0", ld + "+0.1185", "0.024", "0.017", "0.004", oa),
ma("parafuso", "Parafuso de latão", "z", "0", "0", ld + "+0.1205", "0.0045", "0.0015", "Latão"),
la("placa", "Acabamento na parede", "0", "0", "0.002", "0.11", "0.11", "0.004", oa),
ma("botao", "Botão", "z", "0", "0", "0.004", "0.0155", "0.006", oa)];
};
va["hid-caixa-descarga-embutida"] = function () {
return [la("corpo", "Caixa embutida", "0", "0", "-Espessura*0.075", "Largura", "Altura", "Espessura*0.85", "Branco"),
la("placa", "Placa de acionamento", "0", "Altura*0.55", "Espessura*0.425", "Largura*0.7", "Altura*0.28", "Espessura*0.15", oa),
ma("botao-1", "Botão (descarga menor)", "z", "-Largura*0.12", "Altura*0.69", "Espessura*0.4", "0.02", "Espessura*0.1", "Branco"),
ma("botao-2", "Botão (descarga maior)", "z", "Largura*0.12", "Altura*0.69", "Espessura*0.4", "0.02", "Espessura*0.1", "Branco")];
};
va["hid-caixa-sifonada"] = function () {
return [la("corpo", "Corpo", "0", "-Altura", "0", "Largura", "Altura - 0.008", "Profundidade", "PVC"),
la("grelha", "Porta-grelha", "0", "-0.008", "0", "Largura", "0.008", "Profundidade", pa),
ma("grelha-ralo", "Grelha redonda", "y", "0", "-0.008", "0", "min(Largura; Profundidade)*0.36", "0.008", pa)];
};
va["hid-ralo"] = function () {
return [ma("corpo", "Corpo", "y", "0", "-Altura", "0", "min(Largura; Profundidade)/2*0.92", "Altura - 0.006", "PVC"),
ma("aro", "Aro", "y", "0", "-0.006", "0", "min(Largura; Profundidade)/2", "0.006", pa),
ma("grelha", "Grelha", "y", "0", "-0.002", "0", "min(Largura; Profundidade)/2*0.8", "0.002", "Preto")];
};
va["hid-ralo-linear"] = function () {
var ld = [la("canal", "Canal de inox", "0", "-Altura", "0", "Comprimento - 0.008", "Altura - 0.004", "Largura - 0.012", pa),
la("moldura", "Moldura", "0", "-0.004", "0", "Comprimento", "0.004", "Largura", pa),
la("grelha", "Grelha", "0", "-0.002", "0", "Comprimento - 0.012", "0.002", "Largura - 0.016", pa, "1 - Grelha_lisa"),
la("tampa-lisa", "Tampa lisa rebaixada", "0", "-0.012", "0", "Comprimento - 0.012", "0.004", "Largura - 0.016", pa, "Grelha_lisa"),
la("peca-porcelanato", "Peça de porcelanato (recebida na tampa)", "0", "-0.008", "0", "Comprimento - 0.016", "0.008", "Largura - 0.02", "Cinza claro", "Grelha_lisa"),
ma("corpo-saida", "Corpo de saída", "y", "se(Saida_pos > 0.5; Comprimento/2 - 0.05; 0)", "-Altura - Altura_saida", "0", "max(0.02; se(DN_saida > 0; DN_saida; 40)/2000 + 0.008)", "Altura_saida + 0.002", "PVC")];
var md, nd = 14;
for (md = 0; md < nd; md++) ld.push(la("fenda-" + (md + 1), "Fenda " + (md + 1), "-(Comprimento - 0.03)/2 + (Comprimento - 0.03)*" + (md + 0.5) / nd, "-0.0024", "0", "(Comprimento - 0.03)/" + (nd * 2.4), "0.0026", "Largura - 0.03", "Preto", "1 - Grelha_lisa"));
ld.forEach(function (od) { od.visivel = od.visivel ? "Desenho_ralo < 1 e (" + od.visivel + ")" : "Desenho_ralo < 1"; });
ld.push({ id: "ficha", nome: "Ralo linear (forma da ficha)", forma: "gerada", gerador: "ralo_linear", x: "0", y: "0", z: "0", visivel: "Desenho_ralo > 0",
p: { L: "Comprimento", W: "Largura", H: "Altura", Hs: "Altura_saida", des: "Desenho_ralo", sp: "se(Saida_pos > 0.5; 1; 0)" }, material: "Material",
env: { x: "0", y: "-Altura - Altura_saida", z: "0", dx: "Comprimento", dy: "Altura + Altura_saida", dz: "Largura" } });
return ld;
};
function xa() {
return [ma("corpo", "Corpo", "y", "0", "-Altura", "0", "Diametro/2", "Altura - 0.02", "PVC"),
ma("tampa", "Tampa", "y", "0", "-0.02", "0", "Diametro/2", "0.02", "Cinza claro"),
la("puxador", "Puxador da tampa", "0", "-0.01", "0", "Diametro*0.25", "0.01", "0.012", "Cinza escuro")];
}
va["hid-caixa-gordura"] = xa;
va["hid-caixa-inspecao"] = xa;
function ya(ld) {
return function () {
var md = "Diametro/2", nd = "Altura";
var od = ld
? [["0.97", "0"], ["0.97", nd + "*0.9"], ["1", nd + "*0.9"], ["1", nd + "*0.93"], ["0.9", nd + "*0.93"], ["0.3", nd + "*0.985"]]
: [["0.88", "0"], ["0.97", nd + "*0.93"], ["1", nd + "*0.93"], ["1", nd + "*0.96"], ["0.92", nd + "*0.96"], ["0.85", nd + "*0.985"], ["0.15", nd]];
od = od.map(function (qd) { return [md + "*" + qd[0], qd[1]]; });
var pd = [na("corpo", "Reservatório", "0", "0", "0", od, { mat: ld ? "Concreto" : "Polietileno azul" })];
if (ld) pd.push(ma("boca", "Boca de inspeção", "y", "0", nd + "*0.985", "0", md + "*0.3", nd + "*0.015", "Cinza escuro"));
pd.push(ma("tubo-entrada", "Tubo de entrada", "x", "-" + md, nd + "*0.985 - 0.015", "0", "0.015", "0.1", "PVC"));
pd.push(ma("tubo-saida", "Tubo de saída", "x", md + "*0.88", "0.02", "0", "0.02", md + "*0.12", "PVC"));
return pd;
};
}
va["hid-caixa-dagua"] = ya(false);
va["hid-cisterna"] = ya(true);
va["hid-reservatorio-tanque"] = ya(false);
va["hid-bomba"] = function () {
var ld = "se(Eixo_succao > 0; Eixo_succao; 0.03 + Largura/2)";
return [la("base", "Base", "0", "0", "0", "Comprimento", "0.03", "Largura", "Cinza escuro"),
ma("motor", "Motor", "x", "-Comprimento/2 + Comprimento*0.4", ld, "0", "Largura*0.4", "Comprimento*0.5", "Azul"),
ma("ventilador", "Tampa do ventilador", "x", "-Comprimento/2 + Comprimento*0.9", ld, "0", "Largura*0.34", "Comprimento*0.1", "Preto"),
la("caixa-ligacao", "Caixa de ligação", "-Comprimento/2 + Comprimento*0.65", ld + " + Largura*0.4", "0", "Comprimento*0.14", "Largura*0.12", "Largura*0.2", "Preto"),
ma("voluta", "Voluta", "x", "-Comprimento/2 + Comprimento*0.18", ld, "0", "Largura/2", "Comprimento*0.22", "Ferro fundido"),
ma("succao", "Boca de sucção", "x", "-Comprimento/2", ld, "0", "Largura*0.14", "Comprimento*0.18", "Ferro fundido"),
ma("recalque", "Boca de recalque", "y", "-Comprimento/2 + Comprimento*0.3", ld, "0", "Largura*0.12", "Altura - (" + ld + ")", "Ferro fundido")];
};
va["hid-hidrante-abrigo"] = function () {
var ld = "0.04";
var md = "0.008";
return [la("corpo", "Fundo do abrigo", "0", "0", "-Profundidade/2 + " + md + "/2", "Largura", "Altura", md, "Vermelho"),
la("lat-esq", "Lateral (esquerda)", "-Largura/2 + " + md + "/2", "0", "0", md, "Altura", "Profundidade", "Vermelho"),
la("lat-dir", "Lateral (direita)", "Largura/2 - " + md + "/2", "0", "0", md, "Altura", "Profundidade", "Vermelho"),
la("teto", "Teto", "0", "Altura - " + md, "0", "Largura", md, "Profundidade", "Vermelho"),
la("piso", "Fundo de baixo", "0", "0", "0", "Largura", md, "Profundidade", "Vermelho"),
la("vidro", "Porta de vidro", "0", "Altura*0.06", "Profundidade/2 - 0.005", "Largura - 2*" + ld, "Altura - 0.12*Altura", "0.01", ra),
la("moldura-sup", "Moldura (alto)", "0", "Altura - " + ld, "Profundidade/2 - 0.01", "Largura", ld, "0.02", "Vermelho"),
la("moldura-inf", "Moldura (baixo)", "0", "0", "Profundidade/2 - 0.01", "Largura", ld, "0.02", "Vermelho"),
la("moldura-esq", "Moldura (esquerda)", "-Largura/2 + " + ld + "/2", "0", "Profundidade/2 - 0.01", ld, "Altura", "0.02", "Vermelho"),
la("moldura-dir", "Moldura (direita)", "Largura/2 - " + ld + "/2", "0", "Profundidade/2 - 0.01", ld, "Altura", "0.02", "Vermelho"),
ma("rolo", "Mangueira enrolada", "z", "Largura*0.15", "Altura*0.5", "-Profundidade/2 + 0.03", "Altura*0.18", "Profundidade*0.4", "Branco"),
ma("registro", "Registro", "z", "-Largura*0.25", "Altura*0.35", "-Profundidade/2", "0.03", "Profundidade*0.5", "Latão")];
};
va["hid-extintor"] = function () {
var ld = "Diametro/2", md = "Altura";
return [na("cilindro", "Cilindro", "0", "0", "0", [[ld + "*0.62", "0"], [ld, md + "*0.05"], [ld, md + "*0.74"], [ld + "*0.55", md + "*0.84"], [ld + "*0.2", md + "*0.88"]], { mat: "Vermelho" }),
ma("cabeca", "Cabeça e válvula", "y", "0", md + "*0.88", "0", ld + "*0.3", md + "*0.1", "Preto"),
la("alavanca", "Alavanca", "0", md + " - 0.012", "0", "0.03", "0.012", "Diametro*0.9", "Preto"),
ma("manometro", "Manômetro", "z", "0", md + "*0.9", "0", "0.018", ld + "*0.3", oa),
ma("mangueira", "Mangueira", "y", ld + " + 0.008", md + "*0.42", "0", "0.006", md + "*0.46", "Preto"),
ma("difusor", "Difusor", "y", ld + " + 0.008", md + "*0.36", "0", "0.009", md + "*0.06", "Preto"),
la("presilha", "Presilha da mangueira", ld + " - 0.002", md + "*0.36", "0", "0.016", "0.012", "0.02", "Preto")];
};
va["hid-sprinkler"] = function () {
return [ma("niple", "Rosca", "y", "0", "-Altura*0.3", "0", "0.0107", "Altura*0.3", "Latão"),
ma("corpo", "Corpo (chaves da rosca)", "y", "0", "-Altura*0.5", "0", "0.0095", "Altura*0.2", "Latão"),
la("braco-1", "Braço (1)", "Diametro*0.33", "-Altura + 0.003", "0", "0.004", "Altura*0.5", "0.008", "Latão"),
la("braco-2", "Braço (2)", "-Diametro*0.33", "-Altura + 0.003", "0", "0.004", "Altura*0.5", "0.008", "Latão"),
ma("bulbo", "Ampola", "y", "0", "-Altura*0.9", "0", "0.003", "Altura*0.25", "Vermelho"),
ma("defletor", "Defletor", "y", "0", "-Altura", "0", "Diametro/2", "0.003", "Latão")];
};
var za = 3200;
var Aa = 2000;
function Ba(ld, md, nd) { U.forEach(function (od) { if (od.id === ld) od.geo.forEach(function (pd) { if (pd.nome === md) pd.def = nd; }); }); }
Ba("hid-chuveiro", "Largura", 0.15); Ba("hid-chuveiro", "Altura", 0.35); Ba("hid-chuveiro", "Profundidade", 0.25);
Ba("hid-ducha-higienica", "Largura", 0.168); Ba("hid-ducha-higienica", "Altura", 0.16); Ba("hid-ducha-higienica", "Profundidade", 0.09);
Ba("hid-misturador", "Largura", 0.14); Ba("hid-misturador", "Altura", 0.16); Ba("hid-misturador", "Profundidade", 0.17);
var Ca = b("HidLouca", "hidlouca.js");
var Da = "Forma 3D desenhada pela RA a partir das cotas do catálogo (curvas, raios, espessuras e a posição de metais/sifão são proporção de desenho, não cota do fabricante): para o objeto oficial, importe a família do fabricante (Biblioteca de famílias › Importar família).";
function Ea(ld, md, nd, od, pd) { var qd = Fa(ld, md, nd, od, pd); qd.instancia = true; return qd; }
function Fa(ld, md, nd, od, pd, qd) { return { nome: ld, tipoDado: md, def: nd, faixa: null, le: qd || null, desc: pd, grupo: od, semConferir: true }; }
function Ga(ld, md, nd) { return function (od) { return { v: ld.test(f(od.descricao)) ? md : nd, origem: "catalogo" }; }; }
var Ha = Fa("Com_metais", "simnao", true, "Instalação", "Desenha os metais, a válvula, o sifão e os engates (desligue quando a torneira/o sifão for outra família)");
function Ia(ld, md) {
var nd = "Bancada de pedra"; md = md || {};
return [Ea("Com_pedra", "simnao", false, nd, "Desenha a bancada de pedra sob a cuba, com o recorte, a saia e o frontão"),
Ja(Ea("Pedra_material", "texto", ld, nd, "Pedra da bancada (as do módulo de marmoraria)"), Ka(ld)),
Ea("Pedra_outra", "texto", "", nd, "Outra pedra: digite o nome; preenchido, vale no lugar da lista"),
Ea("Pedra_comprimento", "comprimento", md.comp || 1.2, nd, "Comprimento do tampo"), Ea("Pedra_profundidade", "comprimento", md.prof || 0.55, nd, "Profundidade do tampo, da parede à borda da frente"),
Ea("Pedra_espessura", "comprimento", 0.02, nd, "Espessura da pedra"),
Ea("Pedra_posicao", "comprimento", 0, nd, "Da ponta esquerda do tampo ao eixo da cuba; 0 = cuba no meio"),
Ea("Frontao_altura", "comprimento", 0.1, nd, "Altura do frontão (rodabanca) no fundo; 0 = sem"),
Ea("Saia_altura", "comprimento", md.saia || 0.1, nd, "Altura da saia medida do topo do tampo; 0 = sem"),
Ea("Pedra_borda_boleada", "simnao", true, nd, "Quina boleada na borda da frente e no recorte da cuba de embutir")];
}
function Ja(ld, md) { ld.opcoes = md; return ld; }
function Ka(ld) {
var md = b("MarmorariaDados", "marmorariadados.js"), nd = [ld];
((md && md.pedras) || []).forEach(function (od) { if (od.nome.indexOf("(") < 0 && nd.indexOf(od.nome) < 0) nd.push(od.nome); });
if (nd.length < 2) ["Branco Dallas", "Preto São Gabriel", "Cinza Corumbá", "Verde Ubatuba"].forEach(function (od) { if (nd.indexOf(od) < 0) nd.push(od); });
return nd;
}
var La = Fa("Tampa_aberta", "simnao", true, "Instalação", "Tampa do assento levantada (padrão: sim — a vista de cima mostra a abertura do assento, não um bloco)");
var Ma = "Adaptadores (Traçar)";
var Na = [Fa("Ad_entrada", "numero", 0, Ma, "DN do adaptador da entrada (boia), mm"), Fa("Y_entrada", "numero", 0, Ma, "Cota do eixo da entrada (boia) acima da base (m); 0 = 86 % do corpo"), Fa("Ad_saida", "numero", 0, Ma, "DN do adaptador da saída, mm"), Fa("Y_saida", "numero", 0, Ma, "Cota do eixo da saída acima da base (m); 0 = 3 cm"),
Fa("Ad_saida2", "numero", 0, Ma, "DN da 2ª saída (coluna exclusiva da válvula de descarga), mm; 0 = sem"), Fa("Ang_saida2", "numero", 0, Ma, "Ângulo da 2ª saída (rad, a partir da 1ª)"),
Fa("Ad_extravasor", "numero", 0, Ma, "DN do adaptador do extravasor (ladrão), mm; 0 = sem"), Fa("Ang_extravasor", "numero", 0, Ma, "Ângulo do extravasor (rad, a partir da saída)"), Fa("Y_extravasor", "numero", 0, Ma, "Cota do eixo do extravasor acima da base (m)"),
Fa("Ad_limpeza", "numero", 0, Ma, "DN do adaptador da limpeza, mm; 0 = sem"), Fa("Ang_limpeza", "numero", 0, Ma, "Ângulo da limpeza (rad, a partir da saída)"), Fa("Y_limpeza", "numero", 0, Ma, "Cota do eixo da limpeza acima da base (m)")];
Na.forEach(function (ld) { ld.instancia = true; });
var Oa = Fa("Com_ligacoes", "simnao", true, "Instalação", "Desenha as ligações da caixa: entrada com torneira de boia, saída e limpeza com registro de gaveta, extravasor com tubo descendente (DN em DN_entrada, DN_saida, DN_extravasor, DN_limpeza; 0 = 25/32/32/32 mm)");
var Pa = [D("Corpo_diametro", 0.332, [0.2, 0.5], n("A"), "Ø do tambor (letra A da ficha, pág. 8)"), D("Corpo_altura", 0.201, [0.1, 0.5], n("B"), "Altura do tambor sob a tampa (letra B, pág. 8)"),
D("Largura_bocais", 0.424, [0.3, 0.7], n("C1"), "Largura nos bocais, eixo X (letra C1, pág. 8)"), D("Largura_bocais_z", 0.386, [0.3, 0.7], n("C2"), "Largura nos bocais, eixo Z (letra C2, pág. 8)"),
D("Tampa_lado", 0.321, [0.2, 0.5], n("F"), "Lado da tampa quadrada (letra F, pág. 8)"), D("Tampa_esp", 0.047, [0.02, 0.1], n("G"), "Espessura da tampa (letra G, pág. 8)")];
function Qa(ld) { return /Jardim|Tanque/i.test(ld) ? 0 : /PressMatic|Press /i.test(ld) ? 6 : /Cozinha|Pia/i.test(ld) ? (/Parede/i.test(ld) ? 4 : 3) : /Parede|Longa/i.test(ld) ? 5 : /Bica Alta/i.test(ld) ? 2 : 1; }
function Ra(ld) { return /Bid[eê]/i.test(ld) ? 4 : /Cozinha|Pia/i.test(ld) ? (/Parede/i.test(ld) ? 3 : 2) : /Parede|Banheira|Chuveiro|Ducha/i.test(ld) ? 1 : 0; }
var Sa = {
"hid-torneira": [[0.057, 0.118, 0.108], [0.060, 0.083, 0.154], [0.099, 0.210, 0.178], [0.099, 0.347, 0.233], [0.099, 0.310, 0.257], [0.057, 0.094, 0.150], [0.046, 0.118, 0.135]],
"hid-misturador": [[0.260, 0.210, 0.176], [0.260, 0.090, 0.170], [0.322, 0.347, 0.233], [0.322, 0.294, 0.257], [0.230, 0.054, 0.110]] };
var Ta = "Prolongador DN 300 entre o corpo e o porta-tampa (0 = sem): o corpo e as bocas descem essa altura e a tampa fica no piso. Altura útil: Amanco 70900 = 170 mm, 70901 = 390 mm (FT pág. 10); Tigre 27801552 (cortável)";
var Ua = [Fa("Estilo_amanco", "simnao", false, "Forma 3D", "Caixa Amanco pelo desenho da ficha FTC000003 (PVC bege, bolsas abertas, sifão/calha, tampa redonda na moldura quadrada) — o tipo da ficha liga"),
Fa("Com_tampa", "simnao", true, "Forma 3D", "Desenha o porta-tampa e a tampa (o corpo vendido sozinho não os inclui)"), Fa("Com_cesto", "simnao", false, "Forma 3D", "Desenha o cesto de limpeza da caixa de gordura"),
Fa("Bocal_saida", "comprimento", 0, "Dimensões", "Do eixo da caixa à ponta da bolsa de saída (desenho da ficha)"), Fa("Bocal_entrada", "comprimento", 0, "Dimensões", "Do eixo da caixa à ponta das bolsas de entrada (desenho da ficha)"),
Fa("Desnivel_entrada", "comprimento", 0, "Dimensões", "Eixo da entrada acima do eixo da saída (desenho da ficha)")];
var Va = Fa("Desenho_louca", "inteiro", 0, "Forma 3D", "Código da louça cujo desenho cotado dá a forma (silhuetas de lado, de frente e de cima); 0 = a forma geral, só com as cotas da ficha"),
Wa = Fa("Desenho_coluna", "inteiro", 0, "Forma 3D", "Código da coluna cujo desenho cotado dá a forma; 0 = a coluna geral");
var Xa = {
"hid-bacia-caixa-acoplada": { g: "bacia_caixa", p: { L: "Largura", C: "Comprimento", Hb: "Altura_borda", Ht: "Altura_total", Pc: "Prof_caixa", Ep: "Esgoto_parede", Aa: "Agua_altura", Al: "Agua_lateral", aberta: "Tampa_aberta", metais: "Com_metais", reto: "Formato_reto", alavanca: "Alavanca_lateral", des: "Desenho_louca" },
env: ["0", "0", "-Esgoto_parede + Comprimento/2", "Largura", "Altura_total", "Comprimento"], x: [Ha, La, Fa("Formato_reto", "simnao", false, "Forma 3D", "Bacia e assento de cantos retos (Celite 54361/54359/66353); não = arredondada"),
Fa("Alavanca_lateral", "simnao", false, "Forma 3D", "Descarga por alavanca na frente da caixa (Celite 54361/54359); não = botão duplo na tampa"), Va] },
"hid-bacia-convencional": { g: "bacia_valvula", p: { L: "Largura", C: "Comprimento", Hb: "Altura_borda", Ep: "Esgoto_parede", Aa: "Agua_altura", Al: "Agua_lateral", aberta: "Tampa_aberta", metais: "Com_metais", des: "Desenho_louca" },
env: ["0", "0", "-Esgoto_parede + Comprimento/2", "Largura", "Altura_borda", "Comprimento"], x: [Ha, La, Va] },
"hid-lavatorio-coluna": { g: "lavatorio", p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "Altura_cuba", Rc: "Raio_coluna", Aa: "Agua_altura", Ea: "Esgoto_altura", Af: "Agua_afastamento", suspenso: "0", reta: "Coluna_reta", metais: "Com_metais", semColuna: "Sem_coluna", costas: "Costas_altura", des: "Desenho_louca", colDes: "Desenho_coluna" },
env: ["0", "se(Sem_coluna; Altura_borda - Altura_cuba; 0)", "0", "Largura", "se(Costas_altura > 0; Costas_altura; se(Sem_coluna; Altura_cuba; Altura_borda))", "Profundidade"], x: [Ha, Fa("Coluna_reta", "simnao", false, "Forma 3D", "Coluna lisa e reta (Celite 12201); não = coluna com cintura e pé aberto"),
Fa("Sem_coluna", "simnao", false, "Forma 3D", "Lavatório preso só na parede ou apoiado em bancada, com o sifão aparente (Celite 91038, 32036, 04013, 10165)"),
Fa("Costas_altura", "comprimento", 0, "Forma 3D", "Altura do painel de louça na parede, a partir do pé da bacia (Celite 04038, cota E); 0 = não tem"), Va, Wa] },
"hid-lavatorio-suspenso": { g: "lavatorio", p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "Altura_cuba", Rc: "0.055", Aa: "Agua_altura", Ea: "Esgoto_altura", Af: "Agua_afastamento", suspenso: "1", metais: "Com_metais", des: "Desenho_louca", colDes: "Desenho_coluna" },
env: ["0", "Altura_borda - Altura_cuba", "0", "Largura", "Altura_cuba", "Profundidade"], x: [Ha, Va, Wa] },
"hid-cuba-apoio": { g: "cuba", p: { W: "Largura", P: "Profundidade", Hc: "Altura_cuba", Ea: "Esgoto_abaixo_tampo", Dp: "Distancia_parede", modelo: "Modelo_cuba", ret: "Retangular", metais: "Com_metais", parede: "Torneira_de_parede", Aw: "Agua_acima_tampo", Af: "Agua_afastamento", quente: "Agua_quente", des: "Desenho_louca", Ab: "Agua_abaixo_tampo", Ed: "Engate_diametro", pd: "Com_pedra", pdC: "Pedra_comprimento", pdP: "Pedra_profundidade", pdE: "Pedra_espessura", pdX: "Pedra_posicao", pdF: "Frontao_altura", pdS: "Saia_altura", pdB: "Pedra_borda_boleada", pedra: "@Pedra_material", pedraOutra: "@Pedra_outra", cod: "@Codigo" },
env: ["0", "0", "0", "Largura", "Altura_cuba", "Profundidade"],
x: [Ha, Fa("Modelo_cuba", "inteiro", 0, "Forma 3D", "0 = de apoio (sobre o tampo), 1 = de embutir/sobrepor (a cuba que não diz \"de apoio\" nem \"semi-encaixe\" é de embutir), 2 = de semi-encaixe — lido da descrição do catálogo", function (ld) { var md = f(ld.descricao); return { v: /APOIO/i.test(md) ? 0 : (/SEMI/i.test(md) ? 2 : 1), origem: "catalogo" }; }),
Fa("Retangular", "simnao", false, "Forma 3D", "Cuba retangular/quadrada (lido da descrição do catálogo); não = oval/redonda", Ga(/RETANG|QUADRAD|QR?\s*\d/i, 1, 0)), Va].concat(Ia("Branco Dallas")) },
"hid-pia-cozinha": { g: "pia", p: { L: "Largura", P: "Profundidade", Hc: "Altura_cuba", metais: "Com_metais", Dp: "Distancia_parede", pd: "Com_pedra", pdC: "Pedra_comprimento", pdP: "Pedra_profundidade", pdE: "Pedra_espessura", pdX: "Pedra_posicao", pdF: "Frontao_altura", pdS: "Saia_altura", pdB: "Pedra_borda_boleada", pedra: "@Pedra_material", pedraOutra: "@Pedra_outra", cod: "@Codigo" }, env: ["0", "-Altura_cuba", "0", "Largura", "Altura_cuba", "Profundidade"], x: [Ha] },
"hid-tanque-lavar": { g: "tanque", p: { W: "Largura", P: "Profundidade", H: "Altura", metais: "Com_metais", des: "Desenho_louca" }, env: ["0", "0", "0", "Largura", "Altura", "Profundidade"], x: [Ha, Va] },
"hid-mictorio": { g: "mictorio", p: { W: "Largura", P: "Profundidade", H: "Altura", Ya: "Agua_altura", Ye: "Esgoto_altura", metais: "Com_metais", des: "Desenho_louca" }, env: ["0", "0", "0", "Largura", "Altura", "Profundidade"], x: [Ha, Va] },
"hid-chuveiro": { g: "chuveiro", p: { L: "se(Eletrico; Largura; Cl_diametro)", H: "se(Eletrico; Altura; Cl_queda)", P: "se(Eletrico; Profundidade; Cl_alcance)", eletrico: "Eletrico", est: "1", des: "Desenho_chuveiro" },
env: ["0", "se(Eletrico; 0; -Cl_queda)", "se(No_teto; 0; se(Eletrico; Profundidade; Cl_alcance)/2)", "se(Eletrico; Largura; Cl_diametro)", "se(Eletrico; Altura; Cl_queda)", "se(Eletrico; Profundidade; Cl_alcance)"],
x: [Fa("Eletrico", "simnao", false, "Instalação", "Chuveiro elétrico (corpo com resistência) no lugar da ducha metálica — mantém o desenho de chuveiro elétrico"),
Fa("No_teto", "simnao", false, "Forma 3D", "Chuveiro de teto: a peça desce do ponto, centrada nele"),
Fa("Desenho_chuveiro", "inteiro", 0, "Forma 3D", "Forma própria do desenho cotado Docol: 0 = Clássico; 1 e 2 Square, 3 e 4 Bilbao, 5 e 6 Fiji, 7 Technoshower, 8 e 9 Barcelona, 10 Clássico de teto, 11 a 15 Lumina (cromado e cores), 16 Tradicional de teto, 17 BonnaDucha de teto, 18 Éden, 19 BonnaDucha, 20 Alta Segurança"),
Fa("Cl_diametro", "comprimento", 0.0958, "Dimensões", "Ø do crivo do Docol Clássico (catálogo geral pág. 186: 95,8 mm) — chuveiro de parede NÃO elétrico"),
Fa("Cl_queda", "comprimento", 0.1137, "Dimensões", "Do eixo do braço à face do crivo (pág. 186: 113,7 mm)"),
Fa("Cl_alcance", "comprimento", 0.2237, "Dimensões", "Da parede à borda do crivo (pág. 186: 223,7 mm)")] },
"hid-ducha-higienica": { g: "ducha_higienica", p: { W: "Largura", H: "Altura", P: "Profundidade", des: "Desenho_ducha" }, env: ["0", "-Altura*0.8", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [Fa("Desenho_ducha", "inteiro", 0, "Forma 3D", "Forma própria do desenho cotado Docol (volante da linha, canopla e gatilho); 0 = a ducha genérica da família")] },
"hid-torneira": { g: "torneira", p: { W: "Largura", H: "Altura", P: "Profundidade", modelo: "Modelo_torneira", uso: "Uso_metal", des: "Desenho_metal" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"],
x: [Fa("Desenho_metal", "inteiro", 0, "Forma 3D", "Forma própria da linha, do desenho cotado: 0 = a forma do uso; 1 e 2 Square de parede, 3 e 4 Epic de mesa, 5 Mangiare, 6 City de parede, 7 longa 1158, 8 a 12 Brilho (mesa, bica alta, misturador, tanque 1134, jardim 1130), 13 a 18 Pertutti, 19 a 26 cozinha Brilho e Pertutti, 27 a 31 Itapema Bella, 32 a 34 Delicatta, 35 a 39 Riva, 40 a 43 Docolinova, 44 a 48 Street, 49 a 52 Triplus, 53 a 57 Lóggica, 58 a 61 Next, 62 a 66 City, 67 a 70 City preta e branca, 71 a 83 Square, Square Edge e Square Cross, 84 a 86 Epic, 87 a 92 Kira, 93 a 97 Priori, 98 a 102 Provence, 103 a 107 Astor, 108 a 111 Match, 112 a 116 Adhara, 117 a 128 Stillo, 129 Uno monobloco, 130 a 143 cozinha Itapema Bella, Delicatta e Riva, 144 a 155 cozinha Vitta, Inova e Trio, 156 a 167 cozinha Street, Triplus e Uno, 168 a 181 cozinha City, Degusto, Áttica, Lóggica e Monet, 182 a 195 monocomandos Epic, Priori, Kira, Monet, Lóggica, Nexus e Prinz, 196 a 204 cozinha Massima, Bistrô, Lóggica, Prinz e Novità, 205 a 212 Trio, 213 a 221 ResidencialFlex, 222 a 241 sensor e PressMatic, 242 a 251 Fiesta, 252 a 257 cozinha com saída para filtro, 258 a 260 Way, 261 boia, 262 a 268 termostáticos e bases embutidas"),
Fa("Modelo_torneira", "inteiro", 0, "Forma 3D", "0 = de parede (origem no ponto de água da parede), 1 = de mesa (origem na base, sobre o tampo) — lido da descrição do catálogo", Ga(/MESA/i, 1, 0)),
Fa("Uso_metal", "inteiro", -1, "Forma 3D", "Forma da torneira: 0 jardim/tanque, 1 lavatório de mesa, 2 mesa bica alta, 3 cozinha de mesa, 4 cozinha de parede, 5 parede longa, 6 fechamento automático, 7 fechamento automático inclinado (-1 = pelo modelo) — lido da descrição do catálogo", function (ld) { return { v: Qa(f(ld.descricao)), origem: "catalogo" }; })] },
"hid-misturador": { g: "misturador", p: { W: "Largura", H: "Altura", P: "Profundidade", modelo: "Modelo_torneira", uso: "Uso_metal", des: "Desenho_metal" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"],
x: [Fa("Desenho_metal", "inteiro", 0, "Forma 3D", "Forma própria da linha, do desenho cotado: 0 = a forma do uso; 1 e 2 Square de parede, 3 e 4 Epic de mesa, 5 Mangiare, 6 City de parede, 7 longa 1158, 8 a 12 Brilho (mesa, bica alta, misturador, tanque 1134, jardim 1130), 13 a 18 Pertutti, 19 a 26 cozinha Brilho e Pertutti, 27 a 31 Itapema Bella, 32 a 34 Delicatta, 35 a 39 Riva, 40 a 43 Docolinova, 44 a 48 Street, 49 a 52 Triplus, 53 a 57 Lóggica, 58 a 61 Next, 62 a 66 City, 67 a 70 City preta e branca, 71 a 83 Square, Square Edge e Square Cross, 84 a 86 Epic, 87 a 92 Kira, 93 a 97 Priori, 98 a 102 Provence, 103 a 107 Astor, 108 a 111 Match, 112 a 116 Adhara, 117 a 128 Stillo, 129 Uno monobloco, 130 a 143 cozinha Itapema Bella, Delicatta e Riva, 144 a 155 cozinha Vitta, Inova e Trio, 156 a 167 cozinha Street, Triplus e Uno, 168 a 181 cozinha City, Degusto, Áttica, Lóggica e Monet, 182 a 195 monocomandos Epic, Priori, Kira, Monet, Lóggica, Nexus e Prinz, 196 a 204 cozinha Massima, Bistrô, Lóggica, Prinz e Novità, 205 a 212 Trio, 213 a 221 ResidencialFlex, 222 a 241 sensor e PressMatic, 242 a 251 Fiesta, 252 a 257 cozinha com saída para filtro, 258 a 260 Way, 261 boia, 262 a 268 termostáticos e bases embutidas"),
Fa("Modelo_torneira", "inteiro", 0, "Forma 3D", "0 = de parede, 1 = de mesa — lido da descrição do catálogo", Ga(/MESA/i, 1, 0)),
Fa("Uso_metal", "inteiro", -1, "Forma 3D", "Forma do misturador: 0 lavatório de mesa, 1 lavatório de parede, 2 cozinha de mesa, 3 cozinha de parede, 4 bidê (-1 = pelo modelo) — lido da descrição do catálogo", function (ld) { return { v: Ra(f(ld.descricao)), origem: "catalogo" }; })] },
"hid-registro-gaveta": { g: "registro", p: { des: "Desenho_registro", al: "Alavanca_largura", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "0", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "Altura/2", "Comprimento", "Profundidade", "Altura"],
x: [Fa("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 1 VS, 2 duas porcas, 3 compacto, 4 borboleta, 5 gaveta de acionamento restrito, 6 registro cromado de PVC"), Fa("Alavanca_largura", "comprimento", 0, "Dimensões", "Largura da alavanca (cota C da ficha); 0 = pela proporção do desenho"), Fa("Na_parede", "simnao", true, "Instalação", "Embutido na parede: castelo, canopla e volante para fora da parede (+Z); não = volante para cima (barrilete)")] },
"hid-registro-pressao": { g: "registro", p: { des: "Desenho_registro", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "1", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "Altura/2", "Comprimento", "Profundidade", "Altura"],
x: [Fa("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 6 = registro cromado de PVC (chuveiro)"), Fa("Na_parede", "simnao", true, "Instalação", "Embutido na parede: castelo, canopla e volante para fora da parede (+Z); não = volante para cima")] },
"hid-registro-esfera": { g: "registro", p: { des: "Desenho_registro", al: "Alavanca_largura", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "2", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "0", "Comprimento", "Altura", "Profundidade"],
x: [Fa("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 1 VS, 2 duas porcas, 3 compacto, 4 borboleta, 5 gaveta de acionamento restrito, 6 registro cromado de PVC"), Fa("Alavanca_largura", "comprimento", 0, "Dimensões", "Largura da alavanca (cota C da ficha); 0 = pela proporção do desenho"), Fa("Na_parede", "simnao", false, "Instalação", "Alavanca para fora da parede (+Z); não = alavanca para cima")] },
"hid-valvula-descarga": { g: "valvula_descarga", p: { W: "Largura", H: "Altura_base", P: "Profundidade", emb: "Embutir", acab: "Formato_acabamento", cod: "@Codigo" }, env: ["0", "0", "-Embutir+0.016", "Largura", "Altura", "Profundidade"], x: [] },
"hid-caixa-descarga-embutida": { g: "caixa_descarga_embutida", p: { W: "Largura", H: "Altura", E: "Espessura" }, env: ["0", "0", "-Espessura/2", "Largura", "Altura", "Espessura"], x: [] },
"hid-caixa-sifonada": { g: "caixa_sifonada", p: { W: "Largura", P: "Profundidade", H: "Altura", pf: "se(Peca_ficha; 1; 0)", dn: "se(DN_saida > 0; DN_saida; 50)", Pl: "Prolongador" }, env: ["0", "-Altura - Prolongador", "0", "Largura", "Altura + Prolongador", "Profundidade"],
x: [Fa("Peca_ficha", "simnao", false, "Forma 3D", "Corpo, grelha e bocas desenhados pelas cotas da ficha (o mesmo motor da peça do traçado, js/biminstgeo.js)"),
Fa("Diametro_corpo", "comprimento", 0, "Dimensões", "Ø do corpo pela ficha (as bocas ficam nesse raio); 0 = a regra antiga (a face da Largura)"),
Fa("Saida_altura", "comprimento", 0, "Dimensões", "Eixo da saída acima do fundo do corpo (hSaida da ficha); 0 = no fundo"), Ea("Prolongador", "comprimento", 0, "Dimensões", "Prolongador entre o corpo e o porta-grelha (0 = sem): o corpo e as bocas descem essa altura e a grelha fica no piso")] },
"hid-ralo": { g: "ralo", p: { D: "min(Largura; Profundidade)", H: "Altura", quadrado: "Grelha_quadrada", oculto: "Grelha_oculta", lat: "se(Saida_lateral; 1; 0)", Sx: "Saida_x", Se: "Saida_eixo", cz: "se(Corpo_cinza; 1; 0)", al: "se(Grelha_aluminio; 1; 0)" }, env: ["se(Saida_lateral; (Saida_x - Largura/2)/2; 0)", "-Altura", "0", "se(Saida_lateral; Saida_x + Largura/2; Largura)", "Altura", "Profundidade"],
x: [Fa("Grelha_quadrada", "simnao", true, "Forma 3D", "Grelha quadrada (lido da descrição do catálogo: QD/QUADRADO); não = redonda", Ga(/\bQD\b|QUADRAD|\bQ\b/i, 1, 0)),
Fa("Grelha_oculta", "simnao", false, "Forma 3D", "Ralo oculto: tampa lisa que recebe a peça de porcelanato (sem fendas); não = grelha com fendas"),
Fa("Saida_lateral", "simnao", false, "Forma 3D", "Saída de lado (bocal horizontal abaixo da grelha); não = saída pelo fundo"),
Fa("Saida_x", "comprimento", 0.0645, "Dimensões", "Saída de lado: do centro da grelha à ponta do bocal"),
Fa("Saida_eixo", "comprimento", 0.033, "Dimensões", "Saída de lado: eixo do bocal abaixo do piso"),
Fa("Corpo_cinza", "simnao", false, "Forma 3D", "Corpo de PVC cinza (não = branco)"), Fa("Grelha_aluminio", "simnao", false, "Forma 3D", "Grelha de alumínio com fendas em diagonal")] },
"hid-caixa-gordura": { g: "caixa_gordura", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais", Dn: "se(DN_saida > 0; DN_saida; 100)", n3: "1", tg: "se(Estilo_tigre; 1; 0)", yb: "Bocas_abaixo_topo", Fpt: "Porta_tampa_lado", Pl: "se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", am: "se(Estilo_amanco; 1; 0)", gd: "1", ct: "se(Com_tampa; 1; 0)", cc: "se(Com_cesto; 1; 0)", Xs: "Bocal_saida", Xe: "Bocal_entrada", Ys: "Altura", dE: "Desnivel_entrada", De: "se(DN_entrada > 0; DN_entrada; 75)" },
env: ["0", "-max(Altura; Tampa_esp + Corpo_altura) - Prolongador", "0", "max(max(Largura_bocais; Tampa_lado); se(Estilo_amanco; 2*Bocal_saida; 0))", "max(Altura; Tampa_esp + Corpo_altura) + Prolongador", "max(Corpo_diametro; Tampa_lado)"],
x: [D("Corpo_diametro", 0.308, [0.2, 0.5], n("A"), "Ø do corpo (letra A da ficha, pág. 7)"), D("Corpo_altura", 0.461, [0.3, 0.8], n("B"), "Altura do corpo sob a tampa (letra B, pág. 7)"),
D("Largura_bocais", 0.422, [0.3, 0.7], n("C"), "Largura total com os bocais (letra C, pág. 7)"), D("Tampa_lado", 0.321, [0.2, 0.5], n("F"), "Lado da tampa quadrada (letra F, pág. 7)"),
D("Tampa_esp", 0.047, [0.02, 0.1], n("G"), "Espessura da tampa (letra G, pág. 7)"), Fa("Estilo_tigre", "simnao", false, "Forma 3D", "Forma das caixas múltiplas Tigre (corpo cinza-escuro, porta-tampa e tampa reforçada preta) — o tipo da ficha Tigre liga"), Fa("Bocas_abaixo_topo", "comprimento", 0, "Dimensões", "Eixo das bocas abaixo do topo do corpo (letra C do desenho Tigre); 0 = a regra antiga"), Fa("Porta_tampa_lado", "comprimento", 0, "Dimensões", "Lado do porta-tampa (Tigre: C = 388 mm); 0 = 1,11 × a tampa"), Ea("Prolongador", "comprimento", 0, "Dimensões", Ta)].concat(Ua) },
"hid-caixa-inspecao": { g: "caixa_inspecao", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais_z", Pr: "max(0; Altura - Tampa_esp - Corpo_altura)", Dn: "se(DN_saida > 0; DN_saida; 100)", tg: "se(Estilo_tigre; 1; 0)", yb: "Bocas_abaixo_topo", Fpt: "Porta_tampa_lado", Pl: "se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", am: "se(Estilo_amanco; 1; 0)", gd: "0", ct: "se(Com_tampa; 1; 0)", cc: "0", Xs: "Bocal_saida", Xe: "Bocal_entrada", Ys: "Altura", dE: "Desnivel_entrada", De: "se(DN_entrada > 0; DN_entrada; 100)" },
env: ["0", "-max(Altura; Tampa_esp + Corpo_altura) - Prolongador", "0", "max(max(Largura_bocais; Tampa_lado); se(Estilo_amanco; 2*Bocal_saida; 0))", "max(Altura; Tampa_esp + Corpo_altura) + Prolongador", "max(Largura_bocais_z; Tampa_lado)"],
x: Pa.concat([Ea("Prolongador", "comprimento", 0, "Dimensões", Ta), Fa("Estilo_tigre", "simnao", false, "Forma 3D", "Forma das caixas múltiplas Tigre (corpo cinza-escuro, porta-tampa e tampa reforçada preta) — o tipo da ficha Tigre liga"), Fa("Bocas_abaixo_topo", "comprimento", 0, "Dimensões", "Eixo das bocas abaixo do topo do corpo (letra C do desenho Tigre); 0 = a regra antiga"), Fa("Porta_tampa_lado", "comprimento", 0, "Dimensões", "Lado do porta-tampa (Tigre: C = 388 mm); 0 = 1,11 × a tampa")]).concat(Ua) },
"hid-caixa-areia": { g: "caixa_inspecao", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais_z", Pr: "max(0; Altura + Bolsao - Tampa_esp - Corpo_altura)", Dn: "se(DN_saida > 0; DN_saida; 100)" },
env: ["0", "-max(Altura + Bolsao; Tampa_esp + Corpo_altura)", "0", "max(Largura_bocais; Tampa_lado)", "max(Altura + Bolsao; Tampa_esp + Corpo_altura)", "max(Largura_bocais_z; Tampa_lado)"],
x: Pa.concat([Fa("Bolsao", "comprimento", 0.15, "Dimensões", "Bolsão de areia abaixo do tubo de saída (NBR 10844: ≥ 0,15 m): o tambor da inspeção sobre um prolongador DN300 cortado até a profundidade da saída + o bolsão (Amanco FT p.10, prolongador 300 × 200 ou 300 × 420)")]) },
"hid-caixa-dagua": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "Diametro_corpo", Db: "Diametro_base", Dt: "0", tipo: "0", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza", lg: "se(Com_ligacoes; se(Ad_saida > 0; 0; 1); 0)", dE: "DN_entrada", dS: "DN_saida", dX: "DN_extravasor", dL: "DN_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
x: Na.concat([Oa, D("Altura_corpo", 0, [0.2, 4], o("altura_sem_tampa_mm"), "Altura sem a tampa (B da ficha); 0 = proporção do 1000 L"), D("Diametro_corpo", 0, [0.3, 4], o("diametro_sem_tampa_mm"), "Diâmetro sem a tampa (D da ficha); 0 = proporção"),
D("Diametro_base", 0, [0.3, 4], o("diametro_base_mm"), "Diâmetro da base (E da ficha); 0 = proporção")]) },
"hid-cisterna": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "1" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
x: [D("Altura_corpo", 0, [0.2, 4], o("altura_corpo_mm"), "Altura do corpo sem a tampa; 0 = proporção"), D("Diametro_tampa", 0, [0.1, 2], o("diametro_tampa_mm"), "Diâmetro da tampa de inspeção; 0 = proporção")] },
"hid-reservatorio-tanque": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "0", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "2", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
x: Na.concat([D("Diametro_tampa", 0, [0.1, 2], o("diametro_tampa_inspecao_mm"), "Diâmetro da tampa de inspeção; 0 = proporção")]) },
"hid-bomba": { g: "bomba", p: { C: "Comprimento", W: "Largura", H: "Altura", yc: "Eixo_succao", xr: "Recuo_recalque" }, env: ["0", "0", "0", "Comprimento", "Altura", "Largura"], x: [] },
"hid-base-caixa": { g: "base_caixa", p: { L: "Lado", H: "Altura", sp: "Secao_pilar", bv: "Base_viga", hv: "Altura_viga", bb: "Base_barrote", hb: "Altura_barrote", nb: "N_barrotes", et: "Espessura_tablado", met: "se(Metalica; 1; 0)" },
env: ["0", "0", "0", "Lado", "Altura", "Lado"], x: [] },
"hid-aquecedor-gas": { g: "aquecedor", p: { W: "Largura", H: "Altura", P: "Profundidade", ch: "1" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [] },
"hid-aquecedor-eletrico-passagem": { g: "aquecedor", p: { W: "Largura", H: "Altura", P: "Profundidade", ch: "0" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [] },
"hid-boiler-eletrico": { g: "boiler", p: { D: "Diametro", H: "se(Horizontal; Diametro; Altura)", Lh: "se(Horizontal; Comprimento; 0)", hz: "se(Horizontal; 1; 0)", gas: "0", ix: "se(Desenho_reservatorio; 1; 0)", vs: "se(Valvula_seguranca; 1; 0)", vh: "Valvula_altura", xa: "se(Horizontal; Comprimento/4; Diametro/4)" },
env: ["0", "se(Valvula_seguranca; -Valvula_altura; 0)", "Diametro/2", "se(Horizontal; Comprimento; Diametro)", "se(Horizontal; Diametro; Altura) + se(Valvula_seguranca; Valvula_altura; 0)", "Diametro"], x: [] },
"hid-boiler-gas": { g: "boiler", p: { D: "Diametro", H: "Altura", Lh: "0", hz: "0", gas: "1", vs: "0", vh: "0", xa: "Diametro/4" }, env: ["0", "0", "Diametro/2", "Diametro", "Altura + 0.22", "Diametro"], x: [] }
};
function Ya(ld, md) {
return function (nd) {
var od = nd.dim ? nd.dim[md] : null;
if (typeof od === "number") return { v: h(od), origem: "catalogo" };
var pd = nd.dados && nd.dados.fichaTecnicaComoImpressa, qd = "";
if (pd) Object.keys(pd).forEach(function (sd) { if (/Dimens.es\s+LxAxP\s*\(cm\)/i.test(sd) && !/embalagem/i.test(sd)) qd = f(pd[sd]); });
var rd = /([\d.,]+)\s*x\s*([\d.,]+)\s*x\s*([\d.,]+)/i.exec(qd);
return rd ? { v: parseFloat(rd[ld + 1].replace(",", ".")) / 100, origem: "catalogo" } : null;
};
}
U.push({
id: "hid-aquecedor-gas", nome: "Aquecedor a gás de passagem", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_gas_passagem"],
descricao: "Aquecedor de passagem a gás, de parede. Origem = centro da face de baixo, rente à parede; o corpo sobe Altura e sai Profundidade da parede. Coloque a instância na altura de instalação do manual do modelo.",
avisos: [R, "Entrada de água fria à direita e saída de água quente à esquerda de quem olha o aparelho (a ficha de alguns modelos diz isso em texto); a ligação de gás e a chaminé estão desenhadas, sem conector (a rede de gás não é traçada por esta família)."],
geo: [
D("Largura", 0.35, [0.2, 0.8], Ya(0, "largura_mm"), "Largura (catálogo)"),
D("Altura", 0.6, [0.3, 1.2], Ya(1, "altura_mm"), "Altura (catálogo)"),
D("Profundidade", 0.17, [0.08, 0.45], Ya(2, "profundidade_mm"), "Profundidade (catálogo)"),
F("DN_agua", null, "DN das ligações de água")
],
solidos: [],
conectores: [
{ id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Largura/4", y: "0", z: "Profundidade*0.45", papel: "entrada", dir: m("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" },
{ id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Largura/4", y: "0", z: "Profundidade*0.45", papel: "saida", dir: m("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" }
], material: "Branco" });
function Za(ld) { ld.semConferir = true; return ld; }
function _a(ld, md, nd, od, pd, qd) { var rd = Fa(ld, md, nd, od, pd, qd); rd.semConferir = false; return rd; }
function $a(ld, md) { var nd = ld.dados && ld.dados.fichaTecnicaComoImpressa, od = null; if (nd) Object.keys(nd).forEach(function (pd) { if (od == null && md.test(pd)) od = f(nd[pd]); }); return od; }
function ab(ld) {
var md = ld.dados || {}, nd = f(md.tipoDeExaustao), od = /\b(A[123]?(AS)?|B11(AS|BS)?|B2[23]|C[135])\b/.exec(nd.toUpperCase());
if (od) return { v: od[1], origem: "catalogo" };
if (/natural/i.test(nd)) return { v: "B11", origem: "interpretado" };
var pd = $a(ld, /^Exaust/i) || nd;
if (/for[cç]ad/i.test(pd)) return { v: "B22/B23", origem: "interpretado" };
return null;
}
function bb(ld) {
var md = ld.dados || {}, nd = typeof md.potenciaNominal_kW === "number" ? md.potenciaNominal_kW : null;
if (nd == null && (typeof md.potenciaNominal_kW_GLP === "number" || typeof md.potenciaNominal_kW_GN === "number")) nd = Math.max(typeof md.potenciaNominal_kW_GLP === "number" ? md.potenciaNominal_kW_GLP : 0, typeof md.potenciaNominal_kW_GN === "number" ? md.potenciaNominal_kW_GN : 0);
if (nd == null) { var od = $a(ld, /^Pot[eê]ncia nominal/i), pd = od ? /\(([\d.,]+)\s*kW\)/i.exec(od) : null; if (pd) nd = parseFloat(pd[1].replace(",", ".")); }
return nd != null && nd > 0 ? { v: nd, origem: "catalogo" } : null;
}
function cb(ld) {
var md = ld.dados || {}, nd = typeof md.diametroChamine_mm === "number" ? md.diametroChamine_mm : null;
if (nd == null) { var od = $a(ld, /^Di[aâ]metro da chamin/i); if (od && isFinite(parseFloat(od))) nd = parseFloat(od); }
return nd != null && nd > 0 ? { v: nd, origem: "catalogo" } : null;
}
function db(ld) { return function (md) { var nd = (md.dados || {})[ld]; return typeof nd === "number" ? { v: nd, origem: "catalogo" } : null; }; }
function eb(ld) { return function (md) { var nd = (md.dados || {})[ld]; return nd != null && f(nd) ? { v: f(nd), origem: "catalogo" } : null; }; }
var fb = [
_a("Tipo_NBR13103", "texto", "", k, "Tipo do aparelho a gás quanto à exaustão (ABNT NBR 13103:2024, Anexo A): A1/A2/A3 (AS = sensor), B11/B11AS/B11BS, B22, B23, C1/C3/C5. Vazio = a ficha não diz (pendência)", ab),
_a("Potencia_kW", "numero", 0, k, "Potência nominal do aparelho a gás (kW), da ficha; 0 = a ficha não dá (pendência)", bb),
Fa("Chamine_diametro_mm", "numero", 0, k, "Diâmetro do duto de exaustão da ficha (mm); 0 = a ficha não dá → NBR 13103, Anexo E, Método 2", cb),
Fa("Chamine_saida", "texto", "fachada", "Instalação", "Por onde sai o duto de exaustão: fachada (pela parede atrás do aparelho) ou cobertura (B11 acima de 24,4 kW: NBR 13103:2024 7.2.1)")
];
U.forEach(function (ld) { if (ld.id === "hid-aquecedor-gas") fb.forEach(function (md) { ld.geo.push(md); }); });
var gb = [Fa("Preco_unitario", "numero", 0, "Instalação", "Preço da peça (R$) quando não há composição SINAPI do produto: a referência da ficha"),
Fa("Fonte_preco", "texto", "", "Instalação", "Fonte do preço (base, código, data)"), Fa("Peca_catalogo", "texto", "", "Instalação", "Identificação da referência de preço"),
Fa("Preco_provisorio", "simnao", false, "Instalação", "Preço provisório (cotar com o fornecedor)"), Fa("Motivo_preco", "texto", "", "Instalação", "Por que o preço é provisório"), Fa("Data_preco", "texto", "", "Instalação", "Data-base do preço")];
U.forEach(function (ld) { if (ld.id === "hid-pia-cozinha" && !ld.geo.some(function (md) { return md.nome === "Uso"; })) ld.geo.push(Fa("Uso", "texto", "", "Instalação", "Uso para o esgoto (NBR 8160): \"pia de cozinha\" (caixa de gordura), \"tanque / lavanderia\" ou \"lavatório\". Vazio = automático pelo cômodo (lavanderia / área de serviço = tanque)")); });
U.forEach(function (ld) {
if (ld.id !== "hid-pia-cozinha" || ld.geo.some(function (md) { return md.nome === "Com_pedra"; })) return;
ld.geo = ld.geo.concat([Fa("Distancia_parede", "comprimento", 0, "Instalação", "Da parede ao eixo da cuba; 0 = fundo da peça encostado"),
Fa("Sifao_no_valor", "simnao", false, "Instalação", "O orçamento leva o sifão junto da peça")], Ia("Preto São Gabriel", { comp: 1.5, prof: 0.6, saia: 0.04 }));
});
U.forEach(function (ld) { if ((ld.id === "hid-torneira" || ld.id === "hid-misturador") && !ld.geo.some(function (md) { return md.nome === "Uso"; })) ld.geo.push(Fa("Uso", "texto", "", "Instalação", "Para que serve este ponto (vazão da norma no cálculo da água): jardim, tanque, máquina de lavar, pia de cozinha, lavatório, chuveiro, banheira ou bidê. Vazio = pelo nome do produto")); });
U.forEach(function (ld) { if (ld.id === "hid-chuveiro") gb.forEach(function (md) { if (!ld.geo.some(function (nd) { return nd.nome === md.nome; })) ld.geo.push(JSON.parse(JSON.stringify(md))); }); });
U.push({
id: "hid-aquecedor-eletrico-passagem", nome: "Aquecedor elétrico de passagem", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_eletrico_passagem"],
descricao: "Aquecedor elétrico de passagem de parede (central, atende vários pontos). Origem = centro da face de baixo, rente à parede; o corpo sobe Altura e sai Profundidade da parede.",
avisos: [R, "Entrada de água fria e saída de água quente com rosca macho 1/2\" BSP (ficha); a posição exata das roscas na face de baixo não é cotada. O circuito exclusivo (disjuntor e fio da ficha) é do projeto elétrico: o Traçar lança o ponto de força como pendência."],
geo: [
D("Largura", 0.154, [0.08, 0.6], Ya(0, "largura_mm"), "Largura (catálogo)"),
D("Altura", 0.205, [0.1, 0.9], Ya(1, "altura_mm"), "Altura (catálogo)"),
D("Profundidade", 0.112, [0.05, 0.4], Ya(2, "profundidade_mm"), "Profundidade (catálogo)"),
F("DN_agua", null, "DN das ligações de água"),
_a("Potencia_W", "numero", 0, k, "Potência elétrica (W) da ficha", db("potencia_W")),
Fa("Tensao_V", "texto", "", k, "Tensão (ficha)", eb("tensao_V")),
Fa("Disjuntor_A", "numero", 0, k, "Disjuntor indicado pelo fabricante (A); 0 = a ficha não dá", db("disjuntor_A")),
Fa("Bitola_mm2", "numero", 0, k, "Seção mínima do fio indicada pelo fabricante (mm²); 0 = a ficha não dá", db("bitolaFio_mm2"))
],
solidos: [],
conectores: [
{ id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Largura/4", y: "0", z: "Profundidade*0.45", papel: "entrada", dir: m("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" },
{ id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Largura/4", y: "0", z: "Profundidade*0.45", papel: "saida", dir: m("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" }
], material: "Branco" });
U.push({
id: "hid-boiler-eletrico", nome: "Aquecedor elétrico de acumulação (boiler)", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_eletrico_acumulacao", "reservatorio_termico"],
descricao: "Boiler elétrico de parede (cilindro vertical ou horizontal). Origem = centro da face de baixo, rente à parede; o corpo sai Diametro da parede. Válvula de segurança na entrada de água fria (manual do fabricante).",
avisos: [R, "Conexões de água na face de baixo (posição não cotada na ficha). Válvula de segurança na entrada de água fria (manual Cumulus p.8; Albacete p.4). Respiro em instalação de baixa pressão: pendência do Traçar."],
geo: [
D("Diametro", 0.46, [0.25, 0.9], o("diametro_mm"), "Diâmetro do corpo (catálogo)"),
Za(D("Altura", 0.96, [0.3, 3], o("altura_mm"), "Altura total do vertical (catálogo; no horizontal não é usada)")),
Za(D("Comprimento", 0.94, [0.3, 3], o("largura_mm"), "Comprimento do horizontal (catálogo; no vertical não é usado)")),
F("DN_agua", null, "DN das ligações de água"),
Fa("Horizontal", "simnao", false, k, "Boiler horizontal (lido do modelo do catálogo)", function (ld) { return { v: !!ld.horizontal || /horizontal/i.test(f(ld.codigo)) || (ld.tipo === "reservatorio_termico" && !/VERT/i.test(f(ld.codigo))), origem: "catalogo" }; }),
Fa("Desenho_reservatorio", "simnao", false, k, "Reservatório térmico solar de inox (desenho pela foto e ficha do fabricante)", function (ld) { return { v: ld.tipo === "reservatorio_termico", origem: "catalogo" }; }),
_a("Potencia_W", "numero", 0, k, "Potência da resistência (W) da ficha; 0 = a ficha não dá", db("potencia_W")),
Fa("Tensao_V", "texto", "", k, "Tensão (ficha)", eb("tensao_V")),
Fa("Valvula_seguranca", "simnao", true, "Instalação", "Válvula de segurança de pressão na entrada de água fria (manual do fabricante: entre o registro e o aquecedor)"),
Za(E("Valvula_altura", 0.12, null, "Altura da válvula de segurança abaixo do corpo (desenho: o conector de água fria é a ponta de baixo dela)"))
],
extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"]],
solidos: [],
conectores: [
{ id: "af", nome: "Entrada de água fria (ponta da válvula de segurança)", sistema: "agua_fria", dn: "DN_agua", x: "se(Horizontal; Comprimento/4; Diametro/4)", y: "se(Valvula_seguranca; -Valvula_altura; 0)", z: "Diametro/2", papel: "entrada", dir: m("piso"), origemPos: "catalogo", aConferir: "sentido do tubo (para baixo) assumido pela posição das conexões do manual" },
{ id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-se(Horizontal; Comprimento/4; Diametro/4)", y: "0", z: "Diametro/2", papel: "saida", dir: m("piso"), origemPos: "catalogo", aConferir: "sentido do tubo (para baixo) assumido pela posição das conexões do manual" }
], material: "Branco" });
U.push({
id: "hid-boiler-gas", nome: "Aquecedor a gás de acumulação (boiler)", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_gas_acumulacao"],
descricao: "Boiler a gás de piso (cilindro vertical, chaminé no topo). Origem = centro da base no piso, rente à parede.",
avisos: [R, "Conexões de água no topo (a ficha do fabricante não as cota: posição a conferir). Válvula de segurança de alívio de pressão: do produto (ficha). Ficha: 'local permanentemente ventilado' — a ventilação e o duto de exaustão são conferidos pela NBR 13103 no Traçar."],
geo: [
D("Diametro", 0.45, [0.3, 0.9], o("diametro_mm"), "Diâmetro (catálogo)"),
D("Altura", 1.5, [0.6, 2.4], o("altura_mm"), "Altura (catálogo)"),
F("DN_agua", null, "DN das ligações de água")
].concat(fb),
extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"]],
solidos: [],
conectores: [
{ id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Diametro/4", y: "Altura", z: "Diametro/2", papel: "entrada", dir: m("cima"), origemPos: "interpretado", aConferir: "ligações no topo (a ficha Orbis não cota)" },
{ id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Diametro/4", y: "Altura", z: "Diametro/2", papel: "saida", dir: m("cima"), origemPos: "interpretado", aConferir: "ligações no topo (a ficha Orbis não cota)" }
], material: "Branco" });
Ba("hid-registro-gaveta", "Altura", 0.115); Ba("hid-registro-gaveta", "Profundidade", 0.058);
Ba("hid-registro-pressao", "Altura", 0.115); Ba("hid-registro-pressao", "Profundidade", 0.058);
Ba("hid-bomba", "Comprimento", 0.266); Ba("hid-bomba", "Largura", 0.156); Ba("hid-bomba", "Altura", 0.202);
Ba("hid-chuveiro", "Altura", 0.2); Ba("hid-chuveiro", "Profundidade", 0.38);
Ba("hid-torneira", "Largura", 0.057); Ba("hid-torneira", "Altura", 0.118); Ba("hid-torneira", "Profundidade", 0.108);
Ba("hid-misturador", "Altura", 0.2); Ba("hid-misturador", "Profundidade", 0.16);
var hb = "Portas de projeto";
function ib(ld, md, nd) {
var od = [], pd = [], qd, rd;
for (qd = 1; qd <= ld; qd++) {
rd = "P" + qd;
od.push(Fa(rd + "_x", "comprimento", 0, hb, nd + " " + qd + ": X local do ponto de ligação (m)"), Fa(rd + "_y", "comprimento", 0, hb, nd + " " + qd + ": Y local (m; negativo = abaixo do topo)"),
Fa(rd + "_z", "comprimento", 0, hb, nd + " " + qd + ": Z local (m)"), Fa(rd + "_dn", "numero", 0, hb, nd + " " + qd + ": DN do tubo (mm); 0 = porta inexistente"));
pd.push({ id: "p" + qd, nome: nd + " " + qd, sistema: md, dn: rd + "_dn", x: rd + "_x", y: rd + "_y", z: rd + "_z", visivel: rd + "_dn > 0", porta: "p" + qd,
papel: "entrada", dir: m("esq"), bidirecional: true, origemPos: "projeto", aConferir: "porta no ponto do traçado do projeto (gravada na instância)" });
}
od.forEach(function (sd) { sd.instancia = true; });
return { params: od, conectores: pd };
}
function jb(ld, md, nd, od, pd) {
var qd = JSON.parse(JSON.stringify(nd)); qd.Conferir = pd.join("; "); qd.A_conferir = pd.length > 0;
return { id: ld, nome: md, valores: qd, fonte: od, conferir: pd.slice() };
}
var kb = "Portas de projeto: as ligações ficam onde o projeto manda (parâmetros P1…Pn da instância); sem DN a porta não existe.";
var lb = {};
var mb = ib(2, "esgoto", "Entrada");
U.push({ id: "hid-sumidouro-aneis", nome: "Sumidouro de anéis de concreto (brita 3 e manta geotêxtil)", categoria: "equipamento", sistemas: ["pluvial", "esgoto"], tipos: [], generico: true,
descricao: "Sumidouro de anéis pré-moldados de concreto com tampa hermética, grelha metálica e envelope de brita 3 envolto em manta geotêxtil (a manta não é desenhada no 3D). Origem = topo da tampa, centro; o corpo desce.",
avisos: [kb, "A tubulação de LIMPEZA do reservatório descarrega POR CIMA da grelha, sem ligar dentro do sumidouro (nota do projeto): termina numa tela, não numa porta."],
geo: [D("Diametro_interno", 0.6, [0.3, 2], null, "Ø interno dos anéis"), D("Espessura_anel", 0.1, [0.04, 0.2], null, "Espessura da parede do anel"),
D("Altura_util", 1, [0.3, 3], null, "Altura útil abaixo da grelha"), D("Altura_anel", 0.5, [0.2, 1], null, "Altura de UM anel pré-moldado"),
D("Brita_fundo", 0.2, [0, 0.6], null, "Camada de brita sob o fundo"), D("Lado_brita", 1.9, [0.8, 4], null, "Lado do envelope de brita em planta"),
D("Tampa_esp", 0.05, [0.02, 0.2], null, "Espessura da tampa hermética"), E("Prof_grelha", 0.2, null, "Profundidade da grelha abaixo do topo da tampa (m) — da instância")].concat(mb.params),
solidos: [], conectores: mb.conectores, material: "Concreto", });
lb["hid-sumidouro-aneis"] = { g: "sumidouro_aneis", p: { Di: "Diametro_interno", E: "Espessura_anel", Hr: "Prof_grelha - Tampa_esp + Altura_util", Ha: "Altura_anel", Hb: "Brita_fundo", Lb: "Lado_brita", Tt: "Tampa_esp", Pg: "Prof_grelha" },
env: ["0", "-(Prof_grelha + Altura_util + Brita_fundo)", "0", "Lado_brita", "Prof_grelha + Altura_util + Brita_fundo", "Lado_brita"], x: [] };
var nb = ib(3, "esgoto", "Porta");
U.push({ id: "hid-camara-cilindrica", nome: "Câmara cilíndrica enterrada (poço de recalque, PV, gradeamento)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
descricao: "Poço/caixa cilíndrica enterrada: parede, laje de fundo e tampa. Origem = topo da tampa, centro; o corpo desce Tampa_esp + Profundidade_interna.",
avisos: [kb],
geo: [D("Diametro_interno", 0.8, [0.3, 3], null, "Ø interno"), D("Espessura_parede", 0.1, [0.004, 0.3], null, "Espessura da parede"),
D("Tampa_esp", 0.05, [0.01, 0.3], null, "Espessura da tampa"), D("Laje_fundo", 0.15, [0.004, 0.4], null, "Espessura da laje de fundo"),
Fa("Diametro_tampa", "comprimento", 0, "Forma 3D", "Ø da tampa (0 = o externo)"), Fa("Diametro_base", "comprimento", 0, "Forma 3D", "Ø da laje de base (0 = o externo)"),
Fa("PRFV", "simnao", false, "Materiais", "Corpo de PRFV (produto industrializado); não = concreto"),
E("Profundidade_interna", 1, null, "Do fundo da tampa ao fundo interno (m) — da instância, pelo traçado")].concat(nb.params),
solidos: [], conectores: nb.conectores, material: "Concreto", });
lb["hid-camara-cilindrica"] = { g: "camara_cil", p: { Di: "Diametro_interno", E: "Espessura_parede", H: "Profundidade_interna", Tt: "Tampa_esp", Hl: "Laje_fundo", Dt: "Diametro_tampa", Db: "Diametro_base", mat: "se(PRFV; 1; 0)" },
env: ["0", "-(Tampa_esp + Profundidade_interna + Laje_fundo)", "0", "max(Diametro_interno + 2*Espessura_parede; max(Diametro_tampa; Diametro_base))", "Tampa_esp + Profundidade_interna + Laje_fundo", "max(Diametro_interno + 2*Espessura_parede; max(Diametro_tampa; Diametro_base))"], x: [] };
var ob = ib(4, "esgoto", "Porta");
U.push({ id: "hid-camara-retangular", nome: "Caixa retangular enterrada (inspeção, gordura, quebra de pressão, retenção)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
descricao: "Caixa de alvenaria/concreto enterrada: 4 paredes, laje de fundo, tampa; septo e grade de barras opcionais. Origem = topo da tampa, centro; X = comprimento interno.",
avisos: [kb],
geo: [D("Comprimento_interno", 0.6, [0.3, 3], null, "Comprimento interno (X)"), D("Largura_interna", 0.6, [0.3, 3], null, "Largura interna (Z)"),
D("Espessura_parede", 0.1, [0.05, 0.4], null, "Espessura da parede"), D("Tampa_esp", 0.05, [0.02, 0.2], null, "Espessura da tampa"), D("Laje_fundo", 0.1, [0.05, 0.3], null, "Laje de fundo"),
Fa("Septo", "simnao", false, "Instalação", "Tem septo"), Fa("Grade", "simnao", false, "Instalação", "Tem grade de barras"),
E("Profundidade_interna", 0.6, null, "Do fundo da tampa ao fundo interno (m) — da instância"), E("Septo_x", 0, null, "X do septo (m)"),
E("Septo_fundo", 0.6, null, "Fundo do septo abaixo do topo da tampa (m)"), E("Septo_topo", 0.1, null, "Topo do septo abaixo do topo da tampa (m)"),
E("Grade_x", 0, null, "X do pé da grade (m)"), E("Grade_angulo", 55, null, "Inclinação da grade em relação à horizontal (graus)"), E("Grade_espacamento", 0.0275, null, "Espaçamento entre as barras (m)")].concat(ob.params),
solidos: [], conectores: ob.conectores, material: "Concreto", });
lb["hid-camara-retangular"] = { g: "camara_ret", p: { Li: "Comprimento_interno", Wi: "Largura_interna", E: "Espessura_parede", H: "Profundidade_interna", Tt: "Tampa_esp", Hl: "Laje_fundo",
se: "se(Septo; 1; 0)", sx: "Septo_x", sb: "Septo_fundo", st: "Septo_topo", gr: "se(Grade; 1; 0)", gx: "Grade_x", ga: "Grade_angulo", eg: "Grade_espacamento" },
env: ["0", "-(Tampa_esp + Profundidade_interna + Laje_fundo)", "0", "Comprimento_interno + 2*Espessura_parede", "Tampa_esp + Profundidade_interna + Laje_fundo", "Largura_interna + 2*Espessura_parede"], x: [] };
var pb = { params: [], conectores: [] };
[["alimentacao", "agua_fria", "Alimentação (boia)", "entrada"], ["saida", "agua_fria", "Saída (consumo)", "saida"], ["saida2", "agua_fria", "2ª saída (consumo)", "saida"],
["extravasor", "pluvial", "Extravasor", "saida"], ["limpeza", "pluvial", "Limpeza", "saida"]].forEach(function (ld) {
var md = "R_" + ld[0];
pb.params.push(Fa(md + "_x", "comprimento", 0, hb, ld[2] + ": X local (m)"), Fa(md + "_y", "comprimento", 0, hb, ld[2] + ": Y local, acima da base (m)"), Fa(md + "_z", "comprimento", 0, hb, ld[2] + ": Z local (m)"),
Fa(md + "_dn", "numero", 0, hb, ld[2] + ": DN (mm); 0 = sem tubo nesta porta"));
pb.conectores.push({ id: ld[0], nome: ld[2], sistema: ld[1], dn: md + "_dn", x: md + "_x", y: md + "_y", z: md + "_z", visivel: md + "_dn > 0", porta: ld[0], papel: ld[3], dir: m("esq"),
origemPos: "projeto", aConferir: "furo feito na obra no ponto do projeto (a ficha não cota)" });
});
pb.params.forEach(function (ld) { ld.instancia = true; });
U.push({ id: "hid-reservatorio-retangular", nome: "Reservatório retangular de PRFV (paredes inclinadas)", categoria: "equipamento", sistemas: ["agua_fria", "pluvial"], tipos: [], generico: true,
descricao: "Reservatório retangular de fibra de vidro com paredes inclinadas e tampa. Origem = centro da base; X = comprimento.",
avisos: [kb, "Extravasor e limpeza: sistema pluvial (descarregam em local visível/sumidouro, nunca no esgoto — nota do projeto)."],
geo: [D("Comprimento_topo", 1.88, [0.5, 5], null, "Comprimento no topo"), D("Largura_topo", 1.23, [0.4, 4], null, "Largura no topo"),
D("Comprimento_fundo", 1.53, [0.4, 5], null, "Comprimento no fundo"), D("Largura_fundo", 0.88, [0.3, 4], null, "Largura no fundo"),
D("Altura", 0.68, [0.3, 3], null, "Altura total"), D("Tampa_altura", 0.06, [0.01, 0.3], null, "Altura da tampa"), D("Raio_canto", 0.2, [0.01, 0.6], null, "Raio de canto em planta (topo)")].concat(pb.params),
solidos: [], conectores: pb.conectores, material: "Azul",
tiposFicha: [jb("t-bakof-tec-1000", "Bakof Tec 1.000 L (PRFV)",
{ Fabricante: "Bakof", Linha: "Bakof Tec", Codigo: "Bakof Tec 1000 L", Descricao_ficha: "Reservatório Bakof Tec 1000 L — compr. 1,88 m, largura 1,23 m, altura 0,68 m (tabela do fabricante)", Link_ficha: "https://www.bakof.com.br", Arquivo_ficha: "", Edicao_ficha: "tabela do fabricante Bakof Tec — a conferir na ficha vigente",
Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "topo 1,88 × 1,23; fundo 1,53 × 0,88; altura 0,68", Comprimento_topo: 1.88, Largura_topo: 1.23, Comprimento_fundo: 1.53, Largura_fundo: 0.88, Altura: 0.68, Tampa_altura: 0.06, Raio_canto: 0.2 },
"Bakof (fabricante), tabela do reservatório Bakof Tec — a conferir na ficha vigente", ["ficha do fabricante (conferir a edição vigente)", "Tampa_altura e Raio_canto (a tabela não traz: de desenho)", "posição dos furos (feitos na obra, no ponto do projeto)"])] });
lb["hid-reservatorio-retangular"] = { g: "reservatorio_ret", p: { Lt: "Comprimento_topo", Wt: "Largura_topo", Lb: "Comprimento_fundo", Wb: "Largura_fundo", H: "Altura", Ht: "Tampa_altura", Rc: "Raio_canto" },
env: ["0", "0", "0", "Comprimento_topo + 0.06", "Altura", "Largura_topo + 0.06"], x: [] };
U.push({ id: "hid-pressurizador-compacto", nome: "Pressurizador compacto (gabinete vertical)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Pressurizador compacto de gabinete vertical, sobre base nivelada. Origem = centro da base.",
avisos: [R, "Posição das bocas de entrada e saída no gabinete: a ficha não cota (no alto, de desenho)."],
geo: [D("Largura", 0.165, [0.1, 0.6], null, "Largura (L)"), D("Altura", 0.42, [0.2, 1], null, "Altura (A)"), D("Profundidade", 0.21, [0.1, 0.6], null, "Profundidade (P)"),
F("DN_entrada", null, "DN da entrada"), F("DN_saida", null, "DN da saída"), Fa("Peso_kg", "numero", 0, hb, "Peso líquido (kg) da ficha")],
solidos: [], material: "Branco",
conectores: [
{ id: "entrada", nome: "Entrada (sucção)", sistema: "agua_fria", dn: "DN_entrada", x: "0", y: "Altura + 0.035", z: "-Profundidade/4", papel: "succao", dir: m("cima"), origemPos: "desenho", aConferir: "a ficha não cota a posição da boca" },
{ id: "saida", nome: "Saída (recalque)", sistema: "agua_fria", dn: "DN_saida", x: "0", y: "Altura + 0.035", z: "Profundidade/4", papel: "recalque", dir: m("cima"), origemPos: "desenho", aConferir: "a ficha não cota a posição da boca" }],
tiposFicha: [jb("t-komeco-tp825-g2", "Komeco TP 825 (G2) — 165 × 420 × 210 mm, 7,6 kg, conexões 1\"",
{ Fabricante: "Komeco", Linha: "TP 820/825 G2", Codigo: "TP 825", Descricao_ficha: "Pressurizador TP 825: dimensões L × A × P 165 × 420 × 210 mm, peso líquido 7,6 kg, conexões de entrada/saída 1\"",
Link_ficha: "https://www.komeco.com.br/arquivos/datasheet/bombas-pressurizadores/pressurizadores/datasheet-bomba-tp-820-825.pdf", Edicao_ficha: "datasheet TP 820/825 G2 (Komeco) e boletim BTAQC 002/17", Pagina_ficha: 1, Pagina_cotas: 1,
Cotas_ficha: "165 × 420 × 210 mm; 7,6 kg; conexões 1\"", Largura: 0.165, Altura: 0.42, Profundidade: 0.21, Peso_kg: 7.6 },
"Komeco, datasheet TP 820/825 G2 (komeco.com.br) e boletim técnico BTAQC 002/17", ["posição das bocas no gabinete (a ficha não cota)", "geração do produto: conferir a geração (G2) na ficha vigente do fabricante"])] });
lb["hid-pressurizador-compacto"] = { g: "pressurizador", p: { L: "Largura", H: "Altura", Pp: "Profundidade" }, env: ["0", "0", "0", "Largura", "Altura + 0.035", "Profundidade"], x: [] };
U.push({ id: "hid-bomba-submersivel", nome: "Motobomba submersível (drenagem e águas servidas)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
descricao: "Motobomba submersível no fundo do poço úmido. Origem = centro da base; o recalque sai pela lateral (+X) e sobe por uma curva de 90° (tipos da ficha KSB) ou pelo topo (genérico).",
avisos: ["Tipo genérico: MEDIDA A CONFERIR (caixa de reserva). Tipos KSB KRT Drainer: A, B, C e o recalque pela ficha; o diâmetro do corpo é leitura do desenho (a ficha não cota). Esgoto bruto: conferir a passagem de sólidos exigida.", R],
geo: [D("Largura", 0.24, [0.1, 0.8], null, "Largura (X) — letra A da ficha (até a face do recalque)"), D("Profundidade", 0.18, [0.1, 0.8], null, "Profundidade (Z) — diâmetro do corpo"), D("Altura", 0.46, [0.2, 1.5], null, "Altura total — letra B da ficha"),
F("DN_recalque", null, "DN do recalque"),
Fa("Saida_lateral", "simnao", false, "Dimensões", "Recalque lateral com curva de 90° (ficha KSB); não = boca no topo (genérico)"),
Fa("Cota_recalque", "comprimento", 0, "Dimensões", "Eixo do recalque lateral acima da base — letra C da ficha")],
solidos: [], material: "Ferro fundido",
conectores: [{ id: "recalque", nome: "Recalque", sistema: "esgoto", dn: "DN_recalque", x: "se(Saida_lateral; Largura/2 + 0.05; 0)", y: "se(Saida_lateral; Cota_recalque + 0.09; Altura)", z: "0", papel: "recalque", dir: m("cima"), origemPos: "desenho", aConferir: "genérico: medida a conferir; KSB: letras A e C da ficha + curva de 90°" }],
tiposFicha: [["fi-m500", "KRT Drainer FI M 500 (1/2 cv, monofásica)", 0.222, 0.41, 0.13, "35", 13.5], ["fi-m1000", "KRT Drainer FI M 1000.1 (1 cv, monofásica)", 0.222, 0.464, 0.13, "35", 18.5],
["f1500", "KRT Drainer F 1500 (1,5 cv, trifásica)", 0.32, 0.37, 0.141, "9", 28], ["k1500", "KRT Drainer K 1500 (1,5 cv, trifásica)", 0.334, 0.429, 0.211, "35", 36]].map(function (ld) {
return jb("t-ksb-krt-" + ld[0], "KSB " + ld[1] + " — A " + Math.round(ld[2] * 1000) + " × B " + Math.round(ld[3] * 1000) + " mm, recalque 2\" BSP",
{ Fabricante: "KSB", Linha: "KRT Drainer (submersível)", Codigo: ld[1], Descricao_ficha: "Bomba submersível KSB " + ld[1] + ", passagem de sólidos " + ld[5] + " mm, recalque 2\" BSP",
Link_ficha: "https://www.ksb.com/pt-br", Arquivo_ficha: "KSB - Catalogo Linha Housing 170418.pdf", Edicao_ficha: "Catálogo Linha Housing (17/04/2018), p.36", Pagina_ficha: 36, Pagina_cotas: 36,
Cotas_ficha: "A=" + Math.round(ld[2] * 1000) + "; B=" + Math.round(ld[3] * 1000) + "; C=" + Math.round(ld[4] * 1000) + "; recalque 2\" BSP; peso " + String(ld[6]).replace(".", ",") + " kg",
Largura: ld[2], Altura: ld[3], Profundidade: Math.round(ld[2] * 0.62 * 1000) / 1000, Saida_lateral: true, Cota_recalque: ld[4], DN_recalque: 50 },
"KSB, Catálogo Linha Housing 17/04/2018, p.36 (Dimensionais): A " + Math.round(ld[2] * 1000) + ", B " + Math.round(ld[3] * 1000) + ", C " + Math.round(ld[4] * 1000) + " mm",
["Profundidade (diâmetro do corpo: 0,62 × A, leitura do desenho; a ficha não cota)", "curva de 90° no recalque: desenho de instalação da ficha (item 8)"]);
}) });
var qb = "https://www.zagonel.com.br/uploads/file-1774627382583-930118458.pdf", rb = "https://novo.zagonel.com.br/uploads/file-1762438448021-923946897.pdf";
function sb(ld, md, nd, od, pd, qd, rd, sd, td, ud, vd) {
var wd = nd === 1;
return jb(ld, md, { Fabricante: "Zagonel", Linha: wd ? "Moment Eletrônica" : "Ducali Eletrônica", Codigo: ud,
Descricao_ficha: (wd ? "Ducha Moment Eletrônica " : "Ducha Ducali Eletrônica ") + sd + " W " + td + " V, branca",
Link_ficha: wd ? qb : rb, Edicao_ficha: wd ? "Ficha técnica Zagonel Rev. 03 — mar/2026" : "Ficha técnica Zagonel Rev. 02 — jun/2024", Pagina_ficha: 3, Pagina_cotas: 8,
Cotas_ficha: wd ? "182 × 350 (planta); 126 (cabeça); 360 (até o puxador); espalhador Ø150 (75 furos Ø0,9)" : "476 × 265; 237 (corpo); 458 (total); espalhador 210 × 130 (76 furos Ø1)",
Pressao_min_kPa: vd, Pressao_acionamento_kPa: 10, Pressao_max_kPa: 400, Pressao_texto: "acionamento 10 kPa; mínima para vazão (3 L/min) " + vd + " kPa; estática máxima 400 kPa",
Eletrico: true,
Modelo: nd, Largura: od, Profundidade: pd, Altura: qd, Altura_cabeca: rd, Potencia_W: sd, Tensao_V: td, DN_agua: 20 },
"Zagonel, ficha técnica " + (wd ? "Moment Eletrônica (Rev.03)" : "Ducali Eletrônica (Rev.02)") + ": desenho cotado p.8 e características técnicas p.3", ["DN_agua (rosca 1/2\" = DN 20 soldável: regra de ligação)"]);
}
U.push({ id: "hid-ducha-eletrica", nome: "Ducha elétrica (Zagonel Moment / Ducali, Lorenzetti Acqua Duo)", categoria: "aparelho", sistemas: ["agua_fria", "eletrica"], tipos: [], generico: true,
descricao: "Ducha elétrica de parede pelo desenho cotado do fabricante. Origem = o ponto de água (rosca de 1/2\"); a ducha sai da parede para +Z.",
avisos: ["Tipos com a ficha Zagonel (desenho p.8 e características p.3). Raios, espessura da placa e braços: proporção do desenho."],
geo: [D("Largura", 0.182, [0.1, 0.6], null, "Largura (ficha)"), D("Profundidade", 0.35, [0.15, 0.7], null, "Da parede à frente (ficha)"), D("Altura", 0.36, [0.1, 0.8], null, "Altura total até a ponta do puxador (ficha)"),
Fa("Altura_cabeca", "comprimento", 0.126, "Dimensões", "Moment: topo do espalhador ao fundo da câmara (126); Ducali: topo ao fundo do corpo (237)"),
Fa("Modelo", "numero", 1, "Dimensões", "1 = Zagonel Moment (espalhador redondo, entrada no topo); 2 = Zagonel Ducali (placa, entrada atrás); 3 = Lorenzetti Acqua Duo (espalhador quadrado, entrada atrás). Acima de 1,5 = entrada atrás (geometria e conector usam a mesma régua)"),
Fa("Pressao_acionamento_kPa", "numero", 0, "Dados", "Pressão mínima de ACIONAMENTO da resistência (kPa) — ficha; a mínima para vazão vai em Pressao_min_kPa"),
Fa("Eletrico", "simnao", true, "Dados", "Aparelho elétrico (entra na carga do quadro como chuveiro elétrico — js/eleaparelhosdados.js)"),
Fa("Potencia_W", "numero", 0, "Dados", "Potência nominal (W) da ficha"), Fa("Tensao_V", "numero", 0, "Dados", "Tensão nominal (V)"), F("DN_agua", null, "DN da água fria")],
solidos: [], material: "Branco",
conectores: [
{ id: "af", nome: "Água fria (rosca no topo)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0.03", visivel: "Modelo < 1.5", papel: "entrada", dir: m("cima"), rosca: "1/2", origemPos: "catalogo", aConferir: "rosca de 1/2\" no topo (desenho da ficha)" },
{ id: "af_parede", nome: "Água fria (rosca na parede)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", visivel: "Modelo > 1.5", papel: "entrada", dir: m("parede"), rosca: "1/2", origemPos: "catalogo", aConferir: "rosca de 1/2\" atrás do corpo (desenho da ficha)" }],
tiposFicha: [
sb("t-zagonel-moment-7500-220", "Zagonel Moment Eletrônica 7.500 W 220 V — 182 × 350 × 360 mm", 1, 0.182, 0.35, 0.36, 0.126, 7500, 220, "DMOEL75220BR03", 16),
sb("t-zagonel-moment-6800-220", "Zagonel Moment Eletrônica 6.800 W 220 V — 182 × 350 × 360 mm", 1, 0.182, 0.35, 0.36, 0.126, 6800, 220, "DMOEL68220BR03", 16),
sb("t-zagonel-ducali-7500-220", "Zagonel Ducali Eletrônica 7.500 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 7500, 220, "DDCEL75220BR03", 10),
sb("t-zagonel-ducali-6800-220", "Zagonel Ducali Eletrônica 6.800 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 6800, 220, "DDCEL68220BR03", 10),
sb("t-zagonel-ducali-4400-220", "Zagonel Ducali Eletrônica 4.400 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 4400, 220, "DDCEL44220BR03", 10),
jb("t-lorenzetti-acqua-duo-7800-220", "Lorenzetti Acqua Duo Ultra 7.800 W 220 V — 210 × 520 × 228 mm",
{ Fabricante: "Lorenzetti", Linha: "Acqua Duo (Ultra)", Codigo: "Acqua Duo Ultra 7800W 220V", Descricao_ficha: "Ducha eletrônica Acqua Duo Ultra, 7.800 W, 220 V, multitemperatura",
Link_ficha: "https://www.lorenzetti.com.br/manuais/acquaultra/", Edicao_ficha: "manual Lorenzetti Acqua Ultra (site do fabricante, seção 2: tabela de especificação, lida em 14/11/2026); medidas: Ponto Frio / AnalisaMelhor (varejo)", Pagina_ficha: 2, Pagina_cotas: 0,
Cotas_ficha: "A × L × P = 228 × 210 × 520 mm (varejo); espalhador quadrado", Pressao_min_kPa: 10, Pressao_acionamento_kPa: 10, Pressao_max_kPa: 400,
Pressao_texto: "funcionamento de 1,0 a 40 m.c.a. (10 a 400 kPa) — manual Lorenzetti", Eletrico: true,
Modelo: 3, Largura: 0.21, Profundidade: 0.52, Altura: 0.228, Altura_cabeca: 0.228, Potencia_W: 7800, Tensao_V: 220, DN_agua: 20 },
"Lorenzetti, manual Acqua Ultra no site do fabricante (potência 7.800 W, disjuntor 40 A, pressões 10–400 kPa, entrada DN15); medidas do varejo (fonte secundária)",
["Largura, Profundidade e Altura: medidas do varejo (o manual não traz desenho cotado) — conferir na caixa do produto", "corpo, braço e espessura do espalhador: proporção da foto", "DN_agua (rosca 1/2\" = DN 20 soldável: regra de ligação)"])] });
lb["hid-ducha-eletrica"] = { g: "ducha_zagonel", p: { W: "Largura", P: "Profundidade", H: "Altura", Hc: "Altura_cabeca", mod: "se(Modelo > 2.5; 3; se(Modelo > 1.5; 2; 1))" },
env: ["0", "se(Modelo > 1.5; 0.022 - Altura; -0.012 - Altura)", "Profundidade/2", "Largura", "Altura + 0.012", "Profundidade"], x: [] };
U.push({ id: "hid-torneira-boia", nome: "Torneira de boia", categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Torneira de boia de entrada de reservatório. Origem = a ponta da rosca G 1/2\" (passa pela parede da caixa); a boia fica dentro da caixa, em +X.",
avisos: ["Docol: cotas do desenho da p.253; cabeça, porca e degraus da boia pela proporção do desenho. Fortlev: as três cotas da p.13; o resto pela proporção do desenho e pela foto da mesma página."],
geo: [D("Comprimento", 0.1665, [0.1, 0.5], null, "Da ponta da rosca ao fim do regulador (Docol) ou ao fim do flutuador, instalada (Fortlev) — ficha"), D("Altura", 0.25, [0.12, 0.5], null, "Altura total da peça (ficha Docol; na Fortlev, a cota do nível mais o raio da flange)"),
D("Largura", 0.072, [0.04, 0.2], null, "Largura em planta (Docol: 33 + 39 da ficha; Fortlev: flutuador pela foto)"),
D("Altura_nivel", 0, [0, 0.5], null, "Altura entre o eixo da entrada e o nível da água com a torneira fechada (ficha). 0 = a ficha não informa"), D("Comprimento_haste", 0, [0, 0.5], null, "Comprimento da haste (ficha). 0 = a ficha não informa"),
Fa("Modelo_boia", "inteiro", 0, "Dimensões", "Forma: 0 = boia vertical; 1 = haste de alumínio com flutuador; 2 = haste de ABS com catraca de regulagem de nível"), F("DN_entrada", null, "DN da entrada")],
solidos: [], material: "Branco",
conectores: [{ id: "entrada", nome: "Entrada (rosca)", sistema: "agua_fria", dn: "DN_entrada", x: "0", y: "0", z: "0", papel: "entrada", dir: m("esq"), origemPos: "catalogo", aConferir: "ponta da rosca do desenho da ficha" }],
tiposFicha: [jb("t-docol-00032100", "Docol Torneira de Boia Alta Vazão 1/2\" — 00032100",
{ Fabricante: "Docol", Linha: "Docol Básicos — Torneira de boia", Codigo: "00032100", Descricao_ficha: "Torneira de Boia Alta Vazão 1/2\" (peneira, regulagem de nível, porca de conexão tipo união)",
Link_ficha: "http://api.aecweb.com.br/cls/catalogos/docol/catalogo_geral_docol.pdf", Arquivo_ficha: "Docol - Catalogo Geral de Produtos.pdf", Edicao_ficha: "Catálogo Geral Docol (AECweb)", Pagina_ficha: 253, Pagina_cotas: 253,
Cotas_ficha: "166,5; 106; 33 (eixo ao topo); 250 (altura); G 1/2\"; planta 33 + 39", Vazao_L_min: 40, Pressao_texto: "1.200 L em 30 min com pressão dinâmica de 3 kgf/cm² (gráfico da ficha)",
Comprimento: 0.1665, Altura: 0.25, Largura: 0.072, Altura_nivel: 0, Comprimento_haste: 0, DN_entrada: 20 },
"Docol, Catálogo Geral, p.253 (desenho cotado da Torneira de Boia Alta Vazão)", ["Largura (planta 33 + 39 = 72 mm: soma de duas cotas do desenho)", "DN_entrada (rosca G 1/2\" = DN 20 soldável: regra de ligação)", "Vazao_L_min: 1.200 L / 30 min do gráfico a 300 kPa (não é vazão nominal)", "Altura_nivel e Comprimento_haste: a ficha não informa (0)"])].concat([["1.669.013.1", "haste de alumínio", 1], ["1.670.013.1", "haste de ABS com catraca de regulagem de nível", 2]].map(function (ld) {
return jb("t-fortlev-" + ld[0].replace(/\./g, "-"), "Fortlev Torneira de boia, " + ld[1] + " — " + ld[0],
{ Fabricante: "Fortlev", Linha: "Torneira de boia Fortlev", Codigo: ld[0], Descricao_ficha: "Torneira de boia Fortlev, " + ld[1] + ", bitolas de 1/2\" e 3/4\" na mesma peça",
Link_ficha: "https://www.fortlev.com.br/wp-content/uploads/2025/12/Mini_Catalogo_PT_Fortlev_Rev.Out-25.pdf", Arquivo_ficha: "Fortlev - Mini Catalogo Rev Out-25.pdf", Edicao_ficha: "Catálogo de Produtos (Mini Catálogo) Rev. Out-25", Pagina_ficha: 13, Pagina_cotas: 13,
Cotas_ficha: "A = 0,15 m (altura entre a entrada e o nível da água); B = 0,41 m (comprimento da torneira instalada); C = 0,17 m (comprimento da haste)",
Pressao_max_kPa: 735.5, Pressao_texto: "Pressão de serviço: 7,5 kgf/cm². Atende à NBR 14534:2000 (ficha, p. 13)",
Comprimento: 0.41, Altura: 0.1653, Largura: 0.078, Altura_nivel: 0.15, Comprimento_haste: 0.17, Modelo_boia: ld[2], DN_entrada: 20 },
"Fortlev, Mini Catálogo Rev. Out-25, p.13 (torneira de boia: desenho cotado, tabela e foto)",
["Largura (o flutuador não tem cota: proporção da foto)", "Altura (a cota do nível mais o raio da flange, medido no desenho)", "DN_entrada (a peça tem rosca de 1/2\" e de 3/4\": 1/2\" = DN 20 e 3/4\" = DN 25 soldável, regra de ligação; a composição SINAPI é a 94795 na de 1/2\" e a 94796 na de 3/4\")"]);
})) });
lb["hid-torneira-boia"] = { g: "boia", p: { L: "Comprimento", H: "Altura", W: "Largura", na: "Altura_nivel", ch: "Comprimento_haste", fv: "Modelo_boia" },
env: ["Comprimento/2", "se(Modelo_boia > 0.5; -Altura_nivel; 0.033*Altura/0.25 - Altura)", "0", "Comprimento", "Altura", "Largura"], x: [] };
U.push({ id: "hid-tela-ponta", nome: "Tela de proteção na ponta do tubo (extravasor / limpeza)", categoria: "equipamento", sistemas: ["pluvial"], tipos: [], generico: true,
descricao: "Tela ou malha de material resistente na ponta livre do tubo (extravasor em local visível, limpeza sobre a grelha do sumidouro). Origem = ponta do tubo; o tubo chega pelo −X.",
avisos: ["A área livre das frestas deve passar a da seção interna do tubo (nota do projeto). Produto não especificado: luva + tela de desenho."],
geo: [F("DN_tubo", null, "DN do tubo")],
solidos: [], material: "Inox",
conectores: [{ id: "tubo", nome: "Tubo", sistema: "pluvial", dn: "DN_tubo", x: "0", y: "0", z: "0", papel: "entrada", dir: m("esq"), origemPos: "desenho", aConferir: "produto não especificado no projeto" }], });
va["hid-bomba-submersivel"] = function () {
var ld = "Saida_lateral", md = "nao(Saida_lateral)", nd = "-Largura/2 + Profundidade/2", od = "Profundidade/2", pd = "max(0.02; DN_recalque/2000 + 0.004)";
return [la("corpo", "Motobomba (volume a conferir)", "0", "0", "0", "Largura", "Altura*0.85", "Profundidade", "Ferro fundido", md),
ma("pescoco", "Boca de recalque", "y", "0", "Altura*0.85", "0", pd, "Altura*0.15", "Ferro fundido", md),
la("alca", "Alça de içamento", "0", "Altura*0.85", "Profundidade*0.3", "Largura*0.6", "Altura*0.1", "0.012", "Aço", md),
na("hidraulica", "Carcaça da hidráulica e pés", nd, "0", "0", [[od + "*0.7", "0"], [od + "*0.98", "0.012"], [od, "Cota_recalque*0.4"], [od, "Cota_recalque + 0.045"], [od + "*0.86", "Cota_recalque + 0.06"]], { mat: "Ferro fundido", vis: ld }),
na("motor", "Motor (carcaça)", nd, "Cota_recalque + 0.06", "0", [[od + "*0.86", "0"], [od + "*0.86", "(Altura - Cota_recalque)*0.62"], [od + "*0.7", "(Altura - Cota_recalque)*0.7"], ["0", "(Altura - Cota_recalque)*0.72"]], { mat: "Cinza escuro", vis: ld }),
la("alca-ksb", "Alça de içamento", nd, "Cota_recalque + 0.06 + (Altura - Cota_recalque)*0.7", "0", "Profundidade*0.55", "Altura - Cota_recalque - 0.06 - (Altura - Cota_recalque)*0.7", "0.014", "Preto", ld),
ma("saida", "Bocal do recalque 2\" BSP", "x", nd + " + " + od + "*0.9", "Cota_recalque", "0", pd, "Largura/2 - (" + nd + " + " + od + "*0.9)", "Ferro fundido", ld),
ma("tubo-curva", "Curva de 90° (trecho horizontal)", "x", "Largura/2", "Cota_recalque", "0", pd + " + 0.004", "0.05 + " + pd, "PVC", ld),
ma("subida", "Curva de 90° (trecho de subida)", "y", "Largura/2 + 0.05", "Cota_recalque - " + pd, "0", pd + " + 0.004", "0.09 + " + pd, "PVC", ld)];
};
va["hid-tela-ponta"] = function () {
return [ma("luva", "Luva", "x", "0", "0", "0", "max(0.012; DN_tubo/2000 + 0.004)", "0.04", "PVC"),
ma("tela", "Tela", "x", "0.04", "0", "0", "max(0.012; DN_tubo/2000 + 0.004)", "0.003", "Inox")];
};
var tb = [["Comprimento_total", 0.454, [0.2, 1.2], "Comprimento total da motobomba (A da lâmina)"], ["Carcaca_comprimento", 0.168, [0.08, 0.4], "Da face da sucção ao flange do motor (D)"],
["Eixo_altura", 0.09, [0.04, 0.3], "Eixo da bomba acima da base (J)"], ["Largura_pes", 0.14, [0.08, 0.4], "Largura dos pés (H)"],
["Pe_motor_B", 0.1, [0.05, 0.3], "Distância entre os furos dos pés do motor (B)"], ["Pe_motor_C", 0.056, [0.02, 0.2], "Do flange ao 1º pé do motor (C)"],
["Topo_recalque", 0.148, [0.06, 0.4], "Do eixo ao topo da boca de recalque (F — leitura do desenho: conferir)"], ["Pos_recalque", 0.056, [0.02, 0.2], "Da face da sucção ao eixo do recalque (G — leitura do desenho: conferir)"],
["Lado_recalque", 0.133, [0.06, 0.3], "Do eixo ao lado do recalque (K)"], ["Lado_caixa_ligacao", 0.149, [0.06, 0.4], "Do eixo ao lado da caixa de ligação do motor (L)"]];
var ub = "Schneider Motobombas (Franklin Electric), lâmina técnica BC-22 (2023), p.2 \"Dimensões do produto\" — https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf";
var vb = ["raio do motor e da carcaça, aletas, tampa do ventilador e ombro da voluta (proporção do desenho: a lâmina só cota o conjunto)", "F, G e K lidos como distâncias ao EIXO (leitura nossa dos colchetes do desenho)",
"vazão e altura manométrica (a lâmina dimensional não traz: o ponto de operação é do projeto)", "DN nominal equivalente à rosca BSP (1\" = DN 25, 1 1/4\" = DN 32, 1 1/2\" = DN 40)", "cor (a lâmina não mostra o produto)"];
function wb(ld) { return Math.round(ld * 1000); }
function xb(ld, md, nd, od, pd, qd, rd, sd) {
var td = "A=" + wb(sd.A) + "; B=" + wb(sd.B) + "; C=" + wb(sd.C) + "; D=" + wb(sd.D) + "; E=" + wb(sd.E) + "; F=" + wb(sd.F) + "; G=" + wb(sd.G) + "; H=" + wb(sd.H) + "; J=" + wb(sd.J) + "; K=" + wb(sd.K) + "; L=" + wb(sd.L) + "; M=" + wb(sd.M);
return jb(ld, "Schneider " + md + " " + nd + " cv trifásica — " + wb(sd.A) + " mm de comprimento, sucção " + od + "\", recalque " + pd + "\"",
{ Fabricante: "Schneider Motobombas", Linha: "Série BC-22 (centrífuga monoestágio, bocais roscados)", Codigo: md + " " + nd + " cv", Descricao_ficha: "Motobomba centrífuga monoestágio " + md + ", " + nd + " cv, trifásica, 60 Hz, bocais roscados BSP, sucção " + od + " × recalque " + pd,
Link_ficha: "https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf", Edicao_ficha: "Lâmina técnica BC-22 (2023), Dimensões do produto, 60 Hz", Pagina_ficha: 2, Pagina_cotas: 2, Cotas_ficha: td,
Comprimento_total: sd.A, Carcaca_comprimento: sd.D, Eixo_altura: sd.J, Largura_pes: sd.H, Pe_motor_B: sd.B, Pe_motor_C: sd.C, Topo_recalque: sd.F, Pos_recalque: sd.G, Lado_recalque: sd.K, Lado_caixa_ligacao: sd.L,
DN_succao: qd, DN_recalque: rd, Potencia_cv: nd, Modelo: md + " " + nd + " cv" }, ub, vb);
}
U.push({ id: "hid-motobomba-centrifuga", nome: "Motobomba centrífuga monoestágio (Schneider BC-22, rosca BSP)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Motobomba centrífuga monoestágio com motor trifásico e bocais roscados. Origem = centro do comprimento, no piso; eixo ao longo do X, sucção em −X (face da carcaça), motor para +X, recalque para cima do lado +Z, caixa de ligação do lado −Z.",
avisos: [R, "Cotas da lâmina técnica Schneider BC-22 (2023): comprimento, pés, eixo, bocais e lados. Raio do motor/carcaça, aletas e ventilador são proporção do desenho; F, G e K são lidos como distâncias ao eixo. Vazão e altura manométrica: o ponto de operação é do projeto (a lâmina dimensional não traz)."],
geo: tb.map(function (ld) { return D(ld[0], ld[1], ld[2], null, ld[3]); }).concat([F("DN_succao", null, "DN da sucção (rosca BSP de cada modelo)"), F("DN_recalque", null, "DN do recalque (rosca BSP de cada modelo)"),
Fa("Potencia_cv", "numero", 0, "Hidráulica", "Potência nominal do motor (cv)"), Fa("Vazao_m3h", "numero", 0, "Hidráulica", "Vazão do ponto de operação (m³/h) — do projeto; 0 = a definir"),
Fa("Altura_manometrica_m", "numero", 0, "Hidráulica", "Altura manométrica do ponto de operação (m.c.a.) — do projeto; 0 = a definir"), Fa("Modelo", "texto", "", "Identificação", "Modelo do fabricante (texto)")]),
solidos: [], material: "Azul",
conectores: [
{ id: "succao", nome: "Sucção", sistema: "agua_fria", dn: "DN_succao", x: "-Comprimento_total/2", y: "Eixo_altura", z: "0", papel: "succao", dir: m("esq"), origemPos: "desenho", aConferir: "face da carcaça no eixo (J da lâmina)" },
{ id: "recalque", nome: "Recalque", sistema: "agua_fria", dn: "DN_recalque", x: "-Comprimento_total/2 + Pos_recalque", y: "Eixo_altura + Topo_recalque", z: "Lado_recalque - (DN_recalque/2000 + 0.014)*1.25", papel: "recalque", dir: m("cima"), origemPos: "desenho", aConferir: "F, G e K lidos como distâncias ao eixo (leitura do desenho da lâmina)" }],
tiposFicha: [
xb("t-schneider-bc22-r1b-3cv", "BC-22 R 1 B", 3, "1 1/4", "1", 32, 25, { A: 0.454, B: 0.1, C: 0.056, D: 0.168, E: 0.135, F: 0.148, G: 0.056, H: 0.14, J: 0.09, K: 0.133, L: 0.149, M: 0.303 }),
xb("t-schneider-bc22-r114-5cv", "BC-22 R 1 1/4", 5, "1 1/2", "1 1/4", 40, 32, { A: 0.49, B: 0.14, C: 0.063, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.16, J: 0.1, K: 0.133, L: 0.167, M: 0.326 }),
xb("t-schneider-bc22-r114-75cv", "BC-22 R 1 1/4", 7.5, "1 1/2", "1 1/4", 40, 32, { A: 0.507, B: 0.14, C: 0.07, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.19, J: 0.112, K: 0.133, L: 0.192, M: 0.346 }),
xb("t-schneider-bc22-r114-10cv", "BC-22 R 1 1/4", 10, "1 1/2", "1 1/4", 40, 32, { A: 0.546, B: 0.14, C: 0.089, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.216, J: 0.132, K: 0.133, L: 0.192, M: 0.373 })] });
lb["hid-motobomba-centrifuga"] = { g: "motobomba_bc", p: { la: "Comprimento_total", ld: "Carcaca_comprimento", hj: "Eixo_altura", lb: "Largura_pes", fb: "Pe_motor_B", fc: "Pe_motor_C", ff: "Topo_recalque", gg: "Pos_recalque", kk: "Lado_recalque", ll: "Lado_caixa_ligacao",
ds: "se(DN_succao > 0; DN_succao; 32)", dr: "se(DN_recalque > 0; DN_recalque; 25)" },
env: ["0", "0", "(Lado_recalque - Lado_caixa_ligacao)/2", "Comprimento_total", "Eixo_altura + Topo_recalque", "Lado_recalque + Lado_caixa_ligacao"], x: [] };
var yb = "((Volume_L/3000)^(1/3))", zb = "(1.14*" + yb + ")", Ab = "(1.11*" + yb + ")", Bb = "min(3; max(1; arred(Quantidade_reservatorios; 0)))", Cb = "piso(" + Bb + "/2)", Db = "(2*" + zb + " + Espaco_caixas)";
var Eb = "(se(" + Cb + " > 0; -(Vao_bomba/2 + 2*" + zb + " + (" + Cb + " - 1)*" + Db + "); -0.3) - Base_folga)", Fb = "(Vao_bomba/2 + " + zb + " + (" + Bb + " - " + Cb + " - 1)*" + Db + " + " + zb + " + 0.164 + DN_extravasor/2000 + 0.002 + 0.8)";
function Gb(ld, md, nd) { var od = F(ld, null, nd); od.def = md; return od; }
var Hb = {}; Object.keys(Oa).forEach(function (ld) { Hb[ld] = Oa[ld]; });
var Ib = tb.map(function (ld) { return D("Bomba_" + ld[0].toLowerCase(), ld[1], ld[2], null, "Motobomba: " + ld[3]); });
U.push({ id: "hid-conjunto-reservatorios-motobomba", nome: "Conjunto de reservatórios com motobomba (casa de reservatórios inferiores)", categoria: "equipamento", sistemas: ["agua_fria", "pluvial"], tipos: [], generico: true,
descricao: "Casa de reservatórios inferiores: 1 a 3 reservatórios (volume paramétrico) lado a lado sobre base de concreto, motobomba centrífuga no vão entre eles, barrilete de sucção e de recalque com registros de esfera (RE) e válvulas de retenção (VR), extravasor e limpeza de todas as caixas juntando num tubo até o ralo de coleta, entrada de alimentação ALP-01 (vem do hidrômetro) e recalque AR-01 (segue para o reservatório superior). Origem = centro do vão da bomba, no piso da base; frente (barrilete e bomba) para +Z.",
avisos: [R, "Cotas do reservatório: as da caixa Fortlev 3000 L (catálogo 0.202.000.5) ESCALADAS por ∛(Volume/3000) — volume paramétrico por semelhança (a conferir; para o produto real use o tipo da caixa d'água). Motobomba: Schneider BC-22 R 1 B 3 cv (lâmina técnica 2023). Vazão 14,8 m³/h e altura manométrica 43,12 m são o ponto de projeto da referência do Rogério (a bomba do catálogo dá a curva: conferir o ponto). Etiquetas ALP-01 e AR-01 fixas no desenho; DN do coletor, dimensões da base e distâncias do barrilete são de desenho (a conferir no projeto)."],
geo: [Fa("Quantidade_reservatorios", "inteiro", 2, "Dimensões", "Número de reservatórios (1 a 3)"), Fa("Volume_L", "numero", 3000, "Dimensões", "Volume de cada reservatório (L) — por semelhança com a Fortlev 3000 L"),
D("Base_altura", 0.15, [0.05, 0.6], null, "Altura da base de concreto"), D("Base_folga", 0.3, [0.1, 1], null, "Folga da base além das caixas e do barrilete"),
D("Vao_bomba", 1.2, [0.8, 3], null, "Vão entre as caixas onde fica a motobomba"), D("Espaco_caixas", 0.45, [0.3, 1.5], null, "Espaço entre caixas vizinhas (passa o tubo descendente do extravasor)"),
D("Dist_barrilete", 0.55, [0.4, 1.5], null, "Do fundo das caixas (frente) ao eixo do barrilete de sucção"), D("Dist_bomba", 0.45, [0.35, 1.5], null, "Do barrilete à face de sucção da bomba (cabe o RE)"),
D("Recalque_altura", 1, [0.4, 3], null, "Do topo da bomba à ponta marcada do recalque (AR-01)"), D("Alimentacao_extensao", 0.4, [0.1, 2], null, "Quanto a alimentação (boia) avança para trás depois do adaptador"),
Gb("DN_succao", 40, "DN do barrilete de sucção"), Gb("DN_recalque", 25, "DN do recalque (AR-01: ø25 na referência)"), Gb("DN_alimentacao", 25, "DN da alimentação (ALP-01: ø25 na referência)"),
Gb("DN_extravasor", 50, "DN do extravasor/limpeza e do coletor até o ralo (adotado: a conferir no projeto)"), Hb]
.concat(Ib).concat([Fa("Bomba_dn_succao", "numero", 32, "Motobomba", "DN do bocal de sucção da bomba (BC-22 R 1 B: 1 1/4\" = DN 32)"), Fa("Bomba_dn_recalque", "numero", 25, "Motobomba", "DN do bocal de recalque da bomba (1\" = DN 25)"),
Fa("Potencia_cv", "numero", 3, "Hidráulica", "Potência do motor (cv) — a referência do Rogério"), Fa("Vazao_m3h", "numero", 14.8, "Hidráulica", "Vazão de operação (m³/h) — ponto de projeto da referência do Rogério (a bomba: 4,525 m³/h de projeto)"),
Fa("Altura_manometrica_m", "numero", 43.12, "Hidráulica", "Altura manométrica (m.c.a.) — ponto de projeto da referência do Rogério"), Fa("Modelo_bomba", "texto", "Schneider BC-22 R 1 B 3 cv", "Identificação", "Fabricante e modelo da motobomba (texto)")]),
solidos: [], material: "Concreto",
conectores: [
{ id: "alimentacao", nome: "Alimentação ALP-01 (vem do hidrômetro)", sistema: "agua_fria", dn: "DN_alimentacao", x: "se(" + Cb + " > 0; Vao_bomba/2 + " + zb + " + (" + Cb + " - 1)*" + Db + "; -(Vao_bomba/2 + " + zb + "))", y: "Base_altura + 1.21*" + yb + "*0.86",
z: "-(" + Ab + "*0.97 + 0.06 + Alimentacao_extensao)", papel: "entrada", dir: m("parede"), origemPos: "desenho", aConferir: "etiqueta ALP-01 da referência; ponta da alimentação da 1ª caixa (a posição acompanha o desenho do conjunto)" },
{ id: "recalque", nome: "Recalque AR-01 (segue para o reservatório superior)", sistema: "agua_fria", dn: "DN_recalque", x: "Bomba_lado_recalque - (Bomba_dn_recalque/2000 + 0.014)*1.25", y: "Base_altura + Bomba_eixo_altura + Bomba_topo_recalque + Recalque_altura",
z: zb + " + Dist_barrilete - Dist_bomba - Bomba_pos_recalque", papel: "recalque", dir: m("cima"), origemPos: "desenho", aConferir: "etiqueta AR-01 da referência; ponta do recalque acima da bomba" },
{ id: "ralo", nome: "Ralo de coleta (extravasor e limpeza)", sistema: "pluvial", dn: "DN_extravasor", visivel: "Com_ligacoes",
x: "-(Vao_bomba/2 + " + zb + " + (" + Bb + " - " + Cb + " - 1)*" + Db + " + " + zb + " + 0.164 + DN_extravasor/2000 + 0.002 + 0.5)", y: "Base_altura - min(Base_altura; 0.1)", z: "-(" + zb + " + 0.5)",
papel: "saida", dir: m("piso"), origemPos: "desenho", aConferir: "descarga do ralo: o destino é do projeto (nunca no esgoto sanitário: nota do projeto)" }] });
lb["hid-conjunto-reservatorios-motobomba"] = { g: "casa_reservatorios", p: { n: "Quantidade_reservatorios", V: "Volume_L", hb: "Base_altura", fo: "Base_folga", vao: "Vao_bomba", gt: "Espaco_caixas", db: "Dist_barrilete", dp: "Dist_bomba", ha: "Recalque_altura", ext: "Alimentacao_extensao",
dS: "se(DN_succao > 0; DN_succao; 40)", dR: "se(DN_recalque > 0; DN_recalque; 25)", dA: "se(DN_alimentacao > 0; DN_alimentacao; 25)", dX: "se(DN_extravasor > 0; DN_extravasor; 50)", lg: "se(Com_ligacoes; 1; 0)",
la: "Bomba_comprimento_total", ld: "Bomba_carcaca_comprimento", hj: "Bomba_eixo_altura", lb: "Bomba_largura_pes", fb: "Bomba_pe_motor_b", fc: "Bomba_pe_motor_c", ff: "Bomba_topo_recalque", gg: "Bomba_pos_recalque", kk: "Bomba_lado_recalque", ll: "Bomba_lado_caixa_ligacao", bs: "Bomba_dn_succao", br: "Bomba_dn_recalque" },
env: ["-(" + Fb + " + " + Eb + ")/2", "0", "(Dist_barrilete + Base_folga - 0.7)/2", Fb + " - " + Eb, "Base_altura + 1.49*" + yb, "2*" + zb + " + Dist_barrilete + Base_folga + 0.9"], x: [] };
var Jb = "((Volume_caixa_L/3000)^(1/3))", Kb = "(1.14*" + Jb + ")", Lb = "(1.11*" + Jb + ")", Mb = "((Volume_boiler_L/800)^(1/3))";
var Nb = "min(3; max(1; arred(N_caixas; 0)))", Ob = "min(24; max(1; arred(N_saidas_AF; 0)))", Pb = "min(16; max(1; arred(N_saidas_AQ; 0)))", Qb = "(2*" + Kb + " + Espaco_caixas)";
var Rb = "(Dist_boiler + 0.3*1.95*" + Mb + ")", Sb = "(-Dist_barrilete - " + Lb + " - 0.49)", Tb = "(" + Kb + " + 0.164 + DN_extravasor/2000 + 0.002)", Ub = "(-Dist_caixas - 0.1 - " + Kb + " - (" + Nb + " - 1)*" + Qb + ")";
var Vb = "max(" + Rb + " + (" + Pb + " - 1)*Passo_saidas + 0.2; Dist_boiler + 0.975*" + Mb + " + 0.3)";
var Wb = "(max(" + Vb + "; 0.15 + (" + Ob + " - 1)*Passo_saidas + 0.1) + 0.1)", Xb = "(" + Ub + " - " + Kb + " - 0.55)";
var Yb = "(" + Sb + " - (" + Lb + "*0.97 + 0.06 + Alimentacao_extensao) - 0.05)", Zb = "(Espaco_barriletes + 0.1)";
var _b = [];
(function () {
var ld;
for (ld = 1; ld <= 24; ld++) _b.push({ id: "af-" + ld, nome: "Saída AF-" + ld + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_fria", dn: "DN_saida_AF", x: "0.15 + " + (ld - 1) + "*Passo_saidas", y: "Altura_barrilete_AF + Saida_altura", z: "0",
visivel: Ob + " >= " + ld, papel: "saida", dir: m("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AF-" + ld + " é a do desenho)" });
for (ld = 1; ld <= 16; ld++) _b.push({ id: "aq-" + ld, nome: "Saída AQ-" + ld + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_quente", dn: "DN_saida_AQ", x: Rb + " + " + (ld - 1) + "*Passo_saidas", y: "Altura_barrilete_AQ + Saida_altura", z: "Espaco_barriletes",
visivel: Pb + " >= " + ld, papel: "saida", dir: m("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AQ-" + ld + " é a do desenho)" });
})();
_b.push({ id: "alimentacao", nome: "Alimentação das caixas (boia da 1ª caixa)", sistema: "agua_fria", dn: "DN_alimentacao", x: "-Dist_caixas - 0.1 - " + Kb, y: "Estrado_altura + 1.21*" + Jb + "*0.86",
z: Sb + " - (" + Lb + "*0.97 + 0.06 + Alimentacao_extensao)", papel: "entrada", dir: m("parede"), origemPos: "desenho", aConferir: "ponta da alimentação da 1ª caixa (a posição acompanha o desenho)" });
_b.push({ id: "extravasor", nome: "Extravasor e limpeza (ponta do coletor)", sistema: "pluvial", dn: "DN_extravasor", visivel: "Com_ligacoes", x: Ub + " - " + Tb + " - 0.3", y: "Estrado_altura + 0.02", z: Sb + " - " + Lb + " - 0.5",
papel: "saida", dir: m("esq"), origemPos: "desenho", aConferir: "destino do extravasor é do projeto (nunca no esgoto sanitário)" });
var $b = tb.map(function (ld) { return D("Bomba_" + ld[0].toLowerCase(), ld[1], ld[2], null, "Pressurizador (motobomba): " + ld[3]); });
var ac = {}; Object.keys(Oa).forEach(function (ld) { ac[ld] = Oa[ld]; });
U.push({ id: "hid-central-agua-boiler", nome: "Central de água quente e fria com boiler", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente", "pluvial"], tipos: [], generico: true,
descricao: "Central de água quente e fria: boiler de alta pressão horizontal (800 L, sobre pés), 1 a 3 caixas d'água de polietileno (1.500 L) sobre estrado de madeira, pressurizador e vaso de expansão, barrilete de água fria com N saídas numeradas AF-1…AF-n e barrilete de água quente com M saídas AQ-1…AQ-m (cada saída com registro e etiqueta), recirculação em amarelo. Origem = eixo da subida do recalque (início do barrilete AF), no piso; frente = +Z; as caixas atrás, à esquerda.",
avisos: [R, "Boiler: cotas da ficha Komeco \"Reservatório térmico 800 AP\" (880 × 1950 mm, 40 m.c.a.); outro volume por semelhança ∛(V/800) (a conferir). Posição dos bocais, altura dos pés (0,25 m) e cor (verde/cinza da referência do Rogério) não vêm da ficha. Caixas: Fortlev 3000 L escalada por ∛(V/3000), como no conjunto de reservatórios. Pressurizador: a BC-22 de 3 cv (lâmina Schneider 2023); a bomba sobe em ø25 e o barrilete AF é ø50 (a ampliação não é modelada). AQ em CPVC (NBR 15884; DN 35 existe no CPVC, não no PVC soldável); a saída AQ de DN 28 é o CPVC mais próximo do ø25 pedido. Estrado: madeira do desenho (o dimensionamento é do projeto). Vazão e pressão do pressurizador e o ponto do vaso de expansão: do projeto."],
geo: [Fa("N_saidas_AF", "inteiro", 12, "Dimensões", "Número de saídas de água fria (AF-1…AF-n; 1 a 24)"), Fa("N_saidas_AQ", "inteiro", 8, "Dimensões", "Número de saídas de água quente (AQ-1…AQ-m; 1 a 16)"),
Fa("Volume_boiler_L", "numero", 800, "Dimensões", "Volume do boiler (L): a ficha Komeco 800 AP (880 × 1950 mm); outro volume por semelhança"), Fa("Volume_caixa_L", "numero", 1500, "Dimensões", "Volume de cada caixa d'água (L) — por semelhança com a Fortlev 3000 L"),
Fa("N_caixas", "inteiro", 2, "Dimensões", "Número de caixas d'água (1 a 3)"), Fa("Com_pressurizador", "simnao", true, "Instalação", "Com pressurizador (motobomba) e vaso de expansão entre as caixas e o barrilete"),
D("Passo_saidas", 0.22, [0.15, 0.5], null, "Distância entre saídas vizinhas do mesmo barrilete"), D("Altura_barrilete_AF", 1, [0.8, 1.5], null, "Altura do eixo do barrilete de água fria"),
D("Altura_barrilete_AQ", 1.6, [1.2, 2.2], null, "Altura do eixo do barrilete de água quente (acima das pontas da água fria)"), D("Saida_altura", 0.45, [0.3, 0.5], null, "Quanto cada saída sobe acima do barrilete (limitada: a AQ passa sobre as pontas da AF)"),
D("Espaco_barriletes", 0.55, [0.4, 1.5], null, "Distância entre o barrilete AF e o AQ (em Z)"), D("Dist_barrilete", 0.9, [0.7, 2], null, "Do barrilete AF ao eixo da sucção da bomba e do boiler"),
D("Dist_caixas", 0.9, [0.6, 3], null, "Do eixo da subida do recalque à borda do estrado (à esquerda)"), D("Dist_boiler", 2.4, [1.4, 4], null, "Do eixo da subida do recalque ao centro do boiler"),
D("Pe_boiler_altura", 0.25, [0.1, 0.6], null, "Altura dos pés do boiler (do piso ao corpo): desenho, a ficha não cota"), D("Estrado_altura", 0.22, [0.15, 0.5], null, "Altura do estrado de madeira (pés, vigas e tábuas)"),
D("Espaco_caixas", 0.45, [0.3, 1.5], null, "Espaço entre caixas vizinhas (passa o tubo descendente do extravasor)"), D("Alimentacao_extensao", 0.4, [0.1, 2], null, "Quanto a alimentação (boia) avança para trás depois do adaptador"),
Gb("DN_barrilete_AF", 50, "DN do barrilete de água fria (ø50 na referência)"), Gb("DN_barrilete_AQ", 35, "DN do barrilete de água quente (CPVC ø35: existe no CPVC, não no PVC soldável)"),
Gb("DN_saida_AF", 25, "DN de cada saída de água fria (ramal; ø25 na referência)"), Gb("DN_saida_AQ", 28, "DN de cada saída de água quente (CPVC 28: o mais próximo do ø25 da referência)"),
Gb("DN_succao", 50, "DN do barrilete de sucção das caixas"), Gb("DN_alimentacao", 25, "DN da alimentação das caixas"), Gb("DN_extravasor", 50, "DN do extravasor/limpeza e do coletor (adotado: a conferir no projeto)"), ac]
.concat($b).concat([Fa("Bomba_dn_succao", "numero", 32, "Pressurizador", "DN do bocal de sucção (BC-22 R 1 B: 1 1/4\" = DN 32)"), Fa("Bomba_dn_recalque", "numero", 25, "Pressurizador", "DN do bocal de recalque (1\" = DN 25)"),
Fa("Potencia_cv", "numero", 3, "Hidráulica", "Potência do pressurizador (cv)"), Fa("Vazao_m3h", "numero", 0, "Hidráulica", "Vazão do ponto de operação (m³/h) — do projeto; 0 = a definir"),
Fa("Altura_manometrica_m", "numero", 0, "Hidráulica", "Altura manométrica (m.c.a.) — do projeto; 0 = a definir"), Fa("Modelo_bomba", "texto", "Schneider BC-22 R 1 B 3 cv", "Identificação", "Fabricante e modelo do pressurizador (texto)")]),
solidos: [], material: "equipamento verde", conectores: _b,
tiposFicha: [jb("t-boiler-800-ap", "Boiler de alta pressão 800 L horizontal (Komeco 800 AP: 880 × 1950 mm, 40 m.c.a.)",
{ Fabricante: "Komeco", Linha: "Reservatório térmico 800 AP (alta pressão)", Codigo: "800 AP", Descricao_ficha: "Reservatório térmico de alta pressão 800 L, horizontal ou vertical, pressão máxima de trabalho 40 m.c.a. (392 kPa)",
Link_ficha: "https://komeco.com.br/arquivos/datasheet/aquecimento-solar/reservatorio-termico/datasheet-reservatorio-termico-prime.pdf", Edicao_ficha: "Datasheet Reservatório Térmico Prime (folheto Komeco), \"Dimensões dos reservatórios\": 800 AP = 880 × 1950 mm", Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "diâmetro externo=880; comprimento=1950",
Volume_boiler_L: 800 }, "Komeco, datasheet do reservatório térmico (https://komeco.com.br/arquivos/datasheet/aquecimento-solar/reservatorio-termico/datasheet-reservatorio-termico-prime.pdf)",
["posição e diâmetro dos bocais (a lâmina não cota: o desenho põe AF no tampo esquerdo, AQ no topo e recirculação no tampo direito)", "altura dos pés e cor verde/cinza (a referência do Rogério; a Komeco é em aço inox)", "outro volume por semelhança ∛(V/800): a linha Komeco não é semelhante entre volumes (600 AP = 700 × 2280)"])] });
lb["hid-central-agua-boiler"] = { g: "central_agua", p: { nAF: "N_saidas_AF", nAQ: "N_saidas_AQ", n: "N_caixas", Vc: "Volume_caixa_L", Vb: "Volume_boiler_L", hs: "Pe_boiler_altura", he: "Estrado_altura", hj: "Bomba_eixo_altura", db: "Dist_barrilete", dc: "Dist_caixas", gt: "Espaco_caixas",
xb: "Dist_boiler", pa: "Passo_saidas", eb: "Espaco_barriletes", haf: "Altura_barrilete_AF", haq: "Altura_barrilete_AQ", sa: "Saida_altura", pr: "se(Com_pressurizador; 1; 0)", lg: "se(Com_ligacoes; 1; 0)", ext: "Alimentacao_extensao",
dS: "se(DN_succao > 0; DN_succao; 50)", dA: "se(DN_alimentacao > 0; DN_alimentacao; 25)", dX: "se(DN_extravasor > 0; DN_extravasor; 50)", dAF: "se(DN_barrilete_AF > 0; DN_barrilete_AF; 50)", dAQ: "se(DN_barrilete_AQ > 0; DN_barrilete_AQ; 35)", dQ: "se(DN_barrilete_AQ > 0; DN_barrilete_AQ; 35)",
dsAF: "se(DN_saida_AF > 0; DN_saida_AF; 25)", dsAQ: "se(DN_saida_AQ > 0; DN_saida_AQ; 28)", dV: "se(Bomba_dn_recalque > 0; Bomba_dn_recalque; 25)",
la: "Bomba_comprimento_total", ld: "Bomba_carcaca_comprimento", lb: "Bomba_largura_pes", fb: "Bomba_pe_motor_b", fc: "Bomba_pe_motor_c", ff: "Bomba_topo_recalque", gg: "Bomba_pos_recalque", kk: "Bomba_lado_recalque", ll: "Bomba_lado_caixa_ligacao", bs: "Bomba_dn_succao", br: "Bomba_dn_recalque" },
env: ["(" + Wb + " + " + Xb + ")/2", "0", "(" + Zb + " + " + Yb + ")/2", Wb + " - " + Xb, "Altura_barrilete_AQ + Saida_altura + 0.1", Zb + " - " + Yb], x: [] };
U.forEach(function (ld) { if (ld.id === "hid-central-agua-boiler") ld.geo.forEach(function (md) { md.instancia = true; }); });
var bc = b("HidCatalogoSN", "hidcatalogosn.js");
if (bc && bc.DADOS && bc.DADOS.curvar45) (function () {
var ld = bc.DADOS, md = "Tigre FT Esgoto SN 2015";
var nd = "min(45; max(0; Angulo))";
var od = "Forma 3D desenhada pela RA a partir das cotas da ficha (a ficha não explica o sentido de cada letra: a leitura vai no Conferir do tipo); proporções de desenho não são cota do fabricante.";
function pd(Kd, Ld, Md, Nd, Od, Pd) {
Nd.DN_esgoto = Ld; Nd.Origem_cotas = "catalogo"; Nd.Fonte_cotas = md + ", p." + Md;
Nd.Pagina_ficha = Md; Nd.Pagina_cotas = Md; Nd.Edicao_ficha = "Ficha técnica de esgoto série normal (2015)"; Nd.Cotas_ficha = Od + " (mm)";
Nd.Descricao_ficha = "Conexão de esgoto série normal DN " + Ld + " — cotas da ficha";
return jb("t-sn-dn" + Ld, "DN " + Ld + " — cotas da ficha", Nd, md + ", p." + Md, Pd);
}
function qd() { return F("DN_esgoto", null, "DN do esgoto"); }
function rd() { return [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo (catalogo = lidas da ficha)"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Documento e página da ficha de onde as cotas vêm")]; }
function sd(Kd, Ld, Md, Nd, Od, Pd, Qd) { return { id: Kd, nome: Ld, sistema: "esgoto", dn: "DN_esgoto", x: Nd, y: "0", z: "0", papel: Md, dir: m(Od), bidirecional: Pd, origemPos: "extremidade", aConferir: Qd }; }
function td(Kd, Ld, Md) { return Kd.cotas[Ld][String(Md)]; }
function ud(Kd) { return "(" + Kd + ")"; }
function vd(Kd, Ld) { return [ud(Kd + "*sen(" + Ld + ")"), ud(Kd + "*cos(" + Ld + ")")]; }
var wd = [118, 105, 92, 80, 68];
function xd(Kd, Ld, Md, Nd, Od, Pd) {
function Qd($d) { return ud(Kd + (Ld > 0 ? " + " : " - ") + ud($d)); }
var Rd = ud(Pd + "*0.6"), Sd = ud(Pd + "*0.8"), Td = ud(Od + "*0.12"), Ud = ud(Td + " + " + Pd + "*3.2"), Vd = ud(Md + " + " + Pd + "*1.2"), Wd = ud(Pd + "*0.35");
var Xd = ud(Md + " - 0.0004"), Yd = ud(Vd + " - 0.0001"), Zd = ud(Td + " + 0.0001"), _d = ud(Ud + " - 0.0001");
return {
fora: [[Nd, Qd(Od)], [Nd, Qd(Rd)], [ud(Nd + " - " + Rd), Qd("0")]],
dentro: [[ud(Md + " + " + Sd), Qd("0")], [Md, Qd(Sd)], [Md, Qd(Td)], [Vd, Qd(Td)], [Vd, Qd(Ud)], [Md, Qd(Ud)]],
anel: [[Xd, Qd(ud(Zd + " + " + Wd))], [ud(Xd + " + " + Wd), Qd(Zd)], [ud(Yd + " - " + Wd), Qd(Zd)], [Yd, Qd(ud(Zd + " + " + Wd))], [Yd, Qd(ud(_d + " - " + Wd))], [ud(Yd + " - " + Wd), Qd(_d)], [ud(Xd + " + " + Wd), Qd(_d)], [Xd, Qd(ud(_d + " - " + Wd))]]
};
}
function yd(Kd, Ld, Md, Nd, Od, Pd, Qd) {
var Rd = ud(Ld + " + (" + Md + " - " + Ld + ")*0.62"), Sd = ud(Nd + "*0.34"), Td = ud(Nd), Ud = ud(Od + " - " + Pd);
var Vd = Qd > 0 ? ud(Pd + " + " + Ud + "/2") : ud("-" + Pd + " - " + Ud + "/2");
return [la(Kd + "-haste", "Seta de fluxo em relevo (haste)", ud("(" + Ld + " + " + Rd + ")/2"), "-" + Sd, Vd, ud(Rd + " - " + Ld), ud("2*" + Sd), Ud, "Cinza escuro"),
{ id: Kd + "-ponta", nome: "Seta de fluxo em relevo (ponta)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: Qd > 0 ? Pd : "-" + Od, altura: Ud, contorno: [[Rd, "-" + Td], [Md, "0"], [Rd, Td]], material: "Cinza escuro" }];
}
var zd = ld.curvar45, Ad = zd.dns.map(function (Kd) {
var Ld = td(zd, "A", Kd), Md = td(zd, "B", Kd), Nd = td(zd, "DE", Kd), Od = td(zd, "d", Kd), Pd = td(zd, "e", Kd), Qd = ld.tubo.e[String(Kd)], Rd = ld.tubo.B[String(Kd)];
return pd("hid-sn-curvar-45", Kd, zd.pag, { Comprimento_bolsa: h(Ld), Comprimento_ponta: h(Md), DE_ponta: h(Nd), D_bolsa: h(Od), Espessura_porca: h(Pd), Parede: h(Qd), Prof_bolsa: h(Rd) },
"A=" + Ld + "; B=" + Md + "; DE=" + Nd + "; d=" + Od + "; e=" + Pd + "; parede=" + Qd + " e profundidade da bolsa=" + Rd + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento do segmento com bolsa, B = do segmento com ponta, DE = Ø externo da ponta, d = Ø interno da bolsa, e = espessura da porca medida entre as faces planas (porca sextavada: a distância entre faces é d + 2e)",
"Parede e profundidade da bolsa: as do tubo SN da ficha (p.7); a ficha não cota a parede desta peça", "Articulação esférica (só por fora: o interior é tubo oco contínuo), raio da esfera (DE/2 + e/2), porca maciça de espessura axial 0,56 d e furo em ampulheta, alojamento e anel de vedação: proporção de desenho, a ficha não cota", "Comprimento total a 0° = A + B (soma dos dois segmentos)"]);
});
U.push({ id: "hid-sn-curvar-45", nome: "Curva ajustável 45° de esgoto (0° a 45°)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Ad,
descricao: "Curva ajustável de esgoto série normal: segmento com ponta lisa chanfrada e segmento com bolsa (alojamento do anel), articulados numa junta esférica e envolvidos pela porca sextavada; o ângulo é parâmetro (0° a 45°). Origem = o centro da articulação, no eixo do tubo; a ponta fica no −X.",
avisos: [od, "O ângulo fora de 0° a 45° é limitado a essa faixa (produto da ficha)."],
geo: [D("Comprimento_bolsa", h(td(zd, "A", zd.dns[0])), null, null, "A: comprimento do segmento com bolsa (ficha)"), D("Comprimento_ponta", h(td(zd, "B", zd.dns[0])), null, null, "B: comprimento do segmento com ponta (ficha)"),
D("DE_ponta", h(td(zd, "DE", zd.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), D("D_bolsa", h(td(zd, "d", zd.dns[0])), null, null, "d: Ø interno da bolsa (ficha)"),
D("Espessura_porca", h(td(zd, "e", zd.dns[0])), null, null, "e: espessura da porca de travamento (ficha)"),
D("Parede", h(ld.tubo.e[String(zd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), D("Prof_bolsa", h(ld.tubo.B[String(zd.dns[0])]), null, null, "Profundidade da bolsa (a do tubo SN, ficha p.7)"),
Fa("Angulo", "numero", 45, "Instalação", "Ângulo de abertura do segmento com bolsa em graus (0 a 45; o produto não passa de 45)"), qd()].concat(rd()),
solidos: [], material: "PVC",
conectores: [sd("ponta", "Ponta (segmento com ponta)", "entrada", "-Comprimento_ponta", "esq", true, "posição = extremidade do segmento (cota B da ficha)"),
{ id: "bolsa", nome: "Bolsa (segmento com bolsa, no ângulo)", sistema: "esgoto", dn: "DN_esgoto", x: "Comprimento_bolsa*cos(" + nd + ")", y: "0", z: "-Comprimento_bolsa*sen(" + nd + ")", papel: "saida",
dir: m("dir"), dirf: { x: "cos(" + nd + ")", y: "0", z: "-sen(" + nd + ")" }, bidirecional: true, origemPos: "extremidade", aConferir: "posição = extremidade do segmento com bolsa (cota A da ficha), no ângulo escolhido" }] });
va["hid-sn-curvar-45"] = function () {
var Kd = "(DE_ponta/2)", Ld = "(DE_ponta/2 - Parede)", Md = "(DE_ponta/2 + Espessura_porca*0.5)", Nd = "(Parede*1.5)", Od = "(" + Md + " - " + Nd + ")", Pd = "(" + Md + " + 0.0003)";
var Qd = "(Parede*0.6)", Rd = "(Parede*2.2)", Sd = "(D_bolsa/2)", Td = "(D_bolsa/2 + Parede*2)", Ud = "(D_bolsa/2 + Parede*3)";
var Vd = [[Ld, "-Comprimento_ponta"], [ud(Kd + " - " + Qd), "-Comprimento_ponta"], [Kd, ud("-Comprimento_ponta + " + Rd)], [Kd, ud("-raiz(" + Md + "*" + Md + " - " + Kd + "*" + Kd + ")")]], Wd;
for (Wd = 0; Wd < wd.length; Wd++) Vd.push(vd(Md, wd[Wd]));
var Xd = ud(Ld + " + Parede"), Yd = ud("raiz(" + Md + "*" + Md + " - " + Xd + "*" + Xd + ")");
Vd.push([Xd, Yd]);
Vd.push([Ld, Yd]);
var Zd = xd("Comprimento_bolsa", -1, Sd, Ud, "Prof_bolsa", "Parede"), _d = ud("(" + Sd + " + " + Td + ")/2");
var $d = [[Sd, ud("raiz(" + Pd + "*" + Pd + " - " + Sd + "*" + Sd + ")")], [_d, ud("raiz(" + Pd + "*" + Pd + " - " + _d + "*" + _d + ")")], [Td, ud("raiz(" + Pd + "*" + Pd + " - " + Td + "*" + Td + ")")],
[Td, ud("Comprimento_bolsa - Prof_bolsa - Parede*1.5")]].concat(Zd.fora).concat(Zd.dentro);
var ae = "(D_bolsa*0.28)", be = ud("max(" + Md + "; " + Td + "/cos(22.5) + " + ae + "*tan(22.5)) + 0.0003"), ce = ud(Md + " + 0.0003"), de = ud("max(DE_ponta/2 + Espessura_porca; " + be + " + D_bolsa*0.1)");
var ee = { pa: de, pw: ae, pr: be, pq: ce };
return [na("ponta", "Segmento com ponta", "0", "0", "0", Vd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("bolsa", "Segmento com bolsa", "0", "0", "0", $d, { eixo: "x", mat: "PVC", fechar: "perfil", rot: nd }),
na("anel", "Anel de vedação da bolsa", "0", "0", "0", Zd.anel, { eixo: "x", mat: "Preto", fechar: "perfil", rot: nd }),
{ id: "porca", nome: "Porca de travamento sextavada", forma: "gerada", gerador: "porca_sextavada", x: "0", y: "0", z: "0", rot: nd + "/2", p: ee, material: "Cinza escuro",
env: { x: "-" + ae, y: "-" + de, z: "-" + de, dx: ud("2*" + ae), dy: ud("2*" + de), dz: ud("2*" + de) } }];
};
var Bd = ld.valvulaRetencao, Cd = Bd.dns.map(function (Kd) {
var Ld = td(Bd, "A", Kd), Md = td(Bd, "B", Kd), Nd = td(Bd, "C", Kd), Od = td(Bd, "D", Kd), Pd = td(Bd, "DE", Kd), Qd = td(Bd, "DL", Kd), Rd = ld.tubo.e[String(Kd)];
return pd("hid-sn-valvula-retencao", Kd, Bd.pag, { Comprimento_total: h(Ld), Prof_bolsa: h(Md), Cota_C: h(Nd), D_tubo: h(Od), DE_corpo: h(Pd), Largura_tampa: h(Qd), Altura_tampa: h(Qd / 4), Parede: h(Rd), Prof_bolsa_tubo: h(ld.tubo.B[String(Kd)]) },
"A=" + Ld + "; B=" + Md + "; C=" + Nd + "; D=" + Od + "; DE=" + Pd + "; DL=" + Qd + "; parede=" + Rd + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento de cada bolsa, D = Ø do tubo que entra, DE = Ø externo do corpo, DL = Ø da tampa superior", "Altura_tampa (DL/4: proporção de desenho, a ficha não cota)", "Prof_bolsa_tubo (a do tubo SN da ficha, p.7: 55 / 73 mm)", "C: o sentido no desenho não foi lido — a cota fica no tipo, não é usada no desenho", "B (92,2 / 121,5) tampouco entra no desenho: a bolsa é desenhada com a profundidade do tubo SN da ficha (p.7: 55 / 73), o que deixa a parte alargada com ~60 % do comprimento",
"Parede: a do tubo SN da ficha (p.7); a ficha não cota a parede desta peça. Altura da tampa (DL/4), pescoço, aro, parafusos, transição do corpo e seta de fluxo: proporção de desenho", "Sentido do fluxo: a ficha não marca a seta — a face +X é a saída por convenção; conferir a seta do produto"]);
});
U.push({ id: "hid-sn-valvula-retencao", nome: "Válvula de retenção de esgoto", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Cd,
descricao: "Válvula de retenção de esgoto série normal: corpo com duas bolsas (alojamento do anel), parte central alargada e tampa de inspeção superior encaixada e aparafusada, com a seta de fluxo em relevo. Origem = centro do corpo, no eixo do tubo; o tubo corre pelo X (entrada em −X, saída em +X).",
avisos: [od],
geo: [D("Comprimento_total", h(td(Bd, "A", Bd.dns[0])), null, null, "A: comprimento total (ficha)"), D("Prof_bolsa", h(td(Bd, "B", Bd.dns[0])), null, null, "B: comprimento de cada bolsa (ficha)"),
D("Cota_C", h(td(Bd, "C", Bd.dns[0])), null, null, "C da ficha (sentido não lido; não usada no desenho)"), D("D_tubo", h(td(Bd, "D", Bd.dns[0])), null, null, "D: Ø do tubo que entra (ficha)"),
D("DE_corpo", h(td(Bd, "DE", Bd.dns[0])), null, null, "DE: Ø externo do corpo (ficha)"), D("Largura_tampa", h(td(Bd, "DL", Bd.dns[0])), null, null, "DL: Ø da tampa superior (ficha)"),
D("Altura_tampa", h(td(Bd, "DL", Bd.dns[0]) / 4), null, null, "Altura da tampa acima do corpo (proporção de desenho)"), D("Parede", h(ld.tubo.e[String(Bd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), D("Prof_bolsa_tubo", h(ld.tubo.B[String(Bd.dns[0])]), null, null, "Profundidade da bolsa desenhada (a do tubo SN, ficha p.7)"), qd()].concat(rd()),
solidos: [], material: "PVC",
conectores: [sd("entrada", "Bolsa de entrada", "entrada", "-Comprimento_total/2", "esq", false, "posição = face da bolsa (cota A da ficha)"), sd("saida", "Bolsa de saída", "saida", "Comprimento_total/2", "dir", false, "posição = face da bolsa (cota A da ficha)")] });
va["hid-sn-valvula-retencao"] = function () {
var Kd = "Parede", Ld = "(D_tubo/2)", Md = "(D_tubo/2 + Parede*2.5)", Nd = "(D_tubo/2 - Parede)", Od = "(DE_corpo/2 - 0.0004)", Pd = ud(Od + " - Parede*1.5"), Qd = "(Comprimento_total - 2*Prof_bolsa_tubo)", Rd = ud(Qd + "*0.28");
var Sd = "(Comprimento_total/2 - Prof_bolsa_tubo)", Td = ud(Sd + " - " + Rd);
var Ud = xd("-Comprimento_total/2", +1, Ld, Md, "Prof_bolsa_tubo", Kd), Vd = xd("Comprimento_total/2", -1, Ld, Md, "Prof_bolsa_tubo", Kd);
var Wd = [Ud.dentro[0]].concat(Ud.fora.slice().reverse()).concat([[Od, "-" + Td], [Od, Td]]).concat(Vd.fora).concat(Vd.dentro)
.concat([[Ld, Sd], [Nd, Sd], [Pd, Td], [Pd, "-" + Td], [Nd, "-" + Sd], [Ld, "-" + Sd]]).concat([Ud.dentro[5], Ud.dentro[4], Ud.dentro[3], Ud.dentro[2], Ud.dentro[1]]);
var Xd = "(DE_corpo/2*0.8)", Yd = ud(Xd + "*0.8"), Zd = ud(Yd + " - Parede*1.5"), _d = ud(Xd + "*0.88"), $d = ud(_d + " + 0.0003"), ae = ud(Od + "*0.5"), be = ud(Od + " + Altura_tampa"), ce = ud(Od + " + Altura_tampa*0.55"), de = ud(Kd + "*3"), ee = ud(be + " - " + Kd + "*0.5"), fe = ud(ee + " - " + de), ge = ud(Kd + "*0.6");
var he = [[Zd, ae], [Yd, ae], [Yd, ce], [Xd, ce], [Xd, ud(be + " - " + ge)], [ud(Xd + " - " + ge), be], [ud($d + " + " + ge), be], [$d, ud(be + " - " + ge)], [$d, fe], [Zd, fe]];
var ie = [[ud(_d + " - " + Kd), ud(fe + " + 0.0001")], [_d, ud(fe + " + 0.0001 + " + Kd)], [_d, ud(ee + " - " + ge)], [ud(_d + " - " + ge), ee], [ud(_d + "*0.5"), ee], [ud(_d + "*0.5"), ud(ee + " + " + Kd + "*0.3")]];
var je = [na("corpo", "Corpo com duas bolsas e parte central alargada", "0", "0", "0", Wd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("pescoco", "Pescoço e aro da tampa", "0", "0", "0", he, { eixo: "y", mat: "PVC", fechar: "perfil" }),
na("tampa", "Tampa de inspeção encaixada", "0", "0", "0", ie, { eixo: "y", mat: "Cinza claro" }),
na("anel-esq", "Anel de vedação da bolsa de entrada", "0", "0", "0", Ud.anel, { eixo: "x", mat: "Preto", fechar: "perfil" }),
na("anel-dir", "Anel de vedação da bolsa de saída", "0", "0", "0", Vd.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
var ke = "(DE_corpo/2)", le = ud("raiz(" + Od + "*" + Od + " - (" + Qd + "*0.1)*(" + Qd + "*0.1)) - 0.0003"), me = ud(Qd + " - 2*" + Rd), ne = ud("-" + me + "*0.4"), oe = ud(me + "*0.4");
yd("seta-a", ne, oe, ud(Qd + "*0.1"), ke, le, +1).concat(yd("seta-b", ne, oe, ud(Qd + "*0.1"), ke, le, -1)).forEach(function (re) { je.push(re); });
var pe, qe = ud("(" + Xd + " + " + $d + ")/2");
for (pe = 0; pe < 4; pe++) je.push(ma("parafuso" + (pe + 1), "Parafuso da tampa " + (pe + 1), "y", ud(qe + "*cos(" + (45 + 90 * pe) + ")"), ud(be + " + 0.00005"), ud(qe + "*sen(" + (45 + 90 * pe) + ")"), ud(Kd + "*1.7"), ud(Kd + "*1.6"), "Metal cromado"));
return je;
};
var Dd = ld.prolongamentoValvula, Ed = Dd.dns.map(function (Kd) {
var Ld = td(Dd, "A", Kd), Md = td(Dd, "B", Kd), Nd = td(Dd, "DE", Kd), Od = ld.tubo.e[String(Kd)];
return pd("hid-sn-prolongamento-valvula", Kd, Dd.pag, { Comprimento_total: h(Ld), Comprimento_ressalto: h(Md), DE_corpo: h(Nd), Parede: h(Od) }, "A=" + Ld + "; B=" + Md + "; DE=" + Nd + "; parede=" + Od + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa da ponta que encosta na válvula, DE = Ø externo da ponta lisa (e Ø interno da bolsa)", "Parede: a do tubo SN da ficha (p.7); colar da bolsa, alojamento e anel: proporção de desenho"]);
});
U.push({ id: "hid-sn-prolongamento-valvula", nome: "Prolongamento para válvula de retenção", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Ed,
descricao: "Prolongamento (extensão) que acompanha a válvula de retenção de esgoto: tubo com ponta lisa chanfrada de um lado e bolsa com alojamento do anel do outro. Origem = centro da peça, no eixo do tubo; a bolsa fica na face +X (a que encosta na válvula).",
avisos: [od],
geo: [D("Comprimento_total", h(td(Dd, "A", Dd.dns[0])), null, null, "A: comprimento total (ficha)"), D("Comprimento_ressalto", h(td(Dd, "B", Dd.dns[0])), null, null, "B: profundidade da bolsa (ficha)"),
D("DE_corpo", h(td(Dd, "DE", Dd.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), D("Parede", h(ld.tubo.e[String(Dd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), qd()].concat(rd()),
solidos: [], material: "PVC",
conectores: [sd("a", "Ponta A", "entrada", "-Comprimento_total/2", "esq", true, "posição = extremidade (cota A da ficha)"), sd("b", "Ponta B (bolsa, lado da válvula)", "saida", "Comprimento_total/2", "dir", true, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-prolongamento-valvula"] = function () {
var Kd = "Parede", Ld = "(DE_corpo/2)", Md = "(DE_corpo/2 - Parede)", Nd = "(DE_corpo/2 + Parede*3)", Od = "(Parede*0.6)", Pd = "(Parede*2.2)", Qd = "(Parede*1.5)";
var Rd = xd("Comprimento_total/2", -1, Ld, Nd, "Comprimento_ressalto", Kd);
var Sd = [[Md, "-Comprimento_total/2"], [ud(Ld + " - " + Od), "-Comprimento_total/2"], [Ld, ud("-Comprimento_total/2 + " + Pd)], [Ld, ud("Comprimento_total/2 - Comprimento_ressalto - " + Qd)]].concat(Rd.fora).concat(Rd.dentro).concat([[Md, ud("Comprimento_total/2 - Comprimento_ressalto")]]);
return [na("corpo", "Prolongamento (ponta e bolsa)", "0", "0", "0", Sd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("anel", "Anel de vedação da bolsa", "0", "0", "0", Rd.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
};
var Fd = ld.adaptadores.maquinaLavarLouca, Gd = ld.adaptadores.pag, Hd = [40, 50].map(function (Kd) {
var Ld = ld.tubo.e[String(Kd)];
return pd("hid-sn-adaptador-lavar-louca", Kd, Gd, { Comprimento_total: h(Fd.A), Comprimento_mangueira: h(Fd.L), D1: h(Fd.D1), D2: h(Fd.D2), D3: h(Fd.D3), D4: h(Fd.D4), DN_mangueira: Fd.D2, Parede: h(Ld) },
"k=" + Fd.k + "; D1=" + Fd.D1 + "; D2=" + Fd.D2 + "; D3=" + Fd.D3 + "; D4=" + Fd.D4 + "; L=" + Fd.L + "; A=" + Fd.A + "; parede=" + Ld + " (tubo SN DN " + Kd + ", p.7)",
["Sentido das letras (leitura nossa do desenho): D1 e D2 = Ø da ponta da mangueira (22 raiz do friso e 25 crista), D3 e D4 = Ø externo dos degraus que entram no tubo de 40 e no de 50, L = comprimento da ponta da mangueira, A = comprimento total",
"Parede: a do tubo SN do DN da peça (p.7), a ficha não cota; três frisos de mangueira, transições cônicas e chanfros: proporção de desenho", "DN do ponto da mangueira = D2 (25): a ficha dá Ø, não DN"]);
});
U.push({ id: "hid-sn-adaptador-lavar-louca", nome: "Adaptador para máquina de lavar louça (25/22 × 40/50)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Hd,
descricao: "Adaptador da saída da máquina de lavar louça para o tubo de esgoto de 40 ou de 50: ponta da mangueira com frisos e degraus cônicos D3/D4. Origem = centro da peça, no eixo; a ponta da mangueira fica no −X.",
avisos: [od],
geo: [D("Comprimento_total", h(Fd.A), null, null, "A: comprimento total (ficha)"), D("Comprimento_mangueira", h(Fd.L), null, null, "L: comprimento da ponta da mangueira (ficha)"), D("D1", h(Fd.D1), null, null, "D1 (ficha)"),
D("D2", h(Fd.D2), null, null, "D2 (ficha)"), D("D3", h(Fd.D3), null, null, "D3 (ficha)"), D("D4", h(Fd.D4), null, null, "D4 (ficha)"), D("Parede", h(ld.tubo.e["40"]), null, null, "Espessura da parede (a do tubo SN do DN, ficha p.7)"), F("DN_mangueira", null, "DN do ponto da mangueira (= D2 da ficha)"), qd()].concat(rd()),
solidos: [], material: "PVC",
conectores: [{ id: "mangueira", nome: "Ponta da mangueira (máquina)", sistema: "esgoto", dn: "DN_mangueira", x: "-Comprimento_total/2", y: "0", z: "0", papel: "entrada", dir: m("esq"), bidirecional: false, origemPos: "extremidade", aConferir: "posição = extremidade (cota A da ficha)" },
sd("tubo", "Tubo de esgoto (40 ou 50)", "saida", "Comprimento_total/2", "dir", false, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-adaptador-lavar-louca"] = function () {
var Kd = "(-Comprimento_total/2)", Ld = ud("-Comprimento_total/2 + Comprimento_mangueira"), Md = "(Comprimento_mangueira/3)", Nd = "(D1/2)", Od = "(D2/2)", Pd = "(D3/2)", Qd = "(D4/2)", Rd = "Parede", Sd = "(Parede*0.6)";
var Td = ud(Nd + " - " + Rd), Ud = ud(Pd + " - " + Rd), Vd = ud(Qd + " - " + Rd), Wd = ud("(" + Pd + " - " + Nd + ")*0.6"), Xd = ud("(" + Qd + " - " + Pd + ")*0.8"), Yd = ud(Ld + " + (Comprimento_total - Comprimento_mangueira)*0.5");
var Zd = [[Td, Kd], [ud(Nd + " - " + Sd), Kd], [Nd, ud(Kd + " + " + Sd)]], _d;
for (_d = 0; _d < 3; _d++) {
var $d = ud(Kd + " + " + _d + "*" + Md);
Zd.push([Nd, ud($d + " + " + Md + "*0.08")], [Od, ud($d + " + " + Md + "*0.7")], [Od, ud($d + " + " + Md + "*0.78")], [Nd, ud($d + " + " + Md + "*0.84")]);
}
Zd.push([Nd, Ld], [Pd, ud(Ld + " + " + Wd)], [Pd, Yd], [Qd, ud(Yd + " + " + Xd)], [Qd, ud("Comprimento_total/2 - " + Sd)], [ud(Qd + " - " + Sd), "Comprimento_total/2"], [Vd, "Comprimento_total/2"],
[Vd, ud(Yd + " + " + Xd)], [Ud, Yd], [Ud, ud(Ld + " + " + Wd)], [Td, Ld]);
return [na("corpo", "Adaptador (ponta da mangueira com frisos e degraus)", "0", "0", "0", Zd, { eixo: "x", mat: "PVC", fechar: "perfil" })];
};
var Id = ld.adaptadores.saidaVaso100, Jd = [pd("hid-sn-adaptador-saida-vaso", 100, Gd, { Comprimento_total: h(Id.A), Comprimento_encaixe: h(Id.B), D_encaixe: h(Id.C), DE_tubo: h(Id.DE), Parede: h(ld.tubo.e["100"]) },
"A=" + Id.A + "; B=" + Id.B + "; C=" + Id.C + "; DE=" + Id.DE + "; parede=" + ld.tubo.e["100"] + " (tubo SN DN 100, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento do encaixe no vaso, C = Ø do encaixe no vaso, DE = Ø externo do lado do tubo", "Parede: a do tubo SN DN 100 (p.7), a ficha não cota; aba de assentamento (Ø 1,24 DE, 2,4 parede de largura), alojamento e anel de vedação (a meia profundidade do encaixe, 14 % de B de largura): proporção de desenho"])];
U.push({ id: "hid-sn-adaptador-saida-vaso", nome: "Adaptador para saída de vaso sanitário DN 100", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Jd,
descricao: "Adaptador entre a saída do vaso sanitário e o tubo de esgoto DN 100: ponta lisa chanfrada do lado do tubo, aba de assentamento e encaixe com anel de vedação no alojamento. Origem = centro da peça, no eixo; o encaixe no vaso fica na face +X.",
avisos: [od],
geo: [D("Comprimento_total", h(Id.A), null, null, "A: comprimento total (ficha)"), D("Comprimento_encaixe", h(Id.B), null, null, "B: comprimento do encaixe no vaso (ficha)"), D("D_encaixe", h(Id.C), null, null, "C: Ø do encaixe no vaso (ficha)"),
D("DE_tubo", h(Id.DE), null, null, "DE: Ø externo do lado do tubo (ficha)"), D("Parede", h(ld.tubo.e["100"]), null, null, "Espessura da parede (a do tubo SN DN 100, ficha p.7)"), qd()].concat(rd()),
solidos: [], material: "PVC",
conectores: [sd("vaso", "Saída do vaso (encaixe)", "entrada", "Comprimento_total/2", "dir", false, "posição = face do encaixe (cota A da ficha)"), sd("tubo", "Tubo de esgoto", "saida", "-Comprimento_total/2", "esq", false, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-adaptador-saida-vaso"] = function () {
var Kd = "Parede", Ld = "(DE_tubo/2)", Md = "(D_encaixe/2)", Nd = ud(Md + " - " + Kd + "*2"), Od = ud(Kd + "*0.6"), Pd = ud(Kd + "*2.2"), Qd = ud(Kd + "*1.2"), Rd = "(Comprimento_total/2 - Comprimento_encaixe)";
var Sd = ud(Rd + " + Comprimento_encaixe*0.43"), Td = ud(Sd + " + Comprimento_encaixe*0.14"), Ud = ud(Md + " - " + Kd + "*1.4"), Vd = ud(Ld + " + DE_tubo*0.12"), Wd = ud(Kd + "*2.4"), Xd = ud(Kd + "*0.5");
var Yd = [[Nd, "-Comprimento_total/2"], [ud(Ld + " - " + Od), "-Comprimento_total/2"], [Ld, ud("-Comprimento_total/2 + " + Pd)], [Ld, Rd], [Md, Rd], [Md, Sd], [Ud, Sd], [Ud, Td], [Md, Td], [Md, ud("Comprimento_total/2 - " + Qd)], [ud(Md + " - " + Qd), "Comprimento_total/2"], [Nd, "Comprimento_total/2"]];
var Zd = [[ud(Ld + " + 0.0001"), ud(Rd + " - " + Wd)], [ud(Vd + " - " + Xd), ud(Rd + " - " + Wd)], [Vd, ud(Rd + " - " + Wd + " + " + Xd)], [Vd, ud(Rd + " - " + Xd)], [ud(Vd + " - " + Xd), Rd], [ud(Ld + " + 0.0001"), Rd]];
var _d = [[ud(Ud + " + 0.0001"), ud(Sd + " + 0.0001")], [ud(Md + " + 0.0006 - " + Xd + "*0.6"), ud(Sd + " + 0.0001")], [ud(Md + " + 0.0006"), ud(Sd + " + 0.0001 + " + Xd + "*0.6")], [ud(Md + " + 0.0006"), ud(Td + " - 0.0001 - " + Xd + "*0.6")], [ud(Md + " + 0.0006 - " + Xd + "*0.6"), ud(Td + " - 0.0001")], [ud(Ud + " + 0.0001"), ud(Td + " - 0.0001")]];
return [na("corpo", "Adaptador (ponta lisa, encaixe com alojamento)", "0", "0", "0", Yd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("aba", "Aba de assentamento", "0", "0", "0", Zd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("anel", "Anel de vedação do encaixe", "0", "0", "0", _d, { eixo: "x", mat: "Preto", fechar: "perfil" })];
};
})();
var cc = b("HidCatalogoTG", "hidcatalogotg.js");
if (cc && cc.DADOS) (function () {
var ld = cc.DADOS;
var md = "Forma 3D desenhada pela RA a partir das cotas da página do produto e da foto; o que a página não cota é proporção de desenho (ver Conferir).";
function nd(Ed) { return "(" + Ed + ")"; }
function od(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
var Ld = ld.base + Fd.pagina;
Hd.Fabricante = "Tigre"; Hd.Codigo = Gd; Hd.Origem_cotas = "catalogo"; Hd.Fonte_cotas = ld.fonte + " " + Fd.pagina; Hd.Link_ficha = Ld;
Hd.Edicao_ficha = "Página do produto lida em " + ld.lidoEm; Hd.Cotas_ficha = Id + " (mm)"; Hd.Descricao_ficha = Kd;
return jb("t-tg-" + Gd, Kd + " (" + Gd + ")", Hd, ld.fonte + " " + Fd.pagina, Jd);
}
function pd(Ed) {
return [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(Ed);
}
function qd(Ed, Fd, Gd, Hd, Id, Jd, Kd) { return { id: Ed, nome: Fd, sistema: Gd, dn: Hd, x: Id, y: "0", z: "0", papel: Kd, dir: m(Jd), bidirecional: true, origemPos: "extremidade", conferir: "posição = extremidade da peça" }; }
function rd(Ed, Fd) { return F(Ed, null, Fd); }
function sd(Ed, Fd, Gd, Hd, Id, Jd, Kd, Ld) {
U.push({ id: Ed, nome: Fd, categoria: "conexao_tubo", sistemas: Gd, tipos: [], generico: false, tiposFicha: Hd, descricao: Id, avisos: [md], geo: Jd, solidos: [], material: Ld, conectores: Kd });
}
var td = function (Ed) { return Object.keys(Ed.itens); };
var ud = ld.buchaLongaSR;
sd("hid-tg-bucha-longa", "Bucha de redução longa série reforçada", ["esgoto"], td(ud).map(function (Ed) {
var Fd = ud.itens[Ed];
return od("hid-tg-bucha-longa", ud, Ed, { Comprimento_total: h(Fd.A), Prof_bolsa: h(Fd.B), DE_ponta: h(Fd.De), D_bolsa: h(Fd.D), DN_esgoto: Fd.dn, DN_menor: Fd.dn2 }, "A=" + Fd.A + "; B=" + Fd.B + "; De=" + Fd.De + "; D=" + Fd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa menor, De = externo da ponta, D = interno da bolsa", "Parede, cone e colar da bolsa: proporção de desenho"], "Bucha de redução longa SR " + Fd.dn + " x " + Fd.dn2);
}), "Bucha de redução longa de esgoto série reforçada: entra na bolsa do tubo maior e recebe o tubo menor. Origem = centro da peça; a ponta fica no −X.",
pd([D("Comprimento_total", 0.0878, null, null, "A: comprimento total"), D("Prof_bolsa", 0.037, null, null, "B: profundidade da bolsa"), D("DE_ponta", 0.0507, null, null, "De: externo da ponta"), D("D_bolsa", 0.04, null, null, "D: interno da bolsa"),
rd("DN_esgoto", "DN maior"), rd("DN_menor", "DN menor")]),
[qd("maior", "Ponta (tubo maior)", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), qd("menor", "Bolsa (tubo menor)", "esgoto", "DN_menor", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
va["hid-tg-bucha-longa"] = function () {
var Ed = "(-Comprimento_total/2)", Fd = "(Comprimento_total/2)", Gd = "(DE_ponta*0.055)", Hd = "(DE_ponta/2)", Id = "(D_bolsa/2)", Jd = nd(Id + " + " + Gd), Kd = nd(Fd + " - Prof_bolsa"), Ld = nd(Kd + " - (" + Hd + " - " + Jd + ")");
var Md = nd(Fd + " - Comprimento_total*0.11"), Nd = nd(Fd + " - Comprimento_total*0.025"), Od = nd(Jd + " + " + Gd + "*0.8"), Pd = nd(Id + " - " + Gd + "*0.8");
var Qd = [[nd(Hd + " - " + Gd), Ed], [nd(Hd + " - " + Gd + "*0.4"), Ed], [Hd, nd(Ed + " + " + Gd)], [Hd, Ld], [Jd, Kd], [Jd, Md], [Od, nd(Md + " + " + Gd + "*0.5")], [Od, nd(Nd + " - " + Gd + "*0.5")], [Jd, Nd], [Jd, Fd],
[Id, Fd], [Id, Kd], [Pd, nd(Kd + " - 0.0003")], [Pd, nd(Ld + " - " + Gd)], [nd(Hd + " - " + Gd), nd(Ld + " - (" + Hd + " - " + Gd + " - " + Pd + ") - " + Gd)]];
return [na("corpo", "Bucha (ponta, cone e bolsa)", "0", "0", "0", Qd, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" })];
};
var vd = ld.luvaCorrerSR;
sd("hid-tg-luva-correr", "Luva de correr série reforçada", ["esgoto"], td(vd).map(function (Ed) {
var Fd = vd.itens[Ed];
return od("hid-tg-luva-correr", vd, Ed, { Comprimento_total: h(Fd.A), Diametro_interno: h(Fd.D), DN_esgoto: Fd.dn }, "A=" + Fd.A + "; D=" + Fd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento, D = diâmetro interno", "Parede e posição dos anéis: proporção do desenho (o desenho não está em escala)"], "Luva de correr SR DN " + Fd.dn);
}), "Luva de correr de esgoto série reforçada: desliza sobre o tubo para emendar ou consertar; um anel de vedação em cada boca. Origem = centro.",
pd([D("Comprimento_total", 0.0825, null, null, "A: comprimento"), D("Diametro_interno", 0.0507, null, null, "D: diâmetro interno"), rd("DN_esgoto", "DN do esgoto")]),
[qd("a", "Boca A", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), qd("b", "Boca B", "esgoto", "DN_esgoto", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
va["hid-tg-luva-correr"] = function () {
var Ed = "Comprimento_total", Fd = "(-Comprimento_total/2)", Gd = "(Comprimento_total/2)", Hd = "(Diametro_interno/2)", Id = "(Diametro_interno*0.035)", Jd = nd(Hd + " + " + Id), Kd = nd(Hd + " + " + Id + "*2.6"), Ld = nd(Hd + " + " + Id + "*1.6");
function Md(Qd) { return nd(Fd + " + " + Ed + "*" + Qd); } function Nd(Qd) { return nd(Gd + " - " + Ed + "*" + Qd); }
var Od = [[Hd, Fd], [Jd, Fd], [Jd, Md("0.075")], [Kd, Md("0.09")], [Kd, Md("0.23")], [Jd, Md("0.245")], [Jd, Nd("0.245")], [Kd, Nd("0.23")], [Kd, Nd("0.09")], [Jd, Nd("0.075")], [Jd, Gd], [Hd, Gd],
[Hd, Nd("0.115")], [Ld, Nd("0.115")], [Ld, Nd("0.2")], [Hd, Nd("0.2")], [Hd, Md("0.2")], [Ld, Md("0.2")], [Ld, Md("0.115")], [Hd, Md("0.115")]];
function Pd(Qd, Rd, Sd) { return na(Qd, "Anel de vedação", "0", "0", "0", [[nd(Hd + " + 0.0001"), Rd], [nd(Ld + " - 0.0001"), Rd], [nd(Ld + " - 0.0001"), Sd], [nd(Hd + " + 0.0001"), Sd]], { eixo: "x", mat: "Preto", fechar: "perfil" }); }
return [na("corpo", "Luva de correr", "0", "0", "0", Od, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" }), Pd("anel-a", Md("0.12"), Md("0.195")), Pd("anel-b", Nd("0.195"), Nd("0.12"))];
};
function wd(Ed, Fd, Gd, Hd) { var Id = [], Jd, Kd = "(" + Fd + " - " + Ed + ")/" + Hd; for (Jd = 0; Jd < Hd; Jd++) Id.push([nd(Gd + "*0.965"), nd(Ed + " + " + Kd + "*" + Jd)], [Gd, nd(Ed + " + " + Kd + "*" + (Jd + 0.5))]); Id.push([nd(Gd + "*0.965"), Fd]); return Id; }
function xd(Ed, Fd, Gd, Hd, Id, Jd) { return na(Ed, Fd, "0", "0", "0", [["0.001", Gd], [Id, Gd], [Id, nd(Gd + " + " + Hd)], ["0.001", nd(Gd + " + " + Hd)]], { eixo: "x", mat: Jd, fechar: "perfil" }); }
function yd(Ed, Fd, Gd, Hd) { return na(Ed, "Porca", "0", "0", "0", [["0.001", Fd], [Hd, Fd], [Hd, nd(Fd + " + " + Gd)], ["0.001", nd(Fd + " + " + Gd)]], { eixo: "x", mat: "PVC marrom", fechar: "perfil", segmentos: 8 }); }
var zd = { "1/2": 21, "3/4": 26.5, "1": 33, "1 1/4": 42, "1 1/2": 48, "2": 60, "2 1/2": 75, "3": 88, "4": 113 };
var Ad = ld.adaptadorRegistro, Bd = "Tigre, Catálogo de água fria 2024 (inglês)", Cd = "https://tigresite.s3.amazonaws.com/2024/06/TG-457-23-CATALOGO-AGUA-FRIA-2024_ingles_BAIXA-1.pdf", Dd = [];
td(Ad).forEach(function (Ed) {
var Fd = Ad.itens[Ed], Gd = "Adaptador para caixa d’água com registro " + Fd.dn + " x " + Fd.rosca + "\"", Hd = "A=" + Fd.A + "; A1=" + Fd.A1 + "; B=" + Fd.B + "; C=" + Fd.dn + "; D=" + Fd.D + "; rosca " + Fd.rosca + "\"";
var Id = Math.round(Fd.A * 1.3) / 10;
var Jd = od("hid-tg-adaptador-registro", Ad, Ed, { Comprimento_total: h(Fd.A), Comprimento_flange_bolsa: h(Fd.B), D_flange: h(Fd.D), D_rosca: h(zd[Fd.rosca]), Altura_alavanca: h(Fd.A1), DN_agua: Fd.dn }, Hd,
["Tipo antigo, mantido para o projeto salvo: a leitura nossa anterior das letras (B = da flange à bolsa, A1 = altura da alavanca) estava errada; use o tipo com o desenho cotado", "D_rosca é um diâmetro de desenho aproximado", "Prof_rosca e Alavanca_passa não existem neste desenho antigo"].concat(Fd.fora ? ["A página marca este código como descontinuado"] : []), Gd);
var Kd = { Fabricante: "Tigre", Codigo: Ed, Origem_cotas: "catalogo", Fonte_cotas: Bd + ", p.90", Link_ficha: Cd, Edicao_ficha: "Catálogo de 2024", Pagina_ficha: "90", Cotas_ficha: Hd + " (mm)", Descricao_ficha: Gd,
Desenho_reg: 1, Comprimento_total: h(Fd.A), Prof_rosca: h(Fd.A1), Comprimento_flange_bolsa: h(Fd.A - Fd.A1 - Id), D_flange: h(Fd.D), D_rosca: h(zd[Fd.rosca]), Altura_alavanca: h(Fd.B - Fd.D / 2), Alavanca_passa: h(Id), DN_agua: Fd.dn };
var Ld = jb("t-tg-" + Ed + "-ficha", Gd + " (" + Ed + ") — medidas da ficha", Kd, Bd + ", p.90", [
"Desenho cotado (p.90), leitura nossa das letras: A = da ponta da alavanca à ponta da rosca, A1 = da face da flange à ponta da rosca, B = altura total, C = bitola, D = Ø da flange",
"Quanto a alavanca passa da bolsa (Alavanca_passa), porca, junta, nervuras e corpo do registro: proporção do desenho, não são cotados",
"Comprimento_flange_bolsa e Altura_alavanca são derivados das cotas (A − A1 − Alavanca_passa; B − D/2)",
"Rosca " + Fd.rosca + "\" desenhada com diâmetro aproximado (D_rosca)"].concat(Fd.fora ? ["A página do produto marca este código como descontinuado"] : []));
Jd.legado = true; Dd.push(Ld, Jd);
});
sd("hid-tg-adaptador-registro", "Adaptador para caixa d’água com registro", ["agua_fria"], Dd, "Adaptador de saída de caixa d'água com registro de esfera embutido: a ponta roscada atravessa a parede da caixa e as flanges com junta vedam. Origem = centro; a rosca fica no −X.",
pd([D("Comprimento_total", 0.124, null, null, "A: comprimento total"), D("Comprimento_flange_bolsa", 0.075, null, null, "Da flange à boca da bolsa"), D("D_flange", 0.0703, null, null, "D: diâmetro da flange"),
D("D_rosca", 0.0265, null, null, "Diâmetro de desenho da rosca"), D("Altura_alavanca", 0.043, null, null, "Topo da alavanca acima do eixo"), rd("DN_agua", "Bitola da bolsa"),
Ea("Desenho_reg", "inteiro", 0, "Forma 3D", "0 = a forma antiga; 1 = a do desenho cotado"), D("Prof_rosca", 0.043, null, null, "A1: da face da flange à ponta da rosca"), D("Alavanca_passa", 0, null, null, "Quanto a alavanca passa da boca da bolsa")]),
[qd("caixa", "Lado da caixa (rosca)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), qd("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2 - Alavanca_passa", "dir", "saida")], "PVC marrom");
va["hid-tg-adaptador-registro"] = function () {
var Ed = "(-Comprimento_total/2)", Fd = "(Comprimento_total/2)", Gd = "(DN_agua/1000)", Hd = nd(Gd + "/2"), Id = nd(Gd + "*0.62"), Jd = "(D_flange/2)", Kd = "(D_flange*0.085)", Ld = "(D_flange*0.06)";
var Md = nd(Fd + " - Comprimento_flange_bolsa"), Nd = nd(Md + " - " + Kd), Od = nd(Nd + " - " + Ld), Pd = nd(Od + " - " + Kd), Qd = "(D_rosca/2)", Rd = nd(Qd + "*0.72"), Sd = nd("max(" + Id + "*1.08; D_rosca*0.6)"), Td = "Comprimento_flange_bolsa";
var Ud = [[Rd, Ed]].concat(wd(Ed, Pd, Qd, 9)).concat([[Qd, Md], [Rd, Md]]);
var Vd = nd(Md + " + " + Td + "*0.3"), Wd = nd(Sd + "*1.22");
var Xd = [[Rd, Md], [Sd, Md], [Sd, nd(Vd + " - " + Td + "*0.2")], [Wd, nd(Vd + " - " + Td + "*0.08")], [Wd, nd(Vd + " + " + Td + "*0.08")], [Sd, nd(Vd + " + " + Td + "*0.2")], [Sd, nd(Fd + " - " + Td + "*0.42")], [Id, nd(Fd + " - " + Td + "*0.34")], [Id, Fd], [Hd, Fd], [Hd, nd(Fd + " - " + Td + "*0.3")], [Rd, nd(Fd + " - " + Td + "*0.34")]];
var Yd = "(Altura_alavanca)", Zd = "(Altura_alavanca*0.2)", _d = "Comprimento_total", $d = "(D_flange*0.17)", ae = "(D_flange*0.1)";
var be = nd(Vd + " - " + _d + "*0.08"), ce = nd(Vd + " + " + _d + "*0.6");
var de = [na("rosca", "Ponta roscada", "0", "0", "0", Ud, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
xd("flange-caixa", "Flange (lado da caixa)", Pd, Kd, Jd, "PVC marrom"), xd("junta", "Junta de vedação", Od, Ld, nd(Jd + "*0.94"), "Preto"), xd("flange", "Flange", Nd, Kd, Jd, "PVC marrom"),
na("corpo", "Corpo do registro e bolsa", "0", "0", "0", Xd, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
ma("haste", "Haste do registro", "y", Vd, "0", "0", nd(Sd + "*0.55"), nd(Yd + " - " + Zd), "PVC marrom"),
ma("cubo", "Cubo da alavanca", "y", Vd, nd(Yd + " - " + Zd + "*2"), "0", nd(Sd + "*0.72"), nd(Zd + "*2"), "laranja"),
{ id: "alavanca", nome: "Alavanca", forma: "extrusao", plano: "planta", x: "0", y: nd(Yd + " - " + Zd), z: "0", altura: Zd, material: "laranja",
contorno: [[be, $d], [nd(Vd + " + " + _d + "*0.12"), $d], [nd(ce + " - " + ae), ae], [ce, nd(ae + "*0.5")], [ce, "-" + nd(ae + "*0.5")], [nd(ce + " - " + ae), "-" + ae], [nd(Vd + " + " + _d + "*0.12"), "-" + $d], [be, "-" + $d]] }];
de.forEach(function (Be) { Be.visivel = "Desenho_reg < 1"; });
var ee = nd(Ed + " + Prof_rosca"), fe = "Prof_rosca", ge = nd(Fd + " - Alavanca_passa"), he = nd(Ed + " + " + _d + "*0.55"), ie = "(Prof_rosca*0.28)", je = "(D_flange*0.24)", ke = "(D_flange*0.29)", le = nd(Gd + "*0.68"), me = "(Comprimento_flange_bolsa)";
var ne = [[Rd, Ed]].concat(wd(Ed, ee, Qd, 9)).concat([[Rd, ee]]);
var oe = [[Rd, ee], [je, ee], [je, nd(he + " - " + me + "*0.22")], [ke, nd(he + " - " + me + "*0.1")], [ke, nd(he + " + " + me + "*0.12")], [Id, nd(he + " + " + me + "*0.26")], [Id, nd(ge + " - " + me + "*0.14")], [le, nd(ge + " - " + me + "*0.14")], [le, ge], [Hd, ge], [Hd, nd(ge + " - " + me + "*0.24")], [Rd, nd(ge + " - " + me + "*0.28")]];
var pe = nd(Yd + " - " + Zd), qe = nd(Ed + " + " + _d + "*0.45"), re = Fd, se = nd(he + " + " + _d + "*0.06"), te = "(D_flange*0.14)", ue = "(D_flange*0.075)", ve = "(D_flange*0.05)", we = nd(ee + " + " + ie), xe = nd(Jd + " - " + ke + "*0.9"), ye = nd("(" + Jd + " + " + ke + "*0.9)/2");
function ze(Be, Ce, De, Ee, Fe) { return { id: Be, nome: "Nervura da flange", forma: "caixa", x: nd(we + " + " + ve + "/2"), y: Ce, z: De, dx: ve, dy: Ee, dz: Fe, material: "PVC marrom" }; }
var Ae = [na("rosca-c", "Ponta roscada", "0", "0", "0", ne, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
xd("porca-c", "Porca-flange (lado de fora da parede)", nd(ee + " - " + fe + "*0.57"), nd(fe + "*0.33"), nd(Jd + "*0.92"), "PVC marrom"),
xd("junta-c", "Junta de vedação", nd(ee + " - " + fe + "*0.06"), nd(fe + "*0.06"), nd(Jd + "*0.9"), "Borracha preta"),
xd("flange-c", "Flange", ee, ie, Jd, "PVC marrom"),
na("corpo-c", "Corpo do registro e bolsa", "0", "0", "0", oe, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
ze("nervura-baixo", "-" + Jd, "0", xe, ve), ze("nervura-frente", "-" + ve + "/2", ye, ve, xe), ze("nervura-fundo", "-" + ve + "/2", "-" + ye, ve, xe),
ma("haste-c", "Haste do registro", "y", he, "0", "0", nd(ke + "*0.45"), pe, "PVC marrom"),
{ id: "alavanca-c", nome: "Alavanca", forma: "gerada", gerador: "alavanca_registro", x: "0", y: "0", z: "0", material: "PVC", cor: "#ce4003",
p: { xa: qe, xm: se, xb: re, y: pe, e: Zd, wa: te, wb: ue, xv: he, rh: nd(ke + "*0.62") }, env: { x: qe, y: nd(pe + " - " + Zd), z: "-" + te, dx: nd(re + " - " + qe), dy: nd(Zd + "*2"), dz: nd(te + "*2") } }];
Ae.forEach(function (Be) { Be.visivel = "Desenho_reg > 0"; });
return de.concat(Ae);
};
[["hid-tg-flanges-curto", "Adaptador com flanges livres para caixa d’água", ld.flangesCurto, 0.44, 0.7, "curto"], ["hid-tg-flanges-longo", "Adaptador longo com flanges livres para caixa d’água", ld.flangesLongo, 0.57, 0.75, "longo"]].forEach(function (Ed) {
var Fd = Ed[0], Gd = Ed[2];
sd(Fd, Ed[1], ["agua_fria"], td(Gd).map(function (Hd) {
var Id = Gd.itens[Hd];
return od(Fd, Gd, Hd, { Comprimento_total: h(Id.A), D_flange: h(Id.Dn), D_rosca: h(zd[Id.rosca]), Flange_1: h(Math.round(Id.A * Ed[3])), Flange_2: h(Math.round(Id.A * Ed[4])), DN_agua: Id.dn },
"A=" + Id.A + "; D=" + Id.rosca + "\"; Dn=" + Id.Dn, ["Comprimento, rosca e Ø da flange conferidos no desenho cotado (Tigre, Catálogo de água fria 2024 em inglês, p.91); leitura nossa das letras",
"Flanges soltas: a posição no tubo é a da foto (Flange_1 e Flange_2, editáveis); rosca (D_rosca), bolsa e porcas: proporção de desenho"], "Adaptador com flanges livres " + Ed[5] + " " + Id.dn + " x " + Id.rosca + "\"");
}), "Adaptador de caixa d'água de tubo roscado com duas flanges soltas, para parede grossa; bolsa soldável numa ponta. Origem = centro; a bolsa fica no +X.",
pd([D("Comprimento_total", h(Ed[5] === "curto" ? 250 : 290), null, null, "A: comprimento"), D("D_flange", 0.175, null, null, "Dn: diâmetro da flange"), D("D_rosca", 0.075, null, null, "Diâmetro de desenho da rosca"),
D("Flange_1", 0.11, null, null, "Posição da 1ª flange a partir da ponta roscada"), D("Flange_2", 0.175, null, null, "Posição da 2ª flange a partir da ponta roscada"), rd("DN_agua", "Bitola da bolsa")]),
[qd("caixa", "Lado da caixa (ponta roscada)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), qd("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2", "dir", "saida")], "PVC marrom");
va[Fd] = function () {
var Hd = "(-Comprimento_total/2)", Id = "(Comprimento_total/2)", Jd = "(DN_agua/1000)", Kd = nd(Jd + "/2"), Ld = nd(Jd + "*0.6"), Md = "(D_rosca/2)", Nd = nd(Md + "*0.82"), Od = "(D_flange/2)", Pd = "(D_flange*0.05)", Qd = "(D_flange*0.09)";
var Rd = nd(Id + " - Comprimento_total*0.12"), Sd = nd(Hd + " + Flange_1"), Td = nd(Hd + " + Flange_2");
var Ud = [[Nd, Hd]].concat(wd(Hd, Rd, Md, 30)).concat([[Ld, Rd], [Ld, Id], [Kd, Id], [Kd, nd(Rd + " + 0.004")], [Nd, nd(Rd + " + 0.002")]]);
return [na("tubo", "Tubo roscado e bolsa", "0", "0", "0", Ud, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
yd("porca-1", nd(Sd + " - " + Qd), Qd, nd(Md + "*1.28")), xd("flange-1", "Flange 1", Sd, Pd, Od, "PVC marrom"),
xd("flange-2", "Flange 2", Td, Pd, Od, "PVC marrom"), yd("porca-2", nd(Td + " + " + Pd), Qd, nd(Md + "*1.28"))];
};
});
})();
var dc = b("HidCatalogoAM", "hidcatalogoam.js");
if (dc && dc.DADOS) (function () {
var ld = dc.DADOS;
var md = "Forma 3D desenhada pela RA a partir das cotas e do desenho da ficha; o que a ficha não cota é proporção de desenho (ver Conferir).";
function nd(vd) { return "(" + vd + ")"; }
function od(vd, wd, xd, yd, zd, Ad) {
xd.Fabricante = "Amanco Wavin"; xd.Codigo = wd; xd.Origem_cotas = "catalogo"; xd.Fonte_cotas = ld.fonte + ", p." + vd.pag; xd.Link_ficha = ld.link; xd.Pagina_ficha = vd.pag;
xd.Edicao_ficha = "Revisão agosto/2024, lida em " + ld.lidoEm; xd.Cotas_ficha = yd + " (mm)"; xd.Descricao_ficha = Ad;
return jb("t-am-" + wd, Ad + " (" + wd + ")", xd, ld.fonte + ", p." + vd.pag, zd);
}
function pd(vd, wd, xd, yd, zd, Ad, Bd, Cd, Dd) {
U.push({ id: vd, nome: wd, categoria: "equipamento", sistemas: Dd || ["esgoto"], tipos: [], generico: false,
tiposFicha: Object.keys(xd.itens).map(function (Ed) { return yd(Ed, xd.itens[Ed]); }), descricao: zd, avisos: [md],
geo: [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(Ad), solidos: [], material: Cd, conectores: Bd || [] });
}
function qd(vd, wd, xd, yd, zd, Ad, Bd, Cd, Dd) { return { id: vd, nome: wd, forma: "caixa", x: xd, y: yd, z: zd, dx: Ad, dy: Bd, dz: Cd, material: Dd }; }
var rd = ld.tampa;
pd("hid-am-tampa-dn300", "Tampa e porta-tampa da caixa DN 300", rd, function (vd, wd) {
return od(rd, vd, { Largura_aba: h(wd.A), Largura_corpo: h(wd.B), Altura_total: h(wd.C), Altura_sobre_aba: h(wd.D) }, "A=" + wd.A + "; B=" + wd.B + "; C=" + wd.C + "; D=" + wd.D,
["Sentido das letras (leitura nossa do desenho): A = largura na aba, B = largura do corpo, C = altura total, D = altura acima da aba", "Relevos, rasgos, escoras e diâmetro da tampa redonda: proporção da foto"], "Tampa e porta-tampa DN 300");
}, "Tampa redonda com porta-tampa quadrado para as caixas de gordura e de inspeção DN 300. Origem = centro da base.",
[D("Largura_aba", 0.361, null, null, "A: largura na aba"), D("Largura_corpo", 0.321, null, null, "B: largura do corpo"), D("Altura_total", 0.064, null, null, "C: altura total"), D("Altura_sobre_aba", 0.047, null, null, "D: altura acima da aba")], [], "PVC bege claro Amanco");
va["hid-am-tampa-dn300"] = function () {
var vd = "Largura_aba", wd = "Largura_corpo", xd = "Altura_total", yd = "(Altura_total - Altura_sobre_aba)", zd = "0.004", Ad = "PVC bege claro Amanco", Bd = nd(wd + "*0.43");
var Cd = [qd("saia", "Saia de encaixe", "0", "0", "0", nd(wd + "*0.94"), yd, nd(wd + "*0.94"), Ad), qd("aba", "Aba", "0", yd, "0", vd, zd, vd, Ad),
qd("corpo", "Porta-tampa", "0", nd(yd + " + " + zd), "0", wd, nd("Altura_sobre_aba - " + zd + " - 0.002"), wd, Ad),
ma("tampa", "Tampa redonda", "y", "0", nd(xd + " - 0.002"), "0", Bd, "0.0012", Ad),
ma("miolo", "Miolo da tampa", "y", "0", nd(xd + " - 0.0008"), "0", nd(Bd + "*0.2"), "0.0008", Ad)];
[[0.42, 8], [0.66, 14], [0.88, 18]].forEach(function (Dd, Ed) {
for (var Fd = 0; Fd < Dd[1]; Fd++) {
var Gd = 360 * (Fd + 0.5) / Dd[1], Hd = Gd * Math.PI / 180;
if (Ed === 2 && Math.abs(((Gd % 90) - 45)) < 14) continue;
var Id = nd(Bd + "*" + nd((Dd[0] * Math.cos(Hd)).toFixed(4))), Jd = nd(Bd + "*" + nd((-Dd[0] * Math.sin(Hd)).toFixed(4)));
var Kd = qd("gomo-" + Ed + "-" + Fd, "Relevo da tampa", Id, nd(xd + " - 0.0008"), Jd, nd(Bd + "*0.16"), "0.0008", nd(Bd + "*" + (2 * Math.PI * Dd[0] / Dd[1] * 0.68).toFixed(4)), Ad); Kd.rot = String(Gd.toFixed(1)); Cd.push(Kd);
}
});
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Dd, Ed) {
var Fd = nd((Dd[0] < 0 ? "-" : "") + wd + "*0.21"), Gd = nd((Dd[1] < 0 ? "-" : "") + wd + "*0.21");
Cd.push(qd("rasgo-" + (Ed + 1), "Rasgo da tampa", Fd, nd(xd + " - 0.0008"), Gd, nd(wd + "*0.075"), "0.0008", nd(wd + "*0.05"), "Preto"));
});
[-1, 1].forEach(function (Dd, Ed) {
[-0.36, -0.12, 0.12, 0.36].forEach(function (Fd, Gd) {
var Hd = nd((Dd < 0 ? "-" : "") + nd(nd(wd + " + " + nd(vd + " - " + wd) + "*0.45") + "/2")), Id = nd(wd + "*" + nd(String(Fd)));
Cd.push(qd("escora-x" + Ed + Gd, "Escora", Hd, nd(yd + " + " + zd), Id, nd(nd(vd + " - " + wd) + "*0.45"), nd("Altura_sobre_aba*0.6"), "0.003", Ad));
Cd.push(qd("escora-z" + Ed + Gd, "Escora", Id, nd(yd + " + " + zd), Hd, "0.003", nd("Altura_sobre_aba*0.6"), nd(nd(vd + " - " + wd) + "*0.45"), Ad));
});
});
return Cd;
};
var sd = ld.prolongador;
pd("hid-am-prolongador-dn300", "Prolongador da caixa DN 300", sd, function (vd, wd) {
return od(sd, vd, { Comprimento_total: h(wd.A), DE_bolsa: h(wd.B), Comprimento_tubo: h(wd.C), DE_tubo: h(wd.D) }, "A=" + wd.A + "; B=" + wd.B + "; C=" + wd.C + "; D=" + wd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = Ø da bolsa, C = comprimento abaixo da bolsa, D = Ø do tubo", "Parede 3,5 mm (a do tubo leve DN 300 da mesma ficha) e bolsa para cima: nossa leitura"], "Prolongador DN 300 x " + wd.A);
}, "Prolongador das caixas DN 300: a ponta entra na caixa e a bolsa recebe o porta-tampa. Origem = centro da base.",
[D("Comprimento_total", 0.2, null, null, "A: comprimento total"), D("DE_bolsa", 0.307, null, null, "B: Ø da bolsa"), D("Comprimento_tubo", 0.17, null, null, "C: abaixo da bolsa"), D("DE_tubo", 0.3, null, null, "D: Ø do tubo")], [], "PVC bege claro Amanco");
va["hid-am-prolongador-dn300"] = function () {
var vd = "(DE_tubo/2)", wd = "(DE_bolsa/2)", xd = "0.0035", yd = "Comprimento_tubo", zd = "Comprimento_total", Ad = nd(vd + " - " + xd), Bd = nd(yd + " + 0.006");
var Cd = [[Ad, "0"], [vd, "0"], [vd, yd], [wd, Bd], [wd, zd], [nd(wd + " - " + xd), zd], [nd(wd + " - " + xd), Bd], [Ad, yd]];
return [na("tubo", "Prolongador com bolsa", "0", "0", "0", Cd, { eixo: "y", mat: "PVC bege claro Amanco", fechar: "perfil" })];
};
var td = ld.cesto;
pd("hid-am-cesto-dn300", "Cesto de limpeza da caixa de gordura DN 300", td, function (vd, wd) {
return od(td, vd, { Largura: h(wd.A), Altura_total: h(wd.B), Altura_cesto: h(wd.C) }, "A=" + wd.A + "; B=" + wd.B + "; C=" + wd.C,
["Sentido das letras (leitura nossa do desenho): A = largura, B = altura com a alça, C = altura sem a alça", "Conicidade, rasgos, presilhas e alça: proporção do desenho"], "Cesto de limpeza DN 300");
}, "Cesto removível da caixa de gordura DN 300: retém o sólido e sai pela alça. Origem = centro da base.",
[D("Largura", 0.324, null, null, "A: largura"), D("Altura_total", 0.493, null, null, "B: altura com a alça"), D("Altura_cesto", 0.363, null, null, "C: altura sem a alça")], [], "PVC bege claro Amanco");
va["hid-am-cesto-dn300"] = function () {
var vd = "Largura", wd = "Altura_cesto", xd = "PVC bege claro Amanco", yd = nd(vd + "*0.36"), zd = nd(vd + "*0.46"), Ad = nd(vd + "/2"), Bd = "0.003";
var Cd = [["0.001", "0.012"], [nd(yd + " - 0.012"), "0.012"], [nd(yd + " - 0.012"), "0"], [yd, "0"], [zd, nd(wd + "*0.87")], [Ad, nd(wd + "*0.89")], [Ad, wd], [nd(Ad + " - " + Bd), wd],
[nd(Ad + " - " + Bd), nd(wd + "*0.9")], [nd(zd + " - " + Bd), nd(wd + "*0.87")], [nd(yd + " - " + Bd), "0.015"], ["0.001", "0.015"]];
var Dd = [na("balde", "Corpo do cesto", "0", "0", "0", Cd, { eixo: "y", mat: xd, fechar: "perfil" })];
[-1, 1].forEach(function (Kd, Ld) {
[0.14, 0.24, 0.34, 0.44].forEach(function (Md, Nd) {
var Od = nd(wd + "*" + Md), Pd = nd(yd + " + (" + zd + " - " + yd + ")*" + nd(Md + "/0.87")), Qd = nd((Kd < 0 ? "-" : "") + nd(Pd + " - 0.0015"));
Dd.push(qd("rasgo-" + Ld + Nd, "Rasgo de drenagem", Qd, Od, "0", "0.006", "0.012", nd(vd + "*0.22"), "Preto"));
});
});
[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (Kd, Ld) {
var Md = nd(Ad + " - 0.004"), Nd = Kd[0] ? nd((Kd[0] < 0 ? "-" : "") + Md) : "0", Od = Kd[1] ? nd((Kd[1] < 0 ? "-" : "") + Md) : "0";
Dd.push(qd("presilha-" + (Ld + 1), "Presilha", Nd, nd(wd + "*0.93"), Od, Kd[0] ? "0.008" : nd(vd + "*0.14"), nd(wd + "*0.07"), Kd[1] ? "0.008" : nd(vd + "*0.14"), xd));
});
var Ed = nd("Altura_total - " + wd), Fd = nd(vd + "*0.34"), Gd = "0.009", Hd = [0, 20, 40, 60, 80, 90, 100, 120, 140, 160, 180], Id = [], Jd = [];
Hd.forEach(function (Kd) {
var Ld = Math.cos(Kd * Math.PI / 180).toFixed(4), Md = Math.sin(Kd * Math.PI / 180).toFixed(4);
Id.push([nd(Fd + "*" + nd(Ld)), nd(wd + " + " + Ed + "*" + Md)]); Jd.unshift([nd(nd(Fd + " - " + Gd) + "*" + nd(Ld)), nd(wd + " + " + nd(Ed + " - " + Gd) + "*" + Md)]);
});
Dd.push({ id: "alca", nome: "Alça", forma: "extrusao", plano: "frente", x: "0", y: "0", z: "-0.006", altura: "0.012", material: xd, contorno: Id.concat(Jd) });
return Dd;
};
var ud = ld.sifonagem;
pd("hid-am-sifonagem-dn300", "Sifonagem da caixa de gordura DN 300", ud, function (vd, wd) {
return od(ud, vd, { Largura_total: h(wd.A), Altura_total: h(wd.B), Altura_direita: h(wd.C), DE_tubo: h(wd.D), Altura_esquerda: h(wd.E), Avanco_saida: h(wd.F), DE_saida: h(wd.G), DN_esgoto: wd.dn },
"A=" + wd.A + "; B=" + wd.B + "; C=" + wd.C + "; D=" + wd.D + "; E=" + wd.E + "; F=" + wd.F + "; G=" + wd.G,
["Sentido das letras (leitura nossa do desenho): A = largura total, B = altura, C e E = lados direito e esquerdo, D = Ø do tubo, F = avanço da saída, G = Ø da saída", "Raio da curva, argola e ponta chanfrada: proporção do desenho"], "Sifonagem DN 100 x 200 (reposição)");
}, "Sifão interno de reposição da caixa de gordura DN 300: liga a água de baixo do tubo à saída DN 100. Origem = eixo do tubo, na ponta de baixo.",
[D("Largura_total", 0.1213, null, null, "A: largura"), D("Altura_total", 0.3463, null, null, "B: altura"), D("Altura_direita", 0.2492, null, null, "C"), D("DE_tubo", 0.094, null, null, "D: Ø do tubo"), D("Altura_esquerda", 0.1997, null, null, "E"),
D("Avanco_saida", 0.0242, null, null, "F: avanço da saída"), D("DE_saida", 0.0936, null, null, "G: Ø da saída"), F("DN_esgoto", null, "DN da saída")],
[{ id: "saida", nome: "Saída (parede da caixa)", sistema: "esgoto", dn: "DN_esgoto", x: "DE_tubo/2 - Largura_total", y: "Altura_total - DE_saida/2", z: "0", papel: "saida", dir: m("esq"), bidirecional: false, origemPos: "extremidade", conferir: "posição = face da saída" }], "PVC cinza claro Amanco");
va["hid-am-sifonagem-dn300"] = function () {
var vd = "(DE_tubo/2)", wd = "(DE_saida/2)", xd = "Altura_total", yd = "PVC cinza claro Amanco", zd = "0.0025", Ad = nd("Altura_total - Altura_esquerda - DE_saida"), Bd = nd(xd + " - " + wd), Cd = nd("DE_tubo/2 - Largura_total");
var Dd = [[nd(vd + " - " + zd), nd(Ad + " - 0.001")], [vd, nd(Ad + " - 0.001")], [vd, Bd], [nd(vd + " - " + zd), Bd]];
var Ed = [na("tubo", "Tubo", "0", "0", "0", Dd, { eixo: "y", mat: yd, fechar: "perfil" })];
[-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].forEach(function (Jd, Kd) {
var Ld = Jd / 7.5;
var Md = Math.sqrt(1 - Ld * Ld), Nd = nd(vd + "*" + Md.toFixed(4)), Od = nd(Ad + "*" + ((1 + Md) / 2).toFixed(4)), Pd = nd(Ad + "*" + ((1 - Md) / 2).toFixed(4));
Ed.push({ id: "ponta-" + (Kd + 1), nome: "Ponta chanfrada", forma: "extrusao", plano: "frente", x: "0", y: "0", z: nd(vd + "*" + nd((Ld - 1 / 15).toFixed(4))), altura: nd(vd + "*" + (2 / 15).toFixed(4)), material: yd, contorno: [["-" + Nd, Od], [Nd, Pd], [Nd, Ad], ["-" + Nd, Ad]] });
});
[0.3, 0.42, 0.54].forEach(function (Jd, Kd) { Ed.push(na("friso-" + (Kd + 1), "Friso", "0", nd(Ad + " + Altura_esquerda*" + Jd), "0", [[nd(vd + " - 0.0004"), "0"], [nd(vd + " + 0.0005"), "0.0015"], [nd(vd + " - 0.0004"), "0.003"]], { eixo: "y", mat: yd, fechar: "perfil" })); });
var Fd = [["0.001", "0"]], Gd; for (Gd = 0; Gd <= 6; Gd++) Fd.push([nd(wd + "*" + Math.max(0.02, Math.cos(Gd * Math.PI / 12)).toFixed(4)), nd(wd + "*" + Math.sin(Gd * Math.PI / 12).toFixed(4))]);
Ed.push(na("curva", "Curva", "0", Bd, "0", Fd, { eixo: "y", mat: yd, fechar: "perfil" }));
var Hd = nd("-" + Cd), Id = [[nd(wd + " - " + zd), "0"], [wd, "0"], [wd, "0.012"], [nd(wd + " - 0.0012"), "0.014"], [nd(wd + " - 0.0012"), Hd], [nd(wd + " - " + zd), Hd]];
Ed.push(na("saida", "Saída", Cd, Bd, "0", Id, { eixo: "x", mat: yd, fechar: "perfil" }));
Ed.push(na("argola", "Argola", nd(vd + "*0.6"), nd(xd + " - 0.016"), "-0.004", [["0.008", "0"], ["0.016", "0"], ["0.016", "0.008"], ["0.008", "0.008"]], { eixo: "z", mat: yd, fechar: "perfil" }));
return Ed;
};
})();
if (cc && cc.DADOS && cc.DADOS.grelhas) (function () {
var ld = cc.DADOS;
var md = "Forma 3D desenhada pela RA com as cotas do catálogo; fendas, relevos, paredes e o que o catálogo não cota saem em proporção da foto e do desenho (ver Conferir).";
var nd = "Fendas, ondulado e logotipo: contorno lido da foto do produto, em proporção (o catálogo não cota)";
var od = "PVC branco Tigre", pd = { branca: od, cromada: "Metal cromado", prata: "Alumínio" }, qd = { branca: "Polietileno branco Tigre", cromada: "ABS cromado", inox: "Inox", titanio: "Plástico PBT cinza titânio Tigre" };
var rd = /^hid-tg-(girafacil|ralo-)/, sd = "Ralo seco: não tem fecho hídrico. No cálculo do esgoto ele não vale como desconector; o que ele recebe precisa passar por uma caixa sifonada ou por um ralo sifonado.";
var td = { branca: "branca", cromada: "cromada", inox: "inox", titanio: "titânio", prata: "prata" };
function ud(Hd, Id, Jd, Kd, Ld, Md, Nd, Od) {
Ld.Fabricante = "Tigre"; Ld.Codigo = Jd; Ld.Origem_cotas = "catalogo"; Ld.Fonte_cotas = Id.fonte.fonte + ", p." + Kd.pag; Ld.Link_ficha = Id.fonte.link; Ld.Pagina_ficha = Kd.pag;
Ld.Edicao_ficha = Id.fonte.edicao; Ld.Cotas_ficha = Md + " (mm)"; Ld.Descricao_ficha = Od;
return jb("t-tg-" + Jd, Od + " (" + Jd + ")", Ld, Id.fonte.fonte + ", p." + Kd.pag, Nd);
}
function vd(Hd, Id, Jd) { return Fa(Hd, "numero", Id, "Forma 3D", Jd); }
var wd = ["27505333", "27671004", "27621007", "27038107", "27289207"];
function xd(Hd) { var Id = Object.keys(Hd), Jd = Id.filter(function (Kd) { return wd.indexOf(Kd) >= 0; }); return Jd.concat(Id.filter(function (Kd) { return wd.indexOf(Kd) < 0; })); }
var yd = D("Largura", 0.107, null, null, "Largura no piso acabado (o recorte do piso segue esta medida)");
function zd(Hd, Id, Jd, Kd, Ld, Md, Nd, Od, Pd, Qd, Rd) {
U.push({ id: Hd, nome: Id, categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: false,
tiposFicha: xd(Jd.itens).map(function (Sd) { return Kd(Sd, Jd.itens[Sd]); }), descricao: Ld, avisos: /^hid-tg-ralo-/.test(Hd) ? [md, sd] : [md], cortaPiso: rd.test(Hd),
geo: [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(rd.test(Hd) ? [yd] : [], Md), solidos: [], material: Od, conectores: Nd || [] });
va[Hd] = function () {
return [{ id: "forma", nome: Id, forma: "gerada", gerador: Pd, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(Qd)), material: "Material",
env: { x: Rd[0], y: Rd[1], z: Rd[2], dx: Rd[3], dy: Rd[4], dz: Rd[5] } }];
};
}
function Ad(Hd, Id, Jd, Kd, Ld, Md, Nd) { return { id: Hd, nome: Id, sistema: "esgoto", dn: Jd, x: Kd, y: Ld, z: Md, papel: Hd === "saida" ? "saida" : "entrada", dir: Nd, bidirecional: false, origemPos: "extremidade", conferir: "posição = extremidade da bolsa (altura e ângulo: ver o Conferir do tipo)" }; }
var Bd = function (Hd) { return { nome: Hd, tipoDado: "numero", def: 0, faixa: null, le: null, desc: "DN (mm). 0 = o dimensionamento define", grupo: k, ehDN: true }; };
zd("hid-tg-grelha", "Grelha para caixa sifonada e ralo", ld.grelhas, function (Hd, Id) {
var Jd = [nd, "Letras: DE/L = lado ou Ø, C = altura total (a barriga de baixo), e = espessura da borda"];
if (Id.eSemCota) Jd.push("O catálogo não imprime o e desta medida: usado o da mesma grelha em outra cor");
if (Id.d === 4) Jd.push("No desenho cotado a altura aparece como h; o número é o C da tabela");
if (Id.d === 4) Jd.push("A ficha de 2019 imprime para a redonda os números da quadrada; valem os do catálogo de 2016");
var Kd = ["", "ecológica", "", "inox", "abre e fecha"][Id.d], Ld = "Grelha " + (Kd && Id.d !== 3 ? Kd + " " : "") + (Id.r ? "redonda " : "quadrada ") + td[Id.cor] + " " + Id.bit;
return ud("hid-tg-grelha", ld.grelhas, Hd, Id, { Lado: h(Id.l), Altura: h(Id.C), Espessura: h(Id.e), Redonda: Id.r, Desenho: Id.d, Material: qd[Id.cor] },
(Id.r ? "DE=" : "L=") + Id.l + "; C=" + Id.C + "; e=" + Id.e, Jd, Ld);
}, "Grelha de piso para caixa sifonada, ralo e porta-grelha. Origem = face de cima (piso acabado), centro.",
[D("Lado", 0.0969, null, null, "DE/L: lado ou diâmetro"), D("Altura", 0.009, null, null, "C: altura total"), D("Espessura", 0.004, null, null, "e: espessura da borda"),
vd("Redonda", 1, "1 = redonda, 0 = quadrada"), vd("Desenho", 1, "1 ecológica, 2 cromada, 3 inox em onda, 4 abre e fecha")], [], qd.branca,
"grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura + 0.0015", "Lado"]);
zd("hid-tg-tampa-cega", "Tampa cega para caixa", ld.tampas, function (Hd, Id) {
var Jd = ["Letras: D/A = Ø ou lado, d/B = encaixe de baixo, C = altura total, e = espessura"];
if (!Id.C) Jd.push("O catálogo não cota a altura C desta medida: Altura desenhada com 8,5 mm (a da 150)");
Jd.push("O material da tampa não vem na ficha: mostrado como PVC branco");
return ud("hid-tg-tampa-cega", ld.tampas, Hd, Id, { Lado: h(Id.l), Encaixe: h(Id.d), Altura: h(Id.C || 8.5), Espessura: h(Id.e), Redonda: Id.r, Desenho: 0 },
(Id.r ? "D=" + Id.l + "; d=" + Id.d : "A=" + Id.l + "; B=" + Id.d) + (Id.C ? "; C=" + Id.C : "") + "; e=" + Id.e, Jd, "Tampa cega " + (Id.r ? "redonda" : "quadrada") + " branca " + Id.bit);
}, "Tampa cega branca para caixa sifonada. Origem = face de cima, centro.",
[D("Lado", 0.2505, null, null, "D/A: diâmetro ou lado"), D("Encaixe", 0.237, null, null, "d/B: encaixe de baixo"), D("Altura", 0.013, null, null, "C: altura total"), D("Espessura", 0.003, null, null, "e: espessura"),
vd("Redonda", 1, "1 = redonda, 0 = quadrada"), vd("Desenho", 0, "0 = tampa cega")], [], od,
"grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho", enc: "Encaixe" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura", "Lado"]);
zd("hid-tg-porta-grelha", "Porta-grelha", ld.portaGrelhas, function (Hd, Id) {
var Jd = [Id.t === 1 ? "Letras: DE = aba, d = boca, C = altura, e = aba" : "Letras: A = lado, B = " + (Id.t === 2 ? "boca redonda" : "encaixe da grelha") + ", C = altura", "Paredes, rebaixo e saia: proporção do desenho e da foto"];
if (Id.outroCodigo) Jd.push("O catálogo de 2016 numera esta peça como " + Id.outroCodigo);
if (Id.t === 3) Jd.push("Aba: a espessura não é cotada, desenhada com 4 mm");
var Kd = "Porta-grelha " + (Id.t === 1 ? "redondo " : Id.t === 2 ? "quadrado para grelha redonda " : "quadrado para grelha quadrada ") + td[Id.cor].replace("branca", "branco") + " " + Id.bit;
return ud("hid-tg-porta-grelha", ld.portaGrelhas, Hd, Id, { Lado_aba: h(Id.A), Boca: h(Id.B), Altura: h(Id.C), Aba: h(Id.e || 4), Modelo: Id.t, Material: pd[Id.cor] },
(Id.t === 1 ? "DE=" + Id.A + "; d=" + Id.B : "A=" + Id.A + "; B=" + Id.B) + "; C=" + Id.C + (Id.e ? "; e=" + Id.e : ""), Jd, Kd);
}, "Porta-grelha: encaixa na caixa sifonada ou no ralo e recebe a grelha. Origem = face de cima, centro.",
[D("Lado_aba", 0.107, null, null, "DE/A: aba"), D("Boca", 0.0975, null, null, "d/B: boca"), D("Altura", 0.0215, null, null, "C: altura"), D("Aba", 0.0065, null, null, "e: espessura da aba"),
vd("Modelo", 1, "1 redondo, 2 quadrado com boca redonda, 3 quadrado com encaixe quadrado")], [], od,
"porta_grelha_tg", { tipo: "Modelo", aba: "Lado_aba", boca: "Boca", ct: "Altura", esp: "Aba" }, ["-Lado_aba/2", "-Altura", "-Lado_aba/2", "Lado_aba", "Altura", "Lado_aba"]);
var Cd = [D("Boca", 0.0975, null, null, "D: diâmetro da boca"), D("Borda", 0.103, null, null, "DE: diâmetro externo da borda"), D("Altura", 0.037, null, null, "A: altura"),
D("Prof_bolsa", 0.018, null, null, "F: profundidade da bolsa de saída"), D("D_saida", 0.04, null, null, "d: saída"), vd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Bd("DN_saida")];
var Dd = [Ad("saida", "Saída (embaixo)", "DN_saida", "0", "-Altura", "0", m("piso"))];
zd("hid-tg-ralo-conico", "Ralo cônico 100 x 40 com grelha", ld.raloConico, function (Hd, Id) {
return ud("hid-tg-ralo-conico", ld.raloConico, Hd, Id, { Largura: h(Id.DE), Boca: h(Id.D), Borda: h(Id.DE), Altura: h(Id.A), Prof_bolsa: h(Id.F), D_saida: h(Id.d), Grelha_ralo: 1, DN_saida: Id.d },
"DE=" + Id.DE + "; D=" + Id.D + "; A=" + Id.A + "; F=" + Id.F + "; d=" + Id.d, ["Ø da base do cone, degraus, nervuras e fendas da grelha: proporção do desenho e da foto", "A foto mostra um pedaço de tubo encaixado na saída; o desenho cotado não tem: seguimos o desenho", "A ficha de 2019 chama a peça de corpo de ralo sifonado; o catálogo de 2016 (p. 61) diz que ralo seco não tem sifão: conferir na peça"], "Ralo cônico 100 x 40 com grelha branca");
}, "Ralo cônico de piso com saída DN 40 embaixo. Origem = face de cima (piso acabado), centro.", Cd, Dd, od,
"ralo_tg", { forma: "1", boca: "Boca", ext: "Borda", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda", "Altura + 0.001", "Borda"]);
zd("hid-tg-ralo-cilindrico", "Corpo de ralo cilíndrico 100 x 40", ld.raloCilindrico, function (Hd, Id) {
return ud("hid-tg-ralo-cilindrico", ld.raloCilindrico, Hd, Id, { Largura: h(Id.colar), Boca: h(Id.D), Borda: h(Id.DE), Colar: h(Id.colar), Altura: h(Id.A), Prof_bolsa: h(Id.F), D_saida: h(Id.d), Grelha_ralo: 0, DN_saida: Id.d },
"A=" + Id.A + "; D=" + Id.D + "; d=" + Id.d + "; DE=" + Id.DE + "; F=" + Id.F, ["Colar (Ø externo da boca, 107) não está no desenho cotado: vem da família do fabricante", "Parede e altura do colar: proporção do desenho", "O sino por dentro aparece na foto e não é cotado: desenhado em proporção. O catálogo trata a peça como ralo seco: conferir na peça se ele forma fecho hídrico"], "Corpo de ralo cilíndrico 100 x 40");
}, "Corpo de ralo cilíndrico com saída DN 40 embaixo (sem grelha). Origem = face de cima, centro.", JSON.parse(JSON.stringify(Cd)).concat([D("Colar", 0.107, null, null, "Ø externo do colar da boca")]), Dd, od,
"ralo_tg", { forma: "2", boca: "Boca", ext: "Borda", colar: "Colar", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Colar/2", "-Altura", "-Colar/2", "Colar", "Altura", "Colar"]);
var Ed = "-Altura + D_saida/2 + 0.004";
zd("hid-tg-ralo-quadrado", "Ralo quadrado 100 x 53 x 40", ld.raloQuadrado, function (Hd, Id) {
return ud("hid-tg-ralo-quadrado", ld.raloQuadrado, Hd, Id, { Largura: h(Id.L1), Borda: h(Id.L1), Boca: h(Id.L2), Lado_corpo: h(Id.L), Altura: h(Id.A), Saliencia: h(Id.F), D_saida: h(Id.d), Grelha_ralo: Id.grelha, DN_saida: 40 },
"L1=" + Id.L1 + "; L2=" + Id.L2 + "; L=" + Id.L + "; A=" + Id.A + "; F=" + Id.F + "; d=" + Id.d, ["Na tabela do catálogo as letras vêm trocadas entre si: os números valem pela posição no desenho", "L1 (borda por fora, 103,8) vem da ficha de caixas e ralos 2019, corpo do ralo quadrado", "Altura do eixo da saída lateral não cotada: proporção do desenho", "No desenho a cota F parece medida a partir da borda L2; a ponta da saída segue contada a partir do corpo (L), como antes"],
"Ralo quadrado 100 x 53 x 40 " + (Id.grelha === 1 ? "com grelha branca" : Id.grelha === 3 ? "com grelha inox" : "(só o corpo)"));
}, "Ralo de piso quadrado com saída lateral (+X). Origem = face de cima (piso acabado), centro.",
[D("Boca", 0.0995, null, null, "L2: boca"), D("Lado_corpo", 0.0948, null, null, "L: lado do corpo"), D("Altura", 0.053, null, null, "A: altura"), D("Saliencia", 0.025, null, null, "F: ponta de saída além do corpo"),
D("D_saida", 0.037, null, null, "d: saída"), vd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Bd("DN_saida"), D("Borda", 0.1038, null, null, "L1: borda por fora")],
[Ad("saida", "Saída lateral", "DN_saida", "Lado_corpo/2 + Saliencia", Ed, "0", m("dir"))], od,
"ralo_tg", { forma: "3", boca: "Boca", borda: "Borda", ext: "Lado_corpo", alt: "Altura", saliencia: "Saliencia", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda/2 + Lado_corpo/2 + Saliencia", "Altura + 0.001", "Borda"]);
zd("hid-tg-ralo-articulado", "Ralo com saída articulada 100 x 40", ld.raloArticulado, function (Hd, Id) {
return ud("hid-tg-ralo-articulado", ld.raloArticulado, Hd, Id, { Largura: 0.107, Boca: h(Id.D), Colar: h(Id.colar), Topo: h(Id.B), Altura: h(Id.H), Altura_corpo: h(Id.h), Prof_bolsa: h(Id.b), D_saida: h(Id.d), Grelha_ralo: 1, DN_saida: Id.d },
"B=" + Id.B + "; D=" + Id.D + "; d=" + Id.d + "; H=" + Id.H + "; b=" + Id.b + "; h=" + Id.h, ["B é a profundidade do encaixe por dentro; o Colar (altura por fora, 24 mm) não está no desenho cotado: vem da família do fabricante", "A saída gira (articulada): desenhada na vertical, como no desenho do catálogo; posição lateral da saída por proporção",
"No catálogo de 2016 este código é o conjunto sem grelha; a lista atual descreve com grelha redonda branca (seguida)", "D = 101,6 é o encaixe por dentro; por fora a borda mede 107, a mesma do ralo cilíndrico (proporção da foto)", "Cesto de limpeza interno não desenhado"], "Ralo com saída articulada 100 x 40 redondo branco");
}, "Ralo com saída articulada DN 40. Origem = face de cima (piso acabado), centro.",
[D("Boca", 0.1016, null, null, "D: diâmetro"), D("Topo", 0.0157, null, null, "B: profundidade do encaixe"), D("Colar", 0.0242, null, null, "Altura do colar da boca"), D("Altura", 0.0845, null, null, "H: altura total"), D("Altura_corpo", 0.073, null, null, "h: altura do corpo"),
D("Prof_bolsa", 0.018, null, null, "b: profundidade da bolsa"), D("D_saida", 0.04, null, null, "d: saída"), vd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Bd("DN_saida")],
[Ad("saida", "Saída articulada", "DN_saida", "-Boca*0.38", "-Altura", "0", m("piso"))], od,
"ralo_tg", { forma: "4", boca: "Boca", colar: "Colar", topo: "Topo", alt: "Altura", corpo: "Altura_corpo", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Boca/2 - 0.0105", "-Altura", "-Boca/2 - 0.0027", "Boca + 0.0132", "Altura + 0.001", "Boca + 0.0054"]);
var Fd = { 100: { sq: [100, 95, 22, 4], rd: [107, 97.5, 21.5, 6.5], gsq: [94.2, 8.5, 3.5], grd: [96.9, 9, 4] }, 150: { sq: [155.5, 150.8, 22, 4], rd: [156.5, 151.6, 22, 7], gsq: [149.8, 9.6, 3.8], grd: [151, 9, 3.5] } };
var Gd = [Ad("saida", "Saída", "DN_saida", "-(Diametro/2 + 0.036)", "-Altura + Altura_saida", "0", m("esq"))];
[-90, -45, 0, 45, 90].forEach(function (Hd, Id) {
var Jd = Hd * Math.PI / 180, Kd = Math.cos(Jd).toFixed(4), Ld = Math.sin(Jd).toFixed(4);
Gd.push(Ad("e" + (Id + 1), "Entrada " + (Id + 1) + " (" + Hd + "°)", "DN_entrada", "(Diametro/2 + 0.022)*(" + Kd + ")", "-Altura + Altura_entrada", "(Diametro/2 + 0.022)*(" + Ld + ")", { x: Math.abs(Math.cos(Jd)) < 1e-9 ? 0 : Math.cos(Jd), y: 0, z: Math.sin(Jd) }));
});
zd("hid-tg-girafacil", "Caixa sifonada Girafácil", ld.girafacil, function (Hd, Id) {
var Jd = Fd[Id.bit], Kd = Id.r ? Jd.rd : Jd.sq, Ld = Id.r ? Jd.grd : Jd.gsq, Md = Id.g === 3;
var Nd = ["5 entradas DN 40 (catálogo); os ângulos (−90°, −45°, 0°, 45°, 90°) não são cotados: proporção do desenho", "Altura_saida e Altura_entrada não são cotadas: medidas em escala no desenho (saída a 0,22 da altura, sem passar do fundo; entradas 35 mm abaixo do topo)",
"F = 50,5 lido como o fecho hídrico (o catálogo e a ficha de 2019 dizem 50 mm)", "Sifão, divisória e faixa da trava: proporção da foto; a cesta de limpeza não é desenhada"];
if (!Id.g) Nd.push("Sem grelha nesta peça: PG_aba, PG_boca, PG_altura, PG_esp, Grelha_lado, Grelha_altura e Grelha_esp não se aplicam");
if (Md && Hd.charAt(6) === "5" || Hd === "27038358" || Hd === "27038564") Nd.push("No catálogo de 2016 este código é a grelha redonda inox; a lista atual descreve quadrada inox (seguida)");
var Od = "Girafácil " + (Id.bit === 100 ? "100 x 140 x 50" : "150 x 170 x 75") + (Id.g ? " com grelha " + (Id.r ? "redonda " : "quadrada ") + (Md ? "inox" : "branca") : " (só o corpo)");
return ud("hid-tg-girafacil", ld.girafacil, Hd, Id, { Largura: Id.g ? h(Kd[0]) : h(Id.D + 6), Diametro: h(Id.D), Altura: h(Id.H), Fecho: h(Id.F), D_saida: h(Id.d1), D_entrada: h(Id.d2),
Altura_saida: h(Math.round(Math.max(Id.H * 0.22, Id.d1 / 2 + 5))), Altura_entrada: h(Math.round(Id.H - 35)), Com_grelha: Id.g, Grelha_redonda: Id.r,
PG_aba: h(Kd[0]), PG_boca: h(Kd[1]), PG_altura: h(Kd[2]), PG_esp: h(Kd[3]), Grelha_lado: h(Ld[0]), Grelha_altura: h(Ld[1]), Grelha_esp: h(Ld[2]), DN_saida: Id.bit === 100 ? 50 : 75, DN_entrada: 40 },
"D=" + Id.D + "; F=" + Id.F + "; H=" + Id.H + "; d1=" + Id.d1 + "; d2=" + Id.d2 + (Id.g ? "; porta-grelha (p.47) " + Kd[0] + " x " + Kd[1] + " x " + Kd[2] + ", aba " + Kd[3] + "; grelha (p.42-44) " + Ld[0] + " x " + Ld[1] + " x " + Ld[2] : ""), Nd, Od);
}, "Caixa sifonada com corpo giratório: 5 entradas DN 40 e saída no −X. Origem = piso acabado, centro.",
[D("Diametro", 0.1016, null, null, "D: diâmetro do corpo"), D("Altura", 0.1415, null, null, "H: altura total"), D("Fecho", 0.0505, null, null, "F: fecho hídrico"), D("D_saida", 0.0507, null, null, "d1: saída"), D("D_entrada", 0.04, null, null, "d2: entradas"),
D("Altura_saida", 0.031, null, null, "Eixo da saída acima do fundo (proporção)"), D("Altura_entrada", 0.107, null, null, "Eixo das entradas acima do fundo (proporção)"),
vd("Com_grelha", 1, "0 sem grelha, 1 branca, 3 inox"), vd("Grelha_redonda", 0, "1 = redonda"), D("PG_aba", 0.1, null, null, "Porta-grelha: aba"), D("PG_boca", 0.095, null, null, "Porta-grelha: boca"),
D("PG_altura", 0.022, null, null, "Porta-grelha: altura"), D("PG_esp", 0.004, null, null, "Porta-grelha: aba"), D("Grelha_lado", 0.0942, null, null, "Grelha: lado ou Ø"), D("Grelha_altura", 0.0085, null, null, "Grelha: altura"), D("Grelha_esp", 0.0035, null, null, "Grelha: espessura"),
Bd("DN_saida"), Bd("DN_entrada")], Gd, od,
"girafacil_tg", { diam: "Diametro", alt: "Altura", d1: "D_saida", d2: "D_entrada", hs: "Altura_saida", he: "Altura_entrada", g: "Com_grelha", red: "Grelha_redonda", paba: "PG_aba", pboca: "PG_boca", pct: "PG_altura", pesp: "PG_esp", lado: "Grelha_lado", ct: "Grelha_altura", esp: "Grelha_esp" },
["-(Diametro/2 + 0.036)", "-Altura", "-(Diametro/2 + 0.022)", "Diametro + 0.058", "Altura + 0.001", "Diametro + 0.044"]);
zd("hid-tg-antiespuma", "Antiespuma para caixa sifonada", ld.antiespuma, function (Hd, Id) {
return ud("hid-tg-antiespuma", ld.antiespuma, Hd, Id, { Diametro: h(Id.D), Disco: h(Id.B), Largura_bico: h(Id.L), Altura: h(Id.H) }, "B=" + Id.B + "; D=" + Id.D + "; L=" + Id.L + "; H=" + Id.H,
["Largura_bico (L) e Altura (H) vêm da ficha de caixas e ralos 2019", "Disco (B = 6,3) é o número impresso nos dois catálogos; no desenho em escala e na foto o aro tem perto de 15,6 mm: a peça é desenhada com a altura da foto, conferir na peça", "Lobos, grade, dentes e bico: contorno lido da foto, em proporção", "Letras em relevo (soltar, apertar) não desenhadas"], "Antiespuma " + Id.bit);
}, "Dispositivo antiespuma que vai dentro da caixa sifonada. Origem = face de cima, centro.",
[D("Diametro", 0.091, null, null, "D: diâmetro"), D("Disco", 0.0063, null, null, "B: espessura do disco"), D("Largura_bico", 0.05, null, null, "L: largura do bico"), D("Altura", 0.0773, null, null, "H: altura")], [], "Polipropileno preto",
"antiespuma_tg", { diam: "Diametro", disco: "Disco", larg: "Largura_bico", alt: "Altura" }, ["-Diametro/2", "-Altura", "-Diametro/2", "Diametro", "Altura + 0.001", "Diametro"]);
zd("hid-tg-anti-infiltracao", "Anti-infiltração para caixa sifonada", ld.antiInfiltracao, function (Hd, Id) {
return ud("hid-tg-anti-infiltracao", ld.antiInfiltracao, Hd, Id, { Aba_externa: h(Id.D1), Bolsa: h(Id.D), Ponta: h(Id.DE), Profundidade: h(Id.C), Acima_da_aba: h(Id.E) }, "C=" + Id.C + "; D=" + Id.D + "; DE=" + Id.DE + "; D1=" + Id.D1 + "; E=" + Id.E,
["Sentido das letras: leitura nossa do desenho (E = parte acima da aba)", "Espessura e inclinação da aba e travas internas: proporção do desenho e da foto; a tela da aba não é desenhada"], "Anti-infiltração " + Id.bit);
}, "Anel com aba para a impermeabilização em volta da caixa sifonada. Origem = plano da aba, centro.",
[D("Aba_externa", 0.2181, null, null, "D1: diâmetro da aba"), D("Bolsa", 0.1016, null, null, "D: bolsa"), D("Ponta", 0.0978, null, null, "DE: ponta"), D("Profundidade", 0.04, null, null, "C: altura total"), D("Acima_da_aba", 0.024, null, null, "E: acima da aba")], [], od,
"anti_infiltracao_tg", { aba: "Aba_externa", bolsa: "Bolsa", ext: "Ponta", ct: "Profundidade", acima: "Acima_da_aba" }, ["-Aba_externa/2", "-(Profundidade - Acima_da_aba)", "-Aba_externa/2", "Aba_externa", "Profundidade", "Aba_externa"]);
zd("hid-tg-luva-fixadores", "Luva simples com fixadores para caixa sifonada", ld.luvaFixadores, function (Hd, Id) {
return ud("hid-tg-luva-fixadores", ld.luvaFixadores, Hd, Id, { Diametro: h(Id.D), Altura: h(Id.H), Altura_batente: h(Id.h2), DN_esgoto: Id.bit }, "D=" + Id.D + "; H=" + Id.H + "; h2=" + Id.h2,
["h2 é medido do plano dos olhais até o batente (leitura nossa do desenho)", "Parede, batente, friso e olhais: proporção do desenho e da foto (quatro olhais, pela ficha de 2019); o olhal parece ter 19 mm na foto e 27,7 no desenho: desenhado com 22"], "Luva simples com fixadores " + Id.bit);
}, "Luva para passagem na laje com quatro olhais de fixação. Origem = centro da base.",
[D("Diametro", 0.1016, null, null, "D: diâmetro"), D("Altura", 0.0677, null, null, "H: altura"), D("Altura_batente", 0.0405, null, null, "h2: batente acima dos olhais"), Bd("DN_esgoto")], [], od,
"luva_fix_tg", { diam: "Diametro", alt: "Altura", h2: "Altura_batente" }, ["-(Diametro/2 + 0.022)", "0", "-(Diametro/2 + 0.022)", "Diametro + 0.044", "Altura", "Diametro + 0.044"]);
zd("hid-tg-prolongamento-cs", "Prolongamento para caixa sifonada", ld.prolongamento, function (Hd, Id) {
return ud("hid-tg-prolongamento-cs", ld.prolongamento, Hd, Id, { DE_tubo: h(Id.DE), Parede: h(Id.e), Altura: h(Id.A) }, "A=" + Id.A + "; e=" + Id.e + "; DE=" + Id.DE, ["Corte reto nas pontas (o catálogo mostra o tubo cortado na obra)"], "Prolongamento " + Id.bit + " x " + Id.A);
}, "Prolongamento (tubo) para subir a caixa sifonada até o piso. Origem = centro da base.",
[D("DE_tubo", 0.1016, null, null, "DE: diâmetro externo"), D("Parede", 0.0018, null, null, "e: parede"), D("Altura", 0.2, null, null, "A: comprimento")], [], od,
"prolongamento_tg", { ext: "DE_tubo", parede: "Parede", alt: "Altura" }, ["-DE_tubo/2", "0", "-DE_tubo/2", "DE_tubo", "Altura", "DE_tubo"]);
zd("hid-tg-adaptador-linear", "Adaptador do ralo linear para caixa sifonada", ld.adaptadorLinear, function (Hd, Id) {
return ud("hid-tg-adaptador-linear", ld.adaptadorLinear, Hd, Id, { Diametro: h(Id.D2), D_bolsa: h(Id.D1), Altura: h(Id.H), Prof_bolsa: h(Id.H1), DN_entrada: Id.D1 }, "D1=" + Id.D1 + "; D2=" + Id.D2 + "; H=" + Id.H + "; H1=" + Id.H1,
["Paredes: proporção do desenho"], "Adaptador ralo linear " + Id.bit);
}, "Adaptador que liga o ralo linear (DN 40) à boca da caixa sifonada. Origem = centro da base.",
[D("Diametro", 0.1016, null, null, "D2: diâmetro"), D("D_bolsa", 0.04, null, null, "D1: bolsa de cima"), D("Altura", 0.032, null, null, "H: altura"), D("Prof_bolsa", 0.016, null, null, "H1: profundidade da bolsa"), Bd("DN_entrada")],
[Ad("ralo", "Entrada do ralo linear", "DN_entrada", "0", "Altura", "0", m("cima"))], od,
"adaptador_linear_tg", { diam: "Diametro", d1: "D_bolsa", alt: "Altura", h1: "Prof_bolsa" }, ["-Diametro/2", "0", "-Diametro/2", "Diametro", "Altura", "Diametro"]);
})();
U.forEach(function (ld) {
if (ld.id === "hid-conjunto-reservatorios-motobomba") ld.geo.forEach(function (md) { md.instancia = true; });
if (ld.id === "hid-motobomba-centrifuga") ld.geo.forEach(function (md) { if (md.nome === "Vazao_m3h" || md.nome === "Altura_manometrica_m") md.instancia = true; });
});
Object.keys(lb).forEach(function (ld) { Xa[ld] = lb[ld]; });
var ec = { "hid-caixa-sifonada": "Diametro_corpo", "hid-caixa-gordura": "", "hid-caixa-inspecao": "", "hid-caixa-areia": "" };
var fc = { "hid-caixa-sifonada": "-Altura - Prolongador", "hid-caixa-gordura": "-(Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))",
"hid-caixa-inspecao": "-max(Altura; Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "-max(Altura + Bolsao; Tampa_esp + Corpo_altura)" };
var gc = { "hid-caixa-sifonada": "-Prolongador", "hid-caixa-gordura": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-inspecao": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "0" };
function hc(ld, md) {
var nd = "(" + String(md.y) + ")", od = "se((" + String(md.dn || 0) + ") > 0; (" + String(md.dn || 0) + "); 100)", pd = "((" + od + " + 16)/2000)";
var qd = md.papel === "saida" ? nd + " + " + pd + " <= 0.001" : nd + " + " + od + "/2000 + 0.005 <= (" + gc[ld.id] + ") + 0.001";
return "se(" + qd + "; 1; 0) * se(" + nd + " - " + pd + " >= (" + fc[ld.id] + ") - 0.001; 1; 0)";
}
function ic(ld, md) {
g(ld.conectores).forEach(function (nd, od) {
var pd = "b" + od, qd = nd.dir || { x: 0, y: 0, z: 0 };
nd.cabe = hc(ld, nd); md.p[pd + "k"] = nd.cabe;
md.p[pd + "x"] = String(nd.x); md.p[pd + "y"] = String(nd.y); md.p[pd + "z"] = String(nd.z);
md.p[pd + "dx"] = String(qd.x || 0); md.p[pd + "dy"] = String(qd.y || 0); md.p[pd + "dz"] = String(qd.z || 0);
md.p[pd + "n"] = String(nd.dn || 0); md.p[pd + "p"] = nd.papel === "saida" ? "2" : "1"; md.p[pd + "v"] = nd.visivel ? "se(" + nd.visivel + "; 1; 0)" : "1";
});
if (ec[ld.id]) md.p.dc = ec[ld.id];
}
function jc(ld, md) {
return { id: "forma", nome: ld.nome, forma: "gerada", gerador: md.g, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(md.p)), material: "Material",
env: { x: md.env[0], y: md.env[1], z: md.env[2], dx: md.env[3], dy: md.env[4], dz: md.env[5] } };
}
var kc = { "hid-torneira": 6, "hid-misturador": 1 };
function lc(ld, md, nd, od, pd) { U.forEach(function (qd) { if (qd.id === ld) qd.geo.forEach(function (rd) { if (rd.nome === md) { rd.le = nd; rd.faixa = od; if (pd) rd.desc = pd; } }); }); }
lc("hid-bacia-caixa-acoplada", "Prof_caixa", n("L"), [0.1, 0.26], "Profundidade da caixa acoplada (letra L do desenho: Celite pág. 19/32)");
lc("hid-mictorio", "Largura", n("B"), [0.2, 0.6], "Largura (letra B: no desenho da pág. 52 o B é a largura, o A a profundidade)");
lc("hid-mictorio", "Profundidade", n("A"), [0.2, 0.6], "Profundidade (letra A do desenho, pág. 52)");
["hid-torneira", "hid-misturador"].forEach(function (ld) {
var md = ld === "hid-torneira" ? Qa : Ra;
["Largura", "Altura", "Profundidade"].forEach(function (nd, od) {
lc(ld, nd, function (pd) { var qd = md(f(pd.descricao)); return { v: Sa[ld][qd][od], origem: "interpretado", nota: kc[ld] === qd ? "medida estimada: o catálogo não traz desenho cotado deste uso" : "medida de referência: desenho cotado de um modelo do mesmo uso no catálogo Docol" }; }, null, nd + " (desenho cotado do mesmo uso no catálogo geral Docol)");
});
});
U.forEach(function (ld) {
var md = Ca && Xa[ld.id];
if (md && Ca.existe(md.g)) {
md.x.forEach(function (nd) { if (!ld.geo.some(function (od) { return od.nome === nd.nome; })) ld.geo.push(nd); });
if (ec[ld.id] != null) ic(ld, md);
ld.solidos = [jc(ld, md)];
if (ld.avisos.indexOf(Da) < 0) ld.avisos.push(Da);
} else if (va[ld.id]) ld.solidos = va[ld.id]();
});
U.forEach(function (ld) {
if (ld.id !== "hid-chuveiro") return;
ld.solidos = ld.solidos.concat([
{ id: "misturador-aq-canopla", nome: "Registro do misturador (água quente): canopla", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "0", raio: "Canopla_diametro/2", altura: "Canopla_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" },
{ id: "misturador-aq-volante", nome: "Registro do misturador (água quente): volante", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "Canopla_altura", raio: "Volante_diametro/2", altura: "Volante_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" }]);
ld.geo.push(
E("Canopla_diametro", 0.058, null, "Diâmetro da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 58 mm)"),
E("Canopla_altura", 0.04, null, "Altura da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: 40 mm)"),
E("Volante_diametro", 0.057, null, "Diâmetro do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 57 mm)"),
E("Volante_altura", 0.025, null, "Altura do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: 25 mm)"));
});
var mc = (function () { var ld = b("Marmoraria", "marmoraria.js"); return (ld && ld.REGRA) || {}; })();
U.forEach(function (ld) {
if (ld.id !== "hid-cuba-apoio") return;
var md = "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", nd = "Distancia_parede > Profundidade/2";
var od = "se(Modelo_cuba = 1; max(-Profundidade/2 - 0.05; -Distancia_parede + 0.03); -Profundidade/2 + min(0.08; Profundidade*0.2))";
var pd = "max(-Distancia_parede + 0.03; -Profundidade/2 + Torneira_recuo)", qd = "se(Torneira_recuo = 0; " + od + "; " + pd + ")", rd = " e Torneira_recuo = 0";
var sd = "se(Modelo_cuba = 1; 0; Altura_cuba*se(Modelo_cuba = 2; 0.45; 1))";
ld.solidos = ld.solidos.concat([
{ id: "engate-af", nome: "Engate flexível da água fria (do ponto na parede à torneira)", forma: "cilindro", eixo: "z", x: "Agua_afastamento/2", y: md, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + qd + "))", material: "Metal cromado", visivel: nd, naParede: true },
{ id: "engate-aq", nome: "Engate flexível da água quente (do ponto na parede ao misturador)", forma: "cilindro", eixo: "z", x: "-Agua_afastamento/2", y: md, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + qd + "))", material: "Metal cromado", visivel: "Agua_quente e (" + nd + ")", naParede: true },
{ id: "engate-af-x", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: md, z: od, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + nd + ") e Torneira_de_parede = 0" + rd },
{ id: "engate-af-x-ficha", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: md, z: pd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + nd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
{ id: "engate-aq-x", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: md, z: od, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + nd + ") e Torneira_de_parede = 0" + rd },
{ id: "engate-aq-x-ficha", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: md, z: pd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + nd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
{ id: "engate-sobe", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: md, z: od, raio: "Engate_diametro/2", altura: "max(0.01; " + sd + " - (" + md + "))", material: "Metal cromado", visivel: "(" + nd + ") e Torneira_de_parede = 0" + rd },
{ id: "engate-sobe-ficha", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: md, z: pd, raio: "Engate_diametro/2", altura: "max(0.01; se(Torneira_recuo < 0; 0; Borda_tampo) - (" + md + "))", material: "Metal cromado", visivel: "(" + nd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true }]);
ld.geo.push(
Fa("Torneira_de_parede", "simnao", false, "Instalação", "Torneira de PAREDE (o ponto de água sobe para 220 mm acima do tampo, Deca p.116); desligado = torneira de MESA (ponto 220 mm abaixo do tampo)"),
Fa("Agua_quente", "simnao", false, "Instalação", "Misturador (água fria + quente): dois pontos a ±Agua_afastamento/2 do eixo; desligado = torneira só de água fria (um ponto, a Agua_afastamento/2 do eixo: o esgoto da cuba entra na parede no eixo e a água não cruza com ele — critério RA R-C3, N23 26/10/2026)"),
Fa("Torneira_recuo", "comprimento", 0, "Forma 3D", "Da borda de trás da cuba ao eixo da torneira, lido no desenho do código; negativo = a louça não tem furo e a torneira sai do tampo; 0 = a posição da forma geral"),
Fa("Borda_tampo", "comprimento", 0, "Forma 3D", "Altura da mesa da torneira acima do tampo, lida no desenho do código; 0 = a da forma geral"),
E("Distancia_parede", 0.275, null, "Do eixo da cuba à face da parede atrás dela (m). Padrão = a bancada de 0,55 m com a cuba centrada (js/marmoraria.js); o Traçar automaticamente mede a parede e acerta"),
E("Agua_abaixo_tampo", nc(mc.aguaAbaixoTampo) || 0.22, null, "Ponto de água da torneira de MESA abaixo da face do tampo — Deca p.116 (220 mm)"),
E("Agua_acima_tampo", nc(mc.metalParedeAcimaTampo) || 0.22, null, "Ponto de água da torneira de PAREDE acima da face do tampo — Deca p.116 (170 a 220 mm; adotado 220)"),
E("Agua_afastamento", nc(mc.entrePontosAgua) || 0.2, null, "Afastamento entre os pontos de água fria e quente do misturador — Deca p.116 (200 mm)"),
E("Engate_diametro", 0.016, null, "Diâmetro do engate flexível desenhado (geometria de desenho)"),
F("DN_agua", null, "DN da água"));
});
function nc(ld) { var md = Number(ld); return isFinite(md) && md > 0 ? md : 0; }
function oc(ld, md, nd, od) { return { nome: ld, tipoDado: md, escopo: "tipo", valor: nd, grupo: k, descricao: od }; }
var pc = [
oc("Fabricante", "texto", "", "Fabricante do produto"), oc("Linha", "texto", "", "Linha/ficha do catálogo"), oc("Codigo", "texto", "", "Código do fabricante (não é código SINAPI)"),
oc("Descricao_ficha", "texto", "", "Descrição como impressa no catálogo"), oc("Link_ficha", "texto", "", "Endereço da ficha/catálogo do fabricante"),
oc("Arquivo_ficha", "texto", "", "Nome do PDF guardado na biblioteca técnica"), oc("Edicao_ficha", "texto", "", "Edição/revisão da ficha"),
oc("Pagina_ficha", "inteiro", 0, "Página do PDF onde o produto aparece (0 = família genérica, sem ficha)"), oc("Pagina_cotas", "inteiro", 0, "Página do PDF com a tabela de cotas (0 = não há)"),
oc("Vazao_L_min", "numero", 0, "Vazão do catálogo em L/min (0 = o catálogo não informa; vazão de projeto vem do motor de norma)"),
oc("Pressao_min_kPa", "numero", 0, "Pressão mínima de operação do catálogo (kPa; 0 = não informa)"), oc("Pressao_max_kPa", "numero", 0, "Pressão máxima de operação do catálogo (kPa; 0 = não informa)"),
oc("Pressao_texto", "texto", "", "Pressão como impressa no catálogo"), oc("Cotas_ficha", "texto", "", "Cotas brutas da ficha em mm (letras do desenho)"),
oc("Link_fabricante", "texto", "", "Página do produto no site do fabricante"), oc("Preco_referencia", "numero", 0, "Preço de referência lido (R$; 0 = não lido) — NÃO entra no orçamento"),
oc("Preco_fonte", "texto", "", "Onde o preço de referência foi lido (loja/anúncio)"), oc("Preco_data", "texto", "", "Data da leitura do preço de referência (AAAA-MM-DD)"),
oc("Origem_hidraulica", "texto", "", "ficha = valores do catálogo do fabricante; norma = mínimo da NBR 5626 (sem ficha); vazio = não é aparelho de consumo"),
oc("Fonte_hidraulica", "texto", "", "Documento, item/tabela e página de cada valor hidráulico do tipo"),
oc("A_conferir", "simnao", true, "Sim = há cota/posição/DN que o catálogo não dá ou que é leitura de letra do desenho"),
oc("Conferir", "texto", "", "Lista do que conferir neste tipo (ver também HidFamilias.avisosDoTipo)"),
oc("Sistemas_RA", "texto", "", "Sistemas dos conectores (biminst)")
];
var qc = [];
function rc(ld) {
var md = f(ld.descricao).split("|").map(function (od) { return od.trim(); }), nd;
if (ld.fabricante === "Celite") {
nd = md.filter(function (od) { return od && !/[a-z]{3}/.test(od); });
if (nd.length) return nd.join(" ").replace(/\s+/g, " ").slice(0, 80);
}
return f(ld.descricao).replace(/\s*\|\s*/g, " · ").replace(/\s+/g, " ").slice(0, 80);
}
var sc = { dim: {}, dimTexto: {}, dados: {}, conectores: [], descricao: "", dn: null };
function tc(ld, md, nd, od) {
var pd = ld.le ? ld.le(md || sc) : null;
if (md && pd && ld.faixa && (pd.v < ld.faixa[0] || pd.v > ld.faixa[1])) {
qc.push({ familia: nd, tipo: od, param: ld.nome, letra: pd.letra || "", valorMm: pd.bruto != null ? pd.bruto : Math.round(pd.v * 1000),
motivo: "cota fora da faixa plausível — leitura da letra descartada, usado o padrão (tabela provavelmente de outro produto)" });
return { rejeitado: true, v: null, origem: "padrao" };
}
return pd;
}
function uc(ld) {
var md = [];
Object.keys(ld.dim).forEach(function (nd) { md.push(nd + "=" + ld.dim[nd]); });
Object.keys(ld.dimTexto).forEach(function (nd) { md.push(nd + "=" + ld.dimTexto[nd]); });
if (!md.length) Object.keys(ld.dados || {}).forEach(function (nd) { if (/^(largura|altura|espessura|comprimento|profundidade|diametro)_mm$/.test(nd) && typeof ld.dados[nd] === "number") md.push(nd.replace(/_mm$/, "") + "=" + ld.dados[nd]); });
return md.join("; ");
}
function vc(ld) { return ld.sistemas.join(","); }
function wc(ld) {
var md = [], nd = {};
pc.forEach(function (od) { md.push(JSON.parse(JSON.stringify(od))); });
md.forEach(function (od) { if (od.nome === "Sistemas_RA") od.valor = vc(ld); });
ld.geo.forEach(function (od) {
var pd = od.def, qd = od.le ? tc(od, null, ld.id, "") : null;
if (qd && qd.v != null && (od.grupo === "Instalação" || od.ehDN)) pd = qd.v;
if (nd[od.nome]) return; nd[od.nome] = 1;
md.push({ nome: od.nome, tipoDado: od.tipoDado, escopo: od.grupo === "Instalação" || od.instancia ? "instancia" : "tipo", valor: pd, grupo: od.grupo, descricao: od.desc });
if (od.opcoes) md[md.length - 1].opcoes = od.opcoes.slice();
if (od.semConferir && od.grupo === "Dimensões") md[md.length - 1].soNumaOrientacao = true;
});
g(ld.extraDados).forEach(function (od) { md.push({ nome: od[0], tipoDado: "numero", escopo: "tipo", valor: 0, grupo: k, descricao: od[2] + " (0 = o catálogo não informa)" }); });
md.push({ nome: "Material", tipoDado: "material", escopo: "tipo", valor: ld.material || "", grupo: "Materiais", descricao: "Material de aparência" });
return md;
}
var xc = {
"hid-bacia-caixa-acoplada": { ok: function (ld) { return ld.F >= 300 && ld.F <= 305 && ld.H === 200 && (ld.G === 150 || ld.G === 190) && ld.L > 100 && ld.L < 260; },
letra: { Comprimento: "A", Largura: "B", Altura_borda: "C", Altura_total: "D", Prof_caixa: "L" }, pos: { Esgoto_parede: "F", Agua_altura: "H", Agua_lateral: "G" } },
"hid-bacia-convencional": { ok: function (ld) { return ld.E === 260 && ld.F === 330 && ld.A > 400 && ld.A < 700; },
letra: { Comprimento: "A", Largura: "B", Altura_borda: "C" }, pos: { Esgoto_parede: "E", Agua_altura: "F", Agua_lateral: "0" } }
};
function yc(ld, md, nd, od) {
var pd = xc[ld], qd = od && od.dim; if (!pd || !qd || !pd.ok(qd)) return false;
if (pd.letra[md]) return true;
var rd = pd.pos[md]; if (!rd) return false;
var sd = rd === "0" ? 0 : qd[rd] / 1000; return typeof nd === "number" && typeof sd === "number" && Math.abs(Math.abs(nd) - sd) < 0.0005;
}
function zc(ld, md) {
var nd = {}, od = [], pd = [], qd = md.fabricante + " " + md.codigo + " — " + rc(md);
var rd = c.fonte(md);
nd.Fabricante = md.fabricante; nd.Linha = md.linha; nd.Codigo = md.codigo; nd.Descricao_ficha = f(md.descricao).replace(/\s*\|\s*/g, " | ");
nd.Link_ficha = md.fonte.url; nd.Arquivo_ficha = md.fonte.arquivo; nd.Edicao_ficha = md.fonte.edicao;
nd.Pagina_ficha = md.fonte.pagina; nd.Pagina_cotas = md.fonte.paginaDim || 0;
nd.Vazao_L_min = md.vazao_L_min != null ? md.vazao_L_min : 0;
nd.Pressao_min_kPa = md.pressaoMin_kPa != null ? md.pressaoMin_kPa : 0; nd.Pressao_max_kPa = md.pressaoMax_kPa != null ? md.pressaoMax_kPa : 0;
nd.Pressao_texto = md.pressaoTexto; nd.Cotas_ficha = uc(md);
ld.geo.forEach(function (sd) {
var td = sd.le ? tc(sd, md, ld.id, qd) : null;
if (td && td.rejeitado) { od.push(sd.nome + " (letra " + (qc[qc.length - 1].letra) + " = " + qc[qc.length - 1].valorMm + " mm descartada: fora da faixa plausível)"); pd.push("Cota " + sd.nome + ": a letra da ficha trouxe valor fora da faixa plausível; usado o padrão."); return; }
if (td && td.v != null) {
nd[sd.nome] = sd.ehDN || typeof td.v !== "number" ? td.v : i(td.v);
if (td.origem !== "catalogo" && !yc(ld.id, sd.nome, td.v, md)) od.push(sd.nome + (sd.ehDN ? " (DN vindo de regra/interpretação)" : td.letra ? " (letra " + td.letra + ")" : td.nota ? " (" + td.nota + ")" : (td.origem === "interpretado" ? " (interpretado da ficha: " + td.v + ")" : " (regra de instalação Deca)")));
} else if (!sd.semConferir) od.push(sd.nome + (sd.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"));
});
g(ld.extraDados).forEach(function (sd) { var td = md.dados[sd[1]]; if (typeof td === "number") nd[sd[0]] = td; });
if (md.fabricante === "Amanco Wavin" && md.tipo === "caixa_sifonada" && typeof md.dim.A === "number") { }
if (f(md.dados.bitolaCatalogo)) nd.Cotas_ficha = (nd.Cotas_ficha ? nd.Cotas_ficha + "; " : "") + "bitola_catalogo=" + md.dados.bitolaCatalogo;
if (md.dimLetras) pd.push(Q);
pd = pd.concat(ld.avisos);
nd.Conferir = od.join("; ");
nd.A_conferir = od.length > 0;
return { id: "t-" + md.id, nome: qd, valores: nd, fonte: rd.texto, avisos: pd, conferir: od };
}
function Ac(ld) {
var md = ld.geo.filter(function (nd) { return !nd.semConferir; }).map(function (nd) { return nd.nome + (nd.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"); });
return { id: "t-generico", nome: "Genérico (sem produto no catálogo) — a conferir",
valores: { Fabricante: "(sem produto no catálogo)", Conferir: md.join("; "), A_conferir: true }, fonte: "", avisos: ld.avisos.slice(), conferir: md };
}
var Bc = {
"hid-torneira": [/Lavatório de Mesa$/, /Lavatório de Mesa Bica Alta$/, /Lavatório de Parede$/, /Lavatório de Mesa PressMatic/, /Cozinha de Mesa 1\/2”$/, /Cozinha de Parede 1\/2” e 3\/4”$/, /Jardim\/Tanque/, /Longa de Parede/],
"hid-misturador": [/Misturador para Lavatório de Mesa$/, /Misturador para Lavatório de Mesa Bica Alta$/, /Misturador para Lavatório de Parede$/, /Misturador Monocomando para Lavatório de Mesa$/,
/Misturador para Cozinha de Mesa( 1\/2”)?$/, /Misturador para Cozinha de Parede( 1\/2” e 3\/4”)?$/, /Misturador Monocomando para Cozinha de Mesa$/, /Misturador para Bidê$/]
};
var Cc = {
"hid-bacia-caixa-acoplada": 0.15, "hid-caixa-descarga-embutida": 0.15, "hid-bacia-convencional": 1.7, "hid-valvula-descarga": 1.7,
"hid-lavatorio-coluna": 0.15, "hid-lavatorio-suspenso": 0.15, "hid-cuba-apoio": 0.15, "hid-pia-cozinha": 0.25, "hid-tanque-lavar": 0.25, "hid-mictorio": 0.15,
"hid-chuveiro": 0.2, "hid-ducha-higienica": 0.2, "hid-ducha-eletrica": 0.1,
"hid-torneira": function (ld) { return /Cozinha|Pia/i.test(ld) ? 0.25 : /Jardim|Tanque|Longa/i.test(ld) ? 0.2 : 0.15; },
"hid-misturador": function (ld) { return /Bidê/i.test(ld) ? 0.1 : /Cozinha/i.test(ld) ? 0.25 : /Banheira/i.test(ld) ? 0.3 : /Chuveiro|Ducha/i.test(ld) ? 0.2 : 0.15; },
"hid-aquecedor-gas": null, "hid-aquecedor-eletrico-passagem": null, "hid-boiler-eletrico": null, "hid-boiler-gas": null
};
var Dc = "NBR 5626:2020, 6.9.2 (pressão dinâmica mínima no ponto de utilização, 10 kPa)", Ec = "NBR 5626:2020, 6.9.4 (pressão estática máxima, 400 kPa)",
Fc = "NBR 5626:1998, Tabela A.1 (vazão de projeto; via RHEINHEIMER, TCC UFRGS 2022, p.33 — fonte secundária)";
function Gc(ld) {
if (!Object.prototype.hasOwnProperty.call(Cc, ld.id)) return;
var md = Cc[ld.id];
ld.tipos.forEach(function (nd) {
var od = nd.valores, pd = [], qd = false, rd = od.Vazao_L_min > 0 || od.Pressao_min_kPa > 0 || od.Pressao_max_kPa > 0;
if (!(od.Vazao_L_min > 0)) {
var sd = typeof md === "function" ? md(String(nd.nome)) : md;
if (sd > 0) { od.Vazao_L_min = Math.round(sd * 60 * 100) / 100; pd.push("vazão " + od.Vazao_L_min + " L/min: " + Fc); qd = true; }
else pd.push("vazão: a Tabela A.1 não tem linha para este aparelho — usar a da ficha do modelo");
} else pd.push("vazão " + od.Vazao_L_min + " L/min: ficha do fabricante");
if (!(od.Pressao_min_kPa > 0)) { od.Pressao_min_kPa = 10; pd.push("pressão mínima 10 kPa: " + Dc); qd = true; } else pd.push("pressão mínima " + od.Pressao_min_kPa + " kPa: ficha do fabricante");
if (!(od.Pressao_max_kPa > 0)) { od.Pressao_max_kPa = 400; pd.push("estática máxima 400 kPa: " + Ec); qd = true; } else pd.push("pressão máxima " + od.Pressao_max_kPa + " kPa: ficha do fabricante");
od.Origem_hidraulica = qd ? (rd ? "ficha + norma" : "norma") : "ficha";
od.Fonte_hidraulica = pd.join("; ");
});
}
var Hc = {
"hid-caixa-gordura": { tipo: /^t-tigre-100019323/, v: { Corpo_diametro: 0.295, Corpo_altura: 0.399, Largura_bocais: 0.392, Tampa_lado: 0.348, Tampa_esp: 0.05, Porta_tampa_lado: 0.388, Bocas_abaixo_topo: 0.05,
Altura: 0.1, DN_entrada: 75, DN_saida: 100, Diametro: 0.3, Estilo_tigre: true, Volume_retencao_L: 18,
Cotas_ficha: "D=295; E=392; h=449; C=5 cm; Dn1=50; Dn2=75; Dn3=100; tampa A=B=348, porta-tampa C=388, E=50 (ficha Tigre nov/2018 + tigre.com.br)",
Link_fabricante: "https://www.tigre.com.br/produto/caixa-de-gordura-dn-100", Link_ficha: "https://tigresite.s3.amazonaws.com/fichastecnica/default/files/produtos/ficha-tecnica/FT_Caixa%20de%20Gordura-compactado%20%281%29.pdf",
Edicao_ficha: "ficha técnica Tigre Caixas de Gordura (nov/2018) e página do produto (lida em 14/11/2026)", Pagina_ficha: 1, Pagina_cotas: 4,
Preco_referencia: 373.7, Preco_fonte: "Amazon BR, anúncio Caixa de gordura DN 100 Tigre (busca do Rogério, print de 14/11/2026)", Preco_data: "2026-11-14" },
conferir: ["Diametro (D = 295 arredondado a 300 para o desenho)", "Corpo_altura (h = 449 menos a tampa de 50: leitura do desenho)", "Altura (ponto de saída a C = 5 cm do topo do corpo + a tampa)", "Boca DN 100: a ficha não cota o eixo nem a ponta; a foto da ficha indica 122 mm abaixo do topo e 218 mm do centro (no modelo, 100 e 196 mm)", "DN_entrada 75 = a entrada Dn2 da ficha; as duas laterais (Dn1) são DN 50"] },
"hid-caixa-inspecao": { tipo: /^t-tigre-27801056/, v: { Corpo_diametro: 0.3, Corpo_altura: 0.199, Largura_bocais: 0.458, Largura_bocais_z: 0.458, Tampa_lado: 0.348, Tampa_esp: 0.05, Porta_tampa_lado: 0.388,
Bocas_abaixo_topo: 0.109, Altura: 0.159, DN_entrada: 100, DN_saida: 100, Diametro: 0.3, Estilo_tigre: true,
Cotas_ficha: "ficha Tigre caixa de inspeção ESG DN100: A=388 (porta-tampa), C=458 (nos bocais), D=300 (corpo), H=249; 4 x DN 100; tampa A=B=348, E=50",
Link_fabricante: "https://www.aecweb.com.br/produto/caixa-de-inspecao-tigre/12995", Link_ficha: "https://www.aecweb.com.br/produto/caixa-de-inspecao-tigre/12995",
Edicao_ficha: "AECweb (página da Tigre, lida em 14/11/2026); tampa: ficha técnica Tigre da linha (nov/2018, p.4)", Pagina_ficha: 1, Pagina_cotas: 1,
Preco_referencia: 0, Preco_fonte: "sem preço lido do modelo 27801056 (as ofertas da busca são de outros modelos)", Preco_data: "" },
conferir: ["Corpo_altura (H = 249 menos a tampa de 50)", "Altura (ponto de saída: Bocas_abaixo_topo + a tampa de 50 mm; derivada, leitura do desenho)", "Largura_bocais e Largura_bocais_z (Ø 300 + as bolsas DN 100: leitura da foto, a ficha não cota)", "Bocas_abaixo_topo (meia altura do corpo: foto)"] }
};
function Ic() { var ld = a.HidGeoDados || (typeof require === "function" ? (function () { try { return require("./biminstgeodados.js"); } catch (md) { return null; } })() : null); return (ld && (ld.pecas || (a.HidGeoDados && a.HidGeoDados.pecas))) || null; }
function Jc(ld) {
if (ld.id !== "hid-caixa-sifonada") return;
var md = (Ic() || {}).caixa_sifonada; if (!md) return;
var nd = [];
ld.tipos.forEach(function (od) {
var pd = od.valores; if (pd.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(pd.Descricao_ficha || "")) || !(pd.Largura > 0) || !(pd.Altura > 0)) return;
if (!md[Math.round(pd.Largura * 1000) + "x" + Math.round(pd.Altura * 1000) + "x" + Math.round(pd.DN_saida || 0)]) return;
var qd = JSON.parse(JSON.stringify(od)); qd.id = od.id + "-ficha"; qd.nome = od.nome + " — medidas da ficha"; od.legado = true; nd.push([od, qd]);
});
nd.forEach(function (od) { var pd = ld.tipos.indexOf(od[0]); ld.tipos.splice(pd, 0, od[1]); });
nd.map(function (od) { return od[1]; }).forEach(function (od) {
var pd = od.valores; if (pd.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(pd.Descricao_ficha || "")) || !(pd.Largura > 0) || !(pd.Altura > 0)) return;
var qd = md[Math.round(pd.Largura * 1000) + "x" + Math.round(pd.Altura * 1000) + "x" + Math.round(pd.DN_saida || 0)]; if (!qd) return;
pd.Peca_ficha = true; pd.Diametro_corpo = qd.diam / 1000; pd.Saida_altura = Math.round(qd.hSaida * 10) / 10000;
pd.Entrada_prof = Math.round(qd.dnEntrada / 2 + 5) / 1000; pd.DN_entrada = qd.dnEntrada; pd.Entradas = qd.entradas;
pd.Cotas_ficha = "Ø corpo " + qd.diam + "; altura " + qd.alt + "; saída a " + qd.hSaida + " do fundo (DN " + qd.dnSaida + "); " + qd.entradas + " entradas DN " + qd.dnEntrada + "; fecho " + qd.fecho + " mm (ficha Amanco p." + qd.pag + ", js/biminstgeodados.js)";
var rd = ["Diametro_corpo e Saida_altura: leitura do desenho cotado da ficha (p." + qd.pag + ") — a mesma do motor de bocas"];
pd.Conferir = rd.join("; "); pd.A_conferir = true; od.conferir = rd;
});
}
function Kc(ld, md) { ld.oculta = true; ld.legado = true; ld.motivoOculta = md; }
function Lc(ld) {
if (ld.id !== "hid-caixa-sifonada") return;
var md = (Ic() || {}).caixa_sifonada; if (!md) return;
var nd = {}, od = [];
ld.tipos.forEach(function (rd) {
var sd = rd.valores; if (sd.Fabricante !== "Tigre" || /-ficha$/.test(rd.id)) return;
var td = String(sd.Descricao_ficha || ""), ud = /bitola_catalogo=(\d+) x (\d+) x (\d+)/.exec(String(sd.Cotas_ficha || ""));
var vd = ud ? ud[1] + "x" + ud[2] + "x" + ud[3] : "";
if (!/^Caixa Sifonada (DN|com Tampa)/.test(td) || !md[vd]) return;
if (/s[óo] o corpo|Redonda|Inox/i.test(td)) { Kc(rd, "variante de grelha/acabamento da bitola " + vd + " (redonda, inox ou só o corpo): o desenho 3D tem uma grelha só; use o tipo da grelha quadrada"); return; }
if (nd[vd]) { Kc(rd, "segundo código da bitola " + vd + " (mesmo corpo e mesma grelha do tipo mostrado)"); return; }
nd[vd] = rd;
var wd = md[vd], xd = JSON.parse(JSON.stringify(rd)), yd = xd.valores;
xd.id = rd.id + "-ficha"; xd.nome = rd.nome + " — medidas da ficha"; rd.legado = true;
yd.Largura = h(parseInt(ud[1], 10)); yd.Profundidade = yd.Largura; yd.Altura = h(parseInt(ud[2], 10)); yd.DN_saida = parseInt(ud[3], 10);
yd.Peca_ficha = true; yd.Diametro_corpo = wd.diam / 1000; yd.Saida_altura = Math.round(wd.hSaida * 10) / 10000;
yd.Entrada_prof = Math.round(wd.dnEntrada / 2 + 5) / 1000; yd.DN_entrada = wd.dnEntrada; yd.Entradas = wd.entradas; yd.Fecho_hidrico_mm = wd.fecho;
yd.Cotas_ficha = "nominal " + vd.replace(/x/g, " x ") + " (catálogo Tigre p.28: C x A x DN do nome do produto); corpo, saída e bocas: Ø " + wd.diam + "; saída a " + wd.hSaida + " do fundo (DN " + wd.dnSaida + "); " + wd.entradas + " entradas DN " + wd.dnEntrada + " — tabela da MESMA bitola nominal (ficha Amanco p." + wd.pag + ", js/biminstgeodados.js)";
var zd = ["Largura, Profundidade e Altura: C x A do nome do produto (interpretado: a ficha Tigre não define o sentido); Entrada_prof, Diametro_corpo, Saida_altura, nº e DN das entradas: a ficha Tigre não cota (interpretado da ficha Amanco p." + wd.pag + ", mesma bitola nominal); conferir com a peça Tigre",
"significado de C x A x DN do nome Tigre: a ficha Tigre não define (adotado o da NBR 8160, o mesmo do nome Amanco)"];
yd.Conferir = zd.join("; "); yd.A_conferir = true; xd.conferir = zd; xd.fonte = "Tigre: " + yd.Edicao_ficha + ", p." + yd.Pagina_ficha + " (bitola) + tabela nominal da ficha p." + wd.pag;
xd.avisos = xd.avisos.concat(["Corpo, grelha e bocas desenhados pelo motor da peça do traçado a partir da tabela da MESMA bitola nominal; a ficha Tigre não cota o desenho — a conferir com a peça Tigre."]);
od.push([rd, xd]);
});
od.forEach(function (rd) { ld.tipos.splice(ld.tipos.indexOf(rd[0]), 0, rd[1]); });
var pd = { "100x150x50": { Altura: 0.155 }, "250x230x75": { DN_entrada: 50 } };
Object.keys(pd).forEach(function (rd) {
var sd = nd[rd]; if (!sd) return;
var td = ld.tipos.filter(function (yd) { return yd.id === sd.id + "-ficha"; })[0]; if (!td) return;
var ud = JSON.parse(JSON.stringify(td)), vd = ud.valores, wd = pd[rd], xd = [];
ud.id = sd.id + "-tg-ficha"; td.legado = true;
if (wd.Altura) { vd.Altura = wd.Altura; xd.push("altura " + Math.round(wd.Altura * 1000) + " mm"); }
if (wd.DN_entrada) { vd.DN_entrada = wd.DN_entrada; vd.Entrada_prof = Math.round(wd.DN_entrada / 2 + 5) / 1000; xd.push("entradas DN " + wd.DN_entrada); }
vd.Cotas_ficha = vd.Cotas_ficha + "; Tigre (família do fabricante e página do produto): " + xd.join(" e ");
vd.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
ld.tipos.splice(ld.tipos.indexOf(td), 0, ud);
});
var qd = { "100x100x50": [101.6, 56], "100x150x50": [101.6, 105], "150x150x50": [150, 105], "150x185x75": [150, 121], "250x172x50": [250, 111], "250x230x75": [250, 169] };
Object.keys(qd).forEach(function (rd) {
var sd = nd[rd]; if (!sd) return;
var td = ld.tipos.filter(function (yd) { return yd.id.indexOf(sd.id + "-") === 0 && !yd.legado; })[0]; if (!td) return;
var ud = JSON.parse(JSON.stringify(td)), vd = ud.valores, wd = qd[rd];
ud.id = sd.id + "-tgc-ficha"; td.legado = true;
vd.Diametro_corpo = wd[0] / 1000; vd.Saida_altura = wd[1] / 1000;
vd.Cotas_ficha = vd.Cotas_ficha + "; desenho Tigre do corpo da mesma bitola (substitui o Ø e a saída da tabela): Ø " + String(wd[0]).replace(".", ",") + " e saída a " + wd[1] + " mm do fundo";
var xd = ["Diametro_corpo e Saida_altura: desenho cotado da Tigre para o corpo da mesma bitola (página Corpo Caixa Sifonada, lida em 26/12/2026)",
"Entrada_prof e posição das entradas: a Tigre não cota", "Largura, Profundidade e Altura: C x A do nome do produto (o sentido de C não é definido pela Tigre)"];
vd.Conferir = xd.join("; "); vd.A_conferir = true; ud.conferir = xd;
vd.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
ud.avisos = (ud.avisos || []).filter(function (yd) { return !/a ficha Tigre não cota o desenho/.test(yd); }).concat(["Ø do corpo e altura da saída pelo desenho Tigre; grelha, fecho e entradas pela tabela da mesma bitola — a conferir com a peça."]);
ld.tipos.splice(ld.tipos.indexOf(td), 0, ud);
});
ld.tipos.forEach(function (rd) {
var sd = rd.valores, td = String(sd.Descricao_ficha || "");
if (rd.oculta || rd.legado || /-ficha$/.test(rd.id)) return;
if (sd.Fabricante === "Tigre" && /Girafácil/.test(td)) Kc(rd, "Girafácil (caixa regulável): a bitola do nome (100x140x50, 150x170x75) não tem forma modelada nem cota de desenho");
else if (sd.Fabricante === "Tigre" && /Reforçada/.test(td)) Kc(rd, "série reforçada: corpo sem forma modelada nem cota de desenho");
else if (/CX SECA|Caixa Seca/i.test(td)) Kc(rd, "caixa seca (sem sifão): o desenho da família é o da sifonada; sem forma modelada da ficha");
});
}
function Mc(ld) {
if (ld.id !== "hid-ralo") return;
var md = [];
ld.tipos.slice().forEach(function (nd) {
var od = nd, pd = od.valores; if (pd.Fabricante !== "Tigre" || /-ficha$/.test(od.id)) return;
var qd = String(pd.Descricao_ficha || ""), rd = /^Ralo Quadrado (\d+) x (\d+) x (\d+)/.exec(qd);
if (rd && /Inox/i.test(qd)) { Kc(od, "mesma bitola 100 x 53 x 40 com grelha inox: o desenho do ralo tem uma grelha só (igual à do tipo branco mostrado)"); return; }
if (rd && !/s[óo] corpo/i.test(qd)) {
od = JSON.parse(JSON.stringify(nd)); pd = od.valores; od.id = nd.id + "-ficha"; od.nome = nd.nome + " — medidas do nome do produto"; nd.legado = true; md.push([nd, od]);
pd.Largura = h(parseInt(rd[1], 10)); pd.Profundidade = pd.Largura; pd.Altura = h(parseInt(rd[2], 10)); pd.DN_saida = parseInt(rd[3], 10);
pd.Cotas_ficha = "nominal " + rd[1] + " x " + rd[2] + " x " + rd[3] + " (catálogo Tigre p.28: grelha x altura x DN da saída do nome do produto)";
var sd = ["Largura, Profundidade, Altura e DN da saída: bitola do nome do produto (interpretado: a ficha Tigre não cota o desenho); conferir com a peça Tigre"];
pd.Conferir = sd.join("; "); pd.A_conferir = true; od.conferir = sd; return;
}
if (/Linear/i.test(qd)) Kc(od, "ralo linear: movido para a família Ralo linear (hid-ralo-linear), com forma de canal; este tipo fica só para o projeto salvo abrir igual");
else if (/s[óo] corpo/i.test(qd)) Kc(od, "só o corpo (sem grelha): o desenho do ralo é o completo com grelha");
else Kc(od, "o nome do produto traz só a grelha e o DN (100 x 40), sem a altura do corpo: cota sem fonte");
});
md.forEach(function (nd) { ld.tipos.splice(ld.tipos.indexOf(nd[0]), 0, nd[1]); });
}
function Nc(ld) {
if (ld.id !== "hid-caixa-areia") return;
ld.tipos.forEach(function (md) {
if (md.valores.Fabricante === "Tigre" && !md.oculta) Kc(md, "tipo Tigre da caixa de inspeção sem cotas de desenho e sem DN (reserva); a caixa de areia usa a Amanco DN300 da ficha");
});
}
var Oc = {
"27958001": [87.4, 56, 83], "27958281": [87.4, 56, 83], "27958028": [83, 60.6, 90.2], "27958303": [83, 60.6, 90.2], "27958044": [96.5, 68.5, 100.8], "27958320": [96.5, 68.5, 100.8],
"27958060": [120.5, 83.6, 112.8], "27958346": [120.5, 83.6, 112.8], "27958087": [142.7, 96.7, 138.9], "27958362": [142.7, 96.7, 138.9], "27958109": [173.5, 115.8, 160.9], "27958389": [173.5, 115.8, 160.9],
"27950302": [83.7, 32.7, 54.9], "27950310": [89.7, 40.6, 62.7], "27950329": [117, 52.4, 77], "27950337": [124.1, 56.5, 86.6], "27950345": [159.9, 75.3, 106.5], "27950353": [160, 86, 118.8],
"27940102": [66, 65.7, 136.9], "27940510": [67.6, 65.7, 129.7]
};
function Pc(ld) {
if (!/^hid-registro-(gaveta|pressao|esfera)$/.test(ld.id)) return;
ld.tipos.forEach(function (md) {
var nd = md.valores, od = Oc[String(nd.Codigo)]; if (nd.Fabricante !== "Tigre" || !od) return;
var pd = /^hid-registro-esfera$/.test(ld.id) ? 0 : Math.min(0.32 * od[1], 22) * 1.15;
nd.Comprimento = h(od[0]); nd.Profundidade = h(od[1]); nd.Altura = h(od[2] - pd);
nd.Cotas_ficha = (nd.Cotas_ficha ? nd.Cotas_ficha + "; " : "") + "caixa do fabricante (cód. " + nd.Codigo + "): comprimento " + od[0] + ", largura " + od[1] + ", altura total " + od[2] + " mm" + (pd ? "; Altura do parâmetro (medida do eixo) = " + (Math.round((od[2] - pd) * 10) / 10) + " mm = altura total menos o corpo abaixo do eixo (" + (Math.round(pd * 10) / 10) + " mm)" : "");
var qd = String(nd.Conferir || "").split("; ").filter(function (rd) { return rd && !/\(padrão de reserva\)$/.test(rd); });
nd.Conferir = qd.join("; "); md.conferir = (md.conferir || []).filter(function (rd) { return !/\(padrão de reserva\)$/.test(rd); });
if (!qd.length) nd.A_conferir = false;
md.avisos = (md.avisos || []).filter(function (rd) { return rd !== T; });
md.avisos.push("Comprimento, largura e altura: a caixa do registro do fabricante (cód. " + nd.Codigo + ", tabela de cotas); a forma é desenho RA (a conferir os detalhes).");
});
}
function Qc(ld) {
var md = Hc[ld.id]; if (!md) return;
var nd = [];
ld.tipos.forEach(function (od) { if (md.tipo.test(od.id) && !/-ficha$/.test(od.id)) nd.push(od); });
nd.forEach(function (od) {
var pd = JSON.parse(JSON.stringify(od)); pd.id = od.id + "-ficha"; pd.nome = od.nome + " — medidas da ficha"; od.legado = true;
Object.keys(md.v).forEach(function (qd) { pd.valores[qd] = md.v[qd]; });
pd.valores.Conferir = md.conferir.join("; "); pd.valores.A_conferir = true; pd.conferir = md.conferir.slice();
pd.fonte = "Tigre: " + md.v.Edicao_ficha;
ld.tipos.splice(ld.tipos.indexOf(od), 1); ld.tipos.unshift(pd); ld.tipos.splice(1, 0, od);
ld.tipoIcone = pd.id;
});
}
var Rc = {
"hid-caixa-gordura": { pag: 7, v: { Corpo_diametro: 0.308, Corpo_altura: 0.461, Largura_bocais: 0.422, Tampa_lado: 0.321, Tampa_esp: 0.047, Altura: 0.166, DN_saida: 100, DN_entrada: 75, Bocal_saida: 0.231, Bocal_entrada: 0.19, Desnivel_entrada: 0.043 },
cotas: "A=308; B=461; C=422; E=508; F=321; G=47; D1=DN100 (saída); D2=DN75; D3=DN50/40",
itens: { "21524": { Com_tampa: true, Com_cesto: true }, "13152": { Com_tampa: false, Com_cesto: false }, "21523": { Com_tampa: false, Com_cesto: true } } },
"hid-caixa-inspecao": { pag: 8, v: { Corpo_diametro: 0.332, Corpo_altura: 0.201, Largura_bocais: 0.424, Largura_bocais_z: 0.386, Tampa_lado: 0.321, Tampa_esp: 0.047, Altura: 0.165, DN_saida: 100, DN_entrada: 100, Bocal_saida: 0.231, Bocal_entrada: 0.193, Desnivel_entrada: 0.029 },
cotas: "A=332; B=201; C1=424; C2=386; E=248; F=321; G=47; D1=D2=DN100",
itens: { "23122": { Com_tampa: true }, "13154": { Com_tampa: false, pag: 9 } } }
};
function Sc(ld) {
var md = Rc[ld.id]; if (!md) return;
ld.tipos.filter(function (nd) { return nd.valores.Fabricante === "Amanco Wavin" && md.itens[nd.valores.Codigo] && !/-ficha$/.test(nd.id); }).forEach(function (nd) {
var od = JSON.parse(JSON.stringify(nd)), pd = od.valores, qd = md.itens[pd.Codigo], rd = qd.pag || md.pag;
od.id = nd.id + "-ficha"; od.nome = nd.nome + " — medidas da ficha"; nd.legado = true;
Object.keys(md.v).forEach(function (td) { pd[td] = md.v[td]; });
pd.Estilo_amanco = true; pd.Com_tampa = qd.Com_tampa; pd.Com_cesto = !!qd.Com_cesto; pd.Pagina_cotas = rd;
pd.Cotas_ficha = md.cotas + " (Amanco Wavin FT FTC000003, pág. " + rd + ")";
var sd = ["Altura (eixo da saída abaixo do piso), Desnivel_entrada, Bocal_saida e Bocal_entrada: a ficha não os cota (interpretada da ficha, pág. " + md.pag + ": lida em escala no desenho)"];
pd.Conferir = sd.join("; "); pd.A_conferir = true; od.conferir = sd;
od.avisos = g(nd.avisos).filter(function (td) { return td !== Q && td !== R && !/Tigre sem cotas/.test(td); });
if (!qd.Com_tampa) od.avisos.push("O corpo não inclui a tampa: a Amanco vende a tampa com porta-tampa à parte (cód. 13151, pág. 9).");
ld.tipos.splice(ld.tipos.indexOf(nd), 0, od);
});
}
var Tc = { "20500": { C: 114.5, A: 52, B: 94.6, pag: 9 }, "20515": { C: 116.5, A: 52, B: 97.8, pag: 9 }, "10343": { C: 114.5, A: 52, B: 94.6, pag: 9, cinza: true },
"20499": { C: 113.8, A: 52, B: 94.6, pag: 11 }, "10342": { C: 113.8, A: 52, B: 94.6, pag: 11, cinza: true } };
function Uc(ld) {
if (ld.id !== "hid-ralo") return;
ld.tipos.filter(function (nd) { return nd.valores.Fabricante === "Amanco Wavin" && Tc[nd.valores.Codigo]; }).forEach(function (nd) {
var od = JSON.parse(JSON.stringify(nd)), pd = od.valores, qd = Tc[pd.Codigo];
od.id = nd.id + "-lateral"; od.nome = nd.nome + " — medidas da ficha"; nd.legado = true;
pd.Largura = 0.1; pd.Profundidade = 0.1; pd.Altura = h(qd.A); pd.DN_saida = 40; pd.Saida_lateral = true; pd.Saida_x = h(qd.C - 50); pd.Saida_eixo = 0.033;
pd.Corpo_cinza = !!qd.cinza; pd.Grelha_aluminio = !!qd.cinza; pd.Pagina_cotas = qd.pag;
pd.Cotas_ficha = "A=" + qd.A + "; B=" + String(qd.B).replace(".", ",") + "; C=" + String(qd.C).replace(".", ",") + " (Amanco Wavin FT FTC000036, pág. " + qd.pag + ")";
var rd = ["Eixo da saída abaixo do piso: a ficha não o cota (interpretada da ficha, pág. " + qd.pag + ": lida em escala no desenho); ponta do bocal = cota C menos meia grelha (100 do nome do produto)"];
pd.Conferir = rd.join("; "); pd.A_conferir = true; od.conferir = rd;
od.avisos = g(nd.avisos).filter(function (sd) { return sd !== R && !/Tigre/.test(sd); });
ld.tipos.splice(ld.tipos.indexOf(nd), 0, od);
});
var md = -1; ld.tipos.forEach(function (nd, od) { if (md < 0 && nd.valores.Fabricante === "Amanco Wavin" && String(nd.valores.Codigo) === "20514") md = od; });
if (md > 0) ld.tipos.unshift(ld.tipos.splice(md, 1)[0]);
}
function Vc(ld) {
var md = Bc[ld.id]; if (!md) return;
var nd = {};
md.forEach(function (od) {
var pd = ld.tipos.filter(function (qd) { return od.test(String(qd.nome).replace(/^[^—]*— /, "").trim()); })[0];
if (pd) nd[pd.id] = 1;
});
ld.tipos.forEach(function (od) { if (!nd[od.id]) od.legado = true; });
}
function Wc(ld, md) {
c.porTipo("ralo").forEach(function (nd) {
if (nd.fabricante !== "Tigre" || !/Linear/i.test(f(nd.descricao))) return;
var od = zc(md, nd), pd = /(\d+)\s*cm/i.exec(f(nd.descricao));
if (pd && od.valores.Comprimento * 100 === Number(pd[1])) od.valores.Cotas_ficha = (od.valores.Cotas_ficha ? od.valores.Cotas_ficha + "; " : "") + "comprimento " + pd[1] + " cm (nome do produto)";
if (/Invis/i.test(f(nd.descricao))) { od.valores.Grelha_lisa = true; }
ld.tipos.push(od);
});
}
function Xc(ld) {
if (ld.id !== "hid-ralo") return;
[["t-generico-quadrado-10", "Ralo quadrado 10 × 10 cm (genérico)", 0.1, true, false], ["t-generico-quadrado-15", "Ralo quadrado 15 × 15 cm (genérico)", 0.15, true, false],
["t-generico-redondo-100", "Ralo redondo Ø 100 mm (genérico)", 0.1, false, false], ["t-generico-oculto-100", "Ralo oculto 10 × 10 cm — tampa lisa para porcelanato (genérico)", 0.1, true, true]].forEach(function (md) {
var nd = jb(md[0], md[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: md[1], Largura: md[2], Profundidade: md[2], Altura: 0.06, DN_saida: 40, Grelha_quadrada: md[3], Grelha_oculta: md[4] },
"Tipo genérico RA (sem fabricante): lado/diâmetro nominal; demais medidas de reserva", ["Altura e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Largura e Profundidade: medida nominal do tipo genérico (sem fabricante)"]);
nd.avisos = ld.avisos.slice(); ld.tipos.push(nd);
});
}
var Yc = "cuba de inox sem composição de mesma medida (a SINAPI publica 46 × 30 × 12 e 56 × 33 × 12 cm): cotar com o fornecedor";
var Zc = [
["93041", "New Raggi 40 — pia de apoio inox 120 × 52,5 cm", "93041/527", 1.2, 0.525, 0.13, 0, "106772", "A=525; B=1200; C=400; D=340; E=600; G=222,5; cuba de 13 cm; espelho 28 mm; AISI 430; válvula 3½\"",
["Posição e frisos do escorredor, saia da frente e cantos: proporção da foto da ficha"]],
["94024", "Lavínia 56 BL — cuba de embutir inox 56 × 34 cm", "94024/102", 0.59, 0.37, 0.17, 0.3, "", "boca 560×340 R80; aba 590×370; fundo 170; ralo a 112 da borda de trás; recorte 550×330 R75; AISI 304; válvula 4½\"",
["Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
["94007", "Quadrum 50 U — cuba de embutir inox 50 × 40 cm, canto reto", "94007/112", 0.54, 0.44, 0.205, 0.3, "", "boca 500×400 R12; aba 540×440 de cantos chanfrados; fundo 205; ralo a 140 de trás; recorte 500×400 R12; AISI 304 1,0 mm; válvula 4½\"",
["Chanfro da aba: proporção do desenho", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
["93806", "Morgana 60 FX — cuba de sobrepor inox 68,5 × 48,5 cm", "93806/122", 0.685, 0.485, 0.203, 0.3, "", "fora 685×485; boca 600×397; fundo 203; ralo a 342,5 da ponta e 267,5 de trás; recorte 660×460 R30; AISI 304 0,8 mm; válvula 4½\"",
["Recorte das torneiras, furos e cantos: proporção do desenho da ficha", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
["94032", "Isis 2C 34 B6 — cuba dupla de embutir inox 78 × 40 cm", "94032/102", 0.78, 0.398, 0.145, 0.3, "", "fora 780×398; duas bocas 340×340 R100 com 40 entre elas; fundo 145; ralos a 248 da ponta, 284 entre si, 199 de trás; recorte 751×369 R125,3; válvula 4½\"",
["Canto da aba: proporção do desenho", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]]
];
function _c(ld) {
if (ld.id !== "hid-pia-cozinha") return;
ld.servicos = [{ id: "sifao", descricao: "Sifão da pia (desligue \"Com metais\" quando for outra família)", unidade: "un", quantidade: "se(Com_metais; se(Sifao_no_valor; 1; 0); 0)", alternativa: true }];
Zc.forEach(function (md) {
var nd = jb("t-tramontina-" + md[0], "Tramontina " + md[1] + " (" + md[2] + ")", { Fabricante: "Tramontina", Codigo: md[2], Descricao_ficha: md[1], Largura: md[3], Profundidade: md[4],
Altura_cuba: md[5], Distancia_parede: md[6], Sifao_no_valor: true, Pagina_cotas: 2, Pagina_ficha: 2,
Link_ficha: "https://assets.tramontina.com.br/upload/tramon/imagens/TEC/" + md[2].split("/")[0] + "FIP001.pdf", Cotas_ficha: md[8] + " (Tramontina, ficha " + md[2].split("/")[0] + "FIP001, pág. 2)" },
"Tramontina, ficha técnica " + md[2].split("/")[0] + "FIP001, pág. 2", md[9]);
nd.codigos = { sifao: "86883" };
if (md[7]) nd.codigo = md[7]; else nd.semPreco = Yc;
nd.avisos = ["Orçamento (SINAPI 06/2026): " + (md[7] ? "pia " + md[7] : "cuba SEM código — " + Yc) + "; sifão 86883. A torneira é da família Torneira; a pedra (\"Com pedra\") é cotada à parte."];
ld.tipos.push(nd);
});
}
function $c(ld) {
var md = {
id: ld.id, nome: ld.nome, categoria: ld.categoria, hospedagem: "livre", pset: j, origem: "HidCatalogo", aparelhoPrograma: ad[ld.id] || null,
descricao: ld.descricao + " [Gerada do catálogo — não editar à mão; regerar por HidFamilias.]",
avisos: ld.avisos.slice(), sistemas: ld.sistemas.slice(),
parametros: wc(ld), tipos: [], solidos: JSON.parse(JSON.stringify(ld.solidos)), conectores: JSON.parse(JSON.stringify(ld.conectores)),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: ld.nome }
};
if (ld.cortaPiso) md.cortaPiso = true;
if (ld.servicos) { md.servicos = JSON.parse(JSON.stringify(ld.servicos)); md.quantitativo.porServicos = true; }
g(ld.tiposFicha).forEach(function (qd) { var rd = { id: qd.id, nome: qd.nome, valores: JSON.parse(JSON.stringify(qd.valores)), fonte: qd.fonte, avisos: g(qd.avisos).slice(), conferir: g(qd.conferir).slice() }; if (qd.legado) rd.legado = true; md.tipos.push(rd); });
if (ld.generico) md.tipos.push(Ac(ld));
else {
var nd = [];
ld.tipos.forEach(function (qd) { c.porTipo(qd).forEach(function (rd) { nd.push(rd); }); });
nd.forEach(function (qd) {
var rd = zc(ld, qd);
if (qd.tipo === "reservatorio_termico") rd.semPreco = "sem preço: " + qd.fabricante + " " + qd.codigo + " não tem composição SINAPI nem preço levantado do produto — cotar com o fornecedor";
md.tipos.push(rd);
});
}
if (ld.id === "hid-ralo-linear") Wc(md, ld);
Vc(md);
Qc(md);
Sc(md);
Jc(md);
Lc(md);
Mc(md); Uc(md);
Xc(md);
_c(md);
Pc(md);
Nc(md);
var od = b("HidFichaDesenho", "hidfichadesenho.js"); if (od) od.aplicar(md);
if (/^hid-(caixa-sifonada|ralo|caixa-areia)$/.test(md.id) || /^hid-tg-(grelha|tampa-cega|porta-grelha|ralo-|girafacil|adaptador-registro)/.test(md.id)) { var pd = md.tipos.filter(function (qd) { return !qd.legado; })[0]; if (pd) md.tipoIcone = pd.id; }
Gc(md);
return md;
}
var ad = { "hid-bacia-caixa-acoplada": "bacia", "hid-bacia-convencional": "bacia", "hid-lavatorio-coluna": "lavatorio", "hid-lavatorio-suspenso": "lavatorio",
"hid-cuba-apoio": "lavatorio", "hid-pia-cozinha": "pia", "hid-tanque-lavar": "tanque", "hid-mictorio": "mictorio", "hid-chuveiro": "chuveiro",
"hid-ducha-higienica": "ducha_higienica", "hid-torneira": null, "hid-misturador": null,
"hid-ducha-eletrica": "chuveiro" };
var bd = null;
function cd() {
if (bd) return bd;
if (!c) throw new Error("hidfamilias: js/hidcatalogo.js não carregou");
qc = [];
bd = U.map($c);
var ld = b("HidPressao", "hidpressao.js");
try { if (ld && ld.familias) ld.familias().forEach(function (pd) { bd.push(JSON.parse(JSON.stringify(pd))); }); } catch (pd) {}
var md = b("HidHidrometro", "hidhidrometro.js");
try { if (md && md.familia) bd.push(md.familia()); } catch (pd) {}
var nd = b("HidMistFam", "hidmistfam.js");
try { if (nd && nd.familia) bd.push(nd.familia()); } catch (pd) {}
var od = b("HidComplementos", "hidcomplementos.js");
try { if (od && od.familias) od.familias().forEach(function (pd) { bd.push(pd); }); } catch (pd) {}
return bd;
}
function dd(ld) { var md = cd(), nd; for (nd = 0; nd < md.length; nd++) if (md[nd].id === ld) return md[nd]; return null; }
function ed() { return U.map(function (ld) { return ld.id; }); }
function fd(ld, md) {
var nd = dd(ld), od = null, pd;
if (!nd) return [];
for (pd = 0; pd < nd.tipos.length; pd++) if (nd.tipos[pd].id === md) od = nd.tipos[pd];
return od ? od.avisos.slice() : [];
}
function gd() { cd(); return qc.slice(); }
function hd(ld, md) {
var nd = dd(ld);
if (!nd) throw new Error("hidfamilias: família \"" + ld + "\" não existe");
if (!e) throw new Error("hidfamilias: js/opformato.js não carregou");
return e.familiaParaArquivo(nd, md || { autor: "RA Engenharia", descricao: nd.nome + " — gerada do catálogo hidrossanitário" });
}
function id() { return cd().map(function (ld) { return { id: ld.id, nome: ld.nome, tipos: ld.tipos.length, aConferir: ld.tipos.filter(function (md) { return md.conferir.length; }).length }; }); }
function jd(ld) { var md = dd(ld); return md ? md.tipos.filter(function (nd) { return !nd.oculta; }) : []; }
var kd = { todas: cd, porId: dd, tiposAtivos: jd, ids: ed, paraOpfam: hd, avisosDoTipo: fd, problemas: gd, resumo: id, TETO_HIDROMETRO: za, TETO_TRIANGULOS: Aa, TETO_CONEXAO_SN: 4800, PSET: j, validar: function (ld) { return d.validar(dd(ld)); } };
a.HidFamilias = kd;
if (typeof module !== "undefined" && module.exports) module.exports = kd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
