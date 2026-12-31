/*RA:d8c8001750df2db374f870fb37a06cbd:d15241ab4d6110a57a5b1d9d8fee9e80*/
(function (a) {
"use strict";
function b(t, u) { u = u == null ? 0 : u; return (Math.round(t * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ","); }
function c(t) { return Math.round(t * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#2c6e9b", g = "#2e7d32", h = "#e9ecef";
function i(t, u, v, w, x, y, z) { return '<line x1="' + c(t) + '" y1="' + c(u) + '" x2="' + c(v) + '" y2="' + c(w) + '" stroke="' + x + '" stroke-width="' + (y || 1) + '"' + (z || "") + "/>"; }
function j(t, u, v, w) { return '<text x="' + c(t) + '" y="' + c(u) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (w || ' text-anchor="middle"') + ">" + v + "</text>"; }
function k(t, u, v, w) { return '<polygon points="' + t.map(function (x) { return c(x[0]) + "," + c(x[1]); }).join(" ") + '" fill="' + u + '" stroke="' + v + '" stroke-width="' + (w || 1) + '"/>'; }
function l(t, u, v, w) { return i(t, v, u, v, d) + i(t, v - 4, t, v + 4, d) + i(u, v - 4, u, v + 4, d) + j((t + u) / 2, v - 4, w); }
function m(t, u, v, w) { return i(v, t, v, u, d) + i(v - 4, t, v + 4, t, d) + i(v - 4, u, v + 4, u, d) + '<text transform="translate(' + c(v - 4) + "," + c((t + u) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + w + "</text>"; }
function n(t, u, v, w) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(t) + " " + c(u) + '" width="' + c(t) + '" height="' + c(u) + '" role="img" aria-label="' + w + '" style="max-width:100%;height:auto;background:#fff">' + v + "</svg>"; }
function o(t, u, v, w) { return '<polyline points="' + t.map(function (x) { var y = u(x); return c(y[0]) + "," + c(y[1]); }).join(" ") + '" fill="none" stroke="' + v + '" stroke-width="' + (w || 1.4) + '"/>'; }
function p(t) {
var u = t.geo, v = t.tipo === "gerber", w = 560;
var x = v ? Math.max(u.hv, -t.detalhe.posicoes[0].pontos[t.detalhe.posicoes[0].pontos.length - 1][0] + 10) : u.hp + 10;
var y = v ? u.hv : u.h + 30, z = Math.min(380 / (x + u.lc), 300 / y), A = 90 + x * z, B = 40 + y * z;
function C(I) { return [A + I[0] * z, B - I[1] * z]; }
var D = "";
if (v) {
D += k([C([-x, 0]), C([0, 0]), C([0, u.yBase]), C([u.lc, u.yBase]), C([u.lc, u.hv]), C([-x, u.hv])], h, "#1d2733", 1.4);
D += k([C([u.a - u.lp / 2, u.yBase]), C([u.a + u.lp / 2, u.yBase]), C([u.a + u.lp / 2, u.yBase - 2]), C([u.a - u.lp / 2, u.yBase - 2])], "#4a4f57", "#1d2733");
} else {
D += k([C([-u.hp, -20]), C([0, -20]), C([0, u.h + 30]), C([-u.hp, u.h + 30])], "#dfe3e8", "#1d2733", 1.2);
D += k([C([0, 0]), C([u.lc, u.h - u.he]), C([u.lc, u.h]), C([0, u.h])], h, "#1d2733", 1.4);
D += k([C([u.a - u.lp / 2, u.h]), C([u.a + u.lp / 2, u.h]), C([u.a + u.lp / 2, u.h + 2]), C([u.a - u.lp / 2, u.h + 2])], "#4a4f57", "#1d2733");
}
var E = t.detalhe.posicoes[0].pontos, F = E.slice(0, Math.ceil(E.length / 2));
D += o(F, C, e, 2.2);
t.costuraLinhas.forEach(function (I) { D += i(C([t.detalhe.posicoes[1].pontos[0][0], I.y])[0], C([0, I.y])[1], C([I.xf, I.y])[0], C([0, I.y])[1], f, 1); });
t.estribos.linhas.forEach(function (I) { D += o([I[0], I[1]], C, g, 1); });
if (t.suspensao) t.detalhe.posicoes[3].copias.forEach(function (I) { D += o([t.detalhe.posicoes[3].pontos[0], t.detalhe.posicoes[3].pontos[1]].map(function (J) { return [J[0] + I[0], J[1], 0]; }), C, "#8e44ad", 1.6); });
var G = v ? [C([u.a, u.yBase - 18]), C([u.a, u.yBase - 3])] : [C([u.a, u.h + 22]), C([u.a, u.h + 3])];
D += i(G[0][0], G[0][1], G[1][0], G[1][1], "#d93025", 2) + k([[G[1][0], G[1][1]], [G[1][0] - 4, G[1][1] + (v ? 8 : -8)], [G[1][0] + 4, G[1][1] + (v ? 8 : -8)]], "#d93025", "#d93025");
D += j(G[0][0] + 6, G[0][1] + (v ? 10 : 0), "V = " + b(t.Vk, 0) + " kN", ' text-anchor="start"');
var H = v ? B : B + 20 * z;
D += l(A, C([u.a, 0])[0], 24, "a = " + b(u.a, 1)) + l(A, C([u.lc, 0])[0], H + 22, b(u.lc, 0));
D += m(C([0, u.yBase + u.h])[1], C([0, u.yBase])[1], C([u.lc, 0])[0] + 22, "h = " + b(u.h, 0));
if (v) D += m(C([0, u.hv])[1], C([0, 0])[1], 40, "hv = " + b(u.hv, 0));
D += j(w / 2, H + 44, "Tirante " + t.tirante.n + " pernas Ø" + b(t.tirante.phi, t.tirante.phi % 1 ? 1 : 0) + " · costura " + t.costura.n + " U Ø" + b(t.costura.phi, t.costura.phi % 1 ? 1 : 0) +
(t.suspensao ? " · suspensão " + t.suspensao.n + " Ø" + b(t.suspensao.phi, t.suspensao.phi % 1 ? 1 : 0) : ""));
return n(w, H + 54, D, v ? "Elevação do dente Gerber" : "Elevação do consolo");
}
function q(t) {
var u = t.geo, v = t.detalhe.posicoes[0], w = 560, x = v.pontos[0][0];
var y = u.lc - Math.min(x, -u.hp), z = Math.min(380 / y, 200 / u.b), A = 90 - Math.min(x, -u.hp) * z, B = 30 + u.b * z / 2;
function C(E) { return [A + E[0] * z, B + E[2] * z]; }
var D = k([[A, B - u.b / 2 * z], [A + u.lc * z, B - u.b / 2 * z], [A + u.lc * z, B + u.b / 2 * z], [A, B + u.b / 2 * z]], h, "#1d2733", 1.4);
v.copias.forEach(function (E) { D += o(v.pontos.filter(function (F) { return F[1] === v.pontos[1][1]; }).map(function (F) { return [F[0], F[1], F[2] + E[2]]; }), C, e, 2); });
D += k([C([u.a - u.lp / 2, 0, -u.bp / 2]), C([u.a + u.lp / 2, 0, -u.bp / 2]), C([u.a + u.lp / 2, 0, u.bp / 2]), C([u.a - u.lp / 2, 0, u.bp / 2])], "none", "#4a4f57", 1.2);
D += m(B - u.b / 2 * z, B + u.b / 2 * z, A + u.lc * z + 22, "b = " + b(u.b, 0));
D += j(w / 2, B + u.b / 2 * z + 24, "PLANTA — laços do tirante e placa de apoio " + b(u.lp, 0) + " × " + b(u.bp, 0));
return n(w, B + u.b / 2 * z + 34, D, "Planta do tirante");
}
function r(t) { return [{ titulo: "Elevação", svg: p(t) }, { titulo: "Planta do tirante", svg: q(t) }]; }
var s = { figuras: r, elevacao: p, planta: q };
a.ConcConsoloDesenho = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
