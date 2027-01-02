/*RA:2177ad4b44c5bd0ec7c520364988957d:20c1dbf1ab5e1ff48379181be2360033*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = {};
function d(x) { return function () { x = (x * 16807) % 2147483647; return x / 2147483647; }; }
function e(x, y, z) {
var A = new Float32Array(y * y), B = new Float32Array(x * x), C, D; for (C = 0; C < y * y; C++) A[C] = z() * 2 - 1;
var E = [], F = []; for (C = 0; C < x; C++) { var G = C * y / x, H = Math.floor(G), I = G - H; E.push(H); F.push(I * I * (3 - 2 * I)); }
for (D = 0; D < x; D++) { var J = E[D] * y, K = ((E[D] + 1) % y) * y, L = F[D]; for (C = 0; C < x; C++) { var M = E[C], N = (M + 1) % y, O = F[C]; B[D * x + C] = (A[J + M] * (1 - O) + A[J + N] * O) * (1 - L) + (A[K + M] * (1 - O) + A[K + N] * O) * L; } }
return B;
}
function f(x, y, z) { var A = new Float32Array(x * x); y.forEach(function (B) { var C = e(x, B[0], z), D; for (D = 0; D < A.length; D++) A[D] += C[D] * B[1]; }); return A; }
function g(x, y, z, A, B) {
var C = new Float32Array(x * x), D = new Float32Array(x * x), E = x / y, F, G, H, I, J = [], K = [], L = [], M = [];
for (F = 0; F < y; F++) { J.push(1 + A.falha * (B() * 2 - 1)); K.push(1 + A.falha * (B() * 2 - 1)); L.push(1 + A.tom * (B() * 2 - 1)); M.push(1 + A.tom * (B() * 2 - 1)); }
var N = Math.max(4, Math.round(y / 14)), O = []; for (F = 0; A.flama && F < y * N * 2; F++) O.push(Math.pow(B(), 2.2) * 2 - 0.62);
function P(ma, na, oa) { var pa = na / y * N + (ma * 0.618) % 1 * N, qa = Math.floor(pa), ra = pa - qa; ra = ra * ra * (3 - 2 * ra); oa = oa * y * N + ma * N; return A.flama * (O[oa + (qa % N + N) % N] * (1 - ra) + O[oa + ((qa + 1) % N + N) % N] * ra); }
var Q = e(x, Math.max(4, Math.round(y / 6)), B), R = e(x, Math.max(4, Math.round(y / 5)), B), S = e(x, Math.min(x / 2, y * 2), B);
for (I = 0; I < x; I++) for (H = 0; H < x; H++) {
var T = I * x + H, U = (H + Q[T] * E * A.torto) / E, V = (I + R[T] * E * A.torto) / E, W = Math.floor(U), X = Math.floor(V), Y = U - W - 0.5, Z = V - X - 0.5; W = (W % y + y) % y; X = (X % y + y) % y;
var _ = 0.5 * Math.min(1.12, J[W] * (1 + A.falha * 0.7 * R[T])), $ = 0.5 * Math.min(1.12, K[X] * (1 + A.falha * 0.7 * Q[T])), aa = Y / _, ba = Z / $;
var ca = Math.abs(aa) < 1 ? Math.sqrt(1 - aa * aa) : -1, da = Math.abs(ba) < 1 ? Math.sqrt(1 - ba * ba) : -1, ea = z(W, X), fa = Math.cos(Z * Math.PI), ga = Math.cos(Y * Math.PI);
var ha = ca < 0 ? -1 : ca * 0.55 + (ea ? 0.45 : -0.45) * fa, ia = da < 0 ? -1 : da * 0.55 + (ea ? -0.45 : 0.45) * ga, ja = ha > ia, ka = Math.max(ha, ia, -0.7);
var la = A.torc * Math.sin((ja ? V * 3.1 + aa * 1.2 : U * 3.1 + ba * 1.2) * b);
C[T] = (ka + la * 0.35 + S[T] * A.pelo) * A.alto; D[T] = (A.flama ? 1 + (ja ? P(W, V, 0) : P(X, U, 1)) : 1) * (ja ? L[W] : M[X]) * (1 + 0.16 * Math.max(-0.7, ka) + la * 0.12 + S[T] * A.pelo * 0.5) * (ka <= -0.7 ? 0.72 : 1);
}
return { n: x, alt: C, cor: D, buraco: null };
}
function h(x, y, z, A, B, C) {
var D = new Float32Array(x * x).fill(-1), E = new Float32Array(x * x).fill(0.62), F, G, H;
for (F = 0; F < y; F++) {
var I = B() * x, J = B() * x, K = z + (A - z) * B(), L = 1 + C.tom * (B() * 2 - 1), M = B() * 0.8, N = B() * b, O = Math.cos(N), P = Math.sin(N), Q = 0.6 + 0.4 * B(), R = Math.ceil(K * 1.3);
for (H = -R; H <= R; H++) for (G = -R; G <= R; G++) { var S = (G * O + H * P) / K, T = (-G * P + H * O) / (K * Q), U = Math.sqrt(S * S + T * T); if (U >= 1) continue; var V = Math.abs(U - 0.62) / 0.38, W = M + (V < 1 ? Math.sqrt(1 - V * V) : 0) * 0.9 - 0.15, X = ((Math.floor(J) + H) % x + x) % x * x + ((Math.floor(I) + G) % x + x) % x; if (W > D[X]) { D[X] = W; E[X] = L * (0.8 + 0.2 * W) * (1 + 0.1 * Math.sin(Math.atan2(T, S) * 9 + U * 6)); } }
}
for (G = 0; G < D.length; G++) D[G] *= C.alto; return { n: x, alt: D, cor: E, buraco: null };
}
function i(x, y, z, A) {
var B = [], C = new Float32Array(x * x), D = new Float32Array(x * x), E, F, G, H, I = x / y, J = e(x, 9, z), K = e(x, 9, z), L = f(x, [[5, 0.6], [11, 0.4]], z), M = e(x, x / 4, z);
for (F = 0; F < y; F++) for (E = 0; E < y; E++) B.push([(E + 0.1 + 0.8 * z()) * I, (F + 0.1 + 0.8 * z()) * I, z()]);
for (H = 0; H < x; H++) for (G = 0; G < x; G++) {
var N = H * x + G, O = G + J[N] * I * 0.5, P = H + K[N] * I * 0.5, Q = Math.floor(O / I), R = Math.floor(P / I), S = 1e9, T = 1e9, U = 0, V, W;
for (W = -1; W <= 1; W++) for (V = -1; V <= 1; V++) { var X = Q + V, Y = R + W, Z = B[((Y % y + y) % y) * y + ((X % y + y) % y)], _ = O - Z[0] - Math.floor(X / y) * x, $ = P - Z[1] - Math.floor(Y / y) * x, aa = Math.sqrt(_ * _ + $ * $); if (aa < S) { T = S; S = aa; U = Z[2]; } else if (aa < T) T = aa; }
var ba = Math.min(1, (T - S) / (I * 0.34)); ba = ba * (2 - ba); C[N] = (ba * (0.75 + 0.35 * U) + 0.5 * L[N] + 0.06 * M[N]) * A; D[N] = 0.84 + 0.16 * ba + 0.07 * L[N] + 0.02 * M[N];
}
return { n: x, alt: C, cor: D, buraco: null };
}
function j(x, y, z) { var A = e(x, x / 2, y), B = e(x, Math.round(x / 6), y), C = f(x, [[3, 0.5], [6, 0.35], [13, 0.2]], y), D = new Float32Array(x * x), E = new Float32Array(x * x), F; for (F = 0; F < D.length; F++) { D[F] = (A[F] * 0.5 + B[F] * 0.3 + C[F] * z.larg) * z.alto; E[F] = 1 + A[F] * 0.06 + B[F] * 0.05 + C[F] * z.mancha; } return { n: x, alt: D, cor: E, buraco: null }; }
function k(x, y, z, A) { var B = new Float32Array(x * x), C = new Float32Array(x * x), D, E, F = e(x, y, A); for (E = 0; E < x; E++) for (D = 0; D < x; D++) { var G = E * x + D, H = D * y / x, I = H - Math.floor(H) - 0.5, J = E * z / x + Math.abs(I) * 1.5, K = J - Math.floor(J) - 0.5, L = 1 - Math.pow((Math.abs(I) - 0.25) / 0.25, 2), M = Math.max(0, L) * (0.55 + 0.45 * Math.cos(K * b)); B[G] = M * 0.16; C[G] = 0.84 + 0.2 * M + 0.05 * F[G]; } return { n: x, alt: B, cor: C, buraco: null }; }
function l(x, y) {
var z = new Float32Array(x * x), A = new Float32Array(x * x), B = new Float32Array(x * x), C, D, E, F = [], G, H;
for (G = 0; G < 4; G++) for (H = 0; H < 4; H++) { var I = (H + 0.5 + (G % 2 ? 0.5 : 0)) * x / 4, J = (G + 0.5) * x / 4; F.push([I, J, x * (0.062 + 0.022 * y()), y() * 6, 6]); for (E = 0; E < 4; E++) F.push([I + x * 0.095 * Math.cos(E * 1.57 + 0.7), J + x * 0.095 * Math.sin(E * 1.57 + 0.7), x * 0.03, E * 1.57 + y(), 2]); }
for (E = 0; E < 34; E++) F.push([y() * x, y() * x, x * (0.012 + 0.009 * y()), y() * 6, 5]);
var K = x / 64; for (D = 0; D < x; D++) for (C = 0; C < x; C++) { var L = Math.abs(((C + D) / K) % 1 - 0.5), M = Math.abs((((C - D) / K) % 1 + 1) % 1 - 0.5), N = Math.max(0, 1 - Math.min(0.5 - L, 0.5 - M) / 0.17); E = D * x + C; z[E] = N > 0.25 ? 1 : 0; A[E] = N * 0.1; B[E] = 0.9 + 0.1 * N; }
F.forEach(function (O) { var P = Math.ceil(O[2] * 1.15), Q, R; for (R = -P; R <= P; R++) for (Q = -P; Q <= P; Q++) { var S = Math.sqrt(Q * Q + R * R) / O[2], T = Math.atan2(R, Q) + O[3], U = Math.abs(Math.cos(T * O[4] / 2)), V = 0.35 + 0.65 * Math.pow(U, 0.6); if (S > V) continue; var W = S / V, X = ((Math.floor(O[1]) + R) % x + x) % x * x + ((Math.floor(O[0]) + Q) % x + x) % x; z[X] = W > 0.8 || U > 0.3 || S < 0.2 ? 1 : 0; A[X] = 0.14 + 0.16 * (W > 0.78 ? 1 : 0.5 + 0.2 * Math.sin(W * 30)); B[X] = W > 0.78 ? 1.04 : 0.94 + 0.05 * Math.sin(W * 30); } });
return { n: x, alt: A, cor: B, buraco: z };
}
function m(x, y) { return (x + y) % 2 === 0; }
var n = {
linho: [0.22, function (x) { return g(2048, 312, m, { flama: 0.1, falha: 0.4, tom: 0.06, torto: 0.25, torc: 0.1, pelo: 0.25, alto: 0.14 }, x); }],
linhao: [0.3, function (x) { return g(2048, 232, m, { flama: 0.2, falha: 0.34, tom: 0.1, torto: 0.25, torc: 0.28, pelo: 0.3, alto: 0.3 }, x); }],
percal: [0.064, function (x) { return g(1024, 256, m, { falha: 0.12, tom: 0.025, torto: 0.1, torc: 0, pelo: 0.15, alto: 0.05 }, x); }],
sarja: [0.1, function (x) { return g(1024, 168, function (y, z) { return ((y + z) % 3) !== 0; }, { falha: 0.14, tom: 0.07, torto: 0.1, torc: 0.15, pelo: 0.2, alto: 0.15 }, x); }],
cetim: [0.064, function (x) { return g(1024, 240, function (y, z) { return ((y * 3 + z) % 5) !== 0; }, { falha: 0.05, tom: 0.02, torto: 0.05, torc: 0, pelo: 0.05, alto: 0.022 }, x); }],
voil: [0.064, function (x) { var y = g(1024, 128, m, { falha: 0.2, tom: 0.03, torto: 0.15, torc: 0, pelo: 0.1, alto: 0.05 }, x); return y; }],
chenile: [0.2, function (x) { return g(1024, 92, m, { falha: 0.3, tom: 0.17, torto: 0.45, torc: 0.35, pelo: 0.7, alto: 0.34 }, x); }],
boucle: [0.2, function (x) { return h(1024, 9000, 9, 19, x, { tom: 0.09, alto: 1.1 }); }],
veludo: [0.3, function (x) { return j(1024, x, { alto: 0.16, larg: 0.5, mancha: 0.16 }); }],
suede: [0.24, function (x) { return j(1024, x, { alto: 0.12, larg: 0.3, mancha: 0.12 }); }],
malha: [0.1, function (x) { return k(1024, 84, 112, x); }],
couro: [0.16, function (x) { return i(1024, 74, x, 0.3); }],
renda: [0.16, function (x) { return l(1024, x); }]
};
function o(x) { if (!n[x]) return null; if (c[x]) return c[x]; var y = n[x][1](d(7919 + x.length * 131 + x.charCodeAt(0) * 17)), z = 0, A, B = y.cor.length; for (A = 0; A < B; A++) z += y.cor[A]; z /= B; for (A = 0; A < B; A++) y.cor[A] /= z; y.m = n[x][0]; return (c[x] = y); }
function p(x, y, z) { var A = new Uint8ClampedArray(y * y * 4), B, C, D = 1 / (2 * z); for (C = 0; C < y; C++) { var E = ((C + y - 1) % y) * y, F = ((C + 1) % y) * y, G = C * y; for (B = 0; B < y; B++) { var H = (x[G + (B + 1) % y] - x[G + (B + y - 1) % y]) * D, I = (x[F + B] - x[E + B]) * D, J = 1 / Math.sqrt(H * H + I * I + 1), K = (G + B) * 4; A[K] = 127.5 - 127.5 * H * J; A[K + 1] = 127.5 - 127.5 * I * J; A[K + 2] = 127.5 + 127.5 * J; A[K + 3] = 255; } } return A; }
function q(x) {
var y = o(x); if (!y) return null; var z = y.n, A = z * z, B = new Uint8ClampedArray(A * 4), C, D = 0; for (C = 0; C < A; C++) D = Math.max(D, y.cor[C]);
for (C = 0; C < A; C++) { var E = y.cor[C] / D, F = 255 * (E <= 0.0031308 ? 12.92 * E : 1.055 * Math.pow(E, 1 / 2.4) - 0.055); B[C * 4] = B[C * 4 + 1] = B[C * 4 + 2] = F; B[C * 4 + 3] = y.buraco ? 255 * y.buraco[C] : 255; }
return { n: z, m: y.m, cor: B, normal: p(y.alt, z, y.m * 1000 / z), ganho: D, recorte: !!y.buraco };
}
var r = null;
function s() {
if (r) return r; var x = 1024, y = 1.2, z = d(4241), A = x / y, B = f(x, [[5, 2.2], [11, 0.9], [23, 0.3]], z), C = f(x, [[4, 0.7], [7, 0.4]], z), D, E, F, G;
for (D = 0; D < 520; D++) {
var H = D > 170, I = (H ? 0.04 + 0.1 * z() : 0.12 + 0.24 * z()) * A, J = (H ? 0.005 + 0.006 * z() : 0.011 + 0.014 * z()) * A, K = (H ? 0.34 : 1.5) * (0.45 + 0.75 * z()) * (z() < 0.3 ? -1 : 1), L = z() * x, M = z() * x, N = z() * b, O = (z() - 0.5) * 0.7 / I, P = z() < 0.5 ? 1 : -1;
if (C[(Math.floor(M) % x) * x + Math.floor(L) % x] < -0.25 + 0.3 * z()) continue;
var Q = Math.ceil(I / 2 + J * 3), R = Math.cos(N), S = Math.sin(N);
for (G = -Q; G <= Q; G++) for (F = -Q; F <= Q; F++) { var T = F * R + G * S, U = -F * S + G * R - O * T * T, V = 2 * T / I; if (V < -1 || V > 1) continue; var W = U * P / J; if (W > 3.2 || W < -1.6) continue; var X = W < 0 ? Math.exp(-W * W * 3) : Math.exp(-W * W * 0.55), Y = (1 - V * V); B[((Math.floor(M) + G) % x + x) % x * x + ((Math.floor(L) + F) % x + x) % x] += K * Y * X; }
}
for (E = 0; E < 2; E++) { var Z = new Float32Array(B); for (G = 0; G < x; G++) for (F = 0; F < x; F++) Z[G * x + F] = (B[G * x + F] * 2 + B[G * x + (F + 1) % x] + B[G * x + (F + x - 1) % x] + B[((G + 1) % x) * x + F] + B[((G + x - 1) % x) * x + F]) / 6; B = Z; }
return (r = { n: x, m: y, normal: p(B, x, y * 1000 / x) });
}
function t(x) { delete c[x]; if (x === "amassado") r = null; }
var u = { linho: 1.3830218315124512, linhao: 1.6429264545440674, percal: 1.1384886503219604, sarja: 1.2269288301467896, cetim: 1.0831762552261353, voil: 1.1154818534851074, chenile: 1.614564061164856, boucle: 1.2741801738739014, veludo: 1.2236486673355103, suede: 1.1805751323699951, malha: 1.1898912191390991, couro: 1.1174426078796387, renda: 1.0988849401474 };
function v(x) { return n[x] && u[x] ? { m: n[x][0], ganho: u[x], recorte: x === "renda" } : null; }
var w = { TRAMAS: Object.keys(n), gera: o, mapas: q, amassado: s, solta: t, ficha: v, AMASSADO_M: 1.2 };
a.PanoTextura = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : this);
