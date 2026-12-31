/*RA:d96b4b0161a42c0bc142b5ec2d469759:0be7afa40f8acf6b1a39ff636ded1bc1*/
(function (a) {
"use strict";
var b = 9.80665;
function c(y) { return typeof y === "number" && isFinite(y); }
function d(y, z) { if (y == null || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function e(y) { return Array.isArray(y) ? y : []; }
function f() { return a.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }
function g(y) { var z = 0, A; for (A = 0; A < y.length; A++) { var B = y[(A + 1) % y.length]; z += y[A][0] * B[1] - B[0] * y[A][1]; } return z / 2; }
function h(y) { var z = 0, A = 0, B = 0, C; for (C = 0; C < y.length; C++) { var D = y[(C + 1) % y.length], E = y[C][0] * D[1] - D[0] * y[C][1]; z += E; A += (y[C][0] + D[0]) * E; B += (y[C][1] + D[1]) * E; } if (Math.abs(z) < 1e-14) return null; return [A / (3 * z), B / (3 * z)]; }
function i(y, z) {
var A = [], B, C = y.length; if (!C) return A;
for (B = 0; B < C; B++) {
var D = y[B], E = y[(B + 1) % C], F = z(D), G = z(E);
if (F >= 0) A.push(D);
if ((F >= 0) !== (G >= 0)) { var H = F / (F - G); A.push([D[0] + (E[0] - D[0]) * H, D[1] + (E[1] - D[1]) * H]); }
}
return A;
}
function j(y, z) {
var A = g(z) < 0 ? z.slice().reverse() : z, B = y, C;
for (C = 0; C < A.length && B.length; C++) {
var D = A[C], E = A[(C + 1) % A.length], F = E[0] - D[0], G = E[1] - D[1];
B = i(B, function (H) { return F * (H[1] - D[1]) - G * (H[0] - D[0]); });
}
return B;
}
function k(y, z) {
var A = y.map(function (B) { return [B[0], B[1]]; });
if (!z) return A;
return j(z, A);
}
function l(y) {
var z = y[0], A = y[1], B = y[2], C = A[0] - z[0], D = A[1] - z[1], E = A[2] - z[2], F = B[0] - z[0], G = B[1] - z[1], H = B[2] - z[2], I = C * G - D * F;
var J = (E * G - H * D) / I, K = (C * H - F * E) / I;
return function (L, M) { return z[2] + J * (L - z[0]) + K * (M - z[1]); };
}
function m(y, z, A) {
var B = 0, C = 0, D = 0;
e(y.T).forEach(function (E) {
var F = [y.P[E[0]], y.P[E[1]], y.P[E[2]]], G = k(F, z); if (G.length < 3) return;
var H = l(F), I = Math.abs(g(G)); D += I;
var J = i(G, function (M) { return A - H(M[0], M[1]); }); if (J.length < 3) return;
var K = Math.abs(g(J)), L = h(J); if (!L || !(K > 0)) return;
B += K * (A - H(L[0], L[1])); C += K;
});
return { vol: B, area: C, areaRegiao: D };
}
function n(y, z, A, B) {
if (!y || !y.ok) return { ok: false, motivo: "Sem superficie do terreno." };
var C = y.zmin, D = y.zmax, E = e(A).length ? A.slice() : (function () { var G = [], H, I = Math.max(2, B || 20); for (H = 0; H <= I; H++) G.push(C + (D - C) * H / I); return G; })();
E.sort(function (G, H) { return G - H; });
var F = E.map(function (G) { var H = m(y, z, G); return { h: G, S: H.vol, A: H.area }; });
return { ok: true, pts: F, areaRegiao: m(y, z, C).areaRegiao };
}
function o(y, z, A, B) {
var C = y.length, D; if (A <= y[0][B]) return y[0][z]; if (A >= y[C - 1][B]) return y[C - 1][z];
for (D = 0; D + 1 < C; D++) if (A <= y[D + 1][B]) { var E = (A - y[D][B]) / (y[D + 1][B] - y[D][B] || 1); return y[D][z] + (y[D + 1][z] - y[D][z]) * E; }
return y[C - 1][z];
}
function p(y, z) { return o(y.pts, "S", z, "h"); }
function q(y, z) {
var A = d(y.Co, f().dados.coefHidraulicos.coOrificio.valor), B = d(y.diam, NaN);
if (!c(B) || !(B > 0)) { var C = d(y.area, 0), D = z - d(y.cota, 0) - 0; return C > 0 && D > 0 ? A * C * Math.sqrt(2 * b * D) : 0; }
var E = z - y.cota; if (!(E > 0)) return 0;
if (E >= B) return A * Math.PI * B * B / 4 * Math.sqrt(2 * b * (E - B / 2));
var F = 2 * Math.acos(1 - 2 * E / B), G = B * B * (F - Math.sin(F)) / 8, H = y.cota + r(B, E);
var I = z - H; return I > 0 ? A * G * Math.sqrt(2 * b * I) : 0;
}
function r(y, z) {
var A = 400, B = 0, C = 0, D, E = z / A; for (D = 0; D < A; D++) { var F = (D + 0.5) * E, G = 2 * Math.sqrt(Math.max(0, (y / 2) * (y / 2) - (F - y / 2) * (F - y / 2))); B += G * E; C += G * E * F; }
return B > 0 ? C / B : 0;
}
function s(y, z) { var A = d(y.Cw, f().dados.coefHidraulicos.cwVertedor.valor), B = z - y.cota; return B > 0 ? A * y.L * Math.sqrt(2 * b) * Math.pow(B, 1.5) : 0; }
function t(y, z) { var A = 0; e(y && y.orificios).forEach(function (B) { A += q(B, z); }); e(y && y.vertedores).forEach(function (B) { A += u(B, z); }); return A; }
function u(y, z) { return s(y, z); }
function v(y, z, A, B) {
B = B || {}; var C = d(y && y.dt, NaN), D = e(y && y.q), E = [];
if (!(C > 0) || !D.length) return { ok: false, motivo: "Hidrograma de entrada sem passo ou sem vazoes." };
if (!z || !z.pts || z.pts.length < 2) return { ok: false, motivo: "Sem curva cota x volume." };
if (!e(A && A.orificios).length && !e(A && A.vertedores).length) return { ok: false, motivo: "Sem estrutura de saida (orificio ou vertedor)." };
var F = z.pts[0].h, G = d(B.cotaTransbordo, z.pts[z.pts.length - 1].h), H = [];
function I(ca) { return 2 * p(z, ca) / C + t(A, ca); }
function J(ca) { var da = F, ea = G, fa, ga; for (fa = 0; fa < 80; fa++) { ga = (da + ea) / 2; if (I(ga) < ca) da = ga; else ea = ga; } return (da + ea) / 2; }
var K = I(G); H = [{ h: G, S: p(z, G), O: t(A, G), psi: K }];
var L = d(B.h0, F), M = p(z, L), N = t(A, L), O = D[0] > 0 ? 0 : 0;
var P = { t: [0], h: [L], S: [M], O: [N], I: [D[0]] }, Q = 0, R = D.length + (B.extra == null ? 20000 : B.extra), S, T = { in: 0, out: 0 };
var U = D[0] || 0, V = { in: D[0] || 0, out: N, h: L };
for (S = 1; S < R; S++) {
var W = S < D.length ? D[S] : 0, X = U + W + 2 * M / C - N, Y = K, Z, _, $;
if (X > Y) {
Z = G; _ = H[H.length - 1].S; $ = H[H.length - 1].O; Q += Math.max(0, (X - Y)) * C / 2; }
else { Z = J(X); _ = p(z, Z); $ = t(A, Z); }
T.in += (U + W) / 2 * C; T.out += (N + $) / 2 * C;
P.t.push(S * C); P.h.push(Z); P.S.push(_); P.O.push($); P.I.push(W);
if (W > V.in) V.in = W; if ($ > V.out) { V.out = $; V.h = Z; }
U = W; M = _; N = $;
if (S >= D.length && N < 1e-5) break;
}
var aa = Math.max.apply(null, P.h), ba = Math.max.apply(null, P.S);
if (Q > 0) E.push("A lamina chegou a cota de transbordo (" + G.toFixed(2) + " m): extravasamento de " + Q.toFixed(1) + " m3.");
return { ok: true, t: P.t, h: P.h, S: P.S, O: P.O, I: P.I, dt: C, picoEntrada: V.in, picoSaida: V.out, amortecimento: V.in > 0 ? 1 - V.out / V.in : 0, hMax: aa, volumeMax: ba,
volEntrou: T.in, volSaiu: T.out, volFinal: P.S[P.S.length - 1], volInicial: p(z, L), extravasado: Q, extravasa: Q > 0, avisos: E, tabela: H,
metodo: "Puls (storage-indication), HEC-22 eq. 10.45, p. 226: 2S/dt + O = (I1 + I2) + (2 S1/dt - O1)" };
}
function w(y, z, A, B, C) {
C = C || {}; var D = 0.02, E = 2.0, F, G, H;
for (F = 0; F < 60; F++) { G = (D + E) / 2; H = v(y, z, { orificios: [Object.assign({}, A, { diam: G })], vertedores: e(C.vertedores) }, C); if (!H.ok) return H; if (H.picoSaida > B) E = G; else D = G; }
G = (D + E) / 2; H = v(y, z, { orificios: [Object.assign({}, A, { diam: G })], vertedores: e(C.vertedores) }, C); H.diamOrificio = G; return H;
}
var x = { VERSAO: 1, G: b, volumeEm: m, curvaVolume: n, volumeDeCota: p, vazaoOrificio: q, vazaoVertedor: s, vazaoSaida: t, puls: v, dimensionarOrificio: w, areaPol: g, cortaConvexo: j };
a.InfDrenDet = x; if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
