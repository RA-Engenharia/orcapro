/*RA:3a8395af0abab574ccb33a70115ee5a7:32ff77545443f7c3a6eca1b852fe0717*/
(function (a) {
"use strict";
function b(s, t) { t = t == null ? 0 : t; return (Math.round(s * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ","); }
function c(s) { return Math.round(s * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#e9ecef", g = "#1b4f8a";
function h(s, t, u, v, w, x, y) { return '<line x1="' + c(s) + '" y1="' + c(t) + '" x2="' + c(u) + '" y2="' + c(v) + '" stroke="' + w + '" stroke-width="' + (x || 1) + '"' + (y || "") + "/>"; }
function i(s, t, u, v) { return '<text x="' + c(s) + '" y="' + c(t) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (v || ' text-anchor="middle"') + ">" + u + "</text>"; }
function j(s, t, u, v) { return '<polygon points="' + s.map(function (w) { return c(w[0]) + "," + c(w[1]); }).join(" ") + '" fill="' + t + '" stroke="' + u + '" stroke-width="' + (v || 1) + '"/>'; }
function k(s, t, u, v, w) { return '<circle cx="' + c(s) + '" cy="' + c(t) + '" r="' + c(u) + '" fill="' + v + '" stroke="' + w + '" stroke-width="1"/>'; }
function l(s, t, u, v) { return h(s, u, t, u, d) + h(s, u - 4, s, u + 4, d) + h(t, u - 4, t, u + 4, d) + i((s + t) / 2, u - 4, v); }
function m(s, t, u, v) { return h(u, s, u, t, d) + h(u - 4, s, u + 4, s, d) + h(u - 4, t, u + 4, t, d) + '<text transform="translate(' + c(u - 4) + "," + c((s + t) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + v + "</text>"; }
function n(s, t, u, v) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(s) + " " + c(t) + '" width="' + c(s) + '" height="' + c(t) + '" role="img" aria-label="' + v + '" style="max-width:100%;height:auto;background:#fff">' + u + "</svg>"; }
function o(s) { return s.barras || s.copias.map(function (t) { return s.pontos.map(function (u) { return [u[0] + t[0], u[1] + t[1], u[2] + t[2]]; }); }); }
function p(s) {
var t = s.dims, u = 340 / Math.max(t.Bx, t.Wz), v = t.Bx * u + 120, w = t.Wz * u + 80, x = 70 + t.Bx * u / 2, y = 20 + t.Wz * u / 2;
function z(B, C) { return [x + B * u, y + C * u]; }
var A = j([z(-t.Bx / 2, -t.Wz / 2), z(t.Bx / 2, -t.Wz / 2), z(t.Bx / 2, t.Wz / 2), z(-t.Bx / 2, t.Wz / 2)], f, "#1d2733", 1.4);
s.estacas.forEach(function (B, C) { var D = z(B.u, B.w); A += k(D[0], D[1], t.de / 2 * u, "none", d); });
s.detalhe.posicoes.forEach(function (B) {
if (B.nome.indexOf("tirante") !== 0) return;
o(B).forEach(function (C) { var D = z(C[1][0], C[1][2]), E = z(C[2][0], C[2][2]); A += h(D[0], D[1], E[0], E[1], e, 0.8); });
});
A += j([z(-t.ap / 2, -t.bp / 2), z(t.ap / 2, -t.bp / 2), z(t.ap / 2, t.bp / 2), z(-t.ap / 2, t.bp / 2)], "#8b97a5", "#1d2733", 1);
s.estacas.forEach(function (B, C) { var D = z(B.u, B.w); A += '<rect x="' + c(D[0] - 30) + '" y="' + c(D[1] - 8) + '" width="60" height="15" rx="3" fill="#fff" stroke="' + d + '" stroke-width="0.5"/>' + i(D[0], D[1] + 3, "E" + (C + 1) + " " + b(B.R) + " kN"); });
A += l(z(-t.Bx / 2, 0)[0], z(t.Bx / 2, 0)[0], y + t.Wz * u / 2 + 28, b(t.Bx));
A += m(z(0, -t.Wz / 2)[1], z(0, t.Wz / 2)[1], 36, b(t.Wz));
A += i(x, y + t.Wz * u / 2 + 46, "PLANTA — " + s.n + " estaca(s) Ø" + b(t.de) + ", e = " + b(t.e) + " cm");
return n(v, w + 16, A, "Planta do bloco");
}
function q(s) {
var t = s.dims, u = Math.min(60, t.de * 1.6), v = 340 / Math.max(t.Bx, 1.6 * (t.h + u)), w = t.Bx * v + 120, x = 30 + (t.h + 40) * v, y = 60 + t.Bx * v / 2;
function z(D, E) { return [y + D * v, x - E * v]; }
var A = "", B = {};
s.estacas.forEach(function (D) { B[Math.round(D.u)] = 1; });
Object.keys(B).forEach(function (D) { var E = +D; A += j([z(E - t.de / 2, -u), z(E + t.de / 2, -u), z(E + t.de / 2, 5), z(E - t.de / 2, 5)], "#d9dde2", d, 0.8); });
A += j([z(-t.Bx / 2, 0), z(t.Bx / 2, 0), z(t.Bx / 2, t.h), z(-t.Bx / 2, t.h)], "rgba(233,236,239,0.85)", "#1d2733", 1.4);
A += j([z(-t.ap / 2, t.h), z(t.ap / 2, t.h), z(t.ap / 2, t.h + 40), z(-t.ap / 2, t.h + 40)], "#dfe3e8", d, 1);
var C = t.dL;
Object.keys(B).forEach(function (D) {
var E = +D; if (!E) return;
var F = z(Math.sign(E) * t.ap / 4, t.h), G = z(E, C); A += h(F[0], F[1], G[0], G[1], g, 2, ' stroke-dasharray="7 4"');
});
s.detalhe.posicoes.forEach(function (D) {
if (D.nome.indexOf("tirante") !== 0) return;
var E = o(D)[0]; if (Math.abs(E[1][0] - E[2][0]) < 1) return; A += '<polyline points="' + E.map(function (F) { var G = z(F[0], F[1]); return c(G[0]) + "," + c(G[1]); }).join(" ") + '" fill="none" stroke="' + e + '" stroke-width="2"/>';
});
if (s.biela) A += i(y, z(0, t.h / 2)[1], "α = " + b(s.biela.alfa, 1) + "°");
A += m(z(0, t.h)[1], z(0, 0)[1], 30, "h = " + b(t.h));
A += m(z(0, t.h - 0)[1], z(0, C)[1], w - 28, "d = " + b(t.d));
A += l(z(-t.Bx / 2, 0)[0], z(t.Bx / 2, 0)[0], x + u * v + 22, b(t.Bx));
A += i(y, x + u * v + 40, "CORTE na direção A — bielas (tracejado) e tirante (vermelho)");
return n(w, x + u * v + 50, A, "Corte do bloco");
}
var r = { planta: p, corte: q };
a.FundBlocoDesenho = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
