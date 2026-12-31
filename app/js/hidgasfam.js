/*RA:1b60d9591dd374ebc19ae42840ba83a6:de871ac6315ed39f003856b7ddf57cca*/
(function (a) {
"use strict";
var b = "Medida de MODELAGEM da RA (sem ficha de fabricante no acervo) — conferir com a peça escolhida.";
function c(g, h, i, j, k, l) {
return {
id: g, previa: "modelador", nome: h, categoria: "acessorio_tubo", hospedagem: "livre",
descricao: i + " Origem no eixo do tubo, X ao longo dele; conectores nas duas faces. " + b + " Orçar pelo fornecedor (sem composição SINAPI mapeada).",
parametros: [
{ nome: "DN", tipoDado: "numero", escopo: "instancia", valor: 22, grupo: "Conexões", descricao: "DN do tubo de cobre em mm (vem do tubo em que entra)" },
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "tipo", valor: k, grupo: "Dimensões", descricao: "Face a face (modelagem)" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Latão", grupo: "Materiais" }
],
tipos: [{ id: "padrao", nome: "Padrão", valores: {} }],
solidos: [{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "x", x: "-Comprimento/2", y: "0", z: "0", raio: j, altura: "Comprimento", material: "Material" }].concat(l || []),
conectores: [
{ id: "e", nome: "Face 1 (entrada)", sistema: "gas", dn: "DN", x: "-Comprimento/2", y: "0", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, bidirecional: g === "ra-gas-registro", origemPos: "catalogo", aConferir: b },
{ id: "s", nome: "Face 2 (saída)", sistema: "gas", dn: "DN", x: "Comprimento/2", y: "0", z: "0", papel: "saida", dir: { x: 1, y: 0, z: 0 }, bidirecional: g === "ra-gas-registro", origemPos: "catalogo", aConferir: b }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: h }
};
}
var d = [
{
id: "ra-gas-abrigo", previa: "modelador", nome: "Abrigo de GLP (2 botijões P13)", categoria: "gas", hospedagem: "livre",
descricao: "Abrigo EXTERNO para 2 botijões P13 (um em uso, um reserva, com troca pelo registro), ventilado por grelhas nas portas, com câmara técnica atrás (regulador e registro de corte geral). O FUNDO (Z = 0) encosta na parede; a saída do gás é um ponto de parede na face de trás. " +
"Fica fora da projeção da edificação, ao ar livre, acessível pela área externa. " + b + " O afastamento a ralos, caixas, ignição e casa de máquinas (NBR 13523) NÃO está no acervo: conferir.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 1.00, grupo: "Dimensões", descricao: "Interna, 2 botijões lado a lado (modelagem)" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.80, grupo: "Dimensões", descricao: "Botijão + câmara técnica atrás (modelagem)" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 1.20, grupo: "Dimensões", descricao: "Total (modelagem)" },
{ nome: "Camara", tipoDado: "comprimento", escopo: "tipo", valor: 0.40, grupo: "Dimensões", descricao: "Câmara técnica atrás dos botijões (regulador + registro de corte geral)" },
{ nome: "Altura_saida", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Conexões", descricao: "Cota da saída da rede (face de trás), do piso do abrigo — premissa da RA, conferir" },
{ nome: "Diametro_botijao", tipoDado: "comprimento", escopo: "tipo", valor: 0.32, grupo: "Dimensões", descricao: "P13 usual (fabricante de GLP, a conferir)" },
{ nome: "Altura_botijao", tipoDado: "comprimento", escopo: "tipo", valor: 0.48, grupo: "Dimensões", descricao: "P13 usual (fabricante de GLP, a conferir)" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Alvenaria", grupo: "Materiais" },
{ nome: "Material_botijao", tipoDado: "material", escopo: "tipo", valor: "Metal", grupo: "Materiais" }
],
tipos: [{ id: "p13x2", nome: "2 × P13 (um em uso, um reserva)", valores: {} }],
solidos: [
{ id: "base", nome: "Laje de base", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura + 0.20", dy: "0.05", dz: "Profundidade", material: "Material" },
{ id: "fundo", nome: "Fundo", forma: "caixa", x: "0", y: "0.05", z: "0.05", dx: "Largura + 0.20", dy: "Altura - 0.05", dz: "0.10", material: "Material" },
{ id: "latE", nome: "Lateral esquerda", forma: "caixa", x: "-Largura/2 - 0.05", y: "0.05", z: "Profundidade/2", dx: "0.10", dy: "Altura - 0.05", dz: "Profundidade", material: "Material" },
{ id: "latD", nome: "Lateral direita", forma: "caixa", x: "Largura/2 + 0.05", y: "0.05", z: "Profundidade/2", dx: "0.10", dy: "Altura - 0.05", dz: "Profundidade", material: "Material" },
{ id: "teto", nome: "Tampa", forma: "caixa", x: "0", y: "Altura", z: "Profundidade/2", dx: "Largura + 0.20", dy: "0.05", dz: "Profundidade", material: "Material" },
{ id: "b1", nome: "Botijão 1 (em uso)", forma: "cilindro", eixo: "y", x: "-Largura/4", y: "0.05", z: "Camara + Diametro_botijao/2", raio: "Diametro_botijao/2", altura: "Altura_botijao", material: "Material_botijao" },
{ id: "b2", nome: "Botijão 2 (reserva)", forma: "cilindro", eixo: "y", x: "Largura/4", y: "0.05", z: "Camara + Diametro_botijao/2", raio: "Diametro_botijao/2", altura: "Altura_botijao", material: "Material_botijao" },
{ id: "grelha", nome: "Grelha de ventilação (portas)", forma: "caixa", x: "0", y: "0.10", z: "Profundidade - 0.01", dx: "Largura", dy: "Altura - 0.30", dz: "0.02", material: "Metal" }
],
conectores: [
{ id: "saida", nome: "Saída da rede de gás (cobre)", sistema: "gas", dn: 22, x: "Largura/4", y: "Altura_saida", z: "0", papel: "saida", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "cota e posição da saída: modelagem da RA — conferir com o abrigo escolhido" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Abrigo de GLP para 2 botijões P13 (alvenaria, ventilado)" }
},
c("ra-gas-regulador", "Regulador de pressão de GLP", "Regulador de pressão do gás (peça em linha, 1/2\"); a pressão de saída é a do regulador escolhido (premissa 2,8 kPa no memorial).", "0.020", 0.12,
[{ id: "bojo", nome: "Bojo", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "0.045", altura: "0.06", material: "Material" }]),
c("ra-gas-registro", "Registro de esfera para gás", "Registro de esfera para gás (corte geral e ponto de consumo), com alavanca.", "0.018", 0.07,
[{ id: "alavanca", nome: "Alavanca", forma: "caixa", x: "0", y: "0.02", z: "0", dx: "0.07", dy: "0.012", dz: "0.014", material: "Material" }]),
c("ra-gas-ponto", "Ponto de gás com flexível metálico", "Ponto de consumo de gás com ligação por flexível metálico (a ponta da rede: o aparelho se liga aqui).", "0.016", 0.10, [])
];
(function () {
var g = d[3];
g.conectores = [g.conectores[0]];
g.conectores[0].aConferir = b + " A saída é o flexível metálico até o aparelho (fora do modelo).";
})();
var e = { LISTA: d, IDS: d.map(function (g) { return g.id; }), PROV: b };
a.HidGasFam = e;
var f = a.FamiliasRA || (typeof require === "function" ? (function () { try { return require("./familiasra.js"); } catch (g) { return null; } })() : null);
if (f && f.registrar) f.registrar(JSON.parse(JSON.stringify(d)));
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
