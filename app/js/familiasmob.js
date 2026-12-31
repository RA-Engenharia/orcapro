/*RA:6879e1957ed17eeff982038249ab3df2:f4e9496fcda8145cbfdcd73273132a07*/
(function (a) {
"use strict";
function b(P, Q) {
if (a[P]) return a[P];
if (typeof require === "function") { try { return require("./" + Q); } catch (R) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = b("PartesMoveis", "partesmoveis.js");
function e(P, Q) { return typeof P === "number" && isFinite(P) ? P : Q; }
function f(P, Q, R) { return P < Q ? Q : (P > R ? R : P); }
var g = {
NOZ: "madeira nogueira", CLARA: "madeira clara", ESC: "madeira escura", DECK: "madeira deck", FREIJO: "madeira freijo",
LACA: "laca branca", GRAFITE: "laca grafite", PRETO: "metal preto", INOX: "inox", CROMO: "metal cromado", LATAO: "latão",
MARMORE: "marmore branco", QUARTZO: "quartzo branco", GRANITO: "granito preto", VIDRO: "vidro", ESPELHO: "espelho", FUME: "vidro fume",
LOUCA: "louça branca", TELA: "tela preta", COURO: "couro caramelo", COLCHAO: "colchao", ROUPA: "roupa de cama", MANTA: "manta cinza",
CONCRETO: "cimento queimado", TIJOLO: "tijolo refratario", PEDRA: "pedra cinza", ACRILICO: "acrilico branco", BORRACHA: "borracha preta",
PALHA: "palha natural", LINHO: "linho natural", TERRA: "terra", CERAMICA: "ceramica terracota"
};
var h = ["tecido cinza", "tecido bege", "tecido grafite", "tecido verde", "tecido terracota", "tecido azul", "linho natural", "couro caramelo"];
var i = [], j = {}, k = {};
function l(P, Q, R, S, T, U) {
var V = { nome: P, tipoDado: Q, escopo: U || "tipo", valor: R, grupo: S || "Dimensões" };
if (T) V.descricao = T;
return V;
}
function m(P, Q, R, S) { var T = { id: P, nome: Q, valores: R || {} }; if (S) T.fonte = S; return T; }
var n = "Medida usual de mercado — conferir o modelo comprado.";
var o = " Origem: no piso, no meio da largura, com o FUNDO em Z = 0 (encostar na parede) e a frente em +Z.";
var p = " Origem: no piso, no centro da peça.";
var q = " Mobiliário não tem composição SINAPI: orçar à parte (quantitativo em unidade).";
function r(P, Q) { return String(P == null || P === "" ? Q : P).toLowerCase(); }
var s = {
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
function t(P) { return Math.round(P * 10) / 1000; }
function u(P, Q, R, S, T, U) {
var V = s[P]; if (!V) throw new Error("ficha de mobiliário inexistente: " + P);
var W = { L: V[3], P: V[4], A: V[5] }, X = V[6] || {}, Y = {}, Z = [];
Object.keys(S || {}).forEach(function ($) {
var aa = S[$], ba = 0, ca; if (Array.isArray(aa)) { ba = aa[1]; aa = aa[0]; } ca = W[aa] != null ? W[aa] : X[aa];
if (typeof ca !== "number" || !(ca > 0)) throw new Error("a ficha " + P + " não traz \"" + aa + "\" (parâmetro " + $ + ")");
Y[$] = t(ca + ba);
});
Object.keys(T || {}).forEach(function ($) { Y[$] = T[$]; });
["L", "P", "A"].forEach(function ($) { if (W[$] > 0) Z.push(W[$]); });
var _ = m(Q, R, Y, "Ficha pública de " + V[0] + ", consultada em " + V[2] + (Z.length ? " (" + Z.join(" × ") + " cm)" : "") + ": " + V[1] + (U ? ". " + U : ""));
_.ficha = P;
return _;
}
function v(P) {
var Q = {
id: P.id, previa: "modelador", nome: P.nome, categoria: P.categoria || "mobiliario", hospedagem: "livre", geometria: "mob", mob: P.id, disciplina: "mobiliario",
descricao: P.descricao + (P.semOrigem ? "" : (P.centro ? p : o)) + q,
parametros: P.parametros, tipos: P.tipos,
quantitativo: { unidade: P.unidade || "un", quantidade: P.quantidade || "1", codigo: "", fonte: "", descricao: (P.quantDesc || P.nome) + " (orçar à parte)" }
};
if (P.fonteGeral) Q.fonteMedidas = P.fonteGeral;
if (P.servicos) Q.servicos = P.servicos;
if (P.moveis && d) Q.parametros = Q.parametros.concat(d.parametrosEstado());
i.push(Q); j[P.id] = P.gerar; if (P.simbolo) k[P.id] = P.simbolo;
return Q;
}
var w = {};
w.porta = function (P, Q, R, S, T, U, V, W, X) {
if (X === "friso" && U > 0.2 && V > 0.2) {
var Y = Math.min(0.06, U / 5), Z = W * 0.55;
P.caixa(Q, R, S, T, U, V, Z);
P.caixa(Q, R, S, T + Z * 0.0, U, Y, W); P.caixa(Q, R, S + V - Y, T, U, Y, W);
P.caixa(Q, R - U / 2 + Y / 2, S + Y, T, Y, V - 2 * Y, W); P.caixa(Q, R + U / 2 - Y / 2, S + Y, T, Y, V - 2 * Y, W);
} else P.caixaR(Q, R, S, T, U, V, W, Math.min(0.006, W / 2.5), { k: 1 });
};
w.puxador = function (P, Q, R, S, T, U, V) {
V = V || g.PRETO;
if (U) { P.cil(V, Q, R - T / 2, S + 0.03, 0.008, T, { seg: 8 }); P.cil(V, Q, R - T / 2 + 0.03, S, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); P.cil(V, Q, R + T / 2 - 0.03, S, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); }
else { P.cilH(V, Q, R, S + 0.03, 0.008, T, "x", { seg: 8 }); P.cilH(V, Q - T / 2 + 0.03, R, S + 0.015, 0.005, 0.03, "z", { seg: 6 }); P.cilH(V, Q + T / 2 - 0.03, R, S + 0.015, 0.005, 0.03, "z", { seg: 6 }); }
};
w.cava = function (P, Q, R, S, T, U) { P.caixa(U || g.PRETO, Q, R, S, T, 0.012, 0.012); };
w.giro = function (P, Q, R, S, T, U, V, W) { P.parte(Q, { tipo: "giro", eixo: [R, S, T], angulo: W || 105, sentido: U < 0 ? -1 : 1 }, V); };
w.gaveta = function (P, Q, R, S) { P.parte(Q, { tipo: "gaveta", vetor: [0, 0, 1], curso: R }, S); };
w.correr = function (P, Q, R, S) { P.parte(Q, { tipo: "correr", vetor: [R < 0 ? -1 : 1, 0, 0], curso: Math.abs(R) }, S); };
w.gavetaCaixa = function (P, Q, R, S, T, U, V, W) {
var X = 0.012, Y = Math.max(0.05, U - 0.05), Z = Math.max(0.04, V - 0.05), _ = Math.max(0.08, W);
P.caixa(Q, R, S + 0.02, T - _ / 2, Y, X, _);
P.caixa(Q, R - Y / 2 + X / 2, S + 0.02, T - _ / 2, X, Z, _); P.caixa(Q, R + Y / 2 - X / 2, S + 0.02, T - _ / 2, X, Z, _);
P.caixa(Q, R, S + 0.02, T - _ + X / 2, Y, Z, X);
};
w.pe = function (P, Q, R, S, T, U, V, W, X) { P.tronco(Q, R, 0, S, V, V, U, U, T, { rotX: W, rotZ: X }); };
w.almofada = function (P, Q, R, S, T, U, V, W) { P.caixaR(Q, R, S, T, U, U, U * 0.28, U * 0.12, { k: 2, rotY: V || 0, rotX: W == null ? -12 : W }); };
w.barra = function (P, Q, R, S, T, U, V) {
var W = S[0] - R[0], X = S[1] - R[1], Y = S[2] - R[2], Z = Math.sqrt(W * W + X * X + Y * Y), _;
if (Z < 1e-4) return;
if (X < 0) { _ = R; R = S; S = _; W = -W; X = -X; Y = -Y; var $ = T; T = U == null ? T : U; U = $; }
P.cil(Q, R[0], R[1], R[2], T, Z, { r2: U == null ? T : U, rotZ: -Math.asin(f(W / Z, -1, 1)) * 180 / Math.PI, rotX: Math.atan2(Y, X) * 180 / Math.PI, seg: V || 8 });
};
w.cadeiraJantar = function (P, Q, R) {
var S = 0.46, T = 0.46;
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (U) { P.tronco(R, U[0] * (S / 2 - 0.03), 0, U[1] * (S / 2 - 0.03), 0.045, 0.045, 0.03, 0.03, T - 0.07, { rotX: U[1] * -4, rotZ: U[0] * 4 }); });
P.caixa(R, 0, T - 0.07, 0, S, 0.035, S);
P.caixaR(Q, 0, T - 0.035, 0.005, S - 0.02, 0.06, S - 0.02, 0.025);
P.caixa(R, -S / 2 + 0.03, T - 0.035, -S / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
P.caixa(R, S / 2 - 0.03, T - 0.035, -S / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
P.caixaR(Q, 0, T + 0.14, -S / 2 + 0.03, S - 0.06, 0.30, 0.05, 0.02, { rotX: -8 });
};
w.banqueta = function (P, Q, R, S, T) {
var U = R / 2;
[0, 90, 180, 270].forEach(function (V) { var W = V * Math.PI / 180; P.cil(T, Math.cos(W) * (U - 0.04), 0, Math.sin(W) * (U - 0.04), 0.014, Q - 0.05, { r2: 0.011, rotZ: -Math.cos(W) * 5, rotX: Math.sin(W) * 5, seg: 8 }); });
P.torno(T, 0, Q * 0.32, 0, [[U - 0.03, 0], [U - 0.03, 0.015], [U - 0.045, 0.015], [U - 0.045, 0]], { seg: 24 });
P.cil(T, 0, Q - 0.06, 0, U - 0.02, 0.02, { seg: 24 });
P.torno(S, 0, Q - 0.05, 0, [[0, 0], [U, 0.0], [U, 0.04], [U - 0.02, 0.05], [0, 0.055]], { seg: 28 });
};
w.carcaca = function (P, Q, R, S, T, U, V, W) {
var X = 0.018;
P.caixa(Q, R - U / 2 + X / 2, S, T, X, V, W); P.caixa(Q, R + U / 2 - X / 2, S, T, X, V, W);
P.caixa(Q, R, S + V - X, T, U - 2 * X, X, W); P.caixa(Q, R, S, T, U - 2 * X, X, W); P.caixa(Q, R, S + X, T - W / 2 + 0.005, U - 2 * X, V - 2 * X, 0.01);
};
w.MAT = g; w.TECIDOS = h; w.P = l; w.T = m; w.def = v; w.USUAL = n; w.clamp = f; w.num = e;
var x = function (P) { return l("Tecido", "material", P || "tecido cinza", "Materiais", "Revestimento do estofado: " + h.join(", ") + "."); };
function y(P, Q, R) {
var S = Q.Largura, T = Q.Profundidade, U = Q.Altura, V = Q.Altura_assento, W = Q.Braco, X = Math.max(1, Math.round(Q.Lugares)), Y = Q.Tecido, Z = Q.Pe;
var _ = r(Q.Estilo_braco, "reto"), $ = r(Q.Estilo_pe, "conico"), aa = r(Q.Estilo_encosto, "solto");
var ba = Q.Vao_pes > 0 ? f(Q.Vao_pes, 0.04, V - 0.22) : 0.13, ca = 0.17, da = V - ca + 0.01;
var ea = Q.Altura_braco > 0 ? Q.Altura_braco : V + 0.17, fa = _ === "madeira";
if (fa) W = Math.min(W, 0.10);
var ga = R ? f(Q.Largura_chaise, 0.7, S - 2 * W - 0.5) : 0, ha = R ? Math.max(Q.Comprimento_chaise, T + 0.2) : T;
var ia = String(Q.Lado_chaise).toLowerCase() === "esquerda" ? -1 : 1;
var ja = [[-S / 2 + 0.1, 0.1], [S / 2 - 0.1, 0.1], [-S / 2 + 0.1, T - 0.1], [S / 2 - 0.1, T - 0.1]];
if (R) { ja.push([ia * (S / 2 - 0.1), ha - 0.1]); ja.push([ia * (S / 2 - ga + 0.1), ha - 0.1]); }
if (fa) {
[-1, 1].forEach(function (Ba) {
var Ca = Ba * (S / 2 - 0.02);
[0.05, T - 0.05].forEach(function (Da) { P.caixaR(Z, Ca, 0, Da, 0.04, ea, 0.05, 0.008, { k: 1 }); });
P.caixaR(Z, Ca, ea - 0.035, T / 2, 0.04, 0.035, T - 0.05, 0.008, { k: 1 });
P.caixa(Z, Ca, ba + 0.02, T / 2, 0.03, 0.04, T - 0.05);
});
} else if ($ === "palito") {
ja.forEach(function (Ba) { var Ca = Ba[0] > 0 ? 1 : -1, Da = Ba[1] > T / 2 ? 1 : -1; w.barra(P, Z, [Ba[0] + Ca * 0.035, 0, Ba[1] + Da * 0.035], [Ba[0], ba + 0.01, Ba[1]], 0.011, 0.019, 8); });
} else if ($ === "rodape") {
var ka = ba - 0.05;
P.caixa(Z, 0, ka, 0.012, S - 0.01, 0.05, 0.024); P.caixa(Z, 0, ka, T - 0.012, S - 0.01, 0.05, 0.024);
[-1, 1].forEach(function (Ba) { P.caixa(Z, Ba * (S / 2 - 0.012), ka, T / 2, 0.024, 0.05, T - 0.05); });
ja.forEach(function (Ba) { P.tronco(Z, Ba[0], 0, Ba[1], 0.05, 0.05, 0.036, 0.036, ka + 0.005); });
} else ja.forEach(function (Ba) { P.tronco(Z, Ba[0], 0, Ba[1], 0.05, 0.05, 0.036, 0.036, ba + 0.01, { rotX: 0 }); });
P.caixaR(Y, 0, ba, T / 2, S, da - ba, T, 0.03, { k: 1 });
if (R) P.caixaR(Y, ia * (S / 2 - ga / 2), ba, (T + ha) / 2 - 0.01, ga, da - ba, ha - T + 0.02, 0.03, { k: 1 });
[-1, 1].forEach(function (Ba) {
var Ca = (R && Ba === ia) ? ha : T, Da = Ba * (S / 2 - W / 2);
if (_ === "rolo") {
var Ea = W / 2;
P.caixaR(Y, Da, ba, Ca / 2, W, ea - Ea - ba, Ca, Math.min(0.05, W / 3));
P.cilH(Y, Da, ea - Ea, Ca / 2, Ea, Ca, "z", { seg: 14 });
} else if (fa) P.caixaR(Y, Ba * (S / 2 - 0.04 - W / 2), da, T / 2, W, ea - 0.04 - da, T - 0.12, 0.03);
else P.caixaR(Y, Da, ba, Ca / 2, W, ea - ba, Ca, Math.min(0.05, W / 3));
});
var la = S - 2 * W, ma = la / X, na;
if (aa === "botone") {
P.caixaR(Y, 0, da, 0.075, la, U - da, 0.15, 0.05, { k: 1 });
var oa = Math.max(2, Math.round(la / 0.3)), pa = da + ca + 0.1, qa = U - 0.12;
for (var ra = 0; ra < oa; ra++) for (var sa = 0; sa < 2; sa++) {
var ta = -la / 2 + la * (ra + 0.5) / oa, ua = sa ? qa : pa;
P.elipsoide(Y, ta, ua, 0.152, 0.014, 0.014, 0.007, { seg: 8, aneis: 3 });
}
for (na = 0; na < X; na++) P.caixaR(Y, -la / 2 + ma * (na + 0.5), da, 0.15 + (T - 0.15) / 2, ma - 0.012, ca, T - 0.15 - 0.015, 0.055);
} else {
P.caixaR(Y, 0, da, 0.095, la, U - 0.1 - da, 0.19, 0.04, { k: 1 });
for (na = 0; na < X; na++) {
var va = -la / 2 + ma * (na + 0.5);
P.caixaR(Y, va, da + ca - 0.02, 0.28, ma - 0.012, (U - 0.013 - (da + ca - 0.02)) / 0.988, 0.17, 0.06, { rotX: -9 });
P.caixaR(Y, va, da, 0.19 + (T - 0.19) / 2, ma - 0.012, ca, T - 0.19 - 0.015, 0.055);
}
}
if (R) {
P.caixaR(Y, ia * (S / 2 - ga / 2 - W / 2 + 0.005), da, T + (ha - T) / 2 - 0.005, ga - W - 0.012, ca, ha - T + 0.005, 0.055);
}
var wa = Math.max(0, Math.round(Q.Almofadas)), xa = Q.Cor_almofada;
for (var ya = 0; ya < wa; ya++) {
var za = (ya % 2 === 0) ? -1 : 1, Aa = Math.floor(ya / 2) * 0.19;
w.almofada(P, xa, za * (la / 2 - 0.27 - Aa), V + 0.02, 0.36 + (ya % 3) * 0.02, 0.42, za * -14, -14);
}
}
var z = function (P) {
return [l("Largura", "comprimento", P, "Dimensões", "Largura total, com os braços. " + n), l("Profundidade", "comprimento", 0.95, "Dimensões", n), l("Altura", "comprimento", 0.88, "Dimensões", "Até o topo do encosto. " + n),
l("Altura_assento", "comprimento", 0.45, "Dimensões", "Do piso ao topo da almofada do assento. " + n), l("Braco", "comprimento", 0.16, "Dimensões", "Largura de cada braço"),
l("Lugares", "inteiro", 3, "Dimensões", "Almofadas de assento e encosto"), l("Almofadas", "inteiro", 2, "Construção", "Almofadas de decoração (0 a 4)"),
l("Altura_braco", "comprimento", 0, "Dimensões", "Do piso ao topo do braço. 0 = automático (assento + 0,17 m)"), l("Vao_pes", "comprimento", 0, "Dimensões", "Vão livre sob o sofá (altura dos pés). 0 = automático (0,13 m)"),
l("Estilo_braco", "texto", "reto", "Construção", "reto, rolo (braço enrolado) ou madeira (montantes de madeira)"), l("Estilo_pe", "texto", "conico", "Construção", "conico, palito (metal aberto) ou rodape (saia de madeira)"),
l("Estilo_encosto", "texto", "solto", "Construção", "solto (almofadas inclinadas) ou botone (painel fixo com botões)"),
x("tecido cinza"), l("Cor_almofada", "material", "tecido terracota", "Materiais"), l("Pe", "material", "madeira escura", "Materiais", "Material dos pés")];
};
v({
id: "ra-mob-sofa-reto", nome: "Sofá reto 2 a 4 lugares", descricao: "Sofá estofado com estrutura baixa, braços, almofadas de assento e encosto inclinado, almofadas de decoração e pés. Os modelos de mercado mudam o braço (reto, enrolado, de madeira), o pé (cônico, palito, saia de madeira) e o encosto (almofadado ou com botões); as cotas vêm da ficha do produto.",
parametros: z(2.10),
tipos: [m("s2", "2 lugares — 1,60 m", { Largura: 1.60, Lugares: 2, Almofadas: 2 }), m("s3", "3 lugares — 2,10 m", {}), m("s3g", "3 lugares — 2,30 m", { Largura: 2.30 }), m("s4", "4 lugares — 2,60 m", { Largura: 2.60, Lugares: 4, Almofadas: 4 }),
u("sofa-2l-oppa-nairobi-cinza-escuro", "s2-reto", "Sofá reto 2 lugares — braço reto baixo, pés cônicos", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 2, Almofadas: 0, Tecido: "tecido grafite" }),
u("sofa-3l-oppa-berlin-azul-210", "s3-fino", "Sofá reto 3 lugares — braço fino, pés palito de metal", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 3, Almofadas: 0, Braco: 0.10, Estilo_pe: "palito", Pe: "metal preto", Tecido: "tecido azul" }),
u("sofa-3l-oppa-chanfre-bege-210", "s3-saia", "Sofá reto 3 lugares — encosto baixo, saia de madeira", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco", Vao_pes: "vao_pes" }, { Lugares: 3, Almofadas: 0, Estilo_pe: "rodape", Pe: "madeira nogueira", Tecido: "linho natural" }),
u("sofa-3l-tokstok-teo-deserto", "s3-rolo", "Sofá reto 3 lugares — braço enrolado, encosto com botões", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Lugares: 3, Almofadas: 0, Braco: 0.15, Estilo_braco: "rolo", Estilo_encosto: "botone", Vao_pes: 0.10, Pe: "madeira nogueira", Tecido: "linho natural" }, "O vão dos pés não consta da ficha: 0,10 m, medida usual."),
u("sofa-2l-oppa-arpoador-bege", "s2-madeira", "Sofá reto 2 lugares — montantes de madeira nos braços", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Lugares: 2, Almofadas: 0, Estilo_braco: "madeira", Vao_pes: 0.20, Pe: "madeira clara", Tecido: "tecido bege" }, "O vão dos pés não consta da ficha: 0,20 m, medida usual.")],
gerar: function (P, Q) { y(P, Q, false); }
});
v({
id: "ra-mob-sofa-l", nome: "Sofá em L com chaise", descricao: "Sofá com chaise comprida em uma das pontas. O lado e o tamanho da chaise são parâmetros. Os modelos de mercado mudam o pé (cônico, palito) e a altura do vão; as cotas vêm da ficha do produto.",
parametros: z(2.80).concat([l("Largura_chaise", "comprimento", 1.00, "Dimensões", "Largura da chaise"), l("Comprimento_chaise", "comprimento", 1.60, "Dimensões", "Profundidade total até a ponta da chaise"), l("Lado_chaise", "texto", "direita", "Construção", "direita ou esquerda (vista de frente)", "instancia")]),
tipos: [m("l260", "Chaise à direita — 2,60 m", { Largura: 2.60, Lugares: 3 }), m("l280", "Chaise à direita — 2,80 m", { Lugares: 3 }), m("l320", "Chaise à direita — 3,20 m", { Largura: 3.20, Lugares: 4, Almofadas: 4 }), m("l280e", "Chaise à esquerda — 2,80 m", { Lado_chaise: "esquerda" }),
u("sofa-canto-mobly-living-200-chaise", "l200-palito", "Sofá 3 lugares com chaise à esquerda — pés palito", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento" }, { Lugares: 3, Almofadas: 0, Lado_chaise: "esquerda", Profundidade: 0.88, Estilo_pe: "palito", Vao_pes: 0.18, Pe: "metal preto", Tecido: "tecido azul", Largura_chaise: 0.85 }, "Profundidade do assento, largura da chaise e vão dos pés não constam da ficha: 0,88 m, 0,85 m e 0,18 m, medidas usuais."),
u("sofa-canto-montreal-gavea-238", "l238", "Sofá de canto com chaise à direita — pés baixos", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 4, Almofadas: 0, Profundidade: 0.90, Tecido: "tecido grafite", Largura_chaise: 0.95 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,90 m e 0,95 m, medidas usuais."),
u("sofa-canto-imperio-bia-348", "l348", "Sofá de canto grande com chaise à direita", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 5, Almofadas: 0, Profundidade: 0.95, Tecido: "tecido bege", Largura_chaise: 1.10 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,95 m e 1,10 m, medidas usuais.")],
gerar: function (P, Q) { y(P, Q, true); }
});
function A(P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = Q.Altura_assento, V = Q.Tecido, W = Q.Pe, X = 0.14, Y = r(Q.Estilo, "estofada");
var Z = Q.Altura_braco > 0 ? Q.Altura_braco : U + 0.13;
if (Y === "escandinava") {
[-1, 1].forEach(function (ba) {
var ca = ba * (R / 2 - 0.021);
w.barra(P, W, [ca, 0, S / 2 - 0.021], [ca, Z - 0.02, S / 2 - 0.021], 0.021, 0.019, 8);
w.barra(P, W, [ca, 0, -S / 2 + 0.2], [ca, T - 0.017, -S / 2 + 0.02], 0.019, 0.017, 8);
w.barra(P, W, [ca, Z, S / 2 - 0.021], [ca, Z + 0.04, -S / 2 + 0.1], 0.016, 0.016, 8);
P.caixa(W, ca, U - 0.2, 0.0, 0.035, 0.035, S - 0.2);
});
P.caixaR(V, 0, U - 0.14, 0.04, R - 0.1, 0.12, S * 0.72, 0.05);
P.caixaR(V, 0, U - 0.04, -S / 2 + 0.17, R - 0.1, T - U - 0.02, 0.1, 0.05, { rotX: -16 });
} else if (Y === "giratoria") {
var _ = Math.min(R, S) / 2;
P.prisma(V, 0, U - 0.09, 0, c.contornoElipse(R / 2 - 0.04, S / 2 - 0.02, 24), 0.08);
P.caixaR(V, 0, U - 0.02, -S / 2 + 0.07, R - 0.1, T - U + 0.02, 0.07, 0.035, { k: 1, rotX: -10 });
[-1, 1].forEach(function (ba) { P.caixaR(V, ba * (R / 2 - 0.045), U - 0.02, -S / 2 + 0.13, 0.05, 0.3, 0.13, 0.02, { rotZ: -ba * 4 }); });
P.cil(W, 0, U - 0.14, 0, 0.03, 0.06, { seg: 10 });
for (var $ = 0; $ < 4; $++) { var aa = (45 + 90 * $) * Math.PI / 180; w.barra(P, W, [Math.cos(aa) * (R / 2 - 0.03) * 0.95, 0, Math.sin(aa) * (S / 2 - 0.02) * 0.95], [0, U - 0.1, 0], 0.016, 0.024, 8); }
} else if (Y === "clube") {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (ba) { P.tronco(g.PRETO, ba[0] * (R / 2 - 0.1), 0, ba[1] * (S / 2 - 0.1), 0.07, 0.07, 0.055, 0.055, 0.08); });
P.caixaR(V, 0, 0.07, 0, R, U - 0.07 - 0.02, S, 0.05, { k: 1 });
P.caixaR(V, 0, U - 0.12, 0.05, R - 2 * X - 0.04, 0.14, S - 0.2, 0.06);
[-1, 1].forEach(function (ba) {
P.caixaR(V, ba * (R / 2 - X / 2), 0.07, 0, X, Z - 0.07 - X / 2, S, 0.05);
P.cilH(V, ba * (R / 2 - X / 2), Z - X / 2, 0, X / 2, S, "z", { seg: 14 });
});
P.caixaR(V, 0, U - 0.06, -S / 2 + 0.17, R - 0.02, T - U + 0.06, 0.24, 0.1, { k: 1, rotX: -8 });
} else if (Y === "moldada") {
[-1, 1].forEach(function (ba) {
var ca = ba * (R / 2 - 0.02);
w.barra(P, W, [ca, 0, S / 2 - 0.02], [ca, U - 0.08, S / 2 - 0.12], 0.02, 0.018, 8);
w.barra(P, W, [ca, 0, -S / 2 + 0.1], [ca, U - 0.08, -S / 2 + 0.2], 0.02, 0.018, 8);
w.barra(P, W, [ca, U - 0.08, -S / 2 + 0.2], [ca, T - 0.016, -S / 2 + 0.02], 0.018, 0.016, 8);
});
P.caixa(W, 0, U - 0.1, S / 2 - 0.18, R - 0.1, 0.035, 0.035); P.caixa(W, 0, U - 0.1, -S / 2 + 0.2, R - 0.1, 0.035, 0.035);
P.caixaR(V, 0, U - 0.07, -0.01, R - 0.04, 0.03, S * 0.86, 0.012, { k: 1, rotX: -4 });
P.caixaR(V, 0, U - 0.04, -S / 2 + 0.17, R - 0.04, T - U - 0.02, 0.03, 0.012, { k: 1, rotX: -26 });
} else {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (ba) { P.cil(W, ba[0] * (R / 2 - 0.1), 0, ba[1] * (S / 2 - 0.1), 0.028, 0.2, { r2: 0.02, rotX: ba[1] * 7, rotZ: -ba[0] * 7, seg: 10 }); });
P.caixaR(V, 0, 0.17, 0, R, U - 0.17 - 0.12, S, 0.04, { k: 1 });
P.caixaR(V, 0, U - 0.14, 0.04, R - 2 * X, 0.15, S - 0.14, 0.06);
[-1, 1].forEach(function (ba) { P.caixaR(V, ba * (R / 2 - X / 2), 0.17, 0, X, U + 0.13 - 0.17, S, 0.05); });
P.caixaR(V, 0, U - 0.05, -S / 2 + 0.1, R - 2 * X + 0.02, T - U + 0.03, 0.2, 0.07, { rotX: -12 });
}
}
v({
id: "ra-mob-poltrona", centro: true, nome: "Poltrona", descricao: "Poltrona com assento e encosto e pés. Os modelos de mercado mudam a construção: estofada de braços cheios, escandinava de madeira, giratória em concha, de clube em couro e de compensado moldado; as cotas vêm da ficha do produto.",
parametros: [l("Largura", "comprimento", 0.80, "Dimensões", n), l("Profundidade", "comprimento", 0.85, "Dimensões", n), l("Altura", "comprimento", 0.85, "Dimensões", n), l("Altura_assento", "comprimento", 0.43, "Dimensões"),
l("Altura_braco", "comprimento", 0, "Dimensões", "Do piso ao topo do braço. 0 = automático (assento + 0,13 m)"), l("Estilo", "texto", "estofada", "Construção", "estofada, escandinava, giratoria, clube ou moldada"), x("tecido bege"), l("Pe", "material", "madeira nogueira", "Materiais")],
tipos: [m("p80", "80 × 85 cm", {}), m("p70", "70 × 75 cm (compacta)", { Largura: 0.70, Profundidade: 0.75, Altura: 0.82 }),
u("poltrona-tokstok-win-camelo", "p-esc", "Poltrona escandinava — estrutura de madeira, braço inclinado", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Estilo: "escandinava", Tecido: "tecido cinza", Pe: "madeira nogueira" }),
u("poltrona-oppa-moon-cappuccino", "p-giro", "Poltrona giratória — concha com pernas cruzadas", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "giratoria", Tecido: "tecido bege", Pe: "madeira clara" }),
u("poltrona-tokstok-old-chap-couro", "p-clube", "Poltrona de clube — braço enrolado, couro", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento", Altura_braco: "altura_braco" }, { Estilo: "clube", Tecido: "couro caramelo" }),
u("poltrona-tokstok-leo-tauari", "p-mold", "Poltrona de compensado moldado — estrutura de madeira", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "moldada", Tecido: "madeira clara", Pe: "madeira clara" })],
gerar: function (P, Q) { A(P, Q); }
});
v({
id: "ra-mob-mesa-centro", centro: true, nome: "Mesa de centro", descricao: "Mesa baixa com tampo de espessura real. Formato redondo, oval ou retangular. Os modelos de mercado mudam a estrutura: pés, pedestal, vidro dobrado, tripé de metal, tambor e moldura com prateleira; as cotas vêm da ficha do produto.",
parametros: [l("Formato", "texto", "retangular", "Dimensões", "retangular, redonda ou oval"), l("Largura", "comprimento", 1.00, "Dimensões", n), l("Profundidade", "comprimento", 0.60, "Dimensões"), l("Altura", "comprimento", 0.40, "Dimensões"), l("Espessura_tampo", "comprimento", 0.03, "Dimensões"),
l("Estilo_estrutura", "texto", "pes", "Construção", "pes, pedestal, vidro, tripe, tambor ou moldura"), l("Prateleira", "simnao", false, "Construção", "Prateleira inferior (moldura)"),
l("Tampo", "material", "marmore branco", "Materiais"), l("Estrutura", "material", "metal preto", "Materiais")],
tipos: [m("r100", "Retangular 1,00 × 0,60", {}), m("r120", "Retangular 1,20 × 0,70 (marmore)", { Largura: 1.20, Profundidade: 0.70, Altura: 0.38 }), m("o90", "Redonda Ø 0,90", { Formato: "redonda", Largura: 0.90, Profundidade: 0.90, Altura: 0.38, Estrutura: "madeira escura", Tampo: "madeira nogueira" }), m("ov", "Oval 1,10 × 0,70", { Formato: "oval", Largura: 1.10, Profundidade: 0.70, Altura: 0.38 }),
u("mesa-centro-tokstok-allure-110x70", "m-ped", "Mesa de centro retangular — pedestal cônico, tampo com borda arredondada", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_estrutura: "pedestal", Tampo: "madeira freijo", Estrutura: "madeira freijo" }),
u("mesa-centro-tokstok-inglass-110x55", "m-vid", "Mesa de centro de vidro dobrado em C", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_estrutura: "vidro", Tampo: "vidro", Estrutura: "metal cromado" }),
u("mesa-centro-tokstok-sequence-120x55", "m-mol", "Mesa de centro com moldura de madeira, tampo de vidro e prateleira", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_estrutura: "moldura", Prateleira: true, Espessura_tampo: 0.003, Tampo: "vidro", Estrutura: "madeira escura" }, "Tampo de vidro de 3 mm, informado na ficha."),
u("mesa-centro-tokstok-jahari-redonda-80", "m-tri", "Mesa de centro redonda — tripé de metal com aro", { Largura: "L", Profundidade: "P", Altura: "A" }, { Formato: "redonda", Estilo_estrutura: "tripe", Espessura_tampo: 0.03, Tampo: "madeira nogueira", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
u("mesa-centro-tokstok-pillen-baixa-redonda-90", "m-tam", "Mesa de centro redonda baixa — tambor de madeira", { Largura: "L", Profundidade: "P", Altura: "A" }, { Formato: "redonda", Estilo_estrutura: "tambor", Tampo: "madeira clara", Estrutura: "madeira clara" })],
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = Q.Espessura_tampo, V = String(Q.Formato).toLowerCase(), W = r(Q.Estilo_estrutura, "pes"), X = V === "redonda" || V === "oval";
if (W === "pedestal") {
P.caixaR(Q.Tampo, 0, T - U, 0, R, U, S, Math.min(0.12, S / 4), { k: 1 });
P.caixaR(Q.Estrutura, 0, 0, 0, R * 0.62, T - U, S * 0.62, Math.min(0.08, S / 6), { k: 1 });
} else if (W === "vidro") {
P.caixa(Q.Tampo, 0, T - U, 0, R, U, S);
[-1, 1].forEach(function (ba) { P.caixa(Q.Tampo, ba * (R / 2 - U / 2), 0, 0, U, T - U, S); [-1, 1].forEach(function (ca) { P.caixa(Q.Estrutura, ba * (R / 2 - U / 2), 0, ca * (S / 2 - 0.03), U, 0.006, 0.02); }); });
} else if (W === "moldura") {
var Y = 0.035, Z = T - 0.03;
[-1, 1].forEach(function (ba) { [-1, 1].forEach(function (ca) { P.caixaR(Q.Estrutura, ba * (R / 2 - Y / 2), 0, ca * (S / 2 - Y / 2), Y, T, Y, 0.005, { k: 1 }); }); });
P.caixa(Q.Estrutura, 0, Z, S / 2 - Y / 2, R - 2 * Y, 0.03, Y); P.caixa(Q.Estrutura, 0, Z, -S / 2 + Y / 2, R - 2 * Y, 0.03, Y);
P.caixa(Q.Estrutura, R / 2 - Y / 2, Z, 0, Y, 0.03, S - 2 * Y); P.caixa(Q.Estrutura, -R / 2 + Y / 2, Z, 0, Y, 0.03, S - 2 * Y);
P.caixa(Q.Tampo, 0, T - U - 0.006, 0, R - 2 * Y + 0.01, U, S - 2 * Y + 0.01);
if (Q.Prateleira) P.caixaR(g.ESC, 0, 0.12, 0, R - 2 * Y + 0.01, 0.02, S - 2 * Y + 0.01, 0.004, { k: 1 });
} else if (W === "tripe") {
P.prisma(Q.Tampo, 0, T - U, 0, c.contornoElipse(R / 2, S / 2, 40), U);
for (var _ = 0; _ < 3; _++) { var $ = (90 + 120 * _) * Math.PI / 180; w.barra(P, Q.Estrutura, [Math.cos($) * R * 0.4, 0, Math.sin($) * S * 0.4], [Math.cos($) * R * 0.15, T - U, Math.sin($) * S * 0.15], 0.009, 0.009, 8); }
P.torno(Q.Estrutura, 0, 0.12, 0, [[R * 0.27, 0], [R * 0.27, 0.012], [R * 0.265, 0.012], [R * 0.265, 0]], { seg: 24 });
} else if (W === "tambor") {
P.prisma(Q.Tampo, 0, 0, 0, c.contornoElipse(R / 2, S / 2, 44), T);
} else if (X) {
var aa = c.contornoElipse(R / 2, S / 2, 40);
P.prisma(Q.Tampo, 0, T - U, 0, aa, U);
P.torno(Q.Estrutura, 0, 0, 0, [[0.16, 0], [0.16, 0.012], [0.06, 0.03], [0.05, T - U - 0.02], [0.2, T - U]], { seg: 20, ez: S / R });
} else {
P.caixaR(Q.Tampo, 0, T - U, 0, R, U, S, 0.006, { k: 1 });
[-1, 1].forEach(function (ba) { [-1, 1].forEach(function (ca) { P.caixa(Q.Estrutura, ba * (R / 2 - 0.06), 0, ca * (S / 2 - 0.06), 0.025, T - U, 0.025); }); });
P.caixa(Q.Estrutura, 0, T - U - 0.03, S / 2 - 0.06, R - 0.1, 0.025, 0.025); P.caixa(Q.Estrutura, 0, T - U - 0.03, -S / 2 + 0.06, R - 0.1, 0.025, 0.025);
P.caixa(Q.Estrutura, R / 2 - 0.06, T - U - 0.03, 0, 0.025, 0.025, S - 0.1); P.caixa(Q.Estrutura, -R / 2 + 0.06, T - U - 0.03, 0, 0.025, 0.025, S - 0.1);
}
}
});
v({
id: "ra-mob-rack-tv", moveis: true, nome: "Rack com painel e TV", descricao: "Rack com portas, gavetas ou nichos, painel de fundo com ripas e TV. A TV tem as proporções 16:9 da polegada escolhida (largura = 0,8719 × diagonal; altura = 0,4905 × diagonal). Os modelos de mercado mudam o corpo (portas, gavetas, prateleiras), os pés e a presença do painel; as cotas vêm da ficha do produto.",
parametros: [l("Comprimento", "comprimento", 1.80, "Dimensões", "Comprimento do rack. " + n), l("Profundidade", "comprimento", 0.40, "Dimensões"), l("Altura_rack", "comprimento", 0.40, "Dimensões"), l("Altura_pe", "comprimento", 0.20, "Dimensões", "Vão livre sob o rack (suspenso)"),
l("TV_polegadas", "inteiro", 55, "TV", "Diagonal da tela, em polegadas"), l("Altura_centro_tv", "comprimento", 1.10, "TV", "Do piso ao centro da tela", "instancia"),
l("Painel_largura", "comprimento", 2.40, "Painel"), l("Painel_altura", "comprimento", 2.40, "Painel", "Do piso ao topo do painel"), l("Painel_ripado", "simnao", true, "Painel"),
l("Com_painel", "simnao", true, "Painel", "Painel de fundo (desligado: só o rack)"), l("Com_tv", "simnao", true, "TV", "Desenha a TV (desligado: só o móvel)"),
l("Estilo_rack", "texto", "portas", "Construção", "portas, gavetas, prateleiras ou suspenso"), l("Estilo_pe", "texto", "suspenso", "Construção", "suspenso, palito ou x"),
l("Rack", "material", "madeira nogueira", "Materiais"), l("Painel", "material", "madeira freijo", "Materiais")],
tipos: [m("r180", "Rack 1,80 + TV 55\"", {}), m("r220", "Rack 2,20 + TV 65\"", { Comprimento: 2.20, TV_polegadas: 65, Painel_largura: 2.80 }), m("r260", "Rack 2,60 + TV 75\"", { Comprimento: 2.60, TV_polegadas: 75, Painel_largura: 3.20 }), m("r150", "Rack 1,50 + TV 50\"", { Comprimento: 1.50, TV_polegadas: 50, Painel_largura: 2.00 }),
u("rack-oppa-kepler-gavetas-185", "r-gav", "Rack baixo com gavetas e nichos — pés palito abertos", { Comprimento: "L", Profundidade: ["P", -2.5], Altura_pe: "vao_pes" }, { Altura_rack: 0.30, Com_painel: false, Com_tv: false, Estilo_rack: "gavetas", Estilo_pe: "palito" }, "Altura total da ficha: 0,50 m (0,20 m de vão + 0,30 m de corpo)."),
u("rack-tokstok-mid-century-120", "r-prat", "Rack aberto com prateleiras — estrutura de metal em X", { Comprimento: "L", Profundidade: "P" }, { Altura_rack: 0.45, Altura_pe: 0.20, Com_painel: false, Com_tv: false, Estilo_rack: "prateleiras", Estilo_pe: "x" }, "Altura total da ficha: 0,655 m; o vão dos pés (0,20 m) e o corpo (0,45 m) são a divisão usual."),
u("rack-tokstok-thrud-suspenso-200", "r-susp", "Rack suspenso com duas gavetas, sem puxador", { Comprimento: "L", Profundidade: ["P", -1], Altura_rack: "A" }, { Altura_pe: 0.30, Com_painel: false, Com_tv: false, Estilo_rack: "suspenso", Estilo_pe: "suspenso" }, "A altura de fixação na parede não consta da ficha: 0,30 m do piso, medida usual."),
u("rack-mobly-salah-painel-135", "r-pnl", "Rack com painel para TV — nichos e porta de correr, pés palito", { Comprimento: "L", Profundidade: ["P", -7], Painel_altura: "A" }, { Painel_largura: 1.35, Painel_ripado: false, Altura_rack: 0.42, Altura_pe: 0.18, TV_polegadas: 42, Altura_centro_tv: 0.93, Estilo_rack: "portas", Estilo_pe: "palito", Rack: "laca grafite", Painel: "laca grafite" }, "Altura do corpo e dos pés não constam da ficha: 0,42 m e 0,18 m, medidas usuais; a ficha informa o conjunto até 122 cm e a profundidade do conjunto com o painel (corpo = ficha − 0,07 m do painel e da porta)."),
u("rack-cabecasa-cronos-painel-75", "r-rip", "Rack suspenso com painel ripado para TV de até 75 polegadas", { Comprimento: "L", Profundidade: ["P", -7], Painel_altura: "A" }, { Painel_largura: 1.81, Painel_ripado: true, Altura_rack: 0.36, Altura_pe: 0.25, TV_polegadas: 75, Altura_centro_tv: 1.25, Estilo_rack: "gavetas", Estilo_pe: "suspenso" }, "Altura do corpo e do vão não constam da ficha: 0,36 m e 0,25 m, medidas usuais; a profundidade da ficha é a do conjunto com o painel (corpo = ficha − 0,07 m do painel e da frente).")],
gerar: function (P, Q) {
var R = Q.Comprimento, S = Q.Profundidade, T = Q.Altura_rack, U = Q.Altura_pe, V = Q.Painel_largura, W = Q.Painel_altura, X = r(Q.Estilo_pe, "suspenso"), Y = r(Q.Estilo_rack, "portas");
var Z = Q.TV_polegadas * 0.0254, _ = Z * 0.8719, $ = Z * 0.4905, aa = Q.Altura_centro_tv, ba = Q.Com_painel ? 0.05 : 0.0;
if (Q.Com_painel) {
P.caixa(Q.Painel, 0, 0, 0.0125, V, W, 0.025);
if (Q.Painel_ripado) { var ca = Math.floor(V / 0.075); for (var da = 0; da < ca; da++) P.caixa(Q.Painel, -V / 2 + 0.0375 + da * 0.075 + (V - ca * 0.075) / 2, 0.0, 0.025 + 0.0125, 0.04, W, 0.025); }
else P.caixa(g.LACA, 0, 0, 0.03, V, W, 0.006);
}
var ea = ba + S / 2, fa = ba + S, ga, ha = Math.max(2, Math.round(R / 0.6)), ia = R / ha;
if (X === "palito") {
[-1, 1].forEach(function (pa) { [0.12, S - 0.1].forEach(function (qa) { w.barra(P, Q.Rack, [pa * (R / 2 - 0.12) + pa * 0.07, 0, ba + qa + (qa > S / 2 ? 0.04 : -0.04)], [pa * (R / 2 - 0.12), U + 0.01, ba + qa], 0.014, 0.022, 8); }); });
} else if (X === "x") {
[-1, 1].forEach(function (pa) {
w.barra(P, g.PRETO, [pa * (R / 2 - 0.02), 0, ea], [pa * (R / 2 - 0.12), U + 0.01, ea], 0.006, 0.006, 6);
w.barra(P, g.PRETO, [pa * (R / 2 - 0.02), 0, ea + 0.02], [pa * (R / 2 - 0.12), U + 0.01, ea - 0.02], 0.006, 0.006, 6);
});
w.barra(P, g.PRETO, [-(R / 2 - 0.06), U * 0.45, ea], [(R / 2 - 0.06), U * 0.45, ea], 0.004, 0.004, 6);
}
P.caixaR(Q.Rack, 0, U, ea, R, T, S, 0.006, { k: 1 });
if (Y === "gavetas") {
var ja = Math.max(0.3, R * 0.3);
[-1, 1].forEach(function (pa, qa) {
var ra = pa * (R / 2 - ja / 2 - 0.015);
w.gaveta(P, "gaveta" + (qa + 1), (S - 0.1) * 0.7, function () { w.porta(P, g.FREIJO, ra, U + 0.012, fa, ja, T - 0.024, 0.02, "liso"); w.cava(P, ra, U + T - 0.05, fa + 0.02, ja * 0.4); w.gavetaCaixa(P, g.CLARA, ra, U + 0.012, fa, ja, T - 0.024, S - 0.1); });
});
P.caixa(g.GRAFITE, 0, U + 0.015, fa + 0.003, R - 2 * ja - 0.06, T - 0.03, 0.006);
P.caixa(Q.Rack, 0, U + T * 0.5, fa, R - 2 * ja - 0.06, 0.018, 0.04);
} else if (Y === "prateleiras") {
var ka = Math.max(2, Math.round(R / 0.45));
P.caixa(g.GRAFITE, 0, U + 0.018, fa + 0.003, R - 0.04, T - 0.036, 0.006);
for (ga = 1; ga < ka; ga++) P.caixa(Q.Rack, -R / 2 + R * ga / ka, U + 0.018, fa, 0.018, T - 0.036, 0.04);
P.caixa(Q.Rack, -R / 2 + R / ka * 0.5, U + T * 0.5, fa, R / ka - 0.02, 0.018, 0.04);
P.caixa(Q.Rack, R / 2 - R / ka * 0.5, U + T * 0.5, fa, R / ka - 0.02, 0.018, 0.04);
} else if (Y === "suspenso") {
[-1, 1].forEach(function (pa, qa) {
var ra = pa * (R / 4);
w.gaveta(P, "gaveta" + (qa + 1), (S - 0.1) * 0.7, function () { w.porta(P, Q.Rack, ra, U + 0.008, fa, R / 2 - 0.016, T - 0.016, 0.018, "liso"); w.gavetaCaixa(P, g.CLARA, ra, U + 0.008, fa, R / 2 - 0.016, T - 0.016, S - 0.1); });
});
} else {
for (ga = 0; ga < ha; ga++) {
var la = -R / 2 + ia * (ga + 0.5);
if (ga === 1 && ha >= 3) { P.caixa(g.GRAFITE, la, U + 0.02, ea, ia - 0.03, T - 0.04, S - 0.04); continue; }
var ma = ia - 0.012, na = ga % 2 ? 1 : -1;
w.giro(P, "porta" + (ga + 1), la + na * ma / 2, U + T / 2, fa + 0.009, na, function () { w.porta(P, Q.Rack, la, U + 0.01, fa, ma, T - 0.02, 0.018, "liso"); w.cava(P, la, U + T - 0.045, fa + 0.018, 0.12); });
}
}
P.caixa(g.PRETO, 0, U - 0.02, ea, R - 0.08, 0.02, S - 0.1);
if (Q.Com_tv) {
var oa = ba + 0.02;
P.caixaR(g.PRETO, 0, aa - $ / 2, oa + 0.01, _, $, 0.04, 0.008, { k: 1 });
P.caixa(g.TELA, 0, aa - $ / 2 + 0.01, oa + 0.0305, _ - 0.02, $ - 0.02, 0.003);
}
}
});
v({
id: "ra-mob-aparador", moveis: true, nome: "Aparador", descricao: "Aparador baixo: armário com portas de friso e pés cônicos, ou console com gavetas, prateleira, porta basculante de vidro ou tampo ripado. Os modelos de mercado mudam o corpo, os pés e o tampo; as cotas vêm da ficha do produto.",
parametros: [l("Comprimento", "comprimento", 1.60, "Dimensões", n), l("Profundidade", "comprimento", 0.45, "Dimensões"), l("Altura", "comprimento", 0.80, "Dimensões"), l("Altura_pe", "comprimento", 0.15, "Dimensões"),
l("Espessura_tampo", "comprimento", 0.025, "Dimensões"), l("Estilo", "texto", "armario", "Construção", "armario ou console"), l("Estilo_pe", "texto", "reto", "Construção", "console: reto, conico, inclinado ou trapezio"),
l("Gavetas", "inteiro", 0, "Construção", "Console: gavetas sob o tampo (0 a 3)"), l("Prateleira_inferior", "simnao", false, "Construção", "Console: prateleira entre os pés"),
l("Porta_basculante", "simnao", false, "Construção", "Console: painel de vidro basculante sob o tampo"), l("Tampo_ripado", "simnao", false, "Construção", "Console: tampo de ripas"),
l("Corpo", "material", "madeira nogueira", "Materiais"), l("Tampo", "material", "marmore branco", "Materiais"), l("Pe", "material", "metal preto", "Materiais", "Console: material dos pés")],
tipos: [m("a160", "1,60 m", {}), m("a120", "1,20 m", { Comprimento: 1.20 }), m("a200", "2,00 m", { Comprimento: 2.00 }),
u("aparador-tokstok-armazem-2g-121", "a-gav", "Aparador console com duas gavetas e prateleira — pés retos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "reto", Gavetas: 2, Prateleira_inferior: true, Espessura_tampo: 0.03, Corpo: "madeira nogueira", Tampo: "madeira nogueira", Pe: "madeira nogueira" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
u("aparador-tokstok-mascavo-150", "a-bas", "Aparador console com porta basculante de vidro — pés retos finos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "reto", Porta_basculante: true, Espessura_tampo: 0.025, Corpo: "madeira freijo", Tampo: "madeira freijo", Pe: "madeira freijo" }, "Medidas da ficha com a peça aberta (75 cm de altura)."),
u("aparador-tokstok-niara-160", "a-trap", "Aparador de tampo maciço — pés de metal em trapézio", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "trapezio", Espessura_tampo: 0.06, Tampo: "madeira escura", Corpo: "madeira escura", Pe: "metal preto" }, "A espessura do tampo não consta da ficha: 0,06 m, medida usual."),
u("aparador-tokstok-noah-110", "a-con", "Aparador console liso — pés cônicos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "conico", Espessura_tampo: 0.025, Corpo: "madeira nogueira", Tampo: "madeira nogueira", Pe: "madeira nogueira" }, "A espessura do tampo não consta da ficha: 0,025 m, medida usual."),
u("aparador-oppa-tulum-136", "a-rip", "Aparador console de tampo ripado — pés abertos", { Comprimento: "L", Profundidade: "P", Altura: "A" }, { Estilo: "console", Estilo_pe: "inclinado", Tampo_ripado: true, Espessura_tampo: 0.03, Corpo: "madeira clara", Tampo: "madeira clara", Pe: "madeira clara" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual.")],
gerar: function (P, Q) {
var R = Q.Comprimento, S = Q.Profundidade, T = Q.Altura, U = Q.Altura_pe, V = Q.Espessura_tampo, W = r(Q.Estilo, "armario");
if (W === "console") {
var X = r(Q.Estilo_pe, "reto"), Y = Math.max(0, Math.min(3, Math.round(Q.Gavetas))), Z = Y > 0 || Q.Porta_basculante ? 0.15 : 0.05, _ = T - V, $ = S / 2, aa = R / 2 - 0.05, ba = S / 2 - 0.045;
if (Q.Tampo_ripado) {
var ca = Math.max(4, Math.round(R / 0.07)), da = R / ca;
for (var ea = 0; ea < ca; ea++) P.caixa(Q.Tampo, -R / 2 + da * (ea + 0.5), _, $, da - 0.012, V, S);
P.caixa(Q.Tampo, 0, _ - 0.012, $ - S / 2 + 0.02, R, 0.012, 0.03); P.caixa(Q.Tampo, 0, _ - 0.012, $ + S / 2 - 0.02, R, 0.012, 0.03);
} else P.caixaR(Q.Tampo, 0, _, $, R, V, S, Math.min(0.01, V / 2.5), { k: 1 });
if (X === "trapezio") {
[-1, 1].forEach(function (na) {
[0.045, S - 0.045].forEach(function (oa) { w.barra(P, Q.Pe, [na * (R / 2 - 0.45), 0.03, oa], [na * (R / 2 - 0.1), _, oa], 0.017, 0.017, 8); });
});
P.caixa(Q.Pe, 0, 0, $, R - 0.9 + 0.05, 0.035, 0.04);
P.caixa(Q.Pe, 0, _ - 0.03, $, R - 0.2, 0.03, 0.04);
} else [-1, 1].forEach(function (na) {
[0.045, S - 0.045].forEach(function (oa) {
var pa = oa > S / 2 ? 1 : -1;
if (X === "inclinado") w.barra(P, Q.Pe, [na * (R / 2 - 0.02), 0, oa - pa * 0.01], [na * (R / 2 - 0.09), _ - Z, oa - pa * 0.03], 0.014, 0.019, 8);
else if (X === "conico") P.tronco(Q.Pe, na * aa, 0, oa, 0.05, 0.05, 0.03, 0.03, _ - Z);
else P.caixaR(Q.Pe, na * aa, 0, oa, 0.04, _ - Z, 0.04, 0.005, { k: 1 });
});
});
if (Y > 0 || Q.Porta_basculante) {
P.caixaR(Q.Corpo, 0, _ - Z, $, R - 0.06, Z, S - 0.04, 0.004, { k: 1 });
if (Q.Porta_basculante) P.caixa(g.VIDRO, 0, _ - Z + 0.012, S - 0.02 + 0.012, R - 0.14, Z - 0.026, 0.006, { rotX: 0 });
} else {
P.caixa(Q.Corpo, 0, _ - Z, S - 0.045, R - 0.1, Z, 0.03); P.caixa(Q.Corpo, 0, _ - Z, 0.045, R - 0.1, Z, 0.03);
P.caixa(Q.Corpo, R / 2 - 0.045, _ - Z, $, 0.03, Z, S - 0.1); P.caixa(Q.Corpo, -R / 2 + 0.045, _ - Z, $, 0.03, Z, S - 0.1);
}
if (Y > 0) {
var fa = (R - 0.12) / Y;
for (var ga = 0; ga < Y; ga++) {
(function (na, oa) {
w.gaveta(P, "gaveta" + (oa + 1), (S - 0.1) * 0.7, function () { w.porta(P, Q.Corpo, na, _ - Z + 0.012, S - 0.02, fa - 0.01, Z - 0.024, 0.02, "liso"); w.cava(P, na, _ - Z * 0.5, S - 0.004, Math.min(0.1, fa * 0.4)); w.gavetaCaixa(P, g.CLARA, na, _ - Z + 0.012, S - 0.02, fa - 0.01, Z - 0.024, S - 0.1); });
})(-R / 2 + 0.06 + fa * (ga + 0.5), ga);
}
}
if (Q.Prateleira_inferior) P.caixaR(Q.Corpo, 0, 0.12, $, R - 0.1, 0.022, S - 0.08, 0.004, { k: 1 });
return;
}
[[-1, 0.08], [1, 0.08], [-1, S - 0.08], [1, S - 0.08]].forEach(function (na) { P.tronco(g.PRETO, na[0] * (R / 2 - 0.1), 0, na[1], 0.04, 0.04, 0.028, 0.028, U, { rotZ: 0 }); });
P.caixaR(Q.Corpo, 0, U, S / 2, R - 0.02, T - U - 0.025, S - 0.02, 0.005, { k: 1 });
P.caixaR(Q.Tampo, 0, T - 0.025, S / 2, R, 0.025, S, 0.004, { k: 1 });
var ha = Math.max(2, Math.round(R / 0.55)), ia = (R - 0.04) / ha;
for (var ja = 0; ja < ha; ja++) {
var ka = -(R - 0.04) / 2 + ia * (ja + 0.5), la = ia - 0.008, ma = ja % 2 ? 1 : -1;
w.giro(P, "porta" + (ja + 1), ka + ma * la / 2, U + (T - U - 0.025) / 2, S + 0.01, ma, function () {
w.porta(P, Q.Corpo, ka, U + 0.02, S, la, T - U - 0.025 - 0.04, 0.02, "friso"); w.puxador(P, ka + (ja % 2 ? -1 : 1) * (ia / 2 - 0.05), U + (T - U) * 0.55, S + 0.02, 0.1, true);
});
}
}
});
v({
id: "ra-mob-tapete", centro: true, nome: "Tapete", descricao: "Tapete retangular ou redondo. Os modelos de mercado mudam a superfície: moldura e miolo, sisal trançado, felpudo de fios altos, treliça geométrica e losangos (dá a leitura de tapete na planta humanizada); as cotas vêm da ficha do produto.",
parametros: [l("Formato", "texto", "retangular", "Dimensões", "retangular ou redondo"), l("Largura", "comprimento", 2.00, "Dimensões"), l("Profundidade", "comprimento", 3.00, "Dimensões"), l("Espessura", "comprimento", 0.012, "Dimensões"),
l("Fios", "comprimento", 0, "Dimensões", "Altura dos fios do felpudo, além da espessura. 0 = sem fios"), l("Estilo", "texto", "borda", "Construção", "borda, sisal, felpudo, trelica ou losangos"),
l("Miolo", "material", "tecido bege", "Materiais"), l("Borda", "material", "tecido grafite", "Materiais"), l("Desenho", "material", "linho natural", "Materiais", "Cor do desenho (trama, treliça, losangos)")],
tipos: [m("t2030", "2,00 × 3,00 m", {}), m("t1520", "1,50 × 2,00 m", { Largura: 1.50, Profundidade: 2.00 }), m("t2535", "2,50 × 3,50 m", { Largura: 2.50, Profundidade: 3.50 }), m("tr20", "Redondo Ø 2,00 m", { Formato: "redondo", Largura: 2.00, Profundidade: 2.00 }),
u("tapete-mobly-sisal-redondo-200-camelo", "t-sisal", "Tapete redondo de sisal trançado — debrum e trama em faixas", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "sisal", Miolo: "palha natural", Borda: "tecido bege", Desenho: "linho natural" }),
u("tapete-saturs-felpudo-redondo-200-vermelho", "t-felp", "Tapete redondo felpudo — fios altos", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "felpudo", Fios: 0.035, Miolo: "tecido terracota", Borda: "tecido terracota", Desenho: "tecido terracota" }, "Fios de 3 a 4 cm; usado 3,5 cm."),
u("tapete-magia-redondo-200-geometrico", "t-trel", "Tapete redondo geométrico — treliça sobre fundo escuro", { Largura: "L", Profundidade: "P", Espessura: "A" }, { Formato: "redondo", Estilo: "trelica", Miolo: "tecido grafite", Borda: "tecido grafite", Desenho: "linho natural" }),
u("tapete-lancer-sisal-150x200-s561", "t-losa", "Tapete retangular de losangos — fundo claro", { Largura: "L", Profundidade: "P" }, { Espessura: 0.008, Estilo: "losangos", Miolo: "linho natural", Borda: "tecido grafite", Desenho: "tecido grafite" }, "A espessura não consta da ficha: 0,008 m, medida usual de tapete de sisal sintético.")],
unidade: "m2", quantidade: "Largura * Profundidade",
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Espessura, U = Math.min(0.06, Math.min(R, S) / 8), V = r(Q.Estilo, "borda"), W = String(Q.Formato).toLowerCase() === "redondo", X;
function Y(ja, ka, la, ma, na, oa, pa) {
var qa = Math.max(2, Math.round((na - ma) / ka)), ra = (na - ma) / qa;
for (var sa = 0; sa < qa; sa++) {
var ta = ma + ra * (sa + 0.5), ua = pa - oa;
if (W) { var va = 1 - Math.pow(ta / ((na - ma) / 2), 2); if (va <= 0.01) continue; ua = (pa - oa) * Math.sqrt(va); }
if (sa % 2 === 0) P.caixa(ja, ta, T, 0, ra * 0.8, la, ua - 0.004);
}
}
if (V === "sisal") {
if (W) { P.prisma(Q.Borda, 0, 0, 0, c.contornoElipse(R / 2, S / 2, 48), T); P.prisma(Q.Miolo, 0, T, 0, c.contornoElipse(R / 2 - 0.03, S / 2 - 0.03, 48), 0.001); }
else { P.caixaR(Q.Borda, 0, 0, 0, R, T, S, 0.003, { k: 1 }); P.caixa(Q.Miolo, 0, T, 0, R - 0.06, 0.001, S - 0.06); }
Y(Q.Desenho, 0.07, 0.0015, -R / 2 + 0.04, R / 2 - 0.04, -S / 2 + 0.04, S / 2 - 0.04);
} else if (V === "felpudo") {
var Z = Math.max(0.01, Q.Fios);
if (W) {
var _ = R / 2, $ = [[0, T], [_ * 0.2, T + Z * 0.9], [_ * 0.3, T + Z * 0.55], [_ * 0.45, T + Z], [_ * 0.58, T + Z * 0.6], [_ * 0.72, T + Z * 0.95], [_ * 0.84, T + Z * 0.55], [_ * 0.95, T + Z * 0.8], [_, T + Z * 0.4], [_, 0]];
P.torno(Q.Miolo, 0, 0, 0, $, { seg: 40 });
} else {
var aa = Math.max(6, Math.round(S / 0.12)), ba = S / aa;
P.caixaR(Q.Borda, 0, 0, 0, R, T, S, 0.004, { k: 1 });
for (X = 0; X < aa; X++) P.caixaR(Q.Miolo, 0, T, -S / 2 + ba * (X + 0.5), R - 0.04, Z * (X % 2 ? 0.7 : 1), ba * 0.9, Math.min(0.01, Z / 2));
}
} else if (V === "trelica") {
var ca = R / 2 - 0.03, da = 0.25;
P.prisma(Q.Borda, 0, 0, 0, c.contornoElipse(R / 2, S / 2, 48), T);
P.prisma(Q.Desenho, 0, T - 0.001, 0, c.contornoElipse(R / 2 - 0.02, S / 2 - 0.02, 48), 0.0015);
P.prisma(Q.Miolo, 0, T + 0.0004, 0, c.contornoElipse(R / 2 - 0.05, S / 2 - 0.05, 48), 0.0012);
[45, -45].forEach(function (ja) {
var ka = Math.cos(ja * Math.PI / 180), la = Math.sin(ja * Math.PI / 180);
for (var ma = -ca + da / 2; ma < ca; ma += da) {
var na = 2 * Math.sqrt(Math.max(0, ca * ca - ma * ma)) - 0.06; if (na < 0.1) continue;
P.caixa(Q.Desenho, ma * ka, T + 0.0005, -ma * la, 0.03, 0.0016, na, { rotY: ja });
}
});
} else if (V === "losangos") {
P.caixaR(Q.Borda, 0, 0, 0, R, T, S, 0.003, { k: 1 });
P.caixa(Q.Miolo, 0, T - 0.0005, 0, R - 0.1, 0.0015, S - 0.1);
var ea = Math.max(2, Math.round(R / 0.45)), fa = Math.max(2, Math.round(S / 0.45)), ga = Math.min((R - 0.2) / ea, (S - 0.2) / fa) / 1.414 * 0.92;
for (var ha = 0; ha < ea; ha++) for (var ia = 0; ia < fa; ia++) P.caixa(Q.Desenho, -R / 2 + 0.1 + (R - 0.2) * (ha + 0.5) / ea, T + 0.0005, -S / 2 + 0.1 + (S - 0.2) * (ia + 0.5) / fa, ga, 0.0016, ga, { rotY: 45 });
} else if (W) { P.prisma(Q.Borda, 0, 0, 0, c.contornoElipse(R / 2, S / 2, 40), T); P.prisma(Q.Miolo, 0, 0.0005, 0, c.contornoElipse(R / 2 - U, S / 2 - U, 40), T + 0.001); }
else { P.caixaR(Q.Borda, 0, 0, 0, R, T, S, 0.004, { k: 1 }); P.caixa(Q.Miolo, 0, 0.0005, 0, R - 2 * U, T + 0.001, S - 2 * U); }
}
});
var B = function () { return [l("Cadeiras", "simnao", true, "Construção", "Desenha as cadeiras em volta da mesa")]; };
v({
id: "ra-mob-mesa-jantar", centro: true, nome: "Mesa de jantar com cadeiras (4, 6 ou 8 lugares)", descricao: "Mesa com tampo de madeira e as cadeiras estofadas em volta (retangular: duas por lado, uma em cada cabeceira nos tipos de 6 e 8; redonda: em círculo). O comprimento da mesa é do tipo. Os modelos de mercado mudam o formato do tampo e a base; as cotas vêm da ficha do produto.",
parametros: [l("Comprimento", "comprimento", 1.80, "Dimensões", n), l("Largura", "comprimento", 0.90, "Dimensões"), l("Altura", "comprimento", 0.75, "Dimensões", "Altura usual de mesa de refeição"), l("Lugares", "inteiro", 6, "Construção", "4, 6 ou 8"),
l("Espessura_tampo", "comprimento", 0.04, "Dimensões"), l("Formato", "texto", "retangular", "Dimensões", "retangular, redonda, oval ou estadio"), l("Estilo_base", "texto", "pes", "Construção", "pes, pedestal, x, trevo, placa ou tambores")].concat(B()).concat([
l("Tampo", "material", "madeira nogueira", "Materiais"), l("Tecido", "material", "tecido bege", "Materiais", "Estofado das cadeiras"), l("Pe", "material", "madeira escura", "Materiais")]),
tipos: [m("j4", "4 lugares — 1,40 × 0,90", { Comprimento: 1.40, Lugares: 4 }), m("j6", "6 lugares — 1,80 × 0,90", {}), m("j8", "8 lugares — 2,40 × 1,00", { Comprimento: 2.40, Largura: 1.00, Lugares: 8 }),
u("mesa-jantar-4-tokstok-niara-redonda-110", "j-x", "Mesa de jantar redonda 4 lugares — tampo maciço, base de metal em X", { Comprimento: "L", Largura: "P", Altura: "A" }, { Lugares: 4, Formato: "redonda", Estilo_base: "x", Espessura_tampo: 0.05, Tampo: "madeira escura", Pe: "metal preto" }, "A espessura do tampo não consta da ficha: 0,05 m, medida usual."),
u("mesa-jantar-6-tokstok-mak-redonda-135", "j-ped", "Mesa de jantar redonda 6 lugares — pedestal cônico laqueado", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 6, Formato: "redonda", Estilo_base: "pedestal", Tampo: "laca branca", Pe: "laca branca" }),
u("mesa-jantar-6-tokstok-trevo-oval-165x90", "j-trev", "Mesa de jantar oval 6 lugares — pernas abertas com travessa", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 6, Formato: "estadio", Estilo_base: "trevo", Tampo: "madeira nogueira", Pe: "madeira nogueira" }),
u("mesa-jantar-6-tokstok-quest-160x90", "j-plac", "Mesa de jantar retangular 6 lugares — pés em lâmina inclinada", { Comprimento: "L", Largura: "P", Altura: "A" }, { Lugares: 6, Estilo_base: "placa", Espessura_tampo: 0.03, Tampo: "laca branca", Pe: "madeira escura" }, "A espessura do tampo não consta da ficha: 0,03 m, medida usual."),
u("mesa-jantar-8-tokstok-organic-240x120", "j-tamb", "Mesa de jantar 8 lugares — tampo estádio sobre dois tambores", { Comprimento: "L", Largura: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Lugares: 8, Formato: "estadio", Estilo_base: "tambores", Tampo: "madeira freijo", Pe: "madeira freijo" })],
gerar: function (P, Q) {
var R = Q.Comprimento, S = Q.Largura, T = Q.Altura, U = Q.Espessura_tampo, V = Math.round(Q.Lugares), W = r(Q.Formato, "retangular"), X = r(Q.Estilo_base, "pes"), Y = Math.PI;
if (W === "redonda" || W === "oval") P.prisma(Q.Tampo, 0, T - U, 0, c.contornoElipse(R / 2, S / 2, 48), U);
else if (W === "estadio") P.prisma(Q.Tampo, 0, T - U, 0, c.contornoRR(R, S, S / 2 - 0.002, 6), U);
else P.caixaR(Q.Tampo, 0, T - U, 0, R, U, S, 0.012);
var Z = T - U;
if (X === "pedestal") { var _ = Math.min(0.32, Math.min(R, S) * 0.24); P.torno(Q.Pe, 0, 0, 0, [[_, 0], [_, 0.01], [_ * 0.55, Z]], { seg: 28 }); }
else if (X === "x") {
[-1, 1].forEach(function (ha) { P.caixa(Q.Pe, ha * 0.2, 0.03, 0, 0.06, Z - 0.03, 0.14); });
w.barra(P, Q.Pe, [-0.33, 0.02, -0.33], [0.33, 0.02, 0.33], 0.026, 0.026, 8); w.barra(P, Q.Pe, [-0.33, 0.02, 0.33], [0.33, 0.02, -0.33], 0.026, 0.026, 8);
} else if (X === "trevo") {
P.caixa(Q.Pe, 0, Z - 0.06, 0, R * 0.5, 0.06, 0.06);
[-1, 1].forEach(function (ha) { [-1, 1].forEach(function (ia) { w.barra(P, Q.Pe, [ha * R * 0.2 + ha * 0.04, 0, ia * (S / 2 - 0.2)], [ha * R * 0.22, Z - 0.01, 0], 0.022, 0.03, 8); }); });
P.caixa(Q.Pe, 0, 0.3, 0, R * 0.4, 0.035, 0.035);
} else if (X === "placa") {
[-1, 1].forEach(function (ha) { P.caixa(Q.Pe, ha * (R / 2 - 0.2), 0, 0, 0.04, Z, S - 0.3, { rotZ: ha * 8 }); P.caixa(Q.Pe, ha * (R / 2 - 0.2 + 0.065), 0, 0, 0.1, 0.03, S - 0.2); });
P.caixa(Q.Pe, 0, Z - 0.05, 0, R - 0.7, 0.05, 0.05);
} else if (X === "tambores") {
var $ = Math.min(0.25, S * 0.17);
[-1, 1].forEach(function (ha) { P.prisma(Q.Pe, ha * R * 0.24, 0, 0, c.contornoElipse($, $, 28), Z); });
} else {
P.caixa(Q.Pe, 0, T - U - 0.06, 0, R - 0.5, 0.06, 0.07);
[-1, 1].forEach(function (ha) { [-1, 1].forEach(function (ia) { P.tronco(Q.Pe, ha * (R / 2 - 0.2), 0, ia * (S / 2 - 0.12), 0.075, 0.075, 0.05, 0.05, T - U - 0.0); }); });
}
if (!Q.Cadeiras) return;
if (W === "redonda") {
var aa = R / 2 + 0.02;
for (var ba = 0; ba < V; ba++) { var ca = 360 * ba / V; P.grupo(aa * Math.sin(ca * Y / 180), 0, -aa * Math.cos(ca * Y / 180), -ca, function (ha) { w.cadeiraJantar(ha, Q.Tecido, Q.Pe); }); }
return;
}
var da = V >= 8 ? 3 : 2, ea = V >= 6;
for (var fa = 0; fa < da; fa++) {
var ga = (-0.5 + (fa + 0.5) / da) * (R - 0.35);
P.grupo(ga, 0, -S / 2 - 0.02, 0, function (ha) { w.cadeiraJantar(ha, Q.Tecido, Q.Pe); });
P.grupo(ga, 0, S / 2 + 0.02, 180, function (ha) { w.cadeiraJantar(ha, Q.Tecido, Q.Pe); });
}
if (ea) { P.grupo(-R / 2 - 0.02, 0, 0, 90, function (ha) { w.cadeiraJantar(ha, Q.Tecido, Q.Pe); }); P.grupo(R / 2 + 0.02, 0, 0, -90, function (ha) { w.cadeiraJantar(ha, Q.Tecido, Q.Pe); }); }
}
});
v({
id: "ra-mob-banqueta", centro: true, nome: "Banqueta alta", descricao: "Banqueta de ilha: assento estofado redondo com travessa para os pés e pernas de metal, ou com encosto, de concha moldada ou de balaústres. Os modelos de mercado mudam a construção; as cotas vêm da ficha do produto.",
parametros: [l("Altura_assento", "comprimento", 0.65, "Dimensões", "Balcão de 0,90 m: assento a 0,65 m. " + n), l("Diametro", "comprimento", 0.36, "Dimensões"), l("Estilo", "texto", "redonda", "Construção", "redonda, encosto, moldada ou windsor"),
l("Largura", "comprimento", 0.40, "Dimensões", "Estilos com encosto: largura do assento"), l("Profundidade", "comprimento", 0.45, "Dimensões", "Estilos com encosto: profundidade total"), l("Altura", "comprimento", 0.95, "Dimensões", "Estilos com encosto: altura total"),
l("Encosto_material", "material", "tecido bege", "Materiais", "Material do encosto"), l("Tecido", "material", "couro caramelo", "Materiais"), l("Estrutura", "material", "metal preto", "Materiais")],
tipos: [m("b65", "Assento a 0,65 m (balcão 0,90)", {}), m("b75", "Assento a 0,75 m (balcão 1,05)", { Altura_assento: 0.75 }), m("b45", "Assento a 0,45 m (mesa)", { Altura_assento: 0.45 }),
u("banqueta-bancada-tokstok-prosa", "b-enc", "Banqueta alta com encosto estofado — pernas de madeira com travessas", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "encosto", Tecido: "tecido bege", Encosto_material: "tecido bege", Estrutura: "madeira nogueira" }),
u("banqueta-bancada-tokstok-ares-palhinha", "b-pal", "Banqueta alta com encosto de palhinha", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "encosto", Tecido: "tecido bege", Encosto_material: "palha natural", Estrutura: "madeira nogueira" }),
u("banqueta-bancada-tokstok-bent", "b-mol", "Banqueta alta de concha moldada — pernas dobradas e aro para os pés", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "moldada", Tecido: "metal preto", Encosto_material: "metal preto", Estrutura: "metal preto" }),
u("banqueta-bancada-tokstok-skand", "b-win", "Banqueta alta de madeira com encosto de balaústres", { Largura: "L", Profundidade: "P", Altura: "A", Altura_assento: "altura_assento" }, { Estilo: "windsor", Tecido: "madeira clara", Encosto_material: "madeira clara", Estrutura: "madeira clara" })],
gerar: function (P, Q) {
var R = r(Q.Estilo, "redonda"), S = Q.Altura_assento;
if (R === "redonda") { w.banqueta(P, S, Q.Diametro, Q.Tecido, Q.Estrutura); return; }
var T = Q.Largura, U = Q.Profundidade, V = Q.Altura, W = Q.Estrutura, X = Q.Tecido, Y = Q.Encosto_material, Z = T / 2 - 0.03, _ = U / 2 - 0.035, $ = -U / 2 + 0.035;
if (R === "encosto") {
[-1, 1].forEach(function (ba) {
w.barra(P, W, [ba * (Z + 0.008), 0, _ + 0.012], [ba * Z, S - 0.05, _], 0.016, 0.02, 8);
w.barra(P, W, [ba * (Z + 0.008), 0, $ - 0.012], [ba * Z, V - 0.04, $], 0.016, 0.02, 8);
P.caixa(W, ba * Z, 0.28, (_ + $) / 2, 0.022, 0.022, _ - $); P.caixa(W, ba * Z, S - 0.09, (_ + $) / 2, 0.025, 0.04, _ - $);
});
P.caixa(W, 0, 0.28, _, 2 * Z, 0.022, 0.022); P.caixa(W, 0, 0.28, $, 2 * Z, 0.022, 0.022);
P.caixaR(X, 0, S - 0.07, 0.0, T - 0.02, 0.07, U - 0.06, 0.025);
P.caixaR(Y, 0, S + 0.03, $ - 0.005, T - 0.04, V - S - 0.03, 0.05, 0.02);
} else if (R === "moldada") {
_ = U / 2 - 0.015; $ = -U / 2 + 0.015;
[-1, 1].forEach(function (ba) {
w.barra(P, W, [ba * (Z - 0.01 + 0.02), 0, _ - 0.02 + 0.02], [ba * (Z - 0.01), S - 0.04, _ - 0.04], 0.014, 0.014, 8);
w.barra(P, W, [ba * (Z - 0.01 + 0.02), 0, $ + 0.02 - 0.02], [ba * (Z - 0.01), S - 0.04, $ + 0.04], 0.014, 0.014, 8);
});
P.caixaR(X, 0, S - 0.06, 0, T, 0.04, U - 0.12, 0.02, { k: 1 });
P.caixaR(X, 0, S - 0.04, $ + 0.045, T - 0.04, V - S + 0.04, 0.035, 0.015, { k: 1, rotX: -10 });
P.torno(g.INOX, 0, 0.3, 0, [[0.19, 0], [0.19, 0.012], [0.18, 0.012], [0.18, 0]], { seg: 24, ex: T / 0.4, ez: (_ - $) / 0.4 });
} else {
_ = U / 2 - 0.022; $ = -U / 2 + 0.022;
P.prisma(X, 0, S - 0.04, 0, c.contornoRR(T, U - 0.1, 0.07, 4), 0.04);
[-1, 1].forEach(function (ba) { [_, $].forEach(function (ca) { w.barra(P, W, [ba * (Z - 0.005 + 0.012), 0, ca + (ca > 0 ? 0.012 : -0.012)], [ba * (Z - 0.005), S - 0.04, ca], 0.013, 0.017, 8); }); });
[0.22, 0.3].forEach(function (ba) { P.caixa(W, 0, ba, 0, 2 * Z, 0.02, 0.02); P.caixa(W, 0, ba, 0.0, 0.02, 0.02, _ - $); });
for (var aa = 0; aa < 5; aa++) w.barra(P, W, [-Z + 2 * Z * aa / 4, S - 0.02, $ + 0.03], [-Z * 1.1 + 2.2 * Z * aa / 4, V - 0.04, $ - 0.005], 0.01, 0.01, 6);
P.caixaR(W, 0, V - 0.05, $ - 0.005, T - 0.01, 0.05, 0.035, 0.012, { k: 1 });
}
}
});
var C = "Medidas usuais de colchão no mercado brasileiro (solteiro 88×188, casal 138×188, queen 158×198, king 193×203 cm) — conferir o fabricante do colchão comprado; não verificado em catálogo único.";
var D = { Largura_colchao: "L", Comprimento_colchao: "P" };
function E(P, Q) {
var R = Q.Largura_colchao, S = Q.Comprimento_colchao, T = Q.Altura_base, U = Q.Altura_colchao, V = Q.Altura_cabeceira, W = r(Q.Estilo_cama, "box"), X;
var Y = Q.Largura_cama > 0 ? Q.Largura_cama : R + 0.06, Z = Q.Comprimento_cama > 0 ? Q.Comprimento_cama : S + 0.16, _ = T + U, $ = W === "estofada" ? 0.12 : (W === "metal" ? 0.04 : (W === "madeira" ? 0.05 : 0.0));
if (W === "box") {
X = 0.10 + S / 2 + 0.01;
var aa = R + 0.06;
P.caixaR(Q.Cabeceira, 0, 0.0, 0.05, aa + 0.16, V, 0.10, 0.04, { k: 2 });
P.caixaR(Q.Base, 0, 0.08, X + 0.02, aa, T - 0.08, S + 0.06, 0.025);
[[-1, 0.1], [1, 0.1], [-1, S], [1, S]].forEach(function (ra) { P.cil(g.PRETO, ra[0] * (aa / 2 - 0.06), 0, ra[1] + 0.1, 0.03, 0.08, { r2: 0.022, seg: 10 }); });
} else {
X = Math.min($ + 0.01 + S / 2, Z - S / 2);
if (W === "estofada") {
P.caixaR(Q.Base, 0, 0.1, Z / 2, Y - 0.04, T - 0.1, Z - 0.02, 0.03, { k: 1 });
[-1, 1].forEach(function (ra) { [0.12, Z / 2, Z - 0.12].forEach(function (sa) { P.cil(g.ESC, ra * (Y / 2 - 0.1), 0, sa, 0.022, 0.1, { r2: 0.018, seg: 8 }); }); });
P.caixaR(Q.Cabeceira, 0, T - 0.04, 0.06, Y, V - T + 0.04, 0.12, 0.04, { k: 1 });
[-1, 1].forEach(function (ra) { P.caixaR(Q.Cabeceira, ra * (Y / 2 - 0.04), T - 0.04, 0.2, 0.08, V - T - 0.25, 0.3, 0.035, { k: 1 }); });
} else if (W === "metal") {
var ba = 0.015, ca = Math.min(0.62, V * 0.65);
[-1, 1].forEach(function (ra) {
var sa = ra * (Y / 2 - ba);
w.barra(P, Q.Base, [sa, 0, ba], [sa, V, ba], ba, ba, 8); w.barra(P, Q.Base, [sa, 0, Z - ba], [sa, ca, Z - ba], ba, ba, 8);
w.barra(P, Q.Base, [sa, T - 0.06, ba], [sa, T - 0.06, Z - ba], 0.014, 0.014, 8);
});
P.cilH(Q.Base, 0, V - ba, ba, ba, Y - 2 * ba, "x", { seg: 8 }); P.cilH(Q.Base, 0, ca - ba, Z - ba, ba, Y - 2 * ba, "x", { seg: 8 });
P.cilH(Q.Base, 0, T - 0.12, ba, 0.012, Y - 2 * ba, "x", { seg: 6 }); P.cilH(Q.Base, 0, T - 0.12, Z - ba, 0.012, Y - 2 * ba, "x", { seg: 6 });
var da = Math.max(4, Math.round(Y / 0.1));
for (var ea = 1; ea < da; ea++) { var fa = -Y / 2 + Y * ea / da; w.barra(P, Q.Base, [fa, T - 0.12, ba], [fa, V - ba, ba], 0.007, 0.007, 6); w.barra(P, Q.Base, [fa, T - 0.12, Z - ba], [fa, ca - ba, Z - ba], 0.007, 0.007, 6); }
P.caixa(g.ESC, 0, T - 0.09, Z / 2, Y - 0.06, 0.03, Z - 0.06);
} else if (W === "plataforma") {
P.caixaR(Q.Base, 0, 0.12, Z / 2, Y, T - 0.12, Z, 0.04, { k: 1 });
[-1, 1].forEach(function (ra) { [0.3, Z - 0.3].forEach(function (sa) { P.caixa(g.ESC, ra * (Y / 2 - 0.25), 0, sa, 0.1, 0.12, 0.1); }); });
} else {
var ga = 0.05;
[-1, 1].forEach(function (ra) {
var sa = ra * (Y / 2 - ga / 2);
P.caixaR(Q.Base, sa, 0, ga / 2, ga, V, ga, 0.006, { k: 1 }); P.caixaR(Q.Base, sa, 0, Z - ga / 2, ga, Math.min(0.5, V * 0.6), ga, 0.006, { k: 1 });
P.caixa(Q.Base, sa, T - 0.2, Z / 2, 0.025, 0.15, Z - 2 * ga);
});
[0.62, 0.8, 0.98].forEach(function (ra) { P.caixa(Q.Base, 0, V * ra - 0.07, ga / 2, Y - 2 * ga, 0.1, 0.022); });
P.caixa(Q.Base, 0, Math.min(0.5, V * 0.6) - 0.16, Z - ga / 2, Y - 2 * ga, 0.13, 0.022);
P.caixa(Q.Base, 0, T - 0.07, Z / 2, Y - 2 * ga, 0.025, Z - 2 * ga);
}
}
P.caixaR(g.COLCHAO, 0, T, X, R, U, S, 0.06);
P.caixaR(Q.Roupa, 0, T + U - 0.03, X, Math.min(R + 0.02, Y), 0.045, S - 0.01, 0.02);
var ha = S * 0.64 + 0.04, ia = (W === "box" ? X + S / 2 + 0.03 : Math.min(X + S / 2 + 0.03, Z - 0.005)) - ha / 2;
var ja = W === "box" ? R + 0.05 : Math.min(R + 0.05, Y - 0.01), ka = W === "box" ? R / 2 + 0.035 : ja / 2 - 0.0225;
P.caixaR(Q.Edredom, 0, T + U - 0.005, ia, ja, 0.07, ha, 0.035);
[-1, 1].forEach(function (ra) { P.caixaR(Q.Edredom, ra * ka, T + 0.06, ia, 0.045, U - 0.05, ha, 0.02); });
P.caixaR(Q.Edredom, 0, T + U + 0.05, X + S / 2 - 0.2, Math.min(R + 0.03, ja), 0.08, 0.34, 0.04);
var la = Math.round(Q.Travesseiros), ma = X - S / 2 + 0.34;
for (var na = 0; na < la; na++) {
var oa = la === 1 ? 0 : (na % 2 ? 1 : -1), pa = Math.floor(na / 2), qa = la === 1 ? 0.6 : (R - 0.1) / (la > 2 ? 2 : la) - 0.05;
P.caixaR(Q.Roupa, la === 1 ? 0 : oa * (R / 4), _ - 0.01, ma + (la > 2 && na >= 2 ? 0.28 : 0), Math.min(0.7, qa), 0.14, 0.38, 0.06, { rotX: -7 });
}
}
var F = function (P, Q, R, S, T, U) { return u(P, Q, R, S, T, U); };
v({
id: "ra-mob-cama", nome: "Cama com cabeceira e colchão", descricao: "Cama com colchão, roupa de cama (lençol, edredom dobrado no pé e travesseiros) e cabeceira. Solteiro, casal, queen e king. Os modelos de mercado mudam a estrutura: base box baú, estofada com abas, tubo de metal, plataforma flutuante e madeira com tábuas; as cotas vêm da ficha do produto.",
parametros: [l("Largura_colchao", "comprimento", 1.58, "Dimensões", "Largura do colchão. " + C), l("Comprimento_colchao", "comprimento", 1.98, "Dimensões"), l("Altura_base", "comprimento", 0.30, "Dimensões", "Altura da base box (do piso ao topo)"), l("Altura_colchao", "comprimento", 0.26, "Dimensões"),
l("Altura_cabeceira", "comprimento", 1.10, "Dimensões", "Do piso ao topo da cabeceira"), l("Travesseiros", "inteiro", 2, "Construção"),
l("Largura_cama", "comprimento", 0, "Dimensões", "Largura EXTERNA da cama (ficha). 0 = automático (colchão + 0,06 m)"), l("Comprimento_cama", "comprimento", 0, "Dimensões", "Comprimento EXTERNO da cama (ficha). 0 = automático"),
l("Estilo_cama", "texto", "box", "Construção", "box, estofada, metal, plataforma ou madeira"),
l("Base", "material", "tecido grafite", "Materiais"), l("Cabeceira", "material", "tecido bege", "Materiais"), l("Roupa", "material", "roupa de cama", "Materiais"), l("Edredom", "material", "manta cinza", "Materiais")],
tipos: [m("sol", "Solteiro 0,88 × 1,88", { Largura_colchao: 0.88, Comprimento_colchao: 1.88, Travesseiros: 1, Altura_cabeceira: 1.00 }, C), m("cas", "Casal 1,38 × 1,88", { Largura_colchao: 1.38, Comprimento_colchao: 1.88 }, C), m("que", "Queen 1,58 × 1,98", {}, C), m("kin", "King 1,93 × 2,03", { Largura_colchao: 1.93, Comprimento_colchao: 2.03, Travesseiros: 4 }, C),
F("cama-casal-oppa-siena-estofada", "cas-estof", "Cama de casal estofada — base baixa sobre pés, cabeceira alta com abas", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 1.38, Comprimento_colchao: 1.88, Travesseiros: 2, Altura_base: 0.28, Estilo_cama: "estofada", Base: "tecido cinza", Cabeceira: "tecido cinza" }, "Colchão de casal 138 × 188 cm, informado na ficha; a altura da base não consta: 0,28 m, medida usual."),
F("cama-casal-tokstok-maboo-138", "cas-metal", "Cama de casal de tubo de metal — cabeceira e pé com barras", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 1.38, Comprimento_colchao: 1.88, Travesseiros: 2, Altura_base: 0.38, Estilo_cama: "metal", Base: "metal preto", Cabeceira: "metal preto" }, "Colchão de casal 138 × 188 cm (nome da ficha); a altura do estrado não consta: 0,38 m, medida usual."),
F("cama-king-abmaza-osaka-flutuante", "kin-plat", "Cama king de plataforma flutuante — base estofada sem cabeceira", { Largura_cama: "L", Comprimento_cama: "P", Altura_base: "A" }, { Largura_colchao: 1.93, Comprimento_colchao: 2.03, Travesseiros: 4, Altura_cabeceira: 0, Estilo_cama: "plataforma", Base: "linho natural", Cabeceira: "linho natural" }, "Altura total com pés de 27 cm (base 15 + pés 12), da ficha; o colchão king 193 × 203 cm é o da ficha."),
F("cama-solteiro-tokstok-vila-88", "sol-mad", "Cama de solteiro de madeira — estrado com cabeceira e peseira de tábuas", { Largura_cama: "L", Comprimento_cama: "P", Altura_cabeceira: "A" }, { Largura_colchao: 0.88, Comprimento_colchao: 1.88, Travesseiros: 1, Altura_base: 0.33, Estilo_cama: "madeira", Base: "madeira clara", Cabeceira: "madeira clara" }, "Colchão de solteiro 88 × 188 cm (nome da ficha); a altura do estrado não consta: 0,33 m, medida usual.")],
gerar: function (P, Q) { E(P, Q); }
});
v({
id: "ra-mob-criado", moveis: true, nome: "Criado-mudo", descricao: "Criado-mudo com gavetas, nicho aberto ou porta de correr, e pés. Os modelos de mercado mudam o corpo e os pés; as cotas vêm da ficha do produto.",
parametros: [l("Largura", "comprimento", 0.50, "Dimensões", n), l("Profundidade", "comprimento", 0.40, "Dimensões"), l("Altura", "comprimento", 0.50, "Dimensões", "Em geral na altura do colchão. " + n), l("Altura_pe", "comprimento", 0.15, "Dimensões"),
l("Gavetas", "inteiro", 2, "Construção", "Estilo gavetas: 1 a 4"), l("Estilo_corpo", "texto", "gavetas", "Construção", "gavetas, gaveta_nicho, nichos ou correr"), l("Estilo_pe", "texto", "preto", "Construção", "preto, reto ou palito"),
l("Corpo", "material", "madeira nogueira", "Materiais"), l("Frente", "material", "madeira nogueira", "Materiais", "Frente das gavetas e da porta")],
tipos: [m("c50", "50 × 40 × 50", {}), m("c40", "40 × 35 × 45", { Largura: 0.40, Profundidade: 0.35, Altura: 0.45 }),
u("criado-mudo-tokstok-devon-3-gavetas", "c-3g", "Criado-mudo de três gavetas — pés baixos quadrados", { Largura: "L", Profundidade: "P", Altura: "A" }, { Gavetas: 3, Altura_pe: 0.05, Estilo_pe: "reto", Corpo: "madeira clara", Frente: "madeira clara" }, "A altura dos pés não consta da ficha: 0,05 m, medida usual."),
u("criado-mudo-tokstok-mascavo-1-gaveta", "c-gn", "Criado-mudo de uma gaveta e nicho aberto", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "gaveta_nicho", Altura_pe: 0.04, Estilo_pe: "reto", Corpo: "madeira freijo", Frente: "madeira freijo" }, "A altura dos pés não consta da ficha: 0,04 m, medida usual."),
u("criado-mudo-tokstok-palhandi-porta-correr", "c-cor", "Criado-mudo de porta de correr com palhinha e nicho", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "correr", Altura_pe: 0.08, Estilo_pe: "reto", Corpo: "madeira clara", Frente: "palha natural" }, "A altura dos pés não consta da ficha: 0,08 m, medida usual."),
u("criado-mudo-mobly-guara-nichos", "c-nic", "Criado-mudo de nichos abertos deslocados — pés altos", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_corpo: "nichos", Altura_pe: 0.20, Estilo_pe: "reto", Corpo: "laca grafite", Frente: "madeira nogueira" }, "A altura dos pés não consta da ficha: 0,20 m, medida usual."),
u("criado-mudo-tokstok-lin-1-gaveta", "c-pal", "Criado-mudo de uma gaveta — pés palito abertos", { Largura: "L", Profundidade: "P", Altura: "A" }, { Gavetas: 1, Altura_pe: 0.30, Estilo_pe: "palito", Corpo: "laca branca", Frente: "laca branca" }, "A altura dos pés não consta da ficha: 0,30 m, medida usual.")],
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = Q.Altura_pe, V = T - U, W = r(Q.Estilo_pe, "preto"), X = r(Q.Estilo_corpo, "gavetas");
var Y = W === "palito" ? R / 2 - 0.06 : R / 2 - 0.05, Z = W === "palito" ? 0.07 : 0.06;
[[-1, Z], [1, Z], [-1, S - Z], [1, S - Z]].forEach(function (fa) {
if (W === "palito") w.barra(P, Q.Corpo, [fa[0] * (Y + 0.04), 0, fa[1] + (fa[1] > S / 2 ? 0.03 : -0.03)], [fa[0] * Y, U + 0.01, fa[1]], 0.014, 0.022, 8);
else if (W === "reto") P.caixaR(Q.Corpo, fa[0] * Y, 0, fa[1], 0.04, (X === "nichos" && fa[0] > 0 ? U + V * 0.48 : U) + 0.01, 0.04, 0.004, { k: 1 });
else P.tronco(g.PRETO, fa[0] * Y, 0, fa[1], 0.035, 0.035, 0.025, 0.025, U);
});
if (X === "nichos") {
var _ = R * 0.5, $ = V * 0.52;
w.carcaca(P, Q.Corpo, -R / 2 + _ / 2, U, S / 2, _, V * 0.48, S); w.carcaca(P, Q.Frente, R / 2 - _ / 2, U + V - $, S / 2, _, $, S);
return;
}
if (X === "gaveta_nicho" || X === "correr") w.carcaca(P, Q.Corpo, 0, U, S / 2 - 0.01, R, V, S - 0.02); else P.caixaR(Q.Corpo, 0, U, S / 2 - 0.01, R, V, S - 0.02, 0.006, { k: 1 });
var aa = (S - 0.06) * 0.85;
if (X === "gaveta_nicho") {
var ba = V * 0.38;
w.gaveta(P, "gaveta1", aa * 0.75, function () { w.porta(P, Q.Frente, 0, U + V - ba, S - 0.02, R - 0.03, ba - 0.01, 0.02, "liso"); w.cava(P, 0, U + V - 0.05, S, R * 0.4); w.gavetaCaixa(P, g.CLARA, 0, U + V - ba, S - 0.02, R - 0.03, ba - 0.01, aa); });
} else if (X === "correr") {
P.caixa(Q.Corpo, 0, U + V * 0.5, S / 2 - 0.01, R - 0.04, 0.018, S - 0.03);
w.correr(P, "porta1", R * 0.44, function () { P.caixa(Q.Frente, -R * 0.22, U + 0.02, S - 0.015, R * 0.5, V - 0.04, 0.02); P.caixa(Q.Corpo, -R * 0.22, U + 0.02, S - 0.015 + 0.0, R * 0.5 + 0.0, 0.025, 0.026); P.caixa(Q.Corpo, -R * 0.22, U + V - 0.045, S - 0.015, R * 0.5, 0.025, 0.026); });
} else {
var ca = Math.max(1, Math.min(4, Math.round(Q.Gavetas))), da = (V - 0.04 - 0.015 * (ca - 1)) / ca;
for (var ea = 0; ea < ca; ea++) {
(function (fa, ga) {
w.gaveta(P, "gaveta" + (ga + 1), aa * 0.75, function () { w.porta(P, Q.Frente, 0, fa, S - 0.02, R - 0.03, da, 0.02, "liso"); w.cava(P, 0, fa + da - 0.03, S, R * 0.5); w.gavetaCaixa(P, g.CLARA, 0, fa, S - 0.02, R - 0.03, da, aa); });
})(U + 0.02 + ea * (da + 0.015), ea);
}
}
}
});
v({
id: "ra-mob-guarda-roupa", moveis: true, nome: "Guarda-roupa (portas de correr ou de abrir)", descricao: "Armário de quarto com portas de correr em trilho ou de abrir, bagageiro, gavetas na base, rodapé recuado ou pés e puxadores. Os modelos de mercado mudam a frente (friso, lisa, ripada), a base e as gavetas; as cotas vêm da ficha do produto.",
parametros: [l("Largura", "comprimento", 2.40, "Dimensões", n), l("Profundidade", "comprimento", 0.60, "Dimensões"), l("Altura", "comprimento", 2.50, "Dimensões"), l("Altura_bagageiro", "comprimento", 0.45, "Dimensões", "0 = sem bagageiro"), l("Tipo_porta", "texto", "correr", "Construção", "correr ou abrir", "instancia"), l("Portas", "inteiro", 3, "Construção", "Folhas de porta (por faixa)"),
l("Gavetas", "inteiro", 0, "Construção", "Gavetas na base (portas de abrir): 0 a 8"), l("Estilo_frente", "texto", "friso", "Construção", "friso, liso ou ripado"), l("Estilo_base", "texto", "rodape", "Construção", "rodape ou pes"), l("Altura_rodape", "comprimento", 0.08, "Dimensões", "Altura do rodapé ou dos pés"), l("Estilo_puxador", "texto", "barra", "Construção", "barra ou cava"),
l("Corpo", "material", "madeira clara", "Materiais"), l("Frente", "material", "madeira freijo", "Materiais"), l("Espelho", "simnao", true, "Construção", "Uma folha com espelho")],
tipos: [m("g240c", "2,40 m — 3 portas de correr", {}), m("g300c", "3,00 m — 4 portas de correr", { Largura: 3.00, Portas: 4 }), m("g180a", "1,80 m — 4 portas de abrir", { Largura: 1.80, Portas: 4, Tipo_porta: "abrir", Altura: 2.40 }), m("g240a", "2,40 m — 6 portas de abrir", { Tipo_porta: "abrir", Portas: 6 }),
u("guarda-roupa-pronto-tokstok-mascavo-casal-2p-correr", "g-cor", "Guarda-roupa de casal de duas portas de correr — frente de madeira sobre pés", { Largura: "L", Profundidade: ["P", -3], Altura: "A" }, { Portas: 2, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_base: "pes", Altura_rodape: 0.08, Espelho: false, Corpo: "madeira freijo", Frente: "madeira freijo" }, "A altura dos pés não consta da ficha: 0,08 m, medida usual; o corpo tem 3 cm a menos que a profundidade da ficha por causa das folhas de correr."),
u("guarda-roupa-pronto-yescasa-logan-4p", "g-4p", "Guarda-roupa de quatro portas e duas gavetas — frente lisa, puxador cava", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 4, Tipo_porta: "abrir", Gavetas: 2, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_puxador: "cava", Espelho: false, Corpo: "laca branca", Frente: "laca branca" }),
u("guarda-roupa-pronto-tokstok-wink-2p-4gav", "g-2p", "Guarda-roupa de duas portas e quatro gavetas — frente lisa", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 2, Tipo_porta: "abrir", Gavetas: 4, Altura_bagageiro: 0, Estilo_frente: "liso", Estilo_puxador: "cava", Espelho: false, Corpo: "laca branca", Frente: "laca branca" }),
u("guarda-roupa-pronto-yescasa-ripado-6p-275", "g-rip", "Guarda-roupa de seis portas e seis gavetas — frentes ripadas", { Largura: "L", Profundidade: "P", Altura: "A" }, { Portas: 6, Tipo_porta: "abrir", Gavetas: 6, Altura_bagageiro: 0, Estilo_frente: "ripado", Estilo_puxador: "cava", Espelho: false, Corpo: "madeira freijo", Frente: "madeira freijo" })],
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = Q.Altura_rodape, V = 0.018, W = Math.max(2, Math.round(Q.Portas)), X = String(Q.Tipo_porta).toLowerCase() === "correr", Y = Q.Altura_bagageiro;
var Z = r(Q.Estilo_frente, "friso"), _ = r(Q.Estilo_base, "rodape"), $ = r(Q.Estilo_puxador, "barra"), aa = X ? 0 : Math.max(0, Math.min(8, Math.round(Q.Gavetas)));
if (_ === "pes") {
[-1, 1].forEach(function (Ba) { [0.07, S - 0.07].forEach(function (Ca) { P.tronco(g.PRETO, Ba * (R / 2 - 0.05), 0, Ca, 0.05, 0.05, 0.04, 0.04, U); }); });
} else P.caixa(g.PRETO, 0, 0, S / 2 - 0.04, R - 0.06, U, S - 0.1);
P.caixa(Q.Corpo, 0, U, S / 2, R, T - U, S - 0.02);
var ba = S - 0.02, ca = aa >= 6 ? 3 : (aa >= 4 ? 2 : (aa > 0 && R > 1.4 ? aa : 1)), da = aa > 0 ? Math.ceil(aa / ca) : 0, ea = da * 0.2, fa = T - U - Y - 0.03 - ea, ga = U + ea;
for (var ha = 0; ha < aa; ha++) {
(function (Ba) {
var Ca = Ba % ca, Da = Math.floor(Ba / ca), Ea = R / ca, Fa = -R / 2 + Ea * (Ca + 0.5), Ga = U + 0.01 + Da * 0.2;
w.gaveta(P, "gaveta" + (Ba + 1), (S - 0.1) * 0.6, function () {
w.porta(P, Q.Frente, Fa, Ga, ba, Ea - 0.01, 0.185, V, "liso");
if ($ === "cava") w.cava(P, Fa, Ga + 0.15, ba + V, Math.min(0.2, Ea * 0.5)); else w.puxador(P, Fa, Ga + 0.1, ba + V, Math.min(0.2, Ea * 0.5), false);
w.gavetaCaixa(P, g.CLARA, Fa, Ga, ba, Ea - 0.01, 0.185, S - 0.1);
});
})(ha);
}
function ia(Ba, Ca, Da, Ea, Fa) {
var Ga = Math.max(3, Math.round(Da / 0.05)), Ha = Da / Ga;
for (var Ia = 0; Ia < Ga; Ia++) P.caixa(Q.Frente, Ba - Da / 2 + Ha * (Ia + 0.5), Ca, Fa, Ha * 0.55, Ea, 0.012);
}
if (X) {
var ja = (R + 0.08 * (W - 1)) / W;
for (var ka = 0; ka < W; ka++) {
var la = -R / 2 + ja / 2 + ka * (R - ja) / (W - 1), ma = ba + 0.012 + (ka % 2) * 0.026;
var na = (Q.Espelho && ka === W - 1) ? g.ESPELHO : Q.Frente;
var oa = function () {
P.caixaR(na, la, U + 0.02, ma, ja, fa - 0.02, V, 0.004, { k: 1 });
if ($ === "cava") P.caixa(g.PRETO, la + (ka % 2 ? -1 : 1) * (ja / 2 - 0.03), U + fa * 0.45, ma + V / 2 + 0.003, 0.012, 0.3, 0.008);
else { w.cava(P, la + (ka % 2 ? -1 : 1) * (ja / 2 - 0.03), U + fa * 0.5, ma + V / 2 + 0.006, 0.01); P.caixa(g.PRETO, la + (ka % 2 ? -1 : 1) * (ja / 2 - 0.03), U + fa * 0.45, ma + V / 2 + 0.003, 0.012, 0.3, 0.008); }
};
if (ka % 2 === 1) w.correr(P, "folha" + (ka + 1), -(R - ja) / (W - 1), oa); else oa();
}
P.caixa(g.PRETO, 0, U + fa - 0.005, ba + 0.02, R, 0.02, 0.07);
} else {
var pa = R / W;
for (var qa = 0; qa < W; qa++) {
var ra = -R / 2 + pa * (qa + 0.5), sa = (Q.Espelho && qa === W - 1) ? g.ESPELHO : Q.Frente;
var ta = qa % 2 ? -1 : 1, ua = pa - 0.006;
w.giro(P, "porta" + (qa + 1), ra + ta * ua / 2, ga + fa * 0.5, ba + V / 2, ta, function () {
if (sa === g.ESPELHO) P.caixa(sa, ra, ga + 0.02, ba, pa - 0.006, fa - 0.02, 0.012);
else {
w.porta(P, sa, ra, ga + 0.02, ba, pa - 0.006, fa - 0.02, V, Z === "friso" ? "friso" : "liso");
if (Z === "ripado") ia(ra, ga + 0.04, pa - 0.05, fa - 0.06, ba + V);
}
if ($ === "cava") P.caixa(g.PRETO, ra + (qa % 2 ? 1 : -1) * (pa / 2 - 0.02), ga + fa * 0.5, ba + V + 0.003, 0.012, 0.3, 0.008);
else w.puxador(P, ra + (qa % 2 ? 1 : -1) * (pa / 2 - 0.05), ga + fa * 0.5, ba + V, 0.2, true);
});
}
}
if (Y > 0.05) { var va = Math.max(2, Math.round(R / 0.6)), wa = R / va; for (var xa = 0; xa < va; xa++) { var ya = -R / 2 + wa * (xa + 0.5), za = wa - 0.006, Aa = xa % 2 ? 1 : -1; w.giro(P, "bagageiro" + (xa + 1), ya + Aa * za / 2, T - Y / 2, ba + V / 2, Aa, function () { w.porta(P, Q.Frente, ya, T - Y, ba, za, Y - 0.01, V, "liso"); w.cava(P, ya, T - Y + 0.03, ba + V, 0.1); }); } }
}
});
v({
id: "ra-mob-closet", moveis: true, nome: "Módulo de closet aberto (cabideiro e prateleiras)", descricao: "Módulo de closet sem portas: cabideiro de tubo (simples ou duplo), prateleiras, calceiro inclinado, maleiro com portas, gaveteiro inferior e fundo. Vários módulos lado a lado formam o closet. Os modelos de mercado mudam a divisão interna pelas alturas do guia de marcenaria.",
parametros: [l("Largura", "comprimento", 1.20, "Dimensões", n), l("Profundidade", "comprimento", 0.55, "Dimensões"), l("Altura", "comprimento", 2.40, "Dimensões"), l("Prateleiras", "inteiro", 4, "Construção"), l("Gavetas", "inteiro", 2, "Construção"), l("Cabideiro_altura", "comprimento", 1.75, "Construção", "Do piso ao eixo do tubo"),
l("Cabideiro_altura2", "comprimento", 0, "Construção", "Do piso ao eixo do segundo tubo (cabideiro duplo). 0 = um só"), l("Altura_maleiro", "comprimento", 0, "Construção", "Altura do maleiro no topo, com duas portas. 0 = sem"), l("Altura_calceiro", "comprimento", 0, "Construção", "Altura do calceiro na base (prateleiras inclinadas). 0 = sem"),
l("Corpo", "material", "madeira clara", "Materiais"), l("Gaveta", "material", "madeira freijo", "Materiais"), l("Tubo", "material", "inox", "Materiais")],
tipos: [m("c120", "1,20 m", {}), m("c90", "0,90 m", { Largura: 0.90 }), m("c60", "0,60 m", { Largura: 0.60, Prateleiras: 5, Gavetas: 0 }),
u("arauco-guia-closet", "c-duplo", "Closet aberto de cabideiro duplo — camisas, blusas e jaquetas", { Profundidade: "P" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 1.04, Cabideiro_altura2: 1.99 }, "Peça pendurada de 90 a 110 cm: vão de 0,90 m (limite inferior da faixa) para caberem dois tubos em 2,40 m; tubos a 1,04 m e 1,99 m do piso (piso do vão 0,088 m + 0,90 m + 0,05 m de folga)."),
u("arauco-guia-closet", "c-longo", "Closet aberto de cabideiro longo — vestidos e casacos longos, com maleiro", { Profundidade: "P", Altura_maleiro: "maleiro" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 1.74 }, "Peça pendurada de 140 a 160 cm: vão de 1,60 m (limite superior da faixa); tubo a 1,74 m do piso (0,088 m + 1,60 m + 0,05 m). Maleiro de 45 cm no topo."),
u("arauco-guia-closet", "c-calc", "Closet aberto com calceiro e cabideiro de casacos e saias", { Profundidade: "P", Altura_calceiro: "calceiro" }, { Gavetas: 0, Prateleiras: 0, Cabideiro_altura: 2.11 }, "Calceiro de 75 cm na base; casacos e saias de 120 cm; tubo a 2,11 m do piso (0,088 m + 0,75 m + 0,018 m + 1,20 m + 0,05 m).")],
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = 0.018, V = Math.round(Q.Gavetas), W = Math.round(Q.Prateleiras), X = 0.07, Y = Q.Altura_calceiro, Z = Q.Altura_maleiro;
P.caixa(Q.Corpo, -R / 2 + U / 2, 0, S / 2, U, T, S); P.caixa(Q.Corpo, R / 2 - U / 2, 0, S / 2, U, T, S);
P.caixa(Q.Corpo, 0, 0, 0.005, R, T, 0.01);
P.caixa(Q.Corpo, 0, T - U, S / 2, R - 2 * U, U, S); P.caixa(g.PRETO, 0, 0, S / 2 - 0.03, R - 2 * U, X, S - 0.06); P.caixa(Q.Corpo, 0, X, S / 2, R - 2 * U, U, S);
var _ = 0.16, $ = X + U;
for (var aa = 0; aa < V; aa++) {
(function (ka, la) { w.gaveta(P, "gaveta" + (la + 1), (S - 0.1) * 0.7, function () { w.porta(P, Q.Gaveta, 0, ka, S - 0.01, R - 2 * U - 0.01, _ - 0.01, 0.02, "liso"); w.cava(P, 0, ka + _ - 0.035, S + 0.01, 0.15); w.gavetaCaixa(P, Q.Gaveta, 0, ka, S - 0.01, R - 2 * U - 0.01, _ - 0.01, S - 0.1); }); })($, aa);
$ += _;
}
function ba(ka) {
P.cilH(Q.Tubo, 0, ka, S / 2, 0.015, R - 2 * U, "x", { seg: 10 });
[-1, 1].forEach(function (la) { P.caixa(g.INOX, la * (R / 2 - U - 0.02), ka - 0.025, S / 2, 0.04, 0.05, 0.05); });
}
ba(Q.Cabideiro_altura);
if (Q.Cabideiro_altura2 > 0) ba(Q.Cabideiro_altura2);
for (var ca = 0; ca < W; ca++) { var da = T - U - 0.30 - ca * 0.30; if (da > Q.Cabideiro_altura + 0.05) P.caixa(Q.Corpo, 0, da, S / 2, R - 2 * U, U, S - 0.02); }
if (V > 0) P.caixa(Q.Corpo, 0, Math.max(X + U + V * _ + 0.30, 1.0), S / 2, R - 2 * U, U, S - 0.02);
if (Y > 0) {
var ea = Math.max(2, Math.round(Y / 0.15)), fa = X + U;
for (var ga = 0; ga < ea; ga++) {
var ha = fa + 0.05 + ga * (Y - 0.06) / ea;
P.caixa(Q.Corpo, 0, ha, S / 2 - 0.01, R - 2 * U, 0.014, S - 0.06, { rotX: -7 });
P.caixa(g.INOX, 0, ha + 0.035, S - 0.04, R - 2 * U - 0.02, 0.012, 0.012);
}
P.caixa(Q.Corpo, 0, fa + Y, S / 2, R - 2 * U, U, S - 0.02);
}
if (Z > 0.05) {
var ia = T - U - Z, ja = (R - 2 * U) / 2;
P.caixa(Q.Corpo, 0, ia, S / 2, R - 2 * U, U, S - 0.02);
[-1, 1].forEach(function (ka, la) {
w.giro(P, "maleiro" + (la + 1), ka * (R / 2 - U) , ia + U + (Z - U) / 2, S + 0.009, ka, function () { w.porta(P, Q.Gaveta, ka * ja / 2, ia + U, S, ja - 0.006, Z - U - U, 0.018, "liso"); w.cava(P, ka * 0.04, ia + U + 0.05, S + 0.018, 0.1); });
});
}
}
});
w.cadeiraEscritorio = function (P, Q) {
var R = 0.47;
for (var S = 0; S < 5; S++) { var T = S * 72 * Math.PI / 180; P.caixaR(g.PRETO, Math.cos(T) * 0.14, 0.05, Math.sin(T) * 0.14, 0.30, 0.025, 0.045, 0.01, { k: 1, rotY: -S * 72 }); P.cil(g.PRETO, Math.cos(T) * 0.27, 0.0, Math.sin(T) * 0.27, 0.025, 0.045, { seg: 8 }); }
P.cil(g.CROMO, 0, 0.06, 0, 0.025, R - 0.12, { seg: 10 });
P.caixaR(Q, 0, R - 0.07, 0, 0.50, 0.08, 0.48, 0.03);
P.caixaR(Q, 0, R + 0.01, -0.22, 0.46, 0.52, 0.07, 0.03, { rotX: -6 });
[-1, 1].forEach(function (U) { P.caixaR(g.PRETO, U * 0.27, R + 0.08, -0.02, 0.04, 0.03, 0.26, 0.012, { k: 1 }); P.caixa(g.PRETO, U * 0.27, R - 0.04, -0.02, 0.025, 0.12, 0.025); });
};
v({
id: "ra-mob-escrivaninha", moveis: true, nome: "Escrivaninha com cadeira", descricao: "Mesa de trabalho com tampo de madeira, gaveteiro suspenso ou módulo aberto e cadeira de escritório giratória com base estrela. A cadeira fica a 0,25 m da borda. Os modelos de mercado mudam os pés (painéis, tambores, cavaletes, quadro em U) e o gaveteiro; as cotas vêm da ficha do produto.",
parametros: [l("Largura", "comprimento", 1.40, "Dimensões", n), l("Profundidade", "comprimento", 0.60, "Dimensões"), l("Altura", "comprimento", 0.75, "Dimensões", "Altura usual de mesa de trabalho"), l("Com_cadeira", "simnao", true, "Construção"),
l("Espessura_tampo", "comprimento", 0.03, "Dimensões"), l("Estilo_pe", "texto", "paineis", "Construção", "paineis, tambor, cavalete ou u"), l("Gaveteiro", "texto", "gavetas", "Construção", "gavetas, prateleiras ou nenhum"), l("Formato_tampo", "texto", "retangular", "Dimensões", "retangular ou estadio"), l("Gaveta_central", "simnao", false, "Construção", "Gaveta rasa sob o tampo, no centro"),
l("Tampo", "material", "madeira nogueira", "Materiais"), l("Estrutura", "material", "metal preto", "Materiais"), l("Tecido", "material", "tecido grafite", "Materiais", "Estofado da cadeira")],
tipos: [m("e140", "1,40 × 0,60", {}), m("e120", "1,20 × 0,60", { Largura: 1.20 }), m("e160", "1,60 × 0,70", { Largura: 1.60, Profundidade: 0.70 }),
u("escrivaninha-tokstok-allure-170x72", "e-tamb", "Escrivaninha de tampo estádio sobre dois tambores, com gaveta rasa", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_pe: "tambor", Gaveteiro: "nenhum", Formato_tampo: "estadio", Gaveta_central: true, Tampo: "madeira freijo", Estrutura: "madeira freijo" }),
u("escrivaninha-tokstok-avril-110x55", "e-cav", "Escrivaninha de tampo claro sobre cavaletes em A", { Largura: "L", Profundidade: "P", Altura: "A", Espessura_tampo: "espessura_tampo" }, { Estilo_pe: "cavalete", Gaveteiro: "nenhum", Tampo: "laca branca", Estrutura: "madeira clara" }),
u("escrivaninha-tokstok-niara-140x60", "e-u", "Escrivaninha de tampo maciço — quadro de metal em U e gaveteiro suspenso", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_pe: "u", Gaveteiro: "gavetas", Espessura_tampo: 0.05, Tampo: "madeira escura", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,05 m, medida usual."),
u("escrivaninha-tokstok-simple-90x45", "e-pre", "Escrivaninha compacta — quadro de metal em U e módulo aberto", { Largura: "L", Profundidade: "P", Altura: "A" }, { Estilo_pe: "u", Gaveteiro: "prateleiras", Espessura_tampo: 0.025, Tampo: "laca grafite", Estrutura: "metal preto" }, "A espessura do tampo não consta da ficha: 0,025 m, medida usual.")],
gerar: function (P, Q) {
var R = Q.Largura, S = Q.Profundidade, T = Q.Altura, U = Q.Espessura_tampo, V = r(Q.Estilo_pe, "paineis"), W = r(Q.Gaveteiro, "gavetas"), X = T - U;
if (r(Q.Formato_tampo, "retangular") === "estadio") P.prisma(Q.Tampo, 0, X, S / 2, c.contornoRR(R, S, S / 2 - 0.002, 6), U);
else P.caixaR(Q.Tampo, 0, X, S / 2, R, U, S, Math.min(0.005, U / 2.5), { k: 1 });
if (V === "paineis") {
P.caixa(Q.Estrutura, -R / 2 + 0.03, 0, S / 2, 0.03, X, S - 0.08); P.caixa(Q.Estrutura, R / 2 - 0.03, 0, S / 2, 0.03, X, S - 0.08);
P.caixa(Q.Estrutura, 0, X - 0.25, 0.05, R - 0.1, 0.20, 0.015);
} else if (V === "tambor") {
var Y = Math.min(0.14, S * 0.2);
[-1, 1].forEach(function (ba) { P.prisma(Q.Estrutura, ba * (R / 2 - 0.3), 0, S / 2, c.contornoElipse(Y, Y, 28), X); });
} else if (V === "cavalete") {
[-1, 1].forEach(function (ba) {
var ca = ba * (R / 2 - 0.16);
w.barra(P, Q.Estrutura, [ca - 0.12, 0, S / 2], [ca, X - 0.01, S / 2], 0.02, 0.02, 8); w.barra(P, Q.Estrutura, [ca + 0.12, 0, S / 2], [ca, X - 0.01, S / 2], 0.02, 0.02, 8);
});
P.caixa(Q.Estrutura, 0, 0.12, S / 2, R - 0.2, 0.03, 0.03);
} else {
var Z = -(R / 2 - 0.05);
[0.04, S - 0.04].forEach(function (ba) { P.caixa(Q.Estrutura, Z, 0, ba, 0.03, X, 0.03); });
P.caixa(Q.Estrutura, Z, 0, S / 2, 0.03, 0.03, S - 0.04);
}
if (Q.Gaveta_central) w.gaveta(P, "gaveta0", (S - 0.2) * 0.7, function () { w.porta(P, Q.Tampo, 0, X - 0.075, S - 0.1, R * 0.3, 0.07, 0.016, "liso"); w.gavetaCaixa(P, g.CLARA, 0, X - 0.075, S - 0.1, R * 0.3, 0.07, S - 0.25); });
if (W === "gavetas") {
var _ = R / 2 - 0.30;
if (V === "u") _ = R / 2 - 0.22;
P.caixaR(g.CLARA, _, X - 0.42, S / 2, 0.40, 0.40, S - 0.12, 0.005, { k: 1 });
[0, 1].forEach(function (ba) {
w.gaveta(P, "gaveta" + (ba + 1), (S - 0.2) * 0.7, function () { w.porta(P, g.FREIJO, _, X - 0.41 + ba * 0.19, S - 0.06 + 0.01, 0.38, 0.18, 0.016, "liso"); w.cava(P, _, X - 0.41 + ba * 0.19 + 0.14, S - 0.06 + 0.026, 0.14); w.gavetaCaixa(P, g.CLARA, _, X - 0.41 + ba * 0.19, S - 0.05, 0.38, 0.18, S - 0.2); });
});
} else if (W === "prateleiras") {
var $ = Math.min(0.36, R * 0.4), aa = R / 2 - 0.02 - $ / 2;
[-1, 1].forEach(function (ba) { P.caixa(Q.Tampo, aa + ba * ($ / 2 - 0.009), 0, S / 2, 0.018, X, S - 0.02); });
[0.02, X * 0.5, X - 0.02].forEach(function (ba) { P.caixa(Q.Tampo, aa, ba - (ba > X * 0.9 ? 0.016 : 0.0), S / 2, $ - 0.036, 0.018, S - 0.02); });
P.caixa(Q.Tampo, aa, 0, 0.01, $ - 0.036, X, 0.01);
}
if (Q.Com_cadeira) P.grupo(-0.15, 0, S + 0.28, 180, function (ba) { w.cadeiraEscritorio(ba, Q.Tecido); });
}
});
function G(P, Q, R, S) {
var T = j[P.mob || P.id];
if (!T || !c) { S.ok = false; S.erros = (S.erros || []).concat(["o gerador de mobiliário \"" + (P.mob || P.id) + "\" não carregou"]); return S; }
var U = c.cena(), V = S.valores || {};
var W = null;
for (var X = 0; X < i.length; X++) if (i[X].id === (P.mob || P.id)) { W = i[X]; break; }
var Y = R && R.$tipo ? R.$tipo : null;
if (W) (W.parametros || []).forEach(function ($) {
if ($.formula || V[$.nome] !== undefined) return;
if (Y && Y[$.nome] !== undefined) V[$.nome] = $.tipoDado === "simnao" ? (Y[$.nome] === true || Y[$.nome] === 1 || Y[$.nome] === "1" || Y[$.nome] === "sim" || Y[$.nome] === "true") : Y[$.nome];
else if ($.valor !== undefined) V[$.nome] = $.valor;
});
try { T(U, V); } catch ($) { S.ok = false; S.erros = (S.erros || []).concat(["mobiliário \"" + P.nome + "\": " + $.message]); return S; }
if (U.avisos && U.avisos.length) S.avisos = (S.avisos || []).concat(U.avisos);
if (typeof U.quantidade === "number" && isFinite(U.quantidade) && S.quantitativo) S.quantitativo.quantidade = U.quantidade;
S.solidos = U.solidos(P.id.replace(/^ra-/, "") + ":");
S.caixa = U.env ? { x0: U.env.x0, y0: U.env.y0, z0: U.env.z0, x1: U.env.x1, y1: U.env.y1, z1: U.env.z1 } : null;
S.mob = { triangulos: U.triangulos(), pecas: S.solidos.length };
S.partesMoveis = U.partes.slice(); S.errosPartes = U.errosPartes.slice();
if (d && U.partes.length) {
var Z = d.checar(U.partes, S.caixa);
S.errosPartes = S.errosPartes.concat(Z.erros);
}
if (d) S.estadoPartes = { fracao: typeof U.estado === "number" ? U.estado : d.fracaoDe(V, R) };
if (S.errosPartes.length) { S.ok = false; S.erros = (S.erros || []).concat(S.errosPartes); }
var _ = k[P.id] ? P.id : (P.mob && k[P.mob] ? P.mob : null);
if (_) { try { S.simboloPlanta = k[_](V); } catch ($) { } }
return S;
}
function H(P) { return JSON.parse(JSON.stringify(P)); }
function I(P, Q) {
var R = null, S = j[P]; i.forEach(function (U) { if (U.id === P) R = U; });
if (!R) throw new Error("família \"" + P + "\" não existe para receber tipos novos");
function T(U, V, W) { if (U.some(function (X) { return X[V] === W[V]; })) throw new Error(P + ": \"" + W[V] + "\" já existe"); U.push(W); }
(Q.parametros || []).forEach(function (U) { T(R.parametros, "nome", U); });
(Q.tipos || []).forEach(function (U) { T(R.tipos, "id", U); });
if (Q.gerar) j[P] = function (U, V) { return Q.quando(V) ? Q.gerar(U, V) : S(U, V); };
return R;
}
function J() {
var P = a.FamiliasRA || b("FamiliasRA", "familiasra.js");
if (P && P.registrar) P.registrar(H(i));
}
var K = { "madeira nogueira": "#6b4a32", "madeira clara": "#b58a55", "madeira escura": "#3b2a20", "madeira deck": "#6a3d25", "madeira freijo": "#a27240", "laca branca": "#f2f2ef", "laca grafite": "#3a3d40",
"metal preto": "#1f2023", "inox": "#d0d4d8", "metal cromado": "#cfd3d8", "latão": "#b89b47", "marmore branco": "#ece9e4", "quartzo branco": "#e9e8e4", "granito preto": "#1d1e20", "vidro": "#9fd3f0", "espelho": "#c9d3d8", "vidro fume": "#4a5560",
"louça branca": "#f4f4f2", "tela preta": "#0b0c0e", "couro caramelo": "#9a5f34", "colchao": "#e9e5dc", "roupa de cama": "#e2ded4", "manta cinza": "#9a9a98", "cimento queimado": "#9b9a96", "tijolo refratario": "#c79a6a", "tijolinho aparente": "#b5683f", "tijolinho escuro": "#5d4a40",
"pedra cinza": "#8a8d8f", "acrilico branco": "#f7f7f5", "borracha preta": "#1a1a1a", "linho natural": "#cdbfa6", "terra": "#5a4332", "ceramica terracota": "#b5623c", "tecido cinza": "#777a7e", "tecido bege": "#b09b7e",
"tecido grafite": "#35383c", "tecido verde": "#5a7058", "tecido terracota": "#b4603f", "tecido azul": "#4a6a8a", "tronco palmeira": "#6a5238", "casca de arvore": "#7b6a5a", "folha verde escura": "#2f5a2e", "folha verde": "#4a7f35",
"palha natural": "#c9b17f", "pintura automotiva branca": "#eeeeec", "pintura automotiva prata": "#b9bdc2", "pintura automotiva grafite": "#4a4e54", "pintura automotiva preta": "#141518", "pintura automotiva vermelha": "#9e1b1b", "pintura automotiva azul": "#1f3f6e", "pneu": "#1b1c1e", "roda de liga": "#b8bcc1", "farol": "#dfe6ec", "lanterna vermelha": "#a0161a", "plástico preto": "#232427", "vidro automotivo": "#1c242c", "placa branca": "#f2f2ee", "folha verde clara": "#7fae4a", "folha variegada": "#6f9a48", "flor amarela": "#f2c53a", "flor rosa": "#e58aa6", "flor lilas": "#b48ad2", "flor azul": "#6f7fd8", "flor branca": "#f4f2ee", "grama esmeralda": "#3f7d2b", "grama amendoim": "#5f9b35", "seixo": "#d8d0c0" };
var L = {};
function M(P, Q) {
var R = null, S, T = a.Familia;
for (S = 0; S < i.length; S++) if (i[S].id === P) R = i[S];
if (!R || !T || !c || !a.document) return "";
var U = Q || (R.tipos[0] || {}).id, V = P + "|" + U;
if (L[V] != null) return L[V];
var W = T.avaliar(R, U, {});
L[V] = W && W.ok ? c.miniatura(W.solidos, 96, function (X) { return K[String(X).toLowerCase()] || "#9a9a9a"; }) : "";
return L[V];
}
function N(P) {
var Q = [], R, S;
function T(ma, na, oa, pa) { Q.push(ma, na, oa, pa); }
function U(ma) { for (var na = 0; na + 1 < ma.length; na++) T(ma[na][0], ma[na][1], ma[na + 1][0], ma[na + 1][1]); }
((P && P.copa) || []).forEach(function (ma) {
var na = ma.r, oa = ma.estilo || "arvore", pa, qa = [];
if (oa === "palmeira") {
pa = f(Math.round(na * 9), 8, 18);
for (R = 0; R < pa; R++) {
var ra = Math.PI * 2 * R / pa, sa = Math.cos(ra), ta = Math.sin(ra);
T(ma.x + sa * na * 0.12, ma.z + ta * na * 0.12, ma.x + sa * na, ma.z + ta * na);
var ua = ma.x + sa * na * 0.62, va = ma.z + ta * na * 0.62;
T(ua, va, ua + Math.cos(ra + 0.55) * na * 0.3, va + Math.sin(ra + 0.55) * na * 0.3); T(ua, va, ua + Math.cos(ra - 0.55) * na * 0.3, va + Math.sin(ra - 0.55) * na * 0.3);
}
return;
}
pa = oa === "arbusto" ? f(Math.round(na * 22), 12, 36) : f(Math.round(na * 9), 10, 22);
var wa = oa === "arbusto" ? 0.07 : 0.1, xa = pa * 5;
for (R = 0; R <= xa; R++) { var ya = Math.PI * 2 * R / xa, za = na * (1 + wa * Math.cos(ya * pa)) * 0.96; qa.push([ma.x + Math.cos(ya) * za, ma.z + Math.sin(ya) * za]); }
U(qa);
if (oa === "arvore") { var Aa = []; for (R = 0; R <= 24; R++) { var Ba = Math.PI * 2 * R / 24; Aa.push([ma.x + Math.cos(Ba) * na * 0.55, ma.z + Math.sin(Ba) * na * 0.55]); } U(Aa); }
});
((P && P.tronco) || []).forEach(function (ma) {
var na = []; for (R = 0; R <= 14; R++) { var oa = Math.PI * 2 * R / 14; na.push([ma.x + Math.cos(oa) * ma.r, ma.z + Math.sin(oa) * ma.r]); }
U(na); T(ma.x - ma.r * 1.7, ma.z, ma.x + ma.r * 1.7, ma.z); T(ma.x, ma.z - ma.r * 1.7, ma.x, ma.z + ma.r * 1.7);
});
if (P && P.linhas) for (S = 0; S + 3 < P.linhas.length; S += 4) T(P.linhas[S], P.linhas[S + 1], P.linhas[S + 2], P.linhas[S + 3]);
var V = P && P.faixa;
if (V) {
var W = V.larg / 2, X = V.prof / 2, Y = V.x - W, Z = V.x + W, _ = V.z - X, $ = V.z + X;
U([[Y, _], [Z, _], [Z, $], [Y, $], [Y, _]]);
if (V.trama) {
var aa = V.passo || 0.28;
for (var ba = -(W + X) + aa / 2; ba < W + X; ba += aa) { var ca = Math.max(-W, ba - X), da = Math.min(W, ba + X); if (da - ca > 0.02) T(V.x + ca, V.z + ba - ca, V.x + da, V.z + ba - da); }
if (V.trama === "cruzada") for (var ea = -(W + X) + aa / 2; ea < W + X; ea += aa) { var fa = Math.max(-W, -ea - X), ga = Math.min(W, -ea + X); if (ga - fa > 0.02) T(V.x + fa, V.z + ea + fa, V.x + ga, V.z + ea + ga); }
}
if (V.pontos) {
var ha = c.sorteio(5), ia = f(Math.round(V.larg * V.prof * 18), 10, 140);
for (S = 0; S < ia; S++) { var ja = V.x + ha.entre(-W + 0.04, W - 0.04), ka = V.z + ha.entre(-X + 0.04, X - 0.04), la = 0.025; T(ja - la, ka, ja, ka - la); T(ja, ka - la, ja + la, ka); T(ja + la, ka, ja, ka + la); T(ja, ka + la, ja - la, ka); }
}
}
return Q;
}
var O = {
linhasPlanta: N,
fichas: function () { return H(s); },
miniatura: M, CORES: K,
lista: function () { return H(i); }, obter: function (P) { for (var Q = 0; Q < i.length; Q++) if (i[Q].id === P) return H(i[Q]); return null; },
completar: G, gerador: function (P) { return j[P] || null; }, def: v, ampliar: I, H: w, MAT: g, P: l, T: m, registrar: J, TECIDOS: h,
ids: function () { return i.map(function (P) { return P.id; }); }
};
a.FamiliasMob = O;
J();
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
