/*RA:914a728a3d11676d08543b1c4d1feaad:c13b11cc8d4a3bb55cf7c99ceb12dc3e*/
(function (a) {
"use strict";
function b(i) { return Object.prototype.toString.call(i) === "[object Array]" ? i : []; }
function c(i) {
var j = String(i == null ? "" : i).toLowerCase();
try { j = j.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (k) { }
return j.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
function d() {
var i = a.MorDados;
if (!i || !i.coerencia) { try { if (typeof require === "function") require("./catalogo-dados/coerencia.js"); } catch (j) { } i = a.MorDados; }
return b(i && i.coerencia);
}
function e(i) { try { return i ? new RegExp(i) : null; } catch (j) { return null; } }
function f(i, j) {
if (!j) return false;
var k = i && i.mor && i.mor.regra ? String(i.mor.regra) : "";
if (k && b(j.chaves).indexOf(k) >= 0) return true;
var l = e(j.texto);
return !!(l && l.test(c(i && i.descricao)));
}
function g(i, j) {
var k = { avisos: [], ok: [], naoAplicadas: [] }, l = [];
b(i && i.etapas).forEach(function (m) { b(m && m.itens).forEach(function (n) { if (n) l.push({ e: m, it: n }); }); });
b(j || d()).forEach(function (m) {
if (!m || !m.id) return;
var n = l.filter(function (p) { return f(p.it, m.se); });
if (!n.length) { k.naoAplicadas.push(m.id); return; }
var o = l.some(function (p) { return f(p.it, m.exige); });
if (o) { k.ok.push(m.id); return; }
k.avisos.push({ id: m.id, aviso: m.aviso, gatilhos: n.map(function (p) { return { etapaId: p.e.id, itemId: p.it.id, descricao: p.it.descricao || "" }; }) });
});
return k;
}
var h = { regras: d, verificar: g, _norm: c };
if (typeof module !== "undefined" && module.exports) module.exports = h;
a.MorCoerencia = h;
})(typeof window !== "undefined" ? window : globalThis);
