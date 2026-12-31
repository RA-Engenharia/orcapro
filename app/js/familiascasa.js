/*RA:63af878d62f4fbc4fb4549e8bea4a285:c51dc87f9933bb4cf3f5fddccb56f787*/
(function (a) {
"use strict";
function b(x, y) {
if (a[x]) return a[x];
if (typeof require === "function") { try { return require("./" + y); } catch (z) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
if (!c || !c.def) return;
var d = c.MAT, e = c.P, f = c.T, g = c.def, h = c.H;
var i = d.ACRILICO;
var j = "Ripado de madeira (freijó)";
var k = "Medida de projeto (marcenaria sob medida) — conferir no local antes de produzir.";
function l(x, y) { return typeof x === "number" && isFinite(x) ? x : y; }
function m(x, y, z) { return x < y ? y : (x > z ? z : x); }
function n(x, y, z) { return e(x, "material", y, "Materiais", z); }
function o(x, y, z) { return e(x, "comprimento", y, "Dimensões", z); }
function p(x, y, z) { return e(x, "inteiro", y, "Construção", z); }
function q(x, y, z) { return e(x, "simnao", y, "Construção", z); }
function r(x, y, z) {
return [e("Estilo", "texto", x, "Identificação"), e("Descricao", "texto", y, "Identificação"),
e("Ferragens", "texto", z, "Ferragens")];
}
function s(x, y, z, A, B, C, D, E, F, G) {
var H = A - z, I = Math.max(1, Math.floor((H + F) / (E + F))), J = I > 1 ? (H - E) / (I - 1) : 0, K;
for (K = 0; K < I; K++) x.caixa(y, I > 1 ? z + E / 2 + K * J : (z + A) / 2, B, D, E, C, G);
}
function t(x, y, z, A, B, C, D, E, F, G, H, I) {
h.giro(x, y, A + F * D / 2, B + E / 2, C, F, function () {
h.porta(x, z, A, B, C, D, E, 0.018, G || "liso");
if (H === "vertical") h.puxador(x, A - F * (D / 2 - 0.045), B + E / 2, C + 0.009, Math.min(0.32, E * 0.4), true, I);
else if (H === "topo") x.caixa(I, A, B + E - 0.012, C + 0.014, D * 0.7, 0.012, 0.012);
else if (H === "base") x.caixa(I, A, B, C + 0.014, D * 0.7, 0.012, 0.012);
else h.cava(x, A - F * (D / 2 - 0.08), B + E - 0.04, C + 0.009, 0.1);
});
}
function u(x, y, z, A, B, C, D, E, F, G) {
h.gaveta(x, y, F * 0.7, function () {
h.porta(x, z, A, B, C, D, E, 0.018, "liso");
x.caixa(G, A, B + E - 0.012, C + 0.014, Math.min(D * 0.75, 0.6), 0.012, 0.012);
h.gavetaCaixa(x, j, A, B, C, D, E, F);
});
}
function v(x, y, z, A, B, C, D) {
x.caixa(d.INOX, y, A - D, z, B, 0.008, C);
[-1, 1].forEach(function (E) {
x.caixa(d.INOX, y + E * (B / 2 - 0.004), A - D, z, 0.008, D - 0.002, C);
x.caixa(d.INOX, y, A - D, z + E * (C / 2 - 0.004), B - 0.016, D - 0.002, 0.008);
});
x.cil(d.CROMO, y, A - D + 0.008, z, 0.028, 0.006, { seg: 14 });
}
function w(x, y, z, A, B, C, D, E, F) {
var G = (F || []).slice().sort(function (O, P) { return O.x - P.x; }), H = z, I, J;
for (I = 0; I < G.length; I++) {
J = G[I];
var K = J.x - J.w / 2, L = J.x + J.w / 2, M = J.z - J.d / 2, N = J.z + J.d / 2;
if (K > H) x.caixa(y, (H + K) / 2, D, (B + C) / 2, K - H, E, C - B);
if (M > B) x.caixa(y, J.x, D, (B + M) / 2, J.w, E, M - B);
if (C > N) x.caixa(y, J.x, D, (N + C) / 2, J.w, E, C - N);
H = L;
}
if (A > H) x.caixa(y, (H + A) / 2, D, (B + C) / 2, A - H, E, C - B);
}
g({
id: "ra-casa-painel-ripado", moveis: true, nome: "Painel ripado com porta mimetizada e móvel embutido",
descricao: "Painel de parede em ripas verticais de freijó, porta de correr que some no ripado e móvel suspenso embutido com gavetas e prateleira iluminada.",
parametros: [o("Largura", 6.28, k), o("Altura", 2.75), o("Ripa_largura", 0.03), o("Ripa_vao", 0.022),
q("Porta", true, "Porta de correr mimetizada"), o("Porta_largura", 1.00), o("Porta_altura", 2.40), o("Porta_centro", -2.11, "Do meio do painel ao meio da porta"),
q("Movel", true, "Móvel suspenso embutido"), o("Movel_largura", 4.50), o("Movel_centro", 0.86, "Do meio do painel ao meio do móvel"), o("Movel_profundidade", 0.30),
p("Gavetas", 6), n("Painel", j), n("Corpo", "mdf grafite"), n("Tampo", "quartzo branco"), n("Metal", "latão")]
.concat(r("Contemporâneo, madeira e grafite", "Painel ripado de piso a 2,75 m com porta de correr oculta e móvel suspenso de 30 cm.",
"Trilho superior embutido com amortecedor e guia de piso; corrediças ocultas com amortecimento; perfil puxador em latão escovado; fita de LED 3000 K.")),
tipos: [f("p628", "Painel 6,28 m com porta e móvel", {}), f("p300", "Painel 3,00 m só ripado", { Largura: 3.00, Porta: false, Movel: false })],
gerar: function (x, y) {
var z = m(l(y.Largura, 6.28), 1, 10), A = m(l(y.Altura, 2.75), 2.2, 3.8), B = m(l(y.Ripa_largura, 0.03), 0.015, 0.1), C = m(l(y.Ripa_vao, 0.022), 0.005, 0.1);
var D = !!y.Porta, E = m(l(y.Porta_largura, 1), 0.6, 1.4), F = m(l(y.Porta_altura, 2.4), 2.0, A), G = m(l(y.Porta_centro, 0), -(z - E) / 2, (z - E) / 2);
function H(T, U, V, W) {
if (U - T < 0.02) return;
x.caixa(y.Painel, (T + U) / 2, V, 0.029, U - T, W, 0.018);
s(x, y.Painel, T + 0.003, U - 0.003, V, W, 0.047, B, C, 0.018);
}
if (D) {
H(-z / 2, G - E / 2 - 0.004, 0, A); H(G + E / 2 + 0.004, z / 2, 0, A); H(G - E / 2 - 0.004, G + E / 2 + 0.004, F + 0.006, A - F - 0.006);
var I = G + E > z / 2 - E / 2 ? -1 : 1;
h.correr(x, "porta-mimetizada", I * (E - 0.04), function () {
x.caixa(y.Painel, G, 0.008, 0.032, E, F - 0.008, 0.018);
s(x, y.Painel, G - E / 2 + 0.003, G + E / 2 - 0.003, 0.008, F - 0.008, 0.050, B, C, 0.018);
x.caixa(y.Metal, G - I * (E / 2 - 0.09), 0.95, 0.062, 0.016, 0.28, 0.006);
});
x.caixa(d.PRETO, G + I * (E - 0.04) / 2, F, 0.012, E * 2 - 0.04, 0.04, 0.016);
} else H(-z / 2, z / 2, 0, A);
x.caixa(i, 0, A - 0.02, 0.008, z - 0.1, 0.012, 0.012);
if (y.Movel) {
var J = m(l(y.Movel_largura, 4.5), 0.8, z), K = m(l(y.Movel_profundidade, 0.3), 0.2, 0.5), L = l(y.Movel_centro, 0), M = m(Math.round(l(y.Gavetas, 6)), 1, 12);
var N = 0.062, O = 0.30, P = 0.40, Q = N + K - 0.009, R, S = J / M;
x.caixa(y.Corpo, L, O, N + (K - 0.02) / 2, J, P, K - 0.02);
for (R = 0; R < M; R++) u(x, "gaveta" + (R + 1), y.Painel, L - J / 2 + S * (R + 0.5), O + 0.004, Q, S - 0.006, P - 0.008, K - 0.06, y.Metal);
x.caixaR(y.Tampo, L, O + P, N + K / 2, J + 0.02, 0.025, K + 0.004, 0.004, { k: 1 });
x.caixa(i, L, O - 0.01, N + K / 2, J - 0.1, 0.01, 0.014);
x.caixaR(y.Corpo, L, 1.55, N + 0.12, J, 0.035, 0.24, 0.006, { k: 1 });
x.caixa(i, L, 1.54, N + 0.20, J - 0.1, 0.01, 0.014);
}
}
});
g({
id: "ra-casa-painel-tv", moveis: true, nome: "Painel de TV com rack suspenso e nichos",
descricao: "Painel liso frisado com rack suspenso (gavetas e nichos), filete de muxarabi, porta de correr oculta e espelho iluminado opcionais. A TV é peça à parte.",
parametros: [o("Largura", 2.40, k), o("Altura", 2.75), o("Friso_passo", 0.60, "Distância entre os frisos"),
o("Rack_largura", 2.40), o("Rack_centro", 0), o("Rack_altura", 0.28), o("Rack_cota", 0.26, "Do piso à base do rack"), o("Rack_profundidade", 0.40), p("Nichos", 2, "Vãos abertos no rack"),
o("Muxarabi_largura", 0.24, "0 = sem"),
q("Porta", false, "Porta de correr oculta no painel"), o("Porta_largura", 0.90), o("Porta_altura", 2.20), o("Porta_centro", 0),
q("Espelho", false, "Espelho de corpo inteiro com moldura de luz"), o("Espelho_largura", 0.55), o("Espelho_centro", 0),
n("Painel", j), n("Corpo", "mdf grafite"), n("Metal", "latão")]
.concat(r("Contemporâneo, madeira e grafite", "Painel de TV com afastamento da parede para luz indireta e rack suspenso.",
"Fixação em sarrafo francês; corrediças ocultas com fecho toque; porta de correr em trilho embutido; fita de LED 3000 K no perímetro.")),
tipos: [f("tv240", "Sala de TV 2,40 m", {}), f("tv400", "Suíte 4,00 m com porta oculta e espelho", { Largura: 4.00, Rack_largura: 1.72, Rack_centro: 0.50, Nichos: 0, Muxarabi_largura: 0, Porta: true, Porta_centro: -0.855, Espelho: true, Espelho_centro: 1.68 })],
gerar: function (x, y) {
var z = m(l(y.Largura, 2.4), 0.8, 7), A = m(l(y.Altura, 2.75), 2.0, 3.8), B = m(l(y.Friso_passo, 0.6), 0.2, 2);
var C = !!y.Porta, D = m(l(y.Porta_largura, 0.9), 0.6, 1.4), E = m(l(y.Porta_altura, 2.2), 1.9, A), F = m(l(y.Porta_centro, 0), -(z - D) / 2, (z - D) / 2);
var G = m(l(y.Muxarabi_largura, 0), 0, 0.8), H;
function I(Y, Z, _, $) { if (Z - Y > 0.02) x.caixa(y.Painel, (Y + Z) / 2, _, 0.048, Z - Y, $, 0.02); }
function J(Y, Z, _, $, aa) { var ba; for (ba = -z / 2 + B; ba < z / 2 - 0.05; ba += B) if (ba > Y + 0.03 && ba < Z - 0.03) x.caixa(d.PRETO, ba, _, aa, 0.008, $, 0.001); }
x.caixa(d.GRAFITE, 0, 0.02, 0.019, z - 0.12, A - 0.06, 0.038);
x.caixa(i, 0, A - 0.03, 0.02, z - 0.04, 0.012, 0.02); [-1, 1].forEach(function (Y) { x.caixa(i, Y * (z / 2 - 0.02), 0.05, 0.02, 0.012, A - 0.1, 0.02); });
if (C) {
I(-z / 2, F - D / 2 - 0.004, 0, A); I(F + D / 2 + 0.004, z / 2, 0, A); I(F - D / 2 - 0.004, F + D / 2 + 0.004, E + 0.006, A - E - 0.006);
J(-z / 2, F - D / 2, 0, A, 0.0585); J(F + D / 2, z / 2, 0, A, 0.0585);
var K = F > 0 ? -1 : 1;
h.correr(x, "porta-oculta", K * (D - 0.04), function () {
x.caixa(y.Painel, F, 0.008, 0.052, D, E - 0.008, 0.02);
x.caixa(y.Metal, F - K * (D / 2 - 0.08), 0.90, 0.064, 0.016, 0.40, 0.005);
});
} else { I(-z / 2, z / 2, 0, A); J(-z / 2 + G, z / 2, 0, A, 0.0585); }
if (G > 0.05) {
s(x, y.Painel, -z / 2 + 0.01, -z / 2 + 0.01 + G, 0.02, A - 0.04, 0.066, 0.018, 0.022, 0.015);
for (H = 0.04; H < A - 0.06; H += 0.06) x.caixa(y.Painel, -z / 2 + 0.01 + G / 2, H, 0.079, G, 0.02, 0.01);
}
var L = m(l(y.Rack_largura, z), 0.8, z), M = l(y.Rack_centro, 0), N = m(l(y.Rack_altura, 0.28), 0.18, 0.6), O = m(l(y.Rack_cota, 0.26), 0.05, 0.8), P = m(l(y.Rack_profundidade, 0.4), 0.25, 0.55);
var Q = m(Math.round(l(y.Nichos, 2)), 0, 4), R = Math.max(2, Math.round(L / 0.55)), S = L / R, T, U = 0.058, V = U + P - 0.009;
x.caixa(y.Corpo, M, O, U + 0.006, L, N, 0.012);
x.caixaR(y.Painel, M, O + N - 0.028, U + P / 2, L + 0.02, 0.028, P, 0.008, { k: 1 });
x.caixa(y.Corpo, M, O, U + (P - 0.02) / 2, L, 0.018, P - 0.02);
for (T = 0; T <= R; T++) x.caixa(y.Corpo, M - L / 2 + T * S + (T === 0 ? 0.009 : (T === R ? -0.009 : 0)), O + 0.018, U + (P - 0.02) / 2, 0.018, N - 0.046, P - 0.02);
for (T = 0; T < R; T++) if (!(Q > 0 && T >= R - Q)) u(x, "gaveta" + (T + 1), y.Corpo, M - L / 2 + S * (T + 0.5), O + 0.004, V, S - 0.006, N - 0.036, P - 0.08, y.Metal);
x.caixa(i, M, O - 0.01, U + P / 2, L - 0.12, 0.01, 0.014);
if (y.Espelho) {
var W = m(l(y.Espelho_largura, 0.55), 0.3, 1.2), X = l(y.Espelho_centro, 0);
x.caixa(y.Metal, X, 0.66, 0.064, W + 0.04, 2.00, 0.012); x.caixa(i, X, 0.672, 0.067, W + 0.016, 1.976, 0.012); x.caixa(d.ESPELHO, X, 0.684, 0.071, W - 0.008, 1.952, 0.01);
}
}
});
g({
id: "ra-casa-cristaleira", moveis: true, nome: "Cristaleira com portas de vidro, nichos e aparador",
descricao: "Coluna de nichos, cristaleira com portas de vidro em perfil metálico e prateleiras iluminadas, aparador baixo com portas e prateleiras suspensas, sobre base de alvenaria.",
parametros: [o("Largura", 2.24, k), o("Altura", 2.45), o("Profundidade", 0.46), o("Base", 0.15, "Base de alvenaria"), o("Largura_nichos", 0.36), o("Largura_vidro", 0.82), o("Altura_aparador", 0.71),
p("Prateleiras", 4), n("Corpo", j), n("Frente", "mdf off-white"), n("Vidro", "vidro fume"), n("Metal", "latão"), n("Tampo", j), n("Soco", "quartzo branco")]
.concat(r("Clássico leve, madeira, vidro fumê e latão", "Cristaleira com aparador para louças e bebidas.",
"Dobradiças de 110° com amortecimento; portas de vidro temperado 4 mm em perfil metálico acabamento latão escovado; puxadores ponto em latão; fita de LED lateral 3000 K.")),
tipos: [f("c224", "Cristaleira 2,24 m", {}), f("c260", "Cristaleira 2,60 m", { Largura: 2.60 })],
gerar: function (x, y) {
var z = m(l(y.Largura, 2.24), 1.6, 4), A = m(l(y.Altura, 2.45), 1.8, 3), B = m(l(y.Profundidade, 0.46), 0.3, 0.6), C = m(l(y.Base, 0.15), 0, 0.3);
var D = m(l(y.Largura_nichos, 0.36), 0.25, 0.6), E = m(l(y.Largura_vidro, 0.82), 0.5, 1.4), F = z - D - E, G = m(Math.round(l(y.Prateleiras, 4)), 2, 8), H = 0.018, I;
x.caixa(y.Soco, 0, 0, B / 2 - 0.02, z, C, B - 0.04);
var J = -z / 2 + D / 2, K = -z / 2 + D + E / 2, L = z / 2 - F / 2, M = A - C;
h.carcaca(x, y.Corpo, J, C, B / 2, D, M, B);
for (I = 1; I < 5; I++) x.caixa(y.Corpo, J, C + I * M / 5, B / 2, D - 2 * H, H, B - 0.01);
h.carcaca(x, y.Corpo, K, C, (B - 0.03) / 2, E, M, B - 0.03);
for (I = 1; I <= G; I++) {
var N = C + I * M / (G + 1);
x.caixa(d.VIDRO, K, N, (B - 0.06) / 2, E - 2 * H, 0.008, B - 0.08);
x.caixa(y.Metal, K, N, B - 0.075, E - 2 * H, 0.008, 0.008);
}
[-1, 1].forEach(function (U) { x.caixa(i, K + U * (E / 2 - H - 0.006), C + 0.03, B - 0.09, 0.008, M - 0.06, 0.012); });
var O = E / 2;
[-1, 1].forEach(function (U, V) {
var W = K + U * O / 2, X = O - 0.006, Y = C + 0.004, Z = M - 0.008, _ = B - 0.012, $ = 0.028;
h.giro(x, "vidro" + (V + 1), W + U * X / 2, Y + Z / 2, _, U, function () {
x.caixa(y.Metal, W - X / 2 + $ / 2, Y, _, $, Z, 0.022); x.caixa(y.Metal, W + X / 2 - $ / 2, Y, _, $, Z, 0.022);
x.caixa(y.Metal, W, Y, _, X - 2 * $, $, 0.022); x.caixa(y.Metal, W, Y + Z - $, _, X - 2 * $, $, 0.022);
x.caixa(y.Vidro, W, Y + $, _, X - 2 * $, Z - 2 * $, 0.005);
x.caixa(y.Metal, W - U * (X / 2 - 0.014), Y + Z * 0.42, _ + 0.018, 0.012, 0.30, 0.012);
});
});
var P = m(l(y.Altura_aparador, 0.71), 0.5, 0.95), Q = Math.max(2, Math.round(F / 0.55)), R = F / Q;
x.caixa(y.Corpo, L, C, (B - 0.03) / 2, F, P, B - 0.03);
for (I = 0; I < Q; I++) {
var S = L - F / 2 + R * (I + 0.5), T = I % 2 ? 1 : -1;
(function (U, V, W) {
h.giro(x, "porta" + W, U + V * (R - 0.008) / 2, C + P / 2, B - 0.021, V, function () {
h.porta(x, y.Frente, U, C + 0.006, B - 0.021, R - 0.008, P - 0.012, 0.018, "friso");
x.cil(y.Metal, U - V * (R / 2 - 0.06), C + P - 0.1, B - 0.012, 0.016, 0.022, { seg: 14, rotX: 90 });
});
})(S, T, I + 1);
}
x.caixaR(y.Tampo, L, C + P, B / 2, F, 0.035, B, 0.006, { k: 1 });
[1.45, 1.85].forEach(function (U) {
x.caixaR(y.Tampo, L, U, 0.16, F, 0.032, 0.32, 0.006, { k: 1 });
x.caixa(i, L, U - 0.01, 0.24, F - 0.08, 0.01, 0.012);
});
}
});
g({
id: "ra-casa-bancada-cozinha", moveis: true, categoria: "cozinha", nome: "Bancada de cozinha linear com cooktop, churrasqueira, coifa e aéreo",
descricao: "Cozinha em linha: gavetões sobre base de alvenaria, pedra clara, churrasqueira a carvão embutida, cooktop, coifa de inox com duto até o forro e aéreo com portas de vidro e LED. A torneira e a cuba ficam na ilha.",
parametros: [o("Comprimento", 4.44, k), o("Profundidade", 0.70), o("Altura_bancada", 0.90), o("Base", 0.15, "Base de alvenaria"), o("Rodabanca", 0.10),
q("Churrasqueira", true), q("Cooktop", true), o("Coifa_largura", 1.80, "0 = sem coifa"), o("Coifa_cota", 1.80), o("Coifa_topo", 3.80, "O duto encosta no forro"), o("Coifa_corpo", 0.28, "Altura do corpo"),
q("Aereo", true), o("Aereo_cota", 1.80), o("Aereo_altura", 1.06), o("Aereo_profundidade", 0.44),
n("Corpo", "mdf grafite"), n("Pedra", "marmore branco"), n("Aereo_corpo", j), n("Vidro", "vidro fume"), n("Metal", "latão"), n("Coifa", "inox")]
.concat(r("Contemporâneo, grafite, pedra clara e latão", "Parede de cozinha e churrasco em uma só linha, com aéreo sobre a janela.",
"Corrediças telescópicas com amortecimento; perfil puxador slim em latão escovado; dobradiças com amortecimento no aéreo; fita de LED 3000 K; grelha em inox e fundo refratário.")),
tipos: [f("k444", "Linha 4,44 m", {}), f("k360", "Linha 3,60 m", { Comprimento: 3.60 })],
gerar: function (x, y) {
var z = m(l(y.Comprimento, 4.44), 2.4, 6), A = m(l(y.Profundidade, 0.7), 0.55, 0.9), B = m(l(y.Altura_bancada, 0.9), 0.85, 1.05), C = m(l(y.Base, 0.15), 0.05, 0.2), D = 0.04;
var E = B - D, F = A - 0.029, G, H = -z / 2;
var I = [0.83, 0.81, 0.81, 0.22, 0.78, 0.99], J = 0, K = H;
for (G = 0; G < I.length; G++) J += I[G];
x.caixa(d.PEDRA, 0, 0, A / 2 - 0.06, z, C, A - 0.12);
var L = H + 0.50, M = H + 1.34, N = y.Churrasqueira ? B - 0.24 : E;
for (G = 0; G < I.length; G++) {
var O = z * I[G] / J, P = K + O / 2, Q = y.Churrasqueira && P < H + 0.9 ? N : E, R = Q - C;
x.caixa(y.Corpo, P, C, (A - 0.04) / 2, O, R, A - 0.04);
if (I[G] < 0.3) {
(function (ka, la, ma) {
h.gaveta(x, "temperos", (A - 0.1) * 0.8, function () { h.porta(x, y.Corpo, ka, C + 0.004, F, la - 0.006, ma - 0.008, 0.018, "liso"); h.puxador(x, ka, C + ma - 0.14, F + 0.009, 0.18, true, y.Metal); });
})(P, O, R);
} else if (G === I.length - 1) x.caixa(y.Corpo, P, C + 0.004, F, O - 0.006, R - 0.008, 0.018);
else {
var S = (R - 0.012) / 2;
u(x, "gaveta" + (G + 1) + "a", y.Corpo, P, C + 0.004, F, O - 0.006, S, A - 0.14, y.Metal);
u(x, "gaveta" + (G + 1) + "b", y.Corpo, P, C + 0.008 + S, F, O - 0.006, S, A - 0.14, y.Metal);
}
K += O;
}
w(x, y.Pedra, H, z / 2, 0, A, E, D, y.Churrasqueira ? [{ x: L, z: A / 2 + 0.02, w: 0.70, d: A - 0.22 }] : []);
x.caixa(y.Pedra, 0, B, 0.01, z, l(y.Rodabanca, 0.1), 0.02);
if (y.Churrasqueira) {
var T = 0.70, U = A - 0.22, V = A / 2 + 0.02;
x.caixa(d.TIJOLO, L, N, V, T, 0.03, U);
[-1, 1].forEach(function (ka) { x.caixa(d.TIJOLO, L + ka * (T / 2 - 0.02), N + 0.03, V, 0.04, B - N - 0.035, U); x.caixa(d.TIJOLO, L, N + 0.03, V + ka * (U / 2 - 0.02), T - 0.08, B - N - 0.035, 0.04); });
for (G = 0; G < 5; G++) x.caixaR(d.PRETO, L - 0.2 + G * 0.1, N + 0.03, V + (G % 2 ? 0.04 : -0.03), 0.08, 0.05, 0.11, 0.02, { k: 1, rotY: G * 37 });
for (G = 0; G < 13; G++) x.cilH(d.INOX, L - 0.30 + G * 0.05, B + 0.012, V, 0.005, U - 0.08, "z", { seg: 6 });
[-1, 1].forEach(function (ka) { x.caixa(d.INOX, L, B, V + ka * (U / 2 - 0.035), T - 0.06, 0.018, 0.014); });
x.caixa(d.VIDRO, L + T / 2 + 0.04, B, V, 0.012, 0.28, U + 0.04);
}
if (y.Cooktop) {
x.caixaR(d.TELA, M, B, A / 2 + 0.02, 0.75, 0.012, 0.50, 0.004, { k: 1 });
[[-0.24, -0.12, 0.05], [-0.24, 0.12, 0.04], [0, 0, 0.065], [0.24, -0.12, 0.04], [0.24, 0.12, 0.05]].forEach(function (ka) {
x.cil(d.PRETO, M + ka[0], B + 0.012, A / 2 + 0.02 + ka[1], ka[2], 0.012, { seg: 16 });
x.caixa(d.PRETO, M + ka[0], B + 0.028, A / 2 + 0.02 + ka[1], ka[2] * 2.4, 0.012, 0.012);
x.caixa(d.PRETO, M + ka[0], B + 0.028, A / 2 + 0.02 + ka[1], 0.012, 0.012, ka[2] * 2.4);
});
for (G = 0; G < 5; G++) x.cil(d.INOX, M - 0.2 + G * 0.1, B + 0.012, A / 2 + 0.24, 0.014, 0.016, { seg: 10 });
}
var W = m(l(y.Coifa_largura, 1.8), 0, z), X = l(y.Coifa_cota, 1.8), Y = l(y.Coifa_topo, 3.76);
if (W > 0.3 && Y > X + 0.3) {
var Z = H + W / 2;
var _ = m(l(y.Coifa_corpo, 0.28), 0.12, 0.6), $ = A - 0.14, aa = 0.42, ba = 0.32;
x.caixa(y.Coifa, Z, X + 0.06, $ / 2, W, _ - 0.06, $);
x.caixa(y.Coifa, Z, X + _, ba / 2, aa, Y - X - _, ba);
x.caixa(d.PRETO, Z, X, $ / 2, W, 0.06, $);
[-1, 0, 1].forEach(function (ka) { x.caixa(d.INOX, Z + ka * W * 0.28, X - 0.006, $ / 2, W * 0.24, 0.006, $ - 0.16); });
x.caixa(i, Z, X - 0.008, $ - 0.05, W - 0.2, 0.008, 0.02);
x.caixa(y.Metal, Z, X + 0.06, $ + 0.002, W, 0.012, 0.004);
}
if (y.Aereo) {
var ca = H + (W > 0.3 ? W : 0), da = z / 2 - ca, ea = l(y.Aereo_cota, 1.8), fa = m(l(y.Aereo_altura, 1.06), 0.4, 1.3), ga = m(l(y.Aereo_profundidade, 0.44), 0.3, 0.55);
if (da > 0.4) {
var ha = Math.max(2, Math.round(da / 0.44)), ia = da / ha, ja;
x.caixa(y.Aereo_corpo, ca + da / 2, ea, 0.008, da, fa, 0.016);
[0, fa - 0.018, fa * 0.34, fa * 0.67].forEach(function (ka, la) { x.caixa(la < 2 ? y.Aereo_corpo : d.VIDRO, ca + da / 2, ea + ka, (ga - 0.04) / 2, da, la < 2 ? 0.018 : 0.008, ga - 0.04); });
for (ja = 0; ja <= ha; ja += 2) x.caixa(y.Aereo_corpo, ca + Math.min(da - 0.009, Math.max(0.009, ja * ia)), ea + 0.018, (ga - 0.022) / 2, 0.018, fa - 0.036, ga - 0.022);
for (ja = 0; ja < ha; ja++) {
(function (ka, la, ma) {
var na = ia - 0.006, oa = ga - 0.011, pa = 0.022;
h.giro(x, "aereo" + ma, ka + la * na / 2, ea + fa / 2, oa, la, function () {
x.caixa(y.Metal, ka - na / 2 + pa / 2, ea, oa, pa, fa, 0.02); x.caixa(y.Metal, ka + na / 2 - pa / 2, ea, oa, pa, fa, 0.02);
x.caixa(y.Metal, ka, ea, oa, na - 2 * pa, pa, 0.02); x.caixa(y.Metal, ka, ea + fa - pa, oa, na - 2 * pa, pa, 0.02);
x.caixa(y.Vidro, ka, ea + pa, oa, na - 2 * pa, fa - 2 * pa, 0.005);
});
})(ca + ia * (ja + 0.5), ja % 2 ? 1 : -1, ja + 1);
}
x.caixa(i, ca + da / 2, ea - 0.008, ga - 0.08, da - 0.08, 0.008, 0.016);
}
}
}
});
g({
id: "ra-casa-ilha", moveis: true, categoria: "cozinha", centro: true, nome: "Ilha de cozinha com cuba, lava-louças e mureta de balcão",
descricao: "Ilha com gavetas e portas no lado da cozinha, bancada de pedra com cuba de inox, lava-louças com frente de móvel e mureta de 1 m com balcão de pedra em balanço para banquetas. Torneira e ligações entram na hidráulica.",
parametros: [o("Comprimento", 3.85, k), o("Profundidade_armario", 0.66), o("Mureta_espessura", 0.12), o("Mureta_altura", 1.00), o("Balanco", 0.35, "Do balcão, para as banquetas"),
o("Altura_bancada", 0.90), o("Base", 0.15, "Base de alvenaria"), q("Cuba", true), q("Lava_loucas", true),
n("Corpo", "mdf grafite"), n("Pedra", "marmore branco"), n("Fechamento", j, "Face da mureta voltada para as banquetas"), n("Metal", "latão")]
.concat(r("Contemporâneo, grafite, pedra clara e freijó", "Ilha de preparo e refeição rápida, com balcão alto escondendo a bancada.",
"Corrediças telescópicas com amortecimento; dobradiças com amortecimento; perfil puxador slim em latão escovado; cuba de inox de embutir 50 × 40 cm.")),
tipos: [f("i385", "Ilha 3,85 m", {}), f("i300", "Ilha 3,00 m", { Comprimento: 3.00 })],
gerar: function (x, y) {
var z = m(l(y.Comprimento, 3.85), 2, 5), A = m(l(y.Profundidade_armario, 0.66), 0.55, 0.8), B = m(l(y.Mureta_espessura, 0.12), 0.08, 0.2), C = m(l(y.Balanco, 0.35), 0.2, 0.5);
var D = m(l(y.Mureta_altura, 1), 0.95, 1.2), E = m(l(y.Altura_bancada, 0.9), 0.85, 1), F = m(l(y.Base, 0.15), 0.05, 0.2), G = A + B + C, H = 0.04;
var I = G / 2, J = I - A, K = J - B, L = I - 0.029, M = E - H, N = M - F, O;
x.caixa(d.PEDRA, 0, 0, (J + I) / 2 - 0.05, z - 0.04, F, A - 0.10);
var P = 0.60, Q = 1.12, R = z - Q - P - 0.04, S = -z / 2 + 0.02;
[-1, 1].forEach(function (aa) { x.caixa(y.Corpo, aa * (z / 2 - 0.01), F, (J + I - 0.02) / 2, 0.02, N, A - 0.02); });
var T = (J + I - 0.04) / 2, U = A - 0.04;
x.caixa(y.Corpo, S + Q / 2, F, T, Q, N - (y.Cuba ? 0.21 : 0), U);
t(x, "porta1", y.Corpo, S + 0.163, F + 0.004, L, 0.32, N - 0.008, -1, "liso", "topo", y.Metal);
t(x, "porta2", y.Corpo, S + 0.493, F + 0.004, L, 0.32, N - 0.008, 1, "liso", "topo", y.Metal);
var V = (N - 0.02) / 4;
for (O = 0; O < 4; O++) u(x, "gaveta" + (O + 1), y.Corpo, S + 0.89, F + 0.004 + O * (V + 0.004), L, Q - 0.67, V, A - 0.12, y.Metal);
S += Q;
if (y.Lava_loucas) {
x.caixa(d.INOX, S + P / 2, F, T, P - 0.008, N - 0.004, U);
x.caixa(y.Corpo, S + P / 2, F + 0.004, L, P - 0.006, N - 0.072, 0.018);
x.caixa(d.TELA, S + P / 2, M - 0.062, L, P - 0.006, 0.056, 0.018);
x.caixa(y.Metal, S + P / 2, M - 0.082, L + 0.014, P * 0.75, 0.012, 0.012);
} else x.caixa(y.Corpo, S + P / 2, F, T, P, N, U);
S += P;
x.caixa(y.Corpo, S + R / 2, F, T, R, N, U);
var W = R * 0.47, X = R * 0.34, Y = R - W - X, Z = (N - 0.012) / 2;
[0, 1].forEach(function (aa) { u(x, "gavetao" + (aa + 1), y.Corpo, S + W / 2, F + 0.004 + aa * (Z + 0.004), L, W - 0.006, Z, A - 0.12, y.Metal); });
t(x, "porta3", y.Corpo, S + W + X / 4, F + 0.004, L, X / 2 - 0.006, N - 0.008, -1, "liso", "topo", y.Metal);
t(x, "porta4", y.Corpo, S + W + 3 * X / 4, F + 0.004, L, X / 2 - 0.006, N - 0.008, 1, "liso", "topo", y.Metal);
[0, 1].forEach(function (aa) { u(x, "gaveta" + (aa + 5), y.Corpo, S + W + X + Y / 2, F + 0.004 + aa * (Z + 0.004), L, Y - 0.006, Z, A - 0.12, y.Metal); });
var _ = -z / 2 + 0.02 + Q / 2, $ = y.Cuba ? [{ x: _, z: J + A / 2 + 0.02, w: 0.50, d: 0.40 }] : [];
w(x, y.Pedra, -z / 2, z / 2, J, I, M, H, $);
if (y.Cuba) v(x, _, J + A / 2 + 0.02, E, 0.50, 0.40, 0.18);
x.caixa(d.CONCRETO, 0, 0, K + B / 2 + 0.01, z - 0.004, D, B - 0.02);
x.caixa(y.Fechamento, 0, F, K + 0.01, z, D - F, 0.02);
x.caixa(y.Pedra, 0, 0, K + 0.01, z, F, 0.02);
s(x, y.Fechamento, -z / 2 + 0.01, z / 2 - 0.01, F + 0.02, D - F - 0.04, K - 0.006, 0.04, 0.02, 0.012);
x.caixa(y.Pedra, 0, E, J - 0.005, z, D - E, 0.01);
x.caixaR(y.Pedra, 0, D, (-G / 2 + J + 0.015) / 2, z, H, J + 0.015 + G / 2, 0.006, { k: 1 });
x.caixa(i, 0, D - 0.012, K - 0.06, z - 0.2, 0.01, 0.016);
}
});
g({
id: "ra-casa-cabeceira", moveis: true, nome: "Cabeceira estofada com LED e criados suspensos",
descricao: "Painel de cabeceira na largura da parede, miolo estofado em gomos verticais, filete de luz indireta e criados suspensos com gaveta de frente ripada. A cama é peça à parte.",
parametros: [o("Largura", 2.90, k), o("Altura", 1.30, "Topo do painel"), o("Vao_do_piso", 0.15), o("Cama_largura", 1.70, "Largura externa da cama"),
o("Criado_largura", 0.48, "0 = sem criados"), o("Criado_profundidade", 0.40), o("Criado_cota", 0.36, "Do piso à base do criado"), o("Criado_altura", 0.22), o("Criado_vao", 0.02, "Entre a cama e o criado"),
n("Painel", "mdf off-white"), n("Estofado", "tecido bege"), n("Criado", j), n("Metal", "latão")]
.concat(r("Contemporâneo acolhedor", "Cabeceira de parede a parede com luz indireta e criados sem pés.",
"Fixação em sarrafo francês; corrediças ocultas com fecho toque; fita de LED 3000 K no topo; puxador filete em latão escovado.")),
tipos: [f("cb290", "2,90 m, cama queen", {}), f("cb400", "4,00 m, cama king", { Largura: 4.00, Cama_largura: 2.00, Criado_largura: 0.55 })],
gerar: function (x, y) {
var z = m(l(y.Largura, 2.9), 1.4, 6), A = m(l(y.Altura, 1.3), 0.9, 2.8), B = m(l(y.Vao_do_piso, 0.15), 0, 0.4), C = m(l(y.Cama_largura, 1.7), 0.9, 2.2);
var D = m(l(y.Criado_largura, 0.48), 0, 0.8), E = m(l(y.Criado_profundidade, 0.4), 0.25, 0.55), F = l(y.Criado_cota, 0.36), G = m(l(y.Criado_altura, 0.22), 0.12, 0.4), H = l(y.Criado_vao, 0.02);
x.caixa(y.Painel, 0, B, 0.02, z, A - B, 0.04);
var I = Math.min(z - 0.04, C + 0.06), J = Math.max(4, Math.round(I / 0.22)), K = I / J, L;
for (L = 0; L < J; L++) x.caixaR(y.Estofado, -I / 2 + K * (L + 0.5), 0.30, 0.062, K - 0.006, A - 0.33, 0.05, 0.02, { k: 2 });
x.caixa(i, 0, A, 0.014, z - 0.06, 0.012, 0.016);
x.caixa(y.Metal, 0, A - 0.012, 0.042, z, 0.012, 0.006);
if (D < 0.2) return;
[-1, 1].forEach(function (M, N) {
var O = M * (C / 2 + H + D / 2);
if (Math.abs(O) + D / 2 > z / 2 + 0.001) O = M * (z / 2 - D / 2);
x.caixa(y.Criado, O, F, 0.04 + (E - 0.06) / 2, D, G, E - 0.06);
x.caixaR(y.Criado, O, F + G, 0.04 + (E - 0.04) / 2, D, 0.02, E - 0.04, 0.004, { k: 1 });
h.gaveta(x, "criado" + (N + 1), (E - 0.1) * 0.7, function () {
x.caixa(y.Criado, O, F + 0.006, E - 0.016, D - 0.008, G - 0.012, 0.012);
s(x, y.Criado, O - D / 2 + 0.008, O + D / 2 - 0.008, F + 0.006, G - 0.03, E - 0.005, 0.015, 0.01, 0.01);
x.caixa(y.Metal, O, F + G - 0.022, E - 0.004, D - 0.008, 0.01, 0.012);
h.gavetaCaixa(x, j, O, F + 0.006, E - 0.02, D - 0.008, G - 0.012, E - 0.14);
});
x.caixa(i, O, F - 0.008, E * 0.6, D - 0.08, 0.008, 0.012);
});
}
});
g({
id: "ra-casa-escrivaninha", moveis: true, nome: "Escrivaninha com painel e armário",
descricao: "Bancada de trabalho suspensa sob medida com painel de fundo, gaveteiro e armário aéreo; na versão de armário baixo, a bancada ganha portas até o chão.",
parametros: [o("Largura", 1.95, k), o("Profundidade", 0.48), o("Altura", 0.75), q("Painel", true), o("Painel_altura", 2.04),
q("Aereo", false), o("Aereo_cota", 1.50), o("Aereo_altura", 0.50), o("Aereo_profundidade", 0.32), q("Gaveteiro", true), q("Armario_baixo", false, "Portas sob o tampo, em vez de vão para as pernas"),
n("Tampo", j), n("Corpo", "mdf off-white"), n("Metal", "latão")]
.concat(r("Contemporâneo, madeira e off-white", "Posto de estudo ou trabalho sob medida.",
"Mãos francesas ocultas; corrediças telescópicas; dobradiças com amortecimento; passa-cabos; perfil puxador em latão escovado; fita de LED sob o aéreo.")),
tipos: [f("e195", "Quarto 1,95 m com painel", {}), f("e155", "Mesa 1,55 × 0,70 sem painel", { Largura: 1.55, Profundidade: 0.70, Painel: false }), f("a224", "Armário baixo e aéreo 2,24 m", { Largura: 2.24, Profundidade: 0.50, Altura: 0.80, Aereo: true, Armario_baixo: true, Painel_altura: 2.60, Gaveteiro: false })],
gerar: function (x, y) {
var z = m(l(y.Largura, 1.95), 0.8, 4), A = m(l(y.Profundidade, 0.48), 0.35, 0.8), B = m(l(y.Altura, 0.75), 0.7, 0.95), C = B - 0.04, D;
var E = y.Painel ? 0.018 : 0;
if (y.Painel) x.caixa(y.Tampo, 0, 0.15, 0.009, z, m(l(y.Painel_altura, 2.04), 1, 2.8) - 0.15, 0.018);
x.caixaR(y.Tampo, 0, C, (E + A) / 2, z, 0.04, A - E, 0.005, { k: 1 });
if (y.Armario_baixo) {
var F = Math.max(2, Math.round(z / 0.55)), G = z / F;
x.caixa(d.PRETO, 0, 0, A / 2 - 0.05, z - 0.04, 0.08, A - 0.14);
x.caixa(y.Corpo, 0, 0.08, (E + A - 0.03) / 2, z, C - 0.08, A - 0.03 - E);
for (D = 0; D < F; D++) t(x, "porta" + (D + 1), y.Corpo, -z / 2 + G * (D + 0.5), 0.084, A - 0.021, G - 0.008, C - 0.092, D % 2 ? 1 : -1, "liso", "topo", y.Metal);
} else {
[-1, 1].forEach(function (P) { x.caixa(y.Tampo, P * (z / 2 - 0.015), 0, (E + A - 0.04) / 2, 0.03, C, A - 0.04 - E); });
if (y.Gaveteiro) {
var H = 0.42, I = z / 2 - 0.03 - H / 2, J = 0.18;
x.caixa(y.Corpo, I, 0.08, (E + A - 0.08) / 2, H, 3 * J + 0.02, A - 0.08 - E);
[-1, 1].forEach(function (P) { [0.10, A - 0.14].forEach(function (Q) { x.cil(d.PRETO, I + P * (H / 2 - 0.05), 0, Q, 0.025, 0.08, { seg: 8 }); }); });
for (D = 0; D < 3; D++) u(x, "gaveta" + (D + 1), y.Corpo, I, 0.09 + D * J, A - 0.07, H - 0.008, J - 0.008, A - 0.16, y.Metal);
}
}
if (y.Aereo) {
var K = l(y.Aereo_cota, 1.5), L = m(l(y.Aereo_altura, 0.5), 0.3, 0.9), M = m(l(y.Aereo_profundidade, 0.32), 0.22, 0.45), N = Math.max(2, Math.round(z / 0.5)), O = z / N;
x.caixa(y.Corpo, 0, K, (E + M - 0.02) / 2, z, L, M - 0.02 - E);
for (D = 0; D < N; D++) t(x, "aereo" + (D + 1), y.Corpo, -z / 2 + O * (D + 0.5), K + 0.004, M - 0.011, O - 0.008, L - 0.008, D % 2 ? 1 : -1, "liso", "base", y.Metal);
x.caixa(i, 0, K - 0.008, M - 0.07, z - 0.1, 0.008, 0.014);
}
}
});
g({
id: "ra-casa-prateleiras-l", nome: "Prateleiras em L de despensa e depósito",
descricao: "Prateleiras de 25 mm em L sobre suportes, na parede do fundo e numa parede lateral.",
parametros: [o("Largura", 1.59, "Trecho do fundo. " + k), o("Comprimento_lateral", 1.20, "Da parede do fundo até a ponta"), o("Profundidade", 0.35), o("Altura", 2.10, "Última prateleira"), o("Primeira", 0.45), p("Prateleiras", 5), o("Espessura", 0.025),
e("Lado", "texto", "direita", "Construção", "direita ou esquerda: a parede lateral"), n("Corpo", "mdf branco"), n("Suporte", "metal preto")]
.concat(r("Utilitário claro", "Armazenagem aberta em L.", "Suportes mão-francesa em aço pintado; parafusos com bucha 8 mm; fitas de borda em todas as faces aparentes.")),
tipos: [f("l159", "L de 1,59 × 1,20 m", {}), f("l200", "L de 2,00 × 1,50 m", { Largura: 2.00, Comprimento_lateral: 1.50 })],
gerar: function (x, y) {
var z = m(l(y.Largura, 1.59), 0.6, 4), A = m(l(y.Comprimento_lateral, 1.2), 0.4, 4), B = m(l(y.Profundidade, 0.35), 0.2, 0.6), C = m(l(y.Altura, 2.1), 1, 2.8), D = m(l(y.Primeira, 0.45), 0.1, 1);
var E = m(Math.round(l(y.Prateleiras, 5)), 2, 10), F = m(l(y.Espessura, 0.025), 0.015, 0.04), G = String(y.Lado || "direita").toLowerCase() === "esquerda" ? -1 : 1, H;
for (H = 0; H < E; H++) {
var I = D + H * (C - D) / (E - 1) - F;
x.caixa(y.Corpo, 0, I, B / 2, z, F, B);
if (A > B + 0.05) x.caixa(y.Corpo, G * (z / 2 - B / 2), I, (B + A) / 2, B, F, A - B);
[-z / 2 + 0.08, 0, z / 2 - 0.08].forEach(function (J) { x.caixa(y.Suporte, J, I - 0.02, B / 2 - 0.02, 0.02, 0.02, B - 0.06); x.caixa(y.Suporte, J, I - 0.14, 0.006, 0.02, 0.12, 0.012); });
if (A > B + 0.2) x.caixa(y.Suporte, G * (z / 2 - B / 2 + 0.02), I - 0.02, A - 0.08, B - 0.06, 0.02, 0.02);
}
}
});
g({
id: "ra-casa-lavanderia", moveis: true, nome: "Bancada de lavanderia com tanque, aéreo e armário de vassouras",
descricao: "Bancada de pedra com tanque de inox embutido, armário baixo sobre base de alvenaria, aéreo com luz e armário alto de vassouras numa ponta. Torneira e ligações entram na hidráulica.",
parametros: [o("Largura", 2.20, "Total, com o armário alto. " + k), o("Profundidade", 0.64), o("Altura", 0.90, "Tampo"), o("Base", 0.15), o("Largura_armario_alto", 0.55, "0 = sem"), o("Altura_armario_alto", 2.55),
q("Tanque", true), q("Aereo", true), o("Aereo_cota", 1.55), o("Aereo_altura", 0.90), o("Aereo_profundidade", 0.36),
n("Corpo", "mdf off-white"), n("Frente", "mdf azul"), n("Pedra", "quartzo branco"), n("Metal", "latão")]
.concat(r("Contemporâneo claro com frentes azuis", "Lavanderia completa em uma parede.",
"Dobradiças com amortecimento; puxadores ponto em latão escovado; suporte de vassouras interno; fita de LED sob o aéreo; tanque de inox 50 × 40 cm.")),
tipos: [f("lv220", "2,20 m", {}), f("lv180", "1,80 m", { Largura: 1.80 })],
gerar: function (x, y) {
var z = m(l(y.Largura, 2.2), 1.2, 4), A = m(l(y.Profundidade, 0.64), 0.55, 0.75), B = m(l(y.Altura, 0.9), 0.85, 1), C = m(l(y.Base, 0.15), 0.05, 0.2);
var D = m(l(y.Largura_armario_alto, 0.55), 0, 0.8), E = m(l(y.Altura_armario_alto, 2.55), 1.8, 2.75), F = 0.04, G = B - F, H;
var I = -z / 2 + D, J = z - D, K = I + J / 2, L = Math.max(2, Math.round(J / 0.42)), M = J / L, N = A - 0.029, O = G - C;
x.caixa(d.PEDRA, 0, 0, A / 2 - 0.06, z, C, A - 0.12);
function P($, aa, ba) { x.cil(y.Metal, $, aa, ba, 0.016, 0.022, { seg: 14, rotX: 90 }); }
var Q = K + J * 0.12, R = y.Tanque ? O - 0.22 : O;
x.caixa(y.Corpo, K, C, (A - 0.04) / 2, J, R, A - 0.04);
for (H = 0; H < L; H++) {
(function ($, aa, ba) {
h.giro(x, "porta" + ba, $ + aa * (M - 0.008) / 2, C + O / 2, N, aa, function () {
h.porta(x, y.Frente, $, C + 0.004, N, M - 0.008, O - 0.008, 0.018, "friso"); P($ - aa * (M / 2 - 0.07), G - 0.09, N + 0.02);
});
})(I + M * (H + 0.5), H % 2 ? 1 : -1, H + 1);
}
w(x, y.Pedra, I, z / 2, 0, A, G, F, y.Tanque ? [{ x: Q, z: A / 2 + 0.03, w: 0.50, d: 0.40 }] : []);
if (y.Tanque) v(x, Q, A / 2 + 0.03, B, 0.50, 0.40, 0.22);
x.caixa(y.Pedra, K, B, 0.01, J, 0.15, 0.02);
if (D > 0.3) {
var S = -z / 2 + D / 2;
x.caixa(y.Corpo, S, C, (A - 0.04) / 2, D, E - C, A - 0.04);
t(x, "alto", y.Frente, S, C + 0.004, N, D - 0.008, E - C - 0.008, -1, "friso", "vertical", y.Metal);
}
if (y.Aereo) {
var T = l(y.Aereo_cota, 1.55), U = m(l(y.Aereo_altura, 0.9), 0.4, 1.1), V = m(l(y.Aereo_profundidade, 0.36), 0.25, 0.45), W = J * 0.66, X = Math.max(2, Math.round(W / 0.36)), Y = W / X;
x.caixa(y.Corpo, I + W / 2, T, (V - 0.02) / 2, W, U, V - 0.02);
for (H = 0; H < X; H++) {
(function ($, aa, ba) {
h.giro(x, "aereo" + ba, $ + aa * (Y - 0.008) / 2, T + U / 2, V - 0.011, aa, function () {
h.porta(x, y.Frente, $, T + 0.004, V - 0.011, Y - 0.008, U - 0.008, 0.018, "friso"); P($ - aa * (Y / 2 - 0.06), T + 0.09, V + 0.004);
});
})(I + Y * (H + 0.5), H % 2 ? 1 : -1, H + 1);
}
var Z = J - W, _ = z / 2 - Z / 2;
h.carcaca(x, y.Corpo, _, T, V / 2, Z, 0.34, V);
x.caixa(y.Corpo, _, T + 0.34, (V - 0.02) / 2, Z, U - 0.34, V - 0.02);
t(x, "curto", y.Frente, _, T + 0.344, V - 0.011, Z - 0.008, U - 0.348, 1, "friso", "cava", y.Metal);
x.caixa(i, K, T - 0.008, V - 0.08, J - 0.1, 0.008, 0.014);
}
}
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
