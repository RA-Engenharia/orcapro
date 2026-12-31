/*RA:9abdba584cf0d25167ab2ee334deceaa:c5197594a93c66a864c7b7f69ed7b9d5*/
(function (a) {
"use strict";
var b = 2200, c = 800;
var d = { centro: 1, carregando: 1, abrindo: 1, cubo: 1 };
var e = {
centro: { carregar: "carregando", pronto: "abrindo" },
carregando: { pronto: "abrindo", falhou: "centro" },
abrindo: { fim: "cubo", pular: "cubo" },
cubo: { fecharTudo: "centro", carregar: "cubo" }
};
function f(w, x) {
var y = e[w] || {};
return y[x] || w;
}
function g(w, x, y) { return w < x ? x : w > y ? y : w; }
function h(w, x, y) { return g((w - x) / (y - x), 0, 1); }
function i(w) { return w * w * (3 - 2 * w); }
function j(w) { return 1 - Math.pow(1 - w, 3); }
function k(w) { var x = 1.70158, y = x + 1; return 1 + y * Math.pow(w - 1, 3) + x * Math.pow(w - 1, 2); }
function l(w, x) {
x = x || {};
if (x.semMovimento) w = b;
var y = h(w, 0, 250), z = h(w, 250, 900), A = h(w, 900, 1700), B = h(w, 1700, b);
return {
t: g(w, 0, b), fim: w >= b,
respira: Math.sin(y * Math.PI) * 0.08,
luz: g(y + z * 1.5 - A, 0, 1.6),
tampaGraus: i(z) * 115,
ladosGraus: i(h(w, 380, 900)) * 100,
explosao: z > 0 && A < 1 ? Math.sin(h(w, 300, 1300) * Math.PI) : 0,
zoom: i(z) * (1 - i(B)),
modeloEscala: w < 900 ? 0.05 : 0.05 + 0.95 * k(A),
modeloVisivel: w >= 900,
cristalOpac: 1 - i(h(w, 1200, 1700)) + i(B),
paraOCanto: j(B)
};
}
function m(w, x) {
x = x || {};
if (x.semMovimento) w = c;
var y = h(w, 0, 250), z = h(w, 150, c);
return { t: g(w, 0, c), fim: w >= c, pisca: Math.sin(y * Math.PI), feixe: Math.sin(h(w, 100, 500) * Math.PI), modeloEscala: 0.2 + 0.8 * k(z) };
}
function n(w) {
var x = g(+w || 0, 0, 1) * 3;
return [g(x, 0, 1), g(x - 1, 0, 1), g(x - 2, 0, 1)];
}
function o(w, x) {
if (x === "acesa") return { escala: 1, brilho: 1.2 };
var y = (Math.sin((w / 1.6) * Math.PI * 2 - Math.PI / 2) + 1) / 2;
if (x === "suave") return { escala: 1 + 0.06 * y, brilho: 0.8 + 0.5 * y };
return { escala: 1 + 0.25 * y, brilho: 0.6 + 1.4 * y };
}
function p(w) { w = w % 360; return w < 0 ? w + 360 : w; }
function q(w, x, y, z) {
z = +z || 90;
if (y === "esquerda") w -= z;
else if (y === "direita") w += z;
else if (y === "cima") x += z;
else if (y === "baixo") x -= z;
return { az: p(w), el: g(x, -89, 89) };
}
function r(w, x, y) {
var z = Math.sqrt(w * w + y * y);
return { az: p(Math.atan2(w, -y) * 180 / Math.PI), el: Math.atan2(-x, z) * 180 / Math.PI };
}
function s(w, x, y, z) {
var A = y * Math.PI / 180, B = z * Math.PI / 180;
var C = Math.sin(A) * Math.cos(B), D = -Math.sin(B), E = -Math.cos(A) * Math.cos(B);
return { x: w.x - C * x, y: w.y - D * x, z: w.z - E * x };
}
var t = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
function u(w) { return t[Math.floor(p(w + 22.5) / 45) % 8]; }
var v = { DUR: b, DUR_CURTA: c, ESTADOS: d, ROSA: t, proximo: f, quadro: l, quadroCurto: m,
barras: n, estrela: o, girar: q, anguloDaCamera: r, posicaoDaCamera: s, letra: u,
suave: i, passaDoPonto: k };
a.BimAbertura = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
