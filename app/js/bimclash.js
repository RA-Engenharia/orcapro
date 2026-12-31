/*RA:5428ead2b00c7d3357b8c5f00f25cc12:72c797515b5e8e1ea07b6043c0b48611*/
(function (a) {
"use strict";
var b = { estrutural: "Estrutura", arquitetura: "Arquitetura", hidraulica: "Hidráulica", eletrica: "Elétrica", mecanica: "Mecânica", outra: "Outros" };
var c = {
fundacao: "Estrutura", estrutura: "Estrutura",
alvenaria: "Arquitetura", cobertura: "Arquitetura", revestimento: "Arquitetura",
esquadrias: "Arquitetura", impermeabilizacao: "Arquitetura", pintura: "Arquitetura",
instalacoes: "Instalações"
};
function d(g) { var h = +g; return isNaN(h) ? 0 : h; }
function e(g) {
if (g.cat) return g.cat;
if (a.BIM4D && a.BIM4D.catDoTipo) return a.BIM4D.catDoTipo(g.tipo);
return "outros";
}
var f = {
CAT_DISC: c,
disciplinaDe: function (g) {
var h = String(g == null ? "" : g).toLowerCase();
if (c[h]) return c[h];
var i = (a.BIM4D && a.BIM4D.catDoTipo) ? a.BIM4D.catDoTipo(g) : null;
return (i && c[i]) || "Outros";
},
overlap: function (g, h, i) {
i = i || 0;
var j = [0, 0, 0], k = [0, 0, 0], l = [0, 0, 0];
for (var m = 0; m < 3; m++) {
var n = Math.max(g.min[m], h.min[m]), o = Math.min(g.max[m], h.max[m]), p = o - n;
if (p <= i) return null;
j[m] = n; k[m] = o; l[m] = p;
}
return { min: j, max: k, dim: l };
},
detectar: function (g, h) {
h = h || {};
var i = Math.max(0, +h.dilatar || 0);
var j = i > 0 ? 0 : (h.tolerancia != null ? h.tolerancia : 0.005);
var k = !!h.mesmaDisciplina;
var l = h.limiarMedia != null ? h.limiarMedia : 0.05;
var m = h.limiarGrave != null ? h.limiarGrave : 0.20;
var n = (h.pares && h.pares.length) ? {} : null;
if (n) h.pares.forEach(function (G) { n[G] = 1; });
var o = {}, p = 0;
(g || []).forEach(function (G) {
if (G && G.mid != null && !o[G.mid]) { o[G.mid] = 1; p++; }
});
var q = p >= 2;
var r = [];
(g || []).forEach(function (G) {
var H = G && G.aabb;
if (!H || !H.min || !H.max || H.min.length < 3 || H.max.length < 3) return;
var I = i / 2;
r.push({ id: G.id, disc: (q && G.disciplina && b[G.disciplina]) || f.disciplinaDe(G.cat || G.tipo), cat: e(G),
min: [d(H.min[0]) - I, d(H.min[1]) - I, d(H.min[2]) - I],
max: [d(H.max[0]) + I, d(H.max[1]) + I, d(H.max[2]) + I] });
});
r.sort(function (G, H) { return G.min[0] - H.min[0]; });
var s = [], t = {}, u = [];
for (var v = 0; v < r.length; v++) {
var w = r[v], x = [];
for (var y = 0; y < u.length; y++) if (u[y].max[0] >= w.min[0] - j) x.push(u[y]);
u = x;
for (var z = 0; z < u.length; z++) {
var A = u[z];
if (!k && A.disc === w.disc) continue;
var B = [A.disc, w.disc].sort().join(" × ");
if (n && !n[B]) continue;
var C = f.overlap(A, w, j);
if (!C) continue;
var D = Math.min(C.dim[0], C.dim[1], C.dim[2]);
var E = i > 0 ? "leve" : (D >= m ? "grave" : (D >= l ? "media" : "leve"));
s.push({ aId: A.id, bId: w.id, discA: A.disc, discB: w.disc, par: B,
penetracao: i > 0 ? 0 : D, dilatado: i > 0, distancia: null,
volume: C.dim[0] * C.dim[1] * C.dim[2], severidade: E,
centro: [(C.min[0] + C.max[0]) / 2, (C.min[1] + C.max[1]) / 2, (C.min[2] + C.max[2]) / 2],
inter: { min: C.min.slice(), max: C.max.slice() } });
t[B] = (t[B] || 0) + 1;
}
u.push(w);
}
s.sort(function (G, H) { return H.penetracao - G.penetracao; });
var F = { grave: 0, media: 0, leve: 0 };
s.forEach(function (G) { F[G.severidade]++; });
return { clashes: s, total: s.length, porPar: t, severidade: F, elementos: r.length };
}
};
a.BIMClash = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
