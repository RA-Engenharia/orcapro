/*RA:cf7307e7f3c8044a3b03d9619c39e696:eb3eafa71a5e508bd1772728d5569961*/
(function (a) {
"use strict";
function b(n, o, p) { return n + " " + (n === 1 ? o : p); }
function c(n) { return String(n == null ? "" : n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(n, o, p, q) { q = q || {}; return '<text x="' + n + '" y="' + o + '" font-size="' + (q.s || 11) + '" text-anchor="' + (q.a || "start") + '" fill="' + (q.c || "#1d2733") + '"' + (q.b ? ' font-weight="bold"' : "") + ">" + c(p) + "</text>"; }
function e(n, o, p, q, r, s) { return '<line x1="' + n + '" y1="' + o + '" x2="' + p + '" y2="' + q + '" stroke="' + (r || "#1d2733") + '" stroke-width="' + (s || 1.5) + '"/>'; }
function f(n, o, p, q, r, s) { return '<rect x="' + n + '" y="' + o + '" width="' + p + '" height="' + q + '" fill="' + (r || "none") + '" stroke="' + (s || "#1d2733") + '"/>'; }
function g(n, o, p) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + " " + o + '" width="100%" style="max-width:' + n + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + p + "</svg>"; }
var h = { panel: "#2d6cdf", switch: "#1f7a4c", org: "#c9ced4", dio: "#d9822b", pdu: "#4d5a66", ups: "#7b3f98", livre: "#ffffff" };
function i(n) {
var o = n.andares.length, p = 640, q = 70 + o * 58, r, s = d(10, 18, "Topologia: sala principal, salas de telecomunicações e pontos", { b: 1, s: 13 });
var t = 40, u = q - 20;
s += e(t, 40, t, u, n.temFibra ? h.dio : h.panel, 3) + d(t, 34, n.temFibra ? "backbone óptico" : "backbone UTP", { a: "middle", s: 10 });
for (r = 0; r < o; r++) {
var v = n.andares[o - 1 - r], w = 48 + r * 58;
s += e(t, w + 18, 70, w + 18, n.temFibra ? h.dio : h.panel, 2);
s += f(70, w, 190, 38, v.principal ? "#fdf1de" : "#eaf0f7") + d(165, w + 15, v.nome + (v.principal ? " (sala principal)" : ""), { a: "middle", b: 1, s: 11 }) + d(165, w + 30, "rack " + (v.racks > 1 ? v.racks + " × " : "") + v.rack + "U · " + b(v.switches, "switch", "switches"), { a: "middle", s: 10 });
s += e(260, w + 19, 300, w + 19, h.panel, 2) + d(280, w + 14, "≤ " + Math.round(v.p.dmax) + " m", { a: "middle", s: 9 });
s += f(300, w, 330, 38, "#fff") + d(308, w + 15, v.enlaces + " enlaces: " + v.p.pontos + " pontos, " + v.p.cameras + " câmeras, " + v.p.aps + " Wi-Fi", { s: 10 }) +
d(308, w + 30, b(v.caixas, "caixa", "caixas") + " de cabo · calha " + (v.calha ? v.calha[0] + " × " + v.calha[1] + " mm" : "a dividir"), { s: 10 });
}
return g(p, q, s);
}
function j(n, o) {
var p = [], q;
for (q = 0; q < n.dio; q++) p.push({ t: "dio", n: "DIO óptico" });
for (q = 0; q < n.distrib; q++) { p.push({ t: "switch", n: "Switch de distribuição" }); p.push({ t: "org", n: "Organizador" }); }
var r = Math.max(n.panels, n.switches);
for (q = 0; q < r; q++) {
if (q < n.panels) { p.push({ t: "panel", n: "Patch panel " + (q + 1) }); p.push({ t: "org", n: "Organizador" }); }
if (q < n.switches) { p.push({ t: "switch", n: "Switch " + (q + 1) }); p.push({ t: "org", n: "Organizador" }); }
}
if (n.nvr) { p.push({ t: "dio", n: "Gravador (NVR)" }); p.push({ t: "dio", n: "Gravador (NVR)" }); }
for (q = 0; q < n.racks; q++) {
p.push({ t: "pdu", n: "Régua de tomadas" });
if (o) { p.push({ t: "ups", n: "Nobreak" }); p.push({ t: "ups", n: "Nobreak" }); }
}
return p;
}
function k(n) {
var o = 660, p = Math.min(n.andares.length, 6), q, r, s = 3, t = 200, u = 0, v = "", w = d(10, 18, "Elevação dos racks (cada faixa é 1U)", { b: 1, s: 13 });
var x = [];
for (q = 0; q < p; q++) x.push(Math.min(n.andares[q].uFinal, 44) * 9 + 30);
var y = 30;
for (q = 0; q < p; q += s) {
var z = Math.max.apply(null, x.slice(q, q + s));
for (r = q; r < Math.min(p, q + s); r++) {
var A = n.andares[r], B = 10 + (r - q) * (t + 15), C = j(A, n.e.nobreak), D = Math.min(A.rack * A.racks, 44);
v += d(B, y + 12, A.nome + " — " + (A.racks > 1 ? A.racks + " × " : "") + A.rack + "U", { b: 1, s: 11 }) + f(B, y + 18, t - 20, D * 9, "#f1f3f5");
var E; for (E = 0; E < Math.min(C.length, D); E++) v += f(B + 2, y + 18 + E * 9 + 0.5, t - 24, 8, h[C[E].t], "#8a949e") + d(B + 6, y + 18 + E * 9 + 7, C[E].n, { s: 7, c: C[E].t === "org" ? "#1d2733" : "#fff" });
if (C.length > D) v += d(B, y + 30 + D * 9, "continua no 2º rack", { s: 9 });
}
y += z + 8; u = y;
}
if (n.andares.length > p) v += d(10, u + 12, "Mais " + (n.andares.length - p) + " pavimento(s): ver a tabela.", { s: 10 });
return g(o, u + 18, w + v);
}
function l(n) {
var o = 300, p = [], q = [], r = [], s, t, u = n.andares.length, v = 1200, w = 800;
var x = -v / 2 + 80, y = -w / 2 + 80;
for (s = 0; s < u; s++) {
var z = n.andares[s], A = s * o;
p.push({ base: [[-v / 2, -w / 2], [v / 2, -w / 2], [v / 2, w / 2], [-v / 2, w / 2]], y0: A - 12, y1: A, cor: "#cfd6dd", opacidade: 0.35, grupo: "concreto" });
var B = Math.min(z.rack, 44) * 4.45 + 10;
p.push({ base: [[x - 30, y - 40], [x + 30, y - 40], [x + 30, y + 40], [x - 30, y + 40]], y0: A, y1: A + B, cor: "#2b3440", grupo: "concreto" });
var C = Math.min(z.enlaces, 40), D = Math.ceil(Math.sqrt(C * v / w)), E = Math.ceil(C / D);
for (t = 0; t < C; t++) {
var F = -v / 2 + (v / (D + 1)) * (t % D + 1), G = -w / 2 + (w / (E + 1)) * (Math.floor(t / D) + 1);
q.push({ pontos: [[x, A + 250, y], [F, A + 250, y], [F, A + 250, G], [F, A + 40, G]], phi: 25, cor: "#2d6cdf", grupo: "aco", etapa: 2 });
p.push({ base: [[F - 8, G - 4], [F + 8, G - 4], [F + 8, G + 4], [F - 8, G + 4]], y0: A + 30, y1: A + 42, cor: "#1f7a4c", grupo: "concreto" });
}
q.push({ pontos: [[x, A + B, y], [x, A + 250, y]], phi: 120, cor: "#2d6cdf", grupo: "aco", etapa: 2 });
r.push({ x: v / 2, y: A + 60, z: w / 2, texto: z.nome + " · " + z.enlaces + " enlaces", escala: 0.7, grupo: "solo" });
}
if (u > 1) q.push({ pontos: [[x - 20, 30, y], [x - 20, (u - 1) * o + 30, y]], phi: 90, cor: n.temFibra ? "#d9822b" : "#2d6cdf", grupo: "aco", etapa: 1 });
return { solidos: p, barras: q, rotulos: r, etapas: 3, alturaPeca: u * o, cargas: [] };
}
var m = { topologia: i, racks: k, unidades: j, cena: l };
a.EleCabDesenho = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
