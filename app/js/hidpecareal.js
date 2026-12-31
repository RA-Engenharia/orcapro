/*RA:cc974a97a796447ac39dc425c1c563a0:b376c7e6ea5b803cd79d92cb653aaea9*/
(function (a) {
"use strict";
var b = {
pxMm: 7,
pxMax: 2600,
vinco: 0.80,
folgaZ: 0.0022,
solda: 1e5,
tons: [0.66, 0.72, 0.78, 0.84, 0.90, 0.95, 1.0, 1.05, 1.10, 1.16, 1.23, 1.31], tomBase: 6,
luz: [-0.50, 0.62, 0.60], ambiente: 0.34,
areaMin: 10,
dp: 0.75,
traco: { silhueta: 0.16, vinco: 0.07, corte: 0.32 }, corTraco: "#3b4047"
};
function c(ga) { return Array.isArray(ga) ? ga : []; }
function d(ga, ha) { var ia = Number(ga); return ga != null && isFinite(ia) ? ia : ha; }
function e(ga) { return Math.round(ga * 1000) / 1000; }
function f(ga) { if (typeof ga === "number") return [(ga >> 16) & 255, (ga >> 8) & 255, ga & 255]; var ha = /^#?([0-9a-f]{6})$/i.exec(String(ga || "")); var ia = ha ? parseInt(ha[1], 16) : 0xc8ccd1; return [(ia >> 16) & 255, (ia >> 8) & 255, ia & 255]; }
function g(ga) { return "#" + ga.map(function (ha) { var ia = Math.max(0, Math.min(255, Math.round(ha))).toString(16); return ia.length < 2 ? "0" + ia : ia; }).join(""); }
var h = 0.34 + 0.66 * 6.5 / 12;
function i(ga, ha) { var ia = f(ga), ja = b.tons[ha]; return g(ia.map(function (ka) { return ja <= 1 ? ka * ja + (1 - ja) * 18 : ka + (255 - ka) * (ja - 1) * 1.5; })); }
function j(ga, ha) { return ha == null ? ga : b.tomBase + Math.round((ga - b.tomBase) * ha); }
function k(ga, ha) { ha = ha || b.tons.length; var ia = Math.floor((ga - 0.34) / 0.66 * ha); return ia < 0 ? 0 : ia >= ha ? ha - 1 : ia; }
var l = { n: 16, y0: 14, y1: 158 }, m = null;
function n() { if (m) return m; m = a.HidAcabamento || null; if (!m && typeof require === "function") { try { m = require("./hidacabamento.js"); } catch (ga) { m = null; } } return m; }
function o(ga, ha) { var ia = n(), ja = ga.d[0] * ga.d[0] + ga.d[2] * ga.d[2] > 0.04 ? ga.d : ga.v, ka = ia && ia.LUZ[ha]; return ka ? Math.atan2(ja[2], ja[0]) - ka.az * Math.PI / 180 : 0; }
function p(ga) {
var ha = n().tom(ga.luz, ga.papel, 0, 0, 0, 0, 0), ia = (ha[0] + ha[1] + ha[2]) / 3 || 1, ja = [], ka, la;
for (ka = 0; ka < l.n; ka++) { la = l.y0 + (l.y1 - l.y0) * (ka + 0.5) / l.n; ja.push(g([ha[0] * la / ia, ha[1] * la / ia, ha[2] * la / ia])); } return ja;
}
var q = {
"z": { u: [1, 0, 0], v: [0, -1, 0], d: [0, 0, 1] },
"-z": { u: [-1, 0, 0], v: [0, -1, 0], d: [0, 0, -1] },
"x": { u: [0, 0, -1], v: [0, -1, 0], d: [1, 0, 0] },
"-x": { u: [0, 0, 1], v: [0, -1, 0], d: [-1, 0, 0] },
"cima": { u: [1, 0, 0], v: [0, 0, 1], d: [0, 1, 0] }
};
function r(ga) { return ga.base || q[ga.eixo || "z"]; }
function s(ga, ha, ia, ja) { return ga[0] * ha + ga[1] * ia + ga[2] * ja; }
function t(ga, ha) { this.W = ga; this.H = ha; this.z = new Float64Array(ga * ha).fill(-Infinity); this.lab = new Int32Array(ga * ha).fill(-1); }
t.prototype.tri = function (ga, ha, ia, ja, ka, la) {
var ma = this.W, na = this.H, oa = this.z, pa = this.lab, qa = this.suave;
var ra = Math.max(0, Math.floor(Math.min(ga[0], ha[0], ia[0]) - 0.5)), sa = Math.min(ma - 1, Math.ceil(Math.max(ga[0], ha[0], ia[0]) - 0.5));
var ta = Math.max(0, Math.floor(Math.min(ga[1], ha[1], ia[1]) - 0.5)), ua = Math.min(na - 1, Math.ceil(Math.max(ga[1], ha[1], ia[1]) - 0.5));
var va = (ha[0] - ga[0]) * (ia[1] - ga[1]) - (ia[0] - ga[0]) * (ha[1] - ga[1]); if (Math.abs(va) < 1e-12) return;
for (var wa = ta; wa <= ua; wa++) {
var xa = wa + 0.5;
for (var ya = ra; ya <= sa; ya++) {
var za = ya + 0.5, Aa = ((ha[0] - za) * (ia[1] - xa) - (ia[0] - za) * (ha[1] - xa)) / va, Ba = ((ia[0] - za) * (ga[1] - xa) - (ga[0] - za) * (ia[1] - xa)) / va, Ca = 1 - Aa - Ba;
if (Aa < -1e-9 || Ba < -1e-9 || Ca < -1e-9) continue;
var Da = Aa * ga[2] + Ba * ha[2] + Ca * ia[2], Ea = wa * ma + ya;
if (ka) { var Fa = Aa * ga[4] + Ba * ha[4] + Ca * ia[4] - ka[0], Ga = Aa * ga[5] + Ba * ha[5] + Ca * ia[5] - ka[1]; if (Fa * Fa + Ga * Ga < ka[2]) continue; }
if (Da > oa[Ea]) { oa[Ea] = Da; pa[Ea] = (la && Aa * ga[6] + Ba * ha[6] + Ca * ia[6] < la[0] ? la[1] : ja) * 16 + j(k(Aa * ga[3] + Ba * ha[3] + Ca * ia[3], this.nT), qa); }
}
}
};
function u(ga, ha) {
if (ha == null) return ga; var ia = [];
for (var ja = 0; ja < ga.length; ja++) {
var ka = ga[ja], la = ga[(ja + 1) % ga.length], ma = ha - ka[2], na = ha - la[2];
if (ma >= 0) ia.push(ka);
if ((ma > 0 && na < 0) || (ma < 0 && na > 0)) { var oa = ma / (ma - na); ia.push([ka[0] + (la[0] - ka[0]) * oa, ka[1] + (la[1] - ka[1]) * oa, ha, ka[3] + (la[3] - ka[3]) * oa, ka[4] + (la[4] - ka[4]) * oa, ka[5] + (la[5] - ka[5]) * oa, ka[6] + (la[6] - ka[6]) * oa]); }
}
return ia;
}
function v(ga, ha) {
var ia = ga.length; if (ia < 5) return ga;
var ja = 0, ka = 0, la = -1, ma; for (ma = 1; ma < ia; ma++) { var na = Math.abs(ga[ma][0] - ga[0][0]) + Math.abs(ga[ma][1] - ga[0][1]); if (na > la) { la = na; ka = ma; } }
var oa = {}; oa[ja] = 1; oa[ka] = 1;
function pa(qa, ra) {
var sa = [[qa, ra]];
while (sa.length) {
var ta = sa.pop(), ua = ga[ta[0] % ia], va = ga[ta[1] % ia], wa = va[0] - ua[0], xa = va[1] - ua[1], ya = Math.sqrt(wa * wa + xa * xa), za = -1, Aa = -1;
for (var Ba = ta[0] + 1; Ba < ta[1]; Ba++) { var Ca = ga[Ba % ia], Da = ya > 1e-9 ? Math.abs((Ca[0] - ua[0]) * xa - (Ca[1] - ua[1]) * wa) / ya : Math.sqrt((Ca[0] - ua[0]) * (Ca[0] - ua[0]) + (Ca[1] - ua[1]) * (Ca[1] - ua[1])); if (Da > za) { za = Da; Aa = Ba; } }
if (za > ha) { oa[Aa % ia] = 1; sa.push([ta[0], Aa], [Aa, ta[1]]); }
}
}
pa(0, ka); pa(ka, ia);
return ga.filter(function (qa, ra) { return oa[ra]; });
}
function w(ga, ha, ia, ja) {
var ka = {}, la, ma;
function na(ra, sa, ta, ua, va) { if (ra < 0 || (ja && !ja(ra))) return; var wa = ka[ra] || (ka[ra] = {}), xa = ta * (ga + 1) + sa; (wa[xa] = wa[xa] || []).push(va * (ga + 1) + ua); }
for (ma = 0; ma < ha; ma++) for (la = 0; la < ga; la++) {
var oa = ma * ga + la, pa = ia(oa); if (pa < 0) continue;
if (ma === 0 || ia(oa - ga) !== pa) na(pa, la, ma, la + 1, ma);
if (la === ga - 1 || ia(oa + 1) !== pa) na(pa, la + 1, ma, la + 1, ma + 1);
if (ma === ha - 1 || ia(oa + ga) !== pa) na(pa, la + 1, ma + 1, la, ma + 1);
if (la === 0 || ia(oa - 1) !== pa) na(pa, la, ma + 1, la, ma);
}
var qa = {};
Object.keys(ka).forEach(function (ra) {
var sa = ka[ra], ta = [], ua = Object.keys(sa);
ua.forEach(function (va) {
while (sa[va] && sa[va].length) {
var wa = +va, xa = sa[va].pop(), ya = [[wa % (ga + 1), Math.floor(wa / (ga + 1))]], za = wa;
while (xa !== wa) {
ya.push([xa % (ga + 1), Math.floor(xa / (ga + 1))]);
var Aa = sa[xa]; if (!Aa || !Aa.length) break;
var Ba = Aa.length - 1;
if (Aa.length > 1) {
var Ca = (xa % (ga + 1)) - (za % (ga + 1)), Da = Math.floor(xa / (ga + 1)) - Math.floor(za / (ga + 1));
for (var Ea = 0; Ea < Aa.length; Ea++) { var Fa = (Aa[Ea] % (ga + 1)) - (xa % (ga + 1)), Ga = Math.floor(Aa[Ea] / (ga + 1)) - Math.floor(xa / (ga + 1)); if (Ca * Ga - Da * Fa > 0) Ba = Ea; }
}
za = xa; xa = Aa.splice(Ba, 1)[0];
}
var Ha = 0; for (var Ia = 0; Ia < ya.length; Ia++) { var Ja = ya[Ia], Ka = ya[(Ia + 1) % ya.length]; Ha += Ja[0] * Ka[1] - Ka[0] * Ja[1]; }
if (Math.abs(Ha) / 2 >= b.areaMin) ta.push(v(ya, b.dp));
}
});
qa[ra] = ta;
});
return qa;
}
function x(ga, ha) { return ga.map(function (ia) { return "M" + ia.map(function (ja) { return e(ja[0] / ha) + " " + e(ja[1] / ha); }).join("L") + "Z"; }).join(""); }
function y(ga, ha, ia, ja, ka) {
var la = [], ma, na;
for (ma = 0; ma < ja.length; ma += 3) {
var oa = [ja[ma], ja[ma + 1], ja[ma + 2]], pa = [];
for (na = 0; na < 3; na++) {
var qa = oa[na], ra = oa[(na + 1) % 3], sa = ia[qa] - ka, ta = ia[ra] - ka;
if (sa === 0) sa = 1e-9; if (ta === 0) ta = 1e-9;
if ((sa < 0) !== (ta < 0)) { var ua = sa / (sa - ta); pa.push([ga[qa] + (ga[ra] - ga[qa]) * ua, ha[qa] + (ha[ra] - ha[qa]) * ua, sa < 0]); }
}
if (pa.length === 2) la.push(pa[0][2] ? [pa[0], pa[1]] : [pa[1], pa[0]]);
}
return la;
}
function z(ga, ha, ia) { var ja = 0; for (var ka = 0; ka < ga.length; ka++) { var la = ga[ka][0], ma = ga[ka][1]; if ((la[1] <= ia) !== (ma[1] <= ia)) { var na = la[0] + (ia - la[1]) / (ma[1] - la[1]) * (ma[0] - la[0]); if (na > ha) ja += ma[1] > la[1] ? 1 : -1; } } return ja; }
function A(ga, ha, ia) {
var ja = new Uint8Array(ha * ia), ka, la;
for (ka = 0; ka < ia; ka++) {
var ma = ka + 0.5, na = [];
for (la = 0; la < ga.length; la++) { var oa = ga[la][0], pa = ga[la][1]; if ((oa[1] <= ma) !== (pa[1] <= ma)) na.push([oa[0] + (ma - oa[1]) / (pa[1] - oa[1]) * (pa[0] - oa[0]), pa[1] > oa[1] ? 1 : -1]); }
na.sort(function (ua, va) { return ua[0] - va[0]; });
var qa = 0; for (la = 0; la + 1 < na.length; la++) { qa += na[la][1]; if (qa !== 0) { var ra = Math.max(0, Math.ceil(na[la][0] - 0.5)), sa = Math.min(ha - 1, Math.floor(na[la + 1][0] - 0.5)); for (var ta = ra; ta <= sa; ta++) ja[ka * ha + ta] = 1; } }
}
return ja;
}
function B(ga, ha, ia) {
var ja = 1e6, ka = new Float64Array(ha * ia), la = new Float64Array(ha * ia), ma, na, oa;
for (ma = 0; ma < ga.length; ma++) if (ga[ma]) { ka[ma] = ja; la[ma] = ja; }
function pa(ra, sa, ta, ua, va) {
var wa = sa + ua, xa = ta + va, ya, za; if (wa < 0 || xa < 0 || wa >= ha || xa >= ia) { ya = 0; za = 0; } else { ya = ka[xa * ha + wa]; za = la[xa * ha + wa]; }
ya += Math.abs(ua); za += Math.abs(va); if (ya * ya + za * za < ka[ra] * ka[ra] + la[ra] * la[ra]) { ka[ra] = ya; la[ra] = za; }
}
for (oa = 0; oa < ia; oa++) { for (na = 0; na < ha; na++) { ma = oa * ha + na; if (ga[ma]) { pa(ma, na, oa, -1, 0); pa(ma, na, oa, 0, -1); pa(ma, na, oa, -1, -1); pa(ma, na, oa, 1, -1); } } for (na = ha - 1; na >= 0; na--) { ma = oa * ha + na; if (ga[ma]) pa(ma, na, oa, 1, 0); } }
for (oa = ia - 1; oa >= 0; oa--) { for (na = ha - 1; na >= 0; na--) { ma = oa * ha + na; if (ga[ma]) { pa(ma, na, oa, 1, 0); pa(ma, na, oa, 0, 1); pa(ma, na, oa, 1, 1); pa(ma, na, oa, -1, 1); } } for (na = 0; na < ha; na++) { ma = oa * ha + na; if (ga[ma]) pa(ma, na, oa, -1, 0); } }
var qa = new Float32Array(ha * ia); for (ma = 0; ma < ga.length; ma++) qa[ma] = ga[ma] ? Math.sqrt(ka[ma] * ka[ma] + la[ma] * la[ma]) : 0; return qa;
}
function C(ga, ha) {
var ia = r(ha), ja = ha.k, ka = ia.v[1] === 0, la = ha.janela, ma = ha.px || b.pxMm, na = ha.corteD != null ? ha.corteD : ha.corte == null ? null : H(ia, ha.corte);
var oa = la.u0, pa = ka ? la.v0 : -la.v1, qa = (la.u1 - la.u0) * ja, ra = (la.v1 - la.v0) * ja;
ma = Math.min(ma, b.pxMax / Math.max(qa, ra));
var sa = Math.max(2, Math.ceil(qa * ma)), ta = Math.max(2, Math.ceil(ra * ma)), ua = ja * ma, va = new t(sa, ta);
var wa = (function (Sa) { var Ta = Math.sqrt(Sa[0] * Sa[0] + Sa[1] * Sa[1] + Sa[2] * Sa[2]); return [Sa[0] / Ta, Sa[1] / Ta, Sa[2] / Ta]; })(b.luz);
var xa = [], ya = {}, za = [], Aa = null;
c(ga).forEach(function (Sa) {
if (!Sa || !Sa.pos || !Sa.idx || !Sa.idx.length) return;
var Ta = Sa.pos.length / 3, Ua = new Float64Array(Ta), Va = new Float64Array(Ta), Wa = new Float64Array(Ta), Xa;
for (Xa = 0; Xa < Ta; Xa++) { var Ya = Sa.pos[Xa * 3], Za = Sa.pos[Xa * 3 + 1], _a = Sa.pos[Xa * 3 + 2]; Ua[Xa] = (s(ia.u, Ya, Za, _a) - oa) * ua; Va[Xa] = (s(ia.v, Ya, Za, _a) - pa) * ua; Wa[Xa] = s(ia.d, Ya, Za, _a); }
var $a = Sa.tinta && n() && n().coefs(Sa.tinta.luz, Sa.tinta.papel) ? Sa.tinta : null, ab = $a ? o(ia, $a.luz) : 0;
var bb = $a ? "tinta:" + $a.luz + "|" + $a.papel : g(f(Sa.cor)), cb = ya[bb]; if (cb == null) { cb = ya[bb] = xa.length; xa.push($a ? p($a) : bb); }
var db = { m: Sa, U: Ua, V: Va, D: Wa, ic: cb, nf: [], sol: Q(Sa.pos) };
for (Xa = 0; Xa < Sa.idx.length; Xa += 3) {
var eb = Sa.idx[Xa], fb = Sa.idx[Xa + 1], gb = Sa.idx[Xa + 2], hb = Ua[fb] - Ua[eb], ib = Va[fb] - Va[eb], jb = (Wa[fb] - Wa[eb]) * ua, kb = Ua[gb] - Ua[eb], lb = Va[gb] - Va[eb], mb = (Wa[gb] - Wa[eb]) * ua;
var nb = ib * mb - jb * lb, ob = jb * kb - hb * mb, pb = hb * lb - ib * kb, qb = Math.sqrt(nb * nb + ob * ob + pb * pb); if (qb < 1e-9) { db.nf.push(null); continue; }
nb /= qb; ob /= qb; pb /= qb; db.nf.push([nb, ob, pb, qb]);
}
if (!Sa.soCorte) {
var rb = {};
var sb = D.test(Sa.material) ? (Aa = Aa || new t(sa, ta)) : va; sb.suave = Sa.suave; sb.nT = $a ? l.n : 0; var tb = null; if (Sa.agua) { var ub = g(f(Sa.agua.cor)), vb = ya[ub]; if (vb == null) { vb = ya[ub] = xa.length; xa.push(ub); } tb = [Sa.agua.y, vb]; }
var wb = Sa.furoCil ? [Sa.furoCil.x, Sa.furoCil.z, Sa.furoCil.r * Sa.furoCil.r] : null;
for (Xa = 0; Xa < Sa.idx.length; Xa += 3) if (db.nf[Xa / 3]) for (var xb = 0; xb < 3; xb++) { var yb = db.sol[Sa.idx[Xa + xb]]; (rb[yb] = rb[yb] || []).push([Xa / 3, G(Ua, Va, Wa, ua, Sa.idx[Xa + xb], Sa.idx[Xa + (xb + 1) % 3], Sa.idx[Xa + (xb + 2) % 3]) * db.nf[Xa / 3][3]]); }
for (Xa = 0; Xa < Sa.idx.length; Xa += 3) {
var zb = db.nf[Xa / 3]; if (!zb || Sa.porCima) continue;
var Ab = zb[2] < 0 ? -1 : 1, Bb = [];
for (xb = 0; xb < 3; xb++) {
var Cb = Sa.idx[Xa + xb], Db = 0, Eb = 0, Fb = 0;
rb[db.sol[Cb]].forEach(function (Qb) { var Rb = db.nf[Qb[0]], Sb = Qb[1]; if (Rb[0] * zb[0] + Rb[1] * zb[1] + Rb[2] * zb[2] >= b.vinco) { Db += Rb[0] * Sb; Eb += Rb[1] * Sb; Fb += Rb[2] * Sb; } });
var Gb = Math.sqrt(Db * Db + Eb * Eb + Fb * Fb) || 1;
var Hb = Sa.esc ? Sa.esc[Cb] || 0 : 0, Ib;
if ($a) {
var Jb = Ab * (Db * ia.u[0] + Eb * ia.v[0] + Fb * ia.d[0]) / Gb, Kb = Ab * (Db * ia.u[1] + Eb * ia.v[1] + Fb * ia.d[1]) / Gb, Lb = Ab * (Db * ia.u[2] + Eb * ia.v[2] + Fb * ia.d[2]) / Gb, Mb = n().tom($a.luz, $a.papel, Jb, Kb, Lb, Hb, ab);
Ib = 0.34 + 0.66 * ((Mb[0] + Mb[1] + Mb[2]) / 3 - l.y0) / (l.y1 - l.y0);
} else if (Sa.tomFixo) Ib = h;
else { Ib = b.ambiente + (1 - b.ambiente) * Math.max(0, Ab * (Db * wa[0] - Eb * wa[1] + Fb * wa[2]) / Gb); if (Sa.contraste != null) Ib = h + (Ib - h) * Sa.contraste; Ib *= 1 - Hb; }
Bb.push([Ua[Cb], Va[Cb], Wa[Cb], Ib, Sa.pos[Cb * 3], Sa.pos[Cb * 3 + 2], Sa.pos[Cb * 3 + 1]]);
}
var Nb = u(Bb, Sa.inteiro ? null : na), Ob = Sa.frente || 0; if (Ob) Nb.forEach(function (Qb) { Qb[2] += Ob; });
for (var Pb = 1; Pb + 1 < Nb.length; Pb++) sb.tri(Nb[0], Nb[Pb], Nb[Pb + 1], cb, wb, tb);
}
}
za.push(db);
});
if (Aa) F(va, Aa, xa);
function Ba(Sa, Ta) { return Array.isArray(xa[Sa]) ? xa[Sa][Ta] : i(xa[Sa], Ta); }
var Ca = [], Da = w(sa, ta, function (Sa) { return va.lab[Sa]; }), Ea = w(sa, ta, function (Sa) { var Ta = va.lab[Sa]; return Ta < 0 ? -1 : Ta >> 4; });
Object.keys(Ea).forEach(function (Sa) { if (Ea[Sa].length) Ca.push({ cor: Ba(+Sa, b.tomBase), d: x(Ea[Sa], ma) }); });
Object.keys(Da).forEach(function (Sa) { var Ta = +Sa & 15; if (Ta === b.tomBase || !Da[Sa].length) return; Ca.push({ cor: Ba(+Sa >> 4, Ta), d: x(Da[Sa], ma) }); });
za.forEach(function (Sa) { if (Sa.m.porCima !== "cheia") return; L(Sa, va, ma).forEach(function (Ta) { Ca.push({ cor: xa[Sa.ic], d: Ta }); }); });
za.forEach(function (Sa) { if (!Sa.m.porCima || Sa.m.porCima === "cheia") return; var Ta = K(Sa, va, ma); if (Ta) Ca.push({ cor: Array.isArray(xa[Sa.ic]) ? xa[Sa.ic][1] : i(xa[Sa.ic], 0), d: Ta }); });
var Fa = []; za.forEach(function (Sa) { if (!Sa.m.soCorte && !Sa.m.semLinha) R(Sa, va, Sa.m.inteiro ? null : na, ma, Fa); });
var Ga = [], Ha = {}, Ia = [];
if (na != null) za.forEach(function (Sa, Ta) {
if (Sa.m.soVista || Sa.m.inteiro) return;
var Ua = y(Sa.U, Sa.V, Sa.D, Sa.m.idx, na); if (!Ua.length) return;
var Va = Sa.m.grupo != null ? "g" + Sa.m.grupo : "m" + Ta; if (!Ha[Va]) { Ha[Va] = { m: Sa.m, seg: [] }; Ia.push(Ha[Va]); }
Ha[Va].seg = Ha[Va].seg.concat(Ua);
});
function Ja(Sa) { return (Sa - oa) * ua; } function Ka(Sa) { return (ka ? Sa - pa : -Sa - pa) * ua; }
Ia.forEach(function (Sa) {
if (Sa.m.casca > 0 || c(Sa.m.furos).length || Sa.m.grupo != null) Ga.push(J(Sa.m, Sa.seg, sa, ta, ua, ma, Ja, Ka));
else { var Ta = I(Sa.m, Sa.seg, ma); if (Ta) Ga.push(Ta); }
});
Ga.sort(function (Sa, Ta) { return (Sa.ordem || 0) - (Ta.ordem || 0); });
var La = 0.5, Ma = Math.ceil(qa / La) + 1, Na = Math.ceil(ra / La) + 1, Oa = new Int32Array((Ma + 1) * (Na + 1));
for (var Pa = 0; Pa < ta; Pa++) for (var Qa = 0; Qa < sa; Qa++) if (va.lab[Pa * sa + Qa] >= 0) Oa[(Math.floor(Pa / ma / La) + 1) * (Ma + 1) + Math.floor(Qa / ma / La) + 1] = 1;
Ga.forEach(function (Sa) { Sa.bordas.forEach(function (Ta) { var Ua = Math.floor(Ta[0] / La), Va = Math.floor(Ta[1] / La); if (Ua >= 0 && Va >= 0 && Ua < Ma && Va < Na) Oa[(Va + 1) * (Ma + 1) + Ua + 1] = 1; }); });
for (Pa = 1; Pa <= Na; Pa++) for (Qa = 1; Qa <= Ma; Qa++) Oa[Pa * (Ma + 1) + Qa] += Oa[(Pa - 1) * (Ma + 1) + Qa] + Oa[Pa * (Ma + 1) + Qa - 1] - Oa[(Pa - 1) * (Ma + 1) + Qa - 1];
function Ra(Sa, Ta, Ua, Va) {
var Wa = Math.max(0, Math.min(Ma, Math.floor(Sa / La))), Xa = Math.max(0, Math.min(Ma, Math.ceil(Ua / La))), Ya = Math.max(0, Math.min(Na, Math.floor(Ta / La))), Za = Math.max(0, Math.min(Na, Math.ceil(Va / La))); if (Xa <= Wa || Za <= Ya) return 0;
return Oa[Za * (Ma + 1) + Xa] - Oa[Ya * (Ma + 1) + Xa] - Oa[Za * (Ma + 1) + Wa] + Oa[Ya * (Ma + 1) + Wa];
}
return { w: qa, h: ra, k: ja, ocupado: Ra, cheios: Ca, linhas: Fa, cortes: Ga, X: function (Sa) { return (Sa - oa) * ja; }, Y: function (Sa) { return (ka ? Sa - pa : -Sa - pa) * ja; } };
}
var D = /policarbonato fum|vidro fosco da arandela|lente cristal/i, E = 0.5;
function F(ga, ha, ia) {
var ja = {}, ka, la = ga.lab.length; function ma(sa, ta) { var ua = f(sa), va = f(ta); return g(ua.map(function (wa, xa) { return wa * (1 - E) + va[xa] * E; })); }
for (ka = 0; ka < la; ka++) {
var na = ga.lab[ka], oa = ha.lab[ka]; if (oa < 0 || ha.z[ka] <= ga.z[ka]) continue;
var pa = na < 0 ? -1 : na >> 4, qa = pa + "|" + (oa >> 4), ra = ia[oa >> 4];
if (ja[qa] == null) { ja[qa] = ia.length; ia.push(pa < 0 ? ma("#ffffff", ra) : Array.isArray(ia[pa]) ? ia[pa].map(function (sa) { return ma(sa, ra); }) : ma(ia[pa], ra)); }
ga.lab[ka] = ja[qa] * 16 + (na < 0 ? oa & 15 : na & 15);
}
}
function G(ga, ha, ia, ja, ka, la, ma) {
var na = ga[la] - ga[ka], oa = ha[la] - ha[ka], pa = (ia[la] - ia[ka]) * ja, qa = ga[ma] - ga[ka], ra = ha[ma] - ha[ka], sa = (ia[ma] - ia[ka]) * ja, ta = Math.sqrt((na * na + oa * oa + pa * pa) * (qa * qa + ra * ra + sa * sa));
return ta > 0 ? Math.acos(Math.max(-1, Math.min(1, (na * qa + oa * ra + pa * sa) / ta))) : 0;
}
function H(ga, ha) { return ha * (ga.d[0] + ga.d[1] + ga.d[2]); }
function I(ga, ha, ia) {
var ja = {}, ka, la = [];
function ma(ua) { return Math.round(ua[0] * 50) + "," + Math.round(ua[1] * 50); }
ha.forEach(function (ua, va) { var wa = ma(ua[0]); if (wa === ma(ua[1])) return; (ja[wa] = ja[wa] || []).push(va); });
var na = {};
for (ka = 0; ka < ha.length; ka++) {
if (na[ka] || ma(ha[ka][0]) === ma(ha[ka][1])) continue;
var oa = [], pa = ka, qa = ma(ha[ka][0]);
while (pa != null && !na[pa]) { na[pa] = 1; oa.push([ha[pa][0][0], ha[pa][0][1]]); var ra = ma(ha[pa][1]); if (ra === qa) break; var sa = (ja[ra] || []).filter(function (ua) { return !na[ua]; }); pa = sa.length ? sa[0] : null; }
if (oa.length > 2) la.push(oa);
}
if (!la.length) return null;
var ta = [];
ha.forEach(function (ua) {
var va = ua[1][0] - ua[0][0], wa = ua[1][1] - ua[0][1], xa = Math.sqrt(va * va + wa * wa); if (xa < 0.05) return;
var ya = Math.max(1, Math.ceil(xa / 3)), za = wa / xa, Aa = -va / xa, Ba = null, Ca = 0.35;
for (var Da = 0; Da <= ya; Da++) {
var Ea = false; if (Da < ya) { var Fa = (Da + 0.5) / ya, Ga = ua[0][0] + va * Fa, Ha = ua[0][1] + wa * Fa; Ea = (z(ha, Ga + za * Ca, Ha + Aa * Ca) === 0) !== (z(ha, Ga - za * Ca, Ha - Aa * Ca) === 0); }
if (Ea && Ba == null) Ba = Da; if (!Ea && Ba != null) { ta.push([(ua[0][0] + va * Ba / ya) / ia, (ua[0][1] + wa * Ba / ya) / ia, (ua[0][0] + va * Da / ya) / ia, (ua[0][1] + wa * Da / ya) / ia]); Ba = null; }
}
});
return { id: ga.id, ordem: ga.ordem, cor: ga.corCorte || ga.cor, hach: ga.hach || null, nz: true, d: x(la.map(function (ua) { return v(ua, 0.05); }), ia), bordas: ta, aneis: la.map(function (ua) { return v(ua, 0.05).map(function (va) { return [va[0] / ia, va[1] / ia]; }); }) };
}
function J(ga, ha, ia, ja, ka, la, ma, na) {
function oa(za) { return c(za).map(function (Aa) { var Ba = ma(Aa.u0), Ca = ma(Aa.u1), Da = na(Aa.v1), Ea = na(Aa.v0); return [Math.min(Ba, Ca), Math.min(Da, Ea), Math.max(Ba, Ca), Math.max(Da, Ea)]; }); }
function pa(za, Aa) { za.forEach(function (Ba) { for (var Ca = Math.max(0, Math.round(Ba[1])); Ca < Math.min(ja, Math.round(Ba[3])); Ca++) for (var Da = Math.max(0, Math.round(Ba[0])); Da < Math.min(ia, Math.round(Ba[2])); Da++) Aa(Ca * ia + Da); }); }
var qa = A(ha, ia, ja), ra, sa = ga.casca > 0 ? ga.casca * ka : Infinity, ta = new Int8Array(ia * ja).fill(-1);
pa(oa(ga.furos), function (za) { qa[za] = 0; });
var ua = new Uint8Array(qa); pa(oa(ga.aberturas), function (za) { ua[za] = 1; });
var va = sa < Infinity ? B(ua, ia, ja) : null;
for (ra = 0; ra < qa.length; ra++) if (qa[ra]) ta[ra] = !va || va[ra] <= sa + 0.25 ? 1 : 0;
var wa = w(ia, ja, function (za) { return ta[za]; });
var xa = wa[1] || [], ya = [];
xa.forEach(function (za) { for (var Aa = 0; Aa < za.length; Aa++) { var Ba = za[Aa], Ca = za[(Aa + 1) % za.length]; ya.push([Ba[0] / la, Ba[1] / la, Ca[0] / la, Ca[1] / la]); } });
return { id: ga.id, ordem: ga.ordem, cor: ga.corCorte || ga.cor, hach: ga.hach || null, aneis: xa.map(function (za) { return za.map(function (Aa) { return [Aa[0] / la, Aa[1] / la]; }); }), d: x(xa, la), bordas: ya, vazio: wa[0] && wa[0].length ? x(wa[0], la) : null, corVazio: ga.corVazio || null, aneisVazio: (wa[0] || []).map(function (za) { return za.map(function (Aa) { return [Aa[0] / la, Aa[1] / la]; }); }) };
}
function K(ga, ha, ia) {
var ja = ga.m.idx, ka = ga.sol, la = {}, ma = {}, na = {}, oa, pa, qa = "";
for (oa = 0; oa < ja.length; oa += 3) {
if (!ga.nf[oa / 3] || (!ga.umLado && ga.nf[oa / 3][2] <= 0)) continue;
var ra = ja[oa], sa = ja[oa + 1], ta = ja[oa + 2], ua = Math.floor((ga.U[ra] + ga.U[sa] + ga.U[ta]) / 3), va = Math.floor((ga.V[ra] + ga.V[sa] + ga.V[ta]) / 3), wa = (ga.D[ra] + ga.D[sa] + ga.D[ta]) / 3;
if (ua < 0 || va < 0 || ua >= ha.W || va >= ha.H || ha.z[va * ha.W + ua] > wa + (ga.umLado ? 0.0006 : b.folgaZ)) continue;
for (pa = 0; pa < 3; pa++) { var xa = ja[oa + pa], ya = ja[oa + (pa + 1) % 3], za = ka[xa], Aa = ka[ya]; na[za] = xa; na[Aa] = ya; if (la[Aa + "_" + za]) delete la[Aa + "_" + za]; else la[za + "_" + Aa] = [za, Aa]; }
}
Object.keys(la).forEach(function (Ba) { (ma[la[Ba][0]] = ma[la[Ba][0]] || []).push(la[Ba][1]); });
Object.keys(ma).forEach(function (Ba) {
while (ma[Ba].length) { var Ca = [Ba], Da = ma[Ba].pop(); while (String(Da) !== String(Ba)) { Ca.push(Da); if (!ma[Da] || !ma[Da].length) break; Da = ma[Da].pop(); } if (Ca.length > 2) qa += "M" + Ca.map(function (Ea) { return e(ga.U[na[Ea]] / ia) + " " + e(ga.V[na[Ea]] / ia); }).join("L") + "Z"; }
});
return qa;
}
function L(ga, ha, ia) {
var ja = [], ka = M(ga.m.idx, ga.sol);
ka.slice().forEach(function (na) {
var oa, pa, qa = {}; for (oa = 0; oa < na.length; oa++) for (pa = oa + 1; pa < na.length; pa++) if (!qa[na[pa]] && !la(na[oa], na[pa]) && ma(na[oa], na[pa])) { qa[na[pa]] = 1; ka.push([na[pa]]); }
});
function la(na, oa) { for (var pa = 0; pa < 3; pa++) for (var qa = 0; qa < 3; qa++) if (ga.sol[ga.m.idx[na * 3 + pa]] === ga.sol[ga.m.idx[oa * 3 + qa]]) return true; return false; }
function ma(na, oa) {
var pa = [na, oa].map(function (ya) { return [0, 1, 2].map(function (za) { var Aa = ga.m.idx[ya * 3 + za]; return [ga.U[Aa], ga.V[Aa]]; }); });
for (var qa = 0; qa < 2; qa++) for (var ra = 0; ra < 3; ra++) {
var sa = pa[qa][ra], ta = pa[qa][(ra + 1) % 3], ua = ta[1] - sa[1], va = sa[0] - ta[0], wa = Math.sqrt(ua * ua + va * va) || 1, xa = pa.map(function (ya) { var za = ya.map(function (Aa) { return (Aa[0] * ua + Aa[1] * va) / wa; }); return [Math.min.apply(null, za), Math.max.apply(null, za)]; });
if (xa[0][1] < xa[1][0] + 0.02 || xa[1][1] < xa[0][0] + 0.02) return false;
}
return true;
}
ka.forEach(function (na) {
var oa = [Infinity, Infinity, -Infinity, -Infinity], pa = [], qa = [];
na.forEach(function (sa) { qa.push(ga.nf[sa]); for (var ta = 0; ta < 3; ta++) { var ua = ga.m.idx[sa * 3 + ta]; pa.push(ua); oa[0] = Math.min(oa[0], ga.U[ua]); oa[1] = Math.min(oa[1], ga.V[ua]); oa[2] = Math.max(oa[2], ga.U[ua]); oa[3] = Math.max(oa[3], ga.V[ua]); } });
var ra = ja.filter(function (sa) { return !sa.b.some(function (ta) { return ta[0] < oa[2] && oa[0] < ta[2] && ta[1] < oa[3] && oa[1] < ta[3]; }); })[0];
if (!ra) ja.push(ra = { b: [], idx: [], nf: [] }); ra.b.push(oa); ra.idx = ra.idx.concat(pa); ra.nf = ra.nf.concat(qa);
});
return ja.map(function (na) { return K({ m: { idx: na.idx }, sol: ga.sol, U: ga.U, V: ga.V, D: ga.D, nf: na.nf, umLado: true }, ha, ia); }).filter(Boolean);
}
function M(ga, ha) {
var ia = [], ja, ka = {}, la = []; function ma(pa) { while (ia[pa] !== pa) { ia[pa] = ia[ia[pa]]; pa = ia[pa]; } return pa; }
for (ja = 0; ja < ga.length; ja++) if (ia[ha[ga[ja]]] == null) ia[ha[ga[ja]]] = ha[ga[ja]];
for (ja = 0; ja < ga.length; ja += 3) { var na = ma(ha[ga[ja]]); ia[ma(ha[ga[ja + 1]])] = na; ia[ma(ha[ga[ja + 2]])] = na; }
for (ja = 0; ja < ga.length; ja += 3) { var oa = ma(ha[ga[ja]]); if (!ka[oa]) la.push(ka[oa] = []); ka[oa].push(ja / 3); } return la;
}
var N = /concreto|argamassa|tijolo|brita|madeira/i, O = /aço|alum[ií]nio|latão|cobre|cromado|bronze|zincado/i;
function P(ga, ha) {
var ia = Q(ga.pos), ja = [], ka = {}, la, ma; function na(qa, ra) { var sa = {}, ta; for (ta in ga) sa[ta] = ga[ta]; for (ta in ra) sa[ta] = ra[ta]; sa.idx = qa; if (sa.escPropria) { var ua = {}; sa.esc = []; qa.forEach(function (va) { if (ua[va] == null) { ua[va] = 1; sa.esc.push(ha[va] || 0); } }); } return Z(sa); }
M(ga.idx, ia).forEach(function (qa) {
var ra = {}, sa, ta = 0, ua = [], va = 0, wa = 0;
qa.forEach(function (Ea) { for (ma = 0; ma < 3; ma++) { var Fa = ga.idx[Ea * 3 + ma], Ga = ga.idx[Ea * 3 + (ma + 1) % 3], Ha = ia[Fa], Ia = ia[Ga], Ja = Ha < Ia ? Ha + "_" + Ia : Ia + "_" + Ha; if (ra[Ja]) ra[Ja] = -1; else ra[Ja] = [Fa, Ga]; ua.push(Fa); ta += ha && ha[Fa] || 0; } });
function xa(Ea, Fa) { return [0, 1, 2].map(function (Ga) { return ga.pos[Fa * 3 + Ga] - ga.pos[Ea * 3 + Ga]; }); }
function ya(Ea) { return Math.sqrt(Ea[0] * Ea[0] + Ea[1] * Ea[1] + Ea[2] * Ea[2]); }
for (sa in ra) if (ra[sa] !== -1) va += ya(xa(ra[sa][0], ra[sa][1]));
if (!va || qa.length >= 60) { ja.push(ua); return; }
for (la = 0; la < ua.length; la += 3) { var za = xa(ua[la], ua[la + 1]), Aa = xa(ua[la], ua[la + 2]); wa += ya([za[1] * Aa[2] - za[2] * Aa[1], za[2] * Aa[0] - za[0] * Aa[2], za[0] * Aa[1] - za[1] * Aa[0]]) / 2; }
var Ba = 2 * wa / va > 0.0011;
var Ca = Math.round(Math.max(0, Math.min(0.6, ta / ua.length)) * 5) / 5, Da = (Ba ? "L" : "f") + Ca; (ka[Da] = ka[Da] || { larga: Ba, tom: Ca, idx: [] }).idx.push(ua);
});
function oa(qa) { return Array.prototype.concat.apply([], qa); }
var pa = ja.length ? [na(oa(ja), { contraste: N.test(ga.material) || O.test(ga.material) ? null : 0.3, escPropria: !!ha })] : [];
Object.keys(ka).forEach(function (qa) { var ra = ka[qa], sa = g(f(ga.cor).map(function (ta) { return ta * (1 - ra.tom); })); pa.push(na(oa(ra.idx), ra.larga ? { cor: sa, tomFixo: true, semSombra: true, semLinha: true, soVista: true } : { cor: sa, porCima: "cheia", semSombra: true, semLinha: true, soVista: true })); });
return pa;
}
function Q(ga) {
var ha = {}, ia = 0, ja = ga.length / 3, ka = new Int32Array(ja);
for (var la = 0; la < ja; la++) { var ma = Math.round(ga[la * 3] * b.solda) + "," + Math.round(ga[la * 3 + 1] * b.solda) + "," + Math.round(ga[la * 3 + 2] * b.solda); if (ha[ma] == null) ha[ma] = ia++; ka[la] = ha[ma]; }
return ka;
}
function R(ga, ha, ia, ja, ka) {
var la = ga.U, ma = ga.V, na = ga.D, oa = ga.m.idx, pa = ga.sol, qa = {}, ra, sa;
for (ra = 0; ra < oa.length; ra += 3) {
var ta = ga.nf[ra / 3]; if (!ta) continue;
for (sa = 0; sa < 3; sa++) { var ua = oa[ra + sa], va = oa[ra + (sa + 1) % 3], wa = pa[ua], xa = pa[va]; if (wa === xa) continue; var ya = wa < xa ? wa + "_" + xa : xa + "_" + wa; if (!qa[ya]) qa[ya] = { a: ua, b: va, f: [] }; qa[ya].f.push(ta); }
}
var za = ha.W, Aa = ha.H, Ba = ha.z, Ca = b.folgaZ + (ga.m.frente || 0), Da = [];
Object.keys(qa).forEach(function (Fa) {
var Ga = qa[Fa], Ha = null, Ia = Ga.f;
if (Ia.length !== 2) Ha = "vinco";
else {
var Ja = Ia[0][2], Ka = Ia[1][2], La = Ia[0][0] * Ia[1][0] + Ia[0][1] * Ia[1][1] + Ia[0][2] * Ia[1][2];
if ((Ja > 1e-4 && Ka < 1e-4) || (Ka > 1e-4 && Ja < 1e-4)) Ha = "silhueta"; else if (La < b.vinco && (Ja > 1e-4 || Ka > 1e-4)) Ha = "vinco";
}
if (!Ha) return;
var Ma = [la[Ga.a], ma[Ga.a], na[Ga.a]], Na = [la[Ga.b], ma[Ga.b], na[Ga.b]], Oa = ga.m.furoCil, Pa = ga.m.pos;
if (Oa && [Ga.a, Ga.b].every(function (cb) { var db = Pa[cb * 3] - Oa.x, eb = Pa[cb * 3 + 2] - Oa.z; return db * db + eb * eb < Oa.r * Oa.r; })) return;
if (ia != null) { if (Ma[2] > ia && Na[2] > ia) return; if (Ma[2] > ia || Na[2] > ia) { var Qa = (ia - Ma[2]) / (Na[2] - Ma[2]), Ra = [Ma[0] + (Na[0] - Ma[0]) * Qa, Ma[1] + (Na[1] - Ma[1]) * Qa, ia]; if (Ma[2] > ia) Ma = Ra; else Na = Ra; } }
var Sa = Na[0] - Ma[0], Ta = Na[1] - Ma[1], Ua = Math.sqrt(Sa * Sa + Ta * Ta); if (Ua < 0.35) return;
var Va = Math.max(1, Math.ceil(Ua)), Wa = null;
for (var Xa = 0; Xa <= Va; Xa++) {
var Ya = false;
if (Xa < Va) {
var Za = (Xa + 0.5) / Va, _a = Math.floor(Ma[0] + Sa * Za), $a = Math.floor(Ma[1] + Ta * Za), ab = Ma[2] + (Na[2] - Ma[2]) * Za + Ca;
if (_a >= 0 && $a >= 0 && _a < za && $a < Aa) { var bb = $a * za + _a; Ya = Ba[bb] <= ab || (_a > 0 && Ba[bb - 1] <= ab) || (_a < za - 1 && Ba[bb + 1] <= ab) || ($a > 0 && Ba[bb - za] <= ab) || ($a < Aa - 1 && Ba[bb + za] <= ab); }
}
if (Ya && Wa == null) Wa = Xa;
if (!Ya && Wa != null) { if (Xa - Wa > 1 || Va < 3) Da.push([Ma[0] + Sa * Wa / Va, Ma[1] + Ta * Wa / Va, Ma[0] + Sa * Xa / Va, Ma[1] + Ta * Xa / Va, Ha]); Wa = null; }
}
});
var Ea = {};
Da.forEach(function (Fa) { var Ga = Math.round(Fa[0]) + "," + Math.round(Fa[1]), Ha = Math.round(Fa[2]) + "," + Math.round(Fa[3]), Ia = Ga < Ha ? Ga + "|" + Ha : Ha + "|" + Ga; if (Ea[Ia] != null) { if (Fa[4] === "silhueta") ka[Ea[Ia]][4] = "silhueta"; return; } Ea[Ia] = ka.length; ka.push([Fa[0] / ja, Fa[1] / ja, Fa[2] / ja, Fa[3] / ja, Fa[4]]); });
}
function S(ga) { return String(Math.round(ga * 1000) / 1000); }
function T(ga, ha, ia) { var ja = 0; return ga.replace(/-?\d+(?:\.\d+)?/g, function (ka) { return S(+ka + (ja++ % 2 ? ia : ha)); }); }
function U(ga, ha, ia, ja, ka) {
ka = ka || {}; var la = ka.camada || "HID-SIMBOLO", ma = ka.corTraco || b.corTraco, na = {}, oa = ka.pena || 1;
if (!ka.semTom) ha.cheios.forEach(function (pa) { ga.add('<path d="' + T(pa.d, ia, ja) + '" fill="' + pa.cor + '" fill-rule="evenodd" stroke="none"/>'); });
ha.linhas.forEach(function (pa) { (na[pa[4]] = na[pa[4]] || []).push(pa); });
Object.keys(na).forEach(function (pa) { na[pa].forEach(function (qa) { ga.add('<line x1="' + S(ia + qa[0]) + '" y1="' + S(ja + qa[1]) + '" x2="' + S(ia + qa[2]) + '" y2="' + S(ja + qa[3]) + '" stroke="' + ma + '" stroke-width="' + S(b.traco[pa] * oa) + '" stroke-linecap="round" data-cam="' + la + '"/>'); }); });
ha.cortes.forEach(function (pa) { if (pa.vazio && pa.corVazio) ga.add('<path d="' + T(pa.vazio, ia, ja) + '" fill="' + pa.corVazio + '" fill-rule="evenodd" stroke="none"/>'); });
if (typeof ka.meio === "function") ka.meio();
ha.cortes.forEach(function (pa) { V(ga, pa, ia, ja, la, ka); });
ga.traco([[ia, ja], [ia + ha.w, ja], [ia + ha.w, ja + ha.h], [ia, ja + ha.h]], true);
}
function V(ga, ha, ia, ja, ka, la) {
ga.add('<path d="' + T(ha.d, ia, ja) + '" fill="' + (typeof ha.cor === "number" ? g(f(ha.cor)) : ha.cor) + '"' + (ha.nz ? "" : ' fill-rule="evenodd"') + ' stroke="none"/>');
if (ha.hach && typeof la.hachura === "function") c(ha.aneis).forEach(function (ma) { la.hachura(ma.map(function (na) { return [na[0] + ia, na[1] + ja]; }), ha.hach); });
ha.bordas.forEach(function (ma) { ga.add('<line x1="' + S(ia + ma[0]) + '" y1="' + S(ja + ma[1]) + '" x2="' + S(ia + ma[2]) + '" y2="' + S(ja + ma[3]) + '" stroke="#15181c" stroke-width="' + S((la.penaCorte || b.traco.corte)) + '" stroke-linecap="round" data-cam="' + ka + '"/>'); });
}
function W(ga, ha, ia) {
ia = ia || {}; var ja = d(ha.rotY, d(ha.inst && ha.inst.rotY, 0)), ka = Math.cos(ja), la = Math.sin(ja), ma = [];
c(ga && ga.solidos).forEach(function (na) {
if (!na.v || !na.f) return; var oa = new Array(na.v.length), pa, qa = d(na.x, 0), ra = d(na.y, 0), sa = d(na.z, 0);
for (pa = 0; pa < na.v.length; pa += 3) { var ta = na.v[pa] + qa, ua = na.v[pa + 1] + ra, va = na.v[pa + 2] + sa; oa[pa] = d(ha.x, 0) + ta * ka + va * la; oa[pa + 1] = d(ha.y, 0) + ua; oa[pa + 2] = d(ha.z, 0) - ta * la + va * ka; }
var wa = { id: na.id || na.nome, partes: na.partes, material: na.material, pos: oa, idx: na.f, cor: (ia.cores && ia.cores[na.material]) || na.cor || "#dfe3e7" };
ma.push(wa);
});
return ma;
}
function X(ga, ha, ia, ja) {
var ka = ga.slice(), la = 0, ma, na, oa = [], pa = []; for (ma = 0; ma < ka.length; ma++) { var qa = ka[ma], ra = ka[(ma + 1) % ka.length]; la += qa[0] * ra[1] - ra[0] * qa[1]; } if (la < 0) ka.reverse(); na = ka.length;
ka.forEach(function (va) { oa.push(va[0], ha, va[1]); }); ka.forEach(function (va) { oa.push(va[0], ia, va[1]); });
for (ma = 1; ma + 1 < na; ma++) pa.push(0, ma, ma + 1, na, na + ma + 1, na + ma);
for (ma = 0; ma < na; ma++) { var sa = (ma + 1) % na; pa.push(ma, na + sa, sa, ma, na + ma, na + sa); }
var ta = { pos: oa, idx: pa, cor: "#e6e6e6" }; for (var ua in ja || {}) ta[ua] = ja[ua]; return ta;
}
function Y(ga) {
var ha = Q(ga.pos), ia = [], ja; function ka(pa) { while (ia[pa] !== pa) { ia[pa] = ia[ia[pa]]; pa = ia[pa]; } return pa; }
for (ja = 0; ja < ha.length; ja++) if (ia[ha[ja]] == null) ia[ha[ja]] = ha[ja];
for (ja = 0; ja < ga.idx.length; ja += 3) { var la = ka(ha[ga.idx[ja]]); ia[ka(ha[ga.idx[ja + 1]])] = la; ia[ka(ha[ga.idx[ja + 2]])] = la; }
var ma = {}, na = []; for (ja = 0; ja < ga.idx.length; ja += 3) { var oa = ka(ha[ga.idx[ja]]); if (!ma[oa]) na.push(ma[oa] = []); ma[oa].push(ga.idx[ja], ga.idx[ja + 1], ga.idx[ja + 2]); }
return na.sort(function (pa, qa) { return qa.length - pa.length; }).map(function (pa) { var qa = {}; for (var ra in ga) qa[ra] = ga[ra]; qa.idx = pa; return Z(qa); });
}
function Z(ga) { var ha = {}, ia = [], ja = ga.idx.map(function (ka) { if (ha[ka] == null) { ha[ka] = ia.length / 3; ia.push(ga.pos[ka * 3], ga.pos[ka * 3 + 1], ga.pos[ka * 3 + 2]); } return ha[ka]; }); ga.pos = ia; ga.idx = ja; return ga; }
function _(ga, ha, ia, ja) { var ka = {}; for (var la in ga) ka[la] = ga[la]; ka.pos = ga.pos.slice(); for (var ma = 0; ma < ka.pos.length; ma += 3) { ka.pos[ma] += ha; ka.pos[ma + 1] += ia; ka.pos[ma + 2] += ja; } return ka; }
function $(ga, ha, ia) {
var ja = a.HidPecaFoto || null; if (!ja && typeof require === "function") { try { ja = require("./hidpecafoto.js"); } catch (ma) { ja = null; } } if (!ja || !ja.oclusao) return ga;
var ka = c(ga).filter(function (ma) { return ma && ma.pos && ma.idx && ma.idx.length && !ma.soCorte; }), la = ka.map(function (ma) {
var na = ma.idx, oa, pa; if (ia != null && ha && !ma.inteiro) { pa = ha.d; na = []; for (oa = 0; oa < ma.idx.length; oa += 3) if ([0, 1, 2].some(function (qa) { var ra = ma.idx[oa + qa] * 3; return s(pa, ma.pos[ra], ma.pos[ra + 1], ma.pos[ra + 2]) <= ia + 1e-6; })) na.push(ma.idx[oa], ma.idx[oa + 1], ma.idx[oa + 2]); }
return { v: ma.pos, f: na, tapa: ma.semSombra !== true, recebe: ma.semSombra !== true && ma.recebe !== false && !ma.escPropria };
});
ja.oclusao(la, { raios: 48 }).forEach(function (ma, na) { if (!ka[na].escPropria) ka[na].esc = aa(ka[na], ia != null ? ma.map(function (oa) { return Math.min(0.55, oa * 0.75); }) : ma); }); return ga;
}
function aa(ga, ha) {
var ia = Q(ga.pos), ja = 0, ka, la, ma, na, oa; for (ka = 0; ka < ia.length; ka++) ja = Math.max(ja, ia[ka] + 1); ma = new Float64Array(ja); oa = new Float64Array(ja);
for (ka = 0; ka < ia.length; ka++) { ma[ia[ka]] += ha[ka] || 0; oa[ia[ka]]++; } for (ka = 0; ka < ja; ka++) ma[ka] /= oa[ka] || 1;
for (var pa = 0; pa < 2; pa++) { na = new Float64Array(ja); oa = new Float64Array(ja); for (ka = 0; ka < ga.idx.length; ka += 3) for (la = 0; la < 3; la++) { var qa = ia[ga.idx[ka + la]], ra = ia[ga.idx[ka + (la + 1) % 3]]; na[qa] += ma[ra]; na[ra] += ma[qa]; oa[qa]++; oa[ra]++; } for (ka = 0; ka < ja; ka++) if (oa[ka]) ma[ka] = ma[ka] * 0.4 + na[ka] / oa[ka] * 0.6; }
return Array.prototype.map.call(ia, function (sa) { return ma[sa]; });
}
function ba(ga, ha) {
var ia = ea([ga]), ja = {}, ka; for (ka in ga) ja[ka] = ga[ka]; var la = (ia.x0 + ia.x1) / 2, ma = (ia.y0 + ia.y1) / 2, na = (ia.z0 + ia.z1) / 2;
ja.pos = ga.pos.map(function (oa, pa) { var qa = pa % 3 === 0 ? la : pa % 3 === 1 ? ma : na; return qa + (oa - qa) * ha; }); return ja;
}
function ca(ga, ha) { var ia = Math.cos(ga), ja = Math.sin(ga), ka = Math.cos(ha), la = Math.sin(ha); return { u: [ia, 0, -ja], v: [ja * la, -ka, ia * la], d: [ja * ka, la, ia * ka] }; }
function da(ga, ha, ia) {
var ja = r(ha), ka = ja.v[1] === 0, la = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity }; ia = ia || 0;
c(ga).forEach(function (ma) { for (var na = 0; na < ma.pos.length; na += 3) { var oa = s(ja.u, ma.pos[na], ma.pos[na + 1], ma.pos[na + 2]), pa = s(ja.v, ma.pos[na], ma.pos[na + 1], ma.pos[na + 2]); if (!ka) pa = -pa; if (oa < la.u0) la.u0 = oa; if (oa > la.u1) la.u1 = oa; if (pa < la.v0) la.v0 = pa; if (pa > la.v1) la.v1 = pa; } });
la.u0 -= ia; la.u1 += ia; la.v0 -= ia; la.v1 += ia; return la;
}
function ea(ga) {
var ha = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
c(ga).forEach(function (ia) { for (var ja = 0; ja < ia.pos.length; ja += 3) { ha.x0 = Math.min(ha.x0, ia.pos[ja]); ha.x1 = Math.max(ha.x1, ia.pos[ja]); ha.y0 = Math.min(ha.y0, ia.pos[ja + 1]); ha.y1 = Math.max(ha.y1, ia.pos[ja + 1]); ha.z0 = Math.min(ha.z0, ia.pos[ja + 2]); ha.z1 = Math.max(ha.z1, ia.pos[ja + 2]); } });
return ha;
}
var fa = { VERSAO: 1, K: b, vista: C, desenhar: U, daFamilia: W, prisma: X, caixaDe: ea, componentes: Y, separaChapas: P, move: _, abre: ba, sombrear: $, axono: ca, janelaDe: da, projeta: function (ga, ha) { var ia = r(ga), ja = s(ia.v, ha[0], ha[1], ha[2]); return [s(ia.u, ha[0], ha[1], ha[2]), ia.v[1] === 0 ? ja : -ja]; }, tomDe: i };
a.HidPecaReal = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
