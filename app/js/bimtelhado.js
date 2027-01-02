/*RA:0a4c49aeb70ce70c8e7ca7034a2e2667:a62ac235f779d2259023640b2ca06d19*/
(function (a) {
"use strict";
function b(ab, bb) {
if (a[ab]) return a[ab];
if (typeof require === "function") { try { return require(bb); } catch (cb) {} }
return null;
}
function c(ab, bb) { if (ab == null || ab === "") return bb; var cb = Number(ab); return isFinite(cb) ? cb : bb; }
function d(ab) { return typeof ab === "number" && isFinite(ab); }
function e() { return b("BimTelhadoForma", "./bimtelhadoforma.js"); }
function f(ab) { return Array.isArray(ab) ? ab : []; }
function g(ab) { return ab == null ? "" : String(ab); }
function h(ab) { return Math.round(ab * 100) / 100; }
function i(ab) { return Math.round(ab * 10000) / 10000; }
function j(ab) { return Math.round(ab * 1e6) / 1e6; }
function k(ab) { return ab == null ? ab : JSON.parse(JSON.stringify(ab)); }
function l(ab, bb) { return !!ab && Object.prototype.hasOwnProperty.call(ab, bb); }
function m(ab) { return !!ab && typeof ab === "object" && !Array.isArray(ab); }
var n = [
{ id: "generico-8", rotulo: "Telhado genérico 8 cm", camadas: [{ rotulo: "Telhamento", material: "Telha cerâmica", e: 0.08 }] },
{ id: "fibrocimento-6", rotulo: "Telha de fibrocimento 6 mm", camadas: [{ rotulo: "Telha de fibrocimento", material: "Fibrocimento", e: 0.006 }] },
{ id: "termoacustica-30", rotulo: "Telha termoacústica 30 mm", camadas: [{ rotulo: "Telha termoacústica", material: "Aço e EPS", e: 0.03 }] },
{ id: "sanduiche-tp40-eps30-madeira", rotulo: "Telha sanduíche trapezoidal TP40, EPS 30 mm, face inferior efeito madeira",
camadas: [{ rotulo: "Chapa de aço superior pré-pintada (trapézio TP40)", material: "Aço galvalume pré-pintado", e: 0.00043 },
{ rotulo: "Núcleo isolante EPS 30 mm", material: "EPS", e: 0.03 },
{ rotulo: "Chapa inferior com acabamento efeito madeira", material: "Aço com acabamento efeito madeira", e: 0.00043 }] },
{ id: "sanduiche-tp40-pir30-madeira", rotulo: "Telha sanduíche trapezoidal, PIR 30 mm, face inferior efeito madeira",
camadas: [{ rotulo: "Chapa de aço superior pré-pintada (trapézio)", material: "Aço galvalume pré-pintado", e: 0.00043 },
{ rotulo: "Núcleo isolante PIR 30 mm", material: "PIR", e: 0.03 },
{ rotulo: "Chapa inferior com acabamento efeito madeira", material: "Aço com acabamento efeito madeira", e: 0.00043 }] }
];
var o = "Brasilit — Catálogo Técnico Ondulada (PDF público: aecweb.com.br/cls/catalogos/brasilit/ondulada.pdf)";
var p = "Brastelha — ficha do produto TP-40 EPS (brastelha.ind.br/produto/brastelha-tp-40-eps)";
var q = "Kingspan Isoeste — Isotelha Trapezoidal, Guia Rápido de Instalação v02 de 02/10/2025 (downloads.kingspan-isoeste.com.br)";
var r = {
"fibrocimento-6": {
familia: "fibrocimento", fabricante: "Brasilit", produto: "Telha Ondulada de fibrocimento 6 mm (sem amianto)",
pesoKgM2: 18, pesoFonte: o + ", p. 2: peso para cálculo de 6 mm = 18 kg/m² (inclui absorção de água, recobrimento e fixações)",
inclinacaoMinGraus: 5, inclinacaoMinPct: 8.7, inclinacaoRecomendadaGraus: 15,
inclinacaoFonte: o + ", p. 5: a partir de 5° (8,7%) para 6 e 8 mm; abaixo de 10° cuidados especiais; mais recomendada 15° (27%)",
larguraTotal: 1.10, larguraUtil: { "1/4 de onda": 1.05, "1 1/4 de onda": 0.87 }, larguraFonte: o + ", p. 3 (largura total 1100; útil 1050 ou 870 conforme o recobrimento lateral)",
comprimentos: [1.22, 1.53, 1.83, 2.13, 2.44, 3.05, 3.66], comprimentosFonte: o + ", p. 2 (6 mm, largura 1,10 m: de 1,22 a 3,66 m; a p. 4 traz também 0,91 m)",
pesoUnidadeKg: { "1.22": 16.3, "1.53": 20.4, "1.83": 24.4, "2.13": 28.4, "2.44": 32.5, "3.05": 40.7, "3.66": 48.8 },
vaoMaxEntreApoios: 1.69, vaoFonte: o + ", p. 4: vão livre máximo de 6 mm = 1,69 m, medido entre os eixos dos apoios",
apoiosPorComprimento: { "0.91": 2, "1.22": 2, "1.53": 2, "1.83": 2, "2.13": 3, "2.44": 3, "3.05": 3, "3.66": 3 },
apoiosFonte: o + ", p. 4 (nº de apoios por telha de 6 mm; 3,05 e 3,66 m também fixadas nos apoios intermediários)",
balanco: { semCalha: { min: 0.25, max: 0.40 }, comCalha: { min: 0.10, max: 0.25 } }, balancoFonte: o + ", p. 4 (beiral sem calha 25–40 cm; com calha 10–25 cm)",
apoioLarguraMinMm: 40, apoioFonte: o + ", p. 5: apoio de madeira, metal ou concreto com largura mínima de 40 mm, acompanhando o caimento",
recobrimento: [
{ deGraus: 5, ateGraus: 10, lateral: "1 1/4 de onda, ou 1/4 de onda com cordão de vedação", longitudinalMm: 250, longitudinalComCordaoMm: 140, rampaMaxM: 14 },
{ deGraus: 10, ateGraus: 15, lateral: "1/4 de onda", longitudinalMm: 200, longitudinalComCordaoMm: 140, rampaMaxM: null },
{ deGraus: 15, ateGraus: 75, lateral: "1/4 de onda", longitudinalMm: 140, longitudinalComCordaoMm: null, rampaMaxM: null }
],
recobrimentoFonte: o + ", p. 5, tabela Inclinação e Recobrimento (rampa máxima de 14 m só na faixa de 5° a 10°; nas outras, consultar o fabricante)",
cumeeiraSinapi: "94223", orcSinapi: { ateGraus10: "94210", acimaGraus10: "94207" }
},
"sanduiche-tp40-eps30-madeira": {
familia: "sanduiche", fabricante: "Brastelha (referência de catálogo do trapézio TP40 com EPS)", produto: "Telha sanduíche TP40, aço pré-pintado, núcleo EPS 30 mm",
nucleo: "EPS", nucleoMm: 30, larguraUtil: 0.98, larguraFonte: p,
pesoKgM2: null, pesoFonte: "não verificado: nenhuma ficha consultada traz o peso por m² (pedir ao fabricante)",
inclinacaoMinPct: 7, inclinacaoFonte: p + ": inclinação mínima 7%",
vaoMaxPorAco: { "0.43": 1.40, "0.50": 1.50, "0.65": 1.80 }, acoMm: 0.43, vaoMaxEntreApoios: 1.40,
vaoFonte: p + ": vão máximo entre terças (cobertura) 1400 mm com aço de 0,43 mm, 1500 mm com 0,50 mm, 1800 mm com 0,65 mm — a ficha ressalva que o vão depende de dimensionamento estrutural",
comprimentoMaxM: 12, comprimentoMinM: 2, comprimentoFonte: p + ": comprimento sob medida, de 2 a 12 m",
balanco: null, balancoFonte: "não verificado (a ficha não traz o balanço máximo do beiral)",
faceInferior: { acabamento: "efeito madeira", textura: "madeira", verificado: false, fonte: "não verificado: nenhum catálogo consultado traz face inferior com acabamento amadeirado — confirmar com o fabricante (pedido do projeto)" },
orcSinapi: { aproximado: "94216" }
},
"sanduiche-tp40-pir30-madeira": {
familia: "sanduiche", fabricante: "Kingspan Isoeste (Isotelha Trapezoidal PIR)", produto: "Telha sanduíche trapezoidal, aço pré-pintado, núcleo PIR 30 mm",
nucleo: "PIR", nucleoMm: 30, larguraUtil: 1.00, larguraFonte: "AECweb, ficha da Isotelha Trapezoidal PIR (aecweb.com.br/produto/isotelha-trapezoidal-pir/32149): largura útil 1000 mm; espessuras 20, 30, 50 mm (70 e 100 sob consulta)",
pesoKgM2: null, pesoFonte: "não verificado: o peso por m² da Isotelha Trapezoidal PIR não consta dos documentos consultados",
inclinacaoMinPct: 6, inclinacaoFonte: q + ", p. 1: inclinação mínima recomendada 6%",
comprimentoMaxAguaM: 20, comprimentoFonte: q + ", p. 1: comprimento máximo de água 20 m",
vaoMaxEntreApoios: null, vaoFonte: "não verificado: o guia traz distâncias (2,35 / 3,45 / 4,55 / 5,65 m) sem legenda no texto — pedir a tabela de vãos por carga ao fabricante",
balanco: null, balancoFonte: "não verificado",
faceInferior: { acabamento: "efeito madeira", textura: "madeira", verificado: false, fonte: "não verificado: o guia da Kingspan Isoeste cita acabamento interno em filme de alumínio branco ou aço galvalume pré-pintado, não madeira — confirmar com o fabricante" },
orcSinapi: { aproximado: "94216" }
}
};
var s = "data/telhado-catalogo.json (catálogo RA de 20/10/2026)";
var t = "Eternit — Catálogo Técnico Fibrocimento 2020/21, p. 34–41";
var u = "Tegula — Como instalar Telhas de Concreto Tegula (guia do fabricante: Peso e medidas; Sugestão de madeiramento; Normas para Projeto)";
var v = "Toptelha — ficha da Romana Eurotop (fabricante)";
var w = "Cláudio Vogel — ficha da Capa e Canal (fonte SECUNDÁRIA: republicação em portal)";
var x = "Faulim — ficha da Portuguesa impermeabilizada (fonte SECUNDÁRIA: AECweb)";
var y = "Kingspan Isoeste — Manual de Instalação Telha Standard TP-40, versão 09 (09/02/2024) e tabela de vãos";
var z = "Kingspan Isoeste — Catálogo de Produtos, PDF p. 12 (impressa 22–23), Isotelha Trapezoidal PIR AP";
var A = "CAIXA — SINAPI Caderno Técnico Telhamento para Cobertura (06/2026)";
var B = [
{ id: "fc-eternit-ondulada-6mm", rotulo: "Fibrocimento ondulada 6 mm (Eternit)", camadas: [{ rotulo: "Telha ondulada de fibrocimento 6 mm", material: "Fibrocimento", e: 0.006 }],
telha: { familia: "fibrocimento", forma: "ondulada", fabricante: "Eternit", produto: "Telha ondulada de fibrocimento 6 mm",
pesoKgM2: 18, pesoFonte: t, inclinacaoMinPct: 9, inclinacaoFonte: t + ": mínimo 5° (9%); melhor aproveitamento 15° (27%)",
vaoMaxEntreApoios: 1.69, vaoFonte: t + ": vão máximo entre apoios 1,69 m", larguraUtilM: 1.05, larguraFonte: t,
comprimentos: [1.22, 1.53, 1.83, 2.13, 2.44, 3.05, 3.66], comprimentosFonte: t,
recobLongPorGraus: [{ ate: 10, m: 0.25 }, { ate: 15, m: 0.20 }, { ate: 90, m: 0.14 }], recobFonte: t + " (25 cm de 5° a 10°, 20 cm de 10° a 15°, 14 cm acima)",
balanco: { semCalha: { min: 0.25, max: 0.40 }, comCalha: { min: 0.10, max: 0.25 } }, balancoFonte: t + " p. 36",
perfil: { passo: 0.177, altura: 0.057, esp: 0.006, fonte: t },
fixacao: { texto: "parafuso rosca soberba Ø8 mm galvanizado com arruela e conjunto de vedação (apoio de madeira) ou gancho com rosca Ø8 mm (apoio metálico); 2ª e 5ª crista", porTelhaPorApoio: 2,
fonte: t + " (2 por telha por apoio nas telhas de periferia; o gerador aplica a todas — na dúvida, o mais alto)" },
orcSinapi: { ateGraus10: "94210", acimaGraus10: "94207" } } },
{ id: "fc-eternit-ondulada-8mm", rotulo: "Fibrocimento ondulada 8 mm (Eternit)", camadas: [{ rotulo: "Telha ondulada de fibrocimento 8 mm", material: "Fibrocimento", e: 0.008 }],
telha: { familia: "fibrocimento", forma: "ondulada", fabricante: "Eternit", produto: "Telha ondulada de fibrocimento 8 mm",
pesoKgM2: 24, pesoFonte: t, inclinacaoMinPct: 9, inclinacaoFonte: t + ": mínimo 5° (9%)",
vaoMaxEntreApoios: 1.99, vaoFonte: t + ": vão máximo entre apoios 1,99 m", larguraUtilM: 1.05, larguraFonte: t,
comprimentos: [1.22, 1.53, 1.83, 2.13, 2.44, 3.05, 3.66], comprimentosFonte: t,
recobLongPorGraus: [{ ate: 10, m: 0.25 }, { ate: 15, m: 0.20 }, { ate: 90, m: 0.14 }], recobFonte: t,
balanco: { semCalha: { min: 0.25, max: 0.40 }, comCalha: { min: 0.10, max: 0.25 } }, balancoFonte: t + " p. 36",
perfil: { passo: 0.177, altura: 0.059, esp: 0.008, fonte: t },
fixacao: { texto: "parafuso rosca soberba Ø8 mm galvanizado com vedação, ou gancho com rosca Ø8 mm; 2ª e 5ª crista", porTelhaPorApoio: 2, fonte: t } } },
{ id: "cer-romana-eurotop-toptelha", rotulo: "Cerâmica romana Eurotop (Toptelha)", camadas: [{ rotulo: "Telha cerâmica romana", material: "Telha cerâmica", e: 0.015 }],
telha: { familia: "ceramica", forma: "romana", fabricante: "Toptelha", produto: "Telha cerâmica Romana Eurotop",
pesoKgM2: null, pesoFonte: "não verificado (" + s + ": a ficha não traz kg/m²)", inclinacaoMinPct: 30, inclinacaoFonte: v + ": inclinação mínima 30%",
vaoMaxEntreApoios: null, vaoFonte: "não se aplica (telha sobre ripas)", pecasM2: 13.4, comprimentoPeca: 0.445,
galga: { m: 0.382, fonte: v + ": galga máxima 38,2 cm (o gerador usa a máxima)" }, larguraUtilM: null,
perfil: { passo: 0.215, altura: 0.06, esp: 0.015, partida: true, fonte: "valor de partida — conferir: a ficha não traz o perfil (só o desenho no 3D)" },
fixacao: { texto: "pré-furo traseiro; amarração com arame de cobre/galvanizado ou prego, conforme a ficha", porTelhaPorApoio: null, fonte: v, partida: true } } },
{ id: "cer-portuguesa-faulim", rotulo: "Cerâmica portuguesa (Faulim)", camadas: [{ rotulo: "Telha cerâmica portuguesa", material: "Telha cerâmica", e: 0.015 }],
telha: { familia: "ceramica", forma: "romana", fabricante: "Faulim", produto: "Telha cerâmica Portuguesa impermeabilizada",
pesoKgM2: null, pesoFonte: "não verificado", inclinacaoMinPct: null, inclinacaoFonte: "não verificado: a ficha da Faulim não traz a inclinação mínima — valor de partida 30% (inclinação de aferição do SINAPI, não é o mínimo do fabricante)",
inclinacaoPartidaPct: 30, vaoMaxEntreApoios: null, vaoFonte: "não se aplica (telha sobre ripas)", pecasM2: 16, comprimentoPeca: null,
galga: { m: 0.33, minima: true, fonte: x + ": galga mínima 33 cm (o gerador põe as ripas NA galga a partir do beiral; a fiada da cumeeira é a ajustada)" },
perfil: { passo: 0.205, altura: 0.06, esp: 0.015, partida: true, fonte: "valor de partida — conferir: a ficha não traz o perfil" },
fixacao: { texto: "sem dado de fixação na ficha", porTelhaPorApoio: null, fonte: x, partida: true } } },
{ id: "cer-capa-canal-vogel", rotulo: "Cerâmica capa e canal (Cláudio Vogel)", camadas: [{ rotulo: "Telha cerâmica capa e canal", material: "Telha cerâmica", e: 0.015 }],
telha: { familia: "ceramica", forma: "capa-canal", fabricante: "Cláudio Vogel", produto: "Telha cerâmica Capa e Canal (colonial)",
pesoKgM2: null, pesoFonte: "não verificado", inclinacaoMinPct: 36, inclinacaoFonte: w + ": inclinação mínima 36%",
vaoMaxEntreApoios: null, vaoFonte: "não se aplica (telha sobre ripas)", pecasM2: 21, comprimentoPeca: 0.505,
galga: { m: 0.405, partida: true, fonte: "DERIVADO pela RA — conferir: comprimento 50,5 cm (" + w + ") − recobrimento mínimo de 10 cm (" + A + ", p. 23)" },
perfil: { passo: 0.24, altura: 0.08, esp: 0.015, partida: true, fonte: "valor de partida — conferir: a ficha não traz o perfil" },
fixacao: { texto: "beirais sem forro: primeiras fiadas amarradas às ripas com arame recozido galvanizado (" + A + ", p. 23)", porTelhaPorApoio: null, fonte: A, partida: true } } },
{ id: "con-tradicao-tegula", rotulo: "Concreto Tradição (Tegula)", camadas: [{ rotulo: "Telha de concreto", material: "Telha de concreto", e: 0.015 }],
telha: { familia: "concreto", forma: "romana", fabricante: "Tegula (Eternit)", produto: "Telha de concreto Tegula — perfil Tradição",
pesoKgM2: 48, pesoFonte: u + ": peso seco 48 kg/m² (molhado 53)", inclinacaoMinPct: 30, inclinacaoFonte: u + ": mínimo 30% até pano de 7 m (32% até 8 m, 36% até 9 m, 38% até 10 m, 42% até 11 m, 50% até 14 m)",
rampaPorInclinacao: [{ pct: 30, ateM: 7 }, { pct: 32, ateM: 8 }, { pct: 36, ateM: 9 }, { pct: 38, ateM: 10 }, { pct: 42, ateM: 11 }, { pct: 50, ateM: 14 }],
vaoMaxEntreApoios: null, vaoFonte: "não se aplica (telha sobre ripas)", pecasM2: 10.4, comprimentoPeca: 0.42, larguraUtilM: 0.30,
galga: { m: 0.32, fonte: u + ": galga até 32 cm (nunca maior)" }, tercaMaxM: 1.5, tercaFonte: u + ": terças no máximo a 1,50 m", caibroM: 0.55, caibroFonte: u + ": caibros 5×6 a cada 50–60 cm",
perfil: { passo: 0.30, altura: 0.035, esp: 0.015, partida: true, fonte: "largura útil 30 cm (" + u + "); altura do perfil: valor de partida — conferir" },
fixacao: { texto: "amarrar todas as telhas acima de 96% (fio de cobre ou arame galvanizado nº 18 pelo pré-furo); em região de vento/litoral, fixar as telhas do beiral sem forro", porTelhaPorApoio: null, fonte: u, partida: true } } },
{ id: "kingspan-isoeste-tp40", rotulo: "Metálica trapezoidal TP-40 0,43 mm (Kingspan Isoeste)", camadas: [{ rotulo: "Telha de aço trapezoidal TP-40", material: "Aço galvalume pré-pintado", e: 0.00043 }],
telha: { familia: "metalica", forma: "trapezoidal", fabricante: "Kingspan Isoeste", produto: "Telha metálica trapezoidal TP-40, aço 0,43 mm",
pesoKgM2: 4.13, pesoFonte: y, inclinacaoMinPct: 8, inclinacaoFonte: y + ": inclinação mínima 8%",
vaoMaxEntreApoios: 2.2, vaoFonte: y + ": 0,43 mm, 3 apoios, cobertura L/120 — 2,20 m admite 94 kgf/m² (2,40 m só 78). A CARGA de 80 kgf/m² que escolhe a linha é VALOR DE PARTIDA — conferir com a carga do projeto (vento NBR 6123)",
vaoPartida: true, larguraUtilM: 0.98, larguraFonte: y, comprimentoMaxM: 12, comprimentoFonte: y + " (sob medida)",
balanco: { semCalha: { min: 0, max: 0.20 }, comCalha: { min: 0, max: 0.20 } }, balancoFonte: y + ": beiral máximo 200 mm",
recobLongM: 0.20, recobFonte: "valor de partida — conferir (transpasse não lido no manual)",
perfil: { passo: 0.196, altura: 0.036, crista: 0.032, esp: 0.00043, fonte: y + " (passo 196, crista 32, altura 36 mm)" },
fixacao: { texto: "parafuso autobrocante PB12-14×3/4\" P3 com arruela vedante, na onda baixa; costura PB1/4-14×7/8\" a cada 500 mm na onda alta", porTelhaPorApoio: 3, costuraM: 0.5, fonte: y } } },
{ id: "kingspan-isotelha-trapezoidal-pir-ap", rotulo: "Sanduíche trapezoidal PIR 30 mm (Kingspan Isotelha)", camadas: [
{ rotulo: "Chapa de aço superior pré-pintada (trapézio)", material: "Aço galvalume pré-pintado", e: 0.0005 },
{ rotulo: "Núcleo isolante PIR AP 30 mm", material: "PIR", e: 0.03 },
{ rotulo: "Chapa inferior de aço 0,43 mm", material: "Aço galvalume pré-pintado", e: 0.00043 }],
telha: { familia: "sanduiche", forma: "trapezoidal", fabricante: "Kingspan Isoeste", produto: "Isotelha Trapezoidal PIR AP 30 mm, aço/aço 0,50/0,43",
nucleoMm: 30, pesoKgM2: 9.69, pesoFonte: z + ": 9,69 kg/m² (aço/aço 0,50/0,43, núcleo 30 mm)", inclinacaoMinPct: 6, inclinacaoFonte: z + ": inclinação mínima recomendada 6% (água até 20 m)",
comprimentoMaxAguaM: 20, comprimentoMaxM: 12, comprimentoFonte: z + ": peça de 2,5 a 12 m; água até 20 m",
vaoMaxEntreApoios: 2.6, vaoFonte: z + ": núcleo 30 mm, 3 ou mais apoios, 80 kgf/m², flecha L/180 — 2,60 m (valor impresso)",
larguraUtilM: 1.0, larguraFonte: z, balanco: { semCalha: { min: 0, max: 0.30 }, comCalha: { min: 0, max: 0.30 } }, balancoFonte: z + ": balanço longitudinal 30 cm",
recobLongM: 0.25, recobFonte: z + ": transpasse padrão 250 mm",
perfil: { passo: 0.25, altura: 0.03, crista: 0.04, esp: 0.0005, partida: true, fonte: "valor de partida — conferir: as cotas do trapézio não têm legenda no catálogo" },
fixacao: { texto: "parafuso autobrocante PB12-1/4-14 (120 mm para núcleo 30) com arruela vedante, no alto do trapézio; transpasse: 2 parafusos de costura", porTelhaPorApoio: 2, fonte: z } } }
];
var C = "Onduline — Ficha Técnica Onduline Clássica (19/09/2023) e Filipeta telhas grandes (03/2025)";
var D = "Brasilit — Guia Técnico de Montagem Telha Shingle XT25 AR (catálogo 09/2010, p. 3–6; cópia no AECweb) e página do produto no AECweb (fonte SECUNDÁRIA para pacote, peso e inclinação)";
B.push(
{ id: "eco-onduline-classica", rotulo: "Ecológica Onduline Clássica 2,00 × 0,95 m", camadas: [{ rotulo: "Telha ecológica fibroasfáltica (celulose e betume) 3 mm", material: "Fibra vegetal e betume", e: 0.003 }],
telha: { familia: "ecologica", forma: "ondulada", fabricante: "Onduline", produto: "Telha ecológica Onduline Clássica 2,00 × 0,95 m",
pesoKgM2: 3.4, pesoFonte: C + ": 3,4 kg/m² (a filipeta de 2025 diz 3,2)", inclinacaoMinPct: 18, inclinacaoFonte: C + ": inclinação mínima 10° (18%)",
vaoMaxEntreApoios: 0.46, vaoFonte: C + ": distância entre apoios (centro a centro) 46 cm, 5 apoios por telha de 2,00 m",
galga: { m: 0.46, fonte: C + ": apoios (ripas) a 46 cm de centro a centro" },
ripaSecao: { b: 0.05, h: 0.025, rot: "Ripa 2,5×5 cm (apoio da Onduline)", fonte: C + ": largura mínima dos apoios 5,0 × 2,5 cm" },
larguraUtilM: 0.855, larguraFonte: "DERIVADO pela RA — conferir: largura 0,95 m − recobrimento lateral de 1 onda (95 mm) (" + C + ")",
comprimentos: [2.0], comprimentosFonte: C, recobLongM: 0.16, recobFonte: C + ": recobrimento longitudinal 16 cm",
perfil: { passo: 0.095, altura: 0.038, esp: 0.003, fonte: C + " (10 ondas, passo 95 mm, altura 38 mm)" },
fixacao: { texto: "kit de fixadores Onduline (Prego Fácil ou parafuso Speedfix com arruela), sempre na onda alta", porTelha: 18, fonte: C + ": 18 fixadores por telha" } } },
{ id: "shg-brasilit-xt25", rotulo: "Shingle XT25 AR (Brasilit / CertainTeed)", camadas: [{ rotulo: "Telha shingle laminada (asfalto e fibra de vidro)", material: "Shingle asfáltico", e: 0.005 }],
telha: { familia: "shingle", forma: "plana", fabricante: "Brasilit (Saint-Gobain) / CertainTeed", produto: "Telha shingle XT25 AR",
pesoKgM2: 11, pesoFonte: D + ": 34,1 kg por pacote de 3,1 m² (11 kg/m²)", inclinacaoMinPct: 16, inclinacaoFonte: D + ": inclinação superior a 16% (9,5°); abaixo de 33% (18,5°), método para baixa inclinação",
baixaInclinacaoPct: 33, vaoMaxEntreApoios: null, vaoFonte: "não se aplica (telha sobre base contínua de OSB/compensado)",
pecasM2: 8.71, pecasFonte: "DERIVADO: 27 telhas por pacote ÷ 3,1 m² (" + D + ")", comprimentoPeca: 0.915,
galga: { m: 0.125, fonte: D + ": deixe expostos 12,5 cm de shingle (a fiada)" },
perfil: { passo: 0.915, altura: 0, esp: 0.005, partida: true, fonte: "espessura: VALOR DE PARTIDA — conferir (o guia não traz a espessura)" },
base: { osb: true, texto: "base contínua de OSB ou compensado, com junta de dilatação de 3 a 8 mm", espessuraM: 0.0111, espessuraPartida: true, fonte: D },
subcobertura: { texto: "subcobertura Felt Paper (asfalto com microporos), sobreposição 150 mm vertical / 50 mm horizontal; manta autoadesiva na água-furtada", fonte: D },
fixacao: { texto: "prego 18 × 25 mm anticorrosão na linha de pregação", porTelha: 4, fonte: D + ": 4 pregos por telha (inclinação baixa e padrão)" } } }
);
B.forEach(function (ab) {
n.push({ id: ab.id, rotulo: ab.rotulo, camadas: ab.camadas });
ab.telha.fonteCatalogo = s + " — id " + ab.id;
r[ab.id] = ab.telha;
});
var E = "VALOR DE PARTIDA — conferir com o fabricante: nenhuma ficha consultada traz a distância da garra (dente) à borda de cima da telha";
var F = {
"cer-romana-eurotop-toptelha": { comprimentoPeca: 0.445, comprimentoFonte: v + ": comprimento 44,5 cm", galgaMin: null, galgaMax: 0.382, galgaFonte: v + ": galga máxima 38,2 cm (sem mínima na ficha: o gerador usa a máxima fixa e arremata na cumeeira)", garraM: 0.02, garraFonte: E },
"cer-portuguesa-faulim": { comprimentoPeca: 0.43, comprimentoPartida: true, comprimentoFonte: "DERIVADO pela RA — conferir: a ficha da Faulim não traz o comprimento; galga mínima 33 cm + sobreposição mínima de 10 cm (" + A + ", p. 23)", galgaMin: 0.33, galgaMax: null, galgaFonte: x + ": galga mínima 33 cm (sem máxima na ficha)", garraM: 0.02, garraFonte: E },
"cer-capa-canal-vogel": { comprimentoPeca: 0.505, comprimentoFonte: w + ": comprimento 50,5 cm", galgaMin: null, galgaMax: 0.405, galgaPartida: true, galgaFonte: "DERIVADO pela RA — conferir: comprimento 50,5 cm − sobreposição mínima de 10 cm (" + A + ", p. 23); a ficha da Vogel não traz a galga", garraM: 0.02, garraFonte: E },
"con-tradicao-tegula": { comprimentoPeca: 0.42, comprimentoFonte: u + ": comprimento 42 cm", galgaMin: null, galgaMax: 0.32, galgaInicialM: 0.29, galgaInicialFonte: u + ": galga inicial 29 cm (face de cima da 2ª ripa à face de baixo da testeira); testeira 2 cm mais alta que a ripa", galgaFonte: u + ": galga até 32 cm (nunca maior); sobreposição 10 cm", garraM: 0.02, garraFonte: E }
};
Object.keys(F).forEach(function (ab) { if (r[ab]) { r[ab].encaixe = F[ab]; if (!d(r[ab].comprimentoPeca)) r[ab].comprimentoPeca = F[ab].comprimentoPeca; } });
["kingspan-isotelha-trapezoidal-pir-ap"].forEach(function (ab) {
r[ab].faceInferior = { acabamento: "filme de alumínio branco liso", textura: "pintura_lisa", corRgb: [0.93, 0.93, 0.91], verificado: true,
fonte: z + "; data/telhado-catalogo.json (id " + ab + "): filme de alumínio branco na face inferior; guia do fabricante: acabamento interno em filme de alumínio branco ou aço galvalume pré-pintado" };
r[ab].faceSuperior = { acabamento: "aço galvalume pré-pintado", textura: "aco_pintado_liso", fonte: z };
});
r["fibrocimento-6"].forma = "ondulada";
r["fibrocimento-6"].perfil = { passo: 0.177, altura: 0.051, esp: 0.006, partida: true, fonte: "valor de partida — conferir: perfil da ondulada 6 mm (o catálogo Brasilit consultado não traz passo/altura da onda)" };
r["fibrocimento-6"].fixacao = { texto: "parafuso/gancho com arruela e vedação; cumeeira e telhas de beiral: 2 fixações por apoio (cristas 2 e 5)", porTelhaPorApoio: 2, fonte: s + " — id fib-brasilit-ondulada-6mm" };
["sanduiche-tp40-eps30-madeira", "sanduiche-tp40-pir30-madeira"].forEach(function (ab) {
r[ab].forma = "trapezoidal";
r[ab].perfil = { passo: 0.196, altura: 0.036, crista: 0.032, esp: 0.00043, partida: true, fonte: "valor de partida — conferir: perfil do trapézio TP-40 (" + y + ")" };
r[ab].fixacao = { texto: "parafuso autobrocante com arruela vedante, no alto do trapézio", porTelhaPorApoio: null, partida: true, fonte: "não verificado: a ficha não traz a fixação — o gerador conta 2 por telha por terça (valor de partida, conferir)" };
});
var G = b("BimTelhasFab", "./bimtelhasfab.js");
if (G) {
f(G.TELHAS_FAB).forEach(function (ab) {
if (!ab || !ab.id || l(r, ab.id)) return;
n.push({ id: ab.id, rotulo: ab.rotulo, grupo: ab.grupo, camadas: ab.camadas });
r[ab.id] = ab.telha;
});
f(G.CORES_EXTRA).forEach(function (ab) { if (ab && r[ab.existente] && f(ab.cores).length) r[ab.existente].cores = f(r[ab.existente].cores).concat(ab.cores); });
}
function H(ab, bb) {
var cb = J(ab); if (!cb) return null;
if (cb.raioMinPorEspM && bb != null && d(cb.raioMinPorEspM[String(Number(bb))])) return cb.raioMinPorEspM[String(Number(bb))];
return d(cb.raioMinM) ? cb.raioMinM : null;
}
function I(ab) {
var bb = J(ab); if (!bb) return null;
if (d(bb.inclinacaoMinPct)) return bb.inclinacaoMinPct;
return d(bb.inclinacaoPartidaPct) ? bb.inclinacaoPartidaPct : null;
}
function J(ab) { return l(r, String(ab)) ? r[String(ab)] : null; }
function K(ab, bb) {
var cb = J(ab); if (!cb || !cb.recobrimento || !d(bb)) return null;
for (var db = 0; db < cb.recobrimento.length; db++) { var eb = cb.recobrimento[db]; if (bb >= eb.deGraus - 1e-9 && bb < eb.ateGraus - 1e-9) return k(eb); }
return null;
}
function L(ab) { return Math.atan(ab / 100) * 180 / Math.PI; }
var M = { inclinacao: [1, 300], beiral: [0, 3], desloc: [-200, 200], vertices: 200, camada: 0.5, espessura: 0.5, camadas: 12, perfil: 100 };
var N = 30;
var O = {
calha: { rotulo: "Calha", revit: "Calhas", ifc: "IFCPIPESEGMENT", pre: "GUTTER", largura: 0.15, altura: 0.10, onde: "beiral" },
rufo: { rotulo: "Rufo", revit: "Bordas", ifc: "IFCCOVERING", pre: "MOLDING", largura: 0.10, altura: 0.05, onde: "qualquer" },
testeira: { rotulo: "Testeira", revit: "Bordas", ifc: "IFCCOVERING", pre: "MOLDING", largura: 0.025, altura: 0.20, onde: "qualquer" },
intradorso: { rotulo: "Intradorso (forro do beiral)", revit: "Intradorsos de telhado", ifc: "IFCCOVERING", pre: "CLADDING", largura: 0.01, altura: 0.01, onde: "beiral" }
};
var P = 1e-9;
function Q(ab) {
if (!m(ab)) return null;
var bb = f(ab.camadas).filter(function (db) { return db && d(Number(db.e)) && Number(db.e) > 0 && Number(db.e) <= M.camada; }).slice(0, M.camadas)
.map(function (db) { return { rotulo: g(db.rotulo).slice(0, 80) || "Camada", material: g(db.material).slice(0, 80), e: j(Number(db.e)) }; });
if (!bb.length) return null;
var cb = bb.reduce(function (db, eb) { return db + eb.e; }, 0);
if (!(cb > 0 && cb <= M.espessura)) return null;
return { id: g(ab.id).slice(0, 60) || "custom", rotulo: g(ab.rotulo).slice(0, 80) || "Telhado", camadas: bb, espessura: j(cb) };
}
function R(ab) {
for (var bb = 0; bb < n.length; bb++) if (n[bb].id === String(ab)) return Q(n[bb]);
return null;
}
function S(ab) { return Array.isArray(ab) ? [Number(ab[0]), Number(ab[1])] : (ab ? [Number(ab.x), Number(ab.z)] : [NaN, NaN]); }
function T(ab) { var bb = 0; for (var cb = 0, db = ab.length; cb < db; cb++) { var eb = ab[cb], fb = ab[(cb + 1) % db]; bb += eb[0] * fb[1] - fb[0] * eb[1]; } return bb / 2; }
function U(ab, bb) { return ab[0] * bb[1] - ab[1] * bb[0]; }
function V(ab, bb) { return [ab[0] - bb[0], ab[1] - bb[1]]; }
function W(ab, bb) { return ab[0] * bb[0] + ab[1] * bb[1]; }
function X(ab) { return Math.sqrt(ab[0] * ab[0] + ab[1] * ab[1]); }
function Y(ab, bb) { return X(V(ab, bb)); }
function Z(ab, bb, cb) {
var db = cb[0] - bb[0], eb = cb[1] - bb[1], fb = db * db + eb * eb, gb = fb > 0 ? ((ab[0] - bb[0]) * db + (ab[1] - bb[1]) * eb) / fb : 0;
gb = Math.max(0, Math.min(1, gb));
return Y(ab, [bb[0] + gb * db, bb[1] + gb * eb]);
}
function _(ab, bb) {
var cb = ab[0], db = ab[1], eb = false;
for (var fb = 0, gb = bb.length - 1; fb < bb.length; gb = fb++) {
var hb = bb[fb], ib = bb[gb];
if (Z(ab, hb, ib) < 1e-7) return true;
if (((hb[1] > db) !== (ib[1] > db)) && (cb < (ib[0] - hb[0]) * (db - hb[1]) / (ib[1] - hb[1]) + hb[0])) eb = !eb;
}
return eb;
}
function $(ab, bb, cb, db) {
function eb(kb, lb, mb) { var nb = (lb[0] - kb[0]) * (mb[1] - kb[1]) - (lb[1] - kb[1]) * (mb[0] - kb[0]); return Math.abs(nb) < 1e-12 ? 0 : (nb > 0 ? 1 : -1); }
function fb(kb, lb, mb) { return Math.min(kb[0], mb[0]) - 1e-12 <= lb[0] && lb[0] <= Math.max(kb[0], mb[0]) + 1e-12 && Math.min(kb[1], mb[1]) - 1e-12 <= lb[1] && lb[1] <= Math.max(kb[1], mb[1]) + 1e-12; }
var gb = eb(ab, bb, cb), hb = eb(ab, bb, db), ib = eb(cb, db, ab), jb = eb(cb, db, bb);
if (gb !== hb && ib !== jb && gb * hb <= 0 && ib * jb <= 0 && (gb || hb) && (ib || jb)) return true;
if (gb === 0 && fb(ab, cb, bb)) return true; if (hb === 0 && fb(ab, db, bb)) return true;
if (ib === 0 && fb(cb, ab, db)) return true; if (jb === 0 && fb(cb, bb, db)) return true;
return false;
}
function aa(ab) {
var bb = ab.length;
for (var cb = 0; cb < bb; cb++) for (var db = cb + 1; db < bb; db++) {
if (db === cb + 1 || (cb === 0 && db === bb - 1)) continue;
if ($(ab[cb], ab[(cb + 1) % bb], ab[db], ab[(db + 1) % bb])) return true;
}
return false;
}
function ba(ab) {
var bb = [];
ab.forEach(function (lb) { var mb = bb[bb.length - 1]; if (!mb || Y(mb, lb) > 1e-7) bb.push(lb); });
if (bb.length > 1 && Y(bb[0], bb[bb.length - 1]) <= 1e-7) bb.pop();
var cb = true;
while (cb && bb.length > 2) {
cb = false;
for (var db = 0; db < bb.length; db++) {
var eb = bb[(db + bb.length - 1) % bb.length], fb = bb[db], gb = bb[(db + 1) % bb.length];
var hb = V(fb, eb), ib = V(gb, fb), jb = X(hb), kb = X(ib);
if (jb < 1e-7 || kb < 1e-7 || Math.abs(U(hb, ib)) < 1e-9 * Math.max(1, jb * kb) * 10) { bb.splice(db, 1); cb = true; break; }
}
}
return bb.length >= 3 ? bb : [];
}
function ca(ab) {
return g(ab).split(/[;|]/).map(function (bb) {
var cb = bb.trim();
if (cb === "" || cb === "*") return null;
if (/^(-|—|n|não|nao|x)$/i.test(cb)) return { d: false };
var db = Number(cb.replace("%", "").replace(",", "."));
return isFinite(db) ? { d: true, i: db } : null;
});
}
function da(ab, bb) {
var cb = f(ab).map(function (rb, sb) {
var tb = S(rb), ub = !(rb && rb.d === false), vb = rb && d(Number(rb.i)) && rb.i !== null ? Number(rb.i) : bb;
return { p: tb, d: ub, i: vb, orig: sb };
});
if (cb.length < 3) return { ok: false, motivo: "O contorno do telhado precisa de pelo menos 3 pontos." };
if (cb.length > M.vertices) return { ok: false, motivo: "Contorno com pontos demais (máximo " + M.vertices + ")." };
if (cb.some(function (rb) { return !d(rb.p[0]) || !d(rb.p[1]); })) return { ok: false, motivo: "Ponto inválido no contorno." };
if (cb.some(function (rb) { return rb.d && !(rb.i >= M.inclinacao[0] && rb.i <= M.inclinacao[1]); })) return { ok: false, motivo: "Inclinação fora da faixa (" + M.inclinacao[0] + " a " + M.inclinacao[1] + " %)." };
var db = [];
cb.forEach(function (rb) { var sb = db[db.length - 1]; if (sb && Y(sb.p, rb.p) < 1e-3) { sb.d = rb.d; sb.i = rb.i; sb.orig = rb.orig; } else db.push(rb); });
while (db.length > 1 && Y(db[0].p, db[db.length - 1].p) < 1e-3) db.pop();
var eb = true;
while (eb && db.length > 3) {
eb = false;
for (var fb = 0; fb < db.length; fb++) {
var gb = db[(fb + db.length - 1) % db.length], hb = db[fb], ib = db[(fb + 1) % db.length];
var jb = V(hb.p, gb.p), kb = V(ib.p, hb.p);
if (Math.abs(U(jb, kb)) > 1e-9 * X(jb) * X(kb)) continue;
if (W(jb, kb) < 0) return { ok: false, motivo: "O contorno volta sobre si mesmo." };
if (gb.d !== hb.d || (gb.d && Math.abs(gb.i - hb.i) > 1e-9)) return { ok: false, motivo: "Duas arestas na mesma reta com inclinações diferentes: separe-as com um canto ou iguale a inclinação." };
db.splice(fb, 1); eb = true; break;
}
}
if (db.length < 3) return { ok: false, motivo: "O contorno do telhado precisa de pelo menos 3 pontos." };
var lb = db.map(function (rb) { return rb.p; });
if (aa(lb)) return { ok: false, motivo: "O contorno do telhado se cruza." };
var mb = T(lb);
if (Math.abs(mb) < 0.05) return { ok: false, motivo: "Contorno pequeno demais para um telhado." };
if (mb < 0) {
var nb = db.length, ob = [];
for (var pb = 0; pb < nb; pb++) { var qb = db[(nb - 2 - pb + 2 * nb) % nb]; ob.push({ p: db[nb - 1 - pb].p, d: qb.d, i: qb.i, orig: qb.orig }); }
db = ob;
}
return { ok: true, pts: db.map(function (rb) { return rb.p; }), arestas: db.map(function (rb) { return { d: rb.d, i: rb.i, orig: rb.orig }; }) };
}
function ea(ab, bb) {
var cb = ab.length, db = [];
for (var eb = 0; eb < cb; eb++) {
var fb = ab[eb], gb = ab[(eb + 1) % cb], hb = V(gb, fb), ib = X(hb); hb = [hb[0] / ib, hb[1] / ib];
var jb = [-hb[1], hb[0]];
db.push({ n: jb, c: W(jb, fb) - bb[eb], d: hb });
}
var kb = [];
for (var lb = 0; lb < cb; lb++) {
var mb = db[(lb + cb - 1) % cb], nb = db[lb], ob = mb.n[0] * nb.n[1] - mb.n[1] * nb.n[0];
if (Math.abs(ob) < 1e-12) return null;
kb.push([(mb.c * nb.n[1] - mb.n[1] * nb.c) / ob, (mb.n[0] * nb.c - mb.c * nb.n[0]) / ob]);
}
for (var pb = 0; pb < cb; pb++) if (W(V(kb[(pb + 1) % cb], kb[pb]), db[pb].d) <= 1e-6) return null;
if (aa(kb)) return null;
return kb;
}
function fa(ab, bb) {
var cb = ab.length, db = [], eb = [];
for (var fb = 0; fb < cb; fb++) {
var gb = ab[fb], hb = ab[(fb + 1) % cb], ib = V(hb, gb), jb = X(ib); ib = [ib[0] / jb, ib[1] / jb];
var kb = [-ib[1], ib[0]];
db.push({ n: kb, d: ib, c0: W(kb, gb), v: bb[fb].d ? 1 / bb[fb].s : 0, ha: bb[fb].d ? bb[fb].ha : Infinity });
}
var lb = db.filter(function (mc) { return mc.v > 0; }).map(function (mc) { return mc.ha; });
if (!lb.length) return { ok: false, plano: true };
var mb = Math.min.apply(null, lb);
var nb = 0; ab.forEach(function (mc) { ab.forEach(function (nc) { nb = Math.max(nb, Y(mc, nc)); }); });
var ob = Math.max.apply(null, lb) + nb * Math.max.apply(null, bb.map(function (mc) { return mc.d ? mc.s : 0; })) + 1;
var pb = lb.filter(function (mc) { return mc > mb + 1e-12; }).sort(function (mc, nc) { return mc - nc; }).filter(function (mc, nc, oc) { return nc === 0 || mc - oc[nc - 1] > 1e-12; });
function qb(mc, nc) { var oc = db[mc]; return oc.c0 + (oc.v > 0 && nc > oc.ha ? oc.v * (nc - oc.ha) : 0); }
function rb(mc, nc, oc) {
var pc = db[mc].n, qc = db[nc].n, rc = pc[0] * qc[1] - pc[1] * qc[0], sc = qb(mc, oc), tc = qb(nc, oc);
if (Math.abs(rc) > 1e-10) return [(sc * qc[1] - pc[1] * tc) / rc, (pc[0] * tc - sc * qc[0]) / rc];
return null;
}
function sb(mc, nc) {
if (nc <= mc.h0 + 1e-12) return mc.p0;
var oc = rb(mc.L, mc.R, nc); if (oc) return oc;
var pc = db[mc.L], qc = db[mc.R];
if (W(pc.n, qc.n) > 0) { var rc = qb(mc.L, nc) - qb(mc.L, mc.h0); return [mc.p0[0] + pc.n[0] * rc, mc.p0[1] + pc.n[1] * rc]; }
return null;
}
var tb = [], ub = 0;
for (var vb = 0; vb < cb; vb++) tb.push([]);
function wb(mc, nc) { return { x: mc[0], y: nc, z: mc[1] }; }
function xb(mc, nc, oc, pc, qc) { if (Y(nc, pc) < 1e-9 && Math.abs(oc - qc) < 1e-9) return; tb[mc].push([wb(nc, oc), wb(pc, qc)]); }
function yb(mc, nc, oc) { if (!oc) return; xb(mc.L, mc.p0, mc.h0, oc, nc); if (mc.R !== mc.L) xb(mc.R, mc.p0, mc.h0, oc, nc); }
function zb(mc, nc, oc, pc) { return { id: ++ub, L: mc, R: nc, p0: oc, h0: pc }; }
for (var Ab = 0; Ab < cb; Ab++) xb(Ab, ab[Ab], mb, ab[(Ab + 1) % cb], mb);
var Bb = [];
for (var Cb = 0; Cb < cb; Cb++) Bb.push(zb((Cb + cb - 1) % cb, Cb, ab[Cb], mb));
var Db = [Bb], Eb = mb;
function Fb(mc) { return U(db[mc.L].d, db[mc.R].d) < -1e-12; }
function Gb(mc) {
var nc = [], oc = mc;
pb.forEach(function (pc) { if (pc > oc + 1e-12) { nc.push([oc, pc]); oc = pc; } });
nc.push([oc, Infinity]);
return nc;
}
function Hb(mc, nc, oc, pc) {
var qc = db[oc].d;
function rc(Bc) { var Cc = sb(mc, Bc), Dc = sb(nc, Bc); return Cc && Dc ? W(V(Dc, Cc), qc) : null; }
var sc = Gb(pc);
for (var tc = 0; tc < sc.length; tc++) {
var uc = sc[tc][0], vc = sc[tc][1], wc = vc === Infinity ? uc + 1 : vc;
var xc = rc(uc), yc = rc(wc); if (xc == null || yc == null) return null;
var zc = (yc - xc) / (wc - uc);
if (xc <= 1e-9) { if (zc <= 1e-12) return uc; continue; }
if (zc < -1e-9) { var Ac = uc - xc / zc; if (Ac <= vc + 1e-12 && Ac <= ob) return Math.max(Ac, uc); }
}
return null;
}
function Ib(mc, nc, oc, pc, qc) {
var rc = db[pc];
function sc(Hc) { var Ic = sb(mc, Hc); return Ic ? W(rc.n, Ic) - qb(pc, Hc) : null; }
var tc = Gb(qc);
for (var uc = 0; uc < tc.length; uc++) {
var vc = tc[uc][0], wc = tc[uc][1], xc = wc === Infinity ? vc + 1 : wc;
var yc = sc(vc), zc = sc(xc); if (yc == null || zc == null) return null;
if (yc < -1e-9) return null;
var Ac;
if (yc <= 1e-9) Ac = vc;
else { var Bc = (zc - yc) / (xc - vc); if (Bc >= -1e-9) continue; Ac = vc - yc / Bc; if (Ac > wc + 1e-12 || Ac > ob) continue; }
var Cc = sb(nc, Ac), Dc = sb(oc, Ac), Ec = sb(mc, Ac); if (!Cc || !Dc || !Ec) return null;
var Fc = W(V(Dc, Cc), rc.d); if (Fc < 1e-9) return null;
var Gc = W(V(Ec, Cc), rc.d) / Fc;
return Gc >= -1e-7 && Gc <= 1 + 1e-7 ? Ac : null;
}
return null;
}
function Jb(mc, nc) { return sb(mc, nc); }
function Kb(mc, nc) {
for (var oc = 0; oc < 4 * cb + 20; oc++) {
if (mc.length <= 2) {
if (mc.length === 2) {
var pc = mc[0], qc = mc[1], rc = Jb(pc, nc), sc = Jb(qc, nc);
if (rc && sc) { xb(pc.R, rc, nc, sc, nc); if (qc.R !== pc.R) xb(qc.R, sc, nc, rc, nc); }
yb(pc, nc, rc); yb(qc, nc, sc);
} else if (mc.length === 1) yb(mc[0], nc, Jb(mc[0], nc));
return [];
}
var tc = false;
for (var uc = 0; uc < mc.length && !tc; uc++) {
var vc = mc[uc], wc = db[vc.L].d, xc = db[vc.R].d;
if (vc.L === vc.R) {
yb(vc, nc, Jb(vc, nc)); mc.splice(uc, 1); tc = true; break;
}
if (W(wc, xc) > 1 - 1e-9) {
var yc = db[vc.L].v > 0 && nc >= db[vc.L].ha - 1e-12 ? db[vc.L].v : 0, zc = db[vc.R].v > 0 && nc >= db[vc.R].ha - 1e-12 ? db[vc.R].v : 0;
if (Math.abs(yc - zc) < 1e-12) continue;
var Ac = mc.length, Bc = Jb(vc, nc);
if (yc > zc) {
var Cc = mc[(uc + 1) % Ac], Dc = Jb(Cc, nc);
if (!Bc || !Dc) { eb.push("aresta alcançada sem posição"); return []; }
xb(vc.R, Bc, nc, Dc, nc); xb(vc.L, Bc, nc, Dc, nc);
yb(vc, nc, Bc); yb(Cc, nc, Dc);
var Ec = zb(vc.L, Cc.R, Dc, nc);
mc[(uc + 1) % Ac] = Ec; mc.splice(uc, 1);
} else {
var Fc = mc[(uc + Ac - 1) % Ac], Gc = Jb(Fc, nc);
if (!Bc || !Gc) { eb.push("aresta alcançada sem posição"); return []; }
xb(vc.L, Gc, nc, Bc, nc); xb(vc.R, Gc, nc, Bc, nc);
yb(vc, nc, Bc); yb(Fc, nc, Gc);
var Hc = zb(Fc.L, vc.R, Gc, nc);
mc[(uc + Ac - 1) % Ac] = Hc; mc.splice(uc, 1);
}
tc = true; break;
}
if (W(wc, xc) > -1 + 1e-9) continue;
var Ic = mc.length, Jc = (uc + Ic - 1) % Ic, Kc = (uc + 1) % Ic, Lc = mc[Jc], Mc = mc[Kc];
var Nc = vc.p0, Oc = Jb(Lc, nc), Pc = Jb(Mc, nc);
if (!Oc || !Pc) { eb.push("cumeeira sem posição (vértice degenerado)"); return []; }
var Qc = Y(Nc, Oc), Rc = Y(Nc, Pc);
yb(vc, nc, Nc);
if (Math.abs(Qc - Rc) < 1e-7) {
xb(vc.L, Nc, nc, Oc, nc); xb(vc.R, Nc, nc, Oc, nc);
yb(Lc, nc, Oc); yb(Mc, nc, Oc);
var Sc = zb(Lc.L, Mc.R, Oc, nc);
if (Ic === 3) { yb(Sc, nc, Oc); return []; }
var Tc = [];
for (var Uc = 1; Uc <= Ic - 3; Uc++) Tc.push(mc[(Kc + Uc) % Ic]);
mc = [Sc].concat(Tc);
} else if (Qc < Rc) {
xb(vc.L, Nc, nc, Oc, nc); xb(vc.R, Nc, nc, Oc, nc);
yb(Lc, nc, Oc);
var Vc = zb(Lc.L, vc.R, Oc, nc), Wc = [];
for (var Xc = 1; Xc <= Ic - 2; Xc++) Wc.push(mc[(uc + Xc) % Ic]);
mc = [Vc].concat(Wc);
} else {
xb(vc.L, Nc, nc, Pc, nc); xb(vc.R, Nc, nc, Pc, nc);
yb(Mc, nc, Pc);
var Yc = zb(vc.L, Mc.R, Pc, nc), Zc = [];
for (var _c = 2; _c <= Ic - 1; _c++) Zc.push(mc[(uc + _c) % Ic]);
mc = Zc.concat([Yc]);
}
tc = true;
}
if (tc) continue;
var $c = mc.map(function (dd) { return Jb(dd, nc); });
if ($c.some(function (dd) { return !dd; })) { eb.push("contorno degenerado"); return []; }
var ad = 0; for (var bd = 0; bd < $c.length; bd++) ad += Y($c[bd], $c[(bd + 1) % $c.length]);
if (Math.abs(T($c)) < 1e-7 * Math.max(1, ad)) {
for (var cd = 0; cd < mc.length; cd++) { yb(mc[cd], nc, $c[cd]); xb(mc[cd].R, $c[cd], nc, $c[(cd + 1) % $c.length], nc); }
return [];
}
return [mc];
}
eb.push("o fechamento não convergiu");
return [];
}
Db = Kb(Bb, mb);
var Lb = 0, Mb = 60 * cb + 200;
while (Db.length && Lb++ < Mb) {
var Nb = null;
Db.forEach(function (mc, nc) {
var oc = mc.length;
for (var pc = 0; pc < oc; pc++) {
var qc = mc[pc], rc = mc[(pc + 1) % oc], sc = Hb(qc, rc, qc.R, Eb);
if (sc != null && (!Nb || sc < Nb.t - 1e-10 || (Math.abs(sc - Nb.t) <= 1e-10 && Nb.tipo === "div"))) Nb = { tipo: "aresta", li: nc, i: pc, t: sc };
}
for (var tc = 0; tc < oc; tc++) {
var uc = mc[tc]; if (!Fb(uc)) continue;
for (var vc = 0; vc < oc; vc++) {
var wc = mc[vc], xc = mc[(vc + 1) % oc], yc = wc.R;
if (wc === uc || xc === uc || yc === uc.L || yc === uc.R) continue;
var zc = Ib(uc, wc, xc, yc, Eb);
if (zc != null && (!Nb || zc < Nb.t - 1e-10)) Nb = { tipo: "div", li: nc, r: tc, j: vc, t: zc };
}
}
});
var Ob = null; for (var Pb = 0; Pb < pb.length; Pb++) if (pb[Pb] > Eb + 1e-12) { Ob = pb[Pb]; break; }
if (Ob != null && (!Nb || Ob < Nb.t - 1e-12)) {
Db.forEach(function (mc) { mc.forEach(function (nc) {
if (Math.abs(db[nc.L].ha - Ob) < 1e-12 || Math.abs(db[nc.R].ha - Ob) < 1e-12) { var oc = sb(nc, Ob); if (oc) { yb(nc, Ob, oc); nc.p0 = oc; nc.h0 = Ob; } }
}); });
Eb = Ob; continue;
}
if (!Nb) break;
Eb = Math.max(Eb, Nb.t);
var Qb = Db[Nb.li], Rb = [];
if (Nb.tipo === "aresta") {
var Sb = Qb.length, Tb = Qb[Nb.i], Ub = Qb[(Nb.i + 1) % Sb];
var Vb = sb(Tb, Eb), Wb = sb(Ub, Eb), Xb = Vb && Wb ? [(Vb[0] + Wb[0]) / 2, (Vb[1] + Wb[1]) / 2] : (Vb || Wb);
yb(Tb, Eb, Xb); yb(Ub, Eb, Xb);
var Yb = zb(Tb.L, Ub.R, Xb, Eb), Zb = [];
for (var _b = 0; _b < Sb; _b++) { var $b = Qb[_b]; if ($b === Tb) Zb.push(Yb); else if ($b !== Ub) Zb.push($b); }
Rb = Kb(Zb, Eb);
} else {
var ac = Qb.length, bc = Qb[Nb.r], cc = Qb[Nb.j], dc = cc.R;
var ec = sb(bc, Eb);
yb(bc, Eb, ec);
var fc = zb(bc.L, dc, ec, Eb), gc = zb(dc, bc.R, ec, Eb), hc = [fc], ic = [gc];
for (var jc = (Nb.j + 1) % ac; jc !== Nb.r; jc = (jc + 1) % ac) hc.push(Qb[jc]);
for (var kc = (Nb.r + 1) % ac; kc !== (Nb.j + 1) % ac; kc = (kc + 1) % ac) ic.push(Qb[kc]);
Rb = Kb(hc, Eb).concat(Kb(ic, Eb));
}
Db.splice.apply(Db, [Nb.li, 1].concat(Rb));
}
var lc = !Db.length;
if (!lc) eb.push(Lb >= Mb ? "o cálculo das águas não terminou (contorno complicado demais)" : "as águas não fecham: confira as arestas que definem inclinação (uma região ficou sem plano)");
return { ok: lc, segs: tb, h0: mb, linhas: db, avisos: eb };
}
function ga(ab, bb, cb) {
var db = [], eb = [];
function fb(rb) {
for (var sb = 0; sb < db.length; sb++) { var tb = db[sb]; if (Math.abs(tb.x - rb.x) < 1e-6 && Math.abs(tb.y - rb.y) < 1e-6 && Math.abs(tb.z - rb.z) < 1e-6) return sb; }
db.push(rb); eb.push([]); return db.length - 1;
}
var gb = [];
ab.forEach(function (rb) { var sb = fb(rb[0]), tb = fb(rb[1]); if (sb !== tb) { gb.push([sb, tb]); eb[sb].push(gb.length - 1); eb[tb].push(gb.length - 1); } });
var hb = fb(bb), ib = fb(cb), jb = {}, kb = [hb];
var lb = -1; for (var mb = 0; mb < gb.length; mb++) if ((gb[mb][0] === hb && gb[mb][1] === ib) || (gb[mb][0] === ib && gb[mb][1] === hb)) { lb = mb; break; }
if (lb < 0) return null;
jb[lb] = 1; var nb = ib;
for (var ob = 0; ob < gb.length + 2; ob++) {
if (nb === hb) break;
kb.push(nb);
var pb = eb[nb].filter(function (rb) { return !jb[rb]; });
if (!pb.length) return null;
var qb = pb[0]; jb[qb] = 1;
nb = gb[qb][0] === nb ? gb[qb][1] : gb[qb][0];
}
if (nb !== hb) return null;
return kb.map(function (rb) { return db[rb]; });
}
function ha(ab, bb, cb, db) {
var eb = [];
for (var fb = 0; fb < ab.length; fb++) {
var gb = ab[fb], hb = ab[(fb + 1) % ab.length], ib = bb * gb[0] + cb * gb[1] + db, jb = bb * hb[0] + cb * hb[1] + db;
if (ib >= 0) eb.push(gb);
if ((ib >= 0) !== (jb >= 0)) { var kb = ib / (ib - jb); eb.push([gb[0] + kb * (hb[0] - gb[0]), gb[1] + kb * (hb[1] - gb[1])]); }
}
return eb.length >= 3 ? eb : [];
}
function ia(ab) {
var bb = ab.slice(); if (T(bb) < 0) bb.reverse();
var cb = [], db = 0;
while (bb.length > 3 && db++ < 5000) {
var eb = false;
for (var fb = 0; fb < bb.length; fb++) {
var gb = bb[(fb + bb.length - 1) % bb.length], hb = bb[fb], ib = bb[(fb + 1) % bb.length];
if (U(V(hb, gb), V(ib, hb)) <= 1e-12) continue;
var jb = true;
for (var kb = 0; kb < bb.length; kb++) {
var lb = bb[kb]; if (lb === gb || lb === hb || lb === ib) continue;
if (U(V(hb, gb), V(lb, gb)) > 1e-12 && U(V(ib, hb), V(lb, hb)) > 1e-12 && U(V(gb, ib), V(lb, ib)) > 1e-12) { jb = false; break; }
}
if (!jb) continue;
cb.push([gb, hb, ib]); bb.splice(fb, 1); eb = true; break;
}
if (!eb) break;
}
if (bb.length === 3 && Math.abs(T(bb)) > 1e-12) cb.push(bb);
return cb;
}
function ja(ab, bb) {
var cb = [], db = ab;
for (var eb = 0; eb < bb.length && db.length; eb++) {
var fb = bb[eb], gb = bb[(eb + 1) % bb.length], hb = V(gb, fb), ib = -hb[1], jb = hb[0], kb = -(ib * fb[0] + jb * fb[1]);
var lb = ha(db, -ib, -jb, -kb);
if (lb.length && Math.abs(T(lb)) > 1e-10) cb.push(lb);
db = ha(db, ib, jb, kb);
}
return cb;
}
function ka(ab) {
var bb = {};
f(ab).forEach(function (cb) { if (cb && cb.id != null && cb.elevacao != null && cb.elevacao !== "" && d(Number(cb.elevacao))) bb[String(cb.id)] = Number(cb.elevacao); });
return bb;
}
function la(ab) { return Q(ab.tipoTelhado) || R(ab.tipoId) || Q(n[0]); }
function ma(ab, bb, cb) { return { a: cb - bb * ab.c0, bx: bb * ab.n[0], bz: bb * ab.n[1], s: bb }; }
function na(ab, bb, cb) { return ab.a + ab.bx * bb + ab.bz * cb; }
function oa(ab, bb, cb, db) {
var eb = 0; cb.forEach(function (gb) { eb += Math.abs(T(gb)); });
var fb = Math.sqrt(1 + db * db);
return { aresta: ab, plano: bb, inclinacao: j(db * 100), fator: fb,
pecas: cb.map(function (gb) { return { pts: gb.map(function (hb) { return { x: j(hb[0]), y: j(na(bb, hb[0], hb[1])), z: j(hb[1]) }; }) }; }),
areaProjecao: eb, area: eb * fb };
}
function pa(ab) {
var bb = { cumeeira: 0, espigao: 0, rincao: 0, itens: [] };
var cb = [];
ab.forEach(function (Fb, Gb) { Fb.pecas.forEach(function (Hb) { cb.push({ ia: Gb, pl: Fb.plano, P: Hb.pts.map(function (Ib) { return [Ib.x, Ib.z]; }) }); }); });
for (var db = 0; db < cb.length; db++) for (var eb = db + 1; eb < cb.length; eb++) {
if (cb[db].ia === cb[eb].ia) continue;
var fb = cb[db], gb = cb[eb];
for (var hb = 0; hb < fb.P.length; hb++) {
var ib = fb.P[hb], jb = fb.P[(hb + 1) % fb.P.length], kb = V(jb, ib), lb = X(kb); if (lb < 1e-7) continue;
var mb = [kb[0] / lb, kb[1] / lb], nb = [-mb[1], mb[0]];
for (var ob = 0; ob < gb.P.length; ob++) {
var pb = gb.P[ob], qb = gb.P[(ob + 1) % gb.P.length];
if (Math.abs(W(V(pb, ib), nb)) > 1e-6 || Math.abs(W(V(qb, ib), nb)) > 1e-6) continue;
var rb = Math.max(0, Math.min(W(V(pb, ib), mb), W(V(qb, ib), mb))), sb = Math.min(lb, Math.max(W(V(pb, ib), mb), W(V(qb, ib), mb)));
if (sb - rb < 1e-6) continue;
var tb = [ib[0] + mb[0] * rb, ib[1] + mb[1] * rb], ub = [ib[0] + mb[0] * sb, ib[1] + mb[1] * sb];
var vb = na(fb.pl, tb[0], tb[1]), wb = na(fb.pl, ub[0], ub[1]);
var xb = [(tb[0] + ub[0]) / 2, (tb[1] + ub[1]) / 2], yb = 1e-4, zb = _([xb[0] + nb[0] * yb, xb[1] + nb[1] * yb], fb.P) ? 1 : -1;
var Ab = [xb[0] + zb * nb[0] * yb * 10, xb[1] + zb * nb[1] * yb * 10];
var Bb = na(fb.pl, Ab[0], Ab[1]), Cb = na(gb.pl, Ab[0], Ab[1]);
if (Math.abs(Bb - Cb) < 1e-10) continue;
var Db = Math.sqrt((sb - rb) * (sb - rb) + (wb - vb) * (wb - vb));
var Eb = Bb < Cb ? (Math.abs(wb - vb) < 1e-6 ? "cumeeira" : "espigao") : "rincao";
bb[Eb] += Db;
bb.itens.push({ tipo: Eb, a: { x: j(tb[0]), y: j(vb), z: j(tb[1]) }, b: { x: j(ub[0]), y: j(wb), z: j(ub[1]) }, comprimento: j(Db), aguas: [fb.ia, gb.ia] });
}
}
}
return bb;
}
function qa(ab, bb) {
var cb = bb.length, db = [];
for (var eb = 0; eb < cb; eb++) db.push({ segs: [], comprimento: 0, comprimentoPlanta: 0 });
ab.forEach(function (fb) {
fb.pecas.forEach(function (gb) {
var hb = gb.pts;
for (var ib = 0; ib < hb.length; ib++) {
var jb = hb[ib], kb = hb[(ib + 1) % hb.length], lb = [jb.x, jb.z], mb = [kb.x, kb.z];
if (Y(lb, mb) < 1e-7) continue;
for (var nb = 0; nb < cb; nb++) {
var ob = bb[nb], pb = bb[(nb + 1) % cb];
if (Z(lb, ob, pb) < 1e-6 && Z(mb, ob, pb) < 1e-6) {
var qb = Math.sqrt(Math.pow(kb.x - jb.x, 2) + Math.pow(kb.y - jb.y, 2) + Math.pow(kb.z - jb.z, 2));
db[nb].segs.push({ a: jb, b: kb }); db[nb].comprimento += qb; db[nb].comprimentoPlanta += Y(lb, mb);
break;
}
}
}
});
});
return db;
}
function ra(ab, bb, cb, db) {
var eb = d(Number(ab.inclinacao)) && ab.inclinacao !== null ? Number(ab.inclinacao) : N;
var fb = f(ab.contorno).map(function (zb) { return { x: zb.x, z: zb.z, d: zb.d, i: zb.i }; });
var gb = ab.inclinacoes != null ? ca(ab.inclinacoes) : [];
gb.forEach(function (zb, Ab) { if (!zb || !fb[Ab]) return; fb[Ab].d = zb.d !== false; if (zb.d !== false) fb[Ab].i = zb.i; else delete fb[Ab].i; });
var hb = da(fb, eb);
if (!hb.ok) { cb.push(hb.motivo); return null; }
if (db && db.recuo) {
var ib = hb.arestas.map(function (zb) { return d(db.recuo[zb.orig]) ? db.recuo[zb.orig] : 0; });
if (ib.some(function (zb) { return Math.abs(zb) > 1e-9; })) {
var jb = ea(hb.pts, ib);
if (jb) hb = { ok: true, pts: jb, arestas: hb.arestas, recuado: true };
else cb.push("O telhado não pôde recuar até a face de dentro da platibanda (a aresta sumiria): confira a espessura da parede de baixo ou a largura da calha.");
}
}
var kb = Math.max(0, Math.min(M.beiral[1], c(ab.beiral, 0)));
var lb = db && db.semBeiral, mb = hb.arestas.map(function (zb) { return lb && (lb === true || lb[zb.orig]) ? 0 : kb; });
var nb = mb.some(function (zb) { return zb > 0; });
var ob = hb.pts, pb = ob.length, qb = kb > 0 ? ea(ob, ob.map(function () { return kb; })) : ob.slice();
if (lb) qb = nb ? ea(ob, mb) : ob.slice();
if (!qb) { cb.push("Beiral grande demais para este contorno (uma aresta some): diminua o beiral."); return null; }
var rb = hb.arestas.map(function (zb, Ab) { var Bb = zb.d ? zb.i / 100 : 0, Cb = mb[Ab]; return { d: zb.d, s: Bb, ha: zb.d ? bb - Cb * Bb : Infinity, i: zb.d ? zb.i : null, orig: zb.orig }; });
var sb = [], tb = [];
var ub = fa(qb, rb);
if (ub.plano) {
sb.push(oa(-1, { a: bb, bx: 0, bz: 0, s: 0 }, [qb.slice()], 0));
} else {
if (!ub.ok) ub.avisos.forEach(function (zb) { cb.push(zb); });
if (!ub.ok) return null;
for (var vb = 0; vb < pb; vb++) {
if (!rb[vb].d) continue;
var wb = ga(ub.segs[vb], { x: qb[vb][0], y: ub.h0, z: qb[vb][1] }, { x: qb[(vb + 1) % pb][0], y: ub.h0, z: qb[(vb + 1) % pb][1] });
if (!wb) { cb.push("a água da aresta " + (rb[vb].orig + 1) + " não fechou o contorno"); continue; }
var xb = ba(wb.map(function (zb) { return [zb.x, zb.z]; }));
if (!xb.length) continue;
if (T(xb) < 0) xb.reverse();
sb.push(oa(vb, ma(ub.linhas[vb], rb[vb].s, rb[vb].ha), [xb], rb[vb].s));
}
}
for (var yb = 0; yb < pb; yb++) {
tb.push({ k: yb, orig: rb[yb].orig, define: rb[yb].d, inclinacao: rb[yb].i, alturaBeiral: rb[yb].d ? j(rb[yb].ha) : null,
parede: { a: { x: j(ob[yb][0]), z: j(ob[yb][1]) }, b: { x: j(ob[(yb + 1) % pb][0]), z: j(ob[(yb + 1) % pb][1]) } },
beiral: { a: { x: j(qb[yb][0]), z: j(qb[yb][1]) }, b: { x: j(qb[(yb + 1) % pb][0]), z: j(qb[(yb + 1) % pb][1]) } } });
if (ab.modelo) tb[tb.length - 1].beiralM = mb[yb];
}
return { aguas: sb, arestas: tb, P: ob, Pb: qb, beiral: kb, nArestas: pb };
}
function sa(ab, bb, cb) {
var db = f(ab.perfil).map(function (vb) { return [Number(vb && vb.u), Number(vb && vb.y)]; });
if (db.length < 2 || db.some(function (vb) { return !d(vb[0]) || !d(vb[1]); })) { cb.push("Perfil da extrusão inválido (pelo menos 2 pontos)."); return null; }
var eb = S(ab.origem || { x: 0, z: 0 }), fb = c(ab.ang, 0) * Math.PI / 180, gb = [Math.cos(fb), Math.sin(fb)], hb = [-gb[1], gb[0]];
var ib = c(ab.inicio, 0), jb = c(ab.fim, 0);
if (!(jb - ib > 0.05)) { cb.push("A extrusão precisa de início e fim (fim maior que o início)."); return null; }
function kb(vb, wb) { return [eb[0] + gb[0] * vb + hb[0] * wb, eb[1] + gb[1] * vb + hb[1] * wb]; }
var lb = [];
for (var mb = 0; mb + 1 < db.length; mb++) {
var nb = db[mb], ob = db[mb + 1], pb = ob[0] - nb[0], qb = ob[1] - nb[1];
if (Math.abs(pb) < 1e-6) continue;
var rb = qb / pb, sb = [kb(nb[0], ib), kb(ob[0], ib), kb(ob[0], jb), kb(nb[0], jb)];
if (T(sb) < 0) sb.reverse();
var tb = { a: bb + nb[1] - rb * (W(eb, gb) + nb[0]), bx: rb * gb[0], bz: rb * gb[1], s: Math.abs(rb) };
var ub = oa(mb, tb, [sb], Math.abs(rb)); ub.inclinacao = j(Math.abs(rb) * 100); lb.push(ub);
}
if (!lb.length) { cb.push("O perfil da extrusão não tem trecho inclinado nem plano (só vertical)."); return null; }
return { aguas: lb, arestas: [], P: null, Pb: null, beiral: 0, nArestas: 0 };
}
function ta(ab) {
var bb = e(), cb = 0, db = 1, eb = 0;
if (bb && bb.eRevolucao(ab)) { var fb = bb.revolucao(ab); if (fb.ok) { cb = -fb.aneis[0].r; db = fb.aneis[0].r; eb = fb.aneis[fb.aneis.length - 1].y; } }
else if (bb) { var gb = bb.cadeias(ab); if (gb.ok) { cb = Infinity; db = -Infinity; gb.cadeias.forEach(function (hb) { hb.forEach(function (ib) { if (ib.u < cb) cb = ib.u; if (ib.u > db) db = ib.u; if (ib.y > eb) eb = ib.y; }); }); } }
if (!(db > cb)) { cb = 0; db = 1; }
return [{ u: j(cb), y: 0 }, { u: j(db), y: j(eb) }];
}
function ua(ab, bb, cb) {
var db = e(), eb = [];
if (db.eRevolucao(ab.forma)) {
var fb = db.revolucao(ab.forma); if (!fb.ok) { fb.avisos.forEach(function (ib) { cb.push(ib); }); return null; }
fb.avisos.forEach(function (ib) { cb.push(ib); });
db.facetas({ forma: ab.forma, origem: ab.origem, ang: ab.ang, cotaApoio: bb }).forEach(function (ib, jb) {
var kb = ib.pts, lb = kb[0], mb = kb[1], nb = kb[2];
var ob = [mb.x - lb.x, mb.y - lb.y, mb.z - lb.z], pb = [nb.x - lb.x, nb.y - lb.y, nb.z - lb.z];
var qb = ob[1] * pb[2] - ob[2] * pb[1], rb = ob[2] * pb[0] - ob[0] * pb[2], sb = ob[0] * pb[1] - ob[1] * pb[0];
if (Math.abs(rb) < 1e-9) return;
var tb = -qb / rb, ub = -sb / rb, vb = { a: lb.y - tb * lb.x - ub * lb.z, bx: tb, bz: ub, s: Math.sqrt(tb * tb + ub * ub) };
var wb = kb.map(function (xb) { return [xb.x, xb.z]; }); if (T(wb) < 0) wb.reverse();
if (Math.abs(T(wb)) < 1e-10) return;
eb.push(oa(jb, vb, [wb], vb.s));
});
} else {
var gb = db.cadeias(ab.forma); if (!gb.ok) { gb.avisos.forEach(function (ib) { cb.push(ib); }); return null; }
gb.avisos.forEach(function (ib) { cb.push(ib); });
var hb = ab.perfil;
gb.cadeias.forEach(function (ib) {
ab.perfil = ib;
var jb = sa(ab, bb, []);
if (jb) jb.aguas.forEach(function (kb) { kb.aresta = eb.length; eb.push(kb); });
});
ab.perfil = hb;
}
if (!eb.length) { cb.push("A forma não gerou nenhuma água: confira os parâmetros."); return null; }
return { aguas: eb, arestas: [], P: null, Pb: null, beiral: 0, nArestas: 0 };
}
function va(ab) {
var bb = e(), cb = bb.areaDesenvolvida(ab), db = c(ab.fim, 0) - c(ab.inicio, 0), eb = ab.forma.tipo;
if (cb > 0) { ab.area = j(cb); ab.volume = j(cb * c(ab.espessura, 0)); }
var fb = 0; f(ab.aguasCalc).forEach(function (hb) { fb += c(hb.area, 0); });
if (cb > 0 && fb > 0) {
var gb = cb / fb;
f(ab.aguasCalc).forEach(function (hb) { hb.areaFaceta = hb.area; hb.area = j(hb.area * gb); });
f(ab.aguasResumo).forEach(function (hb) { hb.area = j(c(hb.area, 0) * gb); });
}
ab.cumeeira = eb === "calandrado" || eb === "mansarda" || eb === "lanternim" ? j(db) : 0;
ab.espigao = 0; ab.rincao = 0; ab.linhas = [];
ab.calhaCentral = eb === "borboleta" ? j(db) : (eb === "ondulado" ? j(db * Math.max(0, c(ab.forma.ondas, 1) - 1)) : 0);
ab.nAguas = eb === "cupula" || eb === "conico" ? 1 : ab.nAguas;
ab.formaRotulo = (bb.tipo(eb) || {}).rotulo || eb;
}
function wa(ab, bb) {
var cb = f(ab && ab.contorno), db = cb.length, eb = [];
if (db < 3 || !ab.ok) return eb;
var fb = Math.max(0.10, c(ab.espessura, 0));
function gb(ub, vb) {
var wb = null;
f(ab.aguasCalc).forEach(function (xb) { f(xb.pecas).forEach(function (yb) {
if (_([ub, vb], f(yb.pts).map(function (Ab) { return [Ab.x, Ab.z]; }))) { var zb = na(xb.plano, ub, vb); if (wb == null || zb > wb) wb = zb; }
}); });
return wb;
}
var hb = f(bb).filter(function (ub) { return ub && ub.tipo === "parede" && !ub.arco && ub.anexarTelhado !== "sim" && !(ub.anexarTopo && !ub.anexarTopoAuto); });
if (!hb.length) return eb;
for (var ib = 0; ib < db; ib++) {
var jb = cb[ib], kb = cb[(ib + 1) % db], lb = c(kb.x, 0) - c(jb.x, 0), mb = c(kb.z, 0) - c(jb.z, 0), nb = Math.sqrt(lb * lb + mb * mb);
if (!(nb > 0.3)) continue;
var ob = lb / nb, pb = mb / nb, qb = [];
hb.forEach(function (ub) {
var vb = c(ub.rotY, 0), wb = Math.cos(vb), xb = -Math.sin(vb), yb = c(ub.comprimento, 0), zb = c(ub.espessura, 0.15);
if (Math.abs(ob * xb - pb * wb) > 0.05) return;
var Ab = c(ub.cx, 0), Bb = c(ub.cz, 0);
if (Math.abs((Ab - jb.x) * pb - (Bb - jb.z) * ob) > zb / 2 + 0.10) return;
var Cb = (Ab - wb * yb / 2 - jb.x) * ob + (Bb - xb * yb / 2 - jb.z) * pb, Db = (Ab + wb * yb / 2 - jb.x) * ob + (Bb + xb * yb / 2 - jb.z) * pb;
var Eb = Math.max(0, Math.min(Cb, Db)), Fb = Math.min(nb, Math.max(Cb, Db));
if (Fb - Eb < 0.05) return;
var Gb = null;
for (var Hb = 0; Hb <= 10; Hb++) {
var Ib = Eb + (Fb - Eb) * Hb / 10, Jb = jb.x + ob * Ib, Kb = jb.z + pb * Ib;
[0.05, -0.05].forEach(function (Nb) { var Ob = gb(Jb - pb * Nb, Kb + ob * Nb); if (Ob != null && (Gb == null || Ob > Gb)) Gb = Ob; });
}
var Lb = c(ub.cy, 0) + c(ub.altura, 0) / 2, Mb = c(ub.cy, 0) - c(ub.altura, 0) / 2;
if (Gb != null && Lb > Gb + fb && Mb < Gb) qb.push([Eb, Fb]);
});
if (!qb.length) continue;
qb.sort(function (ub, vb) { return ub[0] - vb[0]; });
var rb = 0, sb = qb[0][0], tb = qb[0][1];
qb.slice(1).forEach(function (ub) { if (ub[0] <= tb) tb = Math.max(tb, ub[1]); else { rb += tb - sb; sb = ub[0]; tb = ub[1]; } });
rb += tb - sb;
if (rb >= 0.9 * nb) eb.push(ib);
}
return eb;
}
function xa(ab, bb, cb) {
var db = k(ab), eb = [];
db.tipo = "telhado"; db.ifc = "IFCROOF";
var fb = ka(bb), gb;
if (db.nivelId != null && l(fb, String(db.nivelId))) gb = fb[String(db.nivelId)];
else {
gb = c(db.base, 0);
if (db.nivelId != null && f(bb).length) eb.push("O nível do telhado não existe mais na obra: ficou na cota em que nasceu.");
}
var hb = d(Number(db.deslocBase)) && db.deslocBase !== null ? Number(db.deslocBase) : 0;
var ib = la(ab);
db.tipoTelhado = ib; db.tipoId = ib.id; db.espessura = ib.espessura;
db.elevNivel = j(gb); db.deslocBaseEf = j(hb); db.cotaApoio = j(gb + hb);
db.modo = db.modo === "extrusao" ? "extrusao" : "perimetro";
var jb = db.modo === "extrusao" ? (db.forma && e() ? ua(db, db.cotaApoio, eb) : sa(db, db.cotaApoio, eb)) : ra(db, db.cotaApoio, eb, cb);
if (db.modo !== "extrusao" && Qa(db).length) eb.push("Telhado com pátio (furo): a madeira calcula o anel; o desenho das águas do BIM ainda não recorta o furo.");
Ba(db);
if (!jb) { db.ok = false; db.avisos = eb; return db; }
db.ok = true;
db.aguasCalc = jb.aguas;
db.arestasCalc = jb.arestas;
db.beiralEf = jb.beiral;
db.beirais = jb.Pb ? jb.Pb.map(function (mb) { return { x: j(mb[0]), z: j(mb[1]) }; }) : null;
Da(db, jb.Pb);
if (db.forma && db.modo === "extrusao" && e()) va(db);
var kb = !!(db.forma && /^(arco|abobada|cupula|ondulado)$/.test(db.forma.tipo)), lb = Aa(db);
if (kb && lb.some(function (mb) { return /abaixo do m[ií]nimo/i.test(mb); })) { lb = lb.filter(function (mb) { return !/abaixo do m[ií]nimo/i.test(mb); }); lb.push("Telhado curvo: o alto do arco é quase plano. Use telha calandrada ou autoportante indicada para arco — a flecha e o raio mínimos são do fabricante (confira no catálogo dele)."); }
lb.forEach(function (mb) { eb.push(mb); });
if (eb.length) db.avisos = eb; else delete db.avisos;
return db;
}
function ya(ab) {
if (!ab || !ab.ok || ab.modo !== "extrusao") return null;
var bb = f(ab.perfil).map(function (ob) { return [Number(ob && ob.u), Number(ob && ob.y)]; });
if (bb.length !== 3 || bb.some(function (ob) { return !d(ob[0]) || !d(ob[1]); })) return null;
var cb = bb[2][0] - bb[0][0]; if (!(cb > 0.3) || Math.abs(bb[1][0] - bb[0][0] - cb / 2) > 0.01 * cb || Math.abs(bb[0][1] - bb[2][1]) > 1e-6 || !(bb[1][1] > bb[0][1])) return null;
var db = c(ab.inicio, 0), eb = c(ab.fim, 0); if (!(eb - db > 0.3)) return null;
var fb = S(ab.origem || { x: 0, z: 0 }), gb = c(ab.ang, 0) * Math.PI / 180, hb = [Math.cos(gb), Math.sin(gb)], ib = [-hb[1], hb[0]], jb = (bb[1][1] - bb[0][1]) / (cb / 2) * 100;
function kb(ob, pb) { return { x: j(fb[0] + hb[0] * ob + ib[0] * pb), z: j(fb[1] + hb[1] * ob + ib[1] * pb) }; }
var lb = [kb(bb[0][0], db), kb(bb[2][0], db), kb(bb[2][0], eb), kb(bb[0][0], eb)];
lb[0].d = false; lb[2].d = false; lb[1].i = j(jb); lb[3].i = j(jb);
var mb = k(ab); ["aguasCalc", "arestasCalc", "beirais", "beiralEf", "pacote", "ok", "avisos", "perfil", "origem", "ang", "inicio", "fim", "area", "areaProjecao", "tipo", "ifc"].forEach(function (ob) { delete mb[ob]; });
mb.modo = "perimetro"; mb.contorno = lb; mb.beiral = 0; mb.inclinacao = j(jb); mb.nivelId = undefined; mb.base = ab.elevNivel; mb.deslocBase = j(c(ab.deslocBaseEf, 0) + bb[0][1]); delete mb.nivelId;
var nb = xa(mb, [], null);
if (!nb || !nb.ok) return null;
nb.virtualDe = String(ab.id); return nb;
}
function za(ab) {
var bb = ab.plano || {}, cb = Math.sqrt((bb.bx || 0) * (bb.bx || 0) + (bb.bz || 0) * (bb.bz || 0));
if (!(cb > 1e-9)) return 0;
var db = bb.bx / cb, eb = bb.bz / cb, fb = Infinity, gb = -Infinity;
f(ab.pecas).forEach(function (hb) { f(hb.pts).forEach(function (ib) { var jb = ib.x * db + ib.z * eb; if (jb < fb) fb = jb; if (jb > gb) gb = jb; }); });
return gb > fb ? (gb - fb) * Math.sqrt(1 + cb * cb) : 0;
}
function Aa(ab) {
var bb = [], cb = ab && ab.ok ? J(ab.tipoId) : null;
if (!cb) return bb;
function db(eb) {
var fb = eb.aresta >= 0 ? f(ab.arestasCalc)[eb.aresta] : null;
return fb ? "a água da aresta " + (fb.orig + 1) : "a água";
}
f(ab.aguasCalc).forEach(function (eb) {
var fb = c(eb.inclinacao, 0);
if (!(fb > 0)) return;
var gb = L(fb), hb = za(eb);
if (d(cb.inclinacaoMinPct) && fb < cb.inclinacaoMinPct - 1e-6)
bb.push("Inclinação de " + String(i(fb)).replace(".", ",") + "% em " + db(eb) + ": abaixo do mínimo de " + String(cb.inclinacaoMinPct).replace(".", ",") + "% da " + cb.produto + " (" + cb.inclinacaoFonte + ").");
var ib = K(ab.tipoId, gb);
if (ib && ib.rampaMaxM && hb > ib.rampaMaxM + 1e-6)
bb.push("Rampa de " + String(i(hb)).replace(".", ",") + " m em " + db(eb) + ": passa de " + ib.rampaMaxM + " m, o máximo da faixa de " + ib.deGraus + "° a " + ib.ateGraus + "° (" + cb.recobrimentoFonte + ").");
if (d(cb.comprimentoMaxAguaM) && hb > cb.comprimentoMaxAguaM + 1e-6)
bb.push("Comprimento de água de " + String(i(hb)).replace(".", ",") + " m em " + db(eb) + ": passa de " + cb.comprimentoMaxAguaM + " m (" + cb.comprimentoFonte + ").");
if (d(cb.comprimentoMaxM) && hb > cb.comprimentoMaxM + 1e-6)
bb.push("A água de " + String(i(hb)).replace(".", ",") + " m em " + db(eb) + " passa do comprimento máximo da telha (" + cb.comprimentoMaxM + " m): pede emenda com recobrimento (" + cb.comprimentoFonte + ").");
});
return bb;
}
function Ba(ab) {
ab.area = 0; ab.areaProjecao = 0; ab.volume = 0; ab.cumeeira = 0; ab.espigao = 0; ab.rincao = 0; ab.comprimentoBeiral = 0; ab.comprimentoEmpena = 0;
ab.nAguas = 0; ab.cotaCumeeira = null; ab.aguasCalc = []; ab.arestasCalc = []; ab.linhas = [];
}
function Ca(ab) {
delete ab.medidasParciais; delete ab.furosDescontados; delete ab.calhaPatio; var bb = Qa(ab); if (!bb.length) return;
var cb = c(ab.beiralEf, c(ab.beiral, 0)), db = ab.aguasCalc && ab.aguasCalc.length ? ab.aguasCalc : [], eb = 0, fb = 0, gb = [];
db.forEach(function (kb) { eb += kb.areaProjecao; fb += kb.area; });
var hb = eb > 0 ? fb / eb : 1, ib = 0, jb = 0;
bb.forEach(function (kb) {
var lb = kb.map(function (ub) { return ub[0]; }), mb = kb.map(function (ub) { return ub[1]; }), nb = Math.min.apply(null, lb), ob = Math.max.apply(null, lb), pb = Math.min.apply(null, mb), qb = Math.max.apply(null, mb);
var rb = kb.length === 4 && kb.every(function (ub) { return (Math.abs(ub[0] - nb) < 1e-4 || Math.abs(ub[0] - ob) < 1e-4) && (Math.abs(ub[1] - pb) < 1e-4 || Math.abs(ub[1] - qb) < 1e-4); });
if (rb) { var sb = ob - nb - 2 * cb, tb = qb - pb - 2 * cb; if (sb > 0 && tb > 0) { ib += sb * tb; jb += 2 * (sb + tb); } else gb.push("o beiral fecha o pátio (largura < 2 x beiral): nada descontado"); }
else { ib += Math.abs(T(kb)); gb.push("furo não retangular/paralelo aos eixos: descontada a área cheia, sem o beiral do pátio e sem a calha do pátio"); }
});
gb.push("cumeeira, espigão e rincão das águas do BIM NÃO são recalculados para o anel (o desenho das águas ainda não recorta o furo)");
if (ib > eb) { gb.push("a área do furo passa da área do telhado: nada descontado"); ab.medidasParciais = gb; return; }
ab.areaProjecao = eb - ib; ab.area = fb - ib * hb; ab.volume = ab.area * c(ab.espessura, 0);
ab.furosDescontados = { areaProjecao: j(ib), area: j(ib * hb), calhaPatioM: j(jb) }; ab.calhaPatio = j(jb); ab.medidasParciais = gb;
}
function Da(ab, bb) {
var cb = ab.aguasCalc, db = c(ab.espessura, 0), eb = 0, fb = 0, gb = -Infinity, hb = [], ib = [];
cb.forEach(function (pb) {
var qb = 0; pb.pecas.forEach(function (rb) { var sb = rb.pts.map(function (tb) { return [tb.x, tb.z]; }); qb += Math.abs(T(sb)); rb.pts.forEach(function (tb) { if (tb.y > gb) gb = tb.y; hb.push(tb.x); ib.push(tb.z); }); });
pb.areaProjecao = qb; pb.area = qb * pb.fator; eb += pb.area; fb += qb;
});
var jb = pa(cb);
ab.area = eb; ab.areaProjecao = fb; ab.volume = eb * db;
ab.cumeeira = jb.cumeeira; ab.espigao = jb.espigao; ab.rincao = jb.rincao + c(ab.rincaoUniao, 0); ab.linhas = jb.itens;
ab.nAguas = cb.length; ab.cotaCumeeira = isFinite(gb) ? j(gb) : null;
Ca(ab);
if (bb) {
var kb = qa(cb, bb);
ab.arestasCalc.forEach(function (pb) { var qb = kb[pb.k]; pb.contorno = qb.segs; pb.comprimento = j(qb.comprimento); pb.comprimentoPlanta = j(qb.comprimentoPlanta); });
ab.comprimentoBeiral = ab.arestasCalc.filter(function (pb) { return pb.define; }).reduce(function (pb, qb) { return pb + qb.comprimento; }, 0);
ab.comprimentoEmpena = ab.arestasCalc.filter(function (pb) { return !pb.define; }).reduce(function (pb, qb) { return pb + qb.comprimento; }, 0);
if (ab.calhaPatio) ab.comprimentoBeiral += ab.calhaPatio;
}
if (hb.length) {
var lb = Math.min.apply(null, hb), mb = Math.max.apply(null, hb), nb = Math.min.apply(null, ib), ob = Math.max.apply(null, ib);
ab.cx = j((lb + mb) / 2); ab.cz = j((nb + ob) / 2); ab.comprimento = j(mb - lb); ab.largura = j(ob - nb);
}
ab.aguasResumo = cb.map(function (pb) { return { aresta: pb.aresta, inclinacao: pb.inclinacao, area: j(pb.area), areaProjecao: j(pb.areaProjecao) }; });
}
function Ea(ab, bb, cb) {
var db = [];
for (var eb = 0; eb < cb.length; eb++) {
var fb = cb[eb], gb = cb[(eb + 1) % cb.length], hb = V(gb, fb), ib = U(bb, hb);
if (Math.abs(ib) < 1e-12) continue;
var jb = V(fb, ab), kb = U(jb, hb) / ib, lb = U(jb, bb) / ib;
if (lb >= -1e-12 && lb < 1 - 1e-12) db.push(kb);
}
db.sort(function (ob, pb) { return ob - pb; });
var mb = [];
for (var nb = 0; nb + 1 < db.length; nb += 2) mb.push([db[nb], db[nb + 1]]);
return mb;
}
function Fa(ab, bb) {
var cb = [];
ab.forEach(function (db) { bb.forEach(function (eb) { var fb = Math.max(db[0], eb[0]), gb = Math.min(db[1], eb[1]); if (gb - fb > 1e-9) cb.push([fb, gb]); }); });
return cb;
}
function Ga(ab, bb) {
if (!ab.ok || !bb.ok) return { removida: 0, rincao: 0 };
var cb = 0, db = 0, eb = [];
ab.aguasCalc.forEach(function (fb) {
var gb = fb.pecas.map(function (kb) { return kb.pts.map(function (lb) { return [lb.x, lb.z]; }); });
var hb = gb.reduce(function (kb, lb) { return kb + Math.abs(T(lb)); }, 0);
bb.aguasCalc.forEach(function (kb) {
var lb = fb.plano, mb = kb.plano;
var nb = mb.bx - lb.bx, ob = mb.bz - lb.bz, pb = mb.a - lb.a;
kb.pecas.forEach(function (qb) {
var rb = qb.pts.map(function (vb) { return [vb.x, vb.z]; });
ia(rb).forEach(function (vb) {
var wb = (Math.abs(nb) < 1e-14 && Math.abs(ob) < 1e-14) ? (pb > 0 ? vb : []) : ha(vb, nb, ob, pb);
if (wb.length < 3 || Math.abs(T(wb)) < 1e-10) return;
if (T(wb) < 0) wb.reverse();
var xb = [];
gb.forEach(function (yb) { ja(yb, wb).forEach(function (zb) { xb.push(zb); }); });
gb = xb;
});
if (Math.abs(nb) > 1e-14 || Math.abs(ob) > 1e-14) {
var sb = Math.sqrt(nb * nb + ob * ob), tb = [-nb * pb / (sb * sb), -ob * pb / (sb * sb)], ub = [-ob / sb, nb / sb];
fb.pecas.forEach(function (vb) {
var wb = Fa(Ea(tb, ub, vb.pts.map(function (xb) { return [xb.x, xb.z]; })), Ea(tb, ub, rb));
wb.forEach(function (xb) {
var yb = xb[1] - xb[0], zb = (lb.bx * ub[0] + lb.bz * ub[1]) * yb;
db += Math.sqrt(yb * yb + zb * zb);
});
});
}
});
});
gb = gb.filter(function (kb) { return kb.length >= 3 && Math.abs(T(kb)) > 1e-8; }).map(function (kb) { var lb = ba(kb); if (lb.length && T(lb) < 0) lb.reverse(); return lb; }).filter(function (kb) { return kb.length >= 3; });
var ib = gb.reduce(function (kb, lb) { return kb + Math.abs(T(lb)); }, 0);
cb += (hb - ib) * fb.fator;
if (gb.length) { var jb = oa(fb.aresta, fb.plano, gb, fb.plano.s); jb.inclinacao = fb.inclinacao; jb.fator = fb.fator; jb.area = jb.areaProjecao * fb.fator; eb.push(jb); }
});
ab.aguasCalc = eb;
return { removida: cb, rincao: db };
}
function Ha(ab, bb) {
var cb = k(ab), db = [], eb = O[cb.tipoBorda] ? cb.tipoBorda : null;
cb.tipo = "borda";
var fb = O[eb] || O.testeira;
cb.tipoBorda = eb || "testeira";
cb.ifc = fb.ifc; cb.ifcPre = fb.pre;
cb.larguraEf = d(Number(cb.largura)) && cb.largura !== null ? Number(cb.largura) : fb.largura;
cb.alturaEf = d(Number(cb.altura)) && cb.altura !== null ? Number(cb.altura) : fb.altura;
cb.comprimento = 0; cb.area = 0; cb.segs = []; cb.ok = false;
var gb = bb[String(cb.telhado)];
if (!gb) { db.push("O telhado desta borda não existe mais."); cb.avisos = db; return cb; }
if (!gb.ok) { db.push("O telhado desta borda não fechou: sem comprimento."); cb.avisos = db; return cb; }
if (gb.modo !== "perimetro") { db.push("Bordas por aresta são do telhado por perímetro."); cb.avisos = db; return cb; }
var hb = {}; f(gb.arestasCalc).forEach(function (rb) { hb[rb.orig] = rb; });
var ib = gb.conjunto && gb.pacote && gb.pacote.ok && gb.pacote.camadas ? c(gb.pacote.camadas.telha, 0) : 0;
if (ib) cb.camadaConjunto = i(ib);
var jb = !!(ib && cb.tipoBorda === "testeira" && cb.alturaAuto === true && d(Number(cb.recuo)) && Number(cb.recuo) > 0);
if (ib && cb.tipoBorda === "testeira" && cb.alturaAuto === true && gb.pacote.camadas) cb.alturaEf = i(c(gb.pacote.camadas.telha, 0) + (jb ? 0 : c(gb.pacote.telhaEsp, 0)));
var kb = !!(ib && cb.tipoBorda === "rufo" && cb.alturaAuto === true && gb.pacote.camadas);
if (kb) cb.alturaEf = i(c(gb.pacote.telhaEsp, 0) + 0.03);
var lb = ib + (ib && cb.tipoBorda === "testeira" && cb.alturaAuto === true && !jb ? c(gb.pacote.telhaEsp, 0) : 0) + (kb ? c(gb.pacote.telhaEsp, 0) + 0.01 : 0);
var mb = ib && cb.tipoBorda === "testeira" && cb.alturaAuto === true && d(Number(cb.recuo)) ? Number(cb.recuo) : 0, nb = mb > 0 && f(gb.aguasCalc)[0] && f(gb.aguasCalc)[0].plano ? gb.aguasCalc[0].plano : null;
var ob = f(cb.arestas).map(function (rb) { return Number(rb); }).filter(function (rb, sb, tb) { return d(rb) && tb.indexOf(rb) === sb; });
var pb = 0, qb = 0;
cb.placas = [];
ob.forEach(function (rb) {
var sb = hb[rb];
if (!sb) { db.push("A aresta " + (rb + 1) + " não existe no telhado."); return; }
if (fb.onde === "beiral" && !sb.define) { db.push(fb.rotulo + " na aresta " + (rb + 1) + ": a aresta não define inclinação (é empena) — " + fb.rotulo.toLowerCase() + " vai no beiral."); return; }
qb += c(sb.comprimento, 0);
f(sb.contorno).forEach(function (ub) {
if (ib && mb > 0 && sb.parede) {
var vb = ub.b.x - ub.a.x, wb = ub.b.z - ub.a.z, xb = Math.sqrt(vb * vb + wb * wb) || 1, yb = -wb / xb, zb = vb / xb;
if ((sb.parede.a.x - ub.a.x) * yb + (sb.parede.a.z - ub.a.z) * zb < 0) { yb = -yb; zb = -zb; }
var Ab = nb ? c(nb.bx, 0) * yb * mb + c(nb.bz, 0) * zb * mb : 0;
cb.segs.push({ a: { x: j(ub.a.x + yb * mb), y: j(c(ub.a.y, 0) + lb + Ab), z: j(ub.a.z + zb * mb) }, b: { x: j(ub.b.x + yb * mb), y: j(c(ub.b.y, 0) + lb + Ab), z: j(ub.b.z + zb * mb) }, aresta: rb });
} else if (ib) cb.segs.push({ a: { x: ub.a.x, y: j(c(ub.a.y, 0) + lb), z: ub.a.z }, b: { x: ub.b.x, y: j(c(ub.b.y, 0) + lb), z: ub.b.z }, aresta: rb });
else cb.segs.push({ a: ub.a, b: ub.b, aresta: rb });
});
if (cb.tipoBorda === "intradorso") {
var tb = [[sb.parede.a.x, sb.parede.a.z], [sb.parede.b.x, sb.parede.b.z], [sb.beiral.b.x, sb.beiral.b.z], [sb.beiral.a.x, sb.beiral.a.z]];
pb += Math.abs(T(tb));
cb.placas.push({ aresta: rb, y: c(sb.alturaBeiral, 0) + ib, pts: tb.map(function (ub) { return { x: ub[0], z: ub[1] }; }) });
}
});
if (cb.tipoBorda === "testeira" || cb.tipoBorda === "rufo") pb = qb * cb.alturaEf;
cb.comprimento = qb; cb.area = pb; cb.ok = qb > 0;
cb.telhadoNivelId = gb.nivelId != null ? gb.nivelId : null;
if (db.length) cb.avisos = db; else delete cb.avisos;
return cb;
}
function Ia(ab) { return (typeof ab === "string" && ab.length > 0 && ab.length <= 120) || d(ab); }
function Ja(ab) {
if (!ab || ab.op !== "telhado" || !Ia(ab.id)) return false;
var bb = false;
function cb(pb, qb, rb) { if (ab[pb] === undefined) return true; bb = true; return ab[pb] === null || (d(ab[pb]) && ab[pb] >= qb && ab[pb] <= rb); }
if (ab.modo !== undefined) { if (ab.modo !== null && ab.modo !== "perimetro" && ab.modo !== "extrusao") return false; bb = true; }
if (ab.contorno !== undefined) {
if (ab.contorno !== null) {
if (!Array.isArray(ab.contorno) || ab.contorno.length < 3 || ab.contorno.length > M.vertices) return false;
for (var db = 0; db < ab.contorno.length; db++) {
var eb = ab.contorno[db];
if (!m(eb) || !d(eb.x) || !d(eb.z)) return false;
if (eb.d != null && typeof eb.d !== "boolean") return false;
if (eb.i != null && !(d(eb.i) && eb.i >= M.inclinacao[0] && eb.i <= M.inclinacao[1])) return false;
if (eb.pr != null && !Ia(eb.pr)) return false;
if (eb.pf != null && eb.pf !== "externa" && eb.pf !== "eixo" && eb.pf !== "interna") return false;
if (eb.po != null && !(d(eb.po) && Math.abs(eb.po) <= 10)) return false;
}
}
bb = true;
}
if (ab.furos !== undefined) {
if (ab.furos !== null) {
if (!Array.isArray(ab.furos) || ab.furos.length > 8) return false;
for (var fb = 0; fb < ab.furos.length; fb++) {
var gb = ab.furos[fb]; if (!m(gb) || !Array.isArray(gb.pontos) || gb.pontos.length < 3 || gb.pontos.length > M.vertices) return false;
for (var hb = 0; hb < gb.pontos.length; hb++) { var ib = gb.pontos[hb]; if (!m(ib) || !d(ib.x) || !d(ib.z)) return false; }
}
}
bb = true;
}
if (!cb("inclinacao", M.inclinacao[0], M.inclinacao[1]) || !cb("beiral", M.beiral[0], M.beiral[1]) || !cb("deslocBase", M.desloc[0], M.desloc[1]) ||
!cb("base", -10000, 10000) || !cb("ang", -3600, 3600) || !cb("inicio", -10000, 10000) || !cb("fim", -10000, 10000)) return false;
if (ab.nivelId !== undefined) { if (ab.nivelId !== null && !Ia(ab.nivelId)) return false; bb = true; }
if (ab.unir !== undefined) { if (ab.unir !== null && (!Ia(ab.unir) || String(ab.unir) === String(ab.id))) return false; bb = true; }
if (ab.tipoId !== undefined) { if (ab.tipoId !== null && !(typeof ab.tipoId === "string" && ab.tipoId.length > 0 && ab.tipoId.length <= 60)) return false; bb = true; }
if (ab.tipoTelhado !== undefined) {
if (ab.tipoTelhado !== null) {
if (!m(ab.tipoTelhado) || !Array.isArray(ab.tipoTelhado.camadas) || !ab.tipoTelhado.camadas.length || ab.tipoTelhado.camadas.length > M.camadas) return false;
var jb = 0;
for (var kb = 0; kb < ab.tipoTelhado.camadas.length; kb++) { var lb = ab.tipoTelhado.camadas[kb]; if (!m(lb) || !d(lb.e) || !(lb.e > 0 && lb.e <= M.camada)) return false; jb += lb.e; }
if (!(jb <= M.espessura)) return false;
}
bb = true;
}
if (ab.origem !== undefined) { if (ab.origem !== null && !(m(ab.origem) && d(ab.origem.x) && d(ab.origem.z))) return false; bb = true; }
if (ab.perfil !== undefined) {
if (ab.perfil !== null && !(Array.isArray(ab.perfil) && ab.perfil.length >= 2 && ab.perfil.length <= M.perfil && ab.perfil.every(function (pb) { return m(pb) && d(pb.u) && d(pb.y); }))) return false;
bb = true;
}
if (ab.aresta !== undefined) {
if (!(d(ab.aresta) && ab.aresta >= 0 && ab.aresta < M.vertices && Math.round(ab.aresta) === ab.aresta)) return false;
if (ab.defineInclinacao !== undefined && typeof ab.defineInclinacao !== "boolean") return false;
if (ab.inclinacaoAresta !== undefined && ab.inclinacaoAresta !== null && !(d(ab.inclinacaoAresta) && ab.inclinacaoAresta >= M.inclinacao[0] && ab.inclinacaoAresta <= M.inclinacao[1])) return false;
if (ab.defineInclinacao === undefined && ab.inclinacaoAresta === undefined) return false;
bb = true;
} else if (ab.defineInclinacao !== undefined || ab.inclinacaoAresta !== undefined) return false;
if (ab.inclinacoes !== undefined) { if (ab.inclinacoes !== null && !(typeof ab.inclinacoes === "string" && ab.inclinacoes.length <= 2000)) return false; bb = true; }
if (ab.modelo !== undefined) { if (ab.modelo !== null && !(typeof ab.modelo === "string" && /^[a-z0-9-]{1,40}$/.test(ab.modelo))) return false; bb = true; }
if (ab.anexarParedes !== undefined) { if (ab.anexarParedes !== null && typeof ab.anexarParedes !== "boolean") return false; bb = true; }
if (ab.distMeio !== undefined) { if (ab.distMeio !== null && !(d(ab.distMeio) && ab.distMeio >= 0.1 && ab.distMeio <= 3)) return false; bb = true; }
if (ab.conjunto !== undefined) { if (ab.conjunto !== null && !Ma(ab.conjunto)) return false; bb = true; }
if (ab.forma !== undefined) { if (ab.forma !== null) { var mb = e(); if (!m(ab.forma) || (mb ? !mb.valida(ab.forma) : typeof ab.forma.tipo !== "string")) return false; } bb = true; }
if (ab.cor !== undefined) { if (ab.cor !== null && !(m(ab.cor) && /^#[0-9A-Fa-f]{6}$/.test(String(ab.cor.hex || "")) && ["nome", "ral", "codigo", "id"].every(function (pb) { return ab.cor[pb] == null || (typeof ab.cor[pb] === "string" && ab.cor[pb].length <= 80); }) && (ab.cor.transparencia == null || (d(ab.cor.transparencia) && ab.cor.transparencia >= 0 && ab.cor.transparencia <= 1)))) return false; bb = true; }
if (ab.calcMadeira !== undefined) { if (ab.calcMadeira !== null && !La(ab.calcMadeira)) return false; bb = true; }
if (ab.calcMadeiraV1 !== undefined) { if (ab.calcMadeiraV1 !== null) { if (!m(ab.calcMadeiraV1)) return false; var nb = 0; try { nb = JSON.stringify(ab.calcMadeiraV1).length; } catch (pb) { return false; } if (nb > 24000 || !Ka(ab.calcMadeiraV1, false, 0)) return false; } bb = true; }
if (ab.sobrepor !== undefined) {
var ob = b("BimTelhadoEstrut", "./bimtelhadoestrut.js");
if (!(ob && ob.sobreporValido ? ob.sobreporValido(ab.sobrepor) : ab.sobrepor === null)) return false;
bb = true;
}
return bb;
}
function Ka(ab, bb, cb) {
if (cb > 6) return false;
if (Array.isArray(ab)) { if (bb) return false; return ab.every(function (db) { return Ka(db, true, cb + 1); }); }
if (ab && typeof ab === "object") return Object.keys(ab).every(function (db) { return Ka(ab[db], false, cb + 1); });
return true;
}
function La(ab) {
if (!m(ab)) return false;
if (ab.secoes !== undefined) {
if (!m(ab.secoes) || Object.keys(ab.secoes).length > 16) return false;
for (var bb in ab.secoes) { var cb = ab.secoes[bb]; if (!/^[a-z0-9-]{1,24}$/.test(bb) || !m(cb) || !(d(cb.b) && cb.b >= 0.02 && cb.b <= 0.6 && d(cb.h) && cb.h >= 0.02 && cb.h <= 0.8)) return false; }
}
if (ab.espApoio !== undefined && ab.espApoio !== null && !(d(ab.espApoio) && ab.espApoio >= 0.3 && ab.espApoio <= 8)) return false;
if (ab.espTerca !== undefined && ab.espTerca !== null && !(d(ab.espTerca) && ab.espTerca >= 0.3 && ab.espTerca <= 4)) return false;
if (ab.pecasMotor !== undefined) { if (!Array.isArray(ab.pecasMotor) || ab.pecasMotor.length > 90 || !ab.pecasMotor.every(function (fb) { return m(fb) && /^[a-z]{3,12}$/.test(String(fb.r)) && d(fb.b) && d(fb.h) && fb.b > 0 && fb.h > 0 && ["x0", "y0", "z0", "x1", "y1", "z1"].every(function (gb) { return d(fb[gb]) && Math.abs(fb[gb]) <= 1e6; }); })) return false; }
if (ab.motor !== undefined && ab.motor !== null) { var db = ab.motor; if (!m(db) || !(db.tip === "T2" || db.tip === "T3" || db.tip === "T4") || !d(db.v) || !m(db.params) || !m(db.sec) || Object.keys(db.sec).length > 40) return false; }
if (ab.anterior !== undefined && ab.anterior !== null && !m(ab.anterior)) return false;
if (ab.pontosApoio !== undefined) { if (!Array.isArray(ab.pontosApoio) || ab.pontosApoio.length > 64 || !ab.pontosApoio.every(function (fb) { return m(fb) && d(fb.x) && d(fb.z) && Math.abs(fb.x) <= 1e6 && Math.abs(fb.z) <= 1e6; })) return false; }
var eb = 0; try { eb = JSON.stringify(ab).length; } catch (fb) { return false; }
return eb <= 24000 && Ka(ab, false, 0);
}
function Ma(ab) {
if (!m(ab)) return false;
if (ab.eForro !== undefined && !(d(ab.eForro) && ab.eForro >= 0 && ab.eForro <= 0.2)) return false;
if (ab.perfilTerca !== undefined && !(typeof ab.perfilTerca === "string" && ab.perfilTerca.length > 0 && ab.perfilTerca.length <= 60)) return false;
if (ab.apoios !== undefined) {
if (!Array.isArray(ab.apoios) || ab.apoios.length > 64) return false;
for (var bb = 0; bb < ab.apoios.length; bb++) {
var cb = ab.apoios[bb]; if (!m(cb)) return false;
for (var db = 0, eb = ["ax", "az", "bx", "bz"]; db < eb.length; db++) if (!(d(cb[eb[db]]) && Math.abs(cb[eb[db]]) <= 1e6)) return false;
if (cb.y !== undefined && !(d(cb.y) && Math.abs(cb.y) <= 1e4)) return false;
}
}
if (ab.calc !== undefined && !m(ab.calc)) return false;
if (ab.fontes !== undefined && !m(ab.fontes)) return false;
if (ab.arestaQueda !== undefined && !(d(ab.arestaQueda) && ab.arestaQueda >= 0 && Math.round(ab.arestaQueda) === ab.arestaQueda)) return false;
if (ab.forroId !== undefined && !Ia(ab.forroId)) return false;
if (ab.v0 !== undefined && ab.v0 !== null && !(d(ab.v0) && ab.v0 > 0 && ab.v0 <= 100)) return false;
var fb = 0; try { fb = JSON.stringify(ab).length; } catch (gb) { return false; }
return fb <= 40000 && Ka(ab, false, 0);
}
function Na(ab) {
if (!ab || ab.op !== "borda" || !Ia(ab.id)) return false;
var bb = false;
if (ab.telhado !== undefined) { if (!Ia(ab.telhado)) return false; bb = true; }
if (ab.tipoBorda !== undefined) { if (!O[ab.tipoBorda]) return false; bb = true; }
if (ab.arestas !== undefined) {
if (!(Array.isArray(ab.arestas) && ab.arestas.length >= 1 && ab.arestas.length <= M.vertices && ab.arestas.every(function (fb) { return d(fb) && fb >= 0 && Math.round(fb) === fb; }))) return false;
bb = true;
}
for (var cb = 0, db = ["largura", "altura"]; cb < db.length; cb++) {
var eb = ab[db[cb]]; if (eb === undefined) continue;
if (eb !== null && !(d(eb) && eb > 0 && eb <= 2)) return false;
bb = true;
}
if (ab.cotaAuto !== undefined) { if (ab.cotaAuto !== null && typeof ab.cotaAuto !== "boolean") return false; bb = true; }
if (ab.declividadePct !== undefined) { if (ab.declividadePct !== null && !(d(ab.declividadePct) && ab.declividadePct >= 0 && ab.declividadePct <= 10)) return false; bb = true; }
if (ab.saidas !== undefined) { if (ab.saidas !== null && !(Array.isArray(ab.saidas) && ab.saidas.length <= 8 && ab.saidas.every(function (fb) { return d(fb) && fb >= 0 && fb <= 1; }))) return false; bb = true; }
if (ab.semDescida !== undefined) { if (ab.semDescida !== null && typeof ab.semDescida !== "boolean") return false; bb = true; }
if (ab.alturaAuto !== undefined) { if (ab.alturaAuto !== null && typeof ab.alturaAuto !== "boolean") return false; bb = true; }
if (ab.recuo !== undefined) { if (ab.recuo !== null && !(d(ab.recuo) && ab.recuo >= 0 && ab.recuo <= 0.5)) return false; bb = true; }
return bb;
}
var Oa = ["modo", "contorno", "furos", "inclinacao", "beiral", "nivelId", "base", "deslocBase", "tipoId", "tipoTelhado", "unir", "perfil", "origem", "ang", "inicio", "fim", "inclinacoes", "modelo", "anexarParedes", "distMeio", "conjunto", "calcMadeira", "calcMadeiraV1", "forma", "cor"];
var Pa = ["telhado", "tipoBorda", "arestas", "largura", "altura", "cotaAuto", "declividadePct", "saidas", "semDescida", "alturaAuto", "recuo"];
function Qa(ab) { return f(ab && ab.furos).map(function (bb) { return f(bb && bb.pontos).map(function (cb) { return [Number(cb.x), Number(cb.z)]; }); }).filter(function (bb) { return bb.length >= 3 && bb.every(function (cb) { return d(cb[0]) && d(cb[1]); }); }); }
function Ra(ab) { return f(ab).map(function (bb) { var cb = Array.isArray(bb) ? bb : f(bb && bb.pontos); return { pontos: cb.map(function (db) { var eb = S(db); return { x: j(eb[0]), z: j(eb[1]) }; }) }; }).filter(function (bb) { return bb.pontos.length >= 3; }); }
function Sa(ab, bb, cb) { return f(ab).map(function (db) { return { pontos: Ta(f(db && db.pontos), bb, cb) }; }); }
function Ta(ab, bb, cb) { return f(ab).map(function (db) { var eb = k(db); eb.x = j(Number(db.x) + bb); eb.z = j(Number(db.z) + cb); return eb; }); }
var Ua = ["ripas", "caibros", "tercas", "pontaletes", "madeiraM3", "acoKg", "telhasUn", "pregosKg", "fixacoesUn", "tesourasUn"];
(function () {
var ab = a.BimEdit; if (!ab || !ab.MEDIDAS_ORC) return;
var bb = { ripas: "m", caibros: "m", tercas: "m", pontaletes: "m", madeiraM3: "m3", acoKg: "kg", telhasUn: "un", pregosKg: "kg", fixacoesUn: "un", tesourasUn: "un" };
var cb = { ripas: "ripas do telhado (m)", caibros: "caibros do telhado (m)", tercas: "terças do telhado (m)", pontaletes: "pontaletes do telhado (m)", madeiraM3: "madeira da estrutura do telhado (m³)",
acoKg: "aço da estrutura do telhado (kg)", telhasUn: "telhas (peças)", pregosKg: "pregos do madeiramento (kg)", fixacoesUn: "fixações e parafusos (un)", tesourasUn: "tesouras (un)" };
Ua.forEach(function (db) {
if (!Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ORC, db)) ab.MEDIDAS_ORC[db] = bb[db];
if (ab.MEDIDAS_ROTULO && !Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ROTULO, db)) ab.MEDIDAS_ROTULO[db] = cb[db];
});
if (!Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ORC, "contraventoKg")) ab.MEDIDAS_ORC.contraventoKg = "kg";
if (ab.MEDIDAS_ROTULO && !Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ROTULO, "contraventoKg")) ab.MEDIDAS_ROTULO.contraventoKg = "aço do X e das correntes do conjunto (barra, kg)";
if (!Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ORC, "contrarrufoM")) ab.MEDIDAS_ORC.contrarrufoM = "m";
if (ab.MEDIDAS_ROTULO && !Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ROTULO, "contrarrufoM")) ab.MEDIDAS_ROTULO.contrarrufoM = "contrarrufo de encontro do conjunto (m)";
if (!Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ORC, "calcoKg")) ab.MEDIDAS_ORC.calcoKg = "kg";
if (ab.MEDIDAS_ROTULO && !Object.prototype.hasOwnProperty.call(ab.MEDIDAS_ROTULO, "calcoKg")) ab.MEDIDAS_ROTULO.calcoKg = "aço dos calços do conjunto (chapa, kg)";
})();
function Va(ab, bb) {
var cb = ab.length, db = S(ab[bb]), eb = S(ab[(bb + 1) % cb]), fb = V(eb, db), gb = X(fb);
if (!(gb > 1e-9)) return -1;
fb = [fb[0] / gb, fb[1] / gb];
var hb = [-fb[1], fb[0]], ib = -1, jb = -1e18, kb = 0;
for (var lb = 0; lb < cb; lb++) {
if (lb === bb) continue;
var mb = S(ab[lb]), nb = S(ab[(lb + 1) % cb]), ob = V(nb, mb), pb = X(ob);
if (!(pb > 1e-9)) continue;
ob = [ob[0] / pb, ob[1] / pb];
if (W(fb, ob) > -0.5) continue;
var qb = [(mb[0] + nb[0]) / 2, (mb[1] + nb[1]) / 2], rb = Math.abs(W(hb, V(qb, db)));
if (rb > jb + 1e-9 || (Math.abs(rb - jb) <= 1e-9 && pb > kb)) { ib = lb; jb = rb; kb = pb; }
}
return ib;
}
function Wa(ab, bb, cb) {
var db = f(ab);
if (db.length < 3) return { ok: false, erro: "Telhado sem contorno." };
var eb = [];
db.forEach(function (lb, mb) { if (!lb || lb.d !== false) eb.push(mb); });
if (eb.length !== 1) return { ok: false, erro: "Inverter o caimento vale para o telhado de 1 ÁGUA (uma aresta só define a inclinação); este tem " + eb.length + "." };
var fb = eb[0], gb = Va(db, fb);
if (gb < 0) return { ok: false, erro: "Não achei a aresta oposta ao beiral (contorno sem lado contrário)." };
var hb = [], ib = [], jb = cb;
var kb = db[fb] && db[fb].i != null ? db[fb].i : null;
hb.push({ op: "telhado", id: jb, aresta: fb, defineInclinacao: false });
hb.push({ op: "telhado", id: jb, aresta: gb, defineInclinacao: true });
if (kb != null) { hb.push({ op: "telhado", id: jb, aresta: fb, inclinacaoAresta: null }); hb.push({ op: "telhado", id: jb, aresta: gb, inclinacaoAresta: kb }); }
f(bb).forEach(function (lb) {
if (!lb || String(lb.telhado) !== String(jb)) return;
var mb = f(lb.arestas).map(Number), nb = false;
var ob = mb.map(function (qb) { if (qb === fb) { nb = true; return gb; } if (qb === gb) { nb = true; return fb; } return qb; });
if (nb) {
var pb = []; ob.forEach(function (qb) { if (pb.indexOf(qb) < 0) pb.push(qb); });
hb.push({ op: lb.op === "calha" ? "calha" : "borda", id: lb.id, arestas: pb });
ib.push("A borda " + lb.id + (lb.tipoBorda ? " (" + lb.tipoBorda + ")" : "") + " foi da aresta " + (fb + 1) + " para a " + (gb + 1) + ": acompanha o novo beiral.");
}
});
return { ok: true, de: fb, para: gb, ops: hb, avisos: ib };
}
function Xa(ab, bb) {
var cb = f(ab && ab.telhados).filter(function (gb) { return gb && String(gb.id) === String(bb); })[0];
if (!cb) return { ok: false, erro: "O telhado " + bb + " não existe no modelo." };
if (cb.modo !== "perimetro" || !f(cb.contorno).length) return { ok: false, erro: "Inverter o caimento vale para o telhado por perímetro (de 1 água)." };
var db = f(ab.bordas).filter(function (gb) { return gb && String(gb.telhado) === String(bb); }).map(function (gb) { return { op: "borda", id: gb.id, telhado: gb.telhado, tipoBorda: gb.tipoBorda, arestas: f(gb.arestas) }; })
.concat(f(ab.calhasEmbutidas).filter(function (gb) { return gb && String(gb.telhado) === String(bb); }).map(function (gb) { return { op: "calha", id: gb.id, telhado: gb.telhado, tipoBorda: "calha", arestas: f(gb.arestas) }; }));
var eb = Wa(cb.contorno.map(function (gb) { var hb = { x: gb.x, z: gb.z }; if (gb.d === false) hb.d = false; if (gb.i != null) hb.i = gb.i; return hb; }), db, bb);
if (eb.ok && cb.conjunto) { var fb = k(cb.conjunto); fb.arestaQueda = eb.para; eb.ops.push({ op: "telhado", id: bb, conjunto: fb }); eb.avisos.push("Conjunto: a queda foi para a aresta " + (eb.para + 1) + " — refazer a verificação das terças."); }
return eb;
}
function Ya(ab) { var bb = Math.round(ab * 10) / 10; return (bb === Math.round(bb) ? String(Math.round(bb)) : bb.toFixed(1)).replace(".", ","); }
function Za(ab, bb) {
var cb = f(ab && ab.tipoTelhado && ab.tipoTelhado.camadas).map(function (db) { return g(db.material) + " " + g(db.rotulo); }).join(" ");
return /laje|impermeabil|manta asf|concreto/i.test(g(bb && bb.nome) + " " + g(ab && ab.tipoId) + " " + cb);
}
function _a(ab, bb) {
var cb = g(bb && bb.nome) || g(ab && ab.tipoId); cb = cb.split(",")[0].replace(/\s+/g, " ").trim();
return (cb || "TIPO DE TELHA NÃO INFORMADO").toUpperCase();
}
var $a = {
perimetroVirtual: ya,
inverterCaimento: Wa, arestaOposta: Va,
inverterDoEstado: Xa,
contornoComInclinacoes: function (ab) {
var bb = f(ab && ab.contorno).map(function (cb) { return k(cb); });
if (ab && ab.inclinacoes != null) ca(ab.inclinacoes).forEach(function (cb, db) { if (!cb || !bb[db]) return; if (cb.d === false) { bb[db].d = false; delete bb[db].i; } else { delete bb[db].d; bb[db].i = cb.i; } });
return bb;
},
inverterNoModelo: function (ab) {
var bb = a.BIM, cb = bb && bb.editarEstado ? bb.editarEstado() : null;
var db = Xa(cb && cb.estado, ab);
if (!db.ok || !bb || !bb.editarLote) return db;
db.aplicado = !!bb.editarLote({ op: "lote", id: "inverter-caimento-" + String(ab) + "-" + String(new Date().getTime()), origem: "telhado", ops: k(db.ops) });
return db;
},
TIPOS: n, MEDIDAS_PACOTE: Ua, TELHAS: r, LIM: M, BORDAS: O, INCL_PADRAO: N, CAMPOS: Oa,
tipo: function (ab) { return R(ab) || Q(n[0]); },
telha: J, raioMinDaTelha: H, inclinacaoPadrao: I, recobrimento: K, dentro: _, pctGraus: L, avisosDaTelha: Aa, comprimentoDaAgua: za,
normTipo: Q,
prepararContorno: da,
deslocar: ea,
esqueleto: fa,
calcular: xa,
calcularBorda: Ha,
unir: Ga,
triangular: ia,
cortarSemiplano: ha,
menosConvexo: ja,
inclinacoesTexto: ca,
areaSinal: T,
yPlano: na,
furosDe: Qa,
opTelhadoValida: Ja,
opBordaValida: Na,
opValida: function (ab) { return ab && ab.op === "borda" ? Na(ab) : Ja(ab); },
op: function (ab, bb) {
bb = bb || {};
var cb = { op: "telhado", id: ab };
if (bb.modo === "extrusao") {
cb.modo = "extrusao";
cb.perfil = f(bb.perfil).map(function (ib) { return { u: j(Number(ib.u)), y: j(Number(ib.y)) }; });
cb.origem = { x: j(c(bb.origem && bb.origem.x, 0)), z: j(c(bb.origem && bb.origem.z, 0)) };
["ang", "inicio", "fim"].forEach(function (ib) { if (d(Number(bb[ib]))) cb[ib] = j(Number(bb[ib])); });
var db = e();
if (bb.forma && db) {
cb.forma = db.paraOp(bb.forma); if (!cb.forma) return null;
cb.perfil = ta(cb.forma);
}
} else {
var eb = f(bb.contorno).map(function (ib) { var jb = S(ib); var kb = { x: j(jb[0]), z: j(jb[1]) }; if (ib && ib.d === false) kb.d = false; if (ib && d(Number(ib.i)) && ib.i !== null) kb.i = Number(ib.i); if (ib && ib.pr != null && ib.pr !== "") { kb.pr = ib.pr; if (ib.pf) kb.pf = ib.pf; if (d(Number(ib.po)) && ib.po !== null) kb.po = Number(ib.po); } return kb; });
if (bb.aguas === 1 || bb.aguas === 2) {
var fb = eb.map(function (ib, jb) { var kb = eb[(jb + 1) % eb.length]; return Math.sqrt(Math.pow(kb.x - ib.x, 2) + Math.pow(kb.z - ib.z, 2)); });
var gb = Math.max.apply(null, fb);
eb.forEach(function (ib, jb) {
var kb = bb.aguas === 1 ? jb === 0 : (fb[jb] >= gb - 1e-6 || (eb.length === 4 && fb[(jb + 2) % 4] >= gb - 1e-6));
if (!kb) ib.d = false; else delete ib.d;
});
}
cb.contorno = eb;
if (bb.furos != null) { var hb = Ra(bb.furos); if (hb.length) cb.furos = hb; }
}
if (d(Number(bb.inclinacao)) && bb.inclinacao !== null) cb.inclinacao = j(Number(bb.inclinacao));
else if (bb.tipoId != null && d(I(bb.tipoId))) cb.inclinacao = j(I(bb.tipoId));
if (bb.modelo != null) cb.modelo = String(bb.modelo);
if (bb.anexarParedes === false) cb.anexarParedes = false;
if (bb.distMeio != null && d(Number(bb.distMeio))) cb.distMeio = j(Number(bb.distMeio));
if (d(Number(bb.beiral)) && bb.beiral !== null) cb.beiral = j(Number(bb.beiral));
if (bb.nivelId != null) cb.nivelId = String(bb.nivelId);
if (d(Number(bb.base)) && bb.base !== null) cb.base = j(Number(bb.base));
if (d(Number(bb.deslocBase)) && bb.deslocBase !== null) cb.deslocBase = j(Number(bb.deslocBase));
if (bb.tipoId != null) cb.tipoId = String(bb.tipoId);
if (bb.cor && e() && e().corValida(bb.cor)) { cb.cor = { hex: String(bb.cor.hex).toUpperCase() }; ["nome", "ral", "codigo", "id"].forEach(function (ib) { if (bb.cor[ib] != null) cb.cor[ib] = String(bb.cor[ib]).slice(0, 80); }); if (d(bb.cor.transparencia)) cb.cor.transparencia = bb.cor.transparencia; }
return Ja(cb) ? cb : null;
},
opBorda: function (ab, bb) {
bb = bb || {};
var cb = { op: "borda", id: ab, telhado: bb.telhado != null ? String(bb.telhado) : bb.telhado, tipoBorda: bb.tipoBorda, arestas: f(bb.arestas).map(Number) };
if (d(Number(bb.largura))) cb.largura = Number(bb.largura);
if (d(Number(bb.altura))) cb.altura = Number(bb.altura);
if (typeof bb.cotaAuto === "boolean") cb.cotaAuto = bb.cotaAuto; else if (cb.tipoBorda === "calha") cb.cotaAuto = true;
return Na(cb) ? cb : null;
},
aplicarOp: function (ab, bb) {
if (!ab || !bb) return false;
var cb = bb.telhados || (bb.telhados = {}), db = bb.ordemTe || (bb.ordemTe = []);
var eb = bb.bordas || (bb.bordas = {}), fb = bb.ordemBo || (bb.ordemBo = []), gb = bb.p3 || (bb.p3 = {});
if (ab.op === "telhado") {
if (!Ja(ab)) return false;
if (gb[ab.id] && gb[ab.id] !== "telhado") return false;
var hb = cb[ab.id], ib = !hb;
if (ib && !(ab.modo === "extrusao" ? f(ab.perfil).length : f(ab.contorno).length)) return false;
if (ib) { hb = cb[ab.id] = { id: ab.id, tipo: "telhado" }; db.push(ab.id); gb[ab.id] = "telhado"; }
if (l(ab, "calcMadeira") && ab.calcMadeira && hb.calcMadeira && (hb.calcMadeira.versao || 1) === 1 && !hb.calcMadeira.motor && !hb.calcMadeiraV1 && !l(ab, "calcMadeiraV1")) hb.calcMadeiraV1 = k(hb.calcMadeira);
Oa.forEach(function (ub) {
if (!l(ab, ub)) return;
if (ub === "calcMadeiraV1" && hb.calcMadeiraV1 && ab[ub] !== null) return;
if (ab[ub] === null) delete hb[ub]; else hb[ub] = k(ab[ub]);
});
if (l(ab, "tipoId") && ab.tipoId != null && !l(ab, "tipoTelhado")) delete hb.tipoTelhado;
if (l(ab, "contorno") && ab.contorno) { delete hb.inclinacoes; if (!l(ab, "furos")) delete hb.furos; }
if (l(ab, "sobrepor")) {
var jb = b("BimTelhadoEstrut", "./bimtelhadoestrut.js"), kb = jb && jb.mesclarSobrepor ? jb.mesclarSobrepor(hb.sobrepor, ab.sobrepor) : null;
if (kb) hb.sobrepor = kb; else delete hb.sobrepor;
}
if (l(ab, "aresta")) {
var lb = f(hb.contorno)[ab.aresta];
if (!lb) return false;
if (ab.defineInclinacao === false) lb.d = false; else if (ab.defineInclinacao === true) delete lb.d;
if (l(ab, "inclinacaoAresta")) { if (ab.inclinacaoAresta === null) delete lb.i; else lb.i = ab.inclinacaoAresta; }
if (hb.inclinacoes != null) delete hb.inclinacoes;
}
return true;
}
if (ab.op === "borda") {
if (!Na(ab)) return false;
if (gb[ab.id] && gb[ab.id] !== "borda") return false;
var mb = eb[ab.id];
if (!mb) {
if (ab.telhado == null || !f(ab.arestas).length) return false;
mb = eb[ab.id] = { id: ab.id, tipo: "borda", tipoBorda: ab.tipoBorda || "calha" }; fb.push(ab.id); gb[ab.id] = "borda";
}
Pa.forEach(function (ub) { if (!l(ab, ub)) return; if (ab[ub] === null) delete mb[ub]; else mb[ub] = k(ab[ub]); });
return true;
}
var nb = gb[ab.id], ob = nb === "telhado" ? cb[ab.id] : (nb === "borda" ? eb[ab.id] : null);
if (!ob) return false;
if (ab.op === "apagar") {
if (nb === "telhado") { delete cb[ab.id]; db.splice(db.indexOf(ab.id), 1); } else { delete eb[ab.id]; fb.splice(fb.indexOf(ab.id), 1); }
delete gb[ab.id]; return true;
}
if (ab.op === "orcar") { var pb = b("BimEdit", "./bimedit.js"); ob.servicos = pb && pb.limparServicos ? pb.limparServicos(ab.servicos) : []; return true; }
if (ab.op === "mover" && nb === "telhado") {
var qb = c(ab.dx, NaN), rb = c(ab.dz, NaN);
if (!(d(qb) || d(rb))) {
if (!(d(Number(ab.cx)) && d(Number(ab.cz)))) return false;
var sb = ob.modo === "extrusao" ? [c(ob.origem && ob.origem.x, 0), c(ob.origem && ob.origem.z, 0)] : (function () {
var ub = f(ob.contorno).map(function (wb) { return Number(wb.x); }), vb = f(ob.contorno).map(function (wb) { return Number(wb.z); });
return [(Math.min.apply(null, ub) + Math.max.apply(null, ub)) / 2, (Math.min.apply(null, vb) + Math.max.apply(null, vb)) / 2];
})();
qb = Number(ab.cx) - sb[0]; rb = Number(ab.cz) - sb[1];
}
qb = d(qb) ? qb : 0; rb = d(rb) ? rb : 0;
if (ob.contorno) ob.contorno = Ta(ob.contorno, qb, rb);
if (f(ob.furos).length) ob.furos = Sa(ob.furos, qb, rb);
if (qb || rb) f(ob.contorno).forEach(function (ub) { if (ub) { delete ub.pr; delete ub.pf; delete ub.po; } });
if (ob.origem) ob.origem = { x: j(c(ob.origem.x, 0) + qb), z: j(c(ob.origem.z, 0) + rb) };
var tb = a.BimCobertura; if ((qb || rb) && tb && tb.moverDesvios) tb.moverDesvios(bb, ab.id, qb, rb, function (ub) { return eb[ub] ? eb[ub].telhado : null; });
return true;
}
return false;
},
fim: function (ab, bb, cb) {
if (!ab || !bb) return bb;
var db = {};
if (ab.telhados) {
var eb = {}, fb = {}, gb = {};
var hb = ab.cob; if (hb && hb.plat) f(hb.ordPlat).forEach(function (kb) {
var lb = hb.plat[kb]; if (!lb || lb.telhado == null) return;
var mb = String(lb.telhado);
if (lb.herdar === true) {
if (!Array.isArray(lb.arestas) || !lb.arestas.length) { fb[mb] = true; gb[mb] = true; }
else if (fb[mb] !== true) { var nb = fb[mb] || (fb[mb] = {}), ob = gb[mb] || (gb[mb] = {}); lb.arestas.forEach(function (qb) { nb[Number(qb)] = true; ob[Number(qb)] = true; }); }
}
if (!Array.isArray(lb.arestas) || !lb.arestas.length) { eb[mb] = true; return; }
if (eb[mb] === true) return;
var pb = eb[mb] || (eb[mb] = {}); lb.arestas.forEach(function (qb) { pb[Number(qb)] = true; });
});
bb.telhados = f(ab.ordemTe).map(function (kb) {
var lb = ab.telhados[kb], mb = eb[String(kb)] && lb && lb.modelo ? eb[String(kb)] : (gb[String(kb)] || null);
var nb = null, ob = lb && lb.modo !== "extrusao" ? b("BimContorno", "./bimcontorno.js") : null;
if (ob && ob.temVinculo && ob.temVinculo(lb.contorno)) {
nb = ob.resolverVinculos(bb.caixas, lb.contorno);
if (!nb.usouGravado) lb.contorno = nb.contorno;
}
var pb = xa(lb, cb, mb ? { semBeiral: mb } : null), qb = mb;
if (pb && pb.ok && lb && lb.modelo && mb !== true && c(pb.beiralEf, 0) > 0) {
var rb = wa(pb, bb.caixas);
if (rb.length) {
var sb = {}; if (mb) Object.keys(mb).forEach(function (yb) { sb[yb] = true; }); rb.forEach(function (yb) { sb[yb] = true; });
var tb = xa(lb, cb, { semBeiral: sb });
if (tb && tb.ok) {
tb.semBeiralParede = rb.slice();
(tb.avisos = tb.avisos || []).push("Sem beiral na(s) aresta(s) " + rb.map(function (yb) { return yb + 1; }).join(", ") + ": encostada(s) em parede mais alta que o telhado (o telhado para na parede; rufo e contrarrufo).");
pb = tb; qb = sb;
}
}
}
if (pb && pb.ok && fb[String(kb)] && lb && lb.modo !== "extrusao") {
var ub = b("BimCobertura", "./bimcobertura.js");
if (ub && ub.recuosHerdados) {
var vb = ub.recuosHerdados(pb, bb.caixas, ab.cob, fb[String(kb)]), wb = Object.keys(vb.recuo).length;
if (wb) {
var xb = xa(lb, cb, { semBeiral: qb || gb[String(kb)] || null, recuo: vb.recuo });
if (xb && xb.ok) {
xb.recuoPlatibanda = vb.recuo;
(xb.avisos = xb.avisos || []).push("O telhado recua até a face de dentro da platibanda (arestas " + Object.keys(vb.recuo).map(function (yb) { return (Number(yb) + 1) + ": " + String(Math.round(vb.recuo[yb] * 1000) / 10).replace(".", ",") + " cm"; }).join("; ") + "), sem beiral.");
pb = xb;
} else (pb.avisos = pb.avisos || []).push("Não consegui recuar o telhado até a platibanda: " + (xb && f(xb.avisos)[0] ? f(xb.avisos)[0] : "o contorno ficaria inválido") + ".");
}
vb.avisos.forEach(function (yb) { (pb.avisos = pb.avisos || []).push(yb); });
}
}
if (nb && pb) {
pb.segueParedes = { ligadas: nb.ligadas, total: f(pb.contorno).length, mudou: !!nb.mudou, usouGravado: !!nb.usouGravado };
nb.avisos.forEach(function (yb) { (pb.avisos = pb.avisos || []).push(yb); });
if (nb.problemas.length) pb.problemas = (pb.problemas || []).concat(nb.problemas);
}
db[String(kb)] = pb; return pb;
});
var ib = {}; bb.telhados.forEach(function (kb) { ib[String(kb.id)] = { ok: kb.ok, aguasCalc: kb.aguasCalc }; });
bb.telhados.forEach(function (kb) {
if (kb.unir == null) return;
var lb = ib[String(kb.unir)];
if (!lb) { (kb.avisos = kb.avisos || []).push("O telhado a que este está unido não existe mais."); return; }
if (!kb.ok || !lb.ok) return;
var mb = Ga(kb, lb);
kb.unidoA = String(kb.unir); kb.areaRemovidaUniao = j(mb.removida); kb.rincaoUniao = j(mb.rincao);
Da(kb, kb.beirais ? kb.beirais.map(function (nb) { return [nb.x, nb.z]; }) : null);
});
}
if (bb.telhados && bb.telhados.some(function (kb) { return kb && kb.ok && kb.modelo; })) {
var jb = b("BimTelhadoEstrut", "./bimtelhadoestrut.js");
if (jb && jb.modelar) bb.telhados.forEach(function (kb) {
if (!kb || !kb.ok || !kb.modelo) return;
var lb = null, mb = kb;
if (kb.modo === "extrusao" && kb.calcMadeira && kb.calcMadeira.motor) { mb = null; try { mb = ya(kb); } catch (ob) { mb = null; } if (!mb) { (kb.avisos = kb.avisos || []).push("Madeira do motor NÃO aplicada ao desenho: o perfil da extrusão deixou de ser simétrico de 2 águas (ou o retângulo virtual não fecha). O cálculo da madeira continua gravado; volte o perfil ao simétrico ou use o telhado por contorno."); mb = kb; } }
try { lb = jb.modelar(mb, bb, { ctxCob: ab.cob, assincrono: !!(jb && jb._telaViva) }); } catch (ob) { lb = { ok: false, avisos: ["O gerador do telhado falhou: " + (ob && ob.message)] }; }
if (!lb) return;
kb.pacote = lb;
if (lb.ok) {
kb.espessuraTipo = kb.espessura; kb.espessura = lb.espessura;
if (kb.anexarParedes !== false && f(lb.paredes).length) {
var nb = {}; lb.paredes.forEach(function (ob) { nb[String(ob)] = 1; });
f(bb.caixas).forEach(function (ob) { if (ob && ob.tipo === "parede" && nb[String(ob.id)] && !ob.anexarTopo && ob.anexarTelhado !== "nao") { ob.anexarTopo = true; ob.anexarTopoAuto = String(kb.id); } });
}
}
f(lb.avisos).forEach(function (ob) { (kb.avisos = kb.avisos || []).push(ob); });
});
}
if (ab.bordas) bb.bordas = f(ab.ordemBo).map(function (kb) { return Ha(ab.bordas[kb], db); });
return bb;
},
medidas: function (ab, bb) {
var cb = bb ? function (eb) { return eb; } : i, db = {};
if (!ab) return db;
if (ab.tipo === "borda") { db.un = 1; db.comprimento = cb(c(ab.comprimento, 0)); db.area = cb(c(ab.area, 0)); db.areaBruta = db.area; return db; }
db.un = 1; db.area = cb(c(ab.area, 0)); db.areaBruta = db.area; db.areaProjecao = cb(c(ab.areaProjecao, 0)); db.volume = cb(c(ab.volume, 0));
db.comprimento = cb(c(ab.cumeeira, 0));
db.espigao = cb(c(ab.espigao, 0)); db.rincao = cb(c(ab.rincao, 0)); db.beiral = cb(c(ab.comprimentoBeiral, 0)); db.empena = cb(c(ab.comprimentoEmpena, 0));
if (ab.pacote && ab.pacote.ok && ab.pacote.medidas) Ua.forEach(function (eb) { db[eb] = cb(c(ab.pacote.medidas[eb], 0)); });
if (ab.pacote && ab.pacote.ok && ab.pacote.medidas && ab.pacote.medidas.contraventoKg != null) db.contraventoKg = cb(c(ab.pacote.medidas.contraventoKg, 0));
if (ab.pacote && ab.pacote.ok && ab.pacote.medidas && ab.pacote.medidas.calcoKg != null) db.calcoKg = cb(c(ab.pacote.medidas.calcoKg, 0));
if (ab.conjunto && ab.rufoEnc) db.contrarrufoM = cb(c(ab.rufoEnc.contraM, 0));
return db;
},
superficies: function (ab) {
var bb = [];
if (!ab || !ab.ok) return bb;
f(ab.aguasCalc).forEach(function (cb) {
cb.pecas.forEach(function (db) {
var eb = db.pts.map(function (gb) { return [gb.x, gb.z]; }), fb = cb.plano;
if (eb.length < 3) return;
bb.push({ chave: [4, fb, eb], id: ab.id, telhado: true, esp: c(ab.espessura, 0), bordas: eb.map(function (gb, hb) { return [gb, eb[(hb + 1) % eb.length]]; }), dobras: [],
cobre: function (gb, hb, ib) { var jb = [gb, hb]; ib = ib || 0; return _(jb, eb) || eb.some(function (kb, lb) { return Z(jb, kb, eb[(lb + 1) % eb.length]) <= ib + 1e-7; }); },
y: function (gb, hb) { return na(fb, gb, hb); } });
});
});
return bb;
},
alturaEm: function (ab, bb, cb) {
var db = null;
f(ab && ab.aguasCalc).forEach(function (eb) { eb.pecas.forEach(function (fb) { if (_([bb, cb], fb.pts.map(function (hb) { return [hb.x, hb.z]; }))) { var gb = na(eb.plano, bb, cb); if (db == null || gb < db) db = gb; } }); });
return db;
},
opTrocarTipo: function (ab, bb, cb) {
if (R(cb)) return { op: "telhado", id: bb, tipoId: String(cb), tipoTelhado: null };
var db = f(ab && ab.telhados).filter(function (eb) { return eb && eb.tipoTelhado && eb.tipoTelhado.id === String(cb); })[0];
if (db) return { op: "telhado", id: bb, tipoTelhado: { id: db.tipoTelhado.id, rotulo: db.tipoTelhado.rotulo, camadas: k(db.tipoTelhado.camadas) } };
return null;
},
resumoPlanta: function (ab) {
var bb = b("BimCobertura", "./bimcobertura.js");
return f(ab && ab.telhados).map(function (cb) {
var db = { id: cb.id, ok: !!cb.ok, nome: g(cb.tipoTelhado && cb.tipoTelhado.rotulo), avisos: f(cb.avisos).slice() };
db.tipoTelhado = cb.tipoTelhado ? { id: cb.tipoTelhado.id, rotulo: cb.tipoTelhado.rotulo, espessura: cb.espessura } : null;
var eb = J(cb.tipoId);
db.telha = eb ? { fabricante: eb.fabricante, produto: eb.produto, inclinacaoMinPct: eb.inclinacaoMinPct, vaoMaxEntreApoios: eb.vaoMaxEntreApoios, fonteVao: eb.vaoFonte } : null;
db.contorno = f(cb.arestasCalc).map(function (gb) { return { x: gb.parede.a.x, z: gb.parede.a.z }; });
db.beiral = cb.beirais ? cb.beirais.map(function (gb) { return { x: gb.x, z: gb.z }; }) : null;
db.beiralEf = cb.beiralEf; db.cotaApoio = cb.cotaApoio; db.cotaCumeeira = cb.cotaCumeeira;
db.areaProjecao = i(c(cb.areaProjecao, 0)); db.area = i(c(cb.area, 0));
db.linhas = { cumeeira: i(c(cb.cumeeira, 0)), espigao: i(c(cb.espigao, 0)), rincao: i(c(cb.rincao, 0)) };
db.inclinacoes = f(cb.arestasCalc).map(function (gb) {
var hb = gb.define ? c(gb.inclinacao, 0) : null;
return { aresta: gb.orig, define: !!gb.define, pct: hb, graus: hb == null ? null : i(L(hb)), texto: hb == null ? "oitão (sem inclinação)" : "i = " + hb.toFixed(1).replace(".", ",") + " %" };
});
db.aguas = f(cb.aguasCalc).map(function (gb) {
var hb = gb.plano || {}, ib = Math.sqrt((hb.bx || 0) * (hb.bx || 0) + (hb.bz || 0) * (hb.bz || 0)), jb = 0, kb = 0, lb = 0, mb = 0, nb = 0, ob = Infinity, pb = -Infinity;
f(gb.pecas).forEach(function (tb) {
var ub = f(tb.pts).map(function (wb) { return [wb.x, wb.z]; }), vb = Math.abs(T(ub));
ub.forEach(function (wb) { mb += wb[0] * vb / Math.max(ub.length, 1); nb += wb[1] * vb / Math.max(ub.length, 1); });
lb += vb;
});
if (lb > 0) { mb /= lb; nb /= lb; } else { mb = c(cb.cx, 0); nb = c(cb.cz, 0); }
if (ib > 1e-9) { jb = -hb.bx / ib; kb = -hb.bz / ib; }
f(gb.pecas).forEach(function (tb) { f(tb.pts).forEach(function (ub) { var vb = ub.x * jb + ub.z * kb; if (vb < ob) ob = vb; if (vb > pb) pb = vb; }); });
var qb = isFinite(ob) ? pb - ob : 0, rb = Math.max(0.5, Math.min(1.5, qb * 0.3)), sb = c(gb.inclinacao, 0);
return { aresta: gb.aresta, pct: sb, graus: i(L(sb)), area: i(gb.area), areaProjecao: i(gb.areaProjecao), centro: { x: i(mb), z: i(nb) },
seta: ib > 1e-9 ? { de: { x: i(mb - jb * rb / 2), z: i(nb - kb * rb / 2) }, para: { x: i(mb + jb * rb / 2), z: i(nb + kb * rb / 2) }, sentido: { x: i(jb), z: i(kb) } } : null,
texto: ib > 1e-9 ? "i = " + sb.toFixed(1).replace(".", ",") + " %" : "plano" };
});
db.calhas = []; db.rufos = []; db.platibandas = []; db.condutores = [];
if (bb && bb.resumoDoTelhado) { var fb = bb.resumoDoTelhado(ab, cb.id); db.calhas = fb.calhas; db.rufos = fb.rufos; db.platibandas = fb.platibandas; db.condutores = fb.condutores; }
return db;
});
},
caimentosPlanta: function (ab, bb) {
bb = bb || {};
var cb = this.resumoPlanta(ab), db = {}, eb = [];
f(ab && ab.telhados).forEach(function (fb) { db[String(fb.id)] = fb; });
cb.forEach(function (fb) {
var gb = db[String(fb.id)] || {};
if (!fb.ok) return;
if (bb.nivelId != null && gb.nivelId != null && String(gb.nivelId) !== String(bb.nivelId)) return;
var hb = Za(gb, fb), ib = _a(gb, fb);
fb.aguas.forEach(function (jb) {
if (!jb.seta || !(jb.pct > 0)) return;
var kb = Ya(jb.pct);
eb.push({ telhadoId: fb.id, aresta: jb.aresta, centro: { x: jb.centro.x, z: jb.centro.z }, sentido: { x: jb.seta.sentido.x, z: jb.seta.sentido.z }, pct: jb.pct,
texto: kb + "%", rotulo: hb ? "LAJE IMPERMEABILIZADA i=" + kb + "%" : ib, plano: hb });
});
});
return eb;
},
caimentoAuto: function (ab, bb) { return bb === "ra-planta-cobertura" || /cobertura|platibanda|telhado/i.test(g(ab)); },
quadroCobertura: function (ab, bb) {
bb = bb || {};
var cb = b("BimCobertura", "./bimcobertura.js"), db = this.resumoPlanta(ab), eb = {}, fb = [], gb = {}, hb = f(ab && ab.bordas);
f(ab && ab.telhados).forEach(function (mb) { eb[String(mb.id)] = mb; });
db.forEach(function (mb) {
var nb = eb[String(mb.id)] || {};
if (!mb.ok) return;
if (bb.nivelId != null && nb.nivelId != null && String(nb.nivelId) !== String(bb.nivelId)) return;
var ob = Za(nb, mb), pb = ob ? "LAJE IMPERMEABILIZADA" : _a(nb, mb), qb = ob ? "laje" : pb;
var rb = gb[qb];
if (!rb) { rb = gb[qb] = { tipo: pb, plano: ob, pcts: [], area: 0, areaProj: 0, telhas: 0, telhasOk: true, cumeeira: 0, espigao: 0, rincao: 0, calha: 0, rufo: 0, n: 0 }; fb.push(rb); }
rb.n++; rb.area += c(mb.area, 0); rb.areaProj += c(mb.areaProjecao, 0);
mb.aguas.forEach(function (vb) { if (vb.pct > 0 && rb.pcts.indexOf(vb.pct) < 0) rb.pcts.push(vb.pct); });
rb.cumeeira += c(mb.linhas.cumeeira, 0); rb.espigao += c(mb.linhas.espigao, 0); rb.rincao += c(mb.linhas.rincao, 0);
var sb = nb.pacote && nb.pacote.ok && nb.pacote.medidas ? nb.pacote.medidas : null, tb = null;
if (sb && d(sb.telhasPecas) && sb.telhasPecas > 0) tb = sb.telhasPecas;
else if (sb && d(sb.telhasUn) && sb.telhasUn > 0) tb = sb.telhasUn;
else { var ub = b("BimTelhadoEstrut", "./bimtelhadoestrut.js"); try { tb = ub && ub.telhasDaGeometria ? ub.telhasDaGeometria(nb, $a.telha(nb.tipoId)) : null; } catch (vb) { tb = null; } }
if (d(tb) && tb > 0 && !ob) rb.telhas += tb; else rb.telhasOk = false;
mb.calhas.forEach(function (vb) { rb.calha += c(vb.comprimento, 0); });
mb.rufos.forEach(function (vb) { if (vb.tipo !== "testeira") rb.rufo += c(vb.comprimento, 0); });
hb.forEach(function (vb) {
if (!vb || String(vb.telhado) !== String(mb.id) || !d(vb.comprimento)) return;
if (vb.tipoBorda === "calha") rb.calha += vb.comprimento; else if (vb.tipoBorda === "rufo") rb.rufo += vb.comprimento;
});
});
function ib(mb, nb) { return nb === false ? "—" : h(mb).toFixed(2).replace(".", ","); }
var jb = !!cb;
var kb = fb.map(function (mb) {
var nb = Math.min.apply(null, mb.pcts), ob = Math.max.apply(null, mb.pcts);
var pb = !mb.pcts.length ? "—" : (nb === ob ? Ya(nb) + "%" : Ya(nb) + "–" + Ya(ob) + "%");
return [mb.tipo, pb, ib(mb.area), mb.telhasOk && mb.telhas > 0 ? String(Math.round(mb.telhas)) : "—", ib(mb.cumeeira), ib(mb.espigao), ib(mb.rincao), ib(mb.calha, jb || mb.calha > 0), ib(mb.rufo, jb || mb.rufo > 0)];
});
var lb = fb.reduce(function (mb, nb) { mb.area += nb.area; mb.telhas += nb.telhas; if (!(nb.telhasOk && nb.telhas > 0)) mb.telhasOk = false; return mb; }, { area: 0, telhas: 0, telhasOk: true });
if (!kb.length) kb.push(["Nenhum telhado", "—", "—", "—", "—", "—", "—", "—", "—"]);
else if (kb.length > 1) kb.push(["TOTAL", "", ib(lb.area), lb.telhasOk ? String(Math.round(lb.telhas)) : "", "", "", "", "", ""]);
return { titulo: "INFORMAÇÕES SOBRE A COBERTURA", cabecalho: ["Tipo de telha", "Inclinação", "Área (m²)", "Telhas (un)", "Cumeeira (m)", "Espigão (m)", "Rincão (m)", "Calha (m)", "Rufo (m)"],
linhas: kb, dados: { grupos: fb, areaTotal: h(lb.area) }, avisos: [] };
},
textoInclinacoes: function (ab) {
return f(ab && ab.contorno).map(function (bb) { return bb && bb.d === false ? "-" : String(d(Number(bb && bb.i)) && bb.i !== null ? Number(bb.i) : c(ab.inclinacao, N)).replace(".", ","); }).join(";");
}
};
a.BimTelhado = $a;
if (typeof module !== "undefined" && module.exports) module.exports = $a;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
