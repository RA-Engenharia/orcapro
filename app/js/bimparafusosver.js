/*RA:6a6e7214dc97598b930d5e497ad8eaa3:e9f572822d3fc3d47bb33806b44fd42e*/
(function (a) {
"use strict";
var b = "orcapro:bim:parafusos-ver", c = ["auto", "sempre", "nunca"], d = { auto: "automático (só de perto)", sempre: "sempre", nunca: "ocultos" };
var e = [], f = "auto", g = 0, h = true, i = 7;
try { var j = a.localStorage && a.localStorage.getItem(b); if (c.indexOf(j) >= 0) f = j; } catch (s) {}
function k(s) { var t = a.MetalParafusos; if (t && t.lod) return t.lod(s); return s <= 6 ? "detalhe" : s <= 25 ? "simples" : "oculto"; }
function l(s, t) { e.push({ m: s, det: !!t, P: null }); h = true; }
function m() { e = []; h = true; }
function n(s, t) { if (t) { s.layers.set(0); s.layers.enable(1); } else s.layers.set(i); }
function o(s, t) {
if (!s || !e.length) return 0;
var u = Date.now(); if (!t && !h && u - g < 120) return 0;
g = u; h = false;
var v = s.position, w = 0;
for (var x = 0; x < e.length; x++) {
var y = e[x], z = y.m, A;
if (f === "sempre") A = true;
else if (f === "nunca") A = false;
else {
if (!y.P) { var B = z.geometry; if (!B.boundingSphere) B.computeBoundingSphere(); var C = B.boundingSphere.center; z.updateMatrixWorld && z.updateMatrixWorld(); var D = z.matrixWorld.elements; y.P = [D[0] * C.x + D[4] * C.y + D[8] * C.z + D[12], D[1] * C.x + D[5] * C.y + D[9] * C.z + D[13], D[2] * C.x + D[6] * C.y + D[10] * C.z + D[14]]; }
var E = y.P[0] - v.x, F = y.P[1] - v.y, G = y.P[2] - v.z, H = k(Math.sqrt(E * E + F * F + G * G));
A = y.det ? H === "detalhe" : H !== "oculto";
}
n(z, A); if (A) w++;
}
return w;
}
function p(s) { if (c.indexOf(s) < 0) return f; f = s; h = true; try { a.localStorage && a.localStorage.setItem(b, s); } catch (t) {} return f; }
function q() { return p(c[(c.indexOf(f) + 1) % c.length]); }
var r = { registrar: l, limpar: m, atualizar: o, alternar: q, definir: p, modo: function () { return f; }, rotulo: function (s) { return d[s || f] || s; }, total: function () { return e.length; }, sujar: function () { h = true; } };
a.BimParafusosVer = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
