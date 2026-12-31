/* OrcaPRO-pacote:infarvorestex-pacote — gerado de js/infarvorestex.js por tools/construir-pacotes-js.js. NÃO EDITE. */
(function (a) {
"use strict";
var b = 512;
var c = {
pequi: [86, 102, 54], ipe: [74, 100, 52], jatoba: [58, 90, 44], galeria: [52, 82, 42], eucalipto: [96, 114, 90], cerrado: [64, 76, 44], ipeflor: [74, 100, 52]
};
function d(q) { return function () { q = (q + 0x6D2B79F5) | 0; var r = Math.imul(q ^ (q >>> 15), 1 | q); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
function e(q) { return q < 0 ? 0 : (q > 255 ? 255 : Math.round(q)); }
function f(q, r) { return "rgb(" + e(q[0] * r) + "," + e(q[1] * r) + "," + e(q[2] * r) + ")"; }
function g(q, r, s) { return "rgba(" + e(q[0] * r) + "," + e(q[1] * r) + "," + e(q[2] * r) + "," + s + ")"; }
var h = {
eliptica: function (q) { return Math.pow(Math.sin(Math.PI * q), 0.78); },
ovada: function (q) { return Math.pow(Math.sin(Math.PI * Math.pow(q, 0.72)), 0.85); },
lanceolada: function (q) { return Math.pow(Math.sin(Math.PI * q), 1.25) * (1 - 0.25 * q); },
obovada: function (q) { return Math.pow(Math.sin(Math.PI * Math.pow(q, 1.45)), 0.9); },
falcada: function (q) { return Math.pow(Math.sin(Math.PI * q), 1.05) * (1 - 0.35 * q); }
};
function i(q, r, s, t, u, v, w, x, y, z, A, B) {
B = B || {};
var C = h[x] || h.eliptica, D = 22, E, F = B.serra || 0;
var G = 0.86 + 0.28 * A(), H = (A() - 0.5) * 0.16, I = [y[0] * (1 + H), y[1] * (1 + H * 0.3), y[2] * (1 - H)];
function J(Y) {
Y.beginPath(); Y.moveTo(0, 0);
for (E = 1; E <= D; E++) { var Z = E / D, _ = C(Z) * w / 2 * (1 + (F ? F * 0.06 * Math.sin(E * 5.3) : 0)); Y.lineTo(-_ + z * v * 0.16 * Math.sin(Math.PI * Z), -Z * v); }
for (E = D; E >= 1; E--) { var $ = E / D, aa = C($) * w / 2 * (1 + (F ? F * 0.06 * Math.sin(E * 5.3 + 1.7) : 0)); Y.lineTo(aa + z * v * 0.16 * Math.sin(Math.PI * $), -$ * v); }
Y.closePath();
}
q.save(); q.translate(s, t); q.rotate(u);
var K = q.createLinearGradient(-w / 2, 0, w / 2, 0), L = A() < 0.5 ? 1 : -1;
K.addColorStop(0, f(I, 0.70 * G)); K.addColorStop(0.5 - 0.06 * L, f(I, 1.02 * G)); K.addColorStop(0.5 + 0.06 * L, f(I, 1.16 * G)); K.addColorStop(1, f(I, 0.80 * G));
J(q); q.fillStyle = K; q.fill();
var M = q.createLinearGradient(0, 0, 0, -v);
M.addColorStop(0, "rgba(10,18,6,0.30)"); M.addColorStop(0.35, "rgba(10,18,6,0)"); M.addColorStop(0.85, g([230, 235, 150], 1, 0.0)); M.addColorStop(1, g([230, 235, 150], 1, B.ponta == null ? 0.14 : B.ponta));
J(q); q.fillStyle = M; q.fill();
q.lineWidth = 1; q.strokeStyle = "rgba(14,22,8,0.34)"; J(q); q.stroke();
q.strokeStyle = g(I, 1.38, 0.55); q.lineWidth = Math.max(1, w * 0.045);
q.beginPath(); q.moveTo(0, 0); for (E = 1; E <= D; E++) { var N = E / D; q.lineTo(z * v * 0.16 * Math.sin(Math.PI * N), -N * v); } q.stroke();
var O = B.nervuras == null ? 7 : B.nervuras;
q.lineWidth = 0.8;
for (E = 1; E <= O; E++) {
var P = 0.12 + 0.76 * E / (O + 1), Q = Math.min(1, P + 0.13), R = z * v * 0.16 * Math.sin(Math.PI * P), S = C(Q) * w / 2 * 0.92;
q.strokeStyle = g(I, 1.30, 0.20); q.beginPath(); q.moveTo(R, -P * v); q.lineTo(-S + z * v * 0.16 * Math.sin(Math.PI * Q), -Q * v); q.stroke();
q.beginPath(); q.moveTo(R, -P * v); q.lineTo(S + z * v * 0.16 * Math.sin(Math.PI * Q), -Q * v); q.stroke();
}
q.restore();
r.save(); r.translate(s, t); r.rotate(u);
J(r); r.fillStyle = "rgb(150,150,150)"; r.fill(); r.strokeStyle = "rgb(190,190,190)"; r.lineWidth = 1.6; r.stroke();
r.strokeStyle = "rgb(88,88,88)"; r.lineWidth = Math.max(1.4, w * 0.07); r.beginPath(); r.moveTo(0, 0); for (E = 1; E <= D; E++) { var T = E / D; r.lineTo(z * v * 0.16 * Math.sin(Math.PI * T), -T * v); } r.stroke();
r.lineWidth = 1.1; r.strokeStyle = "rgb(118,118,118)";
for (E = 1; E <= O; E++) { var U = 0.12 + 0.76 * E / (O + 1), V = Math.min(1, U + 0.13), W = z * v * 0.16 * Math.sin(Math.PI * U), X = C(V) * w / 2 * 0.92;
r.beginPath(); r.moveTo(W, -U * v); r.lineTo(-X + z * v * 0.16 * Math.sin(Math.PI * V), -V * v); r.stroke(); r.beginPath(); r.moveTo(W, -U * v); r.lineTo(X + z * v * 0.16 * Math.sin(Math.PI * V), -V * v); r.stroke(); }
r.restore();
}
function j(q, r, s, t, u, v, w, x, y) {
q.strokeStyle = "rgb(88,72,48)"; q.lineWidth = y; q.lineCap = "round"; q.beginPath(); q.moveTo(s, t); q.quadraticCurveTo(w, x, u, v); q.stroke();
r.strokeStyle = "rgb(168,168,168)"; r.lineWidth = y; r.lineCap = "round"; r.beginPath(); r.moveTo(s, t); r.quadraticCurveTo(w, x, u, v); r.stroke();
}
function k(q, r, s, t, u, v, w) { var x = 1 - w; return { x: x * x * q + 2 * x * w * s + w * w * u, y: x * x * r + 2 * x * w * t + w * w * v, ang: Math.atan2(2 * x * (s - q) + 2 * w * (u - s), -(2 * x * (t - r) + 2 * w * (v - t))) }; }
var l = {
pequi: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 70, x = 70, y = b / 2 + (t() - 0.5) * 120, z = b * 0.5, A, B = 4;
j(q, r, u, v, w, x, y, z, 5);
for (A = 0; A < B; A++) {
var C = 0.22 + 0.7 * A / (B - 1), D = k(u, v, y, z, w, x, C), E = 1 - 0.22 * C, F = A % 2 ? 1 : -1;
i(q, r, D.x, D.y, D.ang + F * 0.95, 150 * E, 78 * E, "ovada", s, F * 0.25, t, { serra: 1, nervuras: 6 });
i(q, r, D.x, D.y, D.ang - F * 0.45, 146 * E, 76 * E, "ovada", s, -F * 0.2, t, { serra: 1, nervuras: 6 });
i(q, r, D.x, D.y, D.ang + F * 0.2, 160 * E, 84 * E, "ovada", s, 0.1, t, { serra: 1, nervuras: 6 });
}
},
ipe: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 50, x = 120, y = b / 2 + (t() - 0.5) * 80, z = b * 0.55, A, B;
j(q, r, u, v, w, x, y, z, 4);
for (A = 0; A < 3; A++) {
var C = 0.35 + 0.6 * A / 2, D = k(u, v, y, z, w, x, C), E = 1 - 0.18 * A;
for (B = -2; B <= 2; B++) i(q, r, D.x, D.y, D.ang + B * 0.46 + (t() - 0.5) * 0.12, (150 - Math.abs(B) * 22) * E, 54 * E, "eliptica", s, B * 0.05, t, { nervuras: 8 });
}
},
jatoba: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 60, x = 60, y = b / 2 + (t() - 0.5) * 100, z = b * 0.5, A, B = 5;
j(q, r, u, v, w, x, y, z, 5);
for (A = 0; A < B; A++) {
var C = 0.2 + 0.72 * A / (B - 1), D = k(u, v, y, z, w, x, C), E = 1 - 0.2 * C, F = A % 2 ? 1 : -1;
i(q, r, D.x, D.y, D.ang + F * 0.8 - 0.28, 138 * E, 58 * E, "falcada", s, 0.9, t, { nervuras: 9, ponta: 0.08 });
i(q, r, D.x, D.y, D.ang + F * 0.8 + 0.28, 138 * E, 58 * E, "falcada", s, -0.9, t, { nervuras: 9, ponta: 0.08 });
}
},
galeria: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 50, x = 40, y = b / 2 + (t() - 0.5) * 90, z = b * 0.5, A, B = 12;
j(q, r, u, v, w, x, y, z, 4);
for (A = 0; A < B; A++) {
var C = 0.14 + 0.82 * A / (B - 1), D = k(u, v, y, z, w, x, C), E = 1 - 0.30 * C;
i(q, r, D.x, D.y, D.ang + 1.1, 96 * E, 40 * E, "eliptica", s, 0.2, t, { nervuras: 4 });
i(q, r, D.x, D.y, D.ang - 1.1, 96 * E, 40 * E, "eliptica", s, -0.2, t, { nervuras: 4 });
}
i(q, r, w, x, k(u, v, y, z, w, x, 1).ang, 90, 38, "eliptica", s, 0, t, { nervuras: 4 });
},
eucalipto: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 60, x = b * 0.42, y = b / 2 + (t() - 0.5) * 70, z = b * 0.7, A, B = 7;
j(q, r, u, v, w, x, y, z, 4);
for (A = 0; A < B; A++) {
var C = 0.1 + 0.88 * A / (B - 1), D = k(u, v, y, z, w, x, C), E = A % 2 ? 1 : -1;
i(q, r, D.x, D.y, D.ang + E * (0.55 + 0.35 * t()), 250 - 20 * A, 40, "lanceolada", s, E * 0.55, t, { nervuras: 0, ponta: 0.06 });
}
i(q, r, w, x, k(u, v, y, z, w, x, 1).ang, 190, 36, "lanceolada", s, 0.5, t, { nervuras: 0, ponta: 0.06 });
},
cerrado: function (q, r, s, t) {
var u = b / 2, v = b - 8, w = b / 2 + (t() - 0.5) * 60, x = 60, y = b / 2 + (t() - 0.5) * 100, z = b * 0.5, A, B = 8;
j(q, r, u, v, w, x, y, z, 5);
for (A = 0; A < B; A++) {
var C = 0.14 + 0.82 * A / (B - 1), D = k(u, v, y, z, w, x, C), E = 1 - 0.18 * C, F = A % 2 ? 1 : -1;
i(q, r, D.x, D.y, D.ang + F * (0.7 + 0.3 * t()), 118 * E, 74 * E, "obovada", s, F * 0.15, t, { nervuras: 5, ponta: 0.22 });
}
i(q, r, w, x, k(u, v, y, z, w, x, 1).ang, 112, 70, "obovada", s, 0, t, { nervuras: 5, ponta: 0.22 });
},
ipeflor: function (q, r, s, t) {
var u, v, w = 58;
for (u = 0; u < 5; u++) i(q, r, b / 2 + (t() - 0.5) * 60, b - 10, (t() - 0.5) * 1.6, 120 + 40 * t(), 44, "eliptica", s, 0, t, { nervuras: 5 });
for (u = 0; u < w; u++) {
var x = t() * 6.2832, y = Math.sqrt(t()) * 200, z = b / 2 + Math.cos(x) * y * 0.95, A = b * 0.46 + Math.sin(x) * y * 0.80, B = 22 + t() * 13, C = t() * 6.2832, D = 0.86 + 0.28 * t();
for (v = 0; v < 5; v++) {
var E = C + v * 1.2566;
q.save(); q.translate(z, A); q.rotate(E); var F = q.createRadialGradient(0, -B * 0.15, 1, 0, -B * 0.55, B * 0.85);
F.addColorStop(0, f([236, 150, 26], D)); F.addColorStop(0.5, f([252, 206, 40], D)); F.addColorStop(1, f([255, 226, 96], D));
q.fillStyle = F; q.beginPath(); q.ellipse(0, -B * 0.55, B * 0.42, B * 0.62, 0, 0, 6.2832); q.fill(); q.strokeStyle = "rgba(150,90,10,0.35)"; q.lineWidth = 0.8; q.stroke(); q.restore();
r.save(); r.translate(z, A); r.rotate(E); r.fillStyle = "rgb(150,150,150)"; r.beginPath(); r.ellipse(0, -B * 0.55, B * 0.42, B * 0.62, 0, 0, 6.2832); r.fill(); r.restore();
}
q.fillStyle = "rgb(214,120,20)"; q.beginPath(); q.arc(z, A, B * 0.16, 0, 6.2832); q.fill();
}
}
};
function m(q, r) {
var s = q.getImageData(0, 0, b, b).data, t = new Float32Array(b * b), u, v, w;
for (u = 0; u < b * b; u++) t[u] = s[u * 4] / 255;
var x = new Float32Array(b * b);
for (w = 1; w < b - 1; w++) for (v = 1; v < b - 1; v++) { var y = w * b + v; x[y] = (t[y] * 4 + t[y - 1] + t[y + 1] + t[y - b] + t[y + b]) / 8; }
var z = new Uint8Array(b * b * 4);
for (w = 0; w < b; w++) for (v = 0; v < b; v++) {
var A = w * b + v, B = v > 0 ? A - 1 : A, C = v < b - 1 ? A + 1 : A, D = w > 0 ? A - b : A, E = w < b - 1 ? A + b : A;
var F = (x[C] - x[B]) * r, G = (x[E] - x[D]) * r, H = -F, I = G, J = 1, K = Math.sqrt(H * H + I * I + J * J);
var L = ((b - 1 - w) * b + v) * 4;
z[L] = e((H / K * 0.5 + 0.5) * 255); z[L + 1] = e((I / K * 0.5 + 0.5) * 255); z[L + 2] = e((J / K * 0.5 + 0.5) * 255); z[L + 3] = 255;
}
return z;
}
function n(q, r, s, t) {
var u = new q.DataTexture(r, t || b, b, q.RGBAFormat);
u.flipY = false; u.generateMipmaps = true; u.minFilter = q.LinearMipmapLinearFilter; u.magFilter = q.LinearFilter; u.wrapS = u.wrapT = q.ClampToEdgeWrapping;
if (s && q.sRGBEncoding !== undefined) u.encoding = q.sRGBEncoding;
try { u.anisotropy = 4; } catch (v) {}
u.needsUpdate = true; return u;
}
var o = 2;
function p(q, r, s, t) {
var u = l[s]; if (!u) return null;
var v = c[s], w = 0, x, y, z, A, B, C, D = b * o, E = new Uint8Array(D * b * 4), F = new Uint8Array(D * b * 4);
for (x = 0; x < s.length; x++) w = (w * 31 + s.charCodeAt(x)) | 0;
for (y = 0; y < o; y++) {
var G = q.createElement("canvas"), H = q.createElement("canvas"); G.width = G.height = H.width = H.height = b;
var I = G.getContext("2d"), J = H.getContext("2d"), K = d(w + 77 + y * 1013);
J.fillStyle = "rgb(0,0,0)"; J.fillRect(0, 0, b, b);
u(I, J, v, K);
var L = I.getImageData(0, 0, b, b).data, M = m(J, 3.2);
for (A = 0; A < b; A++) for (z = 0; z < b; z++) {
B = (A * b + z) * 4; C = ((b - 1 - A) * D + y * b + z) * 4;
if (L[B + 3] < 6) { E[C] = v[0]; E[C + 1] = v[1]; E[C + 2] = v[2]; E[C + 3] = 0; }
else { E[C] = L[B]; E[C + 1] = L[B + 1]; E[C + 2] = L[B + 2]; E[C + 3] = L[B + 3]; }
var N = b - 1 - A, O = (N * b + z) * 4; F[C] = M[O]; F[C + 1] = M[O + 1]; F[C + 2] = M[O + 2]; F[C + 3] = 255;
}
}
return { map: n(r, E, true, D), normal: n(r, F, false, D), base: v, id: s, variantes: o };
}
a.InfArvoresTex = { folha: p, BASE: c, TAM: b, VARIANTES: o, IDS: ["pequi", "ipe", "jatoba", "galeria", "eucalipto", "cerrado", "ipeflor"] };
})(typeof window !== "undefined" ? window : this);
//# sourceMappingURL=infarvorestex-pacote.js.map
