/*RA:1c1b51cdc819e1d35fc7da18879371ba:4fc00e7704bdaaaa8d8a6dbdb4b64324*/
(function (a) {
"use strict";
function b(N, O) {
if (a[N]) return a[N];
if (typeof require === "function") { try { return require("./" + O); } catch (P) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js"), d = b("FamiliasMob", "familiasmob.js");
if (!c || !d) return;
var e = d.H, f = d.MAT, g = d.P, h = d.T, i = d.def, j = e.USUAL, k = e.clamp;
var l = "Fichas de anúncio em www.madeiramadeira.com.br (Astra Capri Luxo 150×80×43 e 170×80×43; Confortare Luxo 180×90×55; Prima Maggiore 180×120×44) e Ouro Fino Cristal Duo 170×110×40 — consultadas em 19/10/2026; a altura é a externa. Conferir o modelo comprado.";
var m = "Brastemp BRE57AK 443 L: 72,5 × 184 × 70,1 cm (largura × altura × profundidade), fichas em www.buscape.com.br e www.zoom.com.br, 19/10/2026; BRE57FK 447 L: 70 × 184,5 × 75,5 cm. Conferir o manual do modelo comprado.";
var n = "Brastemp BNO11AS/BNO11AB (lava e seca 11 kg): 60 × 85 × 64 cm, www.brastemp.com.br, 19/10/2026; LG CV3011BC4A: 60 × 85 × 56 cm. Conferir o manual do modelo comprado.";
var o = "Fichas de fabricante consultadas em 20/10/2026 (docs/arquitetura/interiores/dados/catalogo-mobiliario.json): ";
var p = o + "Brastemp BRE85MK inverse 591 L, 83,6 × 186,8 × 79,1 cm — https://www.brastemp.com.br/geladeira-brastemp-frost-free-inverse-inox-bre85mk/p";
var q = o + "Brastemp B-Smart BRE66AK inverse 500 L, 70,5 × 194,3 × 74 cm — https://www.brastemp.com.br/geladeira-inteligente-b--smart-brastemp-frost-free-inverse-500-litros-cor-inox-bre66ak/p";
var r = o + "Electrolux ES40S side by side 431 L, 83,6 × 178 × 62,3 cm (sem embalagem) — https://loja.electrolux.com.br/geladeira-electrolux-frost-free-inverter-431l-autosense-bivolt-side-by-side-cor-inox-look--es40s-/p";
var s = o + "Electrolux ES5GB side by side 526 L, 91,1 × 178 × 66,6 cm — https://loja.electrolux.com.br/geladeira-electrolux-frost-free-inverter-526l-efficient-com-autosense-side-by-side-vidro-preto-es5gb/p";
var t = o + "LG GC-L257SLP1 side by side 635 L, 91,3 × 179 × 73,5 cm — https://www.lg.com/br/geladeiras/geladeiras-side-by-side/gc-l257slp1/";
var u = o + "Samsung WD11T lava e seca 11 kg, 60 × 85 × 65 cm — https://www.samsung.com/br/washers-and-dryers/washer-dryer-combo/wd5100t-front-loading-ai-control-air-wash-drum-clean-11kg-gray-wd11t504dbxfaz";
var v = o + "Samsung WW11T4040 lavadora frontal 11 kg, 60 × 85 × 55 cm — https://www.samsung.com/br/washers-and-dryers/washing-machines/ww4000t-front-loading-hygiene-steam-digital-inverter-technology-drum-clean-11kg-gray-ww11t4040cx-az";
var w = o + "Electrolux LSP11 lava e seca 11 kg, 60 × 85 × 65,9 cm (sem embalagem) — https://loja.electrolux.com.br/lava-e-seca-electrolux-11kg-branca-inverter--lsp11----cesto-dobravel-para-roupas-electrolux/p";
var x = "Voratto Frésia (espreguiçadeira de piscina, alumínio e fibra sintética): 60 × 180 × 70 cm, altura do assento 28 cm — https://www.madeiramadeira.com.br/espreguicadeira-fresia-de-piscina-em-aluminio-fibra-sintetica-e-braco-jequitiba (consultada em 20/10/2026; fonte secundária: anúncio de loja).";
var y = "Tidelli 6708 Padang: 71 × 204 × 114 cm (com encosto levantado); Tidelli 3708 Caraíva: 79 × 200,5 × 60 cm — catálogo de produtos da pesquisa (docs/arquitetura/interiores/dados/catalogo-alto-padrao.json), consultada em 20/10/2026; fonte secundária: loja.";
var z = "Relevance CJMB40 (mesa quadrada de varanda, alumínio): 67 × 67 × 75 cm; Artesane Búzios (alumínio fundido): 100 × 100 × 71 cm — anúncios em www.madeiramadeira.com.br, catálogo de produtos da pesquisa (docs/arquitetura/interiores/dados/catalogo-mobiliario.json), consultada em 20/10/2026; fonte secundária: loja.";
var A = "Begnami churrasqueiras lisas (AECweb, produto 47694): altura 2,20 m, profundidade 50 cm, boca de 51 cm, larguras 55/65/76/85 cm; coifa Largrill 100 × 60 × 70 cm (AECweb 18073); consulta de 19/10/2026. Conferir o catálogo do fabricante.";
function B(N, O, P, Q, R, S, T, U) {
var V = (U || []).slice().sort(function (Z, _) { return Z.x - _.x; }), W = -P / 2, X = T - Q / 2, Y = T + Q / 2;
V.forEach(function (Z) {
var _ = Z.x - Z.larg / 2, $ = Z.x + Z.larg / 2;
if (_ - W > 1e-4) N.caixa(O, (W + _) / 2, S, T, _ - W, R, Q);
var aa = Z.z - Z.prof / 2, ba = Z.z + Z.prof / 2;
if (aa - X > 1e-4) N.caixa(O, Z.x, S, (X + aa) / 2, Z.larg, R, aa - X);
if (Y - ba > 1e-4) N.caixa(O, Z.x, S, (ba + Y) / 2, Z.larg, R, Y - ba);
W = $;
});
if (P / 2 - W > 1e-4) N.caixa(O, (W + P / 2) / 2, S, T, P / 2 - W, R, Q);
}
function C(N, O, P, Q, R, S) {
var T = 0.20, U = 0.015, V = c.contornoRR(R, S, 0.03, 4), W = c.contornoRR(R - 0.03, S - 0.03, 0.02, 4);
N.bandeja(f.INOX, f.INOX, O, Q - T, P, V, W, T, 0.01);
[-1, 1].forEach(function (Y) {
N.caixa(f.INOX, O, Q, P + Y * (S / 2 + U / 2 - 0.015), R + 2 * U, 0.002, U + 0.015);
N.caixa(f.INOX, O + Y * (R / 2 + U / 2 - 0.015), Q, P, U + 0.015, 0.002, S);
});
var X = P - S / 2 - 0.05;
N.cil(f.CROMO, O, Q, X, 0.022, 0.03, { seg: 12 });
N.cil(f.CROMO, O, Q + 0.03, X, 0.014, 0.30, { seg: 10 });
N.torno(f.CROMO, O, Q + 0.31, X, [[0.014, 0], [0.016, 0.012], [0.014, 0.025]], { seg: 10 });
N.cilH(f.CROMO, O, Q + 0.325, X + 0.095, 0.012, 0.19, "z", { seg: 10 });
N.cil(f.CROMO, O, Q + 0.25, X + 0.19, 0.014, 0.08, { seg: 10 });
N.cil(f.CROMO, O + 0.045, Q + 0.03, X, 0.008, 0.07, { seg: 8, rotZ: -30 });
}
function D(N, O, P, Q) {
[-1, 1].forEach(function (R) {
N.cil(f.CROMO, O + R * 0.10, P, Q, 0.03, 0.008, { seg: 14 }); N.cil(f.CROMO, O + R * 0.10, P + 0.008, Q, 0.015, 0.03, { seg: 10 });
N.cil(f.CROMO, O + R * 0.10, P + 0.038, Q, 0.022, 0.028, { seg: 12 });
});
N.cil(f.CROMO, O, P, Q, 0.022, 0.008, { seg: 12 }); N.cil(f.CROMO, O, P + 0.008, Q, 0.012, 0.202, { seg: 10 });
N.cilH(f.CROMO, O, P + 0.199, Q + 0.082, 0.011, 0.164, "z", { seg: 10 }); N.cil(f.CROMO, O, P + 0.165, Q + 0.155, 0.011, 0.034, { seg: 10 });
}
function E(N, O, P, Q, R, S, T) {
N.caixaR(f.TELA, O, Q - 0.002, P, R, 0.006, S, 0.003, { k: 1 });
var U = T === 5 ? [[-0.2, -0.13, 0.085], [0.2, -0.13, 0.07], [-0.2, 0.13, 0.07], [0.2, 0.13, 0.085], [0, 0, 0.055]] : [[-0.14, -0.1, 0.085], [0.14, -0.1, 0.07], [-0.14, 0.12, 0.07], [0.14, 0.12, 0.085]];
U.forEach(function (W) {
N.torno(f.GRAFITE, O + W[0] * (R / 0.58), Q + 0.003, P + W[1] * (S / 0.5), [[W[2], 0], [W[2], 0.003], [W[2] - 0.006, 0.003], [W[2] - 0.006, 0]], { seg: 14, aberto: false });
N.torno(f.PRETO, O + W[0] * (R / 0.58), Q + 0.003, P + W[1] * (S / 0.5), [[W[2] * 0.45, 0], [W[2] * 0.45, 0.006], [0, 0.006]], { seg: 10 });
});
for (var V = 0; V < 4; V++) N.cil(f.PRETO, O - 0.18 + V * 0.12, Q - 0.002, P + S / 2 - 0.01, 0.014, 0.006, { seg: 10 });
}
function F(N, O, P, Q, R, S, T) {
T = T || 0.03;
N.caixa(O, P, Q - S / 2, R + T, 0.014, S, 0.014);
[-1, 1].forEach(function (U) { N.caixa(O, P, Q + U * (S / 2 - 0.025) - 0.005, R + T / 2, 0.01, 0.01, T); });
}
function G(N, O, P, Q, R, S, T) {
T = T || 0.03;
N.caixa(O, P, Q - 0.007, R + T, S, 0.014, 0.014);
[-1, 1].forEach(function (U) { N.caixa(O, P + U * (S / 2 - 0.025), Q - 0.005, R + T / 2, 0.01, 0.01, T); });
}
function H(N, O, P, Q, R, S) {
N.caixa(f.PRETO, O, P, Q, R, S, 0.004);
N.caixa(f.TELA, O, P + S * 0.5, Q + 0.003, R * 0.72, S * 0.3, 0.002);
for (var T = 0; T < 3; T++) N.cil(f.CROMO, O - R * 0.24 + T * R * 0.24, P + S * 0.14, Q + 0.004, 0.0055, 0.003, { seg: 8, rotX: 90 });
}
function I(N, O, P, Q, R) {
var S = P / 2;
N.cil(Q, 0, O - 0.06, 0, S, 0.06, { seg: 18 }); N.cil(R, 0, O - 0.075, 0, S * 0.82, 0.015, { seg: 12 });
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (T) { N.tronco(R, T[0] * S * 0.6, 0, T[1] * S * 0.6, 0.032, 0.032, 0.022, 0.022, O - 0.075, { rotX: T[1] * -5, rotZ: T[0] * 5 }); });
N.torno(R, 0, 0.24, 0, [[S * 0.78, 0], [S * 0.78, 0.014], [S * 0.78 - 0.014, 0.014], [S * 0.78 - 0.014, 0]], { seg: 10 });
}
function J(N, O, P, Q, R, S, T, U, V, W) {
var X = 0.10, Y = Q - R - X, Z = Math.max(1, Math.round(O / 0.6)), _ = O / Z, $ = W || (Z <= 5 ? "friso" : "liso");
N.caixa(f.PRETO, 0, 0, U + P / 2 - 0.04, O - 0.04, X, P - 0.10);
N.caixa(V || S, 0, X, U + P / 2 - 0.01, O, Y, P - 0.02);
for (var aa = 0; aa < Z; aa++) {
var ba = -O / 2 + _ * (aa + 0.5), ca = T === "gavetas" || (T === "misto" && aa % 3 === 1), da = U + P - 0.02;
if (ca) {
var ea = [0.19, 0.27, Y - 0.19 - 0.27 - 0.03], fa = X + 0.01;
ea.forEach(function (ia, ja) {
var ka = fa;
e.gaveta(N, "m" + (aa + 1) + "gaveta" + (ja + 1), (P - 0.10) * 0.7, function () { e.porta(N, S, ba, ka, da, _ - 0.008, ia, 0.019, ja === 2 ? $ : "liso"); G(N, f.INOX, ba, ka + ia - 0.04, da + 0.019, Math.min(0.30, _ * 0.5), 0.028); e.gavetaCaixa(N, f.CLARA, ba, ka, da, _ - 0.008, ia, P - 0.10); });
fa += ia + 0.008;
});
} else if (_ > 0.75) {
[-1, 1].forEach(function (ia) {
var ja = ba + ia * (_ - 0.008) / 4, ka = (_ - 0.012) / 2;
e.giro(N, "m" + (aa + 1) + "porta" + (ia < 0 ? "e" : "d"), ja + ia * ka / 2, X + Y / 2, da + 0.0095, ia, function () { e.porta(N, S, ja, X + 0.01, da, ka, Y - 0.02, 0.019, $); F(N, f.INOX, ja - ia * (ka / 2 - 0.05), X + Y - 0.14, da + 0.019, 0.16, 0.028); });
});
} else {
var ga = aa % 2 ? -1 : 1, ha = _ - 0.008;
e.giro(N, "m" + (aa + 1) + "porta", ba + ga * ha / 2, X + Y / 2, da + 0.0095, ga, function () { e.porta(N, S, ba, X + 0.01, da, ha, Y - 0.02, 0.019, $); F(N, f.INOX, ba - ga * (ha / 2 - 0.05), X + Y - 0.14, da + 0.019, 0.16, 0.028); });
}
}
}
var K = function (N) {
return [g("Comprimento", "comprimento", N, "Dimensões", "Comprimento da bancada (marcenaria sob medida, módulos de ~0,60 m). " + j), g("Profundidade", "comprimento", 0.60, "Dimensões", j), g("Altura", "comprimento", 0.90, "Dimensões", "Do piso ao topo do tampo. " + j),
g("Espessura_tampo", "comprimento", 0.03, "Dimensões"), g("Padrao", "texto", "misto", "Construção", "portas, gavetas ou misto (um gaveteiro a cada 3 módulos)"),
g("Com_cuba", "simnao", true, "Construção"), g("Com_cooktop", "simnao", false, "Construção"), g("Corpo", "material", "laca grafite", "Materiais", "Frentes dos armários"), g("Tampo", "material", "quartzo branco", "Materiais", "quartzo branco, granito preto ou marmore branco")];
};
i({
id: "ra-coz-inferior", moveis: true, categoria: "cozinha", nome: "Armário inferior de cozinha (por comprimento)", descricao: "Bancada de cozinha de marcenaria: rodapé recuado, módulos com portas e gaveteiros, tampo de pedra com cuba de inox e torneira e cooktop embutidos (opcionais). O comprimento é o parâmetro; o número de módulos sai dele.",
parametros: K(2.40), unidade: "m", quantidade: "Comprimento", quantDesc: "Armário inferior de cozinha em marcenaria",
tipos: [h("i120", "1,20 m", { Comprimento: 1.20 }), h("i180", "1,80 m com cuba", { Comprimento: 1.80 }), h("i240", "2,40 m com cuba", {}), h("i300", "3,00 m com cuba e cooktop", { Comprimento: 3.00, Com_cooktop: true }), h("i360", "3,60 m com cuba e cooktop", { Comprimento: 3.60, Com_cooktop: true })],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Profundidade, R = O.Altura, S = O.Espessura_tampo, T = [], U = 0.02;
J(N, P, Q - U, R, S, O.Corpo, O.Padrao, 0);
var V = O.Com_cooktop ? -P / 2 + Math.min(0.55, P * 0.3) : 0, W = P / 2 - Math.min(0.55, P * 0.25);
var X = O.Com_cuba && P >= 1.0, Y = O.Com_cooktop && P >= 1.8;
if (X) { var Z = Y ? -P / 2 + Math.min(0.6, P * 0.28) : -P / 2 + Math.max(0.45, P * 0.3); T.push({ x: Z, larg: 0.54, prof: 0.42, z: Q / 2 + 0.01 }); }
if (Y) T.push({ x: W, larg: 0.56, prof: 0.49, z: Q / 2 });
B(N, O.Tampo, P, Q, S, R - S, Q / 2, T);
N.caixa(O.Tampo, 0, R - S - 0.05, 0.005, P, 0.15 + 0.05, 0.01);
if (X) C(N, T[0].x, T[0].z, R, T[0].larg, T[0].prof);
if (Y) E(N, W, Q / 2, R, 0.55, 0.47, 4);
}
});
i({
id: "ra-coz-superior", moveis: true, categoria: "cozinha", nome: "Armário superior de cozinha (por comprimento)", descricao: "Armário aéreo de cozinha com portas de giro e cava, fundo e prateleira. Cota de base e altura são parâmetros (a base usual fica 0,50 a 0,60 m acima do tampo).",
parametros: [g("Comprimento", "comprimento", 2.40, "Dimensões", j), g("Profundidade", "comprimento", 0.35, "Dimensões", j), g("Altura", "comprimento", 0.70, "Dimensões"), g("Cota_base", "comprimento", 1.45, "Restrições", "Do piso à base do armário", "instancia"), g("Corpo", "material", "laca grafite", "Materiais")],
unidade: "m", quantidade: "Comprimento", quantDesc: "Armário superior de cozinha em marcenaria",
tipos: [h("s120", "1,20 m", { Comprimento: 1.20 }), h("s180", "1,80 m", { Comprimento: 1.80 }), h("s240", "2,40 m", {}), h("s300", "3,00 m", { Comprimento: 3.00 })],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Profundidade, R = O.Altura, S = O.Cota_base, T = Math.max(1, Math.round(P / 0.6)), U = P / T;
N.caixa(O.Corpo, 0, S, Q / 2 - 0.01, P, R, Q - 0.02);
for (var V = 0; V < T; V++) {
var W = -P / 2 + U * (V + 0.5);
var X = V % 2 ? -1 : 1, Y = U - 0.006;
e.giro(N, "porta" + (V + 1), W + X * Y / 2, S + R / 2, Q - 0.02 + 0.0095, X, function () { e.porta(N, O.Corpo, W, S + 0.004, Q - 0.02, Y, R - 0.008, 0.019, "friso"); F(N, f.INOX, W - X * (Y / 2 - 0.04), S + 0.14, Q - 0.001, 0.12, 0.025);
});
}
}
});
i({
id: "ra-coz-torre-quente", moveis: true, categoria: "cozinha", nome: "Torre quente (forno e micro-ondas)", descricao: "Coluna de marcenaria com gaveteiro, forno elétrico de embutir 60 cm, micro-ondas de embutir e bagageiro. Forno e micro-ondas são nichos com vidro preto e puxador.",
parametros: [g("Largura", "comprimento", 0.62, "Dimensões", "Vão de 60 cm do forno de embutir + paredes. " + j), g("Profundidade", "comprimento", 0.62, "Dimensões"), g("Altura", "comprimento", 2.40, "Dimensões"), g("Cota_forno", "comprimento", 0.80, "Construção", "Do piso à base do forno"), g("Com_micro", "simnao", true, "Construção"), g("Corpo", "material", "laca grafite", "Materiais")],
tipos: [h("tq", "Forno 60 cm + micro-ondas", {}), h("tqf", "Só forno 60 cm", { Com_micro: false })],
gerar: function (N, O) {
var P = O.Largura, Q = O.Profundidade, R = O.Altura, S = O.Cota_forno, T = 0.10, U = Q - 0.02, V;
N.caixa(f.PRETO, 0, 0, Q / 2 - 0.04, P - 0.04, T, Q - 0.10); N.caixa(O.Corpo, 0, T, Q / 2 - 0.01, P, R - T, Q - 0.02);
var W = S - T - 0.012, X = (Q - 0.10);
e.gaveta(N, "gaveta1", X * 0.7, function () { e.porta(N, O.Corpo, 0, T + 0.006, U, P - 0.012, W * 0.45, 0.019, "liso"); G(N, f.INOX, 0, T + 0.006 + W * 0.45 - 0.04, U + 0.019, 0.30, 0.028); e.gavetaCaixa(N, f.CLARA, 0, T + 0.006, U, P - 0.012, W * 0.45, X); });
e.gaveta(N, "gaveta2", X * 0.7, function () { e.porta(N, O.Corpo, 0, T + 0.006 + W * 0.45 + 0.008, U, P - 0.012, W * 0.55 - 0.014, 0.019, "liso"); G(N, f.INOX, 0, T + 0.006 + W - 0.052, U + 0.019, 0.30, 0.028); e.gavetaCaixa(N, f.CLARA, 0, T + 0.006 + W * 0.45 + 0.008, U, P - 0.012, W * 0.55 - 0.014, X); });
N.caixaR(f.INOX, 0, S, U - 0.02, 0.595, 0.595, 0.04, 0.008, { k: 1 });
N.caixa(f.PRETO, 0, S + 0.495, U + 0.0005, 0.56, 0.088, 0.004); N.caixa(f.TELA, 0, S + 0.535, U + 0.006, 0.16, 0.034, 0.002);
for (V = 0; V < 4; V++) N.cil(f.CROMO, -0.2 + V * 0.133 + (V > 1 ? 0.0 : 0), S + 0.512, U + 0.006, 0.014, 0.012, { seg: 12, rotX: 90 });
N.caixa(f.TELA, 0, S + 0.06, U + 0.0005, 0.55, 0.42, 0.004); N.caixa(f.GRAFITE, 0, S + 0.06, U + 0.004, 0.5, 0.36, 0.002);
G(N, f.INOX, 0, S + 0.455, U + 0.0005, 0.45, 0.034);
for (V = 0; V < 5; V++) N.caixa(f.PRETO, 0, S + 0.012 + V * 0.009, U + 0.0005, 0.4, 0.003, 0.003);
var Y = S + 0.595 + 0.012;
if (O.Com_micro) {
N.caixaR(f.INOX, 0, Y, U - 0.02, 0.595, 0.38, 0.04, 0.008, { k: 1 });
N.caixa(f.TELA, -0.075, Y + 0.035, U + 0.0005, 0.4, 0.31, 0.004); N.caixa(f.GRAFITE, -0.075, Y + 0.035, U + 0.004, 0.36, 0.27, 0.002);
N.caixa(f.PRETO, 0.2, Y + 0.035, U + 0.0005, 0.14, 0.31, 0.004); N.caixa(f.TELA, 0.2, Y + 0.27, U + 0.006, 0.1, 0.04, 0.002);
for (V = 0; V < 3; V++) N.caixa(f.CROMO, 0.2, Y + 0.2 - V * 0.055, U + 0.006, 0.08, 0.03, 0.003);
F(N, f.INOX, 0.115, Y + 0.19, U + 0.0005, 0.22, 0.03);
Y += 0.38 + 0.012;
}
var Z = R - Y - 0.01;
if (Z > 0.2) { e.giro(N, "bagageiro", -(P - 0.012) / 2, Y + Z / 2, U + 0.0095, -1, function () { e.porta(N, O.Corpo, 0, Y, U, P - 0.012, Z, 0.019, "friso"); F(N, f.INOX, (P - 0.012) / 2 - 0.05, Y + 0.16, U + 0.019, 0.16, 0.028); }); }
}
});
i({
id: "ra-coz-nicho-geladeira", moveis: true, categoria: "cozinha", nome: "Nicho de geladeira com bagageiro", descricao: "Nicho de marcenaria para geladeira: painéis laterais, travessa e bagageiro com portas. A geladeira é uma família à parte (a abertura livre já considera folga de ventilação).",
parametros: [g("Vao_largura", "comprimento", 0.78, "Dimensões", "Largura livre do nicho: geladeira de ~0,72 m + 3 cm de folga por lado. " + j), g("Vao_altura", "comprimento", 1.90, "Dimensões", "Altura livre"), g("Altura", "comprimento", 2.40, "Dimensões", "Altura total"), g("Profundidade", "comprimento", 0.75, "Dimensões"), g("Esp", "comprimento", 0.03, "Dimensões", "Espessura dos painéis laterais"), g("Corpo", "material", "laca grafite", "Materiais")],
tipos: [h("n78", "Vão 0,78 (geladeira inverse)", {}), h("n94", "Vão 0,94 (side by side)", { Vao_largura: 0.94 }), h("n72", "Vão 0,72 (geladeira compacta)", { Vao_largura: 0.72 })],
gerar: function (N, O) {
var P = O.Vao_largura, Q = O.Altura, R = O.Vao_altura, S = O.Profundidade, T = O.Esp, U = O.Corpo;
[-1, 1].forEach(function (aa) { N.caixa(U, aa * (P / 2 + T / 2), 0, S / 2, T, Q, S); });
N.caixa(U, 0, R, S / 2, P, Q - R, S - 0.03); N.caixa(U, 0, 0, 0.005, P, R, 0.01);
var V = 2, W = (P + 2 * T) / V, X = Q - R - 0.02;
for (var Y = 0; Y < V; Y++) {
var Z = -(P + 2 * T) / 2 + W * (Y + 0.5), _ = W - 0.006, $ = Y ? 1 : -1;
e.giro(N, "bagageiro" + (Y + 1), Z + $ * _ / 2, R + 0.01 + X / 2, S - 0.015 + 0.0095, $, function () { e.porta(N, U, Z, R + 0.01, S - 0.015, _, X, 0.019, "friso"); F(N, f.INOX, Z - $ * (_ / 2 - 0.04), R + 0.15, S + 0.004, 0.12, 0.025);
});
}
}
});
i({
id: "ra-coz-ilha", moveis: true, centro: true, categoria: "cozinha", nome: "Ilha de cozinha com cuba, cooktop e banquetas", descricao: "Ilha de marcenaria com tampo de pedra, balanço para banquetas, painéis laterais, cuba de inox e cooktop embutidos (opcionais) e as banquetas na borda do balanço. A face de trabalho fica em −Z; o balanço, em +Z.",
parametros: [g("Comprimento", "comprimento", 2.40, "Dimensões", j), g("Profundidade", "comprimento", 1.10, "Dimensões", "Corpo + balanço. " + j), g("Balanco", "comprimento", 0.35, "Dimensões", "Balanço do tampo para as banquetas (apoio mínimo de ~0,30 m para os joelhos)"), g("Altura", "comprimento", 0.90, "Dimensões"), g("Espessura_tampo", "comprimento", 0.04, "Dimensões"),
g("Com_cuba", "simnao", true, "Construção"), g("Com_cooktop", "simnao", true, "Construção"), g("Banquetas", "inteiro", 3, "Construção"), g("Altura_banqueta", "comprimento", 0.65, "Dimensões"),
g("Corpo", "material", "madeira freijo", "Materiais"), g("Tampo", "material", "quartzo branco", "Materiais"), g("Tecido", "material", "couro caramelo", "Materiais", "Assento das banquetas")],
tipos: [h("i200", "2,00 m, 2 banquetas", { Comprimento: 2.00, Banquetas: 2 }), h("i240", "2,40 m, 3 banquetas", {}), h("i300", "3,00 m, 4 banquetas", { Comprimento: 3.00, Banquetas: 4 }), h("i240n", "2,40 m, sem cooktop", { Com_cooktop: false })],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Profundidade, R = O.Balanco, S = O.Altura, T = O.Espessura_tampo, U = Q - R, V = -Q / 2, W = [];
var X = V + U / 2 + 0.0;
J(N, P - 0.06, U - 0.02, S, T, O.Corpo, "misto", V + 0.01, f.GRAFITE, "liso");
[-1, 1].forEach(function (ca) { N.caixa(O.Corpo, ca * (P / 2 - 0.015), 0.1, V + Q / 2, 0.03, S - T - 0.1, Q); });
N.caixa(O.Corpo, 0, 0.1, V + U, P - 0.06, S - T - 0.1, 0.02);
var Y = O.Com_cooktop && P >= 1.8, Z = O.Com_cuba && P >= 1.4;
if (Z) W.push({ x: Y ? -P / 4 : -P / 6, larg: 0.54, prof: 0.42, z: V + U / 2 });
if (Y) W.push({ x: P / 4, larg: 0.56, prof: 0.49, z: V + U / 2 });
B(N, O.Tampo, P, Q, T, S - T, V + Q / 2, W);
if (Z) C(N, W[0].x, W[0].z, S, W[0].larg, W[0].prof);
if (Y) E(N, P / 4, V + U / 2, S, 0.55, 0.47, 4);
var _ = Math.round(O.Banquetas), $ = 0.62;
for (var aa = 0; aa < _; aa++) { var ba = (aa - (_ - 1) / 2) * $; N.grupo(ba, 0, Q / 2 + 0.12, 0, function (ca) { I(ca, O.Altura_banqueta, 0.36, O.Tecido, f.PRETO); }); }
}
});
i({
id: "ra-coz-geladeira", moveis: true, categoria: "cozinha", nome: "Geladeira", descricao: "Geladeira de cozinha com portas, puxadores e rodapé: freezer embaixo (duplex invertida), duas portas lado a lado (side by side) ou french door. Os tipos 'inverse' trazem medidas de ficha de catálogo (ver fonte).",
parametros: [g("Largura", "comprimento", 0.725, "Dimensões", "Medida de ficha de catálogo (ver fonte do tipo)"), g("Altura", "comprimento", 1.84, "Dimensões"), g("Profundidade", "comprimento", 0.701, "Dimensões", "Sem a folga de ventilação (~5 cm atrás e 3 cm nas laterais)"),
g("Modelo", "texto", "inverse", "Construção", "inverse, duplex, sidebyside ou frenchdoor"), g("Acabamento", "material", "inox", "Materiais")],
tipos: [h("inv", "Frost free inverse 443 L (BRE57AK) — 72,5 × 184 × 70,1", {}, m), h("inv2", "Frost free inverse 447 L (BRE57FK) — 70 × 184,5 × 75,5", { Largura: 0.70, Altura: 1.845, Profundidade: 0.755 }, m),
h("inv591", "Frost free inverse 591 L — 83,6 × 186,8 × 79,1", { Largura: 0.836, Altura: 1.868, Profundidade: 0.791 }, p), h("inv500", "Frost free inverse 500 L — 70,5 × 194,3 × 74", { Largura: 0.705, Altura: 1.943, Profundidade: 0.74 }, q),
h("sbs431", "Side by side 431 L — 83,6 × 178 × 62,3", { Modelo: "sidebyside", Largura: 0.836, Altura: 1.78, Profundidade: 0.623 }, r), h("sbs526", "Side by side 526 L — 91,1 × 178 × 66,6", { Modelo: "sidebyside", Largura: 0.911, Altura: 1.78, Profundidade: 0.666 }, s), h("sbs635", "Side by side 635 L — 91,3 × 179 × 73,5", { Modelo: "sidebyside", Largura: 0.913, Altura: 1.79, Profundidade: 0.735 }, t),
h("sbs", "Side by side ~0,91 × 1,79 × 0,74 (medida usual; não verificada em ficha)", { Modelo: "sidebyside", Largura: 0.91, Altura: 1.79, Profundidade: 0.74 }), h("frn", "French door ~0,91 × 1,79 × 0,74 (medida usual; não verificada em ficha)", { Modelo: "frenchdoor", Largura: 0.91, Altura: 1.79, Profundidade: 0.74 }), h("dup", "Duplex ~0,70 × 1,75 × 0,70 (medida usual; não verificada em ficha)", { Modelo: "duplex", Largura: 0.70, Altura: 1.75, Profundidade: 0.70 })],
gerar: function (N, O) {
var P = O.Largura, Q = O.Altura, R = O.Profundidade, S = String(O.Modelo).toLowerCase(), T = O.Acabamento, U = 0.04, V = R - 0.03, W;
N.caixa(f.PRETO, 0, 0, R / 2 - 0.02, P - 0.08, U, R - 0.12);
for (W = 0; W < 3; W++) N.caixa(f.PRETO, 0, 0.008 + W * 0.01, R - 0.058, P * 0.6, 0.005, 0.006);
N.caixaR(f.GRAFITE, 0, U, R / 2 - 0.01, P, Q - U, R - 0.02, 0.014);
N.caixa(f.PRETO, 0, Q - 0.03, R - 0.045, P - 0.04, 0.004, 0.03);
if (S === "sidebyside" || S === "frenchdoor") {
var X = S === "sidebyside", Y = X ? P * 0.45 : P * 0.5, Z = X ? Q - U - 0.02 : (Q - U) * 0.66, _ = X ? U + 0.01 : Q - Z - 0.01;
[-1, 1].forEach(function (fa) {
var ga = X ? (fa < 0 ? Y : P - Y - 0.012) : Y - 0.008, ha = X ? (fa < 0 ? -P / 2 + Y / 2 + 0.005 : P / 2 - (P - Y - 0.012) / 2 - 0.005) : fa * (Y / 2 + 0.004);
e.giro(N, "porta" + (fa < 0 ? "e" : "d"), ha + fa * ga / 2, _ + Z / 2, V + 0.015, fa, function () {
N.caixaR(T, ha, _, V, ga, Z, 0.03, 0.01);
F(N, f.INOX, ha - fa * (ga / 2 - 0.04), _ + Z * (X ? 0.5 : 0.35), V + 0.03, Z * (X ? 0.42 : 0.3), 0.03);
if (X && fa < 0) { N.caixa(f.PRETO, ha, _ + Z * 0.55, V + 0.0305, ga * 0.62, Z * 0.2, 0.004); N.caixa(f.TELA, ha, _ + Z * 0.62, V + 0.0335, ga * 0.46, Z * 0.035, 0.002); N.caixa(f.CROMO, ha, _ + Z * 0.57, V + 0.0335, ga * 0.2, Z * 0.03, 0.004); }
}, 110);
});
N.caixa(f.PRETO, 0, _, V + 0.0005, 0.008, Z, 0.02);
if (!X) { e.gaveta(N, "freezer", (R - 0.12) * 0.6, function () { var fa = Q - U - Z - 0.03; N.caixaR(T, 0, U + 0.01, V, P - 0.012, fa, 0.03, 0.01); G(N, f.INOX, 0, U + 0.01 + fa * 0.8, V + 0.03, P * 0.55, 0.03); e.gavetaCaixa(N, f.LACA, 0, U + 0.01, V, P - 0.012, fa, R - 0.12); }); }
} else {
var $ = S === "inverse", aa = (Q - U) * ($ ? 0.30 : 0.28), ba = Q - U - aa - 0.03;
var ca = $ ? U + 0.01 + aa + 0.008 : U + 0.01, da = $ ? U + 0.01 : U + 0.01 + ba + 0.008;
e.giro(N, "porta", P / 2 - 0.006, ca + ba / 2, V + 0.015, 1, function () {
N.caixaR(T, 0, ca, V, P - 0.012, ba, 0.03, 0.01);
F(N, f.INOX, -P / 2 + 0.055, ca + ba * 0.62, V + 0.03, ba * 0.5, 0.03);
H(N, P / 2 - 0.1, ca + ba - 0.075, V + 0.0305, 0.11, 0.05);
}, 110);
N.caixa(f.PRETO, 0, da + aa - 0.004, V + 0.0005, P - 0.01, 0.008, 0.02);
var ea = function () { N.caixaR(T, 0, da, V, P - 0.012, aa - 0.008, 0.03, 0.01); G(N, f.INOX, 0, da + aa - 0.065, V + 0.03, P * 0.7, 0.028); };
if ($) e.gaveta(N, "freezer", (R - 0.12) * 0.6, function () { ea(); e.gavetaCaixa(N, f.LACA, 0, da, V, P - 0.012, aa - 0.008, R - 0.12); });
else e.giro(N, "freezer", P / 2 - 0.006, da + aa / 2, V + 0.015, 1, ea, 110);
}
}
});
i({
id: "ra-coz-lavadora", moveis: true, categoria: "cozinha", nome: "Máquina de lavar roupas", descricao: "Lavadora frontal (porta circular com vidro e painel) ou de carga superior (tampa e painel de comandos). Os tipos frontais trazem medidas de ficha de catálogo.",
parametros: [g("Modelo", "texto", "frontal", "Construção", "frontal ou superior"), g("Largura", "comprimento", 0.60, "Dimensões"), g("Altura", "comprimento", 0.85, "Dimensões"), g("Profundidade", "comprimento", 0.64, "Dimensões"), g("Corpo", "material", "laca branca", "Materiais")],
tipos: [h("f11", "Lava e seca frontal 11 kg — 60 × 85 × 64", {}, n), h("f11lg", "Lava e seca frontal 11 kg — 60 × 85 × 56", { Profundidade: 0.56 }, n), h("f11sam", "Lava e seca frontal 11 kg — 60 × 85 × 65", { Profundidade: 0.65 }, u), h("f11so", "Lavadora frontal 11 kg — 60 × 85 × 55", { Profundidade: 0.55 }, v), h("f11elx", "Lava e seca frontal 11 kg — 60 × 85 × 65,9", { Profundidade: 0.659 }, w),
h("sup", "Carga superior 13 kg (~0,66 × 1,06 × 0,69; medida usual, não verificada em ficha)", { Modelo: "superior", Largura: 0.66, Altura: 1.06, Profundidade: 0.69 })],
gerar: function (N, O) {
var P = O.Largura, Q = O.Altura, R = O.Profundidade, S = String(O.Modelo).toLowerCase() !== "superior";
N.caixaR(O.Corpo, 0, 0.015, R / 2, P, Q - 0.015, R, 0.012);
[-1, 1].forEach(function (W) { N.cil(f.PRETO, W * (P / 2 - 0.04), 0, R - 0.05, 0.025, 0.015, { seg: 8 }); N.cil(f.PRETO, W * (P / 2 - 0.04), 0, 0.05, 0.025, 0.015, { seg: 8 }); });
if (S) {
var T = Q * 0.43, U = Math.min(0.24, P * 0.4);
N.torno(f.BORRACHA, 0, T, R + 0.001, [[U + 0.045, 0], [U + 0.045, 0.01], [U + 0.012, 0.016], [U + 0.012, 0]], { seg: 32, rotX: 90 });
e.giro(N, "porta", -(U + 0.035), T, R, -1, function () {
N.torno(f.CROMO, 0, T, R + 0.01, [[U + 0.035, -0.012], [U + 0.035, 0.0], [U + 0.012, 0.03], [U, 0.03]], { seg: 32, rotX: 90 });
N.torno(f.FUME, 0, T, R + 0.015, [[U, 0.0], [U * 0.93, 0.03], [U * 0.7, 0.045], [0, 0.05]], { seg: 32, rotX: 90 });
}, 110);
N.caixa(f.GRAFITE, 0, Q - 0.125, R + 0.001, P - 0.04, 0.10, 0.004);
N.caixa(f.INOX, -P / 2 + 0.12, Q - 0.125, R + 0.004, 0.15, 0.07, 0.004); N.caixa(f.PRETO, -P / 2 + 0.12, Q - 0.145, R + 0.0065, 0.07, 0.008, 0.002);
N.caixa(f.TELA, 0.02, Q - 0.1, R + 0.004, 0.12, 0.04, 0.002);
for (var V = 0; V < 3; V++) N.cil(f.CROMO, -0.01 + V * 0.04, Q - 0.15, R + 0.0035, 0.009, 0.004, { seg: 10, rotX: 90 });
N.cil(f.CROMO, P / 2 - 0.085, Q - 0.125, R + 0.003, 0.027, 0.016, { seg: 20, rotX: 90 }); N.caixa(f.PRETO, P / 2 - 0.085, Q - 0.1, R + 0.0195, 0.004, 0.018, 0.001);
N.caixa(f.PRETO, 0, 0.03, R + 0.001, P * 0.55, 0.03, 0.003);
} else {
N.caixaR(f.GRAFITE, 0, Q - 0.02, R / 2, P - 0.02, 0.02, R - 0.02, 0.008, { k: 1 });
N.parte("tampa", { tipo: "basculante", eixo: [0, Q + 0.006, R * 0.45 - R * 0.275], angulo: 100, sentido: -1 }, function () { N.caixaR(f.FUME, 0, Q, R * 0.45, P * 0.62, 0.012, R * 0.55, 0.01, { k: 1 }); N.caixaR(f.GRAFITE, 0, Q, R * 0.45 - R * 0.275 + 0.01, P * 0.62 + 0.04, 0.016, 0.03, 0.006, { k: 1 }); });
N.caixaR(f.GRAFITE, 0, Q - 0.06, 0.04, P - 0.02, 0.14, 0.08, 0.012, { k: 1 }); N.caixa(f.TELA, 0, Q - 0.03, 0.082, P * 0.6, 0.05, 0.003);
H(N, P / 2 - 0.14, Q - 0.1, 0.0825, 0.16, 0.06);
N.cil(f.CROMO, -P / 2 + 0.09, Q - 0.075, 0.082, 0.03, 0.016, { seg: 20, rotX: 90 });
}
}
});
i({
id: "ra-banho-bancada", moveis: true, categoria: "banho", nome: "Bancada de banheiro com cuba de apoio, gabinete e espelho", descricao: "Gabinete suspenso com gavetas e portas, tampo de pedra, cuba de apoio oval, torneira alta de mesa e espelho com moldura de luz embutida. Comprimento é o parâmetro.",
parametros: [g("Comprimento", "comprimento", 1.20, "Dimensões", j), g("Profundidade", "comprimento", 0.50, "Dimensões", j), g("Altura_tampo", "comprimento", 0.85, "Dimensões", "Do piso ao topo do tampo"), g("Altura_pe", "comprimento", 0.25, "Dimensões", "Vão do gabinete suspenso"), g("Espessura_tampo", "comprimento", 0.03, "Dimensões"),
g("Cubas", "inteiro", 1, "Construção", "1 ou 2 cubas de apoio"), g("Com_espelho", "simnao", true, "Construção"), g("Altura_espelho", "comprimento", 0.90, "Dimensões"), g("Base_espelho", "comprimento", 1.20, "Restrições", "Do piso à base do espelho", "instancia"),
g("Corpo", "material", "madeira nogueira", "Materiais"), g("Tampo", "material", "marmore branco", "Materiais"), g("Cuba", "material", "louça branca", "Materiais")],
tipos: [h("b80", "0,80 m, 1 cuba", { Comprimento: 0.80 }), h("b120", "1,20 m, 1 cuba", {}), h("b160", "1,60 m, 2 cubas", { Comprimento: 1.60, Cubas: 2 }), h("b200", "2,00 m, 2 cubas", { Comprimento: 2.00, Cubas: 2 })],
unidade: "m", quantidade: "Comprimento", quantDesc: "Bancada de banheiro com gabinete",
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Profundidade, R = O.Altura_tampo, S = O.Altura_pe, T = O.Espessura_tampo, U = Math.max(1, Math.round(O.Cubas)), V = R - T - S;
N.caixa(f.PRETO, 0, S - 0.008, Q / 2 - 0.02, P - 0.04, 0.008, Q - 0.08);
N.caixa(O.Corpo, 0, S, Q / 2 - 0.01, P - 0.01, V, Q - 0.02);
var W = Math.max(2, Math.round(P / 0.45)), X = (P - 0.01) / W;
for (var Y = 0; Y < W; Y++) {
var Z = -(P - 0.01) / 2 + X * (Y + 0.5);
if (Y % 2 === 0 && W > 2) {
[0, 1].forEach(function (fa) {
var ga = (V - 0.02) / 2 - 0.004, ha = S + 0.008 + fa * (ga + 0.008);
e.gaveta(N, "m" + (Y + 1) + "gaveta" + (fa + 1), (Q - 0.10) * 0.7, function () { e.porta(N, O.Corpo, Z, ha, Q - 0.02, X - 0.008, ga, 0.019, "liso"); G(N, f.INOX, Z, ha + ga - 0.045, Q - 0.001, Math.min(0.2, X * 0.5), 0.022); e.gavetaCaixa(N, f.CLARA, Z, ha, Q - 0.02, X - 0.008, ga, Q - 0.10); });
});
} else {
var _ = W > 2 ? (Math.floor(Y / 2) % 2 ? -1 : 1) : (Y === 0 ? -1 : 1), $ = X - 0.008;
e.giro(N, "m" + (Y + 1) + "porta", Z + _ * $ / 2, S + V / 2, Q - 0.02 + 0.0095, _, function () { e.porta(N, O.Corpo, Z, S + 0.008, Q - 0.02, $, V - 0.016, 0.019, "friso"); F(N, f.INOX, Z - _ * ($ / 2 - 0.04), S + V - 0.14, Q - 0.001, 0.12, 0.022); });
}
}
N.caixaR(O.Tampo, 0, R - T, Q / 2, P, T, Q, 0.004, { k: 1 }); N.caixa(O.Tampo, 0, R, 0.01, P, 0.1, 0.02);
for (var aa = 0; aa < U; aa++) {
var ba = U === 1 ? 0 : (aa - 0.5) * (P / 2);
N.torno(O.Cuba, ba, R, Q * 0.55, [[0.10, 0], [0.18, 0.025], [0.205, 0.08], [0.2, 0.12], [0.185, 0.12], [0.18, 0.09], [0.1, 0.03]], { seg: 28, ex: 1.15, ez: 0.95 });
if (O.Agua_quente && !O.Torneira_de_parede) D(N, ba, R, 0.055);
else { N.cil(f.CROMO, ba, R, 0.14, 0.02, 0.03, { seg: 10 }); N.cil(f.CROMO, ba, R + 0.03, 0.14, 0.012, 0.22, { seg: 10 }); N.cilH(f.CROMO, ba, R + 0.245, 0.14 + 0.07, 0.011, 0.14, "z", { seg: 10 }); }
}
if (O.Com_espelho) {
var ca = O.Altura_espelho, da = O.Base_espelho, ea = P - 0.1;
N.caixa(f.ESPELHO, 0, da, 0.03, ea, ca, 0.008); N.caixa(f.ACRILICO, 0, da - 0.012, 0.04, ea, 0.012, 0.03); N.caixa(f.PRETO, 0, da + ca, 0.03, ea + 0.03, 0.012, 0.02);
N.caixa(f.PRETO, -ea / 2 - 0.015, da - 0.012, 0.03, 0.015, ca + 0.024, 0.02); N.caixa(f.PRETO, ea / 2 + 0.015, da - 0.012, 0.03, 0.015, ca + 0.024, 0.02);
}
}
});
var L = i({
id: "ra-banho-hidromassagem", centro: true, categoria: "banho", nome: "Banheira de hidromassagem", descricao: "Banheira de acrílico retangular com aro, cuba rebaixada, jatos aparentes (principais e minijatos), ralo, ladrão e misturador de deck. Medidas dos tipos são de fichas de catálogo (ver fonte); o aro da cuba e a profundidade interna não são cotas de ficha (padrão da RA, a conferir). Os pontos de água e esgoto (hidráulica) entram na fase do hidrossanitário.",
parametros: [g("Comprimento", "comprimento", 1.70, "Dimensões", "Comprimento externo (ficha de catálogo, ver fonte do tipo)"), g("Largura", "comprimento", 0.80, "Dimensões", "Largura externa"), g("Altura", "comprimento", 0.43, "Dimensões", "Altura externa, do piso à borda"), g("Aro", "comprimento", 0.08, "Dimensões", "Largura da borda — padrão RA, a conferir no modelo"), g("Profundidade_cuba", "comprimento", 0.33, "Dimensões", "Da borda ao fundo interno — padrão RA, a conferir no modelo"),
g("Jatos", "inteiro", 1, "Hidromassagem", "Jatos principais"), g("Minijatos", "inteiro", 2, "Hidromassagem"), g("Com_misturador", "simnao", true, "Construção"), g("Material", "material", "acrilico branco", "Materiais")],
tipos: [h("c150", "Retangular 1,50 × 0,80 × 0,43 — 1 jato + 2 minijatos (Capri Luxo)", { Comprimento: 1.50 }, l), h("c170", "Retangular 1,70 × 0,80 × 0,43 — 1 jato + 2 minijatos (Capri Luxo)", {}, l),
h("c180", "Retangular 1,80 × 0,90 × 0,55 — 3 jatos (Confortare Luxo)", { Comprimento: 1.80, Largura: 0.90, Altura: 0.55, Jatos: 3, Minijatos: 0, Profundidade_cuba: 0.43 }, l),
h("c180d", "Retangular 1,80 × 1,20 × 0,44 — 6 jatos (Prima Maggiore)", { Comprimento: 1.80, Largura: 1.20, Altura: 0.44, Jatos: 6, Minijatos: 0, Profundidade_cuba: 0.34 }, l),
h("c170d", "Retangular 1,70 × 1,10 × 0,40 — 6 jatos (Cristal Duo)", { Comprimento: 1.70, Largura: 1.10, Altura: 0.40, Jatos: 6, Minijatos: 0, Profundidade_cuba: 0.31 }, l)],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Largura, R = O.Altura, S = O.Aro, T = O.Profundidade_cuba, U = R - T, V = O.Material;
var W = c.contornoRR(P, Q, 0.14, 5), X = c.contornoRR(P - 2 * S, Q - 2 * S, 0.18, 5);
N.bandeja(V, V, 0, 0, 0, W, X, R, Math.max(0.03, U));
var Y = Math.round(O.Jatos), Z = Math.round(O.Minijatos), _ = Math.max(U + 0.14, R - 0.2), $ = Q / 2 - S - 0.002, aa = P / 2 - S - 0.002;
function ba(ja, ka, la, ma, na) { N.torno(f.CROMO, ja, ka, la, [[na, 0], [na, 0.006], [na * 0.55, 0.008], [na * 0.3, 0.003], [0, 0.003]], { seg: 18, rotX: ma[0], rotZ: ma[1], rotY: ma[2] || 0 }); }
for (var ca = 0; ca < Y; ca++) { var da = Y === 1 ? -P * 0.12 : -P / 2 + S + 0.35 + (P - 2 * S - 0.7) * ca / (Y - 1); ba(da, _, -$, [90, 0], 0.04); if (Y > 3 || Q > 1.0) ba(da, _, $, [-90, 0], 0.04); }
for (var ea = 0; ea < Z; ea++) ba(-aa, _ + 0.02, (ea - (Z - 1) / 2) * 0.16, [0, 90], 0.025);
N.torno(f.CROMO, aa - 0.12, Math.max(0.03, U), 0, [[0.035, 0], [0.04, 0.004], [0.035, 0.008]], { seg: 20 });
N.torno(f.CROMO, -aa + 0.05, R - 0.12, -$, [[0.03, 0], [0.034, 0.004], [0.03, 0.008]], { seg: 16, rotX: 90 });
var fa = 25, ga = (R - 0.035 - Math.max(0.03, U)) / Math.cos(fa * Math.PI / 180);
N.caixaR(V, -P / 2 + S + 0.30, Math.max(0.03, U), 0, 0.07, ga, Q - 2 * S - 0.10, 0.02, { rotZ: fa });
N.caixaR(f.LACA, -P / 2 + S + 0.17, R - 0.14, 0, 0.09, 0.10, 0.34, 0.03, { rotZ: fa });
[-1, 1].forEach(function (ja) { N.caixa(f.CROMO, 0, R + 0.004, ja * (Q / 2 - S / 2 - 0.0), 0.34, 0.012, 0.012); N.caixa(f.CROMO, -0.17, R, ja * (Q / 2 - S / 2), 0.014, 0.012, 0.03); N.caixa(f.CROMO, 0.17, R, ja * (Q / 2 - S / 2), 0.014, 0.012, 0.03); });
for (var ha = 0; ha < 3; ha++) N.cil(f.CROMO, P / 2 - S / 2 - 0.01 - 0.08 - ha * 0.05, R, Q / 2 - S / 2, 0.014, 0.008, { seg: 10 });
if (O.Com_misturador) {
var ia = P / 2 - S / 2 - 0.01;
N.cil(f.CROMO, ia, R, -Q / 2 + S / 2 + 0.02, 0.025, 0.04, { seg: 12 }); N.cil(f.CROMO, ia, R + 0.04, -Q / 2 + S / 2 + 0.02, 0.013, 0.2, { seg: 10 });
N.cilH(f.CROMO, ia - 0.07, R + 0.225, -Q / 2 + S / 2 + 0.02, 0.011, 0.16, "x", { seg: 10 });
N.cil(f.CROMO, ia + 0.045, R + 0.04, -Q / 2 + S / 2 + 0.02, 0.01, 0.06, { seg: 8 });
}
}
});
L.conectores = [
{ id: "af", nome: "Água fria (misturador de borda)", sistema: "agua_fria", dn: 20, x: "Comprimento/2 - Aro/2 - 0.01", y: "0.30", z: "-Largura/2 + Aro/2 + 0.02", papel: "entrada", porta: "af", dir: { x: 0, y: -1, z: 0 }, origemPos: "catalogo", aConferir: "altura BH da Tigre (30 cm) e posição do misturador de borda: conferir com o manual da banheira" },
{ id: "aq", nome: "Água quente (misturador de borda)", sistema: "agua_quente", dn: 20, x: "Comprimento/2 - Aro/2 - 0.21", y: "0.30", z: "-Largura/2 + Aro/2 + 0.02", papel: "entrada", porta: "aq", dir: { x: 0, y: -1, z: 0 }, origemPos: "catalogo", aConferir: "afastamento de 20 cm entre fria e quente (misturador de mesa, Deca p.116): conferir com o manual da banheira" },
{ id: "esgoto", nome: "Esgoto (válvula e ladrão, sifão)", sistema: "esgoto", dn: 40, x: "Comprimento/2 - Aro - 0.122", y: "0.05", z: "0", papel: "saida", dir: { x: 0, y: -1, z: 0 }, origemPos: "catalogo", aConferir: "saída do sifão sob a cuba (DN 40): conferir com o manual da banheira" },
{ id: "el", nome: "Eletroduto (bomba dos jatos)", sistema: "eletrica", dn: 25, x: "-Comprimento/2 + Aro + 0.10", y: "0.15", z: "0", papel: "entrada", dir: { x: 0, y: -1, z: 0 }, origemPos: "catalogo", aConferir: "ponto de força dedicado da bomba: conferir potência e tensão na ficha do fabricante e o circuito no projeto elétrico (o eletroduto sobe pelo piso até a caixa da bomba)" }
];
i({
id: "ra-banho-box", moveis: true, categoria: "banho", nome: "Box de vidro (frontal ou de canto)", descricao: "Box de vidro temperado com perfis metálicos, porta de correr ou de abrir e puxador. 'frontal' fecha o vão entre duas paredes; 'canto' faz o L em volta do ralo. A peça é encostada: o fundo do box é a parede em Z = 0 e, no canto, a parede lateral em X = −Largura/2.",
parametros: [g("Modelo", "texto", "frontal", "Construção", "frontal ou canto", "instancia"), g("Largura", "comprimento", 1.00, "Dimensões", "Frontal: vão entre paredes. Canto: lado do box. " + j), g("Profundidade", "comprimento", 0.90, "Dimensões", "Distância da parede de fundo ao vidro da frente (largura do chuveiro)"), g("Altura", "comprimento", 1.90, "Dimensões", j),
g("Porta", "texto", "correr", "Construção", "correr ou abrir"), g("Esp_vidro", "comprimento", 0.008, "Dimensões", "Vidro temperado de 8 mm — usual"), g("Vidro", "material", "vidro", "Materiais", "vidro (incolor) ou vidro fume"), g("Perfil", "material", "metal preto", "Materiais")],
servicos: [{ id: "vidro_frente", descricao: "Vidro temperado da frente do box (largura × altura)", unidade: "m2", quantidade: "Largura * Altura", codigo: "" },
{ id: "vidro_lateral", descricao: "Vidro temperado da lateral do box de canto (profundidade × altura)", unidade: "m2", quantidade: "Profundidade * Altura", codigo: "" }],
tipos: [h("f100", "Frontal 1,00 m, correr", {}), h("f120", "Frontal 1,20 m, correr", { Largura: 1.20 }), h("f80a", "Frontal 0,80 m, abrir", { Largura: 0.80, Porta: "abrir" }), h("c90", "De canto 0,90 × 0,90, correr", { Modelo: "canto", Largura: 0.90, Profundidade: 0.90 }), h("c120", "De canto 1,20 × 0,90, abrir", { Modelo: "canto", Largura: 1.20, Profundidade: 0.90, Porta: "abrir" })],
gerar: function (N, O) {
var P = O.Largura, Q = O.Profundidade, R = O.Altura, S = O.Esp_vidro, T = String(O.Modelo).toLowerCase() === "canto", U = String(O.Porta).toLowerCase() === "correr", V = O.Perfil, W = Q, X = 0.012, Y = 0.022;
function Z(ea, fa, ga, ha, ia, ja) {
if (ja === "x") N.caixa(O.Vidro, ea, ia, fa, ga, ha, S); else N.caixa(O.Vidro, ea, ia, fa, S, ha, ga);
}
function _(ea, fa, ga, ha, ia) {
Z(ea, fa, ga, ha, ia, "x");
N.caixa(V, ea, ia, fa, ga, Y, S + 0.014); N.caixa(V, ea, ia + ha - Y, fa, ga, Y, S + 0.014);
N.caixa(V, ea - ga / 2 + 0.01, ia, fa, 0.02, ha, S + 0.014); N.caixa(V, ea + ga / 2 - 0.01, ia, fa, 0.02, ha, S + 0.014);
}
function $(ea, fa) { N.caixa(V, ea, 0, fa, 0.02, R, 0.024); }
function aa(ea, fa, ga) { N.caixa(f.INOX, ea, R * 0.52 - 0.22, fa + ga * (S / 2 + 0.03), 0.014, 0.44, 0.014); [-1, 1].forEach(function (ha) { N.caixa(f.INOX, ea, R * 0.52 + ha * 0.17 - 0.005, fa + ga * (S / 2 + 0.015), 0.01, 0.01, 0.03); }); }
function ba(ea, fa, ga) { N.caixa(f.CROMO, ea, ga, fa, 0.035, 0.05, S + 0.02); }
N.caixa(V, 0, 0, W, P, 0.028, 0.034);
N.caixa(V, -P / 2 + 0.01, 0, Q / 2, 0.02, 0.02, Q);
N.caixa(V, P / 2 - 0.01, 0, Q / 2, T ? 0.034 : 0.02, T ? 0.028 : 0.02, Q);
$(-P / 2 + 0.01, W);
if (T) { $(P / 2 - 0.01, W); $(P / 2 - 0.01, 0.012); N.caixa(V, P / 2 - 0.01, R, Q / 2, 0.02, 0.022, Q); }
else $(P / 2 - 0.01, W);
if (U) {
N.caixa(V, 0, R - 0.01, W + 0.01, P, 0.04, 0.05);
_(-P / 4, W, P / 2, R - X, X); ba(-P / 4, W, 0.3); ba(-P / 4, W, R - 0.35);
e.correr(N, "porta", -(P / 2 - 0.01), function () {
_(P / 4 - 0.01, W + 0.026, P / 2 + 0.02, R - X, X); aa(P / 4 - 0.01 - (P / 4 + 0.01) + 0.07, W + 0.026, 1);
[-1, 1].forEach(function (ea) { N.caixa(f.CROMO, P / 4 - 0.01 + ea * (P / 4 - 0.04), R - 0.05, W + 0.026, 0.03, 0.025, 0.03); });
});
} else {
N.caixa(V, 0, R - 0.01, W, P, 0.02, 0.03);
var ca = P * 0.28, da = P - ca - 0.02;
_(P / 2 - ca / 2 - 0.01, W, ca, R - X, X);
e.giro(N, "porta", -P / 2 + 0.02, R / 2, W, -1, function () {
_(-P / 2 + 0.02 + da / 2, W, da, R - X, X);
aa(-P / 2 + 0.02 + da - 0.07, W, 1);
[0.2, 0.55, 0.9].forEach(function (ea) { N.caixa(f.CROMO, -P / 2 + 0.02, R * ea - 0.03, W, 0.034, 0.06, S + 0.02); });
}, 95);
}
if (T) {
Z(P / 2, Q / 2, Q - 0.04, R - X, X, "z");
N.caixa(V, P / 2, X, Q / 2, S + 0.014, Y, Q - 0.04); N.caixa(V, P / 2, R - Y, Q / 2, S + 0.014, Y, Q - 0.04);
}
}
});
function M(N, O, P, Q, R, S, T, U, V, W, X, Y) {
N.tronco(O, P, Q, R, S, T, Y, Y, W);
N.caixa(O, P, Q + W, R, Y, X, Y);
}
i({
id: "ra-lazer-churrasqueira-premoldada", categoria: "lazer", nome: "Churrasqueira pré-moldada com coifa", descricao: "Churrasqueira pré-moldada de concreto revestido: base, boca com grelha e braseiro, bancada de apoio ao lado (opcional), coifa de 3 águas e chaminé até a altura total. Largura e boca por tipo: ver fonte do catálogo.",
parametros: [g("Largura", "comprimento", 0.85, "Dimensões", "Largura externa (catálogo, ver fonte do tipo)"), g("Profundidade", "comprimento", 0.50, "Dimensões", "Profundidade externa (catálogo)"), g("Altura_total", "comprimento", 2.20, "Dimensões", "Do piso ao topo da chaminé (catálogo)"), g("Altura_boca", "comprimento", 0.51, "Dimensões", "Altura da boca (catálogo)"), g("Cota_braseiro", "comprimento", 0.70, "Dimensões", "Do piso ao fundo do braseiro — padrão RA, a conferir"), g("Duto_lado", "comprimento", 0.30, "Dimensões", "Lado da chaminé — padrão RA, a conferir"),
g("Revestimento", "material", "pedra cinza", "Materiais"), g("Refratario", "material", "tijolo refratario", "Materiais")],
tipos: [h("p55", "Largura 55 cm", { Largura: 0.55 }, A), h("p65", "Largura 65 cm", { Largura: 0.65 }, A), h("p76", "Largura 76 cm", { Largura: 0.76 }, A), h("p85", "Largura 85 cm", {}, A)],
gerar: function (N, O) {
var P = O.Largura, Q = O.Profundidade, R = O.Altura_total, S = O.Altura_boca, T = O.Cota_braseiro, U = O.Duto_lado, V = O.Revestimento, W = O.Refratario, X = 0.10;
N.caixa(V, 0, 0, Q / 2, P, T, Q);
N.caixa(W, 0, T, Q / 2 - 0.02, P - 2 * X, 0.05, Q - 0.1);
[-1, 1].forEach(function (_) { N.caixa(V, _ * (P / 2 - X / 2), T, Q / 2, X, S + 0.2, Q); });
N.caixa(V, 0, T + S, Q / 2, P, 0.2, Q); N.caixa(W, 0, T + 0.05, 0.03, P - 2 * X, S - 0.05, 0.05);
for (var Y = 0; Y < 9; Y++) N.cilH(f.PRETO, -((P - 2 * X) / 2 - 0.03) + Y * (P - 2 * X - 0.06) / 8, T + 0.16, Q / 2, 0.005, Q - 0.14, "z", { seg: 6 });
N.cilH(f.PRETO, 0, T + 0.16, Q - 0.09, 0.006, P - 2 * X, "x", { seg: 6 });
N.caixa(f.GRAFITE, 0, 0.05, Q - 0.008, P * 0.5, T - 0.1, 0.008); N.caixa(f.INOX, 0, T - 0.1, Q - 0.001, P * 0.3, 0.012, 0.003);
[-1, 1].forEach(function (_) { N.cilH(f.PRETO, _ * (P / 2 - X - 0.06), T + 0.16, Q - 0.05, 0.006, 0.08, "z", { seg: 5 }); });
N.caixa(W, 0, T + S - 0.02, Q - 0.025, P - 2 * X + 0.04, 0.04, 0.03); [-1, 1].forEach(function (_) { N.caixa(W, _ * (P / 2 - X), T, Q - 0.025, 0.03, S - 0.02, 0.03); });
N.caixa(V, 0, R - 0.05, Q / 2, U + 0.08, 0.05, U + 0.08);
var Z = T + S + 0.2;
M(N, V, 0, Z, Q / 2, P, Q, U, U, Math.min(0.4, R - Z - 0.2), Math.max(0.1, R - Z - Math.min(0.4, R - Z - 0.2)), U);
}
});
i({
id: "ra-lazer-churrasqueira-alvenaria", categoria: "lazer", nome: "Churrasqueira de alvenaria revestida com bancada e coifa", descricao: "Bloco de churrasqueira em alvenaria revestida de pedra, boca larga com grelha, braseiro, bancadas de apoio nas duas laterais com tampo de pedra e nicho de lenha, coifa de inox e chaminé.",
parametros: [g("Largura", "comprimento", 2.20, "Dimensões", "Largura total do bloco com as bancadas. " + j), g("Profundidade", "comprimento", 0.70, "Dimensões", j), g("Boca", "comprimento", 0.90, "Dimensões", "Largura da boca"), g("Altura_boca", "comprimento", 0.55, "Dimensões"), g("Altura_bancada", "comprimento", 0.90, "Dimensões"), g("Altura_total", "comprimento", 3.00, "Dimensões", "Até o topo da chaminé (passar a cobertura)"),
g("Revestimento", "material", "pedra cinza", "Materiais"), g("Tampo", "material", "granito preto", "Materiais"), g("Refratario", "material", "tijolo refratario", "Materiais"), g("Coifa", "material", "inox", "Materiais")],
tipos: [h("a220", "Bloco 2,20 m, boca 0,90", {}), h("a280", "Bloco 2,80 m, boca 1,10", { Largura: 2.80, Boca: 1.10 }), h("a180", "Bloco 1,80 m, boca 0,70", { Largura: 1.80, Boca: 0.70 })],
gerar: function (N, O) {
var P = O.Largura, Q = O.Profundidade, R = O.Boca, S = O.Altura_boca, T = O.Altura_bancada, U = O.Altura_total, V = O.Revestimento, W = O.Refratario, X = 0.80;
N.caixa(V, 0, 0, Q / 2, R + 0.2, X, Q);
N.caixa(W, 0, X, Q / 2 - 0.05, R, 0.05, Q - 0.15);
N.caixa(W, 0, X, 0.05, R, S + 0.2, 0.08);
[-1, 1].forEach(function (ba) { N.caixa(W, ba * (R / 2 - 0.04), X, Q / 2 - 0.05, 0.08, S, Q - 0.15); });
N.caixa(V, 0, X + S, Q / 2, R + 0.2, 0.25, Q);
var Y = Math.round(R / 0.08); for (var Z = 0; Z <= Y; Z++) N.cilH(f.PRETO, -R / 2 + 0.04 + Z * (R - 0.08) / Y, X + 0.2, Q / 2 - 0.05, 0.005, Q - 0.2, "z", { seg: 6 });
var _ = (P - (R + 0.2)) / 2;
[-1, 1].forEach(function (ba) {
var ca = ba * (R / 2 + 0.1 + _ / 2);
N.caixa(V, ca, 0, Q / 2, _, T - 0.03, Q); N.caixaR(O.Tampo, ca, T - 0.03, Q / 2, _ + (ba > 0 ? 0 : 0), 0.03, Q + 0.04, 0.004, { k: 1 });
N.caixa(f.GRAFITE, ca, 0.1, Q - 0.0, _ * 0.7, T - 0.35, 0.02);
});
var $ = X + S + 0.25, aa = 0.55;
M(N, O.Coifa, 0, $, Q / 2, R + 0.2, Q, 0.4, 0.4, aa, Math.max(0.2, U - $ - aa), 0.4);
}
});
i({
id: "ra-lazer-mesa-gourmet", centro: true, categoria: "lazer", nome: "Mesa gourmet com bancos", descricao: "Mesa de madeira maciça com pés em X de metal e dois bancos corridos nas laterais (opcionais).",
parametros: [g("Comprimento", "comprimento", 2.20, "Dimensões", j), g("Largura", "comprimento", 0.85, "Dimensões", j), g("Altura", "comprimento", 0.75, "Dimensões"), g("Bancos", "simnao", true, "Construção"), g("Altura_banco", "comprimento", 0.45, "Dimensões"), g("Tampo", "material", "madeira deck", "Materiais"), g("Estrutura", "material", "metal preto", "Materiais")],
tipos: [h("m180", "1,80 × 0,85 (6 lugares com bancos)", { Comprimento: 1.80 }), h("m220", "2,20 × 0,85 (8 lugares com bancos)", {}), h("m260", "2,60 × 0,90 (10 lugares com bancos)", { Comprimento: 2.60, Largura: 0.90 }), h("q67", "Quadrada 0,67 × 0,67 × 0,75 (sem bancos)", { Comprimento: 0.67, Largura: 0.67, Altura: 0.75, Bancos: false }, z), h("q100", "Quadrada 1,00 × 1,00 × 0,71 (sem bancos)", { Comprimento: 1.00, Largura: 1.00, Altura: 0.71, Bancos: false }, z)],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Largura, R = O.Altura, S = O.Altura_banco;
N.caixaR(O.Tampo, 0, R - 0.05, 0, P, 0.05, Q, 0.006, { k: 1 });
for (var T = 0; T < 7; T++) N.caixa(f.PRETO, 0, R - 0.052, -Q / 2 + 0.05 + T * (Q - 0.1) / 6, P - 0.04, 0.003, 0.004);
[-1, 1].forEach(function (U) {
var V = U * (P / 2 - 0.3);
[-1, 1].forEach(function (W) { N.caixa(O.Estrutura, V, 0, 0, 0.05, R - 0.05, 0.05, { rotZ: W * 14 }); });
N.caixa(O.Estrutura, V, R - 0.07, 0, 0.05, 0.03, Q - 0.1);
N.caixa(O.Estrutura, V, 0, 0, 0.06, 0.02, Q - 0.15);
});
if (O.Bancos) [-1, 1].forEach(function (U) {
var V = U * (Q / 2 + 0.22);
N.caixaR(O.Tampo, 0, S - 0.045, V, P - 0.1, 0.045, 0.34, 0.005, { k: 1 });
[-1, 1].forEach(function (W) { N.caixa(O.Estrutura, W * (P / 2 - 0.35), 0, V, 0.04, S - 0.045, 0.3); });
});
}
});
i({
id: "ra-lazer-espreguicadeira", centro: true, categoria: "lazer", nome: "Espreguiçadeira", descricao: "Espreguiçadeira com estrutura de alumínio, colchonete em três módulos (encosto reclinável, assento e apoio dos pés) e rodinhas. O ângulo do encosto é parâmetro.",
parametros: [g("Comprimento", "comprimento", 1.95, "Dimensões", j), g("Largura", "comprimento", 0.62, "Dimensões"), g("Altura_assento", "comprimento", 0.32, "Dimensões"), g("Angulo_encosto", "angulo", 30, "Construção", "Inclinação do encosto sobre o plano do assento, em graus", "instancia"), g("Estrutura", "material", "metal preto", "Materiais"), g("Colchonete", "material", "tecido bege", "Materiais")],
tipos: [h("e195", "1,95 × 0,62", {}), h("e200l", "2,00 × 0,70 (larga)", { Comprimento: 2.00, Largura: 0.70 }), h("e195p", "Encosto reto 60°", { Angulo_encosto: 60 }), h("e180f", "1,80 × 0,60 — assento a 0,28 m", { Comprimento: 1.80, Largura: 0.60, Altura_assento: 0.28, Angulo_encosto: 45 }, x), h("e204", "2,04 × 0,71", { Comprimento: 2.04, Largura: 0.71, Angulo_encosto: 45 }, y), h("e200c", "2,005 × 0,79", { Comprimento: 2.005, Largura: 0.79, Angulo_encosto: 45 }, y)],
gerar: function (N, O) {
var P = O.Comprimento, Q = O.Largura, R = O.Altura_assento, S = O.Angulo_encosto, T = O.Estrutura, U = O.Colchonete, V = Math.PI / 180;
var W = P * 0.30, X = P * 0.22, Y = 12, Z = Math.sin(S * V), _ = Math.cos(S * V), $ = W * _, aa = X * Math.cos(Y * V);
var ba = -P / 2 + $, ca = ba + (P - $ - aa), da = R - 0.045, ea = 0.032, fa = Q / 2 - 0.025;
function ga(ma, na, oa, pa, qa, ra, sa, ta, ua) {
if (ra < pa) { var va = oa, wa = pa; oa = qa; pa = ra; qa = va; ra = wa; }
var xa = ra - pa, ya = qa - oa, za = Math.sqrt(xa * xa + ya * ya) + (ua || 0), Aa = Math.atan2(-ya, xa) / V;
N.caixaR(ma, na, (oa + qa) / 2, (pa + ra) / 2, sa, ta, za, Math.min(sa, ta) * 0.3, { k: 1, rotX: Aa });
}
var ha = da + W * Z, ia = -P / 2, ja = ca + aa, ka = da - X * Math.sin(Y * V);
[-1, 1].forEach(function (ma) {
var na = ma * fa;
ga(T, na, ha, ia, da, ba, ea, ea, 0.02);
ga(T, na, da, ba, da, ca, ea, ea, 0.02);
ga(T, na, da, ca, ka, ja, ea, ea, 0.02);
ga(T, na, da - 0.012, ba + 0.30, da + W * Z * 0.62, ba - $ * 0.62, 0.022, 0.022);
N.cil(T, na, 0.09, ba + 0.12, 0.016, da - 0.09 + 0.01, { seg: 8 });
N.cil(T, na, 0.04, ja - 0.06, 0.016, ka - 0.04 + 0.01, { seg: 8 }); N.cil(f.BORRACHA, na, 0, ja - 0.06, 0.022, 0.04, { seg: 10 });
N.caixa(T, na, 0.07, ba + 0.12, ea * 0.8, 0.04, 0.09);
N.cil(f.BORRACHA, na + ma * 0.024, 0.0, ba + 0.12, 0.045, 0.03, { seg: 14, rotZ: 90, centro: true });
});
N.caixa(T, 0, da - 0.016, ba + 0.12, Q - 0.04, 0.03, 0.03);
[[ba, da], [ca, da], [ia + 0.02, ha], [ja - 0.02, ka]].forEach(function (ma) { N.caixa(T, 0, ma[1] - 0.016, ma[0], Q - 0.04, 0.026, 0.026); });
N.caixa(T, 0, da - 0.016, (ba + ca) / 2, Q - 0.04, 0.026, 0.026);
function la(ma, na, oa, pa, qa) {
if (pa < na) { var ra = ma, sa = na; ma = oa; na = pa; oa = ra; pa = sa; }
var ta = pa - na, ua = oa - ma, va = Math.sqrt(ta * ta + ua * ua), wa = Math.atan2(-ua, ta) / V, xa = -ua / va, ya = ta / va;
N.caixaR(U, 0, (ma + oa) / 2 + ya * 0.016, (na + pa) / 2 + xa * 0.016, Q - 0.03, 0.06, va + (qa || 0), 0.03, { rotX: wa });
}
la(ha, ia + 0.03, da, ba, 0.02); la(da, ba, da, ca, 0.02); la(da, ca, ka, ja, 0.02);
[0.3, 0.6].forEach(function (ma) { N.caixa(f.PRETO, 0, da + 0.052, ba + (ca - ba) * ma, Q - 0.06, 0.002, 0.004); });
N.caixaR(U, 0, ha + 0.03, ia + 0.14, Q * 0.62, 0.07, 0.2, 0.03, { rotX: S });
}
});
i({
id: "ra-lazer-guarda-sol", centro: true, categoria: "lazer", nome: "Guarda-sol com base", descricao: "Guarda-sol octogonal de mastro central com varetas e base de concreto.",
parametros: [g("Diametro", "comprimento", 2.70, "Dimensões", j), g("Altura", "comprimento", 2.50, "Dimensões", "Do piso ao topo"), g("Cota_beiral", "comprimento", 2.05, "Dimensões", "Do piso à borda da cobertura (passagem livre)"), g("Lona", "material", "tecido bege", "Materiais"), g("Mastro", "material", "madeira escura", "Materiais")],
tipos: [h("g27", "Ø 2,70 m", {}), h("g30", "Ø 3,00 m", { Diametro: 3.00, Altura: 2.60 }), h("g20", "Ø 2,00 m", { Diametro: 2.00, Altura: 2.30, Cota_beiral: 1.95 })],
gerar: function (N, O) {
var P = O.Diametro / 2, Q = O.Altura, R = O.Cota_beiral;
N.cil(f.CONCRETO, 0, 0, 0, 0.26, 0.07, { seg: 20 }); N.cil(f.CONCRETO, 0, 0.07, 0, 0.11, 0.04, { r2: 0.05, seg: 14 });
N.cil(O.Mastro, 0, 0.1, 0, 0.026, Q - 0.1, { seg: 12 });
N.torno(O.Lona, 0, 0, 0, [[P, R], [P * 0.74, R + (Q - R) * 0.55], [P * 0.25, Q - 0.06], [0.04, Q - 0.02], [0, Q + 0.02]], { seg: 8, aberto: true });
N.torno(O.Lona, 0, 0, 0, [[P - 0.01, R - 0.002], [P * 0.74, R + (Q - R) * 0.55 - 0.012], [P * 0.25, Q - 0.07], [0.03, Q - 0.04]], { seg: 8, aberto: true, rotY: 0 });
N.cil(f.PRETO, 0, Q + 0.02, 0, 0.012, 0.05, { seg: 8 });
for (var S = 0; S < 8; S++) N.grupo(0, 0, 0, S * 45, function (T) { T.caixa(O.Mastro, 0, R - 0.035, P * 0.985, 0.016, 0.04, 0.016); });
N.cil(f.CROMO, 0.04, 1.2, 0, 0.012, 0.02, { seg: 8, rotZ: 90 });
N.cil(f.PRETO, 0, 0.07, 0, 0.032, 0.02, { seg: 10 });
}
});
d.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
