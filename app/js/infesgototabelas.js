/*RA:5fc86ab5a371b5dba8b079d4367af1f5:6b99da2374ee6940742fbd9f6a27e558*/
(function (a) {
"use strict";
var b = [
{ id: "pvc", nome: "PVC (tubo de esgoto enterrado)" }, { id: "pead", nome: "PEAD" }, { id: "concreto", nome: "Concreto" }, { id: "ceramico", nome: "Ceramico (manilha)" },
{ id: "ferro_ductil", nome: "Ferro ductil" }, { id: "prfv", nome: "PRFV" }
];
var c = [150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000];
var d = "SEM FONTE: lista editavel de partida (DN usual); diametro interno = DN ate o projetista informar o do catalogo do fabricante";
function e() { return c.map(function (r) { return { dn: r, interno: r }; }); }
var f = [
{ id: "tauMin", rotulo: "Tensao trativa minima (Pa)" }, { id: "yDmax", rotulo: "Lamina maxima y/D" }, { id: "declMin", rotulo: "Declividade minima (m/m)" }, { id: "diamMin", rotulo: "Diametro minimo (mm)" },
{ id: "recobMin", rotulo: "Recobrimento minimo sobre a geratriz superior (m)" }
];
var g = [
{ id: "velMax", rotulo: "Velocidade maxima (m/s)" }, { id: "kVc", rotulo: "Coeficiente da velocidade critica Vc = k raiz(g Rh)" }, { id: "yDmaxVc", rotulo: "Lamina maxima y/D quando V > Vc" }, { id: "alturaQueda", rotulo: "Degrau a partir do qual ha tubo de queda (m)" },
{ id: "recobMinVia", rotulo: "Recobrimento minimo no leito da via de trafego (m)" }, { id: "recobMinPasseio", rotulo: "Recobrimento minimo no passeio (m)" }
];
var h = [
{ id: "perCapita", rotulo: "Consumo per capita (L/hab.dia)" }, { id: "retorno", rotulo: "Coeficiente de retorno" }, { id: "k1", rotulo: "K1 (dia de maior consumo)" }, { id: "k2", rotulo: "K2 (hora de maior consumo)" },
{ id: "infiltracao", rotulo: "Taxa de infiltracao (L/s.km)" }, { id: "qMin", rotulo: "Vazao minima de calculo (L/s)" }
];
function i(r, s) { return "valor conferido no texto da NBR " + r + ":" + s + " (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)"; }
var j = { "100": 0.58, "150": 0.84, "200": 1.00, "250": 1.25, "300": 1.45 };
var k = {
id: "nbr9649", rotulo: "NBR 9649:1986",
criterio: { tauMin: 1.0, yDmax: 0.75, kVc: 6, yDmaxVc: 0.5, velMax: 5, diamMin: 100, recobMin: 0.9, recobMinVia: 0.9, recobMinPasseio: 0.65, alturaQueda: 0.5,
fonte: "NBR 9649:1986 itens 5.1.4 (tensao trativa 1,0 Pa, n = 0,013), 5.1.6 (lamina 75 %), 5.1.5.1 (Vc = 6 raiz(g Rh); lamina 50 % se V > Vc), 5.1.5 (vf = 5 m/s), 5.1.2 (DN 100), 5.2.8 (recobrimento 0,90 m via, 0,65 m passeio), 5.2.5.1 (tubo de queda a partir de 0,50 m); " + i("9649", "1986") },
opcoes: { retorno: 0.8, k1: 1.2, k2: 1.5, k3: 0.5, qMin: 1.5 },
nManning: 0.013,
notas: ["5.1.4: a declividade minima sai da tensao trativa media de 1,0 Pa na vazao inicial (n = 0,013); para n diferente a norma exige justificar (5.1.4.1). O preset NAO preenche a declividade minima: a norma nao fixa um piso alem da tensao trativa; informe-o se a concessionaria exigir.",
"5.1.1.1: 1,5 L/s e a vazao minima recomendada na falta de dados com validade estatistica.",
"Anexo A-8: C = 0,8; K1 = 1,2; K2 = 1,5; K3 = 0,5 na falta de dados locais comprovados. O consumo per capita e a taxa de infiltracao CONTINUAM pedidos ao projetista: o valor de infiltracao deve ser justificado (faixa de 0,05 a 1,0 L/s.km no Anexo da NBR 9649:1986; a NBR 14486:2000 traz 0,01 a 1,0 L/s.km: as duas faixas divergem, adote a da norma do material e justifique).",
"5.2.8: recobrimento menor deve ser justificado. O campo geral (recobMin) recebe 0,90 m (via de trafego, o mais exigente); marque o trecho como 'passeio' para usar 0,65 m.",
"5.1.5: a velocidade maxima de 5 m/s e a velocidade FINAL (vf).", i("9649", "1986")]
};
var l = {
id: "nbr14486", rotulo: "NBR 14486:2000 (PVC)",
criterio: { tauMin: 0.6, degrauTabela: j, fonte: "NBR 14486:2000 itens 6.1.4.1 (tensao trativa media 0,6 Pa, n = 0,010) e 6.2.7 / tabela 2 (degrau minimo por DN do efluente, DN 100 a 300); sem velocidade maxima; " + i("14486", "2000") },
nManning: 0.010,
notas: ["6.1.4.1: n = 0,010 e a tensao trativa de 0,6 Pa; para n diferente a norma exige justificar a tensao e a declividade (6.1.4.2).",
"6.2.7 e tabela 2: o tubo de queda e obrigatorio quando o degrau passa do valor da tabela para o DN do efluente (DN 100: 0,58 m; 150: 0,84; 200: 1,00; 250: 1,25; 300: 1,45). Fora desses DN vale o campo 'degrau para tubo de queda'.",
"Este preset so troca o que a norma de PVC muda (tensao trativa, n e degrau); combine com o preset da NBR 9649:1986 para os demais criterios. A NBR 14486 nao fixa velocidade maxima.",
i("14486", "2000")]
};
var m = [k, l];
function n(r) { for (var s = 0; s < m.length; s++) if (m[s].id === r) return m[s]; return null; }
function o(r) { return r != null && r !== "" && isFinite(Number(r)); }
function p(r, s) {
r = r || {}; s = s || {}; var t = [];
f.forEach(function (u) { if (!o(r[u.id])) t.push("Informar " + u.rotulo + " (NBR 9649 / concessionaria)."); });
h.forEach(function (u) { if (!o(s[u.id])) t.push("Informar " + u.rotulo + " (NBR 9649 / concessionaria)."); });
if (!(s.concordancia === "geratriz" || s.concordancia === "lamina" || s.concordancia === "coroa")) t.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior).");
if (!r.fonte || !String(r.fonte).trim()) t.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
return t;
}
var q = { VERSAO: 2, PRESETS: m, preset: n, DEGRAU_14486: j, ressalva: i, MATERIAIS: b, SERIE_DN: c, serieInicial: e, FONTE_SERIE: d, CRITERIO_CAMPOS: f, CRITERIO_OPCIONAIS: g, VAZAO_CAMPOS: h, pendenciasCriterio: p };
a.InfEsgotoTabelas = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
