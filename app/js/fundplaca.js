/*RA:423e7d3b6472d7d4ae977908d72c940a:e55bdca294226847ad994ba89e7f3809*/
(function (a) {
"use strict";
var b = [[0, 0], [1, 0], [0, 1], [2, 0], [1, 1], [0, 2], [3, 0], [2, 1], [1, 2], [0, 3], [3, 1], [1, 3]];
function c(p, q) { return q < 0 ? 0 : Math.pow(p, q); }
function d(p, q) { return b.map(function (r) { return c(p, r[0]) * c(q, r[1]); }); }
function e(p, q) { return b.map(function (r) { return r[0] * c(p, r[0] - 1) * c(q, r[1]); }); }
function f(p, q) { return b.map(function (r) { return r[1] * c(p, r[0]) * c(q, r[1] - 1); }); }
function g(p, q) {
return [b.map(function (r) { return r[0] * (r[0] - 1) * c(p, r[0] - 2) * c(q, r[1]); }),
b.map(function (r) { return r[1] * (r[1] - 1) * c(p, r[0]) * c(q, r[1] - 2); }),
b.map(function (r) { return 2 * r[0] * r[1] * c(p, r[0] - 1) * c(q, r[1] - 1); })];
}
function h(p) {
var q = p.length, r = p.map(function (z, A) { var B = z.slice(), C; for (C = 0; C < q; C++) B.push(C === A ? 1 : 0); return B; }), s, t, u;
for (s = 0; s < q; s++) {
var v = s; for (t = s + 1; t < q; t++) if (Math.abs(r[t][s]) > Math.abs(r[v][s])) v = t;
var w = r[s]; r[s] = r[v]; r[v] = w;
var x = r[s][s]; for (u = s; u < 2 * q; u++) r[s][u] /= x;
for (t = 0; t < q; t++) if (t !== s && r[t][s]) { var y = r[t][s]; for (u = s; u < 2 * q; u++) r[t][u] -= y * r[s][u]; }
}
return r.map(function (z) { return z.slice(q); });
}
function i(p, q) { return p.map(function (r) { return q[0].map(function (s, t) { var u = 0, v; for (v = 0; v < r.length; v++) u += r[v] * q[v][t]; return u; }); }); }
function j(p) { return p[0].map(function (q, r) { return p.map(function (s) { return s[r]; }); }); }
function k(p, q, r, s) {
var t = [[0, 0], [p, 0], [p, q], [0, q]], u = [];
t.forEach(function (D) { u.push(d(D[0], D[1]), e(D[0], D[1]), f(D[0], D[1])); });
var v = h(u), w = [[r, r * s, 0], [r * s, r, 0], [0, 0, r * (1 - s) / 2]];
var x = [[-0.906179845938664, 0.236926885056189], [-0.538469310105683, 0.478628670499366], [0, 0.568888888888889], [0.538469310105683, 0.478628670499366], [0.906179845938664, 0.236926885056189]];
var y = [], z, A;
for (z = 0; z < 12; z++) { y.push([]); for (A = 0; A < 12; A++) y[z].push(0); }
x.forEach(function (D) {
x.forEach(function (E) {
var F = p * (D[0] + 1) / 2, G = q * (E[0] + 1) / 2, H = D[1] * E[1] * p * q / 4, I = g(F, G), J = i(w, I), K, L;
for (K = 0; K < 12; K++) for (L = 0; L < 12; L++) y[K][L] += H * (I[0][K] * J[0][L] + I[1][K] * J[1][L] + I[2][K] * J[2][L]);
});
});
var B = i(j(v), i(y, v));
var C = t.map(function (D) { var E = i(w, i(g(D[0], D[1]), v)); return E.map(function (F) { return F.map(function (G) { return -G; }); }); });
return { K: B, momentos: C };
}
function l(p, q, r) {
var s = q.length, t, u, v;
for (t = 0; t < s; t++) {
var w = p[t], x = Math.max(0, t - r);
for (u = x; u <= t; u++) {
var y = w[t - u], z = p[u], A = Math.max(x, u - r);
for (v = A; v < u; v++) y -= w[t - v] * z[u - v];
if (t === u) { if (!(y > 0)) return null; w[0] = Math.sqrt(y); }
else w[t - u] = y / z[0];
}
}
var B = q.slice();
for (t = 0; t < s; t++) { var C = B[t]; for (v = Math.max(0, t - r); v < t; v++) C -= p[t][t - v] * B[v]; B[t] = C / p[t][0]; }
for (t = s - 1; t >= 0; t--) { var D = B[t]; for (v = t + 1; v <= Math.min(s - 1, t + r); v++) D -= p[v][v - t] * B[v]; B[t] = D / p[t][0]; }
return B;
}
function m(p) {
var q = p.A, r = p.B, s = p.nx, t = p.ny, u = q / s, v = r / t, w = p.h, x = p.nu == null ? 0.2 : p.nu;
var y = p.E * w * w * w / (12 * (1 - x * x)), z = k(u, v, y, x), A = p.kv || 0, B = p.q || 0;
var C = s + 1, D = C * (t + 1), E = 3 * D, F = 3 * (C + 1) + 2, G, H, I, J, K;
function L(la, ma) { return ma * C + la; }
var M = [], N = [], O = 0;
for (H = 0; H <= t; H++) for (G = 0; G <= s; G++) M.push(u * v * (G === 0 || G === s ? 0.5 : 1) * (H === 0 || H === t ? 0.5 : 1));
for (I = 0; I < E; I++) N.push(0);
for (I = 0; I < D; I++) { var P = B + (p.qf ? p.qf(u * (I % C), v * Math.floor(I / C)) : 0); N[3 * I] += P * M[I]; O += P * M[I]; }
(p.cargas || []).forEach(function (la) {
var ma = 6, na, oa;
for (na = 0; na < ma; na++) for (oa = 0; oa < ma; oa++) {
var pa = Math.min(q, Math.max(0, la.x + (la.ax || 0) * ((na + 0.5) / ma - 0.5))), qa = Math.min(r, Math.max(0, la.y + (la.by || 0) * ((oa + 0.5) / ma - 0.5))), ra = la.P / (ma * ma);
var sa = Math.min(s - 1, Math.floor(pa / u)), ta = Math.min(t - 1, Math.floor(qa / v)), ua = pa / u - sa, va = qa / v - ta;
N[3 * L(sa, ta)] += ra * (1 - ua) * (1 - va); N[3 * L(sa + 1, ta)] += ra * ua * (1 - va); N[3 * L(sa + 1, ta + 1)] += ra * ua * va; N[3 * L(sa, ta + 1)] += ra * (1 - ua) * va;
}
O += la.P;
});
var Q = [], R = {}, S = null, T, U = 0;
var V = [];
(p.fixos || []).forEach(function (la) { if (typeof la === "object") { R[la.no] = true; if (la.rx) V.push(3 * la.no + 1); if (la.ry) V.push(3 * la.no + 2); } else R[la] = true; });
for (T = 0; T < 12; T++) {
var W = []; for (I = 0; I < E; I++) W.push(new Float64Array(F + 1));
for (H = 0; H < t; H++) for (G = 0; G < s; G++) {
var X = [L(G, H), L(G + 1, H), L(G + 1, H + 1), L(G, H + 1)];
for (J = 0; J < 12; J++) { var Y = 3 * X[Math.floor(J / 3)] + J % 3; for (K = 0; K < 12; K++) { var Z = 3 * X[Math.floor(K / 3)] + K % 3; if (Z <= Y) W[Y][Y - Z] += z.K[J][K]; } }
}
for (I = 0; I < D; I++) if (!Q[I]) W[3 * I][0] += A * M[I];
var _ = N.slice();
for (I = 0; I < D; I++) if (R[I]) { W[3 * I][0] += 1e12; _[3 * I] = 0; }
V.forEach(function (la) { W[la][0] += 1e12; _[la] = 0; });
S = l(W, _, F);
if (!S) return { ok: false, motivo: "O radier descola inteiro do solo: a resultante das cargas está fora da base." };
var $ = false; U = 0;
if (!p.semDescolar && A > 0) for (I = 0; I < D; I++) { var aa = S[3 * I] < -1e-9; if (aa !== !!Q[I]) $ = true; Q[I] = aa; if (aa) U++; }
if (!$) break;
}
var ba = [], ca = [];
for (H = 0; H <= t; H++) for (G = 0; G <= s; G++) { var da = S[3 * L(G, H)]; ba.push({ x: G * u, y: H * v, w: da, Mx: 0, My: 0, Mxy: 0, p: Q[L(G, H)] ? 0 : A * da }); ca.push(0); }
for (H = 0; H < t; H++) for (G = 0; G < s; G++) {
var ea = [L(G, H), L(G + 1, H), L(G + 1, H + 1), L(G, H + 1)], fa = [];
for (J = 0; J < 12; J++) fa.push(S[3 * ea[Math.floor(J / 3)] + J % 3]);
for (I = 0; I < 4; I++) {
var ga = z.momentos[I].map(function (la) { var ma = 0, na; for (na = 0; na < 12; na++) ma += la[na] * fa[na]; return ma; });
ba[ea[I]].Mx += ga[0]; ba[ea[I]].My += ga[1]; ba[ea[I]].Mxy += ga[2]; ca[ea[I]]++;
}
}
var ha = -Infinity, ia = Infinity, ja = 0, ka = 0;
ba.forEach(function (la, ma) { la.Mx /= ca[ma]; la.My /= ca[ma]; la.Mxy /= ca[ma]; ha = Math.max(ha, la.w); ia = Math.min(ia, la.w); ja = Math.max(ja, la.p); ka += la.p * M[ma]; });
return { ok: true, nos: ba, nx: s, ny: t, dx: u, dy: v, area: M, D: y, wMax: ha, wMin: ia, pMax: ja, soltos: U, reacao: ka, carga: O, iteracoes: T + 1 };
}
function n(p, q, r, s) {
var t = Math.max(0, Math.min(p.nx - 1, Math.floor(q / p.dx))), u = Math.max(0, Math.min(p.ny - 1, Math.floor(r / p.dy))), v = q / p.dx - t, w = r / p.dy - u, x = p.nx + 1;
var y = p.nos[u * x + t][s], z = p.nos[u * x + t + 1][s], A = p.nos[(u + 1) * x + t + 1][s], B = p.nos[(u + 1) * x + t][s];
return y * (1 - v) * (1 - w) + z * v * (1 - w) + A * v * w + B * (1 - v) * w;
}
var o = { resolver: m, em: n };
a.FundPlaca = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
