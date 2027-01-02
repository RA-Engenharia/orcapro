/*RA:06f89515aadeb103a370138b16a545d1:281d57d8093afe78f51b244cbd046d37*/
(function (a) {
"use strict";
var b = { arq: 1, piso: 1, caderno: 1, exec: 1, cd: 1 };
var c = 1.5;
function d(u) { return Array.isArray(u) ? u : []; }
function e(u, v) { var w = Number(u); return u != null && u !== "" && isFinite(w) ? w : v; }
function f() { if (a.BimAmbiente) return a.BimAmbiente; try { return require("./bimambiente.js"); } catch (u) { return null; } }
function g(u, v, w) { var x = false, y, z, A, B; for (y = 0, z = w.length - 1; y < w.length; z = y++) { A = w[y]; B = w[z]; if ((A[1] > v) !== (B[1] > v) && u < (B[0] - A[0]) * (v - A[1]) / (B[1] - A[1]) + A[0]) x = !x; } return x; }
function h(u) { var v = 0, w, x, y; for (w = 0; w < u.length; w++) { x = u[w]; y = u[(w + 1) % u.length]; v += x[0] * y[1] - y[0] * x[1]; } return Math.abs(v) / 2; }
function i(u) { return d(u).map(function (v) { return Array.isArray(v) ? [+v[0], +v[1]] : [+v.x, +v.z]; }); }
function j(u) {
var v = e(u.comprimento, 0) / 2, w = e(u.espessura, 0) / 2, x = e(u.rotY, 0), y = Math.cos(x), z = Math.sin(x), A = e(u.cx, 0), B = e(u.cz, 0);
return [[-v, -w], [v, -w], [v, w], [-v, w]].map(function (C) { return [A + C[0] * y + C[1] * z, B - C[0] * z + C[1] * y]; });
}
function k(u) {
var v = [];
d(u && u.caixas).forEach(function (w) {
if (!w || w.tipo !== "laje") return; var x = i(w.contorno); if (x.length < 3) x = j(w);
v.push({ pts: x, furos: d(w.furos).map(function (y) { return i(y && y.pts ? y.pts : y); }).filter(function (y) { return y.length >= 3; }), topo: e(w.cy, 0) + e(w.altura, 0) / 2, laje: 1 });
});
d(u && u.volumes).forEach(function (w) {
var x = w && w.receita, y = x && x.plano; if (!x || x.forma !== "extrusao" || !y || !y.o || !y.u || !y.v || d(x.contorno).length < 3 || Math.abs(y.u[1]) > 0.01 || Math.abs(y.v[1]) > 0.01) return;
function z(A) { return [y.o[0] + y.u[0] * A[0] + y.v[0] * A[1], y.o[2] + y.u[2] * A[0] + y.v[2] * A[1]]; }
v.push({ pts: x.contorno.map(z), furos: d(x.furos).map(function (A) { return d(A).map(z); }), topo: y.o[1] + Math.max(0, e(x.altura, 0)) });
});
return v;
}
function l(u, v, w) { return g(v, w, u.pts) && !u.furos.some(function (x) { return g(v, w, x); }); }
function m(u, v) {
var w = [Infinity, Infinity, -Infinity, -Infinity], x = [], y, z, A, B, C = 7;
u.forEach(function (D) { w[0] = Math.min(w[0], D[0]); w[1] = Math.min(w[1], D[1]); w[2] = Math.max(w[2], D[0]); w[3] = Math.max(w[3], D[1]); });
for (y = 0; y < C; y++) for (z = 0; z < C; z++) { A = w[0] + (w[2] - w[0]) * (y + 0.5) / C; B = w[1] + (w[3] - w[1]) * (z + 0.5) / C; if (g(A, B, u) && !d(v).some(function (D) { return g(A, B, D); })) x.push([A, B]); }
return x;
}
var n = null;
function o(u, v, w) {
var x = f(), y = e(v && v.y, NaN), z = v && v.id; if (!x || !x.regioes || !isFinite(y)) return [];
if (!d(w).some(function (L) { return L && e(L.y, y) < y - 1.8; })) return [];
var A = n; if (A && A.caixas === u.caixas && A.n === d(u.caixas).length && A.amb === u.ambientes && A.sep === u.separadores && A.vol === u.volumes && A.id === z && A.y === y) return A.r;
var B = k(u), C = B.filter(function (L) { return L.topo > y - 0.6 && L.topo < y + 0.15; }), D = B.filter(function (L) { return L.topo <= y - 0.6 && L.topo > y - 1.8; }), E = B.filter(function (L) { return L.topo <= y - 1.8; });
var F = d(u.ambientes).filter(function (L) { return L && L.ponto && String(L.nivelId) === String(z); }), G = d(u.caixas).filter(function (L) { return L && (L.tipo === "escada" || L.tipo === "rampa") && Math.abs(e(L.cy, 0) + e(L.altura, 0) / 2 - y) < 1; });
function H(L, M) { return L.some(function (N) { return l(N, M[0], M[1]); }); }
function I(L, M) {
if (h(L) < c) return false;
var N = m(L, M), O = 0, P = 0; if (N.length < 4 || F.some(function (Q) { return g(+Q.ponto.x, +Q.ponto.z, L); }) || G.some(function (Q) { return g(e(Q.cx, 0), e(Q.cz, 0), L); })) return false;
if (d(u.coberturas).some(function (Q) { var R = i(Q && (Q.contorno || Q.pBeiral)); return R.length >= 3 && e(Q.base != null ? Q.base : Q.cy, -Infinity) < y + 0.3 && N.some(function (S) { return g(S[0], S[1], R); }); })) return false;
N.forEach(function (Q) { if (!H(C, Q)) O++; if (H(E, Q)) P++; });
return O >= N.length * 0.9 && P >= N.length * 0.7 && !N.some(function (Q) { return H(D, Q); });
}
var J = [], K = []; if (C.length && E.length) {
try { K = x.regioes(u, z, y + 1.2).regioes; } catch (L) { K = []; }
K.forEach(function (L) { if (I(L.pts, L.furos)) J.push({ pts: L.pts, furos: L.furos, area: L.area }); });
C.forEach(function (L) { if (L.laje) L.furos.forEach(function (M) { if (!J.some(function (N) { return g(M[0][0] * 0.999 + M[2][0] * 0.001, M[0][1] * 0.999 + M[2][1] * 0.001, N.pts); }) && I(M, [])) J.push({ pts: M, furos: [], area: h(M) }); }); });
}
n = { caixas: u.caixas, n: d(u.caixas).length, amb: u.ambientes, sep: u.separadores, vol: u.volumes, id: z, y: y, r: J };
return J;
}
function p(u, v, w) {
var x = [0, 1], y = v[0] - u[0], z = v[1] - u[1], A = [];
[w.pts].concat(d(w.furos)).forEach(function (F) { F.forEach(function (G, H) { var I = F[(H + 1) % F.length], J = I[0] - G[0], K = I[1] - G[1], L = y * K - z * J; if (Math.abs(L) < 1e-12) return; var M = ((G[0] - u[0]) * K - (G[1] - u[1]) * J) / L, N = ((G[0] - u[0]) * z - (G[1] - u[1]) * y) / L; if (M > 0 && M < 1 && N >= 0 && N <= 1) x.push(M); }); });
x.sort(function (F, G) { return F - G; });
for (var B = 0; B + 1 < x.length; B++) { if (x[B + 1] - x[B] < 1e-9) continue; var C = (x[B] + x[B + 1]) / 2, D = u[0] + y * C, E = u[1] + z * C; if (g(D, E, w.pts) && !d(w.furos).some(function (F) { return g(D, E, F); })) A.push([u[0] + y * x[B], u[1] + z * x[B], u[0] + y * x[B + 1], u[1] + z * x[B + 1]]); }
return A;
}
function q(u) {
var v = [Infinity, Infinity, -Infinity, -Infinity]; u.forEach(function (w) { v[0] = Math.min(v[0], w[0]); v[1] = Math.min(v[1], w[1]); v[2] = Math.max(v[2], w[0]); v[3] = Math.max(v[3], w[1]); });
if (u.length === 4) return u; return [[v[0], v[1]], [v[2], v[1]], [v[2], v[3]], [v[0], v[3]]];
}
function r(u, v, w, x) {
var y = q(u.pts), z = p(y[0], y[2], u).concat(p(y[1], y[3], u)), A = y[0], B = y[2], C = y[1], D = y[3], E = B[0] - A[0], F = B[1] - A[1], G = D[0] - C[0], H = D[1] - C[1], I = E * H - F * G;
var J = Math.abs(I) > 1e-9 ? ((C[0] - A[0]) * H - (C[1] - A[1]) * G) / I : 0.5, K = A[0] + E * J, L = A[1] + F * J;
if (!g(K, L, u.pts)) { z.sort(function (P, Q) { return Math.abs(Q[2] - Q[0]) + Math.abs(Q[3] - Q[1]) - Math.abs(P[2] - P[0]) - Math.abs(P[3] - P[1]); }); if (!z.length) return null; K = (z[0][0] + z[0][2]) / 2; L = (z[0][1] + z[0][3]) / 2; }
if (x && !x(K, L)) [0.3, 0.7, 0.2, 0.8, 0.4, 0.6].some(function (P) { return [[A, B], [C, D]].some(function (Q) { var R = Q[0][0] + (Q[1][0] - Q[0][0]) * P, S = Q[0][1] + (Q[1][1] - Q[0][1]) * P; if (!g(R, S, u.pts) || !x(R, S)) return false; K = R; L = S; return true; }); });
var M = [[K - v, L - w], [K + v, L - w], [K + v, L + w], [K - v, L + w]], N = [], O = v > 0 && w > 0 && M.every(function (P) { return g(P[0], P[1], u.pts); });
z.forEach(function (P) { (O ? p([P[0], P[1]], [P[2], P[3]], { pts: u.pts, furos: d(u.furos).concat([M]) }) : [P]).forEach(function (Q) { N.push(Q); }); });
return { segs: N, x: K, z: L, cabe: O };
}
function s(u, v, w, x, y) { return d(u && u.caixas).some(function (z) { if (!z || z.tipo !== "laje") return false; var A = e(z.cy, 0) + e(z.altura, 0) / 2; if (!(A > x && A < y + 0.02)) return false; var B = i(z.contorno); return g(v, w, B.length < 3 ? j(z) : B); }); }
if (a.BimAmbienteUI && a.BimAmbienteUI.registrarExtra) a.BimAmbienteUI.registrarExtra({ anotarPlanta: function (u, v, w, x, y) { if (!b[x && x.estiloVista]) return; var z = o(v, w.nivel, y); if (z.length) u.vazios = z; } });
var t = { AREA_MIN: c, achar: o, tracado: r, sobreLaje: s };
a.VazioPav = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
