/*RA:46f92f9afed59ab0797b48bb99ad8278:a53718fd7cd511b303df2f0ca01ec413*/
(function (a) {
"use strict";
function b(nd, od) {
if (a[nd]) return a[nd];
if (typeof require === "function") { try { return require("./" + od); } catch (pd) { return null; } }
return null;
}
var c = b("HidCatalogo", "hidcatalogo.js");
var d = b("Familia", "familia.js");
var e = b("OpFormato", "opformato.js");
function f(nd) { return nd == null ? "" : String(nd); }
function g(nd) { return Array.isArray(nd) ? nd : []; }
function h(nd) { return Math.round(nd * 10) / 10000; }
function i(nd) { return Math.round(nd * 10000) / 10000; }
var j = "RA_Hidro";
var k = j;
var l = { parede: [0, 0, -1], piso: [0, -1, 0], cima: [0, 1, 0], esq: [-1, 0, 0], dir: [1, 0, 0], frente: [0, 0, 1] };
function m(nd) { var od = l[nd]; return { x: od[0], y: od[1], z: od[2] }; }
function n(nd) { return function (od) { var pd = od.dim[nd]; return pd == null ? null : { v: h(pd), origem: "interpretado", letra: nd, bruto: pd }; }; }
function o(nd) { return function (od) { var pd = od.dim[nd]; return pd == null ? null : { v: h(pd), origem: "catalogo" }; }; }
function p(nd) {
return function (od) {
var pd = /(\d+(?:[.,]\d+)?)\s*X\s*(\d+(?:[.,]\d+)?)\s*X\s*DN\s*(\d+)/i.exec(od.descricao);
if (!pd) return null;
return { v: h(parseFloat(pd[nd].replace(",", "."))), origem: "catalogo" };
};
}
function q(nd, od) { return function (pd) { var qd = pd.dados[nd]; return typeof qd === "number" ? { v: od ? h(qd) : qd, origem: "catalogo" } : null; }; }
function r(nd) { return c ? c.porCodigo("Deca", nd) : null; }
function s(nd, od) {
var pd = r(nd), qd = pd ? g(pd.conectores) : [], rd;
for (rd = 0; rd < qd.length; rd++) if (qd[rd].sistema === od) return qd[rd];
return null;
}
function t(nd, od, pd) {
return function () {
var qd = s(nd, od);
if (!qd) return null;
if (pd === "dn") return typeof qd.dn === "number" ? { v: qd.dn, origem: "interpretado" } : null;
var rd = qd.pos_mm || {};
return { v: h(typeof rd[pd] === "number" ? rd[pd] : 0), origem: "interpretado" };
};
}
function u(nd, od) { return function () { var pd = r(nd), qd = pd && pd.dados ? pd.dados.opcoesLateraisPontoAgua_mm : null, rd = qd ? qd[od] : null; return typeof rd === "number" ? { v: h(2 * rd), origem: "interpretado" } : null; }; }
var v = 0.35;
var w = 0.11, x = 0.55, y = { def: 0.13, min: 0.08, max: 0.3 };
function z(nd) {
var od = B(O, "esgotoCubaValvulaOculta_abaixoDoTampo_mm")();
var pd = f(nd && nd.descricao), qd = /APOIO/i.test(pd) ? 0 : (/SEMI/i.test(pd) ? 2 : 1);
if (qd === 0 && !/OCULTA/i.test(pd)) { var rd = b("Marmoraria", "marmoraria.js"), sd = rd && rd.REGRA && rd.REGRA.esgoto ? rd.REGRA.esgoto.apoio : null; return { v: typeof sd === "number" && sd > 0 ? sd : v, origem: "interpretado" }; }
if (!od || qd === 0) return od;
var td = nd && nd.dim ? n("C")(nd) : null, ud = td && td.v >= y.min && td.v <= y.max ? td.v : y.def;
var vd = qd === 1 ? ud : ud * x;
return { v: Math.max(od.v, Math.round((vd + w) * 1000) / 1000), origem: "interpretado" };
}
function A(nd) {
return function (od) {
if (!Ca || !Ca.existe("valvula_descarga")) return null;
var pd = Ca.gerar("valvula_descarga", { W: 0.09, H: 0.089, P: 0.122, emb: 0.05, cod: od ? f(od.codigo) : "" }, { nivel: 2 });
if (!pd || !pd.ok) return null;
var qd = 1e9, rd = -1e9, sd = nd, td;
pd.partes.forEach(function (ud) { for (td = 0; td < ud.v.length; td += 3) { qd = Math.min(qd, ud.v[td + sd]); rd = Math.max(rd, ud.v[td + sd]); } });
return { v: Math.round((rd - qd) * 10000) / 10000, origem: "interpretado" };
};
}
function B(nd, od) { return function () { var pd = r(nd), qd = pd && pd.dados ? pd.dados[od] : null; return typeof qd === "number" ? { v: h(qd), origem: "interpretado" } : null; }; }
function C(nd) { return function (od) { var pd = od.dim || {}; return typeof pd[nd] === "number" && typeof pd.D === "number" && typeof pd.C === "number" ? { v: h(pd[nd] - (pd.D - pd.C)), origem: "interpretado" } : null; }; }
function D(nd, od, pd, qd, rd) { return { nome: nd, tipoDado: "comprimento", def: od, faixa: pd, le: qd, desc: rd, grupo: "Dimensões" }; }
function E(nd, od, pd, qd) { return { nome: nd, tipoDado: "comprimento", def: od, faixa: null, le: pd, desc: qd, grupo: "Instalação" }; }
function F(nd, od, pd) { return { nome: nd, tipoDado: "numero", def: 0, faixa: null, le: od, desc: (pd || "") + " (mm). 0 = o dimensionamento (HidES/HidAF) define", grupo: k, ehDN: true }; }
function G(nd) { return function (od) { var pd = nd(od); return typeof pd === "number" ? { v: pd, origem: "catalogo" } : null; }; }
function H(nd) { return function (od) { var pd = nd(od); return typeof pd === "number" ? { v: pd, origem: "interpretado" } : null; }; }
function I(nd) {
return function (od) {
var pd = od.dimReferenciasDN ? f(od.dimReferenciasDN[nd]) : "", qd = /DN\s*(\d+)/g, rd, sd = null;
while ((rd = qd.exec(pd))) { var td = parseInt(rd[1], 10); if (sd == null || td > sd) sd = td; }
return sd == null ? null : { v: sd, origem: "catalogo" };
};
}
function J(nd) {
return function (od) {
var pd = g(od.conectores), qd;
for (qd = 0; qd < pd.length; qd++) if (f(pd[qd].papel).indexOf(nd) === 0 && typeof pd[qd].dn === "number") return { v: pd[qd].dn, origem: "catalogo" };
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
function V(nd, od, pd, qd, rd, sd, td) {
return {
id: nd, nome: od, categoria: "loucas", sistemas: qd, tipos: pd, volume: true,
descricao: sd + " Origem = ponto de alimentação de água (o catálogo não traz cotas de instalação): coloque a instância na altura do ponto.",
avisos: [T].concat(td || [], ["Pressão e temperatura do Docol são as impressas na PÁGINA do produto, não necessariamente de cada código."]),
geo: [
D("Largura", 0.06, null, null, "Largura do volume envolvente"),
D("Altura", 0.12, null, null, "Altura do volume envolvente"),
D("Profundidade", 0.15, null, null, "Projeção a partir do ponto de água"),
F("DN_agua", H(function (ud) { return ud.dn; }), "DN da ligação (bitola do catálogo convertida pela correspondência polegada→DN dos catálogos)")
],
solidos: [{ id: "corpo", nome: "Volume envolvente", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: rd, material: "Metal cromado"
};
}
var W = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "o catálogo Docol não traz cotas de instalação: ponto na origem da família, tubo chegando pela parede" }];
var X = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0.04", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" },
{ id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-0.04", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" }];
function Y(nd) { var od = {}, pd; for (pd in nd) od[pd] = nd[pd]; od.dirf = { x: "0", y: "se(No_teto; 1; 0)", z: "se(No_teto; 0; -1)" }; return od; }
function Z(nd) { nd.visivel = "1 - Misturador_externo"; return nd; }
function _(nd) { var od = Y(nd); od.id = "mist"; od.nome = "Água misturada (vem do misturador de embutir)"; od.sistema = "agua_quente"; od.visivel = "Misturador_externo"; return od; }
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
function aa(nd, od, pd, qd) {
return {
id: nd, nome: od, categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: pd, volume: true,
descricao: qd + " Em linha: origem no centro do corpo, tubo ao longo do X.",
avisos: [T, "DN do registro = o do catálogo (PVC soldável = diâmetro externo em mm; roscável/metal = bitola em polegada convertida pelos catálogos)."],
geo: [
D("Comprimento", 0.07, null, null, "Comprimento do corpo entre as pontas"),
D("Altura", 0.08, null, null, "Altura do corpo com a manopla"),
D("Profundidade", 0.05, null, null, "Largura do corpo"),
F("DN_agua", G(function (rd) { return rd.dn; }), "DN do registro")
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
F("DN_agua", function (nd) { var od = g(nd.conectores)[0]; return od && typeof od.dn === "number" ? { v: od.dn, origem: "catalogo" } : null; }, "DN da entrada"),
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
F("DN_agua", function (nd) { var od = /DN\s*(\d+)/i.exec(f(nd.dados.registroIntegrado)); return od ? { v: parseInt(od[1], 10), origem: "catalogo" } : null; }, "DN do registro integrado")
],
solidos: [{ id: "corpo", nome: "Caixa embutida", forma: "caixa", x: "0", y: "0", z: "-Espessura/2", dx: "Largura", dy: "Altura", dz: "Espessura", material: "Material" }],
conectores: [{ id: "af", nome: "Entrada de água", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: m("parede"), origemPos: "extremidade", aConferir: "ponto de entrada sem cota no catálogo (caixa embutida: o tubo chega pela parede)" }], material: "Plástico"
});
var ba = [{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "-Altura", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }];
var ca = [
{ id: "entrada", nome: "Entrada 1", sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; -Diametro_corpo/2; -Largura/2)", y: "-Entrada_prof - Prolongador", z: "0", papel: "entrada", dir: m("esq"), origemPos: "extremidade", aConferir: "tipo da ficha: Ø do corpo e altura das entradas da tabela das peças (a mesma do motor de bocas); demais tipos: posição não cotada" }
];
(function () {
var nd = [
["0", "Profundidade/2", "frente"], ["0", "-Profundidade/2", "parede"], ["-Largura/4", "Profundidade/2", "frente"],
["-Largura/4", "-Profundidade/2", "parede"], ["Largura/4", "Profundidade/2", "frente"], ["Largura/4", "-Profundidade/2", "parede"]
], od;
for (od = 0; od < nd.length; od++) {
var pd = { "0": "0", "-Largura/4": "-0.7071*Diametro_corpo/2", "Largura/4": "0.7071*Diametro_corpo/2" }[nd[od][0]], qd = (nd[od][0] === "0" ? "" : "0.7071*") + "Diametro_corpo/2";
ca.push({ id: "entrada" + (od + 2), nome: "Entrada " + (od + 2), sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; " + pd + "; " + nd[od][0] + ")", y: "-Entrada_prof - Prolongador",
z: "se(Diametro_corpo > 0; " + (/^-/.test(nd[od][1]) ? "-" : "") + qd + "; " + nd[od][1] + ")", visivel: "Entradas >= " + (od + 2),
papel: "entrada", dir: m(nd[od][2]), opcional: true, origemPos: "extremidade", aConferir: "posição das bocas de entrada não cotada na ficha; boca não usada fica tampada" });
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
D("Largura", 0.1, [0.05, 0.3], function (nd) { var od = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(nd.descricao); return od ? { v: h(parseInt(od[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"),
D("Profundidade", 0.1, [0.05, 0.3], function (nd) { var od = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(nd.descricao); return od ? { v: h(parseInt(od[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"),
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
D("Comprimento", 0.7, [0.3, 1.5], function (nd) { var od = /Linear[^0-9]*(\d+)\s*(?:cm)?\s*(?:Flat|\b|$)/i.exec(String(nd.descricao || "")); return od ? { v: h(parseInt(od[1], 10) * 10), origem: "catalogo" } : null; }, "Comprimento do canal (a grelha)"),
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
["t-generico-linear-120", "Ralo linear 120 cm (genérico)", 1.2, false], ["t-generico-linear-oculto-70", "Ralo linear oculto (porcelanato) 70 cm (genérico)", 0.7, true]].map(function (nd) {
return jb(nd[0], nd[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: nd[1], Comprimento: nd[2], Largura: 0.07, Altura: 0.06, Altura_saida: 0.04, DN_saida: 40, Grelha_lisa: nd[3] },
"Tipo genérico RA (sem fabricante): comprimento nominal; demais medidas de reserva", ["Largura, Altura, Altura_saida e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Comprimento: medida nominal do tipo genérico (sem fabricante)"]);
})
});
function ea(nd, od, pd, qd, rd, sd) {
sd = sd || "esgoto";
return {
id: nd, nome: od, categoria: "equipamento", sistemas: [sd], tipos: [pd],
descricao: rd + " Origem = piso acabado, centro; o corpo desce Altura abaixo do piso.",
avisos: [Q, R, "Diâmetro = DN nominal do catálogo (DN300 nas caixas Amanco); Tigre sem cotas."],
geo: [
D("Diametro", 0.3, [0.15, 0.6], function (td) { return typeof td.dn === "number" && td.dn >= 200 ? { v: h(td.dn), origem: "catalogo" } : null; }, "Diâmetro nominal da caixa"),
D("Altura", 0.42, [0.2, 0.9], n(qd), "Altura do corpo (letra " + qd + ")"),
F("DN_entrada", I("D2"), "DN da entrada"), F("DN_saida", I("D1"), "DN da saída")
],
extraDados: [["Volume_retencao_L", "volumeRetencaoCaixaGordura_L", "Volume de retenção"]],
solidos: [{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "-Altura", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" }],
conectores: [
{ id: "entrada", nome: "Entrada", sistema: sd, dn: "DN_entrada", x: "-Diametro/2", y: "0", z: "0", papel: "entrada", dir: m("esq"), origemPos: "extremidade", aConferir: "cota da entrada: letras do desenho da ficha, sem legenda em texto" },
{ id: "saida", nome: "Saída", sistema: sd, dn: "DN_saida", x: "Diametro/2", y: "-Altura", z: "0", papel: "saida", dir: m("dir"), origemPos: "extremidade", aConferir: "cota da saída: no fundo do corpo (abaixo da entrada); a ficha só dá letras do desenho" }
], material: "PVC"
};
}
U.push(ea("hid-caixa-gordura", "Caixa de gordura", "caixa_gordura", "C", "Caixa de gordura de PVC (Amanco DN300, Tigre)."));
U.push(ea("hid-caixa-inspecao", "Caixa de inspeção", "caixa_inspecao", "C1", "Caixa de inspeção de PVC (Amanco DN300, Tigre)."));
U.forEach(function (nd) {
if (nd.id !== "hid-caixa-gordura" && nd.id !== "hid-caixa-inspecao") return;
nd.conectores.forEach(function (pd) {
var qd = "-Altura - Prolongador";
if (pd.id === "entrada") { pd.x = "se(Estilo_amanco; -Bocal_entrada; se(Estilo_tigre; -Largura_bocais/2; -Diametro/2))"; pd.y = "se(Estilo_amanco; Desnivel_entrada - Altura - Prolongador; se(Estilo_tigre; " + qd + "; 0))"; }
if (pd.id === "saida") { pd.x = "se(Estilo_amanco; Bocal_saida; se(Estilo_tigre; Largura_bocais/2; Diametro/2))"; pd.y = "se(Estilo_amanco; " + qd + "; se(Estilo_tigre; " + qd + "; " + pd.y + "))"; pd.aConferir = "tipo Tigre da ficha: entrada e saída na MESMA cota, a Bocas_abaixo_topo do topo do corpo, na ponta das bolsas; demais tipos: " + pd.aConferir; }
if (pd.id === "entrada") pd.aConferir = "tipo Tigre da ficha: na cota das bocas (Bocas_abaixo_topo), na ponta da bolsa; demais tipos: " + pd.aConferir;
});
if (nd.id !== "hid-caixa-inspecao") return;
var od = nd.conectores.filter(function (pd) { return pd.id === "entrada"; })[0];
[["entrada2", "Entrada 2 (de lado)", "", "frente"], ["entrada3", "Entrada 3 (de lado)", "-", "parede"]].forEach(function (pd) {
nd.conectores.push({ id: pd[0], nome: pd[1], sistema: od.sistema, dn: "DN_entrada", x: "0", y: od.y, z: pd[2] + "se(Estilo_amanco; Bocal_entrada; Largura_bocais_z/2)", visivel: "se(Estilo_amanco; 1; se(Estilo_tigre; 1; 0))",
papel: "entrada", dir: m(pd[3]), opcional: true, origemPos: "extremidade", aConferir: "boca de lado da ficha (4 × DN 100 em cruz), na cota da entrada; boca sem tubo fica tampada" });
});
});
U.push(ea("hid-caixa-areia", "Caixa de areia / inspeção (pluvial)", "caixa_inspecao", "C1", "Caixa de areia ou de inspeção do pluvial (produtos de caixa de inspeção do catálogo).", "pluvial"));
function fa(nd, od, pd, qd, rd, sd) {
return {
id: nd, nome: od, categoria: "equipamento", sistemas: ["agua_fria"], tipos: [pd],
descricao: sd + " Origem = centro da base, no piso.",
avisos: [R, "Cotas do catálogo em metros aproximados (Fortlev); Amanco só traz o volume (cotas só em desenho). Extravasor e limpeza não estão modelados nesta versão."],
geo: [
D("Diametro", 1.2, [0.4, 4], o(qd), "Diâmetro externo (" + qd + ")"),
D("Altura", 1, [0.3, 5], o(rd), "Altura total (" + rd + ")"),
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
var nd = {
"hid-caixa-dagua": { R: "se(Diametro_corpo > 0; Diametro_corpo; Diametro*0.993)/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.784)", kE: "0.97" },
"hid-cisterna": { R: "Diametro/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.93)", kE: "0.96" },
"hid-reservatorio-tanque": { R: "Diametro/2", B: "Altura*0.93", kE: "0.96" }
};
U.forEach(function (od) {
var pd = nd[od.id]; if (!pd) return;
od.conectores = [
{ id: "entrada", nome: "Entrada (alimentação, no corpo)", sistema: "agua_fria", dn: "DN_entrada", x: "-(" + pd.R + "*" + pd.kE + " + 0.056)", y: od.id === "hid-cisterna" ? "(" + pd.B + ")*0.86" : "se(Y_entrada > 0; Y_entrada; (" + pd.B + ")*0.86)", z: "0",
porta: "alimentacao", papel: "entrada", dir: m("esq"), origemPos: "desenho", aConferir: "furo feito na obra (a ficha Fortlev não cota): altura = proporção do desenho, com a boia" },
{ id: "saida", nome: "Saída (consumo, na base)", sistema: "agua_fria", dn: "DN_saida", x: pd.R + " + " + (od.id === "hid-caixa-dagua" ? ga : "0.026"), y: od.id === "hid-cisterna" ? "0.03" : ha, z: "0",
porta: "distribuicao", papel: "saida", dir: m("dir"), origemPos: "desenho", aConferir: "furo feito na obra: 3 cm acima do fundo (não puxa sedimento); a ficha não cota" },
{ id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: "DN_extravasor", x: "0", y: "(" + pd.B + ")*0.93", z: pd.R,
porta: "extravasor", papel: "saida", dir: m("frente"), origemPos: "desenho", aConferir: "posição e DN do extravasor: a ficha Fortlev só dá orientação em desenho; altura = proporção do desenho acima da alimentação; furo na parede do corpo (o 3D ainda não desenha o adaptador dele)" },
{ id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: "DN_limpeza", x: "0", y: "0", z: "-(" + pd.R + ")",
porta: "limpeza", papel: "saida", dir: m("parede"), origemPos: "desenho", aConferir: "posição e DN da limpeza: a ficha só dá orientação em desenho; no fundo do corpo" },
{ id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: "DN_ventilacao", x: "0", y: "(" + pd.B + ")", z: "0",
porta: "ventilacao", papel: "respiro", dir: m("cima"), opcional: true, origemPos: "desenho", aConferir: "opcional: a tampa da caixa de polietileno já tem respiro; posição no topo, a ficha não cota" }
];
od.geo.push(F("DN_extravasor", null, "DN do extravasor"), F("DN_limpeza", null, "DN da limpeza"), F("DN_ventilacao", null, "DN da ventilação (opcional)"));
od.avisos = od.avisos.map(function (qd) { return qd.replace(" Extravasor e limpeza não estão modelados nesta versão.", " Extravasor, limpeza e ventilação: posição e DN a conferir (a ficha Fortlev só dá orientação em desenho)."); });
if (od.id !== "hid-cisterna") od.conectores.forEach(function (qd) {
if (qd.id !== "extravasor" && qd.id !== "limpeza") return;
var rd = "Ad_" + qd.id, sd = "Ang_" + qd.id, td = "Y_" + qd.id;
var ud = od.id === "hid-caixa-dagua" ? "se(Diametro_corpo > Diametro; Diametro_corpo; Diametro)/2" : pd.R;
qd.x = "se(" + rd + " > 0; (" + ud + " + 0.003 + " + rd + "/2000)*cos(" + sd + "*57.2957795); " + qd.x + ")";
qd.y = "se(" + rd + " > 0; " + td + "; " + qd.y + ")";
qd.z = "se(" + rd + " > 0; -(" + ud + " + 0.003 + " + rd + "/2000)*sen(" + sd + "*57.2957795); " + qd.z + ")";
});
if (od.id === "hid-cisterna") od.conectores.push({ id: "succao", nome: "Sucção da bomba", sistema: "agua_fria", dn: "DN_succao", x: "(" + pd.R + ")*0.7071", y: "0.05", z: "(" + pd.R + ")*0.7071",
porta: "succao", papel: "succao", dir: m("dir"), origemPos: "desenho", aConferir: "sucção da bomba da cisterna: posição e DN de reserva (o dimensionamento da bomba define)" }), od.geo.push(F("DN_succao", null, "DN da sucção da bomba (cisterna)"));
if (od.id !== "hid-cisterna") od.conectores.push({ id: "saida2", nome: "2ª saída (válvula de descarga)", sistema: "agua_fria", dn: "Ad_saida2", visivel: "Ad_saida2 > 0", porta: "distribuicao", papel: "saida", dir: m("dir"), origemPos: "desenho", aConferir: "a direção acompanha Ang_saida2 (aqui, no ângulo 0)",
x: "(" + pd.R + " + " + (od.id === "hid-caixa-dagua" ? ga : "0.026") + ")*cos(Ang_saida2*57.2957795)", y: ha, z: "-(" + pd.R + " + " + (od.id === "hid-caixa-dagua" ? ga : "0.026") + ")*sen(Ang_saida2*57.2957795)" });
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
tiposFicha: [["14", "1/4 cv", 0.186, 6.1], ["13", "1/3 cv", 0.186, 6.1], ["12", "1/2 cv", 0.211, 6.4]].map(function (nd) {
return jb("t-dancor-cam-w4c-" + nd[0], "Dancor CAM-W4C " + nd[1] + " — " + Math.round((nd[2] + 0.055) * 1000) + " × 156 × 170 mm, sucção 1\", recalque 3/4\"",
{ Fabricante: "Dancor", Linha: "Série CAM — CAM W-4C (centrífuga de aplicação múltipla)", Codigo: "CAM-W4C " + nd[1], Descricao_ficha: "Motobomba centrífuga CAM-W4C " + nd[1] + ", monofásica, 3.500 rpm",
Link_ficha: "https://www.dancor.com.br/wp-content/uploads/2021/11/cam-w4c-pbe_cat-1.pdf", Edicao_ficha: "Catálogo Geral 60 Hz, página 160 (arquivo publicado em 11/2021)", Pagina_ficha: 1, Pagina_cotas: 1,
Cotas_ficha: "A=" + Math.round(nd[2] * 1000) + "; B=55; C=76; D=170; E=137; F=156; G=173,5; H=69,8; I=8,7; J=40; peso " + String(nd[3]).replace(".", ",") + " kg",
Comprimento: Math.round((nd[2] + 0.055) * 1000) / 1000, Largura: 0.156, Altura: 0.17, Eixo_succao: 0.076, Recuo_recalque: 0.095, DN_succao: 25, DN_recalque: 20 },
"Dancor, Catálogo Geral 60 Hz, CAM W-4C, p.160 (Dimensionais): A " + Math.round(nd[2] * 1000) + ", B 55, C 76, D 170, F 156, J 40 mm", ["Recuo_recalque (B + J: leitura do desenho lateral)"]);
}) });
function ja(nd, od, pd) { var qd = E(nd, od, null, pd); qd.semConferir = true; return qd; }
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
function ka(nd) { return String(nd); }
function la(nd, od, pd, qd, rd, sd, td, ud, vd, wd) {
var xd = { id: nd, nome: od, forma: "caixa", x: ka(pd), y: ka(qd), z: ka(rd), dx: ka(sd), dy: ka(td), dz: ka(ud), material: vd || "Material" };
if (wd) xd.visivel = wd;
return xd;
}
function ma(nd, od, pd, qd, rd, sd, td, ud, vd, wd) {
var xd = { id: nd, nome: od, forma: "cilindro", eixo: pd, x: ka(qd), y: ka(rd), z: ka(sd), raio: ka(td), altura: ka(ud), material: vd || "Material" };
if (wd) xd.visivel = wd;
return xd;
}
function na(nd, od, pd, qd, rd, sd, td) {
td = td || {};
var ud = { id: nd, nome: od, forma: "revolucao", x: ka(pd), y: ka(qd), z: ka(rd), perfil: sd.map(function (vd) { return [ka(vd[0]), ka(vd[1])]; }), material: td.mat || "Material" };
if (td.ex) ud.ex = ka(td.ex);
if (td.ez) ud.ez = ka(td.ez);
if (td.rot) ud.rot = ka(td.rot);
if (td.eixo) ud.eixo = td.eixo;
if (td.segmentos) ud.segmentos = td.segmentos;
if (td.fechar) ud.fechar = td.fechar;
if (td.vis) ud.visivel = td.vis;
return ud;
}
var oa = "Metal cromado", pa = "Inox", qa = "Louça branca", ra = "Vidro";
function sa(nd, od) {
return na("corpo", "Bacia", "0", "0", nd, [["0.55", "0"], ["0.66", od + "*0.3"], ["0.9", od + "*0.66"], ["1", od + "*0.86"], ["1", od + "*0.92"],
["0.8", od + "*0.92"], ["0.7", od + "*0.8"], ["0.3", od + "*0.74"], ["0", od + "*0.72"]], { ex: "Largura/2", ez: "Comprimento/2", mat: qa });
}
function ta(nd, od) {
return na("assento", "Assento", "0", "0", nd, [["1", od + "*0.92"], ["1", od], ["0.74", od], ["0.74", od + "*0.92"]], { ex: "Largura/2", ez: "Comprimento/2", fechar: "perfil", mat: "Branco" });
}
function ua(nd, od, pd, qd, rd, sd, td) {
return [
la(nd + "-fundo", "Fundo", "0", od, "0", qd, sd, rd, td),
la(nd + "-frente", "Parede frontal", "0", od, "(" + rd + ")/2 - " + sd + "/2", qd, pd, sd, td),
la(nd + "-fundo-p", "Parede de trás", "0", od, "-(" + rd + ")/2 + " + sd + "/2", qd, pd, sd, td),
la(nd + "-esq", "Parede esquerda", "-(" + qd + ")/2 + " + sd + "/2", od, "0", sd, pd, "(" + rd + ") - 2*" + sd, td),
la(nd + "-dir", "Parede direita", "(" + qd + ")/2 - " + sd + "/2", od, "0", sd, pd, "(" + rd + ") - 2*" + sd, td)
];
}
var va = {
"hid-bacia-caixa-acoplada": function () {
var nd = "-Esgoto_parede + Comprimento/2", od = "-Esgoto_parede + Prof_caixa/2";
return [sa(nd, "Altura_borda"), ta(nd, "Altura_borda"),
la("caixa", "Caixa acoplada", "0", "Altura_borda", od, "Largura*0.92", "Altura_total - Altura_borda - 0.045", "Prof_caixa", qa),
la("tampa-caixa", "Tampa da caixa", "0", "Altura_total - 0.045", "-Esgoto_parede + Prof_caixa/2 + 0.01", "Largura*0.96", "0.03", "Prof_caixa + 0.02", qa),
ma("botao", "Botão de descarga", "y", "0", "Altura_total - 0.015", od, "0.022", "0.015", oa)];
},
"hid-bacia-convencional": function () {
var nd = "-Esgoto_parede + Comprimento/2";
return [sa(nd, "Altura_borda"), ta(nd, "Altura_borda")];
},
"hid-lavatorio-coluna": function () {
var nd = "Altura_cuba", od = "Altura_borda - Altura_cuba";
return [na("cuba", "Lavatório", "0", od, "0", [["0.38", "0"], ["0.8", nd + "*0.4"], ["1", nd + "*0.82"], ["1", nd], ["0.84", nd], ["0.74", nd + "*0.5"], ["0", nd + "*0.4"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
la("respaldo", "Respaldo", "0", od, "-Profundidade/2 + 0.015", "Largura*0.9", nd, "0.03", qa),
na("coluna", "Coluna", "0", "0", "-Profundidade/2 + Raio_coluna*1.5", [["Raio_coluna*1.5", "0"], ["Raio_coluna*1.5", "0.03"], ["Raio_coluna", "0.12"], ["Raio_coluna*1.1", od]], { mat: qa })];
},
"hid-lavatorio-suspenso": function () {
var nd = "Altura_cuba", od = "Altura_borda - Altura_cuba";
return [na("cuba", "Lavatório", "0", od, "0", [["0.38", "0"], ["0.8", nd + "*0.4"], ["1", nd + "*0.82"], ["1", nd], ["0.84", nd], ["0.74", nd + "*0.5"], ["0", nd + "*0.4"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
la("respaldo", "Respaldo", "0", od, "-Profundidade/2 + 0.015", "Largura*0.9", nd, "0.03", qa),
la("semicoluna", "Coluna suspensa", "0", "(" + od + ")*0.6", "-Profundidade/2 + 0.06", "0.1", "(" + od + ")*0.4", "0.12", qa)];
},
"hid-cuba-apoio": function () {
var nd = "Altura_cuba";
return [na("cuba", "Cuba", "0", "0", "0", [["0.5", "0"], ["0.85", nd + "*0.3"], ["1", nd + "*0.7"], ["1", nd], ["0.88", nd], ["0.78", nd + "*0.35"], ["0", nd + "*0.28"]],
{ ex: "Largura/2", ez: "Profundidade/2", mat: qa }),
ma("valvula", "Válvula e sifão", "y", "0", "-Esgoto_abaixo_tampo", "0", "0.02", "Esgoto_abaixo_tampo", oa, "Esgoto_abaixo_tampo > 0")];
},
"hid-pia-cozinha": function () {
var nd = "Largura*0.5", od = "(Profundidade - 0.1)", pd = "(Largura - " + nd + ")/2";
return [la("tampo-frente", "Tampo (frente)", "0", "-0.02", "Profundidade/2 - 0.025", "Largura", "0.02", "0.05"),
la("tampo-tras", "Tampo (fundo)", "0", "-0.02", "-Profundidade/2 + 0.025", "Largura", "0.02", "0.05"),
la("tampo-esq", "Escorredor (esquerda)", "-(Largura + " + nd + ")/4", "-0.02", "0", pd, "0.02", od),
la("tampo-dir", "Escorredor (direita)", "(Largura + " + nd + ")/4", "-0.02", "0", pd, "0.02", od)
].concat(ua("cuba", "-Altura_cuba", "Altura_cuba", nd, od, "0.01"));
},
"hid-tanque-lavar": function () {
var nd = "Altura*0.55", od = ua("cuba", nd, "Altura*0.4", "Largura", "Profundidade", "0.025", qa);
od[2] = la("cuba-respaldo", "Respaldo", "0", nd, "-Profundidade/2 + 0.0125", "Largura", "Altura*0.45", "0.025", qa);
return [la("coluna", "Coluna", "0", "0", "-Profundidade/2 + Profundidade*0.2", "Largura*0.45", nd, "Profundidade*0.4", qa)].concat(od);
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
var nd = "Largura/2";
return [ma("canopla", "Canopla", "z", "0", nd, "0", "Largura/2 - 0.005", "0.01", oa),
ma("corpo", "Corpo do registro", "z", "0", nd, "0.01", "0.014", "Profundidade*0.6", oa),
ma("volante", "Volante", "y", "0", nd + " + 0.014", "Profundidade*0.4", "0.018", "0.012", oa),
ma("ducha", "Ducha", "y", "0", "0.04", "Profundidade - 0.014", "0.011", "Altura - 0.04", oa)];
},
"hid-torneira": function () {
var nd = "Largura/2";
return [ma("canopla", "Canopla", "y", "0", "0", nd, "Largura*0.4", "0.02", oa),
ma("corpo", "Corpo", "y", "0", "0", nd, "0.015", "Altura*0.85", oa),
ma("bica", "Bica", "z", "0", "Altura*0.85 - 0.012", nd, "0.01", "Profundidade - Largura/2", oa),
ma("arejador", "Arejador", "y", "0", "Altura*0.85 - 0.032", "Profundidade - 0.012", "0.012", "0.02", oa),
ma("volante", "Volante", "y", "0", "Altura*0.85", nd, "Largura/2", "Altura*0.15", oa)];
},
"hid-misturador": function () {
var nd = "Largura/2";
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
function wa(nd) {
return function () {
var od = "Profundidade/2", pd = "Altura - Profundidade/2";
var qd = [ma("corpo", "Corpo", "x", "-Comprimento/2", "0", "0", od, "Comprimento", oa),
ma("castelo", "Castelo", "y", "0", "0", "0", "Profundidade*0.35", "(" + pd + ")*0.4", oa)];
if (nd === "esfera") {
qd.push(ma("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + pd + ") - 0.008", oa));
qd.push(la("alavanca", "Alavanca", "0", "(" + pd + ") - 0.008", "0", "Comprimento*0.8", "0.008", "Profundidade*0.3", "Vermelho"));
} else {
qd.push(ma("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + pd + ") - 0.012", oa));
qd.push(ma("volante", "Volante", "y", "0", "(" + pd + ") - 0.012", "0", nd === "pressao" ? "Profundidade*0.4" : od, "0.012", nd === "pressao" ? oa : "Vermelho"));
}
return qd;
};
}
va["hid-registro-gaveta"] = wa("gaveta");
va["hid-registro-pressao"] = wa("pressao");
va["hid-registro-esfera"] = wa("esfera");
va["hid-valvula-descarga"] = function () {
var nd = "-Embutir-0.045";
return [ma("corpo", "Corpo da base", "z", "0", "0", nd, "0.026", "0.083", "Latão"),
ma("flange", "Flange do assento do castelo", "z", "0", "0", nd + "+0.0745", "0.034", "0.0085", "Latão"),
ma("entrada", "Bocal de entrada (rosca fêmea)", "y", "0", "0", "-Embutir", "0.0215", "Altura_base*0.5-0.0125", "Latão"),
ma("sextavado", "Sextavado da entrada", "y", "0", "Altura_base*0.5-0.0125", "-Embutir", "0.018", "0.0125", "Latão"),
ma("saida", "Bocal de saída", "y", "0", "-Altura_base*0.5+0.009", "-Embutir", "0.0155", "Altura_base*0.5-0.009-0.014", "Latão"),
ma("porca-nylon", "Porca de nylon da saída", "y", "0", "-Altura_base*0.5", "-Embutir", "0.0285", "0.025", "Branco"),
la("orelha-esq", "Orelha de fixação esquerda", "-0.03125", "0", nd + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
la("orelha-dir", "Orelha de fixação direita", "0.03125", "0", nd + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
ma("castelo", "Castelo", "z", "0", "0", nd + "+0.0825", "0.0205", "0.018", "Latão"),
ma("haste", "Haste de acionamento", "z", "0", "0", nd + "+0.1003", "0.005", "0.0162", oa),
la("plaqueta", "Plaqueta cromada", "0", "0", nd + "+0.1185", "0.024", "0.017", "0.004", oa),
ma("parafuso", "Parafuso de latão", "z", "0", "0", nd + "+0.1205", "0.0045", "0.0015", "Latão"),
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
var nd = [la("canal", "Canal de inox", "0", "-Altura", "0", "Comprimento - 0.008", "Altura - 0.004", "Largura - 0.012", pa),
la("moldura", "Moldura", "0", "-0.004", "0", "Comprimento", "0.004", "Largura", pa),
la("grelha", "Grelha", "0", "-0.002", "0", "Comprimento - 0.012", "0.002", "Largura - 0.016", pa, "1 - Grelha_lisa"),
la("tampa-lisa", "Tampa lisa rebaixada", "0", "-0.012", "0", "Comprimento - 0.012", "0.004", "Largura - 0.016", pa, "Grelha_lisa"),
la("peca-porcelanato", "Peça de porcelanato (recebida na tampa)", "0", "-0.008", "0", "Comprimento - 0.016", "0.008", "Largura - 0.02", "Cinza claro", "Grelha_lisa"),
ma("corpo-saida", "Corpo de saída", "y", "se(Saida_pos > 0.5; Comprimento/2 - 0.05; 0)", "-Altura - Altura_saida", "0", "max(0.02; se(DN_saida > 0; DN_saida; 40)/2000 + 0.008)", "Altura_saida + 0.002", "PVC")];
var od, pd = 14;
for (od = 0; od < pd; od++) nd.push(la("fenda-" + (od + 1), "Fenda " + (od + 1), "-(Comprimento - 0.03)/2 + (Comprimento - 0.03)*" + (od + 0.5) / pd, "-0.0024", "0", "(Comprimento - 0.03)/" + (pd * 2.4), "0.0026", "Largura - 0.03", "Preto", "1 - Grelha_lisa"));
nd.forEach(function (qd) { qd.visivel = qd.visivel ? "Desenho_ralo < 1 e (" + qd.visivel + ")" : "Desenho_ralo < 1"; });
nd.push({ id: "ficha", nome: "Ralo linear (forma da ficha)", forma: "gerada", gerador: "ralo_linear", x: "0", y: "0", z: "0", visivel: "Desenho_ralo > 0",
p: { L: "Comprimento", W: "Largura", H: "Altura", Hs: "Altura_saida", des: "Desenho_ralo", sp: "se(Saida_pos > 0.5; 1; 0)" }, material: "Material",
env: { x: "0", y: "-Altura - Altura_saida", z: "0", dx: "Comprimento", dy: "Altura + Altura_saida", dz: "Largura" } });
return nd;
};
function xa() {
return [ma("corpo", "Corpo", "y", "0", "-Altura", "0", "Diametro/2", "Altura - 0.02", "PVC"),
ma("tampa", "Tampa", "y", "0", "-0.02", "0", "Diametro/2", "0.02", "Cinza claro"),
la("puxador", "Puxador da tampa", "0", "-0.01", "0", "Diametro*0.25", "0.01", "0.012", "Cinza escuro")];
}
va["hid-caixa-gordura"] = xa;
va["hid-caixa-inspecao"] = xa;
function ya(nd) {
return function () {
var od = "Diametro/2", pd = "Altura";
var qd = nd
? [["0.97", "0"], ["0.97", pd + "*0.9"], ["1", pd + "*0.9"], ["1", pd + "*0.93"], ["0.9", pd + "*0.93"], ["0.3", pd + "*0.985"]]
: [["0.88", "0"], ["0.97", pd + "*0.93"], ["1", pd + "*0.93"], ["1", pd + "*0.96"], ["0.92", pd + "*0.96"], ["0.85", pd + "*0.985"], ["0.15", pd]];
qd = qd.map(function (sd) { return [od + "*" + sd[0], sd[1]]; });
var rd = [na("corpo", "Reservatório", "0", "0", "0", qd, { mat: nd ? "Concreto" : "Polietileno azul" })];
if (nd) rd.push(ma("boca", "Boca de inspeção", "y", "0", pd + "*0.985", "0", od + "*0.3", pd + "*0.015", "Cinza escuro"));
rd.push(ma("tubo-entrada", "Tubo de entrada", "x", "-" + od, pd + "*0.985 - 0.015", "0", "0.015", "0.1", "PVC"));
rd.push(ma("tubo-saida", "Tubo de saída", "x", od + "*0.88", "0.02", "0", "0.02", od + "*0.12", "PVC"));
return rd;
};
}
va["hid-caixa-dagua"] = ya(false);
va["hid-cisterna"] = ya(true);
va["hid-reservatorio-tanque"] = ya(false);
va["hid-bomba"] = function () {
var nd = "se(Eixo_succao > 0; Eixo_succao; 0.03 + Largura/2)";
return [la("base", "Base", "0", "0", "0", "Comprimento", "0.03", "Largura", "Cinza escuro"),
ma("motor", "Motor", "x", "-Comprimento/2 + Comprimento*0.4", nd, "0", "Largura*0.4", "Comprimento*0.5", "Azul"),
ma("ventilador", "Tampa do ventilador", "x", "-Comprimento/2 + Comprimento*0.9", nd, "0", "Largura*0.34", "Comprimento*0.1", "Preto"),
la("caixa-ligacao", "Caixa de ligação", "-Comprimento/2 + Comprimento*0.65", nd + " + Largura*0.4", "0", "Comprimento*0.14", "Largura*0.12", "Largura*0.2", "Preto"),
ma("voluta", "Voluta", "x", "-Comprimento/2 + Comprimento*0.18", nd, "0", "Largura/2", "Comprimento*0.22", "Ferro fundido"),
ma("succao", "Boca de sucção", "x", "-Comprimento/2", nd, "0", "Largura*0.14", "Comprimento*0.18", "Ferro fundido"),
ma("recalque", "Boca de recalque", "y", "-Comprimento/2 + Comprimento*0.3", nd, "0", "Largura*0.12", "Altura - (" + nd + ")", "Ferro fundido")];
};
va["hid-hidrante-abrigo"] = function () {
var nd = "0.04";
var od = "0.008";
return [la("corpo", "Fundo do abrigo", "0", "0", "-Profundidade/2 + " + od + "/2", "Largura", "Altura", od, "Vermelho"),
la("lat-esq", "Lateral (esquerda)", "-Largura/2 + " + od + "/2", "0", "0", od, "Altura", "Profundidade", "Vermelho"),
la("lat-dir", "Lateral (direita)", "Largura/2 - " + od + "/2", "0", "0", od, "Altura", "Profundidade", "Vermelho"),
la("teto", "Teto", "0", "Altura - " + od, "0", "Largura", od, "Profundidade", "Vermelho"),
la("piso", "Fundo de baixo", "0", "0", "0", "Largura", od, "Profundidade", "Vermelho"),
la("vidro", "Porta de vidro", "0", "Altura*0.06", "Profundidade/2 - 0.005", "Largura - 2*" + nd, "Altura - 0.12*Altura", "0.01", ra),
la("moldura-sup", "Moldura (alto)", "0", "Altura - " + nd, "Profundidade/2 - 0.01", "Largura", nd, "0.02", "Vermelho"),
la("moldura-inf", "Moldura (baixo)", "0", "0", "Profundidade/2 - 0.01", "Largura", nd, "0.02", "Vermelho"),
la("moldura-esq", "Moldura (esquerda)", "-Largura/2 + " + nd + "/2", "0", "Profundidade/2 - 0.01", nd, "Altura", "0.02", "Vermelho"),
la("moldura-dir", "Moldura (direita)", "Largura/2 - " + nd + "/2", "0", "Profundidade/2 - 0.01", nd, "Altura", "0.02", "Vermelho"),
ma("rolo", "Mangueira enrolada", "z", "Largura*0.15", "Altura*0.5", "-Profundidade/2 + 0.03", "Altura*0.18", "Profundidade*0.4", "Branco"),
ma("registro", "Registro", "z", "-Largura*0.25", "Altura*0.35", "-Profundidade/2", "0.03", "Profundidade*0.5", "Latão")];
};
va["hid-extintor"] = function () {
var nd = "Diametro/2", od = "Altura";
return [na("cilindro", "Cilindro", "0", "0", "0", [[nd + "*0.62", "0"], [nd, od + "*0.05"], [nd, od + "*0.74"], [nd + "*0.55", od + "*0.84"], [nd + "*0.2", od + "*0.88"]], { mat: "Vermelho" }),
ma("cabeca", "Cabeça e válvula", "y", "0", od + "*0.88", "0", nd + "*0.3", od + "*0.1", "Preto"),
la("alavanca", "Alavanca", "0", od + " - 0.012", "0", "0.03", "0.012", "Diametro*0.9", "Preto"),
ma("manometro", "Manômetro", "z", "0", od + "*0.9", "0", "0.018", nd + "*0.3", oa),
ma("mangueira", "Mangueira", "y", nd + " + 0.008", od + "*0.42", "0", "0.006", od + "*0.46", "Preto"),
ma("difusor", "Difusor", "y", nd + " + 0.008", od + "*0.36", "0", "0.009", od + "*0.06", "Preto"),
la("presilha", "Presilha da mangueira", nd + " - 0.002", od + "*0.36", "0", "0.016", "0.012", "0.02", "Preto")];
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
function Ba(nd, od, pd) { U.forEach(function (qd) { if (qd.id === nd) qd.geo.forEach(function (rd) { if (rd.nome === od) rd.def = pd; }); }); }
Ba("hid-chuveiro", "Largura", 0.15); Ba("hid-chuveiro", "Altura", 0.35); Ba("hid-chuveiro", "Profundidade", 0.25);
Ba("hid-ducha-higienica", "Largura", 0.168); Ba("hid-ducha-higienica", "Altura", 0.16); Ba("hid-ducha-higienica", "Profundidade", 0.09);
Ba("hid-misturador", "Largura", 0.14); Ba("hid-misturador", "Altura", 0.16); Ba("hid-misturador", "Profundidade", 0.17);
var Ca = b("HidLouca", "hidlouca.js");
var Da = "Forma 3D desenhada pela RA a partir das cotas do catálogo (curvas, raios, espessuras e a posição de metais/sifão são proporção de desenho, não cota do fabricante): para o objeto oficial, importe a família do fabricante (Biblioteca de famílias › Importar família).";
function Ea(nd, od, pd, qd, rd) { var sd = Fa(nd, od, pd, qd, rd); sd.instancia = true; return sd; }
function Fa(nd, od, pd, qd, rd, sd) { return { nome: nd, tipoDado: od, def: pd, faixa: null, le: sd || null, desc: rd, grupo: qd, semConferir: true }; }
function Ga(nd, od, pd) { return function (qd) { return { v: nd.test(f(qd.descricao)) ? od : pd, origem: "catalogo" }; }; }
var Ha = Fa("Com_metais", "simnao", true, "Instalação", "Desenha os metais, a válvula, o sifão e os engates (desligue quando a torneira/o sifão for outra família)");
function Ia(nd, od) {
var pd = "Bancada de pedra"; od = od || {};
return [Ea("Com_pedra", "simnao", false, pd, "Desenha a bancada de pedra sob a cuba, com o recorte, a saia e o frontão"),
Ja(Ea("Pedra_material", "texto", nd, pd, "Pedra da bancada (as do módulo de marmoraria)"), Ka(nd)),
Ea("Pedra_outra", "texto", "", pd, "Outra pedra: digite o nome; preenchido, vale no lugar da lista"),
Ea("Pedra_comprimento", "comprimento", od.comp || 1.2, pd, "Comprimento do tampo"), Ea("Pedra_profundidade", "comprimento", od.prof || 0.55, pd, "Profundidade do tampo, da parede à borda da frente"),
Ea("Pedra_espessura", "comprimento", 0.02, pd, "Espessura da pedra"),
Ea("Pedra_posicao", "comprimento", 0, pd, "Da ponta esquerda do tampo ao eixo da cuba; 0 = cuba no meio"),
Ea("Frontao_altura", "comprimento", 0.1, pd, "Altura do frontão (rodabanca) no fundo; 0 = sem"),
Ea("Saia_altura", "comprimento", od.saia || 0.1, pd, "Altura da saia medida do topo do tampo; 0 = sem"),
Ea("Pedra_borda_boleada", "simnao", true, pd, "Quina boleada na borda da frente e no recorte da cuba de embutir")];
}
function Ja(nd, od) { nd.opcoes = od; return nd; }
function Ka(nd) {
var od = b("MarmorariaDados", "marmorariadados.js"), pd = [nd];
((od && od.pedras) || []).forEach(function (qd) { if (qd.nome.indexOf("(") < 0 && pd.indexOf(qd.nome) < 0) pd.push(qd.nome); });
if (pd.length < 2) ["Branco Dallas", "Preto São Gabriel", "Cinza Corumbá", "Verde Ubatuba"].forEach(function (qd) { if (pd.indexOf(qd) < 0) pd.push(qd); });
return pd;
}
var La = Fa("Tampa_aberta", "simnao", true, "Instalação", "Tampa do assento levantada (padrão: sim — a vista de cima mostra a abertura do assento, não um bloco)");
var Ma = "Adaptadores (Traçar)";
var Na = [Fa("Ad_entrada", "numero", 0, Ma, "DN do adaptador da entrada (boia), mm"), Fa("Y_entrada", "numero", 0, Ma, "Cota do eixo da entrada (boia) acima da base (m); 0 = 86 % do corpo"), Fa("Ad_saida", "numero", 0, Ma, "DN do adaptador da saída, mm"), Fa("Y_saida", "numero", 0, Ma, "Cota do eixo da saída acima da base (m); 0 = 3 cm"),
Fa("Ad_saida2", "numero", 0, Ma, "DN da 2ª saída (coluna exclusiva da válvula de descarga), mm; 0 = sem"), Fa("Ang_saida2", "numero", 0, Ma, "Ângulo da 2ª saída (rad, a partir da 1ª)"),
Fa("Ad_extravasor", "numero", 0, Ma, "DN do adaptador do extravasor (ladrão), mm; 0 = sem"), Fa("Ang_extravasor", "numero", 0, Ma, "Ângulo do extravasor (rad, a partir da saída)"), Fa("Y_extravasor", "numero", 0, Ma, "Cota do eixo do extravasor acima da base (m)"),
Fa("Ad_limpeza", "numero", 0, Ma, "DN do adaptador da limpeza, mm; 0 = sem"), Fa("Ang_limpeza", "numero", 0, Ma, "Ângulo da limpeza (rad, a partir da saída)"), Fa("Y_limpeza", "numero", 0, Ma, "Cota do eixo da limpeza acima da base (m)")];
Na.forEach(function (nd) { nd.instancia = true; });
var Oa = Fa("Com_ligacoes", "simnao", true, "Instalação", "Desenha as ligações da caixa: entrada com torneira de boia, saída e limpeza com registro de gaveta, extravasor com tubo descendente (DN em DN_entrada, DN_saida, DN_extravasor, DN_limpeza; 0 = 25/32/32/32 mm)");
var Pa = [D("Corpo_diametro", 0.332, [0.2, 0.5], n("A"), "Ø do tambor (letra A da ficha, pág. 8)"), D("Corpo_altura", 0.201, [0.1, 0.5], n("B"), "Altura do tambor sob a tampa (letra B, pág. 8)"),
D("Largura_bocais", 0.424, [0.3, 0.7], n("C1"), "Largura nos bocais, eixo X (letra C1, pág. 8)"), D("Largura_bocais_z", 0.386, [0.3, 0.7], n("C2"), "Largura nos bocais, eixo Z (letra C2, pág. 8)"),
D("Tampa_lado", 0.321, [0.2, 0.5], n("F"), "Lado da tampa quadrada (letra F, pág. 8)"), D("Tampa_esp", 0.047, [0.02, 0.1], n("G"), "Espessura da tampa (letra G, pág. 8)")];
function Qa(nd) { return /Jardim|Tanque/i.test(nd) ? 0 : /PressMatic|Press /i.test(nd) ? 6 : /Cozinha|Pia/i.test(nd) ? (/Parede/i.test(nd) ? 4 : 3) : /Parede|Longa/i.test(nd) ? 5 : /Bica Alta/i.test(nd) ? 2 : 1; }
function Ra(nd) { return /Bid[eê]/i.test(nd) ? 4 : /Cozinha|Pia/i.test(nd) ? (/Parede/i.test(nd) ? 3 : 2) : /Parede|Banheira|Chuveiro|Ducha/i.test(nd) ? 1 : 0; }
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
x: [Ha, Fa("Modelo_cuba", "inteiro", 0, "Forma 3D", "0 = de apoio (sobre o tampo), 1 = de embutir/sobrepor (a cuba que não diz \"de apoio\" nem \"semi-encaixe\" é de embutir), 2 = de semi-encaixe — lido da descrição do catálogo", function (nd) { var od = f(nd.descricao); return { v: /APOIO/i.test(od) ? 0 : (/SEMI/i.test(od) ? 2 : 1), origem: "catalogo" }; }),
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
Fa("Uso_metal", "inteiro", -1, "Forma 3D", "Forma da torneira: 0 jardim/tanque, 1 lavatório de mesa, 2 mesa bica alta, 3 cozinha de mesa, 4 cozinha de parede, 5 parede longa, 6 fechamento automático, 7 fechamento automático inclinado (-1 = pelo modelo) — lido da descrição do catálogo", function (nd) { return { v: Qa(f(nd.descricao)), origem: "catalogo" }; })] },
"hid-misturador": { g: "misturador", p: { W: "Largura", H: "Altura", P: "Profundidade", modelo: "Modelo_torneira", uso: "Uso_metal", des: "Desenho_metal" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"],
x: [Fa("Desenho_metal", "inteiro", 0, "Forma 3D", "Forma própria da linha, do desenho cotado: 0 = a forma do uso; 1 e 2 Square de parede, 3 e 4 Epic de mesa, 5 Mangiare, 6 City de parede, 7 longa 1158, 8 a 12 Brilho (mesa, bica alta, misturador, tanque 1134, jardim 1130), 13 a 18 Pertutti, 19 a 26 cozinha Brilho e Pertutti, 27 a 31 Itapema Bella, 32 a 34 Delicatta, 35 a 39 Riva, 40 a 43 Docolinova, 44 a 48 Street, 49 a 52 Triplus, 53 a 57 Lóggica, 58 a 61 Next, 62 a 66 City, 67 a 70 City preta e branca, 71 a 83 Square, Square Edge e Square Cross, 84 a 86 Epic, 87 a 92 Kira, 93 a 97 Priori, 98 a 102 Provence, 103 a 107 Astor, 108 a 111 Match, 112 a 116 Adhara, 117 a 128 Stillo, 129 Uno monobloco, 130 a 143 cozinha Itapema Bella, Delicatta e Riva, 144 a 155 cozinha Vitta, Inova e Trio, 156 a 167 cozinha Street, Triplus e Uno, 168 a 181 cozinha City, Degusto, Áttica, Lóggica e Monet, 182 a 195 monocomandos Epic, Priori, Kira, Monet, Lóggica, Nexus e Prinz, 196 a 204 cozinha Massima, Bistrô, Lóggica, Prinz e Novità, 205 a 212 Trio, 213 a 221 ResidencialFlex, 222 a 241 sensor e PressMatic, 242 a 251 Fiesta, 252 a 257 cozinha com saída para filtro, 258 a 260 Way, 261 boia, 262 a 268 termostáticos e bases embutidas"),
Fa("Modelo_torneira", "inteiro", 0, "Forma 3D", "0 = de parede, 1 = de mesa — lido da descrição do catálogo", Ga(/MESA/i, 1, 0)),
Fa("Uso_metal", "inteiro", -1, "Forma 3D", "Forma do misturador: 0 lavatório de mesa, 1 lavatório de parede, 2 cozinha de mesa, 3 cozinha de parede, 4 bidê (-1 = pelo modelo) — lido da descrição do catálogo", function (nd) { return { v: Ra(f(nd.descricao)), origem: "catalogo" }; })] },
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
"hid-caixa-dagua": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "Diametro_corpo", Db: "Diametro_base", Dt: "0", tipo: "0", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza", ab: "se(Mostrar_agua; 1; 0)", lg: "se(Com_ligacoes; se(Ad_saida > 0; 0; 1); 0)", dE: "DN_entrada", dS: "DN_saida", dX: "DN_extravasor", dL: "DN_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
x: Na.concat([Oa, D("Altura_corpo", 0, [0.2, 4], o("altura_sem_tampa_mm"), "Altura sem a tampa (B da ficha); 0 = proporção do 1000 L"), D("Diametro_corpo", 0, [0.3, 4], o("diametro_sem_tampa_mm"), "Diâmetro sem a tampa (D da ficha); 0 = proporção"),
D("Diametro_base", 0, [0.3, 4], o("diametro_base_mm"), "Diâmetro da base (E da ficha); 0 = proporção")]) },
"hid-cisterna": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "1", ab: "se(Mostrar_agua; 1; 0)" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
x: [D("Altura_corpo", 0, [0.2, 4], o("altura_corpo_mm"), "Altura do corpo sem a tampa; 0 = proporção"), D("Diametro_tampa", 0, [0.1, 2], o("diametro_tampa_mm"), "Diâmetro da tampa de inspeção; 0 = proporção")] },
"hid-reservatorio-tanque": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "0", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "2", ab: "se(Mostrar_agua; 1; 0)", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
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
function Ya(nd, od) {
return function (pd) {
var qd = pd.dim ? pd.dim[od] : null;
if (typeof qd === "number") return { v: h(qd), origem: "catalogo" };
var rd = pd.dados && pd.dados.fichaTecnicaComoImpressa, sd = "";
if (rd) Object.keys(rd).forEach(function (ud) { if (/Dimens.es\s+LxAxP\s*\(cm\)/i.test(ud) && !/embalagem/i.test(ud)) sd = f(rd[ud]); });
var td = /([\d.,]+)\s*x\s*([\d.,]+)\s*x\s*([\d.,]+)/i.exec(sd);
return td ? { v: parseFloat(td[nd + 1].replace(",", ".")) / 100, origem: "catalogo" } : null;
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
function Za(nd) { nd.semConferir = true; return nd; }
function _a(nd, od, pd, qd, rd, sd) { var td = Fa(nd, od, pd, qd, rd, sd); td.semConferir = false; return td; }
function $a(nd, od) { var pd = nd.dados && nd.dados.fichaTecnicaComoImpressa, qd = null; if (pd) Object.keys(pd).forEach(function (rd) { if (qd == null && od.test(rd)) qd = f(pd[rd]); }); return qd; }
function ab(nd) {
var od = nd.dados || {}, pd = f(od.tipoDeExaustao), qd = /\b(A[123]?(AS)?|B11(AS|BS)?|B2[23]|C[135])\b/.exec(pd.toUpperCase());
if (qd) return { v: qd[1], origem: "catalogo" };
if (/natural/i.test(pd)) return { v: "B11", origem: "interpretado" };
var rd = $a(nd, /^Exaust/i) || pd;
if (/for[cç]ad/i.test(rd)) return { v: "B22/B23", origem: "interpretado" };
return null;
}
function bb(nd) {
var od = nd.dados || {}, pd = typeof od.potenciaNominal_kW === "number" ? od.potenciaNominal_kW : null;
if (pd == null && (typeof od.potenciaNominal_kW_GLP === "number" || typeof od.potenciaNominal_kW_GN === "number")) pd = Math.max(typeof od.potenciaNominal_kW_GLP === "number" ? od.potenciaNominal_kW_GLP : 0, typeof od.potenciaNominal_kW_GN === "number" ? od.potenciaNominal_kW_GN : 0);
if (pd == null) { var qd = $a(nd, /^Pot[eê]ncia nominal/i), rd = qd ? /\(([\d.,]+)\s*kW\)/i.exec(qd) : null; if (rd) pd = parseFloat(rd[1].replace(",", ".")); }
return pd != null && pd > 0 ? { v: pd, origem: "catalogo" } : null;
}
function cb(nd) {
var od = nd.dados || {}, pd = typeof od.diametroChamine_mm === "number" ? od.diametroChamine_mm : null;
if (pd == null) { var qd = $a(nd, /^Di[aâ]metro da chamin/i); if (qd && isFinite(parseFloat(qd))) pd = parseFloat(qd); }
return pd != null && pd > 0 ? { v: pd, origem: "catalogo" } : null;
}
function db(nd) { return function (od) { var pd = (od.dados || {})[nd]; return typeof pd === "number" ? { v: pd, origem: "catalogo" } : null; }; }
function eb(nd) { return function (od) { var pd = (od.dados || {})[nd]; return pd != null && f(pd) ? { v: f(pd), origem: "catalogo" } : null; }; }
var fb = [
_a("Tipo_NBR13103", "texto", "", k, "Tipo do aparelho a gás quanto à exaustão (ABNT NBR 13103:2024, Anexo A): A1/A2/A3 (AS = sensor), B11/B11AS/B11BS, B22, B23, C1/C3/C5. Vazio = a ficha não diz (pendência)", ab),
_a("Potencia_kW", "numero", 0, k, "Potência nominal do aparelho a gás (kW), da ficha; 0 = a ficha não dá (pendência)", bb),
Fa("Chamine_diametro_mm", "numero", 0, k, "Diâmetro do duto de exaustão da ficha (mm); 0 = a ficha não dá → NBR 13103, Anexo E, Método 2", cb),
Fa("Chamine_saida", "texto", "fachada", "Instalação", "Por onde sai o duto de exaustão: fachada (pela parede atrás do aparelho) ou cobertura (B11 acima de 24,4 kW: NBR 13103:2024 7.2.1)")
];
U.forEach(function (nd) { if (nd.id === "hid-aquecedor-gas") fb.forEach(function (od) { nd.geo.push(od); }); });
var gb = [Fa("Preco_unitario", "numero", 0, "Instalação", "Preço da peça (R$) quando não há composição SINAPI do produto: a referência da ficha"),
Fa("Fonte_preco", "texto", "", "Instalação", "Fonte do preço (base, código, data)"), Fa("Peca_catalogo", "texto", "", "Instalação", "Identificação da referência de preço"),
Fa("Preco_provisorio", "simnao", false, "Instalação", "Preço provisório (cotar com o fornecedor)"), Fa("Motivo_preco", "texto", "", "Instalação", "Por que o preço é provisório"), Fa("Data_preco", "texto", "", "Instalação", "Data-base do preço")];
U.forEach(function (nd) { if (nd.id === "hid-pia-cozinha" && !nd.geo.some(function (od) { return od.nome === "Uso"; })) nd.geo.push(Fa("Uso", "texto", "", "Instalação", "Uso para o esgoto (NBR 8160): \"pia de cozinha\" (caixa de gordura), \"tanque / lavanderia\" ou \"lavatório\". Vazio = automático pelo cômodo (lavanderia / área de serviço = tanque)")); });
U.forEach(function (nd) {
if (nd.id !== "hid-pia-cozinha" || nd.geo.some(function (od) { return od.nome === "Com_pedra"; })) return;
nd.geo = nd.geo.concat([Fa("Distancia_parede", "comprimento", 0, "Instalação", "Da parede ao eixo da cuba; 0 = fundo da peça encostado"),
Fa("Sifao_no_valor", "simnao", false, "Instalação", "O orçamento leva o sifão junto da peça")], Ia("Preto São Gabriel", { comp: 1.5, prof: 0.6, saia: 0.04 }));
});
U.forEach(function (nd) { if ((nd.id === "hid-torneira" || nd.id === "hid-misturador") && !nd.geo.some(function (od) { return od.nome === "Uso"; })) nd.geo.push(Fa("Uso", "texto", "", "Instalação", "Para que serve este ponto (vazão da norma no cálculo da água): jardim, tanque, máquina de lavar, pia de cozinha, lavatório, chuveiro, banheira ou bidê. Vazio = pelo nome do produto")); });
U.forEach(function (nd) { if (nd.id === "hid-chuveiro") gb.forEach(function (od) { if (!nd.geo.some(function (pd) { return pd.nome === od.nome; })) nd.geo.push(JSON.parse(JSON.stringify(od))); }); });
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
Fa("Horizontal", "simnao", false, k, "Boiler horizontal (lido do modelo do catálogo)", function (nd) { return { v: !!nd.horizontal || /horizontal/i.test(f(nd.codigo)) || (nd.tipo === "reservatorio_termico" && !/VERT/i.test(f(nd.codigo))), origem: "catalogo" }; }),
Fa("Desenho_reservatorio", "simnao", false, k, "Reservatório térmico solar de inox (desenho pela foto e ficha do fabricante)", function (nd) { return { v: nd.tipo === "reservatorio_termico", origem: "catalogo" }; }),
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
function ib(nd, od, pd) {
var qd = [], rd = [], sd, td;
for (sd = 1; sd <= nd; sd++) {
td = "P" + sd;
qd.push(Fa(td + "_x", "comprimento", 0, hb, pd + " " + sd + ": X local do ponto de ligação (m)"), Fa(td + "_y", "comprimento", 0, hb, pd + " " + sd + ": Y local (m; negativo = abaixo do topo)"),
Fa(td + "_z", "comprimento", 0, hb, pd + " " + sd + ": Z local (m)"), Fa(td + "_dn", "numero", 0, hb, pd + " " + sd + ": DN do tubo (mm); 0 = porta inexistente"));
rd.push({ id: "p" + sd, nome: pd + " " + sd, sistema: od, dn: td + "_dn", x: td + "_x", y: td + "_y", z: td + "_z", visivel: td + "_dn > 0", porta: "p" + sd,
papel: "entrada", dir: m("esq"), bidirecional: true, origemPos: "projeto", aConferir: "porta no ponto do traçado do projeto (gravada na instância)" });
}
qd.forEach(function (ud) { ud.instancia = true; });
return { params: qd, conectores: rd };
}
function jb(nd, od, pd, qd, rd) {
var sd = JSON.parse(JSON.stringify(pd)); sd.Conferir = rd.join("; "); sd.A_conferir = rd.length > 0;
return { id: nd, nome: od, valores: sd, fonte: qd, conferir: rd.slice() };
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
["extravasor", "pluvial", "Extravasor", "saida"], ["limpeza", "pluvial", "Limpeza", "saida"]].forEach(function (nd) {
var od = "R_" + nd[0];
pb.params.push(Fa(od + "_x", "comprimento", 0, hb, nd[2] + ": X local (m)"), Fa(od + "_y", "comprimento", 0, hb, nd[2] + ": Y local, acima da base (m)"), Fa(od + "_z", "comprimento", 0, hb, nd[2] + ": Z local (m)"),
Fa(od + "_dn", "numero", 0, hb, nd[2] + ": DN (mm); 0 = sem tubo nesta porta"));
pb.conectores.push({ id: nd[0], nome: nd[2], sistema: nd[1], dn: od + "_dn", x: od + "_x", y: od + "_y", z: od + "_z", visivel: od + "_dn > 0", porta: nd[0], papel: nd[3], dir: m("esq"),
origemPos: "projeto", aConferir: "furo feito na obra no ponto do projeto (a ficha não cota)" });
});
pb.params.forEach(function (nd) { nd.instancia = true; });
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
lb["hid-reservatorio-retangular"] = { g: "reservatorio_ret", p: { Lt: "Comprimento_topo", Wt: "Largura_topo", Lb: "Comprimento_fundo", Wb: "Largura_fundo", H: "Altura", Ht: "Tampa_altura", Rc: "Raio_canto", ab: "se(Mostrar_agua; 1; 0)" },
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
["f1500", "KRT Drainer F 1500 (1,5 cv, trifásica)", 0.32, 0.37, 0.141, "9", 28], ["k1500", "KRT Drainer K 1500 (1,5 cv, trifásica)", 0.334, 0.429, 0.211, "35", 36]].map(function (nd) {
return jb("t-ksb-krt-" + nd[0], "KSB " + nd[1] + " — A " + Math.round(nd[2] * 1000) + " × B " + Math.round(nd[3] * 1000) + " mm, recalque 2\" BSP",
{ Fabricante: "KSB", Linha: "KRT Drainer (submersível)", Codigo: nd[1], Descricao_ficha: "Bomba submersível KSB " + nd[1] + ", passagem de sólidos " + nd[5] + " mm, recalque 2\" BSP",
Link_ficha: "https://www.ksb.com/pt-br", Arquivo_ficha: "KSB - Catalogo Linha Housing 170418.pdf", Edicao_ficha: "Catálogo Linha Housing (17/04/2018), p.36", Pagina_ficha: 36, Pagina_cotas: 36,
Cotas_ficha: "A=" + Math.round(nd[2] * 1000) + "; B=" + Math.round(nd[3] * 1000) + "; C=" + Math.round(nd[4] * 1000) + "; recalque 2\" BSP; peso " + String(nd[6]).replace(".", ",") + " kg",
Largura: nd[2], Altura: nd[3], Profundidade: Math.round(nd[2] * 0.62 * 1000) / 1000, Saida_lateral: true, Cota_recalque: nd[4], DN_recalque: 50 },
"KSB, Catálogo Linha Housing 17/04/2018, p.36 (Dimensionais): A " + Math.round(nd[2] * 1000) + ", B " + Math.round(nd[3] * 1000) + ", C " + Math.round(nd[4] * 1000) + " mm",
["Profundidade (diâmetro do corpo: 0,62 × A, leitura do desenho; a ficha não cota)", "curva de 90° no recalque: desenho de instalação da ficha (item 8)"]);
}) });
var qb = "https://www.zagonel.com.br/uploads/file-1774627382583-930118458.pdf", rb = "https://novo.zagonel.com.br/uploads/file-1762438448021-923946897.pdf";
function sb(nd, od, pd, qd, rd, sd, td, ud, vd, wd, xd) {
var yd = pd === 1;
return jb(nd, od, { Fabricante: "Zagonel", Linha: yd ? "Moment Eletrônica" : "Ducali Eletrônica", Codigo: wd,
Descricao_ficha: (yd ? "Ducha Moment Eletrônica " : "Ducha Ducali Eletrônica ") + ud + " W " + vd + " V, branca",
Link_ficha: yd ? qb : rb, Edicao_ficha: yd ? "Ficha técnica Zagonel Rev. 03 — mar/2026" : "Ficha técnica Zagonel Rev. 02 — jun/2024", Pagina_ficha: 3, Pagina_cotas: 8,
Cotas_ficha: yd ? "182 × 350 (planta); 126 (cabeça); 360 (até o puxador); espalhador Ø150 (75 furos Ø0,9)" : "476 × 265; 237 (corpo); 458 (total); espalhador 210 × 130 (76 furos Ø1)",
Pressao_min_kPa: xd, Pressao_acionamento_kPa: 10, Pressao_max_kPa: 400, Pressao_texto: "acionamento 10 kPa; mínima para vazão (3 L/min) " + xd + " kPa; estática máxima 400 kPa",
Eletrico: true,
Modelo: pd, Largura: qd, Profundidade: rd, Altura: sd, Altura_cabeca: td, Potencia_W: ud, Tensao_V: vd, DN_agua: 20 },
"Zagonel, ficha técnica " + (yd ? "Moment Eletrônica (Rev.03)" : "Ducali Eletrônica (Rev.02)") + ": desenho cotado p.8 e características técnicas p.3", ["DN_agua (rosca 1/2\" = DN 20 soldável: regra de ligação)"]);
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
"Docol, Catálogo Geral, p.253 (desenho cotado da Torneira de Boia Alta Vazão)", ["Largura (planta 33 + 39 = 72 mm: soma de duas cotas do desenho)", "DN_entrada (rosca G 1/2\" = DN 20 soldável: regra de ligação)", "Vazao_L_min: 1.200 L / 30 min do gráfico a 300 kPa (não é vazão nominal)", "Altura_nivel e Comprimento_haste: a ficha não informa (0)"])].concat([["1.669.013.1", "haste de alumínio", 1], ["1.670.013.1", "haste de ABS com catraca de regulagem de nível", 2]].map(function (nd) {
return jb("t-fortlev-" + nd[0].replace(/\./g, "-"), "Fortlev Torneira de boia, " + nd[1] + " — " + nd[0],
{ Fabricante: "Fortlev", Linha: "Torneira de boia Fortlev", Codigo: nd[0], Descricao_ficha: "Torneira de boia Fortlev, " + nd[1] + ", bitolas de 1/2\" e 3/4\" na mesma peça",
Link_ficha: "https://www.fortlev.com.br/wp-content/uploads/2025/12/Mini_Catalogo_PT_Fortlev_Rev.Out-25.pdf", Arquivo_ficha: "Fortlev - Mini Catalogo Rev Out-25.pdf", Edicao_ficha: "Catálogo de Produtos (Mini Catálogo) Rev. Out-25", Pagina_ficha: 13, Pagina_cotas: 13,
Cotas_ficha: "A = 0,15 m (altura entre a entrada e o nível da água); B = 0,41 m (comprimento da torneira instalada); C = 0,17 m (comprimento da haste)",
Pressao_max_kPa: 735.5, Pressao_texto: "Pressão de serviço: 7,5 kgf/cm². Atende à NBR 14534:2000 (ficha, p. 13)",
Comprimento: 0.41, Altura: 0.1653, Largura: 0.078, Altura_nivel: 0.15, Comprimento_haste: 0.17, Modelo_boia: nd[2], DN_entrada: 20 },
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
var nd = "Saida_lateral", od = "nao(Saida_lateral)", pd = "-Largura/2 + Profundidade/2", qd = "Profundidade/2", rd = "max(0.02; DN_recalque/2000 + 0.004)";
return [la("corpo", "Motobomba (volume a conferir)", "0", "0", "0", "Largura", "Altura*0.85", "Profundidade", "Ferro fundido", od),
ma("pescoco", "Boca de recalque", "y", "0", "Altura*0.85", "0", rd, "Altura*0.15", "Ferro fundido", od),
la("alca", "Alça de içamento", "0", "Altura*0.85", "Profundidade*0.3", "Largura*0.6", "Altura*0.1", "0.012", "Aço", od),
na("hidraulica", "Carcaça da hidráulica e pés", pd, "0", "0", [[qd + "*0.7", "0"], [qd + "*0.98", "0.012"], [qd, "Cota_recalque*0.4"], [qd, "Cota_recalque + 0.045"], [qd + "*0.86", "Cota_recalque + 0.06"]], { mat: "Ferro fundido", vis: nd }),
na("motor", "Motor (carcaça)", pd, "Cota_recalque + 0.06", "0", [[qd + "*0.86", "0"], [qd + "*0.86", "(Altura - Cota_recalque)*0.62"], [qd + "*0.7", "(Altura - Cota_recalque)*0.7"], ["0", "(Altura - Cota_recalque)*0.72"]], { mat: "Cinza escuro", vis: nd }),
la("alca-ksb", "Alça de içamento", pd, "Cota_recalque + 0.06 + (Altura - Cota_recalque)*0.7", "0", "Profundidade*0.55", "Altura - Cota_recalque - 0.06 - (Altura - Cota_recalque)*0.7", "0.014", "Preto", nd),
ma("saida", "Bocal do recalque 2\" BSP", "x", pd + " + " + qd + "*0.9", "Cota_recalque", "0", rd, "Largura/2 - (" + pd + " + " + qd + "*0.9)", "Ferro fundido", nd),
ma("tubo-curva", "Curva de 90° (trecho horizontal)", "x", "Largura/2", "Cota_recalque", "0", rd + " + 0.004", "0.05 + " + rd, "PVC", nd),
ma("subida", "Curva de 90° (trecho de subida)", "y", "Largura/2 + 0.05", "Cota_recalque - " + rd, "0", rd + " + 0.004", "0.09 + " + rd, "PVC", nd)];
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
function wb(nd) { return Math.round(nd * 1000); }
function xb(nd, od, pd, qd, rd, sd, td, ud) {
var vd = "A=" + wb(ud.A) + "; B=" + wb(ud.B) + "; C=" + wb(ud.C) + "; D=" + wb(ud.D) + "; E=" + wb(ud.E) + "; F=" + wb(ud.F) + "; G=" + wb(ud.G) + "; H=" + wb(ud.H) + "; J=" + wb(ud.J) + "; K=" + wb(ud.K) + "; L=" + wb(ud.L) + "; M=" + wb(ud.M);
return jb(nd, "Schneider " + od + " " + pd + " cv trifásica — " + wb(ud.A) + " mm de comprimento, sucção " + qd + "\", recalque " + rd + "\"",
{ Fabricante: "Schneider Motobombas", Linha: "Série BC-22 (centrífuga monoestágio, bocais roscados)", Codigo: od + " " + pd + " cv", Descricao_ficha: "Motobomba centrífuga monoestágio " + od + ", " + pd + " cv, trifásica, 60 Hz, bocais roscados BSP, sucção " + qd + " × recalque " + rd,
Link_ficha: "https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf", Edicao_ficha: "Lâmina técnica BC-22 (2023), Dimensões do produto, 60 Hz", Pagina_ficha: 2, Pagina_cotas: 2, Cotas_ficha: vd,
Comprimento_total: ud.A, Carcaca_comprimento: ud.D, Eixo_altura: ud.J, Largura_pes: ud.H, Pe_motor_B: ud.B, Pe_motor_C: ud.C, Topo_recalque: ud.F, Pos_recalque: ud.G, Lado_recalque: ud.K, Lado_caixa_ligacao: ud.L,
DN_succao: sd, DN_recalque: td, Potencia_cv: pd, Modelo: od + " " + pd + " cv" }, ub, vb);
}
U.push({ id: "hid-motobomba-centrifuga", nome: "Motobomba centrífuga monoestágio (Schneider BC-22, rosca BSP)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
descricao: "Motobomba centrífuga monoestágio com motor trifásico e bocais roscados. Origem = centro do comprimento, no piso; eixo ao longo do X, sucção em −X (face da carcaça), motor para +X, recalque para cima do lado +Z, caixa de ligação do lado −Z.",
avisos: [R, "Cotas da lâmina técnica Schneider BC-22 (2023): comprimento, pés, eixo, bocais e lados. Raio do motor/carcaça, aletas e ventilador são proporção do desenho; F, G e K são lidos como distâncias ao eixo. Vazão e altura manométrica: o ponto de operação é do projeto (a lâmina dimensional não traz)."],
geo: tb.map(function (nd) { return D(nd[0], nd[1], nd[2], null, nd[3]); }).concat([F("DN_succao", null, "DN da sucção (rosca BSP de cada modelo)"), F("DN_recalque", null, "DN do recalque (rosca BSP de cada modelo)"),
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
function Gb(nd, od, pd) { var qd = F(nd, null, pd); qd.def = od; return qd; }
var Hb = {}; Object.keys(Oa).forEach(function (nd) { Hb[nd] = Oa[nd]; });
var Ib = tb.map(function (nd) { return D("Bomba_" + nd[0].toLowerCase(), nd[1], nd[2], null, "Motobomba: " + nd[3]); });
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
var nd;
for (nd = 1; nd <= 24; nd++) _b.push({ id: "af-" + nd, nome: "Saída AF-" + nd + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_fria", dn: "DN_saida_AF", x: "0.15 + " + (nd - 1) + "*Passo_saidas", y: "Altura_barrilete_AF + Saida_altura", z: "0",
visivel: Ob + " >= " + nd, papel: "saida", dir: m("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AF-" + nd + " é a do desenho)" });
for (nd = 1; nd <= 16; nd++) _b.push({ id: "aq-" + nd, nome: "Saída AQ-" + nd + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_quente", dn: "DN_saida_AQ", x: Rb + " + " + (nd - 1) + "*Passo_saidas", y: "Altura_barrilete_AQ + Saida_altura", z: "Espaco_barriletes",
visivel: Pb + " >= " + nd, papel: "saida", dir: m("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AQ-" + nd + " é a do desenho)" });
})();
_b.push({ id: "alimentacao", nome: "Alimentação das caixas (boia da 1ª caixa)", sistema: "agua_fria", dn: "DN_alimentacao", x: "-Dist_caixas - 0.1 - " + Kb, y: "Estrado_altura + 1.21*" + Jb + "*0.86",
z: Sb + " - (" + Lb + "*0.97 + 0.06 + Alimentacao_extensao)", papel: "entrada", dir: m("parede"), origemPos: "desenho", aConferir: "ponta da alimentação da 1ª caixa (a posição acompanha o desenho)" });
_b.push({ id: "extravasor", nome: "Extravasor e limpeza (ponta do coletor)", sistema: "pluvial", dn: "DN_extravasor", visivel: "Com_ligacoes", x: Ub + " - " + Tb + " - 0.3", y: "Estrado_altura + 0.02", z: Sb + " - " + Lb + " - 0.5",
papel: "saida", dir: m("esq"), origemPos: "desenho", aConferir: "destino do extravasor é do projeto (nunca no esgoto sanitário)" });
var $b = tb.map(function (nd) { return D("Bomba_" + nd[0].toLowerCase(), nd[1], nd[2], null, "Pressurizador (motobomba): " + nd[3]); });
var ac = {}; Object.keys(Oa).forEach(function (nd) { ac[nd] = Oa[nd]; });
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
U.forEach(function (nd) { if (nd.id === "hid-central-agua-boiler") nd.geo.forEach(function (od) { od.instancia = true; }); });
var bc = b("HidCatalogoSN", "hidcatalogosn.js");
if (bc && bc.DADOS && bc.DADOS.curvar45) (function () {
var nd = bc.DADOS, od = "Tigre FT Esgoto SN 2015";
var pd = "min(45; max(0; Angulo))";
var qd = "Forma 3D desenhada pela RA a partir das cotas da ficha (a ficha não explica o sentido de cada letra: a leitura vai no Conferir do tipo); proporções de desenho não são cota do fabricante.";
function rd(Md, Nd, Od, Pd, Qd, Rd) {
Pd.DN_esgoto = Nd; Pd.Origem_cotas = "catalogo"; Pd.Fonte_cotas = od + ", p." + Od;
Pd.Pagina_ficha = Od; Pd.Pagina_cotas = Od; Pd.Edicao_ficha = "Ficha técnica de esgoto série normal (2015)"; Pd.Cotas_ficha = Qd + " (mm)";
Pd.Descricao_ficha = "Conexão de esgoto série normal DN " + Nd + " — cotas da ficha";
return jb("t-sn-dn" + Nd, "DN " + Nd + " — cotas da ficha", Pd, od + ", p." + Od, Rd);
}
function sd() { return F("DN_esgoto", null, "DN do esgoto"); }
function td() { return [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo (catalogo = lidas da ficha)"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Documento e página da ficha de onde as cotas vêm")]; }
function ud(Md, Nd, Od, Pd, Qd, Rd, Sd) { return { id: Md, nome: Nd, sistema: "esgoto", dn: "DN_esgoto", x: Pd, y: "0", z: "0", papel: Od, dir: m(Qd), bidirecional: Rd, origemPos: "extremidade", aConferir: Sd }; }
function vd(Md, Nd, Od) { return Md.cotas[Nd][String(Od)]; }
function wd(Md) { return "(" + Md + ")"; }
function xd(Md, Nd) { return [wd(Md + "*sen(" + Nd + ")"), wd(Md + "*cos(" + Nd + ")")]; }
var yd = [118, 105, 92, 80, 68];
function zd(Md, Nd, Od, Pd, Qd, Rd) {
function Sd(be) { return wd(Md + (Nd > 0 ? " + " : " - ") + wd(be)); }
var Td = wd(Rd + "*0.6"), Ud = wd(Rd + "*0.8"), Vd = wd(Qd + "*0.12"), Wd = wd(Vd + " + " + Rd + "*3.2"), Xd = wd(Od + " + " + Rd + "*1.2"), Yd = wd(Rd + "*0.35");
var Zd = wd(Od + " - 0.0004"), _d = wd(Xd + " - 0.0001"), $d = wd(Vd + " + 0.0001"), ae = wd(Wd + " - 0.0001");
return {
fora: [[Pd, Sd(Qd)], [Pd, Sd(Td)], [wd(Pd + " - " + Td), Sd("0")]],
dentro: [[wd(Od + " + " + Ud), Sd("0")], [Od, Sd(Ud)], [Od, Sd(Vd)], [Xd, Sd(Vd)], [Xd, Sd(Wd)], [Od, Sd(Wd)]],
anel: [[Zd, Sd(wd($d + " + " + Yd))], [wd(Zd + " + " + Yd), Sd($d)], [wd(_d + " - " + Yd), Sd($d)], [_d, Sd(wd($d + " + " + Yd))], [_d, Sd(wd(ae + " - " + Yd))], [wd(_d + " - " + Yd), Sd(ae)], [wd(Zd + " + " + Yd), Sd(ae)], [Zd, Sd(wd(ae + " - " + Yd))]]
};
}
function Ad(Md, Nd, Od, Pd, Qd, Rd, Sd) {
var Td = wd(Nd + " + (" + Od + " - " + Nd + ")*0.62"), Ud = wd(Pd + "*0.34"), Vd = wd(Pd), Wd = wd(Qd + " - " + Rd);
var Xd = Sd > 0 ? wd(Rd + " + " + Wd + "/2") : wd("-" + Rd + " - " + Wd + "/2");
return [la(Md + "-haste", "Seta de fluxo em relevo (haste)", wd("(" + Nd + " + " + Td + ")/2"), "-" + Ud, Xd, wd(Td + " - " + Nd), wd("2*" + Ud), Wd, "Cinza escuro"),
{ id: Md + "-ponta", nome: "Seta de fluxo em relevo (ponta)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: Sd > 0 ? Rd : "-" + Qd, altura: Wd, contorno: [[Td, "-" + Vd], [Od, "0"], [Td, Vd]], material: "Cinza escuro" }];
}
var Bd = nd.curvar45, Cd = Bd.dns.map(function (Md) {
var Nd = vd(Bd, "A", Md), Od = vd(Bd, "B", Md), Pd = vd(Bd, "DE", Md), Qd = vd(Bd, "d", Md), Rd = vd(Bd, "e", Md), Sd = nd.tubo.e[String(Md)], Td = nd.tubo.B[String(Md)];
return rd("hid-sn-curvar-45", Md, Bd.pag, { Comprimento_bolsa: h(Nd), Comprimento_ponta: h(Od), DE_ponta: h(Pd), D_bolsa: h(Qd), Espessura_porca: h(Rd), Parede: h(Sd), Prof_bolsa: h(Td) },
"A=" + Nd + "; B=" + Od + "; DE=" + Pd + "; d=" + Qd + "; e=" + Rd + "; parede=" + Sd + " e profundidade da bolsa=" + Td + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento do segmento com bolsa, B = do segmento com ponta, DE = Ø externo da ponta, d = Ø interno da bolsa, e = espessura da porca medida entre as faces planas (porca sextavada: a distância entre faces é d + 2e)",
"Parede e profundidade da bolsa: as do tubo SN da ficha (p.7); a ficha não cota a parede desta peça", "Articulação esférica (só por fora: o interior é tubo oco contínuo), raio da esfera (DE/2 + e/2), porca maciça de espessura axial 0,56 d e furo em ampulheta, alojamento e anel de vedação: proporção de desenho, a ficha não cota", "Comprimento total a 0° = A + B (soma dos dois segmentos)"]);
});
U.push({ id: "hid-sn-curvar-45", nome: "Curva ajustável 45° de esgoto (0° a 45°)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Cd,
descricao: "Curva ajustável de esgoto série normal: segmento com ponta lisa chanfrada e segmento com bolsa (alojamento do anel), articulados numa junta esférica e envolvidos pela porca sextavada; o ângulo é parâmetro (0° a 45°). Origem = o centro da articulação, no eixo do tubo; a ponta fica no −X.",
avisos: [qd, "O ângulo fora de 0° a 45° é limitado a essa faixa (produto da ficha)."],
geo: [D("Comprimento_bolsa", h(vd(Bd, "A", Bd.dns[0])), null, null, "A: comprimento do segmento com bolsa (ficha)"), D("Comprimento_ponta", h(vd(Bd, "B", Bd.dns[0])), null, null, "B: comprimento do segmento com ponta (ficha)"),
D("DE_ponta", h(vd(Bd, "DE", Bd.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), D("D_bolsa", h(vd(Bd, "d", Bd.dns[0])), null, null, "d: Ø interno da bolsa (ficha)"),
D("Espessura_porca", h(vd(Bd, "e", Bd.dns[0])), null, null, "e: espessura da porca de travamento (ficha)"),
D("Parede", h(nd.tubo.e[String(Bd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), D("Prof_bolsa", h(nd.tubo.B[String(Bd.dns[0])]), null, null, "Profundidade da bolsa (a do tubo SN, ficha p.7)"),
Fa("Angulo", "numero", 45, "Instalação", "Ângulo de abertura do segmento com bolsa em graus (0 a 45; o produto não passa de 45)"), sd()].concat(td()),
solidos: [], material: "PVC",
conectores: [ud("ponta", "Ponta (segmento com ponta)", "entrada", "-Comprimento_ponta", "esq", true, "posição = extremidade do segmento (cota B da ficha)"),
{ id: "bolsa", nome: "Bolsa (segmento com bolsa, no ângulo)", sistema: "esgoto", dn: "DN_esgoto", x: "Comprimento_bolsa*cos(" + pd + ")", y: "0", z: "-Comprimento_bolsa*sen(" + pd + ")", papel: "saida",
dir: m("dir"), dirf: { x: "cos(" + pd + ")", y: "0", z: "-sen(" + pd + ")" }, bidirecional: true, origemPos: "extremidade", aConferir: "posição = extremidade do segmento com bolsa (cota A da ficha), no ângulo escolhido" }] });
va["hid-sn-curvar-45"] = function () {
var Md = "(DE_ponta/2)", Nd = "(DE_ponta/2 - Parede)", Od = "(DE_ponta/2 + Espessura_porca*0.5)", Pd = "(Parede*1.5)", Qd = "(" + Od + " - " + Pd + ")", Rd = "(" + Od + " + 0.0003)";
var Sd = "(Parede*0.6)", Td = "(Parede*2.2)", Ud = "(D_bolsa/2)", Vd = "(D_bolsa/2 + Parede*2)", Wd = "(D_bolsa/2 + Parede*3)";
var Xd = [[Nd, "-Comprimento_ponta"], [wd(Md + " - " + Sd), "-Comprimento_ponta"], [Md, wd("-Comprimento_ponta + " + Td)], [Md, wd("-raiz(" + Od + "*" + Od + " - " + Md + "*" + Md + ")")]], Yd;
for (Yd = 0; Yd < yd.length; Yd++) Xd.push(xd(Od, yd[Yd]));
var Zd = wd(Nd + " + Parede"), _d = wd("raiz(" + Od + "*" + Od + " - " + Zd + "*" + Zd + ")");
Xd.push([Zd, _d]);
Xd.push([Nd, _d]);
var $d = zd("Comprimento_bolsa", -1, Ud, Wd, "Prof_bolsa", "Parede"), ae = wd("(" + Ud + " + " + Vd + ")/2");
var be = [[Ud, wd("raiz(" + Rd + "*" + Rd + " - " + Ud + "*" + Ud + ")")], [ae, wd("raiz(" + Rd + "*" + Rd + " - " + ae + "*" + ae + ")")], [Vd, wd("raiz(" + Rd + "*" + Rd + " - " + Vd + "*" + Vd + ")")],
[Vd, wd("Comprimento_bolsa - Prof_bolsa - Parede*1.5")]].concat($d.fora).concat($d.dentro);
var ce = "(D_bolsa*0.28)", de = wd("max(" + Od + "; " + Vd + "/cos(22.5) + " + ce + "*tan(22.5)) + 0.0003"), ee = wd(Od + " + 0.0003"), fe = wd("max(DE_ponta/2 + Espessura_porca; " + de + " + D_bolsa*0.1)");
var ge = { pa: fe, pw: ce, pr: de, pq: ee };
return [na("ponta", "Segmento com ponta", "0", "0", "0", Xd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("bolsa", "Segmento com bolsa", "0", "0", "0", be, { eixo: "x", mat: "PVC", fechar: "perfil", rot: pd }),
na("anel", "Anel de vedação da bolsa", "0", "0", "0", $d.anel, { eixo: "x", mat: "Preto", fechar: "perfil", rot: pd }),
{ id: "porca", nome: "Porca de travamento sextavada", forma: "gerada", gerador: "porca_sextavada", x: "0", y: "0", z: "0", rot: pd + "/2", p: ge, material: "Cinza escuro",
env: { x: "-" + ce, y: "-" + fe, z: "-" + fe, dx: wd("2*" + ce), dy: wd("2*" + fe), dz: wd("2*" + fe) } }];
};
var Dd = nd.valvulaRetencao, Ed = Dd.dns.map(function (Md) {
var Nd = vd(Dd, "A", Md), Od = vd(Dd, "B", Md), Pd = vd(Dd, "C", Md), Qd = vd(Dd, "D", Md), Rd = vd(Dd, "DE", Md), Sd = vd(Dd, "DL", Md), Td = nd.tubo.e[String(Md)];
return rd("hid-sn-valvula-retencao", Md, Dd.pag, { Comprimento_total: h(Nd), Prof_bolsa: h(Od), Cota_C: h(Pd), D_tubo: h(Qd), DE_corpo: h(Rd), Largura_tampa: h(Sd), Altura_tampa: h(Sd / 4), Parede: h(Td), Prof_bolsa_tubo: h(nd.tubo.B[String(Md)]) },
"A=" + Nd + "; B=" + Od + "; C=" + Pd + "; D=" + Qd + "; DE=" + Rd + "; DL=" + Sd + "; parede=" + Td + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento de cada bolsa, D = Ø do tubo que entra, DE = Ø externo do corpo, DL = Ø da tampa superior", "Altura_tampa (DL/4: proporção de desenho, a ficha não cota)", "Prof_bolsa_tubo (a do tubo SN da ficha, p.7: 55 / 73 mm)", "C: o sentido no desenho não foi lido — a cota fica no tipo, não é usada no desenho", "B (92,2 / 121,5) tampouco entra no desenho: a bolsa é desenhada com a profundidade do tubo SN da ficha (p.7: 55 / 73), o que deixa a parte alargada com ~60 % do comprimento",
"Parede: a do tubo SN da ficha (p.7); a ficha não cota a parede desta peça. Altura da tampa (DL/4), pescoço, aro, parafusos, transição do corpo e seta de fluxo: proporção de desenho", "Sentido do fluxo: a ficha não marca a seta — a face +X é a saída por convenção; conferir a seta do produto"]);
});
U.push({ id: "hid-sn-valvula-retencao", nome: "Válvula de retenção de esgoto", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Ed,
descricao: "Válvula de retenção de esgoto série normal: corpo com duas bolsas (alojamento do anel), parte central alargada e tampa de inspeção superior encaixada e aparafusada, com a seta de fluxo em relevo. Origem = centro do corpo, no eixo do tubo; o tubo corre pelo X (entrada em −X, saída em +X).",
avisos: [qd],
geo: [D("Comprimento_total", h(vd(Dd, "A", Dd.dns[0])), null, null, "A: comprimento total (ficha)"), D("Prof_bolsa", h(vd(Dd, "B", Dd.dns[0])), null, null, "B: comprimento de cada bolsa (ficha)"),
D("Cota_C", h(vd(Dd, "C", Dd.dns[0])), null, null, "C da ficha (sentido não lido; não usada no desenho)"), D("D_tubo", h(vd(Dd, "D", Dd.dns[0])), null, null, "D: Ø do tubo que entra (ficha)"),
D("DE_corpo", h(vd(Dd, "DE", Dd.dns[0])), null, null, "DE: Ø externo do corpo (ficha)"), D("Largura_tampa", h(vd(Dd, "DL", Dd.dns[0])), null, null, "DL: Ø da tampa superior (ficha)"),
D("Altura_tampa", h(vd(Dd, "DL", Dd.dns[0]) / 4), null, null, "Altura da tampa acima do corpo (proporção de desenho)"), D("Parede", h(nd.tubo.e[String(Dd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), D("Prof_bolsa_tubo", h(nd.tubo.B[String(Dd.dns[0])]), null, null, "Profundidade da bolsa desenhada (a do tubo SN, ficha p.7)"), sd()].concat(td()),
solidos: [], material: "PVC",
conectores: [ud("entrada", "Bolsa de entrada", "entrada", "-Comprimento_total/2", "esq", false, "posição = face da bolsa (cota A da ficha)"), ud("saida", "Bolsa de saída", "saida", "Comprimento_total/2", "dir", false, "posição = face da bolsa (cota A da ficha)")] });
va["hid-sn-valvula-retencao"] = function () {
var Md = "Parede", Nd = "(D_tubo/2)", Od = "(D_tubo/2 + Parede*2.5)", Pd = "(D_tubo/2 - Parede)", Qd = "(DE_corpo/2 - 0.0004)", Rd = wd(Qd + " - Parede*1.5"), Sd = "(Comprimento_total - 2*Prof_bolsa_tubo)", Td = wd(Sd + "*0.28");
var Ud = "(Comprimento_total/2 - Prof_bolsa_tubo)", Vd = wd(Ud + " - " + Td);
var Wd = zd("-Comprimento_total/2", +1, Nd, Od, "Prof_bolsa_tubo", Md), Xd = zd("Comprimento_total/2", -1, Nd, Od, "Prof_bolsa_tubo", Md);
var Yd = [Wd.dentro[0]].concat(Wd.fora.slice().reverse()).concat([[Qd, "-" + Vd], [Qd, Vd]]).concat(Xd.fora).concat(Xd.dentro)
.concat([[Nd, Ud], [Pd, Ud], [Rd, Vd], [Rd, "-" + Vd], [Pd, "-" + Ud], [Nd, "-" + Ud]]).concat([Wd.dentro[5], Wd.dentro[4], Wd.dentro[3], Wd.dentro[2], Wd.dentro[1]]);
var Zd = "(DE_corpo/2*0.8)", _d = wd(Zd + "*0.8"), $d = wd(_d + " - Parede*1.5"), ae = wd(Zd + "*0.88"), be = wd(ae + " + 0.0003"), ce = wd(Qd + "*0.5"), de = wd(Qd + " + Altura_tampa"), ee = wd(Qd + " + Altura_tampa*0.55"), fe = wd(Md + "*3"), ge = wd(de + " - " + Md + "*0.5"), he = wd(ge + " - " + fe), ie = wd(Md + "*0.6");
var je = [[$d, ce], [_d, ce], [_d, ee], [Zd, ee], [Zd, wd(de + " - " + ie)], [wd(Zd + " - " + ie), de], [wd(be + " + " + ie), de], [be, wd(de + " - " + ie)], [be, he], [$d, he]];
var ke = [[wd(ae + " - " + Md), wd(he + " + 0.0001")], [ae, wd(he + " + 0.0001 + " + Md)], [ae, wd(ge + " - " + ie)], [wd(ae + " - " + ie), ge], [wd(ae + "*0.5"), ge], [wd(ae + "*0.5"), wd(ge + " + " + Md + "*0.3")]];
var le = [na("corpo", "Corpo com duas bolsas e parte central alargada", "0", "0", "0", Yd, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("pescoco", "Pescoço e aro da tampa", "0", "0", "0", je, { eixo: "y", mat: "PVC", fechar: "perfil" }),
na("tampa", "Tampa de inspeção encaixada", "0", "0", "0", ke, { eixo: "y", mat: "Cinza claro" }),
na("anel-esq", "Anel de vedação da bolsa de entrada", "0", "0", "0", Wd.anel, { eixo: "x", mat: "Preto", fechar: "perfil" }),
na("anel-dir", "Anel de vedação da bolsa de saída", "0", "0", "0", Xd.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
var me = "(DE_corpo/2)", ne = wd("raiz(" + Qd + "*" + Qd + " - (" + Sd + "*0.1)*(" + Sd + "*0.1)) - 0.0003"), oe = wd(Sd + " - 2*" + Td), pe = wd("-" + oe + "*0.4"), qe = wd(oe + "*0.4");
Ad("seta-a", pe, qe, wd(Sd + "*0.1"), me, ne, +1).concat(Ad("seta-b", pe, qe, wd(Sd + "*0.1"), me, ne, -1)).forEach(function (te) { le.push(te); });
var re, se = wd("(" + Zd + " + " + be + ")/2");
for (re = 0; re < 4; re++) le.push(ma("parafuso" + (re + 1), "Parafuso da tampa " + (re + 1), "y", wd(se + "*cos(" + (45 + 90 * re) + ")"), wd(de + " + 0.00005"), wd(se + "*sen(" + (45 + 90 * re) + ")"), wd(Md + "*1.7"), wd(Md + "*1.6"), "Metal cromado"));
return le;
};
var Fd = nd.prolongamentoValvula, Gd = Fd.dns.map(function (Md) {
var Nd = vd(Fd, "A", Md), Od = vd(Fd, "B", Md), Pd = vd(Fd, "DE", Md), Qd = nd.tubo.e[String(Md)];
return rd("hid-sn-prolongamento-valvula", Md, Fd.pag, { Comprimento_total: h(Nd), Comprimento_ressalto: h(Od), DE_corpo: h(Pd), Parede: h(Qd) }, "A=" + Nd + "; B=" + Od + "; DE=" + Pd + "; parede=" + Qd + " (tubo SN, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa da ponta que encosta na válvula, DE = Ø externo da ponta lisa (e Ø interno da bolsa)", "Parede: a do tubo SN da ficha (p.7); colar da bolsa, alojamento e anel: proporção de desenho"]);
});
U.push({ id: "hid-sn-prolongamento-valvula", nome: "Prolongamento para válvula de retenção", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Gd,
descricao: "Prolongamento (extensão) que acompanha a válvula de retenção de esgoto: tubo com ponta lisa chanfrada de um lado e bolsa com alojamento do anel do outro. Origem = centro da peça, no eixo do tubo; a bolsa fica na face +X (a que encosta na válvula).",
avisos: [qd],
geo: [D("Comprimento_total", h(vd(Fd, "A", Fd.dns[0])), null, null, "A: comprimento total (ficha)"), D("Comprimento_ressalto", h(vd(Fd, "B", Fd.dns[0])), null, null, "B: profundidade da bolsa (ficha)"),
D("DE_corpo", h(vd(Fd, "DE", Fd.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), D("Parede", h(nd.tubo.e[String(Fd.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), sd()].concat(td()),
solidos: [], material: "PVC",
conectores: [ud("a", "Ponta A", "entrada", "-Comprimento_total/2", "esq", true, "posição = extremidade (cota A da ficha)"), ud("b", "Ponta B (bolsa, lado da válvula)", "saida", "Comprimento_total/2", "dir", true, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-prolongamento-valvula"] = function () {
var Md = "Parede", Nd = "(DE_corpo/2)", Od = "(DE_corpo/2 - Parede)", Pd = "(DE_corpo/2 + Parede*3)", Qd = "(Parede*0.6)", Rd = "(Parede*2.2)", Sd = "(Parede*1.5)";
var Td = zd("Comprimento_total/2", -1, Nd, Pd, "Comprimento_ressalto", Md);
var Ud = [[Od, "-Comprimento_total/2"], [wd(Nd + " - " + Qd), "-Comprimento_total/2"], [Nd, wd("-Comprimento_total/2 + " + Rd)], [Nd, wd("Comprimento_total/2 - Comprimento_ressalto - " + Sd)]].concat(Td.fora).concat(Td.dentro).concat([[Od, wd("Comprimento_total/2 - Comprimento_ressalto")]]);
return [na("corpo", "Prolongamento (ponta e bolsa)", "0", "0", "0", Ud, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("anel", "Anel de vedação da bolsa", "0", "0", "0", Td.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
};
var Hd = nd.adaptadores.maquinaLavarLouca, Id = nd.adaptadores.pag, Jd = [40, 50].map(function (Md) {
var Nd = nd.tubo.e[String(Md)];
return rd("hid-sn-adaptador-lavar-louca", Md, Id, { Comprimento_total: h(Hd.A), Comprimento_mangueira: h(Hd.L), D1: h(Hd.D1), D2: h(Hd.D2), D3: h(Hd.D3), D4: h(Hd.D4), DN_mangueira: Hd.D2, Parede: h(Nd) },
"k=" + Hd.k + "; D1=" + Hd.D1 + "; D2=" + Hd.D2 + "; D3=" + Hd.D3 + "; D4=" + Hd.D4 + "; L=" + Hd.L + "; A=" + Hd.A + "; parede=" + Nd + " (tubo SN DN " + Md + ", p.7)",
["Sentido das letras (leitura nossa do desenho): D1 e D2 = Ø da ponta da mangueira (22 raiz do friso e 25 crista), D3 e D4 = Ø externo dos degraus que entram no tubo de 40 e no de 50, L = comprimento da ponta da mangueira, A = comprimento total",
"Parede: a do tubo SN do DN da peça (p.7), a ficha não cota; três frisos de mangueira, transições cônicas e chanfros: proporção de desenho", "DN do ponto da mangueira = D2 (25): a ficha dá Ø, não DN"]);
});
U.push({ id: "hid-sn-adaptador-lavar-louca", nome: "Adaptador para máquina de lavar louça (25/22 × 40/50)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Jd,
descricao: "Adaptador da saída da máquina de lavar louça para o tubo de esgoto de 40 ou de 50: ponta da mangueira com frisos e degraus cônicos D3/D4. Origem = centro da peça, no eixo; a ponta da mangueira fica no −X.",
avisos: [qd],
geo: [D("Comprimento_total", h(Hd.A), null, null, "A: comprimento total (ficha)"), D("Comprimento_mangueira", h(Hd.L), null, null, "L: comprimento da ponta da mangueira (ficha)"), D("D1", h(Hd.D1), null, null, "D1 (ficha)"),
D("D2", h(Hd.D2), null, null, "D2 (ficha)"), D("D3", h(Hd.D3), null, null, "D3 (ficha)"), D("D4", h(Hd.D4), null, null, "D4 (ficha)"), D("Parede", h(nd.tubo.e["40"]), null, null, "Espessura da parede (a do tubo SN do DN, ficha p.7)"), F("DN_mangueira", null, "DN do ponto da mangueira (= D2 da ficha)"), sd()].concat(td()),
solidos: [], material: "PVC",
conectores: [{ id: "mangueira", nome: "Ponta da mangueira (máquina)", sistema: "esgoto", dn: "DN_mangueira", x: "-Comprimento_total/2", y: "0", z: "0", papel: "entrada", dir: m("esq"), bidirecional: false, origemPos: "extremidade", aConferir: "posição = extremidade (cota A da ficha)" },
ud("tubo", "Tubo de esgoto (40 ou 50)", "saida", "Comprimento_total/2", "dir", false, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-adaptador-lavar-louca"] = function () {
var Md = "(-Comprimento_total/2)", Nd = wd("-Comprimento_total/2 + Comprimento_mangueira"), Od = "(Comprimento_mangueira/3)", Pd = "(D1/2)", Qd = "(D2/2)", Rd = "(D3/2)", Sd = "(D4/2)", Td = "Parede", Ud = "(Parede*0.6)";
var Vd = wd(Pd + " - " + Td), Wd = wd(Rd + " - " + Td), Xd = wd(Sd + " - " + Td), Yd = wd("(" + Rd + " - " + Pd + ")*0.6"), Zd = wd("(" + Sd + " - " + Rd + ")*0.8"), _d = wd(Nd + " + (Comprimento_total - Comprimento_mangueira)*0.5");
var $d = [[Vd, Md], [wd(Pd + " - " + Ud), Md], [Pd, wd(Md + " + " + Ud)]], ae;
for (ae = 0; ae < 3; ae++) {
var be = wd(Md + " + " + ae + "*" + Od);
$d.push([Pd, wd(be + " + " + Od + "*0.08")], [Qd, wd(be + " + " + Od + "*0.7")], [Qd, wd(be + " + " + Od + "*0.78")], [Pd, wd(be + " + " + Od + "*0.84")]);
}
$d.push([Pd, Nd], [Rd, wd(Nd + " + " + Yd)], [Rd, _d], [Sd, wd(_d + " + " + Zd)], [Sd, wd("Comprimento_total/2 - " + Ud)], [wd(Sd + " - " + Ud), "Comprimento_total/2"], [Xd, "Comprimento_total/2"],
[Xd, wd(_d + " + " + Zd)], [Wd, _d], [Wd, wd(Nd + " + " + Yd)], [Vd, Nd]);
return [na("corpo", "Adaptador (ponta da mangueira com frisos e degraus)", "0", "0", "0", $d, { eixo: "x", mat: "PVC", fechar: "perfil" })];
};
var Kd = nd.adaptadores.saidaVaso100, Ld = [rd("hid-sn-adaptador-saida-vaso", 100, Id, { Comprimento_total: h(Kd.A), Comprimento_encaixe: h(Kd.B), D_encaixe: h(Kd.C), DE_tubo: h(Kd.DE), Parede: h(nd.tubo.e["100"]) },
"A=" + Kd.A + "; B=" + Kd.B + "; C=" + Kd.C + "; DE=" + Kd.DE + "; parede=" + nd.tubo.e["100"] + " (tubo SN DN 100, p.7)",
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento do encaixe no vaso, C = Ø do encaixe no vaso, DE = Ø externo do lado do tubo", "Parede: a do tubo SN DN 100 (p.7), a ficha não cota; aba de assentamento (Ø 1,24 DE, 2,4 parede de largura), alojamento e anel de vedação (a meia profundidade do encaixe, 14 % de B de largura): proporção de desenho"])];
U.push({ id: "hid-sn-adaptador-saida-vaso", nome: "Adaptador para saída de vaso sanitário DN 100", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: Ld,
descricao: "Adaptador entre a saída do vaso sanitário e o tubo de esgoto DN 100: ponta lisa chanfrada do lado do tubo, aba de assentamento e encaixe com anel de vedação no alojamento. Origem = centro da peça, no eixo; o encaixe no vaso fica na face +X.",
avisos: [qd],
geo: [D("Comprimento_total", h(Kd.A), null, null, "A: comprimento total (ficha)"), D("Comprimento_encaixe", h(Kd.B), null, null, "B: comprimento do encaixe no vaso (ficha)"), D("D_encaixe", h(Kd.C), null, null, "C: Ø do encaixe no vaso (ficha)"),
D("DE_tubo", h(Kd.DE), null, null, "DE: Ø externo do lado do tubo (ficha)"), D("Parede", h(nd.tubo.e["100"]), null, null, "Espessura da parede (a do tubo SN DN 100, ficha p.7)"), sd()].concat(td()),
solidos: [], material: "PVC",
conectores: [ud("vaso", "Saída do vaso (encaixe)", "entrada", "Comprimento_total/2", "dir", false, "posição = face do encaixe (cota A da ficha)"), ud("tubo", "Tubo de esgoto", "saida", "-Comprimento_total/2", "esq", false, "posição = extremidade (cota A da ficha)")] });
va["hid-sn-adaptador-saida-vaso"] = function () {
var Md = "Parede", Nd = "(DE_tubo/2)", Od = "(D_encaixe/2)", Pd = wd(Od + " - " + Md + "*2"), Qd = wd(Md + "*0.6"), Rd = wd(Md + "*2.2"), Sd = wd(Md + "*1.2"), Td = "(Comprimento_total/2 - Comprimento_encaixe)";
var Ud = wd(Td + " + Comprimento_encaixe*0.43"), Vd = wd(Ud + " + Comprimento_encaixe*0.14"), Wd = wd(Od + " - " + Md + "*1.4"), Xd = wd(Nd + " + DE_tubo*0.12"), Yd = wd(Md + "*2.4"), Zd = wd(Md + "*0.5");
var _d = [[Pd, "-Comprimento_total/2"], [wd(Nd + " - " + Qd), "-Comprimento_total/2"], [Nd, wd("-Comprimento_total/2 + " + Rd)], [Nd, Td], [Od, Td], [Od, Ud], [Wd, Ud], [Wd, Vd], [Od, Vd], [Od, wd("Comprimento_total/2 - " + Sd)], [wd(Od + " - " + Sd), "Comprimento_total/2"], [Pd, "Comprimento_total/2"]];
var $d = [[wd(Nd + " + 0.0001"), wd(Td + " - " + Yd)], [wd(Xd + " - " + Zd), wd(Td + " - " + Yd)], [Xd, wd(Td + " - " + Yd + " + " + Zd)], [Xd, wd(Td + " - " + Zd)], [wd(Xd + " - " + Zd), Td], [wd(Nd + " + 0.0001"), Td]];
var ae = [[wd(Wd + " + 0.0001"), wd(Ud + " + 0.0001")], [wd(Od + " + 0.0006 - " + Zd + "*0.6"), wd(Ud + " + 0.0001")], [wd(Od + " + 0.0006"), wd(Ud + " + 0.0001 + " + Zd + "*0.6")], [wd(Od + " + 0.0006"), wd(Vd + " - 0.0001 - " + Zd + "*0.6")], [wd(Od + " + 0.0006 - " + Zd + "*0.6"), wd(Vd + " - 0.0001")], [wd(Wd + " + 0.0001"), wd(Vd + " - 0.0001")]];
return [na("corpo", "Adaptador (ponta lisa, encaixe com alojamento)", "0", "0", "0", _d, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("aba", "Aba de assentamento", "0", "0", "0", $d, { eixo: "x", mat: "PVC", fechar: "perfil" }),
na("anel", "Anel de vedação do encaixe", "0", "0", "0", ae, { eixo: "x", mat: "Preto", fechar: "perfil" })];
};
})();
var cc = b("HidCatalogoTG", "hidcatalogotg.js");
if (cc && cc.DADOS) (function () {
var nd = cc.DADOS;
var od = "Forma 3D desenhada pela RA a partir das cotas da página do produto e da foto; o que a página não cota é proporção de desenho (ver Conferir).";
function pd(Gd) { return "(" + Gd + ")"; }
function qd(Gd, Hd, Id, Jd, Kd, Ld, Md) {
var Nd = nd.base + Hd.pagina;
Jd.Fabricante = "Tigre"; Jd.Codigo = Id; Jd.Origem_cotas = "catalogo"; Jd.Fonte_cotas = nd.fonte + " " + Hd.pagina; Jd.Link_ficha = Nd;
Jd.Edicao_ficha = "Página do produto lida em " + nd.lidoEm; Jd.Cotas_ficha = Kd + " (mm)"; Jd.Descricao_ficha = Md;
return jb("t-tg-" + Id, Md + " (" + Id + ")", Jd, nd.fonte + " " + Hd.pagina, Ld);
}
function rd(Gd) {
return [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(Gd);
}
function sd(Gd, Hd, Id, Jd, Kd, Ld, Md) { return { id: Gd, nome: Hd, sistema: Id, dn: Jd, x: Kd, y: "0", z: "0", papel: Md, dir: m(Ld), bidirecional: true, origemPos: "extremidade", conferir: "posição = extremidade da peça" }; }
function td(Gd, Hd) { return F(Gd, null, Hd); }
function ud(Gd, Hd, Id, Jd, Kd, Ld, Md, Nd) {
U.push({ id: Gd, nome: Hd, categoria: "conexao_tubo", sistemas: Id, tipos: [], generico: false, tiposFicha: Jd, descricao: Kd, avisos: [od], geo: Ld, solidos: [], material: Nd, conectores: Md });
}
var vd = function (Gd) { return Object.keys(Gd.itens); };
var wd = nd.buchaLongaSR;
ud("hid-tg-bucha-longa", "Bucha de redução longa série reforçada", ["esgoto"], vd(wd).map(function (Gd) {
var Hd = wd.itens[Gd];
return qd("hid-tg-bucha-longa", wd, Gd, { Comprimento_total: h(Hd.A), Prof_bolsa: h(Hd.B), DE_ponta: h(Hd.De), D_bolsa: h(Hd.D), DN_esgoto: Hd.dn, DN_menor: Hd.dn2 }, "A=" + Hd.A + "; B=" + Hd.B + "; De=" + Hd.De + "; D=" + Hd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa menor, De = externo da ponta, D = interno da bolsa", "Parede, cone e colar da bolsa: proporção de desenho"], "Bucha de redução longa SR " + Hd.dn + " x " + Hd.dn2);
}), "Bucha de redução longa de esgoto série reforçada: entra na bolsa do tubo maior e recebe o tubo menor. Origem = centro da peça; a ponta fica no −X.",
rd([D("Comprimento_total", 0.0878, null, null, "A: comprimento total"), D("Prof_bolsa", 0.037, null, null, "B: profundidade da bolsa"), D("DE_ponta", 0.0507, null, null, "De: externo da ponta"), D("D_bolsa", 0.04, null, null, "D: interno da bolsa"),
td("DN_esgoto", "DN maior"), td("DN_menor", "DN menor")]),
[sd("maior", "Ponta (tubo maior)", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), sd("menor", "Bolsa (tubo menor)", "esgoto", "DN_menor", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
va["hid-tg-bucha-longa"] = function () {
var Gd = "(-Comprimento_total/2)", Hd = "(Comprimento_total/2)", Id = "(DE_ponta*0.055)", Jd = "(DE_ponta/2)", Kd = "(D_bolsa/2)", Ld = pd(Kd + " + " + Id), Md = pd(Hd + " - Prof_bolsa"), Nd = pd(Md + " - (" + Jd + " - " + Ld + ")");
var Od = pd(Hd + " - Comprimento_total*0.11"), Pd = pd(Hd + " - Comprimento_total*0.025"), Qd = pd(Ld + " + " + Id + "*0.8"), Rd = pd(Kd + " - " + Id + "*0.8");
var Sd = [[pd(Jd + " - " + Id), Gd], [pd(Jd + " - " + Id + "*0.4"), Gd], [Jd, pd(Gd + " + " + Id)], [Jd, Nd], [Ld, Md], [Ld, Od], [Qd, pd(Od + " + " + Id + "*0.5")], [Qd, pd(Pd + " - " + Id + "*0.5")], [Ld, Pd], [Ld, Hd],
[Kd, Hd], [Kd, Md], [Rd, pd(Md + " - 0.0003")], [Rd, pd(Nd + " - " + Id)], [pd(Jd + " - " + Id), pd(Nd + " - (" + Jd + " - " + Id + " - " + Rd + ") - " + Id)]];
return [na("corpo", "Bucha (ponta, cone e bolsa)", "0", "0", "0", Sd, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" })];
};
var xd = nd.luvaCorrerSR;
ud("hid-tg-luva-correr", "Luva de correr série reforçada", ["esgoto"], vd(xd).map(function (Gd) {
var Hd = xd.itens[Gd];
return qd("hid-tg-luva-correr", xd, Gd, { Comprimento_total: h(Hd.A), Diametro_interno: h(Hd.D), DN_esgoto: Hd.dn }, "A=" + Hd.A + "; D=" + Hd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento, D = diâmetro interno", "Parede e posição dos anéis: proporção do desenho (o desenho não está em escala)"], "Luva de correr SR DN " + Hd.dn);
}), "Luva de correr de esgoto série reforçada: desliza sobre o tubo para emendar ou consertar; um anel de vedação em cada boca. Origem = centro.",
rd([D("Comprimento_total", 0.0825, null, null, "A: comprimento"), D("Diametro_interno", 0.0507, null, null, "D: diâmetro interno"), td("DN_esgoto", "DN do esgoto")]),
[sd("a", "Boca A", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), sd("b", "Boca B", "esgoto", "DN_esgoto", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
va["hid-tg-luva-correr"] = function () {
var Gd = "Comprimento_total", Hd = "(-Comprimento_total/2)", Id = "(Comprimento_total/2)", Jd = "(Diametro_interno/2)", Kd = "(Diametro_interno*0.035)", Ld = pd(Jd + " + " + Kd), Md = pd(Jd + " + " + Kd + "*2.6"), Nd = pd(Jd + " + " + Kd + "*1.6");
function Od(Sd) { return pd(Hd + " + " + Gd + "*" + Sd); } function Pd(Sd) { return pd(Id + " - " + Gd + "*" + Sd); }
var Qd = [[Jd, Hd], [Ld, Hd], [Ld, Od("0.075")], [Md, Od("0.09")], [Md, Od("0.23")], [Ld, Od("0.245")], [Ld, Pd("0.245")], [Md, Pd("0.23")], [Md, Pd("0.09")], [Ld, Pd("0.075")], [Ld, Id], [Jd, Id],
[Jd, Pd("0.115")], [Nd, Pd("0.115")], [Nd, Pd("0.2")], [Jd, Pd("0.2")], [Jd, Od("0.2")], [Nd, Od("0.2")], [Nd, Od("0.115")], [Jd, Od("0.115")]];
function Rd(Sd, Td, Ud) { return na(Sd, "Anel de vedação", "0", "0", "0", [[pd(Jd + " + 0.0001"), Td], [pd(Nd + " - 0.0001"), Td], [pd(Nd + " - 0.0001"), Ud], [pd(Jd + " + 0.0001"), Ud]], { eixo: "x", mat: "Preto", fechar: "perfil" }); }
return [na("corpo", "Luva de correr", "0", "0", "0", Qd, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" }), Rd("anel-a", Od("0.12"), Od("0.195")), Rd("anel-b", Pd("0.195"), Pd("0.12"))];
};
function yd(Gd, Hd, Id, Jd) { var Kd = [], Ld, Md = "(" + Hd + " - " + Gd + ")/" + Jd; for (Ld = 0; Ld < Jd; Ld++) Kd.push([pd(Id + "*0.965"), pd(Gd + " + " + Md + "*" + Ld)], [Id, pd(Gd + " + " + Md + "*" + (Ld + 0.5))]); Kd.push([pd(Id + "*0.965"), Hd]); return Kd; }
function zd(Gd, Hd, Id, Jd, Kd, Ld) { return na(Gd, Hd, "0", "0", "0", [["0.001", Id], [Kd, Id], [Kd, pd(Id + " + " + Jd)], ["0.001", pd(Id + " + " + Jd)]], { eixo: "x", mat: Ld, fechar: "perfil" }); }
function Ad(Gd, Hd, Id, Jd) { return na(Gd, "Porca", "0", "0", "0", [["0.001", Hd], [Jd, Hd], [Jd, pd(Hd + " + " + Id)], ["0.001", pd(Hd + " + " + Id)]], { eixo: "x", mat: "PVC marrom", fechar: "perfil", segmentos: 8 }); }
var Bd = { "1/2": 21, "3/4": 26.5, "1": 33, "1 1/4": 42, "1 1/2": 48, "2": 60, "2 1/2": 75, "3": 88, "4": 113 };
var Cd = nd.adaptadorRegistro, Dd = "Tigre, Catálogo de água fria 2024 (inglês)", Ed = "https://tigresite.s3.amazonaws.com/2024/06/TG-457-23-CATALOGO-AGUA-FRIA-2024_ingles_BAIXA-1.pdf", Fd = [];
vd(Cd).forEach(function (Gd) {
var Hd = Cd.itens[Gd], Id = "Adaptador para caixa d’água com registro " + Hd.dn + " x " + Hd.rosca + "\"", Jd = "A=" + Hd.A + "; A1=" + Hd.A1 + "; B=" + Hd.B + "; C=" + Hd.dn + "; D=" + Hd.D + "; rosca " + Hd.rosca + "\"";
var Kd = Math.round(Hd.A * 1.3) / 10;
var Ld = qd("hid-tg-adaptador-registro", Cd, Gd, { Comprimento_total: h(Hd.A), Comprimento_flange_bolsa: h(Hd.B), D_flange: h(Hd.D), D_rosca: h(Bd[Hd.rosca]), Altura_alavanca: h(Hd.A1), DN_agua: Hd.dn }, Jd,
["Tipo antigo, mantido para o projeto salvo: a leitura nossa anterior das letras (B = da flange à bolsa, A1 = altura da alavanca) estava errada; use o tipo com o desenho cotado", "D_rosca é um diâmetro de desenho aproximado", "Prof_rosca e Alavanca_passa não existem neste desenho antigo"].concat(Hd.fora ? ["A página marca este código como descontinuado"] : []), Id);
var Md = { Fabricante: "Tigre", Codigo: Gd, Origem_cotas: "catalogo", Fonte_cotas: Dd + ", p.90", Link_ficha: Ed, Edicao_ficha: "Catálogo de 2024", Pagina_ficha: "90", Cotas_ficha: Jd + " (mm)", Descricao_ficha: Id,
Desenho_reg: 1, Comprimento_total: h(Hd.A), Prof_rosca: h(Hd.A1), Comprimento_flange_bolsa: h(Hd.A - Hd.A1 - Kd), D_flange: h(Hd.D), D_rosca: h(Bd[Hd.rosca]), Altura_alavanca: h(Hd.B - Hd.D / 2), Alavanca_passa: h(Kd), DN_agua: Hd.dn };
var Nd = jb("t-tg-" + Gd + "-ficha", Id + " (" + Gd + ") — medidas da ficha", Md, Dd + ", p.90", [
"Desenho cotado (p.90), leitura nossa das letras: A = da ponta da alavanca à ponta da rosca, A1 = da face da flange à ponta da rosca, B = altura total, C = bitola, D = Ø da flange",
"Quanto a alavanca passa da bolsa (Alavanca_passa), porca, junta, nervuras e corpo do registro: proporção do desenho, não são cotados",
"Comprimento_flange_bolsa e Altura_alavanca são derivados das cotas (A − A1 − Alavanca_passa; B − D/2)",
"Rosca " + Hd.rosca + "\" desenhada com diâmetro aproximado (D_rosca)"].concat(Hd.fora ? ["A página do produto marca este código como descontinuado"] : []));
Ld.legado = true; Fd.push(Nd, Ld);
});
ud("hid-tg-adaptador-registro", "Adaptador para caixa d’água com registro", ["agua_fria"], Fd, "Adaptador de saída de caixa d'água com registro de esfera embutido: a ponta roscada atravessa a parede da caixa e as flanges com junta vedam. Origem = centro; a rosca fica no −X.",
rd([D("Comprimento_total", 0.124, null, null, "A: comprimento total"), D("Comprimento_flange_bolsa", 0.075, null, null, "Da flange à boca da bolsa"), D("D_flange", 0.0703, null, null, "D: diâmetro da flange"),
D("D_rosca", 0.0265, null, null, "Diâmetro de desenho da rosca"), D("Altura_alavanca", 0.043, null, null, "Topo da alavanca acima do eixo"), td("DN_agua", "Bitola da bolsa"),
Ea("Desenho_reg", "inteiro", 0, "Forma 3D", "0 = a forma antiga; 1 = a do desenho cotado"), D("Prof_rosca", 0.043, null, null, "A1: da face da flange à ponta da rosca"), D("Alavanca_passa", 0, null, null, "Quanto a alavanca passa da boca da bolsa")]),
[sd("caixa", "Lado da caixa (rosca)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), sd("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2 - Alavanca_passa", "dir", "saida")], "PVC marrom");
va["hid-tg-adaptador-registro"] = function () {
var Gd = "(-Comprimento_total/2)", Hd = "(Comprimento_total/2)", Id = "(DN_agua/1000)", Jd = pd(Id + "/2"), Kd = pd(Id + "*0.62"), Ld = "(D_flange/2)", Md = "(D_flange*0.085)", Nd = "(D_flange*0.06)";
var Od = pd(Hd + " - Comprimento_flange_bolsa"), Pd = pd(Od + " - " + Md), Qd = pd(Pd + " - " + Nd), Rd = pd(Qd + " - " + Md), Sd = "(D_rosca/2)", Td = pd(Sd + "*0.72"), Ud = pd("max(" + Kd + "*1.08; D_rosca*0.6)"), Vd = "Comprimento_flange_bolsa";
var Wd = [[Td, Gd]].concat(yd(Gd, Rd, Sd, 9)).concat([[Sd, Od], [Td, Od]]);
var Xd = pd(Od + " + " + Vd + "*0.3"), Yd = pd(Ud + "*1.22");
var Zd = [[Td, Od], [Ud, Od], [Ud, pd(Xd + " - " + Vd + "*0.2")], [Yd, pd(Xd + " - " + Vd + "*0.08")], [Yd, pd(Xd + " + " + Vd + "*0.08")], [Ud, pd(Xd + " + " + Vd + "*0.2")], [Ud, pd(Hd + " - " + Vd + "*0.42")], [Kd, pd(Hd + " - " + Vd + "*0.34")], [Kd, Hd], [Jd, Hd], [Jd, pd(Hd + " - " + Vd + "*0.3")], [Td, pd(Hd + " - " + Vd + "*0.34")]];
var _d = "(Altura_alavanca)", $d = "(Altura_alavanca*0.2)", ae = "Comprimento_total", be = "(D_flange*0.17)", ce = "(D_flange*0.1)";
var de = pd(Xd + " - " + ae + "*0.08"), ee = pd(Xd + " + " + ae + "*0.6");
var fe = [na("rosca", "Ponta roscada", "0", "0", "0", Wd, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
zd("flange-caixa", "Flange (lado da caixa)", Rd, Md, Ld, "PVC marrom"), zd("junta", "Junta de vedação", Qd, Nd, pd(Ld + "*0.94"), "Preto"), zd("flange", "Flange", Pd, Md, Ld, "PVC marrom"),
na("corpo", "Corpo do registro e bolsa", "0", "0", "0", Zd, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
ma("haste", "Haste do registro", "y", Xd, "0", "0", pd(Ud + "*0.55"), pd(_d + " - " + $d), "PVC marrom"),
ma("cubo", "Cubo da alavanca", "y", Xd, pd(_d + " - " + $d + "*2"), "0", pd(Ud + "*0.72"), pd($d + "*2"), "laranja"),
{ id: "alavanca", nome: "Alavanca", forma: "extrusao", plano: "planta", x: "0", y: pd(_d + " - " + $d), z: "0", altura: $d, material: "laranja",
contorno: [[de, be], [pd(Xd + " + " + ae + "*0.12"), be], [pd(ee + " - " + ce), ce], [ee, pd(ce + "*0.5")], [ee, "-" + pd(ce + "*0.5")], [pd(ee + " - " + ce), "-" + ce], [pd(Xd + " + " + ae + "*0.12"), "-" + be], [de, "-" + be]] }];
fe.forEach(function (De) { De.visivel = "Desenho_reg < 1"; });
var ge = pd(Gd + " + Prof_rosca"), he = "Prof_rosca", ie = pd(Hd + " - Alavanca_passa"), je = pd(Gd + " + " + ae + "*0.55"), ke = "(Prof_rosca*0.28)", le = "(D_flange*0.24)", me = "(D_flange*0.29)", ne = pd(Id + "*0.68"), oe = "(Comprimento_flange_bolsa)";
var pe = [[Td, Gd]].concat(yd(Gd, ge, Sd, 9)).concat([[Td, ge]]);
var qe = [[Td, ge], [le, ge], [le, pd(je + " - " + oe + "*0.22")], [me, pd(je + " - " + oe + "*0.1")], [me, pd(je + " + " + oe + "*0.12")], [Kd, pd(je + " + " + oe + "*0.26")], [Kd, pd(ie + " - " + oe + "*0.14")], [ne, pd(ie + " - " + oe + "*0.14")], [ne, ie], [Jd, ie], [Jd, pd(ie + " - " + oe + "*0.24")], [Td, pd(ie + " - " + oe + "*0.28")]];
var re = pd(_d + " - " + $d), se = pd(Gd + " + " + ae + "*0.45"), te = Hd, ue = pd(je + " + " + ae + "*0.06"), ve = "(D_flange*0.14)", we = "(D_flange*0.075)", xe = "(D_flange*0.05)", ye = pd(ge + " + " + ke), ze = pd(Ld + " - " + me + "*0.9"), Ae = pd("(" + Ld + " + " + me + "*0.9)/2");
function Be(De, Ee, Fe, Ge, He) { return { id: De, nome: "Nervura da flange", forma: "caixa", x: pd(ye + " + " + xe + "/2"), y: Ee, z: Fe, dx: xe, dy: Ge, dz: He, material: "PVC marrom" }; }
var Ce = [na("rosca-c", "Ponta roscada", "0", "0", "0", pe, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
zd("porca-c", "Porca-flange (lado de fora da parede)", pd(ge + " - " + he + "*0.57"), pd(he + "*0.33"), pd(Ld + "*0.92"), "PVC marrom"),
zd("junta-c", "Junta de vedação", pd(ge + " - " + he + "*0.06"), pd(he + "*0.06"), pd(Ld + "*0.9"), "Borracha preta"),
zd("flange-c", "Flange", ge, ke, Ld, "PVC marrom"),
na("corpo-c", "Corpo do registro e bolsa", "0", "0", "0", qe, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
Be("nervura-baixo", "-" + Ld, "0", ze, xe), Be("nervura-frente", "-" + xe + "/2", Ae, xe, ze), Be("nervura-fundo", "-" + xe + "/2", "-" + Ae, xe, ze),
ma("haste-c", "Haste do registro", "y", je, "0", "0", pd(me + "*0.45"), re, "PVC marrom"),
{ id: "alavanca-c", nome: "Alavanca", forma: "gerada", gerador: "alavanca_registro", x: "0", y: "0", z: "0", material: "PVC", cor: "#ce4003",
p: { xa: se, xm: ue, xb: te, y: re, e: $d, wa: ve, wb: we, xv: je, rh: pd(me + "*0.62") }, env: { x: se, y: pd(re + " - " + $d), z: "-" + ve, dx: pd(te + " - " + se), dy: pd($d + "*2"), dz: pd(ve + "*2") } }];
Ce.forEach(function (De) { De.visivel = "Desenho_reg > 0"; });
return fe.concat(Ce);
};
[["hid-tg-flanges-curto", "Adaptador com flanges livres para caixa d’água", nd.flangesCurto, 0.44, 0.7, "curto"], ["hid-tg-flanges-longo", "Adaptador longo com flanges livres para caixa d’água", nd.flangesLongo, 0.57, 0.75, "longo"]].forEach(function (Gd) {
var Hd = Gd[0], Id = Gd[2];
ud(Hd, Gd[1], ["agua_fria"], vd(Id).map(function (Jd) {
var Kd = Id.itens[Jd];
return qd(Hd, Id, Jd, { Comprimento_total: h(Kd.A), D_flange: h(Kd.Dn), D_rosca: h(Bd[Kd.rosca]), Flange_1: h(Math.round(Kd.A * Gd[3])), Flange_2: h(Math.round(Kd.A * Gd[4])), DN_agua: Kd.dn },
"A=" + Kd.A + "; D=" + Kd.rosca + "\"; Dn=" + Kd.Dn, ["Comprimento, rosca e Ø da flange conferidos no desenho cotado (Tigre, Catálogo de água fria 2024 em inglês, p.91); leitura nossa das letras",
"Flanges soltas: a posição no tubo é a da foto (Flange_1 e Flange_2, editáveis); rosca (D_rosca), bolsa e porcas: proporção de desenho"], "Adaptador com flanges livres " + Gd[5] + " " + Kd.dn + " x " + Kd.rosca + "\"");
}), "Adaptador de caixa d'água de tubo roscado com duas flanges soltas, para parede grossa; bolsa soldável numa ponta. Origem = centro; a bolsa fica no +X.",
rd([D("Comprimento_total", h(Gd[5] === "curto" ? 250 : 290), null, null, "A: comprimento"), D("D_flange", 0.175, null, null, "Dn: diâmetro da flange"), D("D_rosca", 0.075, null, null, "Diâmetro de desenho da rosca"),
D("Flange_1", 0.11, null, null, "Posição da 1ª flange a partir da ponta roscada"), D("Flange_2", 0.175, null, null, "Posição da 2ª flange a partir da ponta roscada"), td("DN_agua", "Bitola da bolsa")]),
[sd("caixa", "Lado da caixa (ponta roscada)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), sd("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2", "dir", "saida")], "PVC marrom");
va[Hd] = function () {
var Jd = "(-Comprimento_total/2)", Kd = "(Comprimento_total/2)", Ld = "(DN_agua/1000)", Md = pd(Ld + "/2"), Nd = pd(Ld + "*0.6"), Od = "(D_rosca/2)", Pd = pd(Od + "*0.82"), Qd = "(D_flange/2)", Rd = "(D_flange*0.05)", Sd = "(D_flange*0.09)";
var Td = pd(Kd + " - Comprimento_total*0.12"), Ud = pd(Jd + " + Flange_1"), Vd = pd(Jd + " + Flange_2");
var Wd = [[Pd, Jd]].concat(yd(Jd, Td, Od, 30)).concat([[Nd, Td], [Nd, Kd], [Md, Kd], [Md, pd(Td + " + 0.004")], [Pd, pd(Td + " + 0.002")]]);
return [na("tubo", "Tubo roscado e bolsa", "0", "0", "0", Wd, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
Ad("porca-1", pd(Ud + " - " + Sd), Sd, pd(Od + "*1.28")), zd("flange-1", "Flange 1", Ud, Rd, Qd, "PVC marrom"),
zd("flange-2", "Flange 2", Vd, Rd, Qd, "PVC marrom"), Ad("porca-2", pd(Vd + " + " + Rd), Sd, pd(Od + "*1.28"))];
};
});
})();
var dc = b("HidCatalogoAM", "hidcatalogoam.js");
if (dc && dc.DADOS) (function () {
var nd = dc.DADOS;
var od = "Forma 3D desenhada pela RA a partir das cotas e do desenho da ficha; o que a ficha não cota é proporção de desenho (ver Conferir).";
function pd(xd) { return "(" + xd + ")"; }
function qd(xd, yd, zd, Ad, Bd, Cd) {
zd.Fabricante = "Amanco Wavin"; zd.Codigo = yd; zd.Origem_cotas = "catalogo"; zd.Fonte_cotas = nd.fonte + ", p." + xd.pag; zd.Link_ficha = nd.link; zd.Pagina_ficha = xd.pag;
zd.Edicao_ficha = "Revisão agosto/2024, lida em " + nd.lidoEm; zd.Cotas_ficha = Ad + " (mm)"; zd.Descricao_ficha = Cd;
return jb("t-am-" + yd, Cd + " (" + yd + ")", zd, nd.fonte + ", p." + xd.pag, Bd);
}
function rd(xd, yd, zd, Ad, Bd, Cd, Dd, Ed, Fd) {
U.push({ id: xd, nome: yd, categoria: "equipamento", sistemas: Fd || ["esgoto"], tipos: [], generico: false,
tiposFicha: Object.keys(zd.itens).map(function (Gd) { return Ad(Gd, zd.itens[Gd]); }), descricao: Bd, avisos: [od],
geo: [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(Cd), solidos: [], material: Ed, conectores: Dd || [] });
}
function sd(xd, yd, zd, Ad, Bd, Cd, Dd, Ed, Fd) { return { id: xd, nome: yd, forma: "caixa", x: zd, y: Ad, z: Bd, dx: Cd, dy: Dd, dz: Ed, material: Fd }; }
var td = nd.tampa;
rd("hid-am-tampa-dn300", "Tampa e porta-tampa da caixa DN 300", td, function (xd, yd) {
return qd(td, xd, { Largura_aba: h(yd.A), Largura_corpo: h(yd.B), Altura_total: h(yd.C), Altura_sobre_aba: h(yd.D) }, "A=" + yd.A + "; B=" + yd.B + "; C=" + yd.C + "; D=" + yd.D,
["Sentido das letras (leitura nossa do desenho): A = largura na aba, B = largura do corpo, C = altura total, D = altura acima da aba", "Relevos, rasgos, escoras e diâmetro da tampa redonda: proporção da foto"], "Tampa e porta-tampa DN 300");
}, "Tampa redonda com porta-tampa quadrado para as caixas de gordura e de inspeção DN 300. Origem = centro da base.",
[D("Largura_aba", 0.361, null, null, "A: largura na aba"), D("Largura_corpo", 0.321, null, null, "B: largura do corpo"), D("Altura_total", 0.064, null, null, "C: altura total"), D("Altura_sobre_aba", 0.047, null, null, "D: altura acima da aba")], [], "PVC bege claro Amanco");
va["hid-am-tampa-dn300"] = function () {
var xd = "Largura_aba", yd = "Largura_corpo", zd = "Altura_total", Ad = "(Altura_total - Altura_sobre_aba)", Bd = "0.004", Cd = "PVC bege claro Amanco", Dd = pd(yd + "*0.43");
var Ed = [sd("saia", "Saia de encaixe", "0", "0", "0", pd(yd + "*0.94"), Ad, pd(yd + "*0.94"), Cd), sd("aba", "Aba", "0", Ad, "0", xd, Bd, xd, Cd),
sd("corpo", "Porta-tampa", "0", pd(Ad + " + " + Bd), "0", yd, pd("Altura_sobre_aba - " + Bd + " - 0.002"), yd, Cd),
ma("tampa", "Tampa redonda", "y", "0", pd(zd + " - 0.002"), "0", Dd, "0.0012", Cd),
ma("miolo", "Miolo da tampa", "y", "0", pd(zd + " - 0.0008"), "0", pd(Dd + "*0.2"), "0.0008", Cd)];
[[0.42, 8], [0.66, 14], [0.88, 18]].forEach(function (Fd, Gd) {
for (var Hd = 0; Hd < Fd[1]; Hd++) {
var Id = 360 * (Hd + 0.5) / Fd[1], Jd = Id * Math.PI / 180;
if (Gd === 2 && Math.abs(((Id % 90) - 45)) < 14) continue;
var Kd = pd(Dd + "*" + pd((Fd[0] * Math.cos(Jd)).toFixed(4))), Ld = pd(Dd + "*" + pd((-Fd[0] * Math.sin(Jd)).toFixed(4)));
var Md = sd("gomo-" + Gd + "-" + Hd, "Relevo da tampa", Kd, pd(zd + " - 0.0008"), Ld, pd(Dd + "*0.16"), "0.0008", pd(Dd + "*" + (2 * Math.PI * Fd[0] / Fd[1] * 0.68).toFixed(4)), Cd); Md.rot = String(Id.toFixed(1)); Ed.push(Md);
}
});
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Fd, Gd) {
var Hd = pd((Fd[0] < 0 ? "-" : "") + yd + "*0.21"), Id = pd((Fd[1] < 0 ? "-" : "") + yd + "*0.21");
Ed.push(sd("rasgo-" + (Gd + 1), "Rasgo da tampa", Hd, pd(zd + " - 0.0008"), Id, pd(yd + "*0.075"), "0.0008", pd(yd + "*0.05"), "Preto"));
});
[-1, 1].forEach(function (Fd, Gd) {
[-0.36, -0.12, 0.12, 0.36].forEach(function (Hd, Id) {
var Jd = pd((Fd < 0 ? "-" : "") + pd(pd(yd + " + " + pd(xd + " - " + yd) + "*0.45") + "/2")), Kd = pd(yd + "*" + pd(String(Hd)));
Ed.push(sd("escora-x" + Gd + Id, "Escora", Jd, pd(Ad + " + " + Bd), Kd, pd(pd(xd + " - " + yd) + "*0.45"), pd("Altura_sobre_aba*0.6"), "0.003", Cd));
Ed.push(sd("escora-z" + Gd + Id, "Escora", Kd, pd(Ad + " + " + Bd), Jd, "0.003", pd("Altura_sobre_aba*0.6"), pd(pd(xd + " - " + yd) + "*0.45"), Cd));
});
});
return Ed;
};
var ud = nd.prolongador;
rd("hid-am-prolongador-dn300", "Prolongador da caixa DN 300", ud, function (xd, yd) {
return qd(ud, xd, { Comprimento_total: h(yd.A), DE_bolsa: h(yd.B), Comprimento_tubo: h(yd.C), DE_tubo: h(yd.D) }, "A=" + yd.A + "; B=" + yd.B + "; C=" + yd.C + "; D=" + yd.D,
["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = Ø da bolsa, C = comprimento abaixo da bolsa, D = Ø do tubo", "Parede 3,5 mm (a do tubo leve DN 300 da mesma ficha) e bolsa para cima: nossa leitura"], "Prolongador DN 300 x " + yd.A);
}, "Prolongador das caixas DN 300: a ponta entra na caixa e a bolsa recebe o porta-tampa. Origem = centro da base.",
[D("Comprimento_total", 0.2, null, null, "A: comprimento total"), D("DE_bolsa", 0.307, null, null, "B: Ø da bolsa"), D("Comprimento_tubo", 0.17, null, null, "C: abaixo da bolsa"), D("DE_tubo", 0.3, null, null, "D: Ø do tubo")], [], "PVC bege claro Amanco");
va["hid-am-prolongador-dn300"] = function () {
var xd = "(DE_tubo/2)", yd = "(DE_bolsa/2)", zd = "0.0035", Ad = "Comprimento_tubo", Bd = "Comprimento_total", Cd = pd(xd + " - " + zd), Dd = pd(Ad + " + 0.006");
var Ed = [[Cd, "0"], [xd, "0"], [xd, Ad], [yd, Dd], [yd, Bd], [pd(yd + " - " + zd), Bd], [pd(yd + " - " + zd), Dd], [Cd, Ad]];
return [na("tubo", "Prolongador com bolsa", "0", "0", "0", Ed, { eixo: "y", mat: "PVC bege claro Amanco", fechar: "perfil" })];
};
var vd = nd.cesto;
rd("hid-am-cesto-dn300", "Cesto de limpeza da caixa de gordura DN 300", vd, function (xd, yd) {
return qd(vd, xd, { Largura: h(yd.A), Altura_total: h(yd.B), Altura_cesto: h(yd.C) }, "A=" + yd.A + "; B=" + yd.B + "; C=" + yd.C,
["Sentido das letras (leitura nossa do desenho): A = largura, B = altura com a alça, C = altura sem a alça", "Conicidade, rasgos, presilhas e alça: proporção do desenho"], "Cesto de limpeza DN 300");
}, "Cesto removível da caixa de gordura DN 300: retém o sólido e sai pela alça. Origem = centro da base.",
[D("Largura", 0.324, null, null, "A: largura"), D("Altura_total", 0.493, null, null, "B: altura com a alça"), D("Altura_cesto", 0.363, null, null, "C: altura sem a alça")], [], "PVC bege claro Amanco");
va["hid-am-cesto-dn300"] = function () {
var xd = "Largura", yd = "Altura_cesto", zd = "PVC bege claro Amanco", Ad = pd(xd + "*0.36"), Bd = pd(xd + "*0.46"), Cd = pd(xd + "/2"), Dd = "0.003";
var Ed = [["0.001", "0.012"], [pd(Ad + " - 0.012"), "0.012"], [pd(Ad + " - 0.012"), "0"], [Ad, "0"], [Bd, pd(yd + "*0.87")], [Cd, pd(yd + "*0.89")], [Cd, yd], [pd(Cd + " - " + Dd), yd],
[pd(Cd + " - " + Dd), pd(yd + "*0.9")], [pd(Bd + " - " + Dd), pd(yd + "*0.87")], [pd(Ad + " - " + Dd), "0.015"], ["0.001", "0.015"]];
var Fd = [na("balde", "Corpo do cesto", "0", "0", "0", Ed, { eixo: "y", mat: zd, fechar: "perfil" })];
[-1, 1].forEach(function (Md, Nd) {
[0.14, 0.24, 0.34, 0.44].forEach(function (Od, Pd) {
var Qd = pd(yd + "*" + Od), Rd = pd(Ad + " + (" + Bd + " - " + Ad + ")*" + pd(Od + "/0.87")), Sd = pd((Md < 0 ? "-" : "") + pd(Rd + " - 0.0015"));
Fd.push(sd("rasgo-" + Nd + Pd, "Rasgo de drenagem", Sd, Qd, "0", "0.006", "0.012", pd(xd + "*0.22"), "Preto"));
});
});
[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (Md, Nd) {
var Od = pd(Cd + " - 0.004"), Pd = Md[0] ? pd((Md[0] < 0 ? "-" : "") + Od) : "0", Qd = Md[1] ? pd((Md[1] < 0 ? "-" : "") + Od) : "0";
Fd.push(sd("presilha-" + (Nd + 1), "Presilha", Pd, pd(yd + "*0.93"), Qd, Md[0] ? "0.008" : pd(xd + "*0.14"), pd(yd + "*0.07"), Md[1] ? "0.008" : pd(xd + "*0.14"), zd));
});
var Gd = pd("Altura_total - " + yd), Hd = pd(xd + "*0.34"), Id = "0.009", Jd = [0, 20, 40, 60, 80, 90, 100, 120, 140, 160, 180], Kd = [], Ld = [];
Jd.forEach(function (Md) {
var Nd = Math.cos(Md * Math.PI / 180).toFixed(4), Od = Math.sin(Md * Math.PI / 180).toFixed(4);
Kd.push([pd(Hd + "*" + pd(Nd)), pd(yd + " + " + Gd + "*" + Od)]); Ld.unshift([pd(pd(Hd + " - " + Id) + "*" + pd(Nd)), pd(yd + " + " + pd(Gd + " - " + Id) + "*" + Od)]);
});
Fd.push({ id: "alca", nome: "Alça", forma: "extrusao", plano: "frente", x: "0", y: "0", z: "-0.006", altura: "0.012", material: zd, contorno: Kd.concat(Ld) });
return Fd;
};
var wd = nd.sifonagem;
rd("hid-am-sifonagem-dn300", "Sifonagem da caixa de gordura DN 300", wd, function (xd, yd) {
return qd(wd, xd, { Largura_total: h(yd.A), Altura_total: h(yd.B), Altura_direita: h(yd.C), DE_tubo: h(yd.D), Altura_esquerda: h(yd.E), Avanco_saida: h(yd.F), DE_saida: h(yd.G), DN_esgoto: yd.dn },
"A=" + yd.A + "; B=" + yd.B + "; C=" + yd.C + "; D=" + yd.D + "; E=" + yd.E + "; F=" + yd.F + "; G=" + yd.G,
["Sentido das letras (leitura nossa do desenho): A = largura total, B = altura, C e E = lados direito e esquerdo, D = Ø do tubo, F = avanço da saída, G = Ø da saída", "Raio da curva, argola e ponta chanfrada: proporção do desenho"], "Sifonagem DN 100 x 200 (reposição)");
}, "Sifão interno de reposição da caixa de gordura DN 300: liga a água de baixo do tubo à saída DN 100. Origem = eixo do tubo, na ponta de baixo.",
[D("Largura_total", 0.1213, null, null, "A: largura"), D("Altura_total", 0.3463, null, null, "B: altura"), D("Altura_direita", 0.2492, null, null, "C"), D("DE_tubo", 0.094, null, null, "D: Ø do tubo"), D("Altura_esquerda", 0.1997, null, null, "E"),
D("Avanco_saida", 0.0242, null, null, "F: avanço da saída"), D("DE_saida", 0.0936, null, null, "G: Ø da saída"), F("DN_esgoto", null, "DN da saída")],
[{ id: "saida", nome: "Saída (parede da caixa)", sistema: "esgoto", dn: "DN_esgoto", x: "DE_tubo/2 - Largura_total", y: "Altura_total - DE_saida/2", z: "0", papel: "saida", dir: m("esq"), bidirecional: false, origemPos: "extremidade", conferir: "posição = face da saída" }], "PVC cinza claro Amanco");
va["hid-am-sifonagem-dn300"] = function () {
var xd = "(DE_tubo/2)", yd = "(DE_saida/2)", zd = "Altura_total", Ad = "PVC cinza claro Amanco", Bd = "0.0025", Cd = pd("Altura_total - Altura_esquerda - DE_saida"), Dd = pd(zd + " - " + yd), Ed = pd("DE_tubo/2 - Largura_total");
var Fd = [[pd(xd + " - " + Bd), pd(Cd + " - 0.001")], [xd, pd(Cd + " - 0.001")], [xd, Dd], [pd(xd + " - " + Bd), Dd]];
var Gd = [na("tubo", "Tubo", "0", "0", "0", Fd, { eixo: "y", mat: Ad, fechar: "perfil" })];
[-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].forEach(function (Ld, Md) {
var Nd = Ld / 7.5;
var Od = Math.sqrt(1 - Nd * Nd), Pd = pd(xd + "*" + Od.toFixed(4)), Qd = pd(Cd + "*" + ((1 + Od) / 2).toFixed(4)), Rd = pd(Cd + "*" + ((1 - Od) / 2).toFixed(4));
Gd.push({ id: "ponta-" + (Md + 1), nome: "Ponta chanfrada", forma: "extrusao", plano: "frente", x: "0", y: "0", z: pd(xd + "*" + pd((Nd - 1 / 15).toFixed(4))), altura: pd(xd + "*" + (2 / 15).toFixed(4)), material: Ad, contorno: [["-" + Pd, Qd], [Pd, Rd], [Pd, Cd], ["-" + Pd, Cd]] });
});
[0.3, 0.42, 0.54].forEach(function (Ld, Md) { Gd.push(na("friso-" + (Md + 1), "Friso", "0", pd(Cd + " + Altura_esquerda*" + Ld), "0", [[pd(xd + " - 0.0004"), "0"], [pd(xd + " + 0.0005"), "0.0015"], [pd(xd + " - 0.0004"), "0.003"]], { eixo: "y", mat: Ad, fechar: "perfil" })); });
var Hd = [["0.001", "0"]], Id; for (Id = 0; Id <= 6; Id++) Hd.push([pd(yd + "*" + Math.max(0.02, Math.cos(Id * Math.PI / 12)).toFixed(4)), pd(yd + "*" + Math.sin(Id * Math.PI / 12).toFixed(4))]);
Gd.push(na("curva", "Curva", "0", Dd, "0", Hd, { eixo: "y", mat: Ad, fechar: "perfil" }));
var Jd = pd("-" + Ed), Kd = [[pd(yd + " - " + Bd), "0"], [yd, "0"], [yd, "0.012"], [pd(yd + " - 0.0012"), "0.014"], [pd(yd + " - 0.0012"), Jd], [pd(yd + " - " + Bd), Jd]];
Gd.push(na("saida", "Saída", Ed, Dd, "0", Kd, { eixo: "x", mat: Ad, fechar: "perfil" }));
Gd.push(na("argola", "Argola", pd(xd + "*0.6"), pd(zd + " - 0.016"), "-0.004", [["0.008", "0"], ["0.016", "0"], ["0.016", "0.008"], ["0.008", "0.008"]], { eixo: "z", mat: Ad, fechar: "perfil" }));
return Gd;
};
})();
if (cc && cc.DADOS && cc.DADOS.grelhas) (function () {
var nd = cc.DADOS;
var od = "Forma 3D desenhada pela RA com as cotas do catálogo; fendas, relevos, paredes e o que o catálogo não cota saem em proporção da foto e do desenho (ver Conferir).";
var pd = "Fendas, ondulado e logotipo: contorno lido da foto do produto, em proporção (o catálogo não cota)";
var qd = "PVC branco Tigre", rd = { branca: qd, cromada: "Metal cromado", prata: "Alumínio" }, sd = { branca: "Polietileno branco Tigre", cromada: "ABS cromado", inox: "Inox", titanio: "Plástico PBT cinza titânio Tigre" };
var td = /^hid-tg-(girafacil|ralo-)/, ud = "Ralo seco: não tem fecho hídrico. No cálculo do esgoto ele não vale como desconector; o que ele recebe precisa passar por uma caixa sifonada ou por um ralo sifonado.";
var vd = { branca: "branca", cromada: "cromada", inox: "inox", titanio: "titânio", prata: "prata" };
function wd(Jd, Kd, Ld, Md, Nd, Od, Pd, Qd) {
Nd.Fabricante = "Tigre"; Nd.Codigo = Ld; Nd.Origem_cotas = "catalogo"; Nd.Fonte_cotas = Kd.fonte.fonte + ", p." + Md.pag; Nd.Link_ficha = Kd.fonte.link; Nd.Pagina_ficha = Md.pag;
Nd.Edicao_ficha = Kd.fonte.edicao; Nd.Cotas_ficha = Od + " (mm)"; Nd.Descricao_ficha = Qd;
return jb("t-tg-" + Ld, Qd + " (" + Ld + ")", Nd, Kd.fonte.fonte + ", p." + Md.pag, Pd);
}
function xd(Jd, Kd, Ld) { return Fa(Jd, "numero", Kd, "Forma 3D", Ld); }
var yd = ["27505333", "27671004", "27621007", "27038107", "27289207"];
function zd(Jd) { var Kd = Object.keys(Jd), Ld = Kd.filter(function (Md) { return yd.indexOf(Md) >= 0; }); return Ld.concat(Kd.filter(function (Md) { return yd.indexOf(Md) < 0; })); }
var Ad = D("Largura", 0.107, null, null, "Largura no piso acabado (o recorte do piso segue esta medida)");
function Bd(Jd, Kd, Ld, Md, Nd, Od, Pd, Qd, Rd, Sd, Td) {
U.push({ id: Jd, nome: Kd, categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: false,
tiposFicha: zd(Ld.itens).map(function (Ud) { return Md(Ud, Ld.itens[Ud]); }), descricao: Nd, avisos: /^hid-tg-ralo-/.test(Jd) ? [od, ud] : [od], cortaPiso: td.test(Jd),
geo: [Fa("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), Fa("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(td.test(Jd) ? [Ad] : [], Od), solidos: [], material: Qd, conectores: Pd || [] });
va[Jd] = function () {
return [{ id: "forma", nome: Kd, forma: "gerada", gerador: Rd, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(Sd)), material: "Material",
env: { x: Td[0], y: Td[1], z: Td[2], dx: Td[3], dy: Td[4], dz: Td[5] } }];
};
}
function Cd(Jd, Kd, Ld, Md, Nd, Od, Pd) { return { id: Jd, nome: Kd, sistema: "esgoto", dn: Ld, x: Md, y: Nd, z: Od, papel: Jd === "saida" ? "saida" : "entrada", dir: Pd, bidirecional: false, origemPos: "extremidade", conferir: "posição = extremidade da bolsa (altura e ângulo: ver o Conferir do tipo)" }; }
var Dd = function (Jd) { return { nome: Jd, tipoDado: "numero", def: 0, faixa: null, le: null, desc: "DN (mm). 0 = o dimensionamento define", grupo: k, ehDN: true }; };
Bd("hid-tg-grelha", "Grelha para caixa sifonada e ralo", nd.grelhas, function (Jd, Kd) {
var Ld = [pd, "Letras: DE/L = lado ou Ø, C = altura total (a barriga de baixo), e = espessura da borda"];
if (Kd.eSemCota) Ld.push("O catálogo não imprime o e desta medida: usado o da mesma grelha em outra cor");
if (Kd.d === 4) Ld.push("No desenho cotado a altura aparece como h; o número é o C da tabela");
if (Kd.d === 4) Ld.push("A ficha de 2019 imprime para a redonda os números da quadrada; valem os do catálogo de 2016");
var Md = ["", "ecológica", "", "inox", "abre e fecha"][Kd.d], Nd = "Grelha " + (Md && Kd.d !== 3 ? Md + " " : "") + (Kd.r ? "redonda " : "quadrada ") + vd[Kd.cor] + " " + Kd.bit;
return wd("hid-tg-grelha", nd.grelhas, Jd, Kd, { Lado: h(Kd.l), Altura: h(Kd.C), Espessura: h(Kd.e), Redonda: Kd.r, Desenho: Kd.d, Material: sd[Kd.cor] },
(Kd.r ? "DE=" : "L=") + Kd.l + "; C=" + Kd.C + "; e=" + Kd.e, Ld, Nd);
}, "Grelha de piso para caixa sifonada, ralo e porta-grelha. Origem = face de cima (piso acabado), centro.",
[D("Lado", 0.0969, null, null, "DE/L: lado ou diâmetro"), D("Altura", 0.009, null, null, "C: altura total"), D("Espessura", 0.004, null, null, "e: espessura da borda"),
xd("Redonda", 1, "1 = redonda, 0 = quadrada"), xd("Desenho", 1, "1 ecológica, 2 cromada, 3 inox em onda, 4 abre e fecha")], [], sd.branca,
"grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura + 0.0015", "Lado"]);
Bd("hid-tg-tampa-cega", "Tampa cega para caixa", nd.tampas, function (Jd, Kd) {
var Ld = ["Letras: D/A = Ø ou lado, d/B = encaixe de baixo, C = altura total, e = espessura"];
if (!Kd.C) Ld.push("O catálogo não cota a altura C desta medida: Altura desenhada com 8,5 mm (a da 150)");
Ld.push("O material da tampa não vem na ficha: mostrado como PVC branco");
return wd("hid-tg-tampa-cega", nd.tampas, Jd, Kd, { Lado: h(Kd.l), Encaixe: h(Kd.d), Altura: h(Kd.C || 8.5), Espessura: h(Kd.e), Redonda: Kd.r, Desenho: 0 },
(Kd.r ? "D=" + Kd.l + "; d=" + Kd.d : "A=" + Kd.l + "; B=" + Kd.d) + (Kd.C ? "; C=" + Kd.C : "") + "; e=" + Kd.e, Ld, "Tampa cega " + (Kd.r ? "redonda" : "quadrada") + " branca " + Kd.bit);
}, "Tampa cega branca para caixa sifonada. Origem = face de cima, centro.",
[D("Lado", 0.2505, null, null, "D/A: diâmetro ou lado"), D("Encaixe", 0.237, null, null, "d/B: encaixe de baixo"), D("Altura", 0.013, null, null, "C: altura total"), D("Espessura", 0.003, null, null, "e: espessura"),
xd("Redonda", 1, "1 = redonda, 0 = quadrada"), xd("Desenho", 0, "0 = tampa cega")], [], qd,
"grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho", enc: "Encaixe" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura", "Lado"]);
Bd("hid-tg-porta-grelha", "Porta-grelha", nd.portaGrelhas, function (Jd, Kd) {
var Ld = [Kd.t === 1 ? "Letras: DE = aba, d = boca, C = altura, e = aba" : "Letras: A = lado, B = " + (Kd.t === 2 ? "boca redonda" : "encaixe da grelha") + ", C = altura", "Paredes, rebaixo e saia: proporção do desenho e da foto"];
if (Kd.outroCodigo) Ld.push("O catálogo de 2016 numera esta peça como " + Kd.outroCodigo);
if (Kd.t === 3) Ld.push("Aba: a espessura não é cotada, desenhada com 4 mm");
var Md = "Porta-grelha " + (Kd.t === 1 ? "redondo " : Kd.t === 2 ? "quadrado para grelha redonda " : "quadrado para grelha quadrada ") + vd[Kd.cor].replace("branca", "branco") + " " + Kd.bit;
return wd("hid-tg-porta-grelha", nd.portaGrelhas, Jd, Kd, { Lado_aba: h(Kd.A), Boca: h(Kd.B), Altura: h(Kd.C), Aba: h(Kd.e || 4), Modelo: Kd.t, Material: rd[Kd.cor] },
(Kd.t === 1 ? "DE=" + Kd.A + "; d=" + Kd.B : "A=" + Kd.A + "; B=" + Kd.B) + "; C=" + Kd.C + (Kd.e ? "; e=" + Kd.e : ""), Ld, Md);
}, "Porta-grelha: encaixa na caixa sifonada ou no ralo e recebe a grelha. Origem = face de cima, centro.",
[D("Lado_aba", 0.107, null, null, "DE/A: aba"), D("Boca", 0.0975, null, null, "d/B: boca"), D("Altura", 0.0215, null, null, "C: altura"), D("Aba", 0.0065, null, null, "e: espessura da aba"),
xd("Modelo", 1, "1 redondo, 2 quadrado com boca redonda, 3 quadrado com encaixe quadrado")], [], qd,
"porta_grelha_tg", { tipo: "Modelo", aba: "Lado_aba", boca: "Boca", ct: "Altura", esp: "Aba" }, ["-Lado_aba/2", "-Altura", "-Lado_aba/2", "Lado_aba", "Altura", "Lado_aba"]);
var Ed = [D("Boca", 0.0975, null, null, "D: diâmetro da boca"), D("Borda", 0.103, null, null, "DE: diâmetro externo da borda"), D("Altura", 0.037, null, null, "A: altura"),
D("Prof_bolsa", 0.018, null, null, "F: profundidade da bolsa de saída"), D("D_saida", 0.04, null, null, "d: saída"), xd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Dd("DN_saida")];
var Fd = [Cd("saida", "Saída (embaixo)", "DN_saida", "0", "-Altura", "0", m("piso"))];
Bd("hid-tg-ralo-conico", "Ralo cônico 100 x 40 com grelha", nd.raloConico, function (Jd, Kd) {
return wd("hid-tg-ralo-conico", nd.raloConico, Jd, Kd, { Largura: h(Kd.DE), Boca: h(Kd.D), Borda: h(Kd.DE), Altura: h(Kd.A), Prof_bolsa: h(Kd.F), D_saida: h(Kd.d), Grelha_ralo: 1, DN_saida: Kd.d },
"DE=" + Kd.DE + "; D=" + Kd.D + "; A=" + Kd.A + "; F=" + Kd.F + "; d=" + Kd.d, ["Ø da base do cone, degraus, nervuras e fendas da grelha: proporção do desenho e da foto", "A foto mostra um pedaço de tubo encaixado na saída; o desenho cotado não tem: seguimos o desenho", "A ficha de 2019 chama a peça de corpo de ralo sifonado; o catálogo de 2016 (p. 61) diz que ralo seco não tem sifão: conferir na peça"], "Ralo cônico 100 x 40 com grelha branca");
}, "Ralo cônico de piso com saída DN 40 embaixo. Origem = face de cima (piso acabado), centro.", Ed, Fd, qd,
"ralo_tg", { forma: "1", boca: "Boca", ext: "Borda", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda", "Altura + 0.001", "Borda"]);
Bd("hid-tg-ralo-cilindrico", "Corpo de ralo cilíndrico 100 x 40", nd.raloCilindrico, function (Jd, Kd) {
return wd("hid-tg-ralo-cilindrico", nd.raloCilindrico, Jd, Kd, { Largura: h(Kd.colar), Boca: h(Kd.D), Borda: h(Kd.DE), Colar: h(Kd.colar), Altura: h(Kd.A), Prof_bolsa: h(Kd.F), D_saida: h(Kd.d), Grelha_ralo: 0, DN_saida: Kd.d },
"A=" + Kd.A + "; D=" + Kd.D + "; d=" + Kd.d + "; DE=" + Kd.DE + "; F=" + Kd.F, ["Colar (Ø externo da boca, 107) não está no desenho cotado: vem da família do fabricante", "Parede e altura do colar: proporção do desenho", "O sino por dentro aparece na foto e não é cotado: desenhado em proporção. O catálogo trata a peça como ralo seco: conferir na peça se ele forma fecho hídrico"], "Corpo de ralo cilíndrico 100 x 40");
}, "Corpo de ralo cilíndrico com saída DN 40 embaixo (sem grelha). Origem = face de cima, centro.", JSON.parse(JSON.stringify(Ed)).concat([D("Colar", 0.107, null, null, "Ø externo do colar da boca")]), Fd, qd,
"ralo_tg", { forma: "2", boca: "Boca", ext: "Borda", colar: "Colar", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Colar/2", "-Altura", "-Colar/2", "Colar", "Altura", "Colar"]);
var Gd = "-Altura + D_saida/2 + 0.004";
Bd("hid-tg-ralo-quadrado", "Ralo quadrado 100 x 53 x 40", nd.raloQuadrado, function (Jd, Kd) {
return wd("hid-tg-ralo-quadrado", nd.raloQuadrado, Jd, Kd, { Largura: h(Kd.L1), Borda: h(Kd.L1), Boca: h(Kd.L2), Lado_corpo: h(Kd.L), Altura: h(Kd.A), Saliencia: h(Kd.F), D_saida: h(Kd.d), Grelha_ralo: Kd.grelha, DN_saida: 40 },
"L1=" + Kd.L1 + "; L2=" + Kd.L2 + "; L=" + Kd.L + "; A=" + Kd.A + "; F=" + Kd.F + "; d=" + Kd.d, ["Na tabela do catálogo as letras vêm trocadas entre si: os números valem pela posição no desenho", "L1 (borda por fora, 103,8) vem da ficha de caixas e ralos 2019, corpo do ralo quadrado", "Altura do eixo da saída lateral não cotada: proporção do desenho", "No desenho a cota F parece medida a partir da borda L2; a ponta da saída segue contada a partir do corpo (L), como antes"],
"Ralo quadrado 100 x 53 x 40 " + (Kd.grelha === 1 ? "com grelha branca" : Kd.grelha === 3 ? "com grelha inox" : "(só o corpo)"));
}, "Ralo de piso quadrado com saída lateral (+X). Origem = face de cima (piso acabado), centro.",
[D("Boca", 0.0995, null, null, "L2: boca"), D("Lado_corpo", 0.0948, null, null, "L: lado do corpo"), D("Altura", 0.053, null, null, "A: altura"), D("Saliencia", 0.025, null, null, "F: ponta de saída além do corpo"),
D("D_saida", 0.037, null, null, "d: saída"), xd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Dd("DN_saida"), D("Borda", 0.1038, null, null, "L1: borda por fora")],
[Cd("saida", "Saída lateral", "DN_saida", "Lado_corpo/2 + Saliencia", Gd, "0", m("dir"))], qd,
"ralo_tg", { forma: "3", boca: "Boca", borda: "Borda", ext: "Lado_corpo", alt: "Altura", saliencia: "Saliencia", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda/2 + Lado_corpo/2 + Saliencia", "Altura + 0.001", "Borda"]);
Bd("hid-tg-ralo-articulado", "Ralo com saída articulada 100 x 40", nd.raloArticulado, function (Jd, Kd) {
return wd("hid-tg-ralo-articulado", nd.raloArticulado, Jd, Kd, { Largura: 0.107, Boca: h(Kd.D), Colar: h(Kd.colar), Topo: h(Kd.B), Altura: h(Kd.H), Altura_corpo: h(Kd.h), Prof_bolsa: h(Kd.b), D_saida: h(Kd.d), Grelha_ralo: 1, DN_saida: Kd.d },
"B=" + Kd.B + "; D=" + Kd.D + "; d=" + Kd.d + "; H=" + Kd.H + "; b=" + Kd.b + "; h=" + Kd.h, ["B é a profundidade do encaixe por dentro; o Colar (altura por fora, 24 mm) não está no desenho cotado: vem da família do fabricante", "A saída gira (articulada): desenhada na vertical, como no desenho do catálogo; posição lateral da saída por proporção",
"No catálogo de 2016 este código é o conjunto sem grelha; a lista atual descreve com grelha redonda branca (seguida)", "D = 101,6 é o encaixe por dentro; por fora a borda mede 107, a mesma do ralo cilíndrico (proporção da foto)", "Cesto de limpeza interno não desenhado"], "Ralo com saída articulada 100 x 40 redondo branco");
}, "Ralo com saída articulada DN 40. Origem = face de cima (piso acabado), centro.",
[D("Boca", 0.1016, null, null, "D: diâmetro"), D("Topo", 0.0157, null, null, "B: profundidade do encaixe"), D("Colar", 0.0242, null, null, "Altura do colar da boca"), D("Altura", 0.0845, null, null, "H: altura total"), D("Altura_corpo", 0.073, null, null, "h: altura do corpo"),
D("Prof_bolsa", 0.018, null, null, "b: profundidade da bolsa"), D("D_saida", 0.04, null, null, "d: saída"), xd("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), Dd("DN_saida")],
[Cd("saida", "Saída articulada", "DN_saida", "-Boca*0.38", "-Altura", "0", m("piso"))], qd,
"ralo_tg", { forma: "4", boca: "Boca", colar: "Colar", topo: "Topo", alt: "Altura", corpo: "Altura_corpo", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Boca/2 - 0.0105", "-Altura", "-Boca/2 - 0.0027", "Boca + 0.0132", "Altura + 0.001", "Boca + 0.0054"]);
var Hd = { 100: { sq: [100, 95, 22, 4], rd: [107, 97.5, 21.5, 6.5], gsq: [94.2, 8.5, 3.5], grd: [96.9, 9, 4] }, 150: { sq: [155.5, 150.8, 22, 4], rd: [156.5, 151.6, 22, 7], gsq: [149.8, 9.6, 3.8], grd: [151, 9, 3.5] } };
var Id = [Cd("saida", "Saída", "DN_saida", "-(Diametro/2 + 0.036)", "-Altura + Altura_saida", "0", m("esq"))];
[-90, -45, 0, 45, 90].forEach(function (Jd, Kd) {
var Ld = Jd * Math.PI / 180, Md = Math.cos(Ld).toFixed(4), Nd = Math.sin(Ld).toFixed(4);
Id.push(Cd("e" + (Kd + 1), "Entrada " + (Kd + 1) + " (" + Jd + "°)", "DN_entrada", "(Diametro/2 + 0.022)*(" + Md + ")", "-Altura + Altura_entrada", "(Diametro/2 + 0.022)*(" + Nd + ")", { x: Math.abs(Math.cos(Ld)) < 1e-9 ? 0 : Math.cos(Ld), y: 0, z: Math.sin(Ld) }));
});
Bd("hid-tg-girafacil", "Caixa sifonada Girafácil", nd.girafacil, function (Jd, Kd) {
var Ld = Hd[Kd.bit], Md = Kd.r ? Ld.rd : Ld.sq, Nd = Kd.r ? Ld.grd : Ld.gsq, Od = Kd.g === 3;
var Pd = ["5 entradas DN 40 (catálogo); os ângulos (−90°, −45°, 0°, 45°, 90°) não são cotados: proporção do desenho", "Altura_saida e Altura_entrada não são cotadas: medidas em escala no desenho (saída a 0,22 da altura, sem passar do fundo; entradas 35 mm abaixo do topo)",
"F = 50,5 lido como o fecho hídrico (o catálogo e a ficha de 2019 dizem 50 mm)", "Sifão, divisória e faixa da trava: proporção da foto; a cesta de limpeza não é desenhada"];
if (!Kd.g) Pd.push("Sem grelha nesta peça: PG_aba, PG_boca, PG_altura, PG_esp, Grelha_lado, Grelha_altura e Grelha_esp não se aplicam");
if (Od && Jd.charAt(6) === "5" || Jd === "27038358" || Jd === "27038564") Pd.push("No catálogo de 2016 este código é a grelha redonda inox; a lista atual descreve quadrada inox (seguida)");
var Qd = "Girafácil " + (Kd.bit === 100 ? "100 x 140 x 50" : "150 x 170 x 75") + (Kd.g ? " com grelha " + (Kd.r ? "redonda " : "quadrada ") + (Od ? "inox" : "branca") : " (só o corpo)");
return wd("hid-tg-girafacil", nd.girafacil, Jd, Kd, { Largura: Kd.g ? h(Md[0]) : h(Kd.D + 6), Diametro: h(Kd.D), Altura: h(Kd.H), Fecho: h(Kd.F), D_saida: h(Kd.d1), D_entrada: h(Kd.d2),
Altura_saida: h(Math.round(Math.max(Kd.H * 0.22, Kd.d1 / 2 + 5))), Altura_entrada: h(Math.round(Kd.H - 35)), Com_grelha: Kd.g, Grelha_redonda: Kd.r,
PG_aba: h(Md[0]), PG_boca: h(Md[1]), PG_altura: h(Md[2]), PG_esp: h(Md[3]), Grelha_lado: h(Nd[0]), Grelha_altura: h(Nd[1]), Grelha_esp: h(Nd[2]), DN_saida: Kd.bit === 100 ? 50 : 75, DN_entrada: 40 },
"D=" + Kd.D + "; F=" + Kd.F + "; H=" + Kd.H + "; d1=" + Kd.d1 + "; d2=" + Kd.d2 + (Kd.g ? "; porta-grelha (p.47) " + Md[0] + " x " + Md[1] + " x " + Md[2] + ", aba " + Md[3] + "; grelha (p.42-44) " + Nd[0] + " x " + Nd[1] + " x " + Nd[2] : ""), Pd, Qd);
}, "Caixa sifonada com corpo giratório: 5 entradas DN 40 e saída no −X. Origem = piso acabado, centro.",
[D("Diametro", 0.1016, null, null, "D: diâmetro do corpo"), D("Altura", 0.1415, null, null, "H: altura total"), D("Fecho", 0.0505, null, null, "F: fecho hídrico"), D("D_saida", 0.0507, null, null, "d1: saída"), D("D_entrada", 0.04, null, null, "d2: entradas"),
D("Altura_saida", 0.031, null, null, "Eixo da saída acima do fundo (proporção)"), D("Altura_entrada", 0.107, null, null, "Eixo das entradas acima do fundo (proporção)"),
xd("Com_grelha", 1, "0 sem grelha, 1 branca, 3 inox"), xd("Grelha_redonda", 0, "1 = redonda"), D("PG_aba", 0.1, null, null, "Porta-grelha: aba"), D("PG_boca", 0.095, null, null, "Porta-grelha: boca"),
D("PG_altura", 0.022, null, null, "Porta-grelha: altura"), D("PG_esp", 0.004, null, null, "Porta-grelha: aba"), D("Grelha_lado", 0.0942, null, null, "Grelha: lado ou Ø"), D("Grelha_altura", 0.0085, null, null, "Grelha: altura"), D("Grelha_esp", 0.0035, null, null, "Grelha: espessura"),
Dd("DN_saida"), Dd("DN_entrada")], Id, qd,
"girafacil_tg", { diam: "Diametro", alt: "Altura", d1: "D_saida", d2: "D_entrada", hs: "Altura_saida", he: "Altura_entrada", g: "Com_grelha", red: "Grelha_redonda", paba: "PG_aba", pboca: "PG_boca", pct: "PG_altura", pesp: "PG_esp", lado: "Grelha_lado", ct: "Grelha_altura", esp: "Grelha_esp" },
["-(Diametro/2 + 0.036)", "-Altura", "-(Diametro/2 + 0.022)", "Diametro + 0.058", "Altura + 0.001", "Diametro + 0.044"]);
Bd("hid-tg-antiespuma", "Antiespuma para caixa sifonada", nd.antiespuma, function (Jd, Kd) {
return wd("hid-tg-antiespuma", nd.antiespuma, Jd, Kd, { Diametro: h(Kd.D), Disco: h(Kd.B), Largura_bico: h(Kd.L), Altura: h(Kd.H) }, "B=" + Kd.B + "; D=" + Kd.D + "; L=" + Kd.L + "; H=" + Kd.H,
["Largura_bico (L) e Altura (H) vêm da ficha de caixas e ralos 2019", "Disco (B = 6,3) é o número impresso nos dois catálogos; no desenho em escala e na foto o aro tem perto de 15,6 mm: a peça é desenhada com a altura da foto, conferir na peça", "Lobos, grade, dentes e bico: contorno lido da foto, em proporção", "Letras em relevo (soltar, apertar) não desenhadas"], "Antiespuma " + Kd.bit);
}, "Dispositivo antiespuma que vai dentro da caixa sifonada. Origem = face de cima, centro.",
[D("Diametro", 0.091, null, null, "D: diâmetro"), D("Disco", 0.0063, null, null, "B: espessura do disco"), D("Largura_bico", 0.05, null, null, "L: largura do bico"), D("Altura", 0.0773, null, null, "H: altura")], [], "Polipropileno preto",
"antiespuma_tg", { diam: "Diametro", disco: "Disco", larg: "Largura_bico", alt: "Altura" }, ["-Diametro/2", "-Altura", "-Diametro/2", "Diametro", "Altura + 0.001", "Diametro"]);
Bd("hid-tg-anti-infiltracao", "Anti-infiltração para caixa sifonada", nd.antiInfiltracao, function (Jd, Kd) {
return wd("hid-tg-anti-infiltracao", nd.antiInfiltracao, Jd, Kd, { Aba_externa: h(Kd.D1), Bolsa: h(Kd.D), Ponta: h(Kd.DE), Profundidade: h(Kd.C), Acima_da_aba: h(Kd.E) }, "C=" + Kd.C + "; D=" + Kd.D + "; DE=" + Kd.DE + "; D1=" + Kd.D1 + "; E=" + Kd.E,
["Sentido das letras: leitura nossa do desenho (E = parte acima da aba)", "Espessura e inclinação da aba e travas internas: proporção do desenho e da foto; a tela da aba não é desenhada"], "Anti-infiltração " + Kd.bit);
}, "Anel com aba para a impermeabilização em volta da caixa sifonada. Origem = plano da aba, centro.",
[D("Aba_externa", 0.2181, null, null, "D1: diâmetro da aba"), D("Bolsa", 0.1016, null, null, "D: bolsa"), D("Ponta", 0.0978, null, null, "DE: ponta"), D("Profundidade", 0.04, null, null, "C: altura total"), D("Acima_da_aba", 0.024, null, null, "E: acima da aba")], [], qd,
"anti_infiltracao_tg", { aba: "Aba_externa", bolsa: "Bolsa", ext: "Ponta", ct: "Profundidade", acima: "Acima_da_aba" }, ["-Aba_externa/2", "-(Profundidade - Acima_da_aba)", "-Aba_externa/2", "Aba_externa", "Profundidade", "Aba_externa"]);
Bd("hid-tg-luva-fixadores", "Luva simples com fixadores para caixa sifonada", nd.luvaFixadores, function (Jd, Kd) {
return wd("hid-tg-luva-fixadores", nd.luvaFixadores, Jd, Kd, { Diametro: h(Kd.D), Altura: h(Kd.H), Altura_batente: h(Kd.h2), DN_esgoto: Kd.bit }, "D=" + Kd.D + "; H=" + Kd.H + "; h2=" + Kd.h2,
["h2 é medido do plano dos olhais até o batente (leitura nossa do desenho)", "Parede, batente, friso e olhais: proporção do desenho e da foto (quatro olhais, pela ficha de 2019); o olhal parece ter 19 mm na foto e 27,7 no desenho: desenhado com 22"], "Luva simples com fixadores " + Kd.bit);
}, "Luva para passagem na laje com quatro olhais de fixação. Origem = centro da base.",
[D("Diametro", 0.1016, null, null, "D: diâmetro"), D("Altura", 0.0677, null, null, "H: altura"), D("Altura_batente", 0.0405, null, null, "h2: batente acima dos olhais"), Dd("DN_esgoto")], [], qd,
"luva_fix_tg", { diam: "Diametro", alt: "Altura", h2: "Altura_batente" }, ["-(Diametro/2 + 0.022)", "0", "-(Diametro/2 + 0.022)", "Diametro + 0.044", "Altura", "Diametro + 0.044"]);
Bd("hid-tg-prolongamento-cs", "Prolongamento para caixa sifonada", nd.prolongamento, function (Jd, Kd) {
return wd("hid-tg-prolongamento-cs", nd.prolongamento, Jd, Kd, { DE_tubo: h(Kd.DE), Parede: h(Kd.e), Altura: h(Kd.A) }, "A=" + Kd.A + "; e=" + Kd.e + "; DE=" + Kd.DE, ["Corte reto nas pontas (o catálogo mostra o tubo cortado na obra)"], "Prolongamento " + Kd.bit + " x " + Kd.A);
}, "Prolongamento (tubo) para subir a caixa sifonada até o piso. Origem = centro da base.",
[D("DE_tubo", 0.1016, null, null, "DE: diâmetro externo"), D("Parede", 0.0018, null, null, "e: parede"), D("Altura", 0.2, null, null, "A: comprimento")], [], qd,
"prolongamento_tg", { ext: "DE_tubo", parede: "Parede", alt: "Altura" }, ["-DE_tubo/2", "0", "-DE_tubo/2", "DE_tubo", "Altura", "DE_tubo"]);
Bd("hid-tg-adaptador-linear", "Adaptador do ralo linear para caixa sifonada", nd.adaptadorLinear, function (Jd, Kd) {
return wd("hid-tg-adaptador-linear", nd.adaptadorLinear, Jd, Kd, { Diametro: h(Kd.D2), D_bolsa: h(Kd.D1), Altura: h(Kd.H), Prof_bolsa: h(Kd.H1), DN_entrada: Kd.D1 }, "D1=" + Kd.D1 + "; D2=" + Kd.D2 + "; H=" + Kd.H + "; H1=" + Kd.H1,
["Paredes: proporção do desenho"], "Adaptador ralo linear " + Kd.bit);
}, "Adaptador que liga o ralo linear (DN 40) à boca da caixa sifonada. Origem = centro da base.",
[D("Diametro", 0.1016, null, null, "D2: diâmetro"), D("D_bolsa", 0.04, null, null, "D1: bolsa de cima"), D("Altura", 0.032, null, null, "H: altura"), D("Prof_bolsa", 0.016, null, null, "H1: profundidade da bolsa"), Dd("DN_entrada")],
[Cd("ralo", "Entrada do ralo linear", "DN_entrada", "0", "Altura", "0", m("cima"))], qd,
"adaptador_linear_tg", { diam: "Diametro", d1: "D_bolsa", alt: "Altura", h1: "Prof_bolsa" }, ["-Diametro/2", "0", "-Diametro/2", "Diametro", "Altura", "Diametro"]);
})();
U.forEach(function (nd) {
if (nd.id === "hid-conjunto-reservatorios-motobomba") nd.geo.forEach(function (od) { od.instancia = true; });
if (nd.id === "hid-motobomba-centrifuga") nd.geo.forEach(function (od) { if (od.nome === "Vazao_m3h" || od.nome === "Altura_manometrica_m") od.instancia = true; });
});
Object.keys(lb).forEach(function (nd) { Xa[nd] = lb[nd]; });
var ec = { "hid-caixa-sifonada": "Diametro_corpo", "hid-caixa-gordura": "", "hid-caixa-inspecao": "", "hid-caixa-areia": "" };
var fc = { "hid-caixa-sifonada": "-Altura - Prolongador", "hid-caixa-gordura": "-(Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))",
"hid-caixa-inspecao": "-max(Altura; Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "-max(Altura + Bolsao; Tampa_esp + Corpo_altura)" };
var gc = { "hid-caixa-sifonada": "-Prolongador", "hid-caixa-gordura": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-inspecao": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "0" };
function hc(nd, od) {
var pd = "(" + String(od.y) + ")", qd = "se((" + String(od.dn || 0) + ") > 0; (" + String(od.dn || 0) + "); 100)", rd = "((" + qd + " + 16)/2000)";
var sd = od.papel === "saida" ? pd + " + " + rd + " <= 0.001" : pd + " + " + qd + "/2000 + 0.005 <= (" + gc[nd.id] + ") + 0.001";
return "se(" + sd + "; 1; 0) * se(" + pd + " - " + rd + " >= (" + fc[nd.id] + ") - 0.001; 1; 0)";
}
function ic(nd, od) {
g(nd.conectores).forEach(function (pd, qd) {
var rd = "b" + qd, sd = pd.dir || { x: 0, y: 0, z: 0 };
pd.cabe = hc(nd, pd); od.p[rd + "k"] = pd.cabe;
od.p[rd + "x"] = String(pd.x); od.p[rd + "y"] = String(pd.y); od.p[rd + "z"] = String(pd.z);
od.p[rd + "dx"] = String(sd.x || 0); od.p[rd + "dy"] = String(sd.y || 0); od.p[rd + "dz"] = String(sd.z || 0);
od.p[rd + "n"] = String(pd.dn || 0); od.p[rd + "p"] = pd.papel === "saida" ? "2" : "1"; od.p[rd + "v"] = pd.visivel ? "se(" + pd.visivel + "; 1; 0)" : "1";
});
if (ec[nd.id]) od.p.dc = ec[nd.id];
}
function jc(nd, od) {
return { id: "forma", nome: nd.nome, forma: "gerada", gerador: od.g, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(od.p)), material: "Material",
env: { x: od.env[0], y: od.env[1], z: od.env[2], dx: od.env[3], dy: od.env[4], dz: od.env[5] } };
}
var kc = { "hid-torneira": 6, "hid-misturador": 1 };
function lc(nd, od, pd, qd, rd) { U.forEach(function (sd) { if (sd.id === nd) sd.geo.forEach(function (td) { if (td.nome === od) { td.le = pd; td.faixa = qd; if (rd) td.desc = rd; } }); }); }
lc("hid-bacia-caixa-acoplada", "Prof_caixa", n("L"), [0.1, 0.26], "Profundidade da caixa acoplada (letra L do desenho: Celite pág. 19/32)");
lc("hid-mictorio", "Largura", n("B"), [0.2, 0.6], "Largura (letra B: no desenho da pág. 52 o B é a largura, o A a profundidade)");
lc("hid-mictorio", "Profundidade", n("A"), [0.2, 0.6], "Profundidade (letra A do desenho, pág. 52)");
["hid-torneira", "hid-misturador"].forEach(function (nd) {
var od = nd === "hid-torneira" ? Qa : Ra;
["Largura", "Altura", "Profundidade"].forEach(function (pd, qd) {
lc(nd, pd, function (rd) { var sd = od(f(rd.descricao)); return { v: Sa[nd][sd][qd], origem: "interpretado", nota: kc[nd] === sd ? "medida estimada: o catálogo não traz desenho cotado deste uso" : "medida de referência: desenho cotado de um modelo do mesmo uso no catálogo Docol" }; }, null, pd + " (desenho cotado do mesmo uso no catálogo geral Docol)");
});
});
U.forEach(function (nd) {
var od = Ca && Xa[nd.id];
if (od && Ca.existe(od.g)) {
od.x.forEach(function (pd) { if (!nd.geo.some(function (qd) { return qd.nome === pd.nome; })) nd.geo.push(pd); });
if (ec[nd.id] != null) ic(nd, od);
nd.solidos = [jc(nd, od)];
if (nd.avisos.indexOf(Da) < 0) nd.avisos.push(Da);
} else if (va[nd.id]) nd.solidos = va[nd.id]();
});
U.forEach(function (nd) {
if (nd.id !== "hid-chuveiro") return;
nd.solidos = nd.solidos.concat([
{ id: "misturador-aq-canopla", nome: "Registro do misturador (água quente): canopla", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "0", raio: "Canopla_diametro/2", altura: "Canopla_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" },
{ id: "misturador-aq-volante", nome: "Registro do misturador (água quente): volante", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "Canopla_altura", raio: "Volante_diametro/2", altura: "Volante_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" }]);
nd.geo.push(
E("Canopla_diametro", 0.058, null, "Diâmetro da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 58 mm)"),
E("Canopla_altura", 0.04, null, "Altura da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: 40 mm)"),
E("Volante_diametro", 0.057, null, "Diâmetro do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 57 mm)"),
E("Volante_altura", 0.025, null, "Altura do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: 25 mm)"));
});
var mc = (function () { var nd = b("Marmoraria", "marmoraria.js"); return (nd && nd.REGRA) || {}; })();
U.forEach(function (nd) {
if (nd.id !== "hid-cuba-apoio") return;
var od = "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", pd = "Distancia_parede > Profundidade/2";
var qd = "se(Modelo_cuba = 1; max(-Profundidade/2 - 0.05; -Distancia_parede + 0.03); -Profundidade/2 + min(0.08; Profundidade*0.2))";
var rd = "max(-Distancia_parede + 0.03; -Profundidade/2 + Torneira_recuo)", sd = "se(Torneira_recuo = 0; " + qd + "; " + rd + ")", td = " e Torneira_recuo = 0";
var ud = "se(Modelo_cuba = 1; 0; Altura_cuba*se(Modelo_cuba = 2; 0.45; 1))";
nd.solidos = nd.solidos.concat([
{ id: "engate-af", nome: "Engate flexível da água fria (do ponto na parede à torneira)", forma: "cilindro", eixo: "z", x: "Agua_afastamento/2", y: od, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + sd + "))", material: "Metal cromado", visivel: pd, naParede: true },
{ id: "engate-aq", nome: "Engate flexível da água quente (do ponto na parede ao misturador)", forma: "cilindro", eixo: "z", x: "-Agua_afastamento/2", y: od, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + sd + "))", material: "Metal cromado", visivel: "Agua_quente e (" + pd + ")", naParede: true },
{ id: "engate-af-x", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: od, z: qd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + pd + ") e Torneira_de_parede = 0" + td },
{ id: "engate-af-x-ficha", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: od, z: rd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + pd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
{ id: "engate-aq-x", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: od, z: qd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + pd + ") e Torneira_de_parede = 0" + td },
{ id: "engate-aq-x-ficha", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: od, z: rd, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + pd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
{ id: "engate-sobe", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: od, z: qd, raio: "Engate_diametro/2", altura: "max(0.01; " + ud + " - (" + od + "))", material: "Metal cromado", visivel: "(" + pd + ") e Torneira_de_parede = 0" + td },
{ id: "engate-sobe-ficha", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: od, z: rd, raio: "Engate_diametro/2", altura: "max(0.01; se(Torneira_recuo < 0; 0; Borda_tampo) - (" + od + "))", material: "Metal cromado", visivel: "(" + pd + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true }]);
nd.geo.push(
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
function nc(nd) { var od = Number(nd); return isFinite(od) && od > 0 ? od : 0; }
function oc(nd, od, pd, qd) { return { nome: nd, tipoDado: od, escopo: "tipo", valor: pd, grupo: k, descricao: qd }; }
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
function rc(nd) {
var od = f(nd.descricao).split("|").map(function (qd) { return qd.trim(); }), pd;
if (nd.fabricante === "Celite") {
pd = od.filter(function (qd) { return qd && !/[a-z]{3}/.test(qd); });
if (pd.length) return pd.join(" ").replace(/\s+/g, " ").slice(0, 80);
}
return f(nd.descricao).replace(/\s*\|\s*/g, " · ").replace(/\s+/g, " ").slice(0, 80);
}
var sc = { dim: {}, dimTexto: {}, dados: {}, conectores: [], descricao: "", dn: null };
function tc(nd, od, pd, qd) {
var rd = nd.le ? nd.le(od || sc) : null;
if (od && rd && nd.faixa && (rd.v < nd.faixa[0] || rd.v > nd.faixa[1])) {
qc.push({ familia: pd, tipo: qd, param: nd.nome, letra: rd.letra || "", valorMm: rd.bruto != null ? rd.bruto : Math.round(rd.v * 1000),
motivo: "cota fora da faixa plausível — leitura da letra descartada, usado o padrão (tabela provavelmente de outro produto)" });
return { rejeitado: true, v: null, origem: "padrao" };
}
return rd;
}
function uc(nd) {
var od = [];
Object.keys(nd.dim).forEach(function (pd) { od.push(pd + "=" + nd.dim[pd]); });
Object.keys(nd.dimTexto).forEach(function (pd) { od.push(pd + "=" + nd.dimTexto[pd]); });
if (!od.length) Object.keys(nd.dados || {}).forEach(function (pd) { if (/^(largura|altura|espessura|comprimento|profundidade|diametro)_mm$/.test(pd) && typeof nd.dados[pd] === "number") od.push(pd.replace(/_mm$/, "") + "=" + nd.dados[pd]); });
return od.join("; ");
}
function vc(nd) { return nd.sistemas.join(","); }
function wc(nd) {
var od = [], pd = {};
pc.forEach(function (qd) { od.push(JSON.parse(JSON.stringify(qd))); });
od.forEach(function (qd) { if (qd.nome === "Sistemas_RA") qd.valor = vc(nd); });
nd.geo.forEach(function (qd) {
var rd = qd.def, sd = qd.le ? tc(qd, null, nd.id, "") : null;
if (sd && sd.v != null && (qd.grupo === "Instalação" || qd.ehDN)) rd = sd.v;
if (pd[qd.nome]) return; pd[qd.nome] = 1;
od.push({ nome: qd.nome, tipoDado: qd.tipoDado, escopo: qd.grupo === "Instalação" || qd.instancia ? "instancia" : "tipo", valor: rd, grupo: qd.grupo, descricao: qd.desc });
if (qd.opcoes) od[od.length - 1].opcoes = qd.opcoes.slice();
if (qd.semConferir && qd.grupo === "Dimensões") od[od.length - 1].soNumaOrientacao = true;
});
g(nd.extraDados).forEach(function (qd) { od.push({ nome: qd[0], tipoDado: "numero", escopo: "tipo", valor: 0, grupo: k, descricao: qd[2] + " (0 = o catálogo não informa)" }); });
od.push({ nome: "Material", tipoDado: "material", escopo: "tipo", valor: nd.material || "", grupo: "Materiais", descricao: "Material de aparência" });
return od;
}
var xc = {
"hid-bacia-caixa-acoplada": { ok: function (nd) { return nd.F >= 300 && nd.F <= 305 && nd.H === 200 && (nd.G === 150 || nd.G === 190) && nd.L > 100 && nd.L < 260; },
letra: { Comprimento: "A", Largura: "B", Altura_borda: "C", Altura_total: "D", Prof_caixa: "L" }, pos: { Esgoto_parede: "F", Agua_altura: "H", Agua_lateral: "G" } },
"hid-bacia-convencional": { ok: function (nd) { return nd.E === 260 && nd.F === 330 && nd.A > 400 && nd.A < 700; },
letra: { Comprimento: "A", Largura: "B", Altura_borda: "C" }, pos: { Esgoto_parede: "E", Agua_altura: "F", Agua_lateral: "0" } }
};
function yc(nd, od, pd, qd) {
var rd = xc[nd], sd = qd && qd.dim; if (!rd || !sd || !rd.ok(sd)) return false;
if (rd.letra[od]) return true;
var td = rd.pos[od]; if (!td) return false;
var ud = td === "0" ? 0 : sd[td] / 1000; return typeof pd === "number" && typeof ud === "number" && Math.abs(Math.abs(pd) - ud) < 0.0005;
}
function zc(nd, od) {
var pd = {}, qd = [], rd = [], sd = od.fabricante + " " + od.codigo + " — " + rc(od);
var td = c.fonte(od);
pd.Fabricante = od.fabricante; pd.Linha = od.linha; pd.Codigo = od.codigo; pd.Descricao_ficha = f(od.descricao).replace(/\s*\|\s*/g, " | ");
pd.Link_ficha = od.fonte.url; pd.Arquivo_ficha = od.fonte.arquivo; pd.Edicao_ficha = od.fonte.edicao;
pd.Pagina_ficha = od.fonte.pagina; pd.Pagina_cotas = od.fonte.paginaDim || 0;
pd.Vazao_L_min = od.vazao_L_min != null ? od.vazao_L_min : 0;
pd.Pressao_min_kPa = od.pressaoMin_kPa != null ? od.pressaoMin_kPa : 0; pd.Pressao_max_kPa = od.pressaoMax_kPa != null ? od.pressaoMax_kPa : 0;
pd.Pressao_texto = od.pressaoTexto; pd.Cotas_ficha = uc(od);
nd.geo.forEach(function (ud) {
var vd = ud.le ? tc(ud, od, nd.id, sd) : null;
if (vd && vd.rejeitado) { qd.push(ud.nome + " (letra " + (qc[qc.length - 1].letra) + " = " + qc[qc.length - 1].valorMm + " mm descartada: fora da faixa plausível)"); rd.push("Cota " + ud.nome + ": a letra da ficha trouxe valor fora da faixa plausível; usado o padrão."); return; }
if (vd && vd.v != null) {
pd[ud.nome] = ud.ehDN || typeof vd.v !== "number" ? vd.v : i(vd.v);
if (vd.origem !== "catalogo" && !yc(nd.id, ud.nome, vd.v, od)) qd.push(ud.nome + (ud.ehDN ? " (DN vindo de regra/interpretação)" : vd.letra ? " (letra " + vd.letra + ")" : vd.nota ? " (" + vd.nota + ")" : (vd.origem === "interpretado" ? " (interpretado da ficha: " + vd.v + ")" : " (regra de instalação Deca)")));
} else if (!ud.semConferir) qd.push(ud.nome + (ud.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"));
});
g(nd.extraDados).forEach(function (ud) { var vd = od.dados[ud[1]]; if (typeof vd === "number") pd[ud[0]] = vd; });
if (od.fabricante === "Amanco Wavin" && od.tipo === "caixa_sifonada" && typeof od.dim.A === "number") { }
if (f(od.dados.bitolaCatalogo)) pd.Cotas_ficha = (pd.Cotas_ficha ? pd.Cotas_ficha + "; " : "") + "bitola_catalogo=" + od.dados.bitolaCatalogo;
if (od.dimLetras) rd.push(Q);
rd = rd.concat(nd.avisos);
pd.Conferir = qd.join("; ");
pd.A_conferir = qd.length > 0;
return { id: "t-" + od.id, nome: sd, valores: pd, fonte: td.texto, avisos: rd, conferir: qd };
}
function Ac(nd) {
var od = nd.geo.filter(function (pd) { return !pd.semConferir; }).map(function (pd) { return pd.nome + (pd.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"); });
return { id: "t-generico", nome: "Genérico (sem produto no catálogo) — a conferir",
valores: { Fabricante: "(sem produto no catálogo)", Conferir: od.join("; "), A_conferir: true }, fonte: "", avisos: nd.avisos.slice(), conferir: od };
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
"hid-torneira": function (nd) { return /Cozinha|Pia/i.test(nd) ? 0.25 : /Jardim|Tanque|Longa/i.test(nd) ? 0.2 : 0.15; },
"hid-misturador": function (nd) { return /Bidê/i.test(nd) ? 0.1 : /Cozinha/i.test(nd) ? 0.25 : /Banheira/i.test(nd) ? 0.3 : /Chuveiro|Ducha/i.test(nd) ? 0.2 : 0.15; },
"hid-aquecedor-gas": null, "hid-aquecedor-eletrico-passagem": null, "hid-boiler-eletrico": null, "hid-boiler-gas": null
};
var Dc = "NBR 5626:2020, 6.9.2 (pressão dinâmica mínima no ponto de utilização, 10 kPa)", Ec = "NBR 5626:2020, 6.9.4 (pressão estática máxima, 400 kPa)",
Fc = "NBR 5626:1998, Tabela A.1 (vazão de projeto; via RHEINHEIMER, TCC UFRGS 2022, p.33 — fonte secundária)";
function Gc(nd) {
if (!Object.prototype.hasOwnProperty.call(Cc, nd.id)) return;
var od = Cc[nd.id];
nd.tipos.forEach(function (pd) {
var qd = pd.valores, rd = [], sd = false, td = qd.Vazao_L_min > 0 || qd.Pressao_min_kPa > 0 || qd.Pressao_max_kPa > 0;
if (!(qd.Vazao_L_min > 0)) {
var ud = typeof od === "function" ? od(String(pd.nome)) : od;
if (ud > 0) { qd.Vazao_L_min = Math.round(ud * 60 * 100) / 100; rd.push("vazão " + qd.Vazao_L_min + " L/min: " + Fc); sd = true; }
else rd.push("vazão: a Tabela A.1 não tem linha para este aparelho — usar a da ficha do modelo");
} else rd.push("vazão " + qd.Vazao_L_min + " L/min: ficha do fabricante");
if (!(qd.Pressao_min_kPa > 0)) { qd.Pressao_min_kPa = 10; rd.push("pressão mínima 10 kPa: " + Dc); sd = true; } else rd.push("pressão mínima " + qd.Pressao_min_kPa + " kPa: ficha do fabricante");
if (!(qd.Pressao_max_kPa > 0)) { qd.Pressao_max_kPa = 400; rd.push("estática máxima 400 kPa: " + Ec); sd = true; } else rd.push("pressão máxima " + qd.Pressao_max_kPa + " kPa: ficha do fabricante");
qd.Origem_hidraulica = sd ? (td ? "ficha + norma" : "norma") : "ficha";
qd.Fonte_hidraulica = rd.join("; ");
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
function Ic() { var nd = a.HidGeoDados || (typeof require === "function" ? (function () { try { return require("./biminstgeodados.js"); } catch (od) { return null; } })() : null); return (nd && (nd.pecas || (a.HidGeoDados && a.HidGeoDados.pecas))) || null; }
function Jc(nd) {
if (nd.id !== "hid-caixa-sifonada") return;
var od = (Ic() || {}).caixa_sifonada; if (!od) return;
var pd = [];
nd.tipos.forEach(function (qd) {
var rd = qd.valores; if (rd.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(rd.Descricao_ficha || "")) || !(rd.Largura > 0) || !(rd.Altura > 0)) return;
if (!od[Math.round(rd.Largura * 1000) + "x" + Math.round(rd.Altura * 1000) + "x" + Math.round(rd.DN_saida || 0)]) return;
var sd = JSON.parse(JSON.stringify(qd)); sd.id = qd.id + "-ficha"; sd.nome = qd.nome + " — medidas da ficha"; qd.legado = true; pd.push([qd, sd]);
});
pd.forEach(function (qd) { var rd = nd.tipos.indexOf(qd[0]); nd.tipos.splice(rd, 0, qd[1]); });
pd.map(function (qd) { return qd[1]; }).forEach(function (qd) {
var rd = qd.valores; if (rd.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(rd.Descricao_ficha || "")) || !(rd.Largura > 0) || !(rd.Altura > 0)) return;
var sd = od[Math.round(rd.Largura * 1000) + "x" + Math.round(rd.Altura * 1000) + "x" + Math.round(rd.DN_saida || 0)]; if (!sd) return;
rd.Peca_ficha = true; rd.Diametro_corpo = sd.diam / 1000; rd.Saida_altura = Math.round(sd.hSaida * 10) / 10000;
rd.Entrada_prof = Math.round(sd.dnEntrada / 2 + 5) / 1000; rd.DN_entrada = sd.dnEntrada; rd.Entradas = sd.entradas;
rd.Cotas_ficha = "Ø corpo " + sd.diam + "; altura " + sd.alt + "; saída a " + sd.hSaida + " do fundo (DN " + sd.dnSaida + "); " + sd.entradas + " entradas DN " + sd.dnEntrada + "; fecho " + sd.fecho + " mm (ficha Amanco p." + sd.pag + ", js/biminstgeodados.js)";
var td = ["Diametro_corpo e Saida_altura: leitura do desenho cotado da ficha (p." + sd.pag + ") — a mesma do motor de bocas"];
rd.Conferir = td.join("; "); rd.A_conferir = true; qd.conferir = td;
});
}
function Kc(nd, od) { nd.oculta = true; nd.legado = true; nd.motivoOculta = od; }
function Lc(nd) {
if (nd.id !== "hid-caixa-sifonada") return;
var od = (Ic() || {}).caixa_sifonada; if (!od) return;
var pd = {}, qd = [];
nd.tipos.forEach(function (td) {
var ud = td.valores; if (ud.Fabricante !== "Tigre" || /-ficha$/.test(td.id)) return;
var vd = String(ud.Descricao_ficha || ""), wd = /bitola_catalogo=(\d+) x (\d+) x (\d+)/.exec(String(ud.Cotas_ficha || ""));
var xd = wd ? wd[1] + "x" + wd[2] + "x" + wd[3] : "";
if (!/^Caixa Sifonada (DN|com Tampa)/.test(vd) || !od[xd]) return;
if (/s[óo] o corpo|Redonda|Inox/i.test(vd)) { Kc(td, "variante de grelha/acabamento da bitola " + xd + " (redonda, inox ou só o corpo): o desenho 3D tem uma grelha só; use o tipo da grelha quadrada"); return; }
if (pd[xd]) { Kc(td, "segundo código da bitola " + xd + " (mesmo corpo e mesma grelha do tipo mostrado)"); return; }
pd[xd] = td;
var yd = od[xd], zd = JSON.parse(JSON.stringify(td)), Ad = zd.valores;
zd.id = td.id + "-ficha"; zd.nome = td.nome + " — medidas da ficha"; td.legado = true;
Ad.Largura = h(parseInt(wd[1], 10)); Ad.Profundidade = Ad.Largura; Ad.Altura = h(parseInt(wd[2], 10)); Ad.DN_saida = parseInt(wd[3], 10);
Ad.Peca_ficha = true; Ad.Diametro_corpo = yd.diam / 1000; Ad.Saida_altura = Math.round(yd.hSaida * 10) / 10000;
Ad.Entrada_prof = Math.round(yd.dnEntrada / 2 + 5) / 1000; Ad.DN_entrada = yd.dnEntrada; Ad.Entradas = yd.entradas; Ad.Fecho_hidrico_mm = yd.fecho;
Ad.Cotas_ficha = "nominal " + xd.replace(/x/g, " x ") + " (catálogo Tigre p.28: C x A x DN do nome do produto); corpo, saída e bocas: Ø " + yd.diam + "; saída a " + yd.hSaida + " do fundo (DN " + yd.dnSaida + "); " + yd.entradas + " entradas DN " + yd.dnEntrada + " — tabela da MESMA bitola nominal (ficha Amanco p." + yd.pag + ", js/biminstgeodados.js)";
var Bd = ["Largura, Profundidade e Altura: C x A do nome do produto (interpretado: a ficha Tigre não define o sentido); Entrada_prof, Diametro_corpo, Saida_altura, nº e DN das entradas: a ficha Tigre não cota (interpretado da ficha Amanco p." + yd.pag + ", mesma bitola nominal); conferir com a peça Tigre",
"significado de C x A x DN do nome Tigre: a ficha Tigre não define (adotado o da NBR 8160, o mesmo do nome Amanco)"];
Ad.Conferir = Bd.join("; "); Ad.A_conferir = true; zd.conferir = Bd; zd.fonte = "Tigre: " + Ad.Edicao_ficha + ", p." + Ad.Pagina_ficha + " (bitola) + tabela nominal da ficha p." + yd.pag;
zd.avisos = zd.avisos.concat(["Corpo, grelha e bocas desenhados pelo motor da peça do traçado a partir da tabela da MESMA bitola nominal; a ficha Tigre não cota o desenho — a conferir com a peça Tigre."]);
qd.push([td, zd]);
});
qd.forEach(function (td) { nd.tipos.splice(nd.tipos.indexOf(td[0]), 0, td[1]); });
var rd = { "100x150x50": { Altura: 0.155 }, "250x230x75": { DN_entrada: 50 } };
Object.keys(rd).forEach(function (td) {
var ud = pd[td]; if (!ud) return;
var vd = nd.tipos.filter(function (Ad) { return Ad.id === ud.id + "-ficha"; })[0]; if (!vd) return;
var wd = JSON.parse(JSON.stringify(vd)), xd = wd.valores, yd = rd[td], zd = [];
wd.id = ud.id + "-tg-ficha"; vd.legado = true;
if (yd.Altura) { xd.Altura = yd.Altura; zd.push("altura " + Math.round(yd.Altura * 1000) + " mm"); }
if (yd.DN_entrada) { xd.DN_entrada = yd.DN_entrada; xd.Entrada_prof = Math.round(yd.DN_entrada / 2 + 5) / 1000; zd.push("entradas DN " + yd.DN_entrada); }
xd.Cotas_ficha = xd.Cotas_ficha + "; Tigre (família do fabricante e página do produto): " + zd.join(" e ");
xd.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
nd.tipos.splice(nd.tipos.indexOf(vd), 0, wd);
});
var sd = { "100x100x50": [101.6, 56], "100x150x50": [101.6, 105], "150x150x50": [150, 105], "150x185x75": [150, 121], "250x172x50": [250, 111], "250x230x75": [250, 169] };
Object.keys(sd).forEach(function (td) {
var ud = pd[td]; if (!ud) return;
var vd = nd.tipos.filter(function (Ad) { return Ad.id.indexOf(ud.id + "-") === 0 && !Ad.legado; })[0]; if (!vd) return;
var wd = JSON.parse(JSON.stringify(vd)), xd = wd.valores, yd = sd[td];
wd.id = ud.id + "-tgc-ficha"; vd.legado = true;
xd.Diametro_corpo = yd[0] / 1000; xd.Saida_altura = yd[1] / 1000;
xd.Cotas_ficha = xd.Cotas_ficha + "; desenho Tigre do corpo da mesma bitola (substitui o Ø e a saída da tabela): Ø " + String(yd[0]).replace(".", ",") + " e saída a " + yd[1] + " mm do fundo";
var zd = ["Diametro_corpo e Saida_altura: desenho cotado da Tigre para o corpo da mesma bitola (página Corpo Caixa Sifonada, lida em 26/12/2026)",
"Entrada_prof e posição das entradas: a Tigre não cota", "Largura, Profundidade e Altura: C x A do nome do produto (o sentido de C não é definido pela Tigre)"];
xd.Conferir = zd.join("; "); xd.A_conferir = true; wd.conferir = zd;
xd.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
wd.avisos = (wd.avisos || []).filter(function (Ad) { return !/a ficha Tigre não cota o desenho/.test(Ad); }).concat(["Ø do corpo e altura da saída pelo desenho Tigre; grelha, fecho e entradas pela tabela da mesma bitola — a conferir com a peça."]);
nd.tipos.splice(nd.tipos.indexOf(vd), 0, wd);
});
nd.tipos.forEach(function (td) {
var ud = td.valores, vd = String(ud.Descricao_ficha || "");
if (td.oculta || td.legado || /-ficha$/.test(td.id)) return;
if (ud.Fabricante === "Tigre" && /Girafácil/.test(vd)) Kc(td, "Girafácil (caixa regulável): a bitola do nome (100x140x50, 150x170x75) não tem forma modelada nem cota de desenho");
else if (ud.Fabricante === "Tigre" && /Reforçada/.test(vd)) Kc(td, "série reforçada: corpo sem forma modelada nem cota de desenho");
else if (/CX SECA|Caixa Seca/i.test(vd)) Kc(td, "caixa seca (sem sifão): o desenho da família é o da sifonada; sem forma modelada da ficha");
});
}
function Mc(nd) {
if (nd.id !== "hid-ralo") return;
var od = [];
nd.tipos.slice().forEach(function (pd) {
var qd = pd, rd = qd.valores; if (rd.Fabricante !== "Tigre" || /-ficha$/.test(qd.id)) return;
var sd = String(rd.Descricao_ficha || ""), td = /^Ralo Quadrado (\d+) x (\d+) x (\d+)/.exec(sd);
if (td && /Inox/i.test(sd)) { Kc(qd, "mesma bitola 100 x 53 x 40 com grelha inox: o desenho do ralo tem uma grelha só (igual à do tipo branco mostrado)"); return; }
if (td && !/s[óo] corpo/i.test(sd)) {
qd = JSON.parse(JSON.stringify(pd)); rd = qd.valores; qd.id = pd.id + "-ficha"; qd.nome = pd.nome + " — medidas do nome do produto"; pd.legado = true; od.push([pd, qd]);
rd.Largura = h(parseInt(td[1], 10)); rd.Profundidade = rd.Largura; rd.Altura = h(parseInt(td[2], 10)); rd.DN_saida = parseInt(td[3], 10);
rd.Cotas_ficha = "nominal " + td[1] + " x " + td[2] + " x " + td[3] + " (catálogo Tigre p.28: grelha x altura x DN da saída do nome do produto)";
var ud = ["Largura, Profundidade, Altura e DN da saída: bitola do nome do produto (interpretado: a ficha Tigre não cota o desenho); conferir com a peça Tigre"];
rd.Conferir = ud.join("; "); rd.A_conferir = true; qd.conferir = ud; return;
}
if (/Linear/i.test(sd)) Kc(qd, "ralo linear: movido para a família Ralo linear (hid-ralo-linear), com forma de canal; este tipo fica só para o projeto salvo abrir igual");
else if (/s[óo] corpo/i.test(sd)) Kc(qd, "só o corpo (sem grelha): o desenho do ralo é o completo com grelha");
else Kc(qd, "o nome do produto traz só a grelha e o DN (100 x 40), sem a altura do corpo: cota sem fonte");
});
od.forEach(function (pd) { nd.tipos.splice(nd.tipos.indexOf(pd[0]), 0, pd[1]); });
}
function Nc(nd) {
if (nd.id !== "hid-caixa-areia") return;
nd.tipos.forEach(function (od) {
if (od.valores.Fabricante === "Tigre" && !od.oculta) Kc(od, "tipo Tigre da caixa de inspeção sem cotas de desenho e sem DN (reserva); a caixa de areia usa a Amanco DN300 da ficha");
});
}
var Oc = {
"27958001": [87.4, 56, 83], "27958281": [87.4, 56, 83], "27958028": [83, 60.6, 90.2], "27958303": [83, 60.6, 90.2], "27958044": [96.5, 68.5, 100.8], "27958320": [96.5, 68.5, 100.8],
"27958060": [120.5, 83.6, 112.8], "27958346": [120.5, 83.6, 112.8], "27958087": [142.7, 96.7, 138.9], "27958362": [142.7, 96.7, 138.9], "27958109": [173.5, 115.8, 160.9], "27958389": [173.5, 115.8, 160.9],
"27950302": [83.7, 32.7, 54.9], "27950310": [89.7, 40.6, 62.7], "27950329": [117, 52.4, 77], "27950337": [124.1, 56.5, 86.6], "27950345": [159.9, 75.3, 106.5], "27950353": [160, 86, 118.8],
"27940102": [66, 65.7, 136.9], "27940510": [67.6, 65.7, 129.7]
};
function Pc(nd) {
if (!/^hid-registro-(gaveta|pressao|esfera)$/.test(nd.id)) return;
nd.tipos.forEach(function (od) {
var pd = od.valores, qd = Oc[String(pd.Codigo)]; if (pd.Fabricante !== "Tigre" || !qd) return;
var rd = /^hid-registro-esfera$/.test(nd.id) ? 0 : Math.min(0.32 * qd[1], 22) * 1.15;
pd.Comprimento = h(qd[0]); pd.Profundidade = h(qd[1]); pd.Altura = h(qd[2] - rd);
pd.Cotas_ficha = (pd.Cotas_ficha ? pd.Cotas_ficha + "; " : "") + "caixa do fabricante (cód. " + pd.Codigo + "): comprimento " + qd[0] + ", largura " + qd[1] + ", altura total " + qd[2] + " mm" + (rd ? "; Altura do parâmetro (medida do eixo) = " + (Math.round((qd[2] - rd) * 10) / 10) + " mm = altura total menos o corpo abaixo do eixo (" + (Math.round(rd * 10) / 10) + " mm)" : "");
var sd = String(pd.Conferir || "").split("; ").filter(function (td) { return td && !/\(padrão de reserva\)$/.test(td); });
pd.Conferir = sd.join("; "); od.conferir = (od.conferir || []).filter(function (td) { return !/\(padrão de reserva\)$/.test(td); });
if (!sd.length) pd.A_conferir = false;
od.avisos = (od.avisos || []).filter(function (td) { return td !== T; });
od.avisos.push("Comprimento, largura e altura: a caixa do registro do fabricante (cód. " + pd.Codigo + ", tabela de cotas); a forma é desenho RA (a conferir os detalhes).");
});
}
function Qc(nd) {
var od = Hc[nd.id]; if (!od) return;
var pd = [];
nd.tipos.forEach(function (qd) { if (od.tipo.test(qd.id) && !/-ficha$/.test(qd.id)) pd.push(qd); });
pd.forEach(function (qd) {
var rd = JSON.parse(JSON.stringify(qd)); rd.id = qd.id + "-ficha"; rd.nome = qd.nome + " — medidas da ficha"; qd.legado = true;
Object.keys(od.v).forEach(function (sd) { rd.valores[sd] = od.v[sd]; });
rd.valores.Conferir = od.conferir.join("; "); rd.valores.A_conferir = true; rd.conferir = od.conferir.slice();
rd.fonte = "Tigre: " + od.v.Edicao_ficha;
nd.tipos.splice(nd.tipos.indexOf(qd), 1); nd.tipos.unshift(rd); nd.tipos.splice(1, 0, qd);
nd.tipoIcone = rd.id;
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
function Sc(nd) {
var od = Rc[nd.id]; if (!od) return;
nd.tipos.filter(function (pd) { return pd.valores.Fabricante === "Amanco Wavin" && od.itens[pd.valores.Codigo] && !/-ficha$/.test(pd.id); }).forEach(function (pd) {
var qd = JSON.parse(JSON.stringify(pd)), rd = qd.valores, sd = od.itens[rd.Codigo], td = sd.pag || od.pag;
qd.id = pd.id + "-ficha"; qd.nome = pd.nome + " — medidas da ficha"; pd.legado = true;
Object.keys(od.v).forEach(function (vd) { rd[vd] = od.v[vd]; });
rd.Estilo_amanco = true; rd.Com_tampa = sd.Com_tampa; rd.Com_cesto = !!sd.Com_cesto; rd.Pagina_cotas = td;
rd.Cotas_ficha = od.cotas + " (Amanco Wavin FT FTC000003, pág. " + td + ")";
var ud = ["Altura (eixo da saída abaixo do piso), Desnivel_entrada, Bocal_saida e Bocal_entrada: a ficha não os cota (interpretada da ficha, pág. " + od.pag + ": lida em escala no desenho)"];
rd.Conferir = ud.join("; "); rd.A_conferir = true; qd.conferir = ud;
qd.avisos = g(pd.avisos).filter(function (vd) { return vd !== Q && vd !== R && !/Tigre sem cotas/.test(vd); });
if (!sd.Com_tampa) qd.avisos.push("O corpo não inclui a tampa: a Amanco vende a tampa com porta-tampa à parte (cód. 13151, pág. 9).");
nd.tipos.splice(nd.tipos.indexOf(pd), 0, qd);
});
}
var Tc = { "20500": { C: 114.5, A: 52, B: 94.6, pag: 9 }, "20515": { C: 116.5, A: 52, B: 97.8, pag: 9 }, "10343": { C: 114.5, A: 52, B: 94.6, pag: 9, cinza: true },
"20499": { C: 113.8, A: 52, B: 94.6, pag: 11 }, "10342": { C: 113.8, A: 52, B: 94.6, pag: 11, cinza: true } };
function Uc(nd) {
if (nd.id !== "hid-ralo") return;
nd.tipos.filter(function (pd) { return pd.valores.Fabricante === "Amanco Wavin" && Tc[pd.valores.Codigo]; }).forEach(function (pd) {
var qd = JSON.parse(JSON.stringify(pd)), rd = qd.valores, sd = Tc[rd.Codigo];
qd.id = pd.id + "-lateral"; qd.nome = pd.nome + " — medidas da ficha"; pd.legado = true;
rd.Largura = 0.1; rd.Profundidade = 0.1; rd.Altura = h(sd.A); rd.DN_saida = 40; rd.Saida_lateral = true; rd.Saida_x = h(sd.C - 50); rd.Saida_eixo = 0.033;
rd.Corpo_cinza = !!sd.cinza; rd.Grelha_aluminio = !!sd.cinza; rd.Pagina_cotas = sd.pag;
rd.Cotas_ficha = "A=" + sd.A + "; B=" + String(sd.B).replace(".", ",") + "; C=" + String(sd.C).replace(".", ",") + " (Amanco Wavin FT FTC000036, pág. " + sd.pag + ")";
var td = ["Eixo da saída abaixo do piso: a ficha não o cota (interpretada da ficha, pág. " + sd.pag + ": lida em escala no desenho); ponta do bocal = cota C menos meia grelha (100 do nome do produto)"];
rd.Conferir = td.join("; "); rd.A_conferir = true; qd.conferir = td;
qd.avisos = g(pd.avisos).filter(function (ud) { return ud !== R && !/Tigre/.test(ud); });
nd.tipos.splice(nd.tipos.indexOf(pd), 0, qd);
});
var od = -1; nd.tipos.forEach(function (pd, qd) { if (od < 0 && pd.valores.Fabricante === "Amanco Wavin" && String(pd.valores.Codigo) === "20514") od = qd; });
if (od > 0) nd.tipos.unshift(nd.tipos.splice(od, 1)[0]);
}
function Vc(nd) {
var od = Bc[nd.id]; if (!od) return;
var pd = {};
od.forEach(function (qd) {
var rd = nd.tipos.filter(function (sd) { return qd.test(String(sd.nome).replace(/^[^—]*— /, "").trim()); })[0];
if (rd) pd[rd.id] = 1;
});
nd.tipos.forEach(function (qd) { if (!pd[qd.id]) qd.legado = true; });
}
function Wc(nd, od) {
c.porTipo("ralo").forEach(function (pd) {
if (pd.fabricante !== "Tigre" || !/Linear/i.test(f(pd.descricao))) return;
var qd = zc(od, pd), rd = /(\d+)\s*cm/i.exec(f(pd.descricao));
if (rd && qd.valores.Comprimento * 100 === Number(rd[1])) qd.valores.Cotas_ficha = (qd.valores.Cotas_ficha ? qd.valores.Cotas_ficha + "; " : "") + "comprimento " + rd[1] + " cm (nome do produto)";
if (/Invis/i.test(f(pd.descricao))) { qd.valores.Grelha_lisa = true; }
nd.tipos.push(qd);
});
}
function Xc(nd) {
if (nd.id !== "hid-ralo") return;
[["t-generico-quadrado-10", "Ralo quadrado 10 × 10 cm (genérico)", 0.1, true, false], ["t-generico-quadrado-15", "Ralo quadrado 15 × 15 cm (genérico)", 0.15, true, false],
["t-generico-redondo-100", "Ralo redondo Ø 100 mm (genérico)", 0.1, false, false], ["t-generico-oculto-100", "Ralo oculto 10 × 10 cm — tampa lisa para porcelanato (genérico)", 0.1, true, true]].forEach(function (od) {
var pd = jb(od[0], od[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: od[1], Largura: od[2], Profundidade: od[2], Altura: 0.06, DN_saida: 40, Grelha_quadrada: od[3], Grelha_oculta: od[4] },
"Tipo genérico RA (sem fabricante): lado/diâmetro nominal; demais medidas de reserva", ["Altura e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Largura e Profundidade: medida nominal do tipo genérico (sem fabricante)"]);
pd.avisos = nd.avisos.slice(); nd.tipos.push(pd);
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
function _c(nd) {
if (nd.id !== "hid-pia-cozinha") return;
nd.servicos = [{ id: "sifao", descricao: "Sifão da pia (desligue \"Com metais\" quando for outra família)", unidade: "un", quantidade: "se(Com_metais; se(Sifao_no_valor; 1; 0); 0)", alternativa: true }];
Zc.forEach(function (od) {
var pd = jb("t-tramontina-" + od[0], "Tramontina " + od[1] + " (" + od[2] + ")", { Fabricante: "Tramontina", Codigo: od[2], Descricao_ficha: od[1], Largura: od[3], Profundidade: od[4],
Altura_cuba: od[5], Distancia_parede: od[6], Sifao_no_valor: true, Pagina_cotas: 2, Pagina_ficha: 2,
Link_ficha: "https://assets.tramontina.com.br/upload/tramon/imagens/TEC/" + od[2].split("/")[0] + "FIP001.pdf", Cotas_ficha: od[8] + " (Tramontina, ficha " + od[2].split("/")[0] + "FIP001, pág. 2)" },
"Tramontina, ficha técnica " + od[2].split("/")[0] + "FIP001, pág. 2", od[9]);
pd.codigos = { sifao: "86883" };
if (od[7]) pd.codigo = od[7]; else pd.semPreco = Yc;
pd.avisos = ["Orçamento (SINAPI 06/2026): " + (od[7] ? "pia " + od[7] : "cuba SEM código — " + Yc) + "; sifão 86883. A torneira é da família Torneira; a pedra (\"Com pedra\") é cotada à parte."];
nd.tipos.push(pd);
});
}
var $c = {
"hid-caixa-dagua": "se(Ad_extravasor > 0; Y_extravasor; se(Altura_corpo > 0; Altura_corpo; Altura*0.784)*0.93)",
"hid-cisterna": "se(Altura_corpo > 0; Altura_corpo; Altura*0.93)*0.93",
"hid-reservatorio-tanque": "se(Ad_extravasor > 0; Y_extravasor; Altura*0.93*0.93)",
"hid-reservatorio-retangular": "(Altura - Tampa_altura)*0.93"
};
function ad(nd) {
var od = $c[nd.id], pd = od && b("BimAgua", "bimagua.js"); if (!pd) return;
nd.agua = { tipo: "reservatorio", interior: "gerado", extravasor: od };
if (nd.parametros.some(function (qd) { return qd.nome === "Volume_L"; })) nd.agua.capacidade = "Volume_L";
nd.parametros = nd.parametros.concat(pd.parametros("reservatorio"));
}
function bd(nd) {
var od = {
id: nd.id, nome: nd.nome, categoria: nd.categoria, hospedagem: "livre", pset: j, origem: "HidCatalogo", aparelhoPrograma: cd[nd.id] || null,
descricao: nd.descricao + " [Gerada do catálogo — não editar à mão; regerar por HidFamilias.]",
avisos: nd.avisos.slice(), sistemas: nd.sistemas.slice(),
parametros: wc(nd), tipos: [], solidos: JSON.parse(JSON.stringify(nd.solidos)), conectores: JSON.parse(JSON.stringify(nd.conectores)),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: nd.nome }
};
if (nd.cortaPiso) od.cortaPiso = true;
if (nd.servicos) { od.servicos = JSON.parse(JSON.stringify(nd.servicos)); od.quantitativo.porServicos = true; }
g(nd.tiposFicha).forEach(function (sd) { var td = { id: sd.id, nome: sd.nome, valores: JSON.parse(JSON.stringify(sd.valores)), fonte: sd.fonte, avisos: g(sd.avisos).slice(), conferir: g(sd.conferir).slice() }; if (sd.legado) td.legado = true; od.tipos.push(td); });
if (nd.generico) od.tipos.push(Ac(nd));
else {
var pd = [];
nd.tipos.forEach(function (sd) { c.porTipo(sd).forEach(function (td) { pd.push(td); }); });
pd.forEach(function (sd) {
var td = zc(nd, sd);
if (sd.tipo === "reservatorio_termico") td.semPreco = "sem preço: " + sd.fabricante + " " + sd.codigo + " não tem composição SINAPI nem preço levantado do produto — cotar com o fornecedor";
od.tipos.push(td);
});
}
if (nd.id === "hid-ralo-linear") Wc(od, nd);
Vc(od);
Qc(od);
Sc(od);
Jc(od);
Lc(od);
Mc(od); Uc(od);
Xc(od);
_c(od);
Pc(od);
Nc(od);
var qd = b("HidFichaDesenho", "hidfichadesenho.js"); if (qd) qd.aplicar(od);
if (/^hid-(caixa-sifonada|ralo|caixa-areia)$/.test(od.id) || /^hid-tg-(grelha|tampa-cega|porta-grelha|ralo-|girafacil|adaptador-registro)/.test(od.id)) { var rd = od.tipos.filter(function (sd) { return !sd.legado; })[0]; if (rd) od.tipoIcone = rd.id; }
Gc(od);
ad(od);
return od;
}
var cd = { "hid-bacia-caixa-acoplada": "bacia", "hid-bacia-convencional": "bacia", "hid-lavatorio-coluna": "lavatorio", "hid-lavatorio-suspenso": "lavatorio",
"hid-cuba-apoio": "lavatorio", "hid-pia-cozinha": "pia", "hid-tanque-lavar": "tanque", "hid-mictorio": "mictorio", "hid-chuveiro": "chuveiro",
"hid-ducha-higienica": "ducha_higienica", "hid-torneira": null, "hid-misturador": null,
"hid-ducha-eletrica": "chuveiro" };
var dd = null;
function ed() {
if (dd) return dd;
if (!c) throw new Error("hidfamilias: js/hidcatalogo.js não carregou");
qc = [];
dd = U.map(bd);
var nd = b("HidPressao", "hidpressao.js");
try { if (nd && nd.familias) nd.familias().forEach(function (rd) { dd.push(JSON.parse(JSON.stringify(rd))); }); } catch (rd) {}
var od = b("HidHidrometro", "hidhidrometro.js");
try { if (od && od.familia) dd.push(od.familia()); } catch (rd) {}
var pd = b("HidMistFam", "hidmistfam.js");
try { if (pd && pd.familia) dd.push(pd.familia()); } catch (rd) {}
var qd = b("HidComplementos", "hidcomplementos.js");
try { if (qd && qd.familias) qd.familias().forEach(function (rd) { dd.push(rd); }); } catch (rd) {}
return dd;
}
function fd(nd) { var od = ed(), pd; for (pd = 0; pd < od.length; pd++) if (od[pd].id === nd) return od[pd]; return null; }
function gd() { return U.map(function (nd) { return nd.id; }); }
function hd(nd, od) {
var pd = fd(nd), qd = null, rd;
if (!pd) return [];
for (rd = 0; rd < pd.tipos.length; rd++) if (pd.tipos[rd].id === od) qd = pd.tipos[rd];
return qd ? qd.avisos.slice() : [];
}
function id() { ed(); return qc.slice(); }
function jd(nd, od) {
var pd = fd(nd);
if (!pd) throw new Error("hidfamilias: família \"" + nd + "\" não existe");
if (!e) throw new Error("hidfamilias: js/opformato.js não carregou");
return e.familiaParaArquivo(pd, od || { autor: "RA Engenharia", descricao: pd.nome + " — gerada do catálogo hidrossanitário" });
}
function kd() { return ed().map(function (nd) { return { id: nd.id, nome: nd.nome, tipos: nd.tipos.length, aConferir: nd.tipos.filter(function (od) { return od.conferir.length; }).length }; }); }
function ld(nd) { var od = fd(nd); return od ? od.tipos.filter(function (pd) { return !pd.oculta; }) : []; }
var md = { todas: ed, porId: fd, tiposAtivos: ld, ids: gd, paraOpfam: jd, avisosDoTipo: hd, problemas: id, resumo: kd, TETO_HIDROMETRO: za, TETO_TRIANGULOS: Aa, TETO_CONEXAO_SN: 4800, PSET: j, validar: function (nd) { return d.validar(fd(nd)); } };
a.HidFamilias = md;
if (typeof module !== "undefined" && module.exports) module.exports = md;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
