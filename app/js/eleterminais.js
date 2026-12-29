/* =====================================================================
 * eleterminais.js (EleTerminais) — TERMINAL TUBULAR E ANILHA DE CADA FIO (29/12/2026, ES5, dados puros)
 *
 * Pedido 255 do Rogério: "precisamos dos terminais que colocar no fio para só depois colocar no DR etc., isso tem que estar modelado e com parâmetro que vai estar
 * etiquetado de acordo com circuito". O quadro (js/elequadrofios.js) e as famílias (js/elefamilias5.js) leem daqui a mesma medida.
 *
 * DE ONDE SAI CADA MEDIDA (mm)
 *   comprimento total, tubo e código      Crimper, catálogo 2025, p. 15 (simples) e 16 (duplo), linha com as cores da DIN 46228-4
 *   Ø do tubo e da luva, 6 a 35 mm²       Enel PM-Br 770.01.1 (conector terminal tubular)
 *   Ø da luva, 1,5 a 4 e 50 mm²           ABB/T&B, terminais DIN 46228-4 · Ø do tubo de 0,5 a 4 e 50, e da luva de 0,5 a 1: Arvi 2024 (só a medida)
 *   duplo: Ø do tubo e luva oval          American Electrical, 2 × 1,5 a 2 × 16 mm²
 *   anilha                                HellermannTyton MHG, faixa de Ø do cabo e comprimento
 * ⚠ O Ø EXTERNO DA ANILHA NÃO ESTÁ NA FICHA: a parede de 0,9 mm é medida de desenho. Não vai para tabela nem para lista.
 * ⚠ Terminal tubular e anilha não têm insumo na SINAPI: a lista sai com a quantidade e o preço fica pendente, sem valor inventado.
 *   tubular(secao) → { secao, cor, material, codigo, L, tubo, d (tubo), D (luva), luva (comprimento) } · duplo(secao) → + { a, b } da luva oval
 *   anilha(dCabo) → { codigo, min, max, l, D } · corDe(algarismo) → material da anilha no código de cores
 * Teste: node tools/test-ele-quadro-fios.js
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — fichas citadas no cabeçalho */
  /* secao: [cor, código, total, tubo, Ø externo do tubo, Ø externo da luva] */
  var SIMPLES = {
    0.5: ["branco", "CT3804", 14, 8, 1.3, 2.6], 0.75: ["cinza", "CT3805", 14, 8, 1.6, 2.8], 1: ["vermelho", "CT3806", 14, 8, 1.8, 3.0], 1.5: ["preto", "CT3807", 14, 8, 2.0, 3.4],
    2.5: ["azul", "CT3808", 14, 8, 2.6, 4.2], 4: ["cinza", "CT3809", 17, 10, 3.2, 4.8], 6: ["amarelo", "CT3810", 20, 12, 3.9, 7.0], 10: ["vermelho", "CT3811", 22, 12, 4.9, 8.6],
    16: ["azul", "CT3812", 24, 12, 6.2, 9.8], 25: ["amarelo", "CT3813", 29, 16, 7.9, 12.3], 35: ["vermelho", "CT3814", 30, 16, 8.7, 13.5], 50: ["azul", "CT3815", 36, 20, 10.9, 15.0]
  };
  /* secao de cada um dos dois fios: [cor, código, total, tubo, Ø do tubo, luva menor, luva maior] */
  var DUPLO = {
    1.5: ["preto", "CT3907", 16, 8, 2.3, 3.5, 6.4], 2.5: ["azul", "CT3908", 18.5, 10, 2.9, 4, 7.5], 4: ["cinza", "CT3909", 23, 12, 3.8, 4.9, 8.6],
    6: ["amarelo", "CT3910", 26, 14, 4.9, 5.8, 9.6], 10: ["vermelho", "CT3911", 26.5, 14, 6.5, 7, 12.6], 16: ["azul", "CT3912", 31, 14, 8.5, 8.8, 16.6]
  };
  /* anilha: [código, Ø do cabo mínimo, máximo, comprimento] */
  var MHG = [["MHG1/3", 1, 3, 3.6], ["MHG2/5", 2, 5, 3.6], ["MHG3/7", 3, 7, 3.6], ["MHG4/9", 4, 9, 5], ["MHG8/16", 8, 16, 6]], PAREDE = 0.9;
  /* hid:geometria-fim */
  /* o código de cores dos algarismos, o mesmo dos resistores (ficha da MHG e da Helagrip) */
  var COR_NUM = ["preta", "marrom", "vermelha", "laranja", "amarela", "verde", "azul", "violeta", "cinza", "branca"], CLARA = { amarela: 1, branca: 1, laranja: 1, cinza: 1 };

  function tubular(secao) { var t = SIMPLES[+secao]; return t ? { secao: +secao, cor: t[0], material: "terminal " + t[0], codigo: t[1], L: t[2], tubo: t[3], d: t[4], D: t[5], luva: t[2] - t[3] } : null; }
  function duplo(secao) { var t = DUPLO[+secao]; return t ? { secao: +secao, cor: t[0], material: "terminal " + t[0], codigo: t[1], L: t[2], tubo: t[3], d: t[4], a: t[5], b: t[6], luva: t[2] - t[3] } : null; }
  /* a primeira que abraça o cabo sem ficar no fim da faixa: anilha no limite estala fora do fio */
  function anilha(d) { var i, m = null; for (i = 0; i < MHG.length && !m; i++) if (d >= MHG[i][1] && d <= MHG[i][2]) m = MHG[i]; return m ? { codigo: m[0], min: m[1], max: m[2], l: m[3], D: d + 2 * PAREDE } : null; }
  /* o material da anilha e o do que está gravado nela. cores = no código de cores; letra (A, B, C, N, T) fica sempre amarela */
  function corDe(x, cores) { var c = cores && /^\d$/.test(x) ? COR_NUM[+x] : "amarela"; return { material: "anilha " + c, letra: CLARA[c] ? "borracha preta" : "isolação branca" }; }

  var EleTerminais = { VERSAO: 1, SIMPLES: SIMPLES, DUPLO: DUPLO, MHG: MHG, COR_NUM: COR_NUM, tubular: tubular, duplo: duplo, anilha: anilha, corDe: corDe };
  global.EleTerminais = EleTerminais;
  if (typeof module !== "undefined" && module.exports) module.exports = EleTerminais;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
