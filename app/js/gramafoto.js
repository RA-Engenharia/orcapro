/*RA:d2a6c71b61bca00266aebd1dfedf47ee:8e164db672fb6372be8d49a2dd6c9dd5*/
(function (a) {
"use strict";
var b = 6.283185307;
var c = {
"grama-esmeralda": { pasta: "grama-fina", comp: [0.032, 0.055], larg: 0.0036, porM2: 5200, folhas: 4, abre: [0.1, 0.75], curva: 0.75, cor: [0.042, 0.088, 0.06], tras: [0.75, 0.85, 0.2], chao: { foto: "grama", lado: 0.3, cor: [0.44, 0.5, 0.42] } },
"grama-sao-carlos": { pasta: "grama-larga", comp: [0.05, 0.095], larg: 0.0115, porM2: 1500, folhas: 4, abre: [0.35, 1.15], curva: 0.95, cor: [0.038, 0.1, 0.05], tras: [0.7, 0.85, 0.16], chao: { foto: "sao-carlos", lado: 0.55, cor: [0.3, 0.42, 0.19] } },
"grama-bermuda": { pasta: "grama-fina", comp: [0.018, 0.034], larg: 0.0021, porM2: 9000, folhas: 4, abre: [0.2, 0.95], curva: 0.5, cor: [0.037, 0.086, 0.07], tras: [0.7, 0.8, 0.22], chao: { foto: "grama", lado: 0.22, cor: [0.38, 0.5, 0.5] } },
"grama-batatais": { pasta: "grama-fina", comp: [0.07, 0.15], larg: 0.0058, porM2: 1500, folhas: 5, abre: [0.15, 1.0], curva: 1.05, cor: [0.056, 0.092, 0.065], tras: [0.85, 0.9, 0.24], chao: { foto: "batatais", lado: 0.7, cor: [0.28, 0.35, 0.1] } },
"grama-amendoim": { pasta: "amendoim", tipo: "trevo", comp: [0.02, 0.031], larg: 0.62, porM2: 1900, cabo: [0.035, 0.1], cor: [0.027, 0.047, 0.1], tras: [0.45, 0.6, 0.1], flores: 70, petala: { pasta: "amendoim-petala", cor: [0.46, 0.6, 0.2], tras: [0.25, 0.2, 0.02], r: 0.0135 }, chao: { foto: "amendoim", lado: 0.5, cor: [0.37, 0.4, 0.22] } },
"trapoeraba-roxa": { pasta: "trapoeraba", tipo: "haste", comp: [0.075, 0.125], larg: 0.27, porM2: 300, cabo: [0.1, 0.2], cor: [0.013, 0.0068, 0.031], brilho: 0.16, tras: [0.6, 0.12, 0.5], corHaste: [0.14, 0.03, 0.1], flores: 22, petala: { pasta: "trapoeraba-petala", cor: [0.55, 0.5, 0.6], tras: [0.3, 0.2, 0.3], r: 0.0115 }, chao: { foto: "trapoeraba", lado: 0.6, cor: [0.15, 0.058, 0.175] } }
};
function d(p) { return !!c[p]; }
function e(p) { p = Math.max(1, p | 0); return function (q, r) { p = (p * 16807) % 2147483647; var s = p / 2147483647; return q == null ? s : q + (r - q) * s; }; }
function f(p) { var q = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]) || 1; return [p[0] / q, p[1] / q, p[2] / q]; }
function g(p, q) { return [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; }
function h() { return { v: [], n: [], uv: [], f: [], esc: [], ve: [] }; }
var i = {
"grama-fina": [[0, 0.8], [0.3, 1], [0.65, 0.8], [0.88, 0.42], [1, 0.03]], "grama-larga": [[0, 0.45], [0.08, 0.8], [0.3, 1], [0.7, 0.88], [0.9, 0.62], [1, 0.05]],
"amendoim": [[0, 0.15], [0.1, 0.5], [0.3, 0.88], [0.55, 1], [0.8, 0.8], [0.93, 0.5], [1, 0.08]], "trapoeraba": [[0, 0.45], [0.12, 0.75], [0.35, 1], [0.6, 0.85], [0.82, 0.45], [1, 0.02]],
"amendoim-petala": [[0, 0.6], [0.25, 0.95], [0.55, 1], [0.8, 0.75], [1, 0.2]], "trapoeraba-petala": [[0, 0.3], [0.2, 0.75], [0.5, 1], [0.75, 0.9], [0.92, 0.5], [1, 0.15]]
};
function j(p, q) { var r = i[p], s; for (s = 1; s < r.length - 1 && r[s][0] < q; s++); var t = r[s - 1], u = r[s], v = Math.max(0, Math.min(1, (q - t[0]) / (u[0] - t[0]))); return t[1] + (u[1] - t[1]) * v; }
function k(p, q, r, s, t, u, v, w) {
var x = w.filas, y = Math.cos(r), z = Math.sin(r), A = [-z, 0, y], B = [q[0], q[1], q[2]], C, D = p.v.length / 3, E = 0, F = w.dobra && w.meio, G = 1, H, I, J, K, L, M = 0;
for (C = 0; C <= x; C++) {
H = C / x; I = s + t * H; if (C) { I = s + t * (H - 0.5 / x); var N = u / x, O = Math.cos(I) * N, P = 1; if (w.teto && B[1] + O > w.teto) { P = Math.max(0.05, (w.teto - B[1]) / O); G = 0; } B = [B[0] + Math.sin(I) * N * P * y, B[1] + O * P, B[2] + Math.sin(I) * N * P * z]; M += P / x; if (B[1] < 0.002) B[1] = 0.002; }
J = [Math.sin(I) * y, Math.cos(I), Math.sin(I) * z]; K = g(A, J); if (K[1] < 0) K = [-K[0], -K[1], -K[2]]; var Q = (w.torce || 0) * M, R = [A[0] * Math.cos(Q) + K[0] * Math.sin(Q), A[1] * Math.cos(Q) + K[1] * Math.sin(Q), A[2] * Math.cos(Q) + K[2] * Math.sin(Q)]; K = f(g(J, R)); if (K[1] < 0) K = [-K[0], -K[1], -K[2]];
L = v * 0.5 * j(w.pasta, M); var S = 0.44 * j(w.pasta, M), T = w.dobra || 0, U;
for (U = F ? -1 : -1; U <= 1; U += F ? 1 : 2) {
var V = Math.abs(U) * L * T; p.v.push(B[0] + R[0] * L * U + K[0] * V, B[1] + R[1] * L * U + K[1] * V, B[2] + R[2] * L * U + K[2] * V);
var W = f([K[0] - R[0] * U * (0.25 + T * 0.5), K[1] - R[1] * U * (0.25 + T * 0.5) + (w.macia || 0), K[2] - R[2] * U * (0.25 + T * 0.5)]); p.n.push(W[0], W[1], W[2]);
p.uv.push((w.desenho + 0.5 + U * S) / 8, 0.015 + 0.97 * M); p.esc.push(0); p.ve.push((w.vento || 0) * M * M, w.fase, 0.15 * u * M);
}
E++; if (!G) break;
}
var X = F ? 3 : 2, Y; for (C = 0; C < E - 1; C++) for (Y = 0; Y < X - 1; Y++) { var Z = D + C * X + Y; p.f.push(Z, Z + 1, Z + X, Z + 1, Z + X + 1, Z + X); }
return B;
}
function l(p, q, r, s) {
var t = 36, u = new Float32Array(t * t), v = new Float32Array(t * t), w, x, y, z, A, B; function C(G) { return ((Math.floor((G / q + 0.5) * t) % t) + t) % t; }
for (w = 0; w < p.v.length; w += 3) { y = C(p.v[w + 2]) * t + C(p.v[w]); if (p.v[w + 1] > u[y]) u[y] = p.v[w + 1]; }
for (w = 0; w < t; w++) for (x = 0; x < t; x++) { var D = 0; for (y = -1; y <= 1; y++) for (z = -1; z <= 1; z++) D += u[((w + y + t) % t) * t + (x + z + t) % t]; v[w * t + x] = Math.max(D / 9, r * 0.35); }
for (w = 0; w < p.v.length; w += 3) { A = C(p.v[w]); B = C(p.v[w + 2]); var E = v[B * t + A], F = Math.max(0, 1 - p.v[w + 1] / E); p.esc[w / 3] = Math.min(0.93, s * Math.pow(F, 1.15)); }
}
function m(p, q) {
var r = c[p]; if (!r) return null; q = q || {}; var s = q.lado || 0.5, t = q.nivel || 0, u = e(q.semente || 3), v = h(), w = h(), x = q.base || 0.04, y = q.altura || x, z = r.tipo ? y / x : Math.pow(y / x, 0.85), A = q.palha || 0, B, C;
var D = Math.round(r.porM2 * s * s * (r.tipo ? [1, 0.6, 0.3] : [1, 0.3, 0.12])[t]), E = [1, r.tipo ? 1.3 : 1.9, 3][t], F = [r.larg < 0.003 ? 2 : 3, 2, 1][t];
for (B = 0; B < D; B++) {
var G = u(-s / 2, s / 2), H = u(-s / 2, s / 2), I = u(0, b), J = u(), K;
if (r.tipo === "trevo") {
var L = u(r.cabo[0], r.cabo[1]) * z, M = u(0.05, 0.6), N = k(v, [G, 0, H], I, M, 0.25, L, 0.0016 * E, { pasta: "grama-fina", desenho: 4, filas: t ? 1 : 2, fase: J, vento: 0.03 });
var O = u() * 8 | 0, P = u(0.85, 1.1), Q = u(-0.12, 0.3), R = u(r.comp[0], r.comp[1]) * z * (t ? 1.15 : 1);
for (C = 0; C < 4; C++) { var S = I + [-0.5, 0.5, 2.3, 3.98][C] + u(-0.12, 0.12); k(v, N, S, 1.35 + Q * Math.cos(S - I) + u(-0.12, 0.12), 0.3, R * P, R * P * r.larg, { pasta: "amendoim", desenho: (O + C) % 8, filas: [4, 3, 2][t], meio: !t, dobra: 0.16, fase: J, vento: 0.03, macia: 0.25 }); }
continue;
}
if (r.tipo === "haste") {
var T = u(r.cabo[0], r.cabo[1]) * z, U = u(0.1, 0.95), V = [6, 5, 3][t], W = [G, 0, H], X = Math.cos(I), Y = Math.sin(I);
k(v, W, I, U, 0.2, T, 0.006 * E, { pasta: "grama-fina", desenho: 7, filas: 2, fase: J, vento: 0.04 }); k(v, W, I + 1.57, 0.001, 0, T * Math.cos(U + 0.1), 0.001, { pasta: "grama-fina", desenho: 7, filas: 1, fase: J });
for (C = 0; C < V; C++) { var Z = (C + 1) / V, _ = U + 0.1 * Z, $ = T * Z, aa = u(r.comp[0], r.comp[1]) * z * (C === V - 1 ? 0.62 : 1), ba = C === V - 1 ? 0.25 : u(0.55, 1.05) - 0.25 * Z; k(v, [G + Math.sin(_) * $ * X, Math.cos(_) * $, H + Math.sin(_) * $ * Y], I + 1.57 + (C % 2) * Math.PI + u(-0.35, 0.35), ba, 0.62, aa, aa * r.larg * (t ? 1.15 : 1), { pasta: "trapoeraba", desenho: u() * 8 | 0, filas: [6, 3, 2][t], meio: t < 2, dobra: 0.42, fase: u(), vento: 0.04, macia: 0.1 }); }
continue;
}
var ca = r.folhas + (u() < 0.5 ? 0 : -1), da = u(0.75, 1.15);
for (C = 0; C < ca; C++) {
var ea = u() < A, fa = u(r.comp[0], r.comp[1]) * z * da * (C ? 1 : 0.9), ga = I + C * 2.4 + u(-0.5, 0.5), ha = u(r.abre[0], r.abre[1]) * (ea ? 1.3 : 1); K = ea ? (u() < 0.6 ? 6 : 7) : u() < 0.07 + A * 0.5 ? 5 : u() * 5 | 0;
k(v, [G + Math.cos(ga) * 0.001, 0, H + Math.sin(ga) * 0.001], ga, ha, r.curva * u(0.5, 1.25), fa, r.larg * E * u(0.8, 1.15), { pasta: r.pasta, desenho: K, filas: F, teto: y * u(0.88, 1), dobra: 0.22, torce: u(-0.6, 0.6), fase: u(), vento: 0.02, macia: 0.35 });
}
if (t < 1 && u() < 0.35 + A) k(v, [G + u(-0.01, 0.01), u(0.02, 0.2) * y, H], u(0, b), u(1.35, 1.62), 0, r.comp[1] * z * u(0.5, 0.9), r.larg * 0.8, { pasta: r.pasta, desenho: u() < 0.5 ? 6 : 7, filas: 1, fase: u() });
}
var ia = r.petala && q.flor ? Math.round(r.flores * s * s * q.flor) : 0;
for (B = 0; B < ia; B++) {
var ja = u(-s / 2, s / 2), ka = u(-s / 2, s / 2), la = u(0, b), ma = y * u(0.95, 1.18), na = r.petala.r * u(0.85, 1.1), oa = r.tipo === "trevo" ? 1 : 3; k(v, [ja, 0, ka], la, 0.05, 0.1, ma, 0.0013 * E, { pasta: "grama-fina", desenho: 3, filas: 2, fase: 0.5, vento: 0.03 }); var pa = [ja + Math.cos(la) * ma * 0.1, ma * 0.995, ka + Math.sin(la) * ma * 0.1];
if (oa === 1) { k(w, pa, la, 0.15, 0.55, na, na * 1.75, { pasta: "amendoim-petala", desenho: u() * 8 | 0, filas: t ? 2 : 5, meio: 1, dobra: -0.3, fase: u(), macia: 0.2 }); if (!t) for (C = -1; C <= 1; C += 2) k(w, pa, la + Math.PI + C * 0.35, 1.0, 0.5, na * 0.62, na * 0.5, { pasta: "amendoim-petala", desenho: 2, filas: 3, meio: 1, dobra: 0.5, fase: u() }); }
else for (C = 0; C < 3; C++) k(w, pa, la + C * 2.094, 1.05, 0.4, na, na * 1.3, { pasta: "trapoeraba-petala", desenho: u() * 8 | 0, filas: t ? 2 : 4, meio: 1, dobra: 0.15, fase: u(), macia: 0.3 });
}
l(v, s, y, r.tipo ? 0.95 : 1.02); return { folha: v, flor: w.f.length ? w : null };
}
function n(p) { var q = [], r; for (r = 0; r < p.uv.length; r += 2) { var s = Math.floor(p.uv[r] * 8), t = p.uv[r + 1], u = s > 5 ? 1 : s === 5 ? Math.max(0, Math.min(1, (t - 0.6) / 0.3)) : 0; q.push(1 + u * 2.6, 1 + u * 0.75, 1 + u * 1.9); } return q; }
var o = { tons: n, VERSAO: 1, GRAMAS: c, tem: d, ladrilho: m, perfil: j };
a.GramaFoto = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : this);
