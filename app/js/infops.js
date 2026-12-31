/*RA:bfc4e94cea01a35ce99fc2c583742af3:e694c8f92baf06ba9a0c66150bed67f2*/
(function (a) {
"use strict";
var b = /^inf[A-Z]/;
var c = 2 * 1024 * 1024;
function d(i) { return !!i && typeof i.op === "string" && b.test(i.op); }
function e(i) {
if (!d(i)) return undefined;
if (i.id == null) return false;
var j;
try { j = JSON.stringify(i).length; } catch (k) { return false; }
if (j > c) {
try { if (typeof console !== "undefined" && console.warn) console.warn("[InfOps] op " + i.op + " descartada: " + j + " bytes passam do limite de " + c); } catch (k) {}
return false;
}
return true;
}
var f = {
nome: "infOps",
valida: e,
aplicar: function (i) { return d(i) && i.id != null; },
fim: function () {}
};
function g() {
var i = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (j) { return null; } })() : null);
if (i && i.estender) i.estender(f);
return !!i;
}
g();
var h = { VERSAO: 1, versaoMinima: "1.2.510", ehInf: d, valida: e, registrar: g, LIMITE: c };
a.InfOps = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
