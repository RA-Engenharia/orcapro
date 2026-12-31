/*RA:16dcb432224bb39ac00ac7710d9bfd36:2959ac1cbf8870361775c2205ffd74df*/
(function (a) {
"use strict";
var b = Math.PI / 180, c = 18.6, d = 8.4;
function e(p, q) { if (a[p]) return a[p]; if (typeof require === "function") { try { return require(q); } catch (r) { return null; } } return null; }
function f() { return e("HidPecaFoto", "./hidpecafoto.js"); }
function g() { return e("EleFotoDin", "./elefotodin.js"); }
function h() { return e("EleFotoLum", "./elefotolum.js").util; }
var i = [["corpo", "corpo", "Corpo transparente", "policarbonato transparente"], ["alavanca", "alavanca", "Alavancas", "plástico laranja da alavanca"], ["mola", "mola", "Molas", "aço galvanizado estampado"],
["barra", "barra", "Barra de contato", "cobre estanhado"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"]];
function j(p, q, r, s, t) {
var u = f(), v = u.chapa, w = v.virado(q), x = w.length, y, z, A, B = v.triangular(w, w.map(function (D, E) { return E; }), []);
u.abrir(p); z = p.v.length;
[r, s].forEach(function (D) { w.forEach(function (E) { var F = t ? t(E[0], E[1]) : E; p.v.push([D, F[1], F[0]]); }); }); A = z + x;
B.forEach(function (D) { u.tri(p, z + D[0], z + D[1], z + D[2]); u.tri(p, A + D[0], A + D[2], A + D[1]); });
for (y = 0; y < x; y++) { var C = (y + 1) % x; u.tri(p, z + y, A + y, A + C); u.tri(p, z + y, A + C, z + C); }
u.fechar(p);
}
function k(p, q, r, s, t) {
var u = f(), v = u.chapa, w = v.virado(q), x = w.length, y, z, A, B = v.triangular(w, w.map(function (D, E) { return E; }), []);
u.abrir(p); z = p.v.length;
[r, s].forEach(function (D) { w.forEach(function (E) { var F = t ? t(E[1], D) : [E[1], D]; p.v.push([E[0], F[1], F[0]]); }); }); A = z + x;
B.forEach(function (D) { u.tri(p, z + D[0], z + D[1], z + D[2]); u.tri(p, A + D[0], A + D[2], A + D[1]); });
for (y = 0; y < x; y++) { var C = (y + 1) % x; u.tri(p, z + y, A + y, A + C); u.tri(p, z + y, A + C, z + C); }
u.fechar(p);
}
function l(p, q) {
var r = [], s = [], t = p.length, u; for (u = 0; u < t; u++) { var v = p[Math.max(0, u - 1)], w = p[Math.min(t - 1, u + 1)], x = w[0] - v[0], y = w[1] - v[1], z = Math.sqrt(x * x + y * y) || 1; r.push([p[u][0] - y / z * q / 2, p[u][1] + x / z * q / 2]); s.push([p[u][0] + y / z * q / 2, p[u][1] - x / z * q / 2]); }
return r.concat(s.reverse());
}
function m(p, q) {
var r = h(), s = r.novas(i), t = Math.round(+p.n), u = +p.W, v = +p.D, w = +p.H, x = +p.passo, y = Math.round(+p.aberta || 0), z, A = q === 0 ? 4 : 1;
r.mede({ largura: [u, 8, 80], profundidade: [v, 12, 40], altura: [w, 6, 20], vias: [t, 2, 8], passo: [x, 4, 10] });
if (t * x > u) throw new Error("as " + t + " vias de " + x + " mm não cabem na largura de " + u + " mm");
var B = v / c, C = w / d; function D(Z) { return Z.map(function (_) { return [_[0] * B, _[1] * C]; }); }
function E(Z) { return (Z - (t - 1) / 2) * x; }
var F = v - 0.4 * B, G = (u - t * x) / 2 - 0.12;
var H = D(q === 2 ? [[0, 0], [18.2, 0], [18.2, 4.9], [15, 8.3], [1, 8.3], [0, 7.4]] : [[0, 0.3], [0.3, 0], [17.9, 0], [18.2, 0.3], [18.2, 4.9], [18, 5.9], [17.5, 6.75], [16.6, 7.55], [15.8, 8], [14.9, 8.3], [1, 8.3], [0, 7.4]]);
[-1, 1].forEach(function (Z) { j(s.corpo, H, Math.min(Z * u / 2, Z * (u / 2 - G)), Math.max(Z * u / 2, Z * (u / 2 - G))); });
var I = -u / 2 + G, J = u / 2 - G;
j(s.corpo, D([[0, 0], [18.2, 0], [18.2, 0.55], [0, 0.55]]), I, J);
j(s.corpo, D([[0, 0.55], [0.7, 0.55], [0.7, 7.65], [4.2, 7.65], [4.2, 8.3], [1, 8.3], [0, 7.4]]), I, J);
if (q === 2) { j(s.corpo, D([[14.4, 5.2], [17.9, 5.2], [17.4, 6.7], [14.4, 6.7]]), I, J); }
else {
for (z = 1; z < t; z++) { var K = E(z) - x / 2; j(s.corpo, D([[0.7, 0.55], [17.9, 0.55], [17.9, 4.9], [17.4, 6.2], [16.4, 6.9], [0.7, 6.9]]), K - 0.22, K + 0.22); }
j(s.corpo, D([[14.2, 5.3], [17.9, 5], [17.7, 5.9], [17.1, 6.6], [14.6, 6.9], [14.2, 6.5]]), I, J);
j(s.corpo, D([[11.4, 0.55], [17.6, 0.55], [12.6, 1.7], [11.4, 1.7]]), I, J);
}
j(s.barra, D([[4.6, 1.2], [10.4, 1.2], [10.4, 1.75], [4.6, 1.75]]), I + 0.3, J - 0.3);
var L = x / 2 - 0.05, M = x * 0.41, N = 4.4 * B, O = 10.6 * B, P = 1.5, Q = w - 0.75 * C;
for (z = 0; z < t; z++) (function (Z) {
var _ = E(Z), $ = null, aa;
if (y === Z + 1) { var ba = 7.25 * B, ca = 4.75 * C, da = Math.cos(n * b), ea = Math.sin(n * b); $ = function (ja, ka) { return [ba + (ja - ba) * da - (ka - ca) * ea, ca + (ja - ba) * ea + (ka - ca) * da]; }; }
var fa = [[_ - L, N]]; if (q < 2) { fa = [[_ - M, N], [_ - L, N]]; }
for (aa = 0; aa <= A; aa++) { var ga = 90 * aa / A * b; fa.push([_ - L + P * (1 - Math.cos(ga)), v - 0.45 - P + P * Math.sin(ga)]); }
if (q === 0) for (aa = -3; aa <= 3; aa++) fa.push([_ + (L - P) * aa / 4, v - 0.45 * (aa / 4) * (aa / 4)]); else fa.push([_, v]);
for (aa = A; aa >= 0; aa--) { var ha = 90 * aa / A * b; fa.push([_ + L - P * (1 - Math.cos(ha)), v - 0.45 - P + P * Math.sin(ha)]); }
fa.push([_ + L, N]); if (q < 2) fa.push([_ + M, N], [_ + M, O], [_ - M, O]);
k(s.alavanca, fa, Q, w, $);
if (q === 2) return;
j(s.alavanca, D([[11, 7.5], [16.2, 6.95], [17.1, 7], [17.4, 7.3], [17.4, 7.7], [11, 7.7]]), _ - L + 0.55, _ + L - 0.55, $);
var ia = D(q === 0 ? [[4.6, 7.75], [4.6, 7.2], [5.2, 7], [5.2, 3.3], [5.4, 2.6], [5.9, 2], [6.7, 1.75], [8.5, 1.75], [9.2, 2.05], [10.2, 2.9], [12.4, 4.9], [14.4, 6.2], [16.8, 7.1], [16.8, 7.75]] : [[4.6, 7.75], [5.2, 3], [6.7, 1.75], [8.5, 1.75], [12.4, 4.9], [16.8, 7.1], [16.8, 7.75]]);
[-1, 1].forEach(function (ja) { var ka = _ + ja * (L - 0.03), la = _ + ja * (L - 0.6); j(s.alavanca, ia, Math.min(ka, la), Math.max(ka, la), $); });
j(s.mola, l(D(q === 0 ? [[10.6, 2.15], [9.9, 3.4], [9.1, 4.9], [8.6, 5.9], [7.7, 6.5], [6.6, 6.55], [5.9, 6.1], [5.6, 5.2], [5.55, 2.1]] : [[10.6, 2.15], [8.6, 5.9], [6.6, 6.55], [5.55, 2.1]]), 0.34), _ - x * 0.27, _ + x * 0.27);
})(z);
if (q === 0) {
var R = g(), S = Math.floor((t - 1) / 2), T = E(S), U = w + 0.02, V = u / 2 + 0.02, W = F / 2;
if (y !== S + 1) { R.texto(s.preto, String(p.marca || ""), v * 0.775, 0.95 * B, 1.45 * B, function (Z, _) { return [T + _, U, Z]; }, { alinha: "centro", peso: 0.24 }); R.texto(s.preto, "221", v * 0.82, -1.1 * B, 1.5 * B, function (Z, _) { return [T + _, U, Z]; }, { alinha: "centro", peso: 0.15 }); }
var X = function (Z, _) { return [-V, _, W + Z]; }, Y = function (Z, _) { return [V, _, W - Z]; };
R.texto(s.preto, String(p.secao || ""), 0, 4.6 * C, 1.15 * B, Y, { alinha: "centro" }); R.texto(s.preto, "450V/" + Math.round(+p.corrente || 0) + "A", 0, 2.9 * C, 1.15 * B, Y, { alinha: "centro" });
R.texto(s.preto, String(Math.round(+p.decape || 0)), 2.6 * B, 2.4 * C, 1.4 * B, X, { alinha: "centro" });
r.chapado(s.preto, [[-2.4 * B, 2.33 * C], [0.8 * B, 2.33 * C], [0.8 * B, 2.47 * C], [-2.4 * B, 2.47 * C]], X); r.chapado(s.preto, [[4.3 * B, 2.33 * C], [6.2 * B, 2.33 * C], [6.2 * B, 2.47 * C], [4.3 * B, 2.47 * C]], X);
r.chapado(s.preto, [[-2.4 * B, 2.05 * C], [-2.4 * B, 2.75 * C], [-3.8 * B, 2.4 * C]], X); r.chapado(s.preto, [[6.2 * B, 2.05 * C], [7.8 * B, 2.4 * C], [6.2 * B, 2.75 * C]], X);
}
return [s, i];
}
var n = 88;
var o = { VERSAO: 1, GERADORES: { ele_emenda_alavanca: m }, ORCAMENTO: { ele_emenda_alavanca: 5000 }, TEXTOS: { ele_emenda_alavanca: { secao: 1, marca: 1 } } };
a.EleFotoEmenda = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
