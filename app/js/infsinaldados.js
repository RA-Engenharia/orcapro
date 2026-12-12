/* =====================================================================
 * infsinaldados.js — DADOS COM FONTE DA SINALIZAÇÃO VIÁRIA (INF-12, NativBIM Infra). Motor PURO (ES5, Node-testável). Cada número leva a fonte: documento, página IMPRESSA e [página do PDF].
 * ⚠ Só entra aqui o que foi LIDO no PDF oficial. Medida que o manual não dá (área do estêncil das letras do "PARE") fica de fora: o programa pede a medida do fornecedor.
 * FONTES (cópias do Manual Brasileiro de Sinalização de Trânsito, CONTRAN, na biblioteca de normas: pasta "16 Drenagem e Infraestrutura/CONTRAN-SENATRAN"; o Regulamento
 *   de Sinalização Viária que aprova os 9 volumes é a Resolução CONTRAN nº 973/2022, art. 2º, e as cópias dos volumes são as da edição de 2022):
 *   · MBST Vol. I  — Sinalização Vertical de Regulamentação   (V1)   · MBST Vol. II — Sinalização Vertical de Advertência (V2)
 *   · MBST Vol. IV — Sinalização Horizontal                    (V4)   · MBST Vol. VI — Dispositivos Auxiliares (V6): tacha, ondulação transversal, faixa elevada
 * Teste: node tools/test-infsinaldados.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var FONTE = {
    resolucao: "Resolução CONTRAN nº 973, de 18/07/2022 (Regulamento de Sinalização Viária), art. 2º (os 9 volumes do MBST) e art. 10 (revoga a Res. 600/2016, que tratava das lombadas) — conferido no DOU de 25/07/2022 (vigência a partir de 01/08/2022; adequação das soluções antigas até 31/07/2025). Alterada pela Res. CONTRAN nº 986/2022 (Anexo I) e pela Res. CONTRAN nº 1.012/2024, DOU 16/10/2024 (Anexos I e IV, por seu Anexo III): o CONTEÚDO dessas alterações NÃO foi conferido contra as medidas usadas aqui (vêm das cópias dos Volumes I e IV, edição 2022). A Res. CONTRAN nº 1.023/2026 NÃO altera a 973 (trata de veículos fora de estrada)",
    lfo1: "MBST Vol. IV, item 4.1.1, p. 11 [PDF 14] e quadro da p. 11 [PDF 14]",
    lfo2: "MBST Vol. IV, item 4.1.2, quadro da p. 13 [PDF 16]",
    lfo3: "MBST Vol. IV, item 4.1.3, p. 15 [PDF 18]",
    lbo: "MBST Vol. IV, item 4.3, quadro da p. 26 [PDF 29] e colocação (0,10 a 0,20 m do limite da pista) na p. 27 [PDF 30]",
    lre: "MBST Vol. IV, item 5.1, p. 38 [PDF 41] (largura 0,30 a 0,60 m) e p. 39 [PDF 42] (≥ 1,60 m antes da faixa de pedestres)",
    ftp: "MBST Vol. IV, item 5.4, p. 47 [PDF 50] (FTP-1: l 0,30 a 0,40 m; d 0,30 a 0,80 m; extensão mínima 3,00 m, recomendada 4,00 m; ≥ 1,00 m do alinhamento da pista transversal)",
    seta: "MBST Vol. IV, item 8.1.1 (seta PEM, em frente), quadro de dimensões da p. 83 [PDF 86]",
    legenda: "MBST Vol. IV, item 8.3, quadro de alturas da p. 115 [PDF 118]; legenda PARE ≥ 1,60 m antes da LRE, p. 120 [PDF 123]",
    placaR: "MBST Vol. I, item 3.7, dimensões mínimas p. 12-13 [PDF 16-17] e recomendadas p. 13-14 [PDF 17-18]",
    placaA: "MBST Vol. II, item 3.7, dimensões mínimas, p. 19 [PDF 19]",
    placaPos: "MBST Vol. I, colocação lateral, p. 18 [PDF 22] (urbana: altura livre 2,0 a 2,5 m; afastamento lateral ≥ 0,30 m em reta e 0,40 m em curva)",
    tacha: "MBST Vol. VI, item 3.3: tabela 4.6 (espaçamento) na p. 29; marca seccionada (uma tacha no meio de cada intervalo) na p. 28; obrigatória em rodovia e túnel, p. 26",
    ondulacao: "MBST Vol. VI, item 5.1: dimensões p. 64-65 (Tipo A: C 3,70 m, H 0,08 a 0,10 m; Tipo B: C 1,50 m, H 0,06 a 0,08 m), pintura p. 66, uso p. 67 (Tipo A em via coletora/local; Tipo B só em via local sem transporte coletivo), colocação p. 68, R-19 de 30 km/h (A) e 20 km/h (B) antecedendo a ondulação p. 69",
    placaPosRural: "MBST Vol. I, em vias rurais, p. 19 [PDF 23] (borda inferior a 1,2 m da pista; afastamento mínimo de 1,2 m do bordo externo do acostamento, ou da pista quando não há acostamento; 0,80 m de defensa ou barreira contínua)",
    legendaRural: "MBST Vol. IV, item 8.3, quadro de alturas da p. 115 [PDF 118] (via rural: v ≤ 60 km/h → 2,40 m; v > 60 km/h → 4,00 m)",
    sentidoUnico: "MBST Vol. IV, item 4, p. 10 [PDF 13] e item 4.1, p. 10-11 [PDF 13-14] (a LFO amarela separa movimentos de sentidos opostos; a linha branca contínua separa faixas de mesmo sentido)",
    lreAbrange: "MBST Vol. IV, item 5.1, p. 39 [PDF 42] (a LRE abrange a largura da pista destinada ao sentido de tráfego ao qual a sinalização se dirige)",
    faixaElevada: "MBST Vol. VI, item 5.2: dimensões p. 75-76 (plataforma L1 4,0 a 7,0 m; rampa 5 a 10 %; H = calçada ≤ 0,15 m), triângulos brancos p. 77, restrições p. 78-79"
  };

  /* LFO-2: linhas do quadro (v < 60 | 60 ≤ v < 80 | v ≥ 80): largura l, cadência t:e, traço t, espaçamento e (m). `ciclovia` = só ciclovia (nota *) */
  var LFO2 = [
    { faixa: "v<60", l: 0.10, cad: "1:2", t: 1, e: 2, ciclovia: true }, { faixa: "v<60", l: 0.10, cad: "1:2", t: 2, e: 4 }, { faixa: "v<60", l: 0.10, cad: "1:3", t: 2, e: 6 },
    { faixa: "60<=v<80", l: 0.10, cad: "1:2", t: 3, e: 6 }, { faixa: "60<=v<80", l: 0.10, cad: "1:2", t: 4, e: 8 }, { faixa: "60<=v<80", l: 0.10, cad: "1:3", t: 2, e: 6 }, { faixa: "60<=v<80", l: 0.10, cad: "1:3", t: 3, e: 9 },
    { faixa: "v>=80", l: 0.15, cad: "1:3", t: 3, e: 9 }, { faixa: "v>=80", l: 0.15, cad: "1:3", t: 4, e: 12 }
  ];
  function faixaV(v) { return v < 60 ? "v<60" : (v < 80 ? "60<=v<80" : "v>=80"); }
  function lfo2(v) { var f = faixaV(v); return LFO2.filter(function (r) { return r.faixa === f && !r.ciclovia; }); }
  /* largura da linha por velocidade (LFO-1 e LBO usam a mesma regra: v < 80 → 0,10; v ≥ 80 → 0,15) */
  function larguraLinha(v) { return v < 80 ? 0.10 : 0.15; }
  var LFO3 = { lMin: 0.10, lMax: 0.15, dMin: 0.10, dMax: 0.15 };
  var LBO = { distMin: 0.10, distMax: 0.20 };
  var LRE = { lMin: 0.30, lMax: 0.60, distFTP: 1.60, distPistaTransv: 1.00 };
  var FTP1 = { lMin: 0.30, lMax: 0.40, dMin: 0.30, dMax: 0.80, extMin: 3.00, extRec: 4.00, recuoTransv: 1.00 };
  /* seta PEM em frente: a, b (cabeça), c (cabeça), d (haste), e (haste), f */
  var SETAS = { "5,00": { a: 5.00, b: 0.75, c: 1.50, d: 3.50, e: 0.15, f: 0.30 }, "7,50": { a: 7.50, b: 0.75, c: 2.25, d: 5.25, e: 0.15, f: 0.30 } };
  function areaSeta(a) { var s = a >= 7 ? SETAS["7,50"] : SETAS["5,00"]; return s.b * s.c / 2 + s.e * s.d; }
  /* altura da letra da legenda em via URBANA: v ≤ 80 → 1,60 m; v > 80 → 2,40 m */
  function alturaLegendaUrbana(v) { return v > 80 ? 2.40 : 1.60; }
  /* altura da letra da legenda por tipo de via: urbana (v ≤ 80 → 1,60; > 80 → 2,40) e rural, estrada ou rodovia (v ≤ 60 → 2,40; > 60 → 4,00), MBST Vol. IV, p. 115 */
  function alturaLegenda(via, v) { return via === "estrada" || via === "rodovia" ? (v > 60 ? 4.00 : 2.40) : alturaLegendaUrbana(v); }
  /* colocação lateral das placas: urbana 0,30 m do bordo da pista (0,40 m em curva), altura livre 2,0 a 2,5 m; rural 1,2 m do bordo externo e 1,2 m de altura (Vol. I, p. 18-19) */
  var PLACA_POS = { urbana: { afast: 0.30, afastCurva: 0.40, alturaMin: 2.0, alturaMax: 2.5 }, rural: { afast: 1.20, altura: 1.20, afastDefensa: 0.80 } };
  function posicaoPlaca(via) { return via === "estrada" || via === "rodovia" ? PLACA_POS.rural : PLACA_POS.urbana; }

  /* TACHAS: tabela 4.6 */
  var TACHA = [ { faixa: "V<80", normal: 8, especial: 6, antecede: 2, ate: 70 }, { faixa: "80<=V<=90", normal: 12, especial: 9, antecede: 4, ate: 100 }, { faixa: "V>90", normal: 16, especial: 12, antecede: 6, ate: 150 } ];
  function tacha(v) { return v < 80 ? TACHA[0] : (v <= 90 ? TACHA[1] : TACHA[2]); }

  /* ONDULAÇÃO e FAIXA ELEVADA */
  var ONDULACAO = { A: { C: 3.70, Hmin: 0.08, Hmax: 0.10, vMax: 30 }, B: { C: 1.50, Hmin: 0.06, Hmax: 0.08, vMax: 20 }, faixaPintura: { lMin: 0.25, eMax: 0.50, ang: 45 }, esquinaMin: 15, entreDupla: 50, entreUnica: 100, entreRodovia: 100 };
  var FAIXA_ELEVADA = { L1min: 4.0, L1max: 7.0, rampaMin: 5, rampaMax: 10, Hmax: 0.15, trianguloBase: 0.80, trianguloAltura: 0.90, trianguloEsp: 0.20, declivMax: 6, esquinaMin: 12 };

  /* PLACAS: dimensão por tipo de via. forma: octogonal (lado), circular (diâmetro), triangular (lado), quadrada (lado, na diagonal). via: urbana | estrada | rodovia */
  var VIAS = { urbana: "Urbana", estrada: "Rural (estrada)", rodovia: "Rural (rodovia)" };
  var PLACAS = {
    "R-1": { nome: "Parada obrigatória", forma: "octogonal", vol: "I", min: { urbana: 0.25, estrada: 0.35, rodovia: 0.40 }, rec: { urbana: 0.35, estrada: 0.35, rodovia: 0.50 }, cor: "#c8102e", fonte: FONTE.placaR },
    "R-2": { nome: "Dê a preferência", forma: "triangular", vol: "I", min: { urbana: 0.75, estrada: 0.75, rodovia: 0.90 }, rec: { urbana: 0.90, estrada: 0.90, rodovia: 1.00 }, cor: "#ffffff", fonte: FONTE.placaR },
    "R-6a": { nome: "Proibido estacionar", forma: "circular", vol: "I", min: { urbana: 0.40, estrada: 0.50, rodovia: 0.75 }, rec: { urbana: 0.50, estrada: 0.75, rodovia: 1.00 }, cor: "#0057b8", fonte: FONTE.placaR },
    "R-19": { nome: "Velocidade máxima permitida", forma: "circular", vol: "I", min: { urbana: 0.40, estrada: 0.50, rodovia: 0.75 }, rec: { urbana: 0.50, estrada: 0.75, rodovia: 1.00 }, cor: "#ffffff", fonte: FONTE.placaR, comValor: true },
    "A-18": { nome: "Saliência ou lombada", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: FONTE.placaA },
    "A-32b": { nome: "Passagem sinalizada de pedestres", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: FONTE.placaA },
    "A-33a": { nome: "Área escolar", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: FONTE.placaA },
    "A-33b": { nome: "Passagem sinalizada de escolares", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: FONTE.placaA }
  };
  /* dimensão da placa (lado ou diâmetro, m) para o código, a via e o critério "minima" | "recomendada" (sem recomendada no manual → a mínima, e o aviso diz) */
  function dimensao(cod, via, criterio) {
    var p = PLACAS[cod]; if (!p || !p.min[via]) return null;
    var usaRec = criterio === "recomendada" && p.rec; var v = usaRec ? p.rec[via] : p.min[via];
    return { dim: v, criterio: usaRec ? "recomendada" : "minima", semRecomendada: criterio === "recomendada" && !p.rec, forma: p.forma };
  }
  function areaPlaca(forma, d) {
    if (forma === "octogonal") return 2 * (1 + Math.SQRT2) * d * d;
    if (forma === "circular") return Math.PI * d * d / 4;
    if (forma === "triangular") return Math.sqrt(3) / 4 * d * d;
    return d * d;
  }

  var InfSinalDados = { VERSAO: 1, FONTE: FONTE, LFO2: LFO2, lfo2: lfo2, larguraLinha: larguraLinha, LFO3: LFO3, LBO: LBO, LRE: LRE, FTP1: FTP1, SETAS: SETAS, areaSeta: areaSeta, alturaLegendaUrbana: alturaLegendaUrbana, alturaLegenda: alturaLegenda, PLACA_POS: PLACA_POS, posicaoPlaca: posicaoPlaca,
    TACHA: TACHA, tacha: tacha, ONDULACAO: ONDULACAO, FAIXA_ELEVADA: FAIXA_ELEVADA, PLACAS: PLACAS, VIAS: VIAS, dimensao: dimensao, areaPlaca: areaPlaca, faixaV: faixaV };
  global.InfSinalDados = InfSinalDados;
  if (typeof module !== "undefined" && module.exports) module.exports = InfSinalDados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
