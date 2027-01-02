/*RA:064a9193a40b8c579db8bef824cf2f55:363e26f7f59c9b91f02fc554acb7cebc*/
(function (a) {
"use strict";
var b = a.FamiliaPlanta || (typeof require !== "undefined" ? require("./familiaplanta.js") : null), c = b._h;
var d = c.num, e = c.cl, f = c.so, g = c.di, h = c.ve, i = c.pe, j = c.vt, k = c.un, l = c.lado, m = c.gira, n = c.sorte, o = c.nova, p = c.poe, q = Math.PI * 2;
function r(F, G, H, I, J, K, L, M) {
var N = [], O = F, P, Q = Math.PI / 180; for (P = 0; P <= K; P++) { var R = P / K, S = (H - I * Math.pow(R, L || 1.5)) * Q, T = G + (M || 0) * R, U = [Math.cos(T), 0, Math.sin(T)], V = [U[0] * Math.cos(S), Math.sin(S), U[2] * Math.cos(S)], W = [-U[0] * Math.sin(S), Math.cos(S), -U[2] * Math.sin(S)]; N.push({ p: O, d: V, n: W, x: k(j(V, W)), t: R }); O = f(O, h(V, J / K)); } return N; }
function s(F, G) { var H = e(G, 0, 1) * (F.length - 1), I = Math.min(F.length - 2, Math.floor(H)), J = H - I, K = F[I], L = F[I + 1]; function M(N, O) { return f(h(N, 1 - J), h(O, J)); } return { p: M(K.p, L.p), d: k(M(K.d, L.d)), n: k(M(K.n, L.n)), x: k(M(K.x, L.x)), t: G }; }
function t(F, G, H) {
var I = F.v.length / 3, J = G.length - 1, K = d(H.fase, 0), L = Math.sqrt(i(g(G[J].p, G[0].p), g(G[J].p, G[0].p))), M;
G.forEach(function (Q, R) {
var S = Math.max(0.0004, H.larg(Q.t) / 2), T = d(H.dobra, 0.2), U = H.onda ? Math.sin(Q.t * 19 + K * 6) * H.onda * S : 0, V = typeof H.esc === "function" ? H.esc(Q.t) : d(H.esc, 0), W = [H.bal ? H.bal(Q.t) : 0, K, d(H.treme, 0.5) * L * Q.t * Q.t], X = d(H.grosso, 0.0008) * (H.larg(Q.t) > 0.002 ? 1 : 0.4), Y = H.fora || [0, 0, 0];
var Z = f(Q.p, f(h(Q.x, -S), h(Q.n, T * S + U))), _ = f(Q.p, f(h(Q.x, S), h(Q.n, T * S - U))), $ = Q.p, aa = f(Q.p, h(Q.n, -X));
p(F, Z, k(f(f(Q.n, h(Q.x, T)), Y)), 0, Q.t, V, W); p(F, $, k(f(Q.n, Y)), 0.5, Q.t, V + 0.05, W); p(F, _, k(f(f(Q.n, h(Q.x, -T)), Y)), 1, Q.t, V, W);
var ba = h(Q.n, -1); p(F, Z, k(f(f(ba, h(Q.x, -0.5)), Y)), 0, Q.t, V + 0.08, W); p(F, aa, k(f(ba, Y)), 0.5, Q.t, V + 0.08, W); p(F, _, k(f(f(ba, h(Q.x, 0.5)), Y)), 1, Q.t, V + 0.08, W);
});
for (M = 0; M < J; M++) { var N = I + M * 6, O = N + 6; F.f.push(N, O + 1, O, N, N + 1, O + 1, N + 1, O + 2, O + 1, N + 1, N + 2, O + 2, N + 3, O + 3, O + 4, N + 3, O + 4, N + 4, N + 4, O + 4, O + 5, N + 4, O + 5, N + 5); }
var P = I + J * 6; F.f.push(I, I + 4, I + 1, I + 1, I + 4, I + 2, P, P + 1, P + 4, P + 1, P + 2, P + 4);
}
function u(F, G, H, I, J) {
J = J || {}; var K = l(G[0].d), L = F.v.length / 3, M = I + 1, N = 0, O, P, Q = H(0, 0), R = Math.max(1, Math.round(q * Q / 0.16)) * 0.16;
G.forEach(function (V, W) { if (W) { var X = g(V.p, G[W - 1].p); N += Math.sqrt(i(X, X)); } var Y = k(g(K, h(V.d, i(K, V.d)))), Z = j(V.d, Y), _ = H(V.t, N), $ = J.esc ? J.esc(V.t, N) : 0, aa = [J.bal ? J.bal(V.t) : 0, d(J.fase, 0), 0]; K = Y;
for (P = 0; P <= I; P++) { var ba = q * (P % I) / I, ca = f(h(Y, Math.cos(ba)), h(Z, Math.sin(ba))); p(F, f(V.p, h(ca, _)), ca, P / I * R, N, $, aa); } });
for (O = 0; O + 1 < G.length; O++) for (P = 0; P < I; P++) { var S = L + O * M, T = S + M; F.f.push(S + P, T + P + 1, T + P, S + P, S + P + 1, T + P + 1); }
var U = L + (G.length - 1) * M; for (P = 1; P + 1 < I; P++) F.f.push(L, L + P + 1, L + P, U, U + P, U + P + 1);
}
function v(F, G, H, I) { var J = [], K; for (K = 0; K <= I; K++) J.push({ p: f(F, h(G, H * K / I)), d: G, t: K / I }); return J; }
function w(F, G, H, I, J) { return r(F, G, 90 - H, -H * 0.9, I, J, 1); }
function x(F, G) {
var H = n(d(F.semente, 7)), I = o(), J = o(), K = o(), L = o(), M = o(), N = Math.round(d(F.hastes, 1)), O, P, Q, R = F.altura, S = [1, 0.55, 0.28 / d(F.longe, 1)][G], T = [1, 1.7, 3.1 * d(F.longe, 1)][G];
for (O = 0; O < N; O++) {
var U = H(0, q), V = N > 1 ? d(F.touceira, 0.35) * Math.sqrt((O + 0.3) / N) : 0, W = O * 2.39996, X = R * (O ? H(d(F.menor, 0.35), 1) : 1), Y = [Math.cos(W) * V, 0, Math.sin(W) * V], Z = N > 1 ? H(3, 13) * V / d(F.touceira, 0.35) : H(0, d(F.inclina, 2)), _ = w(Y, N > 1 ? W : U, Z, Math.max(0.05, X), [Math.max(4, Math.min(60, Math.round(X / d(F.anel, 0.12) * 2))), 8, 4][G]), $ = F.diam / 2 * (O ? H(0.75, 1) : 1), aa = d(F.anel, 0.12), ba = function (Sa) { var Ta = Sa * X / (R + F.comp * 0.5); return Ta * Ta * d(F.mole, 0.5); };
u(I, _, function (Sa, Ta) { var Ua = 1 + d(F.barriga, 0) * Math.sin(Math.PI * e((Sa - 0.08) / 0.8, 0, 1)) + d(F.pe, 0.35) * Math.exp(-Ta / (F.diam * 0.9)); return $ * Ua * (1 - d(F.afina, 0.15) * Sa) * (G === 0 && F.anel ? (Math.round(Ta / aa * 2) % 2 ? 1.035 : 0.975) : 1); }, [N > 1 ? 9 : 18, N > 1 ? 6 : 10, 5][G], { bal: ba, esc: function (Sa, Ta) { return (G === 0 && F.anel && Math.round(Ta / aa * 2) % 2 === 0 ? 0.3 : 0.04) + (Sa > 0.97 ? 0.3 : 0); } });
var ca = _[_.length - 1], da = ba(1), ea = ca.p;
if (F.palmito) { var fa = v(f(ca.p, h(ca.d, -0.01)), ca.d, F.palmito, [8, 4, 2][G]), ga = d(F.diamPalmito, F.diam * 0.95) / 2; u(K, fa, function (Sa) { return ga * (O ? 0.85 : 1) * (1.06 - 0.62 * Sa * Sa - (Sa < 0.06 ? 0.1 : 0)); }, [N > 1 ? 8 : 14, 7, 5][G], { bal: function () { return da; }, esc: function (Sa) { return 0.1 * (1 - Sa); } }); ea = fa[fa.length - 1].p; ea = f(ea, h(ca.d, -F.palmito * 0.12)); }
if (F.saia && G < 2) for (P = 0; P < F.saia; P++) { var ha = P * 2.39996, ia = 1 - P / F.saia, ja = s(_, 1 - d(F.saiaAlt, 0.3) * (1 - ia)), ka = [Math.cos(ha), 0, Math.sin(ha)], la = f(ja.p, h(ka, $ * 0.9)); u(I, r(la, ha, 62, -14, H(0.12, 0.22) * d(F.saiaTam, 1), 2), function (Sa) { return $ * 0.2 * (1 - 0.45 * Sa); }, 4, { bal: function () { return da; }, esc: function (Sa) { return 0.35 * (1 - Sa); } }); }
var ma = Math.round(F.folhas * (O ? H(0.7, 1) : 1)), na = O ? 0.7 + 0.3 * X / R : 1;
for (P = 0; P < ma; P++) {
var oa = (P + 0.5) / ma, pa = P * 2.39996 + U + H(-0.15, 0.15), qa = d(F.elevMax, 82) - (d(F.elevMax, 82) - d(F.elevMin, -25)) * Math.pow(oa, d(F.coroa, 0.9)) + H(-5, 5), ra = F.comp * na * H(0.88, 1.06) * (oa < 0.12 ? 0.75 : 1), sa = d(F.arco, 60) * H(0.8, 1.2) * (0.55 + 0.45 * Math.sin(Math.PI * e(oa + 0.2, 0, 1))), ta = f(ea, f(h([Math.cos(pa), 0, Math.sin(pa)], $ * d(F.soltaR, 0.5)), [0, d(F.soltaY, 0) * oa * ra, 0])), ua = H(), va = r(ta, pa, qa, sa, ra, [14, 8, 4][G], 1.6, H(-0.25, 0.25)), wa = e(0.3 * oa + 0.06, 0, 0.6);
var xa = function (Sa) { return da + d(F.balF, 0.55) * Sa * Sa; }, ya = d(F.peciolo, 0.18), za = F.secas && oa > 1 - F.secas, Aa = za ? L : J;
if (F.leque) y(F, G, Aa, za ? L : M, va, ta, ra, ua, xa, wa, H, na);
else {
u(M, va.filter(function (Sa, Ta) { return G < 1 || Ta % 2 === 0; }), function (Sa) { return d(F.raquis, 0.018) * na * (1 - 0.88 * Sa) * (Sa < 0.04 ? 1.5 : 1); }, [5, 4, 3][G], { bal: xa, fase: ua, esc: function (Sa) { return wa * (1 - Sa); } });
var Ba = Math.round(F.pinas * S), Ca = { H: 1, rx: F.comp, ry: F.comp, centro: ea, bal: 0 };
for (Q = 0; Q < Ba; Q++) for (var Da = -1; Da <= 1; Da += 2) {
var Ea = ya + (1 - ya) * (Q + 0.5 + Da * 0.12) / Ba, Fa = s(va, Ea), Ga = (Ea - ya) / (1 - ya), Ha = Math.pow(Math.sin(Math.PI * e(0.14 + 0.82 * Ga, 0, 1)), 0.55), Ia = F.pina * na * Ha * H(0.9, 1.08), Ja = d(F.plumosa, 0), Ka = d(F.vPina, 25) + Ja * [-50, 20, 65, -15, 42][(Q + (Da > 0 ? 2 : 0)) % 5] + H(-5, 5), La = Ka * Math.PI / 180, Ma = d(F.frente, 0.55) + 0.75 * Ga * Ga, Na = k(f(h(Fa.x, Da * Math.cos(La)), h(Fa.n, Math.sin(La)))), Oa = k(f(Na, h(Fa.d, Ma))), Pa = k(j(Da > 0 ? Oa : Fa.d, Da > 0 ? Fa.d : Oa)); if (i(Pa, Fa.n) < 0) Pa = h(Pa, -1);
Ca.bal = xa(Ea); var Qa = e(d(F.cai, 0.35) * H(0.7, 1.3) + (oa > 0.6 ? 0.1 : 0), 0, 0.9), Ra = k(f(Oa, [0, -Qa * 0.5, 0])); Pa = k(g(Pa, h(Ra, i(Pa, Ra))));
c.foliolo(Aa, Ca, Fa.p, Ra, Pa, Ia, d(F.larguraPina, 0.03) * na * T, d(F.dobraPina, 0.3), wa + 0.1 * (1 - Ga) + H(-0.07, 0.07), Qa * 0.55, G ? 0 : 1, ua + Q * 0.013, 0.38);
}
}
}
}
return { tronco: I, palmito: K, raquis: M, folha: J, seca: L };
}
function y(F, G, H, I, J, K, L, M, N, O, P, Q) {
var R = d(F.peciolo, 0.5), S = J.filter(function (na) { return na.t <= R + 0.08; }), T = s(J, R), U = Math.round(F.pinas * [1, 0.6, 0.35 / d(F.longe, 1)][G]), V, W = d(F.abre, 300) * Math.PI / 180, X = L * (1 - R);
if (S.length < 2) S = [J[0], T]; S = S.map(function (na) { return { p: na.p, d: na.d, t: na.t / R }; }); S[S.length - 1] = { p: f(T.p, h(T.d, 0.01)), d: T.d, t: 1 };
u(I, S, function (na) { return d(F.raquis, 0.016) * Q * (1.35 - 0.6 * na); }, [5, 4, 3][G], { bal: function (na) { return N(na * R); }, fase: M, esc: function (na) { return O * (1.1 - na); } });
var Y = k(f(T.n, h(T.d, -d(F.empina, 0.15))));
for (V = 0; V < U; V++) { var Z = W * ((V + 0.5) / U - 0.5), _ = m(T.d, Y, Z), $ = Math.cos(Z), aa = X * (0.72 + 0.28 * Math.cos(Z * 0.55)) * P(0.95, 1.04), ba = d(F.junto, 0.45), ca = [5, 3, 2][G], da, ea = [], fa = f(T.p, h(T.d, 0)), ga = W / U, ha = k(j(_, Y)), ia = d(F.copo, 0.25);
for (da = 0; da <= ca; da++) { var ja = da / ca, ka = d(F.pende, 0.6) * Math.pow(Math.max(0, ja - ba) / (1 - ba + 0.001), 1.6) * P(0.8, 1.2), la = k(f(f(_, h(Y, ia * (1 - ja))), [0, -ka, 0])), ma = k(g(Y, h(la, i(Y, la)))); ea.push({ p: fa, d: la, n: ma, x: k(j(la, ma)), t: ja }); fa = f(fa, h(la, aa / ca)); }
t(H, ea, { larg: F.larguraSeg ? function (na) { return F.larguraSeg * [1, 1.5, 2.6][G] * Q * (na < 0.12 ? 0.35 + 5.4 * na : na < 0.8 ? 1 : 1 - 0.75 * Math.pow((na - 0.8) / 0.2, 1.5)); } : (function (na) { return function (oa) { var pa = 2 * Math.tan(Math.min(0.5, ga / 2)) * na * Math.min(oa, ba) * 1.03; return oa > ba ? pa * (1 - Math.pow((oa - ba) / (1 - ba), 1.25)) : pa; }; })(aa), dobra: d(F.dobraPina, 0.35), grosso: 0.0012, fase: M + V * 0.01, bal: function (na) { return N(R + (1 - R) * na); }, treme: 0.35, esc: function (na) { return O + 0.18 * (1 - na) + (V % 2) * 0.04; }, fora: [0, 0.15, 0] }); }
}
function z(F, G, H) { return function (I) { if (I < H) return G * 0.09; var J = (I - H) / (1 - H); if (F === "lanca") return G * Math.pow(Math.sin(Math.PI * Math.pow(e(J * 0.97 + 0.02, 0, 1), 0.72)), 0.8); if (F === "remo") return G * Math.pow(Math.max(0, Math.sin(Math.PI * e(0.04 + J * 0.95, 0, 1))), 0.42); if (F === "agave") return G * (J < 0.55 ? 0.62 + 0.38 * Math.sin(Math.PI / 2 * J / 0.55) : Math.cos(Math.PI / 2 * (J - 0.55) / 0.45)); return G * (J < 0.1 ? 0.6 + 4 * J : J < 0.55 ? 1 : 1 - Math.pow((J - 0.55) / 0.45, 1.6)); }; }
function A(F, G) {
var H = n(d(F.semente, 7)), I = o(), J = o(), K = o(), L = o(), M = o(), N = Math.round(d(F.hastes, 1)), O, P, Q = F.altura, R = d(F.raio, 0.3), S = [1, 0.6, 0.3][G], T = [1, 1.5, 2.6][G];
for (O = 0; O < N; O++) {
var U = O * 2.39996 + 0.4, V = N > 1 ? R * Math.sqrt((O + 0.15) / N) : 0, W = [Math.cos(U) * V, 0, Math.sin(U) * V], X = d(F.caule, 0) * (O ? H(0.45, 1) : 1), Y = { p: W, d: [0, 1, 0] }, Z = Math.pow(X / Q, 2) * 0.3;
if (X > 0.03) { var _ = w(W, U, H(2, 14), X, [10, 5, 3][G]); u(I, _, function (ta) { return F.diam / 2 * (1 - 0.25 * ta); }, [8, 6, 4][G], { bal: function (ta) { return Z * ta * ta; }, esc: function () { return 0.15; } }); Y = _[_.length - 1]; }
var $ = Math.max(3, Math.round(F.folhas * S * (O ? H(0.75, 1.1) : 1))), aa = F.leque ? d(F.azimute, 0) + (N > 1 ? H(-0.9, 0.9) : 0) : H(0, q), ba = O ? H(0.72, 1) : 1;
for (P = 0; P < $; P++) {
var ca = (P + 0.5) / $, da, ea, fa = F.comp * ba * H(0.82, 1.08), ga = H(), ha = d(F.pe, 0.02), ia;
if (F.leque) { var ja = P % 2 ? 1 : -1, ka = (Math.floor(P / 2) + 0.6) / ($ / 2); da = aa + (ja > 0 ? 0 : Math.PI) + H(-0.05, 0.05) * d(F.solto, 1); ea = 88 - ka * d(F.abre, 75); ia = f(Y.p, [Math.cos(da) * ka * ha * 2, X ? -ka * d(F.passo, 0) * $ / 2 : 0, Math.sin(da) * ka * ha * 2]); }
else { da = aa + P * 2.39996 + H(-0.2, 0.2); ea = d(F.elevMax, 85) - (d(F.elevMax, 85) - d(F.elevMin, 20)) * Math.pow(ca, d(F.coroa, 0.8)) + H(-6, 6); ia = f(Y.p, [Math.cos(da) * ha * ca, -d(F.sobe, 0) * ca, Math.sin(da) * ha * ca]); fa *= ca < 0.15 ? d(F.nova, 0.7) : 1; }
var la = r(ia, da, ea, d(F.arco, 60) * H(0.7, 1.3), fa, [d(F.seg, 10), 7, 3][G], d(F.pot, 1.8), H(-0.2, 0.2) * d(F.solto, 1)), ma = d(F.escuro, 0.35), na = function (ta) { return Z + d(F.balF, 0.4) * fa * ta * ta; }, oa = d(F.peciolo, 0), pa = F.larg * ba * T * H(0.88, 1.1);
var qa = la.filter(function (ta) { return ta.t <= oa + 0.12; }); if (qa.length < 2) qa = [la[0], s(la, oa)];
if (F.lobos && G < 2) qa = la;
if (oa) u(M, qa, function (ta) { return d(F.diamPec, 0.012) * (1.2 - (F.lobos ? 1.05 : 0.9) * ta) * (1 + d(F.bainha, 0) * Math.exp(-ta * 9)); }, [6, 4, 3][G], { bal: na, fase: ga, esc: function (ta) { return ma * (1 - ta); } });
var ra = oa ? la.filter(function (ta) { return ta.t >= oa - 0.02; }) : la; if (oa) ra = [s(la, oa)].concat(la.filter(function (ta) { return ta.t > oa + 0.02; }));
if (F.vira) { var sa = F.vira * Math.PI / 180 * (H() < 0.5 ? 1 : -1) * H(0.75, 1.1); ra = ra.map(function (ta) { var ua = sa * e((ta.t - oa) / 0.1, 0, 1); return { p: ta.p, d: ta.d, t: ta.t, n: m(ta.n, ta.d, ua), x: m(ta.x, ta.d, ua) }; }); }
if (F.lobos) B(F, G, J, s, la, oa, fa, pa, ga, na, ma, H);
else if (ra.length > 1) t(J, ra, { larg: (function (ta) { return function (ua) { return ta(Math.max(ua, oa)); }; })(z(F.perfil, pa, oa)), dobra: d(F.dobra, 0.25), grosso: d(F.grosso, 0.0008), fase: ga, bal: na, treme: d(F.treme, 0.25), onda: G ? 0 : F.onda, esc: function (ta) { return e(ma * Math.pow(1 - ta, 1.5) + 0.08 * ca, 0, 0.85); }, fora: [0, d(F.luz, 0.3), 0] });
}
if (F.flores && F.florir) C(F, G, K, L, M, Y, U, H, O, Z);
}
return { tronco: I, folha: J, raquis: M, flor: K, flor2: L };
}
function B(F, G, H, I, J, K, L, M, N, O, P, Q) {
var R = F.lobos, S, T, U = [9, 3, 2][G], V = G ? 0 : d(F.recorte, 0), W = L * (1 - K);
function X(ka) { return O(ka); }
var Y = J.filter(function (ka) { return ka.t > K; }); if (Y.length > 1) t(H, [s(J, K)].concat(Y), { larg: function (ka) { var la = e((ka - K) / (1 - K), 0, 1); return M * 0.3 * Math.sin(Math.PI * (0.12 + 0.86 * la)); }, dobra: 0.15, grosso: 0.001, fase: N, bal: X, treme: 0.1, esc: 0.1, fora: [0, 0.3, 0] });
for (S = 0; S < R; S++) for (T = -1; T <= 1; T += 2) { var Z = S / (R - 0.4), _ = K + (1 - K) * (0.02 + 0.9 * Z), $ = s(J, _), aa = -0.75 + 1.75 * Z, ba = k(f(h($.x, T * Math.cos(aa)), h($.d, Math.sin(aa)))), ca = M * 0.62 * (S === 0 ? 0.8 : Math.pow(Math.sin(Math.PI * (0.2 + 0.68 * (1 - Z))), 0.6)) * Q(0.92, 1.06), da = [], ea = $.p, fa; if (Z > 0.9) ca *= 0.8;
for (fa = 0; fa <= U; fa++) { var ga = fa / U, ha = k(f(f(ba, h($.d, 0.3 * ga)), [0, -0.5 * ga * ga, 0])), ia = k(g(f($.n, h(ba, -0.1)), h(ha, i(f($.n, h(ba, -0.1)), ha)))); da.push({ p: ea, d: ha, n: ia, x: k(j(ha, ia)), t: ga }); ea = f(ea, h(ha, ca / U)); }
var ja = W * 1.02 / R; t(H, da, { larg: function (ka) { return ja * (1 - V * (ka > 0.15 && ka < 0.95 ? 0.5 - 0.5 * Math.cos(ka * 9 * Math.PI) : 0)) * (ka < 0.2 ? 1.05 : ka < 0.75 ? 0.82 : 0.82 * Math.sqrt(Math.max(0, 1 - Math.pow((ka - 0.75) / 0.25, 2)))); }, dobra: 0.12, grosso: 0.001, fase: N, bal: (function (ka) { return function () { return X(ka); }; })(_), treme: 0.2, onda: G ? 0 : 0.18, esc: function (ka) { return 0.05 + 0.1 * (1 - ka); }, fora: [0, 0.3, 0] }); }
}
function C(F, G, H, I, J, K, L, M, N, O) {
var P, Q = Math.round(F.flores * F.florir + (N ? M() * 0.8 : 0.5)), R, S; if (G > 1) Q = Math.ceil(Q / 2);
for (P = 0; P < Q; P++) {
var T = M(0, q), U = M(), V = d(F.hasteFlor, 0.6) * M(0.82, 1.1), W = r(f(K.p, [M(-0.02, 0.02), 0, M(-0.02, 0.02)]), T, M(68, 86), d(F.arcoFlor, 14), V, [8, 4, 3][G], 2), X = W[W.length - 1], Y = function (ia) { return O + 0.45 * V * ia * ia; }, Z = function () { return Y(1); };
u(J, W, function (ia) { return d(F.diamHaste, 0.004) * (1.1 - 0.4 * ia); }, [5, 4, 3][G], { bal: Y, fase: U });
if (F.flor === "pluma") {
var _ = r(X.p, T, d(F.caiPluma, 60), 60, d(F.pluma, 0.22), [18, 7, 3][G], 1.4), $ = d(F.pelo, 0.035); u(H, _, function (ia) { return 0.0045 * (1 - 0.7 * ia); }, 4, { bal: Z, fase: U, esc: function () { return 0.25; } });
for (R = 0; R < _.length - 1; R++) for (S = 0; S < [13, 8, 5][G]; S++) { var aa = s(_, (R + M()) / (_.length - 1)), ba = k(f(h(m(aa.x, aa.d, S * 2.4 + R), 1), h(aa.d, 0.95))), ca = $ * M(0.7, 1.15) * (1 - 0.45 * aa.t); c.foliolo(H, { H: 1, rx: 1, ry: 1, centro: X.p, bal: Y(1) }, aa.p, ba, l(ba), ca, [0.0016, 0.004, 0.009][G], 0.3, 0.05, 0.25, 0, U, 0.3); }
} else if (F.flor === "estrelitzia") {
var da = r(X.p, T, 8, -6, 0.17, 4); t(J, da, { larg: function (ia) { return 0.034 * (1 - ia * ia) * (ia < 0.1 ? 0.7 : 1); }, dobra: 1.1, grosso: 0.006, bal: Z, fase: U, treme: 0 });
for (R = 0; R < 5; R++) t(H, r(f(X.p, h(da[0].d, 0.012 + R * 0.012)), T + M(-0.35, 0.35), 96 - R * 15 + M(-5, 5), -8, 0.12 * M(0.85, 1.1), 3), { larg: function (ia) { return 0.021 * Math.pow(Math.sin(Math.PI * (0.1 + 0.88 * ia)), 0.8); }, dobra: 0.45, grosso: 0.001, bal: Z, fase: U, treme: 0 });
for (R = 0; R < 2; R++) t(I, r(f(X.p, h(da[0].d, 0.03 + R * 0.03)), T, 34 + R * 20, 8, 0.1, 3), { larg: function (ia) { return 0.012 * (ia < 0.6 ? 0.5 : 1.3 * (1 - (ia - 0.6) / 0.4)); }, dobra: 0.5, grosso: 0.002, bal: Z, fase: U, treme: 0 });
} else if (F.flor === "espata") {
t(H, r(X.p, T + Math.PI, 66, -24, d(F.petala, 0.13), [6, 4, 3][G], 1.3), { larg: function (ia) { return d(F.petala, 0.13) * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(0.05 + 0.94 * ia, 0.75)), 0.75); }, dobra: 0.45, grosso: 0.001, bal: Z, fase: U, treme: 0 }); u(I, r(X.p, T, 82, 4, 0.055, 4), function (ia) { return 0.0058 * (ia > 0.9 ? 0.6 : 1); }, 7, { bal: Z, fase: U });
} else {
var ea = d(F.petalas, 6), fa = X.p; for (R = 0; R < ea; R++) { var ga = R % 2, ha = R * q / ea + T; t(H, r(f(fa, [Math.cos(ha) * 0.002, 0, Math.sin(ha) * 0.002]), ha, 42, 52, d(F.petala, 0.035) * (ga ? 0.85 : 1), [4, 3, 2][G]), { larg: function (ia) { return d(F.petala, 0.035) * (ga ? 0.5 : 0.72) * Math.pow(Math.sin(Math.PI * (0.06 + 0.9 * ia)), 0.7); }, dobra: 0.15, grosso: 0.0006, bal: Z, fase: U, treme: 0, fora: [0, 0.4, 0] }); }
for (R = 0; R < 3; R++) t(I, r(fa, R * q / 3 + T + 0.5, 66, 20, d(F.petala, 0.035) * 0.5, 2), { larg: function (ia) { return d(F.petala, 0.035) * 0.22 * (1 - 0.5 * ia); }, dobra: 0.2, grosso: 0.0006, bal: Z, fase: U, treme: 0 });
}
}
}
function D(F, G) {
var H = d(F.lado, 0.5), I = n(d(F.semente, 3)), J = o(), K = o(), L = o(), M = Math.round(F.porM2 * H * H * [1, 0.5, 0.2][G]), N, O, P = [1, 1.4, 2.2][G];
for (N = 0; N < M; N++) {
var Q = I(-H / 2, H / 2), R = I(-H / 2, H / 2), S = I(0, q), T = F.altura * I(0.45, 1), U = I(), V = e(0.75 * (1 - T / F.altura), 0, 0.6), W = r([Q, 0, R], S, I(62, 88), F.tipo === "trevo" ? 20 : 45, T * 1.08, [3, 2, 1][G], 1.3), X = W[W.length - 1], Y = function (ia) { return 0.12 * F.altura * ia * ia; };
if (G < 2) u(L, W, function () { return d(F.haste, 0.001); }, 3, { bal: Y, fase: U, esc: function () { return 0.5; } });
if (F.tipo === "trevo") { var Z = k([I(-0.35, 0.35), 1, I(-0.35, 0.35)]), _ = k(j(Z, [Math.cos(S), 0, Math.sin(S)])), $ = { H: 1, rx: 1, ry: 1, centro: [Q, -0.5, R], bal: Y(1) }; for (O = 0; O < 4; O++) { var aa = m(_, Z, [-0.55, 0.55, 2.35, 3.93][O] + I(-0.12, 0.12)); c.foliolo(J, $, f(X.p, h(aa, 0.002)), k(f(aa, [0, I(-0.25, 0.1), 0])), Z, F.folha * I(0.8, 1.1) * P, F.larg * P, 0.12, V, 0.12, G ? 0 : 2, U, 0.58); } }
else for (O = 0; O < [7, 5, 3][G]; O++) { var ba = 0.3 + 0.7 * (O + 1) / [7, 5, 3][G], ca = s(W, ba), da = F.folha * I(0.75, 1.1) * (ba > 0.95 ? 0.7 : 1); t(J, r(ca.p, S + (O % 2) * Math.PI + I(-0.5, 0.5), 62 - 30 * (1 - ba) + I(-10, 10), 45, da, [4, 2, 1][G]), { larg: function (ia) { return F.larg * P * (ia < 0.15 ? 0.75 + 1.6 * ia : Math.pow(1 - Math.pow((ia - 0.15) / 0.86, 1.8), 0.8)); }, dobra: 0.55, grosso: 0.0012, fase: U, bal: function () { return Y(ba); }, treme: 0.1, esc: function (ia) { return e(0.7 * (1 - ba) + 0.15 * (1 - ia), 0, 0.7); }, fora: [0, 0.3, 0] }); }
if (F.florir && I() < F.florir * d(F.flores, 0.1)) { var ea = F.tipo === "trevo" ? [Q, F.altura * I(0.95, 1.2), R] : f(X.p, [0, 0.01, 0]), fa = k([I(-0.5, 0.5), 1, I(-0.5, 0.5)]), ga = l(fa); if (F.tipo === "trevo" && G < 2) u(L, r([Q, 0, R], S, 90, 0, ea[1], 2), function () { return 0.0007; }, 3, { bal: Y, fase: U }); for (O = 0; O < 3; O++) { var ha = k(f(m(ga, fa, O * 2.094), h(fa, 0.35))); c.foliolo(K, { H: 1, rx: 1, ry: 1, centro: [Q, -0.5, R], bal: Y(1) }, ea, ha, k(g(fa, h(ha, i(fa, ha)))), F.flor * 0.55 * P, F.flor * 0.55 * P, 0.12, 0, 0.1, G ? 0 : 1, U, 0.6); } }
}
return { folha: J, flor: K, raquis: L };
}
var E = { forracao: D, VERSAO: 1, palmeira: x, roseta: A, curva: r, fita: t, cano: u };
a.PlantaFormas = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : this);
