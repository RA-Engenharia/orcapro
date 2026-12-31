/*RA:f2452c580133e51390e7da664229a61b:ef4404c207de75cbcd57fd5676005e7e*/
(function (a) {
"use strict";
var b = {}, c = null, d = 0;
function e(h) { return h && Object.prototype.hasOwnProperty.call(b, h) ? b[h] : null; }
function f(h, i, j) { if (!h || typeof h[i] !== "function") return undefined; try { return h[i].apply(h, j || []); } catch (k) { if (a.console) a.console.error("BimSubFerr." + i, k); return undefined; } }
var g = {
registrar: function (h, i) {
if (!h || !i) return false;
b[h] = i;
var j = a.BimBarraOpcoes;
if (j && j.declarar) j.declarar(h, { rotulo: i.rotulo, traco: false });
return true;
},
tem: function (h) { return !!e(h); },
clique: function (h, i, j, k) { var l = e(h); if (!l) return false; f(l, "clique", [i, j, k]); return true; },
dica: function (h) { return f(e(h), "dica") || ""; },
mover3d: function (h, i) {
var j = e(h); if (!j) return false;
var k = Date.now(); if (k - d >= 33) { d = k; f(j, "mover3d", [i]); }
return true;
},
previaPlanta: function (h, i) { return f(e(h), "previaPlanta", [i]) || []; },
campos: function (h, i, j) { return f(e(h), "campos", [i, j]) || ""; },
mudar: function (h, i, j) { return f(e(h), "mudar", [i, j]); },
aoSub: function (h) {
c = h || null;
var i = a.BimRibbon, j = false;
Object.keys(b).forEach(function (k) {
var l = b[k]; f(l, "aoSub", [c]);
if (i && l.comando && i.comando(l.comando) && i.ativo(l.comando) !== (k === c)) { i.setAtivo(l.comando, k === c); j = true; }
});
if (j && a.BimShell && a.BimShell.pintarFita) { try { a.BimShell.pintarFita(); } catch (k) {} }
},
armar: function (h) {
var i = a.BIM;
if (!i || !i.editarArmar) { if (a.BimShell && a.BimShell.status) a.BimShell.status("O editor 3D não está aberto."); return false; }
if (c === h) { i.editarArmar(null); return false; }
return i.editarArmar(h) !== false;
},
atual: function () { return c; },
status: function (h) {
try { if (a.BIM && a.BIM.dica) a.BIM.dica(h); } catch (i) {}
try { if (a.BimShell && a.BimShell.status) a.BimShell.status(h); } catch (i) {}
},
gravar: function (h, i) { var j = a.BIM; return !!(j && j.editarLote && j.editarLote({ op: "lote", id: "L" + h, ops: i })); }
};
a.BimSubFerr = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : globalThis);
