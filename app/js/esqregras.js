/*RA:aa0e0d8ba17840772da28d0d8a17ab0f:0fc63fdb47191b104cb15d7b589ccf60*/
(function (a) {
"use strict";
function b(H) { return Array.isArray(H) ? H : []; }
function c(H) { return H == null ? H : JSON.parse(JSON.stringify(H)); }
var d = "Uberlândia, LC 524/2011 (Código de Obras) — texto de 2011 em cópia não oficial + alterações no Diário Oficial; provisório: conferir no texto consolidado da Prefeitura";
var e = {
A: "norma/lei lida (texto primário)",
B: "provisório — conferir o texto consolidado",
C: "critério RA (prática de projeto, editável)",
X: "sem fonte — conferir"
};
function f(H) { var I = String(H || "").charAt(0); return e[I] || e.X; }
var g = {
fracaoProlongada: { valor: 1 / 6, nivel: "B", rotulo: "Iluminação mínima — permanência prolongada (fração da área do piso)", fonte: d + " (1/6)" },
fracaoTransitoria: { valor: 1 / 8, nivel: "B", rotulo: "Iluminação mínima — permanência transitória", fonte: d + " (1/8)" },
ventilacaoDaIluminacao: { valor: 0.5, nivel: "B", rotulo: "Ventilação mínima — área que ABRE da esquadria (fração da iluminação exigida)", fonte: d + " (art. 54: ≥ 50 % da iluminação exigida; a área que abre sai da geometria da família — js/esqabertura.js)" },
divisaFrente: { valor: 1.5, nivel: "A", rotulo: "Distância mínima da janela à divisa que ela vê (de frente ou oblíqua)", fonte: "Código Civil, art. 1.301 caput (1,50 m); visão oblíqua conta como direta: Súmula 414 do STF e STJ REsp 1.531.094/SP (2016)" },
divisaPerpendicular: { valor: 0.75, nivel: "A", rotulo: "Distância mínima à divisa que a janela não vê (perpendicular)", fonte: "Código Civil, art. 1.301, § 1º (0,75 m)" },
anguloPerpendicular: { valor: 15, nivel: "C", rotulo: "Tolerância (graus) para tratar a divisa como perpendicular à janela", fonte: "critério RA: até 15° do eixo da janela a divisa conta como perpendicular (0,75 m); acima disso a visão é oblíqua e vale 1,50 m" },
fracaoEnvidracada: { valor: 1, nivel: "C", rotulo: "Fração do vão que conta como iluminação (1 = vão inteiro; caixilho de alumínio ≈ 0,80)", fonte: "decisão do dono (21/10/2026): o art. 53 diz \"área das aberturas\" — a iluminação conta pelo VÃO, sem descontar caixilho (a lei não define o termo). Para contar só o vidro use 0,80 (estimativa RA do caixilho, conferir com o fabricante)" },
verga: { valor: 2.2, nivel: "C", rotulo: "Verga (topo do vão das janelas, alinhado na fachada)", fonte: "prática de projeto RA; NBR 15575-1:2013 13.2.6 recomenda testeira ≤ 2,20 m (A)" },
distanciaCanto: { valor: 0.2, nivel: "C", rotulo: "Janela: distância mínima do vão ao canto", fonte: "prática de projeto RA (≥ 0,20 m; ideal 0,30)" },
trechoCego: { valor: 0.15, nivel: "C", rotulo: "Trecho cego mínimo entre dois vãos", fonte: "prática de projeto RA" },
boneca: { valor: 0.1, nivel: "C", rotulo: "Porta: boneca (canto → vão, do lado da dobradiça)", fonte: "prática de projeto RA (0,10–0,15 m)" },
bonecaMinima: { valor: 0.05, nivel: "C", rotulo: "Porta: boneca mínima", fonte: "prática de projeto RA (exemplo do dono, 18/10/2026: 5 cm)" },
entreBatentes: { valor: 0.3, nivel: "C", rotulo: "Distância mínima entre batentes de duas portas", fonte: "prática de projeto RA" },
vaoLivreAcessivel: { valor: 0.8, nivel: "A", rotulo: "Vão livre mínimo da porta em rota acessível", fonte: "NBR 9050:2020, 6.11.2.4 (0,80 × 2,10 m)" },
descontoVaoLivre: { valor: 0.05, nivel: "C", rotulo: "Folha − vão livre (espessura da folha + batente)", fonte: "estimativa RA: folha de 0,90 dá vão livre ≥ 0,80 (conferir com o fabricante)" },
portaMinimaFonte: { valor: 0, nivel: "B", rotulo: "Largura mínima da folha por ambiente (tabela do ambiente)", fonte: "Belo Horizonte, Lei 9.725/2009 Anexo III (multifamiliar) como referência — Uberlândia sem largura de porta nos trechos lidos (conferir)" },
folgaMovel: { valor: 0.02, nivel: "C", rotulo: "Folga da folha aberta até móvel/louça", fonte: "geometria de desenho" }
};
var h = "ra-janela-correr", i = "ra-janela-basculante";
var j = [
{ id: "banheiro", rotulo: "Banheiro", classe: "transitoria", nivelClasse: "B", sin: ["banheiro", "wc", "bwc", "banho", "sanitario", "instalacao sanitaria", "banheiro social", "banheiro suite", "wc suite", "wc social", "toalete"],
janela: { exige: true, famId: i, peitoril: [1.5, 1.6] }, porta: { minimo: 60, folha: 70, abre: "dentro" }, ventIndireta: true },
{ id: "lavabo", rotulo: "Lavabo", classe: "transitoria", nivelClasse: "B", sin: ["lavabo", "toalete social", "wc lavabo"],
janela: { exige: true, famId: i, peitoril: [1.4, 1.6] }, porta: { minimo: 60, folha: 60, abre: "dentro" }, ventIndireta: true },
{ id: "cozinha", rotulo: "Cozinha", classe: "prolongada", nivelClasse: "B",
sin: ["cozinha", "cozinha americana", "copa cozinha", "copa/cozinha", "kitchen", "cozinha gourmet"],
janela: { exige: true, famId: h, peitoril: [1.1, 1.2], bancada: true }, porta: { minimo: 70, folha: 80, abre: "dentro" } },
{ id: "area_servico", rotulo: "Área de serviço", classe: "prolongada", nivelClasse: "X", pendenteClasse: true, obsClasse: "área de serviço NÃO é classificada pela LC 524/2011 (arts. 37 e 38): pendência; usada a regra mais exigente (prolongada, 1/6)",
sin: ["area de servico", "area servico", "a.s.", "as", "lavanderia", "servico", "tanque"],
janela: { exige: true, famId: h, peitoril: [1.1, 1.2] }, porta: { minimo: 80, folha: 80, abre: "fora" } },
{ id: "suite", rotulo: "Suíte", classe: "prolongada", nivelClasse: "B", sin: ["suite", "quarto suite", "master suite"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" } },
{ id: "dormitorio", rotulo: "Dormitório", classe: "prolongada", nivelClasse: "B", sin: ["dormitorio", "quarto", "dorm", "quarto casal", "quarto solteiro", "quarto de hospedes", "hospedes", "quarto infantil", "master", "quarto de empregada", "dependencia", "quarto de servico"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" } },
{ id: "sala_jantar", rotulo: "Sala de jantar", classe: "prolongada", nivelClasse: "B", sin: ["sala de jantar", "jantar", "copa", "sala de refeicoes", "estar/jantar", "estar jantar"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" } },
{ id: "sala_estar", rotulo: "Sala", classe: "prolongada", nivelClasse: "B", sin: ["sala", "sala de estar", "estar", "living", "sala de tv", "tv", "sala intima", "home theater", "sala de visitas"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" }, entrada: true },
{ id: "escritorio", rotulo: "Escritório", classe: "prolongada", nivelClasse: "B", sin: ["escritorio", "home office", "office", "biblioteca", "estudio", "atelier", "sala de estudos", "estudo"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" } },
{ id: "area_gourmet", rotulo: "Área gourmet", classe: "prolongada", nivelClasse: "X", sin: ["area gourmet", "gourmet", "churrasqueira", "edicula", "espaco gourmet", "salao de festas"],
janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 80, folha: 90, abre: "dentro" } },
{ id: "despensa", rotulo: "Despensa / closet", classe: "transitoria", nivelClasse: "B", sin: ["despensa", "deposito", "almoxarifado", "arrumacao", "rouparia", "closet", "dml"],
janela: { exige: false, famId: i, peitoril: [1.5, 1.6] }, porta: { minimo: 60, folha: 60, abre: "fora" } },
{ id: "circulacao", rotulo: "Circulação", classe: "transitoria", nivelClasse: "B", sin: ["corredor", "hall", "circulacao", "passagem", "vestibulo", "antecamara", "hall de entrada", "hall intimo", "foyer", "entrada"],
janela: { exige: false, famId: i, peitoril: [1.1, 1.2] }, porta: { minimo: 70, folha: 80, abre: "dentro" }, semPortaPropria: true, entrada: true },
{ id: "escada", rotulo: "Escada", classe: "transitoria", nivelClasse: "B", sin: ["escada", "caixa de escada", "caixa da escada"],
janela: { exige: false }, porta: null, semPortaPropria: true },
{ id: "varanda", rotulo: "Varanda", classe: null, nivelClasse: "X", sin: ["varanda", "sacada", "terraco", "deck", "balcao", "area externa", "terraco coberto"],
janela: { exige: false }, porta: null, semPortaPropria: true, externo: true },
{ id: "garagem", rotulo: "Garagem", classe: null, nivelClasse: "X", sin: ["garagem", "abrigo", "carport", "vaga", "abrigo de veiculos"],
janela: { exige: false }, porta: null, semPortaPropria: true, externo: true }
];
j.push({ id: "tecnico", rotulo: "Sem permanência (poço do elevador, shaft, casa de máquinas)", classe: null, nivelClasse: "B",
sin: ["poco do elevador", "poco de elevador", "poco dos elevadores", "caixa do elevador", "caixa de elevador", "elevador", "shaft", "casa de maquinas", "casa de bombas", "barrilete", "sotao", "porao", "camara frigorifica", "poco artesiano", "poco de visita"],
janela: { exige: false }, porta: null, semPortaPropria: true });
j.push({ id: "poco", rotulo: "Poço de luz / claraboia", classe: null, nivelClasse: "A", descoberto: true,
naoSe: /(elevador|elevadores|artesiano|visita|inspecao|bomba|bombas|recalque|drenagem|esgoto|gordura|shaft|maquinas)/,
sin: ["poco de luz", "poco", "claraboia", "prisma", "prisma de ventilacao", "poco de ventilacao", "patio interno", "espaco interno descoberto", "area iluminante"],
janela: { exige: false }, porta: null, semPortaPropria: true, externo: true });
var k = { id: "generico", rotulo: "Ambiente (sem tipo)", classe: "prolongada", nivelClasse: "C", obsClasse: "nome sem tipo conhecido: a regra mais restritiva (prolongada)",
sin: [], janela: { exige: true, famId: h, peitoril: [0.9, 1.1] }, porta: { minimo: 70, folha: 80, abre: "dentro" } };
var l = ["banheiro", "lavabo", "cozinha", "area_servico", "suite", "dormitorio", "sala_jantar", "sala_estar", "escritorio", "circulacao"];
var m = ["banheiro", "lavabo", "despensa", "suite", "dormitorio", "area_servico", "cozinha", "escritorio", "area_gourmet", "generico", "sala_jantar", "sala_estar", "circulacao", "escada", "varanda", "garagem", "poco", "tecnico"];
function n(H) {
var I = String(H == null ? "" : H).toLowerCase();
var J = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "í": "i", "ì": "i", "î": "i", "ó": "o", "ô": "o", "õ": "o", "ò": "o", "ú": "u", "ü": "u", "ù": "u", "ç": "c", "ñ": "n" };
I = I.replace(/[áàâãäéêèíìîóôõòúüùçñ]/g, function (K) { return J[K] || K; });
I = I.replace(/\b([a-z])\.([a-z])\.?/g, "$1$2");
I = I.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
I = I.replace(/(\s+(\d+|[ivx]+|0\d))+$/, "").trim();
return I;
}
var o = null;
function p() {
if (o) return o;
o = j.slice().sort(function (H, I) {
var J = l.indexOf(H.id), K = l.indexOf(I.id);
return (J < 0 ? 99 : J) - (K < 0 ? 99 : K);
});
return o;
}
function q(H, I) { return (" " + H + " ").indexOf(" " + I + " ") >= 0; }
function r(H) {
var I = n(H), J = p(), K, L, M;
if (I) {
for (K = 0; K < J.length; K++) for (L = 0; L < J[K].sin.length; L++) if (!(J[K].naoSe && J[K].naoSe.test(I)) && n(J[K].sin[L]) === I) return s(J[K], true, J[K].sin[L]);
for (K = 0; K < J.length; K++) for (L = 0; L < J[K].sin.length; L++) {
if (J[K].naoSe && J[K].naoSe.test(I)) continue;
M = n(J[K].sin[L]);
if (M.length >= 2 && q(I, M)) return s(J[K], true, J[K].sin[L]);
}
}
return s(k, false, "");
}
function s(H, I, J) { return { id: H.id, rotulo: H.rotulo, classe: H.classe, casou: I, termo: J, def: H }; }
function t(H) { for (var I = 0; I < j.length; I++) if (j[I].id === H) return j[I]; return H === "generico" ? k : null; }
function u(H) { var I = m.indexOf(H); return I < 0 ? m.indexOf("generico") : I; }
function v() { if (a.EsqCodigo) return a.EsqCodigo; if (typeof require === "function") { try { return require("./esqcodigo.js"); } catch (H) {} } return null; }
function w(H, I) {
if (!I || !I.iluminacao || !I.ventilacao) return H;
var J;
function K(L, M, N, O, P) {
if (!H[L]) return;
H[L].valor = M; H[L].nivel = I.nivel;
H[L].fonte = I.padrao ? I.fonte : (I.sigla + ", art. " + N + (O ? ", " + O : "") + (P || "") + " — " + v().CONFERIR_UDI);
}
J = I.iluminacao;
K("fracaoProlongada", J.prolongada.fracao, J.art, J.prolongada.inc, " (1/6)");
K("fracaoTransitoria", J.transitoria.fracao, J.art, J.transitoria.inc, " (1/8)");
K("ventilacaoDaIluminacao", I.ventilacao.fracaoDaIluminacao, I.ventilacao.art, "", " (área que abre ≥ " + Math.round(I.ventilacao.fracaoDaIluminacao * 100) + " % da iluminação exigida)");
return H;
}
function x(H, I) {
var J = w(c(g), I);
Object.keys(H || {}).forEach(function (K) {
var L = Number(H[K]);
if (!J[K] || !isFinite(L)) return;
if (Math.abs(L - J[K].valor) > 6e-5) { J[K].valor = L; J[K].nivelOriginal = J[K].nivel; J[K].nivel = "C"; J[K].alterado = true; J[K].fonte = "alterado pelo usuário (era " + J[K].fonte + ")"; }
});
return J;
}
function y(H, I) {
var J = I || g;
if (!H || !H.classe) return null;
return H.classe === "transitoria" ? J.fracaoTransitoria : J.fracaoProlongada;
}
function z(H, I) { var J = I || g; return J.fracaoEnvidracada ? J.fracaoEnvidracada.valor : 1; }
var A = [
{ famId: h, tipoId: "j1010", L: 1.0, H: 1.0 }, { famId: h, tipoId: "j1210", L: 1.2, H: 1.0 }, { famId: h, tipoId: "j1510", L: 1.5, H: 1.0 },
{ famId: h, tipoId: "j1212", L: 1.2, H: 1.2 }, { famId: h, tipoId: "j1512", L: 1.5, H: 1.2 }, { famId: h, tipoId: "j2012", L: 2.0, H: 1.2 },
{ famId: h, tipoId: "j6060", L: 0.6, H: 0.6 },
{ famId: i, tipoId: "b6060", L: 0.6, H: 0.6 }, { famId: i, tipoId: "b8060", L: 0.8, H: 0.6 }, { famId: i, tipoId: "b10060", L: 1.0, H: 0.6 },
{ famId: i, tipoId: "m1010", L: 1.0, H: 1.0, maxim: true }, { famId: i, tipoId: "m1210", L: 1.2, H: 1.0, maxim: true }, { famId: i, tipoId: "m1510", L: 1.5, H: 1.0, maxim: true }
];
var B = [{ folha: 60, tipoId: "p60" }, { folha: 70, tipoId: "p70" }, { folha: 80, tipoId: "p80" }, { folha: 90, tipoId: "p90" }];
var C = 0.05;
var D = {
"ra-porta-giro": { p60: "90788", p70: "90789", p80: "90790", p90: "100675", rotulo: "kit de porta-pronta de madeira (exclusive fechadura)", un: "un" },
"ra-janela-correr": { "*": "94570", rotulo: "janela de alumínio de correr 2 folhas com vidro", un: "m2" },
"ra-porta-correr": { "*": "100702", rotulo: "porta de correr de alumínio 2 folhas com vidro", un: "m2" },
"ra-janela-basculante": { "*": "94569", un: "m2", rotulo: "janela de alumínio maxim-ar com vidro", curta: "APROXIMADA (maxim-ar)", aproximada: "APROXIMADA: a SINAPI 06/2026 não tem basculante de alumínio — usada a maxim-ar de alumínio com vidro (94569), a mais cara do mesmo material; troque em Propriedades › Orçamento se tiver cotação" },
"ra-porta-giro-2f": { "*": null, un: "un", motivo: "a SINAPI 06/2026 não tem kit de porta de giro de 2 folhas: escolha a composição em Propriedades › Orçamento" }
};
var E = { m1010: 1, m1210: 1, m1510: 1 };
function F(H, I) {
var J = D[H]; if (!J) return { codigo: null, motivo: "família fora da tabela de esquadrias" };
if (H === i && E[I]) return { codigo: "94569", rotulo: "janela de alumínio maxim-ar com vidro", un: "m2", aproximada: null, curta: "(60×80, por m²)", obs: "SINAPI 94569 é maxim-ar de alumínio com vidro de 60 × 80 cm (A × L), em m²: o preço por m² foi aplicado ao vão deste tamanho — conferir com o fornecedor." };
var K = Object.prototype.hasOwnProperty.call(J, I) ? J[I] : J["*"];
return K ? { codigo: K, rotulo: J.rotulo, un: J.un, aproximada: J.aproximada || null, curta: J.curta || null } : { codigo: null, motivo: J.motivo || "sem composição para este tamanho" };
}
var G = {
NIVEIS: e, CRITERIOS: g, AMBIENTES: j, GENERICO: k, CATALOGO: A, PORTAS: B, BATENTE: C, SINAPI: D,
CORRER: h, BASCULANTE: i,
normalizar: n, classificar: r, porId: t, privacidade: u, criterios: x,
fracaoIluminacao: y, fatorIluminacao: z, rotuloNivel: f, sinapiDe: F, arr: b
};
a.EsqRegras = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
