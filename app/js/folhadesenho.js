/*RA:cb4d2936c427ba2b75a5a66558aa61fa:031b9de5e266926a97c8d856f52a0cce*/
(function (a) {
"use strict";
var b = ["linha", "retangulo", "circulo", "imagem", "norte", "escala", "nuvem"];
var c = { linha: "Linha", retangulo: "Retângulo", circulo: "Círculo", imagem: "Imagem / logo", norte: "Norte", escala: "Escala gráfica", nuvem: "Nuvem de revisão" };
var d = 400 * 1024;
var e = 0.05, f = 5;
function g(C) { return C == null ? "" : String(C); }
function h(C, D) { var E = +C; return isFinite(E) ? E : D; }
function i(C) { return Math.round(C * 1000) / 1000; }
function j(C) { return g(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(C, D) { C = g(C); return /^#[0-9a-fA-F]{6}$/.test(C) ? C.toLowerCase() : D; }
function l(C) { return String(i(C)); }
var m = {};
function n(C, D) { m[C] = D; c[C] = D.rotulo; }
function o(C, D) { if (D && C.fixa === true) D.fixa = true; if (D && C.grp) D.grp = g(C.grp).slice(0, 24); return D; }
function p(C) {
C = C || {};
var D = g(C.forma);
if (m[D]) return o(C, m[D].normalizar(C, { tipo: "desenho", forma: D, x: 0, y: 0, w: 0, h: 0, titulo: "", subtitulo: "" }));
if (b.indexOf(D) < 0) return null;
var E = { tipo: "desenho", forma: D, x: i(h(C.x, 0)), y: i(h(C.y, 0)), w: Math.max(0, h(C.w, 0)), h: Math.max(0, h(C.h, 0)), titulo: "", subtitulo: "" };
var F = D === "linha" || D === "retangulo" || D === "circulo" || D === "nuvem";
if (F) {
E.esp = i(Math.min(f, Math.max(e, h(C.esp, 0.35))));
E.cor = k(C.cor, "#000000");
E.trac = C.trac === true;
if (D === "retangulo" || D === "circulo") E.preench = k(C.preench, "");
}
if (D === "linha") { E.inv = C.inv === true; if (E.w < 0.01 && E.h < 0.01) return null; }
else if (D === "retangulo") { E.w = Math.max(1, E.w); E.h = Math.max(1, E.h); }
else if (D === "circulo") { var G = Math.max(1, E.w, E.h); E.w = E.h = G; }
else if (D === "nuvem") { E.w = Math.max(8, E.w); E.h = Math.max(8, E.h); E.revId = g(C.revId); E.revNum = g(C.revNum).slice(0, 8); }
else if (D === "imagem") { E.w = Math.max(5, E.w); E.h = Math.max(5, E.h); E.chave = g(C.chave); if (!E.chave) return null; E.ar = Math.max(0.05, Math.min(20, h(C.ar, E.w / E.h))); }
else if (D === "norte") { var H = Math.max(6, E.w, E.h); E.w = E.h = H; E.rot = ((Math.round(h(C.rot, 0)) % 360) + 360) % 360; E.cor = k(C.cor, "#000000"); }
else if (D === "escala") {
E.escala = Math.max(1, Math.min(5000, Math.round(h(C.escala, 100)))); E.ref = g(C.ref);
var I = r(E.escala); E.w = I.totalMm; E.h = 8; E.cor = k(C.cor, "#000000");
}
return o(C, E);
}
function q(C, D) {
D = D || {}; var E = { forma: C };
if (m[C]) { Object.keys(D).forEach(function (L) { E[L] = D[L]; }); E.forma = C; return p(E); }
if (C === "linha") {
var F = h(D.x1, 0), G = h(D.y1, 0), H = h(D.x2, 0), I = h(D.y2, 0);
E.x = Math.min(F, H); E.y = Math.min(G, I); E.w = Math.abs(H - F); E.h = Math.abs(I - G);
E.inv = (H - F) * (I - G) < 0;
} else if (C === "retangulo" || C === "nuvem") {
E.x = Math.min(h(D.x1, 0), h(D.x2, 0)); E.y = Math.min(h(D.y1, 0), h(D.y2, 0)); E.w = Math.abs(h(D.x2, 0) - h(D.x1, 0)); E.h = Math.abs(h(D.y2, 0) - h(D.y1, 0));
if (C === "nuvem") { E.revId = D.revId; E.revNum = D.revNum; }
} else if (C === "circulo") {
var J = Math.sqrt(Math.pow(h(D.x2, 0) - h(D.x1, 0), 2) + Math.pow(h(D.y2, 0) - h(D.y1, 0), 2));
E.x = h(D.x1, 0) - J; E.y = h(D.y1, 0) - J; E.w = E.h = 2 * J;
} else if (C === "imagem") { E.x = D.x; E.y = D.y; E.w = D.w; E.h = D.h; E.chave = D.chave; E.ar = D.ar; }
else if (C === "norte") { var K = Math.max(6, h(D.tam, 16)); E.x = h(D.x, 0) - K / 2; E.y = h(D.y, 0) - K / 2; E.w = E.h = K; E.rot = D.rot || 0; }
else if (C === "escala") { E.x = h(D.x, 0); E.y = h(D.y, 0); E.escala = D.escala; E.ref = D.ref; }
["esp", "cor", "trac", "preench"].forEach(function (L) { if (D[L] != null) E[L] = D[L]; });
return p(E);
}
function r(C) {
var D = Math.max(1, h(C, 100)), E = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000], F = E[E.length - 1], G = 4;
for (var H = 0; H < E.length; H++) if (E[H] * 1000 / D >= 7) { F = E[H]; break; }
var I = F * 1000 / D, J = [];
for (var K = 0; K <= G; K++) J.push(String(i(K * F)).replace(".", ",") + (K === G ? " m" : ""));
return { passoM: F, n: G, segMm: i(I), totalMm: i(I * G), rotulos: J };
}
function s(C, D, E, F, G) {
var H = G > 0 ? G : Math.max(4, Math.min(8, Math.min(E, F) / 4)), I = [];
var J = [[C, D], [C + E, D], [C + E, D + F], [C, D + F]];
for (var K = 0; K < 4; K++) {
var L = J[K], M = J[(K + 1) % 4], N = M[0] - L[0], O = M[1] - L[1], P = Math.sqrt(N * N + O * O);
var Q = Math.max(1, Math.round(P / H)), R = N / P, S = O / P, T = S, U = -R, V = P / Q, W = V / 2;
for (var X = 0; X < Q; X++) {
var Y = L[0] + R * (X + 0.5) * V, Z = L[1] + S * (X + 0.5) * V;
for (var _ = 0; _ < 10; _++) {
var $ = Math.PI * (1 - _ / 10);
I.push([i(Y + W * Math.cos($) * R + W * Math.sin($) * T), i(Z + W * Math.cos($) * S + W * Math.sin($) * U)]);
}
}
}
return I;
}
function t(C) {
var D = [];
(C || []).forEach(function (E) { if (E && E.tipo === "desenho" && E.forma === "nuvem" && E.revId && D.indexOf(String(E.revId)) < 0) D.push(String(E.revId)); });
return D;
}
function u(C, D) {
var E = D && D.revisoes ? D.revisoes : [], F = null;
for (var G = 0; G < E.length; G++) if (String(E[G].id) === String(C.revId)) F = E[G];
return F ? g(F.numero) : g(C.revNum);
}
function v(C, D, E, F, G) { var H = G * Math.PI / 180, I = Math.cos(H), J = Math.sin(H), K = C - E, L = D - F; return [i(E + K * I - L * J), i(F + K * J + L * I)]; }
function w(C) {
if (m[C.forma]) return m[C.forma].primitivas(C);
var D = [], E = C.forma, F = C.x, G = C.y, H = C.w, I = C.h;
if (E === "linha") D.push({ t: "linha", p: C.inv ? [F, G + I, F + H, G] : [F, G, F + H, G + I] });
else if (E === "retangulo") D.push({ t: "poli", pts: [[F, G], [F + H, G], [F + H, G + I], [F, G + I]], fechada: true });
else if (E === "circulo") D.push({ t: "circulo", x: F + H / 2, y: G + I / 2, r: H / 2 });
else if (E === "nuvem") {
D.push({ t: "poli", pts: s(F, G, H, I), fechada: true });
if (C.revNum) { D.push({ t: "poli", pts: [[F, G - 7], [F + 6, G - 7], [F + 3, G - 1.8]], fechada: true }); D.push({ t: "texto", x: F + 3, y: G - 5.8, h: 2.2, s: C.revNum, centro: true }); }
} else if (E === "norte") {
var J = F + H / 2, K = G + I / 2, L = H / 2, M = C.rot || 0;
D.push({ t: "circulo", x: J, y: K, r: L * 0.78 });
D.push({ t: "poli", pts: [v(J, K - L * 0.78, J, K, M), v(J - L * 0.26, K + L * 0.5, J, K, M), v(J, K + L * 0.22, J, K, M), v(J + L * 0.26, K + L * 0.5, J, K, M)], fechada: true });
var N = v(J, K - L * 1.02 - 1.4, J, K, M); D.push({ t: "texto", x: N[0], y: N[1], h: Math.max(2, L * 0.4), s: "N", centro: true });
} else if (E === "escala") {
var O = r(C.escala), P = G + 4.2, Q = 2;
D.push({ t: "texto", x: F, y: G + 2.4, h: 2.2, s: "ESCALA GRÁFICA 1:" + C.escala, centro: false });
for (var R = 0; R < O.n; R++) D.push({ t: "poli", pts: [[F + R * O.segMm, P], [F + (R + 1) * O.segMm, P], [F + (R + 1) * O.segMm, P + Q], [F + R * O.segMm, P + Q]], fechada: true, cheio: R % 2 === 0 });
for (var S = 0; S <= O.n; S++) D.push({ t: "texto", x: F + S * O.segMm, y: P + Q + 2.4, h: 1.8, s: O.rotulos[S], centro: true });
} else if (E === "imagem") D.push({ t: "poli", pts: [[F, G], [F + H, G], [F + H, G + I], [F, G + I]], fechada: true, imagem: true });
return D;
}
function x(C, D) {
var E = !D && C.preench ? C.preench : "none";
return ' fill="' + E + '" stroke="' + (C.cor || "#000000") + '" stroke-width="' + l(C.esp || 0.35) + '"' + (C.trac ? ' stroke-dasharray="' + l(Math.max(2, (C.esp || 0.35) * 6)) + ' ' + l(Math.max(1, (C.esp || 0.35) * 3)) + '"' : "") + ' stroke-linejoin="round" stroke-linecap="butt"';
}
function y(C, D, E) { return C.map(function (F) { return l(F[0] - D) + "," + l(F[1] - E); }).join(" "); }
function z(C, D) {
if (m[C.forma]) return m[C.forma].svg(C, D || {});
D = D || {}; var E = D.x || 0, F = D.y || 0, G = C.forma, H = "", I = C.x - E, J = C.y - F, K = C.w, L = C.h;
if (G === "linha") {
var M = C.inv ? [I, J + L, I + K, J] : [I, J, I + K, J + L];
H += '<line x1="' + l(M[0]) + '" y1="' + l(M[1]) + '" x2="' + l(M[2]) + '" y2="' + l(M[3]) + '"' + x(C, true) + '/>';
if (D.editor) H += '<line x1="' + l(M[0]) + '" y1="' + l(M[1]) + '" x2="' + l(M[2]) + '" y2="' + l(M[3]) + '" stroke="transparent" stroke-width="3" fill="none" style="pointer-events:stroke"/>';
} else if (G === "retangulo") {
H += '<rect x="' + l(I) + '" y="' + l(J) + '" width="' + l(K) + '" height="' + l(L) + '"' + x(C) + '/>';
} else if (G === "circulo") {
H += '<circle cx="' + l(I + K / 2) + '" cy="' + l(J + L / 2) + '" r="' + l(K / 2) + '"' + x(C) + '/>';
} else if (G === "nuvem") {
H += '<polygon points="' + y(s(C.x, C.y, K, L), E, F) + '"' + x(C, true) + '/>';
var N = D.numeroRev != null ? D.numeroRev : C.revNum;
if (N) H += '<polygon points="' + y([[C.x, C.y - 7], [C.x + 6, C.y - 7], [C.x + 3, C.y - 1.8]], E, F) + '" fill="#fff" stroke="' + (C.cor || "#000000") + '" stroke-width="0.25"/><text x="' + l(I + 3) + '" y="' + l(J - 4.6) + '" font-size="2.4" text-anchor="middle" font-weight="bold" fill="' + (C.cor || "#000000") + '">' + j(N) + '</text>';
if (D.editor) H += '<rect x="' + l(I) + '" y="' + l(J) + '" width="' + l(K) + '" height="' + l(L) + '" fill="none" stroke="transparent" stroke-width="3" style="pointer-events:stroke"/>';
} else if (G === "norte") {
var O = w(C), P = C.cor || "#000000";
H += '<circle cx="' + l(O[0].x - E) + '" cy="' + l(O[0].y - F) + '" r="' + l(O[0].r) + '" fill="#fff" stroke="' + P + '" stroke-width="0.35"/>';
var Q = O[1].pts, R = [Q[0], Q[1], Q[2]], S = [Q[0], Q[2], Q[3]];
H += '<polygon points="' + y(R, E, F) + '" fill="' + P + '" stroke="' + P + '" stroke-width="0.25"/><polygon points="' + y(S, E, F) + '" fill="#fff" stroke="' + P + '" stroke-width="0.25"/>';
H += '<text x="' + l(O[2].x - E) + '" y="' + l(O[2].y - F + O[2].h * 0.36) + '" font-size="' + l(O[2].h) + '" text-anchor="middle" font-weight="bold" fill="' + P + '">N</text>';
if (D.editor) H += '<rect x="' + l(I) + '" y="' + l(J) + '" width="' + l(K) + '" height="' + l(L) + '" fill="transparent" stroke="none"/>';
} else if (G === "escala") {
var T = r(C.escala), U = C.cor || "#000000", V = J + 4.2;
H += '<text x="' + l(I) + '" y="' + l(J + 2.4) + '" font-size="2.2" font-weight="bold" fill="' + U + '">ESCALA GRÁFICA 1:' + j(C.escala) + '</text>';
for (var W = 0; W < T.n; W++) H += '<rect x="' + l(I + W * T.segMm) + '" y="' + l(V) + '" width="' + l(T.segMm) + '" height="2" fill="' + (W % 2 === 0 ? U : "#fff") + '" stroke="' + U + '" stroke-width="0.25"/>';
for (var X = 0; X <= T.n; X++) H += '<text x="' + l(I + X * T.segMm) + '" y="' + l(V + 4.4) + '" font-size="1.8" text-anchor="middle" fill="' + U + '">' + j(T.rotulos[X]) + '</text>';
if (D.editor) H += '<rect x="' + l(I) + '" y="' + l(J) + '" width="' + l(K) + '" height="' + l(L) + '" fill="transparent" stroke="none"/>';
} else if (G === "imagem") {
H += D.imagem ? D.imagem(C, I, J, K, L) : "";
if (D.editor) H += '<rect x="' + l(I) + '" y="' + l(J) + '" width="' + l(K) + '" height="' + l(L) + '" fill="transparent" stroke="none"/>';
}
return H;
}
function A(C) { var D = g(C).length; return { ok: D > 0 && D <= d, bytes: D, teto: d }; }
var B = { FORMAS: b, ROTULO: c, TETO_IMAGEM: d, normalizar: p, criar: q, svg: z, primitivas: w, escalaGrafica: r,
nuvemPontos: s, revisoesDasNuvens: t, numeroRev: u, tetoImagem: A,
registrar: n, EXTRAS: m };
a.FolhaDesenho = B;
if (typeof module !== "undefined" && module.exports) {
module.exports = B;
require("./folhageom.js"); require("./folhaformas.js"); require("./folhacota.js"); require("./folhaquadro.js"); require("./folhabiblioteca.js");
}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
