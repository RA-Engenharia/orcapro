/*RA:f63c1d35aba1ed5885790956d68b537f:027f39993f34630a52260161e9764858*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) { } } return null; }
function c(n) { return String(n == null ? "" : n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(".", ","); }
function e(n) { return (Math.round(n * 100) / 100).toFixed(2).replace(".", ","); }
function f(n) { return String(Math.round(n)); }
function g(n, o, p, q) { q = q || {}; return '<text x="' + n + '" y="' + o + '" font-size="' + (q.s || 11) + '" text-anchor="' + (q.a || "start") + '" fill="' + (q.c || "#1d2733") + '"' + (q.b ? ' font-weight="bold"' : "") + ">" + c(p) + "</text>"; }
function h(n, o, p, q, r, s, t) { return '<line x1="' + n + '" y1="' + o + '" x2="' + p + '" y2="' + q + '" stroke="' + (r || "#1d2733") + '" stroke-width="' + (s || 1.5) + '"' + (t ? ' stroke-dasharray="' + t + '"' : "") + "/>"; }
function i(n, o, p) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + " " + o + '" width="100%" style="max-width:' + n + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + p + "</svg>"; }
function j(n) {
var o = b("EleSub", "./elesub.js"), p = n.ajustes, q = 620, r = 470, s = 52, t = 14, u = 28, v = 62;
var w = Math.max(n.Iinr, n.Iansi, n.Icc2p, n.Icc1 || 0, p ? p.i50 : 0) * 2.2, x = Math.max(1, (p ? Math.min(p.ip51, p.ip51n) : n.I1) * 0.6), y = 0.02, z = 1000;
function A(O) { return s + Math.log(O / x) / Math.log(w / x) * (q - s - t); }
function B(O) { return u + (1 - Math.log(O / y) / Math.log(z / y)) * (r - u - v); }
function C(O) { return O >= y && O <= z; }
var D = g(10, 18, "Coordenograma (correntes no lado de média)", { b: 1, s: 13 }), E, F;
for (E = Math.pow(10, Math.ceil(Math.log(x) / Math.LN10)); E <= w; E *= 10) { for (F = 2; F < 10; F++) if (E / 10 * F >= x) D += h(A(E / 10 * F), u, A(E / 10 * F), r - v, "#f0f2f4", 1); D += h(A(E), u, A(E), r - v, "#d5dae0", 1) + g(A(E), r - v + 14, E + " A", { a: "middle", s: 10 }); }
[0.1, 1, 10, 100, 1000].forEach(function (O) { D += h(s, B(O), q - t, B(O), "#d5dae0", 1) + g(s - 5, B(O) + 4, O < 1 ? "0,1" : String(O), { a: "end", s: 10 }); });
function G(O, P, Q, R, S, T) {
var U = [], V;
for (V = 0; V <= 200; V++) {
var W = x * Math.pow(w / x, V / 200); if (R && W >= R) break;
var X = o.tempoRele(Q, W, O, P); if (isFinite(X) && C(X)) U.push(A(W).toFixed(1) + "," + B(X).toFixed(1));
}
var Y = "";
if (R && R < w) { var Z = o.tempoRele(Q, R * 0.999, O, P); U.push(A(R).toFixed(1) + "," + B(isFinite(Z) ? Math.min(z, Math.max(y, Z)) : z).toFixed(1)); U.push(A(R).toFixed(1) + "," + B(0.05).toFixed(1)); U.push(A(w).toFixed(1) + "," + B(0.05).toFixed(1)); }
if (U.length > 1) Y += '<polyline points="' + U.join(" ") + '" fill="none" stroke="' + S + '" stroke-width="2"' + (T ? ' stroke-dasharray="' + T + '"' : "") + "/>";
return Y;
}
var H = [];
if (p) {
D += G(p.ip51, p.tms, p.curva, p.i50, "#1b4f8a"); H.push(["#1b4f8a", "50/51 (fase)"]);
D += G(p.ip51n, p.tmsn, p.curvaN, p.i50n, "#16a085", "6 3"); H.push(["#16a085", "50N/51N (neutro)", "6 3"]);
var I = Number(String(n.e.concIp).replace(",", ".")), J = Number(String(n.e.concTms).replace(",", "."));
if (I > 0 && J > 0) { D += G(I, J, o.CURVAS[n.e.concCurva] ? n.e.concCurva : "MI", 0, "#8e44ad", "2 3"); H.push(["#8e44ad", "concessionária", "2 3"]); }
}
function K(O, P, Q, R, S, T) { if (!C(P) || O < x || O > w) return ""; return '<circle cx="' + A(O) + '" cy="' + B(P) + '" r="5" fill="' + Q + '" stroke="#fff"/>' + g(A(O) + (S || 8), B(P) + (T || -6), R, { s: 10, c: Q, b: 1 }); }
D += K(n.Iansi, n.tAnsi, "#c0392b", "ANSI", 8, -6) + K(0.58 * n.Iansi, n.tAnsi, "#e67e22", "ANSI 58 %", -52, -8) + K(n.Iinr, n.tInr, "#7f8c8d", "magnetização", -78, 14);
function L(O, P, Q, R) { if (!(O > x && O < w)) return ""; return h(A(O), u, A(O), r - v, Q, 1, "4 4") + g(A(O) - 3, R, P, { a: "end", s: 9, c: Q }); }
D += L(n.Icc2p, "Icc baixa " + f(n.Icc2p) + " A", "#555", u + 12) + L(n.Icc1, "Icc média " + f(n.Icc1) + " A", "#555", u + 24) + L(n.I1, "In " + d(n.I1) + " A", "#999", u + 36);
D += '<rect x="' + s + '" y="' + u + '" width="' + (q - s - t) + '" height="' + (r - u - v) + '" fill="none" stroke="#555"/>';
D += g(12, u + (r - u - v) / 2, "s", { s: 10 });
H.push(["#c0392b", "ponto ANSI (limite térmico do transformador)", "0"]);
var M = s, N = r - 34;
H.forEach(function (O, P) { if (P && P % 2 === 0) { M = s; N += 14; } D += O[2] === "0" ? '<circle cx="' + (M + 8) + '" cy="' + (N - 4) + '" r="4" fill="' + O[0] + '"/>' : h(M, N - 4, M + 18, N - 4, O[0], 2, O[2]); D += g(M + 24, N, O[1], { s: 10 }); M += 250; });
return i(q, r, D);
}
function k(n) {
var o = 460, p = 520, q = 130, r = g(10, 18, "Diagrama unifilar da subestação", { b: 1, s: 13 });
r += g(q, 40, "Rede " + d(n.V1) + " kV" + (n.Icc1 ? "  Icc " + e(n.Icc1 / 1000) + " kA" : ""), { a: "middle", b: 1 });
r += h(q, 46, q, 70);
r += h(q, 58, q + 40, 58) + '<rect x="' + (q + 40) + '" y="50" width="12" height="18" fill="none" stroke="#1d2733"/>' + h(q + 46, 68, q + 46, 80) + h(q + 38, 80, q + 54, 80) + h(q + 41, 84, q + 51, 84) + g(q + 60, 62, "para-raios", { s: 10 });
r += '<circle cx="' + q + '" cy="72" r="2.5" fill="#1d2733"/>' + h(q, 98, q - 14, 76, "#1d2733", 2) + '<circle cx="' + q + '" cy="98" r="2.5" fill="#1d2733"/>' + g(q + 12, 99, n.protecao === "fusivel" ? "seccionadora / chave-fusível" : "seccionadora", { s: 10 });
r += h(q, 98, q, 116);
if (n.protecao === "fusivel") r += '<rect x="' + (q - 7) + '" y="116" width="14" height="34" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + h(q, 116, q, 150) + g(q + 14, 136, "fusível HH", { s: 10 });
else {
r += '<rect x="' + (q - 13) + '" y="116" width="26" height="26" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + g(q, 134, "DJ", { a: "middle", b: 1 }) + h(q, 142, q, 150);
r += '<circle cx="' + q + '" cy="160" r="7" fill="none" stroke="#1d2733"/>' + g(q - 14, 164, "TC " + (n.tc ? n.tc.prim + "/5" : "?"), { a: "end", s: 10 });
r += h(q + 7, 160, q + 60, 160, "#1b4f8a", 1, "3 3") + '<rect x="' + (q + 60) + '" y="142" width="118" height="36" rx="4" fill="#eef4fb" stroke="#1b4f8a"/>' + g(q + 119, 157, "Relé 50/51", { a: "middle", b: 1, s: 10 }) + g(q + 119, 170, "50N/51N", { a: "middle", s: 10 }) + h(q + 119, 142, q + 13, 128, "#1b4f8a", 1, "3 3");
}
r += h(q, 150, q, 210) + g(q + 12, 196, n.cabo ? "cabo " + n.cabo + " mm² " + (n.e.caboMat || "Cu") : "cabo de média (a definir)", { s: 10 });
r += '<circle cx="' + q + '" cy="234" r="24" fill="none" stroke="#1d2733" stroke-width="1.6"/><circle cx="' + q + '" cy="266" r="24" fill="none" stroke="#1d2733" stroke-width="1.6"/>';
r += g(q, 238, "Δ", { a: "middle", b: 1 }) + g(q, 274, "Y", { a: "middle", b: 1 });
r += g(q + 34, 240, n.S + " kVA  Z " + e(n.z) + " %", { b: 1 }) + g(q + 34, 256, d(n.V1) + " kV / " + f(n.V2) + " V", { s: 10 }) + g(q + 34, 270, "I " + d(n.I1) + " A / " + f(n.I2) + " A", { s: 10 });
r += h(q - 24, 266, q - 50, 266) + h(q - 50, 266, q - 50, 284) + h(q - 58, 284, q - 42, 284) + h(q - 55, 288, q - 45, 288) + h(q - 52, 292, q - 48, 292);
r += h(q, 290, q, 340);
r += '<rect x="' + (q - 13) + '" y="340" width="26" height="26" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + g(q, 358, "DJ", { a: "middle", b: 1 }) + g(q + 20, 357, "geral BT " + (n.InBT || "?") + " A, ≥ " + d(n.Icc2 / 1000) + " kA", { s: 10 });
r += h(q, 366, q, 410) + h(40, 410, 420, 410, "#1d2733", 4) + g(q + 12, 402, "QGBT " + f(n.V2) + " V — Icc " + e(n.Icc2 / 1000) + " kA", { b: 1 });
[80, 180, 280, 380].forEach(function (s) { r += h(s, 410, s, 450) + '<path d="M' + s + " 468 L" + (s - 8) + ' 452" stroke="#1d2733" stroke-width="1.6" fill="none"/>' + h(s, 468, s, 490); });
r += g(230, 508, "alimentadores (ferramenta Quadro de cargas)", { a: "middle", s: 10 });
return i(o, p, r);
}
function l(n) {
var o = [], p = [], q = [];
function r(T, U, V, W, X, Y, Z, _) { o.push({ base: [[T, X], [U, X], [U, Y], [T, Y]], y0: V, y1: W, cor: Z, opacidade: _ == null ? 1 : _, grupo: "concreto" }); }
function s(T, U, V, W, X, Y) { o.push({ tipo: "cilindro", cx: T, cz: U, r: V, y0: W, y1: X, cor: Y, grupo: "concreto" }); }
var t = Math.pow(Math.max(n.S, 45) / 225, 0.28), u = 110 * t, v = 110 * t, w = 75 * t;
var x = ["#c0392b", "#2c3e50", "#8e44ad"], y, z;
function A(T, U, V) {
r(T - u / 2, T + u / 2, U + 8, U + 8 + v, V - w / 2, V + w / 2, "#5d7384");
r(T - u / 2 + 6, T - u / 2 + 12, U, U + 8, V - w / 2, V + w / 2, "#333333"); r(T + u / 2 - 12, T + u / 2 - 6, U, U + 8, V - w / 2, V + w / 2, "#333333");
for (y = 0; y < 6; y++) { var W = T - u / 2 + 10 + y * (u - 20) / 5; r(W - 2, W + 2, U + 20, U + v - 6, V + w / 2, V + w / 2 + 12 * t, "#8aa0b0"); }
for (y = 0; y < 3; y++) { z = T - u / 4 + y * u / 4; s(z, V - w / 4, 4 * t, U + 8 + v, U + 8 + v + 28 * t, "#a0522d"); s(z, V + w / 5, 3 * t, U + 8 + v, U + 8 + v + 12 * t, "#d9d9d9"); }
return { mt: function (X) { return [T - u / 4 + X * u / 4, U + 8 + v + 28 * t, V - w / 4]; }, bt: function (X) { return [T - u / 4 + X * u / 4, U + 8 + v + 12 * t, V + w / 5]; } };
}
if (n.tipo === "poste") {
s(0, -w, 16, 0, 1100, "#b0b0ab");
r(-110, 110, 990, 1000, -w - 6, -w + 6, "#6b4f34");
r(-u / 2 - 10, u / 2 + 10, 700, 706, -w - 4, w / 2, "#555555");
var B = A(0, 706, 0);
for (y = 0; y < 3; y++) {
z = -90 + y * 90;
s(z, -w, 5, 1000, 1025, "#8fa9bb");
r(z - 3, z + 3, 940, 975, -w + 8, -w + 16, "#d9d9d9");
p.push({ pontos: [[z - 250, 1032, -w], [z, 1027, -w], [z, 975, -w + 12]], phi: 10, cor: x[y], grupo: "aco", etapa: 1 });
var C = B.mt(y); p.push({ pontos: [[z, 940, -w + 12], [C[0], 900, C[2]], C], phi: 10, cor: x[y], grupo: "aco", etapa: 2 });
var D = B.bt(y); p.push({ pontos: [D, [D[0], D[1] + 30, D[2] + 20], [-30 + y * 30, 660, w / 2 + 10], [-30 + y * 30, 0, w / 2 + 10]], phi: 14, cor: x[y], grupo: "aco", etapa: 3 });
}
p.push({ pontos: [[20, 706, -w + 8], [20, 0, -w + 18], [20, -40, -w + 18], [220, -40, -w + 18]], phi: 12, cor: "#27ae60", grupo: "aco", etapa: 4 });
q.push({ x: 0, y: 706 + v + 90, z: w, texto: n.S + " kVA", escala: 0.7, grupo: "solo" });
return { solidos: o, barras: p, rotulos: q, etapas: 5, alturaPeca: 1100, solo: { x: 300, z: 200, y: 0, prof: 0.6 }, cargas: [] };
}
var E = n.tipo === "abrigada", F = n.protecao === "disjuntor" ? 3 : 1;
var G = F * 100 + u + 260, H = Math.max(w + 160, 260), I = 290, J = -G / 2;
r(J, -J, -10, 0, -H / 2, H / 2, "#c9c4ba");
if (E) {
r(J - 12, -J + 12, 0, I, -H / 2 - 12, -H / 2, "#d8cfc2", 0.9);
r(J - 12, J, 0, I, -H / 2, H / 2, "#d8cfc2", 0.45); r(-J, -J + 12, 0, I, -H / 2, H / 2, "#d8cfc2", 0.45);
var K = n.vent ? Math.min(140, Math.sqrt(n.vent.entrada) * 100) : 60;
for (y = 0; y < 4; y++) { r(-J - 2, -J + 14, 20 + y * 9, 24 + y * 9, -K / 2, K / 2, "#4a5158"); r(J - 14, J + 2, I - 70 + y * 9, I - 66 + y * 9, -K / 2, K / 2, "#4a5158"); }
} else {
for (y = 0; y <= 10; y++) { z = J + y * G / 10; s(z, -H / 2, 2.5, 0, 180, "#7f8c8d"); s(z, H / 2, 2.5, 0, 180, "#7f8c8d"); }
[-H / 2, H / 2].forEach(function (T) { [90, 170].forEach(function (U) { p.push({ pontos: [[J, U, T], [-J, U, T]], phi: 6, cor: "#7f8c8d", grupo: "aco", etapa: 0 }); }); });
}
var L = J + 70, M = n.protecao === "disjuntor" ? ["Seccionamento", "Medição", "Disjuntor MT"] : ["Seccionadora"];
for (y = 0; y < F; y++) {
r(L - 45, L + 45, 0, 220, -H / 2 + 5, -H / 2 + 95, y === F - 1 && n.protecao === "disjuntor" ? "#7c99ad" : "#9fb3c2");
r(L - 12, L + 12, 130, 160, -H / 2 + 95, -H / 2 + 97, "#1b4f8a");
if (n.protecao === "disjuntor" && y === F - 1) r(L - 20, L + 20, 170, 185, -H / 2 + 95, -H / 2 + 98, "#27ae60");
q.push({ x: L, y: 240 + (y % 2) * 22, z: -H / 2 + 100, texto: M[y], escala: 0.55, grupo: "solo" });
L += 100;
}
var N = A(L + u / 2 + 20, 0, -H / 2 + w / 2 + 30);
var O = L - 100;
for (y = 0; y < 3; y++) {
var P = -H / 2 + 30 + y * 14;
p.push({ pontos: [[J - 40, I - 20 + y * 4, P], [J + 70, 225, P], [O, 225 + y * 4, P]], phi: 16, cor: x[y], grupo: "aco", etapa: 1 });
var Q = N.mt(y);
p.push({ pontos: [[O + 20 + y * 4, 210, P], [O + 45, 5 + y * 4, P], [Q[0] - u / 2 - 5, 5 + y * 4, Q[2]], [Q[0] - u / 2 - 5, Q[1] + 25, Q[2]], Q], phi: 16, cor: x[y], grupo: "aco", etapa: 2 });
var R = N.bt(y), S = -J - 45;
p.push({ pontos: [R, [R[0], R[1] + 24 + y * 4, R[2]], [S, R[1] + 24 + y * 4, R[2] + y * 6], [S, 200, H / 2 - 40 + y * 6]], phi: 22, cor: x[y], grupo: "aco", etapa: 3 });
}
r(-J - 70, -J - 10, 0, 200, H / 2 - 70, H / 2 - 10, "#d5dbe1");
q.push({ x: -J - 40, y: 225, z: H / 2 - 10, texto: "QGBT " + (n.InBT || "?") + " A", escala: 0.55, grupo: "solo" });
q.push({ x: N.mt(1)[0], y: v + 90, z: N.mt(1)[2], texto: n.S + " kVA", escala: 0.65, grupo: "solo" });
p.push({ pontos: [[J + 10, 30, -H / 2 + 8], [-J - 10, 30, -H / 2 + 8]], phi: 16, cor: "#27ae60", grupo: "aco", etapa: 4 });
return { solidos: o, barras: p, rotulos: q, etapas: 5, alturaPeca: I, cargas: [] };
}
var m = { coordenograma: j, unifilar: k, cena: l };
a.EleSubDesenho = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
