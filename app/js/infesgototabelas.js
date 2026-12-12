/* =====================================================================
 * infesgototabelas.js — DADOS DA REDE DE ESGOTO (INF-7, NativBIM Infra). Dados puros, ES5, Node-testavel.
 *
 * CRITERIOS DE PROJETO (NBR 9649:1986 e NBR 14486:2000, na biblioteca de normas da RA como COPIA DE CONSULTA, NAO licenciada; o texto das normas NAO entra no programa, so numero e citacao):
 *   os campos CONTINUAM VAZIOS ate o projetista clicar num PRESET (ou digitar). Cada valor do preset foi conferido no texto (item citado em PRESETS) e leva a ressalva "valor conferido no texto
 *   da NBR xxxx:aaaa (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)". Todos os campos seguem editaveis.
 *   Sem preset, o criterio e ENTRADA, com campo de fonte e pendencia ("informar criterio (NBR 9649 / concessionaria)").
 * A fisica do conduto livre (js/infesgoto.js) cita a sua fonte.
 * O coeficiente de Manning n de cada material continua ENTRADA do projetista (o preset da norma preenche o campo n dos NOVOS trechos: 0,013 na NBR 9649; 0,010 na NBR 14486 para PVC).
 * A serie de diametros e so uma LISTA EDITAVEL de partida (DN usual), sem fonte de catalogo; o diametro interno fica igual ao DN ate o projetista informar o do fabricante.
 * ===================================================================== */
(function (global) {
  "use strict";
  var MATERIAIS = [
    { id: "pvc", nome: "PVC (tubo de esgoto enterrado)" }, { id: "pead", nome: "PEAD" }, { id: "concreto", nome: "Concreto" }, { id: "ceramico", nome: "Ceramico (manilha)" },
    { id: "ferro_ductil", nome: "Ferro ductil" }, { id: "prfv", nome: "PRFV" }
  ];
  var SERIE_DN = [150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000];
  var FONTE_SERIE = "SEM FONTE: lista editavel de partida (DN usual); diametro interno = DN ate o projetista informar o do catalogo do fabricante";
  function serieInicial() { return SERIE_DN.map(function (dn) { return { dn: dn, interno: dn }; }); }
  var CRITERIO_CAMPOS = [
    { id: "tauMin", rotulo: "Tensao trativa minima (Pa)" }, { id: "yDmax", rotulo: "Lamina maxima y/D" }, { id: "declMin", rotulo: "Declividade minima (m/m)" }, { id: "diamMin", rotulo: "Diametro minimo (mm)" },
    { id: "recobMin", rotulo: "Recobrimento minimo sobre a geratriz superior (m)" }
  ];
  var CRITERIO_OPCIONAIS = [
    { id: "velMax", rotulo: "Velocidade maxima (m/s)" }, { id: "kVc", rotulo: "Coeficiente da velocidade critica Vc = k raiz(g Rh)" }, { id: "yDmaxVc", rotulo: "Lamina maxima y/D quando V > Vc" }, { id: "alturaQueda", rotulo: "Degrau a partir do qual ha tubo de queda (m)" },
    { id: "recobMinVia", rotulo: "Recobrimento minimo no leito da via de trafego (m)" }, { id: "recobMinPasseio", rotulo: "Recobrimento minimo no passeio (m)" }
  ];
  var VAZAO_CAMPOS = [
    { id: "perCapita", rotulo: "Consumo per capita (L/hab.dia)" }, { id: "retorno", rotulo: "Coeficiente de retorno" }, { id: "k1", rotulo: "K1 (dia de maior consumo)" }, { id: "k2", rotulo: "K2 (hora de maior consumo)" },
    { id: "infiltracao", rotulo: "Taxa de infiltracao (L/s.km)" }, { id: "qMin", rotulo: "Vazao minima de calculo (L/s)" }
  ];
  /* ---------------------------------------------------------------- PRESETS (so preenchem quando o usuario clica) */
  function ressalva(nbr, ano) { return "valor conferido no texto da NBR " + nbr + ":" + ano + " (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)"; }
  /* NBR 14486:2000 tab. 2 (alturas minimas de degrau por DN do efluente; acima disso, TIL-TQ ou PV com tubo de queda, 6.2.7). So DN 100 a 300 constam da tabela. */
  var DEGRAU_14486 = { "100": 0.58, "150": 0.84, "200": 1.00, "250": 1.25, "300": 1.45 };
  var PRESET_9649 = {
    id: "nbr9649", rotulo: "NBR 9649:1986",
    criterio: { tauMin: 1.0, yDmax: 0.75, kVc: 6, yDmaxVc: 0.5, velMax: 5, diamMin: 100, recobMin: 0.9, recobMinVia: 0.9, recobMinPasseio: 0.65, alturaQueda: 0.5,
      fonte: "NBR 9649:1986 itens 5.1.4 (tensao trativa 1,0 Pa, n = 0,013), 5.1.6 (lamina 75 %), 5.1.5.1 (Vc = 6 raiz(g Rh); lamina 50 % se V > Vc), 5.1.5 (vf = 5 m/s), 5.1.2 (DN 100), 5.2.8 (recobrimento 0,90 m via, 0,65 m passeio), 5.2.5.1 (tubo de queda a partir de 0,50 m); " + ressalva("9649", "1986") },
    opcoes: { retorno: 0.8, k1: 1.2, k2: 1.5, k3: 0.5, qMin: 1.5 },
    nManning: 0.013,
    notas: ["5.1.4: a declividade minima sai da tensao trativa media de 1,0 Pa na vazao inicial (n = 0,013); para n diferente a norma exige justificar (5.1.4.1). O preset NAO preenche a declividade minima: a norma nao fixa um piso alem da tensao trativa; informe-o se a concessionaria exigir.",
      "5.1.1.1: 1,5 L/s e a vazao minima recomendada na falta de dados com validade estatistica.",
      "Anexo A-8: C = 0,8; K1 = 1,2; K2 = 1,5; K3 = 0,5 na falta de dados locais comprovados. O consumo per capita e a taxa de infiltracao CONTINUAM pedidos ao projetista: o valor de infiltracao deve ser justificado (faixa de 0,05 a 1,0 L/s.km no Anexo da NBR 9649:1986; a NBR 14486:2000 traz 0,01 a 1,0 L/s.km: as duas faixas divergem, adote a da norma do material e justifique).",
      "5.2.8: recobrimento menor deve ser justificado. O campo geral (recobMin) recebe 0,90 m (via de trafego, o mais exigente); marque o trecho como 'passeio' para usar 0,65 m.",
      "5.1.5: a velocidade maxima de 5 m/s e a velocidade FINAL (vf).", ressalva("9649", "1986")]
  };
  var PRESET_14486 = {
    id: "nbr14486", rotulo: "NBR 14486:2000 (PVC)",
    criterio: { tauMin: 0.6, degrauTabela: DEGRAU_14486, fonte: "NBR 14486:2000 itens 6.1.4.1 (tensao trativa media 0,6 Pa, n = 0,010) e 6.2.7 / tabela 2 (degrau minimo por DN do efluente, DN 100 a 300); sem velocidade maxima; " + ressalva("14486", "2000") },
    nManning: 0.010,
    notas: ["6.1.4.1: n = 0,010 e a tensao trativa de 0,6 Pa; para n diferente a norma exige justificar a tensao e a declividade (6.1.4.2).",
      "6.2.7 e tabela 2: o tubo de queda e obrigatorio quando o degrau passa do valor da tabela para o DN do efluente (DN 100: 0,58 m; 150: 0,84; 200: 1,00; 250: 1,25; 300: 1,45). Fora desses DN vale o campo 'degrau para tubo de queda'.",
      "Este preset so troca o que a norma de PVC muda (tensao trativa, n e degrau); combine com o preset da NBR 9649:1986 para os demais criterios. A NBR 14486 nao fixa velocidade maxima.",
      ressalva("14486", "2000")]
  };
  var PRESETS = [PRESET_9649, PRESET_14486];
  function preset(id) { for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) return PRESETS[i]; return null; }

  function ok(v) { return v != null && v !== "" && isFinite(Number(v)); }
  function pendenciasCriterio(c, o) {
    c = c || {}; o = o || {}; var out = [];
    CRITERIO_CAMPOS.forEach(function (k) { if (!ok(c[k.id])) out.push("Informar " + k.rotulo + " (NBR 9649 / concessionaria)."); });
    VAZAO_CAMPOS.forEach(function (k) { if (!ok(o[k.id])) out.push("Informar " + k.rotulo + " (NBR 9649 / concessionaria)."); });
    if (!(o.concordancia === "geratriz" || o.concordancia === "lamina" || o.concordancia === "coroa")) out.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior).");
    if (!c.fonte || !String(c.fonte).trim()) out.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
    return out;
  }
  var Tab = { VERSAO: 2, PRESETS: PRESETS, preset: preset, DEGRAU_14486: DEGRAU_14486, ressalva: ressalva, MATERIAIS: MATERIAIS, SERIE_DN: SERIE_DN, serieInicial: serieInicial, FONTE_SERIE: FONTE_SERIE, CRITERIO_CAMPOS: CRITERIO_CAMPOS, CRITERIO_OPCIONAIS: CRITERIO_OPCIONAIS, VAZAO_CAMPOS: VAZAO_CAMPOS, pendenciasCriterio: pendenciasCriterio };
  global.InfEsgotoTabelas = Tab;
  if (typeof module !== "undefined" && module.exports) module.exports = Tab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
