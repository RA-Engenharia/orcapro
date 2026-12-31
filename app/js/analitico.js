/*RA:014d8a7e8b6f9de955430bb385c255ad:4e02c841513e7120b817bf7945de928e*/
(function (a) {
"use strict";
var b = {
carregado: false,
carregando: false,
competencia: null,
uf: null,
desonerado: null,
regimeAlvo: null,
_porCodigo: {},
_total: 0,
_promise: null,
_epoca: 0,
carregarDe: function (c) {
var d = (c && c.dados) ? c.dados : (Array.isArray(c) ? c : []);
var e = (c && typeof c.desonerado === "boolean") ? c.desonerado : null;
if (this.regimeAlvo !== null && e !== null && e !== this.regimeAlvo) {
throw new Error("analítico de regime errado: pedi " +
(this.regimeAlvo ? "desonerado" : "não desonerado") + " e veio " +
(e ? "desonerado" : "não desonerado"));
}
this.desonerado = (e !== null) ? e : this.regimeAlvo;
this._porCodigo = {};
for (var f = 0; f < d.length; f++) {
var g = d[f];
if (g && g.codigo != null) this._porCodigo[String(g.codigo)] = g;
}
this._total = d.length;
this._idxInsumos = null;
this.competencia = (c && c.mes) || null;
this.uf = (c && c.uf) || null;
this._normalizar();
this.carregado = true;
this.carregando = false;
try { if (typeof App !== "undefined" && App._avisarAnaliticoDeOutroMes) App._avisarAnaliticoDeOutroMes(); } catch (h) {}
return d.length;
},
_fetchUma: function (c) {
var d = (typeof DecompressionStream !== "undefined") && (typeof Response !== "undefined");
var e = function () { return fetch(c).then(function (f) { if (!f.ok) throw new Error("HTTP " + f.status); return f.json(); }); };
if (!d || /\.gz$/.test(c)) return e();
return fetch(c + ".gz").then(function (f) {
if (!f.ok || !f.body) throw new Error("sem .gz");
return new Response(f.body.pipeThrough(new DecompressionStream("gzip"))).json();
}).catch(e);
},
_fetchJson: function (c, d) {
var e = this;
var f = [];
function g(j) { if (j && f.indexOf(j) < 0) f.push(j); }
if (Array.isArray(c)) c.forEach(g); else g(c);
if (Array.isArray(d)) d.forEach(g); else g(d);
if (!f.length) return Promise.reject(new Error("sem url"));
var h = this._fetchUma(f[0]);
for (var i = 1; i < f.length; i++) {
h = (function (j, k) {
return k.catch(function () { return e._fetchUma(j); });
})(f[i], h);
}
return h;
},
carregarArquivo: function (c, d) {
var e = this;
if (this.carregado) return Promise.resolve(this._total);
if (this._promise) return this._promise;
this.carregando = true;
var f = this._epoca;
this._promise = this._fetchJson(c || "data/sinapi-MG-analitico.json", d)
.then(function (g) {
if (f !== e._epoca) throw new Error("cancelado");
return e.carregarDe(g);
})
.catch(function (g) { if (f === e._epoca) { e.carregando = false; e._promise = null; } throw g; });
return this._promise;
},
reset: function () {
this._epoca++;
this.carregado = false; this.carregando = false; this._promise = null;
this._porCodigo = {}; this._total = 0; this._idxInsumos = null; this.competencia = null; this.uf = null;
this.desonerado = null;
},
_normalizar: function () {
var c = this, d = {};
var e = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
var f = { mo: 1, mat: 0, eq: 0 };
function g(j) { return e.test(String(j || '').toUpperCase()); }
function h(j) {
var k = (j.custoMO || 0) + (j.custoMAT || 0) + (j.custoEQ || 0);
if (k <= 0) return { mo: 0, mat: 1, eq: 0 };
return { mo: (j.custoMO || 0) / k, mat: (j.custoMAT || 0) / k, eq: (j.custoEQ || 0) / k };
}
function i(j, k) {
j = String(j);
if (d[j]) return d[j];
var l = c._porCodigo[j];
if (!l) return null;
if (g(l.descricao)) { d[j] = f; return f; }
if (k[j]) return h(l);
k[j] = 1;
var m = 0, n = 0, o = 0, p = false;
var q = Array.isArray(l.insumos) ? l.insumos : [];
for (var r = 0; r < q.length; r++) {
var s = q[r], t = Number(s.custoTotal) || 0;
if (t <= 0) continue;
p = true;
var u = (s.tipo === "COMPOSICAO") ? (g(s.descricao) ? f : i(s.codigo, k)) : null;
if (u) { m += t * u.mo; n += t * u.mat; o += t * u.eq; }
else if (s.categoria === "MO") m += t;
else if (s.categoria === "EQ") o += t;
else n += t;
}
delete k[j];
var v = (p && (m + n + o) > 0)
? { mo: m / (m + n + o), mat: n / (m + n + o), eq: o / (m + n + o) }
: h(l);
d[j] = v;
return v;
}
Object.keys(this._porCodigo).forEach(function (j) {
var k = c._porCodigo[j];
var l = Array.isArray(k.insumos) ? k.insumos : [];
var m = 0, n = 0, o = 0, p = false;
l.forEach(function (s) {
var t = Number(s.custoTotal) || 0;
if (s.tipo === "COMPOSICAO") {
var u = g(s.descricao) ? f : i(s.codigo, {});
if (u) {
s.categoria = (u.mo >= u.mat && u.mo >= u.eq) ? "MO" : (u.eq > u.mat ? "EQ" : "MAT");
m += t * u.mo; n += t * u.mat; o += t * u.eq;
if (t > 0) p = true;
return;
}
}
if (s.categoria === "MO") m += t; else if (s.categoria === "EQ") o += t; else n += t;
if (t > 0) p = true;
});
if (p && (m + n + o) > 0) {
var q = m + n + o;
var r = (k.custoMO || 0) + (k.custoMAT || 0) + (k.custoEQ || 0) || q;
k.custoMO = Math.round(r * (m / q) * 100) / 100;
k.custoMAT = Math.round(r * (n / q) * 100) / 100;
k.custoEQ = Math.round(r * (o / q) * 100) / 100;
}
});
},
obter: function (c) { return this._porCodigo[String(c)] || null; },
tem: function (c) { return !!this._porCodigo[String(c)]; },
_idxInsumos: null,
_indexarInsumos: function () {
var c = {}, d = this;
Object.keys(this._porCodigo).forEach(function (e) {
var f = d._porCodigo[e].insumos;
if (!Array.isArray(f)) return;
for (var g = 0; g < f.length; g++) {
var h = f[g];
if (!h || h.codigo == null) continue;
var i = String(h.codigo), j = c[i];
if (!j || (!(Number(j.custoUnitario) > 0) && Number(h.custoUnitario) > 0)) c[i] = h;
}
});
this._idxInsumos = c;
},
insumo: function (c) {
if (!this.carregado) return null;
if (!this._idxInsumos) this._indexarInsumos();
var d = this._idxInsumos[String(c)];
if (!d || String(d.tipo).toUpperCase() === "COMPOSICAO") return null;
return {
codigo: String(d.codigo),
descricao: d.descricao || "",
unidade: d.unidade || "",
custoUnitario: Number(d.custoUnitario) || 0,
categoria: d.categoria || "",
tipoItem: "insumo",
fonte: "SINAPI",
origemPreco: d.precoAtribuidoSP ? "SP" : "UF"
};
},
todos: function () {
var c = this, d = [];
Object.keys(this._porCodigo).forEach(function (e) { d.push(c._porCodigo[e]); });
return d;
},
razoes: function (c) {
var d = this.obter(c);
if (!d) return null;
var e = (d.custoMO || 0) + (d.custoMAT || 0) + (d.custoEQ || 0);
if (e <= 0) return { mo: 0, mat: 1, eq: 0 };
return { mo: (d.custoMO || 0) / e, mat: (d.custoMAT || 0) / e, eq: (d.custoEQ || 0) / e };
},
quebra: function (c, d) {
var e = this.razoes(c);
var f = Number(d) || 0;
if (!e) return { custoMO: 0, custoMAT: f, custoEQ: 0 };
return { custoMO: f * e.mo, custoMAT: f * e.mat, custoEQ: f * e.eq };
},
resumo: function () { return { carregado: this.carregado, total: this._total, competencia: this.competencia, uf: this.uf }; }
};
if (a) a.Analitico = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
