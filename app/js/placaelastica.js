/*RA:86c96923dae77d048a7f2a0c8ca379b9:3e14da6f6b3e582cbb9d73ca55c3496b*/
(function (a) {
"use strict";
function b(t, u) { if (t == null || t === "") return u; var v = Number(t); return isFinite(v) ? v : u; }
function c(t) { return Array.isArray(t) ? t : []; }
function d(t, u) { return { n: t, b: u, a: new Float64Array(t * (u + 1)) }; }
function e(t, u, v, w) { if (v > u) { var x = u; u = v; v = x; } t.a[u * (t.b + 1) + (v - u + t.b)] += w; }
function f(t) {
var u = t.n, v = t.b, w = v + 1, x = t.a, y, z, A, B, C, D, E, F;
for (y = 0; y < u; y++) {
E = y * w + v - y; C = Math.max(0, y - v);
for (z = C; z < y; z++) {
F = z * w + v - z; B = x[E + z]; D = Math.max(C, z - v);
for (A = D; A < z; A++) B -= x[E + A] * x[F + A];
x[E + z] = B;
}
B = x[E + y];
for (z = C; z < y; z++) { var G = x[E + z], H = G / x[z * w + v]; B -= G * H; x[E + z] = H; }
if (!(B > 0)) return false;
x[E + y] = B;
}
return true;
}
function g(t, u) {
var v = t.n, w = t.b, x = w + 1, y = t.a, z = Float64Array.from ? Float64Array.from(u) : new Float64Array(u), A, B, C, D;
for (A = 0; A < v; A++) { D = A * x + w - A; C = z[A]; for (B = Math.max(0, A - w); B < A; B++) C -= y[D + B] * z[B]; z[A] = C; }
for (A = 0; A < v; A++) z[A] /= y[A * x + w];
for (A = v - 1; A >= 0; A--) { D = A * x + w - A; C = z[A]; for (B = Math.max(0, A - w); B < A; B++) z[B] -= y[D + B] * C; }
return z;
}
function h(t, u) { return [1, t, u, t * t, t * u, u * u, t * t * t, t * t * u, t * u * u, u * u * u, t * t * t * u, t * u * u * u]; }
function i(t, u) { return [0, 1, 0, 2 * t, u, 0, 3 * t * t, 2 * t * u, u * u, 0, 3 * t * t * u, u * u * u]; }
function j(t, u) { return [0, 0, 1, 0, t, 2 * u, 0, t * t, 2 * t * u, 3 * u * u, t * t * t, 3 * t * u * u]; }
function k(t, u) {
return [[0, 0, 0, 2, 0, 0, 6 * t, 2 * u, 0, 0, 6 * t * u, 0], [0, 0, 0, 0, 0, 2, 0, 0, 2 * t, 6 * u, 0, 6 * t * u], [0, 0, 0, 0, 2, 0, 0, 4 * t, 4 * u, 0, 6 * t * t, 6 * u * u]];
}
function l(t) {
var u = t.length, v = t.map(function (B, C) { var D = B.slice(); for (var E = 0; E < u; E++) D.push(C === E ? 1 : 0); return D; }), w, x, y, z, A;
for (w = 0; w < u; w++) {
z = w; for (y = w + 1; y < u; y++) if (Math.abs(v[y][w]) > Math.abs(v[z][w])) z = y;
A = v[w]; v[w] = v[z]; v[z] = A; A = v[w][w];
for (x = 0; x < 2 * u; x++) v[w][x] /= A;
for (y = 0; y < u; y++) if (y !== w) { A = v[y][w]; if (A) for (x = 0; x < 2 * u; x++) v[y][x] -= A * v[w][x]; }
}
return v.map(function (B) { return B.slice(u); });
}
function m(t, u) { return t.map(function (v) { return u[0].map(function (w, x) { var y = 0; for (var z = 0; z < v.length; z++) y += v[z] * u[z][x]; return y; }); }); }
function n(t, u, v, w) {
var x = [[-t / 2, -u / 2], [t / 2, -u / 2], [t / 2, u / 2], [-t / 2, u / 2]], y = [];
x.forEach(function (M) { y.push(h(M[0], M[1]), i(M[0], M[1]), j(M[0], M[1])); });
var z = l(y), A = [-Math.sqrt(0.6), 0, Math.sqrt(0.6)], B = [5 / 9, 8 / 9, 5 / 9], C = [], D, E, F, G;
var H = [[v, w * v, 0], [w * v, v, 0], [0, 0, v * (1 - w) / 2]];
for (D = 0; D < 12; D++) { C.push([]); for (E = 0; E < 12; E++) C[D].push(0); }
for (F = 0; F < 3; F++) for (G = 0; G < 3; G++) {
var I = m(k(A[F] * t / 2, A[G] * u / 2), z), J = m(H, I), K = B[F] * B[G] * t * u / 4;
for (D = 0; D < 12; D++) for (E = 0; E < 12; E++) C[D][E] += K * (I[0][D] * J[0][E] + I[1][D] * J[1][E] + I[2][D] * J[2][E]);
}
var L = x.map(function (M) { return m(H, m(k(M[0], M[1]), z)).map(function (N) { return N.map(function (O) { return -O; }); }); });
return { K: C, Mc: L };
}
function o(t) {
var u, v, w = t.xs || null, x = t.zs || null; if (!w) { w = []; for (u = 0; u <= t.nx; u++) w.push(u * t.dx); } if (!x) { x = []; for (v = 0; v <= t.nz; v++) x.push(v * t.dz); }
var y = w.length - 1, z = x.length - 1, A = b(t.nu, 0.2), B = t.D != null ? t.D : t.E * Math.pow(t.h, 3) / (12 * (1 - A * A));
var C = new Int32Array((y + 1) * (z + 1)).fill(-1), D = [], E = [], F = z <= y;
function G(Y, Z) { return Y * (z + 1) + Z; }
var H = t.ativa || function () { return true; };
for (u = 0; u < y; u++) for (v = 0; v < z; v++) if (H(u, v)) E.push([u, v]);
var I = {}; E.forEach(function (Y) { [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (Z) { I[G(Y[0] + Z[0], Y[1] + Z[1])] = 1; }); });
function J(Y, Z) { if (I[G(Y, Z)]) { C[G(Y, Z)] = D.length; D.push({ i: Y, j: Z, x: w[Y], z: x[Z], area: 0 }); } }
if (F) { for (u = 0; u <= y; u++) for (v = 0; v <= z; v++) J(u, v); } else { for (v = 0; v <= z; v++) for (u = 0; u <= y; u++) J(u, v); }
var K = D.length, L = {}, M = 0;
function N(Y) { return w[Y + 1] - w[Y]; } function O(Y) { return x[Y + 1] - x[Y]; }
var P = E.map(function (Y) { var Z = N(Y[0]), _ = O(Y[1]), $ = Z.toFixed(5) + "x" + _.toFixed(5); return L[$] || (L[$] = n(Z, _, B, A)); });
var Q = E.map(function (Y) { var Z = [C[G(Y[0], Y[1])], C[G(Y[0] + 1, Y[1])], C[G(Y[0] + 1, Y[1] + 1)], C[G(Y[0], Y[1] + 1)]]; M = Math.max(M, Math.max.apply(null, Z) - Math.min.apply(null, Z)); Z.forEach(function (_) { D[_].area += N(Y[0]) * O(Y[1]) / 4; }); return Z; });
var R = 3 * M + 2, S = d(3 * K, R);
Q.forEach(function (Y, Z) { var _ = P[Z].K; for (var $ = 0; $ < 12; $++) for (var aa = 0; aa <= $; aa++) e(S, 3 * Y[$ / 3 | 0] + $ % 3, 3 * Y[aa / 3 | 0] + aa % 3, _[$][aa]); });
var T = t.presos || null, U = null;
function V(Y) {
var Z = { n: S.n, b: S.b, a: S.a.slice() };
D.forEach(function (_, $) { if (!Y || !Y[$]) e(Z, 3 * $, 3 * $, b(t.kv, 0) * _.area); if (T) { var aa = T(_); if (aa) for (var ba = 0; ba < 3; ba++) if (aa[ba]) e(Z, 3 * $ + ba, 3 * $ + ba, 1e12); } });
return f(Z) ? Z : null;
}
function W(Y, Z) {
var _ = new Float64Array(3 * K), $, aa, ba, ca = null, da = 0, ea = new Float64Array(K), fa;
for ($ = 0; $ < K; $++) _[3 * $] = Y[$];
if (Z && Z.length === K) { ca = Z; aa = V(ca); if (!aa) ca = null; }
if (!ca) { if (!U) U = V(null); aa = U; }
if (!aa) return { ok: false, motivo: "a placa não tem apoio que a segure" };
for (;;) {
ba = g(aa, _); for ($ = 0; $ < K; $++) ea[$] = ba[3 * $];
if (t.levanta === false || !(b(t.kv, 0) > 0) ) break;
var ga = new Uint8Array(K), ha = 0; for ($ = 0; $ < K; $++) { ga[$] = ea[$] < -1e-9 ? 1 : 0; if (ga[$] !== (ca ? ca[$] : 0)) ha++; }
if (!ha) break;
if (++da > 40) return { ok: false, motivo: "a placa não encontra equilíbrio com o vento" };
ca = ga; aa = V(ca); if (!aa) return { ok: false, motivo: "a placa levanta do solo: a carga vertical não segura o momento" };
}
var ia = new Float64Array(K), ja = new Float64Array(K), ka = new Float64Array(K), la = new Float64Array(K), ma = new Float64Array(12);
Q.forEach(function (qa, ra) {
var sa, ta, ua, va = P[ra]; for (sa = 0; sa < 4; sa++) for (ta = 0; ta < 3; ta++) ma[3 * sa + ta] = ba[3 * qa[sa] + ta];
for (sa = 0; sa < 4; sa++) { ua = va.Mc[sa]; var wa = 0, xa = 0, ya = 0; for (ta = 0; ta < 12; ta++) { wa += ua[0][ta] * ma[ta]; xa += ua[1][ta] * ma[ta]; ya += ua[2][ta] * ma[ta]; } ia[qa[sa]] += wa; ja[qa[sa]] += xa; ka[qa[sa]] += ya; la[qa[sa]]++; }
});
var na = new Float64Array(K), oa = 0, pa = 0;
for (fa = 0; fa < K; fa++) { ia[fa] /= la[fa]; ja[fa] /= la[fa]; ka[fa] /= la[fa]; na[fa] = ca && ca[fa] ? 0 : b(t.kv, 0) * ea[fa]; oa += na[fa] * D[fa].area; if (ca && ca[fa]) pa++; }
return { ok: true, w: ea, Mx: ia, Mz: ja, Mxz: ka, p: na, reacao: oa, soltos: pa, solto: ca, voltas: da };
}
function X(Y, Z, _, $) {
var aa = 0, ba = 0; while (aa < y - 1 && Z > w[aa + 1] + 1e-9) aa++; while (ba < z - 1 && _ > x[ba + 1] + 1e-9) ba++;
var ca = Math.min(1, Math.max(0, (Z - w[aa]) / N(aa))), da = Math.min(1, Math.max(0, (_ - x[ba]) / O(ba)));
var ea = [C[G(aa, ba)], C[G(aa + 1, ba)], C[G(aa + 1, ba + 1)], C[G(aa, ba + 1)]]; if (ea.some(function (fa) { return fa < 0; })) return false;
Y[ea[0]] += $ * (1 - ca) * (1 - da); Y[ea[1]] += $ * ca * (1 - da); Y[ea[2]] += $ * ca * da; Y[ea[3]] += $ * (1 - ca) * da; return true;
}
return { nos: D, els: E, con: Q, D: B, resolver: W, carga: X, idNo: function (Y, Z) { return Y < 0 || Z < 0 || Y > y || Z > z ? -1 : C[G(Y, Z)]; }, novaCarga: function () { return new Float64Array(K); } };
}
function p(t) {
var u = t.L, v = t.EI, w = b(t.k, 0), x, y, z;
var A = [0, u], B = u / Math.max(8, b(t.n, 60)); c(t.q).forEach(function (ba) { A.push(ba.x0, ba.x1); }); c(t.P).forEach(function (ba) { A.push(ba.x); }); c(t.apoios).forEach(function (ba) { A.push(ba.x); });
A = A.filter(function (ba) { return ba >= -1e-9 && ba <= u + 1e-9; }).sort(function (ba, ca) { return ba - ca; });
var C = [A[0]]; A.forEach(function (ba) { var ca = C[C.length - 1], da = ba - ca; if (da < 1e-6) return; var ea = Math.max(1, Math.ceil(da / B - 1e-9)); for (x = 1; x <= ea; x++) C.push(ca + da * x / ea); });
var D = C.length, E = d(2 * D, 3), F = new Float64Array(2 * D), G = [];
function H(ba) { var ca = 0; for (var da = 1; da < D; da++) if (Math.abs(C[da] - ba) < Math.abs(C[ca] - ba)) ca = da; return ca; }
for (z = 0; z < D - 1; z++) {
var I = C[z + 1] - C[z], J = v / (I * I * I), K = w * I / 420, L = (C[z] + C[z + 1]) / 2, M = 0;
c(t.q).forEach(function (ba) { if (L > ba.x0 && L < ba.x1) M += ba.q; });
var N = [[12 * J, 6 * I * J, -12 * J, 6 * I * J], [6 * I * J, 4 * I * I * J, -6 * I * J, 2 * I * I * J], [-12 * J, -6 * I * J, 12 * J, -6 * I * J], [6 * I * J, 2 * I * I * J, -6 * I * J, 4 * I * I * J]];
var O = [[156 * K, 22 * I * K, 54 * K, -13 * I * K], [22 * I * K, 4 * I * I * K, 13 * I * K, -3 * I * I * K], [54 * K, 13 * I * K, 156 * K, -22 * I * K], [-13 * I * K, -3 * I * I * K, -22 * I * K, 4 * I * I * K]];
var P = [M * I / 2, M * I * I / 12, M * I / 2, -M * I * I / 12];
for (x = 0; x < 4; x++) { F[2 * z + x] += P[x]; for (y = 0; y <= x; y++) e(E, 2 * z + x, 2 * z + y, N[x][y] + O[x][y]); }
G.push({ l: I, Kb: N, Ks: O, fq: P });
}
c(t.P).forEach(function (ba) { F[2 * H(ba.x)] += ba.P; });
var Q = c(t.apoios).map(function (ba) { var ca = H(ba.x); e(E, 2 * ca, 2 * ca, ba.k); return { n: ca, k: ba.k }; });
if (!f(E)) return { ok: false, motivo: "a viga não tem apoio que a segure" };
var R = g(E, F), S = [], T = [], U = [];
for (z = 0; z < D - 1; z++) {
var V = G[z], W = [R[2 * z], R[2 * z + 1], R[2 * z + 2], R[2 * z + 3]], X = [0, 0, 0, 0];
for (x = 0; x < 4; x++) { X[x] = -V.fq[x]; for (y = 0; y < 4; y++) X[x] += (V.Kb[x][y] + V.Ks[x][y]) * W[y]; }
S.push([X[1], -X[3]]); T.push([-X[0], X[2]]);
}
var Y = [], Z = [], _ = [], $ = [];
for (x = 0; x < D; x++) { $.push(R[2 * x]); Y.push(C[x]); }
for (z = 0; z < D - 1; z++) { Z.push(S[z]); _.push(T[z]); }
var aa = Y.map(function (ba, ca) { var da = ca > 0 ? Z[ca - 1][1] : null, ea = ca < D - 1 ? Z[ca][0] : null; return da == null ? ea : (ea == null ? da : (da + ea) / 2); });
return { ok: true, x: Y, w: $, M: aa, V: _, reacoes: Q.map(function (ba) { return { x: C[ba.n], R: ba.k * R[2 * ba.n] }; }), Mmax: Math.max.apply(null, aa), Mmin: Math.min.apply(null, aa),
Vmax: _.reduce(function (ba, ca) { return Math.max(ba, Math.abs(ca[0]), Math.abs(ca[1])); }, 0), wmax: Math.max.apply(null, $), wmin: Math.min.apply(null, $) };
}
function q(t, u, v) {
var w = u / (t * t * t), x = v * t / 420;
return { b: [[12 * w, 6 * t * w, -12 * w, 6 * t * w], [6 * t * w, 4 * t * t * w, -6 * t * w, 2 * t * t * w], [-12 * w, -6 * t * w, 12 * w, -6 * t * w], [6 * t * w, 2 * t * t * w, -6 * t * w, 4 * t * t * w]],
s: [[156 * x, 22 * t * x, 54 * x, -13 * t * x], [22 * t * x, 4 * t * t * x, 13 * t * x, -3 * t * t * x], [54 * x, 13 * t * x, 156 * x, -22 * t * x], [-13 * t * x, -3 * t * t * x, -22 * t * x, 4 * t * t * x]] };
}
function r(t) {
var u = b(t.passo, 0.25), v = c(t.vigas).map(function (I) {
var J = [0, I.L].concat(c(I.xs)).filter(function (L) { return L >= -1e-9 && L <= I.L + 1e-9; }).sort(function (L, M) { return L - M; }), K = [J[0]];
J.forEach(function (L) { var M = K[K.length - 1], N = L - M, O, P; if (N < 0.02) return; O = Math.max(1, Math.ceil(N / u - 1e-9)); for (P = 1; P <= O; P++) K.push(M + N * P / O); });
K[K.length - 1] = I.L; return { v: I, X: K, nw: K.map(function () { return -1; }), nr: K.map(function () { return -1; }) };
});
function w(I, J) { var K = 0; for (var L = 1; L < I.X.length; L++) if (Math.abs(I.X[L] - J) < Math.abs(I.X[K] - J)) K = L; return K; }
var x = [], y = {}; function z(I, J) { return I + ":" + J; }
c(t.lig).forEach(function (I) { var J = null, K = I.map(function (L) { return z(L.v, w(v[L.v], L.x)); }); K.forEach(function (L) { if (y[L]) J = y[L]; }); if (!J) { J = { m: [] }; x.push(J); } K.forEach(function (L) { if (!y[L]) { y[L] = J; J.m.push(L); } }); });
v.forEach(function (I, J) { I.X.forEach(function (K, L) { var M = z(J, L), N = y[M]; if (!N) { N = y[M] = { m: [M] }; x.push(N); } if (!N.p) N.p = I.v.p ? I.v.p(K) : [K, J]; }); });
var A = x.map(function (I) { return I.p[0]; }), B = x.map(function (I) { return I.p[1]; }), C = Math.max.apply(null, A) - Math.min.apply(null, A) >= Math.max.apply(null, B) - Math.min.apply(null, B) ? 0 : 1, D = 0, E = 3;
x.sort(function (I, J) { return I.p[C] - J.p[C] || I.p[1 - C] - J.p[1 - C]; }).forEach(function (I) { var J = D++; I.m.forEach(function (K) { var L = K.split(":"), M = v[+L[0]]; M.nw[+L[1]] = J; M.nr[+L[1]] = D++; }); });
v.forEach(function (I) { I.els = []; for (var J = 0; J + 1 < I.X.length; J++) { var K = I.X[J + 1] - I.X[J], L = (I.X[J] + I.X[J + 1]) / 2, M = [I.nw[J], I.nr[J], I.nw[J + 1], I.nr[J + 1]]; E = Math.max(E, Math.max.apply(null, M) - Math.min.apply(null, M)); I.els.push({ l: K, xm: L, g: M, m: q(K, I.v.EI, typeof I.v.k === "function" ? I.v.k(L) : b(I.v.k, 0)) }); } });
var F = null;
function G(I) { var J = d(D, E), K = 0; v.forEach(function (L) { L.els.forEach(function (M) { var N = I && I[K++]; for (var O = 0; O < 4; O++) for (var P = 0; P <= O; P++) e(J, M.g[O], M.g[P], M.m.b[O][P] + (N ? 0 : M.m.s[O][P])); }); }); return f(J) ? J : null; }
function H(I, J) {
var K = new Float64Array(D), L, M;
v.forEach(function (X, Y) { X.els.forEach(function (Z, _) {
var $ = X.X[_], aa = X.X[_ + 1], ba = 0; c(I[Y]).forEach(function (ca) { var da = Math.min(aa, ca.x1) - Math.max($, ca.x0); if (da > 0) ba += ca.q * da / Z.l; });
Z.fq = [ba * Z.l / 2, ba * Z.l * Z.l / 12, ba * Z.l / 2, -ba * Z.l * Z.l / 12]; for (L = 0; L < 4; L++) K[Z.g[L]] += Z.fq[L];
}); });
if (!F) F = G(null); var N = F, O, P = null, Q = 0, R, S; if (!N) return { ok: false, motivo: "a sapata não tem apoio que a segure" };
for (;;) {
O = g(N, K); if (J === false) break;
var T = []; R = 0; S = 0; v.forEach(function (X) { X.els.forEach(function (Y) { var Z = (O[Y.g[0]] + O[Y.g[2]]) / 2 < -1e-9 ? 1 : 0; T.push(Z); if (Z !== (P ? P[S] : 0)) R++; S++; }); });
if (!R) break; if (++Q > 40) return { ok: false, motivo: "a sapata não encontra equilíbrio com o vento" };
P = T; N = G(P); if (!N) return { ok: false, motivo: "a parede tomba: a carga vertical não segura o momento do vento" };
}
var U = 0, V = 0; S = 0;
var W = v.map(function (X) {
var Y = { ok: true, x: X.X, w: X.nw.map(function (Z) { return O[Z]; }), M: [], V: [], Mmax: -1e99, Mmin: 1e99, Vmax: 0, solto: 0 };
X.els.forEach(function (Z) {
var _ = Z.g.map(function (ba) { return O[ba]; }), $ = P && P[S++], aa = [0, 0, 0, 0]; for (L = 0; L < 4; L++) { aa[L] = -Z.fq[L]; for (M = 0; M < 4; M++) aa[L] += (Z.m.b[L][M] + ($ ? 0 : Z.m.s[L][M])) * _[M]; }
Y.M.push([aa[1], -aa[3]]); Y.V.push([-aa[0], aa[2]]); Y.Mmax = Math.max(Y.Mmax, aa[1], -aa[3]); Y.Mmin = Math.min(Y.Mmin, aa[1], -aa[3]); Y.Vmax = Math.max(Y.Vmax, Math.abs(aa[0]), Math.abs(aa[2])); U += Z.l; if ($) { Y.solto += Z.l; V += Z.l; }
});
Y.wmax = Math.max.apply(null, Y.w); Y.wmin = Math.min.apply(null, Y.w); return Y;
});
if (W.some(function (X) { return !(Math.abs(X.wmax) < 10) || !(Math.abs(X.wmin) < 10); })) return { ok: false, motivo: "a parede tomba: a carga vertical não segura o momento do vento" };
return { ok: true, vigas: W, solto: V / U, voltas: Q };
}
return { resolver: H, n: D, banda: E };
}
var s = { placa: o, viga: p, grelha: r };
a.PlacaElastica = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
