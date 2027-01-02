/*RA:5f42ee0e7ec06e0ddbb85f53b75f0f8e:7baf90b9dd19bbca5db97703ae3506e1*/
(function (a) {
"use strict";
var b = "nativbim-sombras", c = 6e6, d = 4000;
var e = null, f = [], g = 0, h = false, i = null, j = null, k = { lidas: 0, feitas: 0 };
var l = new Float64Array(1), m = new Uint32Array(l.buffer);
function n() { this.a = 2166136261; this.b = 52711; this.n = 0; }
n.prototype.i = function (w) { this.a = Math.imul(this.a ^ w, 16777619); this.a ^= this.a >>> 13; this.b = Math.imul(this.b ^ w, 1540483477); this.b = (this.b << 15 | this.b >>> 17) + 0x52dce729 | 0; this.n++; };
n.prototype.num = function (w) { l[0] = w; this.i(m[0]); this.i(m[1]); };
n.prototype.txt = function (w) { var x; for (x = 0; x < w.length; x++) this.i(w.charCodeAt(x)); this.i(-7); };
n.prototype.fim = function () { return (this.a >>> 0).toString(36) + "_" + (this.b >>> 0).toString(36) + "_" + this.n.toString(36); };
function o(w, x, y) {
var z = new n(), A, B, C; z.txt(w); z.txt(JSON.stringify(y || null)); z.i(x.length);
for (A = 0; A < x.length; A++) { C = x[A]; z.i(C.tapa === false ? 1 : 2); z.i(C.recebe === false ? 3 : 4); z.i(C.v.length); for (B = 0; B < C.v.length; B++) z.num(C.v[B]); z.i(C.f.length); for (B = 0; B < C.f.length; B++) z.i(C.f[B]); }
return z.fim();
}
function p(w) { var x = 1 + w.length, y, z, A; for (y = 0; y < w.length; y++) x += w[y].length; var B = new Uint32Array(1 + w.length), C = new Uint16Array(x - 1 - w.length); B[0] = w.length; A = 0; for (y = 0; y < w.length; y++) { B[y + 1] = w[y].length; for (z = 0; z < w[y].length; z++) { C[A] = Math.round(w[y][z] * 1000); if (C[A] / 1000 !== w[y][z]) return null; A++; } } return { u: B, v: C }; }
function q(w) { var x = [], y, z, A = 0, B; for (y = 0; y < w.u[0]; y++) { B = new Array(w.u[y + 1]); for (z = 0; z < B.length; z++) B[z] = w.v[A++] / 1000; x.push(B); } return x; }
function r(w, x, y, z) {
if (!e) return z(x, y);
var A = o(w, x, y), B = e[A]; if (B) { k.lidas++; return q(B); }
var C = z(x, y); k.feitas++; B = p(C); if (!B) return C;
e[A] = B; f.push(A); g += B.v.length;
while (g > c && f.length > 1) { var D = f.shift(); g -= e[D].v.length; delete e[D]; }
h = true; if (i == null && a.setTimeout) i = a.setTimeout(s, d);
return C;
}
function s() {
i = null; if (!h || !j) return false; h = false;
try { var w = j.transaction("s", "readwrite"); w.onerror = w.onabort = function () {}; w.objectStore("s").put({ ordem: f, itens: e }, "tudo"); return true; } catch (x) { return false; }
}
function t(w) {
e = {}; f = []; g = 0; if (!w || !w.ordem || !w.itens) return;
w.ordem.forEach(function (x) { var y = w.itens[x], z = 0, A; if (!y || !y.u || !y.v || e[x]) return; for (A = 1; A <= y.u[0]; A++) z += y.u[A]; if (z !== y.v.length) return; e[x] = y; f.push(x); g += z; });
}
function u() {
if (!a.indexedDB || !a.document) return;
try {
var w = a.indexedDB.open(b, 1);
w.onupgradeneeded = function () { w.result.createObjectStore("s"); }; w.onerror = function () {};
w.onsuccess = function () { j = w.result; j.onversionchange = function () { j.close(); j = null; }; try { var x = j.transaction("s").objectStore("s").get("tudo"); x.onsuccess = function () { t(x.result); }; x.onerror = function () { t(null); }; } catch (y) { t(null); } };
} catch (x) {}
}
var v = { lembrar: r, chave: o, recebe: t, grava: s, estado: function () { return { pronta: !!e, itens: f.length, vertices: g, lidas: k.lidas, feitas: k.feitas, sujo: h }; }, _copia: function () { return { ordem: f, itens: e }; } };
a.SombraGuardada = v; u();
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : this);
