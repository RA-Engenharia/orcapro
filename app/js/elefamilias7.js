/*RA:54132b3688be51aa54fb09d5ddaa8264:9020b3eef746256dae645166b20d7142*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { return null; } } return null; }
var c = b("FamiliasMob", "./familiasmob.js"), d = b("FamiliasLuz", "./familiasluz.js"), e = b("EleFotoLum", "./elefotolum.js");
b("EleFamilias2", "./elefamilias2.js");
var f = c.P, g = c.T, h = "não informado pelo fabricante", i = "31/12/2026";
function j(B) { return B == null ? "" : String(B); }
function k(B) { return Math.round(B * 100) / 1e5; }
function l(B) { return "https://www.taschibra.com.br/pt_BR/produto/a/b/c/" + B; }
function m(B, C, D, E) { var F = b("EleFoto", "./elefoto.js"); if (!F) throw new Error("a malha da luminária (js/elefoto.js) não carregou"); F.naCena(B, C, D, { y: E }); }
function n(B) {
return [f("Malha", "texto", "", "Construção", "Desenho da peça: tita, farol250, recuado, quadre ou luna; vazio = o desenho padrão da família"), f("Fabricante", "texto", "", "Identificação"), f("Linha", "texto", "", "Identificação"),
f("Cor_corpo", "texto", "", "Materiais", "branco, preto ou marrom"), f("Instalacao_ficha", "texto", "", "Uso e manutenção", "O que a página do fabricante diz da instalação"), f("Manutencao", "texto", "", "Uso e manutenção", "O que a página do fabricante diz da manutenção"),
f("Fonte_propriedades", "texto", "", "Propriedades físicas", "Documento de onde saíram as propriedades"), f("Preco_pendente", "texto", "", "Catálogo e preço", "Por que a peça sai sem preço"), f("Medido_na_foto", "texto", "", "Fonte", "O que a página não cota e foi medido na foto do mesmo produto")]
.filter(function (C) { return B.indexOf(C.nome) < 0; });
}
function o(B) { return c.obter(B).parametros.map(function (C) { return C.nome; }); }
function p(B, C, D, E, F, G) {
var H = { Fabricante: "Taschibra", Linha: F.linha, Codigo_fabricante: String(B), Potencia_W: C, Fluxo_lm: D, Temperatura_K: E, Material_corpo: F.material, Grau_protecao: F.ip || h, Tensao_ficha: F.tensao || "100-240 V (autovolt), 50/60 Hz",
Fator_potencia: F.fp || h, Eficacia_lm_W: F.ef || h, Garantia: F.garantia, Uso: F.uso || "Interno", Dimerizavel: "Não", Instalacao_ficha: F.inst || h, Manutencao: h, Fonte: "Taschibra, página do produto " + B + ", lida em " + i + ": " + l(B),
Fonte_propriedades: l(B), Medido_na_foto: F.foto || "", Preco_pendente: F.semPreco || "", Pendente: F.pendente || "" };
if (F.vida) H.Vida_util_h = F.vida; if (F.angulo) H.Angulo_facho = F.angulo;
Object.keys(G).forEach(function (I) { H[I] = G[I]; });
return H;
}
function q(B, C) { return { Item_catalogo: "taschibra_" + B, Nivel_fonte: "primaria-lida", Cotas_a_conferir: C || "" }; }
function r(B, C) { Object.keys(C).forEach(function (D) { B[D] = C[D]; }); return B; }
var s = [
[1, 6, 360, "60", 110, 25, { 3000: 18125, 6500: 18126 }], [1, 12, 720, "60", 160, 25, { 3000: 18127, 4000: 18287, 6500: 18128 }], [1, 18, 1260, "70", 210, 26, { 3000: 18129, 4000: 18288, 6500: 18130 }], [1, 24, 1680, "70", 285, 24, { 3000: 18131, 4000: 18289, 6500: 18132 }],
[0, 6, 360, "60", 110, 25, { 3000: 18133, 6500: 18134 }], [0, 12, 720, "60", 160, 25, { 3000: 18135, 4000: 18291, 6500: 18136 }], [0, 18, 1260, "70", 210, 25, { 3000: 18137, 4000: 18292, 6500: 18138 }], [0, 24, 1680, "70", 280, 25, { 3000: 18139, 4000: 18293, 6500: 18140 }]
], t = [];
s.forEach(function (B) {
var C = B[0] === 1, D = B[4], E = D * (B[1] === 6 ? 0.146 : C ? e.MOLDURA.sobrepor_redondo : e.MOLDURA.sobrepor_quadrado);
var F = C ? (B[1] === 12 ? "" : "a SINAPI 06/2026 só tem plafon circular de sobrepor de 12/13 W (103782): cotar o de " + B[1] + " W") : (B[1] === 6 ? "a SINAPI 06/2026 não tem plafon quadrado de sobrepor de 6 W: cotar" : "a composição da SINAPI existe, mas está sem custo em MG em 06/2026: cotar");
Object.keys(B[6]).forEach(function (G) {
var H = B[6][G];
t.push(g("tx" + H, "Taschibra Lux " + (C ? "redondo " : "quadrado ") + B[1] + " W, " + G + " K (" + (C ? "Ø " + D : D + " × " + D) + " mm)",
r(p(H, B[1], B[2], +G, { linha: "Painel LED Lux sobrepor", material: "Alumínio", ip: "IP20", fp: "0,5", ef: B[3], vida: 20000, garantia: "1 ano", angulo: 120, semPreco: F, foto: "largura da moldura e rasgos de ventilação" },
{ Formato: C ? "redondo" : "quadrado", Largura: k(D), Altura_corpo: k(B[5]), Lado: Math.round(D - 2 * E) / 1000, Instalacao: "sobrepor", Modelo: C ? "plafon_circular" : "plafon_quadrado" }), q(H)), l(H)));
});
});
c.ampliar("ele-lum-plafon", { parametros: n(o("ele-lum-plafon")), tipos: t });
var u = "a SINAPI 06/2026 não tem composição de luminária linear de LED integrado (só a calha com lâmpada tubular): cotar";
c.ampliar("ele-lum-linear", {
parametros: n(o("ele-lum-linear")),
tipos: [
g("tx11902", "Taschibra Line LED 0,30 m, 9 W, 6500 K", r(p(11902, 9, 675, 6500, { linha: "Line LED sobrepor", material: "Metal, plástico, placa de circuito impresso e componentes eletrônicos", tensao: "50/60 Hz; tensão não informada pelo fabricante", fp: "0,5", ef: "75", vida: 15000, garantia: "1 ano", angulo: 120, inst: "Cabo de 0,10 m", semPreco: u, foto: "comprimento das tampas de ponta e curva do difusor" },
{ Comprimento: k(300), Largura: k(50), Altura_corpo: k(23), Lado: 0.122, Instalacao: "sobrepor", Vedada: false }), q(11902)), l(11902)),
g("tx17574", "Taschibra Titã LED 60 vedada IP65 0,575 m, 18 W, 6500 K", r(p(17574, 18, 1500, 6500, { linha: "Titã LED blindada", material: "Policarbonato", ip: "IP65", fp: "0,5", ef: "83", vida: 25000, garantia: "2 anos", angulo: 110, inst: "Cabo de 0,15 m", semPreco: u, foto: "seção em trapézio (costas de 33,5 mm), ponteira de 64,5 mm, parafusos, canaleta do perfil e prensa-cabo" },
{ Malha: "tita", Comprimento: k(575), Largura: k(50), Altura_corpo: k(32), Lado: 0.17, Instalacao: "sobrepor", Vedada: true }), q(17574)), l(17574))
],
quando: function (B) { return j(B.Malha) === "tita"; },
gerar: function (B, C) { m(B, "ele_vedada_tita", { L: C.Comprimento, W: C.Largura, H: C.Altura_corpo }, C.Altura_montagem); }
});
c.ampliar("ele-lum-emergencia", {
parametros: n(o("ele-lum-emergencia")),
tipos: [g("tx18698", "Bloco autônomo com 2 faróis, 250 lm (Taschibra 18698)", r(p(18698, 5, 250, 6500, { linha: "Bloco autônomo Farol 250", material: "Plástico", garantia: "1 ano", angulo: 140, inst: "Cabo de 0,48 m; faróis ajustáveis 360°", pendente: "autonomia (h)",
semPreco: "a composição da SINAPI (105555, bloco autônomo com dois refletores) está sem custo em MG em 06/2026: cotar", foto: "altura do corpo (82 mm), diâmetro (55 mm) e fundo dos faróis, relevo dos comandos" },
{ Malha: "farol250", Comprimento: k(135), Largura: k(148), Profundidade: k(53), Autonomia_h: 0, Bateria: "Recarregável; tipo e capacidade não informados pelo fabricante", Autonomia: h, Instalacao: "parede", Desenho: "farois", Modelo: "bloco_emergencia_2farois" }), q(18698)), l(18698))],
quando: function (B) { return j(B.Malha) === "farol250"; },
gerar: function (B, C) { m(B, "ele_farol_250", { W: C.Comprimento, H: C.Largura, D: C.Profundidade }, C.Altura_montagem); }
});
var v = [], w = ["branco", "preto", "marrom"];
[[1, 0, { 3000: 19565, 6500: 19566 }], [0, 0, { 3000: 19567, 6500: 19568 }], [1, 1, { 3000: 19569, 6500: 19570 }], [0, 1, { 3000: 19571, 6500: 19572 }]].forEach(function (B) {
Object.keys(B[2]).forEach(function (C) {
var D = B[2][C];
v.push(g("tx" + D, "Taschibra Alltop recuado " + (B[0] ? "redondo" : "quadrado") + " " + w[B[1]] + " 6 W 38°, " + C + " K",
p(D, 6, 400, +C, { linha: "Alltop recuado LED MR16", material: "Plástico, metal, placa de circuito impresso e componentes eletrônicos", ip: "IP20", fp: "0,5", ef: D === 19572 ? h : D === 19571 ? "a página diz 400, que não fecha com 400 lm e 6 W; os irmãos dizem 66" : "66", tensao: D === 19567 ? "Autovolt, 50/60 Hz" : "", vida: 15000, garantia: "1 ano", angulo: 38, inst: "Recorte no forro (nicho) de 75 mm",
semPreco: "a SINAPI 06/2026 só tem spot de embutir com lâmpada PAR20 (105546), que é outra peça: cotar", foto: "funil, lente, corpo, molas e abas; na foto a base do corpo mede cerca de 80 mm e a página dá recorte de 75 mm: conferir o recorte na peça" },
{ Malha: "recuado", Formato: B[0] ? "redondo" : "quadrado", Cor_corpo: w[B[1]], Largura: k(93), Altura_corpo: k(45), Nicho: k(75), Diametro_face: 0.055, Potencia_max_W: 0, Lampada: "" }), l(D)));
});
});
c.ampliar("ra-ilum-spot-embutir", {
parametros: [f("Formato", "texto", "quadrado", "Dimensões", "redondo ou quadrado")].concat(n(o("ra-ilum-spot-embutir"))), tipos: v,
quando: function (B) { return j(B.Malha) === "recuado"; },
gerar: function (B, C) { m(B, "ele_spot_recuado", { W: C.Largura, H: C.Altura_corpo, nicho: C.Nicho, red: j(C.Formato) === "redondo" ? 1 : 0, cor: Math.max(0, w.indexOf(j(C.Cor_corpo))) }, C.Altura_montagem); }
});
var x = "a SINAPI 06/2026 só tem arandela meia-lua e tartaruga com lâmpada de 6 W (97605 e 97607), que são outras peças: cotar", y = [];
[[18792, 0, 3000, 280, 86, 30, 122], [18793, 0, 6500, 120, 83, 30, 123], [11909, 1, 3000, 280, 86, 30, 122], [11911, 1, 6500, 280, 86, 30, 122], [11910, 2, 3000, 280, 86, 30, 122], [11912, 2, 6500, 120, 83, 30, 123]].forEach(function (B) {
y.push(g("tx" + B[0], "Taschibra Quadre facho duplo " + w[B[1]] + " 4 W, " + B[2] + " K",
p(B[0], 4, B[3], B[2], { linha: "Arandela LED Quadre", material: "Plástico, placa de circuito impresso e componentes eletrônicos", ip: "IP65", fp: "0,5", vida: 15000, garantia: "1 ano", uso: "Interno/Externo", semPreco: x, foto: "moldura e vidro das duas saídas de luz; a página não dá a abertura do facho, e a luz sai espalhada pela janela" },
{ Malha: "quadre", Emissor: "arandela_facho_duplo", Cor_corpo: w[B[1]], Largura: k(B[4]), Profundidade: k(B[5]), Altura_corpo: k(B[6]) }), l(B[0])));
});
[[11666, 0, 150], [11667, 1, 150], [11668, 0, 210], [11669, 1, 210], [11670, 0, 270], [11671, 1, 270]].forEach(function (B) {
y.push(g("tx" + B[0], "Taschibra Luna " + B[2] + " luz indireta " + w[B[1]] + " 10 W, 2700 K",
p(B[0], 10, 0, 2700, { linha: "Arandela/plafon Luna", material: "Metal, plástico e componentes eletrônicos", vida: 25000, garantia: "1 ano", uso: "Interno/Abrigado", semPreco: x, pendente: "fluxo (lm): a página do fabricante não publica",
foto: "chapa de parede (111 × 80 mm), hastes e cúpula do LED, na foto da Luna 150" + (B[2] === 150 ? "" : "; as fotos desta medida são a foto da 150 ampliada, e a chapa daqui repete a da 150: conferir na peça") },
{ Malha: "luna", Cor_corpo: w[B[1]], Largura: k(B[2]), Profundidade: k(30), Altura_corpo: k(B[2]) }), l(B[0])));
});
c.ampliar("ra-ilum-arandela", {
parametros: n(o("ra-ilum-arandela")), tipos: y,
quando: function (B) { return /^(quadre|luna)$/.test(j(B.Malha)); },
gerar: function (B, C) {
var D = Math.max(0, w.indexOf(j(C.Cor_corpo)));
if (j(C.Malha) === "luna") m(B, "ele_luna", { W: C.Largura, D: C.Profundidade, cor: D }, C.Altura_montagem);
else m(B, "ele_quadre", { W: C.Largura, D: C.Profundidade, H: C.Altura_corpo, cor: D }, C.Altura_montagem);
}
});
d.somarEmissor("arandela_facho_duplo", function (B) {
var C = B.Altura_corpo / 2 + 0.002, D = B.Largura * 0.745, E = B.Profundidade * 0.47, F = B.Profundidade / 2;
return [90, -90].map(function (G) { return { k: "painel", x: 0, y: B.Altura_montagem + (G > 0 ? C : -C), z: F, w: D, h: E, rotX: G, lm: (+B.Fluxo_lm || 0) / 2 }; });
});
var z = { "plástico marrom da arandela": "#7d6151" };
Object.keys(z).forEach(function (B) { if (!c.CORES[B]) c.CORES[B] = z[B]; });
c.registrar();
var A = { VERSAO: 1, tipos: { "ele-lum-plafon": t, "ra-ilum-spot-embutir": v, "ra-ilum-arandela": y }, MATERIAIS_NOVOS: z,
familias: ["ele-lum-plafon", "ele-lum-linear", "ele-lum-emergencia", "ra-ilum-spot-embutir", "ra-ilum-arandela"] };
a.EleFamilias7 = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : globalThis);
