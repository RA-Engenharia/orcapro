/*RA:5265f1193ee993e46bd5487c854204a1:c91d37f33773ff97c06b9e4b99bfef78*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI, d = Math.SQRT1_2;
function e(W, X) { if (a[W]) return a[W]; if (typeof require === "function") { try { return require(X); } catch (Y) { return null; } } return null; }
function f() { return e("HidPecaFoto", "./hidpecafoto.js"); }
var g = [
[-0.407, 0.445, [-0.841, -0.850, -0.850, -0.843, -0.833, -0.823, -0.817, -0.817, -0.827], [0.024, 0.040, 0.048, 0.053, 0.055, 0.053, 0.047, 0.040, 0.023]],
[-0.687, 0.700, [-0.649, -0.667, -0.674, -0.667, -0.646, -0.626, -0.619, -0.626, -0.644], [0.024, 0.039, 0.048, 0.054, 0.057, 0.055, 0.048, 0.039, 0.023]],
[-0.827, 0.838, [-0.463, -0.487, -0.496, -0.487, -0.461, -0.435, -0.426, -0.433, -0.458], [0.023, 0.041, 0.050, 0.055, 0.057, 0.055, 0.050, 0.041, 0.023]],
[-0.915, 0.919, [-0.277, -0.301, -0.311, -0.303, -0.277, -0.251, -0.242, -0.251, -0.276], [0.024, 0.042, 0.051, 0.057, 0.058, 0.057, 0.051, 0.042, 0.024]],
[-0.953, 0.955, [-0.090, -0.113, -0.120, -0.113, -0.091, -0.069, -0.061, -0.069, -0.090], [0.024, 0.042, 0.053, 0.058, 0.060, 0.058, 0.053, 0.043, 0.024]]
];
var h = [
[-0.385, 0.400, [-0.776, -0.784, -0.785, -0.779, -0.770, -0.762, -0.758, -0.761, -0.771], [0.015, 0.021, 0.026, 0.028, 0.028, 0.027, 0.024, 0.020, 0.015]],
[-0.630, 0.635, [-0.604, -0.619, -0.626, -0.619, -0.600, -0.581, -0.575, -0.584, -0.600], [0.013, 0.021, 0.026, 0.029, 0.031, 0.031, 0.027, 0.021, 0.013]],
[-0.760, 0.760, [-0.427, -0.452, -0.460, -0.449, -0.428, -0.408, -0.400, -0.409, -0.431], [0.013, 0.025, 0.031, 0.033, 0.034, 0.033, 0.031, 0.025, 0.013]],
[-0.840, 0.840, [-0.255, -0.279, -0.287, -0.278, -0.257, -0.236, -0.228, -0.238, -0.262], [0.013, 0.026, 0.032, 0.036, 0.037, 0.036, 0.032, 0.025, 0.013]],
[-0.875, 0.880, [-0.084, -0.105, -0.113, -0.105, -0.086, -0.068, -0.061, -0.070, -0.090], [0.013, 0.027, 0.035, 0.038, 0.039, 0.038, 0.034, 0.026, 0.013]]
];
var i = [
[-0.330, 0.400, [-0.791, -0.810, -0.810, -0.802, -0.786, -0.762, -0.745, -0.738, -0.742], [0.018, 0.024, 0.031, 0.036, 0.039, 0.038, 0.034, 0.029, 0.018]],
[-0.640, 0.660, [-0.572, -0.605, -0.617, -0.603, -0.572, -0.535, -0.514, -0.510, -0.529], [0.018, 0.030, 0.040, 0.045, 0.050, 0.049, 0.042, 0.030, 0.018]],
[-0.780, 0.765, [-0.346, -0.385, -0.402, -0.391, -0.352, -0.306, -0.287, -0.299, -0.344], [0.018, 0.027, 0.036, 0.042, 0.047, 0.044, 0.037, 0.028, 0.018]],
[-0.850, 0.835, [-0.073, -0.130, -0.153, -0.150, -0.116, -0.078, -0.064, -0.083, -0.129], [0.018, 0.029, 0.037, 0.045, 0.049, 0.043, 0.036, 0.027, 0.018]]
];
var j = [
[-0.390, 0.375, [-0.806, -0.831, -0.842, -0.837, -0.820, -0.801, -0.788, -0.789, -0.801], [0.014, 0.018, 0.023, 0.028, 0.032, 0.033, 0.031, 0.025, 0.014]],
[-0.680, 0.655, [-0.575, -0.608, -0.630, -0.626, -0.600, -0.570, -0.556, -0.569, -0.602], [0.013, 0.027, 0.036, 0.041, 0.042, 0.040, 0.035, 0.026, 0.013]],
[-0.845, 0.785, [-0.303, -0.361, -0.397, -0.394, -0.363, -0.331, -0.324, -0.358, -0.423], [0.016, 0.025, 0.031, 0.035, 0.036, 0.035, 0.032, 0.026, 0.016]],
[-0.895, 0.865, [-0.014, -0.088, -0.135, -0.141, -0.119, -0.093, -0.090, -0.129, -0.204], [0.013, 0.029, 0.036, 0.038, 0.037, 0.035, 0.030, 0.023, 0.013]]
];
var k = { a: 0.35, b: 0.235, meia: 0.046, centro: -0.012 }, l = { a: 0.325, b: 0.278, meia: 0.042, centro: -0.008 };
var m = {
raios: { miolo: 0.323, disco: 0.905, junta: 0.925 },
A: { esq: [[0.327, -24.5], [0.422, -21.9], [0.532, -20.8], [0.622, -19.8], [0.722, -17.7], [0.784, -14.9], [0.834, -12.6], [0.863, -9.7], [0.878, -3], [0.888, 4]], ponta: [0.886, 9.6],
dir: [[0.862, 9.2], [0.825, 6.6], [0.768, 1.8], [0.697, -3], [0.621, -7], [0.535, -9.2], [0.466, -11.6], [0.406, -15.5], [0.352, -19.6], [0.328, -23.5]],
meio: [[0.328, -23.6], [0.410, -19.3], [0.482, -17], [0.558, -16.2], [0.644, -15.6], [0.712, -13.9], [0.780, -9.9], [0.832, -4.8], [0.852, 1.6], [0.868, 6]] },
B: { esq: [[0.330, 6.5], [0.402, 8.4], [0.475, 10.4], [0.553, 10.5], [0.626, 11.2], [0.692, 13.1], [0.752, 16.6], [0.790, 20.6], [0.817, 23.8], [0.825, 28.4]], ponta: [0.824, 31.4],
dir: [[0.806, 32], [0.778, 28.3], [0.732, 24.3], [0.674, 23.2], [0.606, 22.4], [0.530, 22.8], [0.470, 21.2], [0.424, 17.4], [0.375, 13.2], [0.336, 8.6]],
meio: [[0.331, 7.8], [0.404, 11.6], [0.480, 15.8], [0.570, 15.7], [0.645, 16.6], [0.700, 20.4], [0.738, 23], [0.772, 26], [0.790, 28.6], [0.803, 31]] },
folhas: [[[0.417, -1.7], [0.516, -4.6], [0.615, -3], [0.720, 4.9], [0.588, 6.5], [0.478, 5.6]], [[0.419, 28.5], [0.502, 24.1], [0.599, 26.5], [0.724, 35.2], [0.600, 36.2], [0.479, 35.9]]],
dedos: [[0.790, 98.4], [0.790, 278.4]]
};
function n() { return f().chapa; }
function o(W, X, Y) { return n().circulo(W, X, Y); }
function p(W) { return n().area(W); }
function q(W) { return n().virado(W); }
function r(W, X, Y) { return n().triangular(W, X, Y); }
function s(W) { return n().Obra(W); }
function t(W, X, Y, Z) { return n().torno(W, X, Y, Z); }
function u(W, X, Y, Z, _) { return n().tornoEixo(W, X, Y, Z, _); }
function v(W, X, Y, Z, _) { return n().prisma(W, X, Y, Z, _); }
function w(W, X, Y, Z) { return n().caixinha(W, X, Y, Z); }
function x(W, X, Y, Z, _) {
return function ($) {
var aa = [], ba, ca, da, ea = X - $, fa = Math.max(0.3, (_ == null ? X * 0.05 : _) - $), ga = X - $ - fa, ha = Y > 40 ? 3 : 1, ia = Z ? Z[0] + $ : 0;
function ja(pa) { aa.push([pa, -ia], [X - Z[1] - $, -ia], [X - Z[1] - $, ia], [pa, ia]); }
if (W) {
if (Z) { var ka = Math.asin(ia / ea); ja(Math.sqrt(ea * ea - ia * ia)); for (ba = 1; ba < Y; ba++) { da = ka + (b - 2 * ka) * ba / Y; aa.push([ea * Math.cos(da), ea * Math.sin(da)]); } }
else aa = o(ea, Y);
} else for (ca = 0; ca < 4; ca++) {
var la = Math.round(Math.cos(ca * c / 2)), ma = Math.round(Math.sin(ca * c / 2));
if (ca === 0 && Z) ja(ea);
for (ba = 0; ba <= ha; ba++) { da = c / 2 * ba / ha; var na = ga + fa * Math.cos(da), oa = ga + fa * Math.sin(da); aa.push([na * la - oa * ma, na * ma + oa * la]); }
}
return aa;
};
}
function y(W, X, Y) { var Z = Y * c / 180; return [W * X * Math.sin(Z), -W * X * Math.cos(Z)]; }
function z(W, X) {
var Y = (X + 1) * 4, Z = Math.max(0, Math.min(7, Math.floor(Y))), _ = Y - Z, $ = W[Z], aa = W[Z + 1], ba = Z ? W[Z - 1] : 2 * $ - aa, ca = Z < 7 ? W[Z + 2] : 2 * aa - $;
return $ + 0.5 * _ * (aa - ba + _ * (2 * ba - 5 * $ + 4 * aa - ca + _ * (3 * ($ - aa) + ca - ba)));
}
function A(W, X, Y, Z) {
var _ = [];
[1, -1].forEach(function ($) { W.forEach(function (aa, ba) {
var ca = aa[0], da = aa[1], ea = (Z || 0) / X, fa = [], ga = [], ha, ia, ja, ka, la, ma = 0.012;
for (ha = 0; ha < Y; ha++) { ia = -1 + 2 * ha / (Y - 1); ja = (ca + da) / 2 + ia * ((da - ca) / 2 - ma); ka = z(aa[2], ia); la = Math.max(0.15 / X, z(aa[3], ia) + ea); fa.push([ja, ka - la]); ga.push([ja, ka + la]); }
var na = aa[2][0], oa = aa[2][8], pa = Math.max(0.1 / X, aa[3][0] + ea) * 0.5, qa = Math.max(0.1 / X, aa[3][8] + ea) * 0.5;
var ra = fa.concat(Y > 4 ? [[da + ea, oa - qa], [da + ea, oa + qa]] : [], ga.reverse(), Y > 4 ? [[ca - ea, na + pa], [ca - ea, na - pa]] : []);
ra = ra.map(function (sa) { var ta = sa[0] * $, ua = sa[1] * $; return [X * d * (ta + ua), X * d * (ua - ta)]; }); ra.k = ba; ra.sg = $; ra.tab = aa; _.push(q(ra));
_[_.length - 1].tab = aa; _[_.length - 1].sg = $;
}); });
return _;
}
function B(W, X, Y, Z, _, $) {
var aa = Math.cos($ || 0), ba = Math.sin($ || 0);
function ca(da, ea, fa, ga, ha, ia) { var ja = [], ka, la, ma, na, oa = Math.cos(ha), pa = Math.sin(ha); for (ka = 0; ka < ia; ka++) { la = b * ka / ia; ma = fa * Math.cos(la); na = ga * Math.sin(la); ma = [da + ma * oa - na * pa, ea + ma * pa + na * oa]; ja.push([X + Z * (ma[0] * aa - ma[1] * ba), Y + Z * (ma[0] * ba + ma[1] * aa)]); } return ja; }
v(W, ca(0, 0.22, 0.32, 0.26, 0, 9), _ - 0.3, _ + 0.25); v(W, ca(-0.42, -0.08, 0.11, 0.17, -0.35, 6), _ - 0.3, _ + 0.25); v(W, ca(-0.15, -0.33, 0.12, 0.19, -0.1, 6), _ - 0.3, _ + 0.25);
v(W, ca(0.18, -0.31, 0.12, 0.19, 0.2, 6), _ - 0.3, _ + 0.25); v(W, ca(0.42, -0.03, 0.10, 0.15, 0.5, 6), _ - 0.3, _ + 0.25);
}
function C(W) {
var X = f(), Y = W.nivel || 0, Z = W.lado / 2, _ = W.y || 0, $ = X.Bruta(), aa = X.Bruta(), ba = !!W.red, ca = Y === 0 ? 64 : Y === 1 ? 32 : 24, da = W.ct, ea = W.esp, fa = W.des, ga = s($), ha = "g" + fa + (ba ? "r" : "q") + Y + (W.kf || "") + "/" + (W.kt || "");
X.abrir($);
if (fa === 0) {
var ia = x(ba, Z, ca, Y < 2 ? [4.6, 1.7] : null, ba ? 0 : 2.4), ja = ga.anel(ia(0.5), _, 0.2), ka = ga.volta(Y < 2 ? [ja, ga.anel(ia(0), _ - 0.5, 0.1), ga.anel(ia(0), _ - ea + 0.3), ga.anel(ia(0.3), _ - ea)] : [ja, ga.anel(ia(0), _ - ea)]);
ga.regiao(ja, [], true, ha + "t"); ga.regiao(ka, [], false, ha + "b"); X.fechar($);
var la = W.enc / 2; t($, [[la, _ - ea + 0.4], [la, _ - da + 1], [la - 0.8, _ - da], [la - 2.4, _ - da], [la - 2.4, _ - ea + 0.4]], ca);
return { placa: $, logo: aa };
}
if (fa === 4) return D(W, $, aa, ga, X);
var ma = x(ba, Z, ca, null, ba ? 0 : 2.2), na = Z * 0.028, oa = (da - ea) * 0.25, pa = fa === 3, qa = pa ? (ba ? i : j) : ba ? h : g, ra = ba ? l : k, sa = W.kf || 1, ta = Y === 0 ? (W.quina ? 9 : 11) : Y === 1 ? 6 : 3;
var ua = pa ? function () { return _ - 1.3; } : function (Ga, Ha) { var Ia = Math.min(1, Math.sqrt(Ga * Ga + Ha * Ha) / (Z * 0.955)); return _ - da + (da - ea - oa) * Ia * Ia; };
var va = ga.anel(ma(pa ? 1.3 : 0.5), _, pa ? 0 : 0.2), wa = [va];
if (pa && Y < 2) wa.push(ga.anel(ma(0.4), _ - 0.35, 0.25), ga.anel(ma(0), _ - 1.3, 0.1)); else if (Y < 2) wa.push(ga.anel(ma(0), _ - 0.5, 0.1));
wa.push(ga.anel(ma(0), _ - ea), ga.anel(ma(na), _ - ea), ga.anel(ma(na), pa ? _ - da : _ - ea - oa));
if (pa) wa.push(ga.anel(ma(na + 1.4), _ - da), ga.anel(ma(na + 1.4), _ - 1.3));
var xa = ga.volta(wa), ya = [], za = [];
var Aa = !pa && Y < 2 ? W.quina : null, Ba = A(qa, Z * sa, ta, pa ? 0.25 : Aa ? 0.1 : 0.4), Ca = A(qa, Z * sa, ta, Aa ? -Aa[0] : 0), Da = Aa ? A(qa, Z * sa, ta, -Aa[0] * 0.3) : null;
Ca.forEach(function (Ga, Ha) {
var Ia = Y < 2 ? ga.anel(Ba[Ha], _, pa ? 0.2 : Aa ? 0.1 : 0.35) : ga.anel(Ga, _), Ja = Y < 2 ? [Ia].concat(Aa ? [ga.anel(Da[Ha], _ - Aa[1] * 0.7, 0.75)] : [], [ga.anel(Ga, _ - (Aa ? Aa[1] : pa ? 0.3 : 0.45), Aa ? 0.5 : 0)], Aa ? [ga.anel(Ga, _ - Aa[1] - 0.35, -0.6)] : []) : [Ia];
Ja.push(ga.anel(Ga, ua)); ya.push(Ia); za.push(ga.volta(Ja, true));
});
var Ea = va; if (Y === 0) { Ea = ga.anel(ma(pa ? 2.2 : 1.1), _); ga.faixa(va, Ea, true); }
ga.regiao(Ea, ya, true, ha + "t"); ga.regiao(xa, za, false, ha + "b"); X.fechar($);
if (!pa && Y < 2) Ca.forEach(function (Ga) {
var Ha = Ga.tab, Ia = Ga.sg, Ja = Ha[1] - Ha[0];
function Ka(La, Ma) { var Na = Math.max(-1, Math.min(1, (La - (Ha[0] + Ha[1]) / 2) / (Ja / 2))); return z(Ha[2], Na) + Ma * (z(Ha[3], Na) + 0.004); }
[-1, 0, 1].forEach(function (La) {
function Ma(Qa, Ra) { var Sa = Ha[2][4], Ta = 0, Ua; for (Ua = 0; Ua < 2; Ua++) { Ta = La * (ra.a - ra.b * Sa * Sa) + (La ? 0 : ra.centro); Sa = Ka(Ta, Qa); } Ta += Ra * ra.meia * (W.kt || 1); return [Ta * Ia, Ka(Ta, Qa) * Ia]; }
var Na = [Ma(-1, -1), Ma(-1, 1), Ma(1, 1), Ma(1, -1)].map(function (Qa) { return [Z * sa * d * (Qa[0] + Qa[1]), Z * sa * d * (Qa[1] - Qa[0])]; }), Oa = (Na[0][0] + Na[2][0]) / 2, Pa = (Na[0][1] + Na[2][1]) / 2;
w($, Na, ua(Oa, Pa) + 0.15, _ - ea * 0.92);
});
});
if (Y === 0) { var Fa = ba ? 0.905 : 1.10; B(aa, Z * Fa * d, Z * Fa * d, W.lado * 0.062, _, 0.25); }
if (W.giro) [$, aa].forEach(function (Ga) { Ga.v.forEach(function (Ha) { var Ia = Ha[0]; Ha[0] = Ha[2]; Ha[2] = -Ia; }); });
return { placa: $, logo: aa };
}
function D(W, X, Y, Z, _) {
var $ = W.nivel || 0, aa = W.lado / 2, ba = W.y || 0, ca = !!W.red, da = $ === 0 ? 64 : $ === 1 ? 32 : 24, ea = W.ct, fa = W.esp, ga = m.raios, ha = "g4" + (ca ? "r" : "q") + $, ia;
var ja = x(ca, aa, da, $ < 2 ? [4.2, 1.5] : null, ca ? 0 : 3), ka = aa * 0.07, la = ba - Math.min(fa + 0.2, ea - 1.5);
function ma(za, Aa) { var Ba = Math.sqrt(za * za + Aa * Aa) / aa; return ba - 1 + 1.1 * (1 - Ba * Ba); }
var na = Z.anel(ja(0.5), ba, 0.2), oa = Z.volta([na].concat($ < 2 ? [Z.anel(ja(0), ba - 0.5, 0.1)] : [], [Z.anel(ja(0), ba - fa), Z.anel(ja(ka), ba - fa), Z.anel(ja(ka), ba - ea * 0.86)]));
var pa = Z.anel(o(aa * (ga.junta + 0.004), da), ba, 0.2); Z.regiao(na, [pa], true, ha + "m");
var qa = Z.anel(o(aa * ga.disco, da), ma); Z.volta([pa, Z.anel(o(aa * ga.junta, da), ba - 0.4), Z.anel(o(aa * ga.junta, da), ba - 2, -0.3), Z.anel(o(aa * (ga.disco + 0.008), da), ba - 2, -0.3), Z.anel(o(aa * (ga.disco + 0.004), da), function (za, Aa) { return ma(za, Aa) - 0.4; }), qa], true);
var ra = [], sa = [], ta = $ === 0 ? null : $ === 1 ? [0, 2, 4, 6, 8, 9] : [0, 4, 9];
function ua(za) { return ta ? ta.map(function (Aa) { return za[Aa]; }) : za; }
function va(za, Aa) { return za.map(function (Ba) { return y(aa, Ba[0], Ba[1] + Aa); }); }
function wa(za, Aa) {
za = q(za); return za.map(function (Ba, Ca) { var Da = za[(Ca + za.length - 1) % za.length], Ea = za[(Ca + 1) % za.length], Fa = Ea[0] - Da[0], Ga = Ea[1] - Da[1], Ha = Math.sqrt(Fa * Fa + Ga * Ga) || 1; return [Ba[0] + Ga / Ha * Aa, Ba[1] - Fa / Ha * Aa]; });
}
for (ia = 0; ia < 6; ia++) ["A", "B"].forEach(function (za) {
var Aa = m[za], Ba = 60 * ia, Ca = ua(Aa.dir).concat([]), Da = [Aa.ponta], Ea = va(ua(Aa.esq).concat(Da, Ca), Ba), Fa = va(ua(Aa.meio).concat([[Aa.ponta[0] - 0.006, Aa.ponta[1] - 0.8]], Ca.map(function (Ja) { return [Ja[0] - 0.002, Ja[1] - 0.6]; })), Ba);
if (p(Ea) < 0) { Ea.reverse(); Fa.reverse(); }
var Ga = $ < 2 ? Z.anel(wa(Ea, 0.35), ma, 0.3) : Z.anel(Ea, ma), Ha = $ < 2 ? [Ga, Z.anel(Ea, function (Ja, Ka) { return ma(Ja, Ka) - 0.4; })] : [Ga];
ra.push(Ga);
function Ia(Ja, Ka) { var La = X.v.length; Ja.forEach(function (Ma) { X.v.push([Ma[0], Ka, Ma[1], 0]); }); return { i: La, n: Ja.length }; }
Ha.push(Ia(Ea, la), Ia(Fa, la), Ia(Fa, ba - ea)); sa.push(Z.volta(Ha, true));
});
if ($ === 0) {
for (ia = 0; ia < 6; ia++) m.folhas.forEach(function (za) {
var Aa = va(za, 60 * ia); var Ba = Z.anel(Aa, ma, -0.15), Ca = X.v, Da = Ca.length, Ea = p(Aa) >= 0, Fa = function (Ha) { return Ba.i + (Ea ? Ha : 5 - Ha); };
function Ga(Ha, Ia) { var Ja = [(Ca[Fa(Ha)][0] + Ca[Fa(Ia)][0]) / 2, 0, (Ca[Fa(Ha)][2] + Ca[Fa(Ia)][2]) / 2, 0.35]; Ja[1] = ma(Ja[0], Ja[2]) + 0.28; return Ja; }
Ca.push(Ga(1, 5), Ga(2, 4)); ra.push(Ba);
[[0, 1, -1], [1, 2, -2], [1, -2, -1], [2, 3, -2], [3, 4, -2], [4, 5, -1], [4, -1, -2], [5, 0, -1]].forEach(function (Ha) { var Ia = Ha.map(function (Ja) { return Ja < 0 ? Da - Ja - 1 : Fa(Ja); }); if (Ea) _.tri(X, Ia[0], Ia[2], Ia[1]); else _.tri(X, Ia[0], Ia[1], Ia[2]); });
});
}
var xa = Z.anel(o(aa * (ga.miolo - 0.012), $ === 0 ? 24 : 12), ma, 0.15), ya = Z.anel(o(aa * ga.miolo * 0.5, $ === 0 ? 24 : 12), ma); ra.push(xa); Z.faixa(xa, ya, true); Z.tampo(ya, ba + 0.1, true);
Z.regiao(qa, ra, true, ha + "d"); Z.regiao(oa, sa, false, ha + "b"); _.fechar(X);
if ($ < 2) m.dedos.forEach(function (za) { var Aa = y(aa, za[0], za[1]), Ba = (za[1] + 35) * c / 180, Ca = [], Da, Ea; for (Da = 0; Da < 12; Da++) { Ea = b * Da / 12; var Fa = aa * 0.095 * Math.cos(Ea), Ga = aa * 0.06 * Math.sin(Ea); Ca.push([Aa[0] + Fa * Math.cos(Ba) - Ga * Math.sin(Ba), Aa[1] + Fa * Math.sin(Ba) + Ga * Math.cos(Ba)]); } v(X, Ca, ba - 1.6, ba + 0.7, 0.6); });
if ($ === 0) B(Y, 0, 0, W.lado * 0.10, ba + 0.1, 0);
return { placa: X, logo: Y };
}
function E(W, X, Y) { return [[W - 0.26, X - Y, -0.25], [W - 0.26, X - 0.9, 0.6], [W, X - 0.8, 0.6], [W, X - 0.25, 0.3]]; }
function F(W) {
var X = f(), Y = W.nivel || 0, Z = W.m || X.Bruta(), _ = W.aba / 2, $ = W.boca / 2, aa = W.ct, ba = W.esp, ca = W.y || 0, da = Y === 0 ? (W.posta ? 48 : 64) : Y === 1 ? 32 : 16, ea = W.assento || (W.tipo === 3 ? 3.6 : 4.2);
if (W.tipo === 1) {
var fa = _ - 3.4, ga = fa - 2.8;
t(Z, Y === 2 ? [[$, ca], [_, ca], [_, ca - ba], [fa, ca - ba], [fa, ca - aa], [ga, ca - aa], [ga, ca - ea], [$, ca - ea]]
: W.posta ? [[$ + 0.4, ca, 0.04], [_ - 0.6, ca, 0.04], [_, ca - 0.6, 0.15], [_, ca - ba, -0.1], [fa, ca - ba, -0.3], [fa, ca - aa + 2.6], [fa - 1.1, ca - aa], [ga, ca - aa], [ga, ca - ea]].concat(E($, ca, ea))
: [[$ + 0.4, ca, 0.2], [_ - 0.6, ca, 0.2], [_, ca - 0.6, 0.15], [_, ca - ba + 0.4], [_ - 0.4, ca - ba, -0.1], [fa, ca - ba, -0.3], [fa, ca - aa + 2.6], [fa - 1.1, ca - aa], [ga, ca - aa], [ga, ca - ea - 0.4], [ga + 0.4, ca - ea, 0.15], [$, ca - ea, -0.25], [$, ca - 0.4]], da);
return Z;
}
var ha = s(Z), ia = x(false, _, da, null, W.tipo === 3 ? 3 : 2.2), ja, ka, la, ma, na = "p" + W.tipo + Y; X.abrir(Z);
ja = ha.anel(ia(0.4), ca, 0.2); ka = ha.volta([ja, ha.anel(ia(0), ca - 0.4, 0.1), ha.anel(ia(0), ca - ba)]);
if (W.tipo === 2) {
la = $ + 2.5; ma = $ - 2.3; var oa = ha.anel(o($ + 0.4, da), ca, 0.25); ha.regiao(ja, [oa], true, na + "t");
var pa = ha.volta([oa, ha.anel(o($, da), ca - 0.4), ha.anel(o($, da), ca - ea, -0.25), ha.anel(o(ma + 0.4, da), ca - ea, 0.15), ha.anel(o(ma, da), ca - ea - 0.4), ha.anel(o(ma, da), ca - aa)], true);
ua(la, pa);
} else {
ma = _ * 0.884; la = _ - 1.9; var qa = x(false, $, da, null, 2.4), ra = ha.anel(qa(-0.2), ca, 0.2), sa = ha.anel(qa(0), ca - ea, -0.2); ha.faixa(ja, ra, true); ha.volta([ra, ha.anel(qa(0), ca - 0.3), sa], true);
var ta = ha.anel(o(ma + 0.4, da), ca - ea, 0.2); ha.regiao(sa, [ta], true, na + "t"); ua(la, ha.volta([ta, ha.anel(o(ma, da), ca - ea - 0.4), ha.anel(o(ma, da), ca - aa)], true));
}
function ua(va, wa) {
var xa = ha.anel(o(va, da), ca - ba, -0.3); ha.regiao(ka, [xa], false, na + "b");
var ya = ha.volta([xa, ha.anel(o(va, da), ca - aa + 2.2), ha.anel(o(va - 1, da), ca - aa)]); ha.faixa(ya, wa);
}
X.fechar(Z); return Z;
}
function G(W, X, Y, Z, _, $) { var aa = [], ba, ca; for (ba = 0; ba <= $; ba++) { ca = Z + (_ - Z) * ba / $; aa.push([W + Y * Math.cos(ca), X + Y * Math.sin(ca)]); } return aa; }
function H(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = Y === 0 ? 48 : Y === 1 ? 32 : 16, $ = W.alt, aa = W.boca / 2, ba = W.ext / 2, ca = W.d / 2, da = -$ + W.bolsa, ea = ba * 0.672, fa = W.posta ? 0.04 : 0.25;
var ga = Y === 2 ? [[aa, 0], [ba, 0], [ba, -5.9], [ba * 0.897, -5.9], [ea, -$], [ca, -$], [ca, da], [ca - 1, da], [ca - 1, da + 2], [ca + 2.4, da + 2], [ca + 2.4, -$ + 2.3], [ea - 2, -$ + 2.3], [ba * 0.87, -7.6], [aa, -4.4]]
: [[aa + 0.3, 0, fa], [ba - 0.5, 0, fa], [ba, -0.5, 0.15], [ba, -5.3], [ba - 0.6, -5.9], [ba * 0.93, -6.1, -0.3], [ba * 0.897, -7, -0.25], [ea + 1.2, -$ + 3.2], [ea + 0.1, -$ + 1], [ea - 2.2, -$], [ca + 4.8, -$], [ca + 2.2, -$ + 0.1], [ca + 2.1, -$ + 8.4, -0.3], [ca, -$ + 8.6, -0.4], [ca, da, -0.5], [ca - 1, da, 0.1],
[ca - 1, da + 2.2, 0.25], [ca + 1.8, da + 2.4, 0.2], [ca + 2.4, da + 1.8], [ca + 2.4, -$ + 11, -0.1], [ca + 4.7, -$ + 10.7, 0.1], [ca + 5.2, -$ + 10], [ca + 5.2, -$ + 3, -0.3], [ca + 5.8, -$ + 2.3, -0.3], [ea - 3.4, -$ + 2.3, -0.2], [ea - 1.6, -$ + 3.4], [ba * 0.868, -8, 0.1], [ba * 0.872, -4.9, 0.2], [ba * 0.88, -4.4, 0.1], [aa, -4.4, -0.3], [aa, -0.3]];
if (W.posta && Y < 2) ga = ga.slice(0, -2).concat(E(aa, 0, 4.4));
t(Z, ga, _);
var ha = null; if (W.bocal) { var ia = ca - 0.35, ja = ca - 2.1, ka = -$ - W.bocal; ha = X.Bruta(); t(ha, Y === 2 ? [[ia, da], [ia, ka], [ja, ka], [ja, da]] : [[ja, da], [ia, da], [ia, -$ + 0.4, -0.5], [ia, -$ - 1.2, -0.15], [ia, ka + 0.8], [ia - 0.8, ka, 0.15], [ja, ka, 0.1]], _); }
return { corpo: Z, bocal: ha };
}
function I(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = X.Bruta(), $ = Y === 0 ? 64 : Y === 1 ? 32 : 16, aa = W.alt, ba = W.boca / 2, ca = W.colar / 2, da = W.ext / 2, ea = W.d / 2, fa = -aa + W.bolsa, ga = -aa * 0.355, ha = da - 2.6;
t(Z, Y === 2 ? [[ba, 0], [ca, 0], [ca, ga], [da, ga], [da, -aa], [ea, -aa], [ea, fa], [ea - 1.2, fa], [ea - 1.2, fa + 2.2], [ea + 1.9, fa + 2.2], [ea + 1.9, -aa + 3], [ha, -aa + 3], [ha, ga + 3], [ba, ga + 4]]
: [[ba + 0.4, 0, 0.2], [ca - 0.5, 0, 0.25], [ca, -0.5, 0.15], [ca, ga + 0.5], [ca - 0.6, ga, -0.05], [da + 0.4, ga - 0.3, -0.35], [da, ga - 1.2, -0.25], [da, -aa + 4.2], [da - 1.2, -aa + 1.3], [da - 4.2, -aa], [ea + 4.7, -aa], [ea + 4.6, -aa + 5, -0.3], [ea, -aa + 5.2, -0.4], [ea, fa, -0.5], [ea - 1.2, fa], [ea - 1.2, fa + 2.2, 0.2], [ea + 1.9, fa + 2.2, 0.2],
[ea + 1.9, -aa + 6.4, -0.2], [ea + 5.8, -aa + 5.8, 0.1], [ea + 6.6, -aa + 5], [ea + 6.8, -aa + 3.4, -0.3], [ha - 3.4, -aa + 3, -0.3], [ha - 0.9, -aa + 4], [ha, -aa + 6.4], [ha, ga + 3.4, 0.1], [ba, ga + 4, 0.1], [ba, -0.4]], $);
if (Y < 2) {
var ia = ba * 0.655, ja = -8.2, ka = Y === 0 ? 48 : 24;
t(_, [[ia, -aa + 9], [ia, ja - 17], [ia - 0.7, ja - 12.5], [ia - 2.6, ja - 8.4], [ia - 6, ja - 4.8], [ia - 10.6, ja - 2], [ia * 0.45, ja - 0.4, -0.25], [ia * 0.43, ja + 1.7, 0.1], [ia * 0.4, ja + 2.2, 0.2], [0.01, ja + 2.2], [0.01, ja - 1.6], [ia * 0.6, ja - 3.6], [ia - 8, ja - 6.4], [ia - 4.4, ja - 10], [ia - 2.4, ja - 15], [ia - 2.2, -aa + 9]], ka);
}
return { corpo: Z, sino: _ };
}
function J(W, X, Y, Z, _, $) {
var aa = f(), ba, ca = [-X[2], 0, X[0]]; W.luz = true;
var da = Z.map(function (ea) { var fa = [], ga, ha, ia, ja; for (ba = 0; ba < _; ba++) { ga = b * ba / _; ha = Math.cos(ga) * ea[1]; ia = Math.sin(ga) * ea[1]; ja = ea[0]; if ($ && ea[3]) ja -= ea[3] * ($ - Math.sqrt(Math.max(1, $ * $ - ha * ha))); fa.push([Y[0] + X[0] * ja + ca[0] * ha, Y[1] + ia, Y[2] + X[2] * ja + ca[2] * ha, ea[2] || 0]); } return fa; });
aa.loft(W, da, { volta: true });
}
function K(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = X.Bruta(), $ = W.alt, aa = W.borda / 2, ba = W.boca / 2, ca = W.ext / 2, da = W.d / 2, ea = Y === 0 ? 40 : Y === 1 ? 20 : 12, fa = W.ys, ga = ca + W.saliencia, ha = s(Z), ia = Y === 0 ? 64 : 24, ja = 7.9;
var ka = x(false, aa, ia, null, 4.5), la = x(false, ca, ia, null, 4), ma = x(false, ba, ia, null, 2.6);
X.abrir(Z);
var na = ha.anel(ka(0.5), 0, 0.25), oa = [na].concat(Y < 2 ? [ha.anel(ka(0), -0.6, 0.15), ha.anel(ka(0), -ja + 0.6), ha.anel(ka(0.6), -ja, -0.05)] : [ha.anel(ka(0), -ja)], [ha.anel(la(-0.2), -ja, -0.35), ha.anel(la(0), -ja - 1, -0.25), ha.anel(la(0), -$ + 1.8)], Y < 2 ? [ha.anel(la(0.5), -$ + 0.5)] : [], [ha.anel(la(1.8), -$)]);
ha.tampo(ha.volta(oa), -$, false);
var pa = ha.anel(ma(-0.3), 0, 0.2); ha.faixa(na, pa, true);
var qa = ha.volta([pa, ha.anel(ma(0), -0.3), ha.anel(ma(0), -4.9, -0.25), ha.anel(la(2.6), -4.9, 0.2), ha.anel(la(2.9), -5.3), ha.anel(la(2.9), -$ + 4, -0.2), ha.anel(la(4.4), -$ + 2.4, -0.25)], true); ha.tampo(qa, -$ + 2.4, true); X.fechar(Z);
var ra = ga - ca;
J(_, [1, 0, 0], [ca, fa, 0], Y === 2 ? [[ra, da], [-1, da + 1.6], [-1, da - 2.2], [ra, da - 2.2]]
: [[ra, da - 1.1, 0.25], [ra - 2.6, da - 0.1, 0.05], [ra * 0.36, da + 0.5], [ra * 0.2, da + 1.1, -0.1], [ra * 0.08, da + 2.4, -0.2], [-0.6, da + 3.8, -0.25], [-2.4, da + 0.6], [-2.4, da - 2.2, -0.4], [ra * 0.4, da - 2.2, -0.2], [ra, da - 2.2, 0.1]], ea, 0);
if (Y < 2) {
var sa = -$ + 4.4, ta = fa - sa, ua = Math.min(da - 0.4, ta - 0.3), va = ca - 3.4, wa = [], xa = [], ya, za, Aa = Y === 0 ? 6 : 3;
function an(Ba, Ca) { var Da = [], Ea, Fa; for (Ea = 0; Ea < ea; Ea++) { Fa = b * Ea / ea; var Ga = ta + Ca * Math.sin(Fa); Da.push([va - Ga * Math.sin(Ba), sa + Ga * Math.cos(Ba), Ca * Math.cos(Fa)]); } return Da; }
for (ya = 0; ya <= Aa; ya++) { za = c / 2 * ya / Aa; wa.push(an(za, ua)); xa.push(an(za, ua - 2)); }
X.loft(_, wa.concat(xa.reverse()), { volta: true });
}
return { corpo: Z, saida: _ };
}
function L(W, X, Y, Z) { var _ = [], $, aa; for ($ = 0; $ <= Z; $++) { aa = -c / 2 + c * $ / Z; _.push([W + (X - W) * Math.cos(aa), Y * Math.sin(aa)]); } return _; }
function M(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = X.Bruta(), $ = W.boca / 2, aa = $ + 2.2, ba = -(W.aba + 0.2), ca = -W.colar, da = -W.corpo, ea = W.x, fa = -W.alt + W.bolsa, ga = W.d / 2, ha = Y === 0 ? 48 : Y === 1 ? 32 : 24, ia = Y === 0 ? 18 : Y === 1 ? 10 : 6, ja = s(Z), ka = -14, la;
X.abrir(Z);
function ma(Ma, Na, Oa, Pa) { var Qa = aa - 1 - Na + (22 - (aa - 1)) * Ma, Ra = 50 - Na - 27 * Ma - Math.max(0, Ma - 0.84) * 44; return ja.anel(L(ka + Na, Qa, Ra, ia), Oa, Pa); }
var na = ja.anel(o(aa, ha), ba, 0.1), oa = ja.anel(o(aa, ha), ca + 0.6), pa = ja.anel(o(aa - 0.6, ha), ca); ja.volta([na, oa, pa]);
var qa = ma(0, 0, ca, -0.3), ra = da - ca; ja.regiao(pa, [qa], false, "ab" + Y);
var sa = [qa]; [[0.04, 0.04], [0.5, 0.52], [0.86, 0.9]].forEach(function (Ma) { if (Y < 2 || Ma[0] === 0.5) sa.push(ma(Ma[0], 0, ca + ra * Ma[1])); }); sa.push(ma(0.96, 0.4, da + 1.6), ma(1, 3, da)); ja.tampo(ja.volta(sa), da, false);
var ta = ja.anel(o($, ha), ba, 0.1), ua = ja.anel(o($, ha), ca + 2.4, -0.3); ja.faixa(na, ta, true); ja.faixa(ta, ua, true);
var va = ma(0, 2.2, ca + 2.4, 0.1); ja.regiao(ua, [va], true, "ac" + Y); var wa = [va]; if (Y < 2) wa.push(ma(0.5, 2.2, ca + ra * 0.52)); wa.push(ma(0.9, 2.2, da + 5), ma(0.98, 5, da + 2.4, -0.2)); ja.tampo(ja.volta(wa, true), da + 2.4, true); X.fechar(Z);
if (Y === 0) v(Z, [[-34, -13], [-30, -17], [-11, -17], [-7, -13], [-7, 13], [-11, 17], [-30, 17], [-34, 13]], ca + 1, ca + 13, 1.6);
var xa = -45, ya = Math.min(19.6, -ea - 16), za = ga + 0.9, Aa = ga - 1.6, Ba, Ca = Y === 0 ? 7 : Y === 1 ? 4 : 2, Da = Y === 0 ? 32 : Y === 1 ? 18 : 10, Ea = [[ka + 2, xa, 0], [ea + ya, xa, 0]];
xa = -Math.min(45, W.alt - W.bolsa - ya - 1.5); Ea = [[ka + 2, xa, 0]];
for (Ba = 0; Ba <= Ca; Ba++) { var Fa = c / 2 * Ba / Ca; Ea.push([ea + ya - ya * Math.sin(Fa), xa - ya + ya * Math.cos(Fa), Fa]); }
Ea.push([ea, fa + 1.2, c / 2]);
function Ga(Ma, Na, Oa, Pa) { var Qa = [], Ra, Sa; for (Ra = 0; Ra < Da; Ra++) { Sa = b * Ra / Da; var Ta = Math.sin(Sa) * Na; Qa.push([Ma[0] - Math.sin(Ma[2]) * Ta, Ma[1] + Math.cos(Ma[2]) * Ta - (Pa || 0), Math.cos(Sa) * Na, Oa || 0]); } return Qa; }
var Ha = [ea, 0, c / 2], Ia = [], Ja = [], Ka = -W.alt; _.luz = true;
if (Y === 0) Ia.push(Ga([ka + 1, xa, 0], za + 2.6, -0.1), Ga([ka - 2.4, xa, 0], za + 2.6, 0.15), Ga([ka - 3, xa, 0], za, -0.3));
Ea.forEach(function (Ma, Na) { if (!(Y === 0 && Na === 0)) Ia.push(Ga(Ma, za)); Ja.push(Ga(Ma, Aa)); });
function La(Ma, Na, Oa) { return Ga([Ha[0], Ma, Ha[2]], Na, Oa); }
if (Y < 2) Ia.push(La(fa + 1, za, -0.3), La(fa + 0.7, ga + 2.5, 0.2), La(fa - 0.8, ga + 2.5, 0.1), La(fa - 1.1, ga + 2.2, -0.15), La(Ka + 0.5, ga + 2.2), La(Ka, ga + 1.7, 0.2)); else Ia.push(La(fa, ga + 2.2), La(Ka, ga + 2.2));
Ja = [La(Ka, ga + 0.4, 0.2), La(fa, ga, -0.4), La(fa, Aa, -0.3)].concat(Ja.reverse());
X.loft(_, Ia.concat(Ja), { volta: true });
return { corpo: Z, curva: _ };
}
function N(W) {
var X = f(), Y = W.nivel || 0, Z = W.diam / 101.6, _ = W.diam / 2, $ = _ + 3, aa = W.alt, ba = -aa * 0.458, ca = ba - 9 * Math.min(1.2, Z), da = _ * 0.921, ea = Y === 0 ? 54 : Y === 1 ? 32 : 16, fa = X.Bruta(), ga = X.Bruta(), ha = X.Bruta(), ia = X.Bruta();
if (W.saida.y + W.d1 / 2 + 8 > ca) ca = Math.min(ba - 5, W.saida.y + W.d1 / 2 + 8);
var ja = -(W.topo || 0);
t(fa, Y === 2 ? [[_, ja], [$, ja], [$, ca], [da, ca], [da, -aa], [0.01, -aa], [0.01, -aa + 3], [da - 3, -aa + 3], [da - 3, ca], [_, ba]]
: [[_ + 0.3, ja, 0.2], [$ - 0.4, ja, 0.2], [$, ja - 0.4, 0.1], [$, ca + 5.4], [$ + 0.6, ca + 4.9, 0.25], [$ + 0.6, ca + 0.8], [$, ca + 0.1, -0.05], [da + 1.4, ca, -0.35], [da, ca - 1.4, -0.3], [da, -aa + 4.4], [da - 1.2, -aa + 1.3], [da - 4.2, -aa], [0.01, -aa], [0.01, -aa + 3], [da - 5.6, -aa + 3, -0.2], [da - 3, -aa + 5.6], [da - 3, ca, -0.1], [_ - 0.4, ba - 0.6, 0.1], [_, ba + 1], [_, ja - 0.3]], ea);
var ka = W.saida, la = ka.r - da, ma = W.d1 / 2, na = Y === 0 ? 40 : Y === 1 ? 22 : 12, oa = Math.min(1.25, Z), pa = Math.min(ma + 7, aa + ka.y), qa = [ka.eixo[0], 0, ka.eixo[2]], ra = [qa[0] * da, ka.y, qa[2] * da];
J(ga, qa, ra, Y === 2 ? [[la, ma + 2.6], [la - 18, pa], [la - 20, ma + 2.8], [-2, ma + 2.8, 0, 1], [-2, ma - 1, 0, 1], [la, ma]]
: [[la, ma + 1.2, 0.3], [la - 0.6, ma + 2.4, 0.15], [la - 4.2, ma + 2.8, -0.05], [la - 5, pa - 0.6, 0.15], [la - 6.4, pa], [la - 17, pa], [la - 18.4, pa - 0.6, 0.1], [la - 19.2, ma + 2.9, -0.2], [la * 0.4, ma + 3.1], [0.4, ma + 4.2 * oa, -0.15, 1], [-1.4, ma + 4.4 * oa, -0.2, 1], [-2.6, ma + 3, 0, 1], [-2.6, ma - 1.6, -0.6, 1], [la * 0.3, ma - 1.6, -0.5], [la * 0.3 + 0.6, ma, -0.3], [la - 18, ma, -0.2], [la - 17, pa - 2.4, -0.4], [la - 6.8, pa - 2.4, -0.4], [la - 5.6, ma, -0.05], [la - 0.8, ma + 0.3, 0.2]], na, da);
var sa = W.d2 / 2, ta = Y === 0 ? 28 : Y === 1 ? 16 : 8;
W.entradas.forEach(function (Sa) {
var Ta = Sa.r - $, Ua = [Sa.eixo[0], 0, Sa.eixo[2]], Va = [Ua[0] * $, Sa.y, Ua[2] * $];
J(ha, Ua, Va, Y === 2 ? [[Ta, sa + 2.2], [-3, sa + 2.8, 0, 1], [-3, sa, 0, 1], [Ta, sa]]
: [[Ta, sa + 1.7, 0.3], [Ta - 0.6, sa + 2.3, 0.1], [Ta * 0.4, sa + 2.5], [Ta * 0.14, sa + 3.4, -0.1, 0.8], [-0.5, sa + 5.4, -0.2, 1], [-2.4, sa + 2.4, 0, 1], [-2.4, sa - 0.4, -0.3, 1], [0.2, sa - 0.4, -0.35, 1], [Ta * 0.5, sa, -0.1], [Ta, sa + 0.3, 0.25]], ta, $);
if (Y < 2) u(ha, [[0.01, 0.5, -0.1], [sa * 0.62, 0.5, -0.12], [sa - 0.6, 0.5, -0.25], [0.01, -1]], Y ? 8 : 12, Va, Ua);
});
if (Y === 0) {
var ua = -9.2 * Z, va = 9.6 * Z, wa = da - 4.4, xa = -aa + 3, ya = ba + 4, za = s(ia), Aa, Ba = Math.sqrt(da * da - ua * ua) - 3.2; w(ia, [[ua - 1.3, -Ba], [ua + 1.3, -Ba], [ua + 1.3, Ba], [ua - 1.3, Ba]], xa - 0.5, xa + 65 * Math.min(1, Z));
function planta(Sa) { var Ta = [], Ua = Math.acos((va - Sa) / (wa - Sa)), Va; for (Va = 0; Va <= 18; Va++) { Ca = Ua + (b - 2 * Ua) * Va / 18; Ta.push([(wa - Sa) * Math.cos(Ca), (wa - Sa) * Math.sin(Ca)]); } return Ta; } var Ca;
var Da = function (Sa) { return Sa > va - 4 ? xa + 10 : ba - 14 * Z; }, Ea = function (Sa) { return ya - 0.05 * (Sa + wa); };
X.abrir(ia); var Fa = za.anel(planta(1.2), Ea, 0.1), Ga = za.anel(planta(0), function (Sa) { return Ea(Sa) - 1.2; }), Ha = za.anel(planta(0), function (Sa) { return Da(Sa); }), Ia = za.anel(planta(2.6), function (Sa) { return Da(Sa + 2.6); }), Ja = za.anel(planta(2.6), function (Sa) { return Ea(Sa) - 2.6; });
za.regiao(Fa, [], true); za.volta([Fa, Ga, Ha]); za.faixa(Ha, Ia); za.faixa(Ia, Ja); za.regiao(Ja, [], false); X.fechar(ia);
var Ka = [], La = -26 * Z, Ma = -6 * Z, Na, Oa; for (Aa = 0; Aa <= 8; Aa++) { Oa = c * Aa / 8; Na = [(La + Ma) / 2 - (Ma - La) / 2 * Math.cos(Oa) * (1 - 0.12 * Math.sin(Oa)), ya + 15 * Math.pow(Math.sin(Oa), 0.6), 0]; var Pa = -Math.cos(Oa), Qa = Math.sin(Oa), Ra = []; [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (Sa) { Ra.push([Na[0] + Pa * 1.3 * Sa[0], Na[1] - 0.8 + Qa * 1.3 * Sa[0], Sa[1] * 6]); }); Ka.push(Ra); }
X.loft(ia, Ka);
} else w(ia, [[-9.2 * Z - 1.3, -_ * 0.6], [-9.2 * Z + 1.3, -_ * 0.6], [-9.2 * Z + 1.3, _ * 0.6], [-9.2 * Z - 1.3, _ * 0.6]], -aa + 2.5, -aa + 68 * Math.min(1, Z));
return { corpo: fa, saida: ga, entradas: ha, sifao: ia };
}
function O(W, X, Y) {
var Z = [], _, $, aa = [[-X, -X, 6, 6], [-X, -W, 12.5, 12.5], [-W, -X, 5, 5]], ba, ca;
function da(fa, ga, ha, ia) { for (var ja = 0; ja <= ia; ja++) { var ka = ja / ia; Z.push([fa[0] * (1 - ka) * (1 - ka) + 2 * ga[0] * ka * (1 - ka) + ha[0] * ka * ka, fa[1] * (1 - ka) * (1 - ka) + 2 * ga[1] * ka * (1 - ka) + ha[1] * ka * ka]); } }
function ea(fa) { return [-W * Math.sin(fa), -W * Math.cos(fa)]; }
ba = 12.5 / W; ca = c / 2 - 5.5 / W;
da([-X - 6, -X], aa[0], [-X, -X - 6], Y); da([-X, -W + 12.5], [-X - 0.4, -W + 0.8], ea(ba), Y + 1);
for (_ = 1; _ < 2 * Y; _++) { $ = ba + (ca - ba) * _ / (2 * Y); Z.push(ea($)); }
da(ea(ca), [-W + 0.4, -X - 0.2], [-W + 5, -X], Y); return Z;
}
function P(W) {
var X = f(), Y = W.nivel || 0, Z = W.diam / 91, _ = W.diam / 2, $ = Y === 0 ? 56 : Y === 1 ? 28 : 14, aa = X.Bruta(), ba = X.Bruta(), ca = X.Bruta(), da = W.alt, ea = 15.6, fa = -1.4, ga = -7.6 , ha = s(ba), ia = 41 * Z, ja = [], ka;
t(aa, Y === 2 ? [[ia, 0], [_, 0], [_ - 2.8, -10.6], [ia - 1, -10.6], [ia - 1, -ea], [ia - 3, -ea]] : [[ia + 0.2, -0.3, 0.1], [_ - 0.8, 0, 0.35], [_, -0.8, 0.3], [_ - 1.4, -9.8], [_ - 2, -10.6, -0.1], [ia + 0.4, -10.8, -0.3], [ia - 0.6, -ea + 0.8], [ia - 1.4, -ea], [ia - 6, -ea], [ia - 6, -ea + 1.6], [ia - 1.6, -ea + 1.6], [ia, -6]], $);
if (Y < 2) for (ka = 0; ka < 8; ka++) { var la = b * ka / 8, ma = Math.cos(la), na = Math.sin(la); w(aa, [[-1, -1.9], [1, -2.5], [1, 2.5], [-1, 1.9]].map(function (Ka) { var La = ia - 1.3 + Ka[0] * 1.9; return [La * ma - Ka[1] * na, La * na + Ka[1] * ma]; }), -2, -0.2); }
X.abrir(ba);
var oa = O(ia - 4.5, 1.5, Y === 0 ? 5 : Y === 1 ? 3 : 1);
function pa(Ka, La) { return Ka.map(function (Ma) { var Na = [1, 0, -1, 0][La], Oa = [0, 1, 0, -1][La]; return [Ma[0] * Na - Ma[1] * Oa, Ma[0] * Oa + Ma[1] * Na]; }); }
function qa(Ka, La) { var Ma = [0, 0]; Ka.forEach(function (Na) { Ma[0] += Na[0] / Ka.length; Ma[1] += Na[1] / Ka.length; }); return Ka.map(function (Na) { var Oa = Na[0] - Ma[0], Pa = Na[1] - Ma[1], Qa = Math.sqrt(Oa * Oa + Pa * Pa); return [Ma[0] + Oa * (1 - La / Qa), Ma[1] + Pa * (1 - La / Qa)]; }); }
var ra = ha.anel(o(ia, $), fa, 0.1), sa = [], ta;
for (ta = 0; ta < 4; ta++) { var ua = pa(oa, ta), va = ha.anel(ua, fa, 0.35), wa = ha.volta([va, ha.anel(qa(ua, 0.5), fa - 0.6), ha.anel(qa(ua, 0.9), ga + 0.8), ha.anel(qa(ua, 1.5), ga, -0.15)], true); ja.push(va); sa.push([wa, qa(ua, 1.5)]); }
var xa = [];
sa.forEach(function (Ka, La) {
var Ma = [];
if (La > 1 && Y < 2) [[1.5, 0.75], [0.5, 1.75], [1.5, 1.75], [2.5, 1.75], [0.5, 2.75], [1.5, 2.75], [2.5, 2.75], [0.5, 3.75], [1.5, 3.75], [0.5, 4.75]].forEach(function (Na) {
var Oa = (La === 2 ? 1 : -1) * (Na[0] * 6.2 + 1.9) * Z, Pa = Na[1] * 6.2 * Z, Qa = 2.4 * Z, Ra = [[Oa - Qa, Pa - Qa], [Oa + Qa, Pa - Qa], [Oa + Qa, Pa + Qa], [Oa - Qa, Pa + Qa]];
if (!Ra.every(function (Ua) { return Q(Ka[1], Ua, 0.5); })) return;
var Sa = ha.anel(Ra, ga, 0.2), Ta = ha.anel(Ra, ga - 1.6); ha.faixa(Sa, Ta, true); Ma.push(Sa); xa.push(Ta);
});
if (Ma.length) ha.regiao(Ka[0], Ma, true, "ae" + La + Y + "|" + (Z > 1.2 ? 2 : 1)); else ha.regiao(Ka[0], [], true, "ae" + La + Y);
});
ha.regiao(ra, ja, true, "at" + Y); var ya = ha.volta([ra, ha.anel(o(ia, $), ga - 1.6)]); ha.regiao(ya, xa, false, "ab" + Y + xa.length); X.fechar(ba);
if (Y < 2) { var za = []; for (ta = 0; ta < 24; ta++) { var Aa = b * ta / 24; za.push([18 * Math.cos(Aa) * Z, (-17 + 16.5 * Math.sin(Aa)) * Z]); } v(ba, za, ga - 0.5, ga + 3, 1.4); }
t(ba, [[ia - 2.2, ga - 1], [ia - 0.1, ga - 1], [ia - 0.1, -ea + 0.4], [ia - 2.2, -ea + 0.4]], $);
var Ba = 13 * Z, Ca = W.larg / 2, Da = Y === 0 ? 40 : Y === 1 ? 20 : 12, Ea = Math.min(1, Z); function Fa(Ka, La, Ma, Na) { var Oa = [], Pa; for (Pa = 0; Pa < Da; Pa++) { var Qa = b * Pa / Da, Ra = Math.cos(Qa), Sa = Math.sin(Qa); Oa.push([La * (Ra < 0 ? -1 : 1) * Math.pow(Math.abs(Ra), 0.62), Ka, Ba + Ma * (Sa < 0 ? -1 : 1) * Math.pow(Math.abs(Sa), 0.62), Na || 0]); } return Oa; }
var Ga = 34.5 * Ea, Ha = 14.7; if (Ga > ia - 6) Ga = ia - 6; ca.luz = true;
var Ia = [[ga - 1.2, Ga, Ha, 0], [-29.4, Ga, Ha, 0], [-30.4, Ga - 0.6, Ha - 0.6, 0.3], [-33, Ga - 2.4, Ha - 2.8, 0], [-38, Ga - 6.2, Ha - 7, 0], [-44, Ca + 1, Ha - 10, 0], [-52, Ca, 3, 0], [-da, Ca, 1.75, 0.25]];
var Ja = Ia.map(function (Ka) { return [Ka[0], Ka[1] - 1.5, Math.max(0.8, Ka[2] - 1.5), -0.3]; }).reverse(); if (Y === 2) { Ia = [Ia[0], Ia[1], Ia[5], Ia[7]]; Ja = [Ja[0], Ja[2], Ja[6], Ja[7]]; }
X.loft(ca, Ia.concat(Ja).map(function (Ka) { return Fa(Ka[0], Ka[1], Ka[2], Ka[3]); }), { volta: true });
return { aro: aa, placa: ba, bico: ca };
}
function Q(W, X, Y) { var Z, _ = p(W) > 0 ? 1 : -1; for (Z = 0; Z < W.length; Z++) { var $ = W[Z], aa = W[(Z + 1) % W.length], ba = aa[0] - $[0], ca = aa[1] - $[1], da = Math.sqrt(ba * ba + ca * ca); if (da < 1e-9) continue; if (_ * (ba * (X[1] - $[1]) - ca * (X[0] - $[0])) / da < Y) return false; } return true; }
function R(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = X.Bruta(), $ = Y === 0 ? 72 : Y === 1 ? 36 : 18, aa = W.bolsa / 2, ba = aa + 2.3, ca = W.ext / 2, da = W.aba / 2, ea = W.acima, fa = -(W.ct - W.acima), ga, ha, ia = ba + (da - ba) * 0.24;
t(Z, Y === 2 ? [[aa, ea], [ba, ea], [ba, 4], [da, ea - 8.4], [da, ea - 10], [ba, 0], [ca, 0], [ca, fa], [ca - 2.2, fa], [ca - 2.2, 0], [aa, 4]]
: [[aa + 0.3, ea, 0.2], [ba - 0.4, ea, 0.25], [ba, ea - 0.4, 0.1], [ba, 5.4, -0.3], [ba + 1, 4.8, -0.2], [ba + 5, 4.8 + (ea - 19) * 5 / (ia - ba) * 0.8], [ia, ea - 14.2, 0.1], [ia + 12, ea - 14.2 + 5.8 * 12 / (da - 0.8 - ia)], [da - 0.8, ea - 8.4, 0.05], [da, ea - 8.9, 0.25], [da, ea - 10], [ia, ea - 16.2], [ba + 1, 0.4], [ca, 0, -0.2], [ca, fa + 0.5], [ca - 0.5, fa], [ca - 2.2, fa], [ca - 2.2, -4.2, -0.1], [ca - 5, -4, 0], [ca - 5, 6.6, 0.1], [ca - 4.6, 7, 0.25], [aa, 7.2, -0.2], [aa, ea - 0.3]], $);
if (Y < 2) {
for (ga = 0; ga < 8; ga++) {
var ja = b * ga / 8, ka = Math.cos(ja), la = Math.sin(ja), ma = ba + 13; w(Z, [[ma - 1, -5], [ma + 1, -5], [ma + 1, 5], [ma - 1, 5]].map(function (ra) { return [ra[0] * ka - ra[1] * la, ra[0] * la + ra[1] * ka]; }), ea - 14.5, ea - 11.6);
}
if (Y === 0) for (ga = 0; ga < 4; ga++) for (ha = 0; ha < 13; ha++) {
var na = c / 4 + ga * c / 2 + (ha - 6) * 0.052, oa = Math.cos(na), pa = Math.sin(na); w(Z, [[ba - 0.4, -0.7], [ba + 0.9, -0.5], [ba + 0.9, 0.5], [ba - 0.4, 0.7]].map(function (ra) { return [ra[0] * oa - ra[1] * pa, ra[0] * pa + ra[1] * oa]; }), 4.6, ea - 7);
}
var qa = [[ca - 3, 5, 4.2], [ca - 6.5, 2.4, 4], [ca - 11, -6, 3.2], [ca - 17, -10.6, 2.8], [ca * 0.4, -11.6, 3.8], [ca * 0.2, -11.8, 6]];
for (ga = 0; ga < 6; ga++) { ja = b * ga / 6 + c / 6; ka = Math.cos(ja); la = Math.sin(ja); X.loft(_, qa.map(function (ra, sa) { var ta = qa[Math.max(0, sa - 1)], ua = qa[Math.min(5, sa + 1)], va = ua[0] - ta[0], wa = ua[1] - ta[1], xa = Math.sqrt(va * va + wa * wa), ya = -wa / xa, za = va / xa, Aa = 0.9; if (za > 0) { ya = -ya; za = -za; } return [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(function (Ba) { var Ca = ra[0] + ya * Aa * Ba[0], Da = ra[1] + za * Aa * Ba[0], Ea = ra[2] * Ba[1]; return [Ca * ka - Ea * la, Da, Ca * la + Ea * ka]; }); })); }
t(_, [[ca * 0.3, -11, 0.2], [ca * 0.3, -12.8], [0.01, -12.8], [0.01, -8.4], [1.8, -8.4, 0.2], [1.9, -10.8, -0.3]], Y === 0 ? 24 : 12);
} else t(_, [[ca * 0.3, -11], [ca * 0.3, -12.8], [0.01, -12.8], [0.01, -11]], 8);
return { corpo: Z, cruz: _ };
}
function S(W) {
var X = f(), Y = W.nivel || 0, Z = X.Bruta(), _ = X.Bruta(), $ = Y === 0 ? 64 : Y === 1 ? 32 : 16, aa = W.diam / 2, ba = W.alt, ca = W.h2, da = aa + 3.4, ea;
t(Z, Y === 2 ? [[aa, 0], [da, 0], [da, ba], [aa, ba], [aa, ca + 1.2], [aa - 2.4, ca + 1.2], [aa - 2.4, ca - 1.2], [aa, ca - 1.2]]
: [[aa + 0.4, 0], [da, 0], [da, ba - 0.7], [da - 0.7, ba, 0.25], [aa + 0.5, ba, 0.25], [aa, ba - 0.5, 0.1], [aa, ca + 1.3, -0.3], [aa - 2, ca + 1.3, 0.2], [aa - 2.4, ca + 0.9, 0.2], [aa - 2.4, ca - 1.1], [aa, ca - 1.3, -0.3], [aa, 0.4]], $);
for (ea = 0; ea < 4; ea++) {
var fa = b * ea / 4 + c / 4, ga = Math.cos(fa), ha = Math.sin(fa), ia = function (ya) { return ya.map(function (za) { return [za[0] * ga - za[1] * ha, za[0] * ha + za[1] * ga]; }); };
var ja = s(_), ka = [[Math.sqrt(da * da - 484) - 0.8, 22], [Math.sqrt(da * da - 484) + 3.4, 15.4], [da + 2.6, 10.4], [da + 6.4, 7], [da + 10, 5.6], [da + 13.6, 5.4], [da + 16.6, 4.2], [aa + 22, 1.7]]; if (Y === 2) ka = [ka[0], ka[3], ka[7]];
var la = ka.map(function (ya) { return [ya[0], -ya[1]]; }).concat(ka.slice().reverse()); la = q(la); X.abrir(_);
function sobe(ya, za) { var Aa = Math.max(0, 1 - (Math.sqrt(ya * ya + za * za) - da) / 8); return 2.9 + 5.5 * Aa * Aa; }
var ma = ja.anel(ia(la), sobe, 0.15), na = ja.anel(ia(la), 0), oa = [], pa = []; ja.faixa(ma, na);
if (Y < 2) { var qa = ia(o(1.7, 8).map(function (ya) { return [ya[0] + aa + 17.6, ya[1]]; })), ra = ja.anel(qa, 2.9), sa = ja.anel(qa, 0); ja.faixa(ra, sa, true); oa.push(ra); pa.push(sa); }
ja.regiao(ma, oa, true); ja.regiao(na, pa, false); X.fechar(_);
if (Y < 2) {
var ta = W.diam > 120 ? 24.4 : 14.5, ua = [], va = Y === 0 ? 10 : 5, wa; for (wa = 0; wa <= va; wa++) { var xa = fa + c / 4 + (wa / va - 0.5) * 1.08; ua.push([[da - 0.5, ta - 1.1], [da + 1.9, ta - 1.1], [da + 1.9, ta + 1.1], [da - 0.5, ta + 2.1]].map(function (ya) { return [ya[0] * Math.cos(xa), ya[1], ya[0] * Math.sin(xa)]; })); } X.loft(Z, ua); }
}
return { corpo: Z, orelhas: _ };
}
function T(W) {
var X = f().Bruta(), Y = W.nivel || 0, Z = Y === 0 ? 72 : Y === 1 ? 32 : 16, _ = W.ext / 2, $ = W.parede, aa = W.alt;
t(X, Y === 2 ? [[_ - $, 0], [_, 0], [_, aa], [_ - $, aa]] : [[_ - $ + 0.2, 0], [_ - 0.2, 0], [_, 0.3], [_, aa - 0.3], [_ - 0.3, aa, 0.25], [_ - $ + 0.3, aa, 0.25], [_ - $, aa - 0.4, 0.05], [_ - $, 0.3]], Z); return { corpo: X };
}
function U(W) {
var X = f().Bruta(), Y = W.nivel || 0, Z = Y === 0 ? 72 : Y === 1 ? 32 : 16, _ = W.diam / 2, $ = W.d1 / 2, aa = W.alt, ba = aa - W.h1;
t(X, Y === 2 ? [[_ - 2.6, 0], [_, 0], [_, ba], [$ + 2.4, ba], [$ + 2.4, aa], [$, aa], [$, ba - 2.6], [_ - 2.6, ba - 2.6]]
: [[_ - 2.2, 0], [_ - 0.4, 0], [_, 0.4], [_, ba - 0.8, 0.05], [_ - 0.8, ba, 0.2], [$ + 9, ba], [$ + 3.4, ba, -0.25], [$ + 2.5, ba + 0.8, -0.2], [$ + 2.4, aa - 0.6], [$ + 1.9, aa, 0.3], [$ + 0.4, aa, 0.3], [$, aa - 0.5, 0.1], [$, ba - 3.4, -0.3], [$ - 2, ba - 3.4, 0.2], [$ - 2, ba - 5.4], [$ + 2.4, ba - 5.4], [$ + 2.4, ba - 2.6], [_ - 3.4, ba - 2.6], [_ - 2.6, ba - 3.4], [_ - 2.6, 0.4]], Z); return { corpo: X };
}
var V = { grelha: C, portaGrelha: F, raloConico: H, raloCilindrico: I, raloQuadrado: K, raloArticulado: M, girafacil: N,
antiespuma: P, antiInfiltracao: R, luvaFixadores: S, prolongamento: T, adaptadorLinear: U, _f: { triangular: r, circulo: o, fendas: A, borda: x, ECOLOGICA: g, REDONDA: h, INOX: i, ABRE: m } };
a.HidRaloFoto = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
