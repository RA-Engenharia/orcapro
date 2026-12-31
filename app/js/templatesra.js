/*RA:af9a7e463fba549e65511a83571e63a7:4e2ca530fa3baada1978cc13a0537498*/
(function (a) {
"use strict";
var b = ["Cotas em metros, salvo indicação.", "Níveis em metros, referidos ao piso acabado do térreo (±0,00).",
"Conferir as medidas na obra antes de executar."];
var c = ["Cotas das plantas em centímetros; detalhes em milímetros.", "Níveis em metros.",
"Madeira, ferragens e ligações conforme o memorial de cálculo da obra."];
var d = [
{
id: "ra-tpl-residencial-terreo", nome: "RA — Residencial térreo",
descricao: "Casa térrea em alvenaria de vedação com laje e cobertura: níveis térreo/forro/cobertura, paredes de fachada, internas e de área molhada (camadas do js/alvtipos.js), lajes maciça e pré-moldada, esquadrias e louças da biblioteca RA, plantas e cortes em 1:50.",
niveis: [
{ nome: "Térreo", elevacao: 0, corte: 1.2 },
{ nome: "Forro", elevacao: 2.8, corte: 1.2 },
{ nome: "Cobertura", elevacao: 2.9, corte: 1.2 }
],
tiposParede: [
{ id: "res-fachada", nome: "Fachada · bloco 14", base: "ved-14-fachada", espessura: 0.197, altura: 2.8, funcao: "vedacao" },
{ id: "res-interna", nome: "Interna · bloco cerâmico 14", base: "cer-14-int", espessura: 0.192, altura: 2.8, funcao: "vedacao" },
{ id: "res-molhada", nome: "Área molhada · bloco 14 com cerâmica", base: "ved-14-molhada", espessura: 0.206, altura: 2.8, funcao: "vedacao" },
{ id: "res-divisoria", nome: "Divisória · bloco 9", base: "ved-9-int", espessura: 0.142, altura: 2.8, funcao: "vedacao" }
],
tiposLaje: [
{ id: "laje-macica-10", nome: "Laje maciça 10 cm", espessura: 0.10, material: "Concreto", funcao: "forro" },
{ id: "laje-pre-12", nome: "Laje pré-moldada 12 cm", espessura: 0.12, material: "Concreto", funcao: "forro" },
{ id: "contrapiso-5", nome: "Contrapiso 5 cm", espessura: 0.05, material: "Argamassa", funcao: "piso" }
],
materiais: [
{ nome: "Concreto", cor: "#a9b0b8", classe: "Concreto", pesoEspecifico: 25, fonte: "NBR 6120:2019 — concreto armado 25 kN/m³" },
{ nome: "Bloco cerâmico", cor: "#b5651d", classe: "Cerâmica", pesoEspecifico: 13, fonte: "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³ (js/alvtipos.js)" },
{ nome: "Argamassa", cor: "#c8c2b4", classe: "Concreto", pesoEspecifico: null, fonte: "camadas do js/alvtipos.js (peso por camada lá)" },
{ nome: "Madeira", cor: "#b88a5a", classe: "Madeira", pesoEspecifico: null, fonte: "cor do 3D do OrçaPRO" },
{ nome: "Alumínio", cor: "#c9ced6", classe: "Metal", pesoEspecifico: null, fonte: "cor do 3D do OrçaPRO" },
{ nome: "Vidro", cor: "#9fd3f0", classe: "Vidro", pesoEspecifico: null, fonte: "cor do 3D do OrçaPRO" },
{ nome: "Louça branca", cor: "#f4f4f2", classe: "Cerâmica", pesoEspecifico: null, fonte: "cor do 3D do OrçaPRO" }
],
estilos2d: {
planta: { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo", textoCota: 2.5, unidade: "m", casas: 2, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true, identAmbiente: true, esquemaCores: "nenhum" },
corte: { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo", textoCota: 2.5, unidade: "m", casas: 2, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true, identAmbiente: true, esquemaCores: "nenhum" }
},
prancha: { formato: "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, coluna: [{ titulo: "Notas", itens: b }] },
familias: ["ra-porta-giro", "ra-porta-giro-2f", "ra-porta-correr", "ra-janela-correr", "ra-janela-basculante", "ra-bacia", "ra-lavatorio-coluna", "ra-tanque", "ra-bancada", "ra-caixa-dagua"]
},
{
id: "ra-tpl-estrutura-madeira", nome: "RA — Estrutura de madeira",
descricao: "Estrutura de madeira no padrão RA: peças serradas (vigas, barrotes, caibros) e pilares com as seções e espécies reais, piso seco em placa cimentícia de 40 mm, plantas em cm (1:50) e detalhes em mm (1:25), folha A1.",
niveis: [
{ nome: "Piso (topo do barrote)", elevacao: 0, corte: 1.2 },
{ nome: "Respaldo", elevacao: 3.0, corte: 1.2 }
],
tiposParede: [
{ id: "mad-vedacao-leve", nome: "Vedação leve · drywall 70", base: "crua", nucleo: "drywall_70", espessura: 0.095, altura: 3.0, funcao: "vedacao" }
],
tiposLaje: [
{ id: "piso-seco-40", nome: "Piso seco · placa cimentícia 40 mm", espessura: 0.04, material: "Placa cimentícia", funcao: "piso" }
],
materiais: [
{ nome: "Madeira", cor: "#b88a5a", classe: "Madeira", pesoEspecifico: 10, fonte: "NBR 6120:2019 Tab. 1 — tatajuba 10 kN/m³ (madeira_quiosque.json)" },
{ nome: "Madeira — Pinus CCA", cor: "#d9b77e", classe: "Madeira", pesoEspecifico: 6, fonte: "NBR 6120:2019 Tab. 1 — coníferas C30 6 kN/m³ (Pinus não listado: maior da classe)" },
{ nome: "Aço inox A4", cor: "#d0d4d8", classe: "Metal", pesoEspecifico: 80, fonte: "EN 10088-1 — 1.4401 (AISI 316), 8,0 kg/dm³ (ferragens.json)" },
{ nome: "Placa cimentícia", cor: "#b9bcbf", classe: "Concreto", pesoEspecifico: null, fonte: "conferir no catálogo do fabricante" },
{ nome: "Concreto", cor: "#a9b0b8", classe: "Concreto", pesoEspecifico: 25, fonte: "NBR 6120:2019 — concreto armado 25 kN/m³" }
],
estilos2d: {
planta: { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo", textoCota: 2.5, unidade: "cm", casas: 0, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true, identAmbiente: true, esquemaCores: "nenhum" },
corte: { escala: 25, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo", textoCota: 2.5, unidade: "mm", casas: 0, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true, identAmbiente: true, esquemaCores: "nenhum" }
},
prancha: { formato: "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, coluna: [{ titulo: "Notas", itens: c }] },
familias: ["ra-madeira-viga", "ra-madeira-pilar", "ra-caixa-dagua", "ra-bombup230"]
}
];
function e(g) { return JSON.parse(JSON.stringify(g)); }
var f = {
lista: function () { return d.map(function (g) { return { id: g.id, nome: g.nome, descricao: g.descricao, familias: g.familias.length, tiposParede: g.tiposParede.length, niveis: g.niveis.length }; }); },
obter: function (g, h) {
var i = h || a.FamiliasRA;
var j = null; d.forEach(function (l) { if (l.id === g) j = e(l); });
if (!j) return null;
var k = [];
j.familias = j.familias.map(function (l) { var m = i ? i.obter(l, true) : null; if (!m) k.push(l); return m; }).filter(function (l) { return !!l; });
if (k.length) j.familiasFaltando = k;
return j;
},
arquivo: function (g, h, i) {
i = i || {};
var j = i.OpFormato || a.OpFormato, k = this.obter(g, i.FamiliasRA);
if (!k || !j) return null;
return j.templateParaArquivo(k, h || { app: "OrçaPRO", autor: "RA Engenharia", descricao: k.descricao });
}
};
a.TemplatesRA = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
