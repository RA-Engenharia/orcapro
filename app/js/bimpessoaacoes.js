/*RA:df71f953ecc40faa38c5d2c374c4d6a7:350f653483a281ff52ecbd31c671c1b0*/
(function (a) {
"use strict";
var b = a.BimPessoa || (typeof require !== "undefined" ? require("./bimpessoa.js") : null), c = Math.PI / 180;
var d = 1.37, e = 0.535, f = 0.075, g = 0.17, h = 0.38, i = 44, j = 0.25;
function k(x, y) { return Math.sqrt(x * x + y * y); }
function l(x) { return Math.min(24, x * 1.5); }
function m(x, y) { var z = d - h * (1 - Math.cos(y * c)) - x, A = e * e - z * z; return A <= 0 ? 0 : Math.max(0, Math.sqrt(A) + h * Math.sin(y * c) - f * Math.cos(l(y) * c) + g * Math.sin(l(y) * c)); }
function n(x, y) { for (var z = 0; z <= i; z += 2) if (m(x, z) >= y) return z; return null; }
function o(x, y, z) { var A = z[2] - z[0], B = z[3] - z[1], C = A * A + B * B, D = C ? ((x - z[0]) * A + (y - z[1]) * B) / C : 0; D = D < 0 ? 0 : D > 1 ? 1 : D; return k(x - z[0] - A * D, y - z[1] - B * D); }
function p(x, y) {
var z = null, A = 1e9, B, C, D = m(y[1], i); if (!D) return null;
for (B = y[0] - D; B <= y[0] + D; B += 0.05) for (C = y[2] - D; C <= y[2] + D; C += 0.05) {
var E = B - y[0], F = C - y[2], G = k(E, F); if (G > D || G < 0.2) continue; if (x.g.folga(B, C) < 0.17 || !(x.al.em(B, C) || (x.frente && x.al.em(B + x.frente[0] * 0.13, C + x.frente[1] * 0.13))) || (x.dentro && !x.dentro(B, C))) continue;
var H = x.frente ? (E * x.frente[0] + F * x.frente[1]) : 0; if (x.frente && H < 0.12) continue; var I = n(y[1], G); if (I === null) continue;
var J = 9; if (x.varre) for (var K = 0; K < x.varre.length && J > j; K++) J = Math.min(J, o(B, C, x.varre[K])); if (J <= j) continue;
if (x.parede && x.parede(B, C, y[0], y[2])) continue;
var L = I * 0.02 + Math.abs(G - 0.43) * 0.6 + (x.frente ? Math.abs(-x.frente[1] * E + x.frente[0] * F) * 0.5 : 0) + (x.perto ? k(B - x.perto[0], C - x.perto[1]) * 0.8 : 0) - Math.min(x.g.folga(B, C), 0.35); if (L < A) { A = L; z = { x: B, z: C, inc: I, nota: L }; }
}
return z;
}
function q(x) {
var y = [], z, A = x.pega(0), B = x.pega(1), C = x.pega(0.5), D = k(B[0] - A[0], B[2] - A[2]); for (z = 0; z <= 10; z++) y.push(x.varre(z / 10)); function E(J) { return [J[0], J[1] - x.piso, J[2]]; }
var F = { g: x.g, al: x.al, frente: x.frente, varre: y, dentro: x.dentro, parede: x.parede }, G = p(F, E(D > 0.5 && x.lateral ? A : x.lateral ? C : A)); if (!G) return null; var H = null;
if (x.lateral && D > 0.5) { H = p({ g: x.g, al: x.al, frente: x.frente, dentro: x.dentro, parede: x.parede, perto: [G.x + (B[0] - A[0]), G.z + (B[2] - A[2])] }, E(B)); if (H && ((H.x - B[0]) * (G.z - A[2]) - (H.z - B[2]) * (G.x - A[0]) > 0.3 || k(H.x - G.x, H.z - G.z) > D + 0.35)) H = null; if (H && k(H.x - G.x, H.z - G.z) < 0.15) H = null; }
var I = 1; if (x.lateral && D > 0.55 && !H) { I = 0.55 / D; G = p(F, E(x.pega(I / 2))); if (!G) return null; B = x.pega(I); D = 0.55; }
return { id: x.id, nome: x.nome, tipo: "folha", ate: I, x: G.x, z: G.z, inc: G.inc, fim: H, pega: x.pega, dur: H ? Math.max(1.15, Math.ceil(k(H.x - G.x, H.z - G.z) / 0.42 - 0.2) * 0.8) : Math.max(1.1, Math.min(2.6, 0.9 + D * 1.1)), caixa: x.caixa || null, piso: x.piso };
}
function r(x) { var y = [x.alavanca[0], x.alavanca[1] - x.piso, x.alavanca[2]], z = p({ g: x.g, al: x.al, frente: x.frente, parede: x.parede }, y), A = !z; if (!z) z = p({ g: x.g, al: x.al, frente: [-x.frente[0], -x.frente[1]], parede: x.parede }, y); return z ? { id: x.id, nome: x.nome, tipo: "agua", tras: A, x: z.x, z: z.z, inc: z.inc, alavanca: x.alavanca, bica: x.bica, cai: x.cai, caixa: x.caixa || null, piso: x.piso } : null;
}
function s(x, y, z, A, B) {
var C = x.ab[z.id] === undefined ? z.ini || 0 : x.ab[z.id], D = z.ate || 1, E = (B === undefined ? C < 0.1 : B) ? D : 0, F = E < C && z.fim, G = F ? z.fim : z, H = z.fim ? (F ? z : z.fim) : null; if (Math.abs(E - C) < 0.02) C = D - E;
if (!x.vai(y, G.x, G.z, A)) return false; x._ate(y, G.x, G.z, A); var I = z.tipo === "agua" ? function () { return z.alavanca; } : z.pega, J = I(C), K = I(E), L = H ? J : [(J[0] * 2 + K[0]) / 3, 0, (J[2] * 2 + K[2]) / 3];
var M = null; ["D", "E"].forEach(function (W) {
var X = W === "E" ? 1 : -1, Y = L[0] - y.x, Z = L[2] - y.z, _ = Math.atan2(Y, Z) - X * Math.asin(Math.min(0.8, 0.14 / (k(Y, Z) || 1))), $ = Math.cos(_), aa = Math.sin(_), ba = H || G;
function ca(ea, fa, ga) { return k(ga[0] - ea - $ * X * g + aa * f, ga[2] - fa + aa * X * g + $ * f); } var da = Math.max(ca(y.x, y.z, J), ca(ba.x, ba.z, K)) + (W === "E" ? 0.03 : 0); if (!M || da < M.d) M = { d: da, s: W, g: _ / c };
});
y.gira(M.g); var N = y.t, O = M.s, P = z.tipo === "agua" ? 0.5 : z.dur, Q = N + 0.75, R = Math.max(G.inc, H ? H.inc : 0), S = (O === "E" ? -1 : 1) * l(R);
y.marca(E > C ? "abre" : "fecha", z.id); y.olha(J[0], J[2], 0.75 + P * 0.7, J[1] - z.piso);
if (z.tipo === "agua") {
y.mao(O, N, Q + P + 0.35, function (W) { var X = b.suave((W - Q) / P); return [z.alavanca[0], z.alavanca[1] + 0.015 * (E > C ? X : 1 - X), z.alavanca[2]]; }); y.porta(z.id, C, E, Q + 0.1, Q + P + 0.3); y.inclina(N, Q + P + 0.5, R, S); y.espera(0.75 + P + 0.35);
if (E > C) { var T = z.bica[1] - Math.min(0.1, (z.bica[1] - z.cai) * 0.45), U = y.t, V = n(T - z.piso, k(z.bica[0] - y.x, z.bica[2] - y.z)); if (V === null || z.tras) { x.ab[z.id] = E; return true; } y.inclina(U - 0.5, U + 2.9, V, (O === "E" ? -1 : 1) * l(V)); y.olha(z.bica[0], z.bica[2], 2.6, T - z.piso); y.mao(O, U - 0.1, U + 2.5, function (W) { return [z.bica[0] + 0.012 * Math.sin(W * 5), T - 0.03 + 0.008 * Math.sin(W * 7), z.bica[2] + 0.01 * Math.cos(W * 5)]; }, "aberta"); y.espera(2.5); }
} else {
y.porta(z.id, C, E, Q, Q + P); y.mao(O, N, Q + P + 0.4, function (W) { return z.pega(C + (E - C) * b.suave((W - Q) / P)); }); y.inclina(N, Q + P + 0.3, R, S); y.espera(0.75); if (H) { y.recua(H.x, H.z, P); y.espera(0.35); } else y.espera(P + 0.35);
}
x.ab[z.id] = E; return true;
}
function t(x, y, z, A) {
var B = A - x.fundo, C = null, D = -1e9, E = [[1, 0], [-1, 0], [0, 1], [0, -1]]; if (B < 0.45 || x.y - x.fundo > 1.5 || x.y > A + 0.1 || x.x1 - x.x0 < 1.2 || x.z1 - x.z0 < 1.2) return null;
E.forEach(function (F) {
var G = F[0] ? x.z1 - x.z0 : x.x1 - x.x0, H, I = Math.floor(G / 0.25); for (H = 2; H <= I - 2; H++) {
var J = H * G / I, K = F[0] ? (F[0] > 0 ? x.x1 : x.x0) : x.x0 + J, L = F[0] ? x.z0 + J : (F[1] > 0 ? x.z1 : x.z0), M = 0, N; while (M < 0.9) { N = y.i(K + F[0] * M, L + F[1] * M); if (N >= 0 && y.piso[N]) break; M += 0.025; } if (M >= 0.9) continue;
var O = [K + F[0] * M, L + F[1] * M], P = [O[0] + F[0] * 0.28, O[1] + F[1] * 0.28]; if (!z.em(P[0], P[1])) continue; var Q = y.folga(O[0] + F[0] * 0.7, O[1] + F[1] * 0.7), R = Math.min(Q, 0.8) - 0.12 * Math.abs(J - G / 2) - 0.03 * k(P[0] - z.de[0], P[1] - z.de[1]); if (R > D) { D = R; C = { b: O, de: P, g: Math.atan2(-F[0], -F[1]) / c, y: A, fundo: x.fundo, agua: x }; }
}
}); return C;
}
function u(x, y, z, A) {
if (!x.vai(y, z.de[0], z.de[1], A)) return false; x._ate(y, z.de[0], z.de[1], A); y.gira(z.g); y.marca("agua", "Piscina"); y.entraAgua(z); y.espera(0.6); var B = z.agua, C = [Math.sin(z.g * c), Math.cos(z.g * c)], D = [(B.x0 + B.x1) / 2, (B.z0 + B.z1) / 2], E = Math.max(0.9, Math.min(2.4, Math.abs((D[0] - y.x) * C[0] + (D[1] - y.z) * C[1])));
y.anda([[y.x + C[0] * E, y.z + C[1] * E]], { velocidade: 0.5 }); y.gira(z.g + 150); return true;
}
function v(x) {
var y = [1e9, 1e9, 1e9], z = [-1e9, -1e9, -1e9], A, B; for (A = 0; A < x.length; A++) for (B = 0; B < 3; B++) { y[B] = Math.min(y[B], x[A][B]); z[B] = Math.max(z[B], x[A][B]); }
var C = z[0] - y[0], D = z[1] - y[1], E = z[2] - y[2]; if (C > 0.24 || E > 0.34 || E < 0.07 || D < 0.1 || D > 0.6 || y[1] < 0.7 || y[1] > 1.15) return null;
var F = null, G = 0, H = 0; x.forEach(function (L) { if (L[2] > z[2] - 0.03) { G += L[0]; H++; if (F === null || L[1] < F) F = L[1]; } }); var I = G / H, J = null, K = 0;
x.forEach(function (L) { var M = Math.abs(L[0] - I); if (M > K) { K = M; J = L; } }); if (K < 0.035) x.forEach(function (L) { if (!J || L[1] > J[1]) J = L; });
return { bica: [I, F, z[2] - 0.012], alavanca: J.slice() };
}
var w = { alcance: m, inclina: n, torce: l, posto: p, folha: q, torneira: r, faz: s, leTorneira: v, piscina: t, banho: u };
a.BimPessoaAcoes = w; if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
