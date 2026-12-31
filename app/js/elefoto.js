/*RA:302fc88da8805eff731711131ea06ec2:2bb8f3ce0f34a7a720e04589e32e6ed8*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d(X, Y) { if (a[X]) return a[X]; if (typeof require === "function") { try { return require(Y); } catch (Z) { return null; } } return null; }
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
function o() { return [g(), h(), i(), j(), k(), l(), m(), n()].filter(Boolean); }
function p(X, Y) { var Z, _; for (Z = 0; Z < X.v.length; Z++) { _ = X.v[Z]; X.v[Z] = [_[0], (Y || 0) - _[2], _[1], _[3] || 0]; } return X; }
function q(X, Y, Z, _) {
var $ = X.length, aa = [], ba, ca, da = [], ea = f().area(X) > 0 ? X : X.slice().reverse();
for (ba = 0; ba < $; ba++) { var fa = ea[ba], ga = ea[(ba + 1) % $], ha = ga[0] - fa[0], ia = ga[1] - fa[1], ja = Math.sqrt(ha * ha + ia * ia); aa.push({ p: [fa[0] - ia / ja * Y, fa[1] + ha / ja * Y], u: [ha / ja, ia / ja] }); }
for (ba = 0; ba < $; ba++) {
var ka = aa[(ba + $ - 1) % $], la = aa[ba], ma = ka.u[0] * la.u[1] - ka.u[1] * la.u[0], na = ((la.p[0] - ka.p[0]) * la.u[1] - (la.p[1] - ka.p[1]) * la.u[0]) / ma, oa = [ka.p[0] + ka.u[0] * na, ka.p[1] + ka.u[1] * na];
var pa = Math.acos(Math.max(-1, Math.min(1, ka.u[0] * la.u[0] + ka.u[1] * la.u[1]))), qa = Z * Math.tan(pa / 2), ra = [oa[0] - ka.u[0] * qa - ka.u[1] * Z, oa[1] - ka.u[1] * qa + ka.u[0] * Z], sa = Math.atan2(-ka.u[0], ka.u[1]);
for (ca = 0; ca <= _; ca++) { var ta = sa + pa * ca / _; da.push([ra[0] + Z * Math.cos(ta), ra[1] + Z * Math.sin(ta)]); }
}
return da;
}
function r(X, Y) { return [[-X / 2, -Y / 2], [X / 2, -Y / 2], [X / 2, Y / 2], [-X / 2, Y / 2]]; }
var s = [[0, 2.6], [0.4, 3.6], [1.7, 5], [3.6, 6.2], [5.4, 6.85], [7.5, 7.15]], t = 9.5;
function u(X, Y) {
var Z = Y / 2 - Math.abs(X), _, $; if (Z >= 7.5) { $ = X / (Y / 2 - 7.5); return t - (t - 7.15) * $ * $; }
for (_ = 1; _ < s.length; _++) if (Z <= s[_][0]) { $ = (Z - s[_ - 1][0]) / (s[_][0] - s[_ - 1][0]); return s[_ - 1][1] + (s[_][1] - s[_ - 1][1]) * $; }
return t;
}
function v(X) {
var Y = e(), Z = Y.Bruta(), _ = f().Obra(Z), $ = X.nivel || 0, aa = X.L / 2, ba = X.W / 2, ca = X.janelas, da = 1.3, ea, fa;
function ga(ya, za) { return X.deitada ? [za, -ya] : [ya, -za]; }
function ha(ya, za) { return X.deitada ? [-za, ya] : [ya, -za]; }
function ia(ya) { ya.sort(function (za, Aa) { return za - Aa; }); return ya.filter(function (za, Aa) { return !Aa || za - ya[Aa - 1] > 0.02; }); }
var ja = [], ka = [], la = $ === 0 ? [0, 0.4, 1.7, 3.6, 5.4, 7.5] : $ === 1 ? [0, 1.7, 7.5] : [0, 5.4], ma = $ === 0 ? [0, 0.45, 1.6] : $ === 1 ? [0, 1] : [0];
la.forEach(function (ya) { ja.push(-aa + ya, aa - ya); }); ma.forEach(function (ya) { ka.push(-ba + ya, ba - ya); });
ca.forEach(function (ya) { ja.push(ya.t0 - da, ya.t1 + da); ka.push(ya.s0 - ya.b0, ya.s1 + ya.b1); });
if ($ === 0) [-0.62, -0.3, 0, 0.3, 0.62].forEach(function (ya) { ja.push(ya * aa); }); else if ($ === 1) ja.push(0);
ja = ia(ja); ka = ia(ka);
function na(ya, za) { var Aa = ba - Math.abs(ya), Ba = 1.6, Ca = Aa < Ba ? Ba - Math.sqrt(Math.max(0, Ba * Ba - (Ba - Aa) * (Ba - Aa))) : 0, Da = u(za, X.L); return Math.max(Da - Ca, Math.min(Da, 1.8)); }
function oa(ya, za) { var Aa = aa - Math.abs(za), Ba = 2.4; return $ < 2 && Aa < Ba ? ya * (1 - (Ba - Math.sqrt(Ba * Ba - (Ba - Aa) * (Ba - Aa))) / ba) : ya; }
Y.abrir(Z); Z.luz = true;
var pa = ja.map(function (ya) { return ka.map(function (za) { var Aa = ga(oa(za, ya), ya); Z.v.push([Aa[0], na(za, ya), Aa[1], 0]); return Z.v.length - 1; }); });
function qa(ya, za) { return ca.some(function (Aa) { return ya > Aa.t0 - da && ya < Aa.t1 + da && za > Aa.s0 - Aa.b0 && za < Aa.s1 + Aa.b1; }); }
function ra(ya, za, Aa, Ba) { var Ca = Z.v[ya], Da = Z.v[za], Ea = Z.v[Aa], Fa = (Da[2] - Ca[2]) * (Ea[0] - Ca[0]) - (Da[0] - Ca[0]) * (Ea[2] - Ca[2]); if ((Fa > 0) === Ba) Y.tri(Z, ya, za, Aa); else Y.tri(Z, ya, Aa, za); }
for (ea = 0; ea + 1 < ja.length; ea++) for (fa = 0; fa + 1 < ka.length; fa++) if (!qa((ja[ea] + ja[ea + 1]) / 2, (ka[fa] + ka[fa + 1]) / 2)) { ra(pa[ea][fa], pa[ea + 1][fa], pa[ea + 1][fa + 1], true); ra(pa[ea][fa], pa[ea + 1][fa + 1], pa[ea][fa + 1], true); }
var sa = []; for (fa = 0; fa < ka.length; fa++) sa.push([ka[fa], ja[0]]); for (ea = 1; ea < ja.length; ea++) sa.push([ka[ka.length - 1], ja[ea]]); for (fa = ka.length - 2; fa >= 0; fa--) sa.push([ka[fa], ja[ja.length - 1]]); for (ea = ja.length - 2; ea > 0; ea--) sa.push([ka[0], ja[ea]]);
function ta(ya) { return function (za, Aa) { var Ba = ha(za, Aa); return na(Ba[0], Ba[1]) - ya; }; }
var ua = sa.map(function (ya) { return ga(oa(ya[0], ya[1]), ya[1]); }); if (f().area(ua) < 0) { ua.reverse(); sa.reverse(); }
var va = _.anel(ua, 0), wa = _.anel(ua, 0), xa = []; sa.forEach(function (ya, za) { Z.v[va.i + za][1] = na(ya[0], ya[1]); }); _.faixa(va, wa);
ca.forEach(function (ya) {
var za = ya.s0 - ya.b0, Aa = ya.s1 + ya.b1, Ba = ya.t0 - da, Ca = ya.t1 + da, Da = ja.filter(function (La) { return La > Ba + 0.01 && La < Ca - 0.01; }), Ea = ka.filter(function (La) { return La > za + 0.01 && La < Aa - 0.01; }), Fa = [[za, Ba]];
Ea.forEach(function (La) { Fa.push([La, Ba]); }); Fa.push([Aa, Ba]); Da.forEach(function (La) { Fa.push([Aa, La]); }); Fa.push([Aa, Ca]); Ea.slice().reverse().forEach(function (La) { Fa.push([La, Ca]); }); Fa.push([za, Ca]); Da.slice().reverse().forEach(function (La) { Fa.push([za, La]); });
var Ga = Fa.map(function (La) { return ga(La[0], La[1]); }), Ha = Fa.map(function (La) { return ga(Math.max(ya.s0, Math.min(ya.s1, La[0])), Math.max(ya.t0, Math.min(ya.t1, La[1]))); });
if (f().area(Ga) < 0) { Ga.reverse(); Ha.reverse(); }
var Ia = _.anel(Ga, ta(0)), Ja = _.anel(Ha, ta(1.1), 0.1), Ka = _.anel(Ha, 0); _.faixa(Ia, Ja, true); _.faixa(Ja, Ka, true); xa.push(Ka);
});
_.regiao(wa, xa, false); Y.fechar(Z);
return Z;
}
var w = { u: 42, v: 22, frente: 9.6, fundo: 25.4 }, x = 22.37, y = 42.7, z = 46, A = 8.5;
var B = [[-20, 0], [-10.6, -9.6], [10.6, -9.6], [20, 0], [10.6, 9.6], [-10.6, 9.6]], C = 3.4, D = [[-9.5, 0], [9.5, 0], [0, 3]];
var E = [[[0, 0], [0.3, 0.13], [0.6, 0.5], [0.95, 1.7], [1.6, 5.6], [2, 7.4], [2.5, 8.2], [3.1, 8.5]], [[0, 0], [0.6, 0.5], [1.6, 5.6], [3.1, 8.5]], [[0, 0], [2.2, 8.5]]];
function F(X, Y, Z, _, $) { return X.anel(Y.map(function (aa) { return Z(aa[0], aa[1]); }), _, $); }
function G(X, Y, Z) {
var _ = e(), $ = Z.modulo, aa = f().Obra($), ba = X.nivel || 0, ca = w.frente, da = ba === 0 ? 3 : 1, ea = ca - A, fa = X.furo / 2, ga = ba === 0 ? 16 : 8;
_.abrir($);
var ha = function (pa) { return ba === 2 ? q(r(w.u, w.v), pa, 0.01, 1) : q(r(w.u, w.v), pa, Math.max(0.1, 1.3 - pa), da); };
var ia = function (pa) { return ba === 2 ? q(B, pa, 0.6, 1) : q(B, pa, C, ba === 0 ? 3 : 1); };
var ja = F(aa, ha(0.5), Y, ca, 0.05), ka = [ja, F(aa, ha(0), Y, ca - 0.5), F(aa, ha(0), Y, 0)];
if (ba < 2) { var la = function (pa, qa) { return q(r(pa, qa), 0, 0.4, da); }; ka.push(F(aa, la(44.4, X.flange), Y, 0), F(aa, la(44.4, X.flange), Y, -1.9), F(aa, la(39, 21), Y, -1.9), F(aa, la(39, 21), Y, -14.7)); }
aa.regiao(aa.volta(ka), [], false);
var ma = E[ba].map(function (pa, qa) { return F(aa, ia(pa[0]), Y, ca - pa[1], qa ? 0 : 0.05); }), na = ma[ma.length - 1];
aa.regiao(ja, [ma[0]], true, "ele-tom" + ba + (X.vertical ? "v" : "h")); ma.forEach(function (pa, qa) { if (qa) aa.faixa(ma[qa - 1], pa, true); });
var oa = [];
D.forEach(function (pa) {
function qa(Ja) { return f().circulo(Ja, ga).map(function (Ka) { return [Ka[0] + pa[0], Ka[1] + pa[1]]; }); }
if (ba === 2) { var ra = aa; void ra; var sa = f().Obra(Z.escuro); _.abrir(Z.escuro); var ta = F(sa, f().circulo(fa, 5).map(function (Ja) { return [Ja[0] + pa[0], Ja[1] + pa[1]]; }), Y, ea + 0.15), ua = F(sa, f().circulo(fa, 5).map(function (Ja) { return [Ja[0] + pa[0], Ja[1] + pa[1]]; }), Y, ea - 0.2); sa.faixa(ta, ua); sa.regiao(ta, [], true); sa.regiao(ua, [], false); _.fechar(Z.escuro); return; }
var va = F(aa, qa(fa + 0.7), Y, ea), wa = F(aa, qa(fa), Y, ea - 0.45), xa = F(aa, qa(fa), Y, ea - 8.5); oa.push(va); aa.faixa(va, wa, true); aa.faixa(wa, xa, true); aa.regiao(xa, [], true);
var ya = f().Obra(Z.latao); _.abrir(Z.latao);
if (ba === 0) {
var za = f().circulo(1, ga).map(function (Ja) { var Ka = pa[1] ? Ja[1] : Ja[0], La = pa[1] ? Ja[0] : Ja[1], Ma = 0.42 * fa * La * Math.pow(Math.abs(La), 0.4), Na = 0.94 * fa * Ka; return pa[1] ? [Ma + pa[0], Na + pa[1]] : [Na + pa[0], Ma + pa[1]]; });
var Aa = F(ya, qa(fa - 0.02), Y, ea - 0.9), Ba = F(ya, qa(fa - 0.02), Y, ea - 1.3), Ca = F(ya, za, Y, ea - 3.4); ya.faixa(Aa, Ba); ya.faixa(Aa, Ca, true); ya.faixa(Ca, Ba, true);
var Da = f().Obra(Z.escuro), Ea = f().circulo(fa - 0.1, 8).map(function (Ja) { return [Ja[0] + pa[0], Ja[1] + pa[1]]; }); _.abrir(Z.escuro); var Fa = F(Da, Ea, Y, ea - 5), Ga = F(Da, Ea, Y, ea - 5.5); Da.faixa(Fa, Ga); Da.regiao(Fa, [], true); Da.regiao(Ga, [], false); _.fechar(Z.escuro);
} else { var Ha = F(ya, qa(fa - 0.02), Y, ea - 2), Ia = F(ya, qa(fa - 0.02), Y, ea - 2.6); ya.faixa(Ha, Ia); ya.regiao(Ha, [], true); ya.regiao(Ia, [], false); }
_.fechar(Z.latao);
});
aa.regiao(na, oa, true, "ele-fun" + ba + (X.vertical ? "v" : "h") + (ba < 2 ? fa : "")); _.fechar($);
I(X, Y, Z, ba, [[13.1, 14.2, -23.6], [0.8, 11.4, -21.4], [-13.1, 14.2, -23.6]], true);
}
function H(X, Y, Z) {
var _ = e(), $ = Z.modulo, aa = f().Obra($), ba = X.nivel || 0, ca = w.u / 2, da = w.v / 2 - 0.1, ea = X.esquema, fa = ba === 0 ? 2 : 1;
function ga(oa) { return 9.6 + 2.3 * oa / ca; }
function ha(oa, pa, qa) { var ra = ba === 2 ? r(2 * (ca - oa), 2 * (da - pa)) : q(r(2 * (ca - oa), 2 * (da - pa)), 0, 0.7, fa), sa = $.v.length, ta = F(aa, ra, Y, 0); var ua = f().virado(ra.map(function (wa) { return Y(wa[0], wa[1]); })), va = ra.slice(); if (f().area(ra.map(function (wa) { return Y(wa[0], wa[1]); })) < 0) va.reverse(); void ua; va.forEach(function (wa, xa) { $.v[sa + xa][1] = qa === null ? 0.2 : ga(wa[0]) - qa; }); return ta; }
_.abrir($);
var ia = ba === 0 ? [ha(1.6, 1, 0), ha(0.75, 0.45, 0.2), ha(0.2, 0.1, 0.75), ha(0, 0, 1.6), ha(0.1, 0, null)] : ba === 1 ? [ha(1.2, 0.7, 0), ha(0, 0, 1.2), ha(0.1, 0, null)] : [ha(0, 0, 0), ha(0, 0, null)];
aa.regiao(ia[0], [], true); aa.volta(ia); aa.regiao(ia[ia.length - 1], [], false); _.fechar($);
function ja(oa, pa) {
var qa = $.v.length, ra = oa.slice(), sa = oa.map(function (Ca) { return Y(Ca[0], Ca[1]); }); if (f().area(sa) < 0) ra.reverse(); _.abrir($);
function ta(Ca, Da) { ra.forEach(function (Ea, Fa) { $.v[Ca.i + Fa][1] = ga(Ea[0]) + Da; }); return Ca; }
var ua = ta(aa.anel(sa, 0, -0.06), 0.45), va = ta(aa.anel(sa, 0), -0.3), wa = [], xa = []; aa.faixa(ua, va);
if (pa) { var ya = pa.slice(), za = pa.map(function (Ca) { return Y(Ca[0], Ca[1]); }); if (f().area(za) < 0) ya.reverse(); ra = ya; var Aa = ta(aa.anel(za, 0), 0.45), Ba = ta(aa.anel(za, 0), -0.3); aa.faixa(Aa, Ba, true); wa.push(Aa); xa.push(Ba); }
aa.regiao(ua, wa, true); aa.regiao(va, xa, false); _.fechar($); void qa;
}
function ka(oa, pa) { return oa.map(function (qa) { return [qa[0] + pa, qa[1]]; }); }
if (ba < 2) {
var la = ba === 0 ? q(r(2, 8.6), 0, 0.95, 2) : r(2, 8.6);
if (ea === 1 || ea === 4) ja(ka(la, 13.3)); else if (ea === 2 || ea === 3) { ja(ka(la, 13.3)); ja(ka(la, -13.3)); }
else if (ea === 5) {
ja(ka(r(3.5, 0.7), 14.3)); var ma = ba === 0 ? 12 : 8, na = function (oa, pa) { return f().circulo(1, ma).map(function (qa) { return [qa[0] * oa - 12.2, qa[1] * pa]; }); }; ja(na(1.95, 1.3), na(1.45, 0.8));
}
}
I(X, Y, Z, ba, ea === 3 || ea === 5 ? [[4.4, 6.6, -29], [-4.4, 6.6, -29]] : [[5.4, 10.6, -23.4], [-5.6, 10.6, -23.4]]);
}
function I(X, Y, Z, _, $, aa) {
if (_ === 2) return; var ba = f(), ca = e();
function da(ea, fa, ga, ha, ia, ja, ka) { ba.caixinha(ea, ba.virado(r(ha, ia).map(function (la) { return Y(la[0] + fa, la[1] + ga); })), ja, ka); }
if (!aa) { da(Z.modulo, 0, 0, 44.4, X.flange, -1.9, 0); da(Z.corpo, 0, 0, 39, 21, -14.7, -1.9); }
if (_ === 0) $.forEach(function (ea) { da(Z.corpo, ea[0], 0, ea[1], 17, ea[2], -14.7); var fa = Y(ea[0], 0), ga = ea[2] - 1.7; ca.torno(Z.metal, [[0, 2.6], [1.5, 2.6], [1.7, 2.2]], 8, { eixo: [0, -1, 0], c: [fa[0], ga + 1.7, fa[1]] }); });
}
function J(X, Y) {
var Z = e(), _ = X.nivel || 0, $ = Y.suporte, aa = f().Obra($), ba = f(), ca = X.L - 10, da = X.W - 11, ea = _ === 0 ? 3 : 1; if (_ === 2) return;
function fa(na) { return na.map(function (oa) { return X.deitada ? [oa[1], -oa[0]] : [oa[0], -oa[1]]; }); }
function ga(na, oa, pa) { return na.map(function (qa) { return [qa[0] + oa, qa[1] + pa]; }); }
var ha = X.quadrada ? [-z / 2, z / 2] : [0], ia = [], ja = [], ka = [];
Z.abrir($);
ha.forEach(function (na) { ka.push(ga(r(44.6, 68.4), na, 0)); [-1, 1].forEach(function (oa) { ka.push(ga(q(r(10, 4), 0, 1.9, _ === 0 ? 2 : 1), na, oa * 41.75)); }); });
var la = aa.anel(fa(q(r(da, ca), 0, 8, ea)), -0.2), ma = aa.anel(fa(q(r(da, ca), 0, 8, ea)), -2); aa.faixa(la, ma);
ka.forEach(function (na) { var oa = aa.anel(fa(na), -0.2), pa = aa.anel(fa(na), -2); aa.faixa(oa, pa, true); ia.push(oa); ja.push(pa); });
aa.regiao(la, ia, true); aa.regiao(ma, ja, false); Z.fechar($);
ha.forEach(function (na) {
Z.abrir($); var oa = aa.anel(fa(ga(r(47, 70.8), na, 0)), -2), pa = aa.anel(fa(ga(r(47, 70.8), na, 0)), -22), qa = aa.anel(fa(ga(r(44.6, 68.4), na, 0)), -2), ra = aa.anel(fa(ga(r(44.6, 68.4), na, 0)), -22);
aa.faixa(oa, pa); aa.faixa(qa, ra, true); aa.regiao(oa, [qa], true); aa.regiao(pa, [ra], false); Z.fechar($);
if (_ === 0) [-1, 1].forEach(function (sa) { var ta = fa([[na, sa * 41.75]])[0]; Z.torno(Y.parafuso, [[-16, 1.6], [-2, 1.75], [-0.3, 3.6], [0.6, 3.4], [1.2, 2]], 10, { eixo: [0, 1, 0], c: [ta[0], 0, ta[1]] }); });
});
void ba;
}
function K(X, Y) {
var Z = e(), _ = X.nivel || 0, $ = Y.caixa, aa = f().Obra($), ba = _ === 0 ? 3 : 1, ca = 2, da = -2, ea = -X.prof; if (_ === 2) return;
function fa(la) { return q(r(X.cl, X.ca), la, Math.max(0.5, 5 - la), ba); }
Z.abrir($); var ga = aa.anel(fa(0), da), ha = aa.anel(fa(0), ea + 1.5), ia = aa.anel(fa(1.5), ea), ja = aa.anel(fa(ca), da), ka = aa.anel(fa(ca), ea + ca, 0.1);
aa.faixa(ga, ha); aa.faixa(ha, ia); aa.regiao(ia, [], false); aa.regiao(ga, [ja], true); aa.faixa(ja, ka, true); aa.regiao(ka, [], true); Z.fechar($);
if (_ === 0) Z.torno($, [[-0.8, 11.5], [0.6, 11.5], [0.6, 13.3], [-0.8, 13.3]], 20, { volta: true, eixo: [0, -1, 0], c: [0, ea, 0] });
}
function L(X, Y) {
var Z = [], _ = [], $, aa = X > 3, ba = !!Y && X > 1 && !aa;
if (!aa) { for ($ = 0; $ < X; $++) Z.push(ba ? [($ - (X - 1) / 2) * x, 0] : [0, ((X - 1) / 2 - $) * x]); _.push({ s0: -y / 2, s1: y / 2, t0: -(X * x) / 2 - 0.1, t1: X * x / 2 + 0.1, b0: 4.1, b1: 4.1 }); }
else [[Math.ceil(X / 2), -z / 2], [Math.floor(X / 2), z / 2]].forEach(function (ca, da) {
for ($ = 0; $ < ca[0]; $++) Z.push([ca[1], ((ca[0] - 1) / 2 - $) * x]);
_.push({ s0: ca[1] - y / 2, s1: ca[1] + y / 2, t0: -ca[0] * x / 2 - 0.1, t1: ca[0] * x / 2 + 0.1, b0: da ? 0.6 : 4.1, b1: da ? 4.1 : 0.6 });
});
return { postos: Z, janelas: _, vertical: ba, deitada: ba, quadrada: aa };
}
function M(X) {
var Y = e(), Z = L(X.n, X.pl > X.pa), _ = {}, $ = X.nivel || 0; ["modulo", "corpo", "latao", "escuro", "metal", "suporte", "parafuso", "caixa"].forEach(function (da) { _[da] = Y.Bruta(); _[da].luz = true; });
var aa = Z.deitada ? X.pa : X.pl, ba = Z.deitada ? X.pl : X.pa, ca = { L: ba, W: aa, deitada: Z.deitada, quadrada: Z.quadrada, janelas: Z.janelas, nivel: $, cl: X.cl, ca: X.ca, prof: X.prof };
if (!X.semPlaca) { _.placa = v(ca); J(ca, _); K(ca, _); }
Z.postos.forEach(function (da, ea) {
function fa(ha, ia) { return Z.vertical ? [da[0] - ia, -(da[1] + ha)] : [da[0] + ha, -(da[1] + ia)]; }
var ga = { nivel: $, vertical: Z.vertical, flange: X.n === 1 ? 23.6 : 22.3, furo: X.furo, esquema: Array.isArray(X.esquema) ? X.esquema[ea] : X.esquema }; if (X.tipo === "tecla") H(ga, fa, _); else G(ga, fa, _);
});
Object.keys(_).forEach(function (da) { p(_[da], X.yc); });
return _;
}
var N = [["placa", "placa", "Espelho (placa)", "@"], ["modulo", "modulo", "Módulos", "@"], ["corpo", "corpo", "Corpo dos módulos, atrás da placa", "Plástico branco"],
["suporte", "sup", "Suporte", "Plástico branco"], ["latao", "contato", "Contatos de latão", "latão borne"], ["escuro", "fundo", "Fundo dos furos", "borracha preta"],
["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"], ["caixa", "cx", "Caixa de embutir", "pvc amarelo caixa"]];
function O(X, Y) {
var Z = Math.round(X.n), _ = Math.round(X.esq || 1);
if (!(Z >= 1 && Z <= 6)) throw new Error("de 1 a 6 módulos (veio " + X.n + ")");
["pl", "pa", "cl", "ca", "prof"].forEach(function ($) { if (!(X[$] > 0.02)) throw new Error("cota " + $ + " fora do esperado (" + X[$] + " m)"); });
if (!X.t && !(X.furo > 2 && X.furo < 8)) throw new Error("furo da tomada fora do esperado (" + X.furo + " mm)");
return [M({ n: Z, tipo: X.t ? "tecla" : "tomada", furo: X.furo, esquema: _ === 4 ? [2, 1, 1, 1, 1, 1] : _, pl: X.pl * 1000, pa: X.pa * 1000, cl: X.cl * 1000, ca: X.ca * 1000, prof: X.prof * 1000, nivel: Y }), N];
}
var P = { ele_ponto: O }, Q = { ele_ponto: 10500 };
var R = {}, S = [];
function T(X) { var Y = P[X] || null; if (!Y) o().forEach(function (Z) { Y = Y || Z.GERADORES[X] || null; }); return Y; }
function U(X, Y, Z) {
var _ = T(X), $ = Math.max(0, Math.min(2, (Z && Z.nivel) || 0)), aa = [], ba = e();
if (!_) return { ok: false, erros: ["gerador de forma \"" + X + "\" não existe"], partes: [] };
if (!ba) return { ok: false, erros: ["o núcleo da malha (js/hidpecafoto.js) não carregou"], partes: [] };
var ca = o().reduce(function (ia, ja) { return ia || (ja.TEXTOS && ja.TEXTOS[X]); }, null) || {};
Object.keys(Y || {}).forEach(function (ia) { if (ca[ia]) { if (typeof Y[ia] !== "string") aa.push("parâmetro " + ia + " não é texto"); } else if (typeof Y[ia] !== "number" || !isFinite(Y[ia])) aa.push("parâmetro " + ia + " não é número"); });
if (aa.length) return { ok: false, erros: aa, partes: [] };
var da = X + "|" + $ + "|" + Object.keys(Y).sort().map(function (ia) { return ia + "=" + JSON.stringify(Y[ia]); }).join(";"); if (R[da]) return R[da];
var ea, fa = [];
try { ea = _(Y, $); } catch (ia) { return { ok: false, erros: ["gerador \"" + X + "\": " + ia.message], partes: [] }; }
ea[1].forEach(function (ia) {
var ja = ea[0][ia[0]]; if (!ja || !ja.f.length) return;
var ka = ba.vincar(ja, 34), la = ka.pos.map(function (sa) { return Math.round(sa * 1e6) / 1e6; }), ma = 0, na, oa = ka.idx;
for (na = 0; na + 2 < oa.length; na += 3) { var pa = oa[na] * 3, qa = oa[na + 1] * 3, ra = oa[na + 2] * 3; ma += la[pa] * (la[qa + 1] * la[ra + 2] - la[qa + 2] * la[ra + 1]) - la[pa + 1] * (la[qa] * la[ra + 2] - la[qa + 2] * la[ra]) + la[pa + 2] * (la[qa] * la[ra + 1] - la[qa + 1] * la[ra]); }
if (la.some(function (sa) { return !isFinite(sa); })) { aa.push("parte " + ia[1] + ": vértice não finito"); return; }
fa.push({ id: ia[1], nome: ia[2], material: ia[3], acessorio: false, v: la, f: oa, volume: ia[4] === "plana" ? 0 : ma / 6, luz: ka.luz, plana: ia[4] === "plana" });
if (ia[4] === "vidro") { fa[fa.length - 1].semSombra = true; fa[fa.length - 1].vidro = true; }
});
if (aa.length) return { ok: false, erros: aa, partes: [] };
ba.sombrear($, fa.filter(function (ia) { return !ia.plana; }), "");
var ga = o().reduce(function (ia, ja) { var ka = ja.SOMBRA && ja.SOMBRA[X]; return ia || (typeof ka === "function" ? ka(Y) : ka) || 0; }, 0);
var ha = o().some(function (ia) { return !!(ia.TOM_A_PARTE && ia.GERADORES[X]); });
if (ga) fa.forEach(function (ia) { if (!ia.plana && ia.esc) ia.esc = ia.esc.map(function (ja, ka) { var la = (ia.luz && ia.luz[ka]) || 0; if (la && !ha) return ja; return Math.round((1 - (1 - (1 - (1 - ja) / (1 + la)) * ga) * (1 + la)) * 1000) / 1000; }); });
fa.forEach(function (ia) { if ((ia.plana || ia.vidro) && ia.luz && ia.luz.some(function (ja) { return ja < 0; })) ia.esc = ia.luz.map(function (ja) { return ja < 0 ? -ja : 0; }); });
ea = { ok: true, erros: [], partes: fa };
R[da] = ea; S.push(da); if (S.length > 120) delete R[S.shift()];
return ea;
}
function V(X, Y, Z, _) {
var $ = [], aa, ba = Math.max(0, Math.min(2, (_ && _.base) || 0)), ca = (_ && _.x) || 0, da = (_ && _.y) || 0, ea = (_ && _.z) || 0;
for (aa = ba; aa <= 2; aa++) { var fa = U(Y, Z, { nivel: aa }); if (!fa.ok) throw new Error(fa.erros.join(" ")); $.push(fa.partes); }
while ($.length < 3) $.push($[$.length - 1]);
$[0].forEach(function (ga) {
function ha(ia) { var ja = ia.filter(function (ka) { return ka.id === ga.id; })[0]; return ja ? { v: ja.v, f: ja.f, esc: ja.esc } : { v: [], f: [] }; }
X._add(ga.material === "@" && _ && _.mat ? _.mat : ga.material, ga.v, ga.f, { aberta: true, volume: ga.volume, esc: ga.esc, x: ca, y: da, z: ea, lod: [ha($[1]), _ && _.escondida ? { v: [], f: [] } : ha($[2])] });
});
}
var W = { VERSAO: 1, gerar: U, naCena: V, existe: function (X) { return !!T(X); }, nomes: function () { return o().reduce(function (X, Y) { return X.concat(Object.keys(Y.GERADORES)); }, Object.keys(P)); }, NIVEIS: 3, ORCAMENTO: Q, orcamento: function (X) { return o().reduce(function (Y, Z) { return Y || Z.ORCAMENTO[X] || 0; }, Q[X] || 0); }, conjunto: M, placa: v, alturaPlaca: u, suporte: J, arranjo: L, naParede: p, poli: q, ret: r, MODULO: w, PASSO: x, JANELA_U: y, ENTRE: z, FUROS: D, HEXA: B, REBAIXO: A };
a.EleFoto = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
