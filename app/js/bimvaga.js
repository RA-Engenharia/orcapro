/*RA:643a4adf16c4219db8aae060d566ec16:d1716ca0df3ff5deaf4d7b3287f2f270*/
(function (a) {
"use strict";
var b = "ra-vaga", c = "sinalização branca", d = 0.003;
var e = { largura: 2.5, comprimento: 5, angulo: 0 };
var f = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcfgd" };
function g(t, u) { var v = Number(t); return isFinite(v) ? v : u; }
function h(t) { return Math.round(t * 10000) / 10000; }
function i(t) { return Math.max(0, Math.min(9999, Math.round(g(t, 0)))); }
function j(t, u, v) {
var w = String(i(t)); if (w === "0") return [];
var x = w.length, y = 0.3, z = 0.55, A = 0.07, B = 0.1;
var C = Math.min(1, (u * 0.8) / (x * y + (x - 1) * B), (v * 0.3) / z);
y *= C; z *= C; A *= C; B *= C;
var D = v / 2 - 0.35 - z / 2, E = -(x * y + (x - 1) * B) / 2 + y / 2, F = [], G, H;
for (G = 0; G < x; G++) {
var I = E + G * (y + B), J = f[w.charAt(G)];
for (H = 0; H < J.length; H++) {
var K = J.charAt(H);
if (K === "a") F.push({ x: I, z: D - z / 2 + A / 2, dx: y, dz: A });
else if (K === "d") F.push({ x: I, z: D + z / 2 - A / 2, dx: y, dz: A });
else if (K === "g") F.push({ x: I, z: D, dx: y, dz: A });
else F.push({ x: I + (K === "b" || K === "c" ? 1 : -1) * (y / 2 - A / 2), z: D + (K === "b" || K === "f" ? -1 : 1) * z / 4, dx: A, dz: z / 2 });
}
}
return F.map(function (L) { return { x: h(L.x), z: h(L.z), dx: h(L.dx), dz: h(L.dz) }; });
}
function k(t, u) {
var v = Math.max(1, g(u.Largura, e.largura)), w = Math.max(1, g(u.Comprimento, e.comprimento)), x = Math.max(0.02, g(u.Linha, 0.1));
[-1, 1].forEach(function (y) { t.caixa(c, y * (v / 2 - x / 2), 0, 0, x, d, w); });
t.caixa(c, 0, 0, -w / 2 + x / 2, v - 2 * x, d, x);
j(u.Numero, v - 2 * x, w).forEach(function (y) { t.caixa(c, y.x, 0, y.z, y.dx, d, y.dz); });
}
var l = null;
function m() {
if (l) return l;
var t = a.FamiliasMob; if (!t && typeof require === "function") { try { t = require("./familiasmob.js"); } catch (w) {} }
if (!t || !t.def) return null;
function u(w, x, y, z) { return { nome: w, tipoDado: x, valor: y, grupo: "Dimensões", escopo: "instancia", descricao: z }; }
var v = t.def({ id: b, nome: "Vaga de estacionamento", categoria: "equipamento", semOrigem: true, centro: true,
descricao: "Pintura da vaga com o número no piso. Origem no piso, no centro da vaga; a entrada fica na frente.",
parametros: [u("Largura", "comprimento", e.largura, "Largura da vaga (medida inicial editável)"), u("Comprimento", "comprimento", e.comprimento, "Comprimento da vaga (medida inicial editável)"),
u("Linha", "comprimento", 0.1, "Largura da faixa pintada"), u("Numero", "numero", 1, "Número da vaga (0 = sem número)")],
tipos: [{ id: "comum", nome: "Vaga comum", valores: {} }], gerar: k });
v.descricao = "Pintura da vaga com o número no piso. Origem no piso, no centro da vaga; a entrada fica na frente.";
v.disciplina = "arquitetura"; v.oculta = true; v.medidasNaPeca = true; delete v.previa;
v.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Pintura de vaga de estacionamento (orçar à parte)" };
l = v;
return v;
}
function n(t) {
var u = 0;
((t && t.familias) || []).forEach(function (v) { if (v.famId === b) u = Math.max(u, i(v.inst && v.inst.Numero)); });
return Math.min(9999, u + 1);
}
function o(t, u, v, w, x) {
return { op: "familia", id: t, famId: b, tipoId: "comum", x: h(u.x), y: h(g(v, 0)), z: h(u.z), rotY: p(w),
inst: { Largura: h(g(w && w.largura, e.largura)), Comprimento: h(g(w && w.comprimento, e.comprimento)), Numero: i(x) } };
}
function p(t) { return h(g(t && t.angulo, 0) * Math.PI / 180); }
function q(t, u) {
var v = p(u), w = Math.cos(v), x = Math.sin(v), y = g(u && u.largura, e.largura) / 2, z = g(u && u.comprimento, e.comprimento) / 2;
return [[-y, -z], [y, -z], [y, z], [-y, z]].map(function (A) { return { x: h(t.x + A[0] * w + A[1] * x), z: h(t.z - A[0] * x + A[1] * w) }; });
}
function r(t, u, v) {
var w = q(t, v).map(function (z) { return [z.x, g(u, 0) + 0.01, z.z]; }), x = [], y;
for (y = 0; y < 4; y++) x.push(w[y], w[(y + 1) % 4]);
return x;
}
var s = { FAM: b, PADRAO: e, familia: m, gerar: k, tracosDoNumero: j, proximoNumero: n, op: o, cantos: q, contorno3d: r };
if (a.FamiliasRA && a.FamiliasRA.registrar && m()) a.FamiliasRA.registrar([m()]);
a.BimVaga = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : globalThis);
