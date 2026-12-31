/*RA:8c7aba3964440ba3d9fafa8d911f32c8:fdbf9d30036db32480ad2ba235c4bfc5*/
(function (a) {
"use strict";
var b = "bimguarda:", c = 4, d = 12, e = 3, f = 40;
function g(o) { return String(o == null ? "" : o); }
function h(o) { return b + g(o) + ":indice"; }
function i(o, p) { return b + g(o) + ":c:" + g(p); }
function j(o, p) {
var q = Array.isArray(o) ? o.length : 0, r = Array.isArray(p) ? p.length : 0;
if (q >= e && r === 0) return "apagou";
if (q >= f && r <= q / 2) return "encolheu";
return "";
}
function k(o, p) {
var q = (Array.isArray(o) ? o : []).filter(function (u) { return u && u.id; }), r = [], s = [], t = {};
q = [p].concat(q);
q.forEach(function (u, v) {
var w = g(u.obraId), x = t[w] || 0;
var y = v > 0 && w === g(p.obraId) && u.marca && u.marca === p.marca;
if (y || x >= c || s.length >= d) { r.push(u.id); return; }
t[w] = x + 1; s.push(u);
});
return { indice: s, sair: r };
}
function l(o) {
var p = Array.isArray(o) ? o : [], q = p.length + "|";
[0, Math.floor(p.length / 2), p.length - 1].forEach(function (t) { if (p[t]) q += JSON.stringify(p[t]).slice(0, 400) + "|"; });
var r = 5381;
for (var s = 0; s < q.length; s++) r = ((r * 33) ^ q.charCodeAt(s)) >>> 0;
return p.length + "-" + r.toString(36);
}
function m() { var o = a.Idb; return (o && o.get && o.set) ? o : null; }
var n = {
julgar: j, incluir: k, marca: l, chaveIndice: h, chaveCopia: i,
MAX_OBRA: c, MAX_TUDO: d,
listar: function (o) {
var p = m();
if (!p) return Promise.resolve([]);
return p.get(h(o)).then(function (q) { return Array.isArray(q) ? q : []; }, function () { return []; });
},
obter: function (o, p) {
var q = m();
if (!q) return Promise.resolve(null);
return q.get(i(o, p)).then(function (r) { return r || null; }, function () { return null; });
},
guardar: function (o, p) {
var q = this, r = m();
if (!r || !p || !p.foto || !(p.foto.ops || []).length) return Promise.resolve(null);
var s = p.em || new Date().toISOString();
var t = { id: "g" + Date.parse(s).toString(36) + Math.random().toString(36).slice(2, 7), obraId: g(p.obraId || "geral"), obraNome: g(p.obraNome), em: s, n: p.foto.ops.length, motivo: g(p.motivo || "apagou"), marca: l(p.foto.ops) };
this._fila = (this._fila || Promise.resolve()).then(function () {
return r.set(i(o, t.id), p.foto).then(function () { return q.listar(o); }).then(function (u) {
var v = k(u, t);
return r.set(h(o), v.indice).then(function () {
v.sair.forEach(function (w) { if (r.del) r.del(i(o, w))["catch"](function () {}); });
return t;
});
});
}).then(null, function () { return null; });
return this._fila;
},
tirar: function (o, p) {
var q = this, r = m();
if (!r) return Promise.resolve(false);
this._fila = (this._fila || Promise.resolve()).then(function () {
return q.listar(o).then(function (s) { return r.set(h(o), s.filter(function (t) { return t && t.id !== p; })); })
.then(function () { return r.del ? r.del(i(o, p)) : null; }).then(function () { return true; });
}).then(null, function () { return false; });
return this._fila;
}
};
a.BimGuarda = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : globalThis);
