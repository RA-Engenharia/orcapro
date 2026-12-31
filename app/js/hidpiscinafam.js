/*RA:3b32831c019334c166793ac6b68bc3f4:2193a0cc8a3f4813ccdff4f71505d94a*/
(function (a) {
"use strict";
function b(T) { return Array.isArray(T) ? T : []; }
function c(T, U) { var V = Number(T); return isFinite(V) ? V : U; }
function d(T, U) {
if (a[T]) return a[T];
if (typeof require === "function") { try { return require(U); } catch (V) {} }
return null;
}
function e() { return d("HidPiscinaDados", "./hidpiscinadados.js") || {}; }
var f = "RA_Piscina";
function g(T, U, V, W, X, Y, Z) { var _ = { nome: T, tipoDado: U, escopo: V, valor: W, grupo: X, descricao: Y }; if (Z) _.formula = Z; return _; }
var h = "Dimensões", i = "Produto", j = "Materiais";
function k(T, U, V) { return g(T, "material", "instancia", U, j, V + " (cor da foto do catálogo)"); }
function l() {
return [g("Produto", "texto", "instancia", "", i, "Fabricante e modelo (do catálogo)"), g("Fonte", "texto", "instancia", "", i, "Documento e página do catálogo"),
g("Fonte_forma", "texto", "instancia", "", i, "Página da vista cotada e da foto usadas na forma e na cor"),
g("A_conferir", "simnao", "instancia", false, i, "Alguma cota é proporção de desenho (o catálogo não a imprime)")];
}
function m(T, U, V, W, X, Y, Z, _, $) {
return { id: T, nome: U, categoria: V, hospedagem: "livre", pset: f, origem: "HidPiscina", sistemas: W,
descricao: ($ || U) + " [Gerada por HidPiscinaFam — não editar à mão.]", parametros: l().concat(X),
tipos: [{ id: "t-padrao", nome: "Padrão", valores: {} }], solidos: Y, conectores: Z,
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: _ || U } };
}
function n(T, U, V, W, X, Y, Z, _, $, aa) {
var ba = { id: T, nome: U, forma: "revolucao", eixo: V, x: W, y: X, z: Y, perfil: Z, material: _, segmentos: $ || t.liso };
Object.keys(aa || {}).forEach(function (ca) { ba[ca] = aa[ca]; });
return ba;
}
function o(T, U, V, W, X, Y, Z, _, $, aa) {
var ba = { id: T, nome: U, forma: "cilindro", eixo: V, x: W, y: X, z: Y, raio: Z, altura: _, material: $ };
Object.keys(aa || {}).forEach(function (ca) { ba[ca] = aa[ca]; });
return ba;
}
function p(T, U, V, W, X, Y, Z, _, $, aa) {
var ba = { id: T, nome: U, forma: "caixa", x: V, y: W, z: X, dx: Y, dy: Z, dz: _, material: $ };
Object.keys(aa || {}).forEach(function (ca) { ba[ca] = aa[ca]; });
return ba;
}
function q(T, U, V, W, X, Y, Z, _, $) { return o(T, U, "x", "min(" + V + "; " + V + " + (" + W + "))", X, Y, Z, "abs(" + W + ")", _, $); }
var r = {
filtro: { Diametro: 0.43, Altura: 0.855, Altura_bocas: 0.63, DN: 50 },
bomba: { Comprimento: 0.56, Largura: 0.24, Altura: 0.30, Altura_eixo: 0.17, Comprimento_motor: 0.25, Recalque_x: 0.28, DN: 50 },
casa: { Comprimento: 1.6, Largura: 1.2, Altura: 1.5, Espessura: 0.12, Alcapao: 0.8 },
disp: { Flange: 0.12, Corpo: 0.20, Corpo_produto: 0.05, Saliencia: 0.012, DN: 50 },
skimmer: { Largura: 0.30, Profundidade: 0.45, Altura: 0.55, Boca: 0.15, Tampa: 0.20, DN: 50 },
ralo: { Grelha: 0.22, Altura_total: 0.15, Altura_corpo: 0.12, DN: 50 },
quadro: [0.40, 0.15, 0.50], bombaCalor: [0.95, 0.40, 0.65], coletor: [3.0, 0.5, 0.03], emergencia: [0.12, 0.10, 1.20], acionador: [0.06, 0.06, 0.03],
flangeAsp: 0.14, flangeSuccHidro: 0.20, flangeHidro: 0.11, flangeRef: 0.17, corpoRef: 0.12,
caixaDescarte: { Largura: 0.50, Profundidade: 0.40, Altura: 0.40, Livre: 0.35, Afast: 0.075, DN: 50, DN_saida: 100 },
poco: { Lado: 0.30, Profundidade: 0.35, Saida: 0.40, DN: 32 },
reposicao: { Altura: 0.25, Alcance: 0.50, DN: 25 }
};
var s = 16;
var t = { liso: 24, grande: 32, aleta: 8, cesto: 16 };
function u() {
var T = [
g("Diametro", "comprimento", "instancia", r.filtro.Diametro, h, "Diâmetro do tanque (catálogo: Ø)"),
g("Altura", "comprimento", "instancia", r.filtro.Altura, h, "Altura total com a manopla (catálogo: D)"),
g("Altura_bocas", "comprimento", "instancia", r.filtro.Altura_bocas, h, "Altura das bocas da válvula seletora (catálogo: A)"),
g("DN", "numero", "instancia", r.filtro.DN, "Hidráulica", "DN das conexões (mm, PVC soldável)"),
k("Mat_tanque", "Plástico", "Tanque"), k("Mat_faixa", "Plástico", "Faixa"), k("Mat_valvula", "Plástico", "Válvula seletora, pé e dreno"),
k("Mat_uniao", "Plástico", "Uniões das bocas"), k("Mat_visor", "Acrílico transparente", "Visor de retrolavagem")
];
var U = "(Diametro / 2)", V = "(Altura * 0.035)", W = "(Altura_bocas - DN / 1000 * 0.6)", X = "(" + W + " - " + V + ")";
var Y = "(DN / 1000 * 1.5)", Z = "(DN / 1000 * 1.6)", _ = "(DN / 2000 + 0.004)", $ = "(DN / 2000 + 0.012)", aa = "(DN / 1000 * 0.6)";
function ba(ea) { return V + " + " + X + " * " + ea; }
var ca = [
n("pe", "Pé", "y", "0", "0", "0", [[U + " * 0.55", "0"], [U + " * 0.55", V]], "Mat_valvula", t.liso),
n("tanque", "Tanque", "y", "0", "0", "0", [[U + " * 0.5", V], [U + " * 0.8", ba("0.06")], [U + " * 0.97", ba("0.22")], [U, ba("0.42")], [U + " * 0.97", ba("0.6")],
[U + " * 0.84", ba("0.78")], [U + " * 0.6", ba("0.92")], [Y + " * 1.15", W]], "Mat_tanque", t.grande),
n("faixa", "Faixa com a marca", "y", "0", "0", "0", [[U + " * 0.99", ba("0.3")], [U + " * 1.008", ba("0.3")], [U + " * 1.008", ba("0.4")], [U + " * 0.99", ba("0.4")]], "Mat_faixa", t.grande, { fechar: "perfil" }),
n("valvula", "Válvula seletora", "y", "0", "0", "0", [[Y, W + " - 0.01"], [Y, "Altura_bocas + " + Y + " * 0.6"], [Y + " * 0.85", "Altura_bocas + " + Y + " * 0.9"], [Y + " * 0.45", "Altura_bocas + " + Y]], "Mat_valvula", t.liso),
o("haste", "Haste da manopla", "y", "0", "Altura_bocas + " + Y + " * 0.9", "0", Y + " * 0.2", "max(Altura - 0.03 - Altura_bocas - " + Y + " * 0.9; 0.01)", "Mat_valvula"),
p("manopla", "Manopla", Y + " * 0.6", "Altura - 0.03", "0", Y + " * 1.8", "0.03", Y + " * 0.35", "Mat_valvula"),
o("manometro", "Manômetro", "z", "0", "Altura_bocas + " + Y + " * 0.3", "-" + Y + " - 0.035", "0.025", "0.04", "Branco"),
q("b-entrada", "Boca (da bomba)", "-" + Y + " * 0.9", "-(" + Z + " + " + Y + " * 0.1)", "Altura_bocas", "0", _, "Mat_valvula"),
q("u-entrada", "União (entrada)", "-" + Y + " - " + Z, aa, "Altura_bocas", "0", $, "Mat_uniao"),
q("b-saida", "Boca (retorno)", Y + " * 0.9", Z + " + " + Y + " * 0.1", "Altura_bocas", "0", _, "Mat_valvula"),
q("u-saida", "União (saída)", Y + " + " + Z, "-" + aa, "Altura_bocas", "0", $, "Mat_uniao"),
o("b-descarte", "Boca (descarte)", "z", "0", "Altura_bocas", Y + " * 0.9", _, Z + " + " + Y + " * 0.1", "Mat_valvula"),
o("u-descarte", "União (descarte)", "z", "0", "Altura_bocas", Y + " + " + Z + " - " + aa, $, aa, "Mat_uniao"),
o("visor", "Visor de retrolavagem", "y", "0", "Altura_bocas + " + _, Y + " + " + Z + " * 0.35", _ + " * 0.9", "0.03", "Mat_visor"),
o("dreno", "Dreno (bujão)", "z", "0", ba("0.1"), U + " * 0.78", "0.016", "0.035", "Mat_valvula")
];
var da = [
{ id: "entrada", nome: "Entrada (da bomba)", sistema: "pisc_retorno", dn: "DN", x: "-" + Y + " - " + Z, y: "Altura_bocas", z: "0" },
{ id: "saida", nome: "Saída (retorno à piscina)", sistema: "pisc_retorno", dn: "DN", x: Y + " + " + Z, y: "Altura_bocas", z: "0" },
{ id: "descarte", nome: "Descarte (lavagem/dreno)", sistema: "pisc_dreno", dn: "DN", x: "0", y: "Altura_bocas", z: Y + " + " + Z }
];
return m("hid-pisc-filtro", "Filtro de areia para piscina", "equipamento", ["pisc_retorno", "pisc_dreno"], T, ca, da, "Filtro de areia para piscina com válvula seletora",
"Filtro de areia: tanque com pé, válvula seletora multivias no topo com manômetro, visor de retrolavagem e 3 bocas com união; forma e cor pelo catálogo do fabricante.");
}
function v(T, U, V, W) {
var X = V === "pisc_retorno" ? "pisc_succao" : V;
var Y = [
g("Comprimento", "comprimento", "instancia", r.bomba.Comprimento, h, "Comprimento total com as uniões (catálogo)"),
g("Largura", "comprimento", "instancia", r.bomba.Largura, h, "Largura (catálogo)"),
g("Altura", "comprimento", "instancia", r.bomba.Altura, h, "Altura total com a união do recalque (catálogo)"),
g("Altura_eixo", "comprimento", "instancia", r.bomba.Altura_eixo, h, "Altura do eixo da sucção (catálogo)"),
g("Comprimento_motor", "comprimento", "instancia", r.bomba.Comprimento_motor, h, "Comprimento do motor (catálogo)"),
g("Recalque_x", "comprimento", "instancia", r.bomba.Recalque_x, h, "Do eixo do recalque à ponta da sucção (catálogo)"),
g("DN_succao", "numero", "instancia", r.bomba.DN, "Hidráulica", "DN da sucção (mm)"),
g("DN_recalque", "numero", "instancia", r.bomba.DN, "Hidráulica", "DN do recalque (mm)"),
g("Potencia_cv", "numero", "instancia", 0, "Elétrica", "Potência (cv, catálogo)"),
g("Pre_filtro", "simnao", "instancia", !!W, h, "Tem pré-filtro (pote com cesto e tampa transparente)"),
g("Aletas", "inteiro", "instancia", 0, h, "Aletas de refrigeração do motor (0 = carcaça lisa, como na foto)"),
g("Caixa_ligacao", "simnao", "instancia", !W, h, "Caixa de ligação em cima do motor (foto)"),
k("Mat_corpo", "Plástico", "Carcaça, voluta e pote"), k("Mat_motor", "Plástico", "Motor"), k("Mat_tampa", "Plástico", "Aro da tampa do pré-filtro"),
k("Mat_visor", "Acrílico transparente", "Tampa transparente do pré-filtro"), k("Mat_uniao", "Branco", "Uniões soldáveis")
];
var Z = "(-Comprimento / 2)", _ = "(Comprimento / 2)", $ = "(DN_succao / 1000 * 0.9)", aa = "(DN_recalque / 1000 * 0.9)";
var ba = "(min(Largura * 0.46; Comprimento * 0.15))", ca = "(" + Z + " + " + $ + " + DN_succao / 1000 * 0.4 + " + ba + ")";
var da = "(" + _ + " - Comprimento_motor)", ea = "(min(Largura * 0.4; Altura_eixo * 0.8))", fa = "(min(Largura * 0.48; Altura_eixo * 0.92))";
var ga = "(se(Pre_filtro; " + ca + "; " + Z + " + " + $ + " + 0.02))", ha = "(" + Z + " + Recalque_x)";
var ia = "(" + ea + " * 0.12)", ja = "(" + da + " + 0.01)", ka = "(Comprimento_motor * 0.88 - 0.01)";
var la = [
p("pe-motor", "Pé do motor", "(" + da + " + " + _ + ") / 2", "0", "0", "Comprimento_motor * 0.5", "Altura_eixo - " + ea + " * 0.95", "Largura * 0.7", "Mat_motor"),
p("base-corpo", "Base da carcaça", "(" + ga + " + " + da + ") / 2", "0", "0", da + " - " + ga, "Altura_eixo", "Largura * 0.72", "Mat_corpo"),
o("voluta", "Voluta", "x", ga, "Altura_eixo", "0", fa, da + " - " + ga, "Mat_corpo"),
n("pote", "Pré-filtro (pote)", "y", ca, "0", "0", [[ba + " * 0.92", "0.01"], [ba, "Altura * 0.1"], [ba, "Altura * 0.74"]], "Mat_corpo", t.liso, { visivel: "Pre_filtro" }),
n("aro", "Aro da tampa", "y", ca, "0", "0", [[ba + " * 0.8", "Altura * 0.74"], [ba + " * 1.1", "Altura * 0.74"], [ba + " * 1.1", "Altura * 0.84"], [ba + " * 0.8", "Altura * 0.84"]], "Mat_tampa", t.liso, { fechar: "perfil", visivel: "Pre_filtro" }),
n("visor", "Tampa transparente (visor)", "y", ca, "0", "0", [[ba + " * 0.8", "Altura * 0.79"], [ba + " * 0.8", "Altura * 0.835"]], "Mat_visor", t.liso, { visivel: "Pre_filtro" }),
n("cesto", "Cesto do pré-filtro", "y", ca, "0", "0", [[ba + " * 0.6", "Altura * 0.74"], [ba + " * 0.7", "Altura * 0.74"], [ba + " * 0.7", "Altura * 0.785"], [ba + " * 0.6", "Altura * 0.785"]], "Branco", t.cesto, { fechar: "perfil", visivel: "Pre_filtro" }),
q("b-succao", "Bocal de sucção", Z + " + " + $, "se(Pre_filtro; " + ca + " - " + ba + " * 0.8; " + ga + " + 0.01) - (" + Z + " + " + $ + ")", "Altura_eixo", "0", "DN_succao / 2000 + 0.006", "Mat_corpo"),
q("u-succao", "União da sucção", Z, $, "Altura_eixo", "0", "DN_succao / 2000 + 0.014", "Mat_uniao"),
o("b-recalque", "Bocal de recalque", "y", ha, "Altura_eixo", "0", "DN_recalque / 2000 + 0.006", "Altura - " + aa + " - Altura_eixo", "Mat_corpo"),
o("u-recalque", "União do recalque", "y", ha, "Altura - " + aa, "0", "DN_recalque / 2000 + 0.014", aa, "Mat_uniao"),
o("flange", "Flange (intermediária)", "x", da + " - 0.01", "Altura_eixo", "0", "min(Largura * 0.5; Altura_eixo * 0.98)", "0.02", "Mat_corpo"),
o("motor", "Motor", "x", ja, "Altura_eixo", "0", ea, ka, "Mat_motor"),
n("ventilador", "Tampa do ventilador", "x", ja + " + " + ka, "Altura_eixo", "0", [[ea + " * 0.96", "0"], [ea + " * 0.82", "Comprimento_motor * 0.12 - 0.002"]], "Mat_motor", t.liso),
p("caixa-ligacao", "Caixa de ligação", ja + " + " + ka + " * 0.45", "Altura_eixo + " + ea + " * 0.85", "0", ka + " * 0.3", ea + " * 0.4", "Largura * 0.32", "Mat_motor", { visivel: "Caixa_ligacao" })
];
for (var ma = 0; ma < s; ma++) {
var na = "(2 * pi() * " + ma + " / max(Aletas; 1))", oa = "(" + ea + " + " + ia + " / 2)";
la.push(n("aleta" + ma, "Aleta do motor", "x", ja + " + " + ka + " * 0.06", "Altura_eixo + " + oa + " * cos(" + na + ")", oa + " * sen(" + na + ")",
[[ia + " / 2", "0"], [ia + " / 2", ka + " * 0.88"]], "Mat_motor", t.aleta, { visivel: "Aletas > " + ma + " e cos(" + na + ") > -0.6" }));
}
var pa = [
{ id: "succao", nome: W ? "Sucção (pré-filtro)" : "Sucção", sistema: X, dn: "DN_succao", x: Z, y: "Altura_eixo", z: "0" },
{ id: "recalque", nome: "Recalque", sistema: V, dn: "DN_recalque", x: ha, y: "Altura", z: "0" }
];
return m(T, U, "equipamento", [X, V], Y, la, pa, U,
U + " — carcaça" + (W ? ", pré-filtro com tampa transparente" : "") + ", voluta, motor e uniões; forma e cor pelo catálogo do fabricante.");
}
function w() {
var T = [
g("Comprimento", "comprimento", "instancia", r.casa.Comprimento, h, "Comprimento interno (pelos equipamentos)"),
g("Largura", "comprimento", "instancia", r.casa.Largura, h, "Largura interna"),
g("Altura", "comprimento", "instancia", r.casa.Altura, h, "Pé-direito interno"),
g("Espessura", "comprimento", "tipo", r.casa.Espessura, "Estrutura (reserva)", "Parede/laje — GEOMETRIA DE RESERVA (o cálculo estrutural define)"),
g("Alcapao", "comprimento", "instancia", r.casa.Alcapao, h, "Lado do alçapão de acesso"),
g("Mostrar_tampa", "simnao", "instancia", true, h, "Mostra a laje de cobertura (desligue para ver os equipamentos no 3D)")
];
var U = "Comprimento + 2 * Espessura", V = "Largura + 2 * Espessura";
var W = [
p("piso", "Piso", "0", "-Espessura", "0", U, "Espessura", V, "Concreto"),
p("p1", "Parede", "-(Comprimento + Espessura) / 2", "0", "0", "Espessura", "Altura", V, "Concreto"),
p("p2", "Parede", "(Comprimento + Espessura) / 2", "0", "0", "Espessura", "Altura", V, "Concreto"),
p("p3", "Parede", "0", "0", "-(Largura + Espessura) / 2", "Comprimento", "Altura", "Espessura", "Concreto"),
p("p4", "Parede", "0", "0", "(Largura + Espessura) / 2", "Comprimento", "Altura", "Espessura", "Concreto"),
p("laje", "Laje (fora do alçapão)", "Alcapao / 2", "Altura", "0", U + " - Alcapao", "Espessura", V, "Concreto", { visivel: "Mostrar_tampa" }),
p("laje2", "Laje (ao lado do alçapão)", "-(" + U + ") / 2 + Alcapao / 2", "Altura", "Alcapao / 2", "Alcapao", "Espessura", V + " - Alcapao", "Concreto", { visivel: "Mostrar_tampa" }),
p("tampa", "Tampa do alçapão", "-(" + U + ") / 2 + Alcapao / 2", "Altura + Espessura", "-(" + V + ") / 2 + Alcapao / 2", "Alcapao * 0.96", "0.02", "Alcapao * 0.96", "Alumínio", { visivel: "Mostrar_tampa" }),
p("puxador", "Puxador da tampa", "-(" + U + ") / 2 + Alcapao / 2", "Altura + Espessura + 0.02", "-(" + V + ") / 2 + Alcapao * 0.85", "Alcapao * 0.25", "0.02", "0.02", "Alumínio", { visivel: "Mostrar_tampa" }),
o("ralo", "Ralo do piso (drenagem)", "y", "Comprimento / 2 - 0.15", "0", "Largura / 2 - 0.15", "0.05", "0.01", "Metal"),
p("esc1", "Escada (degrau)", "-Comprimento / 2 + Alcapao / 2", "Altura * 0.33", "-Largura / 2 + 0.06", "Alcapao * 0.5", "0.03", "0.03", "Metal"),
p("esc2", "Escada (degrau)", "-Comprimento / 2 + Alcapao / 2", "Altura * 0.66", "-Largura / 2 + 0.06", "Alcapao * 0.5", "0.03", "0.03", "Metal")
];
var X = m("hid-pisc-casa-maquinas", "Casa de máquinas da piscina", "generico", [], T, W, [], "Casa de máquinas da piscina (concreto)", "Casa de máquinas enterrada/semienterrada: piso com ralo, paredes, laje com alçapão, tampa e escada; o tamanho vem dos equipamentos com o espaço de manutenção.");
X.servicos = [
{ id: "escavacao", descricao: "Escavação da casa de máquinas", unidade: "m3", quantidade: "(" + U + ") * (" + V + ") * (Altura + 2 * Espessura)" },
{ id: "concreto", descricao: "Concreto do casco", unidade: "m3", quantidade: "(" + U + ") * (" + V + ") * (Altura + 2 * Espessura) - Comprimento * Largura * Altura - Alcapao * Alcapao * Espessura" }
];
return X;
}
function x(T, U, V, W) {
W = W || {};
var X = [
g("Flange", "comprimento", "instancia", W.flange || r.disp.Flange, h, "Diâmetro do espelho (catálogo)"),
g("Corpo", "comprimento", "instancia", W.corpo || r.disp.Corpo, h, "Da face da parede à ligação (espessura da parede + encaixe)"),
g("Corpo_produto", "comprimento", "instancia", r.disp.Corpo_produto, h, "Corpo do produto atrás do espelho (catálogo)"),
g("Saliencia", "comprimento", "instancia", W.saliencia || r.disp.Saliencia, h, "Quanto o espelho sai da parede (catálogo)"),
g("DN", "numero", "instancia", W.dn || r.disp.DN, "Hidráulica", "DN da ligação (mm)"),
k("Mat_espelho", W.matEspelho || "Plástico", "Espelho/aro"), k("Mat_miolo", W.matMiolo || "Plástico", "Miolo (bico, tampa, grelha ou lente)")
];
var Y = "(Flange / 2)";
var Z = [
n("espelho", "Espelho", "z", "0", "0", "0", [[Y, "0"], [Y + " * 0.96", "Saliencia * 0.6"], [Y + " * 0.8", "Saliencia"], [Y + " * 0.6", "Saliencia"]], "Mat_espelho", t.grande),
o("corpo", "Corpo do produto", "z", "0", "0", "-Corpo_produto", Y + " * 0.75", "Corpo_produto", "Mat_espelho"),
o("tubo", "Encaixe no tubo", "z", "0", "0", "-Corpo", "DN / 2000 + 0.004", "max(Corpo - Corpo_produto; 0.01)", "PVC")
];
if (W.bico) Z.push(n("bico", "Bico direcional", "z", "0", "0", "Saliencia * 0.5", [[Y + " * 0.45", "0"], [Y + " * 0.42", "Saliencia * 0.9"], [Y + " * 0.2", "Saliencia * 1.3"]], "Mat_miolo", t.liso));
if (W.tampa) {
Z.push(o("tampa", "Tampa (fechamento automático)", "z", "0", "0", "Saliencia * 0.5", Y + " * 0.6", "Saliencia * 0.6", "Mat_miolo"));
Z.push(p("fenda", "Fenda da tampa", "0", "-" + Y + " * 0.06", "Saliencia * 1.1", Y + " * 1.1", Y + " * 0.12", "0.004", "Mat_espelho"));
}
if (W.grade) {
Z.push(o("grade", "Grelha antiaprisionamento", "z", "0", "0", "Saliencia * 0.5", Y + " * 0.62", "Saliencia * 0.6", "Mat_miolo"));
for (var _ = -2; _ <= 2; _++) Z.push(p("barra" + (_ + 2), "Barra da grelha", "0", "(" + _ + ") * " + Y + " * 0.2 - 0.003", "Saliencia * 1.1", Y + " * 1.1", "0.006", "0.004", "Mat_espelho"));
}
if (W.luz) Z.push(n("lente", "Lente", "z", "0", "0", "Saliencia * 0.6", [[Y + " * 0.62", "0"], [Y + " * 0.5", "Saliencia * 0.5"], [Y + " * 0.2", "Saliencia * 0.7"]], "Mat_miolo", t.liso));
var $ = V ? [{ id: "ligacao", nome: "Ligação", sistema: V, dn: "DN", x: "0", y: "0", z: "-Corpo" }] : [];
return m(T, U, W.cat || "equipamento", V ? [V] : [], X, Z, $, U, (W.desc || U) + " Forma e cor pelo catálogo do fabricante.");
}
function y() {
var T = [
g("Largura", "comprimento", "instancia", r.skimmer.Largura, h, "Largura do corpo (catálogo)"),
g("Profundidade", "comprimento", "instancia", r.skimmer.Profundidade, h, "Profundidade do corpo (catálogo)"),
g("Altura", "comprimento", "instancia", r.skimmer.Altura, h, "Altura do corpo até o deck (catálogo)"),
g("Boca", "comprimento", "instancia", r.skimmer.Boca, h, "Altura da boca (proporção de desenho se o catálogo não imprime)"),
g("Tampa", "comprimento", "instancia", r.skimmer.Tampa, h, "Diâmetro da tampa (catálogo)"),
g("DN", "numero", "instancia", r.skimmer.DN, "Hidráulica", "DN da ligação (mm)"),
k("Mat_corpo", "Plástico", "Corpo")
];
var U = "(-Profundidade / 2 - 0.02)", V = "(-Profundidade + Tampa / 2 + 0.01)";
var W = [
p("corpo", "Corpo", "0", "-Altura + Boca", U + " + 0.03", "Largura * 0.85", "Altura - Boca * 0.3", "Profundidade - 0.06", "Mat_corpo"),
p("moldura-sup", "Moldura da boca", "0", "Boca / 2", "-0.01", "Largura", "Boca * 0.15", "0.03", "Mat_corpo"),
p("moldura-inf", "Moldura da boca", "0", "-Boca / 2 - Boca * 0.15", "-0.01", "Largura", "Boca * 0.15", "0.03", "Mat_corpo"),
p("moldura-e", "Moldura da boca", "-Largura / 2 + Largura * 0.06", "-Boca / 2", "-0.01", "Largura * 0.12", "Boca", "0.03", "Mat_corpo"),
p("moldura-d", "Moldura da boca", "Largura / 2 - Largura * 0.06", "-Boca / 2", "-0.01", "Largura * 0.12", "Boca", "0.03", "Mat_corpo"),
p("portinhola", "Portinhola flutuante", "0", "-Boca / 2", "-0.04", "Largura * 0.74", "Boca * 0.8", "0.006", "Mat_corpo"),
o("torre", "Torre da tampa", "y", "0", "-Boca * 0.2", V, "Tampa / 2 + 0.01", "Boca * 1.2", "Mat_corpo"),
o("tampa", "Tampa no deck", "y", "0", "Boca", V, "Tampa / 2", "0.012", "Mat_corpo"),
o("saida", "Saída de sucção", "y", "0", "-Altura + Boca - 0.1", U, "DN / 2000", "0.1", "PVC"),
o("saida2", "Saída do esgoto/nível", "y", "Largura * 0.25", "-Altura + Boca - 0.06", U, "0.012", "0.06", "PVC")
];
var X = [{ id: "ligacao", nome: "Saída (sucção)", sistema: "pisc_succao", dn: "DN", x: "0", y: "-Altura + Boca - 0.1", z: U }];
return m("hid-pisc-skimmer", "Coadeira (skimmer)", "equipamento", ["pisc_succao"], T, W, X, "Coadeira (skimmer) com barragem flutuante e cesto", "Coadeira de superfície: boca na linha d'água com portinhola flutuante, torre com tampa no deck, saída de sucção embaixo; forma e cor pelo catálogo do fabricante.");
}
function z() {
var T = [
g("Grelha", "comprimento", "instancia", r.ralo.Grelha, h, "Diâmetro da grelha (catálogo)"),
g("Altura_total", "comprimento", "instancia", r.ralo.Altura_total, h, "Altura total (catálogo)"),
g("Altura_corpo", "comprimento", "instancia", r.ralo.Altura_corpo, h, "Corpo sob a grelha (catálogo)"),
g("DN", "numero", "instancia", r.ralo.DN, "Hidráulica", "DN da saída (mm)"),
k("Mat_grelha", "Plástico", "Grelha"), k("Mat_corpo", "Plástico", "Corpo e conexão")
];
var U = "(Grelha / 2)", V = "(Altura_total - Altura_corpo)", W = "(Grelha * 0.32)";
var X = [
n("grelha", "Grelha antiaprisionamento", "y", "0", "0", "0", [[U, "0"], [U + " * 0.92", V + " * 0.25"], [U + " * 0.5", V + " * 0.8"], [U + " * 0.15", V]], "Mat_grelha", t.grande),
o("corpo", "Corpo", "y", "0", "-Altura_corpo", "0", W, "Altura_corpo", "Mat_corpo"),
o("saida", "Saída lateral", "x", W, "-Altura_corpo + DN / 2000 + 0.01", "0", "DN / 2000 + 0.004", "0.08", "Mat_corpo")
];
for (var Y = 0; Y < 4; Y++) X.push(p("raio" + Y, "Nervura da grelha", "0", V + " * 0.3", "0", Y % 2 ? "0.006" : U + " * 1.6", "0.006", Y % 2 ? U + " * 1.6" : "0.006", "Mat_grelha", { rot: String(Y * 45) }));
var Z = [{ id: "ligacao", nome: "Saída (sucção)", sistema: "pisc_succao", dn: "DN", x: W + " + 0.08", y: "-Altura_corpo + DN / 2000 + 0.01", z: "0" }];
return m("hid-pisc-ralo", "Ralo de fundo antiaprisionamento", "equipamento", ["pisc_succao"], T, X, Z, "Ralo de fundo com grelha antiaprisionamento", "Ralo de fundo (dreno) com grelha antiaprisionamento abaulada; corpo e saída lateral sob o piso do tanque; forma e cor pelo catálogo do fabricante.");
}
function A() {
var T = [g("DN", "numero", "instancia", r.disp.DN, "Hidráulica", "DN (mm)"), g("Sistema", "texto", "instancia", "pisc_succao", "Hidráulica", "Sistema da linha")];
var U = "(DN / 1000)";
var V = [
n("corpo", "Corpo (esfera)", "x", "-" + U + " * 0.75", "0", "0", [[U + " * 0.55", "0"], [U + " * 0.75", U + " * 0.35"], [U + " * 0.75", U + " * 1.15"], [U + " * 0.55", U + " * 1.5"]], "PVC", t.liso),
o("bolsa-a", "Bolsa", "x", "-" + U + " * 1.35", "0", "0", U + " * 0.62", U + " * 0.62", "PVC"),
o("bolsa-b", "Bolsa", "x", U + " * 0.73", "0", "0", U + " * 0.62", U + " * 0.62", "PVC"),
o("haste", "Haste", "y", "0", U + " * 0.7", "0", U + " * 0.15", U + " * 0.25", "PVC"),
o("volante", "Volante", "y", "0", U + " * 0.95", "0", U + " * 0.85", U + " * 0.22", "PVC")
];
return m("hid-pisc-registro", "Registro de esfera (piscina)", "acessorio_tubo", ["pisc_succao", "pisc_retorno", "pisc_hidro", "pisc_aquec", "pisc_dreno", "pisc_reposicao"], T, V, [], "Registro de esfera de PVC soldável", "Registro de esfera de PVC soldável com volante (um por linha no barrilete): regra da RA — registro de PVC em tubo plástico.");
}
function B() {
var T = [g("DN", "numero", "instancia", r.disp.DN, "Hidráulica", "DN (mm)")];
var U = "(DN / 1000)";
var V = [
o("corpo", "Tê", "x", "-" + U + " * 1.2", "0", "0", "DN / 2000 + 0.006", U + " * 2.4", "PVC"),
o("ramal", "Saída lateral", "z", "0", "0", "0", "DN / 2000 + 0.006", U + " * 1.2", "PVC"),
n("registro", "Registro de esfera", "z", "0", "0", U + " * 0.35", [[U + " * 0.5", "0"], [U + " * 0.65", U + " * 0.25"], [U + " * 0.65", U + " * 0.55"], [U + " * 0.5", U + " * 0.75"]], "PVC", t.liso),
o("volante", "Volante", "y", "0", U + " * 0.6", U + " * 0.7", U + " * 0.7", U + " * 0.2", "PVC")
];
var W = [
{ id: "a", nome: "Retorno (montante)", sistema: "pisc_retorno", dn: "DN", x: "-" + U + " * 1.2", y: "0", z: "0" },
{ id: "b", nome: "Retorno (jusante)", sistema: "pisc_retorno", dn: "DN", x: U + " * 1.2", y: "0", z: "0" },
{ id: "c", nome: "Aquecimento", sistema: "pisc_aquec", dn: "DN", x: "0", y: "0", z: U + " * 1.2" }
];
return m("hid-pisc-derivacao", "Derivação do aquecimento (tê com registro)", "acessorio_tubo", ["pisc_retorno", "pisc_aquec"], T, V, W, "Tê de PVC soldável com registro de esfera (derivação do aquecimento)", "Derivação do retorno para o aquecedor: tê com registro de esfera de PVC na saída lateral; o by-pass fica entre a derivação de ida e a de volta.");
}
function C(T, U, V, W, X, Y, Z, _, $) {
var aa = [g("Largura", "comprimento", "instancia", X[0], h, "Largura (catálogo)"), g("Profundidade", "comprimento", "instancia", X[1], h, "Profundidade (catálogo)"),
g("Altura", "comprimento", "instancia", X[2], h, "Altura (catálogo)"), g("DN", "numero", "instancia", r.disp.DN, "Hidráulica", "DN das ligações (mm)"), k("Mat_corpo", $ || "Metal pintado", "Corpo")];
var ba = [p("corpo", "Corpo", "0", "0", "0", "Largura", "Altura", "Profundidade", "Mat_corpo")].concat(Y || []);
return m(T, U, V, W, aa, ba, Z || [], U, _ || U);
}
function D() {
var T = C("hid-pisc-coletor", "Coletor solar de piscina", "equipamento", ["pisc_aquec"], r.coletor, [], [], "Placa coletora de piscina (polipropileno), em série/paralelo no telhado.", "Plástico");
T.solidos = [
p("placa", "Placa de tubos", "0", "0", "0", "Largura - DN / 1000 * 2.4", "Altura * 0.6", "Profundidade", "Mat_corpo"),
o("coletor-a", "Coletor (cabeceira)", "z", "-Largura / 2 + DN / 2000 + 0.004", "Altura * 0.5", "-Profundidade / 2 - DN / 1000", "DN / 2000 + 0.004", "Profundidade + DN / 500", "Mat_corpo"),
o("coletor-b", "Coletor (cabeceira)", "z", "Largura / 2 - DN / 2000 - 0.004", "Altura * 0.5", "-Profundidade / 2 - DN / 1000", "DN / 2000 + 0.004", "Profundidade + DN / 500", "Mat_corpo")
];
for (var U = 1; U <= 7; U++) T.solidos.push(p("sulco" + U, "Sulco", "0", "Altura * 0.6", "-Profundidade / 2 + Profundidade * " + (U / 8), "Largura - DN / 1000 * 2.6", "Altura * 0.08", "Profundidade * 0.025", "Mat_corpo"));
T.conectores = [{ id: "entrada", nome: "Entrada", sistema: "pisc_aquec", dn: "DN", x: "-Largura / 2", y: "Altura / 2", z: "0" }, { id: "saida", nome: "Saída", sistema: "pisc_aquec", dn: "DN", x: "Largura / 2", y: "Altura / 2", z: "0" }];
return T;
}
function E(T, U, V) {
var W = r.caixaDescarte;
var X = [g("Largura", "comprimento", "instancia", W.Largura, h, "Largura interna da caixa"), g("Profundidade", "comprimento", "instancia", W.Profundidade, h, "Profundidade (em planta)"),
g("Altura", "comprimento", "instancia", W.Altura, h, "Altura da caixa (do topo ao fundo)"),
g("Livre", "comprimento", "instancia", W.Livre, h, "Separação livre: da boca das chegadas ao topo da caixa (nível de transbordamento)"),
g("Afast_chegada", "comprimento", "instancia", W.Afast, h, "Meia distância entre as duas chegadas"),
g("DN", "numero", "instancia", W.DN, "Hidráulica", "DN das chegadas (mm)"), g("DN_saida", "numero", "instancia", W.DN_saida, "Hidráulica", "DN da saída (mm)"), k("Mat_corpo", "Concreto", "Caixa")];
var Y = [
p("fundo", "Fundo da caixa", "0", "-Altura - 0.05", "0", "Largura + 0.1", "0.05", "Profundidade + 0.1", "Mat_corpo"),
p("pa", "Parede", "-(Largura + 0.05) / 2", "-Altura", "0", "0.05", "Altura", "Profundidade + 0.1", "Mat_corpo"),
p("pb", "Parede", "(Largura + 0.05) / 2", "-Altura", "0", "0.05", "Altura", "Profundidade + 0.1", "Mat_corpo"),
p("pc", "Parede", "0", "-Altura", "-(Profundidade + 0.05) / 2", "Largura", "Altura", "0.05", "Mat_corpo"),
p("pd", "Parede", "0", "-Altura", "(Profundidade + 0.05) / 2", "Largura", "Altura", "0.05", "Mat_corpo"),
p("grelha", "Grelha (recebe a descarga livre)", "0", "-0.02", "0", "Largura", "0.02", "Profundidade", "Metal"),
o("bica-a", "Boca da chegada do descarte (aberta)", "y", "Afast_chegada", "Livre", "0", "DN / 2000 + 0.006", "0.04", "PVC"),
o("bica-b", "Boca da chegada da drenagem (aberta)", "y", "-Afast_chegada", "Livre", "0", "DN / 2000 + 0.006", "0.04", "PVC")
];
var Z = [
{ id: "chegada", nome: "Chegada do descarte do filtro (descarga livre)", sistema: "pisc_dreno", dn: "DN", x: "Afast_chegada", y: "Livre", z: "0" },
{ id: "chegada_dreno", nome: "Chegada da drenagem da casa de máquinas (descarga livre)", sistema: "pisc_dreno", dn: "DN", x: "-Afast_chegada", y: "Livre", z: "0" },
{ id: "saida", nome: "Saída para a rede " + V, sistema: T, dn: "DN_saida", x: "0", y: "-Altura + DN_saida / 2000 + 0.05", z: "Profundidade / 2" }
];
return m("hid-pisc-caixa-descarte" + U, "Caixa receptora do descarte da piscina (descarga livre, rede " + V + ")", "equipamento", ["pisc_dreno", T], X, Y, Z,
"Caixa receptora de alvenaria/concreto com grelha (descarte do filtro e drenagem da casa de máquinas)",
"Caixa receptora do descarte do filtro (lavagem e esvaziamento) e da drenagem da casa de máquinas: as chegadas terminam ABERTAS acima do topo (descarga livre, NBR 10339 5.4.4.14 a) e a saída vai à rede " + V + ".");
}
function F() {
var T = r.poco;
var U = [g("Lado", "comprimento", "instancia", T.Lado, h, "Lado do poço (grelha)"), g("Profundidade", "comprimento", "instancia", T.Profundidade, h, "Profundidade do poço abaixo do piso"),
g("Saida", "comprimento", "instancia", T.Saida, h, "Altura da saída do recalque acima do piso"), g("DN", "numero", "instancia", T.DN, "Hidráulica", "DN do recalque (mm)"),
k("Mat_corpo", "Concreto", "Poço")];
var V = [
p("poco", "Poço de drenagem", "0", "-Profundidade", "0", "Lado + 0.08", "Profundidade", "Lado + 0.08", "Mat_corpo"),
p("grelha", "Grelha do piso", "0", "-0.01", "0", "Lado", "0.012", "Lado", "Metal"),
o("bomba", "Bomba submersível de drenagem (com boia)", "y", "0", "-Profundidade + 0.01", "0", "Lado * 0.3", "Profundidade * 0.7", "Equipamento preto"),
o("recalque", "Recalque da bomba de drenagem", "y", "0", "-Profundidade * 0.3", "0", "DN / 2000 + 0.003", "Saida + Profundidade * 0.3", "PVC"),
o("retencao", "Válvula de retenção", "y", "0", "Saida * 0.45", "0", "DN / 2000 + 0.012", "DN / 1000 * 2", "PVC")
];
var W = [{ id: "recalque", nome: "Recalque da drenagem", sistema: "pisc_dreno", dn: "DN", x: "0", y: "Saida", z: "0" }];
return m("hid-pisc-poco-drenagem", "Poço de drenagem da casa de máquinas (bomba submersível)", "equipamento", ["pisc_dreno"], U, V, W,
"Poço de drenagem com grelha, bomba submersível com boia e válvula de retenção",
"Drenagem do piso da casa de máquinas: grelha, poço com bomba submersível automática (boia) e recalque com válvula de retenção até a caixa receptora (descarga livre).");
}
function G() {
var T = r.reposicao;
var U = [g("Altura", "comprimento", "instancia", T.Altura, h, "Altura da boca acima do deck (a separação livre da norma + folga)"),
g("Alcance", "comprimento", "instancia", T.Alcance, h, "Da base à boca (passa sobre a borda)"), g("DN", "numero", "instancia", T.DN, "Hidráulica", "DN da ligação (mm)"),
k("Mat_corpo", "Inox", "Bica")];
var V = "(DN / 2000 + 0.004)";
var W = [
o("coluna", "Coluna da bica", "y", "0", "0", "0", V, "Altura + 0.06", "Mat_corpo"),
o("braco", "Braço da bica", "z", "0", "Altura + 0.06", "0", V, "Alcance", "Mat_corpo"),
o("boca", "Boca (descarga livre)", "y", "0", "Altura", "Alcance", V, "0.06", "Mat_corpo"),
o("registro", "Registro de esfera", "y", "0", "0.08", "0", V + " * 1.8", "DN / 1000 * 2", "Mat_corpo"),
o("volante", "Volante", "x", "0", "0.08 + DN / 1000", "0", "DN / 1000 * 0.6", "DN / 1000 * 1.5", "Mat_corpo")
];
var X = [{ id: "entrada", nome: "Entrada da água potável", sistema: "pisc_reposicao", dn: "DN", x: "0", y: "0", z: "0" }];
return m("hid-pisc-reposicao", "Ponto de reposição de água (bica de descarga livre)", "equipamento", ["pisc_reposicao"], U, W, X,
"Bica de reposição com registro (descarga livre acima da borda)",
"Reposição de água potável da piscina: bica na borda com registro, a boca acima do nível de transbordamento (separação livre — NBR 10818 4.2.2), sem ligação direta da rede potável com a água do tanque.");
}
var H = null;
function I() {
if (H) return H;
H = [
u(),
v("hid-pisc-bomba", "Motobomba autoescorvante com pré-filtro", "pisc_retorno", true),
v("hid-pisc-bomba-hidro", "Motobomba da hidromassagem", "pisc_hidro", false),
v("hid-pisc-bomba-aquec", "Motobomba do aquecimento solar", "pisc_aquec", true),
w(), y(), z(), A(), B(),
E("pluvial", "", "pluvial"), E("esgoto", "-esgoto", "de esgoto"), F(), G(),
x("hid-pisc-retorno", "Dispositivo de retorno", "pisc_retorno", { bico: true, desc: "Bocal de retorno com bico direcional (regula a vazão)." }),
x("hid-pisc-aspiracao", "Dispositivo de aspiração", "pisc_succao", { tampa: true, flange: r.flangeAsp, desc: "Dispositivo de aspiração com tampa de fechamento automático (NBR 10339 5.4.4.12.3 d)." }),
x("hid-pisc-succao-hidro", "Sucção de parede da hidro (grelha antiaprisionamento)", "pisc_hidro", { flange: r.flangeSuccHidro, grade: true, desc: "Sucção de parede da hidromassagem com grelha antiaprisionamento (em par, interligada)." }),
x("hid-pisc-hidro", "Bocal de hidromassagem", "pisc_hidro", { bico: true, flange: r.flangeHidro, desc: "Bocal de hidromassagem (água + ar)." }),
x("hid-pisc-refletor", "Refletor subaquático (LED)", null, { luz: true, flange: r.flangeRef, corpo: r.corpoRef, cat: "luminaria", matEspelho: "Inox", matMiolo: "Acrílico transparente",
desc: "Refletor subaquático em nicho; alimentação em extrabaixa tensão pelo quadro de comando (NBR 5410)." }),
C("hid-pisc-quadro", "Quadro de comando da piscina", "equipamento_eletrico", [], r.quadro, [p("porta", "Porta", "0", "Altura * 0.05", "Profundidade / 2", "Largura * 0.9", "Altura * 0.9", "0.005", "Plástico"),
p("puxador", "Fecho", "Largura * 0.35", "Altura * 0.45", "Profundidade / 2 + 0.005", "0.015", "Altura * 0.1", "0.012", "Equipamento preto")], [],
"Quadro de comando (contator, relé, timer, disjuntores, DR) da filtração, hidro, iluminação e aquecimento — sem produto de catálogo: caixa de reserva."),
C("hid-pisc-bomba-calor", "Bomba de calor para piscina", "equipamento", ["pisc_aquec"], r.bombaCalor,
[o("grade", "Ventilador", "z", "0", "Altura * 0.5", "Profundidade / 2", "Altura * 0.33", "0.01", "Equipamento preto")],
[{ id: "entrada", nome: "Entrada", sistema: "pisc_aquec", dn: "DN", x: "-Largura / 2", y: "Altura * 0.2", z: "0" }, { id: "saida", nome: "Saída", sistema: "pisc_aquec", dn: "DN", x: "-Largura / 2", y: "Altura * 0.35", z: "0" }],
"Bomba de calor (aquecimento) na derivação do retorno, com by-pass e registros.", "Branco"),
D(),
C("hid-pisc-emergencia", "Botão de parada de emergência", "dispositivo_eletrico", [], r.emergencia, [o("botao", "Botão", "z", "0", "Altura - 0.08", "Profundidade / 2", "0.03", "0.02", "Vermelho")], [], "Botão de parada de emergência do sistema de circulação (NBR 10339 5.4.4.13), em pedestal, a ≥ 2 m da borda.", "Inox"),
C("hid-pisc-acionador", "Acionador pneumático da hidro", "dispositivo_eletrico", [], r.acionador, [], [], "Botão pneumático na borda que liga a bomba da hidromassagem (sem eletricidade junto à água).", "Inox")
];
H.forEach(L);
return H;
}
var J = { esq: [-1, 0, 0], dir: [1, 0, 0], cima: [0, 1, 0], piso: [0, -1, 0], frente: [0, 0, 1], parede: [0, 0, -1] };
var K = {
"hid-pisc-filtro": { entrada: ["entrada", "esq"], saida: ["saida", "dir"], descarte: ["saida", "frente"] },
"hid-pisc-bomba": { succao: ["succao", "esq"], recalque: ["recalque", "cima"] },
"hid-pisc-bomba-hidro": { succao: ["succao", "esq"], recalque: ["recalque", "cima"] },
"hid-pisc-bomba-aquec": { succao: ["succao", "esq"], recalque: ["recalque", "cima"] },
"hid-pisc-skimmer": { ligacao: ["saida", "piso"] }, "hid-pisc-ralo": { ligacao: ["saida", "dir"] },
"hid-pisc-derivacao": { a: ["entrada", "esq"], b: ["saida", "dir"], c: ["saida", "frente"] },
"hid-pisc-caixa-descarte": { chegada: ["entrada", "cima"], chegada_dreno: ["entrada", "cima"], saida: ["saida", "frente"] },
"hid-pisc-caixa-descarte-esgoto": { chegada: ["entrada", "cima"], chegada_dreno: ["entrada", "cima"], saida: ["saida", "frente"] },
"hid-pisc-poco-drenagem": { recalque: ["recalque", "cima"] }, "hid-pisc-reposicao": { entrada: ["entrada", "parede"] },
"hid-pisc-retorno": { ligacao: ["entrada", "parede"] }, "hid-pisc-hidro": { ligacao: ["entrada", "parede"] },
"hid-pisc-aspiracao": { ligacao: ["saida", "parede"] }, "hid-pisc-succao-hidro": { ligacao: ["saida", "parede"] },
"hid-pisc-bomba-calor": { entrada: ["entrada", "esq"], saida: ["saida", "esq"] }, "hid-pisc-coletor": { entrada: ["entrada", "esq"], saida: ["saida", "dir"] }
};
function L(T) {
var U = K[T.id] || {};
b(T.conectores).forEach(function (V) {
var W = U[V.id]; if (!W) return;
var X = J[W[1]]; V.papel = W[0]; V.dir = { x: X[0], y: X[1], z: X[2] }; V.origemPos = "desenho";
V.aConferir = "o catálogo cota só o corpo: posição e direção do bocal são as do desenho";
});
}
function M(T) { var U = I(); for (var V = 0; V < U.length; V++) if (U[V].id === T) return U[V]; return null; }
var N = {
"hid-pisc-filtro": { diametro: "Diametro", altura_total: "Altura", altura_bocas: "Altura_bocas" },
"hid-pisc-bomba": { largura: "Largura", altura_eixo: "Altura_eixo", altura_total: "Altura", motor: "Comprimento_motor", recalque_ate_succao: "Recalque_x", comprimento: "Comprimento" },
"hid-pisc-skimmer": { profundidade: "Profundidade", largura: "Largura", altura: "Altura", tampa: "Tampa" },
"hid-pisc-ralo": { grelha: "Grelha", altura_total: "Altura_total", corpo: "Altura_corpo" },
"hid-pisc-disp": { espelho: "Flange", corpo: "Corpo_produto", comprimento: "Corpo_produto", saliencia: "Saliencia" },
"hid-pisc-coletor": { comprimento: "Largura", largura: "Profundidade", espessura: "Altura" }
};
var O = {
"hid-pisc-filtro": { tanque: "Mat_tanque", faixa: "Mat_faixa", valvula: "Mat_valvula", uniao: "Mat_uniao", visor: "Mat_visor" },
"hid-pisc-bomba": { corpo: "Mat_corpo", motor: "Mat_motor", tampa: "Mat_tampa", visor: "Mat_visor", uniao: "Mat_uniao" },
"hid-pisc-skimmer": { corpo: "Mat_corpo" }, "hid-pisc-ralo": { grelha: "Mat_grelha", corpo: "Mat_corpo" },
"hid-pisc-disp": { espelho: "Mat_espelho", miolo: "Mat_miolo", aro: "Mat_espelho", lente: "Mat_miolo" }, "hid-pisc-coletor": { placa: "Mat_corpo" }
};
function P(T) { return /^hid-pisc-bomba/.test(T) ? "hid-pisc-bomba" : /^hid-pisc-(retorno|aspiracao|hidro|refletor|succao-hidro)$/.test(T) ? "hid-pisc-disp" : T; }
function Q(T, U) {
var V = e().volumetria || {}, W = V.cores || {}, X = String(U || "").trim(), Y = P(T);
if (!X) return null;
var Z = null;
b(V.modelos).forEach(function (ea) {
if (Z || !ea.familias.some(function (fa) { return fa === T || P(fa) === Y && Y === "hid-pisc-bomba"; })) return;
Object.keys(ea.cotas_mm || {}).forEach(function (fa) { if (!Z && (ea.fabricante + " " + fa) === X) Z = { m: ea, cotas: ea.cotas_mm[fa], cod: fa }; });
});
if (!Z) return null;
var _ = {}, $ = N[Y] || {}, aa = O[Y] || {}, ba = Z.m, ca = Z.cotas;
Object.keys(ca).forEach(function (ea) { if ($[ea] && isFinite(Number(ca[ea]))) _[$[ea]] = Math.round(Number(ca[ea])) / 1000; });
if (Y === "hid-pisc-bomba" && ca.motor && ca.corpo && !ca.comprimento) _.Comprimento = Math.round(Number(ca.motor) + Number(ca.corpo)) / 1000;
if (Y === "hid-pisc-bomba") {
if (ba.estilo) _.Pre_filtro = ba.estilo === "prefiltro";
if (ba.aletas != null) _.Aletas = Math.max(0, Math.min(s, Math.round(ba.aletas)));
_.Caixa_ligacao = ba.estilo === "sem_prefiltro";
}
Object.keys(ba.cores || {}).forEach(function (ea) { var fa = W[ba.cores[ea]]; if (aa[ea] && fa && fa.material) _[aa[ea]] = fa.material; });
var da = [];
if (Y === "hid-pisc-bomba") ["Largura", "Altura_eixo", "Comprimento_motor", "Recalque_x"].forEach(function (ea) { if (_[ea] == null) da.push(ea); });
_.Fonte_forma = ba.fonte + (ba.legenda ? " — " + ba.legenda : "") + (ba.aletasFonte ? " — aletas: " + ba.aletasFonte : "");
return { inst: _, fonte: ba.fonte, estilo: ba.estilo, completo: !da.length, falta: da, modelo: ba.id };
}
function R(T) {
var U = {}; Object.keys(T || {}).forEach(function (X) { U[X] = T[X]; });
var V = c(U.Comprimento, r.bomba.Comprimento), W = c(U.Altura, r.bomba.Altura);
if (U.Largura == null) U.Largura = Math.round(W * 0.68 * 1000) / 1000;
if (U.Altura_eixo == null) U.Altura_eixo = Math.round(W * (U.Pre_filtro === false ? 0.42 : 0.58) * 1000) / 1000;
if (U.Comprimento_motor == null) U.Comprimento_motor = Math.round(V * (U.Pre_filtro === false ? 0.5 : 0.4) * 1000) / 1000;
if (U.Recalque_x == null) U.Recalque_x = Math.round(V * (U.Pre_filtro === false ? 0.22 : 0.52) * 1000) / 1000;
return U;
}
var S = { VERSAO: 2, PSET: f, todas: I, porId: M, doProduto: Q, completarBomba: R, ALETAS_MAX: s,
ids: function () { return I().map(function (T) { return T.id; }); } };
a.HidPiscinaFam = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
