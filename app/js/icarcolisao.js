/*RA:a9f52cacdb660d0f779bafc5e440a6e0:94c375f2c54ad162a67ce4f3030aba99*/
(function (a) {
"use strict";
var b = {
fonte: "NR-10, Anexo II (tabela de raios de delimitação) — igual na redação de 2019 (Portaria SEPRT 915/2019, em vigor) e na Portaria MTE 737/2026 (vigência 01/06/2027); gov.br, conferido em 02/10/2026",
faixas: [[1, 0.20, 0.70], [3, 0.22, 1.22], [6, 0.25, 1.25], [10, 0.35, 1.35], [15, 0.38, 1.38], [20, 0.40, 1.40], [30, 0.56, 1.56], [36, 0.58, 1.58],
[45, 0.63, 1.63], [60, 0.83, 1.83], [70, 0.90, 1.90], [110, 1.00, 2.00], [132, 1.10, 3.10], [150, 1.20, 3.20], [220, 1.60, 3.60], [275, 1.80, 3.80],
[380, 2.50, 4.50], [480, 3.20, 5.20], [700, 5.20, 7.20]]
};
function c(C) {
var D = +C; if (!(D >= 0)) return null;
for (var E = 0; E < b.faixas.length; E++) if (D < b.faixas[E][0]) return { Rr: b.faixas[E][1], Rc: b.faixas[E][2], faixa: (E ? b.faixas[E - 1][0] : 0) + "–" + b.faixas[E][0] + " kV", fonte: b.fonte };
return null;
}
function d(C, D) { return [C[0] - D[0], C[1] - D[1], C[2] - D[2]]; }
function e(C, D) { return [C[0] + D[0], C[1] + D[1], C[2] + D[2]]; }
function f(C, D) { return [C[0] * D, C[1] * D, C[2] * D]; }
function g(C, D) { return C[0] * D[0] + C[1] * D[1] + C[2] * D[2]; }
function h(C, D) { return [C[1] * D[2] - C[2] * D[1], C[2] * D[0] - C[0] * D[2], C[0] * D[1] - C[1] * D[0]]; }
function i(C) { return Math.sqrt(g(C, C)); }
function j(C, D, E) { return C < D ? D : C > E ? E : C; }
function k(C, D, E, F) {
var G = d(E, D), H = d(F, D), I = d(C, D), J = g(G, I), K = g(H, I);
if (J <= 0 && K <= 0) return D;
var L = d(C, E), M = g(G, L), N = g(H, L);
if (M >= 0 && N <= M) return E;
var O = J * N - M * K;
if (O <= 0 && J >= 0 && M <= 0) return e(D, f(G, J / (J - M)));
var P = d(C, F), Q = g(G, P), R = g(H, P);
if (R >= 0 && Q <= R) return F;
var S = Q * K - J * R;
if (S <= 0 && K >= 0 && R <= 0) return e(D, f(H, K / (K - R)));
var T = M * R - Q * N;
if (T <= 0 && (N - M) >= 0 && (Q - R) >= 0) return e(E, f(d(F, E), (N - M) / ((N - M) + (Q - R))));
var U = 1 / (T + S + O);
return e(D, e(f(G, S * U), f(H, O * U)));
}
function l(C, D, E, F) {
var G = d(D, C), H = d(F, E), I = d(C, E), J = g(G, G), K = g(H, H), L = g(H, I), M, N;
if (J <= 1e-12 && K <= 1e-12) return i(d(C, E));
if (J <= 1e-12) { M = 0; N = j(L / K, 0, 1); }
else {
var O = g(G, I);
if (K <= 1e-12) { N = 0; M = j(-O / J, 0, 1); }
else {
var P = g(G, H), Q = J * K - P * P;
M = Q > 1e-12 ? j((P * L - O * K) / Q, 0, 1) : 0;
N = (P * M + L) / K;
if (N < 0) { N = 0; M = j(-O / J, 0, 1); } else if (N > 1) { N = 1; M = j((P - O) / J, 0, 1); }
}
}
return i(d(e(C, f(G, M)), e(E, f(H, N))));
}
function m(C, D, E, F, G) {
var H = d(D, C), I = d(F, E), J = d(G, E), K = h(H, J), L = g(I, K);
if (Math.abs(L) < 1e-12) return false;
var M = 1 / L, N = d(C, E), O = M * g(N, K); if (O < 0 || O > 1) return false;
var P = h(N, I), Q = M * g(H, P); if (Q < 0 || O + Q > 1) return false;
var R = M * g(J, P); return R >= 0 && R <= 1;
}
function n(C, D, E, F, G) {
if (m(C, D, E, F, G)) return 0;
return Math.min(i(d(C, k(C, E, F, G))), i(d(D, k(D, E, F, G))), l(C, D, E, F), l(C, D, F, G), l(C, D, G, E));
}
function o(C) {
var D = [];
for (var E = -1; E <= 1; E += 2) for (var F = -1; F <= 1; F += 2) for (var G = -1; G <= 1; G += 2)
D.push(e(C.c, e(f(C.e[0], E * C.h[0]), e(f(C.e[1], F * C.h[1]), f(C.e[2], G * C.h[2])))));
return D;
}
var p = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
function q(C, D) {
var E = d(C, D.c), F = D.c.slice();
for (var G = 0; G < 3; G++) { var H = j(g(E, D.e[G]), -D.h[G], D.h[G]); F = e(F, f(D.e[G], H)); }
return i(d(C, F));
}
function r(C, D, E, F) {
var G = [d(D, C.c), d(E, C.c), d(F, C.c)], H = [d(G[1], G[0]), d(G[2], G[1]), d(G[0], G[2])], I = [C.e[0], C.e[1], C.e[2], h(H[0], H[1])];
for (var J = 0; J < 3; J++) for (var K = 0; K < 3; K++) I.push(h(C.e[J], H[K]));
for (var L = 0; L < I.length; L++) {
var M = I[L]; if (g(M, M) < 1e-14) continue;
var N = g(G[0], M), O = g(G[1], M), P = g(G[2], M);
var Q = C.h[0] * Math.abs(g(C.e[0], M)) + C.h[1] * Math.abs(g(C.e[1], M)) + C.h[2] * Math.abs(g(C.e[2], M));
if (Math.max(N, O, P) < -Q - 1e-9 || Math.min(N, O, P) > Q + 1e-9) return false;
}
return true;
}
function s(C, D, E, F) {
if (r(C, D, E, F)) return 0;
var G = Math.min(q(D, C), q(E, C), q(F, C)), H = o(C);
for (var I = 0; I < p.length; I++) G = Math.min(G, n(H[p[I][0]], H[p[I][1]], D, E, F));
return G;
}
function t(C, D, E) {
var F = 0, G = 1, H = d(C, E.c), I = d(D, C);
for (var J = 0; J < 3; J++) {
var K = g(H, E.e[J]), L = g(I, E.e[J]), M = E.h[J];
if (Math.abs(L) < 1e-12) { if (K < -M || K > M) return false; continue; }
var N = (-M - K) / L, O = (M - K) / L; if (N > O) { var P = N; N = O; O = P; }
if (N > F) F = N; if (O < G) G = O; if (F > G) return false;
}
return true;
}
function u(C, D, E) {
if (t(D, E, C)) return 0;
var F = o(C), G = Math.min(q(D, C), q(E, C));
for (var H = 0; H < p.length; H++) G = Math.min(G, l(F[p[H][0]], F[p[H][1]], D, E));
return G;
}
function v(C, D) {
var E = C.tipo === "obb" ? o(C.obb) : [C.a, C.b], F = (C.raio || 0) + (D || 0);
var G = [Infinity, Infinity, Infinity], H = [-Infinity, -Infinity, -Infinity];
E.forEach(function (I) { for (var J = 0; J < 3; J++) { if (I[J] - F < G[J]) G[J] = I[J] - F; if (I[J] + F > H[J]) H[J] = I[J] + F; } });
return { min: G, max: H };
}
function w(C, D) { return C.min[0] <= D.max[0] && C.max[0] >= D.min[0] && C.min[1] <= D.max[1] && C.max[1] >= D.min[1] && C.min[2] <= D.max[2] && C.max[2] >= D.min[2]; }
function x(C, D, E) {
var F = Infinity, G = C.raio || 0;
for (var H = 0; H + 8 < D.length; H += 9) {
var I = [D[H], D[H + 1], D[H + 2]], J = [D[H + 3], D[H + 4], D[H + 5]], K = [D[H + 6], D[H + 7], D[H + 8]];
var L = C.tipo === "obb" ? s(C.obb, I, J, K) : Math.max(0, n(C.a, C.b, I, J, K) - G);
if (L < F) { F = L; if (F <= 0) return 0; }
}
return F;
}
function y(C, D, E, F) {
F = F || {};
var G = +F.folga >= 0 ? +F.folga : 0.5, H = F.ignorar || {}, I = [], J = 0;
(C || []).forEach(function (O) {
(O.partes || []).forEach(function (P) {
var Q = v(P, G), R = H[P.quem] || [];
(D || []).forEach(function (S) {
if (R.indexOf(S.id) >= 0 || !S.aabb || !w(Q, S.aabb)) return;
J++;
var T = x(P, S.tris || [], G);
if (T <= 0) I.push({ t: O.t, quem: P.quem, contra: S.nome || S.id, id: S.id, distancia: 0, tipo: "choque" });
else if (T < G) I.push({ t: O.t, quem: P.quem, contra: S.nome || S.id, id: S.id, distancia: T, tipo: "folga" });
});
(E || []).forEach(function (S) {
var T = c(S.kV); if (!T) return;
var U = P.tipo === "obb" ? u(P.obb, S.a, S.b) : Math.max(0, l(P.a, P.b, S.a, S.b) - (P.raio || 0));
if (U < T.Rr) I.push({ t: O.t, quem: P.quem, contra: S.nome || "rede elétrica", id: S.id, distancia: U, tipo: "zona-de-risco", Rr: T.Rr, Rc: T.Rc });
else if (U < T.Rc) I.push({ t: O.t, quem: P.quem, contra: S.nome || "rede elétrica", id: S.id, distancia: U, tipo: "zona-controlada", Rr: T.Rr, Rc: T.Rc });
});
});
});
var K = { "zona-de-risco": 4, choque: 3, "zona-controlada": 2, folga: 1 }, L = {}, M = [];
I.forEach(function (O) {
var P = O.quem + "|" + O.id, Q = L[P];
if (!Q) { Q = L[P] = { quem: O.quem, contra: O.contra, id: O.id, primeiroAviso: O.t, ultimo: O.t, menor: O.distancia, tipo: O.tipo, porTipo: {}, n: 0 }; M.push(P); }
Q.n++; if (O.t < Q.primeiroAviso) Q.primeiroAviso = O.t; if (O.t > Q.ultimo) Q.ultimo = O.t; if (O.distancia < Q.menor) Q.menor = O.distancia;
if (Q.porTipo[O.tipo] == null || O.t < Q.porTipo[O.tipo]) Q.porTipo[O.tipo] = O.t;
if (K[O.tipo] > K[Q.tipo]) Q.tipo = O.tipo;
});
M.forEach(function (O) { L[O].primeiro = L[O].porTipo[L[O].tipo]; });
var N = M.map(function (O) { return L[O]; }).sort(function (O, P) { return K[P.tipo] - K[O.tipo] || O.primeiro - P.primeiro; });
return { eventos: I, resumo: N, folga: G, testes: J,
bloqueia: N.some(function (O) { return O.tipo === "choque" || O.tipo === "zona-de-risco" || O.tipo === "zona-controlada"; }) };
}
function z(C, D, E, F, G) {
var H = d(D, C), I = d(F, E), J = d(G, E), K = h(H, J), L = g(I, K);
if (Math.abs(L) < 1e-12) return -1;
var M = 1 / L, N = d(C, E), O = M * g(N, K); if (O < 0 || O > 1) return -1;
var P = h(N, I), Q = M * g(H, P); if (Q < 0 || O + Q > 1) return -1;
var R = M * g(J, P); return R >= 0 && R <= 1 ? R : -1;
}
function A(C, D, E, F) {
F = F || {};
var G = i(d(D, C)), H = G > 0 ? Math.max(0, 1 - (F.folgaAlvo == null ? 0.30 : +F.folgaAlvo) / G) : 0, I = null, J = 0;
var K = [Math.min(C[0], D[0]), Math.min(C[1], D[1]), Math.min(C[2], D[2])], L = [Math.max(C[0], D[0]), Math.max(C[1], D[1]), Math.max(C[2], D[2])];
(E || []).forEach(function (M) {
var N = M.aabb; if (!N || N.min[0] > L[0] || N.max[0] < K[0] || N.min[1] > L[1] || N.max[1] < K[1] || N.min[2] > L[2] || N.max[2] < K[2]) return;
J++;
var O = M.tris || [];
for (var P = 0; P + 8 < O.length; P += 9) {
var Q = z(C, D, [O[P], O[P + 1], O[P + 2]], [O[P + 3], O[P + 4], O[P + 5]], [O[P + 6], O[P + 7], O[P + 8]]);
if (Q >= 0 && Q <= H && (!I || Q < I.t)) I = { t: Q, id: M.id, nome: M.nome || M.id };
}
});
return { livre: !I, por: I ? { id: I.id, nome: I.nome } : null, t: I ? Math.round(I.t * 1000) / 1000 : null,
distOlho: I ? Math.round(I.t * G * 100) / 100 : null, comprimento: Math.round(G * 100) / 100, testados: J };
}
var B = { NR10: b, zonaNR10: c, visada: A, pontoTri: k, segSeg: l, segTri: n, segCruzaTri: m, obbVertices: o,
pontoObb: q, obbCruzaTri: r, obbTri: s, segCruzaObb: t, obbSeg: u, aabbParte: v, verificar: y };
a.IcarColisao = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
