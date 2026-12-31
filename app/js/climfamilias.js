/*RA:1b3afb53e320353f71c896b17128993a:8e6fcfaaf203a584a4a9b8efe6524eaf*/
(function (a) {
"use strict";
function b(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require("./" + ha); } catch (ia) { return null; } }
return null;
}
function c() { return b("HidCatalogo", "hidcatalogo.js"); }
function d() { return b("ClimEquip", "climequip.js"); }
function e() { return b("Familia", "familia.js"); }
function f() { return b("OpFormato", "opformato.js"); }
function g(ga) { return ga == null ? "" : String(ga); }
function h(ga) { return Array.isArray(ga) ? ga : []; }
function i(ga) { var ha = typeof ga === "number" ? ga : parseFloat(String(ga).replace(",", ".")); return isFinite(ha) ? ha : null; }
function j(ga) { return Math.round(ga * 10) / 10000; }
function k(ga) { return Math.round(ga * 10000) / 10000; }
var l = "RA_Clima", m = l;
var n = "Posição dos conectores (tubos, dreno, força): o catálogo não traz o desenho da saída dos tubos em texto; colocada na extremidade do corpo, a conferir no manual do modelo.";
var o = "Cotas de reserva (sem produto no catálogo): conferir antes de usar em desenho ou compatibilização.";
var p = {
hiwall: [0.80, 0.28, 0.22],
pisoteto: [1.20, 0.24, 0.67],
cassete: [0.84, 0.24, 0.84],
duto: [0.90, 0.20, 0.45],
janela: [0.55, 0.36, 0.60],
cond: [0.90, 0.65, 0.35],
condmulti: [0.96, 0.66, 0.40],
suporte: [0.80, 0.04, 0.50],
bomba: [0.20, 0.10, 0.08],
sifao: [0.08, 0.20, 0.08],
grelha: [0.30, 0.15, 0.03]
};
var q = 0.04;
var r = 4;
var s = { esq: [-1, 0, 0], dir: [1, 0, 0], cima: [0, 1, 0], piso: [0, -1, 0], frente: [0, 0, 1], parede: [0, 0, -1] };
function t(ga, ha, ia, ja, ka, la, ma, na, oa) {
var pa = { id: ga, nome: ha, sistema: ia, dn: ja, x: ka, y: la, z: ma };
if (na) { var qa = s[oa]; pa.papel = na; pa.dir = { x: qa[0], y: qa[1], z: qa[2] }; pa.origemPos = "extremidade"; pa.aConferir = "o catálogo não traz a saída dos tubos: posição e direção do desenho"; }
return pa;
}
var u = "-Largura/" + r, v = "-Profundidade/2", w = "-Altura/2";
var x = [
t("liquido", "Linha de líquido", "frigorigeno", "DN_liquido", u, w, v, "entrada", "parede"),
t("succao", "Linha de sucção", "frigorigeno", "DN_succao", u + " + Afast_linhas", w, v, "saida", "parede"),
t("dreno", "Dreno de condensado", "dreno", "DN_dreno", "Largura/" + r, w, v, "saida", "parede"),
t("eletrica", "Alimentação elétrica", "eletrica", "0", "Largura/2", "0", v, "entrada", "dir")
];
var y = [
t("liquido", "Válvula de líquido", "frigorigeno", "DN_liquido", "Largura/2", w + " + Altura/" + r, "0", "saida", "dir"),
t("succao", "Válvula de sucção", "frigorigeno", "DN_succao", "Largura/2", w + " + Altura/" + r + " + Afast_linhas", "0", "entrada", "dir"),
t("eletrica", "Alimentação elétrica", "eletrica", "0", "Largura/2", "Altura/" + r, "0", "entrada", "dir")
];
function z(ga) { return [{ id: "corpo", nome: ga, forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }]; }
var A = [
{ id: "ra-clim-evap-hiwall", nome: "Evaporadora hi-wall (split)", papel: "evaporadora", tipoClim: "hiwall", res: "hiwall", conectores: x, sistemas: ["frigorigeno", "dreno", "eletrica"],
descricao: "Evaporadora de parede (hi-wall). Origem = centro do corpo; +Z = frente (o jato). Montar com o fundo na parede, a ~2,2 m do piso conforme o manual." },
{ id: "ra-clim-evap-pisoteto", nome: "Evaporadora piso-teto", papel: "evaporadora", tipoClim: "pisoteto", res: "pisoteto", conectores: x, sistemas: ["frigorigeno", "dreno", "eletrica"],
descricao: "Evaporadora piso-teto. Origem = centro do corpo; +Z = frente." },
{ id: "ra-clim-evap-cassete", nome: "Evaporadora cassete", papel: "evaporadora", tipoClim: "cassete", res: "cassete", conectores: x, sistemas: ["frigorigeno", "dreno", "eletrica"],
descricao: "Evaporadora cassete embutida no forro. Origem = centro do corpo (a face de baixo fica no plano do forro)." },
{ id: "ra-clim-evap-duto", nome: "Evaporadora dutada (built-in)", papel: "evaporadora", tipoClim: "duto", res: "duto", sistemas: ["frigorigeno", "dreno", "eletrica", "ar"],
conectores: x.concat([t("insuflamento", "Boca de insuflamento", "ar", "0", "0", "0", "Profundidade/2", "saida", "frente"), t("retorno", "Boca de retorno", "ar", "0", "0", "0", v, "entrada", "parede")]),
descricao: "Evaporadora dutada no plenum do forro. O duto é o sistema ar do biminst; as bocas ficam em +Z (insuflamento) e −Z (retorno)." },
{ id: "ra-clim-janela", nome: "Ar-condicionado de janela", papel: null, res: "janela", sistemas: ["eletrica", "dreno"],
conectores: [t("dreno", "Dreno de condensado", "dreno", "DN_dreno", "0", w, v, "saida", "parede"), t("eletrica", "Alimentação elétrica", "eletrica", "0", "Largura/2", "0", v, "entrada", "dir")],
descricao: "Aparelho de janela (compacto, sem linha frigorígena). Sem produto no catálogo: tipo genérico." },
{ id: "ra-clim-condensadora", nome: "Condensadora (split)", papel: "condensadora", res: "cond", conectores: y, sistemas: ["frigorigeno", "eletrica"],
descricao: "Condensadora individual. Origem = centro do corpo; +Z = face da descarga de ar." },
{ id: "ra-clim-condensadora-multi", nome: "Condensadora multi split", papel: "condensadora_multi", res: "condmulti", conectores: y, sistemas: ["frigorigeno", "eletrica"],
descricao: "Condensadora multi split (uma para vários ambientes). Os diâmetros do catálogo são os de cada ramal; o tronco e os ramais por unidade interna ficam por conta do ClimRede." },
{ id: "ra-clim-suporte-condensadora", nome: "Suporte (mão-francesa) da condensadora", papel: null, res: "suporte", sistemas: [], conectores: [],
descricao: "Par de mãos-francesas da condensadora de fachada (NBR 16655-1: cada uma resiste a N × o maior entre o peso e o peso mínimo, lidos do HidNormas). O parâmetro CargaPorMaoFrancesa_kg é preenchido pela verificação." },
{ id: "ra-clim-bomba-dreno", nome: "Bomba de dreno de condensado", papel: null, res: "bomba", sistemas: ["dreno", "eletrica"],
conectores: [t("entrada", "Entrada do dreno", "dreno", "DN_dreno", "-Largura/2", "0", "0", "entrada", "esq"), t("saida", "Recalque", "dreno", "DN_dreno", "Largura/2", "Altura/2", "0", "saida", "cima"), t("eletrica", "Alimentação elétrica", "eletrica", "0", "0", w, "0", "entrada", "piso")],
descricao: "Bomba de condensado para quando o dreno não chega ao ponto de esgoto/pluvial por gravidade. Sem produto no catálogo: tipo genérico." },
{ id: "ra-clim-sifao-dreno", nome: "Sifão do dreno de condensado", papel: null, res: "sifao", sistemas: ["dreno"],
conectores: [t("entrada", "Entrada", "dreno", "DN_dreno", "0", "Altura/2", "0", "entrada", "cima"), t("saida", "Saída", "dreno", "DN_dreno", "0", w, "0", "saida", "piso")],
descricao: "Sifão (fecho hídrico) do dreno de condensado ligado ao esgoto, contra o retorno de odor." },
{ id: "ra-clim-grelha-difusor", nome: "Grelha / difusor de ar (genérico)", papel: null, res: "grelha", sistemas: ["ar"],
conectores: [t("duto", "Ligação ao duto", "ar", "0", "0", "0", "-Profundidade/2", "entrada", "parede")],
descricao: "Grelha ou difusor de ar. Sem catálogo de fabricante nesta fase: cotas de reserva, a conferir. A vazão vai no parâmetro Vazao_m3h (instância)." }
];
function B(ga) { return String(ga); }
function C(ga, ha, ia, ja, ka, la, ma, na, oa) { return { id: ga, nome: ha, forma: "caixa", x: B(ia), y: B(ja), z: B(ka), dx: B(la), dy: B(ma), dz: B(na), material: oa || "Material" }; }
function D(ga, ha, ia, ja, ka, la, ma, na, oa) { return { id: ga, nome: ha, forma: "cilindro", eixo: ia, x: B(ja), y: B(ka), z: B(la), raio: B(ma), altura: B(na), material: oa || "Material" }; }
function E(ga, ha, ia, ja, ka, la, ma) {
ma = ma || {};
var na = { id: ga, nome: ha, forma: "revolucao", x: B(ia), y: B(ja), z: B(ka), perfil: la.map(function (oa) { return [B(oa[0]), B(oa[1])]; }), material: ma.mat || "Material" };
if (ma.ex) na.ex = B(ma.ex);
if (ma.ez) na.ez = B(ma.ez);
if (ma.eixo) na.eixo = ma.eixo;
if (ma.fechar) na.fechar = ma.fechar;
return na;
}
var F = "Cinza escuro", G = "Cinza claro", H = "Preto";
function I() {
var ga = "min(Largura; Altura)*0.38", ha = "Profundidade/2 - 0.01";
var ia = [C("gabinete", "Gabinete", "-0.01", "-Altura/2 + 0.03", "-0.005", "Largura - 0.02", "Altura - 0.03", "Profundidade - 0.01"),
C("pe-esq", "Pé (esquerda)", "-Largura*0.35", "-Altura/2", "0", "0.08", "0.03", "Profundidade*0.8", F),
C("pe-dir", "Pé (direita)", "Largura*0.35", "-Altura/2 + 0.015", "0", "0.08", "0.03", "Profundidade*0.8", F),
C("tampa-valvulas", "Tampa das válvulas", "Largura/2 - 0.01", "-Altura*0.4", "0", "0.02", "Altura*0.7", "Profundidade*0.3", F),
D("abertura", "Abertura do ventilador", "z", "0", "0", ha, ga + "*0.96", "0.002", H),
D("hub", "Hub do ventilador", "z", "0", "0", ha, ga + "*0.14", "0.012", F)];
[[1, 0.94], [0.7, 0.66], [0.42, 0.38]].forEach(function (ja, ka) {
ia.push(E("anel-" + (ka + 1), "Anel da grade " + (ka + 1), "0", "0", ha, [[ga + "*" + ja[0], "0"], [ga + "*" + ja[0], "0.01"], [ga + "*" + ja[1], "0.01"], [ga + "*" + ja[1], "0"]], { eixo: "z", fechar: "perfil", mat: F }));
});
ia.push(C("travessa-h", "Travessa horizontal", "0", "-0.004", ha + " + 0.004", ga + "*2", "0.008", "0.008", F));
ia.push(C("travessa-v", "Travessa vertical", "0", "-" + ga, ha + " + 0.004", "0.008", ga + "*2", "0.008", F));
return ia;
}
var J = {
"ra-clim-evap-hiwall": function () {
return [E("corpo", "Corpo", "-Largura/2", "0", "0", [["1", "0"], ["1", "Largura"]], { eixo: "x", ex: "Altura/2", ez: "Profundidade/2" }),
C("placa", "Placa de fixação", "0", "-Altura*0.45", "-Profundidade/2 + 0.01", "Largura*0.96", "Altura*0.9", "0.02", G),
C("saida-ar", "Saída de ar (aleta)", "0", "-Altura/2", "Profundidade*0.2", "Largura*0.88", "Altura*0.16", "Profundidade*0.55", F),
C("visor", "Visor", "Largura*0.3", "Altura*0.08", "Profundidade/2 - 0.005", "0.06", "0.02", "0.01", H)];
},
"ra-clim-evap-pisoteto": function () {
return [C("corpo", "Corpo", "0", "-Altura/2", "-0.01", "Largura", "Altura", "Profundidade - 0.02"),
C("painel", "Painel frontal", "0", "-Altura*0.45", "Profundidade/2 - 0.01", "Largura*0.96", "Altura*0.9", "0.02", G),
C("saida-ar", "Saída de ar", "0", "-Altura*0.425", "Profundidade/2 - 0.01", "Largura*0.8", "Altura*0.25", "0.02", F),
C("visor", "Visor", "Largura*0.38", "Altura*0.2", "Profundidade/2 - 0.01", "0.06", "0.02", "0.02", H)];
},
"ra-clim-evap-cassete": function () {
var ga = "-Altura/2";
return [C("corpo", "Corpo (acima do forro)", "0", "-Altura/2 + 0.036", "0", "Largura*0.9", "Altura - 0.036", "Profundidade*0.9"),
C("painel", "Painel decorativo", "0", "-Altura/2 + 0.006", "0", "Largura", "0.03", "Profundidade"),
C("grade", "Grade de retorno", "0", ga, "0", "Largura*0.5", "0.012", "Profundidade*0.5", F),
C("saida-1", "Saída de ar (frente)", "0", ga, "Profundidade/2 - 0.04", "Largura*0.7", "0.008", "0.03", F),
C("saida-2", "Saída de ar (trás)", "0", ga, "-Profundidade/2 + 0.04", "Largura*0.7", "0.008", "0.03", F),
C("saida-3", "Saída de ar (esquerda)", "-Largura/2 + 0.04", ga, "0", "0.03", "0.008", "Profundidade*0.7", F),
C("saida-4", "Saída de ar (direita)", "Largura/2 - 0.04", ga, "0", "0.03", "0.008", "Profundidade*0.7", F)];
},
"ra-clim-evap-duto": function () {
return [C("corpo", "Corpo", "0", "-Altura/2", "0", "Largura", "Altura", "Profundidade - 0.06", G),
C("colar-insuflamento", "Colar de insuflamento", "0", "-Altura*0.4", "Profundidade/2 - 0.015", "Largura*0.8", "Altura*0.8", "0.03", F),
C("colar-retorno", "Colar de retorno", "0", "-Altura*0.4", "-Profundidade/2 + 0.015", "Largura*0.8", "Altura*0.8", "0.03", F)];
},
"ra-clim-janela": function () {
return [C("corpo", "Corpo", "0", "-Altura/2", "-0.015", "Largura", "Altura", "Profundidade - 0.03"),
C("painel", "Painel frontal", "0", "-Altura/2", "Profundidade/2 - 0.017", "Largura", "Altura", "0.026", G),
C("grade", "Grade de saída", "0", "-Altura*0.3", "Profundidade/2 - 0.006", "Largura*0.7", "Altura*0.4", "0.012", F),
C("visor", "Visor", "Largura*0.35", "Altura*0.3", "Profundidade/2 - 0.006", "0.05", "0.02", "0.012", H)];
},
"ra-clim-condensadora": I,
"ra-clim-condensadora-multi": I,
"ra-clim-suporte-condensadora": function () {
return [C("trilho-esq", "Trilho (esquerda)", "-Largura/2 + 0.025", "-Altura/2", "0", "0.05", "Altura", "Profundidade", F),
C("trilho-dir", "Trilho (direita)", "Largura/2 - 0.025", "-Altura/2", "0", "0.05", "Altura", "Profundidade", F),
C("travessa-frente", "Travessa (frente)", "0", "-Altura/2", "Profundidade/2 - 0.015", "Largura - 0.1", "Altura", "0.03", F),
C("travessa-fundo", "Travessa (fundo)", "0", "-Altura/2", "-Profundidade/2 + 0.015", "Largura - 0.1", "Altura", "0.03", F)];
},
"ra-clim-bomba-dreno": function () {
return [C("corpo", "Corpo", "0", "-Altura/2", "0", "Largura*0.8", "Altura*0.8", "Profundidade"),
D("cabeca", "Cabeça do motor", "y", "-Largura*0.1", "Altura*0.3", "0", "Profundidade*0.3", "Altura*0.2", H),
D("entrada", "Boca de entrada", "x", "-Largura/2", "0", "0", "Profundidade*0.2", "Largura*0.1", F),
D("saida", "Boca de recalque", "x", "Largura*0.4", "Altura/2 - Profundidade*0.15", "0", "Profundidade*0.15", "Largura*0.1", F)];
},
"ra-clim-sifao-dreno": function () {
return [D("copo", "Copo do sifão", "y", "0", "-Altura/2", "0", "Largura/2", "Altura*0.4", "Branco"),
D("tubo", "Tubo de entrada", "y", "0", "-Altura*0.1", "0", "Largura*0.15", "Altura*0.6", "Branco"),
D("porca", "Porca", "y", "0", "-Altura/2 + Altura*0.4", "0", "Largura*0.3", "Altura*0.05", G)];
},
"ra-clim-grelha-difusor": function () {
var ga = [C("moldura-sup", "Moldura (alto)", "0", "Altura/2 - 0.02", "0", "Largura", "0.02", "Profundidade", G),
C("moldura-inf", "Moldura (baixo)", "0", "-Altura/2", "0", "Largura", "0.02", "Profundidade", G),
C("moldura-esq", "Moldura (esquerda)", "-Largura/2 + 0.01", "-Altura/2", "0", "0.02", "Altura", "Profundidade", G),
C("moldura-dir", "Moldura (direita)", "Largura/2 - 0.01", "-Altura/2", "0", "0.02", "Altura", "Profundidade", G)];
["-0.3", "-0.1", "0.1", "0.3"].forEach(function (ha, ia) { ga.push(C("palheta-" + (ia + 1), "Palheta " + (ia + 1), "0", "Altura*(" + ha + ") - 0.004", "0", "Largura - 0.04", "0.008", "Profundidade", G)); });
return ga;
}
};
function K() { return b("HidLouca", "hidlouca.js"); }
function L(ga, ha) {
return function () { return [{ id: "forma", nome: "Forma", forma: "gerada", gerador: ga, x: "0", y: "0", z: "0", p: ha, material: "Material",
env: { x: "0", y: "-Altura/2", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade" } }]; };
}
var M = { L: "Largura", H: "Altura", P: "Profundidade" };
var N = { "ra-clim-evap-hiwall": L("hiwall", M), "ra-clim-evap-cassete": L("cassete", M), "ra-clim-evap-pisoteto": L("pisoteto", M),
"ra-clim-condensadora": L("condensadora", { L: "Largura", H: "Altura", P: "Profundidade", Af: "Afast_linhas" }),
"ra-clim-condensadora-multi": L("condensadora", { L: "Largura", H: "Altura", P: "Profundidade", Af: "Afast_linhas" }) };
function O(ga) {
var ha = K(), ia = N[ga];
if (ia && ha && ha.existe(ia()[0].gerador)) return ia();
return J[ga] ? J[ga]() : null;
}
var P = [
["Fabricante", "texto", "", "Fabricante do produto", "instancia"], ["Linha", "texto", "", "Linha/ficha do catálogo"], ["Codigo", "texto", "", "Código do fabricante (não é código SINAPI)"],
["Descricao_ficha", "texto", "", "Descrição como impressa no catálogo"], ["Link_ficha", "texto", "", "Endereço do fabricante citado na ficha"], ["Arquivo_ficha", "texto", "", "Nome do PDF guardado na biblioteca técnica"],
["Edicao_ficha", "texto", "", "Edição/revisão da ficha"], ["Pagina_ficha", "inteiro", 0, "Página do PDF onde o produto aparece (0 = família genérica, sem ficha)"],
["Capacidade_BTUh", "numero", 0, "Capacidade de resfriamento em Btu/h (0 = não informada); a op do ClimDimensionar a preenche", "instancia"],
["Peso_kg", "numero", 0, "Massa sem embalagem em kg (0 = o catálogo não informa)"], ["Vazao_ar_m3h", "numero", 0, "Vazão de ar máxima em m³/h (0 = não informa)"],
["Disjuntor_A", "numero", 0, "Disjuntor recomendado em A (0 = não informa)"], ["Comprimento_max_m", "numero", 0, "Comprimento máximo da linha frigorígena em m (0 = não informa)"],
["Desnivel_max_m", "numero", 0, "Desnível máximo em m (0 = não informa)"], ["Carga_adicional_g_m", "numero", 0, "Carga adicional de fluido em g/m (0 = não informa)"],
["A_conferir", "simnao", true, "Sim = há cota/posição/DN que o catálogo não dá"], ["Conferir", "texto", "", "Lista do que conferir neste tipo (ver ClimFamilias.avisosDoTipo)"],
["Sistemas_RA", "texto", "", "Sistemas dos conectores (biminst)"]
];
function Q(ga) {
return [["Largura", ga[0], "Largura do corpo (catálogo; reserva se sem produto)"], ["Altura", ga[1], "Altura do corpo"], ["Profundidade", ga[2], "Profundidade do corpo"]];
}
function R(ga) {
var ha = [];
P.forEach(function (ia) { ha.push({ nome: ia[0], tipoDado: ia[1], escopo: ia[4] || "tipo", valor: ia[0] === "Sistemas_RA" ? ga.sistemas.join(",") : ia[2], grupo: m, descricao: ia[3] }); });
Q(p[ga.res]).forEach(function (ia) { ha.push({ nome: ia[0], tipoDado: "comprimento", escopo: "tipo", valor: ia[1], grupo: "Dimensões", descricao: ia[2] }); });
if (ga.conectores.length) {
ha.push({ nome: "Afast_linhas", tipoDado: "comprimento", escopo: "tipo", valor: q, grupo: "Instalação", descricao: "Afastamento entre os conectores das duas linhas (reserva, a conferir)" });
["DN_liquido", "DN_succao", "DN_dreno"].forEach(function (ia) { ha.push({ nome: ia, tipoDado: "numero", escopo: "tipo", valor: 0, grupo: m, descricao: ia.replace("_", " ") + " em mm. 0 = o catálogo não informa; o ClimRede/HidES define" }); });
}
if (ga.id === "ra-clim-suporte-condensadora") ha.push({ nome: "CargaPorMaoFrancesa_kg", tipoDado: "numero", escopo: "instancia", valor: 0, grupo: m, descricao: "Carga de cálculo por mão-francesa (kg), da verificação NBR 16655-1; 0 = não verificada" });
if (ga.id === "ra-clim-grelha-difusor") ha.push({ nome: "Vazao_m3h", tipoDado: "numero", escopo: "instancia", valor: 0, grupo: m, descricao: "Vazão de ar do terminal em m³/h (0 = não definida)" });
ha.push({ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Branco", grupo: "Materiais", descricao: "Material de aparência" });
return ha;
}
function S(ga, ha) { return h(ga.conectores).filter(function (ia) { return ia.sistema === ha; })[0] || null; }
function T(ga, ha, ia) {
var ja = {}, ka = [], la = [], ma = ha.dados || {}, na = ha.dim || {};
var oa = g(ha.codigo); if (ia[oa]) oa = oa + "#" + ha.fabricante; ia[oa] = 1;
function pa(Da, Ea) { var Fa = i(na[Da]); if (Fa != null && Fa > 0) ja[Ea] = j(Fa); else ka.push(Ea + " (padrão de reserva)"); }
pa("largura_mm", "Largura"); pa("altura_mm", "Altura"); pa("profundidade_mm", "Profundidade");
ja.Fabricante = ha.fabricante; ja.Linha = ha.linha; ja.Codigo = ha.codigo; ja.Descricao_ficha = g(ha.descricao);
ja.Link_ficha = ha.fonte.url; ja.Arquivo_ficha = ha.fonte.arquivo; ja.Edicao_ficha = ha.fonte.edicao; ja.Pagina_ficha = ha.fonte.pagina || 0;
var qa = i(ma.capacidadeResfriamento_Btu_h); if (qa != null) ja.Capacidade_BTUh = qa;
var ra = i(ma.pesoEvaporadora_kg), sa = i(ma.pesoCondensadora_kg), ta = i(ma.massaSemEmbalagem_kg), ua = ga.papel === "evaporadora" ? ra : (sa != null ? sa : ta);
if (ua != null) ja.Peso_kg = ua; else ka.push("Peso_kg (o catálogo não informa)");
var va = i(ma.vazaoArMaximaResfriamento_m3_h); if (va != null) ja.Vazao_ar_m3h = va;
var wa = i(ma.disjuntor_A != null ? ma.disjuntor_A : ma.disjuntorRecomendado_A); if (wa != null) ja.Disjuntor_A = wa;
var xa = i(ma.comprimentoMaximoTubulacao_m != null ? ma.comprimentoMaximoTubulacao_m : ma.comprimentoTubosMaximo_m); if (xa != null) ja.Comprimento_max_m = xa;
var ya = i(ma.desnivelMaximo_m); if (ya != null) ja.Desnivel_max_m = ya;
var za = null; Object.keys(ma).forEach(function (Da) { if (/^cargaAdicional_g_por_m/.test(Da) && i(ma[Da]) != null) za = i(ma[Da]); }); if (za != null) ja.Carga_adicional_g_m = za;
var Aa = S(ha, "frigorigeno_liquido"), Ba = S(ha, "frigorigeno_succao"), Ca = S(ha, "dreno");
if (ga.conectores.length) {
if (Aa && i(Aa.dn_mm) != null) ja.DN_liquido = i(Aa.dn_mm); else if (ga.papel) ka.push("DN_liquido (o catálogo não informa)");
if (Ba && i(Ba.dn_mm) != null) ja.DN_succao = i(Ba.dn_mm); else if (ga.papel) ka.push("DN_succao (o catálogo não informa)");
if (Ca && i(Ca.dn_mm) != null) ja.DN_dreno = i(Ca.dn_mm); else if (ga.papel === "evaporadora") ka.push("DN_dreno (o catálogo não informa)");
}
ka.push("posição dos conectores (a conferir no manual)");
la.push(n);
ja.Conferir = ka.join("; "); ja.A_conferir = true;
return { id: oa, nome: ha.fabricante + " " + ha.codigo + " — " + g(ha.descricao).replace(/\s+/g, " ").slice(0, 80), valores: ja, fonte: ha.fonte.arquivo + ", pág. " + ha.fonte.pagina, avisos: la, conferir: ka };
}
function U(ga) {
var ha = ["Largura, Altura e Profundidade (padrão de reserva)", "posição dos conectores (a conferir)"];
if (ga.conectores.length) ha.push("DN_liquido, DN_succao e DN_dreno (0: o ClimRede/HidES define)");
return { id: "t-generico", nome: "Genérico (sem produto no catálogo) — a conferir", valores: { Fabricante: "(sem produto no catálogo)", Conferir: ha.join("; "), A_conferir: true },
fonte: "", avisos: [o, n], conferir: ha };
}
function V(ga) {
var ha = c(), ia = d();
if (!ha || !ia || !ga.papel) return [];
return ha.itens({ dominio: "clim" }).filter(function (ja) {
if (ga.papel === "evaporadora") return ja.tipo === "evaporadora" && ia.tipoDe(ja) === ga.tipoClim;
return ja.tipo === ga.papel;
});
}
function W(ga) {
var ha = {}, ia = V(ga);
var ja = {
id: ga.id, nome: ga.nome, categoria: "equipamento", hospedagem: "livre", pset: l, origem: "HidCatalogo (clim)",
descricao: ga.descricao + " [Gerada do catálogo — não editar à mão; regerar por ClimFamilias.]",
avisos: [n].concat(ia.length ? [] : [o]), sistemas: ga.sistemas.slice(),
parametros: R(ga), tipos: [U(ga)], solidos: JSON.parse(JSON.stringify(O(ga.id) || z(ga.nome))), conectores: JSON.parse(JSON.stringify(ga.conectores)),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: ga.nome }
};
ia.forEach(function (ka) { ja.tipos.push(T(ga, ka, ha)); });
return ja;
}
var X = null;
function Y() { if (!X) X = A.map(W); return X; }
function Z() { X = null; }
function _(ga) { var ha = Y(), ia; for (ia = 0; ia < ha.length; ia++) if (ha[ia].id === ga) return ha[ia]; return null; }
function $(ga) { var ha = _(ga); return ha ? JSON.parse(JSON.stringify(ha)) : null; }
function aa() { return A.map(function (ga) { return ga.id; }); }
function ba(ga, ha) {
var ia = _(ga), ja;
if (!ia) return [];
for (ja = 0; ja < ia.tipos.length; ja++) if (ia.tipos[ja].id === ha) return ia.tipos[ja].avisos.slice();
return [];
}
function ca(ga, ha) {
var ia = _(ga), ja = f();
if (!ia) throw new Error("climfamilias: família \"" + ga + "\" não existe");
if (!ja) throw new Error("climfamilias: js/opformato.js não carregou");
return ja.familiaParaArquivo(ia, ha || { autor: "RA Engenharia", descricao: ia.nome + " — gerada do catálogo de climatização" });
}
function da() { return Y().map(function (ga) { return { id: ga.id, nome: ga.nome, tipos: ga.tipos.length, aConferir: ga.tipos.filter(function (ha) { return ha.conferir.length; }).length }; }); }
function ea(ga) { var ha = e(); return ha ? ha.validar(_(ga)) : { ok: false, erros: ["familia.js não carregou"] }; }
var fa = { VERSAO: 1, PSET: l, ESPECS: A, todas: Y, porId: _, obter: $, ids: aa, avisosDoTipo: ba, paraOpfam: ca, resumo: da, validar: ea, reiniciar: Z, r4: k };
a.ClimFamilias = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
