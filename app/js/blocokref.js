/*RA:58a83dda547f8bdf529fc378488bf1c5:b9ce17e85465d8c280f3870024bd354d*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(a);
else a.BlocokRef = b(a);
})(typeof self !== "undefined" ? self : this, function (a) {
"use strict";
function b(O, P) { var Q = +O; return isFinite(Q) ? Q : (P == null ? 0 : P); }
function c(O) { return Math.round((+O || 0) * 100) / 100; }
function d(O) { return Math.round((+O || 0) * 1000) / 1000; }
function e(O) { return JSON.parse(JSON.stringify(O)); }
function f(O, P) {
P = P == null ? 2 : P;
var Q = +O; if (!isFinite(Q)) return "—";
var R = Math.abs(Q).toFixed(P), S = R.split("."), T = S[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Q < 0 && Number(R) !== 0 ? "−" : "") + T + (S.length > 1 ? "," + S[1] : "");
}
function g(O, P) {
var Q = a && a[O];
if (!Q && typeof require !== "undefined") { try { Q = require(P); } catch (R) { Q = null; } }
return Q;
}
function h() { var O = g("BlocokExec", "./blocokexec.js"); if (!O) throw new Error("BlocokRef: BlocokExec ausente"); return O; }
function i(O, P) {
if (!P || typeof P !== "object") return O;
Object.keys(P).forEach(function (Q) {
var R = P[Q];
if (R && typeof R === "object" && !Array.isArray(R) && O[Q] && typeof O[Q] === "object" && !Array.isArray(O[Q])) i(O[Q], R);
else if (R !== undefined && R !== null && R !== "") O[Q] = R;
});
return O;
}
var j = {
artigo: {
ref: "MARTINS, Camila Moreira Paraíso; KRAUSE, Marcelo O'Donnel; MARINHO, Felipe José Estrela; LINS, Ittana de Oliveira. Estudo comparativo do método de construção da casa pré-moldada em relação ao de alvenaria convencional, um estudo de caso em Itacaré, Bahia. Brazilian Journal of Development, Curitiba, v. 10, n. 11, p. 01-22, 2024.",
doi: "10.34117/bjdv10n11-037",
curto: "MARTINS et al., Brazilian Journal of Development, v. 10, n. 11, 2024"
},
site: {
ref: "Blocok Paredes Prontas ORIGINAL (Franquia Blocok, Nova Friburgo/RJ). https://blocok.vercel.app/ — acesso em 14/10/2026.",
url: "https://blocok.vercel.app/",
curto: "site oficial Blocok (blocok.vercel.app, acesso em 14/10/2026)"
},
naoOficial: {
ref: "Quadro “Comparativo Blocok x Bloco” de site NÃO oficial (imagem guardada pela RA em 14/10/2026): peso “4,7k Newtons por m²”, tempo “48,20 m² por dia”, “rejunte de 1,5 cm em acabamento”, “sem necessidade de emboço”.",
curto: "quadro “Comparativo Blocok x Bloco” (site não oficial)"
},
sinapi: "SINAPI BA 06/2026, não desonerado — data/sinapi-BA-analitico.json do sistema",
nbr6120: "ABNT NBR 6120:2019, Tabela 1 (p. 15): concreto simples 24 kN/m³"
};
var k = {
ano: 2023, uf: "BA", local: "Itacaré/BA (zona rural)",
areaConstruida: 81.84,
comodos: [["Sala", 25.96], ["Quarto", 13.12], ["Cozinha", 7.70], ["Suíte", 12.30], ["WC", 2.88], ["WC suíte", 9.00]],
totalComodos: 70.96,
fig8: { comprimento: 13.80, largura: 6.80, cotas: "3,00 · 4,10 · 1,60 · 4,10 (fundos); 4,10 · 5,80 (frente); 3,00 · 3,20 (lateral)" },
placaEspessuraCm: 10,
areaParede: 144, areaReboco: 288,
fiadasAteLaje: 3, profissionais: 3,
blocok: {
itens: [
{ item: "Placa pré-moldada", m2: 60.45, total: 8704.20 },
{ item: "Cimento", m2: 17.00, total: 2448.00 },
{ item: "Argamassa AC3", m2: 1.64, total: 236.00 },
{ item: "Mão de obra", m2: 30.00, total: 4320.00 }
],
total: 15708.20
},
reboco: { material: { m2: 36, total: 10368 }, mo: { m2: 27, total: 7776 }, m2: 63, total: 18144 },
alvenaria: { material: { m2: 55, total: 7920 }, mo: { m2: 25, total: 3600 }, m2: 80, total: 11520 },
convencionalTotal: 29664,
reducaoPct: 47.05, reducaoMaterialRebocoPct: 97.72, economiaMOPct: 62,
fig16: { materialParedeBlocok: 11525.20, materialParedeConv: 7920, materialRebocoBlocok: 236, materialRebocoConv: 10368, moBlocok: 4320, moConv: 11376 },
fig17: { convencional: 29664, blocok: 15708.20 },
mediuPrazo: false
};
var l = {
mes: "06/2026", uf: "BA", fonte: j.sinapi,
itens: {
"103328": { descricao: "ALVENARIA DE VEDAÇÃO DE BLOCOS CERÂMICOS FURADOS NA HORIZONTAL DE 9X19X19 CM (ESPESSURA 9 CM) E ARGAMASSA DE ASSENTAMENTO COM PREPARO EM BETONEIRA. AF_12/2021", unidade: "M2", custoUnitario: 115.64, h: 2.456 },
"87879": { descricao: "CHAPISCO APLICADO EM ALVENARIAS E ESTRUTURAS DE CONCRETO INTERNAS, COM COLHER DE PEDREIRO. ARGAMASSA TRAÇO 1:3 COM PREPARO EM BETONEIRA 400L. AF_10/2022", unidade: "M2", custoUnitario: 5.95, h: 0.1096 },
"87905": { descricao: "CHAPISCO APLICADO EM ALVENARIA (COM PRESENÇA DE VÃOS) E ESTRUTURAS DE CONCRETO DE FACHADA, COM COLHER DE PEDREIRO. ARGAMASSA TRAÇO 1:3 COM PREPARO EM BETONEIRA 400L. AF_10/2022", unidade: "M2", custoUnitario: 10.52, h: 0.2459 },
"104951": { descricao: "MASSA ÚNICA, EM ARGAMASSA TRAÇO 1:2:8, PREPARO MECÂNICO, APLICADA MANUALMENTE EM PAREDES INTERNAS DE AMBIENTES COM ÁREA MAIOR QUE 10M², E = 17,5MM, COM TALISCAS. AF_03/2024", unidade: "M2", custoUnitario: 45.23, h: 0.7227 },
"87775": { descricao: "EMBOÇO OU MASSA ÚNICA EM ARGAMASSA TRAÇO 1:2:8, PREPARO MECÂNICO COM BETONEIRA 400 L, APLICADA MANUALMENTE EM PANOS DE FACHADA COM PRESENÇA DE VÃOS, ESPESSURA DE 25 MM. AF_08/2022", unidade: "M2", custoUnitario: 71.1, h: 1.4993 },
"88495": { descricao: "EMASSAMENTO COM MASSA LÁTEX, APLICAÇÃO EM PAREDE, UMA DEMÃO, LIXAMENTO MANUAL. AF_04/2023", unidade: "M2", custoUnitario: 13.4, h: 0.3279 },
"88497": { descricao: "EMASSAMENTO COM MASSA LÁTEX, APLICAÇÃO EM PAREDE, DUAS DEMÃOS, LIXAMENTO MANUAL. AF_04/2023", unidade: "M2", custoUnitario: 20.46, h: 0.4813 },
"105024": { descricao: "VERGA MOLDADA IN LOCO EM CONCRETO, ESPESSURA DE *10* CM. AF_03/2024", unidade: "M", custoUnitario: 60.29, h: 0.778 },
"105030": { descricao: "CONTRAVERGA MOLDADA IN LOCO EM CONCRETO, ESPESSURA DE *10* CM. AF_03/2024", unidade: "M", custoUnitario: 46.44, h: 0.4955 },
"105034": { descricao: "CINTA DE AMARRAÇÃO DE ALVENARIA MOLDADA IN LOCO COM UTILIZAÇÃO DE BLOCOS CANALETA, ESPESSURA DE *10* CM. AF_03/2024", unidade: "M", custoUnitario: 54.79, h: 0.7738 },
"92413": { descricao: "MONTAGEM E DESMONTAGEM DE FÔRMA DE PILARES RETANGULARES E ESTRUTURAS SIMILARES, PÉ-DIREITO SIMPLES, EM MADEIRA SERRADA, 4 UTILIZAÇÕES. AF_09/2020", unidade: "M2", custoUnitario: 127.51, h: 2.6343 },
"104108": { descricao: "ARMAÇÃO DE PILAR OU VIGA DE ESTRUTURA DE CONCRETO ARMADO EMBUTIDA EM ALVENARIA DE VEDAÇÃO UTILIZANDO AÇO CA-50 DE 10,0 MM - MONTAGEM. AF_06/2022", unidade: "KG", custoUnitario: 13.47, h: 0.1214 },
"104111": { descricao: "ARMAÇÃO DE PILAR OU VIGA DE ESTRUTURA DE CONCRETO ARMADO EMBUTIDA EM ALVENARIA DE VEDAÇÃO UTILIZANDO AÇO CA-60 DE 5,0 MM - MONTAGEM. AF_06/2022", unidade: "KG", custoUnitario: 23.35, h: 0.4275 },
"103669": { descricao: "CONCRETAGEM DE PILARES, FCK = 25 MPA, COM USO DE BALDES - LANÇAMENTO, ADENSAMENTO E ACABAMENTO. AF_02/2022", unidade: "M3", custoUnitario: 1194.27, h: 12.295 }
},
porque: "alvenaria de bloco cerâmico (Tabela 4 do artigo); massa única interna de ambiente maior que 10 m² (sala, quarto e suíte = 83 % da área dos cômodos de placa); fachada com vãos (todas as fachadas têm porta ou janela)",
porqueEstrutura: "mesmas posições da paginação base do Blocok (cantos, bordas de vão, pilarete a cada ≤ 4 m, cinta de respaldo — sem o ajuste do painel Blocok); pilarete com fôrma de madeira nas 2 faces (92413), armadura construtiva do motor (104108 φ10 e 104111 φ5) e concreto na espessura do bloco, 9 cm (103669); verga 105024, contraverga 105030 e cinta 105034 (canaleta como fôrma perdida), por metro",
espBloco: 0.09
};
function m(O) { var P = l.itens[O]; return P ? P.h : null; }
var n = "Residência Itacaré/BA — referência Blocok (BJD 2024)";
var o = { nome: "Itacaré/BA", lat: -14.2784, lon: -38.9963 };
var p = "estimado da figura (Fig. 8 a 10)";
function q(O, P, Q, R, S, T) { return { tipo: O, x0: P, x1: Q, y0: R, y1: d(R + S), onde: T, fonte: p }; }
var r = [
{ id: "P01", nome: "Fachada dos fundos (suíte, WC, cozinha)", p1: [3.30, 0.10], p2: [13.70, 0.10], fachada: true,
vaos: [q("janela", 1.55, 2.75, 0.915, 1.0, "suíte"), q("janela", 4.90, 5.50, 1.83, 0.6, "WC"), q("janela", 7.50, 9.00, 0.915, 1.0, "cozinha")] },
{ id: "P02", nome: "Lateral direita (cozinha, sala)", p1: [13.70, 0.10], p2: [13.70, 6.70], fachada: true,
vaos: [q("porta", 3.30, 4.10, 0, 2.1, "sala → varanda"), q("janela", 4.70, 5.90, 0.915, 1.0, "sala")] },
{ id: "P03", nome: "Fachada frontal (quarto, sala)", p1: [3.30, 6.70], p2: [13.70, 6.70], fachada: true,
vaos: [q("janela", 1.40, 2.90, 0.915, 1.0, "quarto"), q("porta", 6.00, 7.60, 0, 2.1, "entrada, 2 folhas"), q("janela", 8.30, 9.80, 0.915, 1.0, "sala")] },
{ id: "P04", nome: "Lateral esquerda (suíte, quarto)", p1: [3.30, 0.10], p2: [3.30, 6.70], fachada: true,
vaos: [q("porta", 2.10, 2.80, 0, 2.1, "suíte → WC suíte")] },
{ id: "P05", nome: "Divisa suíte / quarto", p1: [3.30, 3.30], p2: [7.60, 3.30], fachada: false, vaos: [] },
{ id: "P06", nome: "Eixo 7,60 (suíte e quarto / WC e sala)", p1: [7.60, 0.10], p2: [7.60, 6.70], fachada: false,
vaos: [q("porta", 2.15, 2.95, 0, 2.1, "suíte"), q("porta", 3.55, 4.35, 0, 2.1, "quarto")] },
{ id: "P07", nome: "Divisa WC / cozinha", p1: [9.40, 0.10], p2: [9.40, 2.10], fachada: false, vaos: [] },
{ id: "P08", nome: "Divisa WC / sala", p1: [7.60, 2.10], p2: [9.40, 2.10], fachada: false,
vaos: [q("porta", 0.45, 1.05, 0, 2.1, "WC")] }
];
var s = { id: "P09", nome: "Linha cozinha / sala (bancada; a Fig. 8 desenha como parede)", p1: [9.40, 2.10], p2: [13.70, 2.10], fachada: false, vaos: [] };
var t = [
{ id: "C1", nome: "WC suíte — fundos", p1: [0.10, 0.10], p2: [3.30, 0.10] },
{ id: "C2", nome: "WC suíte — lateral", p1: [0.10, 0.10], p2: [0.10, 3.30] },
{ id: "C3", nome: "WC suíte — frente", p1: [0.10, 3.30], p2: [3.30, 3.30] }
];
var u = {
construida: { nome: "Como construída (BJD 2024)", fachada: 10, interna: 10,
fonte: "placas de 10 cm em todas as paredes (artigo, p. 16)" },
ra: { nome: "Variante RA (fachadas 20 cm, internas 13 cm)", fachada: 20, interna: 13,
fonte: "recomendação RA: as fachadas recebem o telhado e só a peça de 20 cm comporta pilar embutido ≥ 14 cm (NBR 6118, 13.2.3); as internas de 13 cm comportam verga e pilarete de travamento (concreto de 10 cm)" }
};
function v(O) { var P = O.p2[0] - O.p1[0], Q = O.p2[1] - O.p1[1]; return Math.sqrt(P * P + Q * Q); }
function w(O) { var P = h().cfgPadrao(); return d(O * P.placa + (O - 1) * P.junta); }
function x() {
var O = g("AcoIsopletas", "./acoisopletas.js"), P = null;
try { P = O && O.v0 ? O.v0(o.lat, o.lon) : null; } catch (Q) { P = null; }
if (P && isFinite(P.v0Adotado)) return { v0: P.v0Adotado, fonte: "NBR 6123, isopletas (js/acoisopletas.js) em " + f(o.lat, 4) + "°, " + f(o.lon, 4) + "°" };
return { v0: null, fonte: "mapa de isopletas não carregado — V0 fica pendente no cálculo" };
}
function y(O) {
O = O || {};
var P = g("BlocokModelo", "./blocokmodelo.js");
if (!P) throw new Error("BlocokRef: BlocokModelo ausente");
var Q = u[O.versao] ? O.versao : "construida", R = u[Q];
var S = O.espessuras || {};
var T = b(S.fachada, R.fachada) || R.fachada, U = b(S.interna, R.interna) || R.interna;
var V = w(k.fiadasAteLaje);
var W = r.concat(O.bancadaComoParede ? [s] : []);
var X = [];
var Y = W.map(function (ca) {
var da = ca.fachada ? T : U;
return { id: ca.id, nome: ca.nome, p1: ca.p1.slice(), p2: ca.p2.slice(), t: da / 100, H: V, y0: 0, esp: da,
vaos: ca.vaos.map(function (ea, fa) {
var ga = (ea.tipo === "porta" ? "PT" : "JN") + (fa + 1);
X.push({ parede: ca.id, id: ga, tipo: ea.tipo, onde: ea.onde, largura: d(ea.x1 - ea.x0), altura: d(ea.y1 - ea.y0), peitoril: ea.y0, fonte: ea.fonte });
return { id: ga, tipo: ea.tipo, x0: ea.x0, x1: ea.x1, y0: ea.y0, y1: ea.y1 };
}) };
});
var Z = x();
var _ = O.param || {};
var $ = P.obra(Y, {
nome: n, cliente: "[CLIENTE]", local: o.nome, lat: o.lat, lon: o.lon,
laje: { tipo: "nenhuma" },
cobertura: { g: 0.5, q: 0.25, vao: 6.6 },
vento: { v0: Z.v0, categoria: "III", grupoS3: 20233, aberturaDominante: _.aberturaDominante === true ? true : (_.aberturaDominante === false ? false : null) },
solo: {}, painel: _.painel || {}
});
if (_.fck) $.obra.parametros.fck = b(_.fck, 25);
if (_.caa) $.obra.parametros.caa = _.caa;
$.obra.referencia = { id: "itacare-bjd-2024", versao: Q, versaoNome: R.nome, espessuras: { fachada: T, interna: U }, bancadaComoParede: !!O.bancadaComoParede };
var aa = [
{ item: "Planta", valor: "eixos da Fig. 8 (paredes desenhadas de 20 cm): bloco principal de " + f(r[0].p2[0] - r[0].p1[0] + 0.2, 2) + " × " + f(r[3].p2[1] - r[3].p1[1] + 0.2, 2) + " m", fonte: j.artigo.curto + ", Fig. 8" },
{ item: "Pé-direito", valor: k.fiadasAteLaje + " fiadas = " + f(V, 3) + " m (3 × 0,90 + 2 juntas de 1,5 cm)", fonte: j.artigo.curto + ", p. 8" },
{ item: "Espessura", valor: R.nome + ": fachadas " + T + " cm, internas " + U + " cm", fonte: R.fonte },
{ item: "WC da suíte", valor: "alvenaria convencional (fora da placa), como foi construído", fonte: j.artigo.curto + ", p. 16" },
{ item: "Linha cozinha / sala", valor: O.bancadaComoParede ? "parede de placa (como desenhada na Fig. 8)" : "bancada, fora da placa (sala e cozinha conjugadas)", fonte: j.artigo.curto + ", p. 13 e Figs. 8, 14 e 15" },
{ item: "Portas e janelas", valor: X.length + " vãos com medidas padrão", fonte: p },
{ item: "Cobertura", valor: "telhado cerâmico sobre madeira, sem laje (Fig. 14); vão 6,60 m (estimado da Fig. 8); cargas padrão do sistema", fonte: "estimado das figuras" },
{ item: "Vento", valor: Z.v0 ? "V0 = " + f(Z.v0, 0) + " m/s; categoria III (zona rural, casas esparsas — Figs. 5 e 11 a 13)" : "V0 pendente", fonte: Z.fonte },
{ item: "Solo", valor: "sem sondagem: a tensão admissível fica pendente", fonte: "o artigo não informa" }
];
var ba = $.avisos.slice();
if (Q === "construida") ba.push("Como construída: a peça de 10 cm não comporta pilarete, verga nem cinta armados (concreto embutido de 7 cm, abaixo dos 10 cm da NBR 6118, 13.2.2), e o artigo descreve pilares embutidos nela (p. 10). O cálculo aponta isso; a variante RA (fachadas 20 cm, internas 13 cm) atende.");
return { obra: $.obra, avisos: ba, paredesModelo: Y, convencional: t.map(function (ca) { return { id: ca.id, nome: ca.nome, comprimento: d(v(ca)), altura: V, area: d(v(ca) * V) }; }),
vaos: X, premissas: aa, versao: Q, versoes: u };
}
function z(O) {
var P = Array.isArray(O) ? O : (O && O.paredes) || [];
return P.map(function (Q) { return Q && Q.quant ? Q : (Q && Q.pag); }).filter(function (Q) { return Q && Q.quant; });
}
function A(O) {
var P = z(O);
var Q = 0, R = 0, S = 0, T = 0, U = 0, V = 0, W = 0, X = false;
P.forEach(function (ba) {
Q += b(ba.comprimento); R += b(ba.comprimento) * b(ba.altura); S += b(ba.quant.areaVaos); T += b(ba.quant.areaLiquida); U += b(ba.quant.areaPecas);
V = Math.max(V, b(ba.altura)); W = Math.max(W, (ba.fiadas || []).length);
if (ba.id === s.id) X = true;
});
var Y = v(s), Z = Y * V;
var _ = X ? R : R + Z, $ = k.areaParede;
var aa = {
comprimentoEixos: c(Q), altura: d(V), fiadas: W, bruta: c(R), vaos: c(S), liquida: c(T), areaPecas: c(U),
artigo: $, temBancada: X, bancadaComprimento: c(Y), bancadaM2: c(Z),
brutaComBancada: c(_), comprimentoComBancada: c(X ? Q : Q + Y),
difBruta: c(R - $), difLiquida: c(T - $), difComBancada: c(_ - $)
};
aa.explicacao = [
"Artigo: " + f($, 0) + " m² de parede de placa (p. 16), sem dizer como foi medido.",
"Sistema: " + f(Q, 2) + " m de parede nos eixos × " + f(V, 3) + " m (" + W + " fiadas) = " + f(R, 2) + " m² brutos" + (X ? " (com a linha cozinha/sala como parede)" : "") + ".",
(X ? "" : "Somando a linha cozinha/sala, que a Fig. 8 desenha como parede (" + f(Y, 2) + " m × " + f(V, 3) + " m = " + f(Z, 2) + " m²), dá " + f(_, 2) + " m² — " + (Math.abs(_ - $) < 2 ? "praticamente os " + f($, 0) + " m² do artigo" : "diferença de " + f(_ - $, 2) + " m²") + ". Conclusão: o artigo mediu a área BRUTA (comprimento × altura, sem descontar portas e janelas) e contou a bancada como parede.") ,
"Descontando " + f(S, 2) + " m² de portas e janelas (medidas estimadas das figuras), sobram " + f(T, 2) + " m² líquidos — é essa a área que vai para a compra, o orçamento e o cronograma do sistema.",
"A área das peças (" + f(U, 2) + " m²) é menor que a líquida porque não conta as juntas de 1,5 cm."
].filter(Boolean);
return aa;
}
function B() {
var O = k, P = O.areaParede, Q = [], R = [];
var S = 0, T = 0;
O.blocok.itens.forEach(function (da) {
var ea = c(da.m2 * P);
S += ea; T += da.total;
R.push({ item: da.item, m2: da.m2, conta: ea, publicado: da.total, diferenca: c(da.total - ea) });
if (Math.abs(da.total - ea) >= 0.005) Q.push({ chave: "tab2-" + da.item, texto: "Tabela 2, " + da.item + ": R$ " + f(da.m2) + " × " + P + " m² = R$ " + f(ea) + ", mas o artigo publica R$ " + f(da.total) + " (diferença de R$ " + f(da.total - ea) + ")." });
});
S = c(S); T = c(T);
var U = c(O.reboco.m2 * O.areaReboco), V = c(O.alvenaria.m2 * P), W = c(U + V);
var X = O.fig16, Y = c(O.blocok.itens[0].total + O.blocok.itens[1].total), Z = c(Y + O.blocok.itens[2].total);
var _ = c(X.materialParedeBlocok + X.materialRebocoBlocok + X.moBlocok), $ = c(Y + X.materialRebocoBlocok + X.moBlocok);
Q.push({ chave: "fig16", texto: "Fig. 16, material da parede pré-moldada: R$ " + f(X.materialParedeBlocok) + ". Pela Tabela 2, placa + cimento = R$ " + f(Y) + " (a AC3 de R$ " + f(X.materialRebocoBlocok) + " está na barra do reboco) ou R$ " + f(Z) + " com a AC3. Com R$ " + f(Y) + " as três barras somam R$ " + f($) + " (o total da Fig. 17); com R$ " + f(X.materialParedeBlocok) + " somariam R$ " + f(_) + ". Dígitos trocados: 11.152 virou 11.525." });
var aa = c((1 - O.blocok.total / O.convencionalTotal) * 100), ba = c((1 - S / W) * 100);
Q.push({ chave: "escopo-47", texto: "A redução de " + f(O.reducaoPct) + " % (conferida: 1 − " + f(O.blocok.total) + " ÷ " + f(O.convencionalTotal) + " = " + f(aa) + " %) vale só para parede + reboco: não entram estrutura (o convencional não tem pilar, viga nem verga; a Tabela 2 não tem aço, areia nem brita dos pilares embutidos), chapisco, instalações, acabamento, BDI nem prazo." });
Q.push({ chave: "sem-prazo", texto: "O artigo não mede dias de execução: diz só que a obra é \"mais rápida\" (p. 18). O site do fabricante fala em ~50 % do tempo total, sem conta." });
Q.push({ chave: "cota-sala", texto: "Fig. 8: a cota da sala é 5,80 m, mas a área da Tabela 1 (25,96 m²) é 5,90 × 4,40 — a cota que fecha com o desenho é 5,90 m." });
Q.push({ chave: "cozinha", texto: "Tabela 1: cozinha de 7,70 m² (4,10 × 1,88), mas a Fig. 8 com parede de 20 cm dá 4,10 × 1,80 = 7,38 m² — a linha cozinha/sala é mais fina que parede (bancada)." });
var ca = c((O.fig8.comprimento - 3.20) * O.fig8.largura + 3.20 * 3.40);
Q.push({ chave: "area-construida", texto: "Área construída de " + f(O.areaConstruida) + " m² (p. 13); pela Fig. 8, bloco de 10,60 × 6,80 m + anexo do WC suíte de 3,20 × 3,40 m = " + f(ca) + " m²." });
return {
area: P, blocok: { linhas: R, somaConta: S, somaPublicada: T, totalPublicado: O.blocok.total, porM2: c(O.blocok.total / P) },
convencional: { reboco: U, rebocoPublicado: O.reboco.total, alvenaria: V, alvenariaPublicado: O.alvenaria.total, total: W, totalPublicado: O.convencionalTotal, porM2: c(O.convencionalTotal / P) },
reducaoPct: aa, reducaoPctConta: ba, reducaoMaterialRebocoPct: c((1 - O.blocok.itens[2].total / O.reboco.material.total) * 100),
economiaMOPct: c((1 - O.blocok.itens[3].total / X.moConv) * 100), fig16Soma: _, fig16SomaCerta: $,
inconsistencias: Q, fonte: j.artigo.curto + " — Tabelas 2, 3 e 4 (p. 17) e Figs. 16 e 17 (p. 18 e 19); valores de " + O.ano + ", " + O.uf
};
}
function C(O) { return /^(verga|viga|contraverga)/i.test(O) || /(^|\s)C?V-/.test(O); }
function D(O, P) {
var Q = z(O), R = h(), S = R._ret;
var T = P && Array.isArray(P.paredes) && P.paredes.length ? P.paredes.map(function (V) { var W = e(V); delete W.cfg; return R.paginar(W); }).filter(function (V) { return V && V.ok; }) : null;
var U = { A: 0, a1: 0, fachada: 0, interna: 0, acoVerga: 0, acoPil: 0, concVerga: 0, concTotal: 0, nVergas: 0, telaM: 0, eps: 0, grampos: 0,
cnv: { pilaretes: 0, formaM2: 0, concM3: 0, aco10: 0, aco5: 0, acoOutro: [], vergaM: 0, contraM: 0, cintaM: 0, layout: T ? "paginação base (sem o ajuste do painel), armadura construtiva" : "arranjo do resultado (obra não informada)" } };
Q.forEach(function (V) {
var W = V.quant, X = b(W.areaLiquida), Y = 0;
(V.pecas || []).forEach(function (ba) { if (ba.fiada === 1) Y += b(ba.area); });
U.A += X; U.a1 += W.areaPecas > 0 ? X * Math.min(1, Y / W.areaPecas) : 0;
if (V.externa) { U.fachada += X; U.interna += X; } else U.interna += 2 * X;
(W.aco || []).forEach(function (ba) { if (C(String(ba.elemento || ""))) U.acoVerga += b(ba.kg); else U.acoPil += b(ba.kg); });
var Z = b(V.catalogo && V.catalogo.concreto), _ = V.reforcos || {};
var $ = [].concat(_.vergas || [], _.contravergas || []).map(function (ba) { return { x: ba.x, y: ba.y, w: ba.w, h: ba.h }; });
var aa = (V.vaos || []).map(function (ba) { return { x: ba.x, y: ba.y, w: ba.w, h: ba.h }; });
U.concVerga += S.areaUniao(S.subtrairTodos($, aa)) * Z;
U.concTotal += b(W.concretoM3);
U.nVergas += b(W.escoramentoVergas); U.telaM += b(W.tratamento && W.tratamento.telaM); U.eps += b(W.epsRetiradoM3); U.grampos += b(W.grampos);
});
(T || Q).forEach(function (V) {
var W = V.quant, X = V.reforcos || {}, Y = U.cnv;
var Z = R.cfgPadrao(), _ = Z.aco.pilarete, $ = R.MASSA, aa = l.espBloco;
(X.pilaretes || []).filter(function (ba) { return ba.dono !== false; }).forEach(function (ba) {
var ca = b(ba.w), da = b(ba.h);
Y.pilaretes++; Y.formaM2 += 2 * ca * da; Y.concM3 += aa * ca * da;
var ea = _.barras * (da + Z.pilarete.esperaFundacao) * ($[_.bitola] || 0);
var fa = Math.ceil(da / _.estriboEsp) + 1, ga = 2 * (Math.max(0.03, aa - 0.03) + Math.max(0.03, ca - 0.03)) + 0.10, ha = fa * ga * ($[_.estriboBitola] || 0);
if (_.bitola === 10) Y.aco10 += ea; else Y.acoOutro.push({ bitola: _.bitola, kg: ea });
if (_.estriboBitola === 5) Y.aco5 += ha; else Y.acoOutro.push({ bitola: _.estriboBitola, kg: ha });
});
(X.vergas || []).forEach(function (ba) { Y.vergaM += b(ba.w); });
(X.contravergas || []).forEach(function (ba) { Y.contraM += b(ba.w); });
(X.cintas || []).forEach(function (ba) { Y.cintaM += b(ba.w); });
});
U.concPil = Math.max(0, U.concTotal - U.concVerga);
U.paredes = Q.length;
return U;
}
var E = /^BLK-0[12678]/, F = /^BLK-0[345]/;
function G(O) {
var P = (O && O.convencional && O.convencional.codigos) || {};
return { alvenaria: P.alvenaria || "103328", chapiscoInterno: P.chapiscoInterno || "87879", chapiscoFachada: P.chapiscoFachada || "87905",
embocoInterno: P.embocoInterno || "104951", embocoFachada: P.embocoFachada || "87775", massaBlocok: P.massaBlocok || "88495", massaConv: P.massaConv || "88497" };
}
function H(O) {
var P = O.cnv;
var Q = [
["92413", P.formaM2, "m²", "fôrma de madeira dos " + P.pilaretes + " pilaretes (2 faces)"],
["104108", P.aco10, "kg", "aço φ10 dos pilaretes (armadura construtiva do motor: 2 barras)"],
["104111", P.aco5, "kg", "estribos φ5 c/ 20 cm dos pilaretes (armadura construtiva do motor)"],
["103669", P.concM3, "m³", "concreto dos pilaretes (seção na espessura do bloco, 9 cm)"],
["105024", P.vergaM, "m", "vergas (mesmos vãos e apoios do Blocok)"],
["105030", P.contraM, "m", "contravergas (mesmos comprimentos)"],
["105034", P.cintaM, "m", "cinta de amarração no topo (canaleta como fôrma perdida)"]
].filter(function (S) { return S[1] > 1e-9; });
var R = P.acoOutro.map(function (S) { return { kg: c(S.kg), texto: "aço φ" + f(S.bitola, 1) + " dos pilaretes (" + f(S.kg, 1) + " kg): sem composição SINAPI de armação embutida desta bitola no instantâneo — pendente" }; });
return { itens: Q, pendentes: R };
}
function I(O, P) {
var Q = P || {}, R = g("BlocokOrc", "./blocokorc.js");
if (!R) throw new Error("BlocokRef: BlocokOrc ausente");
var S = D(O, Q.obra), T = R.orcar(O, Q.orc || {});
var U = { parede: 0, estrutura: 0 }, V = [];
(T.linhas || []).forEach(function (ka) {
var la = b(ka.custoTotal != null ? ka.custoTotal : ka.custoUnitarioParcial * ka.quantidade);
var ma = F.test(ka.codigo) ? "estrutura" : "parede";
U[ma] += la;
V.push({ codigo: ka.codigo, descricao: ka.descricao, quantidade: ka.quantidade, unidade: ka.unidade, custoUnitario: ka.custoUnitario, total: c(la), grupo: ma });
});
var W = G(Q), X = l.itens, Y = [];
function Z(ka, la, ma, na, oa, pa) {
var qa = X[ma]; if (!qa) { Y.push({ etapa: ka, grupo: la, codigo: ma, pendente: true, descricao: "código fora do instantâneo SINAPI — pendente" }); return 0; }
var ra = d(na), sa = c(qa.custoUnitario * ra);
Y.push({ etapa: ka, grupo: la, codigo: ma, descricao: qa.descricao, onde: oa, quantidade: ra, unidade: pa || "m²", custoUnitario: qa.custoUnitario, total: sa });
return sa;
}
var _ = Z("Alvenaria", "vedacao", W.alvenaria, S.A, "área líquida das paredes");
var $ = Z("Chapisco", "vedacao", W.chapiscoInterno, S.interna, "faces internas") + Z("Chapisco", "vedacao", W.chapiscoFachada, S.fachada, "face externa das fachadas");
var aa = Z("Emboço / massa única", "vedacao", W.embocoInterno, S.interna, "faces internas") + Z("Emboço / massa única", "vedacao", W.embocoFachada, S.fachada, "face externa das fachadas");
var ba = H(S), ca = 0;
ba.itens.forEach(function (ka) { ca += Z("Estrutura de reforço", "estrutura", ka[0], ka[1], ka[3], ka[2]); });
ba.pendentes.forEach(function (ka) { Y.push({ etapa: "Estrutura de reforço", grupo: "estrutura", codigo: null, pendente: true, descricao: ka.texto }); });
var da = c(_ + $ + aa), ea = c(ca), fa = c(da + ea);
var ga = c(U.parede), ha = c(U.estrutura), ia = c(ga + ha);
function ja(ka, la) { return la > 0 ? c((ka / la - 1) * 100) : null; }
return {
area: c(S.A), faces: { fachada: c(S.fachada), interna: c(S.interna) },
blocok: { linhas: V, parede: ga, estrutura: ha, total: ia, porM2: S.A > 0 ? c(ia / S.A) : null, paredePorM2: S.A > 0 ? c(ga / S.A) : null,
fonte: "preços de referência RA (" + R.DATA_BASE_PRECOS + ", editáveis) × composições próprias BLK-xx (js/blocokorc.js); sem BDI" },
convencional: { linhas: Y, alvenaria: c(_), chapisco: c($), emboco: c(aa), vedacao: da, estrutura: ea, total: fa,
layout: S.cnv.layout, porM2: S.A > 0 ? c(fa / S.A) : null, vedacaoPorM2: S.A > 0 ? c(da / S.A) : null, pendencias: ba.pendentes.map(function (ka) { return ka.texto; }),
fonte: l.fonte + " — " + l.porque + "; estrutura de reforço: " + l.porqueEstrutura + "; sem BDI" },
quadros: {
vedacao: { titulo: "(a) Vedação + revestimento", blocok: ga, convencional: da, diferencaPct: ja(ga, da),
texto: "Só a parede pronta para o acabamento, nos dois métodos — o mesmo recorte do artigo. Blocok: peça, assentamento, juntas e ligações. Convencional: alvenaria de bloco cerâmico, chapisco e emboço nos dois lados. Nenhum dos dois tem estrutura." },
comEstrutura: { titulo: "(b) Vedação + revestimento + estrutura de reforço", blocok: ia, convencional: fa, diferencaPct: ja(ia, fa),
texto: "Os dois com a mesma estrutura de reforço, nas mesmas posições: pilaretes, vergas, contravergas e cinta. No Blocok, concreto e aço vão dentro da peça (a face é a fôrma) e só a verga é escorada. No convencional, os mesmos elementos são moldados com fôrma de madeira ou canaleta, pela SINAPI." }
},
notas: ["BDI não incluso nos dois lados.", "Preços de datas e fontes diferentes do artigo (2023, proprietário): não somar nem misturar com a coluna do artigo.",
"O pilarete do convencional tem 9 cm (a espessura do bloco): a mesma NBR 6118 que reprova a placa de 10 cm reprovaria esse pilarete — o quadro (b) compara custo e prazo, não conformidade."]
};
}
function J(O) {
var P = h(), Q = g("BlocokOrc", "./blocokorc.js"), R = P.cfgPadrao().produtividade, S = Q ? Q.cfgPadrao() : { marcacaoDias: 1, curaConcretoDias: 3, jornadaH: 8 };
var T = { jornadaH: S.jornadaH || 8, blocok: { m2Dia: R.m2Dia, equipe: R.equipe, fonte: R.fonte }, convencional: { equipe: R.equipe, codigos: {} },
marcacaoDias: S.marcacaoDias, curaConcretoDias: S.curaConcretoDias, orc: {} };
return i(T, O ? e(O) : null);
}
function K(O) { return O == null ? null : (O > 1e-9 ? Math.ceil(O - 1e-9) : 0); }
function L(O, P) {
var Q = J(P), R = g("BlocokOrc", "./blocokorc.js");
if (!R) throw new Error("BlocokRef: BlocokOrc ausente");
var S = D(O, P && P.obra);
if (!S.paredes) return { ok: false, erro: "Sem paredes paginadas.", blocok: null, convencional: null };
var T = R.composicoes(Q.orc, O), U = {};
T.forEach(function (Ba) { U[Ba.codigo] = Ba; });
function V(Ba, Ca) { var Da = U[Ba], Ea = 0; if (!Da) return 0; Da.insumos.forEach(function (Fa) { if (Fa.tipo === "MO" && Fa.coeficiente != null) Ea += Fa.coeficiente * Ca; }); return Ea; }
function W(Ba) { return V(Ba, 1); }
var X = b(Q.jornadaH, 8), Y = b(Q.blocok.m2Dia, 48.2), Z = Math.max(1, b(Q.blocok.equipe, 3)), _ = Math.max(1, b(Q.convencional.equipe, 3));
var $ = function (Ba) { return Ba * X; }, aa = b(Q.curaConcretoDias);
function ba(Ba) { Ba.dias = Ba.dias == null ? null : c(Ba.dias); Ba.diasUteis = K(Ba.dias); Ba.aDefinir = Ba.dias == null; Ba.estrutura = Ba.grupo === "estrutura"; return Ba; }
var ca = [], da = [], ea = G(Q);
var fa = "produtividade " + f(Y) + " m²/dia com " + Z + " profissionais — " + Q.blocok.fonte + " (estimado, editável)";
var ga = S.a1 / Y, ha = (S.A - S.a1) / Y;
ca.push(ba({ id: "blk-marc", n: 1, grupo: "vedacao", nome: "Marcação e 1ª fiada", quantidade: c(S.a1), unidade: "m²", dias: b(Q.marcacaoDias) + ga, assentamento: c(ga),
conta: f(Q.marcacaoDias, 0) + " dia de marcação (parâmetro RA) + " + f(S.a1) + " m² ÷ " + f(Y) + " m²/dia", fonte: fa }));
ca.push(ba({ id: "blk-fiadas", n: 2, grupo: "vedacao", nome: "Fiadas 2 a " + k.fiadasAteLaje + " (até a laje)", quantidade: c(S.A - S.a1), unidade: "m²", dias: ha, assentamento: c(ha),
conta: f(S.A - S.a1) + " m² ÷ " + f(Y) + " m²/dia (grampos de ligação dentro da produtividade)", fonte: fa }));
var ia = V("BLK-04", S.acoPil), ja = V("BLK-03", S.concPil);
ca.push(ba({ id: "blk-pil", n: 3, grupo: "estrutura", nome: "Retração do EPS, armação e concretagem de pilaretes e cintas", quantidade: c(S.acoPil), unidade: "kg de aço", horas: c(ia + ja),
dias: (ia + ja) / $(Z),
conta: f(S.acoPil, 1) + " kg × " + f(W("BLK-04"), 3) + " h/kg + " + f(S.concPil, 3) + " m³ × " + f(W("BLK-03"), 1) + " h/m³ = " + f(ia + ja, 1) + " h ÷ (" + Z + " × " + X + " h); sem fôrma (a face da peça é a fôrma); a retração do EPS (" + f(S.eps, 3) + " m³ retirados) vai junto com a armação",
fonte: "composições BLK-03 e BLK-04 (js/blocokorc.js, parâmetros RA editáveis); retração do EPS sem produtividade publicada" }));
var ka = V("BLK-05", S.nVergas), la = V("BLK-04", S.acoVerga), ma = V("BLK-03", S.concVerga);
ca.push(ba({ id: "blk-vergas", n: 4, grupo: "estrutura", nome: "Vergas e contravergas (embutidas) e cura do concreto", quantidade: S.nVergas, unidade: "vergas", horas: c(ka + la + ma), espera: aa,
dias: (ka + la + ma) / $(Z) + aa,
conta: S.nVergas + " escoramento(s) + " + f(S.acoVerga, 1) + " kg + " + f(S.concVerga, 3) + " m³ = " + f(ka + la + ma, 1) + " h ÷ (" + Z + " × " + X + " h) + " + f(aa, 0) + " dias de cura (espera, parâmetro RA)",
fonte: "composições BLK-03, BLK-04 e BLK-05 (js/blocokorc.js, parâmetros RA editáveis)" }));
var na = V("BLK-06", S.telaM);
ca.push(ba({ id: "blk-juntas", n: 5, grupo: "vedacao", nome: "Juntas com AC3 e rejunte de 1,5 cm", quantidade: c(S.telaM), unidade: "m de junta (2 faces)", horas: c(na), dias: na / $(Z),
conta: f(S.telaM, 1) + " m × " + f(W("BLK-06"), 2) + " h/m = " + f(na, 1) + " h ÷ (" + Z + " × " + X + " h) — é o revestimento do Blocok (sem chapisco nem emboço)",
fonte: "composição BLK-06 (js/blocokorc.js, parâmetro RA); AC3 e junta de 1,5 cm: artigo p. 9 e quadro não oficial" }));
ca.push(ba({ id: "blk-inst", n: 6, grupo: "instalacoes", nome: "Instalações (furo no EPS com tubo de PVC; rasgo com serra e soprador)", quantidade: null, dias: null,
conta: "a definir — sem produtividade publicada; não entra na soma", fonte: j.artigo.curto + ", p. 10 (o método, sem tempo)" }));
var oa = 2 * S.A, pa = (m(ea.massaBlocok) || 0) * oa;
ca.push(ba({ id: "blk-acab", n: 7, grupo: "acabamento", nome: "Acabamento fino (massa corrida, 1 demão)", quantidade: c(oa), unidade: "m² (2 faces)", horas: c(pa), dias: pa / $(Z), sinapi: ea.massaBlocok,
conta: f(oa) + " m² × " + f(m(ea.massaBlocok), 4) + " h/m² (SINAPI " + ea.massaBlocok + ") = " + f(pa, 1) + " h ÷ (" + Z + " × " + X + " h)",
fonte: l.fonte + "; 1 demão = premissa RA a partir do artigo (p. 9: a mesma massa corrida, em camada muito fina)" }));
function qa(Ba, Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = 0, Ja = [], Ka = true;
Fa.forEach(function (Ma) { var Na = m(Ma[0]); if (Na == null) { Ka = false; return; } Ia += Na * Ma[1]; Ja.push(f(Ma[1]) + " " + (Ma[2] || "m²") + " × " + f(Na, 4) + " h (SINAPI " + Ma[0] + (Ma[3] ? ", " + Ma[3] : "") + ")"); });
var La = { id: Ba, n: Ca, grupo: Da, nome: Ea, quantidade: Fa.length === 1 ? c(Fa[0][1]) : null, unidade: Fa.length === 1 ? (Fa[0][2] || "m²") : "várias", horas: Ka ? c(Ia) : null,
dias: Ka ? Ia / $(_) + (Ha || 0) : null, espera: Ha || 0, sinapi: Fa.map(function (Ma) { return Ma[0]; }).join(" + "),
conta: Ka ? Ja.join(" + ") + " = " + f(Ia, 1) + " h ÷ (" + _ + " × " + X + " h)" + (Ha ? " + " + f(Ha, 0) + " dias de cura (espera, o mesmo parâmetro RA do Blocok)" : "") : "coeficiente fora da base SINAPI do sistema — pendente",
fonte: l.fonte + (Ga ? "; " + Ga : "") };
return ba(La);
}
var ra = H(S);
da.push(qa("cnv-alv", 1, "vedacao", "Alvenaria de bloco cerâmico", [[ea.alvenaria, S.A, "m²"]], "inclui a marcação"));
var sa = qa("cnv-est", 2, "estrutura", "Estrutura de reforço: fôrma, armação e concretagem de pilaretes; vergas, contravergas e cinta; cura", ra.itens.map(function (Ba) { return [Ba[0], Ba[1], Ba[2], Ba[3]]; }), l.porqueEstrutura, aa);
if (ra.pendentes.length) { sa.parcial = true; sa.conta += " — " + ra.pendentes.map(function (Ba) { return Ba.texto; }).join("; "); }
da.push(sa);
da.push(qa("cnv-chap", 3, "vedacao", "Chapisco nos dois lados", [[ea.chapiscoInterno, S.interna, "m²", "faces internas"], [ea.chapiscoFachada, S.fachada, "m²", "fachada"]]));
da.push(qa("cnv-emb", 4, "vedacao", "Emboço / massa única nos dois lados", [[ea.embocoInterno, S.interna, "m²", "faces internas"], [ea.embocoFachada, S.fachada, "m²", "fachada"]]));
da.push(ba({ id: "cnv-inst", n: 5, grupo: "instalacoes", nome: "Instalações (rasgo na alvenaria)", quantidade: null, dias: null, conta: "a definir — não entra na soma (igual ao Blocok)", fonte: j.artigo.curto + ", p. 10" }));
da.push(qa("cnv-acab", 6, "acabamento", "Acabamento (massa corrida, 2 demãos)", [[ea.massaConv, oa, "m²"]], "2 demãos = premissa RA (a camada do convencional é a mais grossa — artigo p. 9)"));
function ta(Ba, Ca) {
var Da = 0, Ea = 0; Ba.forEach(function (Fa) { if (Fa.dias == null || Ca.indexOf(Fa.grupo) < 0) return; Da += Fa.dias; Ea += Fa.diasUteis; });
return { dias: c(Da), diasUteis: Ea };
}
var ua = ["vedacao"], va = ["vedacao", "estrutura"], wa = ["vedacao", "estrutura", "acabamento"];
var xa = { vedacao: ta(ca, ua), comEstrutura: ta(ca, va), total: ta(ca, wa) }, ya = { vedacao: ta(da, ua), comEstrutura: ta(da, va), total: ta(da, wa) };
function za(Ba) { return ya[Ba].diasUteis > 0 ? c((1 - xa[Ba].diasUteis / ya[Ba].diasUteis) * 100) : null; }
var Aa = [
{ chave: "instalacoes", texto: "Instalações: nenhum dos dois métodos tem produtividade publicada — fora da soma." },
{ chave: "secao-conv", texto: "Estrutura de reforço do convencional nas mesmas posições da do Blocok, com o pilarete na espessura do bloco (9 cm): a mesma NBR 6118 que reprova a placa de 10 cm reprovaria esse pilarete. O quadro (b) compara custo e prazo, não conformidade." },
{ chave: "nbr7200", texto: "Intervalos de cura do revestimento do convencional (base → chapisco → emboço → acabamento) não entram: a NBR 7200 não está na biblioteca de normas da RA (a garimpar)." },
{ chave: "produtividade", texto: "Produtividade do Blocok de " + f(Y) + " m²/dia: quadro NÃO oficial, sem tamanho de equipe; a equipe de " + Z + " é a do artigo. O orçamento usa 45 m²/dia (vídeo do fabricante), o lado do custo mais alto." }
].concat(ra.pendentes.map(function (Ba) { return { chave: "aco-conv", texto: Ba.texto }; }));
return {
ok: true, unidade: "dias úteis (equipe inteira na etapa, etapas em sequência)", parametros: { jornadaH: X, blocok: { m2Dia: Y, equipe: Z, fonte: Q.blocok.fonte }, convencional: { equipe: _ }, marcacaoDias: Q.marcacaoDias, curaConcretoDias: aa },
quantidades: { area: c(S.A), primeiraFiada: c(S.a1), facesInternas: c(S.interna), fachada: c(S.fachada), acoPilaretesCintas: c(S.acoPil), acoVergas: c(S.acoVerga), concretoPilaretesCintas: d(S.concPil), concretoVergas: d(S.concVerga), vergas: S.nVergas, juntaM: c(S.telaM),
convencional: { layout: S.cnv.layout, pilaretes: S.cnv.pilaretes, formaM2: c(S.cnv.formaM2), concretoM3: d(S.cnv.concM3), acoPhi10: c(S.cnv.aco10), acoPhi5: c(S.cnv.aco5), vergaM: c(S.cnv.vergaM), contravergaM: c(S.cnv.contraM), cintaM: c(S.cnv.cintaM) } },
blocok: { etapas: ca, vedacao: xa.vedacao, comEstrutura: xa.comEstrutura, total: xa.total, assentamentoDias: c(ga + ha) },
convencional: { etapas: da, vedacao: ya.vedacao, comEstrutura: ya.comEstrutura, total: ya.total },
comparacao: {
vedacao: { blocok: xa.vedacao.diasUteis, convencional: ya.vedacao.diasUteis, reducaoPct: za("vedacao"), titulo: "(a) Vedação + revestimento" },
comEstrutura: { blocok: xa.comEstrutura.diasUteis, convencional: ya.comEstrutura.diasUteis, reducaoPct: za("comEstrutura"), titulo: "(b) Vedação + revestimento + estrutura de reforço (com a cura)" },
total: { blocok: xa.total.diasUteis, convencional: ya.total.diasUteis, reducaoPct: za("total"), titulo: "Obra das paredes até a massa corrida (o Gantt)" },
texto: "Mesma equipe de " + Z + " profissionais. (a) Vedação + revestimento: Blocok " + xa.vedacao.diasUteis + " × convencional " + ya.vedacao.diasUteis + " dias úteis. (b) Com a estrutura de reforço e a cura nos dois: Blocok " + xa.comEstrutura.diasUteis + " × convencional " + ya.comEstrutura.diasUteis + ". Até a massa corrida: " + xa.total.diasUteis + " × " + ya.total.diasUteis + "."
},
pendencias: Aa
};
}
function M(O, P) {
var Q = O && O[P === "convencional" ? "convencional" : "blocok"];
if (!Q) return null;
var R = [], S = {}, T = {}, U = {}, V = [], W = null;
Q.etapas.forEach(function (X) {
if (X.aDefinir || !(X.diasUteis > 0)) { V.push({ id: X.id, nome: X.nome, motivo: X.conta }); return; }
var Y = "ref_" + X.id.replace(/-/g, "_");
R.push({ id: Y, codigo: "", nome: X.nome, itens: [{ descricao: X.nome, unidade: X.unidade || "vb", quantidade: X.quantidade || 1, custoUnitario: 0 }], origem: "BlocokRef" });
S[Y] = W ? [W] : [];
if (W) { T[Y] = {}; T[Y][W] = 0; }
U[Y] = X.diasUteis; W = Y;
});
return { etapas: R, cronograma: { predecessoras: S, lags: T, duracoes: U }, foraDoGantt: V, totalDias: R.reduce(function (X, Y) { return X + U[Y.id]; }, 0) };
}
function N(O) {
var P = h(), Q = P.catalogo(O), R = P.cfgPadrao(), S = R.face, T = R.placa * R.placa;
var U = 24, V = 0.15;
var W = 2 * S * U + Q.nucleo * V, X = W * T / 0.00981;
var Y = Q.peso * 0.00981 / T;
return {
espessura: Math.round(Q.esp * 100), kNm2: d(W), kgPeca: c(X),
conta: "2 faces × " + f(S * 100, 1) + " cm × 24 kN/m³ + núcleo " + f(Q.nucleo * 100, 0) + " cm × 0,15 kN/m³ = " + f(W, 3) + " kN/m² (" + f(X, 1) + " kg por peça de " + f(T, 2) + " m²)",
fonte: j.nbr6120 + "; EPS 15 kg/m³ (faixa da classe F, js/blocokensaio.js)",
catalogo: { kg: Q.peso, kNm2: d(Y), fonte: P.FONTES.peso },
naoOficial: { kNm2: 4.7, fonte: j.naoOficial.curto, razao: c(4.7 / W),
leitura: "4,7 kN/m² é " + f(4.7 / W, 1) + " vezes o peso pelos materiais; 47 kgf/m² (≈ 0,46 kN/m²) bateria com a tabela do franqueado para a peça de 10 cm — provável erro de unidade. Não usado." }
};
}
return {
FONTES: j, ARTIGO: k, SINAPI: l, VERSOES: u, NOME: n, LOCAL: o,
PAREDES: r, BANCADA: s, CONVENCIONAL: t,
obra: y, areaPlaca: A, contaArtigo: B, custoSistema: I, cronograma: L,
paraCronogramaSistema: M, pesoPorMateriais: N, alturaFiadas: w, hSinapi: m,
_quantidades: D
};
});
