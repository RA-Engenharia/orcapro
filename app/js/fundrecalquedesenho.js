/*RA:0ed1f09bde458f8d3d9e77b195d5a9b7:33f86f82b0803a7319cee466c9d70efa*/
(function (a) {
"use strict";
function b(n, o) { o = o == null ? 0 : o; return (Math.round(n * Math.pow(10, o)) / Math.pow(10, o)).toFixed(o).replace(".", ","); }
function c(n) { return Math.round(n * 10) / 10; }
var d = "#5f6b78", e = ["#efe3cf", "#e2cfae", "#d6bc91", "#c9a878", "#e8d9bd"];
function f(n, o, p, q, r, s, t) { return '<line x1="' + c(n) + '" y1="' + c(o) + '" x2="' + c(p) + '" y2="' + c(q) + '" stroke="' + r + '" stroke-width="' + (s || 1) + '"' + (t || "") + "/>"; }
function g(n, o, p, q) { return '<text x="' + c(n) + '" y="' + c(o) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (q || ' text-anchor="middle"') + ">" + p + "</text>"; }
function h(n, o, p, q, r, s) { return '<rect x="' + c(n) + '" y="' + c(o) + '" width="' + c(p) + '" height="' + c(q) + '" fill="' + r + '"' + (s ? ' stroke="' + s + '"' : "") + "/>"; }
function i(n, o, p, q) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(n) + " " + c(o) + '" width="' + c(n) + '" height="' + c(o) + '" role="img" aria-label="' + q + '" style="max-width:100%;height:auto;background:#fff">' + p + "</svg>"; }
function j(n) {
var o = 680, p = 400, q = n.Df + n.camadas.reduce(function (F, G) { return F + G.H; }, 0), r = (p - 40) / q, s = 20;
function t(F) { return s + F * r; }
var u = n.sapatas[1], v = (u ? n.dist + u.B / 2 : n.sapatas[0].B / 2) + n.sapatas[0].B / 2, w = Math.min(330 / (v + 1), 90), x = 20 + (n.sapatas[0].B / 2 + 0.4) * w, y = "", z = n.Df;
y += h(20, t(0), 400, n.Df * r, "#f6efe2");
n.camadas.forEach(function (F, G) { y += h(20, t(z), 400, F.H * r, e[G % e.length], "#b59a73"); y += g(24, t(z) + 13, "Es " + (F.E > 0 ? b(F.E, 1) + " MPa" : "-") + (F.Cc > 0 ? " · Cc " + b(F.Cc, 2) : ""), ' text-anchor="start"'); z += F.H; });
y += f(20, t(0), 420, t(0), "#7d5a3c", 1.5);
if (n.NA != null && n.NA < q) y += f(20, t(n.NA), 420, t(n.NA), "#1b4f8a", 1, ' stroke-dasharray="6 4"') + g(418, t(n.NA) - 3, "NA " + b(n.NA, 1) + " m", ' text-anchor="end"');
n.sapatas.forEach(function (F, G) {
var H = x + F.x * w;
y += h(H - F.B / 2 * w, t(n.Df) - 14, F.B * w, 14, "#8b97a6", "#1d2733") + h(H - 5, t(0) - 8, 10, t(n.Df) - 14 - t(0) + 8, "#aab4c0", "#1d2733");
y += g(H, t(0) - 11, "S" + (G + 1) + ": " + b(F.total, 1) + " mm");
});
var A = n.sapatas[0], B = 460, C = 190, D = Math.max(A.q, 1);
y += f(B, t(n.Df), B, t(q), d) + f(B, t(n.Df), B + C, t(n.Df), d) + g(B + C / 2, t(n.Df) - 6, "Δσ sob a S1 (0 a " + b(D, 0) + " kPa)");
var E = A.perfil.map(function (F) { return c(B + C * Math.min(1, F.ds / D)) + "," + c(t(n.Df + F.z)); }).join(" ");
y += '<polyline points="' + E + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
y += g(o / 2, p - 4, "PERFIL — base a " + b(n.Df, 2) + " m, " + n.camadas.length + " camada(s)");
return i(o, p, y, "Perfil do terreno e recalque");
}
function k(n) {
var o = n.sapatas, p = 620, q = n.camadas.length, r = 1e-9, s, t;
o.forEach(function (z) { z.camadas.forEach(function (A) { r = Math.max(r, A.imediato + A.adensamento); }); });
var u = "", v = 20;
for (s = 0; s < q; s++) {
u += g(10, v + 11, "Camada " + (s + 1) + " (" + b(o[0].camadas[s].de, 1) + "–" + b(o[0].camadas[s].ate, 1) + " m)", ' text-anchor="start"');
for (t = 0; t < o.length; t++) {
var w = o[t].camadas[s], x = 330 * w.imediato / r, y = 330 * w.adensamento / r;
u += h(170, v, x, 13, "#1b4f8a") + h(170 + x, v, y, 13, "#c0392b") + g(176 + x + y, v + 11, (o.length > 1 ? "S" + (t + 1) + ": " : "") + b(w.imediato + w.adensamento, 1) + " mm", ' text-anchor="start"');
v += 17;
}
v += 8;
}
u += h(170, v, 12, 10, "#1b4f8a") + g(188, v + 9, "imediato", ' text-anchor="start"') + h(260, v, 12, 10, "#c0392b") + g(278, v + 9, "adensamento", ' text-anchor="start"');
return i(p, v + 18, u, "Recalque por camada");
}
function l(n) { return [{ titulo: "Perfil e acréscimo de tensão", svg: j(n) }, { titulo: "Recalque por camada", svg: k(n) }]; }
var m = { figuras: l, perfil: j, porCamada: k };
a.FundRecalqueDesenho = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
