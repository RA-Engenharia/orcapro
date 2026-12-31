/*RA:54f866b0394922215ff68d5709b1f06b:953f3c30f6bdd21be430b402fd29dcb8*/
(function (a) {
"use strict";
var b = Math.PI * 2, c = Math.PI;
function d(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
var f = false;
function g(z) { var A = f; f = true; try { return z(); } finally { f = A; } }
function h(z) { z = z < 0 ? 0 : z > 1 ? 1 : z; return z * z * (3 - 2 * z); }
var i = {
parede: 3.5, moldura: 31, espMoldura: 3, espAba: 5, folgaTampa: 1.9, rebaixoTampa: 1, assento: 28,
sulcos: 12, raioSulcos: 149, passoSulco: 24.6, centroSulco: 3, ondaSulco: 6, periodoSulco: 290, faseSulco: 52, meioSulco: 1,
entalhe: [7, 24, 2.4],
raioFundo: 18, conicidade: 2, rebaixoTopo: 14, rebaixoFundo: 19
};
function j(z, A, B, C) {
var D = [], E, F, G, H, I, J, K, L = z - A;
for (E = 0; E < 4; E++) {
H = Math.round(Math.cos(E * c / 2)); I = Math.round(Math.sin(E * c / 2));
for (F = 0; F <= C; F++) { G = c / 2 * F / C; J = L + A * Math.cos(G); K = L + A * Math.sin(G); D.push([J * H - K * I, J * I + K * H]); }
for (F = 1; F < B; F++) { J = L - 2 * L * F / B; K = z; D.push([J * H - K * I, J * I + K * H]); }
}
return D;
}
function k(z, A) { return A.map(function (B) { var C = Math.sqrt(B[0] * B[0] + B[1] * B[1]); return [B[0] / C * z, B[1] / C * z]; }); }
function l(z, A, B) { return z.map(function (C) { return [C[0], A, C[1], B || 0]; }); }
function m(z, A, B, C) { z.loft(A, [B, C]); }
function n(z, A, B, C, D, E, F, G) { m(z, A, [[B, D, F], [B, E, F], [B, E, G], [B, D, G]], [[C, D, F], [C, E, F], [C, E, G], [C, D, G]]); }
function o(z) {
var A = e(), B = i, C = z.nivel || 0, D = A.Bruta(), E = A.Bruta(), F = A.Bruta(), G = z.lado / 2, H = G + B.folgaTampa, I = H + B.espMoldura, J = z.aba / 2, K, L, M, N;
var O = C === 0 && f ? 5 : C < 2 ? 3 : 2, P = C === 0 ? 2 : 1, Q = -B.moldura, R = -z.esp - 2;
var S = j(I, 4, O, P), T = j(H, 2, O, P), U = j(J, 5, O, P), V = j(I - 0.8, 4, O, P), W = Q + B.espAba;
var X = z.girada ? 0.9 : 0.4, Y = C === 2 ? [l(S, 0), l(S, W), l(U, W), l(U, Q), l(k(z.Rcol, S), Q), l(k(z.Rcol, S), R), l(k(z.Rcol - B.espMoldura, S), R), l(k(z.Rcol - B.espMoldura, S), -B.assento), l(T, -B.assento), l(T, 0)]
: [l(V, 0, X), l(S, -0.8, X), l(S, -2.2), l(S, W + 1.8, -0.1), l(j(I + 1.8, 4, O, P), W, 0.35), l(j(I + 3.4, 4, O, P), W), l(j(J - 1, 5, O, P), W, 0.1), l(U, W - 1, 0.3), l(U, Q, 0.1), l(k(z.Rcol, S), Q), l(k(z.Rcol, S), R), l(k(z.Rcol - B.espMoldura, S), R), l(k(z.Rcol - B.espMoldura, S), -B.assento), l(T, -B.assento), l(T, 0, X)];
D.luz = true; A.loft(D, Y, { volta: true });
if (C < 2) for (M = 0; M < 4; M++) {
var Z = Math.round(Math.cos(M * c / 2)), _ = Math.round(Math.sin(M * c / 2)), $ = z.nervuras, aa = 1.3;
for (K = 0; K < $; K++) {
var ba = -G + z.lado * ($ === 6 ? (K + 0.5) / $ : (K + 1) / ($ + 1)), ca = function (wa) { return [[I - 1, -1.6], [I - 1, Q + B.espAba - 1], [J - 1.5, Q + B.espAba - 0.6]].map(function (xa) { return [xa[0] * Z - wa * _, xa[1], xa[0] * _ + wa * Z]; }); };
m(A, D, ca(ba - aa), ca(ba + aa));
}
if (C === 0) { var da = function (wa) { return [[z.Rcol - 1, Q + 1], [z.Rcol - 1, R + 4], [z.Rcol + 26, Q + 1]].map(function (xa) { var ya = c / 4, za = xa[0], Aa = za * Math.cos(ya) - wa * Math.sin(ya), Ba = za * Math.sin(ya) + wa * Math.cos(ya); return [Aa * Z - Ba * _, xa[1], Aa * _ + Ba * Z]; }); }; m(A, D, da(-0.9), da(0.9)); }
}
var ea = -B.rebaixoTampa, fa = Math.SQRT1_2, ga = C === 0 ? 3 : 1, ha = function (wa, xa) { return l(j(G - wa, C < 2 ? 2.5 : 1, ga, P), xa); };
A.loft(E, C === 2 ? [ha(0, -B.assento + 1), ha(0, ea)] : [ha(3, ea - 4), ha(3, -B.assento + 1), ha(0, -B.assento + 1), ha(0, ea - 0.8), ha(0.8, ea)]);
if (C === 0) [-0.5, 0, 0.5].forEach(function (wa) { n(A, E, -G + 2, G - 2, -20, ea - 3, wa * G - 1.3, wa * G + 1.3); n(A, E, wa * G - 1.3, wa * G + 1.3, -20, ea - 3, -G + 2, G - 2); });
function ia(wa) { var xa = null; A.abrir(F); wa.forEach(function (ya) { F.v.push(ya[0], ya[1]); var za = F.v.length - 2; if (xa != null) { A.tri(F, xa, za, za + 1); A.tri(F, xa, za + 1, xa + 1); A.tri(F, xa, za + 1, za); A.tri(F, xa, xa + 1, za + 1); } xa = za; }); F.cascas = F.cascas || []; F.cascas.push([F.ini, F.f.length]); }
if (C < 2) {
var ja = B.sulcos, ka = C === 0 && f ? 14 : 8, la = B.raioSulcos, ma = ea + 0.35, na = function (wa, xa) { var ya = (wa + xa) * fa, za = (wa - xa) * fa; return z.girada ? [za, ma, -ya] : [ya, ma, za]; };
for (K = 0; K < ja; K++) {
var oa = B.centroSulco + B.passoSulco * (K - (ja - 1) / 2), pa = Math.sqrt(la * la - oa * oa), qa = [], ra = function (wa) { return oa + B.ondaSulco * Math.cos(b * (wa + B.faseSulco) / B.periodoSulco); };
for (L = 0; L <= ka; L++) { var N = pa * (2 * L / ka - 1), sa = B.meioSulco * (z.sulco || 1) * (L === 0 || L === ka ? 0.55 : 1), ta = ra(N); qa.push([na(N, ta - sa), na(N, ta + sa)]); }
ia(qa);
}
var ua = G - 0.4, va = H - 0.05; ia([[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]].map(function (wa) { return [[wa[0] * ua, ma, wa[1] * ua], [wa[0] * va, ma, wa[1] * va]]; }));
if (C === 0) [-1, 1].forEach(function (wa) { [-1, 1].forEach(function (xa) {
var ya = B.entalhe, za = [[ya[0], 0.3], [ya[0] + 1.5, 1], [ya[1] - 1.5, 1], [ya[1], 0.3]].map(function (Aa) { var Ba = xa * (G - Aa[0]), Ca = wa * (G + 0.2), Da = wa * (G - 1 - ya[2] * Aa[1]); return z.girada ? [[Ba, ma, Da], [Ba, ma, Ca]] : [[Da, ma, Ba], [Ca, ma, Ba]]; });
ia(za);
}); });
}
return { tampa: E, sulcos: F, porta: D };
}
function p(z) { return z / 2 - 2.7; }
function q(z, A, B, C) {
var D = e(), E = C.eixo, F = [-E[2], 0, E[0]], G = C.L, H = C.dn / 2 + 0.8, I = p(C.dn), J = Math.min(1, 0.55 + C.dn / 220) * Math.min(1, G / 46), K = C.n, L = C.ponta, M = C.tipo === "inspecao";
function N(X, Y, Z, _) { var $ = [], aa, ba, ca, da, ea, fa; for (aa = 0; aa < K; aa++) { ba = b * (aa + (C.fase || 0)) / K; fa = Y.length ? Y[0] + Y[1] * Math.pow(Math.max(0, Math.sin(ba)), 3) : Y; ca = Math.cos(ba) * fa; da = Math.sin(ba) * fa; ea = -X + (Z ? Z * C.sup(ca, da) : 0); $.push([L[0] + E[0] * ea + F[0] * ca, L[1] + da, L[2] + E[2] * ea + F[2] * ca, _ === P ? -0.36 * Math.max(0, Math.sin(ba)) : _ || 0]); } return $; }
var O = Math.min(46, G * 0.8), P = "sob", Q, R; z.luz = true;
if (!C.perto) {
Q = [N(0, H + 2.2 * J), N(3 * J, H + 5 * J), N(13 * J, H + 5 * J), N(15 * J, H + 2.6 * J), N(G - 8 * J, H + 2 * J, 0.55), N(G + 1, H + 8 * J, 1)];
R = [N(G + 4, I, 1, -0.6), N(O, I, 0, -0.5), N(O, H, 0, -0.3), N(0, H)];
} else if (M && Math.abs(E[2]) > 0.5) {
Q = [N(0, H + 1.4, 0, 0.35), N(1.8, H + 4.2, 0, 0.1), N(4, H + 5.2), N(13, H + 5.2), N(16, H + 3.2, 0, -0.1), N(G * 0.5, H + 3, 0, P), N(G - 20, H + 3.6, 0, P), N(G - 11, [H + 4.6, 2], 0.45, P), N(G - 5, [H + 7, 6], 0.85, P), N(G - 1.5, [H + 10, 12], 1, P), N(G + 0.4, [H + 14, 20], 1)];
R = [N(G + 9.5, I - 0.7, 0, -0.6), N(O + 2, I - 0.7, 0, -0.5), N(O + 0.4, I + 0.8, 0, 0.5), N(O, H, 0, -0.35), N(22, H, 0, -0.3), N(21, H - 1, 0, 0.3), N(19, H - 1, 0, 0.1), N(18, H, 0, -0.3), N(12, H, 0, -0.2), N(11, H + 2.2, 0, -0.4), N(4, H + 2.2, 0, -0.4), N(3, H, 0, 0.1), N(0, H, 0, 0.35)];
if (!f) {
Q = [Q[0], Q[2], Q[3], Q[4], Q[6], Q[8], Q[9], Q[10]]; R = [R[0], R[2], R[3], R[8], R[9], R[10], R[11], R[12]];
}
} else if (M && f) {
Q = [N(0, H + 1.4, 0, 0.35), N(1.8, H + 4.2, 0, 0.1), N(4, H + 5.2), N(14, H + 5.2), N(15, H + 5, 0, 0.15), N(17, H + 2.8, 0, -0.15), N(29.5, H + 2.8), N(30, H + 3.2), N(35, H + 3.2), N(35.5, H + 2.8), N(G * 0.8, H + 2.8), N(G * 0.8 + 0.4, H + 1.4, 0, -0.35), N(G * 0.8 + 1.6, H + 1.4, 0, -0.35), N(G * 0.8 + 2, H + 3.2), N(G - 10, H + 4, 0.75), N(G - 5.5, H + 6, 0.92, P), N(G - 2, H + 9.5, 1, P), N(G - 0.3, H + 13.5, 1, P), N(G + 0.4, H + 17.5, 1, P)];
R = [N(G + 9.5, I - 0.7, 0, -0.6), N(O + 2, I - 0.7, 0, -0.5), N(O + 0.4, I + 0.8, 0, 0.5), N(O, H, 0, -0.35), N(22, H, 0, -0.3), N(21, H - 1, 0, 0.3), N(19, H - 1, 0, 0.1), N(18, H, 0, -0.3), N(12, H, 0, -0.2), N(11, H + 2.2, 0, -0.4), N(4, H + 2.2, 0, -0.4), N(3, H, 0, 0.1), N(0, H, 0, 0.35)];
} else if (M) {
Q = [N(0, H + 1.4, 0, 0.35), N(3, H + 5.2, 0, 0.1), N(14.5, H + 5.2), N(16.5, H + 2.8), N(G * 0.8, H + 2.8), N(G * 0.8 + 0.8, H + 1.4, 0, -0.35), N(G * 0.8 + 2, H + 3.2), N(G - 5, H + 6, 0.92), N(G + 0.6, H + 16, 1)];
R = [N(G + 9.5, I - 0.7, 0, -0.6), N(O + 0.4, I - 0.7, 0, 0.3), N(O, H, 0, -0.35), N(12, H, 0, -0.2), N(11, H + 2.2, 0, -0.4), N(4, H + 2.2, 0, -0.4), N(3, H, 0, 0.1), N(0, H, 0, 0.35)];
} else {
Q = [N(0, H + 1.4 * J, 0, 0.35), N(1.6 * J, H + 3.4 * J, 0, 0.05), N(3.2 * J, H + 4.8 * J, 0, 0.12), N(10.5 * J, H + 4.8 * J, 0, 0.05), N(12.5 * J, H + 2.6 * J, 0, -0.12), N(G * 0.56, H + 2.6 * J), N(G * 0.56 + 1.6 * J, H + 1.4 * J, 0, -0.1), N(G - 10 * J, H + 1.4 * J, 0.45), N(G - 4 * J, H + 3.4 * J, 0.9), N(G + 1, H + 8 * J, 1)];
if (f) Q.splice(2, 0, N(2.2 * J, H + 3.2 * J, 0, -0.2));
R = [N(G + 4, I - 0.7, 1, 1), N(O + 2, I - 0.7, 0, 0.4), N(O + 0.4, I + 0.8, 0, 0.5), N(O, H, 0, -0.25), N(11.5 * J, H, 0, -0.1), N(10.5 * J, H + 2 * J, 0, -0.4), N(3.8 * J, H + 2 * J, 0, -0.4), N(2.8 * J, H, 0, 0.05), N(0, H, 0, 0.35)];
}
D.loft(z, Q.concat(R), { volta: true });
if (A && C.perto) { var S = M ? 1 : J; D.loft(A, [N(4.2 * S, H + 2 * S), N(10.2 * S, H + 2 * S)].concat(f ? [N(9 * S, H - 0.7), N(5.4 * S, H - 0.7)] : [N(7.2 * S, H - 0.8)]), { volta: true }); }
if (B) {
var T = N(G + (M ? 9 : 1.5), I + 0.8, M ? 0 : 1), U = [0, 0, 0], V = B.v.length, W; T.forEach(function (X) { U[0] += X[0] / K; U[1] += X[1] / K; U[2] += X[2] / K; B.v.push(X); }); B.v.push(U); D.abrir(B);
for (W = 0; W < K; W++) { D.tri(B, V + K, V + W, V + (W + 1) % K); D.tri(B, V + K, V + (W + 1) % K, V + W); }
B.cascas = B.cascas || []; B.cascas.push([B.ini, B.f.length]);
}
}
function r(z, A, B, C, D, E, F, G) {
var H = G ? [0] : [0, 1], I = [], J = []; z.abrir(A);
H.forEach(function (O) {
var P = D[O], Q = P.length, R = [], S, T, U;
function V(X, Y) { return E.some(function (Z) { var _ = (Y - Z.j0 + B) % B; return _ < Z.j1 - Z.j0 && P[X] <= Z.y0 + 1e-6 && P[X + 1] >= Z.y1 - 1e-6; }); }
for (S = 0; S < Q; S++) { R.push([]); for (T = 0; T < B; T++) { A.v.push(C(T, P[S], O)); R[S].push(A.v.length - 1); } }
function W(X, Y, Z, _) { if (O) { z.tri(A, X, Z, Y); z.tri(A, X, _, Z); } else { z.tri(A, X, Y, Z); z.tri(A, X, Z, _); } }
for (S = 0; S + 1 < Q; S++) for (T = 0; T < B; T++) if (!V(S, T)) W(R[S][T], R[S][(T + 1) % B], R[S + 1][(T + 1) % B], R[S + 1][T]);
J[O] = E.map(function (X) {
var Y = P.indexOf(X.y0), Z = P.indexOf(X.y1), _ = [], $ = X.j1 - X.j0;
for (U = 0; U < $; U++) _.push([R[Y][(X.j0 + U) % B], X.j0 + U, X.y0]);
for (U = Y; U < Z; U++) _.push([R[U][(X.j1) % B], X.j1, P[U]]);
for (U = $; U > 0; U--) _.push([R[Z][(X.j0 + U) % B], X.j0 + U, X.y1]);
for (U = Z; U > Y; U--) _.push([R[U][X.j0 % B], X.j0, P[U]]);
var aa = _.map(function (da) { A.v.push(X.pt(X.ang(da[1], da[2]), O)); return A.v.length - 1; }), ba = _.length;
for (U = 0; U < ba; U++) { var ca = (U + 1) % ba; W(_[U][0], _[ca][0], aa[ca], aa[U]); }
return aa;
});
I.push(R[0]);
if (F) F(A, R[Q - 1], P[Q - 1], O, W);
});
if (G) { var K = A.v.length; A.v.push(C("centro", D[0][0], 0)); for (var L = 0; L < B; L++) z.tri(A, K, I[0][(L + 1) % B], I[0][L]); J[0].forEach(function (O, P) { var Q = A.v.length, R; A.v.push(E[P].centro); for (R = 0; R < O.length; R++) z.tri(A, Q, O[R], O[(R + 1) % O.length]); }); }
else {
for (var M = 0; M < B; M++) { var N = (M + 1) % B; z.tri(A, I[0][M], I[1][N], I[0][N]); z.tri(A, I[0][M], I[1][M], I[1][N]); }
J[0].forEach(function (O, P) { var Q = J[1][P], R, S; for (R = 0; R < O.length; R++) { S = (R + 1) % O.length; z.tri(A, O[R], O[S], Q[S]); z.tri(A, O[R], Q[S], Q[R]); } });
}
z.fechar(A);
}
function s(z, A) {
var B = [], C; A.forEach(function (D) { B.push(D.y0, D.y1); });
C = z.filter(function (D) { return !B.some(function (E) { return E !== D && Math.abs(E - D) <= 0.5; }); }).concat(B);
C.sort(function (D, E) { return E - D; }); return C.filter(function (D, E) { return !E || C[E - 1] - D > 0.5; });
}
var t = [59, 121, -59, -121];
function u(z) {
var A = e(), B = i, C = z.nivel || 0, D = A.Bruta(), E = A.Bruta(), F = A.Bruta(), G = A.Bruta(), H = z.D / 2, I = z.topo + 14, J = -B.moldura + 1, K = z.base, L = I - K, M = z.bocas;
var N = M.reduce(function (ja, ka) { return Math.min(ja, ka.ponta[1] - ka.dn / 2); }, 1e9), O = M.filter(function (ja) { return ja.papel === "entrada"; })[0];
var P = M.reduce(function (ja, ka) { return ka.papel === "lateral" ? Math.min(ja, ka.ponta[1] - ka.dn / 2 - 14) : ja; }, I - 40);
var Q = [], R = {}; function S(ja, ka) { ja = Math.round((((ja % 360) + 360) % 360) * 100) / 100; if (ka) R[ja] = 1; Q.push(ja); }
M.forEach(function (ja) { var ka = Math.atan2(ja.eixo[2], ja.eixo[0]) * 180 / c, la = Math.asin((p(ja.dn) + 5) / H) * 180 / c; S(ka - la, 1); S(ka + la, 1); S(ka, 1); if (C < 2) { S(ka - la / 2); S(ka + la / 2); } });
t.forEach(function (ja) { (C === 0 && !f ? [-24, -17, -11, -5.5, 0, 5.5, 11, 17, 24] : C === 0 ? [-24, -19.5, -15.5, -12, -8, -4, 0, 4, 8, 12, 15.5, 19.5, 24] : C === 1 ? [-23, -16, -9, 0, 9, 16, 23] : [-14, 14]).forEach(function (ka) { S(ja + ka); }); });
if (O && C === 0) [-16, -9.5, 9.5, 16].forEach(function (ja) { S(180 + ja); });
if (C < 2) [28, -28, 152, -152].forEach(function (ja) { S(ja); });
Q.sort(function (ja, ka) { return ja - ka; }); var T = C === 0 ? (f ? 2.6 : 4) : 5;
Q = Q.filter(function (ja, ka) { return R[ja] ? Q.indexOf(ja) === ka : !Q.some(function (la, ma) { var na = Math.abs(la - ja); na = Math.min(na, 360 - na); return ma !== ka && na < T && (R[la] || ma < ka); }); }).map(function (ja) { return ja * c / 180; });
var U = Q.length;
function V(ja, ka) {
var la = 0, ma = Math.max(0, I - ka) / L, na;
t.forEach(function (oa) { na = Math.abs(((ja - oa + 540) % 360) - 180) / 24; if (na < 1) la += (B.rebaixoTopo + (B.rebaixoFundo - B.rebaixoTopo) * ma) * h((1 - na) / 0.8) * h((P - 12 * na * na - ka) / 20); });
if (O) { na = Math.abs(((ja - 180 + 540) % 360) - 180) / 19; if (na < 1) la += 9 * h((1 - na) / 0.6) * h((N - 6 - ka) / 20); }
return la;
}
function W(ja, ka, la) { return H - B.conicidade * Math.max(0, I - ka) / L - V(ja, ka) - la * B.parede; }
function X(ja, ka, la) { var ma = ja * 180 / c, na; na = W(ma, ka, la); return [Math.cos(ja) * na, ka, Math.sin(ja) * na]; }
function Y(ja, ka, la) { if (ja === "centro") return [0, ka, 0]; return X(Q[ja], ka, la); }
var Z = M.map(function (ja) {
var ka = p(ja.dn), la = Math.atan2(ja.eixo[2], ja.eixo[0]), ma = Math.asin((ka + 5) / H), na = ja.ponta[1], oa = function (ra) { var sa = 9, ta = 0; Q.forEach(function (ua, va) { var wa = Math.abs(Math.atan2(Math.sin(ua - ra), Math.cos(ua - ra))); if (wa < sa) { sa = wa; ta = va; } }); return ta; }, pa = oa(la - ma), qa = oa(la + ma); if (qa < pa) qa += U;
return { j0: pa, j1: qa, y0: Math.min(J - 3, na + ka + 5), y1: na - ka - 5, rb: ka, a0: la, yc: na,
ang: function (ra, sa) { var ta = Q[ra % U] - la; ta = Math.atan2(Math.sin(ta), Math.cos(ta)); return Math.atan2(sa - na, ta * H); },
pt: function (ra, sa) { var ta = Math.cos(ra) * (ka + 2); return X(la + Math.asin(ta / H), na + Math.sin(ra) * (ka + 2), sa); }, centro: [Math.cos(la) * (H - 1), na, Math.sin(la) * (H - 1)] };
});
var _ = B.raioFundo, $ = K + _, aa = C === 0 && !f ? [J, -B.moldura - 3, P, P - 8, P - 24, $] : C === 0 ? [J, -B.moldura - 3, -B.moldura - 14, P, P - 8, P - 18, P - 32, (P + $) / 2, $] : C === 1 ? [J, P, P - 20, $] : [J, $], ba = C === 0 && f ? 3 : C === 0 ? 2 : C === 1 ? 2 : 1;
var ca = Z.reduce(function (ja, ka) { return Math.min(ja, ka.y1); }, 1e9), da = s(aa, Z),
ea = Z.reduce(function (ja, ka) { return Math.max(ja, ka.y0); }, -1e9), fa = da.filter(function (ja) { return ja === J || (ja >= ca - 0.1 && ja <= ea + 0.1) || ja === $ || ja === P - 32 || ja === P - 24; });
function ga(ja, ka, la, ma, na) {
var oa = _ - ma * B.parede, pa, qa, ra = ka, sa, ta, ua;
for (pa = 1; pa <= ba; pa++) { sa = c / 2 * pa / ba; ua = []; for (qa = 0; qa < U; qa++) { var va = Q[qa], wa = W(va * 180 / c, $, ma); ta = wa - oa + oa * Math.cos(sa); ja.v.push([Math.cos(va) * ta, $ - oa * Math.sin(sa), Math.sin(va) * ta]); ua.push(ja.v.length - 1); } for (qa = 0; qa < U; qa++) na(ra[qa], ra[(qa + 1) % U], ua[(qa + 1) % U], ua[qa]); ra = ua; }
ja.v.push([0, $ - oa, 0]); var xa = ja.v.length - 1; for (qa = 0; qa < U; qa++) na(ra[qa], ra[(qa + 1) % U], xa, xa);
}
r(A, D, U, Y, [da, fa], Z, ga, C > 0);
M.forEach(function (ja) {
var ka = Math.sqrt(ja.ponta[0] * ja.ponta[0] + ja.ponta[2] * ja.ponta[2]);
q(E, C === 0 ? F : null, G, { ponta: ja.ponta, eixo: ja.eixo, dn: ja.dn, L: ka - H, n: C === 0 ? (f ? (ja.dn > 60 ? 40 : 30) : ja.dn > 90 ? 18 : ja.dn > 60 ? 16 : 12) : C === 1 ? 14 : 8, perto: C === 0, tipo: "gordura", sup: function (la) { return Math.sqrt(Math.max(0, H * H - la * la)) - H; } });
});
var ha = { corpo: D, bocais: E, aneis: F, furos: G, sifao: A.Bruta(), cesto: A.Bruta() }, ia = M.filter(function (ja) { return ja.papel === "saida"; })[0];
if (ia) v(A, ha.sifao, ia, H, K, C); w(A, ha.cesto, H, z.topo, K, C, ia ? ia.eixo : [1, 0, 0]);
return ha;
}
function v(z, A, B, C, D, E) {
var F = E === 0 ? 14 : E === 1 ? 10 : 8, G = E === 0 ? 3 : 2, H = B.dn / 2 + 1, I = H - 3, J = B.dn * 0.58, K = C - 7, L = K - J - 2, M = B.ponta[1], N = B.eixo, O = [-N[2], 0, N[0]], P = [[K, M, 0]], Q, R;
for (Q = 0; Q <= G; Q++) { R = c / 2 * Q / G; P.push([L + J * (1 - Math.sin(R)), M - J * (1 - Math.cos(R)), R]); }
P.push([L, D + (M - D) * 0.22, c / 2]);
function S(T, U) { var V = [], W, X, Y, Z; for (W = 0; W < F; W++) { X = b * W / F; Y = Math.cos(X) * U; Z = Math.sin(X) * U; var _ = T[0] - Math.sin(T[2]) * Z, $ = T[1] + Math.cos(T[2]) * Z; V.push([N[0] * _ + O[0] * Y, $, N[2] * _ + O[2] * Y]); } return V; }
z.loft(A, P.map(function (T) { return S(T, H); }).concat(P.slice().reverse().map(function (T) { return S(T, I); })), { volta: true });
}
function w(z, A, B, C, D, E, F) {
var G = E === 0 ? 14 : E === 1 ? 10 : 8, H = B * 0.4, I = -B * 0.42, J = [F[0] * I, 0, F[2] * I], K = C - 8, L = C - (C - D) * 0.52, M = (K + L) / 2, N = E === 0 ? 14 : E === 1 ? 8 : 5, O;
function P(V) { z.torno(A, V, G, { c: J, eixo: [0, 1, 0], volta: true }); }
P([[K - 10, H], [K, H + 3.5], [K, H - 2], [K - 10, H - 2]]); if (E === 0) P([[M - 3, H * 0.955], [M + 3, H * 0.96], [M + 3, H * 0.93], [M - 3, H * 0.925]]);
z.torno(A, [[L, H * 0.9], [L + 8, H * 0.915], [L + 8, H * 0.885], [L + 2.5, H * 0.87], [L + 2.5, 0], [L, 0]], G, { c: J, eixo: [0, 1, 0], aberto: true });
for (O = 0; O < N; O++) { var Q = b * O / N, R = Math.cos(Q), S = Math.sin(Q), T = function (V, W, X) { return [J[0] + R * V - S * X, W, J[2] + S * V + R * X]; }, U = 3.4; z.loft(A, [[T(H - 1.8, K - 6, -U), T(H - 0.2, K - 6, -U), T(H - 0.2, K - 6, U), T(H - 1.8, K - 6, U)], [T(H * 0.9 - 1.8, L + 4, -U), T(H * 0.9 - 0.2, L + 4, -U), T(H * 0.9 - 0.2, L + 4, U), T(H * 0.9 - 1.8, L + 4, U)]]); }
}
function x(z) {
var A = e(), B = i, C = z.nivel || 0, D = A.Bruta(), E = A.Bruta(), F = A.Bruta(), G = A.Bruta(), H = z.bocas[0], I = H.ponta[1], J = H.dn, K = p(J), L = -B.moldura + 1, M = z.base, N = z.D / 2 - 1;
var O = K + 2.5, P = K + 6, Q = Math.sqrt(N * N - P * P), R = Math.asin(P / N), S = C > 0, T, U, V, W = I - 31, X = I - 12, Y = I + 45;
function Z(Fa, Ga) { var Ha = P - Ga * B.parede; return Fa >= I ? Ha : Math.sqrt(Math.max(0, Ha * Ha - (Fa - I) * (Fa - I))); }
var _ = C === 0 ? (f ? [0, 0.085, 0.1, 0.12, 0.15, 0.2, 0.26, 0.33, 0.41, 0.5, 0.59, 0.67, 0.74, 0.8, 0.85, 0.88, 0.9, 0.915, 1] : [0, 0.085, 0.14, 0.3, 0.5, 0.7, 0.86, 0.915, 1]) : C === 1 ? [0, 0.09, 0.3, 0.7, 0.91, 1] : [0, 0.5, 1], $ = _.length - 1, aa = $ + 3, ba = 0.415, ca = 46, da = 140;
function ea(Fa, Ga) { var Ha = Math.min(1, Math.abs(Fa - 0.5) / ba); if (((Ga === 3 || Ga === 1) && Fa > 0.5) || ((Ga === 0 || Ga === 2) && Fa < 0.5)) Ha *= 0.6; return Y - ca * (1 - Math.pow(1 - Math.pow(Ha, 2.5), 0.4)); }
function fa(Fa, Ga) { var Ha = Fa === 3 || Fa === 1 ? Ga : 1 - Ga; return C === 2 ? 0 : 23 * h((Ha - 0.22) / 0.72); }
function ga(Fa, Ga, Ha, Ia) {
var Ja = Ha * B.parede, Ka, La, Ma, Na;
if (Ga >= W - 0.01) { Ka = R + (c / 2 - 2 * R) * Fa; La = (Ia && C < 2 ? Math.min(N, (da + Ia - 1) / Math.cos(Ka - c / 4)) : N) - Ja; return [Math.cos(Ka) * La, Math.sin(Ka) * La]; }
Na = Z(Ga, Ha); Ma = Q - Ja - Na; Ka = -c / 2 - c / 2 * Fa; return [Q - Ja + Ma * Math.cos(Ka), Q - Ja + Ma * Math.sin(Ka)];
}
var ha = C === 0 ? [L, -B.moldura - 3, -B.moldura - 16, Y + 7, Y + 0.5, Y - 2].concat(f ? [I + 29, I + 16] : [], [I + 4, X + 1.5, X, X - 1.4, X - 3, W, W - 0.5]) : C === 1 ? [L, -B.moldura - 10, Y + 7, Y + 0.5, Y - 2, X + 1.5, X, X - 1.4, X - 3, W, W - 0.5] : [L, Y + 0.5, W, W - 0.5];
var ia = ha.indexOf(Y + 0.5), ja = ha.indexOf(X);
function ka(Fa, Ga, Ha, Ia, Ja) {
var Ka, La, Ma, Na = Ia * B.parede, Oa, Pa;
if (Ga === 0) { Ka = Q - Na; La = Z(Ha, Ia); } else if (Ga === $ + 2) { Ka = Z(Ha, Ia); La = Q - Na; }
else { Oa = _[Ga - 1]; Pa = ea(Oa, Fa); if (C < 2 && Oa > 0 && Oa < 1) Ha = Ja === ia - 1 ? Pa + 7 : Ja === ia ? Pa + 0.5 : Ja === ia + 1 ? Pa - 2 : Ja > ia + 1 && Ja < ja - 1 ? Math.min(Ha, Pa - 2.2 - 0.3 * (Ja - ia - 2)) : Ja >= ja - 1 && Ja <= ja + 2 ? Ha - fa(Fa, Oa) : Ja === ja + 3 || Ja === ja + 4 ? Ha - fa(Fa, Oa) * 0.65 : Ha; Ma = ga(Oa, Ja <= ja + 3 ? Math.max(Ha, W) : Ha, Ia, Ja > ia && Ja <= ja ? 1 : Ja > ja && Ja <= ja + 3 ? 3 : 0); Ka = Ma[0]; La = Ma[1]; }
var Qa = [1, 0, -1, 0][Fa], Ra = [0, 1, 0, -1][Fa]; return [Ka * Qa - La * Ra, Ha, Ka * Ra + La * Qa, (Ja === ja || Ja === ja + 1) && C < 2 ? 0.55 : Ja > ja + 1 && Ja <= ja + 3 && C < 2 ? -0.12 : 0];
}
var la = C === 0 ? [0.72, 0.92, 1] : [1];
D.luz = true; A.abrir(D); var ma = [], na = [];
(S ? [0] : [0, 1]).forEach(function (Fa) {
var Ga = P - Fa * B.parede, Ha = ha.concat(la.map(function (Sa) { return I - Ga * Sa; }).filter(function (Sa) { return Sa < W - 1; })), Ia = Ha.length, Ja = [], Ka, La;
function Ma(Sa, Ta, Ua, Va) { if (Fa) { A.tri(D, Sa, Ta, Ua); A.tri(D, Sa, Ua, Va); } else { A.tri(D, Sa, Ua, Ta); A.tri(D, Sa, Va, Ua); } }
function Na(Sa, Ta) { return Ta > W ? Math.sqrt(Math.max(0, N * N - Sa * Sa)) - Fa * B.parede : Q - Fa * B.parede; }
for (U = 0; U < Ia; U++) { Ja.push([]); for (Ka = 0; Ka < 4; Ka++) for (La = 0; La < aa; La++) { var Oa = U === Ia - 1; D.v.push(ka(Ka, La, Oa ? I - Ga : Ha[U], Fa, U)); Ja[U].push(D.v.length - 1); } }
for (U = 0; U + 1 < Ia; U++) for (Ka = 0; Ka < 4; Ka++) for (La = 0; La + 1 < aa; La++) Ma(Ja[U][Ka * aa + La], Ja[U + 1][Ka * aa + La], Ja[U + 1][Ka * aa + La + 1], Ja[U][Ka * aa + La + 1]);
na[Fa] = [0, 1, 2, 3].map(function (Sa) {
var Ta = Sa * aa, Ua = ((Sa + 3) % 4) * aa + aa - 1, Va = [], Wa = [1, 0, -1, 0][Sa], Xa = [0, 1, 0, -1][Sa], Ya = C === 0 ? 6 : 2, Za;
function _a(cb, db) { var eb = Na(cb, db); D.v.push([eb * Wa - cb * Xa, db, eb * Xa + cb * Wa]); return D.v.length - 1; }
for (U = 0; U < Ia; U++) Va.push([Ja[U][Ta], Z(U === Ia - 1 ? I - Ga : Ha[U], Fa), Ha[U]]);
for (U = Ia - 2; U >= 0; U--) Va.push([Ja[U][Ua], -Z(Ha[U], Fa), Ha[U]]);
for (U = 1; U < Ya; U++) { Za = -Ga + 2 * Ga * U / Ya; Va.push([_a(Za, Ha[0]), Za, Ha[0], 1]); }
var $a = Va.length, ab = Va.map(function (cb) { return cb[0]; }), bb = null;
(C === 0 ? [0.5, 1] : [1]).forEach(function (cb) {
bb = Va.map(function (db) { var eb = Math.atan2(db[2] - I, db[1]), fb = Math.cos(eb) * O, gb = I + Math.sin(eb) * O; return _a(db[1] + (fb - db[1]) * cb, db[2] + (gb - db[2]) * cb); });
for (U = 0; U < $a; U++) { V = (U + 1) % $a; Ma(ab[U], bb[U], bb[V], ab[V]); } ab = bb;
});
return { c: bb, borda: Va.filter(function (cb) { return cb[3]; }).map(function (cb) { return cb[0]; }), xf: Q, cs: Wa, sn: Xa };
});
D.v.push([0, I - Ga, 0]); var Pa = D.v.length - 1, Qa = Ja[Ia - 1]; for (Ka = 0; Ka < 4; Ka++) for (La = 0; La + 1 < aa; La++) Ma(Qa[Ka * aa + La], Pa, Pa, Qa[Ka * aa + La + 1]);
var Ra = []; for (Ka = 0; Ka < 4; Ka++) { na[Fa][Ka].borda.forEach(function (Sa) { Ra.push(Sa); }); for (La = 0; La < aa; La++) Ra.push(Ja[0][Ka * aa + La]); } ma.push(Ra);
});
if (S) { D.v.push([0, L, 0]); var oa = D.v.length - 1; for (U = 0; U < ma[0].length; U++) A.tri(D, oa, ma[0][(U + 1) % ma[0].length], ma[0][U]); na[0].forEach(function (Fa) { D.v.push([Fa.xf * Fa.cs, I, Fa.xf * Fa.sn]); var Ga = D.v.length - 1, Ha = Fa.c.length; for (U = 0; U < Ha; U++) A.tri(D, Ga, Fa.c[U], Fa.c[(U + 1) % Ha]); }); }
else {
for (U = 0; U < ma[0].length; U++) { V = (U + 1) % ma[0].length; A.tri(D, ma[0][U], ma[1][V], ma[0][V]); A.tri(D, ma[0][U], ma[1][U], ma[1][V]); }
na[0].forEach(function (Fa, Ga) { var Ha = na[1][Ga].c, Ia = Fa.c.length; for (U = 0; U < Ia; U++) { V = (U + 1) % Ia; A.tri(D, Fa.c[U], Fa.c[V], Ha[V]); A.tri(D, Fa.c[U], Ha[V], Ha[U]); } });
}
A.fechar(D);
var pa = 69, qa = M + pa, ra = C === 0 ? (f ? 20 : 10) : C === 1 ? 6 : 3, sa = [], ta = Math.sqrt(N * N - 63 * 63) + 0.6, ua = Q + 1.6; function va(Fa) { var Ga = T % 2 ? h((I - 8 - Fa) / 26) : Math.min(1, (L - Fa) / (L - qa)); return ta + ((T % 2 ? ua - 1.3 : ua) - ta) * Ga; }
sa.push([63, L]); sa.push([pa - 1.5, I + 4]); for (U = 0; U <= ra; U++) { var wa = -c * U / ra; sa.push([Math.cos(wa) * pa, qa + Math.sin(wa) * pa]); } sa.push([-pa + 1.5, I + 4]); sa.push([-63, L]); if (C === 0) (f ? [-42, -21, 0, 21, 42] : [0]).forEach(function (Fa) { sa.push([Fa, L]); });
var xa = function (Fa, Ga) { var Ha = I + Ga, Ia = h((Ha - (W - 6)) / 22), Ja = Math.sqrt(Math.max(0, N * N - Fa * Fa)), Ka = va(Ha) - 0.4; return Math.max(Ka, Ka + (Ja - Ka) * Ia) - ua; };
for (T = 0; T < 4; T++) {
var ya = [1, 0, -1, 0][T], za = [0, 1, 0, -1][T], Aa = function (Fa, Ga, Ha) { return [Fa * ya - Ha * za, Ga, Fa * za + Ha * ya]; };
var Ba = sa.map(function (Fa) { var Ga = Math.atan2(Fa[1] - I, Fa[0]); return [Math.cos(Ga) * O, I + Math.sin(Ga) * O]; });
var Ca = function (Fa, Ga) { var Ha = va(Fa[1]), Ia = Fa[1] > W && Math.abs(Fa[0]) < 62 ? Math.sqrt(N * N - Fa[0] * Fa[0]) - 1.5 : 0; return Aa(Ia > Ha ? Ia - (Ga ? 1.8 : 0) : Ha - (Ga ? 4.5 : 0), Fa[1], Fa[0]); };
A.loft(D, [sa.map(function (Fa) { return Ca(Fa, 1); }), sa.map(function (Fa) { return Ca(Fa, 0); }), Ba.map(function (Fa) { return Ca(Fa, 0); }), Ba.map(function (Fa) { return Ca(Fa, 1); })], { volta: true });
if (C === 0) { var Da = I + J / 2 - 4, Ea = N + 2.2;
if (T % 2 === 0) [-1, 1].forEach(function (Fa) { var Ga = function (Na) { return Fa * Na; }, Ha = I - 6, Ia = function (Na, Oa) { return [Aa(va(Na) - 3, Na, Oa), Aa(va(Na) + 1.2, Na, Oa)]; }, Ja = Ia(Ha, Ga(62)), Ka = Ia(L, Ga(59.5)), La = Ia(Ha, Ga(67.4)), Ma = Ia(L, Ga(63.4)); m(A, D, [Ja[0], Ja[1], Ka[1], Ka[0]], [La[0], La[1], Ma[1], Ma[0]]); });
m(A, D, [Aa(N - 2, Da, -0.8), Aa(Ea, Da, -0.8), Aa(Ea, L, -0.8), Aa(N - 2, L, -0.8)], [Aa(N - 2, Da, 0.8), Aa(Ea, Da, 0.8), Aa(Ea, L, 0.8), Aa(N - 2, L, 0.8)]); }
}
z.bocas.forEach(function (Fa) { var Ga = Math.sqrt(Fa.ponta[0] * Fa.ponta[0] + Fa.ponta[2] * Fa.ponta[2]); T = Math.abs(Fa.eixo[2]) > 0.5 ? 1 : 0; q(E, C === 0 ? F : null, G, { ponta: Fa.ponta, eixo: Fa.eixo, dn: Fa.dn, L: Ga - ua, n: C === 0 ? (f ? 40 : 18) : C === 1 ? 14 : 8, perto: C === 0, tipo: "inspecao", sup: xa }); });
return { corpo: D, bocais: E, aneis: F, furos: G };
}
var y = { VERSAO: 1, detalhar: g, emDetalhe: function () { return f; }, FORMA: i, tampa: o, gordura: u, inspecao: x, boca: q, raioBoca: p, quadrado: j, circulo: k };
a.HidCaixaFoto = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
