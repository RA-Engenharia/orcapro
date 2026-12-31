/*RA:07ed8c88b67d7c2019225e8fab078bf1:73eabeae1d200b19f2352cfb0d2424d1*/
(function (a) {
"use strict";
var b = "composicoes_proprias";
function c(f) { return String((f && f.codigo) != null ? f.codigo : "").trim().toLowerCase(); }
function d(f) { return String((f && (f.atualizadoEm || f.criadoEm)) || ""); }
var e = {
ENTIDADE: b,
paraRegistro: function (f, g) {
if (!f || f.codigo == null) return null;
var h = {}, i;
for (i in f) if (Object.prototype.hasOwnProperty.call(f, i)) h[i] = f[i];
h.id = c(f);
if (!h.id) return null;
h.atualizadoEm = String(f.atualizadoEm || f.criadoEm || g || "");
if (!h.criadoEm) h.criadoEm = h.atualizadoEm;
return h;
},
paraItem: function (f) {
if (!f || f.codigo == null) return null;
var g = {}, h;
for (h in f) if (Object.prototype.hasOwnProperty.call(f, h)) g[h] = f[h];
delete g.id;
delete g._conflitoDe;
return g;
},
mesclar: function (f, g, h) {
h = h || {};
var i = {}, j = [], k = this;
function l(o) {
try { return JSON.stringify({ d: o.descricao, u: o.unidade, i: o.insumos }); } catch (p) { return "?"; }
}
function m(o) {
var p = l(o), q = 0x811c9dc5, r;
for (r = 0; r < p.length; r++) {
q ^= p.charCodeAt(r);
q = (q + ((q << 1) + (q << 4) + (q << 7) + (q << 8) + (q << 24))) >>> 0;
}
return ("0000000" + q.toString(16)).slice(-4);
}
function n(o, p) {
var q = c(o);
if (!q) return;
var r = h[q];
if (r && !(d(o) > String(r))) return;
var s = i[q];
if (!s) { i[q] = { v: o, esp: p }; j.push(q); return; }
var t = o.criadoPor && s.v.criadoPor &&
String(o.criadoPor) !== String(s.v.criadoPor) &&
l(o) !== l(s.v);
if (!t) {
if (d(o) > d(s.v)) i[q] = { v: o, esp: p };
return;
}
var u = String(o.criadoEm || "") < String(s.v.criadoEm || "");
var v = u ? o : s.v, w = u ? p : s.esp;
var x = u ? s.v : o, y = u ? s.esp : p;
i[q] = { v: v, esp: w };
var z = String(x.renomeadaDe || x.codigo);
var A = (z + "-" + m(x)).toLowerCase();
var B = i[A];
if (B && l(B.v) === l(x)) return;
var C = h[A];
if (C && !(d(x) > String(C))) return;
var D = {}, E;
for (E in x) if (Object.prototype.hasOwnProperty.call(x, E)) D[E] = x[E];
D.codigo = z + "-" + m(x);
D.renomeadaDe = z;
if (D.id) D.id = A;
i[A] = { v: D, esp: y };
if (!B) j.push(A);
}
(f || []).forEach(function (o) { n(o, false); });
(g || []).forEach(function (o) { n(o, true); });
return j.map(function (o) {
var p = i[o];
return p.esp ? k.paraItem(p.v) : p.v;
}).filter(Boolean);
},
clonesParaLimpar: function (f) {
var g = this, h = (f || []).filter(Boolean);
function i(o) {
try { return JSON.stringify({ d: o.descricao, u: o.unidade, i: o.insumos }); }
catch (p) { return "?"; }
}
function j(o) { return String(o.renomeadaDe || o.codigo || "").trim().toLowerCase(); }
var k = h.slice().sort(function (o, p) {
var q = String(o.criadoEm || ""), r = String(p.criadoEm || "");
if (q !== r) return q < r ? -1 : 1;
var s = String(o.codigo || ""), t = String(p.codigo || "");
return s < t ? -1 : (s > t ? 1 : 0);
});
var l = {}, m = [];
k.forEach(function (o) {
var p = j(o) + "|" + i(o);
if (!l[p]) { l[p] = o; return; }
if (o.renomeadaDe) m.push(o);
});
var n = {};
m.forEach(function (o) { n[c(o)] = 1; });
return { fica: h.filter(function (o) { return !n[c(o)]; }), sai: m };
},
faltandoNoEspelho: function (f, g) {
var h = {};
(g || []).forEach(function (j) { var k = c(j); if (k) h[k] = j; });
var i = [];
(f || []).forEach(function (j) {
var k = c(j);
if (!k) return;
var l = h[k];
if (!l || d(j) > d(l)) i.push(j);
});
return i;
}
};
a.PropriaSync = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : this);
