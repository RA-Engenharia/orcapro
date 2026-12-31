/*RA:32cdb291af6c6d1547bd787e0df3e467:d10e563ef52aea9c99c51c3d96ceb68d*/
(function (a) {
"use strict";
function b(J, K) {
if (a[J]) return a[J];
if (typeof require === "function") { try { return require("./" + K); } catch (L) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
var d = Math.PI / 180;
function e(J, K) { var L = typeof J === "number" ? J : parseFloat(String(J == null ? "" : J).replace(",", ".")); return isFinite(L) ? L : K; }
function f(J) { return J == null ? "" : String(J); }
function g(J, K, L) { return J < K ? K : (J > L ? L : J); }
var h = "https://www.taschibra.com.br/pt_BR/produto/", i = "https://stella.com.br/";
var j = {
"pl-tb-lux18-red-sob": { W: 18, lm: 1260, K: [3000, 4000, 6500], ab: 120, mm: { d: 210, h: 26 }, link: h + "teto/painelplafon-sobrepor-led/painel-led-18w-lux-redondo-sobrepor-3000k/18129" },
"pl-tb-lux18-qua-sob": { W: 18, lm: 1260, K: [3000, 6500], ab: 120, mm: { l: 210, h: 25 }, link: h + "teto/painelplafon-sobrepor-led/painel-led-18w-lux-quadrado-sobrepor-3000k/18137" },
"pa-tb-lux18-red-emb": { W: 18, lm: 1260, K: [3000, 4000, 6500], ab: 120, mm: { d: 220, h: 15, nicho: 205 }, link: h + "teto/painelplafon-embutir-led/painel-led-18w-lux-redondo-embutir-3000k/18111" },
"pa-tb-lux18-qua-emb": { W: 18, lm: 1260, K: [3000, 4000, 6500], ab: 120, mm: { l: 216, h: 15, nicho: 205 }, link: h + "teto/painelplafon-embutir-led/painel-led-18w-lux-quadrado-embutir-3000k/18121" },
"pl-st-eco18-sob": { W: 18, lm: 1500, K: [3000, 4000], ab: 120, mm: { ies_l: 190, ies_h: 30 }, link: i + "produto/plafon-sobrepor-eco-18w" },
"pa-st-eco18-emb": { W: 18, lm: 1500, K: [3000, 4000], ab: 120, mm: { ies_l: 202, ies_h: 3 }, link: i + "produtos/detalhes/painel-de-embutir-eco-143" },
"sp-tb-alltop-mr16": { W: 5, lm: 400, K: [3000, 6500], ab: 38, mm: { l: 90, h: 27, nicho: 72 }, link: h + "teto/spot-embutir-led/spot-embutir-quadrado-alltop-led-mr16-5w-3000k-38o-br/18356" },
"sp-tb-conecta-mr16": { W: 15, lm: null, K: null, ab: null, mm: { l: 102, h: 36, nicho: 95 }, link: h + "teto/spot-embutir-slamp/spot-embutir-conecta-quadrado-recuado-br-mr16/12321" },
"sp-tb-conecta-ar70": { W: 20, lm: null, K: null, ab: null, mm: { l: 130, h: 36, nicho: 120 }, link: h + "teto/spot-embutir-slamp/spot-embutir-conecta-quadrado-recuado-br-ar70/12324" },
"sp-tb-conecta-ar111": { W: 20, lm: null, K: null, ab: null, mm: { l: 170, h: 36, nicho: 160 }, link: h + "teto/spot-embutir-slamp/spot-embutir-conecta-quadrado-recuado-br-ar111/12333" },
"lp-tb-mr16-tdl25-4w": { W: 4, lm: 250, K: [2700], ab: 38, mm: { d: 50, h: 54 }, link: h + "lampadas/led-foco/lampada-led-mr16-tdl-25-4w-380-2700k/19075" },
"lp-tb-ar70-24-48w": { W: 4.8, lm: 300, K: [4000], ab: 24, mm: { d: 70, h: 71 }, link: h + "lampadas/led-foco/lampada-led-ar70-24o-autovolt-4000k-gu10/18971" },
"lp-tb-ar111-24-12w": { W: 12, lm: 720, K: [2700], ab: 24, mm: { d: 111, h: 76 }, link: h + "lampadas/led-foco/lampada-led-ar111-24o-12w-2700k-gu10/17733" },
"lp-tb-tkl60-9w-3000k": { W: 9, lm: 803, K: [3000], ab: null, mm: { d: 60, h: 110 }, link: h + "lampadas/led-bulbo/lampada-led-tkl-60-9w-3000k/16556" },
"lp-tb-tkl40-7w-3000k": { W: 7, lm: 560, K: [3000], ab: null, mm: { d: 60, h: 110 }, link: h + "lampadas/led-bulbo/lampada-led-tkl-40-7w-3000k/15193" },
"lp-tb-tvl25-3w-2700k-e14": { W: 3, lm: 210, K: [2700], ab: 180, mm: { d: 35, h: 123 }, link: h + "lampadas/led-bulbo/lampada-led-vela-bico-torcido-tvl-25-3w-2700k-e14/17726" },
"lp-tb-g9-3w-3000k": { W: 3, lm: 200, K: [3000], ab: 300, mm: { d: 16.2, h: 53 }, link: h + "lampadas/led-g9/lampada-led-bipino-g9-25-3w-3000k/16869" },
"tr-st-trace-spot5": { W: 5, lm: 500, K: [3000], ab: 34, mm: { d: 40, h: 102 }, link: i + "produtos/detalhes/trace-332" },
"tr-tb-direct-mr16": { W: 6, lm: 450, K: [3000, 6500], ab: 38, mm: { c: 114, l: 59, h: 94 }, link: h + "perfiltrilho/trilho/spot-led-trilho-direct-mr16-6w-3000k-branco/18461" },
"pe-tb-td1003-cupula": { W: 60, lm: null, K: null, ab: null, mm: { d: 140, h: 330, cabo: 900 }, link: h + "teto/pendente-slamp/luminaria-pendente-taschibra-td-1003-e-27-branco-fosco/15342" },
"pe-tb-factory-m": { W: 60, lm: null, K: null, ab: null, mm: { d: 375, h: 335, cabo: 1400 }, link: h + "teto/pendente-slamp/pendente-taschibra-factory-m-branca/18372" },
"pe-st-plane60": { W: 16, lm: 1800, K: [3000, 4000, 5000], ab: 140, mm: { ies_l: 66, ies_c: 591, ies_h: 28 }, link: i + "produtos/detalhes/plane-379" },
"pe-tb-jabuticaba": { W: 100, lm: null, K: null, ab: null, mm: { c: 570, l: 250, h: 250, cabo: 900 }, link: h + "teto/pendente-slamp/pendente-taschibra-jabuticaba-4xg9/18873" },
"ar-tb-ray10": { W: 10, lm: null, K: [2700], ab: null, mm: { c: 95, l: 58, h: 180 }, link: h + "parede/arandela-led/arandela-taschibra-ray-led-10w-2700k-branca/18147" },
"ar-tb-quadre": { W: 4, lm: 280, K: [3000, 6500], ab: null, mm: { c: 86, l: 30, h: 122 }, link: h + "parede/arandela-led/arandela-led-quadre-3000k-branco/18792" },
"lu-tb-glam6": { W: 240, lm: null, K: null, ab: null, mm: { d: 580, h: 540, cabo: 500 }, link: h + "teto/lustre-slamp/lustre-de-cristal-taschibra-glam-transparente-6xe14/18879" },
"lu-tb-imperio400": { W: 240, lm: null, K: null, ab: null, mm: { d: 400, h: 650, cabo: 1200 }, link: h + "teto/pendente-slamp/pendente-taschibra-imperio-400-cristal-transparente-6xe14/18895" },
"lu-tb-equilibrium6": { W: 240, lm: null, K: null, ab: null, mm: { d: 420, h: 230, cabo: 1100 }, link: h + "teto/pendente-slamp/pendente-taschibra-equilibrium-6xe27-preta/14320" },
"fi-st-full19": { W: 19, lm: 2100, K: [2700, 3000, 4000], V: 24, ab: null, mm: {}, link: i + "produtos/detalhes/fita-full-led-24v-pro-176" },
"fi-st-alllight14": { W: 14, lm: 900, K: [4000], V: 24, ab: null, mm: {}, link: i + "produtos/detalhes/fita-all-light-24v-pro-387" },
"vt-ventisol-windlight": { W: 130, lm: null, K: null, ab: null, mm: { d: 960 }, link: "https://www.telhanorte.com.br/ventilador-de-teto-110v-com-3-pas-wind-light-preto-e-mogno-ventisol-1207105/p" },
"vt-spirit-led": { W: 135, lm: 800, K: [6500], ab: null, mm: {}, link: "https://www.telhanorte.com.br/ventilador-de-teto-led-repelente-com-controle-3-pas-127v-135w-branco-spirit-1592351/p" },
"vt-arno-ultimate": { W: 150, lm: null, K: null, ab: null, mm: { d: 1200 }, link: "https://www.buscape.com.br/ventilador-circulador/ventilador-de-teto-arno-ultimate-3-pas" }
};
var k = {
"pl-tb-lux18-red-sob": { m: "Alumínio", ip: "IP20", fp: "0,5", ef: "70", vida: 20000, gar: "1 ano", uso: "Interno", t: "100-240 V (autovolt), 50/60 Hz", dim: "Não", cod: "18129/18288/18130" },
"pl-tb-lux18-qua-sob": { m: "Alumínio", ip: "IP20", fp: "0,5", ef: "70", vida: 20000, gar: "1 ano", uso: "Interno", t: "100-240 V (autovolt), 50/60 Hz", dim: "Não", cod: "18137/18138" },
"pa-tb-lux18-red-emb": { m: "Alumínio", ip: "IP20", fp: "0,5", ef: "70", vida: 20000, gar: "1 ano", uso: "Interno", t: "100-240 V (autovolt), 50/60 Hz", dim: "Não", cod: "18111/18280/18112" },
"pa-tb-lux18-qua-emb": { m: "Alumínio", ip: "IP20", fp: "0,5", ef: "70", vida: 20000, gar: "1 ano", uso: "Interno", t: "100-240 V (autovolt), 50/60 Hz", dim: "Não", cod: "18121/18284/18122" },
"pl-st-eco18-sob": { m: "Policarbonato", fp: ">0,9", ef: "83", vida: 25000, t: "100-240 Vca", cod: "STH21963Q/30, STH21963Q/40" },
"pa-st-eco18-emb": { m: "Policarbonato", fp: ">0,9", ef: "83", vida: 25000, t: "100-240 Vca", cod: "STH9953Q/30, STH9953Q/40" },
"sp-tb-alltop-mr16": { m: "Plástico", ip: "IP20", fp: "0,5", ef: "80", vida: 15000, gar: "1 ano", uso: "Interno", t: "100-240 V (autovolt), 50/60 Hz", cod: "18356" },
"sp-tb-conecta-mr16": { m: "Plástico e metal", gar: "90 dias", soq: "GU10, até 15 W", uso: "Interno", t: "250 V max (soquete GU10)", cod: "12321" },
"sp-tb-conecta-ar70": { m: "Plástico e metal", gar: "90 dias", soq: "GU10, até 20 W", uso: "Interno", t: "250 V max (soquete GU10)", cod: "12324" },
"sp-tb-conecta-ar111": { m: "Plástico e metal", gar: "90 dias", soq: "GU10, até 20 W", uso: "Interno", t: "250 V max (soquete GU10)", cod: "12333" },
"tr-st-trace-spot5": { ef: "100", vida: 25000, t: "100-240 Vca", cod: "STL22416BR/30, STL22416PTO/30" },
"tr-tb-direct-mr16": { m: "ABS e metal", fp: "0,5", vida: 25000, gar: "1 ano", uso: "Interno", dim: "Não", cod: "18461" },
"pe-tb-td1003-cupula": { m: "Alumínio e plástico", gar: "90 dias", soq: "E27, até 60 W", uso: "Interno", t: "250 V max", cod: "15342" },
"pe-tb-factory-m": { m: "Alumínio e plástico", gar: "90 dias", soq: "E27, até 60 W", uso: "Interno", t: "250 V max", cod: "18372" },
"pe-st-plane60": { m: "Policarbonato", fp: ">0,92", ef: "112 a 125", vida: 25000, t: "100-240 Vca", cod: "STL23931/30, /40, /50" },
"pe-tb-jabuticaba": { m: "Metal e vidro", gar: "90 dias", soq: "G9, 4 × até 25 W", uso: "Interno", t: "250 V max", cod: "18873" },
"ar-tb-ray10": { m: "Alumínio, componentes eletrônicos", ip: "IP20", fp: "0,5", vida: 15000, gar: "1 ano", uso: "Interno", cod: "18147" },
"ar-tb-quadre": { m: "Plástico, placa de circuito impresso e componentes eletrônicos", ip: "IP65", fp: "0,5", vida: 15000, gar: "1 ano", uso: "Interno/Externo", cod: "18792" },
"lu-tb-glam6": { m: "Cristal (vidro) e metal", gar: "90 dias", soq: "E14, 6 × até 40 W", uso: "Interno", t: "250 V max", cod: "18879" },
"lu-tb-imperio400": { m: "Cristal e metal", gar: "90 dias", soq: "E14, 6 × até 40 W", uso: "Interno", t: "250 V max", cod: "18895" },
"lu-tb-equilibrium6": { m: "Alumínio, aço e plástico", gar: "90 dias", soq: "E27, 6 × até 40 W", uso: "Interno", t: "250 V max", cod: "14320" },
"fi-st-full19": { vida: 25000, gar: "2 anos", t: "24 V cc", dim: "Sim", cod: "STL21836/27, /30, /40" },
"fi-st-alllight14": { vida: 25000, gar: "2 anos", t: "24 V cc", dim: "Sim", cod: "STL23830/40" },
"vt-ventisol-windlight": { t: "110/127 V ou 220 V (versoes separadas, nao bivolt)", cod: "Ref. Telhanorte 1207105 (110 V)" },
"vt-spirit-led": { t: "127 V (ref. 1592351) / 220 V 130 W (ref. 1592360)", cod: "Ref. Telhanorte 1592351 (127 V) / 1592360 (220 V)" },
"vt-arno-ultimate": { t: "127 V ou 220 V", cod: "modelo Ultimate (VX13/VX14/VX15 citados em ofertas)" }
};
function l() {
var J = "Propriedades físicas", K = " (vazio = a página do fabricante não traz)";
return [n("Material_corpo", "texto", "", J, "Material" + K), n("Grau_protecao", "texto", "", J, "Grau de proteção IP" + K), n("Tensao_ficha", "texto", "", J, "Tensão de operação" + K), n("Fator_potencia", "texto", "", J, "Fator de potência" + K),
n("Eficacia_lm_W", "texto", "", J, "Eficiência luminosa (lm/W)" + K), n("Vida_util_h", "numero", 0, J, "Vida útil declarada (h); 0 = a página não traz"), n("Garantia", "texto", "", J, "Garantia do fabricante" + K), n("Uso", "texto", "", J, "Interno ou externo" + K),
n("Dimerizavel", "texto", "", J, "Aceita dimmer?" + K), n("Soquete", "texto", "", J, "Soquete e potência máxima da lâmpada" + K), n("Peso_kg", "numero", 0, J, "Peso da peça (kg); 0 = a página não traz, e a soma de peso acusa a falta"),
n("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante (uma por temperatura de cor)")];
}
function m(J) {
var K = k[J] || {}, L = {};
[["Material_corpo", "m"], ["Grau_protecao", "ip"], ["Tensao_ficha", "t"], ["Fator_potencia", "fp"], ["Eficacia_lm_W", "ef"], ["Vida_util_h", "vida"], ["Garantia", "gar"], ["Uso", "uso"], ["Dimerizavel", "dim"], ["Soquete", "soq"], ["Codigo_fabricante", "cod"]]
.forEach(function (M) { if (K[M[1]] != null) L[M[0]] = K[M[1]]; });
return L;
}
function n(J, K, L, M, N, O) {
var P = { nome: J, tipoDado: K, escopo: O || "tipo", valor: L, grupo: M || "Dimensões" };
if (N) P.descricao = N;
return P;
}
function o(J, K, L, M, N) { var O = { nome: J, tipoDado: K, escopo: "tipo", formula: L, grupo: M }; if (N) O.descricao = N; return O; }
var p = "Modelagem (o catálogo não publica esta cota): confira na peça comprada.";
function q(J, K) {
K = K || {};
var L = [
n("Emissor", "texto", J, "Fotometria", "Como a família vira luz (não mudar): " + J),
n("Produto", "texto", "", "Fotometria", "Id do produto no catálogo de iluminação da RA (data/iluminacao-catalogo.json)"),
n("Fonte", "texto", "", "Fotometria", "Página do fabricante de onde saíram os números deste tipo"),
n("Pendente", "texto", "", "Fotometria", "O que o catálogo não publica e falta para a luz (vazio = completo)"),
n("Temperatura_K", "numero", 3000, "Fotometria", "Temperatura de cor (K) do catálogo"),
n("Angulo_facho", "angulo", 120, "Fotometria", "Abertura do facho (graus) do catálogo"),
n("Tipo_luz", "texto", K.tipoLuz || "painel", "Fotometria", "painel (face que acende), spot (facho) ou pendente (lâmpada para todo lado)"),
n("Modelo", "texto", K.modelo || J, "Elétrica", "Descrição curta para o quantitativo"),
n("Instalacao", "texto", K.instalacao || "sobrepor", "Elétrica", "embutir, sobrepor, pendente, parede ou trilho"),
n("Altura_montagem", "comprimento", K.altura == null ? 2.60 : K.altura, "Restrições", K.alturaDesc || "Do piso à face de baixo do forro ou da laje (o teto onde a peça é fixada)", "instancia"),
n("Comando", "texto", "", "Elétrica", "Comando (quem acende junto): o interruptor que a liga. Vazio = um comando por ambiente.", "instancia"),
n("Circuito", "texto", "", "Elétrica", "Legado: o mesmo valor do Comando", "instancia"),
n("Circuito_quadro", "texto", "", "Elétrica", "Circuito de proteção no quadro (ex.: C1) — informativo", "instancia")
];
if (K.comLampada) {
L.push(n("Lampada", "texto", "", "Fotometria", "Lâmpada do catálogo (a luminária sem lâmpada não publica lm)"));
L.push(n("Lampadas", "inteiro", 1, "Fotometria", "Quantidade de soquetes/lâmpadas (catálogo)"));
L.push(n("Fluxo_lampada_lm", "numero", 0, "Fotometria", "Fluxo de cada lâmpada (lm) do catálogo; 0 = pendente"));
L.push(n("Potencia_lampada_W", "numero", 0, "Fotometria", "Potência de cada lâmpada (W) do catálogo"));
L.push(o("Fluxo_lm", "numero", "Lampadas * Fluxo_lampada_lm", "Fotometria", "Fluxo total (lm) = lâmpadas × fluxo de cada"));
L.push(o("Potencia_W", "numero", "Lampadas * Potencia_lampada_W", "Elétrica", "Potência instalada (W) = lâmpadas × potência de cada"));
} else if (K.porMetro) {
L.push(n("Fluxo_lm_m", "numero", 0, "Fotometria", "Fluxo por metro (lm/m) do catálogo"));
L.push(n("Potencia_W_m", "numero", 0, "Elétrica", "Potência por metro (W/m) do catálogo"));
L.push(o("Fluxo_lm", "numero", "Fluxo_lm_m * Comprimento", "Fotometria", "Fluxo total (lm) = lm/m × comprimento"));
L.push(o("Potencia_W", "numero", "Potencia_W_m * Comprimento", "Elétrica", "Potência instalada (W) = W/m × comprimento"));
} else {
L.push(n("Fluxo_lm", "numero", 0, "Fotometria", "Fluxo luminoso (lm) do catálogo; 0 = pendente"));
L.push(n("Potencia_W", "numero", 0, "Elétrica", "Potência (W) do catálogo"));
}
return L.concat(l());
}
function r(J, K, L, M, N, O, P) {
var Q = j[L], R = { Produto: L, Fonte: Q.link };
var S = [];
if (O) {
var T = j[O];
R.Lampada = O; R.Lampadas = P || 1; R.Fluxo_lampada_lm = T.lm; R.Potencia_lampada_W = T.W; R.Temperatura_K = T.K[0];
if (T.ab) R.Angulo_facho = T.ab;
R.Fonte = Q.link + " | lâmpada: " + T.link;
} else if (P != null) {
R.Lampada = ""; R.Lampadas = P; R.Fluxo_lampada_lm = 0; R.Potencia_lampada_W = 0; S.push("lâmpada (o catálogo não diz o soquete)");
} else {
if (Q.lm != null) R.Fluxo_lm = Q.lm; else S.push("fluxo (lm)");
if (Q.W != null) R.Potencia_W = Q.W; else S.push("potência (W)");
if (Q.ab != null) R.Angulo_facho = Q.ab;
}
if (!O) { if (M) R.Temperatura_K = M; else if (Q.K && Q.K.length) R.Temperatura_K = Q.K[0]; else S.push("temperatura de cor (K)"); }
Object.keys(N || {}).forEach(function (U) { R[U] = N[U]; });
if (N && N.Pendente) S.push(N.Pendente);
R.Pendente = S.join("; ");
return { id: J, nome: K, valores: R, fonte: R.Fonte };
}
var s = [], t = {};
function u(J) {
if (!c || !c.def) return null;
J.tipos.forEach(function (L) { var M = m(L.valores.Produto); Object.keys(M).forEach(function (N) { if (L.valores[N] == null) L.valores[N] = M[N]; }); });
var K = c.def({ id: J.id, nome: J.nome, categoria: "luminaria", descricao: J.descricao, semOrigem: true, parametros: J.parametros, tipos: J.tipos, gerar: J.gerar, quantDesc: J.nome });
K.descricao = J.descricao + " Os números de cada tipo vêm do catálogo de iluminação da RA, com a página do fabricante em \"Fonte\"; a geometria é paramétrica, nossa.";
K.disciplina = "eletrica";
K.mep = { peca: "luminaria" };
K.luz = J.kind;
K.conectores = [J.conector || { id: "el", nome: "Eletroduto (canopla)", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem", z: "0" }];
K.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: J.nome };
t[J.kind] = J.emissores;
s.push(K);
return K;
}
var v = "branco", w = "acrilico branco", x = "acrílico transparente", y = "metal preto", z = "metal cromado";
function A(J, K, L, M) { var N = b("EleFoto", "elefoto.js"); if (!N) throw new Error("a malha da luminária (js/elefoto.js) não carregou"); N.naCena(J, K, L, { y: M }); }
function B(J) { var K = b("EleFotoLum", "elefotolum.js"); return K ? K.pivoSpot(J) : 0.045; }
u({
id: "ra-ilum-plafon", kind: "plafon", nome: "Plafon / painel LED",
descricao: "Plafon de sobrepor ou painel de embutir, redondo ou quadrado, LED integrado. A face de baixo fica na Altura de montagem (forro ou laje); a luz sai pela face (difusor) para baixo.",
parametros: q("plafon", { modelo: "plafon_circular" }).concat([
n("Formato", "texto", "redondo", "Dimensões", "redondo ou quadrado"),
n("Largura", "comprimento", 0.21, "Dimensões", "Diâmetro (redondo) ou lado (quadrado) externo — catálogo"),
n("Altura_corpo", "comprimento", 0.026, "Dimensões", "Altura do corpo — catálogo"),
n("Nicho", "comprimento", 0, "Dimensões", "Recorte no forro (embutir) — catálogo; 0 = sobrepor"),
n("Lado", "comprimento", 0.19, "Fotometria", "Tamanho da face que acende. Stella: abertura luminosa do .ies; Taschibra não publica: proporção medida na foto do produto (moldura de 7,5 % e 6,7 % da largura no de sobrepor, 10 % no de embutir)")
]),
tipos: [
r("tb-red-sob-3000", "Taschibra Lux 18 W redondo, sobrepor, 3000 K", "pl-tb-lux18-red-sob", 3000, { Formato: "redondo", Largura: 0.21, Altura_corpo: 0.026, Lado: 0.1785, Instalacao: "sobrepor", Modelo: "plafon_circular" }),
r("tb-red-sob-4000", "Taschibra Lux 18 W redondo, sobrepor, 4000 K", "pl-tb-lux18-red-sob", 4000, { Formato: "redondo", Largura: 0.21, Altura_corpo: 0.026, Lado: 0.1785, Instalacao: "sobrepor", Modelo: "plafon_circular" }),
r("tb-qua-sob-3000", "Taschibra Lux 18 W quadrado, sobrepor, 3000 K", "pl-tb-lux18-qua-sob", 3000, { Formato: "quadrado", Largura: 0.21, Altura_corpo: 0.025, Lado: 0.182, Instalacao: "sobrepor", Modelo: "plafon_quadrado" }),
r("tb-qua-sob-6500", "Taschibra Lux 18 W quadrado, sobrepor, 6500 K", "pl-tb-lux18-qua-sob", 6500, { Formato: "quadrado", Largura: 0.21, Altura_corpo: 0.025, Lado: 0.182, Instalacao: "sobrepor", Modelo: "plafon_quadrado" }),
r("tb-red-emb-3000", "Taschibra Lux 18 W redondo, embutir, 3000 K", "pa-tb-lux18-red-emb", 3000, { Formato: "redondo", Largura: 0.22, Altura_corpo: 0.015, Nicho: 0.205, Lado: 0.176, Instalacao: "embutir", Modelo: "painel_circular" }),
r("tb-red-emb-4000", "Taschibra Lux 18 W redondo, embutir, 4000 K", "pa-tb-lux18-red-emb", 4000, { Formato: "redondo", Largura: 0.22, Altura_corpo: 0.015, Nicho: 0.205, Lado: 0.176, Instalacao: "embutir", Modelo: "painel_circular" }),
r("tb-qua-emb-3000", "Taschibra Lux 18 W quadrado, embutir, 3000 K", "pa-tb-lux18-qua-emb", 3000, { Formato: "quadrado", Largura: 0.216, Altura_corpo: 0.015, Nicho: 0.205, Lado: 0.173, Instalacao: "embutir", Modelo: "painel_quadrado" }),
r("tb-qua-emb-4000", "Taschibra Lux 18 W quadrado, embutir, 4000 K", "pa-tb-lux18-qua-emb", 4000, { Formato: "quadrado", Largura: 0.216, Altura_corpo: 0.015, Nicho: 0.205, Lado: 0.173, Instalacao: "embutir", Modelo: "painel_quadrado" }),
r("st-eco-sob-3000", "Stella ECO 18 W, sobrepor, 3000 K", "pl-st-eco18-sob", 3000, { Formato: "quadrado", Largura: 0.19, Altura_corpo: 0.03, Lado: 0.19, Instalacao: "sobrepor", Modelo: "plafon_quadrado", Pendente: "cota externa (desenho pela abertura luminosa do .ies)" }),
r("st-eco-sob-4000", "Stella ECO 18 W, sobrepor, 4000 K", "pl-st-eco18-sob", 4000, { Formato: "quadrado", Largura: 0.19, Altura_corpo: 0.03, Lado: 0.19, Instalacao: "sobrepor", Modelo: "plafon_quadrado", Pendente: "cota externa (desenho pela abertura luminosa do .ies)" }),
r("st-eco-emb-3000", "Stella ECO 18 W, embutir, 3000 K", "pa-st-eco18-emb", 3000, { Formato: "quadrado", Largura: 0.202, Altura_corpo: 0.003, Lado: 0.202, Instalacao: "embutir", Modelo: "painel_quadrado", Pendente: "cota externa e nicho (desenho pela abertura luminosa do .ies)" }),
r("st-eco-emb-4000", "Stella ECO 18 W, embutir, 4000 K", "pa-st-eco18-emb", 4000, { Formato: "quadrado", Largura: 0.202, Altura_corpo: 0.003, Lado: 0.202, Instalacao: "embutir", Modelo: "painel_quadrado", Pendente: "cota externa e nicho (desenho pela abertura luminosa do .ies)" })
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Largura, 0.2), 0.03, 1.5), N = g(e(K.Altura_corpo, 0.02), 0.002, 0.3), O = g(e(K.Lado, M), 0.02, M), P = K.Formato !== "quadrado";
A(J, "ele_plafon", { red: P ? 1 : 0, W: M, H: N, emb: K.Instalacao === "embutir" ? 1 : 0, nicho: e(K.Nicho, 0), b: Math.max(0.003, (M - O) / 2) }, L);
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6), L = e(J.Altura_corpo, 0.02), M = J.Instalacao === "embutir" ? Math.min(L, 0.006) : L, N = e(J.Lado, 0.19);
return [{ k: "painel", x: 0, y: K - M - 0.0012, z: 0, w: N, h: N, circular: J.Formato !== "quadrado", lm: e(J.Fluxo_lm, 0) }];
}
});
u({
id: "ra-ilum-spot-embutir", kind: "spot_embutir", nome: "Spot de embutir",
descricao: "Spot quadrado de embutir no forro. Os de soquete (Conecta MR16/AR70/AR111) levam a lâmpada GU10 do catálogo, que dá o fluxo, a cor e o facho.",
parametros: q("spot_embutir", { tipoLuz: "spot", modelo: "spot_embutir", instalacao: "embutir" }).concat([
n("Largura", "comprimento", 0.09, "Dimensões", "Lado da moldura — catálogo"),
n("Altura_corpo", "comprimento", 0.027, "Dimensões", "Altura do corpo (acima do forro) — catálogo"),
n("Nicho", "comprimento", 0.072, "Dimensões", "Recorte no forro — catálogo"),
n("Diametro_face", "comprimento", 0.05, "Dimensões", "Face da lâmpada: o diâmetro da lâmpada do catálogo; LED integrado: " + p),
n("Lampada", "texto", "", "Fotometria", "Lâmpada GU10 do catálogo (vazio = LED integrado)"),
n("Potencia_max_W", "numero", 0, "Elétrica", "Potência máxima do soquete (catálogo); a carga é a da lâmpada")
]),
tipos: [
r("alltop-3000", "Taschibra Alltop LED MR16 5 W 38°, 3000 K", "sp-tb-alltop-mr16", 3000, { Largura: 0.09, Altura_corpo: 0.027, Nicho: 0.072, Diametro_face: 0.05 }),
r("alltop-6500", "Taschibra Alltop LED MR16 5 W 38°, 6500 K", "sp-tb-alltop-mr16", 6500, { Largura: 0.09, Altura_corpo: 0.027, Nicho: 0.072, Diametro_face: 0.05 }),
C("conecta-mr16", "Taschibra Conecta MR16 + lâmpada MR16 4 W 38° 2700 K", "sp-tb-conecta-mr16", "lp-tb-mr16-tdl25-4w", 0.102, 0.095, 0.05),
C("conecta-ar70", "Taschibra Conecta AR70 + lâmpada AR70 4,8 W 24° 4000 K", "sp-tb-conecta-ar70", "lp-tb-ar70-24-48w", 0.13, 0.12, 0.07),
C("conecta-ar111", "Taschibra Conecta AR111 + lâmpada AR111 12 W 24° 2700 K", "sp-tb-conecta-ar111", "lp-tb-ar111-24-12w", 0.17, 0.16, 0.111)
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Largura, 0.09), 0.03, 0.5), N = g(e(K.Diametro_face, 0.05), 0.01, M);
void N; A(J, "ele_spot", { W: M, H: g(e(K.Altura_corpo, 0.027), 0.012, 0.2), red: 0, nicho: e(K.Nicho, 0), rec: f(K.Lampada) ? 1 : 0 }, L);
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6);
return [{ k: "spot", x: 0, y: K - 0.0065, z: 0, dir: [0, -1, 0], ang: e(J.Angulo_facho, 36), lm: e(J.Fluxo_lm, 0) }];
}
});
function C(J, K, L, M, N, O, P) {
var Q = j[L], R = j[M];
return { id: J, nome: K, fonte: Q.link + " | lâmpada: " + R.link,
valores: { Produto: L, Lampada: M, Fonte: Q.link + " | lâmpada: " + R.link, Pendente: "", Fluxo_lm: R.lm, Potencia_W: R.W, Potencia_max_W: Q.W, Temperatura_K: R.K[0], Angulo_facho: R.ab,
Largura: N, Altura_corpo: Q.mm.h / 1000, Nicho: O, Diametro_face: P } };
}
u({
id: "ra-ilum-spot-dirigivel", kind: "spot_dirigivel", nome: "Spot dirigível (trilho/sobrepor)",
descricao: "Spot de trilho ou de sobrepor, com o corpo que inclina (Inclinação a partir da vertical) e gira (Azimute). O facho segue o corpo.",
parametros: q("spot_dirigivel", { tipoLuz: "spot", modelo: "spot_trilho", instalacao: "trilho" }).concat([
n("Diametro", "comprimento", 0.04, "Dimensões", "Diâmetro (ou largura) do corpo — catálogo"),
n("Comprimento_corpo", "comprimento", 0.102, "Dimensões", "Comprimento do corpo — catálogo"),
n("Inclinacao", "angulo", 30, "Restrições", "Inclinação do facho a partir da vertical (0 = para baixo)", "instancia"),
n("Azimute", "angulo", 0, "Restrições", "Giro do facho em planta (0 = para a frente da peça, +Z)", "instancia")
]),
tipos: [
r("trace-5w-3000", "Stella Trace Spot LED 5 W 34°, 3000 K", "tr-st-trace-spot5", 3000, { Diametro: 0.04, Comprimento_corpo: 0.102 }),
r("direct-mr16-3000", "Taschibra Direct MR16 6 W 38°, 3000 K", "tr-tb-direct-mr16", 3000, { Diametro: 0.059, Comprimento_corpo: 0.094 }),
r("direct-mr16-6500", "Taschibra Direct MR16 6 W 38°, 6500 K", "tr-tb-direct-mr16", 6500, { Diametro: 0.059, Comprimento_corpo: 0.094 })
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Diametro, 0.04), 0.01, 0.3), N = g(e(K.Comprimento_corpo, 0.1), 0.02, 0.6);
A(J, "ele_spot_trilho", { D: M, L: N, g: g(e(K.Inclinacao, 30), 0, 90), a: e(K.Azimute, 0), zt: 0 }, L);
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6), L = e(J.Comprimento_corpo, 0.1), M = D(g(e(J.Inclinacao, 30), 0, 90), e(J.Azimute, 0)), N = K - B(g(e(J.Diametro, 0.04), 0.01, 0.3)), O = L + 0.004;
return [{ k: "spot", x: M[0] * O, y: N + M[1] * O, z: M[2] * O, dir: M, ang: e(J.Angulo_facho, 36), lm: e(J.Fluxo_lm, 0) }];
}
});
function D(J, K) { var L = J * d, M = K * d; return [Math.sin(L) * Math.sin(M), -Math.cos(L), Math.sin(L) * Math.cos(M)]; }
u({
id: "ra-ilum-pendente", kind: "pendente", nome: "Pendente",
descricao: "Pendente pelo cabo do catálogo: cúpula, industrial, linear (LED integrado) ou barra com globos de vidro. A de soquete leva a lâmpada do catálogo.",
parametros: q("pendente", { tipoLuz: "pendente", modelo: "pendente", instalacao: "pendente", comLampada: true }).concat([
n("Forma", "texto", "cupula", "Dimensões", "cupula, industrial, linear ou globos"),
n("Diametro", "comprimento", 0.14, "Dimensões", "Diâmetro (cúpula) ou comprimento (linear, barra) — catálogo"),
n("Largura", "comprimento", 0.14, "Dimensões", "Largura (linear, barra) — catálogo"),
n("Altura_corpo", "comprimento", 0.33, "Dimensões", "Altura do corpo — catálogo"),
n("Comprimento_cabo", "comprimento", 0.9, "Restrições", "Cabo do teto ao corpo (catálogo; ajustável na obra)", "instancia")
]),
tipos: [
r("td1003-tkl60", "Taschibra TD 1003 E27 + lâmpada TKL 60 9 W 3000 K", "pe-tb-td1003-cupula", null, { Forma: "cupula", Diametro: 0.14, Largura: 0.14, Altura_corpo: 0.33 }, "lp-tb-tkl60-9w-3000k", 1),
r("td1003-tkl40", "Taschibra TD 1003 E27 + lâmpada TKL 40 7 W 3000 K", "pe-tb-td1003-cupula", null, { Forma: "cupula", Diametro: 0.14, Largura: 0.14, Altura_corpo: 0.33 }, "lp-tb-tkl40-7w-3000k", 1),
r("factory-tkl60", "Taschibra Factory M E27 + lâmpada TKL 60 9 W 3000 K", "pe-tb-factory-m", null, { Forma: "industrial", Diametro: 0.375, Largura: 0.375, Altura_corpo: 0.335 }, "lp-tb-tkl60-9w-3000k", 1),
r("jabuticaba-g9", "Taschibra Jabuticaba 4×G9 + lâmpadas G9 3 W 3000 K", "pe-tb-jabuticaba", null, { Forma: "globos", Diametro: 0.57, Largura: 0.25, Altura_corpo: 0.25 }, "lp-tb-g9-3w-3000k", 4),
{ id: "plane60-3000", nome: "Stella Plane 60 cm 16 W, 3000 K (LED integrado)", fonte: j["pe-st-plane60"].link,
valores: { Produto: "pe-st-plane60", Fonte: j["pe-st-plane60"].link, Pendente: "cota externa (desenho pela abertura luminosa do .ies)", Lampada: "", Lampadas: 1, Fluxo_lampada_lm: 1800, Potencia_lampada_W: 16, Temperatura_K: 3000, Angulo_facho: 140,
Forma: "linear", Diametro: 0.591, Largura: 0.066, Altura_corpo: 0.028, Tipo_luz: "painel" } },
{ id: "plane60-4000", nome: "Stella Plane 60 cm 16 W, 4000 K (LED integrado)", fonte: j["pe-st-plane60"].link,
valores: { Produto: "pe-st-plane60", Fonte: j["pe-st-plane60"].link, Pendente: "cota externa (desenho pela abertura luminosa do .ies)", Lampada: "", Lampadas: 1, Fluxo_lampada_lm: 1800, Potencia_lampada_W: 16, Temperatura_K: 4000, Angulo_facho: 140,
Forma: "linear", Diametro: 0.591, Largura: 0.066, Altura_corpo: 0.028, Tipo_luz: "painel" } }
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Comprimento_cabo, 0.9), 0.05, 4), N = g(e(K.Altura_corpo, 0.3), 0.01, 1.5), O = g(e(K.Diametro, 0.14), 0.03, 2), P = g(e(K.Largura, O), 0.02, 1);
var Q = L - 0.025 - M, R = Q - N, S = K.Forma;
if (S === "linear" || S === "globos") {
[-1, 1].forEach(function (Y) { J.cil(v, Y * O * 0.4, L - 0.012, 0, 0.025, 0.012, { seg: 16 }); J.cil(y, Y * O * 0.4, Q, 0, 0.0015, L - 0.012 - Q, { seg: 6 }); });
if (S === "linear") { J.caixa(v, 0, R, 0, O, N, P); J.caixa(w, 0, R - 0.0008, 0, O - 0.004, 0.0008, P - 0.004); return; }
var T = Math.min(P, O / 4) * 0.45;
J.caixa(y, 0, Q - 0.012, 0, O, 0.012, 0.02);
for (var U = 0; U < 4; U++) { var V = -O / 2 + O / 8 + U * O / 4; J.cil(y, V, Q - 0.03, 0, 0.008, 0.018, { seg: 10 }); J.elipsoide(x, V, Q - 0.03 - T, 0, T, T, T, { seg: 18 }); }
return;
}
J.cil(v, 0, L - 0.02, 0, 0.05, 0.02, { seg: 20 });
J.cil(y, 0, Q, 0, 0.002, L - 0.02 - Q, { seg: 6 });
var W = O / 2, X = 0.0015;
if (S === "industrial") {
J.torno(v, 0, 0, 0, [[0.028, Q - X], [0.028, Q - 0.10], [W - X, R], [W, R], [0.03, Q - 0.10], [0.03, Q], [0.028, Q - X]], { aberto: true, seg: 32 });
J.cil(v, 0, Q - 0.003, 0, 0.028, 0.002, { seg: 16 });
} else {
J.torno(v, 0, 0, 0, [[W - X, R], [W - X, Q], [W, Q], [W, R], [W - X, R]], { aberto: true, seg: 28 });
J.cil(v, 0, Q - 0.002, 0, W - X, 0.002, { seg: 28 });
}
J.cil(y, 0, Q - 0.04, 0, 0.016, 0.038, { seg: 12 });
J.elipsoide(x, 0, Q - 0.04 - 0.05, 0, 0.03, 0.05, 0.03, { seg: 16 });
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6), L = e(J.Comprimento_cabo, 0.9), M = e(J.Altura_corpo, 0.3), N = e(J.Diametro, 0.14), O = e(J.Largura, N);
var P = K - 0.025 - L, Q = P - M, R = Math.max(1, Math.round(e(J.Lampadas, 1))), S = e(J.Fluxo_lampada_lm, 0);
if (J.Forma === "linear") return [{ k: "painel", x: 0, y: Q - 0.0012, z: 0, w: N - 0.004, h: O - 0.004, lm: S * R }];
if (J.Forma === "globos") { var T = Math.min(O, N / 4) * 0.45, U = []; for (var V = 0; V < 4 && V < R; V++) U.push({ k: "ponto", x: -N / 2 + N / 8 + V * N / 4, y: P - 0.03 - T, z: 0, lm: S }); return U; }
return [{ k: "ponto", x: 0, y: P - 0.04 - 0.05, z: 0, lm: S * R }];
}
});
u({
id: "ra-ilum-lustre", kind: "lustre", nome: "Lustre",
descricao: "Lustre de cristal ou moderno com vários braços; cada lâmpada é um ponto de luz próprio. A lâmpada (E14/E27) é a do catálogo.",
parametros: q("lustre", { tipoLuz: "pendente", modelo: "lustre", instalacao: "pendente", comLampada: true }).concat([
n("Estilo", "texto", "cristal", "Dimensões", "cristal ou moderno"),
n("Diametro", "comprimento", 0.58, "Dimensões", "Diâmetro — catálogo"),
n("Altura_corpo", "comprimento", 0.54, "Dimensões", "Altura do corpo — catálogo"),
n("Raio_lampadas", "comprimento", 0.2, "Dimensões", "Raio do círculo das lâmpadas — " + p),
n("Comprimento_cabo", "comprimento", 0.5, "Restrições", "Haste/cabo do teto ao corpo (catálogo; ajustável)", "instancia")
]),
tipos: [
r("glam6-tvl25", "Taschibra Glam cristal 6×E14 + velas LED 3 W 2700 K", "lu-tb-glam6", null, { Estilo: "cristal", Diametro: 0.58, Altura_corpo: 0.54, Raio_lampadas: 0.21 }, "lp-tb-tvl25-3w-2700k-e14", 6),
r("imperio400-tvl25", "Taschibra Império 400 cristal 6×E14 + velas LED 3 W 2700 K", "lu-tb-imperio400", null, { Estilo: "cristal", Diametro: 0.4, Altura_corpo: 0.65, Raio_lampadas: 0.14 }, "lp-tb-tvl25-3w-2700k-e14", 6),
r("equilibrium6-tkl60", "Taschibra Equilibrium 6×E27 preto + lâmpadas TKL 60 9 W 3000 K", "lu-tb-equilibrium6", null, { Estilo: "moderno", Diametro: 0.42, Altura_corpo: 0.23, Raio_lampadas: 0.17 }, "lp-tb-tkl60-9w-3000k", 6)
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Comprimento_cabo, 0.5), 0.05, 4), N = g(e(K.Altura_corpo, 0.5), 0.05, 2), O = g(e(K.Diametro, 0.5), 0.1, 3);
var P = g(Math.round(e(K.Lampadas, 6)), 1, 24), Q = g(e(K.Raio_lampadas, O * 0.36), 0.03, O / 2), R = K.Estilo !== "moderno", S = R ? z : y;
var T = L - 0.03 - M, U = T - N, V = R ? U + N * 0.35 : T - N * 0.45;
J.cil(S, 0, L - 0.03, 0, 0.06, 0.03, { seg: 24 });
J.cil(S, 0, V, 0, 0.006, L - 0.03 - V, { seg: 8 });
for (var W = 0; W < P; W++) {
var X = W * 2 * Math.PI / P, Y = Math.cos(X) * Q, Z = Math.sin(X) * Q;
J.cil(S, 0, V, 0, 0.004, Q, { rotZ: -90, rotY: -X / d, seg: 6 });
J.cil(S, Y, V, Z, 0.014, 0.025, { seg: 12 });
J.elipsoide(x, Y, V + 0.025 + 0.045, Z, 0.016, 0.045, 0.016, { seg: 12 });
}
if (R) {
J.torno(S, 0, 0, 0, [[O / 2 - 0.004, V - 0.004], [O / 2, V - 0.004], [O / 2, V], [O / 2 - 0.004, V], [O / 2 - 0.004, V - 0.004]], { aberto: true, seg: 40 });
var _ = Math.round(O * 60);
for (var $ = 0; $ < _; $++) {
var aa = $ * 2 * Math.PI / _, ba = O / 2 - 0.01, ca = (N * 0.35 - 0.02) * (0.55 + 0.45 * Math.abs(Math.sin($ * 1.7)));
J.elipsoide(x, Math.cos(aa) * ba, V - 0.004 - ca / 2, Math.sin(aa) * ba, 0.008, ca / 2, 0.008, { seg: 6 });
}
}
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6), L = e(J.Comprimento_cabo, 0.5), M = e(J.Altura_corpo, 0.5), N = e(J.Diametro, 0.5);
var O = g(Math.round(e(J.Lampadas, 6)), 1, 24), P = g(e(J.Raio_lampadas, N * 0.36), 0.03, N / 2), Q = J.Estilo !== "moderno", R = e(J.Fluxo_lampada_lm, 0);
var S = K - 0.03 - L, T = S - M, U = Q ? T + M * 0.35 : S - M * 0.45, V = [];
for (var W = 0; W < O; W++) { var X = W * 2 * Math.PI / O; V.push({ k: "ponto", x: Math.cos(X) * P, y: U + 0.025 + 0.045, z: Math.sin(X) * P, lm: R }); }
return V;
}
});
u({
id: "ra-ilum-fita", kind: "fita", nome: "Fita de LED (sanca)",
descricao: "Fita de LED da sanca ou do perfil: a luz é um emissor linear do comprimento da fita, virado para cima (sanca), para a frente ou para baixo. A fita corre em +X a partir da origem (o ponto do driver).",
parametros: q("fita", { tipoLuz: "painel", modelo: "fita_led", instalacao: "sanca", porMetro: true, altura: 2.45, alturaDesc: "Do piso até a fita (dentro da sanca)" }).concat([
n("Comprimento", "comprimento", 1.0, "Dimensões", "Comprimento da fita", "instancia"),
n("Direcao", "texto", "cima", "Restrições", "Para onde a fita acende: cima (sanca), frente (+Z) ou baixo", "instancia"),
n("Largura_fita", "comprimento", 0.01, "Dimensões", "Largura da fita — " + p),
n("Tensao_V", "numero", 0, "Elétrica", "Tensão de alimentação da fita (V cc) — a do driver precisa ser a mesma; 0 = não informada")
]),
tipos: [
E("full19-2700", "Stella Full LED PRO 19 W/m, 2700 K (IRC 97)", "fi-st-full19", 2700),
E("full19-3000", "Stella Full LED PRO 19 W/m, 3000 K (IRC 97)", "fi-st-full19", 3000),
E("full19-4000", "Stella Full LED PRO 19 W/m, 4000 K (IRC 97)", "fi-st-full19", 4000),
E("alllight14-4000", "Stella All Light COB 14 W/m, 4000 K (IRC 93)", "fi-st-alllight14", 4000),
{ id: "sinapi650-3000", nome: "Fita LED 3000 K, 650 lm/m, 12 V (SINAPI 105547)", fonte: "SINAPI caderno técnico Iluminação Predial e Monitoramento, composição 105547, p. 82",
valores: { Produto: "", Fonte: "SINAPI caderno técnico Iluminação Predial e Monitoramento: composição 105547 (insumo 45192, p. 82) e driver 105549 (insumo 45219, 12 V, 6 A, 72 W, p. 86)",
Pendente: "potência (W/m) da fita: a SINAPI não publica — informe a da ficha do fabricante (Potencia_W_m) para a carga e a quantidade de drivers; tensão 12 V é especificação do projeto RA (a do driver 105549 — o insumo da fita não diz): compre a fita de 12 V",
Fluxo_lm_m: 650, Potencia_W_m: 0, Temperatura_K: 3000, Largura_fita: 0.01,
Tensao_V: 12 } }
],
conector: { id: "el", nome: "Driver (ponta da fita)", sistema: "eletrica", dn: 20, x: "0", y: "Altura_montagem", z: "0" },
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.45), M = g(e(K.Comprimento, 1), 0.05, 50), N = g(e(K.Largura_fita, 0.01), 0.003, 0.05), O = K.Direcao;
if (O === "frente") J.caixa(w, M / 2, L, 0, M, N, 0.002); else J.caixa(w, M / 2, L - (O === "baixo" ? 0.002 : 0), 0, M, 0.002, N);
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.45), L = g(e(J.Comprimento, 1), 0.05, 50), M = g(e(J.Largura_fita, 0.01), 0.003, 0.05), N = J.Direcao, O = e(J.Fluxo_lm_m, 0) * L;
if (N === "frente") return [{ k: "painel", x: L / 2, y: K + M / 2, z: 0.0032, w: L, h: M, rotX: 0, rotY: 180, lm: O }];
if (N === "baixo") return [{ k: "painel", x: L / 2, y: K - 0.0032, z: 0, w: L, h: M, lm: O }];
return [{ k: "painel", x: L / 2, y: K + 0.0012, z: 0, w: L, h: M, rotX: 90, lm: O }];
}
});
function E(J, K, L, M) {
var N = j[L];
return { id: J, nome: K, fonte: N.link, valores: { Produto: L, Fonte: N.link, Pendente: "", Fluxo_lm_m: N.lm, Potencia_W_m: N.W, Temperatura_K: M, Tensao_V: N.V || 0 } };
}
u({
id: "ra-ilum-arandela", kind: "arandela", nome: "Arandela",
descricao: "Arandela de parede. Origem: na face da parede, no meio da peça, com a frente em +Z; a Altura de montagem é a do CENTRO da peça.",
parametros: q("arandela", { tipoLuz: "pendente", modelo: "arandela", instalacao: "parede", altura: 1.8, alturaDesc: "Do piso ao centro da arandela (escolha do projeto)" }).concat([
n("Largura", "comprimento", 0.086, "Dimensões", "Largura — catálogo"),
n("Profundidade", "comprimento", 0.03, "Dimensões", "Profundidade (saliência da parede) — catálogo"),
n("Altura_corpo", "comprimento", 0.122, "Dimensões", "Altura — catálogo")
]),
tipos: [
r("quadre-3000", "Taschibra Quadre LED 4 W, 3000 K (externa)", "ar-tb-quadre", 3000, { Largura: 0.086, Profundidade: 0.03, Altura_corpo: 0.122 }),
r("quadre-6500", "Taschibra Quadre LED 4 W, 6500 K (externa)", "ar-tb-quadre", 6500, { Largura: 0.086, Profundidade: 0.03, Altura_corpo: 0.122 }),
r("ray10-2700", "Taschibra Ray LED 10 W, 2700 K", "ar-tb-ray10", 2700, { Largura: 0.095, Profundidade: 0.058, Altura_corpo: 0.18 })
],
conector: { id: "el", nome: "Eletroduto (parede, atrás do corpo)", sistema: "eletrica", dn: 20, x: "0", y: "Altura_montagem", z: "0" },
gerar: function (J, K) {
var L = e(K.Altura_montagem, 1.8), M = g(e(K.Largura, 0.09), 0.02, 1), N = g(e(K.Profundidade, 0.03), 0.005, 0.5), O = g(e(K.Altura_corpo, 0.12), 0.02, 1);
J.caixaR(v, 0, L - O / 2, N / 2, M, O, N, Math.min(0.004, N / 3), { k: 1 });
J.caixa(w, 0, L - O * 0.3, N + 0.0004, M * 0.7, O * 0.6, 0.0008);
},
emissores: function (J) {
var K = e(J.Altura_montagem, 1.8), L = e(J.Profundidade, 0.03);
return [{ k: "ponto", x: 0, y: K, z: L + 0.012, lm: e(J.Fluxo_lm, 0) }];
}
});
u({
id: "ra-ilum-ventilador", kind: "ventilador", nome: "Ventilador de teto com luz",
descricao: "Ventilador de teto com a luminária embaixo do motor. O diâmetro das pás e o número de pás são do catálogo; o motor e a haste são modelagem.",
parametros: q("ventilador", { tipoLuz: "pendente", modelo: "ventilador_luz", instalacao: "teto", comLampada: true }).concat([
n("Diametro", "comprimento", 0.96, "Dimensões", "Diâmetro das pás — catálogo (0 = não publicado)"),
n("Pas", "inteiro", 3, "Dimensões", "Número de pás — catálogo"),
n("Potencia_motor_W", "numero", 0, "Elétrica", "Potência do motor (W) — catálogo"),
n("Haste", "comprimento", 0.25, "Restrições", "Do teto ao topo do motor — " + p, "instancia"),
n("Placa_led", "simnao", false, "Fotometria", "Luz por placa LED (ligado) ou por lâmpada em globo")
]),
tipos: [
r("windlight-tkl60", "Ventisol Wind Light 96 cm 3 pás + lâmpada TKL 60 9 W 3000 K", "vt-ventisol-windlight", null, { Diametro: 0.96, Pas: 3, Potencia_motor_W: 130 }, "lp-tb-tkl60-9w-3000k", 1),
r("arno-ultimate", "Arno Ultimate 120 cm 3 pás (lâmpadas pendentes)", "vt-arno-ultimate", null, { Diametro: 1.2, Pas: 3, Potencia_motor_W: 150 }, null, 2),
{ id: "spirit-led", nome: "Spirit LED 3 pás, placa LED 800 lm 6500 K (diâmetro pendente)", fonte: j["vt-spirit-led"].link,
valores: { Produto: "vt-spirit-led", Fonte: j["vt-spirit-led"].link, Pendente: "diâmetro das pás e potência da placa LED (não publicados)", Lampada: "", Lampadas: 1, Fluxo_lampada_lm: 800, Potencia_lampada_W: 0, Temperatura_K: 6500,
Diametro: 0, Pas: 3, Potencia_motor_W: 135, Placa_led: true } }
],
gerar: function (J, K) {
var L = e(K.Altura_montagem, 2.6), M = g(e(K.Haste, 0.25), 0.02, 2), N = g(e(K.Diametro, 0), 0, 3), O = g(Math.round(e(K.Pas, 3)), 2, 8);
var P = L - M, Q = 0.11, R = 0.1;
J.cil(v, 0, L - 0.04, 0, 0.06, 0.04, { seg: 24 });
J.cil(v, 0, P, 0, 0.011, M - 0.04, { seg: 8 });
J.torno(v, 0, 0, 0, [[0.03, P], [R, P - 0.02], [R, P - Q + 0.02], [0.05, P - Q]], { seg: 32 });
if (N > 0) for (var S = 0; S < O; S++) {
var T = S * 360 / O, U = N / 2 - R;
J.grupo(0, P - Q / 2, 0, T, function (V) { V.caixa(v, R + U / 2, -0.004, 0, U, 0.008, Math.max(0.09, N * 0.12), { rotX: 10 }); });
}
if (K.Placa_led) J.cil(w, 0, P - Q - 0.012, 0, 0.09, 0.012, { seg: 32 });
else J.elipsoide(x, 0, P - Q - 0.06, 0, 0.1, 0.06, 0.1, { seg: 20, meia: false });
},
emissores: function (J) {
var K = e(J.Altura_montagem, 2.6), L = e(J.Haste, 0.25), M = K - L, N = 0.11, O = Math.max(1, Math.round(e(J.Lampadas, 1))), P = e(J.Fluxo_lampada_lm, 0);
if (J.Placa_led) return [{ k: "ponto", x: 0, y: M - N - 0.024, z: 0, lm: P * O }];
var Q = []; for (var R = 0; R < O; R++) Q.push({ k: "ponto", x: O > 1 ? (R - (O - 1) / 2) * 0.06 : 0, y: M - N - 0.06, z: 0, lm: P });
return Q;
}
});
function F(J) {
var K = [];
if (!(e(J.Fluxo_lm, 0) > 0) && !(e(J.Fluxo_lm_m, 0) > 0)) K.push("fluxo (lm)");
if (!(e(J.Temperatura_K, 0) >= 1800)) K.push("temperatura de cor (K)");
return K.length ? "sem " + K.join(" e ") + " no catálogo" + (f(J.Pendente) ? " (pendente: " + f(J.Pendente) + ")" : "") : "";
}
function G(J) { var K = t[f(J && J.Emissor)]; if (!K) return []; try { return K(J) || []; } catch (L) { return []; } }
function H(J, K, L, M) {
M = M || b("RenderMat", "rendermat.js");
var N = L || {}, O = K || {}, P = F(J || {}), Q = [];
if (!M || !t[f(J && J.Emissor)]) return { luzes: Q, pendente: P || "não é família de luz" };
if (P) return { luzes: Q, pendente: P };
var R = e(J.Temperatura_K, 3000), S = e(O.rotY, 0), T = Math.cos(S), U = Math.sin(S), V = G(J);
var W = f(N.comando || J.Comando || J.Circuito || N.circuito);
V.forEach(function (X, Y) {
if (!(X.lm > 0)) return;
var Z = e(O.x, 0) + X.x * T + X.z * U, _ = e(O.y, 0) + X.y, $ = e(O.z, 0) - X.x * U + X.z * T;
var aa = X.k === "painel" ? "painel" : (X.k === "spot" ? "spot" : "pendente");
var ba = M.luzDaLuminaria({ Fluxo_lm: X.lm, Temperatura_K: R, Tipo_luz: aa, Angulo_facho: X.ang || e(J.Angulo_facho, 120), Lado: X.w || 0.1, Altura_montagem: 0, Circuito: W, Modelo: X.circular ? "redondo" : "" },
{ x: Z, y: _, z: $, rotY: S }, { id: f(N.id) + (V.length > 1 ? "#" + Y : ""), nome: f(N.nome) + (V.length > 1 ? " · " + (Y + 1) : "") });
ba.posicao = [Z, _, $];
if (aa === "painel") {
ba.largura = X.w; ba.profundidade = X.h; ba.circular = !!X.circular;
var ca = ba.circular ? Math.PI * X.w * X.h / 4 : X.w * X.h;
ba.luminancia = X.lm / (Math.PI * ca); ba.intensidade = ba.luminancia;
if (X.rotX != null) ba.rotX = X.rotX * d;
ba.rotY = S + (X.rotY || 0) * d;
} else if (aa === "spot") {
var da = X.dir || [0, -1, 0];
ba.dir = [da[0] * T + da[2] * U, da[1], -da[0] * U + da[2] * T];
} else {
ba.posicao = [Z, _ + 0.05, $];
}
ba.comando = W; ba.familiaLuz = f(J.Emissor); ba.produto = f(J.Produto); ba.potenciaW = e(J.Potencia_W, 0) / Math.max(1, V.length);
Q.push(ba);
});
return { luzes: Q, pendente: "" };
}
var I = {
CATALOGO: j,
lista: function () { return JSON.parse(JSON.stringify(s)); },
ids: function () { return s.map(function (J) { return J.id; }); },
ehLuz: function (J) { return !!t[f(J && J.Emissor)]; },
somarEmissor: function (J, K) { if (t[J]) throw new Error("emissor \"" + J + "\" já existe"); t[J] = K; },
emissores: G, luzes: H, pendenteDe: F, dirSpot: D,
tipos: function (J) { for (var K = 0; K < s.length; K++) if (s[K].id === J) return JSON.parse(JSON.stringify(s[K].tipos)); return []; }
};
if (c && c.registrar) c.registrar();
a.FamiliasLuz = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
