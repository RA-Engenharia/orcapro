/*RA:ae7619776ade92f61d863d64dd472b74:cacb9ee98735452b749926fb2219c92e*/
(function (a) {
"use strict";
function b(u) { return Array.isArray(u) ? u : []; }
function c(u, v) { u = +u; return isFinite(u) ? u : v; }
function d(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { return null; } } return null; }
function e() { return d("ArqDesenho", "./arqdesenho.js"); }
var f = {
pilarEmbutido: 0.06,
juntaIso: 0.35,
capaIso: 0.05,
emendaIso: 0.05
};
function g(u, v) {
var w = false;
for (var x = 0, y = v.length - 1; x < v.length; y = x++) {
var z = v[x], A = v[y];
if ((z[1] > u[1]) !== (A[1] > u[1]) && u[0] < (A[0] - z[0]) * (u[1] - z[1]) / (A[1] - z[1]) + z[0]) w = !w;
}
return w;
}
function h(u, v, w) {
var x = w[0] - v[0], y = w[1] - v[1], z = x * x + y * y, A = z > 0 ? Math.max(0, Math.min(1, ((u[0] - v[0]) * x + (u[1] - v[1]) * y) / z)) : 0, B = u[0] - v[0] - x * A, C = u[1] - v[1] - y * A;
return Math.sqrt(B * B + C * C);
}
function i(u, v) { if (g(u, v)) return 0; var w = Infinity; for (var x = 0; x < v.length; x++) w = Math.min(w, h(u, v[x], v[(x + 1) % v.length])); return w; }
function j(u, v) {
var w = b(u), x = b(v); if (w.length < 3 || !x.length) return false;
var y = [], z = 0, A = 0;
w.forEach(function (B, C) { var D = w[(C + 1) % w.length]; z += B[0] / w.length; A += B[1] / w.length; [0, 0.25, 0.5, 0.75].forEach(function (E) { y.push([B[0] + (D[0] - B[0]) * E, B[1] + (D[1] - B[1]) * E]); }); });
y.push([z, A]);
return y.every(function (B, C) { var D = C === y.length - 1 ? 1e-6 : f.pilarEmbutido; return x.some(function (E) { return i(B, E.pts) <= D; }); });
}
function k(u, v, w, x, y) {
var z = e(), A = b(u).filter(function (F) { return F && b(F.pts).length >= 3; }), B = [];
if (z && z.emendarParedes) A = z.emendarParedes(A);
var C = A;
if (z && z.cortarParedesNosVaos && b(w).length) A = z.cortarParedesNosVaos(A, w, B);
var D = b(v).filter(function (F) { return F && b(F.pts).length >= 3 && !j(F.pts, C); });
var E = [];
A.concat(D).forEach(function (F) { var G = x && y ? y(F.pts, x) : F.pts; if (G && G.length >= 3) E.push(G); });
return { polys: E, cortados: B, pilaresEmbutidos: b(v).length - D.length };
}
function l(u, v) {
var w = b(u).filter(function (D) { return D && D.length >= 3; }), x = [], y = 1e-9, z = {};
var A = w.map(function (D) { var E = D.map(function (G) { return G[0]; }), F = D.map(function (G) { return G[1]; }); return [Math.min.apply(null, E), Math.min.apply(null, F), Math.max.apply(null, E), Math.max.apply(null, F)]; });
function B(D, E) { var F = false; for (var G = 0, H = E.length - 1; G < E.length; H = G++) { var I = E[G], J = E[H]; if ((I[1] > D[1]) !== (J[1] > D[1]) && D[0] < (J[0] - I[0]) * (D[1] - I[1]) / (J[1] - I[1]) + I[0]) F = !F; } return F; }
function C(D, E) { if (!v) return false; var F = 1e-6; return (Math.abs(D[0] - v.x0) < F && Math.abs(E[0] - v.x0) < F) || (Math.abs(D[0] - v.x1) < F && Math.abs(E[0] - v.x1) < F) || (Math.abs(D[1] - v.z0) < F && Math.abs(E[1] - v.z0) < F) || (Math.abs(D[1] - v.z1) < F && Math.abs(E[1] - v.z1) < F); }
w.forEach(function (D, E) {
var F = []; for (var G = 0; G < w.length; G++) if (G !== E && A[G][0] <= A[E][2] + y && A[G][2] >= A[E][0] - y && A[G][1] <= A[E][3] + y && A[G][3] >= A[E][1] - y) F.push(G);
for (var H = 0; H < D.length; H++) {
var I = D[H], J = D[(H + 1) % D.length], K = J[0] - I[0], L = J[1] - I[1], M = [0, 1];
if (K * K + L * L < 1e-12 || C(I, J)) continue;
F.forEach(function (Y) { var Z = w[Y]; for (var _ = 0; _ < Z.length; _++) { var $ = Z[_], aa = Z[(_ + 1) % Z.length], ba = aa[0] - $[0], ca = aa[1] - $[1], da = K * ca - L * ba; if (Math.abs(da) < 1e-12) continue; var ea = (($[0] - I[0]) * ca - ($[1] - I[1]) * ba) / da, fa = (($[0] - I[0]) * L - ($[1] - I[1]) * K) / da; if (ea > y && ea < 1 - y && fa >= -y && fa <= 1 + y) M.push(ea); } });
M.sort(function (Y, Z) { return Y - Z; });
for (var N = 0; N + 1 < M.length; N++) {
if (M[N + 1] - M[N] < 1e-7) continue;
var O = (M[N] + M[N + 1]) / 2, P = [I[0] + K * O, I[1] + L * O], Q = Math.sqrt(K * K + L * L), R = 1e-5, S = -L / Q * R, T = K / Q * R;
var U = function (Y) { return B(Y, D) || F.some(function (Z) { return B(Y, w[Z]); }); };
if (U([P[0] + S, P[1] + T]) === U([P[0] - S, P[1] - T])) continue;
var V = [I[0] + K * M[N], I[1] + L * M[N]], W = [I[0] + K * M[N + 1], I[1] + L * M[N + 1]], X = [V, W].map(function (Y) { return Math.round(Y[0] * 1e4) + "," + Math.round(Y[1] * 1e4); }).sort().join("|");
if (z[X]) continue; z[X] = 1;
x.push([V, W]);
}
}
});
return x;
}
function m(u, v) {
var w = {}, x = []; b(v).forEach(function (y) { w[y.id] = y; });
b(u).forEach(function (y) {
var z = w[y.parede]; if (!z || !(c(y.largura, 0) > 0)) return;
var A = c(y.rotY, c(z.rotY, 0)), B = Math.cos(A), C = Math.sin(A), D = y.largura / 2, E = c(z.espessura, 0.15) / 2;
function F(I, J) { return [y.x + B * I + C * J, y.z - C * I + B * J]; }
if (y.tipo === "janela" || /correr/i.test(String(y.famId || ""))) { x.push([F(-D, -E / 3), F(D, -E / 3)], [F(-D, E / 3), F(D, E / 3)]); return; }
var G = y.abreFora ? 1 : -1, H = y.maoDireita ? 1 : -1; x.push([F(H * D, 0), F(H * D, G * y.largura)]);
});
return x;
}
function n(u) { var v = u.map(function (x) { return x[0]; }), w = u.map(function (x) { return x[1]; }); return { x0: Math.min.apply(null, v), x1: Math.max.apply(null, v), z0: Math.min.apply(null, w), z1: Math.max.apply(null, w) }; }
function o(u) { var v = n(u.pl); return u.pl.length === 4 && u.pl.every(function (w) { return (Math.abs(w[0] - v.x0) < 2e-3 || Math.abs(w[0] - v.x1) < 2e-3) && (Math.abs(w[1] - v.z0) < 2e-3 || Math.abs(w[1] - v.z1) < 2e-3); }); }
function p(u, v) { var w = {}; Object.keys(u).forEach(function (x) { w[x] = u[x]; }); w.pl = v; return w; }
function q(u, v, w) {
return b(u).map(function (x) {
if (!x || !x.lado || !o(x)) return x;
var y = n(x.pl), z = x.lado.charAt(0) === "x", A = z ? "z0" : "x0", B = z ? "z1" : "x1", C = z ? y.x0 : y.z0, D = z ? y.x1 : y.z1, E = false;
b(v).forEach(function (F) {
var G = z ? F.z : F.x, H = z ? F.x : F.z, I = c(F.de, 0.05) / 2 + f.capaIso;
if (H < C - 0.02 || H > D + 0.02 || !w(F.x, F.z)) return;
if (G + I > y[B] && G - y[B] <= f.juntaIso) { y[B] = G + I; E = true; } else if (G - I < y[A] && y[A] - G <= f.juntaIso) { y[A] = G - I; E = true; }
});
return E ? p(x, [[y.x0, y.z0], [y.x1, y.z0], [y.x1, y.z1], [y.x0, y.z1]]) : x;
});
}
function r(u, v, w) { return b(u).some(function (x) { if (!x || !x.lado) return false; var y = n(x.pl); return x.lado === "x0" ? v < y.x0 : x.lado === "x1" ? v > y.x1 : x.lado === "z0" ? w < y.z0 : w > y.z1; }); }
function s(u) {
var v = [], w = {}, x = [];
b(u).forEach(function (U) { if (U && U.lado && o(U)) (w[U.lado] = w[U.lado] || []).push({ w: U, b: n(U.pl) }); else if (U) v.push(U); });
Object.keys(w).forEach(function (U) {
var V = U.charAt(0) === "x", W = V ? "z0" : "x0", X = V ? "z1" : "x1", Y = V ? "x0" : "z0", Z = V ? "x1" : "z1", _ = w[U].sort(function (aa, ba) { return aa.b[W] - ba.b[W]; }), $ = [];
_.forEach(function (aa) {
var ba = $[$.length - 1];
if (ba && aa.b[W] - ba.b[X] <= f.emendaIso && Math.abs(aa.b[Y] - ba.b[Y]) < 0.03 && Math.abs(aa.b[Z] - ba.b[Z]) < 0.03 && Math.abs(aa.w.y0 - ba.w.y0) < 0.02 && Math.abs(aa.w.y1 - ba.w.y1) < 0.02) { ba.b[X] = Math.max(ba.b[X], aa.b[X]); return; }
$.push(aa);
});
w[U] = $;
});
function y(U) { return [[U.x0, U.z0], [U.x1, U.z0], [U.x1, U.z1], [U.x0, U.z1]]; }
var z = w.x0 ? "x0" : w.x1 ? "x1" : null, A = w.z0 ? "z0" : w.z1 ? "z1" : null, B = [];
if (z && A) {
var C = null, D = null, E = A === "z0", F = z === "x0";
w[z].forEach(function (U) { if (!C || (E ? U.b.z0 < C.b.z0 : U.b.z1 > C.b.z1)) C = U; });
w[A].forEach(function (U) { if (!D || (F ? U.b.x0 < D.b.x0 : U.b.x1 > D.b.x1)) D = U; });
var G = C.b, H = D.b, I = F ? G.x0 : G.x1, J = F ? G.x1 : G.x0, K = E ? H.z0 : H.z1, L = E ? H.z1 : H.z0;
var M = E ? G.z0 - L : L - G.z1, N = F ? H.x0 - J : J - H.x1, O = E ? G.z1 - L : L - G.z0, P = F ? H.x1 - J : J - H.x0;
if (M <= f.juntaIso && N <= f.juntaIso && O > 0.05 && P > 0.05) {
var Q = E ? G.z1 : G.z0, R = F ? H.x1 : H.x0;
var S = p(C.w, [[I, K], [J, L], [J, Q], [I, Q]]), T = p(D.w, [[I, K], [J, L], [R, L], [R, K]]);
S.junta = T.junta = 0; B = [C, D]; x.push(S, T);
}
}
Object.keys(w).forEach(function (U) { w[U].forEach(function (V) { if (B.indexOf(V) < 0) x.push(p(V.w, y(V.b))); }); });
return v.concat(x);
}
var t = { VERSAO: 1, K: f, embutido: j, poligonos: k, contornoUniao: l, riscosDosVaos: m, quinaIso: s, cobrirTubos: q, porFora: r, dentro: g, distPol: i };
a.HidParedes = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
