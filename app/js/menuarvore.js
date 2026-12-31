/*RA:97ad2b58f293a7a0ba5664b77875df87:f22b5712e55058c85eda7db9a1a0af45*/
(function (a) {
"use strict";
function b(m) { return String(m == null ? "" : m); }
function c(m) { return b((m && (m.curto || m.nome)) || ""); }
function d(m, n, o) {
m = m || []; n = n || {}; o = o || {};
var p = b(o.ativo);
var q = o.abertos || {};
var r = [], s = {}, t = [];
m.forEach(function (v) {
if (!v) return;
var w = b(v.g);
if (!w || !n[w]) { r.push({ tipo: "item", mod: v }); return; }
if (!s[w]) { s[w] = []; t.push(w); r.push({ tipo: "grupo", id: w }); }
s[w].push(v);
});
var u = [];
r.forEach(function (v) {
if (v.tipo === "item") { u.push(v); return; }
var w = s[v.id] || [];
if (w.length === 1) { u.push({ tipo: "item", mod: w[0] }); return; }
var x = false;
w.forEach(function (y) { if (y.id === p) x = true; });
u.push({
tipo: "grupo", id: v.id, nome: b(n[v.id]),
filhos: w, temAtivo: x,
aberto: x || q[v.id] === true
});
});
return u;
}
function e(m) {
var n = 0;
(m || []).forEach(function (o) {
if (o.tipo === "sep") return;
if (o.tipo === "item") { n++; return; }
n += 1 + (o.aberto ? o.filhos.length : 0);
});
return n;
}
function f(m, n) {
var o = {};
for (var p in (m || {})) { if (Object.prototype.hasOwnProperty.call(m, p)) o[p] = m[p]; }
o[n] = !o[n];
return o;
}
function g(m, n) {
var o = "";
(m || []).forEach(function (p) { if (p && p.id === n) o = b(p.g); });
return o;
}
var h = {
ordem: [
{ id: "inicio", titulo: "" },
{ id: "planejamento", titulo: "Planejamento" },
{ id: "operacao", titulo: "Operação" },
{ id: "gestao", titulo: "Gestão" },
{ id: "analise", titulo: "Análise" },
{ id: "sistema", titulo: "Sistema" }
],
chaves: {
dashboard: ["inicio", 0],
orcar: ["planejamento", 0], bim: ["planejamento", 1], orgao: ["planejamento", 2],
obra: ["operacao", 0], canteiro: ["operacao", 1], equipe: ["operacao", 2],
dinheiro: ["gestao", 0], suprimentos: ["gestao", 1], ativos: ["gestao", 2],
relatorios: ["analise", 0],
config: ["sistema", 0]
}
};
function i(m, n) {
if (!m) return "";
if (m.tipo === "grupo") return n[m.id] ? m.id : "";
if (m.tipo !== "item" || !m.mod) return "";
if (n[m.mod.id]) return m.mod.id;
var o = b(m.mod.g);
return o && n[o] ? o : "";
}
function j(m, n) {
n = n || h;
var o = n.ordem || [], p = n.chaves || {};
var q = {}, r = [];
o.forEach(function (t) { q[t.id] = []; });
(m || []).forEach(function (t, u) {
if (!t || t.tipo === "sep") return;
var v = i(t, p), w = v ? p[v] : null;
if (w && q[w[0]]) q[w[0]].push({ no: t, pos: w[1] || 0, i: u });
else r.push(t);
});
var s = [];
o.forEach(function (t) {
var u = q[t.id];
if (!u.length) return;
u.sort(function (v, w) { return (v.pos - w.pos) || (v.i - w.i); });
s.push({ id: t.id, titulo: b(t.titulo), nos: u.map(function (v) { return v.no; }) });
});
if (r.length) s.push({ id: "outros", titulo: "Outros", nos: r });
return s;
}
function k(m) {
var n = [];
(m || []).forEach(function (o) {
o.nos.forEach(function (p) {
if (p.tipo === "item") n.push(p.mod.id);
else if (p.tipo === "grupo") p.filhos.forEach(function (q) { n.push(q.id); });
});
});
return n;
}
var l = {
montar: d, linhas: e, alternar: f,
grupoDe: g, rotulo: c,
secoes: j, idsDasSecoes: k, SECOES: h
};
a.MenuArvore = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
