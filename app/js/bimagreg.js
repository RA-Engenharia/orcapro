/*RA:62b5f603a36545d2a7c2a35b27b86977:d888d76d6d70a010024f9dbf76d77baf*/
(function (a) {
"use strict";
function b(u) { var v = +u; return isFinite(v) ? v : 0; }
function c(u) { if (typeof u === "string" && u !== "" && !isFinite(+u)) return u; return b(u); }
function d(u, v) {
var w = u || [1, 1, 1, 1];
return (b(w[0]) * 255 | 0) + "_" + (b(w[1]) * 255 | 0) + "_" + (b(w[2]) * 255 | 0) + "_" + b(w[3]).toFixed(2) + (v ? "|" + String(v) : "");
}
function e(u) {
return !!u && u.length >= 16 && u[0] === 1 && u[1] === 0 && u[2] === 0 && u[3] === 0 && u[4] === 0 && u[5] === 1 && u[6] === 0 && u[7] === 0 &&
u[8] === 0 && u[9] === 0 && u[10] === 1 && u[11] === 0 && u[12] === 0 && u[13] === 0 && u[14] === 0 && u[15] === 1;
}
function f(u, v, w, x, y) {
var z = u[3] * v + u[7] * w + u[11] * x + u[15];
if (!z) z = 1;
y[0] = (u[0] * v + u[4] * w + u[8] * x + u[12]) / z;
y[1] = (u[1] * v + u[5] * w + u[9] * x + u[13]) / z;
y[2] = (u[2] * v + u[6] * w + u[10] * x + u[14]) / z;
return y;
}
function g(u, v, w, x, y) {
y[0] = u[0] * v + u[4] * w + u[8] * x;
y[1] = u[1] * v + u[5] * w + u[9] * x;
y[2] = u[2] * v + u[6] * w + u[10] * x;
var z = Math.sqrt(y[0] * y[0] + y[1] * y[1] + y[2] * y[2]);
if (z > 1e-12) { y[0] /= z; y[1] /= z; y[2] /= z; }
return y;
}
function h(u, v) {
u = u || {}; v = v || {};
var w = u.instancias || [];
var x = u.geometrias || {};
var y = {}, z = [];
for (var A = 0; A < w.length; A++) {
var B = w[A];
var C = x[String(B.g)];
if (!C || !C.idx || !C.idx.length) continue;
var D = d(B.cor, B.tx);
if (!y[D]) {
y[D] = { chave: D, cor: [b(B.cor[0]), b(B.cor[1]), b(B.cor[2]), b(B.cor[3])],
membros: [], nVert: 0, nIdx: 0 };
if (B.tx) { y[D].tx = String(B.tx); y[D].tex = B.tex || null; }
z.push(D);
}
var E = y[D];
E.membros.push({ e: c(B.e), g: String(B.g), m: B.m, ref: B.ref });
E.nVert += C.pos.length / 3;
E.nIdx += C.idx.length;
}
z.sort();
var F = z.map(function (I) { return y[I]; });
var G = 0;
for (var H = 0; H < w.length; H++) if (x[String(w[H].g)]) G++;
return {
buckets: F,
resumo: {
malhasHoje: G,
malhasDepois: F.length,
materiais: F.length,
vertices: F.reduce(function (I, J) { return I + J.nVert; }, 0),
triangulos: F.reduce(function (I, J) { return I + J.nIdx / 3; }, 0)
}
};
}
function i(u) {
if (!u.length) return 0;
u.sort(function (w, x) { return w - x; });
var v = u.length >> 1;
return u.length % 2 ? u[v] : (u[v - 1] + u[v]) / 2;
}
function j(u, v) {
if (Array.isArray(v) && v.length === 3) return [b(v[0]), b(v[1]), b(v[2])];
var w = [], x = [], y = [];
(u.buckets || []).forEach(function (z) {
z.membros.forEach(function (A) {
var B = A.m; if (!B || B.length < 16) return;
var C = +B[12], D = +B[13], E = +B[14];
if (!isFinite(C) || !isFinite(D) || !isFinite(E)) return;
w.push(C); x.push(D); y.push(E);
});
});
if (!w.length) return [0, 0, 0];
return [i(w), i(x), i(y)];
}
function k(u, v, w) {
var x = w || [0, 0, 0];
var y = new Float32Array(u.nVert * 3);
var z = new Float32Array(u.nVert * 3);
var A = new Uint32Array(u.nIdx);
var B = [];
var C = 0, D = 0, E = 0;
var F = [0, 0, 0], G = [0, 0, 0];
for (var H = 0; H < u.membros.length; H++) {
var I = u.membros[H];
var J = v[I.g];
if (!J) continue;
var K = J.pos.length / 3, L = J.idx.length;
var M = I.m;
if (e(M)) {
for (var N = 0, O = K * 3; N < O; N += 3) {
y[C + N] = J.pos[N] - x[0]; y[C + N + 1] = J.pos[N + 1] - x[1]; y[C + N + 2] = J.pos[N + 2] - x[2];
var P = J.nor[N], Q = J.nor[N + 1], R = J.nor[N + 2], S = Math.sqrt(P * P + Q * Q + R * R);
if (S > 1e-12) { P /= S; Q /= S; R /= S; }
z[C + N] = P; z[C + N + 1] = Q; z[C + N + 2] = R;
}
C += K * 3;
} else for (var T = 0; T < K; T++) {
f(M, J.pos[T * 3], J.pos[T * 3 + 1], J.pos[T * 3 + 2], F);
y[C] = F[0] - x[0]; y[C + 1] = F[1] - x[1]; y[C + 2] = F[2] - x[2];
g(M, J.nor[T * 3], J.nor[T * 3 + 1], J.nor[T * 3 + 2], G);
z[C] = G[0]; z[C + 1] = G[1]; z[C + 2] = G[2];
C += 3;
}
for (var U = 0; U < L; U++) A[D + U] = J.idx[U] + E;
B.push({ e: I.e, iniTri: D / 3, nTri: L / 3, iniVert: E, nVert: K, ref: I.ref });
D += L; E += K;
}
return { pos: y, nor: z, idx: A, faixas: B, origem: [x[0], x[1], x[2]], chave: u.chave, cor: u.cor };
}
function l(u, v) {
if (!u || !u.length) return null;
var w = b(v), x = 0, y = u.length - 1;
while (x <= y) {
var z = (x + y) >> 1, A = u[z];
if (w < A.iniTri) y = z - 1;
else if (w >= A.iniTri + A.nTri) x = z + 1;
else return A.e;
}
return null;
}
function m(u, v) {
var w = c(v);
for (var x = 0; x < (u || []).length; x++) if (u[x].e === w) return u[x];
return null;
}
function n(u, v) {
var w = c(v), x = [];
for (var y = 0; y < (u || []).length; y++) if (u[y].e === w) x.push(u[y]);
return x;
}
function o(u, v, w, x) {
var y = w || {};
var z = true, A = 0;
for (var B = 0; B < u.length && z; B++) {
var C = u[B];
if (y[C.e] || y["#" + B] || C.iniTri * 3 !== A) z = false;
else A += C.nTri * 3;
}
if (z && A === v.length) return { idx: v, nIdx: A };
var D = x && x !== v && x.length >= v.length ? x : new Uint32Array(v.length);
var E = 0;
for (var F = 0; F < u.length; F++) {
var G = u[F];
if (y[G.e] || y["#" + F]) continue;
var H = G.iniTri * 3, I = H + G.nTri * 3;
for (var J = H; J < I; J++) D[E++] = v[J];
}
return { idx: D, nIdx: E };
}
function p(u, v, w, x) {
var y = n(v, w), z = 0;
for (var A = 0; A < y.length; A++) {
var B = y[A], C = B.iniVert * 3, D = C + B.nVert * 3;
for (var E = C; E < D; E += 3) { u[E] = x[0]; u[E + 1] = x[1]; u[E + 2] = x[2]; z++; }
}
return z;
}
var q = 6;
function r(u) { return u && u.tex && u.tex.slug ? q : 1; }
function s(u, v) {
var w = new Float32Array(v * 3), x = u.cor[0], y = u.cor[1], z = u.cor[2];
for (var A = 0; A < w.length; A += 3) { w[A] = x; w[A + 1] = y; w[A + 2] = z; }
return w;
}
var t = {
chaveMaterial: d,
planejar: h,
origemDe: j,
construir: k,
elementoNoTriangulo: l,
faixaDoElemento: m,
faixasDoElemento: n,
indicesVisiveis: o,
pintar: p,
coresIniciais: s, COR_TETO: q, ganhoDaCor: r,
_pontoPorMatriz: f,
_normalPorMatriz: g
};
a.BimAgreg = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
