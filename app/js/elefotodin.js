/*RA:7b7c5b3185ef85073b632f69d265886f:22fc69d74b1ddfc364870ef6afde4eaa*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI, d = 5.5;
function e() { if (a.HidPecaFoto) return a.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (W) { return null; } } return null; }
function f(W, X) {
var Y = [], Z = W.length, _, $;
for (_ = 0; _ < Z; _++) {
var aa = W[_], ba = W[(_ + Z - 1) % Z], ca = W[(_ + 1) % Z], da = aa[2] || 0, ea = Math.sqrt((ba[0] - aa[0]) * (ba[0] - aa[0]) + (ba[1] - aa[1]) * (ba[1] - aa[1])), fa = Math.sqrt((ca[0] - aa[0]) * (ca[0] - aa[0]) + (ca[1] - aa[1]) * (ca[1] - aa[1]));
da = Math.min(da, ea * 0.48, fa * 0.48); if (!(da > 0.05) || !X) { Y.push([aa[0], aa[1]]); continue; }
var ga = [aa[0] + (ba[0] - aa[0]) * da / ea, aa[1] + (ba[1] - aa[1]) * da / ea], ha = [aa[0] + (ca[0] - aa[0]) * da / fa, aa[1] + (ca[1] - aa[1]) * da / fa];
for ($ = 0; $ <= X; $++) { var ia = $ / X, ja = 1 - ia; Y.push([ga[0] * ja * ja + aa[0] * 2 * ja * ia + ha[0] * ia * ia, ga[1] * ja * ja + aa[1] * 2 * ja * ia + ha[1] * ia * ia]); }
}
Y = Y.filter(function (ka, la) { var ma = Y[(la + Y.length - 1) % Y.length]; return (ka[0] - ma[0]) * (ka[0] - ma[0]) + (ka[1] - ma[1]) * (ka[1] - ma[1]) > 0.0064; });
return e().chapa.virado(Y);
}
function g(W, X) {
var Y = W.length; if (!X) return W;
return W.map(function (Z, _) {
var $ = W[(_ + Y - 1) % Y], aa = W[(_ + 1) % Y], ba = [Z[0] - $[0], Z[1] - $[1]], ca = [aa[0] - Z[0], aa[1] - Z[1]], da = Math.sqrt(ba[0] * ba[0] + ba[1] * ba[1]) || 1, ea = Math.sqrt(ca[0] * ca[0] + ca[1] * ca[1]) || 1;
var fa = [-ba[1] / da, ba[0] / da], ga = [-ca[1] / ea, ca[0] / ea], ha = [fa[0] + ga[0], fa[1] + ga[1]], ia = 1 + fa[0] * ga[0] + fa[1] * ga[1]; if (ia < 0.35) ia = 0.35;
return [Z[0] + ha[0] * X / ia, Z[1] + ha[1] * X / ia];
});
}
function h(W, X, Y, Z, _, $) {
var aa = e(), ba = g(X, _ || 0); ba.forEach(function (ia, ja) { var ka = ja ? ba[ja - 1] : null; if (ka && Math.abs(ia[0] - ka[0]) + Math.abs(ia[1] - ka[1]) < 0.09) ba[ja] = ka; });
var ca = ba.slice(), da = X.map(function (ia, ja) { return ja; }), ea = aa.chapa.triangular(ca, da, []), fa = _ ? [[Y, ba], [Y + _, X], [Z - _, X], [Z, ba]] : [[Y, X], [Z, X]];
aa.abrir(W); var ga = fa.map(function (ia) { return aa.anel(W, ia[1].map(function (ja) { var ka = $ ? $(ja[0], ja[1]) : ja; return [ia[0], ka[1], ka[0], 0]; })); }), ha;
for (ha = 1; ha < ga.length; ha++) aa.liga(W, ga[ha], ga[ha - 1]);
ea.forEach(function (ia) { aa.tri(W, ga[0].i + ia[0], ga[0].i + ia[1], ga[0].i + ia[2]); aa.tri(W, ga[ga.length - 1].i + ia[0], ga[ga.length - 1].i + ia[2], ga[ga.length - 1].i + ia[1]); });
aa.fechar(W);
}
function i(W, X, Y, Z, _, $, aa, ba) {
function ca(da, ea) { return [[X - Z / 2 + da, Y - _ / 2 + da, ea, 0], [X + Z / 2 - da, Y - _ / 2 + da, ea, 0], [X + Z / 2 - da, Y + _ / 2 - da, ea, 0], [X - Z / 2 + da, Y + _ / 2 - da, ea, 0]]; }
e().loft(W, ba ? [ca(0, $), ca(0, aa - ba), ca(ba, aa)] : [ca(0, $), ca(0, aa)]);
}
function j(W, X, Y, Z, _, $, aa, ba) {
function ca(da) { var ea = []; [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].forEach(function (fa) { [0, 45, 90].forEach(function (ga) { var ha = (fa[2] + ga) * c / 180; ea.push([X + fa[0] * (Z / 2 - $) + $ * Math.cos(ha), Y + fa[1] * (_ / 2 - $) + $ * Math.sin(ha), da, 0]); }); }); return ea; }
e().loft(W, [ca(aa), ca(ba)]);
}
var k = {
"0": "10 01 05 16 36 45 41 30 10", "1": "04 26 20", "2": "05 16 36 45 44 00 40", "3": "05 16 36 45 44 33 13|33 42 41 30 10 01", "4": "40 46 02 42", "5": "46 06 03 33 42 41 30 10 01", "6": "45 36 16 05 01 10 30 41 42 33 03", "7": "06 46 10",
"8": "13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33", "9": "01 10 30 41 45 36 16 05 04 13 43", A: "00 26 40|11 31", B: "03 06 36 45 44 33 03 00 30 41 42 33", C: "45 36 16 05 01 10 30 41", D: "00 06 26 44 42 20 00", E: "46 06 00 40|03 33", F: "46 06 00|03 33",
G: "45 36 16 05 01 10 30 41 43 23", H: "00 06|40 46|03 43", I: "20 26", K: "00 06|46 02|13 40", L: "06 00 40", M: "00 06 22 46 40", N: "00 06 40 46", O: "10 01 05 16 36 45 41 30 10", P: "00 06 36 45 44 33 03", R: "00 06 36 45 44 33 03|23 40", S: "45 36 16 05 04 13 33 42 41 30 10 01",
T: "06 46|26 20", U: "06 01 10 30 41 46", V: "06 20 46", X: "00 46|06 40", W: "06 10 23 30 46", J: "46 41 30 10 01", Q: "10 01 05 16 36 45 41 30 10|22 40", Y: "06 23 46|23 20", "(": "26 15 11 20", ")": "26 35 31 20", "+": "03 43|21 25", "'": "26 24", Z: "06 46 00 40", "/": "00 46", "-": "13 33", ".": "20 21", ",": "21 10", ":": "21 22|24 25", "~": "03 14 32 43", "=": "02 42|04 44", "\u00b7": "23 24", "\u0394": "00 26 40 00", "\u2264": "36 03 30|00 30"
};
var l = { "\u00c1": "A1", "\u00c0": "A2", "\u00c2": "A3", "\u00c3": "A4", "\u00c9": "E1", "\u00ca": "E3", "\u00cd": "I1", "\u00d3": "O1", "\u00d4": "O3", "\u00d5": "O4", "\u00da": "U1", "\u00dc": "U5", "\u00c7": "C6", "\u2013": "-", "\u2014": "-", "\u00b2": "2", "\u00ba": "O", "\u00aa": "A" };
var m = { "1": "27 38", "2": "27 18", "3": "17 28 37", "4": "07 18 37 48", "5": "17 18|37 38" }, n = [[2, 0], [2.6, -1], [1.2, -1.7]];
function o(W, X, Y, Z) { return W.length ? W.length * X * 4 / 6 * (Z || 1) + (W.length - 1) * X * (Y == null ? 0.32 : Y) : 0; }
function p(W, X, Y, Z, _, $, aa) {
aa = aa || {}; X = String(X == null ? "" : X).toUpperCase(); var ba = _ / 6, ca = aa.lx || 1, da = o(X, _, aa.esp, ca), ea = aa.alinha === "centro" ? Y - da / 2 : aa.alinha === "direita" ? Y - da : Y, fa = _ * (aa.peso || 0.13) / 2, ga = e(), ha;
for (ha = 0; ha < X.length; ha++) {
var ia = X.charAt(ha), ja = l[ia] || ia, ka = ja.length > 1 ? ja.charAt(1) : "";
if (ka === "6") q(W, n.map(function (la) { return [ea + la[0] * ba * ca, Z - _ / 2 + la[1] * ba]; }), fa, $, ga, aa.luz);
((k[ja.charAt(0)] || "") + (m[ka] ? "|" + m[ka] : "")).split("|").forEach(function (la) {
if (!la) return; var ma = la.split(" ").map(function (na) { return [ea + (+na.charAt(0)) * ba * ca, Z - _ / 2 + (+na.charAt(1)) * ba]; }); q(W, ma, fa, $, ga, aa.luz);
});
ea += _ * 4 / 6 * ca + _ * (aa.esp == null ? 0.32 : aa.esp);
}
}
function q(W, X, Y, Z, _, $) {
var aa = X.length, ba = aa > 2 && Math.abs(X[0][0] - X[aa - 1][0]) < 1e-9 && Math.abs(X[0][1] - X[aa - 1][1]) < 1e-9, ca, da = [];
function ea(ra, sa) { var ta = sa[0] - ra[0], ua = sa[1] - ra[1], va = Math.sqrt(ta * ta + ua * ua) || 1; return [ta / va, ua / va]; }
for (ca = 0; ca < aa; ca++) {
var fa = ca ? X[ca - 1] : ba ? X[aa - 2] : null, ga = ca < aa - 1 ? X[ca + 1] : ba ? X[1] : null, ha = fa ? ea(fa, X[ca]) : ea(X[ca], ga), ia = ga ? ea(X[ca], ga) : ha, ja = -(ha[1] + ia[1]), ka = ha[0] + ia[0], la = 1 + ha[0] * ia[0] + ha[1] * ia[1], ma = X[ca];
if (la < 0.3) la = 0.3; ja = ja / la * Y; ka = ka / la * Y;
if (!fa || !ga) { var na = fa ? 1 : -1, oa = fa ? ha : ia; ma = [ma[0] + oa[0] * Y * na, ma[1] + oa[1] * Y * na]; }
var pa = Z(ma[0] + ja, ma[1] + ka), qa = Z(ma[0] - ja, ma[1] - ka); W.v.push([pa[0], pa[1], pa[2], $ || 0], [qa[0], qa[1], qa[2], $ || 0]); da.push(W.v.length - 2);
}
for (ca = 1; ca < aa; ca++) { _.tri(W, da[ca - 1], da[ca - 1] + 1, da[ca]); _.tri(W, da[ca], da[ca - 1] + 1, da[ca] + 1); }
}
function r(W, X, Y, Z, _, $, aa) { var ba = W.v.length; [[X, Z], [Y, Z], [Y, _], [X, _]].forEach(function (ca) { var da = $(ca[0], ca[1]); W.v.push([da[0], da[1], da[2], aa || 0]); }); e().tri(W, ba, ba + 1, ba + 2); e().tri(W, ba, ba + 2, ba + 3); }
function s(W, X, Y, Z, _, $, aa, ba) {
var ca = e(), da, ea, fa = Math.cos(aa), ga = Math.sin(aa), ha = _ * 0.17, ia = _ * 0.72;
function ja(va) { return [[ia, ha], [ha, ha], [ha, ia], [-ha, ia], [-ha, ha], [-ia, ha], [-ia, -ha], [-ha, -ha], [-ha, -ia], [ha, -ia], [ha, -ha], [ia, -ha]].map(function (wa) { return [wa[0] * fa * va - wa[1] * ga * va, wa[0] * ga * va + wa[1] * fa * va]; }); }
if ($ === 2) return;
if ($ === 1) {
ca.torno(W.metal, [[Z - 1, _], [Z, _]], 8, { eixo: [0, 0, 1], c: [X, Y, 0], fase: c / 8 });
[[ia, ha], [ha, ia]].forEach(function (va) { var wa = W.escuro.v.length; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (xa) { W.escuro.v.push([X + xa[0] * va[0] * fa - xa[1] * va[1] * ga, Y + xa[0] * va[0] * ga + xa[1] * va[1] * fa, Z + 0.06, 0]); }); ca.tri(W.escuro, wa, wa + 1, wa + 2); ca.tri(W.escuro, wa, wa + 2, wa + 3); });
return;
}
var ka = W.metal, la = 18, ma = [], na = [], oa = [], pa = ja(1), qa;
ca.abrir(ka); qa = ka.v.length;
for (da = 0; da < la; da++) { ea = b * da / la; oa.push([_ * 0.94 * Math.cos(ea), _ * 0.94 * Math.sin(ea)]); ma.push(da); }
pa.forEach(function (va, wa) { oa.push(va); na.push(la + wa); });
oa.forEach(function (va) { ka.v.push([X + va[0], Y + va[1], Z, 0]); });
ca.chapa.triangular(oa, ma, [na]).forEach(function (va) { ca.tri(ka, qa + va[0], qa + va[1], qa + va[2]); });
var ra = ca.anel(ka, oa.slice(0, la).map(function (va) { return [X + va[0] / 0.94, Y + va[1] / 0.94, Z - 0.35, 0]; })), sa = ca.anel(ka, oa.slice(0, la).map(function (va) { return [X + va[0] / 0.94, Y + va[1] / 0.94, Z - 2, 0]; }));
ca.liga(ka, { i: ra.i, n: la }, { i: qa, n: la }); ca.liga(ka, sa, ra); for (da = 1; da < la - 1; da++) ca.tri(ka, sa.i, sa.i + da + 1, sa.i + da);
var ta = ca.anel(ka, ja(0.82).map(function (va) { return [X + va[0], Y + va[1], Math.max(Z - 1.2, ba), -0.82]; })); ca.liga(ka, { i: qa + la, n: 12 }, ta);
var ua = ka.v.length; ka.v.push([X, Y, Math.max(Z - 1.2, ba), -0.86]); for (da = 0; da < 12; da++) ca.tri(ka, ua, ta.i + da, ta.i + (da + 1) % 12);
}
function t(W, X, Y, Z, _, $, aa, ba, ca) {
var da = e(), ea = ca === 0 ? 24 : 10; if (ca === 2) return;
var fa = _ > 0.2 ? [[Z - 0.6, $], [Z, $], [Z + _ - 0.3, aa + 0.15], [Z + _, aa - 0.15], [Z + _, ba + 0.2], [Z + _ - 0.3, ba], [Z - 0.6, ba]] : [[Z - 0.6, $], [Z + 0.05, $], [Z + 0.12, aa], [Z + 0.12, ba + 0.15], [Z - 0.1, ba], [Z - 0.6, ba]];
if (ca === 1) fa = [[Z - 0.6, $], [Z + Math.max(0.12, _), aa], [Z + Math.max(0.12, _), ba], [Z - 0.6, ba]];
da.torno(W.corpo, fa, ea, { volta: true, eixo: [0, 0, 1], c: [X, Y, 0] });
var ga = W.escuro.v.length, ha; W.escuro.v.push([X, Y, Z + 0.03, 0]); for (ha = 0; ha < ea; ha++) W.escuro.v.push([X + (ba + 0.05) * Math.cos(b * ha / ea), Y + (ba + 0.05) * Math.sin(b * ha / ea), Z + 0.03, 0]); for (ha = 0; ha < ea; ha++) da.tri(W.escuro, ga, ga + 1 + ha, ga + 1 + (ha + 1) % ea);
}
function u(W, X, Y, Z) {
var _ = Math.acos(X / W), $ = [], aa; for (aa = 0; aa <= Y; aa++) { var ba = -_ + 2 * _ * aa / Y; $.push([W * Math.cos(ba) - X, W * Math.sin(ba)]); }
$.push([-(Z || 1), $[$.length - 1][1]]); $.push([-(Z || 1), $[0][1]]); return e().chapa.virado($);
}
function v(W, X, Y, Z) {
var _ = Z === 0 ? 10 : Z === 1 ? 4 : 2, $ = u(Y.R, Y.fundo, _), aa = u(Y.Rb, Y.fundo, _);
function ba(ca, da) { return [Y.zf + ca, Y.y + da]; }
h(W.manopla, $, X + Y.x0, X + Y.x1, 0, ba);
if (Z < 2) Y.b.forEach(function (ca) { h(W.corpo, aa, X + ca[0], X + ca[1], Z === 0 ? 0.35 : 0, ba); });
}
function w(W, X, Y) {
var Z = W.ponta, _ = W.meia, $ = W.colo;
if ($ == null) return f([[W.R - 0.8, -_, 0], [Z, -_ * 0.8, _ * 0.9], [Z, _ * 0.8, _ * 0.9], [W.R - 0.8, _, 0]], X);
if (Y) return f([[$, -_, 1.1], [Z, -_, _ * 0.75], [Z, _, _ * 0.75], [$, _, 1.1]], X);
return f([[W.R - 0.8, -_ * 0.66, 0], [$, -_ * 0.66, 0], [$ + 0.4, -_, 0.3], [Z, -_, _ * 0.75], [Z, _, _ * 0.75], [$ + 0.4, _, 0.3], [$, _ * 0.66, 0], [W.R - 0.8, _ * 0.66, 0]], X);
}
function x(W) { var X = Math.cos(W.ang), Y = Math.sin(W.ang), Z = W.zf - W.fundo; return function (_, $) { return [Z + _ * X - $ * Y, W.y + _ * Y + $ * X]; }; }
function y(W, X, Y) { var Z = W.zf - W.fundo, _ = Y * c / 180, $ = Math.cos(_), aa = Math.sin(_), ba = W.R + 0.06; return function (ca, da) { return [X + ca, W.y + ba * aa + da * $, Z + ba * $ - da * aa]; }; }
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
function B(W, X) {
var Y = W.zc, Z = W.zf, _ = W.hf, $ = W.ya, aa = W.yb, ba = W.r, ca;
if (X === 2) ca = [[0, $], [Y, $], [Y, _], [Z, _], [Z, -_], [Y, -_], [Y, aa], [0, aa], [0, -18.5], [d, -18.5], [d, 17.5], [0, 17.5]];
else ca = (W.corcova ? [[0, $ - 2, 0.8], [8.7, $ - 2, 0], [16, $, 3], [23.5, $, 0], [26, $ + 1, 0.8], [29, $ + 1, 0.8], [31.5, $, 0]] : [[1.2, $, 0.5]]).concat([[Y, $, 0.9], [Y, _ + 4, 0], [Y, _, 0], [Z, _, ba]].concat(X === 0 ? [[Z, 7, 0], [Z, 3, 0]] : [], [[Z, -_, ba], [Y, -_, 0], [Y, -_ - 4, 0], [Y, aa, 0.9]]),
W.corcova ? [[31.5, aa, 0], [29, aa - 1, 0.8], [26, aa - 1, 0.8], [23.5, aa, 0], [16, aa, 3], [8.7, aa + 2, 0], [0, aa + 2, 0.8]] : [[0, aa, 0.8]], [[0, -21, 0.6], [2, -19, 0], [d, -19, 0], [d, 17.5, 0], [4.6, 17.5, 0], [3.8, 16.2, 0.5], [0, 16.2, 0.8]]);
return f(ca, X === 0 ? 3 : 1);
}
function C() { var W = {}, X = e(); ["corpo", "manopla", "metal", "escuro", "janela", "botao", "preto", "cor", "branco", "trava", "costura", "teste", "moldura"].forEach(function (Y) { W[Y] = X.Bruta(); W[Y].luz = true; }); return W; }
function D(W, X, Y, Z, _, $, aa) {
if (aa === 2) return; var ba = e(); [[Y, 1], [Z, -1]].forEach(function (ca) { var da = W.escuro.v.length, ea = ca[0] + ca[1] * 0.04; [[X - $ / 2, _ - 15], [X + $ / 2, _ - 15], [X + $ / 2, _ - 7], [X - $ / 2, _ - 7]].forEach(function (fa) { W.escuro.v.push([fa[0], ea, fa[1], 0]); }); if (ca[1] > 0) { ba.tri(W.escuro, da, da + 2, da + 1); ba.tri(W.escuro, da, da + 3, da + 2); } else { ba.tri(W.escuro, da, da + 1, da + 2); ba.tri(W.escuro, da, da + 2, da + 3); } });
}
function E(W, X, Y, Z, _, $) { if ($ < 2) { i(W.trava, X, (Z + 1 + _) / 2, Y, Z + 1 - _, 3.9, 5.7, 0); if ($ === 0) h(W.trava, e().chapa.virado([[0.4, -20.4], [3.4, -20.4], [3.4, -14.2], [0.4, -17.4]]), X - Y / 2, X + Y / 2, 0); } }
function F(W, X, Y, Z, _, $, aa) {
var ba = e(), ca = X * (Y + 0.04); function da(ha, ia) { return [ca, ia, ha]; }
function ea(ha) { q(W, ha, 0.11, da, ba, -0.4); }
function fa(ha) { if (X > 0) for (var ia = ha; ia < W.f.length; ia++) W.f[ia] = [W.f[ia][0], W.f[ia][2], W.f[ia][1]]; }
var ga = W.f.length;
if ($) { ea([[17.5, Z - 0.5], [17.5, 17], [11.5, 9], [11.5, -8], [17.5, -16], [17.5, _ + 0.5]]); ea([[38, Z - 0.5], [38, 25], [42.7, 19], [42.7, -21], [38, -28], [38, _ + 0.5]]); }
else { ea([[18, Z - 0.5], [18, 33.7], [15.4, 29.9], [11.5, 23.2], [11.5, -21.8], [15.4, -28.7], [18, -33.5], [18, _ + 0.5]]); ea([[34.8, Z - 0.5], [34.8, 24.8], [39.4, 16.4], [39.4, -13], [34.8, -21.4], [34.8, _ + 0.5]]); }
($ ? [[10, 29, 2.4], [11, -19, 2.4], [55, 18.5, 2.3], [55, -18.5, 2.3]] : [[13, 34.2, 2.2], [6.1, 27.8, 1.75], [12.4, -33.3, 2.2], [39.8, 24.6, 1.9], [39.8, -23.9, 1.9], [61.5, -8.1, 2.2], [54.4, -18.5, 1.8], [58.8, -18.9, 1.8]]).forEach(function (ha) { ea(ba.chapa.circulo(ha[2], 12).concat([[ha[2], 0]]).map(function (ia) { return [ha[0] + ia[0], ha[1] + ia[1]]; })); });
if (!$) ea([[42.4, aa - 9.3], [56.5, aa - 9.3], [56.5, aa - 1.8], [42.4, aa - 1.8], [42.4, aa - 9.3]]);
fa(ga);
}
function G(W, X, Y, Z, _) {
var $ = e(), aa = 0.075; p(W, String(Z), X - 0.9, Y + 0.3, 1.1, _, { alinha: "centro", peso: 0.12 }); p(W, String(Z + 1), X - 0.9, Y - 5.6, 1.1, _, { alinha: "centro", peso: 0.12 });
[[[X, Y + 0.9], [X, Y - 0.8]], [[X - 0.45, Y - 0.35], [X + 0.45, Y - 1.25]], [[X + 0.45, Y - 0.35], [X - 0.45, Y - 1.25]], [[X - 0.9, Y - 1.3], [X, Y - 2.5], [X, Y - 2.8], [X + 0.7, Y - 2.8], [X + 0.7, Y - 3.6], [X, Y - 3.6], [X, Y - 3.9], [X + 0.6, Y - 4.1], [X + 0.75, Y - 4.6], [X + 0.5, Y - 5.1], [X, Y - 5.2], [X, Y - 6.1]]].forEach(function (ba) { q(W, ba, aa, _, $); });
}
var H = 27 * c / 180;
function I(W, X, Y, Z) {
var _ = e(), $ = X * (Y + 0.07), aa = W.janela.v.length;
[[42.4, Z - 9.3], [56.5, Z - 9.3], [56.5, Z - 1.8], [42.4, Z - 1.8]].forEach(function (ba) { W.janela.v.push([$, ba[1], ba[0], 0]); });
if (X > 0) { _.tri(W.janela, aa, aa + 2, aa + 1); _.tri(W.janela, aa, aa + 3, aa + 2); } else { _.tri(W.janela, aa, aa + 1, aa + 2); _.tri(W.janela, aa, aa + 2, aa + 3); }
p(W.costura, "STECK", 0, 0, 4.6, function (ba, ca) { return [$, 7 - ba, 49.5 - X * ca]; }, { peso: 0.2, luz: -0.3 });
}
function J(W) {
var X = W.geral ? A.geral : A.mini, Y = C(), Z = W.nivel || 0, _ = W.n, $ = W.W / _, aa, ba = $ / X.passo;
var ca = d + (W.Dc - (X.colar || 0)), da = d + W.Dt - (W.geral ? 12.5 : 12), ea = X.alto * W.alt / (W.geral ? 86.4 : 80), fa = X.baixo * W.alt / (W.geral ? 86.4 : 80), ga = W.Hf / 2;
var ha = B({ zc: ca, zf: da, hf: ga, ya: ea, yb: fa, r: X.r, corcova: !W.geral }, Z), ia = {}, ja; for (ja in X.tam) ia[ja] = X.tam[ja]; ia.zf = da; if (W.ligado) ia.ang = W.ficha ? H : c / 4;
function ka(va, wa) { return [va, wa, da + 0.05]; }
if (Z === 2) h(Y.corpo, ha, -W.W / 2, W.W / 2, 0);
for (aa = 0; aa < _; aa++) {
var la = (aa - (_ - 1) / 2) * $;
if (Z < 2) h(Y.corpo, ha, la - $ / 2 + 0.03, la + $ / 2 - 0.03, Z === 0 ? 0.4 : 0);
var ma = {}; for (ja in ia) ma[ja] = ia[ja]; v(Y, la, ma, Z);
[0, 1].forEach(function (va) { var wa = X.py[va] * (va ? fa / X.baixo : ea / X.alto); t(Y, la + X.px * ba, wa, ca, X.colar || 0, X.c0, X.c1, X.ci, Z); s(Y, la + X.px * ba, wa, ca + (X.colar ? 0.9 : 0.14), X.pr, Z, 0.35 + aa * 0.5 + va * 0.8, ca + 0.06);
if (Z === 0 && _ > 1 && !W.geral) i(Y.corpo, la - 1.4, (va ? -1 : 1) * (ga + 1.5), 6, 3, ca - 0.5, ca + 1.5, 0.3); });
D(Y, la + X.px * ba, ea, fa, ca, 8.5, Z);
if (Z < 2 && (aa === 0 || aa === _ - 1)) E(Y, la, 8, fa, X.trava * W.alt / (W.geral ? 86.4 : 80), Z);
var na = x(ia), oa = w(ia, Z === 0 ? 3 : 1);
if (_ === 1) h(Y.manopla, oa, la + ia.x0 + 0.3, la + ia.x1 - 0.3, Z === 0 ? 0.5 : 0, na);
else if (Z < 2) h(Y.manopla, f([[ia.R - 0.8, -ia.meia * 0.66, 0], [ia.colo + 0.6, -ia.meia * 0.66, 0], [ia.colo + 0.6, ia.meia * 0.66, 0], [ia.R - 0.8, ia.meia * 0.66, 0]], 0), la + ia.x0 + 0.3, la + ia.x1 - 0.3, 0, na);
if (Z === 0) { var pa = y(ia, la + (ia.x0 + ia.x1) / 2, W.ligado ? -20 : 21); if (W.ligado) p(Y.branco, "I\u00b7ON", 0, 0, 1.6, pa, { alinha: "centro" }); else p(Y.branco, "O\u00b7OFF", 0, 0, 1.6, pa, { alinha: "centro" }); }
if (W.geral && Z < 2) { i(W.ligado ? Y.escuro : Y.janela, la + 9.6, 3.8, 7.4, 2.6, da - 0.6, da + 0.08, 0); if (!W.ligado && Z === 0) r(Y.branco, la + 11.1, la + 12.7, 2.6, 5, function (va, wa) { return [va, wa, da + 0.12]; }); }
}
if (_ > 1) {
h(Y.manopla, w(ia, Z === 0 ? 3 : 1, true), -W.W / 2 + 0.4, W.W / 2 - 0.4, Z === 0 ? 0.9 : 0, x(ia));
if (Z === 0) [-1, 1].forEach(function (va) { var wa = x(ia), xa = [[15, -ia.meia - 0.04], [17, -ia.meia - 0.04], [17, -ia.meia + 0.5], [15, -ia.meia + 0.5]]; h(Y.escuro, e().chapa.virado(xa), va * $ * 0.5 - 2.2, va * $ * 0.5 + 2.2, 0, wa); });
}
if (Z === 0) [-1, 1].forEach(function (va) { F(Y.costura, va, W.W / 2, ea, fa, W.geral, ga); });
if (W.ficha && !W.geral && Z === 0) [-1, 1].forEach(function (va) { I(Y, va, W.W / 2, ga); });
var qa = X.marca, ra = -W.W / 2 + 1.3, sa = -W.W / 2 + $ - 1.3;
if (W.ficha && !W.geral) qa = [17.9, 3.6].concat(qa.slice(2));
if (Z === 0) {
if (W.marca) { p(Y.cor, "STECK", ra, qa[0], qa[1], ka, { peso: 0.24, esp: 0.17 }); var ta = ra + o("STECK", qa[1], 0.17) + 0.8; if (W.geral) r(Y.cor, ta, sa + 0.4, qa[0] - 1.6, qa[0] + 1.6, ka); for (aa = 1; aa < _; aa++) { var ua = -W.W / 2 + aa * $; r(Y.cor, ua + (W.geral ? 1 : aa === 1 ? 0.2 : -0.2), ua + $ - (aa === _ - 1 || W.geral ? 1 : 0), qa[0] - 1.6, qa[0] + 1.6, ka); } }
p(Y.preto, W.serie || "SD", ra, qa[2], qa[5], ka); p(Y.preto, _ + "P", sa - (W.geral ? 9.5 : 0), qa[2], qa[5], ka, { alinha: "direita" });
[_ > 1 ? "400V~" : "230/400V~", "50/60HZ", W.norma || "", (W.kA ? Math.round(W.kA * 1000) + "A" : "")].forEach(function (va, wa) { if (va) p(Y.preto, va, ra, qa[4] - wa * 1.95, qa[6] * 1.08, ka, { peso: 0.12, esp: 0.2, lx: 0.72 }); });
if (W.geral) for (aa = 0; aa < _; aa++) G(Y.preto, sa - 0.4 - (_ - 1 - aa) * 2.7, 11.6, 2 * aa + 1, ka);
else for (aa = 0; aa < _; aa++) G(Y.preto, _ > 1 ? sa + 3 + aa * 2.9 : sa - 0.7, qa[4] + 0.6, 2 * aa + 1, ka);
}
if (Z < 2 && W.rotulo) p(Y.preto, W.rotulo, ra, Z === 0 ? qa[3] : 9, Z === 0 ? 2.3 : 3.4, ka, { peso: Z === 0 ? 0.17 : 0.18 });
return Y;
}
function K(W, X, Y, Z, _) {
var $ = e(), aa = 0.08, ba = Z > 2 ? 1.9 : 2.2, ca = X + 4.6, da = ca + (Z - 1) * ba, ea, fa = Y - 6.2; function ga(ia) { q(W, ia, aa, _, $); }
for (ea = 0; ea < Z; ea++) { var ha = ca + ea * ba; ga([[ha, Y], [ha, Y - 1.2]]); ga([[ha - 0.7, Y - 1.4], [ha, Y - 2.9], [ha, Y - 8.2]]); p(W, ea ? String(2 * ea - 1) : "N", ha - 0.8, Y + 0.1, 1, _, { alinha: "centro" }); p(W, ea ? String(2 * ea) : "N", ha - 0.8, Y - 8.3, 1, _, { alinha: "centro" }); }
ga([[ca - 1.1, fa + 1], [da + 1.1, fa + 1], [da + 1.7, fa], [da + 1.1, fa - 1], [ca - 1.1, fa - 1], [ca - 1.7, fa], [ca - 1.1, fa + 1]]);
ga([[da + 1.7, fa], [da + 2.4, fa]]); ga([[da + 2.4, fa - 0.9], [da + 3.7, fa - 0.9], [da + 3.7, fa + 1.1], [da + 2.4, fa + 1.1], [da + 2.4, fa - 0.9]]); ga([[da + 3, fa + 1.1], [da + 3, Y - 2.2]]);
for (ea = 0; ea < 4; ea++) ga([[ca + ea * (da + 2.2 - ca) / 4, Y - 2.1], [ca + (ea + 0.55) * (da + 2.2 - ca) / 4, Y - 2.1]]);
ga([[ca, Y - 0.6], [X + 1.4, Y - 0.6], [X + 1.4, Y - 1.8]]); ga([[X + 0.8, Y - 2], [X + 1.4, Y - 3.2], [X + 1.4, Y - 4.4]]); ga([[X + 1, Y - 4.4], [X + 1.8, Y - 4.4], [X + 1.8, Y - 6.4], [X + 1, Y - 6.4], [X + 1, Y - 4.4]]); ga([[X + 1.4, Y - 6.4], [X + 1.4, Y - 7.6], [ca + ba * (Z - 1), Y - 7.6]]); p(W, "T", X + 0.1, Y - 2.4, 1, _, { alinha: "centro" });
}
function L(W, X, Y, Z, _) {
var $ = Math.round(X.In || 0), aa = e(), ba = Z + 10.6, ca = -4.9;
p(W.preto, "I\u0394N " + String(X.sens / 1000) + "A", Z + o(X.rotulo || "", 2.3) + 0.5, 10.7, 1.05, _, { peso: 0.12, esp: 0.18, lx: 0.72 });
p(W.preto, "T\u22640.1S", Z + 6.4, 7.6, 1.2, _, { esp: 0.22, lx: 0.85 });
q(W.preto, [[ba, ca], [ba + 2.6, ca], [ba + 2.6, ca + 1.6], [ba, ca + 1.6], [ba, ca]], 0.08, _, aa);
q(W.preto, [[ba + 0.4, ca + 0.6], [ba + 0.9, ca + 1.1], [ba + 1.6, ca + 0.5], [ba + 2.2, ca + 1]], 0.08, _, aa);
if ($) p(W.preto, "SDR" + Y + ($ < 10 ? "0" + $ : $) + "30", Z + 3, -19.2, 1.1, _, { peso: 0.12, esp: 0.22, lx: 0.85 });
}
function M(W) {
var X = A.dr, Y = C(), Z = W.nivel || 0, _ = W.n, $ = W.W, aa = -$ / 2, ba = W.Dc, ca = W.Dt - 12.1, da = W.Hf / 2, ea = W.alt / 82, fa = X.alto * ea, ga = X.baixo * ea, ha, ia = {}, ja, ka = aa + 18;
for (ja in X.tam) ia[ja] = X.tam[ja]; ia.zf = ca; if (W.ligado) ia.ang = W.ficha ? H : 42 * c / 180;
function la(sa, ta) { return [sa, ta, ca + 0.05]; }
function ma(sa, ta) { return [sa, ta, ba + 0.05]; }
h(Y.corpo, B({ zc: ba, zf: ca, hf: da, ya: fa, yb: ga, r: X.r }, Z), aa, $ / 2, Z === 0 ? 0.5 : 0);
v(Y, ka, ia, Z); h(Y.manopla, w(ia, Z === 0 ? 3 : 1), ka + ia.x0 + 0.2, ka + ia.x1 - 0.2, Z === 0 ? 0.5 : 0, x(ia));
if (Z < 2) { i(Y.corpo, ka - 7.3, 13.9, 18.8, 17, ca - 0.5, ca + 5.2, Z === 0 ? 1 : 0); i(Y.botao, ka - 7.35, 15.2, 13.5, 10.5, ca + 5, ca + 8.3, Z === 0 ? 0.9 : 0.6); }
else i(Y.botao, ka - 7.35, 15.2, 13.5, 10.5, ca - 0.5, ca + 8.3, 0);
if (Z < 2) p(Y.teste, "T", ka - 7.35, 15.2, 5, function (sa, ta) { return [sa, ta, ca + 8.35]; }, { alinha: "centro", peso: 0.16, luz: -0.4 });
if (Z === 0) p(Y.costura, "TEST", ka - 7.35, 8.1, 1.9, function (sa, ta) { return [sa, ta, ca + 5.25]; }, { alinha: "centro", luz: -0.25 });
for (ha = 0; ha < _; ha++) {
var na = (ha - (_ - 1) / 2) * $ / _ + 0.2;
[0, 1].forEach(function (sa) { var ta = X.py[sa] * ea; t(Y, na, ta, ba, 0, X.c0, X.c1, X.ci, Z); s(Y, na, ta, ba + 0.14, X.pr, Z, 0.3 + ha * 0.6 + sa, ba + 0.06);
if (Z === 0) [-4.6, 4.6].forEach(function (ua) { var va = sa ? ga : fa, wa = sa ? -1 : 1; r(Y.costura, na + ua - 0.12, na + ua + 0.12, Math.min(ta + wa * 3.4, va - wa * 0.4), Math.max(ta + wa * 3.4, va - wa * 0.4), ma, -0.35); }); });
if (Z < 2) { var oa = -da - 2.6; i(Y.escuro, na, oa, 11.3, 3.8, ba - 0.4, ba + 0.06, 0); if (Z === 0) [-0.9, 0.9].forEach(function (sa) { i(Y.corpo, na, oa + sa, 11.3, 0.9, ba - 0.3, ba + 0.35, 0.15); }); }
D(Y, na, fa, ga, ba, 9, Z);
}
if (Z === 0) { p(Y.branco, W.ligado ? "I\u00b7ON" : "O\u00b7OFF", 0, 0, 2.1, y(ia, ka + (ia.x0 + ia.x1) / 2, W.ligado ? -22 : 22), { alinha: "centro" }); [fa - 2.4, ga + 2.4].forEach(function (sa) { p(Y.costura, "N", aa + 1.2, sa, 2.6, ma, { luz: -0.25 }); }); }
if (Z < 2) E(Y, aa + $ / 2, 12, ga, X.trava * ea, Z);
var pa = ka + 4.3, qa = _ === 2 ? $ / 2 - 1.6 : pa + 13;
if (Z === 0) {
if (W.marca) { p(Y.cor, "STECK", pa, 17.7, 2.1, la, { peso: 0.24, esp: 0.17 }); if (_ > 2) r(Y.cor, pa + 13.5, $ / 2 - 1.6, 16, 19, la); }
p(Y.preto, "SDR", pa, 13.9, 1.9, la); p(Y.preto, _ + "P", qa, 13.9, 1.9, la, { alinha: "direita" });
p(Y.preto, (_ > 2 ? "400" : "230") + "V~", pa, 7.6, 1.2, la, { esp: 0.24 }); i(Y.janela, pa + 2.8, 4, 4.5, 2.6, ca - 0.5, ca + 0.06, 0);
var ra = W.ficha ? ["IM = I\u0394M = 630A", W.kA ? "INC = I\u0394C = " + Math.round(W.kA * 1000) + "A" : "", "IEC61008-1"] : ["I\u0394N " + String(W.sens / 1000).replace(".", ",") + "A", W.kA ? "INC=" + Math.round(W.kA * 1000) + "A" : "", "IEC 61008-1"];
ra.forEach(function (sa, ta) { if (sa) p(Y.preto, sa, pa, 0.4 - ta * 2.3, 1.15, la, { peso: 0.12, esp: 0.2, lx: W.ficha ? 0.68 : 0.8 }); });
K(Y.preto, pa, -7.6, _, la);
if (W.ficha) L(Y, W, _, pa, la);
}
if (Z < 2 && W.rotulo) p(Y.preto, W.rotulo, pa, Z === 0 ? 10.7 : 9, Z === 0 ? 2.3 : 3.4, la, { peso: 0.17 });
return Y;
}
function N(W) {
var X = A.dps, Y = C(), Z = W.nivel || 0, _ = W.W, $ = d + W.Dc, aa = W.Dt, ba = W.Hf / 2, ca = W.alt / 92, da = X.alto * ca, ea = X.baixo * ca, fa = -_ / 2 + 1.4;
function ga(ka, la) { return [ka, la, aa + 0.05]; }
function ha(ka, la) { return [ka, la, $ + 0.05]; }
h(Y.corpo, B({ zc: $, zf: aa, hf: ba, ya: da, yb: ea, r: X.r, corcova: true }, Z), -_ / 2, _ / 2, Z === 0 ? 0.45 : 0);
[0, 1].forEach(function (ka) { var la = X.py[ka] * ca; t(Y, 0, la, $, 0, X.c0, X.c1, X.ci, Z); s(Y, 0, la, $ + 0.14, X.pr, Z, 0.4 + ka, $ + 0.06); });
D(Y, 0, da, ea, $, 9, Z); if (Z < 2) E(Y, 0, 8, ea, X.trava * ca, Z);
if (Z < 2) { i(Y.escuro, 0, ba + 2.4, 2, 4.8, $ - 0.5, $ + 0.05, 0); i(Y.escuro, 0, -ba - 2.4, 2.9, 4.8, $ - 0.5, $ + 0.05, 0); i(Y.corpo, 0, ba + 2.4, 1.3, 4.2, $ - 0.4, $ + 0.4, 0); i(Y.corpo, 0, -ba - 2.4, 2.2, 4.2, $ - 0.4, $ + 0.4, 0); }
if (W.ficha) { if (Z < 2) j(Y.moldura, 0, 12.3, 12, 5.4, 0.5, aa - 0.4, aa + 0.06); j(Y.janela, 0, 12.3, 11.2, 4.6, 0.3, aa - 0.4, aa + 0.12); }
else { if (Z < 2) j(Y.moldura, 1.4, 11.05, 5.7, 4.1, 1.5, aa - 0.4, aa + 0.06); j(Y.janela, 1.25, 11.25, 4.5, 2.9, 1.1, aa - 0.4, aa + 0.12); }
var ia = W.claro ? Y.preto : Y.branco;
if (Z === 0) {
if (W.marca) p(W.claro ? Y.cor : Y.branco, "STECK", 0, 18.2, W.ficha ? 3.3 : 2.5, ga, { peso: 0.24, esp: W.ficha ? 0.2 : 0.17, alinha: "centro" });
p(ia, "L/N", -_ / 2 + 0.55, X.py[0] * ca, 1.5, ha, { lx: 0.85 });
if (W.ficha) p(ia, "DPS" + W.imax + "275" + (W.claro ? "C" : "V"), 0, 28.6 * ca, 1.5, ha, { alinha: "centro", lx: 0.8, esp: 0.2 });
[[-2, 2], [-1.2, 1.2], [-0.5, 0.5]].forEach(function (ka, la) { r(ia, 5.9 + ka[0], 5.9 + ka[1], ea + 8 - la, ea + 8.3 - la, ha); }); r(ia, 5.75, 6.05, ea + 8.3, ea + 10.2, ha);
var ja = ["CLASSE II", "IMAX: " + W.imax + "KA", W.inom ? "IN: " + W.inom + "KA" : "", "UC: " + W.uc + "VCA", W.up ? "UP: " + String(W.up).replace(".", W.ficha ? "." : ",") + "KV" : ""];
if (W.ficha) {
p(ia, "STATUS", -1, 5.4, 1.8, ga, { alinha: "centro", esp: 0.2, lx: 0.8 }); r(ia, 3.9, 4.15, 4.5, 6.2, ga); q(ia, [[3.4, 5.6], [4.02, 6.45], [4.65, 5.6]], 0.12, ga, e());
ja.forEach(function (ka, la) { if (ka) p(ia, ka, 0, 2 - la * 3.5, 1.9, ga, { alinha: "centro", esp: 0.2, lx: 0.8 }); });
} else {
ja.forEach(function (ka, la) { if (ka) p(ia, ka, fa - 0.2, -3.8 - la * 2.75, 1.65, ga, { esp: 0.2, lx: 0.85 }); });
p(ia, "STATUS", fa + 2.6, 7.9, 1.4, ga, { esp: 0.2, lx: 0.85 }); r(ia, 6.8, 7, 7.2, 8.2, ga); q(ia, [[6.4, 8], [6.9, 8.7], [7.4, 8]], 0.1, ga, e());
}
} else if (Z === 1) p(ia, W.imax + "KA", 0, -6, 3.2, ga, { alinha: "centro", peso: 0.17 });
return Y;
}
function O(W) { var X = C(), Y = W.nivel || 0, Z = W.Hf / 2, _ = d + W.Dt - 12; h(X.corpo, f([[_ - 16, Z, 0], [_, Z, Y === 2 ? 0 : 2.5], [_, -Z, Y === 2 ? 0 : 2.5], [_ - 16, -Z, 0]], Y === 0 ? 3 : 1), -W.W / 2 + 0.05, W.W / 2 - 0.05, Y === 0 ? 0.4 : 0); return X; }
var P = ["", "B", "C", "D"];
var Q = [["corpo", "corpo", "Corpo", "plástico cinza din"], ["manopla", "manopla", "Alavanca", "manípulo vermelho"], ["trava", "trava", "Trava do trilho", "manípulo vermelho"], ["botao", "botao", "Botão de teste", "manípulo vermelho"], ["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"],
["escuro", "vao", "Vãos", "borracha preta", "plana"], ["janela", "janela", "Janela", "indicador dps verde"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"], ["cor", "marca", "Marca", "manípulo vermelho", "plana"], ["branco", "letra", "Letra clara", "Plástico branco", "plana"], ["costura", "costura", "Sulcos e relevos do corpo", "plástico cinza din", "plana"], ["teste", "teste", "Letra do botão de teste", "manípulo vermelho", "plana"], ["moldura", "moldura", "Moldura da janela", "Plástico branco"]];
var R = { quente: "plástico cinza quente din", branco: "plástico branco din", vivo: "plástico vermelho din", visor: "visor cinza din" };
function S(W, X, Y) { W.forEach(function (Z) { if (Z[3] === X) Z[3] = Y; }); }
function T(W, X) {
var Y = Math.round(W.tp), Z = Math.max(1, Math.round(W.n || 1)), _ = { n: Z, W: W.W * 1000, alt: W.alt * 1000, Dc: W.Dc * 1000, Dt: W.Dt * 1000, Hf: W.Hf * 1000, nivel: X, ligado: W.lig === 1, marca: W.vm === 1, kA: W.ka || 0, geral: Y === 4, ficha: W.fi === 1, In: W["in"] || 0 };
if (!(Y >= 0 && Y <= 4)) throw new Error("tipo de dispositivo desconhecido (" + W.tp + ")");
if (!(_.W > 10 && _.W < 200 && _.alt > 50 && _.alt < 130 && _.Hf > 25 && _.Hf < _.alt - 8 && _.Dc > 25 && _.Dt > _.Dc + 14)) throw new Error("medida fora do esperado (largura " + _.W + ", altura " + _.alt + ", face " + _.Hf + ", corpo " + _.Dc + ", total " + _.Dt + " mm)");
var $, aa = Q.map(function (ca) { return ca.slice(); }), ba = W.vm !== 1; _.rotulo = W["in"] ? (P[Math.round(W.cv || 0)] || "") + Math.round(W["in"]) + (Y === 1 || (Y === 4 && !W.cv) ? "A" : "") : "";
if (Y === 0 || Y === 4) { _.norma = Y === 4 ? "NBR IEC 60947-2" : "NBR NM 60898"; $ = J(_); if (Y === 4 || _.ficha) aa[6][3] = R.visor; }
else if (Y === 1) { if (Z !== 2 && Z !== 4) throw new Error("o DR é de 2 ou 4 polos (veio " + Z + ")"); _.sens = W.sens || 30; $ = M(_); }
else if (Y === 2) { _.claro = W.claro === 1; _.imax = Math.round(W.imax || 20); _.inom = W.inom || 0; _.uc = Math.round(W.uc || 275); _.up = W.up || 0; $ = N(_); S(aa, "manípulo vermelho", R.vivo); if (!_.claro) S(aa, "plástico cinza din", R.vivo); }
else $ = O(_);
if (Y === 1) { aa[6][3] = "Plástico branco"; S(aa, "plástico cinza din", Z === 2 ? R.quente : R.branco); if (Z === 4) S(aa, "manípulo vermelho", R.vivo); }
if (ba) aa[1][3] = "manípulo preto";
return [$, aa];
}
function U(W) { return String(W == null ? "" : W).toUpperCase().split("").filter(function (X) { return X !== " " && !k[(l[X] || X).charAt(0)]; }); }
var V = { semLetra: U, VERSAO: 1, GERADORES: { ele_din: T }, ORCAMENTO: { ele_din: 9500 }, SOMBRA: { ele_din: 0.55 },
FICHA: A, TRAS: d, texto: p, larguraTexto: o, LETRA: k, perfil: f, barra: h };
a.EleFotoDin = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
