/*RA:20bcf4089c8385485bbac67e365a1c6e:fe3fa3f9dc52d53c1e9bda4f0dc45f9b*/
(function (a) {
"use strict";
function b(s, t) { t = t == null ? 0 : t; return (Math.round(s * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ","); }
function c(s) { return Math.round(s * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#e9ecef";
function g(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { } } return null; }
function h(s, t, u, v, w, x, y) { return '<line x1="' + c(s) + '" y1="' + c(t) + '" x2="' + c(u) + '" y2="' + c(v) + '" stroke="' + w + '" stroke-width="' + (x || 1) + '"' + (y || "") + "/>"; }
function i(s, t, u, v) { return '<text x="' + c(s) + '" y="' + c(t) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (v || ' text-anchor="middle"') + ">" + u + "</text>"; }
function j(s, t, u, v) { return '<polygon points="' + s.map(function (w) { return c(w[0]) + "," + c(w[1]); }).join(" ") + '" fill="' + t + '" stroke="' + u + '" stroke-width="' + (v || 1) + '"/>'; }
function k(s, t, u, v) { return h(s, u, t, u, d) + h(s, u - 4, s, u + 4, d) + h(t, u - 4, t, u + 4, d) + i((s + t) / 2, u - 4, v); }
function l(s, t, u, v) { return h(u, s, u, t, d) + h(u - 4, s, u + 4, s, d) + h(u - 4, t, u + 4, t, d) + '<text transform="translate(' + c(u - 4) + "," + c((s + t) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + v + "</text>"; }
function m(s, t, u, v) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(s) + " " + c(t) + '" width="' + c(s) + '" height="' + c(t) + '" role="img" aria-label="' + v + '" style="max-width:100%;height:auto;background:#fff">' + u + "</svg>"; }
function n(s) {
var t = s.dims, u = 520, v = Math.max(t.D + t.x, t.fuste), w = t.L * 100;
var x = Math.min(280 / v, 380 / w), y = u / 2, z = 30, A = z + w * x;
function B(H) { return y + H * x; } function C(H) { return A - H * x; }
var D = h(60, z, u - 60, z, "#7d5a3c", 1.5) + i(u - 62, z - 5, "terreno", ' text-anchor="end"');
if (t.H > 0) D += j([[B(-t.fuste / 2), C(w)], [B(t.fuste / 2), C(w)], [B(t.fuste / 2), C(t.H)], [B(v / 2), C(t.rodape)], [B(v / 2), C(0)], [B(-v / 2), C(0)], [B(-v / 2), C(t.rodape)], [B(-t.fuste / 2), C(t.H)]], f, "#1d2733", 1.4);
else D += j([[B(-t.fuste / 2), C(w)], [B(t.fuste / 2), C(w)], [B(t.fuste / 2), C(0)], [B(-t.fuste / 2), C(0)]], f, "#1d2733", 1.4);
var E = s.arranque.comp, F = t.fuste / 2 - 8;
[-F, -F / 3, F / 3, F].forEach(function (H) { D += h(B(H), C(w + 40), B(H), C(w - E), e, 1.4); });
for (var G = 5; G < E; G += s.arranque.passo || 20) D += h(B(-F - 1), C(w - G), B(F + 1), C(w - G), e, 0.6);
D += k(B(-t.fuste / 2), B(t.fuste / 2), C(Math.max(t.H + 20, (w - E + t.H) / 2)), "Ø" + b(t.fuste));
D += k(B(-v / 2), B(v / 2), A + 20, (t.x > 0 ? "A + B = " : "Ø base = ") + b(v));
D += l(z, A, 40, "L = " + b(t.L, 2) + " m");
if (t.H > 0) D += l(C(t.H), A, B(v / 2) + 26, "H = " + b(t.H)) + i(B(v / 2) + 34, C(t.rodape / 2) + 4, "rodapé " + b(t.rodape), ' text-anchor="start"');
D += i(y, A + 40, "CORTE — arranque " + s.arranque.n + " Ø" + b(s.arranque.phi, s.arranque.phi % 1 ? 1 : 0) + " com " + b(E) + (s.arranque.armado ? " cm (todo o fuste)" : " cm; fuste sem armadura abaixo"));
return m(u, A + 50, D, "Corte do tubulão");
}
function o(s) {
var t = s.dims, u = Math.max(t.D + t.x, t.fuste), v = Math.max(t.D, t.fuste), w = Math.min(360 / u, 280 / v), x = 520, y = x / 2, z = 20 + v * w / 2;
var A = g("FundTubulao", "./fundtubulao.js").contorno(v, t.x, 64);
var B = j(A.map(function (C) { return [y + C[0] * w, z + C[1] * w]; }), f, "#1d2733", 1.4);
B += '<circle cx="' + c(y) + '" cy="' + c(z) + '" r="' + c(t.fuste / 2 * w) + '" fill="#dfe3e8" stroke="#1d2733" stroke-dasharray="6 3"/>';
B += i(y, z + 4, "fuste Ø" + b(t.fuste));
B += k(y - u / 2 * w, y + u / 2 * w, z + v / 2 * w + 18, b(u));
B += l(z - v / 2 * w, z + v / 2 * w, y - u / 2 * w - 16, b(v));
B += i(y, z + v / 2 * w + 38, "PLANTA — base " + (t.x > 0 ? "em falsa elipse, B = " + b(t.D) + ", trecho reto " + b(t.x) : "circular") + " · área " + b(t.Ab, 2) + " m²");
return m(x, z + v / 2 * w + 48, B, "Planta da base do tubulão");
}
function p(s) {
var t = s.momento, u = s.dims.L, v = 520, w = 330, x = 40, y = 250, z = t.curva;
function A(C, D, E, F, G, H) {
var I = 0; z.forEach(function (M) { I = Math.max(I, Math.abs(M[E])); });
var J = C + (E === "p" ? D / 2 : 20), K = I > 0 ? (E === "p" ? D / 2 - 10 : D - 40) / I : 0;
var L = [[J, x]].concat(z.map(function (M) { return [J + M[E] * K, x + M.z / u * y]; }), [[J, x + y]]);
return j(L, "rgba(192,57,43,0.12)", F, 1.4) + h(J, x, J, x + y, "#1d2733", 1) + i(C + D / 2, 20, G) + i(C + D / 2, x + y + 18, "máx. " + b(I, 1) + " " + H);
}
var B = A(40, t.comSolo ? 210 : 430, "M", e, "Momento no fuste", "kN·m");
if (t.comSolo) B += A(280, 210, "p", "#2c6e9b", "Pressão lateral no solo", "kPa");
B += i(14, x + 4, "0", ' text-anchor="start"') + i(14, x + y, b(u, 1) + " m", ' text-anchor="start"');
return m(v, w, B, "Diagramas do fuste");
}
function q(s) {
var t = [{ titulo: "Corte", svg: n(s) }, { titulo: "Planta da base", svg: o(s) }];
if (s.momento) t.push({ titulo: "Momento e pressão no fuste", svg: p(s) });
return t;
}
var r = { figuras: q, corte: n, planta: o };
a.FundTubulaoDesenho = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
