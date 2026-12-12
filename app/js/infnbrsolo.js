/* =====================================================================
 * infnbrsolo.js — ESPECIFICACAO DE ATERRO E AVISOS DE ESCAVACAO COM CITACAO DAS NBR (NativBIM Infra). Dados puros, ES5, sem DOM, Node-testavel.
 * FONTES (cópias de CONSULTA, NAO licenciadas à RA, na biblioteca de normas; so numero e citacao, o texto da norma NAO entra no programa):
 *   NBR 5681:2015 (controle tecnologico de aterros): 3.1 (obrigatorio: suporte de fundacoes/pavimentos/contencao, altura > 1,0 m, volume > 1 000 m3), 3.2 (projeto geotecnico previo),
 *     4.1 a) e b) (9 ensaios de compactacao por 1 000 m3 do mesmo material; 9 de massa especifica aparente seca in situ por 500 m3; minimo de 2 in situ por dia),
 *     4.2 c) d) e) (camada compactada <= 0,30 m; umidade otima +-3 %; grau de compactacao >= 95 %, ou mais elevado se a especificacao da obra pedir).
 *   NBR 7182 (ensaio de compactacao; energias normal, intermediaria e modificada): a copia de consulta e a de 2016; a edicao vigente e a de 02/2025.
 *   NBR 8044:2018 (projeto geotecnico), citada em 3.2 da NBR 5681 apenas como o projeto geotecnico exigido.
 *   NBR 9061:1985 7.3.4 (escavacao com profundidade superior a 5,00 m: patamares, bermas ou plataformas, obrigatorios).
 * O numero de ensaios e o MINIMO (9 por faixa inteira de volume): a norma acrescenta um ensaio para volumes maiores que 9 000 m3 (compactacao) e 4 500 m3 (in situ) em 4.1; o projetista confere o acrescimo.
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function ressalva(nbr, ano) { return "valor conferido no texto da NBR " + nbr + ":" + ano + " (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar)"; }
  var NOTA_7182 = "NBR 7182: o exemplar de consulta é de 2016; a edição vigente é a de 02/2025 (as energias de compactação normal, intermediária e modificada são definidas nessa norma; a energia a usar é definição do projeto).";
  var LIM = { alturaObrigatoria: 1.0, volumeObrigatorio: 1000, camadaMax: 0.30, umidadeTol: 3, grauMin: 95, porCompactacaoM3: 1000, porInSituM3: 500, ensaiosPorFaixa: 9, minInSituPorDia: 2, escavacaoBerma: 5.0 };

  /* v (m3) e h (m): volume do aterro e altura maxima do aterro sobre o terreno. Devolve a especificacao e o numero minimo de ensaios; so existe se v > 0 */
  function especAterro(v, h) {
    v = Number(v); h = Number(h);
    if (!fin(v) || !(v > 0)) return null;
    var motivos = [];
    if (fin(h) && h > LIM.alturaObrigatoria + 1e-9) motivos.push("altura do aterro " + h.toFixed(2).replace(".", ",") + " m acima de 1,0 m (3.1 b)");
    if (v > LIM.volumeObrigatorio + 1e-9) motivos.push("volume " + v.toFixed(0).replace(".", ",") + " m³ acima de 1 000 m³ (3.1 c)");
    var obrig = motivos.length > 0;
    var nComp = LIM.ensaiosPorFaixa * Math.ceil(v / LIM.porCompactacaoM3 - 1e-9), nIn = LIM.ensaiosPorFaixa * Math.ceil(v / LIM.porInSituM3 - 1e-9);
    return {
      requisitos: ["grau de compactação mínimo de 95 % (NBR 5681:2015 4.2 e), ou o mais elevado que a especificação da obra pedir",
        "umidade de compactação na umidade ótima do ensaio, com variação de no máximo 3 % para mais ou para menos (4.2 d)",
        "camada compactada com no máximo 0,30 m de espessura (4.2 c)"],
      ensaios: { compactacao: nComp, insitu: nIn, minInSituPorDia: LIM.minInSituPorDia,
        texto: "mínimo de " + nComp + " ensaios de compactação (9 por 1 000 m³ do mesmo material, NBR 5681:2015 4.1 a) e " + nIn + " de massa específica aparente seca in situ (9 por 500 m³ compactados, 4.1 b), com ao menos 2 ensaios in situ por dia de execução; acima de 9 000 m³ (compactação) e 4 500 m³ (in situ) a norma acrescenta um ensaio: conferir." },
      controleObrigatorio: obrig, motivos: motivos,
      aviso: obrig ? "controle tecnológico obrigatório (NBR 5681 3.1) e projeto geotécnico (3.2/NBR 8044): " + motivos.join("; ") + "." : null,
      avisoSuporte: "Se o aterro tem responsabilidade de suporte de fundações, pavimentos ou estruturas de contenção, o controle tecnológico é obrigatório mesmo abaixo de 1,0 m e 1 000 m³ (NBR 5681:2015 3.1 a).",
      notaProctor: NOTA_7182, ressalva: ressalva("5681", "2015") };
  }
  /* escavacao (corte) com profundidade superior a 5,00 m exige patamares (NBR 9061:1985 7.3.4). profundidade em m; temPatamar: ha banqueta/berma no projeto */
  function avisoCorte(prof, temPatamar) {
    prof = Number(prof);
    if (!fin(prof) || !(prof > LIM.escavacaoBerma + 1e-9) || temPatamar) return null;
    return "corte com " + prof.toFixed(2).replace(".", ",") + " m de profundidade, acima de 5,00 m, sem banqueta/berma: a NBR 9061:1985 (7.3.4) torna obrigatório o uso de patamares (bermas ou plataformas) em escavações com mais de 5,00 m (" + ressalva("9061", "1985") + ").";
  }
  function paragrafoHtml(e, esc) {
    if (!e) return "";
    esc = esc || function (s) { return String(s); };
    return "<ul><li>" + e.requisitos.map(esc).join("</li><li>") + "</li><li>" + esc(e.ensaios.texto) + "</li><li>" + esc(e.notaProctor) + "</li></ul>" +
      (e.aviso ? "<div class='cx'>" + esc(e.aviso) + "</div>" : "") + "<p class='nota'>" + esc(e.avisoSuporte) + " " + esc(e.ressalva) + ".</p>";
  }
  var Nbr = { VERSAO: 1, LIM: LIM, ressalva: ressalva, NOTA_7182: NOTA_7182, especAterro: especAterro, avisoCorte: avisoCorte, paragrafoHtml: paragrafoHtml };
  global.InfNbrSolo = Nbr;
  if (typeof module !== "undefined" && module.exports) module.exports = Nbr;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
