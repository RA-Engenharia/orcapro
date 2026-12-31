/*RA:8ead38138a6092d7d1b68afde980b7a9:ed5cc771eb78c81da9c7e9427a28e9e9*/
(function (a) {
"use strict";
function b(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(l) { return (Math.round(l * 10) / 10).toFixed(1).replace(".", ","); }
function d(l) { return String(Math.round(l)); }
function e(l, m, n, o) { o = o || {}; return '<text x="' + l + '" y="' + m + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + b(n) + "</text>"; }
function f(l, m, n) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + l + " " + m + '" width="100%" style="max-width:' + l + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + n + "</svg>"; }
function g(l) { var m = Math.round((1 - Math.min(1, Math.max(0, l))) * 120); return l > 1 ? "#8b1a10" : "hsl(" + m + ",75%,48%)"; }
function h(l) {
var m = l.mapa, n = 560, o = Math.min(460 / m.A, 360 / m.B), p = m.A * o, q = m.B * o, r = (n - p) / 2, s = 34, t = q + 96;
var u = e(10, 18, "Malha em planta e tensão de toque na superfície", { b: 1, s: 13 }), v = m.n, w, x, y = p / (v + 1), z = q / (v + 1);
for (w = 0; w <= v; w++) for (x = 0; x <= v; x++) u += '<rect x="' + (r + w * y).toFixed(1) + '" y="' + (s + x * z).toFixed(1) + '" width="' + (y + 0.6).toFixed(1) + '" height="' + (z + 0.6).toFixed(1) + '" fill="' + g(m.toque[w * (v + 1) + x] / l.Etoque) + '" fill-opacity="0.75"/>';
function A(D) { return r + (D + m.A / 2) * (p - y) / m.A + y / 2; }
function B(D) { return s + (D + m.B / 2) * (q - z) / m.B + z / 2; }
l.G.linhas.forEach(function (D) { u += '<line x1="' + A(D[0]) + '" y1="' + B(D[1]) + '" x2="' + A(D[2]) + '" y2="' + B(D[3]) + '" stroke="#1d2733" stroke-width="1.6"/>'; });
l.hastes.forEach(function (D) { u += '<circle cx="' + A(D[0]) + '" cy="' + B(D[1]) + '" r="4" fill="#fff" stroke="#1d2733" stroke-width="2"/>'; });
var C = s + q + 20;
for (w = 0; w <= 20; w++) u += '<rect x="' + (r + w * 10) + '" y="' + C + '" width="10" height="10" fill="' + g(w / 20) + '"/>';
u += e(r, C + 24, "0 V", { s: 10 }) + e(r + 210, C + 24, d(l.Etoque) + " V (tolerável)", { s: 10, a: "end" }) + e(r + p, C + 9, c(l.Lx) + " × " + c(l.Ly) + " m", { a: "end", s: 11, b: 1 });
u += e(r, C + 40, "○ haste   — condutor. Vermelho escuro: acima do tolerável. Forma por fontes pontuais; escala pela IEEE 80.", { s: 10, c: "#555" });
return f(n, t, u);
}
function i(l) {
var m = 520, n = 230, o = [["Toque (malha) Em", l.Em, l.Etoque], ["Passo Es", l.Es, l.Epasso], ["GPR (elevação da malha)", l.GPR, l.Etoque]], p = 0, q;
o.forEach(function (w) { p = Math.max(p, w[1], w[2]); });
var r = e(10, 18, "Tensões calculadas × toleráveis", { b: 1, s: 13 }), s = 40, t = 300 / p;
for (q = 0; q < o.length; q++) {
var u = o[q], v = u[1] <= u[2];
r += e(10, s + 10, u[0], { s: 11 }) + '<rect x="160" y="' + s + '" width="' + Math.max(1, u[1] * t) + '" height="14" fill="' + (q === 2 ? "#5d7384" : (v ? "#1f9d55" : "#d93025")) + '"/>' + e((q < 2 && u[2] >= u[1] && (u[2] - u[1]) * t < 50 ? 166 + u[2] * t : 166 + u[1] * t), s + 11, d(u[1]) + " V", { s: 10 });
if (q < 2) r += '<line x1="' + (160 + u[2] * t) + '" y1="' + (s - 4) + '" x2="' + (160 + u[2] * t) + '" y2="' + (s + 24) + '" stroke="#1d2733" stroke-width="2" stroke-dasharray="3 2"/>' + e(160 + u[2] * t, s + 36, "tolerável " + d(u[2]) + " V", { s: 10, a: "middle" });
s += 60;
}
return f(m, n, r);
}
function j(l) {
var m = [], n = [], o = [], p = l.mapa, q = p.A * 100, r = p.B * 100, s = p.n, t, u;
var v = l.h * 100;
var w = 2, x = Math.max(q, r) * 0.12;
for (t = 0; t < s; t += w) for (u = 0; u < s; u += w) {
var y = 0, z = 0; for (var A = t; A <= t + w && A <= s; A++) for (var B = u; B <= u + w && B <= s; B++) { y += p.toque[A * (s + 1) + B]; z++; }
y = y / z / l.Etoque;
var C = -q / 2 + q * t / s, D = -q / 2 + q * Math.min(s, t + w) / s, E = -r / 2 + r * u / s, F = -r / 2 + r * Math.min(s, u + w) / s, G = v + 60 + x * Math.min(1.4, y);
m.push({ base: [[C, E], [D, E], [D, F], [C, F]], y0: G, y1: G + 3, cor: g(y), opacidade: 0.82, grupo: "solo" });
}
l.G.linhas.forEach(function (H) { n.push({ pontos: [[H[0] * 100, 0, H[1] * 100], [H[2] * 100, 0, H[3] * 100]], phi: Math.max(20, Math.min(q, r) * 0.04), cor: "#b87333", grupo: "aco", etapa: 0 }); });
l.hastes.forEach(function (H) { n.push({ pontos: [[H[0] * 100, 0, H[1] * 100], [H[0] * 100, -l.Lr * 100, H[1] * 100]], phi: Math.max(30, Math.min(q, r) * 0.06), cor: "#8b4513", grupo: "aco", etapa: 1 }); });
o.push({ x: q / 2, y: v + x + 120, z: r / 2, texto: "Rg " + c(l.Rg) + " Ω · GPR " + d(l.GPR) + " V", escala: 0.8, grupo: "solo" });
return { solidos: m, barras: n, rotulos: o, etapas: 2, alturaPeca: v + x, cargas: [] };
}
var k = { planta: h, barras: i, cena: j, cor: g };
a.EleAterrDesenho = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
