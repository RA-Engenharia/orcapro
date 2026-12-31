/*RA:7b96f2d3ff0728ecfa4e836199f28702:5b0c2ded2052e8e1a28ff5cfc1deaf45*/
(function (a) {
"use strict";
function b(O, P) {
if (a[O]) return a[O];
if (typeof require === "function") { try { return require("./" + P); } catch (Q) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = b("PartesMoveis", "partesmoveis.js");
function e(O, P) { return typeof O === "number" && isFinite(O) ? O : P; }
function f(O, P, Q) { return O < P ? P : (O > Q ? Q : O); }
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
function l(O, P, Q, R, S, T) {
var U = { nome: O, tipoDado: P, escopo: T || "tipo", valor: Q, grupo: R || "Dimensões" };
if (S) U.descricao = S;
return U;
}
function m(O, P, Q, R) { var S = { id: O, nome: P, valores: Q || {} }; if (R) S.fonte = R; return S; }
var n = "Medida usual de mercado — conferir o modelo comprado.";
var o = " Origem: no piso, no meio da largura, com o FUNDO em Z = 0 (encostar na parede) e a frente em +Z.";
var p = " Origem: no piso, no centro da peça.";
var q = " Mobiliário não tem composição SINAPI: orçar à parte (quantitativo em unidade).";
function r(O, P) { return String(O == null || O === "" ? P : O).toLowerCase(); }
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
function t(O) { return Math.round(O * 10) / 1000; }
function u(O, P, Q, R, S, T) {
var U = s[O]; if (!U) throw new Error("ficha de mobiliário inexistente: " + O);
var V = { L: U[3], P: U[4], A: U[5] }, W = U[6] || {}, X = {}, Y = [];
Object.keys(R || {}).forEach(function (_) {
var $ = R[_], aa = 0, ba; if (Array.isArray($)) { aa = $[1]; $ = $[0]; } ba = V[$] != null ? V[$] : W[$];
if (typeof ba !== "number" || !(ba > 0)) throw new Error("a ficha " + O + " não traz \"" + $ + "\" (parâmetro " + _ + ")");
X[_] = t(ba + aa);
});
Object.keys(S || {}).forEach(function (_) { X[_] = S[_]; });
["L", "P", "A"].forEach(function (_) { if (V[_] > 0) Y.push(V[_]); });
var Z = m(P, Q, X, "Ficha pública de " + U[0] + ", consultada em " + U[2] + (Y.length ? " (" + Y.join(" × ") + " cm)" : "") + ": " + U[1] + (T ? ". " + T : ""));
Z.ficha = O;
return Z;
}
function v(O) {
var P = {
id: O.id, previa: "modelador", nome: O.nome, categoria: O.categoria || "mobiliario", hospedagem: "livre", geometria: "mob", mob: O.id, disciplina: "mobiliario",
descricao: O.descricao + (O.semOrigem ? "" : (O.centro ? p : o)) + q,
parametros: O.parametros, tipos: O.tipos,
quantitativo: { unidade: O.unidade || "un", quantidade: O.quantidade || "1", codigo: "", fonte: "", descricao: (O.quantDesc || O.nome) + " (orçar à parte)" }
};
if (O.fonteGeral) P.fonteMedidas = O.fonteGeral;
if (O.servicos) P.servicos = O.servicos;
if (O.moveis && d) P.parametros = P.parametros.concat(d.parametrosEstado());
i.push(P); j[O.id] = O.gerar; if (O.simbolo) k[O.id] = O.simbolo;
return P;
}
var w = {};
w.porta = function (O, P, Q, R, S, T, U, V, W) {
if (W === "friso" && T > 0.2 && U > 0.2) {
var X = Math.min(0.06, T / 5), Y = V * 0.55;
O.caixa(P, Q, R, S, T, U, Y);
O.caixa(P, Q, R, S + Y * 0.0, T, X, V); O.caixa(P, Q, R + U - X, S, T, X, V);
O.caixa(P, Q - T / 2 + X / 2, R + X, S, X, U - 2 * X, V); O.caixa(P, Q + T / 2 - X / 2, R + X, S, X, U - 2 * X, V);
} else O.caixaR(P, Q, R, S, T, U, V, Math.min(0.006, V / 2.5), { k: 1 });
};
w.puxador = function (O, P, Q, R, S, T, U) {
U = U || g.PRETO;
if (T) { O.cil(U, P, Q - S / 2, R + 0.03, 0.008, S, { seg: 8 }); O.cil(U, P, Q - S / 2 + 0.03, R, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); O.cil(U, P, Q + S / 2 - 0.03, R, 0.005, 0.03, { seg: 6, rotX: 90, centro: true }); }
else { O.cilH(U, P, Q, R + 0.03, 0.008, S, "x", { seg: 8 }); O.cilH(U, P - S / 2 + 0.03, Q, R + 0.015, 0.005, 0.03, "z", { seg: 6 }); O.cilH(U, P + S / 2 - 0.03, Q, R + 0.015, 0.005, 0.03, "z", { seg: 6 }); }
};
w.cava = function (O, P, Q, R, S, T) { O.caixa(T || g.PRETO, P, Q, R, S, 0.012, 0.012); };
w.giro = function (O, P, Q, R, S, T, U, V) { O.parte(P, { tipo: "giro", eixo: [Q, R, S], angulo: V || 105, sentido: T < 0 ? -1 : 1 }, U); };
w.gaveta = function (O, P, Q, R) { O.parte(P, { tipo: "gaveta", vetor: [0, 0, 1], curso: Q }, R); };
w.correr = function (O, P, Q, R) { O.parte(P, { tipo: "correr", vetor: [Q < 0 ? -1 : 1, 0, 0], curso: Math.abs(Q) }, R); };
w.gavetaCaixa = function (O, P, Q, R, S, T, U, V) {
var W = 0.012, X = Math.max(0.05, T - 0.05), Y = Math.max(0.04, U - 0.05), Z = Math.max(0.08, V);
O.caixa(P, Q, R + 0.02, S - Z / 2, X, W, Z);
O.caixa(P, Q - X / 2 + W / 2, R + 0.02, S - Z / 2, W, Y, Z); O.caixa(P, Q + X / 2 - W / 2, R + 0.02, S - Z / 2, W, Y, Z);
O.caixa(P, Q, R + 0.02, S - Z + W / 2, X, Y, W);
};
w.pe = function (O, P, Q, R, S, T, U, V, W) { O.tronco(P, Q, 0, R, U, U, T, T, S, { rotX: V, rotZ: W }); };
w.almofada = function (O, P, Q, R, S, T, U, V) { O.caixaR(P, Q, R, S, T, T, T * 0.28, T * 0.12, { k: 2, rotY: U || 0, rotX: V == null ? -12 : V }); };
w.barra = function (O, P, Q, R, S, T, U) {
var V = R[0] - Q[0], W = R[1] - Q[1], X = R[2] - Q[2], Y = Math.sqrt(V * V + W * W + X * X), Z;
if (Y < 1e-4) return;
if (W < 0) { Z = Q; Q = R; R = Z; V = -V; W = -W; X = -X; var _ = S; S = T == null ? S : T; T = _; }
O.cil(P, Q[0], Q[1], Q[2], S, Y, { r2: T == null ? S : T, rotZ: -Math.asin(f(V / Y, -1, 1)) * 180 / Math.PI, rotX: Math.atan2(X, W) * 180 / Math.PI, seg: U || 8 });
};
w.cadeiraJantar = function (O, P, Q) {
var R = 0.46, S = 0.46;
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (T) { O.tronco(Q, T[0] * (R / 2 - 0.03), 0, T[1] * (R / 2 - 0.03), 0.045, 0.045, 0.03, 0.03, S - 0.07, { rotX: T[1] * -4, rotZ: T[0] * 4 }); });
O.caixa(Q, 0, S - 0.07, 0, R, 0.035, R);
O.caixaR(P, 0, S - 0.035, 0.005, R - 0.02, 0.06, R - 0.02, 0.025);
O.caixa(Q, -R / 2 + 0.03, S - 0.035, -R / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
O.caixa(Q, R / 2 - 0.03, S - 0.035, -R / 2 + 0.03, 0.04, 0.46, 0.035, { rotX: -8 });
O.caixaR(P, 0, S + 0.14, -R / 2 + 0.03, R - 0.06, 0.30, 0.05, 0.02, { rotX: -8 });
};
w.banqueta = function (O, P, Q, R, S) {
var T = Q / 2;
[0, 90, 180, 270].forEach(function (U) { var V = U * Math.PI / 180; O.cil(S, Math.cos(V) * (T - 0.04), 0, Math.sin(V) * (T - 0.04), 0.014, P - 0.05, { r2: 0.011, rotZ: -Math.cos(V) * 5, rotX: Math.sin(V) * 5, seg: 8 }); });
O.torno(S, 0, P * 0.32, 0, [[T - 0.03, 0], [T - 0.03, 0.015], [T - 0.045, 0.015], [T - 0.045, 0]], { seg: 24 });
O.cil(S, 0, P - 0.06, 0, T - 0.02, 0.02, { seg: 24 });
O.torno(R, 0, P - 0.05, 0, [[0, 0], [T, 0.0], [T, 0.04], [T - 0.02, 0.05], [0, 0.055]], { seg: 28 });
};
w.carcaca = function (O, P, Q, R, S, T, U, V) {
var W = 0.018;
O.caixa(P, Q - T / 2 + W / 2, R, S, W, U, V); O.caixa(P, Q + T / 2 - W / 2, R, S, W, U, V);
O.caixa(P, Q, R + U - W, S, T - 2 * W, W, V); O.caixa(P, Q, R, S, T - 2 * W, W, V); O.caixa(P, Q, R + W, S - V / 2 + 0.005, T - 2 * W, U - 2 * W, 0.01);
};
w.MAT = g; w.TECIDOS = h; w.P = l; w.T = m; w.def = v; w.USUAL = n; w.clamp = f; w.num = e;
var x = function (O) { return l("Tecido", "material", O || "tecido cinza", "Materiais", "Revestimento do estofado: " + h.join(", ") + "."); };
function y(O, P, Q) {
var R = P.Largura, S = P.Profundidade, T = P.Altura, U = P.Altura_assento, V = P.Braco, W = Math.max(1, Math.round(P.Lugares)), X = P.Tecido, Y = P.Pe;
var Z = r(P.Estilo_braco, "reto"), _ = r(P.Estilo_pe, "conico"), $ = r(P.Estilo_encosto, "solto");
var aa = P.Vao_pes > 0 ? f(P.Vao_pes, 0.04, U - 0.22) : 0.13, ba = 0.17, ca = U - ba + 0.01;
var da = P.Altura_braco > 0 ? P.Altura_braco : U + 0.17, ea = Z === "madeira";
if (ea) V = Math.min(V, 0.10);
var fa = Q ? f(P.Largura_chaise, 0.7, R - 2 * V - 0.5) : 0, ga = Q ? Math.max(P.Comprimento_chaise, S + 0.2) : S;
var ha = String(P.Lado_chaise).toLowerCase() === "esquerda" ? -1 : 1;
var ia = [[-R / 2 + 0.1, 0.1], [R / 2 - 0.1, 0.1], [-R / 2 + 0.1, S - 0.1], [R / 2 - 0.1, S - 0.1]];
if (Q) { ia.push([ha * (R / 2 - 0.1), ga - 0.1]); ia.push([ha * (R / 2 - fa + 0.1), ga - 0.1]); }
if (ea) {
[-1, 1].forEach(function (Aa) {
var Ba = Aa * (R / 2 - 0.02);
[0.05, S - 0.05].forEach(function (Ca) { O.caixaR(Y, Ba, 0, Ca, 0.04, da, 0.05, 0.008, { k: 1 }); });
O.caixaR(Y, Ba, da - 0.035, S / 2, 0.04, 0.035, S - 0.05, 0.008, { k: 1 });
O.caixa(Y, Ba, aa + 0.02, S / 2, 0.03, 0.04, S - 0.05);
});
} else if (_ === "palito") {
ia.forEach(function (Aa) { var Ba = Aa[0] > 0 ? 1 : -1, Ca = Aa[1] > S / 2 ? 1 : -1; w.barra(O, Y, [Aa[0] + Ba * 0.035, 0, Aa[1] + Ca * 0.035], [Aa[0], aa + 0.01, Aa[1]], 0.011, 0.019, 8); });
} else if (_ === "rodape") {
var ja = aa - 0.05;
O.caixa(Y, 0, ja, 0.012, R - 0.01, 0.05, 0.024); O.caixa(Y, 0, ja, S - 0.012, R - 0.01, 0.05, 0.024);
[-1, 1].forEach(function (Aa) { O.caixa(Y, Aa * (R / 2 - 0.012), ja, S / 2, 0.024, 0.05, S - 0.05); });
ia.forEach(function (Aa) { O.tronco(Y, Aa[0], 0, Aa[1], 0.05, 0.05, 0.036, 0.036, ja + 0.005); });
} else ia.forEach(function (Aa) { O.tronco(Y, Aa[0], 0, Aa[1], 0.05, 0.05, 0.036, 0.036, aa + 0.01, { rotX: 0 }); });
O.caixaR(X, 0, aa, S / 2, R, ca - aa, S, 0.03, { k: 1 });
if (Q) O.caixaR(X, ha * (R / 2 - fa / 2), aa, (S + ga) / 2 - 0.01, fa, ca - aa, ga - S + 0.02, 0.03, { k: 1 });
[-1, 1].forEach(function (Aa) {
var Ba = (Q && Aa === ha) ? ga : S, Ca = Aa * (R / 2 - V / 2);
if (Z === "rolo") {
var Da = V / 2;
O.caixaR(X, Ca, aa, Ba / 2, V, da - Da - aa, Ba, Math.min(0.05, V / 3));
O.cilH(X, Ca, da - Da, Ba / 2, Da, Ba, "z", { seg: 14 });
} else if (ea) O.caixaR(X, Aa * (R / 2 - 0.04 - V / 2), ca, S / 2, V, da - 0.04 - ca, S - 0.12, 0.03);
else O.caixaR(X, Ca, aa, Ba / 2, V, da - aa, Ba, Math.min(0.05, V / 3));
});
var ka = R - 2 * V, la = ka / W, ma;
if ($ === "botone") {
O.caixaR(X, 0, ca, 0.075, ka, T - ca, 0.15, 0.05, { k: 1 });
var na = Math.max(2, Math.round(ka / 0.3)), oa = ca + ba + 0.1, pa = T - 0.12;
for (var qa = 0; qa < na; qa++) for (var ra = 0; ra < 2; ra++) {
var sa = -ka / 2 + ka * (qa + 0.5) / na, ta = ra ? pa : oa;
O.elipsoide(X, sa, ta, 0.152, 0.014, 0.014, 0.007, { seg: 8, aneis: 3 });
}
for (ma = 0; ma < W; ma++) O.caixaR(X, -ka / 2 + la * (ma + 0.5), ca, 0.15 + (S - 0.15) / 2, la - 0.012, ba, S - 0.15 - 0.015, 0.055);
} else {
O.caixaR(X, 0, ca, 0.095, ka, T - 0.1 - ca, 0.19, 0.04, { k: 1 });
for (ma = 0; ma < W; ma++) {
var ua = -ka / 2 + la * (ma + 0.5);
O.caixaR(X, ua, ca + ba - 0.02, 0.28, la - 0.012, (T - 0.013 - (ca + ba - 0.02)) / 0.988, 0.17, 0.06, { rotX: -9 });
O.caixaR(X, ua, ca, 0.19 + (S - 0.19) / 2, la - 0.012, ba, S - 0.19 - 0.015, 0.055);
}
}
if (Q) {
O.caixaR(X, ha * (R / 2 - fa / 2 - V / 2 + 0.005), ca, S + (ga - S) / 2 - 0.005, fa - V - 0.012, ba, ga - S + 0.005, 0.055);
}
var va = Math.max(0, Math.round(P.Almofadas)), wa = P.Cor_almofada;
for (var xa = 0; xa < va; xa++) {
var ya = (xa % 2 === 0) ? -1 : 1, za = Math.floor(xa / 2) * 0.19;
w.almofada(O, wa, ya * (ka / 2 - 0.27 - za), U + 0.02, 0.36 + (xa % 3) * 0.02, 0.42, ya * -14, -14);
}
}
var z = function (O) {
return [l("Largura", "comprimento", O, "Dimensões", "Largura total, com os braços. " + n), l("Profundidade", "comprimento", 0.95, "Dimensões", n), l("Altura", "comprimento", 0.88, "Dimensões", "Até o topo do encosto. " + n),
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
gerar: function (O, P) { y(O, P, false); }
});
v({
id: "ra-mob-sofa-l", nome: "Sofá em L com chaise", descricao: "Sofá com chaise comprida em uma das pontas. O lado e o tamanho da chaise são parâmetros. Os modelos de mercado mudam o pé (cônico, palito) e a altura do vão; as cotas vêm da ficha do produto.",
parametros: z(2.80).concat([l("Largura_chaise", "comprimento", 1.00, "Dimensões", "Largura da chaise"), l("Comprimento_chaise", "comprimento", 1.60, "Dimensões", "Profundidade total até a ponta da chaise"), l("Lado_chaise", "texto", "direita", "Construção", "direita ou esquerda (vista de frente)", "instancia")]),
tipos: [m("l260", "Chaise à direita — 2,60 m", { Largura: 2.60, Lugares: 3 }), m("l280", "Chaise à direita — 2,80 m", { Lugares: 3 }), m("l320", "Chaise à direita — 3,20 m", { Largura: 3.20, Lugares: 4, Almofadas: 4 }), m("l280e", "Chaise à esquerda — 2,80 m", { Lado_chaise: "esquerda" }),
u("sofa-canto-mobly-living-200-chaise", "l200-palito", "Sofá 3 lugares com chaise à esquerda — pés palito", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento" }, { Lugares: 3, Almofadas: 0, Lado_chaise: "esquerda", Profundidade: 0.88, Estilo_pe: "palito", Vao_pes: 0.18, Pe: "metal preto", Tecido: "tecido azul", Largura_chaise: 0.85 }, "Profundidade do assento, largura da chaise e vão dos pés não constam da ficha: 0,88 m, 0,85 m e 0,18 m, medidas usuais."),
u("sofa-canto-montreal-gavea-238", "l238", "Sofá de canto com chaise à direita — pés baixos", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 4, Almofadas: 0, Profundidade: 0.90, Tecido: "tecido grafite", Largura_chaise: 0.95 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,90 m e 0,95 m, medidas usuais."),
u("sofa-canto-imperio-bia-348", "l348", "Sofá de canto grande com chaise à direita", { Largura: "L", Comprimento_chaise: "P", Altura: "A", Altura_assento: "altura_assento", Vao_pes: "vao_pes" }, { Lugares: 5, Almofadas: 0, Profundidade: 0.95, Tecido: "tecido bege", Largura_chaise: 1.10 }, "Profundidade do assento e largura da chaise não constam da ficha: 0,95 m e 1,10 m, medidas usuais.")],
gerar: function (O, P) { y(O, P, true); }
});
function A(O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Altura_assento, U = P.Tecido, V = P.Pe, W = 0.14, X = r(P.Estilo, "estofada");
var Y = P.Altura_braco > 0 ? P.Altura_braco : T + 0.13;
if (X === "escandinava") {
[-1, 1].forEach(function (aa) {
var ba = aa * (Q / 2 - 0.021);
w.barra(O, V, [ba, 0, R / 2 - 0.021], [ba, Y - 0.02, R / 2 - 0.021], 0.021, 0.019, 8);
w.barra(O, V, [ba, 0, -R / 2 + 0.2], [ba, S - 0.017, -R / 2 + 0.02], 0.019, 0.017, 8);
w.barra(O, V, [ba, Y, R / 2 - 0.021], [ba, Y + 0.04, -R / 2 + 0.1], 0.016, 0.016, 8);
O.caixa(V, ba, T - 0.2, 0.0, 0.035, 0.035, R - 0.2);
});
O.caixaR(U, 0, T - 0.14, 0.04, Q - 0.1, 0.12, R * 0.72, 0.05);
O.caixaR(U, 0, T - 0.04, -R / 2 + 0.17, Q - 0.1, S - T - 0.02, 0.1, 0.05, { rotX: -16 });
} else if (X === "giratoria") {
var Z = Math.min(Q, R) / 2;
O.prisma(U, 0, T - 0.09, 0, c.contornoElipse(Q / 2 - 0.04, R / 2 - 0.02, 24), 0.08);
O.caixaR(U, 0, T - 0.02, -R / 2 + 0.07, Q - 0.1, S - T + 0.02, 0.07, 0.035, { k: 1, rotX: -10 });
[-1, 1].forEach(function (aa) { O.caixaR(U, aa * (Q / 2 - 0.045), T - 0.02, -R / 2 + 0.13, 0.05, 0.3, 0.13, 0.02, { rotZ: -aa * 4 }); });
O.cil(V, 0, T - 0.14, 0, 0.03, 0.06, { seg: 10 });
for (var _ = 0; _ < 4; _++) { var $ = (45 + 90 * _) * Math.PI / 180; w.barra(O, V, [Math.cos($) * (Q / 2 - 0.03) * 0.95, 0, Math.sin($) * (R / 2 - 0.02) * 0.95], [0, T - 0.1, 0], 0.016, 0.024, 8); }
} else if (X === "clube") {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (aa) { O.tronco(g.PRETO, aa[0] * (Q / 2 - 0.1), 0, aa[1] * (R / 2 - 0.1), 0.07, 0.07, 0.055, 0.055, 0.08); });
O.caixaR(U, 0, 0.07, 0, Q, T - 0.07 - 0.02, R, 0.05, { k: 1 });
O.caixaR(U, 0, T - 0.12, 0.05, Q - 2 * W - 0.04, 0.14, R - 0.2, 0.06);
[-1, 1].forEach(function (aa) {
O.caixaR(U, aa * (Q / 2 - W / 2), 0.07, 0, W, Y - 0.07 - W / 2, R, 0.05);
O.cilH(U, aa * (Q / 2 - W / 2), Y - W / 2, 0, W / 2, R, "z", { seg: 14 });
});
O.caixaR(U, 0, T - 0.06, -R / 2 + 0.17, Q - 0.02, S - T + 0.06, 0.24, 0.1, { k: 1, rotX: -8 });
} else if (X === "moldada") {
[-1, 1].forEach(function (aa) {
var ba = aa * (Q / 2 - 0.02);
w.barra(O, V, [ba, 0, R / 2 - 0.02], [ba, T - 0.08, R / 2 - 0.12], 0.02, 0.018, 8);
w.barra(O, V, [ba, 0, -R / 2 + 0.1], [ba, T - 0.08, -R / 2 + 0.2], 0.02, 0.018, 8);
w.barra(O, V, [ba, T - 0.08, -R / 2 + 0.2], [ba, S - 0.016, -R / 2 + 0.02], 0.018, 0.016, 8);
});
O.caixa(V, 0, T - 0.1, R / 2 - 0.18, Q - 0.1, 0.035, 0.035); O.caixa(V, 0, T - 0.1, -R / 2 + 0.2, Q - 0.1, 0.035, 0.035);
O.caixaR(U, 0, T - 0.07, -0.01, Q - 0.04, 0.03, R * 0.86, 0.012, { k: 1, rotX: -4 });
O.caixaR(U, 0, T - 0.04, -R / 2 + 0.17, Q - 0.04, S - T - 0.02, 0.03, 0.012, { k: 1, rotX: -26 });
} else {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (aa) { O.cil(V, aa[0] * (Q / 2 - 0.1), 0, aa[1] * (R / 2 - 0.1), 0.028, 0.2, { r2: 0.02, rotX: aa[1] * 7, rotZ: -aa[0] * 7, seg: 10 }); });
O.caixaR(U, 0, 0.17, 0, Q, T - 0.17 - 0.12, R, 0.04, { k: 1 });
O.caixaR(U, 0, T - 0.14, 0.04, Q - 2 * W, 0.15, R - 0.14, 0.06);
[-1, 1].forEach(function (aa) { O.caixaR(U, aa * (Q / 2 - W / 2), 0.17, 0, W, T + 0.13 - 0.17, R, 0.05); });
O.caixaR(U, 0, T - 0.05, -R / 2 + 0.1, Q - 2 * W + 0.02, S - T + 0.03, 0.2, 0.07, { rotX: -12 });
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
gerar: function (O, P) { A(O, P); }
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Espessura_tampo, U = String(P.Formato).toLowerCase(), V = r(P.Estilo_estrutura, "pes"), W = U === "redonda" || U === "oval";
if (V === "pedestal") {
O.caixaR(P.Tampo, 0, S - T, 0, Q, T, R, Math.min(0.12, R / 4), { k: 1 });
O.caixaR(P.Estrutura, 0, 0, 0, Q * 0.62, S - T, R * 0.62, Math.min(0.08, R / 6), { k: 1 });
} else if (V === "vidro") {
O.caixa(P.Tampo, 0, S - T, 0, Q, T, R);
[-1, 1].forEach(function (aa) { O.caixa(P.Tampo, aa * (Q / 2 - T / 2), 0, 0, T, S - T, R); [-1, 1].forEach(function (ba) { O.caixa(P.Estrutura, aa * (Q / 2 - T / 2), 0, ba * (R / 2 - 0.03), T, 0.006, 0.02); }); });
} else if (V === "moldura") {
var X = 0.035, Y = S - 0.03;
[-1, 1].forEach(function (aa) { [-1, 1].forEach(function (ba) { O.caixaR(P.Estrutura, aa * (Q / 2 - X / 2), 0, ba * (R / 2 - X / 2), X, S, X, 0.005, { k: 1 }); }); });
O.caixa(P.Estrutura, 0, Y, R / 2 - X / 2, Q - 2 * X, 0.03, X); O.caixa(P.Estrutura, 0, Y, -R / 2 + X / 2, Q - 2 * X, 0.03, X);
O.caixa(P.Estrutura, Q / 2 - X / 2, Y, 0, X, 0.03, R - 2 * X); O.caixa(P.Estrutura, -Q / 2 + X / 2, Y, 0, X, 0.03, R - 2 * X);
O.caixa(P.Tampo, 0, S - T - 0.006, 0, Q - 2 * X + 0.01, T, R - 2 * X + 0.01);
if (P.Prateleira) O.caixaR(g.ESC, 0, 0.12, 0, Q - 2 * X + 0.01, 0.02, R - 2 * X + 0.01, 0.004, { k: 1 });
} else if (V === "tripe") {
O.prisma(P.Tampo, 0, S - T, 0, c.contornoElipse(Q / 2, R / 2, 40), T);
for (var Z = 0; Z < 3; Z++) { var _ = (90 + 120 * Z) * Math.PI / 180; w.barra(O, P.Estrutura, [Math.cos(_) * Q * 0.4, 0, Math.sin(_) * R * 0.4], [Math.cos(_) * Q * 0.15, S - T, Math.sin(_) * R * 0.15], 0.009, 0.009, 8); }
O.torno(P.Estrutura, 0, 0.12, 0, [[Q * 0.27, 0], [Q * 0.27, 0.012], [Q * 0.265, 0.012], [Q * 0.265, 0]], { seg: 24 });
} else if (V === "tambor") {
O.prisma(P.Tampo, 0, 0, 0, c.contornoElipse(Q / 2, R / 2, 44), S);
} else if (W) {
var $ = c.contornoElipse(Q / 2, R / 2, 40);
O.prisma(P.Tampo, 0, S - T, 0, $, T);
O.torno(P.Estrutura, 0, 0, 0, [[0.16, 0], [0.16, 0.012], [0.06, 0.03], [0.05, S - T - 0.02], [0.2, S - T]], { seg: 20, ez: R / Q });
} else {
O.caixaR(P.Tampo, 0, S - T, 0, Q, T, R, 0.006, { k: 1 });
[-1, 1].forEach(function (aa) { [-1, 1].forEach(function (ba) { O.caixa(P.Estrutura, aa * (Q / 2 - 0.06), 0, ba * (R / 2 - 0.06), 0.025, S - T, 0.025); }); });
O.caixa(P.Estrutura, 0, S - T - 0.03, R / 2 - 0.06, Q - 0.1, 0.025, 0.025); O.caixa(P.Estrutura, 0, S - T - 0.03, -R / 2 + 0.06, Q - 0.1, 0.025, 0.025);
O.caixa(P.Estrutura, Q / 2 - 0.06, S - T - 0.03, 0, 0.025, 0.025, R - 0.1); O.caixa(P.Estrutura, -Q / 2 + 0.06, S - T - 0.03, 0, 0.025, 0.025, R - 0.1);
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Altura_rack, T = P.Altura_pe, U = P.Painel_largura, V = P.Painel_altura, W = r(P.Estilo_pe, "suspenso"), X = r(P.Estilo_rack, "portas");
var Y = P.TV_polegadas * 0.0254, Z = Y * 0.8719, _ = Y * 0.4905, $ = P.Altura_centro_tv, aa = P.Com_painel ? 0.05 : 0.0;
if (P.Com_painel) {
O.caixa(P.Painel, 0, 0, 0.0125, U, V, 0.025);
if (P.Painel_ripado) { var ba = Math.floor(U / 0.075); for (var ca = 0; ca < ba; ca++) O.caixa(P.Painel, -U / 2 + 0.0375 + ca * 0.075 + (U - ba * 0.075) / 2, 0.0, 0.025 + 0.0125, 0.04, V, 0.025); }
else O.caixa(g.LACA, 0, 0, 0.03, U, V, 0.006);
}
var da = aa + R / 2, ea = aa + R, fa, ga = Math.max(2, Math.round(Q / 0.6)), ha = Q / ga;
if (W === "palito") {
[-1, 1].forEach(function (oa) { [0.12, R - 0.1].forEach(function (pa) { w.barra(O, P.Rack, [oa * (Q / 2 - 0.12) + oa * 0.07, 0, aa + pa + (pa > R / 2 ? 0.04 : -0.04)], [oa * (Q / 2 - 0.12), T + 0.01, aa + pa], 0.014, 0.022, 8); }); });
} else if (W === "x") {
[-1, 1].forEach(function (oa) {
w.barra(O, g.PRETO, [oa * (Q / 2 - 0.02), 0, da], [oa * (Q / 2 - 0.12), T + 0.01, da], 0.006, 0.006, 6);
w.barra(O, g.PRETO, [oa * (Q / 2 - 0.02), 0, da + 0.02], [oa * (Q / 2 - 0.12), T + 0.01, da - 0.02], 0.006, 0.006, 6);
});
w.barra(O, g.PRETO, [-(Q / 2 - 0.06), T * 0.45, da], [(Q / 2 - 0.06), T * 0.45, da], 0.004, 0.004, 6);
}
O.caixaR(P.Rack, 0, T, da, Q, S, R, 0.006, { k: 1 });
if (X === "gavetas") {
var ia = Math.max(0.3, Q * 0.3);
[-1, 1].forEach(function (oa, pa) {
var qa = oa * (Q / 2 - ia / 2 - 0.015);
w.gaveta(O, "gaveta" + (pa + 1), (R - 0.1) * 0.7, function () { w.porta(O, g.FREIJO, qa, T + 0.012, ea, ia, S - 0.024, 0.02, "liso"); w.cava(O, qa, T + S - 0.05, ea + 0.02, ia * 0.4); w.gavetaCaixa(O, g.CLARA, qa, T + 0.012, ea, ia, S - 0.024, R - 0.1); });
});
O.caixa(g.GRAFITE, 0, T + 0.015, ea + 0.003, Q - 2 * ia - 0.06, S - 0.03, 0.006);
O.caixa(P.Rack, 0, T + S * 0.5, ea, Q - 2 * ia - 0.06, 0.018, 0.04);
} else if (X === "prateleiras") {
var ja = Math.max(2, Math.round(Q / 0.45));
O.caixa(g.GRAFITE, 0, T + 0.018, ea + 0.003, Q - 0.04, S - 0.036, 0.006);
for (fa = 1; fa < ja; fa++) O.caixa(P.Rack, -Q / 2 + Q * fa / ja, T + 0.018, ea, 0.018, S - 0.036, 0.04);
O.caixa(P.Rack, -Q / 2 + Q / ja * 0.5, T + S * 0.5, ea, Q / ja - 0.02, 0.018, 0.04);
O.caixa(P.Rack, Q / 2 - Q / ja * 0.5, T + S * 0.5, ea, Q / ja - 0.02, 0.018, 0.04);
} else if (X === "suspenso") {
[-1, 1].forEach(function (oa, pa) {
var qa = oa * (Q / 4);
w.gaveta(O, "gaveta" + (pa + 1), (R - 0.1) * 0.7, function () { w.porta(O, P.Rack, qa, T + 0.008, ea, Q / 2 - 0.016, S - 0.016, 0.018, "liso"); w.gavetaCaixa(O, g.CLARA, qa, T + 0.008, ea, Q / 2 - 0.016, S - 0.016, R - 0.1); });
});
} else {
for (fa = 0; fa < ga; fa++) {
var ka = -Q / 2 + ha * (fa + 0.5);
if (fa === 1 && ga >= 3) { O.caixa(g.GRAFITE, ka, T + 0.02, da, ha - 0.03, S - 0.04, R - 0.04); continue; }
var la = ha - 0.012, ma = fa % 2 ? 1 : -1;
w.giro(O, "porta" + (fa + 1), ka + ma * la / 2, T + S / 2, ea + 0.009, ma, function () { w.porta(O, P.Rack, ka, T + 0.01, ea, la, S - 0.02, 0.018, "liso"); w.cava(O, ka, T + S - 0.045, ea + 0.018, 0.12); });
}
}
O.caixa(g.PRETO, 0, T - 0.02, da, Q - 0.08, 0.02, R - 0.1);
if (P.Com_tv) {
var na = aa + 0.02;
O.caixaR(g.PRETO, 0, $ - _ / 2, na + 0.01, Z, _, 0.04, 0.008, { k: 1 });
O.caixa(g.TELA, 0, $ - _ / 2 + 0.01, na + 0.0305, Z - 0.02, _ - 0.02, 0.003);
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Profundidade, S = P.Altura, T = P.Altura_pe, U = P.Espessura_tampo, V = r(P.Estilo, "armario");
if (V === "console") {
var W = r(P.Estilo_pe, "reto"), X = Math.max(0, Math.min(3, Math.round(P.Gavetas))), Y = X > 0 || P.Porta_basculante ? 0.15 : 0.05, Z = S - U, _ = R / 2, $ = Q / 2 - 0.05, aa = R / 2 - 0.045;
if (P.Tampo_ripado) {
var ba = Math.max(4, Math.round(Q / 0.07)), ca = Q / ba;
for (var da = 0; da < ba; da++) O.caixa(P.Tampo, -Q / 2 + ca * (da + 0.5), Z, _, ca - 0.012, U, R);
O.caixa(P.Tampo, 0, Z - 0.012, _ - R / 2 + 0.02, Q, 0.012, 0.03); O.caixa(P.Tampo, 0, Z - 0.012, _ + R / 2 - 0.02, Q, 0.012, 0.03);
} else O.caixaR(P.Tampo, 0, Z, _, Q, U, R, Math.min(0.01, U / 2.5), { k: 1 });
if (W === "trapezio") {
[-1, 1].forEach(function (ma) {
[0.045, R - 0.045].forEach(function (na) { w.barra(O, P.Pe, [ma * (Q / 2 - 0.45), 0.03, na], [ma * (Q / 2 - 0.1), Z, na], 0.017, 0.017, 8); });
});
O.caixa(P.Pe, 0, 0, _, Q - 0.9 + 0.05, 0.035, 0.04);
O.caixa(P.Pe, 0, Z - 0.03, _, Q - 0.2, 0.03, 0.04);
} else [-1, 1].forEach(function (ma) {
[0.045, R - 0.045].forEach(function (na) {
var oa = na > R / 2 ? 1 : -1;
if (W === "inclinado") w.barra(O, P.Pe, [ma * (Q / 2 - 0.02), 0, na - oa * 0.01], [ma * (Q / 2 - 0.09), Z - Y, na - oa * 0.03], 0.014, 0.019, 8);
else if (W === "conico") O.tronco(P.Pe, ma * $, 0, na, 0.05, 0.05, 0.03, 0.03, Z - Y);
else O.caixaR(P.Pe, ma * $, 0, na, 0.04, Z - Y, 0.04, 0.005, { k: 1 });
});
});
if (X > 0 || P.Porta_basculante) {
O.caixaR(P.Corpo, 0, Z - Y, _, Q - 0.06, Y, R - 0.04, 0.004, { k: 1 });
if (P.Porta_basculante) O.caixa(g.VIDRO, 0, Z - Y + 0.012, R - 0.02 + 0.012, Q - 0.14, Y - 0.026, 0.006, { rotX: 0 });
} else {
O.caixa(P.Corpo, 0, Z - Y, R - 0.045, Q - 0.1, Y, 0.03); O.caixa(P.Corpo, 0, Z - Y, 0.045, Q - 0.1, Y, 0.03);
O.caixa(P.Corpo, Q / 2 - 0.045, Z - Y, _, 0.03, Y, R - 0.1); O.caixa(P.Corpo, -Q / 2 + 0.045, Z - Y, _, 0.03, Y, R - 0.1);
}
if (X > 0) {
var ea = (Q - 0.12) / X;
for (var fa = 0; fa < X; fa++) {
(function (ma, na) {
w.gaveta(O, "gaveta" + (na + 1), (R - 0.1) * 0.7, function () { w.porta(O, P.Corpo, ma, Z - Y + 0.012, R - 0.02, ea - 0.01, Y - 0.024, 0.02, "liso"); w.cava(O, ma, Z - Y * 0.5, R - 0.004, Math.min(0.1, ea * 0.4)); w.gavetaCaixa(O, g.CLARA, ma, Z - Y + 0.012, R - 0.02, ea - 0.01, Y - 0.024, R - 0.1); });
})(-Q / 2 + 0.06 + ea * (fa + 0.5), fa);
}
}
if (P.Prateleira_inferior) O.caixaR(P.Corpo, 0, 0.12, _, Q - 0.1, 0.022, R - 0.08, 0.004, { k: 1 });
return;
}
[[-1, 0.08], [1, 0.08], [-1, R - 0.08], [1, R - 0.08]].forEach(function (ma) { O.tronco(g.PRETO, ma[0] * (Q / 2 - 0.1), 0, ma[1], 0.04, 0.04, 0.028, 0.028, T, { rotZ: 0 }); });
O.caixaR(P.Corpo, 0, T, R / 2, Q - 0.02, S - T - 0.025, R - 0.02, 0.005, { k: 1 });
O.caixaR(P.Tampo, 0, S - 0.025, R / 2, Q, 0.025, R, 0.004, { k: 1 });
var ga = Math.max(2, Math.round(Q / 0.55)), ha = (Q - 0.04) / ga;
for (var ia = 0; ia < ga; ia++) {
var ja = -(Q - 0.04) / 2 + ha * (ia + 0.5), ka = ha - 0.008, la = ia % 2 ? 1 : -1;
w.giro(O, "porta" + (ia + 1), ja + la * ka / 2, T + (S - T - 0.025) / 2, R + 0.01, la, function () {
w.porta(O, P.Corpo, ja, T + 0.02, R, ka, S - T - 0.025 - 0.04, 0.02, "friso"); w.puxador(O, ja + (ia % 2 ? -1 : 1) * (ha / 2 - 0.05), T + (S - T) * 0.55, R + 0.02, 0.1, true);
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Espessura, T = Math.min(0.06, Math.min(Q, R) / 8), U = r(P.Estilo, "borda"), V = String(P.Formato).toLowerCase() === "redondo", W;
function X(ia, ja, ka, la, ma, na, oa) {
var pa = Math.max(2, Math.round((ma - la) / ja)), qa = (ma - la) / pa;
for (var ra = 0; ra < pa; ra++) {
var sa = la + qa * (ra + 0.5), ta = oa - na;
if (V) { var ua = 1 - Math.pow(sa / ((ma - la) / 2), 2); if (ua <= 0.01) continue; ta = (oa - na) * Math.sqrt(ua); }
if (ra % 2 === 0) O.caixa(ia, sa, S, 0, qa * 0.8, ka, ta - 0.004);
}
}
if (U === "sisal") {
if (V) { O.prisma(P.Borda, 0, 0, 0, c.contornoElipse(Q / 2, R / 2, 48), S); O.prisma(P.Miolo, 0, S, 0, c.contornoElipse(Q / 2 - 0.03, R / 2 - 0.03, 48), 0.001); }
else { O.caixaR(P.Borda, 0, 0, 0, Q, S, R, 0.003, { k: 1 }); O.caixa(P.Miolo, 0, S, 0, Q - 0.06, 0.001, R - 0.06); }
X(P.Desenho, 0.07, 0.0015, -Q / 2 + 0.04, Q / 2 - 0.04, -R / 2 + 0.04, R / 2 - 0.04);
} else if (U === "felpudo") {
var Y = Math.max(0.01, P.Fios);
if (V) {
var Z = Q / 2, _ = [[0, S], [Z * 0.2, S + Y * 0.9], [Z * 0.3, S + Y * 0.55], [Z * 0.45, S + Y], [Z * 0.58, S + Y * 0.6], [Z * 0.72, S + Y * 0.95], [Z * 0.84, S + Y * 0.55], [Z * 0.95, S + Y * 0.8], [Z, S + Y * 0.4], [Z, 0]];
O.torno(P.Miolo, 0, 0, 0, _, { seg: 40 });
} else {
var $ = Math.max(6, Math.round(R / 0.12)), aa = R / $;
O.caixaR(P.Borda, 0, 0, 0, Q, S, R, 0.004, { k: 1 });
for (W = 0; W < $; W++) O.caixaR(P.Miolo, 0, S, -R / 2 + aa * (W + 0.5), Q - 0.04, Y * (W % 2 ? 0.7 : 1), aa * 0.9, Math.min(0.01, Y / 2));
}
} else if (U === "trelica") {
var ba = Q / 2 - 0.03, ca = 0.25;
O.prisma(P.Borda, 0, 0, 0, c.contornoElipse(Q / 2, R / 2, 48), S);
O.prisma(P.Desenho, 0, S - 0.001, 0, c.contornoElipse(Q / 2 - 0.02, R / 2 - 0.02, 48), 0.0015);
O.prisma(P.Miolo, 0, S + 0.0004, 0, c.contornoElipse(Q / 2 - 0.05, R / 2 - 0.05, 48), 0.0012);
[45, -45].forEach(function (ia) {
var ja = Math.cos(ia * Math.PI / 180), ka = Math.sin(ia * Math.PI / 180);
for (var la = -ba + ca / 2; la < ba; la += ca) {
var ma = 2 * Math.sqrt(Math.max(0, ba * ba - la * la)) - 0.06; if (ma < 0.1) continue;
O.caixa(P.Desenho, la * ja, S + 0.0005, -la * ka, 0.03, 0.0016, ma, { rotY: ia });
}
});
} else if (U === "losangos") {
O.caixaR(P.Borda, 0, 0, 0, Q, S, R, 0.003, { k: 1 });
O.caixa(P.Miolo, 0, S - 0.0005, 0, Q - 0.1, 0.0015, R - 0.1);
var da = Math.max(2, Math.round(Q / 0.45)), ea = Math.max(2, Math.round(R / 0.45)), fa = Math.min((Q - 0.2) / da, (R - 0.2) / ea) / 1.414 * 0.92;
for (var ga = 0; ga < da; ga++) for (var ha = 0; ha < ea; ha++) O.caixa(P.Desenho, -Q / 2 + 0.1 + (Q - 0.2) * (ga + 0.5) / da, S + 0.0005, -R / 2 + 0.1 + (R - 0.2) * (ha + 0.5) / ea, fa, 0.0016, fa, { rotY: 45 });
} else if (V) { O.prisma(P.Borda, 0, 0, 0, c.contornoElipse(Q / 2, R / 2, 40), S); O.prisma(P.Miolo, 0, 0.0005, 0, c.contornoElipse(Q / 2 - T, R / 2 - T, 40), S + 0.001); }
else { O.caixaR(P.Borda, 0, 0, 0, Q, S, R, 0.004, { k: 1 }); O.caixa(P.Miolo, 0, 0.0005, 0, Q - 2 * T, S + 0.001, R - 2 * T); }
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
gerar: function (O, P) {
var Q = P.Comprimento, R = P.Largura, S = P.Altura, T = P.Espessura_tampo, U = Math.round(P.Lugares), V = r(P.Formato, "retangular"), W = r(P.Estilo_base, "pes"), X = Math.PI;
if (V === "redonda" || V === "oval") O.prisma(P.Tampo, 0, S - T, 0, c.contornoElipse(Q / 2, R / 2, 48), T);
else if (V === "estadio") O.prisma(P.Tampo, 0, S - T, 0, c.contornoRR(Q, R, R / 2 - 0.002, 6), T);
else O.caixaR(P.Tampo, 0, S - T, 0, Q, T, R, 0.012);
var Y = S - T;
if (W === "pedestal") { var Z = Math.min(0.32, Math.min(Q, R) * 0.24); O.torno(P.Pe, 0, 0, 0, [[Z, 0], [Z, 0.01], [Z * 0.55, Y]], { seg: 28 }); }
else if (W === "x") {
[-1, 1].forEach(function (ga) { O.caixa(P.Pe, ga * 0.2, 0.03, 0, 0.06, Y - 0.03, 0.14); });
w.barra(O, P.Pe, [-0.33, 0.02, -0.33], [0.33, 0.02, 0.33], 0.026, 0.026, 8); w.barra(O, P.Pe, [-0.33, 0.02, 0.33], [0.33, 0.02, -0.33], 0.026, 0.026, 8);
} else if (W === "trevo") {
O.caixa(P.Pe, 0, Y - 0.06, 0, Q * 0.5, 0.06, 0.06);
[-1, 1].forEach(function (ga) { [-1, 1].forEach(function (ha) { w.barra(O, P.Pe, [ga * Q * 0.2 + ga * 0.04, 0, ha * (R / 2 - 0.2)], [ga * Q * 0.22, Y - 0.01, 0], 0.022, 0.03, 8); }); });
O.caixa(P.Pe, 0, 0.3, 0, Q * 0.4, 0.035, 0.035);
} else if (W === "placa") {
[-1, 1].forEach(function (ga) { O.caixa(P.Pe, ga * (Q / 2 - 0.2), 0, 0, 0.04, Y, R - 0.3, { rotZ: ga * 8 }); O.caixa(P.Pe, ga * (Q / 2 - 0.2 + 0.065), 0, 0, 0.1, 0.03, R - 0.2); });
O.caixa(P.Pe, 0, Y - 0.05, 0, Q - 0.7, 0.05, 0.05);
} else if (W === "tambores") {
var _ = Math.min(0.25, R * 0.17);
[-1, 1].forEach(function (ga) { O.prisma(P.Pe, ga * Q * 0.24, 0, 0, c.contornoElipse(_, _, 28), Y); });
} else {
O.caixa(P.Pe, 0, S - T - 0.06, 0, Q - 0.5, 0.06, 0.07);
[-1, 1].forEach(function (ga) { [-1, 1].forEach(function (ha) { O.tronco(P.Pe, ga * (Q / 2 - 0.2), 0, ha * (R / 2 - 0.12), 0.075, 0.075, 0.05, 0.05, S - T - 0.0); }); });
}
if (!P.Cadeiras) return;
if (V === "redonda") {
var $ = Q / 2 + 0.02;
for (var aa = 0; aa < U; aa++) { var ba = 360 * aa / U; O.grupo($ * Math.sin(ba * X / 180), 0, -$ * Math.cos(ba * X / 180), -ba, function (ga) { w.cadeiraJantar(ga, P.Tecido, P.Pe); }); }
return;
}
var ca = U >= 8 ? 3 : 2, da = U >= 6;
for (var ea = 0; ea < ca; ea++) {
var fa = (-0.5 + (ea + 0.5) / ca) * (Q - 0.35);
O.grupo(fa, 0, -R / 2 - 0.02, 0, function (ga) { w.cadeiraJantar(ga, P.Tecido, P.Pe); });
O.grupo(fa, 0, R / 2 + 0.02, 180, function (ga) { w.cadeiraJantar(ga, P.Tecido, P.Pe); });
}
if (da) { O.grupo(-Q / 2 - 0.02, 0, 0, 90, function (ga) { w.cadeiraJantar(ga, P.Tecido, P.Pe); }); O.grupo(Q / 2 + 0.02, 0, 0, -90, function (ga) { w.cadeiraJantar(ga, P.Tecido, P.Pe); }); }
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
gerar: function (O, P) {
var Q = r(P.Estilo, "redonda"), R = P.Altura_assento;
if (Q === "redonda") { w.banqueta(O, R, P.Diametro, P.Tecido, P.Estrutura); return; }
var S = P.Largura, T = P.Profundidade, U = P.Altura, V = P.Estrutura, W = P.Tecido, X = P.Encosto_material, Y = S / 2 - 0.03, Z = T / 2 - 0.035, _ = -T / 2 + 0.035;
if (Q === "encosto") {
[-1, 1].forEach(function (aa) {
w.barra(O, V, [aa * (Y + 0.008), 0, Z + 0.012], [aa * Y, R - 0.05, Z], 0.016, 0.02, 8);
w.barra(O, V, [aa * (Y + 0.008), 0, _ - 0.012], [aa * Y, U - 0.04, _], 0.016, 0.02, 8);
O.caixa(V, aa * Y, 0.28, (Z + _) / 2, 0.022, 0.022, Z - _); O.caixa(V, aa * Y, R - 0.09, (Z + _) / 2, 0.025, 0.04, Z - _);
});
O.caixa(V, 0, 0.28, Z, 2 * Y, 0.022, 0.022); O.caixa(V, 0, 0.28, _, 2 * Y, 0.022, 0.022);
O.caixaR(W, 0, R - 0.07, 0.0, S - 0.02, 0.07, T - 0.06, 0.025);
O.caixaR(X, 0, R + 0.03, _ - 0.005, S - 0.04, U - R - 0.03, 0.05, 0.02);
} else if (Q === "moldada") {
Z = T / 2 - 0.015; _ = -T / 2 + 0.015;
[-1, 1].forEach(function (aa) {
w.barra(O, V, [aa * (Y - 0.01 + 0.02), 0, Z - 0.02 + 0.02], [aa * (Y - 0.01), R - 0.04, Z - 0.04], 0.014, 0.014, 8);
w.barra(O, V, [aa * (Y - 0.01 + 0.02), 0, _ + 0.02 - 0.02], [aa * (Y - 0.01), R - 0.04, _ + 0.04], 0.014, 0.014, 8);
});
O.caixaR(W, 0, R - 0.06, 0, S, 0.04, T - 0.12, 0.02, { k: 1 });
O.caixaR(W, 0, R - 0.04, _ + 0.045, S - 0.04, U - R + 0.04, 0.035, 0.015, { k: 1, rotX: -10 });
O.torno(g.INOX, 0, 0.3, 0, [[0.19, 0], [0.19, 0.012], [0.18, 0.012], [0.18, 0]], { seg: 24, ex: S / 0.4, ez: (Z - _) / 0.4 });
} else {
Z = T / 2 - 0.022; _ = -T / 2 + 0.022;
O.prisma(W, 0, R - 0.04, 0, c.contornoRR(S, T - 0.1, 0.07, 4), 0.04);
[-1, 1].forEach(function (aa) { [Z, _].forEach(function (ba) { w.barra(O, V, [aa * (Y - 0.005 + 0.012), 0, ba + (ba > 0 ? 0.012 : -0.012)], [aa * (Y - 0.005), R - 0.04, ba], 0.013, 0.017, 8); }); });
[0.22, 0.3].forEach(function (aa) { O.caixa(V, 0, aa, 0, 2 * Y, 0.02, 0.02); O.caixa(V, 0, aa, 0.0, 0.02, 0.02, Z - _); });
for (var $ = 0; $ < 5; $++) w.barra(O, V, [-Y + 2 * Y * $ / 4, R - 0.02, _ + 0.03], [-Y * 1.1 + 2.2 * Y * $ / 4, U - 0.04, _ - 0.005], 0.01, 0.01, 6);
O.caixaR(V, 0, U - 0.05, _ - 0.005, S - 0.01, 0.05, 0.035, 0.012, { k: 1 });
}
}
});
var C = "Medidas usuais de colchão no mercado brasileiro (solteiro 88×188, casal 138×188, queen 158×198, king 193×203 cm) — conferir o fabricante do colchão comprado; não verificado em catálogo único.";
var D = { Largura_colchao: "L", Comprimento_colchao: "P" };
function E(O, P) {
var Q = P.Largura_colchao, R = P.Comprimento_colchao, S = P.Altura_base, T = P.Altura_colchao, U = P.Altura_cabeceira, V = r(P.Estilo_cama, "box"), W;
var X = P.Largura_cama > 0 ? P.Largura_cama : Q + 0.06, Y = P.Comprimento_cama > 0 ? P.Comprimento_cama : R + 0.16, Z = S + T, _ = V === "estofada" ? 0.12 : (V === "metal" ? 0.04 : (V === "madeira" ? 0.05 : 0.0));
if (V === "box") {
W = 0.10 + R / 2 + 0.01;
var $ = Q + 0.06;
O.caixaR(P.Cabeceira, 0, 0.0, 0.05, $ + 0.16, U, 0.10, 0.04, { k: 2 });
O.caixaR(P.Base, 0, 0.08, W + 0.02, $, S - 0.08, R + 0.06, 0.025);
[[-1, 0.1], [1, 0.1], [-1, R], [1, R]].forEach(function (qa) { O.cil(g.PRETO, qa[0] * ($ / 2 - 0.06), 0, qa[1] + 0.1, 0.03, 0.08, { r2: 0.022, seg: 10 }); });
} else {
W = Math.min(_ + 0.01 + R / 2, Y - R / 2);
if (V === "estofada") {
O.caixaR(P.Base, 0, 0.1, Y / 2, X - 0.04, S - 0.1, Y - 0.02, 0.03, { k: 1 });
[-1, 1].forEach(function (qa) { [0.12, Y / 2, Y - 0.12].forEach(function (ra) { O.cil(g.ESC, qa * (X / 2 - 0.1), 0, ra, 0.022, 0.1, { r2: 0.018, seg: 8 }); }); });
O.caixaR(P.Cabeceira, 0, S - 0.04, 0.06, X, U - S + 0.04, 0.12, 0.04, { k: 1 });
[-1, 1].forEach(function (qa) { O.caixaR(P.Cabeceira, qa * (X / 2 - 0.04), S - 0.04, 0.2, 0.08, U - S - 0.25, 0.3, 0.035, { k: 1 }); });
} else if (V === "metal") {
var aa = 0.015, ba = Math.min(0.62, U * 0.65);
[-1, 1].forEach(function (qa) {
var ra = qa * (X / 2 - aa);
w.barra(O, P.Base, [ra, 0, aa], [ra, U, aa], aa, aa, 8); w.barra(O, P.Base, [ra, 0, Y - aa], [ra, ba, Y - aa], aa, aa, 8);
w.barra(O, P.Base, [ra, S - 0.06, aa], [ra, S - 0.06, Y - aa], 0.014, 0.014, 8);
});
O.cilH(P.Base, 0, U - aa, aa, aa, X - 2 * aa, "x", { seg: 8 }); O.cilH(P.Base, 0, ba - aa, Y - aa, aa, X - 2 * aa, "x", { seg: 8 });
O.cilH(P.Base, 0, S - 0.12, aa, 0.012, X - 2 * aa, "x", { seg: 6 }); O.cilH(P.Base, 0, S - 0.12, Y - aa, 0.012, X - 2 * aa, "x", { seg: 6 });
var ca = Math.max(4, Math.round(X / 0.1));
for (var da = 1; da < ca; da++) { var ea = -X / 2 + X * da / ca; w.barra(O, P.Base, [ea, S - 0.12, aa], [ea, U - aa, aa], 0.007, 0.007, 6); w.barra(O, P.Base, [ea, S - 0.12, Y - aa], [ea, ba - aa, Y - aa], 0.007, 0.007, 6); }
O.caixa(g.ESC, 0, S - 0.09, Y / 2, X - 0.06, 0.03, Y - 0.06);
} else if (V === "plataforma") {
O.caixaR(P.Base, 0, 0.12, Y / 2, X, S - 0.12, Y, 0.04, { k: 1 });
[-1, 1].forEach(function (qa) { [0.3, Y - 0.3].forEach(function (ra) { O.caixa(g.ESC, qa * (X / 2 - 0.25), 0, ra, 0.1, 0.12, 0.1); }); });
} else {
var fa = 0.05;
[-1, 1].forEach(function (qa) {
var ra = qa * (X / 2 - fa / 2);
O.caixaR(P.Base, ra, 0, fa / 2, fa, U, fa, 0.006, { k: 1 }); O.caixaR(P.Base, ra, 0, Y - fa / 2, fa, Math.min(0.5, U * 0.6), fa, 0.006, { k: 1 });
O.caixa(P.Base, ra, S - 0.2, Y / 2, 0.025, 0.15, Y - 2 * fa);
});
[0.62, 0.8, 0.98].forEach(function (qa) { O.caixa(P.Base, 0, U * qa - 0.07, fa / 2, X - 2 * fa, 0.1, 0.022); });
O.caixa(P.Base, 0, Math.min(0.5, U * 0.6) - 0.16, Y - fa / 2, X - 2 * fa, 0.13, 0.022);
O.caixa(P.Base, 0, S - 0.07, Y / 2, X - 2 * fa, 0.025, Y - 2 * fa);
}
}
O.caixaR(g.COLCHAO, 0, S, W, Q, T, R, 0.06);
O.caixaR(P.Roupa, 0, S + T - 0.03, W, Math.min(Q + 0.02, X), 0.045, R - 0.01, 0.02);
var ga = R * 0.64 + 0.04, ha = (V === "box" ? W + R / 2 + 0.03 : Math.min(W + R / 2 + 0.03, Y - 0.005)) - ga / 2;
var ia = V === "box" ? Q + 0.05 : Math.min(Q + 0.05, X - 0.01), ja = V === "box" ? Q / 2 + 0.035 : ia / 2 - 0.0225;
O.caixaR(P.Edredom, 0, S + T - 0.005, ha, ia, 0.07, ga, 0.035);
[-1, 1].forEach(function (qa) { O.caixaR(P.Edredom, qa * ja, S + 0.06, ha, 0.045, T - 0.05, ga, 0.02); });
O.caixaR(P.Edredom, 0, S + T + 0.05, W + R / 2 - 0.2, Math.min(Q + 0.03, ia), 0.08, 0.34, 0.04);
var ka = Math.round(P.Travesseiros), la = W - R / 2 + 0.34;
for (var ma = 0; ma < ka; ma++) {
var na = ka === 1 ? 0 : (ma % 2 ? 1 : -1), oa = Math.floor(ma / 2), pa = ka === 1 ? 0.6 : (Q - 0.1) / (ka > 2 ? 2 : ka) - 0.05;
O.caixaR(P.Roupa, ka === 1 ? 0 : na * (Q / 4), Z - 0.01, la + (ka > 2 && ma >= 2 ? 0.28 : 0), Math.min(0.7, pa), 0.14, 0.38, 0.06, { rotX: -7 });
}
}
var F = function (O, P, Q, R, S, T) { return u(O, P, Q, R, S, T); };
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
gerar: function (O, P) { E(O, P); }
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Altura_pe, U = S - T, V = r(P.Estilo_pe, "preto"), W = r(P.Estilo_corpo, "gavetas");
var X = V === "palito" ? Q / 2 - 0.06 : Q / 2 - 0.05, Y = V === "palito" ? 0.07 : 0.06;
[[-1, Y], [1, Y], [-1, R - Y], [1, R - Y]].forEach(function (ea) {
if (V === "palito") w.barra(O, P.Corpo, [ea[0] * (X + 0.04), 0, ea[1] + (ea[1] > R / 2 ? 0.03 : -0.03)], [ea[0] * X, T + 0.01, ea[1]], 0.014, 0.022, 8);
else if (V === "reto") O.caixaR(P.Corpo, ea[0] * X, 0, ea[1], 0.04, (W === "nichos" && ea[0] > 0 ? T + U * 0.48 : T) + 0.01, 0.04, 0.004, { k: 1 });
else O.tronco(g.PRETO, ea[0] * X, 0, ea[1], 0.035, 0.035, 0.025, 0.025, T);
});
if (W === "nichos") {
var Z = Q * 0.5, _ = U * 0.52;
w.carcaca(O, P.Corpo, -Q / 2 + Z / 2, T, R / 2, Z, U * 0.48, R); w.carcaca(O, P.Frente, Q / 2 - Z / 2, T + U - _, R / 2, Z, _, R);
return;
}
if (W === "gaveta_nicho" || W === "correr") w.carcaca(O, P.Corpo, 0, T, R / 2 - 0.01, Q, U, R - 0.02); else O.caixaR(P.Corpo, 0, T, R / 2 - 0.01, Q, U, R - 0.02, 0.006, { k: 1 });
var $ = (R - 0.06) * 0.85;
if (W === "gaveta_nicho") {
var aa = U * 0.38;
w.gaveta(O, "gaveta1", $ * 0.75, function () { w.porta(O, P.Frente, 0, T + U - aa, R - 0.02, Q - 0.03, aa - 0.01, 0.02, "liso"); w.cava(O, 0, T + U - 0.05, R, Q * 0.4); w.gavetaCaixa(O, g.CLARA, 0, T + U - aa, R - 0.02, Q - 0.03, aa - 0.01, $); });
} else if (W === "correr") {
O.caixa(P.Corpo, 0, T + U * 0.5, R / 2 - 0.01, Q - 0.04, 0.018, R - 0.03);
w.correr(O, "porta1", Q * 0.44, function () { O.caixa(P.Frente, -Q * 0.22, T + 0.02, R - 0.015, Q * 0.5, U - 0.04, 0.02); O.caixa(P.Corpo, -Q * 0.22, T + 0.02, R - 0.015 + 0.0, Q * 0.5 + 0.0, 0.025, 0.026); O.caixa(P.Corpo, -Q * 0.22, T + U - 0.045, R - 0.015, Q * 0.5, 0.025, 0.026); });
} else {
var ba = Math.max(1, Math.min(4, Math.round(P.Gavetas))), ca = (U - 0.04 - 0.015 * (ba - 1)) / ba;
for (var da = 0; da < ba; da++) {
(function (ea, fa) {
w.gaveta(O, "gaveta" + (fa + 1), $ * 0.75, function () { w.porta(O, P.Frente, 0, ea, R - 0.02, Q - 0.03, ca, 0.02, "liso"); w.cava(O, 0, ea + ca - 0.03, R, Q * 0.5); w.gavetaCaixa(O, g.CLARA, 0, ea, R - 0.02, Q - 0.03, ca, $); });
})(T + 0.02 + da * (ca + 0.015), da);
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Altura_rodape, U = 0.018, V = Math.max(2, Math.round(P.Portas)), W = String(P.Tipo_porta).toLowerCase() === "correr", X = P.Altura_bagageiro;
var Y = r(P.Estilo_frente, "friso"), Z = r(P.Estilo_base, "rodape"), _ = r(P.Estilo_puxador, "barra"), $ = W ? 0 : Math.max(0, Math.min(8, Math.round(P.Gavetas)));
if (Z === "pes") {
[-1, 1].forEach(function (Aa) { [0.07, R - 0.07].forEach(function (Ba) { O.tronco(g.PRETO, Aa * (Q / 2 - 0.05), 0, Ba, 0.05, 0.05, 0.04, 0.04, T); }); });
} else O.caixa(g.PRETO, 0, 0, R / 2 - 0.04, Q - 0.06, T, R - 0.1);
O.caixa(P.Corpo, 0, T, R / 2, Q, S - T, R - 0.02);
var aa = R - 0.02, ba = $ >= 6 ? 3 : ($ >= 4 ? 2 : ($ > 0 && Q > 1.4 ? $ : 1)), ca = $ > 0 ? Math.ceil($ / ba) : 0, da = ca * 0.2, ea = S - T - X - 0.03 - da, fa = T + da;
for (var ga = 0; ga < $; ga++) {
(function (Aa) {
var Ba = Aa % ba, Ca = Math.floor(Aa / ba), Da = Q / ba, Ea = -Q / 2 + Da * (Ba + 0.5), Fa = T + 0.01 + Ca * 0.2;
w.gaveta(O, "gaveta" + (Aa + 1), (R - 0.1) * 0.6, function () {
w.porta(O, P.Frente, Ea, Fa, aa, Da - 0.01, 0.185, U, "liso");
if (_ === "cava") w.cava(O, Ea, Fa + 0.15, aa + U, Math.min(0.2, Da * 0.5)); else w.puxador(O, Ea, Fa + 0.1, aa + U, Math.min(0.2, Da * 0.5), false);
w.gavetaCaixa(O, g.CLARA, Ea, Fa, aa, Da - 0.01, 0.185, R - 0.1);
});
})(ga);
}
function ha(Aa, Ba, Ca, Da, Ea) {
var Fa = Math.max(3, Math.round(Ca / 0.05)), Ga = Ca / Fa;
for (var Ha = 0; Ha < Fa; Ha++) O.caixa(P.Frente, Aa - Ca / 2 + Ga * (Ha + 0.5), Ba, Ea, Ga * 0.55, Da, 0.012);
}
if (W) {
var ia = (Q + 0.08 * (V - 1)) / V;
for (var ja = 0; ja < V; ja++) {
var ka = -Q / 2 + ia / 2 + ja * (Q - ia) / (V - 1), la = aa + 0.012 + (ja % 2) * 0.026;
var ma = (P.Espelho && ja === V - 1) ? g.ESPELHO : P.Frente;
var na = function () {
O.caixaR(ma, ka, T + 0.02, la, ia, ea - 0.02, U, 0.004, { k: 1 });
if (_ === "cava") O.caixa(g.PRETO, ka + (ja % 2 ? -1 : 1) * (ia / 2 - 0.03), T + ea * 0.45, la + U / 2 + 0.003, 0.012, 0.3, 0.008);
else { w.cava(O, ka + (ja % 2 ? -1 : 1) * (ia / 2 - 0.03), T + ea * 0.5, la + U / 2 + 0.006, 0.01); O.caixa(g.PRETO, ka + (ja % 2 ? -1 : 1) * (ia / 2 - 0.03), T + ea * 0.45, la + U / 2 + 0.003, 0.012, 0.3, 0.008); }
};
if (ja % 2 === 1) w.correr(O, "folha" + (ja + 1), -(Q - ia) / (V - 1), na); else na();
}
O.caixa(g.PRETO, 0, T + ea - 0.005, aa + 0.02, Q, 0.02, 0.07);
} else {
var oa = Q / V;
for (var pa = 0; pa < V; pa++) {
var qa = -Q / 2 + oa * (pa + 0.5), ra = (P.Espelho && pa === V - 1) ? g.ESPELHO : P.Frente;
var sa = pa % 2 ? -1 : 1, ta = oa - 0.006;
w.giro(O, "porta" + (pa + 1), qa + sa * ta / 2, fa + ea * 0.5, aa + U / 2, sa, function () {
if (ra === g.ESPELHO) O.caixa(ra, qa, fa + 0.02, aa, oa - 0.006, ea - 0.02, 0.012);
else {
w.porta(O, ra, qa, fa + 0.02, aa, oa - 0.006, ea - 0.02, U, Y === "friso" ? "friso" : "liso");
if (Y === "ripado") ha(qa, fa + 0.04, oa - 0.05, ea - 0.06, aa + U);
}
if (_ === "cava") O.caixa(g.PRETO, qa + (pa % 2 ? 1 : -1) * (oa / 2 - 0.02), fa + ea * 0.5, aa + U + 0.003, 0.012, 0.3, 0.008);
else w.puxador(O, qa + (pa % 2 ? 1 : -1) * (oa / 2 - 0.05), fa + ea * 0.5, aa + U, 0.2, true);
});
}
}
if (X > 0.05) { var ua = Math.max(2, Math.round(Q / 0.6)), va = Q / ua; for (var wa = 0; wa < ua; wa++) { var xa = -Q / 2 + va * (wa + 0.5), ya = va - 0.006, za = wa % 2 ? 1 : -1; w.giro(O, "bagageiro" + (wa + 1), xa + za * ya / 2, S - X / 2, aa + U / 2, za, function () { w.porta(O, P.Frente, xa, S - X, aa, ya, X - 0.01, U, "liso"); w.cava(O, xa, S - X + 0.03, aa + U, 0.1); }); } }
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = 0.018, U = Math.round(P.Gavetas), V = Math.round(P.Prateleiras), W = 0.07, X = P.Altura_calceiro, Y = P.Altura_maleiro;
O.caixa(P.Corpo, -Q / 2 + T / 2, 0, R / 2, T, S, R); O.caixa(P.Corpo, Q / 2 - T / 2, 0, R / 2, T, S, R);
O.caixa(P.Corpo, 0, 0, 0.005, Q, S, 0.01);
O.caixa(P.Corpo, 0, S - T, R / 2, Q - 2 * T, T, R); O.caixa(g.PRETO, 0, 0, R / 2 - 0.03, Q - 2 * T, W, R - 0.06); O.caixa(P.Corpo, 0, W, R / 2, Q - 2 * T, T, R);
var Z = 0.16, _ = W + T;
for (var $ = 0; $ < U; $++) {
(function (ja, ka) { w.gaveta(O, "gaveta" + (ka + 1), (R - 0.1) * 0.7, function () { w.porta(O, P.Gaveta, 0, ja, R - 0.01, Q - 2 * T - 0.01, Z - 0.01, 0.02, "liso"); w.cava(O, 0, ja + Z - 0.035, R + 0.01, 0.15); w.gavetaCaixa(O, P.Gaveta, 0, ja, R - 0.01, Q - 2 * T - 0.01, Z - 0.01, R - 0.1); }); })(_, $);
_ += Z;
}
function aa(ja) {
O.cilH(P.Tubo, 0, ja, R / 2, 0.015, Q - 2 * T, "x", { seg: 10 });
[-1, 1].forEach(function (ka) { O.caixa(g.INOX, ka * (Q / 2 - T - 0.02), ja - 0.025, R / 2, 0.04, 0.05, 0.05); });
}
aa(P.Cabideiro_altura);
if (P.Cabideiro_altura2 > 0) aa(P.Cabideiro_altura2);
for (var ba = 0; ba < V; ba++) { var ca = S - T - 0.30 - ba * 0.30; if (ca > P.Cabideiro_altura + 0.05) O.caixa(P.Corpo, 0, ca, R / 2, Q - 2 * T, T, R - 0.02); }
if (U > 0) O.caixa(P.Corpo, 0, Math.max(W + T + U * Z + 0.30, 1.0), R / 2, Q - 2 * T, T, R - 0.02);
if (X > 0) {
var da = Math.max(2, Math.round(X / 0.15)), ea = W + T;
for (var fa = 0; fa < da; fa++) {
var ga = ea + 0.05 + fa * (X - 0.06) / da;
O.caixa(P.Corpo, 0, ga, R / 2 - 0.01, Q - 2 * T, 0.014, R - 0.06, { rotX: -7 });
O.caixa(g.INOX, 0, ga + 0.035, R - 0.04, Q - 2 * T - 0.02, 0.012, 0.012);
}
O.caixa(P.Corpo, 0, ea + X, R / 2, Q - 2 * T, T, R - 0.02);
}
if (Y > 0.05) {
var ha = S - T - Y, ia = (Q - 2 * T) / 2;
O.caixa(P.Corpo, 0, ha, R / 2, Q - 2 * T, T, R - 0.02);
[-1, 1].forEach(function (ja, ka) {
w.giro(O, "maleiro" + (ka + 1), ja * (Q / 2 - T) , ha + T + (Y - T) / 2, R + 0.009, ja, function () { w.porta(O, P.Gaveta, ja * ia / 2, ha + T, R, ia - 0.006, Y - T - T, 0.018, "liso"); w.cava(O, ja * 0.04, ha + T + 0.05, R + 0.018, 0.1); });
});
}
}
});
w.cadeiraEscritorio = function (O, P) {
var Q = 0.47;
for (var R = 0; R < 5; R++) { var S = R * 72 * Math.PI / 180; O.caixaR(g.PRETO, Math.cos(S) * 0.14, 0.05, Math.sin(S) * 0.14, 0.30, 0.025, 0.045, 0.01, { k: 1, rotY: -R * 72 }); O.cil(g.PRETO, Math.cos(S) * 0.27, 0.0, Math.sin(S) * 0.27, 0.025, 0.045, { seg: 8 }); }
O.cil(g.CROMO, 0, 0.06, 0, 0.025, Q - 0.12, { seg: 10 });
O.caixaR(P, 0, Q - 0.07, 0, 0.50, 0.08, 0.48, 0.03);
O.caixaR(P, 0, Q + 0.01, -0.22, 0.46, 0.52, 0.07, 0.03, { rotX: -6 });
[-1, 1].forEach(function (T) { O.caixaR(g.PRETO, T * 0.27, Q + 0.08, -0.02, 0.04, 0.03, 0.26, 0.012, { k: 1 }); O.caixa(g.PRETO, T * 0.27, Q - 0.04, -0.02, 0.025, 0.12, 0.025); });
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
gerar: function (O, P) {
var Q = P.Largura, R = P.Profundidade, S = P.Altura, T = P.Espessura_tampo, U = r(P.Estilo_pe, "paineis"), V = r(P.Gaveteiro, "gavetas"), W = S - T;
if (r(P.Formato_tampo, "retangular") === "estadio") O.prisma(P.Tampo, 0, W, R / 2, c.contornoRR(Q, R, R / 2 - 0.002, 6), T);
else O.caixaR(P.Tampo, 0, W, R / 2, Q, T, R, Math.min(0.005, T / 2.5), { k: 1 });
if (U === "paineis") {
O.caixa(P.Estrutura, -Q / 2 + 0.03, 0, R / 2, 0.03, W, R - 0.08); O.caixa(P.Estrutura, Q / 2 - 0.03, 0, R / 2, 0.03, W, R - 0.08);
O.caixa(P.Estrutura, 0, W - 0.25, 0.05, Q - 0.1, 0.20, 0.015);
} else if (U === "tambor") {
var X = Math.min(0.14, R * 0.2);
[-1, 1].forEach(function (aa) { O.prisma(P.Estrutura, aa * (Q / 2 - 0.3), 0, R / 2, c.contornoElipse(X, X, 28), W); });
} else if (U === "cavalete") {
[-1, 1].forEach(function (aa) {
var ba = aa * (Q / 2 - 0.16);
w.barra(O, P.Estrutura, [ba - 0.12, 0, R / 2], [ba, W - 0.01, R / 2], 0.02, 0.02, 8); w.barra(O, P.Estrutura, [ba + 0.12, 0, R / 2], [ba, W - 0.01, R / 2], 0.02, 0.02, 8);
});
O.caixa(P.Estrutura, 0, 0.12, R / 2, Q - 0.2, 0.03, 0.03);
} else {
var Y = -(Q / 2 - 0.05);
[0.04, R - 0.04].forEach(function (aa) { O.caixa(P.Estrutura, Y, 0, aa, 0.03, W, 0.03); });
O.caixa(P.Estrutura, Y, 0, R / 2, 0.03, 0.03, R - 0.04);
}
if (P.Gaveta_central) w.gaveta(O, "gaveta0", (R - 0.2) * 0.7, function () { w.porta(O, P.Tampo, 0, W - 0.075, R - 0.1, Q * 0.3, 0.07, 0.016, "liso"); w.gavetaCaixa(O, g.CLARA, 0, W - 0.075, R - 0.1, Q * 0.3, 0.07, R - 0.25); });
if (V === "gavetas") {
var Z = Q / 2 - 0.30;
if (U === "u") Z = Q / 2 - 0.22;
O.caixaR(g.CLARA, Z, W - 0.42, R / 2, 0.40, 0.40, R - 0.12, 0.005, { k: 1 });
[0, 1].forEach(function (aa) {
w.gaveta(O, "gaveta" + (aa + 1), (R - 0.2) * 0.7, function () { w.porta(O, g.FREIJO, Z, W - 0.41 + aa * 0.19, R - 0.06 + 0.01, 0.38, 0.18, 0.016, "liso"); w.cava(O, Z, W - 0.41 + aa * 0.19 + 0.14, R - 0.06 + 0.026, 0.14); w.gavetaCaixa(O, g.CLARA, Z, W - 0.41 + aa * 0.19, R - 0.05, 0.38, 0.18, R - 0.2); });
});
} else if (V === "prateleiras") {
var _ = Math.min(0.36, Q * 0.4), $ = Q / 2 - 0.02 - _ / 2;
[-1, 1].forEach(function (aa) { O.caixa(P.Tampo, $ + aa * (_ / 2 - 0.009), 0, R / 2, 0.018, W, R - 0.02); });
[0.02, W * 0.5, W - 0.02].forEach(function (aa) { O.caixa(P.Tampo, $, aa - (aa > W * 0.9 ? 0.016 : 0.0), R / 2, _ - 0.036, 0.018, R - 0.02); });
O.caixa(P.Tampo, $, 0, 0.01, _ - 0.036, W, 0.01);
}
if (P.Com_cadeira) O.grupo(-0.15, 0, R + 0.28, 180, function (aa) { w.cadeiraEscritorio(aa, P.Tecido); });
}
});
function G(O, P, Q, R) {
var S = j[O.mob || O.id];
if (!S || !c) { R.ok = false; R.erros = (R.erros || []).concat(["o gerador de mobiliário \"" + (O.mob || O.id) + "\" não carregou"]); return R; }
var T = c.cena(), U = R.valores || {};
var V = null;
for (var W = 0; W < i.length; W++) if (i[W].id === (O.mob || O.id)) { V = i[W]; break; }
var X = Q && Q.$tipo ? Q.$tipo : null;
if (V) (V.parametros || []).forEach(function (_) {
if (_.formula || U[_.nome] !== undefined) return;
if (X && X[_.nome] !== undefined) U[_.nome] = _.tipoDado === "simnao" ? (X[_.nome] === true || X[_.nome] === 1 || X[_.nome] === "1" || X[_.nome] === "sim" || X[_.nome] === "true") : X[_.nome];
else if (_.valor !== undefined) U[_.nome] = _.valor;
});
try { S(T, U); } catch (_) { R.ok = false; R.erros = (R.erros || []).concat(["mobiliário \"" + O.nome + "\": " + _.message]); return R; }
if (T.avisos && T.avisos.length) R.avisos = (R.avisos || []).concat(T.avisos);
if (typeof T.quantidade === "number" && isFinite(T.quantidade) && R.quantitativo) R.quantitativo.quantidade = T.quantidade;
R.solidos = T.solidos(O.id.replace(/^ra-/, "") + ":");
R.caixa = T.env ? { x0: T.env.x0, y0: T.env.y0, z0: T.env.z0, x1: T.env.x1, y1: T.env.y1, z1: T.env.z1 } : null;
R.mob = { triangulos: T.triangulos(), pecas: R.solidos.length };
R.partesMoveis = T.partes.slice(); R.errosPartes = T.errosPartes.slice();
if (d && T.partes.length) {
var Y = d.checar(T.partes, R.caixa);
R.errosPartes = R.errosPartes.concat(Y.erros);
}
if (d) R.estadoPartes = { fracao: typeof T.estado === "number" ? T.estado : d.fracaoDe(U, Q) };
if (R.errosPartes.length) { R.ok = false; R.erros = (R.erros || []).concat(R.errosPartes); }
var Z = k[O.id] ? O.id : (O.mob && k[O.mob] ? O.mob : null);
if (Z) { try { R.simboloPlanta = k[Z](U); } catch (_) { } }
return R;
}
function H(O) { return JSON.parse(JSON.stringify(O)); }
function I() {
var O = a.FamiliasRA || b("FamiliasRA", "familiasra.js");
if (O && O.registrar) O.registrar(H(i));
}
var J = { "madeira nogueira": "#6b4a32", "madeira clara": "#b58a55", "madeira escura": "#3b2a20", "madeira deck": "#6a3d25", "madeira freijo": "#a27240", "laca branca": "#f2f2ef", "laca grafite": "#3a3d40",
"metal preto": "#1f2023", "inox": "#d0d4d8", "metal cromado": "#cfd3d8", "latão": "#b89b47", "marmore branco": "#ece9e4", "quartzo branco": "#e9e8e4", "granito preto": "#1d1e20", "vidro": "#9fd3f0", "espelho": "#c9d3d8", "vidro fume": "#4a5560",
"louça branca": "#f4f4f2", "tela preta": "#0b0c0e", "couro caramelo": "#9a5f34", "colchao": "#e9e5dc", "roupa de cama": "#e2ded4", "manta cinza": "#9a9a98", "cimento queimado": "#9b9a96", "tijolo refratario": "#c79a6a", "tijolinho aparente": "#b5683f", "tijolinho escuro": "#5d4a40",
"pedra cinza": "#8a8d8f", "acrilico branco": "#f7f7f5", "borracha preta": "#1a1a1a", "linho natural": "#cdbfa6", "terra": "#5a4332", "ceramica terracota": "#b5623c", "tecido cinza": "#777a7e", "tecido bege": "#b09b7e",
"tecido grafite": "#35383c", "tecido verde": "#5a7058", "tecido terracota": "#b4603f", "tecido azul": "#4a6a8a", "tronco palmeira": "#6a5238", "casca de arvore": "#7b6a5a", "folha verde escura": "#2f5a2e", "folha verde": "#4a7f35",
"palha natural": "#c9b17f", "pintura automotiva branca": "#eeeeec", "pintura automotiva prata": "#b9bdc2", "pintura automotiva grafite": "#4a4e54", "pintura automotiva preta": "#141518", "pintura automotiva vermelha": "#9e1b1b", "pintura automotiva azul": "#1f3f6e", "pneu": "#1b1c1e", "roda de liga": "#b8bcc1", "farol": "#dfe6ec", "lanterna vermelha": "#a0161a", "plástico preto": "#232427", "vidro automotivo": "#1c242c", "placa branca": "#f2f2ee", "folha verde clara": "#7fae4a", "folha variegada": "#6f9a48", "flor amarela": "#f2c53a", "flor rosa": "#e58aa6", "flor lilas": "#b48ad2", "flor azul": "#6f7fd8", "flor branca": "#f4f2ee", "grama esmeralda": "#3f7d2b", "grama amendoim": "#5f9b35", "seixo": "#d8d0c0" };
var K = {};
function L(O, P) {
var Q = null, R, S = a.Familia;
for (R = 0; R < i.length; R++) if (i[R].id === O) Q = i[R];
if (!Q || !S || !c || !a.document) return "";
var T = P || (Q.tipos[0] || {}).id, U = O + "|" + T;
if (K[U] != null) return K[U];
var V = S.avaliar(Q, T, {});
K[U] = V && V.ok ? c.miniatura(V.solidos, 96, function (W) { return J[String(W).toLowerCase()] || "#9a9a9a"; }) : "";
return K[U];
}
function M(O) {
var P = [], Q, R;
function S(la, ma, na, oa) { P.push(la, ma, na, oa); }
function T(la) { for (var ma = 0; ma + 1 < la.length; ma++) S(la[ma][0], la[ma][1], la[ma + 1][0], la[ma + 1][1]); }
((O && O.copa) || []).forEach(function (la) {
var ma = la.r, na = la.estilo || "arvore", oa, pa = [];
if (na === "palmeira") {
oa = f(Math.round(ma * 9), 8, 18);
for (Q = 0; Q < oa; Q++) {
var qa = Math.PI * 2 * Q / oa, ra = Math.cos(qa), sa = Math.sin(qa);
S(la.x + ra * ma * 0.12, la.z + sa * ma * 0.12, la.x + ra * ma, la.z + sa * ma);
var ta = la.x + ra * ma * 0.62, ua = la.z + sa * ma * 0.62;
S(ta, ua, ta + Math.cos(qa + 0.55) * ma * 0.3, ua + Math.sin(qa + 0.55) * ma * 0.3); S(ta, ua, ta + Math.cos(qa - 0.55) * ma * 0.3, ua + Math.sin(qa - 0.55) * ma * 0.3);
}
return;
}
oa = na === "arbusto" ? f(Math.round(ma * 22), 12, 36) : f(Math.round(ma * 9), 10, 22);
var va = na === "arbusto" ? 0.07 : 0.1, wa = oa * 5;
for (Q = 0; Q <= wa; Q++) { var xa = Math.PI * 2 * Q / wa, ya = ma * (1 + va * Math.cos(xa * oa)) * 0.96; pa.push([la.x + Math.cos(xa) * ya, la.z + Math.sin(xa) * ya]); }
T(pa);
if (na === "arvore") { var za = []; for (Q = 0; Q <= 24; Q++) { var Aa = Math.PI * 2 * Q / 24; za.push([la.x + Math.cos(Aa) * ma * 0.55, la.z + Math.sin(Aa) * ma * 0.55]); } T(za); }
});
((O && O.tronco) || []).forEach(function (la) {
var ma = []; for (Q = 0; Q <= 14; Q++) { var na = Math.PI * 2 * Q / 14; ma.push([la.x + Math.cos(na) * la.r, la.z + Math.sin(na) * la.r]); }
T(ma); S(la.x - la.r * 1.7, la.z, la.x + la.r * 1.7, la.z); S(la.x, la.z - la.r * 1.7, la.x, la.z + la.r * 1.7);
});
if (O && O.linhas) for (R = 0; R + 3 < O.linhas.length; R += 4) S(O.linhas[R], O.linhas[R + 1], O.linhas[R + 2], O.linhas[R + 3]);
var U = O && O.faixa;
if (U) {
var V = U.larg / 2, W = U.prof / 2, X = U.x - V, Y = U.x + V, Z = U.z - W, _ = U.z + W;
T([[X, Z], [Y, Z], [Y, _], [X, _], [X, Z]]);
if (U.trama) {
var $ = U.passo || 0.28;
for (var aa = -(V + W) + $ / 2; aa < V + W; aa += $) { var ba = Math.max(-V, aa - W), ca = Math.min(V, aa + W); if (ca - ba > 0.02) S(U.x + ba, U.z + aa - ba, U.x + ca, U.z + aa - ca); }
if (U.trama === "cruzada") for (var da = -(V + W) + $ / 2; da < V + W; da += $) { var ea = Math.max(-V, -da - W), fa = Math.min(V, -da + W); if (fa - ea > 0.02) S(U.x + ea, U.z + da + ea, U.x + fa, U.z + da + fa); }
}
if (U.pontos) {
var ga = c.sorteio(5), ha = f(Math.round(U.larg * U.prof * 18), 10, 140);
for (R = 0; R < ha; R++) { var ia = U.x + ga.entre(-V + 0.04, V - 0.04), ja = U.z + ga.entre(-W + 0.04, W - 0.04), ka = 0.025; S(ia - ka, ja, ia, ja - ka); S(ia, ja - ka, ia + ka, ja); S(ia + ka, ja, ia, ja + ka); S(ia, ja + ka, ia - ka, ja); }
}
}
return P;
}
var N = {
linhasPlanta: M,
fichas: function () { return H(s); },
miniatura: L, CORES: J,
lista: function () { return H(i); }, obter: function (O) { for (var P = 0; P < i.length; P++) if (i[P].id === O) return H(i[P]); return null; },
completar: G, gerador: function (O) { return j[O] || null; }, def: v, H: w, MAT: g, P: l, T: m, registrar: I, TECIDOS: h,
ids: function () { return i.map(function (O) { return O.id; }); }
};
a.FamiliasMob = N;
I();
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
