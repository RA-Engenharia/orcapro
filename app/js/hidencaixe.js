/*RA:8e5bb74a3583439ec2fa5cb7e6c1e5f1:857aa9bbbc866d15d2e6e3d44f89dd1e*/
(function (a) {
"use strict";
var b = 0.001;
var c = 0.08;
var d = 0.04;
var e = 0.12;
function f(R, S) { var T = Number(R); return isFinite(T) ? T : S; }
function g(R) { return Math.round(R * 10000) / 10000; }
function h(R, S) { return Math.hypot(R.x - S.x, R.z - S.z); }
function i(R, S) { return Math.abs(R.x - S.x) <= b && Math.abs(R.y - S.y) <= b && Math.abs(R.z - S.z) <= b; }
function j(R) {
var S = {}, T = [];
for (var U = (R || []).length - 1; U >= 0; U--) { var V = R[U]; if (!V || V.op !== "trecho" || !V.p1 || !V.p2 || S[String(V.id)]) continue; S[String(V.id)] = 1; T.unshift(V); }
return T;
}
var k = /^(caixa_sifonada|ralo_)/;
var l = { esgoto: 1, pluvial: 1 };
function m(R, S, T) {
T = T || {};
var U = f(T.margem, c), V = [], W = [];
var X = j(R);
var Y = (S || []).concat((R || []).filter(function (ja) { return ja && ja.op === "peca"; })).filter(function (ja) { return ja && k.test(String(ja.peca)) && isFinite(f(ja.x, NaN)) && isFinite(f(ja.z, NaN)); });
var Z = (R || []).filter(function (ja) { return ja && ja.op !== "trecho" && isFinite(f(ja.x, NaN)) && isFinite(f(ja.z, NaN)); });
var _ = (T.fixos || []).filter(function (ja) { return ja && ja.op === "trecho" && ja.p1 && ja.p2; }), $ = [];
_.forEach(function (ja) { $.push(ja.p1, ja.p2); });
(T.fixos || []).forEach(function (ja) { if (ja && ja.op !== "trecho" && isFinite(f(ja.x, NaN)) && isFinite(f(ja.z, NaN)) && isFinite(f(ja.y, NaN))) $.push({ x: f(ja.x, 0), y: f(ja.y, 0), z: f(ja.z, 0) }); });
(T.pontos || []).forEach(function (ja) { if (ja && isFinite(f(ja.x, NaN))) $.push({ x: f(ja.x, 0), y: f(ja.y, 0), z: f(ja.z, 0) }); });
var aa = a.BimInst || (typeof require === "function" ? (function () { try { return require("./biminst.js"); } catch (ja) { return null; } })() : null);
function ba(ja) { var ka = ja.hub || (aa && aa.normPeca ? (aa.normPeca(ja) || {}).hub : null); return f(ka && ka.r, f(ja.r, e)); }
var ca = X.concat(_);
function da(ja, ka) {
var la = ja.p2.x - ja.p1.x, ma = ja.p2.y - ja.p1.y, na = ja.p2.z - ja.p1.z, oa = la * la + ma * ma + na * na, pa = Math.hypot(ka.x, ka.z), qa = [];
if (!(oa > 0) || !(pa > 0)) return null;
var ra = ca.every(function (sa) {
if (sa === ja) return true;
var ta = [sa.p1, sa.p2].map(function (xa) { var ya = ((xa.x - ja.p1.x) * la + (xa.y - ja.p1.y) * ma + (xa.z - ja.p1.z) * na) / oa; return ya > 1e-3 && ya < 1 - 1e-3 && Math.hypot(ja.p1.x + la * ya - xa.x, ja.p1.y + ma * ya - xa.y, ja.p1.z + na * ya - xa.z) <= 0.01; });
if (!ta[0] && !ta[1]) return true;
if (_.indexOf(sa) >= 0 || h(sa.p1, sa.p2) > 1e-3) return false;
var ua = ta[0] ? "p2" : "p1", va = sa[ua];
var wa = ca.filter(function (xa) { return xa !== sa && xa !== ja && (i(xa.p1, va) || i(xa.p2, va)); });
if (wa.some(function (xa) { if (_.indexOf(xa) >= 0) return true; var ya = i(xa.p1, va) ? "p2" : "p1", za = xa[ya].x - va.x, Aa = xa[ya].z - va.z, Ba = Math.hypot(za, Aa); return !(Ba > 0.1) || Math.abs(za * ka.z - Aa * ka.x) / (Ba * pa) > 0.01; })) return false;
qa.push({ o: sa, k: "p1" }, { o: sa, k: "p2" }); wa.forEach(function (xa) { qa.push({ o: xa, k: i(xa.p1, va) ? "p1" : "p2" }); });
return true;
});
return ra ? qa : null;
}
function ea(ja) {
var ka = ja.p2.x - ja.p1.x, la = ja.p2.y - ja.p1.y, ma = ja.p2.z - ja.p1.z, na = ka * ka + la * la + ma * ma; if (!(na > 0)) return false;
return ca.some(function (oa) {
if (oa === ja) return false;
return [oa.p1, oa.p2].some(function (pa) {
var qa = ((pa.x - ja.p1.x) * ka + (pa.y - ja.p1.y) * la + (pa.z - ja.p1.z) * ma) / na; if (qa <= 1e-3 || qa >= 1 - 1e-3) return false;
return Math.hypot(ja.p1.x + ka * qa - pa.x, ja.p1.y + la * qa - pa.y, ja.p1.z + ma * qa - pa.z) <= 0.01;
});
});
}
function fa(ja) { return $.some(function (ka) { return Math.abs(ka.x - ja.x) <= 0.01 && Math.abs(ka.z - ja.z) <= 0.01 && Math.abs(ka.y - ja.y) <= 0.05; }); }
Y.forEach(function (ja) {
var ka = { x: f(ja.x, 0), z: f(ja.z, 0) }, la = ba(ja), ma = f(ja.y, 0);
X.forEach(function (na) {
if (!l[na.sistema]) return;
["p1", "p2"].forEach(function (oa) {
if (W.indexOf(String(na.id)) >= 0) return;
var pa = na[oa], qa = oa === "p1" ? "p2" : "p1", ra = na[qa];
var sa = null, ta = h(pa, ka);
if (ta > la - 1e-4 && ta <= la + 0.05) {
var ua = X.filter(function (jb) { return jb !== na && (i(jb.p1, pa) || i(jb.p2, pa)); });
if (ua.length === 1 && ua[0].sistema === na.sistema && Math.abs(f(ua[0].dn, 0) - f(na.dn, 0)) <= 0.5) {
var va = ua[0], wa = i(va.p1, pa) ? "p1" : "p2", xa = va[wa === "p1" ? "p2" : "p1"];
if (h(xa, ka) <= b && Math.abs(xa.y - pa.y) < h(xa, pa) && !_.some(function (jb) { return i(jb.p1, pa) || i(jb.p2, pa); })) sa = { S: va, k: wa, c: xa };
}
}
function ya() { na[oa] = { x: sa.c.x, y: sa.c.y, z: sa.c.z }; if (W.indexOf(String(sa.S.id)) < 0) W.push(String(sa.S.id)); }
if ((ta > la - 1e-4 && !sa) || pa.y > ma + 0.05 || pa.y < ma - 1.5) return;
var za = h(ra, pa); if (za < b || Math.abs(ra.y - pa.y) > za) return;
var Aa = { x: (pa.x - ra.x) / za, z: (pa.z - ra.z) / za };
var Ba = Math.abs((ka.x - pa.x) * Aa.z - (ka.z - pa.z) * Aa.x);
if (Ba <= b) return;
var Ca = null;
if (ea(na)) { var Da = { x: ka.x - pa.x, z: ka.z - pa.z }, Ea = Da.x * Aa.x + Da.z * Aa.z; Ca = da(na, { x: Da.x - Ea * Aa.x, z: Da.z - Ea * Aa.z }); if (!Ca || !Ca.length) return; Ca.v = { x: Da.x - Ea * Aa.x, z: Da.z - Ea * Aa.z }; }
if (fa(ra)) return;
var Fa = Y.filter(function (jb) { return jb !== ja && h(ra, { x: f(jb.x, 0), z: f(jb.z, 0) }) < ba(jb) - 1e-4; })[0];
if (Fa && Ca) return;
if (Fa) {
var Ga = { x: f(Fa.x, 0), z: f(Fa.z, 0) }, Ha = h(Ga, ka), Ia = h(ra, Ga), Ja = h(pa, ka); if (!(Ha - Ia - Ja >= d)) return;
var Ka = { x: (ka.x - Ga.x) / Ha, z: (ka.z - Ga.z) / Ha };
V.push({ trecho: String(na.id), vizinho: null, peca: String(ja.id), lateral: g(Ba), entrePecas: String(Fa.id) });
na[qa] = { x: g(Ga.x + Ka.x * Ia), y: ra.y, z: g(Ga.z + Ka.z * Ia) }; na[oa] = { x: g(ka.x - Ka.x * Ja), y: pa.y, z: g(ka.z - Ka.z * Ja) };
if (sa) ya();
return;
}
var La = X.filter(function (jb) { return jb !== na && (i(jb.p1, ra) || i(jb.p2, ra)); });
var Ma = La.concat(_.filter(function (jb) { return i(jb.p1, ra) || i(jb.p2, ra); }));
var Na = Ma.length >= 1 && Ma.every(function (jb) { return Math.abs(jb.p1.y - jb.p2.y) > h(jb.p1, jb.p2) * 10; });
if (Na && Ca) return;
if (Na && Ma.every(function (jb) { return jb.sistema === na.sistema; })) {
var Oa = h(pa, ka), Pa = h(ra, ka); if (!(Pa - Oa >= d)) return;
var Qa = { x: (ka.x - ra.x) / Pa, z: (ka.z - ra.z) / Pa }, Ra = { x: g(ka.x - Qa.x * Oa), y: pa.y, z: g(ka.z - Qa.z * Oa) };
V.push({ trecho: String(na.id), vizinho: null, peca: String(ja.id), lateral: g(Ba), girou: true });
na[oa] = Ra; if (sa) ya();
return;
}
if (La.length === 2 && !Ca && !sa && La.every(function (jb) { return jb.sistema === na.sistema && _.indexOf(jb) < 0; }) && Sa()) return;
function Sa() {
var jb = La.map(function (zb) { var Ab = i(zb.p1, ra) ? "p1" : "p2", Bb = zb[Ab === "p1" ? "p2" : "p1"], Cb = h(Bb, ra); return { W: zb, k: Ab, F: Bb, L: Cb, u: { x: (Bb.x - ra.x) / (Cb || 1), z: (Bb.z - ra.z) / (Cb || 1) } }; });
if (jb.some(function (zb) { return zb.L < b || Math.abs(zb.F.y - ra.y) > zb.L; })) return false;
if (jb[0].u.x * jb[1].u.x + jb[0].u.z * jb[1].u.z > -0.9999) return false;
if (Z.some(function (zb) { return Math.abs(f(zb.x, 1e9) - ra.x) <= b && Math.abs(f(zb.z, 1e9) - ra.z) <= b; })) return false;
var kb = jb[0].u, lb = kb.x * Aa.z - kb.z * Aa.x; if (Math.abs(lb) < 1e-6) return false;
var mb = ka.x - ra.x, nb = ka.z - ra.z, ob = (mb * Aa.z - nb * Aa.x) / lb, pb = (kb.x * nb - kb.z * mb) / lb, qb = h(pa, ka);
var rb = ob >= 0 ? jb[0] : jb[1], sb = ob >= 0 ? jb[1] : jb[0], tb = Math.abs(ob);
if (!(rb.L - tb >= U) || !(pb - qb >= d)) return false;
var ub = ca.some(function (zb) { return zb !== na && zb !== rb.W && zb !== sb.W && [zb.p1, zb.p2].some(function (Ab) { var Bb = (Ab.x - ra.x) * rb.u.x + (Ab.z - ra.z) * rb.u.z, Cb = Math.abs((Ab.x - ra.x) * rb.u.z - (Ab.z - ra.z) * rb.u.x); return Cb <= 0.02 && Bb > -U && Bb < tb + U && Math.abs(Ab.y - ra.y) <= 0.05; }); });
if (ub) return false;
var vb = { x: g(ra.x + rb.u.x * tb), y: g(ra.y + (rb.F.y - ra.y) * tb / rb.L), z: g(ra.z + rb.u.z * tb) }, wb = { x: g(ka.x - Aa.x * qb), z: g(ka.z - Aa.z * qb) }, xb = (ra.y - pa.y) / za, yb = h(vb, wb);
wb.y = xb >= 0 ? Math.floor(Math.min(pa.y, vb.y - xb * yb) * 1e4 + 1e-6) / 1e4 : Math.ceil((vb.y - xb * yb) * 1e4 - 1e-6) / 1e4;
if (Math.abs(wb.y - pa.y) > 0.03) return false;
V.push({ trecho: String(na.id), vizinho: String(rb.W.id), peca: String(ja.id), lateral: g(Ba), naLinha: g(tb) });
na[qa] = { x: vb.x, y: vb.y, z: vb.z }; na[oa] = { x: wb.x, y: wb.y, z: wb.z };
[rb, sb].forEach(function (zb) { zb.W[zb.k] = { x: vb.x, y: vb.y, z: vb.z }; });
return true;
}
if (La.length !== 1 || La[0].sistema !== na.sistema) return;
if (Z.some(function (jb) { return Math.abs(f(jb.x, 1e9) - ra.x) <= b && Math.abs(f(jb.z, 1e9) - ra.z) <= b; })) return;
var Ta = La[0], Ua = i(Ta.p1, ra) ? "p1" : "p2", Va = Ta[Ua === "p1" ? "p2" : "p1"], Wa = h(Va, ra);
if (_.some(function (jb) { return i(jb.p1, ra) || i(jb.p2, ra); }) || ea(Ta)) return;
if (Wa < b || Math.abs(Va.y - ra.y) > Wa) return;
var Xa = { x: (ra.x - Va.x) / Wa, z: (ra.z - Va.z) / Wa };
var Ya = Xa.x * Aa.z - Xa.z * Aa.x; if (Math.abs(Ya) < 1e-6) return;
var Za = ka.x - Va.x, _a = ka.z - Va.z, $a = (Za * Aa.z - _a * Aa.x) / Ya, ab = (Xa.x * _a - Xa.z * Za) / Ya;
var bb = h(pa, ka);
if (!($a >= U) || !(ab - bb >= d)) { if (sa && cb()) return; return; }
function cb() {
var jb = (ra.y - pa.y) / za; if (!(jb > 0)) return false;
var kb = ka.x - Va.x, lb = ka.z - Va.z, mb = kb * Xa.x + lb * Xa.z, nb = kb - mb * Xa.x, ob = lb - mb * Xa.z, pb = Math.hypot(nb, ob);
if (!(pb > b) || pb >= la) return false;
var qb = nb / pb, rb = ob / pb, sb = { x: ka.x - Xa.x * bb, z: ka.z - Xa.z * bb };
var tb = { x: sb.x - Xa.x * U, z: sb.z - Xa.z * U }, ub = { x: tb.x - Xa.x * pb - qb * pb, z: tb.z - Xa.z * pb - rb * pb };
var vb = (ub.x - Va.x) * Xa.x + (ub.z - Va.z) * Xa.z; if (!(vb >= U)) return false;
var wb = Math.max(jb, (Va.y - ra.y) / Wa), xb = Va.y + (ra.y - Va.y) * Math.min(vb, Wa) / Wa - (vb > Wa ? wb * (vb - Wa) : 0);
ub.y = Math.floor(xb * 1e4 + 1e-6) / 1e4; tb.y = Math.floor((ub.y - wb * h(ub, tb)) * 1e4 + 1e-6) / 1e4;
var yb = Math.floor((tb.y - wb * h(tb, ka)) * 1e4 + 1e-6) / 1e4;
if (yb < sa.c.y - 0.03) return false;
ub = { x: g(ub.x), y: ub.y, z: g(ub.z) }; tb = { x: g(tb.x), y: tb.y, z: g(tb.z) };
Ta[Ua] = { x: ub.x, y: ub.y, z: ub.z }; na[qa] = { x: ub.x, y: ub.y, z: ub.z }; na[oa] = { x: tb.x, y: tb.y, z: tb.z };
sa.S[sa.k] = { x: tb.x, y: tb.y, z: tb.z }; var zb = sa.k === "p1" ? "p2" : "p1"; sa.S[zb] = { x: sa.c.x, y: Math.min(sa.c.y, yb), z: sa.c.z };
V.push({ trecho: String(na.id), vizinho: String(Ta.id), peca: String(ja.id), lateral: g(Ba), degrau: true });
return true;
}
var db = { x: g(Va.x + Xa.x * $a), z: g(Va.z + Xa.z * $a) }, eb = { x: g(ka.x - Aa.x * bb), z: g(ka.z - Aa.z * bb) };
var fb = Va.y + (ra.y - Va.y) * $a / Wa;
db.y = Va.y >= ra.y ? Math.floor(fb * 1e4 + 1e-6) / 1e4 : Math.ceil(fb * 1e4 - 1e-6) / 1e4;
var gb = (ra.y - pa.y) / za, hb = h(db, eb);
eb.y = Math.floor(Math.min(pa.y, db.y - gb * hb) * 1e4 + 1e-6) / 1e4;
if (gb < 0) { eb.y = Math.ceil(Math.max(pa.y, db.y - gb * hb) * 1e4 - 1e-6) / 1e4; }
if (Math.abs(eb.y - pa.y) > 0.03) return;
if (sa && (gb >= 0 ? eb.y < sa.c.y : eb.y > sa.c.y)) return;
V.push({ trecho: String(na.id), vizinho: String(Ta.id), peca: String(ja.id), lateral: g(Ba) });
na[qa] = { x: db.x, y: db.y, z: db.z }; na[oa] = { x: eb.x, y: eb.y, z: eb.z }; Ta[Ua] = { x: db.x, y: db.y, z: db.z };
if (Ca) { var ib = []; Ca.forEach(function (jb) { var kb = jb.o[jb.k]; if (ib.indexOf(kb) >= 0) return; ib.push(kb); jb.o[jb.k] = { x: g(kb.x + Ca.v.x), y: kb.y, z: g(kb.z + Ca.v.z) }; }); }
if (sa) ya();
});
});
});
try {
var ga = j(R), ha = {};
ga.forEach(function (ja) { [ja.p1, ja.p2].forEach(function (ka) { var la = Math.round(ka.x * 1e3) + "," + Math.round(ka.y * 1e3) + "," + Math.round(ka.z * 1e3); (ha[la] = ha[la] || []).push(ja); }); });
Object.keys(ha).forEach(function (ja) {
var ka = ha[ja]; if (ka.length !== 3 || !l[ka[0].sistema] || ka.some(function (Ra) { return Ra.sistema !== ka[0].sistema || _.indexOf(Ra) >= 0; })) return;
var la = ka[0].p1 && (i(ka[0].p1, ka[1].p1) || i(ka[0].p1, ka[1].p2) || i(ka[0].p1, ka[2].p1) || i(ka[0].p1, ka[2].p2)) ? ka[0].p1 : ka[0].p2;
var ma = ka.map(function (Ra) { var Sa = i(Ra.p1, la), Ta = Sa ? Ra.p2 : Ra.p1, Ua = Ta.x - la.x, Va = Ta.z - la.z, Wa = Ta.y - la.y, Xa = Math.hypot(Ua, Va); return { t: Ra, ini: Sa, F: Ta, dx: Ua / (Xa || 1), dz: Va / (Xa || 1), Lh: Xa, dy: Wa }; });
if (ma.some(function (Ra) { return !(Ra.Lh > 0.05) || Math.abs(Ra.dy) > 0.3 * Ra.Lh; })) return;
var na = -2, oa = null; for (var pa = 0; pa < 3; pa++) for (var qa = pa + 1; qa < 3; qa++) { var ra = ma[pa].dx * ma[qa].dx + ma[pa].dz * ma[qa].dz; if (-ra > na) { na = -ra; oa = [pa, qa]; } }
var sa = Math.acos(Math.max(-1, Math.min(1, na))) * 180 / Math.PI; if (!(sa > 0.3 && sa < 15)) return;
var ta = [0, 1, 2].filter(function (Ra) { return oa.indexOf(Ra) < 0; })[0], ua = ma[oa[0]].F, va = ma[oa[1]].F, wa = ma[ta], xa = wa.F;
if ($.some(function (Ra) { return Math.abs(Ra.x - la.x) <= 0.01 && Math.abs(Ra.z - la.z) <= 0.01 && Math.abs(Ra.y - la.y) <= 0.05; }) || _.some(function (Ra) { return i(Ra.p1, la) || i(Ra.p2, la); })) return;
var ya = va.x - ua.x, za = va.z - ua.z, Aa = -wa.dx, Ba = -wa.dz, Ca = ya * Ba - za * Aa; if (Math.abs(Ca) < 1e-9) return;
var Da = ((xa.x - ua.x) * Ba - (xa.z - ua.z) * Aa) / Ca, Ea = ((xa.x - ua.x) * za - (xa.z - ua.z) * ya) / Ca;
if (!(Da > 0.02 && Da < 0.98) || !(Ea > 0.05)) return;
var Fa = { x: g(ua.x + ya * Da), z: g(ua.z + za * Da) };
if (Math.hypot(Fa.x - la.x, Fa.z - la.z) > 0.30) return;
var Ga = Math.abs(wa.dy) / wa.Lh, Ha = Math.hypot(Fa.x - xa.x, Fa.z - xa.z), Ia = wa.t, Ja = i(Ia.p1, xa);
var Ka = Ja ? xa.y - Ga * Ha : xa.y + Ga * Ha;
var La = Math.hypot(Fa.x - ua.x, Fa.z - ua.z), Ma = Math.hypot(va.x - Fa.x, va.z - Fa.z);
var Na = Math.abs(Ka - ua.y) / La, Oa = Math.abs(Ka - va.y) / Ma, Pa = Math.min(ma[oa[0]].Lh > 0 ? Math.abs(ma[oa[0]].dy) / ma[oa[0]].Lh : 1, ma[oa[1]].Lh > 0 ? Math.abs(ma[oa[1]].dy) / ma[oa[1]].Lh : 1);
if (Na < Pa - 0.0005 || Oa < Pa - 0.0005) return;
var Qa = { x: Fa.x, y: g(Ka), z: Fa.z };
ma.forEach(function (Ra) { Ra.t[Ra.ini ? "p1" : "p2"] = { x: Qa.x, y: Qa.y, z: Qa.z }; });
V.push({ trecho: String(wa.t.id), juncao: Math.round(sa * 100) / 100, desloc: g(Math.hypot(Fa.x - la.x, Fa.z - la.z)) });
});
} catch (ja) {}
try {
var ia = a.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (ja) { return null; } })() : null);
if (ia && ia.peca) Y.forEach(function (ja) {
var ka = {}; Object.keys(ja).forEach(function (la) { ka[la] = ja[la]; }); ka.x = f(ja.x, 0); ka.y = f(ja.y, 0); ka.z = f(ja.z, 0);
j(R).forEach(function (la) {
if (_.indexOf(la) >= 0 || !l[la.sistema]) return;
["p1", "p2"].forEach(function (ma) {
var na = la[ma], oa = la[ma === "p1" ? "p2" : "p1"], pa = Math.hypot(oa.x - na.x, oa.z - na.z);
if (!(pa > 0.05) || Math.abs(oa.y - na.y) > pa) return;
var qa = h(na, ka); if (!(qa > 0.01) || qa > ba(ja) + 1e-6) return;
var ra = Math.abs((ka.x - na.x) * (oa.z - na.z) - (ka.z - na.z) * (oa.x - na.x)) / pa; if (ra > 0.002) return;
if ((oa.x - na.x) * (na.x - ka.x) + (oa.z - na.z) * (na.z - ka.z) <= 0) return;
var sa = null; try { sa = ia.peca(ka, [{ trecho: String(la.id), lado: ma === "p1" ? 0 : 1, dn: la.dn, ponto: na, dir: [oa.x - na.x, oa.y - na.y, oa.z - na.z], saida: false }], {}); } catch (wa) { sa = null; }
var ta = sa && (sa.portas || []).filter(function (wa) { return String(wa.trecho) === String(la.id) && wa.raio != null; })[0]; if (!ta) return;
var ua = qa - ta.raio; if (!(ua > 0.002 && ua < 0.08)) return;
var va = ua / pa;
la[ma] = { x: g(na.x - (oa.x - na.x) * va), y: g(na.y - (oa.y - na.y) * va), z: g(na.z - (oa.z - na.z) * va) };
V.push({ trecho: String(la.id), peca: String(ja.id), boca: g(ua) });
});
});
});
} catch (ja) {}
return { ops: R, ajustes: V, apagar: W };
}
function n(R, S) {
var T = [], U = [];
(function Z(_) { (_ || []).forEach(function ($) { if (!$) return; if ($.op === "lote") Z($.ops); else if ($.op === "trecho") U.push({ op: $, lista: _ }); }); })(R);
function V(Z) { var _ = U.filter(function ($) { return String($.op.id) === String(Z); }); return _.length ? _[_.length - 1] : null; }
var W = {}, X = {}, Y = {};
(function Z(_) { (_ || []).forEach(function ($) { if (!$) return; if ($.op === "lote") Z($.ops); else if ($.op !== "trecho") { if ($.id != null && $.op !== "instAlterar" && $.op !== "apagar") Y[String($.id)] = 1; if ($.trecho != null) { W[String($.trecho)] = 1; if ($.novoId != null) X[String($.novoId)] = String($.trecho); } } }); })(R);
(S || []).forEach(function (Z) {
if (!Z || Z.tipo !== "luva" || Z.juntaDe != null || Z.forcada || !Z.ramos || Z.ramos.length !== 2) return;
var _ = V(Z.ramos[0]), $ = V(Z.ramos[1]);
var aa = !_ && X[Z.ramos[0]] ? 0 : (!$ && X[Z.ramos[1]] ? 1 : -1);
if (aa >= 0) { var ba = V(X[Z.ramos[aa]]); if (aa === 0) { _ = ba; } else { $ = _; _ = ba; } if (_ && $ && _.op === $.op) return; if (_ && $ && !i(_.op.p2, { x: f(Z.x, 0), y: f(Z.y, 0), z: f(Z.z, 0) })) return; }
if (!_ || !$) return;
var ca = { x: f(Z.x, 0), y: f(Z.y, 0), z: f(Z.z, 0) }, da = _.op, ea = $.op;
if (i(da.p1, ca) && i(ea.p2, ca)) { var fa = da; da = ea; ea = fa; var ga = _; _ = $; $ = ga; }
if (!i(da.p2, ca) || !i(ea.p1, ca) || da.material !== ea.material || (aa < 0 && Math.abs(f(da.dn, 0) - f(ea.dn, 0)) > 0.5) || da.sistema !== ea.sistema) return;
if (aa >= 0 ? (da !== _.op || W[String(ea.id)] || Y[String(ea.id)] || da.pecaFim || ea.pecaIni) : (W[String(da.id)] || da.pecaIni || da.pecaFim || ea.pecaIni)) return;
if ((da.rede != null) !== (ea.rede != null) || (da.rede != null && String(da.rede) !== String(ea.rede))) return;
var ha = function (pa, qa, ra) { var sa = ra.x - qa.x, ta = ra.y - qa.y, ua = ra.z - qa.z, va = sa * sa + ta * ta + ua * ua; if (!(va > 0)) return { s: -1, d: 1e9 }; var wa = ((pa.x - qa.x) * sa + (pa.y - qa.y) * ta + (pa.z - qa.z) * ua) / va; return { s: wa, d: Math.hypot(qa.x + sa * wa - pa.x, qa.y + ta * wa - pa.y, qa.z + ua * wa - pa.z) }; };
var ia = function (pa, qa) { var ra = ha(pa, qa.p1, qa.p2); return ra.s > 1e-3 && ra.s < 1 - 1e-3 && ra.d <= 0.02 ? ra.d : -1; };
var ja = []; U.forEach(function (pa) { var qa = pa.op; if (qa !== da && qa !== ea) ja.push(qa.p1, qa.p2); });
(S || []).forEach(function (pa) { if (pa && pa !== Z && pa.tipo !== "luva") ja.push({ x: f(pa.x, 1e9), y: f(pa.y, 1e9), z: f(pa.z, 1e9) }); });
var ka = ja.some(function (pa) { var qa = Math.max(ia(pa, da), ia(pa, ea)); if (qa < 0) return false; var ra = ha(pa, da.p1, ea.p2); return !(ra.s > 0 && ra.s < 1 && ra.d <= Math.min(qa + 0.001, 0.02)); });
if (ka) return;
var la = da.continua === "p1" || da.continua === "ambos", ma = ea.continua === "p2" || ea.continua === "ambos";
if (aa >= 0) {
da.p2 = { x: ea.p2.x, y: ea.p2.y, z: ea.p2.z }; if (ea.pecaFim) da.pecaFim = ea.pecaFim; if (ea.ap != null && da.ap == null) da.ap = ea.ap;
if (la && ma) da.continua = "ambos"; else if (la) da.continua = "p1"; else if (ma) da.continua = "p2"; else delete da.continua;
var na = $.lista.indexOf(ea); if (na >= 0) $.lista.splice(na, 1);
(function pa(qa) { for (var ra = qa.length - 1; ra >= 0; ra--) { if (!qa[ra]) continue; if (qa[ra].op === "lote") pa(qa[ra].ops || []); else if (qa[ra].op === "instAlterar" && String(qa[ra].id) === String(ea.id)) qa.splice(ra, 1); } })(R);
U = U.filter(function (pa) { return pa.op !== ea; }); T.push({ fica: String(da.id), saiu: String(ea.id), x: ca.x, y: ca.y, z: ca.z }); return;
}
ea.p1 = { x: da.p1.x, y: da.p1.y, z: da.p1.z };
if (la && ma) ea.continua = "ambos"; else if (la) ea.continua = "p1"; else if (ma) ea.continua = "p2"; else delete ea.continua;
if (da.ap != null && ea.ap == null) ea.ap = da.ap;
var oa = _.lista.indexOf(da); if (oa >= 0) { if (da.kitVirado) _.lista.splice(oa, 1, { op: "apagar", id: da.id }); else _.lista.splice(oa, 1); }
U = U.filter(function (pa) { return pa.op !== da; });
T.push({ fica: String(ea.id), saiu: String(da.id), x: ca.x, y: ca.y, z: ca.z });
});
return T;
}
var o = 1e-6;
var p = 0.01;
var q = 0.03;
var r = 0.002;
var s = 1.2;
var t = 0.03;
var u = [1.6, 1.4, 1.25, 1.12, 0.88, 0.75, 0.62, 0.5, 0.38];
var v = [0.04, 0.08, 0.12, 0.16, 0.24, -0.04, -0.08, -0.12, -0.16, -0.24];
function w(R, S) { return { x: R.x - S.x, y: R.y - S.y, z: R.z - S.z }; }
function x(R, S) { return Math.hypot(S.x - R.x, S.z - R.z); }
function y(R, S) { var T = x(R, S) || 1; return { x: (S.x - R.x) / T, z: (S.z - R.z) / T }; }
function z(R) { return { x: R.x, y: R.y, z: R.z }; }
function A(R, S) { return Math.abs(R.x - S.x) <= b && Math.abs(R.z - S.z) <= b && Math.abs(R.y - S.y) <= b * 5; }
function B(R) { return Math.abs(R.p2.y - R.p1.y) < x(R.p1, R.p2); }
function C(R, S) { var T = Math.pow(R.p2.x - R.p1.x, 2) + Math.pow(R.p2.z - R.p1.z, 2); if (!(T > 0)) return R.p1.y; var U = ((S.x - R.p1.x) * (R.p2.x - R.p1.x) + (S.z - R.p1.z) * (R.p2.z - R.p1.z)) / T; return R.p1.y + U * (R.p2.y - R.p1.y); }
function D(R, S, T, U) { var V = S.x * U.z - S.z * U.x; if (Math.abs(V) < 1e-9) return null; var W = T.x - R.x, X = T.z - R.z, Y = (W * U.z - X * U.x) / V; return { x: R.x + S.x * Y, z: R.z + S.z * Y }; }
function E(R, S) {
var T = S.BimInst, U = S.HidGeo, V = T.novoEstado(), W = {};
R.forEach(function (ea) { try { T.aplicarOp(V, ea); } catch (fa) {} });
(S.pecas || []).forEach(function (ea) { try { var fa = {}; Object.keys(ea).forEach(function (ga) { fa[ga] = ea[ga]; }); fa.op = "peca"; T.aplicarOp(V, fa); } catch (ga) {} });
var X = { caixas: [], familias: S.familias || [], instalacoes: T.fechar(V) }, Y = null;
try { Y = T.rede(X, S.avaliarFam); } catch (ea) { return null; }
var Z = {}, _ = {}, $ = {}, aa = {}, ba = [];
Y.trechos.forEach(function (ea) { Z[ea.id] = ea; });
Y.conexoes.forEach(function (ea) { var fa = ea.x + "," + ea.y + "," + ea.z + "|" + ea.sistema; if (!aa[fa]) { aa[fa] = []; ba.push(fa); } aa[fa].push(ea); });
ba.forEach(function (ea) {
var fa = null; try { fa = (U.noMemo || U.no)(aa[ea], Z, { tol: T.TOL }); } catch (ga) { fa = null; }
if (!fa) return;
Object.keys(fa.recuos).forEach(function (ga) { _[ga] = Math.max(_[ga] || 0, fa.recuos[ga]); });
Object.keys(fa.faces || {}).forEach(function (ga) { $[ga] = Math.max($[ga] || 0, fa.faces[ga]); });
});
var ca = a.HidCI || (typeof require === "function" ? (function () { try { return require("./hidcigeo.js"); } catch (ea) { return null; } })() : null);
Y.pecas.forEach(function (ea) {
if (!/^(ralo_|caixa_sifonada|caixa_inspecao)/.test(ea.peca)) return;
var fa = Y.ligacoes.filter(function (ha) { return ha.tipo === "peca" && ha.alvo === ea.id; }).map(function (ha) {
var ia = Z[ha.trecho]; if (!ia) return null;
var ja = Math.hypot(ia.p1.x - ha.x, ia.p1.y - ha.y, ia.p1.z - ha.z) <= Math.hypot(ia.p2.x - ha.x, ia.p2.y - ha.y, ia.p2.z - ha.z) ? 0 : 1, ka = ja ? ia.p2 : ia.p1, la = ja ? ia.p1 : ia.p2;
return { trecho: ia.id, lado: ja, dn: ia.dn, ponto: ka, dir: [la.x - ka.x, la.y - ka.y, la.z - ka.z], saida: la.y < ka.y - 1e-4 && Math.abs(la.y - ka.y) < Math.hypot(la.x - ka.x, la.z - ka.z) };
}).filter(Boolean);
var ga = null; try { ga = ea.peca === "caixa_inspecao" ? (ca && ca.geo ? ca.geo(ea, fa, {}) : null) : U.peca(ea, fa, {}); } catch (ha) { ga = null; }
if (!ga) return;
ga.portas.forEach(function (ha) {
var ia = Z[ha.trecho]; if (!ia) return;
var ja = ha.lado ? ia.p2 : ia.p1, ka = ha.lado ? ia.p1 : ia.p2, la = [ka.x - ja.x, ka.y - ja.y, ka.z - ja.z], ma = Math.hypot(la[0], la[1], la[2]); if (!(ma > 0)) return;
la = [la[0] / ma, la[1] / ma, la[2] / ma];
var na = null;
if (ha.raio != null) { var oa = ja.x - ha.centro[0], pa = ja.z - ha.centro[2], qa = la[0] * la[0] + la[2] * la[2], ra = oa * la[0] + pa * la[2], sa = oa * oa + pa * pa - ha.raio * ha.raio; if (qa > 1e-9 && ra * ra - qa * sa >= 0) na = (-ra + Math.sqrt(ra * ra - qa * sa)) / qa; }
else if (ha.recuoAbs && Math.abs(la[1]) > 1e-6) na = (ha.recuoAbs[1] - ja.y) / la[1];
if (na != null && na > 0 && na < ma - 0.01) { var ta = ha.trecho + ":" + ha.lado; _[ta] = Math.max(_[ta] || 0, na); }
});
});
var da = {}; (Y.juntas || []).forEach(function (ea) { if (ea.junta === "direta") da[ea.trecho + ":" + ea.lado] = 1; });
Y.trechos.forEach(function (ea) {
var fa = _[ea.id + ":0"], ga = _[ea.id + ":1"]; if (!(fa > 0) || !(ga > 0)) return;
var ha = null; try { ha = U.cotasConexao(ea.material, "luva", ea.dn); } catch (qa) { ha = null; } if (!ha) return;
var ia = Math.hypot(ea.p2.x - ea.p1.x, ea.p2.y - ea.p1.y, ea.p2.z - ea.p1.z), ja = f(ha.pb2 || ha.pb, 0) / 1000, ka;
var la = da[ea.id + ":0"] ? 0 : (da[ea.id + ":1"] ? 1 : -1);
if (la >= 0) { var ma = ea.id + ":" + la, na = la ? fa : ga, oa = ((_[ma] || 0) + ($[ma] || _[ma] || 0)) / 2, pa = ia - oa; ka = Math.max(na - pa, pa - na - f(ha.pb, 0) / 1000); }
else ka = 2 * ja - r - (ia - fa - ga);
W[ea.id] = ka;
});
return W;
}
var F = 0.15;
function G(R, S, T, U) {
var V = {}, W = {}, X = {}, Y = [], Z = [];
R.trechos.forEach(function (_) { V[_.id] = _; });
R.conexoes.forEach(function (_) { var $ = _.x + "," + _.y + "," + _.z + "|" + _.sistema; if (!X[$]) { X[$] = []; Y.push($); } X[$].push(_); });
if (U) W = U;
else Y.forEach(function (_) { var $ = null; try { $ = (T.noMemo || T.no)(X[_], V, { tol: S.TOL }); } catch (aa) { $ = null; } if (!$) return; Object.keys($.recuos).forEach(function (aa) { W[aa] = Math.max(W[aa] || 0, $.recuos[aa]); }); });
R.conexoes.forEach(function (_) {
if (!/^(te|juncao|cruzeta)/.test(String(_.tipo)) || !_.ramos || _.ramos.length < 2 || _.juntaDe != null) return;
var $ = { x: _.x, y: _.y, z: _.z }, aa = null;
_.ramos.forEach(function (ia) { var ja = V[ia]; if (!ja) return; var ka = Math.hypot(ja.p1.x - $.x, ja.p1.y - $.y, ja.p1.z - $.z), la = Math.hypot(ja.p2.x - $.x, ja.p2.y - $.y, ja.p2.z - $.z); if (ka > 0.02 && la > 0.02) aa = ja; });
if (!aa) return;
if (Math.abs(aa.p2.y - aa.p1.y) >= Math.hypot(aa.p2.x - aa.p1.x, aa.p2.z - aa.p1.z)) return;
var ba = {}, ca = {}, da = {}, ea = {};
Object.keys(aa).forEach(function (ia) { ba[ia] = aa[ia]; ca[ia] = aa[ia]; });
ba.id = aa.id + "#a"; ba.p2 = $; ca.id = aa.id + "#b"; ca.p1 = $;
Object.keys(V).forEach(function (ia) { da[ia] = V[ia]; }); da[ba.id] = ba; da[ca.id] = ca;
Object.keys(_).forEach(function (ia) { ea[ia] = _[ia]; });
ea.ramos = []; _.ramos.forEach(function (ia) { if (ia === aa.id) { ea.ramos.push(ba.id); ea.ramos.push(ca.id); } else ea.ramos.push(ia); });
var fa = null; try { fa = (T.noMemo || T.no)([ea], da, { tol: S.TOL }); } catch (ia) { fa = null; } if (!fa) return;
var ga = null; try { ga = T.cotasConexao(aa.material, "luva", aa.dn); } catch (ia) { ga = null; } if (!ga) return;
var ha = f(ga.pb2 || ga.pb, 0) / 1000;
[[0, ba], [1, ca]].forEach(function (ia) {
var ja = ia[0], ka = ia[1], la = ja ? aa.p2 : aa.p1, ma = W[aa.id + ":" + ja], na = fa.recuos[ka.id + ":" + (ja ? 0 : 1)];
if (!(ma > 0) || !(na >= 0)) return;
var oa = R.conexoes.filter(function (ra) { return ra !== _ && /^juncao/.test(String(ra.tipo)) && ra.juntaDe == null && ra.ramos && ra.ramos.indexOf(aa.id) >= 0 && Math.hypot(ra.x - la.x, ra.y - la.y, ra.z - la.z) <= 0.02; })[0];
if (!oa) return;
var pa = Math.hypot(la.x - $.x, la.y - $.y, la.z - $.z), qa = ma + na + 2 * ha - r;
Z.push({ trecho: String(aa.id), conexao: String(_.id), no: $, lado: ja, L: pa, preciso: qa, folga: pa - qa });
});
});
return Z;
}
function H(R, S) {
var T = S.BimInst, U = T.novoEstado();
R.forEach(function (V) { try { T.aplicarOp(U, V); } catch (W) {} });
(S.pecas || []).forEach(function (V) { try { var W = {}; Object.keys(V).forEach(function (X) { W[X] = V[X]; }); W.op = "peca"; T.aplicarOp(U, W); } catch (X) {} });
try { return T.rede({ caixas: [], familias: S.familias || [], instalacoes: T.fechar(U) }, S.avaliarFam); } catch (V) { return null; }
}
function I(R, S) { var T = H(R, S); return T ? G(T, S.BimInst || a.BimInst, S.HidGeo || a.HidGeo) : null; }
function J(R, S, T, U) {
function V(ha, ia) { return { x: ha.x - ia.x, y: ha.y - ia.y, z: ha.z - ia.z }; } function W(ha, ia) { return ha.x * ia.x + ha.y * ia.y + ha.z * ia.z; }
var X = V(S, R), Y = V(U, T), Z = V(R, T), _ = W(X, X), $ = W(Y, Y), aa = W(Y, Z), ba, ca;
if (_ < 1e-12 && $ < 1e-12) return Math.sqrt(W(Z, Z));
if (_ < 1e-12) { ba = 0; ca = Math.max(0, Math.min(1, aa / $)); }
else { var da = W(X, Z); if ($ < 1e-12) { ca = 0; ba = Math.max(0, Math.min(1, -da / _)); } else { var ea = W(X, Y), fa = _ * $ - ea * ea; ba = fa > 1e-12 ? Math.max(0, Math.min(1, (ea * aa - da * $) / fa)) : 0; ca = (ea * ba + aa) / $; if (ca < 0) { ca = 0; ba = Math.max(0, Math.min(1, -da / _)); } else if (ca > 1) { ca = 1; ba = Math.max(0, Math.min(1, (ea - da) / _)); } } }
var ga = { x: R.x + X.x * ba - T.x - Y.x * ca, y: R.y + X.y * ba - T.y - Y.y * ca, z: R.z + X.z * ba - T.z - Y.z * ca };
return Math.sqrt(W(ga, ga));
}
function K(R, S) {
var T = Infinity;
R.forEach(function (U) { S.forEach(function (V) { if (!/^agua/.test(String(V.sistema || "")) || !V.p1 || !V.p2) return; T = Math.min(T, J(U.p1, U.p2, V.p1, V.p2) - f(U.dn, 0) / 2000 - Math.max(f(V.dn, 0), 50) / 2000); }); });
return T;
}
function L(R, S, T) {
var U = [], V = T || function () { return true; };
function W(Ya) { return { x: Ya.x, y: Ya.y, z: Ya.z }; }
function X(Ya) { return Math.round(Ya * 10000) / 10000; }
function Y(Ya, Za) { return Math.hypot(Ya.x - Za.x, Ya.y - Za.y, Ya.z - Za.z) <= 0.005; }
function Z(Ya, Za) { var _a = Za.p2.x - Za.p1.x, $a = Za.p2.y - Za.p1.y, ab = Za.p2.z - Za.p1.z, bb = _a * _a + $a * $a + ab * ab; if (!(bb > 0) || Y(Ya, Za.p1) || Y(Ya, Za.p2)) return false; var cb = ((Ya.x - Za.p1.x) * _a + (Ya.y - Za.p1.y) * $a + (Ya.z - Za.p1.z) * ab) / bb; return cb > 0 && cb < 1 && Math.hypot(Ya.x - Za.p1.x - _a * cb, Ya.y - Za.p1.y - $a * cb, Ya.z - Za.p1.z - ab * cb) <= 0.005; }
for (var _ = 0; _ < 4; _++) {
var $ = I(R, S); if (!$) break;
var aa = $.filter(function (Ya) { return Ya.folga < -1e-6; })[0]; if (!aa) break;
var ba = R.filter(function (Ya) { return String(Ya.id) === aa.trecho; })[0], ca = aa.no; if (!ba) break;
var da = R.filter(function (Ya) { return Ya.tomada != null && String(Ya.tomada) === aa.trecho && Y(Ya.p1, ca) && V(Ya); })[0]; if (!da) break;
var ea = [da], fa = [da], ga = false;
while (fa.length && !ga) {
var ha = fa.pop();
[ha.p1, ha.p2].forEach(function (Ya) {
if (ha === da && Ya === ha.p1) return;
R.forEach(function (Za) { if (Za === ha || Za === ba || ea.indexOf(Za) >= 0) return; if (!(Y(Za.p1, Ya) || Y(Za.p2, Ya))) return; if (Za.sistema !== "ventilacao" || !V(Za)) { ga = true; return; } ea.push(Za); fa.push(Za); });
});
}
var ia = ea.some(function (Ya) { return Ya !== da && Ya.continua; });
if (da.continua !== "p1" && da.continua !== "ambos") ga = true;
if (ga) break;
var ja = aa.lado ? ba.p2 : ba.p1, ka = aa.lado ? ba.p1 : ba.p2, la = Math.hypot(ka.x - ja.x, ka.y - ja.y, ka.z - ja.z);
var ma = (aa.preciso + 0.003) / la;
if (!(ma < 1) || (1 - ma) * la < 0.02) break;
if (ia && Math.hypot(ja.x + (ka.x - ja.x) * ma - ca.x, ja.z + (ka.z - ja.z) * ma - ca.z) > F) break;
var na = { x: X(ja.x + (ka.x - ja.x) * ma), y: X(ja.y + (ka.y - ja.y) * ma), z: X(ja.z + (ka.z - ja.z) * ma) }, oa = na.x - ca.x, pa = na.z - ca.z;
var qa = ea.map(function (Ya) { return { U: Ya, p1: W(Ya.p1), p2: W(Ya.p2) }; });
var ra = [], sa = [];
(S.pecas || []).concat(S.moveis || []).forEach(function (Ya) {
if (!Ya || Ya.sistema !== "ventilacao" || sa.indexOf(Ya) >= 0) return; sa.push(Ya);
if (ea.some(function (Za) { return [Za.p1, Za.p2].some(function (_a) { return !(Za === da && _a === Za.p1) && Y(_a, Ya); }); })) ra.push({ k: Ya, x: Ya.x, z: Ya.z });
});
var ta = ea.some(function (Ya) { return [Ya.p1, Ya.p2].some(function (Za) { if (Ya === da && Za === Ya.p1) return false; return R.some(function (_a) { return _a !== ba && ea.indexOf(_a) < 0 && _a.sistema === "ventilacao" && Z(Za, _a); }); }); });
if (!ta) ta = R.some(function (Ya) { return Ya !== ba && ea.indexOf(Ya) < 0 && Ya.sistema === "ventilacao" && [Ya.p1, Ya.p2].some(function (Za) { return ea.some(function (_a) { return _a !== da && Z(Za, _a); }); }); });
if (ta) {
var ua = ea.filter(function (Ya) { return Ya !== da && (Y(Ya.p1, da.p2) || Y(Ya.p2, da.p2)); }), va = ua.length === 1 ? ua[0] : null; if (!va) break;
var wa = !Y(va.p1, da.p2), xa = wa ? va.p2 : va.p1, ya = wa ? va.p1 : va.p2, za = ya.x - xa.x, Aa = ya.z - xa.z, Ba = Math.hypot(za, Aa), Ca = Math.hypot(oa, pa);
if (!(Ba > 0.2) || Math.abs(za * pa - Aa * oa) > 0.02 * Ba * Ca) break;
var Da = Math.hypot(za - oa, Aa - pa); if (Da < 0.2 || za * (za - oa) + Aa * (Aa - pa) <= 0) break;
var Ea = { x: X(xa.x + oa), y: X(ya.y - (ya.y - xa.y) * Da / Ba), z: X(xa.z + pa) };
da.p1 = W(na); da.p2 = W(Ea); if (wa) va.p2 = W(Ea); else va.p1 = W(Ea);
ra = [];
} else ea.forEach(function (Ya) {
if (Ya === da) { Ya.p1 = W(na); Ya.p2 = { x: X(Ya.p2.x + oa), y: Ya.p2.y, z: X(Ya.p2.z + pa) }; }
else { Ya.p1 = { x: X(Ya.p1.x + oa), y: Ya.p1.y, z: X(Ya.p1.z + pa) }; Ya.p2 = { x: X(Ya.p2.x + oa), y: Ya.p2.y, z: X(Ya.p2.z + pa) }; }
});
var Fa = 0.10, Ga = ea.filter(function (Ya) { return Math.hypot(Ya.p2.x - Ya.p1.x, Ya.p2.z - Ya.p1.z) <= 0.01 && Ya !== da; }), Ha = oa, Ia = pa;
if (!ta && Ga.length) {
var Ja = K(Ga, R);
if (Ja < Fa) {
var Ka = Ga.map(function (Ya) { return qa.filter(function (Za) { return Za.U === Ya; })[0]; }).map(function (Ya) { return { dn: Ya.U.dn, p1: Ya.p1, p2: Ya.p2 }; });
var La = ea.filter(function (Ya) { return Ya !== da && (Y(Ya.p1, da.p2) || Y(Ya.p2, da.p2)); }), Ma = La.length === 1 && Ga.indexOf(La[0]) < 0 ? La[0] : null;
if (Ma && K(Ka, R) > Ja) {
var Na = !Y(Ma.p1, da.p2), Oa = Na ? Ma.p2 : Ma.p1, Pa = Na ? Ma.p1 : Ma.p2, Qa = Pa.x - Oa.x, Ra = Pa.z - Oa.z, Sa = Math.hypot(Qa, Ra), Ta = (oa * Qa + pa * Ra) / Sa;
if (Sa - Ta >= 0.2) {
Ha = oa - Ta * Qa / Sa; Ia = pa - Ta * Ra / Sa;
var Ua = X(Pa.y - (Pa.y - Oa.y) * (Sa - Ta) / Sa), Va = function (Ya) { return { x: X(Ya.x - Ta * Qa / Sa), y: Ya.y, z: X(Ya.z - Ta * Ra / Sa) }; };
ea.forEach(function (Ya) { if (Ya === da) { Ya.p2 = { x: Ya.p2.x, y: Ua, z: Ya.p2.z }; return; } if (Ya !== Ma) { Ya.p1 = Va(Ya.p1); Ya.p2 = Va(Ya.p2); return; } var Za = Va(Pa), _a = { x: Oa.x, y: Ua, z: Oa.z }; Ya.p1 = Na ? Za : _a; Ya.p2 = Na ? _a : Za; });
}
}
}
}
ra.forEach(function (Ya) { Ya.k.x = X(Ya.x + Ha); Ya.k.z = X(Ya.z + Ia); });
var Wa = I(R, S), Xa = !!Wa && Wa.every(function (Ya) { return Ya.folga >= -1e-6 || Ya.trecho !== aa.trecho; });
if (!Xa) { qa.forEach(function (Ya) { Ya.U.p1 = Ya.p1; Ya.U.p2 = Ya.p2; }); ra.forEach(function (Ya) { Ya.k.x = Ya.x; Ya.k.z = Ya.z; }); break; }
U.push({ trecho: aa.trecho, tomada: String(da.id), de: Math.round(aa.L * 1000) / 1000, para: Math.round(aa.preciso * 1000) / 1000 });
}
return U;
}
function M(R, S) {
S = S || {};
var T = S.BimInst || a.BimInst, U = S.HidGeo || a.HidGeo;
var V = { ajustes: [], apagar: [] };
if (!T || !U || !U.no || !T.rede) return V;
var W = { BimInst: T, HidGeo: U, pecas: S.pecas || [], familias: S.familias || [], avaliarFam: S.avaliarFam };
W.moveis = R.filter(function (Da) { return Da && Da.op === "peca"; });
var X = j(R);
var Y = (S.fixos || []).filter(function (Da) { return Da && Da.op === "trecho" && Da.p1 && Da.p2; });
var Z = (S.pontos || []).filter(function (Da) { return Da && isFinite(f(Da.x, NaN)); }).map(function (Da) { return { x: f(Da.x, 0), y: f(Da.y, 0), z: f(Da.z, 0) }; });
R.forEach(function (Da) { if (Da && Da.op !== "trecho" && isFinite(f(Da.x, NaN)) && isFinite(f(Da.y, NaN))) Z.push({ x: f(Da.x, 0), y: f(Da.y, 0), z: f(Da.z, 0) }); });
(W.pecas || []).forEach(function (Da) { if (isFinite(f(Da.x, NaN))) Z.push({ x: f(Da.x, 0), y: f(Da.y, 0), z: f(Da.z, 0) }); });
function _(Da) { return (W.pecas || []).some(function (Ea) { var Fa = Ea.hub; return /^ralo_/.test(String(Ea.peca)) && Fa && Math.hypot(Da.x - Fa.x, Da.z - Fa.z) <= f(Fa.r, 0) + 1e-4 && Da.y <= f(Fa.yTop, 0) + 1e-4 && Da.y >= f(Fa.yBot, 0) - 1e-4; }); }
function $(Da) { return (W.pecas || []).some(function (Ea) { var Fa = Ea.hub; return Fa && Math.hypot(Da.x - Fa.x, Da.z - Fa.z) <= f(Fa.r, 0) + 1e-4 && Da.y <= f(Fa.yTop, 0) + 1e-4 && Da.y >= f(Fa.yBot, 0) - 1e-4; }); }
function aa() { return X.filter(function (Da) { return V.apagar.indexOf(String(Da.id)) < 0; }); }
function ba() { return aa().concat(Y); }
function ca(Da) {
var Ea = [], Fa = [];
aa().forEach(function (Ja) { if (A(Ja.p1, Da)) { Ea.push(Ja); Fa.push("p1"); } else if (A(Ja.p2, Da)) { Ea.push(Ja); Fa.push("p2"); } });
var Ga = Y.some(function (Ja) { return A(Ja.p1, Da) || A(Ja.p2, Da); }) || Z.some(function (Ja) { return Math.abs(Ja.x - Da.x) <= 0.01 && Math.abs(Ja.z - Da.z) <= 0.01 && Math.abs(Ja.y - Da.y) <= 0.05; });
var Ha = ba().some(function (Ja) { if (A(Ja.p1, Da) || A(Ja.p2, Da)) return false; var Ka = Math.pow(Ja.p2.x - Ja.p1.x, 2) + Math.pow(Ja.p2.y - Ja.p1.y, 2) + Math.pow(Ja.p2.z - Ja.p1.z, 2); if (!(Ka > 0)) return false; var La = ((Da.x - Ja.p1.x) * (Ja.p2.x - Ja.p1.x) + (Da.y - Ja.p1.y) * (Ja.p2.y - Ja.p1.y) + (Da.z - Ja.p1.z) * (Ja.p2.z - Ja.p1.z)) / Ka; if (La <= 0.001 || La >= 0.999) return false; return Math.hypot(Ja.p1.x + La * (Ja.p2.x - Ja.p1.x) - Da.x, Ja.p1.y + La * (Ja.p2.y - Ja.p1.y) - Da.y, Ja.p1.z + La * (Ja.p2.z - Ja.p1.z) - Da.z) <= 0.01; });
if (!Ga) Ga = $(Da);
if (!Ga) Ga = Ea.some(function (Ja, Ka) { var La = Ja.continua; return La === "ambos" || La === Fa[Ka]; });
if (!Ga) { var Ia = f(T.TOL, 0.02); Ga = ba().some(function (Ja) { return [Ja.p1, Ja.p2].some(function (Ka) { if (A(Ka, Da)) return false; var La = Math.hypot(Ka.x - Da.x, Ka.y - Da.y, Ka.z - Da.z); return La <= Ia + 1e-9; }); }); }
return { ts: Ea, lados: Fa, preso: Ga || Ha, passante: Ha, presoReal: Ga };
}
function da(Da, Ea) {
var Fa = ca(Ea); if (Fa.preso) return null;
var Ga = Fa.ts.filter(function (Pa) { return Pa !== Da; });
if (Ga.length === 1) { var Ha = Ga[0]; if (!B(Ha) || Ha.sistema !== Da.sistema) return null; var Ia = A(Ha.p1, Ea) ? Ha.p2 : Ha.p1;
if ($(Ia) && !(A(Ha.p2, Ia) && (Ha.sistema === "esgoto" || Ha.sistema === "pluvial")) && !(A(Ha.p1, Ia) && _(Ia))) return null; return { ref: Ha, far: Ia, junc: false, trechos: [Ha], u: y(Ea, Ia), L: x(Ea, Ia) }; }
if (Ga.length === 2) {
var Ja = Ga[0], Ka = Ga[1]; if (!B(Ja) || !B(Ka) || Ja.sistema !== Da.sistema || Ka.sistema !== Da.sistema) return null;
var La = A(Ja.p1, Ea) ? Ja.p2 : Ja.p1, Ma = A(Ka.p1, Ea) ? Ka.p2 : Ka.p1, Na = y(Ea, La), Oa = y(Ea, Ma);
if (Na.x * Oa.x + Na.z * Oa.z > -0.999) return null;
return { ref: Ja, far: La, far2: Ma, junc: true, trechos: [Ja, Ka], u: Na, L: x(Ea, La), L2: x(Ea, Ma) };
}
return null;
}
function ea(Da, Ea, Fa) { var Ga = (Fa.x - Ea.x) * Da.u.x + (Fa.z - Ea.z) * Da.u.z; if (Ga > 0) return Ga < Da.L - t; if (Ga < 0 && Da.junc) return -Ga < Da.L2 - t; return true; }
function fa(Da, Ea, Fa) { aa().forEach(function (Ga) { ["p1", "p2"].forEach(function (Ha) { if (A(Ga[Ha], Da)) { Fa.push({ t: Ga, k: Ha, v: z(Ga[Ha]) }); Ga[Ha] = { x: g(Ea.x), y: g(Ea.y), z: g(Ea.z) }; } }); }); }
function ga(Da, Ea) { for (var Fa = Da.length - 1; Fa >= 0; Fa--) Da[Fa].t[Da[Fa].k] = Da[Fa].v; Ea.forEach(function () { V.apagar.pop(); }); }
function ha(Da, Ea) {
return Da.every(function (Fa, Ga) {
if (V.apagar.indexOf(String(Fa.id)) >= 0) return true;
var Ha = x(Fa.p1, Fa.p2); if (Math.hypot(Ha, Fa.p1.y - Fa.p2.y) < t / 2) return false; if (Ha < 1e-4) return true;
var Ia = Fa.p1.y - Fa.p2.y, Ja = Ea[Ga];
if (Fa.sistema === "esgoto" || Fa.sistema === "pluvial") { var Ka = T.declMinDn ? T.declMinDn(Fa.sistema, Fa.dn) / 100 : 0.01; var La = Ia / Ha >= Math.min(Ka, Ja) - o; return La; }
if (Fa.sistema === "ventilacao") { if (Ja === 0) return true; if (Ia * Ja < -1e-6) return false; return Math.abs(Ia / Ha) >= Math.min(p, Math.abs(Ja)) - o; }
return true;
});
}
function ia(Da) {
var Ea = [];
Da.forEach(function (Fa) {
var Ga = Fa.t, Ha = Ga.sistema === "esgoto" || Ga.sistema === "pluvial"; if (Ea.indexOf(Ga) >= 0 || (!Ha && Ga.sistema !== "ventilacao")) return; Ea.push(Ga);
var Ia = x(Ga.p1, Ga.p2); if (Ia < 1e-4 || !B(Ga)) return;
var Ja, Ka;
if (Ha) { Ja = (T.declMinDn ? T.declMinDn(Ga.sistema, Ga.dn) / 100 : 0.01) * Ia - (Ga.p1.y - Ga.p2.y); Ka = [["p2", -1], ["p1", 1]]; }
else { var La = Ga.p2.y >= Ga.p1.y ? "p2" : "p1", Ma = La === "p2" ? "p1" : "p2"; Ja = p * Ia - Math.abs(Ga.p2.y - Ga.p1.y); Ka = [[Ma, -1], [La, 1]]; }
if (!(Ja > 0)) return;
Ka.some(function (Na) {
var Oa = Na[0], Pa = Na[1], Qa = z(Ga[Oa]), Ra = Qa.y + Pa * (Ja + 1e-4), Sa = ca(Qa); if (Sa.presoReal) return false;
var Ta = Sa.ts.filter(function (Va) { return Va !== Ga; });
var Ua = Ta.length ? Ta.every(function (Va) { if (B(Va)) return false; var Wa = A(Va.p1, Qa) ? Va.p2 : Va.p1; return Math.abs(Wa.y - Ra) > t * 2 && (Wa.y - Qa.y) * (Wa.y - Ra) > 0; })
: ba().some(function (Va) { if (Va === Ga || B(Va)) return false; if (Math.hypot(Va.p1.x - Qa.x, Va.p1.z - Qa.z) > 0.01) return false; var Wa = Math.min(Va.p1.y, Va.p2.y), Xa = Math.max(Va.p1.y, Va.p2.y); return Ra > Wa + 0.05 && Ra < Xa - 0.05 && Qa.y > Wa && Qa.y < Xa; });
if (!Ua) return false;
fa(Qa, { x: Qa.x, y: g(Ra), z: Qa.z }, Da);
return true;
});
});
}
function ja(Da, Ea, Fa, Ga) {
var Ha = Fa.x - Ea.x, Ia = Fa.y - Ea.y, Ja = Fa.z - Ea.z, Ka = Ha * Ha + Ia * Ia + Ja * Ja, La = []; if (!(Ka > 0)) return La;
Y.concat(aa()).forEach(function (Ma) {
if (Ma === Da || Ga.indexOf(Ma) >= 0) return;
[Ma.p1, Ma.p2].forEach(function (Na) {
var Oa = ((Na.x - Ea.x) * Ha + (Na.y - Ea.y) * Ia + (Na.z - Ea.z) * Ja) / Ka; if (Oa <= 1e-3 || Oa >= 1 - 1e-3) return;
if (Math.hypot(Ea.x + Ha * Oa - Na.x, Ea.y + Ia * Oa - Na.y, Ea.z + Ja * Oa - Na.z) <= 0.02) La.push({ q: Na, dono: Ma, sistema: Da.sistema });
});
});
return La;
}
function ka(Da, Ea, Fa) {
return aa().concat(Y).some(function (Ga) {
if (Ga === Ea || Ga.sistema !== Fa) return false;
if (A(Ga.p1, Da) || A(Ga.p2, Da)) return true;
var Ha = Ga.p2.x - Ga.p1.x, Ia = Ga.p2.y - Ga.p1.y, Ja = Ga.p2.z - Ga.p1.z, Ka = Ha * Ha + Ia * Ia + Ja * Ja; if (!(Ka > 0)) return false;
var La = ((Da.x - Ga.p1.x) * Ha + (Da.y - Ga.p1.y) * Ia + (Da.z - Ga.p1.z) * Ja) / Ka; if (La <= 1e-3 || La >= 1 - 1e-3) return false;
if (Math.min(La, 1 - La) * Math.sqrt(Ka) < f(T.TOL, 0.02)) return false;
return Math.hypot(Ga.p1.x + Ha * La - Da.x, Ga.p1.y + Ia * La - Da.y, Ga.p1.z + Ja * La - Da.z) <= 0.005;
});
}
function la(Da, Ea, Fa, Ga) { if ([Da.p1, Da.p2].some(function (Ha) { return A(Ha, Ea.p1) || A(Ha, Ea.p2); })) return Infinity; return J(Fa, Ga, Ea.p1, Ea.p2) - (f(Da.dn, 0) + f(Ea.dn, 0)) / 2000; }
function ma(Da, Ea) {
function Fa(Ga, Ha) { var Ia = Ha.p2.x - Ha.p1.x, Ja = Ha.p2.y - Ha.p1.y, Ka = Ha.p2.z - Ha.p1.z, La = Ia * Ia + Ja * Ja + Ka * Ka; if (!(La > 0)) return false; var Ma = ((Ga.x - Ha.p1.x) * Ia + (Ga.y - Ha.p1.y) * Ja + (Ga.z - Ha.p1.z) * Ka) / La; if (Ma <= 0 || Ma >= 1) return false; return Math.hypot(Ha.p1.x + Ia * Ma - Ga.x, Ha.p1.y + Ja * Ma - Ga.y, Ha.p1.z + Ka * Ma - Ga.z) <= 0.02; }
return [Da.p1, Da.p2].some(function (Ga) { return A(Ga, Ea.p1) || A(Ga, Ea.p2) || Fa(Ga, Ea); }) || [Ea.p1, Ea.p2].some(function (Ga) { return Fa(Ga, Da); });
}
function na(Da) { var Ea = ba(), Fa = Ea.filter(function (Ha) { return Ha !== Da && ma(Da, Ha); }), Ga = []; Fa.forEach(function (Ha) { Ea.forEach(function (Ia) { if (Ia !== Da && Fa.indexOf(Ia) < 0 && Ga.indexOf(Ia) < 0 && ma(Ha, Ia)) Ga.push(Ia); }); }); return Fa.concat(Ga); }
function oa(Da) {
return Da.some(function (Ea) {
var Fa = Ea.t; if (V.apagar.indexOf(String(Fa.id)) >= 0) return false;
var Ga = na(Fa);
return ba().some(function (Ha) {
if (Ha === Fa || Ga.indexOf(Ha) >= 0 || Da.some(function (Ja) { return Ja.t === Ha; })) return false;
var Ia = la(Fa, Ha, Fa.p1, Fa.p2); if (!(Ia < q)) return false;
return Ia < la(Fa, Ha, Ea.p1, Ea.p2) - 1e-4;
});
});
}
function pa(Da) {
var Ea = []; Da.forEach(function (Oa) { var Pa = Oa.t[Oa.k]; if (!Ea.some(function (Qa) { return Math.abs(Qa.x - Pa.x) <= b && Math.abs(Qa.z - Pa.z) <= b && Math.abs(Qa.y - Pa.y) <= 0.05; })) Ea.push(z(Pa)); });
for (var Fa = 0; Fa < 4; Fa++) {
var Ga = false;
for (var Ha = 0; Ha < Ea.length; Ha++) {
var Ia = Ea[Ha], Ja = -Infinity, Ka = Infinity, La = aa().filter(function (Oa) { return (Oa.sistema === "esgoto" || Oa.sistema === "pluvial") && B(Oa) && (A(Oa.p1, Ia) || A(Oa.p2, Ia)); });
if (!La.length) continue;
La.forEach(function (Oa) { var Pa = T.declMinDn ? T.declMinDn(Oa.sistema, Oa.dn) / 100 : 0.01, Qa = x(Oa.p1, Oa.p2); if (A(Oa.p2, Ia)) Ka = Math.min(Ka, Oa.p1.y - Pa * Qa); else Ja = Math.max(Ja, Oa.p2.y + Pa * Qa); });
var Ma = Math.min(Ka, Math.max(Ja, Ia.y)), Na = Math.floor(Ma * 1e4 + 1e-9) / 1e4;
if (Na < Ja - 1e-9) Na = Math.ceil(Ja * 1e4 - 1e-9) / 1e4;
if (Na > Ka + 1e-9 || Na < Ja - 1e-9) return false;
if (Math.abs(Na - Ia.y) > 1e-9) { fa(Ia, { x: Ia.x, y: Na, z: Ia.z }, Da); Ia.y = Na; Ga = true; }
}
if (!Ga) break;
}
return true;
}
function qa(Da) { var Ea = x(Da.p1, Da.p2); return Ea > 0 ? (Da.p1.y - Da.p2.y) / Ea : 0; }
function ra(Da) {
var Ea = ba().filter(function (Ja) { return Da.some(function (Ka) { return x(Ja.p1, Ka) <= s || x(Ja.p2, Ka) <= s; }); });
var Fa = E(Ea, W); if (!Fa) return null;
var Ga = {}; Ea.forEach(function (Ja) { if (Da.some(function (Ka) { return x(Ja.p1, Ka) <= s / 2 || x(Ja.p2, Ka) <= s / 2; })) Ga[Ja.id] = 1; });
var Ha = 0, Ia = 0; Object.keys(Fa).forEach(function (Ja) { if (!Ga[Ja]) return; if (Fa[Ja] > 0) { Ha++; Ia += Fa[Ja]; } });
return { ruins: Ha, soma: Ia };
}
function sa(Da, Ea, Fa, Ga) {
var Ha = z(Da.far), Ia = ca(Ha); if (Ia.preso || Ia.ts.length !== 3) return false;
var Ja = y(Ea, Ha), Ka = Ia.ts.filter(function (Ta) { return Ta !== Da.ref; });
var La = Ka.filter(function (Ta) { var Ua = A(Ta.p1, Ha) ? Ta.p2 : Ta.p1, Va = y(Ha, Ua); return Math.abs(Va.x * Ja.x + Va.z * Ja.z - 1) < 1e-3; })[0];
var Ma = Ka.filter(function (Ta) { return Ta !== La; })[0]; if (!La || !Ma || !B(La) || !B(Ma)) return false;
var Na = A(La.p1, Ha) ? La.p2 : La.p1; if (x(Ha, Na) - Fa < t * 3) return false;
var Oa = z(A(Ma.p1, Ha) ? Ma.p2 : Ma.p1), Pa = da(Ma, Oa); if (!Pa || Pa.junc) return false;
var Qa = { x: Ha.x + Ja.x * Fa, z: Ha.z + Ja.z * Fa }; Qa.y = C(La, Qa);
var Ra = y(Ha, Oa), Sa = D(Qa, Ra, Oa, Pa.u); if (!Sa || !ea(Pa, Oa, Sa)) return false;
Sa.y = C(Pa.ref, Sa);
fa(Oa, Sa, Ga); fa(Ha, Qa, Ga); return true;
}
function ta(Da) {
var Ea = [], Fa = z(Da.p1), Ga = z(Da.p2), Ha = da(Da, Fa), Ia = da(Da, Ga);
if (!B(Da)) return Ea;
var Ja = Da.sistema === "esgoto" || Da.sistema === "pluvial";
var Ka = Math.max(qa(Da), Ja && T.declMinDn ? T.declMinDn(Da.sistema, Da.dn) / 100 : 0), La = A(Da.p1, Fa);
function Ma(Ua, Va, Wa, Xa) {
if (!Ja) { Ua.y = C(Wa, Ua); Va.y = C(Xa, Va); return; }
var Ya = x(Ua, Va);
if (La) { Ua.y = C(Wa, Ua); Va.y = Ua.y - Ka * Ya; } else { Va.y = C(Xa, Va); Ua.y = Va.y - Ka * Ya; }
}
[[Fa, Ha, "p1"], [Ga, Ia, "p2"]].forEach(function (Ua) {
var Va = Ua[0], Wa = Ua[1]; if (!Wa || Wa.junc) return;
var Xa = ca(Wa.far); if (Xa.preso && !Xa.ts.length) return;
var Ya = Xa.ts.filter(function (eb) { return eb !== Wa.ref; });
var Za = y(Ua[2] === "p1" ? Ga : Fa, Va);
var _a = Ja && !Ya.length && Xa.passante && !Xa.presoReal;
var $a = _a || Ya.length >= 1 && Ya.every(function (eb) { if (!B(eb)) return true; var fb = A(eb.p1, Wa.far) ? eb.p2 : eb.p1, gb = y(Wa.far, fb); var hb = gb.x * Za.x + gb.z * Za.z; return Math.abs(hb + 1) < 1e-3 || Math.abs(hb - 1) < 1e-3 || (Da.sistema !== "agua_fria" && Da.sistema !== "agua_quente" && Math.abs(Math.abs(hb) - Math.SQRT1_2) < 1e-3); });
if (!$a) return;
var ab = Ua[2] === "p1" ? Ga : Fa, bb = Ua[2] === "p1" ? Ia : Ha; if (!bb) return;
var cb = y(ab, Va), db = D(Wa.far, cb, ab, bb.u); if (!db) return;
(_a ? [0, 0.1, 0.15, 0.2, 0.25, 0.3] : [0]).forEach(function (eb) {
Ea.push({ nome: (_a ? "entrada direta no tubo de queda" + (eb ? " (junção recuada " + Math.round(eb * 100) + " cm)" : "") : "come a perna") + " — sai " + Wa.ref.id, fazer: function (fb) {
var gb = { x: db.x, z: db.z }, hb = x(Wa.far, gb), ib = (Ua[2] === "p1") === La;
gb.y = Ja ? (ib ? Wa.far.y - Ka * hb : Wa.far.y + Ka * hb) : C(bb.ref, gb);
if (eb && !sa(bb, ab, eb, fb)) return null;
fa(ab, gb, fb); var jb = Wa.ref; fa(Va, z(Wa.far), fb); V.apagar.push(String(jb.id)); return [jb];
} });
});
});
if (!Ha || !Ia) return Ea;
var Na = Math.abs(Ha.u.x * Ia.u.z - Ha.u.z * Ia.u.x) < 1e-3;
if (Na) {
v.forEach(function (Ua) {
Ea.push({ nome: "desliza " + Math.round(Ua * 100) + " cm", fazer: function (Va) {
var Wa = Ha.u, Xa = { x: Fa.x + Wa.x * Ua, z: Fa.z + Wa.z * Ua }, Ya = { x: Ga.x + Wa.x * Ua, z: Ga.z + Wa.z * Ua };
if (!ea(Ha, Fa, Xa) || !ea(Ia, Ga, Ya)) return null;
Ma(Xa, Ya, Ha.ref, Ia.ref); fa(Fa, Xa, Va); fa(Ga, Ya, Va); return [];
} });
});
return Ea;
}
var Oa = D(Fa, Ha.u, Ga, Ia.u); if (!Oa) return Ea;
var Pa = x(Oa, Fa), Qa = x(Oa, Ga), Ra = y(Oa, Fa), Sa = y(Oa, Ga);
if (!(Pa > 1e-4) || !(Qa > 1e-4)) return Ea;
u.forEach(function (Ua) {
Ea.push({ nome: "chanfro × " + Ua, fazer: function (Va) {
var Wa = { x: Oa.x + Ra.x * Pa * Ua, z: Oa.z + Ra.z * Pa * Ua }, Xa = { x: Oa.x + Sa.x * Qa * Ua, z: Oa.z + Sa.z * Qa * Ua };
if (!ea(Ha, Fa, Wa) || !ea(Ia, Ga, Xa)) return null;
Ma(Wa, Xa, Ha.ref, Ia.ref); fa(Fa, Wa, Va); fa(Ga, Xa, Va); return [];
} });
});
if (!Ha.junc && !Ia.junc && !Ja) {
var Ta = Math.abs(Ra.x * Sa.x + Ra.z * Sa.z);
if (Ta < 0.05) Ea.push({ nome: "canto de 90° (sem o desvio)", fazer: function (Ua) {
var Va = { x: Oa.x, z: Oa.z }; Va.y = Ja ? (A(Da.p1, Fa) ? C(Ha.ref, Va) : C(Ia.ref, Va)) : C(Ha.ref, Va);
fa(Fa, Va, Ua); fa(Ga, Va, Ua); V.apagar.push(String(Da.id)); return [Da];
} });
}
return Ea;
}
function ua(Da, Ea) {
var Fa = [];
if (!(Ea > 0)) return Fa;
var Ga = Math.hypot(Da.p2.x - Da.p1.x, Da.p2.y - Da.p1.y, Da.p2.z - Da.p1.z); if (!(Ga > 1e-4)) return Fa;
var Ha = !B(Da); if (Ha && Da.sistema !== "ventilacao") return Fa;
if (!Ha && Da.sistema === "ventilacao") ["p1", "p2"].forEach(function (Ia) {
var Ja = z(Da[Ia]), Ka = Da[Ia === "p1" ? "p2" : "p1"], La = ca(Ja); if (!La.passante || La.presoReal || La.ts.length !== 1) return;
var Ma = x(Ja, Ka), Na = Ka.y + Ma;
var Oa = ba().filter(function (Pa) { if (Pa === Da || B(Pa)) return false; if (Math.hypot(Pa.p1.x - Ja.x, Pa.p1.z - Ja.z) > 0.01) return false; var Qa = Math.min(Pa.p1.y, Pa.p2.y), Ra = Math.max(Pa.p1.y, Pa.p2.y); return Ja.y > Qa && Ja.y < Ra && Na < Ra - 0.05; })[0];
if (!Oa || Na <= Ja.y + 1e-3) return;
Fa.push({ nome: "ventilação na coluna a 45°", fazer: function (Pa) { fa(Ja, { x: Ja.x, y: g(Na), z: Ja.z }, Pa); return []; } });
});
[["p2", "p1"], ["p1", "p2"]].forEach(function (Ia) {
var Ja = z(Da[Ia[0]]), Ka = Da[Ia[1]], La = Ha ? { x: 0, y: Ja.y > Ka.y ? 1 : -1, z: 0 } : (function () { var Ma = y(Ka, Ja); return { x: Ma.x, y: 0, z: Ma.z }; })();
[Ea + 0.004, Ea + 0.015, Ea + 0.03].forEach(function (Ma) {
if (Ma > 0.08) return;
Fa.push({ nome: "empurra " + Ia[0] + " " + Math.round(Ma * 1000) + " mm", fazer: function (Na) {
var Oa = [Ja], Pa = [Ja], Qa = [Da], Ra = true;
while (Oa.length && Ra) {
var Sa = Oa.shift(), Ta = ca(Sa); if (Ta.preso || Y.some(function (Ua) { return A(Ua.p1, Sa) || A(Ua.p2, Sa); })) { Ra = false; break; }
Ta.ts.forEach(function (Ua) {
if (!Ra || Qa.indexOf(Ua) >= 0) return; Qa.push(Ua);
var Va = A(Ua.p1, Sa) ? Ua.p2 : Ua.p1, Wa = Math.hypot(Va.x - Sa.x, Va.y - Sa.y, Va.z - Sa.z); if (!(Wa > 1e-4)) { Ra = false; return; }
var Xa = ((Va.x - Sa.x) * La.x + (Va.y - Sa.y) * La.y + (Va.z - Sa.z) * La.z) / Wa;
if (Math.abs(Xa) > 0.999) { if (Xa > 0 && Wa - Ma < t * 2) Ra = false; return; }
if (!Pa.some(function (Ya) { return A(Ya, Va); })) { Pa.push(z(Va)); Oa.push(z(Va)); }
if (Pa.length > 10) Ra = false;
});
}
if (!Ra) return null;
Pa.forEach(function (Ua) { fa(Ua, { x: Ua.x + La.x * Ma, y: Ua.y + La.y * Ma, z: Ua.z + La.z * Ma }, Na); });
return [];
} });
});
});
return Fa;
}
V.novos = []; V.pendentes = [];
function va(Da, Ea, Fa, Ga) {
V.pendentes.push({ trecho: String(Da.id), outro: Ea ? String(Ea.id) : null, sistema: Da.sistema, dn: Da.dn, x: Fa.x, y: Fa.y, z: Fa.z,
texto: "Canto de 90° no horizontal do " + (Da.sistema === "pluvial" ? "pluvial" : "esgoto") + " entre " + Da.id + (Ea ? " e " + Ea.id : "") + " (DN " + Da.dn + "): " + Ga +
". A NBR 8160 pede peças de até 45° no horizontal — refaça o canto com 2 × 45° (afaste a peça/o tubo de queda ou alongue as retas) e trace de novo" });
}
var wa = {};
aa().forEach(function (Da) {
if ((Da.sistema !== "esgoto" && Da.sistema !== "pluvial") || !B(Da) || V.apagar.indexOf(String(Da.id)) >= 0 || Da.rede != null) return;
[Da.p1, Da.p2].forEach(function (Ea) {
var Fa = z(Ea), Ga = Math.round(Fa.x * 1e4) + "," + Math.round(Fa.z * 1e4) + "," + Math.round(Fa.y * 1e3);
if (wa[Ga]) return;
var Ha = ca(Fa), Ia = Ha.ts.filter(function (gb) { return gb.sistema === Da.sistema && B(gb); });
if (Ia.length !== 2 || Ha.ts.length !== 2) return;
var Ja = Ia[0], Ka = Ia[1], La = A(Ja.p1, Fa) ? Ja.p2 : Ja.p1, Ma = A(Ka.p1, Fa) ? Ka.p2 : Ka.p1, Na = y(Fa, La), Oa = y(Fa, Ma);
if (Math.abs(Na.x * Oa.x + Na.z * Oa.z) > 0.05) return;
wa[Ga] = 1;
if (Ha.passante || $(Fa)) return;
var Pa = A(Ja.p2, Fa) ? Ja : (A(Ka.p2, Fa) ? Ka : null), Qa = A(Ja.p1, Fa) ? Ja : (A(Ka.p1, Fa) ? Ka : null);
if (!Pa || !Qa || Pa === Qa) { va(Ja, Ka, Fa, "os dois trechos estão no mesmo sentido (um deles desenhado contra o escoamento)"); return; }
if (Pa.rede != null || Qa.rede != null) return;
if (Ha.preso) { va(Pa, Qa, Fa, "o canto encosta numa peça, num ponto de aparelho ou numa espera e não pode virar desvio aqui"); return; }
if (Math.abs(f(Pa.dn, 0) - f(Qa.dn, 0)) > 0.5) { va(Pa, Qa, Fa, "o diâmetro muda no canto (DN " + Pa.dn + " → " + Qa.dn + ")"); return; }
var Ra = f(Pa.dn, 0), Sa = 0, Ta = Pa.material || "pvc_esgoto";
try { Sa = (U.faceProduto(Ta, "joelho45", Ra, "luva", 45) || 0) + (U.faceProduto(Ta, "joelho45", Ra, "bolsa", 45) || 0) + 0.005; } catch (gb) { Sa = 0; }
var Ua = y(Pa.p1, Fa), Va = y(Fa, Qa.p2), Wa = x(Pa.p1, Fa), Xa = x(Fa, Qa.p2), Ya = Math.min(0.15, Wa - 0.1, Xa - 0.1);
if (!(Ya > 0) || Ya * Math.SQRT2 < Sa) { va(Pa, Qa, Fa, "as retas do canto são curtas para o desvio de 45° (" + Math.round(Wa * 100) + " e " + Math.round(Xa * 100) + " cm)"); return; }
var Za = function (gb, hb, ib, jb) { var kb = (jb.x - hb.x) * ib.x + (jb.z - hb.z) * ib.z, lb = x(gb.p1, gb.p2); return kb > -1e-3 && kb < Ya + 0.05 && Math.abs((jb.x - hb.x) * ib.z - (jb.z - hb.z) * ib.x) < 0.05 && Math.abs(jb.y - Fa.y) < 0.15 && lb > 0; };
var _a = ba().some(function (gb) { if (gb === Pa || gb === Qa) return false; return [gb.p1, gb.p2].some(function (hb) { if (A(hb, Fa)) return false; return Za(Pa, Fa, { x: -Ua.x, z: -Ua.z }, hb) || Za(Qa, Fa, Va, hb); }); });
if (_a) { va(Pa, Qa, Fa, "há uma derivação perto do canto (a menos de " + Math.round((Ya + 0.05) * 100) + " cm) que o desvio desligaria"); return; }
var $a = T.declMinDn ? T.declMinDn(Pa.sistema, Ra) / 100 : 0.01;
var ab = { x: g(Fa.x - Ua.x * Ya), z: g(Fa.z - Ua.z * Ya) }; ab.y = Math.floor(C(Pa, ab) * 1e4) / 1e4;
var bb = { x: g(Fa.x + Va.x * Ya), z: g(Fa.z + Va.z * Ya) }; bb.y = Math.floor((ab.y - $a * Ya * Math.SQRT2) * 1e4) / 1e4;
var cb = {}; Object.keys(Pa).forEach(function (gb) { if (gb !== "continua" && gb !== "id" && gb !== "p1" && gb !== "p2") cb[gb] = Pa[gb]; });
cb.op = "trecho"; cb.id = String(Pa.id) + "-45"; cb.p1 = z(ab); cb.p2 = z(bb);
var db = [{ t: Pa, p1: z(Pa.p1), p2: z(Pa.p2) }, { t: Qa, p1: z(Qa.p1), p2: z(Qa.p2) }], eb = [qa(Pa), qa(Qa)];
Pa.p2 = z(ab); Qa.p1 = z(bb); X.push(cb);
var fb = ha([Pa, Qa, cb], eb.concat([$a])) && !oa(db.concat([{ t: cb, p1: z(Fa), p2: z(Fa) }]));
if (!fb) { Pa.p2 = db[0].p2; Qa.p1 = db[1].p1; X.pop(); va(Pa, Qa, Fa, "o desvio de 45° tiraria declividade do esgoto ou encostaria noutro tubo"); return; }
V.novos.push(cb);
V.ajustes.push({ trecho: String(Pa.id), desvio: cb.id, como: "canto de 90° no horizontal → 2 × 45°", apagados: [] });
});
});
L(ba(), W, function (Da) { return X.indexOf(Da) >= 0; }).forEach(function (Da) { V.ajustes.push({ trecho: Da.trecho, desvio: Da.tomada, como: "tê da ventilação afastado da junção da ponta do ramal (" + Math.round(Da.de * 1000) + " → " + Math.round(Da.para * 1000) + " mm)", apagados: [] }); });
var xa = 0, ya = {};
while (xa++ < 4) {
var za = E(ba(), W); if (!za) break;
var Aa = aa().filter(function (Da) { return za[Da.id] > 0 && !ya[Da.id + "#" + xa]; });
if (!Aa.length) break;
var Ba = false;
Aa.forEach(function (Da) {
if (V.apagar.indexOf(String(Da.id)) >= 0) return;
var Ea = E(ba(), W); if (!Ea || !(Ea[Da.id] > 0)) return;
var Fa = [Da];
for (var Ga = 0; Ga < 2; Ga++) Fa.slice().forEach(function (La) { [La.p1, La.p2].forEach(function (Ma) { ca(Ma).ts.forEach(function (Na) { if (Fa.indexOf(Na) < 0) Fa.push(Na); }); }); });
var Ha = null, Ia = [z(Da.p1), z(Da.p2)], Ja = ra(Ia); if (!Ja) return;
var Ka = [{ D: Da, tl: ua(Da, Ea[Da.id]) }].concat(Fa.map(function (La) { return { D: La, tl: ta(La) }; }));
Ka.forEach(function (La) {
var Ma = La.D, Na = La.tl;
Na.forEach(function (Oa) {
var Pa = [], Qa = V.apagar.length, Ra = ba().map(function (Za) { return Za; }), Sa = Ra.map(qa);
var Ta = null; try { Ta = Oa.fazer(Pa); if (Ta) { ia(Pa); if (!pa(Pa)) Ta = null; } } catch (Za) { Ta = null; }
var Ua = V.apagar.slice(Qa);
if (Ta) {
var Va = []; Pa.forEach(function (Za) { if (Va.indexOf(Za.t) < 0) Va.push(Za.t); }); X.forEach(function (Za) { if (Ua.indexOf(String(Za.id)) >= 0 && Va.indexOf(Za) < 0) Va.push(Za); });
var Wa = Va.map(function (Za) { var _a = { t: Za, p1: z(Za.p1), p2: z(Za.p2) }; for (var $a = Pa.length - 1; $a >= 0; $a--) if (Pa[$a].t === Za) _a[Pa[$a].k] = z(Pa[$a].v); return _a; });
var Xa = []; Wa.forEach(function (Za) { ja(Za.t, Za.p1, Za.p2, Va).forEach(function (_a) { Xa.push(_a); }); });
if (Xa.some(function (Za) { return !ka(Za.q, Za.dono, Za.sistema); }) || oa(Wa)) Ta = null;
}
if (Ta) {
var Ya = ha(Ra, Sa) ? ra(Ia) : null;
if (Ya && (Ya.ruins < Ja.ruins || (Ya.ruins === Ja.ruins && Ya.soma < Ja.soma - 1e-4)) && (!Ha || Ya.ruins < Ha.m.ruins || (Ya.ruins === Ha.m.ruins && (Ua.length > Ha.apag.length || (Ua.length === Ha.apag.length && Ya.soma < Ha.m.soma))))) Ha = { tt: Oa, D: Ma, m: Ya, mud: Pa.map(function (Za) { return { t: Za.t, k: Za.k, v: Za.v, novo: z(Za.t[Za.k]) }; }), apag: Ua.slice() };
}
ga(Pa, Ua);
});
});
if (!Ha) { ya[Da.id + "#" + xa] = 1; return; }
Ha.mud.forEach(function (La) { La.t[La.k] = La.novo; }); Ha.apag.forEach(function (La) { V.apagar.push(La); });
V.ajustes.push({ trecho: String(Da.id), desvio: String(Ha.D.id), como: Ha.tt.nome, apagados: Ha.apag.slice() });
Ba = true;
});
if (!Ba) break;
}
var Ca = E(ba(), W);
if (Ca) aa().forEach(function (Da) { if (Ca[Da.id] > 0) V.pendentes.push({ trecho: String(Da.id), mm: Math.round(Ca[Da.id] * 1000), sistema: Da.sistema, dn: Da.dn }); });
return V;
}
var N = 0.03;
function O(R, S, T, U) {
function V(_) { return Array.isArray(_) ? _ : []; }
var W = V(R).filter(function (_) { return _ && _.op === "trecho" && _.p1 && _.p2; }), X = [];
function Y(_, $) { return Math.sqrt(Math.pow(_.x - $.x, 2) + Math.pow(_.z - $.z, 2)) <= 0.02; }
function Z(_) { return Math.round(_ * 1e4) / 1e4; }
V(S).forEach(function (_) {
if (!_ || !(_.mm > 0)) return; var $ = W.filter(function (aa) { return String(aa.id) === String(_.trecho); })[0]; if (!$) return;
["p1", "p2"].forEach(function (aa) {
var ba = V(T).filter(function (Ea) { return U[String(Ea.id)] && Y(Ea, $[aa]); })[0]; if (!ba) return;
var ca = aa === "p1" ? "p2" : "p1", da = $[ca], ea = $[aa].x - da.x, fa = $[aa].z - da.z, ga = Math.sqrt(ea * ea + fa * fa); if (ga < 0.02) return;
var ha = W.filter(function (Ea) { if (Ea === $ || Ea.sistema !== $.sistema) return false; var Fa = [Ea.p1, Ea.p2].some(function (Ja) { return Math.abs(Ja.x - da.x) + Math.abs(Ja.y - da.y) + Math.abs(Ja.z - da.z) <= 0.003; }); if (!Fa) return false; var Ga = Ea.p2.x - Ea.p1.x, Ha = Ea.p2.z - Ea.p1.z, Ia = Math.sqrt(Ga * Ga + Ha * Ha); return Ia > 0.05 && Math.abs(Ga * ea + Ha * fa) / (Ia * ga) < 0.98; })[0]; if (!ha) return;
var ia = ha.p2.x - ha.p1.x, ja = ha.p2.z - ha.p1.z, ka = Math.sqrt(ia * ia + ja * ja); ia /= ka; ja /= ka;
var la = ea * ia + fa * ja, ma = ea - la * ia, na = fa - la * ja, oa = Math.sqrt(ma * ma + na * na); if (oa < 0.02) return; ma /= oa; na /= oa;
var pa = oa / ga, qa = Math.ceil((_.mm / 1000 * pa + 0.001) * 1000) / 1000; if (qa > N) return;
var ra = (la / oa) * qa, sa = { x: Z(ba.x + ma * qa), z: Z(ba.z + na * qa) }, ta = { x: Z(da.x - ia * ra), z: Z(da.z - ja * ra) }, ua = (ha.p2.y - ha.p1.y) / ka, va = [], wa = false;
W.forEach(function (Ea) {
["p1", "p2"].forEach(function (Fa) {
var Ga = Ea[Fa], Ha = Ea[Fa === "p1" ? "p2" : "p1"], Ia = Ga.x - Ha.x, Ja = Ga.z - Ha.z, Ka = Math.sqrt(Ia * Ia + Ja * Ja);
if (Y(Ga, ba) && Math.abs(Ga.y - $[aa].y) <= 0.05) {
if (Ea !== $ && (Ka < 0.02 || Math.abs(Ia * na - Ja * ma) / Ka > 0.02)) wa = true;
va.push({ id: String(Ea.id), k: Fa, p: { x: Z(Ga.x + ma * qa), y: Ga.y, z: Z(Ga.z + na * qa) } });
} else if (Math.abs(Ga.x - da.x) + Math.abs(Ga.y - da.y) + Math.abs(Ga.z - da.z) <= 0.003) {
if (Ea !== $ && (Ka < 0.02 || Math.abs(Ia * ja - Ja * ia) / Ka > 0.02)) wa = true;
va.push({ id: String(Ea.id), k: Fa, p: { x: ta.x, y: Z(Ga.y - ua * ra), z: ta.z } });
}
});
});
var xa = Math.sqrt(Math.pow(sa.x - ta.x, 2) + Math.pow(sa.z - ta.z, 2)), ya = Z(da.y - ua * ra), za = Math.ceil((ya + ($[aa].y - da.y) / ga * xa - $[aa].y) * 1e4 - 1e-6) / 1e4;
if (za > 0) {
var Aa = {}, Ba = [$[aa]]; Aa[String($.id)] = 1;
var Ca = function (Ea, Fa) { var Ga = va.filter(function (Ha) { return Ha.id === String(Ea.id) && Ha.k === Fa; })[0]; if (!Ga) { Ga = { id: String(Ea.id), k: Fa, p: { x: Ea[Fa].x, y: Ea[Fa].y, z: Ea[Fa].z } }; va.push(Ga); } Ga.p.y = Z(Ga.p.y + za); };
Ca($, aa);
while (Ba.length) {
var Da = Ba.shift();
W.forEach(function (Ea) {
if (Aa[String(Ea.id)] || Ea.sistema !== $.sistema) return;
["p1", "p2"].forEach(function (Fa) {
if (Aa[String(Ea.id)] || Math.abs(Ea[Fa].x - Da.x) + Math.abs(Ea[Fa].y - Da.y) + Math.abs(Ea[Fa].z - Da.z) > 0.003) return;
var Ga = Fa === "p1" ? "p2" : "p1"; Aa[String(Ea.id)] = 1; Ca(Ea, Fa);
if (Math.abs(Ea.p1.x - Ea.p2.x) + Math.abs(Ea.p1.z - Ea.p2.z) > 0.01) { Ca(Ea, Ga); Ba.push(Ea[Ga]); }
});
});
}
}
if (!wa) X.push({ trecho: String($.id), peca: String(ba.id), x: sa.x, z: sa.z, d: qa, muda: va });
});
});
return X;
}
function P(R, S, T) {
var U = R.filter(function (_) { return _ && _.op === "trecho" && _.p1 && _.p2; }), V = [];
function W(_, $) { return Math.abs(_.x - $.x) + Math.abs(_.y - $.y) + Math.abs(_.z - $.z) <= 0.003; }
function X(_, $) { var aa = $.x - _.x, ba = $.z - _.z, ca = Math.sqrt(aa * aa + ba * ba); return ca > 0.02 ? { x: aa / ca, z: ba / ca, l: ca } : null; }
function Y(_) { return Math.round(_ * 1e4) / 1e4; }
function Z(_, $, aa, ba) { var ca = Infinity, da, ea, fa = 12; for (da = 0; da <= fa; da++) for (ea = 0; ea <= fa; ea++) { var ga = da / fa, ha = ea / fa, ia = _.x + ($.x - _.x) * ga - aa.x - (ba.x - aa.x) * ha, ja = _.y + ($.y - _.y) * ga - aa.y - (ba.y - aa.y) * ha, ka = _.z + ($.z - _.z) * ga - aa.z - (ba.z - aa.z) * ha; ca = Math.min(ca, Math.sqrt(ia * ia + ja * ja + ka * ka)); } return ca; }
S.forEach(function (_) {
if (!_ || !(_.mm > 0)) return; var $ = U.filter(function (sa) { return String(sa.id) === String(_.trecho); })[0]; if (!$ || ($.sistema !== "esgoto" && $.sistema !== "pluvial")) return;
function aa(sa, ta) { return U.concat(T || []).filter(function (ua) { return ta.indexOf(ua) < 0 && ua.p1 && ua.p2 && (W(ua.p1, sa) || W(ua.p2, sa)); }); }
var ba = aa($.p1, [$]), ca = aa($.p2, [$]); if (ba.length !== 1 || ca.length !== 1) return;
var da = ba[0], ea = ca[0]; if (!W(da.p2, $.p1) || !W(ea.p1, $.p2) || U.indexOf(da) < 0 || U.indexOf(ea) < 0) return;
var fa = aa(da.p1, [da]); if (fa.length !== 1 || U.indexOf(fa[0]) < 0 || !W(fa[0].p2, da.p1)) return; var ga = fa[0];
if ([da, ea, ga].some(function (sa) { return sa.sistema !== $.sistema || Number(sa.dn) !== Number($.dn); })) return;
var ha = X(da.p1, da.p2), ia = X(ea.p1, ea.p2), ja = X(ga.p1, ga.p2); if (!ha || !ia || !ja || ha.x * ia.x + ha.z * ia.z < 0.999 || ja.x * ia.x + ja.z * ia.z < 0.7) return;
var ka = ja.x * -ia.z + ja.z * ia.x; if (Math.abs(ka) < 0.1) return;
var la = ea.p1.x - ga.p1.x, ma = ea.p1.z - ga.p1.z, na = (la * -ia.z + ma * ia.x) / ka; if (!(na > 0.10 && na < ja.l)) return;
var oa = { x: Y(ga.p1.x + ja.x * na), y: Y(ga.p1.y + (ga.p2.y - ga.p1.y) * na / ja.l), z: Y(ga.p1.z + ja.z * na) };
if (U.concat(T || []).some(function (sa) { return sa !== ga && sa !== da && sa.p1 && [sa.p1, sa.p2].some(function (ta) { return Z(ta, ta, oa, ga.p2) < 0.06; }); })) return;
var pa = Number($.dn) / 2000, qa = [ga, da, $, ea], ra = aa(ea.p2, [ea]);
if (U.concat(T || []).some(function (sa) { return qa.indexOf(sa) < 0 && ra.indexOf(sa) < 0 && sa.p1 && sa.p2 && Z(oa, ea.p1, sa.p1, sa.p2) < pa + Number(sa.dn || 0) / 2000 + 0.01; })) return;
V.push({ trecho: String($.id), apagar: [String(da.id), String($.id)], muda: [{ id: String(ga.id), k: "p2", p: oa }, { id: String(ea.id), k: "p1", p: oa }] });
});
return V;
}
var Q = { VERSAO: 1, afastarPeca: O, tirarPerna: P, radial: m, fundirAlinhados: n, folgar: M, deficits: E, passantes: I, passantesDeRede: G, afastarTomadas: L, TOL: b, MARGEM: c };
a.HidEncaixe = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
