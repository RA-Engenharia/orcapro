/*RA:9bd746e89f93d60ff770883c3de9c4e5:60c3f6b58b71ba3c42387592ee2566cf*/
(function (a) {
"use strict";
var b = Math.PI / 180, c = Math.sin, d = Math.cos, e = Math.min, f = Math.max, g = Math.sqrt, h = Math.abs, i = Math.PI;
var j = ["E", "D"];
function k(ja) { return g(ja[0] * ja[0] + ja[1] * ja[1] + ja[2] * ja[2]); }
function l(ja, ka) { return [ja[0] - ka[0], ja[1] - ka[1], ja[2] - ka[2]]; }
function m(ja, ka) { return [ja[0] + ka[0], ja[1] + ka[1], ja[2] + ka[2]]; }
function n(ja, ka) { return [ja[0] * ka, ja[1] * ka, ja[2] * ka]; }
function o(ja, ka) { return ja[0] * ka[0] + ja[1] * ka[1] + ja[2] * ka[2]; }
function p(ja, ka) { return [ja[1] * ka[2] - ja[2] * ka[1], ja[2] * ka[0] - ja[0] * ka[2], ja[0] * ka[1] - ja[1] * ka[0]]; }
function q(ja) { var ka = k(ja) || 1; return [ja[0] / ka, ja[1] / ka, ja[2] / ka]; }
function r(ja, ka) { return l(ja, n(ka, o(ja, ka))); }
function s(ja, ka, la) { return ja < ka ? ka : ja > la ? la : ja; }
function t(ja, ka, la) { return ja + (ka - ja) * la; }
function u(ja) { ja = s(ja, 0, 1); return ja * ja * ja * (ja * (6 * ja - 15) + 10); }
function v(ja) { ja = (ja + 180) % 360; if (ja < 0) ja += 360; return ja - 180; }
function w(ja, ka) {
return [ja[0] * ka[0] + ja[1] * ka[3] + ja[2] * ka[6], ja[0] * ka[1] + ja[1] * ka[4] + ja[2] * ka[7], ja[0] * ka[2] + ja[1] * ka[5] + ja[2] * ka[8],
ja[3] * ka[0] + ja[4] * ka[3] + ja[5] * ka[6], ja[3] * ka[1] + ja[4] * ka[4] + ja[5] * ka[7], ja[3] * ka[2] + ja[4] * ka[5] + ja[5] * ka[8],
ja[6] * ka[0] + ja[7] * ka[3] + ja[8] * ka[6], ja[6] * ka[1] + ja[7] * ka[4] + ja[8] * ka[7], ja[6] * ka[2] + ja[7] * ka[5] + ja[8] * ka[8]];
}
function x() { var ja = arguments[0]; for (var ka = 1; ka < arguments.length; ka++) ja = w(ja, arguments[ka]); return ja; }
function y(ja) { return [ja[0], ja[3], ja[6], ja[1], ja[4], ja[7], ja[2], ja[5], ja[8]]; }
function z(ja, ka) { return [ja[0] * ka[0] + ja[1] * ka[1] + ja[2] * ka[2], ja[3] * ka[0] + ja[4] * ka[1] + ja[5] * ka[2], ja[6] * ka[0] + ja[7] * ka[1] + ja[8] * ka[2]]; }
function A(ja) { var ka = d(ja * b), la = c(ja * b); return [1, 0, 0, 0, ka, -la, 0, la, ka]; }
function B(ja) { var ka = d(ja * b), la = c(ja * b); return [ka, 0, la, 0, 1, 0, -la, 0, ka]; }
function C(ja) { var ka = d(ja * b), la = c(ja * b); return [ka, -la, 0, la, ka, 0, 0, 0, 1]; }
function D(ja, ka) {
var la = d(ka * b), ma = c(ka * b), na = 1 - la, oa = ja[0], pa = ja[1], qa = ja[2];
return [na * oa * oa + la, na * oa * pa - ma * qa, na * oa * qa + ma * pa, na * oa * pa + ma * qa, na * pa * pa + la, na * pa * qa - ma * oa, na * oa * qa - ma * pa, na * pa * qa + ma * oa, na * qa * qa + la];
}
function E(ja, ka, la) { return [ja[0], ka[0], la[0], ja[1], ka[1], la[1], ja[2], ka[2], la[2]]; }
var F = [1, 0, 0, 0, 1, 0, 0, 0, 1], G = E([-1, 0, 0], [0, -1, 0], [0, 0, 1]);
function H(ja) {
var ka = ja[0], la = ja[1], ma = ja[2], na = ja[3];
return [1 - 2 * (la * la + ma * ma), 2 * (ka * la - ma * na), 2 * (ka * ma + la * na), 2 * (ka * la + ma * na), 1 - 2 * (ka * ka + ma * ma), 2 * (la * ma - ka * na), 2 * (ka * ma - la * na), 2 * (la * ma + ka * na), 1 - 2 * (ka * ka + la * la)];
}
function I(ja) {
var ka = ja[0] + ja[4] + ja[8], la, ma;
if (ka > 0) { ma = g(ka + 1) * 2; la = [(ja[7] - ja[5]) / ma, (ja[2] - ja[6]) / ma, (ja[3] - ja[1]) / ma, ma / 4]; }
else if (ja[0] > ja[4] && ja[0] > ja[8]) { ma = g(1 + ja[0] - ja[4] - ja[8]) * 2; la = [ma / 4, (ja[1] + ja[3]) / ma, (ja[2] + ja[6]) / ma, (ja[7] - ja[5]) / ma]; }
else if (ja[4] > ja[8]) { ma = g(1 + ja[4] - ja[0] - ja[8]) * 2; la = [(ja[1] + ja[3]) / ma, ma / 4, (ja[5] + ja[7]) / ma, (ja[2] - ja[6]) / ma]; }
else { ma = g(1 + ja[8] - ja[0] - ja[4]) * 2; la = [(ja[2] + ja[6]) / ma, (ja[5] + ja[7]) / ma, ma / 4, (ja[3] - ja[1]) / ma]; }
var na = g(la[0] * la[0] + la[1] * la[1] + la[2] * la[2] + la[3] * la[3]); return [la[0] / na, la[1] / na, la[2] / na, la[3] / na];
}
function J(ja, ka, la) {
var ma = ja[0] * ka[0] + ja[1] * ka[1] + ja[2] * ka[2] + ja[3] * ka[3], na = 1, oa = 1 - la, pa = la, qa, ra, sa, ta;
if (ma < 0) { ma = -ma; na = -1; }
if (ma < 0.9995) { qa = Math.acos(ma); ra = c(qa); oa = c((1 - la) * qa) / ra; pa = c(la * qa) / ra; }
sa = [ja[0] * oa + ka[0] * pa * na, ja[1] * oa + ka[1] * pa * na, ja[2] * oa + ka[2] * pa * na, ja[3] * oa + ka[3] * pa * na];
ta = g(sa[0] * sa[0] + sa[1] * sa[1] + sa[2] * sa[2] + sa[3] * sa[3]); return [sa[0] / ta, sa[1] / ta, sa[2] / ta, sa[3] / ta];
}
function K(ja, ka) { return J([0, 0, 0, 1], ja, ka); }
function L(ja, ka) { return [ja[3] * ka[0] + ja[0] * ka[3] + ja[1] * ka[2] - ja[2] * ka[1], ja[3] * ka[1] - ja[0] * ka[2] + ja[1] * ka[3] + ja[2] * ka[0], ja[3] * ka[2] + ja[0] * ka[1] - ja[1] * ka[0] + ja[2] * ka[3], ja[3] * ka[3] - ja[0] * ka[0] - ja[1] * ka[1] - ja[2] * ka[2]]; }
function M(ja) { return [-ja[0], -ja[1], -ja[2], ja[3]]; }
function N(ja, ka, la) { return H(J(I(ja), I(ka), la)); }
var O = [[7, 21, "anteE", 0.3], [8, 22, "anteD", 0.3], [9, 23, "maoE", 0.4, 11, 0.55], [10, 24, "maoD", 0.4, 12, 0.55],
[13, 25, "pernaE", 0.35], [14, 26, "pernaD", 0.35], [15, 27, "peE", 0.5, 17, 0.35], [16, 28, "peD", 0.5, 18, 0.35]];
var P = {
relaxada: { c: [[14, 22, 10], [20, 28, 12], [25, 33, 14], [30, 38, 16]], abre: -8, p: [-4, 3, 8, 30] },
pega: { c: [[48, 52, 26], [52, 56, 28], [54, 58, 30], [56, 60, 30]], abre: -6, p: [30, 24, 20, 10] },
barra: { c: [[72, 78, 38], [74, 80, 40], [76, 80, 40], [78, 80, 40]], abre: -6, p: [30, 24, 20, 10] },
aberta: { c: [[2, 6, 3], [3, 7, 4], [5, 9, 5], [8, 12, 6]], abre: 1, p: [2, 2, 2, 6] },
coxa: { c: [[10, 14, 8], [11, 15, 8], [13, 17, 9], [15, 19, 10]], abre: -3, p: [-6, 2, 6, 18] }
};
function Q(ja, ka, la) {
var ma = []; for (var na = 0; na < 4; na++) ma.push([t(ja.c[na][0], ka.c[na][0], la), t(ja.c[na][1], ka.c[na][1], la), t(ja.c[na][2], ka.c[na][2], la)]);
return { c: ma, abre: t(ja.abre, ka.abre, la), p: [t(ja.p[0], ka.p[0], la), t(ja.p[1], ka.p[1], la), t(ja.p[2], ka.p[2], la), t(ja.p[3], ka.p[3], la)] };
}
function R(ja) {
var ka = this; this.d = ja; this.J = {}; this.ix = {};
ja.ossos.forEach(function (la, ma) { ka.J[la] = ja.J[ma]; ka.ix[la] = ma; });
this.nb = ja.ossos.length; this.M = new Float64Array(this.nb * 12); this.C = new Float64Array(this.nb * 12);
this.k = (ja.perna.E.l1 + ja.perna.E.l2) / 0.85;
this.off = -(ja.pe.E.tornC[2] + ja.pe.D.tornC[2]) / 2 - 0.012;
this.dm = (ja.perna.E.l1 + ja.perna.E.l2) * 0.9985;
}
R.prototype.peEm = function (ja, ka) {
var la = this.d.pe[ja], ma = B(ka.g), na = ka.th || 0, oa = [ka.p[0], (ka.y || 0) + la.yM, ka.p[1]], pa = A(na), qa;
if (na < 0) qa = [la.calcC[0], la.calcC[1] - this.d.salto, la.calcC[2] - 0.012]; else if (na > 0) qa = [0, -la.yM, 0];
if (qa) oa = m(oa, l(z(ma, qa), z(ma, z(pa, qa))));
return { R: x(ma, A(na + la.beta)), torn: m(oa, z(ma, z(pa, la.tornC))), dedo: -(la.beta + f(0, na)), th: na, g: ka.g };
};
R.prototype.resolvePerna = function (ja, ka, la, ma, na) {
var oa = this.d.perna[ja], pa = l(ma.torn, la), qa = k(pa), ra = e(qa, this.dm), sa = q(pa), ta = (oa.l1 * oa.l1 - oa.l2 * oa.l2 + ra * ra) / (2 * ra), ua = g(f(0, oa.l1 * oa.l1 - ta * ta)),
va = q(r(na, sa)), wa = m(la, m(n(sa, ta), n(va, ua))), xa = m(la, n(sa, ra)), ya = q(p(va, sa)), za = q(l(wa, la)), Aa = q(l(xa, wa)),
Ba = w(E(ya, za, p(ya, za)), oa.F), Ca = w(E(ya, Aa, p(ya, Aa)), oa.S);
return { coxa: w(y(ka), Ba), perna: w(y(Ba), Ca), pe: w(y(Ca), ma.R), joelho: wa, falta: f(0, qa - this.dm) };
};
R.prototype.punho = function (ja, ka) { var la = this.d.mao[ja]; return x(D(la.fx, ka.pf || 0), D(la.pa, (ka.pd || 0) * (ja === "E" ? 1 : -1))); };
R.prototype.fkBraco = function (ja, ka, la, ma) {
var na = ja === "E" ? 1 : -1, oa = this.d.braco[ja], pa = x(A(-ma.flex), C(na * ma.abd), B(-na * (ma.rot || 0))), qa = x(ka, pa, G, oa.F), ra = x(ka, pa, A(-ma.cot), B(-na * (ma.pron || 0)), G, oa.S);
return { braco: w(y(la), qa), ante: w(y(qa), ra), mao: this.punho(ja, ma) };
};
R.prototype.ikBraco = function (ja, ka, la, ma, na, oa, pa, qa) {
var ra = this.d.braco[ja], sa = this.d.mao[ja], ta = l(ma, la), ua = e(k(ta), (ra.l1 + ra.l2) * 0.985), va = q(ta), wa = (ra.l1 * ra.l1 - ra.l2 * ra.l2 + ua * ua) / (2 * ua), xa = g(f(0, ra.l1 * ra.l1 - wa * wa)),
ya = q(r(na, va)), za = m(la, m(n(va, wa), n(ya, xa))), Aa = m(la, n(va, ua)), Ba = q(l(za, la)), Ca = q(l(Aa, za)), Da = q(p(Ba, Ca)),
Ea = w(E(Da, Ba, p(Da, Ba)), ra.F), Fa = w(E(Da, Ca, p(Da, Ca)), ra.S);
oa = q(oa); pa = q(r(pa, oa));
var Ga = w(E(oa, pa, p(oa, pa)), y(E(sa.ax, sa.pa, p(sa.ax, sa.pa)))), Ha = I(w(y(Fa), Ga)), Ia = ra.eixo, Ja = Ha[0] * Ia[0] + Ha[1] * Ia[1] + Ha[2] * Ia[2], Ka = g(Ja * Ja + Ha[3] * Ha[3]),
La = Ka < 1e-9 ? [0, 0, 0, 1] : [Ia[0] * Ja / Ka, Ia[1] * Ja / Ka, Ia[2] * Ja / Ka, Ha[3] / Ka];
if (La[3] < 0) La = [-La[0], -La[1], -La[2], -La[3]];
Fa = w(Fa, H(K(La, qa === undefined ? 0.75 : qa)));
return { braco: w(y(ka), Ea), ante: w(y(Ea), Fa), mao: w(y(Fa), Ga) };
};
R.prototype.dedos = function (ja, ka, la) {
var ma = this.d.mao[ka], na = ka === "E" ? 1 : -1, oa, pa, qa, ra = la.p;
for (oa = 2; oa < 6; oa++) { pa = ma.d[oa]; qa = la.c[oa - 2]; ja["d" + oa + "1" + ka] = w(D(ma.pa, -(la.abre || 0) * (oa - 3.4) * na), D(pa.e, qa[0])); ja["d" + oa + "2" + ka] = D(pa.e, qa[1]); ja["d" + oa + "3" + ka] = D(pa.e, qa[2]); }
pa = ma.d[1]; ja["d11" + ka] = x(D(ma.pa, -ra[3] * na), D(ma.ax, ra[0] * na), D(pa.e, ra[1] * 0.5)); ja["d12" + ka] = D(pa.e, ra[1]); ja["d13" + ka] = D(pa.e, ra[2]);
};
function S(ja) { return x(B(ja.g), B(ja.pelve.rot), C(ja.pelve.obl), A(ja.pelve.inc)); }
R.prototype.alturaMax = function (ja) {
var ka = S(ja), la = 9, ma = this.J, na = this;
j.forEach(function (oa) { var pa = z(ka, l(ma["coxa" + oa], ma.pelve)), qa = ja["pe" + oa].torn, ra = qa[0] - ja.raiz[0] - pa[0], sa = qa[2] - ja.raiz[2] - pa[2], ta = na.dm * na.dm - ra * ra - sa * sa; la = e(la, qa[1] + g(f(0.01, ta)) - pa[1]); });
return la;
};
R.prototype.monta = function (ja) {
var ka = this, la = {}, ma = this.J, na = B(ja.g), oa = S(ja), pa = {};
la.raiz = { p: ja.raiz, R: na }; la.pelve = w(y(na), oa);
var qa = x(na, B(ja.torax.rot), C(ja.torax.obl), A(ja.torax.inc)), ra = I(w(y(oa), qa)), sa = K(ra, 0.55); la.lombar = H(sa); la.torax = H(L(M(sa), ra));
var ta = x(na, B(ja.cabeca.g), C(ja.cabeca.r || 0), A(ja.cabeca.p || 0)), ua = I(w(y(qa), ta)), va = K(ua, 0.5); la.pescoco = H(va); la.cabeca = H(L(M(va), ua));
pa.lombar = m(ja.raiz, z(oa, l(ma.lombar, ma.pelve))); pa.torax = m(pa.lombar, z(w(oa, la.lombar), l(ma.torax, ma.lombar))); pa.pescoco = m(pa.torax, z(qa, l(ma.pescoco, ma.torax))); this.falta = 0;
j.forEach(function (wa) {
var xa = wa === "E" ? 1 : -1, ya = m(ja.raiz, z(oa, l(ma["coxa" + wa], ma.pelve))), za = ja["pe" + wa], Aa = z(B(ja.g + v(za.g - ja.g) * 0.6), [0, 0, 1]), Ba = ka.resolvePerna(wa, oa, ya, za, Aa);
la["coxa" + wa] = Ba.coxa; la["perna" + wa] = Ba.perna; la["pe" + wa] = Ba.pe; la["dedosPe" + wa] = A(za.dedo); ka.falta = f(ka.falta, Ba.falta); pa["joelho" + wa] = Ba.joelho; pa["hip" + wa] = ya;
var Ca = ja["clav" + wa], Da = x(B(xa * Ca[1]), C(xa * Ca[0])), Ea = w(qa, Da), Fa = m(pa.torax, z(qa, l(ma["clav" + wa], ma.torax))), Ga = m(Fa, z(Ea, l(ma["braco" + wa], ma["clav" + wa]))), Ha = ka.fkBraco(wa, qa, Ea, ja["braco" + wa]), Ia = ja["mao" + wa] || P.relaxada, Ja = ja["alvo" + wa];
la["clav" + wa] = Da; pa["ombro" + wa] = Ga;
if (Ja) Ja.forEach(function (Ka) {
var La = Ka.f, Ma, Na, Oa, Pa; if (La <= 0) return;
if (Ka.em === "torax") { Ma = m(pa.torax, z(qa, [xa * Ka.p[0], Ka.p[1], Ka.p[2]])); Na = z(qa, [xa * Ka.ax[0], Ka.ax[1], Ka.ax[2]]); Oa = z(qa, [xa * Ka.pa[0], Ka.pa[1], Ka.pa[2]]); Pa = z(qa, [xa * Ka.polo[0], Ka.polo[1], Ka.polo[2]]); }
else if (Ka.em === "coxa") {
var Qa = q(l(Ba.joelho, ya)), Ra = z(na, [xa, 0, 0]), Sa = q(p(Qa, z(na, [1, 0, 0]))); if (Sa[1] < 0) Sa = n(Sa, -1);
Ma = m(m(ya, n(l(Ba.joelho, ya), 0.5)), m(n(Sa, 0.098), n(Ra, 0.012))); Na = m(Qa, n(Ra, -0.22)); Oa = n(Sa, -1); Pa = m(n(Ra, 0.8), z(na, [0, -0.2, -0.6]));
} else {
var Ta = l(Ka.p, Ga); Na = q([Ta[0], e(0, Ta[1]) * 0.25, Ta[2]]); Oa = [0, -1, 0]; Ma = m(m(Ka.p, n(Na, -0.085)), [0, 0.03, 0]); Pa = z(na, [xa * 0.7, -0.7, -0.35]);
La *= 1 - u((k(l(Ma, Ga)) / (ka.d.braco[wa].l1 + ka.d.braco[wa].l2) - 0.96) / 0.14);
}
if (La <= 0) return; var Ua = ka.ikBraco(wa, Ea, Ga, Ma, Pa, Na, Oa, Ka.torce); Ia = Q(Ia, P[Ka.mao || "relaxada"], La);
if (La >= 0.999) Ha = Ua; else Ha = { braco: N(Ha.braco, Ua.braco, La), ante: N(Ha.ante, Ua.ante, La), mao: N(Ha.mao, Ua.mao, La) };
});
la["braco" + wa] = Ha.braco; la["ante" + wa] = Ha.ante; la["mao" + wa] = Ha.mao; ka.dedos(la, wa, Ia);
});
this.Ps = pa; return la;
};
R.prototype.matrizes = function (ja) {
var ka = this.M, la = this.C, ma = this.nb, na = this.d, oa = na.J, pa = [], qa, ra;
function sa(Ka, La, Ma, Na, Oa) { var Pa = La * 12; for (var Qa = 0; Qa < 3; Qa++) { Ka[Pa + Qa * 4] = Ma[Qa * 3]; Ka[Pa + Qa * 4 + 1] = Ma[Qa * 3 + 1]; Ka[Pa + Qa * 4 + 2] = Ma[Qa * 3 + 2]; Ka[Pa + Qa * 4 + 3] = Na[Qa] - (Ma[Qa * 3] * Oa[0] + Ma[Qa * 3 + 1] * Oa[1] + Ma[Qa * 3 + 2] * Oa[2]); } }
function ta(Ka) { var La = Ka * 12; return [la[La], la[La + 1], la[La + 2], la[La + 4], la[La + 5], la[La + 6], la[La + 8], la[La + 9], la[La + 10]]; }
function ua(Ka, La) { var Ma = Ka * 12; return [la[Ma] * La[0] + la[Ma + 1] * La[1] + la[Ma + 2] * La[2] + la[Ma + 3], la[Ma + 4] * La[0] + la[Ma + 5] * La[1] + la[Ma + 6] * La[2] + la[Ma + 7], la[Ma + 8] * La[0] + la[Ma + 9] * La[1] + la[Ma + 10] * La[2] + la[Ma + 11]]; }
for (qa = 0; qa < ma; qa++) {
if (qa >= 21 && qa < 29) continue; var va = pa[qa] = ja[na.ossos[qa]] || F, wa = na.pai[qa], xa, ya;
if (wa < 0) { xa = w(ja.raiz.R, va); ya = ja.raiz.p; } else { xa = w(ta(wa), va); ya = ua(wa, oa[qa]); }
sa(la, qa, xa, ya, oa[qa]); for (ra = 0; ra < 12; ra++) ka[qa * 12 + ra] = la[qa * 12 + ra];
}
for (var za = 0; za < O.length; za++) {
var Aa = O[za], Ba = Aa[0], Ca = Aa[1], Da = oa[Ba], Ea = q(l(this.J[Aa[2]], Da)), Fa = I(pa[Ba]), Ga = T(Fa, Ea), Ha = L(Fa, M(Ga)), Ia = na.pai[Ba], Ja = ua(Ia, Da);
sa(ka, Ba, w(ta(Ia), H(L(Ha, K(Ga, Aa[3])))), Ja, Da);
sa(ka, Ca, Aa[4] ? w(ta(Ba), H(K(T(I(pa[Aa[4]]), Ea), Aa[5]))) : ta(Ba), Ja, Da); for (ra = 0; ra < 12; ra++) la[Ca * 12 + ra] = ka[Ca * 12 + ra];
}
return ka;
};
function T(ja, ka) { var la = ja[0] * ka[0] + ja[1] * ka[1] + ja[2] * ka[2], ma = g(la * la + ja[3] * ja[3]); return ma < 1e-9 ? [0, 0, 0, 1] : [ka[0] * la / ma, ka[1] * la / ma, ka[2] * la / ma, ja[3] / ma]; }
R.prototype.leva = function (ja, ka) { var la = this.C, ma = this.ix[ja] * 12; return [la[ma] * ka[0] + la[ma + 1] * ka[1] + la[ma + 2] * ka[2] + la[ma + 3], la[ma + 4] * ka[0] + la[ma + 5] * ka[1] + la[ma + 6] * ka[2] + la[ma + 7], la[ma + 8] * ka[0] + la[ma + 9] * ka[1] + la[ma + 10] * ka[2] + la[ma + 11]]; };
var U = { passo: 0.66, v: 1.12, Ax: 0.02, Ay: 0.016, Ao: 4, Ar: 5, At: 4.5, Af: 16, f0: -4, abd: 10, cot: 15, toe: 6, larg: 0.045, inc: 7 };
var V = -11, W = 27, X = 0.51, Y = 0.78;
function Z(ja, ka) {
var la = 2 * i * ja, ma = U;
return { x: ma.Ax * c(la - 0.19) * ka, y: ma.Ay * d(2 * (la - 2 * i * 0.31)) * ka, z: 0.006 * c(2 * (la - 0.5)) * ka,
pelve: { inc: ma.inc + 1.4 * d(2 * (la - 0.3)) * ka, obl: ma.Ao * c(la + 0.5) * ka, rot: -ma.Ar * d(la - 0.06) * ka },
torax: { inc: -1 + 2 * ka + 0.9 * d(2 * (la - 0.2)) * ka, obl: -1.6 * c(la + 0.4) * ka, rot: ma.At * d(la - 0.14) * ka },
cabeca: { g: -0.8 * d(la - 0.4) * ka, p: 2 + 0.6 * d(2 * (la - 0.55)) * ka, r: -0.8 * c(la + 0.1) * ka },
braco: function (na) { var oa = na === "E" ? 1 : -1, pa = d(la - 0.2) * oa, qa = d(la - 0.42) * oa, ra = d(la - 0.75) * oa; return { flex: ma.f0 - ma.Af * pa * ka, abd: ma.abd + 1.2 * d(2 * la) * ka, rot: 10 - 4 * pa * ka, cot: ma.cot + 7 * (0.5 - 0.5 * qa) * ka, pron: 26 + 5 * ra * ka, pf: 4 + 5 * ra * ka, pd: 2 }; },
clav: function (na) { var oa = na === "E" ? 1 : -1; return [-2.5 - 0.8 * c(la + 0.4) * oa * ka, -4 + 2.2 * d(la - 0.2) * oa * ka]; } };
}
function _(ja, ka, la, ma, na, oa) { var pa = na * na, qa = pa * na, ra = [0, 0, 0]; for (var sa = 0; sa < 3; sa++) ra[sa] = (2 * qa - 3 * pa + 1) * ja[sa] + (qa - 2 * pa + na) * oa * ka[sa] + (-2 * qa + 3 * pa) * la[sa] + (qa - pa) * oa * ma[sa]; return ra; }
function $(ja, ka) {
var la = ja.length, ma = 0; if (ka <= ja[0][0]) return ja[0][1]; if (ka >= ja[la - 1][0]) return ja[la - 1][1]; while (ja[ma + 1][0] < ka) ma++;
function na(sa) { return sa <= 0 || sa >= la - 1 ? 0 : (ja[sa + 1][1] - ja[sa - 1][1]) / (ja[sa + 1][0] - ja[sa - 1][0]); }
var oa = ja[ma + 1][0] - ja[ma][0], pa = (ka - ja[ma][0]) / oa, qa = pa * pa, ra = qa * pa; return (2 * ra - 3 * qa + 1) * ja[ma][1] + (ra - 2 * qa + pa) * oa * na(ma) + (-2 * ra + 3 * qa) * ja[ma + 1][1] + (ra - qa) * oa * na(ma + 1);
}
function aa(ja, ka) {
this.b = ja; this.t = 0; this.x = ka.x; this.z = ka.z; this.g = ka.g || 0; this.y = ka.y || 0; this.segs = []; this.alvos = []; this.portas = []; this.olhares = []; this.assentos = []; this.marcas = []; this.gestos = []; this.curvas = [];
this.vel = ka.velocidade || 1; this.pes = { E: [], D: [] }; var la = this;
j.forEach(function (ma) { la.pes[ma].push({ y: la.y, t0: -9, t1: 1e9, p: la._junto(ma, la.x, la.z, la.g), g: la.g + (ma === "E" ? 1 : -1) * U.toe, th0: 0, th1: 0, desce: 0, sobe: 0.2 }); });
}
aa.prototype._junto = function (ja, ka, la, ma, na) { var oa = (ja === "E" ? 1 : -1) * (na || 0.075), pa = this.b.off, qa = d(ma * b), ra = c(ma * b); return [ka + qa * oa + ra * pa, la - ra * oa + qa * pa]; };
aa.prototype._pisa = function (ja, ka, la, ma, na, oa) {
var pa = this.pes[ja], qa = pa[pa.length - 1]; ka = f(ka, qa.t0 + qa.desce + 0.02); la = f(la, ka + 0.12);
qa.t1 = ka; qa.th1 = oa.th1; qa.sobe = e(oa.sobe, ka - qa.t0 - qa.desce); pa.push({ t0: la, t1: 1e9, p: ma, g: na, th0: oa.th0, th1: 0, desce: oa.desce, sobe: 0.2, alto: oa.alto, fora: oa.fora, y: oa.y === undefined ? this.y : oa.y });
};
aa.prototype._seg = function (ja, ka) { this.segs.push({ t0: this.t, t1: this.t + ja, f: ka, y: this.y }); this.t += ja; };
aa.prototype.marca = function (ja, ka) { this.marcas.push({ t: this.t, nome: ja, dados: ka || null }); return this; };
aa.prototype.espera = function (ja) { var ka = this.x, la = this.z, ma = this.g; this._seg(ja, function () { return { x: ka, z: la, g: ma, a: 0, f: 0 }; }); return this; };
aa.prototype.gira = function (ja) {
var ka = this.g, la = v(ja - ka), ma = this.x, na = this.z, oa = this.t; if (h(la) < 10) { return this; }
var pa = f(2, Math.ceil(h(la) / 55) + 1), qa = 0.46 / this.vel, ra = pa * qa + 0.08, sa = la > 0 ? "E" : "D", ta = la > 0 ? "D" : "E", ua, va, wa;
for (ua = 1; ua <= pa; ua++) { va = ua % 2 ? sa : ta; wa = ka + la * e(1, ua / (pa - 1)); this._pisa(va, oa + (ua - 1) * qa + 0.02, oa + ua * qa, this._junto(va, ma, na, wa), wa + (va === "E" ? 1 : -1) * U.toe, { th0: -3, th1: 11, desce: 0.06, sobe: 0.16, alto: 0.012, fora: 0.008 }); }
this._seg(ra, function (xa) { var ya = xa - oa; return { x: ma, z: na, g: ka + la * u(ya / (ra - 0.06)), a: 0.3 * u(ya / 0.25) * u((ra - ya) / 0.25), f: ya / qa / 2 + (sa === "E" ? -0.5 : 0) }; });
this.g = ka + la; return this;
};
aa.prototype.recua = function (ja, ka, la) {
var ma = this.x, na = this.z, oa = this.g, pa = this.t, qa = this, ra = g((ja - ma) * (ja - ma) + (ka - na) * (ka - na)), sa = f(1, Math.ceil(ra / 0.42 - 0.2)), ta, ua; la = f(la || 1.15, sa * 0.8); ua = (la - 0.15) / (2 * sa);
var va = ((ja - ma) * d(oa * b) - (ka - na) * c(oa * b)) > 0.08 ? ["E", "D"] : ["D", "E"];
for (ta = 0; ta < 2 * sa; ta++) { var wa = va[ta % 2], xa = pa + 0.02 + (ta + 1) * ua, ya = ta >= 2 * sa - 2 ? 1 : u((xa + ua * 0.5 - pa) / la); qa._pisa(wa, pa + 0.04 + ta * ua, xa, qa._junto(wa, t(ma, ja, ya), t(na, ka, ya), oa), oa + (wa === "E" ? 1 : -1) * U.toe, { th0: 4, th1: 6, desce: 0.1, sobe: 0.14, alto: 0.012, fora: 0.004 }); }
this._seg(la, function (za) { var Aa = u((za - pa) / la); return { x: t(ma, ja, Aa), z: t(na, ka, Aa), g: oa, a: 0, f: 0 }; }); this.x = ja; this.z = ka; return this;
};
aa.prototype.anda = function (ja, ka) {
ka = ka || {}; var la = this, ma = [[this.x, this.z]], na, oa, pa = 0.02;
ja.forEach(function (cb) { var db = ma[ma.length - 1]; if (g((cb[0] - db[0]) * (cb[0] - db[0]) + (cb[1] - db[1]) * (cb[1] - db[1])) > 0.004) ma.push([cb[0], cb[1]]); });
var qa = [0]; for (na = 1; na < ma.length; na++) qa.push(qa[na - 1] + g((ma[na][0] - ma[na - 1][0]) * (ma[na][0] - ma[na - 1][0]) + (ma[na][1] - ma[na - 1][1]) * (ma[na][1] - ma[na - 1][1])));
var ra = qa[qa.length - 1]; if (ra < 0.06) return this;
var sa = f(4, Math.ceil(ra / pa)), ta = ra / sa, ua = [], va = [], wa = [], xa = 0; for (na = 0; na <= sa; na++) { var ya = na * ta; while (xa < ma.length - 2 && qa[xa + 1] < ya) xa++; var za = s((ya - qa[xa]) / (qa[xa + 1] - qa[xa] || 1), 0, 1); ua.push(t(ma[xa][0], ma[xa + 1][0], za)); va.push(t(ma[xa][1], ma[xa + 1][1], za)); }
for (na = 0; na <= sa; na++) { var Aa = f(0, na - 2), Ba = e(sa, na + 2), Ca = Math.atan2(ua[Ba] - ua[Aa], va[Ba] - va[Aa]) / b; wa.push(na ? wa[na - 1] + v(Ca - wa[na - 1]) : Ca); }
wa = ba(wa, Math.round(0.2 / ta)); var Da = this.g + v(wa[0] - this.g), Ea = this.g, Fa = v(Ea - wa[0]), Ga = Ea - Fa - wa[0];
for (na = 0; na <= sa; na++) wa[na] += Ga + Fa * (1 - u(na * ta / 0.55)); void Da;
var Ha = this.b.A || U, Ia = this.b.marcha, Ja = Ia ? Ia.bal : Y, Ka = Ha.v * this.b.k * this.vel * (ka.velocidade || 1), La = 1.05 * this.vel, Ma = []; for (na = 0; na <= sa; na++) { oa = h(wa[e(sa, na + 5)] - wa[f(0, na - 5)]) * b / ((e(sa, na + 5) - f(0, na - 5)) * ta); Ma.push(e(Ka, g(0.62 / f(0.05, oa)))); }
Ma[0] = 0; Ma[sa] = 0; for (na = 1; na <= sa; na++) Ma[na] = e(Ma[na], g(Ma[na - 1] * Ma[na - 1] + 2 * La * ta)); for (na = sa - 1; na >= 0; na--) Ma[na] = e(Ma[na], g(Ma[na + 1] * Ma[na + 1] + 2 * La * ta));
Ma[0] = Ma[sa] = 0; var Na = [0]; for (na = 1; na <= sa; na++) Na.push(Na[na - 1] + 2 * ta / f(0.05, Ma[na] + Ma[na - 1]));
var Oa = this.t, Pa = f(1, Math.round(ra / (Ha.passo * this.b.k * (0.5 + 0.5 * e(1, this.vel))))), Qa = ra / Pa, Ra = wa[e(sa, 20)] - Ea > 3 ? "E" : "D"; if (ka.pe) Ra = ka.pe;
function Sa(cb) { var db = s(cb / ta, 0, sa), eb = e(sa - 1, Math.floor(db)); return Oa + t(Na[eb], Na[eb + 1], db - eb); }
function Ta(cb, db) { var eb = s(db / ta, 0, sa), fb = e(sa - 1, Math.floor(eb)); return t(cb[fb], cb[fb + 1], eb - fb); }
for (na = 1; na <= Pa + 1; na++) {
var Ua = na % 2 ? Ra : (Ra === "E" ? "D" : "E"), Va = na === Pa + 1, Wa = e(na * Qa, ra), Xa = (na - X) * Qa, Ya = Xa - Ja * Qa, Za = Ta(wa, Wa), _a = Va || na === Pa;
la._pisa(Ua, Sa(f(0, Ya)), Sa(e(ra, Xa)) + (Va ? 0.05 : 0), la._junto(Ua, Ta(ua, Wa), Ta(va, Wa), Za, _a ? 0.07 : U.larg), Za + (Ua === "E" ? 1 : -1) * U.toe,
{ th0: Va ? -2 : (Ia ? Ia.th0 * e(1, Qa / (Ha.passo * la.b.k)) : V), th1: na === 1 ? (Ia ? 30 : 16) : (Ia ? Ia.th1 : W) * e(1, Qa / (Ha.passo * la.b.k)), desce: f(0.05, Sa(e(ra, Xa + 0.14 * Qa)) - Sa(Xa)), sobe: f(0.12, Sa(f(0, Ya)) - Sa(f(0, Ya - (Ia ? 0.58 : 0.5) * Qa))), alto: 0.012, fora: 0.012 });
}
var $a = Na[sa], ab = Ra === "D" ? 0.5 : 0, bb = function (cb) { var db = 0, eb = sa; while (eb - db > 1) { var fb = (db + eb) >> 1; if (Na[fb] <= cb) db = fb; else eb = fb; } var gb = Na[eb] - Na[db], hb = s((cb - Na[db]) / (gb || 1), 0, 1), ib = Ma[db], jb = Ma[eb]; return (db + (ib + jb > 1e-6 ? hb * (2 * ib + (jb - ib) * hb) / (ib + jb) : hb)) * ta; };
this._seg($a + 0.05, function (cb) { var db = bb(e($a, cb - Oa)), eb = Ta(Ma, db); return { x: Ta(ua, db), z: Ta(va, db), g: Ta(wa, db), a: Math.pow(s(eb / (Ha.v * la.b.k), 0, 1.1), 0.75), f: (db / Qa - (1 - X)) / 2 + ab }; });
this.x = ua[sa]; this.z = va[sa]; this.g = wa[sa]; return this;
};
function ba(ja, ka) { var la = ja.length, ma = [], na, oa; for (na = 0; na < la; na++) { var pa = 0, qa = e(ka, na, la - 1 - na); for (oa = -qa; oa <= qa; oa++) pa += ja[na + oa]; ma.push(pa / (2 * qa + 1)); } return ma; }
aa.prototype.mao = function (ja, ka, la, ma, na) { this.alvos.push({ s: ja, t0: ka, t1: la, fn: ma, mao: na || "pega" }); return this; };
aa.prototype.mostra = function (ja, ka) { this.alvos.push({ s: ja, t0: this.t, t1: this.t + ka, em: "torax", p: [0.36, -0.06, 0.33], ax: [0.5, 0.22, 0.84], pa: [-0.25, 0.95, 0.1], polo: [0.45, -0.85, -0.3], mao: "aberta", ent: 0.7 }); return this; };
aa.prototype.gesto = function (ja, ka, la) { la = la || {}; this.gestos.push({ c: ja, t0: this.t + (la.atraso || 0), t1: this.t + (la.atraso || 0) + ka, de: la.de || 0, ent: la.ent || 0.45, sai: la.sai || la.ent || 0.45, so: la.so || null, vel: la.vel || 1 }); return this; };
aa.prototype.escada = function (ja, ka, la) {
var ma = this, na = ja.length, oa = this.t, pa = 0.6 / this.vel, qa = [{ x: this.x, z: this.z, y: this.y }].concat(ja), ra, sa, ta = "D", ua = [0], va, wa = ja[na - 1].y; qa.push({ x: ka[0], z: ka[1], y: wa }, { x: ka[0], z: ka[1], y: wa }); va = qa.length - 1;
for (ra = 1; ra <= va; ra++) ua.push(ua[ra - 1] + g((qa[ra].x - qa[ra - 1].x) * (qa[ra].x - qa[ra - 1].x) + (qa[ra].z - qa[ra - 1].z) * (qa[ra].z - qa[ra - 1].z)));
function xa(Ka, La) { var Ma = 1; while (Ma < va && ua[Ma] < Ka) Ma++; var Na = ua[Ma] - ua[Ma - 1], Oa = Na > 1e-6 ? s((Ka - ua[Ma - 1]) / Na, 0, 1) : 1; return t(qa[Ma - 1][La], qa[Ma][La], Oa); }
function ya(Ka) { var La = f(0, Ka - 0.2), Ma = e(ua[va], Ka + 0.2); return Math.atan2(xa(Ma, "x") - xa(La, "x"), xa(Ma, "z") - xa(La, "z")) / b; }
var za = this.g, Aa = [], Ba = Math.ceil(ua[va] / 0.05) + 1; for (ra = 0; ra <= Ba; ra++) { var Ca = ya(e(ua[va], ra * 0.05)); Aa.push((ra ? Aa[ra - 1] : za) + v(Ca - (ra ? Aa[ra - 1] : za))); } Aa = ba(Aa, 4); function Da(Ka) { var La = s(Ka / 0.05, 0, Ba - 1e-6), Ma = Math.floor(La); return t(Aa[Ma], Aa[Ma + 1], La - Ma); }
for (ra = 1; ra <= va; ra++) {
sa = ra % 2 ? ta : "E"; var Ea = Da(ua[ra]), Fa = qa[ra].y - qa[ra - 1].y, Ga = ra < va ? qa[ra + 1].y - qa[ra].y : 0, Ha = ra >= va - 1;
this._pisa(sa, oa + (ra - 2 + 0.34) * pa + (ra < 3 ? 0.1 : 0), oa + ra * pa, this._junto(sa, qa[ra].x, qa[ra].z, Ea, Ha ? 0.075 : 0.085), Ea + (sa === "E" ? 1 : -1) * U.toe, { y: qa[ra].y, th0: Fa < -0.05 ? 9 : Fa > 0.05 ? 0 : -5, th1: Ga < -0.05 ? 20 : Ga > 0.05 ? 16 : 18, desce: 0.1, sobe: 0.2, alto: Fa > 0.05 ? 0.05 : 0.03, fora: 0.01 });
}
function Ia(Ka, La) { var Ma = (La - oa) / pa, Na, Oa; function Pa(Ua) { Ua = s(Ua, 0, va); var Va = Ua < 1 ? 0 : 0.58; return Ka === "s" ? (Ua ? t(ua[Ua - 1], ua[Ua], Ua >= va - 1 ? 1 : Va) : 0) : (Ua ? t(qa[Ua - 1].y, qa[Ua].y, Ua >= va - 1 ? 1 : 0.5) : qa[0].y); } var Qa = 0, Ra = 0; for (Na = -4; Na <= 4; Na++) { Oa = s(Ma + Na * 0.11, 0, va); var Sa = Math.floor(Oa), Ta = Math.exp(-Na * Na / 7); Qa += Ta * t(Pa(Sa), Pa(Sa + 1), Oa - Sa); Ra += Ta; } return Qa / Ra; }
var Ja = va * pa + 0.25; this._seg(Ja, function (Ka) { var La = Ia("s", Ka), Ma = u((Ka - oa) / 0.5) * u((oa + Ja - 0.1 - Ka) / 0.6); return { x: xa(La, "x"), z: xa(La, "z"), y: Ia("y", Ka), g: Da(La), a: 0.62 * Ma, f: ((Ka - oa) / pa - 1) / 2 + 0.5 }; }); this.segs[this.segs.length - 1].esc = true;
(la || []).forEach(function (Ka) {
var La = Ka.pts, Ma = La.map(function (Sa) { return ua[Sa.i + 1]; }), Na = null, Oa = 0, Pa; for (Pa = oa; Pa < ma.t; Pa += 0.05) { sa = Ia("s", Pa) + 0.2; if (sa >= Ma[0] && sa <= Ma[Ma.length - 1]) { if (Na === null) Na = Pa; Oa = Pa; } }
if (Na !== null && Oa - Na > 1.2) { var Qa = { s: Ka.lado > 0 ? "E" : "D", t0: Na, t1: Oa, ent: 0.55, mao: "coxa", corr: true, pa: [0, -1, 0] }, Ra = function (Sa, Ta) { var Ua = s(Ia("s", Sa) + 0.2 + Ta, Ma[0], Ma[Ma.length - 1]), Va = 1; while (Va < Ma.length - 1 && Ma[Va] < Ua) Va++; var Wa = s((Ua - Ma[Va - 1]) / (Ma[Va] - Ma[Va - 1] || 1), 0, 1); return [t(La[Va - 1].x, La[Va].x, Wa), t(La[Va - 1].y, La[Va].y, Wa), t(La[Va - 1].z, La[Va].z, Wa)]; };
Qa.fn = function (Sa) { var Ta = Ra(Sa, -0.12), Ua = Ra(Sa, 0.12), Va = Ra(Sa, 0), Wa = g((Ua[0] - Ta[0]) * (Ua[0] - Ta[0]) + (Ua[1] - Ta[1]) * (Ua[1] - Ta[1]) + (Ua[2] - Ta[2]) * (Ua[2] - Ta[2])) || 1; Va.eixo = Wa > 0.05 ? [(Ua[0] - Ta[0]) / Wa, (Ua[1] - Ta[1]) / Wa, (Ua[2] - Ta[2]) / Wa] : null; return Va; }; ma.alvos.push(Qa); }
});
this.escadas = (this.escadas || []).concat([{ t0: oa, t1: this.t }]); this.x = ka[0]; this.z = ka[1]; this.g = Da(ua[va]); this.y = wa; return this;
};
aa.prototype.trilha = function (ja) { var ka = this._seg_em(ja), la = ka.f(ja); return [la.x, la.y === undefined ? ka.y : la.y, la.z]; };
aa.prototype._borda = function (ja, ka) {
var la = this, ma = this.t, na = ja.g, oa = c(na * b), pa = d(na * b), qa = ja.y, ra = ja.fundo, sa = 2.3, ta = 1.5, ua = sa + ta, va = e(0.44, qa - ra - 0.1), wa; function xa(Da, Ea) { return [ja.b[0] + oa * Da + pa * Ea, ja.b[1] + pa * Da - oa * Ea]; }
function ya(Da) { return ka ? ma + Da : ma + ua - Da; }
var za = [[-0.28, qa], [0.3, qa - va], [0.52, ra]], Aa = ka ? [1, 2] : [1, 0]; if (!ka) { wa = { t0: ma + ua - sa - 1.15, t1: ma + ua - sa - 0.1, t2: ma + ua - 1.9, t3: ma + ua, alt: qa + 0.1 }; } else wa = { t0: ma, t1: ma + 1.9, t2: ma + sa + 0.1, t3: ma + sa + 1.15, alt: qa + 0.1 }; this.assentos.push(wa);
Aa.forEach(function (Da, Ea) { ["D", "E"].forEach(function (Fa, Ga) { var Ha = Fa === "E" ? 1 : -1, Ia = la._junto(Fa, xa(za[Da][0], 0)[0], xa(za[Da][0], 0)[1], na, Da === 1 ? 0.1 : 0.09), Ja = ka ? (Ea ? ya(sa + 0.1) : ya(0.35 + Ga * 0.5)) : (Ea ? ya(1.75 - Ga * 0.5) : ya(sa + 1.25)), Ka = ka ? (Ea ? ya(sa + 0.95) : ya(1.15 + Ga * 0.5)) : (Ea ? ya(0.95 - Ga * 0.5) : ya(sa + 0.35)); la._pisa(Fa, Ja, Ka, Ia, na + Ha * U.toe, { y: za[Da][1], th0: 0, th1: 0, desce: 0.05, sobe: 0.05, alto: Da === 2 || Ea ? 0.02 : 0.1, fora: 0.02 }); }); });
j.forEach(function (Da) { var Ea = Da === "E" ? 1 : -1, Fa = xa(-0.1, Ea * 0.3), Ga = ya(0.9), Ha = ya(sa + 0.75); la.alvos.push({ s: Da, t0: e(Ga, Ha), t1: f(Ga, Ha), ent: 0.45, mao: "coxa", fn: function () { return [Fa[0], qa + 0.02, Fa[1]]; }, ax: [oa, -0.25, pa], pa: [0, -1, 0] }); });
this._seg(ua, function (Da) { var Ea = ka ? Da - ma : ma + ua - Da, Fa = -0.28 + 0.2 * u(Ea / 1.8) + 0.6 * u((Ea - sa) / 1.1), Ga = xa(Fa, 0); return { x: Ga[0], z: Ga[1], y: t(qa, ra, u((Ea - sa + 0.1) / 1.15)), g: na, a: 0, f: 0 }; });
var Ba = this.segs[this.segs.length - 1], Ca = ka ? xa(0.52, 0) : xa(-0.28, 0); Ba.agua = true; this.x = Ca[0]; this.z = Ca[1]; this.g = na; this.y = ka ? ra : qa; return this;
};
aa.prototype.entraAgua = function (ja) { var ka = this.t; this._borda(ja, true); this.agua = ja; this.banhos = (this.banhos || []).concat([{ t0: ka, t1: 1e9 }]); return this; };
aa.prototype.saiAgua = function () { var ja = this.agua; if (!ja) return this; this.agua = null; var ka = c(ja.g * b), la = d(ja.g * b), ma = [ja.b[0] + ka * 0.52, ja.b[1] + la * 0.52]; if (g((ma[0] - this.x) * (ma[0] - this.x) + (ma[1] - this.z) * (ma[1] - this.z)) > 0.1) { this.gira(Math.atan2(ma[0] - this.x, ma[1] - this.z) / b); this.anda([ma], { velocidade: 0.5 }); } this.gira(ja.g); this._borda(ja, false); this.banhos[this.banhos.length - 1].t1 = this.t; return this; };
aa.prototype.noBanho = function (ja) { return (this.banhos || []).filter(function (ka) { return ja > ka.t0 && ja < ka.t1; })[0] || null; };
aa.prototype.naEscada = function (ja) { return (this.escadas || []).filter(function (ka) { return ja > ka.t0 && ja < ka.t1; })[0] || null; };
aa.prototype.inclina = function (ja, ka, la, ma) { if (la) this.curvas.push({ t0: ja, t1: ka, g: la, r: ma || 0 }); return this; };
aa.prototype.olha = function (ja, ka, la, ma) { this.olhares.push({ t0: this.t, t1: this.t + la, x: ja, z: ka, y: ma === undefined ? null : ma }); return this; };
aa.prototype.porta = function (ja, ka, la, ma, na) { this.portas.push({ id: ja, k0: ka, k1: la, t0: ma, t1: na }); return this; };
aa.prototype.aberturas = function (ja) { var ka = {}; this.portas.forEach(function (la) { if (ja >= la.t0 || ka[la.id] === undefined) ka[la.id] = la.fn ? la.fn(ja) : t(la.k0, la.k1, u((ja - la.t0) / (la.t1 - la.t0))); }); return ka; };
aa.prototype.senta = function (ja) {
var ka = this.t, la = ja.dur || 1.9, ma = this.x, na = this.z, oa = this.g, pa = ja.fundo || 0.4, qa = this, ra = { t0: ka, t1: ka + la, t2: 1e9, t3: 1e9, alt: this.y + ja.altura + (this.b.d.sexo === "f" ? 0.095 : 0.1) - (ja.cede === undefined ? 0.025 : ja.cede) };
this.assentos.push(ra); this._seg(la, function (sa) { var ta = u((sa - ka) / (la * 0.9)); return { x: ma - c(oa * b) * pa * ta, z: na - d(oa * b) * pa * ta, g: oa, a: 0, f: 0 }; });
this.sentado = { S: ra, x: ma, z: na, f: pa }; this.x = ma - c(oa * b) * pa; this.z = na - d(oa * b) * pa; void qa; return this;
};
aa.prototype.levanta = function () {
var ja = this.sentado; if (!ja) return this; var ka = this.t, la = 1.7, ma = this.g, na = this.x, oa = this.z; ja.S.t2 = ka; ja.S.t3 = ka + la;
this._seg(la, function (pa) { var qa = u((pa - ka) / (la * 0.85)); return { x: t(na, ja.x, qa), z: t(oa, ja.z, qa), g: ma, a: 0, f: 0 }; }); this.x = ja.x; this.z = ja.z; this.sentado = null; return this;
};
function ca(ja, ka) { var la = { s: 0, lean: 0, alt: 0 }; ja.forEach(function (ma) { if (ka < ma.t0 || ka > ma.t3) return; var na = (ka - ma.t0) / (ma.t1 - ma.t0), oa = (ka - ma.t2) / (ma.t3 - ma.t2), pa = ka >= ma.t2; la.alt = ma.alt; la.s = pa ? 1 - u((oa - 0.12) / 0.88) : u((na - 0.06) / 0.86); la.lean = pa ? c(i * s(oa * 1.05, 0, 1)) : c(i * s(na, 0, 1)); la.fim = pa ? 1 - u(oa / 0.5) : u((na - 0.6) / 0.4); }); return la; }
function da(ja, ka, la) {
var ma = ka - ja.t0, na = ja.t1 - ka, oa = 0, pa; if (ma < ja.desce) { pa = f(0, ma / ja.desce); oa = ja.th0 * (1 - pa * pa * (3 - 2 * pa)); } if (ja.th1 && na < ja.sobe) { pa = 1 - na / ja.sobe; oa += ja.th1 * (la ? ea(la.rola, pa) : pa * pa * (1.2 - 0.2 * pa)); } return { p: ja.p, g: ja.g, th: oa };
}
aa.prototype.pe = function (ja, ka) {
var la = this.pes[ja], ma = 0, na = la.length - 1, oa = this.b, pa = this.y; while (ma < na) { var qa = (ma + na + 1) >> 1; if (la[qa].t0 <= ka) ma = qa; else na = qa - 1; }
function ra(Oa, Pa) { var Qa = da(Oa, Pa, oa.marcha); Qa.y = Oa.y === undefined ? pa : Oa.y; return oa.peEm(ja, Qa); }
var sa = la[ma], ta = la[ma + 1]; if (ka <= sa.t1 || !ta) return ra(sa, ka);
if (oa.marcha) return fa(oa, ja, sa, ta, ra, ka);
var ua = 1 / 240, va = ta.t0 - sa.t1, wa = (ka - sa.t1) / va, xa = ra(sa, sa.t1), ya = ra(ta, ta.t0), za = n(l(xa.torn, ra(sa, sa.t1 - ua).torn), 1 / ua), Aa = n(l(ra(ta, ta.t0 + ua).torn, ya.torn), 1 / ua), Ba = ya.torn[0] - xa.torn[0], Ca = ya.torn[2] - xa.torn[2], Da = g(Ba * Ba + Ca * Ca) || 1, Ea = e(0.62, Da / va * 0.45); Aa[1] = e(Aa[1], -0.05); Aa[0] += Ba / Da * Ea; Aa[2] += Ca / Da * Ea;
var Fa = _(xa.torn, za, ya.torn, Aa, wa, va), Ga = ja === "E" ? 1 : -1, Ha = sa.g, Ia = v(ta.g - Ha), Ja = Ha + Ia * u(wa), Ka = Ga * (ta.fora || 0) * c(i * wa) * c(i * wa), La = $([[0, sa.th1], [0.16, sa.th1 + 5], [0.45, sa.th1 * 0.45], [0.72, 1], [0.9, ta.th0 * 0.85], [1, ta.th0]], wa), Ma = oa.d.pe[ja].beta;
Fa[1] += (ta.alto || 0.012) * c(i * wa) * c(i * wa) + 0.24 * wa * (1 - wa) * (1 - wa) * (1 - wa); Fa[0] += Ka * d(Ja * b); Fa[2] -= Ka * c(Ja * b); var Na = f(0, 1 - wa / 0.3);
return { R: w(B(Ja), A(La + Ma)), torn: Fa, g: Ja, th: La, dedo: -(Ma + f(0, sa.th1) * Na * Na), ar: true };
};
function ea(ja, ka) { ka = s(ka, 0, 1) * (ja.length - 1); var la = e(ja.length - 2, Math.floor(ka)); return ja[la] + (ja[la + 1] - ja[la]) * (ka - la); }
function fa(ja, ka, la, ma, na, oa) {
var pa = ja.marcha, qa = pa.ar, ra = (oa - la.t1) / (ma.t0 - la.t1), sa = na(la, la.t1).torn, ta = na(ma, ma.t0).torn, ua = ta[0] - sa[0], va = ta[2] - sa[2], wa = g(ua * ua + va * va), xa = s(wa / (2 * pa.passo), 0.18, 1.05), ya = ka === "E" ? 1 : -1, za = v(ma.g - la.g), Aa = la.g + za * u(ra), Ba = ea(qa.s, ra), Ca = ya * ea(qa.x, ra) * xa + ya * (ma.fora || 0) * c(i * ra), Da = la.th1 / pa.th1,
Ea = ea(qa.th, ra) * f(Da, xa * 0.5) ; Ea += (la.th1 - ea(qa.th, 0) * f(Da, xa * 0.5)) * (1 - u(ra / 0.5)) + (ma.th0 - ea(qa.th, 1) * f(Da, xa * 0.5)) * u((ra - 0.5) / 0.5);
var Fa = f(0, ta[1] - sa[1]), Ga = [sa[0] + ua * Ba + Ca * d(Aa * b), sa[1] + (ta[1] - sa[1]) * u(Fa > 0.02 ? ra / 0.62 : (ra - 0.3) / 0.7) + ea(qa.h, ra) * (0.35 + 0.65 * xa) + (ma.alto || 0) * c(i * ra), sa[2] + va * Ba - Ca * c(Aa * b)], Ha = f(0, 1 - ra / 0.3);
return { R: w(B(Aa), A(Ea + ja.d.pe[ka].beta)), torn: Ga, g: Aa, th: Ea, dedo: -f(0, la.th1) * Ha * Ha, ar: true };
}
aa.prototype._seg_em = function (ja) { var ka = this.segs, la = 0, ma = ka.length - 1; while (la < ma) { var na = (la + ma + 1) >> 1; if (ka[na].t0 <= ja) la = na; else ma = na - 1; } return ka[la]; };
aa.prototype._q = function (ja) {
var ka = this._seg_em(ja), la = ka ? ka.f(ja) : { x: this.x, z: this.z, g: this.g, a: 0, f: 0 }, ma = this.b.ciclo ? this.b.ciclo(la.f, la.a) : Z(la.f, la.a), na = c(la.g * b), oa = d(la.g * b), pa = ca(this.assentos, ja), qa, ra = this, sa = c(ja * 1.7) * (1 - la.a), ta = this.b;
qa = { base: la.y === undefined ? (ka ? ka.y : this.y) : la.y, esc: !!(ka && ka.esc), g: la.g, raiz: [la.x + ma.x * oa + ma.z * na, 0, la.z - ma.x * na + ma.z * oa], pelve: ma.pelve, torax: ma.torax, cabeca: ma.cabeca, cy: ma.y, a: la.a, f: la.f, t: ja, st: pa };
if (ta.cl) { qa.cabeca.p += 4 * pa.lean; qa.torax.inc += 30 * pa.lean; } else qa.torax.inc += 0.35 * sa + 34 * pa.lean - 9 * (pa.fim || 0); if (!ta.cl) { qa.pelve.inc += 18 * pa.lean - 24 * (pa.fim || 0); qa.cabeca.p += 10 * pa.lean; }
var ua = (1 - la.a) * (1 - pa.s), va = c(ja * 0.55); qa.raiz[0] += oa * 0.016 * va * ua; qa.raiz[2] -= na * 0.016 * va * ua; qa.pelve.obl += 1.8 * va * ua; qa.torax.obl -= 1.1 * va * ua;
this.curvas.forEach(function (wa) { if (ja > wa.t0 && ja < wa.t1) { var xa = u((ja - wa.t0) / 0.7) * u((wa.t1 - ja) / 0.7); qa.torax.inc += wa.g * xa; qa.torax.rot += wa.r * xa; } });
j.forEach(function (wa) { qa["pe" + wa] = ra.pe(wa, ja); qa["braco" + wa] = ma.braco(wa); qa["clav" + wa] = ma.clav(wa); qa["clav" + wa][0] += 0.3 * sa; qa["mao" + wa] = P.relaxada; qa["alvo" + wa] = []; });
if (pa.s > 0) j.forEach(function (wa) { qa["alvo" + wa].push({ em: "coxa", f: u((pa.s - 0.45) / 0.55), mao: "coxa" }); });
this.alvos.forEach(function (wa) { if (ja < wa.t0 || ja > wa.t1) return; var xa = wa.ent || 0.5, ya = u((ja - wa.t0) / xa) * u((wa.t1 - ja) / xa); qa["alvo" + wa.s].push(wa.em ? { em: wa.em, f: ya, p: wa.p, ax: wa.ax, pa: wa.pa, polo: wa.polo, mao: wa.mao } : (function (za) { return { f: ya, p: za, mao: wa.mao, ax: za && za.eixo || wa.ax, pa: wa.pa }; })(wa.fn(ja))); });
if (ta.cl) { qa.gestos = []; this.gestos.forEach(function (wa) { if (ja < wa.t0 || ja > wa.t1) return; qa.gestos.push({ k: ta.cl.em(wa.c, wa.de + (ja - wa.t0) * wa.vel, false), f: u((ja - wa.t0) / wa.ent) * u((wa.t1 - ja) / wa.sai), so: wa.so }); }); }
return qa;
};
aa.prototype.fecha = function () {
if (!this.segs.length) this.espera(0.1);
var ja = Math.ceil(this.t * 30) + 2, ka = [], la = this.b, ma = [], na, oa, pa = 0, qa = la.J.pelve[1]; void qa;
for (na = 0; na < ja; na++) { var ra = e(na / 30, this.t - 1e-6), sa = this._q(ra), ta = la.alturaMax(sa); ma.push(ta); pa = f(pa, ta); }
var ua = la.altura ? 0 : this.y + la.dm * 0.992 + la.d.pe.E.yM + la.d.pe.E.tornC[1] - (la.J.coxaE[1] - la.J.pelve[1]); for (na = 0; na < ja; na++) { ra = e(na / 30, this.t - 1e-6); var va = this._seg_em(ra), wa = va.f(ra), xa = la.altura ? (wa.y === undefined ? va.y : wa.y) + la.altura(wa.f, wa.a) : ua + Z(wa.f, wa.a).y - 0.012 * wa.a; ka.push([xa, f(0, xa - ma[na])]); }
var ya = []; for (na = 0; na < ja; na++) { ta = 0; for (oa = -3; oa <= 3; oa++) ta = f(ta, ka[s(na + oa, 0, ja - 1)][1]); ya.push(ta); }
this.ys = []; for (na = 0; na < ja; na++) { var za = 0, Aa = 0; for (oa = -6; oa <= 6; oa++) { var Ba = Math.exp(-oa * oa / 8); za += Ba * ya[s(na + oa, 0, ja - 1)]; Aa += Ba; } this.ys.push(ka[na][0] - za / Aa); }
this.og = []; this.op = []; for (na = 0; na < ja; na++) { ra = na / 30; var Ca = 0, Da = 0; va = this._seg_em(e(ra, this.t - 1e-6)); wa = va.f(e(ra, this.t - 1e-6)); this.olhares.forEach(function (Ga) { if (ra < Ga.t0 || ra > Ga.t1) return; var Ha = Ga.x - wa.x, Ia = Ga.z - wa.z; Ca = s(v(Math.atan2(Ha, Ia) / b - wa.g), -62, 62); if (Ga.y !== null) Da = s(-Math.atan2(Ga.y - 1.55, g(Ha * Ha + Ia * Ia)) / b, -25, 25); }); var Ea = e(this.t - 1e-6, ra + 0.45), Fa = this._seg_em(Ea).f(Ea); if (!Ca) Ca = s(v(Fa.g - wa.g), -40, 40); this.og.push(Ca); this.op.push(Da); }
this.og = ga(this.og, 5); this.op = ga(this.op, 5); this.dur = this.t; return this;
};
function ga(ja, ka) { var la = ja.length, ma = []; for (var na = 0; na < la; na++) { var oa = 0, pa = 0; for (var qa = -3 * ka; qa <= 3 * ka; qa++) { var ra = Math.exp(-qa * qa / (2 * ka * ka)); oa += ra * ja[s(na + qa, 0, la - 1)]; pa += ra; } ma.push(oa / pa); } return ma; }
function ha(ja, ka) { var la = s(ka * 30, 0, ja.length - 1.001), ma = Math.floor(la), na = la - ma, oa = ja[f(0, ma - 1)], pa = ja[ma], qa = ja[ma + 1], ra = ja[e(ja.length - 1, ma + 2)]; return pa + 0.5 * na * (qa - oa + na * (2 * oa - 5 * pa + 4 * qa - ra + na * (3 * (pa - qa) + ra - oa))); }
aa.prototype.q = function (ja) {
ja = f(ja, 0); var ka = this._q(ja), la = ha(this.ys, ja), ma = ka.st; if (ma.s > 0) la = e(la, t(la, ma.alt, ma.s));
ka.raiz[1] = la; ka.cabeca.g += ha(this.og, ja); ka.cabeca.p += ha(this.op, ja); return ka;
};
aa.prototype.pose = function (ja) { var ka = this.q(ja), la = this.b.matrizes(this.b.monta(ka)); this.ult = ka; return la; };
var ia = { Boneco: R, Passeio: aa, MAO: P, A0: U, suave: u, volta180: v, lim: s };
a.BimPessoa = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
