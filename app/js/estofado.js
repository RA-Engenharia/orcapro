/*RA:6df22bd2fd707f6abb8e8c2668c6fe64:c638de70567d1658c5b20683ae764741*/
(function (a) {
"use strict";
var b = Math.PI / 180, c = Math.PI * 2;
function d(G, H) { return typeof G === "number" && isFinite(G) ? G : H; }
function e(G, H, I) { return G < H ? H : (G > I ? I : G); }
function f(G, H, I, J, K, L) {
I = e(I, 0.002, Math.min(G, H) - 1e-4);
var M = [], N = [[G - I, H - I, 0, K], [-G + I, H - I, 90, L], [-G + I, -H + I, 180, K], [G - I, -H + I, 270, L]], O, P;
for (O = 0; O < 4; O++) {
for (P = 0; P <= J; P++) { var Q = (N[O][2] + 90 * P / J) * b; M.push([N[O][0] + Math.cos(Q) * I, N[O][1] + Math.sin(Q) * I]); }
var R = M[M.length - 1], S = N[(O + 1) % 4], T = (S[2]) * b, U = [S[0] + Math.cos(T) * I, S[1] + Math.sin(T) * I];
for (P = 1; P <= N[O][3]; P++) M.push([R[0] + (U[0] - R[0]) * P / (N[O][3] + 1), R[1] + (U[1] - R[1]) * P / (N[O][3] + 1)]);
}
return M;
}
function g(G) {
var H = G.length;
return G.map(function (I, J) {
var K = G[(J + H - 1) % H], L = G[(J + 1) % H], M = L[0] - K[0], N = L[1] - K[1], O = Math.sqrt(M * M + N * N) || 1;
return [N / O, -M / O];
});
}
function h(G, H, I, J, K) {
var L = G / 2, M = I / 2, N = Math.min(L, M), O = J.vivo ? d(J.vivoR, 0.004) : 0, P = d(J.semente, 1), Q = Math.min(d(J.barriga, 0.014), N * 0.2), R = Math.min(d(J.barrigaL, Q), N * 0.2);
var S = Math.min(d(J.coroa, 0.035), H * 0.45), T = Math.min(d(J.coroaB, 0.008), H * 0.3), U = e(d(J.canto, 0.045), 0.004, N - 1e-3), V = T, W = H - S, X = K === 0 ? d(J.malha, 0.0115) * Math.max(1, 2 * (G + I) / 5.6) : K === 1 ? 0.088 : 0.3, Y = K ? 0 : d(J.franzido, 0.0022), Z = K === 2 ? 0 : d(J.amassa, 0.003);
var _ = K === 0 ? Math.max(4, Math.round(U * 1.57 / X)) : K === 1 ? 3 : 1, $ = f(L, M, U, _, Math.max(0, Math.round(2 * (L - U) / X) - 1), Math.max(0, Math.round(2 * (M - U) / X) - 1)), aa = g($), ba = $.length, ca = [0], da, ea, fa = [], ga = [], ha = [], ia = [];
for (da = 1; da < ba; da++) ca.push(ca[da - 1] + Math.sqrt(Math.pow($[da][0] - $[da - 1][0], 2) + Math.pow($[da][1] - $[da - 1][1], 2)));
var ja = ca[ba - 1] + Math.sqrt(Math.pow($[0][0] - $[ba - 1][0], 2) + Math.pow($[0][1] - $[ba - 1][1], 2)), ka = function (ab) { return c * Math.round(ja / ab) / ja; }, la = ka(0.041), ma = ka(0.33), na = ka(0.21), oa = ka(0.57), pa = ka(0.13);
function qa(ab, bb) { var cb = Math.sin(ab * la + 1.9 * Math.sin(ab * na + P * 2.1 + bb) + 1.1 * Math.sin(ab * ma + P + bb * 2)), db = 0.5 + 0.5 * Math.sin(ab * oa + P * 1.7 + 1.5 * Math.sin(ab * ma + bb)), eb = 0.5 + 0.5 * cb; return eb * eb * (0.2 + 0.8 * db); }
function ra(ab) { return 0.5 + 0.5 * Math.sin(ab * pa + 1.6 * Math.sin(ab * oa + P)); }
function sa(ab, bb, cb) { return 1 - Math.pow(1 - e(ab / bb, 0, 1), cb); }
function ta(ab, bb) { var cb = Math.abs(ab) - (L - U), db = Math.abs(bb) - (M - U), eb = Math.max(cb, 0), fb = Math.max(db, 0); return Math.max(0, U - Math.sqrt(eb * eb + fb * fb) - Math.min(Math.max(cb, db), 0)); }
function ua(ab, bb, cb) { var db = L - Math.abs(ab), eb = M - Math.abs(bb), fb = Math.min(0.22, N), gb = sa(db, fb, 2.6) * sa(eb, fb, 2.6) * 0.84 + 0.16 * sa(db, L, 2) * sa(eb, M, 2); return gb * Math.min(1, Math.sqrt(e(cb / 0.05, 0, 1))); }
function va(ab, bb) { var cb = ab / 0.1, db = bb / 0.1; return Z * (Math.sin(cb * 1.1 + P * 1.7 + 0.8 * Math.sin(db * 0.7)) * Math.sin(db * 0.9 + P * 2.3) + 0.5 * Math.sin(cb * 0.5 - db * 1.3 + P)); }
function wa(ab, bb, cb, db) { var eb = ua(ab, bb, cb); return W + (S - Z * 1.5) * eb + va(ab, bb) * Math.min(1, cb / 0.09) - (Y && db != null ? Y * 1.15 * qa(db, 0) * Math.exp(-cb / 0.02) * Math.min(1, cb / 0.004) : 0); }
function xa(ab, bb, cb) { return V - T * ua(ab, bb, cb); }
function ya(ab, bb) { ha.push(fa.length / 3); for (var cb = 0; cb < ba; cb++) { var db = ab(cb); fa.push(db[0], db[1], db[2]); ga.push(bb || 0); } }
function za(ab) { return O + R + (Q - R) * aa[ab][1] * aa[ab][1]; }
function Aa(ab, bb) { return [$[ab][0] - aa[ab][0] * bb, $[ab][1] - aa[ab][1] * bb]; }
var Ba = [Math.max(0, L - M), Math.max(0, M - L)];
function Ca(ab, bb) { var cb = Aa(ab, za(ab)), db = [e(cb[0], -Ba[0], Ba[0]), e(cb[1], -Ba[1], Ba[1])], eb = Math.sqrt(Math.pow(cb[0] - db[0], 2) + Math.pow(cb[1] - db[1], 2)) || 1, fb = bb >= 9 ? 1 : bb <= 0.07 ? Math.min(1, bb / eb) : 0.07 / eb + (1 - 0.07 / eb) * (bb - 1); return [cb[0] + (db[0] - cb[0]) * fb, cb[1] + (db[1] - cb[1]) * fb]; }
var Da = [[0.004, 0.011, 0.022, 0.042, 1.06, 1.17, 1.34, 1.6, 9], [0.02, 1.1, 1.45, 9], [1.3, 9]][K], Ea = [[9, 1.2, 0.022], [9, 1.1], [9]][K], Fa = [[0.05, 0.14, 0.3, 0.5, 0.7, 0.86, 0.95], [0.2, 0.5, 0.8], [0.5]][K], Ga = K ? 0 : 0.0014, Ha = W - V;
Ea.forEach(function (ab) { ya(function (bb) { var cb = Ca(bb, ab); return [cb[0], xa(cb[0], cb[1], ta(cb[0], cb[1])), cb[1]]; }, 0.25); });
ya(function (ab) { var bb = Aa(ab, za(ab) + Ga); return [bb[0], V, bb[1]]; }, 0.3);
Fa.forEach(function (ab) { ya(function (bb) { var cb = Math.abs(2 * ab - 1), db = O + (za(bb) - O) * Math.pow(cb, 2.1), eb = Math.min(ab, 1 - ab) * Ha; if (Y) db += Y * qa(ca[bb], ab > 0.5 ? 0 : 3) * Math.exp(-eb / 0.02) + Y * 0.55 * ra(ca[bb]) * Math.sin(Math.PI * ab) * (0.4 + 0.6 * Math.sin(ca[bb] * na + ab * 2)); var fb = Aa(bb, Math.max(O, db)); return [fb[0], V + Ha * ab, fb[1]]; }, 0); });
ya(function (ab) { var bb = Aa(ab, za(ab) + Ga); return [bb[0], W - Ga * 0.5, bb[1]]; }, K ? 0.2 : 0.3);
Da.forEach(function (ab) { ya(function (bb) { var cb = Ca(bb, ab), db = ab < 0.07 ? ab : ta(cb[0], cb[1]); return [cb[0], wa(cb[0], cb[1], db, ab < 0.07 ? ca[bb] : null), cb[1]]; }, ab < 0.005 ? 0.12 : 0); });
var Ia = [-9, -9, -9], Ja = [9, 9, 9], Ka = [[-L, L], [0, H], [-M, M]]; for (da = 0; da < fa.length; da++) { ea = da % 3; if (fa[da] > Ia[ea]) Ia[ea] = fa[da]; if (fa[da] < Ja[ea]) Ja[ea] = fa[da]; }
for (da = 0; da < fa.length; da++) { ea = da % 3; var La = (fa[da] - Ja[ea]) / (Ia[ea] - Ja[ea]); fa[da] = Ka[ea][0] + (O && ea !== 1 ? O : 0) + La * (Ka[ea][1] - Ka[ea][0] - (O && ea !== 1 ? 2 * O : 0)); }
var Ma = {}, Na = {}, Oa = [], Pa = [];
var Qa = [];
function Ra(ab) { if (Qa[ab] != null) return Qa[ab]; var bb = ab, cb = Math.round(fa[ab * 3] * 1e5) + "," + Math.round(fa[ab * 3 + 1] * 1e5) + "," + Math.round(fa[ab * 3 + 2] * 1e5); if (Ma[cb] == null) Ma[cb] = ab; ab = Ma[cb]; if (Na[ab] == null) { Na[ab] = Oa.length / 3; Oa.push(fa[ab * 3], fa[ab * 3 + 1], fa[ab * 3 + 2]); Pa.push(ga[ab]); } return (Qa[bb] = Na[ab]); }
function Sa(ab, bb, cb) { ab = Ra(ab); bb = Ra(bb); cb = Ra(cb); if (ab !== bb && bb !== cb && ab !== cb) ia.push(ab, bb, cb); }
for (ea = 0; ea + 1 < ha.length; ea++) for (da = 0; da < ba; da++) { var Ta = (da + 1) % ba, Ua = ha[ea] + da, Va = ha[ea] + Ta, Wa = ha[ea + 1] + da, Xa = ha[ea + 1] + Ta; Sa(Ua, Wa, Xa); Sa(Ua, Xa, Va); }
var Ya = K ? 1 : 2, Za = ha[Ea.length + 1 + Fa.length], _a = ha[Ea.length], $a = function (ab, bb) { var cb = [], db; for (db = 0; db < ba; db += Ya) { var eb = (ab + db) * 3; cb.push([fa[eb] + aa[db][0] * O * 0.1, fa[eb + 1] + bb * O * 0.1, fa[eb + 2] + aa[db][1] * O * 0.1]); } return cb; };
return { v: Oa, f: ia, esc: Pa, topo: function (ab, bb) { return wa(ab, bb, ta(ab, bb)); }, borda: $a(Za, 1), bordaB: $a(_a, -1),
linha: function (ab, bb) { var cb = [], db; for (db = 0; db < ba; db++) { var eb = Ca(db, ab); cb.push([eb[0], wa(eb[0], eb[1], ab, ca[db]), eb[1]]); } return bb ? cb.filter(function (fb) { return fb[2] > M * 0.5; }) : cb; } };
}
function i(G, H, I, J, K) {
if (J.cheia && !J.cont) return h(G, H, I, J, K);
var L = G / 2, M = I / 2, N = Math.min(d(J.barriga, 0.008), L * 0.2, M * 0.2);
var O = Math.min(d(J.coroa, 0.03), H * 0.45), P = Math.min(d(J.coroaB, O * 0.35), H * 0.3), Q = d(J.borda, 0);
var R = d(J.canto, 0.035) > 0.11 ? [8, 4, 2][K] : [3, 2, 1][K],
S = J.nx ? [J.nx, Math.ceil(J.nx / 2), Math.ceil(J.nx / 3)][K] : K ? (K === 1 ? 1 : 0) : (J.leve ? 2 : 4), T = K ? (K === 1 ? 1 : 0) : (J.leve ? 2 : 3);
var U = J.vivo ? d(J.vivoR, 0.004) : 0;
var V = J.cont ? (K ? j(J.cont, K === 1 ? 20 : 10) : J.cont) : f(L, M, d(J.canto, 0.035), R, S, T), W = g(V), X = V.length;
var Y = H - O, Z = P, _ = d(J.semente, 1), $ = K === 2 ? 0 : d(J.amassa, 0.0035), aa = d(J.pot, 3.2);
var ba = [], ca = [], da = [], ea = [], fa = {};
var ga = L > M ? [L - M, 0] : [0, M - L];
function ha(Ia, Ja, Ka) {
return J.cont ? 1 - Math.pow(1 - e(d(Ka, 0), 0, 1), aa) : (1 - Math.pow(e(Math.abs(Ia) / L, 0, 1), aa)) * (1 - Math.pow(e(Math.abs(Ja) / M, 0, 1), aa));
}
function ia(Ia, Ja) {
var Ka = Ia / 0.09, La = Ja / 0.09;
return $ * (Math.sin(Ka * 1.1 + _ * 1.7) * Math.sin(La * 0.9 + _ * 2.3) + 0.6 * Math.sin(Ka * 0.5 - La * 1.3 + _));
}
function ja(Ia, Ja, Ka) { var La = ha(Ia, Ja, Ka); return Y + O * La * (1 - $ / Math.max(O, 1e-3) * 1.6) + ia(Ia, Ja) * Math.min(1, La * 2.2) * (O > 0.004 ? 1 : 0); }
function ka(Ia, Ja, Ka) { return Z - P * ha(Ia, Ja, Ka); }
function la(Ia, Ja) { var Ka = ba.length / 3; for (var La = 0; La < X; La++) { var Ma = Ia(La); ba.push(Ma[0], Ma[1], Ma[2]); da.push(Ja || 0); } ea.push(Ka); }
function ma(Ia, Ja) { return [V[Ia][0] - W[Ia][0] * Ja, V[Ia][1] - W[Ia][1] * Ja]; }
function na(Ia, Ja, Ka) {
var La = ma(Ia, Ja), Ma = J.cont ? [0, e(La[1], d(J.esp0, 0), d(J.esp1, 0))] : [e(La[0], -ga[0], ga[0]), e(La[1], -ga[1], ga[1])];
return [La[0] + (Ma[0] - La[0]) * Ka, La[1] + (Ma[1] - La[1]) * Ka];
}
var oa = [J.leve ? [0.07, 0.24, 0.52, 1] : [0.05, 0.16, 0.34, 0.6, 1], [0.12, 0.45, 1], [0.35, 1]][K], pa = [J.leve ? [1] : [0.12, 1], [0.3, 1], [1]][K], qa = N + U, ra;
for (ra = pa.length - 1; ra >= 0; ra--) (function (Ia) { la(function (Ja) { var Ka = na(Ja, qa, Ia); return [Ka[0], ka(Ka[0], Ka[1], Ia), Ka[1]]; }, 0.25); })(pa[ra]);
var sa = K ? 1 : (J.leve ? 2 : 3);
if (Q > 0) for (ra = 0; ra <= sa; ra++) (function (Ia) { la(function (Ja) { var Ka = ma(Ja, U + Q * (1 - Math.sin(Ia))); return [Ka[0], Z + Q * (1 - Math.cos(Ia)), Ka[1]]; }, 0.1); })(ra / sa * Math.PI / 2);
else {
la(function (Ia) { var Ja = ma(Ia, qa); return [Ja[0], Z, Ja[1]]; }, 0.35);
if (K < 2) la(function (Ia) { var Ja = ma(Ia, qa - N * 0.35); return [Ja[0], Z + (Y - Z) * 0.12, Ja[1]]; }, 0.12);
}
if (K < 2 && Y - Z > 0.03) la(function (Ia) { var Ja = ma(Ia, 0); return [Ja[0], (Z + Y) / 2, Ja[1]]; }, 0);
if (Q > 0) {
for (ra = 0; ra <= sa; ra++) (function (Ia) {
la(function (Ja) { var Ka = ma(Ja, U + Q * (1 - Math.cos(Ia))); return [Ka[0], Y - Q * (1 - Math.sin(Ia)), Ka[1]]; }, 0);
if (!K && ra === 1) { la(function (Ja) { var Ka = Math.PI / 4, La = ma(Ja, U + Q * (1 - Math.cos(Ka)) + 0.0016); return [La[0], Y - Q * (1 - Math.sin(Ka)) - 0.0016, La[1]]; }, 0.22); }
})(ra / sa * Math.PI / 2);
} else {
if (K < 2) la(function (Ia) { var Ja = ma(Ia, qa - N * 0.35); return [Ja[0], Y - (Y - Z) * 0.12, Ja[1]]; }, 0.1);
la(function (Ia) { var Ja = ma(Ia, qa); return [Ja[0], Y, Ja[1]]; }, 0.24);
}
var ta = Q > 0 ? U + Q : qa;
for (ra = 0; ra < oa.length; ra++) (function (Ia) { la(function (Ja) { var Ka = na(Ja, ta, Ia); return [Ka[0], ja(Ka[0], Ka[1], Ia), Ka[1]]; }, Ia < 0.1 ? 0.15 : 0); })(oa[ra]);
function ua(Ia) { var Ja = Math.round(ba[Ia * 3] * 1e5) + "," + Math.round(ba[Ia * 3 + 1] * 1e5) + "," + Math.round(ba[Ia * 3 + 2] * 1e5); if (fa[Ja] == null) fa[Ja] = Ia; return fa[Ja]; }
var va = {}, wa = [], xa = [];
var ya = [];
function za(Ia) { if (ya[Ia] != null) return ya[Ia]; var Ja = Ia; Ia = ua(Ia); if (va[Ia] == null) { va[Ia] = wa.length / 3; wa.push(ba[Ia * 3], ba[Ia * 3 + 1], ba[Ia * 3 + 2]); xa.push(da[Ia]); } return (ya[Ja] = va[Ia]); }
function Aa(Ia, Ja, Ka) { Ia = za(Ia); Ja = za(Ja); Ka = za(Ka); if (Ia !== Ja && Ja !== Ka && Ia !== Ka) ca.push(Ia, Ja, Ka); }
for (ra = 0; ra + 1 < ea.length; ra++) for (var Ba = 0; Ba < X; Ba++) { var Ca = (Ba + 1) % X, Da = ea[ra] + Ba, Ea = ea[ra] + Ca, Fa = ea[ra + 1] + Ba, Ga = ea[ra + 1] + Ca; Aa(Da, Fa, Ga); Aa(Da, Ga, Ea); }
Ha(ea[0], false); Ha(ea[ea.length - 1], true);
function Ha(Ia, Ja) {
if (!J.cont || !K) return;
for (var Ka = 1; Ka + 1 < X; Ka++) { if (Ja) Aa(Ia, Ia + Ka + 1, Ia + Ka); else Aa(Ia, Ia + Ka, Ia + Ka + 1); }
}
return { v: wa, f: ca, esc: xa, topo: ja, fundo: ka,
borda: V.map(function (Ia, Ja) { var Ka = ma(Ja, qa + U * 0.15); return [Ka[0], Y + U * (O < U * 1.4 ? (J.leve ? 0.35 : 0.3) : -0.3), Ka[1]]; }), bordaB: V.map(function (Ia, Ja) { var Ka = ma(Ja, qa + U * 0.15); return [Ka[0], Z - U * (P < U * 1.4 ? (J.leve ? 0.35 : 0.3) : -0.3), Ka[1]]; }),
linha: function (Ia, Ja) { var Ka = []; for (var La = 0; La < X; La++) { var Ma = ma(La, ta + Ia); Ka.push([Ma[0], ja(Ma[0], Ma[1], Ia / Math.min(L, M)), Ma[1]]); } return Ja ? Ka.filter(function (Na) { return Na[2] > M * 0.5; }) : Ka; } };
}
function j(G, H) { if (G.length <= H) return G; var I = [], J; for (J = 0; J < H; J++) I.push(G[Math.floor(J * G.length / H)]); return I; }
function k(G, H, I, J) {
var K = G.length, L = [], M = [], N, O;
for (N = 0; N < K; N++) {
var P = G[(N + K - 1) % K], Q = G[(N + 1) % K], R = l([Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]), S = l(m([0, 1, 0], R)), T = m(R, S);
for (O = 0; O < I; O++) { var U = (O + 0.5) / I * c, V = Math.cos(U) * H, W = Math.sin(U) * H; if (J) { U = O === I - 1 ? -1 : O === 0 ? -2 : I === 4 ? (O === 1 ? 0.25 : 0.75) * Math.PI : (O - 1) / (I - 3) * Math.PI; V = U === -1 ? -H : U === -2 ? H : Math.cos(U) * H; W = U < 0 ? -J * H * 2 : J * Math.sin(U) * H; } L.push(G[N][0] + S[0] * V + T[0] * W, G[N][1] + S[1] * V + T[1] * W, G[N][2] + S[2] * V + T[2] * W); }
}
for (N = 0; N < K; N++) for (O = 0; O < I; O++) { var X = (N + 1) % K, Y = (O + 1) % I; M.push(N * I + O, N * I + Y, X * I + Y, N * I + O, X * I + Y, X * I + O); }
return o(L, M);
}
function l(G) { var H = Math.sqrt(G[0] * G[0] + G[1] * G[1] + G[2] * G[2]) || 1; return [G[0] / H, G[1] / H, G[2] / H]; }
function m(G, H) { return [G[1] * H[2] - G[2] * H[1], G[2] * H[0] - G[0] * H[2], G[0] * H[1] - G[1] * H[0]]; }
function n(G, H) { var I = 0, J; for (J = 0; J < H.length; J += 3) { var K = H[J] * 3, L = H[J + 1] * 3, M = H[J + 2] * 3; I += G[K] * (G[L + 1] * G[M + 2] - G[L + 2] * G[M + 1]) - G[K + 1] * (G[L] * G[M + 2] - G[L + 2] * G[M]) + G[K + 2] * (G[L] * G[M + 1] - G[L + 1] * G[M]); } return I / 6; }
function o(G, H) { if (n(G, H) < 0) for (var I = 0; I < H.length; I += 3) { var J = H[I + 1]; H[I + 1] = H[I + 2]; H[I + 2] = J; } return { v: G, f: H }; }
function p(G, H, I, J) {
var K = [], L = [], M, N = 0, O = G.length, P = J ? O : O - 1;
for (M = 0; M < P; M++) {
var Q = G[M], R = G[(M + 1) % O], S = [R[0] - Q[0], R[1] - Q[1], R[2] - Q[2]], T = Math.sqrt(S[0] * S[0] + S[1] * S[1] + S[2] * S[2]), U = l(S), V = l(m([0, 1, 0], U)), W = m(U, V), X = N;
if (T < 1e-6) continue;
for (; X < T; X += H) {
var Y = [Q[0] + U[0] * X, Q[1] + U[1] * X + I * 0.25, Q[2] + U[2] * X], Z = H * 0.34, _ = K.length / 3, $;
K.push(Y[0] - U[0] * Z, Y[1] - U[1] * Z, Y[2] - U[2] * Z);
for ($ = 0; $ < 3; $++) { var aa = (90 + 120 * $) * b; K.push(Y[0] + V[0] * Math.cos(aa) * I + W[0] * Math.sin(aa) * I, Y[1] + V[1] * Math.cos(aa) * I + W[1] * Math.sin(aa) * I, Y[2] + V[2] * Math.cos(aa) * I + W[2] * Math.sin(aa) * I); }
K.push(Y[0] + U[0] * Z, Y[1] + U[1] * Z, Y[2] + U[2] * Z);
for ($ = 0; $ < 3; $++) { var ba = _ + 1 + $, ca = _ + 1 + ($ + 1) % 3; L.push(_, ca, ba, _ + 4, ba, ca); }
}
N = X - T;
}
return o(K, L);
}
function q(G) { var H = String(G || "").toLowerCase(); return /couro/.test(H) ? (/preto/.test(H) ? "tecido grafite" : "linho natural") : G; }
function r(G, H, I, J) { return { x: G, y: H, z: I, rotX: J.rotX, rotY: J.rotY, rotZ: J.rotZ }; }
function s(G, H, I, J, K, L, M, N, O) {
var P = r(I, J, K, L); P.lod = [N || { v: [], f: [] }, O || { v: [], f: [] }]; if (M.esc) P.esc = M.esc;
G._add(H, M.v, M.f, P);
}
function t(G, H, I, J, K, L, M, N, O) {
O = O || {}; var P, Q = {}; for (P in O) Q[P] = O[P];
L = Math.max(0.02, L); M = Math.max(0.01, M); N = Math.max(0.02, N);
var R = String(O.costura || "simples"); Q.vivo = R === "vivo";
if (Q.vivo) Q.borda = 0;
var S = [0, 1, 2].map(function (W) { return i(L, M, N, Q, W); });
s(G, H, I, J, K, O, S[0], S[1], S[2]);
if (Q.vivo) {
var T = d(O.vivoR, 0.004);
s(G, O.corVivo || H, I, J, K, O, k(S[0].borda, T, O.leve ? 4 : 5, 1), k(S[1].borda, T, 4, 1), null);
if (!O.soCima) s(G, O.corVivo || H, I, J, K, O, k(S[0].bordaB, T, 4, -1), k(S[1].bordaB, T, 4, -1), null);
} else if (R === "pesponto") {
var U = S[0].linha(d(O.recuo, 0.011), O.frente), V = p(U, d(O.passo, O.leve ? 0.024 : 0.014), 0.0011, !O.frente);
if (V.f.length) s(G, q(H), I, J, K, O, V, null, null);
}
return S[0];
}
function u(G, H, I, J, K, L, M, N, O, P) {
var Q = (90 - d(O, 10)) * b, R = Math.sin(Q), S = Math.cos(Q), T = Math.max(0.06, (M - S * N) / R), U = {}, V, W, X, Y, Z; for (V in (P || {})) U[V] = P[V];
for (X = 0; X < 3; X++) { Y = i(L, N, T, U, U.cheia && X ? 0 : 1); Z = -9; for (W = 0; W < Y.v.length; W += 3) Z = Math.max(Z, S * Y.v[W + 1] - R * Y.v[W + 2]); T += (M - R * T / 2 - Z) / R; }
U.rotX = 90 - d(O, 10); U.soCima = true;
return t(G, H, I, J + R * T / 2, K - S * T / 2, L, N, T, U);
}
function v(G, H, I) { var J = (90 - I) * b; return Math.cos(J) * (G - Math.cos(J) * H) / Math.sin(J); }
function w(G, H, I, J, K, L, M, N, O) {
var P = {}, Q; O = O || {}; for (Q in O) P[Q] = O[Q];
P.rotX = 90; P.soCima = !!O.leve; P.cheia = O.cheia && !O.rolo; P.coroa = d(O.coroa, P.cheia ? 0.009 : O.rolo ? 0.007 : 0.014); P.coroaB = 0.004; P.barriga = d(O.barriga, P.cheia ? 0.003 : 0.005); P.canto = d(O.canto, P.cheia ? Math.min(0.03, L * 0.25) : Math.min(0.045, L * 0.32)); P.amassa = d(O.amassa, 0.0012);
if (P.cheia) { P.franzido = d(O.franzido, 0.0007); P.malha = d(O.malha, 0.02); }
if (O.rolo) {
var R = L / 2, S = L * 0.36, T = [], U, V = 16;
var W = Math.min(0.036, S * 0.7), X;
for (U = 0; U <= 3; U++) { X = U * 30 * b; T.push([S - W + Math.cos(X) * W, M / 2 - W + Math.sin(X) * W]); } for (U = 0; U <= 3; U++) { X = (90 + U * 30) * b; T.push([-S + W + Math.cos(X) * W, M / 2 - W + Math.sin(X) * W]); } T.push([-S, 0]);
for (U = 0; U <= V; U++) { var Y = (150 + 240 * U / V) * b; T.push([Math.cos(Y) * R, -M / 2 + R + Math.sin(Y) * R]); }
T.push([S, 0]); P.cont = T; P.pot = 5; P.esp0 = -M / 2 + R; P.esp1 = M / 2 - S;
}
return t(G, H, I, J + M / 2, K, L, N, M, P);
}
function x(G, H, I, J, K, L, M, N, O) {
var P = { coroa: 0.004, coroaB: 0.002, barriga: 0.003, canto: 0.02, borda: 0.012, amassa: 0, leve: true }, Q; for (Q in (O || {})) P[Q] = O[Q];
return t(G, H, I, J, K, L, M, N, P);
}
function y(G, H, I, J, K, L, M, N, O) {
O = O || {}; var P = O.padrao || "botone", Q = d(O.passo, P === "canelado" ? 0.09 : 0.2), R = Math.max(1, Math.round(L / Q)), S = Math.max(1, Math.round(M / (P === "capitone" ? Q * 0.9 : Q))), T = [], U, V;
if (P !== "canelado") for (V = 0; V < S; V++) { var W = P === "capitone" && V % 2; for (U = 0; U < R + (W ? -1 : 0); U++) T.push([-L / 2 + L * (U + 0.5 + (W ? 0.5 : 0)) / R, M * (V + 0.5) / S]); }
var X = L / R, Y = M / S, Z = Math.min(0.045, N * 0.5), _ = Math.min(N * 0.5, d(O.fundo, 0.035));
function $(ca, da) {
var ea = Math.min(ca + L / 2, L / 2 - ca), fa = Math.min(da, M - da), ga = Math.min(ea, fa), ha = ga >= Z ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow(1 - ga / Z, 2))), ia = 0, ja;
if (P === "canelado") { var ka = (ca + L / 2) / X; ia = 1 - Math.pow(Math.abs(Math.sin(Math.PI * ka)), 0.55); return [N * 0.35 + (N * 0.65 - _ * ia) * ha, ia]; }
for (ja = 0; ja < T.length; ja++) { var la = (ca - T[ja][0]) / X, ma = (da - T[ja][1]) / Y, na = la * la + ma * ma; ia = Math.max(ia, Math.exp(-na * 22)); }
if (P === "capitone") { var oa = (ca + L / 2) / X - 0.5, pa = da / Y - 0.5, qa = Math.abs(oa - pa / 2 - Math.round(oa - pa / 2)), ra = Math.abs(oa + pa / 2 - Math.round(oa + pa / 2)); ia = Math.max(ia, 0.55 * Math.exp(-Math.pow(Math.min(qa, ra) / 0.085, 2))); }
return [N * 0.35 + (N * 0.65 - _ * ia) * ha, ia];
}
function aa(ca, da) {
var ea = [], fa = [], ga = [], ha, ia, ja = ca + 1;
for (ia = 0; ia <= da; ia++) for (ha = 0; ha <= ca; ha++) { var ka = -L / 2 + L * ha / ca, la = M * ia / da, ma = $(ka, la); ea.push(ka, la, ma[0]); ga.push(ma[1] > 0.3 ? ma[1] * 0.6 : 0); }
for (ia = 0; ia < da; ia++) for (ha = 0; ha < ca; ha++) { var na = ia * ja + ha; fa.push(na, na + 1, na + ja + 1, na, na + ja + 1, na + ja); }
var oa = ea.length / 3, pa = [];
for (ha = 0; ha < ca; ha++) pa.push(ha); for (ia = 0; ia < da; ia++) pa.push(ia * ja + ca); for (ha = ca; ha > 0; ha--) pa.push(da * ja + ha); for (ia = da; ia > 0; ia--) pa.push(ia * ja);
pa.forEach(function (sa) { ea.push(ea[sa * 3], ea[sa * 3 + 1], 0); ga.push(0.2); });
for (ha = 0; ha < pa.length; ha++) { var qa = (ha + 1) % pa.length; fa.push(pa[ha], oa + ha, oa + qa, pa[ha], oa + qa, pa[qa]); }
for (ha = 1; ha + 1 < pa.length; ha++) fa.push(oa, oa + ha + 1, oa + ha);
var ra = o(ea, fa); ra.esc = ga; return ra;
}
var ba = P === "canelado" ? [R * 6, 6] : [R * 6, S * 6];
while (ba[0] * ba[1] * 2 > d(O.teto, 2600)) { ba[0] = Math.ceil(ba[0] * 0.85); ba[1] = Math.max(4, Math.ceil(ba[1] * 0.85)); }
s(G, H, I, J, K, O, aa(ba[0], ba[1]), aa(Math.max(4, Math.round(ba[0] / 2)), Math.max(3, Math.round(ba[1] / 2))), aa(3, 2));
if (P !== "canelado") T.forEach(function (ca) { var da = $(ca[0], ca[1])[0]; if (O.rotX === -90) { G.elipsoide(H, I + ca[0], J + da + 0.002, K - ca[1], 0.012, 0.006, 0.012, { seg: 8, aneis: 4 }); return; } G.grupo(I, J, K, 0, function () { G.elipsoide(H, ca[0], ca[1], da + 0.002, 0.012, 0.012, 0.006, { seg: 8, aneis: 4 }); }); });
}
function z(G, H, I, J, K) {
var L = [], M = [], N, O, P, Q = H + 1, R = (H + 1) * (I + 1), S = 1e-3, T = [], U = [];
for (O = 0; O <= I; O++) for (N = 0; N <= H; N++) {
var V = N / H, W = O / I, X = G(V, W), Y = G(Math.min(1, V + S), W), Z = G(Math.max(0, V - S), W), _ = G(V, Math.min(1, W + S)), $ = G(V, Math.max(0, W - S));
T.push(X); U.push(l(m([Y[0] - Z[0], Y[1] - Z[1], Y[2] - Z[2]], [_[0] - $[0], _[1] - $[1], _[2] - $[2]])));
}
for (P = 1; P >= -1; P -= 2) for (O = 0; O <= I; O++) for (N = 0; N <= H; N++) {
var aa = O * Q + N, ba = typeof J === "function" ? J(N / H, O / I) : J, ca = Math.min(N, H - N, O, I - O);
if (K && ca === 0) ba *= 0.45;
L.push(T[aa][0] + U[aa][0] * P * ba / 2, T[aa][1] + U[aa][1] * P * ba / 2, T[aa][2] + U[aa][2] * P * ba / 2);
}
for (O = 0; O < I; O++) for (N = 0; N < H; N++) { var da = O * Q + N; M.push(da, da + 1, da + Q + 1, da, da + Q + 1, da + Q); M.push(R + da, R + da + Q + 1, R + da + 1, R + da, R + da + Q, R + da + Q + 1); }
function ea(fa, ga) { M.push(fa, R + fa, R + ga, fa, R + ga, ga); }
for (N = 0; N < H; N++) { ea(N + 0, N + 1); ea(I * Q + N + 1, I * Q + N); }
for (O = 0; O < I; O++) { ea((O + 1) * Q, O * Q); ea(O * Q + H, (O + 1) * Q + H); }
return o(L, M);
}
function A(G, H, I, J, K, L, M) {
M = M || {}; var N = M.n1 || [Math.max(3, Math.round(J / 2)), Math.max(2, Math.round(K / 2))], O = M.n2 || [Math.max(2, Math.round(J / 4)), Math.max(1, Math.round(K / 4))];
s(G, H, d(M.x, 0), d(M.y, 0), d(M.z, 0), M, z(I, J, K, L, M.macia), z(I, N[0], N[1], L, M.macia), z(I, O[0], O[1], L, M.macia));
}
function B(G, H, I) {
var J = a.Mob ? a.Mob.cena() : require("./mobgeo.js").cena(); I(J);
function K(L) { var M = [], N, O; for (N = 0; N + 2 < L.length; N += 3) { O = H(L[N], L[N + 1], L[N + 2]); M.push(O[0], O[1], O[2]); } return M; }
J.ordem.forEach(function (L) { var M = J.grupos[L], N = { x: 0, y: 0, z: 0 }; if (M.esc) N.esc = M.esc; if (M.lod) N.lod = M.lod.map(function (O) { return { v: K(O.v), f: O.f, esc: O.esc }; }); G._add(M.material, K(M.v), M.f, N); });
}
function C(G, H, I, J, K) {
var L = [], M = [], N = [], O, P, Q, R = [], S = J + 1;
function T(aa) { return 1 - 0.07 * (1 - aa * aa); }
for (Q = 1; Q >= -1; Q -= 2) for (P = 0; P <= J; P++) for (O = 0; O <= J; O++) {
var U = -Math.cos(Math.PI * O / J), V = -Math.cos(Math.PI * P / J), W = U * T(V) * G / 2, X = V * T(U) * H / 2;
var Y = Math.pow((1 - Math.pow(Math.abs(U), 2.4)) * (1 - Math.pow(Math.abs(V), 2.4)), 0.62), Z = 0.004 * Math.sin(U * 6 + K) * Math.sin(V * 5 + K * 2) * Y;
L.push(W, X + H / 2, Q * (I / 2 * Y + Z)); N.push(Y < 0.05 ? 0.4 : 0);
}
for (Q = 0; Q < 2; Q++) for (P = 0; P < J; P++) for (O = 0; O < J; O++) { var _ = Q * S * S + P * S + O; if (!Q) M.push(_, _ + 1, _ + S + 1, _, _ + S + 1, _ + S); else M.push(_, _ + S + 1, _ + 1, _, _ + S, _ + S + 1); }
var $ = o(L, M); $.esc = N;
for (O = 0; O < J; O++) R.push([0, O]); for (P = 0; P < J; P++) R.push([P, J]); for (O = J; O > 0; O--) R.push([J, O]); for (P = J; P > 0; P--) R.push([P, 0]);
$.borda = R.map(function (aa) { var ba = (aa[0] * S + aa[1]) * 3; return [L[ba], L[ba + 1], 0]; });
return $;
}
function D(G, H, I, J, K, L, M, N) {
N = N || {}; var O = d(N.esp, Math.min(L, M) * 0.34), P = a.PanoPeca || (typeof require === "function" ? require("./panopeca.js") : null), Q = d(N.semente, 1);
var R = P && P.cheio(L / M > 1.2 ? "travesseiro" : "almofada", L - 0.008, M - 0.008, O, Q, 2);
if (R) { s(G, H, I, J + 0.004, K, N, R, P.cheio(L / M > 1.2 ? "travesseiro" : "almofada", L - 0.008, M - 0.008, O, Q, 2.6), P.cheio(L / M > 1.2 ? "travesseiro" : "almofada", L - 0.008, M - 0.008, O, Q, 6)); if (!N.corVivo) return; }
var S = [8, 5, 3].map(function (T) { return C(L - 0.008, M - 0.008, O, T, Q); });
if (!R) s(G, H, I, J + 0.004, K, N, S[0], S[1], S[2]);
s(G, N.corVivo || H, I, J + 0.004, K, N, E(S[0].borda, 0.0035, 4), null, null);
}
function E(G, H, I) {
var J = G.map(function (N) { return [N[0], 0, N[1]]; }), K = k(J, H, I), L = [], M;
for (M = 0; M < K.v.length; M += 3) L.push(K.v[M], K.v[M + 2], -K.v[M + 1]);
return o(L, K.f);
}
var F = { almofada: t, encosto: u, fundoEncosto: v, braco: w, corpo: x, painel: y, travesseiro: D, folha: A, deforma: B, _malhaFolha: z, linhaDe: q,
_malhaAlmofada: i, _malhaCordao: k, _malhaPontos: p, _volume: n };
a.Estofado = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
