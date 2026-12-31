/*RA:dbbcd42662aedfb638c68857ef9d1ca2:c1300b84d9bf23122031279ce1eb1484*/
(function (a) {
"use strict";
var b = {
ipr715: { id: "ipr715", doc: "DNIT IPR-715, Manual de Hidrologia Básica para Estruturas de Drenagem, 2ª ed., 2005", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/715_manual_de_hidrologia_basica.pdf" },
ipr724: { id: "ipr724", doc: "DNIT IPR-724, Manual de Drenagem de Rodovias, 2006", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/724_manual_drenagem_rodovias.pdf" },
ipr736: { id: "ipr736", doc: "DNIT IPR-736, Álbum de Projetos-Tipo de Dispositivos de Drenagem, 5ª ed., 2018 (consolidado com a Emenda 4, 2025)", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/ipr_736_atualizado-com-a-emenda-4_2025.pdf" },
hds5: { id: "hds5", doc: "FHWA HDS-5, Hydraulic Design of Highway Culverts, 3ª ed., 2012 (FHWA-HIF-12-026)", url: "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/12026/hif12026.pdf" },
nbr8890: { id: "nbr8890", doc: "ABNT NBR 8890:2020 (com Emenda 1), Tabela A.5", exemplarLicenciado: false, obs: "cópia de consulta, não licenciada à RA: só os números; a RA precisa do exemplar próprio" }
};
var c = {
presets: [
{ id: "projeto", Tr: 10, rotulo: "10 anos (vazão de projeto do bueiro)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — dimensionar para Tr = 10 anos" },
{ id: "verificacao", Tr: 25, rotulo: "25 anos (verificação do nível d'água a montante)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — verificar o nível a montante para a enchente de 20 ou 25 anos" },
{ id: "verificacao20", Tr: 20, rotulo: "20 anos (verificação)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — enchente de 20 ou 25 anos" }
],
faixa: { min: 10, max: 20, fonte: "IPR-715, p. 19 [pdf 23]: os períodos de recorrência normalmente adotados no caso de bueiros são de 10 a 20 anos (pontes, 50 a 100 anos)" },
porVia: "As fontes lidas (IPR-715 e IPR-724) dão o Tr por tipo de OBRA (bueiro, ponte), não por tipo de via: o programa não escolhe Tr por via — o projetista informa, com a fonte."
};
var d = { "0.6": 0.08, "0.8": 0.10, "1": 0.12, "1.2": 0.13, "1.5": 0.14 };
var e = [{ id: "CA-1", min: 1.0, max: 3.5 }, { id: "CA-2", min: 1.0, max: 5.0 }, { id: "CA-3", min: 1.0, max: 7.0 }, { id: "CA-4", min: 1.0, max: 8.5 }];
var f = 1.0;
var g = { classes: [{ id: "PA1", fissura: 40, ruptura: 60 }, { id: "PA2", fissura: 60, ruptura: 90 }, { id: "PA3", fissura: 90, ruptura: 135 }, { id: "PA4", fissura: 120, ruptura: 180 }], fonte: "NBR 8890:2020 (com Emenda 1), Tabela A.5", exemplarLicenciado: false };
var h = {
BSTC: { linhas: 1, nome: "Bueiro simples tubular de concreto", dn: [0.6, 0.8, 1.0, 1.2, 1.5] },
BDTC: { linhas: 2, nome: "Bueiro duplo tubular de concreto", dn: [1.0, 1.2, 1.5] },
BTTC: { linhas: 3, nome: "Bueiro triplo tubular de concreto", dn: [1.0, 1.2, 1.5] }
};
var i = 0.20;
var j = {
BSTC: { "0.6": [0.225, 0.60], "0.8": [0.308, 0.70], "1": [0.402, 0.80], "1.2": [0.499, 0.90], "1.5": [0.644, 1.00] },
BDTC: { "1": [0.824, 0.80], "1.2": [1.044, 0.90], "1.5": [1.338, 1.00] },
BTTC: { "1": [1.246, 0.80], "1.2": [1.588, 0.90], "1.5": [2.033, 1.00] }
};
var k = {
"0.6": { a: 1.06, b: 0.20, c: 1.25, e: 0.15, h: 0.98, L: 2.42, forma: 7.45, conc: 1.153 },
"0.8": { a: 1.38, b: 0.25, c: 1.45, e: null, h: 1.20, L: 2.93, forma: 11.17, conc: 2.140 },
"1": { a: 1.70, b: 0.30, c: 1.65, e: 0.25, h: 1.42, L: 3.45, forma: 15.68, conc: 3.567 },
"1.2": { a: 2.00, b: 0.40, c: 1.80, e: 0.30, h: 1.63, L: 3.91, forma: 20.65, conc: 5.506 },
"1.5": { a: 2.42, b: 0.50, c: 2.60, e: 0.35, h: 1.94, L: 5.22, forma: 32.54, conc: 10.810 }
};
var l = {
BDTC: { "1": { forma: 21.08, conc: 5.106 }, "1.2": { forma: 27.75, conc: 7.889 }, "1.5": { forma: 42.14, conc: 15.138 } },
BTTC: { "1": { forma: 26.48, conc: 6.645 }, "1.2": { forma: 34.84, conc: 10.272 }, "1.5": { forma: 52.07, conc: 19.516 } }
};
var m = { "0.8": "altura da ala na ponta (e) do Ø 80 cm ilegível sob a tarja da Emenda 3: usado 0,20 m (meio entre Ø 60 e Ø 100), a conferir" };
var n = { "0.8": 0.20 };
var o = 0.20;
var p = { BSTC: { "0.6": "DEB 03", "0.8": "DEB 04", "1": "DEB 05", "1.2": "DEB 06", "1.5": "DEB 07" }, BDTC: { "1": "DEB 08", "1.2": "DEB 09", "1.5": "DEB 10" }, BTTC: { "1": "DEB 11", "1.2": "DEB 12", "1.5": "DEB 13" } };
var q = [[1.0, 1.0], [1.5, 1.5], [2.0, 1.5], [2.0, 2.0], [2.0, 2.5], [2.0, 3.0], [2.5, 2.5], [3.0, 1.5], [3.0, 2.0], [3.0, 2.5], [3.0, 3.0]];
var r = {
BSCC: { linhas: 1, nome: "Bueiro simples celular de concreto", secoes: q.slice() },
BDCC: { linhas: 2, nome: "Bueiro duplo celular de concreto", secoes: q.slice(2) },
BTCC: { linhas: 3, nome: "Bueiro triplo celular de concreto", secoes: q.slice(2) }
};
var s = 0.15;
var t = "celular: espessuras e quantitativos de boca dos desenhos 6.11 a 7.79 do IPR-736 não lidos (substituídos pela Emenda 4); parede adotada = mínimo da NBR 15396:2018 5.1.1 e boca sem quantitativo de projeto-tipo (pendente).";
var u = 0.015;
var v = 4.5;
var w = {
tubular: [
{ id: "bolsa", ke: 0.2, rotulo: "Muro de testa com muros de ala, tubo com bolsa", fonte: "IPR-724, Tab. 30, p. 126", hds: "groove" },
{ id: "ponta", ke: 0.5, rotulo: "Muro de testa com muros de ala, tubo com ponta", fonte: "IPR-724, Tab. 30, p. 126", hds: "square" },
{ id: "projbolsa", ke: 0.2, rotulo: "Bolsa projetando-se para fora do aterro", fonte: "IPR-724, Tab. 30, p. 126", hds: "groove-proj" },
{ id: "projponta", ke: 0.5, rotulo: "Ponta projetando-se para fora do aterro (BLOQUEADA no controle de entrada)", fonte: "IPR-724, Tab. 30, p. 126", hds: null, bloqueada: "o HDS-5 (Tabela A.1) não traz constantes de controle de entrada para tubo de concreto de PONTA projetando-se (só borda reta com muro de testa e bolsa projetando-se): usar os coeficientes da boca com muro de testa subestimaria o represamento. Escolha bolsa projetando-se ou muro de testa." }
],
celular: [
{ id: "alas30", ke: 0.4, rotulo: "Muros de ala a 30° a 75° do bueiro, geratriz reta", fonte: "IPR-724, Tab. 30, p. 126", hds: "wing30-75" },
{ id: "alas30r", ke: 0.2, rotulo: "Muros de ala a 30° a 75°, geratriz arredondada", fonte: "IPR-724, Tab. 30, p. 126", hds: "wing30-75" },
{ id: "testa", ke: 0.5, rotulo: "Muro de testa com muros de ala, final do tubo em ângulo reto", fonte: "IPR-724, Tab. 30, p. 126", hds: "wing90-15" }
]
};
var x = {
"square": { K: 0.0098, M: 2.0, c: 0.0398, Y: 0.67, rot: "circular de concreto, borda reta com muro de testa (HDS-5 Tab. A.1, carta 1, escala 1)" },
"groove": { K: 0.0018, M: 2.0, c: 0.0292, Y: 0.74, rot: "circular de concreto, ponta-bolsa com muro de testa (carta 1, escala 2)" },
"groove-proj": { K: 0.0045, M: 2.0, c: 0.0317, Y: 0.69, rot: "circular de concreto, ponta-bolsa projetando (carta 1, escala 3)" },
"wing30-75": { K: 0.026, M: 1.0, c: 0.0347, Y: 0.81, rot: "celular de concreto, alas a 30°-75° (carta 8, escala 1)" },
"wing90-15": { K: 0.061, M: 0.75, c: 0.0400, Y: 0.80, rot: "celular de concreto, alas a 90° e 15° (carta 8, escala 2)" }
};
var y = 1.811;
var z = { m: 0.50, fonte: "premissa RA, editável (não vem de norma): a água de projeto fica abaixo do greide por esta folga" };
var A = { naoAfogadaAte: 1.93, afogadaDe: 2.21, fonte: "HDS-5, A.2.1 e A.2.2 (p. A.1-A.2): forma 1 vale até Q/(A D^0,5) = 1,93 (SI) e a afogada acima de 2,21; entre os dois a transição é traçada à mão — aqui, interpolação linear entre as duas curvas." };
var B = {
cargaCG: { x: 2, fonte: "IPR-724, p. 87 [pdf 91]: a conceituação de orifício pressupõe carga hidráulica, contada do centro da seção, não maior que 2 vezes o diâmetro ou a altura" },
hwPrecisao: { x: 0.75, fonte: "IPR-724, p. 92 e 98 [pdf 96 e 102]: o HW de controle de saída fica pouco preciso abaixo de 0,75 D" },
velocidade: { v: v, fonte: "IPR-724, Tabela 25 (nota), p. 90: limite de erosão do concreto 4,5 m/s" },
kirpichL: { km2: 0.8, fonte: "IPR-715, p. 84 [pdf 88]: Kirpich foi desenvolvida originalmente para bacias menores que 0,8 km²" },
distribuicao: { km2: 1, expoente: 0.10, fonte: "IPR-715, p. 127 [pdf 131]: fator de distribuição n = A^-0,10 (A em km²) para bacias de médio porte, área superior a 1 km²" }
};
function C(F) { return String(Math.round(Number(F) * 1000) / 1000); }
function D(F, G) { var H = w[F] || []; for (var I = 0; I < H.length; I++) if (H[I].id === G) return H[I]; return null; }
var E = {
VERSAO: 1, FONTES: b, TR: c, TUBO_E: d, CLASSES_CA: e, RECOB_MIN_CA: f, NBR8890: g, TUBULAR: h, ESPACO_TUBOS: i, BERCO_M: j, BOCA: k, BOCA_N: l,
ESTIMADOS: m, E_ESTIMADO: n, ESP_LAJE_ILUSTRATIVA: o, DEB: p, CELULAR: r, CEL_PAREDE: s, CEL_AVISO_DADOS: t, N_CONCRETO: u, V_MAX_CONCRETO: v,
FOLGA_GREIDE: z, KE: w, HDS5_ENTRADA: x, KU_SI: y, HDS5_LIMITES: A, LIMITES: B, chaveDN: C, ke: D
};
a.InfBueiroDados = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
