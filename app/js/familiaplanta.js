/*RA:a79f73702d09506b3732ecf319f04899:4569a26845c18f32d138b4cfbf6195c8*/
(function (a) {
"use strict";
var b = Math.PI * 2;
function c(K, L) { return typeof K === "number" && isFinite(K) ? K : L; }
function d(K, L, M) { return K < L ? L : (K > M ? M : K); }
function e(K) { return Math.round(K * 1e5) / 1e5; }
function f(K, L) { return [K[0] + L[0], K[1] + L[1], K[2] + L[2]]; }
function g(K, L) { return [K[0] - L[0], K[1] - L[1], K[2] - L[2]]; }
function h(K, L) { return [K[0] * L, K[1] * L, K[2] * L]; }
function i(K, L) { return K[0] * L[0] + K[1] * L[1] + K[2] * L[2]; }
function j(K, L) { return [K[1] * L[2] - K[2] * L[1], K[2] * L[0] - K[0] * L[2], K[0] * L[1] - K[1] * L[0]]; }
function k(K) { var L = Math.sqrt(i(K, K)); return L > 1e-12 ? [K[0] / L, K[1] / L, K[2] / L] : [0, 1, 0]; }
function l(K) { return k(j(K, Math.abs(K[1]) < 0.92 ? [0, 1, 0] : [1, 0, 0])); }
function m(K, L, M) { var N = Math.cos(M), O = Math.sin(M), P = i(K, L) * (1 - N), Q = j(L, K); return [K[0] * N + Q[0] * O + L[0] * P, K[1] * N + Q[1] * O + L[1] * P, K[2] * N + Q[2] * O + L[2] * P]; }
function n(K) {
var L = (K | 0) || 1;
return function (M, N) { L = (L + 0x6D2B79F5) | 0; var O = Math.imul(L ^ (L >>> 15), 1 | L); O = (O + Math.imul(O ^ (O >>> 7), 61 | O)) ^ O; var P = ((O ^ (O >>> 14)) >>> 0) / 4294967296; return M == null ? P : M + (N - M) * P; };
}
function o(K) { var L = new Error(K); L.receita = true; throw L; }
var p = {}, q = [];
function r(K) {
var L = c(K.altura, 0), M = c(K.copa, 0), N = c(K.fuste, L * 0.3), O = Math.round(c(K.semente, 1)), P = Math.round(c(K.ramos, 900));
if (!(L > 0) || !(M > 0)) o("altura e copa têm de ser maiores que zero"); if (!(N >= 0) || N > L * 0.8) o("fuste " + N + " não cabe na altura " + L);
var Q = [L, M, N, O, P, c(K.tortuoso, 0.25), c(K.brotos, 2), c(K.broto, 0.16), K.formaCopa || "", c(K.tronco, 0), c(K.fundo, 0), c(K.pernas, 1), c(K.pernaAlt, 0.14), c(K.casca0, 0), c(K.falhas, 0.24), c(K.folga, 0.07)].join("|"); if (p[Q]) return p[Q];
var R = n(O), S = [], T = [], U, V, W, X = N / L, Y = 0.026, Z = 0.3, _ = 0.05, $ = M / L / 2, aa = c(K.tortuoso, 0.25);
while (S.length < P) { var ba = [R(-1, 1), R(-1, 1), R(-1, 1)], ca = i(ba, ba); if (ca > 1 || (ca < 0.2 && R() < 0.6) || (K.casca0 && ca < 0.45 && R() < K.casca0)) continue; if (K.formaCopa === "caixa") { var da = Math.max(Math.abs(ba[0]), Math.abs(ba[1]), Math.abs(ba[2])), ea = Math.sqrt(ca) / (da || 1); ba = [ba[0] * ea, ba[1] * ea, ba[2] * ea]; } var fa = X + (1 - X) * (ba[1] + 1) / 2, ga = K.formaCopa === "caixa" || K.formaCopa === "bola" ? $ : K.formaCopa === "coluna" ? $ * (1 - 0.3 * Math.max(0, ba[1])) : K.formaCopa === "vaso" ? $ * (0.72 + 0.33 * ba[1]) : K.formaCopa === "chorao" ? $ * (1 - 0.12 * ba[1]) : $ * (1 - 0.22 * Math.max(0, -ba[1]) - 0.1 * Math.max(0, ba[1])); if (K.formaCopa !== "bola" && K.formaCopa !== "caixa" && K.formaCopa !== "coluna") { var ha = Math.atan2(ba[2], ba[0]), ia = c(K.falhas, 0.24) * (Math.sin(ha * 2 + O) * 0.5 + Math.sin(ha * 3 - ba[1] * 4 + O * 2.3) * 0.6 + Math.sin(ba[1] * 5 + ha + O) * 0.35); if (Math.sqrt(ca) > 0.86 + ia) continue; }
S.push([ba[0] * ga, fa, ba[2] * ga]); }
T.push({ p: [0, 0, 0], pai: -1, d: [0, 1, 0], f: 0 });
var ja = [0, 1, 0]; while (T[T.length - 1].p[1] < X) { ja = k([ja[0] * 0.8 + R(-aa, aa) * 0.5, 1, ja[2] * 0.8 + R(-aa, aa) * 0.5]); var ka = T[T.length - 1]; T.push({ p: f(ka.p, h(ja, Y)), pai: T.length - 1, d: ja, f: 0 }); ka.f++; }
var la = Math.round(c(K.pernas, 1)), ma = Math.max(0, T.length - 2), na = T.length - 1; if (la > 1) { for (U = 0; U < la; U++) { var oa = b * U / la + R(-0.4, 0.4), pa = R(0.3, 0.75), qa = [Math.cos(oa) * pa, 1, Math.sin(oa) * pa], ra = na, sa = Math.max(4, Math.round(c(K.pernaAlt, 0.14) / Y)) + Math.floor(R() * 3); for (V = 0; V < sa; V++) { var ta = k([qa[0] * (1 - 0.5 * V / sa) + R(-aa, aa) * 0.5, 1, qa[2] * (1 - 0.5 * V / sa) + R(-aa, aa) * 0.5]); T.push({ p: f(T[ra].p, h(ta, Y)), pai: ra, d: ta, f: 0 }); T[ra].f++; ra = T.length - 1; } } }
var ua = S.map(function () { return [-1, 9]; }), va = ma;
for (var wa = 0; wa < 220 && S.length; wa++) {
for (U = 0; U < S.length; U++) for (V = va; V < T.length; V++) { W = g(S[U], T[V].p); var xa = Math.sqrt(i(W, W)); if (xa < ua[U][1]) ua[U] = [V, xa]; }
va = T.length; var ya = {}, za = false;
for (U = S.length - 1; U >= 0; U--) { if (ua[U][1] < _) { S.splice(U, 1); ua.splice(U, 1); continue; } if (ua[U][1] < Z || wa < 12) { var Aa = k(g(S[U], T[ua[U][0]].p)), Ba = ya[ua[U][0]]; ya[ua[U][0]] = Ba ? f(Ba, Aa) : Aa; za = true; } }
if (!za) break;
Object.keys(ya).forEach(function (Pa) {
var Qa = T[Pa]; if (Qa.f > 2) return; var Ra = k(f(f(k(ya[Pa]), h(Qa.d, 0.55)), [R(-aa, aa), R(-aa, aa) * 0.5 + 0.06, R(-aa, aa)])), Sa = f(Qa.p, h(Ra, Y));
if (Qa.ult && i(Qa.ult, Ra) > 0.985) return; Qa.ult = Ra; T.push({ p: Sa, pai: +Pa, d: Ra, f: 0 }); Qa.f++;
});
if (T.length === va) break;
}
var Ca = c(K.brotos, 2), Da = c(K.broto, 0.16) / L, Ea = []; if (Ca > 0) { var Fa = []; for (U = 0; U < T.length; U++) Fa[U] = 0; for (U = T.length - 1; U > 0; U--) { Fa[U] = Fa[U] || 1; Fa[T[U].pai] += Fa[U]; }
for (U = 2, V = T.length; U < V; U++) if (Fa[U] <= 9 && T[U].p[1] > X) Ea.push(U);
Ea.forEach(function (Pa) { var Qa = T[Pa], Ra, Sa = l(Qa.d); for (Ra = Math.floor(Ca + R()); Ra > 0; Ra--) { var Ta = R(0, b), Ua = k(f(f(h(Qa.d, 0.5), m(Sa, Qa.d, Ta)), [0, 0.25, 0])), Va = Da * R(0.5, 1.2), Wa = f(Qa.p, h(Ua, Va * 0.5)), Xa = k(f(Ua, [R(-0.35, 0.35), R(-0.1, 0.45), R(-0.35, 0.35)])); T.push({ p: Wa, pai: Pa, d: Ua, f: 0, br: 1 }); T.push({ p: f(Wa, h(Xa, Va * 0.5)), pai: T.length - 1, d: Xa, f: 0, br: 1 }); } }); }
for (U = 0; U < T.length; U++) { T[U].s = 0; T[U].filhos = []; } for (U = T.length - 1; U > 0; U--) { if (!T[U].filhos.length) T[U].s = 1; T[T[U].pai].s += T[U].s; T[T[U].pai].filhos.push(U); }
var Ga = c(K.tronco, L * 0.024) / 2, Ha = Math.max(Math.min(0.0022, L * 0.0009), Ga * 0.035), Ia = Math.log(Ga / Ha) / Math.log(Math.max(2, T[0].s));
T.forEach(function (Pa) { Pa.r = Ha * Math.pow(Math.max(1, Pa.s), Ia); Pa.p = h(Pa.p, L); Pa.r *= 1 + 0.55 * Math.exp(-Pa.p[1] / (Ga * 2.6)); });
for (U = 1; U < T.length; U++) { T[U].filhos.sort(function (Pa, Qa) { return T[Qa].s - T[Pa].s; }); } T[0].filhos.sort(function (Pa, Qa) { return T[Qa].s - T[Pa].s; });
var Ja = 0, Ka = 0; T.forEach(function (Pa) { Ja = Math.max(Ja, Pa.p[1]); Ka = Math.max(Ka, Math.sqrt(Pa.p[0] * Pa.p[0] + Pa.p[2] * Pa.p[2])); });
var La = c(K.folga, 0.07), Ma = (L - La) / Ja, Na = (M / 2 - La) / Ka; T.forEach(function (Pa) { Pa.p = [Pa.p[0] * (Pa.p[1] < N ? 1 : Na), Pa.p[1] * Ma, Pa.p[2] * (Pa.p[1] < N ? 1 : Na)]; });
var Oa = { N: T, centro: [0, (N + L) / 2, 0], rx: M / 2, ry: (L - N) / 2, H: L, brotou: Ca > 0 }; p[Q] = Oa; q.push(Q); if (q.length > 12) delete p[q.shift()];
return Oa;
}
function s(K, L) { var M = L[0] / K.rx, N = (L[1] - K.centro[1]) / K.ry, O = L[2] / K.rx, P = Math.sqrt(M * M + N * N + O * O); return d(0.62 * (1 - d(P, 0, 1)) + 0.2 * (1 - (N + 1) / 2), 0, 0.8); }
function t(K, L) {
var M = K.N, N = C(), O = [[0, -1]], P = [0, 1.7, 4][L] * M[M.length - 1].r;
while (O.length) {
var Q = O.pop(), R = Q[0], S = Q[1] >= 0 ? [{ p: M[Q[1]].p, r: Math.min(M[R].r * 1.12, M[Q[1]].r * 0.9) }] : [], T;
for (;;) { var U = M[R]; S.push({ p: U.p, r: U.r }); if (!U.filhos.length) break; for (T = 1; T < U.filhos.length; T++) if (M[U.filhos[T]].r >= P) O.push([U.filhos[T], R]); if (M[U.filhos[0]].r < P) break; R = U.filhos[0]; }
if (S.length < 2) continue;
var V = S[Q[1] >= 0 ? 1 : 0].r, W = V > 0.03 ? [12, 7, 5][L] : V > 0.012 ? [7, 5, 4][L] : V > 0.006 ? [5, 4, 3][L] : 3, X = L === 0 ? (W === 3 ? 2 : 1) : L === 1 ? 2 : 4;
S = S.filter(function (ia, ja) { return ja === 0 || ja === S.length - 1 || ja % X === 0; });
var Y = l(k(g(S[1].p, S[0].p))), Z = N.v.length / 3, _, $, aa = 0, ba = W + 1, ca = Math.max(1, Math.round(b * V / 0.16)) * 0.16;
S.forEach(function (ia, ja) {
if (ja) { var ka = g(ia.p, S[ja - 1].p); aa += Math.sqrt(i(ka, ka)); }
var la = k(g(S[Math.min(S.length - 1, ja + 1)].p, S[Math.max(0, ja - 1)].p)), ma = k(g(Y, h(la, i(Y, la)))), na = j(la, ma), oa = ja === S.length - 1 ? ia.r * 0.5 : ia.r; Y = ma;
for (_ = 0; _ <= W; _++) { $ = b * (_ % W) / W; var pa = oa * (W >= 12 ? 1 + 0.07 * Math.sin($ * 3 + ja * 0.5) + 0.05 * Math.sin($ * 5 - ja * 0.9) : 1), qa = f(h(ma, Math.cos($)), h(na, Math.sin($))), ra = f(ia.p, h(qa, pa)); D(N, ra, qa, _ / W * ca, aa, d(s(K, ra) * 0.8, 0, 0.7), [E(K, ra), 0, 0]); }
});
for (var da = 0; da + 1 < S.length; da++) for (_ = 0; _ < W; _++) { var ea = _ + 1, fa = Z + da * ba, ga = fa + ba; N.f.push(fa + _, ga + ea, ga + _, fa + _, fa + ea, ga + ea); }
for (_ = 1; _ + 1 < W; _++) { var ha = Z + (S.length - 1) * ba; N.f.push(Z, Z + _ + 1, Z + _, ha, ha + _, ha + _ + 1); }
}
return N;
}
function u(K, L, M, N, O, P, Q, R, S, T, U, V, W) {
var X = k(j(N, O)), Y = c(W, 0.45), Z = E(L, M), _ = F(L, M), $ = k(f(h(O, 0.62), h(_, 0.5))), aa = k(f(h(O, -0.62), h(_, 0.5))), ba = K.v.length / 3;
function ca(qa, ra, sa) { return f(f(f(M, h(N, P * qa)), h(X, ra * Q / 2)), h(O, (ra ? R * Q * Math.abs(ra) : 0) - T * P * qa * qa)); }
function da(qa, ra, sa) { var ta = (U === 3 ? sa : !sa) ? aa : k(f($, h(X, -ra * R * 1.6))); D(K, ca(qa, ra, sa), ta, 0.5 + ra * 0.5, qa, S + (qa === 0 ? 0.1 : 0), [Z, V, qa * P]); }
if (!U) { [0, 1].forEach(function (qa) { da(0, 0, qa); da(1, 0, qa); da(Y, 1, qa); da(Y, -1, qa); }); K.f.push(ba, ba + 1, ba + 2, ba, ba + 3, ba + 1, ba + 4, ba + 6, ba + 7, ba + 5, ba + 7, ba + 6); return; }
if (U === 3) {
var ea = [[0.24, 0.36], [0.5, 0.86], [0.75, 1], [0.94, 0.62]], fa = ea.length, ga, ha, ia;
for (ha = 0; ha < 2; ha++) { da(0, 0, ha); da(1, 0, ha); for (ga = 0; ga < fa; ga++) { da(ea[ga][0], ea[ga][1], ha); da(ea[ga][0], 0, ha); if (ha) { ia = h(O, -0.03 * Q); var ja = K.v.length - 3; K.v[ja] += ia[0]; K.v[ja + 1] += ia[1]; K.v[ja + 2] += ia[2]; } da(ea[ga][0], -ea[ga][1], ha); } }
for (ha = 0; ha < 2; ha++) {
ia = ba + ha * (2 + fa * 3); var ka = function (qa, ra, sa) { if (ha) K.f.push(ia + qa, ia + ra, ia + sa); else K.f.push(ia + qa, ia + sa, ia + ra); }, la = 2 + (fa - 1) * 3;
ka(0, 3, 2); ka(0, 4, 3); ka(1, la, la + 1); ka(1, la + 1, la + 2);
for (ga = 0; ga + 1 < fa; ga++) { var ma = 2 + ga * 3, na = ma + 3; ka(ma, ma + 1, na + 1); ka(ma, na + 1, na); ka(ma + 1, ma + 2, na + 2); ka(ma + 1, na + 2, na + 1); }
}
return;
}
var oa = Y * 0.5, pa = Y + (1 - Y) * (U === 2 ? 0.74 : 0.5); if (U === 2) oa = Y * 0.62; [0, 1].forEach(function (qa) { da(0, 0, qa); da(1, 0, qa); da(oa, 0.84, qa); da(oa, -0.84, qa); da(pa, 0.8, qa); da(pa, -0.8, qa); });
K.f.push(ba, ba + 4, ba + 2, ba, ba + 1, ba + 4, ba, ba + 3, ba + 5, ba, ba + 5, ba + 1); ba += 6;
K.f.push(ba, ba + 2, ba + 3, ba + 2, ba + 4, ba + 5, ba + 2, ba + 5, ba + 3, ba + 4, ba + 1, ba + 5);
}
function v(K) {
if (K.ram) return K.ram; var L = n(7919), M = [], N = K.N[K.N.length - 1].r;
K.N.forEach(function (O, P) { if (P < 2 || O.p[1] < K.centro[1] - K.ry * 0.98) return; var Q = !O.filhos.length; if (O.s > 7 || (K.brotou && !O.br && O.filhos.length)) return; M.push({ n: O, p: O.p, d: O.d, ponta: Q, s: O.s, k: L(), g: L(0, b), j: L() }); }); K.lim = N; return (K.ram = M);
}
function w(K, L, M) {
var N = C(), O = d(c(L.densidade, 1), 0, 1), P = c(L.folha, 0.09), Q = c(L.larguraFolha, P * 0.45), R = Math.round(c(L.foliolos, 5)), S = n(104729), T = c(L.longe, 1), U = [1, 3, Math.round(9 * T)][M], V = [1, 1.6, 2.6 * Math.sqrt(T)][M], W = M === 2 ? 3 : R, X = 0;
v(K).forEach(function (Y) {
var Z = Y.ponta ? 4 : 2, _, $; for (_ = 0; _ < Z; _++) {
var aa = S(), ba = S(), ca = S(), da = S(), ea = S(); if (X++ % U) continue; if (aa >= O) continue;
var fa = m(l(Y.d), Y.d, Y.g + _ * (Y.ponta ? 1.57 : Math.PI) + ba * 0.7), ga = k(f(f(fa, h(Y.d, Y.ponta ? 0.9 : 0.35)), [0, 0.15, 0])), ha = P * (0.55 + 0.35 * ca), ia = f(Y.p, h(ga, ha));
var ja = k(f(ga, [0, -0.35 - 0.35 * da, 0])), ka = k(f(g([0, 1, 0], h(ja, ja[1])), h([ba - 0.5, ca - 0.5, da - 0.5], 0.7))); ka = k(g(ka, h(ja, i(ka, ja))));
var la = d(s(K, ia) + (ea - 0.5) * 0.34 + 0.08, 0, 0.9);
if (M === 0) u(N, K, Y.p, ga, ka, ha * 1.02, 0.0032, 0.2, la, 0, 0, Y.g);
if (L.penada) { for ($ = 0; $ < W; $++) { var ma = $ === W - 1, na = ma ? 0 : ($ % 2 ? 1 : -1) * 0.95; u(N, K, f(Y.p, h(ja, P * (0.35 + 0.42 * $))), m(ja, ka, na), ka, P * (0.75 + 0.1 * $) * V, Q * V, 0.15, la, 0.12, M ? 0 : c(L.formaFolha, 1), Y.g + $, 0.55); } continue; }
for ($ = 0; $ < W; $++) { var oa = W > 1 ? $ / (W - 1) * 2 - 1 : 0, pa = (1 - 0.36 * Math.abs(oa)) * (0.85 + 0.3 * ca) * V; var qa = m(ja, ka, oa * c(L.abre, 1.2)); u(N, K, W > 1 ? f(ia, h(qa, P * c(L.cabinho, 0.2))) : ia, qa, ka, P * pa, Q * pa, 0.13, d(la + ($ % 2) * 0.05, 0, 0.95), 0.16, M ? 0 : c(L.formaFolha, 1), Y.g + $, c(L.largoEm, 0.5)); }
}
});
return N;
}
function x(K, L, M) {
var N = C(), O = d(c(L.densidade, 1), 0, 1), P = c(L.folha, 0.05), Q = c(L.larguraFolha, P * 0.4), R = n(104729), S = c(L.longe, 1), T = [1, 4, Math.round(14 * S)][M], U = [1, 1.85, 3.3 * Math.sqrt(S)][M], V = 0, W = Math.round(c(L.pares, 4)), X = c(L.abreFolha, 0.8), Y = M ? 0 : c(L.formaFolha, 1);
v(K).forEach(function (Z) {
if (!Z.ponta) return; var _ = K.N[Z.n.pai], $ = _ && _.pai >= 0 ? K.N[_.pai] : _, aa, ba; if (!_) return;
for (aa = 0; aa < W; aa++) { var ca = (aa + 0.7) / W * 2, da = ca < 1 ? f(h($.p, 1 - ca), h(_.p, ca)) : f(h(_.p, 2 - ca), h(Z.p, ca - 1)), ea = ca < 1 ? _.d : Z.d, fa = m(l(ea), ea, Z.g + aa * 1.5708);
for (ba = -1; ba <= 1; ba += 2) { var ga = R(), ha = R(), ia = R(), ja = R(), ka = R(); if (V++ % T || ga >= O) continue;
var la = k(f(f(h(fa, ba * X), h(ea, 1 - X * 0.6)), [(ha - 0.5) * 0.5, c(L.ergue, 0) - c(L.caiFolha, 0.2) * ja, (ia - 0.5) * 0.5])), ma = F(K, da), na = f(f([0, 0.8, 0], h(ma, c(L.encara, 0.55))), [(ia - 0.5) * 0.8, (ka - 0.5) * 0.3, (ha - 0.5) * 0.8]); na = k(g(na, h(la, i(na, la))));
var oa = (0.72 + 0.4 * ja) * U * (ca > 1.6 ? 0.8 : 1); u(N, K, f(da, h(la, P * c(L.cabinho, 0.05))), la, na, P * oa, Q * oa, 0.16, d(s(K, da) * 1.1 + (ka - 0.5) * 0.26 + 0.04, 0, 0.88), c(L.caiFolha, 0.2) * 0.6, Y, Z.g + aa * 0.37 + ba, c(L.largoEm, 0.5)); } }
});
return N;
}
function y(K, L, M) {
var N = C(), O = d(c(L.densidade, 1), 0, 1), P = c(L.flor, 0.02), Q = n(15485863), R, S;
v(K).forEach(function (T) {
var U = Q(), V = Q(0, b), W = Q(); if (!T.ponta) return; var X = F(K, T.p), Y = s(K, T.p); var Z = L.bractea ? Math.sin(T.p[0] * 3.1 + 1) + Math.sin(T.p[1] * 3.7 + T.p[0] * 1.3) + Math.sin(T.p[2] * 3.3 + 2) : 1; if (L.panicula && T.p[1] < K.centro[1] + K.ry * 0.05) return;
if (Z < -0.35 || T.j > c(L.cachos, 0.5) || U >= O || (!L.bractea && Y > 0.3)) return;
var _ = k(f(f(T.d, h(X, 0.8)), [0, 0.3, 0])), $ = [1, 1.5, 2.4][M], aa;
if (L.bractea) { if (M === 2 && W < 0.3) return; aa = [5, 3, 1][M]; for (R = 0; R < aa; R++) { var ba = f(T.p, [Q(-1, 1) * P * 1.6, Q(-1, 1) * P * 1.6, Q(-1, 1) * P * 1.6]), ca = k(f(_, [Q(-0.8, 0.8), Q(-0.8, 0.8), Q(-0.8, 0.8)])), da = l(ca), ea = d(Y * 0.9 + Q(-0.05, 0.2), 0, 0.7); for (S = 0; S < 3; S++) { var fa = k(f(m(da, ca, S * 2.094 + V + R), h(ca, 0.75))), ga = k(g(ca, h(fa, i(ca, fa)))); u(N, K, ba, fa, ga, P * $, P * 0.72 * $, 0.18, ea, -0.15, M ? 0 : 1, V + R, 0.52); } } return; }
aa = Math.round((L.umbela || 46) * [1, 0.45, L.panicula ? 0.1 : 0.2][M]); var ha = c(L.panicula, 0) * (0.7 + 0.5 * W), ia = P * (L.umbela > 12 ? 1.7 : 1.1);
for (R = 0; R < aa; R++) { var ja = (R + 0.5) / aa, ka = R * 2.39996 + V, la = m(l(_), _, ka), ma, na; if (ha) { var oa = ha * 0.3 * (1 - 0.75 * ja) * (0.55 + 0.45 * Q()); na = k(f(la, h(_, 0.5))); ma = f(f(T.p, h(_, ha * ja)), h(la, oa)); } else { var pa = L.umbela > 12, qa = Math.acos(1 - (pa ? 0.7 : 1.05) * ja); na = k(f(h(_, Math.cos(qa)), h(la, Math.sin(qa)))); ma = f(f(T.p, h(_, P * 0.5)), h(na, ia * (pa ? 0.72 + 0.28 * Q() : 1))); }
var ra = M ? 1 : 4, sa = l(na), ta = d(0.02 + Q() * 0.22 + Y * 0.4, 0, 0.6); for (S = 0; S < ra; S++) { var ua = k(f(m(sa, na, S * b / ra + ka), h(na, 0.25))); u(N, K, ra === 1 ? f(ma, h(ua, -P * 0.5 * $)) : ma, ua, k(g(na, h(ua, i(na, ua)))), P * (ra === 1 ? 1 : 0.5) * $, P * (ra === 1 ? 0.9 : 0.34) * $, 0.1, ta, 0.15, 0, V + R, 0.6); } }
});
return N;
}
function z(K, L, M) {
var N = C(), O = d(c(L.densidade, 1), 0, 1), P = c(L.fruto, 0.02), Q = n(32452843), R, S = [7, 5, 4][M], T = [5, 3, 2][M], U = [];
if (L.frutoTronco) { var V = K.N.filter(function (_) { return _.pai >= 0 && _.r > P * 0.42 && _.p[1] > 0.12; }); for (R = 0; R < L.frutoTronco * O && V.length; R++) { var W = V[Math.floor(Q() * V.length)], X = K.N[W.pai], Y = Q(), Z = m(l(W.d), W.d, Q(0, b)); U.push(f(f(h(W.p, Y), h(X.p, 1 - Y)), h(Z, W.r * 0.95 + P * 0.4))); } }
else v(K).forEach(function (_) { var $ = Q(), aa = Q(); if (_.ponta && $ < c(L.frutos, 0.15) * O) U.push(f(_.p, [0, -P * (1 + aa), 0])); });
U.forEach(function (_, $) { if (M === 2 && $ % 2) return; var aa = P / 2 * Q(0.8, 1.1), ba = N.v.length / 3, ca, da, ea = d(s(K, _) * 0.6, 0, 0.5), fa = [E(K, _), 0, 0], ga = function (ma) { return D(N, f(_, h(ma, aa)), ma, 0.5, 0.5, ea, fa); }; ga([0, 1, 0]); for (da = 1; da < T; da++) for (ca = 0; ca < S; ca++) { var ha = Math.PI * da / T, ia = b * ca / S; ga([Math.sin(ha) * Math.cos(ia), Math.cos(ha), Math.sin(ha) * Math.sin(ia)]); } ga([0, -1, 0]); var ja = ba + 1 + (T - 1) * S;
for (ca = 0; ca < S; ca++) { var ka = (ca + 1) % S; N.f.push(ba, ba + 1 + ka, ba + 1 + ca, ja, ja - S + ca, ja - S + ka); for (da = 0; da < T - 2; da++) { var la = ba + 1 + da * S; N.f.push(la + ca, la + ka, la + S + ka, la + ca, la + S + ka, la + S + ca); } } });
return N;
}
function A(K, L, M, N, O, P, Q, R, S, T) {
var U = m(l(N), N, S), V = j(N, U), W, X, Y, Z = [E(L, M), S, O], _ = F(L, M), $ = T ? R : R * 2;
function aa(ja, ka, la, ma, na, oa) { var pa = K.v.length / 3; for (X = 0; X < na; X++) { Y = b * X / na; var qa = oa ? (X % 2 ? 0.74 : 1.06) : 1, ra = f(h(U, Math.cos(Y)), h(V, Math.sin(Y))), sa = la ? k(f(f(h(N, 0.8), h(ra, -0.2)), h(_, 0.4))) : k(f(f(ra, h(N, -0.3)), h(_, 0.5))); D(K, f(f(M, h(N, O * (ja + (oa ? (X % 2 ? 0.05 : -0.05) : 0)))), h(ra, ka * qa)), sa, X / na, ja, ma, Z); } return pa; }
W = D(K, M, h(N, -1), 0.5, 0, Q + 0.3, Z); var ba = aa(0.62, P * 0.3, 0, Q + 0.14, R), ca = aa(1, P, 0, Q + 0.05, $, !T), da = aa(1, P, 1, Q, $, !T), ea = D(K, f(M, h(N, O * 0.68)), N, 0.5, 0.45, Q + 0.25, Z);
for (X = 0; X < R; X++) { var fa = (X + 1) % R; K.f.push(W, ba + fa, ba + X); if (T) K.f.push(ba + X, ca + fa, ca + X, ba + X, ba + fa, ca + fa); else { var ga = X * 2, ha = ga + 1, ia = (ga + 2) % $; K.f.push(ba + X, ca + ha, ca + ga, ba + X, ba + fa, ca + ha, ba + fa, ca + ia, ca + ha); } }
for (X = 0; X < $; X++) K.f.push(da + (X + 1) % $, ea, da + X);
}
function B(K, L, M) {
var N = C(), O = d(c(L.densidade, 1), 0, 1), P = c(L.flor, 0.065), Q = n(15485863), R = [Math.round(c(L.porCacho, 9)), 5, 3][M], S = [1, 1.35, 1.9][M], T;
v(K).forEach(function (U) {
var V = Q(), W = Q(); if (!(U.ponta || (U.s < 3 && W < 0.3))) return; if (U.j > c(L.cachos, 1)) return; var X = [], Y = l(U.d); for (T = 0; T < R; T++) X.push([Q(), Q(), Q()]); if (V >= O || (M === 2 && W > 0.6)) return;
for (T = 0; T < R; T++) { var Z = Math.acos(1 - 1.45 * (T + 0.5) / R), _ = T * 2.39996 + U.g, $ = k(f(h(U.d, Math.cos(Z)), h(m(Y, U.d, _), Math.sin(Z)))); $ = k(f($, [(X[T][0] - 0.5) * 0.35, (X[T][1] - 0.6) * 0.35, (X[T][2] - 0.5) * 0.35])); A(N, K, f(U.p, h($, 0.004)), $, P * (0.85 + 0.3 * X[T][0]) * S, P * 0.46 * (0.85 + 0.3 * X[T][1]) * S, d(s(K, U.p) * 0.55 + (X[T][2] - 0.5) * 0.16, 0, 0.7), M ? 4 : 5, X[T][2] * 6); }
});
return N;
}
function C() { return { v: [], f: [], esc: [], n: [], uv: [], ve: [] }; }
function D(K, L, M, N, O, P, Q) { K.v.push(e(L[0]), e(L[1]), e(L[2])); K.n.push(e(M[0]), e(M[1]), e(M[2])); K.uv.push(e(N), e(O)); K.esc.push(e(d(P, 0, 1))); K.ve.push(e(Q[0]), e(Q[1]), e(Q[2])); return K.v.length / 3 - 1; }
function E(K, L) { if (K.bal != null) return K.bal; var M = d(L[1] / K.H, 0, 1.2); return M * M * (0.6 + 0.4 * d(Math.sqrt(L[0] * L[0] + L[2] * L[2]) / K.rx, 0, 1.3)); }
function F(K, L) { return k([L[0] / K.rx, (L[1] - K.centro[1]) / K.ry + 0.25, L[2] / K.rx]); }
function G(K, L) {
var M = r(K), N = K.parte === "tronco" ? t(M, L) : K.parte === "folha" ? (K.foliolos === 1 ? x(M, K, L) : w(M, K, L)) : K.parte === "flor" ? (K.panicula || K.umbela || K.bractea ? y(M, K, L) : B(M, K, L)) : K.parte === "fruto" ? z(M, K, L) : o("parte \"" + K.parte + "\" desconhecida (tronco, folha, flor ou fruto)");
return N;
}
function H(K) {
var L = c(K.lado, 0.5), M = c(K.altura, 0.04), N = c(K.largura, 0.003), O = Math.round(c(K.porM2, 9000) * L * L), P = n(c(K.semente, 3)), Q = d(c(K.palha, 0), 0, 1), R = c(K.deita, 0.5), S = C(), T = C(), U;
if (!(L > 0 && M > 0 && N > 0 && O > 0)) o("gramado com medida zero"); if (O > 60000) o("gramado com " + O + " folhas por ladrilho (teto 60.000)");
for (U = 0; U < O; U++) {
var V = P(-L / 2, L / 2), W = P(-L / 2, L / 2), X = P(0, b), Y = M * (0.55 + 0.5 * P()), Z = R * (0.25 + 0.95 * P()), _ = N * (0.75 + 0.5 * P()), $ = P() < Q, aa = P(), ba = $ ? T : S, ca = [Math.cos(X), 0, Math.sin(X)], da = [-ca[2], 0, ca[0]], ea = ba.v.length / 3;
var fa = [V, 0, W], ga = f(fa, [ca[0] * Y * Z * 0.3, Y * 0.62, ca[2] * Y * Z * 0.3]), ha = f(fa, [ca[0] * Y * Z, Y * (1 - 0.35 * Z * Z), ca[2] * Y * Z]), ia = [f(fa, h(da, _ * 0.4)), f(fa, h(da, -_ * 0.4)), f(ga, h(da, _ / 2)), f(ga, h(da, -_ / 2)), ha, f(ga, h(ca, -_ * 0.18))], ja = [0.92, 0.92, 0.5, 0.5, 0.0, 0.55];
var ka = k(f([0, 1, 0], h(ca, -0.35))); if (K.simples) { [[ia[0], 0], [ia[1], 0], [ia[5], 0.6], [ha, 1]].forEach(function (la, ma) { D(ba, la[0], ka, 0.5, la[1], [0.85, 0.85, 0.5, 0.0][ma] + (aa - 0.5) * 0.3, [0, X, la[1] * Y]); }); ba.f.push(ea, ea + 2, ea + 1, ea, ea + 3, ea + 2, ea + 1, ea + 2, ea + 3, ea, ea + 1, ea + 3); continue; } ia.forEach(function (la, ma) { D(ba, la, k(f(ka, h(da, [0.3, -0.3, 0.3, -0.3, 0, 0][ma]))), [1, 0, 1, 0, 0.5, 0.5][ma], [0, 0, 0.6, 0.6, 1, 0.6][ma], ja[ma] + (aa - 0.5) * 0.3, [0, X, [0, 0, 0.5, 0.5, 1, 0.5][ma] * Y]); });
ba.f.push(ea, ea + 5, ea + 1, ea, ea + 2, ea + 5, ea + 1, ea + 5, ea + 3, ea + 2, ea + 4, ea + 5, ea + 5, ea + 4, ea + 3, ea, ea + 1, ea + 2, ea + 1, ea + 3, ea + 2, ea + 2, ea + 3, ea + 4);
}
return { verde: S, palha: T, folhas: O };
}
function I(K) { var L = C(), M = K / 2, N; [0, -0.01].forEach(function (P, Q) { [[-M, -M], [M, -M], [M, M], [-M, M]].forEach(function (R) { D(L, [R[0], P, R[1]], [0, Q ? -1 : 1, 0], R[0], R[1], 0, [0, 0, 0]); }); }); L.f.push(0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7); for (N = 0; N < 4; N++) { var O = (N + 1) % 4; L.f.push(N, O, 4 + O, N, 4 + O, 4 + N); } return L; }
var J = { VERSAO: 1, malha: G, gramado: H, chao: I, _h: { num: c, cl: d, so: f, di: g, ve: h, pe: i, vt: j, un: k, lado: l, gira: m, sorte: n, nova: C, poe: D, foliolo: u, trombeta: A, falha: o }, _esqueleto: r, _limpa: function () { p = {}; q = []; } };
a.FamiliaPlanta = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
