/*RA:afc7b3d080fcd835de0ba44e4853bd1a:369acd8ba3c6e3862d76d91c4a4bf29c*/
(function (a) {
"use strict";
var b = 700000, c = 260000, d = {};
function e(z) { return z - Math.floor(z); }
function f(z, A, B) { z = e(z * 0.1031); A = e(A * 0.1031); B = e(B * 0.1031); var C = z * (B + 31.32) + A * (A + 31.32) + B * (z + 31.32); return e((z + A + 2 * C) * (B + C)); }
function g(z, A, B) {
var C = Math.floor(z), D = Math.floor(A), E = Math.floor(B), F = z - C, G = A - D, H = B - E, I, J = 0; F = F * F * (3 - 2 * F); G = G * G * (3 - 2 * G); H = H * H * (3 - 2 * H);
for (I = 0; I < 8; I++) J += f(C + (I & 1), D + (I >> 1 & 1), E + (I >> 2)) * (I & 1 ? F : 1 - F) * (I & 2 ? G : 1 - G) * (I & 4 ? H : 1 - H); return J;
}
function h(z, A, B) { B = Math.max(0, Math.min(1, (B - z) / (A - z))); return B * B * (3 - 2 * B); }
function i(z, A, B) {
var C = h(0.28, 0.72, g(z * 1.1, A * 1.1, B * 1.1) * 0.5 + g(z * 4.7 + 3, A * 4.7 + 3, B * 4.7 + 3) * 0.28 + g(z * 0.31 + 11, A * 0.31 + 11, B * 0.31 + 11) * 0.22), D = h(0.48, 0.78, g(z * 0.57 + 4, A * 0.57 + 4, B * 0.57 + 4) * 0.6 + g(z * 2.3 + 9, A * 2.3 + 9, B * 2.3 + 9) * 0.4);
return [(0.55 + 0.79 * C) * (1 + 0.5 * D), (0.68 + 0.52 * C) * (1 + 0.1 * D), (0.6 + 0.38 * C) * (1 - 0.28 * D)];
}
function j(z) { return z.map(function (A) { return A <= 0.0031308 ? A * 12.92 : 1.055 * Math.pow(A, 1 / 2.4) - 0.055; }); }
var k = 1.7, l = 1;
function m(z, A) { var B = 0.2126 * z[0] + 0.7152 * z[1] + 0.0722 * z[2]; return z.map(function (C, D) { return Math.min(0.9, [1.13, 1, 0.84][D] * Math.max(0, B + (C - B) * l) * (1 + ((A || k) - 1) / (1 + 5 * B))); }); }
function n(z) { var A = [z[0] * 12.5, z[1] * 10.5, z[2] * 3], B = Math.max(A[0], A[1], A[2]); return B > 1.6 ? A.map(function (C) { return C * 1.6 / B; }) : A; }
function o(z) { return [z[0] * 2.7, z[1] * 1.8, z[2] * 0.6]; }
function p(z, A, B, C, D) {
if (!C) A = m(A, D);
return { id: "planta", nome: z, cor: A, corSrgb: j(A), rugosidade: B, metalicidade: 0, ior: 1.45, transmissao: 0, espessura: 0, espessuraVolume: 0, clearcoat: 0, clearcoatRugosidade: 0, sheen: 0, sheenRugosidade: 0.5, relevo: 0, vertice: true, textura: C || null };
}
function q(z, A) {
if (d[z] !== undefined) return d[z]; var B = a.PlantaMat && a.PlantaMat.casca(z), C, D, E, F; if (!B || !A) return null;
C = A.createElement("canvas"); C.width = B.larg; C.height = B.alto; D = C.getContext("2d"); E = D.createImageData(B.larg, B.alto);
for (F = 0; F < B.alto; F++) E.data.set(B.cor.subarray((B.alto - 1 - F) * B.larg * 4, (B.alto - F) * B.larg * 4), F * B.larg * 4);
D.putImageData(E, 0, 0); return (d[z] = { tipo: "imagem", imagem: C, repeat: [1 / B.passo[0], 1 / B.passo[1]], offset: [0, 0] });
}
function r(z, A, B) { z[0] += (z[0] * A[0] - z[0]) * B; z[1] += (z[1] * A[1] - z[1]) * B; z[2] += (z[2] * A[2] - z[2]) * B; }
function s(z, A) {
var B = z.attributes, C = B.hidEsc, D = B.hidVento, E = B.position.count, F = new Float32Array(E * 3), G, H = A.papel === "folha" || !A.papel; if (!C || !D) return null;
for (G = 0; G < E; G++) { var I = [1, 1, 1], J = C.getX(G), K = D.getY(G), L = 1 - 0.15 * J;
if (A.papel !== "casca") L *= 0.86 + 0.28 * e(K * 7.31);
if (H) { if (A.novas && e(K * 2.91 + 0.37) >= 1 - A.novas) r(I, A.nova || [1, 1, 1], 1 - h(0.12, 0.34, J)); if (A.dentro) r(I, A.dentro, h(0.1, 0.6, J) * 0.4); }
F[G * 3] = I[0] * L; F[G * 3 + 1] = I[1] * L; F[G * 3 + 2] = I[2] * L; }
return F;
}
function t(z, A, B) {
var C = z.userData, D = C.plantaDado, E = B || z.geometry, F = C.plantaMat; if (!D || !F || C.plantaFora || !E.attributes.hidEsc) return null;
var G = s(E, D), H = D.papel === "casca", I = [F.color.r, F.color.g, F.color.b]; if (!G) return null;
var J = p((H ? "Casca: " : "Planta: ") + (C.planta.especie || "") + (H ? "" : " (" + (C.planta.parte || "folha") + ")"), I, H ? 0.93 : Math.max(0.58, D.rug == null ? 0.6 : D.rug), H ? q(D.casca, A) : null, 2.1);
return { chave: "planta|" + [D.papel, C.planta.especie, C.planta.parte, j(I).map(function (K) { return Math.round(K * 255); }).join(",")].join("|"), params: J, geo: { attributes: { position: E.attributes.position, normal: H ? E.attributes.normal : u(E), uv: E.attributes.uv, color: v(G) }, index: E.index } };
}
function u(z) {
var A = z.attributes.position, B = z.index, C = new Float32Array(A.count * 3), D, E, F, G = B ? B.count : A.count; function H(X) { return B ? B.getX(X) : X; }
for (D = 0; D + 2 < G; D += 3) { var I = H(D), J = H(D + 1), K = H(D + 2), L = A.getX(I), M = A.getY(I), N = A.getZ(I), O = A.getX(J) - L, P = A.getY(J) - M, Q = A.getZ(J) - N, R = A.getX(K) - L, S = A.getY(K) - M, T = A.getZ(K) - N, U = P * T - Q * S, V = Q * R - O * T, W = O * S - P * R; F = [I, J, K]; for (E = 0; E < 3; E++) { C[F[E] * 3] += U; C[F[E] * 3 + 1] += V; C[F[E] * 3 + 2] += W; } }
return v(C);
}
function v(z) { return { count: z.length / 3, getX: function (A) { return z[A * 3]; }, getY: function (A) { return z[A * 3 + 1]; }, getZ: function (A) { return z[A * 3 + 2]; } }; }
function w(z) { return { count: z.length, getX: function (A) { return z[A]; } }; }
function x(z, A, B, C, D, E, F) {
var G = z.masc.tex.image, H = G.width, I = G.height, J = G.data, K = z.masc.caixa, L = [], M = F == null ? b : F, N;
function O(S, T) { var U = Math.floor((S - K[0]) / K[2] * H), V = Math.floor((T - K[1]) / K[3] * I); if (U < 0 || V < 0 || U >= H || V >= I) return null; var W = (V * H + U) * 4; return E(J[W]) > 0.5 ? E(J[W + 1]) : null; }
N = A.map(function (S) { var T = D[0] * S[0] + D[4] * S[1] + D[8] * S[2] + D[12] - C[0], U = D[1] * S[0] + D[5] * S[1] + D[9] * S[2] + D[13] - C[1], V = D[2] * S[0] + D[6] * S[1] + D[10] * S[2] + D[14] - C[2]; return { t: S, d: Math.sqrt(T * T + U * U + V * V) }; }).sort(function (S, T) { return S.d - T.d; });
var P = B.reduce(function (S, T) { return S + T.malha.f.length / 3; }, 0), Q = Math.max(1, Math.min(N.length, Math.floor(1.5 * M / Math.max(1, P)))); N = N.slice(0, Q);
var R = N.length ? N[N.length - 1].d : 0;
B.forEach(function (S) {
var T = S.malha, U = T.v.length / 3, V = [], W = [], X = [], Y = [], Z = S.mat.verde != null;
N.forEach(function (_) {
var $ = _.t, aa = Math.cos($[3]), ba = Math.sin($[3]), ca = new Int32Array(U), da, ea, fa; for (da = 0; da < U; da++) ca[da] = -2;
function ga(ja) {
if (ca[ja] !== -2) return ca[ja]; var ka = T.v[ja * 3], la = T.v[ja * 3 + 2], ma = ka * aa + la * ba + $[0], na = -ka * ba + la * aa + $[2], oa = O(ma, na); if (oa == null) return (ca[ja] = -1);
var pa = i(ma + D[12], oa + D[13], na + D[14]), qa = (1 - 0.6 * (T.esc ? T.esc[ja] : 0)) * (Z ? 1 : 0.84 + 0.32 * e((T.ve ? T.ve[ja * 3 + 1] : 0) * 5.3)); V.push(ma, T.v[ja * 3 + 1] + oa, na); W.push(T.n[ja * 3] * aa + T.n[ja * 3 + 2] * ba, T.n[ja * 3 + 1], -T.n[ja * 3] * ba + T.n[ja * 3 + 2] * aa); var ra = S.tons ? [S.tons[ja * 3], S.tons[ja * 3 + 1], S.tons[ja * 3 + 2]] : [1, 1, 1]; X.push(pa[0] * qa * ra[0], pa[1] * qa * ra[1], pa[2] * qa * ra[2]);
return (ca[ja] = V.length / 3 - 1);
}
var ha = _.d < R * 0.35 ? 1 : Math.max(0.04, 1 - (_.d / R - 0.35) / 0.65), ia = Math.floor(T.f.length / 3 * ha) * 3;
for (ea = 0; ea < ia; ea += 3) { fa = [ga(T.f[ea]), ga(T.f[ea + 1]), ga(T.f[ea + 2])]; if (fa[0] >= 0 && fa[1] >= 0 && fa[2] >= 0) Y.push(fa[0], fa[1], fa[2]); }
});
if (Y.length) L.push({ papel: S.papel, mat: S.mat, geo: { attributes: { position: v(V), normal: v(W), color: v(X) }, index: w(Y) }, tri: Y.length / 3 });
});
return L;
}
var y = { folhaNoRender: o, copaNoRender: n, VERSAO: 1, TETO_GRAMA: b, TETO_PLANTA: c, planta: t, gramado: x, mancha: i, parametros: p, cores: s };
a.PlantaRender = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
