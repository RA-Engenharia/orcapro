/*RA:4031ce0fd6dfe6ffecf8af43586286f4:82681ef33b9cc88515873c1dfd97739a*/
(function (a) {
"use strict";
var b = 1.2;
function c(q, r) { return typeof q === "number" && isFinite(q) ? q : r; }
function d(q, r, s, t) {
var u = [], v = [], w, x, y = s + 1;
for (x = 0; x <= t; x++) for (w = 0; w <= s; w++) u.push(q * w / s, r * x / t);
for (x = 0; x < t; x++) for (w = 0; w < s; w++) { var z = x * y + w; if ((w + x) % 2) v.push(z, z + 1, z + y + 1, z, z + y + 1, z + y); else v.push(z, z + 1, z + y, z + 1, z + y + 1, z + y); }
return { nu: s, nv: t, L: q, C: r, n: y * (t + 1), uv: u, tri: v };
}
function e(q, r, s, t, u) {
var v = r - q.x, w = t - q.z, x = s - q.y, y, z, A, B = 1, C = 1, D = 1, E = q.r;
if (v < 0) { v = -v; B = -1; } if (x < 0) { x = -x; C = -1; } if (w < 0) { w = -w; D = -1; }
y = v - q.a + E; z = x - q.h + E; A = w - q.b + E;
if (y > 0 || z > 0 || A > 0) {
var F = y > 0 ? y : 0, G = z > 0 ? z : 0, H = A > 0 ? A : 0, I = Math.sqrt(F * F + G * G + H * H) || 1e-9;
u[0] = B * F / I; u[1] = C * G / I; u[2] = D * H / I; return I - E;
}
if (z >= y && z >= A) { u[0] = 0; u[1] = C; u[2] = 0; return z - E; }
if (y >= A) { u[0] = B; u[1] = 0; u[2] = 0; return y - E; }
u[0] = 0; u[1] = 0; u[2] = D; return A - E;
}
function f(q, r, s, t) {
var u = q.n, v = q.tri, w = v.length / 3, x, y; t = t || {};
this.g = q; this.n = u; this.f = s; this.x = new Float64Array(r); this.p = new Float64Array(r); this.v = new Float64Array(u * 3); this.w = new Float64Array(u); this.m = new Float64Array(u);
this.sub = c(t.sub, 10); this.dt = 1 / 60; this.grav = c(t.gravidade, 9.81); this.ar = c(t.ar, 1.2); this.corpos = t.corpos || []; this.chao = t.chao == null ? null : t.chao; this.folga = c(t.folga, 0.006);
this.mu = c(t.atrito, Math.max(0.5, c(s.atrito, 0.3) + 0.2)); this.auto = t.auto !== false; this.vento = null; this.fixos = null; this.mao = null; this.anc = null;
this.inv = new Float64Array(w * 4); this.k = new Float64Array(w * 3); var z = q.uv;
for (x = 0; x < w; x++) {
var A = v[x * 3], B = v[x * 3 + 1], C = v[x * 3 + 2], D = z[B * 2] - z[A * 2], E = z[B * 2 + 1] - z[A * 2 + 1], F = z[C * 2] - z[A * 2], G = z[C * 2 + 1] - z[A * 2 + 1], H = D * G - F * E, I = Math.abs(H) / 2, J = I * s.gsm / 3000;
this.inv[x * 4] = G / H; this.inv[x * 4 + 1] = -F / H; this.inv[x * 4 + 2] = -E / H; this.inv[x * 4 + 3] = D / H;
this.k[x * 3] = s.trama * I; this.k[x * 3 + 1] = s.urdume * I; this.k[x * 3 + 2] = s.cis * I; this.m[A] += J; this.m[B] += J; this.m[C] += J;
}
for (y = 0; y < u; y++) this.w[y] = 1 / this.m[y];
var K = {}, L = [], M;
for (x = 0; x < v.length; x += 3) for (M = 0; M < 3; M++) { var N = v[x + M], O = v[x + (M + 1) % 3], P = v[x + (M + 2) % 3], Q = N < O ? N * u + O : O * u + N; if (K[Q] == null) K[Q] = [N, O, P]; else L.push(K[Q][2], P, K[Q][0], K[Q][1]); }
this.D = new Uint32Array(L); var R = L.length / 4; this.kb = new Float64Array(R);
function S(aa, ba, ca) { return Math.abs((z[ba * 2] - z[aa * 2]) * (z[ca * 2 + 1] - z[aa * 2 + 1]) - (z[ca * 2] - z[aa * 2]) * (z[ba * 2 + 1] - z[aa * 2 + 1])) / 2; }
for (y = 0; y < R; y++) { var T = L[y * 4], U = L[y * 4 + 1], V = L[y * 4 + 2], W = L[y * 4 + 3], X = z[W * 2] - z[V * 2], Y = z[W * 2 + 1] - z[V * 2 + 1], Z = X * X + Y * Y, _ = (Y * Y - X * X) / Z, $ = Math.max(0.15 * Math.min(s.flexT, s.flexU), (s.flexT + s.flexU) / 2 + 0.75 * (s.flexT - s.flexU) * _); this.kb[y] = b * $ * Z / (S(V, W, T) + S(V, W, U)); }
this.lM = new Float64Array(w * 3); this.lD = new Float64Array(R); this.raio = Math.min(q.L / q.nu, q.C / q.nv) * 0.85; this.grossura = c(t.grossura, 0.004);
}
var g = f.prototype;
g.quadro = function () { var q = this.dt / this.sub, r; if (this.vento) this._vento(); if (this.auto) this._pares(); for (r = 0; r < this.sub; r++) this._passo(q); };
g._passo = function (q) {
var r = this.x, s = this.v, t = this.p, u = this.w, v = this.n, w = this.grav * q, x = Math.exp(-(this.ar + c(this.f.amort, 1)) * q), y, z, A = 1 / q;
for (y = 0; y < v; y++) { z = y * 3; t[z] = r[z]; t[z + 1] = r[z + 1]; t[z + 2] = r[z + 2]; if (!u[y]) continue; s[z] *= x; s[z + 1] = s[z + 1] * x - w; s[z + 2] *= x; r[z] += s[z] * q; r[z + 1] += s[z + 1] * q; r[z + 2] += s[z + 2] * q; }
if (this.fixos) this._fixa(q);
this.lM.fill(0); this.lD.fill(0);
this._membrana(q * q); this._flexao(q * q);
if (this.anc) this._ancora(q);
if (this.auto && this.par) this._afasta();
if (this.mao) this._mao();
this._contato();
for (y = 0; y < v; y++) { z = y * 3; var B = (r[z] - t[z]) * A, C = (r[z + 1] - t[z + 1]) * A, D = (r[z + 2] - t[z + 2]) * A, E = B * B + C * C + D * D; if (E > 36) { E = 6 / Math.sqrt(E); B *= E; C *= E; D *= E; } s[z] = B; s[z + 1] = C; s[z + 2] = D; }
};
g._membrana = function (q) {
var r = this.x, s = this.w, t = this.g.tri, u = this.inv, v = this.k, w = this.lM, x = t.length / 3, y = c(this.f.compr, 0.25), z, A;
for (z = 0; z < x; z++) {
var B = t[z * 3] * 3, C = t[z * 3 + 1] * 3, D = t[z * 3 + 2] * 3, E = s[B / 3], F = s[C / 3], G = s[D / 3], H = u[z * 4], I = u[z * 4 + 1], J = u[z * 4 + 2], K = u[z * 4 + 3]; if (E + F + G === 0) continue;
for (A = 0; A < 3; A++) {
var L = r[C] - r[B], M = r[C + 1] - r[B + 1], N = r[C + 2] - r[B + 2], O = r[D] - r[B], P = r[D + 1] - r[B + 1], Q = r[D + 2] - r[B + 2], R, S, T = v[z * 3 + A], U, V, W, X, Y, Z, _, $, aa, ba, ca, da;
if (A !== 1) { U = L * H + O * J; V = M * H + P * J; W = N * H + Q * J; }
if (A !== 0) { X = L * I + O * K; Y = M * I + P * K; Z = N * I + Q * K; }
if (A === 0) { S = Math.sqrt(U * U + V * V + W * W) || 1e-12; R = S - 1; S = 1 / S; _ = H * U * S; $ = H * V * S; aa = H * W * S; ba = J * U * S; ca = J * V * S; da = J * W * S; if (R < 0) T *= y; }
else if (A === 1) { S = Math.sqrt(X * X + Y * Y + Z * Z) || 1e-12; R = S - 1; S = 1 / S; _ = I * X * S; $ = I * Y * S; aa = I * Z * S; ba = K * X * S; ca = K * Y * S; da = K * Z * S; if (R < 0) T *= y; }
else { R = U * X + V * Y + W * Z; _ = H * X + I * U; $ = H * Y + I * V; aa = H * Z + I * W; ba = J * X + K * U; ca = J * Y + K * V; da = J * Z + K * W; }
var ea = -_ - ba, fa = -$ - ca, ga = -aa - da, ha = E * (ea * ea + fa * fa + ga * ga) + F * (_ * _ + $ * $ + aa * aa) + G * (ba * ba + ca * ca + da * da); if (!(ha > 0)) continue;
var ia = 1 / (T * q), ja = z * 3 + A, ka = (-R - ia * w[ja]) / (ha + ia), la = ka * E, ma = ka * F, na = ka * G; w[ja] += ka;
r[B] += la * ea; r[B + 1] += la * fa; r[B + 2] += la * ga; r[C] += ma * _; r[C + 1] += ma * $; r[C + 2] += ma * aa; r[D] += na * ba; r[D + 1] += na * ca; r[D + 2] += na * da;
}
}
};
g._flexao = function (q) {
var r = this.x, s = this.w, t = this.D, u = this.kb, v = this.lD, w = u.length, x = this.rep, y;
for (y = 0; y < w; y++) {
var z = t[y * 4], A = t[y * 4 + 1], B = t[y * 4 + 2], C = t[y * 4 + 3], D = s[z], E = s[A], F = s[B], G = s[C], H = u[y]; if (D + E + F + G === 0) continue;
var I = z * 3, J = A * 3, K = B * 3, L = C * 3, M = r[L] - r[K], N = r[L + 1] - r[K + 1], O = r[L + 2] - r[K + 2], P = Math.sqrt(M * M + N * N + O * O); if (P < 1e-9) continue;
var Q = r[I] - r[K], R = r[I + 1] - r[K + 1], S = r[I + 2] - r[K + 2], T = r[I] - r[L], U = r[I + 1] - r[L + 1], V = r[I + 2] - r[L + 2], W = r[J] - r[K], X = r[J + 1] - r[K + 1], Y = r[J + 2] - r[K + 2], Z = r[J] - r[L], _ = r[J + 1] - r[L + 1], $ = r[J + 2] - r[L + 2];
var aa = R * V - S * U, ba = S * T - Q * V, ca = Q * U - R * T, da = _ * Y - $ * X, ea = $ * W - Z * Y, fa = Z * X - _ * W, ga = aa * aa + ba * ba + ca * ca, ha = da * da + ea * ea + fa * fa; if (ga < 1e-18 || ha < 1e-18) continue;
var ia = 1 / Math.sqrt(ga * ha), ja = (aa * da + ba * ea + ca * fa) * ia, ka = ((ba * fa - ca * ea) * M + (ca * da - aa * fa) * N + (aa * ea - ba * da) * O) * ia / P, la = Math.atan2(ka, ja), ma = x ? la - x[y] : la; if (Math.abs(ma) < 1e-9) continue;
if (Math.abs(la) > 1.9) H = H * 25 + 1.2e-4 * (Math.abs(la) - 1.9);
var na = P / ga, oa = P / ha, pa = (T * M + U * N + V * O) / P / ga, qa = (Z * M + _ * N + $ * O) / P / ha, ra = (Q * M + R * N + S * O) / P / ga, sa = (W * M + X * N + Y * O) / P / ha;
var ta = pa * aa + qa * da, ua = pa * ba + qa * ea, va = pa * ca + qa * fa, wa = -ra * aa - sa * da, xa = -ra * ba - sa * ea, ya = -ra * ca - sa * fa;
var za = D * na * na * ga + E * oa * oa * ha + F * (ta * ta + ua * ua + va * va) + G * (wa * wa + xa * xa + ya * ya), Aa = 1 / (H * q), Ba = (ma - Aa * v[y]) / (za + Aa); v[y] += Ba;
var Ca = Ba * D * na, Da = Ba * E * oa, Ea = Ba * F, Fa = Ba * G;
r[I] += Ca * aa; r[I + 1] += Ca * ba; r[I + 2] += Ca * ca; r[J] += Da * da; r[J + 1] += Da * ea; r[J + 2] += Da * fa; r[K] += Ea * ta; r[K + 1] += Ea * ua; r[K + 2] += Ea * va; r[L] += Fa * wa; r[L + 1] += Fa * xa; r[L + 2] += Fa * ya;
}
};
g.vinca = function (q, r) {
var s = this.g.uv, t = this.D, u = this.n, v = this.kb.length, w = this.g.L, x = this.g.C, y = new Float64Array(u), z = r || 7, A, B, C = Math.round(w * x * 42); function D() { z = z * 16807 % 2147483647; return z / 2147483647; } D();
for (A = 0; A < C; A++) { var E = D() * w, F = D() * x, G = D() * 6.2832, H = 0.1 + 0.32 * D(), I = 0.022 + 0.022 * D(), J = (0.006 + 0.011 * D()) * (D() < 0.3 ? -1 : 1), K = Math.cos(G), L = Math.sin(G), M = (D() - 0.5) * 1.6 / H; for (B = 0; B < u; B++) { var N = s[B * 2] - E, O = s[B * 2 + 1] - F, P = (N * K + O * L) * 2 / H; if (P < -1 || P > 1) continue; var Q = (-N * L + O * K - M * (P * H / 2) * (P * H / 2)) / I; if (Q > 3 || Q < -3) continue; y[B] += J * (1 - P * P) * Math.exp(-Q * Q); } }
this.rep = new Float64Array(v); if (this.kb0) this.kb.set(this.kb0); else this.kb0 = this.kb.slice();
for (B = 0; B < v; B++) { var R = t[B * 4], S = t[B * 4 + 1], T = t[B * 4 + 2], U = t[B * 4 + 3], V = s[U * 2] - s[T * 2], W = s[U * 2 + 1] - s[T * 2 + 1], X = Math.sqrt(V * V + W * W), Y = ((s[R * 2] - s[T * 2]) * W - (s[R * 2 + 1] - s[T * 2 + 1]) * V) / X, Z = ((s[S * 2] - s[T * 2]) * W - (s[S * 2 + 1] - s[T * 2 + 1]) * V) / X, _ = ((s[R * 2] - s[T * 2]) * V + (s[R * 2 + 1] - s[T * 2 + 1]) * W) / X / X, $ = ((s[S * 2] - s[T * 2]) * V + (s[S * 2 + 1] - s[T * 2 + 1]) * W) / X / X, aa = (y[R] - y[T] - (y[U] - y[T]) * _) / Math.abs(Y), ba = (y[S] - y[T] - (y[U] - y[T]) * $) / Math.abs(Z);
var ca = (Math.atan(aa) + Math.atan(ba)) * (Y > 0 ? 1 : -1) * q; this.rep[B] = ca; this.kb[B] = this.kb0[B] * (1 + Math.min(5, Math.abs(ca) * 9)); }
return this;
};
g._contato = function () {
var q = this.x, r = this.p, s = this.w, t = this.n, u = this.folga, v = this.corpos, w, x = this.mao && this.mao.leve, y = [0, 0, 0], z, A, B = this.chao == null ? -1e9 : this.chao + u;
for (z = 0; z < t; z++) {
if (!s[z]) continue; var C = z * 3; w = x && x[z] ? Math.min(this.mu, 0.35) : this.mu;
for (A = 0; A < v.length; A++) { var D = v[A]; if (Math.abs(q[C] - D.x) > D.a + u || Math.abs(q[C + 1] - D.y) > D.h + u || Math.abs(q[C + 2] - D.z) > D.b + u) continue; var E = u - e(D, q[C], q[C + 1], q[C + 2], y); if (E > 0) this._empurra(C, y[0], y[1], y[2], Math.min(E, 0.012), D.mu || w); }
if (q[C + 1] < B) this._empurra(C, 0, 1, 0, B - q[C + 1], w);
}
void r;
};
g._empurra = function (q, r, s, t, u, v) {
var w = this.x, x = this.p; w[q] += r * u; w[q + 1] += s * u; w[q + 2] += t * u;
var y = w[q] - x[q], z = w[q + 1] - x[q + 1], A = w[q + 2] - x[q + 2], B = y * r + z * s + A * t, C = y - B * r, D = z - B * s, E = A - B * t, F = Math.sqrt(C * C + D * D + E * E); if (F < 1e-12) return;
var G = Math.min(1, v * u / F); w[q] -= C * G; w[q + 1] -= D * G; w[q + 2] -= E * G;
};
g._pares = function () {
var q = this.x, r = this.n, s = this.raio, t = 1 / (s * 1.5), u = {}, v = [], w, x, y, z, A, B = this.g.nu + 1, C = s * s * 2.25;
for (w = 0; w < r; w++) { A = (Math.floor(q[w * 3] * t) + 512) * 1048576 + (Math.floor(q[w * 3 + 1] * t) + 512) * 1024 + Math.floor(q[w * 3 + 2] * t) + 512; (u[A] = u[A] || []).push(w); }
for (w = 0; w < r; w++) { var D = Math.floor(q[w * 3] * t) + 512, E = Math.floor(q[w * 3 + 1] * t) + 512, F = Math.floor(q[w * 3 + 2] * t) + 512, G = w % B, H = (w - G) / B;
for (x = -1; x <= 1; x++) for (y = -1; y <= 1; y++) for (z = -1; z <= 1; z++) { var I = u[(D + x) * 1048576 + (E + y) * 1024 + F + z]; if (!I) continue; for (A = 0; A < I.length; A++) { var J = I[A]; if (J <= w) continue; var K = J % B; if (Math.abs(K - G) < 3 && Math.abs((J - K) / B - H) < 3) continue; var L = q[w * 3] - q[J * 3], M = q[w * 3 + 1] - q[J * 3 + 1], N = q[w * 3 + 2] - q[J * 3 + 2]; if (L * L + M * M + N * N < C) v.push(w, J); } } }
this.par = v;
};
g._afasta = function () { var q = this.par, r = this.x, s = this.w, t = this.raio, u; for (u = 0; u < q.length; u += 2) { var v = q[u] * 3, w = q[u + 1] * 3, x = r[v] - r[w], y = r[v + 1] - r[w + 1], z = r[v + 2] - r[w + 2], A = x * x + y * y + z * z; if (A >= t * t || A < 1e-14) continue; A = Math.sqrt(A); var B = s[q[u]] + s[q[u + 1]]; if (!B) continue; var C = Math.min(t - A, 0.0015) / A / B, D = C * s[q[u]], E = C * s[q[u + 1]]; r[v] += x * D; r[v + 1] += y * D; r[v + 2] += z * D; r[w] -= x * E; r[w + 1] -= y * E; r[w + 2] -= z * E; } };
g.pega = function (q, r) {
var s = this.g.uv, t = this.x, u = [], v = [], w = [], x, y = c(r, 0.12), z = new Uint8Array(this.n);
for (x = 0; x < this.n; x++) { var A = s[x * 2] - s[q * 2], B = s[x * 2 + 1] - s[q * 2 + 1], C = Math.sqrt(A * A + B * B) / y; if (C < 1.8) z[x] = 1; if (C < 1) { C = 1 - C * C; u.push(x); v.push(C * C); w.push(t[x * 3], t[x * 3 + 1], t[x * 3 + 2]); } }
this.mao = { leve: z, i: q, id: u, pe: v, ba: w, d: [0, 0, 0], c: [t[q * 3], t[q * 3 + 1], t[q * 3 + 2]] }; return u.length;
};
g.leva = function (q, r, s) { var t = this.mao; if (t) t.d = [q - t.c[0], r - t.c[1], s - t.c[2]]; };
g.solta = function () { var q = this.mao, r; this.mao = null; if (q) for (r = 0; r < q.id.length; r++) this.v.fill(0, q.id[r] * 3, q.id[r] * 3 + 3); };
g._mao = function () { var q = this.mao, r = this.x, s = this.w, t; for (t = 0; t < q.id.length; t++) { var u = q.id[t]; if (!s[u]) continue; var v = u * 3, w = q.ba[t * 3] + q.d[0] - r[v], x = q.ba[t * 3 + 1] + q.d[1] - r[v + 1], y = q.ba[t * 3 + 2] + q.d[2] - r[v + 2], z = Math.sqrt(w * w + x * x + y * y); if (z < 1e-9) continue; var A = Math.min(0.3 * q.pe[t], 0.0025 * q.pe[t] / z); r[v] += w * A; r[v + 1] += x * A; r[v + 2] += y * A; } };
g.prende = function (q) { var r; this.fixos = q; for (r = 0; r < this.n; r++) this.w[r] = 1 / this.m[r]; for (r = 0; r < q.length; r += 4) this.w[q[r]] = 0; };
g._fixa = function (q) { var r = this.fixos, s = this.x, t, u = 3 * q; for (t = 0; t < r.length; t += 4) { var v = r[t] * 3, w = r[t + 1] - s[v], x = r[t + 2] - s[v + 1], y = r[t + 3] - s[v + 2], z = Math.sqrt(w * w + x * x + y * y), A = z > u ? u / z : 1; s[v] += w * A; s[v + 1] += x * A; s[v + 2] += y * A; } };
g.ancora = function (q, r) { this.anc = q ? { a: q, k: c(r, 0.02) } : null; };
g._ancora = function () { var q = this.anc.a, r = this.anc.k, s = this.x, t = this.w, u, v = this.n * 3; for (u = 0; u < v; u++) if (t[(u / 3) | 0]) s[u] += Math.max(-0.002, Math.min(0.002, (q[u] - s[u]) * r)); };
g._vento = function () { var q = this.vento, r = this.x, s = this.v, t = this.w, u = this.g.tri, v; for (v = 0; v < u.length; v += 3) { var w = u[v] * 3, x = u[v + 1] * 3, y = u[v + 2] * 3, z = r[x] - r[w], A = r[x + 1] - r[w + 1], B = r[x + 2] - r[w + 2], C = r[y] - r[w], D = r[y + 1] - r[w + 1], E = r[y + 2] - r[w + 2], F = A * E - B * D, G = B * C - z * E, H = z * D - A * C, I = Math.sqrt(F * F + G * G + H * H); if (I < 1e-12) continue; F /= I; G /= I; H /= I; var J = ((s[w] + s[x] + s[y]) / 3 - q[0]) * F + ((s[w + 1] + s[x + 1] + s[y + 1]) / 3 - q[1]) * G + ((s[w + 2] + s[x + 2] + s[y + 2]) / 3 - q[2]) * H, K = -0.6 * 1.1 * (I / 2) * J * Math.abs(J) / 3, L; for (L = 0; L < 3; L++) { var M = u[v + L] * 3, N = K * t[u[v + L]] * this.dt, O = Math.abs(J); N = Math.max(-O, Math.min(O, N)); s[M] += F * N; s[M + 1] += G * N; s[M + 2] += H * N; } } };
g.energia = function () { var q = 0, r, s = this.v; for (r = 0; r < this.n; r++) q += this.m[r] * (s[r * 3] * s[r * 3] + s[r * 3 + 1] * s[r * 3 + 1] + s[r * 3 + 2] * s[r * 3 + 2]) / 2; return q; };
g.alongamento = function () { var q = this.x, r = this.g.tri, s = this.inv, t = [], u, v; for (u = 0; u < r.length / 3; u++) { var w = r[u * 3] * 3, x = r[u * 3 + 1] * 3, y = r[u * 3 + 2] * 3, z = 0, A = 0, B = 0; for (v = 0; v < 3; v++) { var C = q[x + v] - q[w + v], D = q[y + v] - q[w + v], E = C * s[u * 4] + D * s[u * 4 + 2], F = C * s[u * 4 + 1] + D * s[u * 4 + 3]; z += E * E; A += F * F; B += E * F; } t.push(Math.sqrt((z + A) / 2 + Math.sqrt((z - A) * (z - A) / 4 + B * B))); } t.sort(function (G, H) { return G - H; }); return { max: t[t.length - 1], p99: t[Math.floor(t.length * 0.99)] }; };
g.dentro = function () { var q = [0, 0, 0], r = 0, s, t, u = this.x; for (s = 0; s < this.n; s++) for (t = 0; t < this.corpos.length; t++) r = Math.max(r, -e(this.corpos[t], u[s * 3], u[s * 3 + 1], u[s * 3 + 2], q)); return r; };
var h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function i(q, r, s) {
var t = 0.001, u, v = []; for (u = 0; u < q.length; u++) t = Math.max(t, Math.abs(q[u])); var w = Math.max(500, Math.min(20000, Math.floor(32000 / t))), x = "2:" + r + ":" + s + ":" + w + ":";
for (u = 0; u < q.length; u++) { var y = Math.max(-32768, Math.min(32767, Math.round(q[u] * w))) & 65535; v.push(y >> 8, y & 255); } while (v.length % 3) v.push(0);
for (u = 0; u < v.length; u += 3) { var z = v[u] << 16 | v[u + 1] << 8 | v[u + 2]; x += h.charAt(z >> 18) + h.charAt(z >> 12 & 63) + h.charAt(z >> 6 & 63) + h.charAt(z & 63); } return x;
}
var j = null;
function k(q, r, s) {
var t = r + 1, u = t * (s + 1), v = new Int32Array(u * 3), w = [], x, y, z; if (q.length !== u * 3) return i(q, r, s);
for (x = 0; x < u * 3; x++) v[x] = Math.max(-32000, Math.min(32000, Math.round(q[x] * 5000)));
for (x = 0; x < u; x++) for (y = 0; y < 3; y++) { var A = v[x * 3 + y] - l(v, x, y, t); if (A > -128 && A < 128) w.push(A & 255); else { var B = v[x * 3 + y] & 65535; w.push(128, B >> 8, B & 255); } }
z = "3:" + r + ":" + s + ":" + w.length + ":"; while (w.length % 3) w.push(0);
for (x = 0; x < w.length; x += 3) { var C = w[x] << 16 | w[x + 1] << 8 | w[x + 2]; z += h.charAt(C >> 18) + h.charAt(C >> 12 & 63) + h.charAt(C >> 6 & 63) + h.charAt(C & 63); } return z;
}
function l(q, r, s, t) { var u = r % t, v = r * 3 + s; return u > 1 ? 2 * q[v - 3] - q[v - 6] : u ? q[v - 3] + (r >= t ? q[v - t * 3] - q[v - t * 3 - 3] : 0) : r >= t ? q[v - t * 3] : 0; }
function m(q) {
var r = /^3:(\d+):(\d+):(\d+):([A-Za-z0-9+\/]+)$/.exec(q); if (!r) return null; var s = +r[1], t = +r[2], u = +r[3], v = n(r[4]), w = (s + 1) * (t + 1), x, y, z = 0; if (s < 2 || t < 2 || w > 200000 || r[4].length !== Math.ceil(u / 3) * 4) return null;
var A = new Int32Array(w * 3), B = new Float64Array(w * 3); for (x = 0; x < w; x++) for (y = 0; y < 3; y++) { if (z >= u) return null; var C = v[z++]; if (C === 128) { if (z + 2 > u) return null; C = v[z] << 8 | v[z + 1]; z += 2; A[x * 3 + y] = C > 32767 ? C - 65536 : C; } else A[x * 3 + y] = l(A, x, y, s + 1) + (C > 127 ? C - 256 : C); B[x * 3 + y] = A[x * 3 + y] / 5000; }
return z === u ? { nu: s, nv: t, x: B } : null;
}
function n(q) {
var r, s; if (!j) { j = {}; for (r = 0; r < 64; r++) j[h.charAt(r)] = r; }
var t = new Uint8Array(Math.floor(q.length / 4) * 3); for (r = s = 0; r + 3 < q.length; r += 4) { var u = j[q.charAt(r)] << 18 | j[q.charAt(r + 1)] << 12 | j[q.charAt(r + 2)] << 6 | j[q.charAt(r + 3)]; t[s++] = u >> 16 & 255; t[s++] = u >> 8 & 255; t[s++] = u & 255; } return t;
}
function o(q, r) {
if (/^3:/.test(String(q || ""))) return m(String(q));
var s = /^2:(\d+):(\d+):(\d+):([A-Za-z0-9+\/]+)$/.exec(String(q || "")); if (!s) return null; var t = +s[1], u = +s[2], v = +s[3], w = r || (t + 1) * (u + 1) * 3, x = s[4], y; if (t < 2 || u < 2 || v < 1 || x.length !== Math.ceil(w * 2 / 3) * 4) return null;
var z = n(x);
var A = new Float64Array(w); for (y = 0; y < w; y++) { var B = z[y * 2] << 8 | z[y * 2 + 1]; A[y] = (B > 32767 ? B - 65536 : B) / v; } return { nu: t, nv: u, x: A };
}
var p = { grade: d, cria: function (q, r, s, t) { return new f(q, r, s, t); }, guarda: i, guardaLeve: k, abre: o, _dist: e };
a.TecidoVivo = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : this);
