/*RA:ce94d1157135d1183624e4914a855f9c:8eeb77e3f719b93182113323995cccfd*/
(function (a) {
"use strict";
var b = 1e-4;
function c(n) { return Array.isArray(n) ? n : []; }
function d(n) { return typeof n === "number" && isFinite(n); }
function e(n) { return Math.round(n * 1e6) / 1e6; }
function f(n) {
var o = {};
c(n).forEach(function (p) {
if (!p || p.id == null) return;
var q = Number(p.elevacao); if (!isFinite(q)) return;
o[String(p.id)] = q;
});
return o;
}
function g(n, o) {
var p = f(n), q = f(o), r = {};
Object.keys(q).forEach(function (s) {
if (!Object.prototype.hasOwnProperty.call(p, s)) return;
var t = q[s] - p[s];
if (Math.abs(t) > b) r[s] = e(t);
});
return r;
}
var h = { parede: 1, pilar: 1, escada: 1 };
var i = { laje: 1, viga: 1, cobertura: 1 };
function j(n, o) {
var p = [], q = o || {};
if (!Object.keys(q).length) return { ops: p, n: 0 };
var r = c(n && n.caixas).concat(c(n && n.coberturas));
r.forEach(function (s) {
if (!s || s.id == null || s.v !== 2 || !(h[s.tipo] || i[s.tipo])) return;
var t = {}, u = false;
var v = s.nivelBase != null && s.nivelBase !== "" ? String(s.nivelBase) : null;
if (v != null && Object.prototype.hasOwnProperty.call(q, v) && d(s.deslocBase)) {
t.nivelBase = v; t.deslocBase = e(s.deslocBase - q[v]); u = true;
}
if (h[s.tipo]) {
var w = s.restricaoSuperior != null && s.restricaoSuperior !== "" ? String(s.restricaoSuperior) : null;
if (w != null && Object.prototype.hasOwnProperty.call(q, w)) {
var x = d(s.deslocSuperior) ? s.deslocSuperior : 0;
t.restricaoSuperior = w; t.deslocSuperior = e(x - q[w]); u = true;
}
}
if (u) p.push({ op: "ajustar", id: s.id, campos: { restricoes: t } });
});
return { ops: p, n: p.length };
}
function k(n, o) {
if (!c(n).length) return null;
return { op: "lote", id: o || ("nv" + Date.now().toString(36)), origem: "nivel", pedido: "Mover nível mantendo os elementos", ops: n };
}
function l(n, o, p) {
var q = Number(p); if (!isFinite(q)) return null;
var r = false;
var s = c(n).map(function (t) {
if (t && String(t.id) === String(o)) { r = true; var u = {}; Object.keys(t).forEach(function (v) { u[v] = t[v]; }); u.elevacao = Math.round(q * 1000) / 1000; return u; }
return t;
});
return r ? s : null;
}
var m = { deltas: g, compensar: j, lote: k, encaixar: l, TOL: b };
a.BimNivelMover = m;
a.BimNivelMoverUI = { restaurar: function (n) { var o = a.Gestao; if (o && o._nivRestaurar) o._nivRestaurar(n); } };
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
