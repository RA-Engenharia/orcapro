/*RA:488e6b0a623ccc65f3e1c733d5528f40:0dc505f80c77f5d5c73056bce65df8f3*/
(function (a) {
"use strict";
var b = 0.02;
var c = 10;
function d(t, u) { var v = Number(t); return isFinite(v) ? v : u; }
function e(t) { return Math.round(t * 10000) / 10000; }
function f(t, u) { return Math.sqrt(t * t + u * u); }
function g(t, u, v) {
t = t || {};
var w = v && t.material ? v[t.material] : null;
if (w && w.secao === "retangular") return Math.max(0.01, d(t.larg, d(w.larg, 0.4)));
var x = null;
try { var y = u && u.cotasTubo ? u.cotasTubo(t.material, t.dn) : null; if (y && y.de > 0) x = y.de / 1000; } catch (z) { x = null; }
if (!(x > 0)) x = Math.max(0.01, d(t.dn, 20) / 1000);
return x;
}
function h(t, u, v) {
var w = u.x - t.x, x = u.z - t.z, y = f(w, x), z = v / 2;
if (!(y > 1e-9)) return { pts: [], L: 0, graus: 0 };
var A = x / y * z, B = -w / y * z;
return { pts: [{ x: e(t.x + A), z: e(t.z + B) }, { x: e(u.x + A), z: e(u.z + B) }, { x: e(u.x - A), z: e(u.z - B) }, { x: e(t.x - A), z: e(t.z - B) }],
L: y, graus: Math.atan2(-x, w) * 180 / Math.PI };
}
function i(t, u) {
var v = d(t.y, 0), w = d(u.y, v), x = u.x - t.x, y = w - v, z = u.z - t.z, A = Math.sqrt(x * x + y * y + z * z);
if (!(A > 1e-9)) return { c: { x: t.x, y: v, z: t.z }, L: 0, dir: { x: 1, y: 0, z: 0 } };
return { c: { x: (t.x + u.x) / 2, y: (v + w) / 2, z: (t.z + u.z) / 2 }, L: A, dir: { x: x / A, y: y / A, z: z / A } };
}
function j(t, u, v, w) {
if (f(t.x - u.x, t.z - u.z) > b) return false;
return v == null || w == null || Math.abs(v - w) <= b;
}
function k(t, u, v) {
var w = v.x - u.x, x = v.z - u.z, y = w * w + x * x; if (!(y > 1e-12)) return null;
var z = ((t.x - u.x) * w + (t.z - u.z) * x) / y, A = Math.max(0, Math.min(1, z));
return { t: z, d: f(u.x + A * w - t.x, u.z + A * x - t.z), L: Math.sqrt(y) };
}
function l(t, u, v, w) {
var x = f(t, u), y = f(v, w); if (!(x > 1e-9) || !(y > 1e-9)) return 0;
var z = (t * v + u * w) / (x * y); return Math.acos(Math.max(-1, Math.min(1, z))) * 180 / Math.PI;
}
function m(t, u, v, w) {
w = w || {}; var x = [], y = Array.isArray(t) ? t : [];
if (!u || !v || !(f(v.x - u.x, v.z - u.z) > 1e-6 || Math.abs(d(v.y, 0) - d(u.y, 0)) > 1e-6)) return x;
var z = v.x - u.x, A = v.z - u.z, B = u.y == null ? null : u.y;
var C = function (E) { return !w.sistema || !E.sistema || E.sistema === w.sistema; };
var D = false;
y.forEach(function (E) {
if (D || !E || !E.p1 || !E.p2 || !C(E)) return;
var F = null, G = null;
if (j(E.p2, u, E.p2.y, B)) { F = E.p2; G = E.p1; }
else if (j(E.p1, u, E.p1.y, B)) { F = E.p1; G = E.p2; }
if (!F) return;
var H = F.x - G.x, I = F.z - G.z;
if (!(f(H, I) > 1e-6)) return;
var J = l(H, I, z, A);
if (J < 1) return;
if (J > 179) return;
x.push({ tipo: "joelho", x: e(u.x), z: e(u.z), y: B, graus: Math.round(J * 10) / 10, dn: w.dn || E.dn || null });
D = true;
});
[u, v].forEach(function (E, F) {
var G = E.y == null ? null : E.y, H = F === 0 ? v : u;
for (var I = 0; I < y.length; I++) {
var J = y[I]; if (!J || !J.p1 || !J.p2 || !C(J)) continue;
var K = k(E, J.p1, J.p2); if (!K) continue;
var L = Math.max(b, (w.de || 0) / 2);
if (K.d > L) continue;
if (K.t * K.L <= b || (1 - K.t) * K.L <= b) continue;
if (G != null && J.p1.y != null && J.p2.y != null) {
var M = J.p1.y + K.t * (J.p2.y - J.p1.y); if (Math.abs(M - G) > Math.max(b, (w.de || 0))) continue;
}
var N = l(J.p2.x - J.p1.x, J.p2.z - J.p1.z, H.x - E.x, H.z - E.z); if (N > 90) N = 180 - N;
if (N < c) continue;
x.push({ tipo: "te", x: e(E.x), z: e(E.z), y: G, graus: Math.round(N * 10) / 10, dn: w.dn || J.dn || null, hospede: J.id || null, hx: J.p2.x - J.p1.x, hz: J.p2.z - J.p1.z });
break;
}
});
return x;
}
var n = {}, o = 0;
function p(t, u, v) {
var w = t + "|" + u + "|" + e(v), x = n[w];
if (x) { x.acertos++; return x; }
o++;
x = { chave: w, tipo: t, dn: u, de: v, acertos: 0,
raio: e(v * 0.65), barra: t === "te" ? e(v * 3) : 0,
r3d: e(v * 0.6), toco: t === "te" ? e(v * 2.4) : 0 };
n[w] = x; return x;
}
function q() { return { criados: o, tamanho: Object.keys(n).length }; }
function r(t, u, v, w, x, y, z) {
var A = g(t, x, y), B = z && t ? z[t.sistema] : null;
var C = m(u, v, w, { sistema: t && t.sistema, dn: t && t.dn, de: A });
C.forEach(function (D) { D.simbolo = p(D.tipo, D.dn, A); });
return { de: A, cor: (B && B.cor) || "#2d6a9c", faixa: h(v, w, A), eixo: i(v, w), conexoes: C };
}
var s = { deTubo: g, faixa: h, eixo3d: i, conexoes: m, simbolo: p, cacheStats: q, preparar: r, TOL_PT: b };
a.BimTuboPrevia = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
