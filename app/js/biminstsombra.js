/*RA:569fa0ef90ae3d4ed1b679b07a06d035:9937b9467865bf4c77d67ca3ca873ea0*/
(function (a) {
"use strict";
var b = { tubo: [0.95, 0.95, 0.95], conexao: [0.58, 0.58, 0.58], peca: [0.78, 0.78, 0.78], acessorio: [0.58, 0.58, 0.58] };
var c = [0.16, 0.16, 0.16];
var d = 2;
var e = 30;
var f = 38;
var g = 6e6;
var h = 128 * 1048576;
var i = { n: 0, NB: null, MI: null, RGB: null, borda: null };
function j(Ia) {
if (i.n < Ia) { i.n = Ia; i.NB = new Float32Array(Ia * 3); i.MI = new Uint16Array(Ia); i.RGB = new Float32Array(Ia * 3); i.borda = new Uint8Array(Ia); }
return i;
}
function k() { i.n = 0; i.NB = i.MI = i.RGB = i.borda = null; }
function l(Ia, Ja) { return Ia[0] * Ja[0] + Ia[1] * Ja[1] + Ia[2] * Ja[2]; }
function m(Ia, Ja) { return [Ia[0] - Ja[0], Ia[1] - Ja[1], Ia[2] - Ja[2]]; }
function n(Ia, Ja) { return [Ia[1] * Ja[2] - Ia[2] * Ja[1], Ia[2] * Ja[0] - Ia[0] * Ja[2], Ia[0] * Ja[1] - Ia[1] * Ja[0]]; }
function o(Ia) { var Ja = Math.sqrt(l(Ia, Ia)) || 1; return [Ia[0] / Ja, Ia[1] / Ja, Ia[2] / Ja]; }
function p(Ia) { return 0.2126 * Ia[0] + 0.7152 * Ia[1] + 0.0722 * Ia[2]; }
function q(Ia, Ja, Ka, La) {
var Ma = b[Ia] || b.peca;
if (Ka === "sistema" && Ia === "tubo" && La) {
var Na = Math.max(La[0], La[1], La[2], 0.01), Oa = La.slice(0, 3).map(function (Qa) { return Math.min(1, Qa * 0.80 / Na); }); Oa.suave = true; return Oa;
}
if (Ja && p(Ja) < 0.15) { var Pa = Math.max(0.12, p(Ja)); return [Pa, Pa, Pa]; }
return Ma.slice();
}
function r(Ia, Ja, Ka, La, Ma) {
var Na = [0, 1, 2].map(function (Ra) { return { p: Ia[Ra], n: Ja[Ra], f: Ka(Ia[Ra]) }; });
function Oa(Ra, Sa, Ta) {
var Ua = [];
for (var Va = 0; Va < Ra.length; Va++) {
var Wa = Ra[Va], Xa = Ra[(Va + 1) % Ra.length], Ya = Sa(Wa.f), Za = Sa(Xa.f);
if (Ya) Ua.push(Wa);
if (Ya !== Za) {
var _a = (Ta - Wa.f) / (Xa.f - Wa.f);
Ua.push({ p: [Wa.p[0] + (Xa.p[0] - Wa.p[0]) * _a, Wa.p[1] + (Xa.p[1] - Wa.p[1]) * _a, Wa.p[2] + (Xa.p[2] - Wa.p[2]) * _a],
n: [Wa.n[0] + (Xa.n[0] - Wa.n[0]) * _a, Wa.n[1] + (Xa.n[1] - Wa.n[1]) * _a, Wa.n[2] + (Xa.n[2] - Wa.n[2]) * _a], f: Ta });
}
}
return Ua;
}
if (La != null) Na = Oa(Na, function (Ra) { return Ra >= La; }, La);
if (Na.length >= 3 && Ma != null) Na = Oa(Na, function (Ra) { return Ra <= Ma; }, Ma);
var Pa = [];
for (var Qa = 1; Qa + 1 < Na.length; Qa++) Pa.push([Na[0], Na[Qa], Na[Qa + 1]]);
return Pa;
}
function s(Ia, Ja, Ka) {
var La = Ka.faixa && Ka.faixa.f, Ma = Ka.faixa ? Ka.faixa.lo : null, Na = Ka.faixa ? Ka.faixa.hi : null, Oa = [];
Ia.malhas.forEach(function (Pa, Qa) {
var Ra = Pa.pos, Sa = Pa.nrm, Ta = Pa.idx;
for (var Ua = 0; Ua + 2 < Ta.length; Ua += 3) {
var Va = [], Wa = [];
for (var Xa = 0; Xa < 3; Xa++) { var Ya = Ta[Ua + Xa]; Va.push([Ra[3 * Ya], Ra[3 * Ya + 1], Ra[3 * Ya + 2]]); Wa.push(Sa ? [Sa[3 * Ya], Sa[3 * Ya + 1], Sa[3 * Ya + 2]] : null); }
if (!Wa[0]) { var Za = o(n(m(Va[1], Va[0]), m(Va[2], Va[0]))); Wa = [Za, Za, Za]; }
if (La) {
var _a = La(Va[0]), $a = La(Va[1]), ab = La(Va[2]);
if ((Ma != null && _a < Ma && $a < Ma && ab < Ma) || (Na != null && _a > Na && $a > Na && ab > Na)) continue;
if ((Ma == null || (_a >= Ma && $a >= Ma && ab >= Ma)) && (Na == null || (_a <= Na && $a <= Na && ab <= Na))) { Oa.push({ P: Va, N: Wa, m: Qa }); continue; }
r(Va, Wa, La, Ma, Na).forEach(function (bb) { Oa.push({ P: [bb[0].p, bb[1].p, bb[2].p], N: [bb[0].n, bb[1].n, bb[2].n], m: Qa }); });
} else Oa.push({ P: Va, N: Wa, m: Qa });
}
});
return Oa;
}
function t(Ia, Ja, Ka) {
var La = Ia.papel === "louca";
var Ma = s(Ia, Ja, La ? {} : Ka); if (!Ma.length) return null;
var Na = Ia.papel === "tubo" ? Math.min(Ka.ppm, Ka.ppmTubo || 600) : Ka.ppm;
var Oa = Na * d, Pa = [-Ja.dir[0], -Ja.dir[1], -Ja.dir[2]];
var Qa = Ia.eixo2d && Math.hypot(Ia.eixo2d[0], Ia.eixo2d[1]) > 1e-9 ? Ia.eixo2d : [1, 0], Ra = Math.hypot(Qa[0], Qa[1]), Sa = Qa[0] / Ra, Ta = Qa[1] / Ra;
function Ua(Mc) { var Nc = m(Mc, Ja.O), Oc = l(Nc, Ja.r), Pc = -l(Nc, Ja.up); return [Oc * Sa + Pc * Ta, -Oc * Ta + Pc * Sa, l(Nc, Ja.dir)]; }
var Va = Ma.map(function (Mc) { return { S: Mc.P.map(Ua), N: Mc.N, m: Mc.m, P: Mc.P }; });
var Wa = Infinity, Xa = Infinity, Ya = -Infinity, Za = -Infinity;
Va.forEach(function (Mc) { Mc.S.forEach(function (Nc) { if (Nc[0] < Wa) Wa = Nc[0]; if (Nc[0] > Ya) Ya = Nc[0]; if (Nc[1] < Xa) Xa = Nc[1]; if (Nc[1] > Za) Za = Nc[1]; }); });
var _a = 2 / Na; Wa -= _a; Xa -= _a; Ya += _a; Za += _a;
var $a = Math.max(2, Math.ceil((Ya - Wa) * Na)) * d, ab = Math.max(2, Math.ceil((Za - Xa) * Na)) * d;
if ($a * ab > g) { var bb = Math.sqrt(g / ($a * ab)); $a = Math.max(2, Math.floor($a * bb)); ab = Math.max(2, Math.floor(ab * bb)); Oa = Math.min($a / (Ya - Wa), ab / (Za - Xa)); }
var cb = new Float32Array($a * ab).fill(Infinity), db = j($a * ab), eb = db.NB, fb = db.MI;
var gb = Ia.malhas.map(function (Mc) { return Mc.base || b.peca; });
var hb = Pa[0], ib = Pa[1], jb = Pa[2];
for (var kb = 0; kb < Va.length; kb++) {
var lb = Va[kb], mb = lb.m;
var nb = (lb.S[0][0] - Wa) * Oa, ob = (lb.S[0][1] - Xa) * Oa, pb = lb.S[0][2];
var qb = (lb.S[1][0] - Wa) * Oa, rb = (lb.S[1][1] - Xa) * Oa, sb = lb.S[1][2];
var tb = (lb.S[2][0] - Wa) * Oa, ub = (lb.S[2][1] - Xa) * Oa, vb = lb.S[2][2];
var wb = (qb - nb) * (ub - ob) - (rb - ob) * (tb - nb);
if (Math.abs(wb) < 1e-12) continue;
var xb = lb.N[0], yb = lb.N[1], zb = lb.N[2];
var Ab = Math.max(0, Math.floor(Math.min(nb, qb, tb))), Bb = Math.min($a - 1, Math.ceil(Math.max(nb, qb, tb)));
var Cb = Math.max(0, Math.floor(Math.min(ob, rb, ub))), Db = Math.min(ab - 1, Math.ceil(Math.max(ob, rb, ub)));
for (var Eb = Cb; Eb <= Db; Eb++) {
var Fb = Eb + 0.5;
for (var Gb = Ab; Gb <= Bb; Gb++) {
var Hb = Gb + 0.5;
var Ib = ((qb - Hb) * (ub - Fb) - (rb - Fb) * (tb - Hb)) / wb, Jb = ((tb - Hb) * (ob - Fb) - (ub - Fb) * (nb - Hb)) / wb, Kb = 1 - Ib - Jb;
if (Ib < -1e-6 || Jb < -1e-6 || Kb < -1e-6) continue;
var Lb = Ib * pb + Jb * sb + Kb * vb, Mb = Eb * $a + Gb;
if (Lb >= cb[Mb]) continue;
cb[Mb] = Lb;
var Nb = Ib * xb[0] + Jb * yb[0] + Kb * zb[0], Ob = Ib * xb[1] + Jb * yb[1] + Kb * zb[1], Pb = Ib * xb[2] + Jb * yb[2] + Kb * zb[2];
var Qb = Math.sqrt(Nb * Nb + Ob * Ob + Pb * Pb) || 1;
Nb = Nb / Qb; Ob = Ob / Qb; Pb = Pb / Qb;
if (Nb * hb + Ob * ib + Pb * jb < 0) { Nb = -Nb; Ob = -Ob; Pb = -Pb; }
eb[3 * Mb] = Nb; eb[3 * Mb + 1] = Ob; eb[3 * Mb + 2] = Pb;
fb[Mb] = mb;
}
}
}
var Rb = o([Pa[0] + 0.42 * Ja.up[0] - 0.30 * Ja.r[0], Pa[1] + 0.42 * Ja.up[1] - 0.30 * Ja.r[1], Pa[2] + 0.42 * Ja.up[2] - 0.30 * Ja.r[2]]);
var Sb = o([Rb[0] + Pa[0], Rb[1] + Pa[1], Rb[2] + Pa[2]]);
var Tb = db.RGB, Ub = new Uint8Array($a * ab);
var Vb = Math.max(0.0015, 1.5 / Oa);
var Wb = Rb[0], Xb = Rb[1], Yb = Rb[2], Zb = Sb[0], _b = Sb[1], $b = Sb[2];
for (var Mb = 0; Mb < $a * ab; Mb++) {
if (cb[Mb] === Infinity) continue;
Ub[Mb] = 1;
var ac = eb[3 * Mb], bc = eb[3 * Mb + 1], cc = eb[3 * Mb + 2], dc = gb[fb[Mb]], ec = !!dc.suave;
var fc = Math.max(0, ac * Wb + bc * Xb + cc * Yb), gc = Math.pow(Math.max(0, ac * Zb + bc * _b + cc * $b), 28);
var hc = ec ? 0.80 + 0.22 * fc : 0.34 + 0.72 * fc;
for (var ic = 0; ic < 3; ic++) Tb[3 * Mb + ic] = La ? 1 : Math.min(1, Math.fround(dc[ic]) * hc + (ec ? 0.03 : 0.10) * gc);
}
var jc = Math.cos(f * Math.PI / 180), kc = db.borda;
kc.fill(0, 0, $a * ab);
var lc = [1, -1, 0, 0], mc = [0, 0, 1, -1];
for (var nc = 0; nc < ab; nc++) for (var oc = 0; oc < $a; oc++) {
var pc = nc * $a + oc; if (!Ub[pc]) continue;
for (var qc = 0; qc < 4; qc++) {
var rc = oc + lc[qc], sc = nc + mc[qc];
if (rc < 0 || sc < 0 || rc >= $a || sc >= ab) { kc[pc] = 1; break; }
var tc = sc * $a + rc;
if (!Ub[tc]) { kc[pc] = 1; break; }
if (cb[tc] < cb[pc] - Vb) { kc[pc] = 1; break; }
if (eb[3 * pc] * eb[3 * tc] + eb[3 * pc + 1] * eb[3 * tc + 1] + eb[3 * pc + 2] * eb[3 * tc + 2] < jc && cb[tc] <= cb[pc]) { kc[pc] = 1; break; }
}
}
for (Mb = 0; Mb < $a * ab; Mb++) if (kc[Mb] && !La) for (ic = 0; ic < 3; ic++) Tb[3 * Mb + ic] = Tb[3 * Mb + ic] * 0.15 + c[ic] * 0.85;
var uc = $a / d | 0, vc = ab / d | 0, wc = new Uint8ClampedArray(uc * vc * 4);
for (var xc = 0; xc < vc; xc++) for (var yc = 0; yc < uc; yc++) {
var zc = 0, Ac = 0, Bc = 0, Cc = 0;
for (var Dc = 0; Dc < d; Dc++) for (var Ec = 0; Ec < d; Ec++) { var Fc = (xc * d + Dc) * $a + yc * d + Ec; if (Ub[Fc]) { zc += Tb[3 * Fc]; Ac += Tb[3 * Fc + 1]; Bc += Tb[3 * Fc + 2]; Cc++; } }
var Gc = (xc * uc + yc) * 4;
if (Cc) { wc[Gc] = zc / Cc * 255; wc[Gc + 1] = Ac / Cc * 255; wc[Gc + 2] = Bc / Cc * 255; wc[Gc + 3] = Cc / (d * d) * 255; }
}
var Hc = new Float64Array(Va.length * 9), Ic = Math.min.apply(null, Va.map(function (Mc) { return Math.min(Mc.S[0][2], Mc.S[1][2], Mc.S[2][2]); }));
for (var Jc = 0; Jc < Va.length; Jc++) for (var Kc = 0; Kc < 3; Kc++) { var Lc = Va[Jc].P[Kc]; Hc[Jc * 9 + Kc * 3] = Lc[0]; Hc[Jc * 9 + Kc * 3 + 1] = Lc[1]; Hc[Jc * 9 + Kc * 3 + 2] = Lc[2]; }
D++;
return { _n: D, id: Ia.id, papel: Ia.papel, x: Wa, y: Xa, w: uc * d / Oa, h: vc * d / Oa, ang: Math.atan2(Ta, Sa) * 180 / Math.PI, W: uc, H: vc, rgba: wc,
_B: Ja, _o: Ka, _Z: cb, _W: $a, _H: ab, _ppm: Oa, _x0: Wa, _y0: Xa, _ca: Sa, _sa: Ta, _TP: Hc, _min: Ic };
}
var u = [0, 0, 0];
function v(Ia, Ja, Ka, La) {
var Ma = Ia._B, Na = Ma.O, Oa = Ma.r, Pa = Ma.up, Qa = Ma.dir;
var Ra = Ja - Na[0], Sa = Ka - Na[1], Ta = La - Na[2];
var Ua = Ra * Oa[0] + Sa * Oa[1] + Ta * Oa[2], Va = -(Ra * Pa[0] + Sa * Pa[1] + Ta * Pa[2]);
u[0] = Ua * Ia._ca + Va * Ia._sa; u[1] = -Ua * Ia._sa + Va * Ia._ca; u[2] = Ra * Qa[0] + Sa * Qa[1] + Ta * Qa[2];
}
var w = 1e-3;
function x(Ia) {
if (Ia._gx0 != null) return;
var Ja = Ia._x0, Ka = Ia._y0, La = Ia._x0 + Ia._W / Ia._ppm, Ma = Ia._y0 + Ia._H / Ia._ppm, Na = Ia._ca, Oa = Ia._sa;
var Pa = Infinity, Qa = -Infinity, Ra = Infinity, Sa = -Infinity;
for (var Ta = 0; Ta < 4; Ta++) {
var Ua = (Ta & 1) ? La : Ja, Va = (Ta & 2) ? Ma : Ka, Wa = Ua * Na - Va * Oa, Xa = Ua * Oa + Va * Na;
if (Wa < Pa) Pa = Wa; if (Wa > Qa) Qa = Wa; if (Xa < Ra) Ra = Xa; if (Xa > Sa) Sa = Xa;
}
Ia._gx0 = Pa - w; Ia._gx1 = Qa + w; Ia._gy0 = Ra - w; Ia._gy1 = Sa + w;
}
function y(Ia, Ja) {
var Ka = -Ja.dir[0], La = -Ja.dir[1], Ma = -Ja.dir[2];
if (Ia._FE && Ia._feV[0] === Ka && Ia._feV[1] === La && Ia._feV[2] === Ma) return Ia;
var Na = Ia._TP, Oa = Na.length / 9, Pa = 1e5, Qa = Math.cos(e * Math.PI / 180);
var Ra = new Float64Array(Oa * 3), Sa = new Float64Array(Oa), Ta = [];
var Ua = new Map(), Va = 0, Wa = new Map(), Xa = new Int32Array(Oa * 3);
for (var Ya = 0; Ya < Oa * 3; Ya++) {
var Za = Math.round(Na[Ya * 3] * Pa), _a = Math.round(Na[Ya * 3 + 1] * Pa), $a = Math.round(Na[Ya * 3 + 2] * Pa);
var ab = Ua.get(Za); if (!ab) { ab = new Map(); Ua.set(Za, ab); }
var bb = ab.get(_a); if (!bb) { bb = new Map(); ab.set(_a, bb); }
var cb = bb.get($a); if (cb === undefined) { cb = Va++; bb.set($a, cb); }
Xa[Ya] = cb;
}
for (var db = 0; db < Oa; db++) {
var eb = db * 9;
var fb = Na[eb + 3] - Na[eb], gb = Na[eb + 4] - Na[eb + 1], hb = Na[eb + 5] - Na[eb + 2];
var ib = Na[eb + 6] - Na[eb], jb = Na[eb + 7] - Na[eb + 1], kb = Na[eb + 8] - Na[eb + 2];
var lb = gb * kb - hb * jb, mb = hb * ib - fb * kb, nb = fb * jb - gb * ib, ob = Math.sqrt(lb * lb + mb * mb + nb * nb) || 1;
var pb = lb / ob, qb = mb / ob, rb = nb / ob;
Ra[db * 3] = pb; Ra[db * 3 + 1] = qb; Ra[db * 3 + 2] = rb; Sa[db] = pb * Ka + qb * La + rb * Ma;
for (var sb = 0; sb < 3; sb++) {
var tb = db * 3 + sb, ub = db * 3 + (sb + 1) % 3, vb = Xa[tb], wb = Xa[ub]; if (vb === wb) continue;
var xb = vb < wb ? vb * Oa * 3 + wb : wb * Oa * 3 + vb, yb = Wa.get(xb);
if (!yb) { yb = { oa: tb * 3, ob: ub * 3, n: 0, f0: 0, f1: 0 }; Wa.set(xb, yb); Ta.push(yb); }
if (yb.n === 0) yb.f0 = db; else if (yb.n === 1) yb.f1 = db;
yb.n++;
}
}
var zb = [], Ab = [], Bb = 1e-4;
for (var Cb = 0; Cb < Ta.length; Cb++) {
var Db = Ta[Cb], Eb = false, Fb = false;
if (Db.n === 1) { Eb = true; Fb = true; }
else if (Db.n >= 2) {
var Gb = Sa[Db.f0], Hb = Sa[Db.f1], Ib = Gb > Bb ? 1 : (Gb < -Bb ? -1 : 0), Jb = Hb > Bb ? 1 : (Hb < -Bb ? -1 : 0);
var Kb = Db.f0 * 3, Lb = Db.f1 * 3;
if (Ib !== Jb && (Ib === 1 || Jb === 1)) { Eb = true; Fb = true; }
else if (Ra[Kb] * Ra[Lb] + Ra[Kb + 1] * Ra[Lb + 1] + Ra[Kb + 2] * Ra[Lb + 2] < Qa && (Ib === 1 || Jb === 1)) Eb = true;
}
if (Eb) { zb.push(Na[Db.oa], Na[Db.oa + 1], Na[Db.oa + 2], Na[Db.ob], Na[Db.ob + 1], Na[Db.ob + 2]); Ab.push(Fb ? 1 : 0); }
}
Ia._FE = new Float64Array(zb); Ia._FS = new Uint8Array(Ab); Ia._feV = [Ka, La, Ma];
K(Ia, Ia._FE.byteLength + Ia._FS.byteLength);
return Ia;
}
var z = [];
function A(Ia, Ja, Ka, La) {
var Ma = y(Ia, Ja), Na = Ma._FE, Oa = Ma._FS, Pa = [], Qa = Math.max(0.0025, 3 / Ia._ppm), Ra = Ia._tolS || Math.max(Qa, 0.008);
var Sa = Ja.O, Ta = Ja.r, Ua = Ja.up;
function Va(Kb, Lb, Mb) {
var Nb = Math.floor((Lb - Kb._x0) * Kb._ppm), Ob = Math.floor((Mb - Kb._y0) * Kb._ppm);
if (Nb < 0 || Ob < 0 || Nb >= Kb._W || Ob >= Kb._H) return Infinity;
return Kb._Z[Ob * Kb._W + Nb];
}
var Wa, Xa, Ya, Za, _a, $a, ab, bb;
function cb(Kb) {
var Lb = Wa + (Za - Wa) * Kb, Mb = Xa + (_a - Xa) * Kb, Nb = Ya + ($a - Ya) * Kb;
v(Ia, Lb, Mb, Nb);
if (Va(Ia, u[0], u[1]) < u[2] - (ab ? Ra : Qa)) return false;
for (var Ob = 0; Ob < bb; Ob++) {
var Pb = z[Ob]; v(Pb, Lb, Mb, Nb);
var Qb = u[0], Rb = u[1];
if (Qb < Pb._x0 || Rb < Pb._y0 || Qb > Pb._x0 + Pb._W / Pb._ppm || Rb > Pb._y0 + Pb._H / Pb._ppm) continue;
if (Va(Pb, Qb, Rb) < u[2] - Qa) return false;
}
return true;
}
function db(Kb) {
var Lb = Wa + (Za - Wa) * Kb, Mb = Xa + (_a - Xa) * Kb, Nb = Ya + ($a - Ya) * Kb;
var Ob = Lb - Sa[0], Pb = Mb - Sa[1], Qb = Nb - Sa[2];
return [Ob * Ta[0] + Pb * Ta[1] + Qb * Ta[2], -(Ob * Ua[0] + Pb * Ua[1] + Qb * Ua[2])];
}
function eb(Kb, Lb, Mb) { for (var Nb = 0; Nb < 10; Nb++) { var Ob = (Kb + Lb) / 2; if (cb(Ob) === Mb) Kb = Ob; else Lb = Ob; } return Mb ? Kb : Lb; }
for (var fb = 0; fb < Oa.length; fb++) {
var gb = fb * 6;
Wa = Na[gb]; Xa = Na[gb + 1]; Ya = Na[gb + 2]; Za = Na[gb + 3]; _a = Na[gb + 4]; $a = Na[gb + 5]; ab = Oa[fb] === 1;
var hb = Wa - Sa[0], ib = Xa - Sa[1], jb = Ya - Sa[2], kb = Za - Sa[0], lb = _a - Sa[1], mb = $a - Sa[2];
var nb = hb * Ta[0] + ib * Ta[1] + jb * Ta[2], ob = -(hb * Ua[0] + ib * Ua[1] + jb * Ua[2]);
var pb = kb * Ta[0] + lb * Ta[1] + mb * Ta[2], qb = -(kb * Ua[0] + lb * Ua[1] + mb * Ua[2]);
var rb = Math.hypot(pb - nb, qb - ob); if (rb < 1e-5) continue;
var sb = db(0), tb = db(1);
var ub = Math.min(nb, pb), vb = Math.max(nb, pb), wb = Math.min(ob, qb), xb = Math.max(ob, qb);
bb = 0;
for (var yb = 0; yb < Ka.length; yb++) { var zb = Ka[yb]; if (zb._gx0 <= vb && zb._gx1 >= ub && zb._gy0 <= xb && zb._gy1 >= wb) z[bb++] = zb; }
var Ab = Math.max(2, Math.min(400, Math.ceil(rb / 0.003))), Bb = null, Cb = null, Db = 0, Eb = null;
for (var Fb = 0; Fb <= Ab; Fb++) {
var Gb = Fb / Ab, Hb = cb(Gb);
if (Eb !== null && Hb !== Eb) {
var Ib = eb(Db, Gb, Eb);
if (Hb) Bb = db(Ib); else { Cb = db(Ib); if (Bb && (Math.abs(Cb[0] - Bb[0]) + Math.abs(Cb[1] - Bb[1]) > 1e-6)) Pa.push({ s: [Bb[0], Bb[1], Cb[0], Cb[1]], sil: ab }); Bb = null; }
} else if (Eb === null && Hb) Bb = sb;
if (Fb === Ab && Hb && Bb) { var Jb = tb; if (Math.abs(Jb[0] - Bb[0]) + Math.abs(Jb[1] - Bb[1]) > 1e-6) Pa.push({ s: [Bb[0], Bb[1], Jb[0], Jb[1]], sil: ab }); }
Eb = Hb; Db = Gb;
}
}
z.length = 0;
return Pa;
}
function B() {
var Ia = 0; try { Ia = (typeof performance !== 'undefined' && performance.memory && performance.memory.jsHeapSizeLimit) || 0; } catch (Ka) { Ia = 0; }
var Ja = 1048576; if (!Ia) return 256 * Ja;
return Math.max(128 * Ja, Math.min(256 * Ja, Math.floor(Ia * 0.06)));
}
var C = B();
var D = 0;
var E = new Map(); E.MAX = 600; E.acertos = 0; E.bytes = 0; E.TETO = h; E.TETO_CENA = C; E.gen = 0; E.arestasReuso = 0;
function F(Ia) {
var Ja = 0;
try { if (Ia.rgba) Ja += Ia.rgba.byteLength; if (Ia._Z) Ja += Ia._Z.byteLength; if (Ia._TP) Ja += Ia._TP.byteLength; if (Ia._FE) Ja += Ia._FE.byteLength + Ia._FS.byteLength; } catch (Ka) {}
return Ja;
}
function G(Ia, Ja) {
Ja._bytes = F(Ja);
if (Ja._bytes > E.TETO) return;
E.set(Ia, Ja); E.bytes += Ja._bytes; Ja._emCache = true; Ja._k = Ia; Ja._gen = E.gen;
if (E.bytes > E.TETO_CENA) J(true);
}
function H(Ia) { return (Ia._Z ? Ia._Z.byteLength : 0) + (Ia._TP ? Ia._TP.byteLength : 0); }
function I(Ia) { var Ja = H(Ia); if (!Ja) return 0; Ia._Z = null; Ia._TP = null; Ia._leve = true; Ia._bytes -= Ja; E.bytes -= Ja; return Ja; }
function J(Ia) {
var Ja, Ka;
if (!Ia) {
var La = E.keys();
while ((E.size > E.MAX || E.bytes > E.TETO) && E.size) {
Ja = La.next().value; if (Ja === undefined) break;
Ka = E.get(Ja); if (Ka && Ka._gen === E.gen) break;
E["delete"](Ja); E.bytes -= (Ka && Ka._bytes) || 0; if (Ka) Ka._emCache = false;
}
}
if (E.bytes > E.TETO_CENA) {
var Ma = []; E.forEach(function (Oa) { if (!Oa._leve) Ma.push(Oa); });
Ma.sort(function (Oa, Pa) { return (Oa._uso || 0) - (Pa._uso || 0); });
for (var Na = 0; Na < Ma.length && E.bytes > E.TETO_CENA * 0.9; Na++) I(Ma[Na]);
}
while (E.bytes > E.TETO_CENA && E.size) { Ja = E.keys().next().value; Ka = E.get(Ja); E["delete"](Ja); E.bytes -= (Ka && Ka._bytes) || 0; if (Ka) Ka._emCache = false; }
}
function K(Ia, Ja) { if (Ia._emCache && E.get(Ia._k) === Ia) { Ia._bytes += Ja; E.bytes += Ja; } }
var L = 0;
function M(Ia, Ja) {
Ia._uso = ++L;
if (!Ia._leve) return true;
var Ka = Ia._el, La = null; if (!Ka) { E.falhaEncher = "sem elemento"; return false; }
try { La = t(Ka, Ia._B, Ia._o || Ja); } catch (Ma) { La = null; E.falhaEncher = "erro: " + (Ma && Ma.message); }
if (!La || La._W !== Ia._W || La._H !== Ia._H) { if (La) E.falhaEncher = "moldura " + La._W + "x" + La._H + " != " + Ia._W + "x" + Ia._H + " (" + Ka.papel + ")"; else if (!E.falhaEncher) E.falhaEncher = "sem triângulos (" + Ka.papel + ")"; return false; }
Ia._Z = La._Z; Ia._TP = La._TP; Ia._leve = false; E.reenchidos = (E.reenchidos || 0) + 1;
K(Ia, La._Z.byteLength + La._TP.byteLength);
return true;
}
function N(Ia, Ja, Ka) {
Ka = Ka || {}; Ka.ppm = Ka.ppm || 1500;
var La = [], Ma = [Ja.O, Ja.r, Ja.up, Ja.dir].map(function (fb) { return fb.map(function (gb) { return Math.round(gb * 1e6); }).join(","); }).join("|") + "|" + Ka.ppm +
"|" + (Ka.faixa ? Math.round(Ka.faixa.lo * 1e4) + "," + Math.round(Ka.faixa.hi * 1e4) : "");
E.gen++;
var Na = { imagens: [], arestas: [] };
try {
Ia.forEach(function (fb) {
var gb = fb.chave ? fb.chave + "|" + Ma : null, hb = gb ? E.get(gb) : null;
if (hb) {
E["delete"](gb); E.set(gb, hb); E.acertos++; hb._gen = E.gen;
if (hb.id !== fb.id || hb.papel !== fb.papel) {
hb.id = fb.id; hb.papel = fb.papel;
if (hb._segs) hb._segs = hb._segs.map(function (ib) { return { id: fb.id, papel: fb.papel, seg: ib.seg, sil: ib.sil }; });
}
}
else { try { hb = t(fb, Ja, Ka); } catch (ib) { hb = null; } if (hb && gb) G(gb, hb); }
if (hb) { hb._el = fb; hb._ordK = String(fb.chave || fb.id); La.push(hb); }
});
La.sort(function (fb, gb) { return (gb._min - fb._min) || (fb._ordK < gb._ordK ? -1 : (fb._ordK > gb._ordK ? 1 : 0)); });
if (Ka.arestas !== false) {
for (var Oa = 0; Oa < La.length; Oa++) x(La[Oa]);
var Pa = [Ja.O, Ja.r, Ja.up, Ja.dir].join("|");
for (Oa = 0; Oa < La.length; Oa++) {
var Qa = La[Oa], Ra = [], Sa = Qa._segCand, Ta = !!(Qa._segs && Sa && Qa._segB === Pa), Ua = 0;
for (var Va = Oa + 1; Va < La.length; Va++) {
var Wa = La[Va];
if (Wa._gx0 <= Qa._gx1 && Wa._gx1 >= Qa._gx0 && Wa._gy0 <= Qa._gy1 && Wa._gy1 >= Qa._gy0) {
Ra.push(Wa);
if (Ta && (Ua >= Sa.length || Sa[Ua] !== Wa._n)) Ta = false;
Ua++;
}
}
if (Ta && Ua !== Sa.length) Ta = false;
if (Ta) E.arestasReuso++;
else {
var Xa = M(Qa, Ka);
for (var Ya = 0; Ya < Ra.length; Ya++) if (!M(Ra[Ya], Ka)) Xa = false;
if (!Xa) throw new Error("HidSombra: resultado esvaziado sem como refazer (" + (E.falhaEncher || "?") + ")");
var Za = A(Qa, Ja, Ra, Ka), _a = [];
for (var $a = 0; $a < Za.length; $a++) _a.push({ id: Qa.id, papel: Qa.papel, seg: Za[$a].s, sil: Za[$a].sil });
if (Qa._segs) K(Qa, -Qa._segs.length * 96);
Qa._segs = _a; Qa._segB = Pa; Qa._segCand = Ra.map(function (fb) { return fb._n; }); K(Qa, _a.length * 96);
}
var ab = Qa._segs; for (var bb = 0; bb < ab.length; bb++) Na.arestas.push(ab[bb]);
}
}
} finally {
k();
for (var cb = 0; cb < La.length; cb++) La[cb]._el = null;
}
La.forEach(function (fb) { Na.imagens.push({ id: fb.id, papel: fb.papel, x: fb.x, y: fb.y, w: fb.w, h: fb.h, ang: fb.ang, W: fb.W, H: fb.H, rgba: fb.rgba }); });
var db = E.size, eb = E.bytes;
J(false);
E.ultimoAparar = { antes: db, depois: E.size, mbAntes: Math.round(eb / 1048576), mbDepois: Math.round(E.bytes / 1048576), elementos: Ia.length };
return Na;
}
function O(Ia) {
var Ja = Ia.pos, Ka = Ia.idx, La = Ja.length / 3, Ma = [0, 0, 0], Na = [0, 0, 0, 0, 0, 0], Oa = [0.6, 0.5, 0.62], Pa, Qa;
if (!La || !Ia.nrm) return Ia;
for (Pa = 0; Pa < La; Pa++) for (Qa = 0; Qa < 3; Qa++) Ma[Qa] += Ja[3 * Pa + Qa] / La;
for (Pa = 0; Pa < La; Pa++) { var Ra = Ja[3 * Pa] - Ma[0], Sa = Ja[3 * Pa + 1] - Ma[1], Ta = Ja[3 * Pa + 2] - Ma[2]; Na[0] += Ra * Ra; Na[1] += Ra * Sa; Na[2] += Ra * Ta; Na[3] += Sa * Sa; Na[4] += Sa * Ta; Na[5] += Ta * Ta; }
for (Qa = 0; Qa < 40; Qa++) {
var Ua = Na[0] * Oa[0] + Na[1] * Oa[1] + Na[2] * Oa[2], Va = Na[1] * Oa[0] + Na[3] * Oa[1] + Na[4] * Oa[2], Wa = Na[2] * Oa[0] + Na[4] * Oa[1] + Na[5] * Oa[2], Xa = Math.sqrt(Ua * Ua + Va * Va + Wa * Wa);
if (!(Xa > 0)) return Ia; Oa = [Ua / Xa, Va / Xa, Wa / Xa];
}
var Ya = [];
for (Pa = 0; Pa + 2 < Ka.length; Pa += 3) {
var Za = [0, 0, 0], _a = [0, 0, 0];
for (Qa = 0; Qa < 3; Qa++) for (var $a = 0; $a < 3; $a++) { Za[Qa] += Ja[3 * Ka[Pa + $a] + Qa] / 3; _a[Qa] += Ia.nrm[3 * Ka[Pa + $a] + Qa]; }
var ab = [Za[0] - Ma[0], Za[1] - Ma[1], Za[2] - Ma[2]], bb = ab[0] * Oa[0] + ab[1] * Oa[1] + ab[2] * Oa[2], cb = [ab[0] - bb * Oa[0], ab[1] - bb * Oa[1], ab[2] - bb * Oa[2]];
if ((cb[0] * _a[0] + cb[1] * _a[1] + cb[2] * _a[2]) < -0.3 * Math.sqrt(cb[0] * cb[0] + cb[1] * cb[1] + cb[2] * cb[2]) * Math.sqrt(_a[0] * _a[0] + _a[1] * _a[1] + _a[2] * _a[2])) continue;
Ya.push(Ka[Pa], Ka[Pa + 1], Ka[Pa + 2]);
}
return { pos: Ja, nrm: Ia.nrm, idx: Ya, base: Ia.base };
}
function P(Ia, Ja, Ka) {
Ka = Ka || {}; Ka.ppm = Ka.ppm || 1200;
var La = [], Ma = [], Na = [];
try {
Ia.forEach(function (Oa) {
var Pa = Oa.papel === "tubo", Qa = Oa;
if (Pa) { Qa = {}; Object.keys(Oa).forEach(function (Sa) { Qa[Sa] = Oa[Sa]; }); Qa.malhas = Oa.malhas.map(O); }
var Ra = t(Qa, Ja, Ka); if (!Ra) return;
Ra._ifc = Oa.ifc || ""; Ra._veu = !!Oa.veu; if (Pa) Ra._tolS = 0.2; x(Ra); La.push(Ra); if (!Oa.veu) Ma.push(Ra);
});
La.forEach(function (Oa) {
A(Oa, Ja, Ma.filter(function (Pa) { return Pa !== Oa; }), Ka).forEach(function (Pa) { Na.push({ id: Oa.id, papel: Oa.papel, ifc: Oa._ifc, veu: Oa._veu, seg: Pa.s, sil: Pa.sil }); });
});
} finally { k(); }
return Na;
}
function Q(Ia, Ja, Ka) {
var La = [], Ma = [], Na = Ia.idx;
function Oa(_a) { return function ($a) { return $a[_a]; }; }
for (var Pa = 0; Pa + 2 < Na.length; Pa += 3) {
var Qa = [], Ra = [];
for (var Sa = 0; Sa < 3; Sa++) { var Ta = Na[Pa + Sa]; Qa.push([Ia.pos[3 * Ta], Ia.pos[3 * Ta + 1], Ia.pos[3 * Ta + 2]]); Ra.push(Ia.nrm ? [Ia.nrm[3 * Ta], Ia.nrm[3 * Ta + 1], Ia.nrm[3 * Ta + 2]] : [0, 0, 0]); }
var Ua = [[{ p: Qa[0], n: Ra[0] }, { p: Qa[1], n: Ra[1] }, { p: Qa[2], n: Ra[2] }]];
for (var Va = 0; Va < 3 && Ua.length; Va++) {
var Wa = Oa(Va), Xa = [];
Ua.forEach(function (_a) { r([_a[0].p, _a[1].p, _a[2].p], [_a[0].n, _a[1].n, _a[2].n], Wa, Ja[Va], Ka[Va]).forEach(function ($a) { Xa.push($a); }); });
Ua = Xa;
}
Ua.forEach(function (_a) { _a.forEach(function ($a) { La.push($a.p[0], $a.p[1], $a.p[2]); Ma.push($a.n[0], $a.n[1], $a.n[2]); }); });
}
var Ya = []; for (var Za = 0; Za < La.length / 3; Za++) Ya.push(Za);
return { pos: La, nrm: Ia.nrm ? Ma : null, idx: Ya, base: Ia.base };
}
var R = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function S(Ia) {
try {
if (typeof document === "undefined") return null;
var Ja = R && Ia.rgba && typeof Ia.rgba === "object" ? R.get(Ia.rgba) : null;
if (Ja) return Ja;
var Ka = document.createElement("canvas"); Ka.width = Ia.W; Ka.height = Ia.H;
var La = Ka.getContext("2d"), Ma = La.createImageData(Ia.W, Ia.H); Ma.data.set(Ia.rgba); La.putImageData(Ma, 0, 0);
var Na = Ka.toDataURL("image/png");
if (Na && R && Ia.rgba && typeof Ia.rgba === "object") R.set(Ia.rgba, Na);
return Na;
} catch (Oa) { return null; }
}
function T() { try { if (typeof performance !== "undefined" && performance.timeOrigin) return performance.timeOrigin + performance.now(); } catch (Ia) {} return Date.now(); }
var U = typeof importScripts === "function" && typeof document === "undefined" && typeof self !== "undefined" && typeof module === "undefined";
function V(Ia) {
if (!Ia || typeof Ia.f === "function" || !Ia.plano) return Ia;
var Ja = Ia.plano, Ka = Ja[0], La = Ja[1], Ma = Ja[2], Na = Ja[3];
return { f: function (Oa) { return Ka * Oa[0] + La * Oa[1] + Ma * Oa[2] + Na; }, lo: Ia.lo, hi: Ia.hi };
}
function W(Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = new Float64Array(La * 3), Qa = Ja ? new Float64Array(La * 3) : null;
for (var Ra = 0; Ra < La; Ra++) {
var Sa = Ia[Ra * 3], Ta = Ia[Ra * 3 + 1], Ua = Ia[Ra * 3 + 2];
Pa[Ra * 3] = Ma[0] * Sa + Ma[4] * Ta + Ma[8] * Ua + Ma[12]; Pa[Ra * 3 + 1] = Ma[1] * Sa + Ma[5] * Ta + Ma[9] * Ua + Ma[13]; Pa[Ra * 3 + 2] = Ma[2] * Sa + Ma[6] * Ta + Ma[10] * Ua + Ma[14];
if (Qa) {
var Va = Ja[Ra * 3], Wa = Ja[Ra * 3 + 1], Xa = Ja[Ra * 3 + 2];
var Ya = Na[0] * Va + Na[3] * Wa + Na[6] * Xa, Za = Na[1] * Va + Na[4] * Wa + Na[7] * Xa, _a = Na[2] * Va + Na[5] * Wa + Na[8] * Xa;
var $a = 1 / (Math.sqrt(Ya * Ya + Za * Za + _a * _a) || 1);
Qa[Ra * 3] = Ya * $a; Qa[Ra * 3 + 1] = Za * $a; Qa[Ra * 3 + 2] = _a * $a;
}
}
var ab = Ka || (function () { var bb = []; for (var cb = 0; cb < La; cb++) bb.push(cb); return bb; })();
return { pos: Pa, nrm: Qa, idx: ab, base: Oa };
}
function X(Ia, Ja) {
var Ka = [], La = [], Ma = {};
var Na = Ia.map(function (Oa) {
return { id: Oa.id, papel: Oa.papel, eixo2d: Oa.eixo2d || null, chave: Oa.chave || null, malhas: Oa.malhas.map(function (Pa) {
if (Pa.g != null && Ja) {
var Qa = Pa.base || null;
if (!Ja.has(Pa.g) && !Ma[Pa.g]) {
Ma[Pa.g] = 1;
var Ra = new Pa.A.constructor(Pa.A.subarray(0, Pa.nV * 3)), Sa = Pa.N ? new Pa.N.constructor(Pa.N.subarray(0, Pa.nV * 3)) : null, Ta = Pa.I ? new Pa.I.constructor(Pa.I) : null;
La.push({ g: Pa.g, A: Ra, N: Sa, I: Ta, nV: Pa.nV }); Ka.push(Ra.buffer); if (Sa) Ka.push(Sa.buffer); if (Ta) Ka.push(Ta.buffer);
Ja.set(Pa.g, Ra.byteLength + (Sa ? Sa.byteLength : 0) + (Ta ? Ta.byteLength : 0));
}
return { g: Pa.g, e16: Array.prototype.slice.call(Pa.e16), nm: Array.prototype.slice.call(Pa.nm), base: Qa ? [Qa[0], Qa[1], Qa[2]] : null, suave: !!(Qa && Qa.suave) };
}
var Ua = Pa.pos instanceof Float64Array ? Pa.pos : new Float64Array(Pa.pos), Va = Pa.nrm ? (Pa.nrm instanceof Float64Array ? Pa.nrm : new Float64Array(Pa.nrm)) : null;
var Wa = Pa.idx, Xa = (Wa && Wa.BYTES_PER_ELEMENT === 2) ? new Uint16Array(Wa) : new Uint32Array(Wa);
if (Ka.indexOf(Ua.buffer) < 0) Ka.push(Ua.buffer);
if (Va && Ka.indexOf(Va.buffer) < 0) Ka.push(Va.buffer);
Ka.push(Xa.buffer);
var Ya = Pa.base || null;
return { pos: Ua, nrm: Va, idx: Xa, base: Ya ? [Ya[0], Ya[1], Ya[2]] : null, suave: !!(Ya && Ya.suave) };
}) };
});
return { els: Na, geos: La, transfer: Ka };
}
var Y = new Map();
function Z(Ia) {
Ia.forEach(function (Ja) {
var Ka = Ja.malhas, La = null, Ma = false;
for (var Na = 0; Na < Ka.length; Na++) if (Ka[Na].g != null) { Ma = true; if (!Y.has(Ka[Na].g)) throw new Error("geometria " + Ka[Na].g + " não chegou ao processo paralelo"); }
var Oa = function () {
if (La) return La;
La = Ka.map(function (Pa) {
if (Pa.g != null) { var Qa = Y.get(Pa.g), Ra = W(Qa.A, Qa.N, Qa.I, Qa.nV, Pa.e16, Pa.nm, Pa.base); Ra.suave = Pa.suave; Pa = Ra; }
return Pa;
});
La.forEach(function (Pa) { if (Pa.base && Pa.suave) Pa.base.suave = true; delete Pa.suave; if (!Pa.base) delete Pa.base; });
return La;
};
if (Ma) Object.defineProperty(Ja, "malhas", { get: Oa, enumerable: true, configurable: true }); else Ja.malhas = Oa();
if (!Ja.chave) delete Ja.chave; if (!Ja.eixo2d) delete Ja.eixo2d;
});
return Ia;
}
function _(Ia, Ja) {
var Ka = [], La = {}, Ma = {}, Na = Ia.arestas.length, Oa = new Float64Array(Na * 4), Pa = new Int32Array(Na), Qa = new Uint8Array(Na);
var Ra = [Oa.buffer, Pa.buffer, Qa.buffer];
for (var Sa = 0; Sa < Na; Sa++) {
var Ta = Ia.arestas[Sa], Ua = La[Ta.id];
if (Ua === undefined) { Ua = La[Ta.id] = Ka.length; Ka.push(Ta.id); Ma[Ta.id] = Ta.papel; }
Oa[Sa * 4] = Ta.seg[0]; Oa[Sa * 4 + 1] = Ta.seg[1]; Oa[Sa * 4 + 2] = Ta.seg[2]; Oa[Sa * 4 + 3] = Ta.seg[3]; Pa[Sa] = Ua; Qa[Sa] = Ta.sil ? 1 : 0;
}
var Va = Ia.imagens.map(function (Wa) {
var Xa = { id: Wa.id, papel: Wa.papel, x: Wa.x, y: Wa.y, w: Wa.w, h: Wa.h, ang: Wa.ang, W: Wa.W, H: Wa.H };
if (Ja) { Xa.rgba = new Uint8ClampedArray(Wa.rgba); Ra.push(Xa.rgba.buffer); }
return Xa;
});
return { imagens: Va, ids: Ka, papeis: Ka.map(function (Wa) { return Ma[Wa]; }), segs: Oa, ia: Pa, sil: Qa, transfer: Ra };
}
function $(Ia) {
var Ja = [], Ka = Ia.sil ? Ia.sil.length : 0;
for (var La = 0; La < Ka; La++) Ja.push({ id: Ia.ids[Ia.ia[La]], papel: Ia.papeis[Ia.ia[La]], seg: [Ia.segs[La * 4], Ia.segs[La * 4 + 1], Ia.segs[La * 4 + 2], Ia.segs[La * 4 + 3]], sil: Ia.sil[La] === 1 });
return { imagens: Ia.imagens || [], arestas: Ja };
}
if (U) {
var aa = new Map(), ba = false, ca = [], da = false;
var ea = function () { var Ia = null; aa.forEach(function (Ja) { if (!Ia || (Ja.prio || 0) > (Ia.prio || 0) || ((Ja.prio || 0) === (Ia.prio || 0) && Ja.gen > Ia.gen)) Ia = Ja; }); if (Ia) aa["delete"](Ia.vista); return Ia; };
var fa = function () { if (aa.size && !ba) { ba = true; setTimeout(pa, 0); } };
var ga = function () { return typeof OffscreenCanvas !== "undefined" && typeof FileReaderSync !== "undefined"; };
var ha = typeof WeakMap !== "undefined" ? new WeakMap() : null;
var ia = typeof WeakMap !== "undefined" ? new WeakMap() : null, ja = 0, ka = new Map(), la = 8, ma = { blobs: 0, blobMs: 0, guardados: 0, refs: 0 };
var na = function (Ia) { var Ja = ia && ia.get(Ia); if (!Ja) { Ja = ++ja; if (ia) ia.set(Ia, Ja); } return Ja; };
var oa = function (Ia) {
var Ja = ha && ha.get(Ia.rgba); if (Ja) { ma.guardados++; return Promise.resolve(Ja); }
var Ka = T(); ma.blobs++;
try {
var La = new OffscreenCanvas(Ia.W, Ia.H), Ma = La.getContext("2d"), Na = Ma.createImageData(Ia.W, Ia.H); Na.data.set(Ia.rgba); Ma.putImageData(Na, 0, 0);
return La.convertToBlob({ type: "image/png" }).then(function (Oa) { var Pa = new FileReaderSync().readAsDataURL(Oa); ma.blobMs += T() - Ka; if (ha && Pa) ha.set(Ia.rgba, Pa); return Pa; }, function () { return null; });
} catch (Oa) { return Promise.resolve(null); }
};
var pa = function () {
ba = false;
if (da) { ba = true; setTimeout(pa, 5); return; }
var Ia = []; aa.forEach(function (Za) { Ia.push({ vista: String(Za.vista).slice(0, 40), prio: Za.prio, gen: Za.gen }); });
var Ja = ea(); if (!Ja) return;
var Ka = T(), La = 0;
var Ma = Date.now(), Na, Oa = E.acertos, Pa = E.arestasReuso, Qa = Ja.els ? Ja.els.length : 0;
try {
if (Ja.teto) E.TETO_CENA = Ja.teto;
var Ra = Ja.o || {}; Ra.faixa = V(Ra.faixa);
if (!Ra.faixa) delete Ra.faixa;
Na = N(Z(Ja.els), Ja.B, Ra); La = T();
} catch (Za) { self.postMessage({ tipo: "erro", gen: Ja.gen, mensagem: String(Za && Za.message || Za) }); return; }
Ja.els = null;
var Sa = !Ja.png || !ga();
var Ta = _(Na, Sa || Ja.rgba);
ma = { blobs: 0, blobMs: 0, guardados: 0, refs: 0 };
var Ua = (!Sa && !Ja.rgba && ka.get(Ja.vista)) || null, Va = Na.imagens.map(function (Za) { return na(Za.rgba); }), Wa = [];
Na.imagens.forEach(function (Za, _a) { Ta.imagens[_a].pid = Va[_a]; if (Ua && Ua.has(Va[_a])) { Ta.imagens[_a].pngRef = Va[_a]; ma.refs++; } else Wa.push(_a); });
if (!Sa && !Ja.rgba) { ka["delete"](Ja.vista); ka.set(Ja.vista, new Set(Va)); while (ka.size > la) ka["delete"](ka.keys().next().value); }
var Xa = function (Za) {
if (Za) for (var _a = 0; _a < Za.length; _a++) if (Za[_a]) Ta.imagens[Wa[_a]].href = Za[_a];
self.postMessage({ tipo: "pronto", gen: Ja.gen, imagens: Ta.imagens, ids: Ta.ids, papeis: Ta.papeis, segs: Ta.segs, ia: Ta.ia, sil: Ta.sil, ms: Date.now() - Ma, vista: Ja.vista, etapas: { png: { codificados: ma.blobs, msCodificar: Math.round(ma.blobMs), msEtapa: Math.round(T() - La), jaGuardados: ma.guardados, porReferencia: ma.refs }, recebido: Ja._tRec, inicio: Ka, desenhado: La, fim: T(), filaAoComecar: Ia, prio: Ja.prio, aparar: E.ultimoAparar, cacheSize: E.size, antes: ca.slice() }, cacheBytes: E.bytes, acertos: E.acertos - Oa, arestasReuso: E.arestasReuso - Pa, n: Qa }, Ta.transfer);
};
ca.push({ vista: String(Ja.vista).slice(0, 40), gen: Ja.gen, prio: Ja.prio, inicio: Ka, fim: T(), n: Qa, acertos: E.acertos - Oa }); if (ca.length > 6) ca.shift();
var Ya = Xa; Xa = function (Za) { Ya(Za); fa(); };
if (Sa) Xa(null);
else Promise.all(Wa.map(function (Za) { return oa(Na.imagens[Za]); })).then(Xa, function () { Xa(null); });
};
self.onmessage = function (Ia) {
var Ja = Ia.data || {};
Ja._tRec = T();
if (Ja.tipo === "limpar") { E.clear(); E.bytes = 0; return; }
if (Ja.tipo === "limparGeo") { Y.clear(); return; }
if (Ja.tipo === "pngReset") { ka.clear(); return; }
if (Ja.tipo === "testePng") {
if (!ga()) { self.postMessage({ tipo: "testePng", ms: -1 }); return; }
da = true;
var Ka = 256, La = T(), Ma = new Uint8ClampedArray(Ka * Ka * 4);
for (var Na = 0; Na < Ma.length; Na += 4) { Ma[Na] = Na & 255; Ma[Na + 1] = (Na >> 8) & 255; Ma[Na + 2] = 128; Ma[Na + 3] = 255; }
try {
var Oa = new OffscreenCanvas(Ka, Ka), Pa = Oa.getContext("2d"), Qa = Pa.createImageData(Ka, Ka); Qa.data.set(Ma); Pa.putImageData(Qa, 0, 0);
Oa.convertToBlob({ type: "image/png" }).then(function (Ta) { new FileReaderSync().readAsDataURL(Ta); da = false; self.postMessage({ tipo: "testePng", ms: T() - La }); }, function () { da = false; self.postMessage({ tipo: "testePng", ms: 1e9 }); });
} catch (Ta) { da = false; self.postMessage({ tipo: "testePng", ms: 1e9 }); }
return;
}
if (Ja.geos) { for (var Ra = 0; Ra < Ja.geos.length; Ra++) Y.set(Ja.geos[Ra].g, Ja.geos[Ra]); Ja.geos = null; }
if (Ja.tipo !== "renderizar") return;
var Sa = aa.get(Ja.vista);
if (Sa) self.postMessage({ tipo: "descartado", gen: Sa.gen });
aa.set(Ja.vista, Ja);
fa();
};
}
var qa = { png: new Map(), geo: new Map(), TETO_GEO: 192 * 1048576, w: null, falhou: false, gen: 0, voo: {}, ultimaGen: {}, prontos: new Map(), porVista: new Map(), MAX: 2, motivo: "" };
function ra() {
var Ia = ""; try { Ia = (a.CONFIG && a.CONFIG.versao) || ""; } catch (Ja) { Ia = ""; }
return "js/biminstsombra.js" + (Ia ? "?v=" + encodeURIComponent(Ia) : "");
}
function sa(Ia) { var Ja = Ha.aoPronto; if (typeof Ja === "function") { try { Ja(Ia); } catch (Ka) {} } }
function ta(Ia) {
qa.falhou = true; qa.motivo = Ia || "erro";
try { if (qa.w) qa.w.terminate(); } catch (Ka) {}
qa.w = null; qa.geo.clear(); qa.png.clear();
var Ja = Object.keys(qa.voo).length; qa.voo = {};
if (Ja) sa(null);
}
function ua(Ia) {
var Ja = qa.png.get(Ia.vista) || null, Ka = new Map(), La = true;
(Ia.imagens || []).forEach(function (Ma) {
if (Ma.pngRef != null) { var Na = Ja && Ja.get(Ma.pngRef); if (Na) Ma.href = Na; else La = false; delete Ma.pngRef; }
if (Ma.pid != null && Ma.href) Ka.set(Ma.pid, Ma.href);
});
if (!La) { qa.png.clear(); return false; }
if (Ka.size) { qa.png["delete"](Ia.vista); qa.png.set(Ia.vista, Ka); while (qa.png.size > 8) qa.png["delete"](qa.png.keys().next().value); }
return true;
}
function va(Ia, Ja, Ka) {
qa.prontos["delete"](Ia); qa.prontos.set(Ia, Ka);
while (qa.prontos.size > qa.MAX) qa.prontos["delete"](qa.prontos.keys().next().value);
qa.porVista["delete"](Ja); qa.porVista.set(Ja, Ka);
while (qa.porVista.size > qa.MAX) qa.porVista["delete"](qa.porVista.keys().next().value);
Ha.geracaoPronta++;
}
function wa() {
if (qa.falhou) return null;
if (qa.w) return qa.w;
var Ia = null;
try {
if (typeof Ha.criarWorker === "function") Ia = Ha.criarWorker();
else if (typeof Worker !== "undefined" && typeof document !== "undefined" && typeof location !== "undefined" && /^https?:$/.test(location.protocol)) Ia = new Worker(ra());
} catch (Ja) { Ia = null; }
if (!Ia) { qa.falhou = true; qa.motivo = "sem processo paralelo (Worker) neste navegador/endereço"; return null; }
Ia.onmessage = function (Ja) {
var Ka = T(), La = Ja.data || {}, Ma = qa.voo[La.gen];
Ha.respostas = (Ha.respostas || []).slice(-9); Ha.respostas.push({ tipo: La.tipo, gen: La.gen, recebidoPagina: Ka, etapas: La.etapas || null, ms: La.ms, acertos: La.acertos, n: La.n, valia: !!Ma });
if (La.tipo === "testePng" && La.ms > Ha.LIMITE_TESTE_PNG_MS && (Ha._testesPng = (Ha._testesPng || 0) + 1) < 3) {
Ha.testePngMs = Ha.testePngMs == null ? La.ms : Math.min(Ha.testePngMs, La.ms);
setTimeout(function () { try { if (qa.w === Ia) Ia.postMessage({ tipo: "testePng" }); } catch (Qa) {} }, 2000);
return;
}
if (La.tipo === "testePng") { Ha.testePngMs = Ha.testePngMs == null ? La.ms : Math.min(Ha.testePngMs, La.ms); if (La.ms > Ha.LIMITE_TESTE_PNG_MS) xa("o teste do PNG no processo paralelo levou " + Math.round(La.ms) + " ms (limite " + Ha.LIMITE_TESTE_PNG_MS + " ms: navegador sem aceleração de vídeo)"); return; }
if (La.tipo === "pronto" && La.vista != null && !ua(La)) { ta("o PNG guardado de uma peça não estava na página"); return; }
if (!Ma) return;
delete qa.voo[La.gen];
if (La.tipo === "descartado") return;
if (La.tipo === "erro") { ta("o processo paralelo falhou: " + La.mensagem); return; }
if (La.tipo !== "pronto") return;
var Na = $(La); Na.ms = La.ms; Na.gen = La.gen; Na.assin = Ma.assin; Na.cacheBytes = La.cacheBytes; Ha.ultimoWorker = { ms: La.ms, n: La.n, acertos: La.acertos, arestasReuso: La.arestasReuso, cacheMB: Math.round((La.cacheBytes || 0) / 1048576) };
va(Ma.assin, Ma.vista, Na);
if (La.gen === qa.ultimaGen[Ma.vista]) sa(Ma.assin);
var Oa = La.etapas && La.etapas.png;
var Pa = !!(Oa && Oa.codificados > 0 && (Oa.msEtapa / Oa.codificados > Ha.LIMITE_PNG_MS_IMAGEM || (Oa.codificados <= 50 && Oa.msEtapa > Ha.LIMITE_PNG_MS_ETAPA)));
Ha._lentasSeguidas = Pa ? (Ha._lentasSeguidas || 0) + 1 : 0;
if (Pa && Ha._lentasSeguidas >= 2)
xa("o PNG no processo paralelo ficou lento: " + Math.round(Oa.msEtapa / Oa.codificados) + " ms por imagem (limite " + Ha.LIMITE_PNG_MS_IMAGEM + "), etapa de " + Oa.msEtapa + " ms (limite " + Ha.LIMITE_PNG_MS_ETAPA + ")");
};
Ia.onerror = function (Ja) { if (Ja && Ja.preventDefault) Ja.preventDefault(); ta("o processo paralelo falhou (" + ((Ja && Ja.message) || "erro") + ")"); };
qa.w = Ia;
try { Ia.postMessage({ tipo: "testePng" }); } catch (Ja) {}
return Ia;
}
function xa(Ia) {
if (qa.falhou) return;
try { if (a.console && console.warn) console.warn("[HidSombra] planta das instalações de volta ao caminho síncrono: " + Ia); } catch (Ja) {}
Ha.desligadoPor = Ia;
ta(Ia);
}
function ya(Ia, Ja) {
var Ka = Ja.faixa || null;
return [Ia.O, Ia.r, Ia.up, Ia.dir].join("|") + "|" + (Ja.ppm || 1500) + "|" + (Ka ? (Ka.plano ? Ka.plano.join(",") : "f") + ":" + Ka.lo + "," + Ka.hi : "");
}
function za(Ia, Ja, Ka) { return ya(Ja, Ka) + "#" + Ia.join(";"); }
function Aa() { return !qa.falhou && !!wa(); }
function Ba(Ia) { return qa.prontos.get(Ia) || null; }
function Ca(Ia, Ja) { return qa.porVista.get(ya(Ia, Ja)) || null; }
function Da(Ia) { for (var Ja in qa.voo) if (qa.voo[Ja].assin === Ia) return true; return false; }
function Ea(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
if (Da(Ia)) return true;
var Na = wa(); if (!Na) return false;
var Oa = ya(Ja, Ka), Pa = ++qa.gen, Qa;
var Ra = 0; qa.geo.forEach(function (Va) { Ra += Va; });
if (Ra > qa.TETO_GEO) { try { Na.postMessage({ tipo: "limparGeo" }); } catch (Va) {} qa.geo.clear(); }
var Sa = T();
try { Qa = X(La(true), qa.geo); } catch (Va) { return false; }
var Ta = 0; Qa.transfer.forEach(function (Va) { Ta += Va.byteLength; });
Ha.ultimoPedido = { gen: Pa, materializar: Sa, postado: T(), elementos: Qa.els.length, geometriasEnviadas: Qa.geos.length, bytesTransferidos: Ta, geometriasNoWorker: qa.geo.size, prio: Ha.prioAgora === 0 ? 0 : 1 };
var Ua = Ka.faixa ? { plano: Ka.faixa.plano, lo: Ka.faixa.lo, hi: Ka.faixa.hi } : null;
qa.voo[Pa] = { assin: Ia, vista: Oa }; qa.ultimaGen[Oa] = Pa;
try {
Na.postMessage({ tipo: "renderizar", gen: Pa, vista: Oa, prio: Ha.prioAgora === 0 ? 0 : 1, geos: Qa.geos, els: Qa.els, B: Ja, o: { ppm: Ka.ppm, ppmTubo: Ka.ppmTubo, arestas: Ka.arestas, faixa: Ua }, teto: C,
png: Ma.png !== false, rgba: !!Ma.rgba }, Qa.transfer);
} catch (Va) { delete qa.voo[Pa]; ta("não consegui mandar a vista ao processo paralelo: " + (Va && Va.message || Va)); return false; }
return true;
}
function Fa() { return Object.keys(qa.voo).length; }
function Ga() {
try { if (qa.w) qa.w.terminate(); } catch (Ia) {}
qa.w = null; qa.falhou = false; qa.motivo = ""; qa.voo = {}; qa.geo.clear(); qa.png.clear(); qa.ultimaGen = {}; qa.prontos.clear(); qa.porVista.clear();
}
var Ha = { LIMITE_TESTE_PNG_MS: 400, LIMITE_PNG_MS_IMAGEM: 150, LIMITE_PNG_MS_ETAPA: 1500, desligadoPor: null, testePngMs: null, ligada: true, cache: E, TETO_PX: g, TETO_CACHE_BYTES: h, TETO_CENA_BYTES: C, renderizar: N, renderElemento: t, vetor: P, malhaNaCaixa: Q, malhaMundo: W, agoraEp: T, corBase: q, pngDe: S, recortarTri: r, NEUTRO: b, SS: d,
assincrona: Aa, pedir: Ea, pronto: Ba, ultimoDaVista: Ca, assinatura: za, desenhando: Fa,
reiniciarAssinc: Ga, geracaoPronta: 0, aoPronto: null, criarWorker: null, _as: qa,
_proto: { empacotarPedido: X, desempacotarEls: Z, empacotarSaida: _, desempacotarSaida: $, faixaDoPlano: V } };
Ha.motivoSinc = function () { return qa.motivo; };
if (typeof module !== "undefined" && module.exports) module.exports = Ha;
a.HidSombra = Ha;
})(typeof window !== "undefined" ? window : globalThis);
