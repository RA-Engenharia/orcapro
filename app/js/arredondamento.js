/*RA:273c542eabf60b94d84169e48e73cd68:6f6f6fee8b1e45eb66297abcd8664c3a*/
(function (a) {
"use strict";
function b(i) {
var j = i.toPrecision(15);
if (j.indexOf("e") >= 0 || j.indexOf("E") >= 0) j = Number(j).toFixed(6);
var k = j.indexOf(".");
if (k < 0) return { centavos: Number(j) * 100, resto: 0 };
var l = (j.slice(k + 1) + "0000");
return {
centavos: Number(j.slice(0, k)) * 100 + Number(l.slice(0, 2)),
resto: Number(l.slice(2, 6))
};
}
function c(i) {
var j = Number(i);
if (!isFinite(j)) return 0;
var k = j < 0, l = b(Math.abs(j));
var m = l.centavos / 100;
return k ? -m : m;
}
function d(i) {
var j = Number(i);
if (!isFinite(j)) return 0;
var k = j < 0, l = b(Math.abs(j));
var m = l.centavos + (l.resto >= 5000 ? 1 : 0);
var n = m / 100;
return k ? -n : n;
}
function e(i) { var j = Number(i); return isFinite(j) ? j : 0; }
var f = [
{ id: "arred2", rotulo: "Arredondar tudo em 2 casas decimais", selo: "" },
{ id: "arred2aux", rotulo: "Arredondar em 2 casas decimais incluindo as composições auxiliares", selo: "" },
{ id: "arred2truncpu", rotulo: "Arredondar em 2 casas decimais e truncar os preços unitários", selo: "" },
{ id: "truncar2", rotulo: "Truncar tudo em 2 casas decimais", selo: "Padrão do TCU" },
{ id: "nenhum", rotulo: "Não arredondar", selo: "" },
{ id: "arred2puexato", rotulo: "Arredondar o total do item com o preço unitário exato (sem arredondar o unitário com BDI)", selo: "" }
];
var g = "truncar2";
var h = {
MODOS: f,
PADRAO: g,
normalizar: function (i) {
for (var j = 0; j < f.length; j++) { if (f[j].id === i) return i; }
return g;
},
rotulo: function (i) {
var j = this.normalizar(i);
for (var k = 0; k < f.length; k++) { if (f[k].id === j) return f[k].rotulo; }
return j;
},
ehPadraoTcu: function (i) { return this.normalizar(i) === "truncar2"; },
valor: function (i, j) {
switch (this.normalizar(j)) {
case "nenhum": return e(i);
case "truncar2": return c(i);
default: return d(i);
}
},
unitario: function (i, j) {
switch (this.normalizar(j)) {
case "nenhum": return e(i);
case "truncar2": return c(i);
case "arred2truncpu": return c(i);
default: return d(i);
}
},
auxiliar: function (i, j) {
var k = this.normalizar(j);
if (k === "arred2aux") return d(i);
if (k === "truncar2") return c(i);
if (k === "nenhum") return e(i);
return e(i);
},
INCIDENCIAS: [
{ id: "unitario", rotulo: "Incidir sobre o preço unitário da composição", selo: "TCU recomenda" },
{ id: "final", rotulo: "Incidir sobre o preço final do orçamento", selo: "" }
],
INCIDENCIA_PADRAO: "unitario",
normalizarIncidencia: function (i) { return i === "final" ? "final" : "unitario"; },
puComBdi: function (i, j, k, l) {
var m = e(i), n = e(j);
if (this.normalizarIncidencia(l) === "final") return this.unitario(m, k);
return this.unitario(m * (1 + n / 100), k);
},
puExato: function (i, j, k, l) {
if (this.normalizar(k) !== "arred2puexato") return this.puComBdi(i, j, k, l);
var m = e(i), n = e(j);
if (this.normalizarIncidencia(l) === "final") return m;
return m * (1 + n / 100);
},
totalItem: function (i, j, k, l, m) {
var n = e(i);
if (this.normalizar(l) === "arred2puexato") return this.valor(n * this.puExato(j, k, l, m), l);
var o = this.puComBdi(j, k, l, m);
return this.valor(n * o, l);
},
custoItem: function (i, j, k) {
return this.valor(e(i) * this.unitario(j, k), k);
}
};
if (a) a.Arred = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
