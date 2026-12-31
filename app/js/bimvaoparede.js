/*RA:c18f47369656c05c5799611df9d6bcf8:25b602a34885b923c3a9fbecbd00e84f*/
(function (a) {
"use strict";
var b = "ra-vao-abertura", c = 0.10, d = 0.03;
function e(u, v) { var w = Number(u); return isFinite(w) ? w : v; }
function f(u) { return Math.round(u * 1000) / 1000; }
function g(u, v, w) { return Math.max(v, Math.min(w, u)); }
function h(u) { return (Math.round(u * 100) / 100).toFixed(2).replace(".", ","); }
function i() {
function u(w, x, y, z) { var A = { nome: w, tipoDado: "comprimento", escopo: "instancia", valor: x, grupo: y }; if (z) A.descricao = z; return A; }
function v(w, x, y, z, A, B, C) { var D = { id: w, nome: x, forma: "caixa", x: y, y: z, z: "0", dx: A, dy: B, dz: "Espessura_parede", material: "", cor: "#9aa3ab" }; if (C) D.visivel = C; return D; }
return {
id: b, nome: "Abertura na parede (vão sem esquadria)", categoria: "generico", hospedagem: "parede", previa: "modelador", oculta: true, semQuantitativo: true, medidasNaPeca: true,
descricao: "Vão aberto na parede, sem porta nem janela. Recorta a parede e desconta a área.",
parametros: [u("Largura", 0.90, "Dimensões"), u("Altura", 2.10, "Dimensões"), u("Peitoril", 0, "Dimensões", "Altura do piso até a base do vão"),
u("Espessura_parede", 0.15, "Hospedeiro", "Vem da parede onde o vão está")],
tipos: [{ id: "livre", nome: "Vão livre", valores: {} }],
abertura: { largura: "Largura", altura: "Altura", peitoril: "Peitoril" },
solidos: [
v("ce", "Canto esquerdo", "-Largura/2 + 0.001", "Peitoril", "0.002", "Altura"),
v("cd", "Canto direito", "Largura/2 - 0.001", "Peitoril", "0.002", "Altura"),
v("ct", "Canto de cima", "0", "Peitoril + Altura - 0.002", "Largura", "0.002"),
v("cb", "Canto de baixo", "0", "Peitoril", "Largura", "0.002", "Peitoril > 0")
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Abertura na parede (vão sem esquadria)" }
};
}
function j(u) { return !!u && u.tipo === "parede" && !u.arco && u.comprimento > 0 && u.espessura > 0 && isFinite(u.cx) && isFinite(u.cz) && isFinite(u.rotY); }
function k(u) { return e(u.cy, 0) - e(u.altura, 0) / 2; }
function l(u, v) {
var w = v.x - u.cx, x = v.z - u.cz, y = Math.cos(u.rotY), z = Math.sin(u.rotY);
return { t: w * y - x * z, w: w * z + x * y };
}
function m(u, v, w, x) {
var y = Math.cos(u.rotY), z = Math.sin(u.rotY);
return [u.cx + v * y + w * z, x, u.cz - v * z + w * y];
}
function n(u, v, w) {
w = w || {};
var x = e(w.tol, 0.05), y = null, z = Infinity;
((u && u.caixas) || []).forEach(function (A) {
if (!j(A)) return;
var B = l(A, v); if (Math.abs(B.w) > A.espessura / 2 + x || Math.abs(B.t) > A.comprimento / 2 + x) return;
var C = Math.abs(B.w);
if (w.y != null && Math.abs(k(A) - w.y) > 0.3) C += 100;
if (C < z) { z = C; y = A; }
});
return y;
}
function o(u, v, w, x) {
if (!j(u)) return { ok: false, erro: "A abertura vai numa parede reta criada no modelador." };
var y = u.comprimento, z = u.altura, A = k(u);
var B = g(l(u, v).t, -y / 2, y / 2), C = g(l(u, w).t, -y / 2, y / 2);
var D = f(Math.abs(C - B)), E = f((B + C) / 2), F, G;
if (v.y != null && w.y != null) {
F = g(Math.min(v.y, w.y) - A, 0, z); var H = g(Math.max(v.y, w.y) - A, 0, z);
if (F < d) F = 0;
G = H - F;
} else {
F = g(e(x && x.peitoril, 0), 0, z); G = Math.min(e(x && x.altura, 2.10), z - F);
}
F = f(F); G = f(G);
var I = { ok: true, t: E, largura: D, altura: G, peitoril: F };
if (D < c - 1e-9) { I.ok = false; I.erro = "Afaste os dois cantos ao menos " + h(c) + " m ao longo da parede."; }
else if (G < c - 1e-9) { I.ok = false; I.erro = "A altura do vão ficou menor que " + h(c) + " m."; }
return I;
}
function p(u, v, w) {
var x = v - w / 2, y = v + w / 2;
return (((u && u.aceitos) || []).some(function (z) { return z.x0 < y - 1e-6 && z.x1 > x + 1e-6; }));
}
function q(u, v, w) {
return { op: "familia", id: u, famId: b, tipoId: "livre", host: { id: v.id, t: w.t }, inst: { Largura: w.largura, Altura: w.altura, Peitoril: w.peitoril, Espessura_parede: v.espessura } };
}
function r(u, v) {
var w = u.espessura / 2 + 0.005, x = k(u), y = x + v.peitoril, z = y + v.altura, A = v.t - v.largura / 2, B = v.t + v.largura / 2, C = [];
[w, -w].forEach(function (D) {
var E = [m(u, A, D, y), m(u, B, D, y), m(u, B, D, z), m(u, A, D, z)];
for (var F = 0; F < 4; F++) C.push(E[F], E[(F + 1) % 4]);
});
return C;
}
function s(u, v) {
var w = u.espessura / 2, x = v.t - v.largura / 2, y = v.t + v.largura / 2;
return [m(u, x, -w, 0), m(u, y, -w, 0), m(u, y, w, 0), m(u, x, w, 0)].map(function (z) { return { x: z[0], z: z[2] }; });
}
var t = {
FAM: b, MIN: c, familia: i, local: l, ponto: m, baseDe: k, paredeReta: j,
paredeNoPonto: n, medir: o, ocupado: p, op: q, contorno3d: r, contornoPlanta: s
};
if (a.FamiliasRA && a.FamiliasRA.registrar) a.FamiliasRA.registrar([i()]);
a.BimVaoParede = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : globalThis);
