/*RA:b60a9b3009b59d222bda89bec9675d54:f29be7a27f6b5bba8f931c87e76a9840*/
(function (a) {
"use strict";
var b = {
"á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a",
"é": "e", "è": "e", "ê": "e", "ë": "e",
"í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o",
"ú": "u", "ù": "u", "û": "u", "ü": "u",
"ç": "c", "ñ": "n"
};
var c = { acao: 0, modulo: 1, orcamento: 2, obra: 3, cliente: 4 };
function d(h) {
var i = c[h];
return i == null ? 5 : i;
}
function e(h) {
if (h == null) return "";
if (h.join) return h.join(" ");
return String(h);
}
function f(h, i) {
if (h._t === i) return 100;
if (h._t.indexOf(i) === 0) return 80;
var j = h._pt;
for (var k = 0; k < j.length; k++) {
if (j[k].indexOf(i) === 0) return 60;
}
if (h._t.indexOf(i) >= 0) return 40;
if (h._s.indexOf(i) >= 0 || h._x.indexOf(i) >= 0) return 20;
return 0;
}
var g = {
normalizar: function (h) {
var i = e(h).toLowerCase();
var j = "";
for (var k = 0; k < i.length; k++) {
var l = i.charAt(k);
j += b[l] || l;
}
return j.replace(/\s+/g, " ").replace(/^ +| +$/g, "");
},
indexar: function (h) {
var i = [];
(h || []).forEach(function (j, k) {
if (!j) return;
var l = g.normalizar(j.titulo);
i.push({
tipo: j.tipo == null ? "" : String(j.tipo),
id: j.id,
titulo: e(j.titulo),
subtitulo: e(j.subtitulo),
_t: l,
_pt: l ? l.split(" ") : [],
_s: g.normalizar(j.subtitulo),
_x: g.normalizar(j.palavras),
_ordem: k
});
});
return { itens: i };
},
buscar: function (h, i, j) {
j = +j;
if (!(j > 0)) j = 12;
var k = g.normalizar(i);
if (k.length < 2) return [];
var l = k.split(" ");
var m = (h && h.itens) || [];
var n = [];
for (var o = 0; o < m.length; o++) {
var p = m[o];
var q = 0, r = true;
for (var s = 0; s < l.length; s++) {
var t = l[s];
var u = f(p, t);
if (!u && t.length >= 4) {
var v = f(p, t.substring(0, t.length - 1));
if (v) u = v - 5;
}
if (!u) { r = false; break; }
q += u;
}
if (!r) continue;
if (p._t === k) q += 50;
else if (p._t.indexOf(k) === 0) q += 25;
n.push({
tipo: p.tipo, id: p.id, titulo: p.titulo, subtitulo: p.subtitulo,
score: q, _prio: d(p.tipo), _len: p._t.length, _ordem: p._ordem
});
}
n.sort(function (y, z) {
if (z.score !== y.score) return z.score - y.score;
if (y._prio !== z._prio) return y._prio - z._prio;
if (y._len !== z._len) return y._len - z._len;
return y._ordem - z._ordem;
});
var w = [];
for (var x = 0; x < n.length && w.length < j; x++) {
w.push({ tipo: n[x].tipo, id: n[x].id, titulo: n[x].titulo, subtitulo: n[x].subtitulo, score: n[x].score });
}
return w;
}
};
a.Busca = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
