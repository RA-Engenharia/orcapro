/*RA:34937dcbe5e209c64690661adf58d232:50c2be2296846f9166c3b639c5166f33*/
(function (a) {
"use strict";
var b = { 2024: 4.50, 2025: 3.60, 2026: 2.70, 2027: 1.80, 2028: 0.90 };
function c() { try { return new Date().getFullYear(); } catch (f) { return 2026; } }
function d(f) {
f = f || c();
if (b[f] != null) return b[f];
if (f < 2024) return 4.50;
return 0;
}
var e = {
fonte: "DNIT · Acórdão TCU nº 2.622/2013",
referencia: "Construção de Rodovias e Ferrovias (valores adotados)",
paginaDnit: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/custos-referenciais/sistemas-de-custos/bdi/bdi-2",
selic: 14.50,
vigenciaSelic: "05/05/2026",
cprbAno: b,
base: { AC: 4.09, S: 0.74, R: 0.97, G: 0, DF: 1.21, L: 6.64 },
tributos: { pis: 0.65, cofins: 3.00, iss: 3.00 },
cprbDoAno: d,
impostos: function (f) {
f = f || {};
var g = (f.iss != null) ? Number(f.iss) : this.tributos.iss;
return Math.round((this.tributos.pis + this.tributos.cofins + g + d(f.ano)) * 100) / 100;
},
params: function (f) {
f = f || {};
return { AC: this.base.AC, S: this.base.S, R: this.base.R, G: this.base.G, DF: this.base.DF, L: this.base.L, I: this.impostos(f) };
},
percentual: function (f) { return (typeof Bdi !== "undefined") ? Bdi.calcular(this.params(f)) : null; },
resumo: function (f) {
f = f || {};
var g = f.ano || c();
return { fonte: this.fonte, ano: g, cprb: d(g), selic: this.selic, iss: (f.iss != null ? Number(f.iss) : this.tributos.iss), percentual: this.percentual(f) };
}
};
a.DnitBdi = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
