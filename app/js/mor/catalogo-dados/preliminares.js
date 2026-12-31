/*RA:84d4857bdf4bf5dd5b15747410e927ab:7bfc028ac8770e62e026ce23829a61d4*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
(b.etapas = b.etapas || []).push({
id: "preliminares", etapa: "SERVIÇOS PRELIMINARES", ordem: 1,
premissas: ["Placa de obra 2,00 × 1,00 m; canteiro dimensionado pela área construída (barracão de 6 m² até 150 m², 9 m² acima)."],
perguntas: [],
itens: [
{ chave: "limpeza", cod: "limpeza", qtd: "Ap*1.5", formula: "Ap × 1,5 (projeção + faixa de trabalho)", intencao: "limpeza do terreno" },
{ chave: "locacao", cod: "locacao", qtd: "P+12", formula: "P + 12 (gabarito afastado 1,50 m)", intencao: "locação da obra gabarito" },
{ chave: "placa", cod: "placa", qtd: "2", formula: "placa 2,00 × 1,00 m", intencao: "placa de obra" },
{ chave: "ligacaoProvisoria", qtd: "1", desc: "LIGAÇÃO PROVISÓRIA DE ÁGUA E ENERGIA ELÉTRICA PARA CANTEIRO DE OBRA", un: "un", formula: "1 conjunto (água e energia provisórias)", intencao: "ligação provisória água energia canteiro" },
{ chave: "barracao", qtd: "se(area>150,9,6)", desc: "BARRACÃO DE OBRA PARA DEPÓSITO E SANITÁRIO, EM CHAPA DE MADEIRA COMPENSADA", un: "m²", formula: "9 m² (obra acima de 150 m²) ou 6 m² (até 150 m²)", intencao: "barracão de obra depósito sanitário" },
{ chave: "mobilizacao", quando: "modo!='legado'", qtd: "1", desc: "MOBILIZAÇÃO E DESMOBILIZAÇÃO DE CANTEIRO DE OBRAS (EQUIPE, EQUIPAMENTOS E FERRAMENTAS)", un: "vb", formula: "1 verba — o valor depende da distância e do porte; compor no orçamento", intencao: "mobilização desmobilização canteiro" },
{ chave: "art", quando: "modo!='legado'", qtd: "1", desc: "ART/RRT DE EXECUÇÃO DA OBRA (TAXA DO CONSELHO PROFISSIONAL)", un: "un", formula: "1 por obra — a taxa depende do valor do contrato e da tabela vigente do conselho", intencao: "ART RRT execução obra taxa" }
]
});
if (typeof module !== "undefined" && module.exports) module.exports = b.etapas;
})(typeof window !== "undefined" ? window : globalThis);
