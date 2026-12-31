/*RA:7ab67818c21469ca30e3cefa2cc7f6df:5cd56d4579f8ebe904afe1cdcb2cc599*/
(function (a) {
"use strict";
var b = 0.12, c = 0.09, d = 0.45, e = 0.035, f = 0.0035, g = 0.6, h = 0.36;
function i(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) { return null; } } return null; }
function j(F, G) {
var H = F.length, I = [], J, K = {}, L = Infinity, M = -Infinity; F.forEach(function ($) { L = Math.min(L, $[0]); M = Math.max(M, $[0]); });
function N($) { return F[($ % H + H) % H]; } function O($, aa) { return Math.sqrt(($[0] - aa[0]) * ($[0] - aa[0]) + ($[1] - aa[1]) * ($[1] - aa[1])); }
for (J = 0; J < H; J++) {
if (!G && (J < 1 || J > H - 3)) continue; if (K[(J - 1 + H) % H] || K[(J + 1) % H]) continue;
var P = N(J - 1), Q = N(J), R = N(J + 1), S = N(J + 2), T = O(Q, R); if (Math.abs(Q[0] - R[0]) < 1e-6 && (Q[0] < L + 1e-6 || Q[0] > M - 1e-6)) continue;
if (!(T < 0.0014) || T < 1e-6 || O(P, Q) < 2 * T || O(R, S) < 2 * T) continue;
var U = Q[0] - P[0], V = Q[1] - P[1], W = S[0] - R[0], X = S[1] - R[1], Y = U * X - V * W; if (Math.abs(Y) < 0.35 * O(P, Q) * O(R, S)) continue;
var Z = ((R[0] - P[0]) * X - (R[1] - P[1]) * W) / Y, _ = [P[0] + U * Z, P[1] + V * Z]; if (O(_, Q) > 1.6 * T || O(_, R) > 1.6 * T || Z < 1) continue;
if (_[1] > Math.max(P[1], Q[1], R[1], S[1]) + 1e-4) continue;
K[J] = _;
}
for (J = 0; J < H; J++) { if (K[J]) I.push(K[J]); else if (K[(J - 1 + H) % H]) continue; else I.push(F[J]); }
return I;
}
function k(F) {
var G = F.slice(), H, I, J, K, L, M, N;
function O(_, $) { return $[0] > _[0] - 1e-9; } function P(_, $) { return $[0] - _[0] >= 0.004 && Math.abs($[1] - _[1]) < 0.06 * ($[0] - _[0]); }
for (H = 0; H + 2 < G.length; H++) for (I = Math.min(G.length - 1, H + 6); I > H + 1; I--) {
K = G[H]; L = G[I]; if (!(L[0] - K[0] > 0.004) || L[0] - K[0] > 0.3 * K[1] || Math.abs(L[1] - K[1]) > 0.02 * K[1]) continue; var Q = 1e9, R = true;
for (J = H + 1; J < I; J++) { if (!O(G[J - 1], G[J]) || G[J][1] > Math.min(K[1], L[1]) + 1e-9 || G[J].length > 2) R = false; Q = Math.min(Q, G[J][1]); }
if (!R || !O(G[I - 1], L) || K[1] - Q > 0.028 * K[1]) continue; G.splice(H + 1, I - H - 1); break;
}
var S = [];
for (H = 1; H + 1 < G.length; H++) {
K = G[H - 1]; L = G[H]; M = G[H + 1]; if (L.length > 2 || !O(K, L) || !O(L, M) || M[0] - K[0] < 1e-4) { S = []; continue; }
var T = M[0] - K[0], U = M[1] - K[1], V = Math.sqrt(T * T + U * U), W = Math.min(0.004 * L[1], 1.2e-4); if (S.concat([L]).some(function (_) { return Math.abs((_[0] - K[0]) * U - (_[1] - K[1]) * T) / V > W; })) { S = []; continue; }
S.push(L); G.splice(H, 1); H--;
}
for (H = 1; H + 2 < G.length; H++) {
K = G[H - 1]; L = G[H]; M = G[H + 1]; N = G[H + 2]; var X = Math.abs(M[1] - L[1]); if (L.length > 2 || M.length > 2 || !O(L, M) || M[0] - L[0] > 0.0012 || X < 1e-6 || X > 0.026 * L[1] || !P(K, L) || !P(M, N)) continue;
var Y = H + 3 >= G.length || Math.abs(G[H + 3][0] - N[0]) < 0.003 || G[H + 3][0] < N[0], Z = Math.min(20 * X, 0.45 * ((Y && L[0] - K[0] > N[0] - M[0]) ? L[0] - K[0] : N[0] - M[0]));
if (Y && L[0] - K[0] > N[0] - M[0]) { L = [M[0] - Z, K[1] + (L[1] - K[1]) * (M[0] - Z - K[0]) / (L[0] - K[0]), 0, 1]; M = [M[0], M[1], 0, 1]; } else { M = [L[0] + Z, M[1] + (N[1] - M[1]) * (L[0] + Z - M[0]) / (N[0] - M[0]), 0, 1]; L = [L[0], L[1], 0, 1]; }
G[H] = L; G[H + 1] = M;
}
return G;
}
function l(F, G, H) {
var I = j(k(F), G), J = I.length, K = [], L, M = Infinity, N = -Infinity; if (J < 3) return F; I.forEach(function (ma) { M = Math.min(M, ma[0]); N = Math.max(N, ma[0]); });
for (L = 0; L < J; L++) {
var O = I[L]; if (O.length > 2 || (!G && (L === 0 || L === J - 1))) { K.push(O); continue; }
var P = I[(L - 1 + J) % J], Q = I[(L + 1) % J], R = O[0] - P[0], S = O[1] - P[1], T = Q[0] - O[0], U = Q[1] - O[1], V = Math.sqrt(R * R + S * S), W = Math.sqrt(T * T + U * U);
if (O[1] < 1e-6 || V < 7e-4 || W < 7e-4 || (V < 0.0022 && W < 0.0022)) { K.push(O); continue; }
R /= V; S /= V; T /= W; U /= W; var X = Math.atan2(R * U - S * T, R * T + S * U), Y = Math.abs(X);
if (Y < 0.12 || Y > 2.7) { K.push(O); continue; }
if ((O[0] < M + 1e-6 || O[0] > N - 1e-6) && Math.abs(P[0] - O[0]) > 1e-6 && Math.abs(Q[0] - O[0]) > 1e-6) { K.push(O); continue; }
var Z = Y < 0.62, _ = X < 0, $ = O[1] * (Z ? d : _ ? (R < -0.5 || T < -0.5 ? e : b) : c), aa = Math.tan(Y / 2), ba = Math.min($ * aa, H ? (_ && !Z ? g : h) * Math.min(V, W) : 0.42 * Math.min(V, W), H ? f : 0.00125); $ = ba / aa;
if (!H && (!_ || Z || ba < 8e-4 || R < -0.5 || T < -0.5)) { K.push(O); continue; }
var ca = H ? Math.max(1, Math.ceil(Y / 0.2)) : 1, da = [-S, R], ea = X < 0 ? -1 : 1, fa = [O[0] - R * ba, O[1] - S * ba], ga = [fa[0] + ea * da[0] * $, fa[1] + ea * da[1] * $], ha;
for (ha = 0; ha <= ca; ha++) { var ia = X * ha / ca, ja = Math.cos(ia), ka = Math.sin(ia), la = [da[0] * ja - da[1] * ka, da[0] * ka + da[1] * ja]; K.push([ga[0] - ea * la[0] * $, ga[1] - ea * la[1] * $, la[0], la[1]]); }
}
return K;
}
function m(F, G) {
var H = F[0][1], I = G.rTubo + 0.3, J = Math.max(1.4, G.parede || 0), K = G.prof, L = H, M; if (!(K > 4) || I > H - 0.6) return null;
for (M = 0; M < F.length && F[M][0] <= K * 0.72; M++) L = Math.max(L, F[M][1]);
var N = G.furo < I - 0.05 ? [[K, I], [K, G.furo]] : [];
if (L < H + 1.2 || !G.fino) return { pts: [[0, I]].concat(N), aloj: null };
var O = null, P = null, Q = (L + H) / 2; for (M = 1; M < F.length; M++) { if (O == null && F[M][1] >= Q) O = F[M - 1][0]; if (O != null && F[M][0] > O && F[M - 1][1] >= L - 0.3 && F[M][1] < Q) { P = F[M - 1][0]; break; } }
if (O == null || P == null || P - O < 3 * J || P + 1 > K) return { pts: [[0, I]].concat(N), aloj: null };
var R = Math.max(I + 0.15, H - J), S = L - J, T = Math.max(1.5, O), U = P - J; if (S < R + 0.8 || U - T < 2) return { pts: [[0, I]].concat(N), aloj: null };
return { pts: [[0, R], [T, R], [T + Math.min(1.2, (U - T) * 0.2), S], [U, S], [U + 0.5, I]].concat(N), aloj: { a: T + Math.min(1.2, (U - T) * 0.2), b: U, r: S } };
}
function n(F, G, H, I, J, K, L) {
var M = J, N = K;
var O = H[0] * I[0] + H[1] * I[1] + H[2] * I[2], P = Math.sqrt(Math.max(0, 1 - O * O)); if (P < 0.2 || N > M * 1.02) return false;
var Q = [(H[0] - I[0] * O) / P, (H[1] - I[1] * O) / P, (H[2] - I[2] * O) / P], R = [I[1] * Q[2] - I[2] * Q[1], I[2] * Q[0] - I[0] * Q[2], I[0] * Q[1] - I[1] * Q[0]], S = L.n || 32, T = L.passos || 3, U, V, W, X = [], Y = false;
function Z(Ua, Va, Wa) { return [I[0] * Ua + Q[0] * Va + R[0] * Wa, I[1] * Ua + Q[1] * Va + R[1] * Wa, I[2] * Ua + Q[2] * Va + R[2] * Wa]; }
function _(Ua) { return Ua[0] * Ua[0] + Ua[1] * Ua[1] + Ua[2] * Ua[2]; } function $(Ua) { var Va = Math.sqrt(_(Ua)) || 1; return [Ua[0] / Va, Ua[1] / Va, Ua[2] / Va]; } function aa(Ua, Va) { return Ua[0] * Va[0] + Ua[1] * Va[1] + Ua[2] * Va[2]; }
for (U = 0; U <= S; U++) {
var ba = L.arco ? (2 * U / S - 1) * L.arco : U / S * 2 * Math.PI, ca = Math.cos(ba), da = Math.sin(ba), ea = Z(0, ca, da);
var fa = L.bolsas, ga = L; if (fa) { M = fa.rL; N = fa.rR; ga = fa; } if (L.arco && L.rFim) { var ha = Math.min(1, Math.abs(ba) / L.arco); ha = ha * ha * (3 - 2 * ha); M = J - (J - L.rFim) * ha; N = K - (K - L.rFim) * ha; } var ia, ja, ka, la;
for (la = 0; la < 2; la++) {
var ma = [N * ea[0], N * ea[1], N * ea[2]], na = aa(ma, H), oa = [ma[0] - H[0] * na, ma[1] - H[1] * na, ma[2] - H[2] * na], pa = [I[0] - H[0] * O, I[1] - H[1] * O, I[2] - H[2] * O], qa = _(pa), ra = aa(oa, pa), sa = _(oa) - M * M, ta = Math.max(0, ra * ra - qa * sa);
ia = (-ra + Math.sqrt(ta)) / qa; ja = [ma[0] + I[0] * ia, ma[1] + I[1] * ia, ma[2] + I[2] * ia]; ka = aa(ja, H);
if (!fa || la || Math.abs(ka) >= fa.de) break; M = J; N = K; ga = L;
}
var ua = $([ja[0] - H[0] * ka, ja[1] - H[1] * ka, ja[2] - H[2] * ka]), va = aa(ua, ea), wa = L.T * Math.min(1, Math.max(L.nasce ? 0.3 : 0, Math.sqrt(Math.max(0, 1 - va * va)) * 1.15)); if (L.arco) wa = Math.max(wa * Math.sqrt(Math.max(0, 1 - ba * ba / (L.arco * L.arco))), L.desde ? L.desde - ia : 0);
wa = Math.max(6e-5, Math.min(wa, ga.atRamal != null ? ga.atRamal - ia : wa)); if (wa > 2e-4) Y = true;
var xa = [ea[0] - ua[0] * va, ea[1] - ua[1] * va, ea[2] - ua[2] * va]; xa = _(xa) > 1e-12 ? $(xa) : [0, 0, 0]; var ya = aa(xa, H), za = ya > 1e-6 ? (ga.atA != null ? (ga.atA - ka) / ya : wa) : ya < -1e-6 ? (ga.atB != null ? (ga.atB + ka) / -ya : wa) : wa, Aa = Math.max(3e-5, Math.min(wa, za));
var Ba = [ja[0] + xa[0] * Aa, ja[1] + xa[1] * Aa, ja[2] + xa[2] * Aa], Ca = aa(Ba, H), Da = $([Ba[0] - H[0] * Ca, Ba[1] - H[1] * Ca, Ba[2] - H[2] * Ca]); Ba = [H[0] * Ca + Da[0] * M, H[1] * Ca + Da[1] * M, H[2] * Ca + Da[2] * M];
var Ea = [ja[0] + I[0] * wa, ja[1] + I[1] * wa, ja[2] + I[2] * wa], Fa = [];
if (L.nasce) { var Ga = Math.max(ia + wa + 5e-5, L.nasce + 9e-4) - ia; Fa.push([[ja[0] + I[0] * Ga, ja[1] + I[1] * Ga, ja[2] + I[2] * Ga], ea]); }
for (V = 0; V <= T; V++) { var Ha = V / T, Ia = (1 - Ha) * (1 - Ha), Ja = 2 * Ha * (1 - Ha), Ka = Ha * Ha, La = [0, 1, 2].map(function (Ua) { return Ea[Ua] * Ia + ja[Ua] * Ja + Ba[Ua] * Ka; }), Ma = [0, 1, 2].map(function (Ua) { return (ja[Ua] - Ea[Ua]) * (1 - Ha) + (Ba[Ua] - ja[Ua]) * Ha; }), Na, Oa = [0, 1, 2].map(function (Ua) { return ea[Ua] * (1 - Ha) + Da[Ua] * Ha; }), Pa = _(Ma);
Na = Pa > 1e-14 ? $([0, 1, 2].map(function (Ua) { return Oa[Ua] - Ma[Ua] * aa(Oa, Ma) / Pa; })) : $(Oa); Fa.push([La, Na]); }
X.push([Fa, ja, $([ea[0] + Da[0], ea[1] + Da[1], ea[2] + Da[2]])]);
}
if (!Y) return false; if (L.nasce) T++; F.abrir();
function Qa(Ua, Va, Wa, Xa) { var Ya = Xa || Va; return F.v([G[0] + Ua[0] + Va[0] * Wa, G[1] + Ua[1] + Va[1] * Wa, G[2] + Ua[2] + Va[2] * Wa], Wa < 0 ? [-Ya[0], -Ya[1], -Ya[2]] : Ya); }
var Ra = { v: F.pos.length / 3, voltas: S + 1, linhas: T + 1, i: F.idx.length }; (F.pele = F.pele || []).push(Ra);
var Sa = X.map(function (Ua) { return Ua[0].map(function (Va) { return Qa(Va[0], Va[1], 2e-5); }); });
var Ta = X.map(function (Ua) { return [Qa(Ua[0][T][0], Ua[0][T][1], 2e-5, Ua[2]), Qa(Ua[1], Ua[2], -2e-4), Qa(Ua[0][0][0], Ua[0][0][1], 2e-5, Ua[2])]; });
for (U = 0; U < S; U++) {
for (V = 0; V < T; V++) { F.t(Sa[U][V], Sa[U][V + 1], Sa[U + 1][V + 1]); F.t(Sa[U][V], Sa[U + 1][V + 1], Sa[U + 1][V]); }
for (V = 0; V < 2; V++) { F.t(Ta[U][V], Ta[U][V + 1], Ta[U + 1][V + 1]); F.t(Ta[U][V], Ta[U + 1][V + 1], Ta[U + 1][V]); }
}
if (L.arco) [0, S].forEach(function (Ua) { var Va = Sa[Ua].concat([Ta[Ua][1]]), Wa; for (Wa = 1; Wa + 1 < Va.length; Wa++) if (Ua) F.t(Va[0], Va[Wa], Va[Wa + 1]); else F.t(Va[0], Va[Wa + 1], Va[Wa]); });
Ra.v1 = F.pos.length / 3; Ra.i1 = F.idx.length; F.fechar(); return true;
}
function o(F, G, H, I, J, K) {
var L = 0.001, M = K.larg / 2, N = K.alt, O = K.fino ? 8 : 3, P = [], Q, R, S, T, U = F.pos.length / 3;
function V(ha, ia, ja) { for (var ka = 0; ka <= O; ka++) { T = Math.PI * (ka / O - 0.5); P.push([ha + ja * M * Math.cos(T), ja * ia * M * Math.sin(T), ja * Math.cos(T), ja * ia * Math.sin(T)]); } }
if (K.redondo1) V(K.u1 - M, 1, 1); else P.push([K.u1, -M, 0, -1], [K.u1, M, 0, 1]);
if (K.redondo0) V(K.u0 + M, 1, -1); else P.push([K.u0, M, 0, 1], [K.u0, -M, 0, -1]);
S = P.length;
var W = Math.min(0.5 * M, 1.1 * N), X = K.fino ? [[0.75 * W, -0.06 * N, 0.35], [0.22 * W, 0.22 * N, 0.72], [-0.2 * W, 0.78 * N, 0.66], [-W, N, 0]] : [[0.5 * W, -0.08 * N, 0.6], [-0.1 * W, 0.72 * N, 0.66], [-W, N, 0]];
function Y(ha, ia) {
var ja = ha[1] + ha[3] * ia[0], ka = ja / K.r, la = Math.cos(ka), ma = Math.sin(ka), na = (K.r + ia[1]) * L, oa = (ha[0] + ha[2] * ia[0]) * L, pa = Math.sqrt(1 - ia[2] * ia[2]), qa = [], ra = [], sa;
for (sa = 0; sa < 3; sa++) { var ta = I[sa] * la + J[sa] * ma, ua = J[sa] * la - I[sa] * ma; qa.push(G[sa] + H[sa] * oa + ta * na); ra.push(ta * pa + (H[sa] * ha[2] + ua * ha[3]) * ia[2]); }
return F.v(qa, ra);
}
F.abrir(); var Z = X.map(function (ha) { return P.map(function (ia) { return Y(ia, ha); }); });
function _(ha, ia, ja) { F.t(ha, ia, ja); }
for (Q = 0; Q + 1 < Z.length; Q++) for (R = 0; R < S; R++) { var $ = (R + 1) % S; _(Z[Q][R], Z[Q][$], Z[Q + 1][$]); _(Z[Q][R], Z[Q + 1][$], Z[Q + 1][R]); }
var aa = Z[Z.length - 1], ba = Z[0]; for (R = 1; R + 1 < S; R++) { _(aa[0], aa[R], aa[R + 1]); _(ba[0], ba[R + 1], ba[R]); }
var ca = F.pos.slice(aa[0] * 3, aa[0] * 3 + 3), da = F.pos.slice(aa[1] * 3, aa[1] * 3 + 3), ea = F.pos.slice(aa[S >> 1] * 3, aa[S >> 1] * 3 + 3), fa = [da[0] - ca[0], da[1] - ca[1], da[2] - ca[2]], ga = [ea[0] - ca[0], ea[1] - ca[1], ea[2] - ca[2]];
if ((fa[1] * ga[2] - fa[2] * ga[1]) * I[0] + (fa[2] * ga[0] - fa[0] * ga[2]) * I[1] + (fa[0] * ga[1] - fa[1] * ga[0]) * I[2] < 0) for (Q = 0; Q < F.idx.length; Q += 3) if (F.idx[Q] >= U) { R = F.idx[Q + 1]; F.idx[Q + 1] = F.idx[Q + 2]; F.idx[Q + 2] = R; }
F.fechar();
}
function p(F, G, H, I) {
var J = [0, 1, 2].map(function (oa) { return Math.max(2, Math.ceil((G[oa + 3] - G[oa]) / H) + 1); }), K = [0, 1, 2].map(function (oa) { return (G[oa + 3] - G[oa]) / (J[oa] - 1); }), L = J[0], M = J[1], N = J[2], O = new Float32Array(L * M * N), P, Q, R, S, T = [], U = [], V = [], W = new Int32Array(L * M * N).fill(-1), X = I && I.esconde, Y = [];
function Z(oa, pa, qa) { return oa + L * (pa + M * qa); }
for (R = 0; R < N; R++) for (Q = 0; Q < M; Q++) for (P = 0; P < L; P++) O[Z(P, Q, R)] = F(G[0] + P * K[0], G[1] + Q * K[1], G[2] + R * K[2]);
function _(oa) { var pa = H * 0.08, qa = [F(oa[0] + pa, oa[1], oa[2]) - F(oa[0] - pa, oa[1], oa[2]), F(oa[0], oa[1] + pa, oa[2]) - F(oa[0], oa[1] - pa, oa[2]), F(oa[0], oa[1], oa[2] + pa) - F(oa[0], oa[1], oa[2] - pa)], ra = Math.sqrt(qa[0] * qa[0] + qa[1] * qa[1] + qa[2] * qa[2]) || 1; return [qa[0] / ra, qa[1] / ra, qa[2] / ra]; }
var $ = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
for (R = 0; R < N - 1; R++) for (Q = 0; Q < M - 1; Q++) for (P = 0; P < L - 1; P++) {
var aa = [O[Z(P, Q, R)], O[Z(P + 1, Q, R)], O[Z(P, Q + 1, R)], O[Z(P + 1, Q + 1, R)], O[Z(P, Q, R + 1)], O[Z(P + 1, Q, R + 1)], O[Z(P, Q + 1, R + 1)], O[Z(P + 1, Q + 1, R + 1)]], ba = [0, 0, 0], ca = 0;
for (S = 0; S < 12; S++) { var da = $[S][0], ea = $[S][1]; if ((aa[da] < 0) === (aa[ea] < 0)) continue; var fa = aa[da] / (aa[da] - aa[ea]); ba[0] += (da & 1) + ((ea & 1) - (da & 1)) * fa; ba[1] += (da >> 1 & 1) + ((ea >> 1 & 1) - (da >> 1 & 1)) * fa; ba[2] += (da >> 2) + ((ea >> 2) - (da >> 2)) * fa; ca++; }
if (!ca) continue; var ga = [G[0] + (P + ba[0] / ca) * K[0], G[1] + (Q + ba[1] / ca) * K[1], G[2] + (R + ba[2] / ca) * K[2]], ha = _(ga);
for (S = 0; S < 2; S++) { var ia = F(ga[0], ga[1], ga[2]); ia = Math.max(-H * 0.5, Math.min(H * 0.5, ia)); ga = [ga[0] - ha[0] * ia, ga[1] - ha[1] * ia, ga[2] - ha[2] * ia]; ha = _(ga); }
W[Z(P, Q, R)] = T.length / 3; T.push(ga[0], ga[1], ga[2]); U.push(ha[0], ha[1], ha[2]); Y.push(X ? !!X(ga[0], ga[1], ga[2]) : false);
}
function ja(oa, pa, qa, ra, sa) { if (oa < 0 || pa < 0 || qa < 0 || ra < 0 || (Y[oa] && Y[pa] && Y[qa] && Y[ra])) return; if (sa) V.push(oa, qa, pa, oa, ra, qa); else V.push(oa, pa, qa, oa, qa, ra); }
for (R = 0; R < N - 1; R++) for (Q = 0; Q < M - 1; Q++) for (P = 0; P < L - 1; P++) {
var ka = O[Z(P, Q, R)] < 0; if (Q && R && ka !== (O[Z(P + 1, Q, R)] < 0)) ja(W[Z(P, Q - 1, R - 1)], W[Z(P, Q, R - 1)], W[Z(P, Q, R)], W[Z(P, Q - 1, R)], !ka);
if (P && R && ka !== (O[Z(P, Q + 1, R)] < 0)) ja(W[Z(P - 1, Q, R - 1)], W[Z(P - 1, Q, R)], W[Z(P, Q, R)], W[Z(P, Q, R - 1)], !ka);
if (P && Q && ka !== (O[Z(P, Q, R + 1)] < 0)) ja(W[Z(P - 1, Q - 1, R)], W[Z(P, Q - 1, R)], W[Z(P, Q, R)], W[Z(P - 1, Q, R)], !ka);
}
var la = {}, ma = [], na = []; V = V.map(function (oa) { if (la[oa] == null) { la[oa] = ma.length / 3; ma.push(T[oa * 3], T[oa * 3 + 1], T[oa * 3 + 2]); na.push(U[oa * 3], U[oa * 3 + 1], U[oa * 3 + 2]); } return la[oa]; });
return { pos: ma, nrm: na, idx: V };
}
function q(F, G, H) { var I = Math.max(H - Math.abs(F - G), 0) / H; return Math.min(F, G) - I * I * H / 4; }
function r(F, G, H, I, J, K, L) { var M = Math.abs(F) - I + L, N = Math.abs(G) - J + L, O = Math.abs(H) - K + L, P = Math.max(M, 0), Q = Math.max(N, 0), R = Math.max(O, 0); return Math.sqrt(P * P + Q * Q + R * R) + Math.min(Math.max(M, N, O), 0) - L; }
function s(F, G, H, I, J) { var K = G - I + J, L = Math.abs(F) - H + J, M = Math.max(K, 0), N = Math.max(L, 0); return Math.sqrt(M * M + N * N) + Math.min(Math.max(K, L), 0) - J; }
var t = {
A: [[[0, 0], [0.35, 1], [0.7, 0]], [[0.13, 0.36], [0.57, 0.36]]], B: [[[0, 0], [0, 1], [0.42, 1], [0.6, 0.87], [0.6, 0.65], [0.42, 0.53], [0, 0.53]], [[0.42, 0.53], [0.66, 0.4], [0.66, 0.13], [0.45, 0], [0, 0]]],
C: [[[0.68, 0.82], [0.5, 1], [0.2, 1], [0, 0.78], [0, 0.22], [0.2, 0], [0.5, 0], [0.68, 0.18]]], D: [[[0, 0], [0, 1], [0.42, 1], [0.68, 0.75], [0.68, 0.25], [0.42, 0], [0, 0]]],
I: [[[0.35, 0], [0.35, 1]]], L: [[[0, 1], [0, 0], [0.62, 0]]], O: [[[0.2, 0], [0, 0.22], [0, 0.78], [0.2, 1], [0.5, 1], [0.7, 0.78], [0.7, 0.22], [0.5, 0], [0.2, 0]]],
R: [[[0, 0], [0, 1], [0.44, 1], [0.64, 0.87], [0.64, 0.62], [0.44, 0.49], [0, 0.49]], [[0.4, 0.49], [0.68, 0]]], Z: [[[0.02, 1], [0.68, 1], [0.02, 0], [0.68, 0]]],
"1": [[[0.14, 0.76], [0.38, 1], [0.38, 0]]], "2": [[[0.04, 0.78], [0.2, 1], [0.5, 1], [0.66, 0.8], [0.62, 0.58], [0.04, 0], [0.68, 0]]], "3": [[[0.04, 0.96], [0.62, 0.96], [0.32, 0.58], [0.52, 0.56], [0.68, 0.38], [0.64, 0.12], [0.42, 0], [0.18, 0.02], [0.02, 0.16]]],
"4": [[[0.5, 0], [0.5, 1], [0, 0.3], [0.7, 0.3]]]
};
function u(F, G) { var H = [], I = 0.98 * G, J = -(F.length * I - 0.28 * G) / 2; F.split("").forEach(function (K) { (t[K] || []).forEach(function (L) { H.push(L.map(function (M) { return [J + M[0] * G, (M[1] - 0.5) * G]; })); }); J += I; }); return H; }
function v(F, G) {
var H = /^(?:(\d+) ?)?(?:(\d)\/(\d))?$/.exec(F), I = [], J; if (!H) return I; J = !!H[2]; function K(M, N, O) { M.forEach(function (P) { I.push(P.map(function (Q) { return [Q[0] + N, Q[1] + O]; })); }); }
if (H[1]) K(u(H[1], G * (J ? 0.8 : 1)), J ? -G * 0.72 : 0, 0); var L = H[1] && J ? G * 0.24 : 0;
if (J) { K(u(H[2], G * 0.62), L - G * 0.3, G * 0.3); K(u(H[3], G * 0.62), L + G * 0.34, -G * 0.28); I.push([[L - G * 0.34, -G * 0.34], [L + G * 0.36, G * 0.3]]); } return I;
}
function w(F, G, H, I) {
var J = [], K = [], L = [], M = I.larg / 2, N = I.alt, O = I.passo || 1.6;
function P(R, S) { var T = H, U, V; for (U = 0; U < 60; U++) { V = F(R, S, T); if (V < 0.004) return T; T -= Math.max(0.01, V * 0.9); if (T < -H) return null; } return T; }
function Q(R, S, T) { var U = 0.05, V = [F(R + U, S, T) - F(R - U, S, T), F(R, S + U, T) - F(R, S - U, T), F(R, S, T + U) - F(R, S, T - U)], W = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2]) || 1; return [V[0] / W, V[1] / W, V[2] / W]; }
G.forEach(function (R) {
var S = [], T, U, V = null, W = null; function X() { if (V != null) { if (V === W) { J.length -= 12; K.length -= 12; L.length -= 6; } else L.push(V, V + 2, V + 1, V, V + 3, V + 2); } V = null; }
for (T = 0; T < R.length; T++) { if (T) { var Y = R[T][0] - R[T - 1][0], Z = R[T][1] - R[T - 1][1], _ = Math.max(1, Math.ceil(Math.sqrt(Y * Y + Z * Z) / O)); for (U = 1; U < _; U++) S.push([R[T - 1][0] + Y * U / _, R[T - 1][1] + Z * U / _]); } S.push(R[T]); }
for (T = 0; T < S.length; T++) {
var $ = S[Math.max(0, T - 1)], aa = S[Math.min(S.length - 1, T + 1)], ba = [aa[0] - $[0], aa[1] - $[1]], ca = Math.sqrt(ba[0] * ba[0] + ba[1] * ba[1]) || 1, da = [-ba[1] / ca, ba[0] / ca], ea = P(S[T][0], S[T][1]); if (ea == null) { X(); continue; }
var fa = Q(S[T][0], S[T][1], ea), ga = J.length / 3, ha = P(S[T][0] - da[0] * M, S[T][1] - da[1] * M), ia = P(S[T][0] + da[0] * M, S[T][1] + da[1] * M); if (ha == null || ia == null) { X(); continue; }
[[-1, -0.1, ha], [-0.42, N, null], [0.42, N, null], [1, -0.1, ia]].forEach(function (ja) { var ka = ja[2] == null ? ea : ja[2], la = ja[1], ma = S[T][0] + da[0] * M * ja[0] + fa[0] * la, na = S[T][1] + da[1] * M * ja[0] + fa[1] * la, oa = Math.abs(ja[0]) > 0.9 ? 1.5 : 0.45, pa = ja[0] < 0 ? -1 : 1, qa = [fa[0] + da[0] * pa * oa, fa[1] + da[1] * pa * oa, fa[2]], ra = Math.sqrt(qa[0] * qa[0] + qa[1] * qa[1] + qa[2] * qa[2]); J.push(ma, na, ka + fa[2] * la); K.push(qa[0] / ra, qa[1] / ra, qa[2] / ra); });
if (V != null) for (U = 0; U < 4; U++) L.push(V + U, ga + U, ga + (U + 1) % 4, V + U, ga + (U + 1) % 4, V + (U + 1) % 4);
else { L.push(ga, ga + 1, ga + 2, ga, ga + 2, ga + 3); W = ga; }
V = ga;
}
X();
});
return { pos: J, nrm: K, idx: L };
}
function x(F) { if (F <= 0) return 0.5; var G = Math.sqrt(F * F + 4); return (F * F + 2) / (2 * G) - F / 2; }
function y(F, G, H, I) {
var J = H ? (H.length === 3 ? H : [Number(H.x) || 0, Number(H.y) || 0, Number(H.z) || 0]) : [0, 0, 0], K = (G || []).filter(function (N) { return N && N.dir && N.z > 0; }); if (!K.length) return F;
var L = z(K, I), M = L ? L.T : -0.002;
K = K.map(function (N) { var O = (Number(N.dn) || 0) / 2000; return { d: N.dir, z: N.z, zb: N.z - (Number(N.pb) || 0), rt: O > 0 ? O * 1.03 + 5e-4 : 1e9, rb: N.rBoca > 0 ? N.rBoca * 1.13e-3 : O > 0 ? O * 1.45 : 1e9 }; });
F.forEach(function (N) {
var O = N.malha; if (!O || O.esc || N.decal || N.papel === "marca" || N.papel === "marcacao" || !O.nrm) return;
var P = O.pos.length / 3, Q = new Array(P), R = false, S, T, U = O.pele || [], V;
for (V = 0; V < U.length; V++) for (S = U[V].v; S < U[V].v1; S++) Q[S] = 0;
for (S = 0; S < P; S++) {
if (Q[S] === 0) continue;
var W = O.pos[S * 3] - J[0], X = O.pos[S * 3 + 1] - J[1], Y = O.pos[S * 3 + 2] - J[2], Z = O.nrm[S * 3], _ = O.nrm[S * 3 + 1], $ = O.nrm[S * 3 + 2], aa = -1, ba;
for (T = 0; T < K.length; T++) {
var ca = K[T], da = ca.d, ea = W * da[0] + X * da[1] + Y * da[2]; if (ea < M) continue; var fa = W - ea * da[0], ga = X - ea * da[1], ha = Y - ea * da[2], ia = Math.sqrt(fa * fa + ga * ga + ha * ha); if (ia < 1e-5 || ia > (ea > ca.zb ? ca.rb : ca.rt)) continue;
if ((Z * fa + _ * ga + $ * ha) / ia <= -0.3) ba = 2 * x((ca.z - ea) / ia);
else if (ea < ca.z - 0.0015 && ia <= ca.rt && Math.abs(ea - ca.zb) < 0.0012 && Z * da[0] + _ * da[1] + $ * da[2] > 0.6) { ba = (ca.z - ea) / ca.rt; ba = 1 / (1 + ba * ba); }
else continue;
if (ba > aa) aa = ba;
}
if (aa < 0 && L) { ba = L.ve(W, X, Y, Z, _, $, K); if (ba > aa) aa = ba; }
if (aa >= 0) { Q[S] = Math.round((1 - aa) * 1000) / 1000; R = true; } else Q[S] = 0;
}
if (R) O.esc = Q;
});
return F;
}
function z(F, G) {
if (F.length !== 2 || !(G > 0)) return null; var H = F[0].dir, I = F[1].dir, J = H[0] * I[0] + H[1] * I[1] + H[2] * I[2], K = Math.PI - Math.acos(Math.max(-1, Math.min(1, J))); if (K < 0.05 || K > 3) return null;
var L = Math.min(G * Math.tan(K / 2), F[0].z * 0.98, F[1].z * 0.98), M = L / Math.tan(K / 2), N = [H[0] + I[0], H[1] + I[1], H[2] + I[2]], O = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]), P = N.map(function (V) { return V / O * M / Math.cos(K / 2); });
function Q(V) { var W = [V[0] * L - P[0], V[1] * L - P[1], V[2] * L - P[2]]; return W.map(function (X) { return X / M; }); }
var R = Q(H), S = Q(I), T = [H[1] * I[2] - H[2] * I[1], H[2] * I[0] - H[0] * I[2], H[0] * I[1] - H[1] * I[0]], U = Math.sqrt(T[0] * T[0] + T[1] * T[1] + T[2] * T[2]); T = T.map(function (V) { return V / U; });
return { T: L, ve: function (V, W, X, Y, Z, _, $) {
var aa = V - P[0], ba = W - P[1], ca = X - P[2], da = aa * T[0] + ba * T[1] + ca * T[2]; aa -= da * T[0]; ba -= da * T[1]; ca -= da * T[2]; var ea = Math.sqrt(aa * aa + ba * ba + ca * ca); if (ea < 1e-6) return -1; aa /= ea; ba /= ea; ca /= ea;
var fa = Math.acos(Math.max(-1, Math.min(1, aa * R[0] + ba * R[1] + ca * R[2]))); if (fa + Math.acos(Math.max(-1, Math.min(1, aa * S[0] + ba * S[1] + ca * S[2]))) > K + 0.02) return -1;
var ga = V - P[0] - aa * M, ha = W - P[1] - ba * M, ia = X - P[2] - ca * M, ja = Math.sqrt(ga * ga + ha * ha + ia * ia); if (ja < 1e-5 || ja > Math.max($[0].rt, $[1].rt) || (Y * ga + Z * ha + _ * ia) / ja > -0.3) return -1;
return Math.max(2 * x(($[0].z - L + fa * M) / ja), 2 * x(($[1].z - L + Math.max(0, K - fa) * M) / ja));
} };
}
function A(F, G) { return F.map(function (H, I) { if (H <= 0.25 || H >= 0.85 || (G && G[I] > 0)) return H; return H < 0.7 ? 0.25 + 0.35 * (H - 0.25) : 0.4075 + 2.95 * (H - 0.7); }); }
function B(F, G) {
var H = i("HidPecaFoto", "./hidpecafoto.js"); if (!H) return F; var I = F.filter(function (R) { return R.malha && R.malha.idx && R.malha.idx.length && !R.decal; });
if (!I.length) return F; var J = 0, K = [1e9, 1e9, 1e9], L = [-1e9, -1e9, -1e9], M;
I.forEach(function (R) { var S = R.malha.pos; for (M = 0; M < S.length; M++) { if (S[M] < K[M % 3]) K[M % 3] = S[M]; if (S[M] > L[M % 3]) L[M % 3] = S[M]; } }); J = Math.max(L[0] - K[0], L[1] - K[1], L[2] - K[2]);
var N = function (R) { return G && G.refl ? G.refl(R) : R.papel === "anel" ? 0.04 : 0.8; }, O = I.map(function (R) { var S = R.malha.pele || [], T = R.malha.idx; if (S.length) T = T.filter(function (U, V) { return S.every(function (W) { return V < W.i || V >= W.i1; }); }); return { v: R.malha.pos, f: T, r: N(R) }; }), P = [];
I.forEach(function (R, S) { (R.malha.pele || []).forEach(function (T) { P.push({ k: S, q: T, j: O.length }); O.push({ v: R.malha.pos.slice(T.v * 3, T.v1 * 3), f: R.malha.idx.slice(T.i, T.i1).map(function (U) { return U - T.v; }), r: N(R), tapa: false }); }); });
var Q = H.oclusao(O, { alcance: (G && G.alcance) || J * 1.2, raios: (G && G.raios) || 64, rebote: O.map(function (R) { return R.r; }) });
Q = Q.map(function (R) { return Array.prototype.slice.call(R); }); P.forEach(function (R) { for (M = R.q.v; M < R.q.v1; M++) Q[R.k][M] = Q[R.j][M - R.q.v]; });
return F.map(function (R) { var S = I.indexOf(R); if (S < 0) return R; var T = {}, U = {}, V = C(R.malha, Q[S]), W = R.malha.escFixa ? R.malha.esc : null; if (W && W.length === V.length) V = V.map(function (X, Y) { return Math.max(X, W[Y]); }); Object.keys(R).forEach(function (X) { T[X] = R[X]; }); Object.keys(R.malha).forEach(function (X) { U[X] = R.malha[X]; }); if (R.malha.esc && !R.malha.escFixa) U.dentro = R.malha.esc; if (G && G.plastico) V = A(V, U.dentro); U.esc = V; T.malha = U; T.esc = V; return T; });
}
function C(F, G) {
var H = {}, I = [], J = F.pos.length / 3, K, L, M, N; for (K = 0; K < J; K++) { M = Math.round(F.pos[K * 3] * 2e4) + "," + Math.round(F.pos[K * 3 + 1] * 2e4) + "," + Math.round(F.pos[K * 3 + 2] * 2e4) + "," + Math.round(F.nrm[K * 3] * 6) + "," + Math.round(F.nrm[K * 3 + 1] * 6) + "," + Math.round(F.nrm[K * 3 + 2] * 6); if (H[M] == null) H[M] = K; I.push(H[M]); }
var O = [], P = 0; G = Array.prototype.slice.call(G); for (K = 0; K < J; K++) { O.push(G[K] >= 0.995); if (O[K]) P++; }
for (N = 0; N < 4 && P && P < J; N++) {
var Q = new Float64Array(J), R = new Float64Array(J); for (K = 0; K < F.idx.length; K += 3) for (L = 0; L < 3; L++) for (M = 1; M < 3; M++) { var S = F.idx[K + L], T = F.idx[K + (L + M) % 3]; if (O[S] && !O[T]) { Q[I[S]] = R[I[S]] ? Math.min(Q[I[S]], G[T]) : G[T]; R[I[S]] = 1; } }
for (K = 0; K < J; K++) if (O[K] && R[I[K]]) { G[K] = Q[I[K]]; O[K] = false; P--; }
}
(F.pele || []).forEach(function (Y) {
var Z = Y.voltas - 1; for (K = 0; K <= Z; K++) { M = Y.v + K * Y.linhas; G[M] = Math.min(G[M], G[M + 1]); var _ = Y.v + Y.voltas * Y.linhas + K * 3; G[_] = G[M + Y.linhas - 1]; G[_ + 1] = G[_ + 2] = G[M]; }
});
for (N = 0; N < 2; N++) {
var U = new Float64Array(J), V = new Float64Array(J); for (K = 0; K < J; K++) { U[I[K]] += G[K] * 2; V[I[K]] += 2; }
for (K = 0; K < F.idx.length; K += 3) for (L = 0; L < 3; L++) { var W = F.idx[K + L], X = F.idx[K + (L + 1) % 3]; if (Math.abs(G[W] - G[X]) < 0.25) { U[I[W]] += G[X]; V[I[W]]++; U[I[X]] += G[W]; V[I[X]]++; } }
G = G.map(function (Y, Z) { return Math.round(U[I[Z]] / V[I[Z]] * 1000) / 1000; });
}
return G;
}
function D(F, G) { var H = 1 - Math.max(0, Math.min(1, F)); return H / (1 - Math.max(0, Math.min(0.97, G)) * (1 - H)); }
var E = { VERSAO: 1, CONVEXO: b, CONCAVO: c, SUAVE: d, limpa: k, arredondar: l, semChanfro: j, ve: x, interior: y, bolsa: m, filete: n, nervura: o, fundido: p, junta: q, caixaArr: r, cilindro: s, palavra: u, bitola: v, relevo: w, realcar: B, rebote: D };
a.HidPecaMotor = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
