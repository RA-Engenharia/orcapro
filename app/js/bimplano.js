/*RA:e64af6ccb6c930aca1c5e586ff74b12d:b6843213115a2bd882521577dcab6aef*/
(function (a) {
"use strict";
var b = 0.98, c = 0.02;
function d(x, y) { var z = Number(x); return isFinite(z) ? z : y; }
function e(x) { return typeof x === "number" && isFinite(x); }
function f(x) { return Math.round(x * 10000) / 10000; }
function g(x) { return Math.round(x * 1e6) / 1e6; }
function h(x) { return Array.isArray(x) && x.length >= 3 && e(+x[0]) && e(+x[1]) && e(+x[2]) ? [+x[0], +x[1], +x[2]] : null; }
function i(x, y) { return [x[0] - y[0], x[1] - y[1], x[2] - y[2]]; }
function j(x, y) { return [x[0] + y[0], x[1] + y[1], x[2] + y[2]]; }
function k(x, y) { return [x[0] * y, x[1] * y, x[2] * y]; }
function l(x, y) { return x[0] * y[0] + x[1] * y[1] + x[2] * y[2]; }
function m(x, y) { return [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; }
function n(x) { var y = Math.sqrt(l(x, x)); return y > 1e-12 ? k(x, 1 / y) : null; }
function o(x) { return (Math.round(d(x, 0) * 100) / 100).toFixed(2).replace(".", ","); }
function p(x) { return x == null ? "" : String(x); }
function q(x) { return { o: [0, g(x), 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0] }; }
function r(x, y, z) {
var A = n([y[0] - x[0], 0, y[1] - x[1]]); if (!A) return null;
var B = [g(x[0]), g(d(z, 0)), g(x[1])], C = [0, 1, 0];
return { o: B, u: [g(A[0]), 0, g(A[2])], v: C, n: m([g(A[0]), 0, g(A[2])], C) };
}
var s = { plano: null, grade: true, ouvintes: [] };
function t() {
var x = w.ativo();
s.ouvintes.slice().forEach(function (y) { try { y(x); } catch (z) {} });
}
function u(x, y) {
var z = h(x), A = h(y);
if (!z || !A) return { erro: "Clique numa face plana de uma peça (laje, parede, volume)." };
A = n(A); if (!A) return { erro: "A face clicada não tem direção definida." };
if (Math.abs(A[1]) >= b) return { pl: q(z[1]), horiz: true };
if (Math.abs(A[1]) <= c) {
var B = n(m([0, 1, 0], [A[0], 0, A[2]]));
if (!B) return { erro: "A face clicada não tem direção definida." };
return { pl: { o: [g(z[0]), g(z[1]), g(z[2])], u: [g(B[0]), 0, g(B[2])], v: [0, 1, 0], n: m([g(B[0]), 0, g(B[2])], [0, 1, 0]) }, horiz: false };
}
return { erro: "Face inclinada: o plano de trabalho é horizontal ou vertical. Escolha uma face horizontal (topo da laje) ou vertical (face da parede)." };
}
function v(x) {
if (!x || typeof x !== "object") return { erro: "Clique numa peça criada no OrçaPRO." };
if (x.tipo === "parede") {
var y = d(x.comprimento, 0), z = Math.cos(d(x.rotY, 0)), A = Math.sin(d(x.rotY, 0));
if (!(y > 0)) return { erro: "Parede sem comprimento." };
var B = d(x.cx, 0), C = d(x.cz, 0), D = d(x.cy, 0) - d(x.altura, 0) / 2;
var E = [B - y / 2 * z, C + y / 2 * A], F = [B + y / 2 * z, C - y / 2 * A];
var G = r(E, F, D); if (!G) return { erro: "Parede sem comprimento." };
return { pl: G, horiz: false, rotulo: "eixo da parede " + p(x.id) };
}
if (x.tipo === "laje" || x.tipo === "pilar" || x.tipo === "viga") {
var H = d(x.cy, 0) + d(x.altura, 0) / 2;
return { pl: q(H), horiz: true, rotulo: "topo " + ({ laje: "da laje", pilar: "do pilar", viga: "da viga" })[x.tipo] + " " + p(x.id) };
}
var I = x.receita || (x.volume && x.volume.receita);
if (I && I.forma === "extrusao" && I.plano) {
var J = h(I.plano.o), K = h(I.plano.u), L = h(I.plano.v);
if (J && K && L) {
var M = n(m(K, L));
if (M) { var N = u(J, M); if (N.pl) { N.rotulo = "plano do volume " + p(x.id); return N; } return N; }
}
}
return { erro: "Esta peça não tem plano de trabalho: use uma laje, parede, pilar, viga ou volume por extrusão." };
}
var w = {
VERSAO: 1,
horizontal: q, vertical: r, deFace: u, deElemento: v,
ativo: function () {
var x = s.plano; if (!x) return null;
return JSON.parse(JSON.stringify(x));
},
horizontalAtivo: function () { return !!(s.plano && s.plano.horizontal); },
definir: function (x) {
if (x == null || x.tipo == null) { s.plano = null; t(); return { ok: true, plano: null }; }
var y = null, z = "", A = {};
if (x.tipo === "nivel") {
var B = x.nivel || {}, C = d(B.elevacao, NaN), D = d(x.desloc, 0);
if (!e(C)) return { ok: false, erro: "Escolha um nível com elevação." };
if (Math.abs(D) > 200) return { ok: false, erro: "Deslocamento fora da faixa (até 200 m)." };
y = { pl: q(C + D), horiz: true };
z = "nível " + (p(B.nome) || "sem nome") + (Math.abs(D) > 1e-9 ? (D > 0 ? " + " : " − ") + o(Math.abs(D)) + " m" : "");
A = { nivelId: B.id != null ? String(B.id) : null, desloc: g(D), elevacaoNivel: g(C) };
} else if (x.tipo === "face") {
y = u(x.ponto, x.normal);
if (y.pl) z = p(x.rotulo) || (y.horiz ? "face horizontal" : "face vertical");
if (x.elementoId != null) A.elementoId = String(x.elementoId);
} else if (x.tipo === "linha") {
var E = Array.isArray(x.a) && e(+x.a[0]) && e(+x.a[1]) ? [+x.a[0], +x.a[1]] : null;
var F = Array.isArray(x.b) && e(+x.b[0]) && e(+x.b[1]) ? [+x.b[0], +x.b[1]] : null;
if (!E || !F) return { ok: false, erro: "A linha precisa de dois pontos." };
if (Math.sqrt(Math.pow(F[0] - E[0], 2) + Math.pow(F[1] - E[1], 2)) < 0.05) return { ok: false, erro: "Os dois pontos da linha estão perto demais (mínimo 5 cm)." };
var G = r(E, F, d(x.y, 0));
y = { pl: G, horiz: false };
z = p(x.rotulo) || "linha de referência";
} else if (x.tipo === "elemento") {
y = v(x.caixa);
if (y.pl) z = y.rotulo;
if (x.caixa && x.caixa.id != null) A.elementoId = String(x.caixa.id);
} else return { ok: false, erro: "Tipo de plano desconhecido: " + p(x.tipo) + "." };
if (!y || !y.pl) return { ok: false, erro: (y && y.erro) || "Não consegui definir o plano." };
var H = { tipo: x.tipo, horizontal: !!y.horiz, o: y.pl.o, u: y.pl.u, v: y.pl.v, n: y.pl.n, rotulo: z };
Object.keys(A).forEach(function (I) { H[I] = A[I]; });
s.plano = H;
t();
return { ok: true, plano: w.ativo() };
},
limpar: function () { return this.definir(null); },
alturaBase: function () { return s.plano && s.plano.horizontal ? s.plano.o[1] : null; },
deslocDoNivel: function (x) {
var y = this.alturaBase(); if (y == null || !x || !e(+x.elevacao)) return 0;
return g(y - +x.elevacao);
},
pontoNoPlano: function (x, y) {
var z = y || s.plano; if (!z || !x) return null;
var A = h(x.origem), B = h(x.direcao); if (!A || !B) return null;
var C = l(z.n, B); if (Math.abs(C) < 1e-9) return null;
var D = l(z.n, i(z.o, A)) / C; if (D < 0) return null;
var E = j(A, k(B, D));
return [g(E[0]), g(E[1]), g(E[2])];
},
planoVolume: function () { var x = s.plano; return x ? { o: x.o.slice(), u: x.u.slice(), v: x.v.slice() } : null; },
paraPlano: function (x, y) { var z = y || s.plano; if (!z) return null; var A = i(x, z.o); return [g(l(A, z.u)), g(l(A, z.v))]; },
doPlano: function (x, y) { var z = y || s.plano; if (!z) return null; var A = j(z.o, j(k(z.u, x[0]), k(z.v, x[1]))); return [g(A[0]), g(A[1]), g(A[2])]; },
rotulo: function () {
var x = s.plano;
if (!x) return "Plano: nível ativo";
return "Plano: " + x.rotulo + (x.horizontal ? " (y = " + o(x.o[1]) + " m)" : " (vertical)");
},
grade: function (x) {
if (x != null && !!x !== s.grade) { s.grade = !!x; t(); }
return s.grade;
},
ouvir: function (x) {
if (typeof x !== "function") return function () {};
s.ouvintes.push(x);
return function () { s.ouvintes = s.ouvintes.filter(function (y) { return y !== x; }); };
},
_zerar: function () { s.plano = null; s.grade = true; s.ouvintes = []; }
};
a.BimPlano = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
