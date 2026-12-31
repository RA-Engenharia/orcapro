/*RA:7e2043dbcc7338e852ed8d3e48a674a0:e8f299f9c6470be89b4cd49fb29b54d1*/
(function (a) {
"use strict";
function b(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require(M); } catch (N) {} }
return null;
}
function c() { return b("Familia", "./familia.js"); }
function d(L) { return Array.isArray(L) ? L : []; }
function e(L, M) { var N = Number(L); return L !== null && L !== undefined && L !== "" && isFinite(N) ? N : M; }
function f(L) { return Math.round(L * 10000) / 10000; }
function g(L) { return JSON.parse(JSON.stringify(L)); }
var h = "RA_Hidro";
function i(L) { return "teto((" + L + ") * 100 - 0,0000001) / 100"; }
var j = { esq: [-1, 0, 0], dir: [1, 0, 0], cima: [0, 1, 0], frente: [0, 0, 1], parede: [0, 0, -1] };
function k(L) { var M = j[L]; return { x: M[0], y: M[1], z: M[2] }; }
function l(L, M, N) {
return [
{ id: "distribuicao", nome: "Distribuição (perto do fundo, acima dele)", sistema: "agua_fria", dn: "DN_distribuicao", x: L, y: "Espessura_fundo + Profundidade_util * 0.1", z: "0",
porta: "distribuicao", papel: "saida", dir: k("dir"), origemPos: "desenho", aConferir: "tanque paramétrico: altura = 10% da lâmina útil acima do fundo (para não puxar sedimento); o RT define" },
{ id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: "DN_extravasor", x: "0", y: "Cota_entrada + Altura_livre / 2", z: N,
porta: "extravasor", papel: "saida", dir: k("frente"), origemPos: "desenho", aConferir: "tanque paramétrico: entre a entrada e a laje (metade da folga livre); o RT define" },
{ id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: "DN_limpeza", x: "0", y: "Espessura_fundo", z: "-" + N,
porta: "limpeza", papel: "saida", dir: k("parede"), origemPos: "desenho", aConferir: "tanque paramétrico: rente ao fundo interno; o RT define" },
{ id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: "DN_ventilacao", x: "0", y: "Altura_total", z: "0",
porta: "ventilacao", papel: "respiro", dir: k("cima"), opcional: true, origemPos: "desenho", aConferir: "opcional (a tampa já respira); no topo do tanque" }
];
}
var m = "se(DN_entrada > 0; DN_entrada / 2000; 0.05)", n = "se(DN_saida > 0; DN_saida / 2000; 0.05)";
function o(L, M, N, O, P) {
return { id: L, nome: M, forma: "cilindro", eixo: "x", x: N, y: O + " + " + P, z: "0", raio: P, altura: "0.2", material: "PVC" };
}
function p(L, M, N, O, P, Q, R) {
var S = { nome: L, tipoDado: M, escopo: N, valor: O, grupo: P, descricao: Q };
if (R) S.formula = R;
return S;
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
function u(L) {
var M = t().concat([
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
]);
var N = [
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
N.push(o("tubo-ent", "Tubo de entrada", "-Comprimento_externo / 2 - 0.2", "Cota_entrada", m));
N.push(o("tubo-sai", "Tubo de saída", "Comprimento_externo / 2", "Cota_saida", n));
for (var O = 1; O <= 3; O++) {
N.push({ id: "div" + O, nome: "Parede divisória " + O, forma: "caixa", x: "-Comprimento / 2 + " + O + " * Comprimento / Compartimentos", y: "Espessura_fundo", z: "0",
dx: "Espessura_parede", dy: "Profundidade_util", dz: "Largura", material: "Material", visivel: "Compartimentos > " + O });
}
return {
id: "hid-tanque-ret-" + (L === "esgoto" ? "esgoto" : "agua"), nome: "Tanque retangular paramétrico (" + (L === "esgoto" ? "esgoto" : "água") + ")",
categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: [L],
descricao: "Tanque moldado no local que se dimensiona pela vazão e pelo tempo de detenção (fórmulas). Origem = centro do fundo externo. [Gerada por HidTanques — não editar à mão.]",
parametros: M, tipos: [{ id: "t-padrao", nome: "Moldado no local", valores: {} }], solidos: N,
conectores: [
{ id: "entrada", nome: "Entrada", sistema: L, dn: "DN_entrada", x: "-Comprimento_externo / 2", y: "Cota_entrada", z: "0", porta: L === "esgoto" ? "" : "alimentacao", papel: "entrada", dir: k("esq"), origemPos: "desenho" },
{ id: "saida", nome: "Saída", sistema: L, dn: "DN_saida", x: "Comprimento_externo / 2", y: "Cota_saida", z: "0", papel: "saida", dir: k("dir"), origemPos: "desenho",
aConferir: L === "esgoto" ? "" : "saída na cota do nível útil (lâmina), não a distribuição de reservatório" }
].concat(L === "esgoto" ? [] : l("Comprimento_externo / 2", "", "Largura_externa / 2")),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tanque retangular moldado no local" },
servicos: [
{ id: "escavacao", descricao: "Escavação", unidade: "m3", quantidade: "Comprimento_externo * Largura_externa * Altura_total" },
{ id: "concreto", descricao: "Concreto do casco", unidade: "m3", quantidade: "Volume_concreto" }
]
};
}
function v(L) {
var M = t().concat([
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
]);
return {
id: "hid-tanque-cil-" + (L === "esgoto" ? "esgoto" : "agua"), nome: "Tanque cilíndrico paramétrico (" + (L === "esgoto" ? "esgoto" : "água") + ")",
categoria: "equipamento", hospedagem: "livre", pset: h, origem: "HidTanques", sistemas: [L],
descricao: "Tanque cilíndrico: moldado (diâmetro pela fórmula do volume) ou produto do catálogo (cotas do fabricante). Origem = centro do fundo. [Gerada por HidTanques — não editar à mão.]",
parametros: M, tipos: [{ id: "t-padrao", nome: "Cilíndrico", valores: {} }],
solidos: [
{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro_externo / 2", altura: "Altura_total", material: "Material" },
{ id: "insp", nome: "Tampa de inspeção", forma: "cilindro", eixo: "y", x: "0", y: "Altura_total", z: "0", raio: "Tampa_diametro / 2", altura: "Espessura_tampa", material: "Ferro fundido", visivel: "Tampa_diametro > 0" },
o("tubo-ent", "Tubo de entrada", "-Diametro_externo / 2 - 0.2", "Cota_entrada", m),
o("tubo-sai", "Tubo de saída", "Diametro_externo / 2", "Cota_saida", n)
],
conectores: [
{ id: "entrada", nome: "Entrada", sistema: L, dn: "DN_entrada", x: "-Diametro_externo / 2", y: "Cota_entrada", z: "0", porta: L === "esgoto" ? "" : "alimentacao", papel: "entrada", dir: k("esq"), origemPos: "desenho" },
{ id: "saida", nome: "Saída", sistema: L, dn: "DN_saida", x: "Diametro_externo / 2", y: "Cota_saida", z: "0", papel: "saida", dir: k("dir"), origemPos: "desenho",
aConferir: L === "esgoto" ? "" : "saída na cota do nível útil (lâmina), não a distribuição de reservatório" }
].concat(L === "esgoto" ? [] : l("Diametro_externo / 2", "", "Diametro_externo / 2")),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tanque cilíndrico" }
};
}
function w() {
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
function x() {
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
var y = null;
function z() {
if (y) return y;
y = [u("esgoto"), u("agua_fria"), v("esgoto"), v("agua_fria"), w(), x()];
return y;
}
function A(L) { var M = z(); for (var N = 0; N < M.length; N++) if (M[N].id === L) return M[N]; return null; }
function B() { return z().map(function (L) { return L.id; }); }
function C(L) {
var M = L.sistema === "agua_fria";
if (L.forma === "sumidouro") return "hid-sumidouro";
if (L.forma === "vala") return "hid-vala-infiltracao";
if (L.forma === "cilindrica") return M ? "hid-tanque-cil-agua" : "hid-tanque-cil-esgoto";
if (L.forma === "retangular" || L.forma === "prismatica") return M ? "hid-tanque-ret-agua" : "hid-tanque-ret-esgoto";
return null;
}
function D(L) {
var M = C(L);
if (!M) return null;
var N = g(L.param || {});
if (L.nome) N.Funcao = L.nome;
return { famId: M, tipoId: "t-padrao", inst: N };
}
function E(L) {
var M = D(L), N = c();
if (!M || !N) return { ok: false, erros: [!M ? "unidade sem família (forma \"" + L.forma + "\")" : "js/familia.js não carregou"] };
var O = N.avaliar(A(M.famId), M.tipoId, M.inst);
O.famId = M.famId;
return O;
}
function F(L) {
var M = {}, N = [];
d(L).forEach(function (O) { var P = C(O); if (P && !M[P]) { M[P] = 1; N.push(g(A(P))); } });
return N;
}
function G(L, M) {
var N = A(L), O = b("OpFormato", "./opformato.js");
if (!N) throw new Error("hidtanques: família \"" + L + "\" não existe");
if (!O) throw new Error("hidtanques: js/opformato.js não carregou");
return O.familiaParaArquivo(N, M || { autor: "RA Engenharia", descricao: N.nome + " — tanque paramétrico do tratamento" });
}
function H(L, M) { var N = d(L.conectores); for (var O = 0; O < N.length; O++) if (N[O].id === M) return N[O]; return null; }
function I(L, M, N) {
if (e(L.declividade, null) != null) return e(L.declividade, null);
var O = b("HidNormas", "./hidnormas.js"), P = e(L.dn, null);
if (O && P != null) {
var Q = O.linhas("es.declividade_minima", {}) || [], R = null;
Q.forEach(function (S) { if (R == null && (S.dn_max === "*" || e(S.dn_max, 0) >= P)) R = e(S.declividade_pct, null); });
if (R != null) { M.push({ gravidade: "info", texto: "ligações entre unidades com a declividade mínima do esgoto para DN " + P + ": " + R + " % (es.declividade_minima)", corrigir: null }); return R / 100; }
}
N.push({ chave: "opc.declividade", motivo: "sem a declividade da chegada (nem DN para a mínima da norma) as cotas de fundo ficam no nível da chegada" });
M.push({ gravidade: "aviso", texto: "declividade das ligações não informada: unidades no mesmo nível da chegada (cotas de fundo NÃO definitivas)", corrigir: { texto: "informar opc.declividade (m/m) ou opc.dn (o DN do coletor) para usar a mínima da norma" } });
return 0;
}
function J(L, M) {
M = M || {};
var N = M.origem || { x: 0, y: 0, z: 0 }, O = M.prefixo || "trat", P = e(M.espacamento_m, 0), Q = [], R = [];
var S = I(M, Q, R), T = [], U = [], V = [], W = {}, X = [];
d(L).forEach(function (fa) {
if (fa.forma === "sumidouro" || fa.forma === "vala") X.push(fa);
else { var ga = fa.linha || 0; (W[ga] = W[ga] || []).push(fa); }
});
if (P === 0) Q.push({ gravidade: "aviso", texto: "espaçamento entre unidades não informado: encostadas", corrigir: { texto: "informar opc.espacamento_m (afastamento mínimo da norma entre tanque, filtro e disposição)" } });
function Y(fa, ga, ha, ia) {
if (!(e(ia, 0) > 0)) { Q.push({ gravidade: "aviso", texto: "ligação " + fa + " sem DN: não criada", corrigir: { texto: "informar opc.dn (DN do coletor que chega) ou o DN de saída da unidade" } }); return; }
T.push({ op: "trecho", id: fa, sistema: "esgoto", material: "pvc_esgoto", dn: ia, p1: { x: f(ga.x), y: f(ga.y), z: f(ga.z) }, p2: { x: f(ha.x), y: f(ha.y), z: f(ha.z) } });
U.push({ op: "apagar", id: fa });
}
function Z(fa, ga, ha, ia, ja) {
var ka = E(fa);
if (!ka.ok) { Q.push({ gravidade: "erro", texto: "família de " + fa.id + " não avaliou: " + d(ka.erros).join("; "), corrigir: null }); return null; }
var la = H(ka, "entrada"), ma = H(ka, "saida"), na = ka.caixa || { x0: 0, x1: 0, z0: 0, z1: 0 };
var oa = ja != null && la ? ja - la.x : ga - na.x0, pa = ia - (la ? la.y : 0), qa = O + "-" + fa.id, ra = D(fa);
T.push({ op: "familia", id: qa, famId: ra.famId, tipoId: ra.tipoId, x: f(oa), y: f(pa), z: f(ha), rotY: 0, inst: ra.inst });
U.push({ op: "apagar", id: qa });
var sa = { id: qa, unidade: fa.id, famId: ra.famId, x: f(oa), y: f(pa), z: f(ha), cotaFundo: f(pa), cotaEntrada: la ? f(pa + la.y) : null, cotaSaida: ma ? f(pa + ma.y) : null,
entrada: la ? { x: oa + la.x, y: pa + la.y, z: ha + la.z } : null, saida: ma ? { x: oa + ma.x, y: pa + ma.y, z: ha + ma.z } : null, xMax: oa + na.x1, larguraZ: na.z1 - na.z0 };
V.push(sa);
return sa;
}
var _ = Object.keys(W).sort(), $ = e(N.z, 0), aa = e(N.x, 0), ba = [];
_.forEach(function (fa, ga) {
var ha = W[fa], ia = e(N.y, 0), ja = null, ka = 0;
ha.forEach(function (la, ma) {
var na;
if (ma === 0) {
var oa = $ - e(N.z, 0);
ia = e(N.y, 0) - S * Math.abs(oa);
na = Z(la, null, $, ia, e(N.x, 0));
if (na && ga > 0) Y(O + "-lig-chegada-" + fa, { x: e(N.x, 0), y: e(N.y, 0), z: e(N.z, 0) }, na.entrada, e(M.dn, la.param && la.param.DN_entrada));
} else {
var pa = ja.xMax + P, qa = Z(la, pa, $, 0, null);
if (!qa) return;
var ra = Math.abs(qa.entrada.x - ja.saida.x), sa = ja.saida.y - S * ra;
T.pop(); U.pop(); V.pop();
na = Z(la, pa, $, sa, null);
if (na) Y(O + "-lig-" + ja.unidade + "-" + la.id, ja.saida, na.entrada, e(M.dn, la.param && la.param.DN_entrada));
}
if (!na) return;
ka = Math.max(ka, na.larguraZ);
if (na.xMax > aa) aa = na.xMax;
ja = na;
});
if (ja && ja.saida) ba.push(ja);
$ += ka + P;
});
var ca = e(N.z, 0), da = aa + P, ea = ba[0];
X.forEach(function (fa) {
var ga = Z(fa, da, ca, 0, null);
if (!ga) return;
var ha = ea && ea.saida ? ea.saida.y - S * (Math.abs(ga.entrada.x - ea.saida.x) + Math.abs(ga.entrada.z - ea.saida.z)) : e(N.y, 0);
T.pop(); U.pop(); V.pop();
var ia = Z(fa, da, ca, ha, null);
if (ia && ea) Y(O + "-lig-" + ea.unidade + "-" + fa.id, ea.saida, ia.entrada, e(M.dn, fa.param && (fa.param.DN_entrada || fa.param.DN_distribuicao)));
if (ia) ca += ia.larguraZ + Math.max(P, e(fa.espacamento_m, 0));
});
if (X.length && ba.length > 1) Q.push({ gravidade: "info", texto: "as " + ba.length + " linhas em paralelo descarregam na disposição pela linha 1: modelar a caixa de reunião/distribuição", corrigir: { texto: "colocar caixa de passagem entre os filtros e a disposição" } });
return { ops: T, opsDesfazer: U.reverse(), posicoes: V, avisos: Q, pendencias: R, declividade: S, familias: F(L) };
}
var K = { VERSAO: 1, familias: z, porId: A, ids: B, famIdDe: C, instancia: D, avaliar: E, familiasDoConjunto: F,
paraOpfam: G, opsConjunto: J, PSET: h, TETO: i };
a.HidTanques = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
