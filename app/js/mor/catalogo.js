/*RA:ac4109940587a8c6db96fb976a025e20:58ee510cffd66396bf1aa8e2ed69b7fb*/
(function (a) {
"use strict";
var b = a.MorRegras || (typeof require === "function" ? require("./regras.js") : null);
var c = null;
function d(l) {
var m = String(l == null ? "" : l);
try { m = m.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (n) {}
return m.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").toUpperCase();
}
function e() {
var l = a.MorDados;
if ((!l || !l.etapas || !l.codigos || !l.tipologias) && typeof require === "function") {
["codigos", "codigos-f3", "preliminares", "cobertura", "residencial", "extensoes", "etapas-estrutura", "etapas-acabamento", "etapas-instalacoes", "etapas-tipologias", "tipologias"].forEach(function (m) {
try { require("./catalogo-dados/" + m + ".js"); } catch (n) { }
});
l = a.MorDados;
}
return l || {};
}
var f = [
{ id: "area", txt: "Área construída (m²)", num: true, obrigatoria: true, min: 1, max: 20000 },
{ id: "pavimentos", txt: "Pavimentos", num: true, padrao: 1, min: 1, max: 4 },
{ id: "peDireito", txt: "Pé-direito (m)", num: true, padrao: 2.8, min: 2.3, max: 6 },
{ id: "padrao", txt: "Padrão de acabamento", op: ["popular", "normal", "alto"], rotulos: { popular: "Popular", normal: "Normal", alto: "Alto" }, padrao: "normal" },
{ id: "banheiros", txt: "Banheiros (vazio = estimar)", num: true, opcional: true, min: 1, max: 6 },
{ id: "quartos", txt: "Quartos (vazio = estimar)", num: true, opcional: true, min: 0, max: 6 },
{ id: "perimetro", txt: "Perímetro externo (m) (vazio = estimar)", num: true, opcional: true, min: 1, max: 2000 }
];
var g = [];
function h(l, m) {
var n = {}, o;
for (o in l) if (Object.prototype.hasOwnProperty.call(l, o)) n[o] = l[o];
n.perguntas = (l.perguntas || []).map(function (x) { var y = {}, z; for (z in x) if (Object.prototype.hasOwnProperty.call(x, z)) y[z] = x[z]; return y; });
n.itens = (l.itens || []).map(function (x) { var y = {}, z; for (z in x) if (Object.prototype.hasOwnProperty.call(x, z)) y[z] = x[z]; return y; });
n.vars = (l.vars || []).slice(); n.premissas = (l.premissas || []).slice(); n.usa = (l.usa || []).slice();
(m.perguntas || []).forEach(function (x) { n.perguntas.push(x); });
(m.vars || []).forEach(function (x) { n.vars.push(x); });
(m.premissas || []).forEach(function (x) { n.premissas.push(x); });
(m.usa || []).forEach(function (x) { if (n.usa.indexOf(x) < 0) n.usa.push(x); });
var p = m.ajustes || {}, q;
for (q in p) if (Object.prototype.hasOwnProperty.call(p, q)) {
var r = null; n.itens.forEach(function (x) { if (x.chave === q) r = x; });
if (!r) { g.push("extensão de «" + l.id + "»: o item «" + q + "» não existe"); continue; }
for (var s in p[q]) if (Object.prototype.hasOwnProperty.call(p[q], s)) r[s] = p[q][s];
}
var t = m.ajustesPerguntas || {}, u;
for (u in t) if (Object.prototype.hasOwnProperty.call(t, u)) {
var v = null; n.perguntas.forEach(function (x) { if (x.id === u) v = x; });
if (!v) { g.push("extensão de «" + l.id + "»: a pergunta «" + u + "» não existe"); continue; }
for (var w in t[u]) if (Object.prototype.hasOwnProperty.call(t[u], w)) v[w] = t[u][w];
}
(m.itens || []).forEach(function (x) { n.itens.push(x); });
return n;
}
function i(l) {
var m = e().codigos.TUDO;
var n = {
id: l.id, etapa: l.etapa, ordem: l.ordem, novo: !!l.novo, geometria: l.geometria || "", usa: (l.usa || []).slice(),
premissas: (l.premissas || []).map(function (o) { return typeof o === "string" ? { texto: o } : { quando: o.quando || "", texto: o.texto }; }),
vars: (l.vars || []).map(function (o) { return [o[0], o[1]]; }),
perguntas: (l.perguntas || []).map(function (o) { var p = {}; for (var q in o) if (Object.prototype.hasOwnProperty.call(o, q)) p[q] = o[q]; return p; }),
itens: (l.itens || []).map(function (o) {
var p = {}, q;
for (q in o) if (Object.prototype.hasOwnProperty.call(o, q)) p[q] = o[q];
var r = o.codigos ? o.codigos.slice() : (o.cod && m[o.cod] ? [m[o.cod][0]] : []);
p.codigos = r;
if (o.cod && m[o.cod]) { p.desc = o.desc || m[o.cod][1]; p.un = o.un || m[o.cod][2]; }
p.qtd = o.qtd === undefined ? null : o.qtd;
p.quando = o.quando || "";
p.intencao = o.intencao || String(p.desc || "").toLowerCase();
p.pendente = !r.length;
return p;
})
};
return n;
}
function j() {
if (c) return c;
var l = e();
var m = {}; g = [];
(l.extensoes || []).forEach(function (s) { (m[s.id] = m[s.id] || []).push(s); });
var n = (l.etapas || []).map(function (s) {
var t = s;
(m[s.id] || []).forEach(function (u) { t = h(t, u); });
return i(t);
}).sort(function (s, t) { return s.ordem - t.ordem; });
(l.extensoes || []).forEach(function (s) { if (!(l.etapas || []).some(function (t) { return t.id === s.id; })) g.push("extensão para a etapa «" + s.id + "», que não existe"); });
var o = {}, p = {}, q = {}, r = [];
n.forEach(function (s) {
o[s.id] = s; p[d(s.etapa)] = s;
s.perguntas.forEach(function (t) { q[t.id] = t; r.push(t.id); });
});
c = { etapas: n, porId: o, porNome: p, perguntas: q, ordemPerg: r, tipologias: (l.tipologias || []).slice() };
return c;
}
var k = {
PERGUNTAS_OBRA: f,
semAcento: d,
_reiniciar: function () { c = null; },
etapas: function () { return j().etapas.slice(); },
etapa: function (l) { return j().porId[l] || null; },
etapaPorNome: function (l) { return j().porNome[d(l)] || null; },
pergunta: function (l) { return j().perguntas[l] || null; },
ordemPerguntas: function () { return j().ordemPerg.slice(); },
tipologias: function () { return j().tipologias.map(function (l) { return l; }); },
tipologia: function (l) { var m = j().tipologias; for (var n = 0; n < m.length; n++) if (m[n].id === l) return m[n]; return null; },
codigos: function () { return e().codigos.TUDO; },
validar: function () {
var l = j(), m = g.slice(), n = e().codigos.TUDO;
function o(p, q) {
if (q === "" || q == null) return;
var r = b.validar(q);
if (!r.ok) m.push(p + ": " + r.erro);
}
l.etapas.forEach(function (p) {
var q = {};
p.premissas.forEach(function (r, s) { if (r.quando) o(p.id + ".premissas[" + s + "].quando", r.quando); });
p.vars.forEach(function (r) { o(p.id + ".vars." + r[0], r[1]); });
p.perguntas.forEach(function (r) {
var s = (r.op ? 1 : 0) + (r.num ? 1 : 0) + (r.bool ? 1 : 0);
if (s !== 1) m.push(p.id + "." + r.id + ": a pergunta precisa de exatamente um tipo (op, num ou bool)");
o(p.id + "." + r.id + ".quando", r.quando);
o(p.id + "." + r.id + ".padraoExpr", r.padraoExpr);
if (r.padraoDe && !r.mapa) m.push(p.id + "." + r.id + ": padraoDe exige mapa");
if (!(r.padrao !== undefined || r.padraoExpr || r.padraoDe)) m.push(p.id + "." + r.id + ": a pergunta não tem padrão");
});
p.itens.forEach(function (r) {
var s = p.id + "." + r.chave;
if (!r.chave) m.push(p.id + ": item sem chave");
if (q[r.chave]) m.push(s + ": chave repetida"); q[r.chave] = 1;
o(s + ".quando", r.quando);
if (r.qtd !== null) o(s + ".qtd", r.qtd);
if (r.cod && !n[r.cod]) m.push(s + ": cod «" + r.cod + "» não está na tabela de códigos");
if (!r.desc) m.push(s + ": sem descrição");
if (!r.un) m.push(s + ": sem unidade");
if (!r.formula) m.push(s + ": sem a conta escrita (formula)");
});
});
l.tipologias.forEach(function (p) {
if (p.etapas[0] !== "SERVIÇOS PRELIMINARES") m.push("tipologia " + p.id + ": a primeira etapa deve ser SERVIÇOS PRELIMINARES");
if (p.base !== "residencial" && p.base !== "comercial") m.push("tipologia " + p.id + ": base inválida");
});
return { ok: !m.length, erros: m };
}
};
if (typeof module !== "undefined" && module.exports) module.exports = k;
a.MorCatalogo = k;
})(typeof window !== "undefined" ? window : globalThis);
