/* =====================================================================
 * infredetabelas.js — DADOS DA REDE DE AGUA COM FONTE (INF-8, NativBIM Infra). Dados puros, ES5, Node-testavel.
 *
 * O QUE TEM FONTE LIDA:
 *   MATERIAIS (rugosidade de tubo NOVO): EPANET 2.2 Users Manual (Rossman et al., EPA/600/R-20/133, 2020), tabela 3.2 "Coeficientes de rugosidade de la tuberia nueva", p. 20 da
 *   traducao oficial em espanhol (cap. 3 "El modelo de la red"). Faixas de C (Hazen-Williams) e de rugosidade de Darcy-Weisbach em 10^-3 pe, aqui convertida para mm (x 0,3048).
 *   O proprio manual avisa: a rugosidade muda muito com a idade do tubo — a FAIXA e de tubo novo; quem escolhe o valor de projeto e o projetista.
 *   Os rotulos em portugues sao tradução dos nomes do manual (Hierro fundido = ferro fundido; Plastico = plastico; Acero = aco; Gres = gres); o manual NAO lista ferro ductil nem PVC/PEAD
 *   por nome: quem usa esses materiais escolhe a faixa que o proprio projeto justificar (catalogo do fabricante ou criterio da concessionaria).
 * CRITERIOS DE PROJETO (NBR 12218:2017, texto de consulta NAO licenciado a RA, na biblioteca de normas; so numero e citacao, o texto nao entra no programa): ver PRESET_NBR_12218 abaixo.
 *   Os campos CONTINUAM VAZIOS ate o projetista clicar no preset (ou digitar): o programa nao assume criterio.
 *   Sem preset, cada criterio e ENTRADA, com campo de fonte e pendencia ("informar criterio (NBR 12218 / concessionaria)").
 *   serie de diametros: a serie nominal (DN) abaixo e so uma LISTA EDITAVEL de partida, SEM fonte de catalogo lida; o diametro interno fica igual ao DN ate o projetista informar o do fabricante.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FT_MM = 304.8;   /* 1 pe = 304,8 mm; a tabela esta em 10^-3 pe */
  var FONTE_RUG = "EPANET 2.2 Users Manual (EPA/600/R-20/133), tab. 3.2, p. 20 (traducao oficial da EPA em espanhol); rugosidade de tubo NOVO";
  function dw(milesimosPe) { return Math.round(milesimosPe * 1e-3 * FT_MM * 1e6) / 1e6; }
  var MATERIAIS = [
    { id: "ferro_fundido", nome: "Ferro fundido", hwMin: 130, hwMax: 140, dwMin: dw(0.85), dwMax: dw(0.85), fonte: FONTE_RUG },
    { id: "concreto", nome: "Concreto ou revestimento de concreto", hwMin: 120, hwMax: 140, dwMin: dw(1.0), dwMax: dw(10), fonte: FONTE_RUG },
    { id: "ferro_galvanizado", nome: "Ferro galvanizado", hwMin: 120, hwMax: 120, dwMin: dw(0.5), dwMax: dw(0.5), fonte: FONTE_RUG },
    { id: "plastico", nome: "Plastico (classe 'Plastico' do manual)", hwMin: 140, hwMax: 150, dwMin: dw(0.005), dwMax: dw(0.005), fonte: FONTE_RUG },
    { id: "aco", nome: "Aco", hwMin: 140, hwMax: 150, dwMin: dw(0.15), dwMax: dw(0.15), fonte: FONTE_RUG },
    { id: "gres", nome: "Tubo de gres", hwMin: 110, hwMax: 110, dwMin: null, dwMax: null, fonte: FONTE_RUG }
  ];
  function material(id) { for (var i = 0; i < MATERIAIS.length; i++) if (MATERIAIS[i].id === id) return MATERIAIS[i]; return null; }
  /* valor de partida = limite INFERIOR da faixa (o mais desfavoravel para a perda de carga); sempre editavel */
  function rugosidadeSugerida(id, formula) {
    var m = material(id); if (!m) return null;
    var hw = formula !== "DW";
    var v = hw ? m.hwMin : m.dwMin;
    if (v == null) return { valor: null, motivo: "O manual nao traz rugosidade de Darcy-Weisbach para este material." };
    return { valor: v, faixa: hw ? [m.hwMin, m.hwMax] : [m.dwMin, m.dwMax], unidade: hw ? "C (adimensional)" : "mm", fonte: m.fonte, nota: "Limite inferior da faixa de tubo novo; a rugosidade piora com a idade." };
  }
  /* serie de diametros: SEM fonte de catalogo (ver cabecalho) */
  var SERIE_DN = [50, 75, 100, 150, 200, 250, 300, 350, 400, 500, 600];
  function serieInicial() { return SERIE_DN.map(function (dn) { return { dn: dn, interno: dn }; }); }
  var FONTE_SERIE = "SEM FONTE: lista editavel de partida (DN usual); diametro interno = DN ate o projetista informar o do catalogo do fabricante";

  /* criterios de projeto: sempre ENTRADA */
  var CRITERIO_CAMPOS = [
    { id: "pMin", rotulo: "Pressao dinamica minima (mca)" }, { id: "pMax", rotulo: "Pressao estatica maxima (mca) = nivel maximo do reservatorio menos a cota do no, sem demanda" },
    { id: "velMin", rotulo: "Velocidade minima (m/s)" }, { id: "diamMin", rotulo: "Diametro minimo (mm)" }, { id: "jMax", rotulo: "Perda de carga unitaria maxima (m/km), verificada em cada trecho" }
  ];
  /* opcionais: a NBR 12218 5.6.4 limita a velocidade MAXIMA pela perda de carga (jMax), nao por um numero de velocidade; velMax continua disponivel quando o projetista ou a concessionaria o exigir */
  var CRITERIO_OPCIONAIS = [
    { id: "velMax", rotulo: "Velocidade maxima (m/s), opcional (a norma limita pela perda de carga unitaria)" },
    { id: "k3", rotulo: "K3 (hora de menor consumo): se informado, verifica tambem a pressao maxima NOTURNA (NBR 12218 5.2.6)" }
  ];
  var RESSALVA_12218 = "valor conferido no texto da NBR 12218:2017 (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)";
  /* PRESET: so preenche quando o usuario clica; tudo continua editavel. 400 kPa = 40,8 mca (g = 9,80665, rho = 1000: 400000 / 9806,65 = 40,789 -> 40,8); 100 kPa = 10,2 mca (10,197) */
  var PRESET_NBR_12218 = {
    id: "nbr12218", rotulo: "NBR 12218:2017",
    criterio: { pMax: 40.8, pMin: 10.2, diamMin: 50, velMin: 0.4, jMax: 10, k3: 0.5, fonte: "NBR 12218:2017 itens 5.3.1 (pressao estatica maxima 400 kPa, dinamica minima 100 kPa), 5.6.2 (DN minimo 50 mm), 5.6.4 (perda de carga ate 10 m/km; velocidade minima 0,40 m/s), 5.2.6 e 5.2.7 (K3 = 0,5 na pressao maxima noturna); " + RESSALVA_12218 },
    coeficientes: { k1: 1.2, k2: 1.5, k3: 0.5 },
    notas: ["5.3.1: a pressao estatica maxima pode chegar a 500 kPa em regioes de topografia acidentada (50,9 mca); valores acima do maximo e abaixo do minimo podem ser aceitos se justificados (5.3.1.1).",
      "5.2.7: K1, K2 e K3 devem vir dos dados da localidade; na falta de historico, 1,2; 1,5 e 0,5 respectivamente.",
      "5.6.2: o DN minimo de 50 mm vale para condutos secundarios; excecao so com justificativa tecnica.",
      "5.6.4: velocidade minima abaixo de 0,40 m/s deve ser evitada; excecao so com justificativa tecnica.", RESSALVA_12218]
  };
  var PRESETS = [PRESET_NBR_12218];
  function preset(id) { for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) return PRESETS[i]; return null; }
  function pendenciasCriterio(c) {
    c = c || {}; var out = [];
    CRITERIO_CAMPOS.forEach(function (k) { var v = c[k.id]; if (v == null || v === "" || !isFinite(Number(v))) out.push("Informar " + k.rotulo + " (NBR 12218 / concessionaria)."); });
    if (!c.fonte || !String(c.fonte).trim()) out.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
    return out;
  }
  /* demanda de no a partir de populacao: Q = P q K1 K2 / 86400 (definicao do volume diario com os coeficientes de pico; tudo ENTRADA) */
  function demandaPopulacao(pop, qpc, k1, k2) {
    var P = Number(pop), q = Number(qpc), a = Number(k1), b = Number(k2);
    if (!(P >= 0) || !(q > 0) || !(a >= 1) || !(b >= 1)) return null;
    return P * q * a * b / 86400;   /* L/s */
  }
  function demandaArea(areaHa, qHa) { var A = Number(areaHa), q = Number(qHa); if (!(A >= 0) || !(q >= 0)) return null; return A * q; }   /* L/s: taxa de contribuicao em L/s por hectare, ENTRADA */

  var Tab = { VERSAO: 1, MATERIAIS: MATERIAIS, material: material, rugosidadeSugerida: rugosidadeSugerida, SERIE_DN: SERIE_DN, serieInicial: serieInicial, FONTE_SERIE: FONTE_SERIE,
    CRITERIO_CAMPOS: CRITERIO_CAMPOS, CRITERIO_OPCIONAIS: CRITERIO_OPCIONAIS, PRESETS: PRESETS, preset: preset, RESSALVA_12218: RESSALVA_12218, pendenciasCriterio: pendenciasCriterio, demandaPopulacao: demandaPopulacao, demandaArea: demandaArea, FONTE_RUG: FONTE_RUG };
  global.InfRedeTabelas = Tab;
  if (typeof module !== "undefined" && module.exports) module.exports = Tab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
