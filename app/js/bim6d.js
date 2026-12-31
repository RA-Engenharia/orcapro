/*RA:c2fe804bb36aa0e3aac206c250d16a81:e8724c9cbc281031447d8be7d2ac9873*/
(function (a) {
"use strict";
var b = "Estimativa paramétrica (VUP mínima NBR 15575 + periodicidade prática de mercado/NBR 5674) — não substitui plano de manutenção contratado.";
var c = {
fundacao: {
vupAnos: 50, manutAnualPct: 0.2,
intervencoes: [{ tipo: "inspeção", aCadaAnos: 10, custoPctInicial: 0.1 }]
},
estrutura: {
vupAnos: 50, manutAnualPct: 0.5,
intervencoes: [
{ tipo: "inspeção", aCadaAnos: 5, custoPctInicial: 0.1 },
{ tipo: "manutenção", aCadaAnos: 10, custoPctInicial: 1 }
]
},
alvenaria: {
vupAnos: 40, manutAnualPct: 1,
intervencoes: [
{ tipo: "inspeção", aCadaAnos: 5, custoPctInicial: 0.1 },
{ tipo: "manutenção", aCadaAnos: 10, custoPctInicial: 2 }
]
},
cobertura: {
vupAnos: 20, manutAnualPct: 2,
intervencoes: [
{ tipo: "inspeção", aCadaAnos: 2, custoPctInicial: 0.3 },
{ tipo: "manutenção", aCadaAnos: 5, custoPctInicial: 3 }
]
},
impermeabilizacao: {
vupAnos: 20, manutAnualPct: 1,
intervencoes: [
{ tipo: "inspeção", aCadaAnos: 3, custoPctInicial: 0.2 },
{ tipo: "reforma", aCadaAnos: 10, custoPctInicial: 20 }
]
},
instalacoes: {
vupAnos: 20, manutAnualPct: 2.5,
intervencoes: [
{ tipo: "inspeção", aCadaAnos: 2, custoPctInicial: 0.3 },
{ tipo: "manutenção", aCadaAnos: 5, custoPctInicial: 5 }
]
},
revestimento: {
vupAnos: 13, manutAnualPct: 1.5,
intervencoes: [{ tipo: "inspeção", aCadaAnos: 3, custoPctInicial: 0.2 }]
},
esquadrias: {
vupAnos: 30, manutAnualPct: 1,
intervencoes: [{ tipo: "manutenção", aCadaAnos: 5, custoPctInicial: 3 }]
},
loucas: {
vupAnos: 20, manutAnualPct: 1,
intervencoes: [{ tipo: "manutenção", aCadaAnos: 5, custoPctInicial: 2 }]
},
pintura: {
vupAnos: 8, manutAnualPct: 2,
intervencoes: [{ tipo: "substituição", aCadaAnos: 8, custoPctInicial: 100 }]
}
};
var d = { vupAnos: 25, manutAnualPct: 1, intervencoes: [] };
var e = "Outros";
function f(m) { var n = parseFloat(m); return isNaN(n) ? 0 : n; }
function g(m) { return Math.round(m * 100) / 100; }
function h(m) {
for (var n = 0; n < (m || []).length; n++) {
if (m[n] && m[n].tipo === "substituição") return true;
}
return false;
}
function i(m, n, o) {
var p = [], q, r, s;
var t = (m.intervencoes || []).slice();
if (m.vupAnos > 0 && m.vupAnos <= n && !h(t)) {
t.push({ tipo: "substituição", aCadaAnos: m.vupAnos, custoPctInicial: 100 });
}
for (q = 0; q < t.length; q++) {
r = t[q];
if (!r || !(r.aCadaAnos > 0)) continue;
for (s = r.aCadaAnos; s <= n; s += r.aCadaAnos) {
p.push({
ano: s, tipo: r.tipo, custoPctInicial: r.custoPctInicial,
custoEstimado: (o > 0) ? g(o * f(r.custoPctInicial) / 100) : null
});
}
}
p.sort(function (u, v) { return u.ano - v.ano || String(u.tipo).localeCompare(String(v.tipo)); });
return p;
}
function j(m, n, o) {
o = o || {};
var p = (o.horizonteAnos > 0) ? Math.floor(o.horizonteAnos) : 20;
var q = n || {};
var r = (m || []).filter(function (D) { return !!D; });
var s = {};
r.forEach(function (D) {
var E = String(D.cat || "").trim();
var F = !!c[E];
var G = F ? E : e;
var H = s[G];
if (!H) H = s[G] = { nElementos: 0, custo: 0, temCusto: false, regra: F ? c[E] : d, catsOrigem: {} };
H.nElementos += 1;
if (!F && E) H.catsOrigem[E] = 1;
});
Object.keys(s).forEach(function (D) {
var E = s[D], F = 0, G = false;
if (D === e) {
Object.keys(E.catsOrigem).forEach(function (H) {
if (q[H] > 0) { F += f(q[H]); G = true; }
});
if (q[e] > 0) { F += f(q[e]); G = true; }
if (q.outros > 0) { F += f(q.outros); G = true; }
} else if (q[D] > 0) { F = f(q[D]); G = true; }
E.custo = G ? g(F) : null;
E.temCusto = G;
});
var t = Object.keys(s).map(function (D) {
var E = s[D];
return {
categoria: D,
nElementos: E.nElementos,
vupAnos: E.regra.vupAnos,
manutAnualPct: E.regra.manutAnualPct,
custoInicial: E.temCusto ? E.custo : null,
manutAnualEstimada: E.temCusto ? g(E.custo * E.regra.manutAnualPct / 100) : null,
eventos: i(E.regra, p, E.temCusto ? E.custo : null)
};
});
t.sort(function (D, E) { return D.vupAnos - E.vupAnos || String(D.categoria).localeCompare(String(E.categoria)); });
var u = [];
if (t.length) {
var v, w, x, y, z;
for (v = 1; v <= p; v++) {
w = 0;
for (x = 0; x < t.length; x++) {
z = t[x];
if (z.manutAnualEstimada != null) w += z.manutAnualEstimada;
for (y = 0; y < z.eventos.length; y++) {
if (z.eventos[y].ano === v && z.eventos[y].custoEstimado != null) w += z.eventos[y].custoEstimado;
}
}
u.push({ ano: v, custoTotal: g(w) });
}
}
var A = g(u.reduce(function (D, E) { return D + E.custoTotal; }, 0));
var B = t.filter(function (D) { return D.vupAnos <= p; })
.map(function (D) { return D.categoria; });
var C = [b];
if (!Object.keys(q).length) C.push("Sem custos por categoria: plano devolvido só com o cronograma físico (custos null) — vincule o orçamento para estimar R$.");
if (B.length) C.push("Categoria(s) com fim de vida útil (VUP) dentro do horizonte de " + p + " anos: " + B.join(", ") + " — substituição incluída no plano.");
if (!t.length) C.push("Nenhum elemento para planejar.");
return {
linhas: t, porAno: u, custoTotalManut: A,
alertaVup: B, horizonteAnos: p, rotulo: b, avisos: C
};
}
function k(m, n, o) {
o = o || {};
var p = n || [], q = {}, r = 0, s;
for (s = 0; s < p.length; s++) {
if (!p[s]) continue;
var t = Math.floor(f(p[s].ano));
if (t > 0) { q[t] = (q[t] || 0) + f(p[s].custoTotal); if (t > r) r = t; }
}
var u = (o.horizonteAnos > 0) ? Math.floor(o.horizonteAnos) : (r || 20);
var v = f(m);
var w = [{ ano: 0, custoAno: g(v), custoAcumulado: g(v) }];
var x = v, y = 0, z;
for (z = 1; z <= u; z++) {
var A = q[z] || 0;
x += A; y += A;
w.push({ ano: z, custoAno: g(A), custoAcumulado: g(x) });
}
return {
anos: w,
custoTotal20anos: g(x),
custoTotal: g(x),
pctManutSobreInicial: v > 0 ? g(y / v * 100) : null,
horizonteAnos: u, rotulo: b
};
}
var l = {
TABELA: c, OUTROS: d, ROTULO: b,
plano: j, cicloDeVida: k,
_eventosDe: i
};
a.BIM6D = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : this);
