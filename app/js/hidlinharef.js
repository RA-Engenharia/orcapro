/*RA:e208c0b0d8745855388ecd0f73f73e40:e9f33d5cbbc36f6374bb946df98aed3e*/
(function (a) {
"use strict";
function b(r) { return Array.isArray(r) ? r : []; }
function c(r, s) { var t = Number(r); return isFinite(t) ? t : s; }
function d(r) { return Math.round(r * 10000) / 10000; }
var e = 1e-9, f = 1e-6, g = 1e-12;
var h = 1.5;
var i = 5;
var j = 0.15;
var k = 1.2;
var l = 3.4;
function m(r, s) {
var t = c(s, 0), u = [];
b(r && r.instalacoes && r.instalacoes.referencias).forEach(function (v) {
var w = b(v && v.pts); if (w.length < 2 || v.perfil) return;
var x = Infinity, y = -Infinity; w.forEach(function (z) { x = Math.min(x, z.y); y = Math.max(y, z.y); });
if (x >= t - k && y <= t + l) u.push(v);
});
return u;
}
function n(r) {
var s = [0];
for (var t = 1; t < r.length; t++) s.push(s[t - 1] + Math.hypot(r[t].x - r[t - 1].x, r[t].z - r[t - 1].z));
return s;
}
function o(r, s) {
var t = n(s), u = null;
for (var v = 0; v + 1 < s.length; v++) {
var w = s[v], x = s[v + 1], y = x.x - w.x, z = x.z - w.z, A = y * y + z * z, B = A > g ? ((r.x - w.x) * y + (r.z - w.z) * z) / A : 0;
B = Math.max(0, Math.min(1, B));
var C = w.x + y * B, D = w.z + z * B, E = Math.hypot(r.x - C, r.z - D);
if (!u || E < u.d - e) u = { d: E, s: t[v] + Math.sqrt(A) * B, x: C, z: D, i: v };
}
return u;
}
function p(r, s, t, u) {
u = u || {};
var v = c(u.max, h), w = c(u.maxUltima, i), x = null;
b(r).forEach(function (N) {
var O = b(N && N.pts); if (O.length < 2) return;
var P = o(s, O), Q = o(t, O), R = u.ultima != null && String(u.ultima) === String(N.id), S = R ? w : v;
if (!P || !Q || P.d > S + e || Q.d > S + e) return;
var T = P.d + Q.d;
if (!x || T < x.soma - e) x = { r: N, ps: O, pA: P, pB: Q, soma: T, L: S };
});
if (!x) return null;
var y = x.ps, z = x.pA, A = x.pB, B = false, C = y.length, D = x.L;
function E(N, O) { return Math.hypot(N.x - O.x, N.z - O.z); }
var F = E(s, y[0]) <= D + e && E(t, y[C - 1]) <= D + e, G = E(s, y[C - 1]) <= D + e && E(t, y[0]) <= D + e, H = n(y)[C - 1];
if (G && (!F || E(s, y[C - 1]) + E(t, y[0]) < E(s, y[0]) + E(t, y[C - 1]) - e)) { y = y.slice().reverse(); B = true; F = true; }
if (F) { z = { d: E(s, y[0]), s: 0 }; A = { d: E(t, y[C - 1]), s: H }; }
else if (z.s > A.s + e) { y = y.slice().reverse(); B = true; z = o(s, y); A = o(t, y); }
var I = n(y), J = [], K = { x: s.x, z: s.z };
for (var L = 0; L < y.length; L++) {
if (I[L] < z.s - f || I[L] > A.s + f) continue;
var M = { x: d(y[L].x), z: d(y[L].z) };
if (Math.hypot(M.x - K.x, M.z - K.z) < j) continue;
if (Math.hypot(M.x - t.x, M.z - t.z) < j) continue;
J.push(M); K = M;
}
if (!J.length) return null;
return { ref: x.r, verts: J, dA: z.d, dB: A.d, invertida: B };
}
var q = { CAPTURA: h, CAPTURA_ULTIMA: i, PASSO_MIN: j, refsDoPavimento: m, projetar: o, escolher: p, acumulado: n };
a.HidLinhaRef = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
