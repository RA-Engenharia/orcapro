/*RA:237e686914f6d2e60510477d7dcab8f4:3a311929b12ed78799715abb9495720a*/
(function (a) {
"use strict";
var b = 1e-6;
function c(oa, pa) { var qa = Number(oa); return isFinite(qa) ? qa : pa; }
function d(oa) { return Math.round(oa * 1e6) / 1e6; }
function e(oa) { return Array.isArray(oa) ? oa : []; }
function f(oa, pa) { return [oa[0] - pa[0], oa[1] - pa[1], oa[2] - pa[2]]; }
function g(oa, pa) { return [oa[0] + pa[0], oa[1] + pa[1], oa[2] + pa[2]]; }
function h(oa, pa) { return [oa[0] * pa, oa[1] * pa, oa[2] * pa]; }
function i(oa, pa) { return oa[0] * pa[0] + oa[1] * pa[1] + oa[2] * pa[2]; }
function j(oa, pa) { return [oa[1] * pa[2] - oa[2] * pa[1], oa[2] * pa[0] - oa[0] * pa[2], oa[0] * pa[1] - oa[1] * pa[0]]; }
function k(oa) { return Math.sqrt(i(oa, oa)); }
function l(oa) { var pa = k(oa); return pa > 1e-12 ? h(oa, 1 / pa) : null; }
function m(oa) { return Array.isArray(oa) && oa.length === 3 && oa.every(function (pa) { return typeof pa === "number" && isFinite(pa); }) ? [oa[0], oa[1], oa[2]] : null; }
function n(oa) { var pa = 0; for (var qa = 0, ra = oa.length; qa < ra; qa++) { var sa = oa[qa], ta = oa[(qa + 1) % ra]; pa += sa[0] * ta[1] - ta[0] * sa[1]; } return pa / 2; }
function o(oa, pa, qa) { return (pa[0] - oa[0]) * (qa[1] - oa[1]) - (pa[1] - oa[1]) * (qa[0] - oa[0]); }
function p(oa) { return Array.isArray(oa) && oa.length >= 2 && isFinite(Number(oa[0])) && isFinite(Number(oa[1])) ? [Number(oa[0]), Number(oa[1])] : null; }
function q(oa) {
var pa = e(oa).map(p);
if (pa.some(function (ya) { return !ya; })) return null;
var qa = [];
pa.forEach(function (ya) { var za = qa[qa.length - 1]; if (!za || Math.abs(za[0] - ya[0]) > b || Math.abs(za[1] - ya[1]) > b) qa.push(ya); });
while (qa.length > 1 && Math.abs(qa[0][0] - qa[qa.length - 1][0]) <= b && Math.abs(qa[0][1] - qa[qa.length - 1][1]) <= b) qa.pop();
var ra = true;
while (ra && qa.length >= 3) {
ra = false;
for (var sa = 0; sa < qa.length; sa++) {
var ta = qa[(sa + qa.length - 1) % qa.length], ua = qa[sa], va = qa[(sa + 1) % qa.length];
var wa = Math.hypot(ua[0] - ta[0], ua[1] - ta[1]), xa = Math.hypot(va[0] - ua[0], va[1] - ua[1]);
if (Math.abs(o(ta, ua, va)) <= 1e-9 * Math.max(1, wa * xa)) { qa.splice(sa, 1); ra = true; break; }
}
}
return qa;
}
function r(oa, pa, qa, ra) {
var sa = o(qa, ra, oa), ta = o(qa, ra, pa), ua = o(oa, pa, qa), va = o(oa, pa, ra);
return ((sa > 1e-12 && ta < -1e-12) || (sa < -1e-12 && ta > 1e-12)) && ((ua > 1e-12 && va < -1e-12) || (ua < -1e-12 && va > 1e-12));
}
function s(oa) {
var pa = oa.length;
for (var qa = 0; qa < pa; qa++) for (var ra = qa + 1; ra < pa; ra++) {
if (ra === qa + 1 || (qa === 0 && ra === pa - 1)) continue;
if (r(oa[qa], oa[(qa + 1) % pa], oa[ra], oa[(ra + 1) % pa])) return false;
}
return true;
}
function t(oa, pa, qa, ra) {
var sa = o(pa, qa, oa), ta = o(qa, ra, oa), ua = o(ra, pa, oa);
return sa >= -1e-12 && ta >= -1e-12 && ua >= -1e-12;
}
function u(oa) {
var pa = oa.length; if (pa < 3) return null;
var qa = []; for (var ra = 0; ra < pa; ra++) qa.push(ra);
if (n(oa) < 0) qa.reverse();
var sa = [], ta = 0;
while (qa.length > 3) {
if (++ta > pa * pa + 10) return null;
var ua = false;
for (var va = 0; va < qa.length; va++) {
var wa = qa[(va + qa.length - 1) % qa.length], xa = qa[va], ya = qa[(va + 1) % qa.length];
if (o(oa[wa], oa[xa], oa[ya]) <= 1e-14) continue;
var za = false;
for (var Aa = 0; Aa < qa.length; Aa++) { var Ba = qa[Aa]; if (Ba === wa || Ba === xa || Ba === ya) continue; if (t(oa[Ba], oa[wa], oa[xa], oa[ya])) { za = true; break; } }
if (za) continue;
sa.push([wa, xa, ya]); qa.splice(va, 1); ua = true; break;
}
if (!ua) return null;
}
sa.push([qa[0], qa[1], qa[2]]);
return sa;
}
function v(oa) { return { o: [0, c(oa, 0), 0], u: [1, 0, 0], v: [0, 0, -1] }; }
function w(oa, pa) {
var qa = l([pa[0] - oa[0], 0, pa[2] - oa[2]]); if (!qa) return null;
return { o: [oa[0], oa[1], oa[2]], u: qa, v: [0, 1, 0] };
}
function x(oa) {
oa = oa || v(0);
var pa = m(oa.o), qa = m(oa.u), ra = m(oa.v);
if (!pa || !qa || !ra) return null;
qa = l(qa); if (!qa) return null;
ra = l(f(ra, h(qa, i(ra, qa)))); if (!ra) return null;
return { o: pa, u: qa, v: ra, n: j(qa, ra) };
}
function y(oa, pa) { return g(oa.o, g(h(oa.u, pa[0]), h(oa.v, pa[1]))); }
function z(oa, pa) { var qa = f(pa, oa.o); return [i(qa, oa.u), i(qa, oa.v)]; }
function A() { this.v = []; this.f = []; }
A.prototype.pt = function (oa) { this.v.push(oa[0], oa[1], oa[2]); return this.v.length / 3 - 1; };
A.prototype.tri = function (oa, pa, qa) { if (oa !== pa && pa !== qa && oa !== qa) this.f.push(oa, pa, qa); };
function B(oa, pa) { return [oa.v[3 * pa], oa.v[3 * pa + 1], oa.v[3 * pa + 2]]; }
function C(oa) { return oa.f.length / 3; }
function D(oa, pa) { return [B(oa, oa.f[3 * pa]), B(oa, oa.f[3 * pa + 1]), B(oa, oa.f[3 * pa + 2])]; }
function E(oa, pa) { var qa = D(oa, pa); return j(f(qa[1], qa[0]), f(qa[2], qa[0])); }
function F(oa) { return { v: oa.v.slice(), f: oa.f.slice() }; }
function G(oa) {
var pa = 0;
for (var qa = 0, ra = C(oa); qa < ra; qa++) { var sa = D(oa, qa); pa += i(sa[0], j(sa[1], sa[2])); }
return pa / 6;
}
function H(oa) {
var pa = 0;
for (var qa = 0, ra = C(oa); qa < ra; qa++) pa += k(E(oa, qa)) / 2;
return pa;
}
function I(oa) {
if (!oa.v.length) return null;
var pa = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
for (var qa = 0; qa < oa.v.length; qa += 3) for (var ra = 0; ra < 3; ra++) { var sa = oa.v[qa + ra]; if (sa < pa.min[ra]) pa.min[ra] = sa; if (sa > pa.max[ra]) pa.max[ra] = sa; }
return pa;
}
function J(oa) { for (var pa = 0; pa < oa.f.length; pa += 3) { var qa = oa.f[pa + 1]; oa.f[pa + 1] = oa.f[pa + 2]; oa.f[pa + 2] = qa; } return oa; }
function K(oa, pa, qa, ra) {
var sa = F(oa);
for (var ta = 0; ta < sa.v.length; ta += 3) { sa.v[ta] += pa; sa.v[ta + 1] += qa; sa.v[ta + 2] += ra; }
return sa;
}
function L(oa, pa) {
pa = pa || b;
var qa = {}, ra = [], sa = [], ta = [];
for (var ua = 0; ua < oa.v.length / 3; ua++) {
var va = Math.round(oa.v[3 * ua] / pa) + "," + Math.round(oa.v[3 * ua + 1] / pa) + "," + Math.round(oa.v[3 * ua + 2] / pa);
if (qa[va] == null) { qa[va] = ra.length / 3; ra.push(oa.v[3 * ua], oa.v[3 * ua + 1], oa.v[3 * ua + 2]); }
sa[ua] = qa[va];
}
var wa = { v: ra, f: ta };
for (var xa = 0; xa < oa.f.length; xa += 3) {
var ya = sa[oa.f[xa]], za = sa[oa.f[xa + 1]], Aa = sa[oa.f[xa + 2]];
if (ya === za || za === Aa || ya === Aa) continue;
var Ba = B(wa, ya), Ca = j(f(B(wa, za), Ba), f(B(wa, Aa), Ba));
if (k(Ca) < 1e-14) continue;
ta.push(ya, za, Aa);
}
return wa;
}
function M(oa) {
var pa = {}, qa = 0, ra = 0;
for (var sa = 0; sa < oa.f.length; sa += 3) for (var ta = 0; ta < 3; ta++) {
var ua = oa.f[sa + ta], va = oa.f[sa + (ta + 1) % 3], wa = ua + ">" + va;
if (pa[wa]) qa++; pa[wa] = (pa[wa] || 0) + 1;
}
Object.keys(pa).forEach(function (xa) { var ya = xa.split(">"); if (!pa[ya[1] + ">" + ya[0]]) ra++; });
return { ok: qa === 0 && ra === 0 && oa.f.length > 0, repetidas: qa, abertas: ra };
}
function N(oa) {
var pa = oa.v.length / 3, qa = { v: oa.v.slice(), f: [] };
var ra = I(oa); if (!ra) return qa;
var sa = Math.max(ra.max[0] - ra.min[0], ra.max[1] - ra.min[1], ra.max[2] - ra.min[2]) / 16 || 1;
var ta = {};
function ua(Ka, La, Ma) { return Ka + "," + La + "," + Ma; }
for (var va = 0; va < pa; va++) {
var wa = B(oa, va), xa = ua(Math.floor((wa[0] - ra.min[0]) / sa), Math.floor((wa[1] - ra.min[1]) / sa), Math.floor((wa[2] - ra.min[2]) / sa));
(ta[xa] = ta[xa] || []).push(va);
}
function ya(Ka, La) {
var Ma = B(oa, Ka), Na = B(oa, La), Oa = f(Na, Ma), Pa = i(Oa, Oa), Qa = [];
if (Pa < 1e-18) return Qa;
var Ra = [Math.min(Ma[0], Na[0]), Math.min(Ma[1], Na[1]), Math.min(Ma[2], Na[2])], Sa = [Math.max(Ma[0], Na[0]), Math.max(Ma[1], Na[1]), Math.max(Ma[2], Na[2])];
for (var Ta = Math.floor((Ra[0] - b - ra.min[0]) / sa); Ta <= Math.floor((Sa[0] + b - ra.min[0]) / sa); Ta++)
for (var Ua = Math.floor((Ra[1] - b - ra.min[1]) / sa); Ua <= Math.floor((Sa[1] + b - ra.min[1]) / sa); Ua++)
for (var Va = Math.floor((Ra[2] - b - ra.min[2]) / sa); Va <= Math.floor((Sa[2] + b - ra.min[2]) / sa); Va++) {
(ta[ua(Ta, Ua, Va)] || []).forEach(function (Wa) {
if (Wa === Ka || Wa === La) return;
var Xa = B(oa, Wa), Ya = i(f(Xa, Ma), Oa) / Pa;
if (Ya <= 1e-9 || Ya >= 1 - 1e-9) return;
var Za = f(Xa, g(Ma, h(Oa, Ya)));
if (i(Za, Za) < b * b) Qa.push({ q: Wa, s: Ya });
});
}
Qa.sort(function (Wa, Xa) { return Wa.s - Xa.s; });
return Qa;
}
var za = 0;
for (var Aa = 0; Aa < oa.f.length; Aa += 3) {
var Ba = [oa.f[Aa], oa.f[Aa + 1], oa.f[Aa + 2]], Ca = [], Da = 0;
for (var Ea = 0; Ea < 3; Ea++) {
var Fa = Ba[Ea], Ga = Ba[(Ea + 1) % 3]; Ca.push(Fa);
ya(Fa, Ga).forEach(function (Ka) { Ca.push(Ka.q); Da++; });
}
if (!Da) { qa.f.push(Ba[0], Ba[1], Ba[2]); continue; }
za++;
var Ha = [0, 0, 0]; Ba.forEach(function (Ka) { Ha = g(Ha, B(oa, Ka)); }); Ha = h(Ha, 1 / 3);
var Ia = qa.v.length / 3; qa.v.push(Ha[0], Ha[1], Ha[2]);
for (var Ja = 0; Ja < Ca.length; Ja++) qa.f.push(Ia, Ca[Ja], Ca[(Ja + 1) % Ca.length]);
}
qa.costuras = za;
return qa;
}
function O(oa) { return { ok: false, erro: oa }; }
function P(oa) {
var pa = q(oa); if (!pa || pa.length < 3) return null;
return n(pa) < 0 ? pa.slice().reverse() : pa;
}
function Q(oa, pa, qa) {
var ra = [], sa = [], ta = oa.length;
function ua(Ca) { return (qa[0] - pa[0]) * (Ca[1] - pa[1]) - (qa[1] - pa[1]) * (Ca[0] - pa[0]); }
for (var va = 0; va < ta; va++) {
var wa = oa[va], xa = oa[(va + 1) % ta], ya = ua(wa), za = ua(xa);
if (ya >= -1e-9) ra.push(wa);
if (ya <= 1e-9) sa.push(wa);
if ((ya > 1e-9 && za < -1e-9) || (ya < -1e-9 && za > 1e-9)) { var Aa = ya / (ya - za), Ba = [wa[0] + (xa[0] - wa[0]) * Aa, wa[1] + (xa[1] - wa[1]) * Aa]; ra.push(Ba); sa.push(Ba); }
}
return [ra.length >= 3 ? ra : null, sa.length >= 3 ? sa : null];
}
function R(oa, pa) {
var qa = [];
oa.forEach(function (ra) {
var sa = ra;
for (var ta = 0; ta < pa.length && sa; ta++) { var ua = Q(sa, pa[ta], pa[(ta + 1) % pa.length]); if (ua[1] && Math.abs(n(ua[1])) > 1e-10) qa.push(ua[1]); sa = ua[0]; }
});
return qa;
}
function S(oa, pa) {
for (var qa = 0; qa < pa.length; qa++) { var ra = pa[qa], sa = pa[(qa + 1) % pa.length]; if ((sa[0] - ra[0]) * (oa[1] - ra[1]) - (sa[1] - ra[1]) * (oa[0] - ra[0]) <= 1e-9) return false; }
return true;
}
function T(oa, pa) {
var qa = false;
for (var ra = 0, sa = pa.length - 1; ra < pa.length; sa = ra++) if ((pa[ra][1] > oa[1]) !== (pa[sa][1] > oa[1]) && oa[0] < (pa[sa][0] - pa[ra][0]) * (oa[1] - pa[ra][1]) / (pa[sa][1] - pa[ra][1]) + pa[ra][0]) qa = !qa;
return qa;
}
function U(oa, pa, qa, ra) {
var sa = [0, 1], ta = pa[0] - oa[0], ua = pa[1] - oa[1];
qa.forEach(function (ya) {
for (var za = 0; za < ya.length; za++) {
var Aa = ya[za], Ba = ya[(za + 1) % ya.length], Ca = Ba[0] - Aa[0], Da = Ba[1] - Aa[1], Ea = ta * Da - ua * Ca;
if (Math.abs(Ea) < 1e-12) continue;
var Fa = ((Aa[0] - oa[0]) * Da - (Aa[1] - oa[1]) * Ca) / Ea, Ga = ((Aa[0] - oa[0]) * ua - (Aa[1] - oa[1]) * ta) / Ea;
if (Fa > 1e-9 && Fa < 1 - 1e-9 && Ga >= -1e-9 && Ga <= 1 + 1e-9) sa.push(Fa);
}
});
sa.sort(function (ya, za) { return ya - za; });
var va = [];
for (var wa = 0; wa + 1 < sa.length; wa++) {
if (sa[wa + 1] - sa[wa] < 1e-9) continue;
var xa = (sa[wa] + sa[wa + 1]) / 2;
if (ra([oa[0] + ta * xa, oa[1] + ua * xa])) va.push([[oa[0] + ta * sa[wa], oa[1] + ua * sa[wa]], [oa[0] + ta * sa[wa + 1], oa[1] + ua * sa[wa + 1]]]);
}
return va;
}
function V(oa, pa, qa, ra, sa, ta) {
var ua = pa.map(function (Ca) { return [oa[Ca[0]], oa[Ca[1]], oa[Ca[2]]]; });
qa.forEach(function (Ca) { ua = R(ua, Ca); });
if (!ua.length) return null;
var va = new A(), wa = 0;
function xa(Ca, Da) { var Ea = g(sa, g(h(ra.u, Ca[0]), h(ra.v, Ca[1]))); return va.pt(Da ? g(Ea, h(ra.n, ta)) : Ea); }
var ya = []; ua.forEach(function (Ca) { Ca.forEach(function (Da) { ya.push(Da); }); });
ua.forEach(function (Ca) {
wa += Math.abs(n(Ca));
var Da = [], Ea = 0, Fa = 0;
Ca.forEach(function (Ka, La) {
var Ma = Ca[(La + 1) % Ca.length], Na = Ma[0] - Ka[0], Oa = Ma[1] - Ka[1], Pa = Na * Na + Oa * Oa, Qa = [];
ya.forEach(function (Sa) {
var Ta = ((Sa[0] - Ka[0]) * Na + (Sa[1] - Ka[1]) * Oa) / Pa, Ua = Ka[0] + Na * Ta - Sa[0], Va = Ka[1] + Oa * Ta - Sa[1];
if (Ta > 1e-6 && Ta < 1 - 1e-6 && Ua * Ua + Va * Va < 1e-12) Qa.push({ t: Ta, q: Sa });
});
Qa.sort(function (Sa, Ta) { return Sa.t - Ta.t; });
Da.push(Ka); var Ra = -1;
Qa.forEach(function (Sa) { if (Sa.t - Ra > 1e-6) { Da.push(Sa.q); Ra = Sa.t; } });
});
Ca.forEach(function (Ka) { Ea += Ka[0]; Fa += Ka[1]; });
var Ga = [Ea / Ca.length, Fa / Ca.length];
for (var Ha = 0; Ha < Da.length; Ha++) {
var Ia = Da[Ha], Ja = Da[(Ha + 1) % Da.length];
va.tri(xa(Ga, false), xa(Ja, false), xa(Ia, false));
va.tri(xa(Ga, true), xa(Ia, true), xa(Ja, true));
}
});
function za(Ca, Da) {
var Ea = Da[0] - Ca[0], Fa = Da[1] - Ca[1], Ga = Ea * Ea + Fa * Fa, Ha = [];
ya.forEach(function (Ra) {
var Sa = ((Ra[0] - Ca[0]) * Ea + (Ra[1] - Ca[1]) * Fa) / Ga, Ta = Ca[0] + Ea * Sa - Ra[0], Ua = Ca[1] + Fa * Sa - Ra[1];
if (Sa > 1e-6 && Sa < 1 - 1e-6 && Ta * Ta + Ua * Ua < 1e-12) Ha.push(Sa);
});
Ha.sort(function (Ra, Sa) { return Ra - Sa; });
var Ia = [Ca], Ja = -1;
Ha.forEach(function (Ra) { if (Ra - Ja > 1e-6) { Ia.push([Ca[0] + Ea * Ra, Ca[1] + Fa * Ra]); Ja = Ra; } });
Ia.push(Da);
for (var Ka = 0; Ka + 1 < Ia.length; Ka++) { var La = Ia[Ka], Ma = Ia[Ka + 1], Na = xa(La, false), Oa = xa(Ma, false), Pa = xa(La, true), Qa = xa(Ma, true); va.tri(Na, Oa, Qa); va.tri(Na, Qa, Pa); }
}
function Aa(Ca) { return !qa.some(function (Da) { return S(Ca, Da); }); }
for (var Ba = 0; Ba < oa.length; Ba++) U(oa[Ba], oa[(Ba + 1) % oa.length], qa, Aa).forEach(function (Ca) { za(Ca[0], Ca[1]); });
qa.forEach(function (Ca, Da) {
var Ea = qa.filter(function (Ga, Ha) { return Ha !== Da; });
for (var Fa = 0; Fa < Ca.length; Fa++) {
U(Ca[Fa], Ca[(Fa + 1) % Ca.length], [oa].concat(Ea), function (Ga) { return T(Ga, oa) && !Ea.some(function (Ha) { return S(Ga, Ha); }); })
.forEach(function (Ga) { za(Ga[1], Ga[0]); });
}
});
return { malha: L({ v: va.v, f: va.f }, b), area: wa };
}
function W(oa) {
oa = oa || {};
var pa = x(oa.plano); if (!pa) return O("plano de trabalho inválido");
var qa = q(oa.contorno); if (!qa || qa.length < 3) return O("o contorno precisa de 3 pontos distintos ou mais");
if (!s(qa)) return O("o contorno se cruza — desenhe sem cruzar as linhas");
var ra = n(qa); if (Math.abs(ra) < 1e-8) return O("o contorno não tem área");
var sa = c(oa.altura, NaN); if (!isFinite(sa) || Math.abs(sa) < 1e-6) return O("a altura da extrusão precisa ser diferente de zero");
if (ra < 0) qa = qa.slice().reverse();
var ta = pa.o; if (sa < 0) { ta = g(ta, h(pa.n, sa)); sa = -sa; }
var ua = u(qa); if (!ua) return O("não consegui triangular o contorno");
var va = e(oa.furos).map(P).filter(Boolean);
if (va.length) {
var wa = V(qa, ua, va, pa, ta, sa); if (!wa) return O("os furos consumiram o contorno inteiro");
var xa = 0; for (var ya = 0; ya < qa.length; ya++) xa += Math.hypot(qa[(ya + 1) % qa.length][0] - qa[ya][0], qa[(ya + 1) % qa.length][1] - qa[ya][1]);
return { ok: true, malha: wa.malha, meta: { areaBase: wa.area, perimetro: xa, altura: sa, contorno: qa, furos: va, plano: { o: ta, u: pa.u, v: pa.v, n: pa.n } } };
}
var za = new A(), Aa = qa.length, Ba = [], Ca = [];
qa.forEach(function (Ha) { var Ia = g(ta, g(h(pa.u, Ha[0]), h(pa.v, Ha[1]))); Ba.push(za.pt(Ia)); });
qa.forEach(function (Ha) { var Ia = g(ta, g(h(pa.u, Ha[0]), g(h(pa.v, Ha[1]), h(pa.n, sa)))); Ca.push(za.pt(Ia)); });
ua.forEach(function (Ha) { za.tri(Ba[Ha[0]], Ba[Ha[2]], Ba[Ha[1]]); za.tri(Ca[Ha[0]], Ca[Ha[1]], Ca[Ha[2]]); });
for (var Da = 0; Da < Aa; Da++) { var Ea = (Da + 1) % Aa; za.tri(Ba[Da], Ba[Ea], Ca[Ea]); za.tri(Ba[Da], Ca[Ea], Ca[Da]); }
var Fa = 0; for (var Ga = 0; Ga < Aa; Ga++) Fa += Math.hypot(qa[(Ga + 1) % Aa][0] - qa[Ga][0], qa[(Ga + 1) % Aa][1] - qa[Ga][1]);
return { ok: true, malha: { v: za.v, f: za.f }, meta: { prisma: true, areaBase: Math.abs(ra), perimetro: Fa, altura: sa, contorno: qa, plano: { o: ta, u: pa.u, v: pa.v, n: pa.n } } };
}
function X(oa) {
oa = oa || {};
var pa = oa.eixo || {}, qa = m(pa.o), ra = m(pa.d), sa = m(pa.ref);
if (!qa || !ra || !sa) return O("eixo da revolução inválido");
ra = l(ra); if (!ra) return O("eixo sem direção");
sa = l(f(sa, h(ra, i(sa, ra)))); if (!sa) return O("a referência do perfil não pode ser paralela ao eixo");
var ta = j(ra, sa);
var ua = q(oa.perfil); if (!ua || ua.length < 3) return O("o perfil precisa de 3 pontos distintos ou mais");
if (ua.some(function (Wa) { return Wa[0] < -b; })) return O("o perfil passa para o outro lado do eixo (r negativo)");
if (!s(ua)) return O("o perfil se cruza");
var va = n(ua); if (Math.abs(va) < 1e-8) return O("o perfil não tem área");
if (va < 0) ua = ua.slice().reverse();
ua = ua.map(function (Wa) { return [Math.max(0, Wa[0]), Wa[1]]; });
var wa = c(oa.angulo, 360); if (!(wa > 0)) return O("o ângulo precisa ser maior que zero");
wa = Math.min(360, wa);
var xa = wa >= 360 - 1e-9, ya = Math.max(8, Math.round(c(oa.segmentos, 48)));
var za = xa ? ya : Math.max(2, Math.ceil(ya * wa / 360));
var Aa = wa * Math.PI / 180, Ba = new A(), Ca = ua.length, Da = [];
for (var Ea = 0; Ea < Ca; Ea++) {
Da[Ea] = [];
var Fa = ua[Ea][0], Ga = ua[Ea][1], Ha = Fa <= b;
var Ia = Ha ? Ba.pt(g(qa, h(ra, Ga))) : -1;
for (var Ja = 0; Ja <= za; Ja++) {
if (Ha) { Da[Ea][Ja] = Ia; continue; }
if (xa && Ja === za) { Da[Ea][Ja] = Da[Ea][0]; continue; }
var Ka = Aa * Ja / za, La = g(h(sa, Math.cos(Ka)), h(ta, Math.sin(Ka)));
Da[Ea][Ja] = Ba.pt(g(qa, g(h(ra, Ga), h(La, Fa))));
}
}
for (var Ma = 0; Ma < Ca; Ma++) {
var Na = (Ma + 1) % Ca;
for (var Oa = 0; Oa < za; Oa++) {
Ba.tri(Da[Ma][Oa], Da[Ma][Oa + 1], Da[Na][Oa + 1]);
Ba.tri(Da[Ma][Oa], Da[Na][Oa + 1], Da[Na][Oa]);
}
}
if (!xa) {
var Pa = u(ua); if (!Pa) return O("não consegui triangular o perfil");
Pa.forEach(function (Wa) { Ba.tri(Da[Wa[0]][0], Da[Wa[1]][0], Da[Wa[2]][0]); Ba.tri(Da[Wa[0]][za], Da[Wa[2]][za], Da[Wa[1]][za]); });
}
var Qa = { v: Ba.v, f: Ba.f };
if (G(Qa) < 0) J(Qa);
var Ra = 0; for (var Sa = 0; Sa < Ca; Sa++) { var Ta = ua[Sa], Ua = ua[(Sa + 1) % Ca], Va = Ta[0] * Ua[1] - Ua[0] * Ta[1]; Ra += (Ta[0] + Ua[0]) * Va; }
Ra = Ra / (6 * Math.abs(va));
return { ok: true, malha: Qa, meta: { areaPerfil: Math.abs(va), angulo: wa, segmentos: za, volumeTeorico: Math.abs(va) * Aa * Ra } };
}
function Y(oa) {
oa = oa || {};
var pa = q(oa.perfil); if (!pa || pa.length < 3) return O("o perfil precisa de 3 pontos distintos ou mais");
if (!s(pa)) return O("o perfil se cruza");
var qa = n(pa); if (Math.abs(qa) < 1e-8) return O("o perfil não tem área");
if (qa < 0) pa = pa.slice().reverse();
var ra = [];
e(oa.caminho).forEach(function (Va) { var Wa = m(Va); if (!Wa) return; var Xa = ra[ra.length - 1]; if (!Xa || k(f(Wa, Xa)) > b) ra.push(Wa); });
if (ra.length < 2) return O("o caminho precisa de 2 pontos distintos ou mais");
var sa = [], ta = [], ua = [], va = 0;
for (var wa = 0; wa < ra.length - 1; wa++) {
var xa = f(ra[wa + 1], ra[wa]); va += k(xa); xa = l(xa);
var ya = Math.abs(xa[1]) > 0.999 ? [1, 0, 0] : [0, 1, 0];
var za = l(j(xa, ya)), Aa = j(za, xa);
sa.push(xa); ta.push(za); ua.push(Aa);
}
var Ba = [], Ca = new A();
for (var Da = 0; Da < ra.length; Da++) {
var Ea = ra[Da], Fa = [];
if (Da === 0 || Da === ra.length - 1) {
var Ga = Da === 0 ? 0 : sa.length - 1;
pa.forEach(function (Va) { Fa.push(Ca.pt(g(Ea, g(h(ta[Ga], Va[0]), h(ua[Ga], Va[1]))))); });
} else {
var Ha = sa[Da - 1], Ia = sa[Da], Ja = l(g(Ha, Ia));
if (!Ja) return O("o caminho volta sobre si mesmo (dobra de 180°)");
var Ka = i(Ha, Ja); if (Ka < 0.05) return O("dobra fechada demais no caminho (mais de 170°)");
pa.forEach(function (Va) {
var Wa = g(Ea, g(h(ta[Da - 1], Va[0]), h(ua[Da - 1], Va[1])));
Fa.push(Ca.pt(g(Wa, h(Ha, i(f(Ea, Wa), Ja) / Ka))));
});
}
Ba.push(Fa);
}
var La = pa.length;
for (var Ma = 0; Ma < Ba.length - 1; Ma++) for (var Na = 0; Na < La; Na++) {
var Oa = (Na + 1) % La, Pa = Ba[Ma], Qa = Ba[Ma + 1];
Ca.tri(Pa[Na], Qa[Oa], Pa[Oa]); Ca.tri(Pa[Na], Qa[Na], Qa[Oa]);
}
var Ra = u(pa); if (!Ra) return O("não consegui triangular o perfil");
var Sa = Ba[0], Ta = Ba[Ba.length - 1];
Ra.forEach(function (Va) { Ca.tri(Sa[Va[0]], Sa[Va[1]], Sa[Va[2]]); Ca.tri(Ta[Va[0]], Ta[Va[2]], Ta[Va[1]]); });
var Ua = { v: Ca.v, f: Ca.f };
if (G(Ua) < 0) J(Ua);
return { ok: true, malha: Ua, meta: { areaPerfil: Math.abs(qa), comprimento: va } };
}
function Z(oa) {
var pa = C(oa), qa = [], ra = {}, sa = [];
function ta(Ca) { while (sa[Ca] !== Ca) { sa[Ca] = sa[sa[Ca]]; Ca = sa[Ca]; } return Ca; }
for (var ua = 0; ua < pa; ua++) {
var va = l(E(oa, ua)); sa[ua] = ua;
if (!va) { qa.push(null); continue; }
var wa = i(va, B(oa, oa.f[3 * ua]));
qa.push({ n: va, d: wa });
}
var xa = {};
for (var ya = 0; ya < pa; ya++) { if (!qa[ya]) continue; for (var za = 0; za < 3; za++) (xa[oa.f[3 * ya + za]] = xa[oa.f[3 * ya + za]] || []).push(ya); }
Object.keys(xa).forEach(function (Ca) {
var Da = xa[Ca];
for (var Ea = 0; Ea < Da.length; Ea++) for (var Fa = Ea + 1; Fa < Da.length; Fa++) {
var Ga = qa[Da[Ea]], Ha = qa[Da[Fa]];
if (i(Ga.n, Ha.n) > 1 - 1e-7 && Math.abs(Ga.d - Ha.d) < 1e-5) { var Ia = ta(Da[Ea]), Ja = ta(Da[Fa]); if (Ia !== Ja) sa[Ia] = Ja; }
}
});
for (var Aa = 0; Aa < pa; Aa++) { if (!qa[Aa]) continue; var Ba = ta(Aa); (ra[Ba] = ra[Ba] || []).push(Aa); }
return Object.keys(ra).map(function (Ca) {
var Da = ra[Ca], Ea = 0; Da.forEach(function (Fa) { Ea += k(E(oa, Fa)) / 2; });
return { tris: Da, n: qa[Da[0]].n, d: qa[Da[0]].d, area: Ea };
});
}
function _(oa, pa, qa, ra, sa) {
var ta = 1e-7;
return i(j(f(qa, pa), f(oa, pa)), sa) >= -ta && i(j(f(ra, qa), f(oa, qa)), sa) >= -ta && i(j(f(pa, ra), f(oa, ra)), sa) >= -ta;
}
function $(oa, pa, qa) {
var ra = m(pa), sa = m(qa); if (!ra || !sa) return null; sa = l(sa); if (!sa) return null;
var ta = Z(oa);
for (var ua = 0; ua < ta.length; ua++) {
var va = ta[ua];
if (i(va.n, sa) < 0.999 || Math.abs(i(va.n, ra) - va.d) > 1e-3) continue;
for (var wa = 0; wa < va.tris.length; wa++) { var xa = D(oa, va.tris[wa]); if (_(ra, xa[0], xa[1], xa[2], va.n)) return va; }
}
return null;
}
function aa(oa, pa) {
var qa = {};
pa.tris.forEach(function (va) { for (var wa = 0; wa < 3; wa++) { var xa = oa.f[3 * va + wa], ya = oa.f[3 * va + (wa + 1) % 3]; qa[xa + ">" + ya] = [xa, ya]; } });
var ra = {}, sa = 0;
Object.keys(qa).forEach(function (va) { var wa = qa[va]; if (qa[wa[1] + ">" + wa[0]]) return; (ra[wa[0]] = ra[wa[0]] || []).push(wa[1]); sa++; });
var ta = [], ua = 0;
Object.keys(ra).forEach(function (va) {
while (ra[va] && ra[va].length) {
var wa = [+va], xa = ra[va].shift(), ya = 0; ua++;
while (xa !== +va && ya++ < 100000) {
wa.push(xa);
if (!ra[xa] || !ra[xa].length) { wa = null; break; }
xa = ra[xa].shift(); ua++;
}
if (wa && wa.length >= 3) ta.push(wa);
}
});
return ua === sa ? ta : null;
}
function ba(oa, pa, qa, ra) {
var sa = aa(oa, pa); if (!sa || !sa.length) return null;
var ta = new A(), ua = {}, va = {}, wa = pa.n;
function xa(za) { if (ua[za] == null) ua[za] = ta.pt(g(B(oa, za), h(wa, qa))); return ua[za]; }
function ya(za) { if (va[za] == null) va[za] = ta.pt(g(B(oa, za), h(wa, ra))); return va[za]; }
pa.tris.forEach(function (za) {
var Aa = oa.f[3 * za], Ba = oa.f[3 * za + 1], Ca = oa.f[3 * za + 2];
ta.tri(xa(Aa), xa(Ca), xa(Ba)); ta.tri(ya(Aa), ya(Ba), ya(Ca));
});
sa.forEach(function (za) { for (var Aa = 0; Aa < za.length; Aa++) { var Ba = za[Aa], Ca = za[(Aa + 1) % za.length]; ta.tri(xa(Ba), xa(Ca), ya(Ca)); ta.tri(xa(Ba), ya(Ca), ya(Ba)); } });
return { v: ta.v, f: ta.f };
}
function ca(oa, pa, qa, ra, sa) {
ra = c(ra, 0); if (Math.abs(ra) < 1e-6) return O("distância zero");
var ta = $(oa, pa, qa); if (!ta) return O("a face apontada não foi encontrada no volume");
var ua = {}; ta.tris.forEach(function (Ia) { ua[Ia] = 1; });
var va = {}; ta.tris.forEach(function (Ia) { for (var Ja = 0; Ja < 3; Ja++) va[oa.f[3 * Ia + Ja]] = 1; });
var wa = true, xa = [];
for (var ya = 0, za = C(oa); ya < za; ya++) {
if (ua[ya]) continue;
if (!(va[oa.f[3 * ya]] || va[oa.f[3 * ya + 1]] || va[oa.f[3 * ya + 2]])) continue;
var Aa = l(E(oa, ya));
if (!Aa || Math.abs(i(Aa, ta.n)) > 1e-6) { wa = false; break; }
xa.push({ t: ya, n: Aa });
}
var Ba = G(oa), Ca = Ba + ta.area * ra;
if (wa) {
var Da = F(oa), Ea = h(ta.n, ra);
Object.keys(va).forEach(function (Ia) { var Ja = +Ia; Da.v[3 * Ja] += Ea[0]; Da.v[3 * Ja + 1] += Ea[1]; Da.v[3 * Ja + 2] += Ea[2]; });
var Fa = xa.some(function (Ia) { var Ja = l(E(Da, Ia.t)); return !Ja || i(Ja, Ia.n) < 0.5; });
if (!Fa && Ca > 1e-9 && Math.abs(G(Da) - Ca) <= 1e-6 * Math.max(1, Math.abs(Ca))) return { ok: true, malha: Da, modo: "mover" };
if (ra < 0 && Ca <= 1e-9) return O("empurrar " + Math.abs(ra).toFixed(2) + " m atravessa o volume inteiro");
}
if (typeof sa !== "function") return { ok: false, pendente: true, erro: "esta face precisa do CSG (carregando)" };
var Ga = ra > 0 ? ba(oa, ta, 0, ra) : ba(oa, ta, ra, 0);
if (!Ga) return O("não consegui achar o contorno da face");
var Ha = sa(oa, Ga, ra > 0 ? "uniao" : "subtracao");
return Ha && Ha.f && Ha.f.length ? { ok: true, malha: Ha, modo: "csg" } : O("o CSG não devolveu volume");
}
function da(oa, pa) {
if (!oa || !pa || !pa.Evaluator || !pa.Brush) return null;
var qa = new pa.Evaluator(); qa.attributes = ["position"]; qa.useGroups = false;
var ra = { uniao: pa.ADDITION, subtracao: pa.SUBTRACTION, intersecao: pa.INTERSECTION };
return function (sa, ta, ua) {
if (ra[ua] == null) throw new Error("operação de CSG desconhecida: " + ua);
var va = I(sa), wa = I(ta); if (!va || !wa) return { v: [], f: [] };
var xa = [(Math.min(va.min[0], wa.min[0]) + Math.max(va.max[0], wa.max[0])) / 2, (Math.min(va.min[1], wa.min[1]) + Math.max(va.max[1], wa.max[1])) / 2, (Math.min(va.min[2], wa.min[2]) + Math.max(va.max[2], wa.max[2])) / 2];
function ya(Ia) {
var Ja = new oa.BufferGeometry(), Ka = new Float32Array(Ia.f.length * 3);
for (var La = 0; La < Ia.f.length; La++) { var Ma = Ia.f[La]; Ka[3 * La] = Ia.v[3 * Ma] - xa[0]; Ka[3 * La + 1] = Ia.v[3 * Ma + 1] - xa[1]; Ka[3 * La + 2] = Ia.v[3 * Ma + 2] - xa[2]; }
Ja.setAttribute("position", new oa.BufferAttribute(Ka, 3));
var Na = new pa.Brush(Ja); Na.updateMatrixWorld(); return Na;
}
var za = qa.evaluate(ya(sa), ya(ta), ra[ua]), Aa = za.geometry, Ba = Aa.attributes.position, Ca = Aa.index, Da = { v: [], f: [] };
for (var Ea = 0; Ea < Ba.count; Ea++) Da.v.push(d(Ba.getX(Ea) + xa[0]), d(Ba.getY(Ea) + xa[1]), d(Ba.getZ(Ea) + xa[2]));
var Fa = Ca ? Ca.count : Ba.count;
for (var Ga = 0; Ga < Fa; Ga++) Da.f.push(Ca ? Ca.getX(Ga) : Ga);
try { Aa.dispose(); } catch (Ia) {}
var Ha = L(Da, b);
return N(Ha);
};
}
var ea = { extrusao: 1, revolucao: 1, varredura: 1, bool: 1, empurrar: 1, mover: 1 };
function fa(oa) {
if (!oa || typeof oa !== "object") return false;
if (oa.forma === "bool") return true;
if (oa.forma === "empurrar") return true;
return oa.forma === "mover" ? fa(oa.base) : false;
}
function ga(oa, pa, qa) {
qa = qa || {};
function ra(ta, ua) {
if (!ta || typeof ta !== "object" || !ea[ta.forma]) throw { erro: "receita de volume inválida" };
if (ua > 64) throw { erro: "receita aninhada demais" };
var va = JSON.stringify(ta);
if (qa[va]) return qa[va];
var wa;
if (ta.forma === "extrusao") wa = W(ta);
else if (ta.forma === "revolucao") wa = X(ta);
else if (ta.forma === "varredura") wa = Y(ta);
else if (ta.forma === "mover") { var xa = ra(ta.base, ua + 1); wa = { ok: true, malha: K(xa.malha, c(ta.dx, 0), c(ta.dy, 0), c(ta.dz, 0)), meta: xa.meta ? { herdado: xa.meta, dx: c(ta.dx, 0), dy: c(ta.dy, 0), dz: c(ta.dz, 0) } : null }; }
else if (ta.forma === "bool") {
var ya = ra(ta.a, ua + 1), za = ra(ta.b, ua + 1);
if (typeof pa !== "function") throw { pendente: true, erro: "o CSG ainda não carregou" };
var Aa = pa(ya.malha, za.malha, ta.tipo);
wa = Aa && Aa.f.length ? { ok: true, malha: Aa, meta: { bool: ta.tipo } } : (ta.tipo === "subtracao" ? { ok: false, erro: "a subtração consumiu o volume inteiro" } : { ok: false, erro: "o CSG não devolveu volume" });
} else {
var Ba = ra(ta.base, ua + 1), Ca = ca(Ba.malha, ta.ponto, ta.normal, ta.dist, pa);
if (Ca.pendente) throw { pendente: true, erro: Ca.erro };
wa = Ca.ok ? { ok: true, malha: Ca.malha, meta: { empurrar: Ca.modo } } : Ca;
}
if (!wa.ok) throw { erro: wa.erro };
qa[va] = wa;
return wa;
}
try { var sa = ra(oa, 0); return { ok: true, malha: sa.malha, meta: sa.meta || null }; }
catch (ta) { return { ok: false, pendente: !!(ta && ta.pendente), erro: (ta && ta.erro) || (ta && ta.message) || String(ta) }; }
}
function ha(oa) {
var pa = c(oa && oa.areaBase, 0), qa = c(oa && oa.perimetro, 0), ra = e(oa && oa.furos), sa, ta;
if (!(pa > 0) || !(qa > 0) || ra.length > 1) return null;
if (ra.length === 1) {
var ua = ra[0], va = 0; for (var wa = 0; wa < ua.length; wa++) va += Math.hypot(ua[(wa + 1) % ua.length][0] - ua[wa][0], ua[(wa + 1) % ua.length][1] - ua[wa][1]);
sa = (qa + va) / 2; ta = sa > 0 ? pa / sa : 0;
} else {
var xa = qa * qa - 16 * pa; if (xa < 0) return null;
ta = (qa - Math.sqrt(xa)) / 4; sa = ta > 0 ? pa / ta : 0;
}
if (!(ta > 0) || !(sa > 0) || ta > sa / 4) return null;
return { L: sa, w: ta };
}
function ia(oa, pa, qa) {
var ra = G(oa), sa = H(oa), ta = I(oa), ua = M(oa);
var va = { volume: d(Math.abs(ra)), area: d(sa), fechada: ua.ok, caixa: ta };
var wa = pa; while (wa && wa.forma === "mover") wa = wa.base;
if (wa && wa.forma === "extrusao") {
var xa = W(wa);
if (xa.ok) {
va.altura = d(xa.meta.altura); va.areaBase = d(xa.meta.areaBase); va.perimetro = d(xa.meta.perimetro);
if (Math.abs(Math.abs(xa.meta.plano.n[1]) - 1) < 1e-9) va.areaProjecao = va.areaBase;
var ya = ha(xa.meta); if (ya) { va.comprimentoEixo = d(ya.L); va.larguraFaixa = d(ya.w); }
}
} else if (wa && wa.forma === "varredura") {
var za = Y(wa); if (za.ok) { va.comprimento = d(za.meta.comprimento); va.areaPerfil = d(za.meta.areaPerfil); }
} else if (wa && wa.forma === "revolucao") {
var Aa = X(wa); if (Aa.ok) { va.volumeTeorico = d(Aa.meta.volumeTeorico); va.segmentos = Aa.meta.segmentos; }
}
return va;
}
function ja(oa) {
var pa = 0, qa = 0, ra = 0, sa = oa;
while (sa && sa.forma === "mover") { pa += c(sa.dx, 0); qa += c(sa.dy, 0); ra += c(sa.dz, 0); sa = sa.base; }
if (!sa || sa.forma !== "extrusao") return null;
var ta = W(sa); if (!ta.ok || ta.meta.furos) return null;
var ua = ta.meta.plano;
return { contorno: ta.meta.contorno, plano: { o: g(ua.o, [pa, qa, ra]), u: ua.u, v: ua.v, n: ua.n }, altura: ta.meta.altura, areaBase: ta.meta.areaBase };
}
function ka(oa, pa) {
pa = pa || 0;
if (!oa || typeof oa !== "object" || pa > 64 || !ea[oa.forma]) return false;
function qa(ra) { return Array.isArray(ra) && ra.length >= 3 && ra.every(function (sa) { return !!p(sa); }); }
if (oa.forma === "extrusao") return qa(oa.contorno) && isFinite(Number(oa.altura)) && (oa.plano == null || !!x(oa.plano));
if (oa.forma === "revolucao") return qa(oa.perfil) && !!oa.eixo && !!m(oa.eixo.o) && !!m(oa.eixo.d) && !!m(oa.eixo.ref);
if (oa.forma === "varredura") return qa(oa.perfil) && Array.isArray(oa.caminho) && oa.caminho.length >= 2 && oa.caminho.every(function (ra) { return !!m(ra); });
if (oa.forma === "bool") return (oa.tipo === "uniao" || oa.tipo === "subtracao" || oa.tipo === "intersecao") && ka(oa.a, pa + 1) && ka(oa.b, pa + 1);
if (oa.forma === "empurrar") return !!m(oa.ponto) && !!m(oa.normal) && isFinite(Number(oa.dist)) && ka(oa.base, pa + 1);
return isFinite(c(oa.dx, 0)) && isFinite(c(oa.dy, 0)) && isFinite(c(oa.dz, 0)) && ka(oa.base, pa + 1);
}
function la(oa, pa) { var qa = c(oa, 0.2) / 2, ra = c(pa, 0.2); return [[-qa, 0], [qa, 0], [qa, ra], [-qa, ra]]; }
function ma(oa, pa) {
var qa = c(oa, 0.1) / 2, ra = Math.max(8, Math.round(c(pa, 24))), sa = [];
for (var ta = 0; ta < ra; ta++) { var ua = 2 * Math.PI * ta / ra; sa.push([d(qa * Math.cos(ua)), d(qa * Math.sin(ua))]); }
return sa;
}
var na = {
TOL: b,
CATEGORIAS: { generico: "Genérico", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", cobertura: "Cobertura" },
IFC_DA_CATEGORIA: { generico: "IFCBUILDINGELEMENTPROXY", parede: "IFCWALL", laje: "IFCSLAB", pilar: "IFCCOLUMN", viga: "IFCBEAM", cobertura: "IFCROOF" },
area2: n, limparContorno: q, simples: s, triangular: u,
planoHorizontal: v, planoVertical: w, lerPlano: x, doPlano: y, paraPlano: z,
extrusao: W, revolucao: X, varredura: Y,
perfilRetangulo: la, perfilCirculo: ma,
volume: G, area: H, caixa: I, soldar: L, fechada: M, costurar: N, transladar: K, inverter: J,
regioesPlanas: Z, faceNoPonto: $, lacos: aa, prismaDaFace: ba, empurrar: ca,
csgCom: da, precisaCsg: fa, avaliar: ga, medir: ia, prismaDe: ja, receitaValida: ka,
vetor: { sub: f, add: g, mul: h, dot: i, cross: j, len: k, norm: l }
};
a.BimVolume = na;
if (typeof module !== "undefined" && module.exports) module.exports = na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
