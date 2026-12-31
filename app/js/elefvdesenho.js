/*RA:1712f16cb26a03127b47adcbb5441d5a:97582e368f3b66bf306a695c329a4256*/
(function (a) {
"use strict";
function b(r, s, t) { return r + " " + (r === 1 ? s : t); }
function c(r) { return String(r == null ? "" : r).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(r) { return (Math.round(r * 10) / 10).toFixed(1).replace(".", ","); }
function e(r) { return (Math.round(r * 100) / 100).toFixed(2).replace(".", ","); }
function f(r, s, t, u) { u = u || {}; return '<text x="' + r + '" y="' + s + '" font-size="' + (u.s || 11) + '" text-anchor="' + (u.a || "start") + '" fill="' + (u.c || "#1d2733") + '"' + (u.b ? ' font-weight="bold"' : "") + ">" + c(t) + "</text>"; }
function g(r, s, t, u, v, w, x) { return '<line x1="' + r + '" y1="' + s + '" x2="' + t + '" y2="' + u + '" stroke="' + (v || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"' + (x ? ' stroke-dasharray="' + x + '"' : "") + "/>"; }
function h(r, s, t, u, v, w) { return '<rect x="' + r + '" y="' + s + '" width="' + t + '" height="' + u + '" fill="' + (v || "none") + '" stroke="' + (w || "#1d2733") + '"/>'; }
function i(r, s, t) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r + " " + s + '" width="100%" style="max-width:' + r + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + t + "</svg>"; }
var j = ["#1f4e8c", "#8c3b1f", "#1f7a4c", "#6b3fa0", "#a07a12", "#126e82", "#9b2743", "#4d5a66"];
function k(r) { return j[r % j.length]; }
function l(r) {
var s = r.telhado, t = r.e, u = [], v;
var w = s ? s.mw : 1.13, x = s ? s.mh : 2.28, y = s ? s.gap : 0.02;
var z = s && s.cols > 0 ? s.cols : Math.ceil(Math.sqrt(r.n * 2)), A = s ? s.passo : x + y;
var B = Math.ceil(r.n / z), C = s ? s.capacidade : r.n;
var D = s ? t.rl : z * (w + y) + 1, E = s ? t.rw : B * A + 1, F = s ? t.margem : 0.5;
for (v = 0; v < Math.min(r.n, C); v++) {
var G = Math.floor(v / z), H = v % z; if (G % 2) H = z - 1 - H;
u.push({ x: -D / 2 + F + H * (w + y), z: -E / 2 + F + G * A, w: w, h: s ? s.proj : x, s: Math.floor(v / r.ns), i: v });
}
return { itens: u, rl: D, rw: E, fora: r.n - u.length, mh: x };
}
function m(r) {
var s = l(r), t = 600, u = Math.min(520 / s.rl, 360 / s.rw), v = 40, w = 36, x = w + s.rw * u + 70;
function y(D) { return v + (D + s.rl / 2) * u; } function z(D) { return w + (D + s.rw / 2) * u; }
var A = f(10, 18, "Planta do telhado: " + b(r.n, "módulo", "módulos") + " em " + b(r.nstr, "string", "strings") + " de " + r.ns, { b: 1, s: 13 });
A += h(y(-s.rl / 2), z(-s.rw / 2), s.rl * u, s.rw * u, "#f1f3f5");
s.itens.forEach(function (D) {
A += h(y(D.x), z(D.z), D.w * u, D.h * u, k(D.s), "#fff");
if (D.w * u > 16) A += f(y(D.x + D.w / 2), z(D.z + D.h / 2) + 3, "S" + (D.s + 1), { a: "middle", s: 9, c: "#fff" });
});
A += f(y(0), z(s.rw / 2) + 16, d(s.rl) + " m", { a: "middle", b: 1 }) + f(y(-s.rl / 2) - 6, z(0), d(s.rw) + " m", { a: "end", b: 1 });
if (!r.telhado) A += f(10, x - 8, "Arranjo esquemático: informe o telhado e o tamanho do módulo para posicionar de verdade.", { s: 10, c: "#b45309" });
else if (s.fora > 0) A += f(10, x - 8, (s.fora === 1 ? "Não cabe " : "Não cabem ") + b(s.fora, "módulo", "módulos") + " nesta área.", { s: 11, c: "#d93025", b: 1 });
var B, C = 10;
for (B = 0; B < Math.min(r.nstr, 8); B++) { A += h(C, x - 36, 10, 10, k(B), k(B)) + f(C + 14, x - 27, "S" + (B + 1), { s: 10 }); C += 52; }
return i(t, x, A);
}
function n(r) {
var s = 660, t = r.e, u = Math.min(r.mppts, 6), v, w, x = [], y = f(10, 18, "Diagrama unifilar", { b: 1, s: 13 });
for (v = 0; v < u; v++) x.push([]);
for (v = 0; v < r.nstr; v++) if (v % r.mppts < u) x[v % r.mppts].push(v + 1);
var z = 38, A = [], B = x.map(function (M) { return Math.max(48, Math.min(M.length, 4) * 24 + 8); });
for (v = 0; v < u; v++) {
var C = x[v], D = Math.min(C.length, 4), E = z + B[v] / 2, F = E - (D - 1) * 12;
for (w = 0; w < D; w++) {
var G = F + w * 24;
y += h(10, G - 10, 92, 20, "#eaf0f7") + f(56, G + 4, "S" + C[w] + ": " + r.ns + " mód.", { a: "middle", s: 10 }) + g(102, G, 150, G);
if (r.precisaFusivel && r.fusivel) y += h(114, G - 5, 18, 10, "#fff") + f(123, G - 7, r.fusivel + " A", { a: "middle", s: 8 });
if (D > 1) y += g(150, G, 150, E);
}
if (C.length > D) y += f(56, F + D * 24 - 6, "… mais " + (C.length - D), { a: "middle", s: 8 });
y += g(150, E, 176, E) + h(176, E - 18, 74, 36, "#fff") + f(213, E - 3, "DPS CC", { a: "middle", s: 10, b: 1 }) + f(213, E + 11, "Uc ≥ " + Math.ceil(r.uc) + " V", { a: "middle", s: 8 });
y += g(250, E, 264, E) + h(264, E - 18, 60, 36, "#fff") + f(294, E - 3, "Seccion.", { a: "middle", s: 10, b: 1 }) + f(294, E + 11, "MPPT " + (v + 1), { a: "middle", s: 8 });
y += g(324, E, 350, E);
A.push(E); z += B[v] + 6;
}
var H = Math.max(190, z + 46), I = (A[0] + A[A.length - 1]) / 2, J = A[0] - 22, K = A[A.length - 1] + 22;
y += h(350, J, 84, K - J, "#fff") + f(392, I - 4, "Inversor", { a: "middle", s: 10, b: 1 }) + f(392, I + 11, d(t.pac) + " kW", { a: "middle", s: 9 });
function L(M, N, O, P) { return h(M, I - 22, N, 44, "#fff") + f(M + N / 2, I - 4, O, { a: "middle", s: 10, b: 1 }) + f(M + N / 2, I + 11, P, { a: "middle", s: 9 }); }
y += g(434, I, 462, I) + L(462, 88, "Disjuntor", r.ca.In + " A + DPS") + g(550, I, 576, I) + L(576, 70, "Quadro", "rede");
y += f(10, H - 22, "CC: " + t.secdc + " mm² solar · CA: " + r.ca.condutores, { s: 10 });
y += f(10, H - 8, "Molduras e estrutura aterradas no barramento da instalação." + (r.mppts > u ? " Mais " + (r.mppts - u) + " MPPT(s) iguais." : ""), { s: 10 });
return i(s, H, y);
}
function o(r) {
var s = 560, t = 240, u, v = a.EleFv ? a.EleFv.MESES : ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var w = Math.max(r.meta, Math.max.apply(null, r.mensal)) * 1.15 || 1, x = 40, y = t - 30, z = t - 70;
var A = f(10, 18, "Geração estimada por mês (kWh)", { b: 1, s: 13 });
A += g(x, y, s - 10, y, "#7f8c8d");
for (u = 0; u < 12; u++) {
var B = r.mensal[u] / w * z, C = x + 6 + u * 42;
A += h(C, y - B, 30, B, "#e0a100", "#b58100") + f(C + 15, y - B - 4, String(Math.round(r.mensal[u])), { a: "middle", s: 9 }) + f(C + 15, y + 14, v[u], { a: "middle", s: 10 });
}
if (r.meta > 0) { var D = y - r.meta / w * z; A += g(x, D, s - 10, D, "#2d6cdf", 1.6, "5 3") + f(s - 10, D - 4, "a compensar " + Math.round(r.meta) + " kWh", { a: "end", s: 10, c: "#2d6cdf" }); }
return i(s, t, A);
}
function p(r) {
var s = l(r), t = r.telhado, u = 300, v = [], w = [], x = [], y = s.rl * 50, z = s.rw * 50;
var A = t ? t.beta * Math.PI / 180 : 0, B = A > 0 ? s.mh * Math.sin(A) * 100 : 0;
v.push({ base: [[-y, -z], [y, -z], [y, z], [-y, z]], y0: 0, y1: u, cor: "#cfd6dd", opacidade: 0.5, grupo: "concreto" });
s.itens.forEach(function (D) {
var E = D.x * 100, F = (D.x + D.w) * 100, G = D.z * 100, H = (D.z + D.h) * 100, I = k(D.s);
if (!(B > 0)) { v.push({ base: [[E, G], [F, G], [F, H], [E, H]], y0: u + 6, y1: u + 10, cor: I, grupo: "concreto" }); return; }
var J = u + 10, K = J + B;
w.push({ pontos: [[E, J, H], [F, J, H], [F, K, G], [E, K, G], [E, J, H]], phi: 60, cor: I, grupo: "aco", etapa: 2 });
var L; for (L = 1; L <= 3; L++) { var M = L / 4; w.push({ pontos: [[E, J + B * M, H + (G - H) * M], [F, J + B * M, H + (G - H) * M]], phi: 40, cor: I, grupo: "aco", etapa: 2 }); }
w.push({ pontos: [[E + 5, u, G], [E + 5, K, G]], phi: 30, cor: "#7f8c8d", grupo: "aco", etapa: 1 });
w.push({ pontos: [[F - 5, u, G], [F - 5, K, G]], phi: 30, cor: "#7f8c8d", grupo: "aco", etapa: 1 });
});
if (!(B > 0)) {
var C = {};
s.itens.forEach(function (D) {
if (C[D.z]) return; C[D.z] = 1;
var E = s.itens.filter(function (H) { return H.z === D.z; });
var F = Math.min.apply(null, E.map(function (H) { return H.x; })) * 100, G = Math.max.apply(null, E.map(function (H) { return H.x + H.w; })) * 100;
[0.22, 0.78].forEach(function (H) { var I = (D.z + D.h * H) * 100; w.push({ pontos: [[F, u + 3, I], [G, u + 3, I]], phi: 50, cor: "#9aa4ad", grupo: "aco", etapa: 1 }); });
});
}
x.push({ x: 0, y: u + B + 90, z: -z, texto: r.n + " módulos · " + e(r.pdc) + " kWp", escala: 0.8, grupo: "solo" });
return { solidos: v, barras: w, rotulos: x, etapas: 3, alturaPeca: u + B, cargas: [] };
}
var q = { planta: m, unifilar: n, geracao: o, cena: p, posicoes: l };
a.EleFvDesenho = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
