/*RA:289606f89e81942d1dc3a0132f794d31:2bc5ded65a890c7cb72aca915d2d1fa3*/
(function (a) {
"use strict";
function b(A) { var B = +A; return isFinite(B) ? B : 0; }
function c(A) { if (typeof A === "string" && A !== "" && !isFinite(+A)) return A; return b(A); }
function d(A, B) {
var C = A || [1, 1, 1, 1];
return (b(C[0]) * 255 | 0) + "_" + (b(C[1]) * 255 | 0) + "_" + (b(C[2]) * 255 | 0) + "_" + b(C[3]).toFixed(2) + (B ? "|" + String(B) : "");
}
function e(A) {
return !!A && A.length >= 16 && A[0] === 1 && A[1] === 0 && A[2] === 0 && A[3] === 0 && A[4] === 0 && A[5] === 1 && A[6] === 0 && A[7] === 0 &&
A[8] === 0 && A[9] === 0 && A[10] === 1 && A[11] === 0 && A[12] === 0 && A[13] === 0 && A[14] === 0 && A[15] === 1;
}
function f(A, B, C, D, E) {
var F = A[3] * B + A[7] * C + A[11] * D + A[15];
if (!F) F = 1;
E[0] = (A[0] * B + A[4] * C + A[8] * D + A[12]) / F;
E[1] = (A[1] * B + A[5] * C + A[9] * D + A[13]) / F;
E[2] = (A[2] * B + A[6] * C + A[10] * D + A[14]) / F;
return E;
}
function g(A, B, C, D, E) {
E[0] = A[0] * B + A[4] * C + A[8] * D;
E[1] = A[1] * B + A[5] * C + A[9] * D;
E[2] = A[2] * B + A[6] * C + A[10] * D;
var F = Math.sqrt(E[0] * E[0] + E[1] * E[1] + E[2] * E[2]);
if (F > 1e-12) { E[0] /= F; E[1] /= F; E[2] /= F; }
return E;
}
function h(A, B) {
A = A || {}; B = B || {};
var C = A.instancias || [];
var D = A.geometrias || {};
var E = {}, F = [];
for (var G = 0; G < C.length; G++) {
var H = C[G];
var I = D[String(H.g)];
if (!I || !I.idx || !I.idx.length) continue;
var J = d(H.cor, H.tx);
if (!E[J]) {
E[J] = { chave: J, cor: [b(H.cor[0]), b(H.cor[1]), b(H.cor[2]), b(H.cor[3])],
membros: [], nVert: 0, nIdx: 0 };
if (H.tx) { E[J].tx = String(H.tx); E[J].tex = H.tex || null; }
F.push(J);
}
var K = E[J];
K.membros.push({ e: c(H.e), g: String(H.g), m: H.m, ref: H.ref, c: H.c, s: H.s });
K.nVert += I.pos.length / 3;
K.nIdx += I.idx.length;
}
F.sort();
var L = F.map(function (O) { return E[O]; });
var M = 0;
for (var N = 0; N < C.length; N++) if (D[String(C[N].g)]) M++;
return {
buckets: L,
resumo: {
malhasHoje: M,
malhasDepois: L.length,
materiais: L.length,
vertices: L.reduce(function (O, P) { return O + P.nVert; }, 0),
triangulos: L.reduce(function (O, P) { return O + P.nIdx / 3; }, 0)
}
};
}
var i = { ligada: true, teto: 30000, lado: 12 };
function j(A, B, C) {
var D = C || i, E = [];
(A || []).forEach(function (F) {
if (!i.ligada || F.nVert <= D.teto || (F.cor && b(F.cor[3]) < 1)) { F.fatia = F.chave + "@"; E.push(F); return; }
var G = {}, H = [];
F.membros.forEach(function (I) {
var J = I.c || [I.m[12], I.m[13], I.m[14]], K = Math.floor(b(J[0]) / D.lado) + "," + Math.floor(b(J[1]) / D.lado) + "," + Math.floor(b(J[2]) / D.lado);
var L = G[K];
if (!L) { L = G[K] = {}; for (var M in F) L[M] = F[M]; L.membros = []; L.nVert = 0; L.nIdx = 0; L.fatia = F.chave + "@" + K; H.push(K); }
L.membros.push(I); L.nVert += B[I.g].pos.length / 3; L.nIdx += B[I.g].idx.length;
});
H.sort(); H.forEach(function (I) { E.push(G[I]); });
});
return E;
}
function k(A, B) {
if (A === B) return true;
if (!A || !B || A.length !== B.length) return false;
for (var C = 0; C < A.length; C++) if (A[C] !== B[C]) return false;
return true;
}
var l = ["pos", "nor", "idx", "uv", "esc", "pano"];
function m(A, B, C) {
return { o: C.slice(), l: A.membros.map(function (D) { var E = new Float64Array(16); for (var F = 0; F < 16; F++) E[F] = D.m[F]; return { m: E, g: B[D.g], s: D.s || "" }; }) };
}
function n(A, B, C, D) {
if (!A || A.l.length !== B.membros.length || !k(A.o, D)) return false;
for (var E = 0; E < A.l.length; E++) {
var F = A.l[E], G = B.membros[E], H = C[G.g], I = F.g;
if (F.s !== (G.s || "") || (H.v || 0) !== (I.v || 0) || !k(F.m, G.m)) return false;
for (var J = 0; J < l.length; J++) { var K = l[J]; if ((H[K] || I[K]) && !k(H[K] || null, I[K] || null)) return false; }
}
return true;
}
function o(A) {
if (!A.length) return 0;
A.sort(function (C, D) { return C - D; });
var B = A.length >> 1;
return A.length % 2 ? A[B] : (A[B - 1] + A[B]) / 2;
}
function p(A, B) {
if (Array.isArray(B) && B.length === 3) return [b(B[0]), b(B[1]), b(B[2])];
var C = [], D = [], E = [];
(A.buckets || []).forEach(function (F) {
F.membros.forEach(function (G) {
var H = G.m; if (!H || H.length < 16) return;
var I = +H[12], J = +H[13], K = +H[14];
if (!isFinite(I) || !isFinite(J) || !isFinite(K)) return;
C.push(I); D.push(J); E.push(K);
});
});
if (!C.length) return [0, 0, 0];
return [o(C), o(D), o(E)];
}
function q(A, B, C) {
var D = C || [0, 0, 0];
var E = new Float32Array(A.nVert * 3);
var F = new Float32Array(A.nVert * 3);
var G = new Uint32Array(A.nIdx);
var H = [];
var I = 0, J = 0, K = 0;
var L = [0, 0, 0], M = [0, 0, 0];
for (var N = 0; N < A.membros.length; N++) {
var O = A.membros[N];
var P = B[O.g];
if (!P) continue;
var Q = P.pos.length / 3, R = P.idx.length;
var S = O.m;
if (e(S)) {
for (var T = 0, U = Q * 3; T < U; T += 3) {
E[I + T] = P.pos[T] - D[0]; E[I + T + 1] = P.pos[T + 1] - D[1]; E[I + T + 2] = P.pos[T + 2] - D[2];
var V = P.nor[T], W = P.nor[T + 1], X = P.nor[T + 2], Y = Math.sqrt(V * V + W * W + X * X);
if (Y > 1e-12) { V /= Y; W /= Y; X /= Y; }
F[I + T] = V; F[I + T + 1] = W; F[I + T + 2] = X;
}
I += Q * 3;
} else for (var Z = 0; Z < Q; Z++) {
f(S, P.pos[Z * 3], P.pos[Z * 3 + 1], P.pos[Z * 3 + 2], L);
E[I] = L[0] - D[0]; E[I + 1] = L[1] - D[1]; E[I + 2] = L[2] - D[2];
g(S, P.nor[Z * 3], P.nor[Z * 3 + 1], P.nor[Z * 3 + 2], M);
F[I] = M[0]; F[I + 1] = M[1]; F[I + 2] = M[2];
I += 3;
}
for (var _ = 0; _ < R; _++) G[J + _] = P.idx[_] + K;
H.push({ e: O.e, iniTri: J / 3, nTri: R / 3, iniVert: K, nVert: Q, ref: O.ref });
J += R; K += Q;
}
return { pos: E, nor: F, idx: G, faixas: H, origem: [D[0], D[1], D[2]], chave: A.chave, cor: A.cor };
}
function r(A, B) {
if (!A || !A.length) return null;
var C = b(B), D = 0, E = A.length - 1;
while (D <= E) {
var F = (D + E) >> 1, G = A[F];
if (C < G.iniTri) E = F - 1;
else if (C >= G.iniTri + G.nTri) D = F + 1;
else return G.e;
}
return null;
}
function s(A, B) {
var C = c(B);
for (var D = 0; D < (A || []).length; D++) if (A[D].e === C) return A[D];
return null;
}
function t(A, B) {
var C = c(B), D = [];
for (var E = 0; E < (A || []).length; E++) if (A[E].e === C) D.push(A[E]);
return D;
}
function u(A, B, C, D) {
var E = C || {};
var F = true, G = 0;
for (var H = 0; H < A.length && F; H++) {
var I = A[H];
if (E[I.e] || E["#" + H] || I.iniTri * 3 !== G) F = false;
else G += I.nTri * 3;
}
if (F && G === B.length) return { idx: B, nIdx: G };
var J = D && D !== B && D.length >= B.length ? D : new Uint32Array(B.length);
var K = 0;
for (var L = 0; L < A.length; L++) {
var M = A[L];
if (E[M.e] || E["#" + L]) continue;
var N = M.iniTri * 3, O = N + M.nTri * 3;
for (var P = N; P < O; P++) J[K++] = B[P];
}
return { idx: J, nIdx: K };
}
function v(A, B, C, D) {
var E = t(B, C), F = 0;
for (var G = 0; G < E.length; G++) {
var H = E[G], I = H.iniVert * 3, J = I + H.nVert * 3;
for (var K = I; K < J; K += 3) { A[K] = D[0]; A[K + 1] = D[1]; A[K + 2] = D[2]; F++; }
}
return F;
}
var w = 6;
function x(A) { return A && A.tex && A.tex.slug ? w : 1; }
function y(A, B) {
var C = new Float32Array(B * 3), D = A.cor[0], E = A.cor[1], F = A.cor[2];
for (var G = 0; G < C.length; G += 3) { C[G] = D; C[G + 1] = E; C[G + 2] = F; }
return C;
}
var z = {
chaveMaterial: d,
planejar: h,
fatiar: j, FATIA: i, receitaDe: m, receitaIgual: n,
origemDe: p,
construir: q,
elementoNoTriangulo: r,
faixaDoElemento: s,
faixasDoElemento: t,
indicesVisiveis: u,
pintar: v,
coresIniciais: y, COR_TETO: w, ganhoDaCor: x,
_pontoPorMatriz: f,
_normalPorMatriz: g
};
a.BimAgreg = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
