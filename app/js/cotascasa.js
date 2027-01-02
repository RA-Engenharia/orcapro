/*RA:d118f16fc6a66f813a08dbe51f313f06:e9d05b149b35ea028df513e6308795f5*/
(function (a) {
"use strict";
var b = 0.012, c = 0.45;
function d(m, n, o) {
var p = false, q, r, s, t;
for (q = 0, r = m.length - 1; q < m.length; r = q++) { s = m[q]; t = m[r]; if ((s[1] > o) !== (t[1] > o) && n < (t[0] - s[0]) * (o - s[1]) / (t[1] - s[1]) + s[0]) p = !p; }
return p;
}
function e(m, n) {
var o = [], p = m.slice().sort(function (q, r) { return q - r; });
p.forEach(function (q) { if (!o.length || q - o[o.length - 1] > n) o.push(q); });
return o;
}
function f(m) { var n = /^\s*(\d+(?:[.,]\d+)?)\s*[x×]/i.exec(String(m || "")); return n ? parseFloat(n[1].replace(",", ".")) / 100 : 0; }
function g(m, n) {
var o = { u: [], v: [], pol: [] };
m.forEach(function (p) {
if (!/^IFCWALL/i.test(String(p.ifc || p.t || ""))) return;
var q = (p.pts || []).map(n), r = q.length, s, t, u, v = Infinity, w = Infinity, x = -Infinity, y = -Infinity;
if (r < 3) return;
for (s = 0; s < r; s++) {
t = q[s]; u = q[(s + 1) % r]; v = Math.min(v, t[0]); x = Math.max(x, t[0]); w = Math.min(w, t[1]); y = Math.max(y, t[1]);
if (Math.abs(t[0] - u[0]) < b && Math.abs(t[1] - u[1]) > 0.04) o.u.push([(t[0] + u[0]) / 2, Math.min(t[1], u[1]), Math.max(t[1], u[1])]);
else if (Math.abs(t[1] - u[1]) < b && Math.abs(t[0] - u[0]) > 0.04) o.v.push([(t[1] + u[1]) / 2, Math.min(t[0], u[0]), Math.max(t[0], u[0])]);
}
o.pol.push({ P: q, x0: v, y0: w, x1: x, y1: y });
});
return o;
}
function h(m, n, o) { return m.pol.some(function (p) { return n >= p.x0 && n <= p.x1 && o >= p.y0 && o <= p.y1 && d(p.P, n, o); }); }
function i(m, n, o, p) {
var q = Math.sqrt((n[0] - m[0]) * (n[0] - m[0]) + (n[1] - m[1]) * (n[1] - m[1])), r = Math.max(2, Math.round(q / 0.25)), s = 0, t, u, v, w, x;
if (q < 1e-6) return 0; w = -(n[1] - m[1]) / q * 0.07; x = (n[0] - m[0]) / q * 0.07;
for (t = 0; t < r; t++) {
u = m[0] + (n[0] - m[0]) * (t + 0.5) / r; v = m[1] + (n[1] - m[1]) * (t + 0.5) / r;
if (h(o, u + w, v + x) || h(o, u - w, v - x) || p.some(function (y) { var z = Math.abs(w) > Math.abs(x) ? [Math.abs(y.v - v), Math.abs(y.u - u)] : [Math.abs(y.u - u), Math.abs(y.v - v)]; return z[0] <= y.meia + 0.1 && z[1] < 0.3; })) s++;
}
return s / r;
}
function j(m, n) {
var o = n === "h", p = o ? function (U) { return [U[0], U[1]]; } : function (U) { return [U[1], U[0]]; }, q = g(m.cortes, p), r = m.k;
var s = (m.esquadrias || []).map(function (U) {
var V = p([U.centro.x, U.centro.z]), W = p([U.normal.x, U.normal.z]); return { u: V[0], v: V[1], aoLongo: Math.abs(W[1]) > 0.99, esp: +U.esp || 0.15, meia: f(U.texto) / 2 };
});
var t = 0, u = 0, v = [];
(m.ambientes || []).forEach(function (U) {
var V = (U.pts || []).map(p), W, X, Y, Z, _ = 0, $ = 0, aa = [];
if (V.length < 3) return;
for (W = 0; W < V.length; W++) {
X = V[W]; Y = V[(W + 1) % V.length]; Z = Math.sqrt((Y[0] - X[0]) * (Y[0] - X[0]) + (Y[1] - X[1]) * (Y[1] - X[1])); if (Z < 1e-4) continue;
var ba = i(X, Y, q, s); _ += Z; $ += Z * ba;
aa.push({ a: X, b: Y, L: Z, e: ba });
}
if (!_ || $ / _ < 0.5) return;
aa.forEach(function (ca) { u += ca.L; if (Math.abs(ca.a[0] - ca.b[0]) < b || Math.abs(ca.a[1] - ca.b[1]) < b) t += ca.L; });
v.push({ P: V, lados: aa });
});
if (!v.length || t < u * 0.85) return null;
var w = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity };
v.forEach(function (U) { U.P.forEach(function (V) { w.u0 = Math.min(w.u0, V[0]); w.u1 = Math.max(w.u1, V[0]); w.v0 = Math.min(w.v0, V[1]); w.v1 = Math.max(w.v1, V[1]); }); });
function x(U, V, W, X, Y, Z) {
var _ = U.filter(function (ca) { return ca[0] > V - c && ca[0] < W + c && ca[1] < Y && ca[2] > X; }).sort(function (ca, da) { return Z * (ca[0] - da[0]); }), $, aa, ba;
for ($ = 0; $ < _.length; $++) { ba = 0; for (aa = $; aa < _.length && Math.abs(_[aa][0] - _[$][0]) < 0.015; aa++) ba += Math.min(_[aa][2], Y + c) - Math.max(_[aa][1], X - c); if (ba >= 1) return _[$][0]; }
return null;
}
var y = { u0: x(q.u, w.u0, w.u1, w.v0, w.v1, 1), u1: x(q.u, w.u0, w.u1, w.v0, w.v1, -1), v0: x(q.v, w.v0, w.v1, w.u0, w.u1, 1), v1: x(q.v, w.v0, w.v1, w.u0, w.u1, -1) };
if (y.u0 == null || y.u1 == null || y.v0 == null || y.v1 == null || y.u1 - y.u0 < 1 || y.v1 - y.v0 < 1) return null;
function z(U, V, W, X) {
var Y = q.u.filter(function (ba) { var ca = (ba[0] - U) * V; return ca > 0.05 && ca < c && ba[1] < X && ba[2] > W; }).sort(function (ba, ca) { return (ba[0] - ca[0]) * V; }), Z, _, $, aa = Math.min(0.5, (X - W) * 0.4);
for (Z = 0; Z < Y.length; Z++) { $ = 0; for (_ = Z; _ < Y.length && Math.abs(Y[_][0] - Y[Z][0]) < 0.015; _++) $ += Math.min(X, Y[_][2]) - Math.max(W, Y[_][1]); if ($ >= aa) return Y[Z][0]; }
return null;
}
function A(U) {
var V = [], W = [], X = [];
v.forEach(function (Y) { Y.P.forEach(function (Z) { V.push(Z[0]); }); }); V = e(V, 0.005);
V.forEach(function (Y, Z) {
if (!Z) return; var _ = V[Z - 1], $ = (_ + Y) / 2, aa = null, ba = Infinity, ca;
v.forEach(function (ea) { ea.lados.forEach(function (fa) { if ((fa.a[0] > $) === (fa.b[0] > $)) return; ca = (fa.a[1] + (fa.b[1] - fa.a[1]) * ($ - fa.a[0]) / (fa.b[0] - fa.a[0])) * -U; if (ca < ba) { ba = ca; aa = ea; } }); });
var da = W[W.length - 1];
if (da && da.c === aa) { da.b = Y; da.d = Math.min(da.d, ba); } else W.push({ c: aa, a: _, b: Y, d: ba });
});
W.forEach(function (Y, Z) {
if (!Y.c) return; var _ = W[Z - 1], $ = W[Z + 1];
if (Y.b - Y.a < c && (!_ || !_.c || _.d < Y.d - 0.3) && (!$ || !$.c || $.d < Y.d - 0.3)) return;
[[Y.a, -1], [Y.b, 1]].forEach(function (aa) {
var ba = null; Y.c.lados.forEach(function (ea) { var fa = Math.abs(ea.a[0] - aa[0]); if (Math.abs(ea.a[0] - ea.b[0]) < b && ea.L >= 0.5 && ea.e >= 0.4 && fa < c && (!ba || fa < ba.d)) ba = { d: fa, l: ea }; });
if (!ba) return; var ca = ba.l.a[0], da = z(ca, aa[1], Math.min(ba.l.a[1], ba.l.b[1]), Math.max(ba.l.a[1], ba.l.b[1])); X.push(ca); if (da != null) X.push(da);
});
});
return X;
}
function B(U) {
var V = [];
s.forEach(function (W) {
if (!W.aoLongo || W.u < y.u0 || W.u > y.u1 || W.v < y.v0 - 0.5 || W.v > y.v1 + 0.5) return;
function X(_) { return v.some(function ($) { return $.lados.some(function (aa) { if ((aa.a[0] > W.u) === (aa.b[0] > W.u)) return false; var ba = aa.a[1] + (aa.b[1] - aa.a[1]) * (W.u - aa.a[0]) / (aa.b[0] - aa.a[0]); return (ba - W.v) * _ > 0; }); }); }
if (X(U) || !X(-U)) return;
var Y = null, Z = null;
q.u.forEach(function (_) { if (_[1] > W.v + 0.01 || _[2] < W.v - 0.01) return; var $ = _[0] - W.u; if ($ < 0 && (Y == null || $ > Y)) Y = $; if ($ > 0 && (Z == null || $ < Z)) Z = $; });
if (Y == null || (W.meia && Math.abs(-Y - W.meia) > 0.25)) Y = W.meia ? -W.meia : null;
if (Z == null || (W.meia && Math.abs(Z - W.meia) > 0.25)) Z = W.meia || null;
if (Y != null && Z != null) V.push(W.u + Y, W.u + Z);
});
return V;
}
function C(U) { return e(U.filter(function (V) { return V > y.u0 + 0.03 && V < y.u1 - 0.03; }), 0.015); }
function D(U) { return [y.u0].concat(U, [y.u1]); }
var E = m.caixa, F = o ? [E.y0, E.y1] : [E.x0, E.x1], G = [];
(m.tracos || []).forEach(function (U) {
var V = p([U[0], U[1]]), W = p([U[2], U[3]]); if (Math.max(V[0], W[0]) < y.u0 || Math.min(V[0], W[0]) > y.u1 || (Math.min(V[1], W[1]) > y.v0 && Math.max(V[1], W[1]) < y.v1)) return; G.push([V[0], V[1], W[0], W[1]]);
});
var H = (m.marcas || []).map(function (U) { var V = p([U[0], U[1]]), W = p([U[2], U[3]]); return [V[0], V[1], W[0], W[1]]; });
var I = F[0], J = 0.5 * r, K = Math.max(1, Math.ceil((F[1] - F[0]) / J) + 1), L = new Float64Array(K + 1);
G.forEach(function (U) {
var V = Math.max(0, Math.min(K - 1, Math.floor((Math.min(U[1], U[3]) - I) / J))), W = Math.max(0, Math.min(K - 1, Math.floor((Math.max(U[1], U[3]) - I) / J))), X = (Math.abs(U[2] - U[0]) + 0.25 * Math.abs(U[3] - U[1])) / (W - V + 1), Y;
for (Y = V; Y <= W; Y++) L[Y + 1] += X;
});
for (var M = 1; M <= K; M++) L[M] += L[M - 1];
function N(U, V) { function W(X, Y) { var Z = (X - I) / J; return Math.max(0, Math.min(K, Y ? Math.ceil(Z) : Math.floor(Z))); } return L[W(V, 1)] - L[W(U, 0)]; }
function O(U, V) {
var W = U < 0 ? y.v0 : y.v1, X = U < 0 ? W - F[0] : F[1] - W, Y = (7 + 6) * r + m.passo * (V - 1), Z = 2 * r, _, $ = [];
H.forEach(function (aa) { if (aa[2] < y.u0 || aa[0] > y.u1) return; $.push(U < 0 ? [W - aa[3], W - aa[1]] : [aa[1] - W, aa[3] - W]); });
_ = y.u1 - y.u0;
for (; Z + Y < X; Z += r) {
if ($.some(function (aa) { return aa[0] < Z + Y && aa[1] > Z + 1.5 * r; })) continue;
if (N(U < 0 ? W - Z - Y : W + Z + 3 * r, U < 0 ? W - Z - 3 * r : W + Z + Y) <= _ * 0.1) return Z;
}
Z = Math.max(X + 2 * r, 2 * r); $.forEach(function (aa) { if (aa[1] > Z && aa[0] < Z + Y) Z = aa[1] + 1 * r; });
return Z;
}
var P = [-1, 1].map(function (U) { var V = C(B(U)), W = C(A(U)), X = []; if (V.length) X.push(V); if (W.length) X.push(W); return { s: U, q: X, com: W, d: O(U, X.length + 1) }; });
var Q = P[1].d < P[0].d - 5 * r ? P[1] : P[0], R = Q === P[0] ? P[1] : P[0], S = {};
if (Q.com.length && R.com.every(function (U) { return Q.com.some(function (V) { return Math.abs(U - V) < 0.02; }); })) R.q = R.q.filter(function (U) { return U !== R.com; });
var T = [];
[Q, R].forEach(function (U) {
if (U !== Q) { if (!U.q.length) return; U.d = O(U.s, U.q.length); }
var V = U.s < 0 ? y.v0 : y.v1, W = V + U.s * U.d, X = 0;
function Y() { return W + U.s * (7 * r + m.passo * X++); }
function Z($) { return $ - U.s * 5.5 * r; }
if (m.parcial) U.q.forEach(function ($) { var aa = Y(), ba = D($), ca; for (ca = 1; ca < ba.length; ca++) if (ba[ca] - ba[ca - 1] >= 0.04) T.push({ eixo: n, a: ba[ca - 1], b: ba[ca], base: Z(aa), linha: aa, valor: ba[ca] - ba[ca - 1], parcial: true, casa: 1 }); });
if (U === Q) { var _ = Y(); T.push({ eixo: n, a: y.u0, b: y.u1, base: Z(_), linha: _, valor: y.u1 - y.u0, parcial: false, casa: 1 }); }
});
return T;
}
function k(m) {
if (!m || !m.ambientes || !m.ambientes.length || !m.cortes || !m.caixa) return null;
var n = j(m, "h"), o = n && j(m, "v");
return n && o ? n.concat(o) : null;
}
var l = { calcular: k, larguraDoTexto: f };
a.CotasCasa = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : globalThis);
