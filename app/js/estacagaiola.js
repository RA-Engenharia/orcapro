/*RA:272f379a9732a44eac1614165f042d95:a2ccf15fbbb8a84d831786be1add64c3*/
(function (a) {
"use strict";
var b = [["espiral", "Em espiral (fio único)"], ["aneis", "Estribos circulares"], ["hexagonal", "Hexagonal (6 barras)"], ["soltas", "Barras soltas, sem estribo"]];
var c = { espiral: "espiral", aneis: "estribo circular", hexagonal: "estribo hexagonal" };
function d(k) { return k === 4 ? Math.PI / 4 : Math.PI / 2; }
function e(k) { return b.some(function (l) { return l[0] === k; }) ? k : "espiral"; }
function f(k, l, m, n, o) { var p = l / 2 - m; if (k === "soltas") return p - o / 20; return k === "hexagonal" ? p - (n / 10 + o / 20) / Math.cos(Math.PI / 6) : p - n / 10 - o / 20; }
function g(k, l, m, n, o, p, q) {
if (k === "soltas" || !(p > 0) || !(o > 0)) return null; var r = l - 2 * m, s = r - n / 10, t = { tipo: k, diam: r, s: o, phi: n };
if (k === "espiral") { t.qtd = 1; t.voltas = p / o; t.C = t.voltas * Math.sqrt(Math.pow(Math.PI * s, 2) + o * o) + 3 * Math.PI * s; }
else { t.qtd = Math.floor(p / o + 1e-6) + 1; t.C = (k === "hexagonal" ? 3 * r : Math.PI * r) + 2 * q; if (k === "hexagonal") t.lado = r / 2; }
return t;
}
function h(k, l, m, n, o) {
if (!k || !l) return []; var p = l.phi, q = (l.diam * 10 - p) / 2, r = [], s, t, u = 24, v = [];
if (l.tipo === "hexagonal") { q = l.diam * 5 - p / 2 / Math.cos(Math.PI / 6); for (s = 0; s <= 6; s++) { t = d(6) + s * Math.PI / 3; r.push([m + Math.cos(t) * q, n, Math.sin(t) * q]); } return [k.item(p, "E", r, [[l.qtd, 0, -l.s * 10, 0]])]; }
function w(z, A) { var B = []; for (var C = 0; C <= u; C++) { var D = Math.PI / 4 + C * 2 * Math.PI / u; B.push([m + Math.cos(D) * q, z - A * C / u, Math.sin(D) * q]); } return B; }
if (l.tipo === "aneis") return [k.item(p, "E", w(n, 0), [[l.qtd, 0, -l.s * 10, 0]])];
var x = Math.max(1, Math.floor(l.voltas + 1e-6)), y = l.voltas - x; v.push(k.item(p, "E", w(n, l.s * 10), [[x, 0, -l.s * 10, 0]])); v.push(k.item(p, "E", w(n, 0), [])); v.push(k.item(p, "E", w(n - o * 10, 0), []));
if (y > 0.02) { r = w(n - x * l.s * 10, l.s * 10); v.push(k.item(p, "E", r.slice(0, Math.max(2, Math.ceil(u * y) + 1)), [])); } return v;
}
function i(k, l, m, n, o) {
var p = k.E.T, q = o.fmtG, r = 0.5, s = l.dE > 70 ? 0.5 : 1, t = l.medida, u, v = m + 14, w = n + 5, x = 210, y = l.sobe + l.desce, z = y > x + 30, A = z ? x - 50 : y, B = z ? 50 : 0, C = z ? 7 : 0;
var D = [], E = ""; ("ESTACA " + (l.nomes.length > 1 ? "DOS BLOCOS " : "DO BLOCO ") + l.nomes.join(", ")).split(" ").forEach(function (da) { if ((E + " " + da).length > 40) { D.push(E); E = da; } else E = E ? E + " " + da : da; }); D.push(E);
D.forEach(function (da, ea) { k.texto(m, w + ea * 5.4, da, 4, { peso: 0.18, attr: ea ? "" : ' data-estaca-nome="' + l.nome + '"' }); }); w += D.length * 5.4 - 1;
k.texto(m, w, "(" + l.qtd + "x) Ø " + Math.round(l.dE) + " cm · ESC 1:20", p.barra); w += 9;
var F = l.dE * r, G = l.raio * r, H = v + F / 2, I = w, J = w + l.sobe * r, K = w + A * r, L = K + C, M = L + B * r, N = M + 5, O = t ? t.diam / 2 * r : 0;
function P(da) { return da <= A ? w + da * r : L + (da - (y - B)) * r; }
k.abreBloco(l.nome + "-ELEVACAO", 20, v - 12, w - 3, F + 30, N - w + 6);
k.linha(v - 7, J, v + F + 7, J, "EST-OCULTA"); [v, v + F].forEach(function (da) { k.linha(da, J, da, K, "EST-ARM-CONTORNO"); k.linha(da, L, da, N, "EST-ARM-CONTORNO"); }); k.linha(v, N, v + F, N, "EST-ARM-CONTORNO");
if (z) [K, L].forEach(function (da) { k.poli([[v - 3, da], [H - 1.5, da], [H - 0.7, da - 1.6], [H + 0.7, da + 1.6], [H + 1.5, da], [v + F + 3, da]], "EST-COTA", false); });
var Q = {}; for (u = 0; u < l.n; u++) Q[(Math.cos(d(l.n) + 2 * Math.PI * u / l.n) * G).toFixed(1)] = 1;
k.bit(l.phi); Object.keys(Q).forEach(function (da) { da = H + Number(da); k.linha(da, I, da, K, "EST-ARM-LONG"); if (z) k.linha(da, L, da, M, "EST-ARM-LONG"); });
function R(da, ea) { return da >= l.sobe - 0.01 && (ea <= A || da >= y - B) && ea <= y + 0.01; }
if (t) { k.bit(t.phi);
if (t.tipo === "espiral") { k.linha(H - O, P(l.sobe) + 0.4, H + O, P(l.sobe) + 0.4, "EST-ARM-ESTRIBO"); k.linha(H - O, M, H + O, M, "EST-ARM-ESTRIBO"); for (u = 0; u * t.s / 2 < l.desce; u++) { var S = l.sobe + u * t.s / 2, T = Math.min(y, S + t.s / 2); if (R(S, T)) k.linha(H + (u % 2 ? O : -O), P(S) + 0.4, H + (u % 2 ? -O : O), P(T), u % 2 ? "EST-ARM-LONG-ELEV" : "EST-ARM-ESTRIBO"); } }
else for (u = 0; u < t.qtd; u++) { var U = l.sobe + u * t.s; if (R(U, U)) k.linha(H - O, P(U) + 0.4, H + O, P(U) + 0.4, "EST-ARM-ESTRIBO"); }
}
k.bit(); k.cota(v, I, v, J, -6, q(Math.round(l.sobe))); k.cota(v, J, v, M, -6, q(Math.round(l.desce))); k.fechaBloco();
k.texto(v + F + 8, J + 0.8, "topo da estaca", p.estriboTrecho, { cam: "EST-COTA" }); k.texto(H, N + 5, "ELEVAÇÃO", p.barra, { al: "C", cam: "EST-TITULO" });
var V = l.dE / 2 * s, W = v + F + 34 + V, X = w + V + 2, Y; W = Math.max(W, v + F + 34 + 12); k.abreBloco(l.nome + "-CORTE", s === 1 ? 10 : 20, W - V - 3, X - V - 3, 2 * V + 6, 2 * V + 6); k.circ(W, X, V, "EST-ARM-CONTORNO");
function Z(da, ea, fa, ga) { var ha = []; for (var ia = 0; ia < 6; ia++) ha.push([da + Math.cos(d(6) + ia * Math.PI / 3) * fa, ea + Math.sin(d(6) + ia * Math.PI / 3) * fa]); k.poli(ha, ga, true); }
if (t) { k.bit(t.phi); if (t.tipo === "hexagonal") Z(W, X, t.diam / 2 * s, "EST-ARM-ESTRIBO"); else k.circ(W, X, t.diam / 2 * s, "EST-ARM-ESTRIBO"); }
k.bit(l.phi); for (u = 0; u < l.n; u++) { Y = d(l.n) + 2 * Math.PI * u / l.n; k.ponto(W + Math.cos(Y) * l.raio * s, X + Math.sin(Y) * l.raio * s, 0.7); }
k.bit(); k.fechaBloco(); k.texto(W, X + V + 5, "CORTE", p.barra, { al: "C", cam: "EST-TITULO" }); k.texto(W, X + V + 8.5, "ESC 1:" + (s === 1 ? 10 : 20) + ", cobrimento " + q(l.cob), p.estriboTrecho, { al: "C", cam: "EST-COTA" });
var _ = v + F + 26, $ = X + V + 18, aa = 0, ba = 0.3;
l.posicoes.forEach(function (da) {
var ea = Math.round(da.qtd) + " Ø " + q(da.phi) + " " + da.id + (da.s ? " C/" + q(da.s) : "") + " C=" + Math.round(da.comprimentoCm), fa; k.texto(_, $, da.nome, p.estriboTrecho);
k.texto(_, $ + 3.8, ea, p.barra, { attr: ' data-pos="' + da.id + '" data-elem="' + o.esc(da.elemento) + '" data-qtd="' + da.qtd + '" data-phi="' + q(da.phi) + '" data-c="' + Math.round(da.comprimentoCm) + '"' }); $ += 7; k.bit(da.phi);
if (da.tipo === "estaca") { fa = Math.min(da.reto * ba, 48); k.linha(_, $, _ + fa, $, "EST-ARM-LONG"); k.texto(_ + fa / 2, $ + 3, q(Math.round(da.reto)), p.estriboTrecho, { al: "C", cam: "EST-COTA" }); $ += 9; }
else if (t.tipo === "espiral") {
fa = t.diam * ba; var ga = 4, ha = 3.2, ia; k.linha(_, $, _ + fa, $, "EST-ARM-ESTRIBO"); for (ia = 0; ia < ga; ia++) { k.linha(_, $ + ia * ha, _ + fa, $ + (ia + 0.5) * ha, "EST-ARM-ESTRIBO"); k.linha(_ + fa, $ + (ia + 0.5) * ha, _, $ + (ia + 1) * ha, "EST-ARM-LONG-ELEV"); } k.linha(_, $ + ga * ha, _ + fa, $ + ga * ha, "EST-ARM-ESTRIBO");
["Ø " + q(Math.round(t.diam)) + " por fora", "passo de " + q(t.s), (Math.round(t.voltas * 10) / 10 + " voltas").replace(".", ","), "e 1,5 volta fechada em cada ponta"].forEach(function (ja, ka) { k.texto(_ + fa + 2, $ + 1.6 + ka * 3.4, ja, p.estriboTrecho, { cam: "EST-COTA" }); }); fa += 2 + o.larguraRotulo(k.E, "e 1,5 volta fechada em cada ponta", p.estriboTrecho); $ += ga * ha + 7;
} else { fa = t.diam * ba; if (t.tipo === "hexagonal") Z(_ + fa / 2, $ + fa / 2, fa / 2, "EST-ARM-ESTRIBO"); else k.circ(_ + fa / 2, $ + fa / 2, fa / 2, "EST-ARM-ESTRIBO"); k.texto(_ + fa + 2, $ + fa / 2 + 0.8, t.tipo === "hexagonal" ? "6 lados de " + q(Math.round(t.lado * 10) / 10) : "Ø " + q(Math.round(t.diam)) + " por fora", p.estriboTrecho, { cam: "EST-COTA" }); fa += 24; $ += t.diam * ba + 7; }
k.bit(); aa = Math.max(aa, fa, o.larguraRotulo(k.E, ea, p.barra), o.larguraRotulo(k.E, da.nome, p.estriboTrecho));
});
var ca = Math.max.apply(null, D.map(function (da) { return o.larguraRotulo(k.E, da, 4); })); return { w: Math.max(_ + aa + 4 - m, W + V + 6 - m, ca + 4), h: Math.max(N + 8, $) - n };
}
var j = { TIPOS: b, NOMES: c, ini: d, tipo: e, raioBarra: f, medida: g, itens: h, desenha: i };
a.EstacaGaiola = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
