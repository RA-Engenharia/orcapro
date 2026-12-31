/*RA:8c2bae0934aaa5037281e4a038b96e27:f8506b7bb7de4032b419fa0028465277*/
(function (a) {
"use strict";
function b(j) { return typeof j === "number" && isFinite(j); }
function c(j, k) { return "valor conferido no texto da NBR " + j + ":" + k + " (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar)"; }
var d = "NBR 7182: o exemplar de consulta é de 2016; a edição vigente é a de 02/2025 (as energias de compactação normal, intermediária e modificada são definidas nessa norma; a energia a usar é definição do projeto).";
var e = { alturaObrigatoria: 1.0, volumeObrigatorio: 1000, camadaMax: 0.30, umidadeTol: 3, grauMin: 95, porCompactacaoM3: 1000, porInSituM3: 500, ensaiosPorFaixa: 9, minInSituPorDia: 2, escavacaoBerma: 5.0 };
function f(j, k) {
j = Number(j); k = Number(k);
if (!b(j) || !(j > 0)) return null;
var l = [];
if (b(k) && k > e.alturaObrigatoria + 1e-9) l.push("altura do aterro " + k.toFixed(2).replace(".", ",") + " m acima de 1,0 m (3.1 b)");
if (j > e.volumeObrigatorio + 1e-9) l.push("volume " + j.toFixed(0).replace(".", ",") + " m³ acima de 1 000 m³ (3.1 c)");
var m = l.length > 0;
var n = e.ensaiosPorFaixa * Math.ceil(j / e.porCompactacaoM3 - 1e-9), o = e.ensaiosPorFaixa * Math.ceil(j / e.porInSituM3 - 1e-9);
return {
requisitos: ["grau de compactação mínimo de 95 % (NBR 5681:2015 4.2 e), ou o mais elevado que a especificação da obra pedir",
"umidade de compactação na umidade ótima do ensaio, com variação de no máximo 3 % para mais ou para menos (4.2 d)",
"camada compactada com no máximo 0,30 m de espessura (4.2 c)"],
ensaios: { compactacao: n, insitu: o, minInSituPorDia: e.minInSituPorDia,
texto: "mínimo de " + n + " ensaios de compactação (9 por 1 000 m³ do mesmo material, NBR 5681:2015 4.1 a) e " + o + " de massa específica aparente seca in situ (9 por 500 m³ compactados, 4.1 b), com ao menos 2 ensaios in situ por dia de execução; acima de 9 000 m³ (compactação) e 4 500 m³ (in situ) a norma acrescenta um ensaio: conferir." },
controleObrigatorio: m, motivos: l,
aviso: m ? "controle tecnológico obrigatório (NBR 5681 3.1) e projeto geotécnico (3.2/NBR 8044): " + l.join("; ") + "." : null,
avisoSuporte: "Se o aterro tem responsabilidade de suporte de fundações, pavimentos ou estruturas de contenção, o controle tecnológico é obrigatório mesmo abaixo de 1,0 m e 1 000 m³ (NBR 5681:2015 3.1 a).",
notaProctor: d, ressalva: c("5681", "2015") };
}
function g(j, k) {
j = Number(j);
if (!b(j) || !(j > e.escavacaoBerma + 1e-9) || k) return null;
return "corte com " + j.toFixed(2).replace(".", ",") + " m de profundidade, acima de 5,00 m, sem banqueta/berma: a NBR 9061:1985 (7.3.4) torna obrigatório o uso de patamares (bermas ou plataformas) em escavações com mais de 5,00 m (" + c("9061", "1985") + ").";
}
function h(j, k) {
if (!j) return "";
k = k || function (l) { return String(l); };
return "<ul><li>" + j.requisitos.map(k).join("</li><li>") + "</li><li>" + k(j.ensaios.texto) + "</li><li>" + k(j.notaProctor) + "</li></ul>" +
(j.aviso ? "<div class='cx'>" + k(j.aviso) + "</div>" : "") + "<p class='nota'>" + k(j.avisoSuporte) + " " + k(j.ressalva) + ".</p>";
}
var i = { VERSAO: 1, LIM: e, ressalva: c, NOTA_7182: d, especAterro: f, avisoCorte: g, paragrafoHtml: h };
a.InfNbrSolo = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
