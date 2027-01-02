/*RA:f58e3095006c69f49dd308c090693e4f:b989293d44ae38213cf70d89a2fe7904*/
(function (a) {
"use strict";
function b(n) { var o = new Error(n); o.receita = true; throw o; }
function c(n, o) { return typeof n === "number" && isFinite(n) ? n : o; }
function d(n, o) {
var p = n.length, q = [], r;
for (r = 0; r < p; r++) { var s = n[r], t = n[(r + 1) % p], u = t[0] - s[0], v = t[1] - s[1], w = u * u + v * v; if (w < 1e-18) continue; q.push(s[0], s[1], u, v, 1 / w, o && Math.abs(s[0]) < 1e-9 && Math.abs(t[0]) < 1e-9 ? 1 : 0, t[1]); }
return function (x, y) {
var z = 1e9, A = false, B;
for (B = 0; B < q.length; B += 7) {
var C = x - q[B], D = y - q[B + 1], E = q[B + 2], F = q[B + 3];
if (!q[B + 5]) { var G = (C * E + D * F) * q[B + 4]; G = G < 0 ? 0 : G > 1 ? 1 : G; var H = C - E * G, I = D - F * G, J = H * H + I * I; if (J < z) z = J; }
if ((y >= q[B + 1]) !== (y >= q[B + 6]) && C < E * D / F) A = !A;
}
z = Math.sqrt(z); return A ? -z : z;
};
}
var e = {
torno: function (n) { var o = (n.perfil || []).map(function (u) { return [c(u[0], NaN), c(u[1], NaN)]; }), p = c(n.canto, 0); if (o.length < 2 || o.some(function (u) { return !(u[0] >= 0) || !isFinite(u[1]); })) b("torno sem perfil");
if (o[0][0] > 1e-9) o.unshift([0, o[0][1]]); if (o[o.length - 1][0] > 1e-9) o.push([0, o[o.length - 1][1]]);
var q = d(o, true), r = 0, s = 1e9, t = -1e9; o.forEach(function (u) { r = Math.max(r, u[0]); s = Math.min(s, u[1]); t = Math.max(t, u[1]); });
return { d: function (u, v, w) { return q(Math.sqrt(u * u + w * w), v) - p; }, cx: [-r - p, s - p, -r - p, r + p, t + p, r + p] }; },
prisma: function (n, o) { var p = o(n.perfil), q = c(n.canto, 0), r = c(n.altura, 0) / 2, s = d(p), t = 1e9, u = -1e9, v = 1e9, w = -1e9; if (!(r > q)) b("prisma sem altura, ou canto maior que ela");
p.forEach(function (x) { t = Math.min(t, x[0]); u = Math.max(u, x[0]); v = Math.min(v, x[1]); w = Math.max(w, x[1]); });
return { d: function (x, y, z) { var A = s(x, z) + q, B = Math.abs(y - r) - r + q; return A > 0 && B > 0 ? Math.sqrt(A * A + B * B) - q : (A > B ? A : B) - q; }, cx: [t, 0, v, u, 2 * r, w] }; },
traco: function (n) { var o = n.pontos || [], p = c(n.grosso, 0) / 2, q = c(n.afina, 1) - 1, r = [0], s, t = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; if (o.length < 2 || !(p > 0)) b("traco sem pontos ou sem grosso"); for (s = 1; s < o.length; s++) r.push(r[s - 1] + Math.sqrt(Math.pow(o[s][0] - o[s - 1][0], 2) + Math.pow(o[s][1] - o[s - 1][1], 2) + Math.pow(o[s][2] - o[s - 1][2], 2)));
o.forEach(function (u) { for (var v = 0; v < 3; v++) { t[v] = Math.min(t[v], u[v] - p); t[v + 3] = Math.max(t[v + 3], u[v] + p); } });
if (q) return { d: function (u, v, w) { var x = 1e9, y, z = r[r.length - 1] || 1; for (y = 0; y + 1 < o.length; y++) { var A = o[y], B = o[y + 1], C = B[0] - A[0], D = B[1] - A[1], E = B[2] - A[2], F = u - A[0], G = v - A[1], H = w - A[2], I = (F * C + G * D + H * E) / (C * C + D * D + E * E || 1e-18); I = I < 0 ? 0 : I > 1 ? 1 : I; F -= C * I; G -= D * I; H -= E * I; var J = Math.sqrt(F * F + G * G + H * H) - p * (1 + q * (r[y] + (r[y + 1] - r[y]) * I) / z); if (J < x) x = J; } return x; }, cx: t };
return { d: function (u, v, w) { var x = 1e9, y; for (y = 0; y + 1 < o.length; y++) { var z = o[y], A = o[y + 1], B = A[0] - z[0], C = A[1] - z[1], D = A[2] - z[2], E = u - z[0], F = v - z[1], G = w - z[2], H = (E * B + F * C + G * D) / (B * B + C * C + D * D || 1e-18); H = H < 0 ? 0 : H > 1 ? 1 : H; E -= B * H; F -= C * H; G -= D * H; var I = E * E + F * F + G * G; if (I < x) x = I; } return Math.sqrt(x) - p; }, cx: t }; }
};
function f(n, o, p) { if (p <= 0) return n < o ? n : o; var q = p - Math.abs(n - o); return (n < o ? n : o) - (q > 0 ? q * q / (4 * p) : 0); }
function g(n, o, p) {
var q = [], r = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
(n || []).forEach(function (u, v) {
if (!u) return; if (u.visivel === 0) return;
if (!e[u.tipo]) b("parte " + (v + 1) + ": tipo \"" + u.tipo + "\" desconhecido (" + Object.keys(e).join(", ") + ")");
var w = e[u.tipo](u, o), x = p(u), y = u.modo || "soma"; if (!/^(soma|tira|cruza)$/.test(y)) b("parte " + (v + 1) + ": modo \"" + y + "\" desconhecido (soma, tira, cruza)"); if (!q.length && y !== "soma") b("a 1ª parte tem de ser soma");
q.push({ d: w.d, c: w.cx, M: x, k: y === "soma" ? 0 : y === "tira" ? 1 : 2, r: c(u.raio, 0) });
if (y === "soma") x.forEach(function (z) { for (var A = 0; A < 8; A++) { var B = w.cx[A & 1 ? 3 : 0], C = w.cx[A & 2 ? 4 : 1], D = w.cx[A & 4 ? 5 : 2]; for (var E = 0; E < 3; E++) { var F = z[0][E] * B + z[1][E] * C + z[2][E] * D + z[3][E]; if (F < r[E]) r[E] = F; if (F > r[E + 3]) r[E + 3] = F; } } });
});
if (!q.length) b("peça fundida sem partes");
var s = 0; q.forEach(function (u) { if (!u.k) s = Math.max(s, u.r / 4); }); for (var t = 0; t < 3; t++) { r[t] -= s; r[t + 3] += s; }
return { caixa: r, d: function (u, v, w) {
var x = 1e9, y, z;
for (y = 0; y < q.length; y++) {
var A = q[y], B = 1e9, C = A.k === 0 ? x + A.r : A.k === 1 ? A.r - x : 1e9, D = A.c;
for (z = 0; z < A.M.length; z++) {
var E = A.M[z], F = E[0], G = E[1], H = E[2], I = u - E[3][0], J = v - E[3][1], K = w - E[3][2], L = F[0] * I + F[1] * J + F[2] * K, M = G[0] * I + G[1] * J + G[2] * K, N = H[0] * I + H[1] * J + H[2] * K;
if (C < 1e8) {
var O = L < D[0] ? D[0] - L : L > D[3] ? L - D[3] : 0, P = M < D[1] ? D[1] - M : M > D[4] ? M - D[4] : 0, Q = N < D[2] ? D[2] - N : N > D[5] ? N - D[5] : 0;
if (C <= 0 ? O + P + Q > 0 : O * O + P * P + Q * Q >= C * C) continue;
}
var R = A.d(L, M, N); if (R < B) B = R;
}
if (B > 1e8) continue;
x = A.k === 0 ? f(x, B, A.r) : A.k === 1 ? -f(-x, B, A.r) : -f(-x, -B, A.r);
}
return x;
} };
}
function h(n, o) {
var p = n.caixa, q = [p[0] - 1.5 * o, p[1] - 1.5 * o, p[2] - 1.5 * o], r = [0, 1, 2].map(function (ga) { return Math.ceil((p[ga + 3] - q[ga]) / o) + 2; }), s = r[0], t = r[1], u = r[2], v = s * t * u, w = 4, x, y, z, A;
if (v > 6e6) b("passo " + o + " pequeno demais para o tamanho da peça");
var B = new Float32Array(v), C = o * 0.02, D = n.d, E = o * w * 0.9;
function F(ga, ha, ia) { return ga + s * (ha + t * ia); }
function G(ga, ha, ia) { var ja = D(ga + C, ha, ia) - D(ga - C, ha, ia), ka = D(ga, ha + C, ia) - D(ga, ha - C, ia), la = D(ga, ha, ia + C) - D(ga, ha, ia - C), ma = Math.sqrt(ja * ja + ka * ka + la * la) || 1; return [ja / ma, ka / ma, la / ma]; }
for (z = 0; z < u; z += w) for (y = 0; y < t; y += w) for (x = 0; x < s; x += w) {
var H = D(q[0] + (x + 1.5) * o, q[1] + (y + 1.5) * o, q[2] + (z + 1.5) * o), I = Math.abs(H) > E, J, K, L;
for (L = z; L < z + w && L < u; L++) for (K = y; K < y + w && K < t; K++) for (J = x; J < x + w && J < s; J++) B[F(J, K, L)] = I ? H : D(q[0] + J * o, q[1] + K * o, q[2] + L * o);
}
var M = {};
function N(ga, ha, ia, ja, ka, la) { var ma = 0, na = 1, oa = ka / (ka - la), pa = [ga, ha, ia], qa, ra, sa = pa[ja]; for (qa = 0; qa < 6; qa++) { pa[ja] = sa + oa * o; ra = D(pa[0], pa[1], pa[2]); if (Math.abs(ra) < o * 1e-3) break; if ((ra < 0) === (ka < 0)) { ma = oa; ka = ra; } else { na = oa; la = ra; } oa = qa % 2 ? (ma + na) / 2 : ma + (na - ma) * ka / (ka - la); } pa.push(G(pa[0], pa[1], pa[2])); return pa; }
var O = new Int32Array(v).fill(-1), P = [], Q = [], R = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], S = new Array(8);
for (z = 0; z + 1 < u; z++) for (y = 0; y + 1 < t; y++) for (x = 0; x + 1 < s; x++) {
var T = 0; for (A = 0; A < 8; A++) { S[A] = B[F(x + (A & 1), y + (A >> 1 & 1), z + (A >> 2))]; if (S[A] < 0) T++; }
if (!T || T === 8) continue;
var U = [], V = [0, 0, 0];
for (A = 0; A < 12; A++) {
var W = R[A][0], X = R[A][1]; if ((S[W] < 0) === (S[X] < 0)) continue;
var Y = x + (W & 1), Z = y + (W >> 1 & 1), _ = z + (W >> 2), $ = F(Y, Z, _) * 3 + (A < 4 ? 0 : A < 8 ? 1 : 2), aa = M[$];
if (!aa) aa = M[$] = N(q[0] + Y * o, q[1] + Z * o, q[2] + _ * o, A < 4 ? 0 : A < 8 ? 1 : 2, S[W], S[X]);
U.push(aa); V[0] += aa[0]; V[1] += aa[1]; V[2] += aa[2];
}
for (A = 0; A < 3; A++) V[A] /= U.length;
for (var ba = 0; ba < 24; ba++) { var ca = [0, 0, 0]; U.forEach(function (ga) { var ha = ga[3], ia = ha[0] * (ga[0] - V[0]) + ha[1] * (ga[1] - V[1]) + ha[2] * (ga[2] - V[2]); ca[0] += ha[0] * ia; ca[1] += ha[1] * ia; ca[2] += ha[2] * ia; }); for (A = 0; A < 3; A++) V[A] += ca[A] * 1.6 / U.length; }
var da = [q[0] + x * o, q[1] + y * o, q[2] + z * o]; for (A = 0; A < 3; A++) V[A] = Math.max(da[A], Math.min(da[A] + o, V[A]));
O[F(x, y, z)] = P.length / 3; P.push(V[0], V[1], V[2]);
}
function ea(ga, ha, ia, ja, ka) { if (ga < 0 || ha < 0 || ia < 0 || ja < 0) return; if (ka) Q.push(ga, ia, ha, ga, ja, ia); else Q.push(ga, ha, ia, ga, ia, ja); }
for (z = 1; z + 1 < u; z++) for (y = 1; y + 1 < t; y++) for (x = 1; x + 1 < s; x++) {
var fa = B[F(x, y, z)] < 0;
if (fa !== (B[F(x + 1, y, z)] < 0)) ea(O[F(x, y - 1, z - 1)], O[F(x, y, z - 1)], O[F(x, y, z)], O[F(x, y - 1, z)], !fa);
if (fa !== (B[F(x, y + 1, z)] < 0)) ea(O[F(x - 1, y, z - 1)], O[F(x - 1, y, z)], O[F(x, y, z)], O[F(x, y, z - 1)], !fa);
if (fa !== (B[F(x, y, z + 1)] < 0)) ea(O[F(x - 1, y - 1, z)], O[F(x, y - 1, z)], O[F(x, y, z)], O[F(x - 1, y, z)], !fa);
}
return { v: P, f: Q, grad: G };
}
function i(n, o) {
return function (p, q, r, s) {
var t = Math.abs(s[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], u = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], v = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]), w, x = 0, y = 0.64, z = 0.768;
u = [u[0] / v, u[1] / v, u[2] / v]; var A = [s[1] * u[2] - s[2] * u[1], s[2] * u[0] - s[0] * u[2], s[0] * u[1] - s[1] * u[0]];
for (w = 0; w < 5; w++) {
var B = w === 1 ? z : w === 2 ? -z : 0, C = w === 3 ? z : w === 4 ? -z : 0, D = w ? y : 1;
x += Math.max(0, Math.min(1, 1 - n.d(p + o * (s[0] * D + u[0] * B + A[0] * C), q + o * (s[1] * D + u[1] * B + A[1] * C), r + o * (s[2] * D + u[2] * B + A[2] * C)) / (o * D)));
}
return Math.min(1, x / 2.5);
};
}
function j(n, o, p, q, r) {
var s = n.length / 3, t = new Float64Array(s * 10), u = [], v, w, x, y = o.length / 3, z = new Uint8Array(o.length / 3), A = new Int32Array(s), B = [];
for (v = 0; v < s; v++) u.push([]);
function C(ea) { var fa = o[ea] * 3, ga = o[ea + 1] * 3, ha = o[ea + 2] * 3, ia = n[ga] - n[fa], ja = n[ga + 1] - n[fa + 1], ka = n[ga + 2] - n[fa + 2], la = n[ha] - n[fa], ma = n[ha + 1] - n[fa + 1], na = n[ha + 2] - n[fa + 2]; return [ja * na - ka * ma, ka * la - ia * na, ia * ma - ja * la]; }
for (v = 0; v < o.length; v += 3) {
var D = C(v), E = Math.sqrt(D[0] * D[0] + D[1] * D[1] + D[2] * D[2]), F = E / 2; for (w = 0; w < 3; w++) u[o[v + w]].push(v / 3); if (E < 1e-16) continue;
var G = D[0] / E, H = D[1] / E, I = D[2] / E, J = -(G * n[o[v] * 3] + H * n[o[v] * 3 + 1] + I * n[o[v] * 3 + 2]), K = [G * G, G * H, G * I, G * J, H * H, H * I, H * J, I * I, I * J, J * J];
for (w = 0; w < 3; w++) for (x = 0; x < 10; x++) t[o[v + w] * 10 + x] += K[x] * F;
}
function L(ea, fa, ga, ha) { return ea[0] * fa * fa + 2 * ea[1] * fa * ga + 2 * ea[2] * fa * ha + 2 * ea[3] * fa + ea[4] * ga * ga + 2 * ea[5] * ga * ha + 2 * ea[6] * ga + ea[7] * ha * ha + 2 * ea[8] * ha + ea[9]; }
function M(ea, fa) {
var ga = [], ha, ia = n[ea * 3], ja = n[ea * 3 + 1], ka = n[ea * 3 + 2], la = n[fa * 3], ma = n[fa * 3 + 1], na = n[fa * 3 + 2], oa = (ia - la) * (ia - la) + (ja - ma) * (ja - ma) + (ka - na) * (ka - na); for (ha = 0; ha < 10; ha++) ga.push(t[ea * 10 + ha] + t[fa * 10 + ha]);
var pa = [[(ia + la) / 2, (ja + ma) / 2, (ka + na) / 2], [ia, ja, ka], [la, ma, na]], qa = ga[0], ra = ga[1], sa = ga[2], ta = ga[4], ua = ga[5], va = ga[7], wa = qa * (ta * va - ua * ua) - ra * (ra * va - sa * ua) + sa * (ra * ua - sa * ta), xa = qa + ta + va;
if (Math.abs(wa) > 1e-4 * xa * xa * xa) { var ya = -ga[3], za = -ga[6], Aa = -ga[8], Ba = [(ya * (ta * va - ua * ua) - ra * (za * va - ua * Aa) + sa * (za * ua - ta * Aa)) / wa, (qa * (za * va - ua * Aa) - ya * (ra * va - ua * sa) + sa * (ra * Aa - za * sa)) / wa, (qa * (ta * Aa - za * ua) - ra * (ra * Aa - za * sa) + ya * (ra * ua - ta * sa)) / wa]; if (Math.pow(Ba[0] - pa[0][0], 2) + Math.pow(Ba[1] - pa[0][1], 2) + Math.pow(Ba[2] - pa[0][2], 2) < oa) pa.unshift(Ba); }
var Ca = q ? oa * r * (q[ea] - q[fa]) * (q[ea] - q[fa]) : 0, Da = null; pa.forEach(function (Ea) { var Fa = Math.max(0, L(ga, Ea[0], Ea[1], Ea[2])) + oa * xa * 1e-5 + Ca; if (!Da || Fa < Da.c) Da = { c: Fa, p: Ea }; });
Da.a = ea; Da.b = fa; Da.va = A[ea]; Da.vb = A[fa]; return Da;
}
function N(ea) { var fa = B.length; B.push(ea); while (fa) { var ga = (fa - 1) >> 1; if (B[ga].c <= ea.c) break; B[fa] = B[ga]; fa = ga; } B[fa] = ea; }
function O() { var ea = B[0], fa = B.pop(), ga = B.length, ha = 0; if (ga) { for (;;) { var ia = 2 * ha + 1; if (ia >= ga) break; if (ia + 1 < ga && B[ia + 1].c < B[ia].c) ia++; if (B[ia].c >= fa.c) break; B[ha] = B[ia]; ha = ia; } B[ha] = fa; } return ea; }
var P = new Int32Array(s), Q = 0;
function R(ea) { return !z[ea]; }
function S(ea) { var fa = [], ga = u[ea], ha, ia, ja; Q++; for (ha = 0; ha < ga.length; ha++) for (ia = 0; ia < 3; ia++) { ja = o[ga[ha] * 3 + ia]; if (ja !== ea && P[ja] !== Q) { P[ja] = Q; fa.push(ja); } } return fa; }
function T(ea, fa, ga) {
var ha = u[ea], ia, ja = n[ea * 3], ka = n[ea * 3 + 1], la = n[ea * 3 + 2];
for (ia = 0; ia < ha.length; ia++) {
var ma = ha[ia] * 3, na = o[ma] === ea ? o[ma + 1] : o[ma + 1] === ea ? o[ma + 2] : o[ma], oa = o[ma] === ea ? o[ma + 2] : o[ma + 1] === ea ? o[ma] : o[ma + 1]; if (na === fa || oa === fa) continue;
var pa = n[na * 3], qa = n[na * 3 + 1], ra = n[na * 3 + 2], sa = n[oa * 3] - pa, ta = n[oa * 3 + 1] - qa, ua = n[oa * 3 + 2] - ra, va = ja - pa, wa = ka - qa, xa = la - ra, ya = ga[0] - pa, za = ga[1] - qa, Aa = ga[2] - ra;
var Ba = ta * xa - ua * wa, Ca = ua * va - sa * xa, Da = sa * wa - ta * va, Ea = ta * Aa - ua * za, Fa = ua * ya - sa * Aa, Ga = sa * za - ta * ya, Ha = Math.sqrt(Ea * Ea + Fa * Fa + Ga * Ga);
if (Ha < 1e-13 || Ba * Ea + Ca * Fa + Da * Ga < 0.35 * Ha * Math.sqrt(Ba * Ba + Ca * Ca + Da * Da)) return true;
}
return false;
}
for (v = 0; v < o.length; v += 3) for (w = 0; w < 3; w++) { var U = o[v + w], V = o[v + (w + 1) % 3]; if (U < V) N(M(U, V)); }
while (y > p && B.length) {
var W = O(); if (W.va !== A[W.a] || W.vb !== A[W.b]) continue;
var X = S(W.a), Y = S(W.b), Z = Q, _ = 0; for (w = 0; w < X.length; w++) if (P[X[w]] === Z) _++; if (_ !== 2) continue;
if (T(W.a, W.b, W.p) || T(W.b, W.a, W.p)) continue;
if (q) q[W.a] = (q[W.a] + q[W.b]) / 2; for (x = 0; x < 3; x++) n[W.a * 3 + x] = W.p[x]; for (x = 0; x < 10; x++) t[W.a * 10 + x] += t[W.b * 10 + x];
u[W.b].forEach(function (ea) { var fa = ea * 3, ga = o[fa] === W.a || o[fa + 1] === W.a || o[fa + 2] === W.a; if (ga) { z[ea] = 1; y--; } else { for (var ha = 0; ha < 3; ha++) if (o[fa + ha] === W.b) o[fa + ha] = W.a; u[W.a].push(ea); } });
X = S(W.a); u[W.b] = []; X.push(W.a); for (w = 0; w < X.length; w++) u[X[w]] = u[X[w]].filter(R); X = S(W.a);
A[W.a]++; A[W.b]++; for (w = 0; w < X.length; w++) N(M(W.a, X[w]));
}
var $ = {}, aa = [], ba = [], ca = []; for (v = 0; v < o.length; v++) { if (z[(v / 3) | 0]) continue; var da = o[v]; if ($[da] == null) { $[da] = aa.length / 3; aa.push(n[da * 3], n[da * 3 + 1], n[da * 3 + 2]); if (q) ca.push(q[da]); } ba.push($[da]); }
return { v: aa, f: ba, K: q ? ca : null };
}
function k(n, o, p) {
var q = g(n.partes, o, p), r = q.caixa, s = Math.max(r[3] - r[0], r[4] - r[1], r[5] - r[2]), t = c(n.passo, 0) || s / 44, u = c(n.triangulos, 4000), v = Math.cos(c(n.quina, 32) * Math.PI / 180);
var w = h(q, t), x = { v: w.v, f: w.f }; if (!w.f.length) b("peça fundida vazia");
var y = c(n.fresta, 0.7), z = y > 0 ? i(q, c(n.alcance, 0) || 2 * t) : null, A = Math.pow(0.12 * t, 2), B; if (z) { x.K = []; for (B = 0; B < w.v.length; B += 3) x.K.push(z(w.v[B], w.v[B + 1], w.v[B + 2], w.grad(w.v[B], w.v[B + 1], w.v[B + 2]))); }
return [1, 0.4, 0.14].map(function (C) {
if (x.f.length / 3 > u * C) x = j(x.v, x.f, Math.round(u * C), x.K, A); var D, E = x.v.slice();
for (D = 0; D < E.length; D += 3) { var F = E[D], G = E[D + 1], H = E[D + 2], I = w.grad(F, G, H), J = q.d(F, G, H); if (Math.abs(J) < t * 0.4) { E[D] = F - I[0] * J; E[D + 1] = G - I[1] * J; E[D + 2] = H - I[2] * J; } }
var K = l({ v: E, f: x.f }, w.grad, v, t); if (z) { K.luz = []; for (D = 0; D < K.v.length; D += 3) K.luz.push(Math.round(-y * z(K.v[D], K.v[D + 1], K.v[D + 2], [K.n[D], K.n[D + 1], K.n[D + 2]]) * 1000) / 1000); } return K;
});
}
function l(n, o, p, q) {
var r = n.v, s = n.f, t = { v: [], f: new Array(s.length), n: [] }, u = {}, v, w, x, y;
for (v = 0; v < s.length; v += 3) {
var z = [0, 0, 0]; for (w = 0; w < 3; w++) for (x = 0; x < 3; x++) z[x] += r[s[v + w] * 3 + x] / 3;
for (w = 0; w < 3; w++) {
var A = s[v + w], B = Math.sqrt(Math.pow(z[0] - r[A * 3], 2) + Math.pow(z[1] - r[A * 3 + 1], 2) + Math.pow(z[2] - r[A * 3 + 2], 2)), C = Math.min(0.14, 0.4 * q / (B || 1)), D = [0, 1, 2].map(function (I) { return r[A * 3 + I] * (1 - C) + z[I] * C; }) , E = o(D[0], D[1], D[2]), F = u[A] = u[A] || [], G = null;
for (y = 0; y < F.length; y++) { var H = Math.sqrt(F[y].n[0] * F[y].n[0] + F[y].n[1] * F[y].n[1] + F[y].n[2] * F[y].n[2]); if ((F[y].n[0] * E[0] + F[y].n[1] * E[1] + F[y].n[2] * E[2]) / (H || 1) > p) { G = F[y]; break; } }
if (!G) { G = { n: [0, 0, 0], id: t.v.length / 3 }; F.push(G); t.v.push(r[A * 3], r[A * 3 + 1], r[A * 3 + 2]); t.n.push(0, 0, 0); }
for (x = 0; x < 3; x++) G.n[x] += E[x]; t.f[v + w] = G.id;
}
}
Object.keys(u).forEach(function (I) { u[I].forEach(function (J) { var K = Math.sqrt(J.n[0] * J.n[0] + J.n[1] * J.n[1] + J.n[2] * J.n[2]) || 1; for (var L = 0; L < 3; L++) t.n[J.id * 3 + L] = Math.round(J.n[L] / K * 1e4) / 1e4; }); });
return t;
}
var m = { VERSAO: 1, TIPOS: Object.keys(e), malhas: k, campo: g, _grade: h, _aliviar: j };
a.FamiliaFundida = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
