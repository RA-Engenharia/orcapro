/*RA:f921499c5175cc107cb3b13ad8f1f01e:7e7a341c18e0e84cbadccd6df92ecb4c*/
(function (a) {
"use strict";
var b = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
var c = a.Mor || (typeof require === "function" ? require("./motor.js") : null);
var d = ["area", "pavimentos", "peDireito", "padrao", "banheiros", "quartos", "perimetro"];
function e(i, j) { return Object.prototype.hasOwnProperty.call(i, j); }
function f(i) { return i === undefined || i === null || i === ""; }
function g(i) { return Object.prototype.toString.call(i) === "[object Array]" ? i : []; }
var h = {
CAMPOS_OBRA: d,
garantir: function (i) {
if (!i.mor || typeof i.mor !== "object") i.mor = { v: 1, tipologia: "", params: {}, respostas: {} };
if (!i.mor.params || typeof i.mor.params !== "object") i.mor.params = {};
if (!i.mor.respostas || typeof i.mor.respostas !== "object") i.mor.respostas = {};
return i.mor;
},
nascer: function (i, j, k) {
var l = b.tipologia(j);
if (!l) return { criadas: [], jaExistiam: [], erro: "Tipo de obra «" + j + "» não existe no catálogo." };
var m = this.garantir(i), n = [], o = [];
m.tipologia = l.id;
var p = {};
g(i.etapas).forEach(function (q) { p[b.semAcento(q.nome)] = true; });
l.etapas.forEach(function (q) {
if (p[b.semAcento(q)]) { o.push(q); return; }
k.addEtapa(i, q); p[b.semAcento(q)] = true; n.push(q);
});
return { criadas: n, jaExistiam: o, erro: "" };
},
entradaObra: function (i, j) {
var k = this.garantir(i), l = b.tipologia(k.tipologia), m = { tipo: l ? l.base : "residencial" }, n;
d.forEach(function (o) { if (!f(k.params[o])) m[o] = k.params[o]; });
if (j) for (n in j) if (e(j, n) && !f(j[n])) m[n] = j[n];
return m;
},
definirParams: function (i, j) {
var k = this.garantir(i);
d.forEach(function (l) { if (j && e(j, l)) { if (f(j[l])) delete k.params[l]; else k.params[l] = j[l]; } });
return k.params;
},
definirResposta: function (i, j, k) {
var l = this.garantir(i);
if (f(k)) delete l.respostas[j]; else l.respostas[j] = k;
},
etapaDoCatalogo: function (i) { return b.etapaPorNome(i); },
previa: function (i, j, k, l, m) {
var n = this.garantir(i), o = {}, p;
if (m) for (p in m) if (e(m, p)) o[p] = m[p];
for (p in n.respostas) if (e(n.respostas, p)) o[p] = n.respostas[p];
if (k) for (p in k) if (e(k, p)) { if (f(k[p])) delete o[p]; else o[p] = k[p]; }
var q = c.previaEtapa(j, this.entradaObra(i, l), o);
if (m && q.perguntas) q.perguntas.forEach(function (r) {
if (e(m, r.id) && !e(n.respostas, r.id) && !(k && e(k, r.id) && !f(k[r.id])) && String(r.valor) === String(m[r.id])) r.daMemoria = true;
});
return q;
},
inserir: function (i, j, k, l, m) {
var n = m.Orcamento, o = { inseridos: 0, jaExistiam: 0, semPreco: [], pendentes: 0, recusado: "" };
var p = null;
g(i.etapas).forEach(function (t) { if (t.id === j) p = t; });
if (!p) { o.recusado = "A etapa não existe mais neste orçamento."; return o; }
if (n.travadoPorAprovacao && n.travadoPorAprovacao(i)) { o.recusado = "Este orçamento está aprovado — crie uma revisão para acrescentar itens."; return o; }
var q = {};
g(p.itens).forEach(function (t) { if (t.mor && t.mor.regra) q[t.mor.regra] = true; });
var r = {}; g(l).forEach(function (t) { r[t] = true; });
var s = m.totalItens || 0;
g(k && k.itens).forEach(function (t) {
var u = t.mor.regra;
if (!r[u]) return;
if (q[u]) { o.jaExistiam++; return; }
if (t.estado === "erro") { o.pendentes++; return; }
if (m.limiteItens && s >= m.limiteItens) { o.recusado = "Limite de itens do plano atingido."; return; }
var v = t.codigo ? m.obter(t.codigo, t.fonte) : null;
var w = v ? Number(v.custoUnitario) || 0 : 0;
if (!(w > 0) && !m.permitirZerado) { o.semPreco.push(t.descricao); return; }
var x = v ? JSON.parse(JSON.stringify(v)) : { codigo: "", descricao: t.descricao, unidade: t.unidade, custoUnitario: 0 };
if (v && t.fonte && !x.baseFonte) x.baseFonte = t.fonte;
x.memoriaCalculo = "Motor de Orçamento por Regras — " + t.formula + (t.mor.formula ? " [" + t.mor.formula + "]" : "");
var y = {}; g(p.itens).forEach(function (A) { y[A.id] = true; });
n.addItem(i, p.id, x, t.quantidade);
var z = null;
g(p.itens).forEach(function (A) { if (!y[A.id]) z = A; });
if (z) {
z.mor = {
regra: t.mor.regra, formula: t.mor.formula, premissas: t.mor.premissas.slice(), origem: t.mor.origem || "catalogo",
qtdOrigem: t.mor.qtdOrigem || "estimado", porque: t.mor.porque || "",
confianca: v && t.estado === "ok" ? t.mor.confianca : "pendente", codigos: t.mor.codigos.slice(), intencao: t.mor.intencao,
vars: t.mor.vars || {}, elementoOrigem: t.mor.elementoOrigem || "", conferido: false
};
if (t.mor.casamento) z.mor.casamento = { confianca: t.mor.casamento.confianca, motivo: t.mor.casamento.motivo };
if (t.codigo && !v) z.mor.motivo = "o código " + t.codigo + " não está na base instalada neste orçamento";
}
q[u] = true; s++; o.inseridos++;
if (!v || t.estado !== "ok") o.pendentes++;
});
return o;
}
};
if (typeof module !== "undefined" && module.exports) module.exports = h;
a.MorManual = h;
})(typeof window !== "undefined" ? window : globalThis);
