/*RA:e9da73828cf3e3c6700e4872e1c24365:56dc1bb0a8f2b414a5846aa3800d0723*/
(function (a) {
"use strict";
var b = 10, c = 150000, d = 90;
function e(n) { return n == null ? "" : String(n); }
function f(n) { return Object.prototype.toString.call(n) === "[object Array]" ? n : []; }
function g(n) { n = Number(n); return isFinite(n) ? n : 0; }
function h(n) { return Math.round(g(n) * 10000) / 10000; }
function i(n) { return Math.round(g(n) * 100) / 100; }
function j(n) { return "R" + (n < 10 ? "0" + n : "" + n); }
function k() { return "rev" + Date.now().toString(36) + Math.floor(Math.random() * 1679616).toString(36); }
var l = { MAX: b, MAX_BYTES: c };
l.instantaneo = function (n) {
var o = Orcamento.calcular(n), p = Orcamento.totais(n);
var q = [], r = {};
f(n && n.etapas).forEach(function (u, v) { r[u.id] = v; q.push(e(u.nome)); });
var s = f(o.linhas).map(function (u) {
return [e(u.itemId), r[u.etapaId] == null ? 0 : r[u.etapaId], e(u.numero), e(u.codigo), e(u.descricao).slice(0, d),
e(u.unidade), h(u.quantidade), h(u.custoUnitario), i(u.precoTotal), i(u.custoTotal)];
});
var t = (n && n.bdi) || {};
return {
total: i(p.precoVenda), custoDireto: i(p.custoDireto), bdi: i(p.bdiPercentual), bdiModelo: e(t.modeloId),
comp: e(n && n.competenciaSinapi), uf: e(n && n.uf), regime: (n && n.desonerado) ? "desonerado" : "onerado",
nItens: s.length, etapas: q, linhas: s
};
};
l.lista = function (n) { return f(n && n.revisoes); };
function m(n) { try { return JSON.stringify(n).length; } catch (o) { return 0; } }
l.bytes = function (n) { return m(l.lista(n)); };
l.salvar = function (n, o, p) {
p = p || {};
var q = l.lista(n);
if (q.length >= b) return { ok: false, motivo: "O orçamento já tem " + b + " revisões guardadas. Exclua uma antiga para guardar outra." };
var r = 0; q.forEach(function (v) { if (v.n >= r) r = v.n + 1; });
var s = l.instantaneo(n);
var t = { id: k(), n: r, rotulo: j(r), em: e(p.agoraISO), por: e(p.por), motivo: e(o).replace(/^\s+|\s+$/g, "").slice(0, 300),
auto: !!p.auto };
for (var u in s) t[u] = s[u];
if (m(q) + m(t) > c)
return { ok: false, motivo: "As revisões deste orçamento passariam de " + Math.round(c / 1000) + " KB (teto para não pesar na nuvem). Exclua uma antiga e tente de novo." };
if (!n.revisoes) n.revisoes = [];
n.revisoes.push(t);
return { ok: true, rev: t };
};
l.excluir = function (n, o) {
var p = l.lista(n), q = p.length;
n.revisoes = p.filter(function (r) { return r.id !== o; });
if (!n.revisoes.length) delete n.revisoes;
return q !== l.lista(n).length;
};
l.obter = function (n, o) {
return l.lista(n).filter(function (p) { return p.id === o; })[0] || null;
};
l.comparar = function (n, o) {
function p(B) { var C = {}; f(B.linhas).forEach(function (D) { C[D[0]] = D; }); return C; }
function q(B, C) {
return { itemId: C[0], etapa: e(f(B.etapas)[C[1]]), numero: C[2], codigo: C[3], descricao: C[4], unidade: C[5], quantidade: C[6], custoUnitario: C[7], preco: C[8], custo: C[9] };
}
var r = p(n), s = p(o), t = [], u = [], v = [], w;
for (w in s) if (!r[w]) t.push(q(o, s[w]));
for (w in r) {
if (!s[w]) { u.push(q(n, r[w])); continue; }
var x = r[w], y = s[w], z = [];
if (x[3] !== y[3]) z.push("código");
if (x[4] !== y[4]) z.push("descrição");
if (x[5] !== y[5]) z.push("unidade");
if (Math.abs(x[6] - y[6]) > 0.00005) z.push("quantidade");
if (Math.abs(x[7] - y[7]) > 0.00005) z.push("custo unitário");
if (!z.length && Math.abs(x[8] - y[8]) > 0.005) z.push("preço");
if (z.length) v.push({ item: q(o, y), antes: q(n, x), campos: z, dif: i(y[8] - x[8]) });
}
t.sort(function (B, C) { return C.preco - B.preco; });
u.sort(function (B, C) { return C.preco - B.preco; });
v.sort(function (B, C) { return Math.abs(C.dif) - Math.abs(B.dif); });
var A = i(g(o.total) - g(n.total));
return {
incluidos: t, excluidos: u, alterados: v,
totalA: g(n.total), totalB: g(o.total), dif: A, pct: g(n.total) > 0 ? (A / g(n.total)) * 100 : null,
difIncluidos: i(t.reduce(function (B, C) { return B + C.preco; }, 0)),
difExcluidos: i(-u.reduce(function (B, C) { return B + C.preco; }, 0)),
difAlterados: i(v.reduce(function (B, C) { return B + C.dif; }, 0)),
bdiA: g(n.bdi), bdiB: g(o.bdi)
};
};
a.OrcRevisao = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
