/*RA:a510583dbb334079591bcdffc7e3baa7:148ec984b51548b0f14a211b86729bfb*/
(function (a) {
"use strict";
function b(_, $) {
if (a[_]) return a[_];
if (typeof require === "function") { try { return require("./" + $); } catch (aa) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
var d = b("EleFamilias2Geo", "elefamilias2geo.js");
var e = b("EleCatalogoDados", "elecatalogodados.js");
function f(_, $) { var aa = typeof _ === "number" ? _ : parseFloat(String(_ == null ? "" : _).replace(",", ".")); return isFinite(aa) ? aa : $; }
function g(_) { return _ == null ? "" : String(_); }
function h(_) { return Array.isArray(_) ? _ : []; }
function i(_, $) { return _[$] === true; }
function j(_) { for (var $ = 1; $ < arguments.length; $++) { var aa = arguments[$] || {}; Object.keys(aa).forEach(function (ba) { _[ba] = aa[ba]; }); } return _; }
function k(_) { var $ = e && e.item(_); if (!$) throw new Error("catálogo elétrico (L1) sem o item \"" + _ + "\""); return $; }
function l(_, $) { var aa = e && e.cota(_, $); if (!aa) throw new Error("catálogo elétrico (L1): o item \"" + _ + "\" não tem a cota \"" + $ + "\""); return aa.valor; }
function m(_, $) { return l(_, $) / 1000; }
function n(_, $) { var aa = k(_).eletrico || {}; return Object.prototype.hasOwnProperty.call(aa, $) ? aa[$] : null; }
var o = { "primaria-lida": 0, "secundaria-lida": 1, "decisao-RA": 2, "sem-fonte-conferir": 3 };
function p(_) {
var $ = k(_), aa = "primaria-lida", ba = [];
Object.keys($.cotas).forEach(function (ca) {
var da = e.cota(_, ca).nivel;
if ((o[da] || 0) > (o[aa] || 0)) aa = da;
if (da !== "primaria-lida") ba.push(ca + ": " + da);
});
return { nivel: aa, detalhe: ba };
}
function q(_) { var $ = k(_); return "Catálogo RA L1 (dados-fonte/eletrica/catalogo) · " + _ + " · nível " + $.fonte.nivel + ($.fonte.doc ? " · " + $.fonte.doc + ($.fonte.pagina ? " p." + $.fonte.pagina : "") : " · valor usual de mercado, conferir o modelo comprado"); }
function r(_) {
var $ = p(_);
return { Item_catalogo: _, Fonte: q(_), Nivel_fonte: $.nivel, Cotas_a_conferir: $.detalhe.join("; ") };
}
var s = c.P, t = c.T;
function u(_, $, aa, ba, ca, da) { return s(_, $, aa, ba, ca, da); }
function v(_, $, aa, ba, ca) { var da = { nome: _, tipoDado: $, escopo: "tipo", formula: aa, grupo: ba }; if (ca) da.descricao = ca; return da; }
function w() {
return [
u("Item_catalogo", "texto", "", "Fonte", "Id do item no catálogo elétrico da RA (dados-fonte/eletrica/catalogo), de onde saem as cotas do tipo"),
u("Fonte", "texto", "", "Fonte", "Origem dos números do tipo (o catálogo L1 de luminárias e equipamentos é de valor usual de mercado, sem ficha de fabricante)"),
u("Nivel_fonte", "texto", "", "Fonte", "A pior fonte entre as cotas usadas: primaria-lida · secundaria-lida · sem-fonte-conferir (valor usual, NÃO usar em projeto assinado)"),
u("Cotas_a_conferir", "texto", "", "Fonte", "As cotas do tipo que NÃO são de ficha primária (nome: nível); vazio = todas primárias")
];
}
var x = [], y = {};
function z(_) {
var $ = c.def({ id: _.id, nome: _.nome, categoria: _.categoria, descricao: _.descricao, semOrigem: true, parametros: _.parametros, tipos: _.tipos, gerar: _.gerar, quantDesc: _.nome });
$.descricao = _.descricao + (_.aparte ? " Equipamento/mobiliário não tem composição SINAPI: orçar à parte (quantitativo em unidade); o PONTO elétrico dele é orçado pelo motor dos pontos." : "");
$.disciplina = _.disciplina;
if (_.mep) $.mep = { peca: _.mep };
$.conectores = _.conectores;
$.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: _.nome };
$.catalogo = { ids: _.ids || [] };
x.push(_.id); y[_.id] = _.ids || [];
return $;
}
function A(_, $, aa, ba, ca, da, ea, fa) {
return { id: _, nome: $, sistema: "eletrica", dn: aa, x: ba, y: ca, z: da, papel: "entrada", dir: ea, origemPos: "desenho", aConferir: fa || "posição de projeto da saída do cabo/eletroduto: conferir no manual do modelo comprado" };
}
var B = { x: 0, y: 1, z: 0 }, C = { x: 0, y: 0, z: -1 };
function D(_) {
var $ = [
u("Modelo", "texto", _.modelo, "Elétrica", "Descrição curta para o quantitativo e para o render (" + _.modelo + ")"),
u("Tipo_luz", "texto", _.tipoLuz, "Fotometria", "Como a luz sai, para o render: painel (face que acende), spot (facho) ou pendente (lâmpada para todo lado)"),
u("Temperatura_K", "numero", 0, "Fotometria", "Temperatura de cor (K) do catálogo; 0 = o catálogo não publica (pendente: o render usa o padrão e o diz)"),
u("Angulo_facho", "angulo", _.angulo || 120, "Fotometria", "Abertura do facho (graus). O catálogo L1 não publica: valor usual, conferir"),
u("Lado", "comprimento", _.lado || 0.2, "Fotometria", "Tamanho da face que acende (lado ou diâmetro equivalente) para o render do painel"),
u("Instalacao", "texto", _.instalacao, "Elétrica", "embutir, sobrepor, parede, piso, pendente ou trilho"),
u("Pendente", "texto", "", "Fotometria", "O que o catálogo não publica e falta para a luz (vazio = completo)"),
u("Tensao_V", "texto", "bivolt", "Elétrica", "Tensão (catálogo)"),
u("Altura_montagem", "comprimento", _.altura, "Restrições", _.alturaDesc, "instancia"),
u("Comando", "texto", "", "Elétrica", "Comando (quem acende junto): o interruptor que a liga. Vazio = um comando por ambiente.", "instancia"),
u("Circuito", "texto", "", "Elétrica", "Legado: o mesmo valor do Comando", "instancia"),
u("Circuito_quadro", "texto", "", "Elétrica", "Circuito de proteção no quadro (ex.: C1) — informativo", "instancia")
];
if (_.multi) {
$.push(u(_.multi.qtd, "inteiro", _.multi.padrao, "Fotometria", _.multi.desc, _.multi.escopo || "instancia"));
$.push(u(_.multi.fluxoUn, "numero", 0, "Fotometria", "Fluxo de cada unidade (lm) do catálogo"));
$.push(u(_.multi.potUn, "numero", 0, "Elétrica", "Potência de cada unidade (W) do catálogo"));
$.push(v("Fluxo_lm", "numero", _.multi.qtd + " * " + _.multi.fluxoUn, "Fotometria", "Fluxo total (lm) = unidades × fluxo de cada"));
$.push(v("Potencia_W", "numero", _.multi.qtd + " * " + _.multi.potUn, "Elétrica", "Potência instalada (W) = unidades × potência de cada"));
} else {
$.push(u("Fluxo_lm", "numero", 0, "Fotometria", "Fluxo luminoso (lm) do catálogo; 0 = pendente"));
$.push(u("Potencia_W", "numero", 0, "Elétrica", "Potência (W) do catálogo"));
}
return $.concat(_.extra || [], F(), w());
}
var E = [["Grau_protecao", "grau_protecao"], ["Tensao_ficha", "tensao"], ["Fator_potencia", "fator_potencia"], ["Eficacia_lm_W", "eficacia_lm_W"], ["Vida_util_h", "vida_util_h"], ["Garantia", "garantia"], ["Uso", "uso"], ["Dimerizavel", "dimerizavel"],
["Soquete", "soquete"], ["Bateria", "bateria"], ["Autonomia", "autonomia"], ["Instalacao_ficha", "instalacao"], ["Fonte_propriedades", "fonte"], ["Codigo_fabricante", "codigo"]];
function F() {
var _ = "Propriedades físicas", $ = " (vazio = a ficha lida não traz)", aa = "; 0 = a ficha lida não traz";
return [u("Material_corpo", "texto", "", _, "Material do corpo e do difusor" + $), u("Grau_protecao", "texto", "", _, "Grau de proteção IP" + $), u("Tensao_ficha", "texto", "", _, "Tensão de operação e frequência da ficha" + $),
u("Fator_potencia", "texto", "", _, "Fator de potência" + $), u("Eficacia_lm_W", "texto", "", _, "Eficiência luminosa (lm/W)" + $), u("Vida_util_h", "numero", 0, _, "Vida útil declarada (h)" + aa), u("Garantia", "texto", "", _, "Garantia do fabricante" + $),
u("Uso", "texto", "", _, "Interno ou externo" + $), u("Dimerizavel", "texto", "", _, "Aceita dimmer?" + $), u("Soquete", "texto", "", _, "Soquete e potência máxima da lâmpada" + $), u("Bateria", "texto", "", _, "Bateria (emergência)" + $), u("Autonomia", "texto", "", _, "Autonomia (emergência)" + $),
u("Instalacao_ficha", "texto", "", _, "O que a ficha diz da instalação: cabo, nicho, caixa" + $), u("Peso_kg", "numero", 0, _, "Peso da peça (kg); 0 = a ficha lida não traz, e a soma de peso acusa a falta"), u("Fonte_propriedades", "texto", "", _, "Documento de onde saíram as propriedades"),
u("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
}
function G(_) {
var $ = k(_), aa = $.propriedades || {}, ba = { Material_corpo: g($.aparencia && $.aparencia.material) };
E.forEach(function (ca) { if (aa[ca[1]] != null) ba[ca[0]] = /^(Fator_potencia|Eficacia_lm_W)$/.test(ca[0]) ? String(aa[ca[1]]).replace(".", ",") : aa[ca[1]]; });
if (aa.angulo > 0) ba.Angulo_facho = aa.angulo;
return ba;
}
function H(_, $, aa) {
aa = aa || {};
var ba = j(r(_), G(_)), ca = [];
if (aa.multi) {
ba[aa.multi.fluxoUn] = n(_, "fluxo_lm") || 0; ba[aa.multi.potUn] = n(_, "potencia_W") || 0;
} else {
ba.Fluxo_lm = n(_, "fluxo_lm") || 0; ba.Potencia_W = n(_, "potencia_W") || 0;
}
var da = n(_, "temperatura_K"); ba.Temperatura_K = da || 0;
var ea = n(_, "tensao_V"); ba.Tensao_V = ea == null ? "bivolt" : String(ea);
if (!(f(ba.Fluxo_lm != null ? ba.Fluxo_lm : ba[aa.multi && aa.multi.fluxoUn], 0) > 0)) ca.push("fluxo (lm)");
if (!da) ca.push("temperatura de cor (K)");
Object.keys($ || {}).forEach(function (fa) { ba[fa] = $[fa]; });
if ($ && $.Pendente) ca.push($.Pendente);
ba.Pendente = ca.join("; ");
return ba;
}
function I(_, $, aa, ba, ca) { return t(_, $, H(aa, ba, ca), q(aa)); }
function J(_, $) { return A("el", $ || "Eletroduto (canopla, no teto)", _ || 25, "0", "Altura_montagem", "0", B, "luminária de teto: o ponto de luz é a caixa octogonal no teto, na vertical da canopla"); }
function K(_, $) { return A("el", $ || "Eletroduto (parede, atrás do corpo)", _ || 20, "0", "Altura_montagem", "0", C, "luminária de parede: a caixa 4×2 atrás do corpo, na Altura de montagem"); }
function L(_) {
return z({ id: _.id, nome: _.nome, categoria: "luminaria", disciplina: "eletrica", mep: "luminaria", descricao: _.descricao, parametros: D(_.op), tipos: _.tipos, gerar: _.gerar,
conectores: [_.conector || J()], ids: _.ids });
}
function M(_, $, aa, ba) {
var ca = ba ? m(aa, "diametro_mm") : m(aa, "lado_mm");
return I(_, $, aa, { Formato: ba ? "redondo" : "quadrado", Largura: ca, Altura_corpo: m(aa, "altura_mm"), Lado: Math.round((ca - 0.03) * 1000) / 1000, Instalacao: "sobrepor", Modelo: ba ? "plafon_circular" : "plafon_quadrado" });
}
L({
id: "ele-lum-plafon", nome: "Plafon LED de sobrepor (redondo e quadrado)", ids: ["lum_plafon_redondo_18w", "lum_plafon_redondo_24w", "lum_plafon_quadrado_18w", "lum_plafon_quadrado_24w"],
descricao: "Plafon LED de sobrepor, redondo ou quadrado, 18 ou 24 W: corpo branco, moldura lisa e difusor leitoso rente a ela, com o friso entre os dois. O corpo desce da Altura de montagem (o teto) até a altura dele. Conector `el` na canopla. Os tipos 18 W com ficha de fabricante (Taschibra Lux, Stella ECO) estão em ra-ilum-plafon; estes são os de catálogo L1 (valor usual, 24 W inclusive).",
op: { modelo: "plafon_circular", tipoLuz: "painel", instalacao: "sobrepor", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro ou da laje (o teto onde a peça é fixada)", lado: 0.195,
extra: [u("Formato", "texto", "redondo", "Dimensões", "redondo ou quadrado"), u("Largura", "comprimento", 0.225, "Dimensões", "Diâmetro (redondo) ou lado (quadrado) externo — catálogo L1"),
u("Altura_corpo", "comprimento", 0.04, "Dimensões", "Altura do corpo — catálogo L1")] },
tipos: [M("red-18", "Plafon redondo 18 W (225 mm)", "lum_plafon_redondo_18w", true), M("red-24", "Plafon redondo 24 W (300 mm)", "lum_plafon_redondo_24w", true),
M("qua-18", "Plafon quadrado 18 W (225 mm)", "lum_plafon_quadrado_18w", false), M("qua-24", "Plafon quadrado 24 W (300 mm)", "lum_plafon_quadrado_24w", false)],
gerar: function (_, $) { d.plafon(_, { redondo: g($.Formato) !== "quadrado", D: f($.Largura, 0.225), H: f($.Altura_corpo, 0.04), A: f($.Altura_montagem, 2.6), Ld: f($.Lado, 0.195) }); }
});
var N = { q60: 0.048, q30: 0.030, r12: 0.0175, r18: 0.0225, q62: 0.050 };
function O(_, $, aa, ba) {
var ca = ba ? m(aa, "diametro_mm") : m(aa, "largura_mm");
return I(_, $, aa, { Formato: ba ? "redondo" : "quadrado", Largura: ca, Altura_corpo: m(aa, "altura_mm"), Furo_forro: m(aa, "furo_forro_mm"), Borda: N[_], Lado: Math.round((ca - 2 * N[_]) * 1000) / 1000, Instalacao: "embutir", Modelo: ba ? "painel_circular" : "painel_quadrado" });
}
L({
id: "ele-lum-painel", nome: "Painel LED de embutir", ids: ["lum_painel_60x60_embutir", "lum_painel_30x30_embutir", "lum_painel_redondo_12w", "lum_painel_redondo_18w", "lum_painel_62x62_embutir"],
descricao: "Painel LED de embutir no forro, quadrado 62×62, 60×60 e 30×30 ou redondo 12 e 18 W: só a moldura branca (3,6 mm) fica abaixo do forro, com o difusor leitoso no meio. Acima do forro: o corpo que entra no recorte (Furo no forro), as molas e o driver. A Altura de montagem é a do forro. Conector `el` na canopla.",
op: { modelo: "painel_quadrado", tipoLuz: "painel", instalacao: "embutir", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro (a moldura fica rente)", lado: 0.58,
extra: [u("Formato", "texto", "quadrado", "Dimensões", "redondo ou quadrado"), u("Largura", "comprimento", 0.595, "Dimensões", "Lado (quadrado) ou diâmetro (redondo) da moldura — catálogo L1"),
u("Altura_corpo", "comprimento", 0.01, "Dimensões", "Espessura do painel — catálogo L1"), u("Furo_forro", "comprimento", 0.595, "Dimensões", "Recorte no forro — catálogo L1"),
u("Borda", "comprimento", 0.048, "Dimensões", "Largura da moldura visível — proporção medida na foto do produto, a ficha não publica")] },
tipos: [O("q60", "Painel 60×60 cm, 40 W", "lum_painel_60x60_embutir", false), O("q30", "Painel 30×30 cm, 24 W", "lum_painel_30x30_embutir", false),
O("r12", "Painel redondo 12 W (170 mm)", "lum_painel_redondo_12w", true), O("r18", "Painel redondo 18 W (225 mm)", "lum_painel_redondo_18w", true),
O("q62", "Painel 62×62 cm, 45 W (Taschibra 18854)", "lum_painel_62x62_embutir", false)],
gerar: function (_, $) { d.painel(_, { redondo: g($.Formato) === "redondo", D: f($.Largura, 0.3), H: f($.Altura_corpo, 0.01), furo: f($.Furo_forro, 0.28), A: f($.Altura_montagem, 2.6), borda: f($.Borda, 0.03) }); }
});
L({
id: "ele-lum-tubular", nome: "Luminária tubular LED 1,20 m (calha)", ids: ["lum_tubular_120", "lum_calha_2xt8_120"],
descricao: "Calha de sobrepor com 1 ou 2 tubos LED T8 de 1,20 m: calha branca com o refletor, tampas de ponta com os soquetes G13 e os tubos; o tipo da ficha (Taschibra Lumifácil) traz as aletas. A Altura de montagem é a do teto; a calha desce a partir dela. Conector `el` na canopla.",
op: { modelo: "calha_tubular", tipoLuz: "painel", instalacao: "sobrepor", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro ou da laje", lado: 0.27,
multi: { qtd: "Tubos", padrao: 1, escopo: "tipo", desc: "Quantidade de tubos na calha (1 ou 2) — vem do tipo", fluxoUn: "Fluxo_tubo_lm", potUn: "Potencia_tubo_W" },
extra: [u("Comprimento", "comprimento", 1.2, "Dimensões", "Comprimento da calha — catálogo L1"), u("Largura", "comprimento", 0.06, "Dimensões", "Largura da calha — catálogo L1 (1 tubo); 2 tubos: usual, sem-fonte-conferir"),
u("Altura_corpo", "comprimento", 0.04, "Dimensões", "Altura da calha — catálogo L1"),
u("Aletas", "simnao", false, "Dimensões", "Aletas de alumínio (louvre) sob os tubos — foto do produto")] },
tipos: [I("t1", "Calha 1,20 m com 1 tubo (18 W)", "lum_tubular_120", { Comprimento: m("lum_tubular_120", "comprimento_mm"), Largura: m("lum_tubular_120", "largura_mm"), Altura_corpo: m("lum_tubular_120", "altura_mm"), Lado: 0.27, Instalacao: "sobrepor" }, { multi: { fluxoUn: "Fluxo_tubo_lm", potUn: "Potencia_tubo_W" } }),
t("t2", "Calha 1,20 m com 2 tubos (2 × 18 W)", (function () {
var _ = H("lum_tubular_120", { Comprimento: m("lum_tubular_120", "comprimento_mm"), Largura: 0.1, Altura_corpo: m("lum_tubular_120", "altura_mm"), Lado: 0.34, Instalacao: "sobrepor" }, { multi: { fluxoUn: "Fluxo_tubo_lm", potUn: "Potencia_tubo_W" } });
_.Cotas_a_conferir += "; largura da calha de 2 tubos: sem-fonte-conferir (usual 100 mm, o catálogo L1 só tem a de 1 tubo)";
_.Tubos = 2; return _; })(), q("lum_tubular_120")),
t("c2t8", "Calha com aletas e 2 tubos T8 de 18 W (Taschibra Lumifácil 110070)", (function () {
var _ = "lum_calha_2xt8_120", $ = H(_, { Comprimento: m(_, "comprimento_mm"), Largura: m(_, "largura_mm"), Altura_corpo: m(_, "altura_mm"), Lado: 0.34, Instalacao: "sobrepor", Aletas: true }, { multi: { fluxoUn: "Fluxo_tubo_lm", potUn: "Potencia_tubo_W" } });
$.Fluxo_tubo_lm = n("lum_tubular_120", "fluxo_lm"); $.Potencia_tubo_W = n("lum_tubular_120", "potencia_W"); $.Tubos = 2;
$.Pendente = "temperatura de cor (K); a calha não traz lâmpada: o fluxo e a potência são os do tubo LED de 18 W do catálogo (lum_tubular_120), conferir o tubo comprado";
$.Fonte += " | tubos: " + q("lum_tubular_120"); return $; })(), q("lum_calha_2xt8_120"))],
gerar: function (_, $) { d.tubular(_, { L: f($.Comprimento, 1.2), W: f($.Largura, 0.06), H: f($.Altura_corpo, 0.04), A: f($.Altura_montagem, 2.6), tubos: f($.Tubos, 1), aletas: i($, "Aletas") }); }
});
function P(_, $, aa) {
var ba = m(aa, "comprimento_mm"), ca = m(aa, "largura_mm");
return I(_, $, aa, { Comprimento: ba, Largura: ca, Altura_corpo: m(aa, "altura_mm"), Lado: Math.round(Math.sqrt(ba * ca) * 1000) / 1000, Instalacao: "sobrepor", Vedada: n(aa, "IP") === "IP65" });
}
L({
id: "ele-lum-linear", nome: "Luminária linear LED de sobrepor", ids: ["lum_linear_led_36w", "lum_linear_led_18w", "lum_linear_vedada_36w"],
descricao: "Luminária linear de LED integrado, de sobrepor: difusor leitoso em arco no comprimento todo e tampas de ponta; a vedada (IP65) tem as abraçadeiras e o corpo fechado, para garagem, lavanderia e área externa coberta. A Altura de montagem é a do teto; o corpo desce a partir dela. Conector `el` na canopla.",
op: { modelo: "linear_led", tipoLuz: "painel", instalacao: "sobrepor", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro ou da laje", lado: 0.224,
extra: [u("Comprimento", "comprimento", 1.0, "Dimensões", "Comprimento — ficha do produto"), u("Largura", "comprimento", 0.05, "Dimensões", "Largura — ficha do produto"), u("Altura_corpo", "comprimento", 0.023, "Dimensões", "Altura — ficha do produto"),
u("Vedada", "simnao", false, "Dimensões", "Corpo vedado, com abraçadeiras (IP65)")] },
tipos: [P("l100", "Linear LED 1,00 m, 36 W (Taschibra 17565)", "lum_linear_led_36w"), P("l50", "Linear LED 0,50 m, 18 W (Taschibra 17564)", "lum_linear_led_18w"),
P("v117", "Linear LED vedada IP65 1,17 m, 36 W (Taschibra 17575)", "lum_linear_vedada_36w")],
gerar: function (_, $) { d.linear(_, { L: f($.Comprimento, 1), W: f($.Largura, 0.05), H: f($.Altura_corpo, 0.023), A: f($.Altura_montagem, 2.6), vedada: i($, "Vedada") }); }
});
function Q(_, $, aa, ba, ca) {
var da = n(aa, "autonomia_h");
return I(_, $, aa, { Comprimento: m(aa, "comprimento_mm"), Largura: m(aa, "largura_mm"), Profundidade: m(aa, "altura_mm"), Autonomia_h: da || 0, Instalacao: "parede", Desenho: ba, Modelo: ca, Pendente: da ? "" : "autonomia (h)" });
}
L({
id: "ele-lum-emergencia", nome: "Luminária de emergência LED (sobrepor de parede)", ids: ["lum_emergencia_30led", "lum_emergencia_portatil_2w", "lum_bloco_emergencia_2farois"],
descricao: "Luminária de emergência de sobrepor na parede: a de 30 LEDs atrás da lente transparente, com o sinal de carga e o botão de teste, e o bloco autônomo com dois faróis que giram. Origem: na face da parede, no meio da peça, frente em +Z; a Altura de montagem é a do CENTRO. Conector `el` atrás do corpo.",
op: { modelo: "emergencia", tipoLuz: "pendente", instalacao: "parede", altura: 2.20, alturaDesc: "Do piso ao centro da luminária (sobre a porta de saída: faixa usual 2,00-2,30 m)", lado: 0.1,
extra: [u("Comprimento", "comprimento", 0.3, "Dimensões", "Comprimento — catálogo L1"), u("Largura", "comprimento", 0.1, "Dimensões", "Altura da peça na parede (cota 'largura' do catálogo) — catálogo L1"),
u("Profundidade", "comprimento", 0.05, "Dimensões", "Saliência da parede — catálogo L1"), u("Autonomia_h", "numero", 3, "Elétrica", "Autonomia da bateria (h) no fluxo máximo; 0 = a ficha não publica"),
u("Desenho", "texto", "", "Dimensões", "vazio = caixa de 30 LEDs; portatil = 30 LEDs em pé, com a chave na lateral; farois = bloco com dois faróis")] },
conector: K(20),
tipos: [I("l30", "Emergência 30 LEDs", "lum_emergencia_30led", { Comprimento: m("lum_emergencia_30led", "comprimento_mm"), Largura: m("lum_emergencia_30led", "largura_mm"), Profundidade: m("lum_emergencia_30led", "altura_mm"), Autonomia_h: n("lum_emergencia_30led", "autonomia_h"), Instalacao: "parede" }),
Q("p30", "Emergência 30 LEDs 2 W, em pé (Taschibra 17661)", "lum_emergencia_portatil_2w", "portatil", "emergencia"),
Q("bl2", "Bloco autônomo com 2 faróis, 1.200 lm (Taschibra 18697)", "lum_bloco_emergencia_2farois", "farois", "bloco_emergencia_2farois")],
gerar: function (_, $) { d.emergencia(_, { L: f($.Comprimento, 0.3), W: f($.Largura, 0.1), D: f($.Profundidade, 0.05), A: f($.Altura_montagem, 2.2), modelo: g($.Desenho) }); }
});
function R(_, $, aa, ba) { return I(_, $, aa, { Largura: m(aa, "largura_mm"), Altura_corpo: m(aa, "altura_mm"), Profundidade: m(aa, "profundidade_mm"), Instalacao: "parede", IP: n(aa, "IP") || "", Cor_corpo: ba || "preto" }); }
L({
id: "ele-lum-refletor", nome: "Refletor LED (suporte em U)", ids: ["lum_refletor_50w", "lum_refletor_100w", "lum_refletor_50w_slim_branco"],
descricao: "Refletor LED 50 ou 100 W, IP65: corpo de alumínio preto ou branco, vidro temperado, funil refletor com a placa de LEDs no fundo e suporte em U com o parafuso de regulagem (Inclinacao para baixo). Origem: na face da parede, frente em +Z; Altura de montagem = o pivô (centro do corpo). Conector `el` atrás da chapa do suporte.",
op: { modelo: "refletor", tipoLuz: "pendente", angulo: 120, instalacao: "parede", altura: 2.40, alturaDesc: "Do piso ao pivô (centro do corpo) do refletor", lado: 0.2,
extra: [u("Largura", "comprimento", 0.215, "Dimensões", "Largura do corpo — catálogo L1"), u("Altura_corpo", "comprimento", 0.19, "Dimensões", "Altura do corpo — catálogo L1"),
u("Profundidade", "comprimento", 0.04, "Dimensões", "Espessura do corpo sem as aletas — catálogo L1"), u("IP", "texto", "IP65", "Elétrica", "Grau de proteção — catálogo L1"),
u("Cor_corpo", "texto", "preto", "Materiais", "Cor do corpo: preto ou branco"),
u("Inclinacao", "angulo", 20, "Restrições", "Inclinação do facho para baixo a partir da frente (graus). No render a luz sai como ponto: a direção do facho não é lida (pendência)", "instancia")] },
conector: K(20, "Eletroduto (atrás do suporte)"),
tipos: [R("w50", "Refletor LED 50 W", "lum_refletor_50w"), R("w100", "Refletor LED 100 W", "lum_refletor_100w"),
R("tr50b", "Refletor LED 50 W compacto, branco (Taschibra TR)", "lum_refletor_50w_slim_branco", "branco")],
gerar: function (_, $) { d.refletor(_, { W: f($.Largura, 0.215), H: f($.Altura_corpo, 0.19), Dp: f($.Profundidade, 0.04), A: f($.Altura_montagem, 2.4), tilt: f($.Inclinacao, 20), branco: g($.Cor_corpo) === "branco" }); }
});
function S(_, $, aa, ba, ca, da) {
var ea = ba === "solo", fa = e.cota(aa, "nicho_mm");
return I(_, $, aa, { Largura: m(aa, ca), Altura_corpo: m(aa, "altura_mm"), Profundidade: m(aa, da), Instalacao: ea ? "piso" : "parede", No_piso: ea, Desenho: ba, Nicho: fa ? fa.valor / 1000 : 0, IP: n(aa, "IP") || "" });
}
L({
id: "ele-lum-balizador", nome: "Balizador LED (parede e piso)", ids: ["lum_balizador", "lum_balizador_4x2_aletas", "lum_balizador_4x2_direto", "lum_balizador_solo_1w"],
descricao: "Balizador LED IP65: de PAREDE (moldura de alumínio escuro com a grade de aletas; Altura de montagem = o centro, origem na face da parede, frente em +Z) ou de PISO (a mesma moldura rente ao piso e a caixa embutida abaixo; a face fica em Y = 0). Com ficha: os de embutir em caixa 4×2 (com aletas ou de face leitosa, só a placa fica fora da parede) e o redondo de solo com luz em volta. A cota do catálogo do tipo \"parede\" é a do balizador de sobrepor; a de piso usa a mesma pegada (sem-fonte-conferir). Conector `el` atrás do corpo (parede) ou sob a moldura (piso).",
op: { modelo: "balizador", tipoLuz: "pendente", instalacao: "parede", altura: 0.40, alturaDesc: "Do piso ao centro do balizador de parede (balizamento usual 0,30-0,60 m). No tipo de piso é ignorada: a face fica no piso", lado: 0.1,
extra: [u("Largura", "comprimento", 0.14, "Dimensões", "Largura — catálogo L1"), u("Altura_corpo", "comprimento", 0.07, "Dimensões", "Altura — catálogo L1"), u("Profundidade", "comprimento", 0.07, "Dimensões", "Profundidade — catálogo L1"),
u("No_piso", "simnao", false, "Dimensões", "Tipo de piso (embutido, face rente ao piso)"),
u("Desenho", "texto", "", "Dimensões", "vazio = de grade; placa_aletas ou placa_lisa = embutido na caixa 4×2; solo = redondo com luz em volta"), u("Nicho", "comprimento", 0, "Dimensões", "Diâmetro do furo no piso (ficha); 0 = não se aplica"), u("IP", "texto", "IP65", "Elétrica", "Grau de proteção — catálogo L1")] },
conector: A("el", "Eletroduto (atrás do corpo ou sob a moldura)", 20, "0", "se(No_piso; 0; Altura_montagem)", "0", C, "balizador: a caixa 4×2 atrás do corpo (parede) ou a caixa embutida sob a moldura (piso)"),
tipos: [I("parede", "Balizador de parede", "lum_balizador", { Largura: m("lum_balizador", "largura_mm"), Altura_corpo: m("lum_balizador", "altura_mm"), Profundidade: m("lum_balizador", "profundidade_mm"), Instalacao: "parede", No_piso: false, IP: n("lum_balizador", "IP") || "" }),
(function () {
var _ = H("lum_balizador", { Largura: m("lum_balizador", "largura_mm"), Altura_corpo: m("lum_balizador", "altura_mm"), Profundidade: m("lum_balizador", "profundidade_mm"), Instalacao: "piso", No_piso: true, IP: n("lum_balizador", "IP") || "" });
_.Cotas_a_conferir += "; balizador de piso: o catálogo L1 só tem o de parede (pegada reaproveitada), sem-fonte-conferir";
return t("piso", "Balizador de piso (embutido)", _, q("lum_balizador"));
})(),
S("cx42a", "Balizador de embutir em caixa 4×2, com aletas (Taschibra 18788)", "lum_balizador_4x2_aletas", "placa_aletas", "largura_mm", "profundidade_mm"),
S("cx42d", "Balizador de embutir em caixa 4×2, face leitosa (Taschibra 18790)", "lum_balizador_4x2_direto", "placa_lisa", "largura_mm", "profundidade_mm"),
S("solo50", "Balizador de solo Ø 50 mm, luz em volta (Taschibra 19289)", "lum_balizador_solo_1w", "solo", "diametro_mm", "diametro_mm")],
gerar: function (_, $) { d.balizador(_, { L: f($.Largura, 0.14), H: f($.Altura_corpo, 0.07), P: f($.Profundidade, 0.07), A: f($.Altura_montagem, 0.4), piso: i($, "No_piso"), modelo: g($.Desenho), nicho: f($.Nicho, 0) }); }
});
L({
id: "ele-lum-tartaruga", nome: "Arandela externa tipo tartaruga (E27)", ids: ["lum_arandela_tartaruga", "lum_bocal_e27_bulbo_9w", "lum_arandela_tartaruga_aluminio"],
descricao: "Arandela externa 'tartaruga': base oval, vidro fosco e a grade que o protege, soquete E27, IP54. Tipos: 'e27' com bulbo 9 W (o do catálogo L1, o de sempre) e 'led6' com LED 6 W (o da composição SINAPI 97607, o que o Lançar pontos usa desde 18/12/2026) e 'al6', a de alumínio branca da ficha Taschibra 12847, em pé, com o mesmo LED 6 W. Origem: na face da parede, frente em +Z; Altura de montagem = o centro. Conector `el` atrás da base.",
op: { modelo: "arandela_tartaruga", tipoLuz: "pendente", instalacao: "parede", altura: 2.0, alturaDesc: "Do piso ao centro da arandela (faixa usual externa 1,80-2,20 m)", lado: 0.15,
extra: [u("Largura", "comprimento", 0.2, "Dimensões", "Largura — catálogo L1"), u("Altura_corpo", "comprimento", 0.12, "Dimensões", "Altura — catálogo L1"), u("Profundidade", "comprimento", 0.09, "Dimensões", "Saliência da parede — catálogo L1"),
u("IP", "texto", "IP54", "Elétrica", "Grau de proteção — catálogo L1"), u("Bocal", "texto", "E27", "Elétrica", "Soquete — catálogo L1"), u("Cor_corpo", "texto", "preto", "Materiais", "Cor do corpo: preto ou branco")] },
conector: K(20, "Eletroduto (atrás da base)"),
tipos: [(function () {
var _ = H("lum_arandela_tartaruga", { Largura: m("lum_arandela_tartaruga", "largura_mm"), Altura_corpo: m("lum_arandela_tartaruga", "altura_mm"), Profundidade: m("lum_arandela_tartaruga", "profundidade_mm"), Instalacao: "parede", IP: n("lum_arandela_tartaruga", "IP"), Bocal: n("lum_arandela_tartaruga", "bocal") });
_.Fluxo_lm = n("lum_bocal_e27_bulbo_9w", "fluxo_lm"); _.Potencia_W = n("lum_arandela_tartaruga", "potencia_W");
_.Pendente = "temperatura de cor (K); o fluxo é o da lâmpada bulbo 9 W do catálogo (lum_bocal_e27_bulbo_9w), a arandela não traz fluxo próprio";
_.Fonte += " | lâmpada: " + q("lum_bocal_e27_bulbo_9w");
return t("e27", "Arandela tartaruga E27 + bulbo 9 W", _, _.Fonte);
})(), (function () {
var _ = H("lum_arandela_tartaruga", { Largura: m("lum_arandela_tartaruga", "largura_mm"), Altura_corpo: m("lum_arandela_tartaruga", "altura_mm"), Profundidade: m("lum_arandela_tartaruga", "profundidade_mm"), Instalacao: "parede", IP: n("lum_arandela_tartaruga", "IP"), Bocal: n("lum_arandela_tartaruga", "bocal") });
_.Potencia_W = 6; _.Fluxo_lm = 0;
_.Pendente = "fluxo (lm) da lâmpada LED 6 W: conferir na ficha do fabricante; temperatura de cor (K)";
_.Fonte += " | lâmpada: LED 6 W da composição SINAPI 97607, insumo 38193 (decisão RA 18/12/2026)";
return t("led6", "Arandela tartaruga E27 + LED 6 W", _, _.Fonte);
})(), (function () {
var _ = "lum_arandela_tartaruga_aluminio", $ = H(_, { Largura: m(_, "largura_mm"), Altura_corpo: m(_, "altura_mm"), Profundidade: m(_, "profundidade_mm"), Instalacao: "parede", IP: n(_, "IP"), Bocal: n(_, "bocal"), Cor_corpo: "branco" });
$.Potencia_W = 6; $.Fluxo_lm = 0;
$.Pendente = "fluxo (lm) da lâmpada LED 6 W: conferir na ficha do fabricante; temperatura de cor (K)";
$.Fonte += " | lâmpada: LED 6 W da composição SINAPI 97607, insumo 38193";
return t("al6", "Arandela tartaruga de alumínio branca + LED 6 W (Taschibra 12847)", $, $.Fonte);
})()],
gerar: function (_, $) { d.tartaruga(_, { W: f($.Largura, 0.2), H: f($.Altura_corpo, 0.12), P: f($.Profundidade, 0.09), A: f($.Altura_montagem, 2.0), branca: g($.Cor_corpo) === "branco" }); }
});
L({
id: "ele-lum-bocal", nome: "Bocal E27 com lâmpada bulbo 9 W", ids: ["lum_bocal_e27_bulbo_9w", "lum_plafonier_e27"],
descricao: "Ponto de luz simples de obra: plafonier de plástico branco (base Ø 135 mm com os dois furos de fixação) e lâmpada bulbo A60 leitosa 9 W. A Altura de montagem é a do teto; a lâmpada desce a partir dela (altura total da lâmpada 108 mm). Conector `el` na rosácea.",
op: { modelo: "bocal_e27", tipoLuz: "pendente", instalacao: "sobrepor", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro ou da laje", lado: 0.06,
extra: [u("Diametro_bulbo", "comprimento", 0.06, "Dimensões", "Diâmetro do bulbo — catálogo L1"), u("Altura_total", "comprimento", 0.108, "Dimensões", "Altura total da lâmpada (rosca + vidro) — catálogo L1"),
u("Diametro_rosca", "comprimento", 0.027, "Dimensões", "Diâmetro da rosca E27 — catálogo L1 (sem-fonte-conferir)"),
u("Diametro_base", "comprimento", 0.135, "Dimensões", "Diâmetro da base do plafonier — Taschibra Economic E27 10681, página do produto"), u("Altura_bocal", "comprimento", 0.045, "Dimensões", "Altura do plafonier — mesma página"), u("Bocal", "texto", "E27", "Elétrica", "Soquete — catálogo L1")] },
tipos: [I("e27", "Bocal E27 + bulbo 9 W (806 lm)", "lum_bocal_e27_bulbo_9w", { Diametro_bulbo: m("lum_bocal_e27_bulbo_9w", "diametro_bulbo_mm"), Altura_total: m("lum_bocal_e27_bulbo_9w", "altura_total_mm"), Diametro_rosca: m("lum_bocal_e27_bulbo_9w", "diametro_rosca_mm"), Diametro_base: m("lum_plafonier_e27", "diametro_mm"), Altura_bocal: m("lum_plafonier_e27", "altura_mm"), Instalacao: "sobrepor" })],
gerar: function (_, $) { d.bocal(_, { A: f($.Altura_montagem, 2.6), dBulbo: f($.Diametro_bulbo, 0.06), Htot: f($.Altura_total, 0.108), D: f($.Diametro_base, 0.135), H: f($.Altura_bocal, 0.045) }); }
});
L({
id: "ele-lum-spot-trilho", nome: "Spot de trilho com trilho eletrificado", ids: ["lum_spot_trilho", "lum_kit_trilho_3spots"],
descricao: "Trilho eletrificado de alumínio (1 m do catálogo L1) com a fenda dos condutores, tampas de ponta e a alimentação (canopla) na ponta de x = −Comprimento/2, e 1 a 6 spots LED (adaptador, haste, pivô e cabeça que inclina). O kit da ficha (Taschibra 18457) vem com 3 spots de 6 W. A Altura de montagem é a do teto. Conector `el` na alimentação do trilho. Cada spot do catálogo L1 tem 10 W e 800 lm.",
op: { modelo: "spot_trilho", tipoLuz: "spot", angulo: 36, instalacao: "trilho", altura: 2.60, alturaDesc: "Do piso à face de baixo do forro ou da laje (onde o trilho é fixado)", lado: 0.07,
multi: { qtd: "Spots", padrao: 1, desc: "Quantidade de spots no trilho (1 a 6)", fluxoUn: "Fluxo_spot_lm", potUn: "Potencia_spot_W" },
extra: [u("Comprimento_trilho", "comprimento", 1.0, "Dimensões", "Comprimento do trilho — catálogo L1"), u("Diametro", "comprimento", 0.07, "Dimensões", "Diâmetro do spot — catálogo L1"),
u("Altura_spot", "comprimento", 0.13, "Dimensões", "Altura do spot (adaptador + cabeça) — catálogo L1"),
u("Comprimento_corpo", "comprimento", 0, "Dimensões", "Comprimento do corpo do spot — ficha do produto; 0 = sai da Altura do spot"),
u("Inclinacao", "angulo", 30, "Restrições", "Inclinação do facho a partir da vertical (graus). No render a luz sai para baixo: a direção do facho não é lida (pendência)", "instancia")] },
conector: A("el", "Alimentação do trilho (canopla na ponta)", 25, "-Comprimento_trilho/2+0.03", "Altura_montagem", "0", B, "trilho: o ponto de luz é a caixa octogonal no teto, sobre a alimentação (ponta do trilho)"),
tipos: [I("tr10", "Spot de trilho LED 10 W + trilho de 1 m", "lum_spot_trilho", { Comprimento_trilho: m("lum_spot_trilho", "comprimento_trilho_mm"), Diametro: m("lum_spot_trilho", "diametro_mm"), Altura_spot: m("lum_spot_trilho", "altura_mm"), Instalacao: "trilho", Lado: 0.07 }, { multi: { fluxoUn: "Fluxo_spot_lm", potUn: "Potencia_spot_W" } }),
I("kit3", "Kit trilho de 0,975 m com 3 spots de 6 W (Taschibra 18457)", "lum_kit_trilho_3spots", { Comprimento_trilho: m("lum_kit_trilho_3spots", "comprimento_trilho_mm"), Diametro: m("lum_kit_trilho_3spots", "diametro_mm"), Altura_spot: m("lum_kit_trilho_3spots", "altura_mm"), Comprimento_corpo: m("lum_kit_trilho_3spots", "altura_mm"), Instalacao: "trilho", Lado: 0.059, Spots: 3, Inclinacao: 60 }, { multi: { fluxoUn: "Fluxo_spot_lm", potUn: "Potencia_spot_W" } })],
gerar: function (_, $) { d.spotTrilho(_, { L: f($.Comprimento_trilho, 1), D: f($.Diametro, 0.07), Hh: f($.Altura_spot, 0.13), corpo: f($.Comprimento_corpo, 0), lateral: f($.Comprimento_corpo, 0) > 0, A: f($.Altura_montagem, 2.6), incl: f($.Inclinacao, 30), n: f($.Spots, 1) }); }
});
function T(_) {
var $ = [
u("Largura", "comprimento", _.W, "Dimensões", "Largura — catálogo L1"), u("Altura", "comprimento", _.H, "Dimensões", "Altura — catálogo L1"), u("Profundidade", "comprimento", _.D, "Dimensões", "Profundidade — catálogo L1"),
u("Potencia_W", "numero", 0, "Elétrica", "Potência típica (W) do catálogo L1 — a placa do aparelho comprado manda"),
u("Tensao_V", "numero", 127, "Elétrica", "Tensão (V) do catálogo L1"),
u("Tipo_ponto", "texto", "", "Elétrica", "Ponto que o aparelho pede (TUE, TUG dedicada, ligação direta) — catálogo L1"),
u("Altura_ponto_m", "comprimento", 0.3, "Elétrica", "Altura do ponto elétrico (m do piso) do catálogo L1; o ponto lançado segue a tabela dos aparelhos (dados-fonte/eletrica/aparelhos.json)")
];
if (_.acab) $.push(u("Acabamento", "texto", _.acab, "Materiais", "inox, branco ou preto (cor do corpo)", "instancia"));
if (_.apoio) $.push(u(_.apoio.nome, "comprimento", _.apoio.padrao, "Restrições", _.apoio.desc, "instancia"));
return $.concat(_.extra || [], w());
}
function U(_, $) {
var aa = r(_), ba = k(_);
aa.Potencia_W = n(_, "potencia_W") || 0; aa.Tensao_V = f(n(_, "tensao_V"), 127); aa.Tipo_ponto = n(_, "tipo_ponto") || "";
aa.Altura_ponto_m = f(n(_, "altura_ponto_m"), 0.3);
Object.keys($ || {}).forEach(function (ca) { aa[ca] = $[ca]; });
void ba;
return aa;
}
function V(_, $, aa, ba) { return t(_, $, U(aa, ba), q(aa)); }
function W(_) {
return z({ id: _.id, nome: _.nome, categoria: _.categoria || "mobiliario", disciplina: "mobiliario", aparte: true, descricao: _.descricao, parametros: T(_.op), tipos: _.tipos, gerar: _.gerar, conectores: [_.conector], ids: _.ids });
}
function X(_) { return { Largura: m(_, "largura_mm"), Altura: m(_, "altura_mm"), Profundidade: m(_, "profundidade_mm") }; }
W({
id: "ele-eq-microondas", nome: "Micro-ondas de bancada", ids: ["eq_microondas_20l", "eq_microondas_30l"],
descricao: "Micro-ondas de bancada 20 ou 30 L: corpo arredondado, porta de vidro escuro com a alça vertical, painel com visor, teclas e seletor, grade lateral e pés. Origem: no apoio (Altura_apoio = o tampo da bancada), no meio da largura, com o FUNDO em Z = 0 e a frente em +Z. Conector `el` onde o cabo sai, atrás, embaixo, do lado direito.",
op: { W: 0.44, H: 0.26, D: 0.34, acab: "inox", apoio: { nome: "Altura_apoio", padrao: 0.90, desc: "Do piso ao tampo da bancada onde o aparelho apoia (usual 0,90 m)" }, extra: [u("Capacidade_L", "inteiro", 20, "Dimensões", "Capacidade (litros) — nome do catálogo L1")] },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 25, "Largura/2-0.06", "Altura_apoio+0.05", "0", C),
tipos: [V("l20", "Micro-ondas 20 L (1.200 W)", "eq_microondas_20l", j(X("eq_microondas_20l"), { Capacidade_L: 20 })), V("l30", "Micro-ondas 30 L (1.500 W)", "eq_microondas_30l", j(X("eq_microondas_30l"), { Capacidade_L: 30 }))],
gerar: function (_, $) { d.microondas(_, { W: f($.Largura, 0.44), H: f($.Altura, 0.26), D: f($.Profundidade, 0.34), y0: f($.Altura_apoio, 0.9), acab: g($.Acabamento) }); }
});
W({
id: "ele-eq-forno-embutir", nome: "Forno elétrico de embutir 50 L", ids: ["eq_forno_embutir_50l"],
descricao: "Forno elétrico de embutir de 50 L (nicho 560 × 590 mm): testa de inox, faixa de comando com 4 manoplas e visor, porta com vidro escuro e alça-barra, ventilação sob a faixa e a carcaça que entra no nicho. Origem: na base do aparelho (Altura_apoio), no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás.",
op: { W: 0.595, H: 0.595, D: 0.55, apoio: { nome: "Altura_apoio", padrao: 0.90, desc: "Do piso à base do forro (usual 0,60-0,90 m na torre)" },
extra: [u("Nicho_largura", "comprimento", 0.56, "Dimensões", "Largura do nicho — catálogo L1"), u("Nicho_altura", "comprimento", 0.59, "Dimensões", "Altura do nicho — catálogo L1")] },
conector: A("el", "Cabo de força (atrás)", 25, "Largura/2-0.1", "Altura_apoio+0.12", "0", C),
tipos: [V("l50", "Forno de embutir 50 L (4.500 W, 220 V)", "eq_forno_embutir_50l", j(X("eq_forno_embutir_50l"), { Nicho_largura: m("eq_forno_embutir_50l", "nicho_largura_mm"), Nicho_altura: m("eq_forno_embutir_50l", "nicho_altura_mm") }))],
gerar: function (_, $) { d.forno(_, { W: f($.Largura, 0.595), H: f($.Altura, 0.595), D: f($.Profundidade, 0.55), y0: f($.Altura_apoio, 0.9), Wn: f($.Nicho_largura, 0.56) }); }
});
W({
id: "ele-eq-cooktop-inducao", nome: "Cooktop de indução 4 bocas (de embutir)", ids: ["eq_cooktop_inducao_4b"],
descricao: "Cooktop de indução de 4 bocas para embutir no tampo: vidro preto de 6 mm sobre o tampo, quatro zonas de anéis impressos, filete de inox na frente, faixa de comando por toque e o corpo abaixo do tampo. Origem: no tampo (Altura_tampo), no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás embaixo. Sem a bancada (o cooktop da bancada de cozinha é o ra-coz-inferior).",
op: { W: 0.59, H: 0.055, D: 0.52, apoio: { nome: "Altura_tampo", padrao: 0.90, desc: "Do piso ao tampo onde o cooktop é embutido (usual 0,90 m)" } },
conector: A("el", "Cabo de força (atrás, embaixo)", 25, "Largura/2-0.08", "Altura_tampo-0.03", "0", C),
tipos: [V("i4", "Cooktop de indução 4 bocas (7.000 W, 220 V)", "eq_cooktop_inducao_4b", X("eq_cooktop_inducao_4b"))],
gerar: function (_, $) { d.cooktop(_, { W: f($.Largura, 0.59), H: f($.Altura, 0.055), D: f($.Profundidade, 0.52), yt: f($.Altura_tampo, 0.9) }); }
});
function Y(_, $, aa, ba, ca) {
var da = j(X(aa), { Forma: ba, Largura_cm: ca });
var ea = U(aa, da);
if (ba === "depurador") { ea.Altura = 0.15; ea.Cotas_a_conferir += "; altura do depurador: sem-fonte-conferir (o catálogo L1 dá 600 mm para a coifa de parede; o depurador slim usual tem ≈ 150 mm)"; }
ea.Altura_ponto_m = 2.1;
return t(_, $, ea, q(aa));
}
W({
id: "ele-eq-coifa", nome: "Coifa de parede e depurador", ids: ["eq_coifa_60", "eq_coifa_90"],
descricao: "Coifa de PAREDE (capelo em trapézio de inox com chaminé, filtro metálico, lâmpadas e botões) ou DEPURADOR slim (corpo baixo, painel retrátil, filtro e saída de ar de 150 mm), 60 ou 90 cm. Origem: na face da parede, no meio da largura, FUNDO em Z = 0; Altura_instalacao = a borda de baixo (usual 0,65-0,75 m acima do cooktop). Conector `el` atrás da chaminé/do corpo.",
op: { W: 0.6, H: 0.6, D: 0.5, apoio: { nome: "Altura_instalacao", padrao: 1.60, desc: "Do piso à borda de baixo da coifa (cooktop a 0,90 m + 0,65-0,75 m)" },
extra: [u("Forma", "texto", "parede", "Dimensões", "parede (capelo + chaminé) ou depurador (slim)"), u("Largura_cm", "inteiro", 60, "Dimensões", "Largura nominal em cm (60 ou 90) — o nome do catálogo L1")] },
conector: A("el", "Cabo de força (atrás, no alto)", 25, "0", "Altura_instalacao+Altura-0.1", "0", C),
tipos: [Y("par60", "Coifa de parede 60 cm (200 W)", "eq_coifa_60", "parede", 60), Y("par90", "Coifa de parede 90 cm (250 W)", "eq_coifa_90", "parede", 90),
Y("dep60", "Depurador 60 cm (200 W)", "eq_coifa_60", "depurador", 60), Y("dep90", "Depurador 90 cm (250 W)", "eq_coifa_90", "depurador", 90)],
gerar: function (_, $) { d.coifa(_, { forma: g($.Forma), W: f($.Largura, 0.6), H: f($.Altura, 0.6), D: f($.Profundidade, 0.5), yb: f($.Altura_instalacao, 1.6) }); }
});
W({
id: "ele-eq-lava-loucas", nome: "Lava-louças (8 e 14 serviços)", ids: ["eq_lava_loucas_8", "eq_lava_loucas_14"],
descricao: "Lava-louças de 8 serviços (compacta, para bancada: informe a Altura_apoio) ou 14 serviços (no piso): corpo, faixa de comando com visor e teclas, porta com alça-barra, junta, rodapé recuado (14) ou pés (8). Origem: no apoio, no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás.",
op: { W: 0.6, H: 0.85, D: 0.6, acab: "inox", apoio: { nome: "Altura_apoio", padrao: 0, desc: "Do piso ao apoio (0 = no piso; a de 8 serviços sobre a bancada: 0,90 m)" } },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 25, "Largura/2-0.08", "Altura_apoio+0.1", "0", C),
tipos: [V("s8", "Lava-louças 8 serviços (1.500 W)", "eq_lava_loucas_8", X("eq_lava_loucas_8")), V("s14", "Lava-louças 14 serviços (1.500 W)", "eq_lava_loucas_14", X("eq_lava_loucas_14"))],
gerar: function (_, $) { d.lavaLoucas(_, { W: f($.Largura, 0.6), H: f($.Altura, 0.85), D: f($.Profundidade, 0.6), y0: f($.Altura_apoio, 0), acab: g($.Acabamento) }); }
});
W({
id: "ele-eq-secadora", nome: "Secadora de roupas", ids: ["eq_secadora"],
descricao: "Secadora de roupas de carga frontal 600 × 850 × 650 mm: corpo branco, faixa de comando (visor, seletor, teclas), escotilha redonda com anel de cromo e vidro, ventilação do pé e pés. Origem: no piso, no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás.",
op: { W: 0.6, H: 0.85, D: 0.65, apoio: { nome: "Altura_apoio", padrao: 0, desc: "Do piso ao apoio (0 = no piso)" } },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 25, "Largura/2-0.1", "Altura_apoio+0.12", "0", C),
tipos: [V("s35", "Secadora (3.500 W, 220 V)", "eq_secadora", X("eq_secadora"))],
gerar: function (_, $) { d.secadora(_, { W: f($.Largura, 0.6), H: f($.Altura, 0.85), D: f($.Profundidade, 0.65), y0: f($.Altura_apoio, 0), lavaseca: false }); }
});
W({
id: "ele-eq-lava-seca", nome: "Lava e seca", ids: ["eq_lava_e_seca"],
descricao: "Lava e seca de carga frontal 600 × 850 × 650 mm: como a secadora, com a escotilha maior e a gaveta de sabão na faixa de comando. Origem: no piso, no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás. A mangueira de entrada e o esgoto são do hidrossanitário.",
op: { W: 0.6, H: 0.85, D: 0.65, apoio: { nome: "Altura_apoio", padrao: 0, desc: "Do piso ao apoio (0 = no piso)" } },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 25, "Largura/2-0.1", "Altura_apoio+0.12", "0", C),
tipos: [V("ls25", "Lava e seca (2.500 W, 220 V)", "eq_lava_e_seca", X("eq_lava_e_seca"))],
gerar: function (_, $) { d.secadora(_, { W: f($.Largura, 0.6), H: f($.Altura, 0.85), D: f($.Profundidade, 0.65), y0: f($.Altura_apoio, 0), lavaseca: true }); }
});
W({
id: "ele-eq-freezer", nome: "Freezer (horizontal e vertical)", ids: ["eq_freezer_horizontal"],
descricao: "Freezer HORIZONTAL (caixa com tampa articulada, alça na frente, dobradiças atrás, seletor de temperatura e LED) ou VERTICAL (porta única com alça vertical, seletor no topo e grade inferior), com pés. O catálogo L1 só tem o horizontal; o vertical é desenho usual (sem-fonte-conferir). Origem: no piso, no meio da largura, FUNDO em Z = 0, frente em +Z. Conector `el` onde o cabo sai, atrás.",
op: { W: 1.0, H: 0.85, D: 0.65, apoio: { nome: "Altura_apoio", padrao: 0, desc: "Do piso ao apoio (0 = no piso)" }, extra: [u("Vertical", "simnao", false, "Dimensões", "Freezer vertical (porta única) em vez do horizontal (tampa)")] },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 25, "Largura/2-0.1", "Altura_apoio+0.1", "0", C),
tipos: [V("horiz", "Freezer horizontal (400 W)", "eq_freezer_horizontal", j(X("eq_freezer_horizontal"), { Vertical: false })),
(function () {
var _ = U("eq_freezer_horizontal", { Largura: 0.6, Altura: 1.7, Profundidade: 0.7, Vertical: true });
_.Cotas_a_conferir += "; freezer vertical: o catálogo L1 só tem o horizontal — as cotas 600 × 1.700 × 700 mm são usuais, sem-fonte-conferir; a potência 400 W foi reaproveitada do horizontal";
return t("vert", "Freezer vertical (porta única)", _, q("eq_freezer_horizontal"));
})()],
gerar: function (_, $) { d.freezer(_, { W: f($.Largura, 1), H: f($.Altura, 0.85), D: f($.Profundidade, 0.65), y0: f($.Altura_apoio, 0), vertical: i($, "Vertical") }); }
});
W({
id: "ele-eq-torneira-eletrica", nome: "Torneira elétrica de parede", ids: ["eq_torneira_eletrica"],
descricao: "Torneira elétrica de parede: flange, corpo do aquecedor, seletor de temperatura, LED de funcionamento e bico de cromo com arejador. Origem: na face da parede, no meio, frente em +Z; Altura de montagem = o centro do corpo. Conector `el` atrás da flange. A alimentação de água é do hidrossanitário.",
op: { W: 0.11, H: 0.25, D: 0.2, apoio: { nome: "Altura_montagem", padrao: 1.10, desc: "Do piso ao centro do corpo da torneira (usual: 1,00-1,20 m sobre a pia)" } },
conector: A("el", "Cabo de força (atrás da flange)", 25, "0", "Altura_montagem", "0", C),
tipos: [V("e55", "Torneira elétrica (5.500 W, 220 V)", "eq_torneira_eletrica", X("eq_torneira_eletrica"))],
gerar: function (_, $) { d.torneiraEletrica(_, { W: f($.Largura, 0.11), H: f($.Altura, 0.25), P: f($.Profundidade, 0.2), A: f($.Altura_montagem, 1.1) }); }
});
W({
id: "ele-eq-tv", nome: "TV de parede 50\"", ids: ["eq_tv_50"],
descricao: "TV de 50\" na parede com suporte: corpo fino com a costela atrás, moldura fina e tela de vidro, LED na base. Origem: na face da parede, no meio da largura, frente em +Z; Altura de montagem = o centro da tela. Conector `el` atrás, no canto direito, embaixo. O ponto de rede/antena é do projeto de dados.",
op: { W: 1.12, H: 0.65, D: 0.06, apoio: { nome: "Altura_montagem", padrao: 1.30, desc: "Do piso ao centro da tela (usual 1,10-1,40 m)" } },
conector: A("el", "Cabo de força (atrás, embaixo à direita)", 20, "Largura/2-0.12", "Altura_montagem-Altura/2+0.06", "0", C),
tipos: [V("t50", "TV 50\" com suporte (150 W)", "eq_tv_50", X("eq_tv_50"))],
gerar: function (_, $) { d.tv(_, { W: f($.Largura, 1.12), H: f($.Altura, 0.65), D: f($.Profundidade, 0.06), A: f($.Altura_montagem, 1.3) }); }
});
W({
id: "ele-eq-motor-portao", nome: "Motor de portão deslizante", ids: ["eq_motor_portao"],
descricao: "Motor de portão deslizante de 1/2 CV: chapa de base com chumbadores, carcaça com tampa, cremalheira que atravessa o motor, fechadura de destravamento e LED. Origem: no piso (Altura_apoio = o topo da base de concreto), no meio da largura, FUNDO em Z = 0 (contra o muro). Conector `el` onde o cabo sai, atrás. O trilho/portão é da esquadria.",
op: { W: 0.25, H: 0.27, D: 0.18, apoio: { nome: "Altura_apoio", padrao: 0, desc: "Do piso ao topo da base onde o motor é chumbado (0 = no piso)" } },
conector: A("el", "Cabo de força (atrás, embaixo)", 25, "Largura/2-0.05", "Altura_apoio+0.04", "0", C),
tipos: [V("m05", "Motor de portão 1/2 CV (370 W)", "eq_motor_portao", X("eq_motor_portao"))],
gerar: function (_, $) { d.motorPortao(_, { W: f($.Largura, 0.25), H: f($.Altura, 0.27), D: f($.Profundidade, 0.18), yb: f($.Altura_apoio, 0) }); }
});
if (c && c.registrar) c.registrar();
var Z = {
ids: function () { return x.slice(); },
catalogoDe: function (_) { return h(y[_]).slice(); },
obter: function (_) { return c.obter(_); },
tiposDe: function (_) { var $ = c.obter(_); return $ ? $.tipos : []; }
};
a.EleFamilias2 = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
