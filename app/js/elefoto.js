/*RA:c232a4e691713b97e4f3842de916ec19:509f0cf44144a47353b30dc3d3732c9e*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d($, aa) { if (a[$]) return a[$]; if (typeof require === "function") { try { return require(aa); } catch (ba) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
function f() { return e().chapa; }
function g() { return d("EleFotoChao", "./elefotochao.js"); }
function h() { return d("EleFotoPadrao", "./elefotopadrao.js"); }
function i() { return d("EleFotoDin", "./elefotodin.js"); }
function j() { return d("EleFotoQuadro", "./elefotoquadro.js"); }
function k() { return d("EleFotoLum", "./elefotolum.js"); }
function l() { return d("EleFotoCaixa", "./elefotocaixa.js"); }
function m() { return d("EleFotoPlaca", "./elefotoplaca.js"); }
function n() { return d("EleFotoTerminal", "./elefototerminal.js"); }
function o() { return d("EleFotoModulo", "./elefotomodulo.js"); }
function p() { return d("EleFotoLuz", "./elefotoluz.js"); }
function q() { return d("EleFotoInfra", "./elefotoinfra.js"); }
function r() { return [g(), h(), i(), j(), k(), l(), m(), n(), o(), q(), p(), s()].filter(Boolean); }
function s() { return d("EleFotoEmenda", "./elefotoemenda.js"); }
function t($, aa) { var ba, ca; for (ba = 0; ba < $.v.length; ba++) { ca = $.v[ba]; $.v[ba] = [ca[0], (aa || 0) - ca[2], ca[1], ca[3] || 0]; } return $; }
function u($, aa, ba, ca) {
var da = $.length, ea = [], fa, ga, ha = [], ia = f().area($) > 0 ? $ : $.slice().reverse();
for (fa = 0; fa < da; fa++) { var ja = ia[fa], ka = ia[(fa + 1) % da], la = ka[0] - ja[0], ma = ka[1] - ja[1], na = Math.sqrt(la * la + ma * ma); ea.push({ p: [ja[0] - ma / na * aa, ja[1] + la / na * aa], u: [la / na, ma / na] }); }
for (fa = 0; fa < da; fa++) {
var oa = ea[(fa + da - 1) % da], pa = ea[fa], qa = oa.u[0] * pa.u[1] - oa.u[1] * pa.u[0], ra = ((pa.p[0] - oa.p[0]) * pa.u[1] - (pa.p[1] - oa.p[1]) * pa.u[0]) / qa, sa = [oa.p[0] + oa.u[0] * ra, oa.p[1] + oa.u[1] * ra];
var ta = Math.acos(Math.max(-1, Math.min(1, oa.u[0] * pa.u[0] + oa.u[1] * pa.u[1]))), ua = ba * Math.tan(ta / 2), va = [sa[0] - oa.u[0] * ua - oa.u[1] * ba, sa[1] - oa.u[1] * ua + oa.u[0] * ba], wa = Math.atan2(-oa.u[0], oa.u[1]);
for (ga = 0; ga <= ca; ga++) { var xa = wa + ta * ga / ca; ha.push([va[0] + ba * Math.cos(xa), va[1] + ba * Math.sin(xa)]); }
}
return ha;
}
function v($, aa) { return [[-$ / 2, -aa / 2], [$ / 2, -aa / 2], [$ / 2, aa / 2], [-$ / 2, aa / 2]]; }
var w = [[0, 2.6], [0.4, 3.6], [1.7, 5], [3.6, 6.2], [5.4, 6.85], [7.5, 7.15]], x = 9.5;
function y($, aa) {
var ba = aa / 2 - Math.abs($), ca, da; if (ba >= 7.5) { da = $ / (aa / 2 - 7.5); return x - (x - 7.15) * da * da; }
for (ca = 1; ca < w.length; ca++) if (ba <= w[ca][0]) { da = (ba - w[ca - 1][0]) / (w[ca][0] - w[ca - 1][0]); return w[ca - 1][1] + (w[ca][1] - w[ca - 1][1]) * da; }
return x;
}
function z($) {
var aa = e(), ba = aa.Bruta(), ca = f().Obra(ba), da = $.nivel || 0, ea = $.L / 2, fa = $.W / 2, ga = $.janelas, ha = 1.3, ia, ja;
function ka(Ca, Da) { return $.deitada ? [Da, -Ca] : [Ca, -Da]; }
function la(Ca, Da) { return $.deitada ? [-Da, Ca] : [Ca, -Da]; }
function ma(Ca) { Ca.sort(function (Da, Ea) { return Da - Ea; }); return Ca.filter(function (Da, Ea) { return !Ea || Da - Ca[Ea - 1] > 0.02; }); }
var na = [], oa = [], pa = da === 0 ? [0, 0.4, 1.7, 3.6, 5.4, 7.5] : da === 1 ? [0, 1.7, 7.5] : [0, 5.4], qa = da === 0 ? [0, 0.45, 1.6] : da === 1 ? [0, 1] : [0];
pa.forEach(function (Ca) { na.push(-ea + Ca, ea - Ca); }); qa.forEach(function (Ca) { oa.push(-fa + Ca, fa - Ca); });
ga.forEach(function (Ca) { na.push(Ca.t0 - ha, Ca.t1 + ha); oa.push(Ca.s0 - Ca.b0, Ca.s1 + Ca.b1); });
if (da === 0) [-0.62, -0.3, 0, 0.3, 0.62].forEach(function (Ca) { na.push(Ca * ea); }); else if (da === 1) na.push(0);
na = ma(na); oa = ma(oa);
function ra(Ca, Da) { var Ea = fa - Math.abs(Ca), Fa = 1.6, Ga = Ea < Fa ? Fa - Math.sqrt(Math.max(0, Fa * Fa - (Fa - Ea) * (Fa - Ea))) : 0, Ha = y(Da, $.L); return Math.max(Ha - Ga, Math.min(Ha, 1.8)); }
function sa(Ca, Da) { var Ea = ea - Math.abs(Da), Fa = 2.4; return da < 2 && Ea < Fa ? Ca * (1 - (Fa - Math.sqrt(Fa * Fa - (Fa - Ea) * (Fa - Ea))) / fa) : Ca; }
aa.abrir(ba); ba.luz = true;
var ta = na.map(function (Ca) { return oa.map(function (Da) { var Ea = ka(sa(Da, Ca), Ca); ba.v.push([Ea[0], ra(Da, Ca), Ea[1], 0]); return ba.v.length - 1; }); });
function ua(Ca, Da) { return ga.some(function (Ea) { return Ca > Ea.t0 - ha && Ca < Ea.t1 + ha && Da > Ea.s0 - Ea.b0 && Da < Ea.s1 + Ea.b1; }); }
function va(Ca, Da, Ea, Fa) { var Ga = ba.v[Ca], Ha = ba.v[Da], Ia = ba.v[Ea], Ja = (Ha[2] - Ga[2]) * (Ia[0] - Ga[0]) - (Ha[0] - Ga[0]) * (Ia[2] - Ga[2]); if ((Ja > 0) === Fa) aa.tri(ba, Ca, Da, Ea); else aa.tri(ba, Ca, Ea, Da); }
for (ia = 0; ia + 1 < na.length; ia++) for (ja = 0; ja + 1 < oa.length; ja++) if (!ua((na[ia] + na[ia + 1]) / 2, (oa[ja] + oa[ja + 1]) / 2)) { va(ta[ia][ja], ta[ia + 1][ja], ta[ia + 1][ja + 1], true); va(ta[ia][ja], ta[ia + 1][ja + 1], ta[ia][ja + 1], true); }
var wa = []; for (ja = 0; ja < oa.length; ja++) wa.push([oa[ja], na[0]]); for (ia = 1; ia < na.length; ia++) wa.push([oa[oa.length - 1], na[ia]]); for (ja = oa.length - 2; ja >= 0; ja--) wa.push([oa[ja], na[na.length - 1]]); for (ia = na.length - 2; ia > 0; ia--) wa.push([oa[0], na[ia]]);
function xa(Ca) { return function (Da, Ea) { var Fa = la(Da, Ea); return ra(Fa[0], Fa[1]) - Ca; }; }
var ya = wa.map(function (Ca) { return ka(sa(Ca[0], Ca[1]), Ca[1]); }); if (f().area(ya) < 0) { ya.reverse(); wa.reverse(); }
var za = ca.anel(ya, 0), Aa = ca.anel(ya, 0), Ba = []; wa.forEach(function (Ca, Da) { ba.v[za.i + Da][1] = ra(Ca[0], Ca[1]); }); ca.faixa(za, Aa);
ga.forEach(function (Ca) {
var Da = Ca.s0 - Ca.b0, Ea = Ca.s1 + Ca.b1, Fa = Ca.t0 - ha, Ga = Ca.t1 + ha, Ha = na.filter(function (Pa) { return Pa > Fa + 0.01 && Pa < Ga - 0.01; }), Ia = oa.filter(function (Pa) { return Pa > Da + 0.01 && Pa < Ea - 0.01; }), Ja = [[Da, Fa]];
Ia.forEach(function (Pa) { Ja.push([Pa, Fa]); }); Ja.push([Ea, Fa]); Ha.forEach(function (Pa) { Ja.push([Ea, Pa]); }); Ja.push([Ea, Ga]); Ia.slice().reverse().forEach(function (Pa) { Ja.push([Pa, Ga]); }); Ja.push([Da, Ga]); Ha.slice().reverse().forEach(function (Pa) { Ja.push([Da, Pa]); });
var Ka = Ja.map(function (Pa) { return ka(Pa[0], Pa[1]); }), La = Ja.map(function (Pa) { return ka(Math.max(Ca.s0, Math.min(Ca.s1, Pa[0])), Math.max(Ca.t0, Math.min(Ca.t1, Pa[1]))); });
if (f().area(Ka) < 0) { Ka.reverse(); La.reverse(); }
var Ma = ca.anel(Ka, xa(0)), Na = ca.anel(La, xa(1.1), 0.1), Oa = ca.anel(La, 0); ca.faixa(Ma, Na, true); ca.faixa(Na, Oa, true); Ba.push(Oa);
});
ca.regiao(Aa, Ba, false); aa.fechar(ba);
return ba;
}
var A = { u: 42, v: 22, frente: 9.6, fundo: 25.4 }, B = 22.37, C = 42.7, D = 46, E = 8.5;
var F = [[-20, 0], [-10.6, -9.6], [10.6, -9.6], [20, 0], [10.6, 9.6], [-10.6, 9.6]], G = 3.4, H = [[-9.5, 0], [9.5, 0], [0, 3]];
var I = [[[0, 0], [0.3, 0.13], [0.6, 0.5], [0.95, 1.7], [1.6, 5.6], [2, 7.4], [2.5, 8.2], [3.1, 8.5]], [[0, 0], [0.6, 0.5], [1.6, 5.6], [3.1, 8.5]], [[0, 0], [2.2, 8.5]]];
function J($, aa, ba, ca, da) { return $.anel(aa.map(function (ea) { return ba(ea[0], ea[1]); }), ca, da); }
function K($, aa, ba) {
var ca = e(), da = ba.modulo, ea = f().Obra(da), fa = $.nivel || 0, ga = A.frente, ha = fa === 0 ? 3 : 1, ia = ga - E, ja = $.furo / 2, ka = fa === 0 ? 16 : 8;
ca.abrir(da);
var la = function (ta) { return fa === 2 ? u(v(A.u, A.v), ta, 0.01, 1) : u(v(A.u, A.v), ta, Math.max(0.1, 1.3 - ta), ha); };
var ma = function (ta) { return fa === 2 ? u(F, ta, 0.6, 1) : u(F, ta, G, fa === 0 ? 3 : 1); };
var na = J(ea, la(0.5), aa, ga, 0.05), oa = [na, J(ea, la(0), aa, ga - 0.5), J(ea, la(0), aa, 0)];
if (fa < 2) { var pa = function (ta, ua) { return u(v(ta, ua), 0, 0.4, ha); }; oa.push(J(ea, pa(44.4, $.flange), aa, 0), J(ea, pa(44.4, $.flange), aa, -1.9), J(ea, pa(39, 21), aa, -1.9), J(ea, pa(39, 21), aa, -14.7)); }
ea.regiao(ea.volta(oa), [], false);
var qa = I[fa].map(function (ta, ua) { return J(ea, ma(ta[0]), aa, ga - ta[1], ua ? 0 : 0.05); }), ra = qa[qa.length - 1];
ea.regiao(na, [qa[0]], true, "ele-tom" + fa + ($.vertical ? "v" : "h")); qa.forEach(function (ta, ua) { if (ua) ea.faixa(qa[ua - 1], ta, true); });
var sa = [];
H.forEach(function (ta) {
function ua(Na) { return f().circulo(Na, ka).map(function (Oa) { return [Oa[0] + ta[0], Oa[1] + ta[1]]; }); }
if (fa === 2) { var va = ea; void va; var wa = f().Obra(ba.escuro); ca.abrir(ba.escuro); var xa = J(wa, f().circulo(ja, 5).map(function (Na) { return [Na[0] + ta[0], Na[1] + ta[1]]; }), aa, ia + 0.15), ya = J(wa, f().circulo(ja, 5).map(function (Na) { return [Na[0] + ta[0], Na[1] + ta[1]]; }), aa, ia - 0.2); wa.faixa(xa, ya); wa.regiao(xa, [], true); wa.regiao(ya, [], false); ca.fechar(ba.escuro); return; }
var za = J(ea, ua(ja + 0.7), aa, ia), Aa = J(ea, ua(ja), aa, ia - 0.45), Ba = J(ea, ua(ja), aa, ia - 8.5); sa.push(za); ea.faixa(za, Aa, true); ea.faixa(Aa, Ba, true); ea.regiao(Ba, [], true);
var Ca = f().Obra(ba.latao); ca.abrir(ba.latao);
if (fa === 0) {
var Da = f().circulo(1, ka).map(function (Na) { var Oa = ta[1] ? Na[1] : Na[0], Pa = ta[1] ? Na[0] : Na[1], Qa = 0.42 * ja * Pa * Math.pow(Math.abs(Pa), 0.4), Ra = 0.94 * ja * Oa; return ta[1] ? [Qa + ta[0], Ra + ta[1]] : [Ra + ta[0], Qa + ta[1]]; });
var Ea = J(Ca, ua(ja - 0.02), aa, ia - 0.9), Fa = J(Ca, ua(ja - 0.02), aa, ia - 1.3), Ga = J(Ca, Da, aa, ia - 3.4); Ca.faixa(Ea, Fa); Ca.faixa(Ea, Ga, true); Ca.faixa(Ga, Fa, true);
var Ha = f().Obra(ba.escuro), Ia = f().circulo(ja - 0.1, 8).map(function (Na) { return [Na[0] + ta[0], Na[1] + ta[1]]; }); ca.abrir(ba.escuro); var Ja = J(Ha, Ia, aa, ia - 5), Ka = J(Ha, Ia, aa, ia - 5.5); Ha.faixa(Ja, Ka); Ha.regiao(Ja, [], true); Ha.regiao(Ka, [], false); ca.fechar(ba.escuro);
} else { var La = J(Ca, ua(ja - 0.02), aa, ia - 2), Ma = J(Ca, ua(ja - 0.02), aa, ia - 2.6); Ca.faixa(La, Ma); Ca.regiao(La, [], true); Ca.regiao(Ma, [], false); }
ca.fechar(ba.latao);
});
ea.regiao(ra, sa, true, "ele-fun" + fa + ($.vertical ? "v" : "h") + (fa < 2 ? ja : "")); ca.fechar(da);
M($, aa, ba, fa, [[13.1, 14.2, -23.6], [0.8, 11.4, -21.4], [-13.1, 14.2, -23.6]], true);
}
function L($, aa, ba) {
var ca = e(), da = ba.modulo, ea = f().Obra(da), fa = $.nivel || 0, ga = A.u / 2, ha = A.v / 2 - 0.1, ia = $.esquema, ja = fa === 0 ? 2 : 1;
function ka(sa) { return 9.6 + 2.3 * sa / ga; }
function la(sa, ta, ua) { var va = fa === 2 ? v(2 * (ga - sa), 2 * (ha - ta)) : u(v(2 * (ga - sa), 2 * (ha - ta)), 0, 0.7, ja), wa = da.v.length, xa = J(ea, va, aa, 0); var ya = f().virado(va.map(function (Aa) { return aa(Aa[0], Aa[1]); })), za = va.slice(); if (f().area(va.map(function (Aa) { return aa(Aa[0], Aa[1]); })) < 0) za.reverse(); void ya; za.forEach(function (Aa, Ba) { da.v[wa + Ba][1] = ua === null ? 0.2 : ka(Aa[0]) - ua; }); return xa; }
ca.abrir(da);
var ma = fa === 0 ? [la(1.6, 1, 0), la(0.75, 0.45, 0.2), la(0.2, 0.1, 0.75), la(0, 0, 1.6), la(0.1, 0, null)] : fa === 1 ? [la(1.2, 0.7, 0), la(0, 0, 1.2), la(0.1, 0, null)] : [la(0, 0, 0), la(0, 0, null)];
ea.regiao(ma[0], [], true); ea.volta(ma); ea.regiao(ma[ma.length - 1], [], false); ca.fechar(da);
function na(sa, ta) {
var ua = da.v.length, va = sa.slice(), wa = sa.map(function (Ga) { return aa(Ga[0], Ga[1]); }); if (f().area(wa) < 0) va.reverse(); ca.abrir(da);
function xa(Ga, Ha) { va.forEach(function (Ia, Ja) { da.v[Ga.i + Ja][1] = ka(Ia[0]) + Ha; }); return Ga; }
var ya = xa(ea.anel(wa, 0, -0.06), 0.45), za = xa(ea.anel(wa, 0), -0.3), Aa = [], Ba = []; ea.faixa(ya, za);
if (ta) { var Ca = ta.slice(), Da = ta.map(function (Ga) { return aa(Ga[0], Ga[1]); }); if (f().area(Da) < 0) Ca.reverse(); va = Ca; var Ea = xa(ea.anel(Da, 0), 0.45), Fa = xa(ea.anel(Da, 0), -0.3); ea.faixa(Ea, Fa, true); Aa.push(Ea); Ba.push(Fa); }
ea.regiao(ya, Aa, true); ea.regiao(za, Ba, false); ca.fechar(da); void ua;
}
function oa(sa, ta) { return sa.map(function (ua) { return [ua[0] + ta, ua[1]]; }); }
if (fa < 2) {
var pa = fa === 0 ? u(v(2, 8.6), 0, 0.95, 2) : v(2, 8.6);
if (ia === 1 || ia === 4) na(oa(pa, 13.3)); else if (ia === 2 || ia === 3) { na(oa(pa, 13.3)); na(oa(pa, -13.3)); }
else if (ia === 5) {
na(oa(v(3.5, 0.7), 14.3)); var qa = fa === 0 ? 12 : 8, ra = function (sa, ta) { return f().circulo(1, qa).map(function (ua) { return [ua[0] * sa - 12.2, ua[1] * ta]; }); }; na(ra(1.95, 1.3), ra(1.45, 0.8));
}
}
M($, aa, ba, fa, ia === 3 || ia === 5 ? [[4.4, 6.6, -29], [-4.4, 6.6, -29]] : [[5.4, 10.6, -23.4], [-5.6, 10.6, -23.4]]);
}
function M($, aa, ba, ca, da, ea) {
if (ca === 2) return; var fa = f(), ga = e();
function ha(ia, ja, ka, la, ma, na, oa) { fa.caixinha(ia, fa.virado(v(la, ma).map(function (pa) { return aa(pa[0] + ja, pa[1] + ka); })), na, oa); }
if (!ea) { ha(ba.modulo, 0, 0, 44.4, $.flange, -1.9, 0); ha(ba.corpo, 0, 0, 39, 21, -14.7, -1.9); }
if (ca === 0) da.forEach(function (ia) { ha(ba.corpo, ia[0], 0, ia[1], 17, ia[2], -14.7); var ja = aa(ia[0], 0), ka = ia[2] - 1.7; ga.torno(ba.metal, [[0, 2.6], [1.5, 2.6], [1.7, 2.2]], 8, { eixo: [0, -1, 0], c: [ja[0], ka + 1.7, ja[1]] }); });
}
function N($, aa) {
var ba = e(), ca = $.nivel || 0, da = aa.suporte, ea = f().Obra(da), fa = f(), ga = $.L - 10, ha = $.W - 11, ia = ca === 0 ? 3 : 1; if (ca === 2) return;
function ja(ra) { return ra.map(function (sa) { return $.deitada ? [sa[1], -sa[0]] : [sa[0], -sa[1]]; }); }
function ka(ra, sa, ta) { return ra.map(function (ua) { return [ua[0] + sa, ua[1] + ta]; }); }
var la = $.quadrada ? [-D / 2, D / 2] : [0], ma = [], na = [], oa = [];
ba.abrir(da);
la.forEach(function (ra) { oa.push(ka(v(44.6, 68.4), ra, 0)); [-1, 1].forEach(function (sa) { oa.push(ka(u(v(10, 4), 0, 1.9, ca === 0 ? 2 : 1), ra, sa * 41.75)); }); });
var pa = ea.anel(ja(u(v(ha, ga), 0, 8, ia)), -0.2), qa = ea.anel(ja(u(v(ha, ga), 0, 8, ia)), -2); ea.faixa(pa, qa);
oa.forEach(function (ra) { var sa = ea.anel(ja(ra), -0.2), ta = ea.anel(ja(ra), -2); ea.faixa(sa, ta, true); ma.push(sa); na.push(ta); });
ea.regiao(pa, ma, true); ea.regiao(qa, na, false); ba.fechar(da);
la.forEach(function (ra) {
ba.abrir(da); var sa = ea.anel(ja(ka(v(47, 70.8), ra, 0)), -2), ta = ea.anel(ja(ka(v(47, 70.8), ra, 0)), -22), ua = ea.anel(ja(ka(v(44.6, 68.4), ra, 0)), -2), va = ea.anel(ja(ka(v(44.6, 68.4), ra, 0)), -22);
ea.faixa(sa, ta); ea.faixa(ua, va, true); ea.regiao(sa, [ua], true); ea.regiao(ta, [va], false); ba.fechar(da);
if (ca === 0) [-1, 1].forEach(function (wa) { var xa = ja([[ra, wa * 41.75]])[0]; ba.torno(aa.parafuso, [[-16, 1.6], [-2, 1.75], [-0.3, 3.6], [0.6, 3.4], [1.2, 2]], 10, { eixo: [0, 1, 0], c: [xa[0], 0, xa[1]] }); });
});
void fa;
}
function O($, aa) {
var ba = e(), ca = $.nivel || 0, da = aa.caixa, ea = f().Obra(da), fa = ca === 0 ? 3 : 1, ga = 2, ha = -2, ia = -$.prof; if (ca === 2) return;
function ja(pa) { return u(v($.cl, $.ca), pa, Math.max(0.5, 5 - pa), fa); }
ba.abrir(da); var ka = ea.anel(ja(0), ha), la = ea.anel(ja(0), ia + 1.5), ma = ea.anel(ja(1.5), ia), na = ea.anel(ja(ga), ha), oa = ea.anel(ja(ga), ia + ga, 0.1);
ea.faixa(ka, la); ea.faixa(la, ma); ea.regiao(ma, [], false); ea.regiao(ka, [na], true); ea.faixa(na, oa, true); ea.regiao(oa, [], true); ba.fechar(da);
if (ca === 0) ba.torno(da, [[-0.8, 11.5], [0.6, 11.5], [0.6, 13.3], [-0.8, 13.3]], 20, { volta: true, eixo: [0, -1, 0], c: [0, ia, 0] });
}
function P($, aa) {
var ba = [], ca = [], da, ea = $ > 3, fa = !!aa && $ > 1 && !ea;
if (!ea) { for (da = 0; da < $; da++) ba.push(fa ? [(da - ($ - 1) / 2) * B, 0] : [0, (($ - 1) / 2 - da) * B]); ca.push({ s0: -C / 2, s1: C / 2, t0: -($ * B) / 2 - 0.1, t1: $ * B / 2 + 0.1, b0: 4.1, b1: 4.1 }); }
else [[Math.ceil($ / 2), -D / 2], [Math.floor($ / 2), D / 2]].forEach(function (ga, ha) {
for (da = 0; da < ga[0]; da++) ba.push([ga[1], ((ga[0] - 1) / 2 - da) * B]);
ca.push({ s0: ga[1] - C / 2, s1: ga[1] + C / 2, t0: -ga[0] * B / 2 - 0.1, t1: ga[0] * B / 2 + 0.1, b0: ha ? 0.6 : 4.1, b1: ha ? 4.1 : 0.6 });
});
return { postos: ba, janelas: ca, vertical: fa, deitada: fa, quadrada: ea };
}
function Q($) {
var aa = e(), ba = P($.n, $.pl > $.pa), ca = {}, da = $.nivel || 0; ["modulo", "corpo", "latao", "escuro", "metal", "suporte", "parafuso", "caixa"].forEach(function (ha) { ca[ha] = aa.Bruta(); ca[ha].luz = true; });
var ea = ba.deitada ? $.pa : $.pl, fa = ba.deitada ? $.pl : $.pa, ga = { L: fa, W: ea, deitada: ba.deitada, quadrada: ba.quadrada, janelas: ba.janelas, nivel: da, cl: $.cl, ca: $.ca, prof: $.prof };
if (!$.semPlaca) { ca.placa = z(ga); N(ga, ca); O(ga, ca); }
ba.postos.forEach(function (ha, ia) {
function ja(la, ma) { return ba.vertical ? [ha[0] - ma, -(ha[1] + la)] : [ha[0] + la, -(ha[1] + ma)]; }
var ka = { nivel: da, vertical: ba.vertical, flange: $.n === 1 ? 23.6 : 22.3, furo: $.furo, esquema: Array.isArray($.esquema) ? $.esquema[ia] : $.esquema }; if ($.tipo === "tecla") L(ka, ja, ca); else K(ka, ja, ca);
});
Object.keys(ca).forEach(function (ha) { t(ca[ha], $.yc); });
return ca;
}
var R = [["placa", "placa", "Espelho (placa)", "@"], ["modulo", "modulo", "Módulos", "@"], ["corpo", "corpo", "Corpo dos módulos, atrás da placa", "Plástico branco"],
["suporte", "sup", "Suporte", "Plástico branco"], ["latao", "contato", "Contatos de latão", "latão borne"], ["escuro", "fundo", "Fundo dos furos", "borracha preta"],
["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"], ["caixa", "cx", "Caixa de embutir", "pvc amarelo caixa"]];
function S($, aa) {
var ba = Math.round($.n), ca = Math.round($.esq || 1);
if (!(ba >= 1 && ba <= 6)) throw new Error("de 1 a 6 módulos (veio " + $.n + ")");
["pl", "pa", "cl", "ca", "prof"].forEach(function (da) { if (!($[da] > 0.02)) throw new Error("cota " + da + " fora do esperado (" + $[da] + " m)"); });
if (!$.t && !($.furo > 2 && $.furo < 8)) throw new Error("furo da tomada fora do esperado (" + $.furo + " mm)");
return [Q({ n: ba, tipo: $.t ? "tecla" : "tomada", furo: $.furo, esquema: ca === 4 ? [2, 1, 1, 1, 1, 1] : ca, pl: $.pl * 1000, pa: $.pa * 1000, cl: $.cl * 1000, ca: $.ca * 1000, prof: $.prof * 1000, nivel: aa }), R];
}
var T = { ele_ponto: S }, U = { ele_ponto: 10500 };
var V = {}, W = [];
function X($) { var aa = T[$] || null; if (!aa) r().forEach(function (ba) { aa = aa || ba.GERADORES[$] || null; }); return aa; }
function Y($, aa, ba) {
var ca = X($), da = Math.max(0, Math.min(2, (ba && ba.nivel) || 0)), ea = [], fa = e();
if (!ca) return { ok: false, erros: ["gerador de forma \"" + $ + "\" não existe"], partes: [] };
if (!fa) return { ok: false, erros: ["o núcleo da malha (js/hidpecafoto.js) não carregou"], partes: [] };
var ga = r().reduce(function (ma, na) { return ma || (na.TEXTOS && na.TEXTOS[$]); }, null) || {};
Object.keys(aa || {}).forEach(function (ma) { if (ga[ma]) { if (typeof aa[ma] !== "string") ea.push("parâmetro " + ma + " não é texto"); } else if (typeof aa[ma] !== "number" || !isFinite(aa[ma])) ea.push("parâmetro " + ma + " não é número"); });
if (ea.length) return { ok: false, erros: ea, partes: [] };
var ha = $ + "|" + da + "|" + Object.keys(aa).sort().map(function (ma) { return ma + "=" + JSON.stringify(aa[ma]); }).join(";"); if (V[ha]) return V[ha];
var ia, ja = [];
try { ia = ca(aa, da); } catch (ma) { return { ok: false, erros: ["gerador \"" + $ + "\": " + ma.message], partes: [] }; }
ia[1].forEach(function (ma) {
var na = ia[0][ma[0]]; if (!na || !na.f.length) return;
var oa = fa.vincar(na, 34), pa = oa.pos.map(function (wa) { return Math.round(wa * 1e6) / 1e6; }), qa = 0, ra, sa = oa.idx;
for (ra = 0; ra + 2 < sa.length; ra += 3) { var ta = sa[ra] * 3, ua = sa[ra + 1] * 3, va = sa[ra + 2] * 3; qa += pa[ta] * (pa[ua + 1] * pa[va + 2] - pa[ua + 2] * pa[va + 1]) - pa[ta + 1] * (pa[ua] * pa[va + 2] - pa[ua + 2] * pa[va]) + pa[ta + 2] * (pa[ua] * pa[va + 1] - pa[ua + 1] * pa[va]); }
if (pa.some(function (wa) { return !isFinite(wa); })) { ea.push("parte " + ma[1] + ": vértice não finito"); return; }
ja.push({ id: ma[1], nome: ma[2], material: ma[3], acessorio: false, v: pa, f: sa, volume: ma[4] === "plana" ? 0 : qa / 6, luz: oa.luz, plana: ma[4] === "plana" });
if (ma[4] === "vidro") { ja[ja.length - 1].semSombra = true; ja[ja.length - 1].vidro = true; }
});
if (ea.length) return { ok: false, erros: ea, partes: [] };
fa.sombrear(da, ja.filter(function (ma) { return !ma.plana; }), "");
var ka = r().reduce(function (ma, na) { var oa = na.SOMBRA && na.SOMBRA[$]; return ma || (typeof oa === "function" ? oa(aa) : oa) || 0; }, 0);
var la = r().some(function (ma) { return !!(ma.TOM_A_PARTE && ma.GERADORES[$]); });
if (ka) ja.forEach(function (ma) { if (!ma.plana && ma.esc) ma.esc = ma.esc.map(function (na, oa) { var pa = (ma.luz && ma.luz[oa]) || 0; if (pa && !la) return na; return Math.round((1 - (1 - (1 - (1 - na) / (1 + pa)) * ka) * (1 + pa)) * 1000) / 1000; }); });
ja.forEach(function (ma) { if ((ma.plana || ma.vidro) && ma.luz && ma.luz.some(function (na) { return na < 0; })) ma.esc = ma.luz.map(function (na) { return na < 0 ? -na : 0; }); });
ia = { ok: true, erros: [], partes: ja };
V[ha] = ia; W.push(ha); if (W.length > 120) delete V[W.shift()];
return ia;
}
function Z($, aa, ba, ca) {
var da = [], ea, fa = Math.max(0, Math.min(2, (ca && ca.base) || 0)), ga = (ca && ca.x) || 0, ha = (ca && ca.y) || 0, ia = (ca && ca.z) || 0;
for (ea = fa; ea <= 2; ea++) { var ja = Y(aa, ba, { nivel: ea }); if (!ja.ok) throw new Error(ja.erros.join(" ")); da.push(ja.partes); }
while (da.length < 3) da.push(da[da.length - 1]);
da[0].forEach(function (ka) {
function la(ma) { var na = ma.filter(function (oa) { return oa.id === ka.id; })[0]; return na ? { v: na.v, f: na.f, esc: na.esc } : { v: [], f: [] }; }
$._add(ka.material === "@" && ca && ca.mat ? ca.mat : ka.material, ka.v, ka.f, { aberta: true, volume: ka.volume, esc: ka.esc, x: ga, y: ha, z: ia, lod: [la(da[1]), ca && ca.escondida ? { v: [], f: [] } : la(da[2])] });
});
}
var _ = { VERSAO: 1, gerar: Y, naCena: Z, existe: function ($) { return !!X($); }, nomes: function () { return r().reduce(function ($, aa) { return $.concat(Object.keys(aa.GERADORES)); }, Object.keys(T)); }, NIVEIS: 3, ORCAMENTO: U, orcamento: function ($) { return r().reduce(function (aa, ba) { return aa || ba.ORCAMENTO[$] || 0; }, U[$] || 0); }, conjunto: Q, placa: z, alturaPlaca: y, suporte: N, arranjo: P, naParede: t, poli: u, ret: v, MODULO: A, PASSO: B, JANELA_U: C, ENTRE: D, FUROS: H, HEXA: F, REBAIXO: E };
a.EleFoto = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
