/*RA:d2b7b9046fba7d812422fa07962aa912:725399396158bf8e5baa8604dcb074df*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require("./" + P); } catch (Q) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js"), d = b("PartesMoveis", "partesmoveis.js");
if (!c || !d) return;
var e = c.P, f = c.T, g = Math.PI * 2;
function h(O, P) { return typeof O === "number" && isFinite(O) ? O : P; }
function i(O, P, Q) { return O < P ? P : (O > Q ? Q : O); }
function j(O, P) { return String(O == null || O === "" ? P : O).toLowerCase(); }
var k = b("FamiliaForma", "familiaforma.js"), l = k && k.onda, m = k.arco, n = k.amplitude;
var o = { onda: 0.125, americana: 0.14, ilhos: 0.15, voil: 0.1 };
var p = 1.06;
function q(O, P, Q, R, S, T) {
var U = Math.max(3, Math.round(O / R)), V = O / U, W = V * Q, X = 1 - T * (1 - S), Y = V * X;
return { folhas: P, pregas: U, passoFechado: V, passo: Y, pano: W, panoFolha: W * U, larg: O * X, largFechada: O, amp: n(Y, W), fundo: W / 2 * p + 0.012, zc: 0 };
}
function r(O) {
var P = h(O.Largura, 2), Q = j(O.Cabecote, "onda"), R = Math.round(h(O.Folhas, 2)) === 1 ? 1 : 2, S = h(O.Recolhida, 0.24);
var T = Q === "ilhos" || j(O.Suporte, "trilho") === "varao", U = O.Com_voil === true || /^(sim|true|1)$/.test(j(O.Com_voil, "")), V = P - (T ? 0.06 : 0.034), W = V / R + (R === 2 ? 0.004 : 0);
var X = { W: P, Wi: V, H: h(O.Altura, 2.6), cab: Q, varao: T, voil: U, lado: j(O.Lado, "esquerda") === "direita" ? 1 : -1 }, Y = 0;
if (U) { X.v = q(W, R, 2, o.voil, S * 0.8, i(h(O.Abertura_voil, 0), 0, 1)); X.v.zc = X.v.fundo; Y = 2 * X.v.fundo; }
X.t = q(W, R, h(O.Franzimento, 2), o[Q] || o.onda, S, d.fracaoDe(O, {})); X.t.zc = Math.max(Y + X.t.fundo, h(O.Afastamento, 0));
return X;
}
function s(O, P, Q, R) { R.id = O; R.nome = P; R.forma = "receita"; R.op = Q; return R; }
function t(O, P, Q, R) { return { nome: O, tipoDado: R || "comprimento", escopo: "instancia", valor: 0, formula: P, grupo: "Calculado", descricao: Q }; }
var u = "Folhas <> 1 ou Lado <> \"direita\"", v = "Folhas <> 1 ou Lado = \"direita\"", w = "nao(Varao)", x = "Suporte_material", y = "Vao_util/2";
function z(O, P) { return "(" + O + ") e (" + P + ")"; }
var A = [["-0.012", "-0.024"], ["-0.0045", "-0.024"], ["-0.0045", "-0.0224"], ["-0.0104", "-0.0224"], ["-0.0104", "-0.0016"], ["0.0104", "-0.0016"], ["0.0104", "-0.0224"], ["0.0045", "-0.0224"], ["0.0045", "-0.024"], ["0.012", "-0.024"], ["0.012", "0"], ["-0.012", "0"]];
function B(O, P, Q, R, S) {
return [s("trilho" + O, "Trilho" + P, "varredura", { perfil: { tipo: "pontos", pontos: A }, caminho: [["-Largura/2 + 0.003", Q, R], ["Largura/2 - 0.003", Q, R]], material: x, visivel: S }),
s("pontas" + O, "Tampas do trilho" + P, "extrusao", { perfil: { tipo: "retangulo", dx: "0.003", dz: "0.026" }, altura: "0.025", x: "Largura/2 - 0.0015", y: Q + " - 0.025", z: R, espelha: "x", material: "acrilico branco", visivel: S })];
}
function C(O, P, Q, R, S) {
var T = { n: "Suportes", dx: "(Largura - 0.16)/(Suportes - 1)" };
return [s("garra" + O, "Suportes de parede" + P, "varredura", { perfil: { tipo: "retangulo", dx: "0.022", dz: "0.003" }, curva: "0.006", caminho: [["-Largura/2 + 0.08", Q + " - 0.045", "0.0015"], ["-Largura/2 + 0.08", Q + " + 0.0015", "0.0015"], ["-Largura/2 + 0.08", Q + " + 0.0015", R + " + 0.012"]], repete: T, material: x, visivel: S }),
s("parafuso" + O, "Parafusos dos suportes" + P, "revolucao", { perfil: [["0.0042", "0"], ["0.0042", "0.0008"], ["0.0028", "0.0022"], ["0", "0.0026"]], segmentos: 8, giroX: 90, x: "-Largura/2 + 0.08", y: Q + " - 0.028", z: "0.003", repete: T, material: "aço galvanizado", visivel: S })];
}
function D(O, P, Q, R, S, T, U, V, W) {
return s(O, P, "revolucao", { perfil: W ? [["0.003", "0"], ["0.003", "0.014"]] : [["0.0016", "0"], ["0.0015", "0.012"], ["0.0075", "0.013"], ["0.0075", "0.016"]], segmentos: W ? 4 : 6, x: (Q < 0 ? "-" : "") + y, y: T + " - 0.0345", z: U, repete: { n: R + " + 1", dx: (Q < 0 ? "" : "-") + S + "/" + R }, material: "acrilico branco", visivel: V });
}
function E(O, P, Q, R) {
return s(O, P, "tecido", { largura: R.folha, altura: R.topo + " - Folga_piso", pano: "Folha_fechada*" + R.fr, pregas: R.n, pontos: R.pts, linhas: R.linhas, barra: "Barra", cabecote: R.cab, sentido: -Q, semente: Q < 0 ? R.sem : R.sem + 3, espessura: R.esp, x: (Q < 0 ? "-" : "") + y, y: "Folga_piso", z: R.z, material: R.mat, visivel: R.vis });
}
function F(O, P, Q, R, S) {
var T = (Q < 0 ? "" : "-") + "Folha/Pregas", U = (Q < 0 ? "-" : "") + y, V = { segmentos: S ? 14 : 10, giroZ: 90, x: U, y: S ? "Eixo_y" : "Eixo_y - 0.0055", z: "Eixo", material: x, visivel: R };
V.perfil = S ? [["0.0205", "-0.003"], ["0.029", "-0.0022"], ["0.029", "0.0022"], ["0.0205", "0.003"], ["0.0205", "-0.003"]] : [["0.0185", "-0.0018"], ["0.0221", "-0.0018"], ["0.0221", "0.0018"], ["0.0185", "0.0018"], ["0.0185", "-0.0018"]];
V.repete = { n: "Pregas", dx: T }; V.em = S ? [{ x: T + "*0.25" }, { x: T + "*0.75" }] : [{ x: T + "*0.5" }];
return s(O, P, "revolucao", V);
}
var G = "usual de confecção, a conferir com quem for costurar", H = "medida do vão";
function I(O, P, Q) { return { origem: "usual", fonte: O, min: P, max: Q }; }
function J() {
var O = "Com_voil", P = z("Com_voil", "Varao"), Q = [], R; for (R = 0; R <= 8; R++) { var S = Math.PI * R / 8; Q.push([(0.024 * Math.sin(S)).toFixed(5), (-0.024 * Math.cos(S)).toFixed(5)]); }
var T = [
t("Varao", "se(Cabecote = \"ilhos\" ou Suporte = \"varao\"; 1; 0)", "1 = varão; 0 = trilho", "numero"), t("Estado", "se(Aberto; 1; min(1; max(0; Abertura)))", "Abertura em vigor", "numero"),
t("Vao_util", "Largura - se(Varao; 0.06; 0.034)", "Trecho em que o pano corre"), t("Folha_fechada", "se(Folhas = 1; Vao_util; Vao_util/2 + 0.004)", "Largura de uma folha fechada, com 4 mm de transpasse"),
t("Passo_usual", "se(Cabecote = \"americana\"; 0.14; se(Cabecote = \"ilhos\"; 0.15; 0.125))", "Entre pregas, com a cortina fechada"), t("Pregas", "max(3; arred(Folha_fechada/Passo_usual))", "Pregas por folha", "inteiro"),
t("Folha", "Folha_fechada*(1 - Estado*(1 - Recolhida))", "Largura da folha na abertura em vigor"), t("Voil_pregas", "max(3; arred(Folha_fechada/0.1))", "Pregas do voil por folha", "inteiro"),
t("Voil_folha", "Folha_fechada*(1 - min(1; max(0; Abertura_voil))*(1 - Recolhida*0.8))", "Largura da folha do voil na abertura em vigor"),
t("Voil_eixo", "Folha_fechada/Voil_pregas*" + p + " + 0.012", "Da parede ao trilho do voil: o pano recolhido não encosta na parede"),
t("Eixo", "max(se(Com_voil; 2*Voil_eixo; 0) + Folha_fechada/Pregas*Franzimento/2*" + p + " + 0.012; Afastamento)", "Da parede ao eixo do trilho ou varão da frente"),
t("Trilho_y", "Altura - 0.003", "Topo do trilho"), t("Voil_y", "Altura - se(Varao; 0.055; 0.003)", "Topo do trilho do voil"), t("Eixo_y", "Altura - se(Cabecote = \"ilhos\"; 0.045; 0.024)", "Centro do varão"),
t("Topo_pano", "se(Cabecote = \"ilhos\"; Altura; se(Varao; Altura - 0.05; Altura - 0.033))", "Topo do pano"), t("Suportes", "max(2; teto(Largura/1.2) + 1)", "Suportes de parede", "inteiro"),
t("Linhas_malha", "se(Com_voil; 12; 14)", "Desenho: linhas do pano", "inteiro"), t("Pontos_malha", "min(12; max(4; 2*piso(se(Com_voil; 7600; 7600)/(se(Folhas = 1; 1; 2)*Pregas*(Linhas_malha + se(Cabecote = \"americana\"; 5; 2))*4))))", "Desenho: pontos por prega", "inteiro")];
var U = [].concat(B("", "", "Trilho_y", "Eixo", w), C("", "", "Trilho_y", "Eixo", w), B("_voil", " do voil", "Voil_y", "Voil_eixo", O), C("_voil", " do voil", "Voil_y", "Voil_eixo", P), [
s("varao", "Varão", "varredura", { caminho: [["-Largura/2 + 0.03", "Eixo_y", "Eixo"], ["Largura/2 - 0.03", "Eixo_y", "Eixo"]], raio: "0.014", material: x, visivel: "Varao" }),
s("ponteira", "Ponteiras do varão", "revolucao", { perfil: Q, segmentos: 16, x: "Largura/2 - 0.024", y: "Eixo_y", z: "Eixo", espelha: "x", material: x, visivel: "Varao" }),
s("base_varao", "Bases dos suportes do varão", "revolucao", { perfil: [["0.022", "0"], ["0.022", "0.004"], ["0.0195", "0.006"], ["0", "0.006"]], segmentos: 16, giroX: 90, x: "-Largura/2 + 0.055", y: "Eixo_y", z: "0", repete: { n: "Suportes", dx: "(Largura - 0.11)/(Suportes - 1)" }, material: x, visivel: "Varao" }),
s("braco_varao", "Braços dos suportes do varão", "varredura", { caminho: [["-Largura/2 + 0.055", "Eixo_y", "0.004"], ["-Largura/2 + 0.055", "Eixo_y", "Eixo - 0.012"]], raio: "0.006", repete: { n: "Suportes", dx: "(Largura - 0.11)/(Suportes - 1)" }, material: x, visivel: "Varao" }),
s("berco_varao", "Berços do varão", "revolucao", { perfil: [["0.014", "-0.007"], ["0.0176", "-0.007"], ["0.0176", "0.007"], ["0.014", "0.007"], ["0.014", "-0.007"]], segmentos: 16, giroZ: 90, x: "-Largura/2 + 0.055", y: "Eixo_y", z: "Eixo", repete: { n: "Suportes", dx: "(Largura - 0.11)/(Suportes - 1)" }, material: x, visivel: "Varao" })]);
[[-1, "e", "esquerda", u], [1, "d", "direita", v]].forEach(function (Z) {
var _ = Z[0], $ = z(Z[3], "Varao e Cabecote <> \"ilhos\"");
U.push(E("folha_" + Z[1], "Folha " + Z[2], _, { folha: "Folha", topo: "Topo_pano", fr: "Franzimento", n: "Pregas", pts: "Pontos_malha", linhas: "Linhas_malha", cab: "@Cabecote", sem: 1, esp: "0.0022", z: "Eixo", mat: "Tecido", vis: Z[3] }),
D("desliza_" + Z[1], "Deslizantes da " + Z[2], _, "Pregas", "Folha", "Trilho_y", "Eixo", z(Z[3], w)),
F("ilhos_" + Z[1], "Ilhoses da " + Z[2], _, z(Z[3], "Cabecote = \"ilhos\""), true), F("argola_" + Z[1], "Argolas da " + Z[2], _, $, false),
E("voil_" + Z[1], "Voil da " + Z[2], _, { folha: "Voil_folha", topo: "(Voil_y - 0.03)", fr: "2", n: "Voil_pregas", pts: "se(Voil_pregas > 12; 4; 6)", linhas: "3", cab: "onda", sem: 7, esp: "0.0012", z: "Voil_eixo", mat: "Voil", vis: z(Z[3], O) }),
D("vdesliza_" + Z[1], "Deslizantes do voil, " + Z[2], _, "Voil_pregas", "Voil_folha", "Voil_y", "Voil_eixo", z(Z[3], O), true));
});
function V(Z, _, $) { return { id: $, nome: "Folha " + $, tipo: "franzir", solidos: ["folha_" + Z, "desliza_" + Z, "ilhos_" + Z, "argola_" + Z], eixo: { x: (_ < 0 ? "-" : "") + y, y: "Altura", z: "Eixo" }, minimo: "Recolhida", geoEstado: true, grupo: "cortina" }; }
function W(Z, _) { return { id: Z, x: _, y: "se(Varao; Eixo_y; Trilho_y - 0.028)", z: "0", dir: { x: 0, y: 0, z: -1 }, em: "parede", elemento: "parafuso com bucha; bitola a definir pelo peso do tecido", carga: {} }; }
var X = ["folha_e", "folha_d", "voil_e", "voil_d"], Y = ["trilho", "pontas", "garra", "parafuso", "trilho_voil", "pontas_voil", "garra_voil", "parafuso_voil", "varao", "ponteira", "base_varao", "braco_varao", "berco_varao", "desliza_e", "desliza_d", "vdesliza_e", "vdesliza_d", "ilhos_e", "ilhos_d", "argola_e", "argola_d"];
return { calc: T, solidos: U, partesMoveis: [V("e", -1, "esquerda"), V("d", 1, "direita")], padrao: {
versao: 2, tipo: "movel", identidade: { generica: true },
medidas: { Largura: I(H, 0.8, 5), Altura: I(H, 1.2, 3.5), Folga_piso: I(G, 0.005, 1), Barra: I(G, 0.05, 0.2), Afastamento: I(G + "; 0 = automático", 0, 0.4) },
montagem: [
{ id: "suporte", nome: "Suportes", solidos: ["garra", "parafuso", "garra_voil", "parafuso_voil", "base_varao", "braco_varao", "berco_varao"], fixa: "Parafuso com bucha em cada suporte", corTecnica: "#c0504d" },
{ id: "trilho", nome: "Trilho ou varão", solidos: ["trilho", "pontas", "trilho_voil", "pontas_voil", "varao", "ponteira"], fixa: "Encaixado nos suportes", corTecnica: "#4f81bd" },
{ id: "desliza", nome: "Deslizantes, argolas ou ilhoses", solidos: ["desliza_e", "desliza_d", "vdesliza_e", "vdesliza_d", "argola_e", "argola_d", "ilhos_e", "ilhos_d"], fixa: "Correm no trilho ou no varão", corTecnica: "#9bbb59" },
{ id: "voil", nome: "Voil", solidos: ["voil_e", "voil_d"], fixa: "Costurado na fita dos deslizantes", corTecnica: "#8064a2" },
{ id: "folhas", nome: "Folhas de tecido", solidos: ["folha_e", "folha_d"], fixa: "Costuradas na fita dos deslizantes, presas nas argolas ou com ilhós cravado", corTecnica: "#f79646" }],
encaixes: "nenhum", materiais: [{ uso: "Tecido", parametro: "Tecido" }, { uso: "Voil", parametro: "Voil" }, { uso: "Trilho, varão e ponteiras", parametro: "Suporte_material" }],
simulacao: { propriedades: {}, ligacoes: [{ de: "trilho", para: "suporte", tipo: "encaixe" }, { de: "desliza", para: "trilho", tipo: "encaixe" }, { de: "folhas", para: "desliza", tipo: "costura" }, { de: "voil", para: "desliza", tipo: "costura" }] },
orcamento: { situacao: "pendente", obs: "sai em m² de tecido e metro de trilho; falta código ou cotação com data" },
documentos: { planta: "trilho e onda no estado em que está", vistas: "da própria forma", instalacao: "suporte a cada 1,20 m no máximo (usual, a conferir)", garantia: "pendente" },
fontes: [{ oque: "Medidas", onde: "cortina é sob medida: largura e altura do vão; franzimento, passo e recolhimento usuais" }], silhueta: [],
revisao: { numero: 1, data: "2027-01-01", mudou: "Cortina em receita de forma: os seis modelos (onda, americana, ilhós, folha única e voil) numa família só" },
fixacao: [W("s1", "-Largura/2 + 0.08"), W("s2", "Largura/2 - 0.08")],
faces: [{ id: "frente", nome: "Frente do pano", funcao: "vista", solido: "folha_e", dir: { x: 0, y: 0, z: 1 }, acabamento: "Tecido" }],
textura: X.map(function (Z) { return { solido: Z, sentido: "pano" }; }).concat(Y.map(function (Z) { return { solido: Z, sentido: "livre", motivo: "metal ou plástico liso" }; })),
espacos: [{ id: "faixa", nome: "Faixa do pano na parede", uso: "abertura", caixa: { x0: "-Largura/2", x1: "Largura/2", y0: "Folga_piso", y1: "Altura", z0: "0", z1: "2*Eixo" }, fonte: "da própria forma: o pano ocupa dos dois lados do trilho" }],
produto: {}, limites: { ambiente: { valor: "interno", fonte: "tecido de decoração, uso interno", situacao: "estimado", data: "2027-01-01" } }, normas: [], manutencao: [], execucao: { ordem: ["suporte", "trilho", "desliza", "voil", "folhas"], ferramentas: ["furadeira", "nível"], equipe: "" } } };
}
function K(O) {
var P = r(O), Q = [];
Q.push(-P.W / 2, P.t.zc, P.W / 2, P.t.zc);
(P.voil ? [P.v, P.t] : [P.t]).forEach(function (R) {
(R.folhas === 2 ? [-1, 1] : [P.lado]).forEach(function (S) {
var T = R.pregas * 6, U, V = null; for (U = 0; U <= T; U++) { var W = S * P.Wi / 2 - S * R.larg * U / T, X = R.zc - Math.cos(g * U / 6) * R.amp; if (V) Q.push(V[0], V[1], W, X); V = [W, X]; }
});
});
return { linhas: Q };
}
var L = "Cortina sob medida: a medida é a do vão (ajustar na peça colocada). Franzimento, passo e recolhimento usuais, a conferir com quem for confeccionar.";
var M = "instancia";
c.def({
id: "ra-mob-cortina", nome: "Cortina de tecido", moveis: true,
descricao: "Cortina de pano que abre e fecha (Abertura de 0 a 1, ou Aberto = sim): o tecido não encolhe — ao abrir, as pregas se juntam na ponta do trilho e ficam mais fundas. Cabeçote em onda, prega americana ou ilhós; trilho ou varão; uma ou duas folhas; voil atrás, com abertura própria.",
parametros: [
e("Largura", "comprimento", 2, "Dimensões", "Comprimento do trilho ou varão (usual: 15 a 20 cm além do vão de cada lado)", M), e("Altura", "comprimento", 2.6, "Dimensões", "Do piso ao topo do trilho", M),
e("Folga_piso", "comprimento", 0.015, "Dimensões", "Da barra ao piso (aumentar para cortina curta)", M), e("Barra", "comprimento", 0.10, "Dimensões", "Altura da barra costurada"),
e("Afastamento", "comprimento", 0, "Dimensões", "Da parede ao eixo do trilho; 0 = o menor em que o tecido não encosta", M),
e("Folhas", "inteiro", 2, "Construção", "2 = abre do meio; 1 = uma folha só"), e("Lado", "texto", "esquerda", "Construção", "Folha única: para que lado recolhe (esquerda ou direita)", M),
e("Cabecote", "texto", "onda", "Construção", "onda (wave), americana (prega presa) ou ilhos"), e("Suporte", "texto", "trilho", "Construção", "trilho ou varao (ilhós é sempre varão)"),
e("Franzimento", "numero", 2, "Construção", "Largura de tecido ÷ largura coberta (usual 2 a 2,5)"), e("Recolhida", "numero", 0.24, "Construção", "Parte da folha que sobra ocupada quando aberta (usual 0,2 a 0,3; tecido grosso ocupa mais)"),
e("Com_voil", "simnao", false, "Construção", "Segunda camada, de voil, atrás"), e("Abertura_voil", "numero", 0, "Abertura", "Voil: 0 = fechado, 1 = aberto", M),
e("Vento", "numero", 0, "Vento", "Vento lá fora, em m/s (0 = desligado; 3 = brisa leve; 7 = brisa moderada). Só no 3D: o pano balança conforme o peso dele", M), e("Janela", "texto", "auto", "Vento", "auto = balança quando a janela ou porta atrás da cortina está aberta; aberta = sempre; fechada = nunca", M),
e("Tecido", "material", "tecido linho", "Materiais", "Tecido da frente", M), e("Voil", "material", "tecido voil", "Materiais", "Tecido do voil", M), e("Suporte_material", "material", "metal branco", "Materiais", "Trilho, varão e ponteiras", M),
e("Composicao_tecido", "texto", "", "Propriedades físicas", "Ex.: 100 % linho — preencher pela etiqueta do tecido escolhido"), e("Gramatura", "numero", 0, "Propriedades físicas", "g/m², da etiqueta do tecido. 0 = pendente (o peso não é calculado)")],
tipos: [
f("wave-200", "Cortina wave no trilho, 2 folhas — 2,00 × 2,60 m", { Largura: 2, Altura: 2.6 }, L),
f("wave-voil-300", "Cortina wave com voil, 2 folhas — 3,00 × 2,60 m", { Largura: 3, Altura: 2.6, Com_voil: true, Tecido: "tecido cinza" }, L),
f("americana-240", "Cortina com prega americana no varão — 2,40 × 2,60 m", { Largura: 2.4, Altura: 2.6, Cabecote: "americana", Suporte: "varao", Franzimento: 2.5, Tecido: "tecido bege", Suporte_material: "metal dourado" }, L),
f("ilhos-200", "Cortina com ilhós no varão preto — 2,00 × 2,40 m", { Largura: 2, Altura: 2.4, Cabecote: "ilhos", Suporte: "varao", Tecido: "tecido azul", Suporte_material: "metal preto" }, L),
f("folha-unica-140", "Cortina wave de uma folha — 1,40 × 2,60 m", { Largura: 1.4, Altura: 2.6, Folhas: 1, Tecido: "tecido verde" }, L),
f("voil-200", "Cortina de voil no trilho, 2 folhas — 2,00 × 2,60 m", { Largura: 2, Altura: 2.6, Franzimento: 2.5, Tecido: "tecido voil" }, L)],
unidade: "m2", quantidade: "Largura * Franzimento * (Altura + Barra * 2)", quantDesc: "Tecido da cortina (largura × franzimento × altura com a barra dobrada)",
servicos: [{ id: "trilho", descricao: "Trilho ou varão da cortina (orçar à parte)", unidade: "m", quantidade: "Largura", codigo: "" }, { id: "peso", descricao: "Peso do tecido (pela gramatura da etiqueta; 0 = gramatura pendente)", unidade: "kg", quantidade: "Largura * Franzimento * (Altura + Barra * 2) * Gramatura / 1000", codigo: "" }],
receita: J(), simbolo: K
});
if (!c.CORES["tecido voil"]) c.CORES["tecido voil"] = "#f3f1ec";
c.registrar();
var N = { medidas: r, arco: m, onda: l, amplitude: n, simbolo: K };
a.FamiliasCortina = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
