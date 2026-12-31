/*RA:8520f115ee92e4face757bbfb0a8dfd1:dfdf09da2cce802af210b14346ca265b*/
(function (a) {
"use strict";
function b(u, v) { v = v == null ? 0 : v; return (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ","); }
function c(u) { return Math.round(u * 10) / 10; }
var d = "#1b4f8a", e = "#5f6b78", f = "#c0392b", g = "#8e44ad", h = "#e9ecef";
function i(u, v, w, x, y, z, A) { return '<line x1="' + c(u) + '" y1="' + c(v) + '" x2="' + c(w) + '" y2="' + c(x) + '" stroke="' + y + '" stroke-width="' + (z || 1) + '"' + (A || "") + "/>"; }
function j(u, v, w, x) { return '<text x="' + c(u) + '" y="' + c(v) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (x || ' text-anchor="middle"') + ">" + w + "</text>"; }
function k(u, v, w, x) { return '<polygon points="' + u.map(function (y) { return c(y[0]) + "," + c(y[1]); }).join(" ") + '" fill="' + v + '" stroke="' + w + '" stroke-width="' + (x || 1) + '"/>'; }
function l(u, v, w) { return '<polyline points="' + u.map(function (x) { return c(x[0]) + "," + c(x[1]); }).join(" ") + '" fill="none" stroke="' + v + '" stroke-width="' + (w || 1.2) + '" stroke-linejoin="round"/>'; }
function m(u, v, w, x) { return i(u, w, v, w, e) + i(u, w - 4, u, w + 4, e) + i(v, w - 4, v, w + 4, e) + j((u + v) / 2, w - 4, x); }
function n(u, v, w, x) { return i(w, u, w, v, e) + i(w - 4, u, w + 4, u, e) + i(w - 4, v, w + 4, v, e) + '<text transform="translate(' + c(w - 4) + "," + c((u + v) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + x + "</text>"; }
function o(u, v, w, x) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(u) + " " + c(v) + '" width="' + c(u) + '" height="' + c(v) + '" role="img" aria-label="' + x + '" style="max-width:100%;height:auto;background:#fff">' + w + "</svg>"; }
function p(u) { return u.barras || u.copias.map(function (v) { return u.pontos.map(function (w) { return [w[0] + v[0], w[1] + v[1], w[2] + v[2]]; }); }); }
function q(u) {
var v = u.dims, w = v.A, x = v.B, y = 340 / Math.max(w, x), z = w * y + 120, A = x * y + 80, B = 60 + w * y / 2, C = 30 + x * y / 2;
function D(G, H) { return [B + G * y, C + H * y]; }
function E(G, H, I, J, K) { return k([D(-G / 2, -H / 2), D(G / 2, -H / 2), D(G / 2, H / 2), D(-G / 2, H / 2)], I, J, K); }
var F = E(w, x, h, "#1d2733", 1.4) + E(v.ap + 6, v.bp + 6, "none", e, 0.8);
u.detalhe.posicoes.forEach(function (G) {
if (G.id !== "N1" && G.id !== "N2") return;
var H = G.id === "N1" ? f : g;
p(G).forEach(function (I) { F += l(I.map(function (J) { return D(J[0], J[2]); }), H, 0.8); });
});
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (G) { F += i(D(0, 0)[0] + G[0] * v.ap / 2 * y, D(0, 0)[1] + G[1] * v.bp / 2 * y, D(0, 0)[0] + G[0] * (v.ap / 2 + 3) * y, D(0, 0)[1] + G[1] * (v.bp / 2 + 3) * y, e, 0.6); });
F += E(v.ap, v.bp, "#8b97a5", "#1d2733", 1);
F += m(D(-w / 2, 0)[0], D(w / 2, 0)[0], C + x * y / 2 + 28, "A = " + b(w));
F += n(D(0, -x / 2)[1], D(0, x / 2)[1], 30, "B = " + b(x));
F += j(B, C + x * y / 2 + 46, "PLANTA — pilar " + b(v.ap) + " × " + b(v.bp) + " cm");
return o(z, A + 20, F, "Planta da sapata");
}
function r(u) {
var v = u.dims, w = v.A, x = v.h, y = v.h0, z = v.ap, A = 340 / Math.max(w, 2.2 * x), B = 60;
var C = w * A + 120, D = 30 + (x + B) * A, E = 60 + w * A / 2;
function F(I, J) { return [E + I * A, D - J * A]; }
var G = 3, H = "";
H += k([F(-w / 2 - 5, 0), F(w / 2 + 5, 0), F(w / 2 + 5, -v.lastro), F(-w / 2 - 5, -v.lastro)], "#cfc6b8", "#7a6f60", 0.6);
H += k([F(-w / 2, 0), F(w / 2, 0), F(w / 2, y), F(z / 2 + G, x), F(-z / 2 - G, x), F(-w / 2, y)], h, "#1d2733", 1.4);
H += k([F(-z / 2, x), F(z / 2, x), F(z / 2, x + B), F(-z / 2, x + B)], "#dfe3e8", e, 1);
u.detalhe.posicoes.forEach(function (I) {
var J = p(I);
if (I.id === "N1") H += l(J[Math.floor(J.length / 2)].map(function (K) { return F(K[0], K[1]); }), f, 2);
else if (I.id === "N2") J.forEach(function (K) { var L = K[Math.floor(K.length / 2)], M = F(L[0], L[1]); H += '<circle cx="' + c(M[0]) + '" cy="' + c(M[1]) + '" r="2.2" fill="' + g + '"/>'; });
else if (I.id === "N3") J.forEach(function (K) { H += l(K.map(function (L) { return F(L[0], Math.min(L[1], x + B)); }), "#1d6b3f", 1.2); });
else if (I.id === "N4") J.forEach(function (K) { var L = K[0][1]; H += i(F(-z / 2 + 2.5, L)[0], F(0, L)[1], F(z / 2 - 2.5, L)[0], F(0, L)[1], "#1d6b3f", 1); });
});
H += m(F(-w / 2, 0)[0], F(w / 2, 0)[0], D + v.lastro * A + 22, b(w));
H += n(F(0, x)[1], F(0, 0)[1], 34, "h = " + b(x));
H += n(F(0, y)[1], F(0, 0)[1], C - 28, "h0 = " + b(y));
H += j(E, D + v.lastro * A + 40, "CORTE na direção A — lastro de " + b(v.lastro) + " cm, cobrimento " + b(v.cob, 1) + " cm");
return o(C, D + v.lastro * A + 50, H, "Corte da sapata");
}
function s(u) {
var v = u.dims, w = u.solo.pressao, x = v.A, y = 340 / x, z = 460, A = 230, B = 40, C = Math.max(u.solo.sigmaAdm, w && w.ok ? w.max : u.solo.sigmaMed), D = 110 / C;
var E = i(A - x * y / 2, B, A + x * y / 2, B, "#1d2733", 3), F = [];
if (w && w.ok) {
var G = [], H; for (H = 0; H <= 40; H++) G.push(-w.A / 2 + w.A * H / 40);
G.forEach(function (K) { var L = Math.max(0, w.a + w.b * K); F.push([A + K * 100 * y, B + L * D]); });
E += k([[A - x * y / 2, B]].concat(F, [[A + x * y / 2, B]]), "rgba(214,137,16,0.35)", "#b9770e", 1);
var I = Math.max(0, w.a - w.b * w.A / 2), J = Math.max(0, w.a + w.b * w.A / 2);
E += j(A - x * y / 2, B + I * D + 14, b(I) + " kPa") + j(A + x * y / 2, B + J * D + 14, b(J) + " kPa");
}
E += i(A - x * y / 2 - 8, B + u.solo.sigmaAdm * D, A + x * y / 2 + 8, B + u.solo.sigmaAdm * D, "#c0392b", 1, ' stroke-dasharray="6 4"');
E += j(A, B + u.solo.sigmaAdm * D + 14, "σadm = " + b(u.solo.sigmaAdm) + " kPa");
E += j(A, 24, "Pressão no solo na direção A (média da faixa central), com Kmaj = " + b(u.solo.kmaj, 2));
return o(z, B + 110 + 36, E, "Pressão no solo");
}
var t = { planta: q, corte: r, pressao: s };
a.FundSapataDesenho = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
