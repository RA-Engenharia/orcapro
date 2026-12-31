/*RA:6617a71378d70f3ddccb245bf9e6f7cd:94c77eb96147f2038860d33541ef8f4c*/
(function (a) {
"use strict";
var b = {
tol_m: 0.02,
areaMinEdif_m2: 6,
areaMaxEdif_m2: 5000,
muroEspMin_m: 0.08,
muroEspMax_m: 0.32,
muroCompMin_m: 2.0,
alturaPav_m: 3.0,
alturaPadrao_m: 3.0,
alturaMuroPadrao_m: 2.0,
distTexto_m: 3.0
};
function c(y) { var z = {}, A; for (A in b) z[A] = b[A]; if (y) for (A in y) if (y[A] != null && y[A] !== "") z[A] = +y[A]; return z; }
function d(y, z) { var A = +y; if (!isFinite(A)) return "—"; var B = Math.pow(10, z == null ? 2 : z); return String(Math.round(A * B) / B).replace(".", ","); }
function e(y, z, A, B) {
var C = z.x - y.x, D = z.y - y.y, E = B.x - A.x, F = B.y - A.y;
var G = Math.sqrt(C * C + D * D), H = Math.sqrt(E * E + F * F);
if (!(G > 1e-9) || !(H > 1e-9)) return { ok: false, motivo: "os dois pontos estão juntos — use pontos afastados" };
var I = H / G, J = Math.atan2(F, E) - Math.atan2(D, C), K = Math.cos(J), L = Math.sin(J);
var M = { x: A.x - I * (K * y.x - L * y.y), y: A.y - I * (L * y.x + K * y.y) };
return { ok: true, s: I, r: J, rGraus: J * 180 / Math.PI, t: M };
}
function f(y, z, A, B) {
var C = z.x - y.x, D = z.y - y.y, E = Math.sqrt(C * C + D * D);
if (!(E > 1e-9)) return { ok: false, motivo: "os dois pontos estão juntos — use pontos afastados" };
if (!(+A > 0)) return { ok: false, motivo: "informe a distância real entre os dois pontos, em metros" };
var F = +A / E, G = B || { x: 0, y: 0 };
return { ok: true, s: F, r: 0, rGraus: 0, t: { x: G.x - F * y.x, y: G.y - F * y.y } };
}
function g(y, z) { var A = Math.cos(y.r), B = Math.sin(y.r); return { x: y.s * (A * z.x - B * z.y) + y.t.x, y: y.s * (B * z.x + A * z.y) + y.t.y }; }
function h(y, z) { var A = Math.cos(y.r), B = Math.sin(y.r), C = (z.x - y.t.x) / y.s, D = (z.y - y.t.y) / y.s; return { x: A * C + B * D, y: -B * C + A * D }; }
function i(y, z, A) { var B = g(y, z), C = B.x - A.x, D = B.y - A.y; return Math.sqrt(C * C + D * D); }
function j(y) { var z = 0; for (var A = 0, B = y.length - 1; A < y.length; B = A++) z += (y[B][0] * y[A][1] - y[A][0] * y[B][1]); return z / 2; }
function k(y) { var z = 0; for (var A = 0, B = y.length - 1; A < y.length; B = A++) { var C = y[A][0] - y[B][0], D = y[A][1] - y[B][1]; z += Math.sqrt(C * C + D * D); } return z; }
function l(y, z) {
var A = false;
for (var B = 0, C = z.length - 1; B < z.length; C = B++) {
var D = z[B][0], E = z[B][1], F = z[C][0], G = z[C][1];
if (((E > y[1]) !== (G > y[1])) && (y[0] < (F - D) * (y[1] - E) / ((G - E) || 1e-12) + D)) A = !A;
}
return A;
}
function m(y, z, A, B, C, D) {
var E = C - A, F = D - B, G = E * E + F * F, H = G > 0 ? ((y - A) * E + (z - B) * F) / G : 0;
H = H < 0 ? 0 : H > 1 ? 1 : H; var I = A + H * E - y, J = B + H * F - z; return Math.sqrt(I * I + J * J);
}
function n(y, z) { var A = Infinity; for (var B = 0, C = z.length - 1; B < z.length; C = B++) A = Math.min(A, m(y[0], y[1], z[C][0], z[C][1], z[B][0], z[B][1])); return A; }
function o(y, z) {
var A = Math.max(z * 4, 0.5), B = {}, C = [];
(y || []).forEach(function (K) {
var L = +K.x1, M = +K.y1, N = +K.x2, O = +K.y2;
if (!isFinite(L + M + N + O)) return;
if (Math.abs(N - L) + Math.abs(O - M) < z) return;
C.push({ a: [L, M], b: [N, O], cortes: [0, 1] });
});
var D = 2;
C.forEach(function (K, L) {
var M = Math.floor(Math.min(K.a[0], K.b[0]) / D), N = Math.floor(Math.max(K.a[0], K.b[0]) / D);
var O = Math.floor(Math.min(K.a[1], K.b[1]) / D), P = Math.floor(Math.max(K.a[1], K.b[1]) / D);
for (var Q = M; Q <= N; Q++) for (var R = O; R <= P; R++) { var S = Q + "|" + R; (B[S] || (B[S] = [])).push(L); }
});
var E = {};
Object.keys(B).forEach(function (K) {
var L = B[K];
for (var M = 0; M < L.length; M++) for (var N = M + 1; N < L.length; N++) {
var O = L[M], P = L[N], Q = O < P ? O + "|" + P : P + "|" + O; if (E[Q]) continue; E[Q] = 1;
p(C[O], C[P], z);
}
});
var F = [], G = {};
function H(K, L) {
var M = Math.floor(K / A), N = Math.floor(L / A);
for (var O = -1; O <= 1; O++) for (var P = -1; P <= 1; P++) {
var Q = G[(M + O) + "|" + (N + P)]; if (!Q) continue;
for (var R = 0; R < Q.length; R++) { var S = F[Q[R]]; if (Math.abs(S[0] - K) <= z && Math.abs(S[1] - L) <= z) return Q[R]; }
}
F.push([K, L]); (G[M + "|" + N] || (G[M + "|" + N] = [])).push(F.length - 1); return F.length - 1;
}
var I = [], J = {};
C.forEach(function (K) {
var L = K.cortes.slice().sort(function (N, O) { return N - O; }), M = null;
L.forEach(function (N) {
var O = H(K.a[0] + (K.b[0] - K.a[0]) * N, K.a[1] + (K.b[1] - K.a[1]) * N);
if (M != null && M !== O) { var P = M < O ? M + "|" + O : O + "|" + M; if (!J[P]) { J[P] = 1; I.push([M, O]); } }
M = O;
});
});
return { nos: F, arestas: I };
}
function p(y, z, A) {
var B = y.b[0] - y.a[0], C = y.b[1] - y.a[1], D = z.b[0] - z.a[0], E = z.b[1] - z.a[1];
var F = B * E - C * D, G = Math.sqrt(B * B + C * C), H = Math.sqrt(D * D + E * E);
if (Math.abs(F) > 1e-12) {
var I = z.a[0] - y.a[0], J = z.a[1] - y.a[1], K = (I * E - J * D) / F, L = (I * C - J * B) / F;
var M = A / G, N = A / H;
if (K > -M && K < 1 + M && L > -N && L < 1 + N) { y.cortes.push(Math.max(0, Math.min(1, K))); z.cortes.push(Math.max(0, Math.min(1, L))); }
}
[[y, z], [z, y]].forEach(function (O) {
var P = O[0], Q = O[1], R = Q.b[0] - Q.a[0], S = Q.b[1] - Q.a[1], T = R * R + S * S;
[P.a, P.b].forEach(function (U) {
var V = ((U[0] - Q.a[0]) * R + (U[1] - Q.a[1]) * S) / T;
if (V <= 0 || V >= 1) return;
if (m(U[0], U[1], Q.a[0], Q.a[1], Q.b[0], Q.b[1]) <= A) Q.cortes.push(V);
});
});
}
function q(y) {
var z = y.nos.map(function () { return []; }), A = y.arestas.map(function () { return true; });
y.arestas.forEach(function (F, G) { z[F[0]].push(G); z[F[1]].push(G); });
var B = z.map(function (F) { return F.length; }), C = [];
B.forEach(function (F, G) { if (F === 1) C.push(G); });
while (C.length) {
var D = C.pop();
z[D].forEach(function (F) {
if (!A[F]) return; A[F] = false;
var G = y.arestas[F], H = G[0] === D ? G[1] : G[0];
B[D]--; B[H]--; if (B[H] === 1) C.push(H);
});
}
var E = y.arestas.filter(function (F, G) { return !A[G]; });
return { nos: y.nos, arestas: y.arestas.filter(function (F, G) { return A[G]; }), soltas: E };
}
function r(y) {
var z = y.nos.map(function () { return []; });
y.arestas.forEach(function (D) { z[D[0]].push(D[1]); z[D[1]].push(D[0]); });
z.forEach(function (D, E) {
var F = y.nos[E];
D.sort(function (G, H) { return Math.atan2(y.nos[G][1] - F[1], y.nos[G][0] - F[0]) - Math.atan2(y.nos[H][1] - F[1], y.nos[H][0] - F[0]); });
});
var A = {}, B = [], C = 0;
y.arestas.forEach(function (D) {
[[D[0], D[1]], [D[1], D[0]]].forEach(function (E) {
if (A[E[0] + ">" + E[1]]) return;
var F = E[0], G = E[1], H = [], I = 0;
while (!A[F + ">" + G] && I++ < 100000) {
A[F + ">" + G] = 1; H.push(y.nos[F].slice());
var J = z[G], K = J.indexOf(F), L = J[(K - 1 + J.length) % J.length];
F = G; G = L;
}
var M = j(H);
if (M < -1e-9) B.push(H.reverse()); else if (M > 1e-9) C++;
});
});
return { externos: B, internos: C };
}
function s(y) { return +String(y).replace(/\./g, "").replace(",", "."); }
function t(y) { return +String(y).replace(",", "."); }
function u(y, z) {
var A = String(y || "").toUpperCase().replace(/\s+/g, " ").trim(), B;
if ((B = /\bH\s*=\s*(\d+(?:[.,]\d+)?)/.exec(A))) return { altura: t(B[1]), regra: "H=", txt: y };
if ((B = /(?:^|\s)\+\s*(\d+[.,]\d+)\b/.exec(A))) return { altura: t(B[1]), regra: "cota", txt: y };
if ((B = /T[ÉE]RREO\s*\+\s*(\d+)/.exec(A))) return { altura: (+B[1] + 1) * z.alturaPav_m, regra: "térreo + n", txt: y };
if ((B = /\b(\d+)\s*(?:PAVTOS?|PAVIMENTOS?|PAVS?|PVTOS?)\b/.exec(A))) return { altura: +B[1] * z.alturaPav_m, regra: "n pav", txt: y };
if (/\bT[ÉE]RREO\b/.test(A)) return { altura: z.alturaPav_m, regra: "térreo", txt: y };
return null;
}
var v = /\b(LAGO|LAGOA|RIO|[ÁA]GUA|PISCINA|REPRESA|C[ÓO]RREGO|A[ÇC]UDE)\b/;
function w(y, z) {
z = z || {};
var A = c(y && y.premissas), B = Date.now();
var C = o((y && y.segmentos) || [], A.tol_m), D = q(C), E = r(D);
var F = ((y && y.textos) || []).filter(function (N) { return N && N.txt != null && isFinite(+N.x) && isFinite(+N.y); });
var G = [], H = { pequenos: 0, soltas: D.soltas.length };
var I = E.externos.map(function (N) { return Math.abs(j(N)); }), J = F.map(function (N) {
var O = -1; E.externos.forEach(function (P, Q) { if (l([+N.x, +N.y], P) && (O < 0 || I[Q] < I[O])) O = Q; }); return O;
});
E.externos.forEach(function (N, O) {
var P = I[O], Q = k(N), R = Q / 2, S = R * R - 4 * P;
var T = S >= 0 ? (R - Math.sqrt(S)) / 2 : (Q > 0 ? 2 * P / Q : 0), U = R - T;
var V = F.filter(function (ba, ca) { return J[ca] === O; });
var W = V.length ? V : F.map(function (ba) { return { x: ba, d: n([+ba.x, +ba.y], N) }; }).filter(function (ba) { return ba.d <= A.distTexto_m; })
.sort(function (ba, ca) { return ba.d - ca.d; }).map(function (ba) { return ba.x; });
var X = null, Y = [];
if (T >= A.muroEspMin_m && T <= A.muroEspMax_m && U >= A.muroCompMin_m) { X = "muro"; Y.push("faixa de " + d(T, 2) + " m × " + d(U, 1) + " m"); }
else if (P < A.areaMinEdif_m2) { H.pequenos++; return; }
else if (W.some(function (ba) { return v.test(String(ba.txt).toUpperCase()); })) { X = "agua"; Y.push("texto \"" + W.filter(function (ba) { return v.test(String(ba.txt).toUpperCase()); })[0].txt + "\""); }
else if (P > A.areaMaxEdif_m2) { X = "lote"; Y.push("área de " + d(P, 0) + " m² (maior que " + d(A.areaMaxEdif_m2, 0) + " m²: lote ou quadra)"); }
else { X = "edificacao"; Y.push("contorno fechado de " + d(P, 1) + " m²"); }
var Z = null, _ = false, $;
if (X === "edificacao" || X === "muro") {
for (var aa = 0; aa < W.length && !Z; aa++) Z = u(W[aa].txt, A);
if (Z) Y.push("texto \"" + Z.txt + "\" (" + Z.regra + ") → " + d(Z.altura, 2) + " m");
else { _ = true; Y.push("sem texto de altura: " + d(X === "muro" ? A.alturaMuroPadrao_m : A.alturaPadrao_m, 2) + " m (premissa, ESTIMADA)"); }
}
$ = X === "edificacao" ? (Z ? 0.9 : 0.5) : X === "muro" ? (Z ? 0.85 : 0.7) : X === "agua" ? 0.8 : 0.6;
G.push({ tipo: X, poligono: N, area: Math.round(P * 100) / 100, espessura: X === "muro" ? Math.round(T * 1000) / 1000 : null,
altura: X === "edificacao" || X === "muro" ? (Z ? Z.altura : (X === "muro" ? A.alturaMuroPadrao_m : A.alturaPadrao_m)) : null,
alturaEstimada: _, origem: (y && y.origem) || "", confianca: $, motivos: Y });
});
var K = { edificacao: 0, muro: 1, agua: 2, lote: 3 };
G.sort(function (N, O) { return (K[N.tipo] - K[O.tipo]) || (O.area - N.area); });
var L = { segmentos: ((y && y.segmentos) || []).length, nos: C.nos.length, arestas: C.arestas.length, aparadas: D.soltas.length, contornos: E.externos.length, regioes: E.internos, ms: Date.now() - B };
var M = {}; G.forEach(function (N) { M[N.tipo] = (M[N.tipo] || 0) + 1; });
return { ok: true, propostas: G, porTipo: M, descartes: H, conta: L, premissas: A };
}
var x = { PREMISSAS: b, calibrar2: e, calibrarDist: f, aplicar: g, inverter: h, residuo: i,
area: j, grafo: o, aparar: q, contornos: r, alturaDoTexto: function (y, z) { return u(y, c(z)); }, volumetria: w };
a.IcarPlanta = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
