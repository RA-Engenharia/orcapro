/*RA:93facbcf06cfe184140fb7e20db23767:0ea1f2913fc30d133519eb6760be9c9b*/
(function (a) {
"use strict";
function b(p) { return String(p == null ? "" : p).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(p) { return (Math.round(p * 10) / 10).toFixed(1).replace(".", ","); }
function d(p) { return (Math.round(p * 100) / 100).toFixed(2).replace(".", ","); }
var e = { ok: "#1f9d55", atencao: "#e67e22", falha: "#d93025", pendente: "#8a8f98" };
function f(p) { return p && p.cor ? p.cor : "#8a8f98"; }
function g(p, q, r, s) { s = s || {}; return '<text x="' + p + '" y="' + q + '" font-size="' + (s.s || 11) + '" text-anchor="' + (s.a || "start") + '" fill="' + (s.c || "#1d2733") + '"' + (s.b ? ' font-weight="bold"' : "") + ">" + b(r) + "</text>"; }
function h(p, q, r, s, t, u, v) { return '<line x1="' + p + '" y1="' + q + '" x2="' + r + '" y2="' + s + '" stroke="' + (t || "#1d2733") + '" stroke-width="' + (u || 1.5) + '"' + (v ? ' stroke-dasharray="' + v + '"' : "") + "/>"; }
function i(p, q) { return h(p, q, p, q + 6) + '<path d="M' + p + " " + (q + 24) + " L" + (p - 8) + " " + (q + 8) + '" stroke="#1d2733" stroke-width="1.8" fill="none"/>' + h(p, q + 24, p, q + 30) + '<circle cx="' + p + '" cy="' + (q + 6) + '" r="2" fill="#1d2733"/>'; }
function j(p, q, r) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + p + " " + q + '" width="100%" style="max-width:' + p + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + r + "</svg>"; }
function k(p) {
var q = p.itens ? p.itens : [{ nome: "Circuito", fases: p.e.sistema === "FN" ? "F+N" : "", r: p }];
var r = 118, s = Math.max(420, 80 + r * q.length), t = 360, u = "", v = s / 2;
var w = p.alimentador;
u += g(10, 18, p.itens ? "Diagrama unifilar do quadro" : "Diagrama unifilar", { b: 1, s: 13 });
if (w) {
u += h(v, 30, v, 46) + i(v, 46) + h(v, 76, v, 128);
u += g(v + 14, 62, w.In + " A  " + (w.iccFim != null && p.e.iccOrig > 0 ? "(Icn ≥ " + c(p.e.iccOrig) + " kA)" : ""), { s: 10 });
u += g(v + 14, 98, w.condutores, { s: 10 }) + g(v + 14, 111, c(w.e.L) + " m  ΔV " + d(w.dv) + " %", { s: 10, c: f(w) });
} else u += h(v, 30, v, 128);
var x = q.map(function (y, z) { return 60 + r * z + (s - 80 - r * q.length) / 2 + 18; });
u += h(Math.min(v, x[0]) - 20, 128, Math.max(v, x[x.length - 1]) + 20, 128, "#1d2733", 4);
if (p.iccQuadro != null) u += g(Math.min(v, x[0]) - 20, 121, "Barramento " + p.V + " V — Icc " + d(p.iccQuadro) + " kA", { s: 10 });
q.forEach(function (y, z) {
var A = x[z], B = y.r;
u += h(A, 128, A, 140) + i(A, 140) + h(A, 170, A, 262, f(B), 2);
if (!B.ok) { u += g(A, 280, "não calculado", { a: "middle", c: e.falha }); return; }
u += g(A + 7, 158, B.In + " A " + (B.e.curva || ""), { s: 10 });
u += '<g transform="translate(' + (A - 4) + ',258) rotate(-90)">' + g(0, 0, B.condutores, { s: 9 }) + "</g>";
u += B.e.uso === "motor" ? '<circle cx="' + A + '" cy="276" r="13" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + g(A, 280, "M", { a: "middle", b: 1 }) : '<rect x="' + (A - 12) + '" y="262" width="24" height="20" fill="none" stroke="#1d2733" stroke-width="1.5"/>';
u += g(A, 304, String(y.nome).slice(0, 18), { a: "middle", b: 1, s: 10 });
u += g(A, 317, c(B.S_kVA) + " kVA " + (y.fases || ""), { a: "middle", s: 10 });
u += g(A, 330, "ΔV " + d(B.dvTotal) + " %", { a: "middle", s: 10, c: f(B) });
});
return j(s, t, u);
}
function l(p) {
var q = p.In, r = p.secao * p.nCabos, s = 115, t = { B: [3, 5], C: [5, 10], D: [10, 20] }[p.e.curva] || [5, 10];
var u = 560, v = 360, w = 56, x = 40, y = 28, z = 16;
var A = q, B = Math.max(q * 100, (p.e.iccOrig > 0 ? p.e.iccOrig * 1000 : 0) * 2), C = 0.01, D = 10000;
function E(M) { return w + (Math.log(M / A) / Math.log(B / A)) * (u - w - z); }
function F(M) { return y + (1 - Math.log(M / C) / Math.log(D / C)) * (v - y - x); }
var G = g(10, 18, "Tempo × corrente — disjuntor " + q + " A curva " + p.e.curva + " e cabo " + p.condutores, { b: 1, s: 12 }), H;
for (H = Math.pow(10, Math.ceil(Math.log(A) / Math.LN10)); H <= B; H *= 10) G += h(E(H), y, E(H), v - x, "#dde1e6", 1) + g(E(H), v - x + 14, H + " A", { a: "middle", s: 10 });
for (H = C; H <= D * 1.001; H *= 10) G += h(w, F(H), u - z, F(H), "#dde1e6", 1) + g(w - 6, F(H) + 4, H < 1 ? String(H.toFixed(2)).replace(".", ",") : String(Math.round(H)), { a: "end", s: 10 });
G += g(14, y + (v - y - x) / 2, "s", { s: 10 });
var I = [], J;
for (J = 0; J <= 80; J++) { var K = A * Math.pow(B / A, J / 80), L = Math.pow(s * r / K, 2); if (L >= C && L <= D) I.push(E(K).toFixed(1) + "," + F(L).toFixed(1)); }
if (I.length > 1) G += '<polyline points="' + I.join(" ") + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
G += '<rect x="' + E(t[0] * q) + '" y="' + F(0.1) + '" width="' + (E(t[1] * q) - E(t[0] * q)) + '" height="' + (F(C) - F(0.1)) + '" fill="#2d6cdf" fill-opacity="0.18" stroke="#2d6cdf"/>';
G += h(E(1.13 * q), F(3600), E(1.13 * q), F(D), "#2d6cdf", 2) + h(E(1.45 * q), F(3600), E(1.45 * q), F(D), "#2d6cdf", 2, "4 3");
G += '<circle cx="' + E(1.45 * q) + '" cy="' + F(3600) + '" r="4" fill="#2d6cdf"/>';
G += h(E(t[1] * q), F(0.1), E(t[1] * q), y, "#2d6cdf", 1, "2 3");
if (p.e.iccOrig > 0) { G += h(E(p.e.iccOrig * 1000), y, E(p.e.iccOrig * 1000), v - x, "#8e44ad", 1.5, "6 3") + g(E(p.e.iccOrig * 1000) - 4, y + 12, "Icc origem " + c(p.e.iccOrig) + " kA", { a: "end", s: 10, c: "#8e44ad" }); }
if (p.iccMin != null) { G += h(E(Math.max(A, p.iccMin * 1000)), y, E(Math.max(A, p.iccMin * 1000)), v - x, "#16a085", 1.5, "3 3") + g(E(Math.max(A, p.iccMin * 1000)) + 4, y + 26, "Icc mín. no fim " + Math.round(p.iccMin * 1000) + " A", { s: 10, c: "#16a085" }); }
G += '<rect x="' + w + '" y="' + y + '" width="' + (u - w - z) + '" height="' + (v - y - x) + '" fill="none" stroke="#555"/>';
G += h(70, v - 10, 92, v - 10, "#c0392b", 2) + g(96, v - 6, "cabo k²S² (0,1 a 5 s)", { s: 10 }) + '<rect x="190" y="' + (v - 15) + '" width="20" height="10" fill="#2d6cdf" fill-opacity="0.18" stroke="#2d6cdf"/>' + g(214, v - 6, "disparo magnético (" + t[0] + " a " + t[1] + " × In)", { s: 10 }) + g(430, v - 6, "• 1,45 In em 1 h", { s: 10, c: "#2d6cdf" });
return j(u, v, G);
}
function m(p) {
var q = p.itens ? p.itens : [{ nome: "Circuito", r: p }];
var r = q.length, s = 9, t = Math.max(50, r * s + 16), u = 80, v = 18;
var w = [], x = [], y = [];
function z(D, E, F, G, H, I, J, K) { w.push({ base: [[D, H], [E, H], [E, I], [D, I]], y0: F, y1: G, cor: J, opacidade: K == null ? 1 : K, grupo: "concreto" }); }
var A = 90;
z(-t / 2, t / 2, A, A + u, -v / 2, -v / 2 + 1.5, "#cfd6dd");
z(-t / 2, -t / 2 + 1.2, A, A + u, -v / 2, v / 2, "#b8c2cc", 0.6);
z(t / 2 - 1.2, t / 2, A, A + u, -v / 2, v / 2, "#b8c2cc", 0.6);
z(-t / 2, t / 2, A + u - 1.2, A + u, -v / 2, v / 2, "#b8c2cc", 0.6);
z(-t / 2, t / 2, A, A + 1.2, -v / 2, v / 2, "#b8c2cc", 0.6);
var B = [["#c0392b", 58], ["#2c3e50", 53], ["#8e44ad", 48]];
B.forEach(function (D) { z(-t / 2 + 4, t / 2 - 4, A + D[1], A + D[1] + 2, -5, -3.5, D[0]); });
z(-t / 2 + 4, t / 2 - 4, A + 8, A + 10, -5, -3.5, "#2d9cdb"); z(-t / 2 + 4, t / 2 - 4, A + 4, A + 6, -5, -3.5, "#27ae60");
z(-6, 6, A + 64, A + 74, -4, 4, "#34495e");
var C = p.alimentador || (p.itens ? null : p);
x.push({ pontos: [[0, A + u + 40, 0], [0, A + 74, 0]], phi: Math.max(12, Math.sqrt((C ? C.secao : 16)) * 3), cor: C ? C.cor : "#34495e", grupo: "aco", etapa: 0 });
B.forEach(function (D, E) { x.push({ pontos: [[-4 + 4 * E, A + 64, -1], [-4 + 4 * E, A + D[1] + 1, -3]], phi: 8, cor: D[0], grupo: "aco", etapa: 1 }); });
q.forEach(function (D, E) {
var F = -((r - 1) * s) / 2 + E * s, G = D.r, H = G && G.ok;
var I = H ? (G.e.sistema === "FN" ? 1 : (G.e.sistema === "FF" ? 2 : 3)) : 1;
z(F - 3.6, F + 3.6, A + 30, A + 40, -4, -4 + 2 + I * 1.6, "#ecf0f1");
z(F - 1.2, F + 1.2, A + 34, A + 37, -4 + 2 + I * 1.6, -4 + 3.4 + I * 1.6, H ? G.cor : "#d93025");
x.push({ pontos: [[F, A + 40, -2], [F, A + 48, -4]], phi: 6, cor: B[E % 3][0], grupo: "aco", etapa: 2 });
var J = -((r - 1) * s * 1.8) / 2 + E * s * 1.8;
x.push({ pontos: [[F, A + 30, -2], [F, A + 12, -1], [F, A - 4, 0], [J, A - 45, 0], [J, 0, 0]], phi: Math.max(9, Math.sqrt(H ? G.secao * G.nCabos : 2.5) * 3), cor: H ? G.cor : "#d93025", grupo: "aco", etapa: 3 });
if (r <= 8 || E % 2 === 0) y.push({ x: J, y: -8 - (E % 2) * 8, z: 6, texto: String(D.nome).slice(0, 16), escala: 0.45, grupo: "solo" });
});
return { solidos: w, barras: x, rotulos: y, etapas: 4, alturaPeca: A + u, cargas: [], alvoY: A + u / 2 };
}
function n(p) {
var q = 520, r = 280, s = 60, t = 230, u = Math.min(380 / p.P, 180 / Math.max(p.Q1, Math.abs(p.Q2), 1)), v = s + p.P * u;
var w = g(10, 18, "Triângulo de potências", { b: 1, s: 13 }) + h(s, t, v, t, "#1d2733", 2.5) + g((s + v) / 2, t + 16, "P = " + c(p.P) + " kW", { a: "middle" });
w += h(v, t, v, t - p.Q1 * u, "#d93025", 2.5) + h(s, t, v, t - p.Q1 * u, "#d93025", 1.5, "6 4") + g(v + 8, t - p.Q1 * u + 10, "Q antes " + c(p.Q1) + " kvar (fp " + d(p.fp1) + ")", { s: 10, c: "#d93025" });
w += h(s, t, v, t - p.Q2 * u, "#1f9d55", 2) + g(v + 8, t - p.Q2 * u - 4, "Q depois " + c(p.Q2) + " kvar (fp " + d(p.fpFinal) + ")", { s: 10, c: "#1f9d55" });
w += h(v - 14, t - p.Q1 * u, v - 14, t - p.Q2 * u, "#2d6cdf", 4) + g(v - 22, t - (p.Q1 + p.Q2) * u / 2, "banco " + p.banco + " kvar", { a: "end", s: 11, c: "#2d6cdf", b: 1 });
return j(q, r, w);
}
var o = { unifilar: k, curva: l, cena: m, triangulo: n };
a.EleAlimDesenho = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
