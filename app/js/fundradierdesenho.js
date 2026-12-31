/*RA:f17d44c8b08e2eb3ca84109a2305c654:83e4babc2875852858c9c0485dce9a45*/
(function (a) {
"use strict";
function b(p, q) { q = q == null ? 0 : q; return (Math.round(p * Math.pow(10, q)) / Math.pow(10, q)).toFixed(q).replace(".", ","); }
function c(p) { return Math.round(p * 10) / 10; }
var d = "#5f6b78";
function e(p, q, r, s, t, u) { return '<line x1="' + c(p) + '" y1="' + c(q) + '" x2="' + c(r) + '" y2="' + c(s) + '" stroke="' + t + '" stroke-width="' + (u || 1) + '"/>'; }
function f(p, q, r, s) { return '<text x="' + c(p) + '" y="' + c(q) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (s || ' text-anchor="middle"') + ">" + r + "</text>"; }
function g(p, q, r, s, t, u) { return '<rect x="' + c(p) + '" y="' + c(q) + '" width="' + c(r) + '" height="' + c(s) + '" fill="' + t + '"' + (u ? ' stroke="' + u + '"' : "") + "/>"; }
function h(p, q, r, s) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(p) + " " + c(q) + '" width="' + c(p) + '" height="' + c(q) + '" role="img" aria-label="' + s + '" style="max-width:100%;height:auto;background:#fff">' + r + "</svg>"; }
function i(p) {
p = Math.max(0, Math.min(1, p));
var q = [[43, 108, 176], [236, 201, 75], [197, 48, 48]], r = p < 0.5 ? 0 : 1, s = p < 0.5 ? p * 2 : (p - 0.5) * 2;
return "rgb(" + [0, 1, 2].map(function (t) { return Math.round(q[r][t] + (q[r + 1][t] - q[r][t]) * s); }).join(",") + ")";
}
function j(p, q) {
var r = p.dims.A, s = p.dims.B, t = Math.min((q - 90) / r, 420 / s), u = 50, v = 14;
return { k: t, W: q, H: v + s * t + 70, X: function (w) { return u + w * t; }, Y: function (w) { return v + (s - w) * t; }, x0: u, y0: v };
}
function k(p, q) {
return p.pilares.map(function (r) { return g(q.X(r.x - r.ap / 200), q.Y(r.y + r.bp / 200), r.ap / 100 * q.k, r.bp / 100 * q.k, "#3b4652", "#fff") + f(q.X(r.x), q.Y(r.y + r.bp / 200) - 3, r.nome); }).join("");
}
function l(p, q) {
var r = p.dims.A, s = p.dims.B, t = q.Y(0) + 16;
return e(q.X(0), t, q.X(r), t, d) + f(q.X(r / 2), t - 3, "A = " + b(r, 2) + " m") + '<text transform="translate(' + c(q.X(0) - 10) + "," + c(q.Y(s / 2)) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">B = ' + b(s, 2) + " m</text>";
}
function m(p, q, r, s, t) {
var u = p.fem, v = j(p, 640), w = u.nx + 1, x = u.nos.map(q), y = Math.min.apply(null, x), z = Math.max.apply(null, x), A = "", B, C, D = z - y || 1;
for (C = 0; C < u.ny; C++) for (B = 0; B < u.nx; B++) {
var E = (x[C * w + B] + x[C * w + B + 1] + x[(C + 1) * w + B] + x[(C + 1) * w + B + 1]) / 4;
A += g(v.X(B * u.dx), v.Y((C + 1) * u.dy), u.dx * v.k + 0.6, u.dy * v.k + 0.6, i((E - y) / D));
}
A += g(v.X(0), v.Y(p.dims.B), p.dims.A * v.k, p.dims.B * v.k, "none", "#1d2733") + k(p, v) + l(p, v);
var F = v.Y(0) + 30, G = v.X(0), H = 220;
for (B = 0; B < 44; B++) A += g(G + B * H / 44, F, H / 44 + 0.5, 9, i(B / 43));
A += f(G, F + 21, b(y, t), ' text-anchor="start"') + f(G + H, F + 21, b(z, t), ' text-anchor="end"') + f(G + H + 14, F + 9, r + " (" + s + ")", ' text-anchor="start"');
return h(Math.max(560, p.dims.A * v.k + 90), v.H, A, r);
}
function n(p) {
return [{ titulo: "Tensão no solo", svg: m(p, function (q) { return q.p; }, "Tensão no solo", "kPa", 0) },
{ titulo: "Recalque", svg: m(p, function (q) { return q.w * 1000; }, "Recalque pelo kv", "mm", 2) },
{ titulo: "Momento na direção A", svg: m(p, function (q) { return q.Mx; }, "Momento Mx (positivo traciona embaixo)", "kN·m/m", 0) },
{ titulo: "Momento na direção B", svg: m(p, function (q) { return q.My; }, "Momento My (positivo traciona embaixo)", "kN·m/m", 0) }];
}
var o = { figuras: n, mapa: m, cor: i };
a.FundRadierDesenho = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
