/*RA:fd93e7842b28f821ea6315fd4fea6055:f5c4a2ef0746af9b159e615e92e8013e*/
(function (a) {
"use strict";
function b() { return { v: [], f: [], l: [] }; }
function c(ra, sa) { return [ra[0] - sa[0], ra[1] - sa[1], ra[2] - sa[2]]; }
function d(ra, sa) { return [ra[1] * sa[2] - ra[2] * sa[1], ra[2] * sa[0] - ra[0] * sa[2], ra[0] * sa[1] - ra[1] * sa[0]]; }
function e(ra, sa) { return ra[0] * sa[0] + ra[1] * sa[1] + ra[2] * sa[2]; }
function f(ra, sa) { ra.v.push(sa[0], sa[1], sa[2]); return ra.v.length / 3 - 1; }
function g(ra, sa, ta) { ra.l.push(sa[0], sa[1], sa[2], ta[0], ta[1], ta[2]); }
function h(ra, sa) {
var ta = -1, ua;
for (ua = 0; ua < sa.length; ua++) { var va = f(ra, sa[ua]); if (!ua) ta = va; }
for (ua = 1; ua + 1 < sa.length; ua++) ra.f.push(ta, ta + ua, ta + ua + 1);
}
function i(ra, sa, ta) {
var ua = d(c(sa[1], sa[0]), c(sa[2], sa[0])), va = [0, 0, 0];
sa.forEach(function (wa) { va[0] += wa[0] / sa.length; va[1] += wa[1] / sa.length; va[2] += wa[2] / sa.length; });
h(ra, e(ua, c(va, ta)) < 0 ? sa.slice().reverse() : sa);
}
function j(ra, sa, ta, ua, va, wa, xa, ya, za) {
var Aa, Ba = [Math.min(sa, ta), Math.max(sa, ta)], Ca = [Math.min(ua, va), Math.max(ua, va)], Da = [Math.min(wa, xa), Math.max(wa, xa)];
var Ea = [(Ba[0] + Ba[1]) / 2, (Ca[0] + Ca[1]) / 2, (Da[0] + Da[1]) / 2], Fa, Ga;
ya = Math.max(0, Math.min(ya || 0, (Ba[1] - Ba[0]) / 3, (Ca[1] - Ca[0]) / 3, (Da[1] - Da[0]) / 3));
function Ha(La) { return La ? -1 : 1; }
function Ia(La, Ma, Na) { return [Ba[La], Ca[Ma] + Ha(Ma) * ya, Da[Na] + Ha(Na) * ya]; }
function Ja(La, Ma, Na) { return [Ba[La] + Ha(La) * ya, Ca[Ma], Da[Na] + Ha(Na) * ya]; }
function Ka(La, Ma, Na) { return [Ba[La] + Ha(La) * ya, Ca[Ma] + Ha(Ma) * ya, Da[Na]]; }
for (Aa = 0; Aa < 2; Aa++) {
i(ra, [Ia(Aa, 0, 0), Ia(Aa, 1, 0), Ia(Aa, 1, 1), Ia(Aa, 0, 1)], Ea);
i(ra, [Ja(0, Aa, 0), Ja(1, Aa, 0), Ja(1, Aa, 1), Ja(0, Aa, 1)], Ea);
i(ra, [Ka(0, 0, Aa), Ka(1, 0, Aa), Ka(1, 1, Aa), Ka(0, 1, Aa)], Ea);
}
if (ya > 1e-6) for (Fa = 0; Fa < 2; Fa++) for (Ga = 0; Ga < 2; Ga++) {
i(ra, [Ja(0, Fa, Ga), Ja(1, Fa, Ga), Ka(1, Fa, Ga), Ka(0, Fa, Ga)], Ea);
i(ra, [Ia(Fa, 0, Ga), Ia(Fa, 1, Ga), Ka(Fa, 1, Ga), Ka(Fa, 0, Ga)], Ea);
i(ra, [Ia(Fa, Ga, 0), Ia(Fa, Ga, 1), Ja(Fa, Ga, 1), Ja(Fa, Ga, 0)], Ea);
for (Aa = 0; Aa < 2; Aa++) i(ra, [Ia(Fa, Ga, Aa), Ja(Fa, Ga, Aa), Ka(Fa, Ga, Aa)], Ea);
}
if (!za) for (Fa = 0; Fa < 2; Fa++) for (Ga = 0; Ga < 2; Ga++) {
g(ra, [Ba[0], Ca[Fa], Da[Ga]], [Ba[1], Ca[Fa], Da[Ga]]); g(ra, [Ba[Fa], Ca[0], Da[Ga]], [Ba[Fa], Ca[1], Da[Ga]]); g(ra, [Ba[Fa], Ca[Ga], Da[0]], [Ba[Fa], Ca[Ga], Da[1]]);
}
}
function k(ra) { var sa = 0, ta; for (ta = 0; ta < ra.length; ta++) { var ua = ra[(ta + 1) % ra.length]; sa += ra[ta][0] * ua[1] - ua[0] * ra[ta][1]; } return sa / 2; }
function l(ra) { return k(ra) < 0 ? ra.slice().reverse() : ra.slice(); }
function m(ra) {
var sa = ra.map(function (Ca, Da) { return Da; }), ta = [], ua = 0;
function va(Ca, Da, Ea) { return (Da[0] - Ca[0]) * (Ea[1] - Ca[1]) - (Da[1] - Ca[1]) * (Ea[0] - Ca[0]); }
while (sa.length > 3 && ua++ < 500) {
var wa = false, xa;
for (xa = 0; xa < sa.length; xa++) {
var ya = sa[(xa + sa.length - 1) % sa.length], za = sa[xa], Aa = sa[(xa + 1) % sa.length];
if (va(ra[ya], ra[za], ra[Aa]) <= 1e-12) continue;
var Ba = sa.some(function (Ca) { return Ca !== ya && Ca !== za && Ca !== Aa && va(ra[ya], ra[za], ra[Ca]) >= -1e-12 && va(ra[za], ra[Aa], ra[Ca]) >= -1e-12 && va(ra[Aa], ra[ya], ra[Ca]) >= -1e-12; });
if (Ba) continue;
ta.push([ya, za, Aa]); sa.splice(xa, 1); wa = true; break;
}
if (!wa) break;
}
if (sa.length === 3) ta.push([sa[0], sa[1], sa[2]]);
return ta;
}
function n(ra) {
return ra.map(function (sa, ta) {
var ua = ra[(ta + ra.length - 1) % ra.length], va = ra[(ta + 1) % ra.length];
var wa = [sa[0] - ua[0], sa[1] - ua[1]], xa = [va[0] - sa[0], va[1] - sa[1]], ya = Math.sqrt((wa[0] * wa[0] + wa[1] * wa[1]) * (xa[0] * xa[0] + xa[1] * xa[1])) || 1;
return (wa[0] * xa[0] + wa[1] * xa[1]) / ya < 0.9;
});
}
function o(ra, sa, ta, ua, va) {
va = va || {};
var wa = l(sa), xa = ta.length, ya, za, Aa = va.semLinha ? null : n(wa);
for (za = 0; za < (ua ? xa : xa - 1); za++) {
var Ba = ta[za], Ca = ta[(za + 1) % xa];
for (ya = 0; ya < wa.length; ya++) {
var Da = wa[ya], Ea = wa[(ya + 1) % wa.length];
h(ra, [Ba(Da[0], Da[1]), Ba(Ea[0], Ea[1]), Ca(Ea[0], Ea[1]), Ca(Da[0], Da[1])]);
if (Aa && Aa[ya]) g(ra, Ba(Da[0], Da[1]), Ca(Da[0], Da[1]));
}
}
if (Aa) for (za = 0; za < xa; za++) {
if (va.semJunta && (ua || (za && za < xa - 1))) continue;
for (ya = 0; ya < wa.length; ya++) g(ra, ta[za](wa[ya][0], wa[ya][1]), ta[za](wa[(ya + 1) % wa.length][0], wa[(ya + 1) % wa.length][1]));
}
if (!ua) {
var Fa = m(wa);
Fa.forEach(function (Ga) { h(ra, [ta[0](wa[Ga[2]][0], wa[Ga[2]][1]), ta[0](wa[Ga[1]][0], wa[Ga[1]][1]), ta[0](wa[Ga[0]][0], wa[Ga[0]][1])]); });
Fa.forEach(function (Ga) { h(ra, [ta[xa - 1](wa[Ga[0]][0], wa[Ga[0]][1]), ta[xa - 1](wa[Ga[1]][0], wa[Ga[1]][1]), ta[xa - 1](wa[Ga[2]][0], wa[Ga[2]][1])]); });
}
}
function p(ra, sa, ta, ua, va) {
var wa = ua === 3 ? [
function (xa, ya) { return [sa.x0 - xa, sa.y0, ya]; }, function (xa, ya) { return [sa.x0 - xa, sa.y1 + xa, ya]; },
function (xa, ya) { return [sa.x1 + xa, sa.y1 + xa, ya]; }, function (xa, ya) { return [sa.x1 + xa, sa.y0, ya]; }] : [
function (xa, ya) { return [sa.x0 - xa, sa.y0 - xa, ya]; }, function (xa, ya) { return [sa.x0 - xa, sa.y1 + xa, ya]; },
function (xa, ya) { return [sa.x1 + xa, sa.y1 + xa, ya]; }, function (xa, ya) { return [sa.x1 + xa, sa.y0 - xa, ya]; }];
o(ra, ta, wa, ua !== 3, va);
}
function q(ra, sa, ta, ua, va, wa) {
if (va < ua) { var xa = ua; ua = va; va = xa; }
function ya(za) { return ta === "x" ? function (Aa, Ba) { return [za, Aa, Ba]; } : ta === "y" ? function (Aa, Ba) { return [Ba, za, Aa]; } : function (Aa, Ba) { return [Aa, Ba, za]; }; }
o(ra, sa, [ya(ua), ya(va)], false, wa);
}
var r = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
function s(ra) {
var sa = Math.abs(ra[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], ta = d(sa, ra), ua = Math.sqrt(e(ta, ta)) || 1; ta = [ta[0] / ua, ta[1] / ua, ta[2] / ua];
return [ta, d(ra, ta)];
}
function t(ra, sa, ta, ua, va, wa, xa) {
var ya = r[ta].map(function (Ha) { return Ha * (ua < 0 ? -1 : 1); }), za = s(ya), Aa, Ba;
function Ca(Ha, Ia, Ja) { var Ka = 2 * Math.PI * Ja / wa, La = Math.cos(Ka) * Ha, Ma = Math.sin(Ka) * Ha; return [sa[0] + ya[0] * Ia + za[0][0] * La + za[1][0] * Ma, sa[1] + ya[1] * Ia + za[0][1] * La + za[1][1] * Ma, sa[2] + ya[2] * Ia + za[0][2] * La + za[1][2] * Ma]; }
for (Aa = 0; Aa + 1 < va.length; Aa++) {
var Da = va[Aa], Ea = va[Aa + 1], Fa = ra.v.length / 3;
for (Ba = 0; Ba < wa; Ba++) f(ra, Ca(Da[0], Da[1], Ba));
for (Ba = 0; Ba < wa; Ba++) f(ra, Ca(Ea[0], Ea[1], Ba));
for (Ba = 0; Ba < wa; Ba++) { var Ga = (Ba + 1) % wa; if (Da[0] > 1e-6) ra.f.push(Fa + Ba, Fa + Ga, Fa + wa + Ga); if (Ea[0] > 1e-6) ra.f.push(Fa + Ba, Fa + wa + Ga, Fa + wa + Ba); }
}
if (xa != null) for (Ba = 0; Ba < wa; Ba++) g(ra, Ca(va[xa][0], va[xa][1], Ba), Ca(va[xa][0], va[xa][1], Ba + 1));
}
function u(ra, sa, ta, ua, va) {
var wa = [], xa, ya;
for (xa = 0; xa < sa.length; xa++) {
var za = c(sa[Math.min(sa.length - 1, xa + 1)], sa[Math.max(0, xa - 1)]), Aa = Math.sqrt(e(za, za)) || 1; za = [za[0] / Aa, za[1] / Aa, za[2] / Aa];
var Ba = s(za), Ca = [];
for (ya = 0; ya < va; ya++) { var Da = 2 * Math.PI * ya / va, Ea = Math.cos(Da) * ta, Fa = Math.sin(Da) * ua; Ca.push([sa[xa][0] + Ba[0][0] * Ea + Ba[1][0] * Fa, sa[xa][1] + Ba[0][1] * Ea + Ba[1][1] * Fa, sa[xa][2] + Ba[0][2] * Ea + Ba[1][2] * Fa]); }
wa.push(Ca);
}
var Ga = ra.v.length / 3; wa.forEach(function (Ia) { Ia.forEach(function (Ja) { f(ra, Ja); }); });
for (xa = 0; xa + 1 < wa.length; xa++) for (ya = 0; ya < va; ya++) { var Ha = (ya + 1) % va; ra.f.push(Ga + xa * va + ya, Ga + xa * va + Ha, Ga + (xa + 1) * va + Ha, Ga + xa * va + ya, Ga + (xa + 1) * va + Ha, Ga + (xa + 1) * va + ya); }
h(ra, wa[0].slice().reverse()); h(ra, wa[wa.length - 1]);
}
function v(ra, sa, ta, ua, va, wa) {
var xa = { id: ra, nome: sa, forma: "malha", x: 0, y: 0, z: 0, v: va.v, f: va.f, suave: true, linhas: va.l, material: ta, cor: "", esq: true };
if (ua) xa.parte = ua;
if (va.pega) xa.pega = va.pega; if (va.dobras) xa.dobras = va.dobras;
if (wa) Object.keys(wa).forEach(function (ya) { xa[ya] = wa[ya]; });
return xa;
}
var w = "Metal cromado", x = "Borracha preta";
function y(ra, sa, ta, ua, va, wa, xa, ya, za) {
var Aa = 0.012, Ba = va / 2, Ca = va / 2 - wa - 0.003, Da = 0.0015;
var Ea = [[0, Ba], [ua, Ba], [ua, -Ba], [-Aa + Da, -Ba], [-Aa, -Ba + Da], [-Aa, Ca - Da], [-Aa + Da, Ca], [0, Ca]];
p(ra, { x0: -sa / 2, x1: sa / 2, y0: 0, y1: ta }, Ea.map(function (Fa) { return [Fa[0], Fa[1] * xa]; }), 3, { semJunta: true });
[1, -1].forEach(function (Fa) {
var Ga = 0.006, Ha = va / 2;
p(ra, { x0: -sa / 2, x1: sa / 2, y0: 0, y1: ta }, [[Ga, Ha], [Ga + ya, Ha], [Ga + ya, Ha + za * 0.75], [Ga + ya - 0.004, Ha + za], [Ga + 0.013, Ha + za], [Ga + 0.009, Ha + za * 0.7], [Ga + 0.002, Ha + za * 0.55], [Ga, Ha + za * 0.35]].map(function (Ia) { return [Ia[0], Ia[1] * Fa]; }), 3);
});
}
function z(ra, sa, ta, ua, va, wa) {
(ra.dobras = ra.dobras || []).push({ x: sa, z: ua + va * 0.004, s: va, m1: wa, ys: [0.20, ta / 2, ta - 0.20] });
[0.20, ta / 2, ta - 0.20].forEach(function (xa) {
t(ra, [sa, xa - 0.044, ua + va * 0.004], "y", 1, [[0, 0], [0.006, 0], [0.006, 0.0285], [0.0053, 0.0285], [0.0053, 0.0295], [0.006, 0.0295], [0.006, 0.0585], [0.0053, 0.0585], [0.0053, 0.0595], [0.006, 0.0595], [0.006, 0.088], [0, 0.088]], 10);
j(ra, sa, sa + wa * 0.0022, xa - 0.044, xa + 0.044, ua - va * 0.030, ua + va * 0.002, 0, true);
});
}
function A(ra, sa, ta, ua, va, wa) {
ra.pega = { x: sa, y: ta, zA: ua, zB: va, dir: wa, borda: sa - wa * 0.065 };
[[Math.max(ua, va), 1], [Math.min(ua, va), -1]].forEach(function (xa) {
var ya = xa[0], za = xa[1], Aa = 0.026;
t(ra, [sa, ta, ya], "z", za, [[0, 0], [Aa, 0], [Aa, 0.005], [Aa - 0.003, 0.008], [0, 0.008]], 20, 2);
t(ra, [sa, ta, ya + za * 0.008], "z", za, [[0.0095, 0], [0.0085, 0.028]], 10);
u(ra, [[sa - wa * 0.010, ta, ya + za * 0.044], [sa + wa * 0.004, ta, ya + za * 0.045], [sa + wa * 0.060, ta, ya + za * 0.047], [sa + wa * 0.112, ta, ya + za * 0.045], [sa + wa * 0.124, ta, ya + za * 0.041]], 0.0065, 0.0095, 8);
t(ra, [sa, ta - 0.066, ya], "z", za, [[0, 0], [Aa, 0], [Aa, 0.004], [Aa - 0.003, 0.007], [0, 0.007]], 20, 2);
t(ra, [sa, ta - 0.063, ya + za * 0.007], "z", za, [[0.0082, 0], [0.0082, 0.002], [0, 0.002]], 10, 1);
j(ra, sa - 0.0035, sa + 0.0035, ta - 0.082, ta - 0.066, ya + za * 0.0068, ya + za * 0.009, 0, true);
});
}
function B(ra, sa, ta, ua, va, wa) { if (ra.pega) ra.pega.borda = sa; var xa = (ua + va) / 2; j(ra, sa, sa + wa * 0.0014, ta - 0.115, ta + 0.055, xa - 0.011, xa + 0.011, 0, true); }
function C(ra, sa, ta, ua, va, wa, xa, ya) {
var za = Math.max(2, Math.round((ta.y1 - ta.y0) / xa)), Aa = (ta.y1 - ta.y0) / za, Ba = ua + wa * va / 2, Ca = ua - wa * va / 2, Da = Ca - Ba, Ea = Math.min(0.007, Aa * 0.2), Fa;
for (Fa = 0; Fa < za; Fa++) {
var Ga = ta.y0 + Fa * Aa, Ha = Ga + Math.min(ya, Aa * 0.4), Ia = Math.min(Ga + Aa + Ea, ta.y1), Ja = [Ha, Ba + Da * 0.04], Ka = [Ia, Ca];
q(ra, [[Ga, Ba], [Ha - 0.0012, Ba], Ja, Ka, [Ia - Ea, Ca], [Ga, Ba + Da * 0.16]], "x", ta.x0 - 0.001, ta.x1 + 0.001, { semLinha: true });
g(ra, [ta.x0, Ga, Ba], [ta.x1, Ga, Ba]); g(ra, [ta.x0, Ha, Ba], [ta.x1, Ha, Ba]);
if (Fa + 1 === za) break;
var La = [Ja[0] + (Ka[0] - Ja[0]) * 0.5 + 0.0012, Ja[1] + (Ka[1] - Ja[1]) * 0.5], Ma = [Ka[0] - (Ka[0] - Ja[0]) * 0.03 + 0.0012, Ka[1] - (Ka[1] - Ja[1]) * 0.03], Na = [[ta.x0, La[0], La[1]], [ta.x1, La[0], La[1]], [ta.x1, Ma[0], Ma[1]], [ta.x0, Ma[0], Ma[1]]];
h(sa, wa > 0 ? Na : Na.reverse());
}
}
var D = ["Lisa", "Frisada", "Almofadada", "Com vidro", "Veneziana", "Ripada"];
function E(ra, sa, ta, ua, va) {
var wa = ua.x0, xa = ua.x1, ya = ua.y0, za = ua.y1, Aa = Math.min(ua.z0, ua.z1), Ba = Math.max(ua.z0, ua.z1), Ca = (Aa + Ba) / 2, Da = xa - wa, Ea = za - ya, Fa;
var Ga = 0.0015, Ha = Math.min(0.11, Da * 0.2);
if (va === 1) {
var Ia = 5, Ja = Ea / Ia;
j(ra, wa, xa, ya, za, Aa + 0.0032, Ba - 0.0032, 0, true);
for (Fa = 0; Fa < Ia; Fa++) j(ra, wa, xa, ya + Fa * Ja + (Fa ? 0.0025 : 0), ya + (Fa + 1) * Ja - (Fa < Ia - 1 ? 0.0025 : 0), Aa, Ba, 0.003);
return;
}
if (va === 5) {
var Ka = Math.max(4, Math.round((Da + 0.015) / 0.05)), La = (Da + 0.015) / Ka;
j(ta.fresta, wa + 0.001, xa - 0.001, ya + 0.001, za - 0.001, Aa + 0.009, Ba - 0.009, 0, true);
for (Fa = 0; Fa < Ka; Fa++) j(ra, wa + Fa * La, wa + (Fa + 1) * La - 0.015, ya, za, Aa, Ba, 0.002);
return;
}
if (va === 2 || va === 3 || va === 4) {
var Ma = Math.min(0.20, Ea * 0.1), Na = Ha, Oa = ya + 0.98;
j(ra, wa, wa + Ha, ya, za, Aa, Ba, Ga); j(ra, xa - Ha, xa, ya, za, Aa, Ba, Ga);
j(ra, wa + Ha, xa - Ha, ya, ya + Ma, Aa, Ba, Ga); j(ra, wa + Ha, xa - Ha, za - Na, za, Aa, Ba, Ga);
if (va !== 4 || Ea > 1.7) j(ra, wa + Ha, xa - Ha, Oa - 0.07, Oa + 0.07, Aa, Ba, Ga);
var Pa = wa + Ha, Qa = xa - Ha, Ra = [[ya + Ma, Oa - 0.07], [Oa + 0.07, za - Na]];
if (va === 4 && !(Ea > 1.7)) Ra = [[ya + Ma, za - Na]];
if (va === 4) {
Ra.forEach(function (Sa) {
C(ta.palheta, ta.fresta, { x0: Pa, x1: Qa, y0: Sa[0], y1: Sa[1] }, Ca, Ba - Aa - 0.006, ua.fora < 0 ? -1 : 1, 0.044, 0.010);
});
return;
}
Ra.forEach(function (Sa, Ta) {
if (va === 3 && Ta === 1) {
j(sa, Pa, Qa, Sa[0], Sa[1], Ca - 0.002, Ca + 0.002, 0);
[1, -1].forEach(function (Xa) {
var Ya = Xa > 0 ? Ba : Aa;
p(ra, { x0: Pa + 0.014, x1: Qa - 0.014, y0: Sa[0] + 0.014, y1: Sa[1] - 0.014 }, [[0, Ca + Xa * 0.002], [0.014, Ca + Xa * 0.002], [0.014, Ya - Xa * 0.003], [0.009, Ya - Xa * 0.003]], 4);
});
return;
}
var Ua = Qa - Pa > 0.42 ? 2 : 1, Va = (Qa - Pa - (Ua - 1) * 0.08) / Ua, Wa;
if (Ua === 2) j(ra, Pa + Va, Pa + Va + 0.08, Sa[0], Sa[1], Aa, Ba, Ga);
for (Wa = 0; Wa < Ua; Wa++) F(ra, Pa + Wa * (Va + 0.08), Pa + Wa * (Va + 0.08) + Va, Sa[0], Sa[1], Ca, 0.007, (Ba - Aa) / 2 - 0.003, Math.min(0.045, Va * 0.2));
});
return;
}
j(ra, wa, xa, ya, za, Aa, Ba, Ga);
}
function F(ra, sa, ta, ua, va, wa, xa, ya, za) {
var Aa = [(sa + ta) / 2, (ua + va) / 2, wa];
function Ba(Fa, Ga) { return [[sa + Fa, ua + Fa, Ga], [ta - Fa, ua + Fa, Ga], [ta - Fa, va - Fa, Ga], [sa + Fa, va - Fa, Ga]]; }
[1, -1].forEach(function (Fa) {
var Ga = Ba(0, wa + Fa * xa), Ha = Ba(za * 0.25, wa + Fa * xa), Ia = Ba(za, wa + Fa * ya), Ja;
for (Ja = 0; Ja < 4; Ja++) { var Ka = (Ja + 1) % 4; i(ra, [Ga[Ja], Ga[Ka], Ha[Ka], Ha[Ja]], Aa); i(ra, [Ha[Ja], Ha[Ka], Ia[Ka], Ia[Ja]], Aa); g(ra, Ia[Ja], Ia[Ka]); g(ra, Ha[Ja], Ha[Ka]); }
i(ra, Ia, Aa);
});
var Ca = Ba(0, wa + xa), Da = Ba(0, wa - xa), Ea; for (Ea = 0; Ea < 4; Ea++) i(ra, [Ca[Ea], Ca[(Ea + 1) % 4], Da[(Ea + 1) % 4], Da[Ea]], Aa);
}
function G(ra, sa, ta, ua, va, wa) {
var xa = 0.0022, ya = 0.014, za = [[ta, -ua / 2], [0, -ua / 2]], Aa = ua / va, Ba;
for (Ba = 0; Ba < va; Ba++) {
var Ca = -ua / 2 + Ba * Aa + (Ba ? xa / 2 : xa), Da = -ua / 2 + (Ba + 1) * Aa - (Ba < va - 1 ? xa / 2 : xa);
za.push([0, Ca], [ya, Ca], [ya, Da], [0, Da]);
}
za.push([0, ua / 2], [ta, ua / 2]);
p(ra, sa, za, wa);
}
function H(ra, sa, ta, ua, va, wa, xa, ya, za) {
za = za || {};
var Aa = xa / 2, Ba = 0.0025, Ca = { x0: ua.x0 + va, x1: ua.x1 - va, y0: ua.y0 + (za.baixo || va), y1: ua.y1 - va };
p(ra, { x0: ua.x0 + va, x1: ua.x1 - va, y0: ua.y0 + va, y1: ua.y1 - va }, [[0, wa - Aa + 0.002], [0.002, wa - Aa], [va - 0.0008, wa - Aa], [va, wa - Aa + 0.0008], [va, wa + Aa - 0.0008], [va - 0.0008, wa + Aa], [0.002, wa + Aa], [0, wa + Aa - 0.002]], 4);
if (za.baixo > va) j(ra, ua.x0 + va, ua.x1 - va, ua.y0 + va - 0.001, ua.y0 + za.baixo, wa - Aa + 0.001, wa + Aa - 0.001, 0.0008);
if (za.meio) j(ra, ua.x0 + va, ua.x1 - va, za.meio - va / 2, za.meio + va / 2, wa - Aa + 0.001, wa + Aa - 0.001, 0.0008);
[1, -1].forEach(function (Da) { p(sa, { x0: Ca.x0 + Ba, x1: Ca.x1 - Ba, y0: Ca.y0 + Ba, y1: Ca.y1 - Ba }, [[0, wa + Da * ya / 2], [Ba, wa + Da * ya / 2], [Ba, wa + Da * (ya / 2 + 0.003)], [0, wa + Da * (ya / 2 + 0.002)]], 4, { semLinha: true }); });
j(ta, Ca.x0, Ca.x1, Ca.y0, Ca.y1, wa - ya / 2, wa + ya / 2, 0);
return Ca;
}
function I(ra, sa, ta, ua, va, wa, xa) {
j(ra, ta - 0.013, ta + 0.013, ua - xa / 2, ua + xa / 2, va, va + wa * 0.003, 0.0008);
j(sa, ta - 0.008, ta + 0.008, ua - xa / 2 + 0.010, ua + xa / 2 - 0.010, va + wa * 0.0026, va + wa * 0.0034, 0, true);
}
function J(ra, sa, ta, ua, va) {
j(ra, sa - 0.011, sa + 0.011, ta - 0.035, ta + 0.035, ua, ua + va * 0.007, 0.0015);
j(ra, sa - 0.007, sa + 0.007, ta - 0.006, ta + 0.026, ua + va * 0.007, ua + va * 0.016, 0.002);
}
function K(ra, sa, ta, ua, va) {
var wa = -ua / 2 - 0.012, xa = ua / 2 + 0.030, ya = 0.020, za = 0.003, Aa = za - (xa - wa) * 0.012, Ba = va < 0 ? -1 : 1;
q(ra, [[ta - ya, wa], [ta + za - 0.001, wa], [ta + za, wa + 0.001], [ta + Aa, xa - 0.002], [ta + Aa - 0.002, xa], [ta - ya, xa], [ta - ya, xa - 0.010], [ta - ya + 0.005, xa - 0.010], [ta - ya + 0.005, xa - 0.016], [ta - ya, xa - 0.016]].map(function (Ca) { return [Ca[0], Ca[1] * Ba]; }), "x", -sa / 2 - 0.02, sa / 2 + 0.02);
}
function L(ra, sa, ta, ua, va, wa, xa, ya, za) {
var Aa = b(), Ba = b(), Ca = { palheta: b(), fresta: b() }, Da = ua.replace(/^Folha/, "da folha");
E(Aa, Ba, Ca, xa, ya); if (za) za(Aa);
ra.push(v(ta, ua, va, wa, Aa));
if (Ba.f.length) ra.push(v("v" + ta, "Vidro " + Da, O(sa.Material_vidro, "Vidro"), wa, Ba));
if (Ca.palheta.f.length) ra.push(v("p" + ta, "Palhetas " + Da, va, wa, Ca.palheta, { trato: "deitado" }));
if (Ca.fresta.f.length) ra.push(v("s" + ta, "Fundo " + Da, va, wa, Ca.fresta, { trato: "fresta" }));
}
function M(ra, sa) { ra = +ra; return isFinite(ra) ? ra : sa; }
function N(ra) { return +ra < 0 ? -1 : 1; }
function O(ra, sa) { ra = String(ra == null ? "" : ra).trim(); return ra || sa; }
var P = {
"ra-porta-giro": function (ra) {
var sa = M(ra.Largura, 0.8), ta = M(ra.Altura, 2.1), ua = M(ra.Espessura_folha, 0.035), va = M(ra.Batente, 0.05), wa = M(ra.Espessura_parede, 0.15), xa = N(ra.Lado_folha), ya = N(ra.Sinal_mao);
var za = Math.round(M(ra.Modelo_folha, 0)), Aa = O(ra.Material_batente, "Madeira"), Ba = O(ra.Material_folha, "Madeira"), Ca = xa * wa / 2, Da = xa * (wa / 2 - ua);
var Ea = b(), Fa = b(), Ga = b(), Ha;
y(Ea, sa, ta, va, wa, ua, xa, M(ra.Guarnicao_larg, va), M(ra.Guarnicao_esp, 0.012));
z(Fa, -ya * (sa / 2 - 0.003), ta, Ca, xa, -ya);
var Ia = za >= 2 && za <= 4 ? Math.min(0.11, sa * 0.2) / 2 : 0.065;
A(Ga, ya * (sa / 2 - 0.003 - Ia), 1.05, Ca, Da, -ya); B(Ga, ya * (sa / 2 - 0.003), 1.05, Ca, Da, ya);
Ha = [v("be", "Batente e guarnição", Aa, "", Ea)];
L(Ha, ra, "fo", "Folha", Ba, "folha", { x0: -sa / 2 + 0.003, x1: sa / 2 - 0.003, y0: 0.008, y1: ta - 0.004, z0: Ca, z1: Da, fora: -xa }, za);
return Ha.concat([v("dob0", "Dobradiças", w, "", Fa), v("ma", "Maçaneta e fechadura", w, "folha", Ga)]);
},
"ra-porta-giro-2f": function (ra) {
var sa = M(ra.Largura, 1.4), ta = M(ra.Altura, 2.1), ua = M(ra.Espessura_folha, 0.035), va = M(ra.Batente, 0.05), wa = M(ra.Espessura_parede, 0.15), xa = R(ra.Abre_para_fora) ? 1 : -1;
var ya = Math.round(M(ra.Modelo_folha, 0)), za = O(ra.Material_batente, "Madeira"), Aa = O(ra.Material_folha, "Madeira"), Ba = xa * wa / 2, Ca = xa * (wa / 2 - ua), Da, Ea = b(), Fa = b();
y(Ea, sa, ta, va, wa, ua, xa, M(ra.Guarnicao_larg, va), M(ra.Guarnicao_esp, 0.012));
z(Fa, -sa / 2 + 0.003, ta, Ba, xa, -1); z(Fa, sa / 2 - 0.003, ta, Ba, xa, 1);
Da = [v("be", "Batente e guarnição", za, "", Ea), v("dobe0", "Dobradiças", w, "", Fa)];
[["fe", "folha_e", "esquerda", -1, "mae"], ["fd", "folha_d", "direita", 1, "mad"]].forEach(function (Ga) {
var Ha = b(), Ia = Ga[3], Ja = Ia < 0 ? -sa / 2 + 0.003 : 0.0015, Ka = Ia < 0 ? -0.0015 : sa / 2 - 0.003, La = Ka - Ja;
L(Da, ra, Ga[0], "Folha " + Ga[2], Aa, Ga[1], { x0: Ja, x1: Ka, y0: 0.008, y1: ta - 0.004, z0: Ba, z1: Ca, fora: -xa }, ya, Ia < 0 ? function (Na) { j(Na, -0.020, 0.020, 0.008, ta - 0.004, Ba, Ba + xa * 0.010, 0.002); } : null);
var Ma = ya >= 2 && ya <= 4 ? Math.min(0.11, La * 0.2) / 2 : 0.065;
A(Ha, Ia * (0.0015 + Ma), 1.05, Ba + (Ia < 0 ? 0 : 0), Ca, Ia); Ha.pega.borda = Ia * 0.0015;
Da.push(v(Ga[4], "Maçaneta da folha " + Ga[2], w, Ga[1], Ha));
});
return Da;
},
"ra-porta-correr": function (ra) {
var sa = M(ra.Largura, 1.6), ta = M(ra.Altura, 2.1), ua = M(ra.Marco, 0.05), va = Math.max(0.03, M(ra.Perfil_folha, 0.04)), wa = N(ra.Lado_folha), xa = N(ra.Sinal_mao), ya = 0.096, za = ya / 4, Aa = 0.030;
var Ba = O(ra.Material_marco, "Alumínio"), Ca = O(ra.Material_folha, "Vidro"), Da = b(), Ea;
G(Da, { x0: -sa / 2 + ua, x1: sa / 2 - ua, y0: 0, y1: ta - ua }, ua, ya, 2, 3);
Q(Da, sa - 2 * ua, 0, ya, 2);
Ea = [v("me", "Marco e trilho", Ba, "", Da)];
var Fa = (sa - 2 * ua) / 2 + 0.04 - 0.012;
[["f1", "folha1", -xa, wa], ["f2", "", xa, -wa]].forEach(function (Ga, Ha) {
var Ia = b(), Ja = b(), Ka = b(), La = b(), Ma = Ga[2] * (sa - 2 * ua) / 4, Na = Ga[3] * za, Oa;
Ma = Ga[2] * ((sa - 2 * ua) / 2 - Fa / 2 + 0.010);
Oa = { x0: Ma - Fa / 2, x1: Ma + Fa / 2, y0: 0.014, y1: ta - ua + 0.010 };
H(Ia, Ja, Ka, Oa, va, Na, Aa, 0.006, { baixo: va + 0.035 });
[1, -1].forEach(function (Pa) { I(La, Ja, Ga[2] > 0 ? Oa.x1 - va / 2 - 0.004 : Oa.x0 + va / 2 + 0.004, 1.02, Na + Pa * Aa / 2, Pa, 0.17); });
Ea.push(v(Ga[0], "Folha " + (Ha + 1) + " (vidro)", Ca, Ga[1], Ka), v("pe" + (Ha + 1), "Quadro da folha " + (Ha + 1), Ba, Ga[1], Ia), v("bo" + (Ha + 1), "Borracha da folha " + (Ha + 1), x, Ga[1], Ja), v("pu" + (Ha + 1), "Puxador da folha " + (Ha + 1), w, Ga[1], La));
});
return Ea;
},
"ra-janela-correr": function (ra) {
var sa = M(ra.Largura, 1.2), ta = M(ra.Altura, 1), ua = M(ra.Peitoril, 1.1), va = M(ra.Marco, 0.045), wa = M(ra.Espessura_parede, 0.15), xa = Math.max(0.025, M(ra.Perfil_folha, 0.03)) + 0.006, ya = N(ra.Lado_folha), za = N(ra.Sinal_mao), Aa = 0.078, Ba = 0.024, Ca = Aa / 4;
var Da = O(ra.Material_marco, "Alumínio"), Ea = O(ra.Material_vidro, "Vidro"), Fa = b(), Ga;
G(Fa, { x0: -sa / 2 + va, x1: sa / 2 - va, y0: ua + va, y1: ua + ta - va }, va, Aa, 2, 4);
Ga = [v("mi", "Marco com trilhos", Da, "", Fa)];
var Ha = sa - 2 * va, Ia = Ha / 2 + xa / 2 + 0.010;
[["v1", "folha1", -za, ya], ["v2", "", za, -ya]].forEach(function (Ka, La) {
var Ma = b(), Na = b(), Oa = b(), Pa = Ka[3] * Ca, Qa = Ka[2] * (Ha / 2 + 0.010), Ra = { x0: Math.min(Qa, Qa - Ka[2] * Ia), x1: Math.max(Qa, Qa - Ka[2] * Ia), y0: ua + va - 0.010, y1: ua + ta - va + 0.010 };
H(Ma, Na, Oa, Ra, xa, Pa, Ba, 0.004);
Ga.push(v(Ka[0], "Folha " + (La + 1) + " (vidro)", Ea, Ka[1], Oa), v("fe" + (La + 1), "Quadro da folha " + (La + 1), Da, Ka[1], Ma), v("bo" + (La + 1), "Borracha da folha " + (La + 1), x, Ka[1], Na));
if (Ka[3] < 0) { var Sa = b(); J(Sa, 0, ua + ta / 2, Pa - Ba / 2, -1); Ga.push(v("fc", "Fecho", w, Ka[1], Sa)); }
});
if (R(ra.Com_pingadeira)) { var Ja = b(); K(Ja, sa, ua, wa); Ga.push(v("pi", "Peitoril com pingadeira", "Granito", "", Ja)); }
return Ga;
},
"ra-janela-basculante": function (ra) {
var sa = M(ra.Largura, 0.6), ta = M(ra.Altura, 0.6), ua = M(ra.Peitoril, 1.5), va = M(ra.Marco, 0.04), wa = M(ra.Espessura_parede, 0.15), xa = Math.max(0.02, M(ra.Perfil_folha, 0.025)), ya = 0.062, za = 0.022;
var Aa = O(ra.Material_marco, "Alumínio"), Ba = O(ra.Material_vidro, "Vidro"), Ca = b(), Da, Ea = (ta - 2 * va) / 2, Fa = b();
p(Ca, { x0: -sa / 2 + va, x1: sa / 2 - va, y0: ua + va, y1: ua + ta - va }, [[0, -ya / 2], [va, -ya / 2], [va, ya / 2], [0, ya / 2], [0, ya / 2 - 0.0025], [0.010, ya / 2 - 0.0025], [0.010, za / 2 + 0.002], [-0.006, za / 2 + 0.002], [-0.006, za / 2 - 0.0005], [0.010, za / 2 - 0.0005], [0.010, -ya / 2 + 0.0025], [0, -ya / 2 + 0.0025]], 4);
j(Ca, -sa / 2 + va - 0.002, sa / 2 - va + 0.002, ua + ta / 2 - 0.006, ua + ta / 2 + 0.006, -ya / 2 + 0.006, ya / 2 - 0.006, 0.001);
Da = [v("mi", "Marco", Aa, "", Ca)];
[["v1", "folha_inf", ua + va], ["v2", "folha_sup", ua + ta / 2]].forEach(function (Ha, Ia) {
var Ja = b(), Ka = b(), La = b(), Ma = { x0: -sa / 2 + va + 0.002, x1: sa / 2 - va - 0.002, y0: Ha[2] + (Ia ? 0.007 : 0.002), y1: Ha[2] + Ea - (Ia ? 0.002 : 0.007) };
H(Ja, Ka, La, Ma, xa, -0.002, za, 0.004);
Da.push(v(Ha[0], "Folha " + (Ia ? "superior" : "inferior") + " (vidro)", Ba, Ha[1], La), v("be" + (Ia + 1), "Quadro da folha " + (Ia ? "superior" : "inferior"), Aa, Ha[1], Ja), v("bo" + (Ia + 1), "Borracha da folha " + (Ia ? "superior" : "inferior"), x, Ha[1], Ka));
});
j(Fa, sa / 2 - va - 0.020, sa / 2 - va - 0.004, ua + ta / 2 - 0.045, ua + ta / 2 + 0.030, -ya / 2 - 0.006, -ya / 2 + 0.004, 0.0015);
u(Fa, [[sa / 2 - va - 0.012, ua + ta / 2 + 0.010, -ya / 2 - 0.004], [sa / 2 - va - 0.012, ua + ta / 2 - 0.020, -ya / 2 - 0.018], [sa / 2 - va - 0.012, ua + ta / 2 - 0.075, -ya / 2 - 0.022]], 0.004, 0.006, 8);
Da.push(v("fe", "Alavanca", w, "", Fa));
if (R(ra.Com_pingadeira)) { var Ga = b(); K(Ga, sa, ua, wa); Da.push(v("pi", "Peitoril com pingadeira", "Granito", "", Ga)); }
return Da;
}
};
function Q(ra, sa, ta, ua, va) {
var wa = ua / va, xa; j(ra, -sa / 2, sa / 2, ta, ta + 0.006, -ua / 2, ua / 2, 0.001);
for (xa = 0; xa < va; xa++) { var ya = -ua / 2 + (xa + 0.5) * wa; j(ra, -sa / 2, sa / 2, ta + 0.006, ta + 0.015, ya - 0.002, ya + 0.002, 0.0008); }
}
function R(ra) { return ra === true || ra === 1 || ra === "1" || /^(sim|true)$/i.test(String(ra)); }
var S = {};
function T(ra) { try { return JSON.stringify(ra.solidos); } catch (sa) { return ""; } }
function U() { return a.FamiliasRA || (typeof require === "function" ? (function () { try { return require("./familiasra.js"); } catch (ra) { return null; } })() : null); }
function V(ra) {
if (S[ra]) return S[ra];
var sa = U(), ta = sa && sa.obter ? sa.obter(ra, true) : null, ua = { sol: {}, partes: {}, hoje: null, temParam: {} };
if (!ta) return ua;
ua.sol[T(ta)] = 1; ua.hoje = ta.partesMoveis || null;
var va = sa.legado ? sa.legado(ra) : null;
if (va) { va.solidos.forEach(function (wa) { ua.sol[wa] = 1; }); va.partes.forEach(function (wa) { ua.partes[wa] = 1; }); }
return (S[ra] = ua);
}
function W(ra) { return [ra.esquadria, ra.id, ra.mob, ra.famBase].filter(function (sa) { return sa && P[sa]; }); }
function X(ra) {
if (!ra || (ra.categoria !== "porta" && ra.categoria !== "janela") || ra.geometria) return "";
var sa = W(ra); if (!sa.length) return "";
var ta = T(ra);
for (var ua = 0; ua < sa.length; ua++) if (V(sa[ua]).sol[ta]) return sa[ua];
return "";
}
function Y(ra) {
var sa = X(ra); if (!sa) return null;
var ta = V(sa), ua; try { ua = JSON.stringify(ra.partesMoveis); } catch (wa) { return null; }
if (!ta.partes[ua] || !ta.hoje || ua === JSON.stringify(ta.hoje)) return null;
var va = {}; (ra.solidos || []).forEach(function (wa) { va[String(wa.id)] = 1; });
return JSON.parse(JSON.stringify(ta.hoje)).map(function (wa) { wa.solidos = (wa.solidos || []).filter(function (xa) { return va[String(xa)]; }); return wa; });
}
var Z = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function _(ra) { return typeof Float32Array !== "undefined" ? new Float32Array(ra) : ra; }
function $(ra) {
if (!ra || !ra.esquadria || !P[ra.esquadria]) return null;
var sa = Z ? Z.get(ra) : ra._esq; if (sa) return sa.solidos;
var ta;
try { ta = P[ra.esquadria](ra.valores || {}); } catch (va) { ta = null; }
if (ta) ta = ta.filter(function (va) { return va.f.length; });
if (!ta || !ta.length || ta.some(function (va) { return va.v.some(function (wa) { return !isFinite(wa); }); })) ta = null;
if (ta) ta.forEach(function (va) { va.linhas = _(va.linhas); });
var ua = a.FerragemPorta || (typeof require === "function" ? (function () { try { return require("./ferragemporta.js"); } catch (va) { return null; } })() : null);
if (ta && ua) { try { ta = ua.trocar(ta, ra) || ta; } catch (va) { } }
sa = { solidos: ta, planta: null }; if (Z) Z.set(ra, sa); else ra._esq = sa;
return ta;
}
var aa = 1.21;
function ba(ra, sa) {
var ta = [], ua = ra.v, va = ra.f, wa, xa;
for (wa = 0; wa < va.length; wa += 3) {
var ya = [], za = [va[wa], va[wa + 1], va[wa + 2]];
for (xa = 0; xa < 3; xa++) {
var Aa = za[xa] * 3, Ba = za[(xa + 1) % 3] * 3, Ca = ua[Aa + 1] + ra.y - sa, Da = ua[Ba + 1] + ra.y - sa;
if ((Ca > 0) === (Da > 0)) continue;
var Ea = Ca / (Ca - Da); ya.push([ua[Aa] + (ua[Ba] - ua[Aa]) * Ea + ra.x, ua[Aa + 2] + (ua[Ba + 2] - ua[Aa + 2]) * Ea + ra.z]);
}
if (ya.length === 2 && (Math.abs(ya[0][0] - ya[1][0]) > 1e-7 || Math.abs(ya[0][1] - ya[1][1]) > 1e-7)) ta.push(ya);
}
var Fa = function (Ja) { return Math.round(Ja[0] * 2e5) + "," + Math.round(Ja[1] * 2e5); }, Ga = {}, Ha = [], Ia = [];
ta.forEach(function (Ja, Ka) { [0, 1].forEach(function (La) { var Ma = Fa(Ja[La]); (Ga[Ma] = Ga[Ma] || []).push([Ka, La]); }); });
ta.forEach(function (Ja, Ka) {
if (Ha[Ka]) return; Ha[Ka] = 1;
var La = [Ja[0], Ja[1]], Ma = Fa(Ja[0]), Na = 0;
while (Fa(La[La.length - 1]) !== Ma && Na++ < 5000) {
var Oa = (Ga[Fa(La[La.length - 1])] || []).filter(function (Pa) { return !Ha[Pa[0]]; })[0]; if (!Oa) break;
Ha[Oa[0]] = 1; La.push(ta[Oa[0]][1 - Oa[1]]);
}
if (La.length > 3 && Fa(La[La.length - 1]) === Ma) { La.pop(); Ia.push(ca(La)); }
});
return Ia;
}
function ca(ra) {
var sa = ra.filter(function (ta, ua) { var va = ra[(ua + ra.length - 1) % ra.length], wa = ra[(ua + 1) % ra.length]; return Math.abs((ta[0] - va[0]) * (wa[1] - va[1]) - (ta[1] - va[1]) * (wa[0] - va[0])) > 1e-8; });
return sa.length > 2 ? sa : ra;
}
function da(ra) {
return !(+(ra.abertura || {}).peitoril > 0.05) && (ra.partesMoveis || []).some(function (sa) { return sa.movimento === "rotacao" && sa.eixoDir && Math.abs(sa.eixoDir[1]) > 0.9; });
}
function ea(ra) {
var sa = $(ra); if (!sa) return null;
var ta = Z ? Z.get(ra) : ra._esq; if (ta.planta) return ta.planta;
var ua = ra.abertura || {}, va = +ua.peitoril || 0, wa = va + (+ua.altura || 2.1) * (va > 0.05 ? 0.4 : 0.57), xa = [], ya = [], za = da(ra);
sa.forEach(function (Ca) {
if (Ca.material === x || Ca.trato === "fresta" || (za && Ca.parte)) return;
if (ga(ra) && Ca.id === "fo") { var Da = ja(Ca); xa.push({ pts: [[Da[0], Da[4]], [Da[3], Da[4]], [Da[3], Da[5]], [Da[0], Da[5]]], id: Ca.id, vidro: false }); return; }
if (Ca.id === "pi") {
var Ea = ja(Ca); ya.push([Ea[0], Ea[4], Ea[3], Ea[4]], [Ea[0], Ea[5], Ea[3], Ea[5]], [Ea[0], Ea[4], Ea[0], Ea[5]], [Ea[3], Ea[4], Ea[3], Ea[5]]); return;
}
ba(Ca, wa).forEach(function (Fa) { xa.push({ pts: Fa, id: Ca.id, vidro: /vidro/i.test(Ca.material) }); });
});
if (!za) { var Aa = +ua.largura || 0, Ba = 0; sa.forEach(function (Ca) { if (/^(me|mi)$/.test(Ca.id)) { var Da = ja(Ca); Ba = Math.max(Math.abs(Da[4]), Math.abs(Da[5])); } }); if (Aa && Ba) [-Ba, 0, Ba].forEach(function (Ca) { ya.push([-Aa / 2 + 0.02, Ca, Aa / 2 - 0.02, Ca]); }); }
return (ta.planta = { cortes: xa, linhas: ya, h: wa });
}
function fa(ra, sa) {
var ta = ra.angulo * Math.PI / 180, ua = Math.cos(ta), va = Math.sin(ta), wa = ra.eixoPonto;
return sa.map(function (xa) { var ya = xa[0] - wa[0], za = xa[1] - wa[2]; return [wa[0] + ya * ua + za * va, wa[2] - ya * va + za * ua]; });
}
function ga(ra) { return Math.round(+(ra.valores || {}).Modelo_folha || 0) === 5; }
function ha(ra) { var sa = (ra.valores || {}).Modelo_folha; sa = sa == null ? (/^ra-porta-giro/.test(ra.esquadria) ? 0 : 9) : Math.round(+sa || 0); return sa < 2 || sa === 5; }
function ia(ra) {
var sa = $(ra); if (!sa) return null;
var ta = Z ? Z.get(ra) : ra._esq; if (ta.aberta) return ta.aberta;
var ua = [], va = ha(ra);
(ra.partesMoveis || []).forEach(function (wa) {
if (wa.movimento !== "rotacao" || !wa.eixoDir || Math.abs(wa.eixoDir[1]) < 0.9) return;
var xa = wa.eixoPonto, ya = [], za;
for (za = 0; za < 8; za++) ya.push([xa[0] + 0.0065 * Math.cos(za * Math.PI / 4), xa[2] + 0.0065 * Math.sin(za * Math.PI / 4)]);
ua.push(ya);
sa.forEach(function (Aa) {
if (Aa.parte !== wa.id) return;
if (/^ma/.test(Aa.id)) ba(Aa, 1.052).forEach(function (Ba) { ua.push(fa(wa, Ba)); });
else if (Aa.material !== x && !Aa.trato && !va) ba(Aa, aa).forEach(function (Ba) { ua.push(fa(wa, Ba)); });
});
});
return (ta.aberta = ua);
}
function ja(ra) {
var sa = [Infinity, Infinity, 0, -Infinity, Infinity, -Infinity], ta;
for (ta = 0; ta < ra.v.length; ta += 3) { sa[0] = Math.min(sa[0], ra.v[ta]); sa[3] = Math.max(sa[3], ra.v[ta]); sa[1] = Math.min(sa[1], ra.v[ta + 1]); sa[4] = Math.min(sa[4], ra.v[ta + 2]); sa[5] = Math.max(sa[5], ra.v[ta + 2]); }
return sa;
}
var ka = ["Madeira", "Madeira clara", "Madeira freijó", "Madeira nogueira", "Madeira escura"], la = ["Laca branca", "Laca grafite", "Aço pintado cinza"],
ma = ["Alumínio", "Alumínio branco", "Alumínio preto", "Alumínio bronze"], na = ["Vidro", "Vidro incolor", "Vidro temperado", "Vidro fumê", "Vidro preto", "Vidro espelhado", "Vidro bronze", "Vidro azul", "Vidro verde", "Vidro jateado"],
oa = ["Metal cromado", "Metal preto", "Latão"];
function pa(ra, sa) {
var ta = String(ra || "").toLowerCase(), ua = String(sa || "").toLowerCase();
if (/vidro/.test(ta) || /vidro/.test(ua)) return na.slice();
if (/ferragem|puxador|trilho|ma[cç]aneta/.test(ta)) return oa.concat(ma);
if (/marco|perfil|persiana/.test(ta)) return ma.concat(ka, la);
return ka.concat(la, ma);
}
var qa = {
materiais: pa,
serve: X, partesDeHoje: Y, solidos: $, planta: ea, aberta: ia, cortar: ba, MODELOS: D, PECAS: P,
_int: { nova: b, caixa: j, quadro: p, prisma: q, torno: t, tubo: u, solido: v, marcoCanais: G, folhaVidro: H, palhetas: C, folhaMadeira: E, folhaDePau: L,
batenteMadeira: y, dobradicas: z, macaneta: A, testeira: B, concha: I, fecho: J, peitoril: K, trilho: Q, n: M, sinal: N, txtMat: O, simnao: R, CROMADO: w, BORRACHA: x }
};
a.EsquadriaReal = qa;
if (typeof require === "function") { try { require("./esquadriamodelos.js"); } catch (ra) { } }
if (typeof module !== "undefined" && module.exports) module.exports = qa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
