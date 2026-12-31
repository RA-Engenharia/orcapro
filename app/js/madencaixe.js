/*RA:e3de69d7fd4d0dd6c63b84384a7772ba:e879c6763c280ca60f0abffcc202e4c6*/
(function (a) {
"use strict";
var b = 1e-9;
var c = 1e-9;
var d = 0.001;
var e = 0.0001;
var f = 0.010;
function g(wa, xa) { return wa[0] * xa[0] + wa[1] * xa[1] + wa[2] * xa[2]; }
function h(wa, xa) { return [wa[0] - xa[0], wa[1] - xa[1], wa[2] - xa[2]]; }
function i(wa, xa) { return [wa[0] + xa[0], wa[1] + xa[1], wa[2] + xa[2]]; }
function j(wa, xa) { return [wa[0] * xa, wa[1] * xa, wa[2] * xa]; }
function k(wa, xa) { return [wa[1] * xa[2] - wa[2] * xa[1], wa[2] * xa[0] - wa[0] * xa[2], wa[0] * xa[1] - wa[1] * xa[0]]; }
function l(wa) { return Math.sqrt(g(wa, wa)); }
function m(wa) { var xa = l(wa); return xa > 1e-15 ? [wa[0] / xa, wa[1] / xa, wa[2] / xa] : [0, 0, 0]; }
function n(wa, xa, ya) { return [wa[0] + (xa[0] - wa[0]) * ya, wa[1] + (xa[1] - wa[1]) * ya, wa[2] + (xa[2] - wa[2]) * ya]; }
function o(wa, xa) { return l(h(wa, xa)); }
function p(wa, xa) { var ya = Math.pow(10, xa); return Math.round(wa * ya) / ya; }
function q(wa) { return wa * 180 / Math.PI; }
function r(wa) { return JSON.parse(JSON.stringify(wa)); }
function s(wa) {
var xa = [0, 0, 0], ya, za, Aa;
for (ya = 0; ya < wa.length; ya++) { za = wa[ya]; Aa = wa[(ya + 1) % wa.length]; xa[0] += (za[1] - Aa[1]) * (za[2] + Aa[2]); xa[1] += (za[2] - Aa[2]) * (za[0] + Aa[0]); xa[2] += (za[0] - Aa[0]) * (za[1] + Aa[1]); }
return xa;
}
function t(wa) { return l(s(wa)) / 2; }
function u(wa) {
var xa = [0, 0, 0], ya = 0, za, Aa; for (za = 0; za < wa.f.length; za++) for (Aa = 0; Aa < wa.f[za].p.length; Aa++) { xa = i(xa, wa.f[za].p[Aa]); ya++; } return ya ? j(xa, 1 / ya) : xa;
}
function v(wa) {
if (wa._prep) return wa;
var xa = u(wa);
wa.f.forEach(function (ya) {
var za = m(s(ya.p)); if (g(za, h(ya.p[0], xa)) < 0) { ya.p.reverse(); za = j(za, -1); }
ya.n = za; ya.d = g(za, ya.p[0]); ya.a = t(ya.p);
});
wa._prep = true; return wa;
}
function w(wa) { v(wa); var xa = 0; wa.f.forEach(function (ya) { xa += ya.a * ya.d / 3; }); return xa; }
function x(wa) {
var xa = [], ya, za, Aa, Ba;
for (ya = 0; ya < wa.f.length; ya++) for (za = 0; za < wa.f[ya].p.length; za++) { Ba = wa.f[ya].p[za]; for (Aa = 0; Aa < xa.length; Aa++) if (o(xa[Aa], Ba) < 1e-8) break; if (Aa === xa.length) xa.push(Ba); }
return xa;
}
function y(wa) {
var xa = x(wa), ya = [Infinity, Infinity, Infinity], za = [-Infinity, -Infinity, -Infinity], Aa, Ba;
for (Aa = 0; Aa < xa.length; Aa++) for (Ba = 0; Ba < 3; Ba++) { if (xa[Aa][Ba] < ya[Ba]) ya[Ba] = xa[Aa][Ba]; if (xa[Aa][Ba] > za[Ba]) za[Ba] = xa[Aa][Ba]; }
return { mn: ya, mx: za };
}
function z(wa, xa, ya) {
var za = [], Aa = [], Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La = false;
for (Ka = 0; Ka < wa.f.length; Ka++) {
Ba = wa.f[Ka]; Ca = Ba.p; Ia = []; var Ma = true;
for (Da = 0; Da < Ca.length; Da++) {
Ea = Ca[Da]; Fa = Ca[(Da + 1) % Ca.length]; Ga = g(xa, Ea) - ya; Ha = g(xa, Fa) - ya;
if (Math.abs(Ga) > b) Ma = false;
if (Ga <= b) Ia.push(Ea);
if (Math.abs(Ga) <= b) Aa.push(Ea);
if ((Ga < -b && Ha > b) || (Ga > b && Ha < -b)) { Ja = n(Ea, Fa, Ga / (Ga - Ha)); Ia.push(Ja); Aa.push(Ja); }
}
if (Ma && Ba.n && g(Ba.n, xa) > 0.999999) La = true;
if (Ia.length >= 3 && t(Ia) > 1e-12) za.push({ p: Ia });
}
if (!za.length) return null;
var Na = [];
Aa.forEach(function (Sa) { for (var Ta = 0; Ta < Na.length; Ta++) if (o(Na[Ta], Sa) < 1e-7) return; Na.push(Sa); });
if (Na.length >= 3 && !La) {
var Oa = [0, 0, 0]; Na.forEach(function (Sa) { Oa = i(Oa, Sa); }); Oa = j(Oa, 1 / Na.length);
var Pa = Math.abs(xa[0]) < 0.9 ? m(k(xa, [1, 0, 0])) : m(k(xa, [0, 1, 0])), Qa = k(xa, Pa);
Na.sort(function (Sa, Ta) { var Ua = h(Sa, Oa), Va = h(Ta, Oa); return Math.atan2(g(Ua, Qa), g(Ua, Pa)) - Math.atan2(g(Va, Qa), g(Va, Pa)); });
if (g(s(Na), xa) < 0) Na.reverse();
if (t(Na) > 1e-12) za.push({ p: Na });
}
if (za.length < 4) return null;
var Ra = { f: za }; v(Ra); return Ra;
}
function A(wa, xa, ya) {
v(xa); var za = wa, Aa;
for (Aa = 0; Aa < xa.f.length; Aa++) { za = z(za, xa.f[Aa].n, xa.f[Aa].d + (ya || 0)); if (!za) return 0; }
return Math.max(0, w(za));
}
function B(wa, xa) {
v(xa); var ya = wa, za;
for (za = 0; za < xa.f.length; za++) { ya = z(ya, xa.f[za].n, xa.f[za].d); if (!ya) return null; }
return ya;
}
function C(wa, xa, ya) { for (var za = 0; za < 3; za++) if (wa.mn[za] > xa.mx[za] + ya || xa.mn[za] > wa.mx[za] + ya) return false; return true; }
function D(wa, xa, ya, za, Aa, Ba, Ca) {
var Da = Aa.length, Ea = [], Fa = [], Ga, Ha = [];
function Ia(La, Ma) { return i(i(i(wa, j(xa, Ma)), j(ya, La[0])), j(za, La[1])); }
for (Ga = 0; Ga < Da; Ga++) { Ea.push(Ia(Aa[Ga], Ba)); Fa.push(Ia(Aa[Ga], Ca)); }
for (Ga = 0; Ga < Da; Ga++) { var Ja = (Ga + 1) % Da; Ha.push({ p: [Ea[Ga], Ea[Ja], Fa[Ja], Fa[Ga]] }); }
Ha.push({ p: Ea.slice() }); Ha.push({ p: Fa.slice() });
var Ka = { f: Ha }; v(Ka); return Ka;
}
function E(wa, xa) { return [[-xa / 2, -wa / 2], [xa / 2, -wa / 2], [xa / 2, wa / 2], [-xa / 2, wa / 2]]; }
function F(wa, xa) { var ya = [], za, Aa; xa = xa || 16; for (za = 0; za < xa; za++) { Aa = 2 * Math.PI * za / xa; ya.push([wa / 2 * Math.cos(Aa), wa / 2 * Math.sin(Aa)]); } return ya; }
function G(wa) {
var xa = [], ya, za, Aa, Ba, Ca, Da, Ea;
for (ya = 0; ya < wa.f.length; ya++) for (za = 0; za < wa.f[ya].p.length; za++) {
Aa = wa.f[ya].p[za]; Ba = wa.f[ya].p[(za + 1) % wa.f[ya].p.length]; Ca = m(h(Ba, Aa)); Ea = true;
for (Da = 0; Da < xa.length; Da++) if (Math.abs(g(xa[Da], Ca)) > 0.999999) { Ea = false; break; }
if (Ea && l(Ca) > 0) xa.push(Ca);
}
return xa;
}
function H(wa, xa) {
v(wa); v(xa);
var ya = [], za = x(wa), Aa = x(xa), Ba = -Infinity, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La, Ma;
wa.f.forEach(function (Qa) { ya.push(Qa.n); }); xa.f.forEach(function (Qa) { ya.push(Qa.n); });
var Na = wa._ar || (wa._ar = G(wa)), Oa = xa._ar || (xa._ar = G(xa));
for (Ca = 0; Ca < Na.length; Ca++) for (Da = 0; Da < Oa.length; Da++) { Fa = k(Na[Ca], Oa[Da]); Ga = l(Fa); if (Ga > 1e-6) ya.push(j(Fa, 1 / Ga)); }
for (Ea = 0; Ea < ya.length; Ea++) {
Fa = ya[Ea]; Ha = Infinity; Ia = -Infinity; Ja = Infinity; Ka = -Infinity;
for (La = 0; La < za.length; La++) { Ma = g(Fa, za[La]); if (Ma < Ha) Ha = Ma; if (Ma > Ia) Ia = Ma; }
for (La = 0; La < Aa.length; La++) { Ma = g(Fa, Aa[La]); if (Ma < Ja) Ja = Ma; if (Ma > Ka) Ka = Ma; }
var Pa = Math.max(Ja - Ia, Ha - Ka);
if (Pa > Ba) Ba = Pa;
}
return Ba;
}
function I(wa, xa) {
var ya = xa.n, za = g(ya, wa) - xa.d, Aa = h(wa, j(ya, za)), Ba = xa.p, Ca, Da = true;
for (Ca = 0; Ca < Ba.length; Ca++) { var Ea = Ba[Ca], Fa = Ba[(Ca + 1) % Ba.length]; if (g(k(h(Fa, Ea), h(Aa, Ea)), ya) < -1e-12) { Da = false; break; } }
if (Da) return Math.abs(za);
var Ga = Infinity;
for (Ca = 0; Ca < Ba.length; Ca++) { var Ha = Ba[Ca], Ia = Ba[(Ca + 1) % Ba.length], Ja = h(Ia, Ha), Ka = Math.max(0, Math.min(1, g(h(wa, Ha), Ja) / (g(Ja, Ja) || 1))); Ga = Math.min(Ga, o(wa, i(Ha, j(Ja, Ka)))); }
return Ga;
}
function J(wa, xa) {
v(wa); v(xa); var ya = x(wa), za = x(xa), Aa = Infinity, Ba, Ca;
for (Ba = 0; Ba < ya.length; Ba++) for (Ca = 0; Ca < xa.f.length; Ca++) Aa = Math.min(Aa, I(ya[Ba], xa.f[Ca]));
for (Ba = 0; Ba < za.length; Ba++) for (Ca = 0; Ca < wa.f.length; Ca++) Aa = Math.min(Aa, I(za[Ba], wa.f[Ca]));
return Aa;
}
function K(wa, xa) {
v(xa); var ya = Infinity, za, Aa;
for (za = 0; za < wa.p.length; za++) for (Aa = 0; Aa < xa.f.length; Aa++) ya = Math.min(ya, I(wa.p[za], xa.f[Aa]));
var Ba = x(xa); for (za = 0; za < Ba.length; za++) ya = Math.min(ya, I(Ba[za], wa));
return ya;
}
function L(wa, xa, ya) {
var za = R(wa), Aa = R(ya); if (!za || !Aa) return null;
var Ba = z(za, j(xa.n, -1), -(xa.d - 0.003)); if (!Ba) return null;
var Ca = 0, Da = 0.35, Ea;
if (A(Ba, Aa, 0) > 1e-10 && X({ _S: Ba, _box: y(Ba), p0: [0, 0, 0], rebaixos: [], fins: [{ planos: [] }, { planos: [] }] }, ya) > 0.0045) return 0;
if (A(Ba, Aa, Da) <= 1e-10) return Infinity;
for (Ea = 0; Ea < 18; Ea++) { var Fa = (Ca + Da) / 2; if (A(Ba, Aa, Fa) > 1e-10) Da = Fa; else Ca = Fa; }
return Da;
}
function M(wa, xa) {
var ya = R(wa), za = R(xa); if (!ya || !za) return null; var Aa = 0, Ba = 0.5, Ca;
if (A(ya, za, 1e-9) > 1e-10 || H(ya, za) <= 0) return 0;
if (A(ya, za, Ba) <= 1e-10) return Infinity;
for (Ca = 0; Ca < 20; Ca++) { var Da = (Aa + Ba) / 2; if (A(ya, za, Da) > 1e-10) Ba = Da; else Aa = Da; }
return Ba;
}
function N(wa, xa) {
var ya = R(wa); if (!ya) return null; v(ya); var za, Aa, Ba = null;
for (za = 0; za < ya.f.length; za++) { Aa = ya.f[za]; if (g(Aa.n, xa.n) > 0.999 && Math.abs(Aa.d - xa.d) < 1e-6 && (!Ba || Aa.a > Ba.a)) Ba = Aa; }
return Ba;
}
var O = 3.0;
function P(wa, xa, ya) {
var za = m(h(xa, wa)), Aa = ya && l(ya) > 0 ? ya : [0, 0, 1], Ba = h(Aa, j(za, g(Aa, za)));
if (l(Ba) < 1e-6) { Aa = Math.abs(za[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; Ba = h(Aa, j(za, g(Aa, za))); }
Ba = m(Ba); return { ex: za, ey: Ba, ez: k(za, Ba) };
}
function Q(wa) {
var xa = P(wa.p0, wa.p1, wa.up), ya = {};
Object.keys(wa).forEach(function (za) { ya[za] = wa[za]; });
ya.ex = xa.ex; ya.ey = xa.ey; ya.ez = xa.ez; ya.L = o(wa.p0, wa.p1);
ya.poli = wa.d ? F(wa.d, 16) : E(wa.b, wa.h); ya.area = wa.d ? Math.PI * wa.d * wa.d / 4 : wa.b * wa.h;
ya.fins = [{ planos: [] }, { planos: [] }]; ya.rebaixos = []; ya._S = null;
return ya;
}
function R(wa) {
if (wa._S) return wa._S;
if (wa.fixo) { wa._S = wa.fixo; v(wa._S); wa._box = y(wa._S); return wa._S; }
var xa = wa.fins[0].planos.length ? -O : 0, ya = wa.L + (wa.fins[1].planos.length ? O : 0), za = D(wa.p0, wa.ex, wa.ey, wa.ez, wa.poli, xa, ya), Aa, Ba;
for (Aa = 0; Aa < 2; Aa++) for (Ba = 0; Ba < wa.fins[Aa].planos.length; Ba++) { var Ca = wa.fins[Aa].planos[Ba]; za = za && z(za, Ca.n, Ca.d); }
if (wa.clips) for (Ba = 0; Ba < wa.clips.length; Ba++) za = za && z(za, wa.clips[Ba].n, wa.clips[Ba].d);
wa._S = za; wa._box = za ? y(za) : null; return za;
}
function S(wa) { wa._S = null; wa._box = null; wa._mesh = null; }
function T(wa, xa) { return g(h(xa, wa.p0), wa.ex); }
function U(wa) { var xa = R(wa); if (!xa) return null; var ya = x(xa), za = Infinity, Aa = -Infinity, Ba, Ca; for (Ba = 0; Ba < ya.length; Ba++) { Ca = T(wa, ya[Ba]); if (Ca < za) za = Ca; if (Ca > Aa) Aa = Ca; } return [za, Aa]; }
function V(wa) {
var xa = R(wa); if (!xa) return 0; var ya = w(xa), za;
for (za = 0; za < wa.rebaixos.length; za++) ya -= A(xa, wa.rebaixos[za], 0);
return ya;
}
function W(wa, xa) {
var ya = R(wa), za = R(xa); if (!ya || !za) return 0;
if (!wa._box || !xa._box || !C(wa._box, xa._box, 0)) return 0;
var Aa = B(ya, za); if (!Aa) return 0; var Ba = w(Aa), Ca, Da;
for (Ca = 0; Ca < wa.rebaixos.length; Ca++) Ba -= A(Aa, wa.rebaixos[Ca], 0);
for (Da = 0; Da < xa.rebaixos.length; Da++) Ba -= A(Aa, xa.rebaixos[Da], 0);
for (Ca = 0; Ca < wa.rebaixos.length; Ca++) { var Ea = B(Aa, wa.rebaixos[Ca]); if (!Ea) continue; for (Da = 0; Da < xa.rebaixos.length; Da++) Ba += A(Ea, xa.rebaixos[Da], 0); }
return Math.max(0, Ba);
}
function X(wa, xa) {
var ya = R(wa), za = R(xa); if (!ya || !za) return 0; var Aa = H(ya, za); return Aa < 0 ? -Aa : 0;
}
function Y(wa, xa, ya) {
var za = xa === 0 ? j(wa.ex, -1) : wa.ex, Aa = wa.ey, Ba = xa === 0 ? j(wa.ez, -1) : wa.ez;
var Ca = g(ya.n, za), Da = g(ya.n, Aa), Ea = g(ya.n, wa.ez);
return { planta: q(Math.atan2(Ea, Ca)), elevacao: q(Math.atan2(Da, Ca)), bisel: q(Math.acos(Math.max(-1, Math.min(1, Ca)))), nx: Ca, ny: Da, nz: Ea };
}
function Z(wa, xa, ya) {
if (!wa.length) return "esquadro";
if (wa.length > 1) return "duplo bisel";
var za = Y(xa, ya, wa[0]);
if (za.bisel < 0.1) return "esquadro";
if (Math.abs(za.planta) < 0.1 || Math.abs(za.elevacao) < 0.1) return "bisel simples";
return "bisel composto";
}
function _(wa, xa) {
v(wa); var ya = [], za = [], Aa, Ba, Ca, Da;
for (Ba = 0; Ba < wa.f.length; Ba++) {
Aa = wa.f[Ba]; Da = ya.length / 3;
for (Ca = 0; Ca < Aa.p.length; Ca++) { var Ea = xa ? h(Aa.p[Ca], xa) : Aa.p[Ca]; ya.push(p(Ea[0], 5), p(Ea[1], 5), p(Ea[2], 5)); }
for (Ca = 1; Ca + 1 < Aa.p.length; Ca++) za.push(Da, Da + Ca, Da + Ca + 1);
}
return { v: ya, f: za };
}
function $(wa) { return [wa[0], wa[2], -wa[1]]; }
function aa(wa) {
var xa = R(wa); if (!xa) return []; var ya = [xa], za, Aa, Ba, Ca, Da;
for (za = 0; za < wa.rebaixos.length; za++) {
Ca = v(wa.rebaixos[za]); Ba = [];
ya.forEach(function (Ea) {
var Fa = Ea, Ga, Ha;
for (Ga = 0; Ga < Ca.f.length; Ga++) {
Da = Ca.f[Ga]; Ha = Fa && z(Fa, j(Da.n, -1), -Da.d);
if (Ha && w(Ha) > 1e-12) Ba.push(Ha);
Fa = Fa && z(Fa, Da.n, Da.d);
if (!Fa) break;
}
});
ya = Ba;
}
return ya;
}
function ba(wa) {
if (wa._mesh) return wa._mesh;
var xa = aa(wa), ya = [], za = [];
xa.forEach(function (Aa) { var Ba = _(Aa), Ca = ya.length / 3, Da; for (Da = 0; Da < Ba.v.length; Da += 3) { var Ea = $([Ba.v[Da], Ba.v[Da + 1], Ba.v[Da + 2]]); ya.push(p(Ea[0], 5), p(Ea[1], 5), p(Ea[2], 5)); } for (Da = 0; Da < Ba.f.length; Da++) za.push(Ba.f[Da] + Ca); });
wa._mesh = { v: ya, f: za }; return wa._mesh;
}
function ca(wa, xa) {
var ya = 8, za = $(wa), Aa = m(k(za, Math.abs(za[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), Ba = k(za, Aa), Ca = j(za, xa);
return { forma: "extrusao", contorno: [[-ya, -ya], [ya, -ya], [ya, ya], [-ya, ya]], altura: ya, plano: { o: [p(Ca[0], 6), p(Ca[1], 6), p(Ca[2], 6)], u: Aa.map(function (Da) { return p(Da, 6); }), v: Ba.map(function (Da) { return p(Da, 6); }) } };
}
function da(wa, xa) {
var ya = R(wa); if (!ya) return null;
var za = U(wa), Aa = za[0] - 0.02, Ba = za[1] + 0.02, Ca = i(wa.p0, j(wa.ex, Aa));
var Da = $(wa.ex), Ea = $(wa.ey), Fa = m(k(Ea, Da));
var Ga = { forma: "extrusao", contorno: wa.poli.map(function (Ka) { var La = $(i(j(wa.ey, Ka[0]), j(wa.ez, Ka[1]))); return [p(g(La, Fa), 5), p(g(La, Ea), 5)]; }), altura: p(Ba - Aa, 5), plano: { o: $(Ca), u: Fa, v: Ea } };
var Ha, Ia;
for (Ha = 0; Ha < 2; Ha++) for (Ia = 0; Ia < wa.fins[Ha].planos.length; Ia++) { var Ja = wa.fins[Ha].planos[Ia]; Ga = { forma: "bool", tipo: "subtracao", a: Ga, b: ca(Ja.n, Ja.d) }; }
if (wa.clips) wa.clips.forEach(function (Ka) { Ga = { forma: "bool", tipo: "subtracao", a: Ga, b: ca(Ka.n, Ka.d) }; });
if (!xa) wa.rebaixos.forEach(function (Ka) { Ga = { forma: "bool", tipo: "subtracao", a: Ga, b: ea(Ka) }; });
return Ga;
}
function ea(wa) {
v(wa); var xa = y(wa), ya = j(i(xa.mn, xa.mx), 0.5), za = xa.mx[0] - xa.mn[0] + 0.2, Aa = xa.mx[1] - xa.mn[1] + 0.2, Ba = xa.mx[2] - xa.mn[2] + 0.2;
var Ca = $([xa.mn[0] - 0.1, xa.mn[1] - 0.1, xa.mn[2] - 0.1]);
var Da = { forma: "extrusao", contorno: [[0, 0], [za, 0], [za, Ba], [0, Ba]], altura: p(Aa, 5), plano: { o: [p(Ca[0], 5), p(Ca[1], 5), p(Ca[2], 5)], u: [1, 0, 0], v: [0, 1, 0] } };
Da.plano.o = [p(Ca[0], 5), p(Ca[1], 5), p($([0, xa.mx[1] + 0.1, 0])[2], 5)];
Da.contorno = [[0, 0], [p(za, 5), 0], [p(za, 5), p(Ba, 5)], [0, p(Ba, 5)]];
wa.f.forEach(function (Ea) { Da = { forma: "bool", tipo: "subtracao", a: Da, b: ca(Ea.n, Ea.d) }; });
return Da;
}
function fa(wa, xa) {
xa = xa || {}; var ya = { contatos: [], folgas: [], mitres: [], rebaixos: [], naoResolvidos: [], passos: 0 }, za, Aa, Ba;
wa.forEach(function (Ya) { R(Ya); });
function Ca(Ya) { return xa.rank ? xa.rank(Ya) : 0; }
function Da(Ya, Za) {
if (xa.hospeda) { var _a = xa.hospeda(Ya, Za); if (_a === true) return true; if (_a === false) return false; var $a = xa.hospeda(Za, Ya); if ($a === true) return false; }
var ab = Ca(Ya), bb = Ca(Za); if (ab !== bb) return ab > bb;
if (Math.abs(Ya.area - Za.area) > 1e-9) return Ya.area > Za.area;
return null;
}
for (za = 0; za < 12; za++) {
var Ea = false, Fa = [];
for (Aa = 0; Aa < wa.length; Aa++) for (Ba = Aa + 1; Ba < wa.length; Ba++) {
var Ga = wa[Aa], Ha = wa[Ba]; if (!Ga._box || !Ha._box || !C(Ga._box, Ha._box, 0)) continue;
if (xa.ignora && xa.ignora(Ga, Ha)) continue;
var Ia = W(Ga, Ha); if (Ia > c && X(Ga, Ha) > e) Fa.push({ A: Ga, B: Ha, vol: Ia });
}
ya.passos = za + 1;
if (!Fa.length) break;
Fa.forEach(function (Ya) { Ya.emp = Da(Ya.A, Ya.B) === null ? 1 : 0; Ya.pg = Math.min(Ca(Ya.A), Ca(Ya.B)); });
Fa.sort(function (Ya, Za) { return Ya.emp !== Za.emp ? Ya.emp - Za.emp : (Ya.pg !== Za.pg ? Za.pg - Ya.pg : Za.vol - Ya.vol); });
for (Aa = 0; Aa < Fa.length; Aa++) {
var Ja = Fa[Aa], Ka = Ja.A, La = Ja.B;
if (W(Ka, La) <= c || X(Ka, La) <= e) continue;
var Ma = Da(Ka, La), Na, Oa, Pa = xa.folga ? xa.folga(Ka, La) : 0, Qa;
if (Ma === null) { Qa = la(Ka, La, Pa, ya); }
else {
Na = Ma ? Ka : La; Oa = Ma ? La : Ka;
var Ra = B(R(Oa), R(Na)), Sa = 0;
if (Ra) { var Ta = T(Oa, u(Ra)); Sa = Math.min(Ta, Oa.L - Ta); }
var Ua = Sa <= Math.max(0.5, 2.5 * Math.max(Oa.b || Oa.d || 0, Oa.h || Oa.d || 0));
Qa = (Ua && (ja(Oa, Na, Pa, ya, xa) || ka(Oa, Na, Pa, ya))) || ma(Oa, Na, ya);
}
if (Qa) Ea = true;
}
if (!Ea) break;
}
wa.forEach(function (Ya) { R(Ya); });
wa.forEach(function (Ya) {
var Za, _a = false;
for (Za = 0; Za < 2; Za++) {
var $a = Ya.fins[Za].planos.length;
Ya.fins[Za].planos = Ya.fins[Za].planos.filter(function (ab) {
var bb = N(Ya, ab); if (!(bb && bb.a > 1e-6)) return false;
var cb = R(Ya), db = Ya.fins[Za].planos; Ya.fins[Za].planos = db.filter(function (hb) { return hb !== ab; }); S(Ya);
var eb = R(Ya), fb = 1; if (cb && eb) { var gb = B(cb, eb); fb = w(cb) + w(eb) - 2 * (gb ? w(gb) : 0); }
Ya.fins[Za].planos = db; S(Ya); R(Ya);
return fb > 1e-9;
});
if (Ya.fins[Za].planos.length !== $a) _a = true;
}
if (_a) { S(Ya); R(Ya); }
});
for (Aa = 0; Aa < wa.length; Aa++) for (Ba = Aa + 1; Ba < wa.length; Ba++) {
var Va = wa[Aa], Wa = wa[Ba]; if (!Va._box || !Wa._box || !C(Va._box, Wa._box, 0)) continue;
if (xa.ignora && xa.ignora(Va, Wa)) continue;
var Xa = W(Va, Wa); if (Xa > c && X(Va, Wa) > e) ya.naoResolvidos.push({ a: Va.id, b: Wa.id, volume_mm3: Xa * 1e9, penetracao_mm: X(Va, Wa) * 1000 });
}
return ya;
}
function ga(wa) { var xa = R(wa); return xa ? w(xa) : 0; }
function ha(wa, xa) {
var ya = B(R(wa), R(xa)); if (!ya) return 0; var za = u(ya), Aa = T(wa, za);
return Aa < wa.L / 2 ? 0 : 1;
}
function ia(wa, xa) { return { n: j(wa.n, -1), d: -(wa.d + xa) }; }
function ja(wa, xa, ya, za, Aa) {
var Ba = R(xa); if (!Ba) return false; v(Ba);
var Ca = ha(wa, xa), Da = null, Ea = wa.area * wa.L, Fa, Ga, Ha, Ia = wa.fins[Ca].planos.slice();
var Ja = Ca === 0 ? 0 : wa.L, Ka = ga(wa);
for (Fa = 0; Fa < Ba.f.length; Fa++) {
Ga = Ba.f[Fa]; Ha = ia(Ga, ya);
if (g(Ha.n, Ca === 0 ? j(wa.ex, -1) : wa.ex) < 0.2) continue;
wa.fins[Ca].planos = Ia.concat([Ha]); S(wa);
var La = R(wa), Ma = !!La;
if (Ma) {
var Na = U(wa), Oa = Ca === 0 ? Na[0] : Na[1], Pa = Math.abs(Oa - Ja), Qa = Ca === 0 ? Na[1] : Na[0];
var Ra = W(wa, xa), Sa = Math.abs(Qa - (Ca === 0 ? wa.L : 0)) > 0.35 * wa.L;
if ((Ra <= c || X(wa, xa) <= e) && !Sa && Na[1] - Na[0] > 0.3 * wa.L && Pa <= Math.max(0.35, 0.2 * wa.L)) {
var Ta = Math.abs(ga(wa) - Ka) + 1e-4 * Pa; if ((!Da || Ta < Da.sc) && Math.abs(L(wa, Ha, xa) - ya) < 0.0006) Da = { pl: Ha, sc: Ta, k: Fa };
}
}
}
wa.fins[Ca].planos = Ia; S(wa);
if (!Da) return false;
var Ua = Da.pl; Ua.contra = xa.id; Ua.contras = [xa.id]; Ua.tipo = ya > 0 ? "folga" : "contato"; Ua.folga = ya; Ua.faceDe = Da.k;
var Va = null; Ia.forEach(function (Wa) { if (Math.abs(g(Wa.n, Ua.n) - 1) < 1e-9 && Math.abs(Wa.d - Ua.d) < 1e-7) Va = Wa; });
if (Va) { (Va.contras = Va.contras || [Va.contra]).push(xa.id); wa.fins[Ca].planos = Ia; }
else wa.fins[Ca].planos = Ia.concat([Ua]);
S(wa); R(wa);
(ya > 0 ? za.folgas : za.contatos).push({ convidada: wa.id, hospedeira: xa.id, ponta: Ca, folga: ya });
return true;
}
function ka(wa, xa, ya, za) {
var Aa = R(xa); if (!Aa) return false; v(Aa);
var Ba = ha(wa, xa), Ca = wa.fins[Ba].planos.slice(), Da = null, Ea, Fa;
for (Ea = 0; Ea < Aa.f.length; Ea++) for (Fa = Ea + 1; Fa < Aa.f.length; Fa++) {
var Ga = ia(Aa.f[Ea], ya), Ha = ia(Aa.f[Fa], ya), Ia = Ba === 0 ? j(wa.ex, -1) : wa.ex;
if (g(Ga.n, Ia) < 0.2 && g(Ha.n, Ia) < 0.2) continue;
wa.fins[Ba].planos = Ca.concat([Ga, Ha]); S(wa); var Ja = R(wa);
if (Ja) { var Ka = U(wa); if ((W(wa, xa) <= c || X(wa, xa) <= e) && Ka[1] - Ka[0] > 0.5 * wa.L) { var La = Math.abs(Ka[1] - Ka[0] - wa.L); if (!Da || La < Da.sc) Da = { p1: Ga, p2: Ha, sc: La }; } }
}
wa.fins[Ba].planos = Ca; S(wa);
if (!Da) return false;
[Da.p1, Da.p2].forEach(function (Ma) { Ma.contra = xa.id; Ma.tipo = ya > 0 ? "folga" : "contato"; Ma.folga = ya; });
wa.fins[Ba].planos = Ca.concat([Da.p1, Da.p2]); S(wa); R(wa);
(ya > 0 ? za.folgas : za.contatos).push({ convidada: wa.id, hospedeira: xa.id, ponta: Ba, folga: ya, duplo: true });
return true;
}
function la(wa, xa, ya, za) {
var Aa, Ba, Ca = Infinity, Da = [[0, 0], [0, 1], [1, 0], [1, 1]];
Da.forEach(function (Ma) { var Na = o(Ma[0] === 0 ? wa.p0 : wa.p1, Ma[1] === 0 ? xa.p0 : xa.p1); if (Na < Ca) { Ca = Na; Aa = Ma[0]; Ba = Ma[1]; } });
if (Ca > 0.35) return false;
var Ea = Aa === 0 ? wa.p0 : wa.p1, Fa = Ba === 0 ? xa.p0 : xa.p1, Ga = j(i(Ea, Fa), 0.5);
var Ha = m(Aa === 0 ? wa.ex : j(wa.ex, -1)), Ia = m(Ba === 0 ? xa.ex : j(xa.ex, -1)), Ja = m(h(Ha, Ia));
if (l(Ja) < 1e-6) return false;
var Ka = { n: j(Ja, -1), d: -g(Ja, Ga) - ya / 2, contra: xa.id, tipo: ya > 0 ? "folga" : "contato", folga: ya, mitre: true };
var La = { n: Ja, d: g(Ja, Ga) - ya / 2, contra: wa.id, tipo: ya > 0 ? "folga" : "contato", folga: ya, mitre: true };
wa.fins[Aa].planos.push(Ka); xa.fins[Ba].planos.push(La); S(wa); S(xa); R(wa); R(xa);
za.mitres.push({ a: wa.id, b: xa.id, pontaA: Aa, pontaB: Ba, folga: ya });
return true;
}
function ma(wa, xa, ya) {
var za = R(wa), Aa = R(xa); if (!za || !Aa) return false;
var Ba = B(za, Aa); if (!Ba) return false;
var Ca = Aa, Da = 0, Ea = x(Ba), Fa;
for (Fa = 0; Fa < Ea.length; Fa++) { Da = Math.max(Da, Math.abs(g(h(Ea[Fa], wa.p0), wa.ey))); }
var Ga = 24, Ha, Ia = 0;
for (Ha = 0; Ha <= Ga; Ha++) {
var Ja = wa.L * Ha / Ga, Ka = D(i(wa.p0, j(wa.ex, Ja)), wa.ex, wa.ey, wa.ez, wa.poli, -0.002, 0.002), La = w(Ka), Ma = A(Ka, Aa, 0);
if (La > 0) Ia = Math.max(Ia, Ma / La);
}
if (Ia > 0.98) return false;
var Na = w(Ba) / Math.max(w(za), 1e-12);
if (Na > 0.5) return false;
wa.rebaixos.push(Ba); S(wa); R(wa);
ya.rebaixos.push({ peca: wa.id, hospedeira: xa.id, volume_cm3: w(Ba) * 1e6 });
return true;
}
function na(wa, xa, ya) {
xa = xa || {}; var za = [], Aa = [], Ba = {}, Ca, Da, Ea, Fa, Ga = xa.toleranciaContato || 0.001, Ha = xa.folgaMin == null ? 0.0095 : xa.folgaMin, Ia = xa.folgaMax == null ? 0.0125 : xa.folgaMax;
wa.forEach(function (Va) { R(Va); });
var Ja = [];
for (Ca = 0; Ca < wa.length; Ca++) for (Da = Ca + 1; Da < wa.length; Da++) {
var Ka = wa[Ca], La = wa[Da]; if (!Ka._box || !La._box || !C(Ka._box, La._box, 0)) continue;
if (xa.ignora && xa.ignora(Ka, La)) continue;
var Ma = W(Ka, La), Na = Ma > 0 ? X(Ka, La) : 0;
if ((Ma > c && Na > e) || Na > d) Ja.push({ a: Ka.id, b: La.id, volume_mm3: p(Ma * 1e9, 2), penetracao_mm: p(Na * 1000, 2) });
}
Ja.forEach(function (Va) { za.push({ regra: "interpenetracao", a: Va.a, b: Va.b, texto: "peças " + Va.a + " e " + Va.b + " se interpenetram (" + Va.volume_mm3 + " mm³; " + Va.penetracao_mm + " mm)" }); });
var Oa = [], Pa = [];
function Qa(Va) { for (var Wa = 0; Wa < wa.length; Wa++) if (wa[Wa].id === Va) return wa[Wa]; return null; }
wa.forEach(function (Va) {
for (Ea = 0; Ea < 2; Ea++) Va.fins[Ea].planos.forEach(function (Wa) {
if (!Wa.contra) return; var Xa = Qa(Wa.contra); if (!Xa) return;
var Ya = N(Va, Wa); if (!Ya || Ya.a < 4e-4) return;
var Za = (Wa.contras || [Wa.contra]).slice();
wa.forEach(function (bb) {
if (bb === Va || Za.indexOf(bb.id) >= 0) return; var cb = R(bb); if (!cb) return; v(cb);
for (var db = 0; db < cb.f.length; db++) if (g(cb.f[db].n, Wa.n) < -0.999999 && Math.abs(cb.f[db].d + Wa.d + (Wa.folga || 0)) < 1e-6) { Za.push(bb.id); return; }
});
var _a = Infinity, $a = Xa; Za.forEach(function (bb) { var cb = Qa(bb); if (!cb) return; var db = L(Va, Wa, cb); if (db != null && db < _a) { _a = db; $a = cb; } });
if (_a === Infinity && !isFinite(_a)) _a = L(Va, Wa, Xa);
Xa = $a;
var ab = { convidada: Va.id, hospedeira: Xa.id, ponta: Ea, tipo: Wa.tipo, distancia_mm: p(_a * 1000, 3), folga_prevista_mm: p((Wa.folga || 0) * 1000, 1), mitre: !!Wa.mitre };
if (Wa.tipo === "contato" && _a > Ga && xa.parcial && xa.parcial(Va)) {
ab.parcial = true; Oa.push(ab); Aa.push({ regra: "contato_parcial", a: Va.id, b: Xa.id, texto: "contato parcial " + Va.id + " × " + Xa.id + " (" + p(_a * 1000, 1) + " mm em parte da face; peça só-tração presa por chapa)" }); return;
}
if (Wa.tipo === "contato") { Oa.push(ab); if (_a > Ga) za.push({ regra: "contato_faltando", a: Va.id, b: Xa.id, texto: "contato previsto " + Va.id + " × " + Xa.id + " com folga de " + p(_a * 1000, 2) + " mm (> 1 mm)" }); }
else { Pa.push(ab); if (_a < Ha || _a > Ia) za.push({ regra: "folga_fora", a: Va.id, b: Xa.id, texto: "folga construtiva " + Va.id + " × " + Xa.id + " = " + p(_a * 1000, 2) + " mm (previsto " + p((Wa.folga || 0) * 1000, 0) + " mm; aceita " + p(Ha * 1000, 1) + " a " + p(Ia * 1000, 1) + " mm)" }); }
});
});
var Ra = [];
(xa.apoios ? xa.apoios(wa) : []).forEach(function (Va) {
if (!Va.b) { Ra.push({ a: Va.a.id, b: null, motivo: Va.motivo, distancia_mm: 1e6 }); za.push({ regra: "contato_faltando", a: Va.a.id, b: null, texto: "apoio previsto sem peça: " + Va.motivo }); return; }
var Wa = M(Va.a, Va.b); Ra.push({ a: Va.a.id, b: Va.b.id, motivo: Va.motivo, distancia_mm: Wa === Infinity ? 1e6 : p(Wa * 1000, 3) });
if (Wa > Ga) za.push({ regra: "contato_faltando", a: Va.a.id, b: Va.b.id, texto: "apoio previsto (" + Va.motivo + ") " + Va.a.id + " sobre " + Va.b.id + " com folga de " + (Wa === Infinity ? "> 500" : p(Wa * 1000, 2)) + " mm (> 1 mm)" });
});
var Sa = [];
wa.forEach(function (Va) {
for (Ea = 0; Ea < 2; Ea++) {
var Wa = Va.fins[Ea].planos, Xa = xa.livre ? xa.livre(Va, Ea) : null, Ya = false, Za = "";
if (Wa.length && Wa.every(function (cb) { return cb.contra; })) { Ya = true; Za = "termina na face de " + Wa.map(function (cb) { return cb.contra; }).join(", "); }
else if (Xa) { Ya = true; Za = Xa; }
else {
var _a = U(Va), $a = Ea === 0 ? _a[0] : _a[1], ab = D(i(Va.p0, j(Va.ex, Ea === 0 ? $a : $a - 0.002)), Va.ex, Va.ey, Va.ez, Va.poli, 0, 0.002);
for (Fa = 0; Fa < wa.length; Fa++) { var bb = wa[Fa]; if (bb === Va || !bb._box) continue; if (A(ab, R(bb), Ga + 1e-9) > 1e-10) { Ya = true; Za = "encosta em " + bb.id; break; } }
}
Sa.push({ peca: Va.id, ponta: Ea, ok: Ya, razao: Za });
if (!Ya) za.push({ regra: "ponta_solta", a: Va.id, b: null, texto: "ponta " + (Ea === 0 ? "inicial" : "final") + " de " + Va.id + " não termina num nó nem na face de outra peça" });
}
});
var Ta = oa(wa, xa);
Ta.forEach(function (Va) { if (!Va.ok) za.push({ regra: "eixos_nao_concorrem", a: Va.pecas.join(","), b: null, texto: "nó " + Va.id + ": eixos de " + Va.pecas.join(", ") + " passam a até " + p(Va.maxDesvio_mm, 1) + " mm do ponto do nó sem excentricidade declarada" }); });
if (ya) ya.naoResolvidos.forEach(function (Va) { if (!Ja.some(function (Wa) { return Wa.a === Va.a && Wa.b === Va.b; })) za.push({ regra: "interpenetracao", a: Va.a, b: Va.b, texto: "peças " + Va.a + " e " + Va.b + " se interpenetram sem corte possível (" + p(Va.volume_mm3, 1) + " mm³)" }); });
var Ua = {}; za.forEach(function (Va) { Ua[Va.regra] = (Ua[Va.regra] || 0) + 1; });
return { ok: za.length === 0, achados: za, avisos: Aa, porRegra: Ua, interpenetracoes: Ja, contatos: Oa, folgas: Pa, apoios: Ra, pontas: Sa, nos: Ta, nPecas: wa.length };
}
function oa(wa, xa) {
var ya = {}, za = [], Aa = 0;
function Ba(Ea) { return Math.round(Ea[0] * 250) + "," + Math.round(Ea[1] * 250) + "," + Math.round(Ea[2] * 250); }
function Ca(Ea, Fa) { var Ga = Ba(Ea), Ha = ya[Ga]; if (!Ha) { Ha = ya[Ga] = { id: "N" + (++Aa), p: Ea, pecas: [], eix: [] }; za.push(Ha); } if (Ha.pecas.indexOf(Fa.id) < 0) { Ha.pecas.push(Fa.id); Ha.eix.push(Fa); } }
wa.forEach(function (Ea) { var Fa = Ea.noCalc0 || Ea.p0, Ga = Ea.noCalc1 || Ea.p1; Ca(Fa, Ea); Ca(Ga, Ea); (Ea.nosCalc || []).forEach(function (Ha) { Ca(Ha, Ea); }); });
var Da = [];
za.forEach(function (Ea) {
if (Ea.pecas.length < 2) return;
var Fa = 0, Ga = [];
Ea.eix.forEach(function (Ha) {
var Ia = Ha.noCalc ? null : null, Ja = Ea.p, Ka = Ha.excent || 0;
var La = g(h(Ja, Ha.p0), Ha.ex), Ma = i(Ha.p0, j(Ha.ex, La)), Na = o(Ja, Ma);
Ga.push({ peca: Ha.id, desvio_mm: p(Na * 1000, 1), declarada_mm: p(Ka * 1000, 1) });
var Oa = Math.max(0, Na - Ka - 0.001); if (Oa * 1000 > Fa) Fa = Oa * 1000;
});
Da.push({ id: Ea.id, ponto: Ea.p.map(function (Ha) { return p(Ha, 3); }), pecas: Ea.pecas, desvios: Ga, maxDesvio_mm: Fa, ok: Fa <= 1, excentrico: Ga.some(function (Ha) { return Ha.desvio_mm > 1; }) });
});
return Da;
}
function pa(wa) {
var xa = R(wa); if (!xa) return null; var ya = U(wa), za = ya[1] - ya[0], Aa, Ba, Ca;
var Da = { topo: null, fundo: null, ladoA: null, ladoB: null }, Ea = { topo: wa.ey, fundo: j(wa.ey, -1), ladoA: wa.ez, ladoB: j(wa.ez, -1) };
v(xa);
Object.keys(Ea).forEach(function (Fa) {
var Ga = null; xa.f.forEach(function (Ja) { if (g(Ja.n, Ea[Fa]) > 0.999 && (!Ga || Ja.a > Ga.a)) Ga = Ja; });
if (Ga) { var Ha = Infinity, Ia = -Infinity; Ga.p.forEach(function (Ja) { var Ka = T(wa, Ja); if (Ka < Ha) Ha = Ka; if (Ka > Ia) Ia = Ka; }); Da[Fa] = p(Ia - Ha, 4); }
});
return { eixo: p(wa.L, 4), bruto: p(za, 4), faces: Da, s0: ya[0], s1: ya[1] };
}
function qa(wa) {
var xa = pa(wa), ya = [0, 1].map(function (za) {
var Aa = wa.fins[za].planos, Ba = Aa.map(function (Ca) { var Da = Y(wa, za, Ca); return { planta: p(Da.planta, 2), elevacao: p(Da.elevacao, 2), bisel: p(Da.bisel, 2), contra: Ca.contra || null, tipo: Ca.tipo || null, folga_mm: p((Ca.folga || 0) * 1000, 1) }; });
return { ponta: za, corte: Z(Aa, wa, za), planos: Ba };
});
return { id: wa.id, g: wa.g, b: wa.b, h: wa.h, d: wa.d || null, medidas: xa, pontas: ya, rebaixos: wa.rebaixos.length };
}
function ra(wa) {
function xa(ya) { return ya.planos.map(function (za) { return za.planta + "/" + za.elevacao + "/" + za.bisel; }).join("+") || "0"; }
return [wa.g, wa.b, wa.h, wa.d, wa.medidas.bruto, wa.pontas[0].corte, xa(wa.pontas[0]), wa.pontas[1].corte, xa(wa.pontas[1]), wa.rebaixos].join("|");
}
function sa(wa) {
var xa = {}, ya = [];
wa.forEach(function (za) {
var Aa = qa(za); if (!Aa.medidas) return; var Ba = ra(Aa);
if (!xa[Ba]) { xa[Ba] = { f: Aa, ids: [], qtd: 0 }; ya.push(Ba); } xa[Ba].ids.push(za.id); xa[Ba].qtd++;
});
return ya.map(function (za, Aa) {
var Ba = xa[za], Ca = Ba.f; return { marca: Ca.g + "-" + (Aa + 1), g: Ca.g, secao: Ca.d ? "Ø" + p(Ca.d * 100, 1) : p(Ca.b * 100, 1) + "×" + p(Ca.h * 100, 1), bruto_mm: Math.round(Ca.medidas.bruto * 1000), eixo_mm: Math.round(Ca.medidas.eixo * 1000), faces_mm: Ca.medidas.faces, pontaA: Ca.pontas[0], pontaB: Ca.pontas[1], rebaixos: Ca.rebaixos, qtd: Ba.qtd, ids: Ba.ids };
}).sort(function (za, Aa) { return za.g < Aa.g ? -1 : za.g > Aa.g ? 1 : Aa.bruto_mm - za.bruto_mm; });
}
function ta(wa, xa, ya, za, Aa) {
var Ba = Math.abs(xa[0]) < 0.9 ? m(k(xa, [1, 0, 0])) : m(k(xa, [0, 1, 0])), Ca = k(xa, Ba), Da = [], Ea = Aa || 10, Fa;
for (Fa = 0; Fa < Ea; Fa++) Da.push([ya / 2 * Math.cos(2 * Math.PI * Fa / Ea), ya / 2 * Math.sin(2 * Math.PI * Fa / Ea)]);
return D(h(wa, j(xa, za / 2)), xa, Ba, Ca, Da, 0, za);
}
function ua(wa, xa, ya, za, Aa, Ba, Ca) { return D(wa, xa, ya, za, [[-Ba / 2, -Ca / 2], [Ba / 2, -Ca / 2], [Ba / 2, Ca / 2], [-Ba / 2, Ca / 2]], -Aa / 2, Aa / 2); }
var va = {
FOLGA: f, TOL_VOL: c, TOL_PEN: d,
v: { dot: g, sub: h, add: i, mul: j, cruz: k, un: m, len: l, dist: o, lerp: n, rd: p, deg: q },
prismaPoli: D, retPoli: E, circPoli: F, cortar: z, volume: w, vertices: x, caixaDe: y, volInter: A, interSolido: B, prep: v,
sat: H, distancia: J, distFaceSolido: K, folgaPlano: L, folgaPecas: M, faceNoPlano: N, TOL_NUM: e, criarPeca: Q, solidoDe: R, invalidar: S, extensaoAxial: U, volumePeca: V, volInterPecas: W, penetracao: X,
angulosPlano: Y, tipoCorte: Z, malhaPeca: ba, malhaDeSolido: _, receitaPeca: da, partesConvexas: aa,
resolver: fa, conferir: na, nosDe: oa, medidasPeca: pa, fichaPeca: qa, listaCorte: sa, cilindro: ta, chapaPlana: ua, quadro: P, sDe: T
};
if (typeof module !== "undefined" && module.exports) module.exports = va; else a.MadEncaixe = va;
})(typeof window !== "undefined" ? window : this);
