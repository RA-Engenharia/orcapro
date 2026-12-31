/*RA:594d2c0a100d33e0c32544b2f1efce57:3735056c1f9c849bbfbd627f3fcea840*/
(function (a) {
"use strict";
function b(z, A) {
if (a[z]) return a[z];
if (typeof require === "function") { try { return require("./" + A); } catch (B) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = 0.001;
function e(z, A) { return typeof z === "number" && isFinite(z) ? z : A; }
function f(z) { return Array.isArray(z) ? z : []; }
function g(z) { return z == null ? "" : String(z); }
var h = {
PVC_AM: "pvc amarelo caixa", PVC_LJ: "pvc laranja reforçado", PVC: "pvc", GALV: "aço galvanizado estampado", BRANCO: "plástico branco", ACRIL: "acrílico translúcido",
CINZA_DIN: "plástico cinza din", MANIP: "manípulo preto", MANIP_VM: "manípulo vermelho", COBRE: "cobre", LATAO: "latão borne",
AZUL: "isolação azul", VERDE: "isolação verde-amarela", PRETA: "isolação preta", VERMELHA: "isolação vermelha", BRANCA: "isolação branca", CINZA: "isolação cinza",
FUME: "policarbonato fumê", ESCURO: "borracha preta", METAL: "metal cromado", BOTAO: "botão de teste amarelo", DPS_OK: "indicador dps verde", QUADRO_METAL: "chapa pintada", QUADRO_PVC: "plástico branco din", DOBRADICA: "aço galvanizado"
};
function i(z, A, B, C, D, E, F, G) { z.caixa(A, B, C - F / 2, D, E, F, G); }
function j(z, A, B, C, D, E, F, G, H) {
if (G === "y") z.cil(A, B, C - F / 2, D, E, F, { seg: H || 16 });
else z.cilH(A, B, C, D, E, F, G, { seg: H || 16 });
}
function k(z, A, B, C, D, E, F, G) {
var H = { x: B, y: C, z: D }, I = { x: B, y: C, z: D };
H[F] += G * 0.00025; I[F] += G * 0.0005;
j(z, h.ESCURO, H.x, H.y, H.z, E + 0.0009, 0.0005, F, 18);
j(z, A, I.x, I.y, I.z, E, 0.001, F, 18);
}
function l(z, A) {
var B = A.W, C = A.H, D = A.D, E = A.t, F = A.yc, G = !!A.metal, H = A.mat, I = A.matInt || A.mat;
var J = G ? 0.0015 : 0.003;
var K = c.contornoRR(B, C, J, 3), L = c.contornoRR(B - 2 * E, C - 2 * E, Math.max(0.0003, J - E * 0.5), 3);
z.bandeja(H, I, 0, F, -D, K, L, D, E, { rotX: 90 });
var M = [], N = e(A.furoV, 0), O = e(A.furoH, 0), P, Q;
if (N > 0) { if (O > 0) { for (P = -1; P <= 1; P += 2) for (Q = -1; Q <= 1; Q += 2) M.push([P * O / 2, Q * N / 2]); } else { M.push([0, N / 2]); M.push([0, -N / 2]); } }
if (e(A.orelha, 0) > 0.0003) {
var R = A.orelha, S = O > 0 ? [-O / 2, O / 2] : [0];
for (Q = -1; Q <= 1; Q += 2) S.forEach(function ($) { i(z, H, $, F + Q * (C / 2 + R / 2 - 0.0004), -0.0015, 0.014, R + 0.0008, 0.003); });
}
M.forEach(function ($) {
var aa = $[1] >= 0 ? 1 : -1, ba = C / 2 - E;
if (G) {
var ca = Math.abs($[1]) - 0.0055, da = ba - ca;
if (da > 0.0005) i(z, H, $[0], F + aa * (ca + da / 2), -0.006, 0.013, da, 0.0012);
j(z, h.ESCURO, $[0], F + $[1], -0.0053, 0.0017, 0.0006, "z", 12);
} else {
z.cilH(H, $[0], F + $[1], -0.009, 0.0036, 0.018, "z", { seg: 14 });
var ea = Math.abs($[1]) + 0.0036, fa = ba - ea;
if (fa > 0.0004) i(z, H, $[0], F + aa * (ea + fa / 2), -0.009, 0.006, fa, 0.018);
j(z, h.ESCURO, $[0], F + $[1], -0.0004, 0.0017, 0.0009, "z", 12);
}
});
if (!G) { i(z, H, 0, F + C * 0.28, -D - 0.0008, B - 2 * E - 0.004, 0.0016, 0.0016); i(z, H, 0, F - C * 0.28, -D - 0.0008, B - 2 * E - 0.004, 0.0016, 0.0016); }
var T = (e(A.dn, 25) + 2) / 2 * d, U = -D, V = -D + E, W = -D / 2;
var X = Math.min(T, 0.011);
var Y = A.kind === "4x4" ? [[0, 0, T], [-0.027, 0.022, X], [0.027, 0.022, X], [-0.027, -0.022, X], [0.027, -0.022, X]] : [[0, 0, T], [0, 0.0257, X], [0, -0.0257, X]];
Y.forEach(function ($) { k(z, H, $[0], F + $[1], U, $[2], "z", -1); k(z, H, $[0], F + $[1], V, $[2], "z", 1); });
var Z = A.kind === "4x4" ? [-0.025, 0.025] : [-0.0255, 0.0255];
[-1, 1].forEach(function ($) { Z.forEach(function (aa) { k(z, H, $ * B / 2, F + aa, W, T, "x", $); k(z, H, $ * (B / 2 - E), F + aa, W, T, "x", -$); }); });
var _ = A.kind === "4x4" ? [-0.025, 0.025] : [0];
[-1, 1].forEach(function ($) { _.forEach(function (aa) { k(z, H, aa, F + $ * C / 2, W, Math.min(T, B / 2 - 0.004), "y", $); k(z, H, aa, F + $ * (C / 2 - E), W, Math.min(T, B / 2 - 0.004), "y", -$); }); });
}
function m(z, A) {
var B = A.Dc, C = A.D, D = A.t, E = A.yc, F = A.mat, G = B / 2, H = G - D, I = !!A.metal, J = Math.max(0, Math.min(e(A.recuo, 0), C - 2 * D - 0.01));
var K = E + C - J - D;
if (!I) {
z.torno(F, 0, 0, 0, [[H, E], [G, E], [G, E + C], [H, E + C], [H, E]], { seg: 36, aberto: true });
z.cil(F, 0, K, 0, H - 0.0003, D, { seg: 36 });
} else {
var L = H, M = 2 * (L + D) * Math.tan(Math.PI / 8) + 0.0006, N;
for (N = 0; N < 8; N++) z.grupo(0, 0, 0, N * 45, function (T) { T.caixa(F, 0, E, L + D / 2, M, C, D); });
z.cil(F, 0, K, 0, (L - 0.0002) / Math.cos(Math.PI / 8), D, { seg: 8, rotY: -22.5 });
}
var O = e(A.Dt, B), P = (O - B) / 2;
if (!I && P > 0.0004) {
[-1, 1].forEach(function (T) {
var U = P + 0.002, V = T * (G - 0.002 + U / 2);
i(z, F, V, E + 0.0015, 0, U, 0.003, 0.012);
j(z, h.ESCURO, T * (O / 2 - 0.0045), E - 0.0001, 0, 0.0021, 0.0006, "y", 14);
});
}
if (I) {
[-1, 1].forEach(function (T) {
i(z, F, T * (L - 0.006), E + C - 0.012, 0, 0.012, 0.0012, 0.012);
j(z, h.ESCURO, T * (L - 0.006), E + C - 0.0114, 0, 0.0021, 0.0006, "y", 12);
});
}
var Q = (e(A.dn, 25) + 2) / 2 * d, R;
[[0.02, 0], [-0.02, 0], [0, 0.02], [0, -0.02]].forEach(function (T) {
k(z, F, T[0], K, T[1], Q, "y", -1);
k(z, F, T[0], K + D, T[1], Q, "y", 1);
});
var S = I ? L + D : G;
[0, 180, 45, 135, 225, 315].forEach(function (T) {
z.grupo(0, 0, 0, T, function (U) { k(U, F, 0, E + C * 0.55, S, Math.min(Q, 0.011), "z", 1); });
});
void R;
}
function n(z, A) {
var B = A.d / 2, C = A.e, D = A.yc - C, E = e(A.furo, 0) / 2, F = A.mat || h.PVC_AM, G = Math.min(0.0012, C * 0.5);
if (E > 0.0005) z.torno(F, 0, D, 0, [[E, C], [E, 0], [B - G, 0], [B, G], [B, C], [E, C]], { seg: 40, aberto: true });
else z.torno(F, 0, D, 0, [[0, 0], [B - G, 0], [B, G], [B, C], [0, C]], { seg: 40 });
[-1, 1].forEach(function (H) { j(z, h.METAL, H * (B - 0.0075), D - 0.0003, 0, 0.0028, 0.0006, "y", 12); j(z, h.ESCURO, H * (B - 0.0075), D - 0.0007, 0, 0.0009, 0.0004, "y", 8); });
}
function o(z, A, B, C, D) {
var E = b("EleFoto", "./elefoto.js"); if (!E) throw new Error("a malha da peça (js/elefoto.js) não carregou");
E.naCena(z, A, B, { base: C, escondida: D });
}
function p(z, A) {
var B = A.tipo === "dr" ? 1 : A.tipo === "dps" ? 2 : A.tipo === "cega" ? 3 : A.In > 63 ? 4 : 0;
var C = { tp: B, n: Math.max(1, A.polos || 1), W: A.W, alt: A.Ht, Dc: A.Dc, Dt: A.Dt, Hf: A.Hf, "in": e(A.In, 0), cv: Math.max(0, " BCD".indexOf(g(A.curva) || " ")), ka: e(A.kA, 0), lig: A.ligado ? 1 : 0, vm: A.mp === "preto" ? 0 : 1 };
if (B === 1) C.sens = e(A.sens, 30); if (B === 2) { C.claro = A.claro ? 1 : 0; C.imax = e(A.imax, 20); C.inom = e(A.inom, 0); C.uc = e(A.uc, 275); C.up = e(A.up, 0); }
if (A.ficha) C.fi = 1;
o(z, "ele_din", C, A.nivel, A.escondida);
}
function q(z, A) {
var B = A.L, C = Math.max(0.0006, A.esp), D = A.w, E = A.h, F = h.GALV, G = 0.0125, H = D / 2 - G, I;
i(z, F, 0, 0, C / 2, B, G * 2 + C, C);
i(z, F, 0, -G, E / 2, B, C, E); i(z, F, 0, G, E / 2, B, C, E);
i(z, F, 0, -(G + H / 2), E - C / 2, B, H, C); i(z, F, 0, G + H / 2, E - C / 2, B, H, C);
if (A.fendas === false) return; var J = 0.025, K = Math.floor((B - 0.02) / J);
for (I = 0; I <= K; I++) i(z, h.ESCURO, -B / 2 + 0.01 + I * J, 0, C + 0.0001, 0.015, 0.0062, 0.0003);
}
function r(z, A) {
o(z, "ele_barra_nt", { L: A.L, B: e(A.B, 0.0096), C: e(A.C, 0.0063), D: e(A.D, 0.0055), E: e(A.E, 0.0033), cor: A.cor === "azul" ? 0 : 1, vert: A.vert ? 1 : 0 }, A.nivel, A.escondida);
}
var s = 0.0177, t = 0.022;
function u(z, A, B) { return { mod: z.modelo, W: z.L, H: z.A, D: z.D, df: z.df, sob: z.sob, t: z.t, rows: z.rows, cap: z.capRow, parte: A, frente: z.frente === false ? 0 : 1, fume: A && z.fume ? 1 : 0, ab: B ? 1 : 0 }; }
function v(z) {
var A = b("EleFotoQuadro", "./elefotoquadro.js"), B = b("EleQuadroFios", "./elequadrofios.js"), C, D = e(z.barraN, 0.077) * 1000, E = e(z.barraT, 0.077) * 1000, F; if (!A || !B) return null;
C = A.lugares(u(z, 0, false)); F = A.barras(C, D);
return { q: C, b: F, r: B.calcular(C, f(z.itens).filter(function (G) { return C.y[G.fileira] != null; }), z.projeto, { N: D, T: E, vert: F.vert, x: F.x, y: F.y, z: F.z }) };
}
function w(z, A) {
var B = b("EleFotoQuadro", "./elefotoquadro.js"), C = !!A.portaAberta, D = A.frente === false, E = A.secao || {}; if (!B) throw new Error("a malha do quadro (js/elefotoquadro.js) não carregou");
function F(M, N) { return u(A, M, N); }
var G = F(0, false), H = B.lugares(G); if (H.aperto) (z.avisos = z.avisos || []).push("A altura de " + Math.round(H.H) + " mm não comporta " + H.rows + " fileiras de dispositivos: aumente a altura do quadro ou diminua as fileiras.");
var I = C || D || !!A.fume;
function J(M, N) { N.forEach(function (O) { M._add(O.material, O.v, O.f, { aberta: true, volume: 0, lod: [{ v: O.v, f: O.f }, { v: [], f: [] }] }); }); }
z.grupo(0, A.yc, 0, 0, function (M) {
o(M, "ele_quadro", G, 0);
if (!D || A.modelo === 2) (A.modelo === 2 ? [0] : H.y).forEach(function (O, P) { K(M, O, P); });
H.y.forEach(function (O) { M.grupo(0, O * d, (H.zd - 2) * d, 0, function (P) { q(P, { L: 2 * (H.ct + 7) * d, esp: 0.001, w: 0.035, h: 0.0075, fendas: D }); }); });
var N = f(A.itens).filter(function (O) { return H.y[O.fileira] != null; });
N.forEach(function (O) {
M.grupo((-H.cap / 2 + O.coluna + O.modulos / 2) * s, H.y[O.fileira] * d, H.zd * d, 0, function (P) {
var Q = O.dim;
p(P, { W: O.In > 63 && Q.W ? Q.W : O.modulos * s, Ht: Q.Ht, Dc: Q.Dc, Dt: Q.Dt, Hf: Q.Hf, polos: O.polos, tipo: O.tipo === "reserva" ? "cega" : O.tipo === "dps" || O.tipo === "dr" ? O.tipo : "disj",
In: O.In, curva: Q.curva, kA: Q.kA, sens: Q.sens, imax: O.In, inom: Q.inom, uc: Q.uc, up: Q.up, mp: A.manipulo, ligado: true, nivel: 1, escondida: !I });
});
});
if (I && !D) J(M, B.etiquetas(G, N));
[["azul", -1, e(A.barraN, 0.077)], ["verde", 1, e(A.barraT, 0.077)]].forEach(function (O) {
var P = B.barras(H, O[2] * 1000); M.grupo(O[1] * P.x * d, P.y * d, P.z * d, 0, function (Q) { r(Q, { L: O[2], B: E.B, C: E.C, D: E.D, E: E.E, cor: O[0], vert: P.vert, nivel: D ? 0 : 2, escondida: !D }); });
});
if (e(A.pente, 0) > 0) L(M, N);
});
z.estado = C ? 1 : 0;
function K(M, N, O) {
var P = B.dobradica(H), Q = Math.sin(P.ang), R = Math.cos(P.ang), S = "porta" + (O ? O + 1 : ""), T = F(1, C), U = A.diagrama && (!D || C) ? B.diagrama(T, A.diagrama, O) : [];
T.fil = O;
var V = { nome: "Porta do quadro", tipo: P.vertical ? "giro" : "basculante", grupo: "porta", geoEstado: true, eixo: P.vertical ? [P.x * d, N * d, P.z * d] : [0, (N + H.dh / 2) * d, P.z * d], dir: P.vertical ? [0, 1, 0] : [1, 0, 0], angulo: Math.abs(P.ang) * 180 / Math.PI, sentido: (P.ang < 0 ? -1 : 1) * (P.vertical ? 1 : -1) };
M.parte(S, V, function (_) { o(_, "ele_quadro", T, 0); if (!A.fume) J(_, U); });
if (!A.fume || !U.length) return;
var W = Infinity, X = {}, Y, Z; B.diagrama(F(1, false), A.diagrama, O).forEach(function (_) { for (var $ = 2; $ < _.v.length; $ += 3) W = Math.min(W, _.v[$]); });
Z = W - (H.t + 1) * d; for (Y in V) X[Y] = V[Y]; X.nome = "Diagrama do quadro"; X.tipo = "recolher"; X.janela = [0.85, 1]; X.curso = Z; X.vetor = P.vertical ? [Q, 0, R] : [0, Q, R];
M.parte("diagrama" + (O ? O + 1 : ""), X, function (_) { _.grupo(0, 0, C ? 0 : -Z, 0, function ($) { J($, U); }); });
}
function L(M, N) {
var O = b("EleQuadroFios", "./elequadrofios.js"), P = v(A), Q = P && P.r; if (!Q) return;
O.malhas(Q, { anilha: A.anilha }).forEach(function (R) { M._add(R.material, R.v, R.f, { aberta: true, volume: 0, lod: [R.simples.v.length ? R.simples : { v: R.v, f: R.f }, { v: [], f: [] }] }); });
Q.barrasDR.forEach(function (R) { M.grupo(R.x * d, R.y * d, R.z * d, 0, function (S) { r(S, { L: R.L * d, B: E.B, C: E.C, D: E.D, E: E.E, cor: "azul", vert: R.vert, nivel: 0 }); }); });
Q.pentes.forEach(function (R) {
var S = R.modulos, T = N[R.itens[0]].dim;
M.grupo((-H.cap / 2 + R.coluna + S / 2) * s, H.y[R.fileira] * d + T.Ht / 2 + 0.0006, H.zd * d + t, 0, function (U) { o(U, "ele_pente", { f: R.fases, n: S, L: S * s - 0.001, p: s, e: 0.0015, ref: 0, rot: 1 }, 0); });
});
}
if (z.env) z.env = { x0: -A.L / 2, y0: A.yc - A.A / 2, z0: 0, x1: A.L / 2, y1: A.yc + A.A / 2, z1: A.D };
}
function x(z, A) {
var B = A.A, C = A.B, D = A.C, E = A.t, F = A.yc, G = A.mat, H = F - D;
z.caixa(G, 0, H, 0, C, E, B);
z.caixa(G, -(C / 2 - E / 2), H, 0, E, D, B);
z.caixa(G, (C / 2 - E / 2), H, 0, E, D, B);
z.caixa(G, 0, H, -(B / 2 - E / 2), C - 2 * E, D, E);
z.caixa(G, 0, H, (B / 2 - E / 2), C - 2 * E, D, E);
var I, J, K = 0.0045, L = C / 2 - E - K * 0.6, M = B / 2 - E - K * 0.6;
for (I = -1; I <= 1; I += 2) for (J = -1; J <= 1; J += 2) {
z.cil(G, I * L, H + E, J * M, K, D - E - 0.002, { seg: 12 });
j(z, h.ESCURO, I * L, F - 0.002 + 0.0003, J * M, 0.0018, 0.0006, "y", 10);
}
if (A.rosca === "furada") {
var N = Math.min(e(A.dn, 25) / 2 * d + 0.0006, D / 2 - 0.004), O = F - D / 2;
[-1, 1].forEach(function (S) { j(z, h.ESCURO, 0, O, S * (B / 2) + S * 0.0003, N, 0.0006, "z", 18); });
if (A.kind === "4x4") [-1, 1].forEach(function (S) { j(z, h.ESCURO, S * (C / 2) + S * 0.0003, O, 0, N, 0.0006, "x", 18); });
}
if (A.tampa === "cega" || A.tampa === "unha") {
var P = Math.max(0.001, e(A.te, 0.005)), Q = Math.max(B, e(A.tl, 0.11)), R = Math.max(C, e(A.tw, 0.11));
z.caixa(G, 0, F, 0, R, P, Q);
[-1, 1].forEach(function (S) { j(z, h.METAL, 0, F + P + 0.0003, S * (Q / 2 - 0.007), 0.0028, 0.0006, "y", 12); });
if (A.tampa === "unha") i(z, h.ESCURO, 0, F + P + 0.0001, 0, 0.0245, 0.0004, 0.0445);
}
}
var y = {
MAT: h, caixaRet: l, caixaOct: m, caixaPiso: x, tampaOct: n, dispDin: p, trilho: q, barraNT: r,
quadro: w, ligacoes: v, P17: s
};
a.EleFamiliasGeo = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
