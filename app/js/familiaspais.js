/*RA:54bf4462e5ce496ddc57713348339d1b:d1736beee21d774eec29a09d9786c889*/
(function (a) {
"use strict";
function b(w, x) {
if (a[w]) return a[w];
if (typeof require === "function") { try { return require("./" + x); } catch (y) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js"), d = b("FamiliasMob", "familiasmob.js");
if (!c || !d) return;
var e = d.P, f = d.T, g = d.def, h = d.MAT, i = d.H.clamp;
var j = "Porte usual de paisagismo residencial — conferir a muda comprada.";
var k = { TRONCO: "tronco palmeira", CASCA: "casca de arvore", F1: "folha verde escura", F2: "folha verde", F3: "folha verde clara", VAR: "folha variegada",
AMARELA: "flor amarela", ROSA: "flor rosa", LILAS: "flor lilas", AZUL: "flor azul", BRANCA: "flor branca", GRAMA1: "grama esmeralda", GRAMA2: "grama amendoim", SEIXO: "seixo", PEDRA: "pedra cinza", TERRA: "terra", VASO: "ceramica terracota" };
Object.keys(k).forEach(function (w) { h[w] = k[w]; });
var l = " Origem: no piso, no centro da base (o tronco ou a touceira).";
function m(w) {
w.centro = true; w.categoria = "paisagismo"; w.semOrigem = false;
var x = g(w); x.descricao = x.descricao.replace(/ Origem: no piso, no centro da peça\./, l);
return x;
}
function n(w, x, y, z, A, B, C, D, E, F, G, H, I, J) {
J = J || {};
for (var K = 0; K < B; K++) {
var L = 360 * K / B + I.entre(-12, 12), M = I.entre(E, F), N = I.entre(G, H), O = C * I.entre(0.82, 1.08);
w.lamina(x, y, z, A, O, D, { rotY: L, inclina: M, curva: N, seg: J.seg || 7, perfil: J.perfil, esp: J.esp || 0.004 });
}
}
var o = [0.35, 0.8, 0.5, 0.9, 0.55, 0.85, 0.5, 0.75, 0.4, 0.55, 0.25, 0.1];
function p(w, x, y, z, A, B, C, D, E, F, G, H) {
for (var I = 0; I < E; I++) {
var J = F() * Math.PI * 2, K = Math.acos(1 - 2 * F()), L = Math.pow(F(), 0.5), M = Math.sin(K) * Math.cos(J) * L * B * 0.72, N = Math.cos(K) * L * C * 0.72, O = Math.sin(K) * Math.sin(J) * L * D * 0.72;
var P = F.entre(0.26, 0.42) * (H || 1), Q = x[Math.floor(F() * x.length) % x.length];
w.elipsoide(Q, y + M, z + N, A + O, B * P, C * P * 0.8, D * P, { seg: G || 10, aneis: 6 });
}
}
function q(w, x, y, z, A, B, C, D, E, F, G) {
for (var H = 0; H < E; H++) {
var I = F() * Math.PI * 2, J = Math.acos(F() * 0.9), K = 0.82 + F() * 0.2;
w.elipsoide(x, y + Math.sin(J) * Math.cos(I) * B * K, z + Math.cos(J) * C * K * 0.9, A + Math.sin(J) * Math.sin(I) * D * K, G, G * 0.8, G, { seg: 6, aneis: 3 });
}
}
function r(w, x, y, z, A, B, C, D) {
for (var E = 0; E < y; E++) {
var F = C() * 360, G = C.entre(0.2, 1) * B, H = A * C.entre(0.78, 1.0), I = Math.atan2(G, H) * 180 / Math.PI * 0.55;
var J = Math.cos(F * Math.PI / 180) * G * 0.25, K = Math.sin(F * Math.PI / 180) * G * 0.25;
w.cil(x, J, 0, K, z, H, { r2: z * 0.8, seg: 7, rotZ: -Math.cos(F * Math.PI / 180) * I, rotX: Math.sin(F * Math.PI / 180) * I });
D.push([J + Math.cos(F * Math.PI / 180) * H * Math.sin(I * Math.PI / 180), H * Math.cos(I * Math.PI / 180), K + Math.sin(F * Math.PI / 180) * H * Math.sin(I * Math.PI / 180)]);
}
}
m({
id: "ra-pais-palmeira-rafia", fonteGeral: "Porte da touceira: até cerca de 4 m (Wikipedia em inglês, verbete Rhapis excelsa, consultada em 28/10/2026); crescimento lento. Fonte secundária: não achei o porte em Lorenzi/Embrapa — a muda comprada manda; os tipos de 1,50, 2,20 e 3,00 m são portes de muda/touceira usuais, conferir no viveiro.", nome: "Palmeira-ráfia (Rhapis excelsa)", descricao: "Touceira de hastes finas e fibrosas, cada uma com um leque de folhas largas e recortadas. Vaso de jardim ou canteiro; tolera meia-sombra.",
parametros: [e("Altura", "comprimento", 2.20, "Porte", "Altura da touceira. " + j), e("Hastes", "inteiro", 8, "Porte", "Número de hastes"), e("Diametro_copa", "comprimento", 1.40, "Porte"), e("Semente", "inteiro", 11, "Construção", "Muda o sorteio de posições; a mesma semente dá a mesma planta", "instancia")],
tipos: [f("r15", "Muda 1,50 m", { Altura: 1.50, Hastes: 5, Diametro_copa: 1.00 }), f("r22", "Touceira 2,20 m", {}), f("r30", "Touceira 3,00 m", { Altura: 3.00, Hastes: 11, Diametro_copa: 1.80 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = [], A = Math.max(2, Math.round(x.Hastes)), B = x.Diametro_copa / 2;
r(w, h.TRONCO, A, 0.014, x.Altura * 0.82, B, y, z);
z.forEach(function (C) { n(w, h.F1, C[0], C[1], C[2], 7, x.Altura * 0.24, 0.07, 18, 55, 18, 45, y, { seg: 5 }); w.elipsoide(h.F1, C[0], C[1] + 0.02, C[2], 0.05, 0.035, 0.05, { seg: 6, aneis: 3 }); });
w.torno(h.TERRA, 0, 0, 0, [[B * 0.75, 0], [B * 0.75, 0.03], [B * 0.6, 0.04], [0, 0.04]], { seg: 20 });
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro_copa / 2, estilo: "palmeira" }], tronco: [] }; }
});
m({
id: "ra-pais-areca", fonteGeral: "Porte adulto natural de 6 a 12 m e touceira de hastes eretas de até 8 m (Royal Horticultural Society, Dypsis lutescens; texto da Bahiana sobre a areca-bambu). Os tipos de 2,00, 3,50 e 5,00 m são portes de muda e de jardim, abaixo do adulto natural; o diâmetro da touceira não foi achado em fonte. Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Areca-bambu (Dypsis lutescens)", descricao: "Touceira alta de hastes anelares amareladas com folhas pinadas arqueadas. Pleno sol ou meia-sombra; comum em divisa e canteiro.",
parametros: [e("Altura", "comprimento", 3.50, "Porte", j), e("Hastes", "inteiro", 11, "Porte"), e("Diametro_copa", "comprimento", 2.40, "Porte"), e("Semente", "inteiro", 5, "Construção", "", "instancia")],
tipos: [f("a20", "Muda 2,00 m", { Altura: 2.00, Hastes: 7, Diametro_copa: 1.60 }), f("a35", "Touceira 3,50 m", {}), f("a50", "Touceira 5,00 m", { Altura: 5.00, Hastes: 15, Diametro_copa: 3.20 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = Math.max(3, Math.round(x.Hastes)), A = x.Altura, B = x.Diametro_copa / 2;
for (var C = 0; C < z; C++) {
var D = (C / z) * 360 + y.entre(-15, 15), E = A * y.entre(0.55, 1.0), F = B * 0.25 * y.entre(0.3, 1), G = y.entre(2, 9), H = D * Math.PI / 180;
w.cil(h.F3, Math.cos(H) * F * 0.4, 0, Math.sin(H) * F * 0.4, 0.022, E, { r2: 0.016, seg: 7, rotZ: -Math.cos(H) * G, rotX: Math.sin(H) * G });
var I = Math.cos(H) * F * 0.4 + Math.cos(H) * E * Math.sin(G * Math.PI / 180), J = Math.sin(H) * F * 0.4 + Math.sin(H) * E * Math.sin(G * Math.PI / 180);
n(w, h.F2, I, E * Math.cos(G * Math.PI / 180) - 0.05, J, A > 4 ? 4 : 5, A * 0.38, 0.22, 25, 55, 55, 85, y, { perfil: o, seg: A > 4 ? 6 : 8, esp: 0.004 });
}
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro_copa / 2, estilo: "palmeira" }], tronco: [] }; }
});
m({
id: "ra-pais-fenix", fonteGeral: "Porte: 2 a 7 m, de crescimento lento (Wikipedia em inglês, verbete Phoenix roebelenii, consultada em 28/10/2026); anúncios de viveiro brasileiros citam exemplares até 3,6 a 4 m (www.mfrural.com.br, busca \"palmeiras fenix\"). Fonte secundária; conferir a muda comprada.", nome: "Palmeira-fênix (Phoenix roebelenii)", descricao: "Palmeira-anã de estipe único com bases de folha em losango e copa esférica de folhas pinadas arqueadas. Pleno sol; ideal para entrada e canteiro.",
parametros: [e("Altura", "comprimento", 2.60, "Porte", "Altura total até o ápice da copa. " + j), e("Diametro_copa", "comprimento", 2.20, "Porte"), e("Folhas", "inteiro", 26, "Porte"), e("Semente", "inteiro", 3, "Construção", "", "instancia")],
tipos: [f("f18", "Muda 1,80 m", { Altura: 1.80, Diametro_copa: 1.60, Folhas: 18 }), f("f26", "Adulta 2,60 m", {}), f("f35", "Adulta 3,50 m", { Altura: 3.50, Diametro_copa: 2.80, Folhas: 34 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = x.Altura, A = z * 0.62, B = x.Diametro_copa / 2, C = [[0.11, 0]], D = 0;
while (D < A) { D += 0.07; C.push([0.088 + (y() < 0.5 ? 0.012 : 0.0), D]); }
C.push([0.13, A + 0.02]); C.push([0.04, A + 0.1]);
w.torno(h.TRONCO, 0, 0, 0, C, { seg: 12 });
n(w, h.F1, 0, A + 0.02, 0, Math.max(8, Math.round(x.Folhas)), B * 1.05, 0.30, 12, 62, 38, 85, y, { perfil: o, seg: 9, esp: 0.004 });
n(w, h.F2, 0, A + 0.08, 0, 6, B * 0.8, 0.22, 68, 82, 10, 35, y, { perfil: o, seg: 7 });
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro_copa / 2, estilo: "palmeira" }], tronco: [{ x: 0, z: 0, r: 0.1 }] }; }
});
function s(w, x, y, z, A, B) {
var C = c.sorteio(x.Semente), D = x.Altura, E = x.Diametro_copa / 2, F = x.Altura_tronco, G = x.Diametro_tronco / 2;
w.torno(h.CASCA, 0, 0, 0, [[G * 1.35, 0], [G * 1.1, 0.12], [G, F * 0.6], [G * 0.8, F]], { seg: 10 });
var H = Math.max(2, Math.round(x.Galhos)) + (B === "vaso" ? 3 : 0);
for (var I = 0; I < H; I++) {
var J = (I / H) * Math.PI * 2 + C.entre(-0.3, 0.3), K = B === "vaso" ? C.entre(14, 30) : C.entre(18, 34), L = (D - F) * (B === "vaso" ? 0.85 : 0.7);
w.cil(h.CASCA, Math.cos(J) * G * 0.3, F - 0.05, Math.sin(J) * G * 0.3, G * 0.55, L, { r2: G * 0.22, seg: 6, rotZ: -Math.cos(J) * K, rotX: Math.sin(J) * K });
}
var M = F + (D - F) * (B === "vaso" ? 0.58 : (B === "redonda" ? 0.5 : 0.55));
if (B === "vaso") p(w, y, 0, M, 0, E * 0.8, (D - F) * 0.56, E * 0.8, Math.round(x.Densidade * 1.3), C, 8, 0.8);
else if (B === "redonda") p(w, y, 0, M, 0, E * 1.05, (D - F) * 0.42, E * 1.05, Math.round(x.Densidade * 1.2), C, 10, 1.15);
else p(w, y, 0, M, 0, E, (D - F) * 0.5, E, Math.round(x.Densidade * 1.6), C, 10);
if (x.Florada) q(w, z, 0, M, 0, E * 0.95, (D - F) * 0.46, E * 0.95, A, C, 0.05);
}
var t = function (w, x, y) {
return [e("Altura", "comprimento", w, "Porte", j), e("Diametro_copa", "comprimento", x, "Porte"), e("Altura_tronco", "comprimento", y, "Porte", "Do solo à primeira bifurcação"), e("Diametro_tronco", "comprimento", 0.12, "Porte"),
e("Galhos", "inteiro", 3, "Porte"), e("Densidade", "inteiro", 14, "Construção", "Massas de folhagem (mais = copa mais cheia e mais pesada)"), e("Florada", "simnao", true, "Construção", "Mostra a florada da estação"), e("Semente", "inteiro", 7, "Construção", "", "instancia")];
};
m({
id: "ra-pais-reseda", fonteGeral: "Ficha de arborização urbana da Diputación de Cádiz (Lagerstroemia indica): 2 a 3,5 m, máximo 6 m, copa arredondada; texto argentino cita até 5 m. O diâmetro de copa dos tipos (2,00 a 4,20 m) não foi achado em fonte: é premissa de projeto. Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Resedá (Lagerstroemia indica)", descricao: "Árvore pequena de copa arredondada e tronco liso, com florada rosa-lilás no verão. Boa para calçada e jardim residencial.",
parametros: t(4.50, 3.20, 1.40),
tipos: [f("r30", "Muda 3,00 m", { Altura: 3.00, Diametro_copa: 2.00, Altura_tronco: 1.10, Densidade: 10 }), f("r45", "Adulta 4,50 m", {}), f("r60", "Adulta 6,00 m", { Altura: 6.00, Diametro_copa: 4.20, Altura_tronco: 1.80, Diametro_tronco: 0.18, Densidade: 18 })],
gerar: function (w, x) { s(w, x, [h.F2, h.F1, h.F2, h.F3], h.LILAS, 34, "redonda"); },
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro_copa / 2 }], tronco: [{ x: 0, z: 0, r: w.Diametro_tronco / 2 }] }; }
});
m({
id: "ra-pais-ipe-jardim", fonteGeral: "Artigo acadêmico brasileiro (Redalyc, enraizamento de estacas de Tecoma stans): 5 a 7 m; herbário do Jardim Botânico de Nova York, exemplar do Rio de Janeiro: arbusto de cerca de 4 m. O mesmo artigo cita resolução estadual que trata a espécie como invasora nociva: conferir a legislação local antes de especificar. O diâmetro de copa dos tipos é premissa de projeto. Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Ipê-de-jardim (Tecoma stans)", descricao: "Árvore pequena de várias hastes e folhagem verde-clara com cachos de flores amarelas. Pleno sol; muito usada em jardim residencial.",
parametros: t(4.00, 2.80, 1.00),
tipos: [f("i25", "Muda 2,50 m", { Altura: 2.50, Diametro_copa: 1.60, Altura_tronco: 0.70, Densidade: 9 }), f("i40", "Adulta 4,00 m", {}), f("i50", "Adulta 5,00 m", { Altura: 5.00, Diametro_copa: 3.60, Altura_tronco: 1.30, Densidade: 16 })],
gerar: function (w, x) { s(w, x, [h.F3, h.F2, h.F3], h.AMARELA, 40, "vaso"); },
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro_copa / 2 }], tronco: [{ x: 0, z: 0, r: w.Diametro_tronco / 2 }] }; }
});
m({
id: "ra-pais-moreia", fonteGeral: "Ficha de viveiro da Prefeitura de São Paulo (Dietes bicolor): 50 a 70 cm; NParks de Singapura: 60 a 80 cm; viveiro irlandês: 60 cm de folhagem e 80 cm até a flor, espalhamento de 50 a 60 cm. Os tipos de 0,60, 0,80 e 1,00 m ficam na faixa das fontes (o de 1,00 m é o limite superior). Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Moreia (Dietes bicolor)", descricao: "Touceira de folhas em lâmina eretas, verde-acinzentadas, com flores amarelo-claras. Pleno sol; rústica, comum em canteiros de entrada.",
parametros: [e("Altura", "comprimento", 0.80, "Porte", j), e("Diametro", "comprimento", 0.70, "Porte"), e("Folhas", "inteiro", 22, "Porte"), e("Florada", "simnao", true, "Construção"), e("Semente", "inteiro", 2, "Construção", "", "instancia")],
tipos: [f("m60", "Touceira 0,60 m", { Altura: 0.60, Diametro: 0.50, Folhas: 16 }), f("m80", "Touceira 0,80 m", {}), f("m100", "Touceira 1,00 m", { Altura: 1.00, Diametro: 0.90, Folhas: 30 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = Math.max(5, Math.round(x.Folhas)), A = x.Altura, B = x.Diametro / 2;
for (var C = 0; C < z; C++) {
var D = 360 * C / z + y.entre(-18, 18), E = y.entre(0.02, B * 0.35);
w.lamina(h.F2, Math.cos(D * Math.PI / 180) * E, 0, Math.sin(D * Math.PI / 180) * E, A * y.entre(0.8, 1.15), 0.028, { rotY: D, inclina: y.entre(68, 84), curva: y.entre(20, 52), seg: 5, esp: 0.003, perfil: [0.9, 1, 0.9, 0.7, 0.45, 0.2] });
}
if (x.Florada) for (var F = 0; F < 4; F++) { var G = y() * 6.28, H = y() * B * 0.5; w.cil(h.F2, Math.cos(G) * H, 0, Math.sin(G) * H, 0.004, A * 1.1, { seg: 5 }); w.elipsoide(h.AMARELA, Math.cos(G) * H, A * 1.1, Math.sin(G) * H, 0.035, 0.012, 0.035, { seg: 7, aneis: 3 }); }
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro / 2, estilo: "arbusto" }], tronco: [] }; }
});
m({
id: "ra-pais-agapanto", fonteGeral: "Pacific Bulb Society e Operation Wildflower (Agapanthus africanus): 25 a 70 cm; folhas em fita de cerca de 35 cm. As alturas de haste floral dos tipos não foram achadas em fonte numérica. Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Agapanto (Agapanthus africanus)", descricao: "Touceira de folhas em fita arqueadas e hastes florais altas com umbelas azul-violeta. Meia-sombra ou sol; clássico de borda de canteiro.",
parametros: [e("Altura", "comprimento", 0.50, "Porte", "Altura das folhas. " + j), e("Altura_flor", "comprimento", 0.90, "Porte", "Altura das hastes florais"), e("Diametro", "comprimento", 0.60, "Porte"), e("Folhas", "inteiro", 16, "Porte"), e("Hastes_florais", "inteiro", 5, "Porte"), e("Semente", "inteiro", 4, "Construção", "", "instancia")],
tipos: [f("g1", "Touceira média", {}), f("g2", "Touceira pequena", { Altura: 0.35, Altura_flor: 0.65, Diametro: 0.40, Folhas: 10, Hastes_florais: 3 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = Math.round(x.Folhas), A = x.Diametro / 2;
for (var B = 0; B < z; B++) w.lamina(h.F1, 0, 0, 0, x.Altura * y.entre(1.0, 1.5), 0.035, { rotY: 360 * B / z + y.entre(-14, 14), inclina: y.entre(48, 72), curva: y.entre(55, 90), seg: 6, esp: 0.003, perfil: [0.8, 1, 1, 0.9, 0.7, 0.3] });
for (var C = 0; C < Math.round(x.Hastes_florais); C++) {
var D = y() * 6.28, E = y.entre(0, A * 0.55), F = Math.cos(D) * E, G = Math.sin(D) * E, H = x.Altura_flor * y.entre(0.85, 1.0);
w.cil(h.F2, F, 0, G, 0.005, H, { r2: 0.0035, seg: 5 });
w.elipsoide(h.AZUL, F, H + 0.04, G, 0.075, 0.06, 0.075, { seg: 9, aneis: 5 });
}
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro / 2, estilo: "arbusto" }], tronco: [] }; }
});
m({
id: "ra-pais-clusia", fonteGeral: "Herbário do Jardim Botânico de Nova York (Clusia fluminensis, Serra de Piaba, RJ): cerca de 5 m, muito ramificada desde a base; site de jardinagem: até 6 m; a altura da cerca viva é a da poda. Os tipos de 1,50, 2,00 e 2,50 m são alturas de cerca podada. Consultada em 28/10/2026; fonte secundária (a busca não achou Lorenzi, Flora do Brasil nem Embrapa com o porte). Conferir a muda comprada.", nome: "Clúsia (Clusia fluminensis) — cerca viva", descricao: "Cerca viva densa de folhas grossas e verde-escuras, em trecho por comprimento. Usada para fechar divisa e dar privacidade; poda a 1,50 a 2,50 m.",
parametros: [e("Comprimento", "comprimento", 2.00, "Porte", "Comprimento do trecho de cerca viva"), e("Altura", "comprimento", 2.00, "Porte", j), e("Largura", "comprimento", 0.80, "Porte", "Espessura da cerca"), e("Semente", "inteiro", 9, "Construção", "", "instancia")],
tipos: [f("c15", "Cerca 1,50 m de altura", { Altura: 1.50, Largura: 0.70 }), f("c20", "Cerca 2,00 m de altura", {}), f("c25", "Cerca 2,50 m de altura", { Altura: 2.50, Largura: 0.90 })],
unidade: "m", quantidade: "Comprimento", quantDesc: "Cerca viva de clúsia",
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = x.Comprimento, A = x.Altura, B = x.Largura;
w.caixaR(h.F1, 0, 0.25, 0, z, A - 0.3, B * 0.7, Math.min(0.18, B / 4), { k: 1 });
var C = Math.max(10, Math.round(z / 0.09 * (A / 0.9)));
for (var D = 0; D < C; D++) {
var E = y(), F = y.entre(-z / 2, z / 2), G = y.entre(0.1, 0.17), H, I;
if (E < 0.4) { H = y.entre(0.35, A - 0.1); I = B * 0.4; } else if (E < 0.8) { H = y.entre(0.35, A - 0.1); I = -B * 0.4; } else { H = A - 0.08; I = y.entre(-B * 0.35, B * 0.35); }
w.elipsoide(D % 3 === 0 ? h.F2 : h.F1, F, H, I, G, G * 0.8, G, { seg: 8, aneis: 4 });
}
w.caixa(h.TERRA, 0, 0, 0, z + 0.1, 0.04, B + 0.1);
},
simbolo: function (w) { return { faixa: { x: 0, z: 0, larg: w.Comprimento, prof: w.Largura * 0.9, trama: "cruzada", passo: 0.2 } }; }
});
function u(w, x, y, z, A) {
var B = c.sorteio(x.Semente), C = x.Largura, D = x.Profundidade, E = x.Espessura;
w.caixaR(h.TERRA, 0, 0, 0, C, 0.02, D, 0.004, { k: 1 });
w.caixaR(y, 0, 0.02, 0, C - 0.004, E, D - 0.004, Math.min(0.012, E), { k: 1 });
var F = C * D, G = i(Math.round(F * (A ? 12 : 14)), 12, 160);
for (var H = 0; H < G; H++) {
var I = B.entre(-C / 2 + 0.05, C / 2 - 0.05), J = B.entre(-D / 2 + 0.05, D / 2 - 0.05);
if (A) w.elipsoide(H % 6 === 0 ? h.F3 : z, I, 0.02 + E + 0.006, J, 0.05, 0.008, 0.045, { seg: 6, aneis: 3, rotY: B() * 180 });
else w.cil(z, I, 0.02 + E - 0.004, J, 0.03, 0.07, { r2: 0.002, seg: 4, semTampa: true, rotX: B.entre(-12, 12), rotZ: B.entre(-12, 12) });
}
return B;
}
var v = function () { return [e("Largura", "comprimento", 2.00, "Dimensões", "Largura do canteiro/gramado"), e("Profundidade", "comprimento", 3.00, "Dimensões"), e("Espessura", "comprimento", 0.04, "Dimensões", "Altura da folhagem sobre o solo"), e("Semente", "inteiro", 1, "Construção", "", "instancia")]; };
m({
id: "ra-pais-grama-esmeralda", nome: "Grama esmeralda (Zoysia japonica) — piso", descricao: "Gramado em placas (piso verde-médio fino): retângulo por largura × profundidade, com tufos sobre o solo. Quantitativo em m².",
parametros: v(), unidade: "m2", quantidade: "Largura * Profundidade", quantDesc: "Grama esmeralda em placas",
tipos: [f("g23", "2 × 3 m", {}), f("g44", "4 × 4 m", { Largura: 4, Profundidade: 4 }), f("g1", "1 × 1 m", { Largura: 1, Profundidade: 1 })],
gerar: function (w, x) { u(w, x, h.GRAMA1, h.GRAMA1, false); },
simbolo: function (w) { return { faixa: { x: 0, z: 0, larg: w.Largura, prof: w.Profundidade, trama: true } }; }
});
m({
id: "ra-pais-grama-amendoim", nome: "Grama-amendoim (Arachis repens) — forração", descricao: "Forração rasteira de folhas arredondadas com florzinha amarela, para canteiro de sol ou meia-sombra. Quantitativo em m².",
parametros: v().concat([e("Florada", "simnao", true, "Construção")]), unidade: "m2", quantidade: "Largura * Profundidade", quantDesc: "Forração de grama-amendoim",
tipos: [f("a23", "2 × 3 m", {}), f("a11", "1 × 1 m", { Largura: 1, Profundidade: 1 }), f("a05", "0,5 × 3 m (borda)", { Largura: 0.5, Profundidade: 3 })],
gerar: function (w, x) { var y = u(w, x, h.GRAMA2, h.F2, true); if (x.Florada) for (var z = 0; z < Math.max(4, Math.round(x.Largura * x.Profundidade * 5)); z++) w.elipsoide(h.AMARELA, y.entre(-x.Largura / 2 + 0.05, x.Largura / 2 - 0.05), 0.02 + x.Espessura + 0.01, y.entre(-x.Profundidade / 2 + 0.05, x.Profundidade / 2 - 0.05), 0.012, 0.008, 0.012, { seg: 5, aneis: 3 }); },
simbolo: function (w) { return { faixa: { x: 0, z: 0, larg: w.Largura, prof: w.Profundidade, trama: "cruzada" } }; }
});
m({
id: "ra-pais-vaso", nome: "Vaso cerâmico com planta", descricao: "Vaso de cerâmica de boca larga com terra e planta: folhagem larga ('folhagem') ou folhas eretas em espada ('espada'). Para varanda, entrada e área gourmet.",
parametros: [e("Diametro", "comprimento", 0.40, "Dimensões", "Diâmetro da boca. " + j), e("Altura_vaso", "comprimento", 0.42, "Dimensões"), e("Planta", "texto", "folhagem", "Construção", "folhagem ou espada"), e("Altura_planta", "comprimento", 0.70, "Dimensões", "Acima da boca do vaso"), e("Material", "material", "ceramica terracota", "Materiais", "ceramica terracota, louça branca ou cimento queimado"), e("Semente", "inteiro", 6, "Construção", "", "instancia")],
tipos: [f("v40", "Vaso Ø 40, folhagem", {}), f("v30", "Vaso Ø 30, espada", { Diametro: 0.30, Altura_vaso: 0.32, Planta: "espada", Altura_planta: 0.65 }), f("v60", "Vaso Ø 60, folhagem", { Diametro: 0.60, Altura_vaso: 0.60, Altura_planta: 1.10 }), f("v40b", "Vaso Ø 40 branco, espada", { Planta: "espada", Material: "louça branca", Altura_planta: 0.80 })],
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = x.Diametro / 2, A = x.Altura_vaso, B = String(x.Planta).toLowerCase() === "espada";
w.torno(x.Material, 0, 0, 0, [[z * 0.55, 0], [z * 0.7, 0.01], [z * 0.9, A * 0.5], [z, A * 0.92], [z * 1.04, A], [z * 0.96, A], [z * 0.92, A * 0.9]], { seg: 28 });
w.torno(h.TERRA, 0, A * 0.86, 0, [[z * 0.92, 0], [z * 0.9, A * 0.1], [0, A * 0.1]], { seg: 24 });
var C = B ? 14 : 12;
for (var D = 0; D < C; D++) {
var E = 360 * D / C + y.entre(-14, 14);
if (B) w.lamina(h.VAR, 0, A * 0.94, 0, x.Altura_planta * y.entre(0.7, 1.05), 0.07, { rotY: E, inclina: y.entre(74, 86), curva: y.entre(2, 12), seg: 5, perfil: [0.7, 1, 1, 0.9, 0.6, 0.15], esp: 0.006 });
else w.lamina(h.F2, 0, A * 0.94, 0, x.Altura_planta * y.entre(0.6, 0.95), 0.16, { rotY: E, inclina: y.entre(40, 66), curva: y.entre(35, 70), seg: 5, esp: 0.004 });
}
},
simbolo: function (w) { return { copa: [{ x: 0, z: 0, r: w.Diametro / 2 }], tronco: [] }; }
});
m({
id: "ra-pais-pedras", nome: "Pedras e seixos", descricao: "Leito de seixos rolados (modo 'seixo') ou pedras grandes isoladas (modo 'pedra') sobre a área indicada. Posições sorteadas pela semente, sem sobreposição vertical.",
parametros: [e("Modo", "texto", "seixo", "Construção", "seixo ou pedra"), e("Largura", "comprimento", 1.50, "Dimensões"), e("Profundidade", "comprimento", 1.00, "Dimensões"), e("Quantidade_pedras", "inteiro", 3, "Construção", "Só no modo pedra"), e("Pedra", "material", "pedra cinza", "Materiais", "pedra cinza ou seixo"), e("Semente", "inteiro", 8, "Construção", "", "instancia")],
tipos: [f("s", "Leito de seixos 1,50 × 1,00", {}), f("s2", "Leito de seixos 3,00 × 0,60 (faixa)", { Largura: 3.00, Profundidade: 0.60 }), f("p3", "3 pedras grandes", { Modo: "pedra", Largura: 1.60, Profundidade: 1.20 })],
unidade: "m2", quantidade: "Largura * Profundidade", quantDesc: "Leito de pedras ou seixos",
gerar: function (w, x) {
var y = c.sorteio(x.Semente), z = x.Largura, A = x.Profundidade, B = String(x.Modo).toLowerCase() === "pedra", C;
if (B) { var D = Math.max(1, Math.round(x.Quantidade_pedras)); for (C = 0; C < D; C++) { var E = y.entre(0.18, 0.34); w.pedra(x.Pedra, y.entre(-z / 2 + E, z / 2 - E), E * 0.45, y.entre(-A / 2 + E, A / 2 - E), E, E * 0.7, E * y.entre(0.75, 1.0), { semente: 3 + C, seg: 10, aneis: 5, rotY: y() * 180 }); } }
else {
w.caixaR(h.TERRA, 0, 0, 0, z, 0.025, A, 0.005, { k: 1 });
var F = i(Math.round(z * A * 70), 30, 150);
for (C = 0; C < F; C++) { var G = y.entre(0.025, 0.05); w.pedra(C % 5 === 0 ? h.PEDRA : h.SEIXO, y.entre(-z / 2 + G, z / 2 - G), 0.02 + G * 0.35, y.entre(-A / 2 + G, A / 2 - G), G, G * 0.55, G * y.entre(0.7, 1), { semente: 11 + C, seg: 6, aneis: 3, rotY: y() * 180 }); }
}
},
simbolo: function (w) { return String(w.Modo).toLowerCase() === "pedra" ? null : { faixa: { x: 0, z: 0, larg: w.Largura, prof: w.Profundidade, pontos: true } }; }
});
m({
id: "ra-pais-deck", nome: "Deck de madeira (piso)", descricao: "Deck de tábuas com junta, sobre barrotes de apoio. Tábua de 14 cm × 2,1 cm e junta de 7 mm são o padrão da RA, a conferir com a madeireira. Quantitativo em m² de deck.",
parametros: [e("Largura", "comprimento", 3.00, "Dimensões", "Ao longo de X"), e("Profundidade", "comprimento", 4.00, "Dimensões", "Ao longo de Z"), e("Altura", "comprimento", 0.15, "Dimensões", "Do piso/solo ao topo do deck", "instancia"), e("Largura_tabua", "comprimento", 0.14, "Dimensões", "Padrão RA, a conferir"), e("Espessura_tabua", "comprimento", 0.021, "Dimensões", "Padrão RA, a conferir"), e("Junta", "comprimento", 0.007, "Dimensões", "Padrão RA, a conferir"),
e("Sentido", "texto", "z", "Construção", "Sentido das tábuas: x ou z"), e("Madeira", "material", "madeira deck", "Materiais")],
tipos: [f("d34", "3 × 4 m", {}), f("d22", "2 × 2 m", { Largura: 2, Profundidade: 2 }), f("d46", "4 × 6 m", { Largura: 4, Profundidade: 6 })],
unidade: "m2", quantidade: "Largura * Profundidade", quantDesc: "Deck de madeira",
gerar: function (w, x) {
var y = x.Largura, z = x.Profundidade, A = x.Altura, B = x.Espessura_tabua, C = x.Largura_tabua, D = x.Junta, E = String(x.Sentido).toLowerCase() === "x";
var F = E ? z : y, G = E ? y : z, H = Math.max(1, Math.min(160, Math.floor((F + D) / (C + D))));
var I = A - B, J = 0.05, K = Math.max(2, Math.ceil(G / 0.5) + 1);
for (var L = 0; L < K; L++) {
var M = -G / 2 + J / 2 + (G - J) * L / (K - 1);
if (E) w.caixa(x.Madeira, M, Math.max(0, I - J), 0, J, J, z - 0.04); else w.caixa(x.Madeira, 0, Math.max(0, I - J), M, y - 0.04, J, J);
}
var N = H * C + (H - 1) * D;
for (var O = 0; O < H; O++) {
var P = -N / 2 + C / 2 + O * (C + D);
if (E) w.caixa(x.Madeira, 0, I, P, y, B, C); else w.caixa(x.Madeira, P, I, 0, C, B, z);
}
}
});
m({
id: "ra-pais-pergolado", nome: "Pergolado de madeira (vigas e ripas)", descricao: "Pergolado de pilares, duas vigas principais e ripas transversais. Seções e espaçamento são padrão da RA (a verificar no cálculo estrutural da madeira); para lista de corte use a carpintaria do módulo de marcenaria.",
parametros: [e("Largura", "comprimento", 4.00, "Dimensões", "Ao longo de X"), e("Profundidade", "comprimento", 3.00, "Dimensões", "Ao longo de Z"), e("Altura", "comprimento", 2.60, "Dimensões", "Do piso ao topo das ripas"), e("Pilares", "inteiro", 4, "Construção", "4 ou 6"), e("Pilar_lado", "comprimento", 0.15, "Dimensões", "Padrão RA, a conferir"),
e("Viga_b", "comprimento", 0.06, "Dimensões", "Padrão RA, a conferir"), e("Viga_h", "comprimento", 0.20, "Dimensões", "Padrão RA, a conferir"), e("Ripa_b", "comprimento", 0.05, "Dimensões", "Padrão RA, a conferir"), e("Ripa_h", "comprimento", 0.10, "Dimensões", "Padrão RA, a conferir"), e("Espacamento_ripas", "comprimento", 0.30, "Dimensões", "Entre eixos das ripas"),
e("Balanco", "comprimento", 0.30, "Dimensões", "Balanço das vigas e ripas além dos pilares"), e("Madeira", "material", "madeira escura", "Materiais")],
tipos: [f("g43", "4 × 3 m, 4 pilares", {}), f("g63", "6 × 3 m, 6 pilares", { Largura: 6, Pilares: 6 }), f("g33", "3 × 3 m, 4 pilares", { Largura: 3 })],
gerar: function (w, x) {
var y = x.Largura, z = x.Profundidade, A = x.Altura, B = x.Pilar_lado, C = x.Viga_b, D = x.Viga_h, E = x.Ripa_b, F = x.Ripa_h, G = x.Balanco, H = x.Madeira;
var I = Math.round(x.Pilares) >= 6 ? [-y / 2, 0, y / 2] : [-y / 2, y / 2], J = A - F - D;
I.forEach(function (M) { [-z / 2, z / 2].forEach(function (N) { w.caixa(H, M, 0, N, B, J, B); }); });
[-z / 2, z / 2].forEach(function (M) { w.caixa(H, 0, J, M, y + 2 * G, D, C); });
var K = Math.max(2, Math.floor((y + 2 * G) / x.Espacamento_ripas) + 1);
for (var L = 0; L < K; L++) w.caixa(H, -y / 2 - G + E / 2 + (y + 2 * G - E) * L / (K - 1), A - F, 0, E, F, z + 2 * G);
}
});
d.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
