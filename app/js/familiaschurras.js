/*RA:a9b3ca58c002ef471f3b7e29a35f27c6:317bc7d2b690475e20a52157164bb06d*/
(function (a) {
"use strict";
function b(w, x) {
if (a[w]) return a[w];
if (typeof require === "function") { try { return require("./" + x); } catch (y) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
if (!c || !c.def) return;
var d = c.MAT, e = c.P, f = c.T, g = c.def, h = c.H;
var i = "tijolinho aparente", j = "tijolinho escuro", k = "Medida de projeto tirada da imagem de referência — conferir no executivo.";
function l(w, x) { return w < x ? w : x; }
function m(w, x) { return w > x ? w : x; }
function n(w, x, y, z, A, B, C, D, E) {
E = m(5, E || 9);
var F = Math.PI * (B + C / 2) / E * 1.02;
for (var G = 0; G < E; G++) {
var H = (G + 0.5) * 180 / E, I = H * Math.PI / 180;
w.caixa(x, y + B * Math.cos(I), z + B * Math.sin(I), A, F, C, D, { rotZ: H - 90 });
}
}
function o(w, x, y, z, A, B, C, D, E) {
w.caixa(x, y, z, A, B, C, D);
var F = l(E || 0, 24);
for (var G = 1; G <= F; G++) w.caixa(d.GRAFITE, y, z + C * G / (F + 1), A + D / 2 + 0.0015, B * 0.999, 0.004, 0.003);
}
function p(w, x, y, z, A, B, C) { w.caixaR(x, y, z, A + C / 2, B, 0.04, C, 0.004, { k: 1 }); }
function q(w, x, y, z, A, B, C) {
var D = 0.08;
w.caixa(d.GRAFITE, y, 0, B / 2 - 0.03, z - 0.02, D, B - 0.08);
w.caixa(x, y, D, B / 2, z, A - D, B);
var E = m(1, C), F = (z - 0.02) / E;
for (var G = 0; G < E; G++) {
var H = y - (z - 0.02) / 2 + F * (G + 0.5);
h.porta(w, x, H, D + 0.015, B, F - 0.006, A - D - 0.03, 0.02, "friso");
w.caixa(d.PRETO, H + (G % 2 ? -1 : 1) * (F / 2 - 0.05), A - 0.2, B + 0.022, 0.012, 0.16, 0.012);
}
}
function r(w, x, y, z, A, B) {
w.caixa(d.INOX, x, y + 0.002, z, A, 0.012, B);
w.caixa(d.GRAFITE, x, y + 0.012, z, A - 0.06, 0.004, B - 0.06);
w.cil(d.INOX, x + A / 2 + 0.07, y, z - B / 2 + 0.05, 0.018, 0.26, { seg: 10 });
w.cilH(d.INOX, x + A / 2 + 0.07, y + 0.26, z - B / 2 + 0.12, 0.011, 0.14, "z", { seg: 8 });
}
function s(w, x, y, z, A, B, C) {
w.caixa(d.INOX, x, y, z, A, 0.03, B);
var D = m(3, Math.round(A / 0.06));
for (var E = 0; E < D; E++) w.cilH(d.INOX, x - A / 2 + 0.03 + E * (A - 0.06) / (D - 1), y + 0.16, z, 0.004, B - 0.04, "z", { seg: 6 });
w.cilH(d.INOX, x, y + 0.16, z - B / 2 + 0.03, 0.005, A - 0.04, "x", { seg: 6 });
if (C) for (var F = 0; F < 3; F++) {
var G = x - A / 2 + 0.09 + F * (A - 0.18) / 2;
w.cilH(d.INOX, G, y + 0.26, z + 0.04, 0.0045, B + 0.16, "z", { seg: 6 });
w.cilH("madeira clara", G, y + 0.26, z + B / 2 + 0.16, 0.011, 0.07, "z", { seg: 8 });
}
}
function t(w, x, y, z, A, B) {
var C = 0.10, D = 0.05, E = A / 2 - 0.05;
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (F) { w.caixa(x, y + F[0] * E, B - D - C, z + F[1] * E, 0.09, C, 0.09); });
w.caixa(d.PEDRA, y, B - D, z, A + 0.14, D, A + 0.14);
}
function u(w, x, y, z, A) {
var B = 0.10, C = z / 2 - 0.02;
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (D) { w.caixa(d.PRETO, x + D[0] * C, A - 0.10 - B, y + D[1] * C, 0.03, B, 0.03); });
w.tronco(d.PRETO, x, A - 0.10, y, z + 0.14, z + 0.14, 0.05, 0.05, 0.10);
}
function v(w, x, y, z, A, B) {
w.caixa(d.INOX, x, B - 0.03, y, z + 0.20, 0.012, A + 0.20);
w.caixa(d.INOX, x, B - 0.03, y + (A + 0.05) / 2, z + 0.05, 0.16, 0.012);
w.caixa(d.INOX, x, B - 0.03, y - (A + 0.05) / 2, z + 0.05, 0.16, 0.012);
w.caixa(d.INOX, x + (z + 0.05) / 2, B - 0.03, y, 0.012, 0.16, A + 0.05);
w.caixa(d.INOX, x - (z + 0.05) / 2, B - 0.03, y, 0.012, 0.16, A + 0.05);
}
g({
id: "ra-lazer-churrasqueira-tijolinho-a", categoria: "lazer", nome: "Churrasqueira de tijolinho — opção A (simples)",
descricao: "Churrasqueira de tijolinho aparente com a chaminé até o teto, forno de tijolinho ao lado (boca em arco) e bancada de granito preto com cuba e armário inferior de madeira. " + k,
parametros: [e("Largura_bancada", "comprimento", 1.80, "Dimensões", "Largura da bancada com cuba. " + k), e("Largura_forno", "comprimento", 0.75, "Dimensões", "Largura do bloco do forno. " + k),
e("Largura_torre", "comprimento", 0.90, "Dimensões", "Largura da torre da churrasqueira. " + k), e("Profundidade", "comprimento", 0.65, "Dimensões", "Profundidade do bloco de tijolinho. " + k),
e("Profundidade_bancada", "comprimento", 0.60, "Dimensões", "Profundidade da bancada. " + k), e("Altura_bancada", "comprimento", 0.90, "Dimensões"),
e("Altura_forno", "comprimento", 1.15, "Dimensões", "Altura do bloco do forno. " + k), e("Boca_largura", "comprimento", 0.60, "Dimensões", "Largura da boca da churrasqueira"),
e("Boca_altura", "comprimento", 0.45, "Dimensões", "Altura da boca da churrasqueira"), e("Altura_boca", "comprimento", 0.62, "Dimensões", "Cota da base da boca"),
e("Altura_total", "comprimento", 4.60, "Dimensões", "Do piso ao TOPO do chapéu: a chaminé atravessa a cobertura e sai 0,60 m acima do ponto mais alto da telha/platibanda num raio de 3 m (regra usual — CONFERIR; o gerador da obra a calcula por modelo)", "instancia"),
e("Cota_telha", "comprimento", 3.70, "Dimensões", "Cota da telha onde a chaminé a atravessa: aí entra o rufo de arremate (o gerador da obra a calcula por modelo)", "instancia"),
e("Cuba", "simnao", true, "Opções", "Cuba de inox na bancada"),
e("Tijolo", "material", i, "Materiais"), e("Madeira", "material", "madeira nogueira", "Materiais"), e("Granito", "material", "granito preto", "Materiais")],
tipos: [f("a", "Opção A — bancada 1,80 + forno + torre", {}), f("a-curta", "Opção A curta — bancada 1,40", { Largura_bancada: 1.40 })],
gerar: function (w, x) {
var y = x.Largura_bancada, z = x.Largura_forno, A = x.Largura_torre, B = x.Profundidade, C = l(x.Profundidade_bancada, B), D = x.Altura_bancada, E = m(x.Altura_total, 2.4), F = x.Tijolo;
var G = y + z + A, H = -G / 2, I = H + y / 2, J = H + y + z / 2, K = H + y + z + A / 2;
q(w, x.Madeira, I, y, D - 0.04, C, m(2, Math.round(y / 0.6)));
p(w, x.Granito, I, D - 0.04, 0, y + 0.02, C + 0.03);
w.caixa(d.LOUCA, I, D, 0.008, y, 0.62, 0.016);
if (x.Cuba) r(w, I - y * 0.18, D, C / 2, l(0.55, y * 0.4), l(0.42, C - 0.12));
var L = m(x.Altura_forno, 0.9);
o(w, F, J, 0, B / 2, z, L, B, 12);
var M = l(0.19, z * 0.3), N = 0.34;
w.caixa(d.PRETO, J, N, B + 0.002, M * 2, M + 0.2, 0.012);
n(w, F, J, N + 0.2, B, M, 0.07, 0.07, 9);
w.caixa(d.PEDRA, J, L, B / 2, z + 0.04, 0.04, B + 0.04);
var O = x.Altura_boca, P = l(x.Boca_largura, A - 0.24), Q = x.Boca_altura, R = O + Q + 0.12;
o(w, F, K, 0, B / 2, A, R, B, 18);
w.caixa(d.PRETO, K, O, B + 0.002, P, Q, 0.012);
s(w, K, O + 0.02, (B + 0.12) / 2 - 0.02, P - 0.04, B - 0.12, false);
w.caixa(d.GRAFITE, K, O + Q, B + 0.004, P + 0.04, 0.04, 0.012);
var S = m(0.1, E - R - 0.5 - 0.12), T = B / 2 - (B - 0.5) / 2;
w.tronco(F, K, R, B / 2, A, B, 0.50, 0.50, 0.5);
o(w, F, K, R + 0.5, T, 0.50, S, 0.50, l(30, Math.round(S / 0.1)));
t(w, F, K, T, 0.50, E);
if (x.Cota_telha > R + 0.5 && x.Cota_telha < E - 0.2) v(w, K, T, 0.50, 0.50, x.Cota_telha);
w.caixa(d.PEDRA, K, 0, B / 2, A + 0.04, 0.05, B + 0.04);
}
});
g({
id: "ra-lazer-churrasqueira-tijolinho-b", categoria: "lazer", nome: "Churrasqueira de tijolinho — opção B (modelada)",
descricao: "Bloco de tijolinho escuro com churrasqueira de inox (grelhas e espetos), forno com porta de vidro e nicho de lenha, bancada de granito escuro, coifa preta suspensa e marcenaria planejada (armário inferior de madeira, nicho de micro-ondas, armário superior com porta de vidro). " + k,
parametros: [e("Largura_marcenaria", "comprimento", 0.95, "Dimensões", "Largura da marcenaria (armário + nicho de micro-ondas). " + k), e("Largura_churrasqueira", "comprimento", 0.95, "Dimensões", "Largura do bloco da churrasqueira. " + k),
e("Largura_forno", "comprimento", 1.05, "Dimensões", "Largura do bloco do forno com o nicho de lenha. " + k), e("Largura_armario", "comprimento", 0.60, "Dimensões", "Largura do armário da ponta. " + k),
e("Profundidade", "comprimento", 0.65, "Dimensões", "Profundidade dos blocos de tijolinho. " + k), e("Profundidade_bancada", "comprimento", 0.60, "Dimensões"),
e("Altura_bancada", "comprimento", 0.90, "Dimensões"), e("Boca_largura", "comprimento", 0.68, "Dimensões", "Largura da boca da churrasqueira de inox"),
e("Boca_altura", "comprimento", 0.50, "Dimensões", "Altura da boca da churrasqueira de inox"), e("Altura_boca", "comprimento", 0.95, "Dimensões", "Cota da base da boca"),
e("Altura_total", "comprimento", 4.60, "Dimensões", "Do piso ao TOPO dos chapéus: a chaminé do bloco e o duto da coifa atravessam a cobertura e saem 0,60 m acima do ponto mais alto da telha/platibanda num raio de 3 m (regra usual — CONFERIR; o gerador da obra a calcula por modelo)", "instancia"),
e("Cota_telha", "comprimento", 3.70, "Dimensões", "Cota da telha onde chaminé e duto a atravessam: aí entra o rufo de arremate (o gerador da obra a calcula por modelo)", "instancia"),
e("Cota_coifa", "comprimento", 1.62, "Dimensões", "Cota da boca da coifa preta"),
e("Tijolo", "material", j, "Materiais"), e("Madeira", "material", "madeira nogueira", "Materiais"), e("Granito", "material", "granito preto", "Materiais")],
tipos: [f("b", "Opção B — marcenaria + churrasqueira + forno + armário", {}), f("b-sem-armario", "Opção B sem o armário da ponta", { Largura_armario: 0.30 })],
gerar: function (w, x) {
var y = x.Largura_marcenaria, z = x.Largura_churrasqueira, A = x.Largura_forno, B = x.Largura_armario, C = x.Profundidade, D = l(x.Profundidade_bancada, C), E = x.Altura_bancada, F = m(x.Altura_total, 2.6), G = x.Tijolo, H = x.Madeira;
var I = y + z + A + B, J = -I / 2, K = J + y / 2, L = J + y + z / 2, M = J + y + z + A / 2, N = J + y + z + A + B / 2;
p(w, x.Granito, K, E - 0.04, 0, y + 0.02, D + 0.03);
p(w, x.Granito, M, E - 0.04, 0, A + 0.02, C + 0.03);
p(w, x.Granito, N, E - 0.04, 0, B + 0.02, D + 0.03);
q(w, H, K, y, E - 0.04, D, 2);
w.caixa(d.LOUCA, K, E, 0.008, y, 1.55, 0.016);
var O = l(0.66, y - 0.14), P = 0.46, Q = E + 0.62, R = 0.40;
w.caixa(H, K, Q - 0.02, R / 2, O + 0.04, 0.02, R); w.caixa(H, K, Q + P, R / 2, O + 0.04, 0.02, R);
[-1, 1].forEach(function (na) { w.caixa(H, K + na * (O / 2 + 0.01), Q, R / 2, 0.02, P, R); });
w.caixa(d.INOX, K, Q + 0.02, R / 2 - 0.02, O - 0.1, P - 0.05, R - 0.1);
w.caixa(d.PRETO, K - 0.06, Q + 0.05, R / 2 + (R - 0.1) / 2 - 0.02 + 0.012, O - 0.3, P - 0.11, 0.008);
w.caixa(d.INOX, K + (O - 0.1) / 2 - 0.06, Q + 0.06, R / 2 + (R - 0.1) / 2 - 0.02 + 0.012, 0.09, P - 0.13, 0.008);
var S = Q + P + 0.1, T = l(0.7, F - S - 0.1), U = y - 0.04;
if (T > 0.25) {
w.caixa(H, K, S, 0.17, U, T, 0.34);
w.caixa("vidro", K, S + 0.04, 0.345, U - 0.1, T - 0.08, 0.01);
h.cava(w, K + U / 2 - 0.06, S + T / 2, 0.355, 0.16, d.PRETO);
[[-1, 0], [1, 0]].forEach(function (na) { w.caixa(H, K + na[0] * (U / 2 - 0.04), S + 0.02, 0.346, 0.03, T - 0.04, 0.012); });
}
var V = l(F - 0.6, 2.25);
o(w, G, L, 0, C / 2, z, V, C, 22);
var W = C / 2 - (C - 0.5) / 2, X = m(0.1, F - V - 0.12);
w.tronco(G, L, V, C / 2, z, C, 0.50, 0.50, 0.30);
o(w, G, L, V + 0.30, W, 0.50, m(0.05, X - 0.30), 0.50, l(30, Math.round(X / 0.1)));
t(w, G, L, W, 0.50, F);
if (x.Cota_telha > V + 0.3 && x.Cota_telha < F - 0.2) v(w, L, W, 0.50, 0.50, x.Cota_telha);
var Y = l(x.Boca_largura, z - 0.2), Z = x.Boca_altura, _ = x.Altura_boca;
w.caixa(d.PRETO, L, _, C + 0.002, Y + 0.06, Z, 0.012);
w.caixa(d.INOX, L, _ - 0.04, C + 0.004, Y + 0.1, 0.04, 0.012);
s(w, L, _ + 0.02, (C + 0.1) / 2 - 0.02, Y - 0.04, C - 0.1, true);
w.caixa(d.INOX, L - 0.12, _ - 0.30, C + 0.003, l(0.30, z - 0.2), 0.14, 0.012);
w.caixa(d.PRETO, L + 0.12 - 0.12, _ - 0.255, C + 0.012, 0.12, 0.012, 0.012);
var $ = 0.10, aa = l(0.42, _ - 0.45), ba = l(0.42, z - 0.2);
if (aa > 0.12) {
w.caixa(d.PRETO, L, $, C + 0.003, ba, aa, 0.012);
for (var ca = 0; ca < 7; ca++) w.caixa(d.GRAFITE, L, $ + 0.03 + ca * (aa - 0.06) / 6, C + 0.012, ba - 0.04, 0.012, 0.012);
}
var da = E - 0.04;
o(w, G, M, 0, C / 2, A, da, C, 12);
var ea = l(0.46, A - 0.3), fa = 0.50, ga = 0.34;
w.caixa(d.PRETO, M, fa - 0.03, C + 0.003, ea + 0.1, ga + 0.06, 0.02);
w.caixa("vidro fume", M, fa, C + 0.016, ea, ga, 0.008);
w.caixa(d.INOX, M + ea / 2 - 0.03, fa + 0.02, C + 0.026, 0.012, ga - 0.04, 0.012);
var ha = l(0.20, A * 0.22), ia = 0.04;
w.caixa(d.PRETO, M, ia, C + 0.002, ha * 2, ha + 0.08, 0.012);
n(w, G, M, ia + 0.08, C, ha, 0.06, 0.07, 9);
for (var ja = 0; ja < 7; ja++) w.cilH("madeira escura", M - ha + 0.05 + (ja % 4) * ((ha * 2 - 0.1) / 3), ia + 0.03 + Math.floor(ja / 4) * 0.07, C - 0.18, 0.035, 0.30, "z", { seg: 8 });
q(w, H, N, B, E - 0.04, D, m(1, Math.round(B / 0.5)));
var ka = x.Cota_coifa, la = l(0.95, A + 0.05), ma = M + 0.0;
if (F - ka > 0.5) {
w.tronco(d.PRETO, ma, ka, C * 0.55, la, C * 0.85, 0.36, 0.36, 0.55);
w.caixa(d.PRETO, ma, ka + 0.55, C * 0.55, 0.36, m(0.05, F - ka - 0.55 - 0.10), 0.36);
u(w, ma, C * 0.55, 0.36, F);
if (x.Cota_telha > ka + 0.6 && x.Cota_telha < F - 0.2) v(w, ma, C * 0.55, 0.36, 0.36, x.Cota_telha);
w.caixa(d.GRAFITE, ma, ka, C * 0.55 + C * 0.85 / 2 - 0.004, la, 0.03, 0.012);
}
w.caixa(d.PEDRA, L, 0, C / 2, z + 0.04, 0.04, C + 0.04);
}
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
