/*RA:7799032ebe1b64c4d28e3959b5e08619:909ddb3bd647d7546fba5977a365f0df*/
var BimPlanta = (function () {
'use strict';
function a(o) { return (Math.round(o * 100) / 100).toFixed(2).replace('.', ','); }
var b = { IFCWALL: 1, IFCWALLSTANDARDCASE: 1, IFCWALLELEMENTEDCASE: 1 };
var c = function (o) { return typeof o === 'number' && isFinite(o); };
function d(o, p) {
var q = [];
(o || []).forEach(function (r) {
if (!r || !b[r.tipo] || !r.aabb) return;
var s = r.aabb;
if (!c(s.min[0]) || !c(s.max[0]) || !c(s.min[1]) || !c(s.max[1]) || !c(s.min[2]) || !c(s.max[2])) return;
if (!(s.min[1] < p && s.max[1] > p)) return;
q.push({ minx: s.min[0], maxx: s.max[0], minz: s.min[2], maxz: s.max[2] });
});
return q;
}
function e(o, p) {
o.sort(function (u, v) { return u - v; });
var q = [], r = [], s = null;
for (var t = 0; t < o.length; t++) {
if (r.length && (o[t] - r[r.length - 1] > p || o[t] - s > p)) {
q.push(r.reduce(function (u, v) { return u + v; }, 0) / r.length);
r = []; s = null;
}
if (!r.length) s = o[t];
r.push(o[t]);
}
if (r.length) q.push(r.reduce(function (u, v) { return u + v; }, 0) / r.length);
return q;
}
function f(o) {
if (o.length < 2) return null;
var p = [];
for (var q = 1; q < o.length; q++) p.push({ a: o[q - 1], b: o[q], v: o[q] - o[q - 1] });
return { ticks: o, segs: p, total: { a: o[0], b: o[o.length - 1], v: o[o.length - 1] - o[0] } };
}
function g(o, p) {
p = p || {};
var q = p.tol != null ? p.tol : 0.012;
var r = p.espMax != null ? p.espMax : 0.6;
var s = p.aspectoMin != null ? p.aspectoMin : 2.5;
var t = [], u = [], v = 0, w = 0;
(o || []).forEach(function (x) {
var y = x.maxx - x.minx, z = x.maxz - x.minz;
var A = Math.min(y, z), B = Math.max(y, z);
var C = A <= r && B >= A * s;
if (!C) { v++; return; }
w++;
t.push(x.minx, x.maxx);
u.push(x.minz, x.maxz);
});
return { x: f(e(t, q)), z: f(e(u, q)), paredes: w, diagonais: v };
}
function h(o, p) {
p = p || {};
var q = p.tol != null ? p.tol : 0.012;
var r = p.tolEncosta != null ? p.tolEncosta : 0.02;
var s = p.tolFachada != null ? p.tolFachada : 0.05;
var t = p.espMax != null ? p.espMax : 0.6;
var u = p.aspectoMin != null ? p.aspectoMin : 2.5;
var v = [], w = 0;
(o || []).forEach(function (z) {
var A = z.maxx - z.minx, B = z.maxz - z.minz;
var C = Math.min(A, B), D = Math.max(A, B);
if (C <= t && D >= C * u) v.push(z); else w++;
});
var x = {
topo: function (z) { return { u0: z.minx, u1: z.maxx, v0: z.minz, v1: z.maxz }; },
base: function (z) { return { u0: z.minx, u1: z.maxx, v0: -z.maxz, v1: -z.minz }; },
esq: function (z) { return { u0: z.minz, u1: z.maxz, v0: z.minx, v1: z.maxx }; },
dir: function (z) { return { u0: z.minz, u1: z.maxz, v0: -z.maxx, v1: -z.minx }; }
};
var y = { topo: null, base: null, esq: null, dir: null, faces: {}, paredes: v.length, diagonais: w };
Object.keys(x).forEach(function (z) {
var A = v.map(x[z]);
if (!A.length) return;
var B = Infinity; A.forEach(function (L) { if (L.v0 < B) B = L.v0; });
var C = A.filter(function (L) { return (L.u1 - L.u0) >= (L.v1 - L.v0) && Math.abs(L.v0 - B) <= s; });
if (!C.length) return;
var D = Infinity, E = -Infinity, F = -Infinity;
C.forEach(function (L) { if (L.u0 < D) D = L.u0; if (L.u1 > E) E = L.u1; if (L.v1 > F) F = L.v1; });
var G = A.filter(function (L) {
return (L.u1 - L.u0) <= (L.v1 - L.v0) && L.v0 <= F + r && L.v1 > F + r &&
L.u1 >= D - s && L.u0 <= E + s;
});
var H = [];
var I = D, J = E;
G.forEach(function (L) {
if (L.u0 <= D + s || L.u1 >= E - s) { if (L.u0 < I) I = L.u0; if (L.u1 > J) J = L.u1; }
else H.push(L);
});
var K = [I, J];
H.forEach(function (L) { K.push(L.u0, L.u1); });
y[z] = f(e(K, q));
y.faces[z] = (z === 'base' || z === 'dir') ? -B : B;
});
return y;
}
function i(o, p, q) {
function r(A) { return A.x >= q.minx && A.x <= q.maxx && A.z >= q.minz && A.z <= q.maxz; }
if (r(o) || r(p)) return 0;
var s = [{ x: q.minx, z: q.minz }, { x: q.maxx, z: q.minz }, { x: q.maxx, z: q.maxz }, { x: q.minx, z: q.maxz }];
function t(A, B, C) { return (C.z - A.z) * (B.x - A.x) - (B.z - A.z) * (C.x - A.x); }
for (var u = 0; u < 4; u++) {
var v = s[u], w = s[(u + 1) % 4];
if (t(o, p, v) * t(o, p, w) < 0 && t(v, w, o) * t(v, w, p) < 0) return 0;
}
function x(A, B, C) {
var D = C.x - B.x, E = C.z - B.z, F = D * D + E * E;
var G = F > 0 ? ((A.x - B.x) * D + (A.z - B.z) * E) / F : 0; G = Math.max(0, Math.min(1, G));
var H = B.x + G * D - A.x, I = B.z + G * E - A.z; return Math.sqrt(H * H + I * I);
}
var y = Infinity, z;
for (z = 0; z < 4; z++) y = Math.min(y, x(s[z], o, p));
[o, p].forEach(function (A) {
var B = Math.max(q.minx - A.x, 0, A.x - q.maxx), C = Math.max(q.minz - A.z, 0, A.z - q.maxz);
y = Math.min(y, Math.sqrt(B * B + C * C));
});
return y;
}
function j(o, p) {
var q = false;
for (var r = 0, s = p.length - 1; r < p.length; s = r++) {
if ((p[r].z > o.z) !== (p[s].z > o.z) && o.x < (p[s].x - p[r].x) * (o.z - p[r].z) / (p[s].z - p[r].z) + p[r].x) q = !q;
}
return q;
}
function k(o, p, q) {
var r = q != null ? q : 0.3, s = [], t = 0;
var u = (p || []).filter(function (v) { return v && v.pts && v.pts.length >= 3; });
(o || []).forEach(function (v) {
var w = false;
for (var x = 0; x < u.length && !w; x++) {
var y = u[x].pts;
if (j({ x: (v.minx + v.maxx) / 2, z: (v.minz + v.maxz) / 2 }, y)) { w = true; break; }
for (var z = 0; z < y.length; z++) {
if (i(y[z], y[(z + 1) % y.length], v) <= r) { w = true; break; }
}
}
if (w) s.push(v); else t++;
});
return { paredes: s, fora: t };
}
function l(o, p, q) {
var r = [], s = o.length;
for (var t = 0; t < s; t++) {
var u = o[t], v = o[(t + 1) % s];
var w = p === 'z' ? u.z : u.x, x = p === 'z' ? v.z : v.x;
var y = p === 'z' ? u.x : u.z, z = p === 'z' ? v.x : v.z;
if ((w > q) !== (x > q)) r.push(y + (q - w) * (z - y) / (x - w));
}
r.sort(function (C, D) { return C - D; });
var A = [];
for (var B = 0; B + 1 < r.length; B += 2) A.push([r[B], r[B + 1]]);
return A;
}
function m(o, p, q, r, s) {
var t = 0, u = r - 0.22, v = r + 0.06;
(s || []).forEach(function (w) {
var x = q === 'z' ? w.minz : w.minx, y = q === 'z' ? w.maxz : w.maxx;
if (y < u || x > v) return;
var z = q === 'z' ? w.minx : w.minz, A = q === 'z' ? w.maxx : w.maxz;
var B = Math.min(p, A) - Math.max(o, z);
if (B > 0) t += B;
});
return t;
}
function n(o, p) {
p = p || {};
var q = p.minVao != null ? p.minVao : 0.6;
var r = p.obstaculos || [];
var s = p.margem != null ? p.margem : 0.25;
var t = [], u = 0, v = 0, w = 0;
(o || []).forEach(function (x, y) {
var z = (x && x.pts) || [];
if (z.length < 3) return;
var A = Infinity, B = -Infinity, C = Infinity, D = -Infinity, E = true, F = true, G = 0, H = 0;
for (var I = 0; I < z.length; I++) {
var J = z[I], K = z[(I + 1) % z.length];
if (!c(J.x) || !c(J.z)) { E = false; break; }
if (J.x < A) A = J.x; if (J.x > B) B = J.x; if (J.z < C) C = J.z; if (J.z > D) D = J.z;
if (Math.abs(J.x - K.x) > 0.01 && Math.abs(J.z - K.z) > 0.01) F = false;
G += J.x; H += J.z;
}
if (!E) return;
w++;
if (!F || !(B > A && D > C)) { u++; return; }
G /= z.length; H /= z.length;
var L = x.nome != null ? String(x.nome) : ('Ambiente ' + (y + 1));
var M = 0.05, N = G, O = H;
if (x.ponto && c(x.ponto.x) && c(x.ponto.z)) { N = x.ponto.x; O = x.ponto.z; M = 0.12; }
M += Math.max(0.5, 0.5 * Math.max(L.length * 0.09, 13 * 0.0725));
var P = r.concat([{ minx: N - M, maxx: N + M, minz: O - 0.25, maxz: O + 0.35 }]);
function Q(T) {
var U = T === 'z' ? C : A, V = T === 'z' ? D : B, W = null;
var X = s;
for (var Y = U + X; Y <= V - X + 1e-9; Y += 0.05) {
l(z, T, Y).forEach(function (Z) {
var _ = Z[1] - Z[0]; if (_ < q) return;
var $ = m(Z[0], Z[1], T, Y, P);
var aa = Math.min(Y - U, V - Y);
var ba = { a: Z[0], b: Z[1], fixo: Y, v: _, sobre: $, perto: aa };
if (!W || $ < W.sobre - 1e-6 || (Math.abs($ - W.sobre) <= 1e-6 && (_ > W.v + 1e-6 || (Math.abs(_ - W.v) <= 1e-6 && aa < W.perto - 1e-6)))) W = ba;
});
}
return W;
}
var R = Q('z'), S = Q('x');
if (!R && !S) { v++; return; }
if (R) t.push({ amb: L, tipo: 'larg', a: R.a, b: R.b, fixo: R.fixo, v: R.v, sobre: R.sobre });
if (S) t.push({ amb: L, tipo: 'prof', a: S.a, b: S.b, fixo: S.fixo, v: S.v, sobre: S.sobre });
});
return { cotas: t, pulados: u, semLugar: v, total: w };
}
return { fmtM: a, paredesDoCorte: d, cadeias: g, ladosPlanta: h, paredesDaEdificacao: k, cotasInternas: n, sobreposicao: m, _weld: e };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = BimPlanta;
