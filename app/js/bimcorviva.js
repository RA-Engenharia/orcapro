/*RA:78e7ee5761591fd926a71e1d1444a583:727d0512731a4514dd22b03daabef1b7*/
(function (a) {
"use strict";
var b = 0xfbfbfb;
var c = 0xb7b7b4;
var d = 0xa2a4a3;
var e = {
ceu: { cor: 0xffffff, chao: 0xffffff, forca: 0.30 },
sol: { cor: 0xffffff, forca: 0.70, ultra: 0.82, real: 0.82 },
contra: { cor: 0xf4f4f4, forca: 0.35, ultra: 0.42 },
expo: { normal: 1.15, ultra: 1.2 },
linha: { ceu: 2.07, chao: 1.24, sol: 1.43, contra: 1.09 }
};
var f = {
az: 55, el: 38,
fora: { sol: 2.3, hemi: 0.18, fill: 0.05, env: 0.42, expo: 1.05 },
dentro: { sol: 2.3, hemi: 0.42, fill: 0.16, env: 0.72, expo: 1.16 }
};
var g = 0.25;
function h(C, D) {
var E, F, G, H, I, J;
for (E = 0; E < (C || []).length; E++) {
H = C[E] && C[E].calc; I = H && H.contorno;
if (!I || I.length < 3 || D.y < H.base || D.y > H.base + 3.6) continue;
J = false;
for (G = 0, F = I.length - 1; G < I.length; F = G++) {
if ((I[G].z > D.z) !== (I[F].z > D.z) && D.x < (I[F].x - I[G].x) * (D.z - I[G].z) / (I[F].z - I[G].z) + I[G].x) J = !J;
var K = I[F].x - I[G].x, L = I[F].z - I[G].z, M = Math.max(0, Math.min(1, ((D.x - I[G].x) * K + (D.z - I[G].z) * L) / (K * K + L * L || 1)));
if (Math.pow(D.x - I[G].x - K * M, 2) + Math.pow(D.z - I[G].z - L * M, 2) <= g * g) return true;
}
if (J) return true;
}
return false;
}
var i = { cor: 0xb6b6b6, tam: [24, 18, 24], placas: [
[0xffffff, 16, 1, 16, 0, 8.5, 0, 0.26],
[0xffffff, 1, 10, 12, -11.5, 2, -3, 1.00],
[0xffffff, 1, 10, 12, 11.5, 2, 4, 1.54],
[0xffffff, 12, 10, 1, 3, 2, 11.5, 1.08],
[0xffffff, 12, 10, 1, -3, 2, -11.5, 0.58],
[0xffffff, 16, 1, 16, 0, -8.5, 0, 0.60]
] };
var j = ["topo", "px", "pz", "nx", "nz", "baixo"];
var k = {
lados: [[0.698, 0.070, 0.070, 0.079, 0.070, 0], [0.024, 0, 0.008, 0.322, 0.032, 0.008], [0.024, 0.298, 0.032, 0, 0.008, 0.008],
[0.032, 0.032, 0.353, 0.008, 0, 0.008], [0.032, 0.008, 0, 0.032, 0.361, 0.008], [0, 0.079, 0.070, 0.070, 0.070, 0.698]],
ceu: [0.957, 0.471, 0.471, 0.471, 0.471, 0], chao: [0, 0.471, 0.471, 0.471, 0.471, 0.957],
sol: [0.847, 0.518, 0.345, 0, 0, 0], contra: [0.471, 0, 0, 0.753, 0.565, 0]
};
var l = 4.9;
function m(C) { return -l / (2 * Math.max(256, +C || 2048)); }
function n(C) { return C[5] > 5 ? 0 : C[5] < -5 ? 5 : C[4] < -5 ? 1 : C[4] > 5 ? 2 : C[6] > 0 ? 3 : 4; }
function o(C, D, E) {
D = D || e; E = E || i;
function F(I) { return (I >> 8 & 255) / 255; }
var G = C === "sombra" ? 0 : C === "real" ? D.sol.real : D.sol.forca, H = {};
j.forEach(function (I, J) {
var K = k.ceu[J] * F(D.ceu.cor) * D.ceu.forca + k.chao[J] * F(D.ceu.chao) * D.ceu.forca + k.sol[J] * G + k.contra[J] * F(D.contra.cor) * D.contra.forca;
E.placas.forEach(function (L) { K += k.lados[n(L)][J] * F(L[0]) * L[7]; });
H[I] = K * D.expo.normal;
});
return H;
}
var p = {
LUZ: { ceu: { cor: 0xffffff, chao: 0x3c3c3c, forca: 0.62 }, sol: { cor: 0xffffff, forca: 1.0 }, contra: { cor: 0xf4f4f4, forca: 0.38 } },
SALA: { cor: 0xb6b6b6, tam: [24, 18, 24], placas: [
[0xffffff, 16, 1, 16, 0, 8.5, 0, 2.2], [0xf3f4f6, 1, 10, 12, -11.5, 2, -3, 1.35], [0xfaf7f2, 1, 10, 12, 11.5, 2, 4, 1.35], [0xd2d2d2, 16, 1, 16, 0, -8.5, 0, 0.6]
] }
};
var q = 0.8 - 0.04, r = 0.10, s = 0.04;
function t(C, D) {
var E = C[0] * D, F = C[1] * D, G = C[2] * D, H = Math.min(E, F, G);
var I = H < 0.08 ? H - 6.25 * H * H : s;
E -= I; F -= I; G -= I;
var J = Math.max(E, F, G);
if (J < q) return [E, F, G];
var K = 1 - q, L = 1 - K * K / (J + K - q), M = L / J;
E *= M; F *= M; G *= M;
var N = 1 - 1 / (r * (J - L) + 1);
return [E + (L - E) * N, F + (L - F) * N, G + (L - G) * N];
}
function u(C) { var D = String(C); return D.indexOf(".") < 0 ? D + ".0" : D; }
var v = "vec3 CustomToneMapping( vec3 color ) { return color; }";
var w = "vec3 CustomToneMapping( vec3 color ) {\n" +
"  color *= toneMappingExposure;\n" +
"  float menor = min( color.r, min( color.g, color.b ) );\n" +
"  color -= menor < 0.08 ? menor - 6.25 * menor * menor : " + u(s) + ";\n" +
"  float pico = max( color.r, max( color.g, color.b ) );\n" +
"  if ( pico < " + u(q) + " ) return color;\n" +
"  float d = 1.0 - " + u(q) + ";\n" +
"  float novo = 1.0 - d * d / ( pico + d - " + u(q) + " );\n" +
"  color *= novo / pico;\n" +
"  return mix( color, vec3( novo ), 1.0 - 1.0 / ( " + u(r) + " * ( pico - novo ) + 1.0 ) );\n" +
"}";
function x(C) {
var D = C && C.ShaderChunk, E = D && D.tonemapping_pars_fragment;
if (typeof E !== "string") return C ? C.ACESFilmicToneMapping : null;
if (E.indexOf(w) >= 0) return C.CustomToneMapping;
if (E.indexOf(v) < 0) return C.ACESFilmicToneMapping;
D.tonemapping_pars_fragment = E.replace(v, w);
return C.CustomToneMapping;
}
function y(C, D) { return D === C.NoToneMapping ? "nenhum" : D === C.CustomToneMapping ? "neutro" : "aces"; }
function z(C, D, E) {
var F = new C.Scene(), G = E || i, H = G.tam;
F.add(new C.Mesh(new C.BoxGeometry(H[0], H[1], H[2]), new C.MeshStandardMaterial({ side: C.BackSide, roughness: 1, metalness: 0, color: D(G.cor) })));
G.placas.forEach(function (I) {
var J = new C.Mesh(new C.BoxGeometry(I[1], I[2], I[3]), new C.MeshBasicMaterial());
J.material.color.copy(D(I[0])).multiplyScalar(I[7]); J.position.set(I[4], I[5], I[6]);
F.add(J);
});
return { cena: F, soltar: function () { F.traverse(function (I) { if (I.material && I.material.dispose) I.material.dispose(); if (I.geometry && I.geometry.dispose) I.geometry.dispose(); }); } };
}
function A(C) { return /^(folha (verde|variegada)|flor |tronco palmeira|casca de arvore)/i.test(String(C || "")); }
var B = { REALISTA: f, dentroDe: h, ehFolhagem: A, BRANCO_NEVE: b, CONCRETO: c, CONCRETO_ARMADO: d, LUZ: e, SALA: i, ESTUDIO: p, RESPOSTA: k, luzNaFace: o, FOLGA_SOMBRA: l, viesDaSombra: m, GLSL: w, GANCHO: v, tom: t, instalar: x, nome: y, ambiente: z };
if (!a.BimCorViva) a.BimCorViva = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : globalThis);
