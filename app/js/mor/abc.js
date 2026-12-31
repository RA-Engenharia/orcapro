/*RA:8c8d1be47895554714483bcf54eae748:c64a95763fb7795e4b98cf5a1362792a*/
(function (a) {
"use strict";
function b(i) { return Object.prototype.toString.call(i) === "[object Array]" ? i : []; }
function c(i) { i = Number(i); return isFinite(i) ? i : 0; }
function d(i) { return Math.round(c(i) * 100) / 100; }
var e = 80, f = 95;
function g(i, j) {
j = j || {};
var k = j.limiteA || e, l = j.limiteB || f, m = [], n = 0, o = 0;
b(i && i.etapas).forEach(function (v) {
b(v && v.itens).forEach(function (w) {
if (!w) return;
var x = c(w.quantidade) * c(w.custoUnitario);
if (!(x > 0)) { n++; return; }
o += x;
m.push({ ord: m.length, etapaId: v.id, etapa: v.nome || "", itemId: w.id, codigo: String(w.codigo == null ? "" : w.codigo), descricao: w.descricao || "", unidade: w.unidade || "", quantidade: c(w.quantidade), custoUnitario: c(w.custoUnitario), valor: x, cotado: !!(w.cotacao && typeof w.cotacao === "object") });
});
});
m.sort(function (v, w) { return (w.valor - v.valor) || (v.ord - w.ord); });
var p = 0, q = { A: { n: 0, valor: 0, pct: 0 }, B: { n: 0, valor: 0, pct: 0 }, C: { n: 0, valor: 0, pct: 0 } };
m.forEach(function (v) {
var w = o > 0 ? (p / o) * 100 : 0;
v.classe = w < k ? "A" : (w < l ? "B" : "C");
p += v.valor;
v.pct = o > 0 ? d((v.valor / o) * 100) : 0;
v.acumPct = o > 0 ? d((p / o) * 100) : 0;
v.valor = d(v.valor);
q[v.classe].n++; q[v.classe].valor += v.valor;
});
["A", "B", "C"].forEach(function (v) { q[v].valor = d(q[v].valor); q[v].pct = o > 0 ? d((q[v].valor / o) * 100) : 0; });
var r = m.length;
var s = { A: q.A, B: q.B, C: q.C, total: d(o), nItens: r, semValor: n, pctItensA: r ? d((q.A.n / r) * 100) : 0 };
var t = m.filter(function (v) { return v.classe === "A" && !v.cotado; });
var u;
if (!r) u = "Sem itens com valor: não há curva ABC a mostrar.";
else u = q.A.n + " de " + r + " itens (" + String(s.pctItensA).replace(".", ",") + "%) são " + String(q.A.pct).replace(".", ",") + "% do valor (classe A)." +
(t.length ? " Cotar primeiro: " + t.slice(0, 5).map(function (v) { return v.descricao.slice(0, 40); }).join("; ") + (t.length > 5 ? " e mais " + (t.length - 5) : "") + "." : " Todos os itens A já têm cotação de fornecedor.");
return { linhas: m, resumo: s, cotarPrimeiro: t, texto: u };
}
var h = { LIM_A: e, LIM_B: f, curva: g };
if (typeof module !== "undefined" && module.exports) module.exports = h;
a.MorAbc = h;
})(typeof window !== "undefined" ? window : globalThis);
