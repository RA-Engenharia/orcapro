/*RA:04aece77ed28dd493ea1074a4735b147:d72f3337903a80392b88b2a3385e64ff*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require("./" + P); } catch (Q) { return null; } }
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
function B(O, P, Q, R, S, T, U, V) {
var W = (V || []).slice().sort(function (_, $) { return _.x - $.x; }), X = -Q / 2, Y = U - R / 2, Z = U + R / 2;
W.forEach(function (_) {
var $ = _.x - _.larg / 2, aa = _.x + _.larg / 2;
if ($ - X > 1e-4) O.caixa(P, (X + $) / 2, T, U, $ - X, S, R);
var ba = _.z - _.prof / 2, ca = _.z + _.prof / 2;
if (ba - Y > 1e-4) O.caixa(P, _.x, T, (Y + ba) / 2, _.larg, S, ba - Y);
if (Z - ca > 1e-4) O.caixa(P, _.x, T, (ca + Z) / 2, _.larg, S, Z - ca);
X = aa;
});
if (Q / 2 - X > 1e-4) O.caixa(P, (X + Q / 2) / 2, T, U, Q / 2 - X, S, R);
}
function C(O, P, Q, R, S, T) {
var U = 0.20, V = 0.015, W = c.contornoRR(S, T, 0.03, 4), X = c.contornoRR(S - 0.03, T - 0.03, 0.02, 4);
O.bandeja(f.INOX, f.INOX, P, R - U, Q, W, X, U, 0.01);
[-1, 1].forEach(function (Z) {
O.caixa(f.INOX, P, R, Q + Z * (T / 2 + V / 2 - 0.015), S + 2 * V, 0.002, V + 0.015);
O.caixa(f.INOX, P + Z * (S / 2 + V / 2 - 0.015), R, Q, V + 0.015, 0.002, T);
});
var Y = Q - T / 2 - 0.05;
O.cil(f.CROMO, P, R, Y, 0.022, 0.03, { seg: 12 });
O.cil(f.CROMO, P, R + 0.03, Y, 0.014, 0.30, { seg: 10 });
O.torno(f.CROMO, P, R + 0.31, Y, [[0.014, 0], [0.016, 0.012], [0.014, 0.025]], { seg: 10 });
O.cilH(f.CROMO, P, R + 0.325, Y + 0.095, 0.012, 0.19, "z", { seg: 10 });
O.cil(f.CROMO, P, R + 0.25, Y + 0.19, 0.014, 0.08, { seg: 10 });
O.cil(f.CROMO, P + 0.045, R + 0.03, Y, 0.008, 0.07, { seg: 8, rotZ: -30 });
}
function D(O, P, Q, R) {
[-1, 1].forEach(function (S) {
O.cil(f.CROMO, P + S * 0.10, Q, R, 0.03, 0.008, { seg: 14 }); O.cil(f.CROMO, P + S * 0.10, Q + 0.008, R, 0.015, 0.03, { seg: 10 });
O.cil(f.CROMO, P + S * 0.10, Q + 0.038, R, 0.022, 0.028, { seg: 12 });
});
O.cil(f.CROMO, P, Q, R, 0.022, 0.008, { seg: 12 }); O.cil(f.CROMO, P, Q + 0.008, R, 0.012, 0.202, { seg: 10 });
O.cilH(f.CROMO, P, Q + 0.199, R + 0.082, 0.011, 0.164, "z", { seg: 10 }); O.cil(f.CROMO, P, Q + 0.165, R + 0.155, 0.011, 0.034, { seg: 10 });
}
function E(O, P, Q, R, S, T, U) {
O.caixaR(f.TELA, P, R - 0.002, Q, S, 0.006, T, 0.003, { k: 1 });
var V = U === 5 ? [[-0.2, -0.13, 0.085], [0.2, -0.13, 0.07], [-0.2, 0.13, 0.07], [0.2, 0.13, 0.085], [0, 0, 0.055]] : [[-0.14, -0.1, 0.085], [0.14, -0.1, 0.07], [-0.14, 0.12, 0.07], [0.14, 0.12, 0.085]];
V.forEach(function (X) {
O.torno(f.GRAFITE, P + X[0] * (S / 0.58), R + 0.003, Q + X[1] * (T / 0.5), [[X[2], 0], [X[2], 0.003], [X[2] - 0.006, 0.003], [X[2] - 0.006, 0]], { seg: 14, aberto: false });
O.torno(f.PRETO, P + X[0] * (S / 0.58), R + 0.003, Q + X[1] * (T / 0.5), [[X[2] * 0.45, 0], [X[2] * 0.45, 0.006], [0, 0.006]], { seg: 10 });
});
for (var W = 0; W < 4; W++) O.cil(f.PRETO, P - 0.18 + W * 0.12, R - 0.002, Q + T / 2 - 0.01, 0.014, 0.006, { seg: 10 });
}
function F(O, P, Q, R, S, T, U) {
U = U || 0.03;
O.caixa(P, Q, R - T / 2, S + U, 0.014, T, 0.014);
[-1, 1].forEach(function (V) { O.caixa(P, Q, R + V * (T / 2 - 0.025) - 0.005, S + U / 2, 0.01, 0.01, U); });
}
function G(O, P, Q, R, S, T, U) {
U = U || 0.03;
O.caixa(P, Q, R - 0.007, S + U, T, 0.014, 0.014);
[-1, 1].forEach(function (V) { O.caixa(P, Q + V * (T / 2 - 0.025), R - 0.005, S + U / 2, 0.01, 0.01, U); });
}
function H(O, P, Q, R, S, T) {
O.caixa(f.PRETO, P, Q, R, S, T, 0.004);
O.caixa(f.TELA, P, Q + T * 0.5, R + 0.003, S * 0.72, T * 0.3, 0.002);
for (var U = 0; U < 3; U++) O.cil(f.CROMO, P - S * 0.24 + U * S * 0.24, Q + T * 0.14, R + 0.004, 0.0055, 0.003, { seg: 8, rotX: 90 });
}
function I(O, P, Q, R, S) {
var T = Q / 2;
O.cil(R, 0, P - 0.06, 0, T, 0.06, { seg: 18 }); O.cil(S, 0, P - 0.075, 0, T * 0.82, 0.015, { seg: 12 });
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (U) { O.tronco(S, U[0] * T * 0.6, 0, U[1] * T * 0.6, 0.032, 0.032, 0.022, 0.022, P - 0.075, { rotX: U[1] * -5, rotZ: U[0] * 5 }); });
O.torno(S, 0, 0.24, 0, [[T * 0.78, 0], [T * 0.78, 0.014], [T * 0.78 - 0.014, 0.014], [T * 0.78 - 0.014, 0]], { seg: 10 });
}
function J(O, P, Q, R, S, T, U, V, W, X) {
var Y = 0.10, Z = R - S - Y, _ = Math.max(1, Math.round(P / 0.6)), $ = P / _, aa = X || (_ <= 5 ? "friso" : "liso");
O.caixa(f.PRETO, 0, 0, V + Q / 2 - 0.04, P - 0.04, Y, Q - 0.10);
O.caixa(W || T, 0, Y, V + Q / 2 - 0.01, P, Z, Q - 0.02);
for (var ba = 0; ba < _; ba++) {
var ca = -P / 2 + $ * (ba + 0.5), da = U === "gavetas" || (U === "misto" && ba % 3 === 1), ea = V + Q - 0.02;
if (da) {
var fa = [0.19, 0.27, Z - 0.19 - 0.27 - 0.03], ga = Y + 0.01;
fa.forEach(function (ja, ka) {
var la = ga;
e.gaveta(O, "m" + (ba + 1) + "gaveta" + (ka + 1), (Q - 0.10) * 0.7, function () { e.porta(O, T, ca, la, ea, $ - 0.008, ja, 0.019, ka === 2 ? aa : "liso"); G(O, f.INOX, ca, la + ja - 0.04, ea + 0.019, Math.min(0.30, $ * 0.5), 0.028); e.gavetaCaixa(O, f.CLARA, ca, la, ea, $ - 0.008, ja, Q - 0.10); });
ga += ja + 0.008;
});
} else if ($ > 0.75) {
[-1, 1].forEach(function (ja) {
var ka = ca + ja * ($ - 0.008) / 4, la = ($ - 0.012) / 2;
e.giro(O, "m" + (ba + 1) + "porta" + (ja < 0 ? "e" : "d"), ka + ja * la / 2, Y + Z / 2, ea + 0.0095, ja, function () { e.porta(O, T, ka, Y + 0.01, ea, la, Z - 0.02, 0.019, aa); F(O, f.INOX, ka - ja * (la / 2 - 0.05), Y + Z - 0.14, ea + 0.019, 0.16, 0.028); });
});
} else {
var ha = ba % 2 ? -1 : 1, ia = $ - 0.008;
e.giro(O, "m" + (ba + 1) + "porta", ca + ha * ia / 2, Y + Z / 2, ea + 0.0095, ha, function () { e.porta(O, T, ca, Y + 0.01, ea, ia, Z - 0.02, 0.019, aa); F(O, f.INOX, ca - ha * (ia / 2 - 0.05), Y + Z - 0.14, ea + 0.019, 0.16, 0.028); });
}
}
}
var K = function (O) {
return [g("Comprimento", "comprimento", O, "Dimensões", "Comprimento da bancada (marcenaria sob medida, módulos de ~0,60 m). " + j), g("Profundidade", "comprimento", 0.60, "Dimensões", j), g("Altura", "comprimento", 0.90, "Dimensões", "Do piso ao topo do tampo. " + j),
g("Espessura_tampo", "comprimento", 0.03, "Dimensões"), g("Padrao", "texto", "misto", "Construção", "portas, gavetas ou misto (um gaveteiro a cada 3 módulos)"),
g("Com_cuba", "simnao", true, "Construção"), g("Com_cooktop", "simnao", false, "Construção"), g("Corpo", "material", "laca grafite", "Materiais", "Frentes dos armários"), g("Tampo", "material", "quartzo branco", "Materiais", "quartzo branco, granito preto ou marmore branco")];
};
i({
id: "ra-coz-inferior", moveis: true, categoria: "cozinha", nome: "Armário inferior de cozinha (por comprimento)", descricao: "Bancada de cozinha de marcenaria: rodapé recuado, módulos com portas e gaveteiros, tampo de pedra com cuba de inox e torneira e cooktop embutidos (opcionais). O comprimento é o parâmetro; o número de módulos sai dele.",
parametros: K(2.40), unidade: "m", quantidade: "Comprimento", quantDesc: "Armário inferior de cozinha em marcenaria",
tipos: [h("i120", "1,20 m", { Comprimento: 1.20 }), h("i180", "1,80 m com cuba", { Comprimento: 1.80 }), h("i240", "2,40 m com cuba", {}), h("i300", "3,00 m com cuba e cooktop", { Comprimento: 3.00, Com_cooktop: true }), h("i360", "3,60 m com cuba e cooktop", { Comprimento: 3.60, Com_cooktop: true })],
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Altura, T = P.Espessura_tampo, U = [], V = 0.02;
J(O, Q, R - V, S, T, P.Corpo, P.Padrao, 0);
var W = P.Com_cooktop ? -Q / 2 + Math.min(0.55, Q * 0.3) : 0, X = Q / 2 - Math.min(0.55, Q * 0.25);
var Y = P.Com_cuba && Q >= 1.0, Z = P.Com_cooktop && Q >= 1.8;
if (Y) { var _ = Z ? -Q / 2 + Math.min(0.6, Q * 0.28) : -Q / 2 + Math.max(0.45, Q * 0.3); U.push({ x: _, larg: 0.54, prof: 0.42, z: R / 2 + 0.01 }); }
if (Z) U.push({ x: X, larg: 0.56, prof: 0.49, z: R / 2 });
B(O, P.Tampo, Q, R, T, S - T, R / 2, U);
O.caixa(P.Tampo, 0, S - T - 0.05, 0.005, Q, 0.15 + 0.05, 0.01);
if (Y) C(O, U[0].x, U[0].z, S, U[0].larg, U[0].prof);
if (Z) E(O, X, R / 2, S, 0.55, 0.47, 4);
}
});
i({
id: "ra-coz-superior", moveis: true, categoria: "cozinha", nome: "Armário superior de cozinha (por comprimento)", descricao: "Armário aéreo de cozinha com portas de giro e cava, fundo e prateleira. Cota de base e altura são parâmetros (a base usual fica 0,50 a 0,60 m acima do tampo).",
parametros: [g("Comprimento", "comprimento", 2.40, "Dimensões", j), g("Profundidade", "comprimento", 0.35, "Dimensões", j), g("Altura", "comprimento", 0.70, "Dimensões"), g("Cota_base", "comprimento", 1.45, "Restrições", "Do piso à base do armário", "instancia"), g("Corpo", "material", "laca grafite", "Materiais")],
unidade: "m", quantidade: "Comprimento", quantDesc: "Armário superior de cozinha em marcenaria",
tipos: [h("s120", "1,20 m", { Comprimento: 1.20 }), h("s180", "1,80 m", { Comprimento: 1.80 }), h("s240", "2,40 m", {}), h("s300", "3,00 m", { Comprimento: 3.00 })],
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Altura, T = P.Cota_base, U = Math.max(1, Math.round(Q / 0.6)), V = Q / U;
O.caixa(P.Corpo, 0, T, R / 2 - 0.01, Q, S, R - 0.02);
for (var W = 0; W < U; W++) {
var X = -Q / 2 + V * (W + 0.5);
var Y = W % 2 ? -1 : 1, Z = V - 0.006;
e.giro(O, "porta" + (W + 1), X + Y * Z / 2, T + S / 2, R - 0.02 + 0.0095, Y, function () { e.porta(O, P.Corpo, X, T + 0.004, R - 0.02, Z, S - 0.008, 0.019, "friso"); F(O, f.INOX, X - Y * (Z / 2 - 0.04), T + 0.14, R - 0.001, 0.12, 0.025);
});
}
}
});
i({
id: "ra-coz-torre-quente", moveis: true, categoria: "cozinha", nome: "Torre quente (forno e micro-ondas)", descricao: "Coluna de marcenaria com gaveteiro, forno elétrico de embutir 60 cm, micro-ondas de embutir e bagageiro. Forno e micro-ondas são nichos com vidro preto e puxador.",
parametros: [g("Largura", "comprimento", 0.62, "Dimensões", "Vão de 60 cm do forno de embutir + paredes. " + j), g("Profundidade", "comprimento", 0.62, "Dimensões"), g("Altura", "comprimento", 2.40, "Dimensões"), g("Cota_forno", "comprimento", 0.80, "Construção", "Do piso à base do forno"), g("Com_micro", "simnao", true, "Construção"), g("Corpo", "material", "laca grafite", "Materiais")],
tipos: [h("tq", "Forno 60 cm + micro-ondas", {}), h("tqf", "Só forno 60 cm", { Com_micro: false })],
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Cota_forno, U = 0.10, V = R - 0.02, W;
O.caixa(f.PRETO, 0, 0, R / 2 - 0.04, Q - 0.04, U, R - 0.10); O.caixa(P.Corpo, 0, U, R / 2 - 0.01, Q, S - U, R - 0.02);
var X = T - U - 0.012, Y = (R - 0.10);
e.gaveta(O, "gaveta1", Y * 0.7, function () { e.porta(O, P.Corpo, 0, U + 0.006, V, Q - 0.012, X * 0.45, 0.019, "liso"); G(O, f.INOX, 0, U + 0.006 + X * 0.45 - 0.04, V + 0.019, 0.30, 0.028); e.gavetaCaixa(O, f.CLARA, 0, U + 0.006, V, Q - 0.012, X * 0.45, Y); });
e.gaveta(O, "gaveta2", Y * 0.7, function () { e.porta(O, P.Corpo, 0, U + 0.006 + X * 0.45 + 0.008, V, Q - 0.012, X * 0.55 - 0.014, 0.019, "liso"); G(O, f.INOX, 0, U + 0.006 + X - 0.052, V + 0.019, 0.30, 0.028); e.gavetaCaixa(O, f.CLARA, 0, U + 0.006 + X * 0.45 + 0.008, V, Q - 0.012, X * 0.55 - 0.014, Y); });
O.caixaR(f.INOX, 0, T, V - 0.02, 0.595, 0.595, 0.04, 0.008, { k: 1 });
O.caixa(f.PRETO, 0, T + 0.495, V + 0.0005, 0.56, 0.088, 0.004); O.caixa(f.TELA, 0, T + 0.535, V + 0.006, 0.16, 0.034, 0.002);
for (W = 0; W < 4; W++) O.cil(f.CROMO, -0.2 + W * 0.133 + (W > 1 ? 0.0 : 0), T + 0.512, V + 0.006, 0.014, 0.012, { seg: 12, rotX: 90 });
O.caixa(f.TELA, 0, T + 0.06, V + 0.0005, 0.55, 0.42, 0.004); O.caixa(f.GRAFITE, 0, T + 0.06, V + 0.004, 0.5, 0.36, 0.002);
G(O, f.INOX, 0, T + 0.455, V + 0.0005, 0.45, 0.034);
for (W = 0; W < 5; W++) O.caixa(f.PRETO, 0, T + 0.012 + W * 0.009, V + 0.0005, 0.4, 0.003, 0.003);
var Z = T + 0.595 + 0.012;
if (P.Com_micro) {
O.caixaR(f.INOX, 0, Z, V - 0.02, 0.595, 0.38, 0.04, 0.008, { k: 1 });
O.caixa(f.TELA, -0.075, Z + 0.035, V + 0.0005, 0.4, 0.31, 0.004); O.caixa(f.GRAFITE, -0.075, Z + 0.035, V + 0.004, 0.36, 0.27, 0.002);
O.caixa(f.PRETO, 0.2, Z + 0.035, V + 0.0005, 0.14, 0.31, 0.004); O.caixa(f.TELA, 0.2, Z + 0.27, V + 0.006, 0.1, 0.04, 0.002);
for (W = 0; W < 3; W++) O.caixa(f.CROMO, 0.2, Z + 0.2 - W * 0.055, V + 0.006, 0.08, 0.03, 0.003);
F(O, f.INOX, 0.115, Z + 0.19, V + 0.0005, 0.22, 0.03);
Z += 0.38 + 0.012;
}
var _ = S - Z - 0.01;
if (_ > 0.2) { e.giro(O, "bagageiro", -(Q - 0.012) / 2, Z + _ / 2, V + 0.0095, -1, function () { e.porta(O, P.Corpo, 0, Z, V, Q - 0.012, _, 0.019, "friso"); F(O, f.INOX, (Q - 0.012) / 2 - 0.05, Z + 0.16, V + 0.019, 0.16, 0.028); }); }
}
});
i({
id: "ra-coz-nicho-geladeira", moveis: true, categoria: "cozinha", nome: "Nicho de geladeira com bagageiro", descricao: "Nicho de marcenaria para geladeira: painéis laterais, travessa e bagageiro com portas. A geladeira é uma família à parte (a abertura livre já considera folga de ventilação).",
parametros: [g("Vao_largura", "comprimento", 0.78, "Dimensões", "Largura livre do nicho: geladeira de ~0,72 m + 3 cm de folga por lado. " + j), g("Vao_altura", "comprimento", 1.90, "Dimensões", "Altura livre"), g("Altura", "comprimento", 2.40, "Dimensões", "Altura total"), g("Profundidade", "comprimento", 0.75, "Dimensões"), g("Esp", "comprimento", 0.03, "Dimensões", "Espessura dos painéis laterais"), g("Corpo", "material", "laca grafite", "Materiais")],
tipos: [h("n78", "Vão 0,78 (geladeira inverse)", {}), h("n94", "Vão 0,94 (side by side)", { Vao_largura: 0.94 }), h("n72", "Vão 0,72 (geladeira compacta)", { Vao_largura: 0.72 })],
gerar: function (O, P) {
var Q = P.Vao_largura, R = P.Altura, S = P.Vao_altura, T = P.Profundidade, U = P.Esp, V = P.Corpo;
[-1, 1].forEach(function (ba) { O.caixa(V, ba * (Q / 2 + U / 2), 0, T / 2, U, R, T); });
O.caixa(V, 0, S, T / 2, Q, R - S, T - 0.03); O.caixa(V, 0, 0, 0.005, Q, S, 0.01);
var W = 2, X = (Q + 2 * U) / W, Y = R - S - 0.02;
for (var Z = 0; Z < W; Z++) {
var _ = -(Q + 2 * U) / 2 + X * (Z + 0.5), $ = X - 0.006, aa = Z ? 1 : -1;
e.giro(O, "bagageiro" + (Z + 1), _ + aa * $ / 2, S + 0.01 + Y / 2, T - 0.015 + 0.0095, aa, function () { e.porta(O, V, _, S + 0.01, T - 0.015, $, Y, 0.019, "friso"); F(O, f.INOX, _ - aa * ($ / 2 - 0.04), S + 0.15, T + 0.004, 0.12, 0.025);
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Balanco, T = P.Altura, U = P.Espessura_tampo, V = R - S, W = -R / 2, X = [];
var Y = W + V / 2 + 0.0;
J(O, Q - 0.06, V - 0.02, T, U, P.Corpo, "misto", W + 0.01, f.GRAFITE, "liso");
[-1, 1].forEach(function (da) { O.caixa(P.Corpo, da * (Q / 2 - 0.015), 0.1, W + R / 2, 0.03, T - U - 0.1, R); });
O.caixa(P.Corpo, 0, 0.1, W + V, Q - 0.06, T - U - 0.1, 0.02);
var Z = P.Com_cooktop && Q >= 1.8, _ = P.Com_cuba && Q >= 1.4;
if (_) X.push({ x: Z ? -Q / 4 : -Q / 6, larg: 0.54, prof: 0.42, z: W + V / 2 });
if (Z) X.push({ x: Q / 4, larg: 0.56, prof: 0.49, z: W + V / 2 });
B(O, P.Tampo, Q, R, U, T - U, W + R / 2, X);
if (_) C(O, X[0].x, X[0].z, T, X[0].larg, X[0].prof);
if (Z) E(O, Q / 4, W + V / 2, T, 0.55, 0.47, 4);
var $ = Math.round(P.Banquetas), aa = 0.62;
for (var ba = 0; ba < $; ba++) { var ca = (ba - ($ - 1) / 2) * aa; O.grupo(ca, 0, R / 2 + 0.12, 0, function (da) { I(da, P.Altura_banqueta, 0.36, P.Tecido, f.PRETO); }); }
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Altura, S = P.Profundidade, T = String(P.Modelo).toLowerCase(), U = P.Acabamento, V = 0.04, W = S - 0.03, X;
O.caixa(f.PRETO, 0, 0, S / 2 - 0.02, Q - 0.08, V, S - 0.12);
for (X = 0; X < 3; X++) O.caixa(f.PRETO, 0, 0.008 + X * 0.01, S - 0.058, Q * 0.6, 0.005, 0.006);
O.caixaR(f.GRAFITE, 0, V, S / 2 - 0.01, Q, R - V, S - 0.02, 0.014);
O.caixa(f.PRETO, 0, R - 0.03, S - 0.045, Q - 0.04, 0.004, 0.03);
if (T === "sidebyside" || T === "frenchdoor") {
var Y = T === "sidebyside", Z = Y ? Q * 0.45 : Q * 0.5, _ = Y ? R - V - 0.02 : (R - V) * 0.66, $ = Y ? V + 0.01 : R - _ - 0.01;
[-1, 1].forEach(function (ga) {
var ha = Y ? (ga < 0 ? Z : Q - Z - 0.012) : Z - 0.008, ia = Y ? (ga < 0 ? -Q / 2 + Z / 2 + 0.005 : Q / 2 - (Q - Z - 0.012) / 2 - 0.005) : ga * (Z / 2 + 0.004);
e.giro(O, "porta" + (ga < 0 ? "e" : "d"), ia + ga * ha / 2, $ + _ / 2, W + 0.015, ga, function () {
O.caixaR(U, ia, $, W, ha, _, 0.03, 0.01);
F(O, f.INOX, ia - ga * (ha / 2 - 0.04), $ + _ * (Y ? 0.5 : 0.35), W + 0.03, _ * (Y ? 0.42 : 0.3), 0.03);
if (Y && ga < 0) { O.caixa(f.PRETO, ia, $ + _ * 0.55, W + 0.0305, ha * 0.62, _ * 0.2, 0.004); O.caixa(f.TELA, ia, $ + _ * 0.62, W + 0.0335, ha * 0.46, _ * 0.035, 0.002); O.caixa(f.CROMO, ia, $ + _ * 0.57, W + 0.0335, ha * 0.2, _ * 0.03, 0.004); }
}, 110);
});
O.caixa(f.PRETO, 0, $, W + 0.0005, 0.008, _, 0.02);
if (!Y) { e.gaveta(O, "freezer", (S - 0.12) * 0.6, function () { var ga = R - V - _ - 0.03; O.caixaR(U, 0, V + 0.01, W, Q - 0.012, ga, 0.03, 0.01); G(O, f.INOX, 0, V + 0.01 + ga * 0.8, W + 0.03, Q * 0.55, 0.03); e.gavetaCaixa(O, f.LACA, 0, V + 0.01, W, Q - 0.012, ga, S - 0.12); }); }
} else {
var aa = T === "inverse", ba = (R - V) * (aa ? 0.30 : 0.28), ca = R - V - ba - 0.03;
var da = aa ? V + 0.01 + ba + 0.008 : V + 0.01, ea = aa ? V + 0.01 : V + 0.01 + ca + 0.008;
e.giro(O, "porta", Q / 2 - 0.006, da + ca / 2, W + 0.015, 1, function () {
O.caixaR(U, 0, da, W, Q - 0.012, ca, 0.03, 0.01);
F(O, f.INOX, -Q / 2 + 0.055, da + ca * 0.62, W + 0.03, ca * 0.5, 0.03);
H(O, Q / 2 - 0.1, da + ca - 0.075, W + 0.0305, 0.11, 0.05);
}, 110);
O.caixa(f.PRETO, 0, ea + ba - 0.004, W + 0.0005, Q - 0.01, 0.008, 0.02);
var fa = function () { O.caixaR(U, 0, ea, W, Q - 0.012, ba - 0.008, 0.03, 0.01); G(O, f.INOX, 0, ea + ba - 0.065, W + 0.03, Q * 0.7, 0.028); };
if (aa) e.gaveta(O, "freezer", (S - 0.12) * 0.6, function () { fa(); e.gavetaCaixa(O, f.LACA, 0, ea, W, Q - 0.012, ba - 0.008, S - 0.12); });
else e.giro(O, "freezer", Q / 2 - 0.006, ea + ba / 2, W + 0.015, 1, fa, 110);
}
}
});
i({
id: "ra-coz-lavadora", moveis: true, categoria: "cozinha", nome: "Máquina de lavar roupas", descricao: "Lavadora frontal (porta circular com vidro e painel) ou de carga superior (tampa e painel de comandos). Os tipos frontais trazem medidas de ficha de catálogo.",
parametros: [g("Modelo", "texto", "frontal", "Construção", "frontal ou superior"), g("Largura", "comprimento", 0.60, "Dimensões"), g("Altura", "comprimento", 0.85, "Dimensões"), g("Profundidade", "comprimento", 0.64, "Dimensões"), g("Corpo", "material", "laca branca", "Materiais")],
tipos: [h("f11", "Lava e seca frontal 11 kg — 60 × 85 × 64", {}, n), h("f11lg", "Lava e seca frontal 11 kg — 60 × 85 × 56", { Profundidade: 0.56 }, n), h("f11sam", "Lava e seca frontal 11 kg — 60 × 85 × 65", { Profundidade: 0.65 }, u), h("f11so", "Lavadora frontal 11 kg — 60 × 85 × 55", { Profundidade: 0.55 }, v), h("f11elx", "Lava e seca frontal 11 kg — 60 × 85 × 65,9", { Profundidade: 0.659 }, w),
h("sup", "Carga superior 13 kg (~0,66 × 1,06 × 0,69; medida usual, não verificada em ficha)", { Modelo: "superior", Largura: 0.66, Altura: 1.06, Profundidade: 0.69 })],
gerar: function (O, P) {
var Q = P.Largura, R = P.Altura, S = P.Profundidade, T = String(P.Modelo).toLowerCase() !== "superior";
O.caixaR(P.Corpo, 0, 0.015, S / 2, Q, R - 0.015, S, 0.012);
[-1, 1].forEach(function (X) { O.cil(f.PRETO, X * (Q / 2 - 0.04), 0, S - 0.05, 0.025, 0.015, { seg: 8 }); O.cil(f.PRETO, X * (Q / 2 - 0.04), 0, 0.05, 0.025, 0.015, { seg: 8 }); });
if (T) {
var U = R * 0.43, V = Math.min(0.24, Q * 0.4);
O.torno(f.BORRACHA, 0, U, S + 0.001, [[V + 0.045, 0], [V + 0.045, 0.01], [V + 0.012, 0.016], [V + 0.012, 0]], { seg: 32, rotX: 90 });
e.giro(O, "porta", -(V + 0.035), U, S, -1, function () {
O.torno(f.CROMO, 0, U, S + 0.01, [[V + 0.035, -0.012], [V + 0.035, 0.0], [V + 0.012, 0.03], [V, 0.03]], { seg: 32, rotX: 90 });
O.torno(f.FUME, 0, U, S + 0.015, [[V, 0.0], [V * 0.93, 0.03], [V * 0.7, 0.045], [0, 0.05]], { seg: 32, rotX: 90 });
}, 110);
O.caixa(f.GRAFITE, 0, R - 0.125, S + 0.001, Q - 0.04, 0.10, 0.004);
O.caixa(f.INOX, -Q / 2 + 0.12, R - 0.125, S + 0.004, 0.15, 0.07, 0.004); O.caixa(f.PRETO, -Q / 2 + 0.12, R - 0.145, S + 0.0065, 0.07, 0.008, 0.002);
O.caixa(f.TELA, 0.02, R - 0.1, S + 0.004, 0.12, 0.04, 0.002);
for (var W = 0; W < 3; W++) O.cil(f.CROMO, -0.01 + W * 0.04, R - 0.15, S + 0.0035, 0.009, 0.004, { seg: 10, rotX: 90 });
O.cil(f.CROMO, Q / 2 - 0.085, R - 0.125, S + 0.003, 0.027, 0.016, { seg: 20, rotX: 90 }); O.caixa(f.PRETO, Q / 2 - 0.085, R - 0.1, S + 0.0195, 0.004, 0.018, 0.001);
O.caixa(f.PRETO, 0, 0.03, S + 0.001, Q * 0.55, 0.03, 0.003);
} else {
O.caixaR(f.GRAFITE, 0, R - 0.02, S / 2, Q - 0.02, 0.02, S - 0.02, 0.008, { k: 1 });
O.parte("tampa", { tipo: "basculante", eixo: [0, R + 0.006, S * 0.45 - S * 0.275], angulo: 100, sentido: -1 }, function () { O.caixaR(f.FUME, 0, R, S * 0.45, Q * 0.62, 0.012, S * 0.55, 0.01, { k: 1 }); O.caixaR(f.GRAFITE, 0, R, S * 0.45 - S * 0.275 + 0.01, Q * 0.62 + 0.04, 0.016, 0.03, 0.006, { k: 1 }); });
O.caixaR(f.GRAFITE, 0, R - 0.06, 0.04, Q - 0.02, 0.14, 0.08, 0.012, { k: 1 }); O.caixa(f.TELA, 0, R - 0.03, 0.082, Q * 0.6, 0.05, 0.003);
H(O, Q / 2 - 0.14, R - 0.1, 0.0825, 0.16, 0.06);
O.cil(f.CROMO, -Q / 2 + 0.09, R - 0.075, 0.082, 0.03, 0.016, { seg: 20, rotX: 90 });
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Altura_tampo, T = P.Altura_pe, U = P.Espessura_tampo, V = Math.max(1, Math.round(P.Cubas)), W = S - U - T;
O.caixa(f.PRETO, 0, T - 0.008, R / 2 - 0.02, Q - 0.04, 0.008, R - 0.08);
O.caixa(P.Corpo, 0, T, R / 2 - 0.01, Q - 0.01, W, R - 0.02);
var X = Math.max(2, Math.round(Q / 0.45)), Y = (Q - 0.01) / X;
for (var Z = 0; Z < X; Z++) {
var _ = -(Q - 0.01) / 2 + Y * (Z + 0.5);
if (Z % 2 === 0 && X > 2) {
[0, 1].forEach(function (ga) {
var ha = (W - 0.02) / 2 - 0.004, ia = T + 0.008 + ga * (ha + 0.008);
e.gaveta(O, "m" + (Z + 1) + "gaveta" + (ga + 1), (R - 0.10) * 0.7, function () { e.porta(O, P.Corpo, _, ia, R - 0.02, Y - 0.008, ha, 0.019, "liso"); G(O, f.INOX, _, ia + ha - 0.045, R - 0.001, Math.min(0.2, Y * 0.5), 0.022); e.gavetaCaixa(O, f.CLARA, _, ia, R - 0.02, Y - 0.008, ha, R - 0.10); });
});
} else {
var $ = X > 2 ? (Math.floor(Z / 2) % 2 ? -1 : 1) : (Z === 0 ? -1 : 1), aa = Y - 0.008;
e.giro(O, "m" + (Z + 1) + "porta", _ + $ * aa / 2, T + W / 2, R - 0.02 + 0.0095, $, function () { e.porta(O, P.Corpo, _, T + 0.008, R - 0.02, aa, W - 0.016, 0.019, "friso"); F(O, f.INOX, _ - $ * (aa / 2 - 0.04), T + W - 0.14, R - 0.001, 0.12, 0.022); });
}
}
O.caixaR(P.Tampo, 0, S - U, R / 2, Q, U, R, 0.004, { k: 1 }); O.caixa(P.Tampo, 0, S, 0.01, Q, 0.1, 0.02);
for (var ba = 0; ba < V; ba++) {
var ca = V === 1 ? 0 : (ba - 0.5) * (Q / 2);
O.torno(P.Cuba, ca, S, R * 0.55, [[0.10, 0], [0.18, 0.025], [0.205, 0.08], [0.2, 0.12], [0.185, 0.12], [0.18, 0.09], [0.1, 0.03]], { seg: 28, ex: 1.15, ez: 0.95 });
if (P.Agua_quente && !P.Torneira_de_parede) D(O, ca, S, 0.055);
else { O.cil(f.CROMO, ca, S, 0.14, 0.02, 0.03, { seg: 10 }); O.cil(f.CROMO, ca, S + 0.03, 0.14, 0.012, 0.22, { seg: 10 }); O.cilH(f.CROMO, ca, S + 0.245, 0.14 + 0.07, 0.011, 0.14, "z", { seg: 10 }); }
}
if (P.Com_espelho) {
var da = P.Altura_espelho, ea = P.Base_espelho, fa = Q - 0.1;
O.caixa(f.ESPELHO, 0, ea, 0.03, fa, da, 0.008); O.caixa(f.ACRILICO, 0, ea - 0.012, 0.04, fa, 0.012, 0.03); O.caixa(f.PRETO, 0, ea + da, 0.03, fa + 0.03, 0.012, 0.02);
O.caixa(f.PRETO, -fa / 2 - 0.015, ea - 0.012, 0.03, 0.015, da + 0.024, 0.02); O.caixa(f.PRETO, fa / 2 + 0.015, ea - 0.012, 0.03, 0.015, da + 0.024, 0.02);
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Largura, S = P.Altura, T = P.Aro, U = P.Profundidade_cuba, V = S - U, W = P.Material;
var X = c.contornoRR(Q, R, 0.14, 5), Y = c.contornoRR(Q - 2 * T, R - 2 * T, 0.18, 5);
O.bandeja(W, W, 0, 0, 0, X, Y, S, Math.max(0.03, V));
var Z = Math.round(P.Jatos), _ = Math.round(P.Minijatos), $ = Math.max(V + 0.14, S - 0.2), aa = R / 2 - T - 0.002, ba = Q / 2 - T - 0.002;
function ca(ka, la, ma, na, oa) { O.torno(f.CROMO, ka, la, ma, [[oa, 0], [oa, 0.006], [oa * 0.55, 0.008], [oa * 0.3, 0.003], [0, 0.003]], { seg: 18, rotX: na[0], rotZ: na[1], rotY: na[2] || 0 }); }
for (var da = 0; da < Z; da++) { var ea = Z === 1 ? -Q * 0.12 : -Q / 2 + T + 0.35 + (Q - 2 * T - 0.7) * da / (Z - 1); ca(ea, $, -aa, [90, 0], 0.04); if (Z > 3 || R > 1.0) ca(ea, $, aa, [-90, 0], 0.04); }
for (var fa = 0; fa < _; fa++) ca(-ba, $ + 0.02, (fa - (_ - 1) / 2) * 0.16, [0, 90], 0.025);
O.torno(f.CROMO, ba - 0.12, Math.max(0.03, V), 0, [[0.035, 0], [0.04, 0.004], [0.035, 0.008]], { seg: 20 });
O.torno(f.CROMO, -ba + 0.05, S - 0.12, -aa, [[0.03, 0], [0.034, 0.004], [0.03, 0.008]], { seg: 16, rotX: 90 });
var ga = 25, ha = (S - 0.035 - Math.max(0.03, V)) / Math.cos(ga * Math.PI / 180);
O.caixaR(W, -Q / 2 + T + 0.30, Math.max(0.03, V), 0, 0.07, ha, R - 2 * T - 0.10, 0.02, { rotZ: ga });
O.caixaR(f.LACA, -Q / 2 + T + 0.17, S - 0.14, 0, 0.09, 0.10, 0.34, 0.03, { rotZ: ga });
[-1, 1].forEach(function (ka) { O.caixa(f.CROMO, 0, S + 0.004, ka * (R / 2 - T / 2 - 0.0), 0.34, 0.012, 0.012); O.caixa(f.CROMO, -0.17, S, ka * (R / 2 - T / 2), 0.014, 0.012, 0.03); O.caixa(f.CROMO, 0.17, S, ka * (R / 2 - T / 2), 0.014, 0.012, 0.03); });
for (var ia = 0; ia < 3; ia++) O.cil(f.CROMO, Q / 2 - T / 2 - 0.01 - 0.08 - ia * 0.05, S, R / 2 - T / 2, 0.014, 0.008, { seg: 10 });
if (P.Com_misturador) {
var ja = Q / 2 - T / 2 - 0.01;
O.cil(f.CROMO, ja, S, -R / 2 + T / 2 + 0.02, 0.025, 0.04, { seg: 12 }); O.cil(f.CROMO, ja, S + 0.04, -R / 2 + T / 2 + 0.02, 0.013, 0.2, { seg: 10 });
O.cilH(f.CROMO, ja - 0.07, S + 0.225, -R / 2 + T / 2 + 0.02, 0.011, 0.16, "x", { seg: 10 });
O.cil(f.CROMO, ja + 0.045, S + 0.04, -R / 2 + T / 2 + 0.02, 0.01, 0.06, { seg: 8 });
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Esp_vidro, U = String(P.Modelo).toLowerCase() === "canto", V = String(P.Porta).toLowerCase() === "correr", W = P.Perfil, X = R, Y = 0.012, Z = 0.022;
function _(fa, ga, ha, ia, ja, ka) {
if (ka === "x") O.caixa(P.Vidro, fa, ja, ga, ha, ia, T); else O.caixa(P.Vidro, fa, ja, ga, T, ia, ha);
}
function $(fa, ga, ha, ia, ja) {
_(fa, ga, ha, ia, ja, "x");
O.caixa(W, fa, ja, ga, ha, Z, T + 0.014); O.caixa(W, fa, ja + ia - Z, ga, ha, Z, T + 0.014);
O.caixa(W, fa - ha / 2 + 0.01, ja, ga, 0.02, ia, T + 0.014); O.caixa(W, fa + ha / 2 - 0.01, ja, ga, 0.02, ia, T + 0.014);
}
function aa(fa, ga) { O.caixa(W, fa, 0, ga, 0.02, S, 0.024); }
function ba(fa, ga, ha) { O.caixa(f.INOX, fa, S * 0.52 - 0.22, ga + ha * (T / 2 + 0.03), 0.014, 0.44, 0.014); [-1, 1].forEach(function (ia) { O.caixa(f.INOX, fa, S * 0.52 + ia * 0.17 - 0.005, ga + ha * (T / 2 + 0.015), 0.01, 0.01, 0.03); }); }
function ca(fa, ga, ha) { O.caixa(f.CROMO, fa, ha, ga, 0.035, 0.05, T + 0.02); }
O.caixa(W, 0, 0, X, Q, 0.028, 0.034);
O.caixa(W, -Q / 2 + 0.01, 0, R / 2, 0.02, 0.02, R);
O.caixa(W, Q / 2 - 0.01, 0, R / 2, U ? 0.034 : 0.02, U ? 0.028 : 0.02, R);
aa(-Q / 2 + 0.01, X);
if (U) { aa(Q / 2 - 0.01, X); aa(Q / 2 - 0.01, 0.012); O.caixa(W, Q / 2 - 0.01, S, R / 2, 0.02, 0.022, R); }
else aa(Q / 2 - 0.01, X);
if (V) {
O.caixa(W, 0, S - 0.01, X + 0.01, Q, 0.04, 0.05);
$(-Q / 4, X, Q / 2, S - Y, Y); ca(-Q / 4, X, 0.3); ca(-Q / 4, X, S - 0.35);
e.correr(O, "porta", -(Q / 2 - 0.01), function () {
$(Q / 4 - 0.01, X + 0.026, Q / 2 + 0.02, S - Y, Y); ba(Q / 4 - 0.01 - (Q / 4 + 0.01) + 0.07, X + 0.026, 1);
[-1, 1].forEach(function (fa) { O.caixa(f.CROMO, Q / 4 - 0.01 + fa * (Q / 4 - 0.04), S - 0.05, X + 0.026, 0.03, 0.025, 0.03); });
});
} else {
O.caixa(W, 0, S - 0.01, X, Q, 0.02, 0.03);
var da = Q * 0.28, ea = Q - da - 0.02;
$(Q / 2 - da / 2 - 0.01, X, da, S - Y, Y);
e.giro(O, "porta", -Q / 2 + 0.02, S / 2, X, -1, function () {
$(-Q / 2 + 0.02 + ea / 2, X, ea, S - Y, Y);
ba(-Q / 2 + 0.02 + ea - 0.07, X, 1);
[0.2, 0.55, 0.9].forEach(function (fa) { O.caixa(f.CROMO, -Q / 2 + 0.02, S * fa - 0.03, X, 0.034, 0.06, T + 0.02); });
}, 95);
}
if (U) {
_(Q / 2, R / 2, R - 0.04, S - Y, Y, "z");
O.caixa(W, Q / 2, Y, R / 2, T + 0.014, Z, R - 0.04); O.caixa(W, Q / 2, S - Z, R / 2, T + 0.014, Z, R - 0.04);
}
}
});
function M(O, P, Q, R, S, T, U, V, W, X, Y, Z) {
O.tronco(P, Q, R, S, T, U, Z, Z, X);
O.caixa(P, Q, R + X, S, Z, Y, Z);
}
i({
id: "ra-lazer-churrasqueira-premoldada", categoria: "lazer", nome: "Churrasqueira pré-moldada com coifa", descricao: "Churrasqueira pré-moldada de concreto revestido: base, boca com grelha e braseiro, bancada de apoio ao lado (opcional), coifa de 3 águas e chaminé até a altura total. Largura e boca por tipo: ver fonte do catálogo.",
parametros: [g("Largura", "comprimento", 0.85, "Dimensões", "Largura externa (catálogo, ver fonte do tipo)"), g("Profundidade", "comprimento", 0.50, "Dimensões", "Profundidade externa (catálogo)"), g("Altura_total", "comprimento", 2.20, "Dimensões", "Do piso ao topo da chaminé (catálogo)"), g("Altura_boca", "comprimento", 0.51, "Dimensões", "Altura da boca (catálogo)"), g("Cota_braseiro", "comprimento", 0.70, "Dimensões", "Do piso ao fundo do braseiro — padrão RA, a conferir"), g("Duto_lado", "comprimento", 0.30, "Dimensões", "Lado da chaminé — padrão RA, a conferir"),
g("Revestimento", "material", "pedra cinza", "Materiais"), g("Refratario", "material", "tijolo refratario", "Materiais")],
tipos: [h("p55", "Largura 55 cm", { Largura: 0.55 }, A), h("p65", "Largura 65 cm", { Largura: 0.65 }, A), h("p76", "Largura 76 cm", { Largura: 0.76 }, A), h("p85", "Largura 85 cm", {}, A)],
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura_total, T = P.Altura_boca, U = P.Cota_braseiro, V = P.Duto_lado, W = P.Revestimento, X = P.Refratario, Y = 0.10;
O.caixa(W, 0, 0, R / 2, Q, U, R);
O.caixa(X, 0, U, R / 2 - 0.02, Q - 2 * Y, 0.05, R - 0.1);
[-1, 1].forEach(function ($) { O.caixa(W, $ * (Q / 2 - Y / 2), U, R / 2, Y, T + 0.2, R); });
O.caixa(W, 0, U + T, R / 2, Q, 0.2, R); O.caixa(X, 0, U + 0.05, 0.03, Q - 2 * Y, T - 0.05, 0.05);
for (var Z = 0; Z < 9; Z++) O.cilH(f.PRETO, -((Q - 2 * Y) / 2 - 0.03) + Z * (Q - 2 * Y - 0.06) / 8, U + 0.16, R / 2, 0.005, R - 0.14, "z", { seg: 6 });
O.cilH(f.PRETO, 0, U + 0.16, R - 0.09, 0.006, Q - 2 * Y, "x", { seg: 6 });
O.caixa(f.GRAFITE, 0, 0.05, R - 0.008, Q * 0.5, U - 0.1, 0.008); O.caixa(f.INOX, 0, U - 0.1, R - 0.001, Q * 0.3, 0.012, 0.003);
[-1, 1].forEach(function ($) { O.cilH(f.PRETO, $ * (Q / 2 - Y - 0.06), U + 0.16, R - 0.05, 0.006, 0.08, "z", { seg: 5 }); });
O.caixa(X, 0, U + T - 0.02, R - 0.025, Q - 2 * Y + 0.04, 0.04, 0.03); [-1, 1].forEach(function ($) { O.caixa(X, $ * (Q / 2 - Y), U, R - 0.025, 0.03, T - 0.02, 0.03); });
O.caixa(W, 0, S - 0.05, R / 2, V + 0.08, 0.05, V + 0.08);
var _ = U + T + 0.2;
M(O, W, 0, _, R / 2, Q, R, V, V, Math.min(0.4, S - _ - 0.2), Math.max(0.1, S - _ - Math.min(0.4, S - _ - 0.2)), V);
}
});
i({
id: "ra-lazer-churrasqueira-alvenaria", categoria: "lazer", nome: "Churrasqueira de alvenaria revestida com bancada e coifa", descricao: "Bloco de churrasqueira em alvenaria revestida de pedra, boca larga com grelha, braseiro, bancadas de apoio nas duas laterais com tampo de pedra e nicho de lenha, coifa de inox e chaminé.",
parametros: [g("Largura", "comprimento", 2.20, "Dimensões", "Largura total do bloco com as bancadas. " + j), g("Profundidade", "comprimento", 0.70, "Dimensões", j), g("Boca", "comprimento", 0.90, "Dimensões", "Largura da boca"), g("Altura_boca", "comprimento", 0.55, "Dimensões"), g("Altura_bancada", "comprimento", 0.90, "Dimensões"), g("Altura_total", "comprimento", 3.00, "Dimensões", "Até o topo da chaminé (passar a cobertura)"),
g("Revestimento", "material", "pedra cinza", "Materiais"), g("Tampo", "material", "granito preto", "Materiais"), g("Refratario", "material", "tijolo refratario", "Materiais"), g("Coifa", "material", "inox", "Materiais")],
tipos: [h("a220", "Bloco 2,20 m, boca 0,90", {}), h("a280", "Bloco 2,80 m, boca 1,10", { Largura: 2.80, Boca: 1.10 }), h("a180", "Bloco 1,80 m, boca 0,70", { Largura: 1.80, Boca: 0.70 })],
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Boca, T = P.Altura_boca, U = P.Altura_bancada, V = P.Altura_total, W = P.Revestimento, X = P.Refratario, Y = 0.80;
O.caixa(W, 0, 0, R / 2, S + 0.2, Y, R);
O.caixa(X, 0, Y, R / 2 - 0.05, S, 0.05, R - 0.15);
O.caixa(X, 0, Y, 0.05, S, T + 0.2, 0.08);
[-1, 1].forEach(function (ca) { O.caixa(X, ca * (S / 2 - 0.04), Y, R / 2 - 0.05, 0.08, T, R - 0.15); });
O.caixa(W, 0, Y + T, R / 2, S + 0.2, 0.25, R);
var Z = Math.round(S / 0.08); for (var _ = 0; _ <= Z; _++) O.cilH(f.PRETO, -S / 2 + 0.04 + _ * (S - 0.08) / Z, Y + 0.2, R / 2 - 0.05, 0.005, R - 0.2, "z", { seg: 6 });
var $ = (Q - (S + 0.2)) / 2;
[-1, 1].forEach(function (ca) {
var da = ca * (S / 2 + 0.1 + $ / 2);
O.caixa(W, da, 0, R / 2, $, U - 0.03, R); O.caixaR(P.Tampo, da, U - 0.03, R / 2, $ + (ca > 0 ? 0 : 0), 0.03, R + 0.04, 0.004, { k: 1 });
O.caixa(f.GRAFITE, da, 0.1, R - 0.0, $ * 0.7, U - 0.35, 0.02);
});
var aa = Y + T + 0.25, ba = 0.55;
M(O, P.Coifa, 0, aa, R / 2, S + 0.2, R, 0.4, 0.4, ba, Math.max(0.2, V - aa - ba), 0.4);
}
});
i({
id: "ra-lazer-mesa-gourmet", centro: true, categoria: "lazer", nome: "Mesa gourmet com bancos", descricao: "Mesa de madeira maciça com pés em X de metal e dois bancos corridos nas laterais (opcionais).",
parametros: [g("Comprimento", "comprimento", 2.20, "Dimensões", j), g("Largura", "comprimento", 0.85, "Dimensões", j), g("Altura", "comprimento", 0.75, "Dimensões"), g("Bancos", "simnao", true, "Construção"), g("Altura_banco", "comprimento", 0.45, "Dimensões"), g("Tampo", "material", "madeira deck", "Materiais"), g("Estrutura", "material", "metal preto", "Materiais")],
tipos: [h("m180", "1,80 × 0,85 (6 lugares com bancos)", { Comprimento: 1.80 }), h("m220", "2,20 × 0,85 (8 lugares com bancos)", {}), h("m260", "2,60 × 0,90 (10 lugares com bancos)", { Comprimento: 2.60, Largura: 0.90 }), h("q67", "Quadrada 0,67 × 0,67 × 0,75 (sem bancos)", { Comprimento: 0.67, Largura: 0.67, Altura: 0.75, Bancos: false }, z), h("q100", "Quadrada 1,00 × 1,00 × 0,71 (sem bancos)", { Comprimento: 1.00, Largura: 1.00, Altura: 0.71, Bancos: false }, z)],
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Largura, S = P.Altura, T = P.Altura_banco;
O.caixaR(P.Tampo, 0, S - 0.05, 0, Q, 0.05, R, 0.006, { k: 1 });
for (var U = 0; U < 7; U++) O.caixa(f.PRETO, 0, S - 0.052, -R / 2 + 0.05 + U * (R - 0.1) / 6, Q - 0.04, 0.003, 0.004);
[-1, 1].forEach(function (V) {
var W = V * (Q / 2 - 0.3);
[-1, 1].forEach(function (X) { O.caixa(P.Estrutura, W, 0, 0, 0.05, S - 0.05, 0.05, { rotZ: X * 14 }); });
O.caixa(P.Estrutura, W, S - 0.07, 0, 0.05, 0.03, R - 0.1);
O.caixa(P.Estrutura, W, 0, 0, 0.06, 0.02, R - 0.15);
});
if (P.Bancos) [-1, 1].forEach(function (V) {
var W = V * (R / 2 + 0.22);
O.caixaR(P.Tampo, 0, T - 0.045, W, Q - 0.1, 0.045, 0.34, 0.005, { k: 1 });
[-1, 1].forEach(function (X) { O.caixa(P.Estrutura, X * (Q / 2 - 0.35), 0, W, 0.04, T - 0.045, 0.3); });
});
}
});
function N() {
var O = b("EstofadoMoveis", "estofadomoveis.js"), P = b("BanquetasMoveis", "banquetasmoveis.js"), Q = "usual de mercado: conferir o produto comprado";
function R(S, T, U, V) { var W = { origem: "usual", fonte: S, min: T, max: U }; if (V) W.cota = V; return W; }
return O.vestir(P.espreguicadeira({ W: "Largura", D: "Comprimento", hs: "Altura_assento", ang: "max(0; min(80; Angulo_encosto))", est: "Forma", qua: "Quadro_de", tec: "Colchonete", mad: "Estrutura", corda: "Corda" }), { fontes: [{ oque: "Largura e comprimento dos tipos de mercado", onde: "fichas públicas, endereço em cada tipo" }, { oque: "Medidas dos tipos genéricos", onde: Q }],
orcamento: { situacao: "pendente", obs: "móvel pronto não tem composição no SINAPI; falta cotação de loja com data" }, materiais: [{ uso: "Colchonete", parametro: "Colchonete" }, { uso: "Quadro e pés", parametro: "Estrutura" }], medidas: { Comprimento: R(Q, 1.7, 2.1, "z"), Largura: R(Q, 0.55, 0.85, "x"), Altura_assento: R(Q, 0.25, 0.45), Angulo_encosto: R(Q, 0, 80) } });
}
i({
id: "ra-lazer-espreguicadeira", centro: true, categoria: "lazer", nome: "Espreguiçadeira", descricao: "Espreguiçadeira com estrutura de alumínio, colchonete em três módulos (encosto reclinável, assento e apoio dos pés) e rodinhas. O ângulo do encosto é parâmetro.",
parametros: [g("Comprimento", "comprimento", 1.95, "Dimensões", j), g("Largura", "comprimento", 0.62, "Dimensões"), g("Altura_assento", "comprimento", 0.32, "Dimensões"), g("Angulo_encosto", "angulo", 30, "Construção", "Inclinação do encosto sobre o plano do assento, em graus", "instancia"), g("Estrutura", "material", "metal preto", "Materiais"), g("Colchonete", "material", "tecido bege", "Materiais"),
g("Forma", "texto", "colchonete", "Construção", "colchonete, corda, tela ou ripas"), g("Quadro_de", "texto", "aluminio", "Construção", "aluminio ou madeira"), g("Corda", "material", "palha natural", "Materiais"), g("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento")],
tipos: [h("e195", "1,95 × 0,62", {}), h("e200l", "2,00 × 0,70 (larga)", { Comprimento: 2.00, Largura: 0.70 }), h("e195p", "Encosto reto 60°", { Angulo_encosto: 60 }), h("e180f", "1,80 × 0,60 — assento a 0,28 m", { Comprimento: 1.80, Largura: 0.60, Altura_assento: 0.28, Angulo_encosto: 45 }, x), h("e204", "2,04 × 0,71", { Comprimento: 2.04, Largura: 0.71, Angulo_encosto: 45 }, y), h("e200c", "2,005 × 0,79", { Comprimento: 2.005, Largura: 0.79, Angulo_encosto: 45 }, y)],
receita: N()
});
i({
id: "ra-lazer-guarda-sol", centro: true, categoria: "lazer", nome: "Guarda-sol com base", descricao: "Guarda-sol octogonal de mastro central com varetas e base de concreto.",
parametros: [g("Diametro", "comprimento", 2.70, "Dimensões", j), g("Altura", "comprimento", 2.50, "Dimensões", "Do piso ao topo"), g("Cota_beiral", "comprimento", 2.05, "Dimensões", "Do piso à borda da cobertura (passagem livre)"), g("Lona", "material", "tecido bege", "Materiais"), g("Mastro", "material", "madeira escura", "Materiais")],
tipos: [h("g27", "Ø 2,70 m", {}), h("g30", "Ø 3,00 m", { Diametro: 3.00, Altura: 2.60 }), h("g20", "Ø 2,00 m", { Diametro: 2.00, Altura: 2.30, Cota_beiral: 1.95 })],
gerar: function (O, P) {
var Q = P.Diametro / 2, R = P.Altura, S = P.Cota_beiral;
O.cil(f.CONCRETO, 0, 0, 0, 0.26, 0.07, { seg: 20 }); O.cil(f.CONCRETO, 0, 0.07, 0, 0.11, 0.04, { r2: 0.05, seg: 14 });
O.cil(P.Mastro, 0, 0.1, 0, 0.026, R - 0.1, { seg: 12 });
O.torno(P.Lona, 0, 0, 0, [[Q, S], [Q * 0.74, S + (R - S) * 0.55], [Q * 0.25, R - 0.06], [0.04, R - 0.02], [0, R + 0.02]], { seg: 8, aberto: true });
O.torno(P.Lona, 0, 0, 0, [[Q - 0.01, S - 0.002], [Q * 0.74, S + (R - S) * 0.55 - 0.012], [Q * 0.25, R - 0.07], [0.03, R - 0.04]], { seg: 8, aberto: true, rotY: 0 });
O.cil(f.PRETO, 0, R + 0.02, 0, 0.012, 0.05, { seg: 8 });
for (var T = 0; T < 8; T++) O.grupo(0, 0, 0, T * 45, function (U) { U.caixa(P.Mastro, 0, S - 0.035, Q * 0.985, 0.016, 0.04, 0.016); });
O.cil(f.CROMO, 0.04, 1.2, 0, 0.012, 0.02, { seg: 8, rotZ: 90 });
O.cil(f.PRETO, 0, 0.07, 0, 0.032, 0.02, { seg: 10 });
}
});
d.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
