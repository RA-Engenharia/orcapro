/*RA:0336e20f1cf9871627e643e53bef6636:cc11987887005c43d34ded74bd3e7bcd*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require("./" + P); } catch (Q) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = Math.PI / 180;
function e(O, P) { return typeof O === "number" && isFinite(O) ? O : P; }
function f(O, P, Q) { return O < P ? P : (O > Q ? Q : O); }
var g = { BR: "plástico branco", DIF: "acrilico branco", TRANSP: "acrílico transparente", PRETO: "metal preto", CROMO: "metal cromado", INOX: "inox", FUME: "vidro fume",
VIDRO: "vidro", TELA: "tela preta", BORR: "borracha preta", MBR: "metal branco", GALV: "aço galvanizado estampado", CINZA: "plástico cinza din", VERDE: "indicador dps verde",
AMAR: "botão de teste amarelo", VERM: "manípulo vermelho", LACAG: "laca grafite", LACA: "laca branca" };
function h(O, P, Q, R, S, T, U, V, W, X, Y) {
var Z = f(W, 0.0004, Math.min(T, U, V) / 2.2);
O.caixaR(P, Q, R - U / 2, S, Math.max(1e-3, T), Math.max(1e-3, U), Math.max(1e-3, V), Z, Y ? { k: X || 2, rotX: Y.rotX, rotY: Y.rotY, rotZ: Y.rotZ } : { k: X || 2 });
}
function i(O, P, Q, R, S, T, U, V) { O.caixa(P, Q, R - U / 2, S, T, U, V); }
function j(O, P, Q, R, S, T, U, V) { O.cilH(P, Q, R, S, T, U, "z", { seg: V || 20 }); }
function k(O, P, Q, R, S, T) { O.cil(g.BORR, P, R, Q, S, T, { seg: 10 }); }
function l(O, P, Q, R, S) { j(O, g.PRETO, P, Q, R + 0.0015, S, 0.003, 14); j(O, g.CROMO, P, Q, R + 0.0033, S * 0.72, 0.0012, 14); }
function m(O, P, Q, R, S) {
j(O, g.PRETO, P, Q, R + 0.011, S, 0.022, 18); j(O, g.CROMO, P, Q, R + 0.0225, S * 0.86, 0.003, 18); i(O, g.CROMO, P, Q + S * 0.45, R + 0.0255, 0.0035, S * 0.55, 0.0012);
}
function n(O, P, Q, R, S, T, U, V) {
O.cilH(P, Q, R, S + V, U, T, "x", { seg: 12 });
[-1, 1].forEach(function (W) { O.cilH(P, Q + W * (T / 2 - 0.02), R, S + V / 2, U * 0.6, V, "z", { seg: 8 }); });
}
function o(O, P, Q, R, S, T, U, V) {
O.cil(P, Q, R - T / 2, S + V, U, T, { seg: 12 });
[-1, 1].forEach(function (W) { O.cilH(P, Q, R + W * (T / 2 - 0.02), S + V / 2, U * 0.6, V, "z", { seg: 8 }); });
}
function p(O, P, Q, R, S, T) { i(O, g.TELA, P, Q, R + 0.0005, S, T, 0.001); i(O, g.VERDE, P, Q, R + 0.0013, S * 0.78, T * 0.5, 0.0006); }
function q(O) { return O === "branco" ? g.BR : (O === "preto" ? g.PRETO : g.INOX); }
function r(O, P, Q, R, S) { var T = b("EleFoto", "elefoto.js"); if (!T) throw new Error("a malha da peça (js/elefoto.js) não carregou"); S = S || {}; S.y = R; T.naCena(O, P, Q, S); }
function s(O, P) {
var Q = f(e(P.D, 0.225), 0.06, 1.2), R = f(e(P.Ld, Q - 0.03), 0.03, Q - 0.004);
r(O, "ele_plafon", { red: P.redondo ? 1 : 0, W: Q, H: f(e(P.H, 0.04), 0.01, 0.2), emb: 0, nicho: 0, b: (Q - R) / 2 }, e(P.A, 2.6));
}
function t(O, P) {
var Q = f(e(P.D, 0.3), 0.06, 1.2);
r(O, "ele_plafon", { red: P.redondo ? 1 : 0, W: Q, H: f(e(P.H, 0.01), 0.006, 0.12), emb: 1, nicho: f(e(P.furo, Q - 0.015), 0.04, Q), b: f(e(P.borda, Q * 0.1), 0.003, Q / 4) }, e(P.A, 2.6));
}
function u(O, P) {
r(O, "ele_calha", { L: f(e(P.L, 1.2), 0.3, 3), W: f(e(P.W, 0.06), 0.03, 0.4), H: f(e(P.H, 0.04), 0.02, 0.15), n: Math.round(f(e(P.tubos, 1), 1, 2)), al: P.aletas ? 1 : 0 }, e(P.A, 2.6));
}
function v(O, P) { r(O, "ele_linear", { L: f(e(P.L, 1), 0.2, 3), W: f(e(P.W, 0.05), 0.02, 0.3), H: f(e(P.H, 0.023), 0.01, 0.2), ip: P.vedada ? 1 : 0 }, e(P.A, 2.6)); }
function w(O, P) {
var Q = f(e(P.L, 0.3), 0.02, 1), R = f(e(P.W, 0.1), 0.02, 0.6), S = f(e(P.D, 0.05), 0.01, 0.2), T = e(P.A, 2.2);
if (P.modelo === "farois") r(O, "ele_bloco_emerg", { W: Q, H: R, D: S }, T); else r(O, "ele_emergencia", { W: Q, H: R, D: S, tele: P.modelo === "portatil" ? 1 : 0 }, T);
}
function x(O, P) {
r(O, "ele_refletor", { W: f(e(P.W, 0.215), 0.08, 0.6), H: f(e(P.H, 0.19), 0.06, 0.6), D: f(e(P.Dp, 0.04), 0.02, 0.2), g: f(e(P.tilt, 20), 0, 80), mod: P.branco ? 1 : 0 }, e(P.A, 2.4));
}
function y(O, P) {
var Q = P.modelo === "placa_aletas" ? 1 : P.modelo === "placa_lisa" ? 2 : P.modelo === "solo" ? 3 : 0, R = P.piso || Q === 3;
r(O, "ele_balizador", { W: f(e(P.L, 0.14), 0.03, 0.6), H: f(e(P.H, 0.07), 0.03, 0.4), D: f(e(Q === 3 ? P.H : P.P, 0.07), 0.015, 0.4), mod: Q, piso: R ? 1 : 0, nicho: e(P.nicho, 0) }, R ? 0 : e(P.A, 0.4));
}
function z(O, P) { r(O, "ele_tartaruga", { W: f(e(P.W, 0.2), 0.06, 0.6), H: f(e(P.H, 0.12), 0.04, 0.5), D: f(e(P.P, 0.09), 0.03, 0.3), mod: P.branca ? 1 : 0 }, e(P.A, 2.0)); }
function A(O, P) { r(O, "ele_bocal", { D: f(e(P.D, 0.135), 0.05, 0.4), H: f(e(P.H, 0.045), 0.02, 0.15), db: f(e(P.dBulbo, 0.06), 0.03, 0.15), hl: f(e(P.Htot, 0.108), 0.06, 0.3) }, e(P.A, 2.6)); }
function B(O, P) {
var Q = e(P.A, 2.6), R = f(e(P.L, 1), 0.2, 4), S = f(e(P.D, 0.07), 0.025, 0.2), T = f(e(P.Hh, 0.13), 0.06, 0.4), U = Math.round(f(e(P.n, 1), 1, 6)), V;
r(O, "ele_trilho", { L: R }, Q);
var W = P.corpo > 0 ? f(P.corpo, 0.03, 0.4) : Math.max(S * 0.9, T - 45 * S / 59);
for (V = 0; V < U; V++) r(O, "ele_spot_trilho", { D: S, L: W, g: f(e(P.incl, 30), 0, 80), a: 0, zt: 0.025, leve: U > 1 ? 1 : 0, lat: P.lateral ? 1 : 0 }, Q, { x: U === 1 ? 0 : -R / 2 + 0.2 + V * ((R - 0.4) / (U - 1)) });
}
function C(O, P) {
var Q = f(e(P.W, 0.44), 0.2, 0.9), R = f(e(P.H, 0.26), 0.15, 0.6), S = f(e(P.D, 0.34), 0.2, 0.8) - 0.031, T = e(P.y0, 0.9), U = D(P.acab), V;
var W = T + 0.012, X = R - 0.012;
[-1, 1].forEach(function (ca) { [0.04, S - 0.04].forEach(function (da) { k(O, ca * (Q / 2 - 0.035), da, T, 0.011, 0.012); }); });
h(O, U, 0, W + X / 2, S / 2, Q, X, S, 0.014, 2);
var Y = Q * 0.72, Z = -Q / 2 + 0.012 + Y / 2, _ = X - 0.034, $ = W + X / 2, aa = Q - Y - 0.04, ba = Q / 2 - 0.012 - aa / 2;
h(O, g.PRETO, Z, $, S + 0.002, Y, _, 0.01, 0.006, 1);
h(O, g.TELA, Z, $, S + 0.0078, Y - 0.044, _ - 0.044, 0.004, 0.004, 1);
for (V = 0; V < 6; V++) i(O, g.PRETO, Z, $ - (_ - 0.07) / 2 + V * (_ - 0.07) / 5, S + 0.0102, Y - 0.05, 0.0012, 0.0005);
o(O, g.CROMO, Z + Y / 2 - 0.016, $, S + 0.007, _ * 0.62, 0.0065, 0.017);
h(O, g.PRETO, ba, $, S + 0.0014, aa, _, 0.004, 0.004, 1);
p(O, ba, $ + _ * 0.34, S + 0.0034, aa * 0.76, 0.024);
for (V = 0; V < 6; V++) l(O, ba - aa * 0.2 + (V % 2) * aa * 0.4, $ + _ * 0.12 - Math.floor(V / 2) * 0.03, S + 0.0034, 0.0066);
m(O, ba, $ - _ * 0.32, S + 0.0034, aa * 0.3);
for (V = 0; V < 4; V++) i(O, g.PRETO, Q / 2 - 0.0005, W + X - 0.03 - V * 0.012, S * 0.35, 0.001, 0.0045, S * 0.5);
}
function D(O) { return q(O); }
function E(O, P) {
var Q = f(e(P.W, 0.595), 0.3, 1), R = f(e(P.H, 0.595), 0.3, 1), S = f(e(P.D, 0.55), 0.3, 0.9) - 0.048, T = e(P.y0, 0.9), U = f(e(P.Wn, 0.56), 0.28, Q), V;
var W = 0.095;
h(O, g.PRETO, 0, T + R / 2, S / 2 - 0.01, U, R - 0.012, S - 0.02, 0.006, 1);
h(O, g.INOX, 0, T + R / 2, S - 0.01, Q, R, 0.02, 0.006, 2);
i(O, g.TELA, 0, T + R - W / 2, S + 0.0006, Q - 0.04, W - 0.014, 0.0012);
[-0.215, -0.135, 0.135, 0.215].forEach(function (Z) { m(O, Z, T + R - W / 2, S, 0.0165); });
p(O, 0, T + R - W / 2, S + 0.0006, 0.12, 0.034);
var X = R - W - 0.014, Y = T + X / 2 + 0.007;
h(O, g.INOX, 0, Y, S + 0.006, Q - 0.016, X, 0.014, 0.008, 2);
h(O, g.TELA, 0, Y - 0.01, S + 0.0135, Q - 0.1, X - 0.1, 0.004, 0.006, 1);
for (V = 0; V < 3; V++) i(O, g.PRETO, 0, T + R - W - 0.012 - V * 0.008, S + 0.0004, Q * 0.5, 0.0035, 0.001);
n(O, g.CROMO, 0, Y + X / 2 - 0.036, S + 0.013, Q - 0.15, 0.0085, 0.026);
}
function F(O, P) {
var Q = f(e(P.W, 0.59), 0.3, 1), R = f(e(P.H, 0.055), 0.03, 0.2), S = f(e(P.D, 0.52), 0.3, 0.9), T = e(P.yt, 0.9), U, V = T + 0.006;
h(O, g.TELA, 0, T + 0.003, S / 2, Q, 0.006, S, 0.006, 2);
i(O, g.PRETO, 0, T - (R - 0.0075) / 2, S / 2, Q - 0.05, R - 0.0075, S - 0.05);
i(O, g.INOX, 0, T + 0.003, S - 0.0006, Q - 0.012, 0.0062, 0.0012);
var W = [[-0.145, S * 0.3, 0.085], [0.145, S * 0.3, 0.095], [-0.145, S * 0.67, 0.095], [0.145, S * 0.67, 0.085]];
W.forEach(function (X) {
var Y = X[2];
O.cil(g.MBR, X[0], V, X[1], Y, 0.0004, { seg: 36 }); O.cil(g.TELA, X[0], V + 0.0004, X[1], Y - 0.0022, 0.0004, { seg: 36 });
O.cil(g.MBR, X[0], V + 0.0006, X[1], Y * 0.62, 0.0004, { seg: 32 }); O.cil(g.TELA, X[0], V + 0.001, X[1], Y * 0.62 - 0.002, 0.0004, { seg: 32 });
O.cil(g.MBR, X[0], V + 0.0012, X[1], 0.0045, 0.0004, { seg: 12 });
});
i(O, g.MBR, 0, V + 0.0004, S - 0.034, Q * 0.36, 0.0004, 0.0024);
for (U = -3; U <= 3; U++) { if (U === 0) continue; i(O, g.MBR, U * Q * 0.062, V + 0.0004, S - 0.034, 0.011, 0.0004, 0.011); }
O.cil(g.MBR, 0, V, S - 0.034, 0.0075, 0.0005, { seg: 14 }); O.cil(g.TELA, 0, V + 0.0004, S - 0.034, 0.0055, 0.0004, { seg: 14 });
i(O, g.VERDE, -Q * 0.1, V + 0.0005, S - 0.034, 0.02, 0.0004, 0.008);
}
function G(O, P) {
var Q = f(e(P.W, 0.6), 0.3, 1.2), R = f(e(P.H, 0.6), 0.1, 1.2), S = f(e(P.D, 0.5), 0.2, 0.9), T = e(P.yb, 1.6), U, V = T + 0.0045;
if (P.forma === "depurador") {
var W = S - 0.12, X = R - 0.07;
h(O, g.INOX, 0, V + X / 2, W / 2, Q, X, W, 0.012, 2);
h(O, g.INOX, 0, V + X * 0.28, W - 0.02 + 0.07, Q - 0.012, 0.012, 0.14, 0.004, 1);
i(O, g.GALV, 0, V - 0.0015, W / 2 + 0.03, Q - 0.06, 0.003, W - 0.1);
for (U = -3; U <= 3; U++) i(O, g.PRETO, U * (Q - 0.1) / 7, V - 0.0032, W / 2 + 0.03, 0.0035, 0.001, W - 0.1);
[-1, 1].forEach(function (ma) { O.cil(g.DIF, ma * Q * 0.32, V - 0.0045, W - 0.04, 0.018, 0.0016, { seg: 14 }); });
for (U = -1; U <= 1; U++) l(O, U * 0.04, V + X * 0.28, S, 0.0045);
O.cil(g.MBR, 0, V + X, W * 0.35, 0.075, 0.07 - 0.0045, { seg: 22 });
return;
}
var Y = f(e(P.hc, 0.22), 0.1, R - 0.1), Z = f(e(P.Dch, 0.3), 0.15, S), _ = f(e(P.Wch, 0.3), 0.15, Q), $ = R - 0.0045, aa = S - Z, ba = Math.sqrt(aa * aa + Y * Y);
O.prisma(g.INOX, Q / 2, V, 0, [[0, 0], [0, S], [Y, Z], [Y, 0]], Q, { rotZ: 90 });
var ca = ($ - Y) * 0.56;
h(O, g.INOX, 0, V + Y + ca / 2, Z / 2, _, ca, Z, 0.005, 1);
h(O, g.INOX, 0, V + Y + ca + ($ - Y - ca) / 2, (Z - 0.03) / 2, _ - 0.03, $ - Y - ca, Z - 0.03, 0.004, 1);
i(O, g.PRETO, 0, V + Y + ca, Z / 2 - 0.0, _ - 0.026, 0.003, Z - 0.026);
i(O, g.GALV, 0, V - 0.0015, S / 2, Q - 0.06, 0.003, S - 0.07);
for (U = -4; U <= 4; U++) i(O, g.PRETO, U * (Q - 0.1) / 9, V - 0.0032, S / 2, 0.0035, 0.001, S - 0.07);
[-1, 1].forEach(function (ma) { O.cil(g.DIF, ma * Q * 0.3, V - 0.0045, S * 0.5, 0.017, 0.0016, { seg: 14 }); });
var da = Math.atan2(-aa, Y) / d, ea = Math.atan2(Y, aa) / d, fa = aa / ba, ga = Y / ba, ha = Math.min(0.28, Q * 0.7);
function ia(ma, na) { return [V + ma + fa * na, S - aa * ma / Y + ga * na]; }
var ja = ia(0.045, 0.0004), ka = ia(0.0555, 0), la = ia(0.0805, 0.0004);
O.caixa(g.PRETO, 0, ja[0], ja[1], ha, 0.075, 0.0025, { rotX: da });
for (U = -1; U <= 1; U++) O.cil(g.CROMO, U * ha * 0.2, ka[0], ka[1], 0.0075, 0.0062, { rotX: ea, seg: 12 });
O.caixa(g.VERDE, ha * 0.3, la[0], la[1], 0.034, 0.012, 0.0035, { rotX: da });
}
function H(O, P) {
var Q = f(e(P.W, 0.6), 0.3, 1), R = f(e(P.H, 0.85), 0.3, 1.2), S = f(e(P.D, 0.6), 0.3, 0.9) - 0.045, T = e(P.y0, 0), U = D(P.acab), V;
var W = R > 0.6 ? 0.08 : 0.012, X = 0.075, Y = T + R;
if (W < 0.03) [-1, 1].forEach(function (_) { [0.05, S - 0.05].forEach(function ($) { k(O, _ * (Q / 2 - 0.04), $, T, 0.012, 0.012); }); });
else i(O, g.PRETO, 0, T + W / 2, S / 2 - 0.02, Q - 0.03, W, S - 0.07);
h(O, U, 0, T + W + (R - W) / 2, S / 2 - 0.01, Q, R - W, S - 0.02, 0.01, 2);
h(O, g.PRETO, 0, Y - X / 2 - 0.004, S + 0.0014, Q - 0.012, X, 0.006, 0.005, 1);
p(O, -Q * 0.18, Y - X / 2 - 0.004, S + 0.0044, 0.09, 0.026);
for (V = 0; V < 6; V++) l(O, Q * 0.02 + V * 0.05, Y - X / 2 - 0.004, S + 0.0044, 0.0068);
var Z = R - W - X - 0.012;
h(O, U, 0, T + W + Z / 2, S + 0.002, Q - 0.004, Z, 0.018, 0.008, 2);
i(O, g.BORR, 0, Y - X - 0.0075, S + 0.0012, Q - 0.002, 0.003, 0.014);
n(O, g.CROMO, 0, T + W + Z - 0.04, S + 0.011, Q * 0.58, 0.0085, 0.024);
}
function I(O, P) {
var Q = f(e(P.W, 0.6), 0.3, 1), R = f(e(P.H, 0.85), 0.3, 1.2), S = f(e(P.D, 0.65), 0.3, 0.9) - 0.053, T = e(P.y0, 0), U = !!P.lavaseca, V;
var W = 0.02, X = 0.11, Y = T + R;
[-1, 1].forEach(function ($) { [0.05, S - 0.05].forEach(function (aa) { k(O, $ * (Q / 2 - 0.04), aa, T, 0.014, W); }); });
h(O, g.BR, 0, T + W + (R - W) / 2, S / 2, Q, R - W, S, 0.012, 2);
h(O, g.PRETO, 0, Y - X / 2 - 0.006, S + 0.0014, Q - 0.02, X - 0.01, 0.004, 0.006, 1);
p(O, Q * 0.12, Y - X / 2 - 0.006, S + 0.0034, 0.1, 0.03);
m(O, -Q * 0.06, Y - X / 2 - 0.006, S + 0.002, 0.026);
for (V = 0; V < 3; V++) l(O, Q * 0.32 + (V % 3) * 0.03 - 0.03, Y - X / 2 - 0.006, S + 0.0034, 0.0075);
if (U) { i(O, g.CINZA, -Q * 0.35, Y - X / 2 - 0.006, S + 0.0035, 0.1, 0.05, 0.003); i(O, g.PRETO, -Q * 0.35, Y - X / 2 - 0.006, S + 0.0052, 0.085, 0.0035, 0.001); }
var Z = U ? 0.215 : 0.2, _ = T + W + (R - W - X) * 0.46;
j(O, g.PRETO, 0, _, S + 0.003, Z + 0.026, 0.006, 40);
j(O, g.CROMO, 0, _, S + 0.008, Z, 0.008, 40);
j(O, g.TELA, 0, _, S + 0.0125, Z - 0.032, 0.004, 36);
O.elipsoide(g.FUME, 0, _, S + 0.013, Z - 0.036, 0.04, Z - 0.036, { seg: 28, meia: true, rotX: 90 });
for (V = 0; V < 5; V++) i(O, g.PRETO, 0, T + W + 0.03 + V * 0.01, S + 0.0005, Q * 0.5, 0.0035, 0.001);
}
function J(O, P) {
var Q = f(e(P.W, 1), 0.3, 1.8) - (P.vertical ? 0 : 0.012), R = f(e(P.H, 0.85), 0.3, 2), S = f(e(P.D, 0.65), 0.3, 1) - (P.vertical ? 0.043 : 0.0425), T = e(P.y0, 0), U = 0.04, V;
[-1, 1].forEach(function (W) { [0.07, S - 0.07].forEach(function (X) { k(O, W * (Q / 2 - 0.06), X, T, 0.02, U); }); });
if (P.vertical) {
h(O, g.BR, 0, T + U + (R - U) / 2, S / 2, Q, R - U, S, 0.014, 2);
h(O, g.BR, 0, T + U + (R - U - 0.1) / 2 + 0.002, S + 0.004, Q - 0.012, R - U - 0.1, 0.012, 0.008, 2);
i(O, g.BORR, 0, T + R - 0.13, S + 0.0006, Q - 0.006, 0.003, 0.002);
o(O, g.CROMO, Q / 2 - 0.045, T + R * 0.6, S + 0.01, R * 0.5, 0.009, 0.024);
m(O, -Q / 2 + 0.07, T + R - 0.06, S, 0.018); j(O, g.VERM, Q / 2 - 0.07, T + R - 0.06, S + 0.0025, 0.005, 0.003, 10);
for (V = 0; V < 5; V++) i(O, g.PRETO, 0, T + U + 0.02 + V * 0.01, S + 0.0008, Q * 0.7, 0.0035, 0.001);
return;
}
h(O, g.BR, 0, T + U + (R - U - 0.06) / 2, S / 2, Q, R - U - 0.06, S, 0.014, 2);
h(O, g.BR, 0, T + R - 0.03, S / 2 + 0.006, Q + 0.012, 0.062, S + 0.012, 0.016, 2);
i(O, g.BORR, 0, T + R - 0.062, S / 2, Q + 0.002, 0.003, S + 0.002);
n(O, g.CROMO, 0, T + R - 0.04, S + 0.012, Q * 0.3, 0.0105, 0.02);
[-1, 1].forEach(function (W) { O.cilH(g.CROMO, W * Q * 0.32, T + R - 0.058, 0.011, 0.011, 0.07, "x", { seg: 10 }); });
m(O, -Q * 0.38, T + U + 0.07, S, 0.02); j(O, g.VERM, -Q * 0.28, T + U + 0.07, S + 0.0025, 0.005, 0.003, 10);
for (V = 0; V < 4; V++) i(O, g.PRETO, Q * 0.2, T + U + 0.04 + V * 0.01, S + 0.0008, Q * 0.34, 0.0035, 0.001);
}
function K(O, P) {
var Q = e(P.A, 1.1), R = f(e(P.W, 0.11), 0.05, 0.3), S = f(e(P.H, 0.25), 0.1, 0.6), T = f(e(P.P, 0.2), 0.08, 0.5);
var U = Q + S / 2, V = Q - S / 2, W = S * 0.34, X = U - 0.024 - W / 2 + 0.004, Y = 0.0085, Z = (T - 0.016) * 0.58, _ = 0.016 + Z / 2, $ = X - W * 0.18, aa = T - Y - 0.002;
j(O, g.BR, 0, X, 0.008, R * 0.4, 0.016, 28);
h(O, g.BR, 0, X, _, R, W, Z, 0.034, 3);
i(O, g.CINZA, 0, X, 0.016 + Z + 0.0006, R * 0.46, W * 0.5, 0.0012);
O.cil(g.CINZA, 0, X + W / 2 - 0.004, _, R * 0.22, 0.024, { seg: 24 });
O.cil(g.PRETO, 0, U - 0.0008, _, R * 0.16, 0.0008, { seg: 20 });
i(O, g.PRETO, 0, U + 0.0002, _ + R * 0.07, 0.003, 0.0012, R * 0.14);
j(O, g.VERM, R * 0.28, X + 0.006, 0.016 + Z + 0.0016, 0.0042, 0.0016, 10);
O.cilH(g.CROMO, 0, $, (0.016 + aa) / 2, Y, aa - 0.016, "z", { seg: 14 });
O.elipsoide(g.CROMO, 0, $, aa, Y, Y, Y, { seg: 12 });
O.cil(g.CROMO, 0, V + 0.018, aa, Y, $ - (V + 0.018), { seg: 14 });
O.cil(g.CINZA, 0, V, aa, Y + 0.003, 0.018, { seg: 16 });
O.cil(g.TELA, 0, V - 0.0004, aa, Y, 0.0008, { seg: 14 });
}
function L(O, P) {
var Q = e(P.A, 1.3), R = f(e(P.W, 1.12), 0.4, 2.5), S = f(e(P.H, 0.65), 0.25, 1.5), T = f(e(P.D, 0.06), 0.03, 0.2) - 0.0026;
var U = T - 0.032;
i(O, g.PRETO, 0, Q, 0.0065, R * 0.3, S * 0.34, 0.013);
i(O, g.PRETO, 0, Q, 0.02, R * 0.12, S * 0.06, 0.012);
i(O, g.PRETO, 0, Q + S * 0.06, U - 0.006, R * 0.5, S * 0.52, 0.02);
h(O, g.PRETO, 0, Q, T - 0.016, R, S, 0.032, 0.006, 2);
[-1, 1].forEach(function (W) { i(O, g.CROMO, W * (R / 2 - 0.0006), Q, T - 0.016, 0.0012, S - 0.02, 0.0322); });
[-1, 1].forEach(function (W) { i(O, g.CROMO, 0, Q + W * (S / 2 - 0.0006), T - 0.016, R - 0.02, 0.0012, 0.0322); });
h(O, g.TELA, 0, Q + 0.012, T + 0.0005, R - 0.03, S - 0.054, 0.001, 0.002, 1);
h(O, g.FUME, 0, Q + 0.012, T + 0.0012, R - 0.03, S - 0.054, 0.0008, 0.002, 1);
i(O, g.GALV, 0, Q - S / 2 + 0.0145, T + 0.0003, R * 0.34, 0.012, 0.0008);
for (var V = -6; V <= 6; V++) i(O, g.PRETO, V * R * 0.026, Q - S / 2 + 0.0145, T + 0.0009, 0.0035, 0.008, 0.0004);
j(O, g.DIF, R * 0.4, Q - S / 2 + 0.0145, T + 0.0011, 0.0022, 0.0008, 8);
}
function M(O, P) {
var Q = f(e(P.W, 0.25), 0.1, 0.6), R = f(e(P.H, 0.27), 0.1, 0.6), S = f(e(P.D, 0.18), 0.08, 0.5), T = e(P.yb, 0), U;
i(O, g.GALV, 0, T + 0.005, S / 2, Q, 0.01, S);
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (X) { O.cil(g.CROMO, X[0] * (Q / 2 - 0.014), T + 0.01, S / 2 + X[1] * (S / 2 - 0.014), 0.0075, 0.012, { seg: 6 }); });
h(O, g.MBR, 0, T + 0.022 + (R - 0.022) * 0.36, S / 2, Q - 0.04, (R - 0.022) * 0.72, S - 0.04, 0.018, 2);
h(O, g.LACAG, 0, T + 0.022 + (R - 0.022) * 0.86, S / 2, Q - 0.04, (R - 0.022) * 0.3, S - 0.04, 0.026, 3);
i(O, g.PRETO, 0, T + 0.022 + (R - 0.022) * 0.71, S / 2, Q - 0.036, 0.003, S - 0.036);
for (U = -2; U <= 2; U++) i(O, g.PRETO, Q * 0.08 * U, T + 0.022 + (R - 0.022) * 0.3, S - 0.0405, 0.012, 0.05, 0.001);
var V = Q + 0.2, W = Math.floor(V / 0.025);
i(O, g.GALV, 0, T + 0.07, S * 0.55, V, 0.012, 0.024);
for (U = 0; U < W; U++) i(O, g.GALV, -V / 2 + 0.0125 + U * 0.025, T + 0.0775, S * 0.55, 0.011, 0.005, 0.024);
O.cil(g.CROMO, Q * 0.22, T + 0.12, S - 0.02 + 0.001, 0.012, 0.004, { rotX: 90, seg: 12 });
j(O, g.VERDE, -Q * 0.28, T + 0.15, S - 0.02 + 0.001, 0.0038, 0.002, 8);
}
var N = { M: g, plafon: s, painel: t, tubular: u, linear: v, emergencia: w, refletor: x, balizador: y, tartaruga: z, bocal: A,
spotTrilho: B, microondas: C, forno: E, cooktop: F, coifa: G, lavaLoucas: H, secadora: I, freezer: J,
torneiraEletrica: K, tv: L, motorPortao: M };
a.EleFamilias2Geo = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
