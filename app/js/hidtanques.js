/*RA:76777a42d30c78f4eb018a456b5380ab:01833c4e5cacc63482c1f502d2b8321e*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require(P); } catch (Q) {} }
return null;
}
function c() { return b("Familia", "./familia.js"); }
function d(O) { return Array.isArray(O) ? O : []; }
function e(O, P) { var Q = Number(O); return O !== null && O !== undefined && O !== "" && isFinite(Q) ? Q : P; }
function f(O) { return Math.round(O * 10000) / 10000; }
function g(O) { return JSON.parse(JSON.stringify(O)); }
var h = "RA_Hidro";
function i(O) { return "teto((" + O + ") * 100 - 0,0000001) / 100"; }
var j = { esq: [-1, 0, 0], dir: [1, 0, 0], cima: [0, 1, 0], frente: [0, 0, 1], parede: [0, 0, -1] };
function k(O) { var P = j[O]; return { x: P[0], y: P[1], z: P[2] }; }
function l(O, P, Q) {
return [
{ id: "distribuicao", nome: "Distribuição (perto do fundo, acima dele)", sistema: "agua_fria", dn: "DN_distribuicao", x: O, y: "Espessura_fundo + Profundidade_util * 0.1", z: "0",
porta: "distribuicao", papel: "saida", dir: k("dir"), origemPos: "desenho", aConferir: "tanque paramétrico: altura = 10% da lâmina útil acima do fundo (para não puxar sedimento); o RT define" },
{ id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: "DN_extravasor", x: "0", y: "Cota_entrada + Altura_livre / 2", z: Q,
porta: "extravasor", papel: "saida", dir: k("frente"), origemPos: "desenho", aConferir: "tanque paramétrico: entre a entrada e a laje (metade da folga livre); o RT define" },
{ id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: "DN_limpeza", x: "0", y: "Espessura_fundo", z: "-" + Q,
porta: "limpeza", papel: "saida", dir: k("parede"), origemPos: "desenho", aConferir: "tanque paramétrico: rente ao fundo interno; o RT define" },
{ id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: "DN_ventilacao", x: "0", y: "Altura_total", z: "0",
porta: "ventilacao", papel: "respiro", dir: k("cima"), opcional: true, origemPos: "desenho", aConferir: "opcional (a tampa já respira); no topo do tanque" }
];
}
var m = "se(DN_entrada > 0; DN_entrada / 2000; 0.05)", n = "se(DN_saida > 0; DN_saida / 2000; 0.05)";
function o(O, P, Q, R, S) {
return { id: O, nome: P, forma: "cilindro", eixo: "x", x: Q, y: R + " + " + S, z: "0", raio: S, altura: "0.2", material: "PVC" };
}
function p(O, P, Q, R, S, T, U) {
var V = { nome: O, tipoDado: P, escopo: Q, valor: R, grupo: S, descricao: T };
if (U) V.formula = U;
return V;
}
var q = "Dimensões", r = h, s = "Estrutura (reserva)";
function t() {
return [
p("Funcao", "texto", "instancia", "", r, "Função da unidade (tanque séptico, filtro anaeróbio, UASB, decantador…)"),
p("Vazao_m3_dia", "numero", "instancia", 0, r, "Vazão que chega (m³/dia) — vem do motor (HidTrat/HidETE/HidETA)"),
p("TDH_dia", "numero", "instancia", 0, r, "Tempo de detenção hidráulica (dia) — vem do motor, com a edição da norma"),
p("Volume_extra_m3", "volume", "instancia", 1, r, "Volume que não depende da vazão (parcela fixa + lodo do tanque séptico; volume mínimo do filtro) — vem do motor"),
p("Volume_min_m3", "volume", "instancia", 0, r, "Volume mínimo da norma (piso; ex.: filtro anaeróbio) — vem do motor; 0 = sem piso"),
p("Volume_util", "volume", "tipo", 0, r, "Volume útil = máx(Vazao × TDH + Volume_extra; Volume_min)", "max(Vazao_m3_dia * TDH_dia + Volume_extra_m3; Volume_min_m3)"),
p("Profundidade_util", "comprimento", "instancia", 1, q, "Profundidade útil (lâmina, ou leito do filtro) — vem do motor (faixa da norma)"),
p("Fundo_falso", "comprimento", "instancia", 0, q, "Altura do fundo falso DENTRO da altura útil (17076 D.2.3: altura útil = fundo falso + meio suporte) — 0 = sem fundo falso"),
p("Desnivel_ES", "comprimento", "instancia", 0, q, "Desnível entre a entrada e a saída — vem do motor (norma)"),
p("Altura_livre", "comprimento", "instancia", 0.3, q, "Folga acima da entrada até a laje — vem do motor (17076 A.4: nível de água → laje ≥ 0,30 m); sem ela, geometria de reserva"),
p("Tampa_diametro", "comprimento", "instancia", 0, q, "Tampa de inspeção (diâmetro livre) — vem do motor; 0 = sem tampa desenhada"),
p("DN_tubo_guia", "numero", "instancia", 0, r, "DN do tubo-guia de limpeza (mm) — vem do motor; 0 = sem"),
p("DN_entrada", "numero", "instancia", 0, r, "DN da entrada (mm). 0 = o dimensionamento (HidES) define"),
p("DN_saida", "numero", "instancia", 0, r, "DN da saída (mm). 0 = o dimensionamento (HidES) define"),
p("DN_distribuicao", "numero", "instancia", 0, r, "DN da distribuição (mm) — reservatório de água. 0 = o dimensionamento define"),
p("DN_extravasor", "numero", "instancia", 0, r, "DN do extravasor (mm) — reservatório de água. 0 = o dimensionamento define"),
p("DN_limpeza", "numero", "instancia", 0, r, "DN da limpeza (mm) — reservatório de água. 0 = o dimensionamento define"),
p("DN_ventilacao", "numero", "instancia", 0, r, "DN da ventilação (mm) — opcional. 0 = o dimensionamento define"),
p("Espessura_fundo", "comprimento", "tipo", 0.15, s, "Laje de fundo — GEOMETRIA DE RESERVA (o cálculo estrutural define)"),
p("Espessura_tampa", "comprimento", "tipo", 0.1, s, "Laje de tampa — GEOMETRIA DE RESERVA (o cálculo estrutural define)"),
p("Espessura_fundo_falso", "comprimento", "tipo", 0.08, s, "Laje perfurada do fundo falso — GEOMETRIA DE RESERVA"),
p("Material", "material", "tipo", "Concreto armado", "Materiais", "Material de aparência"),
p("Conferir", "texto", "tipo", "Espessuras de parede/fundo/tampa e borda livre são geometria de reserva: o cálculo estrutural e o RT definem.", r, "O que conferir"),
p("A_conferir", "simnao", "tipo", true, r, "Há cota de reserva a conferir")
];
}
function u(O) {
var P = O === "esgoto" ? null : a.BimAgua || (typeof require === "function" ? (function () { try { return require("./bimagua.js"); } catch (Q) { return null; } })() : null);
return P ? P.parametros("reservatorio") : [];
}
var v = "se(Diametro_produto > 0; Diametro_externo / 2 - 0.01; Diametro / 2)", w = "se(Diametro_produto > 0; 0.01; Espessura_fundo)";
function x(O) {
var P = t().concat([
p("Relacao_CL", "numero", "instancia", 1, q, "Relação comprimento/largura adotada — vem do motor (faixa da norma ou geometria)"),
p("Largura_min", "comprimento", "instancia", 0, q, "Largura interna mínima — vem do motor (norma)"),
p("Largura", "comprimento", "tipo", 0, q, "Largura interna (fórmula do volume)", i("max(Largura_min; raiz(Volume_util / (Profundidade_util * Relacao_CL)))")),
p("Comprimento", "comprimento", "tipo", 0, q, "Comprimento interno (fórmula do volume)", i("max(Relacao_CL * Largura; Volume_util / (Profundidade_util * Largura))")),
p("Volume_real", "volume", "tipo", 0, r, "Volume útil desenhado (≥ Volume_util)", "Comprimento * Largura * Profundidade_util"),
p("Compartimentos", "inteiro", "instancia", 1, q, "Câmaras em série (1 a 4): paredes divisórias iguais"),
p("Espessura_parede", "comprimento", "tipo", 0.15, s, "Parede — GEOMETRIA DE RESERVA (o cálculo estrutural define)"),
p("Cota_saida", "comprimento", "tipo", 0, r, "Geratriz inferior da saída, a partir do fundo externo (o volume útil fica todo abaixo dela)", "Espessura_fundo + Profundidade_util"),
p("Cota_entrada", "comprimento", "tipo", 0, r, "Geratriz inferior da entrada, a partir do fundo externo", "Cota_saida + Desnivel_ES"),
p("Altura_interna", "comprimento", "tipo", 0, q, "Altura interna", "Profundidade_util + Desnivel_ES + Altura_livre"),
p("Altura_total", "comprimento", "tipo", 0, q, "Altura externa total", "Espessura_fundo + Altura_interna + Espessura_tampa"),
p("Comprimento_externo", "comprimento", "tipo", 0, q, "Comprimento externo", "Comprimento + 2 * Espessura_parede"),
p("Largura_externa", "comprimento", "tipo", 0, q, "Largura externa", "Largura + 2 * Espessura_parede"),
p("Volume_concreto", "volume", "tipo", 0, s, "Volume de concreto do casco", "Comprimento_externo * Largura_externa * Altura_total - Comprimento * Largura * Altura_interna")
]).concat(u(O));
var Q = [
{ id: "fundo", nome: "Laje de fundo", forma: "caixa", x: "0", y: "0", z: "0", dx: "Comprimento_externo", dy: "Espessura_fundo", dz: "Largura_externa", material: "Material" },
{ id: "p-ent", nome: "Parede da entrada", forma: "caixa", x: "-(Comprimento + Espessura_parede) / 2", y: "Espessura_fundo", z: "0", dx: "Espessura_parede", dy: "Altura_interna", dz: "Largura_externa", material: "Material" },
{ id: "p-sai", nome: "Parede da saída", forma: "caixa", x: "(Comprimento + Espessura_parede) / 2", y: "Espessura_fundo", z: "0", dx: "Espessura_parede", dy: "Altura_interna", dz: "Largura_externa", material: "Material" },
{ id: "p-fre", nome: "Parede lateral", forma: "caixa", x: "0", y: "Espessura_fundo", z: "-(Largura + Espessura_parede) / 2", dx: "Comprimento", dy: "Altura_interna", dz: "Espessura_parede", material: "Material" },
{ id: "p-tra", nome: "Parede lateral", forma: "caixa", x: "0", y: "Espessura_fundo", z: "(Largura + Espessura_parede) / 2", dx: "Comprimento", dy: "Altura_interna", dz: "Espessura_parede", material: "Material" },
{ id: "tampa", nome: "Laje de tampa", forma: "caixa", x: "0", y: "Espessura_fundo + Altura_interna", z: "0", dx: "Comprimento_externo", dy: "Espessura_tampa", dz: "Largura_externa", material: "Material" },
{ id: "ff", nome: "Fundo falso (laje perfurada)", forma: "caixa", x: "0", y: "Espessura_fundo + Fundo_falso - Espessura_fundo_falso", z: "0", dx: "Comprimento", dy: "Espessura_fundo_falso", dz: "Largura", material: "Material", visivel: "Fundo_falso > 0" },
{ id: "insp", nome: "Tampa de inspeção", forma: "cilindro", eixo: "y", x: "0", y: "Altura_total", z: "0", raio: "Tampa_diametro / 2", altura: "Espessura_tampa", material: "Ferro fundido", visivel: "Tampa_diametro > 0" },
{ id: "guia", nome: "Tubo-guia de limpeza", forma: "cilindro", eixo: "y", x: "-Comprimento / 4", y: "Espessura_fundo + Fundo_falso", z: "0", raio: "DN_tubo_guia / 2000", altura: "Altura_interna - Fundo_falso + Espessura_tampa", material: "PVC", visivel: "DN_tubo_guia > 0" }
];
Q.push(o("tubo-ent", "Tubo de entrada", "-Comprimento_externo / 2 - 0.2", "Cota_entrada", m));
Q.push(o("tubo-sai", "Tubo de saída", "Comprimento_externo / 2", "Cota_saida", n));
for (var R = 1; R <= 3; R++) {
Q.push({ id: "div" + R, nome: "Parede divisória " + R, forma: "caixa", x: "-Comprimento / 2 + " + R + " * Comprimento / Compartimentos", y: "Espessura_fundo", z: "0",
dx: "Espessura_parede", dy: "Profundidade_util", dz: "Largura", material: "Material", visivel: "Compartimentos > " + R });
}
return {
id: "hid-tanque-ret-" + (O === "esgoto" ? "esgoto" : "agua"), nome: "Tanque retangular paramétrico (" + (O === "esgoto" ? "esgoto" : "água") + ")",
categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: [O],
descricao: "Tanque moldado no local que se dimensiona pela vazão e pelo tempo de detenção (fórmulas). Origem = centro do fundo externo. [Gerada por HidTanques — não editar à mão.]",
agua: O === "esgoto" ? undefined : { tipo: "reservatorio", interior: { caixa: { dx: "Comprimento", dz: "Largura" } }, fundo: "Espessura_fundo", extravasor: "Espessura_fundo + Profundidade_util", descontos: ["div", "ff"], tampa: ["tampa", "insp", "guia"] },
parametros: P, tipos: [{ id: "t-padrao", nome: "Moldado no local", valores: {} }], solidos: Q,
conectores: [
{ id: "entrada", nome: "Entrada", sistema: O, dn: "DN_entrada", x: "-Comprimento_externo / 2", y: "Cota_entrada", z: "0", porta: O === "esgoto" ? "" : "alimentacao", papel: "entrada", dir: k("esq"), origemPos: "desenho" },
{ id: "saida", nome: "Saída", sistema: O, dn: "DN_saida", x: "Comprimento_externo / 2", y: "Cota_saida", z: "0", papel: "saida", dir: k("dir"), origemPos: "desenho",
aConferir: O === "esgoto" ? "" : "saída na cota do nível útil (lâmina), não a distribuição de reservatório" }
].concat(O === "esgoto" ? [] : l("Comprimento_externo / 2", "", "Largura_externa / 2")),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tanque retangular moldado no local" },
servicos: [
{ id: "escavacao", descricao: "Escavação", unidade: "m3", quantidade: "Comprimento_externo * Largura_externa * Altura_total" },
{ id: "concreto", descricao: "Concreto do casco", unidade: "m3", quantidade: "Volume_concreto" }
]
};
}
function y(O) {
var P = t().concat([
p("Diametro_min", "comprimento", "instancia", 0, q, "Diâmetro interno mínimo — vem do motor (norma)"),
p("Diametro_produto", "comprimento", "instancia", 0, r, "Diâmetro do corpo do PRODUTO do catálogo (0 = moldado no local, diâmetro pela fórmula)"),
p("Altura_produto", "comprimento", "instancia", 0, r, "Altura total do produto (catálogo; 0 = moldado)"),
p("Cota_entrada_produto", "comprimento", "instancia", 0, r, "Altura do tubo de entrada do produto (catálogo; 0 = moldado)"),
p("Cota_saida_produto", "comprimento", "instancia", 0, r, "Altura do tubo de saída do efluente do produto (catálogo; 0 = moldado)"),
p("Espessura_parede", "comprimento", "tipo", 0.15, s, "Parede — GEOMETRIA DE RESERVA (moldado)"),
p("Diametro", "comprimento", "tipo", 0, q, "Diâmetro interno (fórmula do volume) ou o do produto",
"se(Diametro_produto > 0; Diametro_produto; " + i("max(Diametro_min; raiz(4 * Volume_util / (pi() * Profundidade_util)))") + ")"),
p("Diametro_externo", "comprimento", "tipo", 0, q, "Diâmetro externo", "se(Diametro_produto > 0; Diametro_produto; Diametro + 2 * Espessura_parede)"),
p("Volume_real", "volume", "tipo", 0, r, "Volume útil desenhado (moldado)", "pi() * Diametro ^ 2 / 4 * Profundidade_util"),
p("Cota_saida", "comprimento", "tipo", 0, r, "Geratriz inferior da saída, a partir do fundo", "se(Cota_saida_produto > 0; Cota_saida_produto; Espessura_fundo + Profundidade_util)"),
p("Cota_entrada", "comprimento", "tipo", 0, r, "Geratriz inferior da entrada, a partir do fundo", "se(Cota_entrada_produto > 0; Cota_entrada_produto; Cota_saida + Desnivel_ES)"),
p("Altura_total", "comprimento", "tipo", 0, q, "Altura total", "se(Altura_produto > 0; Altura_produto; Espessura_fundo + Profundidade_util + Desnivel_ES + Altura_livre + Espessura_tampa)")
]).concat(u(O));
return {
id: "hid-tanque-cil-" + (O === "esgoto" ? "esgoto" : "agua"), nome: "Tanque cilíndrico paramétrico (" + (O === "esgoto" ? "esgoto" : "água") + ")",
categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: [O],
descricao: "Tanque cilíndrico: moldado (diâmetro pela fórmula do volume) ou produto do catálogo (cotas do fabricante). Origem = centro do fundo. [Gerada por HidTanques — não editar à mão.]",
agua: O === "esgoto" ? undefined : { tipo: "reservatorio", interior: { raio: v }, fundo: w, extravasor: "Cota_saida", tampa: ["insp", "corpo"] },
parametros: P, tipos: [{ id: "t-padrao", nome: "Cilíndrico", valores: {} }],
solidos: [
{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro_externo / 2", altura: "Altura_total", material: "Material" },
{ id: "insp", nome: "Tampa de inspeção", forma: "cilindro", eixo: "y", x: "0", y: "Altura_total", z: "0", raio: "Tampa_diametro / 2", altura: "Espessura_tampa", material: "Ferro fundido", visivel: "Tampa_diametro > 0" },
o("tubo-ent", "Tubo de entrada", "-Diametro_externo / 2 - 0.2", "Cota_entrada", m),
o("tubo-sai", "Tubo de saída", "Diametro_externo / 2", "Cota_saida", n)
],
conectores: [
{ id: "entrada", nome: "Entrada", sistema: O, dn: "DN_entrada", x: "-Diametro_externo / 2", y: "Cota_entrada", z: "0", porta: O === "esgoto" ? "" : "alimentacao", papel: "entrada", dir: k("esq"), origemPos: "desenho" },
{ id: "saida", nome: "Saída", sistema: O, dn: "DN_saida", x: "Diametro_externo / 2", y: "Cota_saida", z: "0", papel: "saida", dir: k("dir"), origemPos: "desenho",
aConferir: O === "esgoto" ? "" : "saída na cota do nível útil (lâmina), não a distribuição de reservatório" }
].concat(O === "esgoto" ? [] : l("Diametro_externo / 2", "", "Diametro_externo / 2")),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tanque cilíndrico" }
};
}
function z() {
return {
id: "hid-sumidouro", nome: "Sumidouro paramétrico", categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: ["esgoto"],
descricao: "Sumidouro cilíndrico: a profundidade útil sai da área de infiltração (vazão ÷ coeficiente do ensaio) e do diâmetro. Origem = centro do fundo (sob a brita). [Gerada por HidTanques.]",
parametros: [
p("Funcao", "texto", "instancia", "Sumidouro", r, "Função"),
p("Vazao_L_dia", "numero", "instancia", 1, r, "Vazão de efluente que esta unidade recebe (L/dia) — vem do HidTrat"),
p("Coef_infiltracao", "numero", "instancia", 1, r, "Taxa máxima de aplicação (L/m².dia) — da Tabela N.1 da 17076 pelo ensaio de percolação"),
p("Area_infiltracao", "area", "tipo", 0, r, "Área de infiltração = vazão ÷ coeficiente", "Vazao_L_dia / Coef_infiltracao"),
p("Diametro", "comprimento", "instancia", 1, q, "Diâmetro interno — vem do motor (limitado pela profundidade máxima)"),
p("Profundidade_util", "comprimento", "tipo", 0, q, "Altura útil abaixo da entrada: A = π·D²/4 + π·D·H", i("(Area_infiltracao - pi() * Diametro ^ 2 / 4) / (pi() * Diametro)")),
p("Brita", "comprimento", "instancia", 0, q, "Camada de brita no fundo (a 17076 não fixa; 0 = sem camada)"),
p("Altura_entrada", "comprimento", "instancia", 0.3, q, "Da entrada até a tampa — GEOMETRIA DE RESERVA"),
p("Espessura_parede", "comprimento", "tipo", 0.1, s, "Anel/parede — GEOMETRIA DE RESERVA"),
p("DN_entrada", "numero", "instancia", 0, r, "DN da entrada (mm); 0 = o dimensionamento define"),
p("Cota_entrada", "comprimento", "tipo", 0, r, "Geratriz inferior da entrada, a partir do fundo", "Brita + Profundidade_util"),
p("Altura_total", "comprimento", "tipo", 0, q, "Altura total", "Brita + Profundidade_util + Altura_entrada"),
p("Material", "material", "tipo", "Concreto pré-moldado (anéis)", "Materiais", "Material"),
p("Conferir", "texto", "tipo", "Espessura do anel e altura acima da entrada são geometria de reserva.", r, "O que conferir"),
p("A_conferir", "simnao", "tipo", true, r, "Há cota de reserva a conferir")
],
tipos: [{ id: "t-padrao", nome: "Sumidouro", valores: {} }],
solidos: [
{ id: "corpo", nome: "Anéis", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro / 2 + Espessura_parede", altura: "Altura_total", material: "Material" },
{ id: "brita", nome: "Brita", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro / 2", altura: "Brita", material: "Brita", visivel: "Brita > 0" },
{ id: "tampa", nome: "Tampa de inspeção", forma: "cilindro", eixo: "y", x: "0", y: "Altura_total", z: "0", raio: "(Diametro / 2 + Espessura_parede) * 0.35", altura: "0.06", material: "Ferro fundido" },
o("tubo-ent", "Tubo de entrada", "-(Diametro / 2 + Espessura_parede) - 0.2", "Cota_entrada", m)
],
conectores: [{ id: "entrada", nome: "Entrada", sistema: "esgoto", dn: "DN_entrada", x: "-(Diametro / 2 + Espessura_parede)", y: "Cota_entrada", z: "0", papel: "entrada", dir: k("esq"), origemPos: "desenho" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Sumidouro" },
servicos: [{ id: "escavacao", descricao: "Escavação", unidade: "m3", quantidade: "pi() * (Diametro / 2 + Espessura_parede) ^ 2 * Altura_total" }]
};
}
function A() {
return {
id: "hid-vala-infiltracao", nome: "Vala de infiltração paramétrica", categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: ["esgoto"],
descricao: "Vala: o comprimento sai da vazão ÷ (coeficiente do ensaio × largura × nº de valas). Origem = centro do fundo. [Gerada por HidTanques.]",
parametros: [
p("Funcao", "texto", "instancia", "Vala de infiltração", r, "Função"),
p("Vazao_L_dia", "numero", "instancia", 1, r, "Vazão de efluente (L/dia) — vem do HidTrat"),
p("Coef_infiltracao", "numero", "instancia", 1, r, "Taxa máxima de aplicação (L/m².dia) — da Tabela N.1 da 17076 pelo ensaio de percolação"),
p("Largura", "comprimento", "instancia", 1, q, "Largura útil — vem do motor (mínima da norma ou módulo do catálogo)"),
p("N_valas", "inteiro", "instancia", 1, q, "Número de valas entre as quais a vazão se divide (1 = esta vala recebe a vazão informada)"),
p("Comprimento", "comprimento", "tipo", 0, q, "Comprimento = vazão ÷ (coeficiente × largura × nº de valas)", i("Vazao_L_dia / (Coef_infiltracao * Largura * N_valas)")),
p("Altura", "comprimento", "instancia", 1, q, "Altura da vala — vem do motor (faixa da norma)"),
p("DN_distribuicao", "numero", "instancia", 0, r, "DN do tubo de distribuição (mm); 0 = a definir"),
p("Material", "material", "tipo", "Brita", "Materiais", "Material")
],
tipos: [{ id: "t-padrao", nome: "Vala", valores: {} }],
solidos: [{ id: "vala", nome: "Vala (brita)", forma: "caixa", x: "0", y: "0", z: "0", dx: "Comprimento", dy: "Altura", dz: "Largura", material: "Material" }],
conectores: [{ id: "entrada", nome: "Entrada", sistema: "esgoto", dn: "DN_distribuicao", x: "-Comprimento / 2", y: "Altura", z: "0", papel: "entrada", dir: k("esq"), origemPos: "desenho" }],
quantitativo: { unidade: "m", quantidade: "Comprimento", codigo: "", fonte: "", descricao: "Vala de infiltração" }
};
}
var B = null;
function C() {
if (B) return B;
B = [x("esgoto"), x("agua_fria"), y("esgoto"), y("agua_fria"), z(), A()];
return B;
}
function D(O) { var P = C(); for (var Q = 0; Q < P.length; Q++) if (P[Q].id === O) return P[Q]; return null; }
function E() { return C().map(function (O) { return O.id; }); }
function F(O) {
var P = O.sistema === "agua_fria";
if (O.forma === "sumidouro") return "hid-sumidouro";
if (O.forma === "vala") return "hid-vala-infiltracao";
if (O.forma === "cilindrica") return P ? "hid-tanque-cil-agua" : "hid-tanque-cil-esgoto";
if (O.forma === "retangular" || O.forma === "prismatica") return P ? "hid-tanque-ret-agua" : "hid-tanque-ret-esgoto";
return null;
}
function G(O) {
var P = F(O);
if (!P) return null;
var Q = g(O.param || {});
if (O.nome) Q.Funcao = O.nome;
return { famId: P, tipoId: "t-padrao", inst: Q };
}
function H(O) {
var P = G(O), Q = c();
if (!P || !Q) return { ok: false, erros: [!P ? "unidade sem família (forma \"" + O.forma + "\")" : "js/familia.js não carregou"] };
var R = Q.avaliar(D(P.famId), P.tipoId, P.inst);
R.famId = P.famId;
return R;
}
function I(O) {
var P = {}, Q = [];
d(O).forEach(function (R) { var S = F(R); if (S && !P[S]) { P[S] = 1; Q.push(g(D(S))); } });
return Q;
}
function J(O, P) {
var Q = D(O), R = b("OpFormato", "./opformato.js");
if (!Q) throw new Error("hidtanques: família \"" + O + "\" não existe");
if (!R) throw new Error("hidtanques: js/opformato.js não carregou");
return R.familiaParaArquivo(Q, P || { autor: "RA Engenharia", descricao: Q.nome + " — tanque paramétrico do tratamento" });
}
function K(O, P) { var Q = d(O.conectores); for (var R = 0; R < Q.length; R++) if (Q[R].id === P) return Q[R]; return null; }
function L(O, P, Q) {
if (e(O.declividade, null) != null) return e(O.declividade, null);
var R = b("HidNormas", "./hidnormas.js"), S = e(O.dn, null);
if (R && S != null) {
var T = R.linhas("es.declividade_minima", {}) || [], U = null;
T.forEach(function (V) { if (U == null && (V.dn_max === "*" || e(V.dn_max, 0) >= S)) U = e(V.declividade_pct, null); });
if (U != null) { P.push({ gravidade: "info", texto: "ligações entre unidades com a declividade mínima do esgoto para DN " + S + ": " + U + " % (es.declividade_minima)", corrigir: null }); return U / 100; }
}
Q.push({ chave: "opc.declividade", motivo: "sem a declividade da chegada (nem DN para a mínima da norma) as cotas de fundo ficam no nível da chegada" });
P.push({ gravidade: "aviso", texto: "declividade das ligações não informada: unidades no mesmo nível da chegada (cotas de fundo NÃO definitivas)", corrigir: { texto: "informar opc.declividade (m/m) ou opc.dn (o DN do coletor) para usar a mínima da norma" } });
return 0;
}
function M(O, P) {
P = P || {};
var Q = P.origem || { x: 0, y: 0, z: 0 }, R = P.prefixo || "trat", S = e(P.espacamento_m, 0), T = [], U = [];
var V = L(P, T, U), W = [], X = [], Y = [], Z = {}, _ = [];
d(O).forEach(function (ia) {
if (ia.forma === "sumidouro" || ia.forma === "vala") _.push(ia);
else { var ja = ia.linha || 0; (Z[ja] = Z[ja] || []).push(ia); }
});
if (S === 0) T.push({ gravidade: "aviso", texto: "espaçamento entre unidades não informado: encostadas", corrigir: { texto: "informar opc.espacamento_m (afastamento mínimo da norma entre tanque, filtro e disposição)" } });
function $(ia, ja, ka, la) {
if (!(e(la, 0) > 0)) { T.push({ gravidade: "aviso", texto: "ligação " + ia + " sem DN: não criada", corrigir: { texto: "informar opc.dn (DN do coletor que chega) ou o DN de saída da unidade" } }); return; }
W.push({ op: "trecho", id: ia, sistema: "esgoto", material: "pvc_esgoto", dn: la, p1: { x: f(ja.x), y: f(ja.y), z: f(ja.z) }, p2: { x: f(ka.x), y: f(ka.y), z: f(ka.z) } });
X.push({ op: "apagar", id: ia });
}
function aa(ia, ja, ka, la, ma) {
var na = H(ia);
if (!na.ok) { T.push({ gravidade: "erro", texto: "família de " + ia.id + " não avaliou: " + d(na.erros).join("; "), corrigir: null }); return null; }
var oa = K(na, "entrada"), pa = K(na, "saida"), qa = na.caixa || { x0: 0, x1: 0, z0: 0, z1: 0 };
var ra = ma != null && oa ? ma - oa.x : ja - qa.x0, sa = la - (oa ? oa.y : 0), ta = R + "-" + ia.id, ua = G(ia);
W.push({ op: "familia", id: ta, famId: ua.famId, tipoId: ua.tipoId, x: f(ra), y: f(sa), z: f(ka), rotY: 0, inst: ua.inst });
X.push({ op: "apagar", id: ta });
var va = { id: ta, unidade: ia.id, famId: ua.famId, x: f(ra), y: f(sa), z: f(ka), cotaFundo: f(sa), cotaEntrada: oa ? f(sa + oa.y) : null, cotaSaida: pa ? f(sa + pa.y) : null,
entrada: oa ? { x: ra + oa.x, y: sa + oa.y, z: ka + oa.z } : null, saida: pa ? { x: ra + pa.x, y: sa + pa.y, z: ka + pa.z } : null, xMax: ra + qa.x1, larguraZ: qa.z1 - qa.z0 };
Y.push(va);
return va;
}
var ba = Object.keys(Z).sort(), ca = e(Q.z, 0), da = e(Q.x, 0), ea = [];
ba.forEach(function (ia, ja) {
var ka = Z[ia], la = e(Q.y, 0), ma = null, na = 0;
ka.forEach(function (oa, pa) {
var qa;
if (pa === 0) {
var ra = ca - e(Q.z, 0);
la = e(Q.y, 0) - V * Math.abs(ra);
qa = aa(oa, null, ca, la, e(Q.x, 0));
if (qa && ja > 0) $(R + "-lig-chegada-" + ia, { x: e(Q.x, 0), y: e(Q.y, 0), z: e(Q.z, 0) }, qa.entrada, e(P.dn, oa.param && oa.param.DN_entrada));
} else {
var sa = ma.xMax + S, ta = aa(oa, sa, ca, 0, null);
if (!ta) return;
var ua = Math.abs(ta.entrada.x - ma.saida.x), va = ma.saida.y - V * ua;
W.pop(); X.pop(); Y.pop();
qa = aa(oa, sa, ca, va, null);
if (qa) $(R + "-lig-" + ma.unidade + "-" + oa.id, ma.saida, qa.entrada, e(P.dn, oa.param && oa.param.DN_entrada));
}
if (!qa) return;
na = Math.max(na, qa.larguraZ);
if (qa.xMax > da) da = qa.xMax;
ma = qa;
});
if (ma && ma.saida) ea.push(ma);
ca += na + S;
});
var fa = e(Q.z, 0), ga = da + S, ha = ea[0];
_.forEach(function (ia) {
var ja = aa(ia, ga, fa, 0, null);
if (!ja) return;
var ka = ha && ha.saida ? ha.saida.y - V * (Math.abs(ja.entrada.x - ha.saida.x) + Math.abs(ja.entrada.z - ha.saida.z)) : e(Q.y, 0);
W.pop(); X.pop(); Y.pop();
var la = aa(ia, ga, fa, ka, null);
if (la && ha) $(R + "-lig-" + ha.unidade + "-" + ia.id, ha.saida, la.entrada, e(P.dn, ia.param && (ia.param.DN_entrada || ia.param.DN_distribuicao)));
if (la) fa += la.larguraZ + Math.max(S, e(ia.espacamento_m, 0));
});
if (_.length && ea.length > 1) T.push({ gravidade: "info", texto: "as " + ea.length + " linhas em paralelo descarregam na disposição pela linha 1: modelar a caixa de reunião/distribuição", corrigir: { texto: "colocar caixa de passagem entre os filtros e a disposição" } });
return { ops: W, opsDesfazer: X.reverse(), posicoes: Y, avisos: T, pendencias: U, declividade: V, familias: I(O) };
}
var N = { VERSAO: 1, familias: C, porId: D, ids: E, famIdDe: F, instancia: G, avaliar: H, familiasDoConjunto: I,
paraOpfam: J, opsConjunto: M, PSET: h, TETO: i };
a.HidTanques = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
