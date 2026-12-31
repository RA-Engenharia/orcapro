/*RA:c253fc01fc02800088138b0d1d25e698:cc8226ca38940d849059f221c76f3f7b*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
function c(e, f, g, h, i, j) {
var k = { chave: e, quando: i || "", qtd: null, formula: g, intencao: h }, l;
if (f) k.cod = f;
if (j) for (l in j) if (Object.prototype.hasOwnProperty.call(j, l)) k[l] = j[l];
return k;
}
var d = (b.etapas = b.etapas || []);
d.push({
id: "demolicoes", etapa: "DEMOLIÇÕES E RETIRADAS", ordem: 1.2, novo: true,
premissas: ["Medir no local: o que sai (alvenaria, revestimento, piso, forro, telhas, calhas) e o que se reaproveita. A remoção do entulho acompanha em caçamba."],
perguntas: [],
itens: [
c("demolicaoAlvenaria", "demolAlv", "volume de alvenaria a demolir (levantamento no local)", "demolição de alvenaria de bloco furado sem reaproveitamento", ""),
c("demolicaoRevestimento", "demolCer", "área de revestimento cerâmico a demolir (levantamento)", "demolição de revestimento cerâmico", ""),
c("demolicaoPiso", "demolPiso", "volume de piso de concreto a demolir (levantamento)", "demolição de piso de concreto simples", ""),
c("retiradaTelhas", "retTelha", "área de telhado a retirar (levantamento)", "remoção de telhas", ""),
c("retiradaForro", "retForro", "área de forro a retirar (levantamento)", "remoção de forro de gesso", ""),
c("retiradaCalhas", "retCalha", "comprimento de calhas e rufos a retirar (levantamento)", "remoção de calhas e rufos", ""),
c("retiradaEntulhoReforma", "entulhoA", "volume de entulho: soma dos volumes demolidos × empolamento", "remoção de entulho classe A caçamba", "", { implicito: true, porque: "tudo o que se demole vira entulho e precisa de caçamba e destino licenciado" })
]
});
d.push({
id: "acessibilidade", etapa: "ACESSIBILIDADE", ordem: 26, novo: true,
premissas: ["Rotas acessíveis, sanitários e sinalização (NBR 9050) seguem o projeto de acessibilidade: as quantidades ficam pendentes."],
perguntas: [],
itens: [
c("pisoTatil", "podo", "metros quadrados de piso tátil de alerta e direcional (projeto)", "piso podotátil de alerta ou direcional de concreto", ""),
c("rampaAcessivel", "rampa", "metros quadrados de rampa (projeto)", "rampa de acessibilidade em concreto", ""),
c("corrimaoAcessivel", "corrimao", "metros de corrimão duplo (projeto)", "corrimão duplo fixado em parede", ""),
c("barraApoio", "barraL70", "nº de barras de apoio dos sanitários acessíveis (projeto)", "barra de apoio em L em aço inox", "")
]
});
d.push({
id: "areasext", etapa: "ÁREAS EXTERNAS E PAISAGISMO", ordem: 27, novo: true,
premissas: ["Áreas externas, paisagismo e playground seguem o projeto de implantação: as quantidades ficam pendentes."],
perguntas: [],
itens: [
c("calcadaExterna", "calcada", "metros quadrados de calçada e passeios (implantação)", "execução de passeio calçada de concreto", ""),
c("gramaExterna", "grama", "metros quadrados de gramado (implantação)", "plantio de grama batatais em placas", ""),
c("arvoresExternas", "arvore", "nº de árvores (projeto de paisagismo)", "plantio de árvore ornamental", "")
]
});
if (typeof module !== "undefined" && module.exports) module.exports = b.etapas;
})(typeof window !== "undefined" ? window : globalThis);
