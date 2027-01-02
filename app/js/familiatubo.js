/*RA:db59b3ee4ca29918895a1d231e9cf77a:e09a2321db113ad042aa62b597ab2a55*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI / 180;
function d(O, P) { return typeof O === "number" && isFinite(O) ? O : P; }
function e(O) { var P = new Error(O); P.receita = true; throw P; }
function f(O) { var P = Math.sqrt(O[0] * O[0] + O[1] * O[1] + O[2] * O[2]); return P > 1e-12 ? [O[0] / P, O[1] / P, O[2] / P] : [0, 0, 0]; }
function g(O, P, Q) { return [O[0] + (P[0] - O[0]) * Q, O[1] + (P[1] - O[1]) * Q, O[2] + (P[2] - O[2]) * Q]; }
function h() { return { v: [], n: [], f: [], liso: true }; }
function i(O, P, Q) { var R = O.avesso ? -1 : 1; O.v.push(P[0], P[1], P[2]); O.n.push(Q[0] * R, Q[1] * R, Q[2] * R); return O.v.length / 3 - 1; }
function j(O, P, Q, R) {
var S = O.v, T = O.n, U = P.length, V = [], W = 0, X; for (X = 0; X < (R ? U : U - 1); X++) { var Y = (X + 1) % U; V.push([P[X], Q[X], Q[Y]], [P[X], Q[Y], P[Y]]); }
V = V.filter(function (Z) {
var _ = Z[0] * 3, $ = Z[1] * 3, aa = Z[2] * 3, ba = [S[$] - S[_], S[$ + 1] - S[_ + 1], S[$ + 2] - S[_ + 2]], ca = [S[aa] - S[_], S[aa + 1] - S[_ + 1], S[aa + 2] - S[_ + 2]], da = [ba[1] * ca[2] - ba[2] * ca[1], ba[2] * ca[0] - ba[0] * ca[2], ba[0] * ca[1] - ba[1] * ca[0]];
W += da[0] * (T[_] + T[$] + T[aa]) + da[1] * (T[_ + 1] + T[$ + 1] + T[aa + 1]) + da[2] * (T[_ + 2] + T[$ + 2] + T[aa + 2]); return da[0] * da[0] + da[1] * da[1] + da[2] * da[2] > 1e-32;
});
V.forEach(function (Z) { if (W < 0) O.f.push(Z[0], Z[2], Z[1]); else O.f.push(Z[0], Z[1], Z[2]); });
}
function k(O, P) {
var Q = [], R, S;
O.forEach(function (T, U) {
var V = d(T[2], 0), W = O[U - 1], X = O[U + 1]; if (!(V > 0) || !W || !X) { Q.push([T[0], T[1]]); return; }
var Y = [W[0] - T[0], W[1] - T[1]], Z = [X[0] - T[0], X[1] - T[1]], _ = Math.sqrt(Y[0] * Y[0] + Y[1] * Y[1]), $ = Math.sqrt(Z[0] * Z[0] + Z[1] * Z[1]); if (_ < 1e-9 || $ < 1e-9) { Q.push([T[0], T[1]]); return; }
var aa = Math.min(V, _ * 0.48, $ * 0.48); Y = [Y[0] / _ * aa, Y[1] / _ * aa]; Z = [Z[0] / $ * aa, Z[1] / $ * aa];
for (S = 0; S <= P; S++) { R = S / P; var ba = (1 - R) * (1 - R), ca = R * R; Q.push([T[0] + Y[0] * ba + Z[0] * ca, T[1] + Y[1] * ba + Z[1] * ca]); }
});
return Q;
}
function l(O, P, Q) {
function R(U, V) { return (Array.isArray(U) ? U : []).map(function (W) { var X = d(W[0], NaN), Y = d(W[1], NaN); if (!isFinite(X) || !(Y > 0)) e(P + ", " + V + ": ponto sem medida ou com raio ≤ 0"); return [X, Y, d(W[2], 0)]; }); }
var S = R(O && O.fora, "fora"), T = R(O && O.dentro, "dentro"); if (S.length < 2 || T.length < 2) e(P + ": a perna precisa de 2 pontos por fora e 2 por dentro");
S.concat().forEach(function (U, V) { if (V && U[0] < S[V - 1][0] - 1e-9) e(P + ": o ponto " + (V + 1) + " de fora volta para trás"); });
if (!(T[0][1] < S[0][1])) e(P + ": sem parede no corpo (dentro " + T[0][1] + ", fora " + S[0][1] + ")");
return { F: S, D: T, corpoF: S[0], corpoD: T[0], P: k(S.concat(T.slice().reverse()), [3, 2, 1][Q]) };
}
function m(O, P, Q, R, S, T, U) {
var V, W = P.length, X = [], Y = null;
for (V = 0; V + 1 < W; V++) { var Z = [P[V + 1][0] - P[V][0], P[V + 1][1] - P[V][1]], _ = Math.sqrt(Z[0] * Z[0] + Z[1] * Z[1]); X.push(_ > 1e-9 ? [-Z[1] / _, Z[0] / _] : null); }
function $(fa, ga) { return U.map(function (ha) { var ia = Math.cos(ha), ja = Math.sin(ha), ka = [S[0] * ia + T[0] * ja, S[1] * ia + T[1] * ja, S[2] * ia + T[2] * ja]; return i(O, [Q[0] + R[0] * fa[0] + ka[0] * fa[1], Q[1] + R[1] * fa[0] + ka[1] * fa[1], Q[2] + R[2] * fa[0] + ka[2] * fa[1]], [R[0] * ga[0] + ka[0] * ga[1], R[1] * ga[0] + ka[1] * ga[1], R[2] * ga[0] + ka[2] * ga[1]]); }); }
for (V = 0; V + 1 < W; V++) {
var aa = X[V], ba = V ? X[V - 1] : null, ca = X[V + 1]; if (!aa) continue;
function junta(fa) { if (!fa || fa[0] * aa[0] + fa[1] * aa[1] < 0.8) return aa; var ga = [fa[0] + aa[0], fa[1] + aa[1]], ha = Math.sqrt(ga[0] * ga[0] + ga[1] * ga[1]); return [ga[0] / ha, ga[1] / ha]; }
var da = $(P[V], junta(ba)), ea = $(P[V + 1], junta(ca)); j(O, da, ea, true);
}
}
function n(O, P, Q, R) {
var S = P * Math.sin(R), T = Math.sqrt(Math.max(0, O * O - S * S)), U = Math.sin(Q), V = Math.cos(Q), W = (T - P * Math.cos(R) * V) / U;
return { t: W, p: [T, W * V - P * Math.cos(R) * U, S] };
}
function o(O, P, Q, R, S, T, U, V, W, X, Y) {
var Z = b / V, _, $, aa = Math.asin(Math.min(1, (Q + S) / (P + S))), ba = X ? X.k : Y ? Math.ceil((aa + 0.02) / Z) : Math.min(V / 2 - 1, Math.ceil((aa * 1.12 + 0.12) / Z)), ca = X && X.fis, da = ba * Z, ea = n(P + S, Q + S, R, 0), fa = n(P + S, Q + S, R, Math.PI), ga = ea.p[1], ha = fa.p[1];
if (!(ga > T + 1e-4 && ha < U - 1e-4)) e("o ramal não cabe no corpo: o encontro vai de " + Math.round(ga * 1e4) / 10 + " a " + Math.round(ha * 1e4) / 10 + " mm e o trecho reto de " + Math.round(T * 1e4) / 10 + " a " + Math.round(U * 1e4) / 10);
var ia = X ? X.ny : Y ? Y.ny : O.linhas ? O.linhas : 2 * Math.max(2, Math.min(6, Math.round((U - T) / (P * Z) / 2.8))), ja = [];
var ka = n(P + S, Q + S, R, Math.PI / 2).p[1]; function la(va) {
if (Y && Y.pe && 2 * va < ia && va) { var wa = Y.pe[0], xa = Math.min(4, ia / 2 - 2), ya = T + F + Y.pe[1] / 2; return va <= xa ? ya + (wa - Y.pe[1] / 2) * (1 - Math.cos(b / 4 * (va - 0.5) / (xa - 0.5))) : ya + wa - Y.pe[1] / 2 + (ka - ya - wa + Y.pe[1] / 2) * (va - xa) / (ia / 2 - xa); }
var za = 2 * va / ia; return za < 1 ? T + (ka - T) * za : ka + (U - ka) * (za - 1); }
for (_ = 0; _ <= ba; _++) ja.push([_ * Z, T, -1]); for ($ = 1; $ < ia; $++) ja.push([da, la($), 2 * $ / ia - 1]); for (_ = ba; _ >= -ba; _--) ja.push([_ * Z, U, 1]); for ($ = ia - 1; $ > 0; $--) ja.push([-da, la($), 2 * $ / ia - 1]); for (_ = -ba; _ < 0; _++) ja.push([_ * Z, T, -1]);
if (!ca && Y) ca = ja.map(function (va, wa) { return b * wa / ja.length; });
if (!ca) { var ma = aa * P, na = (ha - ga) / (U - T); ca = ja.map(function (va) { var wa = Math.atan2(va[0] * P / ma, -va[2] / na); return wa < -1e-9 ? wa + b : Math.max(0, wa); }); }
var oa = ca.map(function (va) { var wa = n(P + S, Q + S, R, va); return { th: Math.atan2(wa.p[2], wa.p[0]), y: wa.p[1], c: wa }; }), pa = null, qa = Y ? Y.pe ? 6 : 2 : 4;
function ra(va, wa) { var xa = Math.cos(va), ya = Math.sin(va); return i(O, [P * xa, wa, P * ya], [xa * W, 0, ya * W]); }
for ($ = 0; $ <= qa; $++) { var sa = Math.pow($ / qa, 1.35), ta = ja.map(function (va, wa) { return ra(oa[wa].th + (va[0] - oa[wa].th) * sa, oa[wa].y + (va[1] - oa[wa].y) * sa); }); if (pa) j(O, pa, ta, true); pa = ta; }
if (Y) return { fis: ca, furo: oa, k: ba, ny: ia, B: ja, L: pa, linha: la };
pa = null; for (_ = ba; _ <= V - ba; _++) { var ua = []; for ($ = 0; $ <= ia; $++) ua.push(ra(_ * Z, la($))); if (pa) j(O, pa, ua, false); pa = ua; }
return { fis: ca, furo: oa, k: ba, ny: ia };
}
function p(O, P, Q, R, S, T) {
var U = 0, V = 0, W = P.length, X = Q.length, Y = O.v, Z = [];
function _(ea, fa) { return Math.hypot(Y[ea * 3] - Y[fa * 3], Y[ea * 3 + 1] - Y[fa * 3 + 1], Y[ea * 3 + 2] - Y[fa * 3 + 2]); }
while (U < W || V < X) { var $ = U < W ? R[(U + 1) % W] + (U + 1 >= W ? b : 0) : 1e9, aa = V < X ? S[(V + 1) % X] + (V + 1 >= X ? b : 0) : 1e9; if (O.curta && $ < 1e9 && aa < 1e9) { var ba = _(P[(U + 1) % W], Q[V % X]), ca = _(P[U % W], Q[(V + 1) % X]); $ = ba; aa = ca; } if ($ <= aa) { Z.push([P[U % W], P[(U + 1) % W], Q[V % X]]); U++; } else { Z.push([P[U % W], Q[(V + 1) % X], Q[V % X]]); V++; } }
var da = 0; Z.forEach(function (ea) { var fa = ea[0] * 3, ga = ea[1] * 3, ha = ea[2] * 3, ia = [Y[ga] - Y[fa], Y[ga + 1] - Y[fa + 1], Y[ga + 2] - Y[fa + 2]], ja = [Y[ha] - Y[fa], Y[ha + 1] - Y[fa + 1], Y[ha + 2] - Y[fa + 2]], ka = (ia[1] * ja[2] - ia[2] * ja[1]) * T[0] + (ia[2] * ja[0] - ia[0] * ja[2]) * T[1] + (ia[0] * ja[1] - ia[1] * ja[0]) * T[2]; da += ka; }); Z.forEach(function (ea) { if (da < 0) O.f.push(ea[0], ea[2], ea[1]); else O.f.push(ea[0], ea[1], ea[2]); });
}
function q(O, P, Q, R, S, T, U) {
var V = k(P.F, U), W = k(P.D.slice().reverse(), U), X = [0, 0, 1], Y = V[V.length - 1], Z = W[0], _, $;
m(O, V, [0, 0, 0], Q, R, X, S); m(O, W, [0, 0, 0], Q, R, X, T);
function aa(ba, ca) { return ca.map(function (da) { var ea = Math.cos(da) * ba[1], fa = Math.sin(da) * ba[1]; return i(O, [Q[0] * ba[0] + R[0] * ea, Q[1] * ba[0] + R[1] * ea, fa], Q); }); }
if (Math.abs(Y[0] - Z[0]) > 1e-7) e("a boca precisa de fora e dentro na mesma distância"); _ = aa(Y, S); $ = aa(Z, T); p(O, _, $, S, T, Q);
}
function r(O, P, Q) {
[1, -1].forEach(function (R) { var S = null; P.forEach(function (T) { var U = Q(T).map(function (V) { return i(O, [V.p[0], V.p[1], V.p[2] * R], [V.n[0], V.n[1], V.n[2] * R]); }); if (S) j(O, S, U, false); S = U; }); });
}
function s(O, P, Q) { var R = [], S; for (S = 0; S <= Q; S++) R.push(O + (P - O) * S / Q); return R; }
function t(O) { var P = O.slice(), Q; for (Q = O.length - 2; Q > 0; Q--) P.push(b - O[Q]); return P; }
function u(O, P, Q, R, S, T, U, V, W) {
var X = Math.acos(R[0] * S[0] + R[1] * S[1]), Y = 1 / Math.tan(X / 2);
function Z(aa, ba) {
var ca = Q(aa), da = V(aa), ea = da * Y; if (ba <= 0) return [ca.p[0] + R[0] * (T - ca.a), ca.p[1] + R[1] * (T - ca.a), ca.z]; if (ba >= W + 2) return [ca.p[0] + S[0] * (U - ca.c), ca.p[1] + S[1] * (U - ca.c), ca.z];
var fa = [ca.p[0] + R[0] * ea, ca.p[1] + R[1] * ea], ga = [ca.p[0] + S[0] * ea, ca.p[1] + S[1] * ea], ha = (ba - 1) / W, ia = Math.PI - X, ja = f([R[0] + S[0], R[1] + S[1], 0]), ka = Math.sqrt(ea * ea + da * da), la = [ca.p[0] + ja[0] * ka, ca.p[1] + ja[1] * ka], ma = [fa[0] - la[0], fa[1] - la[1]], na = [ga[0] - la[0], ga[1] - la[1]], oa = Math.sin(ia);
if (da < 1e-9) return [ca.p[0], ca.p[1], ca.z]; var pa = Math.sin((1 - ha) * ia) / oa, qa = Math.sin(ha * ia) / oa; return [la[0] + ma[0] * pa + na[0] * qa, la[1] + ma[1] * pa + na[1] * qa, ca.z];
}
var _ = [-S[0] + R[0] * (R[0] * S[0] + R[1] * S[1]), -S[1] + R[1] * (R[0] * S[0] + R[1] * S[1])], $ = [-R[0] + S[0] * (R[0] * S[0] + R[1] * S[1]), -R[1] + S[1] * (R[0] * S[0] + R[1] * S[1])]; _ = f([_[0], _[1], 0]); $ = f([$[0], $[1], 0]);
r(O, P, function (aa) {
var ba = Q(aa), ca = [], da; for (da = 0; da <= W + 2; da++) { var ea = Math.max(0, Math.min(1, (da - 1) / W)), fa = Math.PI - X, ga = Math.sin(fa), ha = Math.sin((1 - ea) * fa) / ga, ia = Math.sin(ea * fa) / ga, ja = [-(_[0] * ha + $[0] * ia), -(_[1] * ha + $[1] * ia)], ka = ba.qa / ba.RA * (1 - ea) + ba.qc / ba.RC * ea, la = ba.z / ba.RA * (1 - ea) + ba.z / ba.RC * ea; ca.push({ p: Z(aa, da), n: f([ja[0] * ka, ja[1] * ka, la]) }); }
return ca;
});
}
function v(O, P, Q, R, S, T, U, V, W) {
var X = Q.F[0][1], Y = R.F[0][1], Z = Math.tan(S / 2), _ = X * X - Y * Y, $ = d(P.fundo, 0), aa = d(P.canto, 0), ba = Q.F[0][0], ca = R.F[0][0];
if (Math.abs(X - Y) < 1e-7) _ = 0; else if (_ < 0) e("encontro: a perna a é a da bolsa maior"); else if (Math.abs(S - Math.PI / 2) > 1e-6) e("encontro: joelho com bolsas diferentes só a 90°");
var da = d(P.fundoB, 0), ea = da > 0 ? da : Math.sqrt(Math.max(0, $ * $ - _)), fa = d(P.degrau, 0), ga = fa / Z, ha = Math.sqrt(_ + ga * ga), ia = ha * Z;
if (!($ > 0 && $ < X) || !(ea < Y) || !(ha < $ * 0.985) || !(ga > 0.05 * Y && ga < ea * 0.97)) e("encontro: o degrau tem de cair na frente da peça (até " + Math.round(ea * 0.97 * Z * 1e4) / 10 + " mm) e o fundo ser menor que a bolsa"); if (ba < (Y + aa) * Z - 1e-7 || ca < (X + aa) * Z - 1e-7) e("encontro: a perna começa dentro do canto (mais de " + Math.round((X + aa) * Z * 1e4) / 10 + " mm)");
var ja = Math.max(Math.sqrt($ * $ - ha * ha), Math.sqrt(ea * ea - ga * ga)), ka = W / 2, la = Math.acos(ga / Y), ma = Math.max(3, Math.round(ka * la / Math.PI)), na = ka - ma, oa = s(0, la, ma), pa = [12, 7, 3][V], qa = 0.45 * (X - $), ra = [0, -1], sa = [T[0], T[1]];
function ta(xa) { var ya = Y * Math.cos(xa); return Math.sqrt(_ + ya * ya); }
var ua = [{ o: [[0, -1, 0], [1, 0, 0], ba], R: X, rc: $, c: ha, f: fa }, { o: [T, U, ca], R: Y, rc: ea, c: ga, f: ia }];
ua.forEach(function (xa) { xa.U = s(Math.acos(xa.c / xa.R), Math.PI, na); xa.g2 = Math.acos(xa.c / xa.rc); });
var va = t(oa.map(function (xa) { return Math.acos(Math.min(1, ta(xa) / X)); }).concat(ua[0].U.slice(1))), wa = t(oa.concat(ua[1].U.slice(1)));
u(O, oa, function (xa) { var ya = Y * Math.cos(xa), za = ta(xa); return { p: [za, -ya * Z], a: ya * Z, c: za * Z, z: Y * Math.sin(xa), qa: za, qc: ya, RA: X, RC: Y }; }, ra, sa, ba, ca, function (xa) { var ya = 1 - xa / la; return aa * Math.min(1, ya * (2 - ya) * 1.15); }, pa);
ua.forEach(function (xa) {
var ya = xa.o;
var za = da > 0 ? Math.min(0.45 * (xa.R - xa.rc), 0.06 * xa.R) : qa; function Aa(Ca) { return Math.min(za, Math.max(0, (xa.c - Ca) * Z * 0.5)); }
function Ba(Ca, Da, Ea, Fa) { return { p: [ya[0][0] * Ca + ya[1][0] * Da, ya[0][1] * Ca + ya[1][1] * Da, Ea], n: Fa }; }
r(O, xa.U, function (Ca) { var Da = xa.R * Math.cos(Ca), Ea = xa.R * Math.sin(Ca), Fa = [ya[1][0] * Math.cos(Ca), ya[1][1] * Math.cos(Ca), Math.sin(Ca)]; return [Ba(ya[2], Da, Ea, Fa), Ba(xa.f + Aa(Da), Da, Ea, Fa)]; });
r(O, xa.U.map(function (Ca, Da) { return [Ca, xa.g2 + (Math.PI - xa.g2) * Da / na]; }), function (Ca) { var Da = Ca[0], Ea = Ca[1], Fa = xa.R * Math.cos(Da), Ga = f([ya[1][0] * Math.cos(Da) - ya[0][0] * 0.55, ya[1][1] * Math.cos(Da) - ya[0][1] * 0.55, Math.sin(Da)]); return [Ba(xa.f + Aa(Fa), Fa, xa.R * Math.sin(Da), Ga), Ba(xa.f, xa.rc * Math.cos(Ea), da > 0 && Ea === xa.g2 ? ja : xa.rc * Math.sin(Ea), Ga)]; });
});
r(O, s(0, 1, na), function (xa) {
var ya = ua[0].g2 + (Math.PI - ua[0].g2) * xa, za = ua[1].g2 + (Math.PI - ua[1].g2) * xa, Aa = $ * Math.cos(ya), Ba = ea * Math.cos(za), Ca = [], Da;
for (Da = 0; Da <= pa; Da++) { var Ea = Da / pa, Fa = S * Ea, Ga = (ha - Aa) * (1 - Ea) + (ga - Ba) * Ea, Ha = ya + (za - ya) * Ea; Ca.push({ p: [ha - Ga * Math.cos(Fa), -fa + Ga * Math.sin(Fa), da > 0 && !xa ? ja : $ * Math.sin(ya) * (1 - Ea) + ea * Math.sin(za) * Ea], n: [Math.cos(Fa) * Math.cos(Ha), -Math.sin(Fa) * Math.cos(Ha), Math.sin(Ha)] }); } return Ca;
});
return [va, wa];
}
function w(O, P, Q, R, S, T, U, V, W, X, Y, Z) {
var _, $ = Math.tan(S / 2), aa = d(P.vinco, 0), ba = W / 2, ca = Math.max(3, Math.round(S / (Math.PI / 2) * Math.min([14, 8, 4][V], W / 3))), da;
if (Math.abs(R.F[0][1] - Q.F[0][1]) > 1e-7 || Math.abs(R.corpoD[1] - Q.corpoD[1]) > 1e-7) e("vinco: as duas pernas têm de sair com o mesmo raio, por fora e por dentro");
function ea(ha, ia, ja, ka) {
var la = (X + ha) / (ha + aa), ma = Math.acos(aa / ha), na = Math.max(3, Math.round(ba * ma / Math.PI)), oa = ba - na, pa = s(0, ma, na), qa = s(ma, Math.PI, oa), ra = Math.max((ha + ka) * $, X * $);
if (!(aa >= 0 && aa < ha * 0.9)) e("vinco: tem de cair entre o eixo e o lado de dentro"); if ((1 - la) * Math.sqrt(1 + $ * $) + la < 0.1) e("vinco: a curva é longa demais para ter quina do lado de dentro"); if (Math.min(ia, ja) < ra - 1e-7) e("vinco: a perna começa dentro da dobra (mais de " + Math.round(ra * 1e4) / 10 + " mm)");
u(O, pa, function (sa) { var ta = ha * Math.cos(sa); return { p: [ta, -ta * $], a: ta * $, c: ta * $, z: ha * Math.sin(sa), qa: ta, qc: ta, RA: ha, RC: ha }; }, [0, -1], [T[0], T[1]], ia, ja, function (sa) { var ta = 1 - sa / ma; return ka * Math.min(1, ta * (2 - ta) * 1.15); }, [3, 2, 1][V]);
r(O, qa, function (sa) {
var ta = Math.cos(sa), ua = Math.sin(sa), va = ha * ta, wa = ha * ua, xa = la * (aa - va), ya = (va + xa) * $, za = [{ p: [va, -ia, wa], n: [ta, 0, ua] }], Aa;
for (Aa = 0; Aa <= ca; Aa++) { var Ba = S * Aa / ca, Ca = (1 - la) * (Math.cos(Ba) + $ * Math.sin(Ba)) + la; za.push({ p: [va + xa - xa * Math.cos(Ba), -ya + xa * Math.sin(Ba), wa], n: f([Math.cos(Ba) * ta / Ca, -Math.sin(Ba) * ta / Ca, ua]) }); }
za.push({ p: [T[0] * ja + U[0] * va, T[1] * ja + U[1] * va, wa], n: [U[0] * ta, U[1] * ta, ua] }); return za;
});
return t(pa.concat(qa.slice(1)));
}
da = ea(Q.F[0][1], Q.F[0][0], R.F[0][0], d(P.canto, 0.0003)); if (Y) _ = z(O, 0, Y.corpoF[1] + Z);
var fa = O.f.length; O.avesso = true; var ga = ea(Q.corpoD[1], Q.corpoD[0], R.corpoD[0], 0); delete O.avesso; if (Y) A(O, Y, _, z(O, fa, Y.corpoD[1]), Z, V, [3, 2, 1][V]); return [da, da, ga];
}
function x(O, P, Q, R, S) {
var T = P.aperto, U = Q[0], V = Q[1] - 1, W = Math.sqrt(U * U + V * V), X = d(T[0], 0), Y = d(T[1], 0), Z = d(T[2], 0), _, $ = {}, aa = {}, ba = {}; if (!(X > 0 && X < R && Y > 0 && Z > Y)) e("aperto: [fundo, meia largura do fundo, meia largura da borda], com o fundo mais perto do eixo que o corpo");
function ca(na) { return Math.round(O.v[na * 3] * 1e7) + "," + Math.round(O.v[na * 3 + 1] * 1e7) + "," + Math.round(O.v[na * 3 + 2] * 1e7); }
for (_ = 0; _ < O.v.length / 3; _++) { var da = Math.abs((O.v[_ * 3] * V - O.v[_ * 3 + 1] * U) / W), ea = O.v[_ * 3 + 2], fa = X + (R - X) * Math.pow(Math.max(0, (da - Y) / (Z - Y)), 1.5) - (O.n[_ * 3 + 2] * ea < 0 ? S : 0); if (da < Z && Math.abs(ea) > fa) { O.v[_ * 3 + 2] = ea < 0 ? -fa : fa; $[_] = 1; } }
for (_ = 0; _ < O.f.length; _ += 3) {
var ga = [O.f[_], O.f[_ + 1], O.f[_ + 2]], ha = ga.map(function (na) { return O.v.slice(na * 3, na * 3 + 3); }), ia = [0, 1, 2].map(function (na) { return ha[1][na] - ha[0][na]; }), ja = [0, 1, 2].map(function (na) { return ha[2][na] - ha[0][na]; }), ka = [ia[1] * ja[2] - ia[2] * ja[1], ia[2] * ja[0] - ia[0] * ja[2], ia[0] * ja[1] - ia[1] * ja[0]];
ga.forEach(function (na) { var oa = ca(na), pa = aa[oa] = aa[oa] || [0, 0, 0]; pa[0] += ka[0]; pa[1] += ka[1]; pa[2] += ka[2]; }); if ($[ga[0]] || $[ga[1]] || $[ga[2]]) ga.forEach(function (na) { ba[na] = 1; });
}
for (_ in ba) { var la = aa[ca(+_)], ma = Math.sqrt(la[0] * la[0] + la[1] * la[1] + la[2] * la[2]); if (ma > 0) { O.n[_ * 3] = la[0] / ma; O.n[_ * 3 + 1] = la[1] / ma; O.n[_ * 3 + 2] = la[2] / ma; } }
}
function y(O, P, Q, R, S, T, U, V) {
if (Math.abs(S - Math.PI / 2) > 1e-6) e("aperto: só no joelho de 90°"); if (Math.abs(R.F[0][1] - Q.F[0][1]) > 1e-7 || Math.abs(R.corpoD[1] - Q.corpoD[1]) > 1e-7) e("vinco: as duas pernas têm de sair com o mesmo raio, por fora e por dentro");
var W = d(P.aperto[1], 0), X = d(P.aperto[2], 0), Y = d(P.vinco, 0), Z = s(0, Math.PI, U / 2), _ = Math.SQRT1_2, $ = function (da) { return [[0, 0.5, 1, 1.25, 1.5, 1.75, 2], [0, 1, 1.4, 2], [0, 1, 2]][da].map(function (ea) { return ea <= 1 ? W * ea : W + (X - W) * (ea - 1); }); };
function aa(da, ea, fa) {
var ga = (V + da) / (da + Y), ha = ga * (da + Y) * _, ia = $(Math.max(T, O.avesso || U < 30 ? 1 : 0)), ja; if (Math.min(ea, fa) < da) e("vinco: a perna começa dentro da dobra (mais de " + Math.round(da * 1e4) / 10 + " mm)");
s(X, Math.max(ha, X * 1.02), [3, 2, 1][T]).slice(1).forEach(function (na) { ia.push(na); });
ja = Math.acos(Y / da); var ka = Z.slice(), la = 1; ka.forEach(function (na, oa) { if (oa && oa < ka.length - 1 && Math.abs(na - ja) < Math.abs(ka[la] - ja)) la = oa; }); ka[la] = ja;
function ma(na, oa, pa) {
var qa = Math.cos(na), ra = Math.sin(na), sa = da * qa, ta = sa < Y ? ga * (Y - sa) : 0, ua = oa * Math.SQRT2, va, wa, xa = da * ra;
if (ta > 1e-9 && Math.abs(oa) < ta * _) { var ya = Math.PI / 4 + Math.asin(oa / ta), za = (1 - ga) * (Math.cos(ya) + Math.sin(ya)) + ga; return { p: [sa + ta - ta * Math.cos(ya), -(sa + ta) + ta * Math.sin(ya), xa], n: f([Math.cos(ya) * qa / za, -Math.sin(ya) * qa / za, ra]) }; }
if (oa < 0 || oa === 0 && pa < 0) { va = Math.max(-ea, ua - sa); return { p: [sa, va, xa], n: [qa, 0, ra] }; }
wa = Math.min(fa, ua + sa); return { p: [wa, -sa, xa], n: [0, -qa, ra] };
}
r(O, ka, function (na) { var oa = [{ p: [da * Math.cos(na), -ea, da * Math.sin(na)], n: [Math.cos(na), 0, Math.sin(na)] }], pa; for (pa = ia.length - 1; pa >= 0; pa--) oa.push(ma(na, -ia[pa], -1)); for (pa = 0; pa < ia.length; pa++) oa.push(ma(na, ia[pa], 1)); oa.push({ p: [fa, -da * Math.cos(na), da * Math.sin(na)], n: [0, -Math.cos(na), Math.sin(na)] }); return oa; });
return t(ka);
}
var ba = aa(Q.F[0][1], Q.F[0][0], R.F[0][0]); O.avesso = true; var ca = aa(Q.corpoD[1], Q.corpoD[0], R.corpoD[0]); delete O.avesso; return [ba, ba, ca];
}
function z(O, P, Q) {
var R = O.f.splice(P), S = O.v, T = O.n, U = {}, V = [], W = {}, X;
function Y(va) { return S[va * 3] * S[va * 3] + S[va * 3 + 2] * S[va * 3 + 2]; } function Z(va) { return S[va * 3 + 1] > 0 && Y(va) < Q * Q; }
function _(va, wa) { for (var xa = 0; xa < 3; xa++) { var ya = S[va * 3 + xa] - S[wa * 3 + xa]; if (Math.abs(ya) > 1e-12) return ya < 0; } return true; }
function $(va, wa) {
if (!_(va, wa)) { var xa = va; va = wa; wa = xa; } var ya = va + "," + wa; if (U[ya] != null) return U[ya];
var za = S[va * 3], Aa = S[va * 3 + 2], Ba = S[wa * 3] - za, Ca = S[wa * 3 + 2] - Aa, Da = Ba * Ba + Ca * Ca, Ea = za * Ba + Aa * Ca, Fa = za * za + Aa * Aa - Q * Q, Ga = Math.sqrt(Math.max(0, Ea * Ea - Da * Fa)), Ha = (-Ea + Ga) / Da; if (!(Ha >= 0 && Ha <= 1)) Ha = (-Ea - Ga) / Da; Ha = Math.max(0, Math.min(1, Ha));
function Ia(Ka) { return g(Ka.slice(va * 3, va * 3 + 3), Ka.slice(wa * 3, wa * 3 + 3), Ha); } var Ja = Ia(T); Ja = f(Ja); S.push.apply(S, Ia(S)); T.push(Ja[0], Ja[1], Ja[2]); return U[ya] = S.length / 3 - 1;
}
for (X = 0; X < R.length; X += 3) {
var aa = [R[X], R[X + 1], R[X + 2]], ba = aa.map(Z), ca = (ba[0] ? 1 : 0) + (ba[1] ? 1 : 0) + (ba[2] ? 1 : 0), da, ea, fa, ga, ha, ia; if (ca === 3) continue; if (!ca) { O.f.push(aa[0], aa[1], aa[2]); continue; }
da = ca === 1 ? ba.indexOf(true) : ba.indexOf(false); ea = aa[da]; fa = aa[(da + 1) % 3]; ga = aa[(da + 2) % 3]; ha = $(ea, fa); ia = $(ea, ga); if (ca === 1) O.f.push(ha, fa, ga, ha, ga, ia); else O.f.push(ea, ha, ia); V.push(ha, ia);
}
function ja(va) { return Math.round(S[va * 3] * 1e7) + "," + Math.round(S[va * 3 + 1] * 1e7) + "," + Math.round(S[va * 3 + 2] * 1e7); }
for (X = 0; X < V.length; X += 2) { var ka = ja(V[X]), la = ja(V[X + 1]); if (ka === la) continue; [[ka, la, V[X]], [la, ka, V[X + 1]]].forEach(function (va) { var wa = W[va[0]] = W[va[0]] || { j: va[2], viz: [] }; wa.viz.push(va[1]); }); }
var ma = Object.keys(W)[0], na = ma, oa = null, pa = [], qa = 0; if (!ma) e("visita: o tubo não corta as costas do joelho");
do { var ra = W[na], sa = ra.j, ta = Math.atan2(S[sa * 3 + 2], S[sa * 3]), ua; if (ra.viz.length !== 2) e("visita: a borda do corte não fecha"); pa.push({ g: ta, p: S.slice(sa * 3, sa * 3 + 3), n: T.slice(sa * 3, sa * 3 + 3) }); ua = ra.viz[0] === oa ? ra.viz[1] : ra.viz[0]; oa = na; na = ua; } while (na !== ma && pa.length < 5000);
pa.forEach(function (va, wa) { var xa = pa[(wa + 1) % pa.length].g - va.g; qa += xa > Math.PI ? xa - b : xa < -Math.PI ? xa + b : xa; }); if (qa < 0) pa.reverse(); if (Math.abs(Math.abs(qa) - b) > 1e-3) e("visita: a borda do corte não dá uma volta só");
X = pa.reduce(function (va, wa, xa) { var ya = wa.g < -1e-9 ? wa.g + b : Math.max(0, wa.g); return ya < va[0] ? [ya, xa] : va; }, [99, 0])[1]; pa = pa.slice(X).concat(pa.slice(0, X)); pa.forEach(function (va) { if (va.g < -1e-9) va.g += b; else va.g = Math.max(0, va.g); }); return pa;
}
function A(O, P, Q, R, S, T, U) {
var V = Q.map(function (ea) { return ea.g; }), W = R.map(function (ea) { return ea.g; }), X = P.corpoF[1], Y = P.corpoD[1], Z = [4, 2, 1][T], _ = null, $, aa;
for ($ = 0; $ <= Z; $++) {
var ba = $ / Z, ca = Q.map(function (ea) { var fa = [Math.cos(ea.g), Math.sin(ea.g)], ga = ea.n[0] * fa[0] + ea.n[2] * fa[1], ha = ea.p[1] + S * ga / Math.max(0.35, Math.abs(ea.n[1])), ia = ha + S, ja = X + S * (1 - ba) * (1 - ba), ka = ea.p[1] * (1 - ba) * (1 - ba) + ha * 2 * ba * (1 - ba) + ia * ba * ba; if (!ba) return i(O, ea.p, ea.n); return i(O, [fa[0] * ja, ka, fa[1] * ja], f(g(ea.n, [fa[0], 0, fa[1]], ba))); });
if (_) j(O, _, ca, true); _ = ca;
}
aa = _.map(function (ea) { return O.v[ea * 3 + 1]; });
function da(ea, fa, ga, ha, ia) { if (Math.max.apply(null, fa) > ha + 1e-7) e("visita: o tubo começa dentro das costas do joelho (mais de " + Math.round(Math.max.apply(null, fa) * 1e4) / 10 + " mm)"); var ja = null; [0, 1].forEach(function (ka) { var la = ea.map(function (ma, na) { var oa = Math.cos(ma), pa = Math.sin(ma); return i(O, [oa * ga, fa[na] + (ha - fa[na]) * ka, pa * ga], [oa * ia, 0, pa * ia]); }); if (ja) j(O, ja, la, true); ja = la; }); }
da(V, aa, X, P.corpoF[0], 1); da(W, R.map(function (ea) { return ea.p[1]; }), Y, P.corpoD[0], -1); O.curta = true; q(O, P, [0, 1, 0], [1, 0, 0], V, W, U); delete O.curta;
}
function B(O, P, Q, R, S, T, U, V) {
var W = Math.sin(S), X = Math.cos(S), Y = [[0, -1], [W, X], [0, 1], [-W, X]], Z = [5, 3, 1][T], _ = s(0, b / 4, U / 4);
function $(aa, ba, ca) {
[[0, 1, Math.PI - S], [1, 2, S], [2, 3, S], [3, 0, Math.PI - S]].forEach(function (da) {
var ea = 1 / Math.tan(da[2] / 2), fa = Y[da[0]], ga = Y[da[1]], ha = f([fa[0] + ga[0], fa[1] + ga[1], 0]), ia = ba[da[0]], ja = ba[da[1]], ka = 1 / Math.sin(da[2] / 2); if (Math.min(ia, ja) < (aa + ca) * ea - 1e-7) e("junção dupla: a perna começa dentro do encontro (mais de " + Math.round((aa + ca) * ea * 1e4) / 10 + " mm)");
var la = da[2] > b / 4 ? Math.min(ca * 3, Math.min(ia, ja) / ea - aa) : ca;
u(O, _, function (ma) { var na = aa * Math.cos(ma); return { p: [ha[0] * na * ka, ha[1] * na * ka], a: na * ea, c: na * ea, z: aa * Math.sin(ma), qa: na, qc: na, RA: aa, RC: aa }; }, fa, ga, ia, ja, function (ma) { var na = 1 - ma / (b / 4); return la * Math.min(1, na * (2 - na) * 1.15); }, ca > 0 ? Z : 1);
});
}
$(P.corpoF[1], [P.corpoF[0], R.corpoF[0], Q.corpoF[0], R.corpoF[0]], V); O.avesso = true; $(P.corpoD[1], [P.corpoD[0], R.corpoD[0], Q.corpoD[0], R.corpoD[0]], 0); delete O.avesso;
}
function C(O, P, Q, R, S, T, U, V) {
var W = Q.F[0][1], X = R.F[0][1], Y = d(P.degrau, 0), Z = d(P.fundo, 0), _ = d(P.canto, 0), $ = W * W - X * X, aa = Math.sqrt(Math.max(0, Z * Z - $)), ba = Math.sqrt($ + Y * Y); if (!($ > -1e-9)) e("ramal maior que a linha"); $ = Math.max(0, $);
if (!(Z > 0 && Z < W) || !(Y > 0.1 * X && Y < aa * 0.97)) e("encontro: o degrau tem de cair na frente da peça (até " + Math.round(aa * 0.97 * 1e4) / 10 + " mm) e o fundo ser menor que a bolsa"); if (U < X + _ - 1e-7 || V < W + _ - 1e-7) e("encontro: a perna começa dentro do canto");
var ca = Math.acos(Y / X), da = T / 2, ea = Math.round(da / 2), fa = Math.max(3, Math.round(ea * ca / (Math.PI / 2))), ga = Math.max(3, ea - fa), ha = Math.max(5, da - ga - fa), ia = [9, 5, 3][S], ja = 0.45 * (W - Z), ka = s(0, ca, fa), la = s(Y, 0, ga), ma = Math.sqrt($), na = Math.acos(ma / W), oa = Math.sqrt($), pa = Math.acos(oa / Z), qa;
function ra(xa) { return Math.sqrt($ + xa * xa); }
var sa = t(ka.map(function (xa) { return Math.acos(Math.min(1, ra(X * Math.cos(xa)) / W)); }).concat(la.slice(1).map(function (xa) { return Math.acos(ra(xa) / W); })).concat(s(na, Math.PI, ha).slice(1))), ta = ka.concat(la.slice(1).map(function (xa) { return Math.acos(xa / X); })), ua = t(ta.concat(ta.slice(0, -1).reverse().map(function (xa) { return Math.PI - xa; })));
function va(xa) { return Math.min(ja, Math.max(0, xa * 0.5)); }
[-1, 1].forEach(function (xa) {
u(O, ka, function (Aa) { var Ba = X * Math.cos(Aa), Ca = ra(Ba); return { p: [Ca, xa * Ba], a: Ba, c: Ca, z: X * Math.sin(Aa), qa: Ca, qc: Ba, RA: W, RC: X }; }, [0, xa], [1, 0], U, V, function (Aa) { var Ba = 1 - Aa / ca; return _ * Math.min(1, Ba * (2 - Ba) * 1.15); }, ia);
var ya = la.map(function (Aa) { return { q: ra(Aa), y: Aa }; }).concat(s(na, Math.PI, ha).slice(1).map(function (Aa, Ba) { return { q: W * Math.cos(Aa), g: pa + (Math.PI - pa) * (Ba + 1) / ha }; }));
function za(Aa) { return Math.sqrt(Math.max(0, W * W - Aa.q * Aa.q)); }
r(O, ya, function (Aa) { var Ba = za(Aa), Ca = [Aa.q / W, 0, Ba / W]; return [{ p: [Aa.q, xa * U, Ba], n: Ca }, { p: [Aa.q, xa * (Y + va(ba - Aa.q)), Ba], n: Ca }]; });
r(O, ya, function (Aa) { var Ba = za(Aa), Ca = f([Aa.q / W, -xa * 0.55, Ba / W]), Da = Aa.g == null ? Aa.q : Z * Math.cos(Aa.g); return [{ p: [Aa.q, xa * (Y + va(ba - Aa.q)), Ba], n: Ca }, { p: [Da, xa * Y, Math.sqrt(Math.max(0, Z * Z - Da * Da))], n: Ca }]; });
});
var wa = la.concat(la.slice(0, -1).reverse().map(function (xa) { return -xa; }));
r(O, wa, function (xa) { var ya = Math.sqrt(Math.max(0, X * X - xa * xa)), za = [0, xa / X, ya / X]; return [{ p: [V, xa, ya], n: za }, { p: [ba + va(Y - Math.abs(xa)), xa, ya], n: za }]; });
r(O, wa, function (xa) { var ya = Math.sqrt(Math.max(0, X * X - xa * xa)), za = f([-0.55, xa / X, ya / X]); return [{ p: [ba + va(Y - Math.abs(xa)), xa, ya], n: za }, { p: [ba, xa, Math.sqrt(Math.max(0, aa * aa - xa * xa))], n: za }]; });
r(O, wa, function (xa) {
var ya = [], za = Math.abs(xa); la.forEach(function (Aa) { var Ba = ra(Aa), Ca = Math.max(-1, Math.min(1, (Aa - za) / (Y * 0.34))), Da = Math.sqrt(Math.max(0, Z * Z - Ba * Ba)), Ea = Math.sqrt(Math.max(0, aa * aa - xa * xa)), Fa = (Ca + 1) / 2, Ga = f([Ba / Z * (1 - Fa), xa / aa * Fa, Da / Z * (1 - Fa) + Ea / aa * Fa]); ya.push({ p: [Ba, xa, Math.max(Da, Ea)], n: Ga }); });
s(pa, Math.PI, ha).slice(1).forEach(function (Aa) { ya.push({ p: [Z * Math.cos(Aa), xa, Z * Math.sin(Aa)], n: [Math.cos(Aa), 0, Math.sin(Aa)] }); }); return ya;
});
return { A: sa, C: ua };
}
function D(O, P, Q, R, S, T, U, V) {
var W = Q.F[0][1], X = R.F[0][1], Y = d(P.degrau, 0), Z = d(P.fundo, 0), _ = d(P.canto, 0), $ = d(P.costas, 0), aa = X * X - W * W, ba = Math.sqrt(aa + $ * $), ca = [9, 5, 3][S], da = 0.45 * (W - Z), ea = T / 2, fa;
if (!(Z > 0 && Z < W) || !(Y > 0.1 * W && Y < ba * 0.97)) e("encontro: o degrau tem de ficar atrás da boca larga (até " + Math.round(ba * 0.97 * 1e4) / 10 + " mm) e o fundo ser menor que a bolsa");
if (!($ >= 0 && $ < Z * 0.9)) e("encontro: as costas da boca larga caem fora do corpo"); if (U < X + _ - 1e-7 || V < W + _ - 1e-7) e("encontro: a perna começa dentro do canto");
da = Math.min(da, (ba - Y) * 0.45);
var ga = Math.acos(ba / X), ha = s(0, ga, Math.max(4, Math.round(ea * ga / Math.PI) + 1)), ia = Math.max(6, Math.round(ea * 0.55)), ja = Math.acos($ / W), ka = Math.acos($ / Z), la = [ba, Y + da, Y].concat(s(Y, 0, Math.max(3, Math.round(ea / 6))).slice(1)), ma = la.concat(la.slice(0, -1).reverse().map(function (va) { return -va; }));
function na(va) { return Math.sqrt(Math.max(0, va * va - aa)); }
var oa = s(ja, Math.PI, ia).map(function (va, wa) { return { x: W * Math.cos(va), c: ka + (Math.PI - ka) * wa / ia }; }), pa = t(ha.map(function (va) { return Math.acos(Math.min(1, na(X * Math.cos(va)) / W)); }).concat(s(ja, Math.PI, ia).slice(1))), qa = ha.concat(ma.slice(1, -1).map(function (va) { return Math.acos(va / X); })).concat(ha.slice().reverse().map(function (va) { return Math.PI - va; })), ra = t(qa);
[-1, 1].forEach(function (va) {
u(O, ha, function (wa) { var xa = X * Math.cos(wa), ya = na(xa); return { p: [ya, va * xa], a: xa, c: ya, z: X * Math.sin(wa), qa: ya, qc: xa, RA: W, RC: X }; }, [0, va], [1, 0], U, V, function (wa) { var xa = 1 - wa / ga; return _ * Math.min(1, xa * (2 - xa) * 1.15); }, ca);
r(O, oa, function (wa) { var xa = Math.sqrt(Math.max(0, W * W - wa.x * wa.x)), ya = [wa.x / W, 0, xa / W]; return [U, ba, Y + da].map(function (za) { return { p: [wa.x, va * za, xa], n: ya }; }); });
r(O, oa, function (wa) { var xa = Math.sqrt(Math.max(0, W * W - wa.x * wa.x)), ya = f([wa.x / W, -va * 0.55, xa / W]), za = Z * Math.cos(wa.c); return [{ p: [wa.x, va * (Y + da), xa], n: ya }, { p: [za, va * Y, Z * Math.sin(wa.c)], n: ya }]; });
});
var sa = ma.slice(2, -2); r(O, oa, function (va) { return sa.map(function (wa) { return { p: [Z * Math.cos(va.c), wa, Z * Math.sin(va.c)], n: [Math.cos(va.c), 0, Math.sin(va.c)] }; }); });
function ta(va) { return Math.min(da, (ba - Math.abs(va)) * 0.5); }
function ua(va) { return Math.sqrt(Math.max(0, X * X - va * va)); }
r(O, ma, function (va) { var wa = Math.abs(va), xa = wa > Y + 1e-9 ? Math.sqrt(W * W - $ * $) : Math.sqrt(Z * Z - $ * $); return [{ p: [$, va, ua(va) - ta(va)], n: [-1, 0, 0] }, { p: [$, va, Math.min(xa, ua(va) - ta(va))], n: [-1, 0, 0] }]; });
r(O, ma, function (va) { var wa = ua(va), xa = ta(va); return [{ p: [$ + xa, va, wa], n: [0, va / X, wa / X] }, { p: [$, va, wa - xa], n: f([-0.8, va / X, wa / X]) }]; });
r(O, ma, function (va) { var wa = ua(va), xa = [0, va / X, wa / X]; return [{ p: [V, va, wa], n: xa }, { p: [$ + ta(va), va, wa], n: xa }]; });
return { A: pa, C: ra };
}
function E(O, P) {
var Q = 4 * Math.max(P === 2 ? 3 : 4, Math.round(d(O.segmentos, 40) * [1, 0.6, 0.35][P] / 4)), R = [], S, T, U = h(), V = O.ramal ? Math.max(P, 1) : P, W = l(O.a, "perna a", V), X = l(O.b, "perna b", V), Y = d(O.angulo, 0) * c, Z = d(O.curva, 0), _ = d(O.curvaDentro, Z), $ = Y > 1e-6 ? Z * Math.tan(Y / 2) : 0, aa = Y > 1e-6 ? _ * Math.tan(Y / 2) : 0, ba = [0, 0, 1], ca = d(O.desvio, 0);
for (S = 0; S < Q; S++) R.push(b * S / Q);
if (Y > 1e-6) { if (!(Y < 2.7)) e("ângulo da conexão acima de 150°"); if (!(O.encontro && O.encontro.vinco != null) && !(Z > Math.max(W.corpoF[1], X.corpoF[1]))) e("raio da curva (" + Z + ") menor que o raio do corpo (" + W.corpoF[1] + "): a parede de dentro se dobraria"); if (O.encontro && O.encontro.vinco != null) { if (!(Z > 0)) e("vinco: o raio do eixo tem de ser maior que zero"); } else if (!(_ > Math.max(W.corpoD[1], X.corpoD[1])) || _ > Z + 1e-9) e("raio da curva por dentro (" + _ + ") fora do que cabe: maior que o raio do furo (" + W.corpoD[1] + ") e até o de fora (" + Z + ")"); }
if (!O.encontro && (W.corpoF[0] < $ - 1e-7 || X.corpoF[0] < $ - 1e-7) || W.corpoD[0] < aa - 1e-7 || X.corpoD[0] < aa - 1e-7) e("a perna começa dentro da curva (a curva ocupa " + $ + " de cada lado)");
var da = [Math.sin(Y), Math.cos(Y), 0], ea = [Math.cos(Y), -Math.sin(Y), 0];
var fa = O.encontro, ga = [3, 2, 1][V], ha = O.visita ? l(O.visita, "visita", V) : null; if (ha && !(fa && fa.vinco != null && !fa.aperto && $ && !O.ramal)) e("visita: só no joelho de ponta e bolsa (encontro com vinco)");
if (fa && !ca && $ && !O.ramal) { var ia = fa.vinco != null && fa.aperto ? y(U, fa, W, X, Y, P, Q, Z) : fa.vinco != null ? w(U, fa, W, X, Y, da, ea, P, Q, Z, ha, ha && Math.max(0.0002, d(O.visita.filete, 0.001))) : v(U, fa, W, X, Y, da, ea, P, Q); q(U, W, [0, -1, 0], [1, 0, 0], ia[0], ia[2] || R, ga); q(U, X, da, ea, ia[1], ia[2] || R, ga); if (!ia[2]) la(W.corpoD, X.corpoD, -1, _, aa); if (fa.vinco != null && fa.aperto) x(U, fa, da, W.F[0][1], W.F[0][1] - W.corpoD[1]); return U; }
if (fa && !(O.ramal && !$ && !ca && Math.abs(d(O.ramal.angulo, 90) - 90) < 1e-6)) e("encontro: só no joelho ou no tê de 90°");
if (O.ramal && O.ramal.duplo) {
var ja = l(O.ramal, "ramal", V), ka = d(O.ramal.angulo, 45) * c; if (fa || $ || ca) e("junção dupla: só na peça reta"); if (!(ka > 0.3 && ka < 1.6)) e("junção dupla: ângulo do ramal de 20° a 90°");
[X, ja].forEach(function (Ga) { if (Math.abs(Ga.corpoF[1] - W.corpoF[1]) > 1e-7 || Math.abs(Ga.corpoD[1] - W.corpoD[1]) > 1e-7) e("junção dupla: as quatro pernas têm de ter o mesmo diâmetro no corpo, por fora e por dentro"); });
B(U, W, X, ja, ka, P, Q, Math.max(0, d(O.ramal.filete, 0))); m(U, W.P, [0, 0, 0], [0, -1, 0], [1, 0, 0], ba, R); m(U, X.P, [0, 0, 0], [0, 1, 0], [1, 0, 0], ba, R);
[1, -1].forEach(function (Ga) { m(U, ja.P, [0, 0, 0], [Ga * Math.sin(ka), Math.cos(ka), 0], [Ga * Math.cos(ka), -Math.sin(ka), 0], ba, R); }); return U;
}
if (!fa) { m(U, W.P, [0, 0, 0], [0, -1, 0], [1, 0, 0], ba, R); m(U, X.P, [ca, 0, 0], da, ea, ba, R); }
function la(Ga, Ha, Ia, Ja, Ka) {
var La = Ka ? Math.max(3, Math.round(Y / (Math.PI / 2) * [14, 8, 4][P])) : 0, Ma = [[[0, -Ga[0], 0], 0, Ga[1]]], Na = null;
if (Ka) for (S = 0; S <= La; S++) { var Oa = Y * S / La; Ma.push([[Ja - Ja * Math.cos(Oa), -Ka + Ja * Math.sin(Oa), 0], Oa, Ga[1] + (Ha[1] - Ga[1]) * S / La]); }
Ma.push([[da[0] * Ha[0], da[1] * Ha[0], 0], Y, Ha[1]]);
Ma.forEach(function (Pa, Qa) { if (Qa && !Ka && Math.abs(Ga[0] + Ha[0]) < 1e-9) return; var Ra = Math.cos(Pa[1]), Sa = Math.sin(Pa[1]), Ta = R.map(function (Ua) { var Va = [Ra * Math.cos(Ua), -Sa * Math.cos(Ua), Math.sin(Ua)]; return i(U, [Pa[0][0] + Va[0] * Pa[2], Pa[0][1] + Va[1] * Pa[2], Va[2] * Pa[2]], [Va[0] * Ia, Va[1] * Ia, Va[2] * Ia]); }); if (Na) j(U, Na, Ta, true); Na = Ta; });
}
function ma(Ga, Ha, Ia) {
var Ja = Ga[0] + Ha[0], Ka = ca > 0 ? 0 : Math.PI;
function La(Qa) { return [Ga[1] * Math.cos(Qa), -Ga[0], Ga[1] * Math.sin(Qa)]; }
function Ma(Qa) { return [ca + Ha[1] * Math.cos(Qa), -Ga[0] + Ja * Math.pow((1 - Math.cos(Qa - Ka)) / 2, 1.7), Ha[1] * Math.sin(Qa)]; }
function Na(Qa) { var Ra = La(Qa), Sa = Ma(Qa), Ta = [Sa[0] - Ra[0], Sa[1] - Ra[1], Sa[2] - Ra[2]]; if (Ta[0] * Ta[0] + Ta[1] * Ta[1] + Ta[2] * Ta[2] < 1e-7) return Na(Qa + 0.05); var Ua = La(Qa + 1e-3), Va = Ma(Qa + 1e-3), Wa = [Ua[0] + Va[0] - Ra[0] - Sa[0], Ua[1] + Va[1] - Ra[1] - Sa[1], Ua[2] + Va[2] - Ra[2] - Sa[2]], Xa = f([Wa[1] * Ta[2] - Wa[2] * Ta[1], Wa[2] * Ta[0] - Wa[0] * Ta[2], Wa[0] * Ta[1] - Wa[1] * Ta[0]]); if (Xa[1] < 0) Xa = [-Xa[0], -Xa[1], -Xa[2]]; return Xa; }
var Oa = [La, Ma].map(function (Qa) { return R.map(function (Ra) { var Sa = Na(Ra); return i(U, Qa(Ra), [Sa[0] * Ia, Sa[1] * Ia, Sa[2] * Ia]); }); }); j(U, Oa[0], Oa[1], true);
var Pa = [0, 1].map(function (Qa) { return R.map(function (Ra) { var Sa = Ma(Ra); return i(U, [Sa[0], Qa ? Ha[0] : Sa[1], Sa[2]], [Math.cos(Ra) * Ia, 0, Math.sin(Ra) * Ia]); }); }); j(U, Pa[0], Pa[1], true);
}
if (ca) { if ($ || O.ramal) e("o desvio só vale na peça reta e sem ramal"); ma(W.corpoF, X.corpoF, 1); ma(W.corpoD, X.corpoD, -1); return U; }
if (!O.ramal) { la(W.corpoF, X.corpoF, 1, Z, $); la(W.corpoD, X.corpoD, -1, _, aa); return U; }
if ($) e("ramal em conexão com curva ainda não existe neste motor");
var na = l(O.ramal, "ramal", V), oa = d(O.ramal.angulo, 90) * c, pa = Math.max(0, d(O.ramal.filete, 0)); if (!(oa > 0.3 && oa < 2.84)) e("ângulo do ramal fora de 20° a 160°");
if (Math.abs(W.corpoF[1] - X.corpoF[1]) > 1e-6 || Math.abs(W.corpoD[1] - X.corpoD[1]) > 1e-6) e("o corpo que recebe o ramal tem de ter o mesmo diâmetro dos dois lados");
var qa = fa && na.corpoF[1] > W.corpoF[1] + 1e-7; if (!fa && na.corpoF[1] > W.corpoF[1] + 1e-7 || na.corpoD[1] > W.corpoD[1] + 1e-7) e("ramal maior que a linha");
if (fa) {
if (Math.abs(W.corpoF[0] - X.corpoF[0]) > 1e-7) e("encontro: no tê as duas pernas da linha começam na mesma distância");
var ra = (qa ? D : C)(U, fa, W, na, P, Q, W.corpoF[0], na.corpoF[0]), sa = o(U, W.corpoD[1], na.corpoD[1], oa, 0, -W.corpoD[0], X.corpoD[0], Q, -1), ta = sa.fis, ua = null, va = na.corpoD[1];
q(U, W, [0, -1, 0], [1, 0, 0], ra.A, R, ga); q(U, X, [0, 1, 0], [1, 0, 0], ra.A, R, ga); q(U, na, [1, 0, 0], [0, -1, 0], ra.C, ta, ga);
for (T = 0; T <= 3; T++) { var wa = ta.map(function (Ga) { var Ha = n(W.corpoD[1], va, oa, Ga).t, Ia = Ha + (na.corpoD[0] - Ha) * T / 3; if (na.corpoD[0] < Ha - 1e-7) e("o ramal começa dentro do encontro"); return i(U, [Ia, -Math.cos(Ga) * va, Math.sin(Ga) * va], [0, Math.cos(Ga), -Math.sin(Ga)]); }); if (ua) j(U, ua, wa, true); ua = wa; }
return U;
}
if (d(O.ramal.linhas, 0) > 0) U.linhas = 2 * Math.max(2, Math.round(O.ramal.linhas * [1, 0.6, 0.35][P] / 2));
var xa = o(U, W.corpoF[1], na.corpoF[1], oa, pa, -W.corpoF[0], X.corpoF[0], Q, 1), ya = xa.fis, za = [Math.sin(oa), Math.cos(oa), 0], Aa = [Math.cos(oa), -Math.sin(oa), 0]; o(U, W.corpoD[1], na.corpoD[1], oa, 0, -W.corpoD[0], X.corpoD[0], Q, -1, xa);
m(U, na.P, [0, 0, 0], za, Aa, ba, ya);
function Ba(Ga) { return [Aa[0] * Math.cos(Ga), Aa[1] * Math.cos(Ga), Math.sin(Ga)]; }
function Ca(Ga, Ha, Ia, Ja) { var Ka = null; for (T = 0; T <= 3; T++) { var La = ya.map(function (Ma, Na) { var Oa = Ba(Ma), Pa = Ha[Na] + (Ia - Ha[Na]) * T / 3; if (Ia < Ha[Na] - 1e-7) e("o ramal começa dentro do encontro (precisa de mais de " + Math.round(Ha[Na] * 1e4) / 10 + " mm)"); return i(U, [za[0] * Pa + Oa[0] * Ga, za[1] * Pa + Oa[1] * Ga, Oa[2] * Ga], [Oa[0] * Ja, Oa[1] * Ja, Oa[2] * Ja]); }); if (Ka) j(U, Ka, La, true); Ka = La; } }
if (pa > 1e-6) { var Da = [5, 3, 1][P], Ea = null; for (T = 0; T <= Da; T++) { var Fa = ya.map(function (Ga, Ha) { var Ia = xa.furo[Ha].c.p, Ja = f([Ia[0], 0, Ia[2]]), Ka = Ba(Ga), La = f(g(Ja, Ka, T / Da)), Ma = Math.acos(Math.max(-1, Math.min(1, Ja[0] * Ka[0] + Ja[1] * Ka[1] + Ja[2] * Ka[2]))); if (Ma > 1e-4) { var Na = Math.sin((1 - T / Da) * Ma) / Math.sin(Ma), Oa = Math.sin(T / Da * Ma) / Math.sin(Ma); La = [Ja[0] * Na + Ka[0] * Oa, Ja[1] * Na + Ka[1] * Oa, Ja[2] * Na + Ka[2] * Oa]; } return i(U, [Ia[0] - La[0] * pa, Ia[1] - La[1] * pa, Ia[2] - La[2] * pa], La); }); if (Ea) j(U, Ea, Fa, true); Ea = Fa; } }
Ca(na.corpoF[1], xa.furo.map(function (Ga) { return Ga.c.t; }), na.corpoF[0], 1);
Ca(na.corpoD[1], ya.map(function (Ga) { return n(W.corpoD[1], na.corpoD[1], oa, Ga).t; }), na.corpoD[0], -1);
return U;
}
var F = 0.0012;
function G(O, P, Q, R) {
var S = P + F + (R ? Q[1] : 0), T = Q[0] - (R ? Q[1] : 0), U; if (O >= S + T) return [O, 0, 0];
if (O < S) return [S, T + (S - O) * 0.6, 1]; U = (S + T - O) / T; return [O, T * (1 - Math.sqrt(Math.max(0, 1 - U * U))), U];
}
function H(O, P, Q, R, S, T, U) {
for (var V = 0; V < O.v.length / 3; V++) {
var W = 3 * V, X = O.v[W], Y = O.v[W + 1], Z = O.v[W + 2], _ = Math.hypot(X, Z), $ = null, aa = Math.abs(_ - P) < 1e-7, ba = Math.abs(_ - Q) < 1e-7; T.forEach(function (qa) { if (V >= qa.i0 && V < qa.i1) $ = qa; });
if ($ && !aa && !ba || Y >= R + F + S[0] + S[1]) continue;
if (!$ && Math.abs(O.n[W + 1]) > 0.9) { var ca = O.n[W + 1] > 0, da = G(R, R, S, ca), ea = ca ? Q : P, fa = (ea - da[1]) / ea; O.v[W] = X * fa; O.v[W + 2] = Z * fa; O.v[W + 1] = da[0]; continue; }
if (!aa && !ba) continue;
var ga = G(Y, R, S, ba), ha = _ - ga[1], ia = X / _, ja = Z / _, ka = O.n[W] * ia + O.n[W + 2] * ja;
if ($) {
var la = X * $.c + Z * $.s, ma = Z * $.c - X * $.s, na = Math.hypot(Y - U, ma);
if (na < (aa ? $.rf : $.rd) + 1e-6) { la = Math.sqrt(Math.max(0, ha * ha - ma * ma)); O.v[W] = la * $.c - ma * $.s; O.v[W + 2] = la * $.s + ma * $.c; O.v[W + 1] = ga[0]; if (Math.abs(ka) < 0.6) continue; }
else { O.v[W] = ia * ha; O.v[W + 2] = ja * ha; O.v[W + 1] = ga[0]; }
} else { O.v[W] = ia * ha; O.v[W + 2] = ja * ha; O.v[W + 1] = ga[0]; }
var oa = aa ? 1 : -1, pa = Math.sqrt(Math.max(0, 1 - ga[2] * ga[2])); O.n[W] = oa * ia * pa; O.n[W + 2] = oa * ja * pa; O.n[W + 1] = -oa * ga[2];
}
}
function I(O, P, Q, R, S) {
var T = 7 * b / 96, U = 9 * b / 96, V = b / 8, W;
for (W = 0; W < O.v.length / 3; W++) {
var X = O.v[3 * W], Y = O.v[3 * W + 2], Z = Math.hypot(X, Y), _ = W >= R && W < S; if (Z < 1e-9 || (_ && Z > P + 1e-6)) continue;
var $ = Math.atan2(Y, X), aa = Math.round($ / (b / 4)), ba = $ - aa * b / 4, ca = ba < 0 ? -1 : 1, da = Q * Z / P, ea = Z - da, fa = Z * Math.sin(T), ga, ha, ia = 0; ba = Math.abs(ba);
if (ba <= U + 1e-9) { ga = Z; ha = ba <= T ? Z * Math.sin(ba) : fa + (ea - fa) * (ba - T) / (U - T); } else { ia = (ba - U) / (V - U) * b / 8; ga = ea + da * Math.cos(ia); ha = ea + da * Math.sin(ia); }
var ja = Math.cos(aa * b / 4), ka = Math.sin(aa * b / 4), la = O.n[3 * W] * ja + O.n[3 * W + 2] * ka, ma = (O.n[3 * W + 2] * ja - O.n[3 * W] * ka) * ca;
ha *= ca; O.v[3 * W] = ga * ja - ha * ka; O.v[3 * W + 2] = ga * ka + ha * ja;
if (_ && Math.abs(la) < 1e-6) continue;
var na = la * Math.cos(ba) + ma * Math.sin(ba), oa = ma * Math.cos(ba) - la * Math.sin(ba), pa = na * Math.cos(ia) - oa * Math.sin(ia), qa = (na * Math.sin(ia) + oa * Math.cos(ia)) * ca;
O.n[3 * W] = pa * ja - qa * ka; O.n[3 * W + 2] = pa * ka + qa * ja;
}
}
function J(O, P) {
var Q = d(O.quadrado, 0); if (Q > 0) { O = Object.assign({}, O, { segmentos: 96 }); if (Q >= d((O.corpo || [])[0], 0) * 0.55) e("caixa: o canto do quadrado é grande demais"); (O.bocas || []).forEach(function (pa, qa) { if (Math.abs(d(pa.giro, 0) / 90 % 1) > 1e-9 || d(pa.filete, 0) > 0) e("boca " + (qa + 1) + ": na caixa quadrada a boca sai no meio do lado e sem filete"); if (d(((pa.fora || [])[0] || [])[1], 0) > 0.442 * d(O.corpo[0], 0)) e("boca " + (qa + 1) + " larga demais para o lado"); }); }
var R = 8 * Math.max(3, Math.round(d(O.segmentos, 72) / 8)), S = 8 * Math.max(3, Math.round(d(O.segmentos, 72) * [1, 0.67, 0.4][P] / 8)), T = O.corpo || [], U = d(T[0], 0), V = d(T[1], 0);
function W(pa) {
var qa = b / pa, ra = {}; return (O.bocas || []).every(function (sa) {
var ta = (sa.fora || [])[0] || [], ua = d(ta[1], 0), va = Math.max(0, d(sa.filete, 0)), wa = Math.ceil((Math.asin(Math.min(1, (ua + va) / (U + va))) + 0.02) / qa), xa = Math.round(d(sa.giro, 0) * c / qa), ya;
for (ya = -wa; ya < wa; ya++) { var za = ((xa + ya) % pa + pa) % pa; if (ra[za]) return false; ra[za] = 1; } return true;
});
}
while (S < R && !W(S)) S += 8; if (Q > 0) S = 96;
var X = b / S, Y = S;
(O.bocas || []).forEach(function (pa) { var qa = d(((pa.fora || [])[0] || [])[1], 0) + Math.max(0, d(pa.filete, 0)); Y = Math.min(Y, Math.ceil((Math.asin(Math.min(1, qa / (U + Math.max(0, d(pa.filete, 0))))) + 0.02) / X)); });
var Z = Math.round(d(O.gomos, 32) * [1, 0.7, 0.5][P]);
var _ = h(), $ = O.faixa || [], aa = d($[0], NaN), ba = d($[1], NaN), ca = d(O.altura, NaN), da = [], ea, fa, ga = [], ha = [3, 2, 1][P], ia = 2 * Math.max(O.pe ? [6, 5, 4][P] : 2, Math.ceil((Z - 4 * Y) / 4));
if (!(U > V && V > 0)) e("caixa: o raio de fora tem de ser maior que o de dentro"); if (!(ba > aa && ca > aa && ca < ba)) e("caixa: a altura das bocas tem de ficar dentro da faixa lisa");
for (ea = 0; ea < S; ea++) { da.push(X * ea); ga.push(0); }
function ja(pa, qa) { if (!Array.isArray(pa) || pa.length < 2) e("caixa: " + qa + " precisa de 2 pontos"); return pa.map(function (ra) { var sa = d(ra[1], NaN); if (!isFinite(d(ra[0], NaN)) || !(sa >= 0)) e("caixa: " + qa + " com ponto sem medida"); return [ra[0], sa, d(ra[2], 0)]; }); }
[["cima", ba, 1], ["baixo", aa, -1]].forEach(function (pa) {
var qa = O[pa[0]] || {}, ra = ja(qa.fora, pa[0] + " por fora"), sa = ja(qa.dentro, pa[0] + " por dentro");
if (Math.abs(ra[0][0]) + Math.abs(sa[0][0]) > 1e-9 || Math.abs(ra[0][1] - U) + Math.abs(sa[0][1] - V) > 1e-7) e("caixa: " + pa[0] + " tem de começar na faixa, com os raios do corpo");
var ta = k(ra.concat(sa.slice().reverse()), ha); if (pa[0] === "baixo") ta = ta.filter(function (va, wa) { return !(wa && va[1] === 0 && ta[wa - 1][1] === 0 && ta[wa + 1] && ta[wa + 1][1] === 0); });
if (pa[0] === "cima") m(_, ta, [0, pa[1], 0], [0, pa[2], 0], [1, 0, 0], [0, 0, 1], da);
else { var ua = 0; while (ua < ta.length && ta[ua][1] > 1e-9) ua++; if (ua >= ta.length || !(ta[ua + 1] && ta[ua + 1][1] < 1e-9)) e("caixa: o fundo tem de chegar ao eixo (raio 0) por fora e por dentro"); [ta.slice(0, ua + 1), ta.slice(ua + 1)].forEach(function (va) { m(_, va, [0, pa[1], 0], [0, pa[2], 0], [1, 0, 0], [0, 0, 1], da); }); }
});
var ka = null, la = _.v.length / 3, ma = [], na = O.pe ? [d(O.pe[0], 0), d(O.pe[1], 0)] : null; if (na && !(na[0] > na[1] && na[1] > 0)) e("caixa: pe = [raio da quina, espessura do fundo], com o raio maior");
(O.bocas || []).forEach(function (pa, qa) {
var ra = l(pa, "boca " + (qa + 1), Math.max(P, 1)), sa = d(pa.giro, 0), ta = Math.round(sa * c / X), ua = Math.max(0, d(pa.filete, 0)), va = h(), wa = { ny: ia, pe: na };
if (Math.abs(ta * X - sa * c) > 1e-6) e("boca " + (qa + 1) + ": o giro tem de ser múltiplo de " + 360 / S + "°");
if (ra.corpoF[1] + ua >= U || ra.corpoD[1] >= V) e("boca " + (qa + 1) + " mais larga que a caixa");
var xa = o(va, U, ra.corpoF[1], Math.PI / 2, ua, aa - ca, ba - ca, S, 1, null, wa), ya = xa.fis, za = d(pa.tampa, 0), Aa = za > 0 ? V + za : V, Ba = za > 0 ? { furo: ya.map(function (Ma) { return { c: n(Aa, ra.corpoD[1], Math.PI / 2, Ma) }; }) } : o(va, V, ra.corpoD[1], Math.PI / 2, 0, aa - ca, ba - ca, S, -1, xa, wa), Ca = Math.tan(d(pa.cai, 0) * c); ka = xa.linha;
if (ra.corpoF[0] < U + ua - 1e-7 || ra.corpoD[0] < Aa - 1e-7) e("boca " + (qa + 1) + ": o perfil começa dentro da parede"); if (za >= U - V) e("boca " + (qa + 1) + ": a tampa tem de ser mais fina que a parede");
m(va, ra.P, [0, 0, 0], [1, 0, 0], [0, -1, 0], [0, 0, 1], ya);
function Da(Ma, Na, Oa, Pa) { var Qa = null; for (fa = 0; fa <= 1; fa++) { var Ra = ya.map(function (Sa, Ta) { var Ua = -Math.cos(Sa), Va = Math.sin(Sa); return i(va, [Na[Ta] + (Oa - Na[Ta]) * fa, Ua * Ma, Va * Ma], [0, Ua * Pa, Va * Pa]); }); if (Qa) j(va, Qa, Ra, true); Qa = Ra; } }
if (ua > 1e-6) { var Ea = [2, 2, 1][P], Fa = null; for (fa = 0; fa <= Ea; fa++) { var Ga = ya.map(function (Ma, Na) { var Oa = xa.furo[Na].c.p, Pa = f([Oa[0], 0, Oa[2]]), Qa = [0, -Math.cos(Ma), Math.sin(Ma)], Ra = f(g(Pa, Qa, fa / Ea)); return i(va, [Oa[0] - Ra[0] * ua, Oa[1] - Ra[1] * ua, Oa[2] - Ra[2] * ua], Ra); }); if (Fa) j(va, Fa, Ga, true); Fa = Ga; } }
Da(ra.corpoF[1], xa.furo.map(function (Ma) { return Ma.c.t; }), ra.corpoF[0], 1); Da(ra.corpoD[1], Ba.furo.map(function (Ma) { return Ma.c.t; }), ra.corpoD[0], -1);
if (za > 0) { var Ha = null; [1, 0.5, 0].forEach(function (Ma) { var Na = ya.map(function (Oa) { var Pa = n(Aa, ra.corpoD[1] * Ma, Math.PI / 2, Oa).p; return i(va, Pa, [Pa[0] / Aa, 0, Pa[2] / Aa]); }); if (Ha) j(va, Ha, Na, true); Ha = Na; }); }
if (Ca) for (ea = 0; ea < va.v.length; ea += 3) va.v[ea + 1] -= Ca * Math.max(0, va.v[ea] - U - ua);
for (ea = -xa.k; ea < xa.k; ea++) { var Ia = ((ta + ea) % S + S) % S; if (ga[Ia]) e("boca " + (qa + 1) + " encosta na vizinha"); ga[Ia] = za > 0 ? 2 : 1; }
var Ja = Math.cos(ta * X), Ka = Math.sin(ta * X), La = _.v.length / 3; for (ea = 0; ea < va.v.length; ea += 3) { _.v.push(va.v[ea] * Ja - va.v[ea + 2] * Ka, va.v[ea + 1] + ca, va.v[ea] * Ka + va.v[ea + 2] * Ja); _.n.push(va.n[ea] * Ja - va.n[ea + 2] * Ka, va.n[ea + 1], va.n[ea] * Ka + va.n[ea + 2] * Ja); } va.f.forEach(function (Ma) { _.f.push(Ma + La); }); ma.push({ i0: La, i1: _.v.length / 3, c: Ja, s: Ka, rf: ra.corpoF[1], rd: ra.corpoD[1] });
(za > 0 ? [[xa, U]] : [[xa, U], [Ba, V]]).forEach(function (Ma) { Ma[0].B.forEach(function (Na, Oa) { var Pa = ((ta + Math.round(Na[0] / X)) % S + S) % S * X, Qa = (Ma[0].L[Oa] + La) * 3; _.v[Qa] = Ma[1] * Math.cos(Pa); _.v[Qa + 1] = Na[1] + ca; _.v[Qa + 2] = Ma[1] * Math.sin(Pa); }); });
});
var oa = _.v.length / 3;
[[U, 1], [V, -1]].forEach(function (pa) {
function qa(xa) { xa = (xa + S) % S; return ga[xa] === 1 || ga[xa] && pa[1] > 0; }
for (ea = 0; ea < S; ea++) {
if (qa(ea)) continue;
var ra = [ea, ea + 1].map(function (xa) { var ya = (xa % S) * X, za = [], Aa = qa(xa) || qa(xa - 1); if (na && !Aa) { var Ba = aa + F + (pa[1] < 0 ? na[1] : 0), Ca = na[0] - (pa[1] < 0 ? na[1] : 0), Da = [5, 3, 2][P]; za = [aa]; for (fa = 0; fa <= Da; fa++) za.push(Ba + Ca * (1 - Math.cos(b / 4 * fa / Da))); za.push(ba); return za.map(function (Ea) { return i(_, [pa[0] * Math.cos(ya), Ea, pa[0] * Math.sin(ya)], [Math.cos(ya) * pa[1], 0, Math.sin(ya) * pa[1]]); }); } for (fa = 0; fa <= ia; fa += Aa ? 1 : ia) za.push(i(_, [pa[0] * Math.cos(ya), (ka ? ka(fa) + ca : aa + (ba - aa) * fa / ia), pa[0] * Math.sin(ya)], [Math.cos(ya) * pa[1], 0, Math.sin(ya) * pa[1]])); return za; }), sa = ra[0], ta = ra[1];
function tri(xa, ya, za) { if (pa[1] > 0) _.f.push(xa, ya, za); else _.f.push(xa, za, ya); }
if (na && sa.length !== ta.length) { var ua = 0, va = 0, wa = function (xa) { return _.v[3 * xa + 1]; }; while (ua < sa.length - 1 || va < ta.length - 1) { if (va >= ta.length - 1 || ua < sa.length - 1 && wa(sa[ua + 1]) <= wa(ta[va + 1])) { tri(sa[ua], sa[ua + 1], ta[va]); ua++; } else { tri(ta[va + 1], ta[va], sa[ua]); va++; } } }
else if (sa.length === ta.length) j(_, sa, ta, false);
else if (sa.length > 2) { for (fa = 0; fa < ia; fa++) tri(sa[fa], sa[fa + 1], ta[0]); tri(sa[ia], ta[1], ta[0]); }
else { for (fa = 0; fa < ia; fa++) tri(ta[fa + 1], ta[fa], sa[1]); tri(ta[0], sa[0], sa[1]); }
}
});
if (na) H(_, U, V, aa, na, ma, ca);
if (Q > 0) I(_, U, Q, la, oa);
return _;
}
function K(O, P, Q, R, S, T, U) { var V = [], W; for (W = 0; W <= U; W++) { var X = (S + (T - S) * W / U) * c; V.push([O + Q * Math.cos(X), P + R * Math.sin(X)]); } return V; }
function L(O, P) {
var Q = P ? 0.5 : 0.75; function R(S) { return Math.max(4, Math.round(S * Q)); }
switch (O) {
case "0": return [K(0.3, 0.5, 0.3, 0.5, 90, 450, R(16))];
case "1": return [[[0.1, 0.78], [0.34, 1], [0.34, 0]]];
case "2": return [K(0.3, 0.7, 0.28, 0.3, 165, -35, R(9)).concat([[0, 0], [0.6, 0]])];
case "3": return [K(0.28, 0.75, 0.27, 0.25, 155, -90, R(9)), K(0.28, 0.25, 0.3, 0.25, 90, -155, R(9))];
case "4": return [[[0.44, 0], [0.44, 1], [0, 0.3], [0.6, 0.3]]];
case "5": return [[[0.54, 1], [0.1, 1], [0.05, 0.55]].concat(K(0.27, 0.32, 0.31, 0.32, 118, -150, R(10)))];
case "6": return [K(0.3, 0.3, 0.3, 0.3, 0, 360, R(14)), [[0.02, 0.38], [0.1, 0.7], [0.3, 0.92], [0.5, 1]]];
case "7": return [[[0, 1], [0.6, 1], [0.2, 0]]];
case "8": return [K(0.3, 0.76, 0.24, 0.24, 90, 450, R(12)), K(0.3, 0.26, 0.3, 0.26, 90, 450, R(14))];
case "9": return [K(0.3, 0.7, 0.3, 0.3, 180, 540, R(14)), [[0.58, 0.62], [0.5, 0.3], [0.3, 0.08], [0.1, 0]]];
case "n": return [[[0, 0], [0, 1], [0.56, 0], [0.56, 1]]];
case "b": return [[[0, 0], [0, 1]], [[0, 1]].concat(K(0.28, 0.77, 0.24, 0.23, 90, -90, R(6)), [[0, 0.54]]), [[0.28, 0.54]].concat(K(0.28, 0.27, 0.3, 0.27, 90, -90, R(7)), [[0, 0]])];
case "r": return [[[0, 0], [0, 1]].concat(K(0.28, 0.74, 0.27, 0.26, 90, -90, R(7)), [[0, 0.48]]), [[0.26, 0.48], [0.58, 0]]];
case "d": return [[[0, 0], [0, 1]], [[0, 1]].concat(K(0.2, 0.5, 0.38, 0.5, 90, -90, R(11)), [[0, 0]])];
case "s": return [K(0.3, 0.75, 0.27, 0.25, 25, 270, R(10)).concat(K(0.3, 0.25, 0.28, 0.25, 90, -155, R(10)).slice(1))];
case "x": return [[[0.08, 0.12], [0.52, 0.62]], [[0.08, 0.62], [0.52, 0.12]]];
case "-": return [[[0.1, 0.45], [0.5, 0.45]]];
case "/": return [[[0.05, 0], [0.55, 1]]];
case ".": return [[[0.26, 0.03], [0.34, 0.03]]];
case " ": return [];
}
return null;
}
function M(O, P) {
var Q = d(O.raio, 0), R = d(O.altura, 0), S = d(O.traco, R * 0.16) / 2, T = d(O.alto, 0), U = d(O.giro, 0) * c, V = O.leitura || "volta", W = h(), X = [], Y = O.texto == null ? "" : String(O.texto);
if (!(S > 0) || !(T > 0)) e("relevo: o traço e a saliência têm de ser maiores que zero");
if (!(Q > 0)) e("relevo: falta o raio da superfície"); if (["volta", "eixo", "desce", "face"].indexOf(V) < 0) e("relevo: leitura \"" + V + "\" não existe (volta, eixo, desce ou face)");
if (Y) { if (!(R > 0)) e("relevo: falta a altura da letra"); var Z = (Y.length * 0.84 - 0.24) * R; Y.split("").forEach(function (ca, da) { var ea = L(ca.toLowerCase(), P > 0); if (!ea) e("relevo: a letra \"" + ca + "\" não existe (só números, N, B, R, D, S, x, -, / e ponto)"); ea.forEach(function (fa) { X.push(fa.map(function (ga) { return [ga[0] * R + da * 0.84 * R - Z / 2, (ga[1] - 0.5) * R]; })); }); }); }
(O.tracos || []).forEach(function (ca) { X.push(ca); });
if (!X.length) e("relevo sem texto e sem traço");
var _ = Math.min(0.00015, T), $ = P ? [[-1, -_], [-0.55, T], [0.55, T], [1, -_]] : [[-1, -_], [-0.82, T * 0.6], [-0.4, T], [0.4, T], [0.82, T * 0.6], [1, -_]];
function aa(ca, da, ea) {
if (V === "face") { var fa = U - ca / Q, ga = Q + da; return [Math.sin(fa) * ga, ea, Math.cos(fa) * ga]; }
if (V === "eixo") { var ha = ca; ca = -da; da = ha; } else if (V === "desce") { var ia = ca; ca = da; da = -ia; }
var ja = U + ca / Q, ka = Q + ea; return [Math.sin(ja) * ka, da, Math.cos(ja) * ka];
}
X.forEach(function (ca) {
var da = [], ea; ca.forEach(function (pa, qa) {
if (qa) { var ra = ca[qa - 1], sa = Math.sqrt(Math.pow(pa[0] - ra[0], 2) + Math.pow(pa[1] - ra[1], 2)), ta = Math.max(1, Math.ceil(sa / (Q * 0.2))), ua; if (sa < 1e-9) return; for (ua = 1; ua < ta; ua++) da.push([ra[0] + (pa[0] - ra[0]) * ua / ta, ra[1] + (pa[1] - ra[1]) * ua / ta]); } da.push(pa); });
if (da.length < 2) return;
var fa = da.length, ga = Math.abs(da[0][0] - da[fa - 1][0]) + Math.abs(da[0][1] - da[fa - 1][1]) < 1e-7; if (ga) { da.pop(); fa--; }
var ha = function (pa, qa) { var ra = qa[0] - pa[0], sa = qa[1] - pa[1], ta = Math.sqrt(ra * ra + sa * sa) || 1; return [ra / ta, sa / ta]; };
var ia = []; function ja(pa, qa, ra, sa, ta) { ia.push($.map(function (ua) { return aa(pa[0] + qa * ua[0] * S * sa, pa[1] + ra * ua[0] * S * sa, ua[1] > 0 ? ua[1] * ta : ua[1]); })); }
for (ea = 0; ea < fa; ea++) {
var ka = ea || ga ? ha(da[(ea + fa - 1) % fa], da[ea]) : ha(da[0], da[1]), la = ea < fa - 1 || ga ? ha(da[ea], da[(ea + 1) % fa]) : ka, ma = [ka[0] + la[0], ka[1] + la[1]], na = Math.sqrt(ma[0] * ma[0] + ma[1] * ma[1]) || 1, oa = Math.max(0.45, na / 2); ma = [ma[0] / na, ma[1] / na];
if (!ea && !ga) ja([da[0][0] - ka[0] * S * 0.8, da[0][1] - ka[1] * S * 0.8], -ka[1], ka[0], 0.5, 0.45);
ja(da[ea], -ma[1] / oa, ma[0] / oa, 1, 1);
if (ea === fa - 1 && !ga) ja([da[ea][0] + ka[0] * S * 0.8, da[ea][1] + ka[1] * S * 0.8], -ka[1], ka[0], 0.5, 0.45);
}
ba(ia, ga);
});
function ba(ca, da) {
var ea = $.length, fa = W.v.length / 3, ga = ca.length, ha = [], ia, ja, ka = [];
for (ia = 0; ia < (da ? ga : ga - 1); ia++) for (ja = 0; ja < ea; ja++) { var la = ia * ea + ja, ma = ia * ea + (ja + 1) % ea, na = ((ia + 1) % ga) * ea + ja, oa = ((ia + 1) % ga) * ea + (ja + 1) % ea; ha.push([la, ma, oa], [la, oa, na]); }
if (!da) for (ja = 1; ja < ea - 1; ja++) ha.push([0, ja + 1, ja], [(ga - 1) * ea, (ga - 1) * ea + ja, (ga - 1) * ea + ja + 1]);
var pa = []; ca.forEach(function (ra) { ra.forEach(function (sa) { pa.push(sa); ka.push([0, 0, 0]); }); });
var qa = 0; ha.forEach(function (ra) { var sa = pa[ra[0]], ta = pa[ra[1]], ua = pa[ra[2]], va = pa[0], wa = [sa[0] - va[0], sa[1] - va[1], sa[2] - va[2]], xa = [ta[0] - va[0], ta[1] - va[1], ta[2] - va[2]], ya = [ua[0] - va[0], ua[1] - va[1], ua[2] - va[2]]; qa += wa[0] * (xa[1] * ya[2] - xa[2] * ya[1]) + wa[1] * (xa[2] * ya[0] - xa[0] * ya[2]) + wa[2] * (xa[0] * ya[1] - xa[1] * ya[0]); });
if (qa < 0) ha.forEach(function (ra) { var sa = ra[1]; ra[1] = ra[2]; ra[2] = sa; });
ha.forEach(function (ra) { var sa = pa[ra[0]], ta = pa[ra[1]], ua = pa[ra[2]], va = [ta[0] - sa[0], ta[1] - sa[1], ta[2] - sa[2]], wa = [ua[0] - sa[0], ua[1] - sa[1], ua[2] - sa[2]], xa = [va[1] * wa[2] - va[2] * wa[1], va[2] * wa[0] - va[0] * wa[2], va[0] * wa[1] - va[1] * wa[0]]; ra.forEach(function (ya) { ka[ya][0] += xa[0]; ka[ya][1] += xa[1]; ka[ya][2] += xa[2]; }); });
pa.forEach(function (ra, sa) { i(W, ra, f(ka[sa])); }); ha.forEach(function (ra) { W.f.push(ra[0] + fa, ra[1] + fa, ra[2] + fa); });
}
return W;
}
var N = { VERSAO: 2, conexao: E, caixa: J, relevo: M, _cantos: k };
a.FamiliaTubo = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
