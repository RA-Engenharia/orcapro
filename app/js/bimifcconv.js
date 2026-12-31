/*RA:a2b3bb59a3d3eacc05946404cf3d6655:93dfb07419593c7054d715b0282d8a54*/
(function (a) {
"use strict";
function b(ha, ia) { var ja = Number(ha); return isFinite(ja) ? ja : ia; }
function c(ha) { return Math.round(ha * 10000) / 10000; }
function d(ha) { return Math.round(ha * 1000) / 1000; }
function e(ha, ia) { return String(Math.round(ha * Math.pow(10, ia == null ? 2 : ia)) / Math.pow(10, ia == null ? 2 : ia)).replace(".", ","); }
function f(ha) { return Array.isArray(ha) ? ha : []; }
function g(ha, ia) {
if (a[ha]) return a[ha];
if (typeof require === "function") { try { return require(ia); } catch (ja) {} }
return null;
}
function h() { return g("BimEdit", "./bimedit.js"); }
function i() { return g("BimArq", "./bimarq.js"); }
function j() { return g("PerfisAco", "./perfisaco.js"); }
var k = {
maxEdificio: 150,
maxTri: 60000,
minLado: 0.04,
tolFace: 0.004,
tolVert: 0.0005,
cobCaixa: 0.88,
prismaMin: 0.97
};
function l(ha, ia, ja) { return (ia[0] - ha[0]) * (ja[1] - ha[1]) - (ia[1] - ha[1]) * (ja[0] - ha[0]); }
function m(ha) {
var ia = ha.slice().sort(function (ma, na) { return ma[0] - na[0] || ma[1] - na[1]; });
if (ia.length < 3) return ia;
var ja = [], ka, la = [];
for (ka = 0; ka < ia.length; ka++) { while (ja.length >= 2 && l(ja[ja.length - 2], ja[ja.length - 1], ia[ka]) <= 0) ja.pop(); ja.push(ia[ka]); }
for (ka = ia.length - 1; ka >= 0; ka--) { while (la.length >= 2 && l(la[la.length - 2], la[la.length - 1], ia[ka]) <= 0) la.pop(); la.push(ia[ka]); }
la.pop(); ja.pop();
return ja.concat(la);
}
function n(ha) { var ia = 0, ja = ha.length; for (var ka = 0; ka < ja; ka++) { var la = ha[ka], ma = ha[(ka + 1) % ja]; ia += la[0] * ma[1] - ma[0] * la[1]; } return ia / 2; }
function o(ha) {
var ia = ha.length, ja = null;
if (ia < 3) return null;
for (var ka = 0; ka < ia; ka++) {
var la = ha[ka], ma = ha[(ka + 1) % ia], na = ma[0] - la[0], oa = ma[1] - la[1], pa = Math.sqrt(na * na + oa * oa);
if (pa < 1e-9) continue;
var qa = na / pa, ra = oa / pa, sa = -ra, ta = qa, ua = Infinity, va = -Infinity, wa = Infinity, xa = -Infinity;
for (var ya = 0; ya < ia; ya++) {
var za = ha[ya][0] * qa + ha[ya][1] * ra, Aa = ha[ya][0] * sa + ha[ya][1] * ta;
if (za < ua) ua = za; if (za > va) va = za; if (Aa < wa) wa = Aa; if (Aa > xa) xa = Aa;
}
var Ba = (va - ua) * (xa - wa);
if (!ja || Ba < ja.area - 1e-12) ja = { area: Ba, ux: qa, uz: ra, u0: ua, u1: va, w0: wa, w1: xa };
}
if (!ja) return null;
var Ca = (ja.u0 + ja.u1) / 2, Da = (ja.w0 + ja.w1) / 2;
var Ea = { cx: Ca * ja.ux + Da * (-ja.uz), cz: Ca * ja.uz + Da * ja.ux, ux: ja.ux, uz: ja.uz, a: ja.u1 - ja.u0, b: ja.w1 - ja.w0, area: ja.area };
if (Ea.b > Ea.a) { var Fa = Ea.a; Ea.a = Ea.b; Ea.b = Fa; var Ga = Ea.ux; Ea.ux = -Ea.uz; Ea.uz = Ga; }
return Ea;
}
function p(ha) { return Math.round(ha[0] / k.tolVert) + "," + Math.round(ha[1] / k.tolVert); }
function q(ha) {
var ia = {}, ja = {}, ka = 0.5, la = 0.001, ma = [], na, oa;
function pa(Pa) { return Math.floor(Pa / ka); }
for (na = 0; na < ha.length; na++) for (oa = 0; oa < 3; oa++) {
var qa = ha[na][oa], ra = p(qa);
if (!ia[ra]) { ia[ra] = qa; var sa = pa(qa[0]) + "," + pa(qa[1]); (ja[sa] = ja[sa] || []).push(ra); }
}
for (na = 0; na < ha.length; na++) for (oa = 0; oa < 3; oa++) {
var ta = ha[na][oa], ua = ha[na][(oa + 1) % 3], va = p(ta), wa = p(ua);
if (va === wa) continue;
var xa = pa(Math.min(ta[0], ua[0]) - la), ya = pa(Math.max(ta[0], ua[0]) + la), za = pa(Math.min(ta[1], ua[1]) - la), Aa = pa(Math.max(ta[1], ua[1]) + la), Ba = [];
if ((ya - xa + 1) * (Aa - za + 1) <= 600) {
var Ca = ua[0] - ta[0], Da = ua[1] - ta[1], Ea = Ca * Ca + Da * Da, Fa = Math.sqrt(Ea);
for (var Ga = xa; Ga <= ya; Ga++) for (var Ha = za; Ha <= Aa; Ha++) {
var Ia = ja[Ga + "," + Ha]; if (!Ia) continue;
for (var Ja = 0; Ja < Ia.length; Ja++) {
var Ka = Ia[Ja]; if (Ka === va || Ka === wa) continue;
var La = ia[Ka], Ma = ((La[0] - ta[0]) * Ca + (La[1] - ta[1]) * Da) / Ea;
if (Ma <= 1e-6 || Ma >= 1 - 1e-6) continue;
if (Math.abs((La[0] - ta[0]) * Da - (La[1] - ta[1]) * Ca) / Fa < la) Ba.push({ t: Ma, k: Ka });
}
}
}
Ba.sort(function (Pa, Qa) { return Pa.t - Qa.t; });
var Na = [va]; Ba.forEach(function (Pa) { if (Na[Na.length - 1] !== Pa.k) Na.push(Pa.k); }); if (Na[Na.length - 1] !== wa) Na.push(wa);
for (var Oa = 0; Oa + 1 < Na.length; Oa++) ma.push([Na[Oa], Na[Oa + 1]]);
}
return { arestas: ma, pts: ia };
}
function r(ha) {
var ia = {}, ja, ka, la = q(ha), ma = la.pts;
for (ja = 0; ja < la.arestas.length; ja++) {
var na = la.arestas[ja][0], oa = la.arestas[ja][1];
if (na === oa) continue;
var pa = na < oa ? na + "|" + oa : oa + "|" + na;
ia[pa] = (ia[pa] || 0) + 1;
}
var qa = {}, ra = 0;
Object.keys(ia).forEach(function (va) {
if (ia[va] !== 1) return;
var wa = va.split("|"); (qa[wa[0]] = qa[wa[0]] || []).push(wa[1]); (qa[wa[1]] = qa[wa[1]] || []).push(wa[0]); ra++;
});
var sa = {}, ta = [];
function ua(va, wa) { return va < wa ? va + "|" + wa : wa + "|" + va; }
Object.keys(qa).forEach(function (va) {
(qa[va] || []).forEach(function (wa) {
if (sa[ua(va, wa)]) return;
var xa = [va], ya = wa, za = va; sa[ua(va, wa)] = 1;
var Aa = 0;
while (ya !== va && Aa++ < 100000) {
xa.push(ya);
var Ba = (qa[ya] || []).filter(function (Ea) { return !sa[ua(ya, Ea)]; });
if (!Ba.length) { xa = null; break; }
var Ca = Ba[0];
sa[ua(ya, Ca)] = 1; za = ya; ya = Ca;
}
if (!xa || xa.length < 3) return;
var Da = xa.map(function (Ea) { return ma[Ea]; });
ta.push({ pts: s(Da), area: 0 });
});
});
ta.forEach(function (va) { va.area = n(va.pts); });
ta = ta.filter(function (va) { return va.pts.length >= 3 && Math.abs(va.area) > 1e-8; });
return { lacos: ta, bordas: ra };
}
function s(ha) {
var ia = ha.slice(), ja = true, ka = 0;
while (ja && ia.length > 3 && ka++ < 50) {
ja = false;
var la = [];
for (var ma = 0; ma < ia.length; ma++) {
var na = ia[(ma - 1 + ia.length) % ia.length], oa = ia[ma], pa = ia[(ma + 1) % ia.length];
var qa = pa[0] - na[0], ra = pa[1] - na[1], sa = Math.sqrt(qa * qa + ra * ra);
var ta = sa < 1e-12 ? Math.sqrt((oa[0] - na[0]) * (oa[0] - na[0]) + (oa[1] - na[1]) * (oa[1] - na[1])) : Math.abs((oa[0] - na[0]) * ra - (oa[1] - na[1]) * qa) / sa;
if (ta < 0.0005 && la.length + (ia.length - ma - 1) >= 3) { ja = true; continue; }
la.push(oa);
}
ia = la;
}
return ia;
}
function t(ha, ia) {
var ja = false, ka = ia.length;
for (var la = 0, ma = ka - 1; la < ka; ma = la++) {
if (((ia[la][1] > ha[1]) !== (ia[ma][1] > ha[1])) && (ha[0] < (ia[ma][0] - ia[la][0]) * (ha[1] - ia[la][1]) / (ia[ma][1] - ia[la][1]) + ia[la][0])) ja = !ja;
}
return ja;
}
function u(ha) {
if (!ha.length) return null;
var ia = ha.slice().sort(function (oa, pa) { return Math.abs(pa.area) - Math.abs(oa.area); });
var ja = ia[0], ka = [];
for (var la = 1; la < ia.length; la++) {
var ma = ia[la].pts[0], na = [(ia[la].pts[0][0] + ia[la].pts[1][0]) / 2, (ia[la].pts[0][1] + ia[la].pts[1][1]) / 2];
if (t(na, ja.pts) || t(ma, ja.pts)) ka.push(ia[la]);
}
return { ext: ja, furos: ka, areaLiq: Math.abs(ja.area) - ka.reduce(function (oa, pa) { return oa + Math.abs(pa.area); }, 0) };
}
function v(ha) {
var ia = (ha.length / 9) | 0;
if (ia < 1) return null;
var ja = [Infinity, Infinity, Infinity], ka = [-Infinity, -Infinity, -Infinity];
var la = 0, ma = 0, na = 0, oa = 0, pa = 0, qa = {}, ra = [], sa, ta;
for (sa = 0; sa < ia; sa++) {
var ua = sa * 9, va = ha[ua], wa = ha[ua + 1], xa = ha[ua + 2], ya = ha[ua + 3], za = ha[ua + 4], Aa = ha[ua + 5], Ba = ha[ua + 6], Ca = ha[ua + 7], Da = ha[ua + 8];
for (ta = 0; ta < 9; ta += 3) {
var Ea = ha[ua + ta], Fa = ha[ua + ta + 1], Ga = ha[ua + ta + 2];
if (Ea < ja[0]) ja[0] = Ea; if (Ea > ka[0]) ka[0] = Ea; if (Fa < ja[1]) ja[1] = Fa; if (Fa > ka[1]) ka[1] = Fa; if (Ga < ja[2]) ja[2] = Ga; if (Ga > ka[2]) ka[2] = Ga;
var Ha = Math.round(Ea * 1000) * 4000000 + Math.round(Ga * 1000);
if (!qa[Ha]) { qa[Ha] = 1; ra.push([Ea, Ga]); }
}
var Ia = ya - va, Ja = za - wa, Ka = Aa - xa, La = Ba - va, Ma = Ca - wa, Na = Da - xa;
var Oa = Ja * Na - Ka * Ma, Pa = Ka * La - Ia * Na, Qa = Ia * Ma - Ja * La, Ra = Math.sqrt(Oa * Oa + Pa * Pa + Qa * Qa);
if (Ra < 1e-12) continue;
var Sa = Ra / 2, Ta = Pa / Ra;
la += Sa;
if (Ta > 0.985) { ma += Sa; oa += Sa; } else if (Ta < -0.985) { na += Sa; oa += Sa; } else if (Math.abs(Ta) < 0.12) pa += Sa;
}
var Ua = m(ra), Va = o(Ua);
if (!Va && Ua.length === 2) {
var Wa = Ua[1][0] - Ua[0][0], Xa = Ua[1][1] - Ua[0][1], Ya = Math.sqrt(Wa * Wa + Xa * Xa);
if (Ya > 1e-9) Va = { cx: (Ua[0][0] + Ua[1][0]) / 2, cz: (Ua[0][1] + Ua[1][1]) / 2, ux: Wa / Ya, uz: Xa / Ya, a: Ya, b: 0, area: 0 };
}
if (!Va) return null;
return {
nTri: ia, mn: ja, mx: ka, area: la, aUp: ma, aDn: na, aH: oa, aV: pa, areaCasco: Math.abs(n(Ua)), casco: Ua,
ret: Va, y0: ja[1], y1: ka[1], h: ka[1] - ja[1],
prismaY: la > 0 ? (oa + pa) / la : 0,
camada: Math.max(ma, na)
};
}
function w(ha, ia) {
var ja = ia.ret, ka = ja.a / 2, la = ja.b / 2, ma = -ja.uz, na = ja.ux, oa = k.tolFace, pa = ia.nTri, qa = 0, ra = 0;
for (var sa = 0; sa < pa; sa++) {
var ta = sa * 9, ua = [0, 0, 0], va = [0, 0, 0], wa = [0, 0, 0], xa;
for (xa = 0; xa < 3; xa++) {
var ya = ha[ta + xa * 3] - ja.cx, za = ha[ta + xa * 3 + 2] - ja.cz;
ua[xa] = ya * ja.ux + za * ja.uz; va[xa] = ya * ma + za * na; wa[xa] = ha[ta + xa * 3 + 1];
}
var Aa = ha[ta + 3] - ha[ta], Ba = ha[ta + 4] - ha[ta + 1], Ca = ha[ta + 5] - ha[ta + 2], Da = ha[ta + 6] - ha[ta], Ea = ha[ta + 7] - ha[ta + 1], Fa = ha[ta + 8] - ha[ta + 2];
var Ga = Ba * Fa - Ca * Ea, Ha = Ca * Da - Aa * Fa, Ia = Aa * Ea - Ba * Da, Ja = Math.sqrt(Ga * Ga + Ha * Ha + Ia * Ia) / 2;
ra += Ja;
function todos(Ka, La) { return Math.abs(Ka[0] - La) < oa && Math.abs(Ka[1] - La) < oa && Math.abs(Ka[2] - La) < oa; }
if (todos(ua, ka) || todos(ua, -ka) || todos(va, la) || todos(va, -la) || todos(wa, ia.y0) || todos(wa, ia.y1)) qa += Ja;
}
return ra > 0 ? qa / ra : 0;
}
function x(ha) {
var ia = (ha.length / 9) | 0;
if (ia <= 12) return [ha];
var ja = new Int32Array(ia), ka, la;
for (ka = 0; ka < ia; ka++) ja[ka] = ka;
function ma(xa) { while (ja[xa] !== xa) { ja[xa] = ja[ja[xa]]; xa = ja[xa]; } return xa; }
var na = {}, oa = 1 / k.tolVert;
for (ka = 0; ka < ia; ka++) {
for (la = 0; la < 3; la++) {
var pa = ka * 9 + la * 3, qa = Math.round(ha[pa] * oa) + "," + Math.round(ha[pa + 1] * oa) + "," + Math.round(ha[pa + 2] * oa), ra = na[qa];
if (ra === undefined) na[qa] = ka; else { var sa = ma(ka), ta = ma(ra); if (sa !== ta) ja[sa] = ta; }
}
}
var ua = {}, va = [];
for (ka = 0; ka < ia; ka++) { var wa = ma(ka); if (!ua[wa]) { ua[wa] = []; va.push(wa); } ua[wa].push(ka); }
if (va.length === 1) return [ha];
return va.map(function (xa) {
var ya = ua[xa], za = new Float32Array(ya.length * 9);
for (var Aa = 0; Aa < ya.length; Aa++) for (var Ba = 0; Ba < 9; Ba++) za[Aa * 9 + Ba] = ha[ya[Aa] * 9 + Ba];
return za;
});
}
function y(ha, ia) {
var ja = ia.nTri, ka = 0, la = 0, ma = 0, na, oa = 0, pa = 0, qa = 1, ra = 0, sa = -1;
for (na = 0; na < ja; na++) {
var ta = na * 9, ua = ha[ta + 3] - ha[ta], va = ha[ta + 4] - ha[ta + 1], wa = ha[ta + 5] - ha[ta + 2], xa = ha[ta + 6] - ha[ta], ya = ha[ta + 7] - ha[ta + 1], za = ha[ta + 8] - ha[ta + 2];
var Aa = va * za - wa * ya, Ba = wa * xa - ua * za, Ca = ua * ya - va * xa, Da = Aa * Aa + Ba * Ba + Ca * Ca;
if (Da > sa) { sa = Da; var Ea = Math.sqrt(Da) || 1; pa = Aa / Ea; qa = Ba / Ea; ra = Ca / Ea; }
}
for (na = 0; na < ja; na++) {
var Fa = na * 9, Ga = ha[Fa + 3] - ha[Fa], Ha = ha[Fa + 4] - ha[Fa + 1], Ia = ha[Fa + 5] - ha[Fa + 2], Ja = ha[Fa + 6] - ha[Fa], Ka = ha[Fa + 7] - ha[Fa + 1], La = ha[Fa + 8] - ha[Fa + 2];
var Ma = Ha * La - Ia * Ka, Na = Ia * Ja - Ga * La, Oa = Ga * Ka - Ha * Ja, Pa = Math.sqrt(Ma * Ma + Na * Na + Oa * Oa), Qa = Pa > 0 ? (Ma * pa + Na * qa + Oa * ra) / Pa : 0, Ra = Qa < 0 ? -1 : 1;
if (Math.abs(Qa) < 0.7) continue;
ka += Ra * Ma; la += Ra * Na; ma += Ra * Oa;
}
if (la < 0 || (la === 0 && (ka < 0 || (ka === 0 && ma < 0)))) { ka = -ka; la = -la; ma = -ma; }
var Sa = Math.sqrt(ka * ka + la * la + ma * ma);
if (Sa < 1e-9) return null;
ka /= Sa; la /= Sa; ma /= Sa;
var Ta = 0, Ua = Infinity, Va = -Infinity, Wa, Xa, Ya;
for (na = 0; na < ja; na++) {
var Za = na * 9, _a = ha[Za + 3] - ha[Za], $a = ha[Za + 4] - ha[Za + 1], ab = ha[Za + 5] - ha[Za + 2], bb = ha[Za + 6] - ha[Za], cb = ha[Za + 7] - ha[Za + 1], db = ha[Za + 8] - ha[Za + 2];
var eb = $a * db - ab * cb, fb = ab * bb - _a * db, gb = _a * cb - $a * bb, hb = Math.sqrt(eb * eb + fb * fb + gb * gb) / 2;
if (hb < 1e-12) continue;
oa += hb; Ta += Math.abs((eb * ka + fb * la + gb * ma) / (2 * hb)) * hb;
for (var ib = 0; ib < 3; ib++) { var jb = ha[Za + ib * 3] * ka + ha[Za + ib * 3 + 1] * la + ha[Za + ib * 3 + 2] * ma; if (jb < Ua) Ua = jb; if (jb > Va) Va = jb; }
}
Wa = ma; Xa = -ka; Ya = Math.sqrt(Wa * Wa + Xa * Xa);
if (Ya < 1e-6) { Wa = 1; Xa = 0; Ya = 1; }
Wa /= Ya; Xa /= Ya;
var kb = la * Xa, lb = ma * Wa - ka * Xa, mb = -la * Wa, nb = Infinity, ob = -Infinity, pb = Infinity, qb = -Infinity;
for (na = 0; na < ja * 3; na++) {
var rb = ha[na * 3], sb = ha[na * 3 + 1], tb = ha[na * 3 + 2], ub = rb * Wa + tb * Xa, vb = rb * kb + sb * lb + tb * mb;
if (ub < nb) nb = ub; if (ub > ob) ob = ub; if (vb < pb) pb = vb; if (vb > qb) qb = vb;
}
return { n: [ka, la, ma], achat: oa > 0 ? Ta / oa : 0, esp: Va - Ua, d0: Ua, d1: Va, e1: [Wa, 0, Xa], e2: [kb, lb, mb], L1: ob - nb, L2: qb - pb, u0: nb, w0: pb,
grau: Math.acos(Math.min(1, Math.abs(la))) * 180 / Math.PI, area: oa };
}
function z(ha, ia, ja) {
var ka = ia.ret, la = -ka.uz, ma = ka.ux, na = ia.nTri, oa = [], pa = 0, qa = k.tolFace, ra, sa;
for (ra = 0; ra < na; ra++) {
var ta = ra * 9, ua = [];
for (sa = 0; sa < 3; sa++) { var va = ha[ta + sa * 3], wa = ha[ta + sa * 3 + 1], xa = ha[ta + sa * 3 + 2]; ua.push([(va - ka.cx) * ka.ux + (xa - ka.cz) * ka.uz, (va - ka.cx) * la + (xa - ka.cz) * ma, wa]); }
var ya = ha[ta + 3] - ha[ta], za = ha[ta + 4] - ha[ta + 1], Aa = ha[ta + 5] - ha[ta + 2], Ba = ha[ta + 6] - ha[ta], Ca = ha[ta + 7] - ha[ta + 1], Da = ha[ta + 8] - ha[ta + 2];
var Ea = za * Da - Aa * Ca, Fa = Aa * Ba - ya * Da, Ga = ya * Ca - za * Ba, Ha = Math.sqrt(Ea * Ea + Fa * Fa + Ga * Ga);
if (Ha < 1e-12) continue;
if (ja === "Y") {
var Ia = ua[0][2] >= ia.y1 - qa && ua[1][2] >= ia.y1 - qa && ua[2][2] >= ia.y1 - qa && Math.abs(Fa / Ha) > 0.985;
if (Ia) { oa.push([[ua[0][0], ua[0][1]], [ua[1][0], ua[1][1]], [ua[2][0], ua[2][1]]]); pa += Ha / 2; }
} else {
var Ja = Math.abs((Ea * ka.ux + Ga * ka.uz) / Ha);
var Ka = ua[0][0] >= ka.a / 2 - qa && ua[1][0] >= ka.a / 2 - qa && ua[2][0] >= ka.a / 2 - qa && Ja > 0.985;
if (Ka) { oa.push([[ua[0][1], ua[0][2]], [ua[1][1], ua[1][2]], [ua[2][1], ua[2][2]]]); pa += Ha / 2; }
}
}
if (!oa.length) return null;
var La = r(oa), Ma = u(La.lacos);
if (!Ma) return null;
if (Math.abs(Ma.areaLiq - pa) > 0.03 * pa + 1e-7) return null;
var Na = Infinity, Oa = -Infinity, Pa = Infinity, Qa = -Infinity;
Ma.ext.pts.forEach(function (Ra) { if (Ra[0] < Na) Na = Ra[0]; if (Ra[0] > Oa) Oa = Ra[0]; if (Ra[1] < Pa) Pa = Ra[1]; if (Ra[1] > Qa) Qa = Ra[1]; });
return { ext: Ma.ext.pts, furos: Ma.furos.map(function (Ra) { return Ra.pts; }), areaLiq: Ma.areaLiq, s: [Na, Oa], t: [Pa, Qa] };
}
function A(ha, ia) {
var ja = ha.slice().sort(function (la, ma) { return la - ma; }), ka = [];
ja.forEach(function (la) { if (!ka.length || la - ka[ka.length - 1] > ia) ka.push(la); });
return ka;
}
function B(ha, ia) {
if (ha.length < 8) return null;
var ja = 0, ka = 0; ha.forEach(function (oa) { ja += oa[0]; ka += oa[1]; }); ja /= ha.length; ka /= ha.length;
var la = ha.map(function (oa) { return Math.sqrt((oa[0] - ja) * (oa[0] - ja) + (oa[1] - ka) * (oa[1] - ka)); }), ma = 0; la.forEach(function (oa) { ma += oa; }); ma /= la.length;
for (var na = 0; na < la.length; na++) if (Math.abs(la[na] - ma) > Math.max(ia, 0.012 * ma)) return null;
return { cs: ja, ct: ka, r: ma };
}
function C(ha) {
var ia = ha.s[1] - ha.s[0], ja = ha.t[1] - ha.t[0], ka = ha.ext, la = 0.0012, ma = ka.length;
var na = (ha.s[0] + ha.s[1]) / 2, oa = (ha.t[0] + ha.t[1]) / 2;
function pa(Ga) {
if (Ga.length !== 4) return null;
var Ha = Infinity, Ia = -Infinity, Ja = Infinity, Ka = -Infinity; Ga.forEach(function (Ma) { if (Ma[0] < Ha) Ha = Ma[0]; if (Ma[0] > Ia) Ia = Ma[0]; if (Ma[1] < Ja) Ja = Ma[1]; if (Ma[1] > Ka) Ka = Ma[1]; });
var La = Ga.every(function (Ma) { return (Math.abs(Ma[0] - Ha) < la || Math.abs(Ma[0] - Ia) < la) && (Math.abs(Ma[1] - Ja) < la || Math.abs(Ma[1] - Ka) < la); });
return La ? { s0: Ha, s1: Ia, t0: Ja, t1: Ka } : null;
}
if (!ha.furos.length) {
var qa = pa(ka);
if (qa) return { forma: "ret", b: ia, h: ja, s: ha.s, t: ha.t };
var ra = B(ka, la);
if (ra && Math.abs(ia - ja) < 0.01 * ia + la) return { forma: "circ", d: 2 * ra.r };
if (ma === 12) {
var sa = A(ka.map(function (Ga) { return Ga[0] - na; }), la), ta = A(ka.map(function (Ga) { return Ga[1] - oa; }), la);
if (sa.length === 4 && ta.length === 4) {
var ua = D(ka, na, oa, sa, ta, true), va = D(ka, na, oa, ta, sa, false);
if (ua) return ua;
if (va) return va;
}
}
return null;
}
if (ha.furos.length === 1) {
var wa = ha.furos[0], xa = pa(ka), ya = pa(wa);
if (xa && ya) {
var za = ya.s1 - ya.s0, Aa = ya.t1 - ya.t0, Ba = (ia - za) / 2, Ca = (ja - Aa) / 2, Da = Math.abs((ya.s0 + ya.s1) / 2 - na) < la * 2 && Math.abs((ya.t0 + ya.t1) / 2 - oa) < la * 2;
if (Da && Math.abs(Ba - Ca) < la * 2 && Ba > 0.0005) return { forma: "tubo-ret", b: ia, h: ja, t: (Ba + Ca) / 2 };
return null;
}
var Ea = B(ka, la), Fa = B(wa, la);
if (Ea && Fa && Math.abs(Ea.cs - Fa.cs) < la * 2 && Math.abs(Ea.ct - Fa.ct) < la * 2) return { forma: "tubo-circ", D: 2 * Ea.r, t: Ea.r - Fa.r };
}
return null;
}
function D(ha, ia, ja, ka, la, ma) {
var na = ka[3] - ka[0], oa = la[3] - la[0], pa = ka[2] - ka[1], qa = la[1] - la[0], ra = 0.0012;
if (!(na > 0 && oa > 0 && pa > 0 && qa > 0) || !(pa < na) || !(2 * qa < oa)) return null;
if (Math.abs(ka[0] + ka[3]) > ra * 2 || Math.abs(la[0] + la[3]) > ra * 2 || Math.abs((la[3] - la[2]) - qa) > ra * 2 || Math.abs(ka[1] + ka[2]) > ra * 2) return null;
var sa = [[ka[0], la[0]], [ka[3], la[0]], [ka[3], la[1]], [ka[2], la[1]], [ka[2], la[2]], [ka[3], la[2]], [ka[3], la[3]], [ka[0], la[3]], [ka[0], la[2]], [ka[1], la[2]], [ka[1], la[1]], [ka[0], la[1]]];
var ta = sa.every(function (ua) { return ha.some(function (va) { var wa = ma ? va[0] - ia : va[1] - ja, xa = ma ? va[1] - ja : va[0] - ia; return Math.abs(wa - ua[0]) < ra * 2 && Math.abs(xa - ua[1]) < ra * 2; }); });
return ta ? { forma: "I", d: oa, bf: na, tw: pa, tf: qa, flange: ma ? "s" : "t" } : null;
}
var E = null;
function F() {
if (E) return E;
E = { I: [], "tubo-ret": [], "tubo-circ": [], U: [], L: [] };
var ha = j();
if (!ha || !ha.SERIES) return E;
ha.SERIES.forEach(function (ia) {
if (!E[ia.forma]) return;
ha.listar(ia.id).forEach(function (ja) {
var ka = ha.obter(ja); if (!ka) return;
if (ia.forma === "I" && ka.d > 0 && ka.bf > 0 && ka.tw > 0 && ka.tf > 0) E.I.push({ nome: ja, d: ka.d, bf: ka.bf, tw: ka.tw, tf: ka.tf });
else if (ia.forma === "tubo-ret" && ka.b > 0 && ka.h > 0 && ka.t > 0) E["tubo-ret"].push({ nome: ja, b: ka.b, h: ka.h, t: ka.t });
else if (ia.forma === "tubo-circ" && ka.D > 0 && ka.t > 0) E["tubo-circ"].push({ nome: ja, D: ka.D, t: ka.t });
});
});
return E;
}
function G(ha) {
var ia = F(), ja = j(), ka = null, la = function (pa) { return pa * 1000; };
function ma(pa) { return Math.max(1.5, 0.015 * pa); }
function na(pa, qa) { if (!ka || pa < ka.erro) ka = { erro: pa, nome: qa }; }
if (ha.forma === "I") {
ia.I.forEach(function (pa) {
var qa = Math.abs(pa.d - la(ha.d)), ra = Math.abs(pa.bf - la(ha.bf)), sa = Math.abs(pa.tw - la(ha.tw)), ta = Math.abs(pa.tf - la(ha.tf));
if (qa <= ma(pa.d) && ra <= ma(pa.bf) && sa <= Math.max(1.0, 0.1 * pa.tw) && ta <= Math.max(1.0, 0.1 * pa.tf)) na(qa / pa.d + ra / pa.bf + sa / pa.tw + ta / pa.tf, pa.nome);
});
} else if (ha.forma === "tubo-ret") {
ia["tubo-ret"].forEach(function (pa) {
var qa = Math.abs(pa.b - la(ha.b)) + Math.abs(pa.h - la(ha.h)), ra = Math.abs(pa.b - la(ha.h)) + Math.abs(pa.h - la(ha.b)), sa = Math.abs(pa.t - la(ha.t));
if (Math.min(qa, ra) <= 2 * ma(pa.b) && sa <= Math.max(0.6, 0.12 * pa.t)) na(Math.min(qa, ra) / pa.b + sa / pa.t, pa.nome);
});
} else if (ha.forma === "tubo-circ") {
ia["tubo-circ"].forEach(function (pa) {
var qa = Math.abs(pa.D - la(ha.D)), ra = Math.abs(pa.t - la(ha.t));
if (qa <= ma(pa.D) && ra <= Math.max(0.6, 0.12 * pa.t)) na(qa / pa.D + ra / pa.t, pa.nome);
});
}
if (!ka || !ja) return null;
var oa = ja.paraPerfil(ka.nome);
return oa ? { nome: ka.nome, perfil: oa } : null;
}
var H = [
["ignorar", /pedra|rock|stone|terreno|terrain|grama|gramado|vegeta|arvore|árvore|tree|folha|leaf|arbusto|jardim|cobertura vegetal|dimension|cota\b|texto|text\b|sombra|mobili|movel|móvel|sofa|sofá|cadeira|poltrona|mesa\b|banco\b|cortina|split|ar condicionado|vaso|sanit|subzero|geladeira|fogao|fogão|pessoa|human|carro|veiculo|veículo|piscina|agua|água/i],
["parede", /parede|wall|alvenaria|muro\b|vedacao|vedação|divisoria|divisória/i],
["laje", /laje|slab|piso|floor|deck|assoalho|forro|contrapiso|radier/i],
["pilar", /pilar|coluna|column|poste|pillar|pontalete/i],
["viga", /viga|beam|ter[cç]a|tesoura|caibro|ripa\b|barroto|travessa|bandeja|longarina|banzo/i],
["telhado", /telha|roof|cobertura|telhado|cumeeira/i],
["porta", /porta\b|door|portal/i],
["janela", /janela|window|esquadria|vidro|glass|caixilho|vitr[oô]/i]
];
function I(ha) {
var ia = [ha && ha.nome, ha && ha.camada, ha && ha.material, ha && ha.familia].filter(function (ka) { return ka != null && ka !== ""; }).join(" | ");
var ja = {};
H.forEach(function (ka) { if (ka[1].test(ia)) ja[ka[0]] = true; });
ja.texto = ia;
return ja;
}
function J(ha) {
var ia = String(ha || "");
if (/madeira|wood|timber|\bdeck\b|ip[eê]\b|eucalipto|cumaru|garapa|pinus/i.test(ia)) return "madeira";
if (/met[aá]lic|metal|a[cç]o\b|steel|perfil|tubo|galvaniz|inox|alum[ií]nio/i.test(ia)) return "aco";
if (/concreto|concrete|alvenaria|c[ií]vil/i.test(ia)) return "concreto";
return null;
}
function K(ha, ia) {
var ja = [1, -1];
for (var ka = 0; ka < ja.length; ka++) {
var la = ja[ka], ma = [], na = 0;
for (var oa = 0; oa < ia.nTri; oa++) {
var pa = oa * 9, qa = ha[pa + 3] - ha[pa], ra = ha[pa + 4] - ha[pa + 1], sa = ha[pa + 5] - ha[pa + 2], ta = ha[pa + 6] - ha[pa], ua = ha[pa + 7] - ha[pa + 1], va = ha[pa + 8] - ha[pa + 2];
var wa = ra * va - sa * ua, xa = sa * ta - qa * va, ya = qa * ua - ra * ta, za = Math.sqrt(wa * wa + xa * xa + ya * ya);
if (za < 1e-12 || la * xa / za < 0.985) continue;
ma.push([[ha[pa], ha[pa + 2]], [ha[pa + 3], ha[pa + 5]], [ha[pa + 6], ha[pa + 8]]]); na += za / 2;
}
if (!ma.length) continue;
var Aa = u(r(ma).lacos);
if (Aa && Math.abs(Aa.areaLiq - na) <= 0.03 * na + 1e-7) return { ext: Aa.ext.pts, furos: Aa.furos.map(function (Ba) { return Ba.pts; }), area: Aa.areaLiq };
}
return null;
}
function L(ha, ia) {
var ja = ia.ret, ka = -ja.uz, la = ja.ux, ma = k.tolFace, na = { "1": [], "-1": [] }, oa = { "1": 0, "-1": 0 }, pa, qa;
for (pa = 0; pa < ia.nTri; pa++) {
var ra = pa * 9, sa = [], ta = [], ua = [];
for (qa = 0; qa < 3; qa++) { var va = ha[ra + qa * 3] - ja.cx, wa = ha[ra + qa * 3 + 2] - ja.cz; sa.push(va * ja.ux + wa * ja.uz); ta.push(va * ka + wa * la); ua.push(ha[ra + qa * 3 + 1]); }
var xa = 0;
if (Math.abs(ta[0] - ja.b / 2) < ma && Math.abs(ta[1] - ja.b / 2) < ma && Math.abs(ta[2] - ja.b / 2) < ma) xa = 1;
else if (Math.abs(ta[0] + ja.b / 2) < ma && Math.abs(ta[1] + ja.b / 2) < ma && Math.abs(ta[2] + ja.b / 2) < ma) xa = -1;
if (!xa) continue;
na[xa].push([[sa[0], ua[0]], [sa[1], ua[1]], [sa[2], ua[2]]]);
oa[xa] += Math.abs((sa[1] - sa[0]) * (ua[2] - ua[0]) - (sa[2] - sa[0]) * (ua[1] - ua[0])) / 2;
}
var ya = oa["1"] >= oa["-1"] ? 1 : -1, za = na[ya], Aa = ja.a * ia.h;
if (!za.length || !(Aa > 0)) return { fill: 0, vaos: [] };
var Ba = []; za.forEach(function (Pa) { Pa.forEach(function (Qa) { Ba.push(Qa[0]); }); });
Ba.push(-ja.a / 2, ja.a / 2);
Ba = A(Ba, 0.001);
var Ca = 0, Da = [];
for (pa = 0; pa + 1 < Ba.length; pa++) {
var Ea = Ba[pa], Fa = Ba[pa + 1]; if (Fa - Ea < 0.0015) continue;
var Ga = (Ea + Fa) / 2, Ha = [];
za.forEach(function (Pa) {
var Qa = []; for (var Ra = 0; Ra < 3; Ra++) {
var Sa = Pa[Ra], Ta = Pa[(Ra + 1) % 3];
if ((Sa[0] <= Ga && Ta[0] > Ga) || (Ta[0] <= Ga && Sa[0] > Ga)) Qa.push(Sa[1] + (Ta[1] - Sa[1]) * (Ga - Sa[0]) / (Ta[0] - Sa[0]));
}
if (Qa.length >= 2) Ha.push([Math.min.apply(null, Qa), Math.max.apply(null, Qa)]);
});
Ha.sort(function (Pa, Qa) { return Pa[0] - Qa[0]; });
var Ia = [];
Ha.forEach(function (Pa) { var Qa = Ia[Ia.length - 1]; if (Qa && Pa[0] <= Qa[1] + 0.002) { if (Pa[1] > Qa[1]) Qa[1] = Pa[1]; } else Ia.push([Pa[0], Pa[1]]); });
var Ja = [], Ka = ia.y0;
Ia.forEach(function (Pa) { if (Pa[0] - Ka > 0.02) Ja.push([Ka, Pa[0]]); if (Pa[1] > Ka) Ka = Pa[1]; });
if (ia.y1 - Ka > 0.02) Ja.push([Ka, ia.y1]);
Ia.forEach(function (Pa) { Ca += (Fa - Ea) * (Math.min(Pa[1], ia.y1) - Math.max(Pa[0], ia.y0)); });
Da.push({ a: Ea, b: Fa, gaps: Ja });
}
var La = [];
Da.forEach(function (Pa) {
Pa.gaps.forEach(function (Qa) {
var Ra = La.filter(function (Sa) { return !Sa.fechado && Math.abs(Sa.y0 - Qa[0]) < 0.006 && Math.abs(Sa.y1 - Qa[1]) < 0.006 && Math.abs(Sa.x1 - Pa.a) < 0.003; })[0];
if (Ra) Ra.x1 = Pa.b; else La.push({ x0: Pa.a, x1: Pa.b, y0: Qa[0], y1: Qa[1], fechado: false });
});
La.forEach(function (Qa) { if (!Qa.fechado && Math.abs(Qa.x1 - Pa.b) > 0.003) Qa.fechado = true; });
});
var Ma = [], Na = 0.003;
var Oa = La.filter(function (Pa) {
var Qa = Math.abs(Pa.y1 - ia.y1) < 0.02, Ra = Pa.x0 <= -ja.a / 2 + Na || Pa.x1 >= ja.a / 2 - Na, Sa = Math.abs(Pa.y0 - ia.y0) < 0.02;
if (Qa || Ra) { Ma.push(Pa); return false; }
return Pa.x1 - Pa.x0 >= 0.2 && Pa.y1 - Pa.y0 >= 0.3 && (Sa || Pa.y1 - Pa.y0 >= 0.2);
});
return { fill: Ca / Aa, vaos: Oa.map(function (Pa) { return { x0: Pa.x0, x1: Pa.x1, y0: Pa.y0, y1: Pa.y1 }; }), recortes: Ma.length };
}
function M(ha, ia, ja, ka) {
var la = ia.ret, ma = -la.uz, na = la.ux, oa = [ja.ext].concat(ja.furos || []), pa = 0.004;
function qa(Ma, Na, Oa) { var Pa = Oa[0] - Na[0], Qa = Oa[1] - Na[1], Ra = Pa * Pa + Qa * Qa, Sa = Ra > 0 ? Math.max(0, Math.min(1, ((Ma[0] - Na[0]) * Pa + (Ma[1] - Na[1]) * Qa) / Ra)) : 0, Ta = Na[0] + Sa * Pa - Ma[0], Ua = Na[1] + Sa * Qa - Ma[1]; return Math.sqrt(Ta * Ta + Ua * Ua); }
function ra(Ma) { for (var Na = 0; Na < oa.length; Na++) { var Oa = oa[Na]; for (var Pa = 0; Pa < Oa.length; Pa++) if (qa(Ma, Oa[Pa], Oa[(Pa + 1) % Oa.length]) <= pa) return true; } return false; }
for (var sa = 0; sa < ia.nTri; sa++) {
var ta = sa * 9, ua = ha[ta + 3] - ha[ta], va = ha[ta + 4] - ha[ta + 1], wa = ha[ta + 5] - ha[ta + 2], xa = ha[ta + 6] - ha[ta], ya = ha[ta + 7] - ha[ta + 1], za = ha[ta + 8] - ha[ta + 2];
var Aa = va * za - wa * ya, Ba = wa * xa - ua * za, Ca = ua * ya - va * xa, Da = Math.sqrt(Aa * Aa + Ba * Ba + Ca * Ca);
if (Da < 1e-12) continue;
var Ea = ka === "Y" ? Math.abs(Ba / Da) < 0.12 : Math.abs((Aa * la.ux + Ca * la.uz) / Da) < 0.12;
if (!Ea) continue;
var Fa = [];
for (var Ga = 0; Ga < 3; Ga++) {
var Ha = ha[ta + Ga * 3] - la.cx, Ia = ha[ta + Ga * 3 + 1], Ja = ha[ta + Ga * 3 + 2] - la.cz;
Fa.push(ka === "Y" ? [Ha * la.ux + Ja * la.uz, Ha * ma + Ja * na] : [Ha * ma + Ja * na, Ia]);
}
var Ka = Fa.concat([[(Fa[0][0] + Fa[1][0]) / 2, (Fa[0][1] + Fa[1][1]) / 2], [(Fa[1][0] + Fa[2][0]) / 2, (Fa[1][1] + Fa[2][1]) / 2], [(Fa[2][0] + Fa[0][0]) / 2, (Fa[2][1] + Fa[0][1]) / 2]]);
for (var La = 0; La < Ka.length; La++) if (!ra(Ka[La])) return false;
}
return true;
}
function N(ha, ia) {
var ja = ia.ret, ka = 0, la = 0;
for (var ma = 0; ma < ia.nTri; ma++) {
var na = ma * 9, oa = ha[na + 3] - ha[na], pa = ha[na + 4] - ha[na + 1], qa = ha[na + 5] - ha[na + 2], ra = ha[na + 6] - ha[na], sa = ha[na + 7] - ha[na + 1], ta = ha[na + 8] - ha[na + 2];
var ua = pa * ta - qa * sa, va = qa * ra - oa * ta, wa = oa * sa - pa * ra, xa = Math.sqrt(ua * ua + va * va + wa * wa);
if (xa < 1e-12) continue;
ka += xa / 2; var ya = Math.abs((ua * ja.ux + wa * ja.uz) / xa);
if (ya > 0.985 || ya < 0.12) la += xa / 2;
}
return ka > 0 ? la / ka : 0;
}
function O(ha) { return { classe: null, conf: null, motivo: ha }; }
function P(ha, ia, ja) { return ha >= ia && ha <= ja; }
function Q(ha, ia) {
ia = ia || {};
var ja = v(ha);
if (!ja) return O("malha vazia");
var ka = ja.ret.a, la = ja.ret.b, ma = ja.h, na = ia.dicas || {};
if (Math.max(ka, ma) < k.minLado) return O("miudeza (menor que 4 cm)");
if (ka > k.maxEdificio) return O("escala de terreno ou entorno (" + e(ka, 0) + " m): não é elemento da edificação");
if (na.ignorar) return O("o nome/camada indica terreno, vegetação ou mobiliário");
var oa = w(ha, ja), pa = oa >= k.cobCaixa, qa = ja.camada / (ja.ret.area || 1), ra = ja.areaCasco / (ja.ret.area || 1) >= 0.95;
var sa = ja.prismaY >= k.prismaMin;
var ta = !sa && ma <= 0.40 && ja.area > 0 && ja.aH / ja.area >= 0.7;
var ua = { m: ja, cobertura: oa, dims: { p: ka, q: la, h: ma } };
function va(ab) { for (var bb in ua) ab[bb] = ua[bb]; return ab; }
var wa = la < 0.04;
var xa = (ma <= 0.8 && la >= 0.4) ? y(ha, ja) : null;
var ya = !!(xa && xa.grau > 1.5 && xa.esp < 0.6 * ma);
var za = "";
if ((sa || ta) && ra && !wa && !ya && (pa || qa >= (ta ? 0.7 : 0.88))) {
var Aa = ja.ret.cx, Ba = ja.ret.cz, Ca = ja.ret.ux, Da = ja.ret.uz, Ea = Math.atan2(-Da, Ca);
var Fa = { cx: Aa, cz: Ba, rotY: Ea, ux: Ca, uz: Da, y0: ja.y0, y1: ja.y1 };
if (ma <= 0.40 && la >= 0.40 && ma <= 0.5 * la && ka >= 0.6) {
var Ga = P(ma, 0.08, 0.30) && ka * la >= 2, Ha = null;
if (qa < 0.97) {
Ha = K(ha, ja);
if (!(Ha && Ha.area >= 0.5)) {
if (qa < 0.9) return O("placa horizontal com recortes que não consegui ler (contorno não fecha): não converto sem certeza");
Ha = null; Ga = false;
}
}
if (Ha) {
var Ia = Ha.ext;
return va({ classe: "laje", conf: P(ma, 0.08, 0.30) && Ia.length <= 24 ? "alta" : "media", forma: "contorno", contorno: Ia, furos: Ha.furos, areaLiquida: Ha.area, geo: Fa,
motivo: "placa horizontal com contorno de " + Ia.length + " lados" + (Ha.furos.length ? " e " + Ha.furos.length + " furo(s)" : "") + ", espessura " + e(ma * 100, 1) + " cm, " + e(Ha.area) + " m²" });
}
return va({ classe: "laje", conf: Ga && !na.pilar && !na.viga ? "alta" : "media", forma: "retangulo", geo: Fa,
motivo: "placa horizontal de " + e(ka) + " × " + e(la) + " m, espessura " + e(ma * 100, 1) + " cm" + (Ga ? "" : (ma < 0.08 ? " (fina: piso, deck ou revestimento)" : "")) });
}
if (la >= 0.06 && la <= 0.6 && ka >= 3 * la && ka >= 0.6 && ((ma >= 1.0 && ma >= 1.5 * la) || (ma >= 0.5 && ma < 1.0 && la <= 0.4 && ka >= 1.0))) {
var Ja = P(la, 0.07, 0.40) && P(ma, 1.8, 6) && ka >= 1.0 && !na.viga && !na.laje;
var Ka = ma < 1.0;
var La = L(ha, ja);
if (!pa && La.fill < 0.55) return O("não é parede: a face maior tem " + e((1 - La.fill) * 100, 0) + " % de vazio (moldura, treliça ou grade)");
var Ma = La.vaos;
return va({ classe: "parede", conf: Ja ? "alta" : "media", forma: Ma.length ? "com-vaos" : "caixa", geo: Fa, vaos: Ma,
motivo: "prisma vertical de " + e(ka) + " m × " + e(la * 100, 1) + " cm, altura " + e(ma) + " m" + (Ka ? " (baixa: mureta ou viga — confira)" : "") + (Ma.length ? "; " + Ma.length + " vão(s) na face" : "") });
}
if (pa) {
if (ma >= 0.9 && ma >= 2 * ka && ka <= 1.0) {
if (la < 0.04) return O("seção de " + e(ka * 100, 1) + " × " + e(la * 100, 1) + " cm: barra, corda ou haste — não é pilar");
var Na = la < 0.08;
return va({ classe: "pilar", conf: Na ? "baixa" : (P(la, 0.12, 0.8) && P(ka, 0.12, 0.8) && ma >= 2 && !na.viga ? "alta" : "media"), forma: "ret", geo: Fa, secao: { forma: "ret", b: ka, h: la },
motivo: "prisma vertical de seção " + e(ka * 100, 1) + " × " + e(la * 100, 1) + " cm e " + e(ma) + " m de altura" + (Na ? " (seção pequena demais para pilar)" : "") });
}
if (ma <= 0.8 && la <= 0.8 && ka >= 3 * Math.max(la, ma) && la >= 0.04 && ma >= 0.04) {
var Oa = ka / Math.max(la, ma), Pa = Math.min(la, ma) < 0.05;
if (ma < 0.5 * la) return O("barra chata (" + e(la * 100, 1) + " cm de largura × " + e(ma * 100, 1) + " cm de espessura): chapa, ripa ou rodapé — sem equivalente seguro");
return va({ classe: "viga", conf: Oa >= 6 && !Pa && !na.laje && !na.pilar ? "alta" : "media", forma: "ret", geo: Fa, secao: { forma: "ret", b: la, h: ma },
motivo: "barra horizontal de " + e(ka) + " m, seção " + e(la * 100, 1) + " × " + e(ma * 100, 1) + " cm" + (Pa ? " (seção pequena: ripa ou terça)" : "") });
}
if (la >= 0.06 && ma >= 0.04) za = "bloco de " + e(ka) + " × " + e(la) + " × " + e(ma) + " m sem equivalente (nem parede, laje, pilar ou viga)";
}
}
if (sa && !wa && !ya) {
if (ma <= 0.40 && Math.min(ka, la) >= 0.6) {
var Qa = K(ha, ja);
if (Qa && Qa.area >= 0.5) {
var Ra = Qa.ext, Sa = Math.abs(n(Ra));
return va({ classe: "laje", conf: P(ma, 0.08, 0.30) && Ra.length <= 24 ? "alta" : "media", forma: "contorno", contorno: Ra, furos: Qa.furos, areaLiquida: Qa.area,
geo: { y0: ja.y0, y1: ja.y1 }, motivo: "placa horizontal com contorno de " + Ra.length + " lados" + (Qa.furos.length ? " e " + Qa.furos.length + " furo(s)" : "") + ", espessura " + e(ma * 100, 1) + " cm, " + e(Sa) + " m²" });
}
return O("placa horizontal de contorno irregular que não fecha (T-junction): não converto sem certeza");
}
if (ma >= 0.9 && ma >= 2 * Math.max(ka, 0.1) && ka <= 1.2) {
var Ta = z(ha, ja, "Y");
if (!Ta) return O("pilar de seção que não consegui ler (tampa do topo aberta ou irregular)");
if (Math.abs((Ta.s[1] - Ta.s[0]) - ka) > 0.004 || Math.abs((Ta.t[1] - Ta.t[0]) - la) > 0.004) return O("a tampa do topo é só uma parte da peça (peça composta, não um pilar de seção única)");
if (!M(ha, ja, Ta, "Y")) return O("há faces laterais por dentro da seção (treliça, grade ou peça composta): não é uma extrusão de seção constante");
var Ua = C(Ta);
if (!Ua) return O("seção de " + Ta.ext.length + " vértices sem equivalente (não é retângulo, círculo, tubo nem I)");
return va({ classe: "pilar", conf: "alta", forma: Ua.forma, secaoLida: Ua, geo: { cx: ja.ret.cx, cz: ja.ret.cz, ux: ja.ret.ux, uz: ja.ret.uz, y0: ja.y0, y1: ja.y1 }, secaoRef: Ta,
motivo: "prisma vertical de seção " + fa(Ua) + " e " + e(ma) + " m" });
}
if (!za) za = "extrusão vertical sem equivalente (" + e(ka) + " × " + e(la) + " × " + e(ma) + " m)";
}
if (ka >= 3 * Math.max(la, ma) && la <= 0.8 && ma <= 1.2 && Math.min(la, ma) >= 0.04 && N(ha, ja) >= k.prismaMin) {
var Va = z(ha, ja, "U");
if (Va && Math.abs((Va.s[1] - Va.s[0]) - la) <= 0.004 && Math.abs((Va.t[1] - Va.t[0]) - ma) <= 0.004 && M(ha, ja, Va, "U")) {
var Wa = C(Va);
if (Wa && !(Wa.forma === "I" && Wa.flange === "t")) {
return va({ classe: "viga", conf: "alta", forma: Wa.forma, secaoLida: Wa, geo: { cx: ja.ret.cx, cz: ja.ret.cz, ux: ja.ret.ux, uz: ja.ret.uz, y0: ja.y0, y1: ja.y1 }, secaoRef: Va,
motivo: "barra horizontal de " + e(ka) + " m, seção " + fa(Wa) });
}
}
}
var Xa = xa || y(ha, ja);
if (Xa && Xa.achat >= 0.85 && Xa.esp <= Math.max(0.12, 0.08 * Math.max(Xa.L1, Xa.L2))) {
if (Xa.grau >= 80) {
var Ya = Xa.L1, Za = ja.h, _a = Xa.e1;
if (Ya >= 0.4 && Ya <= 4.5 && Za >= 0.4 && Za <= 3.3 && Ya * Za >= 0.25 && Xa.esp <= 0.30) {
var $a = !!(na.janela || na.porta);
return va({ classe: "esquadria", conf: $a ? "media" : "baixa", forma: "painel", placa: Xa,
esq: { cx: (ja.mn[0] + ja.mx[0]) / 2, cz: (ja.mn[2] + ja.mx[2]) / 2, rotY: Math.atan2(-_a[2], _a[0]), largura: Ya, altura: Za, y0: ja.y0, esp: Xa.esp, dica: na.porta ? "porta" : (na.janela ? "janela" : null) },
motivo: "painel vertical de " + e(Ya) + " × " + e(Za) + " m, espessura " + e(Xa.esp * 100, 1) + " cm" + ($a ? " (o nome indica esquadria)" : " (sem nome de esquadria: só vale se estiver numa parede)") });
}
return O("painel vertical de " + e(Ya) + " × " + e(Za) + " m fora das medidas de porta ou janela");
}
if (Xa.grau >= 2 && Xa.grau <= 50 && Xa.area >= 0.5) {
if (Xa.esp < 0.01 && !na.telhado) return O("superfície inclinada de " + e(Xa.grau, 1) + "° sem espessura e sem nome de telhado (pode ser terreno ou face solta)");
return va({ classe: "agua", conf: "media", placa: Xa, motivo: "placa inclinada " + e(Xa.grau, 1) + "° de " + e(Xa.L1) + " × " + e(Xa.L2) + " m" });
}
}
return O(za || ("forma sem equivalente seguro (" + ja.nTri + " triângulos, " + e(ka) + " × " + e(la) + " × " + e(ma) + " m)"));
}
function R(ha, ia) {
var ja = ha.tris, ka = (ja.length / 9) | 0, la = [];
if (!ka) return la;
if (ka > k.maxTri) return [{ r: O("malha pesada demais (" + ka + " triângulos): escultura, pedra ou mobiliário — não classifico"), T: null, pesada: true }];
var ma = {}, na; for (na in (ia || {})) ma[na] = ia[na]; ma.dicas = I(ha);
var oa = ha.partes && ha.partes.length ? ha.partes : [ka], pa = 0;
if (oa.length > 1) {
var qa = x(ja);
if (qa.length === 1) {
var ra = Q(ja, ma);
if (ra.classe) return [{ r: ra, T: ja }];
}
}
oa.forEach(function (sa) {
var ta = ja.subarray(pa * 9, sa * 9); pa = sa;
if (!ta.length) return;
var ua = Q(ta, ma);
if (!ua.classe && !ua.motivoDefinitivo && (ta.length / 9) >= 24) {
var va = x(ta);
if (va.length > 1 && va.length <= 300) {
var wa = va.map(function (xa) { return { r: Q(xa, ma), T: xa }; });
if (wa.some(function (xa) { return xa.r.classe; })) { wa.forEach(function (xa) { la.push(xa); }); return; }
} else if (va.length > 300) { la.push({ r: O("malha orgânica (" + va.length + " pedaços soltos)"), T: ta }); return; }
}
la.push({ r: ua, T: ta });
});
return la;
}
function S(ha) {
ha = ha || {};
return { opts: ha, pecas: [], elementos: [], arquivoDica: String(ha.arquivo || ""), t0: Date.now() };
}
function T(ha, ia) {
var ja = R(ia, { arquivo: ha.arquivoDica }), ka = [], la = 0;
ja.forEach(function (ma) {
var na = ma.r.m ? ma.r.m.area : (ma.T ? U(ma.T) : 0);
la += na;
var oa = { i: ha.pecas.length, uid: ia.uid, r: ma.r, T: ma.T, area: na, dic: I(ia), nomeEl: ia.nome || "", camada: ia.camada || "" };
ha.pecas.push(oa); ka.push(oa.i);
});
ha.elementos.push({ uid: ia.uid, id: ia.id, arq: ia.arq != null ? ia.arq : null, nome: ia.nome || "", camada: ia.camada || "", pecas: ka, area: la, nTri: (ia.tris.length / 9) | 0 });
return ja.length;
}
function U(ha) {
var ia = 0;
for (var ja = 0; ja + 8 < ha.length; ja += 9) {
var ka = ha[ja + 3] - ha[ja], la = ha[ja + 4] - ha[ja + 1], ma = ha[ja + 5] - ha[ja + 2], na = ha[ja + 6] - ha[ja], oa = ha[ja + 7] - ha[ja + 1], pa = ha[ja + 8] - ha[ja + 2];
var qa = la * pa - ma * oa, ra = ma * na - ka * pa, sa = ka * oa - la * na; ia += Math.sqrt(qa * qa + ra * ra + sa * sa) / 2;
}
return ia;
}
function V(ha, ia) { var ja = Math.abs(ha - ia) % Math.PI; return Math.min(ja, Math.PI - ja); }
function W(ha, ia) { for (var ja = 0; ja + 2 < ha.length; ja += 3) ia(ha[ja], ha[ja + 1], ha[ja + 2]); }
function X(ha) {
var ia = [];
ha.forEach(function (ka) {
var la = ka.r.placa, ma = ka.r.m, na = [(ma.mn[0] + ma.mx[0]) / 2, (ma.mn[1] + ma.mx[1]) / 2, (ma.mn[2] + ma.mx[2]) / 2], oa = null;
for (var pa = 0; pa < ia.length && !oa; pa++) {
var qa = ia[pa], ra = Math.acos(Math.min(1, Math.max(-1, qa.n[0] * la.n[0] + qa.n[1] * la.n[1] + qa.n[2] * la.n[2]))) * 180 / Math.PI;
var sa = Math.abs(qa.n[0] * na[0] + qa.n[1] * na[1] + qa.n[2] * na[2] - qa.off / qa.peso);
var ta = Math.max(ka.r.m.mn[0] - qa.mx[0], qa.mn[0] - ka.r.m.mx[0], ka.r.m.mn[2] - qa.mx[2], qa.mn[2] - ka.r.m.mx[2]);
if (ra <= 2.5 && sa <= 0.3 && ta <= 0.6) oa = qa;
}
if (!oa) { oa = { n: la.n.slice(), nSoma: [0, 0, 0], off: 0, peso: 0, mn: [Infinity, 0, Infinity], mx: [-Infinity, 0, -Infinity], membros: [] }; ia.push(oa); }
oa.membros.push(ka);
var ua = la.area || 1;
oa.nSoma[0] += la.n[0] * ua; oa.nSoma[1] += la.n[1] * ua; oa.nSoma[2] += la.n[2] * ua;
var va = Math.sqrt(oa.nSoma[0] * oa.nSoma[0] + oa.nSoma[1] * oa.nSoma[1] + oa.nSoma[2] * oa.nSoma[2]);
oa.n = [oa.nSoma[0] / va, oa.nSoma[1] / va, oa.nSoma[2] / va];
oa.off += (oa.n[0] * na[0] + oa.n[1] * na[1] + oa.n[2] * na[2]) * ua; oa.peso += ua;
oa.mn[0] = Math.min(oa.mn[0], ma.mn[0]); oa.mn[2] = Math.min(oa.mn[2], ma.mn[2]); oa.mx[0] = Math.max(oa.mx[0], ma.mx[0]); oa.mx[2] = Math.max(oa.mx[2], ma.mx[2]);
});
var ja = [];
ia.forEach(function (ka) {
var la = ka.n, ma = la[1]; if (ma < 0.5) return;
var na = -la[0] / ma, oa = -la[2] / ma, pa = Math.sqrt(na * na + oa * oa);
if (pa < 0.03) return;
var qa = [na / pa, oa / pa];
var ra = ka.membros.slice().sort(function (Xa, Ya) { return Ya.r.placa.area - Xa.r.placa.area; })[0], sa = ra.r.m.ret;
[[sa.ux, sa.uz], [-sa.uz, sa.ux]].some(function (Xa) {
var Ya = qa[0] * Xa[0] + qa[1] * Xa[1];
if (Math.abs(Ya) >= 0.966) { var Za = Ya >= 0 ? 1 : -1, _a = Za * Xa[0], $a = Za * Xa[1]; pa = na * _a + oa * $a; qa = [_a, $a]; return true; }
return false;
});
if (pa < 0.03) return;
var ta = [-qa[1], qa[0]];
var ua = Infinity, va = -Infinity, wa = Infinity, xa = -Infinity, ya = Infinity, za = -Infinity, Aa = [];
ka.membros.forEach(function (Xa) {
var Ya = [];
W(Xa.T, function (Za, _a, $a) {
var ab = Za * ta[0] + $a * ta[1], bb = Za * qa[0] + $a * qa[1], cb = Za * la[0] + _a * la[1] + $a * la[2];
if (ab < ua) ua = ab; if (ab > va) va = ab; if (bb < wa) wa = bb; if (bb > xa) xa = bb; if (cb < ya) ya = cb; if (cb > za) za = cb;
Ya.push([ab, bb]);
});
Aa.push(m(Ya));
});
var Ba = (va - ua) * (xa - wa);
if (!(Ba > 4) || (va - ua) < 1 || (xa - wa) < 1) return;
var Ca = Math.max(0.25, Math.sqrt(Ba) / 60), Da = Math.max(1, Math.round((va - ua) / Ca)), Ea = Math.max(1, Math.round((xa - wa) / Ca)), Fa = 0, Ga = 0;
for (var Ha = 0; Ha < Da; Ha++) for (var Ia = 0; Ia < Ea; Ia++) {
var Ja = ua + (Ha + 0.5) * (va - ua) / Da, Ka = wa + (Ia + 0.5) * (xa - wa) / Ea; Ga++;
for (var La = 0; La < Aa.length; La++) if (Y(Aa[La], Ja, Ka)) { Fa++; break; }
}
var Ma = Ga ? Fa / Ga : 0;
function Na(Xa, Ya) { return [Xa * ta[0] + Ya * qa[0], Xa * ta[1] + Ya * qa[1]]; }
var Oa = Na(ua, wa), Pa = Na(va, wa), Qa = Na(va, xa), Ra = Na(ua, xa);
var Sa = (Pa[0] - Oa[0]) * (Qa[1] - Pa[1]) - (Pa[1] - Oa[1]) * (Qa[0] - Pa[0]);
if (Sa < 0) { var Ta = Oa; Oa = Pa; Pa = Ta; Ta = Qa; Qa = Ra; Ra = Ta; }
var Ua = (Oa[0] + Pa[0]) / 2, Va = (Oa[1] + Pa[1]) / 2, Wa = (ya - la[0] * Ua - la[2] * Va) / ma;
ja.push({ membros: ka.membros, n: la, grau: Math.atan(pa) * 180 / Math.PI, inclinacao: pa * 100, contorno: [Oa, Pa, Qa, Ra], deslocBase: Wa,
espessura: Math.min(0.2, Math.max(0.01, (za - ya))), cobertura: Ma, area: Ba, largura: va - ua, caimento: xa - wa, cumeeiraY: Wa + (xa - wa) * pa });
});
return ja;
}
function Y(ha, ia, ja) {
if (ha.length < 3) return false;
for (var ka = 0; ka < ha.length; ka++) { var la = ha[ka], ma = ha[(ka + 1) % ha.length]; if ((ma[0] - la[0]) * (ja - la[1]) - (ma[1] - la[1]) * (ia - la[0]) < -1e-9) return false; }
return true;
}
function Z(ha) {
var ia = ha.opts || {}, ja = [], ka = 0, la = ha.pecas;
function ma(za, Aa, Ba, Ca, Da) { var Ea = { id: za.slice(0, 3) + (++ka), classe: za, conf: Aa, motivo: Ba, uids: Ca, dados: Da, aplicavel: Aa !== "baixa", pecas: [] }; ja.push(Ea); return Ea; }
var na = J(ha.arquivoDica);
function oa(za, Aa, Ba) {
var Ca = ia.materiais && ia.materiais[Ba];
if (Ca) return { v: Ca, fonte: "escolha sua" };
var Da = J(za.dic.texto);
if (Da) return { v: Da, fonte: "nome/camada" };
if (Aa === "I" || Aa === "tubo-ret" || Aa === "tubo-circ") return { v: "aco", fonte: "perfil de aço" };
if (na) return { v: na, fonte: "nome do arquivo" };
return { v: "concreto", fonte: "padrão (confira)" };
}
var pa = [], qa = [], ra = [];
la.forEach(function (za) {
var Aa = za.r; if (!Aa || !Aa.classe) return;
var Ba = Aa.geo, Ca = null;
if (Aa.classe === "parede") {
Ca = ma("parede", Aa.conf, Aa.motivo, [za.uid], { cx: Ba.cx, cz: Ba.cz, rotY: Ba.rotY, ux: Ba.ux, uz: Ba.uz, comprimento: Aa.dims.p, espessura: Aa.dims.q, altura: Aa.dims.h, base: Ba.y0, vaos: Aa.vaos || [] });
pa.push(Ca);
} else if (Aa.classe === "laje") {
var Da = { espessura: Aa.dims.h, topo: Ba.y1 };
if (Aa.forma === "retangulo") {
var Ea = Aa.dims.p / 2, Fa = Aa.dims.q / 2, Ga = -Ba.uz, Ha = Ba.ux;
Da.contorno = [[-Ea, -Fa], [Ea, -Fa], [Ea, Fa], [-Ea, Fa]].map(function (Va) { return [c(Ba.cx + Va[0] * Ba.ux + Va[1] * Ga), c(Ba.cz + Va[0] * Ba.uz + Va[1] * Ha)]; });
Da.furos = [];
} else { Da.contorno = Aa.contorno.map(function (Va) { return [c(Va[0]), c(Va[1])]; }); Da.furos = (Aa.furos || []).map(function (Va) { return Va.map(function (Wa) { return [c(Wa[0]), c(Wa[1])]; }); }); }
Ca = ma("laje", Aa.conf, Aa.motivo, [za.uid], Da);
} else if (Aa.classe === "pilar" || Aa.classe === "viga") {
var Ia = null, Ja = "", Ka = null, La = Aa.secaoLida, Ma = Aa.dims, Na;
if (Aa.forma === "ret" && Aa.secao) {
Ia = { forma: "ret", b: c(Aa.secao.b), h: c(Aa.secao.h) };
} else if (La && (La.forma === "I" || La.forma === "tubo-ret" || La.forma === "tubo-circ")) {
Ka = G(La);
Ia = Ka ? Ka.perfil : (La.forma === "I" ? { forma: "I", d: c(La.d), bf: c(La.bf), tw: c(La.tw), tf: c(La.tf) }
: La.forma === "tubo-ret" ? { forma: "tubo-ret", b: c(La.b), h: c(La.h), t: c(La.t) } : { forma: "tubo-circ", D: c(La.D), t: c(La.t) });
} else if (La && La.forma === "circ") Ia = { forma: "circ", d: c(La.d) };
else if (La && La.forma === "ret") Ia = { forma: "ret", b: c(La.b), h: c(La.h) };
if (!Ia) { Aa.conf = "baixa"; }
Na = oa(za, Ia && Ia.forma, Aa.classe);
var Oa = Ka ? Ka.nome : (La ? fa(La) : fa(Aa.secao));
if (Aa.classe === "pilar") {
var Pa = Ba.ux != null ? Math.atan2(-Ba.uz, Ba.ux) : 0, Qa = La && La.forma === "I" ? La : null, Ra = Ba.y1 - Ba.y0;
if (Qa && Qa.flange === "t") Pa = Math.atan2(-Ba.ux, -Ba.uz);
if (Ia && Ia.forma === "tubo-ret" && La && La.b < La.h) { }
Ca = ma("pilar", Ia ? Aa.conf : "baixa", Aa.motivo + (Ka ? " = " + Ka.nome + " do catálogo" : (La && La.forma !== "ret" && La.forma !== "circ" ? " (fora do catálogo: seção medida)" : "")),
[za.uid], { x: c(Ba.cx), z: c(Ba.cz), rotY: c(Pa), base: c(Ba.y0), altura: c(Ra), perfil: Ia, perfilRotulo: Oa, material: Na.v, materialFonte: Na.fonte });
} else {
var Sa = Ma.p, Ta = Ba.ux, Ua = Ba.uz;
Ca = ma("viga", Ia ? Aa.conf : "baixa", Aa.motivo + (Ka ? " = " + Ka.nome + " do catálogo" : ""), [za.uid],
{ p1: [c(Ba.cx - Ta * Sa / 2), c(Ba.cz - Ua * Sa / 2)], p2: [c(Ba.cx + Ta * Sa / 2), c(Ba.cz + Ua * Sa / 2)], topo: c(Ba.y1), comprimento: c(Sa), perfil: Ia, perfilRotulo: Oa, material: Na.v, materialFonte: Na.fonte });
}
} else if (Aa.classe === "esquadria") {
qa.push({ p: za, r: Aa });
} else if (Aa.classe === "agua") {
ra.push({ p: za, r: Aa, T: za.T });
}
if (Ca) { Ca.pecas.push(za.i); za.item = Ca; }
});
function sa(za, Aa, Ba) { return (Aa - za.dados.cx) * za.dados.ux + (Ba - za.dados.cz) * za.dados.uz; }
function ta(za, Aa, Ba) { return (Aa - za.dados.cx) * (-za.dados.uz) + (Ba - za.dados.cz) * za.dados.ux; }
var ua = [];
pa.forEach(function (za) {
za.dados.vaos.forEach(function (Aa) {
var Ba = Math.abs(Aa.y0 - za.dados.base) < 0.05 && (Aa.y1 - Aa.y0) >= 1.8 ? "porta" : "janela";
var Ca = ma(Ba, za.conf === "alta" ? "media" : za.conf, "vão de " + e(Aa.x1 - Aa.x0) + " × " + e(Aa.y1 - Aa.y0) + " m na face da parede (" + (Ba === "porta" ? "desce até a base" : "peitoril de " + e(Aa.y0 - za.dados.base) + " m") + ")",
za.uids, { host: za.id, t: c((Aa.x0 + Aa.x1) / 2), largura: c(Aa.x1 - Aa.x0), altura: c(Aa.y1 - Aa.y0), peitoril: c(Math.max(0, Aa.y0 - za.dados.base)), fonte: "vão" });
ua.push(Ca);
});
});
qa.forEach(function (za) {
var Aa = za.r.esq, Ba = null;
pa.forEach(function (Ia) {
if (Ba) return;
var Ja = sa(Ia, Aa.cx, Aa.cz), Ka = ta(Ia, Aa.cx, Aa.cz), La = Ia.dados;
if (Math.abs(Ja) <= La.comprimento / 2 + 0.05 && Math.abs(Ka) <= La.espessura / 2 + 0.08 && V(Aa.rotY, La.rotY) <= 0.14 && Aa.y0 >= La.base - 0.1 && Aa.y0 + Aa.altura <= La.base + La.altura + 0.1) Ba = { w: Ia, t: Ja };
});
if (!Ba) {
var Ca = ma(Aa.dica === "porta" ? "porta" : "janela", "baixa", za.r.motivo + " — sem parede por perto para hospedar (fica genérico)", [za.p.uid], { host: null, largura: c(Aa.largura), altura: c(Aa.altura), fonte: "painel" });
za.p.item = Ca; Ca.pecas.push(za.p.i); return;
}
var Da = Ba.w.dados, Ea = Da.vaos.filter(function (Ia) { var Ja = (Ia.x0 + Ia.x1) / 2; return Math.abs(Ja - Ba.t) < Math.max(0.15, (Ia.x1 - Ia.x0) / 2); })[0];
if (Ea) {
var Fa = ua.filter(function (Ia) { return Ia.dados.host === Ba.w.id && Math.abs(Ia.dados.t - c((Ea.x0 + Ea.x1) / 2)) < 0.01; })[0];
if (Fa) { Fa.conf = "alta"; Fa.aplicavel = true; Fa.uids = Fa.uids.concat([za.p.uid]); Fa.pecas.push(za.p.i); za.p.item = Fa; Fa.motivo += "; confirmado pela peça de esquadria dentro dele"; }
return;
}
var Ga = Aa.dica === "janela" ? "janela" : (Math.abs(Aa.y0 - Da.base) < 0.05 && Aa.altura >= 1.8 ? "porta" : (Aa.dica === "porta" ? "porta" : "janela"));
var Ha = ma(Ga, "media", "painel de " + e(Aa.largura) + " × " + e(Aa.altura) + " m dentro da parede " + Ba.w.id + " (a parede está inteira: o vão é aberto por ele)", [za.p.uid], { host: Ba.w.id, t: c(Ba.t), largura: c(Aa.largura), altura: c(Aa.altura), peitoril: c(Math.max(0, Aa.y0 - Da.base)), fonte: "painel" });
Ha.pecas.push(za.p.i); za.p.item = Ha; ua.push(Ha);
});
var va = X(ra);
va.forEach(function (za) {
var Aa = za.cobertura >= 0.7 && za.largura >= 2 && za.caimento >= 2 && za.largura * za.caimento >= 9;
var Ba = ma("telhado", Aa ? "media" : "baixa", (za.membros.length) + " placa(s) inclinada(s) " + e(za.grau, 1) + "° (" + e(za.inclinacao, 1) + " %), " + e(za.largura) + " × " + e(za.caimento) + " m em planta, " + e(za.cobertura * 100, 0) + " % do retângulo coberto" + (Aa ? "" : " (pequeno ou incompleto demais para ser um telhado inteiro — uma telha solta não vira telhado)"),
za.membros.map(function (Ca) { return Ca.p.uid; }), { contorno: za.contorno.map(function (Ca) { return [c(Ca[0]), c(Ca[1])]; }), inclinacao: c(za.inclinacao), deslocBase: c(za.deslocBase), espessura: c(za.espessura), grau: c(za.grau), cumeeiraY: c(za.cumeeiraY) });
za.membros.forEach(function (Ca) { Ca.p.item = Ba; Ba.pecas.push(Ca.p.i); });
});
ja.forEach(function (za) {
if (!za.aplicavel || za.classe === "porta" || za.classe === "janela") return;
var Aa = da(za, ia);
if (Aa.erro) { za.aplicavel = false; za.bloqueio = Aa.erro; }
});
var wa = {}; ja.forEach(function (za) { wa[za.id] = za; });
ja.forEach(function (za) {
if (!za.aplicavel || (za.classe !== "porta" && za.classe !== "janela")) return;
var Aa = za.dados.host ? wa[za.dados.host] : null;
if (!Aa || !Aa.aplicavel) { za.aplicavel = false; za.bloqueio = "a parede que a hospeda não pode ser criada"; return; }
var Ba = da(za, ia);
if (Ba.erro) { za.aplicavel = false; za.bloqueio = Ba.erro; }
});
var xa = ha.elementos.map(function (za) {
var Aa = 0, Ba = 0, Ca = 0, Da = [];
za.pecas.forEach(function (Fa) {
var Ga = la[Fa], Ha = Ga.area; Ba += Ha;
if (Ga.item && Ga.item.aplicavel) { Aa += Ha; Ca++; } else Da.push(Ga.r && Ga.r.motivo ? Ga.r.motivo : "sem equivalente");
});
var Ea = Ba > 0 ? Aa / Ba : 0;
return { uid: za.uid, id: za.id, arq: za.arq, nome: za.nome, nPecas: za.pecas.length, nConv: Ca, fracao: Ea, converte: Ca > 0 && Ea >= 0.95, motivoNao: Ca > 0 && Ea < 0.95 ? "só " + e(Ea * 100, 0) + " % da geometria foi reconhecida — o original fica" : (Ca === 0 ? (Da[0] || "sem equivalente") : "") };
});
var ya = {}; xa.forEach(function (za) { ya[za.uid] = za; });
ja.forEach(function (za) {
if (!za.aplicavel) return;
var Aa = za.uids.some(function (Ba) { return ya[Ba] && ya[Ba].converte; });
if (!Aa) { za.aplicavel = false; za.bloqueio = "o elemento original tem outras partes que não consegui converter"; }
});
return _(ha, ja, xa);
}
function _(ha, ia, ja) {
var ka = {}, la = ["parede", "porta", "janela", "laje", "pilar", "viga", "telhado"];
la.forEach(function (pa) { ka[pa] = { n: 0, alta: 0, media: 0, baixa: 0, aplicaveis: 0 }; });
ia.forEach(function (pa) { var qa = ka[pa.classe]; if (!qa) return; qa.n++; qa[pa.conf]++; if (pa.aplicavel) qa.aplicaveis++; });
var ma = { total: ja.length, convertem: 0, parciais: 0, ficam: 0 };
ja.forEach(function (pa) { if (pa.converte) ma.convertem++; else if (pa.nConv > 0) ma.parciais++; else ma.ficam++; });
var na = {}, oa = {};
ha.pecas.forEach(function (pa) {
if (!(pa.r && !pa.r.classe && pa.r.motivo)) return;
var qa = pa.r.motivo.replace(/[0-9]+([,.][0-9]+)?/g, "#"); na[qa] = (na[qa] || 0) + 1;
var ra = oa[qa] || (oa[qa] = []);
if (ra.length < 3000 && ra.indexOf(pa.uid) < 0) ra.push(pa.uid);
});
return { itens: ia, elementos: ja, porClasse: ka, resumoElementos: ma, motivosGenericos: na, motivosUids: oa, ms: Date.now() - ha.t0, nPecas: ha.pecas.length, ORDEM: la };
}
var $ = { famId: "ra-porta-giro", tipoId: "p80", batente: 0.05 }, aa = { famId: "ra-janela-correr", tipoId: "j1210" };
function ba(ha) {
if (!ha || ha.length !== 4) return null;
var ia = ha.map(function (pa) { return pa[0]; }), ja = ha.map(function (pa) { return pa[1]; }), ka = Math.min.apply(null, ia), la = Math.max.apply(null, ia), ma = Math.min.apply(null, ja), na = Math.max.apply(null, ja);
var oa = ha.every(function (pa) { return (Math.abs(pa[0] - ka) < 0.004 || Math.abs(pa[0] - la) < 0.004) && (Math.abs(pa[1] - ma) < 0.004 || Math.abs(pa[1] - na) < 0.004); });
return oa ? { x0: ka, x1: la, z0: ma, z1: na } : null;
}
function ca(ha, ia) {
var ja = ia && ia.materiais && ia.materiais[ha.classe], ka = ha.dados.perfil && ha.dados.perfil.forma;
if (ja && (ka === "ret" || (ka === "circ" && ja !== "aco"))) return ja;
return ha.dados.material;
}
function da(ha, ia) {
var ja = h(), ka = i(), la = ha.dados, ma = null;
if (!ja || !ka) return { erro: "o motor do editor (js/bimedit.js, js/bimarq.js) não carregou" };
if (ha.classe === "parede") {
var na = la.comprimento / 2;
ma = ja.parede({ x: la.cx - la.ux * na, z: la.cz - la.uz * na }, { x: la.cx + la.ux * na, z: la.cz + la.uz * na }, la.espessura, la.altura, la.base);
if (!ma) return { erro: "a parede não cabe nas medidas do editor" };
ka.marcarParede(ma, { unir: !ia || ia.unir !== false, anexarTopo: false });
return { caixa: ka.paraOp(ma) };
}
if (ha.classe === "laje") {
if (la.espessura >= 0.03) {
ma = ka.lajeContorno(la.contorno, { topo: la.topo, espessura: la.espessura, furos: la.furos });
if (!ma) return { erro: "o contorno não virou laje (cruza a si mesmo ou espessura fora de 3 cm a 1 m)" };
return { caixa: ka.paraOp(ma) };
}
var oa = !la.furos.length ? ba(la.contorno) : null;
if (!oa) return { erro: "espessura de " + e(la.espessura * 100, 1) + " cm: o editor só cria laje por contorno a partir de 3 cm (e a laje fina só existe com lados paralelos aos eixos)" };
ma = ja.laje({ x: oa.x0, z: oa.z0 }, { x: oa.x1, z: oa.z1 }, la.espessura, la.topo);
if (!ma) return { erro: "a placa fina não cabe nas medidas do editor" };
return { caixa: ma };
}
if (ha.classe === "pilar") {
ma = ka.pilarPerfil([la.x, la.z], { perfil: la.perfil, material: ca(ha, ia), base: la.base, altura: la.altura, rotY: la.rotY });
return ma ? { caixa: ka.paraOp(ma) } : { erro: "a seção ou a altura do pilar fogem das medidas do editor" };
}
if (ha.classe === "viga") {
ma = ka.vigaPerfil(la.p1, la.p2, { perfil: la.perfil, material: ca(ha, ia), topo: la.topo });
return ma ? { caixa: ka.paraOp(ma) } : { erro: "a seção ou o comprimento da viga fogem das medidas do editor" };
}
if (ha.classe === "porta" || ha.classe === "janela") {
var pa = ha.classe === "porta" ? c(la.largura - 2 * $.batente) : c(la.largura), qa = ha.classe === "porta" ? c(la.altura - $.batente) : c(la.altura);
if (!(pa >= 0.25) || !(qa >= 0.3)) return { erro: "vão pequeno demais para a família (" + e(la.largura) + " × " + e(la.altura) + " m)" };
return { larg: pa, alt: qa };
}
if (ha.classe === "telhado") {
return { op: { op: "telhado", contorno: la.contorno.map(function (ra, sa) { var ta = { x: ra[0], z: ra[1] }; if (sa > 0) ta.d = false; return ta; }),
inclinacao: la.inclinacao, beiral: 0, base: 0, deslocBase: la.deslocBase,
tipoTelhado: { id: "ifc-conv", rotulo: "Telhado (do IFC)", camadas: [{ rotulo: "Telhamento", material: "Telha", e: la.espessura }], espessura: la.espessura } } };
}
return { erro: "classe desconhecida" };
}
function ea(ha, ia) {
ia = ia || {};
var ja = h(), ka = i(), la = [], ma = [], na = {}, oa = 0;
if (!ja || !ka) return { ops: [], lote: null, criadas: {}, ocultados: 0, recusadas: [{ item: null, motivo: "o motor do editor (js/bimedit.js, js/bimarq.js) não carregou" }] };
var pa = typeof ia.novoId === "function" ? ia.novoId : function (Ca) { return (Ca || "cv") + "x" + (++oa); };
function qa(Ca) { return Ca.aplicavel && (!ia.aceitar || ia.aceitar[Ca.classe] !== false); }
var ra = {}; ha.itens.forEach(function (Ca) { ra[Ca.id] = Ca; });
var sa = {}; ha.elementos.forEach(function (Ca) { sa[Ca.uid] = !!Ca.converte; });
var ta = {}, ua = true, va = 0;
function wa(Ca) { return ha.itens.filter(function (Da) { return Da.aplicavel && Da.uids.indexOf(Ca) >= 0; }); }
while (ua && va++ < 30) {
ua = false;
ha.itens.forEach(function (Ca) {
var Da = qa(Ca) && Ca.uids.every(function (Ea) { return sa[Ea]; });
if (Da && (Ca.classe === "porta" || Ca.classe === "janela") && Ca.dados.host) Da = !!ta[Ca.dados.host];
if (ta[Ca.id] !== Da) { ta[Ca.id] = Da; ua = true; }
});
ha.elementos.forEach(function (Ca) {
if (!sa[Ca.uid]) return;
var Da = wa(Ca.uid);
if (!Da.length || Da.some(function (Ea) { return !ta[Ea.id]; })) { sa[Ca.uid] = false; ua = true; }
});
}
var xa = {};
function ya(Ca) { na[Ca] = (na[Ca] || 0) + 1; }
var za = {};
["parede", "porta", "janela", "laje", "pilar", "viga", "telhado"].forEach(function (Ca) {
ha.itens.forEach(function (Da) {
if (Da.classe !== Ca || !ta[Da.id]) return;
var Ea = da(Da, ia);
if (Ea.erro) { ma.push({ item: Da.id, classe: Da.classe, motivo: Ea.erro }); return; }
if (Ca === "porta" || Ca === "janela") {
var Fa = xa[Da.dados.host]; if (!Fa) { ma.push({ item: Da.id, classe: Ca, motivo: "a parede que a hospeda não foi criada" }); return; }
var Ga = Ca === "porta" ? $ : aa, Ha = pa("fa"), Ia = Ca + "|" + Ea.larg + "|" + Ea.alt, Ja = za[Ia], Ka = {};
if (Ca === "janela") Ka.Peitoril = c(Da.dados.peitoril);
la.push({ op: "familia", id: Ha, famId: Ga.famId, tipoId: Ga.tipoId, inst: Ka, host: { id: Fa, t: c(Da.dados.t) } });
if (!Ja) {
Ja = "ifc-" + Ca.slice(0, 1) + "-" + String(Ea.larg).replace(".", "_") + "x" + String(Ea.alt).replace(".", "_"); za[Ia] = Ja;
var La = {}; La["fam:Largura"] = Ea.larg; La["fam:Altura"] = Ea.alt;
la.push({ op: "ajustarTipo", categoria: Ca, tipoId: Ja, nome: e(Da.dados.largura) + " × " + e(Da.dados.altura) + " (do IFC)", valores: La, ids: [Ha] });
} else la.push({ op: "ajustarTipo", categoria: Ca, tipoId: Ja, ids: [Ha] });
xa[Da.id] = Ha; ya(Ca); return;
}
if (Ca === "telhado") { var Ma = Ea.op; Ma.id = pa("te"); xa[Da.id] = Ma.id; la.push(Ma); ya("telhado"); return; }
var Na = pa(Ca === "parede" ? "pa" : Ca === "laje" ? "la" : Ca === "pilar" ? "pi" : "vi");
xa[Da.id] = Na; la.push({ op: "criar", id: Na, caixa: Ea.caixa }); ya(Ca);
});
});
var Aa = 0;
ha.elementos.forEach(function (Ca) {
if (!sa[Ca.uid]) return;
la.push({ op: "apagarIfc", uid: Ca.uid, arq: Ca.arq != null ? Ca.arq : (ia.arq != null ? ia.arq : null), eid: Ca.id });
Aa++;
});
var Ba = la.length ? { op: "lote", id: pa("lcv"), origem: "ifc-converter", pedido: "Converter IFC em elementos editáveis", ops: la } : null;
return { ops: la, lote: Ba, criadas: na, ocultados: Aa, recusadas: ma };
}
function fa(ha) {
if (!ha) return "";
if (ha.forma === "ret") return e(ha.b * 100, 1) + " × " + e(ha.h * 100, 1) + " cm";
if (ha.forma === "circ") return "Ø " + e(ha.d * 100, 1) + " cm";
if (ha.forma === "tubo-ret") return "tubo " + e(ha.b * 1000, 0) + " × " + e(ha.h * 1000, 0) + " × " + e(ha.t * 1000, 1) + " mm";
if (ha.forma === "tubo-circ") return "tubo Ø " + e(ha.D * 1000, 0) + " × " + e(ha.t * 1000, 1) + " mm";
if (ha.forma === "I") return "I " + e(ha.d * 1000, 0) + " × " + e(ha.bf * 1000, 0) + " (tw " + e(ha.tw * 1000, 1) + ", tf " + e(ha.tf * 1000, 1) + ") mm";
return String(ha.forma);
}
a.BimIfcConv = a.BimIfcConv || {};
var ga = a.BimIfcConv;
ga.classificarSolido = Q; ga.classificarElemento = R;
ga.iniciar = S; ga.acrescentar = T; ga.fechar = Z; ga.gerarOps = ea; ga.fitTelhados = X;
ga._sec = { faceDaParede: L, secaoDe: z, reconhecerSecao: C, casarCatalogo: G, contornoLaje: K, rotuloSecao: fa };
ga._dicas = { dicasDe: I, materialProvavel: J };
ga._geo = { casco: m, retanguloMinimo: o, lacosDeTris: r, contornoComFuros: u, areaPoli: n, simplificar: s, medir: v, coberturaCaixa: w, dentroPoli: t, componentes: x, placa: y };
ga.LIM = k;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
