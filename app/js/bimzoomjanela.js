/*RA:10d0c8f975f59b4e2c50a1ca8a2a11cf:eb999ac0e15c9edd97a395a6b0118263*/
(function (a) {
"use strict";
var b = 8, c = 40, d = 350;
function e(t) { return typeof t === "number" && isFinite(t); }
function f(t) { return t == null ? t : JSON.parse(JSON.stringify(t)); }
function g(t, u) {
return { x: Math.min(t.x, u.x), y: Math.min(t.y, u.y), w: Math.abs(u.x - t.x), h: Math.abs(u.y - t.y) };
}
function h(t) { return !!t && t.w >= b && t.h >= b; }
function i(t, u, v) {
var w = g(t, u);
if (!(w.w > 0) || !(w.h > 0)) return null;
var x = e(v) && v > 0 ? v : w.w / w.h;
var y = w.w, z = w.h;
if (y / z < x) y = z * x; else z = y / x;
return { x: w.x + w.w / 2 - y / 2, y: w.y + w.h / 2 - z / 2, w: y, h: z };
}
function j(t, u) {
if (!t || !(t.w > 0) || !(t.h > 0) || !u) return 1;
return Math.min(u.w / t.w, u.h / t.h);
}
function k(t, u) { return [t[0] - u[0], t[1] - u[1], t[2] - u[2]]; }
function l(t, u, v) { return [t[0] + u[0] * v, t[1] + u[1] * v, t[2] + u[2] * v]; }
function m(t, u) { return t[0] * u[0] + t[1] * u[1] + t[2] * u[2]; }
function n(t, u) { return [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]; }
function o(t) { var u = Math.sqrt(m(t, t)); return u > 1e-9 ? [t[0] / u, t[1] / u, t[2] / u] : null; }
function p(t, u, v, w) {
if (!t || !u || !v || !(u.w > 0) || !(u.h > 0) || !(v.w > 0) || !(v.h > 0)) return null;
var x = o(k(t.alvo, t.pos)); if (!x) return null;
var y = o(n(x, t.up || [0, 1, 0])); if (!y) y = [1, 0, 0];
var z = n(y, x);
var A = e(w) && w > 0 ? w : m(k(t.alvo, t.pos), x);
if (!(A > 0)) return null;
var B = A * Math.tan((t.fov || 60) * Math.PI / 360) / (t.zoom || 1), C = B * u.w / u.h;
var D = ((v.x + v.w / 2) / u.w) * 2 - 1, E = 1 - ((v.y + v.h / 2) / u.h) * 2;
var F = l(l(l(t.pos, x, A), y, D * C), z, E * B);
var G = Math.max(v.w / u.w, v.h / u.h);
return { pos: l(F, x, -A * G), alvo: F, dist: A * G };
}
function q(t, u) {
if (t === u) return true;
if (t == null || u == null) return false;
if (typeof t === "number") return typeof u === "number" && Math.abs(t - u) <= 1e-3 * Math.max(1, Math.abs(t) * 1e-2);
if (typeof t !== "object") return false;
var v, w = 0, x = 0;
for (v in t) if (Object.prototype.hasOwnProperty.call(t, v) && v.charAt(0) !== "_") { w++; if (!q(t[v], u[v])) return false; }
for (v in u) if (Object.prototype.hasOwnProperty.call(u, v) && v.charAt(0) !== "_") x++;
return w === x;
}
function r() {
var t = {};
function u(w) { return t[w] || (t[w] = { estavel: null, ultimo: null, t: 0, pilha: [] }); }
function v(w, x) { w.pilha.push(x); if (w.pilha.length > c) w.pilha.shift(); }
return {
amostrar: function (w, x, y) {
if (x == null) return false;
var z = u(w);
if (z.estavel == null) { z.estavel = f(x); z.ultimo = f(x); z.t = y; return false; }
if (!q(x, z.ultimo)) { z.ultimo = f(x); z.t = y; return false; }
if (!q(x, z.estavel) && y - z.t >= d) { v(z, z.estavel); z.estavel = f(x); return true; }
return false;
},
registrar: function (w, x, y) {
var z = u(w);
if (z.estavel != null && !q(x, z.estavel)) v(z, z.estavel);
if (!q(x, y)) v(z, f(x));
z.estavel = f(y); z.ultimo = f(y);
},
anterior: function (w, x) {
var y = u(w), z = null;
if (x != null && y.estavel != null && !q(x, y.estavel)) z = y.estavel;
else {
while (y.pilha.length) { var A = y.pilha.pop(); if (x == null || !q(A, x)) { z = A; break; } }
}
if (z == null) return null;
y.estavel = f(z); y.ultimo = f(z);
return f(z);
},
passos: function (w) { return u(w).pilha.length; },
esquecer: function (w) { if (w == null) t = {}; else delete t[w]; }
};
}
var s = {
MIN_PX: b, ASSENTA_MS: d, retangulo: g, janelaValida: h,
vbDaJanela: i, fatorFolha: j, camera3d: p, igual: q, historico: r
};
a.BimZoomJanela = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : globalThis);
