/*RA:9cffdd49e731d0694de778877c9c5267:abf34fd3f3edcf99a32f1e11d59655d0*/
(function (a) {
"use strict";
function b() { return a.FolhaGeom; }
function c() { return a.FolhaDesenho; }
function d(z) { return JSON.parse(JSON.stringify(z)); }
function e(z) { return Math.round(z * 1000) / 1000; }
function f(z) { return { x: z.x, y: z.y, w: z.w || 0, h: z.h || 0 }; }
function g(z) {
var A = Infinity, B = Infinity, C = -Infinity, D = -Infinity;
z.forEach(function (E) { var F = f(E); A = Math.min(A, F.x); B = Math.min(B, F.y); C = Math.max(C, F.x + F.w); D = Math.max(D, F.y + F.h); });
return z.length ? { x: A, y: B, w: C - A, h: D - B, cx: (A + C) / 2, cy: (B + D) / 2 } : null;
}
function h(z) { return z.tipo === "desenho" && c() ? (c().normalizar(z) || z) : z; }
function i(z, A, B) { var C = d(z); C.x = e(C.x + A); C.y = e(C.y + B); return C; }
function j(z, A, B) { var C = d(z); C.x = e(A - (C.w || 0) / 2); C.y = e(B - (C.h || 0) / 2); return C; }
function k(z, A, B) {
var C = b(), D = [z.x + z.w / 2, z.y + z.h / 2], E = A(D);
if (z.tipo !== "desenho") return j(z, E[0], E[1]);
var F = d(z);
if (F.pts) {
if (F.pos) { F.pos = A([z.x + z.pos[0], z.y + z.pos[1]]); F.dir = C.volta(B(F.dir || 0)); }
F.pts = F.pts.map(function (J) { return A([z.x + J[0], z.y + J[1]]); }); F.x = 0; F.y = 0; return h(F);
}
if (F.forma === "elipse" || F.forma === "poligono") { F.cx = E[0]; F.cy = E[1]; F.ang = C.volta(B(F.ang || 0)); return h(F); }
if (F.forma === "linha") {
var G = A([z.x, z.inv ? z.y + z.h : z.y]), H = A([z.x + z.w, z.inv ? z.y : z.y + z.h]);
var I = c().criar("linha", { x1: G[0], y1: G[1], x2: H[0], y2: H[1], esp: z.esp, cor: z.cor, trac: z.trac });
if (!I) return F; if (z.fixa) I.fixa = true; if (z.grp) I.grp = z.grp; return I;
}
return null;
}
function l(z, A, B, C) {
var D = b(), E = D.volta(C), F = E * Math.PI / 180, G = Math.cos(F), H = Math.sin(F);
var I = function (Q) { var R = Q[0] - A, S = Q[1] - B; return [e(A + R * G + S * H), e(B - R * H + S * G)]; };
var J = k(z, I, function (Q) { return Q + E; }); if (J) return J;
var K = Math.abs(E - 90) < 1e-6 || Math.abs(E - 270) < 1e-6, L = Math.abs(E - 180) < 1e-6 || E < 1e-6;
var M = d(z), N = I([z.x + z.w / 2, z.y + z.h / 2]);
if (z.forma === "retangulo" && !K && !L) {
var O = [[z.x, z.y], [z.x + z.w, z.y], [z.x + z.w, z.y + z.h], [z.x, z.y + z.h]].map(I);
var P = c().criar("polilinha", { pts: O, fechada: true, esp: z.esp, cor: z.cor, trac: z.trac, preench: z.preench });
if (z.fixa) P.fixa = true; if (z.grp) P.grp = z.grp; return P;
}
if (K && (z.forma === "retangulo" || z.forma === "nuvem")) { M.w = z.h; M.h = z.w; }
if (z.forma === "norte") M.rot = (z.rot || 0) - E;
return h(j(M, N[0], N[1]));
}
function m(z, A, B, C) {
var D = A === "v" ? function (G) { return [G[0], e(2 * C - G[1])]; } : function (G) { return [e(2 * B - G[0]), G[1]]; };
var E = k(z, D, function (G) { return A === "v" ? -G : 180 - G; }); if (E) return E;
var F = D([z.x + z.w / 2, z.y + z.h / 2]);
return h(j(z, F[0], F[1]));
}
function n(z, A, B) {
var C = B || g(z);
return z.map(function (D) {
if (D.fixa) return d(D);
var E = D.x, F = D.y;
if (A === "esquerda") E = C.x; else if (A === "centro") E = C.x + (C.w - D.w) / 2; else if (A === "direita") E = C.x + C.w - D.w;
else if (A === "topo") F = C.y; else if (A === "meio") F = C.y + (C.h - D.h) / 2; else if (A === "base") F = C.y + C.h - D.h;
return i(D, E - D.x, F - D.y);
});
}
function o(z, A) {
var B = z.map(d); if (z.length < 3) return B;
var C = A === "v" ? "y" : "x", D = A === "v" ? "h" : "w";
var E = z.map(function (K, L) { return L; }).sort(function (K, L) { return z[K][C] + z[K][D] / 2 - (z[L][C] + z[L][D] / 2); });
var F = z[E[0]][C], G = z[E[E.length - 1]][C] + z[E[E.length - 1]][D], H = z.reduce(function (K, L) { return K + (L[D] || 0); }, 0);
var I = (G - F - H) / (z.length - 1), J = F;
E.forEach(function (K) { var L = z[K]; if (!L.fixa) B[K] = i(L, C === "x" ? J - L.x : 0, C === "y" ? J - L.y : 0); J += (L[D] || 0) + I; });
return B;
}
var p = 400;
function q(z, A, B, C, D, E) {
A = Math.max(1, Math.round(A) || 1); B = Math.max(1, Math.round(B) || 1);
if (A * B - 1 < 1 || (A * B - 1) * z.length > p) return [];
var F = [], G = 0;
for (var H = 0; H < B; H++) for (var I = 0; I < A; I++) {
if (!I && !H) continue;
G++;
z.forEach(function (J) {
var K = i(J, I * C, H * D); delete K.fixa;
if (K.grp) K.grp = String(E || "g") + "-" + G + "-" + K.grp.slice(-8);
F.push(K);
});
}
return F;
}
function r(z, A) {
var B = z[A]; if (!B) return [];
if (!B.grp) return [A];
var C = []; z.forEach(function (D, E) { if (D.grp === B.grp) C.push(E); }); return C;
}
function s(z, A, B) { return z.map(function (C, D) { var E = d(C); if (A.indexOf(D) >= 0) E.grp = B; return E; }); }
function t(z, A) { return z.map(function (B, C) { var D = d(B); if (A.indexOf(C) >= 0) delete D.grp; return D; }); }
function u(z, A, B) {
var C = [], D = [];
z.forEach(function (G, H) { (A.indexOf(H) >= 0 ? C : D).push(G); });
var E = B === "tras" ? C.concat(D) : D.concat(C), F = B === "tras" ? 0 : D.length;
return { blocos: E, ixs: C.map(function (G, H) { return F + H; }) };
}
function v(z, A, B, C, D, E) {
var F = Math.min(A, C), G = Math.max(A, C), H = Math.min(B, D), I = Math.max(B, D), J = [];
z.forEach(function (K, L) {
var M = f(K);
var N = M.x >= F - 0.01 && M.x + M.w <= G + 0.01 && M.y >= H - 0.01 && M.y + M.h <= I + 0.01;
var O = !(M.x > G || M.x + M.w < F || M.y > I || M.y + M.h < H);
if (E ? O : N) J.push(L);
});
return J;
}
function w(z, A, B) {
var C = B === "y" ? "y" : "x", D = C === "y" ? "h" : "w", E = -1, F, G = 0, H = 0;
function I(M) { var N = z[M], O = A[M]; return !!(N && N.tipo === "viewport" && O && N.escala > 0 && !N.rot); }
for (F = 0; F < z.length && E < 0; F++) if (I(F)) E = F;
if (E < 0) return { blocos: z.slice(), movidos: 0, fora: z.length, ref: -1 };
var J = z[E], K = A[E];
var L = z.map(function (M, N) {
if (N === E || !M || M.tipo !== "viewport") return M;
if (!I(N) || M.fixa) { H++; return M; }
var O = A[N], P = Math.max(K[C], O[C]), Q = Math.min(K[C] + K[D], O[C] + O[D]), R = Q > P ? (P + Q) / 2 : K[C] + K[D] / 2;
var S = J[C] + (R - K[C]) * 1000 / J.escala, T = JSON.parse(JSON.stringify(M));
T[C] = Math.round((S - (R - O[C]) * 1000 / M.escala) * 10) / 10; G++;
return T;
});
return { blocos: L, movidos: G, fora: H, ref: E };
}
function x(z, A, B, C) {
var D = 3, E = 5, F = (z || []).map(function (M) { return { x: +M.x || 0, y: +M.y || 0, w: +M.w || 0, h: (+M.h || 0) + (M.tipo === "viewport" && M.mostrarTitulo !== false ? 12 : 0) }; });
for (var G = A.y + D; G + C <= A.y + A.h - D + 0.001; G += E) {
for (var H = A.x + D; H + B <= A.x + A.w - D + 0.001; H += E) {
var I = false;
for (var J = 0; J < F.length && !I; J++) { var K = F[J]; I = H < K.x + K.w + D && H + B + D > K.x && G < K.y + K.h + D && G + C + D > K.y; }
if (!I) return { x: Math.round(H * 10) / 10, y: Math.round(G * 10) / 10, livre: true };
}
}
var L = F.length % 6;
return { x: Math.round((A.x + 8 + 6 * L) * 10) / 10, y: Math.round((A.y + 8 + 6 * L) * 10) / 10, livre: false };
}
var y = { lugarLivre: x, alinharModelo: w, caixaSel: g, mover: i, girar: l, espelhar: m, alinhar: n, distribuir: o, repetir: q, TETO_COPIAS: p, grupoDe: r, agrupar: s, desagrupar: t, ordem: u, naJanela: v };
a.FolhaEditar = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
