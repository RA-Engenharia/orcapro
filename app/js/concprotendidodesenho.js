/*RA:3d9143272f5ba3cb4b7ea037bdc997c6:6c609d6346f7bc0719d60c09d32184e4*/
(function (a) {
"use strict";
function b(s, t) { t = t == null ? 0 : t; return (Math.round(s * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ","); }
function c(s) { return Math.round(s * 10) / 10; }
var d = "#5f6b78", e = "#c0392b", f = "#2c6e9b", g = "#2e7d32", h = "#e9ecef", i = "#1d2733";
function j(s, t, u, v, w, x, y) { return '<line x1="' + c(s) + '" y1="' + c(t) + '" x2="' + c(u) + '" y2="' + c(v) + '" stroke="' + w + '" stroke-width="' + (x || 1) + '"' + (y || "") + "/>"; }
function k(s, t, u, v) { return '<text x="' + c(s) + '" y="' + c(t) + '" font-family="Arial, sans-serif" font-size="11" fill="' + i + '"' + (v || ' text-anchor="middle"') + ">" + u + "</text>"; }
function l(s, t, u, v, w, x) { return '<rect x="' + c(s) + '" y="' + c(t) + '" width="' + c(u) + '" height="' + c(v) + '" fill="' + w + '" stroke="' + x + '" stroke-width="1.4"/>'; }
function m(s, t, u, v) { return '<circle cx="' + c(s) + '" cy="' + c(t) + '" r="' + c(Math.max(2, u)) + '" fill="' + v + '"/>'; }
function n(s, t, u, v) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(s) + " " + c(t) + '" width="' + c(s) + '" height="' + c(t) + '" role="img" aria-label="' + v + '" style="max-width:100%;height:auto;background:#fff">' + u + "</svg>"; }
function o(s) {
var t = 710, u = 70, v = 600, w = Math.max(70, Math.min(140, v * s.secao.h / (s.L * 100) * 2.5)), x = w / s.secao.h, y = 30, z = y + w;
function A(I) { return u + v * I / s.L; }
function B(I) { return z - I * x; }
var C = l(u, y, v, w, h, i);
[u, u + v].forEach(function (I) { C += '<polygon points="' + c(I) + "," + c(z) + " " + c(I - 7) + "," + c(z + 11) + " " + c(I + 7) + "," + c(z + 11) + '" fill="#fff" stroke="' + i + '"/>'; });
C += j(u, B(s.secao.yb), u + v, B(s.secao.yb), d, 0.8, ' stroke-dasharray="8 3 2 3"') + k(u + v + 4, B(s.secao.yb) + 4, "CG", ' text-anchor="start"');
var D = [], E;
for (E = 0; E <= 40; E++) { var F = s.L * E / 40, G = s.sistema === "pre" ? s.ep : s.ep * 4 * F * (s.L - F) / (s.L * s.L); D.push(c(A(F)) + "," + c(B(s.secao.yb - G))); }
C += '<polyline points="' + D.join(" ") + '" fill="none" stroke="' + e + '" stroke-width="2"/>';
var H = z + 30;
s.tracado.forEach(function (I) {
C += j(A(I.x), B(I.y), A(I.x), z, d, 0.7, ' stroke-dasharray="3 2"') + k(A(I.x), H, b(I.y, 1)) + k(A(I.x), H + 14, b(I.x, 2));
});
C += k(u - 22, H, "y (cm)", ' text-anchor="end"') + k(u - 22, H + 14, "x (m)", ' text-anchor="end"');
C += k(u + v / 2, 18, "Vão " + b(s.L, 2) + " m · " + s.n + " cordoalhas CP-190 RB " + b(Number(s.cord), 1) + (s.sistema === "pre" ? " retas" : " em parábola, " + s.nCabos + (s.nCabos === 1 ? " cabo" : " cabos")) + " · y = da face de baixo ao centro do cabo");
return n(t, H + 24, C, "Elevação com o traçado do cabo");
}
function p(s, t) {
var u = s.secao, v = 320, w = 0; u.faixas.forEach(function (M) { w = Math.max(w, M.b); });
var x = Math.min(220 / w, 220 / u.h), y = 150, z = 26, A = "";
u.faixas.forEach(function (M) { A += l(y - M.b * x / 2, z + M.y0 * x, M.b * x, (M.y1 - M.y0) * x, h, i); });
var B = s.tipo === "laje", C = B ? 100 : u.faixas[u.faixas.length - 1].b, D = z + u.h * x;
var E = a.ConcProtendido || require("./concprotendido.js"), F = t && s.sistema !== "pre" ? u.yb : s.ycg, G = E.posicoes(s, F);
G.bainhas.forEach(function (M) { A += '<circle cx="' + c(y + M.z * x) + '" cy="' + c(D - M.y * x) + '" r="' + c(M.d / 2 * x) + '" fill="#fff" stroke="' + e + '" stroke-width="1"/>'; });
G.cordoalhas.forEach(function (M) { A += m(y + M.z * x, D - M.y * x, 0.65 * x, e); });
function H(M, N, O) { if (!M) return ""; var P = M.n || Math.max(2, Math.floor(O / M.s)), Q = "", R; for (R = 0; R < P; R++) Q += m(y + (-(O - 2 * s.cob - 2) / 2 + (O - 2 * s.cob - 2) * R / (P - 1 || 1)) * x, N, M.phi / 20 * x, f); return Q; }
A += H(s.barrasInf, D - (s.cob + 1) * x, C);
A += H(s.barrasSup, z + (s.cob + 1) * x, B ? 100 : u.faixas[0].b);
if (s.cisalhamento.estribo) { var I = u.bw; A += '<rect x="' + c(y - (I / 2 - s.cob) * x) + '" y="' + c(z + s.cob * x) + '" width="' + c((I - 2 * s.cob) * x) + '" height="' + c((u.h - 2 * s.cob) * x) + '" fill="none" stroke="' + g + '" stroke-width="1.2"/>'; }
A += j(y - u.faixas[0].b * x / 2, z - 8, y + u.faixas[0].b * x / 2, z - 8, d) + k(y, z - 12, b(u.faixas[0].b, 0));
var J = y + w * x / 2 + 14;
A += j(J, z, J, D, d) + k(J + 4, z + u.h * x / 2, "h = " + b(u.h, 0), ' text-anchor="start"');
A += k(v / 2 - 10, D + 18, (t ? "No apoio" : "No meio do vão") + (t ? "" : ": cabo a " + b(s.ycg, 1) + " cm da base"));
var K = D + 32;
if (!t) {
var L = [];
if (s.barrasInf) L.push("embaixo " + s.barrasInf.texto);
if (s.barrasSup) L.push("em cima " + s.barrasSup.texto);
if (s.cisalhamento.estribo) L.push("estribo Ø" + b(s.cisalhamento.estribo.phi, s.cisalhamento.estribo.phi % 1 ? 1 : 0) + " c/ " + s.cisalhamento.estribo.s);
if (L.length) { A += k(v / 2 - 10, K, L.join(" · ")); K += 12; }
}
return n(v, K + 4, A, t ? "Seção no apoio" : "Seção no meio do vão");
}
function q(s) {
var t = [{ titulo: "Traçado do cabo", svg: o(s) }, { titulo: "Seção no meio do vão", svg: p(s, false) }];
if (s.sistema !== "pre") t.push({ titulo: "Seção no apoio", svg: p(s, true) });
return t;
}
var r = { figuras: q, elevacao: o, secao: p };
a.ConcProtendidoDesenho = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
