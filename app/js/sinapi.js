/*RA:caa07cc99c3a13c85ccdafb4ea030964:f59022cd25142c53c5c0b7a461035d16*/
(function (a) {
"use strict";
var b = {
carregado: false,
competencia: null,
uf: null,
_itens: [],
_porCodigo: {},
_tokens: [],
ABA_REGIME: { CSD: false, ISD: false, CCD: true, ICD: true },
_corrigirRegime: function (c, d) {
if (c && typeof c.desonerado === "boolean") return 0;
var e = this.ABA_REGIME, f = 0;
for (var g = 0; g < d.length; g++) {
var h = e[String(d[g].fonte || "").toUpperCase()];
if (h === undefined) continue;
if (d[g].desonerado !== h) { d[g].desonerado = h; f++; }
}
if (f) {
try { console.warn("[SINAPI] regime corrigido na carga em " + f + " itens (pacote anterior à v1.1.204 gravava o flag invertido)."); } catch (i) {}
}
return f;
},
carregarDe: function (c) {
var d = c && c.dados ? c.dados : (Array.isArray(c) ? c : []);
var e = Util.arr(d).filter(function (f) { return f && Util.naoVazio(f.codigo); });
this._itens = e.filter(function (f) { return !f.semPrecoUF; });
this._semPreco = e.filter(function (f) { return !!f.semPrecoUF; });
this.regimeCorrigidos = this._corrigirRegime(c, this._itens);
this._corrigirRegime(c, this._semPreco);
this.competencia = (c && c.mes) || CONFIG.sinapi.competenciaPadrao;
this.uf = (c && c.uf) || CONFIG.sinapi.ufPadrao;
this._indexar();
this.carregado = true;
return this._itens.length;
},
carregarArquivo: function (c, d) {
var e = this;
var f = c || CONFIG.sinapi.arquivoDemo;
return fetch(f)
.then(function (g) {
if (!g.ok) throw new Error("HTTP " + g.status);
return g.json();
})
.then(function (g) { return e.carregarDe(g); })
.catch(function (g) {
if (d) throw g;
console.warn("[SINAPI] falhou base principal (" + f + "): " + g.message + " — usando amostra.");
return fetch(CONFIG.sinapi.arquivoAmostra)
.then(function (h) { return h.json(); })
.then(function (h) { return e.carregarDe(h); });
});
},
_indexar: function () {
this._porCodigo = {};
this._tokens = new Array(this._itens.length);
for (var c = 0; c < this._itens.length; c++) {
var d = this._itens[c];
this._porCodigo[String(d.codigo)] = d;
this._tokens[c] = Util.normalizar(d.codigo + " " + d.descricao);
}
var e = this._semPreco || [];
this._semPrecoPorCodigo = {};
this._semPrecoTokens = new Array(e.length);
for (var f = 0; f < e.length; f++) {
this._semPrecoPorCodigo[String(e[f].codigo)] = e[f];
this._semPrecoTokens[f] = Util.normalizar(e[f].codigo + " " + e[f].descricao);
}
},
obter: function (c) { return this._porCodigo[String(c)] || null; },
obterSemPreco: function (c) { return (this._semPrecoPorCodigo || {})[String(c)] || null; },
completarSemPrecoDoAnalitico: function (c) {
if (!c || !c.carregado || !c.todos) return 0;
if ((this._semPreco || []).length) return 0;
if (c.uf && this.uf && String(c.uf).toUpperCase() !== String(this.uf).toUpperCase()) return 0;
var d = function (g) { g = String(g || "").trim(); var h = g.match(/^(\d{2})[\/\-](\d{4})$/); return h ? h[2] + "-" + h[1] : g; };
if (c.competencia && this.competencia && d(c.competencia) !== d(this.competencia)) return 0;
var e = this, f = [];
c.todos().forEach(function (g) {
var h = String(g && g.codigo || "");
if (!h || e._porCodigo[h]) return;
f.push({ codigo: h, descricao: String(g.descricao || ""), unidade: String(g.unidade || ""),
custoUnitario: 0, tipo: "composicao", fonte: "CSD", desonerado: !!c.desonerado, semPrecoUF: true, origem: "analitico" });
});
this._semPreco = f;
this._indexar();
return f.length;
},
buscarSemPreco: function (c, d) {
d = d || {};
var e = d.max || 20, f = [];
var g = Util.normalizar(c).split(" ").filter(Boolean);
var h = this._semPreco || [], i = this._semPrecoTokens || [];
if (!g.length) return f;
for (var j = 0; j < h.length && f.length < e; j++) {
var k = h[j];
if (d.tipo && String(k.tipoItem || k.tipo || k.categoria).indexOf(d.tipo) === -1) continue;
if (d.desonerado != null && !!k.desonerado !== !!d.desonerado) continue;
var l = true;
for (var m = 0; m < g.length; m++) { if (i[j].indexOf(g[m]) === -1) { l = false; break; } }
if (l) f.push(k);
}
return f;
},
buscar: function (c, d) {
d = d || {};
var e = d.max || 60;
var f = Util.normalizar(c);
var g = f.split(" ").filter(Boolean);
var h = [];
if (!g.length) return h;
for (var i = 0; i < this._itens.length && h.length < e; i++) {
var j = this._itens[i];
if (d.tipo && String(j.tipoItem || j.tipo || j.categoria).indexOf(d.tipo) === -1) continue;
if (d.desonerado != null && !!j.desonerado !== !!d.desonerado) continue;
var k = this._tokens[i];
var l = true;
for (var m = 0; m < g.length; m++) {
if (k.indexOf(g[m]) === -1) { l = false; break; }
}
if (l) h.push(j);
}
h.sort(function (n, o) {
var p = (String(n.codigo) === c.trim()) ? 0 : 1;
var q = (String(o.codigo) === c.trim()) ? 0 : 1;
if (p !== q) return p - q;
return (n.descricao || "").length - (o.descricao || "").length;
});
return h;
},
resumo: function () {
return { carregado: this.carregado, total: this._itens.length, competencia: this.competencia, uf: this.uf };
},
importarTexto: function (c, d, e) {
e = e || {};
c = String(c || "").replace(/^﻿/, "").trim();
if (!c) return { ok: false, erro: "Conteúdo vazio." };
var f = null;
var g = c.charAt(0) === "{" || c.charAt(0) === "[" || /\.json$/i.test(d || "");
if (g) {
try {
var h = JSON.parse(c);
f = h && h.dados ? h : { dados: Array.isArray(h) ? h : [] };
} catch (j) { return { ok: false, erro: "JSON inválido: " + j.message }; }
} else {
f = this._parseCSV(c);
if (!f) return { ok: false, erro: "Não reconheci as colunas do CSV (preciso de Código, Descrição e Custo)." };
}
if (e.competencia) f.mes = e.competencia;
if (e.uf) f.uf = e.uf;
var i = this.carregarDe(f);
if (!i) return { ok: false, erro: "Nenhum item válido encontrado." };
return { ok: true, total: i, competencia: this.competencia, uf: this.uf, pacote: f };
},
_parseCSV: function (c) {
var d = c.split(/\r?\n/).filter(function (t) { return t.trim(); });
if (d.length < 2) return null;
var e = (d[0].split(";").length >= d[0].split(",").length) ? ";" : ",";
var f = this._splitCSV(d[0], e).map(Util.normalizar);
function g(t) {
for (var u = 0; u < f.length; u++) {
for (var v = 0; v < t.length; v++) { if (f[u].indexOf(t[v]) > -1) return u; }
}
return -1;
}
var h = g(["codigo", "cod"]);
var i = g(["descricao", "servico", "insumo"]);
var j = g(["unidade", "und", "unid"]);
var k = g(["custo unitario", "custounitario", "custo total", "custo", "preco", "valor"]);
var l = g(["mao de obra", "mo "]);
var m = g(["material", "mat "]);
var n = g(["equipamento", "eq "]);
if (h < 0 || k < 0) return null;
var o = [];
for (var p = 1; p < d.length; p++) {
var q = this._splitCSV(d[p], e);
var r = (q[h] || "").trim();
var s = Util.num(q[k]);
if (!r || s <= 0) continue;
o.push({
codigo: r,
descricao: i > -1 ? (q[i] || "").trim() : "",
unidade: j > -1 ? (q[j] || "un").trim() : "un",
custoUnitario: s,
custoMO: l > -1 ? Util.num(q[l]) : 0,
custoMAT: m > -1 ? Util.num(q[m]) : 0,
custoEQ: n > -1 ? Util.num(q[n]) : 0,
tipo: "composicao"
});
}
return o.length ? { tabela: "composicoes", count: o.length, dados: o } : null;
},
_splitCSV: function (c, d) {
var e = [], f = "", g = false;
for (var h = 0; h < c.length; h++) {
var i = c[h];
if (i === '"') { if (g && c[h + 1] === '"') { f += '"'; h++; } else g = !g; }
else if (i === d && !g) { e.push(f); f = ""; }
else f += i;
}
e.push(f);
return e;
}
};
a.Sinapi = b;
})(window);
