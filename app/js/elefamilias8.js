/*RA:eea95a4bde5a1bf30383e1db98f281cd:4e8bbe6334c9716a8406b78d52d726ca*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js"), e = b("EleFamilias3", "./elefamilias3.js"); b("EleFotoEmenda", "./elefotoemenda.js");
var f = e.util.P, g = e.util.comuns, h = e.util.familia, i = "não informado pelo fabricante";
function j(r) { return String(r).replace(".", ","); }
function k(r) { return "https://www.wago.com/br/bornes-e-conectores-de-instalação/conector-de-emenda-com-alavancas/p/" + r; }
var l = [
["221-412", 2, 13.2, 18.6, 8.4, 5.6, 0.2, 4, 32, "11 mm", 11], ["221-413", 3, 18.8, 18.6, 8.4, 5.6, 0.2, 4, 32, "11 mm", 11], ["221-415", 5, 30, 18.6, 8.4, 5.6, 0.2, 4, 32, "11 mm", 11],
["221-612", 2, 16, 21.1, 10.1, 6.9, 0.5, 6, 41, "12 a 14 mm", 13], ["221-613", 3, 22.9, 21.1, 10.1, 6.9, 0.5, 6, 41, "12 a 14 mm", 13], ["221-615", 5, 36.7, 21.1, 10.1, 6.9, 0.5, 6, 41, "12 a 14 mm", 13]
];
var m = f("Alavanca_aberta", "inteiro", 0, "Construção", "0 = todas fechadas; 1, 2, 3… = a via que aparece aberta, da esquerda para a direita", "instancia");
var n = g(f("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a página lida não traz o peso"), "Perfil do corpo, alavanca, entradas e mola: medidos nas fotos do 221-412, na escala das cotas da página");
n.forEach(function (r) { if (r.nome === "Altura_montagem") r.descricao = "Altura da base do conector, a partir do nível do piso"; if (r.nome === "Nivel_fonte") r.valor = "primaria-lida"; });
var o = h({
id: "ele-conector-emenda", nome: "Conector de emenda por alavanca", ifc: "IFCCABLEFITTING",
descricao: "Conector de emenda para condutores de cobre rígidos e flexíveis, com uma alavanca por via, corpo transparente. De 2, 3 e 5 vias, até 4 mm² (32 A) e até 6 mm² (41 A), este para o ramal de chuveiro.",
parametros: [
f("Vias", "inteiro", 2, "Elétrica", "Quantos condutores a peça emenda"), f("Largura_mm", "numero", 13.2, "Dimensões", "Largura (mm)"), f("Profundidade_mm", "numero", 18.6, "Dimensões", "Profundidade, no sentido do condutor (mm)"),
f("Altura_mm", "numero", 8.4, "Dimensões", "Altura (mm)"), f("Passo_mm", "numero", 5.6, "Dimensões", "Distância entre duas vias (mm): (largura do de 5 vias − largura do de 3) ÷ 2"),
f("Secao_min", "numero", 0.2, "Elétrica", "Menor seção do condutor (mm²)"), f("Secao_max", "numero", 4, "Elétrica", "Maior seção do condutor (mm²)"), f("Corrente_A", "numero", 32, "Elétrica", "Corrente nominal (A)"), f("Tensao_V", "numero", 450, "Elétrica", "Tensão nominal (V)"),
f("Decape", "texto", "11 mm", "Uso e manutenção", "Quanto se tira da capa do condutor"), f("Decape_mm", "numero", 11, "Uso e manutenção", "Número impresso na peça (mm)"), f("Faixa_impressa", "texto", "0,2-4 mm²", "Elétrica"), f("Marca_impressa", "texto", "WAGO", "Identificação"), m,
f("Fabricante", "texto", "WAGO", "Identificação"), f("Linha", "texto", "Série 221", "Identificação"), f("Codigo", "texto", "", "Identificação", "Código do produto no fabricante"),
f("Material_corpo", "texto", "Caixa transparente; o plástico não é dito na página lida", "Propriedades físicas"), f("Temperatura", "texto", "Ambiente até 85 °C (T85)", "Propriedades físicas"),
f("Uso", "texto", "Emenda de condutores de cobre em caixa de passagem, forro e ligação de equipamento", "Uso e manutenção"),
f("Instalacao", "texto", "", "Uso e manutenção", "Página do produto"), f("Manutencao", "texto", "O fabricante diz que a conexão por mola dispensa manutenção", "Uso e manutenção", "Página do produto"),
f("Garantia", "texto", i, "Uso e manutenção", "Procurado na página do produto (31/12/2026)"),
f("Preco_pendente", "texto", "a SINAPI 06/2026 não tem conector de emenda por alavanca, nem insumo nem composição: cotar", "Catálogo e preço", "Por que a peça sai sem preço")
].concat(n),
tipos: l.map(function (r) {
return { id: "w" + r[0].replace("-", ""), nome: r[0] + ": " + r[1] + " vias, " + j(r[6]) + " a " + r[7] + " mm², " + r[8] + " A" + (r[7] === 6 ? " (ramal de chuveiro)" : ""), valores: {
Vias: r[1], Largura_mm: r[2], Profundidade_mm: r[3], Altura_mm: r[4], Passo_mm: r[5], Secao_min: r[6], Secao_max: r[7], Corrente_A: r[8], Decape: r[9], Decape_mm: r[10], Faixa_impressa: j(r[6]) + "-" + r[7] + " mm²", Codigo: r[0], Peca_catalogo: r[0],
Uso: "Emenda de condutores de cobre em caixa de passagem, forro e ligação de equipamento" + (r[7] === 6 ? ". No ramal de chuveiro, pela corrente e pela seção: a página do fabricante não cita chuveiro. Conferir se o aparelho pede até 41 A e condutor de até 6 mm²" : ""),
Instalacao: "Tirar " + r[9] + " da capa, levantar a alavanca, encostar o condutor no fundo e baixar a alavanca. Não precisa de terminal na ponta do cabo flexível",
Fonte: "WAGO, página do produto " + r[0] + " e desenho cotado, lidos em 31/12/2026: " + k(r[0]) } };
}),
solidos: [{ id: "peca", nome: "Conector de emenda", forma: "gerada", gerador: "ele_emenda_alavanca", x: "0", y: "Altura_montagem", z: "0", material: "plástico laranja da alavanca",
p: { W: "Largura_mm", D: "Profundidade_mm", H: "Altura_mm", n: "Vias", passo: "Passo_mm", aberta: "Alavanca_aberta", corrente: "Corrente_A", decape: "Decape_mm", secao: "@Faixa_impressa", marca: "@Marca_impressa" },
env: { x: "0", y: "Altura_mm/2000", z: "Profundidade_mm/2000", dx: "Largura_mm/1000", dy: "Altura_mm/1000", dz: "Profundidade_mm/1000" } }]
});
var p = { "plástico laranja da alavanca": "#e45c21" };
if (d && d.CORES) Object.keys(p).forEach(function (r) { if (!d.CORES[r]) d.CORES[r] = p[r]; });
if (c && c.registrar) c.registrar([o]);
var q = { VERSAO: 1, familias: [o], ids: [o.id], MATERIAIS_NOVOS: p };
a.EleFamilias8 = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
