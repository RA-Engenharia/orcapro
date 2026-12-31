/*RA:ad60a261bab1f309df22714925a3e43c:1478a2456f7d2f1c2a56a4be5cfded90*/
(function (a) {
"use strict";
var b = Math.PI;
function c(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) { return null; } } return null; }
function d() { return c("HidPecaFoto", "./hidpecafoto.js"); }
function e() { return c("EleFoto", "./elefoto.js"); }
function f() { return c("EleFotoDin", "./elefotodin.js"); }
function g(q, r, s) {
var t = e(), u = t.PASSO, v = t.JANELA_U, w = t.ENTRE, x = [], y = [], z;
if (q !== 1) {
if (r === 1) return { postos: [[0, 0, 1]], janelas: [{ s0: -u / 2 - 0.1, s1: u / 2 + 0.1, t0: -v / 2, t1: v / 2, b0: 4.1, b1: 4.1 }], quadrada: false };
if (r === 2 && s) { [1, -1].forEach(function (B) { x.push([0, B * u, 0]); y.push({ s0: -v / 2, s1: v / 2, t0: B * u - u / 2 - 0.1, t1: B * u + u / 2 + 0.1, b0: 4.1, b1: 4.1 }); }); return { postos: x, janelas: y, quadrada: false }; }
if (r > 0) { var A = t.arranjo(r); return { postos: A.postos.map(function (B) { return [B[0], B[1], 0]; }), janelas: A.janelas, quadrada: false }; }
return { postos: [], janelas: [], quadrada: false };
}
[[Math.ceil(r / 2), -w / 2], [Math.floor(r / 2), w / 2]].forEach(function (B, C) {
if (!B[0]) return; for (z = 0; z < B[0]; z++) x.push([B[1], ((B[0] - 1) / 2 - z) * u, 0]);
y.push({ s0: B[1] - v / 2, s1: B[1] + v / 2, t0: -B[0] * u / 2 - 0.1, t1: B[0] * u / 2 + 0.1, b0: C ? 0.6 : 4.1, b1: C ? 4.1 : 0.6 });
});
return { postos: x, janelas: y, quadrada: true };
}
function h(q, r, s, t) {
var u = e(), v = d(), w = v.chapa, x = r.modulo, y = w.Obra(x), z = u.MODULO, A = s === 0 ? 3 : 1, B = z.frente;
function C(J, K, L, M) { return y.anel((s === 2 ? u.ret(z.u - 2 * J, z.v - 2 * K) : u.poli(u.ret(z.u - 2 * J, z.v - 2 * K), 0, L, A)).map(function (N) { return q(N[0], N[1]); }), M); }
function D(J, K, L, M, N, O, P) { w.caixinha(J, w.virado(u.ret(M, N).map(function (Q) { return q(Q[0] + K, Q[1] + L); })), O, P); }
v.abrir(x);
var E = s === 0 ? [C(9, 2, 0.8, B), C(2, 1, 0.8, B - 0.4), C(1, 0.5, 0.9, B - 0.65), C(0.3, 0.15, 1, B - 1.2), C(0, 0, 1, B - 2.1)] : s === 1 ? [C(2, 1, 0.8, B - 0.2), C(0, 0, 1, B - 1.8)] : [C(0, 0, 0, B)];
y.regiao(E[0], [], true); y.volta(E);
if (s === 2) { var F = C(0, 0, 0, 0.2); y.faixa(E[0], F); y.regiao(F, [], false); v.fechar(x); return; }
var G = C(0, 0, 1, -2), H = C(1.2, 1.2, 0.6, -2), I = C(1.4, 1.4, 0.6, B - 3.4);
y.faixa(E[E.length - 1], G); y.regiao(G, [H], false); y.faixa(I, H, true); y.regiao(I, [], false); v.fechar(x);
[-1, 1].forEach(function (J) { if (t > z.v + 0.5) D(x, 0, J * (z.v / 2 + (t - z.v) / 4), z.u, (t - z.v) / 2, -2, -0.3); });
[-1, 1].forEach(function (J) { (s === 0 ? [[-9.2, 3.5], [0, 7.4], [9.2, 3.5]] : [[0, z.v]]).forEach(function (K) { D(x, J * 21.6, K[0], 1.2, K[1], -2, -0.3); }); });
if (s === 0) {
D(x, 0, 0, 1.2, z.v - 2.6, 0, B - 4);
[-1, 1].forEach(function (J) { [-9.2, 9.2].forEach(function (K) { D(x, J * 19.1, K, 3.6, 3.5, -9.4, -2); }); });
}
}
var i = [["placa", "placa", "Placa (espelho)", "@"], ["modulo", "modulo", "Módulos cegos", "@"], ["escuro", "vao", "Janela aberta", "borracha preta"], ["marca", "marca", "Marca em relevo", "@", "plana"],
["suporte", "sup", "Suporte", "Plástico branco"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"]];
function j(q, r) {
var s = e(), t = d(), u = t.chapa, v = Math.round(q.k), w = Math.round(q.n), x = {}, y = q.W * 1000, z = q.L * 1000, A = v === 1 ? [108, 100] : [70, 100];
if (!(w >= 0 && w <= (v === 1 ? 6 : 3))) throw new Error("a placa " + (v === 1 ? "4×4 leva de 0 a 6" : "4×2 leva de 0 a 3") + " postos (veio " + q.n + ")");
if (!(y >= A[0] && y <= 400 && z >= A[1] && z <= 400)) throw new Error("medida da placa fora do esperado (" + y + " × " + z + " mm)");
["modulo", "escuro", "marca", "suporte", "parafuso"].forEach(function (D) { x[D] = t.Bruta(); x[D].luz = true; });
var B = g(v, w, Math.round(q.af) === 1), C = { L: z, W: y, deitada: false, quadrada: B.quadrada, janelas: B.janelas, nivel: r };
x.placa = s.placa(C); if (r < 2) s.suporte(C, x);
B.postos.forEach(function (D) {
function E(F, G) { return D[2] ? [D[0] - G, -(D[1] + F)] : [D[0] + F, -(D[1] + G)]; }
if (Math.round(q.cheio) === 1) h(E, x, r, D[2] || B.quadrada && w < 3 || Math.round(q.af) === 1 ? 23.6 : 22.3);
else u.caixinha(x.escuro, u.virado(s.ret(s.JANELA_U + 1.2, s.PASSO + (D[2] || w < 2 ? 1.2 : 0)).map(function (F) { return E(F[0], F[1]); })), 0.15, 0.55);
});
if (Math.round(q.marca) === 1 && r === 0) f().texto(x.marca, "TRAMONTINA", y / 2 - 4.2, -z / 2 + 10.3, 1.55, function (D, E) { return [D, s.alturaPlaca(-E, z) + 0.05, -E]; }, { alinha: "direita", peso: 0.16, luz: -0.2 });
Object.keys(x).forEach(function (D) { s.naParede(x[D], 0); });
return [x, i];
}
var k = { corpo: 14.7, total: 30, dente: 4.2, canal: 1.7, nervura: 4.25, frente: 1.25, fundo: 1.25, plano: 4 };
function l(q) { var r = [], s; for (s = 0; s < q; s++) r.push(k.plano + (q - 1 - s) * (k.canal + k.nervura)); return r; }
function m(q, r) {
var s = d(), t = s.chapa, u = Math.round(q.f), v = Math.round(q.n), w = q.L * 1000, x = q.e * 1000, y = {}, z = k.corpo, A = l(u), B, C, D = k.dente;
if (!(u >= 1 && u <= 3)) throw new Error("o pente tem 1, 2 ou 3 fases (veio " + q.f + ")"); if (!(v >= 1 && v <= 80)) throw new Error("de 1 a 80 polos (veio " + q.n + ")");
if (!(w >= 20 && w <= 3000)) throw new Error("comprimento fora do esperado (" + w + " mm)"); if (!(x >= 0.5 && x <= 1.65)) throw new Error("espessura do cobre fora do esperado (" + x + " mm): ela entra no canal de " + k.canal + " mm");
["corpo", "cobre", "preto"].forEach(function (ha) { y[ha] = s.Bruta(); y[ha].luz = true; });
var E = k.plano - k.canal / 2 - k.fundo, F = A[0] + k.canal / 2 + k.frente;
var G = [], H = r === 0 ? 3 : 1, I = 1.2;
function J(ha, ia, ja) { G.push([ha, ia, ja || 0]); }
function K(ha, ia, ja, ka, la) { for (var ma = 0; ma <= H; ma++) { var na = ka + (la - ka) * ma / H; J(ha + ja * Math.cos(na), ia + ja * Math.sin(na)); } }
if (r === 2) { J(E, 0); J(E, z); J(F, z); J(F, 0); }
else {
K(E + 0.6, 0.6, 0.6, b * 1.5, b); K(E + 0.6, z - 0.6, 0.6, b, b / 2); K(F - 0.6, z - 0.6, 0.6, b / 2, 0); J(F, 0.2); J(F - 0.2, 0);
for (C = 0; C < u; C++) {
var L = A[C] + k.canal / 2, M = A[C] - k.canal / 2, N = C < u - 1 ? A[C + 1] + k.canal / 2 : 0;
if (C === 0) J(L, 0);
J(L, C ? I + 0.5 : 0.6, -0.6); J(L, z - 2.2, -0.6); J(M, z - 2.2, -0.6); J(M, I + 0.5, -0.6);
if (C < u - 1) { K(M - I, I, I, 0, -b / 2); K(N + I, I, I, b * 1.5, b); } else J(M, 0);
}
}
n(y.corpo, G, -w / 2, w / 2);
if (r < 2) A.forEach(function (ha) { (r ? [[-w / 2 + 1.5, w / 2 - 1.5]] : [[-w / 2 + 1.5, -w / 2 + 1.8], [w / 2 - 1.8, w / 2 - 1.5]]).forEach(function (ia) { s.loft(y.cobre, ia.map(function (ja) { return [[ja, 3.4, ha + x / 2], [ja, 3.4, ha - x / 2], [ja, z - 2.4, ha - x / 2], [ja, z - 2.4, ha + x / 2]]; })); }); });
var O = v > 1 ? Math.min(q.p * 1000, (w - D - 1) / (v - 1)) : 0, P = -0.2 - x / 2, Q = 1.6, R = z - k.total, S = k.plano;
for (B = 0; B < v; B++) {
var T = (B - (v - 1) / 2) * O, U = A[B % u], V = [];
if (r === 2) V = [[S, 0.5], [S, R]];
else if (Math.abs(U - S) < 0.01) V = [[S, 0.9], [S, R + 0.5], [S, R]];
else { var W = r === 0 && v <= 24 ? 2 : 1, X; V.push([U, 0.9]); for (X = 0; X <= W; X++) { var Y = b / 2 * X / W; V.push([U - Q + Q * Math.cos(Y), P + Q - Q * Math.sin(Y)]); } for (X = 0; X <= W; X++) { var Z = b / 2 * X / W; V.push([S + Q - Q * Math.sin(Z), P - Q + Q * Math.cos(Z)]); } if (r === 0) V.push([S, R + 0.5]); V.push([S, R]); }
o(y.cobre, V, T, D, x, r < 2 ? 0.45 : 0);
}
var _ = Math.round(q.ref || 0);
if (r === 0 && Math.round(q.rot || 0) === 1) { var $ = w > 95 ? "BARRAMENTO DE FASE" : "FASE", aa = Math.min(6, (w - 8) / f().larguraTexto($, 1, 0.3)); f().texto(y.preto, $, 0, z / 2, aa, function (ha, ia) { return [ha, ia, F + 0.3]; }, { alinha: "centro", peso: 0.17, esp: 0.3 }); }
if (r === 0 && _ > 0) {
var ba = f(), ca = Math.max(1, Math.min(4, Math.round(w / 70))), da = w / ca, ea = function (ha, ia) { return [ha, ia, F + 0.05]; }, fa = ba.larguraTexto("STECK", 5.2, 0.24);
for (B = 0; B < ca; B++) { var ga = -w / 2 + da * B + 9; ba.texto(y.preto, "STECK", ga, 7.2, 5.2, ea, { peso: 0.24, esp: 0.24 }); ba.texto(y.preto, "80A " + v + "P", ga + fa + 3, 8.9, 2, ea, { peso: 0.15 }); ba.texto(y.preto, "S" + u + "F" + _ + "B", ga + fa + 3, 5.6, 2, ea, { peso: 0.15 }); }
}
return [y, [["corpo", "capa", "Capa isolante", "plástico cinza quente din"], ["cobre", "cobre", "Barras e dentes", "cobre do pente"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"]]];
}
function n(q, r, s, t) {
var u = d(), v = u.chapa.triangular, w = r.map(function (D) { return [D[0], D[1]]; }), x = r.length, y, z, A;
if (u.chapa.area(w) < 0) { r = r.slice().reverse(); w.reverse(); }
u.abrir(q); q.luz = true; z = q.v.length; [s, t].forEach(function (D) { r.forEach(function (E) { q.v.push([D, E[1], E[0], E[2] || 0]); }); }); A = z + x;
for (y = 0; y < x; y++) { var B = (y + 1) % x; u.tri(q, z + y, A + y, z + B); u.tri(q, z + B, A + y, A + B); }
var C = []; for (y = 0; y < x; y++) C.push(y);
v(w, C, []).forEach(function (D) { var E = w[D[0]], F = w[D[1]], G = w[D[2]], H = (F[0] - E[0]) * (G[1] - E[1]) - (F[1] - E[1]) * (G[0] - E[0]) > 0 ? D : [D[0], D[2], D[1]]; u.tri(q, z + H[0], z + H[1], z + H[2]); u.tri(q, A + H[0], A + H[2], A + H[1]); });
u.fechar(q);
}
function o(q, r, s, t, u, v) {
var w = d(), x = r.length, y = r.map(function (z, A) {
var B = r[Math.max(0, A - 1)], C = r[Math.min(x - 1, A + 1)], D = C[0] - B[0], E = C[1] - B[1], F = Math.sqrt(D * D + E * E) || 1, G = A === x - 1 ? v : 0, H = -E / F * (u / 2 - G * 0.6), I = D / F * (u / 2 - G * 0.6), J = t / 2 - G;
return [[s - J, z[1] + I, z[0] + H], [s - J, z[1] - I, z[0] - H], [s + J, z[1] - I, z[0] - H], [s + J, z[1] + I, z[0] + H]];
});
w.loft(q, y);
}
var p = { VERSAO: 1, GERADORES: { ele_placa: j, ele_pente: m }, ORCAMENTO: { ele_placa: 5000, ele_pente: 4000 },
SOMBRA: { ele_placa: 0.2, ele_pente: 0.5 }, TOM_A_PARTE: true, lugares: g, PENTE: k, canais: l };
a.EleFotoPlaca = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
