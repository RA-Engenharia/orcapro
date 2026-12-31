/*RA:5f2e634544f07dd6e36c229f42a2a2a0:19958df2d8c9e1253b8549f592650149*/
(function (a) {
"use strict";
var b = {
presets: function () { return CONFIG.bdiPresets; },
paramsDoModelo: function (c) {
var d = CONFIG.bdiPresets[c] || CONFIG.bdiPresets.padrao;
return { AC: d.AC, S: d.S, R: d.R, G: d.G, DF: d.DF, L: d.L, I: d.I };
},
calcular: function (c) {
var d = c || this.paramsDoModelo("padrao");
var e = Util.num(d.AC) / 100, f = Util.num(d.S) / 100, g = Util.num(d.R) / 100,
h = Util.num(d.G) / 100, i = Util.num(d.DF) / 100, j = Util.num(d.L) / 100,
k = Util.num(d.I) / 100;
if (k >= 1) k = 0.9999;
var l = ((1 + e + f + g + h) * (1 + i) * (1 + j)) / (1 - k) - 1;
return Math.round(l * 10000) / 100;
},
paramsParaPercentual: function (c, d) {
var e = d && typeof d === "object" ? JSON.parse(JSON.stringify(d)) : this.paramsDoModelo("padrao");
var f = Util.num(e.AC) / 100, g = Util.num(e.S) / 100, h = Util.num(e.R) / 100,
i = Util.num(e.G) / 100, j = Util.num(e.DF) / 100, k = Util.num(e.I) / 100;
if (k >= 1) k = 0.9999;
var l = (1 + f + g + h + i) * (1 + j);
var m = l > 0 ? ((1 + Util.num(c) / 100) * (1 - k)) / l : 1;
var n = (m - 1) * 100;
e.L = isFinite(n) ? Math.round(n * 10000) / 10000 : Util.num(e.L);
return e;
},
PARCELAS: [
["AC", "Administração Central"], ["S", "Seguro"], ["R", "Risco"],
["G", "Garantia"], ["DF", "Despesas Financeiras"], ["L", "Lucro"], ["I", "Impostos (PIS+COFINS+ISS)"]
],
FORMULA_TCU: "BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) ÷ (1 − I) ] − 1",
composicaoDoOrcamento: function (c) {
var d = (c && c.bdi) || {};
var e = d.percentual;
var f = !!(d.params && typeof d.params === "object");
var g = { percentual: Util.num(e), modeloId: d.modeloId || "", detalhado: f, parcelas: [], calculado: null, confere: true };
if (e == null || !isFinite(Util.num(e))) {
try { g.percentual = Util.num(Orcamento.totais(c).bdiPercentual); } catch (h) {}
}
if (!f) return g;
this.PARCELAS.forEach(function (h) { g.parcelas.push({ sigla: h[0], nome: h[1], pct: Util.num(d.params[h[0]]) }); });
g.calculado = this.calcular(d.params);
g.confere = Math.abs(g.calculado - g.percentual) <= 0.01;
return g;
},
aplicar: function (c, d) {
return Util.num(c) * (1 + Util.num(d) / 100);
},
FAIXAS_TCU: {
edificacoes: { label: "Construção de edifícios", min: 20.34, max: 25.00 },
rodovias: { label: "Construção de rodovias e ferrovias", min: 19.60, max: 24.23 },
saneamento: { label: "Redes de abastecimento de água e coleta de esgoto", min: 20.76, max: 26.44 },
energia: { label: "Redes de distribuição de energia elétrica", min: 24.00, max: 25.84 },
portuarias: { label: "Obras portuárias, marítimas e fluviais", min: 22.80, max: 27.48 },
fornecimento: { label: "Mero fornecimento de materiais e equipamentos", min: 11.10, max: 16.80 }
},
avisoFaixa: function (c, d) {
var e = this.FAIXAS_TCU[d || "edificacoes"];
if (!e) return null;
var f = Util.num(c);
if (f >= e.min && f <= e.max) return null;
return "BDI de " + Util.fmtNum(f, 2) + "% está FORA da faixa referencial do Acórdão TCU 2.622/2013 para " +
e.label + " (" + Util.fmtNum(e.min, 2) + "% a " + Util.fmtNum(e.max, 2) + "%). Em licitação pública, justifique formalmente ou ajuste.";
}
};
a.Bdi = b;
})(window);
