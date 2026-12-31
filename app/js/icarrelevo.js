/*RA:795a4e65ecb39fa32f034ffbb7d25310:7c391f2182f77f1d1d0a79708d4f6a09*/
(function (a) {
"use strict";
var b = { maxPontos: 3000, maxAresta_m: 40 };
function c(s, t) { return Math.sqrt(s * s + t * t); }
var d = { PNEZD: ["p", "n", "e", "z", "d"], PENZD: ["p", "e", "n", "z", "d"], NEZ: ["n", "e", "z"], ENZ: ["e", "n", "z"] };
function e(s) {
var t = String(s == null ? "" : s).trim().replace(/\s/g, "");
if (!t || !/^[+-]?[\d.,]+$/.test(t)) return null;
var u = t.lastIndexOf(","), v = t.lastIndexOf(".");
if (u >= 0 && v >= 0) t = u > v ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
else if (u >= 0) t = (t.match(/,/g) || []).length > 1 ? t.replace(/,/g, "") : t.replace(",", ".");
var w = +t; return isFinite(w) ? w : null;
}
function f(s) {
if (s.indexOf(";") >= 0) return s.split(";");
if (s.indexOf("\t") >= 0) return s.split("\t");
if ((s.match(/,/g) || []).length >= 2) return s.split(",");
return s.trim().split(/\s+/);
}
function g(s) {
var t = s.slice(0, 50).map(f).filter(function (A) { return A.length >= 3; });
if (!t.length) return "PNEZD";
var u = t[0].length, v = u >= 4 ? 1 : 0;
var w = t.map(function (A) { return e(A[v]); }).filter(function (A) { return A != null; }), x = t.map(function (A) { return e(A[v + 1]); }).filter(function (A) { return A != null; });
function y(A) { return A > 6e6 && A < 1e7; } function z(A) { return A > 1e5 && A < 9e5; }
if (w.length && x.length && w.every(z) && x.every(y)) return v ? "PENZD" : "ENZ";
return v ? "PNEZD" : "NEZ";
}
function h(s, t) {
var u = String(s || "").replace(/\r/g, "").split("\n").map(function (A) { return A.trim(); }).filter(function (A) { return A && !/^(#|\/\/)/.test(A); });
var v = d[t] ? t : g(u), w = d[v], x = [], y = 0;
u.forEach(function (A) {
var B = f(A), C = {};
w.forEach(function (G, H) { C[G] = B[H]; });
var D = e(C.n), E = e(C.e), F = e(C.z);
if (D == null || E == null || F == null) { y++; return; }
x.push({ id: C.p != null ? String(C.p).trim().slice(0, 20) : String(x.length + 1), e: E, n: D, z: F, d: C.d != null ? String(C.d).trim().slice(0, 40) : "" });
});
var z = x.length > 0 && x.every(function (A) { return A.e > 1e5 && A.e < 9e5 && A.n > 6e6 && A.n < 1e7; });
return { ok: x.length >= 3, ordem: v, ordemAdivinhada: !d[t], pontos: x, ignoradas: y, pareceUtm: z,
motivo: x.length >= 3 ? "" : "o arquivo não tem 3 pontos legíveis na ordem " + v + " (confira a ordem das colunas)" };
}
function i(s, t) {
t = t || b.maxPontos; if (s.length <= t) return s;
var u = Infinity, v = Infinity, w = -Infinity, x = -Infinity;
s.forEach(function (B) { u = Math.min(u, B.x); v = Math.min(v, B.y); w = Math.max(w, B.x); x = Math.max(x, B.y); });
var y = Math.sqrt((w - u) * (x - v) / t) || 1, z = {}, A = [];
s.forEach(function (B) { var C = Math.floor((B.x - u) / y) + "|" + Math.floor((B.y - v) / y); if (!z[C]) { z[C] = 1; A.push(B); } });
return A;
}
function j(s, t) {
t = t || {};
var u = a.IcarGeo, v = +t.zRef || 0, w = [];
s.forEach(function (x) {
var y = x.e, z = x.n;
if (t.sistema === "utm") {
if (!u || !t.geo || !t.fuso) return;
var A = u.deUtm(x.e, x.n, t.fuso, t.sul !== false), B = u.paraMotor(t.geo, A.lat, A.lon); y = B.x; z = B.y;
}
w.push({ x: Math.round(y * 1000) / 1000, y: Math.round(z * 1000) / 1000, z: Math.round((x.z - v) * 1000) / 1000, id: x.id });
});
return w;
}
function k(s, t, u) {
var v = 2 * (s.x * (t.y - u.y) + t.x * (u.y - s.y) + u.x * (s.y - t.y)); if (Math.abs(v) < 1e-12) return null;
var w = s.x * s.x + s.y * s.y, x = t.x * t.x + t.y * t.y, y = u.x * u.x + u.y * u.y;
var z = (w * (t.y - u.y) + x * (u.y - s.y) + y * (s.y - t.y)) / v, A = (w * (u.x - t.x) + x * (s.x - u.x) + y * (t.x - s.x)) / v;
return { x: z, y: A, r2: (s.x - z) * (s.x - z) + (s.y - A) * (s.y - A) };
}
function l(s, t) {
t = t || {};
var u = t.maxAresta_m != null ? +t.maxAresta_m : b.maxAresta_m;
var v = {}, w = [];
s.forEach(function (Q) { var R = Math.round(Q.x * 100) + "|" + Math.round(Q.y * 100); if (!v[R]) { v[R] = 1; w.push(Q); } });
if (w.length < 3) return { ok: false, motivo: "menos de 3 pontos distintos", pts: w, tris: [] };
var x = Infinity, y = Infinity, z = -Infinity, A = -Infinity;
w.forEach(function (Q) { x = Math.min(x, Q.x); y = Math.min(y, Q.y); z = Math.max(z, Q.x); A = Math.max(A, Q.y); });
var B = z - x, C = A - y, D = Math.max(B, C) || 1, E = (x + z) / 2, F = (y + A) / 2;
var G = w.slice(); G.push({ x: E - 20 * D, y: F - D }, { x: E, y: F + 20 * D }, { x: E + 20 * D, y: F - D });
var H = w.length, I = [{ v: [H, H + 1, H + 2], c: k(G[H], G[H + 1], G[H + 2]) }];
for (var J = 0; J < H; J++) {
var K = G[J], L = [], M = [];
I.forEach(function (Q) { var R = Q.c; if (R && (K.x - R.x) * (K.x - R.x) + (K.y - R.y) * (K.y - R.y) < R.r2 - 1e-9) L.push(Q); else M.push(Q); });
var N = {};
L.forEach(function (Q) { for (var R = 0; R < 3; R++) { var S = Q.v[R], T = Q.v[(R + 1) % 3], U = S < T ? S + "_" + T : T + "_" + S; N[U] = N[U] ? null : [S, T]; } });
I = M;
Object.keys(N).forEach(function (Q) { var R = N[Q]; if (!R) return; var S = k(G[R[0]], G[R[1]], K); if (S) I.push({ v: [R[0], R[1], J], c: S }); });
}
var O = [], P = 0;
I.forEach(function (Q) {
if (Q.v[0] >= H || Q.v[1] >= H || Q.v[2] >= H) return;
var R = w[Q.v[0]], S = w[Q.v[1]], T = w[Q.v[2]];
var U = Math.max(c(R.x - S.x, R.y - S.y), c(S.x - T.x, S.y - T.y), c(T.x - R.x, T.y - R.y));
if (u > 0 && U > u) { P++; return; }
O.push(Q.v);
});
return m(w, O, P);
}
function m(s, t, u) {
var v = Infinity, w = Infinity, x = -Infinity, y = -Infinity, z = Infinity, A = -Infinity, B = 0;
s.forEach(function (G) { v = Math.min(v, G.x); w = Math.min(w, G.y); x = Math.max(x, G.x); y = Math.max(y, G.y); z = Math.min(z, G.z); A = Math.max(A, G.z); });
var C = Math.max(1, Math.round(Math.sqrt(t.length / 2))), D = (x - v) / C || 1, E = (y - w) / C || 1, F = {};
t.forEach(function (G, H) {
var I = s[G[0]], J = s[G[1]], K = s[G[2]];
B += Math.abs((J.x - I.x) * (K.y - I.y) - (K.x - I.x) * (J.y - I.y)) / 2;
var L = Math.floor((Math.min(I.x, J.x, K.x) - v) / D), M = Math.floor((Math.max(I.x, J.x, K.x) - v) / D), N = Math.floor((Math.min(I.y, J.y, K.y) - w) / E), O = Math.floor((Math.max(I.y, J.y, K.y) - w) / E);
for (var P = L; P <= M; P++) for (var Q = N; Q <= O; Q++) { var R = P + "|" + Q; (F[R] = F[R] || []).push(H); }
});
return { ok: t.length > 0, motivo: t.length ? "" : "os pontos não formam triângulo (alinhados ou arestas acima do limite)", pts: s, tris: t, longos: u || 0,
caixa: { x0: v, y0: w, x1: x, y1: y }, zmin: z, zmax: A, area: Math.round(B * 10) / 10, _g: { grade: F, x0: v, y0: w, cx: D, cy: E } };
}
function n(s, t, u) {
if (!s || !s.ok) return null;
var v = s._g, w = v.grade[Math.floor((t - v.x0) / v.cx) + "|" + Math.floor((u - v.y0) / v.cy)];
if (!w) return null;
for (var x = 0; x < w.length; x++) {
var y = s.tris[w[x]], z = s.pts[y[0]], A = s.pts[y[1]], B = s.pts[y[2]];
var C = (A.y - B.y) * (z.x - B.x) + (B.x - A.x) * (z.y - B.y); if (Math.abs(C) < 1e-12) continue;
var D = ((A.y - B.y) * (t - B.x) + (B.x - A.x) * (u - B.y)) / C, E = ((B.y - z.y) * (t - B.x) + (z.x - B.x) * (u - B.y)) / C, F = 1 - D - E;
if (D >= -1e-9 && E >= -1e-9 && F >= -1e-9) return D * z.z + E * A.z + F * B.z;
}
return null;
}
function o(s, t) {
t = +t > 0 ? +t : 1; var u = [];
if (!s || !s.ok) return u;
s.tris.forEach(function (v) {
var w = [s.pts[v[0]], s.pts[v[1]], s.pts[v[2]]], x = Math.min(w[0].z, w[1].z, w[2].z), y = Math.max(w[0].z, w[1].z, w[2].z);
for (var z = Math.ceil(x / t) * t; z <= y; z += t) {
var A = [], B = z + 1e-7;
for (var C = 0; C < 3; C++) {
var D = w[C], E = w[(C + 1) % 3];
if ((D.z - B) * (E.z - B) < 0) { var F = (B - D.z) / (E.z - D.z); A.push([D.x + F * (E.x - D.x), D.y + F * (E.y - D.y)]); }
}
if (A.length >= 2) u.push([A[0][0], A[0][1], A[1][0], A[1][1], Math.round(z * 1000) / 1000]);
}
});
return u;
}
function p(s) {
if (!s || !s.ok) return null;
var t = [], u = [];
s.pts.forEach(function (v) { t.push(v.x, v.y, v.z); });
s.tris.forEach(function (v) { u.push(v[0], v[1], v[2]); });
return { pos: t, idx: u };
}
function q(s, t) {
var u = (t || []).map(function (E) { return { q: E, z: n(s, E.x, E.y) }; });
var v = u.filter(function (E) { return E.z == null; }).length, w = 0, x = 0, y = null;
for (var z = 0; z < u.length; z++) for (var A = z + 1; A < u.length; A++) {
if (u[z].z == null || u[A].z == null) continue;
var B = c(u[z].q.x - u[A].q.x, u[z].q.y - u[A].q.y); if (!(B > 0)) continue;
var C = Math.abs(u[z].z - u[A].z), D = C / B * 100;
if (D > w) { w = D; y = [z, A]; }
x = Math.max(x, C);
}
return { cotas: u.map(function (E) { return E.z == null ? null : Math.round(E.z * 1000) / 1000; }), desnivel: Math.round(x * 1000) / 1000, maxPct: Math.round(w * 100) / 100, par: y, fora: v };
}
var r = { PREMISSAS: b, ORDENS: d, num: e, lerPontos: h, adivinharOrdem: g, rarear: i, paraModelo: j,
triangular: l, cota: n, curvas: o, malha: p, declividade: q };
a.IcarRelevo = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
