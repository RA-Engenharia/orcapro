/* =====================================================================
 * infpontedados.js — DADOS COM FONTE DA PONTE (INF-14 parte 1, NativBIM Infra). Motor PURO (ES5, Node-testável). Cada valor carrega { fonte, pagina, status }:
 *   status "conferida"       = lida num documento da biblioteca da RA (BIBLIOTECA TÉCNICA - NORMAS) com a página;
 *   status "secundaria"      = a NORMA ORIGINAL NÃO ESTÁ na biblioteca; o valor foi lido numa fonte aberta que a cita (dissertação, manual do DNIT) — vale como referência, NÃO como norma conferida;
 *   status "nao-conferida"   = nenhum documento da biblioteca nem fonte aberta lida confirma: é PREMISSA EDITÁVEL do projetista e o resultado diz "não verificado contra a norma".
 * ⚠ A NBR 7188 (carga móvel) e a NBR 7187 (projeto de pontes de concreto) NÃO estão na biblioteca (procuradas em 06/12/2026 em "BIBLIOTECA TÉCNICA - NORMAS" e no índice; só constam como "vigência": 7188 ed. 2024, 7187 ed. 2021).
 *   Por isso nenhum valor da carga móvel aqui é "conferida": o que tem fonte aberta é "secundaria" e o resto é "nao-conferida". Nada foi escrito de memória como se fosse conferido.
 * FONTES (páginas = as do PDF/arquivo indicado):
 *   IPR-709  DNIT, Manual de Inspeção de Pontes Rodoviárias (biblioteca, 16 Drenagem e Infraestrutura/DNIT IPR): Apêndice A, pp. 383-388 (evolução dos trens-tipo).
 *   IPR-698  DNER/DNIT, Manual de Projeto de Obras-de-Arte Especiais, 1996 (biblioteca): p. 48 (barreira New Jersey; cargas da barreira, NBR 7188/84 transcrita), p. 49 (passeios, guarda-corpos).
 *   CARVALHO (2022)  UFMG, Esp. em Estruturas, "Dimensionamento do reforço estrutural das longarinas de um viaduto..." (repositorio.ufmg.br, bitstream 803da389-5cc5-44ee-965b-e7f8bdeea4ea): numeração do documento pp. 26-28 (PDF pp. 32-34).
 *   NBR 8681:2025 (biblioteca, cópia de consulta): Tabela 1 p. 14, Tabela 4 p. 15, Tabela 6 (conclusão) p. 17.
 *   NBR 6120:2019 (biblioteca): Tabela 1, p. 15 (PDF).
 * Teste: node tools/test-infponte.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function F(valor, fonte, pagina, status, nota) { return { valor: valor, fonte: fonte, pagina: pagina, status: status, nota: nota || "" }; }
  var NBR7188 = "NBR 7188 (ed. 2013/2024): NÃO está na biblioteca";

  /* ---- o veículo-tipo TB-450 e a multidão ---- */
  var VEICULO = {
    total: F(450, "IPR-709 (DNIT), Apêndice A, §1.6 e Quadro AP 6", "pp. 387-388", "secundaria", "veículo de 45 tf (≈ 450 kN); cita a NBR 7188:2013/2024"),
    eixos: F(3, "IPR-709 (DNIT), Apêndice A, §1.5.3", "pp. 386-387", "secundaria", "3 eixos"),
    cargaRoda: F(75, "CARVALHO (2022), UFMG, §4.1.4.1", "p. 27 (PDF 33)", "secundaria", "P = 7,5 tf por roda no TB 450 kN (6 rodas = 450 kN). O IPR-709 p. 386-387 lista '6 tf' por roda no veículo de 45 tf, o que não fecha (6 × 6 = 36 tf): usado o valor que fecha com os 450 kN"),
    entreEixos: F(1.5, "IPR-709 (DNIT), Apêndice A, §1.5.3", "p. 387", "secundaria", "1,50 m entre eixos"),
    entreRodas: F(2.0, "IPR-709 (DNIT), Apêndice A, §1.5.3", "p. 387", "secundaria", "2,00 m entre os centros das rodas de um eixo"),
    contatoLarg: F(0.5, "IPR-709 (DNIT), Apêndice A, §1.5.3", "p. 387", "secundaria", "0,50 m de largura de contato (transversal)"),
    contatoComp: F(0.2, "IPR-709 (DNIT), Apêndice A, §1.5.3", "p. 387", "secundaria", "0,20 m de comprimento de contato (longitudinal)"),
    faixaLarg: F(3.0, NBR7188, "-", "nao-conferida", "largura da faixa do veículo, dentro da qual não há multidão (o 'quadrado' do veículo)"),
    faixaComp: F(6.0, NBR7188, "-", "nao-conferida", "comprimento da faixa do veículo, dentro da qual a multidão é reduzida")
  };
  var MULTIDAO = {
    pista: F(5, "CARVALHO (2022), UFMG, §4.1.4.1 (p' = 0,5 tf/m² para o TB 450 kN) e IPR-709 Quadro AP 6", "CARVALHO p. 27; IPR-709 p. 388", "secundaria", "5 kN/m² (0,5 tf/m²) na pista. REGRA ADOTADA: a de 2013 (5 kN/m² em toda a pista, menos a área do veículo). O IPR-709, p. 386, descreve a regra ANTERIOR (1985-2013): 5 kN/m² à frente e atrás do veículo e 3 kN/m² no restante da pista; ela não é a usada aqui. A NBR 7188 vigente não está na biblioteca"),
    passeio: F(3, "IPR-709 (DNIT), Apêndice A, §1.4.2 e Quadro AP 6", "pp. 384 e 388", "secundaria", "3 kN/m² (0,3 tf/m²) nos passeios")
  };

  /* ---- coeficientes da carga móvel ---- */
  var COEF = {
    civLimiteInf: F(10, "CARVALHO (2022), UFMG, §4.1.4.2", "p. 27 (PDF 33)", "secundaria", "CIV = 1,35 para vão < 10 m"),
    civConstante: F(1.35, "CARVALHO (2022), UFMG, §4.1.4.2", "p. 27 (PDF 33)", "secundaria", "CIV = 1,35 para vão < 10 m"),
    civLimiteSup: F(200, "CARVALHO (2022), UFMG, §4.1.4.2", "p. 27 (PDF 33)", "secundaria", "10 m ≤ L ≤ 200 m: CIV = 1 + 1,06·(20/(L + 50)); acima de 200 m a norma pede estudo específico"),
    civFormula: F("CIV = 1 + 1,06 · 20 / (L + 50)", "CARVALHO (2022), UFMG, §4.1.4.2", "p. 27 (PDF 33)", "secundaria", "em pontes contínuas L = média aritmética dos vãos teóricos"),
    cnfFormula: F("CNF = 1 − 0,05 · (n − 2) ≥ 0,90", "CARVALHO (2022), UFMG, §4.1.4.3", "p. 28 (PDF 34)", "secundaria", "n = nº de faixas de tráfego carregadas; acostamento e faixa de segurança não são faixas. Para n ≤ 2 o programa usa CNF = 1,00 (o exemplo da fonte, n = 2, dá 1,00; n < 2 não está na fonte)"),
    cnfMin: F(0.9, "CARVALHO (2022), UFMG, §4.1.4.3", "p. 28 (PDF 34)", "secundaria", ""),
    ciaConcreto: F(1.25, NBR7188, "-", "nao-conferida", "impacto adicional em seções próximas das juntas e extremidades da obra (concreto/misto)"),
    ciaAco: F(1.15, NBR7188, "-", "nao-conferida", "idem, estrutura TODA de aço. A ponte MISTA (longarina de aço + laje de concreto) usa o CIA do concreto/misto (1,25)"),
    ciaDist: F(5, NBR7188, "-", "nao-conferida", "distância (m) da junta/extremidade em que o CIA se aplica")
  };

  /* ---- ações permanentes e combinações (NBR 8681:2025, que ESTÁ na biblioteca) ---- */
  var COMB = {
    gPreMoldado: F(1.30, "NBR 8681:2025, Tabela 1 (combinação normal, efeito desfavorável)", "p. 14", "conferida", "peso próprio de estruturas pré-moldadas"),
    gMoldadoLocal: F(1.35, "NBR 8681:2025, Tabela 1 (combinação normal, efeito desfavorável)", "p. 14", "conferida", "peso próprio de estruturas moldadas no local"),
    gAco: F(1.25, "NBR 8681:2025, Tabela 1 (combinação normal, efeito desfavorável)", "p. 14", "conferida", "peso próprio de estruturas de aço"),
    gConstrutivos: F(1.50, "NBR 8681:2025, Tabela 1 (combinação normal, efeito desfavorável)", "p. 14", "conferida", "elementos construtivos em geral (pavimento)"),
    gAgrupado: F(1.35, "NBR 8681:2025, Tabela 2 (combinação normal, efeito desfavorável)", "p. 14", "conferida", "ações permanentes diretas agrupadas"),
    gFavoravel: F(1.0, "NBR 8681:2025, Tabelas 1 e 2 (efeito favorável)", "p. 14", "conferida", ""),
    gammaQ: F(1.5, "NBR 8681:2025, Tabela 4 (combinação normal, demais ações)", "p. 15", "conferida", "pode haver coeficiente próprio na NBR 7187/7188 (não estão na biblioteca): não conferido contra elas"),
    psi0: F(0.7, "NBR 8681:2025, Tabela 6 (conclusão), pontes rodoviárias", "p. 17", "conferida", ""),
    psi1: F(0.5, "NBR 8681:2025, Tabela 6 (conclusão), pontes rodoviárias", "p. 17", "conferida", "combinação frequente"),
    psi2: F(0.3, "NBR 8681:2025, Tabela 6 (conclusão), pontes rodoviárias", "p. 17", "conferida", "combinação quase permanente")
  };

  /* ---- pesos específicos ---- */
  var PESOS = {
    concretoArmado: F(25, "NBR 6120:2019, Tabela 1 (concreto armado)", "p. 15 (PDF)", "conferida", "kN/m³"),
    aco: F(77.8, "NBR 6120:2019, Tabela 1 (aço: 77 a 78,5, valor entre parênteses 77,8)", "p. 15 (PDF)", "conferida", "kN/m³"),
    pavimento: F(24, "CARVALHO (2022), UFMG, §4.1.4 (caso de projeto, 2,4 tf/m³)", "p. 26 (PDF 32)", "secundaria", "kN/m³ do pavimento asfáltico: é o valor de UM projeto, não de norma; informe o seu"),
    recapeamento: F(2, "CARVALHO (2022), UFMG, §4.1.4 (cita a NBR 7187:2003; 0,20 tf/m²)", "p. 26 (PDF 32)", "secundaria", "kN/m² de recapeamento previsto")
  };

  /* ---- geometria: padrões do projetista (não de norma) ---- */
  var GEO = {
    barreiraLargura: F(0.40, "IPR-709 (DNIT), Apêndice A, Quadro AP 5", "p. 385", "secundaria", "barreira New Jersey de 0,40 m (largura da base). A altura e o perfil são ILUSTRATIVOS: conferir com o projeto-tipo do DNIT"),
    passeioMinimo: F(1.5, "IPR-698 (DNER/DNIT), §2.4.3.3.2", "p. 49 (PDF)", "conferida", "largura mínima recomendável de passeio de pedestres 1,50 m (3,00 m para passeio e ciclovia em conjunto)"),
    barreiraHorizontal: F(60, "IPR-698 (DNER/DNIT), §2.4.3.3.1, transcrição da NBR 7188/84 item 4.5", "p. 48 (PDF)", "secundaria", "força horizontal de 60 kN na aresta superior da barreira (NBR 7188/84; a edição vigente não está na biblioteca). NÃO verificada neste módulo: pendência da parte 2")
  };

  /* ---- o que a parte 1 NÃO cobre (aparece no memorial e na prancha) ---- */
  var NAO_COBERTO = [
    "Frenagem/aceleração, choque lateral, vento, temperatura, retração/fluência, empuxo de terra e ações no encontro: não calculados (parte 2). A barreira não foi verificada para a força horizontal de 60 kN (IPR-698 p. 48).",
    "Parte 2 (14A/14C): a longarina de concreto e a laje do tabuleiro são verificadas e armadas pela NBR 6118 (seção composta única, sem as fases construtivas); encontros, cortinas, travessas e pilares recebem ARMADURA MÍNIMA por geometria, SEM dimensionamento à flexo-compressão (frenagem, vento, empuxo e excentricidades não calculados). Fundações: não dimensionadas. Pontes MISTAS: o aço da longarina não é verificado.",
    "Vigas contínuas, balanços e tabuleiro com continuidade de laje: o motor de carga trata cada vão como biapoiado (isostático), que é o caso da viga pré-moldada com juntas.",
    "Distribuição transversal por Courbon/Engesser (rigidez infinita das transversinas, sem torção): vale para tabuleiro estreito em relação ao vão; Leonhardt, Guyon-Massonnet ou grelha ficam para a parte 2 e para pontes largas/curtas.",
    "A laje maciça (pontilhão) é analisada pela largura total, sem largura de colaboração da carga concentrada: o valor por metro é uma MÉDIA e não é conservador para a roda.",
    "A NBR 7188 e a NBR 7187 NÃO estão na biblioteca da RA: o trem-tipo, a multidão, CIV/CNF (fonte secundária) e o CIA (sem fonte) são premissas editáveis. O resultado é NÃO VERIFICADO CONTRA A NORMA.",
    "Tabuleiro de espessura de laje constante com a declividade transversal (a face superior da laje e as longarinas seguem a declividade): na prática as longarinas ficam num nível único e a laje varia ou tem mísula; a diferença é de poucos centímetros e é simplificação de pré-dimensionamento (afeta só a face inferior e o nível dos aparelhos).",
    "Gabarito HORIZONTAL (largura livre sob a ponte para via, canal ou navegação) NÃO é verificado: só o gabarito vertical (folga sobre o nível d'água ou o greide da via inferior), e mesmo ele depende de premissa do projetista sem norma na biblioteca.",
    "Canteiro e fases de obra (4D, 14O): sequência simples, sem sobreposição de atividades, com a duração vinda SÓ da produtividade informada; fundações e área de pré-moldagem aparecem como volumes ILUSTRATIVOS (premissa), sem dimensionamento; a verificação do guindaste é só peso × capacidade informada."
  ];
  /* o que a PARTE 2 também NÃO cobre (memorial e prancha de armação) */
  var NAO_COBERTO_2 = [
    "Seção composta única: a longarina pré-moldada recebe o peso próprio e a laje fresca ANTES da composição; a verificação das fases construtivas (viga isolada), da protensão e da interface viga-laje (cisalhamento de costura) NÃO foi feita.",
    "Torção, punção, ELU de fadiga do concreto (comprimido e tracionado) e de cisalhamento de laje sem estribo: NÃO verificados. A fadiga é verificada só na armadura (flexão da longarina, estribos e flexão da laje).",
    "A laje do tabuleiro é uma FAIXA SIMPLIFICADA (as tabelas de Rüsch e de Homberg-Ropers NÃO estão na biblioteca): momento da roda = η·P·ℓ/4 por largura efetiva editável; o resultado é aproximado e deve ser conferido por tabela publicada ou por grelha antes de qualquer uso.",
    "Armadura de encontros, cortinas, alas, travessas e pilares: armadura MÍNIMA por geometria (NBR 6118 17.3.5), não dimensionada às solicitações. Ancoragem das barras longitudinais da longarina no apoio conferida contra o comprimento disponível (ponta além do aparelho).",
    "Os limites de abertura de fissura e de flecha são os da NBR 6118 (edição lida na biblioteca); os que a NBR 7187 eventualmente adote para pontes NÃO estão na biblioteca e ficam como premissa NÃO CONFERIDA."
  ];

  /* ---- PARTE 2 (14A armadura · 14C verificação · 14O canteiro): dados com fonte ----
   * NBR 6118:2014 está na biblioteca como edição SUBSTITUÍDA (pasta "_Edições anteriores"); a 6118:2023 está, mas o texto extraído perde os dígitos das tabelas de fadiga (ilegível).
   * Por isso a fadiga é lida na 2014 (legível) e marcada: conferir no exemplar vigente. Página = a do PDF (a impressa vai entre parênteses). */
  var N14 = "NBR 6118:2014 (biblioteca, edição substituída; texto da 2023 ilegível nesta tabela)";
  var ARM = {
    psi1FadViga: F(0.5, N14 + ", 23.5.2", "PDF p. 212 (impr. 194)", "conferida", "pontes rodoviárias, verificação das VIGAS (combinação frequente de fadiga)"),
    psi1FadTransv: F(0.7, N14 + ", 23.5.2", "PDF p. 212 (impr. 194)", "conferida", "transversinas (não verificadas aqui)"),
    psi1FadLaje: F(0.8, N14 + ", 23.5.2", "PDF p. 212 (impr. 194)", "conferida", "lajes de tabuleiro"),
    gammaFFad: F(1.0, N14 + ", 23.5.3", "PDF p. 213 (impr. 195)", "conferida", "γf = 1,0 (e γc = 1,4; γs = 1,0) na verificação da fadiga"),
    alfaEFad: F(10, N14 + ", 23.5.3", "PDF p. 213 (impr. 195)", "conferida", "modelo linear elástico com α = Es/Ec = 10 para o cálculo das tensões"),
    vcFadFator: F(0.5, N14 + ", 23.5.3 (modelo I: Vc × 0,5)", "PDF p. 212 (impr. 194)", "conferida", "redução da parcela do concreto no cortante da fadiga"),
    ciclos: F(2000000, N14 + ", 23.5.1 e Tabela 23.2", "PDF pp. 211 e 215", "conferida", "até 2×10⁶ ciclos; veículos até 30 kN podem ser excluídos do espectro nas pontes rodoviárias"),
    dfsdRetas: F({ "10": 190, "12.5": 190, "16": 190, "20": 185, "22": 180, "25": 175, "32": 165, "40": 150 }, N14 + ", Tabela 23.2 (CA-50, barras retas ou dobradas com D ≥ 25φ, tipo T1)", "PDF p. 215 (impr. 197)", "conferida", "Δfsd,fad,mín (MPa) para 2×10⁶ ciclos, por φ (mm)"),
    dfsdDobradas: F({ "10": 105, "12.5": 105, "16": 105, "20": 105, "22": 100, "25": 95, "32": 90, "40": 85 }, N14 + ", Tabela 23.2 (barras dobradas com D < 25φ, T1)", "PDF p. 215 (impr. 197)", "conferida", "MPa"),
    dfsdEstribo: F(85, N14 + ", Tabela 23.2 (estribos D = 3φ ≤ 10 mm, T1)", "PDF p. 215 (impr. 197)", "conferida", "MPa"),
    dfsdMarinhoIV: F(65, N14 + ", Tabela 23.2 (ambiente marinho, Classe IV, tipo T4: todas as bitolas e estribos)", "PDF p. 215 (impr. 197)", "conferida", "MPa; vale quando a CAA do projeto é IV"),
    fcdFadFator: F(0.45, N14 + ", 23.5.4.1 (fcd,fad = 0,45·fcd; ηc = 1/(1,5 − 0,5·|σc1|/|σc2|))", "PDF p. 214 (impr. 196)", "conferida", "fadiga do concreto à compressão: ηc·γf·σc,máx ≤ 0,45·fcd"),
    vibracaoLimite: F(350, N14 + ", Tabela 13.3 (vibrações sentidas no piso, devido a cargas acidentais: ℓ/350)", "PDF p. 95 (impr. 77)", "conferida", "limite ℓ/350; a tabela fala de piso: em ponte é verificação informativa conservadora"),
    gancho3phi: F(3, N14 + ", 9.4.2.5 (α = 0,7 com gancho só se o cobrimento no plano normal ao gancho ≥ 3φ)", "PDF p. 56 (impr. 38)", "conferida", "cobrimento mínimo no plano normal ao gancho, em múltiplos de φ"),
    modeloII: F("θ entre 30° e 45°; VRd2 = 0,54·αv2·fcd·bw·d·sen²θ·(cotg α + cotg θ); Vsw = (Asw/s)·0,9·d·fywd·(cotg α + cotg θ)·sen α; Vc1 = Vc0 para VSd ≤ Vc0, 0 para VSd = VRd2, linear entre; aℓ = 0,5·d·(cotg θ − cotg α) ≥ 0,5·d", N14 + ", 17.4.2.3", "PDF pp. 155-156 (impr. 137-138)", "conferida", "modelo de cálculo II do cisalhamento"),
    vaoEfetivo: F("ℓef = ℓ0 + a1 + a2, com a = menor entre t/2 e 0,3·h", N14 + ", 14.6.2.4", "PDF p. 107 (impr. 89)", "conferida", "vão efetivo (laje entre longarinas)"),
    larguraColaborante: F("bf = bw + b1 + b3; b1 = menor de 0,1·a, 0,5·b2 (e b4 no balanço); a = ℓ (biapoiada)", N14 + ", 14.6.2.2 (o motor ConcViga.larguraColaborante usa o item da edição vigente)", "PDF p. 105", "conferida", "largura colaborante da mesa da seção T")
  };
  /* premissas do projetista SEM fonte na biblioteca (aparecem como NÃO CONFERIDAS) */
  var ARM_PREMISSAS = {
    lajeCoefContinuidade: F(0.8, "premissa do projetista (prática corrente de tabuleiros de laje contínua sobre longarinas)", "-", "nao-conferida", "M(vão) e M(apoio) da roda = 0,8 × momento da faixa biapoiada; a NBR 7187/Rüsch não está na biblioteca"),
    lajeNegativaSobreLongarina: F("M(−) = M(+)", "premissa do projetista (o momento NEGATIVO sobre a longarina é tomado IGUAL ao positivo do vão: mesmo Md, Mfreq e Mqp da faixa, sem engastamento elástico nem tabela de Rüsch)", "-", "nao-conferida", "a NBR 7187/Rüsch (momentos negativos de lajes de tabuleiro sobre vigas) não está na biblioteca; a armadura negativa é a mesma verificação da positiva"),
    lajeContinuidadePermanente: F(10, "premissa do projetista", "-", "nao-conferida", "momento do permanente = g·ℓef²/10 (vão e apoio)"),
    lajeBef: F("b' + 0,5·ℓef", "premissa do projetista (dispersão a 45° pelo pavimento e meia laje; b' = 0,20 m + 2·(e_pav + h/2))", "-", "nao-conferida", "largura efetiva de uma roda na faixa da laje; editável (premissas.lajeBef)"),
    lajeRodaBalanco: F(0.5, "premissa do projetista", "-", "nao-conferida", "distância (m) da roda à face da barreira no balanço"),
    limiteWkPonte: F("os da NBR 6118 Tabela 13.4 por classe de agressividade (CAA)", "NBR 7187 NÃO está na biblioteca: pode exigir limite próprio para pontes", "-", "nao-conferida", "wk limite"),
    caa: F(3, "premissa do projetista (classe de agressividade ambiental; a NBR 6118 Tabela 6.1 não define a das pontes)", "-", "nao-conferida", "padrão CAA III; troque pela do projeto"),
    fck: F(35, "premissa do projetista (fck dos elementos moldados e pré-moldados; um só valor)", "-", "nao-conferida", "MPa"),
    guindaste: F("peso da longarina ÷ capacidade informada no raio informado", "premissa do projetista (tabela de carga do guindaste não está no programa)", "-", "nao-conferida", "só compara o que o usuário informar"),
    t0Meses: F(1, "premissa do projetista (idade da aplicação da carga permanente para a fluência, Δξ = ξ(t) − ξ(t0), 17.3.2.1.2)", "-", "nao-conferida", "meses; editável"),
    barraComercialM: F(12, "premissa do projetista (comprimento comercial usual da barra de aço; confirmar com o fornecedor)", "-", "nao-conferida", "barra mais longa que isso é emendada por traspasse (NBR 6118 9.5.2, ℓ0t do motor ConcDetalhe)"),
    encontroTaxaKgM3: F("armadura mínima por geometria", "NBR 6118 17.3.5.3.1 (pilar 0,4 % Ac e viga/parede pelo mínimo); sem dimensionamento de encontro, cortina, ala, travessa ou pilar", "-", "nao-conferida", "encontros, cortinas, alas, travessas e pilares levam SÓ a armadura mínima: o dimensionamento (empuxo, flexo-compressão) não está na parte 2")
  };
  var NAO_CONFERIDO_2 = Object.keys(ARM_PREMISSAS).map(function (k) { return { chave: k, item: ARM_PREMISSAS[k] }; });

  var InfPonteDados = { VERSAO: 1, F: F, VEICULO: VEICULO, MULTIDAO: MULTIDAO, COEF: COEF, COMB: COMB, PESOS: PESOS, GEO: GEO, NAO_COBERTO: NAO_COBERTO, NAO_COBERTO_2: NAO_COBERTO_2, ARM: ARM, ARM_PREMISSAS: ARM_PREMISSAS, NBR7188_AUSENTE: true, NBR7187_AUSENTE: true };
  global.InfPonteDados = InfPonteDados;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteDados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
