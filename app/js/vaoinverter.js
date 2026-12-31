/*RA:a724eb03d360312e4805b14b7d55c6b4:dea4f462dc41a1142df37c60f064ebb0*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l) { return l === true || l === 1 || l === "1" || String(l).toLowerCase() === "true" || String(l).toLowerCase() === "sim"; }
function d(l, m) { return !!l && Object.prototype.hasOwnProperty.call(l, m); }
function e(l, m) {
var n = ""; try { n = JSON.stringify(b(l && l.solidos)); } catch (o) { n = ""; }
return n.indexOf(m) >= 0;
}
function f(l, m, n) {
if (d(n, l)) return c(n[l]);
return !!(m && m.valores && c(m.valores[l]));
}
var g = {
porta: { fora: "Inverter dentro/fora", mao: "Espelhar (mão)" },
janela: { fora: "Inverter dentro/fora", mao: "Espelhar (mão)" }
};
function h(l, m, n) {
var o = [], p = l && l.categoria;
if (p !== "porta" && p !== "janela") return o;
var q = (m && m.valores) || {};
if (d(q, "Abre_para_fora")) {
o.push({ id: "fora", param: "Abre_para_fora", valor: f("Abre_para_fora", m, n), rotulo: g[p].fora,
dica: "Inverter para o outro lado da parede (dentro ⇄ fora)" });
}
if (d(q, "Mao_direita") && e(l, "Sinal_mao")) {
o.push({ id: "mao", param: "Mao_direita", valor: f("Mao_direita", m, n), rotulo: g[p].mao,
dica: "Espelhar: a dobradiça (ou o lado em que a folha corre) passa para o outro lado" });
}
return o;
}
function i(l, m) {
if (!m || !m.param) return null;
var n = {}; n[m.param] = !m.valor;
return { op: "instancia", id: l, inst: n };
}
function j(l, m, n) {
var o = h(l, m, n), p = null, q = null, r = {};
o.forEach(function (t) { if (t.id === "fora") p = t; else if (t.id === "mao") q = t; });
if (!p && !q) return null;
var s = p && q ? (p.valor === q.valor ? q : p) : (p || q);
r[s.param] = !s.valor;
return { n: p && q ? (p.valor ? (q.valor ? 3 : 4) : (q.valor ? 2 : 1)) : (s.valor ? 2 : 1), de: p && q ? 4 : 2, inst: r, troca: s.id,
fora: p ? p.valor : null, mao: q ? q.valor : null };
}
var k = { acoes: h, op: i, posicao: j, simnao: c };
a.VaoInverter = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
