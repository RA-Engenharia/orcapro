/*RA:f6621d59dde8c472e6b7ad784d6e3222:715af8de9c8cf363f4411b8f19e794fa*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function c() { return b("HidPrecoMercadoDados", "./hidprecomercadodados.js") || { itens: {}, ordem: [], semPreco: [] }; }
function d(m) { return m == null ? "" : String(m); }
function e(m) { var n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d(m)); return n ? n[3] + "/" + n[2] + "/" + n[1] : d(m); }
function f(m) { var n = (Math.round(m * 100) / 100).toFixed(2).split("."); n[0] = n[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return "R$ " + n.join(","); }
function g(m) { return m == null ? m : JSON.parse(JSON.stringify(m)); }
function h(m) {
var n = c().itens[d(m)]; if (!n) return null;
var o = g(n);
o.texto = n.estimativa ? "ESTIMATIVA de mercado (" + e(n.data) + ", teto conservador: o preço de " + n.estimativaDe + ")" : "referência de mercado (" + e(n.data) + ", " + n.loja + ")";
o.criterio = n.estimativa ? n.nota + "; só fornecimento, sem mão de obra"
: (!n.estimativa && n.nFontes === 1 ? "1 fonte — conferir: " : "") + "o maior de " + n.nFontes + " preço(s) público(s) de varejo (regra RA: na incerteza, o mais alto)" + (n.menosQueMinimo ? " — menos de " + c().minFontes + " fontes: " + n.nota : "") + "; só fornecimento, sem mão de obra";
o.textoLongo = o.texto + " — " + f(n.valor) + "/" + n.unidade + "; " + o.criterio + "; " + n.url;
return o;
}
function i(m, n) {
var o = (m || []).map(h);
if (!o.length || o.some(function (r) { return !r; })) return null;
var p = o.reduce(function (r, s) { return r + s.valor; }, 0), q = o.map(function (r) { return r.data; }).sort();
return { id: (m || []).join("+"), valor: Math.round(p * 100) / 100, unidade: "UN", data: q[0], loja: o.map(function (r) { return r.loja; }).filter(function (r, s, t) { return t.indexOf(r) === s; }).join(" / "),
url: o[0].url, partes: o, nFontes: Math.min.apply(null, o.map(function (r) { return r.nFontes; })), menosQueMinimo: o.some(function (r) { return r.menosQueMinimo; }),
texto: "referência de mercado (" + e(q[0]) + ", soma de " + o.length + " peças" + (n ? " — " + n : "") + ")",
criterio: o.map(function (r) { return r.id + " " + f(r.valor) + " (" + r.loja + ")"; }).join(" + ") + "; só fornecimento, sem mão de obra" };
}
function j() { return c().ordem.slice(); }
function k() { return c().semPreco.slice(); }
var l = { VERSAO: 1, ref: h, soma: i, ids: j, semPreco: k, textoData: e };
a.HidPrecoMercado = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
