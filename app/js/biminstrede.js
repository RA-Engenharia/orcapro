/*RA:9f14c4080c31e00091e1ef5df2287bc9:95f4d6fca70cb22fbf6f7220ec6d7bec*/
(function (a) {
"use strict";
function b(i, j) { var k = Number(i); return isFinite(k) ? k : j; }
function c(i) { return typeof i === "number" && isFinite(i); }
var d = { por_baixo: 1, atravessar: 1 };
function e(i) {
if (!i || i.op !== "hidRede") return undefined;
return i.id != null && Array.isArray(i.pontos) && i.pontos.length >= 2 && i.pontos.length <= 200 && i.pontos.every(function (j) { return j && c(j.x) && c(j.z); }) &&
(i.baldrame == null || !!d[i.baldrame]) && (i.cotaTerreno == null || c(i.cotaTerreno)) && (i.cotaRedePublica == null || c(i.cotaRedePublica));
}
var f = {
nome: "hidRede",
valida: e,
aplicar: function (i, j) {
var k = j.ext.hidRede || (j.ext.hidRede = { porId: {}, ordem: [] });
if (i.op === "hidRede") {
if (!e(i)) return false;
k.porId[i.id] = { id: i.id, pontos: i.pontos.map(function (l) { return { x: b(l.x, 0), z: b(l.z, 0) }; }), baldrame: i.baldrame || "por_baixo",
cotaTerreno: i.cotaTerreno == null ? null : b(i.cotaTerreno, 0), nome: i.nome ? String(i.nome).slice(0, 60) : "" };
if (c(i.cotaRedePublica)) k.porId[i.id].cotaRedePublica = i.cotaRedePublica;
if (typeof i.autoSig === "string") k.porId[i.id].autoSig = i.autoSig.slice(0, 24);
if (i.lateral === true) k.porId[i.id].lateral = true;
if (k.ordem.indexOf(i.id) < 0) k.ordem.push(i.id);
return true;
}
if (i.op === "apagar" && i.id != null && k.porId[i.id]) { delete k.porId[i.id]; k.ordem.splice(k.ordem.indexOf(i.id), 1); return true; }
return false;
},
fim: function (i, j) {
var k = i.ext.hidRede; if (!k || !k.ordem.length) return;
j.hidRedes = k.ordem.map(function (l) { return JSON.parse(JSON.stringify(k.porId[l])); });
}
};
function g() {
var i = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (j) { return null; } })() : null);
if (i && i.estender) i.estender(f);
return !!i;
}
g();
var h = { VERSAO: 1, valida: e, registrar: g, MODOS: d };
a.BimInstRede = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
