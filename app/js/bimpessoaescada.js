/*RA:5b1878d7e80f4cab53ae0b3163d8b446:ee9cdc51a524b70c5901583786bd41ae*/
(function (a) {
"use strict";
var b = 0.04;
function c(j, k) { return Math.sqrt(j * j + k * k); }
function d(j, k, l) {
var m = {}, n, o, p = j.length, q = {}, r = []; if (l - k < 0.6 || l - k > 8) return null;
for (n = 0; n < p; n += 9) {
var s = j[n], t = j[n + 1], u = j[n + 2], v = j[n + 3], w = j[n + 4], x = j[n + 5], y = j[n + 6], z = j[n + 7], A = j[n + 8];
if (Math.max(t, w, z) - Math.min(t, w, z) > 0.012) continue; var B = (t + w + z) / 3; if (B < k + 0.04 || B > l + 0.03) continue;
var C = (x - A) * (s - y) + (y - v) * (u - A); if (Math.abs(C) < 1e-7) continue;
for (var D = Math.ceil(Math.min(s, v, y) / b), E = Math.max(s, v, y) / b; D <= E; D++) for (var F = Math.ceil(Math.min(u, x, A) / b), G = Math.max(u, x, A) / b; F <= G; F++) {
var H = D * b, I = F * b, J = ((x - A) * (H - y) + (y - v) * (I - A)) / C, K = ((A - u) * (H - y) + (s - y) * (I - A)) / C; if (J < -1e-6 || K < -1e-6 || J + K > 1 + 1e-6) continue; o = D + "," + F; if (m[o] === undefined || B > m[o]) m[o] = B;
}
}
Object.keys(m).forEach(function (L) { var M = Math.round(m[L] / 0.02), N = L.split(","); (q[M] = q[M] || []).push([N[0] * b, N[1] * b, m[L]]); });
Object.keys(q).map(Number).sort(function (L, M) { return L - M; }).forEach(function (L) { var M = r[r.length - 1]; if (M && L - M.q <= 1) { M.c = M.c.concat(q[L]); M.q = L; } else r.push({ q: L, c: q[L] }); });
r = r.filter(function (L) { return L.c.length * b * b > 0.07; }).map(function (L) { var M = 0, N = 0, O = 0; L.c.forEach(function (Q) { M += Q[0]; N += Q[1]; O += Q[2]; }); var P = L.c.length; return { x: M / P, z: N / P, y: O / P, area: P * b * b, c: L.c }; });
if (r.length < 3 || r[0].y - k > 0.26 || l - r[r.length - 1].y > 0.26) return null; for (n = 1; n < r.length; n++) if (r[n].y - r[n - 1].y > 0.26) return null;
return r;
}
function e(j, k, l) { for (var m = 0; m < j.c.length; m++) if (Math.abs(j.c[m][0] - k) < b * 0.75 && Math.abs(j.c[m][1] - l) < b * 0.75) return true; return false; }
function f(j, k, l) {
var m = j.map(function (K) { return K.area; }).sort(function (K, L) { return K - L; }), n = m[Math.floor(m.length / 2)], o = [], p, q = j.length, r = 0;
function s(K) { return j[K].area > 1.9 * n; } function t(K, L) { var M = L.x - K.x, N = L.z - K.z, O = c(M, N) || 1; return [M / O, N / O, O]; }
var u = []; for (p = 1; p < q; p++) if (!s(p) && !s(p - 1)) u.push(t(j[p - 1], j[p])[2]); u.sort(function (K, L) { return K - L; }); r = u.length ? u[Math.floor(u.length / 2)] : 0.28;
function v(K) { if (K + 1 < q && !s(K + 1)) return t(j[K], j[K + 1]); if (K > 0 && !s(K - 1)) return t(j[K - 1], j[K]); return K + 1 < q ? t(j[K], j[K + 1]) : t(j[K - 1], j[K]); }
for (p = 0; p < q; p++) {
if (!s(p)) { o.push({ x: j[p].x, z: j[p].z, y: j[p].y }); continue; }
var w = p > 0 ? v(p - 1) : null, x = p + 1 < q ? v(p + 1) : null, y = w ? [j[p - 1].x + w[0] * (r + 0.12), j[p - 1].z + w[1] * (r + 0.12)] : [j[p].x, j[p].z], z = x ? [j[p + 1].x - x[0] * (r + 0.12), j[p + 1].z - x[1] * (r + 0.12)] : [j[p].x, j[p].z]; if (!e(j[p], y[0], y[1])) y = [j[p].x, j[p].z]; if (!e(j[p], z[0], z[1])) z = [j[p].x, j[p].z];
var A = c(z[0] - y[0], z[1] - y[1]), B = Math.max(1, Math.round(A / 0.42)); o.push({ x: y[0], z: y[1], y: j[p].y, pat: 1 }); var C = w && x ? Math.min(0.28, A * 0.3) : 0;
for (var D = 1; D <= B && A > 0.25; D++) { var E = D / B, F = Math.sin(Math.PI * E) * C; o.push({ x: y[0] + (z[0] - y[0]) * E + (w ? w[0] * F : 0), z: y[1] + (z[1] - y[1]) * E + (w ? w[1] * F : 0), y: j[p].y, pat: 1 }); }
}
var G = v(0), H = v(q - 1), I = j[q - 1], J = Math.abs(I.y - l) < 0.035;
o.push({ x: I.x + H[0] * (r + (J ? 0.15 : 0.1)), z: I.z + H[1] * (r + (J ? 0.15 : 0.1)), y: l });
return { pontos: o, de: [j[0].x - G[0] * (r + 0.2), j[0].z - G[1] * (r + 0.2)], ate: [o[o.length - 1].x + H[0] * 0.3, o[o.length - 1].z + H[1] * 0.3], rumo: Math.atan2(G[0], G[1]) * 180 / Math.PI, y0: k, y1: l, passo: r };
}
function g(j, k, l) { var m = d(j, k, l); return m ? f(m, k, l) : null; }
function h(j, k, l) {
var m = j.length, n = k.length, o = { "1": [], "-1": [] }, p, q, r;
for (p = 0; p < n; p++) {
var s = k[p], t = k[Math.max(0, p - 1)], u = p + 1 < n ? k[p + 1] : { x: l[0], z: l[1] }, v = u.x - t.x, w = u.z - t.z, x = c(v, w); if (x < 0.05) continue; v /= x; w /= x; var y = w, z = -v, A = { "1": [], "-1": [] }, B = {};
for (q = 0; q < m; q += 9) { var C = [], D = [0, 3, 6].map(function (M) { return (j[q + M] - s.x) * v + (j[q + M + 2] - s.z) * w; }); if ((D[0] > 0 && D[1] > 0 && D[2] > 0) || (D[0] < 0 && D[1] < 0 && D[2] < 0)) continue;
for (r = 0; r < 3; r++) { var E = (r + 1) % 3; if ((D[r] > 0) === (D[E] > 0)) continue; var F = D[r] / (D[r] - D[E]), G = q + r * 3, H = q + E * 3; C.push([(j[G] + (j[H] - j[G]) * F - s.x) * y + (j[G + 2] + (j[H + 2] - j[G + 2]) * F - s.z) * z, j[G + 1] + (j[H + 1] - j[G + 1]) * F - s.y]); }
C.forEach(function (M) { var N = M[0] > 0 ? 1 : -1, O = Math.abs(M[0]); if (O < 0.2 || O > 0.72 || M[1] < 0.6) return; A[N].push(M); });
if (C.length === 2 && Math.max(C[0][1], C[1][1]) > 1.17 && Math.min(C[0][1], C[1][1]) < 2) { var I = (C[0][0] + C[1][0]) / 2, J = I > 0 ? 1 : -1; if (Math.abs(I) > 0.2) B[J] = Math.min(B[J] || 9, Math.abs(I)); } }
[1, -1].forEach(function (M) {
var N = A[M].filter(function (S) { return S[1] >= 0.72 && S[1] <= 1.15; }), O = -9; N.forEach(function (S) { O = Math.max(O, S[1]); }); if (O < 0) return; var P = 9, Q = -9; N.forEach(function (S) { if (S[1] > O - 0.025) { P = Math.min(P, S[0]); Q = Math.max(Q, S[0]); } });
var R = (P + Q) / 2; if (Q - P > 0.13 || (B[M] && B[M] < Math.abs(R) + 0.04)) return; o[M].push({ i: p, x: s.x + y * R, y: s.y + O, z: s.z + z * R, d: Math.abs(R) });
});
}
var K = [], L = []; [1, -1].forEach(function (M) { var N = o[M], O = [], P; function Q() { if (O.length >= 4) K.push({ lado: M, pts: O }); O = []; } for (P = 0; P < N.length; P++) { var R = O[O.length - 1]; if (R && (N[P].i !== R.i + 1 || c(N[P].x - R.x, N[P].z - R.z) > 0.75 || Math.abs(N[P].y - R.y) > 0.3)) Q(); O.push(N[P]); } Q(); });
K.sort(function (M, N) { return N.pts.length - M.pts.length || M.pts[0].d - N.pts[0].d; }).forEach(function (M) { if (L.every(function (N) { return M.pts[0].i > N.pts[N.pts.length - 1].i || M.pts[M.pts.length - 1].i < N.pts[0].i; })) L.push(M); }); return L.sort(function (M, N) { return M.pts[0].i - N.pts[0].i; });
}
var i = { le: d, pisadas: f, acha: g, corrimao: h }; a.BimPessoaEscada = i; if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
