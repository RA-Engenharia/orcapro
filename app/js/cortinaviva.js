/*RA:2cdec6a8ba6d31a82ef1bcfec983a398:643fa1f56782253481b67d2193b0d118*/
(function (a) {
"use strict";
var b = 9.81, c = 1.2, d = 1.1, e = 0.45, f = 0.55;
function g(u, v) { return typeof u === "number" && isFinite(u) ? u : v; }
function h(u, v, w) { return u < v ? v : u > w ? w : u; }
function i(u, v) { var w = [], x; for (x = 0; x <= u; x++) w.push(v * x / u); return w; }
function j(u) {
var v = Math.max(2, Math.round(u.n)), w; this.n = v; this.fechada = u.fechada; this.min = u.min; this.H = u.H; this.franz = g(u.franz, 2); this.pano = this.franz * u.fechada / v;
this.smin = u.min / v * 0.97; this.smax = Math.min(u.fechada / v * 1.16, this.pano * 0.96); this.p = k(u.p, v, u.larg) || i(v, u.larg); this.larg = this.p[v];
this.kg = Math.max(0.02, g(u.gsm, 180) / 1000); this.passa = h(g(u.op, 1), 0.3, 1);
this.v = new Float64Array(v + 1); var x = function () { return new Float64Array(v + 1); }; this.bx = x(); this.ux = x(); this.bz = x(); this.uz = x(); this.cz = x(); this.wz = x(); this.forca = 0;
this.w2 = 1.44 * b / u.H; for (w = 0; w <= v; w++) this.v[w] = 0;
}
function k(u, v, w) { if (!u || u.length !== v + 1 || Math.abs(u[v] - w) > 0.02) return null; for (var x = 1; x <= v; x++) if (!(u[x] > u[x - 1])) return null; return u.slice(); }
j.prototype.arrasta = function (u, v) {
var w = this.p, x = this.n, y; v = h(v, u * this.smin, Math.min(this.fechada - (x - u) * this.smin, u * this.smax)); w[u] = v;
for (y = u - 1; y > 0; y--) w[y] = h(w[y], w[y + 1] - this.smax, w[y + 1] - this.smin); for (y = 1; y < u; y++) w[y] = Math.max(w[y], y * this.smin); w[0] = 0;
for (y = u + 1; y <= x; y++) w[y] = Math.min(this.fechada - (x - y) * this.smin, h(w[y], w[y - 1] + this.smin, w[y - 1] + this.smax)); this.larg = w[x];
};
j.prototype.passo = function (u, v) {
var w = Math.max(1, Math.ceil(u / 0.009)), x; v = v || {}; for (x = 0; x < w; x++) this._passo(u / w, v, g(v.t, 0) + u * x / w);
var y = 0, z; for (z = 0; z <= this.n; z++) y = Math.max(y, Math.abs(this.ux[z]), Math.abs(this.uz[z]), Math.abs(this.v[z]), Math.abs(this.bx[z]) * 2, Math.abs(this.bz[z]) * 2, Math.abs(this.cz[z]) * 2); this.agita = y; return y > 0.025;
};
j.prototype._passo = function (u, v, w) {
var x = this.n, y = this.p, z = y.slice(), A, B = v.mao, C = this.bx, D = this.ux, E = this.bz, F = this.uz, G = this.cz, H = this.wz, I = 0;
if (B) {
I = m(B.y); var J = B.d - y[B.k], K = Math.abs(J) > 0.012 ? J - 0.012 * (J > 0 ? 1 : -1) : 0; this.arrasta(B.k, y[B.k] + h(K * 16, -2.8, 2.8) * u);
} else if (v.larg != null && v.segue) this.arrasta(x, this.larg + h(v.larg - this.larg, -3 * u, 3 * u));
else if (v.larg != null) { var L = v.larg - this.larg, M = h(L * 3.2, -1.15, 1.15); this.vl = g(this.vl, 0) + h(M - g(this.vl, 0), -3.5 * u, 3.5 * u); if (Math.abs(L) > 5e-4) this.arrasta(x, this.larg + this.vl * u); else this.vl = 0; } else this.vl = 0;
var N = Math.max(0, g(v.vento, 0)) * e, O = v.vao, P = 0;
for (A = 0; A <= x; A++) {
var Q = (y[A] - z[A]) / u, R = h((Q - this.v[A]) / u, -45, 45); this.v[A] = Q; var S = Math.max(0, A - 1), T = Math.min(x, A + 1), U = (y[T] - y[S]) / (T - S), V = this.kg * this.pano / U, W = 0.9 + 0.26 / V;
var X = y[A], Y = 1 + 0.3 * Math.sin(w * 0.83 + 1.3 * Math.sin(w * 0.31)) + 0.24 * Math.sin(w * 2.1 + X * 1.7 + 1.1 * Math.sin(w * 0.77)) + 0.13 * Math.sin(w * 4.7 - X * 3.1), Z = N * Math.max(0, Y), _ = O ? h((O[1] - X) / 0.25 + 0.5, 0, 1) * h((X - O[0]) / 0.25 + 0.5, 0, 1) * 0.8 + 0.2 : 1; Z *= _;
var $ = Z - F[A] * 0.6, aa = 0.5 * c * d * this.passa * f * $ * Math.abs($) * (N ? 1 : 0) / V;
var ba = this.H, ca = h(E[A] / ba, -0.93, 0.93); aa *= 1 - ca * ca;
var da = -this.w2 * C[A] - D[A] * W - R * 0.9 + 26 * ((C[S] + C[T]) / 2 - C[A]), ea = -this.w2 * E[A] / Math.sqrt(1 - ca * ca) - F[A] * W + 20 * ((E[S] + E[T]) / 2 - E[A]) + aa * 1.1;
var fa = -this.w2 * 5.3 * G[A] - H[A] * W * 1.3 + 30 * ((G[S] + G[T]) / 2 - G[A]) + aa * 0.55 * Math.sin(w * 3.4 + X * 2.3 + 1.7 * Math.sin(w * 0.9));
if (B) { var ga = Math.exp(-Math.pow((A - B.k) / 2.4, 2)), ha = (B.d - y[B.k]) / Math.max(0.12, I); da += (h(ha, -0.9, 0.9) - C[A]) * 190 * ga - D[A] * 16 * ga; if (B.z != null) ea += (h(B.z / Math.max(0.12, I), -0.4, 0.9) - E[A]) * 190 * ga - F[A] * 16 * ga; }
D[A] += da * u; F[A] += ea * u; H[A] += fa * u; P = Math.max(P, aa);
}
for (A = 0; A <= x; A++) { C[A] = h(C[A] + D[A] * u, -0.9, 0.9); E[A] += F[A] * u; G[A] = h(G[A] + H[A] * u, -0.35, 0.35); if (E[A] < -0.05) { E[A] = -0.05; if (F[A] < 0) F[A] *= -0.15; } if (E[A] > this.H * 0.9) { E[A] = this.H * 0.9; F[A] = Math.min(0, F[A]); } }
this.forca = P;
};
function l(u, v, w) {
var x, y, z, A = u.p, B = g(w, 0.02);
for (x = 0; x < 3; x++) { z = 0; for (y = 0; y <= u.n; y++) {
var C = A[y]; if (C > v.larg) break; while (z < v.n - 1 && v.p[z + 1] < C) z++; var D = h((C - v.p[z]) / (v.p[z + 1] - v.p[z]), 0, 1), E = 1 - D, F = D * D + E * E;
var G = u.kg * u.franz, H = v.kg * v.franz, I = H / (G + H), J = G / (G + H) / F, K = u.bz[y] - (v.bz[z] * E + v.bz[z + 1] * D), L = -B - K, M;
if (L > 0) { u.bz[y] += L * I; v.bz[z] -= L * J * E; v.bz[z + 1] -= L * J * D; M = u.uz[y] - (v.uz[z] * E + v.uz[z + 1] * D); if (M < 0) { u.uz[y] -= M * I; v.uz[z] += M * J * E; v.uz[z + 1] += M * J * D; } K = -B; }
var N = B + Math.max(0, K) * 0.33, O = u.cz[y] - (v.cz[z] * E + v.cz[z + 1] * D), P = Math.abs(O) - N;
if (P > 0) { P *= O > 0 ? 1 : -1; u.cz[y] -= P * I; v.cz[z] += P * J * E; v.cz[z + 1] += P * J * D; M = u.wz[y] - (v.wz[z] * E + v.wz[z + 1] * D); if (M * P > 0) { u.wz[y] -= M * I; v.wz[z] += M * J * E; v.wz[z + 1] += M * J * D; } }
} }
}
j.prototype.em = function (u) { var v = this.p, w; if (u > this.larg || u < 0) return null; for (w = 1; w < this.n && v[w] < u; w++); var x = (u - v[w - 1]) / (v[w] - v[w - 1]); return this.bz[w - 1] * (1 - x) + this.bz[w] * x; };
j.prototype.abertura = function () { return h((1 - this.larg / this.fechada) / (1 - this.min / this.fechada), 0, 1); };
function m(u) { return u * (0.45 + 0.55 * u); }
function n(u, v, w, x) { var y = u[Math.max(0, v - 1)], z = u[v], A = u[v + 1], B = u[Math.min(x, v + 2)]; return z + 0.5 * w * (A - y + w * (2 * y - 5 * z + 4 * A - B + w * (3 * (z - A) + B - y))); }
function o(u, v, w, x, y) {
var z = u.n, A = u.p, B = u.H, C, D = 0, E = u.pano * u.pano, F, G = [];
for (F = 0; F < z; F++) { var H = v[F + 1] - v[F], I = A[F + 1] - A[F]; G.push(Math.sqrt(Math.max(0.0004, E - I * I) / Math.max(0.0004, E - H * H))); }
for (C = 0; C < w.length; C += 3) {
var J = (w[C] - y.x0) * y.s, K = w[C + 1]; if (J < v[D] || J > v[D + 1]) { D = 0; while (D < z - 1 && J > v[D + 1]) D++; } var L = (J - v[D]) / (v[D + 1] - v[D]);
if (!y.pano) { var M = y.por === 2 ? (L < 0.5 ? 0.25 : 0.75) : y.por === 3 ? 0.5 : L < 0.5 ? 0 : 1; x[C] = y.x0 + y.s * (A[D] + (A[D + 1] - A[D]) * M + (J - v[D] - (v[D + 1] - v[D]) * M)); x[C + 1] = K; x[C + 2] = w[C + 2]; continue; }
var N = h(L, 0, 1), O = h((y.topo - K) / B, 0, 1), P = m(O), Q = L < 0.5 ? G[D] * (0.5 + L) + G[Math.max(0, D - 1)] * (0.5 - L) : G[D] * (1.5 - L) + G[Math.min(z - 1, D + 1)] * (L - 0.5);
var R = n(u.bx, D, N, z) * P, S = n(u.bz, D, N, z) * P + n(u.cz, D, N, z) * Math.sin(O * 5.2) * (0.35 + 0.65 * O), T = (R * R + S * S) / (2 * Math.max(0.2, B * O)) ; if (!(O > 0)) T = 0; T = Math.min(T, B * O * 0.8);
x[C] = y.x0 + y.s * (A[D] + (A[D + 1] - A[D]) * L + R); x[C + 1] = K + T * 0.92; x[C + 2] = y.zc + (w[C + 2] - y.zc) * (1 + (Q - 1) * (0.4 + 0.6 * Math.min(1, O * 4))) + S;
}
return x;
}
function p(u, v) { var w = v[Object.keys(v)[0]]; return [u.toFixed(3), Math.round(w.pano * 1e4)].concat(Object.keys(v).map(function (x) { return x + ":" + v[x].p.map(function (y) { return Math.round(y * 1000); }).join("."); })).join(";"); }
function q(u, v) { var w = String(u || "").split(";"), x = {}; if (w.length < 3 || !(+w[1] > 0) || Math.abs(parseFloat(w[0]) - v) > 0.0011) return null; x.pano = +w[1] / 1e4; w.slice(2).forEach(function (y) { var z = /^([ed]):([\d.]+)$/.exec(y); if (z) x[z[1]] = z[2].split(".").map(function (A) { return +A / 1000; }); }); return x; }
function r(u, v, w, x, y) { var z = u.length - 1, A = new Float64Array(z + 1); return o({ n: z, p: u, H: w, pano: v, bx: A, bz: A, cz: A }, i(z, y.larg), x, x.slice(), y); }
function s(u) { return u < 0.3 ? "sem vento" : u < 1.6 ? "aragem" : u < 3.4 ? "brisa leve" : u < 5.5 ? "brisa fraca" : u < 8 ? "brisa moderada" : u < 10.8 ? "brisa forte" : u < 13.9 ? "vento fresco" : "vento forte"; }
var t = { folha: function (u) { return new j(u); }, encosta: l, posa: o, parada: r, escreve: p, le: q, iguais: i, nomeVento: s, valida: k };
a.CortinaViva = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : this);
