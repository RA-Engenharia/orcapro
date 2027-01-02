/*RA:10376e1b2c78e2b2d06e655a517d7e41:319ad5dd451916112487645835624519*/
(function (a) {
"use strict";
var b = Math.PI, c = b / 180;
function d(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) { return null; } } return null; }
function e() { return d("HidPecaFoto", "./hidpecafoto.js"); }
var f = { aroFundo: 316, capuz: 80, paredeTopo: 11, paredeFundo: 36, esp: 2.4, aro: 9, furo: 5, linhas: 14, colunas: 8, passoY: 19.4, primeira: 41, passoG: 7.2, baiaX: 97, baiaZ: 81, furoFundo: 4.3, passoFundo: 15 };
function g() { var y = e().Bruta(), z = {}; return { m: y, p: function (A) { var B = Math.round(A[0] * 500) + "," + Math.round(A[1] * 500) + "," + Math.round(A[2] * 500); if (z[B] == null) { z[B] = y.v.length; y.v.push(A); } return z[B]; },
t: function (A, B, C) { if (A !== B && B !== C && A !== C) y.f.push([A, B, C]); }, q: function (A, B, C, D) { this.t(A, B, C); this.t(A, C, D); } }; }
function h(y) {
var z = y.R - 1.5, A = y.yE - y.rE + 7, B = Math.min(-30, Math.max(A + f.capuz, y.yS + y.rS + 5));
return { rAro: z, yAro: A, yCap: B, yFundo: Math.max(y.base + 9, A - f.aroFundo), ySifao: y.base + 78 };
}
function i(y, z, A, B) {
var C = Math.max(0, (y.yAro - A) / (y.yAro - y.yFundo)), D = y.rAro - f.paredeTopo - (f.paredeFundo - f.paredeTopo) * C - B * f.esp, E = Math.cos(z), F = Math.sin(z), G = f.baiaX + (B ? f.esp : 0), H = f.baiaZ + (B ? f.esp : 0), I = y.rAro;
if (E <= 0.05) return D; var J = E * E / G / G + F * F / H / H, K = -2 * E * I / G / G, L = I * I / G / G - 1, M = K * K - 4 * J * L; if (M <= 0) return D;
var N = (-K - Math.sqrt(M)) / 2 / J, O = 7, P = Math.max(0, Math.min(1, 0.5 + 0.5 * (D - N) / O)); return D + (N - D) * P - O * P * (1 - P);
}
function j() {
var y = [], z, A, B = [90, 180 + f.passoG / 2, 270], C = [];
B.forEach(function (D) { var E = D - f.colunas / 2 * f.passoG; C.push([E, E + f.colunas * f.passoG]); for (z = 0; z < f.colunas; z++) for (A = 0; A < 3; A++) y.push({ a: E + (z + A / 3) * f.passoG, furo: A === 0 }); y.push({ a: E + f.colunas * f.passoG }); });
[[-90 + f.colunas / 2 * f.passoG, 90 - f.colunas / 2 * f.passoG, 1.8], [C[0][1], C[1][0], 5], [C[1][1], C[2][0], 5]].forEach(function (D) { var E = Math.ceil((D[1] - D[0]) / D[2]); for (z = 1; z < E; z++) y.push({ a: (D[0] + (D[1] - D[0]) * z / E + 360) % 360 }); });
return y.sort(function (D, E) { return D.a - E.a; });
}
function k(y) {
var z = h(y), A = g(), B = j(), C = B.length, D = [z.yAro - 3], E, F, G, H, I = (z.yAro - z.yFundo - f.primeira - 24) / (f.linhas - 1), J = z.yAro - f.primeira + I / 2; D.push(z.yAro - 14); for (E = 0; E <= f.linhas; E++) D.push(J - E * I); D.push(z.yFundo + 3);
function K(la, ma, na) { var oa = i(z, la, ma, na); return A.p([Math.cos(la) * oa, ma, Math.sin(la) * oa]); }
function L(la, ma, na, oa, pa) { if (la) A.q(ma, pa, oa, na); else A.q(ma, na, oa, pa); }
for (H = 0; H < 2; H++) for (E = 0; E + 1 < D.length; E++) for (F = 0; F < C; F++) {
if (E >= 2 && E < 2 + f.linhas) {
var M = F, N = false; for (G = 0; G < 3; G++) if (B[(F - G + C) % C].furo) { M = (F - G + C) % C; N = true; break; }
if (N) { if (M === F) O(F, E, H); continue; }
}
L(H, K(B[F].a * c, D[E + 1], H), K(B[(F + 1) % C].a * c, D[E + 1], H), K(B[(F + 1) % C].a * c, D[E], H), K(B[F].a * c, D[E], H));
}
function O(la, ma, na) {
var oa = B[la].a * c, pa = f.passoG * c, qa = oa + pa / 2, ra = (D[ma] + D[ma + 1]) / 2, sa = (D[ma] - D[ma + 1]) / 2, ta = i(z, qa, ra, 0), ua = [], va = [], wa;
[[-1, -1], [-1 / 3, -1], [1 / 3, -1], [1, -1], [1, -1], [1, 1], [1, 1], [1 / 3, 1], [-1 / 3, 1], [-1, 1], [-1, 1], [-1, -1]].forEach(function (Ba, Ca) { var Da = (Ca - 4.5) * b / 6, Ea = qa + Math.cos(Da) * f.furo / ta; ua.push(K(qa + Ba[0] * pa / 2, ra + Ba[1] * sa, na)); va.push(K(Ea, ra + Math.sin(Da) * f.furo, na)); });
for (wa = 0; wa < 12; wa++) L(na, ua[wa], ua[(wa + 1) % 12], va[(wa + 1) % 12], va[wa]);
if (!na) for (wa = 0; wa < 12; wa++) { var xa = A.m.v[va[wa]], ya = A.m.v[va[(wa + 1) % 12]], za = P(xa), Aa = P(ya); A.q(va[wa], va[(wa + 1) % 12], Aa, za); }
}
function P(la) { var ma = Math.atan2(la[2], la[0]); return K(ma, la[1], 1); }
var Q = [[0, -3, 0], [f.aro, -6, 0], [f.paredeTopo, -4.6, 0], [f.paredeTopo + 0.4, -1.6, 0], [f.paredeTopo - 1.4, 0, 0], [0, 0, 1], [0, -3, 1]], R = Q.map(function (la) { return B.map(function (ma) { var na = ma.a * c, oa = i(z, na, z.yAro - 3, la[2]), pa = Math.max(0, Math.min(1, (oa - i(z, na, z.yAro - 3, 0) + z.rAro - f.paredeTopo - oa) / 1)), qa = i(z, na, z.yAro - 3, 0) > z.rAro - f.paredeTopo - 1.5 ? 1 : 0.12; return A.p([Math.cos(na) * (oa + la[0] * qa * (pa >= 0 ? 1 : 1)), z.yAro + la[1], Math.sin(na) * (oa + la[0] * qa)]); }); });
for (E = 0; E + 1 < R.length; E++) for (F = 0; F < C; F++) A.q(R[E][F], R[E][(F + 1) % C], R[E + 1][(F + 1) % C], R[E + 1][F]);
var S = z.yFundo, T = [[0, S + 3, 0, 1], [0, S + 0.8, 0, 0.99], [0, S, 0, 0.97], [0, S, 0, 0.84], [0, S + 2.2, 0, 0.84], [0, S + 3, 1, 1]], U = T.map(function (la) { return B.map(function (ma) { var na = ma.a * c, oa = i(z, na, S + 3, la[2]) * la[3]; return A.p([Math.cos(na) * oa, la[1], Math.sin(na) * oa]); }); });
for (E = 0; E + 1 < U.length; E++) for (F = 0; F < C; F++) A.q(U[E + 1][F], U[E + 1][(F + 1) % C], U[E][(F + 1) % C], U[E][F]);
l(A.m);
var V = f.passoFundo / 2, W = Math.ceil(z.rAro / f.passoFundo), X = S + 2, Y = S + 4.4, Z, _;
for (Z = -W; Z <= W; Z++) for (_ = -W; _ <= W; _++) {
var $ = Z * f.passoFundo, aa = _ * f.passoFundo, ba = [[-V, -V], [V, -V], [V, V], [-V, V]].every(function (la) { var ma = $ + la[0], na = aa + la[1]; return Math.sqrt(ma * ma + na * na) < i(z, Math.atan2(na, ma), S + 3, 0) * 0.955; }); if (!ba) continue;
var ca = g(), da = [[], [], [], []]; for (G = 0; G < 12; G++) { var ea = (G + 0.5) * b / 6, fa = V / Math.max(Math.abs(Math.cos(ea)), Math.abs(Math.sin(ea))); if (G % 3 === 1) { fa = V * Math.SQRT2; } var ga = G % 3 === 1 ? (Math.floor(G / 3) + 0.5) * b / 2 : ea, ha = $ + Math.cos(ga) * fa, ia = aa + Math.sin(ga) * fa, ja = $ + Math.cos(ea) * f.furoFundo, ka = aa + Math.sin(ea) * f.furoFundo; da[0].push(ca.p([ha, Y, ia])); da[1].push(ca.p([ja, Y, ka])); da[2].push(ca.p([ja, X, ka])); da[3].push(ca.p([ha, X, ia])); }
for (E = 0; E < 4; E++) for (G = 0; G < 12; G++) ca.q(da[E][G], da[(E + 1) % 4][G], da[(E + 1) % 4][(G + 1) % 12], da[E][(G + 1) % 12]);
m(A.m, l(ca.m));
}
n(A.m, -i(z, b, S, 0) * 0.93, i(z, 0, S, 0) * 0.97, S - 4, S + 2.1, -1.3 - f.passoFundo / 2, 1.3 - f.passoFundo / 2); n(A.m, -1.3 - f.passoFundo / 2, 1.3 - f.passoFundo / 2, S - 4, S + 2.1, -i(z, b / 2, S, 0) * 0.93, i(z, b / 2, S, 0) * 0.93);
o(A.m, z);
[-1, 1].forEach(function (la) { n(A.m, -11, 11, z.yAro - 2, z.yAro + 15, la > 0 ? z.rAro - 9 : -z.rAro + 5.5, la > 0 ? z.rAro - 5.5 : -z.rAro + 9); });
return A.m;
}
function l(y) {
var z = {}, A = y.f.length, B = new Uint8Array(A), C, D, E, F, G, H, I; function J(U) { var V = y.v[U]; return Math.round(V[0] * 500) + "," + Math.round(V[1] * 500) + "," + Math.round(V[2] * 500); }
var K = y.v.map(function (U, V) { return J(V); }); for (C = 0; C < A; C++) for (D = 0; D < 3; D++) { var L = K[y.f[C][D]], M = K[y.f[C][(D + 1) % 3]], N = L < M ? L + "|" + M : M + "|" + L; (z[N] = z[N] || []).push([C, L < M]); }
function O(U, V) { for (var W = 0; W < 3; W++) { var X = K[y.f[U][W]], Y = K[y.f[U][(W + 1) % 3]]; if ((X < Y ? X + "|" + Y : Y + "|" + X) === V) return X < Y; } return null; }
for (C = 0; C < A; C++) { if (B[C]) continue; F = [C]; B[C] = 1; G = [C]; while (F.length) { E = F.pop(); for (D = 0; D < 3; D++) { var P = K[y.f[E][D]], Q = K[y.f[E][(D + 1) % 3]], R = P < Q ? P + "|" + Q : Q + "|" + P, S = z[R]; if (S.length !== 2) continue; var T = S[0][0] === E ? S[1][0] : S[0][0]; if (B[T]) continue; if (O(T, R) === (P < Q)) { I = y.f[T]; y.f[T] = [I[0], I[2], I[1]]; } B[T] = 1; F.push(T); G.push(T); } }
H = 0; G.forEach(function (U) { var V = y.v[y.f[U][0]], W = y.v[y.f[U][1]], X = y.v[y.f[U][2]]; H += V[0] * (W[1] * X[2] - W[2] * X[1]) - V[1] * (W[0] * X[2] - W[2] * X[0]) + V[2] * (W[0] * X[1] - W[1] * X[0]); }); if (H < 0) G.forEach(function (U) { I = y.f[U]; y.f[U] = [I[0], I[2], I[1]]; }); }
return y;
}
function m(y, z) { var A = y.v.length; z.v.forEach(function (B) { y.v.push(B); }); z.f.forEach(function (B) { y.f.push([B[0] + A, B[1] + A, B[2] + A]); }); }
function n(y, z, A, B, C, D, E) { var F = e(), G = F.Bruta(); F.loft(G, [[[z, B, D], [z, C, D], [z, C, E], [z, B, E]], [[A, B, D], [A, C, D], [A, C, E], [A, B, E]]]); m(y, G); }
function o(y, z) {
var A = 22, B = f.esp, C = g(), D = [], E, F, G, H;
function I(X, Y, Z) { var _ = b / 2 + b * X, $ = z.rAro + Math.cos(_) * (f.baiaX - Y) * Z, aa = Math.sin(_) * (f.baiaZ - Y) * Z, ba = Math.sqrt($ * $ + aa * aa), ca = z.rAro - 2; if (ba > ca) { $ *= ca / ba; aa *= ca / ba; } return [$, aa]; }
var J = [[z.yAro - 8, 0, 1], [z.yAro + (z.yCap - z.yAro) * 0.5, 0.5, 0.985], [z.yCap - 5, 1, 0.97], [z.yCap - 1.4, 2.4, 0.965], [z.yCap, 6, 0.96]], K = [[z.yCap - B, 6, 0.96], [z.yCap - 1.4 - B, 2.4 + B, 0.965], [z.yCap - 5 - B, 1 + B, 0.97], [z.yAro + (z.yCap - z.yAro) * 0.5, 0.5 + B, 0.985], [z.yAro - 8, B, 1]];
var L = J.map(function (X) { return [X, 0]; }).concat([[[z.yCap + 1.5, 60, 0.9], 1]], [[[z.yCap + 1.5 - B, 60, 0.9], 1]], K.map(function (X) { return [X, 0]; }));
L.forEach(function (X) { var Y = []; for (F = 0; F <= A; F++) { var Z = X[0], _ = X[1] ? I(F / A, 0, 1) : I(F / A, Z[1], Z[2]); if (X[1]) { _ = I(F / A, 0, 0.965); _ = [_[0] + (z.rAro - 3 - _[0]) * 0.62, _[1] * 0.5]; } Y.push(C.p([_[0], Z[0], _[1]])); } D.push(Y); });
var M = [], N = [], O = D[5], P = D[6]; for (F = 0; F <= A; F++) { var Q = C.m.v[O[F]][2], R = Math.sqrt(Math.max(0, Math.pow(z.rAro - 2, 2) - Q * Q)); M.push(C.p([R, z.yCap + 1.5, Q])); N.push(C.p([R, z.yCap + 1.5 - B, Q])); }
D.splice(6, 0, M, N); void P;
for (E = 0; E < D.length; E++) for (F = 0; F < A; F++) { H = D[(E + 1) % D.length]; C.q(D[E][F], D[E][F + 1], H[F + 1], H[F]); }
for (G = 0; G < 2; G++) { var S = D.map(function (X) { return X[G ? A : 0]; }); for (E = 1; E + 1 < S.length / 2; E++) { var T = S[E - 1], U = S[E], V = S[S.length - 1 - E], W = S[S.length - E]; if (G) C.q(W, V, U, T); else C.q(T, U, V, W); } }
m(y, l(C.m));
}
function p(y) {
var z = e(), A = z.Bruta(), B = h(y), C = 30, D = B.rAro - 10.5, E = [], F, G; for (F = 0; F <= C; F++) { var H = b * F / C, I = Math.cos(H), J = Math.sin(H), K = []; for (G = 0; G < 12; G++) { var L = G * b / 6, M = Math.cos(L) * 3.1, N = Math.sin(L) * 5.2; K.push([N, B.yAro + 8 + J * (D + M) * 0.94, I * (D + M)]); } E.push(K); }
z.loft(A, E); A.pino = B.yAro + 8; return A;
}
function q(y) { var z = h(y); return { x: y.R - 50, a: 36, b: 56, esp: 3, y: z.ySifao, curva: 47, raio: y.rS + 0.2 }; }
function r(y) {
var z = e(), A = z.Bruta(), B = q(y), C = 36, D = [], E, F = y.yS - B.curva;
function G(L, M, N, O, P) { D.push({ x: L, y: M, g: N, a: O, b: P }); }
G(B.x, B.y, 0, B.a, B.b); G(B.x, B.y + (F - B.y) * 0.5, 0, B.a, B.b); for (E = 0; E <= 10; E++) { var H = E / 10, I = H * b / 2, J = H * H * (3 - 2 * H); G(B.x + B.curva * (1 - Math.cos(I)), F + B.curva * Math.sin(I), I, B.a + (B.raio - B.a) * J, B.b + (B.raio - B.b) * J); } G(y.R + 4, y.yS, b / 2, B.raio, B.raio);
function K(L, M) { var N = [], O; for (O = 0; O < C; O++) { var P = 2 * b * O / C, Q = Math.cos(P), R = Math.sin(P), S = L.a < L.b ? 0.86 : 1, T = Math.pow(Math.abs(Q), S) * (Q < 0 ? -1 : 1) * (L.a - M), U = Math.pow(Math.abs(R), S) * (R < 0 ? -1 : 1) * (L.b - M); N.push([L.x + Math.cos(L.g) * T, L.y - Math.sin(L.g) * T, U]); } return N; }
z.loft(A, D.map(function (L) { return K(L, 0); }).concat(D.slice().reverse().map(function (L) { return K(L, B.esp); })), { volta: true }); return A;
}
function s(y) { var z = e(), A = z.Bruta(), B = q(y), C = Math.SQRT1_2, D = [B.x + B.curva - (B.curva + 40) * C, y.yS - B.curva + (B.curva + 40) * C, 0], E = [-C, C, 0]; z.torno(A, [[-4, 9], [3, 10.5], [3.4, 13], [6, 13], [7, 12], [7, 4], [10, 3.6], [10, 0]], 28, { c: D, eixo: E }); return A; }
function t(y) {
var z = e(), A = z.Bruta(), B = y.lado / 2, C, D = [-0.66, -0.33, 0, 0.33, 0.66]; n(A, -B, B, -5, -1, -B, B); [[-B, -B + 3.5], [B - 3.5, B]].forEach(function (E) { n(A, E[0], E[1], -27, -5, -B, B); n(A, -B + 3.5, B - 3.5, -27, -5, E[0], E[1]); });
for (C = 0; C < D.length; C++) { n(A, D[C] * B - 1.3 + 0.9, D[C] * B + 1.3 + 0.9, -21, -5, -B + 3.5, B - 3.5); n(A, -B + 3.5, B - 3.5, -21, -5, D[C] * B - 1.3 + 4, D[C] * B + 1.3 + 4); } void z; return A;
}
function u(y) { var z = e(), A = z.Bruta(), B = y.R + 9; z.torno(A, [[-31, B - 3.5], [-31, B + 3.5], [-26.5, B + 2.6], [-26.5, B - 2.6]], 64, { eixo: [0, 1, 0], volta: true }); return A; }
function v(y) { var z = e(), A = z.Bruta(), B = y.raio50; z.torno(A, [[-y.R - 6, 0], [-y.R - 6, B + 6], [-y.R + 0.4, B + 6], [-y.R + 1.2, B + 4], [-y.R + 1.2, B + 1.5], [-y.R - 1.2, B], [-y.R - 1.2, 0]], 40, { c: [0, y.yE, 0], eixo: [0, 0, 1] }); return A; }
function w(y) { return { cesto: k(y), alca: p(y), sifao: r(y), plugue: s(y), tampa: t(y), junta: u(y), cega: v(y), medidas: h(y), sifaoMedidas: q(y) }; }
var x = { VERSAO: 1, FICHA: f, pecas: w, medidas: h, planta: i };
a.HidSimCaixa = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
