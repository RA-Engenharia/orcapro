/*RA:e43ca0ea427a76fbbc039b1d5538ab36:f0e4ee9ae3f6289e3faa279705e889c1*/
(function (a) {
"use strict";
function b(d) {
d = String(d == null ? "" : d).toLowerCase();
return d.normalize ? d.normalize("NFD").replace(/[̀-ͯ]/g, "") : d;
}
var c = {
carregado: false,
carregando: false,
uf: null,
_idx: [],
_tokens: [],
_porChave: {},
_promise: null,
_promiseUf: null,
construir: function () {
var d = [], e = [], f = {}, g = {};
if (typeof Analitico !== "undefined" && Analitico.carregado && Analitico._porCodigo) {
var h = Analitico._porCodigo;
for (var i in h) {
if (!h.hasOwnProperty(i)) continue;
var j = h[i], k = (j && j.insumos) || [];
for (var l = 0; l < k.length; l++) {
var m = k[l];
if (!m || m.codigo == null) continue;
var n = m.categoria || "";
if (n !== "MO" && n !== "MAT" && n !== "EQ") continue;
var o = "SINAPI:" + m.codigo;
if (g[o]) continue;
g[o] = 1;
var p = {
codigo: String(m.codigo),
descricao: m.descricao || "",
unidade: m.unidade || "",
custoUnitario: Number(m.custoUnitario) || 0,
categoria: m.categoria || "MAT",
fonte: "SINAPI"
};
d.push(p); e.push(b(p.codigo + " " + p.descricao)); f[o] = p;
}
}
this.uf = Analitico.uf || this.uf;
}
if (typeof Bases !== "undefined" && Bases.lista) {
try {
Bases.lista().forEach(function (q) {
if (!q || !q.ativa || q.fonte === "SINAPI") return;
var r = (typeof Bases.itensDe === "function") ? Bases.itensDe(q.fonte) : null;
if (!r) return;
for (var s = 0; s < r.length; s++) {
var t = r[s];
if (!t || t.codigo == null) continue;
var u = (t.tipoItem === "insumo") || (typeof Bases.tipoDe === "function" && Bases.tipoDe(t) === "insumo");
if (!u) continue;
var v = q.fonte + ":" + t.codigo;
if (g[v]) continue;
g[v] = 1;
var w = { codigo: String(t.codigo), descricao: t.descricao || "", unidade: t.unidade || "", custoUnitario: Number(t.custoUnitario) || 0, categoria: t.categoria || "MAT", fonte: q.fonte };
d.push(w); e.push(b(w.codigo + " " + w.descricao)); f[v] = w;
}
});
} catch (q) { }
}
this._idx = d; this._tokens = e; this._porChave = f;
this.carregado = d.length > 0;
this.carregando = false;
return d.length;
},
carregar: function (d, e, f) {
var g = this;
if (this.carregado && (!e || !this.uf || this.uf === e)) return Promise.resolve(this._idx.length);
if (this._promise && (!e || !this._promiseUf || this._promiseUf === e)) return this._promise;
if (this._promise && typeof Analitico !== "undefined" && Analitico.reset) Analitico.reset();
this.carregando = true;
if (typeof Analitico !== "undefined" && Analitico.carregado && (!e || !Analitico.uf || Analitico.uf === e)) {
this._promise = null; this._promiseUf = null; this.construir();
return Promise.resolve(this._idx.length);
}
if (typeof Analitico === "undefined") { this.carregando = false; return Promise.reject(new Error("Analitico indisponível")); }
if (Analitico.reset && Analitico.uf && e && Analitico.uf !== e) Analitico.reset();
this._reset();
this._promiseUf = e || null;
this._promise = Analitico.carregarArquivo(d, f).then(function () {
g._promise = null; g._promiseUf = null;
return g.construir();
}).catch(function (h) { g.carregando = false; g._promise = null; g._promiseUf = null; throw h; });
return this._promise;
},
_reset: function () { this.carregado = false; this._idx = []; this._tokens = []; this._porChave = {}; },
buscar: function (d, e) {
if (typeof e === "number") e = { max: e };
e = e || {};
var f = e.max || 40, g = e.categoria || null;
var h = b(d), i = h.split(" ").filter(Boolean);
if (!i.length) return [];
var j = String(d).trim();
var k = function (u, v) {
var w = (u.codigo === j) ? 0 : 1, x = (v.codigo === j) ? 0 : 1;
if (w !== x) return w - x;
return (u.descricao || "").length - (v.descricao || "").length;
};
var l = [];
for (var m = 0; m < this._idx.length; m++) {
var n = this._tokens[m], o = true;
for (var p = 0; p < i.length; p++) { if (n.indexOf(i[p]) === -1) { o = false; break; } }
if (!o) continue;
var q = this._idx[m];
if (g && q.categoria !== g) continue;
l.push(q);
}
l.sort(k);
var r = l.slice(0, f);
if (r.length < f && e.incluirBases !== false && typeof Bases !== "undefined" && Bases.buscar) {
try {
var s = {}; r.forEach(function (u) { s[u.fonte + ":" + u.codigo] = 1; });
var t = [];
Bases.buscar(d, { max: f, tipo: "insumo" }).forEach(function (u) {
var v = u.item || {}; var w = (u.fonte || "") + ":" + v.codigo;
if (!v.codigo || c._porChave[w] || s[w]) return;
if (g && (v.categoria || "MAT") !== g) return;
t.push({ codigo: String(v.codigo), descricao: v.descricao || "", unidade: v.unidade || "", custoUnitario: Number(v.custoUnitario) || 0, categoria: v.categoria || "MAT", fonte: u.fonte || "" });
});
t.sort(k);
r = r.concat(t).slice(0, f);
} catch (u) { }
}
return r;
},
obter: function (d, e) {
if (e === undefined) { e = d; d = null; }
if (d) return this._porChave[String(d).toUpperCase() + ":" + e] || null;
for (var f in this._porChave) { if (this._porChave.hasOwnProperty(f) && f.split(":")[1] === String(e)) return this._porChave[f]; }
return null;
},
resumo: function () {
var d = 0, e = 0, f = 0;
for (var g = 0; g < this._idx.length; g++) {
var h = this._idx[g].categoria;
if (h === "MO") d++; else if (h === "EQ") f++; else e++;
}
return { carregado: this.carregado, total: this._idx.length, uf: this.uf, mo: d, mat: e, eq: f };
}
};
if (a) a.Insumos = c;
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
