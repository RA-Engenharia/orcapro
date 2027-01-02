/*RA:e6dd6573eab5ad8845a5ee87ef9af6a0:3812ee7d9a12317f836f79038797eb45*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require("./" + z); } catch (A) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js"), d = b("Estofado", "estofado.js");
if (!c || !c.def) return;
var e = c.MAT, f = c.P, g = c.T, h = c.def, i = c.H;
var j = e.ACRILICO;
var k = "Ripado de madeira (freijó)";
var l = "Medida de projeto (marcenaria sob medida) — conferir no local antes de produzir.";
function m(y, z) { return typeof y === "number" && isFinite(y) ? y : z; }
function n(y, z, A) { return y < z ? z : (y > A ? A : y); }
function o(y, z, A) { return f(y, "material", z, "Materiais", A); }
function p(y, z, A) { return f(y, "comprimento", z, "Dimensões", A); }
function q(y, z, A) { return f(y, "inteiro", z, "Construção", A); }
function r(y, z, A) { return f(y, "simnao", z, "Construção", A); }
function s(y, z, A) {
return [f("Estilo", "texto", y, "Identificação"), f("Descricao", "texto", z, "Identificação"),
f("Ferragens", "texto", A, "Ferragens")];
}
function t(y, z, A, B, C, D, E, F, G, H) {
var I = B - A, J = Math.max(1, Math.floor((I + G) / (F + G))), K = J > 1 ? (I - F) / (J - 1) : 0, L;
for (L = 0; L < J; L++) y.caixa(z, J > 1 ? A + F / 2 + L * K : (A + B) / 2, C, E, F, D, H);
}
function u(y, z, A, B, C, D, E, F, G, H, I, J) {
i.giro(y, z, B + G * E / 2, C + F / 2, D, G, function () {
i.porta(y, A, B, C, D, E, F, 0.018, H || "liso");
if (I === "vertical") i.puxador(y, B - G * (E / 2 - 0.045), C + F / 2, D + 0.009, Math.min(0.32, F * 0.4), true, J);
else if (I === "topo") y.caixa(J, B, C + F - 0.012, D + 0.014, E * 0.7, 0.012, 0.012);
else if (I === "base") y.caixa(J, B, C, D + 0.014, E * 0.7, 0.012, 0.012);
else i.cava(y, B - G * (E / 2 - 0.08), C + F - 0.04, D + 0.009, 0.1);
});
}
function v(y, z, A, B, C, D, E, F, G, H) {
i.gaveta(y, z, G * 0.7, function () {
i.porta(y, A, B, C, D, E, F, 0.018, "liso");
y.caixa(H, B, C + F - 0.012, D + 0.014, Math.min(E * 0.75, 0.6), 0.012, 0.012);
i.gavetaCaixa(y, k, B, C, D, E, F, G);
});
}
function w(y, z, A, B, C, D, E) {
y.caixa(e.INOX, z, B - E, A, C, 0.008, D);
[-1, 1].forEach(function (F) {
y.caixa(e.INOX, z + F * (C / 2 - 0.004), B - E, A, 0.008, E - 0.002, D);
y.caixa(e.INOX, z, B - E, A + F * (D / 2 - 0.004), C - 0.016, E - 0.002, 0.008);
});
y.cil(e.CROMO, z, B - E + 0.008, A, 0.028, 0.006, { seg: 14 });
}
function x(y, z, A, B, C, D, E, F, G) {
var H = (G || []).slice().sort(function (P, Q) { return P.x - Q.x; }), I = A, J, K;
for (J = 0; J < H.length; J++) {
K = H[J];
var L = K.x - K.w / 2, M = K.x + K.w / 2, N = K.z - K.d / 2, O = K.z + K.d / 2;
if (L > I) y.caixa(z, (I + L) / 2, E, (C + D) / 2, L - I, F, D - C);
if (N > C) y.caixa(z, K.x, E, (C + N) / 2, K.w, F, N - C);
if (D > O) y.caixa(z, K.x, E, (O + D) / 2, K.w, F, D - O);
I = M;
}
if (B > I) y.caixa(z, (I + B) / 2, E, (C + D) / 2, B - I, F, D - C);
}
h({
id: "ra-casa-painel-ripado", moveis: true, nome: "Painel ripado com porta mimetizada e móvel embutido",
descricao: "Painel de parede em ripas verticais de freijó, porta de correr que some no ripado e móvel suspenso embutido com gavetas e prateleira iluminada.",
parametros: [p("Largura", 6.28, l), p("Altura", 2.75), p("Ripa_largura", 0.03), p("Ripa_vao", 0.022),
r("Porta", true, "Porta de correr mimetizada"), p("Porta_largura", 1.00), p("Porta_altura", 2.40), p("Porta_centro", -2.11, "Do meio do painel ao meio da porta"),
r("Movel", true, "Móvel suspenso embutido"), p("Movel_largura", 4.50), p("Movel_centro", 0.86, "Do meio do painel ao meio do móvel"), p("Movel_profundidade", 0.30),
q("Gavetas", 6), o("Painel", k), o("Corpo", "mdf grafite"), o("Tampo", "quartzo branco"), o("Metal", "latão")]
.concat(s("Contemporâneo, madeira e grafite", "Painel ripado de piso a 2,75 m com porta de correr oculta e móvel suspenso de 30 cm.",
"Trilho superior embutido com amortecedor e guia de piso; corrediças ocultas com amortecimento; perfil puxador em latão escovado; fita de LED 3000 K.")),
tipos: [g("p628", "Painel 6,28 m com porta e móvel", {}), g("p300", "Painel 3,00 m só ripado", { Largura: 3.00, Porta: false, Movel: false })],
gerar: function (y, z) {
var A = n(m(z.Largura, 6.28), 1, 10), B = n(m(z.Altura, 2.75), 2.2, 3.8), C = n(m(z.Ripa_largura, 0.03), 0.015, 0.1), D = n(m(z.Ripa_vao, 0.022), 0.005, 0.1);
var E = !!z.Porta, F = n(m(z.Porta_largura, 1), 0.6, 1.4), G = n(m(z.Porta_altura, 2.4), 2.0, B), H = n(m(z.Porta_centro, 0), -(A - F) / 2, (A - F) / 2);
function I(U, V, W, X) {
if (V - U < 0.02) return;
y.caixa(z.Painel, (U + V) / 2, W, 0.029, V - U, X, 0.018);
t(y, z.Painel, U + 0.003, V - 0.003, W, X, 0.047, C, D, 0.018);
}
if (E) {
I(-A / 2, H - F / 2 - 0.004, 0, B); I(H + F / 2 + 0.004, A / 2, 0, B); I(H - F / 2 - 0.004, H + F / 2 + 0.004, G + 0.006, B - G - 0.006);
var J = H + F > A / 2 - F / 2 ? -1 : 1;
i.correr(y, "porta-mimetizada", J * (F - 0.04), function () {
y.caixa(z.Painel, H, 0.008, 0.032, F, G - 0.008, 0.018);
t(y, z.Painel, H - F / 2 + 0.003, H + F / 2 - 0.003, 0.008, G - 0.008, 0.050, C, D, 0.018);
y.caixa(z.Metal, H - J * (F / 2 - 0.09), 0.95, 0.062, 0.016, 0.28, 0.006);
});
y.caixa(e.PRETO, H + J * (F - 0.04) / 2, G, 0.012, F * 2 - 0.04, 0.04, 0.016);
} else I(-A / 2, A / 2, 0, B);
y.caixa(j, 0, B - 0.02, 0.008, A - 0.1, 0.012, 0.012);
if (z.Movel) {
var K = n(m(z.Movel_largura, 4.5), 0.8, A), L = n(m(z.Movel_profundidade, 0.3), 0.2, 0.5), M = m(z.Movel_centro, 0), N = n(Math.round(m(z.Gavetas, 6)), 1, 12);
var O = 0.062, P = 0.30, Q = 0.40, R = O + L - 0.009, S, T = K / N;
y.caixa(z.Corpo, M, P, O + (L - 0.02) / 2, K, Q, L - 0.02);
for (S = 0; S < N; S++) v(y, "gaveta" + (S + 1), z.Painel, M - K / 2 + T * (S + 0.5), P + 0.004, R, T - 0.006, Q - 0.008, L - 0.06, z.Metal);
y.caixaR(z.Tampo, M, P + Q, O + L / 2, K + 0.02, 0.025, L + 0.004, 0.004, { k: 1 });
y.caixa(j, M, P - 0.01, O + L / 2, K - 0.1, 0.01, 0.014);
y.caixaR(z.Corpo, M, 1.55, O + 0.12, K, 0.035, 0.24, 0.006, { k: 1 });
y.caixa(j, M, 1.54, O + 0.20, K - 0.1, 0.01, 0.014);
}
}
});
h({
id: "ra-casa-painel-tv", moveis: true, nome: "Painel de TV com rack suspenso e nichos",
descricao: "Painel liso frisado com rack suspenso (gavetas e nichos), filete de muxarabi, porta de correr oculta e espelho iluminado opcionais. A TV é peça à parte.",
parametros: [p("Largura", 2.40, l), p("Altura", 2.75), p("Friso_passo", 0.60, "Distância entre os frisos"),
p("Rack_largura", 2.40), p("Rack_centro", 0), p("Rack_altura", 0.28), p("Rack_cota", 0.26, "Do piso à base do rack"), p("Rack_profundidade", 0.40), q("Nichos", 2, "Vãos abertos no rack"),
p("Muxarabi_largura", 0.24, "0 = sem"),
r("Porta", false, "Porta de correr oculta no painel"), p("Porta_largura", 0.90), p("Porta_altura", 2.20), p("Porta_centro", 0),
r("Espelho", false, "Espelho de corpo inteiro com moldura de luz"), p("Espelho_largura", 0.55), p("Espelho_centro", 0),
o("Painel", k), o("Corpo", "mdf grafite"), o("Metal", "latão")]
.concat(s("Contemporâneo, madeira e grafite", "Painel de TV com afastamento da parede para luz indireta e rack suspenso.",
"Fixação em sarrafo francês; corrediças ocultas com fecho toque; porta de correr em trilho embutido; fita de LED 3000 K no perímetro.")),
tipos: [g("tv240", "Sala de TV 2,40 m", {}), g("tv400", "Suíte 4,00 m com porta oculta e espelho", { Largura: 4.00, Rack_largura: 1.72, Rack_centro: 0.50, Nichos: 0, Muxarabi_largura: 0, Porta: true, Porta_centro: -0.855, Espelho: true, Espelho_centro: 1.68 })],
gerar: function (y, z) {
var A = n(m(z.Largura, 2.4), 0.8, 7), B = n(m(z.Altura, 2.75), 2.0, 3.8), C = n(m(z.Friso_passo, 0.6), 0.2, 2);
var D = !!z.Porta, E = n(m(z.Porta_largura, 0.9), 0.6, 1.4), F = n(m(z.Porta_altura, 2.2), 1.9, B), G = n(m(z.Porta_centro, 0), -(A - E) / 2, (A - E) / 2);
var H = n(m(z.Muxarabi_largura, 0), 0, 0.8), I;
function J(Z, _, $, aa) { if (_ - Z > 0.02) y.caixa(z.Painel, (Z + _) / 2, $, 0.048, _ - Z, aa, 0.02); }
function K(Z, _, $, aa, ba) { var ca; for (ca = -A / 2 + C; ca < A / 2 - 0.05; ca += C) if (ca > Z + 0.03 && ca < _ - 0.03) y.caixa(e.PRETO, ca, $, ba, 0.008, aa, 0.001); }
y.caixa(e.GRAFITE, 0, 0.02, 0.019, A - 0.12, B - 0.06, 0.038);
y.caixa(j, 0, B - 0.03, 0.02, A - 0.04, 0.012, 0.02); [-1, 1].forEach(function (Z) { y.caixa(j, Z * (A / 2 - 0.02), 0.05, 0.02, 0.012, B - 0.1, 0.02); });
if (D) {
J(-A / 2, G - E / 2 - 0.004, 0, B); J(G + E / 2 + 0.004, A / 2, 0, B); J(G - E / 2 - 0.004, G + E / 2 + 0.004, F + 0.006, B - F - 0.006);
K(-A / 2, G - E / 2, 0, B, 0.0585); K(G + E / 2, A / 2, 0, B, 0.0585);
var L = G > 0 ? -1 : 1;
i.correr(y, "porta-oculta", L * (E - 0.04), function () {
y.caixa(z.Painel, G, 0.008, 0.052, E, F - 0.008, 0.02);
y.caixa(z.Metal, G - L * (E / 2 - 0.08), 0.90, 0.064, 0.016, 0.40, 0.005);
});
} else { J(-A / 2, A / 2, 0, B); K(-A / 2 + H, A / 2, 0, B, 0.0585); }
if (H > 0.05) {
t(y, z.Painel, -A / 2 + 0.01, -A / 2 + 0.01 + H, 0.02, B - 0.04, 0.066, 0.018, 0.022, 0.015);
for (I = 0.04; I < B - 0.06; I += 0.06) y.caixa(z.Painel, -A / 2 + 0.01 + H / 2, I, 0.079, H, 0.02, 0.01);
}
var M = n(m(z.Rack_largura, A), 0.8, A), N = m(z.Rack_centro, 0), O = n(m(z.Rack_altura, 0.28), 0.18, 0.6), P = n(m(z.Rack_cota, 0.26), 0.05, 0.8), Q = n(m(z.Rack_profundidade, 0.4), 0.25, 0.55);
var R = n(Math.round(m(z.Nichos, 2)), 0, 4), S = Math.max(2, Math.round(M / 0.55)), T = M / S, U, V = 0.058, W = V + Q - 0.009;
y.caixa(z.Corpo, N, P, V + 0.006, M, O, 0.012);
y.caixaR(z.Painel, N, P + O - 0.028, V + Q / 2, M + 0.02, 0.028, Q, 0.008, { k: 1 });
y.caixa(z.Corpo, N, P, V + (Q - 0.02) / 2, M, 0.018, Q - 0.02);
for (U = 0; U <= S; U++) y.caixa(z.Corpo, N - M / 2 + U * T + (U === 0 ? 0.009 : (U === S ? -0.009 : 0)), P + 0.018, V + (Q - 0.02) / 2, 0.018, O - 0.046, Q - 0.02);
for (U = 0; U < S; U++) if (!(R > 0 && U >= S - R)) v(y, "gaveta" + (U + 1), z.Corpo, N - M / 2 + T * (U + 0.5), P + 0.004, W, T - 0.006, O - 0.036, Q - 0.08, z.Metal);
y.caixa(j, N, P - 0.01, V + Q / 2, M - 0.12, 0.01, 0.014);
if (z.Espelho) {
var X = n(m(z.Espelho_largura, 0.55), 0.3, 1.2), Y = m(z.Espelho_centro, 0);
y.caixa(z.Metal, Y, 0.66, 0.064, X + 0.04, 2.00, 0.012); y.caixa(j, Y, 0.672, 0.067, X + 0.016, 1.976, 0.012); y.caixa(e.ESPELHO, Y, 0.684, 0.071, X - 0.008, 1.952, 0.01);
}
}
});
h({
id: "ra-casa-cristaleira", moveis: true, nome: "Cristaleira com portas de vidro, nichos e aparador",
descricao: "Coluna de nichos, cristaleira com portas de vidro em perfil metálico e prateleiras iluminadas, aparador baixo com portas e prateleiras suspensas, sobre base de alvenaria.",
parametros: [p("Largura", 2.24, l), p("Altura", 2.45), p("Profundidade", 0.46), p("Base", 0.15, "Base de alvenaria"), p("Largura_nichos", 0.36), p("Largura_vidro", 0.82), p("Altura_aparador", 0.71),
q("Prateleiras", 4), o("Corpo", k), o("Frente", "mdf off-white"), o("Vidro", "vidro fume"), o("Metal", "latão"), o("Tampo", k), o("Soco", "quartzo branco")]
.concat(s("Clássico leve, madeira, vidro fumê e latão", "Cristaleira com aparador para louças e bebidas.",
"Dobradiças de 110° com amortecimento; portas de vidro temperado 4 mm em perfil metálico acabamento latão escovado; puxadores ponto em latão; fita de LED lateral 3000 K.")),
tipos: [g("c224", "Cristaleira 2,24 m", {}), g("c260", "Cristaleira 2,60 m", { Largura: 2.60 })],
gerar: function (y, z) {
var A = n(m(z.Largura, 2.24), 1.6, 4), B = n(m(z.Altura, 2.45), 1.8, 3), C = n(m(z.Profundidade, 0.46), 0.3, 0.6), D = n(m(z.Base, 0.15), 0, 0.3);
var E = n(m(z.Largura_nichos, 0.36), 0.25, 0.6), F = n(m(z.Largura_vidro, 0.82), 0.5, 1.4), G = A - E - F, H = n(Math.round(m(z.Prateleiras, 4)), 2, 8), I = 0.018, J;
y.caixa(z.Soco, 0, 0, C / 2 - 0.02, A, D, C - 0.04);
var K = -A / 2 + E / 2, L = -A / 2 + E + F / 2, M = A / 2 - G / 2, N = B - D;
i.carcaca(y, z.Corpo, K, D, C / 2, E, N, C);
for (J = 1; J < 5; J++) y.caixa(z.Corpo, K, D + J * N / 5, C / 2, E - 2 * I, I, C - 0.01);
i.carcaca(y, z.Corpo, L, D, (C - 0.03) / 2, F, N, C - 0.03);
for (J = 1; J <= H; J++) {
var O = D + J * N / (H + 1);
y.caixa(e.VIDRO, L, O, (C - 0.06) / 2, F - 2 * I, 0.008, C - 0.08);
y.caixa(z.Metal, L, O, C - 0.075, F - 2 * I, 0.008, 0.008);
}
[-1, 1].forEach(function (V) { y.caixa(j, L + V * (F / 2 - I - 0.006), D + 0.03, C - 0.09, 0.008, N - 0.06, 0.012); });
var P = F / 2;
[-1, 1].forEach(function (V, W) {
var X = L + V * P / 2, Y = P - 0.006, Z = D + 0.004, _ = N - 0.008, $ = C - 0.012, aa = 0.028;
i.giro(y, "vidro" + (W + 1), X + V * Y / 2, Z + _ / 2, $, V, function () {
y.caixa(z.Metal, X - Y / 2 + aa / 2, Z, $, aa, _, 0.022); y.caixa(z.Metal, X + Y / 2 - aa / 2, Z, $, aa, _, 0.022);
y.caixa(z.Metal, X, Z, $, Y - 2 * aa, aa, 0.022); y.caixa(z.Metal, X, Z + _ - aa, $, Y - 2 * aa, aa, 0.022);
y.caixa(z.Vidro, X, Z + aa, $, Y - 2 * aa, _ - 2 * aa, 0.005);
y.caixa(z.Metal, X - V * (Y / 2 - 0.014), Z + _ * 0.42, $ + 0.018, 0.012, 0.30, 0.012);
});
});
var Q = n(m(z.Altura_aparador, 0.71), 0.5, 0.95), R = Math.max(2, Math.round(G / 0.55)), S = G / R;
y.caixa(z.Corpo, M, D, (C - 0.03) / 2, G, Q, C - 0.03);
for (J = 0; J < R; J++) {
var T = M - G / 2 + S * (J + 0.5), U = J % 2 ? 1 : -1;
(function (V, W, X) {
i.giro(y, "porta" + X, V + W * (S - 0.008) / 2, D + Q / 2, C - 0.021, W, function () {
i.porta(y, z.Frente, V, D + 0.006, C - 0.021, S - 0.008, Q - 0.012, 0.018, "friso");
y.cil(z.Metal, V - W * (S / 2 - 0.06), D + Q - 0.1, C - 0.012, 0.016, 0.022, { seg: 14, rotX: 90 });
});
})(T, U, J + 1);
}
y.caixaR(z.Tampo, M, D + Q, C / 2, G, 0.035, C, 0.006, { k: 1 });
[1.45, 1.85].forEach(function (V) {
y.caixaR(z.Tampo, M, V, 0.16, G, 0.032, 0.32, 0.006, { k: 1 });
y.caixa(j, M, V - 0.01, 0.24, G - 0.08, 0.01, 0.012);
});
}
});
h({
id: "ra-casa-bancada-cozinha", moveis: true, categoria: "cozinha", nome: "Bancada de cozinha linear com cooktop, churrasqueira, coifa e aéreo",
descricao: "Cozinha em linha: gavetões sobre base de alvenaria, pedra clara, churrasqueira a carvão embutida, cooktop, coifa de inox com duto até o forro e aéreo com portas de vidro e LED. A torneira e a cuba ficam na ilha.",
parametros: [p("Comprimento", 4.44, l), p("Profundidade", 0.70), p("Altura_bancada", 0.90), p("Base", 0.15, "Base de alvenaria"), p("Rodabanca", 0.10),
r("Churrasqueira", true), r("Cooktop", true), p("Coifa_largura", 1.80, "0 = sem coifa"), p("Coifa_cota", 1.80), p("Coifa_topo", 3.80, "O duto encosta no forro"), p("Coifa_corpo", 0.28, "Altura do corpo"),
r("Aereo", true), p("Aereo_cota", 1.80), p("Aereo_altura", 1.06), p("Aereo_profundidade", 0.44),
o("Corpo", "mdf grafite"), o("Pedra", "marmore branco"), o("Aereo_corpo", k), o("Vidro", "vidro fume"), o("Metal", "latão"), o("Coifa", "inox")]
.concat(s("Contemporâneo, grafite, pedra clara e latão", "Parede de cozinha e churrasco em uma só linha, com aéreo sobre a janela.",
"Corrediças telescópicas com amortecimento; perfil puxador slim em latão escovado; dobradiças com amortecimento no aéreo; fita de LED 3000 K; grelha em inox e fundo refratário.")),
tipos: [g("k444", "Linha 4,44 m", {}), g("k360", "Linha 3,60 m", { Comprimento: 3.60 })],
gerar: function (y, z) {
var A = n(m(z.Comprimento, 4.44), 2.4, 6), B = n(m(z.Profundidade, 0.7), 0.55, 0.9), C = n(m(z.Altura_bancada, 0.9), 0.85, 1.05), D = n(m(z.Base, 0.15), 0.05, 0.2), E = 0.04;
var F = C - E, G = B - 0.029, H, I = -A / 2;
var J = [0.83, 0.81, 0.81, 0.22, 0.78, 0.99], K = 0, L = I;
for (H = 0; H < J.length; H++) K += J[H];
y.caixa(e.PEDRA, 0, 0, B / 2 - 0.06, A, D, B - 0.12);
var M = I + 0.50, N = I + 1.34, O = z.Churrasqueira ? C - 0.24 : F;
for (H = 0; H < J.length; H++) {
var P = A * J[H] / K, Q = L + P / 2, R = z.Churrasqueira && Q < I + 0.9 ? O : F, S = R - D;
y.caixa(z.Corpo, Q, D, (B - 0.04) / 2, P, S, B - 0.04);
if (J[H] < 0.3) {
(function (la, ma, na) {
i.gaveta(y, "temperos", (B - 0.1) * 0.8, function () { i.porta(y, z.Corpo, la, D + 0.004, G, ma - 0.006, na - 0.008, 0.018, "liso"); i.puxador(y, la, D + na - 0.14, G + 0.009, 0.18, true, z.Metal); });
})(Q, P, S);
} else if (H === J.length - 1) y.caixa(z.Corpo, Q, D + 0.004, G, P - 0.006, S - 0.008, 0.018);
else {
var T = (S - 0.012) / 2;
v(y, "gaveta" + (H + 1) + "a", z.Corpo, Q, D + 0.004, G, P - 0.006, T, B - 0.14, z.Metal);
v(y, "gaveta" + (H + 1) + "b", z.Corpo, Q, D + 0.008 + T, G, P - 0.006, T, B - 0.14, z.Metal);
}
L += P;
}
x(y, z.Pedra, I, A / 2, 0, B, F, E, z.Churrasqueira ? [{ x: M, z: B / 2 + 0.02, w: 0.70, d: B - 0.22 }] : []);
y.caixa(z.Pedra, 0, C, 0.01, A, m(z.Rodabanca, 0.1), 0.02);
if (z.Churrasqueira) {
var U = 0.70, V = B - 0.22, W = B / 2 + 0.02;
y.caixa(e.TIJOLO, M, O, W, U, 0.03, V);
[-1, 1].forEach(function (la) { y.caixa(e.TIJOLO, M + la * (U / 2 - 0.02), O + 0.03, W, 0.04, C - O - 0.035, V); y.caixa(e.TIJOLO, M, O + 0.03, W + la * (V / 2 - 0.02), U - 0.08, C - O - 0.035, 0.04); });
for (H = 0; H < 5; H++) y.caixaR(e.PRETO, M - 0.2 + H * 0.1, O + 0.03, W + (H % 2 ? 0.04 : -0.03), 0.08, 0.05, 0.11, 0.02, { k: 1, rotY: H * 37 });
for (H = 0; H < 13; H++) y.cilH(e.INOX, M - 0.30 + H * 0.05, C + 0.012, W, 0.005, V - 0.08, "z", { seg: 6 });
[-1, 1].forEach(function (la) { y.caixa(e.INOX, M, C, W + la * (V / 2 - 0.035), U - 0.06, 0.018, 0.014); });
y.caixa(e.VIDRO, M + U / 2 + 0.04, C, W, 0.012, 0.28, V + 0.04);
}
if (z.Cooktop) {
y.caixaR(e.TELA, N, C, B / 2 + 0.02, 0.75, 0.012, 0.50, 0.004, { k: 1 });
[[-0.24, -0.12, 0.05], [-0.24, 0.12, 0.04], [0, 0, 0.065], [0.24, -0.12, 0.04], [0.24, 0.12, 0.05]].forEach(function (la) {
y.cil(e.PRETO, N + la[0], C + 0.012, B / 2 + 0.02 + la[1], la[2], 0.012, { seg: 16 });
y.caixa(e.PRETO, N + la[0], C + 0.028, B / 2 + 0.02 + la[1], la[2] * 2.4, 0.012, 0.012);
y.caixa(e.PRETO, N + la[0], C + 0.028, B / 2 + 0.02 + la[1], 0.012, 0.012, la[2] * 2.4);
});
for (H = 0; H < 5; H++) y.cil(e.INOX, N - 0.2 + H * 0.1, C + 0.012, B / 2 + 0.24, 0.014, 0.016, { seg: 10 });
}
var X = n(m(z.Coifa_largura, 1.8), 0, A), Y = m(z.Coifa_cota, 1.8), Z = m(z.Coifa_topo, 3.76);
if (X > 0.3 && Z > Y + 0.3) {
var _ = I + X / 2;
var $ = n(m(z.Coifa_corpo, 0.28), 0.12, 0.6), aa = B - 0.14, ba = 0.42, ca = 0.32;
y.caixa(z.Coifa, _, Y + 0.06, aa / 2, X, $ - 0.06, aa);
y.caixa(z.Coifa, _, Y + $, ca / 2, ba, Z - Y - $, ca);
y.caixa(e.PRETO, _, Y, aa / 2, X, 0.06, aa);
[-1, 0, 1].forEach(function (la) { y.caixa(e.INOX, _ + la * X * 0.28, Y - 0.006, aa / 2, X * 0.24, 0.006, aa - 0.16); });
y.caixa(j, _, Y - 0.008, aa - 0.05, X - 0.2, 0.008, 0.02);
y.caixa(z.Metal, _, Y + 0.06, aa + 0.002, X, 0.012, 0.004);
}
if (z.Aereo) {
var da = I + (X > 0.3 ? X : 0), ea = A / 2 - da, fa = m(z.Aereo_cota, 1.8), ga = n(m(z.Aereo_altura, 1.06), 0.4, 1.3), ha = n(m(z.Aereo_profundidade, 0.44), 0.3, 0.55);
if (ea > 0.4) {
var ia = Math.max(2, Math.round(ea / 0.44)), ja = ea / ia, ka;
y.caixa(z.Aereo_corpo, da + ea / 2, fa, 0.008, ea, ga, 0.016);
[0, ga - 0.018, ga * 0.34, ga * 0.67].forEach(function (la, ma) { y.caixa(ma < 2 ? z.Aereo_corpo : e.VIDRO, da + ea / 2, fa + la, (ha - 0.04) / 2, ea, ma < 2 ? 0.018 : 0.008, ha - 0.04); });
for (ka = 0; ka <= ia; ka += 2) y.caixa(z.Aereo_corpo, da + Math.min(ea - 0.009, Math.max(0.009, ka * ja)), fa + 0.018, (ha - 0.022) / 2, 0.018, ga - 0.036, ha - 0.022);
for (ka = 0; ka < ia; ka++) {
(function (la, ma, na) {
var oa = ja - 0.006, pa = ha - 0.011, qa = 0.022;
i.giro(y, "aereo" + na, la + ma * oa / 2, fa + ga / 2, pa, ma, function () {
y.caixa(z.Metal, la - oa / 2 + qa / 2, fa, pa, qa, ga, 0.02); y.caixa(z.Metal, la + oa / 2 - qa / 2, fa, pa, qa, ga, 0.02);
y.caixa(z.Metal, la, fa, pa, oa - 2 * qa, qa, 0.02); y.caixa(z.Metal, la, fa + ga - qa, pa, oa - 2 * qa, qa, 0.02);
y.caixa(z.Vidro, la, fa + qa, pa, oa - 2 * qa, ga - 2 * qa, 0.005);
});
})(da + ja * (ka + 0.5), ka % 2 ? 1 : -1, ka + 1);
}
y.caixa(j, da + ea / 2, fa - 0.008, ha - 0.08, ea - 0.08, 0.008, 0.016);
}
}
}
});
h({
id: "ra-casa-ilha", moveis: true, categoria: "cozinha", centro: true, nome: "Ilha de cozinha com cuba, lava-louças e mureta de balcão",
descricao: "Ilha com gavetas e portas no lado da cozinha, bancada de pedra com cuba de inox, lava-louças com frente de móvel e mureta de 1 m com balcão de pedra em balanço para banquetas. Torneira e ligações entram na hidráulica.",
parametros: [p("Comprimento", 3.85, l), p("Profundidade_armario", 0.66), p("Mureta_espessura", 0.12), p("Mureta_altura", 1.00), p("Balanco", 0.35, "Do balcão, para as banquetas"),
p("Altura_bancada", 0.90), p("Base", 0.15, "Base de alvenaria"), r("Cuba", true), r("Lava_loucas", true),
o("Corpo", "mdf grafite"), o("Pedra", "marmore branco"), o("Fechamento", k, "Face da mureta voltada para as banquetas"), o("Metal", "latão")]
.concat(s("Contemporâneo, grafite, pedra clara e freijó", "Ilha de preparo e refeição rápida, com balcão alto escondendo a bancada.",
"Corrediças telescópicas com amortecimento; dobradiças com amortecimento; perfil puxador slim em latão escovado; cuba de inox de embutir 50 × 40 cm.")),
tipos: [g("i385", "Ilha 3,85 m", {}), g("i300", "Ilha 3,00 m", { Comprimento: 3.00 })],
gerar: function (y, z) {
var A = n(m(z.Comprimento, 3.85), 2, 5), B = n(m(z.Profundidade_armario, 0.66), 0.55, 0.8), C = n(m(z.Mureta_espessura, 0.12), 0.08, 0.2), D = n(m(z.Balanco, 0.35), 0.2, 0.5);
var E = n(m(z.Mureta_altura, 1), 0.95, 1.2), F = n(m(z.Altura_bancada, 0.9), 0.85, 1), G = n(m(z.Base, 0.15), 0.05, 0.2), H = B + C + D, I = 0.04;
var J = H / 2, K = J - B, L = K - C, M = J - 0.029, N = F - I, O = N - G, P;
y.caixa(e.PEDRA, 0, 0, (K + J) / 2 - 0.05, A - 0.04, G, B - 0.10);
var Q = 0.60, R = 1.12, S = A - R - Q - 0.04, T = -A / 2 + 0.02;
[-1, 1].forEach(function (ba) { y.caixa(z.Corpo, ba * (A / 2 - 0.01), G, (K + J - 0.02) / 2, 0.02, O, B - 0.02); });
var U = (K + J - 0.04) / 2, V = B - 0.04;
y.caixa(z.Corpo, T + R / 2, G, U, R, O - (z.Cuba ? 0.21 : 0), V);
u(y, "porta1", z.Corpo, T + 0.163, G + 0.004, M, 0.32, O - 0.008, -1, "liso", "topo", z.Metal);
u(y, "porta2", z.Corpo, T + 0.493, G + 0.004, M, 0.32, O - 0.008, 1, "liso", "topo", z.Metal);
var W = (O - 0.02) / 4;
for (P = 0; P < 4; P++) v(y, "gaveta" + (P + 1), z.Corpo, T + 0.89, G + 0.004 + P * (W + 0.004), M, R - 0.67, W, B - 0.12, z.Metal);
T += R;
if (z.Lava_loucas) {
y.caixa(e.INOX, T + Q / 2, G, U, Q - 0.008, O - 0.004, V);
y.caixa(z.Corpo, T + Q / 2, G + 0.004, M, Q - 0.006, O - 0.072, 0.018);
y.caixa(e.TELA, T + Q / 2, N - 0.062, M, Q - 0.006, 0.056, 0.018);
y.caixa(z.Metal, T + Q / 2, N - 0.082, M + 0.014, Q * 0.75, 0.012, 0.012);
} else y.caixa(z.Corpo, T + Q / 2, G, U, Q, O, V);
T += Q;
y.caixa(z.Corpo, T + S / 2, G, U, S, O, V);
var X = S * 0.47, Y = S * 0.34, Z = S - X - Y, _ = (O - 0.012) / 2;
[0, 1].forEach(function (ba) { v(y, "gavetao" + (ba + 1), z.Corpo, T + X / 2, G + 0.004 + ba * (_ + 0.004), M, X - 0.006, _, B - 0.12, z.Metal); });
u(y, "porta3", z.Corpo, T + X + Y / 4, G + 0.004, M, Y / 2 - 0.006, O - 0.008, -1, "liso", "topo", z.Metal);
u(y, "porta4", z.Corpo, T + X + 3 * Y / 4, G + 0.004, M, Y / 2 - 0.006, O - 0.008, 1, "liso", "topo", z.Metal);
[0, 1].forEach(function (ba) { v(y, "gaveta" + (ba + 5), z.Corpo, T + X + Y + Z / 2, G + 0.004 + ba * (_ + 0.004), M, Z - 0.006, _, B - 0.12, z.Metal); });
var $ = -A / 2 + 0.02 + R / 2, aa = z.Cuba ? [{ x: $, z: K + B / 2 + 0.02, w: 0.50, d: 0.40 }] : [];
x(y, z.Pedra, -A / 2, A / 2, K, J, N, I, aa);
if (z.Cuba) w(y, $, K + B / 2 + 0.02, F, 0.50, 0.40, 0.18);
y.caixa(e.CONCRETO, 0, 0, L + C / 2 + 0.01, A - 0.004, E, C - 0.02);
y.caixa(z.Fechamento, 0, G, L + 0.01, A, E - G, 0.02);
y.caixa(z.Pedra, 0, 0, L + 0.01, A, G, 0.02);
t(y, z.Fechamento, -A / 2 + 0.01, A / 2 - 0.01, G + 0.02, E - G - 0.04, L - 0.006, 0.04, 0.02, 0.012);
y.caixa(z.Pedra, 0, F, K - 0.005, A, E - F, 0.01);
y.caixaR(z.Pedra, 0, E, (-H / 2 + K + 0.015) / 2, A, I, K + 0.015 + H / 2, 0.006, { k: 1 });
y.caixa(j, 0, E - 0.012, L - 0.06, A - 0.2, 0.01, 0.016);
}
});
h({
id: "ra-casa-cabeceira", moveis: true, nome: "Cabeceira estofada com LED e criados suspensos",
descricao: "Painel de cabeceira na largura da parede, miolo estofado em gomos verticais, filete de luz indireta e criados suspensos com gaveta de frente ripada. A cama é peça à parte.",
parametros: [p("Largura", 2.90, l), p("Altura", 1.30, "Topo do painel"), p("Vao_do_piso", 0.15), p("Cama_largura", 1.70, "Largura externa da cama"),
p("Criado_largura", 0.48, "0 = sem criados"), p("Criado_profundidade", 0.40), p("Criado_cota", 0.36, "Do piso à base do criado"), p("Criado_altura", 0.22), p("Criado_vao", 0.02, "Entre a cama e o criado"),
o("Painel", "mdf off-white"), o("Estofado", "tecido bege"), o("Criado", k), o("Metal", "latão")]
.concat(s("Contemporâneo acolhedor", "Cabeceira de parede a parede com luz indireta e criados sem pés.",
"Fixação em sarrafo francês; corrediças ocultas com fecho toque; fita de LED 3000 K no topo; puxador filete em latão escovado.")),
tipos: [g("cb290", "2,90 m, cama queen", {}), g("cb400", "4,00 m, cama king", { Largura: 4.00, Cama_largura: 2.00, Criado_largura: 0.55 })],
gerar: function (y, z) {
var A = n(m(z.Largura, 2.9), 1.4, 6), B = n(m(z.Altura, 1.3), 0.9, 2.8), C = n(m(z.Vao_do_piso, 0.15), 0, 0.4), D = n(m(z.Cama_largura, 1.7), 0.9, 2.2);
var E = n(m(z.Criado_largura, 0.48), 0, 0.8), F = n(m(z.Criado_profundidade, 0.4), 0.25, 0.55), G = m(z.Criado_cota, 0.36), H = n(m(z.Criado_altura, 0.22), 0.12, 0.4), I = m(z.Criado_vao, 0.02);
y.caixa(z.Painel, 0, C, 0.02, A, B - C, 0.04);
var J = Math.min(A - 0.04, D + 0.06), K = Math.max(4, Math.round(J / 0.22)), L = J / K, M;
if (d) d.painel(y, z.Estofado, 0, 0.30, 0.04, J, B - 0.33, 0.06, { padrao: "canelado", passo: J / K });
else for (M = 0; M < K; M++) y.caixaR(z.Estofado, -J / 2 + L * (M + 0.5), 0.30, 0.062, L - 0.006, B - 0.33, 0.05, 0.02, { k: 2 });
y.caixa(j, 0, B, 0.014, A - 0.06, 0.012, 0.016);
y.caixa(z.Metal, 0, B - 0.012, 0.042, A, 0.012, 0.006);
if (E < 0.2) return;
[-1, 1].forEach(function (N, O) {
var P = N * (D / 2 + I + E / 2);
if (Math.abs(P) + E / 2 > A / 2 + 0.001) P = N * (A / 2 - E / 2);
y.caixa(z.Criado, P, G, 0.04 + (F - 0.06) / 2, E, H, F - 0.06);
y.caixaR(z.Criado, P, G + H, 0.04 + (F - 0.04) / 2, E, 0.02, F - 0.04, 0.004, { k: 1 });
i.gaveta(y, "criado" + (O + 1), (F - 0.1) * 0.7, function () {
y.caixa(z.Criado, P, G + 0.006, F - 0.016, E - 0.008, H - 0.012, 0.012);
t(y, z.Criado, P - E / 2 + 0.008, P + E / 2 - 0.008, G + 0.006, H - 0.03, F - 0.005, 0.015, 0.01, 0.01);
y.caixa(z.Metal, P, G + H - 0.022, F - 0.004, E - 0.008, 0.01, 0.012);
i.gavetaCaixa(y, k, P, G + 0.006, F - 0.02, E - 0.008, H - 0.012, F - 0.14);
});
y.caixa(j, P, G - 0.008, F * 0.6, E - 0.08, 0.008, 0.012);
});
}
});
h({
id: "ra-casa-escrivaninha", moveis: true, nome: "Escrivaninha com painel e armário",
descricao: "Bancada de trabalho suspensa sob medida com painel de fundo, gaveteiro e armário aéreo; na versão de armário baixo, a bancada ganha portas até o chão.",
parametros: [p("Largura", 1.95, l), p("Profundidade", 0.48), p("Altura", 0.75), r("Painel", true), p("Painel_altura", 2.04),
r("Aereo", false), p("Aereo_cota", 1.50), p("Aereo_altura", 0.50), p("Aereo_profundidade", 0.32), r("Gaveteiro", true), r("Armario_baixo", false, "Portas sob o tampo, em vez de vão para as pernas"),
o("Tampo", k), o("Corpo", "mdf off-white"), o("Metal", "latão")]
.concat(s("Contemporâneo, madeira e off-white", "Posto de estudo ou trabalho sob medida.",
"Mãos francesas ocultas; corrediças telescópicas; dobradiças com amortecimento; passa-cabos; perfil puxador em latão escovado; fita de LED sob o aéreo.")),
tipos: [g("e195", "Quarto 1,95 m com painel", {}), g("e155", "Mesa 1,55 × 0,70 sem painel", { Largura: 1.55, Profundidade: 0.70, Painel: false }), g("a224", "Armário baixo e aéreo 2,24 m", { Largura: 2.24, Profundidade: 0.50, Altura: 0.80, Aereo: true, Armario_baixo: true, Painel_altura: 2.60, Gaveteiro: false })],
gerar: function (y, z) {
var A = n(m(z.Largura, 1.95), 0.8, 4), B = n(m(z.Profundidade, 0.48), 0.35, 0.8), C = n(m(z.Altura, 0.75), 0.7, 0.95), D = C - 0.04, E;
var F = z.Painel ? 0.018 : 0;
if (z.Painel) y.caixa(z.Tampo, 0, 0.15, 0.009, A, n(m(z.Painel_altura, 2.04), 1, 2.8) - 0.15, 0.018);
y.caixaR(z.Tampo, 0, D, (F + B) / 2, A, 0.04, B - F, 0.005, { k: 1 });
if (z.Armario_baixo) {
var G = Math.max(2, Math.round(A / 0.55)), H = A / G;
y.caixa(e.PRETO, 0, 0, B / 2 - 0.05, A - 0.04, 0.08, B - 0.14);
y.caixa(z.Corpo, 0, 0.08, (F + B - 0.03) / 2, A, D - 0.08, B - 0.03 - F);
for (E = 0; E < G; E++) u(y, "porta" + (E + 1), z.Corpo, -A / 2 + H * (E + 0.5), 0.084, B - 0.021, H - 0.008, D - 0.092, E % 2 ? 1 : -1, "liso", "topo", z.Metal);
} else {
[-1, 1].forEach(function (Q) { y.caixa(z.Tampo, Q * (A / 2 - 0.015), 0, (F + B - 0.04) / 2, 0.03, D, B - 0.04 - F); });
if (z.Gaveteiro) {
var I = 0.42, J = A / 2 - 0.03 - I / 2, K = 0.18;
y.caixa(z.Corpo, J, 0.08, (F + B - 0.08) / 2, I, 3 * K + 0.02, B - 0.08 - F);
[-1, 1].forEach(function (Q) { [0.10, B - 0.14].forEach(function (R) { y.cil(e.PRETO, J + Q * (I / 2 - 0.05), 0, R, 0.025, 0.08, { seg: 8 }); }); });
for (E = 0; E < 3; E++) v(y, "gaveta" + (E + 1), z.Corpo, J, 0.09 + E * K, B - 0.07, I - 0.008, K - 0.008, B - 0.16, z.Metal);
}
}
if (z.Aereo) {
var L = m(z.Aereo_cota, 1.5), M = n(m(z.Aereo_altura, 0.5), 0.3, 0.9), N = n(m(z.Aereo_profundidade, 0.32), 0.22, 0.45), O = Math.max(2, Math.round(A / 0.5)), P = A / O;
y.caixa(z.Corpo, 0, L, (F + N - 0.02) / 2, A, M, N - 0.02 - F);
for (E = 0; E < O; E++) u(y, "aereo" + (E + 1), z.Corpo, -A / 2 + P * (E + 0.5), L + 0.004, N - 0.011, P - 0.008, M - 0.008, E % 2 ? 1 : -1, "liso", "base", z.Metal);
y.caixa(j, 0, L - 0.008, N - 0.07, A - 0.1, 0.008, 0.014);
}
}
});
h({
id: "ra-casa-prateleiras-l", nome: "Prateleiras em L de despensa e depósito",
descricao: "Prateleiras de 25 mm em L sobre suportes, na parede do fundo e numa parede lateral.",
parametros: [p("Largura", 1.59, "Trecho do fundo. " + l), p("Comprimento_lateral", 1.20, "Da parede do fundo até a ponta"), p("Profundidade", 0.35), p("Altura", 2.10, "Última prateleira"), p("Primeira", 0.45), q("Prateleiras", 5), p("Espessura", 0.025),
f("Lado", "texto", "direita", "Construção", "direita ou esquerda: a parede lateral"), o("Corpo", "mdf branco"), o("Suporte", "metal preto")]
.concat(s("Utilitário claro", "Armazenagem aberta em L.", "Suportes mão-francesa em aço pintado; parafusos com bucha 8 mm; fitas de borda em todas as faces aparentes.")),
tipos: [g("l159", "L de 1,59 × 1,20 m", {}), g("l200", "L de 2,00 × 1,50 m", { Largura: 2.00, Comprimento_lateral: 1.50 })],
gerar: function (y, z) {
var A = n(m(z.Largura, 1.59), 0.6, 4), B = n(m(z.Comprimento_lateral, 1.2), 0.4, 4), C = n(m(z.Profundidade, 0.35), 0.2, 0.6), D = n(m(z.Altura, 2.1), 1, 2.8), E = n(m(z.Primeira, 0.45), 0.1, 1);
var F = n(Math.round(m(z.Prateleiras, 5)), 2, 10), G = n(m(z.Espessura, 0.025), 0.015, 0.04), H = String(z.Lado || "direita").toLowerCase() === "esquerda" ? -1 : 1, I;
for (I = 0; I < F; I++) {
var J = E + I * (D - E) / (F - 1) - G;
y.caixa(z.Corpo, 0, J, C / 2, A, G, C);
if (B > C + 0.05) y.caixa(z.Corpo, H * (A / 2 - C / 2), J, (C + B) / 2, C, G, B - C);
[-A / 2 + 0.08, 0, A / 2 - 0.08].forEach(function (K) { y.caixa(z.Suporte, K, J - 0.02, C / 2 - 0.02, 0.02, 0.02, C - 0.06); y.caixa(z.Suporte, K, J - 0.14, 0.006, 0.02, 0.12, 0.012); });
if (B > C + 0.2) y.caixa(z.Suporte, H * (A / 2 - C / 2 + 0.02), J - 0.02, B - 0.08, C - 0.06, 0.02, 0.02);
}
}
});
h({
id: "ra-casa-lavanderia", moveis: true, nome: "Bancada de lavanderia com tanque, aéreo e armário de vassouras",
descricao: "Bancada de pedra com tanque de inox embutido, armário baixo sobre base de alvenaria, aéreo com luz e armário alto de vassouras numa ponta. Torneira e ligações entram na hidráulica.",
parametros: [p("Largura", 2.20, "Total, com o armário alto. " + l), p("Profundidade", 0.64), p("Altura", 0.90, "Tampo"), p("Base", 0.15), p("Largura_armario_alto", 0.55, "0 = sem"), p("Altura_armario_alto", 2.55),
r("Tanque", true), r("Aereo", true), p("Aereo_cota", 1.55), p("Aereo_altura", 0.90), p("Aereo_profundidade", 0.36),
o("Corpo", "mdf off-white"), o("Frente", "mdf azul"), o("Pedra", "quartzo branco"), o("Metal", "latão")]
.concat(s("Contemporâneo claro com frentes azuis", "Lavanderia completa em uma parede.",
"Dobradiças com amortecimento; puxadores ponto em latão escovado; suporte de vassouras interno; fita de LED sob o aéreo; tanque de inox 50 × 40 cm.")),
tipos: [g("lv220", "2,20 m", {}), g("lv180", "1,80 m", { Largura: 1.80 })],
gerar: function (y, z) {
var A = n(m(z.Largura, 2.2), 1.2, 4), B = n(m(z.Profundidade, 0.64), 0.55, 0.75), C = n(m(z.Altura, 0.9), 0.85, 1), D = n(m(z.Base, 0.15), 0.05, 0.2);
var E = n(m(z.Largura_armario_alto, 0.55), 0, 0.8), F = n(m(z.Altura_armario_alto, 2.55), 1.8, 2.75), G = 0.04, H = C - G, I;
var J = -A / 2 + E, K = A - E, L = J + K / 2, M = Math.max(2, Math.round(K / 0.42)), N = K / M, O = B - 0.029, P = H - D;
y.caixa(e.PEDRA, 0, 0, B / 2 - 0.06, A, D, B - 0.12);
function Q(aa, ba, ca) { y.cil(z.Metal, aa, ba, ca, 0.016, 0.022, { seg: 14, rotX: 90 }); }
var R = L + K * 0.12, S = z.Tanque ? P - 0.22 : P;
y.caixa(z.Corpo, L, D, (B - 0.04) / 2, K, S, B - 0.04);
for (I = 0; I < M; I++) {
(function (aa, ba, ca) {
i.giro(y, "porta" + ca, aa + ba * (N - 0.008) / 2, D + P / 2, O, ba, function () {
i.porta(y, z.Frente, aa, D + 0.004, O, N - 0.008, P - 0.008, 0.018, "friso"); Q(aa - ba * (N / 2 - 0.07), H - 0.09, O + 0.02);
});
})(J + N * (I + 0.5), I % 2 ? 1 : -1, I + 1);
}
x(y, z.Pedra, J, A / 2, 0, B, H, G, z.Tanque ? [{ x: R, z: B / 2 + 0.03, w: 0.50, d: 0.40 }] : []);
if (z.Tanque) w(y, R, B / 2 + 0.03, C, 0.50, 0.40, 0.22);
y.caixa(z.Pedra, L, C, 0.01, K, 0.15, 0.02);
if (E > 0.3) {
var T = -A / 2 + E / 2;
y.caixa(z.Corpo, T, D, (B - 0.04) / 2, E, F - D, B - 0.04);
u(y, "alto", z.Frente, T, D + 0.004, O, E - 0.008, F - D - 0.008, -1, "friso", "vertical", z.Metal);
}
if (z.Aereo) {
var U = m(z.Aereo_cota, 1.55), V = n(m(z.Aereo_altura, 0.9), 0.4, 1.1), W = n(m(z.Aereo_profundidade, 0.36), 0.25, 0.45), X = K * 0.66, Y = Math.max(2, Math.round(X / 0.36)), Z = X / Y;
y.caixa(z.Corpo, J + X / 2, U, (W - 0.02) / 2, X, V, W - 0.02);
for (I = 0; I < Y; I++) {
(function (aa, ba, ca) {
i.giro(y, "aereo" + ca, aa + ba * (Z - 0.008) / 2, U + V / 2, W - 0.011, ba, function () {
i.porta(y, z.Frente, aa, U + 0.004, W - 0.011, Z - 0.008, V - 0.008, 0.018, "friso"); Q(aa - ba * (Z / 2 - 0.06), U + 0.09, W + 0.004);
});
})(J + Z * (I + 0.5), I % 2 ? 1 : -1, I + 1);
}
var _ = K - X, $ = A / 2 - _ / 2;
i.carcaca(y, z.Corpo, $, U, W / 2, _, 0.34, W);
y.caixa(z.Corpo, $, U + 0.34, (W - 0.02) / 2, _, V - 0.34, W - 0.02);
u(y, "curto", z.Frente, $, U + 0.344, W - 0.011, _ - 0.008, V - 0.348, 1, "friso", "cava", z.Metal);
y.caixa(j, L, U - 0.008, W - 0.08, K - 0.1, 0.008, 0.014);
}
}
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
