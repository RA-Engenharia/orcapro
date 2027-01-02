/*RA:7428c769e4767ff4b7b7328bcc28cf76:22640e8f94973a82f71baab1461d29dd*/
(function (a) {
"use strict";
function b(p) { return Array.isArray(p) ? p : []; }
function c(p) { p = Number(p); return isFinite(p) ? p : 0; }
function d(p) { return Math.round(c(p) * 100) / 100; }
function e(p) { return String(p == null ? "" : p).replace(/\s+/g, " ").replace(/^ | $/g, ""); }
function f(p, q) { return p === "fundacao" ? "Fundação" : (q || "Outros"); }
function g(p, q, r, s) { return [p, e(q) || e(r), s || ""].join("|"); }
function h(p, q) {
var r = String(p || "");
return r === "MERCADO" ? "preço de mercado" : r === "MARMORARIA" ? "tabela da marmoraria" : r === "PROPRIA" ? "composição própria" : r === "SINAPI-MO" ? "mão de obra SINAPI" : q ? "SINAPI" : "";
}
function i(p, q, r) {
var s = { custo: d(r.custoDireto), preco: d(r.precoVenda), bdiPct: c(r.pct), mo: d(r.mo), mat: d(r.mat), eq: d(r.eq), semPreco: 0, foraEscopo: 0, itens: 0, disciplinas: [] };
var t = {}, u = {};
function v(z, A, B) {
var C = f(z, B), D = C + "|" + A, E = t[C], F = u[D];
if (!E) { E = t[C] = { id: C, nome: C, custo: 0, preco: 0, semPreco: 0, itens: 0, etapas: [] }; s.disciplinas.push(E); }
if (!F) { F = u[D] = { id: D, nome: A, curto: A.indexOf(C + ": ") === 0 ? A.charAt(C.length + 2).toUpperCase() + A.slice(C.length + 3) : A, custo: 0, preco: 0, semPreco: 0, itens: [] }; E.etapas.push(F); }
return { d: E, e: F };
}
var w = {}; b(p.etapas).forEach(function (z) { w[z.nome] = z; });
b(p.ordem).forEach(function (z) { w[z.nome] = z; v(z.id, z.nome, z.disciplina); });
function x(z, A) {
var B = w[z] || {}, C = v(B.id || "outros", z || "Outros serviços", B.disciplina);
A.chave = g(z, A.codigo, A.descricao, A.unidade); A.grupo = C.d.nome; A.etapa = C.e.nome;
C.e.itens.push(A); C.d.itens++; s.itens++;
if (A.semPreco) { C.e.semPreco++; C.d.semPreco++; s.semPreco++; }
C.e.custo = d(C.e.custo + A.custo); C.d.custo = d(C.d.custo + A.custo);
C.e.preco = d(C.e.preco + A.preco); C.d.preco = d(C.d.preco + A.preco);
}
b(r.linhas).forEach(function (z) {
var A = z.item || {}, B = !(c(z.custoUnitario) > 0);
x(z.etapaNome, {
codigo: e(z.codigo), descricao: e(z.descricao), unidade: z.unidade, quantidade: c(z.quantidade),
custoUnit: c(z.custoUnitario), custo: d(z.custoTotal), precoUnit: c(z.precoUnit), preco: d(z.precoTotal),
mo: c(A.custoMO), mat: c(A.custoMAT), eq: c(A.custoEQ), fonte: h(A.baseFonte, z.codigo), elementos: b(A.bimElementos).slice(),
provisorio: A.precoProvisorio ? A.precoProvisorio.motivo : "", estimativa: A.estimativa ? A.estimativa.motivo : "",
semPreco: B ? ((A.semPrecoBase && A.semPrecoBase.motivo) || "o código está na base, mas sem preço") : ""
});
});
function y(z, A) {
x(z.etapa, { codigo: e(z.codigo), descricao: e(z.descricao) || (z.codigo ? "código " + z.codigo : "peça sem composição"), unidade: z.unidade || "", quantidade: c(z.quantidade),
custoUnit: 0, custo: 0, precoUnit: 0, preco: 0, mo: 0, mat: 0, eq: 0, fonte: "", elementos: b(z.elementos).slice(), provisorio: "", estimativa: "", semPreco: A });
}
b(p.fora).forEach(function (z) { y(z, e(z.motivo) || "sem preço"); });
b(q && q.semLinha).forEach(function (z) { y(z, "o código " + z.codigo + " não está na base de preço carregada"); });
s.foraEscopo = b(p.foraEscopo).length;
s.opcional = d(b(p.opcionais).reduce(function (z, A) { return z + c(A.total); }, 0));
s.disciplinas = s.disciplinas.filter(function (z) { return z.itens > 0; });
s.disciplinas.forEach(function (z) {
z.etapas = z.etapas.filter(function (A) { return A.itens.length > 0; });
z.etapas.forEach(function (A) { A.itens.sort(function (B, C) { return (C.custo - B.custo) || (B.descricao < C.descricao ? -1 : B.descricao > C.descricao ? 1 : 0); }); });
});
return s;
}
function j(p) { var q = {}; b(p && p.disciplinas).forEach(function (r) { r.etapas.forEach(function (s) { s.itens.forEach(function (t) { var u = q[t.chave]; if (!u) q[t.chave] = { item: t, q: t.quantidade, c: t.custo, p: t.preco }; else { u.q += t.quantidade; u.c += t.custo; u.p += t.preco; } }); }); }); return q; }
function k(p, q) {
if (!p || !q) return null;
var r = j(p), s = j(q), t = [], u = {}, v = {};
function w(x) {
if (v[x]) return; v[x] = 1;
var y = r[x], z = s[x], A = (z || y).item, B = { chave: x, descricao: A.descricao, unidade: A.unidade, grupo: A.grupo, semPreco: !!(z && z.item.semPreco), novo: !y, saiu: !z,
quantidade: Math.round(((z ? z.q : 0) - (y ? y.q : 0)) * 1e4) / 1e4, custo: d((z ? z.c : 0) - (y ? y.c : 0)), preco: d((z ? z.p : 0) - (y ? y.p : 0)) };
if (!B.quantidade && !B.custo) return;
t.push(B); u[B.grupo] = u[B.grupo] || { custo: 0, preco: 0 }; u[B.grupo].custo = d(u[B.grupo].custo + B.custo); u[B.grupo].preco = d(u[B.grupo].preco + B.preco);
}
Object.keys(s).forEach(w); Object.keys(r).forEach(w);
if (!t.length) return null;
t.sort(function (x, y) { return Math.abs(y.custo) - Math.abs(x.custo); });
return { custo: d(q.custo - p.custo), preco: d(q.preco - p.preco), semPreco: q.semPreco - p.semPreco, itens: t, grupos: u };
}
var l = /^(PVC|CPVC|PPR|PEX|PEAD|PE|DN|MDF|MDP|NBR|ABNT|LED|PVA|EPS|XPS|EPDM|GLP|CA|RF|TR|QDC|DR|DPS|TV|IP|BWC|UE|RA|PROP|SAE|ASTM|MPA|ACM|OSB|CLT|HDPE|FCK|KVA|BTU|VRF|SICRO|SINAPI|II|III|IV|W|U|C|L|H|I)$/;
function m(p) {
var q = e(p), r = (q.match(/[A-ZÀ-Ú]/g) || []).length, s = (q.match(/[a-zà-ú]/g) || []).length;
if (r < 6 || s > r * 0.25) return q;
q = q.replace(/[^\s(),;\/]+/g, function (t) {
if (/^M[2²][.:]?$/.test(t)) return "m²" + t.slice(2); if (/^M[3³][.:]?$/.test(t)) return "m³" + t.slice(2);
if (/_/.test(t) || l.test(t.replace(/[.:]$/, ""))) return t;
if (/\d/.test(t)) return t.replace(/(\d)X(?=\d)/g, "$1x").replace(/(\d)(CM|MM|M|KG|KN|W|V)$/, function (u, v, w) { return v + (w === "W" || w === "V" ? w : w.toLowerCase()); });
return t.toLowerCase();
});
return q.charAt(0).toUpperCase() + q.slice(1);
}
function n(p, q) {
if (!p || !p.itens.length) return "";
var r = m(p.itens[0].descricao), s = p.itens.length - 1; q = q || 60;
if (r.length > q) r = r.slice(0, q - 1).replace(/[\s,;.\-]+$/, "") + "…";
return r + (s > 0 ? " e mais " + s : "");
}
var o = { arvore: i, diferenca: k, resumo: n, legivel: m, grupoDe: f };
a.OrcVivo = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
