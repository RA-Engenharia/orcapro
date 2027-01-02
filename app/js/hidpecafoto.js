/*RA:37c839d0fd1bac95ab1a3208596fa65c:ed095ea45f7a35c5146a71b4c2047d1a*/
(function (a) {
"use strict";
var b = 0.001, c = Math.PI * 2;
function d(P, Q) { if (a[P]) return a[P]; if (typeof require === "function") { try { return require(Q); } catch (R) { return null; } } return null; }
function e(P, Q) { return [P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]]; }
function f(P, Q) { return [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]]; }
function g(P, Q) { return P[0] * Q[0] + P[1] * Q[1] + P[2] * Q[2]; }
function h(P) { var Q = Math.sqrt(g(P, P)); return Q > 1e-14 ? [P[0] / Q, P[1] / Q, P[2] / Q] : [0, 0, 0]; }
function i() { return { v: [], f: [], ini: 0 }; }
function j(P) { P.ini = P.f.length; }
function k(P) {
var Q = 0, R, S;
for (R = P.ini; R < P.f.length; R++) { S = P.f[R]; Q += g(P.v[S[0]], f(P.v[S[1]], P.v[S[2]])); }
if (Q < 0) for (R = P.ini; R < P.f.length; R++) { S = P.f[R]; P.f[R] = [S[0], S[2], S[1]]; }
P.cascas = P.cascas || []; P.cascas.push([P.ini, P.f.length]);
}
function l(P, Q, R, S) { if (Q !== R && R !== S && Q !== S) P.f.push([Q, R, S]); }
function m(P, Q) { var R = P.v.length, S; for (S = 0; S < Q.length; S++) P.v.push(Q[S]); return { i: R, n: Q.length }; }
function n(P, Q, R) {
var S = Math.max(Q.n, R.n), T, U;
for (T = 0; T < S; T++) {
U = (T + 1) % S;
if (Q.n > 1 && R.n > 1) { l(P, Q.i + T, Q.i + U, R.i + T); l(P, Q.i + U, R.i + U, R.i + T); }
else if (R.n > 1) l(P, Q.i, R.i + U, R.i + T);
else if (Q.n > 1) l(P, Q.i + T, Q.i + U, R.i);
}
}
function o(P, Q, R) {
var S = [0, 0, 0], T, U; for (T = 0; T < Q.n; T++) { U = P.v[Q.i + T]; S[0] += U[0]; S[1] += U[1]; S[2] += U[2]; }
P.v.push([S[0] / Q.n, S[1] / Q.n, S[2] / Q.n]); var V = P.v.length - 1;
for (T = 0; T < Q.n; T++) { if (R) l(P, V, Q.i + (T + 1) % Q.n, Q.i + T); else l(P, V, Q.i + T, Q.i + (T + 1) % Q.n); }
}
function p(P, Q, R) {
R = R || {}; j(P);
var S = Q.map(function (U) { return m(P, U); }), T;
for (T = 1; T < S.length; T++) n(P, S[T - 1], S[T]);
if (R.volta) n(P, S[S.length - 1], S[0]);
else { if (S[0].n > 1) o(P, S[0], true); if (S[S.length - 1].n > 1) o(P, S[S.length - 1], false); }
k(P);
}
function q(P, Q, R, S) {
S = S || {};
var T = S.eixo || [1, 0, 0], U = S.c || [0, 0, 0], V = S.u || (Math.abs(T[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
V = h(e(V, [T[0] * g(V, T), T[1] * g(V, T), T[2] * g(V, T)])); var W = f(T, V);
j(P);
var X = Q.slice(); if (S.aberto) S.volta = true; if (!S.volta) { if (X[0][1] > 1e-9) X.unshift([X[0][0], 0]); if (X[X.length - 1][1] > 1e-9) X.push([X[X.length - 1][0], 0]); }
var Y = X.map(function (_) {
var $ = [U[0] + T[0] * _[0], U[1] + T[1] * _[0], U[2] + T[2] * _[0]]; if (_[1] <= 1e-9) return m(P, [$]);
var aa = [], ba, ca, da, ea; for (ba = 0; ba < R; ba++) { ca = c * ba / R + (S.fase || 0); da = Math.cos(ca) * _[1]; ea = Math.sin(ca) * _[1]; aa.push([$[0] + V[0] * da + W[0] * ea, $[1] + V[1] * da + W[1] * ea, $[2] + V[2] * da + W[2] * ea]); }
return m(P, aa);
}), Z;
for (Z = 1; Z < Y.length; Z++) if (Y[Z - 1].n > 1 || Y[Z].n > 1) n(P, Y[Z - 1], Y[Z]);
if (S.volta) n(P, Y[Y.length - 1], Y[0]);
k(P);
}
function r(P, Q, R, S, T, U) { var V = [], W, X; for (W = 0; W <= U; W++) { X = S + (T - S) * W / U; V.push([P + R * Math.cos(X), Q + R * Math.sin(X)]); } return V; }
function s(P, Q) {
var R = Math.cos((Q == null ? 32 : Q) * Math.PI / 180), S = P.f.length, T = [], U = [], V, W, X, Y, Z, _, $, aa, ba;
for (V = 0; V < S; V++) { Y = P.f[V]; Z = P.v[Y[0]]; _ = P.v[Y[1]]; $ = P.v[Y[2]]; aa = f(e(_, Z), e($, Z)); ba = Math.sqrt(g(aa, aa)); U.push(ba / 2); T.push(ba > 1e-14 ? [aa[0] / ba, aa[1] / ba, aa[2] / ba] : null); }
var ca = {}, da = [], ea = [];
function fa(ra) { while (ea[ra] !== ra) { ea[ra] = ea[ea[ra]]; ra = ea[ra]; } return ra; }
for (V = 0; V < P.v.length; V++) da.push([]);
for (V = 0; V < S; V++) for (W = 0; W < 3; W++) { X = V * 3 + W; ea.push(X); da[P.f[V][W]].push(X); var ga = P.f[V][W], ha = P.f[V][(W + 1) % 3], ia = ga < ha ? ga + "_" + ha : ha + "_" + ga; (ca[ia] = ca[ia] || []).push(V); }
function ja(ra, sa) { Y = P.f[ra]; return ra * 3 + (Y[0] === sa ? 0 : Y[1] === sa ? 1 : 2); }
Object.keys(ca).forEach(function (ra) {
var sa = ca[ra]; if (sa.length !== 2) return; var ta = T[sa[0]], ua = T[sa[1]];
if (ta && ua && g(ta, ua) < R) return;
ra.split("_").forEach(function (va) { var wa = +va, xa = fa(ja(sa[0], wa)), ya = fa(ja(sa[1], wa)); if (xa !== ya) ea[xa] = ya; });
});
var ka = [], la = [], ma = new Array(S * 3), na = {}, oa = [], pa = P.luz ? [] : null;
for (V = 0; V < S; V++) for (W = 0; W < 3; W++) {
X = fa(V * 3 + W); var qa = P.f[V][W];
if (na[X] == null) { na[X] = oa.length; oa.push([0, 0, 0]); ka.push(P.v[qa][0] * b, P.v[qa][1] * b, P.v[qa][2] * b); if (pa) pa.push(P.v[qa][3] || 0); }
ma[V * 3 + W] = na[X];
if (T[V]) { Z = P.v[qa]; _ = h(e(P.v[P.f[V][(W + 1) % 3]], Z)); $ = h(e(P.v[P.f[V][(W + 2) % 3]], Z)); ba = U[V] * Math.acos(Math.max(-1, Math.min(1, g(_, $)))); aa = oa[na[X]]; aa[0] += T[V][0] * ba; aa[1] += T[V][1] * ba; aa[2] += T[V][2] * ba; }
}
oa.forEach(function (ra) { var sa = h(ra); la.push(sa[0], sa[1], sa[2]); });
return { pos: ka, nrm: la, idx: ma, luz: pa, cascas: (P.cascas || []).map(function (ra) { return [ra[0] * 3, ra[1] * 3]; }) };
}
function t(P, Q, R, S, T) {
function U(W, X) { var Y = new Array(W.length), Z; for (Z = 0; Z < W.length; Z += 3) { Y[Z] = R[0] * W[Z] + S[0] * W[Z + 1] + T[0] * W[Z + 2] + (X ? Q[0] : 0); Y[Z + 1] = R[1] * W[Z] + S[1] * W[Z + 1] + T[1] * W[Z + 2] + (X ? Q[1] : 0); Y[Z + 2] = R[2] * W[Z] + S[2] * W[Z + 1] + T[2] * W[Z + 2] + (X ? Q[2] : 0); } return Y; }
var V = { pos: U(P.pos, true), nrm: U(P.nrm, false), idx: P.idx.slice(), cascas: P.cascas.slice() }; if (P.esc) V.esc = P.esc.slice(); return V;
}
var u = null;
function v(P) { var Q = [], R, S, T, U; for (R = 0; R < P; R++) { S = 1 - 2 * (R + 0.5) / P; T = Math.sqrt(1 - S * S); U = R * 2.399963229728653; Q.push([Math.cos(U) * T, S, Math.sin(U) * T]); } return Q; }
function w(P, Q, R, S, T) { var U = Math.max(Q, R, S), V = 0.02; return U < 1.5 ? P : Math.min(P, Math.max(U / 400, Math.pow(Math.max(Q, V) * Math.max(R, V) * Math.max(S, V) / (40 * T), 1 / 3))); }
function x(P, Q) {
Q = Q || {}; var R = Q.alcance || 0.3, S = Q.raios ? v(Q.raios) : (u = u || v(48)), T = 1e9, U = 1e9, V = 1e9, W = -1e9, X = -1e9, Y = -1e9, Z, _, $, aa, ba, ca, da, ea, fa = 0;
P.forEach(function (Qa) { if (Qa.tapa !== false) fa += Math.floor(Qa.f.length / 3); });
var ga = new Float64Array(fa * 9); $ = 0;
P.forEach(function (Qa) { if (Qa.tapa === false) return; var Ra = Qa.v, Sa = Qa.f; for (Z = 0; Z + 2 < Sa.length; Z += 3) { ba = Sa[Z] * 3; ca = Sa[Z + 1] * 3; da = Sa[Z + 2] * 3; for (ea = 0; ea < 3; ea++) { ga[$ + ea] = Ra[ba + ea]; ga[$ + 3 + ea] = Ra[ca + ea] - Ra[ba + ea]; ga[$ + 6 + ea] = Ra[da + ea] - Ra[ba + ea]; } $ += 9; } for (Z = 0; Z < Ra.length; Z += 3) { if (Ra[Z] < T) T = Ra[Z]; if (Ra[Z] > W) W = Ra[Z]; if (Ra[Z + 1] < U) U = Ra[Z + 1]; if (Ra[Z + 1] > X) X = Ra[Z + 1]; if (Ra[Z + 2] < V) V = Ra[Z + 2]; if (Ra[Z + 2] > Y) Y = Ra[Z + 2]; } });
var ha = Math.max(W - T, X - U, Y - V, 1e-6), ia = Math.max(6, Math.min(40, Math.round(Math.pow(fa, 1 / 3) * 1.8))), ja = w(ha / ia * 1.0001, W - T, X - U, Y - V, fa), ka = Math.max(1, Math.ceil((W - T) / ja + 1e-6)), la = Math.max(1, Math.ceil((X - U) / ja + 1e-6)), ma = Math.max(1, Math.ceil((Y - V) / ja + 1e-6)), na = ka * la * ma, oa = new Int32Array(na + 1), pa = null, qa, ra, sa, ta, ua, va, wa;
function xa(Qa, Ra, Sa) { var Ta = Math.floor((Qa - Ra) / ja); return Ta < 0 ? 0 : Ta >= Sa ? Sa - 1 : Ta; }
for (qa = 0; qa < 2; qa++) {
if (qa) { for (Z = 0; Z < na; Z++) oa[Z + 1] += oa[Z]; pa = new Int32Array(oa[na]); var ya = oa.slice(0, na); }
for (Z = 0; Z < fa; Z++) {
aa = Z * 9; ra = xa(Math.min(ga[aa], ga[aa] + ga[aa + 3], ga[aa] + ga[aa + 6]) - 1e-6, T, ka); sa = xa(Math.max(ga[aa], ga[aa] + ga[aa + 3], ga[aa] + ga[aa + 6]) + 1e-6, T, ka); ta = xa(Math.min(ga[aa + 1], ga[aa + 1] + ga[aa + 4], ga[aa + 1] + ga[aa + 7]) - 1e-6, U, la); ua = xa(Math.max(ga[aa + 1], ga[aa + 1] + ga[aa + 4], ga[aa + 1] + ga[aa + 7]) + 1e-6, U, la); va = xa(Math.min(ga[aa + 2], ga[aa + 2] + ga[aa + 5], ga[aa + 2] + ga[aa + 8]) - 1e-6, V, ma); wa = xa(Math.max(ga[aa + 2], ga[aa + 2] + ga[aa + 5], ga[aa + 2] + ga[aa + 8]) + 1e-6, V, ma);
for (ba = ra; ba <= sa; ba++) for (ca = ta; ca <= ua; ca++) for (da = va; da <= wa; da++) { $ = ba + ka * (ca + la * da); if (qa) pa[ya[$]++] = Z; else oa[$ + 1]++; }
}
}
var za = new Int32Array(fa), Aa = 0, Ba = -1;
var Ca = Q.rebote || null, Da = 0, Ea = [], Fa = null, Ga = null, Ha = null, Ia = S.length;
if (Ca) {
P.forEach(function (Qa) { Ea.push(Da); Da += Qa.v.length / 3; }); Fa = new Int32Array(fa * 3); $ = 0;
P.forEach(function (Qa, Ra) { if (Qa.tapa === false) return; for (Z = 0; Z + 2 < Qa.f.length; Z += 3) { Fa[$++] = Ea[Ra] + Qa.f[Z]; Fa[$++] = Ea[Ra] + Qa.f[Z + 1]; Fa[$++] = Ea[Ra] + Qa.f[Z + 2]; } });
Ga = new Int32Array(Da * Ia).fill(-1); Ha = new Float32Array(Da * Ia);
}
function Ja(Qa, Ra, Sa, Ta, Ua, Va) {
Aa++; var Wa = xa(Qa, T, ka), Xa = xa(Ra, U, la), Ya = xa(Sa, V, ma), Za = Ta < 0 ? -Ta : Ta, _a = Ua < 0 ? -Ua : Ua, $a = Va < 0 ? -Va : Va;
var ab = Za < 1e-9 ? 1e9 : (T + (Wa + (Ta > 0 ? 1 : 0)) * ja - Qa) / Ta, bb = _a < 1e-9 ? 1e9 : (U + (Xa + (Ua > 0 ? 1 : 0)) * ja - Ra) / Ua, cb = $a < 1e-9 ? 1e9 : (V + (Ya + (Va > 0 ? 1 : 0)) * ja - Sa) / Va, db = Za < 1e-9 ? 1e9 : ja / Za, eb = _a < 1e-9 ? 1e9 : ja / _a, fb = $a < 1e-9 ? 1e9 : ja / $a, gb = R, hb = 0;
for (;;) {
var ib = Wa + ka * (Xa + la * Ya), jb = oa[ib], kb = oa[ib + 1], lb = ab < bb ? (ab < cb ? ab : cb) : (bb < cb ? bb : cb);
for (; jb < kb; jb++) {
var mb = pa[jb]; if (za[mb] === Aa) continue; za[mb] = Aa; var nb = mb * 9;
var ob = ga[nb + 3], pb = ga[nb + 4], qb = ga[nb + 5], rb = ga[nb + 6], sb = ga[nb + 7], tb = ga[nb + 8], ub = Ua * tb - Va * sb, vb = Va * rb - Ta * tb, wb = Ta * sb - Ua * rb, xb = ob * ub + pb * vb + qb * wb;
if (xb > -1e-14 && xb < 1e-14) continue;
var yb = 1 / xb, zb = Qa - ga[nb], Ab = Ra - ga[nb + 1], Bb = Sa - ga[nb + 2], Cb = (zb * ub + Ab * vb + Bb * wb) * yb; if (Cb < 0 || Cb > 1) continue;
var Db = Ab * qb - Bb * pb, Eb = Bb * ob - zb * qb, Fb = zb * pb - Ab * ob, Gb = (Ta * Db + Ua * Eb + Va * Fb) * yb; if (Gb < 0 || Cb + Gb > 1) continue;
var Hb = (rb * Db + sb * Eb + tb * Fb) * yb; if (Hb > 1e-5 && Hb < gb) { gb = Hb; hb = xb > 0 ? 1 : -1; Ba = mb; }
}
if ((hb && gb <= lb) || lb >= R) break;
if (ab <= bb && ab <= cb) { Wa += Ta > 0 ? 1 : -1; if (Wa < 0 || Wa >= ka) break; ab += db; } else if (bb <= cb) { Xa += Ua > 0 ? 1 : -1; if (Xa < 0 || Xa >= la) break; bb += eb; } else { Ya += Va > 0 ? 1 : -1; if (Ya < 0 || Ya >= ma) break; cb += fb; }
}
return hb ? gb * hb : 0;
}
var Ka = P.map(function (Qa, Ra) {
if (Qa.recebe === false) return new Array(Qa.v.length / 3).join("0").split("").concat("0").map(Number);
var Sa = Qa.v.length / 3, Ta = new Float64Array(Sa * 3), Ua = new Array(Sa), Va = [], Wa = null;
for (Z = 0; Z + 2 < Qa.f.length; Z += 3) {
ba = Qa.f[Z] * 3; ca = Qa.f[Z + 1] * 3; da = Qa.f[Z + 2] * 3; var Xa = Qa.v[ca] - Qa.v[ba], Ya = Qa.v[ca + 1] - Qa.v[ba + 1], Za = Qa.v[ca + 2] - Qa.v[ba + 2], _a = Qa.v[da] - Qa.v[ba], $a = Qa.v[da + 1] - Qa.v[ba + 1], ab = Qa.v[da + 2] - Qa.v[ba + 2], bb = Ya * ab - Za * $a, cb = Za * _a - Xa * ab, db = Xa * $a - Ya * _a;
[ba, ca, da].forEach(function (jb) { Ta[jb] += bb; Ta[jb + 1] += cb; Ta[jb + 2] += db; });
}
var eb = new Float64Array(Sa * 4); for (Z = 0; Z + 2 < Qa.f.length; Z += 3) for (_ = 0; _ < 3; _++) { ba = Qa.f[Z + _]; for ($ = 1; $ < 3; $++) { ca = Qa.f[Z + (_ + $) % 3] * 3; eb[ba * 4] += Qa.v[ca]; eb[ba * 4 + 1] += Qa.v[ca + 1]; eb[ba * 4 + 2] += Qa.v[ca + 2]; eb[ba * 4 + 3]++; } }
function fb(jb, kb) {
var lb = Ta[jb * 3], mb = Ta[jb * 3 + 1], nb = Ta[jb * 3 + 2], ob = Math.sqrt(lb * lb + mb * mb + nb * nb); if (!(ob > 0)) return 0; lb /= ob; mb /= ob; nb /= ob;
var pb = eb[jb * 4 + 3] || 1, qb = 0, rb = 0, sb = 0, tb = 0, ub = Qa.v[jb * 3] + lb * 6e-4 + (eb[jb * 4] / pb - Qa.v[jb * 3]) * kb, vb = Qa.v[jb * 3 + 1] + mb * 6e-4 + (eb[jb * 4 + 1] / pb - Qa.v[jb * 3 + 1]) * kb, wb = Qa.v[jb * 3 + 2] + nb * 6e-4 + (eb[jb * 4 + 2] / pb - Qa.v[jb * 3 + 2]) * kb;
for (_ = 0; _ < S.length; _++) { var xb = S[_], yb = xb[0] * lb + xb[1] * mb + xb[2] * nb; if (yb < 0.08) continue; tb++; rb += yb; var zb = Ja(ub, vb, wb, xb[0], xb[1], xb[2]); if (zb < 0) { sb++; qb += yb; } else if (zb > 0) { var Ab = yb * Math.sqrt(1 - zb / R); qb += Ab; } if (Ca) { $ = (Ea[Ra] + jb) * Ia + _; Ga[$] = zb > 0 ? Ba : -1; Ha[$] = zb > 0 ? Ab : 0; } }
if (Ca && rb) for (_ = 0; _ < Ia; _++) Ha[(Ea[Ra] + jb) * Ia + _] /= rb;
return sb > tb * 0.5 ? -1 : rb ? qb / rb : 0;
}
for (Z = 0; Z < Sa; Z++) { var gb = fb(Z, 0); if (gb < 0) gb = fb(Z, 0.12); if (gb < 0) gb = fb(Z, 0.4); if (gb < 0) { Va.push(Z); gb = 1; } Ua[Z] = gb; }
if (Va.length) {
Wa = {}; Va.forEach(function (jb) { Wa[jb] = []; });
for (Z = 0; Z + 2 < Qa.f.length; Z += 3) for (_ = 0; _ < 3; _++) { ba = Qa.f[Z + _]; if (Wa[ba]) Wa[ba].push(Qa.f[Z + (_ + 1) % 3], Qa.f[Z + (_ + 2) % 3]); }
for ($ = 0; $ < 6 && Va.length; $++) { var hb = [], ib = Va.filter(function (jb) { var kb = Wa[jb].filter(function (lb) { return !Wa[lb]; }); if (!kb.length) return true; hb.push([jb, kb.reduce(function (lb, mb) { return lb + Ua[mb]; }, 0) / kb.length]); return false; }); hb.forEach(function (jb) { Ua[jb[0]] = jb[1]; delete Wa[jb[0]]; }); if (!hb.length) break; Va = ib; }
}
return Ua.map(function (jb) { return Math.round(Math.max(0, Math.min(1, jb)) * 1000) / 1000; });
});
if (!Ca) return Ka;
var La = new Float64Array(Da), Ma = new Float64Array(Da), Na = new Float64Array(Da); Ka.forEach(function (Qa, Ra) { var Sa = Array.isArray(Ca) ? Ca[Ra] : Ca; Qa.forEach(function (Ta, Ua) { Ma[Ea[Ra] + Ua] = La[Ea[Ra] + Ua] = 1 - Ta; Na[Ea[Ra] + Ua] = Sa; }); });
for (qa = 0; qa < 5; qa++) {
var Oa = new Float64Array(Da);
for (Z = 0; Z < Da; Z++) { var Pa = 0; for (_ = 0; _ < Ia; _++) { ba = Ga[Z * Ia + _]; if (ba < 0) continue; ba *= 3; ca = Fa[ba]; Pa += Ha[Z * Ia + _] * (La[ca] * Na[ca] + La[Fa[ba + 1]] * Na[Fa[ba + 1]] + La[Fa[ba + 2]] * Na[Fa[ba + 2]]) / 3; } Oa[Z] = Math.min(1, Ma[Z] + Pa); }
La = Oa;
}
return Ka.map(function (Qa, Ra) { return Qa.map(function (Sa, Ta) { var Ua = La[Ea[Ra] + Ta], Va = Na[Ea[Ra] + Ta], Wa = Ua * (1 - Va) / Math.max(1e-6, 1 - Va * Ua); return Math.round(Math.max(0, Math.min(1, 1 - Wa)) * 1000) / 1000; }); });
}
var y = { soldavel: "regmono-registro-esfera-soldavel", borboleta: "regmono-registro-esfera-monobloco-roscavel" };
function z(P) { var Q = d("HidFotosDados", "./hidfotosdados.js"); Q = Q && (Q.HidFotosDados || Q); return ((Q && Q.itens) || []).filter(function (R) { return R.id === P; })[0] || null; }
function A(P) { return parseFloat(String(P).replace(",", ".")); }
var B = {};
function C(P, Q) {
var R = y[P]; if (!R) return null; var S = R + "|" + Q; if (B[S]) return B[S];
var T = z(R); if (!T) return null; var U = Object.keys(T.cotas).map(Number).sort(function (ca, da) { return ca - da; });
function V(ca) { var da = T.cotas[ca]; return [A(da[0]), A(da[1]), A(da[2])]; }
var W, X = U.indexOf(+Q) >= 0;
if (X) W = V(+Q);
else {
var Y = U[0], Z = U[1], _; for (_ = 1; _ < U.length; _++) if (Q > U[_ - 1]) { Y = U[_ - 1]; Z = U[_]; }
var $ = V(Y), aa = V(Z), ba = (Q - Y) / (Z - Y); W = $.map(function (ca, da) { return Math.round((ca + (aa[da] - ca) * ba) * 10) / 10; });
}
return (B[S] = { A: W[0], B: W[1], C: W[2], D: +Q, ficha: R, titulo: T.titulo, pag: T.pag, codigo: (T.cod || {})[Q] || null, aConferir: !X });
}
function D(P) {
var Q = P.A / 121, R = P.D / 50, S = P.C / 102, T = P.D / 2 + 0.15, U = P.D / 2 + 1.9 + 0.076 * P.D, V = U - Math.max(0.7, R), W = V * 1.2, X = P.B - U, Y = (X - W) / 34.1;
return { u: Q, k: R, kc: S, ri: T, rL: U, rS: V, rB: W, topo: X, v: Y, pb: 32.6 * Q, rP: T * 0.9,
yPesc: W + 4.6 * Y, yCubo: W + 13.9 * Y, yCone: W + 19 * Y, rPesc: 19.5 * S, rCubo: 20.85 * S, rCone0: 17.4 * S, rCone1: 10.3 * S, meioC: 9 * S, meioP: 6.7 * S };
}
var E = {};
function F(P, Q, R) {
R = R || {};
var S = C(P, Q); if (!S) return null;
var T = R.detalhe ? "detalhe" : R.lod === "longe" ? "longe" : R.lod === "icone" ? "icone" : R.lod === "medio" ? "medio" : "perto", U = P + "|" + Q + "|" + T;
if (E[U]) return E[U];
var V = D(S), W = T === "icone" || T === "detalhe", X = T === "longe", Y = T === "medio", Z = W ? 72 : X ? 12 : Y ? 22 : 36, _ = W ? 12 : 3;
var $ = P === "borboleta", aa = S.A, ba = V.u, ca = V.k, da = aa / 2;
function ea(gb) { return gb.map(function (hb) { return [hb[0] - da, hb[1]]; }); }
var fa = 5.1 * ba, ga = 32.3 * ba, ha = 36.9 * ba, ia = V.rS + 0.85 * ca, ja = da - ha, ka = V.rB - (V.rS + 0.2 * ca), la = (ja * ja + ka * ka) / (2 * ka), ma = Math.asin(Math.min(1, ja / la));
var na = X ? [[0, V.rL], [fa, V.rL], [fa, V.rS], [ha, V.rS]]
: !W ? [[0, V.rL - 0.5 * ca], [0.6 * ca, V.rL], [fa - 0.3 * ca, V.rL], [fa + 0.4 * ca, V.rS], [ga, V.rS], [ga + 0.8 * ca, ia], [ha, V.rS + 0.2 * ca]]
: [[0, V.rL - 0.7 * ca], [0.25 * ca, V.rL - 0.2 * ca], [0.8 * ca, V.rL], [fa - 0.5 * ca, V.rL], [fa, V.rL - 0.2 * ca], [fa + 0.5 * ca, V.rS], [ga, V.rS], [ga + 0.8 * ca, ia], [ha - 0.9 * ca, ia], [ha, V.rS + 0.2 * ca]];
if ($ && !X) na = [[0, V.rL - 0.7 * ca], [0.8 * ca, V.rL], [ga * 0.55, V.rL - 0.35 * ca], [ga * 0.94, V.rS + 0.05 * ca], [ha, V.rS + 0.2 * ca]];
var oa = []; for (var pa = 1; pa <= _; pa++) { var qa = -ma + ma * pa / _; oa.push([da + la * Math.sin(qa), V.rB - la + la * Math.cos(qa)]); }
var ra = na.concat(oa), sa = ra.concat(ra.slice(0, -1).reverse().map(function (gb) { return [aa - gb[0], gb[1]]; }));
function ta(gb, hb) { var ib = Math.min(Math.abs(gb), ja), jb = V.rB - la + Math.sqrt(Math.max(0, la * la - ib * ib)); return Math.sqrt(Math.max(1, jb * jb - hb * hb)); }
var ua = W ? [[0, V.ri + 1.5 * ca], [0.5 * ca, V.ri + 1.1 * ca], [3 * ca, V.ri]] : [[0, V.ri + 1.2 * ca], [2 * ca, V.ri]];
var va = [];
if ($ && !X) {
var wa = W ? Math.max(7, Math.round((V.pb - 4 * ca) / 2.31)) : 4, xa = (V.pb - 4 * ca) / wa, ya = Math.min(1.2, xa * 0.45);
for (pa = 0; pa < wa; pa++) va.push([3 * ca + xa * pa, V.ri - 0.06], [3 * ca + xa * (pa + 0.5), V.ri - ya]);
ua = ua.slice(0, -1).concat(va);
}
ua.push([V.pb, V.ri - 0.15 * ca], [V.pb, V.rP]);
var za = i(), Aa = null, Ba = null;
if (T === "detalhe") {
var Ca = V.rB - 5 * ca, Da = Math.sqrt(Math.max(1, Ca * Ca - V.rP * V.rP)), Ea = ua.concat([[da - Da, V.rP]]), Fa = Math.asin(Da / Ca), Ga = [];
for (pa = 1; pa < 2 * _; pa++) { qa = -Fa + 2 * Fa * pa / (2 * _); Ga.push([da + Ca * Math.sin(qa), Ca * Math.cos(qa)]); }
var Ha = sa.concat(Ea.map(function (gb) { return [aa - gb[0], gb[1]]; })).concat(Ga.reverse()).concat(Ea.slice().reverse());
q(za, ea(Ha), Z, { volta: true });
Aa = i(); var Ia = Ca - 0.8 * ca, Ja = V.rP * 0.92, Ka = Math.sqrt(Ia * Ia - Ja * Ja), La = Math.asin(Ka / Ia), Ma = [];
for (pa = 0; pa <= 2 * _; pa++) { qa = -La + 2 * La * pa / (2 * _); Ma.push([Ia * Math.sin(qa), Ia * Math.cos(qa)]); }
q(Aa, Ma, Z, { volta: true });
Ba = i(); [1, -1].forEach(function (gb) { var hb = gb * (Da + 1.6 * ca), ib = gb * (Ka - 1.2 * ca); q(Ba, [[hb, V.rP - 0.1], [hb, Ja], [gb * (Ka + 0.2 * ca), Ja], [ib, Ja + 2.4 * ca], [gb * (Da - 1.4 * ca), V.rP + 1.3 * ca]], Z, { volta: true }); });
} else {
var Na = ua.concat([[V.pb + 7 * ba, V.rP], [V.pb + 7 * ba, 0]]);
q(za, ea(Na.slice().reverse().concat(sa).concat(Na.map(function (gb) { return [aa - gb[0], gb[1]]; }))), Z);
}
var Oa = W ? 48 : X ? 10 : Y ? 16 : 24, Pa;
function Qa(gb, hb, ib) { var jb = [], kb, lb, mb; for (kb = 0; kb < Oa; kb++) { Pa = c * kb / Oa; lb = Math.sin(Pa) * gb; mb = Math.cos(Pa) * gb; jb.push([lb, ib != null ? ib : ta(lb, mb) + hb, mb]); } return jb; }
var Ra = V.rPesc, Sa = X ? [Qa(Ra, -3 * ca), Qa(Ra, 0, V.yPesc)]
: (W ? [Qa(Ra * 1.2, -2.2 * ca), Qa(Ra * 1.15, 0.35 * ca), Qa(Ra * 1.09, 1.1 * ca), Qa(Ra * 1.035, 2.2 * ca), Qa(Ra, 4.2 * ca)]
: [Qa(Ra * 1.16, -2.4 * ca), Qa(Ra * 1.1, 0.9 * ca), Qa(Ra, 3.4 * ca)]).concat([ Qa(Ra, 0, V.yPesc + 2 * ca)]);
p(za, Sa);
if (!X) [-1, 1].forEach(function (gb) {
var hb = V.rS, ib = 3.5 * ca, jb = W ? [[hb - 1.5, 0], [hb - 1.5, ib * 1.05], [hb + 0.12 * ca, ib], [hb + 0.4 * ca, ib * 0.86], [hb + 0.4 * ca, ib * 0.7], [hb + 0.08 * ca, ib * 0.52], [hb + 0.08 * ca, 0]] : [[hb - 0.8, ib], [hb + 0.35 * ca, ib * 0.9], [hb + 0.35 * ca, 0]];
q(za, jb, W ? 24 : 8, { c: [gb * (da - 18.6 * ba), 0, 0], eixo: [0, 1, 0] });
});
var Ta = i(), Ua = V.yPesc + 0.3 * ca, Va = V.yCubo, Wa = W ? 56 : X ? 10 : Y ? 18 : 28;
q(Ta, X ? [[Ua, V.rCubo], [Va, V.rCubo]] : [[Ua, V.rCubo - 0.7 * ca], [Ua + 0.5 * ca, V.rCubo], [Va - 0.9 * ca, V.rCubo], [Va - 0.25 * ca, V.rCubo - 0.3 * ca], [Va, V.rCubo - 1 * ca], [Va + 0.15 * ca, V.rCone0], [V.yCone - 0.5 * ca, V.rCone1 + 0.8 * ca], [V.yCone, V.rCone1 - 0.4 * ca], [V.yCone, 0]], Wa, { c: [0, 0, 0], eixo: [0, 1, 0] });
var Xa = S.C / 2, Ya = Va - 0.2 * ca, Za = V.topo - (X ? 0 : 0.7 * ca), _a = 1.7 * V.kc, $a = W ? 4 : 1;
function ab(gb, hb, ib) {
var jb = hb - ib, kb = Ya + ib, lb = Za - ib, mb = Math.max(0.15, Math.min(_a, jb * 0.9)), nb = [], ob, pb, qb;
if (X) return [[gb, kb, -jb], [gb, kb, jb], [gb, lb, jb], [gb, lb, -jb]];
[[jb - mb, lb - mb, 0], [-(jb - mb), lb - mb, 1], [-(jb - mb), kb + mb, 2], [jb - mb, kb + mb, 3]].forEach(function (rb) { ob = rb[2] * Math.PI / 2; for (pb = 0; pb <= $a; pb++) { qb = ob + Math.PI / 2 * pb / $a; nb.push([gb, rb[1] + Math.sin(qb) * mb, rb[0] + Math.cos(qb) * mb]); } });
return nb;
}
function bb(gb) { return V.meioC + (V.meioP - V.meioC) * Math.abs(gb) / Xa; }
var cb = 2.6 * V.kc, db = X ? [[-Xa, 0], [0, 0], [Xa, 0]] : !W ? [[-Xa, cb * 0.6], [-Xa + cb * 0.35, cb * 0.15], [-Xa + cb * 1.2, 0], [0, 0], [Xa - cb * 1.2, 0], [Xa - cb * 0.35, cb * 0.15], [Xa, cb * 0.6]] : [[-Xa, cb * 0.8], [-Xa + cb * 0.18, cb * 0.38], [-Xa + cb * 0.6, cb * 0.08], [-Xa + cb * 1.2, 0], [-0.01, 0], [0.01, 0], [Xa - cb * 1.2, 0], [Xa - cb * 0.6, cb * 0.08], [Xa - cb * 0.18, cb * 0.38], [Xa, cb * 0.8]];
p(Ta, db.map(function (gb) { return ab(gb[0], bb(gb[0]), gb[1]); }));
if (!X) q(Ta, [[Za - 1, 0], [Za - 1, 8.6 * V.kc], [Za + 0.35 * ca, 8.4 * V.kc], [V.topo, 7.6 * V.kc], [V.topo, 0]], W ? 40 : 20, { c: [0, 0, 0], eixo: [0, 1, 0] });
var eb = [{ papel: "corpoRegistro", malha: s(za, 34) }, { papel: "alavanca", malha: s(Ta, 34) }];
if (!X && T !== "detalhe") { var fb = x(eb.map(function (gb) { return { v: gb.malha.pos, f: gb.malha.idx }; }), { alcance: Math.max(S.A, S.C) * 1.2 * b, raios: W ? 96 : 48 }); eb.forEach(function (gb, hb) { gb.malha.esc = fb[hb]; }); }
if (Aa) eb.push({ papel: "esferaPvc", malha: s(Aa, 34) }, { papel: "vedacao", malha: s(Ba, 34) });
return (E[U] = { partes: eb, medidas: V, cotas: { A: S.A, B: S.B, C: S.C, D: S.D, faceAFace: S.A, corpo: Math.round(2 * V.rB * 10) / 10, altura: Math.round((V.topo + V.rB) * 10) / 10, topoHaste: Math.round(V.topo * 100) / 100, bolsa: Math.round(V.pb * 10) / 10,
origem: "produto (ficha do monobloco)", ficha: S.ficha, familia: S.titulo, tipo: "DN " + S.D, codigo: S.codigo, aConferir: S.aConferir ? "DN fora da tabela da ficha: medidas em proporção das linhas vizinhas" : false,
proporcao: ["Ø do bojo", "aba e ressalto da bolsa", "colo e cubo da haste", "largura da alavanca"] } });
}
var G = (function () {
function P() { return O; }
function Q(_, $, aa) { var ba = [], ca, da; for (ca = 0; ca < $; ca++) { da = c * ca / $ + (aa || 0); ba.push([_ * Math.cos(da), _ * Math.sin(da)]); } return ba; }
function R(_) { var $ = 0, aa, ba; for (aa = 0; aa < _.length; aa++) { ba = _[(aa + 1) % _.length]; $ += _[aa][0] * ba[1] - ba[0] * _[aa][1]; } return $ / 2; }
function S(_) { return R(_) < 0 ? _.slice().reverse() : _; }
function T(_, $, aa) {
function ba(ta, ua, va) { return (ua[0] - ta[0]) * (va[1] - ta[1]) - (ua[1] - ta[1]) * (va[0] - ta[0]); }
var ca = $.slice(), da = aa.map(function (ta) { return ta.slice().reverse(); }), ea, fa;
da.forEach(function (ta) { var ua = 0; for (ea = 1; ea < ta.length; ea++) if (_[ta[ea]][0] > _[ta[ua]][0]) ua = ea; ta.k = ua; });
da.sort(function (ta, ua) { return _[ua[ua.k]][0] - _[ta[ta.k]][0]; });
da.forEach(function (ta) {
var ua = _[ta[ta.k]], va = 1e18, wa = -1;
var xa = ca.map(function (Fa, Ga) { var Ha = _[Fa]; return [(Ha[0] - ua[0]) * (Ha[0] - ua[0]) + (Ha[1] - ua[1]) * (Ha[1] - ua[1]), Ga]; }).sort(function (Fa, Ga) { return Fa[0] - Ga[0]; });
function ya(Fa, Ga, Ha) { for (var Ia = 0; Ia < Ha.length; Ia++) { var Ja = _[Ha[Ia]], Ka = _[Ha[(Ia + 1) % Ha.length]]; if (Ja === Fa || Ja === Ga || Ka === Fa || Ka === Ga) continue; if (ga(Ja, Fa) || ga(Ja, Ga) || ga(Ka, Fa) || ga(Ka, Ga)) continue; if (za(Fa, Ga, Ja) || (ba(Fa, Ga, Ja) * ba(Fa, Ga, Ka) < 0 && ba(Ja, Ka, Fa) * ba(Ja, Ka, Ga) < 0)) return true; } return false; }
function za(Fa, Ga, Ha) { var Ia = Ga[0] - Fa[0], Ja = Ga[1] - Fa[1], Ka = Ia * Ia + Ja * Ja, La = ((Ha[0] - Fa[0]) * Ia + (Ha[1] - Fa[1]) * Ja) / Ka; return La > 0 && La < 1 && Math.abs(ba(Fa, Ga, Ha)) < 1e-6 * Ka; }
for (ea = 0; ea < xa.length && wa < 0; ea++) {
var Aa = xa[ea][1], Ba = _[ca[Aa]], Ca = _[ca[(Aa + ca.length - 1) % ca.length]], Da = _[ca[(Aa + 1) % ca.length]];
var Ea = ba(Ca, Ba, Da) >= 0 ? ba(Ca, Ba, ua) > 0 && ba(Ba, Da, ua) > 0 : !(ba(Ca, Ba, ua) < 0 && ba(Ba, Da, ua) < 0);
if (!Ea || ya(ua, Ba, ca) || ya(ua, Ba, ta)) continue;
if (da.some(function (Fa) { return Fa !== ta && !Fa.posto && ya(ua, Ba, Fa); })) continue;
wa = Aa; va = xa[ea][0];
}
if (wa < 0) throw new Error("chapa furada: furo sem ponte");
ta.posto = true;
ca = ca.slice(0, wa + 1).concat(ta.slice(ta.k), ta.slice(0, ta.k + 1), ca.slice(wa));
});
function ga(ta, ua) { return Math.abs(ta[0] - ua[0]) < 1e-9 && Math.abs(ta[1] - ua[1]) < 1e-9; }
var ha = [];
while (ca.length > 3) {
var ia = ca.length, ja = [], ka = [];
for (ea = 0; ea < ia; ea++) {
var la = _[ca[(ea + ia - 1) % ia]], ma = _[ca[ea]], na = _[ca[(ea + 1) % ia]], oa = ba(la, ma, na);
if (oa > 1e-12) ja.push([(la[0] - na[0]) * (la[0] - na[0]) + (la[1] - na[1]) * (la[1] - na[1]), ea]); else ka.push(ma);
}
ja.sort(function (ta, ua) { return ta[0] - ua[0]; });
var pa = -1;
for (fa = 0; fa < ja.length && pa < 0; fa++) {
ea = ja[fa][1]; la = _[ca[(ea + ia - 1) % ia]]; ma = _[ca[ea]]; na = _[ca[(ea + 1) % ia]];
var qa = true;
for (var ra = 0; ra < ka.length; ra++) { var sa = ka[ra]; if (ga(sa, la) || ga(sa, ma) || ga(sa, na)) continue; if (ba(la, ma, sa) >= -1e-12 && ba(ma, na, sa) >= -1e-12 && ba(na, la, sa) >= -1e-12) { qa = false; break; } }
if (qa) pa = ea;
}
if (pa < 0) { if (!ja.length) { ca.splice(0, 1); continue; } pa = ja[0][1]; }
ha.push([ca[(pa + ia - 1) % ia], ca[pa], ca[(pa + 1) % ia]]); ca.splice(pa, 1);
}
ha.push([ca[0], ca[1], ca[2]]); return ha;
}
var U = {};
function V(_, $) {
var aa = P();
var ba = {
anel: function (ca, da, ea) { var fa = _.v.length, ga; ca = S(ca); for (ga = 0; ga < ca.length; ga++) _.v.push([ca[ga][0], typeof da === "function" ? da(ca[ga][0], ca[ga][1]) : da, ca[ga][1], ea || 0]); return { i: fa, n: ca.length }; },
faixa: function (ca, da, ea) { var fa, ga, ha = ca.n; for (fa = 0; fa < ha; fa++) { ga = (fa + 1) % ha; if (ea) { aa.tri(_, ca.i + fa, da.i + fa, ca.i + ga); aa.tri(_, ca.i + ga, da.i + fa, da.i + ga); } else { aa.tri(_, ca.i + fa, ca.i + ga, da.i + fa); aa.tri(_, ca.i + ga, da.i + ga, da.i + fa); } } },
volta: function (ca, da) { for (var ea = 1; ea < ca.length; ea++) ba.faixa(ca[ea - 1], ca[ea], da); return ca[ca.length - 1]; },
regiao: function (ca, da, ea, fa) {
var ga = [], ha = [], ia = [], ja = [], ka;
function la(na, oa) { for (ka = 0; ka < na.n; ka++) { oa.push(ga.length); ga.push(na.i + ka); ha.push([_.v[na.i + ka][0], _.v[na.i + ka][2]]); } }
la(ca, ia); da.forEach(function (na) { var oa = []; la(na, oa); ja.push(oa); });
var ma = fa ? U[fa + "|" + ga.length] : null; if (!ma) { ma = T(ha, ia, ja); if (fa) U[fa + "|" + ga.length] = ma; }
ma.forEach(function (na) { if (ea) aa.tri(_, ga[na[0]], ga[na[2]], ga[na[1]]); else aa.tri(_, ga[na[0]], ga[na[1]], ga[na[2]]); });
},
tampo: function (ca, da, ea) {
var fa = [0, 0], ga, ha; for (ga = 0; ga < ca.n; ga++) { fa[0] += _.v[ca.i + ga][0] / ca.n; fa[1] += _.v[ca.i + ga][2] / ca.n; } _.v.push([fa[0], da, fa[1], 0]); ha = _.v.length - 1;
for (ga = 0; ga < ca.n; ga++) { if (ea) aa.tri(_, ca.i + ga, ha, ca.i + (ga + 1) % ca.n); else aa.tri(_, ca.i + ga, ca.i + (ga + 1) % ca.n, ha); }
}
};
_.luz = true; return ba;
}
function W(_, $, aa, ba) { var ca = P(), da = _.v.length, ea, fa; _.luz = true; ca.torno(_, $.map(function (ga) { return [ga[1], ga[0]]; }), aa, { volta: true, eixo: [0, 1, 0], c: ba || [0, 0, 0] }); for (ea = 0; ea < $.length; ea++) for (fa = 0; fa < aa; fa++) _.v[da + ea * aa + fa][3] = $[ea][2] || 0; }
function X(_, $, aa, ba, ca) { var da = P(), ea = _.v.length, fa, ga; _.luz = true; da.torno(_, $.map(function (ha) { return [ha[1], ha[0]]; }), aa, { volta: true, eixo: ca, c: ba }); for (fa = 0; fa < $.length; fa++) for (ga = 0; ga < aa; ga++) _.v[ea + fa * aa + ga][3] = $[fa][2] || 0; }
function Y(_, $, aa, ba, ca) {
var da = P(), ea = S($), fa = [0, 0]; ea.forEach(function (ha) { fa[0] += ha[0] / ea.length; fa[1] += ha[1] / ea.length; });
function ga(ha, ia) { return ea.map(function (ja) { var ka = ja[0] - fa[0], la = ja[1] - fa[1], ma = Math.sqrt(ka * ka + la * la) || 1, na = Math.max(0.2, 1 - (ia || 0) / ma); return [fa[0] + ka * na, ha, fa[1] + la * na]; }); }
da.loft(_, ca ? [ga(aa), ga(ba - ca * 0.7), ga(ba, ca)] : [ga(aa), ga(ba)]);
}
function Z(_, $, aa, ba) { P().loft(_, [$.map(function (ca) { return [ca[0], aa, ca[1]]; }), $.map(function (ca) { return [ca[0], ba, ca[1]]; })]); }
return { circulo: Q, area: R, virado: S, triangular: T, Obra: V, torno: W, tornoEixo: X, prisma: Y, caixinha: Z };
})();
var H = {}, I = [], J = 0, K = 900000;
function L(P, Q, R) {
var S = 17, T = 5381, U = 0, V, W, X, Y;
for (X = 0; X < P.length; X++) {
W = P[X]; Y = (W.semSombra ? 1 : 0) + (W.id === "sulcos" ? 2 : 0) + (W.id === "logo" ? 4 : 0) + (W.material === R ? 8 : 0) + W.v.length * 32 + (W.liso ? 16 : 0); S = (S * 31 + Y) | 0; T = (T * 131 + Y) | 0; U += W.v.length;
for (V = 0; V < W.v.length; V++) { Y = Math.round(W.v[V] * 1e6); S = (S * 31 + Y) | 0; T = (T * 131 + Y) | 0; }
for (V = 0; V < W.f.length; V++) { S = (S * 31 + W.f[V]) | 0; T = (T * 131 + W.f[V]) | 0; }
}
return (Q ? "r32|" : "r48|") + U + "|" + S + "|" + T;
}
function M(P, Q, R) {
var S = P.length, T = {}, U = [], V = [], W, X, Y, Z; for (W = 0; W < S; W++) { Y = [0, 1, 2].map(function (da) { return Math.round(Q.v[W * 3 + da] * 1e5) + "_" + Math.round(Q.n[W * 3 + da] * 4); }).join(","); if (T[Y] == null) { T[Y] = W; V[W] = []; } U[W] = T[Y]; }
for (W = 0; W < Q.f.length; W += 3) for (X = 0; X < 3; X++) { var _ = U[Q.f[W + X]], $ = U[Q.f[W + (X + 1) % 3]]; if (_ !== $) { V[_].push($); V[$].push(_); } }
var aa = P.slice(); for (Z = 0; Z < R; Z++) { var ba = aa.slice(); for (W = 0; W < S; W++) if (U[W] === W && V[W].length) { var ca = 0; for (X = 0; X < V[W].length; X++) ca += aa[V[W][X]]; ba[W] = aa[W] * 0.35 + ca / V[W].length * 0.65; } for (W = 0; W < S; W++) aa[W] = ba[U[W]]; }
return aa.map(function (da) { return Math.round(da * 1000) / 1000; });
}
function N(P, Q, R) {
var S = O, T = L(Q, P, R), U = H[T];
if (!U) {
U = H[T] = S.oclusao(Q.map(function (W) { return { v: W.v, f: W.f, tapa: !W.semSombra && W.id !== "sulcos" && W.id !== "logo", recebe: !W.semSombra && W.material !== R && W.id !== "logo" }; }), P ? { raios: 32 } : null); U = H[T] = U.map(function (W, X) { var Y = Q[X]; return Y.liso && Y.n && W.length === Y.n.length / 3 ? M(W, Y, 6) : W; });
I.push(T); U.forEach(function (W) { J += W.length; });
while (J > K && I.length > 1) { var V = I.shift(); H[V].forEach(function (W) { J -= W.length; }); delete H[V]; }
}
Q.forEach(function (W, X) { if (W.semSombra) { delete W.semSombra; return; } if (U[X].length === W.v.length / 3) W.esc = W.luz ? U[X].map(function (Y, Z) { return Math.round((1 - (1 - Y) * (1 + (W.luz[Z] || 0))) * 1000) / 1000; }) : U[X]; });
}
var O = { VERSAO: 1, chapa: G, sombrear: N, Bruta: i, torno: q, loft: p, arco: r, vincar: s, por: t, anel: m, liga: n, tampa: o, abrir: j, fechar: k, tri: l, oclusao: x,
monobloco: F, cotasMonobloco: C, formaMonobloco: D, limparMemo: function () { E = {}; B = {}; } };
a.HidPecaFoto = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
