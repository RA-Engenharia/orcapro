/*RA:eccadc6d3f4c73fcad8a84fc23227c85:e9b808b7b0e3bdde30d26ee5f0ed5633*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = {};
function d(u) { return function () { u = (u * 16807) % 2147483647; return u / 2147483647; }; }
function e(u, v, w) {
var x = new Float32Array(v * v), y = new Float32Array(u * u), z, A; for (z = 0; z < v * v; z++) x[z] = w() * 2 - 1;
var B = [], C = []; for (z = 0; z < u; z++) { var D = z * v / u, E = Math.floor(D), F = D - E; B.push(E); C.push(F * F * (3 - 2 * F)); }
for (A = 0; A < u; A++) { var G = B[A] * v, H = ((B[A] + 1) % v) * v, I = C[A]; for (z = 0; z < u; z++) { var J = B[z], K = (J + 1) % v, L = C[z]; y[A * u + z] = (x[G + J] * (1 - L) + x[G + K] * L) * (1 - I) + (x[H + J] * (1 - L) + x[H + K] * L) * I; } }
return y;
}
function f(u, v, w) { var x = new Float32Array(u * u); v.forEach(function (y) { var z = e(u, y[0], w), A; for (A = 0; A < x.length; A++) x[A] += z[A] * y[1]; }); return x; }
function g(u, v, w, x, y) {
var z = new Float32Array(u * u), A = new Float32Array(u * u), B = u / v, C, D, E, F, G = [], H = [], I = [], J = [];
for (C = 0; C < v; C++) { G.push(1 + x.falha * (y() * 2 - 1)); H.push(1 + x.falha * (y() * 2 - 1)); I.push(1 + x.tom * (y() * 2 - 1)); J.push(1 + x.tom * (y() * 2 - 1)); }
var K = Math.max(4, Math.round(v / 14)), L = []; for (C = 0; x.flama && C < v * K * 2; C++) L.push(Math.pow(y(), 2.2) * 2 - 0.62);
function M(ja, ka, la) { var ma = ka / v * K + (ja * 0.618) % 1 * K, na = Math.floor(ma), oa = ma - na; oa = oa * oa * (3 - 2 * oa); la = la * v * K + ja * K; return x.flama * (L[la + (na % K + K) % K] * (1 - oa) + L[la + ((na + 1) % K + K) % K] * oa); }
var N = e(u, Math.max(4, Math.round(v / 6)), y), O = e(u, Math.max(4, Math.round(v / 5)), y), P = e(u, Math.min(u / 2, v * 2), y);
for (F = 0; F < u; F++) for (E = 0; E < u; E++) {
var Q = F * u + E, R = (E + N[Q] * B * x.torto) / B, S = (F + O[Q] * B * x.torto) / B, T = Math.floor(R), U = Math.floor(S), V = R - T - 0.5, W = S - U - 0.5; T = (T % v + v) % v; U = (U % v + v) % v;
var X = 0.5 * Math.min(1.12, G[T] * (1 + x.falha * 0.7 * O[Q])), Y = 0.5 * Math.min(1.12, H[U] * (1 + x.falha * 0.7 * N[Q])), Z = V / X, _ = W / Y;
var $ = Math.abs(Z) < 1 ? Math.sqrt(1 - Z * Z) : -1, aa = Math.abs(_) < 1 ? Math.sqrt(1 - _ * _) : -1, ba = w(T, U), ca = Math.cos(W * Math.PI), da = Math.cos(V * Math.PI);
var ea = $ < 0 ? -1 : $ * 0.55 + (ba ? 0.45 : -0.45) * ca, fa = aa < 0 ? -1 : aa * 0.55 + (ba ? -0.45 : 0.45) * da, ga = ea > fa, ha = Math.max(ea, fa, -0.7);
var ia = x.torc * Math.sin((ga ? S * 3.1 + Z * 1.2 : R * 3.1 + _ * 1.2) * b);
z[Q] = (ha + ia * 0.35 + P[Q] * x.pelo) * x.alto; A[Q] = (x.flama ? 1 + (ga ? M(T, S, 0) : M(U, R, 1)) : 1) * (ga ? I[T] : J[U]) * (1 + 0.16 * Math.max(-0.7, ha) + ia * 0.12 + P[Q] * x.pelo * 0.5) * (ha <= -0.7 ? 0.72 : 1);
}
return { n: u, alt: z, cor: A, buraco: null };
}
function h(u, v, w, x, y, z) {
var A = new Float32Array(u * u).fill(-1), B = new Float32Array(u * u).fill(0.62), C, D, E;
for (C = 0; C < v; C++) {
var F = y() * u, G = y() * u, H = w + (x - w) * y(), I = 1 + z.tom * (y() * 2 - 1), J = y() * 0.8, K = y() * b, L = Math.cos(K), M = Math.sin(K), N = 0.6 + 0.4 * y(), O = Math.ceil(H * 1.3);
for (E = -O; E <= O; E++) for (D = -O; D <= O; D++) { var P = (D * L + E * M) / H, Q = (-D * M + E * L) / (H * N), R = Math.sqrt(P * P + Q * Q); if (R >= 1) continue; var S = Math.abs(R - 0.62) / 0.38, T = J + (S < 1 ? Math.sqrt(1 - S * S) : 0) * 0.9 - 0.15, U = ((Math.floor(G) + E) % u + u) % u * u + ((Math.floor(F) + D) % u + u) % u; if (T > A[U]) { A[U] = T; B[U] = I * (0.8 + 0.2 * T) * (1 + 0.1 * Math.sin(Math.atan2(Q, P) * 9 + R * 6)); } }
}
for (D = 0; D < A.length; D++) A[D] *= z.alto; return { n: u, alt: A, cor: B, buraco: null };
}
function i(u, v, w, x) {
var y = [], z = new Float32Array(u * u), A = new Float32Array(u * u), B, C, D, E, F = u / v, G = e(u, 9, w), H = e(u, 9, w), I = f(u, [[5, 0.6], [11, 0.4]], w), J = e(u, u / 4, w);
for (C = 0; C < v; C++) for (B = 0; B < v; B++) y.push([(B + 0.1 + 0.8 * w()) * F, (C + 0.1 + 0.8 * w()) * F, w()]);
for (E = 0; E < u; E++) for (D = 0; D < u; D++) {
var K = E * u + D, L = D + G[K] * F * 0.5, M = E + H[K] * F * 0.5, N = Math.floor(L / F), O = Math.floor(M / F), P = 1e9, Q = 1e9, R = 0, S, T;
for (T = -1; T <= 1; T++) for (S = -1; S <= 1; S++) { var U = N + S, V = O + T, W = y[((V % v + v) % v) * v + ((U % v + v) % v)], X = L - W[0] - Math.floor(U / v) * u, Y = M - W[1] - Math.floor(V / v) * u, Z = Math.sqrt(X * X + Y * Y); if (Z < P) { Q = P; P = Z; R = W[2]; } else if (Z < Q) Q = Z; }
var _ = Math.min(1, (Q - P) / (F * 0.34)); _ = _ * (2 - _); z[K] = (_ * (0.75 + 0.35 * R) + 0.5 * I[K] + 0.06 * J[K]) * x; A[K] = 0.84 + 0.16 * _ + 0.07 * I[K] + 0.02 * J[K];
}
return { n: u, alt: z, cor: A, buraco: null };
}
function j(u, v, w) { var x = e(u, u / 2, v), y = e(u, Math.round(u / 6), v), z = f(u, [[3, 0.5], [6, 0.35], [13, 0.2]], v), A = new Float32Array(u * u), B = new Float32Array(u * u), C; for (C = 0; C < A.length; C++) { A[C] = (x[C] * 0.5 + y[C] * 0.3 + z[C] * w.larg) * w.alto; B[C] = 1 + x[C] * 0.06 + y[C] * 0.05 + z[C] * w.mancha; } return { n: u, alt: A, cor: B, buraco: null }; }
function k(u, v, w, x) { var y = new Float32Array(u * u), z = new Float32Array(u * u), A, B, C = e(u, v, x); for (B = 0; B < u; B++) for (A = 0; A < u; A++) { var D = B * u + A, E = A * v / u, F = E - Math.floor(E) - 0.5, G = B * w / u + Math.abs(F) * 1.5, H = G - Math.floor(G) - 0.5, I = 1 - Math.pow((Math.abs(F) - 0.25) / 0.25, 2), J = Math.max(0, I) * (0.55 + 0.45 * Math.cos(H * b)); y[D] = J * 0.16; z[D] = 0.84 + 0.2 * J + 0.05 * C[D]; } return { n: u, alt: y, cor: z, buraco: null }; }
function l(u, v) {
var w = new Float32Array(u * u), x = new Float32Array(u * u), y = new Float32Array(u * u), z, A, B, C = [], D, E;
for (D = 0; D < 4; D++) for (E = 0; E < 4; E++) { var F = (E + 0.5 + (D % 2 ? 0.5 : 0)) * u / 4, G = (D + 0.5) * u / 4; C.push([F, G, u * (0.062 + 0.022 * v()), v() * 6, 6]); for (B = 0; B < 4; B++) C.push([F + u * 0.095 * Math.cos(B * 1.57 + 0.7), G + u * 0.095 * Math.sin(B * 1.57 + 0.7), u * 0.03, B * 1.57 + v(), 2]); }
for (B = 0; B < 34; B++) C.push([v() * u, v() * u, u * (0.012 + 0.009 * v()), v() * 6, 5]);
var H = u / 64; for (A = 0; A < u; A++) for (z = 0; z < u; z++) { var I = Math.abs(((z + A) / H) % 1 - 0.5), J = Math.abs((((z - A) / H) % 1 + 1) % 1 - 0.5), K = Math.max(0, 1 - Math.min(0.5 - I, 0.5 - J) / 0.17); B = A * u + z; w[B] = K > 0.25 ? 1 : 0; x[B] = K * 0.1; y[B] = 0.9 + 0.1 * K; }
C.forEach(function (L) { var M = Math.ceil(L[2] * 1.15), N, O; for (O = -M; O <= M; O++) for (N = -M; N <= M; N++) { var P = Math.sqrt(N * N + O * O) / L[2], Q = Math.atan2(O, N) + L[3], R = Math.abs(Math.cos(Q * L[4] / 2)), S = 0.35 + 0.65 * Math.pow(R, 0.6); if (P > S) continue; var T = P / S, U = ((Math.floor(L[1]) + O) % u + u) % u * u + ((Math.floor(L[0]) + N) % u + u) % u; w[U] = T > 0.8 || R > 0.3 || P < 0.2 ? 1 : 0; x[U] = 0.14 + 0.16 * (T > 0.78 ? 1 : 0.5 + 0.2 * Math.sin(T * 30)); y[U] = T > 0.78 ? 1.04 : 0.94 + 0.05 * Math.sin(T * 30); } });
return { n: u, alt: x, cor: y, buraco: w };
}
function m(u, v) { return (u + v) % 2 === 0; }
var n = {
linho: [0.22, function (u) { return g(2048, 312, m, { flama: 0.1, falha: 0.4, tom: 0.06, torto: 0.25, torc: 0.1, pelo: 0.25, alto: 0.14 }, u); }],
linhao: [0.3, function (u) { return g(2048, 232, m, { flama: 0.2, falha: 0.34, tom: 0.1, torto: 0.25, torc: 0.28, pelo: 0.3, alto: 0.3 }, u); }],
percal: [0.064, function (u) { return g(1024, 256, m, { falha: 0.12, tom: 0.025, torto: 0.1, torc: 0, pelo: 0.15, alto: 0.05 }, u); }],
sarja: [0.1, function (u) { return g(1024, 168, function (v, w) { return ((v + w) % 3) !== 0; }, { falha: 0.14, tom: 0.07, torto: 0.1, torc: 0.15, pelo: 0.2, alto: 0.15 }, u); }],
cetim: [0.064, function (u) { return g(1024, 240, function (v, w) { return ((v * 3 + w) % 5) !== 0; }, { falha: 0.05, tom: 0.02, torto: 0.05, torc: 0, pelo: 0.05, alto: 0.022 }, u); }],
voil: [0.064, function (u) { var v = g(1024, 128, m, { falha: 0.2, tom: 0.03, torto: 0.15, torc: 0, pelo: 0.1, alto: 0.05 }, u); return v; }],
chenile: [0.2, function (u) { return g(1024, 92, m, { falha: 0.3, tom: 0.17, torto: 0.45, torc: 0.35, pelo: 0.7, alto: 0.34 }, u); }],
boucle: [0.2, function (u) { return h(1024, 9000, 9, 19, u, { tom: 0.09, alto: 1.1 }); }],
veludo: [0.3, function (u) { return j(1024, u, { alto: 0.16, larg: 0.5, mancha: 0.16 }); }],
suede: [0.24, function (u) { return j(1024, u, { alto: 0.12, larg: 0.3, mancha: 0.12 }); }],
malha: [0.1, function (u) { return k(1024, 84, 112, u); }],
couro: [0.16, function (u) { return i(1024, 74, u, 0.3); }],
renda: [0.16, function (u) { return l(1024, u); }]
};
function o(u) { if (!n[u]) return null; if (c[u]) return c[u]; var v = n[u][1](d(7919 + u.length * 131 + u.charCodeAt(0) * 17)), w = 0, x, y = v.cor.length; for (x = 0; x < y; x++) w += v.cor[x]; w /= y; for (x = 0; x < y; x++) v.cor[x] /= w; v.m = n[u][0]; return (c[u] = v); }
function p(u, v, w) { var x = new Uint8ClampedArray(v * v * 4), y, z, A = 1 / (2 * w); for (z = 0; z < v; z++) { var B = ((z + v - 1) % v) * v, C = ((z + 1) % v) * v, D = z * v; for (y = 0; y < v; y++) { var E = (u[D + (y + 1) % v] - u[D + (y + v - 1) % v]) * A, F = (u[C + y] - u[B + y]) * A, G = 1 / Math.sqrt(E * E + F * F + 1), H = (D + y) * 4; x[H] = 127.5 - 127.5 * E * G; x[H + 1] = 127.5 - 127.5 * F * G; x[H + 2] = 127.5 + 127.5 * G; x[H + 3] = 255; } } return x; }
function q(u) {
var v = o(u); if (!v) return null; var w = v.n, x = w * w, y = new Uint8ClampedArray(x * 4), z, A = 0; for (z = 0; z < x; z++) A = Math.max(A, v.cor[z]);
for (z = 0; z < x; z++) { var B = v.cor[z] / A, C = 255 * (B <= 0.0031308 ? 12.92 * B : 1.055 * Math.pow(B, 1 / 2.4) - 0.055); y[z * 4] = y[z * 4 + 1] = y[z * 4 + 2] = C; y[z * 4 + 3] = v.buraco ? 255 * v.buraco[z] : 255; }
return { n: w, m: v.m, cor: y, normal: p(v.alt, w, v.m * 1000 / w), ganho: A, recorte: !!v.buraco };
}
var r = null;
function s() {
if (r) return r; var u = 1024, v = 1.2, w = d(4241), x = u / v, y = f(u, [[5, 2.2], [11, 0.9], [23, 0.3]], w), z = f(u, [[4, 0.7], [7, 0.4]], w), A, B, C, D;
for (A = 0; A < 520; A++) {
var E = A > 170, F = (E ? 0.04 + 0.1 * w() : 0.12 + 0.24 * w()) * x, G = (E ? 0.005 + 0.006 * w() : 0.011 + 0.014 * w()) * x, H = (E ? 0.34 : 1.5) * (0.45 + 0.75 * w()) * (w() < 0.3 ? -1 : 1), I = w() * u, J = w() * u, K = w() * b, L = (w() - 0.5) * 0.7 / F, M = w() < 0.5 ? 1 : -1;
if (z[(Math.floor(J) % u) * u + Math.floor(I) % u] < -0.25 + 0.3 * w()) continue;
var N = Math.ceil(F / 2 + G * 3), O = Math.cos(K), P = Math.sin(K);
for (D = -N; D <= N; D++) for (C = -N; C <= N; C++) { var Q = C * O + D * P, R = -C * P + D * O - L * Q * Q, S = 2 * Q / F; if (S < -1 || S > 1) continue; var T = R * M / G; if (T > 3.2 || T < -1.6) continue; var U = T < 0 ? Math.exp(-T * T * 3) : Math.exp(-T * T * 0.55), V = (1 - S * S); y[((Math.floor(J) + D) % u + u) % u * u + ((Math.floor(I) + C) % u + u) % u] += H * V * U; }
}
for (B = 0; B < 2; B++) { var W = new Float32Array(y); for (D = 0; D < u; D++) for (C = 0; C < u; C++) W[D * u + C] = (y[D * u + C] * 2 + y[D * u + (C + 1) % u] + y[D * u + (C + u - 1) % u] + y[((D + 1) % u) * u + C] + y[((D + u - 1) % u) * u + C]) / 6; y = W; }
return (r = { n: u, m: v, normal: p(y, u, v * 1000 / u) });
}
var t = { TRAMAS: Object.keys(n), gera: o, mapas: q, amassado: s };
a.PanoTextura = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : this);
