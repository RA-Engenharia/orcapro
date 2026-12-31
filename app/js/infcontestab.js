/*RA:eb935a8b1cf87a573bb6b0ec8d8cd035:b3018fc1ee4749b20f31a2c45e043451*/
(function (a) {
"use strict";
var b = 9.81;
function c(F) { return Array.isArray(F) ? F : []; }
function d(F) { return typeof F === "number" && isFinite(F); }
function e(F, G) { if (F == null || F === "") return G; var H = Number(String(F).replace(",", ".")); return isFinite(H) ? H : G; }
function f(F) { return F * Math.PI / 180; }
function g(F) {
var G = [], H = [], I, J = c(F);
for (I = 0; I + 1 < J.length; I += 2) { var K = e(J[I], NaN), L = e(J[I + 1], NaN); if (d(K) && d(L)) { G.push(K); H.push(L); } }
var M = G.map(function (P, Q) { return Q; }).sort(function (P, Q) { return G[P] - G[Q] || P - Q; });
var N = M.map(function (P) { return G[P]; }), O = M.map(function (P) { return H[P]; });
return { X: N, Y: O, n: N.length, xmin: N[0], xmax: N[N.length - 1] };
}
function h(F, G, H) {
var I = F.n; if (I < 2) return null;
if (G < F.xmin - 1e-9 || G > F.xmax + 1e-9) { if (!H) return null; return G < F.xmin ? F.Y[0] : F.Y[I - 1]; }
var J = 0, K = I - 1, L;
while (K - J > 1) { L = (J + K) >> 1; if (F.X[L] <= G) J = L; else K = L; }
var M = F.X[K] - F.X[J]; if (M < 1e-12) return Math.max(F.Y[J], F.Y[K]);
return F.Y[J] + (F.Y[K] - F.Y[J]) * (G - F.X[J]) / M;
}
function i(F) {
F = F || {}; var G = [], H;
var I = g(F.perfil); if (I.n < 2) G.push("pendente: perfil do terreno de projeto (mínimo 2 pontos).");
var J = c(F.camadas).map(function (V) { return { nome: String(V && V.nome || ""), topo: e(V && V.topo, null), gamma: e(V && V.gamma, null), gsat: e(V && V.gsat, null), c: e(V && V.c, null), phi: e(V && V.phi, null) }; });
if (!J.length) G.push("pendente: camadas de solo (γ, c', φ').");
J.sort(function (V, W) { return (W.topo == null ? Infinity : W.topo) - (V.topo == null ? Infinity : V.topo); });
if (J.length) J[0].topo = Infinity;
var K = F.agua || {}, L = K.modo === "piezo" ? "piezo" : (K.modo === "ru" ? "ru" : "nenhum"), M = null, N = 0;
if (L === "piezo") { M = g(K.pts); if (M.n < 1) { G.push("pendente: linha piezométrica (pontos X, cota)."); L = "nenhum"; } else if (M.n === 1) { M = { X: [M.X[0] - 1, M.X[0] + 1], Y: [M.Y[0], M.Y[0]], n: 2, xmin: M.X[0] - 1, xmax: M.X[0] + 1 }; } }
if (L === "ru") { N = e(K.ru, NaN); if (!d(N) || N < 0 || N > 1) { G.push("pendente: ru informado (0 a 1)."); N = 0; L = "nenhum"; } }
J.forEach(function (V, W) {
var X = V.nome || ("camada " + (W + 1));
if (V.gamma == null) G.push("pendente: γ da camada \"" + X + "\"."); if (V.c == null) G.push("pendente: c' da camada \"" + X + "\"."); if (V.phi == null) G.push("pendente: φ' da camada \"" + X + "\".");
if (L === "piezo" && V.gsat == null) G.push("pendente: γ saturado da camada \"" + X + "\" (há linha piezométrica).");
});
var O = c(F.sobrecarga).map(function (V) { return { q: e(V && V.q, 0), x0: e(V && V.x0, NaN), x1: e(V && V.x1, NaN) }; }).filter(function (V) { return V.q > 0 && d(V.x0) && d(V.x1) && V.x1 > V.x0; });
var P = c(F.blocos).map(function (V) { return { poly: c(V.poly).map(function (W) { return [Number(W[0]), Number(W[1])]; }), gamma: e(V.gamma, null) }; }).filter(function (V) { return V.poly.length >= 3; });
P.forEach(function (V) { if (V.gamma == null) G.push("pendente: γ do material do muro."); V.xmin = Math.min.apply(null, V.poly.map(function (W) { return W[0]; })); V.xmax = Math.max.apply(null, V.poly.map(function (W) { return W[0]; })); });
var Q = Infinity, R = -Infinity; for (H = 0; H < I.n; H++) { Q = Math.min(Q, I.Y[H]); R = Math.max(R, I.Y[H]); }
var S = e(F.fundo, NaN); if (!d(S)) { S = null; G.push("pendente: cota do fundo do modelo (limite inferior dos círculos)."); }
var T = R - Q, U = e(F.tamanhoMinCirculo, NaN); if (!d(U) || U < 0) U = Math.max(0.5, 0.05 * (d(T) ? T : 0));
return { P: I, trinca: F.trinca === "auto" ? "auto" : Math.max(0, e(F.trinca, 0)), trincaAgua: !!F.trincaAgua, saidaMax: e(F.saidaMax, null), tamMin: U, camadas: J, modoAgua: L, Wp: M, ru: N, sobrecarga: O, blocos: P, fundo: S, ymin: Q, ymax: R, pendencias: G, ok: G.length === 0 };
}
function j(F, G) {
var H = F.camadas, I, J = H.length; if (!J) return null;
for (I = J - 1; I >= 0; I--) if (G <= H[I].topo + 1e-12) return H[I];
return H[0];
}
function k(F, G, H) {
var I = 0, J = F.length, K;
for (K = 0; K < J; K++) { var L = F[K], M = F[(K + 1) % J], N = (M[0] - L[0]) * (H - L[1]) - (M[1] - L[1]) * (G - L[0]); if (N > 1e-12) { if (I < 0) return false; I = 1; } else if (N < -1e-12) { if (I > 0) return false; I = -1; } }
return true;
}
function l(F, G) {
var H = F.length, I = Infinity, J = -Infinity, K, L = false;
for (K = 0; K < H; K++) {
var M = F[K], N = F[(K + 1) % H], O = M[0], P = N[0];
if (Math.abs(P - O) < 1e-12) { if (Math.abs(G - O) < 1e-9) { I = Math.min(I, M[1], N[1]); J = Math.max(J, M[1], N[1]); L = true; } continue; }
var Q = (G - O) / (P - O); if (Q < -1e-12 || Q > 1 + 1e-12) continue;
var R = M[1] + (N[1] - M[1]) * Q; I = Math.min(I, R); J = Math.max(J, R); L = true;
}
return L && J > I + 1e-12 ? [I, J] : null;
}
function m(F, G) { return F.modoAgua === "piezo" ? h(F.Wp, G, true) : null; }
function n(F, G, H, I) {
var J = [], K;
for (K = 0; K + 1 < F.n; K++) {
var L = F.X[K], M = F.Y[K], N = F.X[K + 1] - L, O = F.Y[K + 1] - M, P = L - G, Q = M - H;
var R = N * N + O * O, S = 2 * (P * N + Q * O), T = P * P + Q * Q - I * I, U = S * S - 4 * R * T;
if (R < 1e-18 || U < 0) continue; var V = Math.sqrt(U), W = (-S - V) / (2 * R), X = (-S + V) / (2 * R);
if (W >= -1e-12 && W <= 1 + 1e-12) J.push([L + N * W, M + O * W]); if (X >= -1e-12 && X <= 1 + 1e-12 && V > 1e-12) J.push([L + N * X, M + O * X]);
}
return J;
}
function o(F, G, H, I, J) {
var K, L = null; G.sort(function (R, S) { return R[0] - S[0] || R[1] - S[1]; });
for (K = 0; K + 1 < G.length; K++) {
var M = G[K], N = G[K + 1]; if (N[0] - M[0] < 1e-9) continue;
var O = (M[0] + N[0]) / 2, P = O - H; if (Math.abs(P) >= J || h(F, O, true) <= I - Math.sqrt(J * J - P * P) + 1e-9) continue;
var Q = Math.max(M[1], N[1]); if (!L || Q > L.alt + 1e-9 || (Q > L.alt - 1e-9 && N[0] - M[0] > L.b[0] - L.a[0])) L = { a: M, b: N, alt: Q };
}
return L;
}
function p(F, G, H, I) {
var J = F.length, K, L = false, M = false, N = false;
for (K = 0; K < J; K++) {
var O = F[K], P = F[(K + 1) % J], Q = P[0] - O[0], R = P[1] - O[1], S = O[0] - G, T = O[1] - H;
if (Math.sqrt(S * S + T * T) > I + 1e-6) M = true; else if (Math.sqrt(S * S + T * T) < I - 1e-6) L = true;
var U = Q * Q + R * R; if (U < 1e-18) continue;
var V = Math.max(0, Math.min(1, -(S * Q + T * R) / U)), W = S + V * Q, X = T + V * R;
if (Math.sqrt(W * W + X * X) < I - 1e-6) L = true;
var Y = 2 * (S * Q + T * R), Z = S * S + T * T - I * I, _ = Y * Y - 4 * U * Z;
if (_ > 0) { var $ = Math.sqrt(_), aa, ba = [(-Y - $) / (2 * U), (-Y + $) / (2 * U)]; for (aa = 0; aa < 2; aa++) if (ba[aa] >= 0 && ba[aa] <= 1 && O[1] + ba[aa] * R < H) N = true; }
}
return L && M && N;
}
function q(F, G) {
if (F.trinca !== "auto") return F.trinca || 0;
var H = h(F.P, G, true), I = H, J = 0, K = m(F, G), L;
for (L = 0; L < F.camadas.length; L++) {
var M = F.camadas[L], N = L + 1 < F.camadas.length ? F.camadas[L + 1].topo : -Infinity; if (N >= I) continue;
var O = Math.tan(Math.PI / 4 - f(M.phi || 0) / 2), P = 2 * (M.c || 0) / O, Q = M.gamma > 0 ? I - (P - J) / M.gamma : I;
if (Q >= I) break; if (K != null && K > Math.max(Q, N)) { I = Math.min(I, K); break; }
if (Q >= N) { I = Q; break; }
J += M.gamma * (I - N); I = N;
}
return Math.max(0, H - I);
}
function r(F, G, H, I, J, K, L) {
function M(U) { return h(F.P, U, true) - (H - Math.sqrt(Math.max(0, I * I - (U - G) * (U - G)))); }
var N = M(J); if (N > L + 1e-6) return null;
var O = 40, P, Q = J, R; for (P = 1; P <= O; P++) {
R = J + (K - J) * P / O;
if (M(R) >= L) { for (var S = 0; S < 40; S++) { var T = (Q + R) / 2; if (M(T) >= L) R = T; else Q = T; } return R; }
Q = R;
}
return J;
}
function s(F, G, H, I, J) {
var K; for (K = 0; K < F.blocos.length; K++) if (p(F.blocos[K].poly, G, H, I)) return { ok: false, motivo: "o círculo atravessa o muro" };
var L = F.P, M = o(L, n(L, G, H, I), G, H, I); if (!M) return { ok: false, motivo: "o círculo não corta o terreno" };
var N = M.a[0], O = M.b[0]; if (O - N < 1e-6) return { ok: false, motivo: "corte vazio" };
var P = M.a[1], Q = M.b[1], R = P >= Q ? 1 : -1, S = null;
if (H < Math.min(P, Q) - 1e-6) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
if (F.saidaMax != null && Math.min(P, Q) > F.saidaMax + 1e-6) return { ok: false, motivo: "o círculo sai acima da cota permitida" };
var T = R > 0 ? N : O, U = F.trinca ? Math.min(q(F, T), Math.abs(P - Q) / 2) : 0;
if (U > 0.01) {
var V = r(F, G, H, I, T, R > 0 ? O : N, U);
if (V == null) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
if (Math.abs(V - T) > 1e-9 || H < Math.max(P, Q) - 1e-6) { var W = h(L, V, true); S = { x: V, topo: W, fundo: H - Math.sqrt(Math.max(0, I * I - (V - G) * (V - G))) }; S.z = S.topo - S.fundo; if (R > 0) N = V; else O = V; }
} else if (H < Math.max(P, Q) - 1e-6) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
if (F.tamMin != null && O - N < F.tamMin - 1e-9) return { ok: false, motivo: "círculo menor que o mínimo (" + F.tamMin + " m de largura)" };
if (F.fundo != null && (G > N && G < O ? H - I : Math.min(H - Math.sqrt(Math.max(0, I * I - (N - G) * (N - G))), H - Math.sqrt(Math.max(0, I * I - (O - G) * (O - G))))) < F.fundo - 1e-6) return { ok: false, motivo: "o círculo passa abaixo do fundo do modelo" };
var X = [], Y = [], Z, _ = 0, $ = 0, aa; for (Z = 0; Z <= J; Z++) X.push(N + (O - N) * Z / J);
for (aa = 1; aa < F.camadas.length; aa++) { var ba = H - F.camadas[aa].topo; if (!(ba > 0 && ba < I)) continue; var ca = Math.sqrt(I * I - ba * ba); [G - ca, G + ca].forEach(function (Oa) { if (Oa > N + 1e-6 && Oa < O - 1e-6) X.push(Oa); }); }
if (X.length > J + 1) X.sort(function (Oa, Pa) { return Oa - Pa; });
for (Z = 0; Z + 1 < X.length; Z++) {
var da = X[Z + 1] - X[Z]; if (da < 1e-9) continue;
var ea = X[Z] + 0.5 * da, fa = ea - G; if (Math.abs(fa) >= I) return { ok: false, motivo: "base vertical" };
var ga = Math.sqrt(I * I - fa * fa), ha = H - ga, ia = h(L, ea, true); if (ia == null || ia - ha <= 1e-6) continue;
var ja, ka = false; for (ja = 0; ja < F.blocos.length; ja++) { var la = F.blocos[ja]; if (ea >= la.xmin && ea <= la.xmax && k(la.poly, ea, ha + 1e-7)) { ka = true; break; } }
if (ka) return { ok: false, motivo: "o círculo atravessa o muro" };
var ma = j(F, ha + 1e-9); if (!ma) return { ok: false, motivo: "sem camada" };
var na = [ha, ia], oa, pa = m(F, ea), qa = [];
for (oa = 1; oa < F.camadas.length; oa++) { var ra = F.camadas[oa].topo; if (ra > ha && ra < ia) na.push(ra); }
if (pa != null && pa > ha && pa < ia) na.push(pa);
for (ja = 0; ja < F.blocos.length; ja++) { var sa = l(F.blocos[ja].poly, ea); if (sa) { qa.push([sa, F.blocos[ja].gamma]); if (sa[0] > ha && sa[0] < ia) na.push(sa[0]); if (sa[1] > ha && sa[1] < ia) na.push(sa[1]); } }
na.sort(function (Oa, Pa) { return Oa - Pa; });
var ta = 0, ua = 0, va;
for (va = 0; va + 1 < na.length; va++) {
var wa = na[va], xa = na[va + 1], ya = xa - wa; if (ya <= 1e-12) continue; var za = (wa + xa) / 2, Aa = null, Ba;
for (ja = 0; ja < qa.length; ja++) if (za > qa[ja][0][0] && za < qa[ja][0][1]) { Aa = qa[ja][1]; break; }
if (Aa != null) { ta += Aa * ya; continue; }
var Ca = j(F, za); Ba = (pa != null && za < pa && Ca.gsat != null) ? Ca.gsat : Ca.gamma; if (Ba == null) return { ok: false, motivo: "peso específico pendente" };
ta += Ba * ya; ua += Ba * ya;
}
var Da = 0;
if (F.modoAgua === "piezo" && pa != null && pa > ia) { var Ea = pa - ia; ta += b * Ea; var Fa = (h(L, ea + da / 2, true) - h(L, ea - da / 2, true)) / da, Ga = b * Ea * da * Fa; Da = R * (H - ia) * Ga / I; }
var Ha = 0; for (ja = 0; ja < F.sobrecarga.length; ja++) { var Ia = F.sobrecarga[ja], Ja = Math.min(Ia.x1, ea + da / 2) - Math.max(Ia.x0, ea - da / 2); if (Ja > 0) Ha += Ia.q * Ja / da; }
var Ka = 0; if (F.modoAgua === "piezo" && pa != null) Ka = b * Math.max(0, pa - ha); else if (F.modoAgua === "ru") Ka = F.ru * ua;
var La = ga / I, Ma = -R * fa / I, Na = (ta + Ha) * da;
if (ma.phi == null || ma.c == null) return { ok: false, motivo: "parâmetro pendente" };
Y.push({ x: ea, b: da, l: da / La, W: Na, tw: Da, ul: F.modoAgua === "piezo" ? Ka * da * La : Ka * da / La, sinA: Ma, cosA: La, c: ma.c, tanPhi: Math.tan(f(ma.phi)), u: Ka, yb: ha, yg: ia });
_++; $ += da;
}
if (_ < J * 0.6) return { ok: false, motivo: "círculo quase fora do terreno" };
if (S && F.trincaAgua && S.z > 0) Y[R > 0 ? 0 : Y.length - 1].tw += 0.5 * b * S.z * S.z * (H - S.fundo - S.z / 3) / I;
return { ok: true, fatias: Y, xa: N, xb: O, dir: R, trinca: S };
}
function t(F) {
var G = 0, H = 0, I; for (I = 0; I < F.length; I++) { var J = F[I]; G += J.c * J.l + Math.max(0, J.W * J.cosA - (J.ul != null ? J.ul : J.u * J.l)) * J.tanPhi; H += J.W * J.sinA + (J.tw || 0); }
var K = H > 1e-9 ? G / H : null; return K != null && d(K) && K > 0 ? K : null;
}
function u(F, G, H) {
var I = 0, J; for (J = 0; J < F.length; J++) I += F[J].W * F[J].sinA + (F[J].tw || 0); if (I <= 1e-9) return null;
if (H) { I -= H.T; if (I <= 1e-9) return 999; }
var K = t(F); if (K == null || !d(K) || K <= 0) K = 1;
for (var L = 0; L < 80; L++) {
var M = 0; for (J = 0; J < F.length; J++) { var N = F[J], O = N.cosA + N.sinA * N.tanPhi / K; if (O < 0.2) { if (G) G.mAlfa = true; return null; } M += (N.c * N.b + (N.W - N.u * N.b + (H ? H.tv[J] : 0)) * N.tanPhi) / O; }
var P = M / I; if (!d(P) || P <= 0) return null; if (Math.abs(P - K) < 1e-8) return P; K = P;
}
return K;
}
function v(F, G, H, I) { return G === "fellenius" ? t(F) : u(F, H, I); }
function w(F, G, H, I, J, K, L) {
var M = H - I; if (M <= 1e-6) return null;
var N = s(F, G, H, M, K); if (!N.ok) return null; var O = {}, P = v(N.fatias, J, O, F.reforco ? F.reforco(N, G, H, M) : null); if (P == null || !d(P)) { if (O.mAlfa && L) L.mAlfa++; return null; }
return { FS: P, xc: G, yc: H, R: M, yLow: I, xa: N.xa, xb: N.xb, dir: N.dir, fatias: N.fatias, trinca: N.trinca };
}
function x(F) { var G = {}, H; for (H in F) G[H] = F[H]; G.trinca = 0; return G; }
function y(F, G, H, I, J, K) {
var L = w(F, G, H, I, J, K), M = F.trinca && (!L || L.trinca) ? w(x(F), G, H, I, J, K) : null;
return L && M ? (M.FS < L.FS ? M : L) : (L || M);
}
function z(F, G, H) {
H = H || {}; G = G === "fellenius" ? "fellenius" : "bishop";
if (!F || F.pendencias.length) return { ok: false, metodo: G, pendencias: F ? F.pendencias.slice() : ["pendente: modelo"], avisos: [] };
var I = F.P, J = F.ymax - F.ymin, K = H.malha || {}, L = K.nx || 24, M = K.ny || 18, N = H.nRaios || 26, O = H.fatias || 36;
var P = d(K.x0) ? K.x0 : I.xmin, Q = d(K.x1) ? K.x1 : I.xmax, R = d(K.y0) ? K.y0 : F.ymax + 0.05 * J, S = d(K.y1) ? K.y1 : F.ymax + 2.5 * J;
var T = d(K.lowMax) ? K.lowMax : F.ymax - 0.05 * J, U = F.fundo;
var V = (Q - P) / Math.max(1, L - 1), W = (S - R) / Math.max(1, M - 1), X = (T - U) / Math.max(1, N - 1), Y = 0, Z, _, $, aa = [], ba = { mAlfa: 0 };
for (Z = 0; Z < L; Z++) for (_ = 0; _ < M; _++) for ($ = 0; $ < N; $++) {
var ca = P + Z * V, da = R + _ * W, ea = U + $ * X; Y++;
var fa = w(F, ca, da, ea, G, O, ba); if (fa) { fa.ij = [Z, _, $]; fa.fatias = null; aa.push(fa); }
}
var ga = [], ha = {}, ia = [0.03, 0.08, 0.18, 0.32, 0.5, 0.75], ja;
for (Z = 1; Z + 1 < I.n; Z++) {
var ka = Math.atan2(I.Y[Z] - I.Y[Z - 1], I.X[Z] - I.X[Z - 1]), la = Math.atan2(I.Y[Z + 1] - I.Y[Z], I.X[Z + 1] - I.X[Z]); ga.push([Math.abs(la - ka), I.X[Z], I.Y[Z]]);
}
ga.sort(function (Ma, Na) { return Na[0] - Ma[0]; }); var ma = ga.slice(0, 5).map(function (Ma) { return [Ma[1], Ma[2]]; });
for (Z = 0; Z <= 18; Z++) { var na = I.xmin + (I.xmax - I.xmin) * Z / 18; ma.push([na, h(I, na, true)]); }
ma.slice(0, Math.min(5, ga.length)).forEach(function (Ma) { [0.15, 0.4, 0.8].forEach(function (Na) { [-1, 1].forEach(function (Oa) { var Pa = Ma[0] + Oa * Na * J; if (Pa > I.xmin && Pa < I.xmax) ma.push([Pa, h(I, Pa, true)]); }); }); });
ma.forEach(function (Ma) { ma.forEach(function (Na) {
var Oa = Na[1] - Ma[1]; if (!(Oa > 0.15 * J) || Math.abs(Na[0] - Ma[0]) < 0.02 * J) return;
var Pa = Na[1] - (F.trinca ? Math.min(q(F, Na[0]), Oa / 2) : 0), Qa = Na[0] > Ma[0] ? 1 : -1, Ra = Math.abs(Na[0] - Ma[0]), Sa = Pa - Ma[1], Ta = Math.sqrt(Ra * Ra + Sa * Sa), Ua = Math.atan2(Sa, Ra);
for (ja = 0; ja < ia.length; ja++) {
var Va = Ta / 2 / Math.sin(ia[ja]), Wa = Ua - ia[ja], Xa = Ma[0] - Qa * Va * Math.sin(Wa), Ya = Ma[1] + Va * Math.cos(Wa); Y++;
var Za = w(F, Xa, Ya, Ya - Va, G, O, ba); if (Za && (!ha[ja] || Za.FS < ha[ja].FS)) { Za.ij = [-1, -1, -1]; Za.fatias = null; ha[ja] = Za; }
}
}); });
for (ja in ha) if (Object.prototype.hasOwnProperty.call(ha, ja)) aa.push(ha[ja]);
var oa = {}, pa = [];
for ($ = 1; $ < F.camadas.length; $++) { var qa = F.camadas[$].topo; if (d(qa) && qa < T) { if (qa + 0.01 >= U) pa.push(qa + 0.01); if (qa - 0.01 >= U) pa.push(qa - 0.01); } }
pa.slice(0, 12).forEach(function (Ma, Na) { for (Z = 0; Z < L; Z += 2) for (_ = 0; _ < M; _ += 2) { Y++; var Oa = w(F, P + Z * V, R + _ * W, Ma, G, O, ba); if (Oa && (!oa[Na] || Oa.FS < oa[Na].FS)) { Oa.ij = [-1, -1, -1]; Oa.fatias = null; oa[Na] = Oa; } } });
for (ja in oa) if (Object.prototype.hasOwnProperty.call(oa, ja)) aa.push(oa[ja]);
if (!aa.length) return { ok: false, metodo: G, motivo: "nenhum círculo válido na grade (confira o perfil, as camadas e o fundo do modelo)", avaliados: Y, pendencias: [], avisos: ba.mAlfa ? ["" + ba.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop não confiável nesses círculos)."] : [] };
aa.sort(function (Ma, Na) { return Ma.FS - Na.FS; });
var ra = {}, sa = [];
for (Z = 0; Z < aa.length; Z++) if (aa[Z].ij[2] >= 0 && !ra[aa[Z].ij[2]]) ra[aa[Z].ij[2]] = aa[Z];
for (Z in ra) if (Object.prototype.hasOwnProperty.call(ra, Z)) sa.push(ra[Z]);
sa.sort(function (Ma, Na) { return Ma.FS - Na.FS; }); sa = sa.slice(0, 8);
var ta = []; for (ja in ha) if (Object.prototype.hasOwnProperty.call(ha, ja)) ta.push(ha[ja]); ta.sort(function (Ma, Na) { return Ma.FS - Na.FS; }); sa = ta.slice(0, 3).concat(sa);
var ua = []; for (ja in oa) if (Object.prototype.hasOwnProperty.call(oa, ja)) ua.push(oa[ja]); ua.sort(function (Ma, Na) { return Ma.FS - Na.FS; }); sa = ua.slice(0, 3).concat(sa);
var va = null, wa, xa = 12345;
function ya() { xa = (xa * 1103515245 + 12345) % 2147483648; return xa / 2147483648 * 2 - 1; }
function za(Ma, Na, Oa, Pa) {
var Qa = 0, Ra, Sa, Ta;
while (Qa < 9) {
var Ua = false;
for (Ra = -1; Ra <= 1; Ra++) for (Sa = -1; Sa <= 1; Sa++) for (Ta = -1; Ta <= 1; Ta++) {
if (!Ra && !Sa && !Ta) continue; Y++;
var Va = w(F, Ma.xc + Ra * Na, Ma.yc + Sa * Oa, Ma.yLow + Ta * Pa, G, O, ba); if (Va && Va.FS < Ma.FS - 1e-10) { Va.ij = Ma.ij; Ma = Va; Ua = true; }
}
if (!Ua) { Na /= 2; Oa /= 2; Pa /= 2; Qa++; }
}
return Ma;
}
function Aa(Ma, Na) {
var Oa = [[Ma.xc, Ma.yc, Ma.yLow], [Ma.xc + Na[0], Ma.yc, Ma.yLow], [Ma.xc, Ma.yc + Na[1], Ma.yLow], [Ma.xc, Ma.yc, Ma.yLow + Na[2]]], Pa = [], Qa = [], Ra, Sa, Ta = Ma;
function Ua(bb) { Y++; var cb = w(F, bb[0], bb[1], bb[2], G, O, ba); if (cb && cb.FS < Ta.FS) { cb.ij = Ma.ij; Ta = cb; } return cb ? cb.FS : 1e9; }
for (Ra = 0; Ra < 4; Ra++) Pa[Ra] = Ua(Oa[Ra]);
for (Sa = 0; Sa < 140; Sa++) {
var Va = [0, 1, 2, 3].sort(function (bb, cb) { return Pa[bb] - Pa[cb]; }); Oa = Va.map(function (bb) { return Oa[bb]; }); Pa = Va.map(function (bb) { return Pa[bb]; });
if (Pa[3] - Pa[0] < 1e-9 && Pa[3] < 1e8) break;
var Wa = [0, 1, 2].map(function (bb) { return (Oa[0][bb] + Oa[1][bb] + Oa[2][bb]) / 3; });
function pt(bb) { return [0, 1, 2].map(function (cb) { return Wa[cb] + bb * (Oa[3][cb] - Wa[cb]); }); }
var Xa = pt(-1), Ya = Ua(Xa);
if (Ya < Pa[0]) { var Za = pt(-2), _a = Ua(Za); if (_a < Ya) { Oa[3] = Za; Pa[3] = _a; } else { Oa[3] = Xa; Pa[3] = Ya; } }
else if (Ya < Pa[2]) { Oa[3] = Xa; Pa[3] = Ya; }
else { var $a = pt(Ya < Pa[3] ? -0.5 : 0.5), ab = Ua($a); if (ab < Math.min(Ya, Pa[3])) { Oa[3] = $a; Pa[3] = ab; } else { for (Ra = 1; Ra < 4; Ra++) { Oa[Ra] = [0, 1, 2].map(function (bb) { return Oa[0][bb] + 0.5 * (Oa[Ra][bb] - Oa[0][bb]); }); Pa[Ra] = Ua(Oa[Ra]); } } }
}
return Ta;
}
for (wa = 0; wa < sa.length; wa++) {
var Ba = za(sa[wa], V / 2, W / 2, Math.max(X, 0.05) / 2), Ca;
for (Ca = 2; Ca >= 0.25; Ca /= 2) Ba = Aa(Ba, [V * Ca, W * Ca, Math.max(X, 0.05) * Ca]);
Ba = za(Ba, V / 8, W / 8, Math.max(X, 0.05) / 8);
if (!va || Ba.FS < va.FS) va = Ba;
}
if (F.camadas.length > 1) for (wa = 0; wa < 16; wa++) {
var Da = wa % 2 ? 0.25 : 0.08, Ea = null, Fa; for (Fa = 0; Fa < 6 && !Ea; Fa++) { Ea = w(F, va.xc + ya() * Da * J, va.yc + ya() * Da * 2 * J, va.yLow + ya() * Da * J * 0.5, G, O, ba); Y++; }
if (!Ea) continue; Ea.ij = va.ij; Ea = Aa(Ea, [V / 2, W / 2, Math.max(X, 0.05) / 2]); if (Ea.FS < va.FS - 1e-9) va = Ea;
}
if (F.trinca && va.trinca) { var Ga = F, Ha; F = x(Ga); Ha = w(F, va.xc, va.yc, va.yLow, G, O); if (Ha) { Ha.ij = va.ij; Ha = Aa(za(Ha, V / 2, W / 2, Math.max(X, 0.05) / 2), [V, W, Math.max(X, 0.05)]); if (Ha.FS < va.FS) va = Ha; } F = Ga; }
var Ia = H.fatiasFinal || 90, Ja = y(F, va.xc, va.yc, va.yLow, G, Ia); if (!Ja) { Ja = y(F, va.xc, va.yc, va.yLow, G, O); Ia = O; }
var Ka = [], La = va.ij && (va.ij[0] === 0 || va.ij[0] === L - 1 || va.ij[1] === M - 1 || va.ij[2] === 0);
if (La) Ka.push("O círculo crítico ficou na borda da grade de centros/raios: amplie a grade para confirmar o mínimo.");
if (F.fundo != null && Math.abs(Ja.yLow - F.fundo) < 1e-6) Ka.push("O círculo crítico encosta no fundo do modelo (cota " + F.fundo + "): a profundidade do fundo condiciona o resultado.");
if (ba.mAlfa) Ka.push("" + ba.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop simplificado não confiável nesses círculos, em geral muito íngremes): confira também com Fellenius.");
return { ok: true, metodo: G, FS: Ja.FS, nFatias: Ia, circulo: { xc: Ja.xc, yc: Ja.yc, R: Ja.R, yLow: Ja.yLow }, xa: Ja.xa, xb: Ja.xb, trinca: Ja.trinca, fatias: Ja.fatias, avaliados: Y, grade: { x0: P, x1: Q, nx: L, y0: R, y1: S, ny: M, nr: N, lowMin: U, lowMax: T }, avisos: Ka, pendencias: [] };
}
function A(F, G, H, I, J, K) {
var L = s(F, G, H, I, K || 90), M = L.ok || F.trinca ? y(F, G, H, H - I, J === "fellenius" ? "fellenius" : "bishop", K || 90) : null;
return M ? { ok: true, FS: M.FS, fatias: M.fatias, xa: M.xa, xb: M.xb, trinca: M.trinca } : { ok: false, motivo: L.motivo || "FS indefinido" };
}
function B(F, G) {
var H = F.circulo, I = [], J; for (J = 0; J <= G; J++) { var K = F.xa + (F.xb - F.xa) * J / G; I.push([K, H.yc - Math.sqrt(Math.max(0, H.R * H.R - (K - H.xc) * (K - H.xc)))]); }
if (F.trinca) { if (Math.abs(F.trinca.x - F.xa) < Math.abs(F.trinca.x - F.xb)) I.unshift([F.trinca.x, F.trinca.topo]); else I.push([F.trinca.x, F.trinca.topo]); }
return I;
}
function C(F) { return { trinca: F === "nao" ? null : "auto", trincaAgua: F === "agua" }; }
function D(F, G) {
if (F === "nao") return "desligada pelo projetista: em solo coesivo e corte íngreme o FS sai maior que o real";
var H = G && G.trinca; return "onde o empuxo ativo seria tração (2c'/(γ·√Ka)), " + (F === "agua" ? "cheia d'água" : "seca") + (H ? ": " + H.z.toFixed(2).replace(".", ",") + " m no círculo crítico" : ": o círculo crítico não tem trinca");
}
var E = { VERSAO: 1, modelo: i, fatiar: s, fs: v, fsFellenius: t, fsBishop: u, buscar: z, fsCirculo: A, superficie: B, trincaMax: q, opcaoTrinca: C, textoTrinca: D, perfilDe: g, yEm: h, camadaEm: j, dentroConv: k, GAMMA_AGUA: b };
a.InfContEstab = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
