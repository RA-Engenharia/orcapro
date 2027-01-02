/*RA:a7dd49a4cae5fdf041c2a55d81917158:928eae57994f2035c5b12326894446c3*/
(function (a) {
"use strict";
var b = 0.001, c = Math.PI * 2;
function d(R, S) { if (a[R]) return a[R]; if (typeof require === "function") { try { return require(S); } catch (T) { return null; } } return null; }
function e(R, S) { return [R[0] - S[0], R[1] - S[1], R[2] - S[2]]; }
function f(R, S) { return [R[1] * S[2] - R[2] * S[1], R[2] * S[0] - R[0] * S[2], R[0] * S[1] - R[1] * S[0]]; }
function g(R, S) { return R[0] * S[0] + R[1] * S[1] + R[2] * S[2]; }
function h(R) { var S = Math.sqrt(g(R, R)); return S > 1e-14 ? [R[0] / S, R[1] / S, R[2] / S] : [0, 0, 0]; }
function i() { return { v: [], f: [], ini: 0 }; }
function j(R) { R.ini = R.f.length; }
function k(R) {
var S = 0, T, U;
for (T = R.ini; T < R.f.length; T++) { U = R.f[T]; S += g(R.v[U[0]], f(R.v[U[1]], R.v[U[2]])); }
if (S < 0) for (T = R.ini; T < R.f.length; T++) { U = R.f[T]; R.f[T] = [U[0], U[2], U[1]]; }
R.cascas = R.cascas || []; R.cascas.push([R.ini, R.f.length]);
}
function l(R, S, T, U) { if (S !== T && T !== U && S !== U) R.f.push([S, T, U]); }
function m(R, S) { var T = R.v.length, U; for (U = 0; U < S.length; U++) R.v.push(S[U]); return { i: T, n: S.length }; }
function n(R, S, T) {
var U = Math.max(S.n, T.n), V, W;
for (V = 0; V < U; V++) {
W = (V + 1) % U;
if (S.n > 1 && T.n > 1) { l(R, S.i + V, S.i + W, T.i + V); l(R, S.i + W, T.i + W, T.i + V); }
else if (T.n > 1) l(R, S.i, T.i + W, T.i + V);
else if (S.n > 1) l(R, S.i + V, S.i + W, T.i);
}
}
function o(R, S, T) {
var U = [0, 0, 0], V, W; for (V = 0; V < S.n; V++) { W = R.v[S.i + V]; U[0] += W[0]; U[1] += W[1]; U[2] += W[2]; }
R.v.push([U[0] / S.n, U[1] / S.n, U[2] / S.n]); var X = R.v.length - 1;
for (V = 0; V < S.n; V++) { if (T) l(R, X, S.i + (V + 1) % S.n, S.i + V); else l(R, X, S.i + V, S.i + (V + 1) % S.n); }
}
function p(R, S, T) {
T = T || {}; j(R);
var U = S.map(function (W) { return m(R, W); }), V;
for (V = 1; V < U.length; V++) n(R, U[V - 1], U[V]);
if (T.volta) n(R, U[U.length - 1], U[0]);
else { if (U[0].n > 1) o(R, U[0], true); if (U[U.length - 1].n > 1) o(R, U[U.length - 1], false); }
k(R);
}
function q(R, S, T, U) {
U = U || {};
var V = U.eixo || [1, 0, 0], W = U.c || [0, 0, 0], X = U.u || (Math.abs(V[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
X = h(e(X, [V[0] * g(X, V), V[1] * g(X, V), V[2] * g(X, V)])); var Y = f(V, X);
j(R);
var Z = S.slice(); if (U.aberto) U.volta = true; if (!U.volta) { if (Z[0][1] > 1e-9) Z.unshift([Z[0][0], 0]); if (Z[Z.length - 1][1] > 1e-9) Z.push([Z[Z.length - 1][0], 0]); }
var _ = Z.map(function (aa) {
var ba = [W[0] + V[0] * aa[0], W[1] + V[1] * aa[0], W[2] + V[2] * aa[0]]; if (aa[1] <= 1e-9) return m(R, [ba]);
var ca = [], da, ea, fa, ga; for (da = 0; da < T; da++) { ea = c * da / T + (U.fase || 0); fa = Math.cos(ea) * aa[1]; ga = Math.sin(ea) * aa[1]; ca.push([ba[0] + X[0] * fa + Y[0] * ga, ba[1] + X[1] * fa + Y[1] * ga, ba[2] + X[2] * fa + Y[2] * ga]); }
return m(R, ca);
}), $;
for ($ = 1; $ < _.length; $++) if (_[$ - 1].n > 1 || _[$].n > 1) n(R, _[$ - 1], _[$]);
if (U.volta) n(R, _[_.length - 1], _[0]);
k(R);
}
function r(R, S, T, U, V, W) { var X = [], Y, Z; for (Y = 0; Y <= W; Y++) { Z = U + (V - U) * Y / W; X.push([R + T * Math.cos(Z), S + T * Math.sin(Z)]); } return X; }
function s(R, S) {
var T = Math.cos((S == null ? 32 : S) * Math.PI / 180), U = R.f.length, V = [], W = [], X, Y, Z, _, $, aa, ba, ca, da;
for (X = 0; X < U; X++) { _ = R.f[X]; $ = R.v[_[0]]; aa = R.v[_[1]]; ba = R.v[_[2]]; ca = f(e(aa, $), e(ba, $)); da = Math.sqrt(g(ca, ca)); W.push(da / 2); V.push(da > 1e-14 ? [ca[0] / da, ca[1] / da, ca[2] / da] : null); }
var ea = {}, fa = [], ga = [];
function ha(ta) { while (ga[ta] !== ta) { ga[ta] = ga[ga[ta]]; ta = ga[ta]; } return ta; }
for (X = 0; X < R.v.length; X++) fa.push([]);
for (X = 0; X < U; X++) for (Y = 0; Y < 3; Y++) { Z = X * 3 + Y; ga.push(Z); fa[R.f[X][Y]].push(Z); var ia = R.f[X][Y], ja = R.f[X][(Y + 1) % 3], ka = ia < ja ? ia + "_" + ja : ja + "_" + ia; (ea[ka] = ea[ka] || []).push(X); }
function la(ta, ua) { _ = R.f[ta]; return ta * 3 + (_[0] === ua ? 0 : _[1] === ua ? 1 : 2); }
Object.keys(ea).forEach(function (ta) {
var ua = ea[ta]; if (ua.length !== 2) return; var va = V[ua[0]], wa = V[ua[1]];
if (va && wa && g(va, wa) < T) return;
ta.split("_").forEach(function (xa) { var ya = +xa, za = ha(la(ua[0], ya)), Aa = ha(la(ua[1], ya)); if (za !== Aa) ga[za] = Aa; });
});
var ma = [], na = [], oa = new Array(U * 3), pa = {}, qa = [], ra = R.luz ? [] : null;
for (X = 0; X < U; X++) for (Y = 0; Y < 3; Y++) {
Z = ha(X * 3 + Y); var sa = R.f[X][Y];
if (pa[Z] == null) { pa[Z] = qa.length; qa.push([0, 0, 0]); ma.push(R.v[sa][0] * b, R.v[sa][1] * b, R.v[sa][2] * b); if (ra) ra.push(R.v[sa][3] || 0); }
oa[X * 3 + Y] = pa[Z];
if (V[X]) { $ = R.v[sa]; aa = h(e(R.v[R.f[X][(Y + 1) % 3]], $)); ba = h(e(R.v[R.f[X][(Y + 2) % 3]], $)); da = W[X] * Math.acos(Math.max(-1, Math.min(1, g(aa, ba)))); ca = qa[pa[Z]]; ca[0] += V[X][0] * da; ca[1] += V[X][1] * da; ca[2] += V[X][2] * da; }
}
qa.forEach(function (ta) { var ua = h(ta); na.push(ua[0], ua[1], ua[2]); });
return { pos: ma, nrm: na, idx: oa, luz: ra, cascas: (R.cascas || []).map(function (ta) { return [ta[0] * 3, ta[1] * 3]; }) };
}
function t(R, S, T, U, V) {
function W(Y, Z) { var _ = new Array(Y.length), $; for ($ = 0; $ < Y.length; $ += 3) { _[$] = T[0] * Y[$] + U[0] * Y[$ + 1] + V[0] * Y[$ + 2] + (Z ? S[0] : 0); _[$ + 1] = T[1] * Y[$] + U[1] * Y[$ + 1] + V[1] * Y[$ + 2] + (Z ? S[1] : 0); _[$ + 2] = T[2] * Y[$] + U[2] * Y[$ + 1] + V[2] * Y[$ + 2] + (Z ? S[2] : 0); } return _; }
var X = { pos: W(R.pos, true), nrm: W(R.nrm, false), idx: R.idx.slice(), cascas: R.cascas.slice() }; if (R.esc) X.esc = R.esc.slice(); return X;
}
var u = null;
function v(R) { var S = [], T, U, V, W; for (T = 0; T < R; T++) { U = 1 - 2 * (T + 0.5) / R; V = Math.sqrt(1 - U * U); W = T * 2.399963229728653; S.push([Math.cos(W) * V, U, Math.sin(W) * V]); } return S; }
function w(R, S, T, U, V) { var W = Math.max(S, T, U), X = 0.02; return W < 1.5 ? R : Math.min(R, Math.max(W / 400, Math.pow(Math.max(S, X) * Math.max(T, X) * Math.max(U, X) / (40 * V), 1 / 3))); }
var x = null;
function y(R, S) { var T = a.SombraGuardada; if (!T) return z(R, S); if (!x) x = String(z) + w + v; return T.lembrar(x, R, S, z); }
function z(R, S) {
S = S || {}; var T = S.alcance || 0.3, U = S.raios ? v(S.raios) : (u = u || v(48)), V = 1e9, W = 1e9, X = 1e9, Y = -1e9, Z = -1e9, _ = -1e9, $, aa, ba, ca, da, ea, fa, ga, ha = 0;
R.forEach(function (Sa) { if (Sa.tapa !== false) ha += Math.floor(Sa.f.length / 3); });
var ia = new Float64Array(ha * 9); ba = 0;
R.forEach(function (Sa) { if (Sa.tapa === false) return; var Ta = Sa.v, Ua = Sa.f; for ($ = 0; $ + 2 < Ua.length; $ += 3) { da = Ua[$] * 3; ea = Ua[$ + 1] * 3; fa = Ua[$ + 2] * 3; for (ga = 0; ga < 3; ga++) { ia[ba + ga] = Ta[da + ga]; ia[ba + 3 + ga] = Ta[ea + ga] - Ta[da + ga]; ia[ba + 6 + ga] = Ta[fa + ga] - Ta[da + ga]; } ba += 9; } for ($ = 0; $ < Ta.length; $ += 3) { if (Ta[$] < V) V = Ta[$]; if (Ta[$] > Y) Y = Ta[$]; if (Ta[$ + 1] < W) W = Ta[$ + 1]; if (Ta[$ + 1] > Z) Z = Ta[$ + 1]; if (Ta[$ + 2] < X) X = Ta[$ + 2]; if (Ta[$ + 2] > _) _ = Ta[$ + 2]; } });
var ja = Math.max(Y - V, Z - W, _ - X, 1e-6), ka = Math.max(6, Math.min(40, Math.round(Math.pow(ha, 1 / 3) * 1.8))), la = w(ja / ka * 1.0001, Y - V, Z - W, _ - X, ha), ma = Math.max(1, Math.ceil((Y - V) / la + 1e-6)), na = Math.max(1, Math.ceil((Z - W) / la + 1e-6)), oa = Math.max(1, Math.ceil((_ - X) / la + 1e-6)), pa = ma * na * oa, qa = new Int32Array(pa + 1), ra = null, sa, ta, ua, va, wa, xa, ya;
function za(Sa, Ta, Ua) { var Va = Math.floor((Sa - Ta) / la); return Va < 0 ? 0 : Va >= Ua ? Ua - 1 : Va; }
for (sa = 0; sa < 2; sa++) {
if (sa) { for ($ = 0; $ < pa; $++) qa[$ + 1] += qa[$]; ra = new Int32Array(qa[pa]); var Aa = qa.slice(0, pa); }
for ($ = 0; $ < ha; $++) {
ca = $ * 9; ta = za(Math.min(ia[ca], ia[ca] + ia[ca + 3], ia[ca] + ia[ca + 6]) - 1e-6, V, ma); ua = za(Math.max(ia[ca], ia[ca] + ia[ca + 3], ia[ca] + ia[ca + 6]) + 1e-6, V, ma); va = za(Math.min(ia[ca + 1], ia[ca + 1] + ia[ca + 4], ia[ca + 1] + ia[ca + 7]) - 1e-6, W, na); wa = za(Math.max(ia[ca + 1], ia[ca + 1] + ia[ca + 4], ia[ca + 1] + ia[ca + 7]) + 1e-6, W, na); xa = za(Math.min(ia[ca + 2], ia[ca + 2] + ia[ca + 5], ia[ca + 2] + ia[ca + 8]) - 1e-6, X, oa); ya = za(Math.max(ia[ca + 2], ia[ca + 2] + ia[ca + 5], ia[ca + 2] + ia[ca + 8]) + 1e-6, X, oa);
for (da = ta; da <= ua; da++) for (ea = va; ea <= wa; ea++) for (fa = xa; fa <= ya; fa++) { ba = da + ma * (ea + na * fa); if (sa) ra[Aa[ba]++] = $; else qa[ba + 1]++; }
}
}
var Ba = new Int32Array(ha), Ca = 0, Da = -1;
var Ea = S.rebote || null, Fa = 0, Ga = [], Ha = null, Ia = null, Ja = null, Ka = U.length;
if (Ea) {
R.forEach(function (Sa) { Ga.push(Fa); Fa += Sa.v.length / 3; }); Ha = new Int32Array(ha * 3); ba = 0;
R.forEach(function (Sa, Ta) { if (Sa.tapa === false) return; for ($ = 0; $ + 2 < Sa.f.length; $ += 3) { Ha[ba++] = Ga[Ta] + Sa.f[$]; Ha[ba++] = Ga[Ta] + Sa.f[$ + 1]; Ha[ba++] = Ga[Ta] + Sa.f[$ + 2]; } });
Ia = new Int32Array(Fa * Ka).fill(-1); Ja = new Float32Array(Fa * Ka);
}
function La(Sa, Ta, Ua, Va, Wa, Xa) {
Ca++; var Ya = za(Sa, V, ma), Za = za(Ta, W, na), _a = za(Ua, X, oa), $a = Va < 0 ? -Va : Va, ab = Wa < 0 ? -Wa : Wa, bb = Xa < 0 ? -Xa : Xa;
var cb = $a < 1e-9 ? 1e9 : (V + (Ya + (Va > 0 ? 1 : 0)) * la - Sa) / Va, db = ab < 1e-9 ? 1e9 : (W + (Za + (Wa > 0 ? 1 : 0)) * la - Ta) / Wa, eb = bb < 1e-9 ? 1e9 : (X + (_a + (Xa > 0 ? 1 : 0)) * la - Ua) / Xa, fb = $a < 1e-9 ? 1e9 : la / $a, gb = ab < 1e-9 ? 1e9 : la / ab, hb = bb < 1e-9 ? 1e9 : la / bb, ib = T, jb = 0;
for (;;) {
var kb = Ya + ma * (Za + na * _a), lb = qa[kb], mb = qa[kb + 1], nb = cb < db ? (cb < eb ? cb : eb) : (db < eb ? db : eb);
for (; lb < mb; lb++) {
var ob = ra[lb]; if (Ba[ob] === Ca) continue; Ba[ob] = Ca; var pb = ob * 9;
var qb = ia[pb + 3], rb = ia[pb + 4], sb = ia[pb + 5], tb = ia[pb + 6], ub = ia[pb + 7], vb = ia[pb + 8], wb = Wa * vb - Xa * ub, xb = Xa * tb - Va * vb, yb = Va * ub - Wa * tb, zb = qb * wb + rb * xb + sb * yb;
if (zb > -1e-14 && zb < 1e-14) continue;
var Ab = 1 / zb, Bb = Sa - ia[pb], Cb = Ta - ia[pb + 1], Db = Ua - ia[pb + 2], Eb = (Bb * wb + Cb * xb + Db * yb) * Ab; if (Eb < 0 || Eb > 1) continue;
var Fb = Cb * sb - Db * rb, Gb = Db * qb - Bb * sb, Hb = Bb * rb - Cb * qb, Ib = (Va * Fb + Wa * Gb + Xa * Hb) * Ab; if (Ib < 0 || Eb + Ib > 1) continue;
var Jb = (tb * Fb + ub * Gb + vb * Hb) * Ab; if (Jb > 1e-5 && Jb < ib) { ib = Jb; jb = zb > 0 ? 1 : -1; Da = ob; }
}
if ((jb && ib <= nb) || nb >= T) break;
if (cb <= db && cb <= eb) { Ya += Va > 0 ? 1 : -1; if (Ya < 0 || Ya >= ma) break; cb += fb; } else if (db <= eb) { Za += Wa > 0 ? 1 : -1; if (Za < 0 || Za >= na) break; db += gb; } else { _a += Xa > 0 ? 1 : -1; if (_a < 0 || _a >= oa) break; eb += hb; }
}
return jb ? ib * jb : 0;
}
var Ma = R.map(function (Sa, Ta) {
if (Sa.recebe === false) return new Array(Sa.v.length / 3).join("0").split("").concat("0").map(Number);
var Ua = Sa.v.length / 3, Va = new Float64Array(Ua * 3), Wa = new Array(Ua), Xa = [], Ya = null;
for ($ = 0; $ + 2 < Sa.f.length; $ += 3) {
da = Sa.f[$] * 3; ea = Sa.f[$ + 1] * 3; fa = Sa.f[$ + 2] * 3; var Za = Sa.v[ea] - Sa.v[da], _a = Sa.v[ea + 1] - Sa.v[da + 1], $a = Sa.v[ea + 2] - Sa.v[da + 2], ab = Sa.v[fa] - Sa.v[da], bb = Sa.v[fa + 1] - Sa.v[da + 1], cb = Sa.v[fa + 2] - Sa.v[da + 2], db = _a * cb - $a * bb, eb = $a * ab - Za * cb, fb = Za * bb - _a * ab;
[da, ea, fa].forEach(function (lb) { Va[lb] += db; Va[lb + 1] += eb; Va[lb + 2] += fb; });
}
var gb = new Float64Array(Ua * 4); for ($ = 0; $ + 2 < Sa.f.length; $ += 3) for (aa = 0; aa < 3; aa++) { da = Sa.f[$ + aa]; for (ba = 1; ba < 3; ba++) { ea = Sa.f[$ + (aa + ba) % 3] * 3; gb[da * 4] += Sa.v[ea]; gb[da * 4 + 1] += Sa.v[ea + 1]; gb[da * 4 + 2] += Sa.v[ea + 2]; gb[da * 4 + 3]++; } }
function hb(lb, mb) {
var nb = Va[lb * 3], ob = Va[lb * 3 + 1], pb = Va[lb * 3 + 2], qb = Math.sqrt(nb * nb + ob * ob + pb * pb); if (!(qb > 0)) return 0; nb /= qb; ob /= qb; pb /= qb;
var rb = gb[lb * 4 + 3] || 1, sb = 0, tb = 0, ub = 0, vb = 0, wb = Sa.v[lb * 3] + nb * 6e-4 + (gb[lb * 4] / rb - Sa.v[lb * 3]) * mb, xb = Sa.v[lb * 3 + 1] + ob * 6e-4 + (gb[lb * 4 + 1] / rb - Sa.v[lb * 3 + 1]) * mb, yb = Sa.v[lb * 3 + 2] + pb * 6e-4 + (gb[lb * 4 + 2] / rb - Sa.v[lb * 3 + 2]) * mb;
for (aa = 0; aa < U.length; aa++) { var zb = U[aa], Ab = zb[0] * nb + zb[1] * ob + zb[2] * pb; if (Ab < 0.08) continue; vb++; tb += Ab; var Bb = La(wb, xb, yb, zb[0], zb[1], zb[2]); if (Bb < 0) { ub++; sb += Ab; } else if (Bb > 0) { var Cb = Ab * Math.sqrt(1 - Bb / T); sb += Cb; } if (Ea) { ba = (Ga[Ta] + lb) * Ka + aa; Ia[ba] = Bb > 0 ? Da : -1; Ja[ba] = Bb > 0 ? Cb : 0; } }
if (Ea && tb) for (aa = 0; aa < Ka; aa++) Ja[(Ga[Ta] + lb) * Ka + aa] /= tb;
return ub > vb * 0.5 ? -1 : tb ? sb / tb : 0;
}
for ($ = 0; $ < Ua; $++) { var ib = hb($, 0); if (ib < 0) ib = hb($, 0.12); if (ib < 0) ib = hb($, 0.4); if (ib < 0) { Xa.push($); ib = 1; } Wa[$] = ib; }
if (Xa.length) {
Ya = {}; Xa.forEach(function (lb) { Ya[lb] = []; });
for ($ = 0; $ + 2 < Sa.f.length; $ += 3) for (aa = 0; aa < 3; aa++) { da = Sa.f[$ + aa]; if (Ya[da]) Ya[da].push(Sa.f[$ + (aa + 1) % 3], Sa.f[$ + (aa + 2) % 3]); }
for (ba = 0; ba < 6 && Xa.length; ba++) { var jb = [], kb = Xa.filter(function (lb) { var mb = Ya[lb].filter(function (nb) { return !Ya[nb]; }); if (!mb.length) return true; jb.push([lb, mb.reduce(function (nb, ob) { return nb + Wa[ob]; }, 0) / mb.length]); return false; }); jb.forEach(function (lb) { Wa[lb[0]] = lb[1]; delete Ya[lb[0]]; }); if (!jb.length) break; Xa = kb; }
}
return Wa.map(function (lb) { return Math.round(Math.max(0, Math.min(1, lb)) * 1000) / 1000; });
});
if (!Ea) return Ma;
var Na = new Float64Array(Fa), Oa = new Float64Array(Fa), Pa = new Float64Array(Fa); Ma.forEach(function (Sa, Ta) { var Ua = Array.isArray(Ea) ? Ea[Ta] : Ea; Sa.forEach(function (Va, Wa) { Oa[Ga[Ta] + Wa] = Na[Ga[Ta] + Wa] = 1 - Va; Pa[Ga[Ta] + Wa] = Ua; }); });
for (sa = 0; sa < 5; sa++) {
var Qa = new Float64Array(Fa);
for ($ = 0; $ < Fa; $++) { var Ra = 0; for (aa = 0; aa < Ka; aa++) { da = Ia[$ * Ka + aa]; if (da < 0) continue; da *= 3; ea = Ha[da]; Ra += Ja[$ * Ka + aa] * (Na[ea] * Pa[ea] + Na[Ha[da + 1]] * Pa[Ha[da + 1]] + Na[Ha[da + 2]] * Pa[Ha[da + 2]]) / 3; } Qa[$] = Math.min(1, Oa[$] + Ra); }
Na = Qa;
}
return Ma.map(function (Sa, Ta) { return Sa.map(function (Ua, Va) { var Wa = Na[Ga[Ta] + Va], Xa = Pa[Ga[Ta] + Va], Ya = Wa * (1 - Xa) / Math.max(1e-6, 1 - Xa * Wa); return Math.round(Math.max(0, Math.min(1, 1 - Ya)) * 1000) / 1000; }); });
}
var A = { soldavel: "regmono-registro-esfera-soldavel", borboleta: "regmono-registro-esfera-monobloco-roscavel" };
function B(R) { var S = d("HidFotosDados", "./hidfotosdados.js"); S = S && (S.HidFotosDados || S); return ((S && S.itens) || []).filter(function (T) { return T.id === R; })[0] || null; }
function C(R) { return parseFloat(String(R).replace(",", ".")); }
var D = {};
function E(R, S) {
var T = A[R]; if (!T) return null; var U = T + "|" + S; if (D[U]) return D[U];
var V = B(T); if (!V) return null; var W = Object.keys(V.cotas).map(Number).sort(function (ea, fa) { return ea - fa; });
function X(ea) { var fa = V.cotas[ea]; return [C(fa[0]), C(fa[1]), C(fa[2])]; }
var Y, Z = W.indexOf(+S) >= 0;
if (Z) Y = X(+S);
else {
var _ = W[0], $ = W[1], aa; for (aa = 1; aa < W.length; aa++) if (S > W[aa - 1]) { _ = W[aa - 1]; $ = W[aa]; }
var ba = X(_), ca = X($), da = (S - _) / ($ - _); Y = ba.map(function (ea, fa) { return Math.round((ea + (ca[fa] - ea) * da) * 10) / 10; });
}
return (D[U] = { A: Y[0], B: Y[1], C: Y[2], D: +S, ficha: T, titulo: V.titulo, pag: V.pag, codigo: (V.cod || {})[S] || null, aConferir: !Z });
}
function F(R) {
var S = R.A / 121, T = R.D / 50, U = R.C / 102, V = R.D / 2 + 0.15, W = R.D / 2 + 1.9 + 0.076 * R.D, X = W - Math.max(0.7, T), Y = X * 1.2, Z = R.B - W, _ = (Z - Y) / 34.1;
return { u: S, k: T, kc: U, ri: V, rL: W, rS: X, rB: Y, topo: Z, v: _, pb: 32.6 * S, rP: V * 0.9,
yPesc: Y + 4.6 * _, yCubo: Y + 13.9 * _, yCone: Y + 19 * _, rPesc: 19.5 * U, rCubo: 20.85 * U, rCone0: 17.4 * U, rCone1: 10.3 * U, meioC: 9 * U, meioP: 6.7 * U };
}
var G = {};
function H(R, S, T) {
T = T || {};
var U = E(R, S); if (!U) return null;
var V = T.detalhe ? "detalhe" : T.lod === "longe" ? "longe" : T.lod === "icone" ? "icone" : T.lod === "medio" ? "medio" : "perto", W = R + "|" + S + "|" + V;
if (G[W]) return G[W];
var X = F(U), Y = V === "icone" || V === "detalhe", Z = V === "longe", _ = V === "medio", $ = Y ? 72 : Z ? 12 : _ ? 22 : 36, aa = Y ? 12 : 3;
var ba = R === "borboleta", ca = U.A, da = X.u, ea = X.k, fa = ca / 2;
function ga(ib) { return ib.map(function (jb) { return [jb[0] - fa, jb[1]]; }); }
var ha = 5.1 * da, ia = 32.3 * da, ja = 36.9 * da, ka = X.rS + 0.85 * ea, la = fa - ja, ma = X.rB - (X.rS + 0.2 * ea), na = (la * la + ma * ma) / (2 * ma), oa = Math.asin(Math.min(1, la / na));
var pa = Z ? [[0, X.rL], [ha, X.rL], [ha, X.rS], [ja, X.rS]]
: !Y ? [[0, X.rL - 0.5 * ea], [0.6 * ea, X.rL], [ha - 0.3 * ea, X.rL], [ha + 0.4 * ea, X.rS], [ia, X.rS], [ia + 0.8 * ea, ka], [ja, X.rS + 0.2 * ea]]
: [[0, X.rL - 0.7 * ea], [0.25 * ea, X.rL - 0.2 * ea], [0.8 * ea, X.rL], [ha - 0.5 * ea, X.rL], [ha, X.rL - 0.2 * ea], [ha + 0.5 * ea, X.rS], [ia, X.rS], [ia + 0.8 * ea, ka], [ja - 0.9 * ea, ka], [ja, X.rS + 0.2 * ea]];
if (ba && !Z) pa = [[0, X.rL - 0.7 * ea], [0.8 * ea, X.rL], [ia * 0.55, X.rL - 0.35 * ea], [ia * 0.94, X.rS + 0.05 * ea], [ja, X.rS + 0.2 * ea]];
var qa = []; for (var ra = 1; ra <= aa; ra++) { var sa = -oa + oa * ra / aa; qa.push([fa + na * Math.sin(sa), X.rB - na + na * Math.cos(sa)]); }
var ta = pa.concat(qa), ua = ta.concat(ta.slice(0, -1).reverse().map(function (ib) { return [ca - ib[0], ib[1]]; }));
function va(ib, jb) { var kb = Math.min(Math.abs(ib), la), lb = X.rB - na + Math.sqrt(Math.max(0, na * na - kb * kb)); return Math.sqrt(Math.max(1, lb * lb - jb * jb)); }
var wa = Y ? [[0, X.ri + 1.5 * ea], [0.5 * ea, X.ri + 1.1 * ea], [3 * ea, X.ri]] : [[0, X.ri + 1.2 * ea], [2 * ea, X.ri]];
var xa = [];
if (ba && !Z) {
var ya = Y ? Math.max(7, Math.round((X.pb - 4 * ea) / 2.31)) : 4, za = (X.pb - 4 * ea) / ya, Aa = Math.min(1.2, za * 0.45);
for (ra = 0; ra < ya; ra++) xa.push([3 * ea + za * ra, X.ri - 0.06], [3 * ea + za * (ra + 0.5), X.ri - Aa]);
wa = wa.slice(0, -1).concat(xa);
}
wa.push([X.pb, X.ri - 0.15 * ea], [X.pb, X.rP]);
var Ba = i(), Ca = null, Da = null;
if (V === "detalhe") {
var Ea = X.rB - 5 * ea, Fa = Math.sqrt(Math.max(1, Ea * Ea - X.rP * X.rP)), Ga = wa.concat([[fa - Fa, X.rP]]), Ha = Math.asin(Fa / Ea), Ia = [];
for (ra = 1; ra < 2 * aa; ra++) { sa = -Ha + 2 * Ha * ra / (2 * aa); Ia.push([fa + Ea * Math.sin(sa), Ea * Math.cos(sa)]); }
var Ja = ua.concat(Ga.map(function (ib) { return [ca - ib[0], ib[1]]; })).concat(Ia.reverse()).concat(Ga.slice().reverse());
q(Ba, ga(Ja), $, { volta: true });
Ca = i(); var Ka = Ea - 0.8 * ea, La = X.rP * 0.92, Ma = Math.sqrt(Ka * Ka - La * La), Na = Math.asin(Ma / Ka), Oa = [];
for (ra = 0; ra <= 2 * aa; ra++) { sa = -Na + 2 * Na * ra / (2 * aa); Oa.push([Ka * Math.sin(sa), Ka * Math.cos(sa)]); }
q(Ca, Oa, $, { volta: true });
Da = i(); [1, -1].forEach(function (ib) { var jb = ib * (Fa + 1.6 * ea), kb = ib * (Ma - 1.2 * ea); q(Da, [[jb, X.rP - 0.1], [jb, La], [ib * (Ma + 0.2 * ea), La], [kb, La + 2.4 * ea], [ib * (Fa - 1.4 * ea), X.rP + 1.3 * ea]], $, { volta: true }); });
} else {
var Pa = wa.concat([[X.pb + 7 * da, X.rP], [X.pb + 7 * da, 0]]);
q(Ba, ga(Pa.slice().reverse().concat(ua).concat(Pa.map(function (ib) { return [ca - ib[0], ib[1]]; }))), $);
}
var Qa = Y ? 48 : Z ? 10 : _ ? 16 : 24, Ra;
function Sa(ib, jb, kb) { var lb = [], mb, nb, ob; for (mb = 0; mb < Qa; mb++) { Ra = c * mb / Qa; nb = Math.sin(Ra) * ib; ob = Math.cos(Ra) * ib; lb.push([nb, kb != null ? kb : va(nb, ob) + jb, ob]); } return lb; }
var Ta = X.rPesc, Ua = Z ? [Sa(Ta, -3 * ea), Sa(Ta, 0, X.yPesc)]
: (Y ? [Sa(Ta * 1.2, -2.2 * ea), Sa(Ta * 1.15, 0.35 * ea), Sa(Ta * 1.09, 1.1 * ea), Sa(Ta * 1.035, 2.2 * ea), Sa(Ta, 4.2 * ea)]
: [Sa(Ta * 1.16, -2.4 * ea), Sa(Ta * 1.1, 0.9 * ea), Sa(Ta, 3.4 * ea)]).concat([ Sa(Ta, 0, X.yPesc + 2 * ea)]);
p(Ba, Ua);
if (!Z) [-1, 1].forEach(function (ib) {
var jb = X.rS, kb = 3.5 * ea, lb = Y ? [[jb - 1.5, 0], [jb - 1.5, kb * 1.05], [jb + 0.12 * ea, kb], [jb + 0.4 * ea, kb * 0.86], [jb + 0.4 * ea, kb * 0.7], [jb + 0.08 * ea, kb * 0.52], [jb + 0.08 * ea, 0]] : [[jb - 0.8, kb], [jb + 0.35 * ea, kb * 0.9], [jb + 0.35 * ea, 0]];
q(Ba, lb, Y ? 24 : 8, { c: [ib * (fa - 18.6 * da), 0, 0], eixo: [0, 1, 0] });
});
var Va = i(), Wa = X.yPesc + 0.3 * ea, Xa = X.yCubo, Ya = Y ? 56 : Z ? 10 : _ ? 18 : 28;
q(Va, Z ? [[Wa, X.rCubo], [Xa, X.rCubo]] : [[Wa, X.rCubo - 0.7 * ea], [Wa + 0.5 * ea, X.rCubo], [Xa - 0.9 * ea, X.rCubo], [Xa - 0.25 * ea, X.rCubo - 0.3 * ea], [Xa, X.rCubo - 1 * ea], [Xa + 0.15 * ea, X.rCone0], [X.yCone - 0.5 * ea, X.rCone1 + 0.8 * ea], [X.yCone, X.rCone1 - 0.4 * ea], [X.yCone, 0]], Ya, { c: [0, 0, 0], eixo: [0, 1, 0] });
var Za = U.C / 2, _a = Xa - 0.2 * ea, $a = X.topo - (Z ? 0 : 0.7 * ea), ab = 1.7 * X.kc, bb = Y ? 4 : 1;
function cb(ib, jb, kb) {
var lb = jb - kb, mb = _a + kb, nb = $a - kb, ob = Math.max(0.15, Math.min(ab, lb * 0.9)), pb = [], qb, rb, sb;
if (Z) return [[ib, mb, -lb], [ib, mb, lb], [ib, nb, lb], [ib, nb, -lb]];
[[lb - ob, nb - ob, 0], [-(lb - ob), nb - ob, 1], [-(lb - ob), mb + ob, 2], [lb - ob, mb + ob, 3]].forEach(function (tb) { qb = tb[2] * Math.PI / 2; for (rb = 0; rb <= bb; rb++) { sb = qb + Math.PI / 2 * rb / bb; pb.push([ib, tb[1] + Math.sin(sb) * ob, tb[0] + Math.cos(sb) * ob]); } });
return pb;
}
function db(ib) { return X.meioC + (X.meioP - X.meioC) * Math.abs(ib) / Za; }
var eb = 2.6 * X.kc, fb = Z ? [[-Za, 0], [0, 0], [Za, 0]] : !Y ? [[-Za, eb * 0.6], [-Za + eb * 0.35, eb * 0.15], [-Za + eb * 1.2, 0], [0, 0], [Za - eb * 1.2, 0], [Za - eb * 0.35, eb * 0.15], [Za, eb * 0.6]] : [[-Za, eb * 0.8], [-Za + eb * 0.18, eb * 0.38], [-Za + eb * 0.6, eb * 0.08], [-Za + eb * 1.2, 0], [-0.01, 0], [0.01, 0], [Za - eb * 1.2, 0], [Za - eb * 0.6, eb * 0.08], [Za - eb * 0.18, eb * 0.38], [Za, eb * 0.8]];
p(Va, fb.map(function (ib) { return cb(ib[0], db(ib[0]), ib[1]); }));
if (!Z) q(Va, [[$a - 1, 0], [$a - 1, 8.6 * X.kc], [$a + 0.35 * ea, 8.4 * X.kc], [X.topo, 7.6 * X.kc], [X.topo, 0]], Y ? 40 : 20, { c: [0, 0, 0], eixo: [0, 1, 0] });
var gb = [{ papel: "corpoRegistro", malha: s(Ba, 34) }, { papel: "alavanca", malha: s(Va, 34) }];
if (!Z && V !== "detalhe") { var hb = y(gb.map(function (ib) { return { v: ib.malha.pos, f: ib.malha.idx }; }), { alcance: Math.max(U.A, U.C) * 1.2 * b, raios: Y ? 96 : 48 }); gb.forEach(function (ib, jb) { ib.malha.esc = hb[jb]; }); }
if (Ca) gb.push({ papel: "esferaPvc", malha: s(Ca, 34) }, { papel: "vedacao", malha: s(Da, 34) });
return (G[W] = { partes: gb, medidas: X, cotas: { A: U.A, B: U.B, C: U.C, D: U.D, faceAFace: U.A, corpo: Math.round(2 * X.rB * 10) / 10, altura: Math.round((X.topo + X.rB) * 10) / 10, topoHaste: Math.round(X.topo * 100) / 100, bolsa: Math.round(X.pb * 10) / 10,
origem: "produto (ficha do monobloco)", ficha: U.ficha, familia: U.titulo, tipo: "DN " + U.D, codigo: U.codigo, aConferir: U.aConferir ? "DN fora da tabela da ficha: medidas em proporção das linhas vizinhas" : false,
proporcao: ["Ø do bojo", "aba e ressalto da bolsa", "colo e cubo da haste", "largura da alavanca"] } });
}
var I = (function () {
function R() { return Q; }
function S(aa, ba, ca) { var da = [], ea, fa; for (ea = 0; ea < ba; ea++) { fa = c * ea / ba + (ca || 0); da.push([aa * Math.cos(fa), aa * Math.sin(fa)]); } return da; }
function T(aa) { var ba = 0, ca, da; for (ca = 0; ca < aa.length; ca++) { da = aa[(ca + 1) % aa.length]; ba += aa[ca][0] * da[1] - da[0] * aa[ca][1]; } return ba / 2; }
function U(aa) { return T(aa) < 0 ? aa.slice().reverse() : aa; }
function V(aa, ba, ca) {
function da(va, wa, xa) { return (wa[0] - va[0]) * (xa[1] - va[1]) - (wa[1] - va[1]) * (xa[0] - va[0]); }
var ea = ba.slice(), fa = ca.map(function (va) { return va.slice().reverse(); }), ga, ha;
fa.forEach(function (va) { var wa = 0; for (ga = 1; ga < va.length; ga++) if (aa[va[ga]][0] > aa[va[wa]][0]) wa = ga; va.k = wa; });
fa.sort(function (va, wa) { return aa[wa[wa.k]][0] - aa[va[va.k]][0]; });
fa.forEach(function (va) {
var wa = aa[va[va.k]], xa = 1e18, ya = -1;
var za = ea.map(function (Ha, Ia) { var Ja = aa[Ha]; return [(Ja[0] - wa[0]) * (Ja[0] - wa[0]) + (Ja[1] - wa[1]) * (Ja[1] - wa[1]), Ia]; }).sort(function (Ha, Ia) { return Ha[0] - Ia[0]; });
function Aa(Ha, Ia, Ja) { for (var Ka = 0; Ka < Ja.length; Ka++) { var La = aa[Ja[Ka]], Ma = aa[Ja[(Ka + 1) % Ja.length]]; if (La === Ha || La === Ia || Ma === Ha || Ma === Ia) continue; if (ia(La, Ha) || ia(La, Ia) || ia(Ma, Ha) || ia(Ma, Ia)) continue; if (Ba(Ha, Ia, La) || (da(Ha, Ia, La) * da(Ha, Ia, Ma) < 0 && da(La, Ma, Ha) * da(La, Ma, Ia) < 0)) return true; } return false; }
function Ba(Ha, Ia, Ja) { var Ka = Ia[0] - Ha[0], La = Ia[1] - Ha[1], Ma = Ka * Ka + La * La, Na = ((Ja[0] - Ha[0]) * Ka + (Ja[1] - Ha[1]) * La) / Ma; return Na > 0 && Na < 1 && Math.abs(da(Ha, Ia, Ja)) < 1e-6 * Ma; }
for (ga = 0; ga < za.length && ya < 0; ga++) {
var Ca = za[ga][1], Da = aa[ea[Ca]], Ea = aa[ea[(Ca + ea.length - 1) % ea.length]], Fa = aa[ea[(Ca + 1) % ea.length]];
var Ga = da(Ea, Da, Fa) >= 0 ? da(Ea, Da, wa) > 0 && da(Da, Fa, wa) > 0 : !(da(Ea, Da, wa) < 0 && da(Da, Fa, wa) < 0);
if (!Ga || Aa(wa, Da, ea) || Aa(wa, Da, va)) continue;
if (fa.some(function (Ha) { return Ha !== va && !Ha.posto && Aa(wa, Da, Ha); })) continue;
ya = Ca; xa = za[ga][0];
}
if (ya < 0) throw new Error("chapa furada: furo sem ponte");
va.posto = true;
ea = ea.slice(0, ya + 1).concat(va.slice(va.k), va.slice(0, va.k + 1), ea.slice(ya));
});
function ia(va, wa) { return Math.abs(va[0] - wa[0]) < 1e-9 && Math.abs(va[1] - wa[1]) < 1e-9; }
var ja = [];
while (ea.length > 3) {
var ka = ea.length, la = [], ma = [];
for (ga = 0; ga < ka; ga++) {
var na = aa[ea[(ga + ka - 1) % ka]], oa = aa[ea[ga]], pa = aa[ea[(ga + 1) % ka]], qa = da(na, oa, pa);
if (qa > 1e-12) la.push([(na[0] - pa[0]) * (na[0] - pa[0]) + (na[1] - pa[1]) * (na[1] - pa[1]), ga]); else ma.push(oa);
}
la.sort(function (va, wa) { return va[0] - wa[0]; });
var ra = -1;
for (ha = 0; ha < la.length && ra < 0; ha++) {
ga = la[ha][1]; na = aa[ea[(ga + ka - 1) % ka]]; oa = aa[ea[ga]]; pa = aa[ea[(ga + 1) % ka]];
var sa = true;
for (var ta = 0; ta < ma.length; ta++) { var ua = ma[ta]; if (ia(ua, na) || ia(ua, oa) || ia(ua, pa)) continue; if (da(na, oa, ua) >= -1e-12 && da(oa, pa, ua) >= -1e-12 && da(pa, na, ua) >= -1e-12) { sa = false; break; } }
if (sa) ra = ga;
}
if (ra < 0) { if (!la.length) { ea.splice(0, 1); continue; } ra = la[0][1]; }
ja.push([ea[(ra + ka - 1) % ka], ea[ra], ea[(ra + 1) % ka]]); ea.splice(ra, 1);
}
ja.push([ea[0], ea[1], ea[2]]); return ja;
}
var W = {};
function X(aa, ba) {
var ca = R();
var da = {
anel: function (ea, fa, ga) { var ha = aa.v.length, ia; ea = U(ea); for (ia = 0; ia < ea.length; ia++) aa.v.push([ea[ia][0], typeof fa === "function" ? fa(ea[ia][0], ea[ia][1]) : fa, ea[ia][1], ga || 0]); return { i: ha, n: ea.length }; },
faixa: function (ea, fa, ga) { var ha, ia, ja = ea.n; for (ha = 0; ha < ja; ha++) { ia = (ha + 1) % ja; if (ga) { ca.tri(aa, ea.i + ha, fa.i + ha, ea.i + ia); ca.tri(aa, ea.i + ia, fa.i + ha, fa.i + ia); } else { ca.tri(aa, ea.i + ha, ea.i + ia, fa.i + ha); ca.tri(aa, ea.i + ia, fa.i + ia, fa.i + ha); } } },
volta: function (ea, fa) { for (var ga = 1; ga < ea.length; ga++) da.faixa(ea[ga - 1], ea[ga], fa); return ea[ea.length - 1]; },
regiao: function (ea, fa, ga, ha) {
var ia = [], ja = [], ka = [], la = [], ma;
function na(pa, qa) { for (ma = 0; ma < pa.n; ma++) { qa.push(ia.length); ia.push(pa.i + ma); ja.push([aa.v[pa.i + ma][0], aa.v[pa.i + ma][2]]); } }
na(ea, ka); fa.forEach(function (pa) { var qa = []; na(pa, qa); la.push(qa); });
var oa = ha ? W[ha + "|" + ia.length] : null; if (!oa) { oa = V(ja, ka, la); if (ha) W[ha + "|" + ia.length] = oa; }
oa.forEach(function (pa) { if (ga) ca.tri(aa, ia[pa[0]], ia[pa[2]], ia[pa[1]]); else ca.tri(aa, ia[pa[0]], ia[pa[1]], ia[pa[2]]); });
},
tampo: function (ea, fa, ga) {
var ha = [0, 0], ia, ja; for (ia = 0; ia < ea.n; ia++) { ha[0] += aa.v[ea.i + ia][0] / ea.n; ha[1] += aa.v[ea.i + ia][2] / ea.n; } aa.v.push([ha[0], fa, ha[1], 0]); ja = aa.v.length - 1;
for (ia = 0; ia < ea.n; ia++) { if (ga) ca.tri(aa, ea.i + ia, ja, ea.i + (ia + 1) % ea.n); else ca.tri(aa, ea.i + ia, ea.i + (ia + 1) % ea.n, ja); }
}
};
aa.luz = true; return da;
}
function Y(aa, ba, ca, da) { var ea = R(), fa = aa.v.length, ga, ha; aa.luz = true; ea.torno(aa, ba.map(function (ia) { return [ia[1], ia[0]]; }), ca, { volta: true, eixo: [0, 1, 0], c: da || [0, 0, 0] }); for (ga = 0; ga < ba.length; ga++) for (ha = 0; ha < ca; ha++) aa.v[fa + ga * ca + ha][3] = ba[ga][2] || 0; }
function Z(aa, ba, ca, da, ea) { var fa = R(), ga = aa.v.length, ha, ia; aa.luz = true; fa.torno(aa, ba.map(function (ja) { return [ja[1], ja[0]]; }), ca, { volta: true, eixo: ea, c: da }); for (ha = 0; ha < ba.length; ha++) for (ia = 0; ia < ca; ia++) aa.v[ga + ha * ca + ia][3] = ba[ha][2] || 0; }
function _(aa, ba, ca, da, ea) {
var fa = R(), ga = U(ba), ha = [0, 0]; ga.forEach(function (ja) { ha[0] += ja[0] / ga.length; ha[1] += ja[1] / ga.length; });
function ia(ja, ka) { return ga.map(function (la) { var ma = la[0] - ha[0], na = la[1] - ha[1], oa = Math.sqrt(ma * ma + na * na) || 1, pa = Math.max(0.2, 1 - (ka || 0) / oa); return [ha[0] + ma * pa, ja, ha[1] + na * pa]; }); }
fa.loft(aa, ea ? [ia(ca), ia(da - ea * 0.7), ia(da, ea)] : [ia(ca), ia(da)]);
}
function $(aa, ba, ca, da) { R().loft(aa, [ba.map(function (ea) { return [ea[0], ca, ea[1]]; }), ba.map(function (ea) { return [ea[0], da, ea[1]]; })]); }
return { circulo: S, area: T, virado: U, triangular: V, Obra: X, torno: Y, tornoEixo: Z, prisma: _, caixinha: $ };
})();
var J = {}, K = [], L = 0, M = 900000;
function N(R, S, T) {
var U = 17, V = 5381, W = 0, X, Y, Z, _;
for (Z = 0; Z < R.length; Z++) {
Y = R[Z]; _ = (Y.semSombra ? 1 : 0) + (Y.id === "sulcos" ? 2 : 0) + (Y.id === "logo" ? 4 : 0) + (Y.material === T ? 8 : 0) + Y.v.length * 32 + (Y.liso ? 16 : 0); U = (U * 31 + _) | 0; V = (V * 131 + _) | 0; W += Y.v.length;
for (X = 0; X < Y.v.length; X++) { _ = Math.round(Y.v[X] * 1e6); U = (U * 31 + _) | 0; V = (V * 131 + _) | 0; }
for (X = 0; X < Y.f.length; X++) { U = (U * 31 + Y.f[X]) | 0; V = (V * 131 + Y.f[X]) | 0; }
}
return (S ? "r32|" : "r48|") + W + "|" + U + "|" + V;
}
function O(R, S, T) {
var U = R.length, V = {}, W = [], X = [], Y, Z, _, $; for (Y = 0; Y < U; Y++) { _ = [0, 1, 2].map(function (fa) { return Math.round(S.v[Y * 3 + fa] * 1e5) + "_" + Math.round(S.n[Y * 3 + fa] * 4); }).join(","); if (V[_] == null) { V[_] = Y; X[Y] = []; } W[Y] = V[_]; }
for (Y = 0; Y < S.f.length; Y += 3) for (Z = 0; Z < 3; Z++) { var aa = W[S.f[Y + Z]], ba = W[S.f[Y + (Z + 1) % 3]]; if (aa !== ba) { X[aa].push(ba); X[ba].push(aa); } }
var ca = R.slice(); for ($ = 0; $ < T; $++) { var da = ca.slice(); for (Y = 0; Y < U; Y++) if (W[Y] === Y && X[Y].length) { var ea = 0; for (Z = 0; Z < X[Y].length; Z++) ea += ca[X[Y][Z]]; da[Y] = ca[Y] * 0.35 + ea / X[Y].length * 0.65; } for (Y = 0; Y < U; Y++) ca[Y] = da[W[Y]]; }
return ca.map(function (fa) { return Math.round(fa * 1000) / 1000; });
}
function P(R, S, T) {
var U = Q, V = N(S, R, T), W = J[V];
if (!W) {
W = J[V] = U.oclusao(S.map(function (Y) { return { v: Y.v, f: Y.f, tapa: !Y.semSombra && Y.id !== "sulcos" && Y.id !== "logo", recebe: !Y.semSombra && Y.material !== T && Y.id !== "logo" }; }), R ? { raios: 32 } : null); W = J[V] = W.map(function (Y, Z) { var _ = S[Z]; return _.liso && _.n && Y.length === _.n.length / 3 ? O(Y, _, 6) : Y; });
K.push(V); W.forEach(function (Y) { L += Y.length; });
while (L > M && K.length > 1) { var X = K.shift(); J[X].forEach(function (Y) { L -= Y.length; }); delete J[X]; }
}
S.forEach(function (Y, Z) { if (Y.semSombra) { delete Y.semSombra; return; } if (W[Z].length === Y.v.length / 3) Y.esc = Y.luz ? W[Z].map(function (_, $) { return Math.round((1 - (1 - _) * (1 + (Y.luz[$] || 0))) * 1000) / 1000; }) : W[Z]; });
}
var Q = { VERSAO: 1, chapa: I, sombrear: P, Bruta: i, torno: q, loft: p, arco: r, vincar: s, por: t, anel: m, liga: n, tampa: o, abrir: j, fechar: k, tri: l, oclusao: y,
monobloco: H, cotasMonobloco: E, formaMonobloco: F, limparMemo: function () { G = {}; D = {}; } };
a.HidPecaFoto = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
