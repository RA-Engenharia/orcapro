/*RA:cb2f7caa65b5f47d77c321ac15e8ff4e:edd7be54a6cd505e0336a5b18ec4b5cc*/
(function (a) {
"use strict";
var b = 0.001, c = Math.PI * 2;
function d(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) { return null; } } return null; }
function e(O, P) { return [O[0] - P[0], O[1] - P[1], O[2] - P[2]]; }
function f(O, P) { return [O[1] * P[2] - O[2] * P[1], O[2] * P[0] - O[0] * P[2], O[0] * P[1] - O[1] * P[0]]; }
function g(O, P) { return O[0] * P[0] + O[1] * P[1] + O[2] * P[2]; }
function h(O) { var P = Math.sqrt(g(O, O)); return P > 1e-14 ? [O[0] / P, O[1] / P, O[2] / P] : [0, 0, 0]; }
function i() { return { v: [], f: [], ini: 0 }; }
function j(O) { O.ini = O.f.length; }
function k(O) {
var P = 0, Q, R;
for (Q = O.ini; Q < O.f.length; Q++) { R = O.f[Q]; P += g(O.v[R[0]], f(O.v[R[1]], O.v[R[2]])); }
if (P < 0) for (Q = O.ini; Q < O.f.length; Q++) { R = O.f[Q]; O.f[Q] = [R[0], R[2], R[1]]; }
O.cascas = O.cascas || []; O.cascas.push([O.ini, O.f.length]);
}
function l(O, P, Q, R) { if (P !== Q && Q !== R && P !== R) O.f.push([P, Q, R]); }
function m(O, P) { var Q = O.v.length, R; for (R = 0; R < P.length; R++) O.v.push(P[R]); return { i: Q, n: P.length }; }
function n(O, P, Q) {
var R = Math.max(P.n, Q.n), S, T;
for (S = 0; S < R; S++) {
T = (S + 1) % R;
if (P.n > 1 && Q.n > 1) { l(O, P.i + S, P.i + T, Q.i + S); l(O, P.i + T, Q.i + T, Q.i + S); }
else if (Q.n > 1) l(O, P.i, Q.i + T, Q.i + S);
else if (P.n > 1) l(O, P.i + S, P.i + T, Q.i);
}
}
function o(O, P, Q) {
var R = [0, 0, 0], S, T; for (S = 0; S < P.n; S++) { T = O.v[P.i + S]; R[0] += T[0]; R[1] += T[1]; R[2] += T[2]; }
O.v.push([R[0] / P.n, R[1] / P.n, R[2] / P.n]); var U = O.v.length - 1;
for (S = 0; S < P.n; S++) { if (Q) l(O, U, P.i + (S + 1) % P.n, P.i + S); else l(O, U, P.i + S, P.i + (S + 1) % P.n); }
}
function p(O, P, Q) {
Q = Q || {}; j(O);
var R = P.map(function (T) { return m(O, T); }), S;
for (S = 1; S < R.length; S++) n(O, R[S - 1], R[S]);
if (Q.volta) n(O, R[R.length - 1], R[0]);
else { if (R[0].n > 1) o(O, R[0], true); if (R[R.length - 1].n > 1) o(O, R[R.length - 1], false); }
k(O);
}
function q(O, P, Q, R) {
R = R || {};
var S = R.eixo || [1, 0, 0], T = R.c || [0, 0, 0], U = R.u || (Math.abs(S[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
U = h(e(U, [S[0] * g(U, S), S[1] * g(U, S), S[2] * g(U, S)])); var V = f(S, U);
j(O);
var W = P.slice(); if (R.aberto) R.volta = true; if (!R.volta) { if (W[0][1] > 1e-9) W.unshift([W[0][0], 0]); if (W[W.length - 1][1] > 1e-9) W.push([W[W.length - 1][0], 0]); }
var X = W.map(function (Z) {
var _ = [T[0] + S[0] * Z[0], T[1] + S[1] * Z[0], T[2] + S[2] * Z[0]]; if (Z[1] <= 1e-9) return m(O, [_]);
var $ = [], aa, ba, ca, da; for (aa = 0; aa < Q; aa++) { ba = c * aa / Q + (R.fase || 0); ca = Math.cos(ba) * Z[1]; da = Math.sin(ba) * Z[1]; $.push([_[0] + U[0] * ca + V[0] * da, _[1] + U[1] * ca + V[1] * da, _[2] + U[2] * ca + V[2] * da]); }
return m(O, $);
}), Y;
for (Y = 1; Y < X.length; Y++) if (X[Y - 1].n > 1 || X[Y].n > 1) n(O, X[Y - 1], X[Y]);
if (R.volta) n(O, X[X.length - 1], X[0]);
k(O);
}
function r(O, P, Q, R, S, T) { var U = [], V, W; for (V = 0; V <= T; V++) { W = R + (S - R) * V / T; U.push([O + Q * Math.cos(W), P + Q * Math.sin(W)]); } return U; }
function s(O, P) {
var Q = Math.cos((P == null ? 32 : P) * Math.PI / 180), R = O.f.length, S = [], T = [], U, V, W, X, Y, Z, _, $, aa;
for (U = 0; U < R; U++) { X = O.f[U]; Y = O.v[X[0]]; Z = O.v[X[1]]; _ = O.v[X[2]]; $ = f(e(Z, Y), e(_, Y)); aa = Math.sqrt(g($, $)); T.push(aa / 2); S.push(aa > 1e-14 ? [$[0] / aa, $[1] / aa, $[2] / aa] : null); }
var ba = {}, ca = [], da = [];
function ea(qa) { while (da[qa] !== qa) { da[qa] = da[da[qa]]; qa = da[qa]; } return qa; }
for (U = 0; U < O.v.length; U++) ca.push([]);
for (U = 0; U < R; U++) for (V = 0; V < 3; V++) { W = U * 3 + V; da.push(W); ca[O.f[U][V]].push(W); var fa = O.f[U][V], ga = O.f[U][(V + 1) % 3], ha = fa < ga ? fa + "_" + ga : ga + "_" + fa; (ba[ha] = ba[ha] || []).push(U); }
function ia(qa, ra) { X = O.f[qa]; return qa * 3 + (X[0] === ra ? 0 : X[1] === ra ? 1 : 2); }
Object.keys(ba).forEach(function (qa) {
var ra = ba[qa]; if (ra.length !== 2) return; var sa = S[ra[0]], ta = S[ra[1]];
if (sa && ta && g(sa, ta) < Q) return;
qa.split("_").forEach(function (ua) { var va = +ua, wa = ea(ia(ra[0], va)), xa = ea(ia(ra[1], va)); if (wa !== xa) da[wa] = xa; });
});
var ja = [], ka = [], la = new Array(R * 3), ma = {}, na = [], oa = O.luz ? [] : null;
for (U = 0; U < R; U++) for (V = 0; V < 3; V++) {
W = ea(U * 3 + V); var pa = O.f[U][V];
if (ma[W] == null) { ma[W] = na.length; na.push([0, 0, 0]); ja.push(O.v[pa][0] * b, O.v[pa][1] * b, O.v[pa][2] * b); if (oa) oa.push(O.v[pa][3] || 0); }
la[U * 3 + V] = ma[W];
if (S[U]) { Y = O.v[pa]; Z = h(e(O.v[O.f[U][(V + 1) % 3]], Y)); _ = h(e(O.v[O.f[U][(V + 2) % 3]], Y)); aa = T[U] * Math.acos(Math.max(-1, Math.min(1, g(Z, _)))); $ = na[ma[W]]; $[0] += S[U][0] * aa; $[1] += S[U][1] * aa; $[2] += S[U][2] * aa; }
}
na.forEach(function (qa) { var ra = h(qa); ka.push(ra[0], ra[1], ra[2]); });
return { pos: ja, nrm: ka, idx: la, luz: oa, cascas: (O.cascas || []).map(function (qa) { return [qa[0] * 3, qa[1] * 3]; }) };
}
function t(O, P, Q, R, S) {
function T(V, W) { var X = new Array(V.length), Y; for (Y = 0; Y < V.length; Y += 3) { X[Y] = Q[0] * V[Y] + R[0] * V[Y + 1] + S[0] * V[Y + 2] + (W ? P[0] : 0); X[Y + 1] = Q[1] * V[Y] + R[1] * V[Y + 1] + S[1] * V[Y + 2] + (W ? P[1] : 0); X[Y + 2] = Q[2] * V[Y] + R[2] * V[Y + 1] + S[2] * V[Y + 2] + (W ? P[2] : 0); } return X; }
var U = { pos: T(O.pos, true), nrm: T(O.nrm, false), idx: O.idx.slice(), cascas: O.cascas.slice() }; if (O.esc) U.esc = O.esc.slice(); return U;
}
var u = null;
function v(O) { var P = [], Q, R, S, T; for (Q = 0; Q < O; Q++) { R = 1 - 2 * (Q + 0.5) / O; S = Math.sqrt(1 - R * R); T = Q * 2.399963229728653; P.push([Math.cos(T) * S, R, Math.sin(T) * S]); } return P; }
function w(O, P, Q, R, S) { var T = Math.max(P, Q, R), U = 0.02; return T < 1.5 ? O : Math.min(O, Math.max(T / 400, Math.pow(Math.max(P, U) * Math.max(Q, U) * Math.max(R, U) / (40 * S), 1 / 3))); }
function x(O, P) {
P = P || {}; var Q = P.alcance || 0.3, R = P.raios ? v(P.raios) : (u = u || v(48)), S = 1e9, T = 1e9, U = 1e9, V = -1e9, W = -1e9, X = -1e9, Y, Z, _, $, aa, ba, ca, da, ea = 0;
O.forEach(function (Pa) { if (Pa.tapa !== false) ea += Math.floor(Pa.f.length / 3); });
var fa = new Float64Array(ea * 9); _ = 0;
O.forEach(function (Pa) { if (Pa.tapa === false) return; var Qa = Pa.v, Ra = Pa.f; for (Y = 0; Y + 2 < Ra.length; Y += 3) { aa = Ra[Y] * 3; ba = Ra[Y + 1] * 3; ca = Ra[Y + 2] * 3; for (da = 0; da < 3; da++) { fa[_ + da] = Qa[aa + da]; fa[_ + 3 + da] = Qa[ba + da] - Qa[aa + da]; fa[_ + 6 + da] = Qa[ca + da] - Qa[aa + da]; } _ += 9; } for (Y = 0; Y < Qa.length; Y += 3) { if (Qa[Y] < S) S = Qa[Y]; if (Qa[Y] > V) V = Qa[Y]; if (Qa[Y + 1] < T) T = Qa[Y + 1]; if (Qa[Y + 1] > W) W = Qa[Y + 1]; if (Qa[Y + 2] < U) U = Qa[Y + 2]; if (Qa[Y + 2] > X) X = Qa[Y + 2]; } });
var ga = Math.max(V - S, W - T, X - U, 1e-6), ha = Math.max(6, Math.min(40, Math.round(Math.pow(ea, 1 / 3) * 1.8))), ia = w(ga / ha * 1.0001, V - S, W - T, X - U, ea), ja = Math.max(1, Math.ceil((V - S) / ia + 1e-6)), ka = Math.max(1, Math.ceil((W - T) / ia + 1e-6)), la = Math.max(1, Math.ceil((X - U) / ia + 1e-6)), ma = ja * ka * la, na = new Int32Array(ma + 1), oa = null, pa, qa, ra, sa, ta, ua, va;
function wa(Pa, Qa, Ra) { var Sa = Math.floor((Pa - Qa) / ia); return Sa < 0 ? 0 : Sa >= Ra ? Ra - 1 : Sa; }
for (pa = 0; pa < 2; pa++) {
if (pa) { for (Y = 0; Y < ma; Y++) na[Y + 1] += na[Y]; oa = new Int32Array(na[ma]); var xa = na.slice(0, ma); }
for (Y = 0; Y < ea; Y++) {
$ = Y * 9; qa = wa(Math.min(fa[$], fa[$] + fa[$ + 3], fa[$] + fa[$ + 6]) - 1e-6, S, ja); ra = wa(Math.max(fa[$], fa[$] + fa[$ + 3], fa[$] + fa[$ + 6]) + 1e-6, S, ja); sa = wa(Math.min(fa[$ + 1], fa[$ + 1] + fa[$ + 4], fa[$ + 1] + fa[$ + 7]) - 1e-6, T, ka); ta = wa(Math.max(fa[$ + 1], fa[$ + 1] + fa[$ + 4], fa[$ + 1] + fa[$ + 7]) + 1e-6, T, ka); ua = wa(Math.min(fa[$ + 2], fa[$ + 2] + fa[$ + 5], fa[$ + 2] + fa[$ + 8]) - 1e-6, U, la); va = wa(Math.max(fa[$ + 2], fa[$ + 2] + fa[$ + 5], fa[$ + 2] + fa[$ + 8]) + 1e-6, U, la);
for (aa = qa; aa <= ra; aa++) for (ba = sa; ba <= ta; ba++) for (ca = ua; ca <= va; ca++) { _ = aa + ja * (ba + ka * ca); if (pa) oa[xa[_]++] = Y; else na[_ + 1]++; }
}
}
var ya = new Int32Array(ea), za = 0, Aa = -1;
var Ba = P.rebote || null, Ca = 0, Da = [], Ea = null, Fa = null, Ga = null, Ha = R.length;
if (Ba) {
O.forEach(function (Pa) { Da.push(Ca); Ca += Pa.v.length / 3; }); Ea = new Int32Array(ea * 3); _ = 0;
O.forEach(function (Pa, Qa) { if (Pa.tapa === false) return; for (Y = 0; Y + 2 < Pa.f.length; Y += 3) { Ea[_++] = Da[Qa] + Pa.f[Y]; Ea[_++] = Da[Qa] + Pa.f[Y + 1]; Ea[_++] = Da[Qa] + Pa.f[Y + 2]; } });
Fa = new Int32Array(Ca * Ha).fill(-1); Ga = new Float32Array(Ca * Ha);
}
function Ia(Pa, Qa, Ra, Sa, Ta, Ua) {
za++; var Va = wa(Pa, S, ja), Wa = wa(Qa, T, ka), Xa = wa(Ra, U, la), Ya = Sa < 0 ? -Sa : Sa, Za = Ta < 0 ? -Ta : Ta, _a = Ua < 0 ? -Ua : Ua;
var $a = Ya < 1e-9 ? 1e9 : (S + (Va + (Sa > 0 ? 1 : 0)) * ia - Pa) / Sa, ab = Za < 1e-9 ? 1e9 : (T + (Wa + (Ta > 0 ? 1 : 0)) * ia - Qa) / Ta, bb = _a < 1e-9 ? 1e9 : (U + (Xa + (Ua > 0 ? 1 : 0)) * ia - Ra) / Ua, cb = Ya < 1e-9 ? 1e9 : ia / Ya, db = Za < 1e-9 ? 1e9 : ia / Za, eb = _a < 1e-9 ? 1e9 : ia / _a, fb = Q, gb = 0;
for (;;) {
var hb = Va + ja * (Wa + ka * Xa), ib = na[hb], jb = na[hb + 1], kb = $a < ab ? ($a < bb ? $a : bb) : (ab < bb ? ab : bb);
for (; ib < jb; ib++) {
var lb = oa[ib]; if (ya[lb] === za) continue; ya[lb] = za; var mb = lb * 9;
var nb = fa[mb + 3], ob = fa[mb + 4], pb = fa[mb + 5], qb = fa[mb + 6], rb = fa[mb + 7], sb = fa[mb + 8], tb = Ta * sb - Ua * rb, ub = Ua * qb - Sa * sb, vb = Sa * rb - Ta * qb, wb = nb * tb + ob * ub + pb * vb;
if (wb > -1e-14 && wb < 1e-14) continue;
var xb = 1 / wb, yb = Pa - fa[mb], zb = Qa - fa[mb + 1], Ab = Ra - fa[mb + 2], Bb = (yb * tb + zb * ub + Ab * vb) * xb; if (Bb < 0 || Bb > 1) continue;
var Cb = zb * pb - Ab * ob, Db = Ab * nb - yb * pb, Eb = yb * ob - zb * nb, Fb = (Sa * Cb + Ta * Db + Ua * Eb) * xb; if (Fb < 0 || Bb + Fb > 1) continue;
var Gb = (qb * Cb + rb * Db + sb * Eb) * xb; if (Gb > 1e-5 && Gb < fb) { fb = Gb; gb = wb > 0 ? 1 : -1; Aa = lb; }
}
if ((gb && fb <= kb) || kb >= Q) break;
if ($a <= ab && $a <= bb) { Va += Sa > 0 ? 1 : -1; if (Va < 0 || Va >= ja) break; $a += cb; } else if (ab <= bb) { Wa += Ta > 0 ? 1 : -1; if (Wa < 0 || Wa >= ka) break; ab += db; } else { Xa += Ua > 0 ? 1 : -1; if (Xa < 0 || Xa >= la) break; bb += eb; }
}
return gb ? fb * gb : 0;
}
var Ja = O.map(function (Pa, Qa) {
if (Pa.recebe === false) return new Array(Pa.v.length / 3).join("0").split("").concat("0").map(Number);
var Ra = Pa.v.length / 3, Sa = new Float64Array(Ra * 3), Ta = new Array(Ra), Ua = [], Va = null;
for (Y = 0; Y + 2 < Pa.f.length; Y += 3) {
aa = Pa.f[Y] * 3; ba = Pa.f[Y + 1] * 3; ca = Pa.f[Y + 2] * 3; var Wa = Pa.v[ba] - Pa.v[aa], Xa = Pa.v[ba + 1] - Pa.v[aa + 1], Ya = Pa.v[ba + 2] - Pa.v[aa + 2], Za = Pa.v[ca] - Pa.v[aa], _a = Pa.v[ca + 1] - Pa.v[aa + 1], $a = Pa.v[ca + 2] - Pa.v[aa + 2], ab = Xa * $a - Ya * _a, bb = Ya * Za - Wa * $a, cb = Wa * _a - Xa * Za;
[aa, ba, ca].forEach(function (ib) { Sa[ib] += ab; Sa[ib + 1] += bb; Sa[ib + 2] += cb; });
}
var db = new Float64Array(Ra * 4); for (Y = 0; Y + 2 < Pa.f.length; Y += 3) for (Z = 0; Z < 3; Z++) { aa = Pa.f[Y + Z]; for (_ = 1; _ < 3; _++) { ba = Pa.f[Y + (Z + _) % 3] * 3; db[aa * 4] += Pa.v[ba]; db[aa * 4 + 1] += Pa.v[ba + 1]; db[aa * 4 + 2] += Pa.v[ba + 2]; db[aa * 4 + 3]++; } }
function eb(ib, jb) {
var kb = Sa[ib * 3], lb = Sa[ib * 3 + 1], mb = Sa[ib * 3 + 2], nb = Math.sqrt(kb * kb + lb * lb + mb * mb); if (!(nb > 0)) return 0; kb /= nb; lb /= nb; mb /= nb;
var ob = db[ib * 4 + 3] || 1, pb = 0, qb = 0, rb = 0, sb = 0, tb = Pa.v[ib * 3] + kb * 6e-4 + (db[ib * 4] / ob - Pa.v[ib * 3]) * jb, ub = Pa.v[ib * 3 + 1] + lb * 6e-4 + (db[ib * 4 + 1] / ob - Pa.v[ib * 3 + 1]) * jb, vb = Pa.v[ib * 3 + 2] + mb * 6e-4 + (db[ib * 4 + 2] / ob - Pa.v[ib * 3 + 2]) * jb;
for (Z = 0; Z < R.length; Z++) { var wb = R[Z], xb = wb[0] * kb + wb[1] * lb + wb[2] * mb; if (xb < 0.08) continue; sb++; qb += xb; var yb = Ia(tb, ub, vb, wb[0], wb[1], wb[2]); if (yb < 0) { rb++; pb += xb; } else if (yb > 0) { var zb = xb * Math.sqrt(1 - yb / Q); pb += zb; } if (Ba) { _ = (Da[Qa] + ib) * Ha + Z; Fa[_] = yb > 0 ? Aa : -1; Ga[_] = yb > 0 ? zb : 0; } }
if (Ba && qb) for (Z = 0; Z < Ha; Z++) Ga[(Da[Qa] + ib) * Ha + Z] /= qb;
return rb > sb * 0.5 ? -1 : qb ? pb / qb : 0;
}
for (Y = 0; Y < Ra; Y++) { var fb = eb(Y, 0); if (fb < 0) fb = eb(Y, 0.12); if (fb < 0) fb = eb(Y, 0.4); if (fb < 0) { Ua.push(Y); fb = 1; } Ta[Y] = fb; }
if (Ua.length) {
Va = {}; Ua.forEach(function (ib) { Va[ib] = []; });
for (Y = 0; Y + 2 < Pa.f.length; Y += 3) for (Z = 0; Z < 3; Z++) { aa = Pa.f[Y + Z]; if (Va[aa]) Va[aa].push(Pa.f[Y + (Z + 1) % 3], Pa.f[Y + (Z + 2) % 3]); }
for (_ = 0; _ < 6 && Ua.length; _++) { var gb = [], hb = Ua.filter(function (ib) { var jb = Va[ib].filter(function (kb) { return !Va[kb]; }); if (!jb.length) return true; gb.push([ib, jb.reduce(function (kb, lb) { return kb + Ta[lb]; }, 0) / jb.length]); return false; }); gb.forEach(function (ib) { Ta[ib[0]] = ib[1]; delete Va[ib[0]]; }); if (!gb.length) break; Ua = hb; }
}
return Ta.map(function (ib) { return Math.round(Math.max(0, Math.min(1, ib)) * 1000) / 1000; });
});
if (!Ba) return Ja;
var Ka = new Float64Array(Ca), La = new Float64Array(Ca), Ma = new Float64Array(Ca); Ja.forEach(function (Pa, Qa) { var Ra = Array.isArray(Ba) ? Ba[Qa] : Ba; Pa.forEach(function (Sa, Ta) { La[Da[Qa] + Ta] = Ka[Da[Qa] + Ta] = 1 - Sa; Ma[Da[Qa] + Ta] = Ra; }); });
for (pa = 0; pa < 5; pa++) {
var Na = new Float64Array(Ca);
for (Y = 0; Y < Ca; Y++) { var Oa = 0; for (Z = 0; Z < Ha; Z++) { aa = Fa[Y * Ha + Z]; if (aa < 0) continue; aa *= 3; ba = Ea[aa]; Oa += Ga[Y * Ha + Z] * (Ka[ba] * Ma[ba] + Ka[Ea[aa + 1]] * Ma[Ea[aa + 1]] + Ka[Ea[aa + 2]] * Ma[Ea[aa + 2]]) / 3; } Na[Y] = Math.min(1, La[Y] + Oa); }
Ka = Na;
}
return Ja.map(function (Pa, Qa) { return Pa.map(function (Ra, Sa) { var Ta = Ka[Da[Qa] + Sa], Ua = Ma[Da[Qa] + Sa], Va = Ta * (1 - Ua) / Math.max(1e-6, 1 - Ua * Ta); return Math.round(Math.max(0, Math.min(1, 1 - Va)) * 1000) / 1000; }); });
}
var y = { soldavel: "regmono-registro-esfera-soldavel", borboleta: "regmono-registro-esfera-monobloco-roscavel" };
function z(O) { var P = d("HidFotosDados", "./hidfotosdados.js"); P = P && (P.HidFotosDados || P); return ((P && P.itens) || []).filter(function (Q) { return Q.id === O; })[0] || null; }
function A(O) { return parseFloat(String(O).replace(",", ".")); }
var B = {};
function C(O, P) {
var Q = y[O]; if (!Q) return null; var R = Q + "|" + P; if (B[R]) return B[R];
var S = z(Q); if (!S) return null; var T = Object.keys(S.cotas).map(Number).sort(function (ba, ca) { return ba - ca; });
function U(ba) { var ca = S.cotas[ba]; return [A(ca[0]), A(ca[1]), A(ca[2])]; }
var V, W = T.indexOf(+P) >= 0;
if (W) V = U(+P);
else {
var X = T[0], Y = T[1], Z; for (Z = 1; Z < T.length; Z++) if (P > T[Z - 1]) { X = T[Z - 1]; Y = T[Z]; }
var _ = U(X), $ = U(Y), aa = (P - X) / (Y - X); V = _.map(function (ba, ca) { return Math.round((ba + ($[ca] - ba) * aa) * 10) / 10; });
}
return (B[R] = { A: V[0], B: V[1], C: V[2], D: +P, ficha: Q, titulo: S.titulo, pag: S.pag, codigo: (S.cod || {})[P] || null, aConferir: !W });
}
function D(O) {
var P = O.A / 121, Q = O.D / 50, R = O.C / 102, S = O.D / 2 + 0.15, T = O.D / 2 + 1.9 + 0.076 * O.D, U = T - Math.max(0.7, Q), V = U * 1.2, W = O.B - T, X = (W - V) / 34.1;
return { u: P, k: Q, kc: R, ri: S, rL: T, rS: U, rB: V, topo: W, v: X, pb: 32.6 * P, rP: S * 0.9,
yPesc: V + 4.6 * X, yCubo: V + 13.9 * X, yCone: V + 19 * X, rPesc: 19.5 * R, rCubo: 20.85 * R, rCone0: 17.4 * R, rCone1: 10.3 * R, meioC: 9 * R, meioP: 6.7 * R };
}
var E = {};
function F(O, P, Q) {
Q = Q || {};
var R = C(O, P); if (!R) return null;
var S = Q.detalhe ? "detalhe" : Q.lod === "longe" ? "longe" : Q.lod === "icone" ? "icone" : Q.lod === "medio" ? "medio" : "perto", T = O + "|" + P + "|" + S;
if (E[T]) return E[T];
var U = D(R), V = S === "icone" || S === "detalhe", W = S === "longe", X = S === "medio", Y = V ? 72 : W ? 12 : X ? 22 : 36, Z = V ? 12 : 3;
var _ = O === "borboleta", $ = R.A, aa = U.u, ba = U.k, ca = $ / 2;
function da(fb) { return fb.map(function (gb) { return [gb[0] - ca, gb[1]]; }); }
var ea = 5.1 * aa, fa = 32.3 * aa, ga = 36.9 * aa, ha = U.rS + 0.85 * ba, ia = ca - ga, ja = U.rB - (U.rS + 0.2 * ba), ka = (ia * ia + ja * ja) / (2 * ja), la = Math.asin(Math.min(1, ia / ka));
var ma = W ? [[0, U.rL], [ea, U.rL], [ea, U.rS], [ga, U.rS]]
: !V ? [[0, U.rL - 0.5 * ba], [0.6 * ba, U.rL], [ea - 0.3 * ba, U.rL], [ea + 0.4 * ba, U.rS], [fa, U.rS], [fa + 0.8 * ba, ha], [ga, U.rS + 0.2 * ba]]
: [[0, U.rL - 0.7 * ba], [0.25 * ba, U.rL - 0.2 * ba], [0.8 * ba, U.rL], [ea - 0.5 * ba, U.rL], [ea, U.rL - 0.2 * ba], [ea + 0.5 * ba, U.rS], [fa, U.rS], [fa + 0.8 * ba, ha], [ga - 0.9 * ba, ha], [ga, U.rS + 0.2 * ba]];
if (_ && !W) ma = [[0, U.rL - 0.7 * ba], [0.8 * ba, U.rL], [fa * 0.55, U.rL - 0.35 * ba], [fa * 0.94, U.rS + 0.05 * ba], [ga, U.rS + 0.2 * ba]];
var na = []; for (var oa = 1; oa <= Z; oa++) { var pa = -la + la * oa / Z; na.push([ca + ka * Math.sin(pa), U.rB - ka + ka * Math.cos(pa)]); }
var qa = ma.concat(na), ra = qa.concat(qa.slice(0, -1).reverse().map(function (fb) { return [$ - fb[0], fb[1]]; }));
function sa(fb, gb) { var hb = Math.min(Math.abs(fb), ia), ib = U.rB - ka + Math.sqrt(Math.max(0, ka * ka - hb * hb)); return Math.sqrt(Math.max(1, ib * ib - gb * gb)); }
var ta = V ? [[0, U.ri + 1.5 * ba], [0.5 * ba, U.ri + 1.1 * ba], [3 * ba, U.ri]] : [[0, U.ri + 1.2 * ba], [2 * ba, U.ri]];
var ua = [];
if (_ && !W) {
var va = V ? Math.max(7, Math.round((U.pb - 4 * ba) / 2.31)) : 4, wa = (U.pb - 4 * ba) / va, xa = Math.min(1.2, wa * 0.45);
for (oa = 0; oa < va; oa++) ua.push([3 * ba + wa * oa, U.ri - 0.06], [3 * ba + wa * (oa + 0.5), U.ri - xa]);
ta = ta.slice(0, -1).concat(ua);
}
ta.push([U.pb, U.ri - 0.15 * ba], [U.pb, U.rP]);
var ya = i(), za = null, Aa = null;
if (S === "detalhe") {
var Ba = U.rB - 5 * ba, Ca = Math.sqrt(Math.max(1, Ba * Ba - U.rP * U.rP)), Da = ta.concat([[ca - Ca, U.rP]]), Ea = Math.asin(Ca / Ba), Fa = [];
for (oa = 1; oa < 2 * Z; oa++) { pa = -Ea + 2 * Ea * oa / (2 * Z); Fa.push([ca + Ba * Math.sin(pa), Ba * Math.cos(pa)]); }
var Ga = ra.concat(Da.map(function (fb) { return [$ - fb[0], fb[1]]; })).concat(Fa.reverse()).concat(Da.slice().reverse());
q(ya, da(Ga), Y, { volta: true });
za = i(); var Ha = Ba - 0.8 * ba, Ia = U.rP * 0.92, Ja = Math.sqrt(Ha * Ha - Ia * Ia), Ka = Math.asin(Ja / Ha), La = [];
for (oa = 0; oa <= 2 * Z; oa++) { pa = -Ka + 2 * Ka * oa / (2 * Z); La.push([Ha * Math.sin(pa), Ha * Math.cos(pa)]); }
q(za, La, Y, { volta: true });
Aa = i(); [1, -1].forEach(function (fb) { var gb = fb * (Ca + 1.6 * ba), hb = fb * (Ja - 1.2 * ba); q(Aa, [[gb, U.rP - 0.1], [gb, Ia], [fb * (Ja + 0.2 * ba), Ia], [hb, Ia + 2.4 * ba], [fb * (Ca - 1.4 * ba), U.rP + 1.3 * ba]], Y, { volta: true }); });
} else {
var Ma = ta.concat([[U.pb + 7 * aa, U.rP], [U.pb + 7 * aa, 0]]);
q(ya, da(Ma.slice().reverse().concat(ra).concat(Ma.map(function (fb) { return [$ - fb[0], fb[1]]; }))), Y);
}
var Na = V ? 48 : W ? 10 : X ? 16 : 24, Oa;
function Pa(fb, gb, hb) { var ib = [], jb, kb, lb; for (jb = 0; jb < Na; jb++) { Oa = c * jb / Na; kb = Math.sin(Oa) * fb; lb = Math.cos(Oa) * fb; ib.push([kb, hb != null ? hb : sa(kb, lb) + gb, lb]); } return ib; }
var Qa = U.rPesc, Ra = W ? [Pa(Qa, -3 * ba), Pa(Qa, 0, U.yPesc)]
: (V ? [Pa(Qa * 1.2, -2.2 * ba), Pa(Qa * 1.15, 0.35 * ba), Pa(Qa * 1.09, 1.1 * ba), Pa(Qa * 1.035, 2.2 * ba), Pa(Qa, 4.2 * ba)]
: [Pa(Qa * 1.16, -2.4 * ba), Pa(Qa * 1.1, 0.9 * ba), Pa(Qa, 3.4 * ba)]).concat([ Pa(Qa, 0, U.yPesc + 2 * ba)]);
p(ya, Ra);
if (!W) [-1, 1].forEach(function (fb) {
var gb = U.rS, hb = 3.5 * ba, ib = V ? [[gb - 1.5, 0], [gb - 1.5, hb * 1.05], [gb + 0.12 * ba, hb], [gb + 0.4 * ba, hb * 0.86], [gb + 0.4 * ba, hb * 0.7], [gb + 0.08 * ba, hb * 0.52], [gb + 0.08 * ba, 0]] : [[gb - 0.8, hb], [gb + 0.35 * ba, hb * 0.9], [gb + 0.35 * ba, 0]];
q(ya, ib, V ? 24 : 8, { c: [fb * (ca - 18.6 * aa), 0, 0], eixo: [0, 1, 0] });
});
var Sa = i(), Ta = U.yPesc + 0.3 * ba, Ua = U.yCubo, Va = V ? 56 : W ? 10 : X ? 18 : 28;
q(Sa, W ? [[Ta, U.rCubo], [Ua, U.rCubo]] : [[Ta, U.rCubo - 0.7 * ba], [Ta + 0.5 * ba, U.rCubo], [Ua - 0.9 * ba, U.rCubo], [Ua - 0.25 * ba, U.rCubo - 0.3 * ba], [Ua, U.rCubo - 1 * ba], [Ua + 0.15 * ba, U.rCone0], [U.yCone - 0.5 * ba, U.rCone1 + 0.8 * ba], [U.yCone, U.rCone1 - 0.4 * ba], [U.yCone, 0]], Va, { c: [0, 0, 0], eixo: [0, 1, 0] });
var Wa = R.C / 2, Xa = Ua - 0.2 * ba, Ya = U.topo - (W ? 0 : 0.7 * ba), Za = 1.7 * U.kc, _a = V ? 4 : 1;
function $a(fb, gb, hb) {
var ib = gb - hb, jb = Xa + hb, kb = Ya - hb, lb = Math.max(0.15, Math.min(Za, ib * 0.9)), mb = [], nb, ob, pb;
if (W) return [[fb, jb, -ib], [fb, jb, ib], [fb, kb, ib], [fb, kb, -ib]];
[[ib - lb, kb - lb, 0], [-(ib - lb), kb - lb, 1], [-(ib - lb), jb + lb, 2], [ib - lb, jb + lb, 3]].forEach(function (qb) { nb = qb[2] * Math.PI / 2; for (ob = 0; ob <= _a; ob++) { pb = nb + Math.PI / 2 * ob / _a; mb.push([fb, qb[1] + Math.sin(pb) * lb, qb[0] + Math.cos(pb) * lb]); } });
return mb;
}
function ab(fb) { return U.meioC + (U.meioP - U.meioC) * Math.abs(fb) / Wa; }
var bb = 2.6 * U.kc, cb = W ? [[-Wa, 0], [0, 0], [Wa, 0]] : !V ? [[-Wa, bb * 0.6], [-Wa + bb * 0.35, bb * 0.15], [-Wa + bb * 1.2, 0], [0, 0], [Wa - bb * 1.2, 0], [Wa - bb * 0.35, bb * 0.15], [Wa, bb * 0.6]] : [[-Wa, bb * 0.8], [-Wa + bb * 0.18, bb * 0.38], [-Wa + bb * 0.6, bb * 0.08], [-Wa + bb * 1.2, 0], [-0.01, 0], [0.01, 0], [Wa - bb * 1.2, 0], [Wa - bb * 0.6, bb * 0.08], [Wa - bb * 0.18, bb * 0.38], [Wa, bb * 0.8]];
p(Sa, cb.map(function (fb) { return $a(fb[0], ab(fb[0]), fb[1]); }));
if (!W) q(Sa, [[Ya - 1, 0], [Ya - 1, 8.6 * U.kc], [Ya + 0.35 * ba, 8.4 * U.kc], [U.topo, 7.6 * U.kc], [U.topo, 0]], V ? 40 : 20, { c: [0, 0, 0], eixo: [0, 1, 0] });
var db = [{ papel: "corpoRegistro", malha: s(ya, 34) }, { papel: "alavanca", malha: s(Sa, 34) }];
if (!W && S !== "detalhe") { var eb = x(db.map(function (fb) { return { v: fb.malha.pos, f: fb.malha.idx }; }), { alcance: Math.max(R.A, R.C) * 1.2 * b, raios: V ? 96 : 48 }); db.forEach(function (fb, gb) { fb.malha.esc = eb[gb]; }); }
if (za) db.push({ papel: "esferaPvc", malha: s(za, 34) }, { papel: "vedacao", malha: s(Aa, 34) });
return (E[T] = { partes: db, medidas: U, cotas: { A: R.A, B: R.B, C: R.C, D: R.D, faceAFace: R.A, corpo: Math.round(2 * U.rB * 10) / 10, altura: Math.round((U.topo + U.rB) * 10) / 10, topoHaste: Math.round(U.topo * 100) / 100, bolsa: Math.round(U.pb * 10) / 10,
origem: "produto (ficha do monobloco)", ficha: R.ficha, familia: R.titulo, tipo: "DN " + R.D, codigo: R.codigo, aConferir: R.aConferir ? "DN fora da tabela da ficha: medidas em proporção das linhas vizinhas" : false,
proporcao: ["Ø do bojo", "aba e ressalto da bolsa", "colo e cubo da haste", "largura da alavanca"] } });
}
var G = (function () {
function O() { return N; }
function P(Z, _, $) { var aa = [], ba, ca; for (ba = 0; ba < _; ba++) { ca = c * ba / _ + ($ || 0); aa.push([Z * Math.cos(ca), Z * Math.sin(ca)]); } return aa; }
function Q(Z) { var _ = 0, $, aa; for ($ = 0; $ < Z.length; $++) { aa = Z[($ + 1) % Z.length]; _ += Z[$][0] * aa[1] - aa[0] * Z[$][1]; } return _ / 2; }
function R(Z) { return Q(Z) < 0 ? Z.slice().reverse() : Z; }
function S(Z, _, $) {
function aa(sa, ta, ua) { return (ta[0] - sa[0]) * (ua[1] - sa[1]) - (ta[1] - sa[1]) * (ua[0] - sa[0]); }
var ba = _.slice(), ca = $.map(function (sa) { return sa.slice().reverse(); }), da, ea;
ca.forEach(function (sa) { var ta = 0; for (da = 1; da < sa.length; da++) if (Z[sa[da]][0] > Z[sa[ta]][0]) ta = da; sa.k = ta; });
ca.sort(function (sa, ta) { return Z[ta[ta.k]][0] - Z[sa[sa.k]][0]; });
ca.forEach(function (sa) {
var ta = Z[sa[sa.k]], ua = 1e18, va = -1;
var wa = ba.map(function (Ea, Fa) { var Ga = Z[Ea]; return [(Ga[0] - ta[0]) * (Ga[0] - ta[0]) + (Ga[1] - ta[1]) * (Ga[1] - ta[1]), Fa]; }).sort(function (Ea, Fa) { return Ea[0] - Fa[0]; });
function xa(Ea, Fa, Ga) { for (var Ha = 0; Ha < Ga.length; Ha++) { var Ia = Z[Ga[Ha]], Ja = Z[Ga[(Ha + 1) % Ga.length]]; if (Ia === Ea || Ia === Fa || Ja === Ea || Ja === Fa) continue; if (fa(Ia, Ea) || fa(Ia, Fa) || fa(Ja, Ea) || fa(Ja, Fa)) continue; if (ya(Ea, Fa, Ia) || (aa(Ea, Fa, Ia) * aa(Ea, Fa, Ja) < 0 && aa(Ia, Ja, Ea) * aa(Ia, Ja, Fa) < 0)) return true; } return false; }
function ya(Ea, Fa, Ga) { var Ha = Fa[0] - Ea[0], Ia = Fa[1] - Ea[1], Ja = Ha * Ha + Ia * Ia, Ka = ((Ga[0] - Ea[0]) * Ha + (Ga[1] - Ea[1]) * Ia) / Ja; return Ka > 0 && Ka < 1 && Math.abs(aa(Ea, Fa, Ga)) < 1e-6 * Ja; }
for (da = 0; da < wa.length && va < 0; da++) {
var za = wa[da][1], Aa = Z[ba[za]], Ba = Z[ba[(za + ba.length - 1) % ba.length]], Ca = Z[ba[(za + 1) % ba.length]];
var Da = aa(Ba, Aa, Ca) >= 0 ? aa(Ba, Aa, ta) > 0 && aa(Aa, Ca, ta) > 0 : !(aa(Ba, Aa, ta) < 0 && aa(Aa, Ca, ta) < 0);
if (!Da || xa(ta, Aa, ba) || xa(ta, Aa, sa)) continue;
if (ca.some(function (Ea) { return Ea !== sa && !Ea.posto && xa(ta, Aa, Ea); })) continue;
va = za; ua = wa[da][0];
}
if (va < 0) throw new Error("chapa furada: furo sem ponte");
sa.posto = true;
ba = ba.slice(0, va + 1).concat(sa.slice(sa.k), sa.slice(0, sa.k + 1), ba.slice(va));
});
function fa(sa, ta) { return Math.abs(sa[0] - ta[0]) < 1e-9 && Math.abs(sa[1] - ta[1]) < 1e-9; }
var ga = [];
while (ba.length > 3) {
var ha = ba.length, ia = [], ja = [];
for (da = 0; da < ha; da++) {
var ka = Z[ba[(da + ha - 1) % ha]], la = Z[ba[da]], ma = Z[ba[(da + 1) % ha]], na = aa(ka, la, ma);
if (na > 1e-12) ia.push([(ka[0] - ma[0]) * (ka[0] - ma[0]) + (ka[1] - ma[1]) * (ka[1] - ma[1]), da]); else ja.push(la);
}
ia.sort(function (sa, ta) { return sa[0] - ta[0]; });
var oa = -1;
for (ea = 0; ea < ia.length && oa < 0; ea++) {
da = ia[ea][1]; ka = Z[ba[(da + ha - 1) % ha]]; la = Z[ba[da]]; ma = Z[ba[(da + 1) % ha]];
var pa = true;
for (var qa = 0; qa < ja.length; qa++) { var ra = ja[qa]; if (fa(ra, ka) || fa(ra, la) || fa(ra, ma)) continue; if (aa(ka, la, ra) >= -1e-12 && aa(la, ma, ra) >= -1e-12 && aa(ma, ka, ra) >= -1e-12) { pa = false; break; } }
if (pa) oa = da;
}
if (oa < 0) { if (!ia.length) { ba.splice(0, 1); continue; } oa = ia[0][1]; }
ga.push([ba[(oa + ha - 1) % ha], ba[oa], ba[(oa + 1) % ha]]); ba.splice(oa, 1);
}
ga.push([ba[0], ba[1], ba[2]]); return ga;
}
var T = {};
function U(Z, _) {
var $ = O();
var aa = {
anel: function (ba, ca, da) { var ea = Z.v.length, fa; ba = R(ba); for (fa = 0; fa < ba.length; fa++) Z.v.push([ba[fa][0], typeof ca === "function" ? ca(ba[fa][0], ba[fa][1]) : ca, ba[fa][1], da || 0]); return { i: ea, n: ba.length }; },
faixa: function (ba, ca, da) { var ea, fa, ga = ba.n; for (ea = 0; ea < ga; ea++) { fa = (ea + 1) % ga; if (da) { $.tri(Z, ba.i + ea, ca.i + ea, ba.i + fa); $.tri(Z, ba.i + fa, ca.i + ea, ca.i + fa); } else { $.tri(Z, ba.i + ea, ba.i + fa, ca.i + ea); $.tri(Z, ba.i + fa, ca.i + fa, ca.i + ea); } } },
volta: function (ba, ca) { for (var da = 1; da < ba.length; da++) aa.faixa(ba[da - 1], ba[da], ca); return ba[ba.length - 1]; },
regiao: function (ba, ca, da, ea) {
var fa = [], ga = [], ha = [], ia = [], ja;
function ka(ma, na) { for (ja = 0; ja < ma.n; ja++) { na.push(fa.length); fa.push(ma.i + ja); ga.push([Z.v[ma.i + ja][0], Z.v[ma.i + ja][2]]); } }
ka(ba, ha); ca.forEach(function (ma) { var na = []; ka(ma, na); ia.push(na); });
var la = ea ? T[ea + "|" + fa.length] : null; if (!la) { la = S(ga, ha, ia); if (ea) T[ea + "|" + fa.length] = la; }
la.forEach(function (ma) { if (da) $.tri(Z, fa[ma[0]], fa[ma[2]], fa[ma[1]]); else $.tri(Z, fa[ma[0]], fa[ma[1]], fa[ma[2]]); });
},
tampo: function (ba, ca, da) {
var ea = [0, 0], fa, ga; for (fa = 0; fa < ba.n; fa++) { ea[0] += Z.v[ba.i + fa][0] / ba.n; ea[1] += Z.v[ba.i + fa][2] / ba.n; } Z.v.push([ea[0], ca, ea[1], 0]); ga = Z.v.length - 1;
for (fa = 0; fa < ba.n; fa++) { if (da) $.tri(Z, ba.i + fa, ga, ba.i + (fa + 1) % ba.n); else $.tri(Z, ba.i + fa, ba.i + (fa + 1) % ba.n, ga); }
}
};
Z.luz = true; return aa;
}
function V(Z, _, $, aa) { var ba = O(), ca = Z.v.length, da, ea; Z.luz = true; ba.torno(Z, _.map(function (fa) { return [fa[1], fa[0]]; }), $, { volta: true, eixo: [0, 1, 0], c: aa || [0, 0, 0] }); for (da = 0; da < _.length; da++) for (ea = 0; ea < $; ea++) Z.v[ca + da * $ + ea][3] = _[da][2] || 0; }
function W(Z, _, $, aa, ba) { var ca = O(), da = Z.v.length, ea, fa; Z.luz = true; ca.torno(Z, _.map(function (ga) { return [ga[1], ga[0]]; }), $, { volta: true, eixo: ba, c: aa }); for (ea = 0; ea < _.length; ea++) for (fa = 0; fa < $; fa++) Z.v[da + ea * $ + fa][3] = _[ea][2] || 0; }
function X(Z, _, $, aa, ba) {
var ca = O(), da = R(_), ea = [0, 0]; da.forEach(function (ga) { ea[0] += ga[0] / da.length; ea[1] += ga[1] / da.length; });
function fa(ga, ha) { return da.map(function (ia) { var ja = ia[0] - ea[0], ka = ia[1] - ea[1], la = Math.sqrt(ja * ja + ka * ka) || 1, ma = Math.max(0.2, 1 - (ha || 0) / la); return [ea[0] + ja * ma, ga, ea[1] + ka * ma]; }); }
ca.loft(Z, ba ? [fa($), fa(aa - ba * 0.7), fa(aa, ba)] : [fa($), fa(aa)]);
}
function Y(Z, _, $, aa) { O().loft(Z, [_.map(function (ba) { return [ba[0], $, ba[1]]; }), _.map(function (ba) { return [ba[0], aa, ba[1]]; })]); }
return { circulo: P, area: Q, virado: R, triangular: S, Obra: U, torno: V, tornoEixo: W, prisma: X, caixinha: Y };
})();
var H = {}, I = [], J = 0, K = 900000;
function L(O, P, Q) {
var R = 17, S = 5381, T = 0, U, V, W, X;
for (W = 0; W < O.length; W++) {
V = O[W]; X = (V.semSombra ? 1 : 0) + (V.id === "sulcos" ? 2 : 0) + (V.id === "logo" ? 4 : 0) + (V.material === Q ? 8 : 0) + V.v.length * 16; R = (R * 31 + X) | 0; S = (S * 131 + X) | 0; T += V.v.length;
for (U = 0; U < V.v.length; U++) { X = Math.round(V.v[U] * 1e6); R = (R * 31 + X) | 0; S = (S * 131 + X) | 0; }
for (U = 0; U < V.f.length; U++) { R = (R * 31 + V.f[U]) | 0; S = (S * 131 + V.f[U]) | 0; }
}
return (P ? "r32|" : "r48|") + T + "|" + R + "|" + S;
}
function M(O, P, Q) {
var R = N, S = L(P, O, Q), T = H[S];
if (!T) {
T = H[S] = R.oclusao(P.map(function (V) { return { v: V.v, f: V.f, tapa: !V.semSombra && V.id !== "sulcos" && V.id !== "logo", recebe: !V.semSombra && V.material !== Q && V.id !== "logo" }; }), O ? { raios: 32 } : null);
I.push(S); T.forEach(function (V) { J += V.length; });
while (J > K && I.length > 1) { var U = I.shift(); H[U].forEach(function (V) { J -= V.length; }); delete H[U]; }
}
P.forEach(function (V, W) { if (V.semSombra) { delete V.semSombra; return; } if (T[W].length === V.v.length / 3) V.esc = V.luz ? T[W].map(function (X, Y) { return Math.round((1 - (1 - X) * (1 + (V.luz[Y] || 0))) * 1000) / 1000; }) : T[W]; });
}
var N = { VERSAO: 1, chapa: G, sombrear: M, Bruta: i, torno: q, loft: p, arco: r, vincar: s, por: t, anel: m, liga: n, tampa: o, abrir: j, fechar: k, tri: l, oclusao: x,
monobloco: F, cotasMonobloco: C, formaMonobloco: D, limparMemo: function () { E = {}; B = {}; } };
a.HidPecaFoto = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
