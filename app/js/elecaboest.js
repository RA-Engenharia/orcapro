/*RA:0466199aa7aa7221a88606ed21d3f6ca:b01eb4b1e386c60e6e670f79e8539bef*/
(function (a) {
"use strict";
function b(i) { return Array.isArray(i) ? i : []; }
function c(i, j) { var k = Number(i); return i != null && i !== "" && isFinite(k) ? k : j; }
function d(i) { return Math.round(i * 100) / 100; }
var e = "critério RA: pontos sem eletroduto ligados pela árvore mínima a partir do quadro e dos pontos do mesmo circuito com eletroduto, distância em L (|Δx| + |Δz|) pelo teto (subida e descida até o teto do ambiente) ou direto na altura dos pontos, o menor; a queda de tensão segue com o comprimento até o ponto mais distante";
function f(i, j, k) {
var l = Math.abs(i[0] - j[0]) + Math.abs(i[2] - j[2]);
return Math.min(l + Math.abs(k - i[1]) + Math.abs(k - j[1]), l + Math.abs(i[1] - j[1]));
}
function g(i) {
var j = { A: i, antes: 0, depois: 0, pontos: 0, criterio: e };
if (!i || !b(i.circuitos).length) return j;
if (i.caboEstimado) { j.antes = i.caboEstimado.antes; j.depois = i.caboEstimado.depois; j.pontos = i.caboEstimado.pontos; return j; }
var k = i.quadro, l = {};
b(i.leitura && i.leitura.ambientes).forEach(function (n) { l[n.id] = n; });
var m = {}; Object.keys(i).forEach(function (n) { m[n] = i[n]; });
m.circuitos = i.circuitos.map(function (n) {
var o = b(n.semRota), p = n.semRotaL || {};
if (!o.length || !k || !k.p) return n;
var q = {}; Object.keys(n).forEach(function (C) { q[C] = n[C]; });
var r = {}; o.forEach(function (C) { r[C] = 1; });
var s = k.topo ? k.topo[1] : c(k.p[1], 1.5);
var t = [[k.p[0], s, k.p[2]]];
b(n.pontos).forEach(function (C) { var D = i.existe && i.existe[C]; if (D && !r[C] && D.caixaP) t.push(D.caixaP); });
var u = o.map(function (C) { var D = i.existe && i.existe[C]; if (!D || !D.caixaP) return null; var E = l[D.amb]; return { id: C, p: D.caixaP, teto: E ? c(E.base, 0) + c(E.pe, 2.6) : s + 1.2 }; }).filter(Boolean);
var v = u.map(function (C) { var D = Infinity; t.forEach(function (E) { D = Math.min(D, f(C.p, E, C.teto)); }); return D; });
var w = u.map(function () { return false; }), x = {};
for (var y = 0; y < u.length; y++) {
var z = -1; for (var A = 0; A < u.length; A++) if (!w[A] && (z < 0 || v[A] < v[z])) z = A;
w[z] = true; x[u[z].id] = d(v[z]);
for (var B = 0; B < u.length; B++) if (!w[B]) v[B] = Math.min(v[B], f(u[B].p, u[z].p, u[B].teto));
}
o.forEach(function (C) { j.antes += c(p[C], 0); if (x[C] != null) { j.depois += x[C]; j.pontos++; } else if (p[C] != null) x[C] = p[C]; });
q.semRotaL = x; q.semRotaLCru = p; q.semRotaCriterio = e;
return q;
});
j.antes = d(j.antes); j.depois = d(j.depois); j.A = m;
m.caboEstimado = { antes: j.antes, depois: j.depois, pontos: j.pontos, criterio: e };
return j;
}
var h = { VERSAO: 1, ajustar: g, distL: f, CRITERIO: e };
a.EleCaboEst = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : this);
