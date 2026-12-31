/*RA:a9b7accae017b94f66ea9ef032a374ec:49093898f336082121e806a4aa37ed32*/
(function (a) {
"use strict";
function b(P, Q) { var R = Number(P); return isFinite(R) ? R : Q; }
var c = 9.80665;
var d = 101325, e = 2.25577e-5, f = 5.25588;
var g = 2000, h = 4000;
var i = 20;
var j = [
[0, 999.84, 1.7930, 0.6113], [10, 999.70, 1.3059, 1.2282], [20, 998.21, 1.0016, 2.3393], [25, 997.05, 0.8900, 3.1699],
[30, 995.65, 0.7972, 4.2470], [40, 992.22, 0.6527, 7.3849], [50, 988.03, 0.5465, 12.352], [60, 983.20, 0.4660, 19.946],
[70, 977.76, 0.4035, 31.201], [80, 971.79, 0.3540, 47.414], [90, 965.31, 0.3142, 70.182], [100, 958.35, 0.2816, 101.42]
];
var k = { T: 0, rho: 1, mu: 2, pv: 3 };
var l = 1e-3;
var m = 1000;
function n(P) {
var Q = b(P, i);
var R = j[0], S = j[j.length - 1], T = Q < R[0] || Q > S[0];
if (Q <= R[0]) S = j[1];
else if (Q >= S[0]) R = j[j.length - 2];
else for (var U = 1; U < j.length; U++) if (j[U][0] >= Q) { R = j[U - 1]; S = j[U]; break; }
var V = (Q - R[0]) / (S[0] - R[0]);
function W(Z) { return R[Z] + (S[Z] - R[Z]) * V; }
var X = W(k.rho), Y = W(k.mu) * l;
return { T: Q, rho: X, mu: Y, nu: Y / X, pv_kpa: W(k.pv), foraDaTabela: T,
fonte: "CRC Handbook of Chemistry and Physics, 97ª ed. (IAPWS), interpolação linear" };
}
var o = n(i).rho;
function p(P) { return Math.PI * P * P / 4; }
function q(P, Q) { return P / p(Q); }
function r(P, Q, R) { return P * Q / R; }
function s(P) { return P * P / (2 * c); }
function t(P, Q) { return P * m / (b(Q, o) * c); }
function u(P, Q) { return P * b(Q, o) * c / m; }
function v(P, Q) {
var R = 3.7, S = 2.51, T = 1e-12, U = 100;
var V = 1 / Math.sqrt(w(P, Q) || 1), W;
for (W = 0; W < U; W++) {
var X = -2 * Math.log(Q / R + S * V / P) / Math.LN10;
if (Math.abs(X - V) <= T * Math.abs(X)) { V = X; break; }
V = X;
}
return 1 / (V * V);
}
function w(P, Q) {
var R = 3.7, S = 5.74, T = 0.9, U = 0.25;
if (!(P > 0)) return null;
var V = Math.log(Q / R + S / Math.pow(P, T)) / Math.LN10;
return U / (V * V);
}
function x(P, Q) {
if (!(P > 0)) return { f: 0, regime: "sem escoamento" };
var R = 64;
if (P <= g) return { f: R / P, regime: "laminar" };
var S = v(P, Q);
return { f: S, regime: P < h ? "crítico" : "turbulento" };
}
var y = { v: 3, J: 5, hf: 4, f: 5 };
function z(P, Q) { return (Math.round(P * Math.pow(10, Q)) / Math.pow(10, Q)).toString().replace(".", ","); }
function A(P, Q, R, S, T) {
var U = q(P, Q), V = r(U, Q, T), W = S / Q, X = x(V, W);
var Y = X.f / Q * s(U), Z = Y * b(R, 0);
return { formula: "darcy", J: Y, hf: Z, v: U, Re: V, f: X.f, regime: X.regime, rr: W,
passos: ["v = Q/A = " + z(U, y.v) + " m/s", "Re = v·D/ν = " + Math.round(V), "ε/D = " + W.toExponential(2),
"f (" + (X.regime === "laminar" ? "64/Re" : "Colebrook-White") + ") = " + z(X.f, y.f),
"J = f/D · v²/2g = " + z(Y, y.J) + " m/m", "hf = J·L = " + z(Z, y.hf) + " m"] };
}
function B(P, Q, R, S) {
var T = 10.67, U = 1.852, V = 4.87;
var W = T * Math.pow(P, U) / (Math.pow(S, U) * Math.pow(Q, V)), X = W * b(R, 0), Y = q(P, Q);
return { formula: "hw", J: W, hf: X, v: Y, C: S, passos: ["v = Q/A = " + z(Y, y.v) + " m/s", "J = 10,67·Q^1,852/(C^1,852·D^4,87) = " + z(W, y.J) + " m/m (C = " + S + ")", "hf = J·L = " + z(X, y.hf) + " m"] };
}
function C(P, Q, R, S) {
var T = { k: 0.0008695, eq: 1.75, ed: 4.75 }, U = { k: 0.002021, eq: 1.88, ed: 4.88 };
var V = S === "aco_galvanizado" ? U : T;
var W = V.k * Math.pow(P, V.eq) / Math.pow(Q, V.ed), X = W * b(R, 0), Y = q(P, Q);
return { formula: "fwh", J: W, hf: X, v: Y, tipo: S === "aco_galvanizado" ? S : "liso",
passos: ["v = Q/A = " + z(Y, y.v) + " m/s", "J = " + V.k + "·Q^" + V.eq + "/D^" + V.ed + " = " + z(W, y.J) + " m/m (Fair-Whipple-Hsiao, " + (V === U ? "aço galvanizado" : "tubo liso") + ")", "hf = J·L = " + z(X, y.hf) + " m"] };
}
function D(P, Q) { return P * s(Q); }
function E(P, Q) { return P * Q; }
function F(P, Q) {
var R = Math.max(0, Math.min(1, b(Q, 1)));
var S = 2 * Math.acos(1 - 2 * R), T = P * P / 8 * (S - Math.sin(S)), U = S * P / 2;
return { theta: S, A: T, P: U, Rh: U > 0 ? T / U : 0 };
}
function G(P, Q, R, S) {
var T = F(Q, S == null ? 1 : S);
var U = 2 / 3, V = 0.5;
var W = T.Rh > 0 ? Math.pow(T.Rh, U) * Math.pow(R, V) / P : 0;
return { Q: W * T.A, v: W, A: T.A, Rh: T.Rh, yD: S == null ? 1 : S };
}
function H(P, Q, R, S) {
var T = 0, U = 1, V;
var W = 100;
for (V = 0; V < W; V++) { var X = T + (U - T) / 3, Y = U - (U - T) / 3;
if (G(Q, R, S, X).Q < G(Q, R, S, Y).Q) T = X; else U = Y; }
var Z = (T + U) / 2, _ = G(Q, R, S, Z).Q;
if (P > _) return { yD: null, Qmax: _, cabe: false };
T = 0; U = Z;
for (V = 0; V < W; V++) { var $ = (T + U) / 2; if (G(Q, R, S, $).Q < P) T = $; else U = $; }
return { yD: (T + U) / 2, Qmax: _, cabe: true };
}
var I = 45.89e-6 / 1e5;
function J() { return 1 / I; }
function K(P, Q, R, S, T) { return Math.sqrt((P / Q) / (1 + P * R / (S * T))); }
function L(P, Q, R) { return 9900 / Math.sqrt(48.3 + P * Q / R); }
function M(P, Q, R, S, T) {
var U = T <= 2 * S / Q;
return { dp_Pa: U ? P * Q * R : 2 * P * S * R / T, rapido: U, tCritico: 2 * S / Q };
}
function N(P) {
var Q = b(P, 0);
return d * Math.pow(1 - e * Q, f) / m;
}
var O = {
VERSAO: 1, G: c, T_PADRAO_C: i, RE_LAMINAR: g, RE_TURBULENTO: h, TABELA_AGUA: j,
agua: n, area: p, velocidade: q, reynolds: r, cargaCinetica: s,
kpaParaM: t, mParaKpa: u,
fatorColebrook: v, fatorSwameeJain: w, fatorAtrito: x,
darcy: A, hazenWilliams: B, fairWhippleHsiao: C,
perdaK: D, perdaLeq: E,
secaoParcial: F, manning: G, laminaParaVazao: H,
pressaoAtmosferica: N, fmt: z, moduloAgua: J, celeridade: K, celeridadeAllievi: L, golpe: M
};
a.HidHidraulica = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
