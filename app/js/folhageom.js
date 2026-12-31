/*RA:f6d2dccdc99ec62e2a115c3a1c361e46:830b14aaae8d44979585afefa3160134*/
(function (a) {
"use strict";
function b(C, D) { var E = +C; return isFinite(E) ? E : D; }
function c(C) { var D = Math.round(C * 1000) / 1000; return D === 0 ? 0 : D; }
function d(C, D) { var E = D[0] - C[0], F = D[1] - C[1]; return Math.sqrt(E * E + F * F); }
function e(C, D) { var E = Math.atan2(-(D[1] - C[1]), D[0] - C[0]) * 180 / Math.PI; return E < 0 ? E + 360 : E; }
function f(C, D, E) { var F = E * Math.PI / 180; return [c(C[0] + D * Math.cos(F)), c(C[1] - D * Math.sin(F))]; }
function g(C) { C = C % 360; return C < 0 ? C + 360 : C; }
function h(C, D, E) {
var F = C[0], G = C[1], H = D[0], I = D[1], J = E[0], K = E[1];
var L = 2 * (F * (I - K) + H * (K - G) + J * (G - I));
if (Math.abs(L) < 1e-6) return null;
var M = F * F + G * G, N = H * H + I * I, O = J * J + K * K;
var P = [(M * (I - K) + N * (K - G) + O * (G - I)) / L, (M * (J - H) + N * (F - J) + O * (H - F)) / L];
var Q = d(P, C), R = e(P, C), S = e(P, D), T = e(P, E);
var U = g(S - R) <= g(T - R);
var V = U ? R : T, W = U ? T : R;
return { x: P[0], y: P[1], r: Q, a0: V, a1: W };
}
function i(C, D) {
var E = g(C.a1 - C.a0) || 360, F = Math.max(2, Math.ceil(E / (D || 5))), G = [];
for (var H = 0; H <= F; H++) G.push(f([C.x, C.y], C.r, C.a0 + E * H / F));
return G;
}
function j(C) {
var D = Infinity, E = Infinity, F = -Infinity, G = -Infinity;
for (var H = 0; H < C.length; H++) { var I = C[H]; if (I[0] < D) D = I[0]; if (I[0] > F) F = I[0]; if (I[1] < E) E = I[1]; if (I[1] > G) G = I[1]; }
return C.length ? { x: D, y: E, w: F - D, h: G - E } : { x: 0, y: 0, w: 0, h: 0 };
}
function k(C) {
var D = [f([C.x, C.y], C.r, C.a0), f([C.x, C.y], C.r, C.a1)], E = g(C.a1 - C.a0) || 360;
[0, 90, 180, 270].forEach(function (F) { if (g(F - C.a0) <= E) D.push(f([C.x, C.y], C.r, F)); });
return j(D);
}
function l(C, D) {
var E = false;
for (var F = 0, G = D.length - 1; F < D.length; G = F++) {
var H = D[F], I = D[G];
if ((H[1] > C[1]) !== (I[1] > C[1]) && C[0] < (I[0] - H[0]) * (C[1] - H[1]) / (I[1] - H[1]) + H[0]) E = !E;
}
return E;
}
function m(C, D) { var E = D * Math.PI / 180, F = Math.cos(E), G = Math.sin(E); return [C[0] * F - C[1] * G, C[0] * G + C[1] * F]; }
function n(C, D, E) {
var F = C.map(function (U) { return m(U, -D); }), G = j(F), H = [];
var I = Math.ceil(G.y / E - 1e-9), J = Math.floor((G.y + G.h) / E + 1e-9);
for (var K = I; K <= J; K++) {
var L = K * E + 1e-7, M = [];
for (var N = 0, O = F.length - 1; N < F.length; O = N++) {
var P = F[N], Q = F[O];
if ((P[1] > L) !== (Q[1] > L)) M.push(P[0] + (Q[0] - P[0]) * (L - P[1]) / (Q[1] - P[1]));
}
M.sort(function (U, V) { return U - V; });
for (var R = 0; R + 1 < M.length; R += 2) {
if (M[R + 1] - M[R] < 0.05) continue;
var S = m([M[R], L], D), T = m([M[R + 1], L], D);
H.push([c(S[0]), c(S[1]), c(T[0]), c(T[1])]);
}
}
return H;
}
var o = {
"Diagonal ascendente": { linhas: [45], passo: 1.5 }, "Diagonal descendente": { linhas: [-45], passo: 1.5 },
"Hachura cruzada": { linhas: [0, 90], passo: 2.0 }, "Hachura cruzada diagonal": { linhas: [45, -45], passo: 2.0 },
"Alvenaria - Tijolo": { linhas: [45], passo: 1.0 }, "Concreto": { concreto: true, passo: 4.0 }, "Areia": { pontos: true, passo: 1.6 },
"Terra": { terra: true, passo: 3.0 }, "Madeira 1": { madeira: true, passo: 2.4 }, "Aço": { linhas: [45], passo: 0.6 },
"Isolamento - Rígido": { linhas: [60, -60], passo: 3.0 }, "Argamassa-Gesso": { pontos: true, passo: 0.9 },
"<Preenchimento sólido>": { solido: true }, "Cinza claro (RA)": { cinza: true }
};
var p = 3000;
function q(C, D, E, F) {
var G = o[C] || o["Diagonal ascendente"], H = { linhas: [], pontos: [], polis: [], solido: !!G.solido, cinza: !!G.cinza };
if (!D || D.length < 3 || G.solido || G.cinza) return H;
var I = (G.passo || 1.5) * Math.max(0.25, Math.min(8, b(E, 1))), J = j(D), K = b(F, 0);
while (J.w * J.h / (I * I) * (G.linhas ? 0.15 : 4) > p) I *= 2;
if (G.linhas) {
G.linhas.forEach(function (X) { H.linhas = H.linhas.concat(n(D, 90 + X - K, I)); });
return H;
}
var L = Math.floor(J.x / I), M = Math.floor((J.x + J.w) / I), N = Math.floor(J.y / I), O = Math.floor((J.y + J.h) / I);
function P(X) { for (var Y = 0; Y < X.length; Y++) if (!l(X[Y], D)) return false; return true; }
function Q(X) { if (P(X)) H.polis.push(X.map(function (Y) { return [c(Y[0]), c(Y[1])]; })); }
function R(X, Y, Z) { if (l([X, Y], D)) H.pontos.push({ x: c(X), y: c(Y), r: c(Z) }); }
for (var S = L; S <= M; S++) for (var T = N; T <= O; T++) {
var U = S * I, V = T * I, W = function (X, Y) { return [U + X * I, V + Y * I]; };
if (G.concreto) {
R(U + 0.2 * I, V + 0.3 * I, I * 0.05); R(U + 0.7 * I, V + 0.75 * I, I * 0.04);
Q([W(0.55, 0.15), W(0.71, 0.2), W(0.61, 0.33), W(0.55, 0.15)]);
Q([W(0.12, 0.7), W(0.24, 0.64), W(0.26, 0.78), W(0.12, 0.7)]);
} else if (G.pontos) {
[[0.15, 0.2], [0.6, 0.1], [0.4, 0.55], [0.85, 0.5], [0.2, 0.85], [0.7, 0.85]].forEach(function (X) { R(U + X[0] * I, V + X[1] * I, I * 0.04); });
} else if (G.terra) {
Q([W(0.1, 0.3), W(0.4, 0.3)]); Q([W(0.15, 0.42), W(0.35, 0.42)]); Q([W(0.55, 0.78), W(0.85, 0.78)]); Q([W(0.6, 0.9), W(0.8, 0.9)]);
} else if (G.madeira) {
[0.3, 0.8].forEach(function (X) { var Y = []; for (var Z = 0; Z <= 8; Z++) Y.push(W(Z / 8, X - 0.1 * Math.sin(Z / 8 * 2 * Math.PI))); Q(Y); });
}
}
return H;
}
function r(C, D, E, F) {
var G = [D[0] - C[0], D[1] - C[1]], H = [F[0] - E[0], F[1] - E[1]], I = G[0] * H[1] - G[1] * H[0];
if (Math.abs(I) < 1e-9) return null;
var J = ((E[0] - C[0]) * H[1] - (E[1] - C[1]) * H[0]) / I, K = ((E[0] - C[0]) * G[1] - (E[1] - C[1]) * G[0]) / I;
if (J < -1e-6 || J > 1 + 1e-6 || K < -1e-6 || K > 1 + 1e-6) return null;
return [C[0] + J * G[0], C[1] + J * G[1]];
}
function s(C, D, E) {
var F = E[0] - D[0], G = E[1] - D[1], H = F * F + G * G, I = H ? ((C[0] - D[0]) * F + (C[1] - D[1]) * G) / H : 0;
I = Math.max(0, Math.min(1, I)); return [D[0] + I * F, D[1] + I * G];
}
var t = { ponta: "Ponta", meio: "Meio", centro: "Centro", inter: "Interseção", borda: "Borda" };
function u(C, D, E) {
var F = null, G = E;
function H(M, N, O) { var P = d(C, M) * (O || 1); if (P <= G) { G = P; F = { p: [c(M[0]), c(M[1])], t: N }; } }
(D.pts || []).forEach(function (M) { H(M.p, M.t, M.t === "meio" || M.t === "centro" ? 1.02 : 1); });
var I = (D.segs || []).filter(function (M) { return d(C, s(C, M.a, M.b)) <= E; }).slice(0, 40);
for (var J = 0; J < I.length; J++) for (var K = J + 1; K < I.length; K++) { var L = r(I[J].a, I[J].b, I[K].a, I[K].b); if (L) H(L, "inter", 1.01); }
if (F) return F;
G = E;
I.forEach(function (M) { if (M.borda) H(s(C, M.a, M.b), "borda"); });
return F;
}
function v(C, D, E, F, G) {
var H = [[D, E], [D + F, E], [D + F, E + G], [D, E + G]];
for (var I = 0; I < 4; I++) { var J = H[I], K = H[(I + 1) % 4]; C.pts.push({ p: J, t: "ponta" }); C.pts.push({ p: [(J[0] + K[0]) / 2, (J[1] + K[1]) / 2], t: "meio" }); C.segs.push({ a: J, b: K, borda: true }); }
C.pts.push({ p: [D + F / 2, E + G / 2], t: "centro" });
}
function w(C, D) {
function E(H, I) { C.segs.push({ a: H, b: I, borda: true }); C.pts.push({ p: H, t: "ponta" }); C.pts.push({ p: I, t: "ponta" }); C.pts.push({ p: [(H[0] + I[0]) / 2, (H[1] + I[1]) / 2], t: "meio" }); }
if (D.t === "linha") E([D.p[0], D.p[1]], [D.p[2], D.p[3]]);
else if (D.t === "poli") {
if (D.curva) { D.pts.forEach(function (H, I) { if (I) C.segs.push({ a: D.pts[I - 1], b: H, borda: true }); }); return; }
for (var F = 0; F + 1 < D.pts.length; F++) E(D.pts[F], D.pts[F + 1]);
if (D.fechada && D.pts.length > 2) E(D.pts[D.pts.length - 1], D.pts[0]);
} else if (D.t === "circulo") {
C.pts.push({ p: [D.x, D.y], t: "centro" });
[0, 90, 180, 270].forEach(function (H) { C.pts.push({ p: f([D.x, D.y], D.r, H), t: "ponta" }); });
} else if (D.t === "arco") {
var G = i(D, 5); C.pts.push({ p: [D.x, D.y], t: "centro" }); C.pts.push({ p: G[0], t: "ponta" }); C.pts.push({ p: G[G.length - 1], t: "ponta" }); C.pts.push({ p: f([D.x, D.y], D.r, D.a0 + (g(D.a1 - D.a0) || 360) / 2), t: "meio" });
G.forEach(function (H, I) { if (I) C.segs.push({ a: G[I - 1], b: H, borda: true }); });
}
}
function x(C, D) { return Math.abs(D[0] - C[0]) >= Math.abs(D[1] - C[1]) ? [D[0], C[1]] : [C[0], D[1]]; }
function y(C) {
var D = /^\s*(\d+(?:[.,]\d+)?|[.,]\d+)\s*(mm|cm|m)?\s*(?:<\s*(-?\d+(?:[.,]\d+)?))?\s*(?:;\s*(\d+(?:[.,]\d+)?)\s*)?$/i.exec(String(C == null ? "" : C));
if (!D) return null;
var E = function (H) { return parseFloat(String(H).replace(",", ".")); }, F = (D[2] || "").toLowerCase(), G = E(D[1]);
if (!(G > 0)) return null;
return { v: F === "cm" ? G / 100 : G, real: F === "m" || F === "cm", ang: D[3] != null ? E(D[3]) : null, v2: D[4] != null ? (F === "cm" ? E(D[4]) / 100 : E(D[4])) : null };
}
function z(C, D, E) { return D ? (E > 0 ? C * 1000 / E : null) : C; }
function A(C, D) { return (Math.round(C * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ","); }
var B = { r3: c, dist: d, angulo: e, polar: f, volta: g, arco3: h, arcoPontos: i, caixa: j, caixaArco: k, dentro: l, varrer: n,
PADROES: o, hachura: q, cruzar: r, projetar: s, encaixar: u, alvosRet: v, alvosPrim: w, TIPO_ENCAIXE: t, orto: x, lerMedida: y, emPapel: z, fmt: A };
a.FolhaGeom = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
