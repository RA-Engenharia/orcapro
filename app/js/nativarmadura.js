/*RA:6dd780273f99784f4e8a6b5e273d322e:fa250d0521067883ff1825a99ffdb747*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) { } } return null; }
function c() { return b("ConcDetalhe", "./concdetalhe.js"); }
function d(z, A) { if (z == null || z === "") return A; var B = Number(z); return isFinite(B) ? B : A; }
function e(z) { return Math.round(z * 100) / 100; }
function f(z) {
var A = 0, B;
for (B = 1; B < z.length; B++) { var C = z[B - 1], D = z[B]; A += Math.sqrt(Math.pow(D[0] - C[0], 2) + Math.pow(D[1] - C[1], 2) + Math.pow(D[2] - C[2], 2)); }
return A;
}
function g(z) { var A = c(); return A ? A.acoDe(z) : (z <= 5 ? "CA-60" : "CA-50"); }
function h(z, A) { var B = c(); return B ? B.ganchoTracao(z, A) : (A === 180 ? 2 : (A === 45 ? 4 : 8)) * z / 10; }
function i(z, A) { var B = c(); return B ? B.ganchoEstribo(z, A) : Math.max(5 * z / 10, 5); }
function j(z, A) {
var B = [], C;
if (z <= 1) return [0];
for (C = 0; C < z; C++) B.push(-A / 2 + C * A / (z - 1));
return B;
}
function k(z, A) { return z <= 0 ? 1 : Math.ceil(z / A - 1e-9) + 1; }
function l(z) {
var A = z.copias || [[0, 0, 0]];
return { id: z.id, elemento: z.elemento || "", nome: z.nome || z.id, aco: z.aco || g(z.phi), phi: z.phi, qtd: A.length, comprimentoCm: e(z.comprimentoCm != null ? z.comprimentoCm : f(z.pontos)), pontos: z.pontos, copias: A };
}
function m(z, A, B, C) {
var D = A / 2, E = Math.max(0, d(B, 0)), F = Math.min(Math.max(0, d(C, 0)), A / 2), G = [];
function H(I, J) { return z === "z" ? [0, J, I] : [I, J, 0]; }
if (F > 0 && E > 0) G.push(H(-D + F, E));
if (E > 0) G.push(H(-D, E));
G.push(H(-D, 0), H(D, 0));
if (E > 0) G.push(H(D, E));
if (F > 0 && E > 0) G.push(H(D - F, E));
return G;
}
function n(z, A, B, C, D) {
var E = z / 2 - B - C / 20, F = A / 2 - B - C / 20, G = i(C, 135), H = G * 0.7071;
function I(M, N) { return D === "zy" ? [0, N, M] : [M, 0, N]; }
var J = [I(-E + H, F - H), I(-E, F), I(E, F), I(E, -F), I(-E, -F), I(-E, F), I(-E + H, F - H)];
var K = c(), L = K ? K.comprimentoEstribo(z, A, B, C, 135) : 2 * ((z - 2 * B) + (A - 2 * B)) + 2 * G;
return { pontos: J, comprimentoCm: L };
}
function o(z, A, B, C, D) { var E = [], F; for (F = 0; F <= D; F++) { var G = 2 * Math.PI * F / D; E.push([z + C * Math.cos(G), A, B + C * Math.sin(G)]); } return E; }
function p(z, A, B, C) {
var D = z / 2 - A - B / 20, E = d(C, Math.max(10, 2 * i(B, 135)));
return { pontos: o(0, 0, 0, D, 32), comprimentoCm: 2 * Math.PI * D + E };
}
function q(z, A, B, C, D, E) {
var F = z / 2 - A - B / 20, G = (E - D) / C, H = Math.max(8, Math.ceil(G * 16)), I = [], J;
for (J = 0; J <= H; J++) { var K = J / H, L = 2 * Math.PI * G * K; I.push([F * Math.cos(L), D + (E - D) * K, F * Math.sin(L)]); }
var M = Math.sqrt(Math.pow(2 * Math.PI * F, 2) + C * C);
return { pontos: I, comprimentoCm: M * G + 2 * 2 * Math.PI * F };
}
function r(z, A, B, C) { B = B || 0; C = C || 0; return [[B - z / 2, C - A / 2], [B + z / 2, C - A / 2], [B + z / 2, C + A / 2], [B - z / 2, C + A / 2]]; }
function s(z, A, B, C) {
var D = c(), E = D ? D.tabelaAco(A) : null, F = B / 1e6;
return { concreto: z, posicoes: A, tabela: E, volumeM3: F, taxaKgM3: E && F > 0 ? E.totalKg / F : null, avisos: C || [] };
}
function t(z) {
var A = d(z.b, 20), B = d(z.h, 40), C = d(z.altura, 280), D = d(z.cob, 2.5), E = d(z.phi, 12.5), F = d(z.phiT, 5), G = d(z.s, Math.min(20, A, 12 * E / 10));
var H = Math.max(2, Math.round(d(z.nx, 2))), I = Math.max(2, Math.round(d(z.nz, 3))), J = d(z.arranqueCm, 0);
var K = A / 2 - D - F / 10 - E / 20, L = B / 2 - D - F / 10 - E / 20, M = [], N = [];
var O = j(H, 2 * K), P = j(I, 2 * L);
O.forEach(function (U) { N.push([U, 0, -L], [U, 0, L]); });
P.slice(1, -1).forEach(function (U) { N.push([-K, 0, U], [K, 0, U]); });
M.push(l({ id: "N1", elemento: "Pilar", nome: "longitudinal", phi: E, pontos: [[0, 0, 0], [0, C + J, 0]], copias: N }));
var Q = Math.max(2, Math.floor((C - 5) / G) + 1), R = n(A, B, D, F, "xz"), S = [], T;
for (T = 0; T < Q; T++) S.push([0, 2.5 + T * G, 0]);
M.push(l({ id: "N2", elemento: "Pilar", nome: "estribo c/" + e(G), phi: F, pontos: R.pontos, comprimentoCm: R.comprimentoCm, copias: S }));
return s([{ tipo: "prisma", base: r(A, B), y0: 0, y1: C }], M, A * B * C);
}
function u(z) {
var A = d(z.bw, 14), B = d(z.h, 40), C = d(z.vao, 400), D = d(z.apoio, 14), E = d(z.cob, 2.5);
var F = Math.max(2, Math.round(d(z.nInf, 2))), G = d(z.phiInf, 10), H = Math.max(2, Math.round(d(z.nSup, 2))), I = d(z.phiSup, 6.3);
var J = d(z.phiT, 5), K = d(z.s, Math.min(30, 0.6 * (B - E - 1))), L = C + 2 * D, M = [];
function N(W, X) { var Y = A / 2 - E - J / 10 - X / 20; return j(W, 2 * Y); }
var O = E + J / 10 + G / 20, P = B - E - J / 10 - I / 20, Q = Math.max(0, Math.min(B - 2 * E - 2, h(G, 90) + 10));
var R = L - 2 * E;
M.push(l({ id: "N1", elemento: "Viga", nome: "inferior", phi: G, pontos: m("x", R, Q), copias: N(F, G).map(function (W) { return [0, O, W]; }) }));
M.push(l({ id: "N2", elemento: "Viga", nome: "superior", phi: I, pontos: [[-R / 2, 0, 0], [R / 2, 0, 0]], copias: N(H, I).map(function (W) { return [0, P, W]; }) }));
var S = Math.max(2, Math.floor((C - 5) / K) + 1), T = n(A, B, E, J, "zy"), U = [], V;
for (V = 0; V < S; V++) U.push([-C / 2 + 2.5 + V * K, B / 2, 0]);
M.push(l({ id: "N3", elemento: "Viga", nome: "estribo c/" + e(K), phi: J, pontos: T.pontos, comprimentoCm: T.comprimentoCm, copias: U }));
return s([{ tipo: "prisma", base: r(L, A), y0: 0, y1: B }], M, A * B * L);
}
function v(z) {
var A = d(z.lx, 400), B = d(z.ly, 500), C = d(z.h, 10), D = d(z.cob, 2), E = d(z.phiX, 6.3), F = d(z.sX, 15), G = d(z.phiY, 6.3), H = d(z.sY, 15), I = [];
var J = k(B - 2 * D, F), K = k(A - 2 * D, H), L = D + E / 20, M = D + E / 10 + G / 20;
I.push(l({ id: "N1", elemento: "Laje", nome: "inferior x c/" + e(F), phi: E, pontos: m("x", A - 2 * D, C - 2 * D - 1), copias: j(J, B - 2 * D).map(function (N) { return [0, L, N]; }) }));
I.push(l({ id: "N2", elemento: "Laje", nome: "inferior y c/" + e(H), phi: G, pontos: m("z", B - 2 * D, C - 2 * D - 1), copias: j(K, A - 2 * D).map(function (N) { return [N, M, 0]; }) }));
return s([{ tipo: "prisma", base: r(A, B), y0: 0, y1: C }], I, A * B * C);
}
function w(z) {
var A = d(z.d, 30), B = d(z.comp, 800), C = d(z.cob, 3), D = Math.max(4, Math.round(d(z.nBarras, 6))), E = d(z.phi, 12.5);
var F = Math.min(B, d(z.compArmado, B)), G = d(z.arranque, 40), H = d(z.phiT, 6.3), I = d(z.passo, 20), J = [];
var K = A / 2 - C - H / 10 - E / 20, L = [], M;
for (M = 0; M < D; M++) { var N = 2 * Math.PI * M / D; L.push([K * Math.cos(N), 0, K * Math.sin(N)]); }
J.push(l({ id: "N1", elemento: "Estaca", nome: "longitudinal", phi: E, pontos: [[0, B - F, 0], [0, B + G, 0]], copias: L }));
if (z.helice === false) {
var O = p(A, C, H), P = Math.floor(F / I) + 1, Q = [];
for (M = 0; M < P; M++) Q.push([0, B - M * I - 2, 0]);
J.push(l({ id: "N2", elemento: "Estaca", nome: "estribo c/" + e(I), phi: H, pontos: O.pontos, comprimentoCm: O.comprimentoCm, copias: Q }));
} else {
var R = q(A, C, H, I, B - F, B);
J.push(l({ id: "N2", elemento: "Estaca", nome: "hélice passo " + e(I), phi: H, pontos: R.pontos, comprimentoCm: R.comprimentoCm }));
}
return s([{ tipo: "cilindro", cx: 0, cz: 0, r: A / 2, y0: 0, y1: B }], J, Math.PI * A * A / 4 * B);
}
function x(z) {
var A = c(), B = Math.round(d(z.nx, 0)), C = Math.round(d(z.nz, 0)), D = Math.round(d(z.n, 0));
if (!(B >= 2 && C >= 2) && D >= 4) { B = 2; C = Math.round((D - 4) / 2) + 2; }
if (!(B >= 2 && C >= 2 && A)) return [];
var E = 2.5, F = 5, G = z.ap / 2 - E - F / 10 - z.phi / 20, H = z.bp / 2 - E - F / 10 - z.phi / 20, I = [];
var J = j(B, 2 * G), K = j(C, 2 * H), L = Math.max(25, A.ganchoTracao(z.phi, 90) + 10), M = z.yb, N = z.alto;
function O(R, S) { var T = R > 0 ? 1 : (R < 0 ? -1 : 0), U = S > 0 ? 1 : (S < 0 ? -1 : 0); if (!T) U = U || 1; return l({ id: "", elemento: z.elemento, phi: z.phi, pontos: T ? [[R + T * L, M, S], [R, M, S], [R, N, S]] : [[R, M, S + U * L], [R, M, S], [R, N, S]] }); }
J.forEach(function (R) { I.push(O(R, -H), O(R, H)); });
K.slice(1, -1).forEach(function (R) { I.push(O(-G, R), O(G, R)); });
var P = I[0], Q = n(z.ap, z.bp, E, F, "xz");
return [{ id: "N3", elemento: z.elemento, nome: "espera do pilar (traspasse " + z.traspasse + " cm)", aco: P.aco, phi: z.phi, qtd: I.length, comprimentoCm: P.comprimentoCm, pontos: null, copias: [], barras: I.map(function (R) { return R.pontos; }) },
l({ id: "N4", elemento: z.elemento, nome: "estribo das esperas", phi: F, pontos: Q.pontos, comprimentoCm: Q.comprimentoCm, copias: z.ys.map(function (R) { return [0, R, 0]; }) })];
}
var y = { esperas: x, distribuir: j, quantasNoPasso: k, posicao: l, barraComGanchos: m, estriboRet: n, estriboCirc: p, helice: q,
circulo: o, ret: r, comprimentoPolilinha: f, fechar: s, pilar: t, viga: u, laje: v, estaca: w };
a.NativArmadura = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
