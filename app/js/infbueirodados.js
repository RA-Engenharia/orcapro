/* =====================================================================
 * infbueirodados.js — DADOS COM FONTE DOS BUEIROS (INF-13, NativBIM Infra). Dados puros, ES5, sem DOM, Node-testável.
 *
 * FONTES (todas baixadas do site oficial; documento, página IMPRESSA do manual e, entre colchetes, a página do PDF):
 *   IPR-715  DNIT, Manual de Hidrologia Básica para Estruturas de Drenagem, 2ª ed., 2005 (gov.br/dnit .../vigentes/715_manual_de_hidrologia_basica.pdf).
 *   IPR-724  DNIT, Manual de Drenagem de Rodovias, 2006 (gov.br/dnit .../vigentes/724_manual_drenagem_rodovias.pdf).
 *   IPR-736  DNIT, Álbum de Projetos-Tipo de Dispositivos de Drenagem, 5ª ed., 2018, versão consolidada com a Emenda 4 (2025) (gov.br/dnit .../ipr_736_atualizado-com-a-emenda-4_2025.pdf).
 *   HDS-5    FHWA, Hydraulic Design of Highway Culverts, 3ª ed., 2012, FHWA-HIF-12-026 (fhwa.dot.gov/engineering/hydraulics/pubs/12026/hif12026.pdf) — as equações de controle de entrada que o próprio
 *            IPR-724 só traz em nomogramas (IPR-724, p. 93-99, "Circular nº 5 do Bureau of Public Roads").
 *   NBR 8890:2020 (com Emenda 1): só os NÚMEROS da Tabela A.5 (cópia de consulta, NÃO licenciada à RA: exemplarLicenciado:false; o PDF não entra no programa nem nomes de terceiros).
 *
 * ⚠ O QUE NÃO FOI OBTIDO (vira pendência no memorial, nunca valor de memória):
 *   · A EMENDA 3 (28/11/2024) substituiu os desenhos 6.1 a 6.10 do IPR-736 (berços, tubos, seções típicas, bocas BNAR 01-12 e BNAA 01-12, caixa coletora de talvegue) e a EMENDA 4 (2025) os desenhos 6.11 a 7.79
 *     (celulares). O site do DNIT só serve o consolidado, que MANTÉM os desenhos antigos com a tarja "SUBSTITUÍDA PELA EMENDA" e NÃO traz os novos. Os números de boca, berço e tubo abaixo são, portanto, os da EDIÇÃO 2018
 *     (substituída): servem para modelar e quantificar, mas precisam ser conferidos com a Emenda 3 antes de assinar. O relatório de ocorrências da Emenda 3 diz que o espaçamento entre tubos passa a 30 cm (aqui 20 cm,
 *     que é o que fecha com as larguras das bocas da edição 2018) e que o tubo de Ø 40 cm foi suprimido (aqui também não há).
 *   · Celulares (BSCC/BDCC/BTCC): as seções vêm da Tabela 2 do IPR-724; os desenhos de boca e as armaduras do álbum não foram lidos: o quantitativo de concreto da boca celular sai PENDENTE.
 *   · Tempo de recorrência POR TIPO DE VIA: as fontes não o dão por tipo de via, e sim por tipo de OBRA (bueiro 10 a 20 anos; ver TR). O programa não assume Tr: o usuário informa.
 *   · Limite de área do Método Racional: o IPR-715 NÃO fixa um (p. 125: "nada indica que não seja aplicável a bacias maiores"; só manda aplicar o fator de distribuição a partir de 1 km²).
 *   · Classe do tubo × altura de aterro pela NBR 8890: a norma dá a resistência de cada classe (Tabela A.5), não a classe em função do recobrimento (isso é do cálculo de cargas, ABTC "Tubo Classe").
 * ===================================================================== */
(function (global) {
  "use strict";

  var FONTES = {
    ipr715: { id: "ipr715", doc: "DNIT IPR-715, Manual de Hidrologia Básica para Estruturas de Drenagem, 2ª ed., 2005", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/715_manual_de_hidrologia_basica.pdf" },
    ipr724: { id: "ipr724", doc: "DNIT IPR-724, Manual de Drenagem de Rodovias, 2006", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/724_manual_drenagem_rodovias.pdf" },
    ipr736: { id: "ipr736", doc: "DNIT IPR-736, Álbum de Projetos-Tipo de Dispositivos de Drenagem, 5ª ed., 2018 (consolidado com a Emenda 4, 2025)", url: "https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/ipr_736_atualizado-com-a-emenda-4_2025.pdf" },
    hds5: { id: "hds5", doc: "FHWA HDS-5, Hydraulic Design of Highway Culverts, 3ª ed., 2012 (FHWA-HIF-12-026)", url: "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/12026/hif12026.pdf" },
    nbr8890: { id: "nbr8890", doc: "ABNT NBR 8890:2020 (com Emenda 1), Tabela A.5", exemplarLicenciado: false, obs: "cópia de consulta, não licenciada à RA: só os números; a RA precisa do exemplar próprio" }
  };

  /* ------------------------------------------------------------------ TEMPO DE RECORRÊNCIA (por tipo de OBRA, não de via) */
  var TR = {
    presets: [
      { id: "projeto", Tr: 10, rotulo: "10 anos (vazão de projeto do bueiro)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — dimensionar para Tr = 10 anos" },
      { id: "verificacao", Tr: 25, rotulo: "25 anos (verificação do nível d'água a montante)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — verificar o nível a montante para a enchente de 20 ou 25 anos" },
      { id: "verificacao20", Tr: 20, rotulo: "20 anos (verificação)", fonte: "IPR-715, p. 20 [pdf 24]: IS-203 — enchente de 20 ou 25 anos" }
    ],
    faixa: { min: 10, max: 20, fonte: "IPR-715, p. 19 [pdf 23]: os períodos de recorrência normalmente adotados no caso de bueiros são de 10 a 20 anos (pontes, 50 a 100 anos)" },
    porVia: "As fontes lidas (IPR-715 e IPR-724) dão o Tr por tipo de OBRA (bueiro, ponte), não por tipo de via: o programa não escolhe Tr por via — o projetista informa, com a fonte."
  };

  /* ------------------------------------------------------------------ TUBULAR DE CONCRETO */
  /* espessura da parede do tubo CA (cm): IPR-736, desenho 6.2 "Tubos de concreto armado" (2018) [pdf 78]: Di 60→8, 80→10, 100→12, 120→13, 150→14 */
  var TUBO_E = { "0.6": 0.08, "0.8": 0.10, "1": 0.12, "1.2": 0.13, "1.5": 0.14 };
  /* classes CA-1..CA-4 do desenho 6.2 (2018, substituído): altura de aterro sobre o tubo, m [pdf 78] */
  var CLASSES_CA = [{ id: "CA-1", min: 1.0, max: 3.5 }, { id: "CA-2", min: 1.0, max: 5.0 }, { id: "CA-3", min: 1.0, max: 7.0 }, { id: "CA-4", min: 1.0, max: 8.5 }];
  var RECOB_MIN_CA = 1.0;
  /* NBR 8890:2020, Tabela A.5 (água pluvial): força diametral Qd (kN/m por m de diâmetro interno) isenta de fissura e de ruptura, por classe; F = Qd x DN(m) (conferido: DN 600 → 24 / 36 / 54 / 72 kN/m) */
  var NBR8890 = { classes: [{ id: "PA1", fissura: 40, ruptura: 60 }, { id: "PA2", fissura: 60, ruptura: 90 }, { id: "PA3", fissura: 90, ruptura: 135 }, { id: "PA4", fissura: 120, ruptura: 180 }], fonte: "NBR 8890:2020 (com Emenda 1), Tabela A.5", exemplarLicenciado: false };
  /* tipos: nº de linhas e diâmetros (m) com projeto-tipo de boca; BSTC 60-150 (IPR-724, Tabela 1, p. 51 [pdf 55] e IPR-736 pdf 44/46), BDTC e BTTC 100-150 (as mesmas e IPR-736 d. 6.7/6.9) */
  var TUBULAR = {
    BSTC: { linhas: 1, nome: "Bueiro simples tubular de concreto", dn: [0.6, 0.8, 1.0, 1.2, 1.5] },
    BDTC: { linhas: 2, nome: "Bueiro duplo tubular de concreto", dn: [1.0, 1.2, 1.5] },
    BTTC: { linhas: 3, nome: "Bueiro triplo tubular de concreto", dn: [1.0, 1.2, 1.5] }
  };
  var ESPACO_TUBOS = 0.20;   /* m entre tubos (edição 2018: largura L da boca dupla = L simples + (De + 0,20); fecha com 489, 557 e 720 cm do d. 6.7). Emenda 3: 0,30 m */
  /* berço por metro de bueiro [concreto m3, forma m2] — IPR-736 d. 6.1 (2018) [pdf 77]: simples, duplo e triplo */
  var BERCO_M = {
    BSTC: { "0.6": [0.225, 0.60], "0.8": [0.308, 0.70], "1": [0.402, 0.80], "1.2": [0.499, 0.90], "1.5": [0.644, 1.00] },
    BDTC: { "1": [0.824, 0.80], "1.2": [1.044, 0.90], "1.5": [1.338, 1.00] },
    BTTC: { "1": [1.246, 0.80], "1.2": [1.588, 0.90], "1.5": [2.033, 1.00] }
  };
  /* BOCA NORMAL COM ALAS ABERTAS a 30° (esconsidade 0°) — IPR-736 d. 6.5 (simples, 2018) [pdf 81], dimensões em m. e = altura da ala na ponta (null = ilegível sob a tarja → estimado, ver ESTIMADOS);
     a = largura da testa; b = espessura da testa; c = comprimento da ala em planta; h = altura da testa; L = largura total da boca; forma (m2) e concreto (m3) por boca. */
  var BOCA = {
    "0.6": { a: 1.06, b: 0.20, c: 1.25, e: 0.15, h: 0.98, L: 2.42, forma: 7.45, conc: 1.153 },
    "0.8": { a: 1.38, b: 0.25, c: 1.45, e: null, h: 1.20, L: 2.93, forma: 11.17, conc: 2.140 },
    "1": { a: 1.70, b: 0.30, c: 1.65, e: 0.25, h: 1.42, L: 3.45, forma: 15.68, conc: 3.567 },
    "1.2": { a: 2.00, b: 0.40, c: 1.80, e: 0.30, h: 1.63, L: 3.91, forma: 20.65, conc: 5.506 },
    "1.5": { a: 2.42, b: 0.50, c: 2.60, e: 0.35, h: 1.94, L: 5.22, forma: 32.54, conc: 10.810 }
  };
  /* BOCA duplo/triplo (d. 6.7 e 6.9, 2018) [pdf 83, 85]: concreto (m3) e forma (m2) por boca, esc 0° */
  var BOCA_N = {
    BDTC: { "1": { forma: 21.08, conc: 5.106 }, "1.2": { forma: 27.75, conc: 7.889 }, "1.5": { forma: 42.14, conc: 15.138 } },
    BTTC: { "1": { forma: 26.48, conc: 6.645 }, "1.2": { forma: 34.84, conc: 10.272 }, "1.5": { forma: 52.07, conc: 19.516 } }
  };
  var ESTIMADOS = { "0.8": "altura da ala na ponta (e) do Ø 80 cm ilegível sob a tarja da Emenda 3: usado 0,20 m (meio entre Ø 60 e Ø 100), a conferir" };
  var E_ESTIMADO = { "0.8": 0.20 };
  var ESP_LAJE_ILUSTRATIVA = 0.20;   /* espessura da calçada (p) não lida com segurança: só no desenho; o quantitativo vem da tabela do álbum */
  /* dissipador de energia DEB das saídas de bueiros tubulares — IPR-736 pdf 46: DEB 03 BSTC 60 · 04 BSTC 80 · 05 BSTC 100 · 06 BSTC 120 · 07 BSTC 150 · 08 BDTC 100 · 09 BDTC 120 · 10 BDTC 150 · 11 BTTC 100 · 12 BTTC 120 · 13 BTTC 150 */
  var DEB = { BSTC: { "0.6": "DEB 03", "0.8": "DEB 04", "1": "DEB 05", "1.2": "DEB 06", "1.5": "DEB 07" }, BDTC: { "1": "DEB 08", "1.2": "DEB 09", "1.5": "DEB 10" }, BTTC: { "1": "DEB 11", "1.2": "DEB 12", "1.5": "DEB 13" } };

  /* ------------------------------------------------------------------ CELULAR DE CONCRETO — seções (B x H, m) da Tabela 2 do IPR-724, p. 52 [pdf 56] */
  var CEL_SECOES = [[1.0, 1.0], [1.5, 1.5], [2.0, 1.5], [2.0, 2.0], [2.0, 2.5], [2.0, 3.0], [2.5, 2.5], [3.0, 1.5], [3.0, 2.0], [3.0, 2.5], [3.0, 3.0]];
  var CELULAR = {
    BSCC: { linhas: 1, nome: "Bueiro simples celular de concreto", secoes: CEL_SECOES.slice() },
    BDCC: { linhas: 2, nome: "Bueiro duplo celular de concreto", secoes: CEL_SECOES.slice(2) },
    BTCC: { linhas: 3, nome: "Bueiro triplo celular de concreto", secoes: CEL_SECOES.slice(2) }
  };
  var CEL_PAREDE = 0.15;   /* NBR 15396:2018, 5.1.1 (parede mínima da aduela; mesmo valor de js/infcenasolidos.js) — o álbum (desenhos 6.11+) tem as espessuras do projeto-tipo, não lidas */
  var CEL_AVISO_DADOS = "celular: espessuras e quantitativos de boca dos desenhos 6.11 a 7.79 do IPR-736 não lidos (substituídos pela Emenda 4); parede adotada = mínimo da NBR 15396:2018 5.1.1 e boca sem quantitativo de projeto-tipo (pendente).";

  /* ------------------------------------------------------------------ COEFICIENTES */
  /* Manning do concreto: IPR-724, Tabela 26, p. 110 [pdf 114] */
  var N_CONCRETO = 0.015;
  /* limite de erosão do concreto: IPR-724, Tabela 25 (nota), p. 90 [pdf 94] */
  var V_MAX_CONCRETO = 4.5;
  /* Ke de entrada — IPR-724, Tabela 30, p. 126 [pdf 130]. ⚠ "Muros de ala paralelos" (0,2 impresso) NÃO entra: o HDS-5 (tabela de Ke, p. C.6 [pdf 216]) dá 0,7 para essa geometria — divergência a esclarecer; as bocas do álbum são de alas abertas a 30°. */
  var KE = {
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
  /* constantes do controle de ENTRADA — HDS-5, Tabela A.1 [pdf 197]: HW/D = Hc/D + K (Ku Q/(A D^0,5))^M - 0,5 S (não afogada, forma 1) ; HW/D = c (Ku Q/(A D^0,5))^2 + Y - 0,5 S (afogada); Ku = 1,811 (SI) */
  var HDS5_ENTRADA = {
    "square": { K: 0.0098, M: 2.0, c: 0.0398, Y: 0.67, rot: "circular de concreto, borda reta com muro de testa (HDS-5 Tab. A.1, carta 1, escala 1)" },
    "groove": { K: 0.0018, M: 2.0, c: 0.0292, Y: 0.74, rot: "circular de concreto, ponta-bolsa com muro de testa (carta 1, escala 2)" },
    "groove-proj": { K: 0.0045, M: 2.0, c: 0.0317, Y: 0.69, rot: "circular de concreto, ponta-bolsa projetando (carta 1, escala 3)" },
    "wing30-75": { K: 0.026, M: 1.0, c: 0.0347, Y: 0.81, rot: "celular de concreto, alas a 30°-75° (carta 8, escala 1)" },
    "wing90-15": { K: 0.061, M: 0.75, c: 0.0400, Y: 0.80, rot: "celular de concreto, alas a 90° e 15° (carta 8, escala 2)" }
  };
  var KU_SI = 1.811;
  /* ⚠ folga entre a cota d'água de montante e o greide da via: PREMISSA RA editável, SEM valor normativo nas fontes lidas (o IPR-724 só fala em altura admissível de represamento HW, p. 97) */
  var FOLGA_GREIDE = { m: 0.50, fonte: "premissa RA, editável (não vem de norma): a água de projeto fica abaixo do greide por esta folga" };
  var HDS5_LIMITES = { naoAfogadaAte: 1.93, afogadaDe: 2.21, fonte: "HDS-5, A.2.1 e A.2.2 (p. A.1-A.2): forma 1 vale até Q/(A D^0,5) = 1,93 (SI) e a afogada acima de 2,21; entre os dois a transição é traçada à mão — aqui, interpolação linear entre as duas curvas." };

  /* ------------------------------------------------------------------ limites de verificação */
  var LIMITES = {
    cargaCG: { x: 2, fonte: "IPR-724, p. 87 [pdf 91]: a conceituação de orifício pressupõe carga hidráulica, contada do centro da seção, não maior que 2 vezes o diâmetro ou a altura" },
    hwPrecisao: { x: 0.75, fonte: "IPR-724, p. 92 e 98 [pdf 96 e 102]: o HW de controle de saída fica pouco preciso abaixo de 0,75 D" },
    velocidade: { v: V_MAX_CONCRETO, fonte: "IPR-724, Tabela 25 (nota), p. 90: limite de erosão do concreto 4,5 m/s" },
    kirpichL: { km2: 0.8, fonte: "IPR-715, p. 84 [pdf 88]: Kirpich foi desenvolvida originalmente para bacias menores que 0,8 km²" },
    distribuicao: { km2: 1, expoente: 0.10, fonte: "IPR-715, p. 127 [pdf 131]: fator de distribuição n = A^-0,10 (A em km²) para bacias de médio porte, área superior a 1 km²" }
  };

  function chaveDN(dn) { return String(Math.round(Number(dn) * 1000) / 1000); }
  function ke(forma, id) { var l = KE[forma] || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }

  var Dados = {
    VERSAO: 1, FONTES: FONTES, TR: TR, TUBO_E: TUBO_E, CLASSES_CA: CLASSES_CA, RECOB_MIN_CA: RECOB_MIN_CA, NBR8890: NBR8890, TUBULAR: TUBULAR, ESPACO_TUBOS: ESPACO_TUBOS, BERCO_M: BERCO_M, BOCA: BOCA, BOCA_N: BOCA_N,
    ESTIMADOS: ESTIMADOS, E_ESTIMADO: E_ESTIMADO, ESP_LAJE_ILUSTRATIVA: ESP_LAJE_ILUSTRATIVA, DEB: DEB, CELULAR: CELULAR, CEL_PAREDE: CEL_PAREDE, CEL_AVISO_DADOS: CEL_AVISO_DADOS, N_CONCRETO: N_CONCRETO, V_MAX_CONCRETO: V_MAX_CONCRETO,
    FOLGA_GREIDE: FOLGA_GREIDE, KE: KE, HDS5_ENTRADA: HDS5_ENTRADA, KU_SI: KU_SI, HDS5_LIMITES: HDS5_LIMITES, LIMITES: LIMITES, chaveDN: chaveDN, ke: ke
  };
  global.InfBueiroDados = Dados;
  if (typeof module !== "undefined" && module.exports) module.exports = Dados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
