/*RA:117c0b71e7b7cc090c92f37adca14684:73d388311bed66e08c01511d43539b6b*/
(function (a) {
"use strict";
var b = { completo: 1, estrutura: 1 };
var c = { pilar: 1, viga: 1 };
function d(j) { return !!(j && j.embutido === true && c[j.tipo]); }
function e(j, k) {
if (!d(j)) return false;
var l = k == null ? "" : String(k);
if (!l) return false;
return !b[l];
}
function f(j, k) {
return (Array.isArray(j) ? j : []).filter(function (l) { return !e(l, k); });
}
function g(j, k) {
if (!j || !c[j.tipo]) return j;
j.embutido = true;
if (k != null) j.hospedeira = String(k);
return j;
}
function h(j) {
var k = { total: 0, porHospedeira: {} };
(Array.isArray(j) ? j : []).forEach(function (l) {
if (!d(l)) return;
k.total++;
var m = l.hospedeira || "(sem hospedeira)";
k.porHospedeira[m] = (k.porHospedeira[m] || 0) + 1;
});
return k;
}
var i = { VEEM: b, eEmbutido: d, oculta: e, filtrar: f, marcar: g, resumo: h };
a.BimEmbutido = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
