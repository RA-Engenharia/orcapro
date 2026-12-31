/*RA:abd0765336d21c1b3b12d9a5a8d39ff4:cbde34c499f13fcc8e437f9afebac22b*/
(function (a) {
"use strict";
var b = 360, c = 16, d = 4000, e = 128;
function f(x, y, z) { return (x << 16) + (y << 8) + z; }
function g(x, y) {
var z = x.w, A = x.h, B = Math.min(1, y / Math.max(z, A));
var C = Math.max(1, Math.round(z * B)), D = Math.max(1, Math.round(A * B)), E = C * D;
var F = new Array(E), G = new Array(E), H = new Array(E), I = new Array(E);
for (var J = 0; J < D; J++) {
var K = Math.floor(J * A / D), L = Math.max(K + 1, Math.floor((J + 1) * A / D));
for (var M = 0; M < C; M++) {
var N = Math.floor(M * z / C), O = Math.max(N + 1, Math.floor((M + 1) * z / C));
var P = 0, Q = 0, R = 0, S = 0, T = 0;
for (var U = K; U < L; U++) for (var V = N; V < O; V++) {
var W = (U * z + V) * 4, X = x.data[W + 3];
P += X; Q += x.data[W] * X; R += x.data[W + 1] * X; S += x.data[W + 2] * X; T++;
}
var Y = J * C + M;
if (P > 0) { F[Y] = Math.round(Q / P); G[Y] = Math.round(R / P); H[Y] = Math.round(S / P); } else { F[Y] = G[Y] = H[Y] = 0; }
I[Y] = P / T;
}
}
return { w: C, h: D, r: F, g: G, b: H, a: I };
}
function h(x, y) {
var z = {}, A = x.w * x.h, B;
for (B = 0; B < A; B++) {
if (x.a[B] < e) continue;
var C = f(x.r[B], x.g[B], x.b[B]);
z[C] = (z[C] || 0) + 1;
}
var D = Object.keys(z).map(function (P) { P = +P; return { c: [(P >> 16) & 255, (P >> 8) & 255, P & 255], n: z[P] }; });
if (D.length <= y) return D.map(function (P) { return P.c; });
var E = [D];
while (E.length < y) {
var F = -1, G = 0;
E.forEach(function (P, Q) { if (P.length > 1) { var R = 0; P.forEach(function (S) { R += S.n; }); if (R > G) { G = R; F = Q; } } });
if (F < 0) break;
var H = E[F], I = [255, 255, 255], J = [0, 0, 0];
H.forEach(function (P) { for (var Q = 0; Q < 3; Q++) { if (P.c[Q] < I[Q]) I[Q] = P.c[Q]; if (P.c[Q] > J[Q]) J[Q] = P.c[Q]; } });
var K = 0; if (J[1] - I[1] > J[K] - I[K]) K = 1; if (J[2] - I[2] > J[K] - I[K]) K = 2;
H.sort(function (P, Q) { return P.c[K] - Q.c[K]; });
var L = 0; H.forEach(function (P) { L += P.n; });
var M = 0, N = 1; for (var O = 0; O < H.length - 1; O++) { M += H[O].n; N = O + 1; if (M >= L / 2) break; }
E.splice(F, 1, H.slice(0, N), H.slice(N));
}
return E.map(function (P) {
var Q = 0, R = 0, S = 0, T = 0; P.forEach(function (U) { Q += U.n; R += U.c[0] * U.n; S += U.c[1] * U.n; T += U.c[2] * U.n; });
return [Math.round(R / Q), Math.round(S / Q), Math.round(T / Q)];
});
}
function i(x, y) {
var z = x.w * x.h, A = new Array(z), B = {};
for (var C = 0; C < z; C++) {
if (x.a[C] < e) { A[C] = -1; continue; }
var D = f(x.r[C], x.g[C], x.b[C]);
if (B[D] === undefined) {
var E = 0, F = Infinity;
for (var G = 0; G < y.length; G++) { var H = Math.pow(x.r[C] - y[G][0], 2) + Math.pow(x.g[C] - y[G][1], 2) + Math.pow(x.b[C] - y[G][2], 2); if (H < F) { F = H; E = G; } }
B[D] = E;
}
A[C] = B[D];
}
return A;
}
function j(x, y, z, A) {
var B = [], C = {}, D, E;
for (D = 0; D < z; D++) {
var F = {};
E = 0;
while (E < y) {
var G = x[D * y + E];
if (G < 0) { E++; continue; }
var H = E + 1; while (H < y && x[D * y + H] === G) H++;
var I = E + "|" + (H - E) + "|" + G, J = C[I];
if (J && J.y + J.h === D) { J.h++; F[I] = J; }
else { J = { x: E, y: D, w: H - E, h: 1, rgb: f(A[G][0], A[G][1], A[G][2]) }; B.push(J); F[I] = J; }
E = H;
}
C = F;
}
return B;
}
function k(x, y) {
y = y || {};
var z = y.maxLado > 0 ? y.maxLado : b, A = y.maxCores > 0 ? y.maxCores : c, B = y.maxRet > 0 ? y.maxRet : d;
if (!x || !(x.w > 0) || !(x.h > 0) || !x.data || x.data.length < x.w * x.h * 4) return { ok: false, retangulos: [], n: 0, motivo: "Imagem sem pixels." };
var C = z, D, E, F, G, H = 0;
for (;;) {
D = g(x, C); E = h(D, A); F = i(D, E); G = j(F, D.w, D.h, E); H++;
if (G.length <= B) break;
var I = Math.floor(C * 0.75);
if (I < 8 || I >= C) return { ok: false, retangulos: [], n: 0, motivo: "A imagem tem detalhe demais para o DXF (mais de " + B + " retângulos)." };
C = I;
}
if (!G.length) return { ok: false, retangulos: [], n: 0, motivo: "A imagem é toda transparente." };
return { ok: true, w: D.w, h: D.h, retangulos: G, cores: E.length, n: G.length, reducao: D.w / x.w, tentativas: H };
}
function l(x, y, z, A, B) {
var C = Math.min(A / x.w, B / x.h);
return { s: C, ox: y + (A - x.w * C) / 2, oy: z + (B - x.h * C) / 2 };
}
function m(x, y, z, A, B, C) {
if (!x || !x.retangulos || !(x.w > 0) || !(x.h > 0)) return [];
var D = l(x, y, z, A, B), E = C || function (F) { return -F; };
return x.retangulos.map(function (F) {
var G = D.ox + F.x * D.s, H = D.ox + (F.x + F.w) * D.s, I = E(D.oy + F.y * D.s), J = E(D.oy + (F.y + F.h) * D.s);
return { q: [[G, J], [H, J], [G, I], [H, I]], rgb: F.rgb };
});
}
var n = "000000ff0000ffff0000ff0000ffff0000ffff00ffffffff808080c0c0c0ff0000ff7f7fa50000a552527f00007f3f3f4c00004c2626260000261313ff3f00ff9f7fa52900a567527f1f007f4f3f4c13004c2f26260900261713ff7f00ffbf7fa55200a57c527f3f007f5f3f4c26004c3926261300261c13ffbf00ffdf7fa57c00a591527f5f007f6f3f4c39004c4226261c00262113ffff00ffff7fa5a500a5a5527f7f007f7f3f4c4c004c4c26262600262613bfff00dfff7f7ca50091a5525f7f006f7f3f394c00424c261c26002126137fff00bfff7f52a5007ca5523f7f005f7f3f264c00394c261326001c26133fff009fff7f29a50067a5521f7f004f7f3f134c002f4c2609260017261300ff007fff7f00a50052a552007f003f7f3f004c00264c2600260013261300ff3f7fff9f00a52952a567007f1f3f7f4f004c13264c2f00260913581700ff7f7fffbf00a55252a57c007f3f3f7f5f004c26264c3900261313581c00ffbf7fffdf00a57c52a591007f5f3f7f6f004c39264c4200261c13585800ffff7fffff00a5a552a5a5007f7f3f7f7f004c4c264c4c00262613585800bfff7fdfff007ca55291a5005f7f3f6f7f00394c26427e001c26135858007fff7fbfff0052a5527ca5003f7f3f5f7f00264c26397e001326131c58003fff7f9fff0029a55267a5001f7f3f4f7f00134c262f7e0009261317580000ff7f7fff0000a55252a500007f3f3f7f00004c26267e0000261313583f00ff9f7fff2900a56752a51f007f4f3f7f13004c2f267e0900261713587f00ffbf7fff5200a57c52a53f007f5f3f7f26004c39267e1300261c1358bf00ffdf7fff7c00a59152a55f007f6f3f7f39004c42264c1c0026581358ff00ffff7fffa500a5a552a57f007f7f3f7f4c004c4c264c260026581358ff00bfff7fdfa5007ca552917f005f7f3f6f4c00394c264226001c581358ff007fff7fbfa50052a5527c7f003f7f3f5f4c00264c263926001358131cff003fff7f9fa50029a552677f001f7f3f4f4c00134c262f260009581317333333505050696969828282bebebeffffff";
var o = [10, 50, 90, 130, 170, 210], p = [30, 40, 60, 70, 80, 100, 110, 120, 140, 150, 160, 180, 190, 200, 220, 230, 240, 20, 25, 35, 45, 55];
var q = [12, 13, 14, 15, 20, 22, 23, 24, 25, 32, 33, 34, 35, 40, 41, 42, 52, 74, 83, 84, 85, 91, 92, 93, 94, 95, 103, 104, 105, 109, 112, 120, 121, 122, 123, 129, 132, 133, 134, 136, 137, 139, 140, 141, 142, 143, 146, 150, 151, 152, 153, 154, 157, 160, 161, 162, 163, 171, 181, 183, 193, 203, 213, 232, 234, 240, 242, 243, 244, 245, 249];
var r = null;
function s(x) {
if (!r) {
r = {};
var y = {}; o.concat(p, q).forEach(function (B) { y[B] = 1; });
for (var z = 10; z <= 249; z++) if (!y[z]) r[z] = 1;
for (var A = 250; A <= 254; A++) r[A] = 1;
}
return !!r[x];
}
var t = {};
function u(x) {
if (t[x] !== undefined) return t[x];
var y = (x >> 16) & 255, z = (x >> 8) & 255, A = x & 255, B = 255, C = Infinity;
if (y <= 40 && z <= 40 && A <= 40) return (t[x] = 7);
for (var D = 10; D <= 255; D++) {
if (D !== 255 && !s(D)) continue;
var E = n.substr(D * 6, 6), F = y - parseInt(E.substr(0, 2), 16), G = z - parseInt(E.substr(2, 2), 16), H = A - parseInt(E.substr(4, 2), 16), I = 2 * F * F + 4 * G * G + 3 * H * H;
if (I < C) { C = I; B = D; }
}
return (t[x] = B);
}
function v(x, y) {
y = y || {};
return new Promise(function (z) {
try {
if (typeof document === "undefined" || typeof Image === "undefined") { z({ ok: false, retangulos: [], n: 0, motivo: "Sem navegador." }); return; }
if (!/^data:image\//.test(String(x || ""))) { z({ ok: false, retangulos: [], n: 0, motivo: "Imagem não disponível." }); return; }
var A = new Image(), B = false;
function sai(C) { if (!B) { B = true; z(C); } }
A.onerror = function () { sai({ ok: false, retangulos: [], n: 0, motivo: "Não consegui abrir a imagem." }); };
A.onload = function () {
try {
var C = A.naturalWidth || A.width || 300, D = A.naturalHeight || A.height || 150, E = y.maxPx || 720, F = Math.min(1, E / Math.max(C, D));
if (/^data:image\/svg/.test(x) && Math.max(C, D) < 360) F = 360 / Math.max(C, D);
var G = Math.max(1, Math.round(C * F)), H = Math.max(1, Math.round(D * F)), I = document.createElement("canvas"); I.width = G; I.height = H;
var J = I.getContext("2d"); J.clearRect(0, 0, G, H); J.drawImage(A, 0, 0, G, H);
var K = J.getImageData(0, 0, G, H);
sai(k({ w: G, h: H, data: K.data }, y));
} catch (L) { sai({ ok: false, retangulos: [], n: 0, motivo: "Não consegui ler os pixels: " + (L && L.message || L) }); }
};
A.src = x;
setTimeout(function () { sai({ ok: false, retangulos: [], n: 0, motivo: "A imagem demorou demais para abrir." }); }, 15000);
} catch (C) { z({ ok: false, retangulos: [], n: 0, motivo: String(C && C.message || C) }); }
});
}
var w = { MAX_LADO: b, MAX_CORES: c, MAX_RET: d, vetorizar: k, encaixar: l, solidos: m, aci256: u, faixaLogo: s, deDataUrl: v };
a.DxfRaster = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
