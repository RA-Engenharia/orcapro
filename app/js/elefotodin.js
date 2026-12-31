/*RA:3d5a812c9a7ef72d63611321277da444:525f9bba305834c8c517ee1046de2a2e*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI, d = 5.5;
function e() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (T) { return null; } } return null; }
function f(T, U) {
var V = [], W = T.length, X, Y;
for (X = 0; X < W; X++) {
var Z = T[X], _ = T[(X + W - 1) % W], $ = T[(X + 1) % W], aa = Z[2] || 0, ba = Math.sqrt((_[0] - Z[0]) * (_[0] - Z[0]) + (_[1] - Z[1]) * (_[1] - Z[1])), ca = Math.sqrt(($[0] - Z[0]) * ($[0] - Z[0]) + ($[1] - Z[1]) * ($[1] - Z[1]));
aa = Math.min(aa, ba * 0.48, ca * 0.48); if (!(aa > 0.05) || !U) { V.push([Z[0], Z[1]]); continue; }
var da = [Z[0] + (_[0] - Z[0]) * aa / ba, Z[1] + (_[1] - Z[1]) * aa / ba], ea = [Z[0] + ($[0] - Z[0]) * aa / ca, Z[1] + ($[1] - Z[1]) * aa / ca];
for (Y = 0; Y <= U; Y++) { var fa = Y / U, ga = 1 - fa; V.push([da[0] * ga * ga + Z[0] * 2 * ga * fa + ea[0] * fa * fa, da[1] * ga * ga + Z[1] * 2 * ga * fa + ea[1] * fa * fa]); }
}
V = V.filter(function (ha, ia) { var ja = V[(ia + V.length - 1) % V.length]; return (ha[0] - ja[0]) * (ha[0] - ja[0]) + (ha[1] - ja[1]) * (ha[1] - ja[1]) > 0.0064; });
return e().chapa.virado(V);
}
function g(T, U) {
var V = T.length; if (!U) return T;
return T.map(function (W, X) {
var Y = T[(X + V - 1) % V], Z = T[(X + 1) % V], _ = [W[0] - Y[0], W[1] - Y[1]], $ = [Z[0] - W[0], Z[1] - W[1]], aa = Math.sqrt(_[0] * _[0] + _[1] * _[1]) || 1, ba = Math.sqrt($[0] * $[0] + $[1] * $[1]) || 1;
var ca = [-_[1] / aa, _[0] / aa], da = [-$[1] / ba, $[0] / ba], ea = [ca[0] + da[0], ca[1] + da[1]], fa = 1 + ca[0] * da[0] + ca[1] * da[1]; if (fa < 0.35) fa = 0.35;
return [W[0] + ea[0] * U / fa, W[1] + ea[1] * U / fa];
});
}
function h(T, U, V, W, X, Y) {
var Z = e(), _ = g(U, X || 0); _.forEach(function (fa, ga) { var ha = ga ? _[ga - 1] : null; if (ha && Math.abs(fa[0] - ha[0]) + Math.abs(fa[1] - ha[1]) < 0.09) _[ga] = ha; });
var $ = _.slice(), aa = U.map(function (fa, ga) { return ga; }), ba = Z.chapa.triangular($, aa, []), ca = X ? [[V, _], [V + X, U], [W - X, U], [W, _]] : [[V, U], [W, U]];
Z.abrir(T); var da = ca.map(function (fa) { return Z.anel(T, fa[1].map(function (ga) { var ha = Y ? Y(ga[0], ga[1]) : ga; return [fa[0], ha[1], ha[0], 0]; })); }), ea;
for (ea = 1; ea < da.length; ea++) Z.liga(T, da[ea], da[ea - 1]);
ba.forEach(function (fa) { Z.tri(T, da[0].i + fa[0], da[0].i + fa[1], da[0].i + fa[2]); Z.tri(T, da[da.length - 1].i + fa[0], da[da.length - 1].i + fa[2], da[da.length - 1].i + fa[1]); });
Z.fechar(T);
}
function i(T, U, V, W, X, Y, Z, _) {
function $(aa, ba) { return [[U - W / 2 + aa, V - X / 2 + aa, ba, 0], [U + W / 2 - aa, V - X / 2 + aa, ba, 0], [U + W / 2 - aa, V + X / 2 - aa, ba, 0], [U - W / 2 + aa, V + X / 2 - aa, ba, 0]]; }
e().loft(T, _ ? [$(0, Y), $(0, Z - _), $(_, Z)] : [$(0, Y), $(0, Z)]);
}
function j(T, U, V, W, X, Y, Z, _) {
function $(aa) { var ba = []; [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].forEach(function (ca) { [0, 45, 90].forEach(function (da) { var ea = (ca[2] + da) * c / 180; ba.push([U + ca[0] * (W / 2 - Y) + Y * Math.cos(ea), V + ca[1] * (X / 2 - Y) + Y * Math.sin(ea), aa, 0]); }); }); return ba; }
e().loft(T, [$(Z), $(_)]);
}
var k = {
"0": "10 01 05 16 36 45 41 30 10", "1": "04 26 20", "2": "05 16 36 45 44 00 40", "3": "05 16 36 45 44 33 13|33 42 41 30 10 01", "4": "40 46 02 42", "5": "46 06 03 33 42 41 30 10 01", "6": "45 36 16 05 01 10 30 41 42 33 03", "7": "06 46 10",
"8": "13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33", "9": "01 10 30 41 45 36 16 05 04 13 43", A: "00 26 40|11 31", B: "03 06 36 45 44 33 03 00 30 41 42 33", C: "45 36 16 05 01 10 30 41", D: "00 06 26 44 42 20 00", E: "46 06 00 40|03 33", F: "46 06 00|03 33",
G: "45 36 16 05 01 10 30 41 43 23", H: "00 06|40 46|03 43", I: "20 26", K: "00 06|46 02|13 40", L: "06 00 40", M: "00 06 22 46 40", N: "00 06 40 46", O: "10 01 05 16 36 45 41 30 10", P: "00 06 36 45 44 33 03", R: "00 06 36 45 44 33 03|23 40", S: "45 36 16 05 04 13 33 42 41 30 10 01",
T: "06 46|26 20", U: "06 01 10 30 41 46", V: "06 20 46", X: "00 46|06 40", W: "06 10 23 30 46", J: "46 41 30 10 01", Q: "10 01 05 16 36 45 41 30 10|22 40", Y: "06 23 46|23 20", "(": "26 15 11 20", ")": "26 35 31 20", "+": "03 43|21 25", "'": "26 24", Z: "06 46 00 40", "/": "00 46", "-": "13 33", ".": "20 21", ",": "21 10", ":": "21 22|24 25", "~": "03 14 32 43", "=": "02 42|04 44", "\u00b7": "23 24", "\u0394": "00 26 40 00"
};
var l = { "\u00c1": "A1", "\u00c0": "A2", "\u00c2": "A3", "\u00c3": "A4", "\u00c9": "E1", "\u00ca": "E3", "\u00cd": "I1", "\u00d3": "O1", "\u00d4": "O3", "\u00d5": "O4", "\u00da": "U1", "\u00dc": "U5", "\u00c7": "C6", "\u2013": "-", "\u2014": "-", "\u00b2": "2", "\u00ba": "O", "\u00aa": "A" };
var m = { "1": "27 38", "2": "27 18", "3": "17 28 37", "4": "07 18 37 48", "5": "17 18|37 38" }, n = [[2, 0], [2.6, -1], [1.2, -1.7]];
function o(T, U, V, W) { return T.length ? T.length * U * 4 / 6 * (W || 1) + (T.length - 1) * U * (V == null ? 0.32 : V) : 0; }
function p(T, U, V, W, X, Y, Z) {
Z = Z || {}; U = String(U == null ? "" : U).toUpperCase(); var _ = X / 6, $ = Z.lx || 1, aa = o(U, X, Z.esp, $), ba = Z.alinha === "centro" ? V - aa / 2 : Z.alinha === "direita" ? V - aa : V, ca = X * (Z.peso || 0.13) / 2, da = e(), ea;
for (ea = 0; ea < U.length; ea++) {
var fa = U.charAt(ea), ga = l[fa] || fa, ha = ga.length > 1 ? ga.charAt(1) : "";
if (ha === "6") q(T, n.map(function (ia) { return [ba + ia[0] * _ * $, W - X / 2 + ia[1] * _]; }), ca, Y, da, Z.luz);
((k[ga.charAt(0)] || "") + (m[ha] ? "|" + m[ha] : "")).split("|").forEach(function (ia) {
if (!ia) return; var ja = ia.split(" ").map(function (ka) { return [ba + (+ka.charAt(0)) * _ * $, W - X / 2 + (+ka.charAt(1)) * _]; }); q(T, ja, ca, Y, da, Z.luz);
});
ba += X * 4 / 6 * $ + X * (Z.esp == null ? 0.32 : Z.esp);
}
}
function q(T, U, V, W, X, Y) {
var Z = U.length, _ = Z > 2 && Math.abs(U[0][0] - U[Z - 1][0]) < 1e-9 && Math.abs(U[0][1] - U[Z - 1][1]) < 1e-9, $, aa = [];
function ba(oa, pa) { var qa = pa[0] - oa[0], ra = pa[1] - oa[1], sa = Math.sqrt(qa * qa + ra * ra) || 1; return [qa / sa, ra / sa]; }
for ($ = 0; $ < Z; $++) {
var ca = $ ? U[$ - 1] : _ ? U[Z - 2] : null, da = $ < Z - 1 ? U[$ + 1] : _ ? U[1] : null, ea = ca ? ba(ca, U[$]) : ba(U[$], da), fa = da ? ba(U[$], da) : ea, ga = -(ea[1] + fa[1]), ha = ea[0] + fa[0], ia = 1 + ea[0] * fa[0] + ea[1] * fa[1], ja = U[$];
if (ia < 0.3) ia = 0.3; ga = ga / ia * V; ha = ha / ia * V;
if (!ca || !da) { var ka = ca ? 1 : -1, la = ca ? ea : fa; ja = [ja[0] + la[0] * V * ka, ja[1] + la[1] * V * ka]; }
var ma = W(ja[0] + ga, ja[1] + ha), na = W(ja[0] - ga, ja[1] - ha); T.v.push([ma[0], ma[1], ma[2], Y || 0], [na[0], na[1], na[2], Y || 0]); aa.push(T.v.length - 2);
}
for ($ = 1; $ < Z; $++) { X.tri(T, aa[$ - 1], aa[$ - 1] + 1, aa[$]); X.tri(T, aa[$], aa[$ - 1] + 1, aa[$] + 1); }
}
function r(T, U, V, W, X, Y, Z) { var _ = T.v.length; [[U, W], [V, W], [V, X], [U, X]].forEach(function ($) { var aa = Y($[0], $[1]); T.v.push([aa[0], aa[1], aa[2], Z || 0]); }); e().tri(T, _, _ + 1, _ + 2); e().tri(T, _, _ + 2, _ + 3); }
function s(T, U, V, W, X, Y, Z, _) {
var $ = e(), aa, ba, ca = Math.cos(Z), da = Math.sin(Z), ea = X * 0.17, fa = X * 0.72;
function ga(sa) { return [[fa, ea], [ea, ea], [ea, fa], [-ea, fa], [-ea, ea], [-fa, ea], [-fa, -ea], [-ea, -ea], [-ea, -fa], [ea, -fa], [ea, -ea], [fa, -ea]].map(function (ta) { return [ta[0] * ca * sa - ta[1] * da * sa, ta[0] * da * sa + ta[1] * ca * sa]; }); }
if (Y === 2) return;
if (Y === 1) {
$.torno(T.metal, [[W - 1, X], [W, X]], 8, { eixo: [0, 0, 1], c: [U, V, 0], fase: c / 8 });
[[fa, ea], [ea, fa]].forEach(function (sa) { var ta = T.escuro.v.length; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (ua) { T.escuro.v.push([U + ua[0] * sa[0] * ca - ua[1] * sa[1] * da, V + ua[0] * sa[0] * da + ua[1] * sa[1] * ca, W + 0.06, 0]); }); $.tri(T.escuro, ta, ta + 1, ta + 2); $.tri(T.escuro, ta, ta + 2, ta + 3); });
return;
}
var ha = T.metal, ia = 18, ja = [], ka = [], la = [], ma = ga(1), na;
$.abrir(ha); na = ha.v.length;
for (aa = 0; aa < ia; aa++) { ba = b * aa / ia; la.push([X * 0.94 * Math.cos(ba), X * 0.94 * Math.sin(ba)]); ja.push(aa); }
ma.forEach(function (sa, ta) { la.push(sa); ka.push(ia + ta); });
la.forEach(function (sa) { ha.v.push([U + sa[0], V + sa[1], W, 0]); });
$.chapa.triangular(la, ja, [ka]).forEach(function (sa) { $.tri(ha, na + sa[0], na + sa[1], na + sa[2]); });
var oa = $.anel(ha, la.slice(0, ia).map(function (sa) { return [U + sa[0] / 0.94, V + sa[1] / 0.94, W - 0.35, 0]; })), pa = $.anel(ha, la.slice(0, ia).map(function (sa) { return [U + sa[0] / 0.94, V + sa[1] / 0.94, W - 2, 0]; }));
$.liga(ha, { i: oa.i, n: ia }, { i: na, n: ia }); $.liga(ha, pa, oa); for (aa = 1; aa < ia - 1; aa++) $.tri(ha, pa.i, pa.i + aa + 1, pa.i + aa);
var qa = $.anel(ha, ga(0.82).map(function (sa) { return [U + sa[0], V + sa[1], Math.max(W - 1.2, _), -0.82]; })); $.liga(ha, { i: na + ia, n: 12 }, qa);
var ra = ha.v.length; ha.v.push([U, V, Math.max(W - 1.2, _), -0.86]); for (aa = 0; aa < 12; aa++) $.tri(ha, ra, qa.i + aa, qa.i + (aa + 1) % 12);
}
function t(T, U, V, W, X, Y, Z, _, $) {
var aa = e(), ba = $ === 0 ? 24 : 10; if ($ === 2) return;
var ca = X > 0.2 ? [[W - 0.6, Y], [W, Y], [W + X - 0.3, Z + 0.15], [W + X, Z - 0.15], [W + X, _ + 0.2], [W + X - 0.3, _], [W - 0.6, _]] : [[W - 0.6, Y], [W + 0.05, Y], [W + 0.12, Z], [W + 0.12, _ + 0.15], [W - 0.1, _], [W - 0.6, _]];
if ($ === 1) ca = [[W - 0.6, Y], [W + Math.max(0.12, X), Z], [W + Math.max(0.12, X), _], [W - 0.6, _]];
aa.torno(T.corpo, ca, ba, { volta: true, eixo: [0, 0, 1], c: [U, V, 0] });
var da = T.escuro.v.length, ea; T.escuro.v.push([U, V, W + 0.03, 0]); for (ea = 0; ea < ba; ea++) T.escuro.v.push([U + (_ + 0.05) * Math.cos(b * ea / ba), V + (_ + 0.05) * Math.sin(b * ea / ba), W + 0.03, 0]); for (ea = 0; ea < ba; ea++) aa.tri(T.escuro, da, da + 1 + ea, da + 1 + (ea + 1) % ba);
}
function u(T, U, V, W) {
var X = Math.acos(U / T), Y = [], Z; for (Z = 0; Z <= V; Z++) { var _ = -X + 2 * X * Z / V; Y.push([T * Math.cos(_) - U, T * Math.sin(_)]); }
Y.push([-(W || 1), Y[Y.length - 1][1]]); Y.push([-(W || 1), Y[0][1]]); return e().chapa.virado(Y);
}
function v(T, U, V, W) {
var X = W === 0 ? 10 : W === 1 ? 4 : 2, Y = u(V.R, V.fundo, X), Z = u(V.Rb, V.fundo, X);
function _($, aa) { return [V.zf + $, V.y + aa]; }
h(T.manopla, Y, U + V.x0, U + V.x1, 0, _);
if (W < 2) V.b.forEach(function ($) { h(T.corpo, Z, U + $[0], U + $[1], W === 0 ? 0.35 : 0, _); });
}
function w(T, U, V) {
var W = T.ponta, X = T.meia, Y = T.colo;
if (Y == null) return f([[T.R - 0.8, -X, 0], [W, -X * 0.8, X * 0.9], [W, X * 0.8, X * 0.9], [T.R - 0.8, X, 0]], U);
if (V) return f([[Y, -X, 1.1], [W, -X, X * 0.75], [W, X, X * 0.75], [Y, X, 1.1]], U);
return f([[T.R - 0.8, -X * 0.66, 0], [Y, -X * 0.66, 0], [Y + 0.4, -X, 0.3], [W, -X, X * 0.75], [W, X, X * 0.75], [Y + 0.4, X, 0.3], [Y, X * 0.66, 0], [T.R - 0.8, X * 0.66, 0]], U);
}
function x(T) { var U = Math.cos(T.ang), V = Math.sin(T.ang), W = T.zf - T.fundo; return function (X, Y) { return [W + X * U - Y * V, T.y + X * V + Y * U]; }; }
function y(T, U, V) { var W = T.zf - T.fundo, X = V * c / 180, Y = Math.cos(X), Z = Math.sin(X), _ = T.R + 0.06; return function ($, aa) { return [U + $, T.y + _ * Z + aa * Y, W + _ * Y - aa * Z]; }; }
var z = { FT86: "Steck FT-86/01, p. 5 e 6", FT46: "Steck FT-46/00, p. 4", DPS: "catálogo Steck, p. 64 e 65" };
var A = {
mini: { passo: 17.7, alto: 38.5, baixo: -37.9, trava: -40.5, corpo: 36.9, colar: 2.1, face: 61, r: 3.5, px: 0, py: [32.2, -31.8], pr: 3.6, c0: 5.85, c1: 5.0, ci: 4.1,
tam: { y: -8.1, fundo: 6.6, R: 9.35, Rb: 9.05, x0: -5, x1: 5, b: [[-8.3, -5.05], [5.05, 8.1]], ponta: 17.9, meia: 3, colo: 13.2, ang: -c / 4 }, marca: [15.3, 2.7, 11.7, 8.4, 5.3, 1.9, 1.25], fonte: z.FT86 },
geral: { passo: 27, alto: 40.4, baixo: -40.2, trava: -46, corpo: 44, colar: 0, face: 60, r: 3, px: -4.6, py: [31.2, -29.6], pr: 3.9, c0: 5, c1: 4.8, ci: 4.4,
tam: { y: -8.3, fundo: 6.4, R: 9.35, Rb: 9.05, x0: -5.5, x1: 6.7, b: [[-11.6, -5.55], [6.75, 12.6]], ponta: 18.4, meia: 3.4, colo: 13, ang: -c / 4 }, marca: [16.9, 2.8, 12.1, 9, 6, 1.85, 1.2], fonte: z.FT86 },
dr: { passo: 18, alto: 41, baixo: -39.6, trava: -41, corpo: 50, face: 65.9, r: 2, py: [33.5, -31.5], pr: 3.6, c0: 5.6, c1: 5.5, ci: 4.2,
tam: { y: -8.2, fundo: 3.7, R: 8.9, Rb: 9.3, x0: -14.1, x1: -0.6, b: [[-16.6, -14.15], [-0.55, 2.1]], ponta: 18.3, meia: 2.2, colo: null, ang: -42 * c / 180 }, fonte: z.FT46 },
dps: { passo: 18, alto: 45.2, baixo: -44.8, trava: -45.8, corpo: 49.5, face: 70, r: 3, py: [37.6, -37.1], pr: 3.6, c0: 4.6, c1: 4.5, ci: 4.1, fonte: z.DPS }
};
function B(T, U) {
var V = T.zc, W = T.zf, X = T.hf, Y = T.ya, Z = T.yb, _ = T.r, $;
if (U === 2) $ = [[0, Y], [V, Y], [V, X], [W, X], [W, -X], [V, -X], [V, Z], [0, Z], [0, -18.5], [d, -18.5], [d, 17.5], [0, 17.5]];
else $ = (T.corcova ? [[0, Y - 2, 0.8], [8.7, Y - 2, 0], [16, Y, 3], [23.5, Y, 0], [26, Y + 1, 0.8], [29, Y + 1, 0.8], [31.5, Y, 0]] : [[1.2, Y, 0.5]]).concat([[V, Y, 0.9], [V, X + 4, 0], [V, X, 0], [W, X, _]].concat(U === 0 ? [[W, 7, 0], [W, 3, 0]] : [], [[W, -X, _], [V, -X, 0], [V, -X - 4, 0], [V, Z, 0.9]]),
T.corcova ? [[31.5, Z, 0], [29, Z - 1, 0.8], [26, Z - 1, 0.8], [23.5, Z, 0], [16, Z, 3], [8.7, Z + 2, 0], [0, Z + 2, 0.8]] : [[0, Z, 0.8]], [[0, -21, 0.6], [2, -19, 0], [d, -19, 0], [d, 17.5, 0], [4.6, 17.5, 0], [3.8, 16.2, 0.5], [0, 16.2, 0.8]]);
return f($, U === 0 ? 3 : 1);
}
function C() { var T = {}, U = e(); ["corpo", "manopla", "metal", "escuro", "janela", "botao", "preto", "cor", "branco", "trava", "costura", "teste", "moldura"].forEach(function (V) { T[V] = U.Bruta(); T[V].luz = true; }); return T; }
function D(T, U, V, W, X, Y, Z) {
if (Z === 2) return; var _ = e(); [[V, 1], [W, -1]].forEach(function ($) { var aa = T.escuro.v.length, ba = $[0] + $[1] * 0.04; [[U - Y / 2, X - 15], [U + Y / 2, X - 15], [U + Y / 2, X - 7], [U - Y / 2, X - 7]].forEach(function (ca) { T.escuro.v.push([ca[0], ba, ca[1], 0]); }); if ($[1] > 0) { _.tri(T.escuro, aa, aa + 2, aa + 1); _.tri(T.escuro, aa, aa + 3, aa + 2); } else { _.tri(T.escuro, aa, aa + 1, aa + 2); _.tri(T.escuro, aa, aa + 2, aa + 3); } });
}
function E(T, U, V, W, X, Y) { if (Y < 2) { i(T.trava, U, (W + 1 + X) / 2, V, W + 1 - X, 3.9, 5.7, 0); if (Y === 0) h(T.trava, e().chapa.virado([[0.4, -20.4], [3.4, -20.4], [3.4, -14.2], [0.4, -17.4]]), U - V / 2, U + V / 2, 0); } }
function F(T, U, V, W, X, Y, Z) {
var _ = e(), $ = U * (V + 0.04); function aa(ea, fa) { return [$, fa, ea]; }
function ba(ea) { q(T, ea, 0.11, aa, _, -0.4); }
function ca(ea) { if (U > 0) for (var fa = ea; fa < T.f.length; fa++) T.f[fa] = [T.f[fa][0], T.f[fa][2], T.f[fa][1]]; }
var da = T.f.length;
if (Y) { ba([[17.5, W - 0.5], [17.5, 17], [11.5, 9], [11.5, -8], [17.5, -16], [17.5, X + 0.5]]); ba([[38, W - 0.5], [38, 25], [42.7, 19], [42.7, -21], [38, -28], [38, X + 0.5]]); }
else { ba([[18, W - 0.5], [18, 33.7], [15.4, 29.9], [11.5, 23.2], [11.5, -21.8], [15.4, -28.7], [18, -33.5], [18, X + 0.5]]); ba([[34.8, W - 0.5], [34.8, 24.8], [39.4, 16.4], [39.4, -13], [34.8, -21.4], [34.8, X + 0.5]]); }
(Y ? [[10, 29, 2.4], [11, -19, 2.4], [55, 18.5, 2.3], [55, -18.5, 2.3]] : [[13, 34.2, 2.2], [6.1, 27.8, 1.75], [12.4, -33.3, 2.2], [39.8, 24.6, 1.9], [39.8, -23.9, 1.9], [61.5, -8.1, 2.2], [54.4, -18.5, 1.8], [58.8, -18.9, 1.8]]).forEach(function (ea) { ba(_.chapa.circulo(ea[2], 12).concat([[ea[2], 0]]).map(function (fa) { return [ea[0] + fa[0], ea[1] + fa[1]]; })); });
if (!Y) ba([[42.4, Z - 9.3], [56.5, Z - 9.3], [56.5, Z - 1.8], [42.4, Z - 1.8], [42.4, Z - 9.3]]);
ca(da);
}
function G(T, U, V, W, X) {
var Y = e(), Z = 0.075; p(T, String(W), U - 0.9, V + 0.3, 1.1, X, { alinha: "centro", peso: 0.12 }); p(T, String(W + 1), U - 0.9, V - 5.6, 1.1, X, { alinha: "centro", peso: 0.12 });
[[[U, V + 0.9], [U, V - 0.8]], [[U - 0.45, V - 0.35], [U + 0.45, V - 1.25]], [[U + 0.45, V - 0.35], [U - 0.45, V - 1.25]], [[U - 0.9, V - 1.3], [U, V - 2.5], [U, V - 2.8], [U + 0.7, V - 2.8], [U + 0.7, V - 3.6], [U, V - 3.6], [U, V - 3.9], [U + 0.6, V - 4.1], [U + 0.75, V - 4.6], [U + 0.5, V - 5.1], [U, V - 5.2], [U, V - 6.1]]].forEach(function (_) { q(T, _, Z, X, Y); });
}
function H(T) {
var U = T.geral ? A.geral : A.mini, V = C(), W = T.nivel || 0, X = T.n, Y = T.W / X, Z, _ = Y / U.passo;
var $ = d + (T.Dc - (U.colar || 0)), aa = d + T.Dt - (T.geral ? 12.5 : 12), ba = U.alto * T.alt / (T.geral ? 86.4 : 80), ca = U.baixo * T.alt / (T.geral ? 86.4 : 80), da = T.Hf / 2;
var ea = B({ zc: $, zf: aa, hf: da, ya: ba, yb: ca, r: U.r, corcova: !T.geral }, W), fa = {}, ga; for (ga in U.tam) fa[ga] = U.tam[ga]; fa.zf = aa; if (T.ligado) fa.ang = c / 4;
function ha(sa, ta) { return [sa, ta, aa + 0.05]; }
if (W === 2) h(V.corpo, ea, -T.W / 2, T.W / 2, 0);
for (Z = 0; Z < X; Z++) {
var ia = (Z - (X - 1) / 2) * Y;
if (W < 2) h(V.corpo, ea, ia - Y / 2 + 0.03, ia + Y / 2 - 0.03, W === 0 ? 0.4 : 0);
var ja = {}; for (ga in fa) ja[ga] = fa[ga]; v(V, ia, ja, W);
[0, 1].forEach(function (sa) { var ta = U.py[sa] * (sa ? ca / U.baixo : ba / U.alto); t(V, ia + U.px * _, ta, $, U.colar || 0, U.c0, U.c1, U.ci, W); s(V, ia + U.px * _, ta, $ + (U.colar ? 0.9 : 0.14), U.pr, W, 0.35 + Z * 0.5 + sa * 0.8, $ + 0.06);
if (W === 0 && X > 1 && !T.geral) i(V.corpo, ia - 1.4, (sa ? -1 : 1) * (da + 1.5), 6, 3, $ - 0.5, $ + 1.5, 0.3); });
D(V, ia + U.px * _, ba, ca, $, 8.5, W);
if (W < 2 && (Z === 0 || Z === X - 1)) E(V, ia, 8, ca, U.trava * T.alt / (T.geral ? 86.4 : 80), W);
var ka = x(fa), la = w(fa, W === 0 ? 3 : 1);
if (X === 1) h(V.manopla, la, ia + fa.x0 + 0.3, ia + fa.x1 - 0.3, W === 0 ? 0.5 : 0, ka);
else if (W < 2) h(V.manopla, f([[fa.R - 0.8, -fa.meia * 0.66, 0], [fa.colo + 0.6, -fa.meia * 0.66, 0], [fa.colo + 0.6, fa.meia * 0.66, 0], [fa.R - 0.8, fa.meia * 0.66, 0]], 0), ia + fa.x0 + 0.3, ia + fa.x1 - 0.3, 0, ka);
if (W === 0) { var ma = y(fa, ia + (fa.x0 + fa.x1) / 2, T.ligado ? -20 : 21); if (T.ligado) p(V.branco, "I\u00b7ON", 0, 0, 1.6, ma, { alinha: "centro" }); else p(V.branco, "O\u00b7OFF", 0, 0, 1.6, ma, { alinha: "centro" }); }
if (T.geral && W < 2) { i(T.ligado ? V.escuro : V.janela, ia + 9.6, 3.8, 7.4, 2.6, aa - 0.6, aa + 0.08, 0); if (!T.ligado && W === 0) r(V.branco, ia + 11.1, ia + 12.7, 2.6, 5, function (sa, ta) { return [sa, ta, aa + 0.12]; }); }
}
if (X > 1) {
h(V.manopla, w(fa, W === 0 ? 3 : 1, true), -T.W / 2 + 0.4, T.W / 2 - 0.4, W === 0 ? 0.9 : 0, x(fa));
if (W === 0) [-1, 1].forEach(function (sa) { var ta = x(fa), ua = [[15, -fa.meia - 0.04], [17, -fa.meia - 0.04], [17, -fa.meia + 0.5], [15, -fa.meia + 0.5]]; h(V.escuro, e().chapa.virado(ua), sa * Y * 0.5 - 2.2, sa * Y * 0.5 + 2.2, 0, ta); });
}
if (W === 0) [-1, 1].forEach(function (sa) { F(V.costura, sa, T.W / 2, ba, ca, T.geral, da); });
var na = U.marca, oa = -T.W / 2 + 1.3, pa = -T.W / 2 + Y - 1.3;
if (W === 0) {
if (T.marca) { p(V.cor, "STECK", oa, na[0], na[1], ha, { peso: 0.24, esp: 0.17 }); var qa = oa + o("STECK", na[1], 0.17) + 0.8; if (T.geral) r(V.cor, qa, pa + 0.4, na[0] - 1.6, na[0] + 1.6, ha); for (Z = 1; Z < X; Z++) { var ra = -T.W / 2 + Z * Y; r(V.cor, ra + (T.geral ? 1 : Z === 1 ? 0.2 : -0.2), ra + Y - (Z === X - 1 || T.geral ? 1 : 0), na[0] - 1.6, na[0] + 1.6, ha); } }
p(V.preto, T.serie || "SD", oa, na[2], na[5], ha); p(V.preto, X + "P", pa - (T.geral ? 9.5 : 0), na[2], na[5], ha, { alinha: "direita" });
[X > 1 ? "400V~" : "230/400V~", "50/60HZ", T.norma || "", (T.kA ? Math.round(T.kA * 1000) + "A" : "")].forEach(function (sa, ta) { if (sa) p(V.preto, sa, oa, na[4] - ta * 1.95, na[6] * 1.08, ha, { peso: 0.12, esp: 0.2, lx: 0.72 }); });
if (T.geral) for (Z = 0; Z < X; Z++) G(V.preto, pa - 0.4 - (X - 1 - Z) * 2.7, 11.6, 2 * Z + 1, ha);
else for (Z = 0; Z < X; Z++) G(V.preto, X > 1 ? pa + 3 + Z * 2.9 : pa - 0.7, na[4] + 0.6, 2 * Z + 1, ha);
}
if (W < 2 && T.rotulo) p(V.preto, T.rotulo, oa, W === 0 ? na[3] : 9, W === 0 ? 2.3 : 3.4, ha, { peso: W === 0 ? 0.17 : 0.18 });
return V;
}
function I(T, U, V, W, X) {
var Y = e(), Z = 0.08, _ = W > 2 ? 1.9 : 2.2, $ = U + 4.6, aa = $ + (W - 1) * _, ba, ca = V - 6.2; function da(fa) { q(T, fa, Z, X, Y); }
for (ba = 0; ba < W; ba++) { var ea = $ + ba * _; da([[ea, V], [ea, V - 1.2]]); da([[ea - 0.7, V - 1.4], [ea, V - 2.9], [ea, V - 8.2]]); p(T, ba ? String(2 * ba - 1) : "N", ea - 0.8, V + 0.1, 1, X, { alinha: "centro" }); p(T, ba ? String(2 * ba) : "N", ea - 0.8, V - 8.3, 1, X, { alinha: "centro" }); }
da([[$ - 1.1, ca + 1], [aa + 1.1, ca + 1], [aa + 1.7, ca], [aa + 1.1, ca - 1], [$ - 1.1, ca - 1], [$ - 1.7, ca], [$ - 1.1, ca + 1]]);
da([[aa + 1.7, ca], [aa + 2.4, ca]]); da([[aa + 2.4, ca - 0.9], [aa + 3.7, ca - 0.9], [aa + 3.7, ca + 1.1], [aa + 2.4, ca + 1.1], [aa + 2.4, ca - 0.9]]); da([[aa + 3, ca + 1.1], [aa + 3, V - 2.2]]);
for (ba = 0; ba < 4; ba++) da([[$ + ba * (aa + 2.2 - $) / 4, V - 2.1], [$ + (ba + 0.55) * (aa + 2.2 - $) / 4, V - 2.1]]);
da([[$, V - 0.6], [U + 1.4, V - 0.6], [U + 1.4, V - 1.8]]); da([[U + 0.8, V - 2], [U + 1.4, V - 3.2], [U + 1.4, V - 4.4]]); da([[U + 1, V - 4.4], [U + 1.8, V - 4.4], [U + 1.8, V - 6.4], [U + 1, V - 6.4], [U + 1, V - 4.4]]); da([[U + 1.4, V - 6.4], [U + 1.4, V - 7.6], [$ + _ * (W - 1), V - 7.6]]); p(T, "T", U + 0.1, V - 2.4, 1, X, { alinha: "centro" });
}
function J(T) {
var U = A.dr, V = C(), W = T.nivel || 0, X = T.n, Y = T.W, Z = -Y / 2, _ = T.Dc, $ = T.Dt - 12.1, aa = T.Hf / 2, ba = T.alt / 82, ca = U.alto * ba, da = U.baixo * ba, ea, fa = {}, ga, ha = Z + 18;
for (ga in U.tam) fa[ga] = U.tam[ga]; fa.zf = $; if (T.ligado) fa.ang = 42 * c / 180;
function ia(oa, pa) { return [oa, pa, $ + 0.05]; }
function ja(oa, pa) { return [oa, pa, _ + 0.05]; }
h(V.corpo, B({ zc: _, zf: $, hf: aa, ya: ca, yb: da, r: U.r }, W), Z, Y / 2, W === 0 ? 0.5 : 0);
v(V, ha, fa, W); h(V.manopla, w(fa, W === 0 ? 3 : 1), ha + fa.x0 + 0.2, ha + fa.x1 - 0.2, W === 0 ? 0.5 : 0, x(fa));
if (W < 2) { i(V.corpo, ha - 7.3, 13.9, 18.8, 17, $ - 0.5, $ + 5.2, W === 0 ? 1 : 0); i(V.botao, ha - 7.35, 15.2, 13.5, 10.5, $ + 5, $ + 8.3, W === 0 ? 0.9 : 0.6); }
else i(V.botao, ha - 7.35, 15.2, 13.5, 10.5, $ - 0.5, $ + 8.3, 0);
if (W < 2) p(V.teste, "T", ha - 7.35, 15.2, 5, function (oa, pa) { return [oa, pa, $ + 8.35]; }, { alinha: "centro", peso: 0.16, luz: -0.4 });
if (W === 0) p(V.costura, "TEST", ha - 7.35, 8.1, 1.9, function (oa, pa) { return [oa, pa, $ + 5.25]; }, { alinha: "centro", luz: -0.25 });
for (ea = 0; ea < X; ea++) {
var ka = (ea - (X - 1) / 2) * Y / X + 0.2;
[0, 1].forEach(function (oa) { var pa = U.py[oa] * ba; t(V, ka, pa, _, 0, U.c0, U.c1, U.ci, W); s(V, ka, pa, _ + 0.14, U.pr, W, 0.3 + ea * 0.6 + oa, _ + 0.06);
if (W === 0) [-4.6, 4.6].forEach(function (qa) { var ra = oa ? da : ca, sa = oa ? -1 : 1; r(V.costura, ka + qa - 0.12, ka + qa + 0.12, Math.min(pa + sa * 3.4, ra - sa * 0.4), Math.max(pa + sa * 3.4, ra - sa * 0.4), ja, -0.35); }); });
if (W < 2) { var la = -aa - 2.6; i(V.escuro, ka, la, 11.3, 3.8, _ - 0.4, _ + 0.06, 0); if (W === 0) [-0.9, 0.9].forEach(function (oa) { i(V.corpo, ka, la + oa, 11.3, 0.9, _ - 0.3, _ + 0.35, 0.15); }); }
D(V, ka, ca, da, _, 9, W);
}
if (W === 0) { p(V.branco, T.ligado ? "I\u00b7ON" : "O\u00b7OFF", 0, 0, 2.1, y(fa, ha + (fa.x0 + fa.x1) / 2, T.ligado ? -22 : 22), { alinha: "centro" }); [ca - 2.4, da + 2.4].forEach(function (oa) { p(V.costura, "N", Z + 1.2, oa, 2.6, ja, { luz: -0.25 }); }); }
if (W < 2) E(V, Z + Y / 2, 12, da, U.trava * ba, W);
var ma = ha + 4.3, na = X === 2 ? Y / 2 - 1.6 : ma + 13;
if (W === 0) {
if (T.marca) { p(V.cor, "STECK", ma, 17.7, 2.1, ia, { peso: 0.24, esp: 0.17 }); if (X > 2) r(V.cor, ma + 13.5, Y / 2 - 1.6, 16, 19, ia); }
p(V.preto, "SDR", ma, 13.9, 1.9, ia); p(V.preto, X + "P", na, 13.9, 1.9, ia, { alinha: "direita" });
p(V.preto, (X > 2 ? "400" : "230") + "V~", ma, 7.6, 1.2, ia, { esp: 0.24 }); i(V.janela, ma + 2.8, 4, 4.5, 2.6, $ - 0.5, $ + 0.06, 0);
["I\u0394N " + String(T.sens / 1000).replace(".", ",") + "A", T.kA ? "INC=" + Math.round(T.kA * 1000) + "A" : "", "IEC 61008-1"].forEach(function (oa, pa) { if (oa) p(V.preto, oa, ma, 0.4 - pa * 2.3, 1.15, ia, { peso: 0.12, esp: 0.2, lx: 0.8 }); });
I(V.preto, ma, -7.6, X, ia);
}
if (W < 2 && T.rotulo) p(V.preto, T.rotulo, ma, W === 0 ? 10.7 : 9, W === 0 ? 2.3 : 3.4, ia, { peso: 0.17 });
return V;
}
function K(T) {
var U = A.dps, V = C(), W = T.nivel || 0, X = T.W, Y = d + T.Dc, Z = T.Dt, _ = T.Hf / 2, $ = T.alt / 92, aa = U.alto * $, ba = U.baixo * $, ca = -X / 2 + 1.4;
function da(ga, ha) { return [ga, ha, Z + 0.05]; }
function ea(ga, ha) { return [ga, ha, Y + 0.05]; }
h(V.corpo, B({ zc: Y, zf: Z, hf: _, ya: aa, yb: ba, r: U.r, corcova: true }, W), -X / 2, X / 2, W === 0 ? 0.45 : 0);
[0, 1].forEach(function (ga) { var ha = U.py[ga] * $; t(V, 0, ha, Y, 0, U.c0, U.c1, U.ci, W); s(V, 0, ha, Y + 0.14, U.pr, W, 0.4 + ga, Y + 0.06); });
D(V, 0, aa, ba, Y, 9, W); if (W < 2) E(V, 0, 8, ba, U.trava * $, W);
if (W < 2) { i(V.escuro, 0, _ + 2.4, 2, 4.8, Y - 0.5, Y + 0.05, 0); i(V.escuro, 0, -_ - 2.4, 2.9, 4.8, Y - 0.5, Y + 0.05, 0); i(V.corpo, 0, _ + 2.4, 1.3, 4.2, Y - 0.4, Y + 0.4, 0); i(V.corpo, 0, -_ - 2.4, 2.2, 4.2, Y - 0.4, Y + 0.4, 0); }
if (W < 2) j(V.moldura, 1.4, 11.05, 5.7, 4.1, 1.5, Z - 0.4, Z + 0.06); j(V.janela, 1.25, 11.25, 4.5, 2.9, 1.1, Z - 0.4, Z + 0.12);
var fa = T.claro ? V.preto : V.branco;
if (W === 0) {
if (T.marca) p(T.claro ? V.cor : V.branco, "STECK", 0, 18.2, 2.5, da, { peso: 0.24, esp: 0.17, alinha: "centro" });
p(fa, "L/N", -X / 2 + 0.55, U.py[0] * $, 1.5, ea, { lx: 0.85 });
[[-2, 2], [-1.2, 1.2], [-0.5, 0.5]].forEach(function (ga, ha) { r(fa, 5.9 + ga[0], 5.9 + ga[1], ba + 8 - ha, ba + 8.3 - ha, ea); }); r(fa, 5.75, 6.05, ba + 8.3, ba + 10.2, ea);
["CLASSE II", "IMAX: " + T.imax + "KA", T.inom ? "IN: " + T.inom + "KA" : "", "UC: " + T.uc + "VCA", T.up ? "UP: " + String(T.up).replace(".", ",") + "KV" : ""].forEach(function (ga, ha) { if (ga) p(fa, ga, ca - 0.2, -3.8 - ha * 2.75, 1.65, da, { esp: 0.2, lx: 0.85 }); });
p(fa, "STATUS", ca + 2.6, 7.9, 1.4, da, { esp: 0.2, lx: 0.85 }); r(fa, 6.8, 7, 7.2, 8.2, da); q(fa, [[6.4, 8], [6.9, 8.7], [7.4, 8]], 0.1, da, e());
} else if (W === 1) p(fa, T.imax + "KA", 0, -6, 3.2, da, { alinha: "centro", peso: 0.17 });
return V;
}
function L(T) { var U = C(), V = T.nivel || 0, W = T.Hf / 2, X = d + T.Dt - 12; h(U.corpo, f([[X - 16, W, 0], [X, W, V === 2 ? 0 : 2.5], [X, -W, V === 2 ? 0 : 2.5], [X - 16, -W, 0]], V === 0 ? 3 : 1), -T.W / 2 + 0.05, T.W / 2 - 0.05, V === 0 ? 0.4 : 0); return U; }
var M = ["", "B", "C", "D"];
var N = [["corpo", "corpo", "Corpo", "plástico cinza din"], ["manopla", "manopla", "Alavanca", "manípulo vermelho"], ["trava", "trava", "Trava do trilho", "manípulo vermelho"], ["botao", "botao", "Botão de teste", "manípulo vermelho"], ["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"],
["escuro", "vao", "Vãos", "borracha preta", "plana"], ["janela", "janela", "Janela", "indicador dps verde"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"], ["cor", "marca", "Marca", "manípulo vermelho", "plana"], ["branco", "letra", "Letra clara", "Plástico branco", "plana"], ["costura", "costura", "Sulcos e relevos do corpo", "plástico cinza din", "plana"], ["teste", "teste", "Letra do botão de teste", "manípulo vermelho", "plana"], ["moldura", "moldura", "Moldura da janela", "Plástico branco"]];
var O = { quente: "plástico cinza quente din", branco: "plástico branco din", vivo: "plástico vermelho din", visor: "visor cinza din" };
function P(T, U, V) { T.forEach(function (W) { if (W[3] === U) W[3] = V; }); }
function Q(T, U) {
var V = Math.round(T.tp), W = Math.max(1, Math.round(T.n || 1)), X = { n: W, W: T.W * 1000, alt: T.alt * 1000, Dc: T.Dc * 1000, Dt: T.Dt * 1000, Hf: T.Hf * 1000, nivel: U, ligado: T.lig === 1, marca: T.vm === 1, kA: T.ka || 0, geral: V === 4 };
if (!(V >= 0 && V <= 4)) throw new Error("tipo de dispositivo desconhecido (" + T.tp + ")");
if (!(X.W > 10 && X.W < 200 && X.alt > 50 && X.alt < 130 && X.Hf > 25 && X.Hf < X.alt - 8 && X.Dc > 25 && X.Dt > X.Dc + 14)) throw new Error("medida fora do esperado (largura " + X.W + ", altura " + X.alt + ", face " + X.Hf + ", corpo " + X.Dc + ", total " + X.Dt + " mm)");
var Y, Z = N.map(function ($) { return $.slice(); }), _ = T.vm !== 1; X.rotulo = T["in"] ? (M[Math.round(T.cv || 0)] || "") + Math.round(T["in"]) + (V === 1 || (V === 4 && !T.cv) ? "A" : "") : "";
if (V === 0 || V === 4) { X.norma = V === 4 ? "NBR IEC 60947-2" : "NBR NM 60898"; Y = H(X); if (V === 4) Z[6][3] = O.visor; }
else if (V === 1) { if (W !== 2 && W !== 4) throw new Error("o DR é de 2 ou 4 polos (veio " + W + ")"); X.sens = T.sens || 30; Y = J(X); }
else if (V === 2) { X.claro = T.claro === 1; X.imax = Math.round(T.imax || 20); X.inom = T.inom || 0; X.uc = Math.round(T.uc || 275); X.up = T.up || 0; Y = K(X); P(Z, "manípulo vermelho", O.vivo); if (!X.claro) P(Z, "plástico cinza din", O.vivo); }
else Y = L(X);
if (V === 1) { Z[6][3] = "Plástico branco"; P(Z, "plástico cinza din", W === 2 ? O.quente : O.branco); if (W === 4) P(Z, "manípulo vermelho", O.vivo); }
if (_) Z[1][3] = "manípulo preto";
return [Y, Z];
}
function R(T) { return String(T == null ? "" : T).toUpperCase().split("").filter(function (U) { return U !== " " && !k[(l[U] || U).charAt(0)]; }); }
var S = { semLetra: R, VERSAO: 1, GERADORES: { ele_din: Q }, ORCAMENTO: { ele_din: 9500 }, SOMBRA: { ele_din: 0.55 },
FICHA: A, TRAS: d, texto: p, larguraTexto: o, LETRA: k, perfil: f, barra: h };
a.EleFotoDin = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
