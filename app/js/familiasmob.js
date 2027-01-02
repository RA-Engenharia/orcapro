/*RA:341b5b542a8ba652819faf0f1e709926:bac8a3737a6d57a647d068c7edbff7d4*/
(function (a) {
"use strict";
function b(Z, _) {
if (a[Z]) return a[Z];
if (typeof require === "function") { try { return require("./" + _); } catch ($) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = b("CamasMoveis", "camasmoveis.js"), e = b("BanquetasMoveis", "banquetasmoveis.js");
var f = b("EstofadoMoveis", "estofadomoveis.js");
var g = b("PartesMoveis", "partesmoveis.js");
function h(Z, _) { return typeof Z === "number" && isFinite(Z) ? Z : _; }
function i(Z, _, $) { return Z < _ ? _ : (Z > $ ? $ : Z); }
var j = {
NOZ: "madeira nogueira", CLARA: "madeira clara", ESC: "madeira escura", DECK: "madeira deck", FREIJO: "madeira freijo",
LACA: "laca branca", GRAFITE: "laca grafite", PRETO: "metal preto", INOX: "inox", CROMO: "metal cromado", LATAO: "latão",
MARMORE: "marmore branco", QUARTZO: "quartzo branco", GRANITO: "granito preto", VIDRO: "vidro", ESPELHO: "espelho", FUME: "vidro fume",
LOUCA: "louça branca", TELA: "tela preta", COURO: "couro caramelo", COLCHAO: "colchao", ROUPA: "roupa de cama", MANTA: "manta cinza",
CONCRETO: "cimento queimado", TIJOLO: "tijolo refratario", PEDRA: "pedra cinza", ACRILICO: "acrilico branco", BORRACHA: "borracha preta",
PALHA: "palha natural", LINHO: "linho natural", TERRA: "terra", CERAMICA: "ceramica terracota"
};
var k = ["tecido cinza", "tecido bege", "tecido grafite", "tecido verde", "tecido terracota", "tecido azul", "linho natural", "couro caramelo"];
var l = [], m = {}, n = {};
function o(Z, _, $, aa, ba, ca) {
var da = { nome: Z, tipoDado: _, escopo: ca || "tipo", valor: $, grupo: aa || "Dimensões" };
if (ba) da.descricao = ba;
return da;
}
function p(Z, _, $, aa) { var ba = { id: Z, nome: _, valores: $ || {} }; if (aa) ba.fonte = aa; return ba; }
var q = "Medida usual de mercado — conferir o modelo comprado.";
var r = " Origem: no piso, no meio da largura, com o FUNDO em Z = 0 (encostar na parede) e a frente em +Z.";
var s = " Origem: no piso, no centro da peça.";
var t = " Mobiliário não tem composição SINAPI: orçar à parte (quantitativo em unidade).";
function u(Z, _) { return String(Z == null || Z === "" ? _ : Z).toLowerCase(); }
var v = {
"sofa-2l-oppa-nairobi-cinza-escuro": ["Oppa Design", "https://www.oppa.com.br/collections/sofa-2-lugares/products/sofa-2-lugares-nairobi-cinza-escuro", "2026-10-20", 180, 90, 83, {"altura_assento":44,"altura_braco":55,"vao_pes":15}],
"sofa-3l-oppa-berlin-azul-210": ["Oppa Design", "https://www.oppa.com.br/collections/sofa-3-lugares/products/sofa-3-lugares-berlin-azul", "2026-10-20", 210, 90, 83, {"altura_assento":44,"altura_braco":56,"vao_pes":18}],
"sofa-3l-tokstok-teo-deserto": ["Tok&Stok", "https://www.tokstok.com.br/sofa-3-lugares-mix-aveia-teo/p", "2026-10-20", 179, 74, 70, {"altura_assento":41,"altura_braco":59}],
"sofa-3l-oppa-chanfre-bege-210": ["Oppa Design", "https://www.oppa.com.br/collections/sofa-3-lugares/products/sofa-3-lugares-chanfre-bege", "2026-10-20", 210, 89, 68, {"altura_assento":45,"altura_braco":62,"vao_pes":15}],
"sofa-2l-oppa-arpoador-bege": ["Oppa Design", "https://www.oppa.com.br/collections/sofa-2-lugares/products/sofa-2-lugares-arpoador-bege", "2026-10-20", 110, 64, 73, {"altura_assento":43,"altura_braco":60}],
"sofa-canto-tokstok-tablet-chaise-esq": ["Tok&Stok", "https://www.tokstok.com.br/sofa-3-lugares-c-chaise-esquerda-limao-siciliano-cinza-tablet/p", "2026-10-20", 212, 161, 69, {"altura_assento":41}],
"sofa-canto-mobly-living-200-chaise": ["Mobly", "https://www.mobly.com.br/sofa-3-lugares-esquerdo-living-com-chaise-esquerdo-pe-palito-linho-cotton-azul-marinho-413488.html", "2026-10-20", 200, 160, 76, {"altura_assento":43}],
"sofa-canto-montreal-gavea-238": ["Montreal", "https://www.madeiramadeira.com.br/sofa-de-canto-6-lugares-com-chaise-2-38m-industrial-suede-gavea-azul-776583.html", "2026-10-20", 238, 150, 85, {"altura_assento":43,"vao_pes":6}],
"sofa-canto-imperio-bia-348": ["Império Estofados", "https://www.madeiramadeira.com.br/sofa-de-canto-6-lugares-com-chaise-bia-imperio-estofados-196317.html", "2026-10-20", 348, 206, 92, {"altura_assento":46,"vao_pes":6}],
"poltrona-tokstok-win-camelo": ["Tok&Stok", "https://www.tokstok.com.br/poltrona-nozes-camelo-win/p", "2026-10-20", 69.5, 83.5, 73, {"altura_assento":42,"altura_braco":52}],
"poltrona-oppa-moon-cappuccino": ["Oppa Design", "https://www.oppa.com.br/collections/poltrona/products/poltrona-giratoria-moon-cappuccino", "2026-10-20", 61, 63, 85, {"altura_assento":47}],
"poltrona-tokstok-old-chap-couro": ["Tok&Stok", "https://www.tokstok.com.br/chap-poltrona-couro-nozes-old/p", "2026-10-20", 102, 82, 81, {"altura_assento":46,"altura_braco":57.5}],
"poltrona-tokstok-leo-tauari": ["Tok&Stok", "https://www.tokstok.com.br/poltrona-tauari-leo/p", "2026-10-20", 56, 67, 68, {"altura_assento":38.5}],
"mesa-centro-tokstok-allure-110x70": ["Tok&Stok", "https://www.tokstok.com.br/mesa-centro-1-10-m-x-70-cm-freijo-freijo-allure/p", "2026-10-20", 110, 70, 35, {"espessura_tampo":2.5}],
"mesa-centro-tokstok-inglass-110x55": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-centro-1-10-m-x-55-cm-incolor-cromado-inglass/p", "2026-10-20", 110, 55, 35, {"espessura_tampo":1.2}],
"mesa-centro-tokstok-sequence-120x55": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-centro-c-prateleira-1-20-m-x-55-cm-nozes-incolor-sequence/p", "2026-10-20", 120, 55, 40, {"espessura_tampo":0.3}],
"mesa-centro-tokstok-jahari-redonda-80": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-centro-redonda-80-cm-preto-nozes-rustico-jahari/p", "2026-10-20", 80.2, 80.2, 35, {}],
"mesa-centro-tokstok-pillen-baixa-redonda-90": ["Tok&Stok", "https://www.tokstok.com.br/de-centro-baixa-redonda-90-cm-pillen-freijo-mesa/p", "2026-10-20", 90, 90, 25, {}],
"rack-oppa-kepler-gavetas-185": ["Oppa Design", "https://www.oppa.com.br/collections/rack-para-sala/products/rack-para-sala-com-gavetas-kepler-preto", "2026-10-20", 185, 40, 50, {"vao_pes":20}],
"rack-tokstok-mid-century-120": ["Tok&Stok", "https://www.tokstok.com.br/1-20-m-x-36-cm-mid-century-i-preto-nozes-rack/p", "2026-10-20", 120, 36, 65.5, {}],
"rack-tokstok-thrud-suspenso-200": ["Tok&Stok", "https://www.tokstok.com.br/suspenso-2-gavetas-2-m-x-38-cm-thrud-oak-tammi-rack/p", "2026-10-20", 200, 38, 25, {}],
"rack-mobly-salah-painel-135": ["Mobly", "https://www.mobly.com.br/rack-com-painel-para-tv-ate-42-polegadas-salah-preto-135-cm-704073.html", "2026-10-20", 135, 34.3, 122, {}],
"rack-cabecasa-cronos-painel-75": ["CabeCasa MadeiraMadeira", "https://www.madeiramadeira.com.br/rack-com-painel-para-tv-ate-75-polegadas-ripado-led-marrom-204x181cm-cronos-cabecasa-madeiraoriginal-865556.html", "2026-10-20", 181, 38, 204, {}],
"aparador-tokstok-noah-110": ["Tok&Stok", "https://www.tokstok.com.br/aparador-1-10-m-x-38-cm-nozes-nozes-noah/p", "2026-10-20", 110, 38, 76.5, {}],
"aparador-tokstok-niara-160": ["Tok&Stok", "https://www.tokstok.com.br/1-60-m-x-40-cm-niara-nozes-rustico-preto-aparador/p", "2026-10-20", 160, 40, 76, {}],
"aparador-tokstok-mascavo-150": ["Tok&Stok", "https://www.tokstok.com.br/aparador-c-1-porta-basculante-1-50-m-x-37-cm-nozes-incolor-mascavo/p", "2026-10-20", 150, 37, 75, {}],
"aparador-tokstok-armazem-2g-121": ["Tok&Stok", "https://www.tokstok.com.br/aparador-c-2-gavetas-1-21-m-x-37-cm-nozes-armazem/p", "2026-10-20", 121.7, 37, 76.5, {}],
"aparador-oppa-tulum-136": ["Oppa Design", "https://www.oppa.com.br/collections/aparador-de-sala/products/aparador-136x41-cm-tulum", "2026-10-20", 136, 41, 85, {}],
"tapete-mobly-sisal-redondo-200-camelo": ["Sisal / Mobly", "https://www.mobly.com.br/tapete-natural-redondo-sisal-200x200cm-camelo-727516.html", "2026-10-20", 200, 200, 0.5, {}],
"tapete-saturs-felpudo-redondo-200-vermelho": ["Tapetes Saturs", "https://www.madeiramadeira.com.br/tapete-sala-felpudo-peludo-vermelho-redondo-200-cm-992059262.html", "2026-10-20", 200, 200, 1, {"altura_fios":3.5}],
"tapete-magia-redondo-200-geometrico": ["Tapete Magia", "https://www.madeiramadeira.com.br/tapete-sala-redondo-200-cm-geometrico-celeste-preto-e-branco-680017260.html", "2026-10-20", 200, 200, 0.6, {}],
"tapete-tellaio-caspio03-240x300": ["Tellaio", "https://www.madeiramadeira.com.br/tapete-sala-tellaio-caspio-03-2-40x3-00-420471877.html?origem=pla-420471877", "2026-10-20", 240, 300, 1, {}],
"tapete-lancer-sisal-150x200-s561": ["Lancer", "https://www.madeiramadeira.com.br/tapete-sisal-sala-1-50-x-2-00-antiderrapante-preto-s-561-4457368.html", "2026-10-20", 150, 200, , {}],
"mesa-jantar-4-tokstok-niara-redonda-110": ["Tok&Stok", "https://www.tokstok.com.br/mesa-redonda-1-10-m-preto-nozes-rustico-niara/p", "2026-10-20", 110, 110, 76, {}],
"mesa-jantar-6-tokstok-mak-redonda-135": ["Tok&Stok", "https://www.tokstok.com.br/mesa-redonda-1-35-m-branco-branco-brilhante-mak/p", "2026-10-20", 135, 135, 77.5, {"espessura_tampo":2.5}],
"mesa-jantar-6-tokstok-trevo-oval-165x90": ["Tok&Stok", "https://www.tokstok.com.br/mesa-oval-1-65-m-x-90-cm-nozes-trevo/p", "2026-10-20", 165.5, 90, 76.5, {"espessura_tampo":1.6}],
"mesa-jantar-6-tokstok-quest-160x90": ["Tok&Stok", "https://www.tokstok.com.br/mesa-1-60-m-x-90-cm-nozes-branco-quest/p", "2026-10-20", 160.3, 90, 77.5, {}],
"mesa-jantar-8-tokstok-organic-240x120": ["Tok&Stok", "https://www.tokstok.com.br/2-40-m-x-1-08-m-organic-freijo-freijo-mesa/p", "2026-10-20", 240, 120, 75, {"espessura_tampo":2.5}],
"banqueta-bancada-tokstok-prosa": ["Tok&Stok", "https://www.tokstok.com.br/banco-alto-nozes-natural-prosa/p", "2026-10-20", 41, 50.5, 98, {"altura_assento":75}],
"banqueta-bancada-tokstok-skand": ["Tok&Stok", "https://www.tokstok.com.br/banco-alto-cajueiro-japones-skand/p", "2026-10-20", 39, 47, 100, {"altura_assento":73}],
"banqueta-bancada-tokstok-bent": ["Tok&Stok", "https://www.tokstok.com.br/banco-alto-ebanizado-cromado-bent/p", "2026-10-20", 41, 41, 81, {"altura_assento":67}],
"banqueta-bancada-tokstok-ares-palhinha": ["Tok&Stok", "https://www.tokstok.com.br/banco-alto-com-palhinha-tauari-natural-ares/p", "2026-10-20", 45.5, 49.5, 96.5, {"altura_assento":73}],
"cama-casal-tokstok-maboo-138": ["Tok&Stok", "https://www.tokstok.com.br/de-casal-1-38-m-maboo-preto-cama/p", "2026-10-20", 145, 198, 89, {}],
"cama-casal-oppa-siena-estofada": ["Oppa Design", "https://www.oppa.com.br/products/cama-de-casal-estofada-siena", "2026-10-20", 162, 206, 120, {}],
"cama-queen-oppa-siena-estofada": ["Oppa Design", "https://www.oppa.com.br/products/cama-de-queen-estofada-siena", "2026-10-20", 186, 216, 120, {}],
"cama-king-abmaza-osaka-flutuante": ["Abmaza", "https://www.madeiramadeira.com.br/cama-box-king-osaka-flutuante-estilo-japonesa-193x203-base-estofada-linho-bege-abmaza-204566822.html?seller=16382", "2026-10-20", 193, 203, 27, {}],
"cama-solteiro-tokstok-vila-88": ["Tok&Stok", "https://www.tokstok.com.br/cama-solteiro-88-cm-amendoa-amendoa-vila/p", "2026-10-20", 98, 197, 80, {}],
"criado-mudo-tokstok-devon-3-gavetas": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-cabeceira-3-gavetas-amendoa-devon/p", "2026-10-20", 44, 43, 62.4, {}],
"criado-mudo-tokstok-mascavo-1-gaveta": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-cabeceira-1-gaveta-nozes-mascavo/p", "2026-10-20", 55, 36.5, 63, {}],
"criado-mudo-tokstok-palhandi-porta-correr": ["Tok&Stok", "https://www.tokstok.com.br/de-cabeceira-1-porta-de-correr-com-palhinha-palhandi-amendoa-natural-mesa/p", "2026-10-20", 54, 37.5, 56, {}],
"criado-mudo-mobly-guara-nichos": ["Mobly", "https://www.mobly.com.br/mesa-de-cabeceira-guara-amendoa-e-preta-764588.html", "2026-10-20", 45, 30, 60, {}],
"criado-mudo-tokstok-lin-1-gaveta": ["Tok&Stok", "https://www.tokstok.com.br/mesa-de-cabeceira-1-gaveta-branco-nozes-lin/p", "2026-10-20", 40, 35, 47, {}],
"guarda-roupa-pronto-tokstok-mascavo-casal-2p-correr": ["Tok&Stok", "https://www.tokstok.com.br/guarda-roupa-2-portas-de-correr-nozes-mascavo/p", "2026-10-20", 200, 60, 220, {}],
"guarda-roupa-pronto-yescasa-logan-4p": ["Yescasa", "https://www.madeiramadeira.com.br/guarda-roupa-4-portas-2-gavetas-logan-yescasa-branco-olmo-italiano-731594.html", "2026-10-20", 160.5, 56, 232.2, {}],
"guarda-roupa-pronto-yescasa-ripado-6p-275": ["Yescasa", "https://www.madeiramadeira.com.br/guarda-roupa-casal-ripado-6-portas-6-gavetas-275cm-yescasa-marrom-cinamomo-859127.html", "2026-10-20", 275, 56, 232, {}],
"guarda-roupa-pronto-tokstok-live-3p-2gav": ["Tok&Stok", "https://www.tokstok.com.br/3-portas-2-gavetas-live-flandres-guarda-roupa/p", "2026-10-20", 107.3, 47.3, 206, {}],
"guarda-roupa-pronto-tokstok-wink-2p-4gav": ["Tok&Stok", "https://www.tokstok.com.br/guarda-roupa-2-portas-4-gavetas-natural-washed-branco-wink/p", "2026-10-20", 94, 45, 200, {}],
"escrivaninha-tokstok-simple-90x45": ["Tok&Stok", "https://www.tokstok.com.br/escrivaninha-90-cm-x-45-cm-preto-preto-simple/p", "2026-10-20", 90, 45.2, 75, {}],
"escrivaninha-tokstok-avril-110x55": ["Tok&Stok", "https://www.tokstok.com.br/escrivaninha-1-10-m-x-55-cm-natural-washed-branco-avril/p", "2026-10-20", 110, 55.5, 74, {"espessura_tampo":1.5}],
"escrivaninha-tokstok-allure-170x72": ["Tok&Stok", "https://www.tokstok.com.br/1-gaveta-1-80-m-x-72-cm-allure-freijo-freijo-mesa/p", "2026-10-20", 170, 72, 75, {"espessura_tampo":2.5}],
"escrivaninha-tokstok-niara-140x60": ["Tok&Stok", "https://www.tokstok.com.br/2-gavetas-1-40-m-x-60-cm-niara-nozes-rustico-preto-escrivaninha/p", "2026-10-20", 140, 60.5, 78, {}],
"escrivaninha-tokstok-esgrima-185x80": ["Tok&Stok", "https://www.tokstok.com.br/1-80-m-x-80-cm-esgrima-konkret-mesa/p", "2026-10-20", 185, 80, 76, {"espessura_tampo":3}]
,
"arauco-guia-closet": ["Arauco — Guia do Marceneiro (cap. 5, closet)", "https://arauco.com/brasil/wp-content/uploads/sites/17/2018/06/miolo_guia_marceneiros-2.pdf", "2026-10-20", 0, 55, 0, { calceiro: 75, maleiro: 45 }]
};
function w(Z) { return Math.round(Z * 10) / 1000; }
function x(Z, _, $, aa, ba, ca) {
var da = v[Z]; if (!da) throw new Error("ficha de mobiliário inexistente: " + Z);
var ea = { L: da[3], P: da[4], A: da[5] }, fa = da[6] || {}, ga = {}, ha = [];
Object.keys(aa || {}).forEach(function (ja) {
var ka = aa[ja], la = 0, ma; if (Array.isArray(ka)) { la = ka[1]; ka = ka[0]; } ma = ea[ka] != null ? ea[ka] : fa[ka];
if (typeof ma !== "number" || !(ma > 0)) throw new Error("a ficha " + Z + " não traz \"" + ka + "\" (parâmetro " + ja + ")");
ga[ja] = w(ma + la);
});
Object.keys(ba || {}).forEach(function (ja) { ga[ja] = ba[ja]; });
["L", "P", "A"].forEach(function (ja) { if (ea[ja] > 0) ha.push(ea[ja]); });
var ia = p(_, $, ga, "Ficha pública de " + da[0] + ", consultada em " + da[2] + (ha.length ? " (" + ha.join(" × ") + " cm)" : "") + ": " + da[1] + (ca ? ". " + ca : ""));
ia.ficha = Z;
return ia;
}
function y(Z) {
var _ = {
id: Z.id, previa: "modelador", nome: Z.nome, categoria: Z.categoria || "mobiliario", hospedagem: "livre", geometria: "mob", mob: Z.id, disciplina: "mobiliario",
descricao: Z.descricao + (Z.semOrigem ? "" : (Z.centro ? s : r)) + t,
parametros: Z.parametros, tipos: Z.tipos,
quantitativo: { unidade: Z.unidade || "un", quantidade: Z.quantidade || "1", codigo: "", fonte: "", descricao: (Z.quantDesc || Z.nome) + " (orçar à parte)" }
};
if (Z.receita) { var $ = Z.receita; Z.solidos = $.solidos; Z.partesMoveis = $.partesMoveis; Z.padrao = $.padrao; _.parametros = _.parametros.concat($.calc); }
if (Z.solidos) { delete _.geometria; _.solidos = Z.solidos; _.padrao = Z.padrao; if (Z.partesMoveis) _.partesMoveis = Z.partesMoveis; }
if (Z.fonteGeral) _.fonteMedidas = Z.fonteGeral;
if (Z.servicos) _.servicos = Z.servicos;
if (Z.moveis && g) _.parametros = _.parametros.concat(g.parametrosEstado());
l.push(_); if (Z.gerar) m[Z.id] = Z.gerar; if (Z.simbolo) n[Z.id] = Z.simbolo;
return _;
}
var z = {};
z.porta = function (Z, _, $, aa, ba, ca, da, ea, fa) {
if (fa === "friso" && ca > 0.2 && da > 0.2) {
var ga = Math.min(0.06, ca / 5), ha = ea * 0.55;
Z.caixa(_, $, aa, ba, ca, da, ha);
Z.caixa(_, $, aa, ba + ha * 0.0, ca, ga, ea); Z.caixa(_, $, aa + da - ga, ba, ca, ga, ea);
Z.caixa(_, $ - ca / 2 + ga / 2, aa + ga, ba, ga, da - 2 * ga, ea); Z.caixa(_, $ + ca / 2 - ga / 2, aa + ga, ba, ga, da - 2 * ga, ea);
} else Z.caixaR(_, $, aa, ba, ca, da, ea, Math.min(0.006, ea / 2.5), { k: 1 });
};
z.puxador = function (Z, _, $, aa, ba, ca, da) {
da = da || j.PRETO;
if (ca) { Z.cil(da, _, $ - ba / 2, aa + 0.03, 0.008, ba, { seg: 8 }); Z.cil(da, _, $ - ba / 2 + 0.03, aa, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); Z.cil(da, _, $ + ba / 2 - 0.03, aa, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); }
else { Z.cilH(da, _, $, aa + 0.03, 0.008, ba, "x", { seg: 8 }); Z.cilH(da, _ - ba / 2 + 0.03, $, aa + 0.015, 0.005, 0.03, "z", { seg: 6 }); Z.cilH(da, _ + ba / 2 - 0.03, $, aa + 0.015, 0.005, 0.03, "z", { seg: 6 }); }
};
z.cava = function (Z, _, $, aa, ba, ca) { Z.caixa(ca || j.PRETO, _, $, aa, ba, 0.012, 0.012); };
z.giro = function (Z, _, $, aa, ba, ca, da, ea) { Z.parte(_, { tipo: "giro", eixo: [$, aa, ba], angulo: ea || 105, sentido: ca < 0 ? -1 : 1 }, da); };
z.gaveta = function (Z, _, $, aa) { Z.parte(_, { tipo: "gaveta", vetor: [0, 0, 1], curso: $ }, aa); };
z.correr = function (Z, _, $, aa) { Z.parte(_, { tipo: "correr", vetor: [$ < 0 ? -1 : 1, 0, 0], curso: Math.abs($) }, aa); };
z.gavetaCaixa = function (Z, _, $, aa, ba, ca, da, ea) {
var fa = 0.012, ga = Math.max(0.05, ca - 0.05), ha = Math.max(0.04, da - 0.05), ia = Math.max(0.08, ea);
Z.caixa(_, $, aa + 0.02, ba - ia / 2, ga, fa, ia);
Z.caixa(_, $ - ga / 2 + fa / 2, aa + 0.02, ba - ia / 2, fa, ha, ia); Z.caixa(_, $ + ga / 2 - fa / 2, aa + 0.02, ba - ia / 2, fa, ha, ia);
Z.caixa(_, $, aa + 0.02, ba - ia + fa / 2, ga, ha, fa);
};
z.pe = function (Z, _, $, aa, ba, ca, da, ea, fa) { Z.tronco(_, $, 0, aa, da, da, ca, ca, ba, { rotX: ea, rotZ: fa }); };
z.almofada = function (Z, _, $, aa, ba, ca, da, ea) { Z.caixaR(_, $, aa, ba, ca, ca, ca * 0.28, ca * 0.12, { k: 2, rotY: da || 0, rotX: ea == null ? -12 : ea }); };
z.barra = function (Z, _, $, aa, ba, ca, da) {
var ea = aa[0] - $[0], fa = aa[1] - $[1], ga = aa[2] - $[2], ha = Math.sqrt(ea * ea + fa * fa + ga * ga), ia;
if (ha < 1e-4) return;
if (fa < 0) { ia = $; $ = aa; aa = ia; ea = -ea; fa = -fa; ga = -ga; var ja = ba; ba = ca == null ? ba : ca; ca = ja; }
Z.cil(_, $[0], $[1], $[2], ba, ha, { r2: ca == null ? ba : ca, rotZ: -Math.asin(i(ea / ha, -1, 1)) * 180 / Math.PI, rotX: Math.atan2(ga, fa) * 180 / Math.PI, seg: da || 8 });
};
z.cadeiraJantar = function (Z, _, $) {
var aa = 0.46, ba = 0.46;
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (ca) { Z.tronco($, ca[0] * (aa / 2 - 0.03), 0, ca[1] * (aa / 2 - 0.03), 0.045, 0.045, 0.03, 0.03, ba - 0.07, { rotX: ca[1] * -4, rotZ: ca[0] * 4 }); });
Z.caixa($, 0, ba - 0.07, 0, aa, 0.035, aa);
Z.caixaR(_, 0, ba - 0.035, 0.005, aa - 0.02, 0.06, aa - 0.02, 0.025);
Z.caixa($, -aa / 2 + 0.03, ba - 0.035, -aa / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
Z.caixa($, aa / 2 - 0.03, ba - 0.035, -aa / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
Z.caixaR(_, 0, ba + 0.14, -aa / 2 + 0.03, aa - 0.06, 0.30, 0.05, 0.02, { rotX: -8 });
};
z.banqueta = function (Z, _, $, aa, ba) {
var ca = $ / 2;
[0, 90, 180, 270].forEach(function (da) { var ea = da * Math.PI / 180; Z.cil(ba, Math.cos(ea) * (ca - 0.04), 0, Math.sin(ea) * (ca - 0.04), 0.014, _ - 0.05, { r2: 0.011, rotZ: -Math.cos(ea) * 5, rotX: Math.sin(ea) * 5, seg: 8 }); });
Z.torno(ba, 0, _ * 0.32, 0, [[ca - 0.03, 0], [ca - 0.03, 0.015], [ca - 0.045, 0.015], [ca - 0.045, 0]], { seg: 24 });
Z.cil(ba, 0, _ - 0.06, 0, ca - 0.02, 0.02, { seg: 24 });
Z.torno(aa, 0, _ - 0.05, 0, [[0, 0], [ca, 0.0], [ca, 0.04], [ca - 0.02, 0.05], [0, 0.055]], { seg: 28 });
};
z.carcaca = function (Z, _, $, aa, ba, ca, da, ea) {
var fa = 0.018;
Z.caixa(_, $ - ca / 2 + fa / 2, aa, ba, fa, da, ea); Z.caixa(_, $ + ca / 2 - fa / 2, aa, ba, fa, da, ea);
Z.caixa(_, $, aa + da - fa, ba, ca - 2 * fa, fa, ea); Z.caixa(_, $, aa, ba, ca - 2 * fa, fa, ea); Z.caixa(_, $, aa + fa, ba - ea / 2 + 0.005, ca - 2 * fa, da - 2 * fa, 0.01);
};
z.MAT = j; z.TECIDOS = k; z.P = o; z.T = p; z.def = y; z.USUAL = q; z.clamp = i; z.num = h;
var A = function (Z) { return o("Tecido", "material", Z || "tecido cinza", "Materiais", "Revestimento do estofado: " + k.join(", ") + "."); };
var B = "ficha pública citada em cada tipo (endereço e data); os tipos sem ficha levam medida usual de mercado, a conferir no modelo comprado";
function C(Z, _, $, aa, ba) { var ca = { origem: Z, fonte: _, min: $, max: aa }; if (ba) ca.cota = ba; return ca; }
var D = { situacao: "pendente", obs: "móvel pronto não tem composição no SINAPI; falta cotação de loja com data" };
function E(Z) { return [{ oque: "Largura, profundidade, altura, assento e braço dos tipos de mercado", onde: "fichas públicas das lojas, consultadas em 20/10/2026; o endereço está em cada tipo" }, { oque: "Medidas dos tipos genéricos", onde: "usuais de mercado: conferir no modelo comprado" }].concat(Z || []); }
function F() { return [{ uso: "Revestimento", parametro: "Tecido" }, { uso: "Pés e quadro", parametro: "Pe" }]; }
function G(Z) {
var _ = { W: "Largura", D: "Profundidade", H: "Altura", hs: "Altura_assento", br: "Braco", n: "max(1; Lugares)", nalm: "Almofadas", tec: "Tecido", mad: "Pe", alm: "Cor_almofada" }, $ = "usual de mercado: conferir no modelo comprado", aa;
if (Z) { _.tem = "1"; _.Lc = "Comprimento_chaise"; _.Wc = "Largura_chaise"; _.lado = "se(Lado_chaise = \"esquerda\"; 1; 0)"; _.Dt = "Comprimento_chaise"; }
aa = { Largura: C("catalogo", B, Z ? 1.9 : 1.1, Z ? 3.6 : 3.2, "x"), Profundidade: C(Z ? "usual" : "catalogo", Z ? $ : B, 0.74, 1.15, Z ? null : "z"), Altura: C("catalogo", B, 0.68, 1.05, "y"), Altura_assento: C("catalogo", B, 0.38, 0.5),
Braco: C("usual", "a ficha não traz; " + $, 0.08, 0.3), Altura_braco: C("catalogo", B + "; 0 = automática", 0.5, 0.66), Vao_pes: C("catalogo", B + "; 0 = automático", 0.05, 0.2) };
if (Z) { aa.Comprimento_chaise = C("catalogo", B, 1.4, 2.2, "z"); aa.Largura_chaise = C("usual", "a ficha não traz; " + $, 0.7, 1.2); }
return f.vestir(f.sofa(_, { chaise: Z }), { medidas: aa, fontes: E(), orcamento: D, materiais: F().concat([{ uso: "Almofadas de decoração", parametro: "Cor_almofada" }]) });
}
var H = function (Z) {
return [o("Largura", "comprimento", Z, "Dimensões", "Largura total, com os braços. " + q), o("Profundidade", "comprimento", 0.95, "Dimensões", q), o("Altura", "comprimento", 0.88, "Dimensões", "Até o topo do encosto. " + q),
o("Altura_assento", "comprimento", 0.45, "Dimensões", "Do piso ao topo da almofada do assento. " + q), o("Braco", "comprimento", 0.16, "Dimensões", "Largura de cada braço"),
o("Lugares", "inteiro", 3, "Dimensões", "Almofadas de assento e encosto"), o("Almofadas", "inteiro", 2, "Construção", "Almofadas de decoração (0 a 4)"),
o("Altura_braco", "comprimento", 0, "Dimensões", "Do piso ao topo do braço. 0 = automático (assento + 0,17 m)"), o("Vao_pes", "comprimento", 0, "Dimensões", "Vão livre sob o sofá (altura dos pés). 0 = automático (0,13 m)"),
o("Estilo_braco", "texto", "reto", "Construção", "reto, fino, rolo (braço enrolado), madeira (quadro de madeira) ou corda (quadro com corda trançada)"), o("Estilo_pe", "texto", "conico", "Construção", "conico, palito (metal aberto), rodape (saia de madeira), treno (quadro de metal) ou bloco"),
o("Estilo_encosto", "texto", "solto", "Construção", "solto (almofadas inclinadas), fixo, botone (painel com botões), capitone (losangos) ou canelado (gomos)"), o("Costura", "texto", "", "Construção", "vivo (cordão na junta), pesponto (linha aparente) ou simples. Em branco = a usual do revestimento: couro com pesponto, tecido com vivo"),
A("tecido cinza"), o("Cor_almofada", "material", "tecido terracota", "Materiais"), o("Pe", "material", "madeira escura", "Materiais", "Material dos pés")];
};
y({
id: "ra-mob-sofa-reto", nome: "Sofá reto 2 a 4 lugares", descricao: "Sofá estofado com estrutura baixa, braços, almofadas de assento e encosto inclinado, almofadas de decoração e pés. Os modelos de mercado mudam o braço (reto, enrolado, de madeira), o pé (cônico, palito, saia de madeira) e o encosto (almofadado ou com botões); as cotas vêm da ficha do produto.",
parametros: H(2.10),
tipos: [p("s2", "2 lugares — 1,60 m", { Largura: 1.60, Lugares: 2, Almofadas: 2 }), p("s3", "3 lugares — 2,10 m", {}), p("s3g", "3 lugares — 2,30 m", { Largura: 2.30 }), p("s4", "4 lugares — 2,60 m", { Largura: 2.60, Lugares: 4, Almofadas: 4 }),
x("sofa-2l-oppa-nairobi-cinza-escuro", "s2-reto", "Sofá reto 2 lugares — braço reto baixo, pés cônicos", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 2, Almofadas: 0, Tecido: "tecido grafite" }),
x("sofa-3l-oppa-berlin-azul-210", "s3-fino", "Sofá reto 3 lugares — braço fino, pés palito de metal", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 3, Almofadas: 0, Braco: 0.10, Estilo_pe: "palito", Pe: "metal preto", Tecido: "tecido azul" }),
x("sofa-3l-oppa-chanfre-bege-210", "s3-saia", "Sofá reto 3 lugares — encosto baixo, saia de madeira", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 3, Almofadas: 0, Estilo_pe: "rodape", Pe: "madeira nogueira", Tecido: "linho natural" }),
x("sofa-3l-tokstok-teo-deserto", "s3-rolo", "Sofá reto 3 lugares — braço enrolado, encosto com botões", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Lugares: 3, Almofadas: 0, Braco: 0.15, Estilo_braco: "rolo", Estilo_encosto: "botone", Vao_pes: 0.10, Pe: "madeira nogueira", Tecido: "linho natural" }, "O vão dos pés não consta da ficha: 0,10 m, medida usual."),
x("sofa-2l-oppa-arpoador-bege", "s2-madeira", "Sofá reto 2 lugares — montantes de madeira nos braços", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Lugares: 2, Almofadas: 0, Estilo_braco: "madeira", Vao_pes: 0.20, Pe: "madeira clara", Tecido: "tecido bege" }, "O vão dos pés não consta da ficha: 0,20 m, medida usual.")],
receita: G(false), simbolo: function (Z) { return f.simboloSofa(Z, false); }
});
y({
id: "ra-mob-sofa-l", nome: "Sofá em L com chaise", descricao: "Sofá com chaise comprida em uma das pontas. O lado e o tamanho da chaise são parâmetros. Os modelos de mercado mudam o pé (cônico, palito) e a altura do vão; as cotas vêm da ficha do produto.",
parametros: H(2.80).concat([o("Largura_chaise", "comprimento", 1.00, "Dimensões", "Largura da chaise"), o("Comprimento_chaise", "comprimento", 1.60, "Dimensões", "Profundidade total até a ponta da chaise"), o("Lado_chaise", "texto", "direita", "Construção", "direita ou esquerda (vista de frente)", "instancia")]),
tipos: [p("l260", "Chaise à direita — 2,60 m", { Largura: 2.60, Lugares: 3 }), p("l280", "Chaise à direita — 2,80 m", { Lugares: 3 }), p("l320", "Chaise à direita — 3,20 m", { Largura: 3.20, Lugares: 4, Almofadas: 4 }), p("l280e", "Chaise à esquerda — 2,80 m", { Lado_chaise: "esquerda" }),
x("sofa-canto-mobly-living-200-chaise", "l200-palito", "Sofá 3 lugares com chaise à esquerda — pés palito", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento" }, { Lugares: 3, Almofadas: 0, Lado_chaise: "esquerda", Profundidade: 0.88, Estilo_pe: "palito", Vao_pes: 0.18, Pe: "metal preto", Tecido: "tecido azul", Largura_chaise: 0.85 }, "Profundidade do assento, largura da chaise e vão dos pés não constam da ficha: 0,88 m, 0,85 m e 0,18 m, medidas usuais."),
x("sofa-canto-montreal-gavea-238", "l238", "Sofá de canto com chaise à direita — pés baixos", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 4, Almofadas: 0, Profundidade: 0.90, Tecido: "tecido grafite", Largura_chaise: 0.95 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,90 m e 0,95 m, medidas usuais."),
x("sofa-canto-imperio-bia-348", "l348", "Sofá de canto grande com chaise à direita", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 5, Almofadas: 0, Profundidade: 0.95, Tecido: "tecido bege", Largura_chaise: 1.10 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,95 m e 1,10 m, medidas usuais.")],
receita: G(true), simbolo: function (Z) { return f.simboloSofa(Z, true); }
});
function I() {
return f.vestir(f.poltrona({ W: "Largura", D: "Profundidade", H: "Altura", hs: "Altura_assento", est: "Estilo", tec: "Tecido", mad: "Pe" }), { fontes: E(), orcamento: D, materiais: F(), medidas: {
Largura: C("catalogo", B, 0.55, 1.1, "x"), Profundidade: C("catalogo", B, 0.62, 1, "z"), Altura: C("catalogo", B, 0.72, 1.1, "y"), Altura_assento: C("catalogo", B, 0.38, 0.5), Altura_braco: C("catalogo", B + "; 0 = automática", 0.5, 0.66) } });
}
y({
id: "ra-mob-poltrona", centro: true, nome: "Poltrona", descricao: "Poltrona com assento e encosto e pés. Os modelos de mercado mudam a construção: estofada de braços cheios, escandinava de madeira, giratória em concha, de clube em couro e de compensado moldado; as cotas vêm da ficha do produto.",
parametros: [o("Largura", "comprimento", 0.80, "Dimensões", q), o("Profundidade", "comprimento", 0.85, "Dimensões", q), o("Altura", "comprimento", 0.85, "Dimensões", q), o("Altura_assento", "comprimento", 0.43, "Dimensões"),
o("Altura_braco", "comprimento", 0, "Dimensões", "Do piso ao topo do braço. 0 = automático (assento + 0,13 m)"), o("Estilo", "texto", "estofada", "Construção", "estofada, escandinava, corda, giratoria, clube, moldada ou borboleta"), o("Costura", "texto", "", "Construção", "vivo (cordão na junta), pesponto (linha aparente) ou simples. Em branco = a usual do revestimento: couro com pesponto, tecido com vivo"), A("tecido bege"), o("Pe", "material", "madeira nogueira", "Materiais")],
tipos: [p("p80", "80 × 85 cm", {}), p("p70", "70 × 75 cm (compacta)", { Largura: 0.70, Profundidade: 0.75, Altura: 0.82 }),
x("poltrona-tokstok-win-camelo", "p-esc", "Poltrona escandinava — estrutura de madeira, braço inclinado", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Estilo: "escandinava", Tecido: "tecido cinza", Pe: "madeira nogueira" }),
x("poltrona-oppa-moon-cappuccino", "p-giro", "Poltrona giratória — concha com pernas cruzadas", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "giratoria", Tecido: "tecido bege", Pe: "madeira clara" }),
x("poltrona-tokstok-old-chap-couro", "p-clube", "Poltrona de clube — braço enrolado, couro", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Estilo: "clube", Tecido: "couro caramelo" }),
x("poltrona-tokstok-leo-tauari", "p-mold", "Poltrona de compensado moldado — estrutura de madeira", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "moldada", Tecido: "madeira clara", Pe: "madeira clara" })],
receita: I(), simbolo: function (Z) { return f.simboloPoltrona(Z); }
});
y({
id: "ra-mob-mesa-centro", centro: true, nome: "Mesa de centro", descricao: "Mesa baixa com tampo de espessura real. Formato redondo, oval ou retangular. Os modelos de mercado mudam a estrutura: pés, pedestal, vidro dobrado, tripé de metal, tambor e moldura com prateleira; as cotas vêm da ficha do produto.",
parametros: [o("Formato", "texto", "retangular", "Dimensões", "retangular, redonda ou oval"), o("Largura", "comprimento", 1.00, "Dimensões", q), o("Profundidade", "comprimento", 0.60, "Dimensões"), o("Altura", "comprimento", 0.40, "Dimensões"), o("Espessura_tampo", "comprimento", 0.03, "Dimensões"),
o("Estilo_estrutura", "texto", "pes", "Construção", "pes, pedestal, vidro, tripe, tambor ou moldura"), o("Prateleira", "simnao", false, "Construção", "Prateleira inferior (moldura)"),
o("Tampo", "material", "marmore branco", "Materiais"), o("Estrutura", "material", "metal preto", "Materiais")],
tipos: [p("r100", "Retangular 1,00 × 0,60", {}), p("r120", "Retangular 1,20 × 0,70 (marmore)", { Largura: 1.20, Profundidade: 0.70, Altura: 0.38 }), p("o90", "Redonda Ø 0,90", { Formato: "redonda", Largura: 0.90, Profundidade: 0.90, Altura: 0.38, Estrutura: "madeira escura", Tampo: "madeira nogueira" }), p("ov", "Oval 1,10 × 0,70", { Formato: "oval", Largura: 1.10, Profundidade: 0.70, Altura: 0.38 }),
x("mesa-centro-tokstok-allure-110x70", "m-ped", "Mesa de centro retangular — pedestal cônico, tampo com borda arredondada", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_estrutura: "pedestal", Tampo: "madeira freijo", Estrutura: "madeira freijo" }),
x("mesa-centro-tokstok-inglass-110x55", "m-vid", "Mesa de centro de vidro dobrado em C", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_estrutura: "vidro", Tampo: "vidro", Estrutura: "metal cromado" }),
x("mesa-centro-tokstok-sequence-120x55", "m-mol", "Mesa de centro com moldura de madeira, tampo de vidro e prateleira", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_estrutura: "moldura", Prateleira: true, Espessura_tampo: 0.003, Tampo: "vidro", Estrutura: "madeira escura" }, "Tampo de vidro de 3 mm, informado na ficha."),
x("mesa-centro-tokstok-jahari-redonda-80", "m-tri", "Mesa de centro redonda — tripé de metal com aro", { Largura: "L", Profundidade: "P", Altura: "A" }, { Formato: "redonda", Estilo_estrutura: "tripe", Espessura_tampo: 0.03, Tampo: "madeira nogueira", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
x("mesa-centro-tokstok-pillen-baixa-redonda-90", "m-tam", "Mesa de centro redonda baixa — tambor de madeira", { Largura: "L", Profundidade: "P", Altura: "A" }, { Formato: "redonda", Estilo_estrutura: "tambor", Tampo: "madeira clara", Estrutura: "madeira clara" })],
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Altura, ca = _.Espessura_tampo, da = String(_.Formato).toLowerCase(), ea = u(_.Estilo_estrutura, "pes"), fa = da === "redonda" || da === "oval";
if (ea === "pedestal") {
Z.caixaR(_.Tampo, 0, ba - ca, 0, $, ca, aa, Math.min(0.12, aa / 4), { k: 1 });
Z.caixaR(_.Estrutura, 0, 0, 0, $ * 0.62, ba - ca, aa * 0.62, Math.min(0.08, aa / 6), { k: 1 });
} else if (ea === "vidro") {
Z.caixa(_.Tampo, 0, ba - ca, 0, $, ca, aa);
[-1, 1].forEach(function (la) { Z.caixa(_.Tampo, la * ($ / 2 - ca / 2), 0, 0, ca, ba - ca, aa); [-1, 1].forEach(function (ma) { Z.caixa(_.Estrutura, la * ($ / 2 - ca / 2), 0, ma * (aa / 2 - 0.03), ca, 0.006, 0.02); }); });
} else if (ea === "moldura") {
var ga = 0.035, ha = ba - 0.03;
[-1, 1].forEach(function (la) { [-1, 1].forEach(function (ma) { Z.caixaR(_.Estrutura, la * ($ / 2 - ga / 2), 0, ma * (aa / 2 - ga / 2), ga, ba, ga, 0.005, { k: 1 }); }); });
Z.caixa(_.Estrutura, 0, ha, aa / 2 - ga / 2, $ - 2 * ga, 0.03, ga); Z.caixa(_.Estrutura, 0, ha, -aa / 2 + ga / 2, $ - 2 * ga, 0.03, ga);
Z.caixa(_.Estrutura, $ / 2 - ga / 2, ha, 0, ga, 0.03, aa - 2 * ga); Z.caixa(_.Estrutura, -$ / 2 + ga / 2, ha, 0, ga, 0.03, aa - 2 * ga);
Z.caixa(_.Tampo, 0, ba - ca - 0.006, 0, $ - 2 * ga + 0.01, ca, aa - 2 * ga + 0.01);
if (_.Prateleira) Z.caixaR(j.ESC, 0, 0.12, 0, $ - 2 * ga + 0.01, 0.02, aa - 2 * ga + 0.01, 0.004, { k: 1 });
} else if (ea === "tripe") {
Z.prisma(_.Tampo, 0, ba - ca, 0, c.contornoElipse($ / 2, aa / 2, 40), ca);
for (var ia = 0; ia < 3; ia++) { var ja = (90 + 120 * ia) * Math.PI / 180; z.barra(Z, _.Estrutura, [Math.cos(ja) * $ * 0.4, 0, Math.sin(ja) * aa * 0.4], [Math.cos(ja) * $ * 0.15, ba - ca, Math.sin(ja) * aa * 0.15], 0.009, 0.009, 8); }
Z.torno(_.Estrutura, 0, 0.12, 0, [[$ * 0.27, 0], [$ * 0.27, 0.012], [$ * 0.265, 0.012], [$ * 0.265, 0]], { seg: 24 });
} else if (ea === "tambor") {
Z.prisma(_.Tampo, 0, 0, 0, c.contornoElipse($ / 2, aa / 2, 44), ba);
} else if (fa) {
var ka = c.contornoElipse($ / 2, aa / 2, 40);
Z.prisma(_.Tampo, 0, ba - ca, 0, ka, ca);
Z.torno(_.Estrutura, 0, 0, 0, [[0.16, 0], [0.16, 0.012], [0.06, 0.03], [0.05, ba - ca - 0.02], [0.2, ba - ca]], { seg: 20, ez: aa / $ });
} else {
Z.caixaR(_.Tampo, 0, ba - ca, 0, $, ca, aa, 0.006, { k: 1 });
[-1, 1].forEach(function (la) { [-1, 1].forEach(function (ma) { Z.caixa(_.Estrutura, la * ($ / 2 - 0.06), 0, ma * (aa / 2 - 0.06), 0.025, ba - ca, 0.025); }); });
Z.caixa(_.Estrutura, 0, ba - ca - 0.03, aa / 2 - 0.06, $ - 0.1, 0.025, 0.025); Z.caixa(_.Estrutura, 0, ba - ca - 0.03, -aa / 2 + 0.06, $ - 0.1, 0.025, 0.025);
Z.caixa(_.Estrutura, $ / 2 - 0.06, ba - ca - 0.03, 0, 0.025, 0.025, aa - 0.1); Z.caixa(_.Estrutura, -$ / 2 + 0.06, ba - ca - 0.03, 0, 0.025, 0.025, aa - 0.1);
}
}
});
y({
id: "ra-mob-rack-tv", moveis: true, nome: "Rack com painel e TV", descricao: "Rack com portas, gavetas ou nichos, painel de fundo com ripas e TV. A TV tem as proporções 16:9 da polegada escolhida (largura = 0,8719 × diagonal; altura = 0,4905 × diagonal). Os modelos de mercado mudam o corpo (portas, gavetas, prateleiras), os pés e a presença do painel; as cotas vêm da ficha do produto.",
parametros: [o("Comprimento", "comprimento", 1.80, "Dimensões", "Comprimento do rack. " + q), o("Profundidade", "comprimento", 0.40, "Dimensões"), o("Altura_rack", "comprimento", 0.40, "Dimensões"), o("Altura_pe", "comprimento", 0.20, "Dimensões", "Vão livre sob o rack (suspenso)"),
o("TV_polegadas", "inteiro", 55, "TV", "Diagonal da tela, em polegadas"), o("Altura_centro_tv", "comprimento", 1.10, "TV", "Do piso ao centro da tela", "instancia"),
o("Painel_largura", "comprimento", 2.40, "Painel"), o("Painel_altura", "comprimento", 2.40, "Painel", "Do piso ao topo do painel"), o("Painel_ripado", "simnao", true, "Painel"),
o("Com_painel", "simnao", true, "Painel", "Painel de fundo (desligado: só o rack)"), o("Com_tv", "simnao", true, "TV", "Desenha a TV (desligado: só o móvel)"),
o("Estilo_rack", "texto", "portas", "Construção", "portas, gavetas, prateleiras ou suspenso"), o("Estilo_pe", "texto", "suspenso", "Construção", "suspenso, palito ou x"),
o("Rack", "material", "madeira nogueira", "Materiais"), o("Painel", "material", "madeira freijo", "Materiais")],
tipos: [p("r180", "Rack 1,80 + TV 55\"", {}), p("r220", "Rack 2,20 + TV 65\"", { Comprimento: 2.20, TV_polegadas: 65, Painel_largura: 2.80 }), p("r260", "Rack 2,60 + TV 75\"", { Comprimento: 2.60, TV_polegadas: 75, Painel_largura: 3.20 }), p("r150", "Rack 1,50 + TV 50\"", { Comprimento: 1.50, TV_polegadas: 50, Painel_largura: 2.00 }),
x("rack-oppa-kepler-gavetas-185", "r-gav", "Rack baixo com gavetas e nichos — pés palito abertos", { Comprimento: "L", Profundidade: ["P", -2.5], Altura_pe: "vao_pes" }, { Altura_rack: 0.30, Com_painel: false, Com_tv: false, Estilo_rack: "gavetas", Estilo_pe: "palito" }, "Altura total da ficha: 0,50 m (0,20 m de vão + 0,30 m de corpo)."),
x("rack-tokstok-mid-century-120", "r-prat", "Rack aberto com prateleiras — estrutura de metal em X", { Comprimento: "L", Profundidade: "P" }, { Altura_rack: 0.45, Altura_pe: 0.20, Com_painel: false, Com_tv: false, Estilo_rack: "prateleiras", Estilo_pe: "x" }, "Altura total da ficha: 0,655 m; o vão dos pés (0,20 m) e o corpo (0,45 m) são a divisão usual."),
x("rack-tokstok-thrud-suspenso-200", "r-susp", "Rack suspenso com duas gavetas, sem puxador", { Comprimento: "L", Profundidade: ["P", -1], Altura_rack: "A" }, { Altura_pe: 0.30, Com_painel: false, Com_tv: false, Estilo_rack: "suspenso", Estilo_pe: "suspenso" }, "A altura de fixação na parede não consta da ficha: 0,30 m do piso, medida usual."),
x("rack-mobly-salah-painel-135", "r-pnl", "Rack com painel para TV — nichos e porta de correr, pés palito", { Comprimento: "L", Profundidade: ["P", -7], Painel_altura: "A" }, { Painel_largura: 1.35, Painel_ripado: false, Altura_rack: 0.42, Altura_pe: 0.18, TV_polegadas: 42, Altura_centro_tv: 0.93, Estilo_rack: "portas", Estilo_pe: "palito", Rack: "laca grafite", Painel: "laca grafite" }, "Altura do corpo e dos pés não constam da ficha: 0,42 m e 0,18 m, medidas usuais; a ficha informa o conjunto até 122 cm e a profundidade do conjunto com o painel (corpo = ficha − 0,07 m do painel e da porta)."),
x("rack-cabecasa-cronos-painel-75", "r-rip", "Rack suspenso com painel ripado para TV de até 75 polegadas", { Comprimento: "L", Profundidade: ["P", -7], Painel_altura: "A" }, { Painel_largura: 1.81, Painel_ripado: true, Altura_rack: 0.36, Altura_pe: 0.25, TV_polegadas: 75, Altura_centro_tv: 1.25, Estilo_rack: "gavetas", Estilo_pe: "suspenso" }, "Altura do corpo e do vão não constam da ficha: 0,36 m e 0,25 m, medidas usuais; a profundidade da ficha é a do conjunto com o painel (corpo = ficha − 0,07 m do painel e da frente).")],
gerar: function (Z, _) {
var $ = _.Comprimento, aa = _.Profundidade, ba = _.Altura_rack, ca = _.Altura_pe, da = _.Painel_largura, ea = _.Painel_altura, fa = u(_.Estilo_pe, "suspenso"), ga = u(_.Estilo_rack, "portas");
var ha = _.TV_polegadas * 0.0254, ia = ha * 0.8719, ja = ha * 0.4905, ka = _.Altura_centro_tv, la = _.Com_painel ? 0.05 : 0.0;
if (_.Com_painel) {
Z.caixa(_.Painel, 0, 0, 0.0125, da, ea, 0.025);
if (_.Painel_ripado) { var ma = Math.floor(da / 0.075); for (var na = 0; na < ma; na++) Z.caixa(_.Painel, -da / 2 + 0.0375 + na * 0.075 + (da - ma * 0.075) / 2, 0.0, 0.025 + 0.0125, 0.04, ea, 0.025); }
else Z.caixa(j.LACA, 0, 0, 0.03, da, ea, 0.006);
}
var oa = la + aa / 2, pa = la + aa, qa, ra = Math.max(2, Math.round($ / 0.6)), sa = $ / ra;
if (fa === "palito") {
[-1, 1].forEach(function (za) { [0.12, aa - 0.1].forEach(function (Aa) { z.barra(Z, _.Rack, [za * ($ / 2 - 0.12) + za * 0.07, 0, la + Aa + (Aa > aa / 2 ? 0.04 : -0.04)], [za * ($ / 2 - 0.12), ca + 0.01, la + Aa], 0.014, 0.022, 8); }); });
} else if (fa === "x") {
[-1, 1].forEach(function (za) {
z.barra(Z, j.PRETO, [za * ($ / 2 - 0.02), 0, oa], [za * ($ / 2 - 0.12), ca + 0.01, oa], 0.006, 0.006, 6);
z.barra(Z, j.PRETO, [za * ($ / 2 - 0.02), 0, oa + 0.02], [za * ($ / 2 - 0.12), ca + 0.01, oa - 0.02], 0.006, 0.006, 6);
});
z.barra(Z, j.PRETO, [-($ / 2 - 0.06), ca * 0.45, oa], [($ / 2 - 0.06), ca * 0.45, oa], 0.004, 0.004, 6);
}
Z.caixaR(_.Rack, 0, ca, oa, $, ba, aa, 0.006, { k: 1 });
if (ga === "gavetas") {
var ta = Math.max(0.3, $ * 0.3);
[-1, 1].forEach(function (za, Aa) {
var Ba = za * ($ / 2 - ta / 2 - 0.015);
z.gaveta(Z, "gaveta" + (Aa + 1), (aa - 0.1) * 0.7, function () { z.porta(Z, j.FREIJO, Ba, ca + 0.012, pa, ta, ba - 0.024, 0.02, "liso"); z.cava(Z, Ba, ca + ba - 0.05, pa + 0.02, ta * 0.4); z.gavetaCaixa(Z, j.CLARA, Ba, ca + 0.012, pa, ta, ba - 0.024, aa - 0.1); });
});
Z.caixa(j.GRAFITE, 0, ca + 0.015, pa + 0.003, $ - 2 * ta - 0.06, ba - 0.03, 0.006);
Z.caixa(_.Rack, 0, ca + ba * 0.5, pa, $ - 2 * ta - 0.06, 0.018, 0.04);
} else if (ga === "prateleiras") {
var ua = Math.max(2, Math.round($ / 0.45));
Z.caixa(j.GRAFITE, 0, ca + 0.018, pa + 0.003, $ - 0.04, ba - 0.036, 0.006);
for (qa = 1; qa < ua; qa++) Z.caixa(_.Rack, -$ / 2 + $ * qa / ua, ca + 0.018, pa, 0.018, ba - 0.036, 0.04);
Z.caixa(_.Rack, -$ / 2 + $ / ua * 0.5, ca + ba * 0.5, pa, $ / ua - 0.02, 0.018, 0.04);
Z.caixa(_.Rack, $ / 2 - $ / ua * 0.5, ca + ba * 0.5, pa, $ / ua - 0.02, 0.018, 0.04);
} else if (ga === "suspenso") {
[-1, 1].forEach(function (za, Aa) {
var Ba = za * ($ / 4);
z.gaveta(Z, "gaveta" + (Aa + 1), (aa - 0.1) * 0.7, function () { z.porta(Z, _.Rack, Ba, ca + 0.008, pa, $ / 2 - 0.016, ba - 0.016, 0.018, "liso"); z.gavetaCaixa(Z, j.CLARA, Ba, ca + 0.008, pa, $ / 2 - 0.016, ba - 0.016, aa - 0.1); });
});
} else {
for (qa = 0; qa < ra; qa++) {
var va = -$ / 2 + sa * (qa + 0.5);
if (qa === 1 && ra >= 3) { Z.caixa(j.GRAFITE, va, ca + 0.02, oa, sa - 0.03, ba - 0.04, aa - 0.04); continue; }
var wa = sa - 0.012, xa = qa % 2 ? 1 : -1;
z.giro(Z, "porta" + (qa + 1), va + xa * wa / 2, ca + ba / 2, pa + 0.009, xa, function () { z.porta(Z, _.Rack, va, ca + 0.01, pa, wa, ba - 0.02, 0.018, "liso"); z.cava(Z, va, ca + ba - 0.045, pa + 0.018, 0.12); });
}
}
Z.caixa(j.PRETO, 0, ca - 0.02, oa, $ - 0.08, 0.02, aa - 0.1);
if (_.Com_tv) {
var ya = la + 0.02;
Z.caixaR(j.PRETO, 0, ka - ja / 2, ya + 0.01, ia, ja, 0.04, 0.008, { k: 1 });
Z.caixa(j.TELA, 0, ka - ja / 2 + 0.01, ya + 0.0305, ia - 0.02, ja - 0.02, 0.003);
}
}
});
y({
id: "ra-mob-aparador", moveis: true, nome: "Aparador", descricao: "Aparador baixo: armário com portas de friso e pés cônicos, ou console com gavetas, prateleira, porta basculante de vidro ou tampo ripado. Os modelos de mercado mudam o corpo, os pés e o tampo; as cotas vêm da ficha do produto.",
parametros: [o("Comprimento", "comprimento", 1.60, "Dimensões", q), o("Profundidade", "comprimento", 0.45, "Dimensões"), o("Altura", "comprimento", 0.80, "Dimensões"), o("Altura_pe", "comprimento", 0.15, "Dimensões"),
o("Espessura_tampo", "comprimento", 0.025, "Dimensões"), o("Estilo", "texto", "armario", "Construção", "armario ou console"), o("Estilo_pe", "texto", "reto", "Construção", "console: reto, conico, inclinado ou trapezio"),
o("Gavetas", "inteiro", 0, "Construção", "Console: gavetas sob o tampo (0 a 3)"), o("Prateleira_inferior", "simnao", false, "Construção", "Console: prateleira entre os pés"),
o("Porta_basculante", "simnao", false, "Construção", "Console: painel de vidro basculante sob o tampo"), o("Tampo_ripado", "simnao", false, "Construção", "Console: tampo de ripas"),
o("Corpo", "material", "madeira nogueira", "Materiais"), o("Tampo", "material", "marmore branco", "Materiais"), o("Pe", "material", "metal preto", "Materiais", "Console: material dos pés")],
tipos: [p("a160", "1,60 m", {}), p("a120", "1,20 m", { Comprimento: 1.20 }), p("a200", "2,00 m", { Comprimento: 2.00 }),
x("aparador-tokstok-armazem-2g-121", "a-gav", "Aparador console com duas gavetas e prateleira — pés retos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "reto", Gavetas: 2, Prateleira_inferior: true, Espessura_tampo: 0.03, Corpo: "madeira nogueira", Tampo: "madeira nogueira", Pe: "madeira nogueira" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
x("aparador-tokstok-mascavo-150", "a-bas", "Aparador console com porta basculante de vidro — pés retos finos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "reto", Porta_basculante: true, Espessura_tampo: 0.025, Corpo: "madeira freijo", Tampo: "madeira freijo", Pe: "madeira freijo" }, "Medidas da ficha com a peça aberta (75 cm de altura)."),
x("aparador-tokstok-niara-160", "a-trap", "Aparador de tampo maciço — pés de metal em trapézio", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "trapezio", Espessura_tampo: 0.06, Tampo: "madeira escura", Corpo: "madeira escura", Pe: "metal preto" }, "A espessura do tampo não consta da ficha: 0,06 m, medida usual."),
x("aparador-tokstok-noah-110", "a-con", "Aparador console liso — pés cônicos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "conico", Espessura_tampo: 0.025, Corpo: "madeira nogueira", Tampo: "madeira nogueira", Pe: "madeira nogueira" }, "A espessura do tampo não consta da ficha: 0,025 m, medida usual."),
x("aparador-oppa-tulum-136", "a-rip", "Aparador console de tampo ripado — pés abertos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "inclinado", Tampo_ripado: true, Espessura_tampo: 0.03, Corpo: "madeira clara", Tampo: "madeira clara", Pe: "madeira clara" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual.")],
gerar: function (Z, _) {
var $ = _.Comprimento, aa = _.Profundidade, ba = _.Altura, ca = _.Altura_pe, da = _.Espessura_tampo, ea = u(_.Estilo, "armario");
if (ea === "console") {
var fa = u(_.Estilo_pe, "reto"), ga = Math.max(0, Math.min(3, Math.round(_.Gavetas))), ha = ga > 0 || _.Porta_basculante ? 0.15 : 0.05, ia = ba - da, ja = aa / 2, ka = $ / 2 - 0.05, la = aa / 2 - 0.045;
if (_.Tampo_ripado) {
var ma = Math.max(4, Math.round($ / 0.07)), na = $ / ma;
for (var oa = 0; oa < ma; oa++) Z.caixa(_.Tampo, -$ / 2 + na * (oa + 0.5), ia, ja, na - 0.012, da, aa);
Z.caixa(_.Tampo, 0, ia - 0.012, ja - aa / 2 + 0.02, $, 0.012, 0.03); Z.caixa(_.Tampo, 0, ia - 0.012, ja + aa / 2 - 0.02, $, 0.012, 0.03);
} else Z.caixaR(_.Tampo, 0, ia, ja, $, da, aa, Math.min(0.01, da / 2.5), { k: 1 });
if (fa === "trapezio") {
[-1, 1].forEach(function (xa) {
[0.045, aa - 0.045].forEach(function (ya) { z.barra(Z, _.Pe, [xa * ($ / 2 - 0.45), 0.03, ya], [xa * ($ / 2 - 0.1), ia, ya], 0.017, 0.017, 8); });
});
Z.caixa(_.Pe, 0, 0, ja, $ - 0.9 + 0.05, 0.035, 0.04);
Z.caixa(_.Pe, 0, ia - 0.03, ja, $ - 0.2, 0.03, 0.04);
} else [-1, 1].forEach(function (xa) {
[0.045, aa - 0.045].forEach(function (ya) {
var za = ya > aa / 2 ? 1 : -1;
if (fa === "inclinado") z.barra(Z, _.Pe, [xa * ($ / 2 - 0.02), 0, ya - za * 0.01], [xa * ($ / 2 - 0.09), ia - ha, ya - za * 0.03], 0.014, 0.019, 8);
else if (fa === "conico") Z.tronco(_.Pe, xa * ka, 0, ya, 0.05, 0.05, 0.03, 0.03, ia - ha);
else Z.caixaR(_.Pe, xa * ka, 0, ya, 0.04, ia - ha, 0.04, 0.005, { k: 1 });
});
});
if (ga > 0 || _.Porta_basculante) {
Z.caixaR(_.Corpo, 0, ia - ha, ja, $ - 0.06, ha, aa - 0.04, 0.004, { k: 1 });
if (_.Porta_basculante) Z.caixa(j.VIDRO, 0, ia - ha + 0.012, aa - 0.02 + 0.012, $ - 0.14, ha - 0.026, 0.006, { rotX: 0 });
} else {
Z.caixa(_.Corpo, 0, ia - ha, aa - 0.045, $ - 0.1, ha, 0.03); Z.caixa(_.Corpo, 0, ia - ha, 0.045, $ - 0.1, ha, 0.03);
Z.caixa(_.Corpo, $ / 2 - 0.045, ia - ha, ja, 0.03, ha, aa - 0.1); Z.caixa(_.Corpo, -$ / 2 + 0.045, ia - ha, ja, 0.03, ha, aa - 0.1);
}
if (ga > 0) {
var pa = ($ - 0.12) / ga;
for (var qa = 0; qa < ga; qa++) {
(function (xa, ya) {
z.gaveta(Z, "gaveta" + (ya + 1), (aa - 0.1) * 0.7, function () { z.porta(Z, _.Corpo, xa, ia - ha + 0.012, aa - 0.02, pa - 0.01, ha - 0.024, 0.02, "liso"); z.cava(Z, xa, ia - ha * 0.5, aa - 0.004, Math.min(0.1, pa * 0.4)); z.gavetaCaixa(Z, j.CLARA, xa, ia - ha + 0.012, aa - 0.02, pa - 0.01, ha - 0.024, aa - 0.1); });
})(-$ / 2 + 0.06 + pa * (qa + 0.5), qa);
}
}
if (_.Prateleira_inferior) Z.caixaR(_.Corpo, 0, 0.12, ja, $ - 0.1, 0.022, aa - 0.08, 0.004, { k: 1 });
return;
}
[[-1, 0.08], [1, 0.08], [-1, aa - 0.08], [1, aa - 0.08]].forEach(function (xa) { Z.tronco(j.PRETO, xa[0] * ($ / 2 - 0.1), 0, xa[1], 0.04, 0.04, 0.028, 0.028, ca, { rotZ: 0 }); });
Z.caixaR(_.Corpo, 0, ca, aa / 2, $ - 0.02, ba - ca - 0.025, aa - 0.02, 0.005, { k: 1 });
Z.caixaR(_.Tampo, 0, ba - 0.025, aa / 2, $, 0.025, aa, 0.004, { k: 1 });
var ra = Math.max(2, Math.round($ / 0.55)), sa = ($ - 0.04) / ra;
for (var ta = 0; ta < ra; ta++) {
var ua = -($ - 0.04) / 2 + sa * (ta + 0.5), va = sa - 0.008, wa = ta % 2 ? 1 : -1;
z.giro(Z, "porta" + (ta + 1), ua + wa * va / 2, ca + (ba - ca - 0.025) / 2, aa + 0.01, wa, function () {
z.porta(Z, _.Corpo, ua, ca + 0.02, aa, va, ba - ca - 0.025 - 0.04, 0.02, "friso"); z.puxador(Z, ua + (ta % 2 ? -1 : 1) * (sa / 2 - 0.05), ca + (ba - ca) * 0.55, aa + 0.02, 0.1, true);
});
}
}
});
y({
id: "ra-mob-tapete", centro: true, nome: "Tapete", descricao: "Tapete retangular ou redondo. Os modelos de mercado mudam a superfície: moldura e miolo, sisal trançado, felpudo de fios altos, treliça geométrica e losangos (dá a leitura de tapete na planta humanizada); as cotas vêm da ficha do produto.",
parametros: [o("Formato", "texto", "retangular", "Dimensões", "retangular ou redondo"), o("Largura", "comprimento", 2.00, "Dimensões"), o("Profundidade", "comprimento", 3.00, "Dimensões"), o("Espessura", "comprimento", 0.012, "Dimensões"),
o("Fios", "comprimento", 0, "Dimensões", "Altura dos fios do felpudo, além da espessura. 0 = sem fios"), o("Estilo", "texto", "borda", "Construção", "borda, sisal, felpudo, trelica ou losangos"),
o("Miolo", "material", "tecido bege", "Materiais"), o("Borda", "material", "tecido grafite", "Materiais"), o("Desenho", "material", "linho natural", "Materiais", "Cor do desenho (trama, treliça, losangos)")],
tipos: [p("t2030", "2,00 × 3,00 m", {}), p("t1520", "1,50 × 2,00 m", { Largura: 1.50, Profundidade: 2.00 }), p("t2535", "2,50 × 3,50 m", { Largura: 2.50, Profundidade: 3.50 }), p("tr20", "Redondo Ø 2,00 m", { Formato: "redondo", Largura: 2.00, Profundidade: 2.00 }),
x("tapete-mobly-sisal-redondo-200-camelo", "t-sisal", "Tapete redondo de sisal trançado — debrum e trama em faixas", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "sisal", Miolo: "palha natural", Borda: "tecido bege", Desenho: "linho natural" }),
x("tapete-saturs-felpudo-redondo-200-vermelho", "t-felp", "Tapete redondo felpudo — fios altos", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "felpudo", Fios: 0.035, Miolo: "tecido terracota", Borda: "tecido terracota", Desenho: "tecido terracota" }, "Fios de 3 a 4 cm; usado 3,5 cm."),
x("tapete-magia-redondo-200-geometrico", "t-trel", "Tapete redondo geométrico — treliça sobre fundo escuro", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "trelica", Miolo: "tecido grafite", Borda: "tecido grafite", Desenho: "linho natural" }),
x("tapete-lancer-sisal-150x200-s561", "t-losa", "Tapete retangular de losangos — fundo claro", { Largura: "L", Profundidade: "P" }, { Espessura: 0.008, Estilo: "losangos", Miolo: "linho natural", Borda: "tecido grafite", Desenho: "tecido grafite" }, "A espessura não consta da ficha: 0,008 m, medida usual de tapete de sisal sintético.")],
unidade: "m2", quantidade: "Largura * Profundidade",
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Espessura, ca = Math.min(0.06, Math.min($, aa) / 8), da = u(_.Estilo, "borda"), ea = String(_.Formato).toLowerCase() === "redondo", fa;
function ga(ta, ua, va, wa, xa, ya, za) {
var Aa = Math.max(2, Math.round((xa - wa) / ua)), Ba = (xa - wa) / Aa;
for (var Ca = 0; Ca < Aa; Ca++) {
var Da = wa + Ba * (Ca + 0.5), Ea = za - ya;
if (ea) { var Fa = 1 - Math.pow(Da / ((xa - wa) / 2), 2); if (Fa <= 0.01) continue; Ea = (za - ya) * Math.sqrt(Fa); }
if (Ca % 2 === 0) Z.caixa(ta, Da, ba, 0, Ba * 0.8, va, Ea - 0.004);
}
}
if (da === "sisal") {
if (ea) { Z.prisma(_.Borda, 0, 0, 0, c.contornoElipse($ / 2, aa / 2, 48), ba); Z.prisma(_.Miolo, 0, ba, 0, c.contornoElipse($ / 2 - 0.03, aa / 2 - 0.03, 48), 0.001); }
else { Z.caixaR(_.Borda, 0, 0, 0, $, ba, aa, 0.003, { k: 1 }); Z.caixa(_.Miolo, 0, ba, 0, $ - 0.06, 0.001, aa - 0.06); }
ga(_.Desenho, 0.07, 0.0015, -$ / 2 + 0.04, $ / 2 - 0.04, -aa / 2 + 0.04, aa / 2 - 0.04);
} else if (da === "felpudo") {
var ha = Math.max(0.01, _.Fios);
if (ea) {
var ia = $ / 2, ja = [[0, ba], [ia * 0.2, ba + ha * 0.9], [ia * 0.3, ba + ha * 0.55], [ia * 0.45, ba + ha], [ia * 0.58, ba + ha * 0.6], [ia * 0.72, ba + ha * 0.95], [ia * 0.84, ba + ha * 0.55], [ia * 0.95, ba + ha * 0.8], [ia, ba + ha * 0.4], [ia, 0]];
Z.torno(_.Miolo, 0, 0, 0, ja, { seg: 40 });
} else {
var ka = Math.max(6, Math.round(aa / 0.12)), la = aa / ka;
Z.caixaR(_.Borda, 0, 0, 0, $, ba, aa, 0.004, { k: 1 });
for (fa = 0; fa < ka; fa++) Z.caixaR(_.Miolo, 0, ba, -aa / 2 + la * (fa + 0.5), $ - 0.04, ha * (fa % 2 ? 0.7 : 1), la * 0.9, Math.min(0.01, ha / 2));
}
} else if (da === "trelica") {
var ma = $ / 2 - 0.03, na = 0.25;
Z.prisma(_.Borda, 0, 0, 0, c.contornoElipse($ / 2, aa / 2, 48), ba);
Z.prisma(_.Desenho, 0, ba - 0.001, 0, c.contornoElipse($ / 2 - 0.02, aa / 2 - 0.02, 48), 0.0015);
Z.prisma(_.Miolo, 0, ba + 0.0004, 0, c.contornoElipse($ / 2 - 0.05, aa / 2 - 0.05, 48), 0.0012);
[45, -45].forEach(function (ta) {
var ua = Math.cos(ta * Math.PI / 180), va = Math.sin(ta * Math.PI / 180);
for (var wa = -ma + na / 2; wa < ma; wa += na) {
var xa = 2 * Math.sqrt(Math.max(0, ma * ma - wa * wa)) - 0.06; if (xa < 0.1) continue;
Z.caixa(_.Desenho, wa * ua, ba + 0.0005, -wa * va, 0.03, 0.0016, xa, { rotY: ta });
}
});
} else if (da === "losangos") {
Z.caixaR(_.Borda, 0, 0, 0, $, ba, aa, 0.003, { k: 1 });
Z.caixa(_.Miolo, 0, ba - 0.0005, 0, $ - 0.1, 0.0015, aa - 0.1);
var oa = Math.max(2, Math.round($ / 0.45)), pa = Math.max(2, Math.round(aa / 0.45)), qa = Math.min(($ - 0.2) / oa, (aa - 0.2) / pa) / 1.414 * 0.92;
for (var ra = 0; ra < oa; ra++) for (var sa = 0; sa < pa; sa++) Z.caixa(_.Desenho, -$ / 2 + 0.1 + ($ - 0.2) * (ra + 0.5) / oa, ba + 0.0005, -aa / 2 + 0.1 + (aa - 0.2) * (sa + 0.5) / pa, qa, 0.0016, qa, { rotY: 45 });
} else if (ea) { Z.prisma(_.Borda, 0, 0, 0, c.contornoElipse($ / 2, aa / 2, 40), ba); Z.prisma(_.Miolo, 0, 0.0005, 0, c.contornoElipse($ / 2 - ca, aa / 2 - ca, 40), ba + 0.001); }
else { Z.caixaR(_.Borda, 0, 0, 0, $, ba, aa, 0.004, { k: 1 }); Z.caixa(_.Miolo, 0, 0.0005, 0, $ - 2 * ca, ba + 0.001, aa - 2 * ca); }
}
});
var J = function () { return [o("Cadeiras", "simnao", true, "Construção", "Desenha as cadeiras em volta da mesa")]; };
y({
id: "ra-mob-mesa-jantar", centro: true, nome: "Mesa de jantar com cadeiras (4, 6 ou 8 lugares)", descricao: "Mesa com tampo de madeira e as cadeiras estofadas em volta (retangular: duas por lado, uma em cada cabeceira nos tipos de 6 e 8; redonda: em círculo). O comprimento da mesa é do tipo. Os modelos de mercado mudam o formato do tampo e a base; as cotas vêm da ficha do produto.",
parametros: [o("Comprimento", "comprimento", 1.80, "Dimensões", q), o("Largura", "comprimento", 0.90, "Dimensões"), o("Altura", "comprimento", 0.75, "Dimensões", "Altura usual de mesa de refeição"), o("Lugares", "inteiro", 6, "Construção", "4, 6 ou 8"),
o("Espessura_tampo", "comprimento", 0.04, "Dimensões"), o("Formato", "texto", "retangular", "Dimensões", "retangular, redonda, oval ou estadio"), o("Estilo_base", "texto", "pes", "Construção", "pes, pedestal, x, trevo, placa ou tambores")].concat(J()).concat([
o("Tampo", "material", "madeira nogueira", "Materiais"), o("Tecido", "material", "tecido bege", "Materiais", "Estofado das cadeiras"), o("Pe", "material", "madeira escura", "Materiais")]),
tipos: [p("j4", "4 lugares — 1,40 × 0,90", { Comprimento: 1.40, Lugares: 4 }), p("j6", "6 lugares — 1,80 × 0,90", {}), p("j8", "8 lugares — 2,40 × 1,00", { Comprimento: 2.40, Largura: 1.00, Lugares: 8 }),
x("mesa-jantar-4-tokstok-niara-redonda-110", "j-x", "Mesa de jantar redonda 4 lugares — tampo maciço, base de metal em X", { Comprimento: "L", Largura: "P", Altura: "A" }, { Lugares: 4, Formato: "redonda", Estilo_base: "x", Espessura_tampo: 0.05, Tampo: "madeira escura", Pe: "metal preto" }, "A espessura do tampo não consta da ficha: 0,05 m, medida usual."),
x("mesa-jantar-6-tokstok-mak-redonda-135", "j-ped", "Mesa de jantar redonda 6 lugares — pedestal cônico laqueado", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 6, Formato: "redonda", Estilo_base: "pedestal", Tampo: "laca branca", Pe: "laca branca" }),
x("mesa-jantar-6-tokstok-trevo-oval-165x90", "j-trev", "Mesa de jantar oval 6 lugares — pernas abertas com travessa", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 6, Formato: "estadio", Estilo_base: "trevo", Tampo: "madeira nogueira", Pe: "madeira nogueira" }),
x("mesa-jantar-6-tokstok-quest-160x90", "j-plac", "Mesa de jantar retangular 6 lugares — pés em lâmina inclinada", { Comprimento: "L", Largura: "P", Altura: "A" }, { Lugares: 6, Estilo_base: "placa", Espessura_tampo: 0.03, Tampo: "laca branca", Pe: "madeira escura" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
x("mesa-jantar-8-tokstok-organic-240x120", "j-tamb", "Mesa de jantar 8 lugares — tampo estádio sobre dois tambores", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 8, Formato: "estadio", Estilo_base: "tambores", Tampo: "madeira freijo", Pe: "madeira freijo" })],
gerar: function (Z, _) {
var $ = _.Comprimento, aa = _.Largura, ba = _.Altura, ca = _.Espessura_tampo, da = Math.round(_.Lugares), ea = u(_.Formato, "retangular"), fa = u(_.Estilo_base, "pes"), ga = Math.PI;
if (ea === "redonda" || ea === "oval") Z.prisma(_.Tampo, 0, ba - ca, 0, c.contornoElipse($ / 2, aa / 2, 48), ca);
else if (ea === "estadio") Z.prisma(_.Tampo, 0, ba - ca, 0, c.contornoRR($, aa, aa / 2 - 0.002, 6), ca);
else Z.caixaR(_.Tampo, 0, ba - ca, 0, $, ca, aa, 0.012);
var ha = ba - ca;
if (fa === "pedestal") { var ia = Math.min(0.32, Math.min($, aa) * 0.24); Z.torno(_.Pe, 0, 0, 0, [[ia, 0], [ia, 0.01], [ia * 0.55, ha]], { seg: 28 }); }
else if (fa === "x") {
[-1, 1].forEach(function (ra) { Z.caixa(_.Pe, ra * 0.2, 0.03, 0, 0.06, ha - 0.03, 0.14); });
z.barra(Z, _.Pe, [-0.33, 0.02, -0.33], [0.33, 0.02, 0.33], 0.026, 0.026, 8); z.barra(Z, _.Pe, [-0.33, 0.02, 0.33], [0.33, 0.02, -0.33], 0.026, 0.026, 8);
} else if (fa === "trevo") {
Z.caixa(_.Pe, 0, ha - 0.06, 0, $ * 0.5, 0.06, 0.06);
[-1, 1].forEach(function (ra) { [-1, 1].forEach(function (sa) { z.barra(Z, _.Pe, [ra * $ * 0.2 + ra * 0.04, 0, sa * (aa / 2 - 0.2)], [ra * $ * 0.22, ha - 0.01, 0], 0.022, 0.03, 8); }); });
Z.caixa(_.Pe, 0, 0.3, 0, $ * 0.4, 0.035, 0.035);
} else if (fa === "placa") {
[-1, 1].forEach(function (ra) { Z.caixa(_.Pe, ra * ($ / 2 - 0.2), 0, 0, 0.04, ha, aa - 0.3, { rotZ: ra * 8 }); Z.caixa(_.Pe, ra * ($ / 2 - 0.2 + 0.065), 0, 0, 0.1, 0.03, aa - 0.2); });
Z.caixa(_.Pe, 0, ha - 0.05, 0, $ - 0.7, 0.05, 0.05);
} else if (fa === "tambores") {
var ja = Math.min(0.25, aa * 0.17);
[-1, 1].forEach(function (ra) { Z.prisma(_.Pe, ra * $ * 0.24, 0, 0, c.contornoElipse(ja, ja, 28), ha); });
} else {
Z.caixa(_.Pe, 0, ba - ca - 0.06, 0, $ - 0.5, 0.06, 0.07);
[-1, 1].forEach(function (ra) { [-1, 1].forEach(function (sa) { Z.tronco(_.Pe, ra * ($ / 2 - 0.2), 0, sa * (aa / 2 - 0.12), 0.075, 0.075, 0.05, 0.05, ba - ca - 0.0); }); });
}
if (!_.Cadeiras) return;
if (ea === "redonda") {
var ka = $ / 2 + 0.02;
for (var la = 0; la < da; la++) { var ma = 360 * la / da; Z.grupo(ka * Math.sin(ma * ga / 180), 0, -ka * Math.cos(ma * ga / 180), -ma, function (ra) { z.cadeiraJantar(ra, _.Tecido, _.Pe); }); }
return;
}
var na = da >= 8 ? 3 : 2, oa = da >= 6;
for (var pa = 0; pa < na; pa++) {
var qa = (-0.5 + (pa + 0.5) / na) * ($ - 0.35);
Z.grupo(qa, 0, -aa / 2 - 0.02, 0, function (ra) { z.cadeiraJantar(ra, _.Tecido, _.Pe); });
Z.grupo(qa, 0, aa / 2 + 0.02, 180, function (ra) { z.cadeiraJantar(ra, _.Tecido, _.Pe); });
}
if (oa) { Z.grupo(-$ / 2 - 0.02, 0, 0, 90, function (ra) { z.cadeiraJantar(ra, _.Tecido, _.Pe); }); Z.grupo($ / 2 + 0.02, 0, 0, -90, function (ra) { z.cadeiraJantar(ra, _.Tecido, _.Pe); }); }
}
});
function K() {
var Z = e.banqueta({ W: "Largura_total", D: "Fundo_total", H: "Altura_total", hs: "Altura_assento", est: "Estilo", enc: "Estilo_encosto", epe: "Estilo_pe", ass: "Assento_de", diam: "Diametro", tec: "Tecido", mad: "Estrutura", palha: "Encosto_material", lam: "Tecido" }), _ = "se(Estilo = \"redonda\" ou Estilo = \"\"; ";
var $ = [[/Estilo = "quadro"( ou Estilo = "")?/g, 'Estilo = "encosto"'], [/Estilo = "balaustre"/g, 'Estilo = "windsor"'], [/Estilo = "redonda"/g, '(Estilo = "redonda" ou Estilo = "")']];
Z = JSON.parse(JSON.stringify(Z), function (aa, ba) { if (typeof ba === "string") $.forEach(function (ca) { ba = ba.replace(ca[0], ca[1]); }); return ba; });
Z.calc = [["Largura_total", _ + "Diametro; Largura)", "Redonda: o diâmetro"], ["Fundo_total", _ + "Diametro; Profundidade)", "Redonda: o diâmetro"], ["Altura_total", _ + "Altura_assento; Altura)", "Redonda: a do assento"]].map(function (aa) { return f._C(aa[0], aa[1], aa[2]); }).concat(Z.calc);
Z.solidos.forEach(function (aa) { if (/^(encosto|mol_encosto|bal_topo)$/.test(aa.id)) aa.material = "Encosto_material"; else if (aa.id === "mol_assento") aa.material = "Tecido"; });
return f.vestir(Z, { fontes: E(), orcamento: D, materiais: [{ uso: "Assento", parametro: "Tecido" }, { uso: "Encosto", parametro: "Encosto_material" }, { uso: "Pés e quadro", parametro: "Estrutura" }], medidas: {
Altura_assento: C("catalogo", B, 0.43, 0.8), Diametro: C("usual", "usual de mercado: conferir o produto comprado", 0.28, 0.45), Largura: C("catalogo", B, 0.34, 0.6, "x"), Profundidade: C("catalogo", B, 0.34, 0.6, "z"), Altura: C("catalogo", B, 0.7, 1.15, "y") } });
}
y({
id: "ra-mob-banqueta", centro: true, nome: "Banqueta alta", descricao: "Banqueta de ilha: assento estofado redondo com travessa para os pés e pernas de metal, ou com encosto, de concha moldada ou de balaústres. Os modelos de mercado mudam a construção; as cotas vêm da ficha do produto.",
parametros: [o("Altura_assento", "comprimento", 0.65, "Dimensões", "Balcão de 0,90 m: assento a 0,65 m. " + q), o("Diametro", "comprimento", 0.36, "Dimensões"), o("Estilo", "texto", "redonda", "Construção", "redonda, encosto, moldada ou windsor"), o("Estilo_encosto", "texto", "estofado", "Construção", "estofado, palha ou ripas (estilo encosto)"), o("Estilo_pe", "texto", "", "Construção", "torneado = pés e travessas de madeira torneada (estilo redonda)"), o("Assento_de", "texto", "", "Construção", "estofado ou madeira; em branco = estofado"), o("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"),
o("Largura", "comprimento", 0.40, "Dimensões", "Estilos com encosto: largura do assento"), o("Profundidade", "comprimento", 0.45, "Dimensões", "Estilos com encosto: profundidade total"), o("Altura", "comprimento", 0.95, "Dimensões", "Estilos com encosto: altura total"),
o("Encosto_material", "material", "tecido bege", "Materiais", "Material do encosto"), o("Tecido", "material", "couro caramelo", "Materiais"), o("Estrutura", "material", "metal preto", "Materiais")],
tipos: [p("b65", "Assento a 0,65 m (balcão 0,90)", {}), p("b75", "Assento a 0,75 m (balcão 1,05)", { Altura_assento: 0.75 }), p("b45", "Assento a 0,45 m (mesa)", { Altura_assento: 0.45 }),
x("banqueta-bancada-tokstok-prosa", "b-enc", "Banqueta alta com encosto estofado — pernas de madeira com travessas", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "encosto", Tecido: "tecido bege", Encosto_material: "tecido bege", Estrutura: "madeira nogueira" }),
x("banqueta-bancada-tokstok-ares-palhinha", "b-pal", "Banqueta alta com encosto de palhinha", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "encosto", Estilo_encosto: "palha", Tecido: "tecido bege", Encosto_material: "palha natural", Estrutura: "madeira nogueira" }),
x("banqueta-bancada-tokstok-bent", "b-mol", "Banqueta alta de concha moldada — pernas dobradas e aro para os pés", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "moldada", Tecido: "metal preto", Encosto_material: "metal preto", Estrutura: "metal preto" }),
x("banqueta-bancada-tokstok-skand", "b-win", "Banqueta alta de madeira com encosto de balaústres", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "windsor", Assento_de: "madeira", Tecido: "madeira clara", Encosto_material: "madeira clara", Estrutura: "madeira clara" })],
receita: K()
});
var L = "Medidas usuais de colchão no mercado brasileiro (solteiro 88×188, casal 138×188, queen 158×198, king 193×203 cm) — conferir o fabricante do colchão comprado; não verificado em catálogo único.";
var M = { Largura_colchao: "L", Comprimento_colchao: "P" };
function N() {
var Z = "Estilo_cama = \"box\"";
return f.vestir(d.cama({ W: "se(Largura_cama > 0; Largura_cama; Largura_colchao + se(" + Z + "; 0.22; 0.06))", D: "se(Comprimento_cama > 0; Comprimento_cama; Comprimento_colchao + 0.16)", hh: "Altura_cabeceira", wc: "Largura_colchao", lc: "Comprimento_colchao", hc: "Altura_colchao", hb: "Altura_base",
trav: "Travesseiros", roupa_de: "Roupa_de_cama", com_colchao: "1 = 1", tem_bau: "Com_bau", pe_de: "Pe_da_cama", est: "Estilo_cama", cab: "Estilo_cabeceira", abas: "Estilo_cama = \"estofada\"", base: "Base", cabe: "Cabeceira", roupa: "Roupa", edr: "Edredom" }), { fontes: E(), orcamento: D, materiais: [{ uso: "Base", parametro: "Base" }, { uso: "Cabeceira", parametro: "Cabeceira" }, { uso: "Lençol e fronhas", parametro: "Roupa" }, { uso: "Edredom", parametro: "Edredom" }], medidas: {
Largura_colchao: C("catalogo", L, 0.78, 2.03), Comprimento_colchao: C("catalogo", L, 1.5, 2.13), Altura_base: C("usual", q + "; a ficha não traz", 0.2, 0.45), Altura_colchao: C("usual", q, 0.14, 0.4), Altura_cabeceira: C("catalogo", B + "; 0 = sem cabeceira", 0.8, 1.6),
Largura_cama: C("catalogo", B + "; 0 = automática", 0.9, 2.3), Comprimento_cama: C("catalogo", B + "; 0 = automático", 1.9, 2.4) } });
}
var O = function (Z, _, $, aa, ba, ca) { return x(Z, _, $, aa, ba, ca); };
y({
id: "ra-mob-cama", nome: "Cama com cabeceira e colchão", descricao: "Cama com colchão, roupa de cama (lençol, edredom dobrado no pé e travesseiros) e cabeceira. Solteiro, casal, queen e king. Os modelos de mercado mudam a estrutura: base box baú, estofada com abas, tubo de metal, plataforma flutuante e madeira com tábuas; as cotas vêm da ficha do produto.",
parametros: [o("Largura_colchao", "comprimento", 1.58, "Dimensões", "Largura do colchão. " + L), o("Comprimento_colchao", "comprimento", 1.98, "Dimensões"), o("Altura_base", "comprimento", 0.30, "Dimensões", "Altura da base box (do piso ao topo)"), o("Altura_colchao", "comprimento", 0.26, "Dimensões"),
o("Altura_cabeceira", "comprimento", 1.10, "Dimensões", "Do piso ao topo da cabeceira"), o("Travesseiros", "inteiro", 2, "Construção"),
o("Largura_cama", "comprimento", 0, "Dimensões", "Largura EXTERNA da cama (ficha). 0 = automático (colchão + 0,06 m)"), o("Comprimento_cama", "comprimento", 0, "Dimensões", "Comprimento EXTERNO da cama (ficha). 0 = automático"),
o("Estilo_cama", "texto", "box", "Construção", "box, estofada, metal, plataforma ou madeira"),
o("Estilo_cabeceira", "texto", "lisa", "Construção", "lisa, canelada, botone ou capitone (estofada); ripas, painel, espinha ou balaustre (madeira); tubo (metal)"), o("Pe_da_cama", "texto", "reto", "Construção", "reto (pé quadrado na quina) ou recuado (quadro de prancha, pé que afina para baixo); só na cama de madeira"), o("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"), o("Roupa_de_cama", "texto", "sim", "Construção", "sim ou nao (colchão à mostra)", "instancia"), o("Com_bau", "simnao", false, "Construção", "Baú sob o colchão, com tampo que levanta (box e plataforma)", "instancia"),
o("Base", "material", "tecido grafite", "Materiais"), o("Cabeceira", "material", "tecido bege", "Materiais"), o("Roupa", "material", "roupa de cama", "Materiais"), o("Edredom", "material", "manta cinza", "Materiais")],
tipos: [p("sol", "Solteiro 0,88 × 1,88", { Largura_colchao: 0.88, Comprimento_colchao: 1.88, Travesseiros: 1, Altura_cabeceira: 1.00 }, L), p("cas", "Casal 1,38 × 1,88", { Largura_colchao: 1.38, Comprimento_colchao: 1.88 }, L), p("que", "Queen 1,58 × 1,98", {}, L), p("kin", "King 1,93 × 2,03", { Largura_colchao: 1.93, Comprimento_colchao: 2.03, Travesseiros: 4 }, L),
p("que-bau", "Queen 1,58 × 1,98 — box com baú que abre", { Com_bau: true, Altura_base: 0.36 }, L + "; altura da base com baú: medida usual, conferir"),
p("que-espinha", "Queen 1,58 × 1,98 — madeira, cabeceira em espinha de peixe", { Estilo_cama: "madeira", Estilo_cabeceira: "espinha", Pe_da_cama: "recuado", Altura_base: 0.29, Altura_cabeceira: 1.4, Largura_cama: 1.69, Comprimento_cama: 2.12, Base: "madeira nogueira", Cabeceira: "madeira nogueira" }, L + "; medidas de fora: usuais, conferir"),
O("cama-casal-oppa-siena-estofada", "cas-estof", "Cama de casal estofada — base baixa sobre pés, cabeceira alta com abas", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 1.38, Comprimento_colchao: 1.88, Travesseiros: 2, Altura_base: 0.28, Estilo_cama: "estofada", Base: "tecido cinza", Cabeceira: "tecido cinza" }, "Colchão de casal 138 × 188 cm, informado na ficha; a altura da base não consta: 0,28 m, medida usual."),
O("cama-casal-tokstok-maboo-138", "cas-metal", "Cama de casal de tubo de metal — cabeceira e pé com barras", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 1.38, Comprimento_colchao: 1.88, Travesseiros: 2, Altura_base: 0.38, Estilo_cama: "metal", Estilo_cabeceira: "tubo", Base: "metal preto", Cabeceira: "metal preto" }, "Colchão de casal 138 × 188 cm (nome da ficha); a altura do estrado não consta: 0,38 m, medida usual."),
O("cama-king-abmaza-osaka-flutuante", "kin-plat", "Cama king de plataforma flutuante — base estofada sem cabeceira", { Largura_cama: "L", Comprimento_cama: "P", Altura_base: "A" }, { Largura_colchao: 1.93, Comprimento_colchao: 2.03, Travesseiros: 4, Altura_cabeceira: 0, Estilo_cama: "plataforma", Base: "linho natural", Cabeceira: "linho natural" }, "Altura total com pés de 27 cm (base 15 + pés 12), da ficha; o colchão king 193 × 203 cm é o da ficha."),
O("cama-solteiro-tokstok-vila-88", "sol-mad", "Cama de solteiro de madeira — estrado com cabeceira e peseira de tábuas", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 0.88, Comprimento_colchao: 1.88, Travesseiros: 1, Altura_base: 0.33, Estilo_cama: "madeira", Estilo_cabeceira: "ripas", Base: "madeira clara", Cabeceira: "madeira clara" }, "Colchão de solteiro 88 × 188 cm (nome da ficha); a altura do estrado não consta: 0,33 m, medida usual.")],
receita: N(), simbolo: function (Z) { var _ = Z.Estilo_cama === "box"; return d.simboloCama(Z.Largura_cama || Z.Largura_colchao + (_ ? 0.22 : 0.06), Z.Comprimento_cama || Z.Comprimento_colchao + 0.16, Z.Largura_colchao, Z.Comprimento_colchao, Z.Travesseiros, Z.Altura_cabeceira > 0); }
});
y({
id: "ra-mob-criado", moveis: true, nome: "Criado-mudo", descricao: "Criado-mudo com gavetas, nicho aberto ou porta de correr, e pés. Os modelos de mercado mudam o corpo e os pés; as cotas vêm da ficha do produto.",
parametros: [o("Largura", "comprimento", 0.50, "Dimensões", q), o("Profundidade", "comprimento", 0.40, "Dimensões"), o("Altura", "comprimento", 0.50, "Dimensões", "Em geral na altura do colchão. " + q), o("Altura_pe", "comprimento", 0.15, "Dimensões"),
o("Gavetas", "inteiro", 2, "Construção", "Estilo gavetas: 1 a 4"), o("Estilo_corpo", "texto", "gavetas", "Construção", "gavetas, gaveta_nicho, nichos ou correr"), o("Estilo_pe", "texto", "preto", "Construção", "preto, reto ou palito"),
o("Corpo", "material", "madeira nogueira", "Materiais"), o("Frente", "material", "madeira nogueira", "Materiais", "Frente das gavetas e da porta")],
tipos: [p("c50", "50 × 40 × 50", {}), p("c40", "40 × 35 × 45", { Largura: 0.40, Profundidade: 0.35, Altura: 0.45 }),
x("criado-mudo-tokstok-devon-3-gavetas", "c-3g", "Criado-mudo de três gavetas — pés baixos quadrados", { Largura: "L", Profundidade: "P", Altura: "A" }, { Gavetas: 3, Altura_pe: 0.05, Estilo_pe: "reto", Corpo: "madeira clara", Frente: "madeira clara" }, "A altura dos pés não consta da ficha: 0,05 m, medida usual."),
x("criado-mudo-tokstok-mascavo-1-gaveta", "c-gn", "Criado-mudo de uma gaveta e nicho aberto", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "gaveta_nicho", Altura_pe: 0.04, Estilo_pe: "reto", Corpo: "madeira freijo", Frente: "madeira freijo" }, "A altura dos pés não consta da ficha: 0,04 m, medida usual."),
x("criado-mudo-tokstok-palhandi-porta-correr", "c-cor", "Criado-mudo de porta de correr com palhinha e nicho", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "correr", Altura_pe: 0.08, Estilo_pe: "reto", Corpo: "madeira clara", Frente: "palha natural" }, "A altura dos pés não consta da ficha: 0,08 m, medida usual."),
x("criado-mudo-mobly-guara-nichos", "c-nic", "Criado-mudo de nichos abertos deslocados — pés altos", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "nichos", Altura_pe: 0.20, Estilo_pe: "reto", Corpo: "laca grafite", Frente: "madeira nogueira" }, "A altura dos pés não consta da ficha: 0,20 m, medida usual."),
x("criado-mudo-tokstok-lin-1-gaveta", "c-pal", "Criado-mudo de uma gaveta — pés palito abertos", { Largura: "L", Profundidade: "P", Altura: "A" }, { Gavetas: 1, Altura_pe: 0.30, Estilo_pe: "palito", Corpo: "laca branca", Frente: "laca branca" }, "A altura dos pés não consta da ficha: 0,30 m, medida usual.")],
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Altura, ca = _.Altura_pe, da = ba - ca, ea = u(_.Estilo_pe, "preto"), fa = u(_.Estilo_corpo, "gavetas");
var ga = ea === "palito" ? $ / 2 - 0.06 : $ / 2 - 0.05, ha = ea === "palito" ? 0.07 : 0.06;
[[-1, ha], [1, ha], [-1, aa - ha], [1, aa - ha]].forEach(function (pa) {
if (ea === "palito") z.barra(Z, _.Corpo, [pa[0] * (ga + 0.04), 0, pa[1] + (pa[1] > aa / 2 ? 0.03 : -0.03)], [pa[0] * ga, ca + 0.01, pa[1]], 0.014, 0.022, 8);
else if (ea === "reto") Z.caixaR(_.Corpo, pa[0] * ga, 0, pa[1], 0.04, (fa === "nichos" && pa[0] > 0 ? ca + da * 0.48 : ca) + 0.01, 0.04, 0.004, { k: 1 });
else Z.tronco(j.PRETO, pa[0] * ga, 0, pa[1], 0.035, 0.035, 0.025, 0.025, ca);
});
if (fa === "nichos") {
var ia = $ * 0.5, ja = da * 0.52;
z.carcaca(Z, _.Corpo, -$ / 2 + ia / 2, ca, aa / 2, ia, da * 0.48, aa); z.carcaca(Z, _.Frente, $ / 2 - ia / 2, ca + da - ja, aa / 2, ia, ja, aa);
return;
}
if (fa === "gaveta_nicho" || fa === "correr") z.carcaca(Z, _.Corpo, 0, ca, aa / 2 - 0.01, $, da, aa - 0.02); else Z.caixaR(_.Corpo, 0, ca, aa / 2 - 0.01, $, da, aa - 0.02, 0.006, { k: 1 });
var ka = (aa - 0.06) * 0.85;
if (fa === "gaveta_nicho") {
var la = da * 0.38;
z.gaveta(Z, "gaveta1", ka * 0.75, function () { z.porta(Z, _.Frente, 0, ca + da - la, aa - 0.02, $ - 0.03, la - 0.01, 0.02, "liso"); z.cava(Z, 0, ca + da - 0.05, aa, $ * 0.4); z.gavetaCaixa(Z, j.CLARA, 0, ca + da - la, aa - 0.02, $ - 0.03, la - 0.01, ka); });
} else if (fa === "correr") {
Z.caixa(_.Corpo, 0, ca + da * 0.5, aa / 2 - 0.01, $ - 0.04, 0.018, aa - 0.03);
z.correr(Z, "porta1", $ * 0.44, function () { Z.caixa(_.Frente, -$ * 0.22, ca + 0.02, aa - 0.015, $ * 0.5, da - 0.04, 0.02); Z.caixa(_.Corpo, -$ * 0.22, ca + 0.02, aa - 0.015 + 0.0, $ * 0.5 + 0.0, 0.025, 0.026); Z.caixa(_.Corpo, -$ * 0.22, ca + da - 0.045, aa - 0.015, $ * 0.5, 0.025, 0.026); });
} else {
var ma = Math.max(1, Math.min(4, Math.round(_.Gavetas))), na = (da - 0.04 - 0.015 * (ma - 1)) / ma;
for (var oa = 0; oa < ma; oa++) {
(function (pa, qa) {
z.gaveta(Z, "gaveta" + (qa + 1), ka * 0.75, function () { z.porta(Z, _.Frente, 0, pa, aa - 0.02, $ - 0.03, na, 0.02, "liso"); z.cava(Z, 0, pa + na - 0.03, aa, $ * 0.5); z.gavetaCaixa(Z, j.CLARA, 0, pa, aa - 0.02, $ - 0.03, na, ka); });
})(ca + 0.02 + oa * (na + 0.015), oa);
}
}
}
});
y({
id: "ra-mob-guarda-roupa", moveis: true, nome: "Guarda-roupa (portas de correr ou de abrir)", descricao: "Armário de quarto com portas de correr em trilho ou de abrir, bagageiro, gavetas na base, rodapé recuado ou pés e puxadores. Os modelos de mercado mudam a frente (friso, lisa, ripada), a base e as gavetas; as cotas vêm da ficha do produto.",
parametros: [o("Largura", "comprimento", 2.40, "Dimensões", q), o("Profundidade", "comprimento", 0.60, "Dimensões"), o("Altura", "comprimento", 2.50, "Dimensões"), o("Altura_bagageiro", "comprimento", 0.45, "Dimensões", "0 = sem bagageiro"), o("Tipo_porta", "texto", "correr", "Construção", "correr ou abrir", "instancia"), o("Portas", "inteiro", 3, "Construção", "Folhas de porta (por faixa)"),
o("Gavetas", "inteiro", 0, "Construção", "Gavetas na base (portas de abrir): 0 a 8"), o("Estilo_frente", "texto", "friso", "Construção", "friso, liso ou ripado"), o("Estilo_base", "texto", "rodape", "Construção", "rodape ou pes"), o("Altura_rodape", "comprimento", 0.08, "Dimensões", "Altura do rodapé ou dos pés"), o("Estilo_puxador", "texto", "barra", "Construção", "barra ou cava"),
o("Corpo", "material", "madeira clara", "Materiais"), o("Frente", "material", "madeira freijo", "Materiais"), o("Espelho", "simnao", true, "Construção", "Uma folha com espelho")],
tipos: [p("g240c", "2,40 m — 3 portas de correr", {}), p("g300c", "3,00 m — 4 portas de correr", { Largura: 3.00, Portas: 4 }), p("g180a", "1,80 m — 4 portas de abrir", { Largura: 1.80, Portas: 4, Tipo_porta: "abrir", Altura: 2.40 }), p("g240a", "2,40 m — 6 portas de abrir", { Tipo_porta: "abrir", Portas: 6 }),
x("guarda-roupa-pronto-tokstok-mascavo-casal-2p-correr", "g-cor", "Guarda-roupa de casal de duas portas de correr — frente de madeira sobre pés", { Largura: "L", Profundidade: ["P", -3], Altura: "A" }, { Portas: 2, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_base: "pes", Altura_rodape: 0.08, Espelho: false, Corpo: "madeira freijo", Frente: "madeira freijo" }, "A altura dos pés não consta da ficha: 0,08 m, medida usual; o corpo tem 3 cm a menos que a profundidade da ficha por causa das folhas de correr."),
x("guarda-roupa-pronto-yescasa-logan-4p", "g-4p", "Guarda-roupa de quatro portas e duas gavetas — frente lisa, puxador cava", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 4, Tipo_porta: "abrir", Gavetas: 2, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_puxador: "cava", Espelho: false, Corpo: "laca branca", Frente: "laca branca" }),
x("guarda-roupa-pronto-tokstok-wink-2p-4gav", "g-2p", "Guarda-roupa de duas portas e quatro gavetas — frente lisa", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 2, Tipo_porta: "abrir", Gavetas: 4, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_puxador: "cava", Espelho: false, Corpo: "laca branca", Frente: "laca branca" }),
x("guarda-roupa-pronto-yescasa-ripado-6p-275", "g-rip", "Guarda-roupa de seis portas e seis gavetas — frentes ripadas", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 6, Tipo_porta: "abrir", Gavetas: 6, Altura_bagageiro: 0, Estilo_frente: "ripado", Estilo_puxador: "cava", Espelho: false, Corpo: "madeira freijo", Frente: "madeira freijo" })],
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Altura, ca = _.Altura_rodape, da = 0.018, ea = Math.max(2, Math.round(_.Portas)), fa = String(_.Tipo_porta).toLowerCase() === "correr", ga = _.Altura_bagageiro;
var ha = u(_.Estilo_frente, "friso"), ia = u(_.Estilo_base, "rodape"), ja = u(_.Estilo_puxador, "barra"), ka = fa ? 0 : Math.max(0, Math.min(8, Math.round(_.Gavetas)));
if (ia === "pes") {
[-1, 1].forEach(function (La) { [0.07, aa - 0.07].forEach(function (Ma) { Z.tronco(j.PRETO, La * ($ / 2 - 0.05), 0, Ma, 0.05, 0.05, 0.04, 0.04, ca); }); });
} else Z.caixa(j.PRETO, 0, 0, aa / 2 - 0.04, $ - 0.06, ca, aa - 0.1);
Z.caixa(_.Corpo, 0, ca, aa / 2, $, ba - ca, aa - 0.02);
var la = aa - 0.02, ma = ka >= 6 ? 3 : (ka >= 4 ? 2 : (ka > 0 && $ > 1.4 ? ka : 1)), na = ka > 0 ? Math.ceil(ka / ma) : 0, oa = na * 0.2, pa = ba - ca - ga - 0.03 - oa, qa = ca + oa;
for (var ra = 0; ra < ka; ra++) {
(function (La) {
var Ma = La % ma, Na = Math.floor(La / ma), Oa = $ / ma, Pa = -$ / 2 + Oa * (Ma + 0.5), Qa = ca + 0.01 + Na * 0.2;
z.gaveta(Z, "gaveta" + (La + 1), (aa - 0.1) * 0.6, function () {
z.porta(Z, _.Frente, Pa, Qa, la, Oa - 0.01, 0.185, da, "liso");
if (ja === "cava") z.cava(Z, Pa, Qa + 0.15, la + da, Math.min(0.2, Oa * 0.5)); else z.puxador(Z, Pa, Qa + 0.1, la + da, Math.min(0.2, Oa * 0.5), false);
z.gavetaCaixa(Z, j.CLARA, Pa, Qa, la, Oa - 0.01, 0.185, aa - 0.1);
});
})(ra);
}
function sa(La, Ma, Na, Oa, Pa) {
var Qa = Math.max(3, Math.round(Na / 0.05)), Ra = Na / Qa;
for (var Sa = 0; Sa < Qa; Sa++) Z.caixa(_.Frente, La - Na / 2 + Ra * (Sa + 0.5), Ma, Pa, Ra * 0.55, Oa, 0.012);
}
if (fa) {
var ta = ($ + 0.08 * (ea - 1)) / ea;
for (var ua = 0; ua < ea; ua++) {
var va = -$ / 2 + ta / 2 + ua * ($ - ta) / (ea - 1), wa = la + 0.012 + (ua % 2) * 0.026;
var xa = (_.Espelho && ua === ea - 1) ? j.ESPELHO : _.Frente;
var ya = function () {
Z.caixaR(xa, va, ca + 0.02, wa, ta, pa - 0.02, da, 0.004, { k: 1 });
if (ja === "cava") Z.caixa(j.PRETO, va + (ua % 2 ? -1 : 1) * (ta / 2 - 0.03), ca + pa * 0.45, wa + da / 2 + 0.003, 0.012, 0.3, 0.008);
else { z.cava(Z, va + (ua % 2 ? -1 : 1) * (ta / 2 - 0.03), ca + pa * 0.5, wa + da / 2 + 0.006, 0.01); Z.caixa(j.PRETO, va + (ua % 2 ? -1 : 1) * (ta / 2 - 0.03), ca + pa * 0.45, wa + da / 2 + 0.003, 0.012, 0.3, 0.008); }
};
if (ua % 2 === 1) z.correr(Z, "folha" + (ua + 1), -($ - ta) / (ea - 1), ya); else ya();
}
Z.caixa(j.PRETO, 0, ca + pa - 0.005, la + 0.02, $, 0.02, 0.07);
} else {
var za = $ / ea;
for (var Aa = 0; Aa < ea; Aa++) {
var Ba = -$ / 2 + za * (Aa + 0.5), Ca = (_.Espelho && Aa === ea - 1) ? j.ESPELHO : _.Frente;
var Da = Aa % 2 ? -1 : 1, Ea = za - 0.006;
z.giro(Z, "porta" + (Aa + 1), Ba + Da * Ea / 2, qa + pa * 0.5, la + da / 2, Da, function () {
if (Ca === j.ESPELHO) Z.caixa(Ca, Ba, qa + 0.02, la, za - 0.006, pa - 0.02, 0.012);
else {
z.porta(Z, Ca, Ba, qa + 0.02, la, za - 0.006, pa - 0.02, da, ha === "friso" ? "friso" : "liso");
if (ha === "ripado") sa(Ba, qa + 0.04, za - 0.05, pa - 0.06, la + da);
}
if (ja === "cava") Z.caixa(j.PRETO, Ba + (Aa % 2 ? 1 : -1) * (za / 2 - 0.02), qa + pa * 0.5, la + da + 0.003, 0.012, 0.3, 0.008);
else z.puxador(Z, Ba + (Aa % 2 ? 1 : -1) * (za / 2 - 0.05), qa + pa * 0.5, la + da, 0.2, true);
});
}
}
if (ga > 0.05) { var Fa = Math.max(2, Math.round($ / 0.6)), Ga = $ / Fa; for (var Ha = 0; Ha < Fa; Ha++) { var Ia = -$ / 2 + Ga * (Ha + 0.5), Ja = Ga - 0.006, Ka = Ha % 2 ? 1 : -1; z.giro(Z, "bagageiro" + (Ha + 1), Ia + Ka * Ja / 2, ba - ga / 2, la + da / 2, Ka, function () { z.porta(Z, _.Frente, Ia, ba - ga, la, Ja, ga - 0.01, da, "liso"); z.cava(Z, Ia, ba - ga + 0.03, la + da, 0.1); }); } }
}
});
y({
id: "ra-mob-closet", moveis: true, nome: "Módulo de closet aberto (cabideiro e prateleiras)", descricao: "Módulo de closet sem portas: cabideiro de tubo (simples ou duplo), prateleiras, calceiro inclinado, maleiro com portas, gaveteiro inferior e fundo. Vários módulos lado a lado formam o closet. Os modelos de mercado mudam a divisão interna pelas alturas do guia de marcenaria.",
parametros: [o("Largura", "comprimento", 1.20, "Dimensões", q), o("Profundidade", "comprimento", 0.55, "Dimensões"), o("Altura", "comprimento", 2.40, "Dimensões"), o("Prateleiras", "inteiro", 4, "Construção"), o("Gavetas", "inteiro", 2, "Construção"), o("Cabideiro_altura", "comprimento", 1.75, "Construção", "Do piso ao eixo do tubo"),
o("Cabideiro_altura2", "comprimento", 0, "Construção", "Do piso ao eixo do segundo tubo (cabideiro duplo). 0 = um só"), o("Altura_maleiro", "comprimento", 0, "Construção", "Altura do maleiro no topo, com duas portas. 0 = sem"), o("Altura_calceiro", "comprimento", 0, "Construção", "Altura do calceiro na base (prateleiras inclinadas). 0 = sem"),
o("Corpo", "material", "madeira clara", "Materiais"), o("Gaveta", "material", "madeira freijo", "Materiais"), o("Tubo", "material", "inox", "Materiais")],
tipos: [p("c120", "1,20 m", {}), p("c90", "0,90 m", { Largura: 0.90 }), p("c60", "0,60 m", { Largura: 0.60, Prateleiras: 5, Gavetas: 0 }),
x("arauco-guia-closet", "c-duplo", "Closet aberto de cabideiro duplo — camisas, blusas e jaquetas", { Profundidade: "P" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 1.04, Cabideiro_altura2: 1.99 }, "Peça pendurada de 90 a 110 cm: vão de 0,90 m (limite inferior da faixa) para caberem dois tubos em 2,40 m; tubos a 1,04 m e 1,99 m do piso (piso do vão 0,088 m + 0,90 m + 0,05 m de folga)."),
x("arauco-guia-closet", "c-longo", "Closet aberto de cabideiro longo — vestidos e casacos longos, com maleiro", { Profundidade: "P", Altura_maleiro: "maleiro" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 1.74 }, "Peça pendurada de 140 a 160 cm: vão de 1,60 m (limite superior da faixa); tubo a 1,74 m do piso (0,088 m + 1,60 m + 0,05 m). Maleiro de 45 cm no topo."),
x("arauco-guia-closet", "c-calc", "Closet aberto com calceiro e cabideiro de casacos e saias", { Profundidade: "P", Altura_calceiro: "calceiro" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 2.11 }, "Calceiro de 75 cm na base; casacos e saias de 120 cm; tubo a 2,11 m do piso (0,088 m + 0,75 m + 0,018 m + 1,20 m + 0,05 m).")],
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Altura, ca = 0.018, da = Math.round(_.Gavetas), ea = Math.round(_.Prateleiras), fa = 0.07, ga = _.Altura_calceiro, ha = _.Altura_maleiro;
Z.caixa(_.Corpo, -$ / 2 + ca / 2, 0, aa / 2, ca, ba, aa); Z.caixa(_.Corpo, $ / 2 - ca / 2, 0, aa / 2, ca, ba, aa);
Z.caixa(_.Corpo, 0, 0, 0.005, $, ba, 0.01);
Z.caixa(_.Corpo, 0, ba - ca, aa / 2, $ - 2 * ca, ca, aa); Z.caixa(j.PRETO, 0, 0, aa / 2 - 0.03, $ - 2 * ca, fa, aa - 0.06); Z.caixa(_.Corpo, 0, fa, aa / 2, $ - 2 * ca, ca, aa);
var ia = 0.16, ja = fa + ca;
for (var ka = 0; ka < da; ka++) {
(function (ua, va) { z.gaveta(Z, "gaveta" + (va + 1), (aa - 0.1) * 0.7, function () { z.porta(Z, _.Gaveta, 0, ua, aa - 0.01, $ - 2 * ca - 0.01, ia - 0.01, 0.02, "liso"); z.cava(Z, 0, ua + ia - 0.035, aa + 0.01, 0.15); z.gavetaCaixa(Z, _.Gaveta, 0, ua, aa - 0.01, $ - 2 * ca - 0.01, ia - 0.01, aa - 0.1); }); })(ja, ka);
ja += ia;
}
function la(ua) {
Z.cilH(_.Tubo, 0, ua, aa / 2, 0.015, $ - 2 * ca, "x", { seg: 10 });
[-1, 1].forEach(function (va) { Z.caixa(j.INOX, va * ($ / 2 - ca - 0.02), ua - 0.025, aa / 2, 0.04, 0.05, 0.05); });
}
la(_.Cabideiro_altura);
if (_.Cabideiro_altura2 > 0) la(_.Cabideiro_altura2);
for (var ma = 0; ma < ea; ma++) { var na = ba - ca - 0.30 - ma * 0.30; if (na > _.Cabideiro_altura + 0.05) Z.caixa(_.Corpo, 0, na, aa / 2, $ - 2 * ca, ca, aa - 0.02); }
if (da > 0) Z.caixa(_.Corpo, 0, Math.max(fa + ca + da * ia + 0.30, 1.0), aa / 2, $ - 2 * ca, ca, aa - 0.02);
if (ga > 0) {
var oa = Math.max(2, Math.round(ga / 0.15)), pa = fa + ca;
for (var qa = 0; qa < oa; qa++) {
var ra = pa + 0.05 + qa * (ga - 0.06) / oa;
Z.caixa(_.Corpo, 0, ra, aa / 2 - 0.01, $ - 2 * ca, 0.014, aa - 0.06, { rotX: -7 });
Z.caixa(j.INOX, 0, ra + 0.035, aa - 0.04, $ - 2 * ca - 0.02, 0.012, 0.012);
}
Z.caixa(_.Corpo, 0, pa + ga, aa / 2, $ - 2 * ca, ca, aa - 0.02);
}
if (ha > 0.05) {
var sa = ba - ca - ha, ta = ($ - 2 * ca) / 2;
Z.caixa(_.Corpo, 0, sa, aa / 2, $ - 2 * ca, ca, aa - 0.02);
[-1, 1].forEach(function (ua, va) {
z.giro(Z, "maleiro" + (va + 1), ua * ($ / 2 - ca) , sa + ca + (ha - ca) / 2, aa + 0.009, ua, function () { z.porta(Z, _.Gaveta, ua * ta / 2, sa + ca, aa, ta - 0.006, ha - ca - ca, 0.018, "liso"); z.cava(Z, ua * 0.04, sa + ca + 0.05, aa + 0.018, 0.1); });
});
}
}
});
z.cadeiraEscritorio = function (Z, _) {
var $ = 0.47;
for (var aa = 0; aa < 5; aa++) { var ba = aa * 72 * Math.PI / 180; Z.caixaR(j.PRETO, Math.cos(ba) * 0.14, 0.05, Math.sin(ba) * 0.14, 0.30, 0.025, 0.045, 0.01, { k: 1, rotY: -aa * 72 }); Z.cil(j.PRETO, Math.cos(ba) * 0.27, 0.0, Math.sin(ba) * 0.27, 0.025, 0.045, { seg: 8 }); }
Z.cil(j.CROMO, 0, 0.06, 0, 0.025, $ - 0.12, { seg: 10 });
Z.caixaR(_, 0, $ - 0.07, 0, 0.50, 0.08, 0.48, 0.03);
Z.caixaR(_, 0, $ + 0.01, -0.22, 0.46, 0.52, 0.07, 0.03, { rotX: -6 });
[-1, 1].forEach(function (ca) { Z.caixaR(j.PRETO, ca * 0.27, $ + 0.08, -0.02, 0.04, 0.03, 0.26, 0.012, { k: 1 }); Z.caixa(j.PRETO, ca * 0.27, $ - 0.04, -0.02, 0.025, 0.12, 0.025); });
};
y({
id: "ra-mob-escrivaninha", moveis: true, nome: "Escrivaninha com cadeira", descricao: "Mesa de trabalho com tampo de madeira, gaveteiro suspenso ou módulo aberto e cadeira de escritório giratória com base estrela. A cadeira fica a 0,25 m da borda. Os modelos de mercado mudam os pés (painéis, tambores, cavaletes, quadro em U) e o gaveteiro; as cotas vêm da ficha do produto.",
parametros: [o("Largura", "comprimento", 1.40, "Dimensões", q), o("Profundidade", "comprimento", 0.60, "Dimensões"), o("Altura", "comprimento", 0.75, "Dimensões", "Altura usual de mesa de trabalho"), o("Com_cadeira", "simnao", true, "Construção"),
o("Espessura_tampo", "comprimento", 0.03, "Dimensões"), o("Estilo_pe", "texto", "paineis", "Construção", "paineis, tambor, cavalete ou u"), o("Gaveteiro", "texto", "gavetas", "Construção", "gavetas, prateleiras ou nenhum"), o("Formato_tampo", "texto", "retangular", "Dimensões", "retangular ou estadio"), o("Gaveta_central", "simnao", false, "Construção", "Gaveta rasa sob o tampo, no centro"),
o("Tampo", "material", "madeira nogueira", "Materiais"), o("Estrutura", "material", "metal preto", "Materiais"), o("Tecido", "material", "tecido grafite", "Materiais", "Estofado da cadeira")],
tipos: [p("e140", "1,40 × 0,60", {}), p("e120", "1,20 × 0,60", { Largura: 1.20 }), p("e160", "1,60 × 0,70", { Largura: 1.60, Profundidade: 0.70 }),
x("escrivaninha-tokstok-allure-170x72", "e-tamb", "Escrivaninha de tampo estádio sobre dois tambores, com gaveta rasa", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_pe: "tambor", Gaveteiro: "nenhum", Formato_tampo: "estadio", Gaveta_central: true, Tampo: "madeira freijo", Estrutura: "madeira freijo" }),
x("escrivaninha-tokstok-avril-110x55", "e-cav", "Escrivaninha de tampo claro sobre cavaletes em A", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_pe: "cavalete", Gaveteiro: "nenhum", Tampo: "laca branca", Estrutura: "madeira clara" }),
x("escrivaninha-tokstok-niara-140x60", "e-u", "Escrivaninha de tampo maciço — quadro de metal em U e gaveteiro suspenso", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_pe: "u", Gaveteiro: "gavetas", Espessura_tampo: 0.05, Tampo: "madeira escura", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,05 m, medida usual."),
x("escrivaninha-tokstok-simple-90x45", "e-pre", "Escrivaninha compacta — quadro de metal em U e módulo aberto", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_pe: "u", Gaveteiro: "prateleiras", Espessura_tampo: 0.025, Tampo: "laca grafite", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,025 m, medida usual.")],
gerar: function (Z, _) {
var $ = _.Largura, aa = _.Profundidade, ba = _.Altura, ca = _.Espessura_tampo, da = u(_.Estilo_pe, "paineis"), ea = u(_.Gaveteiro, "gavetas"), fa = ba - ca;
if (u(_.Formato_tampo, "retangular") === "estadio") Z.prisma(_.Tampo, 0, fa, aa / 2, c.contornoRR($, aa, aa / 2 - 0.002, 6), ca);
else Z.caixaR(_.Tampo, 0, fa, aa / 2, $, ca, aa, Math.min(0.005, ca / 2.5), { k: 1 });
if (da === "paineis") {
Z.caixa(_.Estrutura, -$ / 2 + 0.03, 0, aa / 2, 0.03, fa, aa - 0.08); Z.caixa(_.Estrutura, $ / 2 - 0.03, 0, aa / 2, 0.03, fa, aa - 0.08);
Z.caixa(_.Estrutura, 0, fa - 0.25, 0.05, $ - 0.1, 0.20, 0.015);
} else if (da === "tambor") {
var ga = Math.min(0.14, aa * 0.2);
[-1, 1].forEach(function (la) { Z.prisma(_.Estrutura, la * ($ / 2 - 0.3), 0, aa / 2, c.contornoElipse(ga, ga, 28), fa); });
} else if (da === "cavalete") {
[-1, 1].forEach(function (la) {
var ma = la * ($ / 2 - 0.16);
z.barra(Z, _.Estrutura, [ma - 0.12, 0, aa / 2], [ma, fa - 0.01, aa / 2], 0.02, 0.02, 8); z.barra(Z, _.Estrutura, [ma + 0.12, 0, aa / 2], [ma, fa - 0.01, aa / 2], 0.02, 0.02, 8);
});
Z.caixa(_.Estrutura, 0, 0.12, aa / 2, $ - 0.2, 0.03, 0.03);
} else {
var ha = -($ / 2 - 0.05);
[0.04, aa - 0.04].forEach(function (la) { Z.caixa(_.Estrutura, ha, 0, la, 0.03, fa, 0.03); });
Z.caixa(_.Estrutura, ha, 0, aa / 2, 0.03, 0.03, aa - 0.04);
}
if (_.Gaveta_central) z.gaveta(Z, "gaveta0", (aa - 0.2) * 0.7, function () { z.porta(Z, _.Tampo, 0, fa - 0.075, aa - 0.1, $ * 0.3, 0.07, 0.016, "liso"); z.gavetaCaixa(Z, j.CLARA, 0, fa - 0.075, aa - 0.1, $ * 0.3, 0.07, aa - 0.25); });
if (ea === "gavetas") {
var ia = $ / 2 - 0.30;
if (da === "u") ia = $ / 2 - 0.22;
Z.caixaR(j.CLARA, ia, fa - 0.42, aa / 2, 0.40, 0.40, aa - 0.12, 0.005, { k: 1 });
[0, 1].forEach(function (la) {
z.gaveta(Z, "gaveta" + (la + 1), (aa - 0.2) * 0.7, function () { z.porta(Z, j.FREIJO, ia, fa - 0.41 + la * 0.19, aa - 0.06 + 0.01, 0.38, 0.18, 0.016, "liso"); z.cava(Z, ia, fa - 0.41 + la * 0.19 + 0.14, aa - 0.06 + 0.026, 0.14); z.gavetaCaixa(Z, j.CLARA, ia, fa - 0.41 + la * 0.19, aa - 0.05, 0.38, 0.18, aa - 0.2); });
});
} else if (ea === "prateleiras") {
var ja = Math.min(0.36, $ * 0.4), ka = $ / 2 - 0.02 - ja / 2;
[-1, 1].forEach(function (la) { Z.caixa(_.Tampo, ka + la * (ja / 2 - 0.009), 0, aa / 2, 0.018, fa, aa - 0.02); });
[0.02, fa * 0.5, fa - 0.02].forEach(function (la) { Z.caixa(_.Tampo, ka, la - (la > fa * 0.9 ? 0.016 : 0.0), aa / 2, ja - 0.036, 0.018, aa - 0.02); });
Z.caixa(_.Tampo, ka, 0, 0.01, ja - 0.036, fa, 0.01);
}
if (_.Com_cadeira) Z.grupo(-0.15, 0, aa + 0.28, 180, function (la) { z.cadeiraEscritorio(la, _.Tecido); });
}
});
function P(Z, _) { var $ = n[Z.id] ? Z.id : (Z.mob && n[Z.mob] ? Z.mob : null); if (!$) return null; try { return n[$](_); } catch (aa) { return null; } }
function Q(Z, _, $, aa) {
var ba = m[Z.mob || Z.id];
if (!ba) {
var ca = null; l.forEach(function (oa) { if (oa.id === (Z.mob || Z.id) && oa.solidos) ca = oa; });
if (ca) {
var da = R(ca), ea = {}, fa, ga = ($ && $.$tipo) || {}; da.parametros.forEach(function (oa) { var pa = (aa.valores || {})[oa.nome]; if (pa === undefined && ga[oa.nome] !== undefined) pa = ga[oa.nome]; if (pa !== undefined && !oa.formula) { ea[oa.nome] = pa; oa.escopo = "tipo"; } });
da.tipos = [{ id: "copia", nome: Z.nome, valores: ea }]; fa = a.Familia.avaliar(da, "copia", {});
if (!fa.ok) { aa.ok = false; aa.erros = (aa.erros || []).concat(fa.erros); return aa; }
["solidos", "caixa", "partesMoveis", "errosPartes", "estadoPartes", "simboloPlanta", "valores"].forEach(function (oa) { if (fa[oa] !== undefined) aa[oa] = fa[oa]; });
return aa;
}
}
if (!ba || !c) { aa.ok = false; aa.erros = (aa.erros || []).concat(["o gerador de mobiliário \"" + (Z.mob || Z.id) + "\" não carregou"]); return aa; }
var ha = c.cena(), ia = aa.valores || {};
var ja = null;
for (var ka = 0; ka < l.length; ka++) if (l[ka].id === (Z.mob || Z.id)) { ja = l[ka]; break; }
var la = $ && $.$tipo ? $.$tipo : null;
if (ja) (ja.parametros || []).forEach(function (oa) {
if (oa.formula || ia[oa.nome] !== undefined) return;
if (la && la[oa.nome] !== undefined) ia[oa.nome] = oa.tipoDado === "simnao" ? (la[oa.nome] === true || la[oa.nome] === 1 || la[oa.nome] === "1" || la[oa.nome] === "sim" || la[oa.nome] === "true") : la[oa.nome];
else if (oa.valor !== undefined) ia[oa.nome] = oa.valor;
});
try { ba(ha, ia); } catch (oa) { aa.ok = false; aa.erros = (aa.erros || []).concat(["mobiliário \"" + Z.nome + "\": " + oa.message]); return aa; }
if (ha.avisos && ha.avisos.length) aa.avisos = (aa.avisos || []).concat(ha.avisos);
if (typeof ha.quantidade === "number" && isFinite(ha.quantidade) && aa.quantitativo) aa.quantitativo.quantidade = ha.quantidade;
aa.solidos = ha.solidos(Z.id.replace(/^ra-/, "") + ":");
aa.caixa = ha.env ? { x0: ha.env.x0, y0: ha.env.y0, z0: ha.env.z0, x1: ha.env.x1, y1: ha.env.y1, z1: ha.env.z1 } : null;
aa.mob = { triangulos: ha.triangulos(), pecas: aa.solidos.length };
aa.partesMoveis = ha.partes.slice(); aa.errosPartes = ha.errosPartes.slice();
if (g && ha.partes.length) {
var ma = g.checar(ha.partes, aa.caixa);
aa.errosPartes = aa.errosPartes.concat(ma.erros);
}
if (g) aa.estadoPartes = { fracao: typeof ha.estado === "number" ? ha.estado : g.fracaoDe(ia, $) };
if (aa.errosPartes.length) { aa.ok = false; aa.erros = (aa.erros || []).concat(aa.errosPartes); }
var na = n[Z.id] ? Z.id : (Z.mob && n[Z.mob] ? Z.mob : null);
if (na) { try { aa.simboloPlanta = n[na](ia); } catch (oa) { } }
return aa;
}
function R(Z) { return JSON.parse(JSON.stringify(Z)); }
function S(Z, _) {
var $ = null, aa = m[Z]; l.forEach(function (ca) { if (ca.id === Z) $ = ca; });
if (!$) throw new Error("família \"" + Z + "\" não existe para receber tipos novos");
function ba(ca, da, ea) { if (ca.some(function (fa) { return fa[da] === ea[da]; })) throw new Error(Z + ": \"" + ea[da] + "\" já existe"); ca.push(ea); }
(_.parametros || []).forEach(function (ca) { ba($.parametros, "nome", ca); });
(_.tipos || []).forEach(function (ca) { ba($.tipos, "id", ca); });
if (_.gerar) m[Z] = function (ca, da) { return _.quando(da) ? _.gerar(ca, da) : aa(ca, da); };
return $;
}
function T() {
var Z = a.FamiliasRA || b("FamiliasRA", "familiasra.js");
if (Z && Z.registrar) Z.registrar(R(l));
}
var U = { "madeira nogueira": "#6b4a32", "madeira clara": "#b58a55", "madeira escura": "#3b2a20", "madeira deck": "#6a3d25", "madeira freijo": "#a27240", "laca branca": "#f2f2ef", "laca grafite": "#3a3d40",
"metal preto": "#1f2023", "inox": "#d0d4d8", "metal cromado": "#cfd3d8", "latão": "#b89b47", "marmore branco": "#ece9e4", "quartzo branco": "#e9e8e4", "granito preto": "#1d1e20", "vidro": "#9fd3f0", "espelho": "#c9d3d8", "vidro fume": "#4a5560",
"louça branca": "#f4f4f2", "tela preta": "#0b0c0e", "couro caramelo": "#9a5f34", "colchao": "#e9e5dc", "roupa de cama": "#e2ded4", "manta cinza": "#9a9a98", "cimento queimado": "#9b9a96", "tijolo refratario": "#c79a6a", "tijolinho aparente": "#b5683f", "tijolinho escuro": "#5d4a40",
"pedra cinza": "#8a8d8f", "acrilico branco": "#f7f7f5", "borracha preta": "#1a1a1a", "linho natural": "#cdbfa6", "terra": "#5a4332", "ceramica terracota": "#b5623c", "tecido cinza": "#777a7e", "tecido bege": "#b09b7e",
"tecido grafite": "#35383c", "tecido verde": "#5a7058", "tecido terracota": "#b4603f", "tecido azul": "#4a6a8a", "tronco palmeira": "#6a5238", "casca de arvore": "#7b6a5a", "folha verde escura": "#2f5a2e", "folha verde": "#4a7f35",
"palha natural": "#c9b17f", "pintura automotiva branca": "#eeeeec", "pintura automotiva prata": "#b9bdc2", "pintura automotiva grafite": "#4a4e54", "pintura automotiva preta": "#141518", "pintura automotiva vermelha": "#9e1b1b", "pintura automotiva azul": "#1f3f6e", "pneu": "#1b1c1e", "roda de liga": "#b8bcc1", "farol": "#dfe6ec", "lanterna vermelha": "#a0161a", "plástico preto": "#232427", "vidro automotivo": "#1c242c", "placa branca": "#f2f2ee", "folha verde clara": "#7fae4a", "folha variegada": "#6f9a48", "flor amarela": "#f2c53a", "flor rosa": "#e58aa6", "flor lilas": "#b48ad2", "flor azul": "#6f7fd8", "flor branca": "#f4f2ee", "grama esmeralda": "#3f7d2b", "grama amendoim": "#5f9b35", "seixo": "#d8d0c0" };
var V = {};
function W(Z, _) {
var $ = null, aa, ba = a.Familia;
for (aa = 0; aa < l.length; aa++) if (l[aa].id === Z) $ = l[aa];
if (!$ || !ba || !c || !a.document) return "";
var ca = _ || ($.tipos[0] || {}).id, da = Z + "|" + ca;
if (V[da] != null) return V[da];
var ea = ba.avaliar($, ca, {});
V[da] = ea && ea.ok ? c.miniatura(ea.solidos, 96, function (fa) { return U[String(fa).toLowerCase()] || "#9a9a9a"; }) : "";
return V[da];
}
function X(Z) {
var _ = [], $, aa;
function ba(wa, xa, ya, za) { _.push(wa, xa, ya, za); }
function ca(wa) { for (var xa = 0; xa + 1 < wa.length; xa++) ba(wa[xa][0], wa[xa][1], wa[xa + 1][0], wa[xa + 1][1]); }
((Z && Z.copa) || []).forEach(function (wa) {
var xa = wa.r, ya = wa.estilo || "arvore", za, Aa = [];
if (ya === "palmeira") {
za = i(Math.round(xa * 9), 8, 18);
for ($ = 0; $ < za; $++) {
var Ba = Math.PI * 2 * $ / za, Ca = Math.cos(Ba), Da = Math.sin(Ba);
ba(wa.x + Ca * xa * 0.12, wa.z + Da * xa * 0.12, wa.x + Ca * xa, wa.z + Da * xa);
var Ea = wa.x + Ca * xa * 0.62, Fa = wa.z + Da * xa * 0.62;
ba(Ea, Fa, Ea + Math.cos(Ba + 0.55) * xa * 0.3, Fa + Math.sin(Ba + 0.55) * xa * 0.3); ba(Ea, Fa, Ea + Math.cos(Ba - 0.55) * xa * 0.3, Fa + Math.sin(Ba - 0.55) * xa * 0.3);
}
return;
}
za = ya === "arbusto" ? i(Math.round(xa * 22), 12, 36) : i(Math.round(xa * 9), 10, 22);
var Ga = ya === "arbusto" ? 0.07 : 0.1, Ha = za * 5;
for ($ = 0; $ <= Ha; $++) { var Ia = Math.PI * 2 * $ / Ha, Ja = xa * (1 + Ga * Math.cos(Ia * za)) * 0.96; Aa.push([wa.x + Math.cos(Ia) * Ja, wa.z + Math.sin(Ia) * Ja]); }
ca(Aa);
if (ya === "arvore") { var Ka = []; for ($ = 0; $ <= 24; $++) { var La = Math.PI * 2 * $ / 24; Ka.push([wa.x + Math.cos(La) * xa * 0.55, wa.z + Math.sin(La) * xa * 0.55]); } ca(Ka); }
});
((Z && Z.tronco) || []).forEach(function (wa) {
var xa = []; for ($ = 0; $ <= 14; $++) { var ya = Math.PI * 2 * $ / 14; xa.push([wa.x + Math.cos(ya) * wa.r, wa.z + Math.sin(ya) * wa.r]); }
ca(xa); ba(wa.x - wa.r * 1.7, wa.z, wa.x + wa.r * 1.7, wa.z); ba(wa.x, wa.z - wa.r * 1.7, wa.x, wa.z + wa.r * 1.7);
});
if (Z && Z.linhas) for (aa = 0; aa + 3 < Z.linhas.length; aa += 4) ba(Z.linhas[aa], Z.linhas[aa + 1], Z.linhas[aa + 2], Z.linhas[aa + 3]);
var da = Z && Z.faixa;
if (da) {
var ea = da.larg / 2, fa = da.prof / 2, ga = da.x - ea, ha = da.x + ea, ia = da.z - fa, ja = da.z + fa;
ca([[ga, ia], [ha, ia], [ha, ja], [ga, ja], [ga, ia]]);
if (da.trama) {
var ka = da.passo || 0.28;
for (var la = -(ea + fa) + ka / 2; la < ea + fa; la += ka) { var ma = Math.max(-ea, la - fa), na = Math.min(ea, la + fa); if (na - ma > 0.02) ba(da.x + ma, da.z + la - ma, da.x + na, da.z + la - na); }
if (da.trama === "cruzada") for (var oa = -(ea + fa) + ka / 2; oa < ea + fa; oa += ka) { var pa = Math.max(-ea, -oa - fa), qa = Math.min(ea, -oa + fa); if (qa - pa > 0.02) ba(da.x + pa, da.z + oa + pa, da.x + qa, da.z + oa + qa); }
}
if (da.pontos) {
var ra = c.sorteio(5), sa = i(Math.round(da.larg * da.prof * 18), 10, 140);
for (aa = 0; aa < sa; aa++) { var ta = da.x + ra.entre(-ea + 0.04, ea - 0.04), ua = da.z + ra.entre(-fa + 0.04, fa - 0.04), va = 0.025; ba(ta - va, ua, ta, ua - va); ba(ta, ua - va, ta + va, ua); ba(ta + va, ua, ta, ua + va); ba(ta, ua + va, ta - va, ua); }
}
}
return _;
}
var Y = {
linhasPlanta: X,
fichas: function () { return R(v); },
miniatura: W, CORES: U,
lista: function () { return R(l); }, obter: function (Z) { for (var _ = 0; _ < l.length; _++) if (l[_].id === Z) return R(l[_]); return null; },
completar: Q, simboloDe: P, gerador: function (Z) { return m[Z] || null; }, def: y, ampliar: S, H: z, MAT: j, P: o, T: p, registrar: T, TECIDOS: k,
ids: function () { return l.map(function (Z) { return Z.id; }); }
};
a.FamiliasMob = Y;
T();
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
