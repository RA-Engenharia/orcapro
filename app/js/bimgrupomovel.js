/*RA:f5f310d0f16e72b21df1f7d28955fcd6:a59d0ca2600b214ed813bae4cd17f55e*/
(function (a) {
"use strict";
function b() {
if (a.PartesMoveis) return a.PartesMoveis;
if (typeof require === "function") { try { return require("./partesmoveis.js"); } catch (i) { return null; } }
return null;
}
function c(i) { return typeof i === "number" && isFinite(i); }
function d(i) {
var j = b(); if (!j || !i || !i.parte || typeof i.parte !== "object") return null;
var k = {}; Object.keys(i.parte).forEach(function (m) { k[m] = i.parte[m]; });
k.id = "grupo"; k.nome = i.nome || k.nome || "Portão";
var l = j.normalizar(k);
return l.ok ? l.parte : null;
}
function e(i) {
if (!i || i.op !== "movel") return undefined;
if (i.id == null || !Array.isArray(i.ids) || !i.ids.length) return false;
if (!i.ids.every(function (j) { return (typeof j === "string" && j.length > 0) || c(j); })) return false;
return !!d(i);
}
function f(i, j) {
if (!i || i.op !== "movel") return false;
if (!e(i)) return false;
var k = j.ext.moveis = j.ext.moveis || { ordem: [], por: {} };
if (!k.por[i.id]) k.ordem.push(i.id);
k.por[i.id] = { id: String(i.id), nome: String(i.nome || "Portão").slice(0, 80), categoria: i.categoria === "janela" || i.categoria === "generico" ? i.categoria : "porta",
ids: i.ids.map(String), parte: d(i) };
return true;
}
function g(i, j) {
var k = i.ext && i.ext.moveis; if (!k) return;
var l = {};
(j.volumes || []).forEach(function (m) { l[String(m.id)] = 1; });
(j.caixas || []).forEach(function (m) { l[String(m.id)] = 1; });
j.moveisGrupo = k.ordem.map(function (m) {
var n = k.por[m];
return { id: n.id, nome: n.nome, categoria: n.categoria, parte: n.parte, ids: n.ids.filter(function (o) { return l[o]; }) };
}).filter(function (m) { return m.ids.length; });
}
var h = { normalizar: d, valida: e, aplicar: f, fim: g };
a.BimGrupoMovel = h;
if (typeof a.BimEdit !== "undefined" && a.BimEdit && a.BimEdit.estender) a.BimEdit.estender({ nome: "grupomovel", valida: e, aplicar: f, fim: g });
else if (typeof require === "function" && typeof module !== "undefined") {
}
h.extensao = { nome: "grupomovel", valida: e, aplicar: f, fim: g };
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
