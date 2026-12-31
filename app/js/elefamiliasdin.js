/*RA:0b477f5eeeb4ae63389c5253562e5d22:f7a45578332f2de99834d7106614ae01*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("EleFamilias", "./elefamilias.js");
if (!c || !d || !d.definicoesDin) return;
var e = [6, 10, 16, 20, 25, 32, 40];
var f = "catálogo Steck, p. 48 (referência curva B, 3 kA); cotas: ficha técnica FT-86/01, p. 5";
function g(r) { return JSON.parse(JSON.stringify(r)); }
function h(r) { return (r < 10 ? "0" : "") + r; }
function i(r, s) { for (var t = 0; t < r.tipos.length; t++) if (r.tipos[t].id === s) return r.tipos[t]; return null; }
function j(r, s, t, u, v) {
var w = i(r, s), x, y;
if (!w || i(r, t)) return null;
x = g(w); x.id = t; x.nome = u;
for (y in v) x.valores[y] = v[y];
return x;
}
var k = { nome: "Gravacao", tipoDado: "texto", valor: "", grupo: "Materiais", escopo: "tipo", descricao: "vazio = o desenho de sempre; ficha = o conferido na foto do produto (alavanca, flanco e dizeres)" };
function l(r) {
var s = [];
[1, 2].forEach(function (t) {
e.forEach(function (u) {
s.push(j(r, t + "p-c" + u, t + "p-b" + u, "Mini-disjuntor " + t + "P curva B " + u + " A (Steck SDD)", { Curva: "B", Rotulo: "B" + u, Codigo_fabricante: "SDD6" + t + "B" + h(u),
Icn_kA: 3, Peso_kg: 0, Fonte: f, Fonte_propriedades: "Steck, FT-86/01 e catálogo geral, p. 48", Gravacao: "ficha" }));
});
});
[6, 10, 16, 20, 25, 32, 40, 50, 63].forEach(function (t) {
s.push(j(r, "1p-c" + t, "1p-c" + t + "-foto", "Mini-disjuntor 1P curva C " + t + " A (Steck), como na foto", { Gravacao: "ficha" }));
});
return s;
}
function m(r) {
var s = [];
[2, 4].forEach(function (t) { [25, 40, 63].forEach(function (u) { s.push(j(r, t + "p-" + u, t + "p-" + u + "-foto", "IDR " + t + "P " + u + " A, 30 mA (Steck), como na foto", { Gravacao: "ficha" })); }); });
return s;
}
function n(r) {
return [20, 40].map(function (s) {
return j(r, "1p-" + s + "ka", "1p-" + s + "ka-c", "DPS classe II 1P 275 V " + s + " kA, corpo claro (Steck DPS" + s + "275C)", { Cor_corpo: "claro", Codigo_fabricante: "DPS" + s + "275C", Gravacao: "ficha" });
});
}
var o = {}, p = [];
[["ele-disjuntor", l], ["ele-dr", m], ["ele-dps", n]].forEach(function (r) {
var s = r[0], t = d.definicoesDin[s], u = c.obter(s, true);
if (!t || !u) return;
var v = r[1](u).filter(function (w) { return !!w; });
[t, u].forEach(function (w) {
if (!w.parametros.some(function (x) { return x.nome === k.nome; })) w.parametros.push(g(k));
v.forEach(function (x) { if (!i(w, x.id)) w.tipos.push(g(x)); });
});
o[s] = v.map(function (w) { return w.id; });
p.push(u);
});
if (p.length) c.registrar(p);
var q = { VERSAO: 1, novos: o };
a.EleFamiliasDin = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
