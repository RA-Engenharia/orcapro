/* =====================================================================
 * hidpranchas.js — PRANCHAS DO PROJETO HIDROSSANITÁRIO (fase 1: água fria
 * + esgoto). Motor PURO, ES5, sem DOM.
 *
 *   HidPranchas.gerar(resultado, modelo, opcoes) → { ok, folhas: [{ id, rotulo,
 *       numero, titulo, formato, escala, svg, caixasTexto }], avisos, verificacao }
 *   resultado = HidDimensionar.calcular(...)  (docs/hidro/CONTRATO.md)
 *   modelo    = { estado, avaliarFam }        (o mesmo de entrada.modelo)
 *   opcoes    = { pavimentos: [{ nome, cota }], formato ("A1"), codigo, revisao,
 *                 data, empresa, responsavel, registro, obra, proprietario,
 *                 contratante, local, logo, ambientes, sistemas }
 *   HidPranchas.exportar(r, "pdf" | "svg" | "dxf") → bytes / textos (SvgPdf do js/svgpdf.js; DXF pelo
 *       escritor do js/bimdxf.js: TODAS as folhas, lado a lado, cada uma com moldura e CARIMBO)
 *   HidPranchas.configPadrao() / normalizarConfig(c) → a configuração da tela "Gerar pranchas"
 *       (sistemas, folha A0–A4, escala auto/fixa, prefixo HID, revisão, conjuntos, nível da planta, QR)
 *   HidPranchas.ambientesAuto(estado) → os ambientes molhados pelas paredes em volta dos aparelhos
 *
 * GERAR PRANCHAS (pedido do Rogério, 18/10/2026: "capricha nas pranchas… tem que ser bem prático"):
 *   opcoes.conjuntos = { plantas, cortes, isometricos, esquema, detalhes, quadro } escolhe o que sai;
 *   a PLANTA sai no nível MÉDIO do padrão (tubo CHEIO na cor do sistema, conexão BRANCA com contorno —
 *   js/biminstnivel.js formas) sobre a arquitetura em meio-tom (paredes e louças do modelo);
 *   CORTES das paredes hidráulicas (vista da parede com tubos, pontos, alturas e cotas);
 *   DETALHES TÍPICOS (kit da bacia, caixa sifonada, caixa de inspeção, caixa de gordura, barrilete,
 *   reservatório); QUADRO DE MATERIAIS com o ícone da peça; coluna com LEGENDA, CONVENÇÕES, NOTAS,
 *   NORMAS, PENDÊNCIAS e o QR do portal da obra (se houver). O que não cabe na coluna vai para uma folha
 *   de NOTAS GERAIS (nada é cortado). A conferência de sobreposição confere rótulo × rótulo, rótulo ×
 *   cota e rótulo × tubo em toda folha.
 *
 * O jogo (docs/hidro/PADRAO-PRANCHA-HIDRO.md):
 *   HID-01…  PLANTAS por pavimento e sistema (AF, ES), 1:25–1:200 pela folha
 *   HID-nn   ISOMÉTRICOS (30°, sem escala, com cotas), um por ambiente/conjunto
 *   HID-nn   ESQUEMA VERTICAL (colunas de AF e tubos de queda com ventilação)
 *   HID-nn   DETALHES TÍPICOS (caixa de inspeção, de gordura, reservatório),
 *            com as cotas do catálogo (letras da ficha) quando há
 *
 * PADRÃO: papel, moldura e o CARIMBO RA vêm do js/prancha.js (o carimbo não
 * muda); letra, cota e tabela do desenho da casa (js/acopranchas.js Desenho);
 * os rótulos do isométrico e da planta passam pelo mesmo algoritmo de
 * afastamento (js/hidisometrico.js) e TODA folha sai com a conferência de
 * sobreposição de texto no fim (regra da RA).
 *
 * ⚠ NADA É INVENTADO: DN, vazão, declividade, altura e comprimento vêm do
 *   resultado/modelo; dimensão de catálogo sai nas LETRAS da ficha (a conferir);
 *   o que o cálculo não fechou (fixture, pendência) sai em VERMELHO na coluna.
 * Teste: node tools/test-hid-pranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* hid:fisica-inicio — GEOMETRIA DE DESENHO da prancha (mm de papel). Não é valor de norma. */
  var K2 = {
    calc: { casas: 2, casasUhc: 1, afasta: 1, noMinW: 40, noMaxW: 45 },   /* cálculo no isométrico: casas da pressão (mca), do UHC (inteiro quando exato) e o afastamento do rótulo de pressão em relação ao da cota */
    gapUn: 30, offCota: 6,
    escalas: [20, 25, 50, 75, 100, 125, 150, 200, 250, 300], formatosAuto: ["A3", "A2", "A1", "A0"], escalaAlvo: 100, escalaPlantaMin: 100,   /* (prancha de referência aprovada, 16/12/2026: plantas 1:100, detalhes e cortes 1:50; a escala MAIOR só quando o usuário escolhe; menor só se não couber) */
    titulo: 22, folgaFolha: 6,   /* faixa do título de vista embaixo do desenho (mm): círculo de 13 mm + escala de 5,6 mm (era 16 com o título pequeno) */
    /* TÍTULO DE VISTA no padrão da prancha de referência (16/12/2026, medido no PDF): círculo de 13 mm, número e nome com 8,5 mm, escala "1 : n" com 5,6 mm, tudo Arial REGULAR, linha fina na altura do centro do círculo */
    tituloVista: { kPapelMin: 0.55, r: 6.5, hNome: 8.5, hEsc: 5.6, folgaNome: 3.4, sobeNome: 1.3, desceEsc: 1.5, recuoEsc: 2.1, linhaMm: 0.09, kMin: 0.3, kCelula: 0.42, quebraNota: true, entrelinhaNota: 1.2 },
    chamadaFaixaM: 2.4,
    /* MARCA DA CHAMADA na planta (referência, 16/12/2026): limite de cantos arredondados em cinza #7F7F7F, INTERROMPIDO (traço longo + pontos = onde o detalhe é tirado),
       linha fina até o círculo de 12 mm com a divisória: nº do detalhe (4,25 mm) em cima, folha (2,86 mm) embaixo. mm de papel */
    marcaCh: { cor: "#7f7f7f", mm: 0.17, raio: 2.5, traco: "4.9 1.2 0.5 1.2 0.5 1.2", r: 6, hNum: 4.25, hFolha: 2.86, afasta: 5, linhaMm: 0.09 },   /* CHAMADA DE DETALHE: a faixa de altura (m) acima do nível da planta-mãe em que um aparelho conta como do detalhe (o pé-direito usual; não é norma) */
    /* ⚠ BALÃO DE COLUNA da prancha de referência (17/12/2026): círculo de 12,4 mm SEM preenchimento, linha fina pelo centro, nome (AF4, TQ1) em cima e "øDN" embaixo, 3,5 mm */
    balaoCol: { r: 6.2, h: 3.5, folgaTxt: 0.9, minLado: 0.6, hIso: 2.2 }, balaoItem: { min: 0.95, folga: 0.4 },
    /* ⚠ A COTA DO HIDRO É UMA SÓ (28/12/2026, pedido 233 do Rogério: "o estilo de cota tem que ficar o padrão, padrão para todo hidrossanitário, isso aí tá feio").
       Planta, elevação e isométrico saíam em vermelho com traço de 4,2 x 0,47 mm (medidos na prancha de referência de 16/12) e os cortes e detalhes em preto com traço fino: dois
       estilos no mesmo projeto. Vale o padrão RA de desenho: linha de 0,13 mm, traço oblíquo CURTO a 45°, tudo preto. O vermelho ficou só para o que não atende. */
    tiqueCota: { mm: 0.25, diag: 2.1 }, delimCota: { dentro: 2.5, fora: 1.5 },   /* o risco que marca onde a medida começa e termina: igual em todas as vistas (pedido 234) */
    marcaElev: { escMax: 50, r: 6, ponta: 4.2, abre: 0.8, afasta: 3, h: 2.85, linhaMm: 0.09 },   /* MARCA DE ELEVAÇÃO na planta (referência §9): círculo de 12 mm, nº/folha 2,85 mm, cunha cheia até 4,2 mm além do círculo */
    setaFluxo: { haste: 3.0, ponta: 3.0, larg: 1.0, afasta: 2.2 },   /* seta de escoamento da planta (referência §5): mm de papel; afasta = do eixo do tubo ao eixo da seta */
    simbLeg: { titulo: "SÍMBOLOS × CONTEÚDO", cab: ["CONTEÚDO", "SÍMBOLO"], alt: { coluna: 10, seta: 6, xn: 6.5 } },
    margemEsqRef: 25, dobra: { xs: [211, 341, 471, 656], faixa: 10, yDir: 297 },   /* moldura da referência: 25 mm à esquerda; dobra da A1 medida na referência (NBR 13142) */
    rPrumada: 1.6, hLetra: 2.5, hLetraPeq: 2.1, hRotPlanta: 2.5,   /* 05/12/2026: rótulo da PLANTA (era o hPeq 2,1 do isométrico: ~1,5 mm de maiúscula no PDF do Rogério) */
   
    pontosNoEsquema: 0.35, espacoColuna: 38, espacoColunaMin: 26, passoNivelMin: 4, bandaRes: 0.3, bandaResMax: 70, larguraCaixaEsq: 52,   /* banda da reservação no esquema vertical (fração da área, máx. mm) e largura de uma caixa desenhada (mm de papel) */
    stub: 9,
    notaLinha: 1.42, notaEntre: 0.7, blocoEntre: 3.5, tituloQuadro: 0.62, tituloEntre: 1.31,
    legLinha: 5.2, legSimbolo: 5, legTexto: 12,
    /* QUADRO DE LEGENDA (desenharLegenda): colunas em mm de papel, alturas em múltiplos da letra */
    legQuadro: { colSimb: 12, colSigla: 10, folga: 1.0, linhaMin: 5.0, cab: 1.9, grupo: 1.7, letraCab: 0.86, letraGrupo: 0.86, corCab: "#ffffff", corGrupo: "#ffffff" },   /* ⚠ 17/12/2026: a referência não tem cabeçalho cinza nem faixa de grupo (era #d3d8de / #eef1f4) */
    caixaIns: [80, 110], caixaGord: [90, 120], reserv: [150, 110],
    chamadaRota: { enc: 0.15, fracoes: [0.5, 0.25, 0.75], desvios: [2, 4, 8] }, catMax: 4, erroX: 10, erroY: 20, vazioY: 30, parEx: 5, parAviso: 3,
    pena: { AF: 0.35, AQ: 0.35, ES: 0.5, VE: 0.25, AP: 0.35, IN: 0.35, IND: 0.35, GAS: 0.35, simbolo: 0.25, cota: 0.13, fina: 0.18, tabela: 0.25, titulo: 0.35, moldura: 0.35, contexto: 0.13, parede: 0.25, eixo: 0.13 }, corParede: "#5b6167",   /* 29/12/2026: a linha da parede com pena própria, mais forte que o resto do fundo: a 0,13 em cinza claro a planta sumia no papel */
    /* ⚠ 16/12/2026: cores da legenda "Cores × Tipos de sistema" da prancha de referência aprovada pelo Rogério ("é o jeito que a gente vai parametrizar o nosso") — as mesmas em biminst.js, biminstnivel.js, bimcad.js e hidpranchas.js K2. Substitui a decisão de 29/10 (R01) de não usar as cores do padrão da referência. */
    regFoto_m: 0.06,   /* hid:ok meio corpo do registro com o volante (m), o que o rótulo não cobre na foto */
    tomConexao: 0.8,   /* 29/12/2026: era 0,6 — a peça quase preta saltava para a frente do tubo e do móvel (o Rogério: "parece que as conexões estão para a frente") */   /* hid:ok 28/12/2026 (o Rogério: "cinza-claro não dá para ler a peça"): a conexão sai na cor do sistema, um tom mais escura que o tubo (troca a conexão cinza de 23/12) */
    cor: { AF: "#0080FF", AQ: "#FF0000", ES: "#008000", VE: "#808080", AP: "#8080C0", IN: "#C62828", IND: "#6D4C41", GAS: "#E9E050" },
    corPeca: "#000000",
    /* ⚠ LEGENDA "CORES × TIPOS DE SISTEMA" e OBSERVAÇÕES da prancha de referência aprovada pelo Rogério (16/12/2026: "é o jeito que a gente vai parametrizar o nosso").
       As cores são as amostras vetoriais medidas no PDF; amostra cheia de 15 × 2,5 mm. As observações 1–4 são as da referência sem o nome da concessionária dela;
       a 5ª (pluvial absorvida pelo terreno) é do terreno daquela obra e NÃO entra: afirmaria algo que o modelo não sabe. */
    coresSis: { titulo: "CORES × TIPOS DE SISTEMA", cab: ["TIPO DE SISTEMA", "COR"], amostra: [15, 2.5], linhas: [["Água fria - Distribuição", "#0080FF"], ["Água fria - Válv. de descarga", "#FF8040"], ["Água fria - Extravasor", "#000080"],
      ["Água fria - Bombeamento", "#0080C0"], ["Água fria - Abastecimento", "#00FFFF"], ["Água quente - Distribuição", "#FF0000"], ["Esgoto", "#008000"], ["Esgoto - Gordura", "#808000"], ["Ventilação", "#808080"], ["Pluvial", "#8080C0"], ["Reuso", "#00FF00"], ["Irrigação", "#800040"]] },
    observacoes: ["REDES DE ÁGUAS PLUVIAIS NÃO DEVEM SER LIGADAS À REDE DE ESGOTO (E VICE-VERSA);", "A LIGAÇÃO DO RAMAL PREDIAL (ESGOTO E ÁGUA FRIA) DEVE SER FEITA EXCLUSIVAMENTE PELA CONCESSIONÁRIA DE ABASTECIMENTO DE ÁGUA E ESGOTAMENTO SANITÁRIO;",
      "A DECLIVIDADE MÍNIMA PARA AS REDES DE ESGOTO COM DIÂMETRO DE 40, 50 E 75 MM DEVE SER DE 2% E PARA 100 MM DEVE SER DE 1%;", "O LIVRE ACESSO AO HIDRÔMETRO PELA CONCESSIONÁRIA LOCAL DEVE SEMPRE SER RESPEITADO;"],   /* nome da peça (LV, BS, PIA, CS…) em vermelho, como na referência — o vermelho escuro K2.vermelho continua só para pendência */
    tracoVE: null, tracoCobertura: "4 1.5",   /* o raio de cobertura do hidrante continua tracejado (era o mesmo traço da ventilação) */   /* ventilação contínua, como na referência (era tracejada) */ tracoEixo: "9.6 1.6 0.4 1.6", vermelho: "#c00000",
    /* GERAR PRANCHAS (18/10/2026): arquitetura em meio-tom, contorno do tubo cheio, cortes, detalhes, quadro, QR */
    arq: { preench: "#ffffff", contorno: "#aaaaaa", louca: "#c0c0c0", mm: 0.13 }   /* 16/12/2026 (referência): parede só com o contorno #AAAAAA (o miolo branco = sem preenchimento no papel), louça clara #C0C0C0 */, contornoTubo: 0.09, contornoFrac: 0.12, tuboFinoMm: 1.0,
    escalasCorte: [50, 75, 100],   /* (prancha de referência aprovada, 16/12/2026: plantas 1:100, detalhes e cortes 1:50; a escala MAIOR só quando o usuário escolhe; menor só se não couber) */ cortePiso: 0.6, corteTopo: 0.3, faixaParede: 0.2, folgaCorte: 14, corteMinPontos: 1, corteMargemFaixa: 0.45, corteFaixaMin: 1.2,
    qr: 30, qrTexto: 2.5, qrRot: "PORTAL DA OBRA",
    /* QR POR FOLHA DE AMBIENTE (15/11/2026): link do portal + ?amb=<id do ambiente> (vários: separados por vírgula); o rótulo diz o que o QR abre */
    qrParam: "amb", qrSep: ",", qrRotAmb: "abrir no 3D", qrRotJunta: " e ", avisoSemPortal: "Sem portal da obra: o QR das folhas de ambiente não foi gerado - publique a placa/portal da obra e informe o link no campo \"QR do portal da obra\".", qrRotSep: " - ", qrReticencia: "...",
    seta: { c: 1.3, l: 0.45 },
    cotaTrecho: { offs: [3.6, -3.6, 5.8, -5.8], minPapel: 15, folgaTexto: 4, folga: 0.5, soltaExt: 1.2 },   /* cota dos trechos na planta geral, mm de papel: afastamentos tentados e trecho mínimo */
    /* ⚠ CORES DA REFERÊNCIA (17/12/2026 — o Rogério no HID-R00 (13): "as cores que estão saindo plotadas estão erradas"): a seta de fluxo é triângulo PRETO
       cheio, cota preta, arquitetura em linha #AAAAAA (PADRAO-PRANCHA-HID §5, §7, §10). Eram azul-marinho/vinho na seta, grafite na cota e #c8ccd1 na parede.
       A cor do SISTEMA fica só no tubo (K2.cor = legenda). tools/test-hid-pranchas-referencia2.js [10] reprova a volta. */
    isoRef: { minSeta: 6, seta: 1.3, corAF: "#000000", corAQ: "#000000", alemAmb: 0.6, corParede: "#aaaaaa", penaParede: 0.18, corL: "#6f757c", penaL: 0.25, tolPrumo: 0.01, minVert: 0.15, abaixoPiso: 0.05, minIntervalo: 0.05, mesmaAltura: 0.01, afasta: 4.5, tique: 0.75, corCota: "#000000", penaCota: 0.13, texto: 2.2, folgaNumero: 1.2, vizinhaM: 0.7, sobreTubo: 12, lados: [1, -1.9, 2, -2.9, 3, -3.9, 4, 5, -5, 6, 7] },
    pecaOp: 0.8,    /* 16/11/2026: UMA constante — opacidade do CORPO de conexão/registro/válvula na foto (0,75–0,85; contorno sempre sólido, tubo visível por baixo); a arquitetura segue translúcida */
    pisoOp: 0.08,   /* 15/11/2026: o piso da foto (planta e isométrico) quase branco e translúcido: nunca por cima da peça */
    tocoDoBalao: 6,   /* mm de papel: gruposRotulo */
    fotoPlanta: { abaixo: 0.8, acima: 0.15, teto: 2.6, pxMm: 12 },
    simbCx: { dist: 1.7, meio: 0.9, luva: 0.6, pena: 0.25, tolNo: 0.35, arco: 1.5, alturaArco: 1.8, sigla: "CT" },
    /* ELEVAÇÃO HID (15/11/2026, referência do Rogério "ELEVAÇÃO HID - WC 1:20"): título com o número no círculo e a escala embaixo; cadeias de cota em cm dos dois lados */
    /* o que a folha de cômodo sem as notas de execução precisa que as NOTAS GERAIS digam */
    notaFolhaAmbiente: "Nas folhas de ambiente os comprimentos são medidos na rede do modelo, em metros. A peça marcada com * fica acima do recorte do isométrico: está na tabela, não no desenho.",
    elev: { pena: 0.25, tolCx: 0.05, pernaMin: 0.3, mesmaPerna: 0.97, rPeca: 1.3, rFundo: 0.7,   /* linha do tubo (mm impresso, todos os DN); folga tubo x conexão (m); perna mínima e raios dos símbolos (mm de papel) · hid:ok */ quebra: 3,   /* meia altura e meia largura do símbolo de parede interrompida no topo da elevação (mm de papel) */  sobraTopoM: 0.25, alturaMinM: 1.2, sobraFundoM: 0.15, tituloK: 0.62, titulo: "ELEVAÇÃO HID", cotaV: 9, margemV: 3, folgaH: 5, folgaTit: 1.5, minTrecho: 4, alturaTit: 9.5 },
    esquema: { margem: 8, folgaChamada: 30, pena: 0.35, minRotulo: 9, no: 0.55, chamada: 16, d0: 2.2, penaChamada: 0.32, hachPasso: 1.1, alturaMin: 0.6, folgaTopo: 0.6 },
    /* LEGENDA - PONTOS HIDRÁULICOS (15/11/2026, folha de referência do Rogério): tabela PEÇA DE UTILIZAÇÃO x ABREVIATURA na coluna da legenda, só com as peças do modelo.
       linha = altura mínima da linha em múltiplos da letra; folga = respiro vertical; colSigla = largura da coluna da sigla (mm); as siglas são as MESMAS dos rótulos da folha */
    legTab: { titulo: "LEGENDA - PONTOS HIDRÁULICOS", cab: ["PEÇA DE UTILIZAÇÃO", "ABREVIATURA"], linha: 1.9, folga: 1.2, colSigla: 24, corCab: "#ffffff", corZebra: "#ffffff",
      pecas: [["BS", "BACIA SANITÁRIA"], ["BCA", "BACIA SANITÁRIA COM CAIXA ACOPLADA"], ["LV", "LAVATÓRIO"], ["MLR", "MÁQUINA DE LAVAR ROUPAS"], ["MLL", "MÁQUINA DE LAVAR LOUÇAS"],
        ["CH", "CHUVEIRO"], ["MIST", "MISTURADOR DE EMBUTIR"], ["DC", "DUCHA HIGIÊNICA"], ["PIA", "PIA"], ["TANQUE", "TANQUE"], ["MIC", "MICTÓRIO"], ["BI", "BIDÊ"], ["BH", "BANHEIRA DE HIDROMASSAGEM"], ["BEB", "BEBEDOURO"], ["TL", "TORNEIRA DE LIMPEZA"], ["TJ", "TORNEIRA DE JARDIM"],
        ["VD", "VÁLVULA DE DESCARGA"], ["RP", "REGISTRO DE PRESSÃO"], ["RG", "REGISTRO DE GAVETA"], ["RE", "REGISTRO DE ESFERA"], ["VR", "VÁLVULA DE RETENÇÃO"],
        ["CS", "CAIXA SIFONADA"], ["RS", "RALO SIFONADO"], ["RSE", "RALO SECO"], ["RL", "RALO LINEAR"]],
      acess: { registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" } },
    quadro: { linha: 7, icone: 5.5, grupo: 8, col: [11, 16, 0, 22, 12, 20], gap: 12, cab: 8, corCab: "#ffffff", corGrupo: "#ffffff", corZebra: "#ffffff",   /* 17/12/2026: sem barra escura nem zebra — linhas finas, como a referência */ letra: 2.6, letraMin: 2.5, folgaLarg: 1.04, pad: 3, descMax: 160, itemMin: 9, pecaFolga: 3.5 },
    /* 21/11/2026 (pranchas compactas, o Rogério: "só o que precisa"): obra pequena = até pavMax pavimento(s) com ambiente e ambMax ambientes molhados (sem a prancha única de isométricos);
       foraAmbMinM = o isométrico "fora dos ambientes" só sai com pelo menos esse tubo (m); esqLargMin/esqFolga/detLarg/gapMin/gapMax = a folha que junta esquema vertical, quadro e detalhes (mm de papel). Critério de apresentação RA, não é norma */
    compacta: { notasFolhas: 4, pavMax: 1, ambMax: 2, foraAmbMinM: 3, esqLargMin: 110, esqFolga: 36, esqAltMin: 120, esqKvMin: 20, detLarg: 125, gapMin: 10, gapMax: 40 },
    /* ENCHE A FOLHA (28/12/2026, o Rogério: um banheiro em A0 saía em 5 folhas quase vazias): escalas = as que o desenho em escala pode subir (só sobe, nunca desce);
       kMax/passos = o fator único do que é SEM ESCALA (quadro, detalhes, isométricos); acimaDaPlanta = degraus que o corte/elevação pode passar da planta da folha; vaoMax = maior respiro entre blocos (mm);
       celDet = menor célula de um detalhe típico depois de reduzida pelo fator (mm). Critério de apresentação RA, não é norma */
    enche: { ligado: true, escalas: [100, 75, 50, 25, 20, 10, 5], acimaDaPlanta: 2, passos: [1.8, 1.65, 1.5, 1.35, 1.25, 1.15, 1.08], kMax: 1.8, kMin: 1.08, penaMax: 0.8, vaoMax: 70, foraMutante: false /* CONTROLE NEGATIVO do tools/test-hid-pranchas-referencia2.js */, tol: 1.5, celDet: 115, ocupJunta: 0.55, sobraCresce: 0.45, refazW: [0.5, 0.65, 0.8], refazH: 0.6, ganhoIso: 1.4, miudo: 0.1, ganhoLivre: 1.05 },   /* hid:ok apresentação da folha (mm de papel e fatores) */
    detalhe: { hmMin: [185, 230], linhas: 2, colunas: 3, largReal: 236, linhaMin: 130, fotoMin: 15, notasLarg: 160, regCol: 88, regAlt: 72 }, barMax: 4, chamadaPlanta: 1.8,
    /* rodada 2: louça real (vinco em graus, quantização de vértice, lados do círculo), vistas agrupadas na folha (mm de papel) */
    /* LOUÇA SIMBÓLICA na planta (simboloLoucaPlanta): frações da envolvente da peça e segmentos de arco — desenho, não norma */
    passos: { inicio: 0.02, preparo: 0.25, fim: 0.92 },   /* gerarPassos: onde a barra está ao começar, ao terminar o preparo e ao começar o fechamento (apresentação) */
    loucaSimbolica: true, conexaoCorSistema: true, conexaoTom: [1.35, 0.55],   /* conexão na cor do sistema: [clareia o miolo, escurece o contorno] */
    loucaSimb: { lados: 40, ladosCanto: 6, canto: 0.12, cantoReto: 0.04, ralo: 0.06, raloMin: 0.015, caixaBacia: 0.3, espelhoBacia: 0.14, caixaLarg: 0.86, sobreCaixa: 0.04,
      abertura: 0.62, aberturaDesloc: 0.04, concha: 0.72, cubaCentro: 0.58, cubaLarg: 0.72, cubaProf: 0.58, torneira: 0.13, aba: 0.1, abaBanheira: 0.09, cubaPia: 0.5, raloPos: 0.55,
      frisos: 4, frisoFaixa: 0.45, crivoMin: 0.06 },
    vinco: 40, quant: 10000, ladosCirc: 16, folgaVista: 4, folgaRotulos: 20, entreVistas: 10, corteFracW: 0.62, corteFracH: 0.55, folgaRotulo: 0.9,
    folgaAmb: 0.12, recuoFrente: 0.01, ambFolga: 1.0, ambTol: 0.06,
    ambFolgaBim: 0.5, ambMeiaParede: 0.08, ambPontaM: 0.5,   /* a caixa do ambiente pode passar isto do contorno do cômodo desenhado; além disso é cortada nele, mais meia parede */
    ambExterno: { areaM2: 40, nivelM: 0.6 },   /* aparelho fora de todo cômodo desenhado: caixa de paredes maior que isto (o lote) ou aberta num lado = área externa */
    ladoParede: { dentroM: 0.06, passoM: 0.05, minM: 0.25, juntaM: 0.5, donoM: 0.6, noM: 0.05, embutidoM: 0.02 },   /* qual cômodo encosta em cada trecho da parede: sonda 6 cm para dentro, de 5 em 5 cm; cantos e paredes de travessia (até 50 cm) não abrem trecho novo */
    /* 05/12/2026 (caderno HID-R00 do Rogério: "muita visibilidade, isso aí não tá bom"): a planta do pavimento inteiro a 1:50 deixava o banheiro com 45 mm
       de papel. Quando a rede ocupa menos de fracMax da área do pavimento, a planta sai AMPLIADA (a rede + os ambientes que ela toca + folga) e o
       pavimento inteiro vai numa PLANTA-CHAVE pequena ao lado, com o retângulo da ampliação. cfg.ampliacao = false volta ao pavimento inteiro. */
    amp: { folga: 0.5, borda: 0.35, fracMax: 0.35, minLado: 1.5, escalasChave: [100, 125, 150, 200, 250, 300, 400, 500], fracW: 0.42, fracH: 0.5, corChave: "#c0392b", preenchChave: "#c9cdd2" }, aciCinza: 8, letraDxf: 0.7,
    limpeza: { tuboMinM: 0.5, plantaTuboMinM: 1.0, tolLadoParede: 0.02 },
    /* o tubo em pé e o cômodo (tubosDoComodo), em m: sobra que não muda de andar, menor pedaço que conta, distância até a parede do cômodo, até onde o shaft ao lado ainda é dele, encosto de dois tubos
       e o vão de um registro entre dois pedaços da mesma coluna */
    tuboPe: { sobraM: 0.3, minM: 0.1, paredeM: 0.35, shaftM: 0.6, noM: 0.05, vaoM: 0.35 },
    /* ETAPA 2 (17/11/2026): câmera automática, mosaico, auditor de folha como GATE. ocupMin = fração do papel (área útil) abaixo da qual a folha é "quase vazia" e vira mosaico;
       ocultoMax = fração do tubo do isométrico que pode ficar oculto (recorte da frente, outro tubo na frente, louça na frente); critério de apresentação RA, não é norma */
    auto: { ocupMin: 0.25, ocupJunta: 0.6, ocupVazia: 0.05, mosaicoMax: 6, ocultoMax: 0.30, passo: 0.1, maxAmostras: 40, noRaio: 0.15, pesoLouca: 0.5, faixaParede: 0.35, acimaPiso: 0.05, pesoFrente: 2, empate: 0.005, ordem: ["SE", "SO", "NE", "NO"], recorteCasaMax: 0.65, gap: 8, tituloCel: 7, kCelulaMin: 14, kParMin: 9, quadroLinhaMin: 5.5 },   /* 17/11/2026: folha só sai com conteúdo (m de tubo); o corte da parede é POR LADO */
    conferir: { erroCalc: "ERRO DE CÁLCULO PENDENTE", auditoria: "AUDITORIA: " },   /* só para a TELA (folha.naoLiberado e avisos): nunca vai escrito na folha, decisão do RT da RA de 23/12/2026 */
    /* perspectiva isométrica por ambiente: folgas (m), faixa da legenda, margens e limites (mm de papel) */
    duasParedes: { paralela: 0.02, passo: 0.1, tubo: 0.25, vao: 0.25, louca: 0.6, pesoLouca: 0.2, minTubo: 0.5 },   // hid:ok faixas em m junto da face (tubo, vão, louça) e o mínimo de tubo para a lateral contar
    perspFundo: 0.3, perspTopo: 0.25, perspTerminal: 1.5, perspBuscaParede: 3, perspBuscaDentro: 0.4, perspCobreParede: 0.3, perspAlturaMinParede: 1.5, perspOd: 1.3, perspFrente: 0.001, perspPeca: 0.06, perspLegenda: 30, perspMargem: 6, perspKMax: 90,
    cfTolInc: 0.25, cfDedup: 1.0, cfTolCaixa: 0.015,   /* hid:ok CF na prancha: só muda de declividade acima de 0,25 ponto percentual; a mesma cota a menos de 1 m de outra não se repete (desenho da anotação) */
    escalaTela: 50,   /* hid:ok escala (1:N) da vista da tela quando ela não diz (o mesmo padrão do js/bimanot.js) */
    tolVista: 0.05,   /* hid:ok tolerância (m) entre a cota do pavimento e a do nível da tela */
    perspGrade: 5, fov3d: 50, minContorno: 3, iso3d: [0.55, 0.5, 0.55], perspAlfa: 0.35, perspAlfaLouca: 0.5,   /* louça branca a ~50 %: o tubo atrás dela aparece (medido na referência: alfa 0,51–0,55) */ perspAltura: 2.8, perspAlturaMax: 3.2, perspMin: 0.3, perspVertMin: 0.4, perspD0: 1.2, perspNivel: 1.4,
    /* CONJUNTO "ISOMÉTRICOS (PRANCHA ÚNICA)" (15/11/2026, referência do Rogério: prancha com vários isométricos numerados e título embaixo com linha):
       grade colunas x linhas de células (mm de papel); o ISO - GERAL ocupa geral x geral células (canto superior esquerdo); faixa = altura do título embaixo da vista;
       alcance = raio (m) em volta da caixa d'água onde os tubos entram na vista; caixaMeia = meia-largura (m) da caixa quando a família não traz o diâmetro */
    /* reserv.acimaPiso: a caixa com a base mais alta que uma porta sobre o piso está na laje de cima, não no cômodo */
    isos: { formato: "A0", formatos: ["A0", "A1"], colunas: 4, linhas: 4, geral: 2, gap: 8, faixa: 14, circulo: 4.6, margem: 3, kMax: 140, alcance: 1.5, caixaMeia: 1.0, fracTitulo: 0.92, penaTitulo: 0.16 }, reserv: { acimaPiso: 2.1, escJunta: 25, rotProj: "PROJ. ", corProj: "#8a9096", escalas: [25, 50, 100], barAlcance: 3.0, alcances: [3.0, 2.0, 1.2, 0.6, 0.45], folga: 0.3, margemParede: 0.2, quebraPos: 0.25, alcance: 2.5, epsRaio: 1e-9, tolPav: 0.05, tolTubo: 0.3, folgaFoto: 0.15, altFoto: 1.0, pad: 14, minPoli: 3, cotaOff: 8, cotaPasso: 2, cotaPassos: 10, cotaLivre: 2.5, cordas: 24, fracTit: 0.76, fracEsc: 1.3, folgaTit: 2.6, padraoEsq: [1.0, 1.0], escalaMax: 100, barMargem: 0.5, tolConector: 0.15, colPasso: 16, colPassoMin: 9, colDesce: 9, barDesce: 5, boiaRaio: 1.4, ladoBoia: 5, regRaio: 1.6, limiteRotulo: 18,
      apoioMax: 30, laje: 3, alaje: 6, parede: 1.6, tampa: 1.6, topoFolga: 3, nivel: 0.75, beiral: 1, respiro: 2, stub: 6, colet: 4, entreTxt: 3, cotaTxt: 6, cotaFolga: 8, extIni: 1, extFim: 1.5, extFolgaTxt: 1.2, quebra: 1.2, alimFrac: 0.1, consFrac: 0.12, extrFrac: 0.2, limpFrac: 0.12, entre: 12,
      rotSemLig: "SEM LIGAÇÃO", rotInter: "INTERLIGAÇÃO COM ", rotInterJunta: " E ", interDesce: 1.6, rotAlim: "AF-ALIMENTAÇÃO", rotCons: "AF-CONSUMO", rotExtr: "EXTRAVASOR E LIMPEZA", rotApoiada: "BASE APOIADA NA LAJE", rotDesce: "DESCEM ATÉ A SAÍDA LIVRE", parte: { alim: "alimentacao", cons: "saida", extr: "extravasor", limp: "limpeza" },
      reAlim: /^entrada|alimenta/i, reCons: /^sa[ií]da|consumo/i, reExtr: /extrav/i, reLimp: /limp/i }
  };
  /* FOLHA DA PISCINA (17/11/2026): perspectiva isométrica própria, separada da água fria. Cores PRÓPRIAS dos sistemas da piscina (nenhuma é a de AF, ES ou VE:
     o test-hid-pranchas-piscina confere a distância entre elas); siglas e nomes curtos das famílias hid-pisc-*; geometria de desenho (mm de papel, m do modelo). */
  var PSC = {
    sis: ["pisc_succao", "pisc_retorno", "pisc_hidro", "pisc_aquec", "pisc_dreno", "pisc_reposicao"],
    cor: { pisc_succao: "#C2185B", pisc_retorno: "#E65100", pisc_hidro: "#455A64", pisc_aquec: "#F06292", pisc_dreno: "#827717", pisc_reposicao: "#00695C" },
    sigla: { pisc_succao: "SUC", pisc_retorno: "RET", pisc_hidro: "HM", pisc_aquec: "AQP", pisc_dreno: "DRN", pisc_reposicao: "REP" },
    nome: { pisc_succao: "Sucção (ralo de fundo, coadeira, aspiração)", pisc_retorno: "Recalque e retorno (bomba, filtro, retornos)", pisc_hidro: "Hidromassagem", pisc_aquec: "Aquecimento", pisc_dreno: "Descarte e drenagem", pisc_reposicao: "Reposição de água" },
    camada: { pisc_succao: "HID-PSC-SUC-TUBO", pisc_retorno: "HID-PSC-RET-TUBO", pisc_hidro: "HID-PSC-HM-TUBO", pisc_aquec: "HID-PSC-AQP-TUBO", pisc_dreno: "HID-PSC-DRN-TUBO", pisc_reposicao: "HID-PSC-REP-TUBO" },
    fam: { "hid-pisc-filtro": ["FT", "Filtro"], "hid-pisc-bomba": ["MB", "Motobomba"], "hid-pisc-bomba-hidro": ["MH", "Motobomba da hidromassagem"], "hid-pisc-bomba-aquec": ["MQ", "Motobomba do aquecimento"],
      "hid-pisc-casa-maquinas": ["CM", "Casa de máquinas"], "hid-pisc-skimmer": ["CO", "Coadeira (skimmer)"], "hid-pisc-ralo": ["RF", "Ralo de fundo"], "hid-pisc-registro": ["RE", "Registro de esfera"],
      "hid-pisc-derivacao": ["DV", "Derivação do aquecimento"], "hid-pisc-caixa-descarte": ["CD", "Caixa do descarte"], "hid-pisc-caixa-descarte-esgoto": ["CD", "Caixa do descarte"], "hid-pisc-poco-drenagem": ["PD", "Poço de drenagem"],
      "hid-pisc-reposicao": ["BR", "Bica de reposição"], "hid-pisc-retorno": ["RT", "Retorno"], "hid-pisc-aspiracao": ["AS", "Aspiração"], "hid-pisc-succao-hidro": ["SH", "Sucção da hidro"], "hid-pisc-hidro": ["HI", "Bocal de hidromassagem"],
      "hid-pisc-refletor": ["IL", "Refletor"], "hid-pisc-quadro": ["QC", "Quadro de comando"], "hid-pisc-bomba-calor": ["BC", "Bomba de calor"], "hid-pisc-coletor": ["CS", "Coletor solar"], "hid-pisc-emergencia": ["BE", "Botão de emergência"], "hid-pisc-acionador": ["AC", "Acionador pneumático"] },
    ang: 30, minRot: 0.4, margem: 24, margemX: 34, kMax: 120, linhaLeg: 5, folgaLeg: 8, vistaDir: [0.5774, 0.5774, 0.5774], tolNo: 0.02, tolParalelo: 0.02, rConexao: 0.5, caixaConexao: 0.7, alfaAgua: 0.3, corAgua: "#039BE5", corFundo: "#5f6b73",
    extraMin: 1, extraDist: 3, margemCasa: 0.3, densoFam: 5, densoTubo: 10, painelW: 0.30, painelH: 0.50, painelMg: 10, kMaxDet: 160, agrupaMm: 14
  };
  /* hid:fisica-fim */

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function HI() { return dep("HidIsometrico", "./hidisometrico.js"); }
  function PERF() { return dep("HidPerfil", "./hidperfil.js"); }
  function AN() { return dep("HidPranchasAnalista", "./hidpranchasanalista.js"); }   /* V10 (P13): nós críticos, UHC por TQ, quadro de pressões, rede externa */
  function apiAN() { return { larg: larg, detReal: DETREAL(), perfil: PERF, ferr: ferrDetReal, quebrar: function (t, h, w) { return AP().quebrar(t, h, w); }, h: 2.5, titulo: K2.titulo, enche: K2.enche.ligado ? K2.enche : null, afastar: HI().afastar, desenhar: desenhar }; }   /* hid:ok letra da tabela (mm de papel, a do quadro de materiais) */
  /* F4 da noite de 01/12/2026: o nome da prumada é UM só em todo o sistema (js/hidprumadas.js). O nome que o usuário deu passa por cima do automático
     (colunas de AF, ix.tq) e ix.prum leva o nome das prumadas que o cálculo não nomeia (AQ, TV, AP). Sem o motor, fica o nome de sempre. */
  function nomesPrumadas(modelo, colunas, ix) { try { var HP = dep("HidPrumadas", "./hidprumadas.js"); if (HP && HP.aplicarNomes) HP.aplicarNomes(modelo && modelo.estado, colunas, ix); } catch (eN) { /* nome automático */ } }
  /* a coluna que muda de DN no caminho leva os dois no balão, de cima para baixo ("ø50/40"), igual em todas as folhas; null = um DN só */
  function dnsColuna(ix, id) { var f = ix && ix.faixas && ix.faixas[id], HP = f && dep("HidPrumadas", "./hidprumadas.js"); return HP && HP.textoFaixas ? HP.textoFaixas(f) : null; }
  function mudaDN(ix) { return !!(ix && ix.faixas && Object.keys(ix.faixas).length); }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function CAT() { return dep("HidCatalogo", "./hidcatalogo.js"); }
  /* PADRÃO DE APRESENTAÇÃO DE INSTALAÇÕES (js/biminstpadrao.js): cor, pena e traço de cada sistema; legenda e rótulo */
  function MEM() { return dep("HidMemorial", "./hidmemorial.js") || {}; }
  /* rótulo do DN no desenho (F8, 28/10/2026): o trecho com DN definido mostra SÓ o DN; sem DN nenhum, "DN a confirmar". Nunca "(sem cálculo)". */
  function dnRotulo(t, inf, vertical) {
    var dn = inf && inf.dn != null ? inf.dn : t.dn, PDr = PAD();
    if (dn == null) return "DN a confirmar";
    return PDr ? PDr.rotuloTrecho({ sistema: t.sistema, dn: dn, vertical: vertical !== false }) : "DN " + dn;
  }
  /* pressão disponível no ponto de utilização, em mca (2 casas, vírgula): "Pm 3,25 mca / Pju 3,24 mca". Só com número do RESULTADO do dimensionamento. */
  /* ⚠ MÍNIMO, MÁXIMO E COR DE CADA EQUIPAMENTO (28/12/2026, pedido do Rogério): quem julga é o js/hidpressaocores.js, o mesmo da pressão em cores no 3D. Uma régua só: a prancha nunca
     pinta de verde o que a tela pinta de vermelho. → { pontos: { "agua_fria|<famInst>": { pmin, pmax, cor } }, regs: { <id>: cor }, redeMin, estMax } ou null */
  function limitesDePressao(resultado, modelo, rede) {
    var C = dep("HidPressaoCores", "./hidpressaocores.js"), S = (resultado && resultado.sistemas) || {}, o = { pontos: {}, regs: {}, redeMin: null, estMax: null }, tem = false; if (!C || !C.mapa) return null;
    ["agua_fria", "agua_quente"].forEach(function (s) {
      if (!S[s] || !arr(S[s].pontos).length) return; var m = null; try { m = C.mapa(S[s], modelo.estado, modelo.avaliarFam, rede); } catch (e) { m = null; } if (!m) return; tem = true;
      arr(m.pontos).forEach(function (p) { o.pontos[s + "|" + p.famInst] = { pmin: p.pmin, pmax: p.pmax, cor: p.cor }; });
      Object.keys(m.trechos).forEach(function (id) { if (!o.regs[id]) o.regs[id] = m.trechos[id]; }); if (s === "agua_fria") { o.redeMin = m.limites.redeMin; o.estMax = m.limites.estMax; }
    });
    return tem ? o : null;
  }
  function textoPressao(ix, famInst) {
    var o = ix && ix.pontoAF && ix.pontoAF[famInst], H = dep("HidHidraulica", "./hidhidraulica.js");
    if (!o || o.pj_kpa == null || !H || !H.kpaParaM) return null;
    var pj = H.kpaParaM(o.pj_kpa), pm = o.pm_kpa == null ? null : H.kpaParaM(o.pm_kpa);
    return (pm == null ? "" : "Pm " + br(pm, K2.calc.casas) + " mca / ") + "Pju " + br(pj, K2.calc.casas) + " mca";
  }
  function PAD() { var p = dep("BimInstPadrao", "./biminstpadrao.js"); return p && p.pronto && p.pronto() ? p : null; }
  function PDF() { return dep("SvgPdf", "./svgpdf.js"); }
  function EDT() { return dep("HidPranchasEdit", "./hidpranchasedit.js"); }   /* ETAPA 3: o ajuste manual por vista (câmera, crop, o que se esconde, viewport, rótulos) */
  function NIV() { return dep("BimInstNivel", "./biminstnivel.js"); }
  function GEO() { return dep("BimInstGeo", "./biminstgeo.js"); }
  function KIT() { return dep("HidKitDados", "./hidkitdados.js"); }
  function PEC() { return dep("HidPecas", "./hidpecas.js"); }
  function QUA() { return dep("HidQuadro", "./hidquadro.js"); }
  function DXF() { return dep("BimDxf", "./bimdxf.js"); }
  function QRL() {
    if (global.qrcode) return global.qrcode;
    if (typeof require === "function") { try { return require("./vendor/qrcode.min.js"); } catch (e) { /* ausente */ } }
    return null;
  }

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function dois(k) { return k < 10 ? "0" + k : String(k); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }   // hid:ok formatação decimal
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  function larg(s, h) { var A = AP(); return A && A.largTexto ? A.largTexto(s, h) : txt(s).length * h * HI().K.larg; }

  var NOME_SIS = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)" };
  var SIGLA = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
  /* a camada de tubo de cada sistema do padrão (a ventilação vai no desenho do esgoto) */
  var CAMADA_SIS = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
  /* ⚠ PADRÃO DE ESCRITÓRIO (15/12/2026): a folha hidro usa Arial, a fonte das famílias de anotação
     dos modelos de projeto do mercado. A RomanS/ISOCPEUR (cara de desenho de CAD) continua só no estrutural (js/acopranchas.js). */
  var FONTE = "Arial, Helvetica, sans-serif";

  /* ------------------------------------------------------------ ESTILO (camadas HID-* sobre o estilo da casa) */
  /* ⚠ TÍTULO DE VISTA DE REFERÊNCIA (15/12/2026): bolinha com o número da vista na folha, o nome em maiúsculas SOBRE uma linha grossa que se estende e a
     escala embaixo (padrões de escritório BR). Antes: só o texto, cara de desenho de CAD.
     tituloVistaRv(D, x, y, titulo, sub, numero): sub = a linha da escala, como veio (os testes e o conferidor da folha leem o "ESC 1:n").
     numero: omitido = o próximo da folha; false = sem bolinha (título de TABELA, que na referência é o cabeçalho do schedule, não um viewport).
     Devolve a altura ocupada, como o tituloVista da casa. */
  function escalaRv(sub) { var m = /ESC\s*1\s*:\s*(\d+)/.exec(txt(sub)); return m ? "1 : " + m[1] : txt(sub); }   /* "ESC 1:50 - nível ALTO" → "1 : 50", como a referência; sem escala, o texto como veio */   /* o texto da escala/subtítulo fica como o gerador escreveu ("ESC 1:50 - ...", a fonte da norma): só o desenho do título mudou */
  /* ⚠ 17/12/2026: a LARGURA que o título da vista ocupa de verdade (círculo + nome a 8,5 mm). Os blocos eram medidos com a letra de título antiga
     (menor): o título não cabia, encolhia para a largura do bloco e cada vista saía com um tamanho de título (a planta de água menor que a de esgoto) */
  /* ⚠ medido pela letra que SAI (Arial, larguraNota), 25/12/2026: pela RomanS a linha do título passava ~36 mm do nome e o bloco de cada planta ficava 20 % mais largo que o desenho — duas plantas
     que cabiam lado a lado iam para folhas diferentes */
  function largTitRv(tit, g) { var KT = K2.tituloVista; return (2 * KT.r + KT.folgaNome + larguraNota(txt(tit), KT.hNome) + 4) * kTitPapel(g); }   // hid:ok folga do título no papel (mm)
  /* ⚠ o título de 8,5 mm foi medido na A1 da referência: na A2/A3 ele ocupava metade da largura da planta e as plantas de água e de esgoto não
     cabiam lado a lado. O título acompanha o papel (largura / 841, mínimo K2.tituloVista.kPapelMin) e é o MESMO em todas as vistas da folha */
  function kTitPapel(g) { var w = g && g.papel && g.papel.w; return w > 0 ? Math.max(K2.tituloVista.kPapelMin, Math.min(1, w / 841)) : 1; }
  /* largura da nota: a Helvetica do PDF (SvgPdf.largura, a mesma da edição) quando carregada; o larg (AcoPranchas, 28-42 % maior) só sem ela */
  function larguraNota(s, h) { var P = null; try { P = PDF(); } catch (e) { P = null; } return P && P.largura ? P.largura(s, h) : larg(s, h); }
  /* quebra o subtítulo/nota em linhas para caber em wMax mm (0 = sem limite: uma linha); o texto não muda (as linhas, unidas por espaço, dão o original).
     Prefere quebrar depois de " - "; "(...)", a letra solta ("m") e as preposições (de/da/do/em/e/a) não se separam da palavra vizinha.
     ⚠ NÃO há regra de última linha: hoje ela nunca fica com palavra curta sozinha só porque a última peça da nota é a citação "(NBR 8160, Tabelas 3 e 4)" inteira. */
  function quebrarNota(t, h, wMax) {
    if (!(wMax > 0) || larguraNota(t, h) <= wMax) return [t];
    var at = [], pend = "";
    (t.match(/\([^)]*\)\S*|\S+/g) || []).forEach(function (w) { if (at.length && w.length <= 1 && w !== "-" && !/^[ea]$/i.test(w) && at[at.length - 1] !== "-") at[at.length - 1] += " " + w; else at.push(w); });
    /* ⚠ a cola de preposições vai a no MÁXIMO 2 seguidas ("e da"): uma cadeia só de preposições virava um átomo de 166 mm; com 3+ seguidas a 3ª abre outro átomo */
    at = at.reduce(function (o, w) { if (pend) { if (pend.indexOf(" ") >= 0 && /^(de|da|do|em|e|a)$/i.test(w)) { o.push(pend); } else w = pend + " " + w; pend = ""; } if (/(^| )(de|da|do|em|e|a)$/i.test(w)) pend = w; else o.push(w); return o; }, []).concat(pend ? [pend] : []);
    var lin = [], cur = [];
    function junta(v) { return v.join(" "); }
    at.forEach(function (w) {
      if (cur.length && larguraNota(junta(cur.concat([w])), h) > wMax) {
        var j = cur.lastIndexOf("-");
        if (j > 0 && j < cur.length - 1) { lin.push(junta(cur.slice(0, j + 1))); cur = cur.slice(j + 1); } else { lin.push(junta(cur)); cur = []; }
      }
      cur.push(w);
    });
    if (cur.length) lin.push(junta(cur));
    return lin;
  }
  /* linhas EXTRAS que a nota ocupa abaixo da primeira (mm de papel), para quem reserva a faixa do título: mesma conta do tituloVistaRv */
  function alturaExtraNota(D, sub, wReg) {
    var KT = K2.tituloVista, e = escalaRv(sub); if (!e || KT.quebraNota === false || !(wReg > 0)) return 0;
    var k = Math.max((D._tituloK || 1) * (D._kFolha || 1), KT.kMin), he = KT.hEsc * k, xe = 2 * KT.r * k + (KT.folgaNome + KT.recuoEsc) * k;
    return (quebrarNota(e, he, wReg - xe).length - 1) * he * KT.entrelinhaNota;
  }
  function tituloVistaRv(D, x, y, titulo, a5, a6) {
    var T = D.E.T, semBola = a5 === false, sub = semBola ? a6 : a5, numero = semBola ? null : a6;
    if (!semBola && numero == null) { D._nVistaRv = (D._nVistaRv || 0) + 1; numero = D._nVistaRv; }
    /* ⚠ o tamanho da referência (8,5 mm) é o da vista grande; onde a vista é estreita (célula do mosaico, elevação lado a lado) quem chama põe
       D._tituloK (fração) e/ou D._tituloMaxW (mm): o título ENCOLHE inteiro, na mesma proporção, para não invadir a vista vizinha */
    var KT = K2.tituloVista, esc0 = escalaRv(sub), k = (D._tituloK || 1) * (D._kFolha || 1);
    if (D._tituloMaxW > 0) { var wT = (semBola ? 0 : 2 * KT.r + KT.folgaNome) + Math.max(larguraNota(titulo, KT.hNome), esc0 ? larguraNota(esc0, KT.hEsc) + KT.recuoEsc : 0); if (wT * k > D._tituloMaxW) k = D._tituloMaxW / wT; }
    k = Math.max(k, KT.kMin);
    /* o NOME (8,5 mm, base 1,3 mm acima da linha) sobe além do topo do círculo: o centro desce o bastante para nada passar acima de y — quem chama reserva a faixa a partir de y */
    var r = KT.r * k, yc = y + Math.max(r, (KT.sobeNome + 0.76 * KT.hNome) * k) + 0.4, xx = semBola ? x : x + 2 * r + KT.folgaNome * k, ht = KT.hNome * k, he = Math.max(KT.hEsc * k, 1.8);   // hid:ok 1,8 mm: menor texto legível no A1 impresso — a escala sob o título encolhido saía com 1,7
    if (!semBola) { D.circ(x + r, yc, r, "HID-TITULO-FINO"); D.texto(x + r, yc, String(numero), ht, { al: "C", meio: true, attr: ' data-detalhe="' + numero + '"' }); }
    textoArial(D, xx, yc - KT.sobeNome * k, titulo, ht, { attr: ' data-titulo="1"' }, true);
    /* a nota quebra ANTES de a linha fina ser traçada: a linha acompanha a maior linha da nota (sem quebra, a conta de sempre) */
    var xe = xx + KT.recuoEsc * k, linhasE = esc0 ? quebrarNota(esc0, he, KT.quebraNota !== false && D._escMaxW > 0 ? D._escMaxW - (xe - x) : 0) : [],
      wNota = Math.max.apply(null, [0].concat(linhasE.map(function (ln) { return larguraNota(ln, he); })));   /* a mesma medida da quebra (Helvetica) */
    var lw = Math.max(larguraNota(titulo, ht), wNota) + 4;   // hid:ok folga do título no papel (mm)
    D.linha(semBola ? x : x + 2 * r, yc, xx + lw, yc, "HID-TITULO-FINO");
    /* ⚠ data-esc-titulo guarda o texto do gerador ("ESC 1:50 - AMPLIAÇÃO"): é ele que as conferências de escala leem; na folha sai só "1 : 50" */
    if (esc0) {
      /* ⚠ D._escMaxW (mm, a largura da região do título): a nota comprida (ex.: "SEM ESCALA - níveis em m - UHC: ... (NBR 8160, Tabelas 3 e 4)") quebra em linhas na palavra, sem mudar o texto;
         sem ela (todas as outras vistas) o subtítulo segue em uma linha só. Na folha esquema+quadro a nota corria por cima do subtítulo do QUADRO DE MATERIAIS (m28, 18/12/2026) */
      linhasE.forEach(function (ln, i) { textoArial(D, xe, yc + he + KT.desceEsc * k + i * he * KT.entrelinhaNota, ln, he, i ? { attr: ' data-esc-linha="1"' } : { attr: ' data-esc-titulo="' + txt(sub).replace(/"/g, "") + '"' }, true); });
    }
    return 2 * r + 2.2;
  }
  /* ⚠ MOLDURA DA PRANCHA DE REFERÊNCIA (17/12/2026): margem ESQUERDA de 25 mm (NBR 10068, a do arquivamento) — o Padrão RA do js/prancha.js usa 20 mm
     e vale para as outras disciplinas, que não mudam; só a folha hidro recua os 5 mm (moldura e área de desenho; carimbo e coluna ficam onde estão, à direita). */
  function geoHid(P, formato) {
    var g = P.geometria(formato, "paisagem", "RA"), d = K2.margemEsqRef - g.moldura.x; if (!(d > 0)) return g;
    g.moldura = { x: g.moldura.x + d, y: g.moldura.y, w: g.moldura.w - d, h: g.moldura.h }; g.area = { x: g.area.x + d, y: g.area.y, w: g.area.w - d, h: g.area.h }; return g;
  }
  /* MARCAS DE DOBRA (NBR 13142) — só na A1, com as posições medidas na prancha de referência (traço de 0,085 mm fora da moldura); nos outros formatos não há medida e nada é desenhado */
  function marcasDobra(Fd, g) {
    var W = g.papel.w, H = g.papel.h, MD = K2.dobra; if (Math.abs(W - 841) > 1 || Math.abs(H - 594) > 1) return 0;
    MD.xs.forEach(function (x) { Fd.linha(x, 0, x, MD.faixa, "HID-TITULO-FINO"); Fd.linha(x, H - MD.faixa, x, H, "HID-TITULO-FINO"); });
    Fd.linha(W - MD.faixa, MD.yDir, W, MD.yDir, "HID-TITULO-FINO"); return MD.xs.length * 2 + 1;
  }
  function estilo() {
    var A = AP(), E = A.estilo(), P = K2.pena;
    function cam(nome, mm, cor, dash) { E.camadas[nome] = { mm: mm, dash: dash || null, cor: cor || "#000" }; }
    cam("HID-AF-TUBO", P.AF, K2.cor.AF); cam("HID-AQ-TUBO", P.AQ, K2.cor.AQ); cam("HID-ES-TUBO", P.ES, K2.cor.ES);
    cam("HID-VE-TUBO", P.VE, K2.cor.VE, K2.tracoVE);
    cam("HID-AF-ABAST-TUBO", P.AF, corDaFuncao("Água fria - Abastecimento")); cam("HID-AF-EXTR-TUBO", P.AF, corDaFuncao("Água fria - Extravasor"));   /* a planta do reservatório pinta cada ligação pela função, como o quadro de cores diz */ cam("HID-AP-TUBO", P.AP, K2.cor.AP); cam("HID-IN-TUBO", P.IN, K2.cor.IN); cam("HID-IND-TUBO", P.IND, K2.cor.IND); cam("HID-GAS-TUBO", P.GAS, K2.cor.GAS); cam("HID-IN-COBERTURA", P.fina, K2.cor.IN, K2.tracoCobertura);
    /* ⚠ SUPERADO em 16/12/2026 — as cores agora são as da prancha de referência (K2.cor). Histórico: R01 (29/10/2026): a COR, a pena e o traço de cada sistema eram os do PADRÃO RA de hidráulica v1.0 (K2.cor / K2.pena acima: ES marrom, VE marrom claro,
       AP verde…). O modelo de projeto padrão (js/biminstpadraodados.js: ES verde, VE cinza, AP lilás) pintava as pranchas da R00 com as cores trocadas e não manda mais aqui. */
    cam("HID-SIMBOLO", P.simbolo); cam("HID-COTA", P.cota); cam("HID-TEXTO", P.fina); cam("HID-EIXO", P.eixo, "#000", K2.tracoEixo);
    cam("HID-CONTEXTO", P.contexto, "#7f7f7f"); cam("HID-PAREDE", P.parede, K2.corParede); cam("HID-TABELA", P.tabela); cam("HID-TITULO", P.titulo); cam("HID-TITULO-FINO", K2.tituloVista.linhaMm); cam("HID-MOLDURA", P.moldura);
    cam("HID-PEND", P.simbolo, K2.vermelho, "3 1.5");
    /* a CHAMADA (linha do rótulo até o tubo) e o contorno fino da conexão/caixa no nível médio: camadas próprias — a
       conferência de sobreposição olha a COTA de verdade, não a chamada que encosta no próprio texto */
    cam("HID-CHAMADA", P.cota); cam("HID-CONEXAO", P.cota); cam("HID-LOUCA", P.cota, K2.arq.louca);
    PSC.sis.forEach(function (s) { cam(PSC.camada[s], P.AF, PSC.cor[s]); });   /* piscina: tubo na cor PRÓPRIA do sistema (nada de AF/ES/VE) */
    cam("HID-PSC-NA", P.cota, PSC.corAgua, "3 1.5"); cam("HID-PSC-FUNDO", P.contexto, PSC.corFundo, "1.5 1.5"); cam("HID-PSC-DET", P.cota, "#000", "4 1.5");
    /* a tabela e o título de vista da casa usam estes nomes */
    /* ⚠ TIQUE DA COTA (17/12/2026, prancha de referência §10): traço a 45° GROSSO, 0,47 mm, 4,2 mm na diagonal (era 2,2 mm na pena fina) */
    cam("HID-TIQUE", K2.tiqueCota.mm); E.tique = { L: K2.tiqueCota.diag / 2, camada: "HID-TIQUE" }; E.delimCota = K2.delimCota;
    E.camadas["MET-TABELA"] = E.camadas["HID-TABELA"]; E.camadas["MET-TITULO"] = E.camadas["HID-TITULO"]; E.camadas["MET-FINA"] = E.camadas["HID-COTA"];
    return E;
  }

  /* hid:fisica-inicio — diagramação (geometria de desenho em mm, índices de caixa/ponto): nenhum valor de norma; DN, vazão e declividade vêm sempre do RESULTADO */
  /* ------------------------------------------------------------ desenhar as primitivas (isométrico/planta) */
  /* o BALÃO DA COLUNA (círculo + divisória + nome em cima / øDN embaixo) é registrado inteiro: se cair em cima de título, cota ou outro texto, o fim da folha move o balão com a chamada dele
     (resolverRotulos). O texto sozinho não anda: ficaria fora do círculo. */
  function balaoColuna(D, t, ox, oy, lim, chs) {
    var BC = K2.balaoCol, rr = t.rBox, g = { x: (t.box[0] + t.box[2]) / 2 + ox, y: (t.box[1] + t.box[3]) / 2 + oy, r: rr, s: D.s.length, tb: D.tb.length, cx: D.caixas ? D.caixas.length : 0, sg: D.sg.length, ch: chs || [],
      an: t.an ? [t.an[0] + ox, t.an[1] + oy] : null, trecho: t.trecho, lim: lim ? { x0: lim.x0 + ox, y0: lim.y0 + oy, x1: lim.x1 + ox, y1: lim.y1 + oy } : null };
    g.poe = function (x, y) {
      /* fundo branco antes do contorno: no isométrico a parede atravessava a sigla (o data-cam é o que o editor usa para manter o raio no papel) */
      D.add('<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(rr) + '" fill="#fff" stroke="none" data-cam="HID-TITULO-FINO"/>');
      D.circ(x, y, rr, "HID-TITULO-FINO"); D.linha(x - rr, y, x + rr, y, "HID-TITULO-FINO");
      D.texto(x, y - BC.folgaTxt, t.s, t.h, { al: "C", attr: ' data-rotulo="coluna"' });
      if (t.sub) D.texto(x, y + BC.folgaTxt + t.h * 0.72, t.sub, t.h, { al: "C", attr: ' data-rotulo="coluna-dn"' });
    };
    g.poe(g.x, g.y);
    g.s1 = D.s.length; g.tb1 = D.tb.length; g.cx1 = D.caixas ? D.caixas.length : 0; g.sg1 = D.sg.length;
    (D._grp = D._grp || []).push(g);
  }
  /* o que cada folha desenhou, por id de trecho (folhas[i].trechos): é a prova de que nenhum tubo some do conjunto quando um quadro deixa de sair */
  function marcarVistos(D, trs) { var v = D._vistos || (D._vistos = {}); arr(trs).forEach(function (t) { var id = t && typeof t === "object" ? t.id : t; if (id != null) v[id] = 1; }); }
  function desenhar(D, prim, ox, oy, chk) {
    var chCol = {};   /* as linhas de chamada dos balões de coluna, pelo trecho: andam com o balão */
    var chRot = {};   /* e as dos demais rótulos, pelo trecho e pelo tipo: o rótulo que o posicionador muda de lugar leva a chamada junto */
    arr(prim.linhas).forEach(function (l) {
      if (chk && l.tipo === "tubo") chk.tubos.push([l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy]);
      else if (chk && l.tipo === "cota") chk.cotas.push([l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy]);
      if (l.tipo === "tubo") marcarVistos(D, [l.trecho]);
      if (l.oculto) return;
      /* ⚠ NA ELEVAÇÃO O TUBO É LINHA FINA, IGUAL PARA TODOS OS DN (28/12/2026, o Rogério: "a linha está querendo simular o diâmetro do tubo; deixa bem fininha, só um desenho esquemático").
         Substitui a faixa na largura do DN (17/12). O diâmetro fica no texto e a conexão no símbolo da legenda. */
      if (l.fino) {
        var cF = (D.E && D.E.camadas && D.E.camadas[l.camada]) || {};
        D.sg.push([l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy]);
        D.add('<line x1="' + n(l.x1 + ox) + '" y1="' + n(l.y1 + oy) + '" x2="' + n(l.x2 + ox) + '" y2="' + n(l.y2 + oy) + '" stroke="' + (cF.cor || "#000") + '" stroke-width="' + n(K2.elev.pena) + '"' + (cF.dash ? ' stroke-dasharray="' + cF.dash + '"' : "") + ' data-cam="' + l.camada + '" data-trecho="' + esc(l.trecho) + '" data-fino="1"/>');
        return;
      }
      if (l.tipo === "chamada" && l.rot === "coluna") (chCol[l.trecho] = chCol[l.trecho] || []).push({ s: D.s.length, sg: D.sg.length });
      else if (l.tipo === "chamada" && l.rot !== "codigo") (chRot[l.trecho + "|" + (l.rot || "")] = chRot[l.trecho + "|" + (l.rot || "")] || []).push({ s: D.s.length, sg: D.sg.length });
      D.linha(l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy, l.tipo === "chamada" ? "HID-CHAMADA" : l.camada, ' data-trecho="' + esc(l.trecho) + '"');
      /* SETA NA PONTA DA CHAMADA DO BALÃO (14/11/2026 — o Rogério, folha 08: "deixa uma setinha apontando certinho para onde é cada
         coisa, do jeito que ficou ainda pode dar confusão"). (x1,y1) é a âncora = a peça; a seta cheia encosta nela. */
      if (l.tipo === "chamada" && l.rot === "codigo" && !l.semSeta) {
        var dxs = l.x2 - l.x1, dys = l.y2 - l.y1, Ls = Math.hypot(dxs, dys);
        if (Ls > K2.seta.c * 1.5) { var ux = dxs / Ls, uy = dys / Ls, ax = l.x1 + ox, ay = l.y1 + oy, bx = ax + ux * K2.seta.c, by = ay + uy * K2.seta.c;
          D.cheio([[ax, ay], [bx - uy * K2.seta.l, by + ux * K2.seta.l], [bx + uy * K2.seta.l, by - ux * K2.seta.l]], "#000"); }
      }
    });
    arr(prim.cotas).forEach(function (q) { D.cota(q.x1 + ox, q.y1 + oy, q.x2 + ox, q.y2 + oy, q.off, q.s, { h: D.E.T.cota, leituraNorma: true }); });
    var segTubo = arr(prim.linhas).filter(function (l) { return l.tipo === "tubo" && !l.oculto; }).map(function (l) { return [l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy]; });
    arr(prim.simbolos).forEach(function (s) {
      var x = s.x + ox, y = s.y + oy;
      if (chk && s.tipo !== "obst" && s.tipo !== "seta" && s.tipo !== "no" && s.r > 0) (chk.pecas = chk.pecas || []).push([x - s.r, y - s.r, x + s.r, y + s.r]);   /* a PEÇA como obstáculo fixo do posicionador */
      if (s.desenhado && (s.tipo === "caixa" || s.tipo === "prumada")) return;
      if (s.tipo === "conexao") { simbElevacao(D, s, x, y); return; }
      if (s.tipo === "pecaElev") { var rp = s.r; D.ret(x - rp, y - rp, 2 * rp, 2 * rp, "HID-SIMBOLO"); if (!/terminal/.test(s.peca)) D.circ(x, y, rp * 0.6, "HID-SIMBOLO"); return; }   /* hid:ok o círculo da grelha dentro do quadro da caixa */
      if (s.tipo === "transposicao") { var pnT = segTubo.length ? pernasNo(segTubo, x, y, K2.simbCx.tolNo) : []; simbCx(D, "curva_transposicao", x, y, pnT.length ? pnT : [[1, 0]]); return; }
      if ((s.tipo === "joelho" || s.tipo === "te") && segTubo.length) { var pn = pernasNo(segTubo, x, y, K2.simbCx.tolNo); if (pn.length >= 2) { simbCx(D, s.tipo === "te" ? (pn.length >= 4 ? "cruzeta" : "te") : "joelho", x, y, pn); return; } }
      if (s.tipo === "joelho" || s.tipo === "ponto" || s.tipo === "balao" || s.tipo === "prumada") D.circ(x, y, s.r, "HID-SIMBOLO");
      else if (s.tipo === "te" || s.tipo === "no") D.ponto(x, y, s.r, "#000");   /* "no": a derivação do isométrico geral */
      else if (s.tipo === "caixa") D.ret(x - s.r, y - s.r, 2 * s.r, 2 * s.r, "HID-SIMBOLO");
      else if (s.tipo === "registro" && s.ac) { var pr = segTubo.length ? pernasNo(segTubo, x, y, s.r * 1.5) : []; simbReg(D, s.ac, x, y, s.r, pr[0] || [1, 0]); }
      else if (s.tipo === "seta" && s.pts) { if (s.haste) D.linha(s.haste[0] + ox, s.haste[1] + oy, s.haste[2] + ox, s.haste[3] + oy, "HID-TITULO-FINO"); D.cheio(s.pts.map(function (p) { return [p[0] + ox, p[1] + oy]; }), "#000"); }
    });
    /* ⚠ O NOME NÃO SAI DO CÍRCULO DELE (25/12/2026, casa de referência: "AF-1" e "SR-13" escritos ao lado de um balão vazio): o posicionador via o próprio balão como peça no caminho e
       empurrava o nome para fora. O texto que mora num círculo (balão do isométrico, do esquema e da coluna) fica onde o afastar já o pôs livre; os outros rótulos é que desviam dele. */
    var noBalao = {}; arr(prim.simbolos).forEach(function (s) { if (s.tipo === "balao") noBalao[txt(s.id) + "|" + txt(s.trecho)] = 1; });
    /* 26/12/2026 (HID-08): o rótulo que muda de lugar puxava a chamada do lugar onde o TEXTO estava; a linha curta não chegava ao tubo ("AF ø20" com um risquinho solto). O rótulo de um trecho
       aponta para o ponto do tubo dele mais perto do texto; o que já tem chamada própria fica como está. */
    var tubDe = {}, temCh = {}; arr(prim.linhas).forEach(function (l) { if (l.trecho == null) return; if (l.tipo === "tubo" && !l.oculto) (tubDe[l.trecho] = tubDe[l.trecho] || []).push(l); else if (l.tipo === "chamada") temCh[l.trecho + "|" + (l.rot || "")] = 1; });
    function alvoDe(t) {
      var L = tubDe[t.trecho]; if (temCh[t.trecho + "|" + (t.tipo || "")] || temCh[t.trecho + "|"]) return t.alvo ? [t.alvo[0] + ox, t.alvo[1] + oy] : undefined;   /* a ponta da chamada que já existe: mudado o texto, a nova sai da peça */
      if (!L) return t.alvo ? [t.alvo[0] + ox, t.alvo[1] + oy] : undefined;   /* 27/12/2026: no isométrico o tubo não está nas linhas do desenho; vale o ponto que o afastar escolheu (a chamada saía do lugar onde o texto estava: um risco solto) */
      var w = larg(t.s, t.h), al = t.al || "C", cx = al === "C" ? t.x : (al === "D" ? t.x - w / 2 : t.x + w / 2), cy = t.y - 0.36 * t.h, m = null;
      L.forEach(function (l) { var dx = l.x2 - l.x1, dy = l.y2 - l.y1, L2 = dx * dx + dy * dy, k = L2 ? Math.max(0, Math.min(1, ((cx - l.x1) * dx + (cy - l.y1) * dy) / L2)) : 0, x = l.x1 + dx * k, y = l.y1 + dy * k, d = Math.hypot(cx - x, cy - y); if (!m || d < m.d) m = { d: d, x: x, y: y }; });
      return [m.x + ox, m.y + oy];
    }
    arr(prim.textos).forEach(function (t) {
      if (t.tipo === "coluna" && t.rBox > 0 && t.box) { balaoColuna(D, t, ox, oy, prim.lim, chCol[t.trecho]); return; }
      if (t.linhas && t.linhas.length > 1) {   /* rótulo de várias linhas (ver "NÓ CRÍTICO EM LINHAS"): uma <text> por linha, a 1ª na posição do afastar */
        /* t.folhaDe (isométrico geral): "SUÍTE 2 / VER FOLHA ~0". O número da folha só existe no fim (resolverFolhasChamada, a mesma troca da chamada de detalhe), pelo cômodo e pelo grupo
           de sistemas do desenho. As duas linhas não vão ao posicionador: ele move cada linha sozinha e separaria o nome do cômodo do número da folha. */
        var KIl = HI().K, chF = t.folhaDe ? txt(t.folhaDe) + "|" + (arr(prim.sistemas).indexOf("esgoto") >= 0 ? "esgoto" : "agua") : null, ulL = t.linhas.length - 1;
        if (chF) CH_FOLHA.push({ id: txt(t.folhaDe), nome: txt(t.linhas[0]).toUpperCase() });
        t.linhas.forEach(function (l0, il) { D.texto(t.x + ox, t.y + oy + il * t.h * KIl.entreLinhas, l0, t.h, { al: t.al || "C", evitar: !chF, attr: ' data-rotulo="' + esc(t.tipo) + '"' + (il ? ' data-cont="1"' : "") + (chF && il === ulL ? ' data-chamada-folha="' + esc(chF) + '"' : "") }); });   /* data-cont: linha de continuação (quem lê o SVG remonta o rótulo inteiro) */
        return;
      }
      D.texto(t.x + ox, t.y + oy, t.s, t.h, { al: t.al || "C", evitar: !t.fixo && !noBalao[txt(t.s) + "|" + txt(t.trecho)], alvo: alvoDe(t), lider: chRot[t.trecho + "|" + (t.tipo || "")], cor: t.tipo === "aparelho" || t.tipo === "produto" ? K2.corPeca : undefined, attr: ' data-rotulo="' + esc(t.tipo) + '"' });
    });   /* R02: a CHAMADA da peça especial em itálico, como na referência */
  }

  /* SÍMBOLO DE CONEXÃO EM LINHA ÚNICA (14/11/2026 — o Rogério: "o joelho você colocou uma bolinha; tem que ser a legenda de
     conexões do jeito que é o correto"). Convenção usual dos projetos de instalação: o TRAÇO DE BOLSA atravessando cada perna junto
     ao nó — joelho/curva com um traço em cada perna (a curva com o arco), tê e junção com um traço em cada uma das 3 pernas,
     cruzeta nas 4, luva com dois traços, redução com o triângulo, cap com a ponta cheia. pernas = direções unitárias no papel
     (do nó para fora). A legenda desenha o MESMO símbolo (simboloLeg "cx:*"). */
  function simbCx(D, tipo, x, y, pernas, cor) {
    var KS = K2.simbCx, cam = "HID-SIMBOLO";
    function traco(d, dist, meio) { var px = x + d[0] * dist, py = y + d[1] * dist, nx = -d[1] * (meio || KS.meio), ny = d[0] * (meio || KS.meio); D.add('<line x1="' + n(px - nx) + '" y1="' + n(py - ny) + '" x2="' + n(px + nx) + '" y2="' + n(py + ny) + '" stroke="' + (cor || "#000") + '" stroke-width="' + n(KS.pena) + '" data-cam="' + cam + '"/>'); }
    tipo = txt(tipo);
    if (/^curva_transposicao/.test(tipo)) {   /* arco SOBRE o tubo (o cruzado passa por baixo), com um traço de bolsa em cada ponta */
      var dt = pernas[0] || [1, 0], nxT = -dt[1], nyT = dt[0]; if (nyT > 0) { nxT = -nxT; nyT = -nyT; }
      var aT = KS.arco, hT = KS.alturaArco;
      traco(dt, aT); traco([-dt[0], -dt[1]], aT);
      D.add('<path d="M' + n(x - dt[0] * aT) + " " + n(y - dt[1] * aT) + " Q" + n(x + nxT * hT * 2) + " " + n(y + nyT * hT * 2) + " " + n(x + dt[0] * aT) + " " + n(y + dt[1] * aT) + '" fill="none" stroke="' + (cor || "#000") + '" stroke-width="' + n(KS.pena) + '" data-cam="' + cam + '"/>');
      return;
    }
    if (/^luva|uniao|luva_correr/.test(tipo)) { var d0 = pernas[0] || [1, 0]; traco(d0, KS.luva); traco([-d0[0], -d0[1]], KS.luva); return; }
    if (/^reducao|^bucha/.test(tipo)) { var dr = pernas[0] || [1, 0], m = KS.meio; D.add('<polygon points="' + n(x + dr[0] * m * 1.4) + "," + n(y + dr[1] * m * 1.4) + " " + n(x - dr[1] * m) + "," + n(y + dr[0] * m) + " " + n(x + dr[1] * m) + "," + n(y - dr[0] * m) + '" fill="none" stroke="' + (cor || "#000") + '" stroke-width="' + n(KS.pena) + '" data-cam="' + cam + '"/>'); return; }
    if (/^cap|tampao|plug/.test(tipo)) { var dc = pernas[0] || [1, 0], mc = KS.meio; D.add('<polygon points="' + n(x - dc[0] * mc * 1.2) + "," + n(y - dc[1] * mc * 1.2) + " " + n(x - dc[1] * mc) + "," + n(y + dc[0] * mc) + " " + n(x + dc[1] * mc) + "," + n(y - dc[0] * mc) + '" fill="' + (cor || "#000") + '" stroke="none" data-cam="' + cam + '"/>'); return; }
    pernas.forEach(function (d) { traco(d, KS.dist); });
    if (/^curva/.test(tipo) && pernas.length >= 2) {
      var a1 = pernas[0], a2 = pernas[1], r = KS.dist * 0.75;
      D.add('<path d="M' + n(x + a1[0] * r) + " " + n(y + a1[1] * r) + " Q" + n(x) + " " + n(y) + " " + n(x + a2[0] * r) + " " + n(y + a2[1] * r) + '" fill="none" stroke="' + (cor || "#000") + '" stroke-width="' + n(KS.pena) + '" data-cam="' + cam + '"/>');
    }
  }
  /* REGISTRO EM LINHA ÚNICA, o MESMO da legenda: duas cunhas opostas no eixo do tubo (d) + haste; gaveta com a travessa, pressão com o volante */
  function simbReg(D, ac, x, y, r, d) {
    var nx = -d[1], ny = d[0]; if (ny > 0) { nx = -nx; ny = -ny; }   /* haste para CIMA no papel */
    D.poli([[x - d[0] * r + nx * r, y - d[1] * r + ny * r], [x + d[0] * r - nx * r, y + d[1] * r - ny * r], [x + d[0] * r + nx * r, y + d[1] * r + ny * r], [x - d[0] * r - nx * r, y - d[1] * r - ny * r]], "HID-SIMBOLO", true);
    var hx = x + nx * r * 1.8, hy = y + ny * r * 1.8; D.linha(x, y, hx, hy, "HID-SIMBOLO");
    if (/pressao/.test(String(ac))) D.circ(x + nx * r * 2.3, y + ny * r * 2.3, r * 0.5, "HID-SIMBOLO");
    else D.linha(hx - d[0] * r * 0.7, hy - d[1] * r * 0.7, hx + d[0] * r * 0.7, hy + d[1] * r * 0.7, "HID-SIMBOLO");
  }
  /* as pernas de um nó no papel: as linhas de tubo que encostam nele */
  function pernasNo(segs, x, y, tol) {
    var out = [];
    segs.forEach(function (sg) {
      [[sg[0], sg[1], sg[2], sg[3]], [sg[2], sg[3], sg[0], sg[1]]].forEach(function (q) {
        if (Math.abs(q[0] - x) <= tol && Math.abs(q[1] - y) <= tol) { var dx = q[2] - q[0], dy = q[3] - q[1], L = Math.hypot(dx, dy); if (L > 1e-6 && !out.some(function (o) { return o[0] * dx / L + o[1] * dy / L > 0.995; })) out.push([dx / L, dy / L]); }
      });
    });
    return out;
  }
  /* ------------------------------------------------------------ PLANTA por pavimento e sistema */
  function trechosDoPav(rede, sis, pv) {
    return arr(rede.trechos).filter(function (t) {
      if (!(t.sistema === sis || (sis === "esgoto" && t.sistema === "ventilacao"))) return false;
      /* a faixa do pavimento começa ABAIXO do piso (o ramal de esgoto no rebaixo da laje; no térreo, tudo o que está
         enterrado) e acaba abaixo do piso de cima — pv.base/pv.sup vêm do gerar(); sem eles, a faixa antiga (cota → topo) */
      var lo = Math.min(t.p1.y, t.p2.y), hi = Math.max(t.p1.y, t.p2.y), tol = HI().K.tolPiso_m, b0 = pv.base != null ? pv.base : pv.cota, b1 = pv.sup != null ? pv.sup : pv.topo;
      /* ⚠ 17/12/2026 (PDF 11 do Rogério): a faixa que desce cortePiso abaixo do piso de cima é do ESGOTO (ramal no rebaixo da laje do andar de
         cima). Na ÁGUA (sob pressão) o que está no forro do andar de baixo — a espera do barrilete, o chuveiro a 2,20 m — é desse andar: com a
         faixa do esgoto, o chuveiro e a espera saíam numa "PLANTA DE ÁGUA FRIA - COBERTURA" quase vazia e sumiam da planta do térreo. */
      if (!/^(esgoto|ventilacao|pluvial)$/.test(sis)) { if (pv.base != null && isFinite(pv.base)) b0 = pv.cota; if (pv.sup != null && isFinite(pv.sup)) b1 = pv.topo; }
      if (t.vertical) return hi > b0 + tol && lo < b1 - tol;
      var m = (t.p1.y + t.p2.y) / 2;
      return m >= b0 - tol && m < b1 - tol;
    });
  }
  /* UM rótulo por CORRIDA: trechos horizontais ligados ponta a ponta, do mesmo sistema e do mesmo DN (o do cálculo), levam o
     rótulo só no mais longo — antes cada pedaço curto entre duas conexões repetia "ø20" e a planta virava sopa de letras.
     Uma inclinação diferente (esgoto) separa a corrida: o "i=" de cada uma continua escrito. */
  function gruposRotulo(trs, ix, KI, fix, balao) {
    var hz = trs.filter(function (t) { return !t.vertical; }), pai = {}, out = {};
    function dnDe(t) { var inf = (ix[t.sistema] || {})[t.id]; return String(inf && inf.dn != null ? inf.dn : t.dn); }
    /* o trecho com declividade ABAIXO da mínima tem rótulo próprio sempre (é instrução de correção) */
    function corrigir(t) { var inf = (ix[t.sistema] || {})[t.id]; return !!(inf && inf.declividadeMin_pct != null && inf.declividade_pct != null && inf.declividadeMin_pct > inf.declividade_pct && br(inf.declividadeMin_pct, 1) !== br(inf.declividade_pct, 1)); }
    function raiz(x) { while (pai[x] !== x) { pai[x] = pai[pai[x]]; x = pai[x]; } return x; }
    hz.forEach(function (t) { pai[t.id] = t.id; });
    function perto(p, q) { return Math.abs(p.x - q.x) < KI.tolNo_m && Math.abs(p.z - q.z) < KI.tolNo_m; }
    for (var i = 0; i < hz.length; i++) for (var j = i + 1; j < hz.length; j++) {
      var a = hz[i], b = hz[j];
      if (a.sistema !== b.sistema || dnDe(a) !== dnDe(b)) continue;
      if (perto(a.p1, b.p1) || perto(a.p1, b.p2) || perto(a.p2, b.p1) || perto(a.p2, b.p2)) pai[raiz(a.id)] = raiz(b.id);
    }
    var melhor = {};
    hz.forEach(function (t) { var r = raiz(t.id), L = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)); if (!melhor[r] || L > melhor[r].L) melhor[r] = { id: t.id, L: L }; });
    var comFix = {}; if (fix) hz.forEach(function (t) { if (fix[t.id]) comFix[raiz(t.id)] = true; });   /* F5: a corrida que tem etiqueta posta na tela não leva o rótulo automático */
    Object.keys(melhor).forEach(function (r) { if (!comFix[r]) out[melhor[r].id] = true; });
    /* ⚠ O TOCO QUE O BALÃO JÁ DIZ (27/12/2026, HID-01): os 10 cm que saem da prumada até a bacia levavam um "ø20" próprio, com chamada de 25 mm atravessando o banheiro, ao lado do balão
       "SR-4 ø20" da mesma prumada. Corrida de água menor que balao.mm no papel, ligada a uma coluna com balão e do mesmo DN: quem diz o DN é o balão. */
    if (balao) Object.keys(melhor).forEach(function (r) {
      var id = melhor[r].id, dela = hz.filter(function (t) { return raiz(t.id) === r; }), soma = dela.reduce(function (q, t) { return q + Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z); }, 0);
      if (!out[id] || !/^agua/.test(dela[0].sistema) || soma * balao.s >= balao.mm) return;
      if (trs.some(function (v) { return v.vertical && v.sistema === dela[0].sistema && dnDe(v) === dnDe(dela[0]) && balao.nome(v) && dela.some(function (t) { return perto(t.p1, v.p1) || perto(t.p2, v.p1); }); })) delete out[id];
    });
    hz.forEach(function (t) { if (corrigir(t)) out[t.id] = true; });
    return out;
  }
  function plantaPrim(rede, ix, sis, trs, pavs, s, o) {
    o = o || {};
    var H = HI(), KI = H.K, L = [], S = [], T = [], seg = [], pend = [], avisos = [], nomeAp = typeof o.nome === "function" ? o.nome : function (f) { return f; };
    var ids = {}; trs.forEach(function (t) { ids[t.id] = 1; });
    function pp(p) { return [p.x * s, p.z * s]; }
    var fixos = o.etiquetas || {}, tq = ix.tq, cols = o.colunas || {}, rotular = gruposRotulo(trs, ix, KI, fixos, o.semBalaoCol ? null : { s: s, mm: K2.tocoDoBalao, nome: function (v) { return (ix.prum && ix.prum[v.id]) || (cols[v.id] && cols[v.id].nome); } });
    arr(o.segExtra).forEach(function (q) { seg.push(q); });
    arr(o.obstaculos).forEach(function (b, i) { S.push({ tipo: "obst", x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, r: 0, camada: "HID-SIMBOLO", box: b, id: "obst" + i, desenhado: true }); });
    trs.forEach(function (t) {
      var sg = H.SIGLA_SISTEMA[t.sistema] || "AF", inf = (ix[t.sistema] || {})[t.id], a = pp(t.p1), b = pp(t.p2);
      /* revisão F7 A4/M7 (também na planta): DN sem cálculo marcado; declividade reprovada mostra a mínima */
      var semCalc = !inf || inf.dn == null || inf.status === "pendente";
      /* PADRÃO DE APRESENTAÇÃO: o DN no formato do rótulo de tubo do padrão ("ø100"); a inclinação segue abaixo, com a conferência do cálculo */
      var PDr = PAD(), dn = inf && inf.dn != null ? inf.dn : t.dn, partes = [dnRotulo(t, inf, true)];
      void semCalc; void PDr; void dn;
      if ((t.sistema === "esgoto" || t.sistema === "pluvial") && !t.vertical && inf && inf.declividade_pct != null) {
        /* ⚠ só pede correção quando a diferença APARECE no número escrito: 1,97 % (a cota arredondada ao décimo de milímetro) saía "i ≥ 2,0% (modelo 2,0%: corrigir)" */
        if (inf.declividadeMin_pct != null && inf.declividadeMin_pct > inf.declividade_pct && br(inf.declividadeMin_pct, 1) !== br(inf.declividade_pct, 1)) partes.push("i ≥ " + br(inf.declividadeMin_pct, 1) + "% (modelo " + br(inf.declividade_pct, 1) + "%: corrigir)");
        else partes.push("i=" + br(inf.declividade_pct, 1) + "%");
      }
      if (!inf) avisos.push("Trecho " + t.id + ": sem resultado de cálculo; DN do modelo na planta.");
      if (t.vertical) {
        var nome = (ix.prum && ix.prum[t.id]) || tq[t.id] || (cols[t.id] ? cols[t.id].nome : "");
        /* no MÉDIO a prumada é o círculo do DE (formasPlanta); a subida/descida curta até um ponto não leva rótulo na planta
           (a altura e o DN dela estão no isométrico e no corte da parede) — só a coluna AF-n e o tubo de queda TQ-n */
        S.push({ tipo: "prumada", x: a[0], y: a[1], r: K2.rPrumada, camada: "HID-SIMBOLO", box: [a[0] - K2.rPrumada, a[1] - K2.rPrumada, a[0] + K2.rPrumada, a[1] + K2.rPrumada], id: t.id, desenhado: !!o.medio });
        if (o.medio && !nome) return;
        /* ⚠ O SUB-RAMAL É DA FOLHA DO CÔMODO (27/12/2026, planta 1:50 de um banheiro: cinco balões de 12 mm para um cômodo de 2 x 3 m, dois deles sem chegar à descida deles). A mesma regra do
           isométrico geral: na planta do pavimento só a COLUNA leva balão; o SR-n sai na planta ampliada, com a altura e a peça que ele alimenta. Sem a folha do cômodo, ele continua aqui */
        if (o.semSub && /^SR-/.test(nome) && o.semSub(t.p1)) return;
        var fxC = nome ? dnsColuna(ix, t.id) : null; if (fxC && partes[0]) partes[0] = partes[0].replace(/\d+/, fxC);
        var sPr = (nome ? nome + "  " : "") + partes.join("  ");
        if (pend.some(function (q) { return (q.tipo === "dn" || q.tipo === "coluna") && (q.sPr || q.s) === sPr && q.anchors && q.anchors[0] && Math.hypot(q.anchors[0][0] - a[0], q.anchors[0][1] - a[1]) < 30; })) return;   /* 05/12/2026: o mesmo rótulo a menos de 30 mm não repete */
        /* a COLUNA nomeada sai no balão da referência (nome / øDN); a subida sem nome segue no texto corrido */
        /* ⚠ 17/12/2026 (PDF do Rogério: "TV-4 ø50" e "TV-4 ø40" lado a lado): os dois pedaços verticais da MESMA coluna com DN diferente davam dois
           balões. Um balão por coluna perto do mesmo ponto, com o MAIOR DN (o da coluna; o menor é o ramal que chega nela) */
        var dnDe = function (s) { var m = /ø\s*(\d+)/.exec(s || ""); return m ? +m[1] : 0; };
        var jaCol = nome && !o.semBalaoCol ? pend.filter(function (q) { return q.tipo === "coluna" && q.s === nome && q.anchors && q.anchors[0] && Math.hypot(q.anchors[0][0] - a[0], q.anchors[0][1] - a[1]) < 30; })[0] : null;
        if (jaCol) { if (dnDe(partes.join(" ")) > dnDe(jaCol.sub)) { jaCol.sub = partes.join("  "); jaCol.rBox = Math.max(jaCol.rBox, larg(jaCol.sub, K2.balaoCol.h) / 2 + K2.balaoCol.minLado); } return; }
        if (nome && !o.semBalaoCol) { var BC = K2.balaoCol, subC = partes.join("  "), rC = Math.max(BC.r, larg(nome, BC.h) / 2 + BC.minLado, larg(subC, BC.h) / 2 + BC.minLado); pend.push({ s: nome, sub: subC, sPr: sPr, h: BC.h, tipo: "coluna", rBox: rC, camada: "HID-TEXTO", trecho: t.id, anchors: [a], prio: 2, d0: K2.rPrumada + 0.6 }); return; }
        pend.push({ s: sPr, h: K2.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: [a], prio: 2, d0: K2.rPrumada + 0.6 });
        return;
      }
      /* no nível MÉDIO o tubo é o polígono cheio (formasPlanta); a linha fica só como obstáculo dos rótulos */
      L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-" + sg + "-TUBO", tipo: "tubo", trecho: t.id, oculto: !!o.medio });
      seg.push([a[0], a[1], b[0], b[1]]);
      var an = KI.ancoras.map(function (f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; });
      var d0b = o.medio && typeof o.deTubo === "function" ? o.deTubo(t) / 1000 * s / 2 + K2.folgaRotulo : null;   /* a folga começa na borda do tubo cheio */
      if (fixos[t.id]) {
        /* ETIQUETA POSTA NA PLANTA DA TELA (F5): o texto e o lugar dela (âncora do tubo + deslocamento) no lugar do rótulo automático; vira obstáculo dos outros rótulos */
        var fe = fixos[t.id], fh = K2.hRotPlanta, fw = H.largTexto(fe.s, fh), fb = fh * KI.caixaAlt, fbox = [fe.x - fw / 2, fe.y - fb / 2, fe.x + fw / 2, fe.y + fb / 2];
        S.push({ tipo: "obst", x: fe.x, y: fe.y, r: 0, camada: "HID-SIMBOLO", box: fbox, id: "etq-" + t.id, desenhado: true });
        T.push({ s: fe.s, x: fe.x, y: fbox[1] + fh * KI.base, h: fh, al: "C", camada: "HID-TEXTO", tipo: "dn", trecho: t.id, box: fbox, etiqueta: true });
        if (fe.ch || Math.sqrt((fe.x - fe.mx) * (fe.x - fe.mx) + (fe.y - fe.my) * (fe.y - fe.my)) > Math.max(fb, fw / 2) + KI.chamadaMin) {
          var ex0 = Math.max(fbox[0], Math.min(fe.mx, fbox[2])), ey0 = Math.max(fbox[1], Math.min(fe.my, fbox[3]));
          L.push({ x1: fe.mx, y1: fe.my, x2: ex0, y2: ey0, camada: "HID-COTA", tipo: "chamada", rot: "dn", trecho: t.id, pena: KI.penas.chamada });
        }
      }
      else if (rotular[t.id]) pend.push({ s: partes.join("  "), h: K2.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: an, prio: 3, chamadaMin: o.medio ? K2.chamadaPlanta : null, d0: d0b, comprimento: Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) });
      /* a ÁGUA também leva a seta ao lado do rótulo do trecho (referência §5): o sentido é o do CÁLCULO (ponta de montante), nunca a ordem em que o tubo foi desenhado */
      var agua = (t.sistema === "agua_fria" || t.sistema === "agua_quente") && !!rotular[t.id] && inf && inf.pDe;
      if (agua) { var mont = pp(inf.pDe); if (Math.hypot(mont[0] - b[0], mont[1] - b[1]) < Math.hypot(mont[0] - a[0], mont[1] - a[1])) { var tr0 = a; a = b; b = tr0; } }
      if (t.sistema === "esgoto" || t.sistema === "pluvial" || agua) {
        var dx = b[0] - a[0], dy = b[1] - a[1], Ld = Math.sqrt(dx * dx + dy * dy);
        if (Ld >= 2 * KI.arrComp && H.setaPermitida(t, S, a[0] + dx * KI.arrPos, a[1] + dy * KI.arrPos)) {   /* 15/11/2026: uma seta por trecho de >= 0,5 m e a >= 25 mm de outra */
          /* ⚠ SETA SOLTA AO LADO DO TUBO (17/12/2026, prancha de referência §5): 6 mm no total — haste fina de 3 mm + triângulo cheio de 3 × 1 mm —
             afastada do eixo, fora do tubo (antes: triângulo de 2,6 mm EM CIMA do tubo, que some no tubo cheio de esgoto) */
          var SF = K2.setaFluxo, ux = dx / Ld, uy = dy / Ld, pnx = -uy * SF.afasta, pny = ux * SF.afasta, cx = a[0] + dx * KI.arrPos + pnx, cy = a[1] + dy * KI.arrPos + pny, h2 = (SF.haste + SF.ponta) / 2, nx = -uy * SF.larg / 2, ny = ux * SF.larg / 2;
          var tx0 = cx - ux * h2, ty0 = cy - uy * h2, bx0 = tx0 + ux * SF.haste, by0 = ty0 + uy * SF.haste, px0 = cx + ux * h2, py0 = cy + uy * h2;
          S.push({ tipo: "seta", x: cx, y: cy, r: h2, camada: "HID-SIMBOLO", id: t.id, box: [Math.min(tx0, px0) - SF.larg / 2, Math.min(ty0, py0) - SF.larg / 2, Math.max(tx0, px0) + SF.larg / 2, Math.max(ty0, py0) + SF.larg / 2],
                   haste: [tx0, ty0, bx0, by0], pts: [[px0, py0], [bx0 + nx, by0 + ny], [bx0 - nx, by0 - ny]] });
        }
      }
    });
    var jaLig = {};
    arr(rede.ligacoes).forEach(function (l) {
      if (!ids[l.trecho] || jaLig[l.alvo] || l.tipo === "acessorio") return;
      if (typeof o.noPapel === "function" && !o.noPapel(l)) return;   /* o ponto de outro pavimento (ou de fora do recorte do ambiente) não é desta planta */
      jaLig[l.alvo] = 1;
      var p = pp(l), q = l.tipo === "peca" ? KI.caixaL / 2 : KI.rPonto;
      /* no MÉDIO a caixa/ralo é a forma da peça (quadrado branco com a grade): o símbolo fica só como obstáculo */
      S.push({ tipo: l.tipo === "peca" ? "caixa" : "ponto", x: p[0], y: p[1], r: q, camada: "HID-SIMBOLO", box: [p[0] - q, p[1] - q, p[0] + q, p[1] + q], id: l.alvo, desenhado: !!(o.medio && l.tipo === "peca") });
      var nm = l.tipo === "peca" ? rotuloPecaPlanta(rede, l.alvo) : nomeAp(l.famInst || l.alvo);
      if (nm && typeof o.textoPonto === "function") nm = o.textoPonto(l, nm);   /* R01: o caderno põe a ALTURA de cada ponto no rótulo */
      /* a caixa d'água tem quatro bocas e saía com quatro "RES" em volta: o mesmo nome da MESMA peça a menos de 30 mm sai uma vez (o símbolo de cada boca fica) */
      if (nm && l.famInst && pend.some(function (q) { return q.tipo === "aparelho" && q.famInst === l.famInst && q.s === txt(nm) && Math.hypot(q.anchors[0][0] - p[0], q.anchors[0][1] - p[1]) < 30; })) return;
      if (nm) pend.push({ s: txt(nm), h: K2.hRotPlanta, tipo: "aparelho", camada: "HID-TEXTO", trecho: l.trecho, famInst: l.famInst, anchors: [p], prio: 0 });
    });
    arr(rede.acessorios).forEach(function (a) {
      if (!(ids[a.trecho] || ids[a.novoId]) || (typeof o.noPapel === "function" && !o.noPapel(a.centro, a))) return;
      var c = pp(a.centro), r = KI.regC / 2;
      L.push({ x1: c[0] - r, y1: c[1] - r, x2: c[0] + r, y2: c[1] + r, camada: "HID-SIMBOLO", tipo: "registro", trecho: a.id });
      L.push({ x1: c[0] - r, y1: c[1] + r, x2: c[0] + r, y2: c[1] - r, camada: "HID-SIMBOLO", tipo: "registro", trecho: a.id });
      S.push({ tipo: "registro", x: c[0], y: c[1], r: r, camada: "HID-SIMBOLO", box: [c[0] - r, c[1] - r, c[0] + r, c[1] + r], id: a.id, desenhado: true });
      pend.push({ s: txt(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[a.acessorio] || "RG") + " DN " + a.dn, h: K2.hRotPlanta, tipo: "registro", camada: "HID-TEXTO", trecho: a.id, anchors: [c], prio: 1 });
    });
    /* COTA DE FUNDO (F5): "CF -0,45" nas caixas e nas pontas / mudanças de DN e de declividade do esgoto (relativa ao piso acabado do nível, a MESMA conta da planta da tela) */
    arr(o.cotasFundo).forEach(function (q, iq) { pend.push({ s: q.t, h: K2.hRotPlanta, tipo: "cf", camada: "HID-TEXTO", trecho: "cf:" + q.id + ":" + iq, anchors: [[q.x * s, q.y * s]], prio: 2 }); });
    arr(o.extras).forEach(function (q) { pend.push({ s: q.s, h: K2.hRotPlanta, tipo: "proj", camada: "HID-TEXTO", trecho: q.id, anchors: q.anchors, prio: 3 }); });   // hid:ok ordem de colocação: depois de tudo
    /* HIDRO-3D: a planta como VISTA do sistema (js/hidvistaiso.js): o desenho é a malha do modelo; aqui só saem as ANOTAÇÕES (rótulos, setas) sem posição, para a vista compor */
    if (o.devolverPend) return { pend: pend, seg: seg, simbolos: S, linhas: L, textos: [], avisos: avisos, trechos: trs.map(function (t) { return t.id; }) };
    var cotas = o.cotasTrechos ? cotasDeTrechos(trs, s, seg, S, o.cotaFora) : [];   /* antes dos rótulos: eles desviam das cotas */
    if (o.limite && H.distribuir) pend = H.distribuir(pend, S, L, T, seg, { lim: o.limite, louca: o.louca });   /* a planta do cômodo (caderno): a chamada do SR-4 passava por baixo do SR-3 e saía cortada */
    H.afastar(pend, S, L, T, seg, avisos, o.limite || null);   /* o.limite (opcional, mm locais): a caixa do bloco — balão e rótulo não saem dela (caderno: o "SR-1" subia no cabeçalho) */
    return { linhas: L, simbolos: S, textos: T, avisos: avisos, cotas: cotas, lim: o.limite || null, trechos: trs.map(function (t) { return t.id; }) };
  }
  /* segmento × segmento (cruzamento próprio) e segmento × caixa, em mm de papel */
  function cruzaSeg(p, q, r, s) {
    function lado(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    return lado(p, q, r) * lado(p, q, s) < -1e-9 && lado(r, s, p) * lado(r, s, q) < -1e-9;
  }
  function segNaCx(x0, y0, x1, y1, b) {
    var dx = x1 - x0, dy = y1 - y0, t0 = 0, t1 = 1, p = [-dx, dx, -dy, dy], q = [x0 - b[0], b[2] - x0, y0 - b[1], b[3] - y0];
    for (var i = 0; i < 4; i++) { if (p[i] === 0) { if (q[i] < 0) return false; } else { var t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } } }
    return true;
  }
  /* ⚠ COTA DOS TRECHOS NA PLANTA GERAL (26/12/2026, prancha de referência: cada trecho entre conexões cotado em metro). Os pedaços em linha reta (cortados por luva ou registro) somam
     numa cota só. A cota só sai onde há lugar LIMPO (sem riscar tubo, peça ou outra cota, de um lado ou do outro); sem lugar, o trecho fica sem cota: o comprimento está no quadro. */
  function cotasDeTrechos(trs, s, seg, S, fora) {
    var K = K2.cotaTrecho, h = estilo().T.cota, grau = {}, peca = [], usado = {}, out = [], ocup = [];
    function no(p) { return Math.round(p.x * 50) + "|" + Math.round(p.z * 50); }   /* nó em planta a 2 cm */
    trs.forEach(function (t) {
      var vert = t.vertical || (Math.abs(t.p1.x - t.p2.x) < 0.02 && Math.abs(t.p1.z - t.p2.z) < 0.02);
      if (vert) { var kv = no(t.p1); grau[kv] = (grau[kv] || 0) + 1; return; }
      var d = Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z), it = { t: t, u: [(t.p2.x - t.p1.x) / d, (t.p2.z - t.p1.z) / d], nos: [no(t.p1), no(t.p2)], pts: [t.p1, t.p2] };
      peca.push(it); it.nos.forEach(function (k) { grau[k] = (grau[k] || 0) + 1; (usado[k] = usado[k] || []).push(it); });
    });
    /* emenda os colineares de um nó de passagem (só dois pedaços chegam nele) */
    var feito = [], cadeias = [];
    peca.forEach(function (it, i) {
      if (feito[i]) return; feito[i] = 1;
      var pts = it.pts.slice(), nos = it.nos.slice();
      [0, 1].forEach(function (ponta) {
        var atual = it;
        for (;;) {
          var k = nos[ponta]; if (grau[k] !== 2) break;
          var v = arr(usado[k]).filter(function (q) { return q !== atual && q.t.sistema === it.t.sistema && Math.abs(q.u[0] * it.u[1] - q.u[1] * it.u[0]) < 0.02; })[0];
          if (!v || feito[peca.indexOf(v)]) break;
          feito[peca.indexOf(v)] = 1;
          var o = v.nos[0] === k ? 1 : 0; nos[ponta] = v.nos[o]; pts[ponta] = v.pts[o]; atual = v;
        }
      });
      /* dentro de cômodo que tem folha própria (planta ampliada) a geral 1:100 não cota: ficava um número em cima do outro no banheiro */
      var mxm = (pts[0].x + pts[1].x) / 2, mzm = (pts[0].z + pts[1].z) / 2;
      if (arr(fora).some(function (q) { return mxm >= q.x0 && mxm <= q.x1 && mzm >= q.z0 && mzm <= q.z1; })) return;
      cadeias.push({ a: [pts[0].x * s, pts[0].z * s], b: [pts[1].x * s, pts[1].z * s], m: Math.hypot(pts[1].x - pts[0].x, pts[1].z - pts[0].z) });
    });
    cadeias.sort(function (p, q) { return q.m - p.m; }).forEach(function (c) {
      var a = c.a, b = c.b, L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = br(c.m, 2), w = larg(v, h);
      if (L < Math.max(K.minPapel, w + K.folgaTexto)) return;
      /* sempre da esquerda para a direita (em pé, de baixo para cima): o número fica do lado de leitura */
      if (b[0] < a[0] - 0.05 || (Math.abs(b[0] - a[0]) <= 0.05 && b[1] > a[1])) { var tr = a; a = b; b = tr; }
      var ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux;
      for (var i = 0; i < K.offs.length; i++) {
        var of = K.offs[i], q1 = [a[0] + nx * of, a[1] + ny * of], q2 = [b[0] + nx * of, b[1] + ny * of], mx = (q1[0] + q2[0]) / 2, my = (q1[1] + q2[1]) / 2;
        var cx = [], cy = [];
        [[-w / 2, 0.6], [w / 2, 0.6], [-w / 2, 0.8 + h * 0.8], [w / 2, 0.8 + h * 0.8]].forEach(function (e) { cx.push(mx + ux * e[0] + nx * e[1]); cy.push(my + uy * e[0] + ny * e[1]); });
        var box = [Math.min.apply(null, cx), Math.min.apply(null, cy), Math.max.apply(null, cx), Math.max.apply(null, cy)];
        var sg = of > 0 ? 1 : -1, linhas = [[q1, q2], [[a[0] + nx * sg * K.soltaExt, a[1] + ny * sg * K.soltaExt], q1], [[b[0] + nx * sg * K.soltaExt, b[1] + ny * sg * K.soltaExt], q2]];
        var limpo = !linhas.some(function (ln) {
          return seg.some(function (g) { return cruzaSeg(ln[0], ln[1], [g[0], g[1]], [g[2], g[3]]); }) ||
            S.some(function (p) { return p.box && segNaCx(ln[0][0], ln[0][1], ln[1][0], ln[1][1], p.box) && !segNaCx(a[0], a[1], a[0], a[1], p.box) && !segNaCx(b[0], b[1], b[0], b[1], p.box); });
        }) && !seg.some(function (g) { return segNaCx(g[0], g[1], g[2], g[3], [box[0] - K.folga, box[1] - K.folga, box[2] + K.folga, box[3] + K.folga]); }) &&
          !S.some(function (p) { return p.box && p.box[0] < box[2] + K.folga && p.box[2] > box[0] - K.folga && p.box[1] < box[3] + K.folga && p.box[3] > box[1] - K.folga; }) &&
          !ocup.some(function (o) { return o[0] < box[2] + K.folga && o[2] > box[0] - K.folga && o[1] < box[3] + K.folga && o[3] > box[1] - K.folga; });
        if (!limpo) continue;
        out.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], off: of, s: v, box: [Math.min(box[0], q1[0], q2[0], a[0], b[0]), Math.min(box[1], q1[1], q2[1], a[1], b[1]), Math.max(box[2], q1[0], q2[0], a[0], b[0]), Math.max(box[3], q1[1], q2[1], a[1], b[1])] });
        ocup.push(box);
        S.push({ tipo: "obst", x: mx, y: my, r: 0, camada: "HID-SIMBOLO", box: box, id: "cota" + out.length, desenhado: true });
        linhas.forEach(function (ln) { seg.push([ln[0][0], ln[0][1], ln[1][0], ln[1][1]]); });
        return;
      }
    });
    return out;
  }
  function bbox(prim) {
    var xs = [], ys = [];
    arr(prim.linhas).forEach(function (l) { xs.push(l.x1, l.x2); ys.push(l.y1, l.y2); });
    arr(prim.simbolos).forEach(function (s) { xs.push(s.box[0], s.box[2]); ys.push(s.box[1], s.box[3]); });
    arr(prim.textos).forEach(function (t) { xs.push(t.box[0], t.box[2]); ys.push(t.box[1], t.box[3]); });
    arr(prim.cotas).forEach(function (q) { xs.push(q.box[0], q.box[2]); ys.push(q.box[1], q.box[3]); });
    return xs.length ? { x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys) } : null;
  }

  /* ------------------------------------------------------------ LOUÇA REAL (rodada 2, 18/10/2026: "a bacia e o lavatório viraram caixas")
   * As linhas de uma família vistas de uma direção: a SILHUETA (aresta entre face de frente e face de costas) e os VINCOS
   * (aresta entre duas faces de frente com ângulo acima de K2.vinco) da malha REAL do js/hidlouca.js (o mesmo sólido que o 3D
   * desenha; nível de detalhe médio da malha). É como a louça se lê na planta (bacia oval, cuba do lavatório) e em meio-tom na
   * perspectiva. viewer = direção da cena para quem olha (planta: [0, 1, 0]). Caixa e cilindro: as arestas deles. */
  function linhasFamilia(fi, av, viewer) {
    var out = [], co = Math.cos(fi.rotY || 0), si = Math.sin(fi.rotY || 0), cv = Math.cos(K2.vinco * Math.PI / 180);   // hid:ok graus → radianos
    function W(x, y, z) { return [fi.x + x * co + z * si, fi.y + y, fi.z - x * si + z * co]; }
    function malha(v, f, ox, oy, oz) {
      var P = [], chave = {}, ids = [], i;
      for (i = 0; i + 2 < v.length; i += 3) {
        var p = W(v[i] + ox, v[i + 1] + oy, v[i + 2] + oz), k = Math.round(p[0] * K2.quant) + "," + Math.round(p[1] * K2.quant) + "," + Math.round(p[2] * K2.quant);
        if (chave[k] == null) { chave[k] = P.length; P.push(p); }
        ids.push(chave[k]);
      }
      var arestas = {};
      for (i = 0; i + 2 < f.length; i += 3) {
        var a = ids[f[i]], b = ids[f[i + 1]], c = ids[f[i + 2]]; if (a === b || b === c || a === c) continue;
        var A = P[a], B = P[b], C = P[c], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
        var nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0], L = Math.sqrt(nx * nx + ny * ny + nz * nz); if (!(L > 1e-12)) continue;
        var nn = [nx / L, ny / L, nz / L], frente = nn[0] * viewer[0] + nn[1] * viewer[1] + nn[2] * viewer[2] > 0;
        [[a, b], [b, c], [c, a]].forEach(function (e) { var kk = e[0] < e[1] ? e[0] + "|" + e[1] : e[1] + "|" + e[0]; (arestas[kk] = arestas[kk] || { e: e, fs: [] }).fs.push({ n: nn, fr: frente }); });
      }
      Object.keys(arestas).forEach(function (kk) {
        var r = arestas[kk], fs = r.fs, vale = false;
        if (fs.length === 1) vale = fs[0].fr;
        else if (fs.length >= 2) vale = fs[0].fr !== fs[1].fr || (fs[0].fr && fs[1].fr && fs[0].n[0] * fs[1].n[0] + fs[0].n[1] * fs[1].n[1] + fs[0].n[2] * fs[1].n[2] < cv);
        if (vale) out.push([P[r.e[0]], P[r.e[1]]]);
      });
    }
    arr(av && av.solidos).forEach(function (s) {
      if (s.forma === "malha") { var g = s.lod && s.lod[1] && arr(s.lod[1].f).length ? s.lod[1] : s; malha(g.v, g.f, s.x || 0, s.y || 0, s.z || 0); }
      else if (s.forma === "caixa") {
        var r = (s.rot || 0) * Math.PI / 180, cr = Math.cos(r), sr = Math.sin(r), hx = s.dx / 2, hz = s.dz / 2, q = [];   // hid:ok graus → radianos
        [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].forEach(function (p) { q.push([s.x + p[0] * cr + p[1] * sr, s.z - p[0] * sr + p[1] * cr]); });
        for (var i = 0; i < 4; i++) { var A = q[i], B = q[(i + 1) % 4]; out.push([W(A[0], s.y, A[1]), W(B[0], s.y, B[1])]); out.push([W(A[0], s.y + s.dy, A[1]), W(B[0], s.y + s.dy, B[1])]); out.push([W(A[0], s.y, A[1]), W(A[0], s.y + s.dy, A[1])]); }
      }
      else if (s.forma === "cilindro" && s.raio > 0) {
        var N = K2.ladosCirc, eixo = s.eixo || "y", h = s.altura || 0;
        for (var j = 0; j < N; j++) {
          var t0 = j / N * Math.PI * 2, t1 = (j + 1) / N * Math.PI * 2;
          [0, h].forEach(function (d) {
            function pt(t) { var c1 = Math.cos(t) * s.raio, c2 = Math.sin(t) * s.raio; return eixo === "x" ? W(s.x + d, s.y + c1, s.z + c2) : eixo === "z" ? W(s.x + c1, s.y + c2, s.z + d) : W(s.x + c1, s.y + d, s.z + c2); }
            out.push([pt(t0), pt(t1)]);
          });
        }
        /* ⚠ 26/12/2026 (folhas da piscina): 1) o cilindro em pé nasce em s.y (é assim no 3D, js/bim.js, e na caixa da família); aqui ele descia meia altura; 2) faltavam os dois
           lados (a silhueta): visto de lado, o cilindro saía como dois risquinhos soltos (corpo de registro, encaixe do bocal, motor da bomba) */
        if (viewer) {
          var e0 = W(0, 0, 0), e1 = eixo === "x" ? W(1, 0, 0) : eixo === "z" ? W(0, 0, 1) : W(0, 1, 0), ax = [e1[0] - e0[0], e1[1] - e0[1], e1[2] - e0[2]];
          var px = ax[1] * viewer[2] - ax[2] * viewer[1], py = ax[2] * viewer[0] - ax[0] * viewer[2], pz = ax[0] * viewer[1] - ax[1] * viewer[0], Lp = Math.sqrt(px * px + py * py + pz * pz);
          if (Lp > 0.02) { var b0 = W(s.x, s.y, s.z); [s.raio / Lp, -s.raio / Lp].forEach(function (k) { var q0 = [b0[0] + px * k, b0[1] + py * k, b0[2] + pz * k]; out.push([q0, [q0[0] + ax[0] * h, q0[1] + ax[1] * h, q0[2] + ax[2] * h]]); }); }
        }
      }
    });
    return out;
  }
  /* SÓ O SISTEMA DA FOLHA (27/11/2026 — o Rogério, no caderno HID-R00: o isométrico de ÁGUA mostrava em cinza a curva DN 100, joelhos, ralo
     e caixa sifonada do esgoto, e o de esgoto mostrava os registros de água). O contorno cinza é o CONTEXTO do ambiente (louça, móvel); a
     instalação sai da rede, em cor, já filtrada pelo grupo. Por isso, numa folha de um grupo de sistema:
       - tubo e conexão genéricos (hid-tubo-*, hid-conexao-*, hid-sn-*, hid-tg-*) nunca entram no contorno (a rede já desenha os do grupo, em cor);
       - família de instalação de OUTRO sistema (curva/ralo/caixa sifonada de esgoto na folha de água, registro e caixa d'água na de esgoto) fica fora;
       - louça e metal (APARELHO_RE) e móvel continuam: são a referência do ambiente nas duas folhas.
     Sem grupo (perspectiva geral do ambiente) nada muda. */
  function famForaDoGrupo(famId, grupo) {
    if (!grupo || !grupo.sis) return false;
    var id = txt(famId);
    if (APARELHO_RE.test(id)) return false;
    if (/^hid-(tubo|conexao|sn-|tg-)/.test(id)) return true;
    var ok = {}; arr(grupo.sis).forEach(function (s) { ok[s] = 1; });
    var HF = dep("HidFamilias", "./hidfamilias.js"), F = null; try { F = HF && HF.porId ? HF.porId(id) : null; } catch (e) { F = null; }
    if (F) {
      /* louça (bacia, lavatório, tanque) e mobiliário (pia) servem às duas folhas; peça de instalação só na folha do SEU sistema */
      if (F.categoria === "loucas" || F.categoria === "mobiliario") return false;
      var sis = arr(F.sistemas).filter(function (s) { return s !== "eletrica"; });
      return sis.length > 0 && !sis.some(function (s) { return ok[s]; });
    }
    /* família do escritório (importada do Revit): a categoria do Revit diz se é conexão/acessório de tubo */
    var HB = dep("HidBiblioteca", "./biminstbiblioteca.js"), f = null, cs = null;
    try { f = HB && HB.familia ? HB.familia(id) : null; cs = f && HB.catSeletor ? HB.catSeletor(f) : null; } catch (e2) { cs = null; }
    return cs === "conexao" || cs === "acessorio";
  }
  /* as linhas de todas as famílias (louças, metais, equipamentos) do pavimento numa caixa do plano */
  /* partes de ESGOTO dentro da louça (js/hidlouca.js): o sifão sanfonado da pia/tanque e a bolsa de ligação da bacia saem da folha de ÁGUA.
     O sifão do lavatório vem fundido com a torneira na parte "metais" e fica (é a louça). */
  var PARTES_ESGOTO = { sifao: 1, bolsa: 1 };
  function solidoSoEsgoto(s) { var p = arr(s && s.partes); return p.length > 0 && p.every(function (x) { return PARTES_ESGOTO[x]; }); }
  /* ⚠ LOUÇA SIMBÓLICA NA PLANTA (16/12/2026, o Rogério sobre o WC do sobrado: "essas bacias, o mictório, a pia... a visibilidade não tá boa,
     tem que estar com mais qualidade"). A planta projetava a MALHA 3D inteira: cada vinco do assento, da tampa, da caixa e da bolsa virava
     linha e a louça saía com três ou quatro contornos sobrepostos. O padrão das famílias de louça da referência é outro: em planta a família mostra
     LINHAS SIMBÓLICAS (contorno externo, a cuba, o ralo, a caixa da bacia), a malha só aparece no 3D. Aqui o símbolo é desenhado no
     referencial da peça (x lateral, z da parede para a frente, a parede no z menor, como o js/hidlouca.js gera) e na envolvente REAL da
     louça (os sólidos que não são acessório: torneira, sifão e engate não esticam o desenho), na rotação da instância.
     Tipo sem símbolo cai no contorno da malha, como antes. K2.loucaSimbolica = false volta tudo ao contorno da malha. */
  function envolventeLocal(av) {
    var b = { x0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity, caixa: false }, sol = arr(av && av.solidos), corpo = sol.filter(function (q) { return !q.acessorio; });
    if (!corpo.length) corpo = sol;
    function pt(x, y, z) { if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (z < b.z0) b.z0 = z; if (z > b.z1) b.z1 = z; if (y > b.y1) b.y1 = y; }
    corpo.forEach(function (q) {
      if (arr(q.partes).indexOf("caixa") >= 0) b.caixa = true;
      if (q.forma === "malha") { var v = arr(q.v); for (var i = 0; i + 2 < v.length; i += 3) pt(v[i] + (q.x || 0), v[i + 1] + (q.y || 0), v[i + 2] + (q.z || 0)); }
      else if (q.forma === "caixa") { var r = (q.rot || 0) * Math.PI / 180, cr = Math.cos(r), sr = Math.sin(r);   // hid:ok graus → radianos
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) { var dx = c[0] * q.dx / 2, dz = c[1] * q.dz / 2; pt(q.x + dx * cr + dz * sr, q.y + q.dy, q.z - dx * sr + dz * cr); }); }
      else if (q.forma === "cilindro" && q.raio > 0) { pt(q.x - q.raio, q.y + (q.altura || 0), q.z - q.raio); pt(q.x + q.raio, q.y + (q.altura || 0), q.z + q.raio); }
    });
    return isFinite(b.x0) && b.x1 - b.x0 > 1e-3 && b.z1 - b.z0 > 1e-3 ? b : null;
  }
  function simboloLoucaPlanta(fi, av) {
    if (txt(fi.famId) === "hid-hidrometro") { var HMs = dep("HidHidrometro", "./hidhidrometro.js"); return HMs && HMs.simboloPlanta ? HMs.simboloPlanta(fi, av) : null; }   /* HIDRÔMETRO: círculo com a letra H (js/hidhidrometro.js) */
    var id = txt(fi.famId), tp = /bacia|bide/.test(id) ? "bacia" : /mictorio/.test(id) ? "mictorio" : /pia/.test(id) ? "pia" : /tanque/.test(id) ? "tanque" : /chuveiro|ducha/.test(id) ? "chuveiro" : /banheira/.test(id) ? "banheira" : /lavatorio|cuba|bebedouro/.test(id) ? "lavatorio" : /torneira|misturador/.test(id) ? "torneira" : null;
    if (!tp || K2.loucaSimbolica === false) return null;
    var b = envolventeLocal(av); if (!b) return null;
    var KL = K2.loucaSimb, out = [], co = Math.cos(fi.rotY || 0), si = Math.sin(fi.rotY || 0), yT = b.y1, W = b.x1 - b.x0, Dp = b.z1 - b.z0, cx = (b.x0 + b.x1) / 2;
    function P(x, z) { return [fi.x + x * co + z * si, fi.y + yT, fi.z - x * si + z * co]; }
    function poli(pts, fecha) { for (var i = 0; i + 1 < pts.length; i++) out.push([P(pts[i][0], pts[i][1]), P(pts[i + 1][0], pts[i + 1][1])]); if (fecha && pts.length > 2) out.push([P(pts[pts.length - 1][0], pts[pts.length - 1][1]), P(pts[0][0], pts[0][1])]); }
    function elipse(xc, zc, ax, az, t0, t1) { var q = [], N = KL.lados, a0 = t0 == null ? 0 : t0, a1 = t1 == null ? Math.PI * 2 : t1; for (var i = 0; i <= N; i++) { var t = a0 + (a1 - a0) * i / N; q.push([xc + ax * Math.cos(t), zc + az * Math.sin(t)]); } poli(q, false); return q; }
    function retR(x0, z0, x1, z1, r) {   /* retângulo de cantos arredondados (o arco em KL.ladosCanto segmentos) */
      r = Math.max(0, Math.min(r, (x1 - x0) / 2, (z1 - z0) / 2)); var q = [], c = [[x1 - r, z1 - r, 0], [x0 + r, z1 - r, Math.PI / 2], [x0 + r, z0 + r, Math.PI], [x1 - r, z0 + r, Math.PI * 1.5]];
      c.forEach(function (k) { for (var i = 0; i <= KL.ladosCanto; i++) { var t = k[2] + Math.PI / 2 * i / KL.ladosCanto; q.push([k[0] + r * Math.cos(t), k[1] + r * Math.sin(t)]); } });
      poli(q, true);
    }
    var m = Math.min(W, Dp), ralo = Math.max(KL.raloMin, m * KL.ralo);
    if (tp === "bacia") {
      /* caixa acoplada (ou o espelho da válvula) encostada na parede + o vaso oval e a abertura do assento */
      var fc = b.caixa ? KL.caixaBacia : KL.espelhoBacia, zc = b.z0 + Dp * fc;
      retR(cx - W * KL.caixaLarg / 2, b.z0, cx + W * KL.caixaLarg / 2, zc, m * KL.canto);
      /* o vaso começa um pouco ATRÁS da frente da caixa (sobreCaixa) e acaba na frente da peça: nunca passa da envolvente */
      var zi = zc - Dp * KL.sobreCaixa, zv = (zi + b.z1) / 2, av2 = (b.z1 - zi) / 2;
      elipse(cx, zv, W / 2, av2);
      elipse(cx, zv + Dp * KL.aberturaDesloc, W / 2 * KL.abertura, av2 * KL.abertura);
    } else if (tp === "mictorio") {
      /* fundo reto na parede, frente em arco, a concha e o ralo */
      var zr = b.z1 - W / 2 > b.z0 ? b.z1 - W / 2 : (b.z0 + b.z1) / 2, azM = b.z1 - zr;
      poli([[b.x1, zr], [b.x1, b.z0], [b.x0, b.z0], [b.x0, zr]], false); elipse(cx, zr, W / 2, azM, 0, Math.PI);
      elipse(cx, zr, W / 2 * KL.concha, azM * KL.concha, 0, Math.PI); poli([[cx - W / 2 * KL.concha, zr], [cx + W / 2 * KL.concha, zr]], false);
      elipse(cx, zr + azM * 0.3, ralo, ralo);
    } else if (tp === "lavatorio") {
      retR(b.x0, b.z0, b.x1, b.z1, m * KL.canto);
      var zl = b.z0 + Dp * KL.cubaCentro; elipse(cx, zl, W * KL.cubaLarg / 2, Dp * KL.cubaProf / 2); elipse(cx, zl, ralo, ralo);
      elipse(cx, b.z0 + Dp * KL.torneira, ralo * 1.3, ralo * 1.3); poli([[cx, b.z0 + Dp * KL.torneira + ralo * 1.3], [cx, zl - Dp * KL.cubaProf / 2]], false);
    } else if (tp === "pia" || tp === "tanque" || tp === "banheira") {
      retR(b.x0, b.z0, b.x1, b.z1, m * KL.cantoReto);
      var ins = m * (tp === "banheira" ? KL.abaBanheira : KL.aba), wC = tp === "pia" ? Math.min(W - 2 * ins, KL.cubaPia) : W - 2 * ins;
      var zC0 = b.z0 + ins * (tp === "pia" ? 2 : 1.6), zC1 = b.z1 - ins;
      retR(cx - wC / 2, zC0, cx + wC / 2, zC1, m * KL.canto);
      var xR = tp === "banheira" ? cx - wC / 2 + ralo * 3 : cx, zR = tp === "banheira" ? (zC0 + zC1) / 2 : zC0 + (zC1 - zC0) * KL.raloPos;
      elipse(xR, zR, ralo, ralo);
      if (tp === "tanque") for (var k = 1; k <= KL.frisos; k++) { var zf = zC1 - (zC1 - zC0) * KL.frisoFaixa * k / (KL.frisos + 1); poli([[cx - wC / 2 + ins, zf], [cx + wC / 2 - ins, zf]], false); }
      if (tp !== "banheira") { elipse(cx, b.z0 + ins, ralo * 1.3, ralo * 1.3); }
    } else if (tp === "chuveiro") {
      /* o crivo: círculo com a cruz (a marca do chuveiro na planta dos templates de instalações) */
      var rC = Math.max(KL.crivoMin, Math.min(W, Dp) / 2), zq = b.z1 - rC, k2 = rC * Math.SQRT1_2;
      elipse(cx, zq, rC, rC); poli([[cx - k2, zq - k2], [cx + k2, zq + k2]], false); poli([[cx - k2, zq + k2], [cx + k2, zq - k2]], false);
      poli([[cx, b.z0], [cx, zq - rC]], false);
    } else {   /* torneira, misturador: a canopla e a bica */
      var rT = Math.max(KL.raloMin, m / 2); elipse(cx, b.z0 + rT, rT, rT); poli([[cx, b.z0 + rT], [cx, b.z1]], false);
    }
    return out;
  }
  /* 22/12/2026: a LOUÇA da folha = família hidráulica pelo id OU qualquer família com ponto de água/esgoto na rede (bancada com cuba, gabinete do tanque, ilha). Luminária, tomada,
     porta, janela e móvel sem ponto não entram: sujavam o isométrico. */
  /* OS VOLUMES DO ISOMÉTRICO (folha-modelo aprovada em 23/12/2026): a malha de cada louça/caixa do ambiente e as duas paredes do fundo, para a foto do 3D
     desenhar a parede creme translúcida e a louça em cinza translúcido (js/bim.js desenharVolumes). Só geometria do modelo; nada é inventado. */
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function malhaFamilia(fi, av) {
    var pos = [], idx = [], co = Math.cos(fi.rotY || 0), si = Math.sin(fi.rotY || 0);
    function V(x, y, z) { pos.push(r4(fi.x + x * co + z * si), r4(fi.y + y), r4(fi.z - x * si + z * co)); return pos.length / 3 - 1; }
    function prismaDe(baixo, cima) {
      var m = baixo.length, i, a = baixo.map(function (q) { return V(q[0], q[1], q[2]); }), b = cima.map(function (q) { return V(q[0], q[1], q[2]); });
      for (i = 1; i + 1 < m; i++) { idx.push(a[0], a[i], a[i + 1], b[0], b[i + 1], b[i]); }
      for (i = 0; i < m; i++) { var j = (i + 1) % m; idx.push(a[i], a[j], b[j], a[i], b[j], b[i]); }
    }
    arr(av && av.solidos).forEach(function (s) {
      if (s.forma === "malha") {
        var g = s.lod && s.lod[1] && arr(s.lod[1].f).length ? s.lod[1] : s, b0 = pos.length / 3, i;
        for (i = 0; i + 2 < g.v.length; i += 3) V(g.v[i] + (s.x || 0), g.v[i + 1] + (s.y || 0), g.v[i + 2] + (s.z || 0));
        for (i = 0; i < g.f.length; i++) idx.push(b0 + g.f[i]);
      } else if (s.forma === "caixa") {
        var r = (s.rot || 0) * Math.PI / 180, cr = Math.cos(r), sr = Math.sin(r), hx = s.dx / 2, hz = s.dz / 2;   // hid:ok graus → radianos
        var q = [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(function (p) { return [s.x + p[0] * cr + p[1] * sr, s.z - p[0] * sr + p[1] * cr]; });
        prismaDe(q.map(function (p) { return [p[0], s.y, p[1]]; }), q.map(function (p) { return [p[0], s.y + s.dy, p[1]]; }));
      } else if (s.forma === "cilindro" && s.raio > 0) {
        var N = K2.ladosCirc, eixo = s.eixo || "y", h = s.altura || 0, A = [], B = [];
        for (var k = 0; k < N; k++) {
          var t = k / N * Math.PI * 2, c1 = Math.cos(t) * s.raio, c2 = Math.sin(t) * s.raio;
          [[A, 0], [B, h]].forEach(function (e) { e[0].push(eixo === "x" ? [s.x + e[1], s.y + c1, s.z + c2] : eixo === "z" ? [s.x + c1, s.y + c2, s.z + e[1]] : [s.x + c1, s.y + e[1], s.z + c2]); });
        }
        prismaDe(A, B);
      }
    });
    return { pos: pos, idx: idx };
  }
  function volumesLoucas(estado, aval, viewer, filtro, grupo, yMax) {
    var out = [], semEsgoto = !!(grupo && arr(grupo.sis).indexOf("esgoto") < 0);
    if (typeof aval !== "function") return out;
    arr(estado && estado.familias).forEach(function (fi) {
      if (!filtro(fi)) return;
      var av = null; try { av = aval(fi.famId, fi.tipoId, fi.inst || {}); } catch (e) { av = null; }
      if (!av || !av.ok) return;
      var a2 = { solidos: arr(av.solidos).filter(function (s) { return !(semEsgoto && solidoSoEsgoto(s)); }) }, m = malhaFamilia(fi, a2); if (!m.idx.length) return;
      for (var i = 1; i < m.pos.length; i += 3) if (m.pos[i] > yMax) return;   /* a peça que passa do recorte (chaminé, armário alto) fica fora, como no contorno */
      var id = txt(fi.famId), li = []; linhasFamilia(fi, a2, viewer).forEach(function (sg) { sg.forEach(function (q) { li.push(r4(q[0]), r4(q[1]), r4(q[2])); }); });
      /* 29/12/2026 (pedido 256): o corpo do misturador vai DENTRO da parede e é o que o encanador monta: no cinza da louça ele quase sumia entre os tubos. Sai em bronze, como o registro */
      out.push({ tipo: id === "hid-misturador-embutir" ? "metal" : /reserv|caixa-?d.?agua|cisterna/i.test(id) ? "reservatorio" : APARELHO_RE.test(id) || !/^hid-/.test(id) ? "louca" : "caixa", pos: m.pos, idx: m.idx, linhas: li });
    });
    return out;
  }
  function volumeParede(w) {
    var n0 = w.pl.length, pos = [], idx = [], li = [], i;
    [w.y0, w.y1].forEach(function (y) { w.pl.forEach(function (q) { pos.push(r4(q[0]), r4(y), r4(q[1])); }); });
    for (i = 1; i + 1 < n0; i++) idx.push(0, i, i + 1, n0, n0 + i + 1, n0 + i);
    function L(a, b) { [a, b].forEach(function (k) { li.push(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]); }); }
    /* w.junta (js/hidparedes.js quinaIso) = o lado que encosta na outra parede: ali não há ponta, então não há face, traço nem creme */
    for (i = 0; i < n0; i++) { var j = (i + 1) % n0; if (i !== w.junta) { idx.push(i, j, n0 + j, i, n0 + j, n0 + i); L(i, j); L(n0 + i, n0 + j); } L(i, n0 + i); }
    /* a ESPESSURA (topo e pontas) vai à parte, em creme: é ela que faz a parede ser lida como parede na folha-modelo */
    var bor = idx.slice(0, 0), comp = w.pl.map(function (q, k) { var p = w.pl[(k + 1) % n0]; return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); }), mn = Math.min.apply(null, comp);
    for (i = 1; i + 1 < n0; i++) bor.push(n0, n0 + i + 1, n0 + i);
    comp.forEach(function (c, k) { if (k !== w.junta && c <= mn * 1.5) { var j = (k + 1) % n0; bor.push(k, j, n0 + j, k, n0 + j, n0 + k); } });   // hid:ok lado curto do contorno = ponta da parede
    return [{ tipo: "parede", pos: pos, idx: idx, linhas: li }, { tipo: "borda", pos: pos, idx: bor, linhas: [] }];
  }
  function ehLoucaDe(rede) {
    var com = {}; arr(rede && rede.ligacoes).forEach(function (l) { if (l && l.tipo === "aparelho" && l.alvo != null) com[BI().famDoPonto(l.alvo)] = 1; });
    return function (fi) { return APARELHO_RE.test(txt(fi.famId)) || /^hid-/.test(txt(fi.famId)) || !!com[String(fi.id)]; };
  }
  function linhasLoucas(estado, aval, viewer, filtro, grupo) {
    var out = [];
    if (typeof aval !== "function") return out;
    var semEsgoto = !!(grupo && arr(grupo.sis).indexOf("esgoto") < 0);
    arr(estado && estado.familias).forEach(function (fi) {
      if (filtro && !filtro(fi)) return;
      var av = null; try { av = aval(fi.famId, fi.tipoId, fi.inst || {}); } catch (e) { av = null; }
      if (!av || !av.ok) return;
      if (semEsgoto && arr(av.solidos).some(solidoSoEsgoto)) { var a2 = {}; for (var ka in av) if (Object.prototype.hasOwnProperty.call(av, ka)) a2[ka] = av[ka]; a2.solidos = arr(av.solidos).filter(function (s) { return !solidoSoEsgoto(s); }); av = a2; }
      var vTopo = viewer && Math.abs(viewer[0]) < 1e-9 && Math.abs(viewer[2]) < 1e-9 && viewer[1] > 0, simb = vTopo && (APARELHO_RE.test(txt(fi.famId)) || txt(fi.famId) === "hid-hidrometro") ? simboloLoucaPlanta(fi, av) : null;
      (simb && simb.length ? simb : linhasFamilia(fi, av, viewer)).forEach(function (sg) { out.push(sg); });
    });
    return out;
  }

  /* ------------------------------------------------------------ VISTAS AGRUPADAS NA FOLHA (rodada 2: "a planta ocupa 10 % da folha")
   * Cada planta e cada corte de parede viram uma VISTA com tamanho em papel e um desenhar(D, x, y). As vistas do pavimento são
   * EMPACOTADAS em prateleiras (planta de AF e de ES lado a lado; planta + cortes) e o bloco fica centrado na área útil; a escala
   * das plantas é a MAIOR da lista usual que cabe (a mesma para todas as plantas do pavimento). */
  function extensaoPlanta(c, trs, pv) {
    var xs = [], zs = [], cc = vistaCtx(c, trs, pv, null);
    trs.forEach(function (t) { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); });
    var ctx = c.cfg && c.cfg.arquitetura === false ? { paredes: [], loucas: [] } : contextoPlanta(cc, xs, zs);
    ctx.paredes.forEach(function (w) { w.pts.forEach(function (q) { xs.push(q[0]); zs.push(q[1]); }); });
    if (ctx.extensao) { xs.push(ctx.extensao.x0, ctx.extensao.x1); zs.push(ctx.extensao.z0, ctx.extensao.z1); }   /* o pavimento inteiro do DWG vinculado (contextoPlanta) */
    var Wt = Math.max.apply(null, xs) - Math.min.apply(null, xs), Ht = Math.max.apply(null, zs) - Math.min.apply(null, zs), amp = recorteAmp(cc, trs, pv, Wt, Ht);
    if (amp) return { W: amp.x1 - amp.x0, H: amp.z1 - amp.z0, ctx: ctx, xs: [amp.x0, amp.x1], zs: [amp.z0, amp.z1], recorte: amp, total: { xs: xs, zs: zs, W: Wt, H: Ht } };
    return { W: Wt, H: Ht, ctx: ctx, xs: xs, zs: zs };
  }
  /* a caixa da AMPLIAÇÃO (m): os trechos do sistema + os ambientes do pavimento que eles tocam + a espessura da parede; null = o pavimento inteiro cabe bem */
  function recorteAmp(c, trs, pv, Wt, Ht) {
    if (!(c.cfg && c.cfg.ampliacao === true) || !trs.length || !(Wt > 0 && Ht > 0)) return null;
    var L = K2.amp, tx = [], tz = [];
    trs.forEach(function (t) { tx.push(t.p1.x, t.p2.x); tz.push(t.p1.z, t.p2.z); });
    var x0 = Math.min.apply(null, tx) - L.folga, x1 = Math.max.apply(null, tx) + L.folga, z0 = Math.min.apply(null, tz) - L.folga, z1 = Math.max.apply(null, tz) + L.folga;
    arr(c.ambientes).forEach(function (am) {
      if (!(am && isFinite(am.x0) && isFinite(am.x1) && isFinite(am.z0) && isFinite(am.z1))) return;
      var doPav = true; try { doPav = ambienteDoPav(c, am, pv); } catch (eA) { doPav = true; }
      if (doPav && am.x1 >= x0 && am.x0 <= x1 && am.z1 >= z0 && am.z0 <= z1) { x0 = Math.min(x0, am.x0 - L.borda); x1 = Math.max(x1, am.x1 + L.borda); z0 = Math.min(z0, am.z0 - L.borda); z1 = Math.max(z1, am.z1 + L.borda); }
    });
    if (x1 - x0 < L.minLado) { var mx = (x0 + x1) / 2; x0 = mx - L.minLado / 2; x1 = mx + L.minLado / 2; }
    if (z1 - z0 < L.minLado) { var mz = (z0 + z1) / 2; z0 = mz - L.minLado / 2; z1 = mz + L.minLado / 2; }
    if ((x1 - x0) * (z1 - z0) > L.fracMax * Wt * Ht) return null;
    return { x0: x0, x1: x1, z0: z0, z1: z1 };
  }
  /* ⚠ A ARQUITETURA NÃO PASSA DA PLANTA (25/12/2026, casa de referência, 1º pavimento): a extensão da vista é a das paredes da edificação e do tubo, e o fundo desenhava também o muro, o
     guarda-corpo do terraço e o móvel de fora. As linhas saíam da moldura no alto da folha e entravam no título da planta de cima. Alguma peça passou da extensão: recorta nela (o mesmo
     recorte da ampliação). null = tudo cabe, o desenho de sempre. */
  function regiaoDaPlanta(ex) {
    var La = ex && ex.ctx && ex.ctx.arq, f = K2.folgaRegiao, r;
    if (!La || !ex.xs.length) return null;
    r = { x0: Math.min.apply(null, ex.xs) - f, x1: Math.max.apply(null, ex.xs) + f, z0: Math.min.apply(null, ex.zs) - f, z1: Math.max.apply(null, ex.zs) + f };
    return arr(La.paredes).concat(arr(La.pilares), arr(La.moveis)).some(function (w) { return arr(w && w.pts).some(function (q) { return q[0] < r.x0 || q[0] > r.x1 || q[1] < r.z0 || q[1] > r.z1; }); }) ? r : null;
  }
  function dentroRec(r, L0) { return !r ? L0 : arr(L0).filter(function (q) { return !(isFinite(q.x) && isFinite(q.z)) || (q.x >= r.x0 && q.x <= r.x1 && q.z >= r.z0 && q.z <= r.z1); }); }
  /* O CONTORNO da união das paredes (05/12/2026: cada parede saía com o retângulo dela e os cantos ficavam riscados): cada aresta é partida onde cruza outra
     parede e só o pedaço que fica FORA de todas as outras é desenhado. Aresta sobre a borda do recorte (parede cortada pela ampliação) não sai. */
  function PAR() { return dep("HidParedes", "./hidparedes.js"); }
  function contornoUniao(polys, rec) { return PAR().contornoUniao(polys, rec); }
  function clipAbre(D, pts, ret) {
    D._nClip = (D._nClip || 0) + 1; var id = "hidclip-" + String(DEF_ATUAL && DEF_ATUAL.id || "f").replace(/[^\w-]/g, "_") + "-" + D._nClip;   /* determinístico: regerar dá o MESMO svg (o editor compara byte a byte) */
    var fig = ret ? '<rect x="' + n(pts[0][0]) + '" y="' + n(pts[0][1]) + '" width="' + n(pts[2][0] - pts[0][0]) + '" height="' + n(pts[2][1] - pts[0][1]) + '"/>' : '<polygon points="' + pts.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '"/>';
    D.add('<clipPath id="' + id + '">' + fig + '</clipPath><g clip-path="url(#' + id + ')">');
  }
  /* PLANTA-CHAVE do pavimento (05/12/2026): o pavimento inteiro pequeno, paredes cheias, e o retângulo de cada ampliação da folha */
  function prepChave(c, P) {
    var exs = P.exts.filter(function (x) { return x && x.recorte; }); if (!exs.length) return null;
    var L = K2.amp, a = c.geo.area, e0 = exs[0].total, pv = P.pv, esc = null, i;
    var x0 = Math.min.apply(null, e0.xs), x1 = Math.max.apply(null, e0.xs), z0 = Math.min.apply(null, e0.zs), z1 = Math.max.apply(null, e0.zs), W0 = x1 - x0, H0 = z1 - z0;
    for (i = 0; i < L.escalasChave.length && !esc; i++) { var s0 = 1000 / L.escalasChave[i]; if (W0 * s0 + 2 * K2.folgaVista <= a.w * L.fracW && H0 * s0 + K2.titulo + K2.folgaVista <= a.h * L.fracH) esc = L.escalasChave[i]; }
    esc = esc || L.escalasChave[L.escalasChave.length - 1];
    var s = 1000 / esc, tit = "PLANTA-CHAVE - " + txt(pv.nome).toUpperCase(), sub = "ESC 1:" + esc + " - situação das ampliações", recs = [], vistos = {};
    /* as ampliações que se tocam (água fria e esgoto do mesmo banheiro) viram UM retângulo: dois quase iguais punham "AMPLIAÇÃO 1" em cima de "AMPLIAÇÃO 2" */
    void vistos; exs.forEach(function (x) { var r = { x0: x.recorte.x0, x1: x.recorte.x1, z0: x.recorte.z0, z1: x.recorte.z1 }, mudou = true;
      while (mudou) { mudou = false; for (var q = 0; q < recs.length; q++) { var o = recs[q]; if (o.x0 <= r.x1 && o.x1 >= r.x0 && o.z0 <= r.z1 && o.z1 >= r.z0) { r = { x0: Math.min(r.x0, o.x0), x1: Math.max(r.x1, o.x1), z0: Math.min(r.z0, o.z0), z1: Math.max(r.z1, o.z1) }; recs.splice(q, 1); mudou = true; break; } } }
      recs.push(r); });
    var ctx = exs[0].ctx, polys = [];
    if (ctx.arq) arr(ctx.arq.paredes).concat(arr(ctx.arq.pilares)).forEach(function (w) { if (w && w.pts) polys.push(w.pts); });
    else { try { paredesDoPav(c.modelo && c.modelo.estado, pv).forEach(function (w) { polys.push(w.pts); }); } catch (eP) { polys = []; } }
    var refs = []; if (!polys.length) { try { var CAU = global.CadAmbientesUI; refs = (CAU && CAU.paredesRef ? arr(CAU.paredesRef()) : []).filter(function (w) { return Math.abs(num(w.base, 0) - num(pv.cota, 0)) <= HI().K.tolPiso_m + 0.05; }); } catch (eR) { refs = []; } }   // hid:ok a mesma tolerância das paredes de referência (contextoPlanta)
    var wT = c.AP.largTexto ? Math.max(largTitRv(tit, c.geo), c.AP.largTexto(sub, D0().E.T.nota || 2.5)) : 0;
    return { tipo: "chave", titulo: tit, escala: esc, w: Math.max(W0 * s, wT) + K2.folgaVista * 2, h: H0 * s + K2.titulo + K2.folgaVista,
      desenhar: function (D, x, y, chk) {
        var ox = x + K2.folgaVista - x0 * s, oy = y + K2.folgaVista - z0 * s, Pp = function (q) { return [q[0] * s + ox, q[1] * s + oy]; };
        D._tituloMaxW = Math.max(W0 * s, wT) + K2.folgaVista; tituloVistaRv(D, x + K2.folgaVista, y + H0 * s + K2.folgaVista * 1.5, tit, sub); D._tituloMaxW = null; /* ⚠ 17/12/2026: o título (8,5 mm) encolhe até a largura do bloco — com a planta a 1:100 o nome da planta de água passava por cima do da de esgoto ao lado */
        polys.forEach(function (p) { D.add('<polygon points="' + p.map(Pp).map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + L.preenchChave + '" stroke="none" data-cam="HID-CONTEXTO"/>'); });
        contornoUniao(polys, null).forEach(function (sg) { var A = Pp(sg[0]), B = Pp(sg[1]); D.linha(A[0], A[1], B[0], B[1], "HID-CONTEXTO"); });
        refs.forEach(function (w) { var A = Pp([w.a.x, w.a.z]), B = Pp([w.b.x, w.b.z]); D.linha(A[0], A[1], B[0], B[1], "HID-CONTEXTO"); });
        recs.forEach(function (r, ir) {
          var A = Pp([r.x0, r.z0]), B = Pp([r.x1, r.z1]);
          D.add('<rect x="' + n(A[0]) + '" y="' + n(A[1]) + '" width="' + n(B[0] - A[0]) + '" height="' + n(B[1] - A[1]) + '" fill="none" stroke="' + L.corChave + '" stroke-width="0.35" stroke-dasharray="2 1" data-cam="HID-CHAMADA"/>');
          D.texto(A[0], A[1] - 1.2, "AMPLIAÇÃO" + (recs.length > 1 ? " " + (ir + 1) : ""), 2.5, { cor: L.corChave });
        });
      } };
  }
  function vistaCtx(c, trs, pv, sis) { var o = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) o[k] = c[k]; o.trs = trs; o.pv = pv; if (sis) o.sis = sis; return o; }
  /* AS VISTAS DA TELA de um pavimento (d2p-<nível>): as pedidas em cfg.vistasPav[nome] e as dos níveis do modelo com a mesma cota (BimEdit.niveisAtuais) */
  function vistasDoPav(c, pv) {
    var ids = {}, vp = c.cfg && c.cfg.vistasPav;
    if (vp && pv && vp[pv.nome]) arr(vp[pv.nome]).forEach(function (v) { ids[txt(v)] = 1; });
    var BE = dep("BimEdit", "./bimedit.js");
    try { arr(BE && BE.niveisAtuais ? BE.niveisAtuais() : []).forEach(function (n) { if (n && n.id != null && pv && isFinite(+n.elevacao) && Math.abs(+n.elevacao - pv.cota) < K2.tolVista) ids["d2p-" + String(n.id).replace(/[^\w-]/g, "_")] = 1; }); } catch (eN) { /* sem os níveis: só o que veio pedido */ }
    return ids;
  }
  /* a escala (1:N) da vista da tela onde a etiqueta foi posta: cfg.escalasTela[vista] (teste e pedido explícito), senão a da própria vista (Bim2D.estilo), senão o padrão */
  function escalaDaTela(c, vista) {
    var m = c.cfg && c.cfg.escalasTela, e = m ? +m[txt(vista)] : NaN;
    if (!(e > 0)) { try { var P2 = global.Bim2D, st = P2 && P2.estilo ? P2.estilo(txt(vista)) : null; e = st ? +st.escala : NaN; } catch (eE) { e = NaN; } }
    return e > 0 ? e : K2.escalaTela;
  }
  /* ETIQUETA POSTA NA TELA → PRANCHA (F5): { idDoTubo: { s: texto, x, y: papel (mm) do centro da etiqueta, mx, my: o meio do tubo, ch } } das etiquetas "tubo:*" da(s) vista(s) do pavimento.
     O texto é o do HidEtiquetas (o mesmo da tela); o lugar = a posição automática da etiqueta NA ESCALA DA FOLHA + o deslocamento que a pessoa deu (dx, dy em m do modelo). */
  function etiquetasDoPav(c, trs, pv, esc) {
    var out = {}, est = c.modelo && c.modelo.estado, HE = dep("HidEtiquetas", "./hidetiquetas.js");
    if (!est || !HE || !HE.alvosDaVista || (c.cfg && c.cfg.etiquetasTela === false)) return out;
    var ids = vistasDoPav(c, pv); if (!Object.keys(ids).length) return out;
    var lista = arr(est.identificadores).filter(function (x) { return x && /^tubo:/.test(txt(x.param)) && ids[txt(x.vista)]; });
    if (!lista.length) return out;
    var por = {}; HE.alvosDaVista(est, { yFundo: -Infinity, yCorte: Infinity, yTopo: Infinity }, { compMin: 0, prumadas: false }).tubos.forEach(function (p) { por[p.id] = p; });
    var ok = {}; arr(trs).forEach(function (t) { ok[t.id] = 1; });
    var k = esc / 1000, s2 = 1000 / esc;
    lista.forEach(function (x) {
      var p = por[txt(x.alvo)]; if (!p || !ok[p.id] || p.L < 1e-6) return;
      var tx = HE.textoItem(est, x.alvo, x.param); if (!tx || tx === "?") return;
      var a = HE.posicao(p, k, tx);
      /* o deslocamento (dx, dy) foi medido em metros do modelo NA ESCALA DA TELA (1:escTela): em papel a distância etiqueta↔tubo é dx × 1000 / escTela. Na folha (1:esc) os
         mesmos mm de papel são dx × esc / escTela metros — sem isso a etiqueta puxada 12 mm na tela (1:50) caía a 24 mm numa folha 1:100 e voltava ao lugar errado. */
      var fe = esc / escalaDaTela(c, x.vista);
      out[p.id] = { s: tx, x: (a.x + num(x.dx, 0) * fe) * s2, y: (a.y + num(x.dy, 0) * fe) * s2, mx: p.x * s2, my: p.y * s2, ch: x.ch ? 1 : 0 };
    });
    return out;
  }
  /* COTA DE FUNDO da planta de esgoto/pluvial (F5): a função da tela (HidEtiquetas.cotasFundo), com a faixa do pavimento e o piso acabado dele */
  function cotasFundoDoPav(c, sis, pv, esc, todas) {
    var est = c.modelo && c.modelo.estado, HE = dep("HidEtiquetas", "./hidetiquetas.js");
    if ((sis !== "esgoto" && sis !== "pluvial") || !est || !HE || !HE.cotasFundo || (c.cfg && c.cfg.cotaFundo === false)) return [];
    var caixas = arr(c.rede && c.rede.ligacoes).filter(function (l) { return l && l.tipo === "peca"; }).map(function (l) { return { x: l.x, z: l.z }; });
    var y0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, y1 = pv.sup != null ? pv.sup : pv.topo;
    return HE.cotasFundo(est, { yFundo: y0, yCorte: y1, yTopo: y1, k: esc / 1000 }, { piso: pv.cota, mudancas: true, caixas: caixas, tolInc: K2.cfTolInc, deduplicar: K2.cfDedup }).filter(function (q) { return q.sistema === sis && (todas || !naFolhaDoComodo(c, sis, pv, q)); })
      /* 27/12/2026: a CF da junção a meio metro da caixa, 1 cm acima da dela, repetia a conta que o "i =" do tubo já dá, e a chamada dela não achava caminho entre os balões */
      .filter(function (q, i, L) { return todas || q.caixa || !L.some(function (z) { return z.caixa && Math.abs(z.cf - q.cf) < K2.cfTolCaixa && Math.hypot(z.x - q.x, z.y - q.y) < K2.cfDedup; }); });
  }
  /* ⚠ 26/12/2026: a CF de dentro do banheiro sai na PLANTA AMPLIADA dele (js/hidcaderno.js), não na geral 1:100 — três ou quatro "CF" na mesma caixa sifonada viravam um emaranhado de chamadas
     sobre os tubos. Só quando a folha do cômodo é gerada junto (c.cfSalas); sem ela a geral continua mostrando tudo. */
  function salasAmpliadas(c, pv) { var o = []; Object.keys(c.cfSalas || {}).forEach(function (k) { if (k.split("|")[1] === String(pv.cota)) o = o.concat(c.cfSalas[k]); }); return o; }
  function naFolhaDoComodo(c, sis, pv, q) { return arr(c.cfSalas && c.cfSalas[sis + "|" + pv.cota]).some(function (a) { return q.x >= a.x0 && q.x <= a.x1 && q.y >= a.z0 && q.y <= a.z1; }); }
  /* ⚠ A COLUNA ATRAVESSA O PAVIMENTO; O PONTO DA OUTRA PONTA, NÃO (25/12/2026, casa de referência): o condutor pluvial desce até a caixa do jardim e a planta do 1º pavimento saía com um
     "CI 600mm" ao lado de cada descida, um deles fora da casa. Vale o mesmo para o registro. A faixa é a mais larga das duas que a planta usa (a do esgoto, que desce ao rebaixo, e a da água). */
  /* ⚠ A CAIXA D'ÁGUA E O BARRILETE NÃO SÃO DA PLANTA DO PISO (27/12/2026, HID-01 de um banheiro): no último pavimento a faixa vai até o telhado, e a caixa a +4,60 saía em cheio sobre a bacia,
     com sete tubos, quatro registros e oito rótulos empilhados em volta da coluna. Com a folha do reservatório no jogo (c.folhaResv), a planta do piso leva só a COLUNA que desce e a projeção
     tracejada da caixa; o barrilete, os registros e as bocas estão na planta e no corte do reservatório. Sem aquela folha, tudo continua aqui: informação não some. */
  function caixaAcima(fi, pv) { return !!fi && RE_RESERV.test(txt(fi.famId)) && fi.y - pv.cota > K2.reserv.acimaPiso; }
  function foraDaPlanta(c, pv) {
    var cxs = c.folhaResv ? arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).filter(function (f) { return caixaAcima(f, pv); }).map(function (f) { return txt(f.id); }) : [];
    function doBarrilete(id) { return cxs.some(function (cx) { var p = parteBar(id, cx); return p ? p !== "coluna" : new RegExp("^bar-" + escRx(cx) + "-rg-").test(id); }); }
    var q = { caixas: cxs, tubo: function (t) { return cxs.length > 0 && doBarrilete(txt(t.id)); },
      /* o registro da coluna acima do forro também é da folha do reservatório; o que o usuário abre de pé no cômodo fica na planta */
      acess: function (a) { return cxs.length > 0 && doBarrilete(txt(a.id)) && a.centro.y - pv.cota > K2.reserv.acimaPiso; },
      ponto: function (l) { return cxs.indexOf(txt(l.famInst)) >= 0; } };
    q.uids = !cxs.length ? [] : arr(c.rede && c.rede.trechos).filter(q.tubo).concat(arr(c.rede && c.rede.acessorios).filter(q.acess), arr(c.rede && c.rede.conexoes).filter(function (k) { var r = arr(k.ramos).filter(function (id) { return id != null; }); return r.length > 0 && r.every(function (id) { return doBarrilete(txt(id)); }); })).map(function (k) { return "edit:" + k.id; });
    return q;
  }
  function noNivel(pv) {
    var tol = HI().K.tolPiso_m, y0 = Math.min(pv.base != null ? pv.base : pv.cota, pv.cota) - tol, y1 = Math.max(pv.sup != null ? pv.sup : pv.topo, pv.topo != null ? pv.topo : -Infinity) + tol;
    return function (p) { return !p || !(p.y < y0 || p.y > y1); };
  }
  /* a ponta da folha aberta das portas que dão para FORA da planta (27/12/2026: o arco da porta de entrada passava por cima do título da vista). A mesma conta do js/arqdesenho.js vaosPlanta */
  function pontasDePorta(c, pv, xs, zs) {
    var L = null, porId = {}, x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs);
    try { L = listasArq(c, pv); } catch (e) { L = null; } if (!L) return [];
    L.edif.forEach(function (w) { porId[w.id] = w; });
    return L.vaos.filter(function (v) { return porId[v.parede] && v.tipo !== "janela" && !/correr/i.test(txt(v.famId)) && v.x >= x0 && v.x <= x1 && v.z >= z0 && v.z <= z1; }).map(function (v) {
      var th = num(v.rotY, porId[v.parede].rotY), a = (v.maoDireita ? 1 : -1) * v.largura / 2, b = (v.abreFora ? 1 : -1) * v.largura; return [v.x + Math.cos(th) * a + Math.sin(th) * b, v.z - Math.sin(th) * a + Math.cos(th) * b];
    });
  }
  /* ⚠ 28/12/2026 (pedido 241, planta de água: "CH" por cima da haste do registro): na tela a planta é a FOTO de cima do modelo, e o registro de verdade
     (haste, volante, acabamento) passa da caixinha do símbolo. A pegada da peça, pela mesma geometria do 3D, entra como obstáculo do rótulo. */
  function pegadaRegistros(rede, trs, s, noPapel) {
    var Hg = dep("HidGeo", "./biminstgeo.js"), BI = dep("BimInst", "./biminst.js"), BC = dep("BimInstColocar", "./biminstcolocar.js"), ids = {}, out = [];
    if (!Hg || !Hg.registro) return out;
    trs.forEach(function (t) { ids[t.id] = 1; });
    arr(rede.acessorios).forEach(function (a) {
      if (!(ids[a.trecho] || ids[a.novoId]) || !a.centro || !a.dir || (noPapel && !noPapel(a.centro, a))) return;
      var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      try {
        var V0 = (BI && BI.ACESSORIOS && BI.ACESSORIOS[a.acessorio] && BI.ACESSORIOS[a.acessorio].variantes[a.variante]) || {};
        var rg = Hg.registro({ centro: a.centro, dir: a.dir, comprimento: a.comprimento, dn: a.dn, material: a.material, variante: a.variante, acessorio: a.acessorio, varMaterial: V0.material, base: a.base },
          { lod: "longe", frente: BC && BC.frenteAcessorio ? BC.frenteAcessorio(a) : null });
        arr(rg && rg.partes).forEach(function (pt) {
          var v = (pt.malha && pt.malha.pos) || [];
          for (var i = 0; i + 2 < v.length; i += 3) { x0 = Math.min(x0, v[i]); x1 = Math.max(x1, v[i]); z0 = Math.min(z0, v[i + 2]); z1 = Math.max(z1, v[i + 2]); }
        });
      } catch (e) { return; /* sem a malha: fica a caixa do símbolo, que já é obstáculo */ }
      if (isFinite(x0)) out.push([x0 * s, z0 * s, x1 * s, z1 * s]);
    });
    return out;
  }
  function prepPlanta(c, sis, trs, pv, esc, titulo, phsMarca) {
    var cc = vistaCtx(c, trs, pv, sis), ex = extensaoPlanta(c, trs, pv), s2 = 1000 / esc, medio = true, mkE = esc > K2.marcaElev.escMax ? [] : marcasElevPrep(phsMarca, s2);   /* ⚠ só na 1:50 ou maior (na referência a marca está no DETALHE 1:50; na 1:100 da casa os círculos de 12 mm cobriam cômodos de 2 m) */   /* 14/11/2026: a planta sai SEMPRE com o desenho do modelo (o "baixo" de linha única salvo em projeto antigo não vale mais — o Rogério: "é para sair do mesmo jeito" do sistema) */
    var fm = medio ? formasDe(cc, trs) : null, FP = foraDaPlanta(c, pv), nivelOk = noNivel(pv);
    var noPapel = function (p, ac) { return nivelOk(p) && !(ac ? FP.acess(ac) : FP.ponto(p)); };
    var proj = sis !== "agua_fria" || !FP.caixas.length ? [] : caixasReais(c.modelo).filter(function (q) { return q.diametro && FP.caixas.indexOf(q.id) >= 0; });
    var pr = plantaPrim(c.rede, c.ix, sis, trs, c.pavs, s2, { medio: medio, nome: c.nomeAp, colunas: c.colunas, obstaculos: obstaculosFormas(fm, s2).concat(mkE.map(function (m) { return m.box; }), pegadaRegistros(c.rede, trs, s2, noPapel)), segExtra: bordasTubo(fm, s2, 0, 0), deTubo: deTubo, noPapel: noPapel,
      extras: proj.map(function (q) { var r = q.diametro / 2, d45 = r * Math.SQRT1_2; return { id: "proj:" + q.id, s: K2.reserv.rotProj + q.nome, anchors: [[-d45, -d45], [-d45, d45], [d45, -d45], [d45, d45], [-r, 0], [r, 0]].map(function (v) { return [(q.x + v[0]) * s2, (q.z + v[1]) * s2]; }) }; }), etiquetas: etiquetasDoPav(c, trs, pv, esc), cotasFundo: dentroRec(ex.recorte, cotasFundoDoPav(c, sis, pv, esc)), cotasTrechos: !ex.recorte && !(c.cfg && c.cfg.cotaTrechos === false), cotaFora: salasAmpliadas(c, pv), semSub: function (p) { return arr(c.salasAgua && c.salasAgua[pv.cota]).some(function (am) { return p.x >= am.x0 && p.x <= am.x1 && p.z >= am.z0 && p.z <= am.z1; }); } });
    arr(pr.avisos).forEach(function (m) { c.avisos.push(m); });
    var bb = bbox(pr), xs = ex.xs, zs = ex.zs;
    bb = { x0: Math.min(bb.x0, Math.min.apply(null, xs) * s2), y0: Math.min(bb.y0, Math.min.apply(null, zs) * s2), x1: Math.max(bb.x1, Math.max.apply(null, xs) * s2), y1: Math.max(bb.y1, Math.max.apply(null, zs) * s2) };
    if (!ex.recorte && !(c.cfg && c.cfg.arquitetura === false)) pontasDePorta(c, pv, xs, zs).forEach(function (q) { bb.x0 = Math.min(bb.x0, q[0] * s2); bb.y0 = Math.min(bb.y0, q[1] * s2); bb.x1 = Math.max(bb.x1, q[0] * s2); bb.y1 = Math.max(bb.y1, q[1] * s2); });
    mkE.forEach(function (m) { bb.x0 = Math.min(bb.x0, m.box[0]); bb.y0 = Math.min(bb.y0, m.box[1]); bb.x1 = Math.max(bb.x1, m.box[2]); bb.y1 = Math.max(bb.y1, m.box[3]); });   /* a marca de elevação fica dentro do bloco da vista */
    var tit = titulo, sub = "ESC 1:" + esc + (ex.recorte ? " - AMPLIAÇÃO (ver planta-chave)" : (medio ? " - nível de detalhe ALTO" : ""));
    return { tipo: "planta", titulo: tit, escala: esc, bbY0: bb.y0, w: Math.max(bb.x1 - bb.x0, largTitRv(tit, c.geo)) + K2.folgaVista * 2, h: bb.y1 - bb.y0 + K2.titulo + K2.folgaVista,
      desenhar: function (D, x, y, chk) {
        /* o NOME da planta vai EMBAIXO do desenho, com a escala (14/11/2026 — o Rogério: "o nome da planta fica embaixo, com a escala, certinho") */
        var ox = x + K2.folgaVista - bb.x0, oy = y + K2.folgaVista - bb.y0;
        D._tituloMaxW = Math.max(bb.x1 - bb.x0, largTitRv(tit, c.geo)) + K2.folgaVista; tituloVistaRv(D, x + K2.folgaVista, y + (bb.y1 - bb.y0) + K2.folgaVista * 1.5, tit, sub); D._tituloMaxW = null; /* ⚠ 17/12/2026: o título (8,5 mm) encolhe até a largura do bloco — com a planta a 1:100 o nome da planta de água passava por cima do da de esgoto ao lado */
        marcasChamada(D, c, pv, s2, ox, oy);   /* as chamadas de detalhe do usuário, como na referência */
        marcasElev(D, mkE, ox, oy);
        /* ⚠ PLANTA = A VISTA DE CIMA DO PRÓPRIO MODELO (14/11/2026 — o Rogério marcou em vermelho os joelhos e luvas em "caixa cinza"
           da planta: "nunca mais eu quero falar sobre essa modelagem que não fica com as peças de acordo com o sistema; não quero isso
           nunca mais"). Com o 3D aberto, a foto ortográfica de cima (tubo, conexão e louça como modelados; o sistema da folha em cor, o
           outro em meio-tom) fica por BAIXO e o vetor só anota (parede hachurada, porta, rótulo, cota, seta). Sem o 3D (Node/teste), o
           desenho vetorial de antes. */
        var rp = fotoPlanta(c, sis, trs, pv, bb, s2, { ocultar: FP.uids });
        if (rp) D.add('<image data-im="' + rp.key + '" x="' + n(ox + bb.x0) + '" y="' + n(oy + bb.y0) + '" width="' + n(bb.x1 - bb.x0) + '" height="' + n(bb.y1 - bb.y0) + '" preserveAspectRatio="none" href="' + rp.href + '"/>');
        /* 05/12/2026: a louça sai em CONTORNO vetorial cinza por cima da foto (na foto ela é translúcida e sumia no fundo claro) */
        var ctxD = {}; for (var kc in ex.ctx) if (Object.prototype.hasOwnProperty.call(ex.ctx, kc)) ctxD[kc] = ex.ctx[kc];
        if (rp) ctxD.soContorno = true;
        if (ex.recorte) { var rcL = ex.recorte; ctxD.recorte = rcL; ctxD.loucas = arr(ex.ctx.loucas).filter(function (sg) { var mx = (sg[0][0] + sg[1][0]) / 2, mz = (sg[0][2] + sg[1][2]) / 2; return mx >= rcL.x0 && mx <= rcL.x1 && mz >= rcL.z0 && mz <= rcL.z1; }); }
        else { var rgP = regiaoDaPlanta(ex); if (rgP) ctxD.recorte = rgP; }
        /* o nome do cômodo se ajeita em volta dos rótulos da tubulação (e não o contrário): quem perde o lugar dentro sai para o lado, com a guia, sem passar do bloco desta vista */
        var boxesPr = arr(pr.textos).concat(arr(pr.simbolos)).map(function (t) { return t.box; }).concat(mkE.map(function (m) { return m.box; })).filter(Boolean).map(function (b) { return [b[0] + ox, b[1] + oy, b[2] + ox, b[3] + oy]; });
        desenharContexto(D, ctxD, s2, ox, oy, (medio ? bordasTubo(fm, s2, ox, oy) : []).concat(arr(pr.linhas).filter(function (l) { return l.tipo === "chamada"; }).map(function (l) { return [l.x1 + ox, l.y1 + oy, l.x2 + ox, l.y2 + oy]; })),
          { obst: boxesPr, area: [ox + bb.x0 - K2.folgaVista / 2, oy + bb.y0 - K2.folgaVista / 2, ox + bb.x1 + K2.folgaVista / 2, oy + bb.y1] });
        proj.forEach(function (q) { D.add('<circle cx="' + n(q.x * s2 + ox) + '" cy="' + n(q.z * s2 + oy) + '" r="' + n(q.diametro / 2 * s2) + '" fill="none" stroke="' + K2.reserv.corProj + '" stroke-width="0.18" stroke-dasharray="2 1.2" data-cam="HID-CONTEXTO"/>'); });
        if (sis === "gas") rotulosGas(D, c, pv, s2, ox, oy, chk);
        marcarVistos(D, trs);
        if (medio) { if (!rp) formasPlanta(D, cc, trs, s2, ox, oy, fm); bordasTubo(fm, s2, ox, oy).forEach(function (q) { chk.tubos.push(q); }); }
        desenhar(D, pr, ox, oy, chk);
        c.prims.push(pr);
      } };
  }
  /* R02: na planta de GÁS aparecem o ABRIGO (contorno da família ra-gas-abrigo + legenda "ABRIGO GLP 2 x P13") e o PONTO do cooktop (cota e DN) — na R01 só o fio de cobre saía */
  function rotulosGas(D, c, pv, s, ox, oy, chk) {
    var est = c.modelo && c.modelo.estado, ab = null;
    arr(est && est.familias).forEach(function (f) { if (/^ra-gas-abrigo/.test(txt(f.famId))) ab = f; });
    var trs = arr(c.rede && c.rede.trechos).filter(function (t) { return t.sistema === "gas"; });
    if (!trs.length) { D.texto(ox + 5, oy + 5, "REDE DE GÁS NÃO TRAÇADA NO MODELO - PENDÊNCIA", 3, { cor: K2.vermelho }); return; }
    if (ab) {
      try {
        linhasLoucas(est, c.modelo.avaliarFam, [0, 1, 0], function (fi) { return fi.id === ab.id; }).forEach(function (sg) { D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-GAS-TUBO"); });
      } catch (e) { c.avisos.push("Abrigo de gás: contorno não desenhado (" + (e && e.message) + ")."); }
      D.texto(ab.x * s + ox + 9, ab.z * s + oy - 4, "ABRIGO GLP (2 x P13)", 2.3, { peso: 0.2 });   /* texto em preto: o amarelo do gás não se lê no papel branco */
    }
    var fim = null; trs.forEach(function (t) { [t.p1, t.p2].forEach(function (q) { if (!fim || q.y > fim.y) fim = q; }); });
    if (fim) D.texto(fim.x * s + ox + 4, fim.z * s + oy + 5, "PONTO DO COOKTOP +" + br(fim.y - pv.cota, 2) + " - cobre ø15 embutido", 2.1, {});
  }
  var _D0 = null;
  /* DWG POR VIEWPORTS (15/11/2026): cada VISTA da folha (planta, corte, isométrico, detalhe, esquema, reservatório, tabela) vai num grupo
     data-bloco="<tipo>-NN" data-escala="1:50" (ou "sem" = sem escala: fica no layout, em mm de papel) — o MESMO contrato de js/arqdiagrama.js; o
     exportador CAD (js/arqcad.js) monta uma viewport travada por bloco com escala. escala = "1:50" | número (50) | função(resultado) → uma dessas. */
  function escalaBloco(e) { var m = /^1\s*:\s*(\d+)$/.exec(txt(e)); if (!m && typeof e === "number" && isFinite(e) && e > 0) return "1:" + e; return m ? "1:" + m[1] : "sem"; }
  /* ETAPA 3: cada bloco leva data-chave = a chave ESTÁVEL da vista (ambiente × grupo × pavimento, ou o título da folha + a ordem do bloco): é por ela que o ajuste manual
     (js/hidpranchasedit.js) acha a vista de novo depois de regerar, mesmo que a numeração das folhas tenha mudado */
  function blocoAbre(D, tipo, esc0, r, chave) {
    D._nBloco = (D._nBloco || 0) + 1;
    var X = EDT(), ch = txt(chave) || (X ? X.chaveBloco(tipo, DEF_ATUAL ? tituloDaChave(DEF_ATUAL.titulo) : "", D._nBloco) : "");
    return '<g data-bloco="' + txt(tipo).toLowerCase() + "-" + dois(D._nBloco) + '" data-x="' + n(r.x) + '" data-y="' + n(r.y) + '" data-w="' + n(r.w) + '" data-h="' + n(r.h) + '" data-escala="' + escalaBloco(esc0) + '"' + (ch ? ' data-chave="' + esc(ch) + '"' : "") + ">";
  }
  function blocoVista(D, tipo, esc0, r, fn, chave) {
    var i0 = D.s.length, res; D.s.push("");
    try { res = fn(); } finally { D.s.push("</g>"); D.s[i0] = blocoAbre(D, tipo, typeof esc0 === "function" ? esc0(res) : esc0, r, chave); }
    return res;
  }
  function D0() { if (!_D0) _D0 = new (AP().Desenho)(estilo(), null); return _D0; }
  /* o DE do tubo (mm) pelo catálogo de geometria: a folga do rótulo começa na BORDA do tubo cheio, não no eixo */
  function deTubo(t) { var G = GEO(), k = null; try { k = G ? G.cotasTubo(t.material, t.dn) : null; } catch (e) { k = null; } return k && k.de > 0 ? k.de : +t.dn || 0; }
  /* AS CADEIAS DE COTA DA ELEVAÇÃO (em cm): horizontal embaixo do piso (entre os pontos ao longo da parede) e vertical do piso acabado até cada altura de ponto, à ESQUERDA
     (pontos da metade esquerda) e à DIREITA (pontos da metade direita). s = mm de papel por metro; usada pela folha de cortes e pelo caderno (vista cotada do ambiente). */
  function cadeiasElevacao(D, d, ph, s, ox, oy, chk, o) {
    o = o || {}; var E0 = K2.elev, nSg = D.sg.length, cm = function (a0, b0) { return br((a0 - b0) / s, 2); };   /* ⚠ 17/12/2026 (o Rogério, PDF (13) × referência): cota em METRO com vírgula ("0,30"), como a referência (que usa metro; a vírgula é a norma brasileira). Era cm ("30"). */
    var cxs = d.cotaXs.filter(function (xx, i, A) { return i === 0 || xx - A[i - 1] >= E0.minTrecho || i === A.length - 1; });
    if (cxs.length > 2) {
      var P = cxs.map(function (xx) { return [xx + ox, d.yFundo + oy + (o.folgaH != null ? o.folgaH : E0.folgaH)]; }), vals = [];
      for (var i = 0; i + 1 < cxs.length; i++) vals.push(cm(cxs[i + 1], cxs[i]));
      D.cadeia(P, 0, vals, { foraSeUnico: true, offs: [-3, -6] });   /* ⚠ offs (17/12/2026): o número de trecho curto sai para fora da cadeia e, com a cota em metro ("0,66"), podia cair no rótulo do ponto ("RG +1,80"); se cair em texto, a cadeia desce mais longe do desenho */
    }
    if (!o.semCotaV) [[d.cotaYsE, -ph.cotaV], [d.cotaYsD, d.w + ph.cotaV]].forEach(function (lado) {
      var ys = arr(lado[0]).slice().sort(function (p0, q0) { return q0 - p0; });   /* papel: de baixo para cima */
      /* ⚠ o ponto ABAIXO do piso (saída a −0,35) entra na ordem (22/12/2026): a cadeia começava no piso, descia até ele e subia de volta — saíam "-0,35" e
         "0,55" um sobre o outro, cota negativa e a altura do ponto seguinte medida a partir do fundo. O piso é sempre um dos pontos da cadeia. */
      ys = ys.filter(function (v) { return Math.abs(v - d.yPiso) >= E0.minTrecho; }).concat([d.yPiso]).sort(function (p0, q0) { return q0 - p0; });
      var ysF = []; ys.forEach(function (v) { if (!ysF.length || Math.abs(v - ysF[ysF.length - 1]) >= E0.minTrecho) ysF.push(v); else if (v === d.yPiso) ysF[ysF.length - 1] = v; });
      if (ysF.length < 2) return;
      var PV = ysF.map(function (v) { return [lado[1] + ox, v + oy]; }), vv = [];
      for (var r = 0; r + 1 < ysF.length; r++) vv.push(cm(ysF[r], ysF[r + 1]));
      D.cadeia(PV, 0, vv, { foraSeUnico: true, desde: PV.map(function () { return false; }), offs: lado[1] < 0 ? [3, 6] : [-3, -6] });   /* para FORA do desenho (esquerda: off +; direita: off −), mesma razão da cadeia horizontal */
    });
    /* devolve o ponto mais BAIXO que as cadeias ocuparam (com os tiques): a cadeia horizontal DESCE quando o número cai num texto, e quem põe o título embaixo precisa saber */
    var yMaxC = -Infinity; for (var q = nSg; q < D.sg.length; q++) { chk.cotas.push(D.sg[q]); yMaxC = Math.max(yMaxC, D.sg[q][1], D.sg[q][3]); }
    return { yMax: yMaxC };
  }
  function prepCorte(c, ph, a, escFixa) {
    var esc = escFixa || null, j, pv = ph.pv;
    for (j = 0; j < K2.escalasCorte.length && !esc; j++) {
      var s0 = 1000 / K2.escalasCorte[j], ww = ph.w.L * s0 + K2.folgaCorte * 2 + 2 * (K2.elev.cotaV + K2.elev.margemV), hh = (Math.min(ph.w.y1, pv.topo) - pv.cota + K2.cortePiso) * s0 + K2.folgaCorte * 3 + K2.titulo;
      if (ww <= a.w * K2.corteFracW && hh <= a.h * K2.corteFracH) esc = K2.escalasCorte[j];
    }
    ph.escala = esc || K2.escalasCorte[K2.escalasCorte.length - 1];
    ph.cotaV = K2.elev.cotaV;
    var d = desenhoCorte(c, ph, 1000 / ph.escala), bb = bbox(d), KI = HI().K, mV = K2.elev.margemV + K2.elev.cotaV;
    var tit = K2.elev.titulo + " - " + nomeElevacao(ph.nome, ph.letra), wEl = Math.max(bb.x1 - bb.x0 + 2 * mV, largTitRv(tit, c.geo) * K2.elev.tituloK);   /* ⚠ TODAS as elevações com o MESMO título (62 % do da planta, ~5,3 mm): no tamanho cheio o nome longo alargava o bloco e as elevações não cabiam junto das plantas */
    var refazer = function (e) { var q = {}; for (var kq in ph) if (Object.prototype.hasOwnProperty.call(ph, kq)) q[kq] = ph[kq]; return [prepCorte(c, q, a, e)]; };   /* cópia: o ph guarda a escala com que a elevação é desenhada */
    return { tipo: "corte", ph: ph, ref: { g: "corte", e: ph.escala, i: 0, monta: refazer }, titulo: tit, escala: ph.escala, w: wEl + K2.folgaVista * 2, h: Math.max(bb.y1, d.yFundo) - bb.y0 + K2.folgaCorte / 2 + K2.elev.folgaTit * 2 + K2.elev.alturaTit + K2.folgaVista * 2,
      desenhar: function (D, x, y, chk) {
        var ox = x + K2.folgaVista - bb.x0 + mV, oy = y + K2.folgaVista - bb.y0;
        desenhar(D, d, ox, oy, chk);
        /* a cadeia de cotas não tem trecho de menos de 4 mm de papel (7 cm a 1:25): o número não cabe entre as chamadas e saía em cima de uma cota
           (rótulo × cota na parede hidráulica 15 do projeto exemplo, 25/10/2026) — o ponto que cai tão perto do anterior fica de fora da cadeia */
        var cd = cadeiasElevacao(D, d, ph, 1000 / ph.escala, ox, oy, chk, { folgaH: K2.folgaCorte / 2 });
        /* 26/12/2026 (HID-03 de obra real): a cadeia desce quando o número cai num rótulo e cortava o título; ele vai abaixo do que a cadeia ocupou de verdade (como na folha do ambiente) */
        var yTit = oy + d.yFundo + K2.folgaCorte / 2 + K2.elev.folgaTit * 2; if (cd && isFinite(cd.yMax)) yTit = Math.max(yTit, cd.yMax + K2.elev.folgaTit / 2);
        /* o título vai EMBAIXO da elevação: o número da parede no círculo e a escala (padrão das outras vistas) */
        D._tituloK = K2.elev.tituloK; D._tituloMaxW = wEl; tituloVistaRv(D, x + K2.folgaVista, yTit, tit, "ESC 1:" + ph.escala); D._tituloMaxW = null; D._tituloK = null; referenciaElev(D, ph);   /* ⚠ 17/12/2026: o número é o da VISTA NA FOLHA (sequência da referência, como as plantas); o nº da parede (ph.n) repetia o "1" da planta na mesma folha e nada na planta remete a ele */
        arr(d.avisos).forEach(function (m) { c.avisos.push(m); });
        c.prims.push(d);
      } };
  }
  /* a escala das plantas do pavimento: a fixa se couber; senão a MAIOR da lista que cabe para todas */
  function escalaDoPav(c, exts) {
    var a = c.geo.area, fixa = num(c.cfg && c.cfg.escala, null), folga = K2.folgaVista * 2 + K2.folgaRotulos;
    function cabe(e) { var s = 1000 / e; return exts.every(function (x) { return x.W * s + folga <= a.w && x.H * s + folga + K2.titulo <= a.h; }); }
    if (fixa && cabe(fixa)) return fixa;
    /* o piso da escala (1:100) vale para o PAVIMENTO INTEIRO; a planta AMPLIADA (cfg.ampliacao, recorte do ambiente) e a escala escolhida pelo usuário podem ser maiores */
    var minE = fixa || exts.some(function (x) { return x && x.recorte; }) ? 0 : K2.escalaPlantaMin;
    for (var i = 0; i < K2.escalas.length; i++) if (K2.escalas[i] >= minE && cabe(K2.escalas[i])) {
      if (fixa) c.avisos.push("Não coube na 1:" + fixa + " escolhida; saiu na 1:" + K2.escalas[i] + " (a maior que cabe sem cortar).");
      return K2.escalas[i];
    }
    c.avisos.push("A rede não cabe nem na menor escala (1:" + K2.escalas[K2.escalas.length - 1] + ") — dividir por ambiente ou usar folha maior.");
    return K2.escalas[K2.escalas.length - 1];
  }
  /* prateleiras: a vista vai à direita da anterior se couber; senão, linha nova; folha nova quando acaba a altura */
  function empacotar(itens, a, agrupar) {
    /* PRIMEIRA QUE CABE: cada vista tenta as folhas já abertas (à direita na linha atual ou numa linha nova embaixo) antes de
       abrir outra — o corte que sobra entra ao lado da planta de água fria em vez de ficar sozinho numa folha */
    var folhas = [];
    /* ⚠ ENCAIXE NO VÃO (17/12/2026, PDF do Rogério com as plantas na 1:100): só prateleira deixava o 5º corte SOZINHO numa folha (14 % ocupada)
       com espaço sobrando embaixo dos cortes mais baixos. Antes de abrir folha nova, a vista tenta os cantos livres ao lado e embaixo de cada
       vista já posta, sem encostar em nenhuma (a folha passa a ser centrada como bloco único) */
    var G = K2.entreVistas;
    function livreEm(f, x, y, it) {
      if (x < 0 || y < 0 || x + it.w > a.w || y + it.h > a.h) return false;
      return f.itens.every(function (q) { return x + it.w + G <= q.px || q.px + q.w + G <= x || y + it.h + G <= q.py || q.py + q.h + G <= y; });
    }
    function cabeEm(f, it) {
      if (f.x + it.w <= a.w && f.y + it.h <= a.h && (!f.livre || livreEm(f, f.x, f.y, it))) return { x: f.x, y: f.y, nova: false };
      var y2 = f.y + f.hl + G;
      if (it.w <= a.w && y2 + it.h <= a.h && (!f.livre || livreEm(f, 0, y2, it))) return { x: 0, y: y2, nova: true };
      var cands = [];
      f.itens.forEach(function (q) { cands.push([q.px + q.w + G, q.py], [q.px, q.py + q.h + G], [0, q.py + q.h + G]); });
      cands.sort(function (u, v) { return u[1] - v[1] || u[0] - v[0]; });
      for (var i = 0; i < cands.length; i++) if (livreEm(f, cands[i][0], cands[i][1], it)) return { x: cands[i][0], y: cands[i][1], nova: false, livre: true };
      return null;
    }
    itens.forEach(function (it) {
      var f = null, pos = null;
      if (agrupar !== false) for (var i = 0; i < folhas.length && !pos; i++) { pos = cabeEm(folhas[i], it); if (pos) f = folhas[i]; }
      if (!pos) { f = { itens: [], x: 0, y: 0, hl: 0 }; folhas.push(f); pos = { x: 0, y: 0, nova: false }; }
      if (pos.livre) { f.livre = true; it.px = pos.x; it.py = pos.y; it.linha = "livre"; f.itens.push(it); return; }   /* no vão: o cursor da prateleira fica onde estava */
      if (pos.nova) { f.y = pos.y; f.x = 0; f.hl = 0; }
      it.px = pos.x; it.py = pos.y; it.linha = pos.y; f.itens.push(it);
      f.x = pos.x + it.w + K2.entreVistas; f.hl = Math.max(f.hl, it.h);
    });
    /* o bloco de cada folha centrado na área útil; cada linha centrada na largura */
    folhas.forEach(function (fl) {
      var linhas = {}, alt = 0;
      if (fl.livre) {   /* bloco único: centrar linha a linha moveria a vista do vão para cima da vizinha */
        var x1 = 0; fl.itens.forEach(function (it) { x1 = Math.max(x1, it.px + it.w); alt = Math.max(alt, it.py + it.h); });
        var dxL = (a.w - x1) / 2, dyL = (a.h - alt) / 2; fl.itens.forEach(function (it) { it.px += dxL; it.py += dyL; });
        fl.ocupacao = fl.itens.reduce(function (s0, it) { return s0 + it.w * it.h; }, 0) / (a.w * a.h); return;
      }
      fl.itens.forEach(function (it) { (linhas[it.linha] = linhas[it.linha] || []).push(it); alt = Math.max(alt, it.py + it.h); });
      Object.keys(linhas).forEach(function (k) { var l = linhas[k], larg0 = l[l.length - 1].px + l[l.length - 1].w, dx = (a.w - larg0) / 2; l.forEach(function (it) { it.px += dx; }); });
      var dy = (a.h - alt) / 2; fl.itens.forEach(function (it) { it.py += dy; });
      fl.ocupacao = fl.itens.reduce(function (s0, it) { return s0 + it.w * it.h; }, 0) / (a.w * a.h);
    });
    return folhas;
  }
  function folhaVistas(c) {
    var D = c.D, a = c.geo.area, escs = {}, nl = [];
    arr(c.vistas).forEach(function (it) { escs["1:" + it.escala] = 1; if (it.naoLiberado) nl.push(it.naoLiberado); blocoVista(D, it.tipo === "corte" || /^(reservatorio|corte-sanitario)/.test(it.tipo) ? it.tipo : it.tipo === "chave" ? "chave" : "planta", "1:" + it.escala, { x: a.x + it.px, y: a.y + it.py, w: it.w, h: it.h }, function () { it.desenhar(D, a.x + it.px, a.y + it.py, c.chk); }, it.tipo === "chave" ? "chave|" + it.titulo : undefined); });
    return { escala: Object.keys(escs).join(" / ") || "INDICADA", naoLiberado: nl.join("  |  ") };
  }

  /* ------------------------------------------------------------ ARQUITETURA EM MEIO-TOM (contexto da planta e do corte) */
  /* a parede no plano (x, z): os 4 cantos da caixa do BimEdit (cx, cz, comprimento, espessura, rotY) */
  function paredePlanta(w) {
    var co = Math.cos(w.rotY || 0), si = Math.sin(w.rotY || 0), ux = co, uz = -si, nx = si, nz = co, hl = w.comprimento / 2, he = w.espessura / 2;
    return { c: [w.cx, w.cz], u: [ux, uz], n: [nx, nz], L: w.comprimento, esp: w.espessura, y0: w.cy - w.altura / 2, y1: w.cy + w.altura / 2, id: w.id,
             pts: [[w.cx - ux * hl - nx * he, w.cz - uz * hl - nz * he], [w.cx + ux * hl - nx * he, w.cz + uz * hl - nz * he],
                   [w.cx + ux * hl + nx * he, w.cz + uz * hl + nz * he], [w.cx - ux * hl + nx * he, w.cz - uz * hl + nz * he]] };
  }
  function paredesDoPav(estado, pv) {
    return arr(estado && estado.caixas).filter(function (w) { return w && w.tipo === "parede" && w.comprimento > 0 && w.espessura > 0 && w.altura > 0; })
      .map(paredePlanta).filter(function (w) { return !pv || (w.y1 > pv.cota + HI().K.tolPiso_m && w.y0 < pv.topo - HI().K.tolPiso_m); });
  }
  /* as paredes perto da rede (até 1 m da caixa dos trechos) e as louças do pavimento */
  function contextoPlanta(c, xs, zs) {
    var pv0 = c.pv || c.pavs[0], La = c.cfg && c.cfg.fundoArq === false ? null : listasArq(c, pv0);
    if (La && La.edif.length) {
      /* a extensão é a do pavimento inteiro (paredes da edificação + pilares), não a do tubo */
      var ps = La.edif.concat(La.pilares), px = [], pz = [];
      ps.forEach(function (w) { arr(w.pts).forEach(function (q) { px.push(q[0]); pz.push(q[1]); }); });
      var loucas0 = [];
      var ehL0 = ehLoucaDe(c.redeTotal || c.rede);
      try { loucas0 = linhasLoucas(c.modelo.estado, c.modelo.avaliarFam, [0, 1, 0], function (fi) { return ehL0(fi) && !(c.folhaResv && caixaAcima(fi, pv0)) && fi.y >= pv0.cota - HI().K.tolPiso_m - K2.cortePiso && fi.y < pv0.topo; }); } catch (e0) { loucas0 = []; }
      return { paredes: [{ pts: [[Math.min.apply(null, px), Math.min.apply(null, pz)], [Math.max.apply(null, px), Math.max.apply(null, pz)]] }], loucas: loucas0, arq: La, c: c };
    }
    var est = c.modelo && c.modelo.estado, pv = c.pv || c.pavs[0], m = K2.ambFolga;
    var x0 = Math.min.apply(null, xs) - m, x1 = Math.max.apply(null, xs) + m, z0 = Math.min.apply(null, zs) - m, z1 = Math.max.apply(null, zs) + m;
    /* 27/11/2026 (caderno HID-R00 do Rogério: "a planta do térreo ficou cortada"): com o DWG vinculado as paredes são de REFERÊNCIA (js/cadambientesui.js), não
       entram nas paredes da arquitetura e a planta recortava em volta do tubo. A extensão passa a ser o pavimento inteiro do desenho, como com arquitetura modelada. */
    try {
      var CAU = global.CadAmbientesUI, pr = CAU && CAU.paredesRef ? arr(CAU.paredesRef()) : [];
      pr = pr.filter(function (w) { return Math.abs(num(w.base, 0) - num(pv.cota, 0)) <= HI().K.tolPiso_m + 0.05; });   // hid:ok 5 cm além da tolerância de piso: a base da parede de referência é a cota do nível
      pr.forEach(function (w) { [w.a, w.b].forEach(function (q) { x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); z0 = Math.min(z0, q.z); z1 = Math.max(z1, q.z); }); });
    } catch (eR) { /* sem as paredes do desenho: o recorte de sempre */ }
    /* o CÔMODO inteiro: a caixa cresce até os ambientes que a rede toca (a parede da frente do banheiro, longe dos tubos, entra) */
    arr(c.ambientes).forEach(function (am) { if (am.x1 >= x0 && am.x0 <= x1 && am.z1 >= z0 && am.z0 <= z1) { x0 = Math.min(x0, am.x0); x1 = Math.max(x1, am.x1); z0 = Math.min(z0, am.z0); z1 = Math.max(z1, am.z1); } });
    var paredes = paredesDoPav(est, pv).filter(function (w) { return w.pts.some(function (q) { return q[0] >= x0 && q[0] <= x1 && q[1] >= z0 && q[1] <= z1; }) || !!recortaEixo(w, { x0: x0, x1: x1, z0: z0, z1: z1 }); });
    /* as louças, metais e equipamentos pelo CONTORNO REAL de planta (silhueta e vincos da malha vista de cima) */
    var loucas = [];
    try {
      loucas = linhasLoucas(est, c.modelo.avaliarFam, [0, 1, 0], function (fi) { return !(c.folhaResv && caixaAcima(fi, pv)) && fi.y >= pv.cota - HI().K.tolPiso_m - K2.cortePiso && fi.y < pv.topo && fi.x >= x0 && fi.x <= x1 && fi.z >= z0 && fi.z <= z1; });
    } catch (e) { loucas = []; }
    return { paredes: paredes, loucas: loucas, extensao: { x0: x0, x1: x1, z0: z0, z1: z1 } };
  }
  function poliCheio(D, pts, fill, cor, mm, cam) {
    D.traco(pts, true);
    D.add('<polygon points="' + pts.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + fill + '"' + (cor ? ' stroke="' + cor + '" stroke-width="' + n(mm) + '" stroke-linejoin="round"' : ' stroke="none"') + (cam ? ' data-cam="' + cam + '"' : "") + "/>");
  }
  /* a camada (layer) vai no SVG (data-cam): o DXF sai com os nomes do padrão (HID-AF-TUBO…), não por palpite da cor */
  function marcarCamadas(D) {
    D._semNegrito = true;   /* ⚠ 17/12/2026 (referência §4: Arial REGULAR, sem negrito; o PDF (13) tinha 674 textos em negrito): o texto do hidro sai sem font-weight (js/acopranchas.js texto) */
    var base = D.estilo;
    /* ⚠ 25/10/2026: o estilo de base (js/acopranchas.js) JÁ põe data-cam nas camadas MET-* (as cotas usam MET-COTA): somar o nosso repetia o atributo e o SVG
       da folha ficava INVÁLIDO ("Attribute data-cam redefined") — o navegador parava de desenhar a folha na primeira cota (as plantas e os cortes do hidro,
       achado ao pôr as pranchas do projeto exemplo nas abas; a mesma falha das pranchas de arquitetura). Só põe quando a base não pôs. */
    D.estilo = function (cam, extra) { var s = base.call(this, cam, extra); return / data-cam="/.test(s) ? s : s + ' data-cam="' + esc(cam) + '"'; };
    /* A COR DA COTA: a cadeia inteira (linha, tique e número) da planta e da elevação sai na cor da cota do isométrico (preta desde 28/12/2026; era vermelha).
       Troca só o preto do que ESTA cadeia escreveu; a camada (data-cam) continua a mesma no DXF. */
    var cad = D.cadeia;
    if (cad) D.cadeia = function () {
      /* 23/12/2026: na mesma folha havia cota em pé lida para cima e para baixo (dependia da ordem dos pontos): todas se leem da direita (NBR 10126) */
      var ar = Array.prototype.slice.call(arguments), o4 = {}; for (var kC in (ar[3] || {})) o4[kC] = ar[3][kC]; o4.leituraNorma = true; ar[3] = o4;
      var i0 = this.s.length, v = cad.apply(this, ar), cor = K2.isoRef.corCota;
      for (var i = i0; i < this.s.length; i++) this.s[i] = String(this.s[i]).replace(/ stroke="#0{3}(?:0{3})?"/g, ' stroke="' + cor + '"').replace(/^<text (?![^>]* fill=)/, '<text fill="' + cor + '" ');
      return v;
    };
    posicionador(D);
    return D;
  }
  /* POSICIONADOR DE RÓTULOS (15/11/2026, auditoria do PDF real: "AF ø20" cortado por cota, "RG +1,92" em cima da peça): o texto marcado { evitar: true } só
     é escrito onde a caixa dele NÃO cobre outro texto nem traço/peça já desenhados (D.tb = caixas de texto, D.sg = traços e contornos de peça). Se a âncora
     colide, tenta 8 posições ao redor (E, NE, N, NO, O, SO, S, SE) em 2 anéis e liga o texto à âncora por uma linha de chamada; sem posição livre, fica na âncora. */
  var POS_DIR = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]];
  function caixaTexto(x, y, s0, h, o) {
    var w = larg(s0, h), al = o.al || "E", x0 = al === "C" ? x - w / 2 : (al === "D" ? x - w : x), yb = o.meio ? y + 0.37 * h : y;
    return [x0, yb - 0.76 * h, x0 + w, yb + 0.18 * h];
  }
  function segCruzaCaixa(sg, b, g) {   /* Liang-Barsky: o segmento toca a caixa (com folga g)? */
    var x0 = sg[0], y0 = sg[1], dx = sg[2] - sg[0], dy = sg[3] - sg[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [x0 - (b[0] - g), (b[2] + g) - x0, y0 - (b[1] - g), (b[3] + g) - y0], i;
    for (i = 0; i < 4; i++) { if (P[i] === 0) { if (Q[i] < 0) return false; } else { var t = Q[i] / P[i]; if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } } }
    return t0 <= t1;
  }
  function caixaLivre(D, b, g) {
    var i;
    for (i = 0; i < D.tb.length; i++) { var t = D.tb[i]; if (t[0] < b[2] + g && t[2] > b[0] - g && t[1] < b[3] + g && t[3] > b[1] - g) return false; }
    for (i = 0; i < D.sg.length; i++) if (segCruzaCaixa(D.sg[i], b, 0)) return false;   /* o traço só conta se CRUZA a caixa (encostar no próprio tubo é o normal) */
    return true;
  }
  /* ⚠ 4 anéis (eram 2) — 17/12/2026, elevação do Detalhe 1 do projeto real: "LV ø40 +0,50" à esquerda da louça não achava vaga nos 2 primeiros anéis (cota
     vertical de um lado, tubo e louça do outro) e ficava na âncora, EM CIMA da cadeia de cota ("rótulo sobre cota" no aviso da folha) */
  K2.posAneis = 4; K2.posAneisLonge = 14;
  K2.corteSan = { escalas: [20, 25, 50], porFolha: 2, wDir: [2, 2, 40], hInf: [0, 0, 13] };   // hid:ok 1:25 sempre que não abrir mais de uma folha para cada dois cortes; na 1:50 o tubo DN 40 tem 0,8 mm e os nomes se apertam
  K2.folgaRegiao = 0.3;   // hid:ok 30 cm (m do modelo) de arquitetura além da extensão da planta
  K2.posBalao = { dirs: 24, passo: 1.5, max: 46, folga: 0.5, pTraco: 1.2, pMexe: 0.15 };   /* o balão da coluna que saiu do lugar: direções, passo e alcance (mm de papel a partir da coluna), folga até texto/tubo/cota; pTraco = custo de cobrir um traço leve (louça, parede) */
  K2.geralIso = { corPlanta: "#9aa1a8", penaPlanta: 0.18, kJunto: 16, fatias: [0.38, 0.42, 0.46, 0.54, 0.58, 0.62], sub: "SEM ESCALA - alturas em m a partir do piso de cada pavimento" };   /* kJunto: mm de papel por metro que os dois gerais precisam ter para dividir a folha */
  var POS_ATIVO = true;   /* testes: false = o regime sem posicionador (controle negativo) */
  function distPtSeg(x, y, q) { var dx = q[2] - q[0], dy = q[3] - q[1], L2 = dx * dx + dy * dy, t = L2 ? ((x - q[0]) * dx + (y - q[1]) * dy) / L2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(x - q[0] - t * dx, y - q[1] - t * dy); }
  /* ⚠ O BALÃO DA COLUNA SAI INTEIRO (25/12/2026, casa de referência): o afastar escolhe o lugar dentro do desenho dele e não conhece o título, a cadeia de cotas nem a vista ao lado, escritos
     depois; "TQ-1" cobria "PLANTA DO AMBIENTE" e "TV-3" cobria a cota 0,48. O balão que cai em texto, cota, tubo ou peça procura o lugar livre mais perto da coluna (círculo, nome, DN e
     chamada andam juntos, nos mesmos índices do SVG, para continuarem dentro do bloco da vista). Sem lugar, fica onde estava e a conferência acusa. */
  function moverBaloes(D, fixos, pecas, chk) {
    var KB = K2.posBalao, G = arr(D._grp), LONGE = [1e9, 1e9, 1e9, 1e9], n0 = 0;
    D._grp = [];
    function livreEm(g, x, y) {
      var r = g.r + KB.folga, i, q, dx, dy;
      if (g.lim && (x - g.r < g.lim.x0 || x + g.r > g.lim.x1 || y - g.r < g.lim.y0 || y + g.r > g.lim.y1)) return false;
      if (D._area && (x - r < D._area.x || x + r > D._area.x + D._area.w || y - r < D._area.y || y + r > D._area.y + D._area.h)) return false;
      for (i = 0; i < D.tb.length; i++) { q = D.tb[i]; dx = Math.max(q[0] - x, 0, x - q[2]); dy = Math.max(q[1] - y, 0, y - q[3]); if (dx * dx + dy * dy < r * r) return false; }
      for (i = 0; i < fixos.length; i++) if (distPtSeg(x, y, fixos[i]) < r) return false;
      for (i = 0; i < pecas.length; i++) { q = pecas[i]; dx = Math.max(q[0] - x, 0, x - q[2]); dy = Math.max(q[1] - y, 0, y - q[3]); if (dx * dx + dy * dy < g.r * g.r) return false; }
      return !G.some(function (o) { return o !== g && Math.hypot(o.x - x, o.y - y) < o.r + r; });
    }
    function chamadaDe(g, x, y) { var dx = g.an[0] - x, dy = g.an[1] - y, L = Math.hypot(dx, dy); return L > g.r + 0.1 ? [g.an[0], g.an[1], x + dx / L * g.r, y + dy / L * g.r] : null; }
    function cruzaTexto(sg) { return !!sg && D.tb.some(function (t) { return !(sg[0] >= t[0] && sg[0] <= t[2] && sg[1] >= t[1] && sg[1] <= t[3]) && segCruzaCaixa(sg, t, -0.1); }); }
    G.forEach(function (g) {
      if (!g.an) return;
      var salvo = D.tb.slice(g.tb, g.tb1), i, k, d, perto, best = null;
      function volta() { salvo.forEach(function (b, j) { D.tb[g.tb + j] = b; }); }
      for (i = g.tb; i < g.tb1; i++) D.tb[i] = LONGE;   /* o próprio nome não conta */
      if (livreEm(g, g.x, g.y)) { volta(); return; }
      perto = D.sg.filter(function (q, j) { return !(j >= g.sg && j < g.sg1) && distPtSeg(g.an[0], g.an[1], q) < KB.max + 2 * g.r; });
      for (k = 0; g.r + k * KB.passo + 0.6 <= KB.max; k++) {
        var rd = g.r + 0.6 + k * KB.passo; if (best && rd >= best.custo) break;
        for (d = 0; d < KB.dirs; d++) {
          var x = g.an[0] + Math.cos(2 * Math.PI * d / KB.dirs) * rd, y = g.an[1] + Math.sin(2 * Math.PI * d / KB.dirs) * rd;
          if (!livreEm(g, x, y) || cruzaTexto(chamadaDe(g, x, y))) continue;
          var nT = 0; for (i = 0; i < perto.length; i++) if (distPtSeg(x, y, perto[i]) < g.r) nT++;
          var c0 = rd + Math.min(nT, 12) * KB.pTraco + Math.hypot(x - g.x, y - g.y) * KB.pMexe;
          if (!best || c0 < best.custo) best = { custo: c0, x: x, y: y };
        }
      }
      volta(); if (!best) return;
      /* redesenha nos mesmos índices */
      var s0 = D.s.length, t0 = D.tb.length, c1 = D.caixas ? D.caixas.length : 0, q0 = D.sg.length, sgC = chamadaDe(g, best.x, best.y), sC = "";
      g.poe(best.x, best.y);
      var novo = D.s.splice(s0, D.s.length - s0).join("");
      D.tb.splice(t0, D.tb.length - t0).forEach(function (b, j) { D.tb[g.tb + j] = b; });
      if (D.caixas) D.caixas.splice(c1, D.caixas.length - c1).forEach(function (b, j) { D.caixas[g.cx + j] = b; });
      D.sg.splice(q0, D.sg.length - q0).forEach(function (q, j) { D.sg[g.sg + j] = q; });
      if (sgC) { D.linha(sgC[0], sgC[1], sgC[2], sgC[3], "HID-CHAMADA", ' data-trecho="' + esc(g.trecho) + '"'); sC = D.s.pop(); }
      g.ch.forEach(function (q) { D.s[q.s] = ""; D.sg[q.sg] = LONGE; });
      D.s[g.s] = sC + novo; for (i = g.s + 1; i < g.s1; i++) D.s[i] = "";
      if (sgC && chk) (chk.chamadas = chk.chamadas || []).push(sgC);
      g.x = best.x; g.y = best.y; n0++;
    });
    G.forEach(function (g) { var m = g.r * 0.85; pecas.push([g.x - m, g.y - m, g.x + m, g.y + m]); });   /* os rótulos que ainda vão andar desviam do círculo */   // hid:ok o quadrado de dentro do círculo
    return n0;
  }
  /* O posicionador roda UMA vez no FIM da folha (D.resolverRotulos, chamado em gerar() depois de cotas e rótulos criados): os traços (cotas, tubos, contornos de peça)
     e os textos sem 'evitar' são obstáculos FIXOS; só o rótulo marcado { evitar: true } se move, na ordem em que foi escrito. Cota que cruza o rótulo: o rótulo sai
     para a 1ª das 8 posições livres (2 anéis) com linha de chamada. D.texto só REGISTRA o rótulo; o texto é reescrito no lugar (mesmo índice do SVG). */
  function posicionador(D) {
    var base = D.texto; D._rot = [];
    D.texto = function (x, y, s0, h, o) {
      o = o || {};
      var w = base.call(this, x, y, s0, h, o);
      if (o.evitar && !o.rot && txt(s0) && this.tb.length) this._rot.push({ i: this.s.length - 1, t: this.tb.length - 1, c: (this.caixas && !o.semCaixa) ? this.caixas.length - 1 : -1, x: x, y: y, ax: o.alvo ? o.alvo[0] : x, ay: o.alvo ? o.alvo[1] : y, s: s0, h: h, o: o });   /* alvo: a peça que o nome chama; a linha de chamada sai dela, não do lugar onde o texto estava (26/12/2026) */
      return w;
    };
    D.resolverRotulos = function (chk) {
      var movidos = 0, self = this, g = 0.25, fixos = arr(chk && chk.tubos).concat(arr(chk && chk.cotas), arr(this._guias));   /* tubos e cotas da folha = obstáculos fixos (os mesmos da conferência); a guia do nome do cômodo também não passa por cima de rótulo */
      var pecas = arr(chk && chk.pecas).slice();
      function livreFixos(b) {
        var i; for (i = 0; i < self.tb.length; i++) { var t = self.tb[i]; if (t[0] < b[2] + g && t[2] > b[0] - g && t[1] < b[3] + g && t[3] > b[1] - g) return false; }
        if (fixos.some(function (sg) { return segCruzaCaixa(sg, b, 0.15); })) return false;
        return !pecas.some(function (q) { return q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]; });
      }
      /* ⚠ a LINHA DE CHAMADA do rótulo movido também não cruza texto (17/12/2026: com 4 anéis a linha ficou longa e o V12F do analista achou uma cortando outro rótulo) */
      function chamadaLivre(x0, y0, b) {
        var cx = Math.max(b[0], Math.min(x0, b[2])), cy = Math.max(b[1], Math.min(y0, b[3])), sg = [x0, y0, cx, cy], i;
        for (i = 0; i < self.tb.length; i++) { var t = self.tb[i]; if (t[0] > 1e8) continue; if (!(x0 >= t[0] && x0 <= t[2] && y0 >= t[1] && y0 <= t[3]) && segCruzaCaixa(sg, t, -0.1)) return false; }
        return true;
      }
      /* ⚠ 25/12/2026 (HID-09): o rótulo mudado de lugar pulava a cadeia de alturas e a chamada riscava a cota. Entre os lugares livres vale o primeiro cuja chamada não cruza cota;
         só não havendo nenhum, fica o primeiro livre (melhor uma chamada sobre a cota do que o nome em cima de outra coisa). */
      var cotas = arr(chk && chk.cotas);
      function cruzaCota(x0, y0, b) {
        var sg = [x0, y0, Math.max(b[0], Math.min(x0, b[2])), Math.max(b[1], Math.min(y0, b[3]))];
        return cotas.concat(arr(self._guias)).some(function (q) { var d1 = (sg[2] - sg[0]) * (q[1] - sg[1]) - (sg[3] - sg[1]) * (q[0] - sg[0]), d2 = (sg[2] - sg[0]) * (q[3] - sg[1]) - (sg[3] - sg[1]) * (q[2] - sg[0]), d3 = (q[2] - q[0]) * (sg[1] - q[1]) - (q[3] - q[1]) * (sg[0] - q[0]), d4 = (q[2] - q[0]) * (sg[3] - q[1]) - (q[3] - q[1]) * (sg[2] - q[0]); return d1 * d2 < 0 && d3 * d4 < 0; });
      }
      if (!POS_ATIVO) { this._rot = []; this._grp = []; return 0; }
      movidos += moverBaloes(this, fixos, pecas, chk);
      this._rot.forEach(function (rc) {
        var b0 = self.tb[rc.t], salvo = b0.slice();
        self.tb[rc.t] = [1e9, 1e9, 1e9, 1e9];   /* a própria caixa não conta */
        var livre = livreFixos(b0), pos = null, riscando = null, k, d;
        if (!livre) for (k = 1; k <= K2.posAneis && !pos; k++) for (d = 0; d < POS_DIR.length && !pos; d++) {
          var dx = POS_DIR[d][0] * rc.h * 1.3 * k, dy = POS_DIR[d][1] * rc.h * 1.3 * k, b = [b0[0] + dx, b0[1] + dy, b0[2] + dx, b0[3] + dy];
          if (livreFixos(b) && chamadaLivre(rc.ax, rc.ay, b)) { if (!cruzaCota(rc.ax, rc.ay, b)) pos = { x: rc.x + dx, y: rc.y + dy, b: b }; else riscando = riscando || { x: rc.x + dx, y: rc.y + dy, b: b }; }
        }
        /* SEGUNDA VOLTA (25/12/2026): perto não há lugar; mais longe, em mais direções, com a linha de chamada. Antes o rótulo ficava onde estava, em cima do título da vista. */
        if (!livre && !pos) for (k = K2.posAneis + 1; k <= K2.posAneisLonge && !pos; k++) for (d = 0; d < K2.posBalao.dirs && !pos; d++) {
          var aL = 2 * Math.PI * d / K2.posBalao.dirs, dxL = Math.cos(aL) * (rc.h * 1.3 * k + (b0[2] - b0[0]) / 2 * Math.abs(Math.cos(aL))), dyL = Math.sin(aL) * rc.h * 1.3 * k, bL = [b0[0] + dxL, b0[1] + dyL, b0[2] + dxL, b0[3] + dyL];
          if (self._area && (bL[0] < self._area.x || bL[2] > self._area.x + self._area.w || bL[1] < self._area.y || bL[3] > self._area.y + self._area.h)) continue;
          if (livreFixos(bL) && chamadaLivre(rc.ax, rc.ay, bL)) { if (!cruzaCota(rc.ax, rc.ay, bL)) pos = { x: rc.x + dxL, y: rc.y + dyL, b: bL }; else riscando = riscando || { x: rc.x + dxL, y: rc.y + dyL, b: bL }; }
        }
        pos = pos || riscando;
        if (!pos) { self.tb[rc.t] = salvo; return; }
        base.call(self, pos.x, pos.y, rc.s, rc.h, rc.o);   /* escreve no fim; troca pelo lugar antigo */
        var ns = self.s.pop(), nt = self.tb.pop(), nc = rc.c >= 0 && self.caixas ? self.caixas.pop() : null;
        self.s[rc.i] = ns; self.tb[rc.t] = nt; if (nc && rc.c >= 0) self.caixas[rc.c] = nc;
        var cx = Math.max(pos.b[0], Math.min(rc.ax, pos.b[2])), cy = Math.max(pos.b[1], Math.min(rc.ay, pos.b[3]));
        /* ⚠ A CHAMADA ANTIGA SAI JUNTO (28/12/2026, PDF do Rogério: "SR-1" solto embaixo da bacia e um traço comprido de "AF ø25" indo até ela): ela apontava o lugar de onde o texto saiu */
        arr(rc.o.lider).forEach(function (q) { self.s[q.s] = ""; self.sg[q.sg] = [1e9, 1e9, 1e9, 1e9]; });
        self.linha(rc.ax, rc.ay, cx, cy, "HID-COTA");
        if (chk) (chk.chamadas = chk.chamadas || []).push([rc.ax, rc.ay, cx, cy]);   /* V12: a linha de chamada do rótulo movido (balão agrupado incluso) entra na conferência de cruzamento com texto */
        movidos++;
      });
      this._rot = []; this._movidos = (this._movidos || 0) + movidos;
      return movidos;
    };
    return D;
  }
  /* ------------------------------------------------------------ R01: FUNDO = a planta de arquitetura COMPLETA em meio-tom
   * Pedido do Rogério (29/10/2026): "a arquitetura mostrar a arquitetura, com fundo transparente, como se eu tivesse pegado de um PDF; nela tem que ter tudo".
   * Em vez das paredes próximas do tubo (picotadas) e das silhuetas soltas, o fundo é o MESMO desenho de planta das pranchas de arquitetura
   * (js/arqdesenho.js: paredes inteiras, esquadrias com o arco, móveis e louças, nome e área de cada ambiente) passado para cinza. Padrão: PADRAO-HIDRO.md §3.
   * A extensão da planta é a do PAVIMENTO inteiro (a planta de gás da R00 saía só com a janela do tubo). */
  function ARQM() { return dep("ArqModelo", "./arqmodelo.js"); }
  function ARQD() { return dep("ArqDesenho", "./arqdesenho.js"); }
  K2.fundo = { parede: "#6e6e6e", paredeMm: 0.25, preench: "#e0e0e0", movel: "#a6a6a6", vao: "#8c8c8c", texto: "#7a7a7a", leve: "#b4b4b4" };
  function cinzaDe(hex) {
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex); if (!m) return hex;
    var h = m[1].length === 3 ? m[1].replace(/(.)/g, "$1$1") : m[1], r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    var L = (0.3 * r + 0.59 * g + 0.11 * b) / 255, v = Math.round(110 + L * 100);   /* preto → #6e6e6e, branco → fica branco */
    if (L > 0.97) return "#ffffff"; v = Math.min(235, v); var x = ("0" + v.toString(16)).slice(-2); return "#" + x + x + x;
  }
  function dadosArq(c) {
    var mo = c.modelo; if (!mo || !ARQM()) return null;
    var chave = JSON.stringify((c.pavs || []).map(function (p) { return [p.nome, p.cota]; }));
    if (mo._hidArqChave !== chave) {
      mo._hidArqChave = chave; mo._hidArq = null;
      try { mo._hidArq = ARQM().extrair({ estado: mo.estado, avaliarFam: mo.avaliarFam }, { pavimentos: (c.pavs || []).map(function (p) { return { nome: p.nome, cota: p.cota }; }) }); } catch (e) { mo._hidArq = null; }
    }
    return mo._hidArq;
  }
  /* o que a planta de arquitetura do pavimento tem (sem demolido): paredes, pilares, vãos, móveis, ambientes */
  function listasArq(c, pv) {
    var d = dadosArq(c); if (!d) return null;
    var ip = 0; arr(d.pavimentos).forEach(function (p, i) { if (p.nome === pv.nome) ip = i; });
    function ok(x) { return x && x.status !== "demolido" && x.pav === ip; }
    var paredes = arr(d.paredes).filter(ok), edif = paredes.filter(function (w) { return !w.muro; });
    return { dados: d, paredes: paredes, edif: edif, pilares: arr(d.pilares).filter(ok), vaos: arr(d.vaos).filter(ok), moveis: arr(d.moveis).filter(function (m) { return ok(m) && !APARELHO_RE.test(txt(m.famId)) && !/^hid-(caixa-dagua|reservatorio)/.test(txt(m.famId)); }), ambientes: arr(d.ambientes).filter(ok) };   /* as louças e metais hidráulicos saem pelo CONTORNO REAL da malha (linhasLoucas), não pela caixa do móvel */
  }
  /* desenha o fundo num SVG (string) para o mapa (x, z) → [x * s + ox, z * s + oy]; devolve também as caixas dos textos (obstáculo dos rótulos do hidro) */
  var _estiloArq = null;
  function estiloArqCinza() {
    if (_estiloArq) return _estiloArq;
    var E = ARQD().estilo(), F = K2.fundo;
    Object.keys(E.camadas).forEach(function (k) { var cm = E.camadas[k]; if (/^ARQ-/.test(k)) E.camadas[k] = { mm: cm.mm, dash: cm.dash, cor: cinzaDe(cm.cor) }; });
    E.camadas["ARQ-CONTEXTO"] = { mm: F.paredeMm, dash: null, cor: F.parede };
    E.camadas["ARQ-MOVEL"] = { mm: 0.05, dash: null, cor: F.movel }; E.camadas["ARQ-LOUCA"] = { mm: 0.07, dash: null, cor: F.movel };
    E.camadas["ARQ-VAO"] = { mm: 0.09, dash: null, cor: F.vao }; E.camadas["ARQ-BATENTE"] = { mm: 0.13, dash: null, cor: F.vao }; E.camadas["ARQ-ARCO"] = { mm: 0.05, dash: null, cor: F.leve };
    _estiloArq = E; return E;
  }
  /* extra (opcional) = { obst: caixas dos rótulos do hidro, area: o retângulo do bloco }: com ele o nome do cômodo desvia do que já foi posto e, sem lugar dentro, sai com a guia. `nomes` volta à
     parte de `base`: o desenho do fundo pode ser recortado na borda da planta, o nome que saiu para o lado não */
  /* ⚠ A ARQUITETURA POR CIMA DA FOTO (29/12/2026, o Rogério: "em planta tem que mostrar as portas, janelas, nome dos ambientes, para ficar fácil de encontrar"). Com a foto do modelo por baixo a
     folha só levava o contorno das paredes: sem porta, sem janela e sem nome, não se sabia onde era cada tubo. Agora a parede sai aberta no vão e com a quina fechada (js/hidparedes.js) e as
     portas, as janelas e os nomes vêm do MESMO motor da planta de arquitetura. ⚠ nada de máscara nem de cheio: o tubo que corre dentro da parede vem da foto e tem de aparecer.
     semNomes = a planta de um cômodo só (o nome está no título dela) */
  function arqDaFoto(D, c, L, rec, s, ox, oy, segs, extra, semNomes) {
    var d = ARQD(), PG = PAR().poligonos(L.paredes, L.pilares, L.vaos, rec, clipPoly), Pc = function (q) { return [q[0] * s + ox, q[1] * s + oy]; }, linhas = [];
    contornoUniao(PG.polys, rec).forEach(function (sg) { var A = Pc(sg[0]), B = Pc(sg[1]); D.linha(A[0], A[1], B[0], B[1], "HID-PAREDE"); linhas.push([A[0], A[1], B[0], B[1]]); });
    if (!d) return;
    var noRec = function (L0) { return !rec ? arr(L0) : arr(L0).filter(function (v) { var x = num(v.x, num(v.cx, NaN)), z = num(v.z, num(v.cz, NaN)); return x >= rec.x0 && x <= rec.x1 && z >= rec.z0 && z <= rec.z1; }); };
    var L2 = { paredes: L.paredes, pilares: L.pilares, vaos: noRec(L.vaos), moveis: [], ambientes: semNomes ? [] : noRec(L.ambientes) };
    var fa = fundoArquitetura(c, L2, s, ox, oy, segs, null, extra, linhas);
    if (rec) { clipAbre(D, [Pc([rec.x0, rec.z0]), Pc([rec.x1, rec.z0]), Pc([rec.x1, rec.z1]), Pc([rec.x0, rec.z1])], true); D.add(fa.base); D.add("</g>"); D.add(fa.nomes); } else D.add(fa.svg);
    if (D.caixas) fa.textos.forEach(function (b) { D.caixas.push(b); });
    if (D.tb) fa.caixas.forEach(function (b) { D.tb.push(b); });
    D._guias = arr(D._guias).concat(fa.guias);
  }
  /* soVaos (opcional) = as linhas da parede já desenhadas (arqDaFoto): aqui só entram os vãos e os nomes, sem poché e sem o fundo branco do vão */
  function fundoArquitetura(c, L, s, ox, oy, segs, Mx, extra, soVaos) {
    var d = ARQD(), E = estiloArqCinza(), D2 = d.novo(E, true), M = Mx || d.mapa([0, 0, 1, 1], ox, oy, s), porId = {};
    L.paredes.forEach(function (w) { porId[w.id] = w; });
    if (soVaos) { D2._vaosCortados = arr(L.vaos).slice(); soVaos.forEach(function (q) { D2.sg.push(q); D2.sgc[D2.sg.length - 1] = "ARQ-PAREDE"; }); }
    else {
      d.paredesPlanta(D2, M, L.paredes, "fantasma");
      d.pilaresPlanta(D2, M, L.pilares, "fantasma");
      d.moveisPlanta(D2, M, L.moveis);
    }
    d.vaosPlanta(D2, M, L.vaos, porId, "layout");
    /* os TUBOS do hidro entram como obstáculo: o nome do ambiente procura um lugar livre (não cai em cima do tubo) */
    arr(segs).forEach(function (q) { D2.sg.push(q); D2.sgc[D2.sg.length - 1] = "ARQ-SIMBOLO"; });
    var iN = D2.s.length, nTb = D2.tb.length, obst = arr(extra && extra.obst);
    obst.forEach(function (b) { D2.tb.push(b); });
    d.rotulosAmbientes(D2, M, L.ambientes, { completo: false, guia: extra ? { area: extra.area, tubo: "ARQ-SIMBOLO", paredes: L.paredes } : null });
    D2.tb.splice(nTb, obst.length);
    var F = K2.fundo, sNomes = D2.s.splice(iN);
    function cinza(t) { return t.replace(/(stroke|fill)="(#[0-9a-fA-F]{3,6})"/g, function (m0, a, h) {
      if (a === "fill" && /^#?(ececec|fff|ffffff)$/i.test(h.replace("#", ""))) return a + '="' + (/^#?(ececec)$/i.test(h.replace("#", "")) ? F.preench : "#ffffff") + '"';
      if (a === "fill" && /^#(1f1f1f|000|000000)$/i.test(h)) return a + '="' + F.preench + '"';
      return a + '="' + cinzaDe(h) + '"';
    }).replace(/data-cam="ARQ-/g, 'data-cam="HID-ARQ-'); }
    var base = cinza(D2.svg()); D2.s = sNomes; var nomes = cinza(D2.svg());
    return { svg: '<g data-fundo-arq="1">' + base + nomes + "</g>", base: '<g data-fundo-arq="1">' + base + "</g>", nomes: nomes ? '<g data-fundo-arq="1">' + nomes + "</g>" : "", caixas: arr(D2.tb), textos: arr(D2.caixas), guias: arr(D2._guias) };
  }
  function desenharContexto(D, ctx, s, ox, oy, segs, extra) {
    /* ⚠ COM A FOTO DO MODELO POR BAIXO, a parede é só o CONTORNO (14/11/2026 — o Rogério: "a parede está escondendo as tubulações; tem que ser meio
       transparente e mostrar a cor forte da disciplina; onde tem parede o tubo tem que aparecer, está ficando cortado"). O cheio cinza da parede
       vetorial cobria o tubo que corre dentro dela; na foto a parede já sai translúcida (vista Instalações). */
    var rec = ctx.recorte, recP = rec ? [[rec.x0 * s + ox, rec.z0 * s + oy], [rec.x1 * s + ox, rec.z0 * s + oy], [rec.x1 * s + ox, rec.z1 * s + oy], [rec.x0 * s + ox, rec.z1 * s + oy]] : null;
    if (ctx.soContorno) {
      var Pc = function (q) { return [q[0] * s + ox, q[1] * s + oy]; };
      if (ctx.arq && PAR()) {
        arqDaFoto(D, ctx.c, ctx.arq, rec, s, ox, oy, segs, extra);
        arr(ctx.loucas).forEach(function (sg) { D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-LOUCA"); });
        return;
      }
      var pls = []; arr(ctx.arq ? ctx.arq.paredes.concat(arr(ctx.arq.pilares)) : ctx.paredes).forEach(function (w) { if (w && w.pts) { var q = rec ? clipPoly(w.pts, rec) : w.pts; if (q.length >= 3) pls.push(q); } });
      contornoUniao(pls, rec).forEach(function (sg) { var A = Pc(sg[0]), B = Pc(sg[1]); D.linha(A[0], A[1], B[0], B[1], "HID-CONTEXTO"); });
      arr(ctx.loucas).forEach(function (sg) { D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-LOUCA"); });
      return;
    }
    if (ctx.arq) {
      var La0 = ctx.arq;
      if (rec) {
        /* a parede que cruza a borda vai recortada e SEM comprimento (o emendarParedes refaria a parede inteira pelo eixo); a que fica dentro segue inteira (emenda os cantos) */
        var dentroP = function (p) { return p.every(function (q) { return q[0] >= rec.x0 && q[0] <= rec.x1 && q[1] >= rec.z0 && q[1] <= rec.z1; }); };
        var corta = function (L0) { var out = []; arr(L0).forEach(function (w) { if (!w || !w.pts) return; if (dentroP(w.pts)) { out.push(w); return; } var q = clipPoly(w.pts, rec); if (q.length < 3) return; var o2 = {}; for (var kw in w) o2[kw] = w[kw]; o2.pts = q; o2.comprimento = 0; out.push(o2); }); return out; };
        var noRec = function (L0) { return arr(L0).filter(function (v) { var x = num(v.x, num(v.cx, NaN)), z = num(v.z, num(v.cz, NaN)); return !(isFinite(x) && isFinite(z)) || (x >= rec.x0 && x <= rec.x1 && z >= rec.z0 && z <= rec.z1); }); };
        La0 = {}; for (var kL in ctx.arq) La0[kL] = ctx.arq[kL];
        La0.paredes = corta(ctx.arq.paredes); La0.pilares = corta(ctx.arq.pilares); La0.vaos = noRec(ctx.arq.vaos); La0.moveis = noRec(ctx.arq.moveis); La0.ambientes = noRec(ctx.arq.ambientes);
      }
      var fa = fundoArquitetura(ctx.c, La0, s, ox, oy, segs, null, extra);
      if (recP) { clipAbre(D, recP, true); D.add(fa.base); D.add("</g>"); D.add(fa.nomes); } else D.add(fa.svg);
      if (D.caixas) fa.textos.forEach(function (b) { D.caixas.push(b); });   /* os nomes dos ambientes entram na conferência de sobreposição */
      if (D.tb) fa.caixas.forEach(function (b) { D.tb.push(b); });   /* e são obstáculo: o rótulo que o posicionador move (e a cota) não cai em cima deles */
      D._guias = arr(D._guias).concat(fa.guias);
      ctx.loucas.forEach(function (sg) { D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-LOUCA"); });
      return;
    }
    function P(q) { return [q[0] * s + ox, q[1] * s + oy]; }
    var plsV = []; ctx.paredes.forEach(function (w) { var q = rec ? clipPoly(w.pts, rec) : w.pts; if (q.length >= 3) plsV.push(q); });
    plsV.forEach(function (q) { poliCheio(D, q.map(P), K2.arq.preench, null, 0, "HID-CONTEXTO"); });
    contornoUniao(plsV, rec).forEach(function (sg) { var A = P(sg[0]), B = P(sg[1]); D.linha(A[0], A[1], B[0], B[1], "HID-CONTEXTO"); });
    ctx.loucas.forEach(function (sg) { D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-LOUCA"); });
  }
  /* o nível MÉDIO do padrão na prancha: tubo CHEIO na cor do sistema (DE real, entrando na bolsa), conexão BRANCA com
     contorno, prumada = círculo do DE, caixa/ralo = quadrado branco com a grade (js/biminstnivel.js formas) */
  function lm0(pp) { return Math.min(Math.sqrt(Math.pow(pp[1][0] - pp[0][0], 2) + Math.pow(pp[1][1] - pp[0][1], 2)), Math.sqrt(Math.pow(pp[3][0] - pp[0][0], 2) + Math.pow(pp[3][1] - pp[0][1], 2))); }
  /* ⚠ A COR DA LINHA PELO QUE ELA FAZ (23/12/2026, folha-modelo). O quadro CORES × TIPOS DE SISTEMA já prometia "Abastecimento" em ciano e "Extravasor" em azul-escuro, e
     o tubo saía sempre na cor do sistema: a legenda dizia uma coisa e o desenho outra. Aqui a linha é lida da REDE do modelo: o que chega na boca de entrada do
     reservatório é abastecimento; o que sai do extravasor ou da limpeza é extravasor; o que chega na caixa de gordura é gordura. A linha não atravessa aparelho nem caixa.
     Linha que ligue a duas funções (abastecimento e distribuição no mesmo tubo) fica na cor do sistema: não dá para afirmar uma delas. */
  function corDaFuncao(nome) { var r = null; K2.coresSis.linhas.forEach(function (q) { if (q[0] === nome) r = q[1]; }); return r; }
  /* AS CORES saem da tabela única (js/bimcoreshid.js), a mesma da tela: o quadro de cores e o tubo plotado */
  (function () {
    var HC = dep("HidCores", "./bimcoreshid.js"); if (!HC) return;
    K2.coresSis.linhas.forEach(function (q) { var c = HC.cor(q[0]); if (c) q[1] = c; });
    [["AF", "agua_fria"], ["AQ", "agua_quente"], ["ES", "esgoto"], ["VE", "ventilacao"], ["AP", "pluvial"], ["GAS", "gas"]].forEach(function (p) { K2.cor[p[0]] = HC.doSistema(p[1]); });
  })();
  function linhasEspeciais(c) {
    var R = (c && (c.redeTotal || c.rede)) || {}, est = c && c.modelo && c.modelo.estado; if (R._linhasEsp) return R._linhasEsp;
    var HC = dep("HidCores", "./bimcoreshid.js"), out = HC ? HC.mapa(R, est) : {};   /* a regra mora no js/bimcoreshid.js: tela e prancha perguntam a ela */
    try { Object.defineProperty(R, "_linhasEsp", { value: out, enumerable: false }); } catch (e) { /* rede congelada: calcula de novo */ }
    return out;
  }
  function formasPlanta(D, c, trs, s, ox, oy, f0) {
    var f = f0 || formasDe(c, trs), DRc = DETREAL(), ciR = {}, idP;
    if (!f) return;
    arr(c.rede && c.rede.pecas).forEach(function (q) { if (q.peca === "caixa_inspecao" && DRc && DRc.caixaDeCima && f.polys.some(function (p) { return p.id === q.id; })) ciR[q.id] = 1; });
    function P(q) { return [q[0] * s + ox, q[2] * s + oy]; }
    function corDe(sis) { var cam = D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"]; return cam ? cam.cor : "#000"; }
    /* ⚠ 13/11/2026 — o TUBO VAZADO: js/biminstnivel.js formas devolve, além do "tubo", duas faixas de brilho ("tuboM" 62% e
       "tuboN" 28% da largura, semContorno) que dão o volume da peça real na tela. Aqui elas caíam no "senão" e saíam BRANCAS
       com contorno preto: o tubo de esgoto virava duas linhas verdes com um corredor branco riscado (print do Rogério:
       "esse tracejado feio"). Agora a prancha pinta igual à tela: faixa na cor do sistema clareada (NV.brilho), sem
       contorno, por cima do tubo; e a conexão no cinza claro da tela (NV.COR_CONEXAO), não branco puro. */
    var LE = linhasEspeciais(c), NVc = NIV(), brilhoDe = function (sis, fx, id) { var c0 = (id != null && LE[id]) || corDe(sis); return NVc && NVc.brilho ? NVc.brilho(c0, fx) : c0; };
    var corPeca = (NVc && NVc.COR_CONEXAO) || "#ececec", FX = { tuboM: 1.3, tuboN: 1.55 };
    var ordem = { tubo: 0, tuboM: 0.4, tuboN: 0.5, peca: 1, forma: 1, caixa: 2, prumada: 3 };
    f.polys.slice().sort(function (a, b) { return (ordem[a.papel] != null ? ordem[a.papel] : 1) - (ordem[b.papel] != null ? ordem[b.papel] : 1); }).forEach(function (p) {
      if (ciR[p.id] && p.papel !== "tubo") return;   /* a caixa de inspeção sai pela peça real, no fim */
      if (FX[p.papel]) { poliCheio(D, p.pts.map(P), brilhoDe(p.sistema, FX[p.papel], p.id), null, 0, "HID-" + (CAMADA_SIS[p.sistema] || "AF") + "-TUBO"); return; }
      var fill = p.papel === "tubo" ? LE[p.id] || corDe(p.sistema) : p.papel === "prumada" ? brilhoDe(p.sistema, 1.3, p.id) : (p.papel === "caixa" || p.papel === "grade" ? "#ffffff" : corPeca), pp = p.pts.map(P), sw = K2.contornoTubo;
      /* tubo fino na escala (AF ø20 na 1:50 = 0,5 mm): o contorno afina junto, senão o preto engole a cor do sistema */
      if (p.papel === "tubo" && pp.length === 4) { var lm = Math.min(Math.sqrt(Math.pow(pp[1][0] - pp[0][0], 2) + Math.pow(pp[1][1] - pp[0][1], 2)), Math.sqrt(Math.pow(pp[3][0] - pp[0][0], 2) + Math.pow(pp[3][1] - pp[0][1], 2))); sw = Math.min(sw, lm * K2.contornoFrac); }
      /* R01: tubo mais fino que 1 mm de papel (gás ø15, AF ø20/25 na 1:50) leva o contorno na COR DO SISTEMA e na pena do padrão — o contorno preto engolia a cor e a planta de gás saía como um risco preto */
      var finoTubo = p.papel === "tubo" && pp.length === 4 && lm0(pp) < K2.tuboFinoMm, camTubo = D.E.camadas["HID-" + (CAMADA_SIS[p.sistema] || "AF") + "-TUBO"];
      /* ⚠ CONEXÃO NA COR DO SISTEMA (16/12/2026, o Rogério: "olha como é que tá as conexões"): a peça cinza com contorno preto pesava mais que o
         próprio tubo e cada junção virava um borrão. Padrão dos templates de instalações (filtro por sistema): a conexão sai na cor do sistema, um
         tom mais clara que o tubo, com o contorno no tom escuro do mesmo sistema — a peça se lê pela forma, não por uma mancha cinza. */
      if (p.papel === "peca" && K2.conexaoCorSistema !== false && p.sistema) { fill = brilhoDe(p.sistema, K2.conexaoTom[0]); }
      var traco = p.papel === "peca" && K2.conexaoCorSistema !== false && p.sistema ? brilhoDe(p.sistema, K2.conexaoTom[1]) : "#000";
      poliCheio(D, pp, fill, finoTubo ? fill : traco, finoTubo ? Math.max(sw, camTubo ? camTubo.mm : sw) : sw, p.papel === "tubo" || p.papel === "prumada" ? "HID-" + (CAMADA_SIS[p.sistema] || "AF") + "-TUBO" : "HID-CONEXAO");
    });
    f.segs.forEach(function (sg) { if (ciR[sg.id]) return; var a = P(sg.a), b = P(sg.b); D.linha(a[0], a[1], b[0], b[1], "HID-CONEXAO"); });
    for (idP in ciR) if (Object.prototype.hasOwnProperty.call(ciR, idP)) DRc.caixaDeCima(D, c, idP, s, ox, oy);
  }
  /* as caixas/ralos do nível médio viram OBSTÁCULO dos rótulos (o símbolo simbólico é menor que a caixa real na 1:20) */
  function obstaculosFormas(f, s) {
    var out = [];
    if (f) f.polys.forEach(function (p) { if (p.papel !== "caixa" && p.papel !== "peca") return; var xs = p.pts.map(function (q) { return q[0] * s; }), ys = p.pts.map(function (q) { return q[2] * s; }); out.push([Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)]); });
    return out;
  }
  /* as BORDAS do tubo cheio (o DN 100 na 1:20 tem 5 mm de largura): o rótulo desvia do corpo do tubo, não só do eixo */
  function bordasTubo(f, s, ox, oy) {
    var out = [];
    if (f) f.polys.forEach(function (p) {
      if (p.papel !== "tubo" && p.papel !== "prumada") return;
      for (var i = 0; i < p.pts.length; i++) { var a = p.pts[i], b = p.pts[(i + 1) % p.pts.length]; out.push([a[0] * s + ox, a[2] * s + oy, b[0] * s + ox, b[2] * s + oy]); }
    });
    return out;
  }
  function formasDe(c, trs) {
    var NV = NIV(), G = GEO(); if (!NV || !NV.formas) return null;
    var ids = {}; trs.forEach(function (t) { ids[t.id] = 1; });
    var pv = c.pv || c.pavs[0], tol = HI().K.tolPiso_m;
    var sisOk = function (x) { return x === c.sis || (c.sis === "esgoto" && x === "ventilacao"); };
    /* R04b: sem rede pluvial (projeto complementar), os RALOS de piso do pluvial que o modelo tem aparecem na planta de esgoto (não há planta de pluvial) */
    var semPlPluvial = c.sis === "esgoto" && !arr(c.rede.trechos).some(function (t) { return t && t.sistema === "pluvial"; });
    var pecaOk = function (k) { return sisOk(k.sistema) || (semPlPluvial && k.sistema === "pluvial" && /ralo/.test(String(k.peca || ""))); };
    var R = { trechos: trs, conexoes: arr(c.rede.conexoes).filter(function (k) { return sisOk(k.sistema) && arr(k.ramos).some(function (id) { return ids[id]; }); }),
              pecas: arr(c.rede.pecas).filter(function (k) { return pecaOk(k) && k.y >=(pv.base != null ? pv.base : pv.cota - K2.cortePiso) - tol && k.y < (pv.sup != null ? pv.sup : pv.topo) - tol; }) };
    var f = null;
    try {
      /* ⚠ 13/11/2026: "ALTO", o mesmo desenho da tela (bolsa, anel, faixas de volume do tubo) — o Rogério reprovou a prancha
         simplificada ("não são só as cores, é o padrão de qualidade das conexões, dos tubos, dos equipamentos"). O Baixo da
         configuração (nivelPlanta) continua saindo em linha única por outro caminho. */
      f = NV.formas(R, "alto", [0, -1, 0], { cotasCx: function (m, t, dn) { try { return G ? G.cotasConexao(m, t, dn) : null; } catch (e) { return null; } },
                                            cotasTubo: function (m, dn) { try { return G ? G.cotasTubo(m, dn) : null; } catch (e) { return null; } } });
    } catch (e) { c.avisos.push("Folha " + dois(c.n) + ": a forma do nível médio falhou (" + (e && e.message ? e.message : e) + "); planta em linha única."); f = null; }
    return f;
  }
  /* o rótulo da peça na planta ("CS 100x100x50mm") — o do padrão (js/biminstnivel.js rotuloPeca) */
  function rotuloPecaPlanta(rede, alvo, curto) {
    var k = null, NV = NIV(); arr(rede.pecas).forEach(function (p) { if (p.id === alvo) k = p; });
    var s = k && NV && NV.rotuloPeca ? NV.rotuloPeca(k) : null, nm = k ? txt(k.nome).trim() : "";
    /* ⚠ A CAIXA TEM O MESMO NOME EM TODAS AS FOLHAS (28/12/2026): a planta escrevia três vezes "CI 300mm" e o corte, o detalhe e a rede externa "CI-01", "CI-02", "CI-03": não dava para achar na
       planta a caixa do detalhe. Com nome no modelo, ele entra no lugar da sigla ("CI-01 300mm"); no isométrico geral, estreito, só o nome (curto) */
    return s && nm && /^caixa_(inspecao|gordura|passagem)/.test(txt(k.peca)) ? (!/^\S+-\d+$/.test(nm) ? s : curto ? nm : s.replace(/^\S+/, nm)) : s;
  }
  /* o nome do aparelho na folha: a SIGLA da tabela de alturas (js/hidkitdados.js — BS, LV, CH, PIA…), nunca o id interno */
  var PONTO_DA_FAMILIA = [[/bacia-caixa-acoplada/, "bacia_caixa_acoplada"], [/bacia/, "bacia_valvula_ligacao"], [/valvula-descarga/, "valvula_descarga"], [/lavatorio|cuba/, "lavatorio"],
                          [/ducha-higienica/, "ducha_higienica"], [/chuveiro/, "chuveiro"], [/pia-cozinha/, "pia_cozinha"], [/tanque-lavar/, "tanque"], [/mictorio/, "mictorio"],
                          [/banheira|hidromassagem/, "banheira"], [/bide/, "bide"], [/lav[ae]r?-?lou[cç]a/, "maquina_lavar_louca"]];   /* 15/11/2026: banheira (BH), bidê (BI) e máquina de lavar louça (MLL) saíam sem sigla e o isométrico escrevia o id interno */
  /* ⚠ A SIGLA É A DO APARELHO QUE O CÁLCULO LEU (25/12/2026, casa de referência): a ilha da cozinha da biblioteca de arquitetura não estava na lista acima e a folha escrevia o id
     interno ("RA COZ ILHA +0,00"); toda torneira avulsa saía "TL" (torneira de limpeza), mesmo a do jardim, a do tanque ou a do lavatório. O cadastro é um só: HidAF.aparelhoDaFamilia,
     com o Uso escrito em Propriedades. */
  var SIGLA_DA_NORMA = { bacia_caixa_acoplada: "bacia_caixa_acoplada", bacia_valvula: "bacia_valvula_ligacao", lavatorio: "lavatorio", chuveiro: "chuveiro", chuveiro_eletrico: "chuveiro", ducha_higienica: "ducha_higienica",
                         pia_cozinha: "pia_cozinha", maquina_lavar_roupa: "maquina_lavar_roupa", maquina_lavar_louca: "maquina_lavar_louca", mictorio: "mictorio", banheira: "banheira", bide: "bide", torneira_jardim: "torneira_jardim" };
  function aparelhoNormaDe(f) {
    var AFn = dep("HidAF", "./hidaf.js"), uso = f && f.inst && f.inst.Uso, a = null, ad = null;
    if (!f || !AFn || !AFn.aparelhoDaFamilia) return null;
    try { a = AFn.aparelhoDaFamilia(f.famId, f.tipoId, uso) || null; if (!a && AFn.adotadoRA) { ad = AFn.adotadoRA(f.famId, f.tipoId, uso); a = ad ? ad.nome : null; } } catch (e) { a = null; }
    return a;
  }
  function nomeAparelhoFn(estado) {
    var porId = {}, kd = KIT(), sig = {};
    function pelaNorma(f) { var a = aparelhoNormaDe(f); return a === "tanque" ? "TANQUE" : a === "filtro_bebedouro" ? "BEB" : (a && sig[SIGLA_DA_NORMA[a]]) || null; }
    arr(estado && estado.familias).forEach(function (f) { porId[f.id] = f; });
    if (kd && kd.alturas) arr(kd.alturas.dados).forEach(function (r) { sig[r[1]] = r[0]; });
    return function (famInst) {
      var f = porId[famInst]; if (!f) return null;
      var fid = txt(f.famId), i;
      if (/^hid-(torneira|misturador)$/.test(fid)) return pelaNorma(f) || (/torneira/.test(fid) ? sig.torneira_limpeza || null : null);
      if (/torneira/.test(fid)) return /m[aá]quina/i.test(txt(f.tipoId) + txt(f.tipoNome)) ? (sig.maquina_lavar_roupa || null) : (sig.torneira_limpeza || null);
      if (fid === "hid-misturador-embutir") return "MIST";   /* 29/12/2026: as entradas do misturador saíam "CH", a mesma sigla do ponto alto do chuveiro: quatro "CH" no mesmo metro de parede */
      if (/tanque-lavar/.test(fid)) return "TANQUE";   /* "TQ" da tabela colide com o tubo de queda TQ-n da folha */
      if (!/^hid-/.test(fid)) { var pn = pelaNorma(f); if (pn) return pn; }   /* a bacia da biblioteca de arquitetura ("ra-bacia") é de caixa acoplada no cálculo (BCA); pelo nome saía BS, a de válvula */
      for (i = 0; i < PONTO_DA_FAMILIA.length; i++) if (PONTO_DA_FAMILIA[i][0].test(fid)) return sig[PONTO_DA_FAMILIA[i][1]] || null;
      if (/bebedouro/.test(fid)) return "BEB";
      if (/caixa-dagua|cisterna|reservatorio/.test(fid)) return "RES";
      return pelaNorma(f);
    };
  }

  /* ------------------------------------------------------------ AMBIENTES MOLHADOS (pelas paredes em volta dos aparelhos) */
  var APARELHO_RE = /^hid-(bacia|lavatorio|cuba|chuveiro|ducha|pia|tanque|torneira|mictorio|misturador|bebedouro|bide|banheira)/;
  /* ⚠ APARELHO NÃO É SÓ A FAMÍLIA "hid-" (25/12/2026, casa de referência): o banheiro com a bancada, a bacia e a banheira da biblioteca de arquitetura e a cozinha com a ilha não viravam
     ambiente, e as elevações deles saíam com o nome de outro lugar. Vale o cadastro que o traçado e o cálculo usam: o kit da família ou o aparelho da norma. */
  function ehAparelho(f) {
    if (!f) return false; if (APARELHO_RE.test(txt(f.famId))) return true;
    if (/^hid-/.test(txt(f.famId))) return false;   /* caixa, ralo, reservatório, boiler, hidrômetro: peças da rede, não fazem cômodo */
    var HK = dep("HidKit", "./hidkit.js"), k = null;
    try { k = HK && HK.tipoDaFamilia ? HK.tipoDaFamilia(f.famId, f.tipoId) : null; } catch (e) { k = null; }
    return !!(k || aparelhoNormaDe(f));
  }
  function cruzaRaio(p, d, w) {
    var a = [w.c[0] - w.u[0] * w.L / 2, w.c[1] - w.u[1] * w.L / 2], b = [w.c[0] + w.u[0] * w.L / 2, w.c[1] + w.u[1] * w.L / 2];
    var ex = b[0] - a[0], ez = b[1] - a[1], den = d[0] * ez - d[1] * ex; if (Math.abs(den) < 1e-9) return null;
    var qx = a[0] - p[0], qz = a[1] - p[1], t = (qx * ez - qz * ex) / den, u = (qx * d[1] - qz * d[0]) / den;
    return t > 1e-6 && u >= -1e-6 && u <= 1 + 1e-6 ? t : null;
  }
  /* ------------------------------------------------------------ LIMPEZA DAS PRANCHAS (17/11/2026, casa real de 84 folhas: "o encanador vai rir da nossa cara")
     Ambiente fantasma, folha com um toco de tubo, ambiente repetido. Regras (docs: entrada 2026-11-17-pranchas-hid): (1) o AMBIENTE pertence a UM pavimento — o dos seus
     aparelhos; o prumo que só ATRAVESSA outro nível (platibanda, laje, forro, caixote) não cria ambiente nem folha ali; (2) ambiente molhado real = tem louça, ralo ou ponto;
     (3) folha só sai com conteúdo (tubo >= K2.limpeza.tuboMinM ou peça/registro), senão é suprimida com aviso; (4) o mesmo cômodo desenhado duas vezes é um só. */
  function pavDoAmbiente(estado, am, pavs) {
    var ids = {}, ys = [], pv = null; arr(am && am.aparelhos).forEach(function (i) { ids[txt(i)] = 1; });
    arr(estado && estado.familias).forEach(function (f) { if (ids[txt(f.id)] && isFinite(+f.y)) ys.push(+f.y); });
    if (!ys.length && am && am.chamada && isFinite(am.pavCota)) ys.push(am.pavCota);   /* chamada de detalhe sem louça (só tubo, caixa externa): o nível da planta em que ela foi desenhada */
    if (!ys.length) return null;
    ys.sort(function (a, b) { return a - b; });
    var y = ys[Math.floor(ys.length / 2)];
    /* o aparelho é do nível de piso mais alto que não passa da altura dele (o chuveiro a 2,2 m não é do nível de referência "Laje" a 2,8 m; a faixa de corte de 0,6 m abaixo do piso é para TUBO, não para louça) */
    arr(pavs).forEach(function (q) { if (y >= q.cota - HI().K.tolPiso_m) pv = q; });
    return pv || arr(pavs)[0] || null;
  }
  /* os pavimentos de verdade: o que tem AMBIENTE, ou REDE própria (>= K2.limpeza.plantaTuboMinM de tubo horizontal ou alguma peça, pelo piso em que o item está). A faixa de cada pavimento é
     refeita só com eles: o Térreo vai até o próximo pavimento de verdade, e o ramal do chuveiro a 2,2 m não vira planta do nível "Laje" a 2,8 m. Um nível só: devolve como veio. */
  /* 22/12/2026: a prancha do HIDRO só lê os sistemas do hidro. A rede do modelo traz também eletroduto, eletrocalha, duto, frigorígeno e dreno de ar-condicionado:
     quarto e sala ganhavam "ISOMÉTRICO POR AMBIENTE" só com eletroduto e as caixas 4x2 amarelas apareciam nos banheiros. */
  var SIS_FORA_HIDRO = { eletrica: 1, bandeja: 1, ar: 1, frigorigeno: 1, dreno: 1 };
  function redeDoHidro(rede) {
    if (!rede || !arr(rede.trechos).some(function (t) { return SIS_FORA_HIDRO[t.sistema]; })) return rede;
    var r = {}, sisT = {}, k; for (k in rede) if (Object.prototype.hasOwnProperty.call(rede, k)) r[k] = rede[k];
    arr(rede.trechos).forEach(function (t) { sisT[t.id] = t.sistema; });
    function fica(q) { return !SIS_FORA_HIDRO[q.sistema] && !(q.trecho && SIS_FORA_HIDRO[sisT[q.trecho]]); }
    ["trechos", "conexoes", "pecas", "acessorios", "ligacoes", "conectores"].forEach(function (k0) { if (Array.isArray(rede[k0])) r[k0] = rede[k0].filter(fica); });
    return r;
  }
  function pavsEfetivos(estado, rede, ambientes, pavs) {
    if (arr(pavs).length < 2) return pavs;
    var tol = HI().K.tolPiso_m, dono = {}, comp = {};
    function chave(p) { return p.nome + "|" + p.cota; }
    function de(y) { var p = null; pavs.forEach(function (q) { if (y >= q.cota - tol) p = q; }); return p || pavs[0]; }
    arr(ambientes).forEach(function (am) { var p = pavDoAmbiente(estado, am, pavs); if (p) dono[chave(p)] = 1; });
    arr(rede && rede.trechos).forEach(function (t) { if (!t.p1 || !t.p2 || t.vertical) return; var k = chave(de((t.p1.y + t.p2.y) / 2)); comp[k] = (comp[k] || 0) + dist3d(t.p1, t.p2); });
    arr(rede && rede.pecas).forEach(function (q) { var k = chave(de(q.y)); comp[k] = (comp[k] || 0) + K2.limpeza.plantaTuboMinM; });
    var L = pavs.filter(function (p) { return dono[chave(p)] || comp[chave(p)] >= K2.limpeza.plantaTuboMinM; });
    if (!L.length || L.length === pavs.length) return pavs;
    return L.map(function (p, i) { return { nome: p.nome, cota: p.cota, topo: i + 1 < L.length ? L[i + 1].cota : Infinity, base: i ? p.cota - K2.cortePiso : -Infinity, sup: i + 1 < L.length ? L[i + 1].cota - K2.cortePiso : Infinity }; });
  }
  /* os pavimentos que têm AMBIENTE (aparelho em piso). Os demais níveis do modelo (platibanda, laje, forro, caixote, calha) são referência: não repartem a faixa do pavimento que tem louça
     — o Térreo vai até o próximo nível COM ambiente, e as vistas por ambiente (esquema, perspectiva, caderno, isométricos em prancha única) rodam só nele. Sem aparelho conhecido: todos. */
  function pavsDosAmbientes(estado, ambientes, pavs) {
    var dono = {}, L;
    arr(ambientes).forEach(function (am) { var p = pavDoAmbiente(estado, am, pavs); if (p) dono[p.nome + "|" + p.cota] = 1; });
    L = arr(pavs).filter(function (p) { return dono[p.nome + "|" + p.cota]; });
    if (!L.length) return pavs;
    return L.map(function (p, i) { return { nome: p.nome, cota: p.cota, topo: i + 1 < L.length ? L[i + 1].cota : Infinity, base: i ? p.cota - K2.cortePiso : -Infinity, sup: i + 1 < L.length ? L[i + 1].cota - K2.cortePiso : Infinity }; });
  }
  /* o ambiente tem, NESTE pavimento, louça (ligação de aparelho) ou ralo/caixa sifonada dentro da caixa dele */
  function ambienteMolhado(c, am, pv) {
    var f = K2.folgaAmb, b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo, tol = HI().K.tolPiso_m, n = 0;
    function dentro(p) { return p.x >= am.x0 - f && p.x <= am.x1 + f && p.z >= am.z0 - f && p.z <= am.z1 + f && p.y >= b0 - tol && p.y < b1; }
    arr(c.rede && c.rede.ligacoes).forEach(function (l) { if (l.tipo === "aparelho" && dentro(l)) n++; });
    arr(c.rede && c.rede.pecas).forEach(function (k) { if (k.sistema === "esgoto" && /^(ralo|caixa_sifonada)/.test(txt(k.peca)) && dentro(k)) n++; });
    return n > 0;
  }
  function ambienteDoPav(c, am, pv) {
    var dono = pavDoAmbiente(c.modelo && c.modelo.estado, am, c.pavs);
    if (dono) return dono.nome === pv.nome && dono.cota === pv.cota;
    return ambienteMolhado(c, am, pv);
  }
  /* a perspectiva/esquema do ambiente quase sem desenho: tubo menor que o mínimo e nenhuma peça nem registro */
  function perspVazia(pz) {
    var m = 0; arr(pz && pz.trs).forEach(function (t) { if (!t.passante) m += dist3d(t.p1, t.p2); });
    var np = arr(pz && pz.itens).filter(function (i) { return i.tipo === "peca"; }).length + arr(pz && pz.acess).length;
    return m < K2.limpeza.tuboMinM && np === 0;
  }
  /* a planta de um sistema no pavimento só sai com tubo horizontal suficiente ou com ponto/peça dentro do pavimento */
  function plantaComConteudo(c, trs, pv, avisos, sis) {
    var m = 0; arr(trs).forEach(function (t) { if (!t.vertical) m += dist3d(t.p1, t.p2); });
    if (m >= K2.limpeza.plantaTuboMinM) return true;
    var b0 = pv.base != null ? pv.base : pv.cota, b1 = pv.sup != null ? pv.sup : pv.topo, tol = HI().K.tolPiso_m, tem = false;
    arr(c.rede && c.rede.ligacoes).forEach(function (l) { if (l.tipo !== "peca" && l.y >= b0 - tol && l.y < b1) tem = true; });
    arr(c.rede && c.rede.pecas).forEach(function (k) { if (k.y >= b0 - tol && k.y < b1) tem = true; });
    if (!tem) avisos.push("Planta de " + (NOME_SIS[sis] || sis) + " - " + pv.nome + ": só " + br(m, 2) + " m de tubo horizontal e nenhuma peça (folha quase vazia) - suprimida.");
    return tem;
  }
  /* o MESMO corte repetido (parede dividida/sobreposta no modelo): mesma lista de trechos e de pontos = uma folha só */
  function assinaturaCorte(q) {
    return q.trs.map(function (t) { return txt(t.id); }).sort().join(",") + "|" + q.pts.map(function (l) { return txt(l.alvo) + "@" + txt(l.trecho); }).sort().join(",");
  }
  var PROIBIDA_QUADRO = /t[eê]\s+de\s+redu[cç][aã]o[^\n]*(esgoto|pluvial|ventila)|(esgoto|pluvial|ventila)[^\n]*t[eê]\s+de\s+redu[cç][aã]o/i;
  /* ⚠ CHAMADAS DE DETALHE DO USUÁRIO (16/12/2026, pedido do Rogério: "vai ter o botão para selecionar a área que você quer criar o detalhamento…
     eles vão ficar salvos pela ordem que a gente fez… se a pessoa não escolher, vai ser automático"). Cada Chamada de detalhe desenhada numa
     PLANTA (js/bimmodelovista.js, tipo "chamada"; o retângulo está em metros do modelo: x e z) vira um AMBIENTE do gerador, no lugar dos
     automáticos (opcoes.ambientes). Ordem: a numeração da chamada (a de criação). `sistemas` (vazio = todos) escolhe o que o detalhe mostra.
     chamadas = [{ id, nome, numero, ret: {x0,y0,x1,y1}, nivelCota, sistemas }]  — nivelCota = a cota do nível da planta-mãe (null = qualquer). */
  function ambientesDeChamadas(chamadas, estado) {
    var L = arr(chamadas).filter(function (ch) { var r = ch && ch.ret; return r && [r.x0, r.y0, r.x1, r.y1].every(function (v) { return isFinite(+v); }) && Math.abs(r.x1 - r.x0) > 0 && Math.abs(r.y1 - r.y0) > 0; });
    L = L.map(function (ch, i) { return { ch: ch, i: i, nn: num(ch.numero, Infinity) }; }).sort(function (a, b) { return a.nn - b.nn || a.i - b.i; });
    var tol = HI().K.tolPiso_m;
    return L.map(function (o, k) {
      var ch = o.ch, r = ch.ret, x0 = Math.min(r.x0, r.x1), x1 = Math.max(r.x0, r.x1), z0 = Math.min(r.y0, r.y1), z1 = Math.max(r.y0, r.y1), cota = num(ch.nivelCota, null);
      var aps = arr(estado && estado.familias).filter(function (f) {
        if (!APARELHO_RE.test(txt(f.famId)) || !(f.x >= x0 && f.x <= x1 && f.z >= z0 && f.z <= z1)) return false;
        return cota == null || !isFinite(+f.y) || (f.y >= cota - tol && f.y < cota + K2.chamadaFaixaM);
      }).map(function (f) { return f.id; });
      var sis = arr(ch.sistemas).filter(function (s) { return typeof s === "string" && s; });
      return { id: "ch-" + txt(ch.id), nome: txt(ch.nome).trim().toUpperCase() || ("DETALHE " + (k + 1)), x0: x0, x1: x1, z0: z0, z1: z1, aparelhos: aps, ambienteBim: null, pavCota: cota,
        chamada: txt(ch.id), numero: txt(ch.numero) || String(k + 1), sistemas: sis };
    });
  }
  /* o ambiente mostra o sistema? (o filtro da chamada do usuário; ambiente automático = todos). Ventilação segue o esgoto. */
  var GRUPO_SIS = { agua: ["agua_fria", "agua_quente"], esgoto: ["esgoto", "ventilacao"], pluvial: ["pluvial"], gas: ["gas"] };   /* os grupos do caderno (js/hidcaderno.js GRUPOS) */
  /* ⚠ a FOLHA do detalhe só se sabe depois da numeração: a marca escreve "~k" e o fim do gerar troca pelo número da folha (resolverFolhasChamada) */
  var CH_FOLHA = [];
  /* ⚠ MARCA DE ELEVAÇÃO (17/12/2026, prancha de referência §9; o Rogério: "tem vários itens ainda no modelo normal"): a elevação da parede
     hidráulica saía solta, sem nada na planta dizendo de onde ela é vista. Agora a 1ª planta do pavimento leva, do lado de quem olha, o círculo
     de 12 mm com o nº da vista (em cima) e a folha (embaixo) e a cunha cheia apontando a parede. O nº e a folha só existem depois de desenhar
     a folha da elevação: a marca escreve "~n"/"~f" e o fim do gerar troca (resolverMarcasElev); elevação que não saiu leva a marca junto. */
  var ELEV_NUM = {};
  /* ⚠ a chave é da ARQUITETURA (pavimento, parede, lado, trecho do cômodo), não da faixa desenhada: a faixa muda entre a rede inteira (folha de planta) e a do grupo (folha do cômodo) */
  function chaveElev(ph) { var r = function (v) { return Math.round(num(v, 0) * 1000); }; return esc(txt(ph.pv && ph.pv.nome) + "|" + r(ph.parede.c[0]) + "," + r(ph.parede.c[1]) + "|" + ph.lado + "|" + num(ph.jp, 0)); }
  /* a folha que desenha a elevação deixa a referência; a 1ª que desenhar é a que a marca da planta aponta (a folha de planta ou, sem ela, a vista cotada da folha do cômodo) */
  function referenciaElev(D, ph) {
    if (!ph || ph.recorteChamada || !ph.parede || !ph.parede.c) return;   /* o recorte da chamada do usuário é só um pedaço da parede: a marca não aponta para ele */
    var ch = chaveElev(ph); if (ELEV_NUM[ch] == null) ELEV_NUM[ch] = D._nVistaRv; D.add('<g data-elev-ref="' + ch + '"></g>');
  }
  function marcasElevPrep(phs, s2) {
    var KE = K2.marcaElev;
    return arr(phs).filter(function (ph) { return ph && ph.parede && ph.parede.c && ph.parede.n && ph.faixa; }).map(function (ph) {
      var w = ph.parede, sc = (ph.faixa[0] + ph.faixa[1]) / 2, nx = w.n[0] * ph.lado, nz = w.n[1] * ph.lado, d = num(w.esp, 0) / 2 * s2 + KE.afasta + KE.r;
      var cx = (w.c[0] + w.u[0] * sc) * s2 + nx * d, cy = (w.c[1] + w.u[1] * sc) * s2 + nz * d, R = KE.r + KE.ponta;
      return { chave: chaveElev(ph), cx: cx, cy: cy, vx: -nx, vy: -nz, ux: w.u[0], uy: w.u[1], box: [cx - R, cy - R, cx + R, cy + R] };
    }).reduce(function (acc, m) {
      /* duas marcas que se encostam (os dois lados da mesma parede, paredes vizinhas): a nova desliza ao longo da parede, alternando o lado */
      var R = KE.r + KE.ponta, bate = function (q) { return acc.some(function (o) { return Math.hypot(o.cx - q.cx, o.cy - q.cy) < 2 * R + 1; }); }, x0 = m.cx, y0 = m.cy;
      for (var k = 1; k <= 8 && bate(m); k++) { var d = Math.ceil(k / 2) * R * (k % 2 ? 1 : -1); m.cx = x0 + m.ux * d; m.cy = y0 + m.uy * d; }
      m.box = [m.cx - R, m.cy - R, m.cx + R, m.cy + R]; acc.push(m); return acc;
    }, []);
  }
  function marcasElev(D, mk, ox, oy) {
    var KE = K2.marcaElev;
    arr(mk).forEach(function (m) {
      var cx = m.cx + ox, cy = m.cy + oy, px = -m.vy, py = m.vx, ca = Math.cos(KE.abre), sa = Math.sin(KE.abre), R = KE.r + KE.ponta;
      D.add('<g data-elev-marca="' + m.chave + '">');
      D.cheio([[cx + m.vx * R, cy + m.vy * R], [cx + (m.vx * ca + px * sa) * KE.r, cy + (m.vy * ca + py * sa) * KE.r], [cx + (m.vx * ca - px * sa) * KE.r, cy + (m.vy * ca - py * sa) * KE.r]], "#000");
      D.add('<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(KE.r) + '" fill="#fff" stroke="#000" stroke-width="' + KE.linhaMm + '"/>');
      D.linha(cx - KE.r, cy, cx + KE.r, cy, "HID-TITULO-FINO");
      D.texto(cx, cy - KE.r * 0.22, "~n", KE.h, { al: "C", attr: ' data-elev-num="1"' });
      D.texto(cx, cy + KE.r * 0.62, "~f", KE.h, { al: "C", attr: ' data-elev-folha="1"' });
      D.add("</g>");
    });
  }
  function resolverMarcasElev(folhas) {
    var folhaDe = {};
    folhas.forEach(function (f) { var re = /data-elev-ref="([^"]*)"/g, m; while (f.svg && (m = re.exec(f.svg))) if (!folhaDe[m[1]]) folhaDe[m[1]] = f.rotulo; });
    folhas.forEach(function (f) {
      if (!f.svg || f.svg.indexOf("data-elev-marca") < 0) return;
      naFolha(f, function (svg) { return svg.replace(/<g data-elev-marca="([^"]*)">([\s\S]*?)<\/g>/g, function (m0, ch, corpo) {
        if (!folhaDe[ch] || ELEV_NUM[ch] == null) return "";   /* a elevação não saiu (conjunto desligado, duplicada): sem marca órfã */
        return '<g data-elev-marca="' + ch + '">' + corpo.replace(/(data-elev-num="1"[^>]*>)~n</, "$1" + ELEV_NUM[ch] + "<").replace(/(data-elev-folha="1"[^>]*>)~f</, "$1" + folhaDe[ch] + "<") + "</g>";
      }); });
    });
  }
  /* ⚠ A TROCA VALE TAMBÉM PARA A FOLHA SEM AJUSTE (25/12/2026): o editor da prancha abre, guarda e reimprime f.svgBase (js/hidpranchaseditui.js) e só f.svg era trocado: bastava abrir a
     folha para editar e as marcas saíam "~n", "~f" e "~0" no lugar do número da vista e da folha. */
  function naFolha(f, troca) { var mesma = f.svgBase === f.svg; f.svg = troca(f.svg); if (f.svgBase) f.svgBase = mesma ? f.svg : troca(f.svgBase); }
  function marcasChamada(D, c, pv, s2, ox, oy) {
    var KM = K2.marcaCh, b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo;
    arr(c.ambientes).forEach(function (am) {
      if (!am || !am.chamada) return;
      if (isFinite(am.pavCota) && !(am.pavCota >= b0 - 0.05 && am.pavCota < b1)) return;
      var X0 = am.x0 * s2 + ox, X1 = am.x1 * s2 + ox, Y0 = am.z0 * s2 + oy, Y1 = am.z1 * s2 + oy;
      D.add('<rect x="' + n(X0) + '" y="' + n(Y0) + '" width="' + n(X1 - X0) + '" height="' + n(Y1 - Y0) + '" rx="' + KM.raio + '" ry="' + KM.raio + '" fill="none" stroke="' + KM.cor + '" stroke-width="' + KM.mm + '" stroke-dasharray="' + KM.traco + '" data-chamada="' + esc(am.chamada) + '"/>');
      var cx = X1 + KM.afasta + KM.r, cy = Y0 - KM.afasta - KM.r, k = CH_FOLHA.length;
      CH_FOLHA.push({ id: am.id, nome: txt(am.nome).toUpperCase() });
      D.add('<line x1="' + n(X1) + '" y1="' + n(Y0) + '" x2="' + n(cx - KM.r * Math.SQRT1_2) + '" y2="' + n(cy + KM.r * Math.SQRT1_2) + '" stroke="#000" stroke-width="' + KM.linhaMm + '"/>');
      D.circ(cx, cy, KM.r, "HID-TITULO-FINO"); D.linha(cx - KM.r, cy, cx + KM.r, cy, "HID-TITULO-FINO");
      D.texto(cx, cy - KM.r * 0.25, txt(am.numero || (k + 1)), KM.hNum, { al: "C", attr: ' data-chamada-num="1"' });
      D.texto(cx, cy + KM.r * 0.62, "~" + k.toString(36), KM.hFolha, { al: "C", attr: ' data-chamada-folha="' + esc(am.id) + '"' });
    });
  }
  function resolverFolhasChamada(folhas) {
    var folhaDe = {};
    folhas.forEach(function (f) { arr(f.ambIds).concat(arr(f.ambGrupos)).forEach(function (id) { if (id && !folhaDe[id]) folhaDe[id] = f.rotulo; }); });
    /* sem o caderno (isométrico por sistema), a folha do detalhe é a que traz o NOME dele no título */
    CH_FOLHA.forEach(function (q) { if (folhaDe[q.id]) return; folhas.forEach(function (f) { if (!folhaDe[q.id] && q.nome && txt(f.titulo).toUpperCase().indexOf(q.nome) >= 0) folhaDe[q.id] = f.rotulo; }); });
    folhas.forEach(function (f) { if (!f.svg || f.svg.indexOf("data-chamada-folha") < 0) return;
      /* a chamada do isométrico geral traz o grupo ("amb-3|esgoto"): a folha do cômodo daquele grupo; sem ela, a folha do cômodo */
      naFolha(f, function (svg) { return svg.replace(/(data-chamada-folha="([^"]*)"[^>]*>)([^<~]*)~[0-9a-z]+</g, function (m0, pre, id, antes) { var fl = folhaDe[id] || folhaDe[id.replace(/\|[^|]*$/, "")]; return !fl && /VER FOLHA/.test(antes) ? pre + "<" : pre + antes + (fl || "-") + "<"; }); }); });   /* cômodo sem folha própria: só o nome, sem "VER FOLHA -" */
  }
  /* ⚠ O TUBO DO VIZINHO NÃO É DO CÔMODO (26/12/2026, casa de referência): a área gourmet só tem a pia da churrasqueira, sem tubo ligado, e ganhava duas folhas com a água e o esgoto do banheiro que
     correm na parede comum. O sistema em que TODO ponto dos aparelhos do cômodo está sem tubo (nem ligado, nem com ponta a menos de K2.ambPontaM) não dá isométrico ali; vira aviso na janela. */
  function marcarSemLigacao(ambs, rede, nomeAp, avisos) {
    var livre = {}; arr(rede && rede.conectoresLivres).forEach(function (k) { livre[txt(k && k.id != null ? k.id : k)] = 1; });
    arr(ambs).forEach(function (am) {
      if (!am || !am.ambienteBim) return; var por = {};
      arr(rede && rede.conectores).forEach(function (k) {
        if (arr(am.aparelhos).indexOf(k.famInst) < 0 || !/^(agua_fria|agua_quente|esgoto)$/.test(txt(k.sistema))) return;
        var q = por[k.sistema] = por[k.sistema] || { n: 0, com: 0, fam: k.famInst }; q.n++;
        if (!livre[txt(k.id)] || arr(rede.trechos).some(function (t) { return t.sistema === k.sistema && (dist3d(t.p1, k) < K2.ambPontaM || dist3d(t.p2, k) < K2.ambPontaM); })) q.com++;
      });
      if (!por.agua_fria && !por.esgoto) return;
      if (por.agua_fria && !por.agua_quente) por.agua_quente = { n: 0, com: por.agua_fria.com, fam: por.agua_fria.fam };   /* sem ponto de água quente no cômodo, ela acompanha a fria */
      var falta = [], alvo = null;
      Object.keys(por).forEach(function (s) { if (por[s].com) return; (am.semSis = am.semSis || {})[s] = 1; if (s !== "agua_quente") { falta.push(s === "esgoto" ? "esgoto" : "água fria"); alvo = alvo || por[s].fam; } });   /* água quente é opcional: não vira aviso */
      if (falta.length && avisos) { var nm = ""; try { nm = nomeAp ? txt(nomeAp(alvo)) : ""; } catch (e) { nm = ""; } avisos.push(txt(am.nome) + ": " + (nm ? "ponto " + nm : "aparelho") + " sem tubo de " + falta.sort().join(" e ") + ". Ligue no modelo para o cômodo ganhar o isométrico."); }
    });
    return ambs;
  }
  function ambienteQuer(am, sis) {
    var S0 = am && am.semSis; if (S0 && arr(sis).length && arr(sis).every(function (s) { return S0[s] || (s === "ventilacao" && S0.esgoto); })) return false;
    var L = arr(am && am.sistemas); if (!L.length) return true;
    return arr(sis).some(function (s) { return L.indexOf(s) >= 0 || (s === "ventilacao" && L.indexOf("esgoto") >= 0); });
  }
  /* o pavimento tem cômodo desenhado no BIM (contorno fechado na cota dele)? sem nenhum, o que fica fora de cômodo não diz nada */
  function temComodos(estado, cota) {
    return arr(estado && estado.ambientes).some(function (a) { return a && a.calc && arr(a.calc.contorno).length >= 3 && (cota == null || Math.abs(num(a.calc.base, 0) - cota) <= K2.ambExterno.nivelM); });   // hid:ok polígono tem 3+ vértices
  }
  function ambientesAuto(estado, pavs) {
    var fams = arr(estado && estado.familias).filter(ehAparelho), grupos = [], muros = {}, AQ = ARQM();
    arr(estado && estado.caixas).forEach(function (w) { try { if (w && w.tipo === "parede" && AQ && AQ.ehMuro && AQ.ehMuro(w)) muros[w.id] = 1; } catch (eM) { /* sem o leitor da arquitetura: só a medida decide */ } });
    var ps = arr(pavs).length ? pavs : [{ nome: "", cota: -Infinity, topo: Infinity }];
    var HKc = dep("HidKit", "./hidkit.js");
    function comodoDe(f) { var q = null; try { q = HKc && HKc._int && HKc._int.ambienteDe ? HKc._int.ambienteDe(estado, f) : null; } catch (e) { q = null; } return q; }
    fams.forEach(function (f) {
      /* 17/11/2026: o aparelho é do nível de piso mais alto que não passa da altura dele (o chuveiro a 2,2 m com níveis de referência a 2,6/2,8 m era empurrado para o nível errado: as paredes do cômodo sumiam e a caixa do ambiente se partia) */
      var pv = null; ps.forEach(function (q) { if (f.y >= q.cota - HI().K.tolPiso_m) pv = q; });
      var ws = paredesDoPav(estado, pv && isFinite(pv.cota) ? pv : null), p = [f.x, f.z], lim = [], fora = false, semParede = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var best = null, quem = null; ws.forEach(function (w) { var t = cruzaRaio(p, d, w); if (t != null && (best == null || t < best)) { best = t; quem = w.id; } });
        if (best == null || muros[quem]) fora = true;
        if (best == null) semParede++;
        lim.push(best == null ? K2.ambFolga : best);
      });
      /* ⚠ SEM PAREDE E SEM CÔMODO NÃO HÁ AMBIENTE (25/12/2026): a louça da biblioteca de arquitetura solta (modelo só com a rede) virava um "BANHEIRO" de 2 x 2 m por peça, cada um com
         isométrico, esquema e folha próprios (14 folhas onde cabiam 6). Para as famílias "hid-" continua como era. */
      if (semParede === 4 && !/^hid-/.test(txt(f.famId)) && !comodoDe(f)) return;
      var box = { x0: f.x - lim[1], x1: f.x + lim[0], z0: f.z - lim[3], z1: f.z + lim[2] }, g = null;
      var pvc = pv && isFinite(pv.cota) ? pv.cota : null;   /* o pavimento entra no critério: banheiros empilhados (mesma caixa, andares diferentes) são ambientes diferentes */
      grupos.forEach(function (q) { if (!g && q.pvc === pvc && Math.abs(q.x0 - box.x0) < K2.ambTol && Math.abs(q.x1 - box.x1) < K2.ambTol && Math.abs(q.z0 - box.z0) < K2.ambTol && Math.abs(q.z1 - box.z1) < K2.ambTol) g = q; });
      if (!g) { g = { x0: box.x0, x1: box.x1, z0: box.z0, z1: box.z1, fams: [], tipos: {}, pvc: pvc, pts: [], soJardim: true, fora: false }; grupos.push(g); }
      var apN = aparelhoNormaDe(f); g.fams.push(f.id); g.tipos[txt(f.famId) + " " + txt(apN)] = 1; g.pts.push([f.x, f.z]); if (fora) g.fora = true; if (apN !== "torneira_jardim") g.soJardim = false;
    });
    var conta = {};
    grupos.forEach(function (g) {
      var t = Object.keys(g.tipos).join(" ");
      g.base = /bacia|mictorio|chuveiro|banheira/.test(t) ? (/mictorio/.test(t) && !/bacia/.test(t) ? "SANITÁRIO" : "BANHEIRO") : /pia[-_]cozinha/.test(t) ? "COZINHA" : /tanque|torneira|maquina_lavar_roupa/.test(t) ? "ÁREA DE SERVIÇO" : "AMBIENTE";
    });
    var seq = {}, HKi = dep("HidKit", "./hidkit.js");
    grupos.forEach(function (g) {
      var f0 = null; arr(estado.familias).forEach(function (f) { if (f.id === g.fams[0]) f0 = f; });
      try { g.bim = f0 && HKi && HKi._int && HKi._int.ambienteDe ? HKi._int.ambienteDe(estado, f0) : null; } catch (e) { g.bim = null; }
      if (g.bim && !txt(g.bim.nome).trim()) g.bim = null;
      /* ⚠ A CAIXA NÃO PASSA DO CÔMODO DESENHADO (26/12/2026, casa de referência): o aparelho num cômodo aberto (área gourmet, copa) olhava pela abertura e só parava na parede do outro lado da
         casa; a vista do ambiente saía com o banheiro e a cozinha dos vizinhos dentro. Só corta o lado que passou do contorno além da folga: a caixa medida nas paredes continua mandando. */
      if (g.bim) {
        var cb = g.bim.calc ? arr(g.bim.calc.contorno) : [];
        if (cb.length >= 3) {   // hid:ok polígono tem 3+ vértices
          var bx = cb.map(function (q) { return q.x; }), bz = cb.map(function (q) { return q.z; }), px = g.pts.map(function (q) { return q[0]; }), pz = g.pts.map(function (q) { return q[1]; }), F2 = K2.ambFolgaBim, E2 = K2.ambMeiaParede;
          var c0 = Math.min.apply(null, bx), c1 = Math.max.apply(null, bx), d0 = Math.min.apply(null, bz), d1 = Math.max.apply(null, bz);
          if (g.x0 < c0 - F2) g.x0 = Math.min(c0 - E2, Math.min.apply(null, px)); if (g.x1 > c1 + F2) g.x1 = Math.max(c1 + E2, Math.max.apply(null, px));
          if (g.z0 < d0 - F2) g.z0 = Math.min(d0 - E2, Math.min.apply(null, pz)); if (g.z1 > d1 + F2) g.z1 = Math.max(d1 + E2, Math.max.apply(null, pz));
        }
      }
      /* ⚠ O QUE FICA FORA DA CASA NÃO É "ÁREA DE SERVIÇO" (25/12/2026, casa de referência): a torneira do jardim olhava para as quatro paredes em volta, achava os muros do lote e virava um
         ambiente do tamanho do terreno; como o nome da elevação era o da primeira caixa que continha a parede, TODAS as elevações dos banheiros saíam "ÁREA DE SERVIÇO 1 - PAREDE BJ", e a
         torneira ainda ganhava isométrico, esquema e perspectiva só dela. Aparelho fora de todo cômodo desenhado (num pavimento que TEM cômodos), com um lado aberto, dando para o muro ou
         numa caixa do tamanho do lote, é área externa; e a torneira de jardim fora de cômodo é sempre. */
      g.externo = !g.bim && (g.soJardim || (temComodos(estado, g.pvc) && (g.fora || (g.x1 - g.x0) * (g.z1 - g.z0) > K2.ambExterno.areaM2)));
      if (!g.externo) conta[g.base] = (conta[g.base] || 0) + 1;
    });
    var lista = grupos.sort(function (a, b) { return a.z0 - b.z0 || a.x0 - b.x0; }).map(function (g, i) {
      var m = K2.folgaAmb, bim = g.bim;
      if (g.externo) {
        /* só em volta dos aparelhos: a caixa das paredes pegaria a casa toda */
        var ex = g.pts.map(function (q) { return q[0]; }), ez = g.pts.map(function (q) { return q[1]; });
        return { id: "amb" + (i + 1), nome: "ÁREA EXTERNA", externo: true, x0: Math.min.apply(null, ex) - m, x1: Math.max.apply(null, ex) + m, z0: Math.min.apply(null, ez) - m, z1: Math.max.apply(null, ez) + m, aparelhos: g.fams, pavCota: g.pvc };
      }
      seq[g.base] = (seq[g.base] || 0) + 1;
      /* o NOME do ambiente do BIM (o cômodo desenhado: "BANHEIRO SOCIAL") vale mais que o nome deduzido dos aparelhos */
      if (bim) return { id: "amb" + (i + 1), nome: txt(bim.nome).trim().toUpperCase(), x0: g.x0 - m, x1: g.x1 + m, z0: g.z0 - m, z1: g.z1 + m, aparelhos: g.fams, ambienteBim: bim.id || null, pavCota: g.pvc };
      return { id: "amb" + (i + 1), nome: g.base + (conta[g.base] > 1 ? " " + seq[g.base] : ""), x0: g.x0 - m, x1: g.x1 + m, z0: g.z0 - m, z1: g.z1 + m, aparelhos: g.fams, pavCota: g.pvc };
    });
    /* 27/11/2026 (caderno HID-R00 do Rogério: "ÁREA DE SERVIÇO 2" repetia a SERVIÇO): o tanque e a torneira do MESMO cômodo do BIM caíam em dois grupos
       (caixas diferentes pelas paredes vistas de cada um); um levava o nome do cômodo e o outro o genérico. Mesmo cômodo do BIM no mesmo pavimento = um ambiente
       só, com a caixa das duas. */
    var porBim = {}, extDe = {};
    lista = lista.filter(function (a) {   /* a área externa é uma só por pavimento */
      if (!a.externo) return true; var k = txt(a.pavCota), q = extDe[k]; if (!q) { extDe[k] = a; return true; }
      q.x0 = Math.min(q.x0, a.x0); q.x1 = Math.max(q.x1, a.x1); q.z0 = Math.min(q.z0, a.z0); q.z1 = Math.max(q.z1, a.z1); q.aparelhos = q.aparelhos.concat(a.aparelhos); return false;
    });
    lista = lista.filter(function (a) {
      if (!a.ambienteBim) return true;
      var k = a.ambienteBim + "|" + a.pavCota, q = porBim[k];
      if (!q) { porBim[k] = a; return true; }
      q.x0 = Math.min(q.x0, a.x0); q.x1 = Math.max(q.x1, a.x1); q.z0 = Math.min(q.z0, a.z0); q.z1 = Math.max(q.z1, a.z1); q.aparelhos = q.aparelhos.concat(a.aparelhos);
      return false;
    });
    /* sem o cômodo do BIM, o grupo genérico que cai DENTRO da caixa de um ambiente nomeado do mesmo pavimento é dele (a torneira encostada na parede do tanque) */
    lista = lista.filter(function (a) {
      if (a.ambienteBim || a.externo) return true;
      var cx = (a.x0 + a.x1) / 2, cz = (a.z0 + a.z1) / 2, q = lista.filter(function (b) { return b !== a && b.ambienteBim && b.pavCota === a.pavCota && cx >= b.x0 && cx <= b.x1 && cz >= b.z0 && cz <= b.z1; })[0];
      if (!q) return true;
      q.x0 = Math.min(q.x0, a.x0); q.x1 = Math.max(q.x1, a.x1); q.z0 = Math.min(q.z0, a.z0); q.z1 = Math.max(q.z1, a.z1); q.aparelhos = q.aparelhos.concat(a.aparelhos);
      return false;
    });
    /* 17/11/2026: o mesmo cômodo do BIM em duas caixas quase iguais (2x BANHO SOCIAL) vira um só */
    var HCu = dep("HidCaderno", "./hidcaderno.js");
    return HCu && HCu.unificarAmbientes ? HCu.unificarAmbientes(lista) : lista;
  }

  /* ------------------------------------------------------------ CORTES DAS PAREDES HIDRÁULICAS (vista da parede) */
  /* ⚠ CADA ELEVAÇÃO COM O SEU NOME (22/12/2026, pedido do Rogério: 'o nome "Área de Serviço 1" repetido nas elevações'): as elevações das paredes do mesmo cômodo
     saíam todas "ELEVAÇÃO HID - ÁREA DE SERVIÇO 1". Agora cada parede tem uma letra ("- PAREDE A", "- PAREDE B"), dada pela ARQUITETURA (todas as
     paredes do cômodo, na volta: fundo, direita, frente, esquerda), não pelo que tem tubo: a mesma parede leva a mesma letra na folha de água, na de esgoto e
     no isométrico por ambiente. */
  function nomeElevacao(nome, letra) { var s0 = txt(nome).toUpperCase(); return letra ? (s0 === "PAREDE" ? "PAREDE " + letra : s0 + " - PAREDE " + letra) : s0; }
  function letraParede(k) { var s0 = ""; k = k + 1; while (k > 0) { s0 = String.fromCharCode(65 + (k - 1) % 26) + s0; k = Math.floor((k - 1) / 26); } return s0; }   /* A … Z, AA */
  /* sem cômodo do BIM encostado: a menor caixa de ambiente que contém o ponto ao lado da parede (a da área externa só quando nenhuma outra serve) */
  function nomeDoLado(amb, w, lado, s, comodos) {
    var o = w.esp / 2 + K2.faixaParede, cx = w.c[0] + w.u[0] * (s || 0) + w.n[0] * lado * o, cz = w.c[1] + w.u[1] * (s || 0) + w.n[1] * lado * o, nm = null, menor = Infinity;
    amb.forEach(function (a) { var A = (a.x1 - a.x0) * (a.z1 - a.z0); if (!a.externo && A < menor && cx >= a.x0 && cx <= a.x1 && cz >= a.z0 && cz <= a.z1) { menor = A; nm = a.nome; } });
    return nm || (comodos ? "ÁREA EXTERNA" : "PAREDE");
  }
  /* ⚠ A PAREDE COMPRIDA PASSA POR MAIS DE UM CÔMODO (25/12/2026, casa de referência): o lado da parede levava UM nome (o do centro dela) e UMA elevação com os pontos de todos os cômodos
     encostados. Aqui o lado é partido pelos POLÍGONOS dos cômodos do BIM que encostam nele: [{ id, nome, a, b }] ao longo da parede (m, a partir do centro). Canto e parede de travessia
     ficam com o vizinho; o resto (lado de fora, shaft) é trecho sem cômodo. Modelo sem cômodo: o lado inteiro, como antes. */
  function partesDoLado(comodos, amb, w, lado) {
    var K = K2.ladoParede, G = dep("ArqGeo", "./arqgeo.js"), h = w.L / 2, L = [], at = null, d = w.esp / 2 + K.dentroM, nP = Math.max(2, Math.ceil(w.L / K.passoM)), i, out = [], x0 = -h;
    function comodoEm(s) { var q = [w.c[0] + w.u[0] * s + w.n[0] * lado * d, w.c[1] + w.u[1] * s + w.n[1] * lado * d], r = null; comodos.forEach(function (a) { if (!r && G.pontoEmPol(q, a.pts)) r = a; }); return r; }
    function solto(a, b) { return { id: null, nome: nomeDoLado(amb, w, lado, (a + b) / 2, comodos.length > 0), a: a, b: b }; }
    if (G && comodos.length) for (i = 0; i <= nP; i++) {
      var s = -h + w.L * i / nP, am = comodoEm(s);
      if (!am) continue;
      if (at && at.id === am.id && s - at.b <= K.juntaM) { at.b = s; continue; }
      at = { id: am.id, nome: txt(am.nome).toUpperCase(), a: s, b: s }; L.push(at);
    }
    L = L.filter(function (q) { return q.b - q.a >= K.minM; });
    if (!L.length) return [solto(-h, h)];
    L.forEach(function (q, j) {
      var ant = j ? L[j - 1] : null;
      if (!ant) { if (q.a + h <= K.juntaM) q.a = -h; }
      else if (q.a - ant.b <= K.juntaM) q.a = ant.b = (q.a + ant.b) / 2;
      if (j === L.length - 1 && h - q.b <= K.juntaM) q.b = h;
    });
    L.forEach(function (q) { if (q.a - x0 >= K.minM) out.push(solto(x0, q.a)); out.push(q); x0 = q.b; });
    if (h - x0 >= K.minM) out.push(solto(x0, h));
    out.forEach(function (q, j) { if (!j) q.a = -h; if (j === out.length - 1) q.b = h; else q.b = out[j + 1].a = (q.b + out[j + 1].a) / 2; });   /* sem buraco entre os trechos: o ponto que cai na sobra de um palmo não some da folha */
    return out;
  }
  /* pula = { "i|lado|trecho": 1 }: o trecho sem cômodo que não vira elevação também não gasta letra */
  function letrasDasParedes(ws, partes, pula) {
    var G = {}, out = {};
    ws.forEach(function (w, i) { [1, -1].forEach(function (lado) {
      var nx = w.n[0] * lado, nz = w.n[1] * lado, giro = Math.round(Math.atan2(-nx, nz) * 1000) / 1000;   /* fundo (olhando para -z) = 0 */
      if (giro < -0.001) giro += Math.PI * 2;
      partes[i + "|" + lado].forEach(function (q, j) {
        if (pula && pula[i + "|" + lado + "|" + j]) return;
        var sm = (q.a + q.b) / 2, cx = w.c[0] + w.u[0] * sm, cz = w.c[1] + w.u[1] * sm;
        (G[q.nome] = G[q.nome] || []).push({ k: i + "|" + lado + "|" + j, giro: giro, s: cx * nz - cz * nx });
      });
    }); });
    Object.keys(G).forEach(function (nm) { G[nm].sort(function (a, b) { return a.giro - b.giro || a.s - b.s; }).forEach(function (q, j) { out[q.k] = letraParede(j); }); });
    return out;
  }
  /* o pedaço do tubo entre a e b ao longo da parede (o tubo em pé conta pelo lugar dele); null = nada dentro */
  function cortarNaFaixa(tr, sOf, a, b) {
    var s1 = sOf(tr.p1), s2 = sOf(tr.p2), lo = Math.min(s1, s2), hi = Math.max(s1, s2), nT = {}, k;
    if (hi < a - 1e-6 || lo > b + 1e-6 || (hi - lo > 1e-3 && Math.min(hi, b) - Math.max(lo, a) < K2.ladoParede.passoM)) return null;
    if (lo >= a - 1e-6 && hi <= b + 1e-6) return tr;
    function em(sA) { var q = (sA - s1) / (s2 - s1); return { x: tr.p1.x + (tr.p2.x - tr.p1.x) * q, y: tr.p1.y + (tr.p2.y - tr.p1.y) * q, z: tr.p1.z + (tr.p2.z - tr.p1.z) * q }; }
    if (hi - lo <= 1e-3) return tr;
    for (k in tr) if (Object.prototype.hasOwnProperty.call(tr, k)) nT[k] = tr[k];
    nT.p1 = s1 < a ? em(a) : (s1 > b ? em(b) : tr.p1); nT.p2 = s2 < a ? em(a) : (s2 > b ? em(b) : tr.p2);
    return nT;
  }
  /* A CAIXA DA REDE (gordura, inspeção, passagem, fossa) e o terminal não são aparelho de parede: a boca da caixa encostada no muro dava uma "ELEVAÇÃO - ÁREA EXTERNA" com um toco de tubo e
     "-0,34" (25/12/2026, casa de referência). Uma lista só, para a elevação e para o caderno (js/hidcaderno.js). */
  var RE_CAIXA_REDE = /caixa-(inspecao|gordura|passagem|areia)|ed-inspecao|terminal|fossa|sumidouro/;
  /* ⚠ DE QUEM É A PEÇA (25/12/2026): o cômodo para onde ela está virada (a regra do kit, HidKit.ambienteDe), e não o polígono em que a boca caiu. A boca embutida no eixo da parede não cai em
     cômodo nenhum: a pia da bancada ficou de fora da folha da cozinha, que só mostrava a ilha. Um lugar só, para a elevação e para o caderno; null = não dá para afirmar (vale o ponto). */
  function donoDaPeca(c) {
    var mo = c && c.modelo, est = mo && mo.estado, HKp = dep("HidKit", "./hidkit.js"), M;
    if (!est || !(HKp && HKp._int && HKp._int.ambienteDe)) return function () { return null; };
    M = mo._hidDonos; if (!M || M.est !== est) { M = mo._hidDonos = { est: est, fam: {}, d: {} }; arr(est.familias).forEach(function (f) { M.fam[f.id] = f; }); }
    return function (famInst) {
      var k = txt(famInst), a = null; if (Object.prototype.hasOwnProperty.call(M.d, k)) return M.d[k];
      try { a = M.fam[k] ? HKp._int.ambienteDe(est, M.fam[k]) : null; } catch (e) { a = null; }
      return (M.d[k] = a && a.id != null ? String(a.id) : null);
    };
  }
  /* ⚠ O TUBO QUE ALIMENTA O PONTO SAI COM ELE (25/12/2026, casa de referência, lavabo): o ramal embutido corria a 3 cm do eixo, do lado do vizinho, e a elevação da água do lavabo saiu só com os
     círculos e o registro, sem nenhum tubo. "De que lado do eixo" decide o tubo solto; o que corre DENTRO da parede e está ligado a um ponto desta vista entra junto. Anda pela rede embutida a
     partir dos pontos (meus) e depois poda o galho que só termina em aparelho do outro cômodo (outros). → { idDoTubo: 1 } */
  function tubosDosPontos(trs, acess, meus, outros, loc, meia) {
    var tol = K2.ladoParede.noM, por = {}, L = [], pai = {}, corpo = {}, fica = {}, vivo = {}, morto = {}, fila = [], mudou = true;
    function raiz(k) { while (pai[k] !== k) { pai[k] = pai[pai[k]]; k = pai[k]; } return k; }
    function ponta(t, p) { return t.id + (dist3d(t.p1, p) <= dist3d(t.p2, p) ? "|1" : "|2"); }
    function no(t, e) { return raiz(t.id + "|" + e); }
    function noCorpo(p, t) { var vx = t.p2.x - t.p1.x, vy = t.p2.y - t.p1.y, vz = t.p2.z - t.p1.z, L2 = vx * vx + vy * vy + vz * vz, u = L2 ? ((p.x - t.p1.x) * vx + (p.y - t.p1.y) * vy + (p.z - t.p1.z) * vz) / L2 : 0; return u > 0 && u < 1 && dist3d(p, { x: t.p1.x + vx * u, y: t.p1.y + vy * u, z: t.p1.z + vz * u }) <= tol; }
    function toca(u, n0) { return no(u, 1) === n0 || no(u, 2) === n0 || corpo[u.id].some(function (k) { return raiz(k) === n0; }); }
    arr(trs).forEach(function (t) { if (Math.abs(loc(t.p1).d) <= meia && Math.abs(loc(t.p2).d) <= meia) { por[t.id] = t; L.push(t); pai[t.id + "|1"] = t.id + "|1"; pai[t.id + "|2"] = t.id + "|2"; corpo[t.id] = []; } });
    L.forEach(function (a) { L.forEach(function (b) {
      if (a === b || a.sistema !== b.sistema) return;
      [1, 2].forEach(function (e) { var p = a["p" + e]; if (dist3d(p, b.p1) <= tol) pai[no(a, e)] = no(b, 1); else if (dist3d(p, b.p2) <= tol) pai[no(a, e)] = no(b, 2); else if (noCorpo(p, b)) corpo[b.id].push(a.id + "|" + e); });
    }); });
    arr(acess).forEach(function (a) { var t1 = por[a.trecho], t2 = por[a.novoId]; if (t1 && t2 && a.centro) pai[raiz(ponta(t1, a.centro))] = raiz(ponta(t2, a.centro)); });   /* o registro corta o tubo em dois: os dois lados são a mesma linha */
    arr(outros).forEach(function (l) { var t = por[l.trecho]; if (t) morto[raiz(ponta(t, l))] = 1; });
    arr(meus).forEach(function (l) { var t = por[l.trecho]; if (t) { vivo[raiz(ponta(t, l))] = 1; if (!fica[t.id]) { fica[t.id] = 1; fila.push(t); } } });
    while (fila.length) { var t0 = fila.shift(); L.forEach(function (u) { if (!fica[u.id] && u.sistema === t0.sistema && (toca(u, no(t0, 1)) || toca(u, no(t0, 2)) || toca(t0, no(u, 1)) || toca(t0, no(u, 2)))) { fica[u.id] = 1; fila.push(u); } }); }
    function solta(t, n0) { return !!morto[n0] && !vivo[n0] && !L.some(function (u) { return u !== t && fica[u.id] && toca(u, n0); }); }
    function temDerivacao(t) { return corpo[t.id].some(function (k) { return L.some(function (u) { return fica[u.id] && (no(u, 1) === raiz(k) || no(u, 2) === raiz(k)); }); }); }
    function podar(t) {
      if (!fica[t.id] || temDerivacao(t)) return;
      var n1 = no(t, 1), n2 = no(t, 2), s = solta(t, n1) ? n2 : (solta(t, n2) ? n1 : null);
      if (s != null) { delete fica[t.id]; morto[s] = 1; mudou = true; }
    }
    while (mudou) { mudou = false; L.forEach(podar); }
    return fica;
  }
  function paredesHidraulicas(c, pv) {
    var est = c.modelo && c.modelo.estado, ws = paredesDoPav(est, pv), tol = HI().K.tolPiso_m, out = [];
    var sisOk = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1 };
    var amb = arr(c.ambientes), Lq = null, partes = {}, fams = {}, donoP = donoDaPeca(c);
    try { Lq = listasArq(c, pv); } catch (eLq) { Lq = null; }
    var comodos = arr(Lq && Lq.ambientes).filter(function (a) { return arr(a.pts).length >= 3; });   // hid:ok polígono tem 3+ vértices
    ws.forEach(function (w, i) { [1, -1].forEach(function (lado) { partes[i + "|" + lado] = partesDoLado(comodos, amb, w, lado); }); });
    arr(est && est.familias).forEach(function (f) { fams[f.id] = f; });
    /* o cômodo DONO do ponto é o da peça (a frente dela), não o lado do eixo da parede em que a boca caiu */
    function donoDe(l) { return comodos.length ? donoP(l.famInst) : null; }
    function daRede(l) { var f = fams[l.famInst]; return !!f && RE_CAIXA_REDE.test(txt(f.famId)); }
    var tolL = K2.limpeza.tolLadoParede;   /* cada item fica do lado em que está (o ponto embutido a 3-8 cm do eixo é do cômodo daquele lado) */
    /* as contas de UMA parede num lugar só: valem para a rede da folha (filtrada pelo grupo na folha do cômodo) e para a rede INTEIRA, que decide a letra e o trecho mudo */
    function regua(w, iw) {
      var banda = w.esp / 2 + K2.faixaParede, cabe = {}, q = {
        loc: function (p) { var dx = p.x - w.c[0], dz = p.z - w.c[1]; return { s: dx * w.u[0] + dz * w.u[1], d: dx * w.n[0] + dz * w.n[1] }; },
        dentro: function (p) { var l0 = q.loc(p); return Math.abs(l0.d) <= banda && Math.abs(l0.s) <= w.L / 2 + tol && p.y >= pv.cota - K2.cortePiso && p.y <= Math.min(pv.topo, w.y1 + K2.corteTopo); },
        noTrecho: function (lado, jp, s) { var L0 = partes[iw + "|" + lado], pt = L0[jp]; return L0.length === 1 || (s >= pt.a - 1e-6 && s < pt.b + (pt.b >= w.L / 2 - 1e-6 ? tol : 0) - 1e-9) || (jp === 0 && s < pt.a); },
        /* ⚠ O PONTO É DO CÔMODO DA PEÇA (25/12/2026): a boca embutida no eixo da parede valia para os DOIS lados e a elevação repetida que ficava era a do lado de número menor, muitas vezes
           o de fora ("ÁREA EXTERNA"). Com o cômodo do BIM, o ponto vai só para o trecho do cômodo da peça; sem ele, a regra do lado, como antes. */
        trechoDaPeca: function (l) {
          var k = l.alvo + "|" + l.trecho; if (Object.prototype.hasOwnProperty.call(cabe, k)) return cabe[k];
          var dn0 = donoDe(l), s0 = q.loc(l).s, melhor = null, dist = K2.ladoParede.donoM;
          if (dn0 != null) [1, -1].forEach(function (la) { partes[iw + "|" + la].forEach(function (p0, j) { var ds = Math.max(0, p0.a - s0, s0 - p0.b); if (p0.id === dn0 && ds < dist) { dist = ds; melhor = la + "|" + j; } }); });
          return (cabe[k] = melhor);
        },
        doTrecho: function (l, lado, jp) { var l0 = q.loc(l), m = q.trechoDaPeca(l); return m ? m === lado + "|" + jp : l0.d * lado >= -tolL && q.noTrecho(lado, jp, l0.s); }
      };
      return q;
    }
    var reguas = ws.map(regua);
    /* ⚠ LADO DE FORA SEM APARELHO NÃO GANHA ELEVAÇÃO NEM LETRA (25/12/2026, casa de referência: "ÁREA EXTERNA - PAREDE BB" só com a torneira do jardim, uma elevação inteira para um ponto que a
       planta e o isométrico já cotam, e as letras chegando a BB numa casa de dois andares). Vale só onde há cômodo desenhado; quem decide é a rede inteira, para a letra ser a mesma na folha
       de água, na de esgoto e na planta. */
    var pula = {}, aps = arr((c.redeTotal || c.rede).ligacoes).filter(function (l) { return l.tipo === "aparelho" && !daRede(l); });
    if (comodos.length) ws.forEach(function (w, iw) {
      var daqui = null;
      [1, -1].forEach(function (lado) { partes[iw + "|" + lado].forEach(function (pt, jp) {
        if (pt.id != null) return;
        daqui = daqui || aps.filter(reguas[iw].dentro);
        if (!daqui.some(function (l) { return reguas[iw].doTrecho(l, lado, jp) && aparelhoNormaDe(fams[l.famInst]) !== "torneira_jardim"; })) pula[iw + "|" + lado + "|" + jp] = 1;
      }); });
    });
    var letras = letrasDasParedes(ws, partes, pula);
    ws.forEach(function (w, iw) {
      var loc = reguas[iw].loc, dentro = reguas[iw].dentro;
      var trs = arr(c.rede.trechos).filter(function (t) { return sisOk[t.sistema] && dentro(t.p1) && dentro(t.p2); });
      var pts = arr(c.rede.ligacoes).filter(function (l) { return l.tipo !== "peca" && !daRede(l) && dentro(l); });
      var trsT = trs, ptsT = pts, acT = arr(c.rede.acessorios).filter(function (a) { return a.centro && dentro(a.centro); });
      if (!trsT.length || ptsT.filter(function (l) { return l.tipo === "aparelho"; }).length < K2.corteMinPontos) return;
      /* 17/11/2026 (a elevação "Banheiro" saía igual à da Lavanderia): a parede entre dois cômodos tem DOIS lados — uma elevação por lado, cada uma só com o que está
         do lado de quem olha (o tubo embutido na parede vale para os dois). Antes: um corte só, com tubo e ponto dos dois cômodos, e o nome do primeiro. */
      [1, -1].forEach(function (lado) { partes[iw + "|" + lado].forEach(function (pt, jp) {
      if (pula[iw + "|" + lado + "|" + jp]) return;
      var noTrecho = function (s) { return reguas[iw].noTrecho(lado, jp, s); };
      var trs = [], pts = ptsT.filter(function (l) { return reguas[iw].doTrecho(l, lado, jp); });
      if (pts.filter(function (l) { return l.tipo === "aparelho"; }).length < K2.corteMinPontos) return;
      var liga = tubosDosPontos(trsT, acT, pts, ptsT.filter(function (l) { return pts.indexOf(l) < 0; }), loc, w.esp / 2 + K2.ladoParede.embutidoM), temT = {};
      trsT.forEach(function (t) {
        if (!liga[t.id] && loc({ x: (t.p1.x + t.p2.x) / 2, z: (t.p1.z + t.p2.z) / 2 }).d * lado < -tolL) return;
        var q = partes[iw + "|" + lado].length === 1 ? t : cortarNaFaixa(t, function (p) { return loc(p).s; }, pt.a, pt.b); if (q) trs.push(q);
      });
      if (!trs.length) return;
      var vd = [-w.n[0] * lado, -w.n[1] * lado], dir = [-vd[1], vd[0]], inv = dir[0] * w.u[0] + dir[1] * w.u[1] < 0;
      var nome = pt.nome;
      /* 15/11/2026: a ELEVAÇÃO enquadra só a FAIXA da parede que tem ponto/tubo/acessório (com margem), não a parede inteira: a vista saía quase vazia
         (parede de 8 m com um ponto) e a escala caía para 1:50/1:75. A parede da vista é uma cópia com L = a faixa; loc() mede a partir do centro da faixa. */
      trs.forEach(function (t) { temT[t.id] = 1; });
      /* o registro vai com o tubo dele: solto, o do banho vizinho aparecia nas duas faces da parede */
      var acessF = acT.filter(function (a) { return noTrecho(loc(a.centro).s) && ((a.trecho == null && a.novoId == null) || temT[a.trecho] || temT[a.novoId]); }), ss = [];
      pts.forEach(function (l) { ss.push(loc(l).s); }); acessF.forEach(function (a) { ss.push(loc(a.centro).s); }); trs.forEach(function (t) { ss.push(loc(t.p1).s, loc(t.p2).s); });
      var s0 = Math.max(-w.L / 2, Math.min(pt.a, Math.min.apply(null, ss)), Math.min.apply(null, ss) - K2.corteMargemFaixa), s1 = Math.min(w.L / 2, Math.max(pt.b, Math.max.apply(null, ss)), Math.max.apply(null, ss) + K2.corteMargemFaixa);
      if (s1 - s0 < K2.corteFaixaMin) { var cm = (s0 + s1) / 2; s0 = cm - K2.corteFaixaMin / 2; s1 = cm + K2.corteFaixaMin / 2; if (s0 < -w.L / 2) { s1 += -w.L / 2 - s0; s0 = -w.L / 2; } if (s1 > w.L / 2) { s0 -= s1 - w.L / 2; s1 = w.L / 2; } s0 = Math.max(s0, -w.L / 2); }
      var wv = {}; for (var kw in w) if (Object.prototype.hasOwnProperty.call(w, kw)) wv[kw] = w[kw]; wv.L = s1 - s0;
      var sc = (s0 + s1) / 2, locV = function (p) { var q = loc(p); return { s: q.s - sc, d: q.d }; };
      out.push({ w: wv, trs: trs, pts: pts, inv: inv, lado: lado, jp: jp, nome: nome, comodo: pt.id, letra: letras[iw + "|" + lado + "|" + jp], loc: locV, faixa: [s0, s1], parede: w,
                 acess: acessF });
      }); });
    });
    var vistos = {};
    return out.filter(function (q) { var k = assinaturaCorte(q); if (vistos[k]) return false; vistos[k] = 1; return true; });
  }
  /* ⚠ A ELEVAÇÃO NÃO DESENHA PAREDE VAZIA (26/12/2026, o Rogério: "contorno da parede enorme e vazio"): a parede ia até o teto e até 60 cm abaixo do piso com os pontos todos
     a meio metro do chão; o desenho saía pequeno e quase em branco. Agora o quadro termina um pouco acima e abaixo do que há para ler (pontos, registros, trecho deitado e louça),
     com a linha de interrupção no topo quando a parede continua. Coluna que só passa não conta: ela é cortada junto. Critério de desenho RA, não é norma. */
  function faixaDaElevacao(c, ph, segsLouca) {
    var pv = ph.pv, E = K2.elev, yMax = Math.min(ph.w.y1, pv.topo), yMin = pv.cota - K2.cortePiso, hi = pv.cota, lo = pv.cota;
    function v(y) { if (isFinite(y) && y <= yMax + 0.01 && y >= yMin - 0.01) { hi = Math.max(hi, y); lo = Math.min(lo, y); } }
    arr(ph.pts).forEach(function (l) { v(l.y); }); arr(ph.acess).forEach(function (a) { v(a.centro.y); });
    arr(ph.trs).forEach(function (t) { var dy = Math.abs(t.p1.y - t.p2.y), dh = Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.z - t.p2.z, 2)); if (dh >= dy) { v(t.p1.y); v(t.p2.y); } });
    arr(segsLouca).forEach(function (sg) { v(sg[0][1]); v(sg[1][1]); });
    return { topo: Math.min(yMax, Math.max(hi + E.sobraTopoM, pv.cota + E.alturaMinM)), fundo: Math.max(yMin, lo - E.sobraFundoM), teto: yMax };
  }
  /* TODA CONEXÃO DA PAREDE COM O SEU SÍMBOLO (28/12/2026, o Rogério: "aonde tiver joelho, tiver conexões, você tem que colocar o símbolo; você tá colocando só do registro"):
     as conexões e as caixas/ralos/terminais do modelo que estão sobre os trechos desenhados. As pernas saem daqui (têm o DN): o símbolo é o MESMO da legenda (simbCx). */
  function conexoesDaElevacao(c, ph, X, Y, yBot, yTop) {
    var E = K2.elev, trs = arr(ph.trs), out = [], feitos = [];
    function junto(q) {
      return trs.filter(function (t) {
        var dx = t.p2.x - t.p1.x, dy = t.p2.y - t.p1.y, dz = t.p2.z - t.p1.z, L2 = dx * dx + dy * dy + dz * dz, k = L2 ? Math.max(0, Math.min(1, ((q.x - t.p1.x) * dx + (q.y - t.p1.y) * dy + (q.z - t.p1.z) * dz) / L2)) : 0;
        return Math.sqrt(Math.pow(q.x - t.p1.x - dx * k, 2) + Math.pow(q.y - t.p1.y - dy * k, 2) + Math.pow(q.z - t.p1.z - dz * k, 2)) <= E.tolCx;
      });
    }
    function fora(q) { return q.y > yTop + 0.01 || q.y < yBot - 0.01; }   // hid:ok folga de 1 cm na borda do quadro
    /* a chegada da coluna no alto: o tubo horizontal acima do quadro é desenhado NA borda (cortado), e a curva dele tem de aparecer ali também */
    function naBorda(q, tc) { return q.y > yTop + 0.01 && tc.some(function (t) { return Math.abs(t.p1.y - t.p2.y) < E.tolCx && (Math.abs(X(t.p1) - X(t.p2)) > E.pernaMin); }); }   // hid:ok mesma folga da borda
    arr(c.rede.conexoes).forEach(function (cx) {
      var tc = junto(cx); if (!tc.length || (fora(cx) && !naBorda(cx, tc))) return;
      var p = [X(cx), Y(Math.min(cx.y, yTop))], pernas = [], fundo = false;
      tc.forEach(function (t) {
        var dn = +(((c.ix[t.sistema] || {})[t.id] || {}).dn || t.dn) || 0;
        [t.p1, t.p2].forEach(function (e) {
          var q = [X(e), Y(Math.max(yBot, Math.min(e.y, yTop)))], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy);
          if (L <= E.pernaMin) { if (dist3d(e, cx) > E.tolCx) fundo = true; return; }   /* o tubo que entra na parede (ou vem de frente) não tem perna no papel: vai o círculo */
          if (L < K2.simbCx.dist) return;   /* 28/12/2026: perna mais curta que a distância do traço (o toco do tubo que cai para o fundo) punha o traço além da ponta, solto no papel */
          var u = [dx / L, dy / L, dn];
          if (!pernas.some(function (o) { return o[0] * u[0] + o[1] * u[1] > E.mesmaPerna; })) pernas.push(u);
        });
      });
      if (!pernas.length && !fundo) return;
      feitos.push(p);
      var r = K2.simbCx.dist;
      out.push({ tipo: "conexao", cx: txt(cx.tipo), x: p[0], y: p[1], r: r, pernas: pernas, fundo: fundo, camada: "HID-SIMBOLO", box: [p[0] - r, p[1] - r, p[0] + r, p[1] + r], id: cx.id });
    });
    arr(c.rede.pecas).forEach(function (k) {
      if (!/sifonada|ralo|terminal|gordura|inspecao/.test(txt(k.peca)) || fora(k) || !junto(k).length) return;
      var p = [X(k), Y(k.y)], r = E.rPeca;
      out.push({ tipo: "pecaElev", peca: txt(k.peca), x: p[0], y: p[1], r: r, camada: "HID-SIMBOLO", box: [p[0] - r, p[1] - r, p[0] + r, p[1] + r], id: k.id });
    });
    return out;
  }
  /* o símbolo na elevação: as pernas na ordem do DN (a menor primeiro: é para ela que o triângulo da redução aponta) */
  function simbElevacao(D, s, x, y) {
    var pn = s.pernas.slice().sort(function (a, b) { return a[2] - b[2]; }), tipo = s.cx;
    if (s.fundo) D.circ(x, y, K2.elev.rFundo, "HID-SIMBOLO");
    if (!pn.length) return;
    /* ⚠ 28/12/2026 (símbolos soltos sob o piso): a luva desenha um traço de cada lado; na elevação, quando o outro lado vai para o fundo da parede, o traço ficava no vazio, sem tubo nenhum. Só o lado que tem tubo no papel */
    if (/^luva|uniao|luva_correr/.test(tipo) && pn.length === 1) { simbCx(D, "", x, y, pn, "#000"); return; }
    simbCx(D, tipo, x, y, pn, "#000");
    if (/^(te|juncao)_reducao/.test(tipo) && pn.length > 1 && pn[0][2] < pn[pn.length - 1][2]) simbCx(D, "reducao", x + pn[0][0] * K2.simbCx.dist, y + pn[0][1] * K2.simbCx.dist, [pn[0]], "#000");   /* mudou o DN: a redução aparece na perna menor */
  }
  function desenhoCorte(c, ph, s) {
    var H = HI(), KI = H.K, w = ph.w, pv = ph.pv, L = [], S = [], T = [], seg = [], pend = [], cot = [], segsLouca = [];
    /* R02: a vista cotada do ambiente (caderno) mostra também a LOUÇA em meio-tom, vista do lado de quem olha (ph.louca) */
    if (ph.louca) {
      try {
        var vw = [w.n[0] * ph.lado, 0, w.n[1] * ph.lado];
        segsLouca = linhasLoucas(c.modelo.estado, c.modelo.avaliarFam, vw, function (fi) { var q = ph.loc(fi); return APARELHO_RE.test(txt(fi.famId)) && q.d * ph.lado >= -w.esp / 2 - 0.05 && q.d * ph.lado <= 1.2 && Math.abs(q.s) <= w.L / 2 + (ph.recorteChamada ? 0 : 0.3) && fi.y >= pv.cota - 0.7 && fi.y < pv.topo; });
      } catch (eL) { c.avisos.push("Vista " + ph.nome + ": louças em meio-tom falharam (" + (eL && eL.message) + ")."); }
    }
    var faixa = faixaDaElevacao(c, ph, segsLouca), yTop = faixa.topo, yBot = faixa.fundo;
    /* ⚠ 26/12/2026: o registro do barrilete (no forro, acima do quadro) saía solto em cima da parede, sem tubo nenhum: acima do quadro não se desenha (ele está no esquema vertical e no isométrico geral) */
    var acVis = arr(ph.acess).filter(function (a) { return a.centro.y <= yTop + 0.01; }), ptsVis = arr(ph.pts).filter(function (l) { return l.y <= yTop + 0.01; });
    function X(p) { var q = ph.loc(p), u = q.s + w.L / 2; return (ph.inv ? w.L - u : u) * s; }
    function Y(y) { return (yTop - y) * s; }
    /* a parede (contexto), o piso acabado e o enchimento abaixo dele */
    if (yTop < faixa.teto - 1e-6) {   /* a parede continua: linha de interrupção no meio do topo */
      var xm = w.L * s / 2, qz = K2.elev.quebra, yq = Y(yTop);
      [[0, yq, xm - qz, yq], [xm - qz, yq, xm - qz / 3, yq - qz], [xm - qz / 3, yq - qz, xm + qz / 3, yq + qz], [xm + qz / 3, yq + qz, xm + qz, yq], [xm + qz, yq, w.L * s, yq]].forEach(function (q) {
        L.push({ x1: q[0], y1: q[1], x2: q[2], y2: q[3], camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
      });
    } else L.push({ x1: 0, y1: Y(yTop), x2: w.L * s, y2: Y(yTop), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
    L.push({ x1: 0, y1: Y(yTop), x2: 0, y2: Y(pv.cota), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
    L.push({ x1: w.L * s, y1: Y(yTop), x2: w.L * s, y2: Y(pv.cota), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
    L.push({ x1: -KI.margem, y1: Y(pv.cota), x2: w.L * s + KI.margem, y2: Y(pv.cota), camada: "HID-TITULO", tipo: "piso", trecho: "piso" });
    segsLouca.forEach(function (sg) {
      var a0 = [X({ x: sg[0][0], z: sg[0][2] }), Y(sg[0][1])], b0 = [X({ x: sg[1][0], z: sg[1][2] }), Y(sg[1][1])];
      if (Math.min(a0[0], b0[0]) < -1 || Math.max(a0[0], b0[0]) > w.L * s + 1 || Math.min(a0[1], b0[1]) < -1) return;
      L.push({ x1: a0[0], y1: a0[1], x2: b0[0], y2: b0[1], camada: "HID-LOUCA", tipo: "louca", trecho: "louca" });
    });
    /* a cota vertical (alturas dos pontos) corre numa linha à esquerda da parede: os rótulos se afastam dela */
    var cotaYs = [], cotaYsE = [], cotaYsD = [];
    if (ph.cotaV) {
      /* os pontos da metade esquerda da parede cotam numa cadeia à esquerda; os da direita, numa cadeia à direita */
      var hsE = {}, hsD = {}, meio = w.L * s / 2;
      var alt0 = function (h0, xx, y0) { (xx < meio ? hsE : hsD)[Math.round((y0 - pv.cota) * 100)] = y0; void h0; };
      ptsVis.forEach(function (l) { if (l.tipo === "aparelho") alt0(0, X(l), l.y); }); acVis.forEach(function (a0) { alt0(0, X(a0.centro), a0.centro.y); });
      var lista = function (hs, dst) { Object.keys(hs).map(Number).sort(function (p0, q0) { return p0 - q0; }).forEach(function (k0) { dst.push(Y(hs[k0])); cotaYs.push(Y(hs[k0])); }); };
      lista(hsE, cotaYsE); lista(hsD, cotaYsD);
      if (cotaYsE.length) seg.push([-ph.cotaV, Math.min.apply(null, cotaYsE), -ph.cotaV, Y(pv.cota)]);
      if (cotaYsD.length) seg.push([w.L * s + ph.cotaV, Math.min.apply(null, cotaYsD), w.L * s + ph.cotaV, Y(pv.cota)]);
    }
    ph.trs.forEach(function (t) {
      /* a coluna que passa do quadro é cortada na borda dele (a parede foi cortada ali) */
      var yq = function (y) { return Y(Math.max(yBot, Math.min(y, yTop))); }, a = [X(t.p1), yq(t.p1.y)], b = [X(t.p2), yq(t.p2.y)], sg = SIGLA_CAM(t.sistema), inf = (c.ix[t.sistema] || {})[t.id];
      if (Math.abs(a[0] - b[0]) < 0.05 && Math.abs(a[1] - b[1]) < 0.05 && (Math.max(t.p1.y, t.p2.y) > yTop || Math.min(t.p1.y, t.p2.y) < yBot)) return;
      L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-" + sg + "-TUBO", tipo: "tubo", trecho: t.id, fino: true }); seg.push([a[0], a[1], b[0], b[1]]);
      var Ls = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
      if (Ls < KI.margem) return;
      var dn = inf && inf.dn != null ? inf.dn : t.dn, PDr = PAD();
      void PDr; void dn;
      pend.push({ s: dnRotulo(t, inf, true), h: K2.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: t.id,
                  anchors: KI.ancoras.map(function (f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }), prio: 3, comprimento: Ls });
    });
    var visto = {};
    ptsVis.forEach(function (l) {
      if (visto[l.alvo]) return; visto[l.alvo] = 1;
      var p = [X(l), Y(l.y)], alt = l.y - pv.cota, nm = l.tipo === "aparelho" ? c.nomeAp(l.famInst) : null;
      S.push({ tipo: l.tipo === "aparelho" ? "ponto" : "joelho", x: p[0], y: p[1], r: KI.rPonto, camada: "HID-SIMBOLO", box: [p[0] - KI.rPonto, p[1] - KI.rPonto, p[0] + KI.rPonto, p[1] + KI.rPonto], id: l.alvo });
      var trL = l.tipo === "aparelho" ? ph.trs.filter(function (q1) { return q1.id === l.trecho; })[0] : null, dnL = trL ? dnRotulo(trL, (c.ix[trL.sistema] || {})[trL.id], false) : "";   /* a sigla, o DN e a altura do ponto */
      if (l.tipo === "aparelho") { pend.push({ s: (nm ? nm + "  " : "") + (dnL ? dnL + "  " : "") + (alt >= 0 ? "+" : "") + br(alt, 2), h: K2.hRotPlanta, tipo: "aparelho", camada: "HID-TEXTO", trecho: l.trecho, anchors: [p], prio: 0 }); cot.push(p[0]); }
    });
    acVis.forEach(function (a) {
      var p = [X(a.centro), Y(a.centro.y)], r = KI.regC / 2;
      /* 14/11/2026 — o Rogério (folha 08): "os símbolos de cada peça ficaram errados; coloca os corretos, igual a prancha 6": o registro
         sai com o símbolo da LEGENDA (gaveta/pressão), deitado no tubo, desenhado em desenhar() */
      S.push({ tipo: "registro", ac: a.acessorio, x: p[0], y: p[1], r: r, camada: "HID-SIMBOLO", box: [p[0] - r, p[1] - r * 2.6, p[0] + r, p[1] + r], id: a.id });
      var alt = a.centro.y - pv.cota;
      pend.push({ s: txt(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[a.acessorio] || "RG") + "  " + (alt >= 0 ? "+" : "") + br(alt, 2), h: K2.hRotPlanta, tipo: "registro", camada: "HID-TEXTO", trecho: a.id, anchors: [p], prio: 1 });
    });
    conexoesDaElevacao(c, ph, X, Y, yBot, yTop).forEach(function (q) { S.push(q); });
    seg.push([-KI.margem, Y(pv.cota), w.L * s + KI.margem, Y(pv.cota)]);   /* a linha do piso é obstáculo do rótulo: a altura da bacia (+0,20) saía riscada por ela */
    var avisos = [];
    /* ⚠ 25/12/2026 (HID-09): o rótulo que não cabia junto do ponto saía para FORA da cadeia de alturas e a chamada dele riscava a cota. A cadeia é a borda da vista; o número da cadeia da direita fica do lado de dentro dela. */
    H.afastar(pend, S, L, T, seg, avisos, { x0: cotaYsE.length ? -ph.cotaV : -1e9, x1: cotaYsD.length ? w.L * s + ph.cotaV - K2.hRotPlanta * 0.75 : 1e9, y0: -1e9, y1: 1e9 });
    /* a cota dos pontos ao longo da parede (cm), embaixo do piso: entra depois, fora do desenho */
    cot.sort(function (a, b) { return a - b; });
    /* só os pontos DENTRO do trecho da parede (0 a L): o ponto que passa da ponta (o tubo que vira a esquina, 4 cm além) dava uma cota NEGATIVA ("-4") em cima dos tiques
       (casa de referência, lavanderia, 04/12/2026) */
    var cotD = cot.filter(function (x) { return x > 0.05 && x < w.L * s - 0.05; });
    var xsC = [0].concat(cotD.filter(function (x, i) { return i === 0 || x - cotD[i - 1] > KI.margem / 2; })).concat([w.L * s]);
    return { linhas: L, simbolos: S, textos: T, avisos: avisos, cotaXs: xsC, cotaYs: cotaYs, cotaYsE: cotaYsE, cotaYsD: cotaYsD, yPiso: Y(pv.cota), yFundo: Y(yBot), yTopo: Y(yTop), w: w.L * s, trechos: ph.trs.map(function (t) { return t.id; }) };
  }
  /* AS CAIXAS D'ÁGUA COLOCADAS NO PROJETO (F8, 28/10/2026): volume, diâmetro e altura vêm da família colocada (valores avaliados do tipo),
     nunca do catálogo genérico. Ordem: do menor x/z ao maior, para o nome CX-1, CX-2 não mudar entre folhas. */
  var RE_RESERV = /^(hid|ra)-caixa-dagua$|^hid-reservatorio/;
  /* o id do tipo ("t-fortlev-0-201-000-6-1713") não é nome para o cliente: só um nome com espaço vai ao desenho */
  function nomeTipoLegivel(f) { var n = txt(f.tipoNome); return /\s/.test(n) ? n : ""; }
  function caixasReais(modelo) {
    var est = modelo && modelo.estado, aval = modelo && modelo.avaliarFam, out = [];
    arr(est && est.familias).forEach(function (f) {
      if (!RE_RESERV.test(txt(f.famId))) return;
      var v = null; try { v = typeof aval === "function" ? aval(f.famId, f.tipoId, f.inst || {}) : null; } catch (e) { v = null; }
      var va = (v && v.valores) || {}, num = function (x) { return typeof x === "number" && isFinite(x) && x > 0 ? x : null; };
      out.push({ id: txt(f.id), x: f.x, y: f.y, z: f.z, tipo: nomeTipoLegivel(f), nomeInst: txt((f.inst && (f.inst.Nome || f.inst.nome)) || ""),
                 volume: num(va.Volume_L) || num(va.Capacidade_L), diametro: num(va.Diametro_corpo) || num(va.Diametro), altura: num(va.Altura), valores: va });
    });
    out.sort(function (a, b) { return (a.x - b.x) || (a.z - b.z); });
    out.forEach(function (q, i) { q.nome = q.nomeInst || ("CX-" + (i + 1)); });
    return out;
  }
  function SIGLA_CAM(sis) { return CAMADA_SIS[sis] || "AF"; }
  /* ------------------------------------------------------------ DETALHES TÍPICOS (6 painéis; esquemáticos, sem escala) */
  /* cada painel: a geometria à esquerda e as CHAMADAS em lista à direita (uma linha por item, nunca uma sobre a outra);
     embaixo, a tabela do catálogo com as LETRAS da ficha */
  function chamadas(D, itens, xT, yMin, yMax, h, xMax) {
    var passo = h * K2.notaLinha + K2.notaEntre, ord = itens.slice().sort(function (a, b) { return a.p[1] - b.p[1]; }), y = yMin;
    ord.forEach(function (it) {
      var ty = Math.max(y, Math.min(it.p[1] + h * 0.35, yMax));
      D.linha(it.p[0], it.p[1], xT - 1, ty - h * 0.35, "HID-COTA");
      D.ponto(it.p[0], it.p[1], HI().K.rTe * 0.7, "#000");
      /* 21/11/2026: com a margem direita do painel (xMax) a chamada QUEBRA em vez de invadir a vista ao lado (os detalhes agora dividem a folha com o quadro) */
      var lsC = xMax && xMax - xT > 10 ? AP().quebrar(it.t, h, xMax - xT) : [it.t];
      lsC.forEach(function (lc, kc) { D.texto(xT, ty + kc * h * K2.notaLinha, lc, h, { cor: it.cor }); });
      y = ty + passo + (lsC.length - 1) * h * K2.notaLinha;
    });
    return y;
  }
  /* ⚠ CAIXA DE INSPEÇÃO DE ALVENARIA NO DETALHE (17/12/2026 — HID-R00 (13)): o modelo tinha as CI de ALVENARIA 0,60 × 0,60 m (tipoCaixa "alvenaria", o
     quadro dizia isso) e o detalhe típico listava o catálogo da caixa PVC DN 300 — produto que a obra não leva. Com CI de alvenaria no modelo e
     nenhuma de PVC, a tabela do detalhe é a das caixas DO MODELO (nome, dimensão interna, tampa, profundidade); o catálogo PVC só sai se houver CI PVC. */
  function ciAlvenaria(c) {
    var ps = arr(c.modelo && c.modelo.estado && c.modelo.estado.instalacoes && c.modelo.estado.instalacoes.pecas).filter(function (q) { return q && q.peca === "caixa_inspecao" && q.tipoCaixa !== "tigre"; });
    if (!ps.length || ps.some(function (q) { return q.tipoCaixa === "pvc300"; })) return [];
    return ps;
  }
  function tabelaCiAlvenaria(D, c, x, y, w, yMax, ps) {
    var h0 = D.E.T.minimo, KI = HI().K, yy = y + h0;
    D.texto(x, yy, "CAIXAS DO PROJETO (alvenaria de tijolo maciço, executadas na obra - sem produto de catálogo)", h0, {}); yy += h0 * (1 + KI.caixaAlt * K2.notaLinha);
    ps.slice().sort(function (a, b) { return txt(a.nome).localeCompare(txt(b.nome)); }).forEach(function (q) {
      var lado = num(q.dn, 600) / 1000, pr = num(q.prof, null);
      var ln = txt(q.nome || q.id) + " - " + br(lado, 2) + " x " + br(lado, 2) + " m (interno), tampa de " + (q.tampa === "ferro" ? "ferro fundido" : "concreto") + (pr != null ? ", profundidade " + br(pr, 2) + " m" : "");
      c.AP.quebrar(ln, h0, w).forEach(function (l2) { if (yy + h0 <= yMax) D.texto(x, yy + h0, l2, h0, {}); yy += h0 * K2.notaLinha; });
    });
  }
  function tabelaCatalogo(D, c, x, y, w, tipos, yMax) {
    var cat = CAT(), h0 = D.E.T.minimo, KI = HI().K;
    var itens = itensCatalogo(tipos, c);
    if (!itens.length) { D.texto(x, y + h0, cat ? "Sem produto de catálogo desta família: dimensão a definir pelo RT." : "Catálogo não carregado: dimensão a definir pelo RT.", h0, { cor: K2.vermelho }); return; }
    D.texto(x, y + h0, "CATÁLOGO (mm; LETRAS da ficha do fabricante - a conferir)", h0, { peso: 0.16 });
    var yy = y + h0 * (1 + KI.caixaAlt * K2.notaLinha);
    itens.forEach(function (it) {
      var dm = it.dim || {}, ds = Object.keys(dm).map(function (k) { return k + "=" + dm[k]; }).join(" "), f = it.fonte || {};
      /* ⚠ 17/12/2026 (prancha de referência: tabela código / descrição / EAN da caixa de gordura): o EAN sai quando a FICHA do fabricante o traz (dados.ean do catálogo) — nunca inventado */
      var ean = arr(it.dados && it.dados.ean).concat(it.ean ? [it.ean] : []).map(txt).filter(Boolean)[0];
      c.AP.quebrar(txt(it.codigo) + " - " + txt(it.descricao) + (ean ? " | EAN " + ean : "") + (ds ? " | " + ds : "") + " | " + txt(it.fabricante) + ", p. " + txt(f.pagina), h0, w).forEach(function (ln) {
        if (yy + h0 <= yMax) D.texto(x, yy + h0, ln, h0, {});
        yy += h0 * K2.notaLinha;
      });
      yy += K2.notaEntre;
    });
  }
  function alturaKit(sig) { var kd = KIT(), v = null; if (kd && kd.alturas) arr(kd.alturas.dados).forEach(function (r) { if (r[0] === sig) v = r[3] / 100; }); return v; }   // hid:ok cm → m
  /* geometria dos painéis em frações da caixa (desenho esquemático — hid:fisica: proporções de desenho, não norma) */
  function pnKitBacia(D, g) {
    var kd = KIT(), it = [], vd = alturaKit("VD"), rg = alturaKit("RG"), bs = alturaKit("BS"), topo = Math.max(vd || 0, rg || 0) + 0.4;
    var s = Math.min(g.w / 1.4, g.h / (topo + 0.5)), xP = g.x + g.w * 0.15, yP = g.y + topo * s;
    function Y(v) { return yP - v * s; }
    D.ret(xP, Y(topo), g.w * 0.75, topo * s, "HID-CONTEXTO");                         /* a parede */
    D.linha(g.x, yP, g.x + g.w, yP, "HID-TITULO");                                       /* piso acabado */
    D.linha(g.x, yP + 0.3 * s, g.x + g.w, yP + 0.3 * s, "HID-EIXO");                     /* laje (enchimento) */
    var xb = xP + g.w * 0.35, xv = xb;
    D.poli([[xb - 0.18 * s, yP], [xb - 0.2 * s, Y(0.4)], [xb + 0.25 * s, Y(0.4)], [xb + 0.22 * s, yP]], "HID-SIMBOLO", true);   /* bacia (perfil) */
    if (!kd || vd == null || rg == null) { D.texto(g.x, g.y + D.E.T.nota, "Alturas do kit não carregadas (js/hidkitdados.js): não verificado.", D.E.T.minimo, { cor: K2.vermelho }); return it; }
    D.linha(xv, Y(topo), xv, Y(rg), "HID-AF-TUBO"); D.linha(xv, Y(rg), xv, Y(vd), "HID-AF-TUBO");
    var r = HI().K.regC / 2; D.linha(xv - r, Y(rg) - r, xv + r, Y(rg) + r, "HID-SIMBOLO"); D.linha(xv - r, Y(rg) + r, xv + r, Y(rg) - r, "HID-SIMBOLO");
    D.ret(xv - 1.6, Y(vd) - 1.2, 3.2, 2.4, "HID-SIMBOLO");                                /* válvula */
    D.linha(xv, Y(vd), xv, Y(bs != null ? bs : 0.35), "HID-AF-TUBO");                    /* tubo de descarga */
    D.linha(xb, yP, xb, yP + 0.22 * s, "HID-ES-TUBO"); D.linha(xb, yP + 0.22 * s, g.x + g.w, yP + 0.22 * s + 0.01 * s, "HID-ES-TUBO");
    it.push({ p: [xv, Y(rg)], t: "RG  +" + br(rg, 2) + " (registro de gaveta)" });
    it.push({ p: [xv, Y(vd)], t: "VD  +" + br(vd, 2) + " (válvula de descarga)" });
    if (bs != null) it.push({ p: [xv, Y(bs)], t: "BS  +" + br(bs, 2) + " (ligação da bacia)" });
    it.push({ p: [xv, Y(topo) + s * 0.1], t: "RAMAL EXCLUSIVO DA VÁLVULA" });
    it.push({ p: [g.x + g.w * 0.9, yP + 0.22 * s], t: "ESGOTO DA BACIA (DN na planta)" });
    var f = kd.alturas.fonte || {};
    it.fonte = "Alturas: " + txt(f.doc).split(",")[0] + ", p. " + txt(f.pagina) + " (" + txt(f.tipo) + ") - conferir com o metal escolhido.";
    return it;
  }
  /* R04: DETALHE DA CALHA EMBUTIDA atrás da platibanda (corte esquemático, sem escala): telhado, calha de chapa metálica, manta de impermeabilização que sobe
     pela platibanda até o contrarrufo, ladrão (extravasor) na platibanda, bocal/funil de saída, caimento e emenda. Os números vêm do memorial (por telhado). */
  function pnCalhaEmbutida(D, g, r) {
    var cals = arr(r && r.sistemas && r.sistemas.pluvial && r.sistemas.pluvial.calhas).filter(function (x) { return x && x.bocal; }), it = [];
    var c0 = cals.slice().sort(function (a, b) { return (b.vazao_l_min || 0) - (a.vazao_l_min || 0); })[0] || {};
    var ld = c0.ladrao || {}, bo = c0.bocal || {}, hU = c0.alturaUtil_mm || 120, bC = 300;
    var dnMax = cals.reduce(function (m, x) { return Math.max(m, x.bocal && x.bocal.dn || 0); }, 0), wMax = cals.reduce(function (m, x) { return Math.max(m, x.ladrao && x.ladrao.largura_mm || 0); }, 0);
    var y0 = g.y + g.h * 0.80, x0 = g.x + g.w * 0.06, xi = g.x + g.w * 0.62, tw = g.w * 0.16, hp = g.h * 0.66, hc = g.h * 0.24, k = hc / hU;
    D.ret(xi, y0 - hp, tw, hp + g.h * 0.06, "HID-CONTEXTO");                                        /* platibanda (alvenaria) */
    D.linha(x0, y0 - hc - g.h * 0.1, x0 + g.w * 0.16, y0 - hc, "HID-CONTEXTO");                       /* telhado (caimento para a calha) */
    D.poli([[x0 + g.w * 0.16, y0 - hc], [x0 + g.w * 0.16, y0], [xi, y0], [xi, y0 - hc]], "HID-SIMBOLO", false);   /* calha: fundo e abas */
    D.linha(x0 + g.w * 0.16 - 1.2, y0 - hc - 1.2, x0 + g.w * 0.16 - 1.2, y0 + 1.2, "HID-EIXO");
    D.linha(x0 + g.w * 0.16 - 1.2, y0 + 1.2, xi - 1.2, y0 + 1.2, "HID-EIXO");
    D.linha(xi - 1.2, y0 + 1.2, xi - 1.2, y0 - hp * 0.82, "HID-EIXO");                                  /* manta subindo pela platibanda */
    D.ret(xi - 1.6, y0 - hp, tw + 3.2, 1.8, "HID-SIMBOLO");                                            /* contrarrufo / capa */
    var ys = y0 - (ld.soleira_mm || 90) * k, hs = (ld.altura_mm || 40) * k;
    D.ret(xi, ys - hs, tw, hs, "HID-ES-TUBO");                                                         /* ladrão (vão na platibanda) */
    D.linha(x0 + g.w * 0.16, y0 - 2 / 3 * hU * k, xi, y0 - 2 / 3 * hU * k, "HID-EIXO");              /* lâmina de projeto (2/3 da altura útil) */
    var xb = x0 + g.w * 0.16 + (xi - x0 - g.w * 0.16) * 0.45;
    D.poli([[xb - 3.5, y0], [xb + 3.5, y0], [xb + 1.8, y0 + g.h * 0.08], [xb - 1.8, y0 + g.h * 0.08]], "HID-SIMBOLO", true);   /* bocal (funil) */
    D.linha(xb, y0 + g.h * 0.08, xb, y0 + g.h * 0.16, "HID-AP-TUBO");                                  /* início do condutor */
    D.linha(x0 + g.w * 0.16 + (xb - x0 - g.w * 0.16) * 0.25, y0 + 3, x0 + g.w * 0.16 + (xb - x0 - g.w * 0.16) * 0.25 + 4, y0 + 3, "HID-COTA");   /* emenda (traço) */
    it.push({ p: [xi + tw * 0.5, y0 - hp], t: "CONTRARRUFO / CAPA DA PLATIBANDA" });
    it.push({ p: [xi - 1.2, y0 - hp * 0.5], t: "MANTA DE IMPERMEABILIZAÇÃO (sobe até o contrarrufo)" });
    it.push({ p: [xi + tw * 0.5, ys - hs / 2], t: "LADRÃO " + (wMax || "—") + " x " + (ld.altura_mm || "—") + " mm, soleira " + (ld.soleira_mm || "—") + " mm" });
    it.push({ p: [x0 + g.w * 0.3, y0 - 2 / 3 * hU * k], t: "LÂMINA DE PROJETO ≤ 2/3 DA ALTURA ÚTIL" });
    it.push({ p: [x0 + g.w * 0.2, y0], t: "CALHA 300 x " + hU + " mm, i = 0,5 % (chapa metálica)" });
    it.push({ p: [xb, y0 + g.h * 0.06], t: "BOCAL / FUNIL DN " + (dnMax || "—") + " (Francis / orifício)" });
    it.push({ p: [x0 + g.w * 0.16 + 2, y0 + 3], t: "EMENDA: SOBREPOSIÇÃO 20 mm + SELANTE" });
    it.fonte = "Corte esquemático, sem escala. Calha de chapa metálica (n = 0,011) embutida atrás da platibanda; bocal pela fórmula de Francis e pelo orifício (o maior DN); ladrão como orifício com o bocal obstruído, abaixo do topo da impermeabilização. Valores por telhado no memorial de cálculo (verificações da calha).";
    return it;
  }
  /* ⚠ DETALHES TÍPICOS COM QUALIDADE (14/11/2026 — o Rogério: "ficou muito fraquinho, feio; preciso que seja mais completo; pode até modelar").
     Cada painel leva a PEÇA MODELADA (a imagem da família, img/hid-pecas — a mesma geometria do 3D) e um CORTE técnico de verdade: parede com
     espessura e hachura, terreno/contrapiso hachurados, a água do fecho hídrico pintada, os tubos em linha dupla com a cor do sistema, a grelha
     com as fendas, a tampa de concreto, a meia-cana do fundo. Sem escala (esquemático): a dimensão vale a do fabricante (tabela do catálogo). */
  var KD = { agua: "#d7ebf8", aguaLinha: "#5b9bd5", parede: "#d9d9d9", concreto: "#eeeeee", tijolo: "#e8d5c4", passo: 1.0, terraPasso: 2.2 };   // hid:ok cores e passo de hachura do desenho (não norma)
  function hachRet(D, x, y, w, h, fill) { var P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; poliCheio(D, P, fill || KD.parede, "#555", 0.18); hachura(D, P, KD.passo); }
  function terra(D, x0, x1, y) { D.linha(x0, y, x1, y, "HID-TITULO"); for (var x = x0 + 1; x < x1; x += KD.terraPasso) D.linha(x, y, x - 1.2, y + 1.2, "HID-COTA"); }
  function tuboSec(D, x0, x1, yc, r, cor) {   /* tubo horizontal em corte longitudinal: as duas geratrizes e o eixo */
    var a = Math.min(x0, x1), b = Math.max(x0, x1);
    poliCheio(D, [[a, yc - r], [b, yc - r], [b, yc + r], [a, yc + r]], cor, "#333", 0.2);
    D.add('<line x1="' + n(a) + '" y1="' + n(yc) + '" x2="' + n(b) + '" y2="' + n(yc) + '" stroke="#333" stroke-width="0.1" stroke-dasharray="1.6 0.5 0.3 0.5" data-cam="HID-EIXO"/>');
  }
  function corSisDet(D, cam) { var c0 = D.E.camadas[cam]; return c0 && c0.cor ? c0.cor : "#888"; }
  function pnCaixaSif(D, g) {
    var w = g.w * 0.56, h = g.h * 0.62, x = g.x + g.w * 0.22, y = g.y + g.h * 0.2, t = Math.max(0.8, w * 0.05), it = [], cES = corSisDet(D, "HID-ES-TUBO");
    /* contrapiso e piso acabado em volta, terreno embaixo */
    hachRet(D, g.x, y - 2.2, x - g.x, 2.2, KD.concreto); hachRet(D, x + w, y - 2.2, g.x + g.w - x - w, 2.2, KD.concreto);
    terra(D, g.x, g.x + g.w, y + h + 2.5);
    /* corpo em corte: paredes e fundo com espessura */
    hachRet(D, x, y, t, h); hachRet(D, x + w - t, y, t, h); hachRet(D, x, y + h - t, w, t);
    var yA = y + h * 0.58; poliCheio(D, [[x + t, yA], [x + w - t, yA], [x + w - t, y + h - t], [x + t, y + h - t]], KD.agua, null, 0);
    D.add('<line x1="' + n(x + t) + '" y1="' + n(yA) + '" x2="' + n(x + w - t) + '" y2="' + n(yA) + '" stroke="' + KD.aguaLinha + '" stroke-width="0.25" data-cam="HID-EIXO"/>');
    D.linha(x + w * 0.42, yA - 1.5, x + w * 0.42 + 2, yA - 1.5, "HID-COTA"); D.linha(x + w * 0.42 + 0.5, yA - 0.9, x + w * 0.42 + 1.5, yA - 0.9, "HID-COTA");   /* símbolo de nível d'água */
    /* septo (sifão): desce do topo até abaixo do nível d'água, deixando a passagem embaixo */
    hachRet(D, x + w * 0.58, y + h * 0.18, t * 0.8, h * 0.62);
    /* grelha com as fendas e o porta-grelha */
    poliCheio(D, [[x - 1.2, y - 1.4], [x + w + 1.2, y - 1.4], [x + w + 1.2, y], [x - 1.2, y]], "#bdbdbd", "#333", 0.2);
    for (var k = 1; k < 9; k++) D.linha(x + w * k / 9, y - 1.4, x + w * k / 9, y, "HID-SIMBOLO");
    /* entradas (DN 40) e saída (DN da peça) */
    var rE = h * 0.035, rS = h * 0.045;
    tuboSec(D, g.x, x + t, y + h * 0.3, rE, cES); tuboSec(D, x + w - t, g.x + g.w, y + h * 0.72, rS, cES);
    it.push({ p: [x + w * 0.3, y - 0.7], t: "GRELHA E PORTA-GRELHA (no nível do piso acabado)" });
    it.push({ p: [g.x + 2, y + h * 0.3], t: "ENTRADAS DN 40 (lavatório, ralo do box) - acima do fecho" });
    it.push({ p: [x + w * 0.58 + t * 0.4, y + h * 0.3], t: "SEPTO DO SIFÃO" });
    it.push({ p: [x + w * 0.3, yA], t: "FECHO HÍDRICO >= 50 mm (NBR 8160)" });
    it.push({ p: [x + w + 3, y + h * 0.72], t: "SAÍDA (DN da planta), i >= mínima do DN" });
    it.push({ p: [x + 1, y - 1.1], t: "CONTRAPISO / PISO ACABADO" });
    return it;
  }
  function pnCaixa(D, g, partes, esgoto, alvenaria) {
    var w = g.w * 0.6, h = g.h * 0.6, x = g.x + g.w * 0.2, y = g.y + g.h * 0.16, t = alvenaria ? Math.max(1.4, w * 0.11) : Math.max(0.8, w * 0.05), it = [];
    var cam = esgoto ? "HID-ES-TUBO" : "HID-AF-TUBO", cor = corSisDet(D, cam);
    terra(D, g.x, x, y); terra(D, x + w, g.x + g.w, y);
    /* paredes (alvenaria de tijolo maciço com reboco, ou corpo de PVC), laje de fundo e tampa de concreto */
    hachRet(D, x, y, t, h, alvenaria ? KD.tijolo : KD.parede); hachRet(D, x + w - t, y, t, h, alvenaria ? KD.tijolo : KD.parede);
    hachRet(D, x - (alvenaria ? 1.2 : 0), y + h, w + (alvenaria ? 2.4 : 0), alvenaria ? 2.4 : t, KD.concreto);
    hachRet(D, x - 0.8, y - 2, w + 1.6, 2, KD.concreto);
    /* fundo com a meia-cana (calha) e a água */
    var yF = y + h, cx = x + w / 2, rc = (w - 2 * t) * 0.18, arc = [];
    var yA = y + h * 0.74; poliCheio(D, [[x + t, yA], [x + w - t, yA], [x + w - t, yF], [x + t, yF]], esgoto ? "#e6efe2" : KD.agua, null, 0);
    for (var q = 0; q <= 12; q++) { var a = Math.PI * q / 12; arc.push([cx - rc * Math.cos(a), yF - rc * 0.1 - Math.sin(a) * rc * 0.5]); }
    D.poli(arc, "HID-SIMBOLO", false);
    var rT = h * 0.04; tuboSec(D, g.x, x + t, y + h * 0.7, rT, cor); tuboSec(D, x + w - t, g.x + g.w, y + h * 0.78, rT, cor);
    var pts = [[cx, y - 1], [g.x + 3, y + h * 0.7], [x + w + 3, y + h * 0.78], [cx, yF - rc * 0.5], [cx, yF + 1.2], [x + t * 0.5, y + h * 0.4]];
    partes.forEach(function (tx, i) { if (pts[i]) it.push({ p: pts[i], t: tx }); });
    if (alvenaria) it.push({ p: [x + t * 0.5, y + h * 0.25], t: "ALVENARIA DE TIJOLO MACIÇO, REBOCO INTERNO IMPERMEÁVEL" });
    return it;
  }
  /* RESERVATÓRIO: o perfil na proporção da caixa colocada (Ø × H da família), com as chamadas funcionais e os valores reais */
  function pnReservatorioReal(D, g, q) {
    var it = [], w = g.w * 0.55, h = g.h * 0.62, tem = q.diametro != null && q.altura != null;
    if (tem) { var k = Math.min(g.w * 0.6 / q.diametro, g.h * 0.7 / q.altura); w = q.diametro * k; h = q.altura * k; }
    var x = g.x + g.w * 0.2, y = g.y + g.h * 0.12;
    poliCheio(D, [[x + 0.8, y + h * 0.25], [x + w - 0.8, y + h * 0.25], [x + w - 0.8, y + h - 0.8], [x + 0.8, y + h - 0.8]], KD.agua, null, 0);   /* a água até o nível de operação */
    hachRet(D, x, y + 1.6, 0.8, h - 1.6); hachRet(D, x + w - 0.8, y + 1.6, 0.8, h - 1.6); hachRet(D, x, y + h - 0.8, w, 0.8);
    poliCheio(D, [[x - 1, y], [x + w + 1, y], [x + w + 1, y + 1.6], [x - 1, y + 1.6]], "#9e9e9e", "#333", 0.2);   /* tampa */
    hachRet(D, x - 2, y + h, w + 4, 2.2, KD.concreto);   /* base de apoio nivelada */
    D.add('<line x1="' + n(x + 0.8) + '" y1="' + n(y + h * 0.25) + '" x2="' + n(x + w - 0.8) + '" y2="' + n(y + h * 0.25) + '" stroke="' + KD.aguaLinha + '" stroke-width="0.25" data-cam="HID-EIXO"/>');
    D.linha(x - g.w * 0.16, y + h * 0.12, x, y + h * 0.12, "HID-AF-TUBO");
    D.linha(x + w, y + h * 0.18, x + w + g.w * 0.16, y + h * 0.18, "HID-AF-TUBO");
    D.linha(x + w, y + h * 0.9, x + w + g.w * 0.16, y + h * 0.9, "HID-AF-TUBO");
    D.linha(x + w * 0.5, y + h, x + w * 0.5, y + h + g.h * 0.08, "HID-AF-TUBO");
    it.push({ p: [x + w * 0.4, y], t: "TAMPA" });
    it.push({ p: [x - g.w * 0.12, y + h * 0.12], t: "ENTRADA COM BOIA" });
    it.push({ p: [x + w * 0.5, y + h * 0.25], t: "NÍVEL DE OPERAÇÃO" });
    it.push({ p: [x + w + g.w * 0.1, y + h * 0.18], t: "EXTRAVASOR" });
    it.push({ p: [x + w + g.w * 0.1, y + h * 0.9], t: "SAÍDA (barrilete)" });
    it.push({ p: [x + w * 0.5, y + h + g.h * 0.08], t: "LIMPEZA (COM REGISTRO)" });
    if (q.diametro != null) it.push({ p: [x + w * 0.5, y + h * 0.5], t: "Ø " + br(q.diametro, 2) + " m (família colocada)" });
    if (q.altura != null) it.push({ p: [x, y + h * 0.5], t: "H " + br(q.altura, 2) + " m" });
    it.fonte = (tem ? "Perfil na proporção da caixa colocada no projeto" : "Dimensões da caixa não informadas pela família: perfil esquemático") + (q.tipo ? " (" + q.tipo + ")" : "") + ".";
    return it;
  }
  /* uma linha por caixa colocada: nome, tipo, volume, diâmetro, altura e cota da base — tudo da família do projeto */
  function tabelaCaixasReais(D, c, x, y, w, yMax, cxs) {
    var h0 = D.E.T.minimo, KI = HI().K;
    D.texto(x, y + h0, "CAIXAS D'ÁGUA DO PROJETO (valores da família colocada)", h0, { peso: 0.16 });
    var yy = y + h0 * (1 + KI.caixaAlt * K2.notaLinha);
    cxs.forEach(function (q) {
      var tx = q.nome + " - " + (q.tipo || "caixa d'água") + " | " + (q.volume != null ? "volume " + String(Math.round(q.volume)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " L" : "volume a confirmar") + (q.diametro != null ? " | Ø " + br(q.diametro, 2) + " m" : "") + (q.altura != null ? " | H " + br(q.altura, 2) + " m" : "") + " | base +" + br(q.y, 2) + " m";
      c.AP.quebrar(tx, h0, w).forEach(function (ln) { if (yy + h0 <= yMax) D.texto(x, yy + h0, ln, h0, {}); yy += h0 * K2.notaLinha; });
      yy += K2.notaEntre;
    });
    if (cxs.length > 1) { var tot = 0, ok = true; cxs.forEach(function (q) { if (q.volume == null) ok = false; else tot += q.volume; }); if (ok && yy + h0 <= yMax) D.texto(x, yy + h0, "Reservação total: " + String(Math.round(tot)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " L em " + cxs.length + " caixas interligadas.", h0, {}); }
  }
  function pnBarrilete(D, g, colunas) {
    var it = [], x = g.x + g.w * 0.05, y = g.y + g.h * 0.06, w = g.w * 0.45, h = g.h * 0.28;
    D.ret(x, y, w, h, "HID-SIMBOLO");
    D.linha(x + 1, y + h * 0.25, x + w - 1, y + h * 0.25, "HID-EIXO");
    D.linha(x - g.w * 0.04, y + h * 0.15, x, y + h * 0.15, "HID-AF-TUBO");                                    /* alimentação com boia */
    D.linha(x + w, y + h * 0.2, x + w + g.w * 0.08, y + h * 0.2, "HID-AF-TUBO");                              /* extravasor */
    var yb = y + h + g.h * 0.12, todas = colunas.length ? colunas : ["AF-1"], nomes = todas.slice(0, K2.barMax), xs = [], r = HI().K.regC / 2;
    if (todas.length > nomes.length) nomes[nomes.length - 1] = nomes[nomes.length - 1] + " a " + todas[todas.length - 1];
    D.linha(x + w * 0.3, y + h, x + w * 0.3, yb, "HID-AF-TUBO");
    D.linha(x + w * 0.3, yb, x + w * 0.3 + g.w * 0.08 * nomes.length + g.w * 0.05, yb, "HID-AF-TUBO");          /* barrilete */
    nomes.forEach(function (nm, i) {
      var xc = x + w * 0.3 + g.w * 0.08 * (i + 1); xs.push(xc);
      D.linha(xc, yb, xc, yb + g.h * 0.3, "HID-AF-TUBO");
      var yr = yb + g.h * 0.1; D.linha(xc - r, yr - r, xc + r, yr + r, "HID-SIMBOLO"); D.linha(xc - r, yr + r, xc + r, yr - r, "HID-SIMBOLO");
      D.ponto(xc, yb, HI().K.rTe, "#000");
      it.push({ p: [xc, yb + g.h * 0.3], t: "COLUNA " + nm + " (RG no início)" });
    });
    var yl = y + h; D.linha(x + w * 0.75, yl, x + w * 0.75, yl + g.h * 0.06, "HID-AF-TUBO");                    /* limpeza */
    it.push({ p: [x - g.w * 0.04, y + h * 0.15], t: "ALIMENTAÇÃO (TORNEIRA DE BOIA)" });
    it.push({ p: [x + w + g.w * 0.08, y + h * 0.2], t: "EXTRAVASOR" });
    it.push({ p: [x + w * 0.75, yl + g.h * 0.06], t: "LIMPEZA (COM REGISTRO)" });
    it.push({ p: [x + w * 0.3, yb], t: "BARRILETE (DN no esquema vertical)" });
    return it;
  }
  /* ⚠ HIDRÔMETRO NA PRANCHA (21/12/2026; refeito em 29/12/2026 — o Rogério: "ficou feio esse detalhamento do abrigo, tem que ser mais técnico"). O painel só entra quando o
     projeto TEM a família hid-hidrometro, e tudo sai da PEÇA colocada: as malhas de js/hidhidrometro.js malhas() desenhadas sombreadas em vetor (js/hidpecareal.js, o mesmo
     caminho dos detalhes de catálogo) dentro da parede cortada. Quatro vistas em escala de desenho: elevação frontal e planta alinhadas pela mesma projeção, corte lateral e
     isométrica do kit; as chamadas são numeradas e a lista vai embaixo, com a tabela. O que ainda falta confirmar NÃO é impresso: vai para os avisos do gerador. */
  function hidrometrosDoModelo(modelo) {
    var out = [], est = modelo && modelo.estado, aval = modelo && modelo.avaliarFam;
    arr(est && est.familias).forEach(function (f) {
      if (txt(f.famId) !== "hid-hidrometro" || typeof aval !== "function") return;
      var av = null, ab = null, inst = {}, k; for (k in f.inst || {}) inst[k] = f.inst[k]; inst.Tampa_relojoaria_aberta = true;   /* a isométrica mostra o mostrador: a mesma peça com a tampa aberta */
      try { av = aval(f.famId, f.tipoId, f.inst || {}); ab = aval(f.famId, f.tipoId, inst); } catch (e) { av = null; }
      if (av && av.ok) { var i = out.length + 1; out.push({ id: txt(f.id), nome: txt(f.inst && f.inst.Nome) || ("HM-" + (i < 10 ? "0" : "") + i), tipoId: txt(f.tipoId), av: av, aberta: ab && ab.ok ? ab : av }); }
    });
    return out;
  }
  /* o ponto do medidor (eixo do corpo) para a chamada do isométrico geral */
  function medidoresDoIso(modelo) {
    var est = modelo && modelo.estado, porId = {}; arr(est && est.familias).forEach(function (f) { porId[txt(f.id)] = f; });
    return hidrometrosDoModelo(modelo).map(function (h) {
      var f = porId[h.id], v = h.av.valores || {}, x = num(v.Xc, 0), z = num(v.Z_eixo, 0), a = num(f.rotY, num(f.inst && f.inst.rotY, 0)), co = Math.cos(a), si = Math.sin(a);
      return { id: h.id, nome: "HIDRÔMETRO " + h.nome, x: num(f.x, 0) + x * co + z * si, y: num(f.y, 0) + num(v.Y_eixo, 0), z: num(f.z, 0) - x * si + z * co };
    });
  }
  /* hid:geometria-inicio — só desenho: escalas, afastamentos em mm de papel e espessuras de representação (revestimento, porta, piso); nenhuma é valor de norma */
  var KHM = { escalas: [10, 20, 25, 50], escIso: [5, 10, 20], cotaC: 0.28, aba: 0.07, acima: 0.1, reboco: 0.02, soleira: 0.02, baixo: 0.14, vaoQuebra: 0.03, base: 48,
    face: "#eeece7", nicho: "#d3cfc6", reboco_cor: "#f7f5f0", porta: "#b9c0c7", concreto: "#dcdcda", cota: "#000000", tracado: "1.6 0.9", eixo: "5 1 0.6 1" };
  function pnHidrometro(D, g, hm, h) {
    var HM = dep("HidHidrometro", "./hidhidrometro.js"), PQ = dep("HidPecaReal", "./hidpecareal.js"), it = [], v = hm.av.valores || {};
    D._hmLegenda = []; if (!HM || !PQ || !arr(hm.av.solidos).length) return it;
    var W = g.w / 0.6 - 6, H = g.h / 0.62 - 22, x0 = g.x, y0 = g.y - 2, yFim = y0 + H - KHM.base;
    var Nl = num0(v.Nicho_largura), Na = num0(v.Nicho_altura), Pe = num0(v.Peitoril), Ye = num0(v.Y_eixo), Ht = num0(v.Altura_topo_abrigo), E = num0(v.Espessura_parede) || 0.15, Fu = num0(v.Fundo);
    var Ze = num0(v.Z_eixo), Pf = num0(v.Profundidade_nicho) || E, Kc = num0(v.Kit_comprimento), R = num0(v.R_tubo) || num0(v.DN_agua) / 2000, joe = num0(v.Comprimento_joelho), dnA = num0(v.DN_agua), Xp = num0(v.X0);
    var rot = [], numero = {};
    function item(chave, texto) { if (numero[chave]) return numero[chave]; rot.push(texto); numero[chave] = rot.length; return rot.length; }
    var tem = {}; arr(hm.av.solidos).forEach(function (s) { tem[s.id] = true; });
    if (tem.registro_e) item("re", "Registro de esfera na entrada"); if (tem.tubete_e) item("tu", num0(v.Flange_diametro) > 0 ? "Flange de ligação" : "Tubete e porca de união");
    item("hm", "Hidrômetro " + txt(v.Principio) + " DN " + txt(v.DN_nominal)); item("rl", "Relojoaria com tampa de leitura"); if (tem.lacre) item("la", "Lacre da união");
    if (tem.retencao) item("rt", "Válvula de retenção"); if (tem.registro_s) item("rs", "Registro de esfera na saída");
    if (tem.joelho_e) item("jo", "Joelho 90° DN " + dnA); if (tem.prumada_e) item("pr", "Prumadas DN " + dnA + " (rede e distribuição)");
    item("po", "Porta do abrigo com visor"); item("so", "Soleira de concreto"); item("pa", "Parede com revestimento"); item("pi", "Piso acabado / passeio");
    D._hmLegenda = rot;

    /* ---- ferramentas */
    function ln(a, b, c, d, mm, cor, dash) { D.add('<line x1="' + n(a) + '" y1="' + n(b) + '" x2="' + n(c) + '" y2="' + n(d) + '" stroke="' + (cor || KHM.cota) + '" stroke-width="' + mm + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' data-cam="HID-SIMBOLO"/>'); }
    function ret(a, b, c, d, fill, mm) { poliCheio(D, [[a, b], [c, b], [c, d], [a, d]], fill, mm ? "#222" : null, mm || 0); }
    function alvenaria(a, b, c, d) { var P = [[a, b], [c, b], [c, d], [a, d]]; poliCheio(D, P, KD.tijolo, "#222", 0.25); hachura(D, P, KD.passo * 1.4); }
    function titulo(x, y, t, esc) { var k = D._tituloK, m = D._tituloMaxW; D._tituloK = 0.45; D._tituloMaxW = 0; tituloVistaRv(D, x, y, t, false, "ESC 1:" + br(esc, esc % 1 ? 1 : 0)); D._tituloK = k; D._tituloMaxW = m; }
    function malhas(av, filtro, extra) { return HM.malhas(av, filtro).concat(extra || []); }
    function tubo(x, ya, yb, z) { var P = [], i; for (i = 0; i < 20; i++) P.push([x + R * Math.cos(i * Math.PI / 10), z + R * Math.sin(i * Math.PI / 10)]); return PQ.prisma(P, ya, yb, { cor: "#dcd6c4" }); }
    function peca(Ms, eixo, k, J, x, y, base) {
      if (PQ.sombrear) PQ.sombrear(Ms, base || null);
      var o = { k: k, janela: J, px: 9 }; if (base) o.base = base; else o.eixo = eixo;
      var vw = PQ.vista(Ms, o); PQ.desenhar(D, vw, x, y, {}); return vw;
    }
    var foraKit = function (id) { return !/^(soleira|tampa|prumada_)/.test(id); };
    function escala(lista0, cabe) { var i; for (i = 0; i < lista0.length; i++) if (cabe(1000 / lista0[i])) return lista0[i]; return lista0[lista0.length - 1]; }

    /* ---- escalas: elevação/planta/corte iguais */
    var larguraEl = Nl + 2 * KHM.aba, quebra = Math.max(0, Pe - 2 * KHM.baixo - KHM.vaoQuebra), altEl = Ht + KHM.acima - quebra;
    var esc = escala(KHM.escalas, function (k) { return 55 + (larguraEl + E + KHM.cotaC) * k <= W && altEl * k + 26 + (E + 0.06) * k + 22 <= yFim - y0; }), k = 1000 / esc;   // margens das cotas, níveis e títulos (mm de papel)

    /* ================= ELEVAÇÃO FRONTAL */
    var ex = x0 + 29, ey = y0 + 16, xa = -larguraEl / 2, xb = larguraEl / 2, yt = Ht + KHM.acima, y1 = Math.min(KHM.baixo, Pe / 2), y2 = y1 + KHM.vaoQuebra;
    function f(y) { return !quebra ? y : y <= y1 ? y : y >= y2 + quebra ? y - quebra : y1 + (y - y1) * KHM.vaoQuebra / (KHM.vaoQuebra + quebra); }
    function X(x) { return ex + (x - xa) * k; }
    function Y(y) { return ey + (f(yt) - f(y)) * k; }
    var yChao = Y(0);
    titulo(x0, y0, "ELEVAÇÃO FRONTAL", esc);
    ret(X(xa), Y(yt), X(xb), yChao, KHM.face);
    ret(X(-Nl / 2), Y(Pe + Na), X(Nl / 2), Y(Pe), KHM.nicho, 0.35);
    ln(X(-Nl / 2) + 1, Y(Pe + Na) + 1, X(Nl / 2) - 1, Y(Pe + Na) + 1, 0.13, "#8d887d"); ln(X(-Nl / 2) + 1, Y(Pe + Na) + 1, X(-Nl / 2) + 1, Y(Pe) - 1, 0.13, "#8d887d");
    ret(X(-Nl / 2), Y(Pe + KHM.soleira), X(Nl / 2), Y(Pe), KHM.concreto, 0.25);
    if (tem.prumada_e) [Xp, -Xp].forEach(function (x) { [-R, R].forEach(function (d) { ln(X(x + d), Y(Pe), X(x + d), yChao, 0.18, "#333", KHM.tracado); }); ln(X(x), Y(Pe), X(x), yChao + 3, 0.1, "#444", KHM.eixo); });
    var Me = malhas(hm.av, foraKit, tem.prumada_e ? [tubo(Xp, Pe + KHM.soleira, Ye - joe, Ze), tubo(-Xp, Pe + KHM.soleira, Ye - joe, Ze)] : []);
    peca(Me, "z", k, { u0: -Nl / 2, u1: Nl / 2, v0: Pe + KHM.soleira, v1: Pe + Na }, X(-Nl / 2), Y(Pe + Na));
    /* porta (vista tracejada, para não esconder o kit) e o visor em frente à relojoaria */
    var fp = 0.015, xr = num0(v.Xc), yr = Ye + num0(v.Altura_acima_eixo) * 0.6;
    [[-Nl / 2 - fp, Pe - fp, Nl / 2 + fp, Pe + Na + fp], [xr - 0.07, yr - 0.045, xr + 0.07, yr + 0.045]].forEach(function (q) {
      var a = X(q[0]), b = Y(q[3]), c = X(q[2]), d = Y(q[1]); ln(a, b, c, b, 0.18, "#333", KHM.tracado); ln(a, d, c, d, 0.18, "#333", KHM.tracado); ln(a, b, a, d, 0.18, "#333", KHM.tracado); ln(c, b, c, d, 0.18, "#333", KHM.tracado);
    });
    bolaN(D, X(Nl / 2 - 0.05), (Y(yt) + Y(Pe + Na)) / 2 - 1, numero.po, X(Nl / 2 - 0.09), Y(Pe + Na + fp), h);
    /* quebra da parede e piso */
    if (quebra) [y1, y2 + quebra].forEach(function (yq, i) {
      var yp = Y(yq), m = (X(xa) + X(xb)) / 2;
      if (!i) { ret(X(xa) - 1, Y(y2 + quebra), X(xb) + 1, yp, "#ffffff"); }
      ln(X(xa) - 2, yp, m - 2, yp, 0.18); ln(m - 2, yp, m - 0.6, yp - 1.6, 0.18); ln(m - 0.6, yp - 1.6, m + 0.6, yp + 1.6, 0.18); ln(m + 0.6, yp + 1.6, m + 2, yp, 0.18); ln(m + 2, yp, X(xb) + 2, yp, 0.18);
    });
    if (quebra && tem.prumada_e) [Xp, -Xp].forEach(function (x) { [-R, R].forEach(function (d) { ln(X(x + d), Y(y2 + quebra), X(x + d), Y(y1), 0.18, "#333", KHM.tracado); }); });
    ln(X(xa) - 3, yChao, X(xb) + 3, yChao, 0.5); (function () { for (var x = X(xa) - 2; x < X(xb) + 3; x += 2.4) ln(x, yChao, x - 1.8, yChao + 1.8, 0.13); })();
    /* níveis à esquerda, cotas do vão em cima e à direita */
    var xn = X(xa) + 1.5;
    [["TOPO DO ABRIGO " + br(Ht, 2), Ht], ["EIXO " + br(Ye, 2), Ye], ["PEITORIL " + br(Pe, 2), Pe], ["PISO 0,00", 0]].forEach(function (q) {
      var yy = Y(q[1]); ln(x0, yy, xn + (q[1] === Ye ? X(-Nl / 2) - xn - 2 : 2), yy, 0.13); poliCheio(D, [[xn - 1, yy - 1.7], [xn + 1, yy - 1.7], [xn, yy]], "#000000", null, 0); D.texto(x0, yy - 0.7, q[0], h, {});
    });
    cotaH(D, X(-Nl / 2), X(Nl / 2), Y(yt) - 2.5, "VÃO " + br(Nl, 2), h);
    cotaV(D, X(xb) + 3, Y(Pe + Na), Y(Pe), br(Na, 2), h);
    var yTx = yChao + 5.6;
    if (tem.prumada_e) { D.texto(X(Xp) + 1, yTx, "ENTRADA DN" + dnA, h, { al: "C" }); D.texto(X(Xp) + 1, yTx + h * 1.35, "da rede", h, { al: "C" }); D.texto(X(-Xp) - 1, yTx, "SAÍDA DN" + dnA, h, { al: "C" }); D.texto(X(-Xp) - 1, yTx + h * 1.35, "distribuição", h, { al: "C" }); }
    else { D.texto(X(-Nl / 2), yTx, "ENTRADA DN" + dnA, h, {}); D.texto(X(Nl / 2), yTx, "SAÍDA DN" + dnA, h, { al: "D" }); }

    /* ================= PLANTA (corte horizontal pelo eixo), alinhada embaixo da elevação */
    var py0 = yTx + h * 1.35 + 5, zf = E / 2;
    titulo(x0, py0, "PLANTA (corte pelo eixo)", esc);
    var pz = py0 + 14; function Z(z) { return pz + (z + zf) * k; }
    alvenaria(X(xa), Z(-zf), X(-Nl / 2), Z(zf)); alvenaria(X(Nl / 2), Z(-zf), X(xb), Z(zf));
    if (Fu > 0.001) alvenaria(X(-Nl / 2), Z(-zf), X(Nl / 2), Z(-zf + Fu));
    [[xa, -Nl / 2], [Nl / 2, xb]].forEach(function (q) { ret(X(q[0]), Z(zf - KHM.reboco), X(q[1]), Z(zf), KHM.reboco_cor, 0.18); ret(X(q[0]), Z(-zf), X(q[1]), Z(-zf + KHM.reboco), KHM.reboco_cor, 0.18); });
    ret(X(-Nl / 2), Z(-zf + Fu), X(Nl / 2), Z(zf), KHM.concreto, 0.25);
    var Mp = malhas(hm.av, foraKit);
    peca(Mp, "cima", k, { u0: -Nl / 2, u1: Nl / 2, v0: -zf, v1: zf }, X(-Nl / 2), Z(-zf));
    ret(X(-Nl / 2), Z(zf) - Math.max(0.5, 0.008 * k), X(Nl / 2), Z(zf), KHM.porta, 0.18);
    cotaH(D, X(-Kc / 2), X(Kc / 2), Z(zf) + 5, "KIT " + br(Kc, 2), h);
    cotaV(D, X(xa) - 11, Z(-zf), Z(zf), br(E, 2), h);
    var xc = X(num0(v.Xc));
    ln(xc, Z(-zf) - 4, xc, Z(-zf) - 1, 0.35); ln(xc, Z(zf) + 7, xc, Z(zf) + 10, 0.35); D.texto(xc + 1.2, Z(-zf) - 1.6, "A", h, {}); D.texto(xc + 1.2, Z(zf) + 10, "A", h, {});
    var fimPl = Z(zf) + 12;

    /* ================= CORTE A-A (lateral), à direita da elevação: interior à esquerda, rua à direita */
    var cx0 = X(xb) + 14, zi = -zf - 0.12, ze = zf + 0.16;
    titulo(cx0, y0, "CORTE A-A", esc);
    function U(z) { return cx0 + 6 + (z - zi) * k; }
    alvenaria(U(-zf), Y(yt), U(zf), Y(Pe + Na)); alvenaria(U(-zf), Y(Pe), U(zf), yChao);
    if (Fu > 0.001) alvenaria(U(-zf), Y(Pe + Na), U(-zf + Fu), Y(Pe));
    ret(U(-zf), Y(yt), U(-zf + KHM.reboco), yChao, KHM.reboco_cor, 0.18); ret(U(zf - KHM.reboco), Y(yt), U(zf), Y(Pe + Na), KHM.reboco_cor, 0.18); ret(U(zf - KHM.reboco), Y(Pe), U(zf), yChao, KHM.reboco_cor, 0.18);
    ret(U(-zf + Fu), Y(Pe + Na), U(zf), Y(Pe), KHM.face);
    ret(U(zf - Pf), Y(Pe + KHM.soleira), U(zf + 0.015), Y(Pe), KHM.concreto, 0.3);
    if (tem.prumada_e) [-R, R].forEach(function (d) { ln(U(Ze + d), Y(Pe), U(Ze + d), yChao, 0.18, "#333", KHM.tracado); });
    var Mc = malhas(hm.av, foraKit, tem.prumada_e ? [tubo(Xp, Pe + KHM.soleira, Ye - joe, Ze)] : []);
    peca(Mc, "-x", k, { u0: zf - Pf, u1: zf, v0: Pe + KHM.soleira, v1: Pe + Na }, U(zf - Pf), Y(Pe + Na));
    ret(U(zf) - Math.max(0.5, 0.008 * k), Y(Pe + Na), U(zf), Y(Pe + KHM.soleira), KHM.porta, 0.25);
    ln(U(zf), Y(yr + 0.045), U(zf), Y(yr - 0.045), 0.9, "#8ecbf0");
    if (quebra) { ret(U(zi), Y(y2 + quebra), U(zf) + 1, Y(y1), "#ffffff"); [y1, y2 + quebra].forEach(function (yq) { var yp = Y(yq), m = U(0); ln(U(-zf) - 2, yp, m - 1.4, yp, 0.18); ln(m - 1.4, yp, m - 0.4, yp - 1.4, 0.18); ln(m - 0.4, yp - 1.4, m + 0.4, yp + 1.4, 0.18); ln(m + 0.4, yp + 1.4, m + 1.4, yp, 0.18); ln(m + 1.4, yp, U(zf) + 2, yp, 0.18); });
      if (tem.prumada_e) [-R, R].forEach(function (d) { ln(U(Ze + d), Y(y2 + quebra), U(Ze + d), Y(y1), 0.18, "#333", KHM.tracado); }); }
    ln(U(zi), yChao, U(ze), yChao, 0.5); (function () { for (var x = U(zi) + 2; x < U(ze); x += 2.4) ln(x, yChao, x - 1.8, yChao + 1.8, 0.13); })();
    D.texto(U(zi), yChao - 1, "interior", h, {}); D.texto(U(ze), yChao - 1, "rua", h, { al: "D" });
    cotaH(D, U(-zf), U(zf), yChao + 6, br(E, 2), h);
    if (Fu > 0.001) { cotaH(D, U(-zf + Fu), U(zf), Y(yt) - 2.5, "", h); D.texto((U(-zf + Fu) + U(zf)) / 2, Y(yt) - 5, "NICHO " + br(Pf, 2), h, { al: "C" }); }
    /* chamadas do abrigo, numa coluna à direita do corte */
    var xB = U(ze) + 5;
    [["po", zf - 0.004, Pe + Na * 0.85], ["pa", zf * 0.2, Pe + Na + KHM.acima * 0.55], ["so", zf + 0.01, Pe + KHM.soleira / 2], ["pi", zf + 0.1, 0]].forEach(function (q, i) {
      var py = Y(q[2]), yy = i === 0 ? Y(Pe + Na * 0.85) : i === 1 ? Y(Pe + Na) - 7 : i === 2 ? Y(Pe) + 2 : yChao + 4.5;   /* o piso chama por baixo da linha: por cima, a chamada riscava o "rua" */
      bolaN(D, xB, yy, numero[q[0]], U(q[1]), py, h);
    });

    /* ================= ISOMÉTRICA do kit, com a tampa da leitura aberta: à direita da planta, da base do corte para baixo */
    var ix0 = X(xb) + 2, iy0 = yChao + 9, iw = x0 + W + 2 - ix0, ih = yFim - iy0 - 12;
    var base = PQ.axono(Math.PI / 4, Math.atan(Math.SQRT1_2)), topoT = Ye - joe, stubs = tem.prumada_e ? [tubo(Xp, topoT - 0.03, topoT, Ze), tubo(-Xp, topoT - 0.03, topoT, Ze)] : [];
    var Mi = malhas(hm.aberta || hm.av, foraKit, stubs), J = PQ.janelaDe(Mi, { base: base }, 0.001);
    var escI = escala(KHM.escIso, function (kk) { return (J.u1 - J.u0) * kk <= iw && (J.v1 - J.v0) * kk + 9 <= ih; }), kI = 1000 / escI;   // a projeção ortogonal na escala, como a vista 3D do modelo
    titulo(ix0, iy0, "ISOMÉTRICA DO KIT", escI);
    var vw, ox = ix0 + (iw - (J.u1 - J.u0) * kI) / 2, oy = iy0 + 12 + (ih - (J.v1 - J.v0) * kI) / 2;
    vw = peca(Mi, null, kI, J, ox, oy, base);
    function P2(p) { var q = PQ.projeta({ base: base }, p); return [ox + (q[0] - J.u0) * kI, oy + (J.v1 - q[1]) * kI]; }
    var porId = {}; Mi.forEach(function (m) { if (m.id) porId[m.id] = m; });
    function meio(id, sobe) { var m = porId[id]; if (!m) return null; var c = PQ.caixaDe([m]); return P2([(c.x0 + c.x1) / 2, sobe ? c.y1 : (c.y0 + c.y1) / 2, (c.z0 + c.z1) / 2]); }
    var alvos = [["re", meio("volante_e", true)], ["tu", meio("porca_e", true) || meio("flange_e", true)], ["hm", meio("corpo")], ["rl", meio("relojoaria", true)], ["la", meio("lacre")], ["rt", meio("retencao", true)], ["rs", meio("volante_s", true)], ["jo", meio("joelhoc_s")],
      ["pr", stubs.length ? P2([Xp, topoT - 0.02, Ze]) : null]].filter(function (q) { return q[1] && numero[q[0]]; });
    /* metade de cima das chamadas em fileira ACIMA do desenho, o resto EMBAIXO: cada uma em ordem da esquerda para a direita, para as linhas não se cruzarem */
    var yMeio = oy + vw.h / 2, emCima = function (q) { return q[0] !== "hm" && q[1][1] <= yMeio; }, cima = alvos.filter(emCima), baixo = alvos.filter(function (q) { return !emCima(q); });   /* o corpo do medidor é chamado por baixo: por cima, a linha dele cruzava a da relojoaria */
    [[cima, Math.max(iy0 + 12, oy - 2.5)], [baixo, Math.min(yFim - 2.5, oy + vw.h + 2.5)]].forEach(function (grupo) {
      var L = grupo[0].slice().sort(function (a, b) { return a[1][0] - b[1][0]; }), passo = L.length > 1 ? Math.min(14, (vw.w - 6) / (L.length - 1)) : 0, xi = ox + vw.w / 2 - passo * (L.length - 1) / 2;
      L.forEach(function (q, i) { bolaN(D, xi + i * passo, grupo[1], numero[q[0]], q[1][0], q[1][1], h); });
    });
    return it;
  }
  /* hid:geometria-fim */
  function num0(x) { var q = Number(x); return isFinite(q) ? q : 0; }
  /* o quadro embaixo do detalhe: a lista das chamadas, a tabela dos hidrômetros e a fonte das cotas. Pendência de ficha ou de concessionária vai para os AVISOS, não para a folha */
  function tabelaHidrometros(D, c, x, y, w, yMax, hms) {
    var h0 = D.E.T.minimo, leg = D._hmLegenda || [], nc = 3, nl = Math.ceil(leg.length / nc), lh = h0 * 1.6, HM = dep("HidHidrometro", "./hidhidrometro.js"), DR = DETREAL();
    var fontes = [], linhas = hms.map(function (q) {
      var v = q.av.valores || {}, cc = HM.concessionaria(Math.round(num0(v.Concessionaria) || HM.ALTURA.concessionariaPadrao)), rot = HM.rotuloConcessionaria(v);
      var av = [txt(v.Conferir), /pendente|a confirmar/i.test(rot) ? "altura do abrigo: " + rot : ""].filter(function (s) { return s; });
      if (av.length && c.avisos) { var msg = "Hidrômetro " + q.nome + " (" + txt(v.Fabricante) + "): conferir — " + av.join("; "); if (c.avisos.indexOf(msg) < 0) c.avisos.push(msg); }
      var fo = txt(v.Fabricante) + (txt(v.Edicao_ficha) ? ", " + txt(v.Edicao_ficha) : "") + (num0(v.Pagina_ficha) ? ", p. " + num0(v.Pagina_ficha) : ""); if (fontes.indexOf(fo) < 0) fontes.push(fo);
      return { v: v, nome: q.nome, resumo: q.nome + " - " + txt(v.Fabricante) + " " + txt(v.Principio) + " DN " + txt(v.DN_nominal) + " | Qn " + br(num0(v.Vazao_nominal_m3h), 2) + " m³/h | topo do abrigo " + br(num0(v.Altura_topo_abrigo), 2) + " m" + (cc ? " (padrão " + txt(cc.nome).split(" —")[0] + ")" : "") };
    });
    var rod = ["Fonte das cotas do medidor: " + fontes.join("; ") + ". Rosca, porca e tubete: NBR 8194.", "Cotas e níveis em metros, do piso acabado. Vistas geradas da peça do modelo."];
    var nRod = 0; rod.concat(linhas.map(function (L) { return L.resumo; })).forEach(function (t) { nRod += c.AP.quebrar(t, h0, w).length; });
    var alt = nl * lh + 3 + (linhas.length + 1) * h0 * 1.95 + nRod * h0 * K2.notaLinha + 3, yy = yMax - alt;   // o quadro é encostado no pé do painel (o desenho reserva KHM.base): o y de quem chama vem da caixa antiga
    leg.forEach(function (t, i) { var col = Math.floor(i / nl), cx = x + col * w / nc + KF.bola, cy = yy + (i % nl) * lh + lh / 2;
      D.add('<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + KF.bola * 0.8 + '" fill="#ffffff" stroke="' + KF.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>'); D.texto(cx, cy + h0 * 0.36, String(i + 1), h0 * 0.9, { al: "C" }); D.texto(cx + KF.bola + 1.2, cy + h0 * 0.36, t, h0, {}); });
    yy += nl * lh + 3;   // hid:ok folga entre a lista e a tabela (mm de papel)
    yy = DR.tabela(D, x, yy, w, ["ID", "FABRICANTE", "DN", "Qn (m³/h)", "Qmáx (m³/h)", "COMPR. (mm)", "ALTURA (mm)", "CÓDIGO"], linhas.map(function (L) {
      var v = L.v; return [L.nome, txt(v.Fabricante), txt(v.DN_nominal), br(num0(v.Vazao_nominal_m3h), 2), br(num0(v.Vazao_maxima_m3h), 2), br(num0(v.Comprimento) * 1000, 0), br((num0(v.Altura_acima_eixo) + num0(v.Abaixo)) * 1000, 0), txt(v.Codigo)];
    }), h0, c.AP.largTexto);
    yy += 1;
    linhas.forEach(function (L) { c.AP.quebrar(L.resumo, h0, w).forEach(function (l) { if (yy + h0 <= yMax) D.texto(x, yy + h0, l, h0, { peso: 0.16 }); yy += h0 * K2.notaLinha; }); });
    rod.forEach(function (t) { c.AP.quebrar(t, h0, w).forEach(function (l) { if (yy + h0 <= yMax) D.texto(x, yy + h0, l, h0, { cor: KF.cinza }); yy += h0 * K2.notaLinha; }); });
  }
  /* =================================================== DETALHE DAS CAIXAS COM A FIGURA DO PRODUTO (23/12/2026)
     Pedido do RT da RA: "pode utilizar essas próprias imagens para colocar no projeto; não precisa ser a nossa modelagem". As figuras (img/hid-detalhes) são recortes do material que ele mandou:
     ficha técnica Tigre "Caixas de Gordura" (nov/2018), a foto da caixa de inspeção Tigre DN 100 e a foto da caixa de alvenaria. Toda figura de fabricante leva a origem escrita na folha.
     ⚠ O desenho que veio com a foto da alvenaria é de caixa de CABOS DE MÉDIA TENSÃO (fundo de brita, eletroduto, subtampa para lacre): serve de modelo de apresentação, não de detalhe de esgoto.
     O corte abaixo segue a apresentação dele (números em círculo vermelho e lista ao lado) com a construção da caixa de ESGOTO e as medidas da caixa do projeto.
     Sem as figuras carregadas (teste sem tela) sai o desenho vetorial. */
  /* ⚠ 26/12/2026: os registros entram com a foto e o desenho cotado do catálogo (img/hid-fotos, js/hidfotos.js); nome com "/" = caminho a partir de img/ */
  var FIG_REG = ["docol-registro-gaveta-bruto", "docol-registro-gaveta-acabamento", "docol-registro-gaveta-europa", "docol-registro-gaveta-pvc",
    "docol-registro-pressao-bruto", "docol-registro-pressao-acabamento", "docol-registro-pressao-soldavel",
    "regmono-registro-esfera-soldavel", "regmono-registro-esfera-monobloco-roscavel", "regdesm-registro-esfera-roscavel", "regdesm-registro-esfera-desmontavel", "ppr-registro-esfera"];
  var FIGURAS = ["tigre-gordura-foto", "tigre-gordura-cotas", "tigre-gordura-partes", "tigre-inspecao-foto", "alvenaria-foto", "amanco-sifonada-foto", "amanco-sifonada-corte"]
    .concat(FIG_REG.map(function (i) { return "hid-fotos/" + i; }), FIG_REG.map(function (i) { return "hid-fotos/" + i + "-d"; }));
  var KF = { verm: "#c00000", cinza: "#5b6470", bola: 2.1, folga: 3, cab: "#eef1f4" };   // hid:ok cores e tamanhos de desenho (mm de papel)
  function figura(D, nome, x, y, w, h) {
    var ic = ICONES && ICONES["fig:" + nome]; if (!ic || !ic.jpeg) return null;
    var k = Math.min(w / ic.pxW, h / ic.pxH), fw = ic.pxW * k, fh = ic.pxH * k, fx = x + (w - fw) / 2, fy = y + (h - fh) / 2, key = "g" + nome.replace(/[^A-Za-z0-9]/g, "");
    IMAGENS = IMAGENS || {}; IMAGENS[key] = { jpeg: ic.jpeg, pxW: ic.pxW, pxH: ic.pxH };
    D.traco([[fx, fy], [fx + fw, fy], [fx + fw, fy + fh], [fx, fy + fh]], true);
    D.add('<image data-im="' + key + '" x="' + n(fx) + '" y="' + n(fy) + '" width="' + n(fw) + '" height="' + n(fh) + '" preserveAspectRatio="none" href="' + ic.url + '"/>');
    return { x: fx, y: fy, w: fw, h: fh };
  }
  function linV(D, x0, y0, x1, y1, mm, cor) { D.add('<line x1="' + n(x0) + '" y1="' + n(y0) + '" x2="' + n(x1) + '" y2="' + n(y1) + '" stroke="' + (cor || KF.verm) + '" stroke-width="' + (mm || 0.13) + '" data-cam="HID-COTA"/>'); }
  function cotaH(D, x0, x1, y, t, h) { var cr = K2.isoRef.corCota, q = K2.isoRef.tique; linV(D, x0, y, x1, y, 0, cr); [x0, x1].forEach(function (x) { linV(D, x - q, y + q, x + q, y - q, K2.tiqueCota.mm, cr); linV(D, x, y - K2.delimCota.fora, x, y + K2.delimCota.fora, 0, cr); }); D.texto((x0 + x1) / 2, y - 0.8, t, h, { al: "C", cor: cr }); }
  function cotaV(D, x, y0, y1, t, h) { var cr = K2.isoRef.corCota, q = K2.isoRef.tique; linV(D, x, y0, x, y1, 0, cr); [y0, y1].forEach(function (y) { linV(D, x - q, y + q, x + q, y - q, K2.tiqueCota.mm, cr); linV(D, x - K2.delimCota.fora, y, x + K2.delimCota.fora, y, 0, cr); }); D.texto(x + 1.9, (y0 + y1) / 2 + h * 0.35, t, h, { cor: cr }); }
  function bolaN(D, x, y, k, px, py, h) {   /* o número em círculo vermelho e a linha até a peça */
    linV(D, x, y, px, py, 0.18);
    D.add('<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + KF.bola + '" fill="#ffffff" stroke="' + KF.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>');
    D.texto(x, y + h * 0.36, String(k), h, { al: "C" });
  }
  /* tabela de uma linha de cabeçalho e uma de valores (as LETRAS da ficha) */
  function tabCotas(D, x, y, w, pares, h) {
    /* 27/12/2026: colunas da largura do que trazem ("Rosca saída" passava por cima das duas linhas da coluna dele); a sobra se divide por igual */
    var lg = pares.map(function (p) { return Math.max(larg(txt(p[0]), h), larg(txt(p[1]), h)) + h * 0.8; }), so = lg.reduce(function (a, b) { return a + b; }, 0), ig = w / pares.length, xc = [x], lh = h * 1.9;
    if (lg.some(function (v) { return v > ig; })) lg = lg.map(function (v) { return so <= w ? v + (w - so) / pares.length : v * w / so; }); else lg = lg.map(function () { return ig; });
    lg.forEach(function (v) { xc.push(xc[xc.length - 1] + v); });
    poliCheio(D, [[x, y], [x + w, y], [x + w, y + lh], [x, y + lh]], KF.cab, "#8a9097", 0.13);
    poliCheio(D, [[x, y + lh], [x + w, y + lh], [x + w, y + 2 * lh], [x, y + 2 * lh]], "#ffffff", "#8a9097", 0.13);
    pares.forEach(function (p, i) {
      if (i) D.add('<line x1="' + n(xc[i]) + '" y1="' + n(y) + '" x2="' + n(xc[i]) + '" y2="' + n(y + 2 * lh) + '" stroke="#8a9097" stroke-width="0.13" data-cam="HID-TITULO"/>');
      D.texto((xc[i] + xc[i + 1]) / 2, y + lh * 0.68, p[0], h, { al: "C" }); D.texto((xc[i] + xc[i + 1]) / 2, y + lh * 1.68, String(p[1]), h, { al: "C" });
    });
    return y + 2 * lh;
  }
  function lista(D, c, x, y, w, yMax, ls, h, cor) {
    ls.forEach(function (t) { c.AP.quebrar(t, h, w).forEach(function (l) { if (y + h <= yMax) D.texto(x, y + h, l, h, cor ? { cor: cor } : {}); y += h * K2.notaLinha; }); y += K2.notaEntre * 0.6; });
    return y;
  }
  function caixasInsp(c, tigre) {
    return arr(c.modelo && c.modelo.estado && c.modelo.estado.instalacoes && c.modelo.estado.instalacoes.pecas).filter(function (q) { return q && q.peca === "caixa_inspecao" && (q.tipoCaixa === "tigre") === !!tigre; })
      .sort(function (a, b) { return txt(a.nome).localeCompare(txt(b.nome)); });
  }
  function familiasTigre(c, famId, re) { return arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).filter(function (f) { return f && f.famId === famId && re.test(txt(f.tipoId)); }); }
  function gordurasTigre(c) { return familiasTigre(c, "hid-caixa-gordura", /^t-tigre-100019323/); }
  /* CAIXA DE GORDURA TIGRE DN 100: foto, desenho cotado e peças da ficha */
  function painelGordura(D, c, x, y, w, yMax, h) {
    var H = yMax - y, a1 = Math.min(H * 0.34, w * 0.52);
    if (!figura(D, "tigre-gordura-foto", x, y, w * 0.38, a1)) return false;
    figura(D, "tigre-gordura-cotas", x + w * 0.4, y, w * 0.6, a1);
    var y2 = tabCotas(D, x, y + a1 + KF.folga, w, [["C", 55], ["D", 295], ["DN1", 50], ["DN2", 75], ["DN3", 100], ["E", 392], ["H", 449]], h) + h * 1.2;
    D.texto(x, y2 + h * 0.4, "Cotas em mm. DN1 e DN2: entradas. DN3: saída.", h * 0.9, { cor: KF.cinza }); y2 += h * 1.8;
    var lp = w * 0.3, f = figura(D, "tigre-gordura-partes", x, y2, lp, Math.min(yMax - y2 - h * 3, lp * 1.8)), xT = f ? x + lp + 4 : x, wT = w - (xT - x);   // hid:ok proporção da figura das peças (620 × 1097)
    var ls = ["Corpo de PVC cinza, tampa de ABS preta. Retém até 18 litros de gordura e atende 1 cozinha residencial. Esgoto até 45 °C.",
      "Entradas: 2 de DN 50 e 1 de DN 75, recortadas com serra copo só nas que forem usadas. Saída DN 100.",
      "Assentar sobre camada de areia bem compactada e compactar bem o reaterro em volta.",
      "Encaixar a tampa no porta-tampa antes de concretar ao redor.",
      "Prolongador DN 300: 17 cm úteis, cortado de 1 em 1 cm. Profundidade final de até 1,00 m.",
      "Tampa reforçada de 348 × 348 mm, porta-tampa de 388 mm: até 500 kg (veículo leve).",
      "Limpeza: retirar o cesto pela alça e lavar com água e sabão neutro."];
    var gs = gordurasTigre(c).map(function (q, i) { return txt(q.inst && q.inst.Nome) || "CG-" + (i + 1); });
    if (gs.length) ls.unshift("No projeto: " + gs.join(", ") + ".");
    var yL = lista(D, c, xT, y2, wT, yMax - h * 2, ls, h), yF = Math.max(yL, f ? f.y + f.h : 0) + h * 0.6;
    lista(D, c, x, Math.min(yF, yMax - h * 1.4), w, yMax + h, ["Fonte: ficha técnica Tigre, Caixas de Gordura, nov/2018, p. 1 a 4. Código 100019323."], h * 0.9, KF.cinza);
    return true;
  }
  /* CAIXA DE INSPEÇÃO TIGRE DN 100: o corte, a planta e o conjunto separado da PEÇA do modelo (js/hiddetreal.js), com a tabela das caixas do projeto.
     ⚠ 27/12/2026: aqui havia um trapézio com abas cinza e tampa preta ("FEIO", escreveu o Rogério); a peça que o 3D monta é que vai para a folha. */
  function medeInspTigre(c, h, w) {
    if (EXISTE && EXISTE._cit && EXISTE._cit.w === w && EXISTE._cit.hTexto === h) return EXISTE._cit;   /* medida no arranjo e desenhada na folha: a projeção é feita uma vez */
    var DR = DETREAL(), CI = dep("HidCI", "./hidcigeo.js"), cs = caixasInsp(c, true); if (!DR || !CI || !cs.length) return null;
    var d = null; try { d = DR.caixaTigre(c, cs, ferrDetReal(c), { w: w, h: h }); } catch (e) { d = null; } if (!d) return null;
    var ls = cs.map(function (q) { var C = CI.composicao(num(q.prof, 0), "tigre"), p = C ? C.prolongadores : []; return [txt(q.nome || q.id), br(num(q.prof, 0), 2), p.length ? p.map(function (z) { return br(z.comprimento_mm, 0); }).join(" + ") : "-", br(num(q.y, 0) - num(q.prof, 0), 2)]; });
    var F = d.ficha, notas = ["Assentar sobre camada de areia bem compactada e compactar o reaterro em volta. Encaixar a tampa antes de concretar ao redor.",
      "Prolongador DN 300: 17 cm úteis, cortado de 1 em 1 cm. Profundidade final de até 1,00 m.",
      "Usada onde passa um tubo só. Onde a rede enterrada liga dois ou mais tubos, a NBR 8160 pede caixa de 0,60 m."], fonte = "Peças e medidas: ficha Tigre, caixa de inspeção DN 100 (" + F.corpo.codigo + ").";
    var wTab = w * 0.4, wNot = w - wTab - 6, hN = h * 0.5; notas.concat([fonte]).forEach(function (t) { hN += c.AP.quebrar(t, h, wNot).length * h * K2.notaLinha + K2.notaEntre * 0.6; });   // hid:ok proporção tabela/notas do painel
    var m = { w: w, hTexto: h, d: d, ls: ls, notas: notas, fonte: fonte, wTab: wTab, wNot: wNot, h: d.h + 3 + Math.max(hN, (ls.length + 1) * h * 1.95) };   // hid:ok entrelinha da tabela (js/hiddetreal.js)
    if (EXISTE) EXISTE._cit = m; return m;
  }
  function painelInspTigre(D, c, x, y, w, yMax, h) {
    var m = medeInspTigre(c, h, Math.min(w, K2.detalhe.largReal)); if (!m) return false;
    var x0 = x + Math.max(0, (w - m.d.w) / 2); m.d.desenhar(D, x0, y); var y2 = y + m.d.h + 3;
    DETREAL().tabela(D, x0, y2, m.wTab, ["CAIXA", "PROF. (m)", "PROLONGADOR (mm)", "NÍVEL DO FUNDO (m)"], m.ls, h, c.AP.largTexto);
    var yn = lista(D, c, x0 + m.wTab + 6, y2, m.wNot, yMax + h, m.notas, h); lista(D, c, x0 + m.wTab + 6, yn, m.wNot, yMax + h, [m.fonte], h, KF.cinza);
    return true;
  }
  /* CAIXA SIFONADA DO PROJETO (28/12/2026): o corte e a planta da peça do traçado (js/hiddetreal.js) e, embaixo, o produto cujas cotas estão no desenho. Sem peça no traçado, null (fica o painel de antes) */
  /* o código é o da peça desenhada: o da família que virou a peça, ou o do fabricante cuja ficha deu as cotas. Listar as quatro da mesma bitola deixava a tabela sem dizer qual é a do desenho */
  function itensSifonada(q, fontes) {
    var cat = CAT(); if (!cat) return []; var dn = txt(q.dn).replace(/\s/g, "").toLowerCase(), L = arr(cat.porTipo("caixa_sifonada")).filter(function (it) { var m = txt(it.descricao).match(/SIFONADA\D*(\d+)\s*X\s*(\d+)\s*X\s*(?:DN\s*)?(\d+)/i); return m && m[1] + "x" + m[2] + "x" + m[3] === dn; });
    var cod = q.deFamilia && /-(\d{5,})-/.exec(txt(q.deFamilia.tipoId)); if (cod) return L.filter(function (it) { return txt(it.codigo) === cod[1]; });
    var fo = txt(arr(fontes).join(" ")).toLowerCase(); return L.filter(function (it) { var f = txt(it.fabricante).toLowerCase().split(/[\s-]/)[0]; return f && fo.indexOf(f) >= 0; });
  }
  function medeSifonada(c, h, w, hMax) {
    var DR = DETREAL(); if (!DR || !DR.caixaSifonada) return null;
    var d = null; try { d = DR.caixaSifonada(c, ferrDetReal(c), { w: w, h: h, hMax: hMax - h * 14 }); } catch (e) { d = null; } if (!d) return null;   // hid:ok linhas da tabela e da fonte embaixo do desenho
    var it = itensSifonada(d.peca, d.fontes), ls = it.map(function (q) { return [txt(q.codigo), txt(q.descricao).replace(/(\d+ x \d+ x \d+) \1/i, "$1"), txt(q.fabricante), txt((q.fonte || {}).pagina)]; });
    return { d: d, ls: ls };
  }
  function painelSifonadaReal(D, c, m, x, y, w, yMax, h) {
    var x0 = x + Math.max(0, (w - m.d.w) / 2); m.d.desenhar(D, x0, y); var y2 = y + m.d.h + 2;
    if (m.ls.length) y2 = DETREAL().tabela(D, x, y2, w, ["CÓDIGO", "DESCRIÇÃO", "FABRICANTE", "PÁG."], m.ls, h, c.AP.largTexto);
    lista(D, c, x, y2 + h * 0.4, w, yMax + h, [m.ls.length ? "Cotas do corpo: ficha do fabricante (a conferir na compra)." : "Produto a definir: o modelo não diz a marca desta caixa e nenhum catálogo carregado tem a bitola."], h, KF.cinza);
  }
  /* CAIXA DE INSPEÇÃO DE ALVENARIA: a foto da caixa pronta e o corte com os números em círculo */
  function painelAlvenaria(D, c, x, y, w, yMax, h) {
    var CI = dep("HidCI", "./hidcigeo.js"), cs = caixasInsp(c, false), q0 = cs.slice().sort(function (a, b) { return num(b.prof, 0) - num(a.prof, 0); })[0] || {}, E = CI && CI.escolher ? CI.escolher(q0.tipoCaixa || "alvenaria", 0, q0.tampa) : null, d = E && E.desenho;
    if (!d || q0.tipoCaixa === "pvc300") return false;
    var pre = q0.tipoCaixa === "premoldado", L = num(E.lado, 0.6), P = num(q0.prof, 0.6), e = d.parede_m, ef = d.fundo_m, et = d.tampa_m, H = yMax - y, a1 = Math.min(H * 0.42, w * 0.6);   // hid:ok 0,60 m: o lado da caixa (NBR 8160) quando a peça não diz
    var f = pre ? null : figura(D, "alvenaria-foto", x, y, w * 0.42, a1), gx = f ? x + w * 0.46 : x + w * 0.14, gw = w * 0.54;
    var k = Math.min((gw - 26) / (L + 2 * e), (a1 - 14) / (P + ef)), x0 = gx + 8, y0 = y + 7;   // hid:ok margens das cotas e das chamadas (mm de papel)
    function X(v) { return x0 + (v + e) * k; } function Y(v) { return y0 + v * k; }
    var par = pre ? KD.concreto : KD.tijolo, rT = 0.055 * k, yT = Y(P - 0.12);   // hid:ok meio Ø do DN 100 e a altura da calha: desenho
    terra(D, X(-e) - 7, X(-e), Y(0)); terra(D, X(L + e), X(L + e) + 5, Y(0));
    hachRet(D, X(-e), Y(et), e * k, (P - et) * k, par); hachRet(D, X(L), Y(et), e * k, (P - et) * k, par);
    hachRet(D, X(-e) - 1, Y(P), (L + 2 * e) * k + 2, ef * k, KD.concreto);
    poliCheio(D, [[X(0), Y(P)], [X(0), yT - rT * 0.6], [X(L * 0.3), yT + rT], [X(L * 0.7), yT + rT * 1.1], [X(L), yT - rT * 0.5], [X(L), Y(P)]], "#d5d8dc", "#555", 0.18);   /* enchimento do fundo com a canaleta */
    hachRet(D, X(-e), Y(0), (L + 2 * e) * k, et * k, KD.concreto);
    D.poli([[X(L * 0.4), Y(0)], [X(L * 0.4), Y(0) - 1.4], [X(L * 0.6), Y(0) - 1.4], [X(L * 0.6), Y(0)]], "HID-SIMBOLO", false);   /* a alça */
    var cor = corSisDet(D, "HID-ES-TUBO"); tuboSec(D, X(-e) - 6, X(0) + 0.6, yT - rT * 0.4, rT, cor); tuboSec(D, X(L) - 0.6, X(L + e) + 5, yT + rT * 0.4, rT, cor);
    cotaH(D, X(0), X(L), Y(P + ef) + 4, br(L, 2), h); cotaH(D, X(-e), X(0), Y(P + ef) + 4, br(e, 2), h); cotaH(D, X(L), X(L + e), Y(P + ef) + 4, br(e, 2), h); cotaV(D, X(L + e) + 7, Y(0), Y(P), cs.length > 1 ? "h" : br(P, 2), h);
    var b = [["Tampa de " + (q0.tampa === "ferro" ? "ferro fundido" : "concreto armado") + ", removível e bem vedada", X(L * 0.82), Y(et * 0.5), X(L * 0.82), Y(0) - 5],
      ["Alça de ferro redondo de 1/2\"", X(L * 0.45), Y(0) - 1.2, X(L * 0.45), Y(0) - 5],
      [pre ? "Parede de concreto pré-moldado" : "Parede de tijolo maciço de " + br(e, 2) + " m", X(-e * 0.5), Y(P * 0.32), X(-e) - 5, Y(P * 0.32)],
      [pre ? "Face interna lisa" : "Reboco interno liso e impermeável", X(0) + 0.2, Y(P * 0.45), X(L * 0.3), Y(P * 0.32)],
      ["Fundo de concreto de " + br(ef, 2) + " m sobre solo compactado", X(L * 0.5), Y(P + ef * 0.5), X(L * 0.72), Y(P * 0.68)],
      ["Canaleta (meia-cana) no sentido da saída", X(L * 0.45), yT + rT, X(L * 0.32), Y(P * 0.62)],
      ["Tubo de esgoto (DN na planta), a saída no fundo da canaleta", X(L + e * 0.5), yT + rT * 0.4, X(L * 0.72), Y(P * 0.36)]];
    b.forEach(function (q, i) { bolaN(D, q[3], q[4], i + 1, q[1], q[2], h); });
    var y2 = Math.max(y + a1, Y(P + ef) + 6) + KF.folga, col = w / 2 - 2, yc = [y2, y2];
    b.forEach(function (q, i) { var cl = i < 4 ? 0 : 1, xx = x + cl * (col + 4); D.add('<circle cx="' + n(xx + KF.bola) + '" cy="' + n(yc[cl] + KF.bola) + '" r="' + KF.bola + '" fill="#ffffff" stroke="' + KF.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>'); D.texto(xx + KF.bola, yc[cl] + KF.bola + h * 0.36, String(i + 1), h, { al: "C" });   // hid:ok 4 itens na 1ª coluna
      yc[cl] = Math.max(yc[cl] + KF.bola * 2 + 1, lista(D, c, xx + KF.bola * 2 + 1.5, yc[cl] + 0.6, col - KF.bola * 2 - 2, yMax, [q[0]], h) + 0.6); });
    var y3 = Math.max(yc[0], yc[1]) + h * 0.8;
    D.texto(x, y3 + h, cs.length > 1 ? "CAIXAS DO PROJETO (h = profundidade)" : "CAIXA DO PROJETO", h, { peso: 0.16 }); y3 += h * 2;
    lista(D, c, x, y3, w, yMax, cs.map(function (q) { return txt(q.nome || q.id) + ": " + br(L, 2) + " × " + br(L, 2) + " m por dentro, h = " + br(num(q.prof, 0), 2) + " m."; }), h);
    return true;
  }
  /* ------------------------------------------------------------ CAIXA SIFONADA com a FOTO e o CORTE do fabricante (26/12/2026, o Rogério: a foto real no lugar do esquema)
     Só quando o catálogo da obra é o do fabricante da figura: caixa de outra marca no projeto continua no corte esquemático (nunca a foto de um produto pelo outro). */
  /* ⚠ NA TABELA SÓ O MODELO DA CAIXA SIFONADA USADA (28/12/2026, o Rogério no HID-04: a tabela listava quatro caixas e o projeto tem uma). O tamanho sai do modelo ("100x100x50");
     sem casar com o catálogo, fica a lista inteira: melhor conferir com o fabricante do que sumir com a tabela. */
  function soSifonadaUsada(c, itens) {
    var R = c && (c.redeTotal || c.rede), usados = {}; arr(R && R.pecas).forEach(function (k) { if (k.peca === "caixa_sifonada") usados[txt(k.dn).replace(/\s/g, "").toLowerCase()] = 1; });
    var f = itens.filter(function (q) { var m = txt(q.descricao).match(/SIFONADA\D*(\d+)\s*X\s*(\d+)\s*X\s*(?:DN\s*)?(\d+)/i); return !m || usados[m[1] + "x" + m[2] + "x" + m[3]]; });
    return f.length ? f : itens;
  }
  function itensCatalogo(tipos, c) { var cat = CAT(); return cat ? soSifonadaUsada(c, arr(tipos).reduce(function (acc, t) { return acc.concat(arr(cat.porTipo(t))); }, [])).slice(0, K2.catMax) : []; }
  function sifonadaComFoto(c, tipos) {
    var it = itensCatalogo(tipos, c);
    if (!it.length || !it.every(function (q) { return /amanco/i.test(txt(q.fabricante)); })) return null;
    if (familiasTigre(c, "hid-caixa-sifonada", /tigre/i).length) return null;
    return ICONES && ICONES["fig:amanco-sifonada-foto"] && ICONES["fig:amanco-sifonada-corte"] ? it : null;
  }
  function painelSifonada(D, c, x, y, w, yMax, h, tipos) {
    var it = sifonadaComFoto(c, tipos); if (!it) return false;
    var H = yMax - y, a1 = Math.min(H * 0.36, w * 0.62), a2 = Math.min(H * 0.22, w * 0.45);
    figura(D, "amanco-sifonada-corte", x, y, w, a1);
    figura(D, "amanco-sifonada-foto", x, y + a1 + KF.folga, w, a2);
    var yy = y + a1 + a2 + KF.folga * 2, letras = [];
    it.forEach(function (q) { Object.keys(q.dim || {}).forEach(function (k) { if (letras.indexOf(k) < 0) letras.push(k); }); });
    var wCod = w * 0.17, wCol = Math.min(w * 0.12, (w * 0.42) / Math.max(1, letras.length)), wDesc = w - wCod - wCol * letras.length, lh = h * 1.9;
    function linhaTab(cels, fundo) {
      var xx = x, larguras = [wCod, wDesc].concat(letras.map(function () { return wCol; }));
      poliCheio(D, [[x, yy], [x + w, yy], [x + w, yy + lh], [x, yy + lh]], fundo, "#8a9097", 0.13);
      cels.forEach(function (t, i) {
        if (i) D.add('<line x1="' + n(xx) + '" y1="' + n(yy) + '" x2="' + n(xx) + '" y2="' + n(yy + lh) + '" stroke="#8a9097" stroke-width="0.13" data-cam="HID-TITULO"/>');
        var s0 = txt(t), hh = h; if (i === 1) { while (s0.length > 4 && larg(s0, hh) > larguras[i] - 2) s0 = s0.slice(0, -1); }
        D.texto(xx + (i === 1 ? 1 : larguras[i] / 2), yy + lh * 0.68, s0, hh, { al: i === 1 ? "E" : "C" }); xx += larguras[i];
      });
      yy += lh;
    }
    linhaTab(["CÓDIGO", "DESCRIÇÃO"].concat(letras), KF.cab);
    it.forEach(function (q) { linhaTab([q.codigo, txt(q.descricao).replace(/^CORPO\s+/i, "")].concat(letras.map(function (k) { return q.dim && q.dim[k] != null ? String(q.dim[k]) : "-"; })), "#ffffff"); });
    D.texto(x, yy + h * 1.3, "Medidas em mm, com as letras do desenho.", h * 0.9, { cor: KF.cinza }); yy += h * 2.4;
    var f0 = it[0].fonte || {};
    var yL = lista(D, c, x, yy, w, yMax - h * 2, ["Grelha e porta-grelha no nível do piso acabado.", "Entradas DN 40 (lavatório, ralo do box) acima do fecho hídrico.", "Fecho hídrico >= 50 mm (NBR 8160).", "Saída no DN da planta, com declividade igual ou maior que a mínima do DN."], h);
    lista(D, c, x, Math.min(yL + h * 0.4, yMax - h * 1.4), w, yMax + h, ["Fonte: Amanco Wavin, figuras e medidas da ficha do fabricante" + (f0.pagina ? ", p. " + f0.pagina : "") + "."], h * 0.9, KF.cinza);
    return true;
  }
  /* ------------------------------------------------------------ DETALHE DOS REGISTROS (26/12/2026, pedido do Rogério: gaveta, pressão e esfera)
     Tudo vem do catálogo (js/hidfotos.js): foto, desenho cotado, uso, limites, tabela de medidas e página. O tipo, a variante e o DN são os do MODELO;
     sem registro no modelo (detalhe avulso da prancha manual), mostra os três com a variante mais comum. */
  var REGS = [["registro_gaveta", "REGISTRO DE GAVETA", "RG", "bruto"], ["registro_pressao", "REGISTRO DE PRESSÃO", "RP", "acabamento"], ["registro_esfera", "REGISTRO DE ESFERA", "RE", "soldavel"]];
  function registrosDoProjeto(c) {
    var ac = arr(c.rede && c.rede.acessorios);
    if (!ac.length) ac = arr(c.modelo && c.modelo.estado && c.modelo.estado.instalacoes && c.modelo.estado.instalacoes.acessorios);
    var out = [];
    REGS.forEach(function (R) {
      var qs = ac.filter(function (a) { return a && a.acessorio === R[0]; });
      if (!qs.length) return;
      var porV = {}; qs.forEach(function (a) { var v = txt(a.variante) || R[3]; (porV[v] = porV[v] || []).push(a); });
      var v0 = Object.keys(porV).sort(function (a, b) { return porV[b].length - porV[a].length || a.localeCompare(b); })[0];
      var porDn = {}; qs.forEach(function (a) { if (a.dn) porDn[a.dn] = (porDn[a.dn] || 0) + 1; });
      var dns = Object.keys(porDn).map(Number).sort(function (a, b) { return a - b; });
      var dnM = dns.slice().sort(function (a, b) { return porDn[b] - porDn[a] || a - b; })[0];
      out.push({ tipo: R[0], nome: R[1], sigla: R[2], variante: v0, material: porV[v0][0].material, dn: dnM, dns: dns, porDn: porDn, qtd: qs.length });
    });
    if (!out.length) out = REGS.map(function (R) { return { tipo: R[0], nome: R[1], sigla: R[2], variante: R[3], dns: [], porDn: {}, qtd: 0 }; });
    return out;
  }
  function painelRegistros(D, c, x, y, w, yMax, h) {
    var HF = dep("HidFotos", "./hidfotos.js"), L = registrosDoProjeto(c), alt = (yMax - y) / Math.max(L.length, 1), xP = x, wP = w;
    /* 28/12/2026 (pedido 226): empilhados numa coluna, os registros deixavam dois terços da folha em branco. Com largura, cada registro ganha a coluna dele: foto e desenho cotado grandes em cima, texto e tabela embaixo */
    var lado = L.length > 1 ? w / L.length >= K2.detalhe.regCol : w >= K2.detalhe.regCol * 1.4, wC = lado ? Math.min(w / L.length, K2.detalhe.regCol * 1.7) : w; if (lado) alt = yMax - y;
    var cheio = lado || alt >= K2.detalhe.regAlt;   /* cada registro com altura de sobra na coluna: a mesma composição (figuras grandes em cima, texto e tabela embaixo), em vez de uma foto pequena e um vão até o próximo */
    var yEmp = y;
    L.forEach(function (r, i) {
      if (lado) { x = xP + i * wC; w = wC - 6; }
      /* empilhados, um começa onde o outro acaba: em fatias iguais da célula sobrava um vão entre eles */
      var y0 = lado ? y : yEmp, p = HF && HF.daPeca ? HF.daPeca({ tipo: r.tipo, variante: r.variante, material: r.material, dn: r.dn || 25 }) : null;
      D.texto(x, y0 + h * 1.3, r.nome + (r.dn ? " DN " + r.dn : "") + " (" + r.sigla + ")", h * 1.25, { peso: 0.2 });
      var yi = y0 + h * 2.4, temTab = !!(p && p.cotas), hImg = Math.max(14, alt - h * 2.4 - (temTab ? h * 3.8 + 1 : 0) - h * 2.6), xT = x, yL = yi, wL = 0;
      if (cheio) hImg = Math.min(hImg - h * 11, w * (lado ? 0.62 : 0.5)); else hImg = Math.min(hImg, w * 0.34);   /* a altura que a foto e o desenho usam de verdade: o resto era vão entre a figura e a tabela */
      if (p && cheio) { var idL = txt(p.foto).replace(/^img\//, "").replace(/\.jpg$/, ""); var fA = figura(D, idL, x, yi, w * 0.38, hImg), fB = figura(D, idL + "-d", x + w * 0.42, yi, w * 0.56, hImg); if (fA || fB) yL = yi + hImg + h * 0.8; }
      else if (p) {
        var id = txt(p.foto).replace(/^img\//, "").replace(/\.jpg$/, "");
        var f1 = figura(D, id, x, yi, w * 0.2, hImg), f2 = figura(D, id + "-d", x + w * 0.21, yi, w * 0.3, hImg);
        if (f1 || f2) xT = x + w * 0.53;
      }
      var ls = [];
      if (p) ls = [p.titulo].concat(p.dados.slice(0, 3));
      if (r.qtd) ls.push("No projeto: " + r.qtd + " un" + (r.dns.length ? " (" + r.dns.map(function (d) { return r.porDn[d] + " x DN " + d; }).join(", ") + ")" : "") + ".");
      wL = lista(D, c, xT, yL, x + w - xT, cheio ? y0 + alt : yi + hImg, ls, h);
      var yt = cheio ? wL + h * 0.8 : yi + hImg + 1;
      if (temTab) {
        var pares = []; p.cab.forEach(function (k, j) { if (p.cotas[j] != null && p.cotas[j] !== "") pares.push([k, p.cotas[j]]); });
        if (pares.length) yt = tabCotas(D, x, yt, w, pares, Math.min(h, 2.1));
      }
      if (p) D.texto(x, yt + h * 1.2, "Fonte: " + HF.origem(p) + (p.codigo ? ", código " + p.codigo : "") + ". Medidas em mm.", h * 0.86, { cor: KF.cinza });
      yEmp = Math.max(p ? yt + h * 1.2 : wL, yi + hImg) + h * 3;
    });
    return true;
  }
  /* o kit da bacia com válvula pela peça real (js/hiddetreal.js kitBacia). null = o modelo não tem a bacia e a válvula juntas: sai o painel de linha */
  function nomeDoTipo(f) { var HF = dep("HidFamilias", "./hidfamilias.js"), F = null; try { F = HF && HF.porId ? HF.porId(f.famId) : null; } catch (e) { F = null; } var t = arr(F && F.tipos).filter(function (q) { return q.id === f.tipoId; })[0]; return txt(t && t.nome); }
  function kitReal(c, w, hMax, h) {
    var DR = DETREAL(); if (!DR || !DR.kitBacia) return null; var H = ferrDetReal(c);
    try { return DR.kitBacia(c, H, { w: w, hMax: hMax, h: h, avisos: c.avisos }); } catch (e) { c.avisos.push("Kit da bacia com válvula: " + (e && e.message || e)); return null; }
  }
  function painelKitTexto(D, c, kr, x, y, w, yMax, h) {
    var fs = arr(c.modelo.estado.familias), v = fs.filter(function (f) { return f.id === kr.valvula; })[0], b = fs.filter(function (f) { return f.id === kr.bacia; })[0], ls = [];
    [["Válvula: ", v], ["Bacia: ", b]].forEach(function (q) { var nm = q[1] ? nomeDoTipo(q[1]) : ""; if (nm) ls.push(q[0] + nm + "."); });
    ls.push("Alturas medidas do piso acabado, como no modelo. Conferir com a ficha do metal e da louça comprados antes de fechar a parede.");
    lista(D, c, x, y, w, yMax, ls, h);
  }
  var PAINEIS = [
    { id: "kit", titulo: "KIT DA BACIA COM VÁLVULA (vista)", cat: ["valvula_descarga"] },
    { id: "cs", titulo: "CAIXA SIFONADA (corte)", cat: ["caixa_sifonada"] },
    { id: "cit", titulo: "CAIXA DE INSPEÇÃO TIGRE DN 100", cat: ["caixa_inspecao"] },
    { id: "ci", titulo: "CAIXA DE INSPEÇÃO (corte)", cat: ["caixa_inspecao"] },
    { id: "cg", titulo: "CAIXA DE GORDURA (corte)", cat: ["caixa_gordura"] },
    { id: "reg", titulo: "REGISTROS (gaveta, pressão, esfera)", cat: [] },
    { id: "bar", titulo: "BARRILETE (esquema)", cat: [] },
    { id: "res", titulo: "RESERVATÓRIO (corte)", cat: ["reservatorio_caixa_dagua"] },
    { id: "calha", titulo: "CALHA EMBUTIDA E LADRÃO (corte)", cat: [] },
    { id: "hm", titulo: "HIDRÔMETRO E ABRIGO (vistas da peça)", cat: [] }
  ];
  /* os painéis que o PROJETO tem (F8, M9): o detalhe da válvula de descarga só entra se houver ponto com válvula; o reservatório usa a caixa real */
  function paineisDe(r) {
    var af = r && r.sistemas && r.sistemas.agua_fria, temVD = arr(af && af.pontos).some(function (p) { return /valvula/.test(txt(p.aparelho)) && /bacia|mictorio/.test(txt(p.aparelho)); });
    var temCalha = arr(r && r.sistemas && r.sistemas.pluvial && r.sistemas.pluvial.calhas).some(function (x) { return x && x.bocal; });
    var E = EXISTE, temFam = function (re) { return !!E && Object.keys(E.fam).some(function (k) { return re.test(k); }); };
    return PAINEIS.filter(function (pn) {
      if (pn.id === "kit" && !temVD) return false; if (pn.id === "calha" && !temCalha) return false;
      if (pn.id === "hm") return !!E && temFam(/^hid-hidrometro$/);   /* só com hidrômetro no projeto (chamada avulsa, sem o que existe, não ganha o painel) */
      if (pn.id === "cit") return !!E && !!E.citReal;   /* só com a caixa do modelo ligada à rede: o detalhe é o corte da peça real */
      if (pn.id === "reg") return !!E && REGS.some(function (R) { return !!E.acess[R[0]]; });
      if (!E) return true;   /* sem o que existe (chamada avulsa): painéis como antes */
      if (pn.id === "cs") return !!E.pecas.caixa_sifonada || temFam(/caixa-sifonada/); if (pn.id === "ci") return !!E.cxOutra || temFam(/caixa-inspecao/);
      if (pn.id === "cg") return !!E.pecas.caixa_gordura || temFam(/caixa-gordura/);
      /* ⚠ 27/12/2026: a caixa d'água e o barrilete saem pela peça e pelos tubos do modelo (folha do reservatório). O "típico" repetia a caixa em outra folha, e o barrilete genérico mostrava ligação que o modelo não tem */
      if (pn.id === "res" || pn.id === "bar") return false;
      return true;
    });
  }
  /* O ARRANJO DOS DETALHES: grade de col × lin células iguais; o painel da PEÇA REAL (a caixa de inspeção em 1:5) ocupa a largura de K2.detalhe.largReal e a altura dele, e os outros dividem o que sobra embaixo.
     → { paginas: [[{ pn, x, y, w, h }]], folhas, col, lin, cw, ch }, na origem da área */
  function layoutDetalhes(geo, r) {
    var P0 = paineisDe(r), a = geo.area; P0 = P0.filter(function (p) { return p.id !== "reg"; }).concat(P0.filter(function (p) { return p.id === "reg"; }));   /* os registros por último: ficam com a sobra da linha */
    var KD0 = K2.detalhe, col = Math.max(1, Math.min(KD0.colunas, Math.floor(a.w / 110))), lin = Math.max(1, Math.min(KD0.linhas, Math.floor((a.h - K2.titulo) / 120))), cw = (a.w - 8) / col, H = a.h - 4, ch = H / lin;   // hid:ok largura/altura mínima de um painel e as margens da grade (mm de papel)
    var real = P0.filter(function (p) { return p.id === "cit"; })[0], span = 0, hR = EXISTE && EXISTE.citReal ? EXISTE.citReal.h + K2.titulo : 0, semLugar = false, paginas = [], outros = P0.slice();
    if (real) { for (var s = 1; s <= col && !span; s++) if (s * cw >= EXISTE.citReal.w) span = s; if (!span || hR > H) { semLugar = true; span = 0; } outros = P0.filter(function (p) { return p !== real; }); }   // hid:ok recuo do painel na célula
    /* 29/12/2026: o hidrômetro leva quatro vistas em escala; em célula pequena (folha A3, grade cheia) elas saíam na 1:50, ilegíveis e encavaladas — aí ele ganha a folha inteira */
    var hmS = cw < KD0.hmMin[0] || ch < KD0.hmMin[1] ? P0.filter(function (p) { return p.id === "hm"; })[0] : null;
    if (hmS) { outros = outros.filter(function (p) { return p !== hmS; }); P0 = P0.filter(function (p) { return p !== hmS; }); }
    if (span) {
      var pg = [{ pn: real, x: 0, y: 0, w: span * cw, h: hR }], sobra = H - hR, i;
      for (i = span; i < col && outros.length; i++) pg.push({ pn: outros.shift(), x: i * cw, y: 0, w: cw, h: hR });
      var nl = Math.min(Math.ceil(outros.length / col), Math.floor(sobra / KD0.linhaMin));
      for (i = 0; i < nl * col && outros.length; i++) pg.push({ pn: outros.shift(), x: (i % col) * cw, y: hR + Math.floor(i / col) * sobra / nl, w: cw, h: sobra / nl });
      paginas.push(pg);
    }
    for (var k = 0; k < outros.length; k += col * lin) paginas.push(outros.slice(k, k + col * lin).map(function (p, j) { return { pn: p, x: (j % col) * cw, y: Math.floor(j / col) * ch, w: cw, h: ch }; }));
    paginas.forEach(function (pg) { var u = pg[pg.length - 1]; if (u && u.pn.id === "reg") u.w = col * cw - u.x; });
    if (hmS) paginas.push([{ pn: hmS, x: 0, y: 0, w: col * cw, h: H }]);
    return { col: col, lin: lin, cw: cw, ch: ch, porFolha: col * lin, paginas: paginas, folhas: semLugar ? paginas.length + 1 : paginas.length, semLugar: semLugar };
  }
  function folhaDetalhes(c) {
    var D = c.D, a = c.geo.area, T = D.E.T, hCab = c.cabecalho ? K2.titulo : 0, geoD = { area: { x: a.x, y: a.y + hCab, w: a.w, h: a.h - hCab } }, lay = c.so ? null : layoutDetalhes(geoD, c.r), ini = 0, cxsReais = caixasReais(c.modelo);
    var cels = c.so ? [{ pn: PAINEIS.filter(function (p) { return p.id === c.so; })[0], x: 0, y: 0, w: a.w - 8, h: a.h - 4 - hCab }] : arr(lay.paginas[c.parte || 0]); if (lay) for (var ip = 0; ip < (c.parte || 0); ip++) ini += lay.paginas[ip].length;   // hid:ok as margens da grade (mm de papel)
    /* ⚠ 26/12/2026 (o Rogério: "a folha de detalhes está errada" — meia folha e desenho miúdo): cada detalhe é NUMERADO, com o título dele, ocupa a célula inteira e a letra é a de nota */
    /* dividindo a folha com o esquema ou o isométrico, o grupo leva o cabeçalho "DETALHES TÍPICOS" em cima dos painéis */
    var h = T.nota;
    if (hCab) tituloVistaRv(D, a.x + 4, a.y + 2, "DETALHES TÍPICOS", false);
    var nomesCol = []; Object.keys(c.colunas || {}).forEach(function (k) { var nm = c.colunas[k].nome; if (c.colunas[k].coluna && nomesCol.indexOf(nm) < 0) nomesCol.push(nm); });   /* só COLUNA sai do barrilete: o sub-ramal (SR-n) deriva dela */
    cels.forEach(function (ce, i) {
      var pn = ce.pn, cw = ce.w, ch = ce.h, px = a.x + 4 + ce.x, py = a.y + 2 + hCab + ce.y, gx = px + 2, gy = py + 20, gw = cw * 0.5, gh = ch * 0.55;
      if (pn.id === "cit" && c.citFora) { c.citFora.push({ px: px, py: py, cw: cw, ch: ch, h: h, num: ini + i + 1 }); return; }   /* a folha será ampliada: este entra depois, na escala 1:5 */
      var comFig = pn.id === "cg" && gordurasTigre(c).length > 0, alvT = pn.id === "ci" && ciAlvenaria(c).length > 0;
      var sr = pn.id === "cs" ? medeSifonada(c, h, cw - 9, ch - 24) : null;   // hid:ok o título do painel
      var comFoto = !sr && pn.id === "cs" && !!sifonadaComFoto(c, pn.cat), kr = pn.id === "kit" ? kitReal(c, cw - 9, ch - 21 - h * 8, h) : null;
      var tit = comFig ? "CAIXA DE GORDURA TIGRE DN 100" : alvT ? "CAIXA DE INSPEÇÃO DE " + (caixasInsp(c, false).every(function (q) { return q.tipoCaixa === "premoldado"; }) ? "CONCRETO PRÉ-MOLDADO" : "ALVENARIA") : comFoto ? "CAIXA SIFONADA" : kr ? "BACIA COM VÁLVULA (corte)" : pn.titulo;
      /* o título de cada detalhe é o mesmo das outras vistas (editável na folha como elas), um pouco menor para caber na célula */
      var kAntes = D._tituloK, wAntes = D._tituloMaxW; D._tituloK = 0.62; D._tituloMaxW = cw - 8;
      tituloVistaRv(D, px + 2, py + 2, tit, sr ? "ESC " + sr.d.escala : pn.id === "cit" ? "ESC 1:5" : kr ? kr.escala : pn.id === "hm" && hidrometrosDoModelo(c.modelo).length ? "ESCALAS INDICADAS" : comFoto || comFig || pn.id === "reg" ? "SEM ESCALA" : "ESQUEMÁTICO - SEM ESCALA", ini + i + 1); D._tituloK = kAntes; D._tituloMaxW = wAntes;
      if (sr) { painelSifonadaReal(D, c, sr, px + 2, py + 20, cw - 9, py + ch - 4, h); return; }
      if (comFoto && painelSifonada(D, c, px + 2, py + 20, cw - 9, py + ch - 4, h, pn.cat)) return;
      if (kr) { kr.desenhar(D, px + 2, py + 21); painelKitTexto(D, c, kr, px + 2, py + 21 + kr.h + h * 1.6, cw - 9, py + ch - 3, h); return; }
      if (pn.id === "reg") { painelRegistros(D, c, px + 2, py + 18, cw - 9, py + ch - 3, T.minimo); return; }
      var fnF = comFig ? painelGordura : alvT ? painelAlvenaria : null;
      if (pn.id === "cit" && painelInspTigre(D, c, px, py + K2.titulo - 4, cw, py + ch, h)) return;   // hid:ok o título deste painel é o de 62 %
      if (fnF && fnF(D, c, px + 2, py + 20, cw - 9, py + ch - 4, h)) return;
      /* a PEÇA MODELADA (a imagem da família, a mesma geometria do 3D) no canto do painel */
      var ICD = { cs: "fam-caixa-sifonada", ci: "fam-caixa-inspecao", cg: "fam-caixa-gordura", res: "fam-caixa-dagua", bar: "fam-caixa-dagua" }, ladoI = Math.min(ch * 0.34, cw * 0.32), yI = py + ch - ladoI - h * 2.5;   /* embaixo, à direita: a área livre do painel (a tabela do catálogo fica em cima) */
      /* ⚠ 27/12/2026 (HID-07 do Rogério: a foto da caixa d'água em cima das chamadas das colunas do barrilete): a foto entra DEPOIS das chamadas e só ocupa o que sobrou embaixo delas; sem sobra, não sai */
      function fotoDaPeca(yLivre) {
        if (!ICD[pn.id]) return;
        if (yLivre > yI) { ladoI = py + ch - h * 2.5 - yLivre; yI = yLivre; }
        if (ladoI >= K2.detalhe.fotoMin && iconeImagem(D, ICD[pn.id], px + cw - ladoI - 3, yI, ladoI)) D.texto(px + cw - 3, yI + ladoI + h * 1.2, "PEÇA MODELADA (família do sistema, 3D)", h * 0.9, { al: "D", cor: "#6b7280" });
      }
      if (pn.id === "bar" || pn.id === "res") { gw = cw * 0.56; gh = ch * 0.66; }   /* o esquema enche a célula */
      if (pn.id === "hm") { gw = cw * 0.6; gh = ch * 0.62; }   /* o painel do hidrômetro leva três vistas: a área dele é maior */
      var g = { x: gx, y: gy, w: gw, h: gh }, it;
      if (pn.id === "hm") it = pnHidrometro(D, g, hidrometrosDoModelo(c.modelo)[0] || { nome: "HM-01", av: { valores: {}, solidos: [] } }, h);
      else if (pn.id === "kit") it = pnKitBacia(D, g);
      else if (pn.id === "cs") it = pnCaixaSif(D, g);
      else if (pn.id === "ci") {
        /* a caixa de inspeção do MODELO: de PVC (Tigre/Amanco, a família) ou de alvenaria (o padrão quando não há a de catálogo) */
        var pcsCi = arr(c.modelo && c.modelo.estado && c.modelo.estado.instalacoes && c.modelo.estado.instalacoes.pecas).filter(function (k) { return /inspecao/.test(txt(k.peca)); });
        var alv = !pcsCi.some(function (k) { return /pvc|tigre|amanco/.test(JSON.stringify(k).toLowerCase()); });
        it = pnCaixa(D, g, ["TAMPA DE CONCRETO (removível, com alças)", "ENTRADA", "SAÍDA", "FUNDO COM CALHA (meia-cana)", "LASTRO / LAJE DE FUNDO DE CONCRETO"], true, alv);
      }
      else if (pn.id === "cg") {
        /* R04b: a TAMPA vem da caixa de gordura do MODELO (inst.Tampa da família, ex.: "hermética, revestida com o porcelanato do piso"); sem ela, o texto genérico */
        var cgT = arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).filter(function (f) { return f && f.famId === "hid-caixa-gordura" && f.inst && f.inst.Tampa; })
          .map(function (f) { return String(f.inst.Nome || "CG").split(" ")[0] + ": " + String(f.inst.Tampa); });
        it = pnCaixa(D, g, [cgT.length ? "TAMPA " + cgT.join("; ") : "TAMPA", "ENTRADA (cozinha)", "SAÍDA (abaixo do nível da gordura)", "SEPTO / CESTO", "FUNDO"], true, false);
      }
      else if (pn.id === "bar") it = pnBarrilete(D, g, nomesCol);
      else if (pn.id === "calha") it = pnCalhaEmbutida(D, g, c.r);
      else if (cxsReais.length) it = pnReservatorioReal(D, g, cxsReais[0]);
      else it = pnCaixa(D, g, ["TAMPA", "ENTRADA COM BOIA", "SAÍDA (barrilete)", "NÍVEL DE OPERAÇÃO", "LIMPEZA"], false);
      var yFim = chamadas(D, it, gx + gw + cw * 0.06, gy, gy + gh, h, px + cw - 3);
      var yT = Math.max(gy + gh, yFim) + T.nota * 2;
      fotoDaPeca(yFim);
      if (it.fonte) { c.AP.quebrar(it.fonte, h, cw - 6).forEach(function (ln, q) { D.texto(px + 2, yT + q * h * K2.notaLinha, ln, h, {}); }); yT += h * K2.notaLinha * 2 + K2.notaEntre; }
      if (pn.id === "hm") tabelaHidrometros(D, c, px + 2, yT, cw - 6, py + ch - 2, hidrometrosDoModelo(c.modelo));
      else if (pn.id === "res" && cxsReais.length) tabelaCaixasReais(D, c, px + 2, yT, cw - 6, py + ch - 2, cxsReais);
      else if (pn.id === "ci" && ciAlvenaria(c).length) tabelaCiAlvenaria(D, c, px + 2, yT, cw - 6, py + ch - 2, ciAlvenaria(c));
      else if (pn.cat.length) tabelaCatalogo(D, c, px + 2, yT, cw - 6, pn.cat, py + ch - 2);
      else if (pn.id === "calha") D.texto(px + 2, yT + h, "Bocal, lâmina e ladrão de cada telhado: memorial de cálculo.", h, {});
      else D.texto(px + 2, yT + h, "Registros e DN conforme o esquema vertical e a planta de água fria.", h, {});
    });
    c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
    /* a folha com um detalhe em escala (caixa de inspeção, caixa sifonada, abrigo do hidrômetro) não pode dizer "SEM ESCALA" no carimbo: cada vista traz a dela */
    return { escala: cels.some(function (ce) { return ce.pn.id === "cit" || (ce.pn.id === "hm" && hidrometrosDoModelo(c.modelo).length) || (ce.pn.id === "cs" && medeSifonada(c, h, ce.w - 9, ce.h - 24)); }) ? "INDICADA" : "SEM ESCALA" };   // hid:ok as margens do título do painel, as mesmas do desenho
  }

  /* ------------------------------------------------------------ QUADRO DE MATERIAIS (com o ícone da peça) */
  /* O QUADRO DAS PRANCHAS DO HIDRO É SÓ DO HIDRO (15/11/2026 — HID-R00 (58) saiu com um grupo "ELÉTRICA" — caixa 4x2, caixa octogonal, eletroduto corrugado —
     que é da prancha da elétrica): fica só quem tem camada de sistema do hidrossanitário (CAMADA_SIS: AF, AQ, ES, VE, AP, incêndio, indústria, gás) e o grupo
     "louças, metais e equipamentos" (sistema ""). Elétrica, ar, frigorígeno, bandeja e dreno de climatização saem. */
  function soHidro(L) { return arr(L).filter(function (x) { var s = txt(x && x.sistema); return s === "" || Object.prototype.hasOwnProperty.call(CAMADA_SIS, s); }); }
  /* a condensadora e a evaporadora são da prancha de climatização (25/12/2026: saíam no quadro do hidro, entre as louças). Fica só a que o hidro lançou como RESERVA DE ESPAÇO, que a lista
     já escreve como "não compra no hidro" */
  function famDoQuadro(f) { return !/^ra-clim-/.test(txt(f && f.famId)) || /\breserva\b/i.test(txt(f.comentarios) + " " + txt(f.inst && (f.inst.Nome || f.inst.nome))); }
  function linhasQuadro(c) {
    var PC = PEC(), B = BI(), est = c.modelo && c.modelo.estado, L = null;
    try { if (PC && B && est) L = PC.listaMaterial(B.qto(est, c.modelo.avaliarFam), arr(est.familias).filter(famDoQuadro)); } catch (e) { L = null; }
    if (!L) return null;
    L = soHidro(L);
    var por = {}, ordem = [], SO = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "industrial", "gas", ""];
    L.forEach(function (x) {
      var fD = /^hid-[a-z0-9-]+$/.test(txt(x.descricao)) && dep("HidFamilias", "./hidfamilias.js"), fF = fD && fD.porId ? fD.porId(txt(x.descricao)) : null;
      if (fF && fF.nome) { var x2 = {}; for (var kx in x) if (Object.prototype.hasOwnProperty.call(x, kx)) x2[kx] = x[kx]; x2.descricao = fF.nome; x = x2; }   /* o quadro diz "Ralo linear", nunca o código interno da família (22/12/2026) */
      var k = txt(x.sistema) + "|" + txt(x.descricao) + "|" + txt(x.unidade);
      if (!por[k]) { por[k] = { sistema: txt(x.sistema), descricao: txt(x.descricao), unidade: txt(x.unidade) || "un", icone: txt(x.icone) || (/transposi/i.test(txt(x.descricao)) ? "cx-curva-transposicao" : ""), quantidade: 0, catalogo: x.catalogo || null, produto: txt(x.produto), produtoCodigo: txt(x.produtoCodigo), produtoFabricante: txt(x.produtoFabricante), material: x.classe === "conexao" || x.classe === "peca" ? txt(x.material) : "" }; ordem.push(k); }
      if (typeof x.quantidade === "number") por[k].quantidade += x.quantidade;
    });
    if (QUA()) return QUA().ordenar(ordem.map(function (k) { return por[k]; }), SO);   /* a ordem dos cartões (bitola em número): o item do balão é a posição nesta lista */
    function cls(i) { return /^tubo-/.test(i) ? 0 : /^cx-/.test(i) ? 1 : /^ac-/.test(i) ? 2 : /^pc-/.test(i) ? 3 : 4; }
    return ordem.map(function (k) { return por[k]; }).sort(function (a, b) { var sa = SO.indexOf(a.sistema), sb = SO.indexOf(b.sistema); return (sa < 0 ? 99 : sa) - (sb < 0 ? 99 : sb) || cls(a.icone) - cls(b.icone) || (a.descricao < b.descricao ? -1 : 1); });
  }
  /* o ícone vetorial da peça (a mesma convenção da planta: tubo cheio na cor do sistema, conexão branca com contorno) */
  function iconePeca(D, ic, sis, x, y, w, h) {
    var cor = (D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"] || {}).cor || "#000", e = h * 0.3, cx = x + w / 2, cy = y + h / 2;
    function P(pts) { poliCheio(D, pts, "#ffffff", "#000", K2.contornoTubo * 1.5); }
    if (/^tubo-/.test(ic)) { poliCheio(D, [[x + 1, cy - e / 2], [x + w - 1, cy - e / 2], [x + w - 1, cy + e / 2], [x + 1, cy + e / 2]], cor, "#000", K2.contornoTubo); return; }
    if (/joelho90/.test(ic)) { P([[x + 1, cy - e / 2], [cx + e / 2, cy - e / 2], [cx + e / 2, y + h - 0.5], [cx - e / 2, y + h - 0.5], [cx - e / 2, cy + e / 2], [x + 1, cy + e / 2]]); return; }
    if (/transposicao/.test(ic)) { P([[x + 1, cy - e / 2], [cx - w * 0.28, cy - e / 2], [cx - w * 0.2, cy - h * 0.34], [cx + w * 0.2, cy - h * 0.34], [cx + w * 0.28, cy - e / 2], [x + w - 1, cy - e / 2], [x + w - 1, cy + e / 2], [cx + w * 0.28 - e, cy + e / 2], [cx + w * 0.2 - e * 0.6, cy - h * 0.34 + e], [cx - w * 0.2 + e * 0.6, cy - h * 0.34 + e], [cx - w * 0.28 + e, cy + e / 2], [x + 1, cy + e / 2]]); return; }   /* a curva de transposição: tubo com o arco por cima */
    if (/joelho45|curva/.test(ic)) { P([[x + 1, cy - e / 2], [cx, cy - e / 2], [cx + h * 0.35, y + h - 0.8], [cx + h * 0.35 - e, y + h - 0.3], [cx - e * 0.3, cy + e / 2], [x + 1, cy + e / 2]]); return; }
    if (/juncao/.test(ic)) { P([[x + 1, cy - e / 2], [x + w - 1, cy - e / 2], [x + w - 1, cy + e / 2], [cx + e, cy + e / 2], [cx + e * 2.2, y + h - 0.3], [cx + e * 1.2, y + h - 0.3], [cx, cy + e / 2], [x + 1, cy + e / 2]]); return; }
    if (/-te/.test(ic)) { P([[x + 1, cy - e / 2], [x + w - 1, cy - e / 2], [x + w - 1, cy + e / 2], [cx + e / 2, cy + e / 2], [cx + e / 2, y + h - 0.3], [cx - e / 2, y + h - 0.3], [cx - e / 2, cy + e / 2], [x + 1, cy + e / 2]]); return; }
    if (/reducao|bucha/.test(ic)) { P([[x + 1.5, cy - e * 0.8], [cx, cy - e * 0.8], [x + w - 1.5, cy - e * 0.4], [x + w - 1.5, cy + e * 0.4], [cx, cy + e * 0.8], [x + 1.5, cy + e * 0.8]]); return; }
    if (/luva|tampao|cap/.test(ic)) { P([[cx - w * 0.2, cy - e * 0.7], [cx + w * 0.2, cy - e * 0.7], [cx + w * 0.2, cy + e * 0.7], [cx - w * 0.2, cy + e * 0.7]]); return; }
    if (/^ac-/.test(ic)) { D.poli([[cx - h * 0.4, cy - h * 0.3], [cx + h * 0.4, cy + h * 0.3], [cx + h * 0.4, cy - h * 0.3], [cx - h * 0.4, cy + h * 0.3]], "HID-SIMBOLO", true); return; }
    if (/^pc-/.test(ic)) { P([[cx - h * 0.4, cy - h * 0.4], [cx + h * 0.4, cy - h * 0.4], [cx + h * 0.4, cy + h * 0.4], [cx - h * 0.4, cy + h * 0.4]]); for (var g = 1; g < 4; g++) D.linha(cx - h * 0.4 + h * 0.2 * g, cy - h * 0.3, cx - h * 0.4 + h * 0.2 * g, cy + h * 0.3, "HID-COTA"); return; }
    if (/bacia/.test(ic)) { var o = []; for (var k = 0; k <= 12; k++) { var t = Math.PI * k / 12; o.push([cx - w * 0.15 + Math.sin(t) * w * 0.3, cy - Math.cos(t) * h * 0.38]); } o.push([cx - w * 0.15, cy + h * 0.38]); P(o); return; }
    if (/chuveiro|ducha/.test(ic)) { D.circ(cx, cy, h * 0.35, "HID-SIMBOLO"); D.ponto(cx, cy, h * 0.08, "#000"); return; }
    P([[cx - w * 0.3, cy - h * 0.35], [cx + w * 0.3, cy - h * 0.35], [cx + w * 0.3, cy + h * 0.35], [cx - w * 0.3, cy + h * 0.35]]);
    if (/lavatorio|cuba|pia|tanque/.test(ic)) D.circ(cx, cy, h * 0.15, "HID-SIMBOLO");
  }
  var NOME_SIS_Q = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", ventilacao: "VENTILAÇÃO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)", "": "LOUÇAS, METAIS E EQUIPAMENTOS" };
  /* QUADRO (21/11/2026, o Rogério: "letras minúsculas, a tabela com a descrição estreita e a quantidade lá na ponta"): a LETRA é fixa (K2.quadro.letra, nunca abaixo de
     letraMin = 2,5 mm impressos: a paginação só encolhe a ALTURA da linha) e a largura da tabela é a JUSTA do conteúdo: DESCRIÇÃO do tamanho da maior descrição (sem quebrar até
     K2.quadro.descMax) e ITEM/PEÇA/SISTEMA/UN/QUANT. do tamanho do que trazem, tudo encostado; a sobra do papel fica fora da tabela (centrada, ou dividida com outras vistas). */
  function letraQuadro() { return Math.max(K2.quadro.letra, K2.quadro.letraMin); }
  function largurasQuadro(linhas, wMax) {
    var Q = K2.quadro, h = letraQuadro(), hc = h * 1.08, p = Q.pad * 1.4, L = arr(linhas).filter(function (l) { return l && !l.grupo; }), w = {};
    function mx(f) { return L.reduce(function (m, l) { return Math.max(m, f(l)); }, 0); }
    function nq(l) { return br(l.quantidade, l.unidade === "m" ? 2 : 0); }
    w.item = Math.max(Q.itemMin, larg("ITEM", hc) + p, larg(String(Math.max(L.length, 10)), h) + p);
    w.peca = Q.icone + Q.pecaFolga;
    w.desc = Math.min(Q.descMax, Math.max(larg("DESCRIÇÃO", hc) + 2 * Q.pad, mx(function (l) { return larg(txt(l.descricao), h); }) + 2 * Q.pad));
    w.sis = Math.max(larg("SISTEMA", hc), mx(function (l) { return larg(CAMADA_SIS[l.sistema] || "-", hc); })) + p;
    w.un = Math.max(larg("UN", hc), mx(function (l) { return larg(txt(l.unidade), h); })) + p;
    w.qtd = Math.max(larg("QUANT.", hc), mx(function (l) { return larg(nq(l), h * 1.08); })) + p;
    var soGrupo = 0; Object.keys(NOME_SIS_Q).forEach(function (k) { soGrupo = Math.max(soGrupo, larg(NOME_SIS_Q[k], h * 1.1) + 2 * Q.pad + 4); });
    var tot = w.item + w.peca + w.desc + w.sis + w.un + w.qtd;
    if (tot < soGrupo) { w.desc += soGrupo - tot; tot = soGrupo; }
    if (wMax && tot > wMax) { var cort = Math.min(tot - wMax, w.desc - (larg("DESCRIÇÃO", hc) + 2 * Q.pad)); if (cort > 0) { w.desc -= cort; tot -= cort; } }
    w.total = tot; return w;
  }
  /* ETAPA 2: a última página do quadro quase vazia (a 3ª com 7 % do papel) some quando um passo menos de altura de linha cabe em menos páginas (a linha vai de 12 mm até K.auto.quadroLinhaMin) */
  function paginarQuadro(c, linhas, opc) {
    var melhor = null;
    for (var lin = K2.quadro.linha; lin >= K2.auto.quadroLinhaMin - 1e-9; lin -= 0.5) {
      var r = paginarQuadroCom(c, linhas, lin, opc);
      if (!melhor || r.paginas.length < melhor.paginas.length) melhor = r;
      if (r.paginas.length <= 1) break;
    }
    return melhor;
  }
  function quadroCom(linha) { var o = {}, Q = K2.quadro; for (var k in Q) if (Object.prototype.hasOwnProperty.call(Q, k)) o[k] = Q[k]; if (linha && linha < Q.linha) { o.linha = linha; o.icone = Math.min(Q.icone, linha - 1.5); } return o; }
  /* opc.area = { w, h } da região do quadro (padrão: a área da folha); opc.nCol = nº de colunas (padrão: 2 em folha larga, 1 nas demais) */
  function paginarQuadroCom(c, linhas, lin, opc) {
    var a = opc && opc.area || c.geo.area, Q = K2.quadro, porCol = Math.floor((a.h - K2.titulo - Q.cab - 4) / lin), nCol = opc && opc.nCol || (a.w >= 2 * 280 ? 2 : 1), out = [], atual = null, col = 0, nl = 0, sisAnt = null;   // hid:ok largura mínima de uma coluna do quadro (mm)
    linhas.forEach(function (ln) {
      var precisa = ln.sistema !== sisAnt ? 2 : 1;
      if (!atual || nl + precisa > porCol) { if (atual && col + 1 < nCol) { col++; } else { atual = { cols: [] }; out.push(atual); col = 0; } atual.cols[col] = atual.cols[col] || []; nl = 0; sisAnt = null; precisa = 2; }
      atual.cols[col] = atual.cols[col] || [];
      if (ln.sistema !== sisAnt) { atual.cols[col].push({ grupo: NOME_SIS_Q[ln.sistema] || ln.sistema.toUpperCase(), sis: ln.sistema }); nl++; sisAnt = ln.sistema; }
      atual.cols[col].push(ln); nl++;
    });
    return { paginas: out, nCol: nCol, linha: lin, larg: largurasQuadro(linhas, (a.w - (nCol - 1) * Q.gap) / nCol), letra: letraQuadro() };
  }
  /* QUADRO DE MATERIAIS (14/11/2026 — o Rogério: "a tabela está horrível; organiza, descrição completa, e o ícone é a MESMA peça
     modelada — você já tem as imagens"). O ícone é a imagem da peça gerada da PRÓPRIA geometria do modelo (img/hid-pecas, a mesma
     malha do 3D: tools/gerar-hid-icones.js), carregada pela tela (opcoes.icones); sem ela, o ícone vetorial de antes.
     Cabeçalho escuro, faixa por sistema com a cor do sistema, linhas alternadas e numeradas, descrição INTEIRA (quebra em até 2
     linhas, nunca "..."), quantidade em destaque. */
  var ICONES = null;
  function iconeImagem(D, nome, x, y, lado) {
    var ic = ICONES && nome ? ICONES[nome] : null; if (!ic || !ic.jpeg) return false;
    IMAGENS = IMAGENS || {}; var key = "i" + nome.replace(/[^A-Za-z0-9]/g, "");
    IMAGENS[key] = { jpeg: ic.jpeg, pxW: ic.pxW, pxH: ic.pxH };
    D.add('<image data-im="' + key + '" x="' + n(x) + '" y="' + n(y) + '" width="' + n(lado) + '" height="' + n(lado) + '" preserveAspectRatio="none" href="' + ic.url + '"/>');
    return true;
  }
  /* QUADRO EM CARTÕES (js/hidquadro.js, 23/12/2026): a foto do catálogo, o nome e uma linha por bitola. A tabela de antes continua para quem configurar quadro "tabela" */
  function fiacaoQuadro(D) {
    /* o texto do quadro mede e confere pela letra que SAI na folha (Arial, larguraNota); a medida da RomanS é 28 a 42 % maior e deixava só duas colunas na A1 */
    return { letra: letraQuadro(), larg: function (s, h) { return larguraNota(String(s).replace(/×/g, "x"), h) * K2.quadro.folgaLarg; }, texto: textoArial, nomeSis: NOME_SIS_Q, imagem: iconeImagem, vetor: iconePeca,
             corSis: function (sis) { var cam = D && D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"]; return sis && cam ? cam.cor : "#6b7280"; } };
  }
  /* obst: o texto como OBSTÁCULO dos rótulos (D.tb) também com a largura real: o título de uma vista empurrava os rótulos da vista ao lado, onde não havia letra nenhuma */
  function textoArial(D, x, y, s0, h, o, obst) {
    var o2 = { semCaixa: true }, k; for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) o2[k] = o[k];
    D.texto(x, y, s0, h, o2); if (!txt(s0)) return;
    var w = larguraNota(txt(s0), h), x0 = o2.al === "D" ? x - w : o2.al === "C" ? x - w / 2 : x, yb = y - 0.76 * h, yf = y + 0.18 * h;   // hid:ok a mesma caixa de texto do desenhador (js/acopranchas.js DP.texto)
    if (obst && D.tb && D.tb.length) D.tb[D.tb.length - 1] = [x0, yb, x0 + w, yf];
    if (D.caixas) D.caixas.push({ s: txt(s0), p: [[x0, yb], [x0 + w, yb], [x0 + w, yf], [x0, yf]] });
  }
  function areaCartoes(a) { return { w: a.w - 2, h: a.h - K2.titulo - 4 }; }   // hid:ok respiro da folha (mm)
  function paginarCartoes(c, linhas) { return QUA().paginar(linhas, areaCartoes(c.geo.area), fiacaoQuadro(null)); }
  function comCartoes(cfg) { return !!QUA() && !(cfg && cfg.quadroTabela); }
  function folhaQuadro(c) {
    if (c.quadroCartoes && c.quadroPagina) {
      var aC = c.geo.area, rC = c.quadroCartoes, sobraC = Math.max(0, aC.w - rC.larg.total);
      tituloVistaRv(c.D, aC.x + 4, aC.y + 2, c.titulo, false, c.quadroSub || "Quantidades do modelo (tubo em m, peças em un) - a mesma lista do memorial e da planilha");
      QUA().desenhar(c.D, rC, c.quadroPagina, aC.x + (c.quadroEsq ? 0 : sobraC / 2), aC.y + K2.titulo + 2, fiacaoQuadro(c.D));
      c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
      return { escala: "-" };
    }
    var D = c.D, a = c.geo.area, T = D.E.T, Q = quadroCom(c.quadroLinha), pg = c.quadroPagina, h = letraQuadro();
    tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, false, c.quadroSub || "Quantidades do modelo (tubo em m, peças em un) - a mesma lista do memorial e da planilha");
    if (!pg) { D.texto(a.x + K2.erroX, a.y + K2.vazioY, "Lista de material indisponível (js/hidpecas.js não carregou): não verificado.", T.nota, { cor: K2.vermelho }); return { escala: "-" }; }
    var nCol = c.quadroNCol, item = c.quadroItem0 || 0, W = c.quadroLarg;
    if (!W) { var todas = []; pg.cols.forEach(function (cl0) { arr(cl0).forEach(function (l0) { if (!l0.grupo) todas.push(l0); }); }); W = largurasQuadro(todas, (a.w - (nCol - 1) * Q.gap) / nCol); }
    var ws = [W.item, W.peca, W.desc, W.sis, W.un, W.qtd], cwTot = W.total, blocoW = nCol * cwTot + (nCol - 1) * Q.gap, xIni = c.quadroEsq ? a.x : a.x + Math.max(0, (a.w - blocoW) / 2), padQ = Q.pad * 0.7;
    function corSis(sis) { var cam = D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"]; return sis && cam ? cam.cor : "#6b7280"; }
    pg.cols.forEach(function (lin, ci) {
      var x0 = xIni + ci * (cwTot + Q.gap), y = a.y + K2.titulo, xs = [x0]; ws.forEach(function (w) { xs.push(xs[xs.length - 1] + w); });
      var cab = ["ITEM", "PEÇA", "DESCRIÇÃO", "SISTEMA", "UN", "QUANT."];
      D.fundo(x0, y, cwTot, Q.cab, Q.corCab);
      cab.forEach(function (t, k) { D.texto(k === 2 ? xs[k] + Q.pad : (k === 5 ? xs[6] - padQ : (xs[k] + xs[k + 1]) / 2), y + Q.cab / 2 + h * 0.36, t, h, { al: k === 2 ? "E" : (k === 5 ? "D" : "C"), cor: "#000000" }); });
      y += Q.cab;
      var zebra = 0, sisG = "";
      lin.forEach(function (ln) {
        if (ln.grupo) {
          sisG = ln.sis != null ? ln.sis : sisG;
          D.fundo(x0, y, cwTot, Q.grupo, Q.corGrupo); D.fundo(x0, y, 1.6, Q.grupo, corSis(ln.sis));
          D.texto(x0 + Q.pad + 1.5, y + Q.grupo / 2 + h * 1.1 * 0.36, ln.grupo, h * 1.1, { peso: 0.24, cor: "#1f2937" });
          y += Q.grupo; zebra = 0; return;
        }
        item++;
        var yb = y + Q.linha / 2 + h * 0.36;
        if (zebra++ % 2) D.fundo(x0, y, cwTot, Q.linha, Q.corZebra);
        if (!iconeImagem(D, ln.icone, xs[1] + (ws[1] - Q.icone) / 2, y + (Q.linha - Q.icone) / 2, Q.icone)) iconePeca(D, ln.icone, ln.sistema, xs[1] + (ws[1] - Q.icone) / 2, y + (Q.linha - Q.icone) / 2 + Q.icone * 0.2, Q.icone, Q.icone * 0.6);
        D.texto((xs[0] + xs[1]) / 2, yb, dois(item), h, { al: "C", cor: "#6b7280" });
        var ls = c.AP.quebrar(ln.descricao, h, ws[2] - Q.pad * 1.2);
        if (ls.length > 2) { ls = [ls[0], ls.slice(1).join(" ")]; }
        var y0d = y + Q.linha / 2 - (ls.length - 1) * h * 0.62 + h * 0.36;
        ls.forEach(function (sl, k2) { D.texto(xs[2] + Q.pad, y0d + k2 * h * 1.24, sl, h, {}); });
        D.texto((xs[3] + xs[4]) / 2, yb, (CAMADA_SIS[ln.sistema] || "-"), h, { al: "C", cor: corSis(ln.sistema), peso: 0.2 });
        D.texto((xs[4] + xs[5]) / 2, yb, ln.unidade, h, { al: "C" });
        D.texto(xs[6] - padQ, yb, br(ln.quantidade, ln.unidade === "m" ? 2 : 0), h * 1.08, { al: "D", peso: 0.24 });
        y += Q.linha; D.linha(x0, y, x0 + cwTot, y, "HID-COTA");
      });
      D.linha(x0, a.y + K2.titulo, x0, y, "HID-TABELA"); D.linha(x0 + cwTot, a.y + K2.titulo, x0 + cwTot, y, "HID-TABELA"); D.linha(x0, y, x0 + cwTot, y, "HID-TABELA");
    });
    c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
    return { escala: "-" };
  }

  /* ------------------------------------------------------------ FOLHA DE NOTAS (o que não coube na coluna) */
  /* a folha de NOTAS em colunas: percorre os blocos (tabelas e listas) e devolve o índice da última coluna usada (0 = cabe em UMA coluna). `desenha` = D (desenha) ou null (só mede,
     com a MESMA conta do desenho): quem decide a letra e quem decide quantas folhas de notas são precisas usam a medida, nunca uma estimativa */
  function varrerNotas(blocos, a, T, AP0, cw, h, D) {
    var col = 0, y = a.y + K2.titulo + 2, yMax = a.y + a.h - 2;
    function prox() { col++; y = a.y + K2.titulo + 2; }
    arr(blocos).forEach(function (b) {
      if (b.tabela) {
        var hT = medirTabela(AP0, b, h, cw, T.titulo * 0.8); if (y + hT > yMax) prox();
        if (D) y = desenharTabela(D, AP0, b, a.x + col * (cw + 10), y, cw, h, T.titulo * 0.8); else y += hT;
        return;
      }
      if (y + h * 3 > yMax) prox();
      var x = a.x + col * (cw + 10);
      if (D) D.texto(x, y + T.titulo * 0.76, b.titulo, T.titulo * 0.8, { peso: 0.26, cor: b.cor });
      y += T.titulo * 1.4;
      b.itens.forEach(function (it, i) {
        var o = it && typeof it === "object" ? it : { t: txt(it) }, pre = b.numerar ? (i + 1) + "- " : "- ", ls = AP0.quebrar(o.t, h, cw - larg(pre, h));
        if (y + ls.length * h * K2.notaLinha > yMax) { prox(); x = a.x + col * (cw + 10); }
        if (D) D.texto(x, y + h * KI0(), pre, h, { cor: o.cor || b.cor });
        ls.forEach(function (s) { if (D) D.texto(x + larg(pre, h), y + h * KI0(), s, h, { cor: o.cor || b.cor }); y += h * K2.notaLinha; });
        y += K2.notaEntre;
      });
      y += K2.blocoEntre;
    });
    return col;
  }
  function geoNotas(a) { var larg0 = Math.min(160, a.w), nc = Math.max(1, Math.floor(a.w / (larg0 + 10))); return { nc: nc, cw: (a.w - (nc - 1) * 10) / nc }; }   // hid:ok largura de coluna de texto (mm)
  /* ⚠ 18/12/2026 (pendência do revisor, A3 do banheiro/casa1b): na A3 só cabe UMA coluna e a última tabela (CORES × TIPOS DE SISTEMA) passava para uma 2ª coluna que cai FORA do papel (x até 514 mm numa
     folha de 420) e por cima da coluna da legenda: 9 pares de texto se tocavam. A letra desce (a escada da coluna: nota, 92 %, 84 %, mínimo) até caber; se nem no mínimo cabe, os blocos que
     sobram vão para uma folha de NOTAS seguinte (cada folha com a letra cheia), em vez de sair do papel. A folha que já cabia na letra de sempre sai igual. */
  /* ⚠ no estilo padrão 0,84 × T.nota (2,5) = 2,1 = T.minimo: os dois últimos degraus COINCIDEM (a escada é a mesma da coluna, planejarColuna); o teste usa um estilo em que diferem.
     Limite conhecido, de propósito: um bloco maior que uma folha inteira não é partido (a 2ª coluna/folha só recebe blocos inteiros); o aviso "usar folha maior" é honesto e os cenários não chegam lá. */
  function escadaNotas(T) { return [T.nota, T.nota * 0.92, T.nota * 0.84, T.minimo]; }
  function letraNotas(blocos, a, T, AP0) {
    var g = geoNotas(a), esc = escadaNotas(T), k = 0;
    while (k < esc.length && varrerNotas(blocos, a, T, AP0, g.cw, esc[k], null) >= g.nc) k++;
    return k < esc.length ? esc[k] : null;
  }
  function paginarNotas(blocos, a, T, AP0) {
    blocos = arr(blocos); if (!blocos.length || letraNotas(blocos, a, T, AP0) != null) return [blocos];
    var g = geoNotas(a), pg = [], cur = [];
    blocos.forEach(function (b) { if (cur.length && varrerNotas(cur.concat([b]), a, T, AP0, g.cw, T.nota, null) >= g.nc) { pg.push(cur); cur = []; } cur.push(b); });
    if (cur.length) pg.push(cur);
    return pg;
  }
  function folhaNotas(c) {
    var D = c.D, a = c.geo.area, T = D.E.T, g = geoNotas(a);
    tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, false, "");
    var h = letraNotas(c.blocosExtra, a, T, c.AP); if (h == null) h = T.minimo;
    var col = varrerNotas(c.blocosExtra, a, T, c.AP, g.cw, h, D);
    if (col >= g.nc) c.avisos.push("Folha " + dois(c.n) + ": as notas passaram da área da folha — usar folha maior.");
    c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
    return { escala: "-" };
  }

  /* ------------------------------------------------------------ QR do portal da obra (módulos do qrcode-generator, vetor) */
  function desenharQr(D, texto, x, y, lado) {
    var lib = QRL(); if (!lib || !texto) return false;
    var q; try { q = lib(0, "M"); q.addData(String(texto)); q.make(); } catch (e) { return false; }
    var nm = q.getModuleCount(), m = 4, u = lado / (nm + 2 * m), r, cc;
    D.fundo(x, y, lado, lado, "#fff");
    for (r = 0; r < nm; r++) for (cc = 0; cc < nm; cc++) if (q.isDark(r, cc)) D.fundo(x + (cc + m) * u, y + (r + m) * u, u, u, "#000");
    return true;
  }

  /* o portal da obra: cfg.portal (link da placa/portal) ou, como sempre foi, o campo "QR do portal da obra" (cfg.qr) */
  function portalDe(cfg) { return txt(cfg && cfg.portal).trim() || txt(cfg && cfg.qr).trim(); }
  /* o link de UMA folha de ambiente = portal + ?amb=<id>[,<id>] (o endereço do portal não é inventado: sem portal, sem link) */
  function linkAmbientes(portal, ids) {
    portal = txt(portal).trim(); ids = arr(ids).map(function (x) { return txt(x).trim(); }).filter(function (x) { return x; });
    if (!portal || !ids.length) return "";
    var h = portal.indexOf("#"), base = h < 0 ? portal : portal.slice(0, h), fr = h < 0 ? "" : portal.slice(h);
    return base + (base.indexOf("?") < 0 ? "?" : "&") + K2.qrParam + "=" + encodeURIComponent(ids.join(K2.qrSep)) + fr;
  }
  /* os ambientes que a folha mostra: {ids, nomes} ou null (folha geral) */
  function ambDaDef(df, ambientes) {
    var ids = [], nomes = [];
    if (df && arr(df.ambientes).length) arr(df.ambientes).forEach(function (a) { if (a && (a.id || a.nome)) { ids.push(txt(a.id || a.nome)); nomes.push(txt(a.nome || a.id)); } });
    else if (df && df.ambiente) { var id = txt(df.ambiente), nm = id; arr(ambientes).forEach(function (a) { if (a && txt(a.id) === id && a.nome) nm = txt(a.nome); }); ids.push(id); nomes.push(nm); }
    return ids.length ? { ids: ids, nomes: nomes } : null;
  }
  /* o texto ao lado do QR, cortado para caber em `maxW` mm */
  function rotuloQrAmb(nomes, h, maxW) {
    var fim = K2.qrRotSep + K2.qrRotAmb, base = arr(nomes).join(K2.qrRotJunta), t = base + fim;
    while (larg(t, h) > maxW && base.length > 1) { base = base.slice(0, base.length - 1); t = base + K2.qrReticencia + fim; }
    return t;
  }

  /* ------------------------------------------------------------ CONFERÊNCIA: rótulo × tubo e rótulo × cota (além de rótulo × rótulo) */
  function segQuad(sg, q, enc) {
    /* o segmento atravessa o INTERIOR do quadrilátero do texto (encolhido de `enc` mm)? */
    var p0 = q[0], ux = q[1][0] - p0[0], uy = q[1][1] - p0[1], vx = q[3][0] - p0[0], vy = q[3][1] - p0[1], lu = Math.sqrt(ux * ux + uy * uy), lv = Math.sqrt(vx * vx + vy * vy);
    if (lu < 1e-9 || lv < 1e-9) return false;
    function loc(x, y) { var dx = x - p0[0], dy = y - p0[1]; return [(dx * ux + dy * uy) / lu, (dx * vx + dy * vy) / lv]; }
    var A = loc(sg[0], sg[1]), B = loc(sg[2], sg[3]), t0 = 0, t1 = 1, d = [B[0] - A[0], B[1] - A[1]];
    var lim = [[-d[0], A[0] - enc], [d[0], lu - enc - A[0]], [-d[1], A[1] - enc], [d[1], lv - enc - A[1]]];
    for (var i = 0; i < 4; i++) {
      var pp = lim[i][0], qq = lim[i][1];
      if (Math.abs(pp) < 1e-12) { if (qq < 0) return false; continue; }
      var r = qq / pp;
      if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return t0 < t1;
  }
  /* o ponto está dentro do quadrilátero do texto? (a chamada que NASCE dentro do próprio texto não acusa o próprio texto) */
  function pontoNoQuad(x, y, q) {
    var p0 = q[0], ux = q[1][0] - p0[0], uy = q[1][1] - p0[1], vx = q[3][0] - p0[0], vy = q[3][1] - p0[1], lu = Math.sqrt(ux * ux + uy * uy), lv = Math.sqrt(vx * vx + vy * vy);
    if (lu < 1e-9 || lv < 1e-9) return false;
    var dx = x - p0[0], dy = y - p0[1], a = (dx * ux + dy * uy) / lu, b = (dx * vx + dy * vy) / lv;
    return a >= 0 && a <= lu && b >= 0 && b <= lv;
  }
  function conferirFolha(caixas, chk) {
    var tubo = [], cota = [], cham = [], enc = K2.chamadaRota.enc;
    caixas.forEach(function (cx) {
      arr(chk && chk.chamadas).forEach(function (sg) { if (!pontoNoQuad(sg[0], sg[1], cx.p) && segQuad(sg, cx.p, enc) && cham.length < K2.parEx * 4) cham.push([cx.s, "chamada"]); });
      arr(chk && chk.tubos).forEach(function (sg) { if (segQuad(sg, cx.p, enc) && tubo.length < K2.parEx * 4) tubo.push([cx.s, sg.id || "tubo"]); });
      arr(chk && chk.cotas).forEach(function (sg) { if (segQuad(sg, cx.p, enc) && cota.length < K2.parEx * 4) cota.push([cx.s, "cota"]); });
    });
    return { rotuloTubo: tubo, rotuloCota: cota, chamadaTexto: cham };
  }
  /* V12F: caminho da linha de chamada do balão agrupado que NÃO cruza texto: reta; senão um cotovelo (L nos dois sentidos); senão dois cotovelos (Z, em frações do vão).
     null = não há caminho livre (a peça fica só com o balão "05 x3", sem linha extra). A linha que nasce dentro do próprio balão não acusa o próprio texto. */
  function rotearChamada(caixas, x0, y0, x1, y1) {
    var enc = K2.chamadaRota.enc, cand = [[[x0, y0], [x1, y1]], [[x0, y0], [x0, y1], [x1, y1]], [[x0, y0], [x1, y0], [x1, y1]]];
    K2.chamadaRota.fracoes.forEach(function (f) {
      cand.push([[x0, y0], [x0 + (x1 - x0) * f, y0], [x0 + (x1 - x0) * f, y1], [x1, y1]]);
      cand.push([[x0, y0], [x0, y0 + (y1 - y0) * f], [x1, y0 + (y1 - y0) * f], [x1, y1]]);
    });
    K2.chamadaRota.desvios.forEach(function (d) {
      [-1, 1].forEach(function (sn) {
        cand.push([[x0, y0], [x0 + sn * d, y0], [x0 + sn * d, y1], [x1, y1]]);   /* contorna pelo lado: sai na horizontal, sobe/desce, entra no alvo */
        cand.push([[x0, y0], [x0, y0 + sn * d], [x1, y0 + sn * d], [x1, y1]]);
        cand.push([[x0, y0], [x0 + sn * d, y0], [x0 + sn * d, y1 + sn * d], [x1, y1 + sn * d], [x1, y1]]);
      });
    });
    for (var i = 0; i < cand.length; i++) {
      var pl = cand[i], livre = true;
      for (var j = 0; j + 1 < pl.length && livre; j++) {
        var sg = [pl[j][0], pl[j][1], pl[j + 1][0], pl[j + 1][1]];
        for (var k = 0; k < caixas.length && livre; k++) if (!pontoNoQuad(sg[0], sg[1], caixas[k].p) && segQuad(sg, caixas[k].p, enc)) livre = false;
      }
      if (livre) return pl;
    }
    return null;
  }

  /* ------------------------------------------------------------ DXF (todas as folhas, lado a lado, com o carimbo) */
  var ACI = (function () {
    var o = [[1, "#ff0000"], [2, "#ffff00"], [3, "#00ff00"], [4, "#00ffff"], [5, "#0000ff"], [6, "#ff00ff"], [7, "#000000"], [8, "#808080"], [9, "#c0c0c0"]];
    for (var k = 1; k < 25; k++) {   // hid:ok a rampa de cores do ACI: índice k·10 = matiz 15°·(k−1) com saturação cheia, k·10+4 = metade do brilho
      var hue = (k - 1) * 15, rgb = hsv(hue);
      o.push([k * 10, rgb]); o.push([k * 10 + 4, hsv(hue, 0.5)]);   // hid:ok idem
    }
    function hsv(hh, v) {
      v = v == null ? 1 : v;
      var cc = v, xx = cc * (1 - Math.abs((hh / 60) % 2 - 1)), r = 0, g = 0, b = 0, s0 = Math.floor(hh / 60);   // hid:ok setor de 60° do HSV
      if (s0 === 0) { r = cc; g = xx; } else if (s0 === 1) { r = xx; g = cc; } else if (s0 === 2) { g = cc; b = xx; } else if (s0 === 3) { g = xx; b = cc; } else if (s0 === 4) { r = xx; b = cc; } else { r = cc; b = xx; }
      function h2(v2) { var s2 = Math.round(v2 * 255).toString(16); return s2.length < 2 ? "0" + s2 : s2; }   // hid:ok byte da cor
      return "#" + h2(r) + h2(g) + h2(b);
    }
    return o;
  })();
  function aciDe(hex) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(txt(hex)); if (!m) return 7;   // hid:ok ACI 7 = preto/branco
    var r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16), best = 7, bd = Infinity;   // hid:ok base hexadecimal
    ACI.forEach(function (a) { var q = /^#(..)(..)(..)$/.exec(a[1]), d = Math.pow(r - parseInt(q[1], 16), 2) + Math.pow(g - parseInt(q[2], 16), 2) + Math.pow(b - parseInt(q[3], 16), 2); if (d < bd) { bd = d; best = a[0]; } });   // hid:ok base hexadecimal
    return best;
  }
  function atributos(s) { var o = {}, re = /([\w:-]+)="([^"]*)"/g, m; while ((m = re.exec(s))) o[m[1]] = m[2]; return o; }
  function desesc(s) { return txt(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
  function paraDxf(r) {
    var X = DXF(); if (!X || !r || !r.ok || !r.folhas.length) return null;
    var doc = X.novoDoc({ unidade: "mm" }), E = estilo(), gap = K2.folgaFolha * 8;
    doc.escala = 1;
    /* a camada vem do data-cam do SVG; o que é da FOLHA (moldura, carimbo, coluna de legenda) vai para FOLHA-* — a
       conferência de sobreposição olha só o desenho (HID-*) */
    function camada(cam, folha, a) {
      var nome = txt(cam), cm = E.camadas[nome] || {}, st = a.stroke && a.stroke !== "none" ? a.stroke : a.fill;
      if (folha) nome = /MOLDURA/.test(nome) ? "FOLHA-MOLDURA" : (/-TUBO$/.test(nome) ? "FOLHA-LEGENDA" : "FOLHA-CARIMBO");
      else if (!/^HID-/.test(nome)) nome = "HID-SIMBOLO";
      doc.especificar(nome, cm.mm || +a["stroke-width"] || 0.18, (a["stroke-dasharray"] || cm.dash) ? "TRACEJADO" : null, aciDe(cm.cor || st || "#000"));
      return doc.camada(nome);
    }
    var x0 = 0;
    r.folhas.forEach(function (f) {
      var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg) || [], W = +vb[1] || 0, Hp = +vb[2] || 0, corte = f.svg.indexOf('<g data-folha-moldura="1">');
      function P(x, y) { return [x0 + (+x), Hp - (+y)]; }
      var re = /<(line|polygon|polyline|rect|circle|text)\b([^>]*?)(\/?)>([^<]*)/g, m;
      while ((m = re.exec(f.svg))) {
        var tag = m[1], a = atributos(m[2]), fill = a.fill, st = a.stroke && a.stroke !== "none" ? a.stroke : null, folha = corte >= 0 && m.index > corte, cam = a["data-cam"];
        if (tag === "line" && st) { var p1 = P(a.x1, a.y1), p2 = P(a.x2, a.y2); doc.linha(camada(cam, folha, a), p1[0], p1[1], p2[0], p2[1]); }
        else if (tag === "polygon" || tag === "polyline") {
          var pts = txt(a.points).trim().split(/\s+/).map(function (q) { var v = q.split(","); return P(v[0], v[1]); });
          if (tag === "polygon" && fill && fill !== "none" && pts.length > 2 && !/^#f+$/i.test(fill)) doc.hachura(doc.camada((folha ? "FOLHA" : cam || "HID-SIMBOLO") + "-CHEIO", 0.13, null, aciDe(fill)), [pts], 1, true);
          if (st) doc.poli(camada(cam, folha, a), pts, tag === "polygon");
        }
        else if (tag === "rect") {
          var x = +a.x, y = +a.y, w = +a.width, h = +a.height, q4 = [P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)];
          if (st) doc.poli(camada(cam, folha, a), q4, true);
          else if (fill === "#000") doc.hachura(doc.camada("FOLHA-QR", 0.13, null, 7), [q4], 1, true);   // hid:ok ACI 7
        }
        else if (tag === "circle") { var pc = P(a.cx, a.cy); if (st) doc.circulo(camada(cam, folha, a), pc[0], pc[1], +a.r); else if (fill && fill !== "none") doc.hachura(doc.camada(folha ? "FOLHA-CHEIO" : "HID-SIMBOLO-CHEIO", 0.13, null, 7), [circPts(pc, +a.r)], 1, true); }   // hid:ok ACI 7
        else if (tag === "text" && m[3] !== "/") {
          var s = desesc(m[4]); if (!s.trim()) continue;
          var pt = P(a.x, a.y), rt = /rotate\(([-\d.eE]+)/.exec(a.transform || ""), al = a["text-anchor"], fs = +a["font-size"], ang = rt ? -(+rt[1]) : 0;
          var red = a.fill && a.fill !== "#000" && a.fill !== "none";
          var cT = doc.camada(folha ? (red ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (red ? "HID-TEXTO-PEND" : "HID-TEXTO"), 0.18, null, red ? aciDe(a.fill) : 7);   // hid:ok ACI 7
          if (al === "end") { var wl = larg(s, fs), ra = ang * Math.PI / 180; pt = [pt[0] - wl * Math.cos(ra), pt[1] - wl * Math.sin(ra)]; }
          doc.texto(cT, pt[0], pt[1], fs * K2.letraDxf, s, ang, al === "middle");
        }
      }
      x0 += W + gap;
    });
    return X.escrever(doc);
  }
  function circPts(c, r) { var o = []; for (var i = 0; i < 16; i++) o.push([c[0] + r * Math.cos(i * Math.PI / 8), c[1] + r * Math.sin(i * Math.PI / 8)]); return o; }   // hid:ok 16 lados do círculo

  /* ------------------------------------------------------------ CONFIGURAÇÃO DA TELA "GERAR PRANCHAS" */
  var CONJUNTOS = ["plantas", "cortes", "isometricos", "perspectivas", "ambientes", "esquema", "detalhes", "quadro", "isoprancha", "reservatorio", "analista"];
  var ROTULO_CONJUNTO = { plantas: "Plantas por pavimento e sistema", cortes: "Cortes das paredes hidráulicas", isometricos: "Isométricos por ambiente (unifilar)", perspectivas: "Perspectiva isométrica 3D por ambiente", ambientes: "Isométrico por ambiente (planta, isométrico com balões, tabelas)",
                          esquema: "Corte esquemático do sanitário (e esquema vertical das colunas que ele não mostra)", detalhes: "Detalhes típicos", quadro: "Quadro de materiais", isoprancha: "Isométricos (prancha única: geral, por ambiente e caixa d'água)", reservatorio: "Reservatório (planta cotada e corte com os DN das ligações)", analista: "Quadro de pressões nos pontos e rede externa de esgoto (perfil e quadros)" };
  var SISTEMAS_FOLHA = ["agua_fria", "agua_quente", "esgoto", "pluvial", "incendio", "industrial", "gas", "tratamento"];
  var FORMATOS_OK = ["AUTO", "A0", "A1", "A2", "A3", "A4"];
  /* FOLHA AUTOMÁTICA: a menor (A3 → A0) em que a maior planta cabe na escala fixa (ou na 1:50); banheiro pequeno não vai
     para uma A1 vazia. A A4 fica fora do automático: a coluna de legenda dela é estreita demais para a planta. */
  /* ⚠ LADO A LADO (15/12/2026, sobrado de prova do Rogério): a folha automática era a menor em que UMA planta cabia; no sobrado de 10 × 18,6 m
     isso deu A2 e as plantas de água e de esgoto de cada pavimento, mais os cortes, se espalharam por 6 folhas meio vazias ("tá saindo muita prancha
     que não precisa"). Padrão de escritório: a planta de água fria e a de esgoto do MESMO pavimento lado a lado na mesma folha. Agora a menor
     folha em que as plantas do pavimento (até 2) cabem LADO A LADO na escala alvo; se nem a A0 comporta as duas, vale a regra antiga (uma planta). */
  function formatoAuto(P, rede, pavs, cfg) {
    var W = 0, Hh = 0, m = K2.ambFolga * 2, nLado = 1;
    pavs.forEach(function (pv) {
      var nSis = 0;
      ["agua_fria", "agua_quente", "esgoto", "pluvial", "incendio", "industrial", "gas"].forEach(function (sis) {
        var trs = trechosDoPav(rede, sis, pv); if (!trs.length) return;
        if (trs.some(function (t) { return !t.vertical; })) nSis++;
        var xs = [], zs = []; trs.forEach(function (t) { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); });
        W = Math.max(W, Math.max.apply(null, xs) - Math.min.apply(null, xs) + m); Hh = Math.max(Hh, Math.max.apply(null, zs) - Math.min.apply(null, zs) + m);
      });
      nLado = Math.max(nLado, Math.min(2, nSis));
    });
    function cagrupa(c0) { return !c0 || c0.agrupar !== false; }
    var e = num(cfg.escala, null) || K2.escalaAlvo, s = 1000 / e, folga = HI().K.margem * 2 + K2.folgaFolha;
    function cabe(n) {
      for (var i = 0; i < K2.formatosAuto.length; i++) {
        var g = geoHid(P, K2.formatosAuto[i]);
        if (n * W * s + (n - 1) * K2.auto.gap + folga <= g.area.w && Hh * s + folga + K2.titulo <= g.area.h) return K2.formatosAuto[i];
      }
      return null;
    }
    return (nLado > 1 && cagrupa(cfg) && cabe(nLado)) || cabe(1) || K2.formatosAuto[K2.formatosAuto.length - 1];
  }
  function configPadrao() {
    /* 13/11/2026: o isométrico por ambiente (js/hidcaderno.js — planta do ambiente, vista cotada, iso com balões, tabelas de
       tubos e conexões) vem LIGADO: é a folha-modelo do Rogério; desligado, ele gerou e recebeu só o jogo básico sem tags */
    var cj = {}; CONJUNTOS.forEach(function (k) { cj[k] = k !== "isoprancha"; });   /* a prancha única de isométricos é pedida: vem DESLIGADA */
    return { versao: 1, isoFormato: K2.isos.formato, sistemas: [], formato: "AUTO", escala: "auto", prefixo: "HID", revisao: "R00", descricaoRevisao: "EMISSÃO INICIAL - PROJETO EXECUTIVO",
             nivelPlanta: "medio", arquitetura: true, agrupar: true, ampliacao: false, mostrarCalculo: false, cotaFundo: true, etiquetasTela: true, qr: "", portal: "", conjuntos: cj, mosaico: true, contexto: "linhas", perspectiva: { vista: "SE", auto: true, ambientes: [] } };
  }
  function normalizarConfig(c0) {
    var c = c0 && typeof c0 === "object" ? c0 : {}, p = configPadrao();
    if (FORMATOS_OK.indexOf(txt(c.formato).toUpperCase()) >= 0) p.formato = txt(c.formato).toUpperCase();
    var e = num(c.escala, null); if (e && K2.escalas.indexOf(e) >= 0) p.escala = e;
    var px = txt(c.prefixo).toUpperCase().replace(/[^A-Z0-9-]/g, ""); if (px) p.prefixo = px.slice(0, 12);   // hid:ok tamanho máximo do prefixo (texto)
    var rv = txt(c.revisao).toUpperCase().trim(); if (/^R\d{1,3}$/.test(rv)) p.revisao = rv; else if (/^\d{1,3}$/.test(rv)) p.revisao = "R" + dois(+rv);
    if (txt(c.descricaoRevisao).trim()) p.descricaoRevisao = txt(c.descricaoRevisao).trim();
    if (c.ampliacao === true) p.ampliacao = true;   /* 05/12/2026 criou a planta AMPLIADA + planta-chave; desde 16/12/2026 (referência: planta 1:100 + detalhes 1:50) ela é PEDIDA (true); o padrão é o pavimento inteiro */
    if (c.nivelPlanta === "baixo") p.nivelPlanta = "baixo";
    if (c.arquitetura === false) p.arquitetura = false;
    if (c.agrupar === false) p.agrupar = false;
    if (c.corteSanitario === false) p.corteSanitario = false;   /* o corte esquemático do sanitário (padrão LIGADO); false = esquema vertical de todas as colunas, como antes */
    if (c.quadroTabela === true) p.quadroTabela = true;   /* o quadro de materiais como TABELA (o de antes); o padrão são os cartões com foto (js/hidquadro.js) */
    if (c.baloesQuadro === false) p.baloesQuadro = false;   /* V10 (P13): desliga o balão com o nº do item do quadro de materiais (padrão LIGADO) */
    if (c.cotaFundo === false) p.cotaFundo = false;   /* F5: a CF nas caixas e pontas do esgoto da prancha de esgoto: padrão LIGADO */
    if (c.etiquetasTela === false) p.etiquetasTela = false;   /* F5: a etiqueta posta na planta da tela vale na prancha: padrão LIGADO */
    if (c.escalasTela && typeof c.escalasTela === "object" && !Array.isArray(c.escalasTela)) p.escalasTela = c.escalasTela;   /* { "<vista>": N }: a escala 1:N da vista da tela de cada etiqueta (padrão: a da vista) */
    if (c.vistasPav && typeof c.vistasPav === "object" && !Array.isArray(c.vistasPav)) p.vistasPav = c.vistasPav;   /* { "<nome do pavimento>": ["d2p-..."] }: as vistas da tela de cada pavimento (sem isto: BimEdit.niveisAtuais pela cota) */
    if (c.mosaico === false) p.mosaico = false;
    if (c.contexto === "translucido") p.contexto = "translucido";   /* o padrão é "linhas": arquitetura e contexto só em arestas, sem preenchimento cinza */   /* ETAPA 2: isométricos pequenos em mosaico e plantas pouco ocupadas juntas (padrão LIGADO) */
    if (c.mostrarCalculo === true) p.mostrarCalculo = true;
    /* ⚠ 27/12/2026 (caderno A3 de um banheiro, ilegível): o cálculo escrito no isométrico era padrão desde 15/11 e punha UHC, "Pm/Pju", vazão, kPa e perda por
       cima da peça que o instalador precisa ler. O isométrico de MONTAGEM leva DN, número da peça, altura do ponto e sigla do registro; o cálculo mora na
       tabela de pressões e no memorial. Quem quer a vista de cálculo marca a opção: nada foi tirado do programa. */
    if (c.chamadaProduto === false) p.chamadaProduto = false; else if (c.chamadaProduto === true) p.chamadaProduto = true;
    /* ⚠ 17/12/2026: a chamada com o NOME DO PRODUTO nos registros do isométrico passou a ser PEDIDA (era padrão ligado desde 17/11, pela folha de
       referência da época). A prancha de referência de 16/12 identifica o registro pela SIGLA e altura ("RP +1,21") e o produto vai no quadro de
       conexões; o nome comercial ao lado repetia a informação e enchia o desenho. A piscina (casa de máquinas) segue com o nome do equipamento. */
    if (txt(c.qr).trim()) p.qr = txt(c.qr).trim();
    if (txt(c.portal).trim()) p.portal = txt(c.portal).trim();   /* link do portal da obra (QR por folha de ambiente); sem ele vale o campo qr */
    p.notasExtra = arr(c.notasExtra).map(txt).filter(function (x) { return x.trim(); });   /* Casa 487 (F9): notas do PROJETO nas NOTAS GERAIS de toda folha (ex.: pilar que o tubo não atravessa) */
    p.sistemas = arr(c.sistemas).filter(function (s) { return SISTEMAS_FOLHA.indexOf(s) >= 0; });
    var pp = c.perspectiva && typeof c.perspectiva === "object" ? c.perspectiva : {};
    /* ETAPA 2: a câmera é AUTOMÁTICA (menor oclusão) por padrão; SO/NO/NE escolhidos à mão valem como estão. SE (o padrão antigo) segue automático, a menos que venha auto:false */
    var vv = txt(pp.vista).toUpperCase();
    if (QUADRANTE[vv] != null) p.perspectiva.vista = vv;
    p.perspectiva.auto = pp.auto !== false && (vv === "" || vv === "AUTO" || vv === "SE");
    p.perspectiva.ambientes = arr(pp.ambientes).map(txt).filter(function (x) { return x; });
    var cj = c.conjuntos && typeof c.conjuntos === "object" ? c.conjuntos : {};
    CONJUNTOS.forEach(function (k) { if (cj[k] === false) p.conjuntos[k] = false; else if ((k === "ambientes" || k === "isoprancha") && cj[k] === true) p.conjuntos[k] = true; });
    if (K2.isos.formatos.indexOf(txt(c.isoFormato).toUpperCase()) >= 0) p.isoFormato = txt(c.isoFormato).toUpperCase();
    return p;
  }

  /* ------------------------------------------------------------ PERSPECTIVA ISOMÉTRICA POR AMBIENTE (pedido do Rogério, 18/10/2026)
   * A "perspectiva isométrica do banheiro" das pranchas de projeto hidrossanitário: o ambiente recortado (caixa justa com
   * folga), a arquitetura em meio-tom translúcida (paredes e piso), a tubulação em 3D na cor do sistema do padrão com o
   * diâmetro externo real, conexões brancas, louças e caixas como volumes, rótulo de sistema e DN nos trechos, cota de
   * ALTURA de cada ponto (água, esgoto, registro) e do piso, legenda de sistemas e de peças com ícone. Vetor (PDF/DXF),
   * sem escala, isométrico a 30° visto de um dos 4 quadrantes (cfg.perspectiva.vista: SE, SO, NO, NE). */
  var QUADRANTE = { SE: 0, SO: 1, NO: 2, NE: 3 };
  function projetor(vista) {
    /* "A<graus>" = órbita livre (azimute qualquer, ETAPA 3); SE/SO/NO/NE = os 4 quadrantes de sempre */
    var mo = /^A(-?[\d.]+)$/.exec(txt(vista)), q = QUADRANTE[vista] == null ? 0 : QUADRANTE[vista], a = mo ? (+mo[1]) * Math.PI / 180 : q * Math.PI / 2, co = Math.cos(a), si = Math.sin(a), C = HI().K.cos, Sn = HI().K.sen;   // hid:ok graus para radianos
    var f = function (p) { var x = p.x * co - p.z * si, z = p.x * si + p.z * co; return { u: (x - z) * C, v: (x + z) * Sn - p.y, d: x + z + p.y, x: x, z: z }; };
    var vn = Math.sqrt((co + si) * (co + si) + 1 + (co - si) * (co - si));
    f.viewer = [(co + si) / vn, 1 / vn, (co - si) / vn];   /* a direção da cena para quem olha (gradiente de d) */
    return f;
  }
  /* o eixo da parede recortado pela caixa do ambiente (Liang-Barsky no plano) */
  function recortaEixo(w, b) {
    var A = [w.c[0] - w.u[0] * w.L / 2, w.c[1] - w.u[1] * w.L / 2], d = [w.u[0] * w.L, w.u[1] * w.L], t0 = 0, t1 = 1;
    var lim = [[-d[0], A[0] - b.x0], [d[0], b.x1 - A[0]], [-d[1], A[1] - b.z0], [d[1], b.z1 - A[1]]];
    for (var i = 0; i < 4; i++) {
      var p = lim[i][0], q = lim[i][1];
      if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
      var r = q / p; if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return t1 - t0 > 1e-3 ? { a: [A[0] + d[0] * t0, A[1] + d[1] * t0], b: [A[0] + d[0] * t1, A[1] + d[1] * t1] } : null;
  }
  /* um prisma (base no plano, de y0 a y1) → as faces que o observador vê, com profundidade para o pintor */
  function prisma(pl, y0, y1, P) {
    var out = [], n = pl.length, cx = 0, cz = 0; pl.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= n; cz /= n;
    var top = pl.map(function (q) { return P({ x: q[0], y: y1, z: q[1] }); });
    for (var i = 0; i < n; i++) {
      var a = pl[i], b = pl[(i + 1) % n], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, nx = mx - cx, nz = mz - cz;
      var pm = P({ x: mx + nx, y: 0, z: mz + nz }), pc = P({ x: mx, y: 0, z: mz });
      if (pm.d - pc.d <= 1e-9) continue;   /* face de costas */
      out.push({ pts: [P({ x: a[0], y: y0, z: a[1] }), P({ x: b[0], y: y0, z: b[1] }), P({ x: b[0], y: y1, z: b[1] }), P({ x: a[0], y: y1, z: a[1] })], d: pc.d });
    }
    out.push({ pts: top, d: P({ x: cx, y: y1, z: cz }).d, topo: true });
    return out;
  }
  /* ------------------------------------------------------------ ETAPA 2 (17/11/2026): CÂMERA ISOMÉTRICA AUTOMÁTICA
   * Entre os 4 quadrantes (SE, SO, NE, NO) escolhe-se o de MENOR OCLUSÃO do tubo do ambiente — a mesma conta do auditor da folha. Oclusão = fração do comprimento de tubo que a
   * foto NÃO mostra: (1) o que cai fora do recorte da frente (a parede da frente é cortada: o tubo embutido nela some), (2) o que outro tubo mais perto da câmera cobre na
   * projeção e (3) o que uma louça mais perto cobre (a louça é translúcida: vale a metade). Amostras ao longo de cada trecho; a conta é geométrica (vale em Node e no app). */
  var VISTAS_AUTO = {};
  var AJ = null, DEF_ATUAL = null, VISTAS_GER = {};   /* ETAPA 3: os ajustes manuais da geração em curso e a folha que está sendo desenhada (zerados no fim de gerar) */
  /* ⚠ O TUBO EM PÉ É DOS DOIS ANDARES, E SÓ DE QUEM É (25/12/2026, casa de referência). Cada trecho ia INTEIRO para o pavimento em que cai o meio dele: a coluna DN 50 que alimenta a cozinha (de -0,13
     até o barrilete, a 6,36) ficava no andar de cima; na folha da cozinha o ramal nascia do nada e o balão dizia "AF-1 ø20", o DN do toco que segue para o jardim. E a ventilação da cozinha, que
     sobe por FORA da fachada, entrava com os 7,39 m na folha, na tabela e no isométrico do banho da suíte de cima. Agora o tubo em pé que passa do piso ou do teto do pavimento entra CORTADO na
     altura dele, e só quando é do cômodo:
       (a) está ligado a um tubo que já é do cômodo (a coluna de fora da fachada, de onde sai o ramal), mesmo no shaft ao lado, até 0,60 m da caixa (externo): o tubo de queda do banho máster fica
           a 36 cm da parede, e a folha dele mostrava o ramal de 100 mm acabando no nada; ou
       (b) passa dentro do cômodo ou dentro de uma parede que encosta nele: sai desenhado, mas sozinho não faz folha (passante).
     O que cabe na altura do pavimento segue a regra do meio, como sempre. Sem o cômodo desenhado no BIM vale a caixa.
     UM lugar só para a perspectiva, a câmera automática e as tabelas do caderno (js/hidcaderno.js dadosAmbiente): eram três filtros iguais, cada um por si.
     o = { caixa (o recorte; padrão = amb), folga (m), teto: true (o que corre acima do teto do cômodo não é dele), perto: false (não busca o shaft ao lado) }
     → { trs: [trecho | cópia { ...trecho, p1, p2, inteiro: trecho, cortaBaixo, cortaCima, passante, externo }], fora: { id: 1 } (em pé na caixa, mas de outro) } */
  function tubosDoComodo(c, amb, pv, rede, o) {
    o = o || {};
    var KT = K2.tuboPe, tol = HI().K.tolPiso_m, b = o.caixa || amb, f = o.folga || 0, G = dep("ArqGeo", "./arqgeo.js"), HCt = o.teto && amb.arq ? dep("HidCaderno", "./hidcaderno.js") : null, La;
    var b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo, teto = HCt ? HCt.tetoDoComodo(c, amb.arq) + HCt.K.tetoLaje : Infinity;
    var pol = amb.arq && arr(amb.arq.pts).length >= 3 ? amb.arq.pts : null, dele = {}, aceitos = [], espera = [], fora = {}, out = [], ate = pol && o.perto !== false ? Math.max(f, KT.shaftM) : f;   // hid:ok polígono tem 3+ vértices
    function lo(t) { return Math.min(t.p1.y, t.p2.y); }
    function hi(t) { return Math.max(t.p1.y, t.p2.y); }
    function emPe(t) { return hi(t) - lo(t) > tol && Math.hypot(t.p1.x - t.p2.x, t.p1.z - t.p2.z) <= tol; }
    function naFaixa(y) { return y >= b0 - tol && y <= b1 + tol; }
    function sobre(p, t) {   /* o ponto encosta no eixo do trecho */
      var vx = t.p2.x - t.p1.x, vy = t.p2.y - t.p1.y, vz = t.p2.z - t.p1.z, L2 = vx * vx + vy * vy + vz * vz, u = L2 ? Math.max(0, Math.min(1, ((p.x - t.p1.x) * vx + (p.y - t.p1.y) * vy + (p.z - t.p1.z) * vz) / L2)) : 0;
      return dist3d(p, { x: t.p1.x + vx * u, y: t.p1.y + vy * u, z: t.p1.z + vz * u }) <= KT.noM;
    }
    function rede1(s) { return s === "ventilacao" ? "esgoto" : s; }   /* o ventilador nasce no esgoto: é a mesma rede */
    function mesmoEixo(v, t) { return emPe(t) && Math.hypot(t.p1.x - v.p1.x, t.p1.z - v.p1.z) <= KT.noM; }
    function ligado(v, t) {   /* v = o tubo em pé; t = um tubo do cômodo; o encontro tem de estar NESTE pavimento */
      if (rede1(v.sistema) !== rede1(t.sistema)) return false;
      if ([t.p1, t.p2].some(function (p) { return naFaixa(p.y) && sobre(p, v); }) || [v.p1, v.p2].some(function (p) { return naFaixa(p.y) && sobre(p, t); })) return true;
      if (!mesmoEixo(v, t)) return false;   /* dois pedaços da mesma coluna, com o registro no meio */
      var de = Math.min(hi(v), hi(t)), ate = Math.max(lo(v), lo(t)); return ate - de <= KT.vaoM && naFaixa((de + ate) / 2);
    }
    function noComodoOuParede(t, ponto) {
      if (!pol || !G) return true;
      var pq = ponto || t.p1, q = [pq.x, pq.z], d = Infinity; if (G.pontoEmPol(q, pol)) return true;
      pol.forEach(function (a, i) { var e = pol[(i + 1) % pol.length], dx = e[0] - a[0], dz = e[1] - a[1], L2 = dx * dx + dz * dz, u = L2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / L2)) : 0; d = Math.min(d, Math.hypot(q[0] - a[0] - dx * u, q[1] - a[1] - dz * u)); });
      if (d > KT.paredeM) return false;
      if (La === undefined) { try { La = listasArq(c, pv); } catch (eLa) { La = null; } }
      return arr(La && La.paredes).some(function (w) { return arr(w.pts).length >= 3 && G.pontoEmPol(q, w.pts); });   // hid:ok polígono tem 3+ vértices
    }
    function cortado(e, passante) {
      var t = {}, k; for (k in e.t) if (Object.prototype.hasOwnProperty.call(e.t, k)) t[k] = e.t[k];
      function corta(p) { return { x: p.x, y: Math.max(e.y0, Math.min(e.y1, p.y)), z: p.z }; }
      t.p1 = corta(e.t.p1); t.p2 = corta(e.t.p2); t.inteiro = e.t; t.cortaBaixo = lo(e.t) < e.y0; t.cortaCima = hi(e.t) > e.y1; if (passante) t.passante = true; if (e.externo) t.externo = true;
      return t;
    }
    /* ⚠ O TUBO DEITADO QUE CHEGA NO CÔMODO (27/12/2026, Casa 487, cozinha): a regra do meio deixava de fora o ramal comprido que nasce no vizinho e termina
       no ponto deste cômodo, e a peça ficava na folha sem o tubo que a alimenta. Entra só o pedaço de dentro do recorte, e só quando uma PONTA do tubo
       é daqui (no cômodo ou na parede dele): o que apenas passa perto continua sendo do outro. */
    function deitadoQueChega(t) {
      if (!pol || !G) return null;   /* sem o cômodo desenhado não há como dizer de quem é a ponta */
      if (![t.p1, t.p2].some(function (p) { return naFaixa(p.y) && p.x >= b.x0 - f && p.x <= b.x1 + f && p.z >= b.z0 - f && p.z <= b.z1 + f && noComodoOuParede(t, p); })) return null;
      var u0 = 0, u1 = 1, dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, serve = true;
      [[t.p1.x, dx, b.x0 - f, b.x1 + f], [t.p1.z, dz, b.z0 - f, b.z1 + f]].forEach(function (e) {
        if (Math.abs(e[1]) < 1e-9) { if (e[0] < e[2] || e[0] > e[3]) serve = false; return; }   // hid:ok zero numérico
        var a = (e[2] - e[0]) / e[1], c1 = (e[3] - e[0]) / e[1]; u0 = Math.max(u0, Math.min(a, c1)); u1 = Math.min(u1, Math.max(a, c1));
      });
      if (!serve || u1 - u0 <= 0 || dist3d(t.p1, t.p2) * (u1 - u0) < KT.sobraM) return null;
      function em(u) { return { x: t.p1.x + dx * u, y: t.p1.y + (t.p2.y - t.p1.y) * u, z: t.p1.z + dz * u }; }
      var n = {}, k, A = em(u0), B = em(u1), ym = (A.y + B.y) / 2; if (ym < b0 - tol || ym >= Math.min(b1, teto)) return null;
      for (k in t) if (Object.prototype.hasOwnProperty.call(t, k)) n[k] = t[k];
      n.p1 = A; n.p2 = B; n.inteiro = t; return n;
    }
    function puxa(fila, passante) {
      while (fila.length && espera.length) {
        var t0 = fila.shift();
        espera = espera.filter(function (e) { if ((e.soEixo && !mesmoEixo(e.t, t0)) || !ligado(e.t, t0)) return true; dele[e.t.id] = cortado(e, passante); fila.push(e.t); return false; });
      }
    }
    arr(rede && rede.trechos).forEach(function (t) {
      var mx = (t.p1.x + t.p2.x) / 2, mz = (t.p1.z + t.p2.z) / 2, longe = Math.max(b.x0 - mx, mx - b.x1, b.z0 - mz, mz - b.z1), y0 = lo(t), y1 = hi(t), pe = emPe(t), cruza = pe && (y0 < b0 - KT.sobraM || y1 > b1 + KT.sobraM);
      if (t.sistema !== "incendio" && !pe && longe > f) { var dc = deitadoQueChega(t); if (dc) { dele[t.id] = dc; aceitos.push(t); } return; }
      if (t.sistema === "incendio" || longe > (pe ? ate : f)) return;
      if (longe <= f && !cruza) { if ((y0 + y1) / 2 >= b0 - tol && (y0 + y1) / 2 < Math.min(b1, teto)) { dele[t.id] = t; aceitos.push(t); } return; }
      y0 = Math.max(y0, b0); y1 = Math.min(y1, b1);
      if (y1 - y0 >= KT.minM && (y0 + y1) / 2 < teto) espera.push({ t: t, y0: y0, y1: y1, externo: longe > f, soEixo: !cruza });   /* no shaft, o pedaço que não passa de andar só entra emendado na coluna que passa */
    });
    puxa(aceitos, false);
    espera = espera.filter(function (e) { return !e.externo; });
    var passam = espera.filter(function (e) { return e.y1 - e.y0 >= KT.sobraM && noComodoOuParede(e.t); });
    espera = espera.filter(function (e) { return passam.indexOf(e) < 0; });
    passam.forEach(function (e) { dele[e.t.id] = cortado(e, true); });
    puxa(passam.map(function (e) { return e.t; }), true);
    espera.forEach(function (e) { fora[e.t.id] = 1; });
    arr(rede && rede.trechos).forEach(function (t) { if (dele[t.id]) out.push(dele[t.id]); });   /* na ordem da rede: a numeração e os rótulos não mudam de lugar */
    return { trs: out, fora: fora };
  }
  /* AS PEÇAS SEGUEM O TUBO: a conexão, o registro e a peça que só existem numa coluna de outro cômodo não são deste; e os da coluna do shaft dele são, mesmo fora da caixa. TC = tubosDoComodo
     → { cx(k, naCaixa), ac(a, naCaixa), pc(k, naCaixa): é do cômodo?, uids: o que a FOTO do modelo precisa esconder } */
  function pecasDoComodo(rede, TC) {
    var fora = TC.fora, temF = Object.keys(fora).length > 0, ext = {}, porPeca = {}, uids = Object.keys(fora).map(function (id) { return "edit:" + id; });
    arr(TC.trs).forEach(function (t) { if (t.externo) ext[t.id] = 1; });
    arr(rede && rede.ligacoes).forEach(function (l) { if (l.tipo === "peca") (porPeca[l.alvo] = porPeca[l.alvo] || []).push(l.trecho); });
    function soDeFora(ramos) { var r = arr(ramos).filter(function (id) { return id != null; }); return r.length > 0 && r.every(function (id) { return fora[id] === 1; }); }
    function eDele(ramos, naCaixa) { return naCaixa ? !temF || !soDeFora(ramos) : arr(ramos).some(function (id) { return ext[id] === 1; }); }
    var q = { cx: function (k, na) { return eDele(k.ramos, na); }, ac: function (a, na) { return eDele([a.trecho, a.novoId], na); }, pc: function (k, na) { return eDele(porPeca[k.id], na); }, uids: uids };
    if (temF) {
      arr(rede.conexoes).forEach(function (k) { if (!q.cx(k, true)) uids.push("edit:" + k.id); }); arr(rede.acessorios).forEach(function (a) { if (!q.ac(a, true)) uids.push("edit:" + a.id); }); arr(rede.pecas).forEach(function (k) { if (!q.pc(k, true)) uids.push("edit:" + k.id); });
    }
    return q;
  }
  /* a caixa que também abraça a coluna do shaft: o recorte do tubo, da foto e da planta vai até ela (a parede e o piso do isométrico seguem os do cômodo) */
  function caixaCom(b, trs) {
    var r = { x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1 };
    arr(trs).forEach(function (t) { if (t.externo) { r.x0 = Math.min(r.x0, t.p1.x); r.x1 = Math.max(r.x1, t.p1.x); r.z0 = Math.min(r.z0, t.p1.z); r.z1 = Math.max(r.z1, t.p1.z); } });
    return r;
  }
  function folgaDoRecorte(c) { return c.grupo ? 0.12 : 0; }   // hid:ok a folga da caixa do cômodo no caderno (a mesma da tabela)
  function trechosDaVista(c, amb, pv) { return tubosDoComodo(c, amb, pv, c.redeTotal || c.rede, { folga: folgaDoRecorte(c), teto: !!c.cortaY }).trs; }
  function recorteTrecho(t, b, f0) {   /* o trecho recortado na caixa do ambiente + a folga (como o desenho): devolve os dois pontos ou null */
    var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, ta = 0, tb = 1, lim = [[-dx, t.p1.x - (b.x0 - f0)], [dx, (b.x1 + f0) - t.p1.x], [-dz, t.p1.z - (b.z0 - f0)], [dz, (b.z1 + f0) - t.p1.z]];
    for (var i = 0; i < 4; i++) { var lp = lim[i][0], lq = lim[i][1]; if (Math.abs(lp) < 1e-12) { if (lq < 0) return null; continue; } var lr = lq / lp; if (lp < 0) { if (lr > ta) ta = lr; } else if (lr < tb) tb = lr; }
    if (tb - ta < 1e-6) return null;
    function em(f) { return { x: t.p1.x + dx * f, y: t.p1.y + (t.p2.y - t.p1.y) * f, z: t.p1.z + dz * f }; }
    return { a: em(ta), b: em(tb) };
  }
  function cascoConvexo(pts) {
    var p = pts.slice().sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; });
    if (p.length < 3) return p;
    function cr(o, a, b2) { return (a[0] - o[0]) * (b2[1] - o[1]) - (a[1] - o[1]) * (b2[0] - o[0]); }
    var lo = [], up = [], i;
    for (i = 0; i < p.length; i++) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p[i]) <= 0) lo.pop(); lo.push(p[i]); }
    for (i = p.length - 1; i >= 0; i--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p[i]) <= 0) up.pop(); up.push(p[i]); }
    lo.pop(); up.pop(); return lo.concat(up);
  }
  function pontoNoCasco(q, h) {
    if (h.length < 3) return false;
    for (var i = 0; i < h.length; i++) { var a = h[i], b2 = h[(i + 1) % h.length]; if ((b2[0] - a[0]) * (q[1] - a[1]) - (b2[1] - a[1]) * (q[0] - a[0]) < 0) return false; }
    return true;
  }
  function oclusaoVista(c, amb, pv, vista, trs) {
    var P = projetor(vista), V = P.viewer, fo = K2.folgaAmb, rc = K2.recuoFrente, b = { x0: amb.x0, x1: amb.x1, z0: amb.z0, z1: amb.z1 }, KA = K2.auto, G = GEO();
    /* a caixa de recorte da foto (a mesma do rasterDe): a frente fica na caixa do ambiente, o fundo vai até a folga */
    var cx0 = V[0] > 0 ? b.x0 - fo : b.x0 + rc, cx1 = V[0] > 0 ? b.x1 - rc : b.x1 + fo, cz0 = V[2] > 0 ? b.z0 - fo : b.z0 + rc, cz1 = V[2] > 0 ? b.z1 - rc : b.z1 + fo;
    var segs = [];
    arr(trs).forEach(function (t) {
      var r = recorteTrecho(t, b, fo); if (!r) return;   /* só o que toca a caixa do ambiente (+ margem): o resto da rede não entra na conta de oclusão */
      var k = null; try { k = G ? G.cotasTubo(t.material, t.dn) : null; } catch (e) { k = null; }
      segs.push({ id: t.id, a: r.a, b: r.b, pa: P(r.a), pb: P(r.b), r: ((k && k.de > 0 ? k.de : +t.dn || 20) / 2000), L: dist3d(r.a, r.b) });   // hid:ok mm → m (raio)
    });
    /* a louça de cada família do ambiente: o casco convexo da projeção e a profundidade média (mais perto da câmera = d maior) */
    var cascos = [], est = c.modelo && c.modelo.estado, b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo;
    if (est && typeof c.modelo.avaliarFam === "function") arr(est.familias).forEach(function (fi) {
      if (!(fi.x >= b.x0 && fi.x <= b.x1 && fi.z >= b.z0 && fi.z <= b.z1 && fi.y >= b0 - HI().K.tolPiso_m && fi.y < b1)) return;
      var av = null; try { av = c.modelo.avaliarFam(fi.famId, fi.tipoId, fi.inst || {}); } catch (e) { av = null; }
      if (!av || !av.ok) return;
      var pts = [], dm = 0, nd = 0;
      try { linhasFamilia(fi, av, P.viewer).forEach(function (sg) { [sg[0], sg[1]].forEach(function (q) { var pq = P({ x: q[0], y: q[1], z: q[2] }); pts.push([pq.u, pq.v]); dm += pq.d; nd++; }); }); } catch (e2) { pts = []; }
      if (pts.length >= 3 && nd) cascos.push({ h: cascoConvexo(pts), d: dm / nd });
    });
    /* 22/12/2026 (o Rogério: "não tem que ter parede na frente, só no fundo, onde está a parede com as conexões, os tubos, a pia, o vaso"): FRENTE = o tubo acima do piso que corre
       junto dos dois lados de quem olha e não junto dos do fundo — a parede dele seria a oculta. Entra na nota com peso maior que o resto: a parede hidráulica vai para o fundo. */
    var tot = 0, fora = 0, sob = 0, lou = 0, frente = 0, acima = 0, xF = V[0] > 0 ? b.x1 : b.x0, xB = V[0] > 0 ? b.x0 : b.x1, zF = V[2] > 0 ? b.z1 : b.z0, zB = V[2] > 0 ? b.z0 : b.z1, fx = KA.faixaParede;
    segs.forEach(function (s, i) {
      var N = Math.min(KA.maxAmostras, Math.max(2, Math.ceil(s.L / KA.passo))), w = s.L / N;
      for (var kk = 0; kk < N; kk++) {
        var f = (kk + 0.5) / N, q = { x: s.a.x + (s.b.x - s.a.x) * f, y: s.a.y + (s.b.y - s.a.y) * f, z: s.a.z + (s.b.z - s.a.z) * f }, pq = P(q); tot += w;
        if (q.y > pv.cota + KA.acimaPiso) { acima += w; if ((Math.abs(q.x - xF) < fx || Math.abs(q.z - zF) < fx) && Math.abs(q.x - xB) >= fx && Math.abs(q.z - zB) >= fx) frente += w; }
        if (q.x < cx0 || q.x > cx1 || q.z < cz0 || q.z > cz1) { fora += w; continue; }
        var cob = false;
        for (var j = 0; j < segs.length && !cob; j++) {
          if (j === i) continue; var s2 = segs[j];
          /* perto de um nó em comum os dois tubos se sobrepõem na projeção por natureza (a conexão): não conta */
          var nos = [[s.a, s2.a], [s.a, s2.b], [s.b, s2.a], [s.b, s2.b]], noC = false;
          nos.forEach(function (pr) { if (dist3d(pr[0], pr[1]) < 0.02 && dist3d(q, pr[0]) < KA.noRaio) noC = true; });
          if (noC) continue;
          var ux = s2.pb.u - s2.pa.u, uy = s2.pb.v - s2.pa.v, L2 = ux * ux + uy * uy, lam = L2 > 1e-12 ? Math.max(0, Math.min(1, ((pq.u - s2.pa.u) * ux + (pq.v - s2.pa.v) * uy) / L2)) : 0;
          var qx = s2.pa.u + ux * lam, qy = s2.pa.v + uy * lam, dd = Math.sqrt(Math.pow(pq.u - qx, 2) + Math.pow(pq.v - qy, 2)), d2 = s2.pa.d + (s2.pb.d - s2.pa.d) * lam;
          if (dd < s.r + s2.r && d2 > pq.d + (s.r + s2.r) * 0.5) cob = true;
        }
        if (cob) { sob += w; continue; }
        for (var h = 0; h < cascos.length; h++) if (pq.d < cascos[h].d && pontoNoCasco([pq.u, pq.v], cascos[h].h)) { lou += w * KA.pesoLouca; break; }
      }
    });
    return { nota: (acima > 0 ? KA.pesoFrente * frente / acima : 0) + (tot > 0 ? Math.min(1, (fora + sob + lou) / tot) : 0), frente: acima > 0 ? frente / acima : 0, oculto: tot > 0 ? Math.min(1, (fora + sob + lou) / tot) : 0, fora: tot > 0 ? fora / tot : 0, tubo: tot > 0 ? sob / tot : 0, louca: tot > 0 ? lou / tot : 0, comprimento: tot };
  }
  /* o melhor dos 4 quadrantes para o ambiente (desempate pela ordem SE, SO, NE, NO); o resultado fica guardado por (ambiente, pavimento, trechos) */
  function vistaAuto(c, amb, pv) {
    var trs = trechosDaVista(c, amb, pv), chave = [pv.cota, amb.x0, amb.x1, amb.z0, amb.z1, trs.map(function (t) { return t.id; }).sort().join(",")].map(function (v) { return typeof v === "number" ? Math.round(v * 1000) : v; }).join("|");
    if (VISTAS_AUTO[chave]) return VISTAS_AUTO[chave];
    var pontos = {}, melhor = null;
    K2.auto.ordem.forEach(function (v) {
      var o = trs.length ? oclusaoVista(c, amb, pv, v, trs) : { nota: 0, oculto: 0, comprimento: 0 };
      pontos[v] = Math.round(o.oculto * 1000) / 1000;
      if (!melhor || o.nota < melhor.o.nota - K2.auto.empate) melhor = { v: v, o: o };
    });
    return (VISTAS_AUTO[chave] = { vista: melhor.v, oculto: melhor.o.oculto, comprimento: melhor.o.comprimento, pontos: pontos });
  }
  /* SÓ DUAS PAREDES, E AS DUAS ATRÁS (28/12/2026, o Rogério na prancha impressa: "tem que aparecer duas paredes: a parede que tá com os tubos e uma parede lateral;
     sempre ocultar completamente a parede que vai tampar equipamentos"): a câmera AUTOMÁTICA passa a ser a que deixa no fundo a parede com mais tubo e a lateral ao lado
     dela. Entre as laterais: a que também leva tubo; senão a sem janela nem porta. Sem parede nenhuma no cômodo devolve null (vale a regra de menor oclusão). */
  function vistaDuasParedes(c, amb, pv) {
    var trs = trechosDaVista(c, amb, pv), est = c.modelo && c.modelo.estado; if (!est || !trs.length) return null;
    var walls = paredesDoPav(est, pv), P2 = K2.duasParedes, lados = {};
    ["x0", "x1", "z0", "z1"].forEach(function (k) {
      var eX = k.charAt(0) === "x", sg = k.charAt(1) === "0" ? -1 : 1, v = amb[k], a0 = eX ? amb.z0 : amb.x0, a1 = eX ? amb.z1 : amb.x1, m = null;
      walls.forEach(function (w) {
        if (Math.abs(eX ? w.u[0] : w.u[1]) > P2.paralela || w.y1 < pv.cota + K2.perspAlturaMinParede || Math.max(w.y0, pv.cota) > pv.cota + K2.perspAltura / 2) return;
        var cN = eX ? w.c[0] : w.c[1], cL = eX ? w.c[1] : w.c[0], dist = (cN - v) * sg, i0 = Math.max(a0, cL - w.L / 2), i1 = Math.min(a1, cL + w.L / 2);
        if (dist < -K2.perspBuscaDentro || dist > K2.perspBuscaParede || i1 - i0 < (a1 - a0) * K2.perspCobreParede) return;
        var nota = Math.abs(dist) - (i1 - i0) / (a1 - a0) * 0.3;   // hid:ok mesmo desempate do "L": a parede que cobre mais o lado
        if (!m || nota < m.nota) m = { cN: cN, meia: w.esp / 2, eX: eX, i0: cL - w.L / 2, i1: cL + w.L / 2, nota: nota };
      });
      if (!m) return;
      function junto(p, folga) { var n0 = m.eX ? p.x : p.z, l0 = m.eX ? p.z : p.x; return Math.abs(n0 - m.cN) <= m.meia + folga && l0 >= m.i0 - folga && l0 <= m.i1 + folga; }
      m.tubo = 0; m.loucas = 0; m.vaos = 0;
      trs.forEach(function (t) {
        var L = dist3d(t.p1, t.p2), N = Math.max(1, Math.ceil(L / P2.passo));
        for (var i = 0; i < N; i++) {
          var f = (i + 0.5) / N, q = { x: t.p1.x + (t.p2.x - t.p1.x) * f, y: t.p1.y + (t.p2.y - t.p1.y) * f, z: t.p1.z + (t.p2.z - t.p1.z) * f };   // hid:ok meio do passo de amostragem
          if (q.y > pv.cota && q.x >= amb.x0 - P2.tubo && q.x <= amb.x1 + P2.tubo && q.z >= amb.z0 - P2.tubo && q.z <= amb.z1 + P2.tubo && junto(q, P2.tubo)) m.tubo += L / N;
        }
      });
      arr(est.familias).forEach(function (fi) {
        if (!(fi.y >= pv.cota - HI().K.tolPiso_m && fi.y < pv.topo)) return;
        var id = txt(fi.famId);
        if (/porta|janela|esquadria/.test(id)) { if (junto(fi, P2.vao)) m.vaos += /janela/.test(id) ? 2 : 1; }   /* hid:ok a janela pesa mais: fica na altura da louça e foi a que ele riscou */
        else if (APARELHO_RE.test(id) && fi.x >= amb.x0 && fi.x <= amb.x1 && fi.z >= amb.z0 && fi.z <= amb.z1 && junto(fi, P2.louca)) m.loucas++;
      });
      lados[k] = m;
    });
    var tem = Object.keys(lados); if (!tem.length) return null;
    function nota(k) { var m = lados[k]; return m.tubo + m.loucas * P2.pesoLouca; }
    tem.sort(function (p, q) { return nota(q) - nota(p) || lados[p].vaos - lados[q].vaos; });
    var pri = tem[0];
    var lat = tem.filter(function (k) { return k.charAt(0) !== pri.charAt(0); }).sort(function (p, q) {
      var tp = lados[p].tubo >= P2.minTubo ? lados[p].tubo : 0, tq = lados[q].tubo >= P2.minTubo ? lados[q].tubo : 0;
      return tq - tp || lados[p].vaos - lados[q].vaos || lados[q].loucas - lados[p].loucas;
    })[0] || null;
    var cx = (amb.x0 + amb.x1) / 2, cz = (amb.z0 + amb.z1) / 2;
    function atras(P, k) { var p = k.charAt(0) === "x" ? { x: amb[k], y: 0, z: cz } : { x: cx, y: 0, z: amb[k] }; return P(p).d < P({ x: cx, y: 0, z: cz }).d - 1e-9; }   // hid:ok folga numerica
    var cands = K2.auto.ordem.filter(function (v) { var P = projetor(v); return atras(P, pri) && (!lat || atras(P, lat)); }), melhor = null;
    if (!cands.length) return null;
    if (cands.length === 1) melhor = cands[0];
    else { var nm = Infinity; cands.forEach(function (v) { var o = oclusaoVista(c, amb, pv, v, trs); if (o.nota < nm) { nm = o.nota; melhor = v; } }); }
    return { vista: melhor, paredes: lat ? [pri, lat] : [pri], lados: lados };
  }
  function perspectivaDe(c, amb, pv) {
    var infoAuto = null, vista0 = (c.cfg && c.cfg.perspectiva && c.cfg.perspectiva.vista) || "SE";
    /* ETAPA 3: o ajuste MANUAL desta vista (câmera, crop, o que se esconde) vale por cima do automático e sobrevive ao regerar */
    var chaveV = c.chaveVista || (EDT() ? EDT().chaveVista(amb, c.grupo, pv) : ""), ajV = AJ && AJ.vistas && chaveV ? AJ.vistas[chaveV] || null : null, azV = ajV && ajV.cam ? EDT().anguloDe(ajV.cam) : null;
    if (azV != null) vista0 = ajV.cam.az != null ? "A" + ajV.cam.az : ajV.cam.vista;
    else if (!c.vistaForcada && c.cfg && c.cfg.perspectiva && c.cfg.perspectiva.auto === true) { infoAuto = vistaDuasParedes(c, amb, pv) || vistaAuto(c, amb, pv); vista0 = infoAuto.vista; }
    var est = c.modelo.estado, B = BI(), G = GEO(), vista = azV != null ? vista0 : (c.vistaForcada || vista0), P = projetor(vista);
    var b = { x0: amb.x0, x1: amb.x1, z0: amb.z0, z1: amb.z1 }, KI = HI().K, caixaAuto = { x0: amb.x0, x1: amb.x1, z0: amb.z0, z1: amb.z1 };
    if (ajV && ajV.crop) { var cr = ajV.crop; if (cr.x0 != null) b.x0 = cr.x0; if (cr.x1 != null) b.x1 = cr.x1; if (cr.z0 != null) b.z0 = cr.z0; if (cr.z1 != null) b.z1 = cr.z1; }
    function dentro(p, f) { f = f || (c.grupo ? 0.12 : 0);   /* HIDRO-3D: no caderno por grupo o recorte é o MESMO da tabela (hidcaderno.dadosAmbiente, folga 0,12 m): toda linha da tabela tem a peça no isométrico */ return p.x >= b.x0 - f && p.x <= b.x1 + f && p.z >= b.z0 - f && p.z <= b.z1 + f; }
    var b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo;
    var TC = tubosDoComodo(c, amb, pv, c.rede, { caixa: b, folga: folgaDoRecorte(c), teto: !!c.cortaY, perto: !(ajV && ajV.crop) }), trs = TC.trs, FC = pecasDoComodo(c.rede, TC), bT = caixaCom(b, trs);   /* com o recorte feito à mão vale o que a pessoa recortou */
    if (!trs.length) return null;
    var ys = []; trs.forEach(function (t) { ys.push(t.p1.y, t.p2.y); });
    var yB = Math.min(pv.cota - K2.perspFundo, Math.min.apply(null, ys)), yT = Math.max.apply(null, ys);
    /* o teto do recorte: a parede mais alta do ambiente (o ventilador que sobe à cobertura sai INTERROMPIDO nele) */
    var yTeto = pv.cota + K2.perspAltura; paredesDoPav(est, pv).forEach(function (w) { if (recortaEixo(w, b)) yTeto = Math.max(yTeto, Math.min(w.y1, pv.cota + K2.perspAlturaMax)); });
    if (isFinite(pv.topo)) yTeto = Math.min(yTeto, Math.max(pv.topo - K2.perspTopo, pv.cota + K2.perspAltura));   /* 22/12/2026: sobrado — a parede da fachada (dois andares) para no piso de cima */
    /* ⚠ O TERMINAL DA VENTILAÇÃO NÃO FICA SOLTO (22/12/2026, "nenhum tubo sumido"): o tubo era cortado no topo da parede (2,80) e o terminal, a 3,50, saía com o balão
       apontando para o vazio. O terminal que fica até 1,5 m acima da parede leva o recorte até ele: o tubo sai inteiro. O detalhe com corte próprio (cortaY) segue interrompido. */
    var yCom = yTeto;   /* o teto dos OUTROS sistemas: só a ventilação sobe até o terminal — o barrilete do forro não é do cômodo (test-hid-pranchas-gerar) */
    if (!c.cortaY) arr(c.rede.pecas).forEach(function (k) { if (/terminal/.test(txt(k.peca)) && dentro(k) && k.y >= b0 && k.y < b1 && k.y > yTeto && k.y <= yTeto + K2.perspTerminal) yTeto = k.y; });
    yT = Math.min(yT, yTeto);
    if (c.cortaY) yT = Math.min(yT, pv.cota + c.cortaY);   /* HIDRO-3D: detalhe por grupo - o prumo (ventilação) sai INTERROMPIDO acima desta altura do piso, como a folha da Tânia */
    caixaAuto.y0 = yB; caixaAuto.y1 = yT;
    if (ajV && ajV.crop) { if (ajV.crop.y0 != null) yB = ajV.crop.y0; if (ajV.crop.y1 != null) yT = ajV.crop.y1; }   /* ETAPA 3: a PROFUNDIDADE (de baixo e de cima) escolhida à mão */
    function tetoDe(sis) { return sis === "ventilacao" || (ajV && ajV.crop && ajV.crop.y1 != null) ? yT : Math.min(yT, yCom); }
    if (chaveV) VISTAS_GER[chaveV] = { chave: chaveV, vista: vista, caixaAuto: caixaAuto, caixa: { x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1, y0: yB, y1: yT }, ajustada: !!ajV, pav: txt(pv && pv.nome) };   /* a tela do ajuste lê daqui o recorte automático e o atual */
    var paredesIso = [], par3d = [], faces = [], itens = [], cBox = P({ x: (b.x0 + b.x1) / 2, y: 0, z: (b.z0 + b.z1) / 2 }).d;
    /* os dois lados do FUNDO do cômodo (os de menor profundidade para quem olha) e a parede que está NELES: devolve o nome do lado ('x0','x1','z0','z1'),
       null (parede inclinada: segue a regra antiga) ou false (parede que não é uma das duas do fundo) */
    var ladosFundo = [];
    [{ k: "x0", ax: "x", v: b.x0, z: (b.z0 + b.z1) / 2 }, { k: "x1", ax: "x", v: b.x1, z: (b.z0 + b.z1) / 2 }, { k: "z0", ax: "z", v: b.z0, x: (b.x0 + b.x1) / 2 }, { k: "z1", ax: "z", v: b.z1, x: (b.x0 + b.x1) / 2 }].forEach(function (l) {
      var pt = l.ax === "x" ? { x: l.v, y: 0, z: l.z } : { x: l.x, y: 0, z: l.v }; if (P(pt).d < cBox - 1e-9) ladosFundo.push(l);
    });
    function ladoDeFundo(r, w) {
      var tolW = (w.esp || 0.15) + 0.1, alongX = Math.abs(r.a[1] - r.b[1]) < 1e-3, alongZ = Math.abs(r.a[0] - r.b[0]) < 1e-3;
      if (!alongX && !alongZ) return null;
      for (var i = 0; i < ladosFundo.length; i++) {
        var l = ladosFundo[i];
        if (l.ax === "x" && alongZ && Math.abs(r.a[0] - l.v) <= tolW) return l.k;
        if (l.ax === "z" && alongX && Math.abs(r.a[1] - l.v) <= tolW) return l.k;
      }
      return false;
    }
    /* arquitetura: piso e paredes recortadas pela caixa (até a altura do tubo mais alto + folga) */
    paredesDoPav(est, pv).forEach(function (w) {
      var r = recortaEixo(w, { x0: b.x0 - w.esp, x1: b.x1 + w.esp, z0: b.z0 - w.esp, z1: b.z1 + w.esp }); if (!r) return;
      if (Math.max(w.y0, pv.cota) >= Math.min(w.y1, yT + K2.perspTopo) - 0.1) return;   /* 22/12/2026: parede que começa acima do corte (a do andar de cima) saía virada para baixo */
      /* só as paredes do FUNDO (as da frente cortadas, como na perspectiva de banheiro das pranchas de projeto) */
      if (P({ x: (r.a[0] + r.b[0]) / 2, y: 0, z: (r.a[1] + r.b[1]) / 2 }).d > cBox + K2.perspFrente) return;
      /* 15/11/2026 (o Rogério): SÓ DUAS paredes — as duas faces do fundo do cômodo (a dos tubos e a lateral ao lado); pedaço de parede de outro cômodo que cruza o recorte não entra */
      var ladoW = ladoDeFundo(r, w);
      if (ladoW === false) return;
      if (ladoW) { if (paredesIso.indexOf(ladoW) < 0) paredesIso.push(ladoW); }
      var he = w.esp / 2, pl = [[r.a[0] - w.n[0] * he, r.a[1] - w.n[1] * he], [r.b[0] - w.n[0] * he, r.b[1] - w.n[1] * he], [r.b[0] + w.n[0] * he, r.b[1] + w.n[1] * he], [r.a[0] + w.n[0] * he, r.a[1] + w.n[1] * he]];
      par3d.push({ pl: pl, y0: Math.max(w.y0, pv.cota), y1: Math.min(w.y1, yT + K2.perspTopo), lado: ladoW });   /* HIDRO-3D: a mesma parede em 3D para o render */
    });
    /* 22/12/2026: o "L" COMPLETO. A caixa do ambiente é recortada a 1,1 m dos aparelhos: em cômodo grande (cozinha, circulação, lavabo comprido) a borda dela não encosta na
       parede e o lado do fundo saía sem parede. O lado que ficou sem procura a parede paralela mais perto (até perspBuscaParede) e o piso cresce até ela. */
    var bP = { x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1 };
    if (!(ajV && ajV.crop)) ladosFundo.forEach(function (l) {
      if (paredesIso.indexOf(l.k) >= 0) return;
      var eX = l.ax === "x", sg = l.k.charAt(1) === "0" ? -1 : 1, a0 = eX ? b.z0 : b.x0, a1 = eX ? b.z1 : b.x1, melhor = null;
      paredesDoPav(est, pv).forEach(function (w) {
        if (Math.abs(eX ? w.u[0] : w.u[1]) > 0.02 || Math.max(w.y0, pv.cota) >= Math.min(w.y1, yT + K2.perspTopo) - 0.1 || w.y1 < pv.cota + K2.perspAlturaMinParede) return;   /* paralela ao lado e com altura de parede (mureta não) */
        var cN = eX ? w.c[0] : w.c[1], cL = eX ? w.c[1] : w.c[0], dist = (cN - l.v) * sg, i0 = Math.max(a0, cL - w.L / 2), i1 = Math.min(a1, cL + w.L / 2);
        if (dist < -K2.perspBuscaDentro || dist > K2.perspBuscaParede || i1 - i0 < (a1 - a0) * K2.perspCobreParede) return;
        var nota = Math.abs(dist) - (i1 - i0) / (a1 - a0) * 0.3;   // hid:ok desempate: a parede que cobre mais o lado
        if (!melhor || nota < melhor.nota) melhor = { w: w, i0: i0, i1: i1, cN: cN, nota: nota };
      });
      if (!melhor) return;
      var w1 = melhor.w, h1 = w1.esp / 2, n0 = melhor.cN - h1, n1 = melhor.cN + h1, i0b = melhor.i0, i1b = melhor.i1;
      var pl1 = eX ? [[n0, i0b], [n1, i0b], [n1, i1b], [n0, i1b]] : [[i0b, n0], [i1b, n0], [i1b, n1], [i0b, n1]], yA = Math.max(w1.y0, pv.cota), yZ = Math.min(w1.y1, yT + K2.perspTopo);
      par3d.push({ pl: pl1, y0: yA, y1: yZ, lado: l.k }); paredesIso.push(l.k); bP[l.k] = melhor.cN;
    });
    /* 29/12/2026: as duas paredes do fundo fecham a quina em meia-esquadria (eram dois prismas atravessados, com as linhas de uma passando por dentro da outra) */
    var fora3d = {};
    if (PAR()) {
      var emPe = trs.filter(function (t) { return Math.abs(t.p1.y - t.p2.y) > 0.3 && Math.abs(t.p1.x - t.p2.x) + Math.abs(t.p1.z - t.p2.z) < 0.05; }), polP = paredesDoPav(est, pv).map(function (w) { return w.pts; });   // hid:ok m: tubo em pé (a prumada, não o toco)
      par3d = PAR().quinaIso(PAR().cobrirTubos(par3d, emPe.map(function (t) { return { x: t.p1.x, z: t.p1.z, de: (+t.dn || 50) / 1000 }; }), function (x, z) { return polP.some(function (p) { return PAR().distPol([x, z], p) <= 0.01; }); }));   // hid:ok mm → m
      emPe.forEach(function (t) { if (PAR().porFora(par3d, t.p1.x, t.p1.z)) fora3d[t.id] = 1; });
    }
    par3d.forEach(function (w) { prisma(w.pl, w.y0, w.y1, P).forEach(function (f) { faces.push(f); }); });
    var piso = [[bP.x0, bP.z0], [bP.x1, bP.z0], [bP.x1, bP.z1], [bP.x0, bP.z1]].map(function (q) { return P({ x: q[0], y: pv.cota, z: q[1] }); });
    /* louças, metais e equipamentos: as LINHAS da malha real (silhueta e vincos vistos desta direção), em meio-tom — a louça
       é transparente e o esgoto que passa atrás dela aparece inteiro */
    var loucas = [];
    var ehLouca = ehLoucaDe(c.redeTotal || c.rede);
    try { loucas = linhasLoucas(est, c.modelo.avaliarFam, P.viewer, function (fi) { return ehLouca(fi) && dentro(fi) && fi.y >= b0 - KI.tolPiso_m && fi.y < b1 && !famForaDoGrupo(fi.famId, c.grupo); }, c.grupo); } catch (e) { loucas = []; }
    /* HIDRO-3D: no caderno por grupo a louça/móvel acima do recorte (chaminé da churrasqueira, armário alto) sai do enquadramento: o isométrico mostra o que está na altura da instalação */
    if (c.grupo) loucas = loucas.filter(function (sg) { return sg[0][1] <= yT + 0.5 && sg[1][1] <= yT + 0.5; });
    /* a foto do isométrico só leva a instalação e a louça/aparelho do cômodo: estrutura, esquadria e laje ficam fora (28/12/2026, pedido 231) */
    var idsLouca = arr(est.familias).filter(function (fi) { return ehLouca(fi) && dentro(fi) && !/porta|janela|esquadria/.test(txt(fi.famId)); }).map(function (fi) { return String(fi.id); });
    var vols = [];
    if (FOTO3D) {
      try { vols = volumesLoucas(est, c.modelo.avaliarFam, P.viewer, function (fi) { return ehLouca(fi) && dentro(fi) && fi.y >= b0 - KI.tolPiso_m && fi.y < b1 && !famForaDoGrupo(fi.famId, c.grupo); }, c.grupo, c.grupo ? yT + 0.5 : Infinity); } catch (e) { vols = []; }   // hid:ok mesma folga do contorno das louças
      par3d.forEach(function (w) { volumeParede(w).forEach(function (q) { vols.push(q); }); });
      var ql = [[bP.x0, bP.z0], [bP.x1, bP.z0], [bP.x1, bP.z1], [bP.x0, bP.z1]], pz4 = [], lz4 = [];
      ql.forEach(function (q, i) { var q2 = ql[(i + 1) % 4]; pz4.push(r4(q[0]), r4(pv.cota), r4(q[1])); lz4.push(r4(q[0]), r4(pv.cota), r4(q[1]), r4(q2[0]), r4(pv.cota), r4(q2[1])); });
      vols.push({ tipo: "piso", pos: pz4, idx: [0, 1, 2, 0, 2, 3], linhas: lz4 });
    }
    /* tubos com o DE real, conexões brancas, caixas */
    trs.forEach(function (t) {
      var k = null; try { k = G ? G.cotasTubo(t.material, t.dn) : null; } catch (e) { k = null; }
      /* o trecho que sai do ambiente (barrilete, coletor) é recortado na caixa: a perspectiva é SÓ do cômodo */
      var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, ta = 0, tb = 1, f0 = K2.folgaAmb, lim = [[-dx, t.p1.x - (bT.x0 - f0)], [dx, (bT.x1 + f0) - t.p1.x], [-dz, t.p1.z - (bT.z0 - f0)], [dz, (bT.z1 + f0) - t.p1.z]];
      for (var li = 0; li < 4; li++) { var lp = lim[li][0], lq = lim[li][1]; if (Math.abs(lp) < 1e-12) continue; var lr = lq / lp; if (lp < 0) { if (lr > ta) ta = lr; } else if (lr < tb) tb = lr; }
      if (tb - ta < 1e-6) return;
      function em(f) { return { x: t.p1.x + dx * f, y: t.p1.y + (t.p2.y - t.p1.y) * f, z: t.p1.z + dz * f }; }
      var c1 = em(ta), c2 = em(tb);
      var yL = tetoDe(t.sistema); if (Math.min(c1.y, c2.y) > yL + KI.tolPiso_m) return;   /* o trecho INTEIRO acima do corte do ambiente (o barrilete no forro) não é do cômodo: só o que cruza o corte sai interrompido */
      var q1 = { x: c1.x, y: Math.min(c1.y, yL), z: c1.z }, q2 = { x: c2.x, y: Math.min(c2.y, yL), z: c2.z }, cortado = !!t.cortaCima || c1.y > yL + KI.tolPiso_m || c2.y > yL + KI.tolPiso_m;
      var a = P(q1), bb = P(q2);
      itens.push({ tipo: "tubo", t: t, a: a, b: bb, q1: q1, q2: q2, ta: ta, tb: tb, cortado: cortado, cortadoBaixo: !!t.cortaBaixo, de: (k && k.de > 0 ? k.de : +t.dn || 20) / 1000, d: (a.d + bb.d) / 2 });   // hid:ok mm → m
    });
    arr(c.rede.conexoes).forEach(function (cx) {
      if (cx.y < b0 || cx.y >= b1 || cx.y > tetoDe(cx.sistema) + KI.tolPiso_m || cx.sistema === "incendio" || !FC.cx(cx, dentro(cx))) return;
      var k = null; try { k = G ? G.cotasConexao(cx.material, cx.tipo, cx.dn) : null; } catch (e) { k = null; }
      var p = P(cx); itens.push({ tipo: "conexao", p: p, cx: cx, r: (k && k.od > 0 ? k.od : (+cx.dn || 20) * K2.perspOd) / 2000, d: p.d + K2.perspFrente });   // hid:ok mm → m (raio)
    });
    arr(c.rede.pecas).forEach(function (k) {
      if (k.y < b0 || k.y >= b1 || !FC.pc(k, dentro(k))) return;
      if (c.cortaY && k.y > yT + KI.tolPiso_m) return;   /* HIDRO-3D: acima do recorte do detalhe (terminal da ventilação): só na tabela, marcada */
      /* caixa sifonada / ralo: a TAMPA no piso com a grelha (como na planta), não um cubo */
      var Pc = B.PECAS[k.peca] || {}, hx = Pc.forma === "caixa" ? (Pc.w || K2.perspPeca * 2) / 2 : (Pc.r || K2.perspPeca), hz = Pc.forma === "caixa" ? (Pc.d || K2.perspPeca * 2) / 2 : (Pc.r || K2.perspPeca);
      var pl = [[k.x - hx, k.z - hz], [k.x + hx, k.z - hz], [k.x + hx, k.z + hz], [k.x - hx, k.z + hz]], gi = [];
      for (var g = 1; g < K2.perspGrade; g++) { var fx = -hx + 2 * hx * g / K2.perspGrade, fz = -hz + 2 * hz * g / K2.perspGrade; gi.push([P({ x: k.x + fx, y: k.y, z: k.z - hz }), P({ x: k.x + fx, y: k.y, z: k.z + hz })], [P({ x: k.x - hx, y: k.y, z: k.z + fz }), P({ x: k.x + hx, y: k.y, z: k.z + fz })]); }
      itens.push({ tipo: "peca", pts: pl.map(function (q) { return P({ x: q[0], y: k.y, z: q[1] }); }), grade: gi, d: P(k).d + K2.perspFrente, k: k });
    });
    var pontos = arr(c.rede.ligacoes).filter(function (l) { return l.tipo === "aparelho" && dentro(l) && l.y >= b0 && l.y < b1; });
    var acess = arr(c.rede.acessorios).filter(function (a) { return a.centro && a.centro.y >= b0 && a.centro.y < b1 && FC.ac(a, dentro(a.centro)); });
    return { esconder: FC.uids, idsLouca: idsLouca, auto: infoAuto, paredesIso: paredesIso, dCentro: cBox, faces: faces, piso: piso, itens: itens, loucas: loucas, trs: trs, pontos: pontos, acess: acess, P: P, vista: vista, vistaNome: /^A/.test(vista) ? "órbita " + vista.slice(1) + "°" : vista, pv: pv, b: b, yB: yB, yT: yT, par3d: par3d, porFora: fora3d, volumes: vols, linhas: linhasEspeciais(c), chave: chaveV, ajuste: ajV, grupo: c.grupo ? String(c.grupo.id) : null };
  }
  /* 14/11/2026 — O ISOMÉTRICO DE SISTEMA COM O DESENHO DO MODELO (o Rogério: "a prancha tem que sair do mesmo jeito que está no
     sistema; está saindo o tracejado estranho"). O isométrico de linha (js/hidisometrico.js: duas linhas finas e tique de
     joelho) passa a ser a PERSPECTIVA dos mesmos trechos — tubo com o DE real na cor do sistema, conexão, caixa e louça, como a
     tela e a perspectiva do ambiente. A caixa do recorte é a dos trechos do desenho; a altura vai do mais baixo ao mais alto. */
  function perspectivaDoIso(c, d) {
    var ids = {}; arr(d.trechos).forEach(function (id) { ids[id] = 1; });
    var trs = arr(c.rede.trechos).filter(function (t) { return ids[t.id]; });
    if (!trs.length) return null;
    var xs = [], zs = [], ys = [], sis = {}; trs.forEach(function (t) { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); ys.push(t.p1.y, t.p2.y); sis[t.sistema] = 1; });
    var fo = K2.folgaAmb, amb = { x0: Math.min.apply(null, xs) - fo, x1: Math.max.apply(null, xs) + fo, z0: Math.min.apply(null, zs) - fo, z1: Math.max.apply(null, zs) + fo };
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pv0 = null;
    arr(c.pavs).forEach(function (p) { if (p.cota <= y0 + K2.cortePiso && (!pv0 || p.cota > pv0.cota)) pv0 = p; });
    pv0 = pv0 || arr(c.pavs)[0] || { nome: "", cota: 0 };
    var pv = {}; for (var k in pv0) if (Object.prototype.hasOwnProperty.call(pv0, k)) pv[k] = pv0[k];
    pv.base = y0 - K2.cortePiso; pv.sup = y1 + K2.cortePiso;
    /* a rede SÓ do desenho: os trechos dele, e conexão/peça/ponto/acessório dos sistemas dele */
    var r = {}; for (var q in c.rede) if (Object.prototype.hasOwnProperty.call(c.rede, q)) r[q] = c.rede[q];
    r.trechos = trs;
    r.conexoes = arr(c.rede.conexoes).filter(function (x) { return sis[x.sistema]; });
    r.pecas = arr(c.rede.pecas).filter(function (x) { return !x.sistema || sis[x.sistema]; });
    r.ligacoes = arr(c.rede.ligacoes).filter(function (l) { return ids[l.trecho]; });
    r.acessorios = arr(c.rede.acessorios).filter(function (a) { return !a.sistema || sis[a.sistema]; });
    var cc = {}; for (var m in c) if (Object.prototype.hasOwnProperty.call(c, m)) cc[m] = c[m];
    cc.rede = r; cc.redeTotal = c.redeTotal || c.rede;   /* a rede inteira: de onde o tubo vem, para onde vai e a cor da linha não cabem no recorte */
    if (EDT()) cc.chaveVista = EDT().chaveIso(d.titulo);   /* ETAPA 3: o isométrico de sistema é achado pelo TÍTULO, que não depende da ordem das folhas */
    return perspectivaDe(cc, amb, pv);
  }
  /* 14/11/2026 — A FOTO DO MODELO NA PERSPECTIVA: com FOTO3D (a geração no app passa BIM.fotoIso), cada perspectiva e cada isométrico
     é a IMAGEM DA CENA DO BIM no mesmo enquadramento da projeção — a peça como está na tela (o Rogério: "igual tá na visualização do
     sistema"). Sem o 3D aberto (Node, teste), segue o desenho vetorial de antes. As imagens vão para o PDF por chave (IMAGENS). */
  var FOTO3D = null, IMAGENS = null;   /* FOTO3D também diz à perspectivaDe se vale montar os volumes */
  /* O QUE EXISTE NO PROJETO (15/11/2026, auditoria do PDF real): legenda, títulos e detalhes típicos só falam do que a rede/o modelo TÊM (sem ventilação, caixa de
     gordura, redução, curva de transposição… quando não há). Preenchido em gerar() e zerado no fim; null = sem filtro (chamadas avulsas). */
  var EXISTE = null;
  function existeDe(rede, modelo, ix) {
    var e = { sis: {}, cx: {}, pecas: {}, acess: {}, fam: {}, prum: {} };
    arr(rede && rede.trechos).forEach(function (t) { e.sis[t.sistema] = 1; });
    arr(rede && rede.conexoes).forEach(function (k) { e.cx[txt(k.tipo)] = 1; });
    arr(rede && rede.pecas).forEach(function (k) { e.pecas[txt(k.peca)] = 1; if (txt(k.peca) === "caixa_inspecao") e[k.tipoCaixa === "tigre" ? "cxTigre" : "cxOutra"] = 1; if (/^(cap|plugue|tampao)/.test(txt(k.peca))) e.cx.cap = 1; });
    arr(rede && rede.acessorios).forEach(function (a) { e.acess[txt(a.acessorio)] = 1; });
    arr(modelo && modelo.estado && modelo.estado.familias).forEach(function (f) { e.fam[txt(f.famId)] = 1; });
    /* F5 da noite de 01/12/2026: os PREFIXOS de prumada que o projeto tem (AF, SR, AQ, TQ, TV, AP — js/hidprumadas.js, o mesmo nome da planta da tela); o tubo de queda do cálculo (ix.tq) conta como TQ */
    try { var HPr = dep("HidPrumadas", "./hidprumadas.js"); if (HPr && HPr.nomear) HPr.nomear(modelo && modelo.estado, null, {}).lista.forEach(function (p) { e.prum[p.prefixo] = 1; }); } catch (eP) { /* sem o motor: só o que o cálculo traz */ }
    if (ix && ix.tq && Object.keys(ix.tq).length) e.prum.TQ = 1;
    e.mudaDN = mudaDN(ix);
    return e;
  }
  /* a linha da legenda existe no projeto? (chave = a de legendaItens) */
  function legendaExiste(k) {
    var e = EXISTE; if (!e) return true;
    var cx = function () { for (var i = 0; i < arguments.length; i++) if (e.cx[arguments[i]]) return true; return false; };
    var m = /^sis:(.+)$/.exec(k); if (m) return !!e.sis[m[1]];
    switch (k) {
      case "linhaVE": return !!e.sis.ventilacao;
      case "rg": return !!e.acess.registro_gaveta; case "rp": return !!e.acess.registro_pressao;
      case "registro": return !!(e.acess.registro_esfera || e.acess.valvula_retencao);
      case "hm": return !!e.fam["hid-hidrometro"];
      case "cx:joelho90": return cx("joelho90", "joelho45"); case "cx:curva90": return cx("curva90", "curva45");
      case "cx:te": return cx("te", "te_reducao", "te_inspecao"); case "cx:juncao": return cx("juncao", "juncao_reducao");
      case "cx:luva": return cx("luva", "uniao"); case "cx:reducao": return cx("reducao", "juncao_reducao", "te_reducao");
      case "cx:cap": return cx("cap"); case "cx:curva_transposicao": return cx("curva_transposicao");
      case "caixa": return Object.keys(e.pecas).length > 0;
      case "balao": return Object.keys(e.prum).length > 0;
      default: return true;
    }
  }
  function limitesPersp(pz) {
    /* mínimo e máximo correndo os pontos (não Math.min.apply): a casa de 2 pavimentos passa de 100 mil pontos e o apply estourava a pilha
       ("Maximum call stack size exceeded", 04/12/2026) — as pranchas do hidro não saíam */
    var b = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity };
    function junta(p) { if (p.u < b.u0) b.u0 = p.u; if (p.u > b.u1) b.u1 = p.u; if (p.v < b.v0) b.v0 = p.v; if (p.v > b.v1) b.v1 = p.v; }
    pz.faces.forEach(function (f) { f.pts.forEach(junta); }); pz.piso.forEach(junta);
    pz.itens.forEach(function (it) { if (it.pts) it.pts.forEach(junta); if (it.a) { junta(it.a); junta(it.b); } if (it.p) junta(it.p); });
    pz.loucas.forEach(function (sg) { junta(pz.P({ x: sg[0][0], y: sg[0][1], z: sg[0][2] })); junta(pz.P({ x: sg[1][0], y: sg[1][1], z: sg[1][2] })); });
    return b;
  }
  /* a foto de CIMA do modelo para a planta: u = x·s, v = z·s (o mesmo papel do vetor), recorte do piso até acima do tubo mais alto */
  /* a cor do CORPO das conexões: a do sistema escurecida (K2.tomConexao), canal por canal */
  function coresConexao(cor, tom) {
    var out = {};
    ["AF", "AQ", "ES", "VE", "AP"].forEach(function (k) { var v = parseInt(String(cor[k]).slice(1), 16); out[k] = "#" + [16, 8, 0].map(function (b) { var c = Math.round(((v >> b) & 255) * tom); return (c < 16 ? "0" : "") + c.toString(16); }).join(""); });   // hid:ok canais R, G e B do #rrggbb
    return out;
  }
  /* os sistemas que a folha mostra em cor (22/12/2026): só os dos trechos dela; o esgoto leva a ventilação. A planta pluvial pintava também o esgoto e a água. */
  function sistemasDaFoto(trs) { var o = {}; arr(trs).forEach(function (t) { o[t.sistema] = 1; }); if (o.esgoto) o.ventilacao = 1; return Object.keys(o).sort(); }
  function fotoPlanta(c, sis, trs, pv, bb, s2, opc) {
    if (!FOTO3D || !trs || !trs.length) return null;
    var ys = []; trs.forEach(function (t) { ys.push(t.p1.y, t.p2.y); });
    var yMin = Math.min(pv.cota, Math.min.apply(null, ys)) - K2.fotoPlanta.abaixo;
    /* 22/12/2026: a foto NÃO desce abaixo da faixa do pavimento. O tubo de queda vai até o térreo e levava o recorte junto: a planta do 1º pavimento mostrava os móveis,
       o forro ripado e as caixas do térreo por baixo (o piso saía cinza e embaçado). No térreo base = -Infinity: tudo o que é enterrado segue aparecendo. */
    if (pv.base != null && isFinite(pv.base)) yMin = Math.max(yMin, pv.base);
    var yMax = Math.min(Math.max.apply(null, ys) + K2.fotoPlanta.acima, pv.cota + K2.fotoPlanta.teto);
    var x0 = bb.x0 / s2, x1 = bb.x1 / s2, z0 = bb.y0 / s2, z1 = bb.y1 / s2, tc = { x: (x0 + x1) / 2, y: (yMin + yMax) / 2, z: (z0 + z1) / 2 };
    var foco = /^agua/.test(String(sis)) ? ["agua"] : sis === "esgoto" || sis === "ventilacao" ? ["esgoto"] : ["agua", "esgoto"];
    var r = null; try { r = FOTO3D({ cores: K2.cor, linhas: linhasEspeciais(c), foco: foco, soSistema: !!c.grupo, soInstalacao: !(opc && opc.reservTransl), sistemas: sistemasDaFoto(trs), loucasTransl: true, reservTransl: !!(opc && opc.reservTransl), ocultar: opc && arr(opc.ocultar).length ? { cats: [], discs: [], uids: opc.ocultar } : undefined, pisoOp: K2.pisoOp, pecaOp: K2.pecaOp, R: [s2, 0, 0], U: [0, 0, -s2], V: [0, 1, 0], T: [tc.x, tc.y, tc.z], uT: tc.x * s2, vT: tc.z * s2, u0: bb.x0, u1: bb.x1, v0: bb.y0, v1: bb.y1,
      largura: Math.min(4096, Math.round((bb.x1 - bb.x0) * K2.fotoPlanta.pxMm)), min: [x0 - 0.05, yMin, z0 - 0.05], max: [x1 + 0.05, yMax, z1 + 0.05] }); } catch (e) { r = null; }
    if (!r || !r.ok || !r.url) return null;
    var b64 = String(r.url).replace(/^data:image\/jpeg;base64,/, ""), bin = typeof atob === "function" ? atob(b64) : (typeof Buffer !== "undefined" ? Buffer.from(b64, "base64").toString("binary") : null);
    if (!bin) return null;
    IMAGENS = IMAGENS || {}; var key = "f" + (Object.keys(IMAGENS).length + 1);
    IMAGENS[key] = { jpeg: bin, pxW: r.w, pxH: r.h };
    return { key: key, href: r.url };
  }
  /* recorte de polígono num retângulo (o mesmo do caderno) */
  function clipPoly(pts, b) {
    var out = pts.slice();
    function passa(entrada, dentro, inter) {
      var res = [];
      for (var i = 0; i < entrada.length; i++) {
        var a = entrada[i], c = entrada[(i + 1) % entrada.length], da = dentro(a), dc = dentro(c);
        if (da) res.push(a);
        if (da !== dc) res.push(inter(a, c));
      }
      return res;
    }
    out = passa(out, function (p) { return p[0] >= b.x0; }, function (a, c) { var t = (b.x0 - a[0]) / (c[0] - a[0]); return [b.x0, a[1] + t * (c[1] - a[1])]; });
    if (out.length) out = passa(out, function (p) { return p[0] <= b.x1; }, function (a, c) { var t = (b.x1 - a[0]) / (c[0] - a[0]); return [b.x1, a[1] + t * (c[1] - a[1])]; });
    if (out.length) out = passa(out, function (p) { return p[1] >= b.z0; }, function (a, c) { var t = (b.z0 - a[1]) / (c[1] - a[1]); return [a[0] + t * (c[0] - a[0]), b.z0]; });
    if (out.length) out = passa(out, function (p) { return p[1] <= b.z1; }, function (a, c) { var t = (b.z1 - a[1]) / (c[1] - a[1]); return [a[0] + t * (c[0] - a[0]), b.z1]; });
    return out;
  }
  /* hachura a 45° (no papel) num polígono convexo: as retas paralelas cortadas pelas arestas */
  function hachura(D, P, passo) {
    if (!P || P.length < 3) return;
    var dx = Math.SQRT1_2, dy = -Math.SQRT1_2, nx = -dy, ny = dx, ts = P.map(function (q) { return q[0] * nx + q[1] * ny; });
    var t0 = Math.min.apply(null, ts), t1 = Math.max.apply(null, ts);
    for (var t = Math.ceil(t0 / passo) * passo; t < t1; t += passo) {
      var cut = [];
      for (var i = 0; i < P.length; i++) { var A = P[i], B = P[(i + 1) % P.length], ta = ts[i], tb = ts[(i + 1) % P.length]; if ((ta - t) * (tb - t) < 0) { var f = (t - ta) / (tb - ta); cut.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]); } }
      if (cut.length >= 2) D.add('<line x1="' + n(cut[0][0]) + '" y1="' + n(cut[0][1]) + '" x2="' + n(cut[1][0]) + '" y2="' + n(cut[1][1]) + '" stroke="#aaaaaa" stroke-width="0.09" data-cam="HID-CONTEXTO"/>');
    }
  }
  function rasterDe(pz) {
    if (!FOTO3D || !pz || !pz.P) return null;
    var P = pz.P, O = P({ x: 0, y: 0, z: 0 }), ex = P({ x: 1, y: 0, z: 0 }), ey = P({ x: 0, y: 1, z: 0 }), ez = P({ x: 0, y: 0, z: 1 });
    var R = [ex.u - O.u, ey.u - O.u, ez.u - O.u], U = [-(ex.v - O.v), -(ey.v - O.v), -(ez.v - O.v)], V = P.viewer;
    var lim = limitesPersp(pz), mg = (lim.u1 - lim.u0) * 0.04; lim.u0 -= mg; lim.u1 += mg; lim.v0 -= mg; lim.v1 += mg;
    var fo = K2.folgaAmb, b = caixaCom(pz.b, pz.trs), tc = { x: (b.x0 + b.x1) / 2, y: (pz.yB + pz.yT) / 2, z: (b.z0 + b.z1) / 2 }, pt = P(tc);
    /* o sistema da FOLHA vai em cor (a da legenda: esgoto VERDE), o outro em meio-tom (o Rogério, HID-R00 (51), 14/11/2026) */
    var foco = []; arr(pz.trs).forEach(function (t) { var g = /^agua/.test(t.sistema) ? "agua" : "esgoto"; if (foco.indexOf(g) < 0) foco.push(g); });
    var escF = arr(pz.esconder);   /* a coluna que passa na caixa do recorte e é de outro cômodo (tubosDoComodo): fora do desenho, fora da foto */
    var ocV = pz.ajuste && pz.ajuste.oculto ? pz.ajuste.oculto : null;   /* ETAPA 3: categorias, disciplinas e peças que o usuário escondeu nesta vista */
    /* 27/11/2026 (o Rogério, caderno HID-R00): na folha de UM grupo (água OU esgoto) o outro sistema não aparece nem em meio-tom — soSistema */
    var r = null; try { r = FOTO3D({ cores: K2.cor, linhas: pz.linhas, foco: foco.length ? foco : ["agua", "esgoto"], soSistema: !!pz.grupo, soInstalacao: true, sistemas: sistemasDaFoto(pz.trs), semArquitetura: true, soLoucas: pz.idsLouca, loucasTransl: true, reservTransl: true, pisoOp: K2.pisoOp, pecaOp: K2.pecaOp, R: R, U: U, V: V, T: [tc.x, tc.y, tc.z], uT: pt.u, vT: pt.v, u0: lim.u0, u1: lim.u1, v0: lim.v0, v1: lim.v1,
      volumes: arr(pz.volumes).length ? pz.volumes : undefined, coresConexao: coresConexao(K2.cor, K2.tomConexao),
      ocultar: escF.length || (ocV && (ocV.cats.length || ocV.discs.length || ocV.uids.length)) ? { cats: ocV ? ocV.cats : [], discs: ocV ? ocV.discs : [], uids: (ocV ? ocV.uids : []).concat(escF) } : undefined,
      /* a parede da FRENTE (do lado de quem olha) fica fora do recorte e a do FUNDO entra: o fundo aparece limpo (o Rogério: "a parede na frente você oculta") */
      /* 22/12/2026: a foto já não leva parede nenhuma (soInstalacao): o recorte da frente só cortava o TUBO embutido nela (a coluna de ventilação sumia). Folga igual nos quatro lados. */
      min: [b.x0 - fo, pz.yB - 0.05, b.z0 - fo], max: [b.x1 + fo, pz.yT + K2.perspTopo, b.z1 + fo] }); } catch (e) { r = null; }
    if (!r || !r.ok || !r.url) return null;
    var b64 = String(r.url).replace(/^data:image\/jpeg;base64,/, ""), bin = typeof atob === "function" ? atob(b64) : (typeof Buffer !== "undefined" ? Buffer.from(b64, "base64").toString("binary") : null);
    if (!bin) return null;
    IMAGENS = IMAGENS || {}; var key = "f" + (Object.keys(IMAGENS).length + 1);
    IMAGENS[key] = { jpeg: bin, pxW: r.w, pxH: r.h };
    return { key: key, href: r.url, volumes: r.volumes > 0, jpeg: bin, pxW: r.w, pxH: r.h, u0: lim.u0, u1: lim.u1, v0: lim.v0, v1: lim.v1 };
  }
  /* ------------------------------------------------------------ ESQUEMA ISOMÉTRICO POR AMBIENTE (14/11/2026, referência do Rogério:
   * "fica a planta, chapada assim, e focando só nas questões técnicas: a altura que sai o ponto"). A planta do ambiente CHAPADA no
   * piso (paredes e louças do modelo, o nome do cômodo), a tubulação em LINHA ÚNICA na cor do sistema, o DN ao longo do tubo, a
   * altura de cada ponto e registro numa CHAMADA tracejada ("+0,60" sobre o traço) e a sigla da peça (LV, CH, BCA, RG, RP). */
  function esquemaIsoDe(c, amb, pv, sisL) {
    var cc = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cc[k] = c[k];
    var r = {}; for (var q in c.rede) if (Object.prototype.hasOwnProperty.call(c.rede, q)) r[q] = c.rede[q];
    var quer = {}; sisL.forEach(function (x) { quer[x] = 1; });
    r.trechos = arr(c.rede.trechos).filter(function (t) { return quer[t.sistema]; });
    r.conexoes = arr(c.rede.conexoes).filter(function (x) { return quer[x.sistema]; });
    r.pecas = arr(c.rede.pecas).filter(function (x) { return quer[x.sistema]; });
    var idsT = {}; r.trechos.forEach(function (t) { idsT[t.id] = 1; });
    r.ligacoes = arr(c.rede.ligacoes).filter(function (l) { return idsT[l.trecho]; });
    r.acessorios = arr(c.rede.acessorios).filter(function (a) { return !a.sistema || quer[a.sistema]; });
    cc.rede = r; cc.redeTotal = c.redeTotal || c.rede;
    /* o prumo (ventilação, coluna) sai INTERROMPIDO logo acima do ponto mais alto do cômodo: o desenho fica no que interessa */
    var hs = [K2.esquema.alturaMin]; r.ligacoes.forEach(function (l) { if (l.tipo === "aparelho" && l.y != null) hs.push(l.y - pv.cota); });
    r.acessorios.forEach(function (ac) { if (ac.centro) hs.push(ac.centro.y - pv.cota); });
    cc.cortaY = Math.max.apply(null, hs) + K2.esquema.folgaTopo;
    if (EDT()) cc.chaveVista = EDT().chaveVista(amb, sisL.join("+"), pv, "esq");   /* ETAPA 3: o esquema (linha única) é OUTRA vista do mesmo ambiente: ajuste próprio */
    var pz = perspectivaDe(cc, amb, pv); if (!pz) return null;
    pz.esquema = true; pz.sisL = sisL; pz.amb = amb;
    return pz;
  }
  /* ------------------------------------------------------------ FOLHA "RESERVATÓRIO" (15/11/2026, pedido do Rogério)
   * Uma folha por caixa d'água/reservatório do modelo (caixasReais): PLANTA da região da caixa (a foto de cima do modelo, parede só em contorno)
   * com as cotas da caixa até as FACES INTERNAS das paredes nas duas direções (o mesmo estilo das cotas de locação do caderno) e CORTE (o perfil
   * da caixa na proporção da família colocada) com a cota da base até o piso/laje e os balões de DN de cada ligação. Título embaixo, com a escala. */
  /* O BARRILETE DA CAIXA no modelo (ids "bar-<caixa>-<parte>-<n>" do js/hidbarrilete.js): tubos com o DN do DIMENSIONAMENTO (c.ix), os
     registros (rg-saida/coluna/limpeza/alimentacao) e as COLUNAS que descem dele (nome AF-n do mesmo critério do esquema vertical) */
  var PARTES_BAR = "saida|tomada|barrilete|coletor|coluna|ventilacao|extravasor|limpeza|alimentacao|respiro";
  function escRx(v) { return String(v).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  /* a PARTE do barrilete se o id é EXATAMENTE "bar-<caixa>-<parte>-<n>" (15/11/2026: "bar-cx-" não pega "bar-cx-2-saida-101", de outra caixa) */
  function parteBar(id, cxId) { var m = new RegExp("^bar-" + escRx(cxId) + "-(" + PARTES_BAR + ")-\\d+b?$").exec(id); return m ? m[1] : null; }
  var CAM_PARTE = { alimentacao: "HID-AF-ABAST-TUBO", extravasor: "HID-AF-EXTR-TUBO", limpeza: "HID-AF-EXTR-TUBO", ventilacao: "HID-VE-TUBO", respiro: "HID-VE-TUBO" };
  function grupoBar(parte) { return { alimentacao: "ALIMENTAÇÃO", saida: "BARRILETE", tomada: "BARRILETE", barrilete: "BARRILETE", coletor: "BARRILETE", extravasor: "EXTRAVASOR", limpeza: "LIMPEZA" }[parte] || null; }
  function barrileteDaCaixa(c, q) {
    var pre = "bar-" + q.id + "-", ixAF = (c.ix && c.ix.agua_fria) || {}, out = { tubos: [], regs: [], colunas: [] };
    var outras = caixasReais(c.modelo).filter(function (o) { return o.id !== q.id; });
    arr(c.rede && c.rede.trechos).forEach(function (t) {
      var id = txt(t.id); if (!t.p1 || !t.p2) return;
      var parte = parteBar(id, q.id), alheio = false;
      /* a INTERLIGAÇÃO entre caixas (o coletor lançado no barrilete de outra caixa do grupo) aparece também nesta folha */
      if (!parte) { outras.forEach(function (o) { if (!parte && parteBar(id, o.id) === "coletor") { parte = "coletor"; alheio = true; } }); }
      if (!parte) return;
      var inf = ixAF[id], dn = num(inf && inf.dn, null) || num(t.dn, null);
      out.tubos.push({ id: id, parte: parte, p1: t.p1, p2: t.p2, dn: dn, interlig: alheio });
    });
    arr(c.rede && c.rede.acessorios).forEach(function (a) {
      var id = txt(a.id), m = /^bar-.+-rg-(saida|coluna|limpeza|alimentacao)-\d+/.exec(id);
      if (m && a.centro && new RegExp("^bar-" + escRx(q.id) + "-rg-").test(id)) out.regs.push({ id: id, parte: m[1], centro: a.centro, dn: num(a.dn, null) });
    });
    var cols = out.tubos.filter(function (t) { return t.parte === "coluna"; }).map(function (t) {
      var cl = c.colunas && c.colunas[t.id];
      return { id: t.id, x: t.p1.x, z: t.p1.z, topo: Math.max(t.p1.y, t.p2.y), base: Math.min(t.p1.y, t.p2.y), dn: t.dn, nome: cl && cl.nome ? cl.nome : null };
    });
    var chaves = {}; cols = cols.filter(function (k) { var kk = Math.round(k.x * 100) + "," + Math.round(k.z * 100); if (chaves[kk]) { if (k.dn != null && (chaves[kk].dn == null || k.dn > chaves[kk].dn)) chaves[kk].dn = k.dn; return false; } chaves[kk] = k; return true; });   /* o registro parte a coluna em dois tubos: uma coluna só */
    cols.sort(function (a, b) { return a.x - b.x || a.z - b.z; });
    var vistos = {}; cols.forEach(function (k) { if (k.nome) vistos[k.nome] = (vistos[k.nome] || 0) + 1; });
    if (cols.some(function (k) { return !k.nome || vistos[k.nome] > 1; })) cols.forEach(function (k, i) { k.nome = "AF-" + (i + 1); });   /* nome repetido (duas colunas na mesma prumada): numera em ordem */
    out.colunas = cols;
    return out;
  }
  /* o segmento (x,z) recortado na caixa; null se fica todo fora (Liang-Barsky) */
  function clipSegCaixa(x0, z0, x1, z1, bx0, bx1, bz0, bz1) {
    var t0 = 0, t1 = 1, dx = x1 - x0, dz = z1 - z0, Pp = [-dx, dx, -dz, dz], Qq = [x0 - bx0, bx1 - x0, z0 - bz0, bz1 - z0];
    for (var i = 0; i < 4; i++) {
      if (Pp[i] === 0) { if (Qq[i] < 0) return null; continue; }
      var r = Qq[i] / Pp[i]; if (Pp[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [x0 + t0 * dx, z0 + t0 * dz, x0 + t1 * dx, z0 + t1 * dz];
  }
  function ligacoesCaixa(c, q) {
    var est = c.modelo && c.modelo.estado, aval = c.modelo && c.modelo.avaliarFam, out = { alim: { tubo: false }, cons: { tubo: false }, extr: { tubo: false }, limp: { tubo: false } }, fam = null, cons = [], av = null;
    arr(est && est.familias).forEach(function (f) { if (txt(f.id) === q.id) fam = f; });
    if (fam && typeof aval === "function") { try { av = aval(fam.famId, fam.tipoId, fam.inst || {}) || {}; cons = arr(av.conectores); } catch (e) { cons = []; av = null; } }
    function cxo(re) { return cons.filter(function (k) { return re.test(txt(k.id)); })[0] || null; }
    var kk = { alim: cxo(K2.reserv.reAlim), cons: cxo(K2.reserv.reCons), extr: cxo(K2.reserv.reExtr), limp: cxo(K2.reserv.reLimp) };
    Object.keys(kk).forEach(function (k) { if (kk[k]) { out[k].y = num(kk[k].y, null); out[k].dn = num(kk[k].dn, 0) > 0 ? num(kk[k].dn, null) : null; }   /* DN 0 = "o dimensionamento define" (família): sem DN */ });
    var ixAF = (c.ix && c.ix.agua_fria) || {};
    function dnDoTrecho(t) { var infT = ixAF[txt(t.id)]; return num(infT && infT.dn, null) || num(t.dn, null); }   /* o DN do DIMENSIONAMENTO vale mais que o lançado */
    /* o DN do tubo que o barrilete lançou (barParte) vale mais que o do conector da família */
    arr(est && est.instalacoes && est.instalacoes.trechos).forEach(function (t) {
      /* o id do trecho do barrilete é "bar-<caixa>-<parte>-<n>" (js/hidbarrilete.js novoId): o estado aplicado nem sempre guarda bar/barParte */
      Object.keys(K2.reserv.parte).forEach(function (k) {
        var dnT0 = dnDoTrecho(t);
        if ((txt(t.bar) === q.id && txt(t.barParte) === K2.reserv.parte[k]) || parteBar(txt(t.id), q.id) === K2.reserv.parte[k]) { out[k].tubo = true; if (dnT0 > 0) out[k].dn = dnT0; }
      });
    });
    /* 15/11/2026 (2ª caixa interligada saía "DN ?"): a ligação que o barrilete não numerou com o id da caixa (satélite, tubo lançado à mão) vale pelo
       TUBO QUE TOCA O CONECTOR da caixa no modelo: o DN dele (do dimensionamento, senão o lançado) é o da ligação */
    var BIm = BI(), cw = [];
    if (BIm && BIm.conectoresDe && av && fam) { try { cw = BIm.conectoresDe(av, { id: fam.id, x: fam.x, y: fam.y, z: fam.z, rotY: fam.rotY != null ? fam.rotY : (fam.inst && fam.inst.rotY) }); } catch (e2) { cw = []; } }
    Object.keys(out).forEach(function (k) {
      if (out[k].tubo) return;
      var re = K2.reserv["re" + ({ alim: "Alim", cons: "Cons", extr: "Extr", limp: "Limp" })[k]];
      cw.filter(function (w) { return re.test(txt(w.id).split(":").pop()); }).forEach(function (w) {
        arr(est && est.instalacoes && est.instalacoes.trechos).forEach(function (t) {
          if (out[k].tubo && out[k].dn != null && !(dnDoTrecho(t) > out[k].dn)) return;
          if (!t.p1 || !t.p2 || (Math.min(dist3d(t.p1, w), dist3d(t.p2, w)) > K2.reserv.tolConector)) return;
          out[k].tubo = true; out[k].ponta = dist3d(t.p1, w) <= dist3d(t.p2, w) ? t.p1 : t.p2; var d = dnDoTrecho(t); if (d > 0) out[k].dn = d;
        });
      });
    });
    return out;
  }
  /* o pavimento de apoio da caixa: o mais alto cuja cota não passa da base da caixa */
  function pavDaCaixa(c, q) {
    var pv = c.pavs[0]; c.pavs.forEach(function (p) { if (p.cota <= q.y + K2.reserv.tolPav) pv = p; });
    return pv;
  }
  function altTituloVista() { var TT = D0().E.T, R = K2.reserv; return TT.titulo * R.fracTit + TT.escala * R.fracEsc + R.folgaTit; }
  /* a INTERLIGAÇÃO com as outras caixas do grupo (o coletor do barrilete): "INTERLIGAÇÃO COM CX-2 - DN 50"; null se não há coletor */
  function interligacaoDe(c, q, bar) {
    var col = bar.tubos.filter(function (t) { return t.parte === "coletor"; }), outras = caixasReais(c.modelo).filter(function (o) { return o.id !== q.id; });
    if (!col.length || !outras.length) return null;
    var dn = col.reduce(function (m, t) { return t.dn != null && t.dn > m ? t.dn : m; }, 0);
    return K2.reserv.rotInter + outras.map(function (o) { return o.nome; }).join(K2.reserv.rotInterJunta) + " - " + (dn ? "DN " + dn : "DN a confirmar");
  }
  /* ------------------------------------------------------------ A PEÇA REAL NOS DETALHES (js/hiddetreal.js; 27/12/2026, o Rogério sobre a caixa d'água e a caixa de inspeção: "quero que mostre o
     detalhamento da peça real"; a caixa redonda de 310 L saía retangular, com a boia de bolinha e quatro círculos de DN soltos). O desenho genérico acabou: ou sai a malha da família do modelo, ou o detalhe não entra. */
  function DETREAL() { return dep("HidDetReal", "./hiddetreal.js"); }
  function ferrDetReal(c, alcance) {
    var cams = D0().E.camadas; function cor(nm) { return cams[nm] ? cams[nm].cor : K2.reserv.corProj; }
    return { br: br, larg: function (t, h) { return c.AP.largTexto(t, h); }, quebrar: c.AP.quebrar, corSis: function (s) { return cor("HID-" + (CAMADA_SIS[s] || "AF") + "-TUBO"); }, corCam: cor,
      barrilete: barrileteDaCaixa, dadosArq: dadosArq, ligacoes: ligacoesCaixa, interlig: interligacaoDe, alcance: alcance, rotuloPeca: function (q) { return rotuloPecaPlanta(c.rede, q.id); } };
  }
  /* a caixa tem peça real no modelo? (malha da família e posição) */
  function resvReal(c, q) {
    if (![q.x, q.y, q.z].every(function (v) { return isFinite(v); }) || !DETREAL()) return false;
    try { return !!DETREAL().cenaReservatorio(c, q, ferrDetReal(c)); } catch (e) { return false; }
  }
  /* as três vistas da caixa: CORTE A-A (entrada, saída e o barrilete), PLANTA e CORTE B-B (extravasor e limpeza), na escala esc; null sem peça real */
  function vistasReservatorio(c, q, esc, alcance) {
    var DR = DETREAL(), H = ferrDetReal(c, alcance), r = DR ? DR.cenaReservatorio(c, q, H) : null; if (!r) return null;
    var T0 = D0().E.T, F = K2.folgaVista, hT = altTituloVista(), o = { h: T0.cota, k: 1000 / esc, avisos: c.avisos };   // hid:ok mm de papel por metro
    var A = DR.corteCaixaDagua(c, r, "x", "A", H, o), B = DR.corteCaixaDagua(c, r, "z", "B", H, { h: o.h, k: o.k, avisos: o.avisos, yB: A.yB }), P = DR.plantaCaixaDagua(c, r, [A, B], H, o);
    function vista(tipo, tit, v, nota) {
      return { tipo: tipo, titulo: tit, escala: esc, w: Math.max(v.w, larguraNota(tit, K2.tituloVista.hNome * K2.reserv.fracTit) + 2 * K2.tituloVista.r + F), h: v.h + F + hT, desenhar: function (D, x, y) {
        D._cotaAttr = ' data-cota="reservatorio"'; v.desenhar(D, x, y); D._cotaAttr = null;
        var k0 = D._tituloK, m0 = D._tituloMaxW; D._tituloK = K2.reserv.fracTit; D._tituloMaxW = this.w; tituloVistaRv(D, x, y + v.h + F, tit, "ESC 1:" + esc + nota); D._tituloK = k0; D._tituloMaxW = m0;
      } };
    }
    var vs = [vista("reservatorio-corte", "CORTE A-A - " + q.nome, A, " - cotas e níveis em m"), vista("reservatorio-planta", "PLANTA - " + q.nome, P, " - cotas em m"), vista("reservatorio-corte", "CORTE B-B - " + q.nome, B, "")];
    var monta = function (e) { return vistasReservatorio(c, q, e, alcance); };
    vs.forEach(function (v, i) { v.ref = { g: "reserv:" + txt(q.id || q.nome), e: esc, i: i, monta: monta }; });
    vs.semParede = P.semParede; vs.semApoio = A.semApoio && B.semApoio; vs.fundo = r.b.y0; return vs;
  }
  function avisosDoReservatorio(c, q, vs) {
    var NM = { alim: "a alimentação", cons: "o consumo", extr: "o extravasor", limp: "a limpeza" }, lig = ligacoesCaixa(c, q), ch = Object.keys(NM), sem = ch.filter(function (k) { return lig[k].dn == null && !lig[k].tubo; }), dnq = ch.filter(function (k) { return lig[k].dn == null && lig[k].tubo; });
    function nomes(L) { return L.map(function (k) { return NM[k]; }).join(", "); }
    if (vs.semApoio) c.avisos.push("Reservatório " + q.nome + ": não há laje, base nem parede embaixo da caixa no modelo (fundo a " + br(vs.fundo, 2) + " m). Modelar o apoio: ele entra sozinho no corte.");
    if (vs.semParede) c.avisos.push("Reservatório " + q.nome + ": nenhuma parede perto da caixa - só a cota do diâmetro (sem cota até a face da parede).");
    if (sem.length) c.avisos.push("Reservatório " + q.nome + ": sem ligação no modelo para " + nomes(sem) + ": a confirmar - lançar o tubo ou rodar o barrilete.");
    if (dnq.length) c.avisos.push("Reservatório " + q.nome + ": DN não informado para " + nomes(dnq) + ": conferir no modelo.");
    /* 17/11/2026: caixa d'água sem a alimentação (boia) no modelo = pendência da folha, avisada na tela (regra hidro: a caixa sai sempre ligada; o Traçar/Montar barrilete resolve) */
    return sem.indexOf("alim") >= 0 ? q.nome + ": SEM ALIMENTAÇÃO (BOIA) NO MODELO - LIGAR O ALIMENTADOR À ENTRADA DA CAIXA" : "";
  }
  function copiaItens(L) { return L.map(function (it) { var o = {}; for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k)) o[k] = it[k]; return o; }); }
  /* AS FOLHAS DOS RESERVATÓRIOS: as três vistas de cada caixa na MAIOR escala em que cabem numa folha (o barrilete comprido é cortado mais perto da caixa antes de a escala cair: 23/12/2026); outra caixa
     ligada entra na mesma folha se couber inteira. → [{ nomes, itens, ocupacao }] */
  function folhasDosReservatorios(c, lista, juntar) {
    var R = K2.reserv, a = c.geo.area, out = [], aberta = null;
    lista.forEach(function (o2) {
      var fl = null, vs = null, L = null, i, j;
      for (i = 0; i < R.escalas.length && !fl; i++) for (j = 0; j < R.alcances.length && !fl; j++) {
        vs = vistasReservatorio(c, o2.q, R.escalas[i], R.alcances[j]); if (!vs) return;
        if (vs.some(function (v) { return v.w > a.w || v.h > a.h; })) continue;
        L = empacotar(vs, a); if (L.length === 1) { fl = L[0]; if (i) c.avisos.push("Reservatório " + o2.q.nome + ": a planta e os cortes saíram na 1:" + R.escalas[i] + " (não cabem na 1:" + R.escalas[0] + " neste formato de folha)."); }
      }
      if (!vs) return;
      if (!fl) { fl = empacotar(vs, a)[0]; c.avisos.push("Reservatório " + o2.q.nome + ": a planta e os cortes não cabem na 1:" + R.escalas[R.escalas.length - 1] + " desta folha - usar folha maior."); }
      vs[0].naoLiberado = avisosDoReservatorio(c, o2.q, vs);
      /* duas caixas na mesma folha: na 1ª escala, recortando a rede até o alcance menor (antes de abrir outra folha quase vazia) */
      if (juntar && o2.ligada && aberta) for (j = 0; j < R.alcances.length; j++) {
        var qs = aberta.qs.concat([o2.q]), todos = []; qs.forEach(function (q) { todos = todos.concat(vistasReservatorio(c, q, R.escalas[0], R.alcances[j])); });   // eslint-disable-line no-loop-func
        if (todos.some(function (v) { return v.w > a.w || v.h > a.h; })) continue; var J = empacotar(copiaItens(todos), a); if (J.length !== 1) continue;
        aberta.itens = J[0].itens; aberta.ocupacao = J[0].ocupacao; aberta.nomes.push(o2.q.nome); aberta.is.push(o2.i); aberta.qs = qs; return;
      }
      var nv = { itens: fl.itens, ocupacao: fl.ocupacao, nomes: [o2.q.nome], is: [o2.i], qs: [o2.q] }; out.push(nv); if (o2.ligada) aberta = nv;
    });
    return out;
  }
  /* ⚠ O RESERVATÓRIO NO VÃO DA FOLHA DAS PLANTAS (27/12/2026): na folha grande a planta e os dois cortes entram como vistas da folha do pavimento da caixa, SEM abrir folha, sem mexer na escala das plantas e
     nunca menores que 1:K2.reserv.escJunta (na 1:50 a caixa de 1 m saía com 2 cm: o Rogério marcou o desenho com X). Onde não cabe, a caixa tem a folha dela. */
  function reservatorioNaFolha(c, q, folha) {
    var R = K2.reserv, a = c.geo.area, i, j;
    for (i = 0; i < R.escalas.length; i++) for (j = 0; j < R.alcances.length; j++) {
      if (R.escalas[i] > R.escJunta) return null;
      var novos = vistasReservatorio(c, q, R.escalas[i], R.alcances[j]); if (!novos) return null;
      if (novos.some(function (it) { return it.w > a.w || it.h > a.h; })) continue;
      var arranjo = empacotar(copiaItens(folha.itens).concat(novos), a); if (arranjo.length !== 1) continue;
      novos[0].naoLiberado = avisosDoReservatorio(c, q, novos);
      return arranjo[0];
    }
    return null;
  }
  /* ⚠ O CORTE ESQUEMÁTICO DO SANITÁRIO (27/12/2026, o Rogério: "o corte esquemático tá feio demais, tem que melhorar muito"). O esquema vertical desenhava a caixa d'água como um retângulo e a rede
     como traços soltos, sem dizer onde o tubo passa. Para cada cômodo com bacia sai um corte na escala com as peças do modelo (js/hiddetreal.js, corteSanitario): parede hachurada, louças, registros,
     caixas, tubos com o DN, caimento, níveis e a ventilação até o terminal. O esquema vertical só fica quando sobra coluna, tubo de queda ou caixa d'água que nenhum corte mostra (prédio, coluna
     longe do banheiro). Sem peça real no modelo o corte não é inventado: volta null e o esquema sai como antes. → { folhas: [{ itens, nomes, ocupacao }], cobre } */
  /* um cômodo cortado na escala esc (null sem peça real); os avisos da tentativa vão para av */
  function itemCorteSan(c, am, esc, av, H) {
    var DR = DETREAL(), KC = K2.corteSan, i = Math.max(0, KC.escalas.indexOf(esc)), T0 = D0().E.T, F = K2.folgaVista, hT = altTituloVista(), ct = null;
    try { ct = DR.corteSanitario(c, am, H || ferrDetReal(c), { h: T0.cota, k: 1000 / esc, avisos: c.avisos, wDir: KC.wDir[i], hInf: KC.hInf[i] }); } catch (eC) { av.push("Corte esquemático, " + txt(am.nome) + ": " + (eC && eC.message || eC)); } if (!ct) return null;   // hid:ok mm de papel por metro
    var tit = "CORTE ESQUEMÁTICO - " + txt(am.nome).toUpperCase(), w = Math.max(ct.w, larguraNota(tit, K2.tituloVista.hNome * K2.reserv.fracTit) + 2 * K2.tituloVista.r + F), h = ct.h + F + hT;
    var monta = function (e) { var q = itemCorteSan(c, am, e, [], H); return q ? [q] : null; };
    return { tipo: "corte-sanitario", titulo: tit, escala: esc, ref: { g: "corte-san", e: esc, i: 0, monta: monta }, w: w, h: h, corte: ct, nome: txt(am.nome), desenhar: function (D, x, y) {
      D._cotaAttr = ' data-cota="corte-sanitario"'; ct.desenhar(D, x, y); D._cotaAttr = null; var k0 = D._tituloK, m0 = D._tituloMaxW; D._tituloK = K2.reserv.fracTit; D._tituloMaxW = w;
      tituloVistaRv(D, x, y + ct.h + F, tit, "ESC 1:" + esc + " - níveis em m a partir do piso acabado"); D._tituloK = k0; D._tituloMaxW = m0;
    } };
  }
  function cortesDoSanitario(c) {
    var DR = DETREAL(), KC = K2.corteSan, a = c.geo.area, H = ferrDetReal(c), out = null, i; if (!DR || !DR.corteSanitario) return null;
    for (i = 0; i < KC.escalas.length && !out; i++) {
      var esc = KC.escalas[i], itens = [], av = [], largo = false; arr(c.ambientes).forEach(function (am) {   // eslint-disable-line no-loop-func
        var it = itemCorteSan(c, am, esc, av, H); if (!it) return;
        if (it.w > a.w || it.h > a.h) { largo = true; av.push("Corte esquemático, " + txt(am.nome) + ": não cabe na 1:" + esc + " desta folha."); return; }
        if (it.corte.semLaje) av.push("Corte esquemático, " + txt(am.nome) + ": o modelo não tem laje nem telhado sobre o cômodo; o corte sai sem eles. Modelar a cobertura: ela entra sozinha.");
        itens.push(it);
      });
      var ultima = i === KC.escalas.length - 1, L = itens.length ? empacotar(itens, a) : []; if (!ultima && (largo || L.length > Math.max(1, Math.ceil(itens.length / KC.porFolha)))) continue;
      av.forEach(function (m) { c.avisos.push(m); }); out = L;
    }
    if (!out || !out.length) return null;
    var ids = {}, cxs = {}; out.forEach(function (fl) { fl.nomes = fl.itens.map(function (it) { Object.keys(it.corte.trechos).forEach(function (k) { ids[k] = 1; }); if (it.corte.reservatorio) cxs[it.corte.reservatorio] = 1; return it.nome; }); });
    var cobre = listaColunasEsquema(c.rede, c.ix, c.colunas).todas.every(function (cl) { return cl.trechos.some(function (t) { return ids[t.id]; }); }) && caixasReais(c.modelo).every(function (q) { return cxs[q.id]; });
    return { folhas: out, cobre: cobre };
  }
  function folhaEsquemaIso(c) {
    marcarVistos(c.D, c.persp && c.persp.trs);
    var D = c.D, a = c.areaPersp || c.geo.area, KI = HI().K, pz = c.persp, h = K2.hRotPlanta, P = pz.P, pv = pz.pv, b = pz.b, KE = K2.esquema, hT0 = c.semLegenda ? 0 : K2.titulo;   /* ETAPA 2: dentro de uma célula de mosaico (areaPersp) não leva título próprio */
    if (!c.semLegenda) tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, "SEM ESCALA - isométrico 30°, vista " + (pz.vistaNome || pz.vista) + "; alturas em m do piso acabado");
    var est = c.modelo.estado, chao = [], louca = [];
    paredesDoPav(est, pv).forEach(function (w) {
      var rr = recortaEixo(w, { x0: b.x0 - w.esp, x1: b.x1 + w.esp, z0: b.z0 - w.esp, z1: b.z1 + w.esp }); if (!rr) return;
      var he = w.esp / 2; chao.push([[rr.a[0] - w.n[0] * he, rr.a[1] - w.n[1] * he], [rr.b[0] - w.n[0] * he, rr.b[1] - w.n[1] * he], [rr.b[0] + w.n[0] * he, rr.b[1] + w.n[1] * he], [rr.a[0] + w.n[0] * he, rr.a[1] + w.n[1] * he]]);
    });
    var ctxP = null; try { ctxP = contextoPlanta(vistaCtx(c, pz.trs, pv, null), [b.x0, b.x1], [b.z0, b.z1]); } catch (e) { ctxP = null; }
    arr(ctxP && ctxP.loucas).forEach(function (sg) { var m = [(sg[0][0] + sg[1][0]) / 2, (sg[0][2] + sg[1][2]) / 2]; if (m[0] >= b.x0 - 0.05 && m[0] <= b.x1 + 0.05 && m[1] >= b.z0 - 0.05 && m[1] <= b.z1 + 0.05) louca.push(sg); });
    var yC = pv.cota;
    function Pm(x, y, z) { return P({ x: x, y: y, z: z }); }
    var us = [], vs = [];
    function jn(p) { us.push(p.u); vs.push(p.v); }
    chao.forEach(function (pl) { pl.forEach(function (qq) { jn(Pm(qq[0], yC, qq[1])); }); });
    [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]].forEach(function (qq) { jn(Pm(qq[0], yC, qq[1])); });
    pz.trs.forEach(function (t) { jn(P({ x: t.p1.x, y: Math.min(t.p1.y, pz.yT), z: t.p1.z })); jn(P({ x: t.p2.x, y: Math.min(t.p2.y, pz.yT), z: t.p2.z })); });
    /* 05/12/2026 (HID-05 do Rogério: a parede hachurada saía da vista, cruzava o título e a moldura): a caixa de recorte das paredes entra na escala e o desenho é recortado nela */
    var caixaR = { x0: b.x0 - 0.3, x1: b.x1 + 0.3, z0: b.z0 - 0.3, z1: b.z1 + 0.3 }, hNome = h * 3.5;
    [[caixaR.x0, caixaR.z0], [caixaR.x1, caixaR.z0], [caixaR.x1, caixaR.z1], [caixaR.x0, caixaR.z1]].forEach(function (qq) { jn(Pm(qq[0], yC, qq[1])); });
    var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs), mg = KE.margem;
    var k = Math.min((a.w - 2 * mg - KE.folgaChamada) / Math.max(u1 - u0, 1e-6), (a.h - hT0 - 2 * mg - hNome) / Math.max(v1 - v0, 1e-6), K2.perspKMax);
    var ox = a.x + mg + (a.w - 2 * mg - KE.folgaChamada - (u1 - u0) * k) / 2 - u0 * k, oy = a.y + hT0 + mg + (a.h - hT0 - 2 * mg - hNome - (v1 - v0) * k) / 2 - v0 * k;
    function X(p) { return [p.u * k + ox, p.v * k + oy]; }
    function pts(pl) { return pl.map(function (qq) { var p = X(Pm(qq[0], yC, qq[1])); return n(p[0]) + "," + n(p[1]); }).join(" "); }
    /* 1) piso e paredes chapados. 14/11/2026 — o Rogério (folhas 06/07): "tem que mostrar a PORTA, as paredes com uma hachura bacana,
       EMENDADAS uma na outra". A planta de arquitetura do pavimento (paredes emendadas, vãos com a folha e o arco) é desenhada pelo
       MESMO motor da planta (fundoArquitetura), com o mapa (x, z) → piso isométrico; a hachura a 45° vai por cima, parede a parede. */
    D.add('<polygon points="' + pts([[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]]) + '" fill="#ffffff" stroke="#9aa0a6" stroke-width="0.13" data-cam="HID-CONTEXTO"/>');
    var Lq = null; try { Lq = listasArq(c, pv); } catch (eL) { Lq = null; }
    function dentroR(q) { return q.x >= caixaR.x0 && q.x <= caixaR.x1 && q.z >= caixaR.z0 && q.z <= caixaR.z1; }
    if (Lq && Lq.paredes.length) {
      var Pm2 = function (x, z) { return X(Pm(x, yC, z)); };
      var Mi = { k: k * Math.sqrt(Math.abs((Pm(1, 0, 0).u - Pm(0, 0, 0).u) * (Pm(0, 0, 1).v - Pm(0, 0, 0).v) - (Pm(0, 0, 1).u - Pm(0, 0, 0).u) * (Pm(1, 0, 0).v - Pm(0, 0, 0).v))), ox: 0, oy: 0, caixa: [0, 0, 1, 1],
        P: Pm2, Pp: function (q) { return Pm2(q[0], q[1]); }, L: function (m) { return m * Mi.k; }, larg: 0, alt: 0 };
      var Lr = { paredes: [], pilares: [], vaos: [], moveis: [], ambientes: [] };
      Lq.paredes.forEach(function (w) { var q = clipPoly(w.pts, caixaR); if (q.length >= 3) { var o2 = {}; for (var kw in w) o2[kw] = w[kw]; o2.pts = q; Lr.paredes.push(o2); } });
      Lq.pilares.forEach(function (w) { var q = clipPoly(w.pts, caixaR); if (q.length >= 3) { var o2 = {}; for (var kw in w) o2[kw] = w[kw]; o2.pts = q; Lr.pilares.push(o2); } });
      Lq.vaos.forEach(function (v) { if (dentroR(v)) Lr.vaos.push(v); });
      clipAbre(D, [[caixaR.x0, caixaR.z0], [caixaR.x1, caixaR.z0], [caixaR.x1, caixaR.z1], [caixaR.x0, caixaR.z1]].map(function (qq) { return Pm2(qq[0], qq[1]); }));
      D.add('<g data-cam="HID-CONTEXTO">' + fundoArquitetura(c, Lr, 1, 0, 0, [], Mi).svg + "</g>");
      D.add("</g>");
      Lr.paredes.forEach(function (w) { hachura(D, w.pts.map(function (q) { return Pm2(q[0], q[1]); }), KE.hachPasso); });
    } else chao.forEach(function (pl) { D.add('<polygon points="' + pts(pl) + '" fill="#e6e6e6" stroke="#7f7f7f" stroke-width="0.18" data-cam="HID-CONTEXTO"/>'); });
    louca.forEach(function (sg) { var A0 = X(Pm(sg[0][0], yC, sg[0][2])), B0 = X(Pm(sg[1][0], yC, sg[1][2])); D.linha(A0[0], A0[1], B0[0], B0[1], "HID-LOUCA"); });
    var cA = X(Pm((b.x0 + b.x1) / 2, yC, (b.z0 + b.z1) / 2)), e1 = X(Pm(b.x0 + 1, yC, b.z0)), e0 = X(Pm(b.x0, yC, b.z0));
    var angA = Math.atan2(e1[1] - e0[1], e1[0] - e0[0]) * 180 / Math.PI; if (angA > 90) angA -= 180; if (angA < -90) angA += 180;
    void angA; var cantoB = [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]].map(function (qq) { return X(Pm(qq[0], yC, qq[1])); }).reduce(function (m0, q) { return q[1] > m0[1] ? q : m0; }), vBaixo = (v1 - v0) * k + (v0 * k + oy);
    D.texto(Math.min(Math.max(cA[0], a.x + mg + 20), a.x + a.w - mg - 20), Math.max(cantoB[1], vBaixo) + hNome * 0.75, txt(pz.amb && pz.amb.nome).toUpperCase(), h * 1.4, { al: "C", cor: "#6e6e6e" });   /* 05/12/2026: embaixo do desenho (era 5 mm cinza por cima da louça e do tubo) */
    var pend = [], Sx = [], Lx = [], Tx = [], segP = [];
    /* 2) tubulação em linha única + DN ao longo */
    function corDe(sis) { var cam = D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"]; return cam ? cam.cor : "#000"; }
    pz.trs.forEach(function (t) {
      var q1 = { x: t.p1.x, y: Math.min(t.p1.y, pz.yT), z: t.p1.z }, q2 = { x: t.p2.x, y: Math.min(t.p2.y, pz.yT), z: t.p2.z };
      var A = X(P(q1)), B = X(P(q2)), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.2) return;
      var cor = corDe(t.sistema), ve = t.sistema === "ventilacao";
      D.add('<line x1="' + n(A[0]) + '" y1="' + n(A[1]) + '" x2="' + n(B[0]) + '" y2="' + n(B[1]) + '" stroke="' + cor + '" stroke-width="' + n(KE.pena) + '"' + (ve ? ' stroke-dasharray="2 1"' : "") + ' stroke-linecap="round" data-cam="HID-' + (CAMADA_SIS[t.sistema] || "AF") + '-TUBO"/>');
      if (c.chk) c.chk.tubos.push([A[0], A[1], B[0], B[1]]);
      segP.push([A[0], A[1], B[0], B[1]]);
      if (L >= KE.minRotulo) pend.push({ s: "ø" + t.dn, h: h, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: [[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]], prio: 2, d0: KE.d0 });
      if (q1.y < t.p1.y - 1e-6 || q2.y < t.p2.y - 1e-6) { var top = A[1] < B[1] ? A : B, qb = HI().K.quebraTam; D.linha(top[0] - qb, top[1] + qb * 0.4, top[0] + qb, top[1] - qb * 0.4, "HID-SIMBOLO"); }
    });
    var segE = []; pz.trs.forEach(function (t) { var A = X(P({ x: t.p1.x, y: Math.min(t.p1.y, pz.yT), z: t.p1.z })), B = X(P({ x: t.p2.x, y: Math.min(t.p2.y, pz.yT), z: t.p2.z })); segE.push([A[0], A[1], B[0], B[1]]); });
    pz.itens.forEach(function (it) { if (it.tipo !== "conexao") return; var pc = X(it.p), pn = pernasNo(segE, pc[0], pc[1], K2.simbCx.tolNo); simbCx(D, it.cx.tipo, pc[0], pc[1], pn, corDe(it.cx.sistema)); });
    /* 3) CHAMADA DE ALTURA: traço tracejado na direção do eixo x da projeção, "+0,60" sobre o traço e o tique na ponta */
    var p00 = X(Pm(0, 0, 0)), p10 = X(Pm(1, 0, 0)), Lu = Math.hypot(p10[0] - p00[0], p10[1] - p00[1]), dU = [(p10[0] - p00[0]) / Lu, (p10[1] - p00[1]) / Lu];
    if (dU[0] < 0) dU = [-dU[0], -dU[1]];
    var angU = Math.atan2(dU[1], dU[0]) * 180 / Math.PI;
    function chamada(p, sigla, alt, cor) {
      var Lc = KE.chamada, E = [p[0] + dU[0] * Lc, p[1] + dU[1] * Lc];
      D.add('<line x1="' + n(p[0]) + '" y1="' + n(p[1]) + '" x2="' + n(E[0]) + '" y2="' + n(E[1]) + '" stroke="' + cor + '" stroke-width="' + n(KE.penaChamada) + '" stroke-dasharray="1.8 0.7" data-cam="HID-CHAMADA"/>');   /* 14/11/2026: "ficou um pouquinho apagado, deixa mais forte" */
      D.linha(E[0] - 1.2, E[1] + 1.2, E[0] + 1.2, E[1] - 1.2, "HID-SIMBOLO");
      var tA = (alt >= 0 ? "+" : "") + br(alt, 2), xT = E[0] - dU[0] * 1.5 + dU[1] * h * 0.7, yT = E[1] - dU[1] * 1.5 - dU[0] * h * 0.7;
      D.texto(xT, yT, tA, h * 1.05, { al: "D", rot: angU, cor: cor, semCaixa: true });
      var wA = larg(tA, h * 1.05); Sx.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min(p[0], xT - wA) - 0.5, Math.min(p[1], E[1]) - h * 1.6, Math.max(E[0], xT) + 0.5, Math.max(p[1], E[1]) + 0.5] });
      if (sigla) pend.push({ s: sigla, h: h, tipo: "aparelho", camada: "HID-TEXTO", trecho: "pt-" + sigla, anchors: [p], prio: 0, d0: KE.d0 });
      D.ponto(p[0], p[1], KE.no * 0.9, cor);
    }
    var visto = {};
    pz.pontos.forEach(function (l) {
      if (visto[l.alvo]) return; visto[l.alvo] = 1;
      var tt = null; pz.trs.forEach(function (t) { if (t.id === l.trecho) tt = t; });
      chamada(X(P(l)), c.nomeAp(l.famInst), l.y - pv.cota, corDe(tt ? tt.sistema : pz.sisL[0]));
    });
    pz.acess.forEach(function (ac) {
      var p = X(P(ac.centro)), sg = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[ac.acessorio] || "RG", r0 = KI.regC / 2;
      var prE = pernasNo(segP, p[0], p[1], r0 * 1.5); simbReg(D, ac.acessorio, p[0], p[1], r0, prE[0] || [1, 0]);
      Sx.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [p[0] - r0, p[1] - r0, p[0] + r0, p[1] + r0] });
      pend.push({ s: sg + " " + (ac.centro.y - pv.cota >= 0 ? "+" : "") + br(ac.centro.y - pv.cota, 2), h: h, tipo: "registro", camada: "HID-TEXTO", trecho: ac.id, anchors: [p], prio: 0, d0: KE.d0 });
    });
    pz.itens.forEach(function (it) {
      if (it.tipo !== "peca") return; var pp = it.pts.map(X); D.poli(pp, "HID-SIMBOLO", true);
      var xs1 = pp.map(function (q) { return q[0]; }), ys1 = pp.map(function (q) { return q[1]; });
      Sx.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min.apply(null, xs1), Math.min.apply(null, ys1), Math.max.apply(null, xs1), Math.max.apply(null, ys1)] });
      var cx0 = pp.reduce(function (s0, qq) { return [s0[0] + qq[0] / pp.length, s0[1] + qq[1] / pp.length]; }, [0, 0]), rt = rotuloPecaPlanta(c.rede, it.k.id);
      if (rt) pend.push({ s: rt, h: h, tipo: "peca", camada: "HID-TEXTO", trecho: it.k.id, anchors: [cx0], prio: 1, d0: KE.d0 * 1.5 });
    });
    HI().afastar(pend, Sx, Lx, Tx, segP, c.avisos);
    desenhar(D, { linhas: Lx, simbolos: Sx, textos: Tx }, 0, 0, c.chk);
    c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
    return { escala: "SEM ESCALA" };
  }
  /* ⚠ O ISOMÉTRICO NA LINHA DA REFERÊNCIA DO ROGÉRIO (14/11/2026): sobre a foto do modelo (tubos e conexões reais, sem as paredes 3D), as PAREDES
     do pavimento como CONTORNO cinza chapado no piso (sem hachura) e, ao lado de cada tubo vertical, a CADEIA DE COTAS das alturas (cm, do piso
     acabado a cada mudança: derivação, registro, ponto). Só com a foto (o desenho vetorial antigo segue como era). */
  function isoReferencia(c, D, pz, X) {
    var KR = K2.isoRef, P = pz.P, pv = pz.pv, b = pz.b, yC = pv.cota;
    /* 1) as paredes chapadas no piso (contorno, recortadas um pouco além do ambiente) */
    var La = null; if (!arr(pz.faces).length) { try { La = listasArq(c, pv); } catch (e) { La = null; } }   /* 22/12/2026: com o "L" desenhado, o contorno das demais paredes no piso (vizinhas) fica oculto */
    if (La) {
      var cx = { x0: b.x0 - KR.alemAmb, x1: b.x1 + KR.alemAmb, z0: b.z0 - KR.alemAmb, z1: b.z1 + KR.alemAmb };
      La.paredes.concat(La.pilares).forEach(function (w) {
        var q = clipPoly(w.pts, cx); if (q.length < 3) return;
        if (pz.dCentro != null) { var mx0 = 0, mz0 = 0; q.forEach(function (pt) { mx0 += pt[0]; mz0 += pt[1]; }); if (P({ x: mx0 / q.length, y: 0, z: mz0 / q.length }).d > pz.dCentro + K2.perspFrente) return; }   /* 15/11/2026: o contorno das paredes da FRENTE também fica oculto */
        D.add('<polygon points="' + q.map(function (pt) { var s0 = X(P({ x: pt[0], y: yC, z: pt[1] })); return n(s0[0]) + "," + n(s0[1]); }).join(" ") + '" fill="none" stroke="' + KR.corParede + '" stroke-width="' + n(KR.penaParede) + '" stroke-linejoin="round" data-cam="HID-CONTEXTO"/>');
      });
    }
    /* 1a) o "L" das paredes do FUNDO e o piso (3ª referência do Rogério: "não preciso mostrar três faces de parede; as outras ficam ocultas;
       mostra o piso") — as faces de trás do cômodo e o piso em contorno cinza fino, sem preenchimento (a foto já não tem a arquitetura) */
    var comVol = !!(c.raster && c.raster.volumes);   /* a foto já traz parede, piso e louça em volume, com a profundidade certa: o contorno por cima riscaria o tubo */
    if (!comVol) arr(pz.faces).forEach(function (f) { if (f.topo) return; D.add('<polygon points="' + f.pts.map(function (q) { var s0 = X(q); return n(s0[0]) + "," + n(s0[1]); }).join(" ") + '" fill="none" stroke="' + KR.corL + '" stroke-width="' + n(KR.penaL) + '" stroke-linejoin="round" data-cam="HID-CONTEXTO"/>'); });
    /* a louça em contorno: na foto só entra a instalação (22/12/2026) */
    if (!comVol) arr(pz.loucas).forEach(function (sg) { var A0 = X(P({ x: sg[0][0], y: sg[0][1], z: sg[0][2] })), B0 = X(P({ x: sg[1][0], y: sg[1][1], z: sg[1][2] })); D.linha(A0[0], A0[1], B0[0], B0[1], "HID-LOUCA"); });
    if (!comVol && arr(pz.piso).length) D.add('<polygon points="' + pz.piso.map(function (q) { var s0 = X(q); return n(s0[0]) + "," + n(s0[1]); }).join(" ") + '" fill="none" stroke="' + KR.corParede + '" stroke-width="' + n(KR.penaParede) + '" data-cam="HID-CONTEXTO"/>');
    /* 1b) o SENTIDO DA ÁGUA (2ª referência do Rogério: "o fluxo está aí na água, certinho — bom pro encanador entender"): a rede do ambiente é
       uma árvore; as pontas que são PONTOS DE UTILIZAÇÃO são as saídas, as outras pontas (a coluna, o corte do recorte) são a entrada. Uma busca
       a partir das entradas dá, em cada trecho, o sentido de montante para jusante; a seta cheia vai no meio do trecho, na cor do sistema. */
    var setasIso = [];
    (function () {
      var ag = arr(pz.trs).filter(function (t) { return /^agua/.test(t.sistema); }); if (!ag.length) return;
      function ch(q) { return Math.round(q.x * 200) + "|" + Math.round(q.y * 200) + "|" + Math.round(q.z * 200); }   // hid:ok nó a 5 mm
      var viz = {}; ag.forEach(function (t) { [[t.p1, t.p2], [t.p2, t.p1]].forEach(function (e) { var k1 = ch(e[0]); (viz[k1] = viz[k1] || []).push({ t: t, de: e[0], para: e[1] }); }); });
      var ehPonto = {}; arr(pz.pontos).forEach(function (l) { ehPonto[ch(l)] = 1; });
      var fila = Object.keys(viz).filter(function (k1) { return viz[k1].length === 1 && !ehPonto[k1]; }), visto = {}, sentido = {};
      fila.forEach(function (k1) { visto[k1] = 1; });
      while (fila.length) { var k0 = fila.shift(); viz[k0].forEach(function (e) { var k2 = ch(e.para); if (sentido[e.t.id]) return; sentido[e.t.id] = e; if (!visto[k2]) { visto[k2] = 1; fila.push(k2); } }); }
      function cmp3(t) { return Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.y - t.p1.y, 2) + Math.pow(t.p2.z - t.p1.z, 2)); }
      ag.slice().sort(function (p0, q0) { return cmp3(q0) - cmp3(p0); }).forEach(function (t) {   /* os trechos mais longos levam a seta primeiro */
        var e = sentido[t.id]; if (!e) return;
        var A = X(P(e.de)), B = X(P(e.para)), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < KR.minSeta) return;
        var ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
        if (!HI().setaPermitida(t, setasIso, mx, my)) return; setasIso.push({ tipo: "seta", x: mx, y: my });   /* 15/11/2026: no máximo uma por trecho, trecho >= 0,5 m, 25 mm entre setas */
        var cor = /quente/.test(t.sistema) ? KR.corAQ : KR.corAF, a0 = KR.seta;
        D.cheio([[mx + ux * a0, my + uy * a0], [mx - ux * a0 * 0.6 - uy * a0 * 0.55, my - uy * a0 * 0.6 + ux * a0 * 0.55], [mx - ux * a0 * 0.6 + uy * a0 * 0.55, my - uy * a0 * 0.6 - ux * a0 * 0.55]], cor);
      });
    })();
    /* 2) as cadeias de cotas verticais: um tubo vertical (ou uma coluna de verticais no mesmo prumo) = uma cadeia */
    var grupos = {};
    arr(pz.trs).forEach(function (t) {
      var dh = Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z), dy = Math.abs(t.p2.y - t.p1.y); if (dh > KR.tolPrumo || dy < KR.minVert) return;
      var kx = Math.round(t.p1.x / KR.tolPrumo) + "|" + Math.round(t.p1.z / KR.tolPrumo), g = grupos[kx] = grupos[kx] || { x: t.p1.x, z: t.p1.z, ys: [yC] };
      [t.p1.y, t.p2.y].forEach(function (y) { if (y > yC - KR.abaixoPiso) g.ys.push(Math.min(y, pz.yT)); });
    });
    /* ⚠ AS CADEIAS DE ALTURA ENTRAM NO ANTICOLISÃO (22/12/2026, pedido do Rogério: "corrija os textos amontoados nos isométricos"). Roteiro do defeito:
       cada cadeia ia sempre 4,5 mm à direita do seu tubo, sem olhar nada, e fora da lista de textos da folha. No chuveiro, com quatro tubos verticais
       juntos, saíam quatro cadeias uma em cima da outra ("1,34" sobre "1,20", "0,16" sobre "F1 x4"), os balões e rótulos pousavam em cima delas e a
       conferência da folha dizia "0 sobreposições". Agora: (1) a cadeia que só repete as alturas de outra vizinha não sai; (2) o intervalo em que o
       número não cabe fica fora da cadeia (a altura está no rótulo do ponto); (3) a cadeia escolhe o lugar livre em volta do tubo; (4) a caixa dela
       vira obstáculo dos rótulos e entra na conferência. */
    var segT = arr(pz.trs).map(function (t) { var A1 = X(P(t.p1)), B1 = X(P(t.p2)); return [A1[0], A1[1], B1[0], B1[1]]; }), pcs = [], postas = [], caixas = [];
    arr(pz.itens).forEach(function (it) { if (it.tipo === "conexao" && it.p) pcs.push(X(it.p)); }); arr(pz.pontos).forEach(function (l) { pcs.push(X(P(l))); });
    function bate(a0, b0) { return a0[0] < b0[2] && b0[0] < a0[2] && a0[1] < b0[3] && b0[1] < a0[3]; }
    var cads = Object.keys(grupos).map(function (kx) {
      var g = grupos[kx], ys = g.ys.sort(function (p0, q0) { return p0 - q0; }).filter(function (y, i, A) { return i === 0 || y - A[i - 1] > KR.minIntervalo; });
      function papel(y) { return X(P({ x: g.x, y: y, z: g.z }))[1]; }
      var cabe = larg("0,00", KR.texto) + KR.folgaNumero, fica = [];
      ys.forEach(function (y) { if (!fica.length || Math.abs(papel(y) - papel(fica[fica.length - 1])) >= cabe) fica.push(y); });
      /* a altura do TOPO não se perde: se ela não coube, sai a penúltima */
      var topo = ys[ys.length - 1]; if (fica.length > 1 && fica[fica.length - 1] !== topo) fica[fica.length - 1] = topo;
      return { g: g, ys: fica, alt: fica[fica.length - 1] - fica[0] };
    }).filter(function (q) { return q.ys.length > 1; }).sort(function (p0, q0) { return q0.ys.length - p0.ys.length || q0.alt - p0.alt; });
    cads.forEach(function (q) {
      var g = q.g;
      if (postas.some(function (o) { return Math.hypot(o.g.x - g.x, o.g.z - g.z) <= KR.vizinhaM && q.ys.every(function (y) { return o.ys.some(function (y1) { return Math.abs(y1 - y) <= KR.mesmaAltura; }); }); })) return;
      var pts = q.ys.map(function (y) { return X(P({ x: g.x, y: y, z: g.z })); }), melhor = null, lt = KR.texto * 1.4;
      KR.lados.forEach(function (m, im) {
        var dx = KR.afasta * m, x0 = pts[0][0] + dx, eE = dx >= 0 ? K2.delimCota.dentro : K2.delimCota.fora, eD = dx >= 0 ? K2.delimCota.fora : K2.delimCota.dentro, bx = [x0 - eE - 0.4, pts[pts.length - 1][1] - KR.tique, x0 + Math.max(eD, lt) + 0.4, pts[0][1] + KR.tique], custo = im * 0.5;
        if (X.lim && (bx[0] < X.lim.x0 || bx[2] > X.lim.x1)) custo += 40;
        caixas.forEach(function (o) { if (bate(o, bx)) custo += 20; });
        segT.forEach(function (sg) { if (segQuad(sg, [[bx[0], bx[1]], [bx[2], bx[1]], [bx[2], bx[3]], [bx[0], bx[3]]], 0)) custo += 3;
          /* ⚠ tubo de pé CORRENDO sob a linha de cota (o banho com dois misturadores: a cota "0,86" saía em cima da subida vermelha, ilegível) pesa bem mais que um tubo que só a cruza */
          if (Math.abs(sg[0] - sg[2]) < KR.tique && sg[0] > bx[0] - KR.tique && sg[0] < bx[2] + KR.tique && Math.min(sg[1], sg[3]) < bx[3] && Math.max(sg[1], sg[3]) > bx[1]) custo += KR.sobreTubo; });
        pcs.forEach(function (p0) { if (p0[0] > bx[0] - 1 && p0[0] < bx[2] + 1 && p0[1] > bx[1] && p0[1] < bx[3]) custo += 2; });
        if (!melhor || custo < melhor.custo) melhor = { custo: custo, dx: dx, bx: bx };
      });
      postas.push(q); caixas.push(melhor.bx);
      var dx = melhor.dx, A0 = [pts[0][0] + dx, pts[0][1]], A1 = [pts[pts.length - 1][0] + dx, pts[pts.length - 1][1]];
      D.add('<line x1="' + n(A0[0]) + '" y1="' + n(A0[1]) + '" x2="' + n(A1[0]) + '" y2="' + n(A1[1]) + '" stroke="' + KR.corCota + '" stroke-width="' + n(KR.penaCota) + '" data-cam="HID-COTA"/>');
      if (c.chk) c.chk.cotas.push([A0[0], A0[1], A1[0], A1[1]]);
      pts.forEach(function (p0, i) {
        var tx = p0[0] + dx, ty = p0[1];
        D.add('<line x1="' + n(tx - KR.tique) + '" y1="' + n(ty + KR.tique) + '" x2="' + n(tx + KR.tique) + '" y2="' + n(ty - KR.tique) + '" stroke="' + KR.corCota + '" stroke-width="' + n(K2.tiqueCota.mm) + '" data-cam="HID-COTA"/>');   /* o mesmo traço das outras cotas (K2.tiqueCota) */
        var ld = dx >= 0 ? 1 : -1; D.add('<line x1="' + n(tx - ld * K2.delimCota.dentro) + '" y1="' + n(ty) + '" x2="' + n(tx + ld * K2.delimCota.fora) + '" y2="' + n(ty) + '" stroke="' + KR.corCota + '" stroke-width="' + n(KR.penaCota) + '" data-cam="HID-COTA"/>');
        if (i === 0) return;
        var cm = br(q.ys[i] - q.ys[i - 1], 2), my = (ty + pts[i - 1][1]) / 2;
        D.texto(tx + KR.texto * 1.2, my, String(cm), KR.texto, { al: "C", rot: -90, cor: KR.corCota, attr: ' data-cota-iso="1"' });
      });
    });
    return caixas;
  }
  /* ⚠ O NOME DO PRODUTO do acessório (registro) vem da FICHA da peça (comercial.fabricante[0]: descrição do catálogo do fabricante + o fabricante,
     "Registro Esfera VS Soldável 25 mm - TIGRE"). Sem a ficha ou sem fabricante a chamada NÃO sai: nome de produto nunca é inventado. O "mm" só
     entra quando a descrição do catálogo termina no número do DN (a unidade do DN do catálogo é o milímetro). */
  function produtoDoAcessorio(ac) {
    var PC = PEC(), fc = null, f0 = null;
    try { fc = PC && PC.acessorio ? PC.acessorio(txt(ac.acessorio), ac.variante || null, ac.dn) : null; } catch (e) { fc = null; }
    f0 = fc && fc.comercial && arr(fc.comercial.fabricante)[0];
    if (!f0 || !txt(f0.descricao).trim() || !txt(f0.fabricante).trim()) return "";
    var d = txt(f0.descricao).trim(); if (/\d$/.test(d)) d += " mm";
    return d + " - " + txt(f0.fabricante).trim().toUpperCase();
  }
  /* DE ONDE VEM E PARA ONDE VAI o tubo que sai do recorte (folha-modelo de 23/12/2026: "Vai para a caixa de inspeção", "Vem da cozinha"). Segue a rede do modelo a partir da
     ponta cortada, só pelo mesmo sistema e só para fora do recorte, até a primeira peça ou aparelho. Nada achado = nada escrito (o destino nunca é inventado). */
  var DESTINOS = [[/caixa[-_]?inspecao/, "a", "caixa de inspeção"], [/caixa[-_]?gordura/, "a", "caixa de gordura"], [/caixa[-_]?sifonada/, "a", "caixa sifonada"], [/caixa[-_]?(de[-_]?)?areia/, "a", "caixa de areia"], [/caixa-?d-?agua|reserv|cisterna/, "a", "caixa d'água"],
    [/fossa|tanque-septico/, "a", "fossa séptica"], [/hidrometro/, "o", "hidrômetro"], [/aquecedor|boiler/, "o", "aquecedor"], [/pia-cozinha/, "a", "pia da cozinha"], [/m[aá]quina|lavar-roupa/, "a", "máquina de lavar"], [/tanque-lavar/, "o", "tanque"], [/ralo/, "o", "ralo"],
    [/bacia/, "a", "bacia sanitária"], [/lavatorio|cuba/, "o", "lavatório"], [/misturador-embutir/, "o", "misturador do chuveiro"], [/chuveiro/, "o", "chuveiro"], [/torneira/, "a", "torneira"]];
  function destinosIso(c, pz) {
    var R = c.redeTotal || c.rede, dentro = {}, viz = {}, lig = {}, fam = {}, pec = {}, out = [], ja = {}, tol = 200;   // hid:ok nó a 5 mm (1/200 m)
    function ch(q) { return Math.round(q.x * tol) + "|" + Math.round(q.y * tol) + "|" + Math.round(q.z * tol); }
    arr(pz.trs).forEach(function (t) { dentro[t.id] = 1; });
    arr(R.trechos).forEach(function (t) { [t.p1, t.p2].forEach(function (q, i) { var k = ch(q); (viz[k] = viz[k] || []).push({ t: t, ate: i ? t.p1 : t.p2 }); }); });
    arr(R.ligacoes).forEach(function (l) { if (l && l.trecho != null) (lig[l.trecho] = lig[l.trecho] || []).push(l); });
    arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).forEach(function (f) { fam[f.id] = f; });
    arr(R.pecas).forEach(function (k) { pec[k.id] = k; });
    function nomeDe(t, q) {
      var r = null; arr(lig[t.id]).forEach(function (l) {
        if (r || Math.hypot(l.x - q.x, l.y - q.y, l.z - q.z) > 0.12) return;   // hid:ok a ligação está na ponta do trecho (bolsa da peça, geometria)
        var id = l.tipo === "peca" ? txt(pec[l.alvo] && pec[l.alvo].peca) : txt(fam[l.famInst] && fam[l.famInst].famId); if (!id) return;
        for (var i = 0; i < DESTINOS.length && !r; i++) if (DESTINOS[i][0].test(id)) r = DESTINOS[i];
      });
      return r;
    }
    /* ⚠ O ESGOTO SÓ É SEGUIDO NO SENTIDO DO ESCOAMENTO (26/12/2026): na junção, a busca subia pelo ramal da pia e a bacia "ia para a caixa de gordura" */
    function corre(de, ate, rumo) { return !rumo || (ate.y - de.y) * rumo <= 1e-4; }   // hid:ok 0,1 mm: em nível conta nos dois sentidos
    function segue(t0, q0, sis, rumo) {   /* busca em largura a partir da ponta de fora; rumo: 1 desce, -1 sobe, 0 tanto faz (água) */
      var fila = [{ t: t0, q: q0 }], vis = {}; vis[t0.id] = 1;
      while (fila.length) {
        var e = fila.shift(), d = nomeDe(e.t, e.q); if (d) return d;
        arr(viz[ch(e.q)]).forEach(function (v) { if (vis[v.t.id] || dentro[v.t.id] || v.t.sistema !== sis || !corre(e.q, v.ate, rumo)) return; vis[v.t.id] = 1; fila.push({ t: v.t, q: v.ate }); });
      }
      return null;
    }
    arr(pz.itens).forEach(function (it) {
      if (it.tipo !== "tubo" || !it.q1 || it.t.sistema === "ventilacao") return;
      var t = it.t.inteiro || it.t, agua = /^agua/.test(t.sistema);   /* o tubo em pé cortado no piso ou no teto do pavimento: a busca parte da ponta DELE, não do corte */
      function saiDaVista(p, q, cortou) { return cortou || Math.abs(p.y - q.y) > 0.01; }   // hid:ok 1 cm: a ponta do trecho está fora do desenho
      [[saiDaVista(t.p1, it.q1, it.ta > 1e-6), it.q1, t.p1, t.p2], [saiDaVista(t.p2, it.q2, it.tb < 1 - 1e-6), it.q2, t.p2, t.p1]].forEach(function (e) {
        var fora = e[0], d = null, rumo = agua ? 0 : (e[2].y <= e[3].y + 1e-6 ? 1 : -1);
        if (fora) d = segue(t, e[2], t.sistema, rumo);
        else { var vz = arr(viz[ch(e[2])]).filter(function (v) { return v.t.id !== t.id && v.t.sistema === t.sistema; }), ext = vz.filter(function (v) { return !dentro[v.t.id] && corre(e[2], v.ate, rumo); }); if (ext.length) d = segue(ext[0].t, ext[0].ate, t.sistema, rumo); }
        if (!d) return;
        var vai = agua ? !/d'água|hidrômetro|aquecedor/.test(d[2]) : e[2].y <= e[3].y + 1e-6;   /* esgoto corre para a ponta mais baixa; a água vem do reservatório, do hidrômetro ou do aquecedor */
        var s = vai ? "Vai para " + d[1] + " " + d[2] : "Vem d" + d[1] + " " + d[2]; if (ja[s]) return; ja[s] = 1;
        out.push({ s: s, p: e[1], de: e[1] === it.q1 ? it.q2 : it.q1, vai: vai, id: t.id });
      });
    });
    return out;
  }
  /* o raio do balão do item: justo no texto (na folha de referência o balão é pequeno, não disputa com o tubo) */
  function raioCodigo(s0, h) { return Math.max(h * K2.balaoItem.min, larg(s0, h) / 2 + K2.balaoItem.folga); }
  /* A TAG DA COLUNA NO ISOMÉTRICO (referência de 23/12/2026): círculo com nome e DN na ponta de cima do prumo, o MESMO nome da planta (js/hidprumadas.js).
     O sub-ramal (SR-n) só leva a tag quando sobe para fora da vista. → [{ s, sub, id, p (papel) }] */
  function tagsColunaIso(c, pz, X) {
    var por = {}, ix = c.ix || {}, cols = c.colunas || {}, tq = ix.tq || {}, prum = ix.prum || {};
    arr(pz.itens).forEach(function (it) {
      if (it.tipo !== "tubo" || !it.A || !it.t.vertical) return;
      var t = it.t, nome = prum[t.id] || tq[t.id] || (cols[t.id] ? cols[t.id].nome : ""); if (!nome || (/^SR-/.test(nome) && !it.cortado)) return;
      var inf = (ix[t.sistema] || {})[t.id], dn = inf && inf.dn != null ? inf.dn : t.dn, top = it.A[1] < it.Bp[1] ? it.A : it.Bp, q = por[nome];
      /* na foto do modelo o tubo interrompido segue até o topo do recorte dela (rasterDe), acima do símbolo de quebra: a ponta é essa */
      if (it.cortado && c.raster && isFinite(pz.yT)) { var hi = t.p1.y > t.p2.y ? t.p1 : t.p2; top = X(pz.P({ x: hi.x, y: Math.min(hi.y, pz.yT + K2.perspTopo), z: hi.z })); }
      if (!q) q = por[nome] = { s: nome, dn: dn, id: t.id, p: top };
      else { if (num(dn, 0) > num(q.dn, 0)) q.dn = dn; if (top[1] < q.p[1]) { q.p = top; q.id = t.id; } }
    });
    /* ⚠ o DN do balão é o da COLUNA, o mesmo da planta (25/12/2026): o pedaço DN 50 que acaba logo acima do corte não está desenhado, e a planta dizia "AF-4 ø50" enquanto o isométrico da mesma folha dizia ø20 */
    arr(pz.trs).forEach(function (t) {
      var nome = t.vertical ? prum[t.id] || tq[t.id] || (cols[t.id] ? cols[t.id].nome : "") : "", q = nome ? por[nome] : null, inf = (ix[t.sistema] || {})[t.id], dn = inf && inf.dn != null ? inf.dn : t.dn;
      if (q && num(dn, 0) > num(q.dn, 0)) q.dn = dn;
    });
    return Object.keys(por).map(function (k) { var q = por[k], fx = dnsColuna(ix, q.id); q.sub = fx ? "ø" + fx : q.dn == null ? "" : "ø" + q.dn; return q; });
  }
  /* a caixa do isométrico na projeção (metros): o enquadramento de folhaPerspectiva e a altura que o cômodo pede (js/hidcaderno.js alturaIso) leem a MESMA */
  function limitesIso(pz) {
    var us = [], vs = [];
    function junta(p) { us.push(p.u); vs.push(p.v); }
    pz.faces.forEach(function (f) { f.pts.forEach(junta); }); pz.piso.forEach(junta);
    pz.itens.forEach(function (it) { if (it.pts) it.pts.forEach(junta); if (it.a) { junta(it.a); junta(it.b); } if (it.p) junta(it.p); });
    pz.loucas.forEach(function (sg) { junta(pz.P({ x: sg[0][0], y: sg[0][1], z: sg[0][2] })); });
    return { u0: Math.min.apply(null, us), u1: Math.max.apply(null, us), v0: Math.min.apply(null, vs), v1: Math.max.apply(null, vs) };
  }
  function folhaPerspectiva(c) {
    marcarVistos(c.D, c.persp && c.persp.trs);
    var D = c.D, a = c.areaPersp || c.geo.area, T = D.E.T, KI = HI().K, pz = c.persp, h = KI.hPeq;
    /* V10 (P13): o balão da conexão leva o número do ITEM do quadro de materiais (a mesma linha do quantitativo e do orçamento). O isométrico por ambiente do caderno
       (hidcaderno.js) tem a tabela própria S-n/F-n e já traz o codigoConexao: não muda. cfg.baloesQuadro = false desliga. */
    if (!c.codigoConexao && !c.semLegenda && c.numeracaoQuadro && !(c.cfg && c.cfg.baloesQuadro === false)) { c.codigoConexao = c.numeracaoQuadro; c.agruparBaloes = true; c.balaoDoQuadro = true; }
    /* R01: o isométrico por ambiente (hidcaderno.js) usa esta mesma perspectiva dentro de um RETÂNGULO da folha (c.areaPersp), sem título nem legenda própria (c.semLegenda) */
    if (!c.semLegenda) tituloVistaRv(D, a.x + 4, a.y + a.h - K2.perspLegenda - K2.titulo + 2, c.titulo, "SEM ESCALA - isométrico 30°, vista " + (pz.vistaNome || pz.vista) + "; alturas em m do piso acabado");
    /* enquadramento: tudo projetado a k = 1, depois a escala que cabe acima da faixa da legenda */
    var li = limitesIso(pz), u0 = li.u0, u1 = li.u1, v0 = li.v0, v1 = li.v1;
    var RA = c.raster || null;   /* HIDRO-3D: o isométrico é o RENDER do modelo 3D (js/hidrender3d.js): o raster cobre exatamente [u0,u1]x[v0,v1] */
    if (RA) { u0 = RA.u0; u1 = RA.u1; v0 = RA.v0; v1 = RA.v1; }
    /* HIDRO-3D: com a VISTA SALVA (c.vistaIso, js/hidvistaiso.js) as marcações são ANOTAÇÃO da vista: o desenho ocupa o miolo e as colunas dos balões ficam nas laterais */
    var HVm = c.vistaIso && RA ? (global.HidVistaIso || (typeof require === "function" ? require("./hidvistaiso.js") : null)) : null, aMarcacao = a;
    if (HVm) a = { x: a.x + HVm.K.colW, y: a.y, w: a.w - 2 * HVm.K.colW, h: a.h };
    var hLeg = c.semLegenda ? 0 : K2.perspLegenda, hTit = c.semLegenda ? 0 : K2.titulo, kMax = c.perspKMax || K2.perspKMax, mg = c.semLegenda ? (c.perspMargem != null ? c.perspMargem : K2.perspMargem) : K2.perspMargem;
    var k = Math.min((a.w - 2 * mg) / Math.max(u1 - u0, 1e-6), (a.h - hTit - hLeg - 2 * mg) / Math.max(v1 - v0, 1e-6), kMax);
    var ox = a.x + (a.w - (u1 - u0) * k) / 2 - u0 * k, oy = a.y + mg + (a.h - hTit - hLeg - 2 * mg - (v1 - v0) * k) / 2 - v0 * k;
    function X(p) { return [p.u * k + ox, p.v * k + oy]; }
    var cxCotas = [];   /* as caixas das cadeias de altura já desenhadas: os rótulos e balões desviam delas */
    /* 1) arquitetura translúcida (atrás de tudo) */
    if (RA) {
      var pI = X({ u: u0, v: v0 }), pF = X({ u: u1, v: v1 });
      D.add('<rect x="' + n(pI[0]) + '" y="' + n(pI[1]) + '" width="' + n(pF[0] - pI[0]) + '" height="' + n(pF[1] - pI[1]) + '" fill="#ffffff" stroke="none"/>');
      D.add('<image data-im="' + RA.key + '" x="' + n(pI[0]) + '" y="' + n(pI[1]) + '" width="' + n(pF[0] - pI[0]) + '" height="' + n(pF[1] - pI[1]) + '" preserveAspectRatio="none" href="' + RA.href + '"/>');
      if (c.chk) c.chk.raster = (c.chk.raster || 0) + 1;
      X.lim = { x0: a.x, x1: a.x + a.w }; cxCotas = isoReferencia(c, D, pz, X) || [];
    } else {
    D.add('<polygon points="' + pz.piso.map(function (p) { var q = X(p); return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="none" stroke="' + K2.isoRef.corParede + '" stroke-width="' + n(K2.isoRef.penaParede) + '" data-cam="HID-CONTEXTO"/>');
    pz.faces.sort(function (p, q) { return p.d - q.d; }).forEach(function (f) {
      D.add('<polygon points="' + f.pts.map(function (p) { var q = X(p); return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="none" stroke="' + K2.isoRef.corParede + '" stroke-width="' + n(K2.isoRef.penaParede) + '" data-cam="HID-CONTEXTO"/>');
    });
    /* 2) as louças em meio-tom (linhas da malha real), atrás da tubulação: transparentes */
    pz.loucas.forEach(function (sg) { var A0 = X(pz.P({ x: sg[0][0], y: sg[0][1], z: sg[0][2] })), B0 = X(pz.P({ x: sg[1][0], y: sg[1][1], z: sg[1][2] })); D.linha(A0[0], A0[1], B0[0], B0[1], "HID-LOUCA"); });
    }
    /* 3) instalações pela ordem de profundidade (pintor) */
    var seg = [], L = [], S = [], Tt = [], pend = [], bal = [];
    function tiraBal(id) { for (var ib = 0; ib < bal.length; ib++) if (bal[ib].id === id) { bal.splice(ib, 1); return; } }   /* a peça com chamada em caixa leva o código na própria chamada (sem balão duplicado) */
    function corDe(sis) { var cam = D.E.camadas["HID-" + (CAMADA_SIS[sis] || "AF") + "-TUBO"]; return cam ? cam.cor : "#000"; }
    /* caixa, ralo e conexão viram OBSTÁCULO dos rótulos (o texto não pousa em cima da peça) */
    function obst(pts) { var xs0 = pts.map(function (q) { return q[0]; }), ys0 = pts.map(function (q) { return q[1]; }); S.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min.apply(null, xs0), Math.min.apply(null, ys0), Math.max.apply(null, xs0), Math.max.apply(null, ys0)], id: "obst" + S.length, desenhado: true }); }
    cxCotas.forEach(function (b0) { obst([[b0[0], b0[1]], [b0[2], b0[3]]]); S[S.length - 1].cota = true; });   /* e a chamada dos outros rótulos evita atravessá-las */
    /* 23/12/2026: a caixa sifonada, de inspeção ou de gordura desenhada em VOLUME também é obstáculo ("Vem da bacia sanitária" saía escrito em cima da caixa) */
    arr(pz.volumes).forEach(function (vq) {
      if (vq.tipo !== "caixa" && vq.tipo !== "reservatorio") return;
      var pv0 = [], iv; for (iv = 0; iv + 2 < vq.pos.length; iv += 3) pv0.push(X(pz.P({ x: vq.pos[iv], y: vq.pos[iv + 1], z: vq.pos[iv + 2] })));
      if (pv0.length) { obst(pv0); S[S.length - 1].volume = true; }
    });
    pz.itens.sort(function (p, q) { return p.d - q.d; }).forEach(function (it) {
      if (it.tipo === "louca") { D.add('<polygon points="' + it.pts.map(function (p) { var q = X(p); return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="#ffffff" fill-opacity="' + K2.perspAlfaLouca + '" stroke="' + K2.arq.louca + '" stroke-width="' + n(K2.contornoTubo * 1.4) + '" data-cam="HID-CONTEXTO"/>'); return; }
      if (it.tipo === "peca") { var pp2 = it.pts.map(X); if (!RA) { poliCheio(D, pp2, "#ffffff", "#444444", K2.contornoTubo * 1.4, "HID-CONEXAO"); arr(it.grade).forEach(function (gl) { var g0 = X(gl[0]), g1 = X(gl[1]); D.linha(g0[0], g0[1], g1[0], g1[1], "HID-CONEXAO"); }); } obst(pp2);
        var pcx = pp2.reduce(function (a0, q) { return [a0[0] + q[0] / pp2.length, a0[1] + q[1] / pp2.length]; }, [0, 0]);
        if (c.codigoConexao && it.k) { var cod2 = c.codigoConexao(it.k); if (cod2) bal.push({ cod: cod2, p: pcx, id: it.k.id, d0: K2.perspD0 * 3 }); }
        if (c.destaque && it.k) { var dt2 = c.destaque(it.k, "peca"); if (dt2 && c.agruparBaloes && c.codigoConexao) { var cq2 = c.codigoConexao(it.k); if (cq2) { dt2 = cq2 + "  " + dt2; tiraBal(it.k.id); } } if (dt2) pend.push({ s: dt2, h: h, tipo: "destaque", camada: "HID-TEXTO", trecho: it.k.id + "-dt", anchors: [pcx], prio: 2, chamadaMin: 0, d0: K2.perspD0 * 5 }); }
        return; }
      if (it.tipo === "conexao") { var pc = X(it.p), r = Math.max(it.r * k, K2.perspMin); obst([[pc[0] - r, pc[1] - r], [pc[0] + r, pc[1] + r]]); if (!RA) D.add('<circle cx="' + n(pc[0]) + '" cy="' + n(pc[1]) + '" r="' + n(r) + '" fill="#ffffff" stroke="#000" stroke-width="' + n(K2.contornoTubo * 2) + '" data-cam="HID-CONEXAO"/>'); 
        /* R01: o BALÃO de código da conexão (S-1, F-2…) do isométrico por ambiente: o número é o da tabela de conexões */
        if (c.codigoConexao && it.cx) { var cod = c.codigoConexao(it.cx); if (cod) bal.push({ cod: cod, p: pc, id: it.cx.id, d0: r + K2.perspD0 }); }
        if (c.destaque && it.cx) { var dtx = c.destaque(it.cx, "cx"); if (dtx && c.agruparBaloes && c.codigoConexao) { var cqx = c.codigoConexao(it.cx); if (cqx) { dtx = cqx + "  " + dtx; tiraBal(it.cx.id); } } if (dtx) pend.push({ s: dtx, h: h, tipo: "destaque", camada: "HID-TEXTO", trecho: it.cx.id + "-dt", anchors: [pc], prio: 2, chamadaMin: 0, d0: r + K2.perspD0 * 4 }); }
        return; }
      var A = X(it.a), Bp = X(it.b), dx = Bp[0] - A[0], dy = Bp[1] - A[1], Ls = Math.sqrt(dx * dx + dy * dy); if (Ls < 1e-6) return;
      var w = Math.max(it.de * k, K2.perspMin) / 2, nx = -dy / Ls * w, ny = dx / Ls * w;
      var pts = [[A[0] + nx, A[1] + ny], [Bp[0] + nx, Bp[1] + ny], [Bp[0] - nx, Bp[1] - ny], [A[0] - nx, A[1] - ny]];
      if (!RA) poliCheio(D, pts, linhasEspeciais(c)[it.t.id] || corDe(it.t.sistema), "#000", K2.contornoTubo, "HID-" + (CAMADA_SIS[it.t.sistema] || "AF") + "-TUBO");
      for (var e = 0; e < 4; e++) { var s0 = pts[e], s1 = pts[(e + 1) % 4]; seg.push([s0[0], s0[1], s1[0], s1[1]]); c.chk.tubos.push([s0[0], s0[1], s1[0], s1[1]]); }
      if (it.cortado) {   /* o símbolo de interrompido na ponta de cima */
        var top = A[1] < Bp[1] ? A : Bp, q = HI().K.quebraTam;
        D.linha(top[0] - q, top[1] + q * 0.4, top[0] + q, top[1] - q * 0.4, "HID-SIMBOLO"); D.linha(top[0] - q, top[1] + q, top[0] + q, top[1] + q * 0.2, "HID-SIMBOLO");
        obst([[top[0] - q, top[1] - q], [top[0] + q, top[1] + q]]); S[S.length - 1].quebra = true;
      }
      if (it.cortadoBaixo) {   /* e na de baixo, quando a coluna segue para o andar de baixo */
        var pe = A[1] < Bp[1] ? Bp : A, qP = HI().K.quebraTam;
        D.linha(pe[0] - qP, pe[1] - qP * 0.2, pe[0] + qP, pe[1] - qP, "HID-SIMBOLO"); D.linha(pe[0] - qP, pe[1] + qP * 0.4, pe[0] + qP, pe[1] - qP * 0.4, "HID-SIMBOLO");
        obst([[pe[0] - qP, pe[1] - qP], [pe[0] + qP, pe[1] + qP]]);
      }
      it.A = A; it.Bp = Bp; it.Ls = Ls;
    });
    /* HIDRO-3D: balões agrupados — mesmo código e peças próximas = UM balão com a quantidade ("S-5 x3"); a meta é no máximo 15 por isométrico (como a folha da Tânia):
       o raio de agrupamento cresce até caber. Sem c.agruparBaloes, um balão por peça (o desenho de antes). */
    (function () {
      var raios = c.agruparBaloes ? (c.raiosBalao || [12, 18, 26, 38, 56]) : [0], cl = [];
      for (var ri = 0; ri < raios.length; ri++) {
        cl = [];
        bal.forEach(function (b) {
          var hit = null;
          if (raios[ri] > 0) cl.forEach(function (q) { if (!hit && q.cod === b.cod && Math.hypot(q.p[0] - b.p[0], q.p[1] - b.p[1]) <= raios[ri]) hit = q; });
          if (hit) { hit.n++; hit.ids.push(b.id); hit.pts.push(b.p); } else cl.push({ cod: b.cod, p: b.p, n: 1, ids: [b.id], pts: [b.p], d0: b.d0 });
        });
        if (cl.length <= (c.maxBaloes || 15)) break;
      }
      c.nBaloes = cl.length; c.nBaloesPecas = bal.length;
      cl.forEach(function (q) {
        var tx0 = q.n > 1 ? q.cod + " x" + q.n : q.cod;
        pend.push({ s: tx0, cod: q.cod, n: q.n, ids: q.ids, pts: q.pts, h: h, tipo: "codigo", rBox: raioCodigo(tx0, h), camada: "HID-TEXTO", trecho: q.ids[0], anchors: [q.p], prio: 1, chamadaMin: K2.chamadaPlanta, d0: q.d0 });
      });
    })();
    /* 3) rótulos: sistema + DN por corrida (o mais longo); verticais longas também */
    var rot = gruposRotulo(pz.trs, c.ix, KI), PDr = PAD(), mostraCalc = !!(c.cfg && c.cfg.mostrarCalculo === true);
    var temAgua = arr(pz.trs).some(function (t0) { return /^agua/.test(t0.sistema); });
    pz.itens.forEach(function (it) {
      if (it.tipo !== "tubo" || !it.A) return;
      var t = it.t, vert = t.vertical, Lm = dist3d(t.p1, t.p2);
      if (vert ? Lm < K2.perspVertMin : !rot[t.id]) return;
      var inf = (c.ix[t.sistema] || {})[t.id], dn = inf && inf.dn != null ? inf.dn : t.dn, sg = CAMADA_SIS[t.sistema] || "";
      var txt0 = sg + " " + dnRotulo(t, inf, true);
      if (mostraCalc && /^esgoto$/.test(t.sistema) && inf && inf.uhc != null) txt0 += "  UHC(" + br(inf.uhc, K2.calc.casasUhc).replace(/,0+$/, "") + ")";   /* UHC acumulado de contribuição do resultado */
      void PDr; void dn;
      if (pz.porFora && pz.porFora[t.id]) txt0 += " (por fora da parede)";   /* o condutor na fachada: visto através da parede, parecia embutido ou solto (29/12/2026, folha 5) */
      pend.push({ s: txt0, h: h, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: KI.ancoras.map(function (f) { return [it.A[0] + (it.Bp[0] - it.A[0]) * f, it.A[1] + (it.Bp[1] - it.A[1]) * f]; }), prio: 3, comprimento: it.Ls, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 });
    });
    var destinos = destinosIso(c, pz).map(function (q) {
      var p = X(pz.P(q.p)), p0 = X(pz.P(q.de)), dx = p[0] - p0[0], dy = p[1] - p0[1], Ld = Math.sqrt(dx * dx + dy * dy); if (Ld < 1e-6) return null;
      var ux = dx / Ld * (q.vai ? 1 : -1), uy = dy / Ld * (q.vai ? 1 : -1), b = q.vai ? p : [p[0] + dx / Ld * 3, p[1] + dy / Ld * 3];   /* seta preta na ponta do tubo: para fora se vai, para dentro se vem */
      return { q: q, seta: [[b[0] + ux * 3, b[1] + uy * 3], [b[0] - uy * 1.1, b[1] + ux * 1.1], [b[0] + uy * 1.1, b[1] - ux * 1.1]], rot: [p[0] + dx / Ld * 3, p[1] + dy / Ld * 3] };
    }).filter(Boolean);
    tagsColunaIso(c, pz, X).forEach(function (q) {
      var hC = K2.balaoCol.hIso /* o raio envolve o CANTO do texto (na altura dele a corda é mais curta que o diâmetro): senão o nome é empurrado para fora do círculo */, rC = Math.hypot(Math.max(larg(q.s, hC), larg(q.sub, hC)) / 2, K2.balaoCol.folgaTxt + hC) + K2.balaoCol.minLado / 2, yB = q.p[1];
      /* ⚠ A SETA DE "VAI PARA / VEM DE" NA MESMA PONTA (25/12/2026, casa de referência, banho máster): o balão apoiado nela ficava com a ponta da seta em cima do "ø32" do "AQ-6"; ele sobe e senta na seta */
      destinos.forEach(function (w) { w.seta.forEach(function (v) { if (Math.abs(v[0] - q.p[0]) < rC && v[1] < yB && v[1] > q.p[1] - 2 * rC) yB = v[1]; }); });
      var bxC = [q.p[0] - rC, yB - 2 * rC, q.p[0] + rC, yB];
      /* apoiada na ponta do prumo (o tubo termina no círculo); sem espaço na vista ou sobre uma cota, entra no anticolisão como os outros rótulos */
      var cabeT = bxC[1] >= aMarcacao.y && bxC[0] >= aMarcacao.x && bxC[2] <= aMarcacao.x + aMarcacao.w && !S.some(function (o) { return o.box && !o.quebra && o.box[0] < bxC[2] && o.box[2] > bxC[0] && o.box[1] < bxC[3] - 0.1 && o.box[3] > bxC[1]; }) && !cxCotas.some(function (b) { return b[0] < bxC[2] && b[2] > bxC[0] && b[1] < bxC[3] && b[3] > bxC[1]; });   // hid:ok 0,1 mm: encostar não é cobrir
      /* ⚠ O TUBO VIZINHO TAMBÉM OCUPA LUGAR (25/12/2026): o balão da "AF-1" apoiado no prumo dela ficava atravessado pelo tubo de ventilação ao lado. O prumo do próprio balão termina na
         borda de baixo do círculo, por isso a folga de 0,3 mm. */
      if (cabeT) cabeT = !arr(pz.itens).some(function (it) { return it.tipo === "tubo" && it.A && distPtSeg(q.p[0], yB - rC, [it.A[0], it.A[1], it.Bp[0], it.Bp[1]]) < rC - 0.3; });
      if (!cabeT) { pend.push({ s: q.s, sub: q.sub, h: hC, tipo: "coluna", rBox: rC, camada: "HID-TEXTO", trecho: q.id + "-col", anchors: [q.p], prio: 0, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 }); return; }
      desenhar(D, { linhas: [], simbolos: [], textos: [{ tipo: "coluna", s: q.s, sub: q.sub, h: hC, rBox: rC, box: bxC }] }, 0, 0, c.chk);
      S.push({ tipo: "tag-coluna", x: q.p[0], y: q.p[1] - rC, r: 0, camada: "HID-SIMBOLO", box: bxC, id: q.id + "-col", desenhado: true });   /* r = 0: com raio, o posicionador trata o círculo como peça e empurra o nome para fora dele */
    });
    destinos.forEach(function (w) {
      D.cheio(w.seta, "#000000");
      pend.push({ s: w.q.s, h: h, tipo: "destino", camada: "HID-TEXTO", trecho: w.q.id + "-dest", anchors: [w.rot], prio: 0, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 * 2 });
    });
    /* 4) cotas de ALTURA: pontos, registros e o piso */
    var visto = {};
    pz.pontos.forEach(function (l) {
      if (visto[l.alvo]) return; visto[l.alvo] = 1;
      if (pz.yT != null && l.y > pz.yT + KI.tolPiso_m) return;   /* 27/12/2026: a mesma regra do registro, abaixo: o "RES +5,02" da caixa d'água, acima do recorte do banheiro, saía solto no ar, longe de qualquer tubo desenhado */
      var p = X(pz.P(l)), alt = l.y - pz.pv.cota, nm = c.nomeAp(l.famInst);
      S.push({ tipo: "ponto", x: p[0], y: p[1], r: KI.rPonto, camada: "HID-SIMBOLO", box: [p[0] - KI.rPonto, p[1] - KI.rPonto, p[0] + KI.rPonto, p[1] + KI.rPonto], id: l.alvo });
      pend.push({ s: (nm ? nm + "  " : "") + (alt >= 0 ? "+" : "") + br(alt, 2), h: h, tipo: "aparelho", camada: "HID-TEXTO", trecho: l.trecho, anchors: [p], prio: 0, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 });
      var ligAgua = arr(pz.trs).some(function (t0) { return t0.id === l.trecho && /^agua/.test(t0.sistema); }), pc = mostraCalc && temAgua && ligAgua ? textoPressao(c.ix, l.famInst) : null;   /* a pressão só vai na folha que tem a rede de água */
      if (pc) pend.push({ s: pc, h: h, tipo: "aparelho", camada: "HID-TEXTO", trecho: l.trecho + "-pr", anchors: [p], prio: 1, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 * K2.calc.afasta });
    });
    pz.acess.forEach(function (ac) {
      if (pz.yT != null && ac.centro.y > pz.yT + KI.tolPiso_m) return;   /* acima do recorte da vista (o registro do barrilete): sem tubo desenhado, o rótulo ficava solto no ar */
      var p = X(pz.P(ac.centro)), alt = ac.centro.y - pz.pv.cota;
      /* na foto o registro é a peça do modelo: o nome não cai em cima dela (28/12/2026, PDF do Rogério: "RP +1,31" escrito sobre o registro) */
      if (RA) { var rF = Math.max(KI.regC / 2, k * K2.regFoto_m); obst([[p[0] - rF, p[1] - rF], [p[0] + rF, p[1] + rF]]); }
      /* 27/12/2026: sem a foto do modelo, o registro era só um vão branco no tubo com o nome "RP +1,31" ao lado; agora leva o símbolo, na direção do tubo dele */
      if (!RA) {
        var dir = [1, 0], perto = 1e9, rR = KI.regC / 2; pz.itens.forEach(function (it) { if (it.tipo !== "tubo" || !it.A || !(it.Ls > 0)) return; var dR = distPtSeg(p[0], p[1], [it.A[0], it.A[1], it.Bp[0], it.Bp[1]]); if (it.t.id === ac.trecho || (it.t.inteiro && it.t.inteiro.id === ac.trecho)) dR = Math.min(dR, 0) - 1; if (dR < perto - 0.01) { perto = dR; dir = [(it.Bp[0] - it.A[0]) / it.Ls, (it.Bp[1] - it.A[1]) / it.Ls]; } });   // hid:ok 0,01 mm: empate de distância
        var hs = dir[0] > 0 ? [dir[1], -dir[0]] : [-dir[1], dir[0]]; simbReg(D, ac.acessorio, p[0], p[1], rR, dir); obst([[p[0] - rR, p[1] - rR], [p[0] + rR, p[1] + rR], [p[0] + hs[0] * rR * 2.8, p[1] + hs[1] * rR * 2.8]]);   // hid:ok 2,8 raios: a haste com o volante, que o texto também não cobre
      }
      pend.push({ s: txt(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[ac.acessorio] || "RG") + "  " + (alt >= 0 ? "+" : "") + br(alt, 2), h: h, tipo: "registro", camada: "HID-TEXTO", trecho: ac.id, anchors: [p], prio: 1, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 });
      /* a CHAMADA COM O NOME DO PRODUTO (referência do Rogério, 14/11: "Registro Esfera VS Soldável 25 mm - TIGRE") no isométrico da caixa d'água */
      var nomeP = c.cfg && c.cfg.chamadaProduto === true ? produtoDoAcessorio(ac) : ""; if (nomeP) pend.push({ s: nomeP, h: h, tipo: "produto", camada: "HID-TEXTO", trecho: ac.id + "-produto", anchors: [p], prio: 2, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 * 1.6 });
    });
    /* V10 (P13): nós críticos da água fria no isométrico: o ponto mais desfavorável, a saída do reservatório (ou a entrada da rede) e cada derivação de coluna, com DN, vazão (L/s),
       pressão dinâmica (kPa) e perda (m.c.a) — tudo do RESULTADO do Dimensionar. O rótulo entra no mesmo anticolisão dos demais (afastar). */
    if (mostraCalc && temAgua && c.nosCriticos && c.nosCriticos.length && AN()) {
      var tubosNo = {}; pz.itens.forEach(function (it0) { if (it0.tipo === "tubo" && it0.A) tubosNo[it0.t.id] = it0; });
      var ptsNo = {}; pz.pontos.forEach(function (l0) { ptsNo[l0.famInst] = X(pz.P(l0)); });
      AN().rotulosDosNos(c.nosCriticos, { temTrecho: function (id) { return !!tubosNo[id]; }, ancoraPonto: function (f0) { return ptsNo[f0] || null; },
        ancoraTrecho: function (id) { var it1 = tubosNo[id]; return it1 ? [(it1.A[0] + it1.Bp[0]) / 2, (it1.A[1] + it1.Bp[1]) / 2] : null; } }).forEach(function (r0) {
        /* ⚠ NÓ CRÍTICO EM LINHAS (17/12/2026, caderno em A3): "PONTO MAIS DESFAVORÁVEL  Q 1,70 L/s  DN 50  P 164,1 kPa  perda acum. 0,19 m.c.a" tem ~120 mm numa linha e
           a célula do isométrico do A3 é mais estreita: nenhum lugar dentro da vista servia e o rótulo ia parar em cima da tabela de tubos e das notas.
           Acima de 40 % da largura da vista, quebra nos blocos que o analista separa com dois espaços (nome / Q / DN / P / perda), nunca no meio de um número. */
        var maxL = Math.min(Math.max(K2.calc.noMinW, a.w * 0.4), K2.calc.noMaxW), lnN = [], atN = "";   /* 28/12/2026: na célula grande 40 % da vista eram 160 mm e o "PONTO MAIS DESFAVORÁVEL" saía numa linha só atravessando o desenho */
        if (larg(r0.s, h) > maxL) { r0.s.split(/\s{2,}/).forEach(function (b0) { var t1 = atN ? atN + "  " + b0 : b0; if (atN && larg(t1, h) > maxL) { lnN.push(atN); atN = b0; } else atN = t1; }); if (atN) lnN.push(atN); }
        pend.push({ evitaTexto: true, linhas: lnN.length > 1 ? lnN : undefined, s: r0.s, h: h, tipo: "no_critico", camada: "HID-TEXTO", trecho: r0.no.trecho + "-no-" + r0.no.tipo, anchors: r0.anchors, prio: 1, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 * K2.calc.afasta * 1.6 });   /* hid:ok afastamento do rótulo do nó em relação ao do ponto (mm de papel) */
      });
    }
    var cantos = pz.piso.map(X).sort(function (p, q) { return q[1] - p[1]; }), cp = cantos[0];
    D.cheio([[cp[0], cp[1]], [cp[0] - K2.perspNivel, cp[1] - K2.perspNivel * 1.6], [cp[0] + K2.perspNivel, cp[1] - K2.perspNivel * 1.6]], "#000");
    pend.push({ s: "PISO ACABADO " + (pz.pv.cota > 0 ? "+" : pz.pv.cota < 0 ? "" : "±") + br(pz.pv.cota, 2), h: h, tipo: "nivel", camada: "HID-TEXTO", trecho: "piso", anchors: [[cp[0], cp[1] - K2.perspNivel]], prio: 0, d0: K2.perspD0 });
    if (HVm) {
      /* a VISTA manda: balões, rótulos de DN, chamadas e cotas de altura são anotação ligada à peça (auto-posicionada ou arrastada pelo usuário) */
      var pIv = X({ u: u0, v: v0 }), pFv = X({ u: u1, v: v1 }), kVista = num(c.vistaIso.hidIso && c.vistaIso.hidIso.k, null);
      /* R05: as colunas de balões encostam na REDE (caixa dos tubos), não no render inteiro (paredes, piso, móveis): chamada curta, como na folha da Tânia */
      var bxR = { x0: pIv[0], y0: pIv[1], x1: pFv[0], y1: pFv[1] };
      if (seg.length) { var sx = [], sy = []; seg.forEach(function (q) { sx.push(q[0], q[2]); sy.push(q[1], q[3]); }); bxR = { x0: Math.max(pIv[0], Math.min.apply(null, sx)), y0: Math.max(pIv[1], Math.min.apply(null, sy)), x1: Math.min(pFv[0], Math.max.apply(null, sx)), y1: Math.min(pFv[1], Math.max.apply(null, sy)) }; }
      var rv = HVm.compor(D, c.vistaIso, { pend: pend, obst: S.filter(function (q) { return q.box; }).map(function (q) { return q.box; }), seg: seg, area: aMarcacao, bbox: bxR, larg: larg, escala: kVista ? k / kVista : 1 });
      c.vistaRes = rv; c.kUsado = k; rv.avisos.forEach(function (m) { c.avisos.push("Vista " + (c.vistaIso.nome || "") + ": " + m); });
    } else {
    /* 27/12/2026: primeiro o conjunto todo de uma vez (chamada inteira, fora da louça e do tubo); só o que não couber assim vai para o afastar(), que sempre acha um lugar */
    var limR = { x0: aMarcacao.x, y0: aMarcacao.y, x1: aMarcacao.x + aMarcacao.w, y1: aMarcacao.y + aMarcacao.h - hTit - hLeg };   /* a vista é o limite dos rótulos */
    pend = HI().distribuir(pend, S, L, Tt, seg, { lim: limR, louca: pz.loucas.map(function (sg) { var A1 = X(pz.P({ x: sg[0][0], y: sg[0][1], z: sg[0][2] })), B1 = X(pz.P({ x: sg[1][0], y: sg[1][1], z: sg[1][2] })); return [A1[0], A1[1], B1[0], B1[1]]; }) });
    HI().afastar(pend, S, L, Tt, seg, c.avisos, limR);
    desenhar(D, { linhas: L, simbolos: S, textos: Tt }, 0, 0, c.chk);
    if (c.codigoConexao) Tt.forEach(function (tx) { if (tx.tipo === "codigo") D.circ(tx.x, tx.y - 0.37 * tx.h, raioCodigo(tx.s, tx.h), "HID-SIMBOLO"); });
    /* V10 (P13): balão de item agrupado ("05 x3"): uma linha de chamada para CADA peça do grupo (a primeira já tem a chamada do anticolisão), nenhuma fica sem apontamento */
    if (c.balaoDoQuadro) Tt.forEach(function (tx) { if (tx.tipo === "codigo" && tx.pts && tx.pts.length > 1) tx.pts.slice(1).forEach(function (q0) {
      /* V12F: a linha extra desvia do texto com cotovelo; sem caminho livre não se desenha (a peça segue no balão "05 xN"): prancha sem sobreposição */
      var by0 = tx.y - 0.37 * tx.h, pl = rotearChamada(D.caixas || [], tx.x, by0, q0[0], q0[1]);
      if (!pl) { c.chamadasOmitidas = (c.chamadasOmitidas || 0) + 1; if (c.chk) c.chk.chamadasOmitidas = (c.chk.chamadasOmitidas || 0) + 1; return; }
      for (var jp = 0; jp + 1 < pl.length; jp++) { D.linha(pl[jp][0], pl[jp][1], pl[jp + 1][0], pl[jp + 1][1], "HID-CHAMADA", jp ? ' data-chamada-cotovelo="1"' : ' data-chamada-grupo="1"'); if (c.chk) (c.chk.chamadas = c.chk.chamadas || []).push([pl[jp][0], pl[jp][1], pl[jp + 1][0], pl[jp + 1][1]]); }
    }); });
    }
    if (!c.semLegenda) {
    /* 5) legenda do ambiente: sistemas e peças com o ícone */
    var yL = a.y + a.h - hLeg + T.nota, xL = a.x + 4, sis = [], pecas = {};
    pz.trs.forEach(function (t) { if (sis.indexOf(t.sistema) < 0) sis.push(t.sistema); });
    D.texto(xL, yL, "SISTEMAS NESTA PERSPECTIVA", h, { peso: 0.2 });
    if (c.balaoDoQuadro && c.nBaloes > 0) D.texto(xL + larg("SISTEMAS NESTA PERSPECTIVA", h) + 8, yL, "BALÃO = Nº DO ITEM NO QUADRO DE MATERIAIS (mesma quantidade do orçamento)", h, { peso: 0.2 });   /* hid:ok respiro entre os dois títulos (mm de papel) */
    var xs = xL;
    ORD_SIS_P.filter(function (s) { return sis.indexOf(s) >= 0; }).forEach(function (s) {
      poliCheio(D, [[xs, yL + h * 0.9], [xs + K2.quadro.icone, yL + h * 0.9], [xs + K2.quadro.icone, yL + h * 1.5], [xs, yL + h * 1.5]], corDe(s), "#000", K2.contornoTubo, "HID-LEGENDA");
      var nm = (CAMADA_SIS[s] || "") + " " + (NOME_SIS_Q[s] || s).toLowerCase(); D.texto(xs + K2.quadro.icone + 1.5, yL + h * 1.55, nm, h, {}); xs += K2.quadro.icone + 4 + larg(nm, h);
    });
    pz.itens.forEach(function (it) {
      if (it.tipo === "conexao") pecas["cx-joelho90|Conexão (joelho, tê, junção, luva)"] = 1;
      if (it.tipo === "peca") pecas["pc-caixa|" + (NIV() ? NIV().rotuloPeca(it.k) || "Caixa / ralo" : "Caixa / ralo")] = 1;
    });
    pz.pontos.forEach(function (l) { var f = null; arr(c.modelo.estado.familias).forEach(function (q) { if (q.id === l.famInst) f = q; }); if (f) pecas["fam-" + txt(f.famId).replace(/^hid-/, "") + "|" + (c.nomeAp(l.famInst) || "") + " " + nomeFamilia(f.famId)] = 1; });
    if (pz.acess.length) pecas["ac-registro|Registro (RG gaveta / RP pressão)"] = 1;
    var yP = yL + h * 3.2; D.texto(xL, yP, "PEÇAS", h, { peso: 0.2 }); xs = xL; yP += h * 0.6;
    Object.keys(pecas).forEach(function (kp) {
      var ic = kp.split("|")[0], nm = kp.split("|")[1], wv = K2.quadro.icone + 4 + larg(nm, h);
      if (xs + wv > a.x + a.w - 2) { xs = xL; yP += h * 2.2; }
      iconePeca(D, ic, "", xs, yP, K2.quadro.icone, h * 1.6); D.texto(xs + K2.quadro.icone + 1.5, yP + h * 1.15, nm, h, {}); xs += wv + 3;
    });
    }
    c.prims.push({ linhas: L, simbolos: S, textos: Tt, trechos: pz.trs.map(function (t) { return t.id; }) });
    return { escala: "SEM ESCALA" };
  }
  /* ------------------------------------------------------------ FOLHA "PERSPECTIVA ISOMÉTRICA - PISCINA" (17/11/2026, pedido do Rogério)
   * Folha PRÓPRIA da piscina, separada da água fria: a rede da filtragem (sucção, recalque e retorno, hidromassagem, aquecimento, descarte e
   * drenagem, reposição) em isométrico 30°, cada sistema na SUA cor (nenhuma é a de AF, ES ou VE), o tanque (borda, nível d'água, fundo), a casa de
   * máquinas e as peças do modelo (silhueta real das famílias hid-pisc-*), o DN por corrida, a COTA de cada peça em relação à borda (±0,00) e a
   * chamada com o NOME DO PRODUTO. SÓ O QUE O MODELO TEM: peça que não está no modelo não aparece; sem rede de piscina a folha não sai. */
  function temPiscina(rede) { return arr(rede && rede.trechos).some(function (t) { return /^pisc_/.test(t.sistema); }); }
  function projPsc(p) { var an = PSC.ang * Math.PI / 180; return { u: (p.x - p.z) * Math.cos(an), v: (p.x + p.z) * Math.sin(an) - p.y, d: p.x + p.y + p.z }; }
  /* a CORRIDA CONTÍNUA de cada sistema (trechos ligados do mesmo sistema e do mesmo DN, em qualquer direção): UM rótulo de DN, no trecho mais longo dela.
     Corrida muito comprida (mais de PSC.extraDist de um rótulo já posto, ao longo do tubo) ganha mais um rótulo no trecho longo que fica longe dos outros. */
  function corridasPsc(trs) {
    var pai = {}, TL = PSC.tolNo;
    trs.forEach(function (t) { pai[t.id] = t.id; });
    function raiz(x) { while (pai[x] !== x) { pai[x] = pai[pai[x]]; x = pai[x]; } return x; }
    function perto(p, q) { return Math.abs(p.x - q.x) <= TL && Math.abs(p.y - q.y) <= TL && Math.abs(p.z - q.z) <= TL; }
    for (var i = 0; i < trs.length; i++) for (var j = i + 1; j < trs.length; j++) {
      var a = trs[i], b = trs[j];
      if (a.sistema !== b.sistema || String(a.dn) !== String(b.dn)) continue;
      if (perto(a.p1, b.p1) || perto(a.p1, b.p2) || perto(a.p2, b.p1) || perto(a.p2, b.p2)) pai[raiz(a.id)] = raiz(b.id);
    }
    var grupos = {}, out = {};
    trs.forEach(function (t) { (grupos[raiz(t.id)] = grupos[raiz(t.id)] || []).push(t); });
    function meio(t) { return { x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 }; }
    Object.keys(grupos).forEach(function (r) {
      var g = grupos[r].slice().sort(function (p, q) { return dist3d(q.p1, q.p2) - dist3d(p.p1, p.p2); }), postos = [];
      g.forEach(function (t, k) {
        var L = dist3d(t.p1, t.p2); if (L < PSC.minRot) return;
        var m = meio(t);
        if (k === 0 || (L >= PSC.extraMin && postos.every(function (q) { return dist3d(q, m) > PSC.extraDist; }))) { out[t.id] = true; postos.push(m); }
      });
    });
    return out;
  }
  function produtoPsc(f) { var p = txt(f && f.inst && f.inst.Produto).trim(); return p ? p.toUpperCase() : ""; }
  /* o trecho recortado na região (x,z) — Liang-Barsky no plano; null se não toca */
  function recortePsc(t, R) {
    var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, t0 = 0, t1 = 1, P = [-dx, dx, -dz, dz], Q = [t.p1.x - R.x0, R.x1 - t.p1.x, t.p1.z - R.z0, R.z1 - t.p1.z];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return null; } else { var tt = Q[i] / P[i]; if (P[i] < 0) { if (tt > t1) return null; if (tt > t0) t0 = tt; } else { if (tt < t0) return null; if (tt < t1) t1 = tt; } }
    }
    if (t1 - t0 < 1e-9) return null;
    function pt(u) { return { x: t.p1.x + (t.p2.x - t.p1.x) * u, y: t.p1.y + (t.p2.y - t.p1.y) * u, z: t.p1.z + (t.p2.z - t.p1.z) * u }; }
    var c = {}; for (var k in t) if (Object.prototype.hasOwnProperty.call(t, k)) c[k] = t[k]; c.p1 = pt(t0); c.p2 = pt(t1); return c;
  }
  function folhaPiscina(c) {
    var D = c.D, a = c.geo.area, KI = HI().K, h = KI.hPeq, T = D.E.T, est = c.modelo.estado, aval = c.modelo.avaliarFam, AP0 = c.AP;
    var trs = arr(c.rede.trechos).filter(function (t) { return /^pisc_/.test(t.sistema) && t.p1 && t.p2; });
    var cxs = arr(c.rede.conexoes).filter(function (k) { return /^pisc_/.test(k.sistema); });
    var fams = arr(est && est.familias).filter(function (f) { return /^hid-pisc-/.test(txt(f.famId)); });
    var HPs = dep("HidPiscina", "./hidpiscina.js"), g = null;
    try { var rc = HPs && HPs.reconhecer ? HPs.reconhecer(est, {}) : null; arr(rc && rc.piscinas).forEach(function (q) { if (!g && q && q.ok !== false && arr(q.contorno).length >= 3) g = q; }); } catch (eG) { g = null; }
    var yRef = g && isFinite(g.yBorda) ? g.yBorda : 0, pres = PSC.sis.filter(function (s) { return trs.some(function (t) { return t.sistema === s; }); });
    function cotaTxt(y) { var v = Math.round((y - yRef) * 100) / 100; return (v > 0 ? "+" : (v < 0 ? "" : "±")) + br(v, 2); }
    var dirV = PSC.vistaDir, tanque = null;
    if (g) {
      var u0g = g.eixo && g.eixo.u ? g.eixo.u : { x: 1, z: 0 }, s0g = g.eixo && isFinite(g.eixo.s0) ? g.eixo.s0 : 0, s1g = g.eixo && isFinite(g.eixo.s1) ? g.eixo.s1 : 1, yA = isFinite(g.yAgua) ? g.yAgua : yRef;
      var pr0 = isFinite(g.profRasa) ? g.profRasa : g.profMedia, pr1 = isFinite(g.profFunda) ? g.profFunda : g.profMedia;
      var fundo = isFinite(pr0) && isFinite(pr1) ? g.contorno.map(function (q) { var tt = Math.abs(s1g - s0g) > 1e-9 ? (q.x * u0g.x + q.z * u0g.z - s0g) / (s1g - s0g) : 0; tt = Math.max(0, Math.min(1, tt)); return { x: q.x, y: yA - (pr0 + (pr1 - pr0) * tt), z: q.z }; }) : null;
      tanque = { borda: g.contorno.map(function (q) { return { x: q.x, y: g.yBorda, z: q.z }; }), agua: g.contorno.map(function (q) { return { x: q.x, y: yA, z: q.z }; }), fundo: fundo, yAgua: yA };
    }
    var seg3 = [], ancoras = [], regCasa = null;
    fams.forEach(function (f) {
      var ls = []; try { ls = linhasLoucas(est, aval, dirV, function (fi) { return fi.id === f.id; }); } catch (eL) { ls = []; }
      var bx = null; ls.forEach(function (sg) { sg.forEach(function (q) { if (!bx) bx = { x0: q[0], x1: q[0], y0: q[1], y1: q[1], z0: q[2], z1: q[2] }; bx.x0 = Math.min(bx.x0, q[0]); bx.x1 = Math.max(bx.x1, q[0]); bx.y0 = Math.min(bx.y0, q[1]); bx.y1 = Math.max(bx.y1, q[1]); bx.z0 = Math.min(bx.z0, q[2]); bx.z1 = Math.max(bx.z1, q[2]); }); });
      var pa = bx ? { x: (bx.x0 + bx.x1) / 2, y: bx.y1, z: (bx.z0 + bx.z1) / 2 } : { x: f.x, y: f.y, z: f.z };
      seg3.push({ f: f, ls: ls, p: pa }); ancoras.push({ f: f, p: pa, yTag: f.y });
      if (f.famId === "hid-pisc-casa-maquinas" && bx) regCasa = { x0: bx.x0 - PSC.margemCasa, x1: bx.x1 + PSC.margemCasa, z0: bx.z0 - PSC.margemCasa, z1: bx.z1 + PSC.margemCasa, y0: bx.y0, y1: bx.y1 };
    });
    function dentroR(p, R) { return !!R && p.x >= R.x0 && p.x <= R.x1 && p.z >= R.z0 && p.z <= R.z1; }
    /* a casa de máquinas ficou DENSA? (muitas peças e tubos no mesmo pedaço): detalhe ampliado ao lado */
    var nFamC = regCasa ? ancoras.filter(function (o) { return o.f.famId !== "hid-pisc-casa-maquinas" && dentroR(o.p, regCasa); }).length : 0;
    var nTubC = regCasa ? trs.filter(function (t) { return dentroR({ x: (t.p1.x + t.p2.x) / 2, z: (t.p1.z + t.p2.z) / 2 }, regCasa); }).length : 0;
    var denso = !!regCasa && (nFamC >= PSC.densoFam || nTubC >= PSC.densoTubo);
    /* legenda (medida primeiro: a faixa de baixo tem a altura do que ela precisa) */
    var siglasPres = {}, listaSig = [];
    fams.forEach(function (f) { var q = PSC.fam[f.famId]; if (q && !siglasPres[q[0]]) { siglasPres[q[0]] = q[1]; listaSig.push(q); } });
    var xL = a.x + 4, wmax = a.w - 8, lh = h * 2.2;
    var nota = "Cotas em m, referidas à borda da piscina (" + (tanque ? "±0,00; N.A. " + cotaTxt(tanque.yAgua) : "cota do modelo") + "). DN em mm. Só as peças e tubos do modelo estão desenhados." + (denso ? " Detalhe A: casa de máquinas ampliada (sem escala)." : "");
    function legenda(desenha, y0) {
      var y = y0, x = xL;
      function tit(s) { if (desenha) D.texto(xL, y + h, s, h, { peso: 0.2 }); y += lh; x = xL; }
      function fluxo(ws, fn) { x = xL; ws.forEach(function (it) { var w = it.w; if (x + w > xL + wmax && x > xL) { x = xL; y += lh; } if (desenha) fn(it, x, y); x += w + 4; }); y += lh; }
      tit("SISTEMAS DA PISCINA");
      fluxo(pres.map(function (s) { var tx = PSC.sigla[s] + " - " + PSC.nome[s]; return { s: s, tx: tx, w: K2.quadro.icone + 1.5 + larg(tx, h) }; }), function (it, xx, yy) {
        poliCheio(D, [[xx, yy + h * 0.1], [xx + K2.quadro.icone, yy + h * 0.1], [xx + K2.quadro.icone, yy + h * 0.8], [xx, yy + h * 0.8]], PSC.cor[it.s], "#000", K2.contornoTubo, PSC.camada[it.s]);
        D.texto(xx + K2.quadro.icone + 1.5, yy + h, it.tx, h, {});
      });
      if (listaSig.length) {
        tit("PEÇAS (sigla e cota ao lado de cada peça no desenho)");
        fluxo(listaSig.map(function (q) { var tx = q[0] + " - " + q[1]; return { tx: tx, w: larg(tx, h) }; }), function (it, xx, yy) { D.texto(xx, yy + h, it.tx, h, {}); });
      }
      AP0.quebrar(nota, h, wmax).forEach(function (s) { if (desenha) D.texto(xL, y + h, s, h, {}); y += h * K2.notaLinha; });
      return y - y0;
    }
    var hLeg = legenda(false, 0) + PSC.folgaLeg, hTit = K2.titulo;
    tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, "SEM ESCALA - isométrico " + PSC.ang + "°; cotas em m referidas à borda da piscina");
    var painel = null, areaP = { x: a.x, y: a.y, w: a.w, h: a.h };
    if (denso) {
      var pw = a.w * PSC.painelW, ph = (a.h - hTit - hLeg) * PSC.painelH;
      painel = { x: a.x + a.w - pw - 4, y: a.y + hTit + 2, w: pw, h: ph };
      areaP = { x: a.x, y: a.y, w: a.w - pw - 8, h: a.h };
    }
    /* UMA VISTA: o que se desenha e rotula numa área da folha. modo: "tudo" | "fora" (rotula só o que está fora da região R) | "dentro" (só o que toca a região R, recortado nela) */
    function vista(area, modo, R, o) {
      o = o || {};
      var seg = [], L = [], S = [], Tt = [], pend = [];   /* cada vista posiciona os próprios rótulos (a do detalhe não briga com a geral) */
      function obst(b) { S.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: b, id: "obst" + S.length, desenhado: true }); }
      var tubosD = [], tubosR = [], cxsD, ancD, segD, tq = !!o.tanque;
      if (modo === "dentro") {
        trs.forEach(function (t) { var r = recortePsc(t, R); if (r) { tubosD.push(r); tubosR.push(r); } });
        cxsD = cxs.filter(function (k) { return dentroR(k, R); });
        ancD = ancoras.filter(function (o2) { return dentroR(o2.p, R); }); segD = seg3.filter(function (o2) { return dentroR(o2.p, R); });
      } else {
        tubosD = trs.slice(); tubosR = modo === "fora" ? trs.filter(function (t) { return !dentroR({ x: (t.p1.x + t.p2.x) / 2, z: (t.p1.z + t.p2.z) / 2 }, R); }) : trs.slice();
        cxsD = cxs; ancD = modo === "fora" ? ancoras.filter(function (o2) { return !dentroR(o2.p, R); }) : ancoras; segD = seg3;
      }
      var us = [], vs = [];
      function junta(p) { var q = projPsc(p); us.push(q.u); vs.push(q.v); }
      if (tq && tanque) { tanque.borda.forEach(junta); tanque.agua.forEach(junta); arr(tanque.fundo).forEach(junta); }
      tubosD.forEach(function (t) { junta(t.p1); junta(t.p2); }); cxsD.forEach(junta);
      segD.forEach(function (o2) { o2.ls.forEach(function (sg) { junta({ x: sg[0][0], y: sg[0][1], z: sg[0][2] }); junta({ x: sg[1][0], y: sg[1][1], z: sg[1][2] }); }); });
      ancD.forEach(function (o2) { junta(o2.p); });
      if (modo === "fora" && R) [R.y0, R.y1].forEach(function (yy) { [[R.x0, R.z0], [R.x1, R.z0], [R.x1, R.z1], [R.x0, R.z1]].forEach(function (q) { junta({ x: q[0], y: yy, z: q[1] }); }); });
      if (!us.length) return;
      var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs);
      var mgX = o.mgX != null ? o.mgX : PSC.margemX, mgY = o.mgY != null ? o.mgY : PSC.margem, hT0 = o.semTitulo ? 0 : hTit, hL0 = o.semLegenda ? 0 : hLeg;
      var k = Math.min((area.w - 2 * mgX) / Math.max(u1 - u0, 1e-6), (area.h - hT0 - hL0 - 2 * mgY) / Math.max(v1 - v0, 1e-6), o.kMax || PSC.kMax);
      var ox = area.x + (area.w - (u1 - u0) * k) / 2 - u0 * k, oy = area.y + hT0 + mgY + (area.h - hT0 - hL0 - 2 * mgY - (v1 - v0) * k) / 2 - v0 * k;
      function X(p) { var q = projPsc(p); return [q.u * k + ox, q.v * k + oy]; }
      function poli3(pts, fill, op, cam, cor) { D.add('<polygon points="' + pts.map(function (p) { var q = X(p); return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + fill + '"' + (op != null ? ' fill-opacity="' + op + '"' : "") + ' stroke="' + (cor || K2.arq.contorno) + '" stroke-width="' + n(K2.arq.mm) + '" data-cam="' + cam + '"/>'); }
      if (tq && tanque) {
        if (tanque.fundo) { poli3(tanque.fundo, "none", null, "HID-PSC-FUNDO", PSC.corFundo); tanque.borda.forEach(function (p, i) { var q = X(p), r = X(tanque.fundo[i]); D.linha(q[0], q[1], r[0], r[1], "HID-PSC-FUNDO"); }); }
        poli3(tanque.agua, PSC.corAgua, PSC.alfaAgua, "HID-PSC-NA", PSC.corAgua);
        poli3(tanque.borda, "none", null, "HID-CONTEXTO", K2.arq.contorno);
      }
      segD.forEach(function (o2) { o2.ls.forEach(function (sg) { var A0 = X({ x: sg[0][0], y: sg[0][1], z: sg[0][2] }), B0 = X({ x: sg[1][0], y: sg[1][1], z: sg[1][2] }); D.linha(A0[0], A0[1], B0[0], B0[1], "HID-LOUCA"); }); });
      var itens = [];
      tubosD.forEach(function (t) { itens.push({ tipo: "tubo", t: t, d: (t.p1.x + t.p2.x + t.p1.y + t.p2.y + t.p1.z + t.p2.z) / 2 }); });
      cxsD.forEach(function (kx) { itens.push({ tipo: "cx", k: kx, d: kx.x + kx.y + kx.z + PSC.rConexao * 0.1 }); });
      itens.sort(function (p, q) { return p.d - q.d; });
      var porId = {};
      itens.forEach(function (it) {
        if (it.tipo === "cx") {
          var pc = X(it.k), r = Math.max((it.k.dn || 0) / 1000 * PSC.rConexao * k, K2.perspMin);
          D.add('<circle cx="' + n(pc[0]) + '" cy="' + n(pc[1]) + '" r="' + n(r) + '" fill="#ffffff" stroke="#000" stroke-width="' + n(K2.contornoTubo * 2) + '" data-cam="HID-CONEXAO"/>');
          obst([pc[0] - r * PSC.caixaConexao, pc[1] - r * PSC.caixaConexao, pc[0] + r * PSC.caixaConexao, pc[1] + r * PSC.caixaConexao]); return;
        }
        var t = it.t, A = X(t.p1), Bp = X(t.p2), dx = Bp[0] - A[0], dy = Bp[1] - A[1], Ls = Math.sqrt(dx * dx + dy * dy); if (Ls < 1e-6) return;
        var de = isFinite(+t.diametro) && +t.diametro > 0 ? +t.diametro : (+t.dn || 0) / 1000, w = Math.max(de * k, K2.perspMin) / 2, nx = -dy / Ls * w, ny = dx / Ls * w;
        var pts = [[A[0] + nx, A[1] + ny], [Bp[0] + nx, Bp[1] + ny], [Bp[0] - nx, Bp[1] - ny], [A[0] - nx, A[1] - ny]];
        poliCheio(D, pts, PSC.cor[t.sistema] || "#000", "#000", K2.contornoTubo, PSC.camada[t.sistema] || "HID-SIMBOLO");
        for (var e = 0; e < 4; e++) { var s0 = pts[e], s1 = pts[(e + 1) % 4]; seg.push([s0[0], s0[1], s1[0], s1[1]]); c.chk.tubos.push([s0[0], s0[1], s1[0], s1[1]]); }
        porId[t.id] = { A: A, Bp: Bp, Ls: Ls };
      });
      /* DN: um rótulo por corrida contínua (mesmo sistema e DN) */
      var rot = corridasPsc(tubosR);
      tubosR.forEach(function (t) {
        var pi = porId[t.id]; if (!pi || !rot[t.id]) return;
        pend.push({ s: PSC.sigla[t.sistema] + " " + (t.dn != null ? "ø" + t.dn : "DN a confirmar"), h: h, tipo: "dn", camada: "HID-TEXTO", trecho: t.id + (modo === "dentro" ? "-det" : ""), anchors: KI.ancoras.map(function (f) { return [pi.A[0] + (pi.Bp[0] - pi.A[0]) * f, pi.A[1] + (pi.Bp[1] - pi.A[1]) * f]; }), prio: 3, comprimento: pi.Ls, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 });
      });
      /* peças iguais, na mesma cota e juntas no papel: UM rótulo ("3× RE -1,12") */
      var chamadaOn = !(c.cfg && c.cfg.chamadaProduto === false), cl = [];
      ancD.forEach(function (o2) {
        var f = o2.f, q = PSC.fam[f.famId]; if (!q) return;
        var p = X(o2.p), tag = q[0] + "  " + cotaTxt(o2.yTag), pr = produtoPsc(f), nome = chamadaOn && (pr || !/^hid-pisc-registro$/.test(f.famId)) ? q[1] + (pr ? " - " + pr : "") : "", hit = null;
        cl.forEach(function (z) { if (!hit && z.tag === tag && z.nome === nome && Math.hypot(z.p[0] - p[0], z.p[1] - p[1]) <= PSC.agrupaMm) hit = z; });
        if (hit) { hit.n++; hit.pts.push(p); hit.ids.push(f.id); } else cl.push({ tag: tag, nome: nome, p: p, pts: [p], n: 1, ids: [f.id] });
      });
      cl.forEach(function (z) {
        var cen = z.pts.reduce(function (s2, q) { return [s2[0] + q[0] / z.pts.length, s2[1] + q[1] / z.pts.length]; }, [0, 0]), pre = z.n > 1 ? z.n + "× " : "";
        S.push({ tipo: "ponto", x: cen[0], y: cen[1], r: KI.rPonto, camada: "HID-SIMBOLO", box: [cen[0] - KI.rPonto, cen[1] - KI.rPonto, cen[0] + KI.rPonto, cen[1] + KI.rPonto], id: z.ids[0] + (modo === "dentro" ? "-det" : "") });
        pend.push({ s: pre + z.tag, h: h, tipo: "aparelho", camada: "HID-TEXTO", trecho: z.ids[0] + (modo === "dentro" ? "-det" : ""), anchors: z.pts, prio: 0, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 });
        if (z.nome) pend.push({ s: pre + z.nome, h: h, tipo: "registro", camada: "HID-TEXTO", trecho: z.ids[0] + "-produto" + (modo === "dentro" ? "-det" : ""), anchors: z.pts, prio: 2, chamadaMin: K2.chamadaPlanta, d0: K2.perspD0 * 1.6 });
      });
      if (tq && tanque) {
        var cantos = tanque.borda.map(X).sort(function (p0, q0) { return q0[1] - p0[1]; })[0], cw = tanque.agua.map(X).sort(function (p0, q0) { return p0[1] - q0[1]; })[0];
        pend.push({ s: "BORDA ±0,00", h: h, tipo: "nivel", camada: "HID-TEXTO", trecho: "borda", anchors: [cantos], prio: 0, d0: K2.perspD0 });
        pend.push({ s: "N.A. " + cotaTxt(tanque.yAgua), h: h, tipo: "nivel", camada: "HID-TEXTO", trecho: "na", anchors: [cw], prio: 0, d0: K2.perspD0 });
      }
      /* a marca do detalhe na vista geral: o retângulo da casa de máquinas e a letra A */
      if (modo === "fora" && R) {
        var yT = R.y1, cantosR = [[R.x0, R.z0], [R.x1, R.z0], [R.x1, R.z1], [R.x0, R.z1]].map(function (q) { return { x: q[0], y: yT, z: q[1] }; });
        poli3(cantosR, "none", null, "HID-PSC-DET", "#000");
        var pa0 = cantosR.map(X).sort(function (p0, q0) { return p0[1] - q0[1]; })[0];
        pend.push({ s: "DETALHE A", h: h, tipo: "nivel", camada: "HID-TEXTO", trecho: "marca-detalhe", anchors: [pa0], prio: 0, d0: K2.perspD0 * 2 });
      }
      if (painel && modo !== "dentro") obst([painel.x - 1, painel.y - 1, painel.x + painel.w + 1, painel.y + painel.h + 1]);
      HI().afastar(pend, S, L, Tt, seg, c.avisos);
      desenhar(D, { linhas: L, simbolos: S, textos: Tt }, 0, 0, c.chk);
      c.prims.push({ linhas: L, simbolos: S, textos: Tt, trechos: tubosD.map(function (t) { return t.id; }) });
    }
    vista(areaP, denso ? "fora" : "tudo", regCasa, { tanque: true });
    if (painel) {
      D.ret(painel.x, painel.y, painel.w, painel.h, "HID-TABELA");
      D.texto(painel.x + 3, painel.y + h * 1.6, "DETALHE A - CASA DE MÁQUINAS (ampliado, sem escala)", h, { peso: 0.2 });
      vista({ x: painel.x, y: painel.y + h * 2.4, w: painel.w, h: painel.h - h * 2.4 }, "dentro", regCasa, { tanque: false, semTitulo: true, semLegenda: true, mgX: PSC.painelMg, mgY: PSC.painelMg, kMax: PSC.kMaxDet });
    }
    legenda(true, a.y + a.h - hLeg + T.nota);
    return { escala: "SEM ESCALA" };
  }
  var ORD_SIS_P = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "industrial", "gas"];
  function dist3d(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  function nomeFamilia(fid) { var H = dep("HidFamilias", "./hidfamilias.js"), f = null; try { f = H ? H.porId(fid) : null; } catch (e) { f = null; } return f && f.nome ? txt(f.nome).toLowerCase() : txt(fid).replace(/^hid-/, "").replace(/-/g, " "); }

  /* ------------------------------------------------------------ PLANTA DE INCÊNDIO (F3): rede, hidrantes, extintores e o raio de cobertura */
  function obj0(v) { return v && typeof v === "object" ? v : {}; }
  function extPontos(inc, nomePav) {
    var out = [];
    arr(obj0(inc.extintores).porPavimento).forEach(function (q) { if (q.pavimento === nomePav) arr(q.pontos).forEach(function (p) { out.push(p); }); });
    return out;
  }
  function folhaIncendio(c) {
    var D = c.D, a = c.geo.area, inc = obj0(c.r.sistemas.incendio), hd = obj0(inc.hidrantes), pv = c.pv, KI = HI().K, trs = arr(c.trs);
    var hid = arr(hd.pontos).filter(function (p) { return p.pavimento === pv.nome; }), ext = extPontos(inc, pv.nome), R = num(hd.alcance_m, null);
    var xs = [], zs = [], i, esc0 = null;
    trs.forEach(function (t) { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); });
    hid.forEach(function (p) { xs.push(p.x - (R || 0), p.x + (R || 0)); zs.push(p.z - (R || 0), p.z + (R || 0)); });
    arr(obj0(inc.chuveiros).pontos).filter(function (p) { return p.pavimento === pv.nome; }).forEach(function (p) { xs.push(p.x); zs.push(p.z); });
    ext.forEach(function (p) { xs.push(p.x); zs.push(p.z); });
    if (!xs.length) return { escala: "INDICADA" };
    var W = Math.max.apply(null, xs) - Math.min.apply(null, xs), Hh = Math.max.apply(null, zs) - Math.min.apply(null, zs), x0 = Math.min.apply(null, xs), z0 = Math.min.apply(null, zs);
    var folga = KI.margem * 2 + K2.folgaFolha;
    for (i = 0; i < K2.escalas.length; i++) {
      var s0 = 1000 / K2.escalas[i];
      if (W * s0 + folga <= a.w && Hh * s0 + folga + K2.titulo <= a.h) { esc0 = K2.escalas[i]; break; }
    }
    if (!esc0) { esc0 = K2.escalas[K2.escalas.length - 1]; c.avisos.push("Folha " + dois(c.n) + ": a planta de incêndio não cabe nem na menor escala (1:" + esc0 + ") — dividir por pavimento/ala."); }
    var s = 1000 / esc0, ox = a.x + (a.w - W * s) / 2 - x0 * s, oy = a.y + K2.titulo + (a.h - K2.titulo - Hh * s) / 2 - z0 * s;
    tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, "ESC 1:" + esc0);
    function P(p) { return [p.x * s + ox, p.z * s + oy]; }
    trs.forEach(function (t) {
      var A = P(t.p1), B = P(t.p2), inf = (c.ix.incendio || {})[t.id];
      D.linha(A[0], A[1], B[0], B[1], "HID-IN-TUBO", ' data-trecho="' + esc(t.id) + '"');
      if (!t.vertical) D.texto((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - KI.hPeq, dnRotulo(t, inf, false), KI.hPeq, { al: "C", attr: ' data-rotulo="dn"' });
    });
    var chu = arr(obj0(inc.chuveiros).pontos).filter(function (p) { return p.pavimento === pv.nome; });
    chu.forEach(function (p) {
      var q = P(p);
      D.circ(q[0], q[1], K2.rPrumada / 2, "HID-SIMBOLO");
      D.texto(q[0] + K2.rPrumada, q[1] - K2.rPrumada / 2, txt(p.id), KI.hPeq, { al: "E", attr: ' data-rotulo="chuveiro"' });
    });
    var chI = obj0(inc.chuveiros);
    if (chI.exigido === true) D.texto(a.x + 4, a.y + a.h - KI.hPeq * 2, "CHUVEIROS (NBR 10897:2020): risco " + txt(chI.risco || "não verificado") + " - densidade " + (typeof chI.densidade === "number" ? br(chI.densidade, 1) + " mm/min (Fig. 42, lido em gráfico +-0,1)" : "não verificado") + " x área " + (typeof chI.areaOperacao_m2 === "number" ? br(chI.areaOperacao_m2, 0) + " m2" : "não verificado") + " - reserva " + (typeof obj0(inc.reserva).chuveiros_m3 === "number" ? br(inc.reserva.chuveiros_m3, 2) + " m3" : "não verificado"), KI.hPeq, { al: "E", cor: typeof chI.densidade === "number" ? undefined : K2.vermelho });
    hid.forEach(function (p) {
      var q = P(p);
      if (R != null) D.circ(q[0], q[1], R * s, "HID-IN-COBERTURA");
      D.circ(q[0], q[1], K2.rPrumada, "HID-SIMBOLO"); D.linha(q[0] - K2.rPrumada, q[1], q[0] + K2.rPrumada, q[1], "HID-SIMBOLO"); D.linha(q[0], q[1] - K2.rPrumada, q[0], q[1] + K2.rPrumada, "HID-SIMBOLO");
      D.texto(q[0] + K2.rPrumada + 1, q[1] - K2.rPrumada, txt(p.id) + (p.origem === "proposto" ? " (proposto)" : ""), KI.hPeq, { al: "E", attr: ' data-rotulo="hidrante"' });
    });
    ext.forEach(function (p) {
      var q = P(p), r2 = K2.rPrumada / 2;
      D.ret(q[0] - r2, q[1] - r2, 2 * r2, 2 * r2, "HID-SIMBOLO");
      D.texto(q[0] + r2 + 1, q[1] - r2, txt(p.id), KI.hPeq, { al: "E", attr: ' data-rotulo="extintor"' });
    });
    if (!hid.length && !ext.length && !arr(obj0(inc.chuveiros).pontos).length) D.texto(a.x + K2.erroX, a.y + K2.vazioY, "Sem hidrantes nem extintores com posição neste pavimento: não verificado (informar os pavimentos com planta).", KI.hPeq, { cor: K2.vermelho });
    return { escala: "1:" + esc0 };
  }

  /* ------------------------------------------------------------ TRATAMENTO (integração): planta e corte dos tanques, cotados */
  function dimsCotadas(tr, u) {
    var p = obj0(u.param), g = obj0(obj0(tr.tanque).geometria), d0 = obj0(u.dims), f = function (v) { return typeof v === "number" && isFinite(v) && v > 0; };
    if (u.forma === "cilindrica" && f(p.Diametro_produto) && f(p.Altura_produto)) return { forma: "cil", d: p.Diametro_produto, h: p.Altura_produto, fonte: "produto de catálogo" };
    if (f(d0.diametro_m) && f(d0.profundidade_m)) return { forma: "cil", d: d0.diametro_m, h: d0.profundidade_m, fonte: "cálculo" };
    if (f(d0.comprimento_m) && f(d0.largura_m) && f(d0.profundidade_m)) return { forma: "ret", c: d0.comprimento_m, l: d0.largura_m, h: d0.profundidade_m, fonte: "cálculo" };
    if (u.id === "tanque" && f(g.comprimento_m) && f(g.largura_m) && f(g.profundidade_m)) return { forma: "ret", c: g.comprimento_m, l: g.largura_m, h: g.profundidade_m, fonte: "cálculo (tanque moldado)" };
    return null;
  }
  function folhaTratamento(c) {
    var D = c.D, a = c.geo.area, tr = obj0(c.r.sistemas.tratamento), KI = HI().K, T = D.E.T, un = [], semDim = [], i;
    arr(tr.unidades).forEach(function (u) { var m = dimsCotadas(tr, u); if (m) { m.u = u; un.push(m); } else semDim.push(u); });
    tituloVistaRv(D, a.x + 4, a.y + 2, c.titulo, "COTAS EM cm");
    if (!un.length) { D.texto(a.x + K2.erroX, a.y + K2.vazioY, "Nenhuma unidade do tratamento com dimensões calculadas: não verificado (ver pendências do memorial).", KI.hPeq, { cor: K2.vermelho }); return { escala: "INDICADA" }; }
    function larg0(m) { return m.forma === "cil" ? m.d : m.c; }
    function alt0(m) { return m.forma === "cil" ? m.d : m.l; }
    var somaW = 0, hP = 0, hC = 0, esc0 = null;
    un.forEach(function (m) { somaW += larg0(m); hP = Math.max(hP, alt0(m)); hC = Math.max(hC, m.h); });
    for (i = 0; i < K2.escalas.length; i++) {
      var s0 = 1000 / K2.escalas[i];
      if (somaW * s0 + K2.gapUn * (un.length + 1) <= a.w - K2.folgaFolha && (hP + hC) * s0 + K2.gapUn * 3 + K2.titulo <= a.h) { esc0 = K2.escalas[i]; break; }   // hid:ok 3 faixas de folga (planta, corte, legenda): diagramação
    }
    if (!esc0) { esc0 = K2.escalas[K2.escalas.length - 1]; c.avisos.push("Folha " + dois(c.n) + ": as unidades do tratamento não cabem nem na menor escala (1:" + esc0 + ") — dividir por linha."); }
    var s = 1000 / esc0, x = a.x + K2.gapUn, yP = a.y + K2.titulo + K2.gapUn * 1.2, yC = yP + hP * s + K2.gapUn * 1.6;
    function cm(v) { return br(v, 2); }   /* cota em metro com vírgula (17/12/2026, como a referência) */
    un.forEach(function (m) {
      var w = larg0(m) * s, ht = alt0(m) * s, hh = m.h * s, u = m.u, xm = x + w / 2;
      D.texto(xm, yP - K2.gapUn * 0.7, txt(u.id).toUpperCase() + " - " + txt(u.nome), KI.hPeq, { al: "C", attr: ' data-rotulo="tanque"' });
      if (m.forma === "cil") { D.circ(xm, yP + ht / 2, w / 2, "HID-SIMBOLO"); D.cota(x, yP + ht, x + w, yP + ht, K2.offCota, "Ø " + cm(m.d), {}); }
      else { D.ret(x, yP, w, ht, "HID-SIMBOLO"); D.cota(x, yP + ht, x + w, yP + ht, K2.offCota, cm(m.c), {}); D.cota(x + w, yP, x + w, yP + ht, K2.offCota, cm(m.l), {}); }
      D.ret(x, yC, w, hh, "HID-SIMBOLO");
      D.linha(x - K2.gapUn / 4, yC, x + w + K2.gapUn / 4, yC, "HID-EIXO");   // nível do terreno
      D.cota(x + w, yC, x + w, yC + hh, K2.offCota, "H " + cm(m.h), {});
      D.texto(xm, yC + hh + K2.offCota * 2.4, "PLANTA E CORTE - " + m.fonte, KI.hPeq, { al: "C", attr: ' data-rotulo="fonte"' });   // hid:ok afastamento do texto abaixo da cota (diagramação)
      x += w + K2.gapUn;
    });
    semDim.forEach(function (u, k) { D.texto(a.x + K2.gapUn, a.y + a.h - K2.gapUn * 0.8 - k * KI.hPeq * 1.6, "Não verificado: " + txt(u.nome) + " sem dimensões calculadas", KI.hPeq, { al: "E", cor: K2.vermelho }); });
    return { escala: "1:" + esc0 };
  }

  /* ------------------------------------------------------------ ISOMÉTRICO */
  function folhaIso(c) {
    var D = c.D, a = c.geo.area, d = c.iso;
    var ox = a.x + (a.w - d.w) / 2, oy = a.y + K2.titulo + (a.h - K2.titulo - d.h) / 2;
    tituloVistaRv(D, a.x + 4, a.y + 2, d.titulo, d.geral ? K2.geralIso.sub : "SEM ESCALA - cotas e alturas em m");
    var px = Math.max(a.x, ox), py = Math.max(a.y + K2.titulo, oy);
    /* ⚠ 28/12/2026 (projeto real, sem rede externa): o isométrico geral SOZINHO passava por aqui e saía em linha fina, com a caixa d'água como cilindro vazio; o par água + esgoto já saía com a peça real (isoNaCelula) */
    var real = d.geral ? isoGeralReal(c, d, px, py, [a.x + 1, a.y + K2.titulo + 1, a.x + a.w - 1, a.y + a.h - 1]) : null;   // hid:ok 1 mm de respiro na borda, o mesmo de isoNaCelula
    desenhar(D, real || d, px, py, c.chk);
    c.prims.push(real || d);
    (d.avisos || []).forEach(function (m) { c.avisos.push("Folha " + dois(c.n) + ": " + m); });
    return { escala: "SEM ESCALA" };
  }

  /* ------------------------------------------------------------ ESQUEMA VERTICAL (colunas de AF, tubos de queda e ventilação) */
  /* ⚠ AS COLUNAS DO ESQUEMA (25/12/2026, casa de referência: 18 "colunas" passando por cima da legenda, do carimbo e da borda da folha): a folha tratava como coluna todo tubo de água em pé,
     inclusive o ramal que sobe na parede até o chuveiro (SR-n, já desenhado na elevação e no isométrico do cômodo) e a alimentação que sobe da rua até a boia. Aqui ficam as colunas de verdade
     (AF-n), os tubos de queda com a ventilação que os prolonga, e a alimentação à parte, à esquerda, entrando na caixa. Obra sem coluna nenhuma (casa térrea sem caixa): valem os sub-ramais,
     como antes. A MESMA lista dá a folha, a largura dela ao lado do quadro, a escala e o número de folhas. */
  function listaColunasEsquema(rede, ix, colunas) {
    var KI = HI().K, porCol = {}, porTq = {}, temReal = false, HPr = dep("HidPrumadas", "./hidprumadas.js"), al = [], out = [];
    function num0(s) { var m = /(\d+)(?!.*\d)/.exec(s); return m ? +m[1] : 0; }
    function ordem(a, b) { return num0(a) - num0(b) || (a < b ? -1 : 1); }   /* AF-2 antes de AF-10 */
    arr(rede && rede.trechos).forEach(function (t) {
      if (t.sistema === "agua_fria" && t.vertical) {
        if (HPr && HPr.parteDaCaixa && HPr.parteDaCaixa(t) === "alimentacao") { al.push(t); return; }
        var cl = colunas && colunas[t.id]; if (!cl) return; if (cl.coluna) temReal = true;
        (porCol[cl.nome] = porCol[cl.nome] || { nome: cl.nome, sis: "agua_fria", x: cl.x, z: cl.z, real: !!cl.coluna, trechos: [] }).trechos.push(t);
      } else if (t.sistema === "esgoto") { var nome = ix && ix.tq && ix.tq[t.id]; if (nome) (porTq[nome] = porTq[nome] || { nome: nome, sis: "esgoto", trechos: [] }).trechos.push(t); }
    });
    var af = Object.keys(porCol).sort(ordem).map(function (k) { return porCol[k]; }).filter(function (q) { return !temReal || q.real; });
    if (al.length && af.length) out.push({ nome: "ALIMENTAÇÃO", sis: "alimentacao", trechos: al });
    out = out.concat(af);
    Object.keys(porTq).sort(ordem).forEach(function (k) {
      var q = porTq[k], t0 = q.trechos[0]; q.x = t0.p1.x; q.z = t0.p1.z;
      /* ventilação que prolonga o tubo de queda */
      arr(rede.trechos).forEach(function (v) { if (v.sistema === "ventilacao" && v.vertical && Math.abs(v.p1.x - q.x) < KI.tolNo_m && Math.abs(v.p1.z - q.z) < KI.tolNo_m) q.trechos.push(v); });
      out.push(q);
    });
    return { todas: out };
  }
  /* o DN do barrilete: o do próprio barrilete (a marca do trecho); sem ela, o da saída da caixa; sem marca nenhuma (rede desenhada à mão), o tubo de água deitado acima da coluna mais alta.
     ⚠ 25/12/2026: só valia a última regra e, na casa de referência, o único tubo acima das colunas era a alimentação DN 25: a folha dizia "BARRILETE DN 25" num barrilete de 50. */
  function dnsDoBarrilete(rede, ix, topoAF) {
    var HPr = dep("HidPrumadas", "./hidprumadas.js"), KI = HI().K, af = arr(rede.trechos).filter(function (t) { return t.sistema === "agua_fria"; }), dns = {};
    function parte(t) { return HPr && HPr.parteDaCaixa ? HPr.parteDaCaixa(t) : ""; }
    var L = af.filter(function (t) { return parte(t) === "barrilete"; });
    if (!L.length) L = af.filter(function (t) { return parte(t) === "saida" || parte(t) === "tomada"; });
    if (!L.length) L = af.filter(function (t) { return !t.vertical && !(HPr && HPr.AUX_CAIXA && HPr.AUX_CAIXA[parte(t)]) && Math.min(t.p1.y, t.p2.y) >= topoAF - KI.tolPiso_m; });
    L.forEach(function (t) { var inf = (ix.agua_fria || {})[t.id], d = inf && inf.dn != null ? inf.dn : t.dn; if (d != null) dns[d] = 1; });
    return Object.keys(dns).map(Number).sort(function (a, b) { return b - a; });
  }
  function folhaEsquema(c) {
    var D = c.D, a = c.geo.area, KI = HI().K, rede = c.rede, ix = c.ix, ys = [], cols = listaColunasEsquema(rede, ix, c.colunas).todas;
    if (c.colunasDe) cols = cols.slice(c.colunasDe[0], c.colunasDe[1]);   /* esquema em mais de uma folha */
    if (!cols.length) return null;
    var temAF = cols.some(function (cl) { return cl.sis === "agua_fria"; });
    cols.forEach(function (cl) { cl.trechos.forEach(function (t) { if (cl.sis === "alimentacao") ys.push(Math.min(t.p1.y, t.p2.y)); else ys.push(t.p1.y, t.p2.y); }); });
    c.pavs.forEach(function (p) { ys.push(p.cota); });
    /* F8: as caixas d'água (as duas, interligadas), o barrilete e os registros entram no esquema: banda no topo da folha (na folha que tem coluna de água) */
    var cxs = temAF ? caixasReais(c.modelo) : [], bandaH = cxs.length ? Math.min(a.h * K2.bandaRes, K2.bandaResMax) : 0;
    /* V10 (P13): o rótulo do UHC acumulado fica acima do balão do TQ: reserva a faixa para ele não cobrir o subtítulo */
    var subEsq = "SEM ESCALA - níveis em m" + (arr(c.tubosQueda).length ? " - UHC: unidades Hunter de contribuição acumuladas (NBR 8160, Tabelas 3 e 4)" : ""), notaH = c.tituloEsq ? alturaExtraNota(D, subEsq, a.w - 4) : 0;   /* a nota quebrada em linhas empurra o esquema para baixo */
    var hS = D.E.T.nota;   /* 26/12/2026: os rótulos do esquema na altura de nota (2,5), a 2,1 eram miúdos no papel */
    var uhcH = (arr(c.tubosQueda).length ? hS * 3 : 0) + notaH;   /* hid:ok faixa do rótulo UHC: 3 alturas de texto */
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), Hdisp = a.h - K2.titulo - 3 * KI.margem - bandaH - uhcH, kv = Math.min(Hdisp / Math.max(y1 - y0, 1e-6), Math.max.apply(null, KI.fatores));
    /* Casa 487 (F9): colunas demais para a largura: o espaçamento encolhe (mínimo K2.espacoColunaMin) para o esquema nunca invadir a coluna da legenda */
    var espCol = Math.max(K2.espacoColunaMin, Math.min(K2.espacoColuna, (a.w - KI.margem * 6) / Math.max(cols.length, 1)));
    var larguraTot = cols.length * espCol, x0 = a.x + Math.max(KI.margem * 3, (a.w - larguraTot) / 2) , yTopo = a.y + K2.titulo + KI.margem + bandaH + uhcH;
    function Y(y) { return yTopo + (y1 - y) * kv; }
    D._escMaxW = c.tituloEsq ? a.w - 4 : 0;   /* só na região do esquema ao lado do quadro: a nota não invade a vizinha */
    tituloVistaRv(D, a.x + 4, a.y + 2, c.tituloEsq || ("ESQUEMA VERTICAL - " + (cxs.length ? "RESERVAÇÃO, BARRILETE, " : "") + "ÁGUA FRIA E ESGOTO"), subEsq);
    D._escMaxW = 0;
    var rotul = [], prim = { linhas: [], simbolos: [], textos: [], trechos: [], trechosRotulados: rotul }, pend = [], seg = [], L = prim.linhas, S = prim.simbolos, T = prim.textos;   /* trechosRotulados: um por corrida (HidIsometrico.verificar confere por ela) */
    /* níveis dos pavimentos */
    c.pavs.forEach(function (p) {
      L.push({ x1: x0 - KI.margem * 2, y1: Y(p.cota), x2: x0 + larguraTot, y2: Y(p.cota), camada: "HID-EIXO", tipo: "nivel", trecho: "nivel" });
      pend.push({ s: p.nome + "  " + (p.cota > 0 ? "+" : "") + br(p.cota, 2), h: hS, tipo: "nivel", camada: "HID-TEXTO", trecho: "nivel", anchors: [[x0 - KI.margem * 2, Y(p.cota)]], prio: 0, d0: KI.d0 });
      seg.push([x0 - KI.margem * 2, Y(p.cota), x0 + larguraTot, Y(p.cota)]);   /* na região estreita o "Térreo 0,00" caía em cima da própria linha */
    });
    var colX = {}; cols.forEach(function (cl, i) { colX[cl.nome] = x0 + espCol * i + espCol / 2; });
    var topoCol = {}; cols.forEach(function (cl) { if (cl.sis !== "alimentacao") topoCol[cl.nome] = Math.max.apply(null, cl.trechos.map(function (t) { return Math.max(t.p1.y, t.p2.y); })); });
    /* registros do projeto sobre as colunas (acessórios cujo centro cai na coluna) */
    var usadoRg = {};
    function colunaDoRegistro(ac) {
      var melhor = null, dm = KI.tolNo_m * 20;   // hid:ok captura do registro pela coluna (m): geometria de desenho
      cols.forEach(function (cl) { if (cl.sis !== "agua_fria" || cl.x == null) return; var d = Math.sqrt((cl.x - ac.centro.x) * (cl.x - ac.centro.x) + (cl.z - ac.centro.z) * (cl.z - ac.centro.z)); if (d < dm) { dm = d; melhor = cl; } });
      return melhor;
    }
    arr(rede.acessorios).forEach(function (ac) {
      if (!ac.centro || !/^registro|^valvula/.test(txt(ac.acessorio))) return;
      var cl = colunaDoRegistro(ac); if (!cl) return;
      var topo = topoCol[cl.nome], base = Math.min.apply(null, cl.trechos.map(function (t) { return Math.min(t.p1.y, t.p2.y); }));
      if (ac.centro.y > topo + KI.tolPiso_m || ac.centro.y < base - KI.tolPiso_m) return;
      var xr = colX[cl.nome], yr = Y(ac.centro.y), r = KI.regC / 2, sig = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[ac.acessorio] || "RG";
      L.push({ x1: xr - r, y1: yr - r, x2: xr + r, y2: yr + r, camada: "HID-SIMBOLO", tipo: "registro", trecho: ac.id }); L.push({ x1: xr - r, y1: yr + r, x2: xr + r, y2: yr - r, camada: "HID-SIMBOLO", tipo: "registro", trecho: ac.id });
      S.push({ tipo: "registro", x: xr, y: yr, r: r, camada: "HID-SIMBOLO", box: [xr - r, yr - r, xr + r, yr + r], id: ac.id, desenhado: true });
      pend.push({ s: sig + "  " + (alturaDe(ac.centro.y, c.pavs) >= 0 ? "+" : "") + br(alturaDe(ac.centro.y, c.pavs), 2), h: hS, tipo: "registro", camada: "HID-TEXTO", trecho: ac.id, anchors: [[xr, yr]], prio: 1 });
      usadoRg[ac.id] = 1;
    });
    /* reservação e barrilete (esquemático, sem escala): caixas na banda do topo, saída de cada uma com registro, interligação, barrilete e derivação de cada coluna */
    if (cxs.length) {
      var yBar = yTopo - KI.margem * 1.5, yTopBand = a.y + K2.titulo + KI.margem, hBox = bandaH - KI.margem * 3.5, wBox = Math.min(K2.larguraCaixaEsq, (larguraTot - KI.margem * 2) / Math.max(cxs.length, 1) * 0.8);
      /* ⚠ o barrilete vai da 1ª à última coluna de ÁGUA (antes atravessava a folha por cima dos tubos de queda, como se os alimentasse) */
      var colsAF = cols.filter(function (cl) { return cl.sis === "agua_fria"; }), xIni = colX[colsAF[0].nome], xFim = colX[colsAF[colsAF.length - 1].nome], rr = KI.regC / 2, alim = cols[0].sis === "alimentacao" ? cols[0] : null;
      var cxMin = x0 + (alim ? espCol * 0.75 : 0) + wBox / 2, cxMax = x0 + larguraTot - wBox / 2, faixaCx = Math.max(xFim - xIni, (cxs.length - 1) * (wBox + KI.margem) * cxs.length / Math.max(cxs.length - 1, 1));
      var xsCx = cxs.map(function (q, i) { return cxs.length === 1 ? Math.max(cxMin, Math.min(cxMax, (xIni + xFim) / 2)) : Math.max(cxMin, Math.min(cxMax - faixaCx + faixaCx / cxs.length, xIni)) + faixaCx * i / cxs.length; });
      /* barrilete: do primeiro ao último ponto de derivação */
      var xB0 = Math.min(xIni, xsCx[0]), xB1 = Math.max(xFim, xsCx[xsCx.length - 1]);
      L.push({ x1: xB0, y1: yBar, x2: xB1, y2: yBar, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-barrilete" }); seg.push([xB0, yBar, xB1, yBar]);
      var dnsBar = dnsDoBarrilete(rede, ix, Math.max.apply(null, colsAF.map(function (cl) { return topoCol[cl.nome]; })));
      pend.push({ s: "BARRILETE" + (dnsBar.length ? "  DN " + dnsBar.join(" / ") : "  (DN na planta)"), h: hS, tipo: "dn", camada: "HID-TEXTO", trecho: "esq-barrilete", anchors: [[xB0 + (xB1 - xB0) * 0.5, yBar]], prio: 3, comprimento: xB1 - xB0 });
      cxs.forEach(function (q, i) {
        var xc = xsCx[i], xl = xc - wBox / 2, yb = yTopBand + hBox;
        D.ret(xl, yTopBand, wBox, hBox, "HID-SIMBOLO");
        D.linha(xl + 1, yTopBand + hBox * 0.18, xl + wBox - 1, yTopBand + hBox * 0.18, "HID-EIXO");
        S.push({ tipo: "obst", x: xc, y: yTopBand + hBox / 2, r: 0, camada: "HID-SIMBOLO", box: [xl, yTopBand, xl + wBox, yb], id: "esq-" + q.id, desenhado: true });
        var det = [q.nome, q.volume != null ? br(q.volume, 0) + " L" : "volume a confirmar", q.diametro != null ? "ø " + br(q.diametro, 2) + " m" : ""].filter(Boolean).join("  ");
        pend.push({ s: det, h: KI.h, tipo: "coluna", camada: "HID-TEXTO", trecho: "esq-" + q.id, anchors: [[xc, yTopBand - KI.margem * 0.4]], prio: 2, d0: 0.2 });
        pend.push({ s: "Base +" + br(q.y, 2), h: hS, tipo: "nivel", camada: "HID-TEXTO", trecho: "esq-" + q.id, anchors: [[xl + wBox, yb]], prio: 0, d0: KI.d0 });
        /* saída da caixa até o barrilete, com registro */
        L.push({ x1: xc, y1: yb, x2: xc, y2: yBar, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-saida-" + q.id }); seg.push([xc, yb, xc, yBar]);
        var yrg = yb + (yBar - yb) * 0.45;
        L.push({ x1: xc - rr, y1: yrg - rr, x2: xc + rr, y2: yrg + rr, camada: "HID-SIMBOLO", tipo: "registro", trecho: "esq-rg-" + q.id }); L.push({ x1: xc - rr, y1: yrg + rr, x2: xc + rr, y2: yrg - rr, camada: "HID-SIMBOLO", tipo: "registro", trecho: "esq-rg-" + q.id });
        S.push({ tipo: "registro", x: xc, y: yrg, r: rr, camada: "HID-SIMBOLO", box: [xc - rr, yrg - rr, xc + rr, yrg + rr], id: "esq-rg-" + q.id, desenhado: true });
        pend.push({ s: "RG saída", h: hS, tipo: "registro", camada: "HID-TEXTO", trecho: "esq-rg-" + q.id, anchors: [[xc, yrg]], prio: 1 });
        S.push({ tipo: "te", x: xc, y: yBar, r: KI.rTe, camada: "HID-SIMBOLO", box: [xc - KI.rTe, yBar - KI.rTe, xc + KI.rTe, yBar + KI.rTe], id: "esq-te-" + q.id });
      });
      /* a alimentação: sobe à esquerda e entra na caixa por cima do nível d'água; com mais de uma caixa alimentada, passa por cima e desce em cada uma */
      if (alim) {
        var xa = colX[alim.nome], tA = alim.trechos.slice().sort(function (p, q) { return dist3d(q.p1, q.p2) - dist3d(p.p1, p.p2); })[0], infA = (ix.agua_fria || {})[tA.id], dnA = infA && infA.dn != null ? infA.dn : tA.dn, bars = {};
        var yBx = Y(Math.min.apply(null, alim.trechos.map(function (t) { return Math.min(t.p1.y, t.p2.y); }))); alim.trechos.forEach(function (t) { bars[txt(t.bar)] = 1; prim.trechos.push(t.id); });
        var nAl = Math.min(cxs.length, Object.keys(bars).length), yEnt = nAl > 1 ? yTopBand - KI.margem * 0.5 : yTopBand + hBox * 0.1, xEnt = nAl > 1 ? xsCx[nAl - 1] : xsCx[0] - wBox / 2;
        [[xa, yBx, xa, yEnt], [xa, yEnt, xEnt, yEnt]].concat(nAl > 1 ? xsCx.slice(0, nAl).map(function (x) { return [x, yEnt, x, yTopBand]; }) : []).forEach(function (s) { L.push({ x1: s[0], y1: s[1], x2: s[2], y2: s[3], camada: "HID-AF-TUBO", tipo: "tubo", trecho: tA.id }); seg.push(s); });
        pend.push({ s: "ALIMENTAÇÃO" + (dnA != null ? "  DN " + dnA : ""), h: hS, tipo: "dn", camada: "HID-TEXTO", trecho: tA.id, anchors: KI.ancoras.map(function (f) { return [xa, yBx + (yEnt - yBx) * f]; }), prio: 3, comprimento: Math.abs(yBx - yEnt) }); rotul.push(tA.id);
      }
      /* interligação das caixas: coletor comum entre os corpos, na altura do fundo */
      if (cxs.length > 1) {
        var yi = yTopBand + hBox - KI.margem * 0.6;
        L.push({ x1: xsCx[0] + wBox / 2, y1: yi, x2: xsCx[xsCx.length - 1] - wBox / 2, y2: yi, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-interligacao" }); seg.push([xsCx[0] + wBox / 2, yi, xsCx[xsCx.length - 1] - wBox / 2, yi]);
        pend.push({ s: "INTERLIGAÇÃO DAS CAIXAS", h: hS, tipo: "dn", camada: "HID-TEXTO", trecho: "esq-interligacao", anchors: [[(xsCx[0] + xsCx[xsCx.length - 1]) / 2, yi]], prio: 3, comprimento: Math.abs(xsCx[xsCx.length - 1] - xsCx[0]) - wBox });
      }
      /* derivação do barrilete até o alto de cada coluna de AF, com o registro do início da coluna */
      cols.forEach(function (cl) {
        if (cl.sis !== "agua_fria") return;
        var xc = colX[cl.nome], yc = Y(topoCol[cl.nome]);
        if (yc - yBar < KI.margem * 0.5) return;
        L.push({ x1: xc, y1: yBar, x2: xc, y2: yc, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-der-" + cl.nome }); seg.push([xc, yBar, xc, yc]);
        S.push({ tipo: "te", x: xc, y: yBar, r: KI.rTe, camada: "HID-SIMBOLO", box: [xc - KI.rTe, yBar - KI.rTe, xc + KI.rTe, yBar + KI.rTe], id: "esq-tec-" + cl.nome });
      });
    }
    cols.forEach(function (cl, i) {
      if (cl.sis === "alimentacao") return;
      var xc = x0 + espCol * i + espCol / 2, sg = SIGLA[cl.sis] || "AF";
      function dnT(t) { var inf = (ix[t.sistema] || {})[t.id]; return inf && inf.dn != null ? inf.dn : t.dn; }
      /* ⚠ UM RÓTULO POR CORRIDA (25/12/2026): a coluna é cortada em cada derivação e registro, e o mesmo "DN 50" saía escrito a cada pedaço. Agora um por DN em cada pavimento. */
      HI().corridas(cl.trechos, function (t) { return [t.sistema, dnT(t), alturaPav((t.p1.y + t.p2.y) / 2, c.pavs)].join("|"); }).forEach(function (cr) {
        var ts = cr.trechos, yMn = Math.min.apply(null, ts.map(function (t) { return Math.min(t.p1.y, t.p2.y); })), yMx = Math.max.apply(null, ts.map(function (t) { return Math.max(t.p1.y, t.p2.y); })), ya = Y(yMx), yb = Y(yMn);
        pend.push({ s: dnRotulo(cr.maior, (ix[cr.maior.sistema] || {})[cr.maior.id], true), h: hS, tipo: "dn", camada: "HID-TEXTO", trecho: cr.maior.id, anchors: KI.ancoras.map(function (f) { return [xc, ya + (yb - ya) * f]; }), prio: 3, comprimento: Math.abs(yb - ya) }); rotul.push(cr.maior.id);
      });
      cl.trechos.forEach(function (t) {
        var cam = "HID-" + ((HI().SIGLA_SISTEMA[t.sistema]) || sg) + "-TUBO", ya = Y(t.p1.y), yb = Y(t.p2.y);
        L.push({ x1: xc, y1: ya, x2: xc, y2: yb, camada: cam, tipo: "tubo", trecho: t.id }); seg.push([xc, ya, xc, yb]); prim.trechos.push(t.id);
      });
      pend.push({ s: cl.nome, h: KI.h, tipo: cl.sis === "esgoto" ? "tq" : "coluna", camada: "HID-TEXTO", trecho: cl.trechos[0].id, anchors: [[xc, Y(Math.max.apply(null, cl.trechos.map(function (t) { return Math.max(t.p1.y, t.p2.y); }))) - KI.margem / 2]], prio: 2, balao: true, d0: 0.2 });
      /* V10 (P13): o UHC acumulado do tubo de queda (NBR 8160, Tabelas 3 e 4): o de cada trecho, de cima para baixo, o total e o DN do resultado, logo acima do nome */
      if (cl.sis === "esgoto" && AN()) {
        var tqA = null; arr(c.tubosQueda).forEach(function (q0) { if (!tqA && q0.trechos.some(function (tt) { return cl.trechos.some(function (t1) { return t1.id === tt.id; }); })) tqA = q0; });
        if (tqA) pend.push({ s: AN().textoTQ(tqA), h: hS, tipo: "uhc", camada: "HID-TEXTO", trecho: cl.trechos[0].id + "-uhc", anchors: [[xc, Y(Math.max.apply(null, cl.trechos.map(function (t) { return Math.max(t.p1.y, t.p2.y); }))) - KI.margem * 1.6]], prio: 2 });   /* hid:ok altura do rótulo sobre o balão do TQ */
      }
      /* derivações: conexões da coluna com ramos fora dela */
      var vistoD = {}, mine = {}; cl.trechos.forEach(function (t) { mine[t.id] = 1; });
      arr(rede.conexoes).forEach(function (cx) {
        if (!arr(cx.ramos).some(function (id) { return mine[id]; })) return;
        var fora = arr(cx.ramos).filter(function (id) { return !mine[id]; });
        if (!fora.length) return;
        var rt = null; arr(rede.trechos).forEach(function (t) { if (t.id === fora[0]) rt = t; });
        if (!rt || rt.sistema !== (cl.trechos[0].sistema === "ventilacao" ? "ventilacao" : cl.trechos[0].sistema)) return;
        /* ⚠ UMA DERIVAÇÃO, UM RÓTULO (25/12/2026, casa de referência: "DN 25 -0,13" três vezes): a redução + o tê, ou a curva + a luva, são duas ou três conexões no mesmo ponto para o mesmo
           ramal. E o cotovelo que liga a coluna ao barrilete não é derivação: o barrilete já está desenhado em cima. */
        if (/^bar-.+-(barrilete|coletor)-\d+b?$/.test(txt(rt.id))) return;
        var yy = Y(cx.y), inf2 = (ix[rt.sistema] || {})[rt.id], dn2 = inf2 && inf2.dn != null ? inf2.dn : rt.dn, kD = rt.id + "|" + Math.round(yy);
        if (vistoD[kD]) return; vistoD[kD] = 1;
        L.push({ x1: xc, y1: yy, x2: xc + K2.stub, y2: yy, camada: "HID-" + (HI().SIGLA_SISTEMA[rt.sistema] || sg) + "-TUBO", tipo: "tubo", trecho: rt.id }); seg.push([xc, yy, xc + K2.stub, yy]);
        S.push({ tipo: "te", x: xc, y: yy, r: KI.rTe, camada: "HID-SIMBOLO", box: [xc - KI.rTe, yy - KI.rTe, xc + KI.rTe, yy + KI.rTe], id: cx.id });
        pend.push({ s: "DN " + dn2 + "  " + (alturaDe(cx.y, c.pavs) >= 0 ? "+" : "") + br(alturaDe(cx.y, c.pavs), 2), h: hS, tipo: "dn", camada: "HID-TEXTO", trecho: rt.id, anchors: [[xc + K2.stub, yy], [xc + K2.stub * KI.meio, yy]], prio: 3 });
        prim.trechos.push(rt.id); rotul.push(rt.id);
      });
    });
    HI().afastar(pend, S, L, T, seg, c.avisos, { x0: a.x, y0: a.y, x1: a.x + a.w, y1: a.y + a.h });   /* a área da folha é o limite: o rótulo UHC do último tubo de queda passava para a coluna da legenda */
    desenhar(D, prim, 0, 0, c.chk);
    c.prims.push(prim);
    return { escala: "SEM ESCALA" };
  }
  function alturaPav(y, pavs) { var i0 = 0; arr(pavs).forEach(function (p, i) { if (y >= p.cota) i0 = i; }); return i0; }
  function alturaDe(y, pavs) {
    var m = null; arr(pavs).forEach(function (p) { if (p.cota <= y + HI().K.tolPiso_m && (m == null || p.cota > m.cota)) m = p; });
    return m ? y - m.cota : y;
  }

  /* hid:fisica-fim */
  /* hid:fisica-inicio — diagramação (geometria de desenho em mm, índices de caixa/ponto): nenhum valor de norma; DN, vazão e declividade vêm sempre do RESULTADO */
  /* ------------------------------------------------------------ COLUNA: legenda + notas + normas */
  function legendaItens(r) {
    var S0 = (r && r.sistemas) || {}, extra = [];
    /* LEGENDA DE TUBULAÇÃO AUTOMÁTICA (padrão de apresentação): uma linha por sistema PRESENTE, na ordem, cor, pena e
       traço do padrão (a ventilação acompanha o esgoto); os símbolos que não são tubo seguem abaixo */
    var PD = PAD();
    if (PD) {
      var pres = Object.keys(S0).filter(function (k) { return S0[k]; });
      if (S0.esgoto) pres.push("ventilacao");
      if (!pres.length) pres = ["agua_fria", "esgoto", "ventilacao"];
      var linhas = PD.legenda(pres).map(function (it) { return ["sis:" + it.sistema, it.texto]; });
      if (S0.gas) linhas.push(["linhaGAS", "Gás GLP (GAS) - cobre embutido, tubulação amarela"]);   /* F3: o padrão de apresentação não conhece o sistema gas */
      if (S0.incendio) linhas.push(["hidrante", "Hidrante / mangotinho"], ["extintor", "Extintor portátil"], ["cobertura", "Raio de cobertura do hidrante (alcance da mangueira)"], ["chuveiro", "Chuveiro automático (NBR 10897)"]);
      return filtraLeg(linhas.concat([["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera (RE) / válvula de retenção (VR)"], ["hm", "Hidrômetro (H)"],
            ["cx:joelho90", "Joelho 90° / 45° (J)"], ["cx:curva90", "Curva 90° / 45° (C)"], ["cx:te", "Tê 90° (T)"], ["cx:juncao", "Junção 45° (Y)"], ["cx:luva", "Luva (L)"], ["cx:curva_transposicao", "Curva de transposição (" + K2.simbCx.sigla + ")"], ["cx:reducao", "Redução (RD)"], ["cx:cap", "Cap / plugue (P)"], ["ponto", "Ponto de utilização (altura em m do piso acabado)"], ["caixa", "Caixa sifonada / ralo / caixa"], ["balao", textoBalao()], ["cota", "Cota de comprimento (m)"]]));
    }
    if (S0.agua_quente) extra.push(["linhaAQ", "Água quente (AQ)"]);
    if (S0.pluvial) extra.push(["linhaAP", "Águas pluviais (AP) - seta = sentido do escoamento"]);
    if (S0.industrial) extra.push(["linhaIND", "Fluido industrial (IND) - tubulação marrom"]);
    if (S0.gas) extra.push(["linhaGAS", "Gás GLP (GAS) - cobre embutido, tubulação amarela"]);
    if (S0.incendio) extra.push(["linhaIN", "Incêndio (IN) - tubulação vermelha"], ["hidrante", "Hidrante / mangotinho"], ["extintor", "Extintor portátil"], ["cobertura", "Raio de cobertura do hidrante (alcance da mangueira)"], ["chuveiro", "Chuveiro automático (NBR 10897)"]);
    return filtraLeg(extra.concat([["linhaAF", "Água fria (AF)"], ["linhaES", "Esgoto (ES) - seta = sentido do escoamento"], ["linhaVE", "Ventilação (VE)"], ["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera (RE) / válvula de retenção (VR)"], ["hm", "Hidrômetro (H)"],
            ["cx:joelho90", "Joelho 90° / 45° (J)"], ["cx:curva90", "Curva 90° / 45° (C)"], ["cx:te", "Tê 90° (T)"], ["cx:juncao", "Junção 45° (Y)"], ["cx:luva", "Luva (L)"], ["cx:reducao", "Redução (RD)"], ["cx:cap", "Cap / plugue (P)"], ["ponto", "Ponto de utilização (altura em m do piso acabado)"], ["caixa", "Caixa sifonada / ralo / caixa"], ["balao", textoBalao()], ["cota", "Cota de comprimento (m)"]]));
  }
  /* ⚠ LEGENDA EM QUADRO (16/12/2026: a legenda segue o padrão hidrossanitário de escritório).
     Antes: lista solta de símbolo + texto. Agora o quadro de legenda dos templates de instalações: moldura, cabeçalho
     SÍMBOLO | DESCRIÇÃO | SIGLA, faixas de grupo (TUBULAÇÕES, REGISTROS E VÁLVULAS, CONEXÕES, DEMAIS SÍMBOLOS) e linha fina entre itens.
     A sigla sai do parêntese do texto (a MESMA dos rótulos da folha). medirLegenda e desenharLegenda usam as MESMAS linhas (legLinhas):
     se uma medisse e a outra desenhasse diferente, a coluna planejaria uma altura e desenharia outra, e a legenda invadiria o carimbo. */
  var LEG_GRUPOS = [["tubo", "TUBULAÇÕES"], ["reg", "REGISTROS E VÁLVULAS"], ["cx", "CONEXÕES"], ["outro", "DEMAIS SÍMBOLOS"]];
  function grupoLeg(k) { return /^sis:|^linha/.test(k) ? "tubo" : /^(rg|rp|registro|hm)$/.test(k) ? "reg" : /^cx:/.test(k) ? "cx" : "outro"; }
  function siglaLeg(t) {
    var sg = [], d = txt(t).replace(/\s*\(([A-Z0-9ÇÃÕ]{1,5})\)/g, function (m0, x) { sg.push(x); return ""; }).replace(/\s+/g, " ").replace(/\s+([,/-])/g, " $1").trim();
    return { d: d, s: sg.join("/") };
  }
  function legLinhas(leg, h, w, AP0) {
    var LG = K2.legQuadro, wd = w - LG.colSimb - LG.colSigla - LG.folga * 2, por = {}, out = [];
    arr(leg).forEach(function (it) { var g = grupoLeg(it[0]); (por[g] = por[g] || []).push(it); });
    LEG_GRUPOS.forEach(function (g) {
      if (!por[g[0]]) return;
      out.push({ grupo: g[1], alt: h * LG.grupo });
      por[g[0]].forEach(function (it) { var q = siglaLeg(it[1]), ls = AP0.quebrar(q.d, h, wd); out.push({ k: it[0], ls: ls, s: q.s, alt: Math.max(LG.linhaMin, ls.length * h * K2.notaLinha + LG.folga * 2) }); });
    });
    return out;
  }
  function medirLegenda(leg, h, w, hTit) {
    var t = hTit * K2.tituloEntre + 1.5; if (!arr(leg).length) return t;
    t += h * K2.legQuadro.cab; legLinhas(leg, h, w, AP()).forEach(function (r) { t += r.alt; }); return t;
  }
  function desenharLegenda(D, leg, x0, y, w, h, hTit) {
    var AP0 = AP(), LG = K2.legQuadro, xS = x0 + LG.colSimb, xG = x0 + w - LG.colSigla, hc = h * LG.cab, hl = h * LG.letraCab, cortes = [];
    D.texto(x0, y + hTit * KI0(), "LEGENDA", hTit, { peso: 0.26 }); y += hTit * K2.tituloEntre + 1.5;
    if (!arr(leg).length) return y;
    var yIni = y;
    D.fundo(x0, y, w, hc, LG.corCab);
    D.texto(x0 + LG.colSimb / 2, y + hc / 2 + hl * 0.36, "SÍMBOLO", hl, { al: "C", peso: 0.2 });
    D.texto(xS + LG.folga, y + hc / 2 + hl * 0.36, "DESCRIÇÃO", hl, { peso: 0.2 });
    D.texto(xG + LG.colSigla / 2, y + hc / 2 + hl * 0.36, "SIGLA", hl, { al: "C", peso: 0.2 });
    y += hc; D.linha(x0, y, x0 + w, y, "HID-TABELA");
    legLinhas(leg, h, w, AP0).forEach(function (r) {
      if (r.grupo) {
        D.fundo(x0, y, w, r.alt, LG.corGrupo); D.texto(x0 + LG.folga, y + r.alt / 2 + h * LG.letraGrupo * 0.36, r.grupo, h * LG.letraGrupo, { peso: 0.22 });
        cortes.push([y, y + r.alt]); y += r.alt; D.linha(x0, y, x0 + w, y, "HID-COTA"); return;
      }
      simboloLeg(D, r.k, x0 + LG.colSimb / 2, y + r.alt / 2);
      r.ls.forEach(function (sl, q) { D.texto(xS + LG.folga, y + r.alt / 2 - (r.ls.length - 1) * h * K2.notaLinha / 2 + q * h * K2.notaLinha + h * 0.36, sl, h, {}); });
      if (r.s) D.texto(xG + LG.colSigla / 2, y + r.alt / 2 + h * 0.36, r.s, h, { al: "C", peso: 0.2 });
      y += r.alt; D.linha(x0, y, x0 + w, y, "HID-COTA");
    });
    /* moldura cheia + divisores de coluna interrompidos na faixa do grupo (a faixa atravessa o quadro inteiro, como na referência) */
    D.linha(x0, yIni, x0 + w, yIni, "HID-TABELA"); D.linha(x0, y, x0 + w, y, "HID-TABELA"); D.linha(x0, yIni, x0, y, "HID-TABELA"); D.linha(x0 + w, yIni, x0 + w, y, "HID-TABELA");
    [xS, xG].forEach(function (xd) { var a = yIni; cortes.forEach(function (c) { if (c[0] > a) D.linha(xd, a, xd, c[0], "HID-TABELA"); a = c[1]; }); if (y > a) D.linha(xd, a, xd, y, "HID-TABELA"); });
    return y;
  }
  /* 16/12/2026: a COR de cada tubulação está no quadro CORES × TIPOS DE SISTEMA (referência): a legenda de símbolos não repete as linhas de tubo */
  var LEG_TUBO = /^(sis:|linha(AF|AQ|ES|VE|AP)$)/;
  function filtraLeg(l) { return l.filter(function (q) { return legendaExiste(q[0]) && !LEG_TUBO.test(q[0]); }); }
  function simboloLeg(D, tipo, x, y) {
    var KI = HI().K;
    if (/^cx:/.test(tipo)) {
      var tc = tipo.slice(3), S2 = Math.SQRT1_2, pn = /^joelho/.test(tc) ? [[-1, 0], [0, 1]] : /^curva/.test(tc) ? [[-1, 0], [0, 1]] : /^te/.test(tc) ? [[-1, 0], [1, 0], [0, 1]] : /^juncao/.test(tc) ? [[-1, 0], [1, 0], [-S2, S2]] : [[1, 0]];
      if (/^curva_transposicao/.test(tc)) pn = [[1, 0]];
      var L0 = 2.6; pn.forEach(function (d) { D.linha(x, y, x + d[0] * L0, y + d[1] * L0, "HID-AF-TUBO"); });
      if (/^luva|^reducao|^cap|^curva_transposicao/.test(tc)) D.linha(x - L0, y, x + (/^cap/.test(tc) ? 0 : L0), y, "HID-AF-TUBO");
      simbCx(D, tc, x, y, pn, "#000"); return;
    }
    if (tipo === "rg" || tipo === "rp") {
      var r0 = KI.regC / 2; D.linha(x - 2.5, y, x - r0, y, "HID-AF-TUBO"); D.linha(x + r0, y, x + 2.5, y, "HID-AF-TUBO");
      D.poli([[x - r0, y - r0], [x + r0, y + r0], [x + r0, y - r0], [x - r0, y + r0]], "HID-SIMBOLO", true);
      D.linha(x, y, x, y - r0 * 1.8, "HID-SIMBOLO");
      if (tipo === "rp") D.circ(x, y - r0 * 2.3, r0 * 0.5, "HID-SIMBOLO"); else D.linha(x - r0 * 0.7, y - r0 * 1.8, x + r0 * 0.7, y - r0 * 1.8, "HID-SIMBOLO");
      return;
    }
    if (/^sis:/.test(tipo)) {   /* padrão: a linha na camada do sistema (cor, pena, traço) e a seta onde o padrão pede */
      var sk = tipo.slice(4), PD = PAD();
      D.linha(x - 2.5, y, x + 2.5, y, "HID-" + (CAMADA_SIS[sk] || "AF") + "-TUBO");
      if (PD && PD.temSeta(sk)) D.cheio([[x + 1.2, y], [x - 0.8, y + 0.8], [x - 0.8, y - 0.8]], "#000");
      return;
    }
    if (tipo === "linhaIND") D.linha(x - 2.5, y, x + 2.5, y, "HID-IND-TUBO");
    else if (tipo === "linhaGAS") D.linha(x - 2.5, y, x + 2.5, y, "HID-GAS-TUBO");
    else if (tipo === "linhaAQ") D.linha(x - 2.5, y, x + 2.5, y, "HID-AQ-TUBO");
    else if (tipo === "linhaAP") { D.linha(x - 2.5, y, x + 2.5, y, "HID-AP-TUBO"); D.cheio([[x + 1.2, y], [x - 0.8, y + 0.8], [x - 0.8, y - 0.8]], "#000"); }
    else if (tipo === "linhaIN") D.linha(x - 2.5, y, x + 2.5, y, "HID-IN-TUBO");
    else if (tipo === "hidrante") { D.circ(x, y, K2.rPrumada, "HID-SIMBOLO"); D.linha(x - K2.rPrumada, y, x + K2.rPrumada, y, "HID-SIMBOLO"); D.linha(x, y - K2.rPrumada, x, y + K2.rPrumada, "HID-SIMBOLO"); }
    else if (tipo === "extintor") D.ret(x - K2.rPrumada / 2, y - K2.rPrumada / 2, K2.rPrumada, K2.rPrumada, "HID-SIMBOLO");
    else if (tipo === "chuveiro") D.circ(x, y, K2.rPrumada / 2, "HID-SIMBOLO");
    else if (tipo === "cobertura") D.circ(x, y, K2.rPrumada * 1.4, "HID-IN-COBERTURA");
    else
    if (tipo === "linhaAF") D.linha(x - 2.5, y, x + 2.5, y, "HID-AF-TUBO");
    else if (tipo === "linhaES") { D.linha(x - 2.5, y, x + 2.5, y, "HID-ES-TUBO"); D.cheio([[x + 1.2, y], [x - 0.8, y + 0.8], [x - 0.8, y - 0.8]], "#000"); }
    else if (tipo === "linhaVE") D.linha(x - 2.5, y, x + 2.5, y, "HID-VE-TUBO");
    else if (tipo === "hm") {   /* HIDRÔMETRO: círculo com a letra H e os tocos do tubo (o MESMO símbolo da planta — HidHidrometro.glifoH) */
      var rh = KI.regC * 0.9;
      D.linha(x - 2.5, y, x - rh, y, "HID-AF-TUBO"); D.linha(x + rh, y, x + 2.5, y, "HID-AF-TUBO"); D.circ(x, y, rh, "HID-SIMBOLO");
      dep("HidHidrometro", "./hidhidrometro.js").glifoH(0, 0, rh).forEach(function (g) { D.linha(x + g[0], y + g[1], x + g[2], y + g[3], "HID-SIMBOLO"); });
    }
    else if (tipo === "registro") { D.linha(x - 1.2, y - 0.8, x + 1.2, y + 0.8, "HID-SIMBOLO"); D.linha(x - 1.2, y + 0.8, x + 1.2, y - 0.8, "HID-SIMBOLO"); D.linha(x - 1.2, y - 0.8, x - 1.2, y + 0.8, "HID-SIMBOLO"); D.linha(x + 1.2, y - 0.8, x + 1.2, y + 0.8, "HID-SIMBOLO"); }
    else if (tipo === "te") D.ponto(x, y, KI.rTe, "#000");
    else if (tipo === "joelho") D.circ(x, y, KI.rJoelho, "HID-SIMBOLO");
    else if (tipo === "ponto") D.circ(x, y, KI.rPonto, "HID-SIMBOLO");
    else if (tipo === "caixa") D.ret(x - KI.caixaL / 2, y - KI.caixaL / 2, KI.caixaL, KI.caixaL, "HID-SIMBOLO");
    else if (tipo === "balao") D.circ(x, y, KI.rBalaoMin * 0.8, "HID-SIMBOLO");
    else if (tipo === "cota") { D.linha(x - 2.5, y, x + 2.5, y, "HID-COTA"); D.linha(x - 2.5 - 0.7, y + 0.7, x - 2.5 + 0.7, y - 0.7, "HID-SIMBOLO"); D.linha(x + 2.5 - 0.7, y + 0.7, x + 2.5 + 0.7, y - 0.7, "HID-SIMBOLO"); [-2.5, 2.5].forEach(function (d) { D.linha(x + d, y - 1.5, x + d, y + 1.5, "HID-COTA"); }); }
  }
  /* O QUE FALTA CONFIRMAR (dado que o cálculo não teve: chuva da cidade, pressão da rede…), em português e sem repetir. Não vai na folha: aparece na janela Gerar pranchas e no memorial */
  function listaConfirmar(r) {
    var M = MEM(), out = [], vistos = {};
    function humano(x) { var y = M.chaveHumana ? M.chaveHumana(M.limpaFonte ? M.limpaFonte(x) : x) : x; y = (M.rotuloTema && M.rotuloTema(y)) || y; /* nunca o id interno do modelo/trecho na prancha ("trecho ambsbac-parede-es-2"): lowercase com 2+ hífens */
      return txt(y).replace(/\b[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\b/g, "do modelo").replace(/\s+/g, " ").trim(); }
    arr(r && r.pendencias).forEach(function (p) {
      var cru = p.motivo || p.texto || p.chave; var t = humano(M.textoPendencia ? M.textoPendencia(cru) : cru); if (!t || vistos[t]) return;
      vistos[t] = 1; out.push(t);
    });
    var A = AN(), pts = A ? A.pontosUtilizacao(r) : [];
    if (A && A.nadaVerificado(pts)) out.push("Pressão nos pontos de água: não calculada em nenhum dos " + pts.length + " pontos (confira se a rede liga cada ponto à caixa d'água ou à rede pública). O quadro de pressões não sai nas pranchas.");
    return out;
  }
  /* 23/12/2026, decisão do RT da RA: erro e verificação do CÁLCULO não vão escritos na prancha. 26/12/2026, o Rogério ("menos é mais"): o que falta confirmar também sai da
     folha (fica na janela Gerar pranchas e no memorial). Na folha fica SÓ a trava de segurança do resultado de TESTE. */
  function pendTextos(r) {
    return r && r.fixture ? [{ t: "TABELAS DE TESTE - NÃO É NORMA. PRANCHA NÃO PODE SER EMITIDA.", cor: K2.vermelho }] : [];
  }
  function notasDe(c) {
    var r = c.r, out = [];
    out.push({ titulo: "NOTAS GERAIS", numerar: true, itens: [
      "Diâmetros nominais (DN) em mm; cotas, alturas e níveis em m, medidos do piso acabado do pavimento.",
      "O isométrico não tem escala: vale a cota. A planta tem a escala indicada em cada vista.",
      "Os DN, vazões e declividades são os do dimensionamento (resultado do cálculo); conferir antes de executar.",
      "Conferir em obra as cotas e o compatibilizado com os projetos de arquitetura, estrutura e elétrico antes de furar ou cortar elemento estrutural.",
      "Declividade do esgoto indicada em cada trecho (i); nunca executar com declividade menor que a indicada. Onde aparece \"i ≥ X% (modelo Y%: corrigir)\", vale a mínima X%.",
      "Os detalhes mostram a peça do modelo; vale a medida da ficha do fabricante escolhido."
    ].concat(arr(r && r.dnAdotadoTexto), arr(c.cfg && c.cfg.notasExtra)) });
    /* Casa 487 (F9): uma linha por norma (as edições e os tipos de fonte juntos), sem a observação interna da tabela entre parênteses e sem o fluido industrial (o projeto não tem) */
    var gN = {}, ordN = [];
    arr(r && r.normas).forEach(function (q) {
      /* 27/12/2026 (Rogério): na folha, só o nome e o ano da NORMA. "Fonte primária/secundária" e a tabela interna do programa ("Programa de necessidades hidráulico") são anotação nossa: ficam no memorial */
      var b0 = String(q.norma || q.titulo || q.chave || ""); if (!/\b(ABNT|NBR|NR|ISO|NFPA|ASTM|DIN|EN)\b/.test(b0)) return;
      var g = gN[b0]; if (!g) { g = gN[b0] = { eds: [] }; ordN.push(b0); }
      var ed = String(q.edicao || "").split(" (")[0].replace(/^vários?$/i, "").trim();
      if (/^\d/.test(ed) && g.eds.indexOf(ed) < 0) g.eds.push(ed);   /* só edição de verdade (ano); "critério de projetista", "Manual Técnico…" e as observações ficam de fora */

    });
    var uniq = ordN.map(function (b0) { var g = gN[b0]; return b0 + (g.eds.length && !/:\d{4}/.test(b0) ? " (" + g.eds.join(" e ") + ")" : ""); });
    out.push({ titulo: "NORMAS USADAS NO CÁLCULO", itens: uniq.length ? uniq : [{ t: "Nenhuma tabela de norma carregada no cálculo.", cor: K2.vermelho }] });
    var pend = pendTextos(r, null);
    if (pend.length) out.push({ titulo: "ITENS A CONFIRMAR", itens: pend, cor: K2.vermelho });
    return out;
  }
  /* NOMES DE PRUMADA (F5, 01/12/2026): a legenda e as convenções citam SÓ os prefixos que o projeto tem (o HidPrumadas gera AF-n coluna, SR-n sub-ramal, AQ-n, TQ-n, TV-n, AP-n) */
  var NOMES_PRUM = [["AF", "AF-n coluna de água fria", "Coluna de AF (AF-n)"], ["SR", "SR-n sub-ramal de água fria", "sub-ramal (SR-n)"], ["AQ", "AQ-n coluna de água quente", "coluna de AQ (AQ-n)"],
    ["TQ", "TQ-n tubo de queda", "tubo de queda (TQ-n)"], ["TV", "TV-n coluna de ventilação", "coluna de ventilação (TV-n)"], ["AP", "AP-n condutor de águas pluviais", "condutor pluvial (AP-n)"]];
  function prefixosPrum() { var e = EXISTE; return NOMES_PRUM.filter(function (q) { return !e || e.prum[q[0]]; }); }
  function textoBalao() {
    var l = prefixosPrum().map(function (q) { return q[2]; });
    if (!l.length) return "Coluna de AF (AF-n) / sub-ramal (SR-n) / tubo de queda (TQ-n)";
    var s = l.join(" / "); return s.charAt(0).toUpperCase() + s.slice(1);
  }
  /* ⚠ TABELA "SÍMBOLOS × CONTEÚDO" da prancha de referência (17/12/2026): o balão de coluna, as siglas de prumada QUE O PROJETO TEM (as mesmas da planta),
     a seta de DN/escoamento e o código de acessório xn — o símbolo desenhado na coluna da direita, como na folha */
  function simbLegenda(D, tipo, cx, cy, ah, h) {
    if (tipo === "coluna") { var rr = Math.min(K2.balaoCol.r * 0.7, ah / 2 - 0.4), hh = Math.max(1.8, h * 0.8); D.circ(cx, cy, rr, "HID-TITULO-FINO"); D.linha(cx - rr, cy, cx + rr, cy, "HID-TITULO-FINO"); D.texto(cx, cy - 0.6, "Coluna", hh, { al: "C" }); D.texto(cx, cy + 0.6 + hh * 0.72, "øDN", hh, { al: "C" }); return; }
    if (tipo === "xn") { var r2 = Math.min(2.8, ah / 2 - 0.3); D.circ(cx, cy, r2, "HID-TITULO-FINO"); D.texto(cx, cy + h * 0.3, "xn", Math.max(1.8, h * 0.8), { al: "C" }); return; }
    if (tipo === "seta") { var L2 = 6, hs = Math.max(1.8, h * 0.7); D.texto(cx, cy - 0.5, "Material / øDN", hs, { al: "C" }); D.linha(cx - L2, cy + 1.2, cx + L2, cy + 1.2, "HID-TITULO-FINO"); D.cheio([[cx + L2, cy + 1.2], [cx + L2 - 1.6, cy + 0.6], [cx + L2 - 1.6, cy + 1.8]], "#000"); }
  }
  function linhasSimbolos() {
    var out = [["Tubulações verticais (coluna, tubo de queda, ventilação): nome em cima, diâmetro embaixo. A coluna que desvia guarda o nome" + (EXISTE && EXISTE.mudaDN ? "; a que muda de diâmetro traz os dois, de cima para baixo (ø50/40)" : "") + ".", "", null, "coluna"]];
    prefixosPrum().forEach(function (q) { var d = String(q[1]).replace(/^\S+\s+/, ""); out.push([d.charAt(0).toUpperCase() + d.slice(1) + " (n = número da coluna)", q[0] + "-n"]); });
    out.push(["DN, sentido do escoamento e material do tubo", "", null, "seta"]);
    out.push(["Código de acessório do isométrico: x = sistema (F = água fria, Q = água quente, E = esgoto, ventilação e pluvial); n = número", "", null, "xn"]);
    return out;
  }
  function convencoesDe() {
    var e = EXISTE, sis = [["agua_fria", "AF água fria"], ["agua_quente", "AQ água quente"], ["esgoto", "ES esgoto"], ["ventilacao", "VE ventilação"], ["pluvial", "AP águas pluviais"]];
    var l1 = sis.filter(function (q) { return !e || e.sis[q[0]]; }).map(function (q) { return q[1]; });
    var out = [];   /* a lista de sistemas (AF, AQ, ES…) está no quadro de cores; aqui só as siglas */
    void l1;
    var pr = prefixosPrum().map(function (q) { return q[1]; });
    if (pr.length) out.push(pr.join(" · "));
    out.push("CS caixa sifonada · CI caixa de inspeção · CG caixa de gordura");
    return out.concat(CONVENCOES_FIXAS);
  }
  var CONVENCOES_FIXAS = [
    "RG registro de gaveta · RP registro de pressão · RE registro de esfera · VR válvula de retenção · VD válvula de descarga",
    "ø diâmetro nominal (mm) · i declividade (%) · +0,60 altura do piso acabado (m)"];
  /* LEGENDA - PONTOS HIDRÁULICOS: as linhas (peça, sigla) SÓ das peças que existem no modelo; a sigla vem dos mesmos lugares dos rótulos da folha
     (nomeAparelhoFn = tabela de alturas do kit; rotuloPeca/siglaPeca = caixas e ralos; a sigla do registro = a da planta) */
  function linhasLegendaPontos(modelo, rede, nomeAp) {
    var LT = K2.legTab, tem = {}, NV = NIV();
    arr(modelo && modelo.estado && modelo.estado.familias).forEach(function (f) { var sg = nomeAp(f.id); if (sg) tem[sg] = 1; });
    arr(rede && rede.acessorios).forEach(function (a) { var sg = LT.acess[a.acessorio]; if (sg) tem[sg] = 1; });
    arr(rede && rede.pecas).forEach(function (k) { var sg = NV && NV.siglaPeca ? NV.siglaPeca(k.peca) : null; if (sg) tem[sg] = 1; });
    return LT.pecas.filter(function (r) { return tem[r[0]]; }).map(function (r) { return [r[1], r[0]]; });
  }
  function alturaLinhaTab(AP0, nome, h, w) { var LT = K2.legTab, ls = AP0.quebrar(nome, h, w - LT.colSigla - LT.folga * 2); return Math.max(h * LT.linha, ls.length * h * K2.notaLinha + LT.folga); }
  function altSimb(r) { return r && r[3] ? (K2.simbLeg.alt[r[3]] || 0) : 0; }   /* a linha que leva SÍMBOLO desenhado (balão de coluna, seta, xn) tem altura mínima */
  function medirTabela(AP0, b, h, w, hTit) {
    var tot = hTit * K2.tituloEntre + 1.5 + h * K2.legTab.linha;
    b.tabela.forEach(function (r) { tot += Math.max(alturaLinhaTab(AP0, r[0], h, w), altSimb(r)); });
    return tot + K2.blocoEntre;
  }
  /* desenha o título, o cabeçalho cinza e as linhas zebradas (estilo do quadro de materiais); devolve o y seguinte */
  function desenharTabela(D, AP0, b, x0, y, w, h, hTit) {
    var LT = K2.legTab, hc = h * LT.linha, xs = x0 + w - LT.colSigla;
    D.texto(x0, y + hTit * KI0(), b.titulo, hTit, { peso: 0.26 }); y += hTit * K2.tituloEntre + 1.5;
    D.fundo(x0, y, w, hc, LT.corCab);
    var cab = b.cab || LT.cab;
    D.texto(x0 + LT.folga, y + hc / 2 + h * 0.36, cab[0], h, { peso: 0.2 }); D.texto(xs + LT.colSigla / 2, y + hc / 2 + h * 0.36, cab[1], h, { al: "C", peso: 0.2 });
    var yIni = y; y += hc; D.linha(x0, y, x0 + w, y, "HID-TABELA");   /* faltava a linha entre o cabeçalho e a 1ª linha (as outras todas têm) */
    b.tabela.forEach(function (r, i) {
      var ls = AP0.quebrar(r[0], h, w - LT.colSigla - LT.folga * 2), ah = Math.max(alturaLinhaTab(AP0, r[0], h, w), altSimb(r));
      if (i % 2 === 0) D.fundo(x0, y, w, ah, LT.corZebra);
      ls.forEach(function (sl, q) { D.texto(x0 + LT.folga, y + ah / 2 - (ls.length - 1) * h * K2.notaLinha / 2 + q * h * K2.notaLinha + h * 0.36, sl, h, {}); });
      if (r[2]) { var am = K2.coresSis.amostra, aw = Math.min(am[0], LT.colSigla - 2); D.fundo(xs + (LT.colSigla - aw) / 2, y + (ah - am[1]) / 2, aw, am[1], r[2]); D.add('<rect x="' + n(xs + (LT.colSigla - aw) / 2) + '" y="' + n(y + (ah - am[1]) / 2) + '" width="' + n(aw) + '" height="' + n(am[1]) + '" fill="none" stroke="#000" stroke-width="0.17" data-cor-sis="' + r[2] + '"/>'); }   /* amostra CHEIA da cor, contorno 0,17 mm (referência) */
      else if (r[3]) simbLegenda(D, r[3], xs + LT.colSigla / 2, y + ah / 2, ah, h);
      else D.texto(xs + LT.colSigla / 2, y + ah / 2 + h * 0.36, r[1], h, { al: "C", peso: 0.2 });
      y += ah; D.linha(x0, y, x0 + w, y, "HID-COTA");
    });
    D.linha(x0, yIni, x0, y, "HID-TABELA"); D.linha(x0 + w, yIni, x0 + w, y, "HID-TABELA"); D.linha(xs, yIni, xs, y, "HID-TABELA"); D.linha(x0, yIni, x0 + w, yIni, "HID-TABELA");
    return y + K2.blocoEntre;
  }
  /* a altura que a coluna precisa com a letra h (legenda + blocos) */
  function medirColuna(leg, blocos, h, wmax, hLegTit) {
    var AP0 = AP(), tot = hLegTit * K2.tituloEntre + 1.5;
    tot = medirLegenda(leg, h, wmax, hLegTit) + K2.blocoEntre;
    blocos.forEach(function (b) {
      if (b.tabela) { tot += medirTabela(AP0, b, h, wmax, hLegTit); return; }
      tot += hLegTit * K2.tituloEntre + 1.5;
      b.itens.forEach(function (it, i) { var t = it && typeof it === "object" ? it.t : it, pre = b.numerar ? (i + 1) + "- " : "- "; tot += AP0.quebrar(t, h, wmax - larg(pre, h)).length * h * K2.notaLinha + K2.notaEntre; });
      tot += K2.blocoEntre;
    });
    return tot;
  }
  /* o que fica na coluna e o que vai para a folha de NOTAS GERAIS (sai primeiro: normas, notas, convenções, pendências) */
  function planejarColuna(geo, blocos, r, temQr) {
    var T = AP().estilo().T, col = geo.coluna, car = geo.carimbo, wmax = col.w - 7, leg = legendaItens(r), hLegTit = T.quadro * K2.tituloQuadro;
    var disp = (car.y - 3) - (col.y + 4) - (temQr ? K2.qr + K2.qrTexto * 2 + K2.blocoEntre : 0);
    var ficam = blocos.slice(), saem = [], ordemSai = ["NORMAS USADAS NO CÁLCULO", "NOTAS GERAIS", "CONVENÇÕES", K2.legTab.titulo, K2.simbLeg.titulo, "OBSERVAÇÕES", K2.coresSis.titulo, "ITENS A CONFIRMAR"];
    /* ⚠ 17/12/2026: as tabelas da prancha de referência (SÍMBOLOS, OBSERVAÇÕES, CORES) foram feitas para a coluna da A1; na A3 do banheiro elas
       empurravam as PRESSÕES (resultado do cálculo) para fora do papel. Saem para a folha de NOTAS antes das pendências; CORES por último (sem
       ela não se lê a cor do desenho) */
    var hs = [T.nota, T.nota * 0.92, T.nota * 0.84, T.minimo];
    function cabe(lista, extra) { for (var i = 0; i < hs.length; i++) if (medirColuna(leg, lista.concat(extra || []), hs[i], wmax, hLegTit) <= disp) return hs[i]; return null; }
    var aviso = { titulo: "VER FOLHA DE NOTAS", itens: [{ t: "-" }] }, h = cabe(ficam);
    for (var k = 0; h == null && k < ordemSai.length; k++) {
      var ix = -1; ficam.forEach(function (b, i) { if (b.titulo === ordemSai[k]) ix = i; });
      if (ix < 0) continue;
      saem.push(ficam.splice(ix, 1)[0]);
      h = cabe(ficam, [aviso]);
    }
    return { leg: leg, ficam: ficam, saem: saem, h: h == null ? T.minimo : h, coube: h != null, disp: disp };
  }
  /* ⚠ COLUNA ENXUTA (15/12/2026, o Rogério: "a prancha repete tudo, menos é mais; quero cara de programa que está no mercado há muito tempo").
     O sobrado de prova saiu com 26 folhas e TODAS traziam a mesma coluna (legenda, pontos hidráulicos, convenções, notas, normas): ~25 % do papel
     repetido. Padrão de escritório: o texto geral sai UMA vez (1ª folha ou folha de notas) e as outras remetem a ela.
     Da 2ª folha em diante ficam a LEGENDA de símbolos e os ITENS A CONFIRMAR da própria folha; a tabela de pontos só nas folhas de desenho
     (planta, corte, isométrico), nunca em quadro, detalhes, esquema ou notas. A folha de referência é a de NOTAS se existir, senão a 1ª. */
  var TIT_PRESSOES = "PRESSÕES NOS PONTOS (kPa)", COLUNA_SO_PRIMEIRA = ["NORMAS USADAS NO CÁLCULO", "NOTAS GERAIS", "CONVENÇÕES", TIT_PRESSOES];
  /* a altura da letra em que os blocos de notas cabem sozinhos na faixa (com os itens a confirmar da folha); null = não cabem */
  function alturaNotasColuna(geo, saem, r, def, temQr) {
    var T = AP().estilo().T, disp = (geo.carimbo.y - 3) - (geo.coluna.y + 4) - (temQr ? K2.qr + K2.qrTexto * 2 + K2.blocoEntre : 0), its = pendTextos(r, def), hLegTit = T.quadro * K2.tituloQuadro;
    var lista = saem.concat(its.length ? [{ titulo: "ITENS A CONFIRMAR", itens: its }] : []), hs = [T.nota, T.nota * 0.92, T.nota * 0.84, T.minimo];
    for (var i = 0; i < hs.length; i++) if (medirColuna([], lista, hs[i], geo.coluna.w - 7, hLegTit) <= disp) return hs[i];
    return null;
  }
  /* ⚠ AS NOTAS NÃO ABREM FOLHA QUANDO HÁ FAIXA LIVRE (27/12/2026, o Rogério: a prancha de UM banheiro saía com 14 folhas A3, as duas últimas só de notas, a última com uma tabela no alto e o resto em
     branco). Antes, ou o texto inteiro cabia na faixa de uma folha de quadro/esquema, ou abria folha própria. Agora os blocos se repartem, INTEIROS e com uma letra só, pelas células livres dos detalhes
     e pelas faixas acima do carimbo das folhas que não são de desenho. A remissão de cada folha cita onde cada bloco está (mapaNotas). O que não couber em lugar nenhum volta em `resto`. */
  var FOLHA_COM_FAIXA = /^(esqquadro|quadro|esquema|detalhes|redeExterna|pressoes|corte-sanitario|reservatorio)$/;
  function vagasDeNotas(defs, geo, r, temQr) {
    var T = AP().estilo().T, a = geo.area, out = [];
    defs.forEach(function (df, i) {
      if (i === 0 || df.geo || df.usaColuna || !FOLHA_COM_FAIXA.test(txt(df.tipo))) return;
      if (df.tipo === "detalhes") {
        /* as células que sobraram na grade da página; na página da peça real a grade é outra e a sobra é a faixa ao lado do último painel da última linha */
        var lay = layoutDetalhes(geo, r), pgD = arr(lay.paginas[df.parte || 0]), ult = pgD[pgD.length - 1];
        if (ult) {
          var fimL = ult.x + ult.w, fimP = ult.y + ult.h, wL = (a.w - 8) - fimL, hR0 = a.h - 4 - fimP;   // hid:ok as margens da grade de folhaDetalhes (mm de papel)
          if (wL > 40) out.push({ df: df, rect: { x: a.x + 6 + fimL, y: a.y + 4 + ult.y, w: Math.min(wL - 6, K2.detalhe.notasLarg), h: ult.h - 6 } });   // hid:ok recuo do texto na célula (mm de papel)
          if (hR0 > 40) out.push({ df: df, rect: { x: a.x + 6, y: a.y + 4 + fimP, w: Math.min(a.w - 14, K2.detalhe.notasLarg), h: hR0 - 6 } });   // hid:ok recuo do texto na célula (mm de papel)
        }
      }
      var its = pendTextos(r, df), pe = [{ titulo: "", itens: [remissaoDaFaixa(["00", "00", "00", "00"])] }];   /* o pé da faixa: onde está a legenda e onde estão as outras notas */
      out.push({ df: df, faixa: true, fixo: (its.length ? [{ titulo: "ITENS A CONFIRMAR", itens: its }] : []).concat(pe), w: geo.coluna.w - 7, h: (geo.carimbo.y - 3) - (geo.coluna.y + 4) - (temQr ? K2.qr + K2.qrTexto * 2 + K2.blocoEntre : 0) });   // hid:ok as margens de colunaLegenda (mm de papel)
    });
    return out;
  }
  function distribuirNotas(defs, saem, geo, r, temQr) {
    var T = AP().estilo().T, hTit = T.quadro * K2.tituloQuadro, vagas = vagasDeNotas(defs, geo, r, temQr), esc = escadaNotas(T), melhor = null;
    for (var k = 0; k < esc.length; k++) {
      var resto = saem.slice(), usos = [];
      vagas.forEach(function (v) {
        var lista = arr(v.fixo).slice(), ficou = [], w = v.faixa ? v.w : v.rect.w, h = v.faixa ? v.h : v.rect.h;
        resto = resto.filter(function (b) { if (medirColuna([], lista.concat([b]), esc[k], w, hTit) > h) return true; lista.push(b); ficou.push(b); return false; });
        if (ficou.length) usos.push({ vaga: v, blocos: ficou });
      });
      if (!melhor || resto.length < melhor.resto.length) melhor = { usos: usos, resto: resto, h: esc[k] };
      if (!resto.length) break;
    }
    return melhor;
  }
  /* "HID-05, HID-06 E HID-07" (com a letra minúscula da frase) */
  function listaFolhas(nfs) { return tituloRemissao(nfs).replace(/^VER FOLHAS? /, "").replace(/ E /, " e ").replace(/ A /, " a "); }
  function remissaoDaFaixa(nfs) { return "Legenda: folha " + nfs[0] + "." + (nfs.length > 1 ? " Demais notas: folha" + (nfs.length > 2 ? "s " : " ") + listaFolhas(nfs.slice(1)) + "." : ""); }
  function colunaEnxuta(plano, i, def) {
    if (def && def.notasNaColuna) return { leg: null, ficam: arr(def.notasBlocos || plano.saem).concat([{ titulo: "ITENS A CONFIRMAR", itens: [], cor: K2.vermelho }]), saem: [], h: def.notasNaColuna };
    if (i === 0 || !plano || (def && def.tipo === "notas")) return plano;
    var desenho = !def || /^(planta|cortes|incendio|tratamento|ambientes|iso|perspectiva|isoprancha|mosaico|reservatorio)/.test(txt(def.tipo)), tira = COLUNA_SO_PRIMEIRA.concat(desenho ? [] : [K2.legTab.titulo]);
    var o = {}; for (var k in plano) if (Object.prototype.hasOwnProperty.call(plano, k)) o[k] = plano[k];
    if (def && /^(corte-sanitario|reservatorio)$/.test(txt(def.tipo))) o.leg = null;   /* a peça sai em escala, com o nome escrito: a tabela de símbolos unifilares não serve a este desenho */
    o.ficam = arr(plano.ficam).filter(function (b) { return tira.indexOf(b.titulo) < 0; });
    o.saem = arr(plano.saem).concat(arr(plano.ficam).filter(function (b) { return COLUNA_SO_PRIMEIRA.indexOf(b.titulo) >= 0; }));
    return o;
  }
  /* o título da remissão para as folhas citadas (ordem crescente): 2 -> "HID-08 E HID-09"; 3+ seguidas -> "HID-08 A HID-14"; o resto -> "HID-01, HID-08 E HID-09" */
  function tituloRemissao(nfs) {
    if (nfs.length < 2) return "VER FOLHA " + nfs[0];
    var nn = nfs.map(function (q) { return +(/(\d+)$/.exec(q) || [0, -9])[1]; }), seguidas = nn.every(function (v, i) { return i === 0 || v === nn[i - 1] + 1; });
    if (nfs.length >= 3 && seguidas) return "VER FOLHAS " + nfs[0] + " A " + nfs[nfs.length - 1];
    return "VER FOLHAS " + nfs.slice(0, -1).join(", ") + " E " + nfs[nfs.length - 1];
  }
  /* ⚠ 18/12/2026 (revisor): com 2+ folhas de notas (A3) cada bloco é citado na folha ONDE ESTÁ (opc.mapaNotas: título -> número, montado das folhas de notas já feitas); o bloco que ficou na coluna da 1ª folha
     (opc.titulosFicam = plano.ficam, só COLUNA_SO_PRIMEIRA) é citado na folha de referência. Com uma folha de notas só (mapaNotas nulo) o texto é o de sempre, byte a byte. */
  function blocoRemissao(saem, opc) {
    var mp = opc.mapaNotas, grupos = [], gi = {};
    /* ⚠ 26/12/2026: com uma folha de notas só, o bloco que COUBE na 1ª folha (CONVENÇÕES, depois que os itens a confirmar saíram da coluna) era citado na folha de notas, onde ele não está */
    if (!mp && opc.folhaRef !== opc.folhaNotas && saem.some(function (q) { return arr(opc.titulosFicam).indexOf(q.titulo) >= 0; })) mp = {};
    if (mp) saem.forEach(function (b) { var nf = mp[b.titulo] || (opc.titulosFicam && opc.titulosFicam.indexOf(b.titulo) >= 0 ? opc.folhaRef : opc.folhaNotas); if (gi[nf] == null) { gi[nf] = grupos.length; grupos.push({ nf: nf, ts: [] }); } grupos[gi[nf]].ts.push(b.titulo); });
    grupos.sort(function (x, y) { return (+(/(\d+)$/.exec(x.nf) || [0, 0])[1]) - (+(/(\d+)$/.exec(y.nf) || [0, 0])[1]); });
    var vermelho = saem.some(function (b) { return b.titulo === "ITENS A CONFIRMAR"; }) ? K2.vermelho : null;
    if (mp && grupos.length > 1) return { titulo: tituloRemissao(grupos.map(function (g0) { return g0.nf; })), itens: [{ t: grupos.map(function (g0) { return g0.ts.join(", ") + ": na folha " + g0.nf; }).join("; ") + ".", cor: vermelho }] };
    var nf1 = mp && grupos.length ? grupos[0].nf : opc.folhaNotas;
    return { titulo: "VER FOLHA " + nf1, itens: [{ t: saem.map(function (b) { return b.titulo; }).join(", ") + ": na folha " + nf1 + ".", cor: vermelho }] };
  }
  function desenharQrColuna(D, g, opc) {
    var col = g.coluna, car = g.carimbo;
    if (opc.qr) {
      var yq = car.y - 3 - K2.qr - K2.qrTexto * 1.6, xq = col.x + (col.w - K2.qr) / 2;
      if (desenharQr(D, opc.qr, xq, yq, K2.qr)) {
        D.texto(col.x + col.w / 2, yq - K2.qrTexto * 0.5, K2.qrRot + " (aponte a câmera)", K2.qrTexto, { al: "C", peso: 0.16 });
        /* folha de ambiente: o rótulo do que o QR abre vai EMBAIXO do QR (a folga entre o QR e o carimbo) */
        if (opc.qrAmb) D.texto(col.x + col.w / 2, yq + K2.qr + K2.qrTexto * 1.1, rotuloQrAmb(opc.qrAmb, K2.qrTexto, col.w - 2 * K2.qrTexto), K2.qrTexto, { al: "C", peso: 0.16 });
      }
    }
  }
  function colunaLegenda(D, g, plano, opc) {
    if (opc.folhaDef && opc.folhaDef.usaColuna) { pedeColuna(D, g, opc, true); return true; }
    var col = g.coluna, car = g.carimbo, T = D.E.T, x0 = col.x + 4, wmax = col.w - 7, yMin = col.y + 4, yMax = car.y - 3 - (opc.qr ? K2.qr + K2.qrTexto * 2 + K2.blocoEntre : 0), AP0 = AP();
    D.linha(col.x, col.y, col.x, car.y, "HID-MOLDURA");
    var leg = plano.leg, hLegTit = T.quadro * K2.tituloQuadro, h = plano.h;
    var y = yMin;
    if (leg) { y = desenharLegenda(D, leg, x0, y, wmax, h, hLegTit); y += K2.blocoEntre; }
    var blocos = plano.ficam.map(function (b0) {
      if (b0.titulo !== "ITENS A CONFIRMAR" || !opc.folhaDef) return b0;
      var its = opc.primeira ? b0.itens : pendTextos(opc.r, opc.folhaDef);
      return its.length ? { titulo: b0.titulo, itens: its, cor: b0.cor } : null;
    }).filter(Boolean);
    if (!opc.folhaNotas) opc.folhaNotas = opc.folhaRef;   /* sem folha de NOTAS: as notas ficam na 1ª folha (coluna enxuta) */
    if (plano.saem.length) blocos.push(blocoRemissao(plano.saem, opc));
    y = desenharBlocos(D, AP0, blocos, x0, y, wmax, h, hLegTit, yMax);
    /* faixa com parte das notas: o pé diz onde está a legenda e onde estão as outras */
    if (opc.folhaDef && opc.folhaDef.notasBlocos) AP0.quebrar(remissaoDaFaixa([opc.folhaRef].concat(arr(opc.folhasNotas).filter(function (q) { return q !== opc.numero; }))), h, wmax).forEach(function (s) { D.texto(x0, y + h * KI0(), s, h, {}); y += h * K2.notaLinha; });
    if (opc.qr) desenharQrColuna(D, g, opc);
    return y <= yMax + 0.5;
  }
  /* os blocos de notas (listas e tabelas) um embaixo do outro, na coluna ou numa célula livre da folha; devolve o y de baixo */
  function desenharBlocos(D, AP0, blocos, x0, y, wmax, h, hLegTit, yMax) {
    blocos.forEach(function (b) {
      if (b.tabela) { y = desenharTabela(D, AP0, b, x0, y, wmax, h, hLegTit); return; }
      D.texto(x0, y + hLegTit * KI0(), b.titulo, hLegTit, { peso: 0.26, cor: b.cor });
      y += hLegTit * K2.tituloEntre + 1.5;
      b.itens.forEach(function (it, i) {
        var o = it && typeof it === "object" ? it : { t: txt(it) }, pre = b.numerar ? (i + 1) + "- " : "- ", rec = larg(pre, h);
        D.texto(x0, y + h * KI0(), pre, h, { cor: o.cor || b.cor });
        AP0.quebrar(o.t, h, wmax - rec).forEach(function (s) { if (y + h < yMax + 0.5) D.texto(x0 + rec, y + h * KI0(), s, h, { cor: o.cor || b.cor }); y += h * K2.notaLinha; });
        y += K2.notaEntre;
      });
      y += K2.blocoEntre;
    });
    return y;
  }
  /* ⚠ A FAIXA ACIMA DO CARIMBO É DE DESENHO (folha-modelo aprovada em 23/12/2026: "a organização tem que sair assim"). A legenda completa repetida em toda folha tomava 1/3 do
     papel. Ela sai UMA vez, na 1ª folha; da 2ª em diante a faixa recebe as tabelas do ambiente, os detalhes típicos ou mais um isométrico. No pé dela ficam só a
     remissão à folha da legenda e os ITENS A CONFIRMAR daquela folha (pendência nunca some). rectColuna devolve o que sobra para o desenho. */
  function pedeColuna(D, g, opc, desenha) {
    var col = g.coluna, car = g.carimbo, T = AP().estilo().T, h = T.nota, wmax = col.w - 7, x0 = col.x + 4, linhas = [];
    var refs = [opc.folhaRef]; if (opc.folhaNotas && opc.folhaNotas !== opc.folhaRef) refs.push(opc.folhaNotas);
    var its = pendTextos(opc.r, opc.folhaDef);
    if (its.length) { linhas.push({ t: "ITENS A CONFIRMAR", cor: K2.vermelho }); its.forEach(function (it) { AP().quebrar("- " + txt(it && typeof it === "object" ? it.t : it), h, wmax).forEach(function (q) { linhas.push({ t: q, cor: K2.vermelho }); }); }); }
    AP().quebrar("Legenda, cores, símbolos, notas e normas: folha" + (refs.length > 1 ? "s " : " ") + (arr(opc.folhasNotas).length && opc.folhasNotas.indexOf(opc.folhaRef) < 0 ? listaFolhas([opc.folhaRef].concat(opc.folhasNotas)) : refs.join(" e ")) + ".", h, wmax).forEach(function (q) { linhas.push({ t: q }); });
    var hQr = opc.qr ? K2.qr + K2.qrTexto * 2 + K2.blocoEntre : 0, alt = linhas.length * h * K2.notaLinha + hQr + 5;
    if (desenha) {
      var y = car.y - alt + 2;
      linhas.forEach(function (q) { D.texto(x0, y + h * KI0(), q.t, h, { cor: q.cor }); y += h * K2.notaLinha; });
      if (opc.qr) desenharQrColuna(D, g, opc);
    }
    return alt;
  }
  function rectColuna(g, opc) { var alt = pedeColuna(null, g, opc, false), y = g.area.y; return g.semColuna ? null : { x: g.coluna.x + 3, y: y, w: g.coluna.w - 6, h: g.carimbo.y - alt - 2 - y }; }
  function KI0() { return HI().K.base; }

  /* hid:fisica-fim */
  /* ------------------------------------------------------------ ISOMÉTRICOS (PRANCHA ÚNICA) — 15/11/2026
   * Referência do Rogério: a prancha "PROJETO HIDROSSANITÁRIO" com vários isométricos arrumados, cada um com o NÚMERO num círculo à esquerda do
   * título e o TÍTULO embaixo da vista, com uma linha. Uma folha grande (A0; A1 se a pessoa escolher) por pavimento: 1 "ISO - GERAL" (a rede toda do
   * pavimento, na metade de cima à esquerda), "AF - <AMBIENTE>" e "ES - <AMBIENTE>" em grade e, por último, "CAIXA D'ÁGUA". Passou da folha, abre a seguinte. */
  /* a grade de células (mm de papel) da área útil: o GERAL ocupa geral x geral células no canto superior esquerdo da primeira folha */
  function gradeIsos(a, primeira) {
    var K = K2.isos, cw = (a.w - (K.colunas - 1) * K.gap) / K.colunas, ch = (a.h - (K.linhas - 1) * K.gap) / K.linhas, cel = [], q, r;
    function rect(q0, r0, nq, nr) { return { x: a.x + q0 * (cw + K.gap), y: a.y + r0 * (ch + K.gap), w: nq * cw + (nq - 1) * K.gap, h: nr * ch + (nr - 1) * K.gap }; }
    for (r = 0; r < K.linhas; r++) for (q = 0; q < K.colunas; q++) { if (primeira && q < K.geral && r < K.geral) continue; cel.push(rect(q, r, 1, 1)); }
    return { geral: primeira ? rect(0, 0, K.geral, K.geral) : null, celulas: cel };
  }
  /* uma vista dentro de um retângulo: a perspectiva (com a FOTO do modelo quando há) na área de cima; embaixo, a linha, o número no círculo e o título */
  function vistaNumerada(c, rect, num0, titulo, pz, esquema) {
    var D = c.D, K = K2.isos, T = D.E.T, hv = rect.h - K.faixa, cp = {}, k0, r = K.circulo;
    for (k0 in c) if (Object.prototype.hasOwnProperty.call(c, k0)) cp[k0] = c[k0];
    cp.cfg = {}; for (k0 in c.cfg) if (Object.prototype.hasOwnProperty.call(c.cfg, k0)) cp.cfg[k0] = c.cfg[k0];
    cp.cfg.mostrarCalculo = false;   /* vista pequena: o cálculo (pressões, UHC) fica nas folhas de isométrico por sistema */
    cp.persp = pz; cp.raster = esquema ? null : rasterDe(pz); cp.areaPersp = { x: rect.x, y: rect.y, w: rect.w, h: hv }; cp.semLegenda = true; cp.perspKMax = K.kMax; cp.perspMargem = K.margem; cp.titulo = "";
    if (esquema) folhaEsquemaIso(cp); else folhaPerspectiva(cp);
    var yl = rect.y + hv, yc = yl + K.faixa / 2, xc = rect.x + r, sub = "SEM ESCALA", wSub = larg(sub, T.escala), hT = T.titulo, xt = xc + r + r / 2, disp = rect.w - (xt - rect.x) - wSub - r;
    D.linha(rect.x, yl, rect.x + rect.w, yl, "HID-SIMBOLO");
    D.circ(xc, yc, r, "HID-SIMBOLO");
    D.texto(xc, yc, String(num0), T.detalhe, { al: "C", meio: true, attr: ' data-detalhe="' + num0 + '"' });
    if (larg(titulo, hT) > disp) hT = hT * disp / larg(titulo, hT) * K.fracTitulo;
    D.texto(xt, yc, titulo, hT, { peso: K.penaTitulo, meio: true, attr: ' data-titulo="1"' });
    D.texto(rect.x + rect.w, yc, sub, T.escala, { al: "D", meio: true });
    return cp;
  }
  /* a rede filtrada por sistemas (a perspectiva do ambiente sai só com o AF ou só com o ES) */
  function ctxSistemas(c, quer) {
    var cc = {}, k0, r = {}, ids = {};
    for (k0 in c) if (Object.prototype.hasOwnProperty.call(c, k0)) cc[k0] = c[k0];
    for (k0 in c.rede) if (Object.prototype.hasOwnProperty.call(c.rede, k0)) r[k0] = c.rede[k0];
    r.trechos = arr(c.rede.trechos).filter(function (t) { return quer.indexOf(t.sistema) >= 0; }); r.trechos.forEach(function (t) { ids[t.id] = 1; });
    r.conexoes = arr(c.rede.conexoes).filter(function (x) { return quer.indexOf(x.sistema) >= 0; });
    r.pecas = arr(c.rede.pecas).filter(function (x) { return quer.indexOf(x.sistema) >= 0; });
    r.ligacoes = arr(c.rede.ligacoes).filter(function (l) { return ids[l.trecho]; });
    r.acessorios = arr(c.rede.acessorios).filter(function (x) { return !x.sistema || quer.indexOf(x.sistema) >= 0; });
    cc.rede = r; cc.redeTotal = c.redeTotal || c.rede;
    return cc;
  }
  /* as vistas do pavimento, na ordem da folha: GERAL, AF/ES por ambiente, CAIXA D'ÁGUA (se houver reservatório) */
  function vistasIsos(c, pv, ambientes, sistemas, pavs) {
    var K = K2.isos, out = [], sufixo = pavs.length > 1 ? " - " + pv.nome.toUpperCase() : "", b0 = pv.base != null ? pv.base : pv.cota - K2.cortePiso, b1 = pv.sup != null ? pv.sup : pv.topo, tol = HI().K.tolPiso_m;
    var xs = [], zs = [];
    arr(c.rede.trechos).forEach(function (t) {
      var ym = (t.p1.y + t.p2.y) / 2; if (t.sistema === "incendio" || ym < b0 - tol || ym >= b1) return;
      xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z);
    });
    if (!xs.length) return out;
    var fo = K2.folgaAmb, ger = null;
    try { ger = perspectivaDe(c, { x0: Math.min.apply(null, xs) - fo, x1: Math.max.apply(null, xs) + fo, z0: Math.min.apply(null, zs) - fo, z1: Math.max.apply(null, zs) + fo }, pv); } catch (e) { ger = null; c.avisos.push("ISO - GERAL: " + (e && e.message || e)); }
    if (ger) out.push({ titulo: "ISO - GERAL" + sufixo, pz: ger, geral: true });
    [["AF", ["agua_fria", "agua_quente"]], ["ES", ["esgoto", "ventilacao"]]].forEach(function (g) {
      var quer = g[1].filter(function (x) { return sistemas.indexOf(x) >= 0 || (x === "ventilacao" && sistemas.indexOf("esgoto") >= 0); }); if (!quer.length) return;
      var cs = ctxSistemas(c, quer);
      ambientes.forEach(function (am) {
        if (!ambienteDoPav(c, am, pv)) return;   /* 17/11/2026: o ambiente só tem vista no pavimento dos aparelhos dele */
        if (!ambienteQuer(am, quer)) return;   /* a chamada do usuário escolheu os sistemas do detalhe ("quero mostrar só esgoto") */
        var pz = null; try { pz = perspectivaDe(cs, am, pv); } catch (e2) { pz = null; c.avisos.push(g[0] + " - " + txt(am.nome) + ": " + (e2 && e2.message || e2)); }
        if (pz && perspVazia(pz)) pz = null;   /* só um toco de tubo: não há o que mostrar */
        if (pz) out.push({ titulo: g[0] + " - " + txt(am.nome).toUpperCase() + sufixo, pz: pz, porAmbiente: true });
      });
    });
    /* CAIXA D'ÁGUA: as famílias de reservatório do modelo e os tubos ligados nelas até K.alcance (m) */
    var cxs = caixasReais(c.modelo).filter(function (q) { return isFinite(q.x) && isFinite(q.z) && isFinite(q.y) && q.y >= b0 - tol && q.y < b1; });
    /* 15/11/2026: com <= 1 ambiente hidráulico a vista da caixa d'água é o mesmo isométrico de outro ângulo (duplicata): não sai */
    if (cxs.length && arr(ambientes).length > 1) {
      var cx0 = [], cz0 = [], yMin = Infinity;
      cxs.forEach(function (q) { var m = (q.diametro || K.caixaMeia * 2) / 2; cx0.push(q.x - m, q.x + m); cz0.push(q.z - m, q.z + m); yMin = Math.min(yMin, q.y); });
      var pvC = {}; for (var kp in pv) if (Object.prototype.hasOwnProperty.call(pv, kp)) pvC[kp] = pv[kp];
      pvC.base = -Infinity; pvC.sup = Infinity; pvC.cota = Math.min(pv.cota, yMin);
      var pzC = null;
      try { pzC = perspectivaDe(c, { x0: Math.min.apply(null, cx0) - K.alcance, x1: Math.max.apply(null, cx0) + K.alcance, z0: Math.min.apply(null, cz0) - K.alcance, z1: Math.max.apply(null, cz0) + K.alcance }, pvC); } catch (e3) { pzC = null; c.avisos.push("CAIXA D'ÁGUA: " + (e3 && e3.message || e3)); }
      if (pzC) { pzC.produtos = true; out.push({ titulo: "CAIXA D'ÁGUA" + sufixo, pz: pzC }); }
    }
    return out;
  }
  /* as folhas do pavimento: a 1ª leva o GERAL (célula grande) e o resto da grade; as seguintes, a grade inteira. A numeração segue de uma folha para a outra. */
  function folhasIsos(vistas, geoI) {
    var fl = [], i = 0, num0 = 0;
    while (i < vistas.length) {
      var g = gradeIsos(geoI.area, !fl.length && vistas[0].geral === true), it = [];
      if (g.geral) { num0++; it.push({ rect: g.geral, num: num0, v: vistas[i++] }); }
      g.celulas.forEach(function (r0) { if (i < vistas.length) { num0++; it.push({ rect: r0, num: num0, v: vistas[i++] }); } });
      fl.push(it);
    }
    return fl;
  }
  /* ⚠ ISOMÉTRICO DE LINHA EM MOSAICO (15/12/2026, sobrado de prova): sem a foto do 3D (pipeline sem tela, tools/opbim-hidro.js) cada isométrico de
     ambiente era desenhado para encher a A1 inteira e ganhava uma folha só dele: o sobrado saía com 20 folhas de isométrico, 27 no total ("tá saindo muita
     prancha que não precisa"). O montarMosaicos só junta as vistas com foto (perspectiva/esquemaIso). Agora, com mosaico ligado e sem foto, o isométrico já é
     desenhado no tamanho de uma célula 3 × 2 e até 6 vão por folha, na ordem do gerador (AF, depois ES), cada um com o seu título. */
  function gradeIsoLinha(a, n) {
    /* n = quantos isométricos vão mesmo para a folha (ver "FOLHA COM UM ISOMÉTRICO NUM CANTINHO"); sem n, a grade cheia 3 × 2 */
    var g = K2.auto.gap, cols = !(n > 0) || n >= 5 ? 3 : (n === 4 ? 2 : n), rows = !(n > 0) || n >= 4 ? 2 : 1, ah = a.h - K2.titulo, cw = (a.w - (cols - 1) * g) / cols, ch = (ah - (rows - 1) * g) / rows, out = [];
    for (var i = 0; i < cols * rows; i++) out.push({ x: a.x + (i % cols) * (cw + g), y: a.y + K2.titulo + Math.floor(i / cols) * (ch + g), w: cw, h: ch });
    return { celulas: out, cw: cw, ch: ch, cols: cols };
  }
  /* ⚠ ISOMÉTRICO UM POUCO MAIS LARGO QUE A CÉLULA (27/12/2026, casa em A2): com o rótulo afastado da chamada vizinha, a água fria do banheiro 1 passou a medir 123,5 mm numa célula de 119 e
     ganhou uma folha A2 só para ela (6 folhas viraram 7), com o desenho num cantinho. A vista larga toma emprestada a folga das colunas vizinhas.
     A coluna tem a MESMA largura nas duas linhas: o editor da folha (js/hidpranchasedit.js, celulasDosTitulos) acha as células pelo x dos títulos, e coluna que muda de linha para linha
     fazia o título da vista de baixo sumir quando a moldura era aparada. Recebe as linhas ([[iso, ...], ...]); devolve [{ x, w }] por coluna ou null quando não cabe. */
  function colunasDeIsos(cel, linhas) {
    var g = K2.auto.gap, largura = [], soma = 0, extra = 0, i, x = cel.celulas[0].x, folga = 0.5;   // hid:ok meio milímetro de folga no papel
    for (i = 0; i < cel.cols; i++) { largura.push(Math.max.apply(null, [0].concat(linhas.map(function (l) { return l[i] ? l[i].iso.w : 0; })))); if (largura[i] > cel.cw + folga) extra += largura[i] - cel.cw; else soma += cel.cw - largura[i]; }
    if (extra > soma + folga) return null;
    var k = extra > 0 && soma > 0 ? Math.min(1, extra / soma) : 0;
    return largura.map(function (l) { var w = l > cel.cw + folga ? l : cel.cw - (cel.cw - l) * k, r = { x: x, w: w }; x += w + g; return r; });
  }
  function tituloDosIsos(itens) {
    var sis = {}; itens.forEach(function (q) { sis[txt(q.iso.sistema)] = 1; });
    var nomes = { agua_fria: "ÁGUA FRIA", esgoto: "ESGOTO", agua_quente: "ÁGUA QUENTE" }, ss = Object.keys(sis).map(function (k) { return nomes[k] || k.toUpperCase(); });
    return "ISOMÉTRICOS - " + ss.join(" E ") + " - " + itens.map(function (q) { return txt(q.iso.grupo || q.titulo).toUpperCase(); }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join("; ");
  }
  function juntarIsosLinha(defs, geo, cel, avisos) {
    var n = cel.celulas.length, saida = [], atual = null, nFolhas = 0, nIsos = 0, primeira = -1;
    defs.forEach(function (df) {
      var cabe = df.tipo === "iso" && df.iso && !df.iso.geral && df.iso.h <= cel.ch - K2.auto.tituloCel + 0.5 && colunasDeIsos(cel, [[{ iso: df.iso }]]);
      if (!cabe) { saida.push(df); return; }
      var novo = { rect: null, iso: df.iso, titulo: df.titulo }, ult = atual ? atual.linhas[atual.linhas.length - 1] : null;
      if (ult && (ult.length >= cel.cols || !colunasDeIsos(cel, atual.linhas.slice(0, -1).concat([ult.concat([novo])])))) {
        if (atual.linhas.length * cel.cols < n && colunasDeIsos(cel, atual.linhas.concat([[novo]]))) atual.linhas.push([]); else atual = null;
      }
      if (!atual) {
        atual = { id: "isolinha-" + (++nFolhas), titulo: "", tipo: "isolinha", grupo: "isometricos", itens: [], linhas: [[]] };
        saida.push(atual);
      }
      atual.itens.push(novo); atual.linhas[atual.linhas.length - 1].push(novo); nIsos++;
    });
    saida.forEach(function (df) {
      /* ⚠ só as folhas montadas AQUI têm `linhas`: a folha dos isométricos GERAIS chega pronta como "isolinha" (juntarPoucoOcupadas) e, sem este teste, a geração inteira caía na A1
         (28/12/2026, banheiro com bacia de válvula e reservatório: nenhuma prancha saía) */
      if (df.tipo !== "isolinha" || !df.linhas) return;
      var cols = colunasDeIsos(cel, df.linhas);
      df.linhas.forEach(function (its, li) { its.forEach(function (q, k) { var r0 = cel.celulas[li * cel.cols]; q.rect = { x: cols[k].x, y: r0.y, w: cols[k].w, h: r0.h }; }); });
      delete df.linhas;
      df.titulo = tituloDosIsos(df.itens);
    });
    if (nIsos) avisos.push("Isométricos de linha: " + nIsos + " desenho(s) arrumados em " + nFolhas + " folha(s) (até " + n + " por folha), em vez de uma folha para cada.");
    return saida;
  }
  /* o isométrico geral com a PEÇA REAL por baixo das etiquetas (js/hiddetreal.js isoGeral). Devolve as primitivas sem o que a peça já mostra (a linha do tubo e o cilindro da caixa ficam como
     obstáculo, escondidos); null = sem peça real ou desenho pequeno demais, e sai em linha */
  function isoGeralReal(c, d, ox, oy, area) {
    var DR = DETREAL(), v = null, o = {}; if (!DR || !DR.isoGeral) return null;
    try { v = DR.isoGeral(c, d, ferrDetReal(c)); } catch (e) { v = null; } if (!v) return null;
    /* os riscos da planta baixa são o fundo: saem ANTES da peça (depois dela, riscavam o tubo) */
    var fundo = arr(d.linhas).filter(function (l) { return l.tipo === "planta"; });
    fundo.forEach(function (l) { c.D.add('<line x1="' + n(l.x1 + ox) + '" y1="' + n(l.y1 + oy) + '" x2="' + n(l.x2 + ox) + '" y2="' + n(l.y2 + oy) + '" stroke="' + K2.geralIso.corPlanta + '" stroke-width="' + K2.geralIso.penaPlanta + '" stroke-linecap="round" data-cam="HID-CONTEXTO"/>'); });
    var nm = v.desenhar(c.D, ox, oy, area); nm.linhas = arr(nm.linhas).filter(function (l) { return l.tipo !== "planta"; });
    for (var q in d) o[q] = d[q];
    /* o sentido do escoamento: seta branca dentro do tubo (a preta, do desenho em linha, sumia no verde) */
    arr(d.simbolos).forEach(function (s) { if (s.tipo === "seta" && s.ang != null) DR.setaTubo(c.D, ox + s.x, oy + s.y, Math.cos(s.ang), Math.sin(s.ang), 9); });   // hid:ok mm de papel
    o.textos = nm.textos; o.linhas = nm.linhas.map(function (l) { if (l.tipo !== "tubo" && l.tipo !== "reservatorio" && l.tipo !== "registro") return l; var n0 = {}; for (var j in l) n0[j] = l[j]; n0.oculto = true; return n0; });
    o.simbolos = arr(d.simbolos).filter(function (s) { return s.tipo !== "no" && s.tipo !== "caixa" && s.tipo !== "ponto" && s.tipo !== "seta"; });
    return o;
  }
  /* o desenho de UM isométrico dentro da célula, ampliado k vezes em torno do meio dela (k = 1: exatamente como era) */
  function isoNaCelula(c, q, k) {
    var r = q.rect, d = q.iso, hT = K2.auto.tituloCel, ox = r.x + (r.w - d.w) / 2, oy = r.y + hT + (r.h - hT - d.h) / 2;
    var area = [r.x + 1, r.y + hT + 1, r.x + r.w - 1, r.y + r.h - 1];
    function pintar(cc, alvo, xx, yy) {
      var real = d.geral ? isoGeralReal(cc, d, xx, yy, alvo) : null;
      desenhar(cc.D, real || d, xx, yy, cc.chk);
      cc.prims.push(real || d);
      return real || d;
    }
    if (k > 1) {
      var p = aParte(c, function (cc) { return pintar(cc, [-1e4, -1e4, 1e4, 1e4], 0, 0); });   // hid:ok sem limite: a peça é medida inteira e a célula já foi conferida pelo fator
      var b = p.caixa, u = areaUtilDaCelula(r);
      if (b) {
        juntarDesenho(c.D, c.chk, p.T, p.chk, k, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, u.x + u.w / 2, u.y + u.h / 2);
        arr(p.c.avisos).forEach(function (m) { c.avisos.push(m); }); arr(p.c.prims).forEach(function (m) { c.prims.push(m); });
        return;
      }
    }
    pintar(c, area, Math.max(r.x, ox), Math.max(r.y + hT, oy));
  }
  function folhaIsosLinha(c, df) {
    var hT = K2.auto.tituloCel, um = function (cc, q) { isoNaCelula(cc, q, 1); };
    var kI = df.n0 || df.soLivre ? 1 : fatorDosIsos(c, df, um), livre = df.n0 || (c.semLivre && !df.soLivre) ? null : isosLivres(c, df, kI, um);
    if (livre) kI = livre.k;
    (livre ? livre.itens : df.itens).forEach(function (q, i) {
      i += (df.n0 || 0) + (df.num0 || 0);   /* n0: vistas já numeradas na mesma folha; num0: as das partes anteriores de uma folha juntada */
      if (q.esquema) { c.D._nVistaRv = i; var kE0 = c.D._tituloK; c.D._tituloK = K2.tituloVista.kCelula; folhaEsquema(subFolha(c, q.rect, { tituloEsq: q.titulo })); c.D._tituloK = kE0; return; }
      var r = q.rect, d = q.iso;
      c.D._tituloK = q.kTit || K2.tituloVista.kCelula; c.D._tituloMaxW = r.w - 4;   /* a célula do mosaico tem só tituloCel de altura */
      tituloVistaRv(c.D, r.x + 2, r.y + 1, d.geral ? q.titulo : nomeCurto(q.titulo), d.geral ? K2.geralIso.sub : "SEM ESCALA", i + 1);
      c.D._tituloK = c.D._tituloMaxW = null;
      isoNaCelula(c, q.miolo ? { rect: q.miolo, iso: d } : q, kI);
      (d.avisos || []).forEach(function (m) { c.avisos.push("Folha " + dois(c.n) + ": " + m); });
    });
    return { escala: "SEM ESCALA" };
  }
  function folhaIsos(c, df) {
    arr(df.itens).forEach(function (q) { blocoVista(c.D, "iso", "sem", q.rect, function () { vistaNumerada(c, q.rect, q.num, q.v.titulo, q.v.pz); }, q.v.pz && q.v.pz.chave); });
    return { escala: "SEM ESCALA" };
  }
  /* ------------------------------------------------------------ ETAPA 2: OCUPAÇÃO DA FOLHA (auditor)
   * Ocupação = área da CAIXA do desenho (linhas, polígonos, círculos, imagens; texto não conta) dentro da área útil, dividida pela área útil. Lê o SVG do corpo da folha
   * (o <g data-corpo>), então vale igual para a folha vetorial e para a que leva a foto do 3D. Uma folha com um toco de tubo dá poucos por cento. */
  function numerosDe(str) { var o = [], re = /-?\d*\.?\d+(?:e-?\d+)?/gi, m; while ((m = re.exec(str))) o.push(parseFloat(m[0])); return o; }
  function caixaDoSvg(svg) {
    var i0 = svg.indexOf('data-corpo="1"'), i1 = svg.indexOf("data-folha-moldura"), corpo = i0 >= 0 ? svg.slice(i0, i1 > i0 ? i1 : undefined) : svg;
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, nPrim = 0;
    function pt(x, y) { if (isFinite(x) && isFinite(y)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    var re = /<(line|rect|circle|polygon|polyline|path|image)\b([^>]*)>/g, m;
    while ((m = re.exec(corpo))) {
      var tag = m[1], at = atributos(m[2]), ok = true;
      if (tag === "line") { pt(+at.x1, +at.y1); pt(+at.x2, +at.y2); }
      else if (tag === "rect" || tag === "image") { if (/fill="#fff(fff)?"[^>]*stroke="none"/.test(m[2]) && tag === "rect") ok = false; else { pt(+at.x, +at.y); pt(+at.x + +at.width, +at.y + +at.height); } }
      else if (tag === "circle") { var r = +at.r || 0; pt(+at.cx - r, +at.cy - r); pt(+at.cx + r, +at.cy + r); }
      else if (tag === "polygon" || tag === "polyline") { var nn = numerosDe(at.points || ""); for (var k = 0; k + 1 < nn.length; k += 2) pt(nn[k], nn[k + 1]); }
      else if (tag === "path") { var cm = /([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi, mm; while ((mm = cm.exec(at.d || ""))) { var c1 = mm[1], ns = numerosDe(mm[2]); if (/[ML]/i.test(c1)) for (var q = 0; q + 1 < ns.length; q += 2) pt(ns[q], ns[q + 1]); else if (/[CSQT]/i.test(c1)) for (var q2 = 0; q2 + 1 < ns.length; q2 += 2) pt(ns[q2], ns[q2 + 1]); else if (/A/i.test(c1) && ns.length >= 7) pt(ns[5], ns[6]); } }
      if (ok) nPrim++;
    }
    return x1 >= x0 ? { x0: x0, y0: y0, x1: x1, y1: y1, nPrim: nPrim } : null;
  }
  /* a fração da área útil que o desenho ocupa (0..1); 0 se não há desenho */
  function ocupacaoSvg(svg, area) {
    var bx = caixaDoSvg(svg); if (!bx || !area) return 0;
    var w = Math.max(0, Math.min(bx.x1, area.x + area.w) - Math.max(bx.x0, area.x)), h = Math.max(0, Math.min(bx.y1, area.y + area.h) - Math.max(bx.y0, area.y));
    return Math.min(1, (w * h) / (area.w * area.h));
  }
  /* ------------------------------------------------------------ ETAPA 2 (17/11/2026): MOSAICO, PLANTAS JUNTAS E AUDITOR DA FOLHA (GATE)
   * (4) OCUPAÇÃO: nunca uma folha com um toco. Os isométricos por ambiente (AF, ES, perspectiva, esquema) são vistas pequenas: entram em MOSAICO (até K.auto.mosaicoMax por
   *     folha, numeradas, o título embaixo de cada uma, como na prancha única de isométricos). As plantas/cortes que ocupam < K.auto.ocupMin do papel (pavimento de referência com
   *     um trecho de tubo) são empacotadas JUNTAS, de vários pavimentos, em vez de uma folha para cada.
   * (5) AUDITOR: cada folha é conferida ao sair — balão da tela, folha quase vazia, peça fora do catálogo, ambiente duplicado, isométrico com muito tubo oculto, recorte que pega a
   *     casa inteira. O gerador CORRIGE o que dá (câmera, mosaico, duplicata) e AVISA na tela no que não dá. */
  function limitesDaVista(pz) { return limitesPersp(pz); }
  /* a escala (mm/m) que a vista teria numa célula w x h do mosaico (a conta da folhaPerspectiva sem legenda) */
  function escalaCelula(pz, w, h) {
    var lim = limitesDaVista(pz), KI = K2.isos, du = Math.max(lim.u1 - lim.u0, 1e-6), dv = Math.max(lim.v1 - lim.v0, 1e-6);
    return Math.min((w - 2 * KI.margem) / du, (h - KI.faixa - 2 * KI.margem) / dv, KI.kMax, K2.perspKMax);
  }
  function gradeMosaico(a, n) {
    var g = K2.auto.gap, cols = n <= 1 ? 1 : (n === 2 ? (a.w >= a.h * 0.9 ? 1 : 2) : 2), rows = Math.ceil(n / cols), cw = (a.w - (cols - 1) * g) / cols, ch = (a.h - (rows - 1) * g) / rows, out = [];
    for (var i = 0; i < n; i++) out.push({ x: a.x + (i % cols) * (cw + g), y: a.y + Math.floor(i / cols) * (ch + g), w: cw, h: ch });
    return { cols: cols, rows: rows, celulas: out, cw: cw, ch: ch };
  }
  function chavePav(pv) { return txt(pv && pv.nome) + "|" + (pv ? pv.cota : ""); }
  function nomeCurto(t) { return txt(t).replace(/^ISOMÉTRICO - /, "").replace(/^PERSPECTIVA ISOMÉTRICA - /, "PERSPECTIVA - ").replace(/^ESQUEMA ISOMÉTRICO - /, "ESQUEMA - "); }
  /* "ISOMÉTRICOS - ÁGUA FRIA E ESGOTO - BANHEIRO 2; COZINHA": cada sistema e cada cômodo uma vez só (o título repetia "ÁGUA FRIA - " a cada cômodo e estourava o carimbo), como na folha juntada */
  function tituloDoMosaico(nomes) {
    var sis = [], onde = [];
    nomes.forEach(function (v) { var i = v.indexOf(" - "), a = i < 0 ? "" : v.slice(0, i), b = i < 0 ? v : v.slice(i + 3); if (a && sis.indexOf(a) < 0) sis.push(a); if (onde.indexOf(b) < 0) onde.push(b); });
    return "ISOMÉTRICOS - " + (sis.length ? sis.join(" E ") + " - " : "") + onde.join("; ");
  }
  /* as defs "perspectiva" e "esquemaIso" (vistas pequenas) de cada pavimento viram folhas de mosaico; fica solo a vista que numa célula sairia menor que K.auto.kCelulaMin (mm/m) */
  function montarMosaicos(defs, geo, cfg, avisos) {
    if (cfg && (cfg.mosaico === false || cfg.agrupar === false)) return defs;   /* "agrupar" desligado = uma vista por folha, como sempre */
    var KA = K2.auto, grupos = {}, ordem = [];
    defs.forEach(function (df) {
      if (!((df.tipo === "perspectiva" || df.tipo === "esquemaIso") && df.persp && !df.geo)) return;
      var k = chavePav(df.pv); if (!grupos[k]) { grupos[k] = []; ordem.push(k); } grupos[k].push(df);
    });
    var troca = {}, usados = {}, nNovas = 0;
    ordem.forEach(function (k) {
      var lista = grupos[k], atual = null, chunks = [];
      lista.forEach(function (df) {
        var g4 = gradeMosaico(geo.area, KA.mosaicoMax);
        if (escalaCelula(df.persp, g4.cw, g4.ch) < KA.kCelulaMin) return;   /* grande demais para uma célula: segue em folha própria */
        if (!atual || atual.length >= KA.mosaicoMax) { atual = []; chunks.push(atual); }
        atual.push(df);
      });
      /* as vistas grandes (o barrilete, "fora dos ambientes") que não cabem numa célula de 6 tentam uma de 2 por folha */
      var g2 = gradeMosaico(geo.area, 2), grandes = lista.filter(function (df) { return escalaCelula(df.persp, gradeMosaico(geo.area, KA.mosaicoMax).cw, gradeMosaico(geo.area, KA.mosaicoMax).ch) < KA.kCelulaMin && escalaCelula(df.persp, g2.cw, g2.ch) >= KA.kParMin; });
      for (var ig = 0; ig + 1 < grandes.length; ig += 2) chunks.push([grandes[ig], grandes[ig + 1]]);
      chunks.forEach(function (ch) {
        if (ch.length < 2) return;   /* uma vista sozinha não precisa de mosaico */
        var gr = gradeMosaico(geo.area, ch.length), amb = [], vistos = {}, ids = [];
        ch.forEach(function (df) { ids.push(df.id); usados[df.id] = 1; if (df.ambiente && !vistos[df.ambiente]) { vistos[df.ambiente] = 1; amb.push({ id: df.ambiente }); } });
        var nov = { id: "mosaico-" + (++nNovas), titulo: tituloDoMosaico(ch.map(function (df) { return nomeCurto(df.titulo); })), tipo: "mosaico", grupo: "isometricos", pv: ch[0].pv, mosaico: true,
          celulas: ch.map(function (df, i) { return { rect: gr.celulas[i], tipo: df.tipo, titulo: nomeCurto(df.titulo), pz: df.persp, pv: df.pv, id: df.id, ambiente: df.ambiente }; }), ambientes: amb.length ? amb : undefined };
        troca[ch[0].id] = nov;
      });
    });
    if (!nNovas) return defs;
    var out = []; defs.forEach(function (df) { if (troca[df.id]) out.push(troca[df.id]); else if (!usados[df.id]) out.push(df); });
    avisos.push("Mosaico: " + Object.keys(usados).length + " isométrico(s) pequeno(s) agrupados em " + nNovas + " folha(s) (até " + KA.mosaicoMax + " por folha), em vez de uma folha para cada.");
    return out;
  }
  function folhaMosaico(c, df) {
    arr(df.celulas).forEach(function (ce, i) {
      var cc = {}; for (var k0 in c) if (Object.prototype.hasOwnProperty.call(c, k0)) cc[k0] = c[k0];
      cc.pv = ce.pv;
      blocoVista(c.D, "iso", "sem", ce.rect, function () { vistaNumerada(cc, ce.rect, i + 1, ce.titulo, ce.pz, ce.tipo === "esquemaIso"); }, ce.pz && ce.pz.chave);
    });
    return { escala: "SEM ESCALA" };
  }
  /* plantas e cortes de pavimentos diferentes que, sozinhos, ocupam < ocupMin do papel: empacotados juntos (a ocupação sobe e o nº de folhas cai) */
  function juntarPoucoOcupadas(defs, geo, cfg, avisos) {
    if (cfg && (cfg.mosaico === false || cfg.agrupar === false)) return defs;   /* "agrupar" desligado = uma vista por folha, como sempre */
    var KA = K2.auto, fracas = defs.filter(function (df) { return df.vistas && df.ocupacao != null && df.ocupacao < KA.ocupJunta && (df.grupo === "plantas" || df.grupo === "cortes"); });
    if (fracas.length < 2) return defs;
    var itens = [], iPri = {}; fracas.forEach(function (df) { var iF = defs.indexOf(df); arr(df.vistas).forEach(function (it) { it._pv = df.pv; it._iDef = iF; itens.push(it); }); });
    /* as plantas primeiro e as elevações nos vãos, quando isso dá menos folhas; senão a ordem dos pavimentos */
    var pls = itens.filter(function (it) { return it.tipo !== "corte"; }).concat(itens.filter(function (it) { return it.tipo === "corte"; }));
    if (empacotar(pls, geo.area, cfg.agrupar).length < empacotar(itens, geo.area, cfg.agrupar).length) itens = pls;
    var fl = empacotar(itens, geo.area, cfg.agrupar), novas = fl.map(function (f, i) {
      var pl = f.itens.filter(function (it) { return it.tipo === "planta" || it.tipo === "chave"; }), pvs = [], vistos = {};
      f.itens.forEach(function (it) { var k = chavePav(it._pv); if (!vistos[k]) { vistos[k] = 1; pvs.push(txt(it._pv && it._pv.nome).toUpperCase()); } });
      iPri[i] = { pavs: vistos, de: Math.min.apply(null, f.itens.map(function (it) { return it._iDef; })) };
      return { id: "plantas-juntas-" + (i + 1), titulo: (pl.length ? "PLANTAS" : "CORTES") + (pl.length && f.itens.length > pl.length ? " E CORTES" : "") + " - " + pvs.join(", "), tipo: pl.length ? "planta" : "cortes", vistas: f.itens, pv: f.itens[0]._pv, grupo: "plantas", ocupacao: f.ocupacao };
    });
    var cont = {}, vez = {}; novas.forEach(function (n2) { cont[n2.titulo] = (cont[n2.titulo] || 0) + 1; });
    novas.forEach(function (n2) { if (cont[n2.titulo] > 1) { vez[n2.titulo] = (vez[n2.titulo] || 0) + 1; n2.titulo += " (" + vez[n2.titulo] + "/" + cont[n2.titulo] + ")"; } });   /* títulos iguais ganham (k/n) */
    var ids = {}; fracas.forEach(function (df) { ids[df.id] = 1; });
    /* ⚠ onde cada folha juntada entra: no lugar da primeira que ela substitui, mas nunca antes da folha principal de um pavimento que ela traz (saía a planta de esgoto do 1º pavimento antes da de
       água do mesmo pavimento, numa folha de "TÉRREO, 1º PAVIMENTO") */
    var out = [], lugar = novas.map(function (n2, i) {
      var l = iPri[i].de; defs.forEach(function (df, j) { if (!ids[df.id] && (df.grupo === "plantas" || df.grupo === "cortes") && df.vistas && iPri[i].pavs[chavePav(df.pv)]) l = Math.max(l, j); });
      return l;
    });
    defs.forEach(function (df, j) { if (!ids[df.id]) out.push(df); novas.forEach(function (n2, i) { if (lugar[i] === j) out.push(n2); }); });
    avisos.push("Plantas/cortes com pouco desenho (< " + Math.round(KA.ocupMin * 100) + " % do papel) de " + fracas.length + " folha(s) foram juntos em " + novas.length + " folha(s).");
    return out;
  }
  /* 21/11/2026 (pranchas compactas): ESQUEMA VERTICAL + QUADRO DE MATERIAIS (+ DETALHES TÍPICOS) na MESMA folha quando cada um, sozinho, ocupa pouco (obra pequena: dois traços de
     coluna e uma tabela de 20 linhas ocupavam folhas inteiras). Cada um ganha uma região da largura útil (a do esquema pelo nº de colunas, a do quadro pela tabela justa, a dos
     detalhes pela grade) e a folha só junta se TUDO cabe; o quadro paginado grande (mais de uma página) e o esquema grande seguem em folha própria. */
  function colunasDoEsquema(rede, ix, colunas) { return listaColunasEsquema(rede, ix, colunas).todas.length; }
  /* as folhas do esquema: [null] = todas as colunas numa folha; senão, a faixa de colunas [de, até) de cada uma */
  function paginasDoEsquema(c, colunas) {
    var nc = colunasDoEsquema(c.rede, c.ix, colunas), cabe = Math.max(1, Math.floor((c.geo.area.w - HI().K.margem * 6) / K2.espacoColunaMin)), np = Math.ceil(nc / cabe), por = Math.ceil(nc / Math.max(np, 1)), out = [], i;
    if (np <= 1) return [null];
    for (i = 0; i < np; i++) out.push([i * por, Math.min(nc, (i + 1) * por)]);
    return out;
  }
  /* mm de papel por metro de nível que o esquema teria numa região de altura h (a conta da folhaEsquema: altura útil / faixa de níveis das colunas e dos pavimentos) */
  function escalaEsquema(cx, h) {
    var ys = [], KI = HI().K;
    listaColunasEsquema(cx.rede, cx.ix, cx.colunas).todas.forEach(function (cl) { if (cl.sis !== "alimentacao") cl.trechos.forEach(function (t) { ys.push(t.p1.y, t.p2.y); }); });
    arr(cx.pavs).forEach(function (p) { ys.push(p.cota); });
    if (!ys.length) return 0;
    var faixa = Math.max(Math.max.apply(null, ys) - Math.min.apply(null, ys), 1e-6), banda = caixasReais(cx.modelo).length ? Math.min(h * K2.bandaRes, K2.bandaResMax) : 0;
    return (h - K2.titulo - 3 * KI.margem - banda) / faixa;
  }
  /* a caixa que as vistas de uma folha ocupam (mm) */
  function blocoDasVistas(its) {
    var x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; arr(its).forEach(function (q) { x0 = Math.min(x0, q.px); y0 = Math.min(y0, q.py); x1 = Math.max(x1, q.px + q.w); y1 = Math.max(y1, q.py + q.h); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function juntarEsquemaQuadro(defs, cx, linhas, avisos) {
    var CP = K2.compacta, a = cx.geo.area, cfg = cx.cfg;
    if (cfg && (cfg.mosaico === false || cfg.agrupar === false)) return defs;   /* "agrupar" desligado = uma folha para cada, como sempre */
    var iE = -1, iQ = -1, iD = -1, nQ = 0, nD = 0, nE = 0;
    defs.forEach(function (df, i) { if (df.tipo === "esquema") { iE = i; nE++; } if (df.tipo === "quadro") { iQ = i; nQ++; } if (df.tipo === "detalhes") { iD = i; nD++; } });
    /* o corte esquemático do sanitário no lugar do esquema (27/12/2026): a mesma arrumação, com o bloco dele em tamanho fixo (é desenho em escala) */
    var bl = null; if (!nE) { var iC = []; defs.forEach(function (df, i) { if (df.tipo === "corte-sanitario" && df.vistas) iC.push(i); }); if (iC.length === 1) { iE = iC[0]; nE = 1; bl = blocoDasVistas(defs[iE].vistas); } else if (!iC.length && cx.semEsquema) { nE = 1; bl = { w: 0, h: 0 }; } }   /* bl.w = 0: os cortes já estão na folha das plantas; ficam só o quadro e os detalhes */
    if (nE !== 1 || nQ !== 1 || !defs[iQ].pagina || !arr(linhas).length) return defs;   /* esquema em mais de uma folha: não divide a dele com o quadro */
    var nc = colunasDoEsquema(cx.rede, cx.ix, cx.colunas); if (!nc && !bl) return defs;
    var cxs = caixasReais(cx.modelo).length, wE = Math.max(CP.esqLargMin, nc * K2.espacoColuna + CP.esqFolga, cxs * (K2.larguraCaixaEsq + 8)); if (bl) wE = bl.w;
    var ehCt = comCartoes(cfg), aQ = areaCartoes(a);
    var pq = ehCt ? QUA().menorLargura(linhas, { w: a.w - wE - CP.gapMin - 8, h: aQ.h }, fiacaoQuadro(null)) : paginarQuadro({ geo: { area: a } }, linhas, { area: { w: a.w, h: a.h }, nCol: 1 }); if (!pq || pq.paginas.length !== 1) return defs;   /* quadro grande: folha própria */   // hid:ok a mesma folga de cabe()
    var wQ = pq.larg.total, comDet = false, wD = 0;
    if (iD >= 0 && nD === 1) { var lay = layoutDetalhes({ area: { x: 0, y: 0, w: CP.detLarg, h: a.h } }, cx.resultado); if (lay.folhas === 1) { wD = CP.detLarg; comDet = true; } }
    function cabe(n, soma) { return soma + CP.gapMin * (n - 1) <= a.w - 8; }
    if (comDet && !cabe(3, wE + wQ + wD)) { comDet = false; wD = 0; }
    if (!cabe(2, wE + wQ)) return defs;
    /* sem largura para três colunas: os detalhes vão EMBAIXO do esquema (mesma coluna) se o esquema ainda fica com altura útil */
    var empilha = null;
    if (!comDet && iD >= 0 && nD === 1) {
      var wLd = Math.max(wE, CP.detLarg), kd0 = 1;
      if (bl && !bl.w) kd0 = 9; if (cabe(2, wLd + wQ)) for (var kd = kd0; kd <= 2 && !empilha; kd++) {
        var hD = K2.titulo + kd * 120 + 4, ly = layoutDetalhes({ area: { x: 0, y: 0, w: wLd, h: hD } }, cx.resultado);   // hid:ok altura de um painel de detalhe (mm de papel)
        if (ly.folhas === 1 && (bl ? a.h - hD - CP.gapMin >= bl.h : a.h - hD - CP.gapMin >= CP.esqAltMin && escalaEsquema(cx, a.h - hD - CP.gapMin) >= CP.esqKvMin)) empilha = { w: wLd, hD: hD };
      }
    }
    if (empilha) { wE = empilha.w; comDet = true; }
    /* ⚠ ESQUEMA ESTREITO NÃO EXPULSA OS DETALHES (25/12/2026): com o esquema pelas colunas de verdade a casa passou a ter uma coluna só (110 mm) e três painéis de detalhe não cabem empilhados
       numa largura de um painel; os detalhes voltavam a ocupar uma folha A0 sozinhos. Se sobra largura, a região deles tem dois painéis lado a lado. */
    if (!comDet && iD >= 0 && nD === 1) { var w2 = CP.detLarg * 2; if (layoutDetalhes({ area: { x: 0, y: 0, w: w2, h: a.h } }, cx.resultado).folhas === 1 && cabe(3, wE + wQ + w2)) { wD = w2; comDet = true; } }
    if (bl && !bl.w && !comDet) return defs;
    var ns = comDet && !empilha ? (bl && !bl.w ? 2 : 3) : 2, soma = wE + wQ + (empilha ? 0 : wD), gap = Math.min(CP.gapMax, (a.w - soma) / (ns + 1)), x = a.x + (a.w - (soma + gap * (ns - 1))) / 2, regioes = [];
    if (empilha) { regioes.push({ tipo: "esquema", x: x, w: wE, y: a.y, h: a.h - empilha.hD - CP.gapMin }, { tipo: "detalhes", x: x, w: wE, y: a.y + a.h - empilha.hD, h: empilha.hD }); x += wE + gap; regioes.push({ tipo: "quadro", x: x, w: wQ }); }
    else [["esquema", wE], ["quadro", wQ], ["detalhes", wD]].forEach(function (r) { if (!r[1]) return; regioes.push({ tipo: r[0], x: x, w: r[1] }); x += r[1] + gap; });
    var q0 = defs[iQ], nov = { id: "esquema-quadro", titulo: "ESQUEMA VERTICAL E QUADRO DE MATERIAIS" + (comDet ? " E DETALHES TÍPICOS" : ""), tipo: "esqquadro", grupo: "esquema", regioes: regioes, lq: linhas, pagina: ehCt ? pq.paginas[0] : q0.pagina, cartoes: ehCt ? pq : null, linha: pq.linha, larg: pq.larg };
    if (bl && !bl.w) { nov.id = "quadro-detalhes"; nov.titulo = "QUADRO DE MATERIAIS E DETALHES TÍPICOS"; }
    else if (bl) { nov.id = "corte-quadro"; nov.titulo = defs[iE].titulo + (comDet ? ", QUADRO DE MATERIAIS E DETALHES TÍPICOS" : " E QUADRO DE MATERIAIS"); regioes.forEach(function (rg) { if (rg.tipo === "esquema") { rg.tipo = "vistas"; rg.itens = defs[iE].vistas; } }); }
    var out = []; defs.forEach(function (df, i) { if (i === (iE < 0 ? iQ : iE)) out.push(nov); else if (i === iQ || (comDet && i === iD)) return; else out.push(df); });
    avisos.push((bl ? (bl.w ? "Corte esquemático, quadro" : "Quadro") : "Esquema vertical, quadro") + " de materiais" + (comDet ? " e detalhes típicos" : "") + " na mesma folha (cada um sozinho ocupava pouco).");
    return out;
  }
  /* onde os cartões acabam na folha (mm a partir do alto da área): ali começa o quadro de pressões */
  function fimDosCartoes(r, pagina) { return K2.titulo + 2 + pagina.fim + QUA().K.minNota + 3 * r.letra * 1.35 + K2.blocoEntre; }   // hid:ok nota dos fabricantes (até 3 linhas) e respiro
  /* o quadro de pressões no vão da ÚLTIMA folha do quadro de materiais (cartões), quando cabe inteiro: grava df.pontos e devolve true (o desenho está em folhaDef) */
  function pontosNoQuadro(defs, linPt, geo) {
    var df = null, i; for (i = 0; i < defs.length; i++) if (defs[i].tipo === "quadro") df = defs[i];
    if (!df || !df.cartoes || !df.pagina) return false;
    var usado = fimDosCartoes(df.cartoes, df.pagina);
    var enc = AN().encaixePontos(linPt, geo.area.w, geo.area.h - usado, K2.titulo, apiAN()); if (!enc) return false;
    /* logo abaixo dos cartões (no pé da folha ficava um vão no meio); sobrando muito, a folha inteira ainda amplia (encherSemEscala) */
    df.pontos = linPt; df.pontosY = usado; df.pontosCols = enc.cols; df.tituloQuadro = df.titulo; df.titulo += " E DE PRESSÕES";
    df.pontosCresce = geo.area.h - usado - enc.h > K2.enche.sobraCresce * geo.area.h;
    return true;
  }
  /* 26/12/2026: sem vão no quadro de materiais, o quadro de pressões vai para o PÉ do esquema vertical (que é sem escala e encolhe na altura), em vez de abrir uma folha quase vazia.
     Só com o esquema numa folha só, e só se o quadro ocupar no máximo K2.pontosNoEsquema da altura — acima disso o esquema ficaria espremido. */
  function pontosNoEsquema(defs, linPt, geo) {
    var es = defs.filter(function (d) { return d.tipo === "esquema"; });
    if (!es.length) {   /* sem o esquema: no pé da folha do corte esquemático, embaixo do bloco dos cortes (que não encolhe) */
      return defs.some(function (d) {
        if (d.tipo !== "corte-sanitario" || !d.vistas) return false; var bl = blocoDasVistas(d.vistas), enc = AN().encaixePontos(linPt, geo.area.w, geo.area.h - bl.h - K2.blocoEntre * 2, K2.titulo, apiAN()); if (!enc) return false;
        d.pontos = linPt; d.pontosY = geo.area.h - enc.h; d.pontosCols = enc.cols; d.titulo += " E QUADRO DE PRESSÕES"; var dy = (d.pontosY - K2.blocoEntre - bl.h) / 2 - bl.y; d.vistas.forEach(function (q) { q.py += dy; }); return true;
      });
    }
    if (es.length !== 1) return false;
    var enc = AN().encaixePontos(linPt, geo.area.w, geo.area.h * K2.pontosNoEsquema, K2.titulo, apiAN()); if (!enc) return false;
    es[0].pontos = linPt; es[0].pontosY = geo.area.h - enc.h; es[0].pontosCols = enc.cols; es[0].titulo += " E QUADRO DE PRESSÕES";
    return true;
  }
  function subFolha(c, rect, extra) {
    var cc = {}, k; for (k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cc[k] = c[k];
    cc.geo = { area: rect }; for (k in c.geo) if (k !== "area" && Object.prototype.hasOwnProperty.call(c.geo, k)) cc.geo[k] = c.geo[k];
    for (k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) cc[k] = extra[k];
    return cc;
  }
  function folhaEsqQuadro(c, df) {
    var a = c.geo.area;
    var emAntes = c.D._escMaxW, escV = null;
    arr(df.regioes).forEach(function (rg) {
      var rect = { x: rg.x, y: rg.y != null ? rg.y : a.y, w: rg.w, h: rg.h != null ? rg.h : a.h };
      c.D._escMaxW = rg.w - 6;   /* 24/12/2026: o subtítulo de cada vista fica na largura dela — o do quadro ("Quantidades do modelo…") corria por cima do título dos detalhes, na mesma folha */   // hid:ok folga até a vista vizinha (mm de papel)
      if (rg.tipo === "esquema") folhaEsquema(subFolha(c, rect, { tituloEsq: "ESQUEMA VERTICAL" }));
      else if (rg.tipo === "vistas") { var bv = blocoDasVistas(rg.itens), cv = subFolha(c, { x: rect.x - bv.x, y: rect.y - bv.y + Math.max(0, (rect.h - bv.h) / 2), w: rect.w, h: rect.h }, { vistas: rg.itens }); escV = folhaVistas(cv).escala; }
      else if (rg.tipo === "quadro") folhaQuadro(subFolha(c, rect, { titulo: "QUADRO DE MATERIAIS", quadroPagina: df.pagina, quadroCartoes: df.cartoes || null, quadroNCol: 1, quadroLinha: df.linha, quadroLarg: df.larg, quadroEsq: true, quadroSub: "Quantidades do modelo (tubo em m, peças em un)" }));
      else if (rg.tipo === "detalhes") folhaDetalhes(subFolha(c, rect, { titulo: "DETALHES TÍPICOS", parte: 0, cabecalho: true }));
    });
    c.D._escMaxW = emAntes;
    return { escala: escV ? "INDICADA" : "SEM ESCALA" };
  }
  /* ------------------------------------------------------------ A MESMA ELEVAÇÃO NÃO SAI DUAS VEZES
   * ⚠ 25/12/2026 (casa de referência): a folha do cômodo já traz as paredes dele cotadas, e as mesmas saíam outra vez em "CORTES DAS PAREDES HIDRÁULICAS", com o mesmo título, numa folha quase vazia.
   * { chave da parede: { agua: 1, esgoto: 1 } } = o que as folhas dos cômodos (defsDoCaderno) mostram dela. */
  function elevacoesDoCaderno(defsCad) {
    var out = {}, doAmb = {};
    function chA(df, i) { var am = arr(df.ambientes)[i]; return txt(am && am.id) + "|" + txt(df.pv && df.pv.nome); }
    arr(defsCad).forEach(function (df) { arr(df.grupos).forEach(function (g, i) { if (g) (doAmb[chA(df, i)] = doAmb[chA(df, i)] || {})[g] = 1; }); });
    arr(defsCad).forEach(function (df) {
      arr(df.paredes).forEach(function (b, i) { arr(b && b.phs).forEach(function (ph) { var g = arr(df.grupos)[i], ch; if (ph.recorteChamada || !g) return; ch = chaveElev(ph); out[ch] = out[ch] || { _folhas: doAmb[chA(df, i)] }; out[ch][g] = 1; }); });
    });
    return out;
  }
  /* ------------------------------------------------------------ AS FOLHAS DOS CÔMODOS (js/hidcaderno.js): planta + elevações + isométrico com balões + tabelas
   * ⚠ Montadas ANTES das plantas (25/12/2026): só elas sabem quais elevações cabem na folha do cômodo, e é essa lista que diz quais ainda saem junto das plantas.
   * o: { geo, r, prefixo, qr, faixa (as tabelas podem ir para a faixa acima do carimbo), primeira (não há planta antes: a 1ª folha é daqui e leva a legenda) } → [def] */
  function defsDoCaderno(c, pavsA, o) {
    var HCa = dep("HidCaderno", "./hidcaderno.js"), out = [], c1 = {}, k;
    if (!HCa) { c.avisos.push("O motor do isométrico por ambiente (js/hidcaderno.js) não carregou: folhas de ambiente não geradas."); return out; }
    arr(pavsA).forEach(function (pv) {
      /* HIDRO-3D: um BLOCO por ambiente e grupo de sistema (água | esgoto e ventilação | pluvial | gás), 2 por folha; cada bloco parte só das peças modeladas do grupo */
      /* 13/11/2026: UM bloco por folha (era 2): com água e esgoto do mesmo banheiro na mesma A1 a planta caía para 1:75 e a vista
         para 1:100 — tudo miúdo (o Rogério: "precisa ter um padrão, cara"). A folha-modelo é um ambiente × sistema por folha. */
      var itensAm = [];
      HCa.ambientesDoModelo(c, pv).forEach(function (am0) {
        var gs0 = []; try { gs0 = HCa.gruposDoAmbiente(c, am0, pv); } catch (eG) { gs0 = []; }
        if (!gs0.length) itensAm.push({ am: am0, g: null }); else gs0.forEach(function (g0) {
          if (!ambienteQuer(am0, GRUPO_SIS[g0.id] || [g0.id])) return;   /* a chamada do usuário escolheu os sistemas do detalhe ("quero mostrar só esgoto") */
          itensAm.push({ am: am0, g: g0.id, gn: g0.nome });
        });
      });
      /* ETAPA 2: os blocos de ESGOTO E VENTILAÇÃO (pouco desenho: um banheiro tem 1 ou 2 aparelhos) vão DOIS por folha, de ambientes diferentes; a água segue um ambiente por folha */
      /* (decisão do Rogério, 17/11/2026) ÁGUA e ESGOTO do MESMO ambiente dividem a folha, na mesma câmera; o ES sem a água do ambiente se junta a outro ES */
      var blocosF = [], esgB = [];
      itensAm.forEach(function (q) { if (!o.faixa) blocosF.push([q]); else if (q.g === "esgoto") { var ag = null; blocosF.forEach(function (b0) { if (!ag && b0.length === 1 && b0[0].am === q.am && b0[0].g === "agua") ag = b0; }); if (ag) ag.push(q); else esgB.push(q); } else blocosF.push([q]); });
      for (var ie2 = 0; ie2 < esgB.length; ie2 += 2) blocosF.push(esgB.slice(ie2, ie2 + 2));
      itensAm.forEach(function (q) { if (q.g !== "agua" || q.am.semRede) return; c.salasAgua = c.salasAgua || {}; (c.salasAgua[pv.cota] = c.salasAgua[pv.cota] || []).push(q.am); });
      itensAm.forEach(function (q) { if ((q.g !== "esgoto" && q.g !== "pluvial") || q.am.semRede) return; var k0 = q.g + "|" + pv.cota; c.cfSalas = c.cfSalas || {}; (c.cfSalas[k0] = c.cfSalas[k0] || []).push(q.am); });
      blocosF.forEach(function (gp, ib) {
        var ia = blocosF.slice(0, ib).reduce(function (a0, q) { return a0 + q.length; }, 0);
        out.push({ id: "ambientes-" + (ib + 1), titulo: "ISOMÉTRICO POR AMBIENTE - " + (gp.length > 1 && gp.every(function (q) { return q.am === gp[0].am; }) ? gp[0].am.nome + " (" + gp.map(function (q) { return q.gn; }).join(" E ") + ")" : gp.map(function (q) { return q.am.nome + (q.gn ? " (" + q.gn + ")" : ""); }).join(" E ")) + (pavsA.length > 1 ? " - " + pv.nome.toUpperCase() : ""), tipo: "ambientes", ambientes: gp.map(function (q) { return q.am; }), grupos: gp.map(function (q) { return q.g; }), nomesGrupo: gp.map(function (q) { return q.gn; }), pv: pv, numeros: gp.map(function (q, j) { return dois(ia + j + 1); }), grupo: "ambientes" });
      });
    });
    for (k in c) if (Object.prototype.hasOwnProperty.call(c, k)) c1[k] = c[k];
    c1.avisos = []; c1.prims = []; c1.r = o.r; c1.colunas = o.colunas; c1.D = marcarCamadas(new c.AP.Desenho(estilo(), [])); c1.D._kFolha = kTitPapel(o.geo);   /* só mede (com o título do tamanho da folha): os recados e os desenhos saem na vez da folha */
    function medir(df, primeira) {
      if (o.faixa && !primeira) df.rectColuna = faixaDaFolha(o.geo, df, o.r, o.prefixo, o.qr);
      try { df.paredes = HCa.paredesDaFolha(c1, df); } catch (eP) { df.paredes = null; c.avisos.push("Elevações na folha de " + df.titulo + ": " + (eP && eP.message || eP) + " (saíram junto das plantas)."); }
    }
    /* ⚠ DOIS SISTEMAS NUMA FOLHA SÓ QUANDO OS DOIS FICAM LEGÍVEIS (27/12/2026, caderno A3 de um banheiro: "ainda não está boa"). Roteiro do defeito: a regra de 17/11 (água e esgoto do cômodo
       dividem a folha) nasceu na A1; na A3 a planta caía para a 1:100, com 3 cm, invadindo o título, e as duas tabelas não cabiam na faixa e comiam um quarto do desenho. O critério é a ESCALA, nunca
       o nome do formato: se a folha dividida não alcança a escala alvo e a folha por sistema melhora, cada sistema ganha a dele. Na A1 nada muda. */
    var fim = [];
    out.forEach(function (df, i) {
      var pri = i === 0 && !!o.primeira, sep; medir(df, pri);
      if (o.faixa && df.ambientes.length === 2 && df.escalaPior > HCa.K.denAlvo) {
        sep = df.ambientes.map(function (am, j) {
          var d = { id: df.id + "-" + df.grupos[j], titulo: "ISOMÉTRICO POR AMBIENTE - " + am.nome + (df.nomesGrupo[j] ? " (" + df.nomesGrupo[j] + ")" : "") + (pavsA.length > 1 ? " - " + df.pv.nome.toUpperCase() : ""),
                    tipo: "ambientes", ambientes: [am], grupos: [df.grupos[j]], nomesGrupo: [df.nomesGrupo[j]], pv: df.pv, numeros: [df.numeros[j]], grupo: "ambientes" };
          medir(d, pri && j === 0); return d;
        });
        if (sep.every(function (d) { return d.paredes && d.escalaPior < df.escalaPior; })) { sep.forEach(function (d) { fim.push(d); }); return; }
      }
      fim.push(df);
    });
    return fim;
  }
  /* o que sobra da faixa acima do carimbo para a folha usar; null = não sobra */
  function faixaDaFolha(geo, df, r, prefixo, temQr) { var ref = prefixo + "-00", rc = rectColuna(geo, { folhaRef: ref, folhaNotas: ref + " ", folhaDef: df, r: r, qr: temQr }); return rc && rc.h > 0 ? rc : null; }
  function grupoDoSistema(s) { var g = null; Object.keys(GRUPO_SIS).forEach(function (k) { if (GRUPO_SIS[k].indexOf(s) >= 0) g = k; }); return g; }
  /* só quando TODOS os sistemas que passam na parede já estão na folha do cômodo */
  /* ⚠ SÓ A VENTILAÇÃO FALTANDO NÃO REPETE A ELEVAÇÃO (27/12/2026, HID-01): a parede do box já saía cotada na folha de água do banheiro e voltava inteira ao lado das plantas porque o tubo de
     ventilação passa nela. O sistema que só PASSA na parede, sem ponto de utilização nela, já está na planta e no isométrico da folha dele (mapa._folhas = cômodo|grupo com folha). */
  function elevacaoCoberta(mapa, ph) {
    var q = mapa[chaveElev(ph)], comPonto = {};
    if (!q) return false;
    arr(ph.pts).forEach(function (l) { comPonto[grupoDoSistema(l.sistema)] = 1; });
    return arr(ph.trs).every(function (t) { var g = grupoDoSistema(t.sistema); return q[g] || (!comPonto[g] && !!q._folhas && !!q._folhas[g]); });
  }
  /* ------------------------------------------------------------ O ISOMÉTRICO GERAL (js/hidisometrico.js gerarGeral) NAS FOLHAS
   * o: { sistemas, cadAmbs: [{ am, pv, g }], soltos, feitos, area, areaCel(cel), juntar } → { defs, desenhos, curtos, avisos } */
  function geraisDoIso(c, resultado, o) {
    var H = HI(), out = { defs: [], desenhos: [], curtos: 0, avisos: [] }, L = [], cob = [], porId = {}, trs = arr(c.rede.trechos), KG = K2.geralIso, HC = dep("HidCaderno", "./hidcaderno.js"), corta = HC ? HC.K.detalhe.cortaY : 0;
    function tem(s) { return trs.some(function (t) { return t.sistema === s; }); }
    var agua = arr(o.sistemas).filter(function (s) { return (s === "agua_fria" || s === "agua_quente") && tem(s); });
    if (agua.length) L.push({ id: "iso-geral-agua", nome: agua.map(function (s) { return NOME_SIS[s]; }).join(" E "), sistemas: agua });
    if (arr(o.sistemas).indexOf("esgoto") >= 0 && tem("esgoto")) L.push({ id: "iso-geral-esgoto", nome: "ESGOTO" + (tem("ventilacao") ? " E VENTILAÇÃO" : ""), sistemas: ["esgoto", "ventilacao"] });
    if (!L.length) return out;
    /* o cômodo que tem folha própria: até onde ela DESENHA (o isométrico dele é cortado em cortaY; o prumo acima disso só aparece na tabela) */
    arr(o.cadAmbs).forEach(function (q) {
      var a = q.am, k = txt(a.id) + "|" + chavePav(q.pv), u = porId[k];
      if (!u) { u = porId[k] = { id: a.id, nome: a.nome, x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1, piso: q.pv.cota, base: q.pv.base, topo: Math.min(q.pv.sup, q.pv.cota + corta), pts: a.arq && a.arq.pts, sistemas: [] }; cob.push(u); }
      arr(GRUPO_SIS[q.g]).forEach(function (s) { if (u.sistemas.indexOf(s) < 0) u.sistemas.push(s); });
    });
    arr(o.soltos).forEach(function (a) {
      var fs = arr(o.feitos).filter(function (d) { return txt(d.grupo).toUpperCase() === txt(a.nome || a.id).toUpperCase(); }), pv = pavDoAmbiente(c.modelo && c.modelo.estado, a, c.pavs);
      if (fs.length && pv) cob.push({ id: a.id, nome: a.nome || a.id, x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1, piso: pv.cota, base: pv.base, topo: pv.sup, sistemas: fs.map(function (d) { return d.sistema; }) });
    });
    /* os riscos da planta baixa de cada pavimento que tem tubo destes sistemas (a parede da edificação, sem o muro da divisa) */
    var planta = [];
    if (PAR() && !(c.cfg && c.cfg.fundoArq === false)) arr(c.pavs).forEach(function (pv) {
      var La = null; try { La = listasArq(c, pv); } catch (eP) { La = null; } if (!La || !La.edif.length) return;
      if (!trs.some(function (t) { var y = (t.p1.y + t.p2.y) / 2; return arr(o.sistemas).indexOf(t.sistema) >= 0 && y >= (pv.base != null ? pv.base : pv.cota - 1) && y < (pv.sup != null ? pv.sup : pv.topo); })) return;   // hid:ok 1 m de piso para baixo, só sem a faixa do pavimento
      var lin = contornoUniao(PAR().poligonos(La.edif, La.pilares, La.vaos).polys, null).concat(PAR().riscosDosVaos(La.vaos, La.edif));
      planta.push({ piso: pv.cota, linhas: lin, ambientes: arr(La.ambientes).filter(function (a) { return isFinite(a.cx) && isFinite(a.cz); }).map(function (a) { return { nome: a.nome, x: a.cx, z: a.cz }; }) });
    });
    function gera(lista, area) {
      return arr(H.gerar(resultado, c.modelo, { geral: lista, planta: planta, cobertos: cob, reservatorios: caixasReais(c.modelo), medidores: medidoresDoIso(c.modelo), pavimentos: c.pavs, nomeAparelho: c.nomeAp, nomePeca: function (id) { return rotuloPecaPlanta(c.rede, id, true); }, colunaMinima_m: o.colunaMinima_m, area: area }).desenhos);
    }
    out.refaz = function (id, cel) { var q = L.filter(function (x) { return x.id === id; })[0]; return q ? gera([q], o.areaCel({ cw: cel.w, ch: cel.h }))[0] : null; };   /* o mesmo geral, no tamanho de outra célula (juntarGeralEsquema) */
    var inteiros = gera(L, o.area).filter(function (d) { if (d.foraM >= K2.compacta.foraAmbMinM) return true; out.curtos++; return false; });
    /* os dois na mesma folha, lado a lado ou um embaixo do outro, quando o desenho não encolhe a ponto de amontoar os rótulos */
    if (o.juntar && inteiros.length > 1) {
      /* ⚠ A DIVISÃO SEGUE O DESENHO (27/12/2026, A3 de um banheiro): meio a meio, a água (alta e estreita) sobrava dos lados e o esgoto (largo) caía a 4 mm/m, e cada um ganhava uma folha com 70 % em
         branco. A folha é repartida nas proporções de KG.fatias e fica a que deixa o MENOR dos dois maior. */
      var melhor = null, defI = inteiros.map(function (d) { return L.filter(function (q) { return q.id === d.id; })[0]; }), grades = [gradeIsoLinha(c.geo.area, inteiros.length), gradeEmPe(c.geo.area, inteiros.length)];
      if (inteiros.length === 2) KG.fatias.forEach(function (f) { grades.push(gradeDesigual(c.geo.area, f)); });
      grades.forEach(function (g) {
        var ds = defI.map(function (q, i) { return gera([q], o.areaCel({ cw: g.celulas[i].w, ch: g.celulas[i].h }))[0]; }), ks = ds.map(function (d) { return d && d.coube ? d.mmPorM : 0; }), k = Math.min.apply(null, ks), soma = ks.reduce(function (s0, v) { return s0 + v; }, 0);
        if (k >= KG.kJunto && (!melhor || k > melhor.k || (k === melhor.k && soma > melhor.soma))) melhor = { k: k, soma: soma, g: g, ds: ds };
      });
      if (melhor) {
        out.desenhos = melhor.ds;
        out.defs.push({ id: "iso-geral", titulo: "ISOMÉTRICO GERAL - " + melhor.ds.map(function (d) { return d.titulo.replace(/^ISOMÉTRICO GERAL - /, ""); }).join("; "), tipo: "isolinha", grupo: "isometricos", itens: melhor.ds.map(function (d, i) { return { rect: melhor.g.celulas[i], iso: d, titulo: d.titulo }; }) });
        return out;
      }
    }
    inteiros.forEach(function (d) { out.desenhos.push(d); out.defs.push({ id: d.id, titulo: d.titulo, tipo: "iso", iso: d, grupo: "isometricos" }); });
    return out;
  }
  /* ⚠ OS GERAIS E O ESQUEMA VERTICAL NUMA FOLHA (27/12/2026, A3 de um banheiro): água, esgoto e esquema saíam em três folhas com 70 % em branco, cada uma repetindo a legenda na faixa acima do
     carimbo. A faixa vira a terceira célula. São testadas as arrumações possíveis (o esquema na faixa e os isométricos na folha; ou o esquema ao lado de um isométrico e o outro na faixa) e fica a
     que deixa o MENOR isométrico maior; se nenhuma chega a K2.geralIso.kJunto mm por metro, cada um segue na folha dele.
     o: { geo, refaz(id, célula) → desenho, faixa: retângulo | null, cx: { rede, ix, colunas, pavs, modelo }, avisos } */
  function juntarGeralEsquema(defs, o) {
    var CP = K2.compacta, KG = K2.geralIso, a = o.geo.area, g = K2.auto.gap, esq = defs.filter(function (d) { return d.tipo === "esquema"; });
    var dosIsos = defs.filter(function (d) { return (d.tipo === "iso" && d.iso && d.iso.geral) || (d.tipo === "isolinha" && arr(d.itens).every(function (q) { return q.iso && q.iso.geral; })); });
    var semEsq = !esq.length && !!o.semEsquema;   /* o corte esquemático do sanitário tomou o lugar do esquema: os isométricos gerais continuam dividindo a folha */
    if (!o.refaz || !o.faixa || (!semEsq && esq.length !== 1) || (esq[0] && esq[0].pontos) || !dosIsos.length || defs.indexOf(dosIsos[0]) === 0) return defs;   /* na 1ª folha a faixa é da legenda */
    var isos = []; dosIsos.forEach(function (d) { if (d.tipo === "iso") isos.push({ id: d.iso.id, titulo: d.titulo }); else d.itens.forEach(function (q) { isos.push({ id: q.iso.id, titulo: q.titulo }); }); });
    if (isos.length > 2 || (semEsq && isos.length < 2)) return defs;
    var nc = colunasDoEsquema(o.cx.rede, o.cx.ix, o.cx.colunas), wE = Math.max(CP.esqLargMin, nc * K2.espacoColuna + CP.esqFolga, caixasReais(o.cx.modelo).length * (K2.larguraCaixaEsq + 8)), melhor = null;   // hid:ok respiro entre caixas (o de juntarEsquemaQuadro)
    function servem(cel) { return cel.w >= wE - 0.5 && cel.h >= CP.esqAltMin && escalaEsquema(o.cx, cel.h) >= CP.esqKvMin; }
    function tenta(celEsq, cels) {
      if ((celEsq && !servem(celEsq)) || cels.length !== isos.length) return;
      var ds = isos.map(function (q, i) { return cels[i].w > 0 ? o.refaz(q.id, cels[i]) : null; }), ks = ds.map(function (d) { return d && d.coube ? d.mmPorM : 0; }), k = Math.min.apply(null, ks), soma = ks.reduce(function (s, v) { return s + v; }, 0);
      if (k >= KG.kJunto && (!melhor || k > melhor.k || (k === melhor.k && soma > melhor.soma))) melhor = { k: k, soma: soma, esq: celEsq, cels: cels, ds: ds };
    }
    var dir = { x: a.x + a.w - wE, y: a.y, w: wE, h: a.h }, esqd = { x: a.x, y: a.y, w: a.w - wE - g, h: a.h }, inteira = { x: a.x, y: a.y, w: a.w, h: a.h };
    if (semEsq) {
      tenta(null, [inteira, o.faixa]); tenta(null, [o.faixa, inteira]);
      [gradeIsoLinha(a, 2), gradeEmPe(a, 2)].concat(KG.fatias.map(function (f) { return gradeDesigual(a, f); })).forEach(function (gr) { tenta(null, gr.celulas); });
    } else if (isos.length === 1) { tenta(o.faixa, [inteira]); tenta(dir, [esqd]); }
    else {
      tenta(dir, [esqd, o.faixa]); tenta(dir, [o.faixa, esqd]);
      [gradeIsoLinha(a, 2), gradeEmPe(a, 2)].concat(KG.fatias.map(function (f) { return gradeDesigual(a, f); })).forEach(function (gr) { tenta(o.faixa, gr.celulas); });
    }
    if (!melhor) return defs;
    var naFaixa = (melhor.esq && melhor.esq === o.faixa) || melhor.cels.indexOf(o.faixa) >= 0, primeiro = dosIsos[0];
    var nova = { id: "iso-geral", titulo: (isos.length > 1 ? "ISOMÉTRICOS GERAIS" : isos[0].titulo) + (semEsq ? "" : " E ESQUEMA VERTICAL"), tipo: "isolinha", grupo: "isometricos", itens: isos.map(function (q, i) { return { rect: melhor.cels[i], iso: melhor.ds[i], titulo: q.titulo }; }).concat(semEsq ? [] : [{ rect: melhor.esq, esquema: true, titulo: "ESQUEMA VERTICAL" }]).sort(function (p, q) { return p.rect.x - q.rect.x || p.rect.y - q.rect.y; }) };   /* numeradas na ordem da leitura */
    if (naFaixa) { nova.usaColuna = true; nova.rectColuna = o.faixa; }
    o.avisos.push((semEsq ? "Isométricos gerais" : "Isométrico geral e esquema vertical") + " na mesma folha: " + (dosIsos.length + esq.length - 1) + " folha(s) a menos.");
    var fora = dosIsos.slice(1).concat(esq);
    return defs.filter(function (d) { return fora.indexOf(d) < 0; }).map(function (d) { return d === primeiro ? nova : d; });
  }
  /* ⚠ O ISOMÉTRICO GERAL NA FAIXA DO CORTE E DO RESERVATÓRIO (27/12/2026): as duas folhas repetiam na faixa acima do carimbo a tabela de símbolos de tubo unifilar, que elas não usam (o desenho é a peça
     em escala, com o nome escrito), e os dois gerais gastavam outra folha. Cada geral vai para a faixa de uma delas, se couber com K2.geralIso.kJunto mm por metro ou mais; só vale quando TODOS os
     gerais acham lugar, porque sobrar um não tira folha nenhuma. */
  function geraisNaFaixa(defs, o) {
    var isos = [], sai = [], KG = K2.geralIso, casa = defs.filter(function (d, i) { return i > 0 && d.vistas && !d.geo && !d.usaColuna && /^(corte-sanitario|reservatorio)$/.test(d.tipo); });
    defs.forEach(function (d) {
      if (d.tipo === "iso" && d.iso && d.iso.geral) { isos.push({ id: d.iso.id, titulo: d.titulo, sis: d.iso.sistema }); sai.push(d); }
      else if (d.tipo === "isolinha" && arr(d.itens).length && d.itens.every(function (q) { return q.iso && q.iso.geral; })) { d.itens.forEach(function (q) { isos.push({ id: q.iso.id, titulo: q.titulo, sis: q.iso.sistema }); }); sai.push(d); }
    });
    if (!o.refaz || !o.faixa || !isos.length || isos.length > casa.length || defs.indexOf(sai[0]) === 0) return defs;
    /* a água fria acompanha o reservatório; o esgoto, o corte */
    isos.sort(function (p, q) { return (/^agua/.test(txt(p.sis)) ? 0 : 1) - (/^agua/.test(txt(q.sis)) ? 0 : 1); });
    var livres = casa.slice(), pares = isos.map(function (q) { var agua = /^agua/.test(txt(q.sis)), h = livres.filter(function (d) { return (d.tipo === "reservatorio") === agua; })[0] || livres[0]; livres.splice(livres.indexOf(h), 1); var d1 = o.refaz(q.id, o.faixa); return { q: q, h: h, d: d1 && d1.coube && d1.mmPorM >= KG.kJunto ? d1 : null }; });
    if (pares.some(function (p) { return !p.d; })) return defs;
    pares.forEach(function (p) { p.h.isoFaixa = { rect: o.faixa, iso: p.d, titulo: p.q.titulo }; p.h.usaColuna = true; p.h.rectColuna = o.faixa; p.h.titulo += " E " + p.q.titulo.replace(/ - /, " DE "); });
    o.avisos.push("Isométrico geral na faixa da folha do corte e do reservatório: " + sai.length + " folha(s) a menos.");
    return defs.filter(function (d) { return sai.indexOf(d) < 0; });
  }
  /* duas células lado a lado, a primeira com a fração f da largura */
  function gradeDesigual(a, f) {
    var g = K2.auto.gap, ch = a.h - K2.titulo, w1 = (a.w - g) * f;
    return { celulas: [{ x: a.x, y: a.y + K2.titulo, w: w1, h: ch }, { x: a.x + w1 + g, y: a.y + K2.titulo, w: a.w - g - w1, h: ch }] };
  }
  /* n células uma embaixo da outra, na largura toda (a rede comprida e baixa cabe maior assim do que lado a lado) */
  function gradeEmPe(a, n) {
    var g = K2.auto.gap, ch = (a.h - K2.titulo - (n - 1) * g) / n, out = [], i;
    for (i = 0; i < n; i++) out.push({ x: a.x, y: a.y + K2.titulo + i * (ch + g), w: a.w, h: ch });
    return { celulas: out, cw: a.w, ch: ch };
  }
  /* quem usa a faixa acima do carimbo, da 2ª folha em diante: as tabelas do ambiente (js/hidcaderno.js decide se cabem), os DETALHES TÍPICOS (a folha própria deles, meio
     vazia, some) na primeira folha de isométrico em que caibam, e uma vista do mosaico (as outras crescem) */
  function usarColuna(defs, geo, r, prefixo, temQr, avisos) {
    var iD = -1, nD = 0; defs.forEach(function (df, i) { if (df.tipo === "detalhes") { iD = i; nD++; } });
    var posto = false;
    defs.forEach(function (df, i) {
      if (df.tipo === "ambientes") { if (i === 0) df.rectColuna = null; return; }   /* a faixa dela já foi medida (defsDoCaderno); a 1ª folha leva a legenda completa ali */
      if (i === 0 || df.geo) return;
      var rc = faixaDaFolha(geo, df, r, prefixo, temQr); if (!rc) return;
      if (df.tipo !== "perspectiva" && df.tipo !== "mosaico") return;
      if (iD >= 0 && nD === 1 && !posto && layoutDetalhes({ area: rc }, r).folhas === 1) { df.rectColuna = rc; df.usaColuna = true; df.detalhesNaColuna = true; posto = true; return; }
      if (df.tipo === "mosaico" && df.celulas.length > 1) {
        /* a vista que perde menos na faixa (a de maior escala nela) vai para lá; as outras dividem a área grande */
        var gr = gradeMosaico(geo.area, df.celulas.length - 1), ordem = df.celulas.map(function (ce, k) { return { ce: ce, k: k, e: escalaCelula(ce.pz, rc.w, rc.h) }; }).sort(function (p, q) { return q.e - p.e || p.k - q.k; });
        if (ordem[0].e < K2.auto.kCelulaMin) return;
        var j = 0; df.celulas.forEach(function (ce) { ce.rect = ce === ordem[0].ce ? rc : gr.celulas[j++]; });
        df.rectColuna = rc; df.usaColuna = true;
      }
    });
    if (posto) { avisos.push("Detalhes típicos ao lado do isométrico, acima do carimbo: uma folha a menos."); return defs.filter(function (df, i) { return i !== iD; }); }
    return defs;
  }
  /* o mesmo ambiente × tipo × sistema × pavimento duas vezes: fica a primeira (o gerador corrige) */
  function tirarDuplicadas(defs, avisos) {
    var vistos = {}, out = [];
    defs.forEach(function (df) {
      var ids = arr(df.ambientes).map(function (a) { return txt(a && (a.id || a.nome)); }).concat(df.ambiente ? [txt(df.ambiente)] : []);
      if (!ids.length || df.mosaico) { out.push(df); return; }
      var k = [df.tipo, df.grupo, ids.sort().join("+"), arr(df.grupos).join("+"), chavePav(df.pv), arr(df.sis).join("+"), txt(df.titulo)].join("|");
      if (vistos[k]) { avisos.push("Folha duplicada tirada: " + df.titulo + " (já existe)."); return; }
      vistos[k] = 1; out.push(df);
    });
    return out;
  }
  /* AUDITOR DA FOLHA: devolve { problemas: [{ codigo, texto, marca }], ocupacao, oculto }. marca = pendência da folha, mostrada na TELA */
  var AUDITA_OCUP = { planta: 1, cortes: 1, perspectiva: 1, esquemaIso: 1, mosaico: 1, ambientes: 1, incendio: 1, isoprancha: 1, esqquadro: 1 };
  function textosDoSvg(svg) { var o = [], re = /<text[^>]*>([^<]*)<\/text>/g, m; while ((m = re.exec(svg))) o.push(desesc(m[1])); return o; }
  function ocultoDaVista(ctx, pz) {
    if (!pz || !pz.b || !pz.pv || !pz.trs || !pz.trs.length) return null;
    if (pz.auto && pz.auto.pontos && pz.auto.pontos[pz.vista] != null && pz.auto.vista === pz.vista) return pz.auto.oculto;   /* a câmera automática já mediu esta vista: não refaz a conta */
    if (pz._oculto != null) return pz._oculto;   /* já medido neste pz (a mesma vista em mais de um lugar) */
    try { pz._oculto = oclusaoVista(ctx, { x0: pz.b.x0, x1: pz.b.x1, z0: pz.b.z0, z1: pz.b.z1 }, pz.pv, pz.vista, pz.trs).oculto; return pz._oculto; } catch (e) { return null; }
  }
  function auditarFolha(df, corpoSvg, geo, ctx) {
    var KA = K2.auto, prob = [], tipo = df.tipo, out = { problemas: prob, ocupacao: null, oculto: null };
    var tx = textosDoSvg(corpoSvg);
    if (tx.some(function (s) { return /^\s*\d+,\d{1,2} m\s*$|^\s*,\d\d m\s*$/.test(s); })) prob.push({ codigo: "BALAO_UI", texto: "balão de cota da tela impresso na folha", marca: true });
    if (tx.some(function (s) { return PROIBIDA_QUADRO.test(s); }) || ((tipo === "quadro" || tipo === "esqquadro") && ctx.pecaProibida)) prob.push({ codigo: "PECA_FORA_CATALOGO", texto: "peça fora do catálogo (tê de redução no esgoto: é junção 45° do catálogo)", marca: true });
    if (AUDITA_OCUP[tipo]) {
      var oc = ocupacaoSvg(corpoSvg, geo.area); out.ocupacao = oc;
      if (oc < KA.ocupVazia) prob.push({ codigo: "QUASE_VAZIA", texto: "folha quase vazia (" + Math.round(oc * 100) + " % do papel)", marca: true });
      else if (oc < KA.ocupMin) prob.push({ codigo: "BAIXA_OCUPACAO", texto: "pouco desenho (" + Math.round(oc * 100) + " % do papel) e sem outra folha para juntar", marca: false });
    }
    var pzs = tipo === "mosaico" ? arr(df.celulas).map(function (ce) { return ce.pz; }) : (df.persp ? [df.persp] : []), so = [], tot = 0, n0 = 0;
    pzs.forEach(function (pz) {
      var o = ocultoDaVista(ctx.c0, pz); if (o == null) return; tot += o; n0++; so.push(o);
      if (o > KA.ocultoMax) prob.push({ codigo: "ISO_OCULTO", texto: "isométrico com " + Math.round(o * 100) + " % do tubo oculto (limite " + Math.round(KA.ocultoMax * 100) + " %)", marca: true });
      var bb = ctx.casa; if (bb && pz.b && !(df.geral)) {
        var aA = (pz.b.x1 - pz.b.x0) * (pz.b.z1 - pz.b.z0), aC = Math.max(1e-6, (bb.x1 - bb.x0) * (bb.z1 - bb.z0));
        if (ctx.nAmb > 1 && aA / aC > KA.recorteCasaMax && !/FORA DOS AMBIENTES|GERAL/i.test(txt(df.titulo))) prob.push({ codigo: "RECORTE_CASA", texto: "recorte do isométrico pega a casa inteira (" + Math.round(aA / aC * 100) + " % da planta)", marca: true });
      }
    });
    if (n0) out.oculto = tot / n0;
    return out;
  }
  /* ------------------------------------------------------------ ENCHE A FOLHA (28/12/2026)
   * O Rogério: o jogo de um banheiro só, em A0, saía em 5 folhas quase vazias com os desenhos miúdos. Dois passos, nesta ordem, e nenhum deles piora folha apertada (só aceitam o que CABE):
   *   1) o desenho em escala sobe para a maior escala normal que cabe na folha dele (texto, tag e cota continuam com a altura em mm de sempre);
   *   2) o que é sem escala (quadro, detalhes típicos, isométricos) é desenhado numa área menor e ampliado por UM fator, texto junto, até encher; a caixa de inspeção 1:5 fica em 1:5; Nenhum dos dois junta folhas. */
  function escalaAcima(e) { var L = K2.enche.escalas; for (var i = 0; i < L.length; i++) if (L[i] < e) return L[i]; return null; }
  function areaDasVistas(df, a) { return df.pontos ? { x: a.x, y: a.y, w: a.w, h: df.pontosY - K2.blocoEntre } : a; }
  /* as vistas numa folha só, na ordem delas; se não couber, da mais alta para a mais baixa (a prateleira aproveita melhor). Devolve as CÓPIAS posicionadas, na ordem original, ou null */
  function caberEmUma(itens, a) {
    var ORD = [null, function (p, q) { return q.h - p.h || q.w - p.w; }, function (p, q) { return q.w - p.w || q.h - p.h; }], vao = null;
    for (var i = 0; i < ORD.length; i++) {
      var cp = copiaItens(itens), f = empacotar(ORD[i] ? cp.slice().sort(ORD[i]) : cp, a, true);
      if (f.length !== 1) continue;
      var r = { itens: cp, ocupacao: f[0].ocupacao };
      if (!cp.some(function (it) { return it.linha === "livre"; })) return r;
      vao = vao || r;
    }
    return vao;
  }
  /* o respiro igual entre as vistas e nas margens (sem passar de vaoMax: espalhar demais abre buraco no meio). A folha com vista encaixada no vão segue centrada em bloco */
  function distribuirVistas(itens, a) {
    if (itens.some(function (it) { return it.linha === "livre"; })) return;
    var linhas = {}, ys = [], G = K2.entreVistas, E = K2.enche;
    itens.forEach(function (it) { var k = String(it.linha); if (!linhas[k]) { linhas[k] = []; ys.push(k); } linhas[k].push(it); });
    ys.sort(function (p, q) { return +p - +q; });
    var hs = ys.map(function (k) { return Math.max.apply(null, linhas[k].map(function (it) { return it.h; })); }), soma = hs.reduce(function (x, y) { return x + y; }, 0), nL = ys.length;
    var gy = Math.max(G, Math.min(E.vaoMax, (a.h - soma) / (nL + 1))), y = Math.max(0, (a.h - soma - gy * (nL - 1)) / 2);
    ys.forEach(function (k, i) {
      var l = linhas[k].slice().sort(function (p, q) { return p.px - q.px; }), sw = l.reduce(function (x, it) { return x + it.w; }, 0), gx = Math.max(G, Math.min(E.vaoMax, (a.w - sw) / (l.length + 1))), x = Math.max(0, (a.w - sw - gx * (l.length - 1)) / 2);
      l.forEach(function (it) { it.px = x; it.py = y; it.linha = y; x += it.w + gx; });
      y += hs[i] + gy;
    });
  }
  /* ⚠ o desenho maior só vale se disser TUDO o que dizia: no reservatório em 1:20 o rotulador deixava de fora "Apoio: ver projeto estrutural" e um "sem tubo no modelo".
     Compara palavra por palavra (o título quebra diferente em outra largura), sem contar o número da escala nem o valor de cota (na escala maior a cadeia se divide em trechos que antes eram um só) */
  /* "/", "Proj." e "Projeto:" são só o jeito de escrever a pressão em duas ou em quatro linhas (js/hiddetreal.js, formas); quem some com a pressão perde "Pm" e "Pju", e isso continua contando */
  function palavrasDe(T) {
    var o = {}, re = /<text[^>]*>([^<]*)<\/text>/g, s0 = T.s.join(""), m;
    while ((m = re.exec(s0))) m[1].replace(/1\s*:\s*\d+/g, "").split(/\s+/).forEach(function (w) { if (w && !/^(\d+,\d+|\/|Proj\.|Projeto:)$/.test(w)) o["$" + w] = (o["$" + w] || 0) + 1; });
    return o;
  }
  /* repete: as palavras do cabeçalho que sai uma vez por COLUNA — com letra maior há menos colunas, e basta continuarem escritas */
  function dizTudo(novo, velho, repete) { var a = palavrasDe(novo), b = palavrasDe(velho), k; for (k in b) if ((a[k] || 0) < (repete && repete.test(k) && a[k] ? 1 : b[k])) return false; return true; }
  function vistaSozinha(ctx, geo, it) {
    var T = folhaNova(estilo()), chk = { tubos: [], cotas: [] }, nA = ctx.avisos.length, nP = arr(ctx.prims).length;
    /* ⚠ 28/12/2026: a tentativa também "desenha a elevação". O número da marca é o do PRIMEIRO desenho (ELEV_NUM), e na folha de ensaio ele é sempre 1: a planta saía com todas as marcas "1" */
    var elev = ELEV_NUM, nCh = CH_FOLHA.length; ELEV_NUM = {};
    T._kFolha = kTitPapel(geo); T._area = geo.area;
    it.desenhar(T, 0, 0, chk); if (T.resolverRotulos) T.resolverRotulos(chk);
    ctx.avisos.length = nA; if (ctx.prims) ctx.prims.length = nP; ELEV_NUM = elev; CH_FOLHA.length = nCh;
    return { T: T, chk: chk };
  }
  /* corte/elevação não passa muito da planta da mesma folha (a elevação em 1:10 ao lado da planta em 1:50 tomava a folha); sem planta na folha, sem teto */
  function tetoDaPlanta(df) {
    var L = K2.enche.escalas, p = df.vistas.filter(function (it) { return it.ref && it.ref.g === "planta"; }).map(function (it) { return it.ref.e; });
    if (!p.length) return 0;
    var i = L.indexOf(Math.min.apply(null, p));
    return i < 0 ? 0 : L[i + K2.enche.acimaDaPlanta] || 0;
  }
  /* PASSO 1: sobe a escala, um grupo de cada vez (sempre o que está menor no papel). As PLANTAS têm a mesma escala em todas as folhas (sobem juntas ou não sobem) */
  function encherVistas(defs, geo, cfg, ctx) {
    if (!K2.enche.ligado) return;
    /* ⚠ 28/12/2026 (projeto real: "Escala da planta" em 1:20 e a folha com metade vazia): a escala fixa vale só para a PLANTA. Antes ela desligava o enchimento inteiro e
       corte, elevação e reservatório ficavam miúdos junto */
    var ORD = ["planta", "corte", "reserv", "corte-san"], travado = num(cfg.escala, null) ? { planta: 1 } : {}, mudou = [], alvo = defs.map(function (df, i) { return { df: df, i: i }; }).filter(function (o) { return o.df.vistas && !o.df.geo; });
    function chave(o, it) { return it.ref.g === "planta" ? "planta" : o.i + "|" + it.ref.g.split(":")[0]; }   /* as caixas d'água da mesma folha sobem juntas, na mesma escala */
    for (var volta = 0; volta < 60; volta++) {   // hid:ok teto de voltas (escalas × grupos)
      var alvoK = null, pior = 0, ordK = 9;   /* hid:ok índice acima de qualquer grupo */
      alvo.forEach(function (o) { o.df.vistas.forEach(function (it) {
        if (!it.ref) return; var k = chave(o, it); if (travado[k]) return; var oo = ORD.indexOf(it.ref.g.split(":")[0]);
        if (it.ref.e > pior || (it.ref.e === pior && oo < ordK)) { pior = it.ref.e; alvoK = k; ordK = oo; }
      }); });
      if (!alvoK) break;
      var prox = escalaAcima(pior); if (!prox || alvoK !== "planta" && alvo.some(function (o) { return o.df.vistas.some(function (it) { return it.ref && chave(o, it) === alvoK; }) && prox < tetoDaPlanta(o.df); })) { travado[alvoK] = 1; continue; }
      var nAv = ctx.avisos.length, nPr = arr(ctx.prims).length, novas = [], ok = true;
      alvo.forEach(function (o) {
        if (!ok || !o.df.vistas.some(function (it) { return it.ref && chave(o, it) === alvoK && it.ref.e > prox; })) return;
        var a = areaDasVistas(o.df, geo.area), feitos = [], lista = o.df.vistas.map(function (it) {
          if (!it.ref || chave(o, it) !== alvoK || it.ref.e <= prox) return it;
          var f0 = feitos.filter(function (f) { return f.m === it.ref.monta; })[0]; if (!f0) feitos.push(f0 = { m: it.ref.monta, L: it.ref.monta(prox) });   /* cada vista tem a sua função de refazer (só as três do reservatório dividem uma) */
          var nv = f0.L && f0.L[it.ref.i];
          if (!nv || nv.w > a.w || nv.h > a.h) { ok = false; return it; }
          nv._pv = it._pv; if (it.naoLiberado) nv.naoLiberado = it.naoLiberado;
          var dv = vistaSozinha(ctx, geo, it), dn = vistaSozinha(ctx, geo, nv);
          if (!dizTudo(dn.T, dv.T) || defeitosDe(dn) > defeitosDe(dv)) ok = false;
          return nv;
        });
        if (!ok) return;
        var c1 = caberEmUma(lista, a); if (!c1) { ok = false; return; }
        novas.push({ o: o, itens: c1.itens, ocupacao: c1.ocupacao, a: a });
      });
      if (!ok || !novas.length) { travado[alvoK] = 1; ctx.avisos.length = nAv; if (ctx.prims) ctx.prims.length = nPr; continue; }
      var jaDito = ctx.avisos.slice(0, nAv); ctx.avisos.splice.apply(ctx.avisos, [nAv, ctx.avisos.length - nAv].concat(ctx.avisos.slice(nAv).filter(function (m) { return jaDito.indexOf(m) < 0; })));   /* remontar a vista repete os recados dela */
      novas.forEach(function (q) { q.o.df.vistas = q.itens; q.o.df.ocupacao = q.ocupacao; if (mudou.indexOf(q.o) < 0) mudou.push(q.o); });
    }
    mudou.forEach(function (o) { var a = areaDasVistas(o.df, geo.area); plantasEmCima(o.df.vistas, a); distribuirVistas(o.df.vistas, a); });
    alvo.forEach(function (o) {
      var a = areaDasVistas(o.df, geo.area);
      alinharPlantas(o.df.vistas, a);
      /* a folha só de cortes esquemáticos começa no alto à esquerda (no meio da folha sobrava um branco em cima) */
      if (o.df.tipo === "corte-sanitario" && !o.df.pontos && !o.df.notasArea && !o.df.notasNaColuna && o.df.vistas.length) {
        var mx = Math.min.apply(null, o.df.vistas.map(function (it) { return it.px; })), my = Math.min.apply(null, o.df.vistas.map(function (it) { return it.py; }));
        o.df.vistas.forEach(function (it) { it.px -= mx; it.py -= my; });
      }
    });
  }
  /* ⚠ a ordem de leitura vale mais que o encaixe apertado: plantas na linha de cima, o resto embaixo na ordem dos números, quando cabe. No banheiro em A0 o corte ficava sozinho no meio
     com um quadrante vazio; na casa em A0 os cortes 7 e 8 saíam em cima e as plantas 1 e 2 embaixo, trocadas */
  function plantasEmCima(itens, a) {
    var G = K2.entreVistas, pl = itens.filter(function (it) { return it.tipo === "planta"; }), ou = itens.filter(function (it) { return it.tipo !== "planta"; });
    if (pl.length < 2 || ou.length < 2) return;
    var linhas = [pl], atual = [], w = 0;
    ou.forEach(function (it) {
      if (atual.length && w + G + it.w > a.w) { linhas.push(atual); atual = []; w = 0; }
      w += (atual.length ? G : 0) + it.w; atual.push(it);
    });
    linhas.push(atual);
    function larg(L) { return L.reduce(function (s0, it) { return s0 + it.w; }, 0) + G * (L.length - 1); }
    function alt(L) { return Math.max.apply(null, L.map(function (it) { return it.h; })); }
    if (linhas.some(function (L) { return larg(L) > a.w; }) || linhas.reduce(function (s0, L) { return s0 + alt(L); }, 0) + G * (linhas.length - 1) > a.h) return;
    var y = 0;
    linhas.forEach(function (L) { var x = 0; L.forEach(function (it) { it.px = x; it.py = y; it.linha = y; x += it.w + G; }); y += alt(L) + G; });
  }
  /* as plantas da mesma linha alinham pela PAREDE (a de esgoto, com tubo passando do cômodo para cima, começava mais alto que a de água fria) */
  function alinharPlantas(itens, a) {
    var linhas = {}, col = itens.filter(function (it) { return it.tipo === "planta"; });
    /* a planta 2 (esgoto) saía em cima da planta 1 (água fria): empilhadas na mesma coluna, a ordem de leitura é a dos números */
    if (col.length === 2 && Math.abs(col[0].px - col[1].px) < 1 && col[0].py > col[1].py && col[1].py + col[0].h + (col[0].py - col[1].py - col[1].h) + col[1].h <= a.h) {   /* hid:ok mesmo x no papel */
      var vao = col[0].py - col[1].py - col[1].h, topo = col[1].py;
      col[0].py = topo; col[1].py = topo + col[0].h + vao; col[0].linha = col[0].py; col[1].linha = col[1].py;
    }
    itens.forEach(function (it) { if (it.tipo === "planta" && it.bbY0 != null) (linhas[Math.round(it.py)] = linhas[Math.round(it.py)] || []).push(it); });
    Object.keys(linhas).forEach(function (k) {
      var L = linhas[k]; if (L.length < 2) return;
      /* a planta 1 (água fria) à esquerda da 2: duas vizinhas trocadas destrocam sem mexer no resto */
      /* ⚠ 28/12/2026: com o corte maior que a planta (escala fixa) elas ficam separadas na linha; a 2 à esquerda da 1 vale para qualquer vão, desde que nada entre as duas seja coberto */
      if (L.length === 2 && L[0].px > L[1].px && L[0].px >= L[1].px + L[1].w) {
        var x0 = L[1].px, x1 = L[0].px + L[0].w - L[1].w;   /* a 1 vai para a borda da esquerda, a 2 para a da direita: o vão continua o mesmo */
        if (itens.every(function (q) { return L.indexOf(q) >= 0 || [[x0, L[0]], [x1, L[1]]].every(function (z) { var it = z[1]; return z[0] + it.w <= q.px || q.px + q.w <= z[0] || it.py + it.h <= q.py || q.py + q.h <= it.py; }); })) { L[0].px = x0; L[1].px = x1; }
      }
      var y0 = Math.min.apply(null, L.map(function (it) { return it.bbY0; })), topo = Math.min.apply(null, L.map(function (it) { return it.py; }));
      var novo = L.map(function (it) { return topo + it.bbY0 - y0; });
      var cabe = L.every(function (it, i) {
        if (novo[i] + it.h > a.h) return false;
        return itens.every(function (q) { return L.indexOf(q) >= 0 || it.px + it.w <= q.px || q.px + q.w <= it.px || novo[i] + it.h <= q.py || q.py + q.h <= novo[i]; });
      });
      if (cabe) L.forEach(function (it, i) { it.py = novo[i]; });
    });
  }
  /* o SVG do desenhador ampliado k vezes a partir de (sx, sy), levado para (tx, ty). A pena fina fica como está; a faixa larga (o tubo no diâmetro) cresce junto */
  function ampliaSvg(str, k, sx, sy, tx, ty) {
    function X(v) { return n(tx + (+v - sx) * k); }
    function Y(v) { return n(ty + (+v - sy) * k); }
    function L(v) { return n(+v * k); }
    function pares(t) { var i = 0; return t.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, function (v) { return i++ % 2 ? Y(v) : X(v); }); }
    function caminho(d) {
      return d.replace(/([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g, function (m0, c1, resto) {
        var rel = c1 !== c1.toUpperCase(), u = c1.toUpperCase(), i = 0;
        return c1 + resto.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, function (v) {
          var j = i++;
          if (u === "A") { var q = j % 7; return q < 2 ? L(v) : q < 5 ? v : (rel ? L(v) : (q === 5 ? X(v) : Y(v))); }   // hid:ok os 7 números do arco
          if (rel) return L(v);
          if (u === "H") return X(v); if (u === "V") return Y(v);
          return j % 2 ? Y(v) : X(v);
        });
      });
    }
    return String(str).replace(/<(line|rect|circle|polygon|polyline|path|image|text|g)\b[^>]*>/g, function (tag) {
      return tag.replace(/ (x|x1|x2|cx|data-x)="([^"]*)"/g, function (m0, a, v) { return " " + a + '="' + X(v) + '"'; })
        .replace(/ (y|y1|y2|cy|data-y)="([^"]*)"/g, function (m0, a, v) { return " " + a + '="' + Y(v) + '"'; })
        .replace(/ (width|height|r|rx|ry|font-size|data-w|data-h|data-off)="([^"]*)"/g, function (m0, a, v) { return " " + a + '="' + L(v) + '"'; })
        .replace(/ stroke-width="([^"]*)"/g, function (m0, v) { return ' stroke-width="' + (+v > K2.enche.penaMax ? L(v) : v) + '"'; })
        .replace(/ (points|data-pts)="([^"]*)"/g, function (m0, a, v) { return " " + a + '="' + pares(v) + '"'; })
        .replace(/ d="([^"]*)"/g, function (m0, v) { return ' d="' + caminho(v) + '"'; })
        .replace(/rotate\((\S+?)[ ,]+(\S+?)[ ,]+(\S+?)\)/g, function (m0, a, x, y) { return "rotate(" + a + " " + X(x) + " " + Y(y) + ")"; });
    });
  }
  function folhaNova(E) { return marcarCamadas(new (AP().Desenho)(E, [])); }
  /* a caixa do que há no desenhador (traço, peça, foto e texto) */
  function caixaDoDesenho(T) {
    var b = caixaDoSvg('<g data-corpo="1">' + T.s.join("")) || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    arr(T.tb).forEach(function (q) { b.x0 = Math.min(b.x0, q[0]); b.y0 = Math.min(b.y0, q[1]); b.x1 = Math.max(b.x1, q[2]); b.y1 = Math.max(b.y1, q[3]); });   /* hid:ok apresentação da folha (mm de papel) */
    return b.x1 >= b.x0 ? b : null;
  }
  /* amplia o desenhador T (e o que a conferência usa) e o junta a D; k = 1 é só mover */
  function juntarDesenho(D, chk, T, chk2, k, sx, sy, tx, ty) {
    function par(q) { for (var i = 0; i + 1 < q.length && i < 4; i += 2) { q[i] = tx + (q[i] - sx) * k; q[i + 1] = ty + (q[i + 1] - sy) * k; } return q; }   // hid:ok dois pontos por segmento/caixa
    T.s.forEach(function (t) { D.s.push(ampliaSvg(t, k, sx, sy, tx, ty)); });
    marcarVistos(D, Object.keys(T._vistos || {}));
    arr(T.caixas).forEach(function (q) { q.p.forEach(par); if (D.caixas) D.caixas.push(q); });
    arr(T.tb).forEach(function (q) { D.tb.push(par(q)); });
    arr(T.sg).forEach(function (q) { D.sg.push(par(q)); });
    if (!chk || !chk2) return;
    Object.keys(chk2).forEach(function (nm) {
      var v = chk2[nm];
      if (typeof v === "number") { chk[nm] = (chk[nm] || 0) + v; return; }
      if (!Array.isArray(v)) { chk[nm] = v; return; }
      chk[nm] = arr(chk[nm]); v.forEach(function (q) { chk[nm].push(Array.isArray(q) ? par(q) : q); });
    });
  }
  function podeAmpliar(T) { return !/transform="(translate|scale|matrix)/.test(T.s.join("")); }
  /* desenha num desenhador à parte (com o posicionador de rótulos dele já resolvido), para medir, ampliar ou mover depois */
  function aParte(c, desenharEm) {
    var T = folhaNova(c.D.E), chk2 = { tubos: [], cotas: [] }, cc = {}, k; for (k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cc[k] = c[k];
    T._kFolha = c.D._kFolha; T._area = c.D._area; T._nVistaRv = c.D._nVistaRv; T._nBloco = c.D._nBloco; T._nClip = c.D._nClip; cc.D = T; cc.chk = chk2; cc.avisos = []; cc.prims = [];
    var res = desenharEm(cc);
    if (T.resolverRotulos) T.resolverRotulos(chk2);
    return { T: T, chk: chk2, c: cc, res: res, caixa: caixaDoDesenho(T) };
  }
  function defeitosDe(q) { var cf = conferirFolha(q.T.caixas || [], q.chk); return AP().sobreposicoes(q.T.caixas || []).length + cf.rotuloTubo.length + cf.rotuloCota.length; }
  /* PASSO 2 (quadro, detalhes): o que é SEM ESCALA, arrumado para a área VIRTUAL va (a real ÷ k). null = não cabe numa página */
  function arranjoSemEscala(c, df, va) {
    var o = {}, k, CP = K2.compacta; for (k in df) if (Object.prototype.hasOwnProperty.call(df, k)) o[k] = df[k];
    function detCabe(area) { var lay = layoutDetalhes({ area: area }, c.r); return lay.folhas === 1 && !lay.semLugar && lay.cw >= K2.enche.celDet; }
    if (df.tipo === "detalhes") return detCabe(va) ? o : null;
    if (df.tipo === "pressoes") return AN().encaixePontos(df.linhas, va.w, va.h, K2.titulo, apiAN()) ? o : null;
    if (df.tipo === "quadro") {
      var pq = paginarCartoes({ geo: { area: va } }, df.lq); if (!pq || pq.paginas.length !== 1) return null;
      o.pagina = pq.paginas[0]; o.cartoes = pq; o.nCol = pq.nCol; o.linha = pq.linha; o.larg = pq.larg;
      if (df.pontos) {   /* o quadro de pressões acompanha o fim dos cartões na área virtual */
        o.pontosY = fimDosCartoes(pq, o.pagina); var enc = AN().encaixePontos(df.pontos, va.w, va.h - o.pontosY, K2.titulo, apiAN()); if (!enc) return null; o.pontosCols = enc.cols;
      }
      return o;
    }
    /* ⚠ 28/12/2026 (projeto real, folha de quadro e detalhes com um terço em branco): devolvia só a PRIMEIRA largura de detalhes que cabia, três painéis lado a lado; na área menor o painel fica baixo
       e perde a tabela de códigos, a ampliação é recusada ("não diz tudo") e a folha ficava sempre em 1. Devolve TODAS as arrumações que cabem e quem desenha fica com a primeira que diz tudo */
    var temD = df.regioes.some(function (r) { return r.tipo === "detalhes"; }), wDs = temD ? [CP.detLarg * 3, CP.detLarg * 2, CP.detLarg] : [0], i, todas = [];   /* hid:ok apresentação da folha (mm de papel) */
    for (i = 0; i < wDs.length; i++) {
      var wD = wDs[i]; if (wD && !detCabe({ x: 0, y: 0, w: wD, h: va.h })) continue;
      var sobra = va.w - wD - (temD ? CP.gapMin : 0) - 8; if (sobra <= 0) continue;   // hid:ok a mesma folga de juntarEsquemaQuadro
      var p2 = QUA().menorLargura(df.lq, { w: sobra, h: areaCartoes(va).h }, fiacaoQuadro(null)); if (!p2 || p2.paginas.length !== 1) continue;
      var nB = temD ? 2 : 1, soma = p2.larg.total + wD, gap = Math.min(K2.enche.vaoMax, (va.w - soma) / (nB + 1)), x = va.x + (va.w - soma - gap * (nB - 1)) / 2;
      var q = {}; for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) q[k] = o[k];
      q.pagina = p2.paginas[0]; q.cartoes = p2; q.linha = p2.linha; q.larg = p2.larg; q.regioes = [{ tipo: "quadro", x: x, w: p2.larg.total }];
      if (wD) q.regioes.push({ tipo: "detalhes", x: x + p2.larg.total + gap, w: wD });
      todas.push(q);
    }
    return todas.length ? todas : null;
  }
  function soSemEscala(df) {
    if (!df || df.geo || (df.pontos && !df.pontosCresce) || df.notasArea || df.detalhesNaColuna || df.usaColuna) return false;
    if (df.tipo === "detalhes") return !df.parte && /^[^(]*$/.test(txt(df.titulo));   /* uma página só */
    if (df.tipo === "pressoes") return /^[^(]*$/.test(txt(df.titulo));   /* a tabela de pressões sozinha saía com a letra miúda no canto da folha */
    if (df.tipo === "quadro") return !!(df.cartoes && df.pagina && df.lq && /^[^(]*$/.test(txt(df.titulo)));
    return df.tipo === "esqquadro" && !!(df.lq && df.cartoes) && arr(df.regioes).every(function (r) { return r.tipo === "quadro" || r.tipo === "detalhes"; });
  }
  /* tenta o maior fator; devolve o resultado da folha já desenhada em c.D, ou null (quem chama desenha como sempre) */
  function encherSemEscala(c, df, desenharDef) {
    if (!K2.enche.ligado || !soSemEscala(df)) return null;
    var a = c.geo.area, E = K2.enche, cit0 = EXISTE && EXISTE.citReal, base = null, i;
    function geoDe(area) { var g = {}, k; for (k in c.geo) if (Object.prototype.hasOwnProperty.call(c.geo, k)) g[k] = c.geo[k]; g.area = area; return g; }
    for (i = 0; i < E.passos.length; i++) for (var j = 0, vs = [null]; j < vs.length; j++) {
      var k = E.passos[i], va = { x: a.x, y: a.y, w: a.w / k, h: a.h / k }, q = null, fora = [];
      if (cit0) EXISTE.citReal = { w: cit0.w / k, h: cit0.h / k };   /* a caixa de inspeção em 1:5 não amplia: o lugar dela é reservado já reduzido */
      try {
        if (!j) vs = [].concat(arranjoSemEscala(c, df, va) || [null]);
        var v = vs[j];
        if (v) q = aParte(c, function (cc) { cc.geo = geoDe(va); cc.citFora = fora; cc.quadroPagina = v.pagina; cc.quadroCartoes = v.cartoes || null; cc.quadroNCol = v.nCol; cc.quadroLinha = v.linha; cc.quadroLarg = v.larg; cc.parte = v.parte; return desenharDef(cc, v); });
      } catch (eZ) { q = null; } finally { if (cit0) EXISTE.citReal = cit0; }
      /* ⚠ a caixa de inspeção em 1:5 (`fora`) conta junto no encaixe e no centro (28/12/2026, HID-04 no ar na 1.2.651): medindo só o resto, a ampliação centrava os outros
         detalhes e o da caixa, que fica à esquerda deles, ia para fora da folha (título em x = -111 mm) */
      var b = q && q.caixa;
      if (b && !E.foraMutante) fora.forEach(function (f) { b = { x0: Math.min(b.x0, f.px), y0: Math.min(b.y0, f.py), x1: Math.max(b.x1, f.px + f.cw), y1: Math.max(b.y1, f.py + f.ch) }; });
      if (!b || !podeAmpliar(q.T) || b.x0 < va.x - E.tol || b.y0 < va.y - E.tol || b.x1 > va.x + va.w + E.tol || b.y1 > va.y + va.h + E.tol) continue;
      /* ⚠ a base também sem a caixa de inspeção: ela sai à parte (1:5), e comparada com a base inteira a ampliação "perdia palavras" sempre que havia caixa (projeto com rede externa:
         o quadro e os detalhes ficavam pequenos no meio da A0) */
      if (base == null) base = aParte(c, function (cc) { cc.citFora = []; return desenharDef(cc, df); });
      if (defeitosDe(q) > defeitosDe(base) || !dizTudo(q.T, base.T, /^\$(IT\.|BITOLA|CÓDIGO|QUANT\.)$/)) continue;
      /* o quadro começa no alto à esquerda; a folha só de detalhes continua centrada */
      var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, sx = Math.max(0, (a.w - (b.x1 - b.x0) * k) / 2), sy = Math.max(0, (a.h - (b.y1 - b.y0) * k) / 2);
      if (df.tipo !== "detalhes") { sx = Math.min(sx, K2.entreVistas); sy = Math.min(sy, K2.entreVistas); }
      var tx = a.x + (cx - b.x0) * k + sx, ty = a.y + (cy - b.y0) * k + sy;
      juntarDesenho(c.D, c.chk, q.T, q.chk, k, cx, cy, tx, ty);
      arr(q.c.avisos).forEach(function (m) { c.avisos.push(m); }); arr(q.c.prims).forEach(function (p) { c.prims.push(p); });
      fora.forEach(function (f) { painelCitReal(c, tx + (f.px - cx) * k, ty + (f.py - cy) * k, f.cw * k, f.ch * k, f.h, f.num); });
      return q.res;
    }
    return null;
  }
  function painelCitReal(c, px, py, cw, ch, h, num0) {
    var D = c.D, k0 = D._tituloK, w0 = D._tituloMaxW; D._tituloK = 0.62; D._tituloMaxW = cw - 8;   /* hid:ok apresentação da folha (mm de papel) */
    tituloVistaRv(D, px + 2, py + 2, PAINEIS.filter(function (p) { return p.id === "cit"; })[0].titulo, "ESC 1:5", num0); D._tituloK = k0; D._tituloMaxW = w0;
    painelInspTigre(D, c, px, py + K2.titulo - 4, cw, py + ch, h);   // hid:ok o mesmo recuo de folhaDetalhes
  }
  /* PASSO 2 (isométricos em células): UM fator para a folha inteira, o menor entre o que cada célula aceita. 1 = fica como está.
     ⚠ As células não mudam: o editor da folha acha cada uma pela posição do título, e coluna com largura diferente desfazia o "mover moldura" */
  function fatorDosIsos(c, df, desenharIso) {
    var E = K2.enche, its = arr(df.itens), k = E.kMax, hT = K2.auto.tituloCel;
    if (!E.ligado || !its.length || its.some(function (q) { return q.esquema || !q.iso; })) return 1;
    for (var i = 0; i < its.length; i++) {
      var p = aParte(c, function (cc) { return desenharIso(cc, its[i], 1); });
      if (!p.caixa || !podeAmpliar(p.T)) return 1;
      k = Math.min(k, (its[i].rect.w - 4) / Math.max(p.caixa.x1 - p.caixa.x0, 1), (its[i].rect.h - hT - 4) / Math.max(p.caixa.y1 - p.caixa.y0, 1));   /* hid:ok folga da célula (mm de papel) */
    }
    return k < E.kMin ? 1 : Math.floor(k * 100) / 100;
  }
  /* ⚠ FOLHA COM ATÉ TRÊS ISOMÉTRICOS (28/12/2026, banheiro na A0): em três colunas iguais a água fria (alta e estreita) segurava o fator em 1,15, a metade de baixo ficava vazia e um
     pedaço de um tubo só ("Fora dos ambientes") ganhava um terço da folha. Aqui os desenhos se repartem em colunas, um embaixo do outro, na arrumação que deixa o MAIOR fator; o desenho miúdo
     nunca fica sozinho numa coluna. Cada coluna tem um só x de título, que é como o editor da folha acha a célula. null = a grade de sempre */
  function isosLivres(c, df, kGrade, um) {
    var E = K2.enche, its = arr(df.itens), N = its.length, a = c.geo.area, hT0 = K2.auto.tituloCel, hT = Math.ceil(hT0 * E.kMax), g = K2.auto.gap, W = a.w, H = a.h - K2.titulo, F = 4;   /* hid:ok 4 = a folga da célula de fatorDosIsos */
    if (!E.ligado || N < 2 || N > 3 || its.some(function (q) { return q.esquema || !q.iso || q.iso.geral; })) return null;   /* hid:ok com quatro ou mais, a grade de sempre */
    var med, maior, melhor;
    function arrumar(lista) {   /* a melhor repartição em colunas dos desenhos desta lista; null = não há */
      var i; med = []; melhor = null;
      for (i = 0; i < N; i++) {
        var p = aParte(c, function (cc) { return um(cc, lista[i]); });
        if (!p.caixa || !podeAmpliar(p.T)) return null;
        med.push({ w: Math.max(p.caixa.x1 - p.caixa.x0, 1), h: Math.max(p.caixa.y1 - p.caixa.y0, 1) });
      }
      maior = Math.max.apply(null, med.map(function (m) { return m.w * m.h; }));
      repartir(0, []);
      return melhor && { k: melhor.k, cols: melhor.cols, larg: melhor.larg, med: med };
    }
    function tentar(cols) {
      if (cols.some(function (l) { return l.length === 1 && med[l[0]].w * med[l[0]].h < E.miudo * maior; })) return;
      var larg = cols.map(function (l) { return Math.max.apply(null, l.map(function (j) { return med[j].w; })); }), soma = larg.reduce(function (s0, v) { return s0 + v; }, 0);
      var k = Math.min(E.kMax, (W - g * (cols.length - 1) - F * cols.length) / soma);
      cols.forEach(function (l) { k = Math.min(k, (H - l.length * (hT + F) - g * (l.length - 1)) / l.reduce(function (s0, j) { return s0 + med[j].h; }, 0)); });
      k = Math.floor(k * 100) / 100;
      if (!melhor || k > melhor.k) melhor = { k: k, cols: cols.map(function (l) { return l.slice(); }), larg: larg };
    }
    function repartir(j, cols) {
      if (j === N) { tentar(cols); return; }
      cols.forEach(function (l) { l.push(j); repartir(j + 1, cols); l.pop(); });
      cols.push([j]); repartir(j + 1, cols); cols.pop();
    }
    var arranjo = arrumar(its);
    /* o isométrico espremido é refeito com mais área (o desenho cresce e a letra continua a mesma): vale quando ele sai bem maior no papel, mesmo que o fator da folha caia */
    var refeito = false;   /* o refeito só precisa não encolher nada (fator 1): o ganho dele é o isométrico espremido sair bem maior (28/12/2026, A3 de um banheiro: esgoto a 39 mm/m com as cotas do meio uma sobre a outra, e 53 cabia) */
    its.forEach(function (q, j) {
      if (!arranjo || !q.iso.refaz) return;
      var base = q.iso.mmPorM * arranjo.k, melhorG = base * E.ganhoIso, lista0 = its;
      E.refazW.forEach(function (fw) {
        var d2 = q.iso.refaz({ w: W * fw, h: H * E.refazH }); if (!d2 || d2.coube === false) return;
        var lista = lista0.slice(), o2 = {}, c2; for (c2 in q) if (Object.prototype.hasOwnProperty.call(q, c2)) o2[c2] = q[c2];
        o2.iso = d2; lista[j] = o2;
        var a2 = arrumar(lista); if (a2 && a2.k >= 1 && d2.mmPorM * a2.k >= melhorG) { arranjo = a2; refeito = true; its = lista; melhorG = d2.mmPorM * a2.k; }
      });
    });
    melhor = arranjo; if (melhor) med = melhor.med;
    /* a folha juntada (soLivre) só existe neste arranjo: basta nada encolher */
    if (!melhor || (df.soLivre || refeito ? melhor.k < 1 : melhor.k < E.kMin || melhor.k < kGrade * E.ganhoLivre)) return null;
    var k = melhor.k, sobraW = (W - g * (melhor.cols.length - 1) - melhor.larg.reduce(function (s0, v) { return s0 + v * k + F; }, 0)) / melhor.cols.length, x = a.x, rects = [];
    melhor.cols.forEach(function (l, ci) {
      var cw = melhor.larg[ci] * k + F + sobraW, hs = l.map(function (j) { return med[j].h * k + hT + F; }), sobraH = (H - g * (l.length - 1) - hs.reduce(function (s0, v) { return s0 + v; }, 0)) / l.length, y = a.y + K2.titulo;
      l.forEach(function (j, m) { rects[j] = { x: x, y: y, w: cw, h: hs[m] + sobraH }; y += hs[m] + sobraH + g; });
      x += cw + g;
    });
    /* o título cresce junto com o desenho (na A0 a célula de isométrico saía com nome de 3,6 mm ao lado de um desenho de 1,6 vez), até o tamanho do título das outras vistas */
    return { k: k, itens: its.map(function (q, j) {
      var o = {}, c0, r = rects[j]; for (c0 in q) if (Object.prototype.hasOwnProperty.call(q, c0)) o[c0] = q[c0];
      o.rect = r; o.miolo = { x: r.x, y: r.y + hT - hT0, w: r.w, h: r.h - (hT - hT0) }; o.kTit = Math.min(1, K2.tituloVista.kCelula * k); return o;
    }) };
  }
  /* ⚠ FOLHAS COM POUCO DESENHO SE JUNTAM (28/12/2026): na casa em A1 os três isométricos de esgoto enchiam só o alto de uma folha e os dois cortes só o meio da seguinte. Folha de
     isométricos ou de cortes com menos de K2.enche.ocupJunta de ocupação recebe a vizinha quando as duas cabem inteiras NO TAMANHO em que já saíam (nada encolhe): uma embaixo da outra
     ou lado a lado, a partir do alto à esquerda */
  var FOLHA_JUNTAVEL = /^(isolinha|corte-sanitario)$/;
  function juntavel(df) { return !!df && FOLHA_JUNTAVEL.test(txt(df.tipo)) && !df.geo && !df.usaColuna && !df.pontos && !df.notasArea && !df.notasNaColuna && !df.detalhesNaColuna && !df.partes; }
  function nVistasDaDef(df) { return arr(df.vistas || df.itens).length + (df.isoFaixa ? 1 : 0); }
  /* onde cada parte vai na área: { x, y } na ordem delas, ou null se não couberem */
  function arranjoDePartes(cx, a) {
    var G = K2.entreVistas, E = K2.enche, W = cx.map(function (b) { return b.x1 - b.x0; }), H = cx.map(function (b) { return b.y1 - b.y0; }), n = cx.length;
    function soma(v) { return v.reduce(function (s0, x) { return s0 + x; }, 0); }
    var emPilha = soma(H) + G * (n + 1) <= a.h && Math.max.apply(null, W) + G * 2 <= a.w, emLinha = !emPilha && soma(W) + G * (n + 1) <= a.w && Math.max.apply(null, H) + G * 2 <= a.h;
    if (!emPilha && !emLinha) return null;
    var vao = Math.max(G, Math.min(E.vaoMax, emPilha ? (a.h - soma(H) - G * 2) / (n - 1) : (a.w - soma(W) - G * 2) / (n - 1))), x = a.x + G, y = a.y + G;
    return cx.map(function (b, i) { var q = { x: x, y: y }; if (emPilha) y += H[i] + vao; else x += W[i] + vao; return q; });
  }
  /* o título dos cortes esquemáticos: plural quando há mais de um (um por banheiro) e cada ambiente uma vez, na ordem em que aparece */
  function tituloDosCortes(qtd) { return qtd > 1 ? "CORTES ESQUEMÁTICOS" : "CORTE ESQUEMÁTICO"; }
  /* ⚠ o ajuste que o usuário fez no editor é guardado pelo título da folha: a chave continua a do texto antigo, senão acertar o plural soltava os ajustes salvos */
  function tituloDaChave(t) { return txt(t).replace(/ E CORTES ESQUEMÁTICOS/g, " E CORTE ESQUEMÁTICOS").replace(/^CORTES ESQUEMÁTICOS/, "CORTE ESQUEMÁTICO"); }
  function defJunta(partes) {
    var o = {}, k, prim = partes[0].df, cab = [], nomes = [], ambs = [], grupos = [], vistas = [], itens = [], nCortes = 0, RC = /^CORTES? ESQUEMÁTICOS?$/;
    for (k in prim) if (Object.prototype.hasOwnProperty.call(prim, k)) o[k] = prim[k];
    partes.forEach(function (p) {
      var d = p.df, pts = txt(d.titulo).split(" - "), c0 = pts[0];
      if (RC.test(c0)) { nCortes += pts.length > 1 ? pts[pts.length - 1].split(/[;,]\s*/).length : 1; c0 = tituloDosCortes(1); }
      if (cab.indexOf(c0) < 0) cab.push(c0);
      if (pts.length > 1) pts[pts.length - 1].split(/[;,]\s*/).forEach(function (nm) { if (nm && nomes.indexOf(nm) < 0) nomes.push(nm); });
      arr(d.ambientes).forEach(function (am, i) { ambs.push(am); grupos.push(arr(d.grupos)[i]); });
      if (d.ambiente) { ambs.push({ id: d.ambiente }); grupos.push(null); }
      vistas = vistas.concat(arr(d.vistas)); itens = itens.concat(arr(d.itens));
      if (d.tipo === "isolinha") { o.tipo = d.tipo; o.grupo = d.grupo; }   /* a folha que tem isométrico fica com a legenda de símbolos */
    });
    o.titulo = cab.map(function (c1) { return RC.test(c1) ? tituloDosCortes(nCortes) : c1; }).join(" E ") + (nomes.length ? " - " + nomes.join("; ") : "");
    o.partes = partes; o.ambientes = ambs; o.grupos = grupos; o.ambiente = null; o.vistas = vistas.length ? vistas : null; o.itens = itens; o.ocupacao = null;
    return o;
  }
  /* desenharParte(df, num0) → { T, c, res, caixa } da parte desenhada sozinha, ou null */
  function juntarFolhas(defs, area, desenharParte, cabemIsos, avisos) {
    var E = K2.enche, A = area.w * area.h, out = [], grupo = null, juntadas = 0;
    if (!E.ligado) return defs;
    /* duas folhas de isométrico que somam até três desenhos viram uma, arrumada de novo (o pedaço de tubo que sobrou para a folha seguinte vai para baixo do isométrico que ele continua) */
    var isos = [];
    defs.forEach(function (df) {
      var ant = isos[isos.length - 1];
      if (isos.length > 1 && juntavel(df) && juntavel(ant) && df.tipo === "isolinha" && ant.tipo === "isolinha") {
        var u = {}, k; for (k in ant) if (Object.prototype.hasOwnProperty.call(ant, k)) u[k] = ant[k];
        u.itens = ant.itens.concat(df.itens); u.soLivre = true; u.titulo = tituloDosIsos(u.itens);
        if (cabemIsos(u)) { isos[isos.length - 1] = u; juntadas++; return; }
      }
      isos.push(df);
    });
    defs = isos;
    function medir(df, num0) { var m = desenharParte(df, num0, 0, 0); return m && m.caixa && podeAmpliar(m.T) ? { df: df, num0: num0, caixa: m.caixa } : null; }
    function area2(b) { return (b.x1 - b.x0) * (b.y1 - b.y0); }
    function fechar() {
      if (!grupo) return;
      if (grupo.partes.length > 1) {
        var pos = arranjoDePartes(grupo.partes.map(function (p) { return p.caixa; }), area);
        grupo.partes.forEach(function (p, i) { p.tx = pos[i].x; p.ty = pos[i].y; });
        out.push(defJunta(grupo.partes)); juntadas += grupo.partes.length - 1;
      } else out.push(grupo.partes[0].df);
      grupo = null;
    }
    defs.forEach(function (df, i) {
      if (!i || !juntavel(df)) { fechar(); out.push(df); return; }   /* a 1ª folha leva a legenda completa e fica como está */
      var m = medir(df, grupo ? grupo.n : 0);
      if (grupo && m && (area2(m.caixa) < E.ocupJunta * A || grupo.partes.some(function (p) { return area2(p.caixa) < E.ocupJunta * A; })) &&
          arranjoDePartes(grupo.partes.map(function (p) { return p.caixa; }).concat([m.caixa]), area)) { grupo.partes.push(m); grupo.n += nVistasDaDef(df); return; }
      var num0 = grupo && grupo.n; fechar();
      if (num0) m = medir(df, 0);
      if (m) grupo = { partes: [m], n: nVistasDaDef(df) }; else out.push(df);
    });
    fechar();
    if (juntadas) avisos.push(juntadas + " folha(s) a menos: desenhos que enchiam pouco a folha foram juntados na vizinha.");
    return out;
  }
  function areaUtilDaCelula(r) { var hT = K2.auto.tituloCel; return { x: r.x + 2, y: r.y + hT + 2, w: r.w - 4, h: r.h - hT - 4 }; }   // hid:ok folga da célula (mm de papel)
  /* ------------------------------------------------------------ GERAR */
  function gerar(resultado, modelo, opcoes) {
    FOTO3D = opcoes && typeof opcoes.foto3d === "function" ? opcoes.foto3d : null; IMAGENS = null; VISTAS_AUTO = {};
    ICONES = opcoes && opcoes.icones && typeof opcoes.icones === "object" ? opcoes.icones : null;
    opcoes = opcoes || {};
    AJ = EDT() && opcoes.ajustes ? EDT().normalizar(opcoes.ajustes) : null; DEF_ATUAL = null; VISTAS_GER = {};   /* ETAPA 3: os ajustes manuais valem por cima do automático */
    var avisos = [], P = PR(), A = AP(), H = HI(), B = BI(), cfg = normalizarConfig(opcoes);
    if (!P || !P.carimboRA || !A || !H || !B) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js, hidisometrico.js, biminst.js) não carregados."] };
    if (!resultado || !resultado.sistemas || !modelo || !modelo.estado) return { ok: false, folhas: [], avisos: ["Resultado do cálculo ou modelo vazio: não há pranchas para gerar."] };
    /* 17/11/2026 (o Rogério): o contexto da foto do 3D (parede, piso, laje, louça, móvel, outro sistema) sai SÓ EM LINHAS, cinza bem claro, sem preenchimento: tubo e conexão ficam sempre por cima.
       Padrão "linhas"; cfg.contexto = "translucido" volta ao meio-tom preenchido de antes. */
    if (FOTO3D && cfg.contexto !== "translucido") { var foto0 = FOTO3D; FOTO3D = function (o) { var o2 = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) o2[k] = o[k]; o2.soLinhas = true; return foto0(o2); }; }
    /* ETAPA 3: a foto do 3D é a parte cara da geração; com o cache da sessão (opcoes.cacheFotos) regerar só refaz a foto da vista cujo ajuste mudou */
    if (FOTO3D && opcoes.cacheFotos && typeof opcoes.cacheFotos === "object") { var foto1 = FOTO3D, cacheF = opcoes.cacheFotos; FOTO3D = function (o) { var kf = JSON.stringify(o); if (cacheF[kf]) return cacheF[kf]; var rf = foto1(o); if (rf && rf.ok) cacheF[kf] = rf; return rf; }; }
    var rede = redeDoHidro(B.rede(modelo.estado, modelo.avaliarFam)), ix = H.indicesResultado(resultado), E = estilo(); ix.pressao = limitesDePressao(resultado, modelo, rede);
    EXISTE = existeDe(rede, modelo, ix);
    var pavs = arr(opcoes.pavimentos).filter(function (p) { return p && isFinite(+p.cota); }).map(function (p) { return { nome: txt(p.nome), cota: +p.cota }; }).sort(function (a, b) { return a.cota - b.cota; });
    if (!pavs.length) { pavs = [{ nome: "PISO", cota: 0 }]; avisos.push("Pavimentos não informados: um pavimento único na cota 0 do modelo."); }
    pavs.forEach(function (p, i) { p.topo = i + 1 < pavs.length ? pavs[i + 1].cota : Infinity; p.base = i ? p.cota - K2.cortePiso : -Infinity; p.sup = i + 1 < pavs.length ? pavs[i + 1].cota - K2.cortePiso : Infinity; });
    var formato = cfg.formato === "AUTO" ? formatoAuto(P, rede, pavs, cfg) : (P.FORMATOS && P.FORMATOS[cfg.formato] ? cfg.formato : "A1"), geo = geoHid(P, formato);
    /* os sistemas: os escolhidos na tela, entre os que o resultado traz (água fria e esgoto sempre que houver rede) */
    var SR = resultado.sistemas || {}, presentes = ["agua_fria", "esgoto"].concat(SR.agua_quente ? ["agua_quente"] : [], SR.pluvial ? ["pluvial"] : [], SR.industrial ? ["industrial"] : [], SR.gas ? ["gas"] : []);
    var escolhidos = arr(opcoes.sistemas).length ? opcoes.sistemas : presentes;
    var sistemas = escolhidos.filter(function (s) { return s !== "incendio" && s !== "tratamento"; });
    var querInc = !arr(opcoes.sistemas).length || escolhidos.indexOf("incendio") >= 0, querTrat = !arr(opcoes.sistemas).length || escolhidos.indexOf("tratamento") >= 0;
    var CJ = cfg.conjuntos;
    /* ⚠ 17/12/2026 (PDF 11 do Rogério): com "Plantas" desmarcado na tela a folha 01 saiu só com dois cortes num A1 vazio, sem nenhum recado —
       parecia defeito do gerador. A escolha vale, mas é dita em voz alta. */
    if (CJ.plantas === false) avisos.push("Plantas desmarcadas em 'O que sai': as pranchas saem SEM a planta de água fria e esgoto. Marque 'Plantas' para incluí-las.");
    var colunas = (function () { var tr = arr(rede.trechos).filter(function (t) { return t.sistema === "agua_fria"; }); return colunasPublicas(H, tr, opcoes); })();
    nomesPrumadas(modelo, colunas, ix); EXISTE.mudaDN = mudaDN(ix);
    var prefixo = txt(opcoes.prefixo).trim() ? cfg.prefixo : (txt(opcoes.codigo).trim() ? txt(opcoes.codigo).trim().toUpperCase() : cfg.prefixo);
    var codigo = txt(opcoes.codigo).trim() || prefixo, rev = cfg.revisao, data = txt(opcoes.data).trim() || hoje();
    var ambientes = arr(opcoes.ambientes).length ? opcoes.ambientes : ambientesAuto(modelo.estado, pavs), nomeAp = nomeAparelhoFn(modelo.estado);
    if (!arr(opcoes.ambientes).length) marcarSemLigacao(ambientes, rede, nomeAp, avisos);
    /* 17/12/2026 (HID-R00 (13): o "Detalhe 3" desenhado no modelo sumiu calado): a chamada sem louça dentro do retângulo não vira folha do caderno — o aviso diz qual e o que fazer */
    arr(opcoes.ambientes).forEach(function (am) { if (am && am.chamada && !arr(am.aparelhos).length) avisos.push("Chamada \u201c" + txt(am.nome) + "\u201d: não há louça/aparelho dentro do retângulo, por isso ela não virou folha de detalhe. Aumente o retângulo até as peças ou apague a chamada."); });
    /* 17/11/2026: nível de referência (forro, laje, platibanda...) sem ambiente nem rede própria não é pavimento: não reparte a faixa nem ganha folha */
    var pavsTodos = pavs; pavs = pavsEfetivos(modelo.estado, rede, ambientes, pavs);
    if (pavs.length < pavsTodos.length) avisos.push("Níveis de referência sem ambiente nem rede própria não viram pavimento: " + pavsTodos.filter(function (p) { return !pavs.some(function (q) { return q.nome === p.nome && q.cota === p.cota; }); }).map(function (p) { return p.nome; }).join(", ") + " (a rede deles segue no pavimento de baixo).");
    var defs = [], prims = [], pecaProibidaQuadro = false;
    var ctxV = { modelo: modelo, rede: rede, ix: ix, colunas: colunas, nomeAp: nomeAp, avisos: avisos, geo: geo, pavs: pavs, AP: A, cfg: cfg, prims: prims, n: 0, ambientes: ambientes };
    /* PLANTAS e CORTES do pavimento como VISTAS empacotadas (rodada 2): a escala das plantas é a maior da lista usual que cabe;
       vistas pequenas dividem a folha (AF e ES lado a lado; planta + cortes), o bloco centrado na área útil */
    /* ⚠ UMA ESCALA PARA TODAS AS PLANTAS (27/11/2026 — caderno HID-R00 do Rogério: na mesma folha, "PLANTA DE ÁGUA FRIA - TÉRREO ESC 1:20" ao lado de
       "PAV. SUPERIOR ESC 1:50"). Cada pavimento escolhia a sua; agora a escala é a maior da lista que cabe para as plantas de TODOS os pavimentos, e o
       passo abaixo da diagramação (AF e ES na mesma folha) vale para todos de uma vez, só se diminuir o total de folhas. */
    /* ⚠ A FOLHA NÃO SAI VAZIA COM O DESENHO MIÚDO (23/12/2026): a trava da 1:100 veio da prancha de referência, que é uma casa inteira; num banheiro só, o desenho saía com 3 cm
       numa A2 com 2/3 em branco e os rótulos amontoados. Com escala automática, plantas e elevações sobem para a MAIOR escala que não aumenta o número de folhas. */
    var ESC_MAIORES = [[25, 25], [25, 50], [50, 25], [50, 50], [75, 50]];   // hid:ok denominadores das escalas de prancha [planta, elevação], da maior para a menor
    var ctx0 = { modelo: modelo, rede: rede, ix: ix, ambientes: ambientes, nomeAp: nomeAp, avisos: avisos, geo: geo, pavs: pavs, AP: A, cfg: cfg };
    var pavsA = pavsDosAmbientes(modelo.estado, ambientes, pavs);   /* 17/11/2026: as vistas por ambiente só rodam nos pavimentos que têm ambiente */
    /* a ÁREA EXTERNA (torneira do jardim, aparelho fora de cômodo) segura o pavimento, mas não é cômodo: não ganha isométrico, esquema nem perspectiva próprios — a rede dela sai no geral */
    var ambsSala = ambientes.filter(function (am) { return !(am && am.externo); });
    var paraJuntar = cfg.mosaico !== false && cfg.agrupar !== false;   /* água e esgoto do mesmo ambiente na mesma folha, com as tabelas na faixa */
    var defsCad = CJ.ambientes ? defsDoCaderno(ctx0, pavsA, { geo: geo, r: resultado, colunas: colunas, prefixo: prefixo, qr: !!portalDe(cfg), faixa: paraJuntar, primeira: !CJ.plantas && !CJ.cortes }) : [];
    var elevCad = CJ.cortes ? elevacoesDoCaderno(defsCad) : {}, nElevCad = 0;
    EXISTE.folhaResv = !!CJ.reservatorio && caixasReais(modelo).some(function (q) { return resvReal(ctxV, q); });   /* o detalhe típico da caixa e o do barrilete não repetem a folha da caixa real (paineisDe) */
    var cit0 = EXISTE.cxTigre ? medeInspTigre(ctxV, D0().E.T.nota, K2.detalhe.largReal) : null; EXISTE.citReal = cit0 ? { w: K2.detalhe.largReal, h: cit0.h } : null;
    if (EXISTE.cxTigre && !cit0) avisos.push("Detalhe da caixa de inspeção: nenhuma caixa do modelo está ligada à rede - o corte da peça não sai.");
    ctxV.folhaResv = EXISTE.folhaResv;   /* há planta e corte do reservatório neste jogo: a caixa e o barrilete saem da planta do piso (foraDaPlanta) */
    ctxV.salasAgua = ctx0.salasAgua; ctxV.cfSalas = ctx0.cfSalas;   /* os cômodos cuja CF sai na planta ampliada (defsDoCaderno) */
    var PAVP = (CJ.plantas || CJ.cortes) ? pavs.map(function (pv) {
      var foraP = foraDaPlanta(ctxV, pv);
      var ps = CJ.plantas ? sistemas.map(function (sis) { return { sis: sis, trs: trechosDoPav(rede, sis, pv).filter(function (t) { return !foraP.tubo(t); }) }; }).filter(function (x) { return x.trs.some(function (t) { return !t.vertical; }); }).filter(function (x) { return plantaComConteudo(ctxV, x.trs, pv, avisos, x.sis); }) : [];
      /* 15/11/2026: pavimento em que só passa COLUNA (trecho vertical, sem ramal horizontal: sem aparelho nem ambiente hidráulico) não
         vira folha própria — a coluna aparece no esquema vertical; antes saíam folhas quase vazias (laje, platibanda, forro, caixote, calha) */
      var cortes = [], phs = [];
      /* a elevação que a folha do cômodo já traz cotada (com todos os sistemas dela) não se desenha de novo aqui; a marca na planta continua e aponta para a folha do cômodo */
      if (CJ.cortes) paredesHidraulicas(ctxV, pv).forEach(function (ph, i) { ph.pv = pv; ph.n = i + 1; phs.push(ph); if (elevacaoCoberta(elevCad, ph)) { nElevCad++; return; } cortes.push(prepCorte(ctxV, ph, geo.area)); });
      return { pv: pv, ps: ps, phs: phs, cortes: cortes, exts: ps.map(function (x) { return extensaoPlanta(ctxV, x.trs, pv); }) };
    }) : [];
    function montarPav(P, esc0, cortes0) {
      var phsM = P.phs, it = []; P.ps.forEach(function (x, ix0) {
        var monta = function (e) { var p = prepPlanta(ctxV, x.sis, x.trs, P.pv, e, "PLANTA DE " + (NOME_SIS[x.sis] || x.sis).toUpperCase() + (x.sis === "esgoto" && (!EXISTE || EXISTE.sis.ventilacao) ? " E VENTILAÇÃO" : "") + " - " + P.pv.nome.toUpperCase(), ix0 === 0 ? phsM : null); p.ref = { g: "planta", e: e, i: 0, monta: monta }; return [p]; };   /* a marca de elevação só na 1ª planta do pavimento (na 2ª repetiria) */
        it.push(monta(esc0)[0]); });
      /* ⚠ 05/12/2026: os cortes são preparados UMA vez (PAVP) e o empacotar grava px/py NO OBJETO. Sem a cópia, a tentativa da diagramação
         (montarPav com a escala de baixo, mts2) mudava a posição dos cortes do arranjo que ficava valendo, e o corte caía EM CIMA da planta
         (test-hid-pranchas-piscina: elevação sobre a planta de água fria, 2/6/5 sobreposições) */
      it = it.concat((cortes0 || P.cortes).map(function (c0) { var o = {}; for (var k in c0) if (Object.prototype.hasOwnProperty.call(c0, k)) o[k] = c0[k]; return o; }));
      var ch = prepChave(ctxV, P); if (ch) it.push(ch);
      return { itens: it, folhas: empacotar(it, geo.area, cfg.agrupar) };
    }
    var extsTodas = []; PAVP.forEach(function (P) { extsTodas = extsTodas.concat(P.exts); });
    var escG = extsTodas.length ? escalaDoPav(ctxV, extsTodas) : null;
    var mts = PAVP.map(function (P) { return montarPav(P, escG); });
    /* DIAGRAMAÇÃO: com escala automática, um passo abaixo na lista usual vale se as vistas couberem em MENOS folhas
       (AF e ES juntas na mesma folha em vez de duas folhas meio vazias) */
    var ieG = K2.escalas.indexOf(escG);
    if (PAVP.some(function (P) { return P.ps.length > 1; }) && !num(cfg.escala, null) && ieG >= 0 && ieG + 1 < K2.escalas.length && K2.escalas[ieG + 1] <= K2.escalaAlvo && cfg.agrupar !== false) {   /* nunca abaixo da 1:50 para juntar folhas */
      var mts2 = PAVP.map(function (P) { return montarPav(P, K2.escalas[ieG + 1]); });
      var nF = function (L) { return L.reduce(function (s, m) { return s + m.folhas.length; }, 0); };
      if (nF(mts2) < nF(mts)) { mts = mts2; escG = K2.escalas[ieG + 1]; }
    }
    if (!num(cfg.escala, null) && cfg.agrupar !== false && escG && mts.length && !extsTodas.some(function (x) { return x && x.recorte; })) {
      var nBase = mts.reduce(function (s, m) { return s + m.folhas.length; }, 0), aU = geo.area, folU = K2.folgaVista * 2 + K2.folgaRotulos;
      var cabePl = function (e) { var s = 1000 / e; return extsTodas.every(function (x) { return x.W * s + folU <= aU.w && x.H * s + folU + K2.titulo <= aU.h; }); };
      for (var iM = 0; iM < ESC_MAIORES.length; iM++) {
        var eP = ESC_MAIORES[iM][0], eC = ESC_MAIORES[iM][1]; if (eP >= escG || !cabePl(eP)) continue;
        var av0 = avisos.length, pr0 = arr(ctxV.prims).length;
        /* o ph é copiado: a elevação lê ph.escala só na hora de desenhar, e a tentativa que não vale deixaria a escala dela na que vale */
        var cort = PAVP.map(function (P) { return P.cortes.map(function (c0) { var q = {}; for (var kq in c0.ph) if (Object.prototype.hasOwnProperty.call(c0.ph, kq)) q[kq] = c0.ph[kq]; return prepCorte(ctxV, q, aU, Math.min(eC, c0.escala)); }); });
        var serve = cort.every(function (L) { return L.every(function (q) { return q.w <= aU.w && q.h <= aU.h; }); });
        var mtM = serve ? PAVP.map(function (P, i) { return montarPav(P, eP, cort[i]); }) : null;
        if (mtM && mtM.every(function (m) { return m.itens.every(function (q) { return q.w <= aU.w && q.h <= aU.h; }); }) && mtM.reduce(function (s, m) { return s + m.folhas.length; }, 0) <= nBase) { mts = mtM; escG = eP; break; }
        avisos.length = av0; if (ctxV.prims) ctxV.prims.length = pr0;   /* tentativa descartada: os avisos dela não ficam */
      }
    }
    var cxNaPlanta = {};
    if (CJ.reservatorio && CJ.plantas && cfg.mosaico !== false && cfg.agrupar !== false) caixasReais(modelo).forEach(function (q, iq) {
      if (![q.x, q.y, q.z].every(function (v) { return isFinite(v); })) return;
      var pvq = pavDaCaixa(ctxV, q);
      PAVP.forEach(function (P, iP) { if (P.pv === pvq) mts[iP].folhas.forEach(function (fl, k) {
        if (cxNaPlanta[iq] || !fl.itens.some(function (it) { return it.tipo === "planta"; })) return;
        var nova = reservatorioNaFolha(ctxV, q, fl); if (nova) { nova.caixas = arr(fl.caixas).concat([q.nome]); mts[iP].folhas[k] = nova; cxNaPlanta[iq] = true; }
      }); });
    });
    PAVP.forEach(function (P, iP) {
      var pv = P.pv, mt = mts[iP];
      mt.folhas.forEach(function (fl) {
        var pl = fl.itens.filter(function (it) { return it.tipo === "planta"; }), co0 = fl.itens.filter(function (it) { return it.tipo === "corte"; }), chF = fl.itens.filter(function (it) { return it.tipo === "chave"; });
        if (!pl.length && chF.length) { defs.push({ id: "planta-" + defs.length, titulo: "PLANTA-CHAVE" + (co0.length ? " E CORTES DAS PAREDES HIDRÁULICAS" : "") + " - " + pv.nome.toUpperCase(), tipo: "planta", vistas: fl.itens, pv: pv, grupo: "plantas", ocupacao: fl.ocupacao }); return; }
        var tit = fl.itens.length === 1 && pl.length ? pl[0].titulo
          : (pl.length ? (pl.length > 1 ? "PLANTAS DE " + pl.map(function (it) { return it.titulo.replace(/^PLANTA DE /, "").replace(/ - [^-]+$/, ""); }).join(", ") : pl[0].titulo.replace(/ - [^-]+$/, "")) : "") +
            (co0.length ? (pl.length ? " E " : "") + "CORTES DAS PAREDES HIDRÁULICAS" : "") + (fl.itens.length === 1 && pl.length ? "" : " - " + pv.nome.toUpperCase());
        if (arr(fl.caixas).length) tit += " - RESERVATÓRIO " + fl.caixas.map(function (n0) { return txt(n0).toUpperCase(); }).join(" E ");
        defs.push({ id: (pl.length ? "planta-" : "cortes-") + defs.length, titulo: tit, tipo: pl.length ? "planta" : "cortes", vistas: fl.itens, pv: pv, grupo: pl.length ? "plantas" : "cortes", ocupacao: fl.ocupacao });
      });
    });
    if (CJ.plantas) {
      if (SR.incendio && querInc) pavs.forEach(function (pv) {
        var trs = trechosDoPav(rede, "incendio", pv), pts = arr(obj0(SR.incendio.hidrantes).pontos).filter(function (p) { return p.pavimento === pv.nome; }), ext = extPontos(SR.incendio, pv.nome);
        if (trs.length || pts.length || ext.length) defs.push({ id: "planta-in-" + defs.length, titulo: "PLANTA DE INCÊNDIO - HIDRANTES E EXTINTORES - " + pv.nome.toUpperCase(), tipo: "incendio", sis: "incendio", trs: trs, pv: pv, grupo: "plantas" });
      });
      if (SR.tratamento && querTrat) defs.push({ id: "tratamento", titulo: "TRATAMENTO - PLANTA E CORTE DAS UNIDADES (COTADAS)", tipo: "tratamento", grupo: "plantas" });
    }
    /* R01: ISOMÉTRICO POR AMBIENTE (js/hidcaderno.js): o bloco da referência da Tânia (planta + isométrico com balões de código + tabelas), 2 por folha — montado lá em cima (defsDoCaderno) */
    defsCad.forEach(function (df) { defs.push(df); });
    /* 21/11/2026 (pranchas compactas, o Rogério: "só o que precisa"): com o isométrico por AMBIENTE (caderno: planta, vista cotada, isométrico com balões, tabelas) gerado, as vistas
       por ambiente do jogo clássico (isométrico AF/ES do ambiente, perspectiva, esquema isométrico) repetiriam o mesmo desenho: não saem. O "fora dos ambientes" só sai com tubo relevante. */
    var cadAmbs = []; defs.forEach(function (df0) { if (df0.tipo === "ambientes") arr(df0.ambientes).forEach(function (q0, k0) { cadAmbs.push({ am: q0, pv: df0.pv, g: arr(df0.grupos)[k0] }); }); });
    var temCaderno = cadAmbs.length > 0, omit = { iso: 0, persp: 0, esqIso: 0, fora: 0 };
    function ambCoberto(am, pv) {
      var nm = txt(am.nome).toUpperCase(), cx0 = (am.x0 + am.x1) / 2, cz0 = (am.z0 + am.z1) / 2, pvA = pv || pavDoAmbiente(modelo.estado, am, pavs);
      return cadAmbs.some(function (q) {
        if (pvA && q.pv && chavePav(pvA) !== chavePav(q.pv)) return false;
        return txt(q.am.nome).toUpperCase() === nm || (cx0 >= q.am.x0 - 0.05 && cx0 <= q.am.x1 + 0.05 && cz0 >= q.am.z0 - 0.05 && cz0 <= q.am.z1 + 0.05);
      });
    }
    var iso = { desenhos: [], avisos: [] }, refazGeral = null;
    /* ⚠ UMA REPRESENTAÇÃO POR AMBIENTE (15/12/2026, sobrado de prova do Rogério: "tá saindo muita prancha que não precisa, menos é mais").
       Sem o caderno, cada banheiro saía TRÊS vezes: o isométrico do sistema (já desenhado do modelo em 3D), a PERSPECTIVA do ambiente e o
       ESQUEMA ISOMÉTRICO (água e esgoto) — 10 das 24 folhas do sobrado eram o mesmo banheiro redesenhado. Com o isométrico do ambiente na
       prancha, perspectiva e esquema dele não saem; ambiente sem isométrico (ex.: só tem ralo) continua com a perspectiva/esquema. */
    var isoAmbs = {}, celIso = (!FOTO3D && cfg.mosaico !== false && cfg.agrupar !== false) ? gradeIsoLinha(geo.area) : null;
    if (CJ.isometricos) {
      /* com o caderno, isométrico por sistema só do ambiente que ele não traz; o resto da rede sai inteiro no GERAL (logo abaixo) */
      var isoDe = temCaderno ? ambsSala.filter(function (am) { return !ambCoberto(am, null); }) : (ambsSala.length ? ambsSala : ambientes);
      if (temCaderno) omit.iso = ambsSala.length - isoDe.length;
      var optIso = function (ar) { return { pavimentos: pavs, ambientes: isoDe, semFora: temCaderno, foraMin_m: CJ.plantas ? K2.compacta.foraAmbMinM : 0, nomeAparelho: nomeAp, nomePeca: function (id) { return rotuloPecaPlanta(rede, id); }, sistemas: sistemas.filter(function (q) { return q === "agua_fria" || q === "esgoto" || q === "agua_quente"; }),
        area: ar }; };
      var areaCel = function (cg) { return { w: cg.cw - 2 * K2.folgaFolha, h: cg.ch - K2.auto.tituloCel - K2.folgaFolha }; };
      var areaIso = { w: geo.area.w - 2 * K2.folgaFolha, h: geo.area.h - K2.titulo - K2.folgaFolha };
      if (isoDe.length || !temCaderno) iso = H.gerar(resultado, modelo, optIso(celIso ? areaCel(celIso) : areaIso));
      arr(iso.avisos).forEach(function (m) { avisos.push(m); });
      arr(iso.desenhos).forEach(function (d) {
        var pzI = null; if (FOTO3D && cfg.isoLinha !== true) { try { pzI = perspectivaDoIso(ctx0, d); } catch (eI) { pzI = null; avisos.push("Isométrico " + d.titulo + ": o desenho do modelo falhou (" + (eI && eI.message || eI) + "); saiu o de linha."); } }
        var amQ = ambientes.filter(function (q) { return txt(q.nome).toUpperCase() === txt(d.grupo).toUpperCase(); })[0];
        if (amQ && d.sistema && !ambienteQuer(amQ, [d.sistema])) return;   /* sem caderno: o isométrico por sistema também obedece ao filtro da chamada */
        if (!/^fora dos ambientes$/i.test(txt(d.grupo))) isoAmbs[txt(d.grupo).toUpperCase()] = 1;
        if (pzI) defs.push({ id: d.id, titulo: d.titulo, tipo: "perspectiva", persp: pzI, pv: pzI.pv, grupo: "isometricos", isoDe: d });
        else defs.push({ id: d.id, titulo: d.titulo, tipo: "iso", iso: d, grupo: "isometricos" });
      });
      /* ⚠ FOLHA COM UM ISOMÉTRICO NUM CANTINHO (17/12/2026, projeto de teste de folhas do Rogério, A1 com caderno): o isométrico de linha nasce do tamanho de
         UMA célula da grade 3 × 2 (para até 6 caberem numa folha). Quando sobravam 1 ou 2 (com caderno só sai o "fora dos ambientes"), a folha A1 inteira
         levava um desenho de 1/6 do papel e o resto em branco. Agora a grade segue a quantidade que vai mesmo para a folha e o desenho é refeito no tamanho
         da célula nova (a escala do isométrico é escolhida pela área: célula maior = fator maior; o texto continua no tamanho do papel). */
      var dLinha = defs.filter(function (q) { return q.tipo === "iso" && q.iso && arr(iso.desenhos).indexOf(q.iso) >= 0; });
      if (celIso && dLinha.length && dLinha.length < celIso.celulas.length) {
        var cel2 = gradeIsoLinha(geo.area, dLinha.length), iso2 = null;
        try { iso2 = H.gerar(resultado, modelo, optIso(areaCel(cel2))); } catch (eG) { iso2 = null; }
        var porId = {}; arr(iso2 && iso2.desenhos).forEach(function (d2) { porId[d2.id] = d2; });
        if (dLinha.every(function (q) { return porId[q.iso.id]; })) { dLinha.forEach(function (q) { q.iso = porId[q.iso.id]; }); celIso = cel2; }
      }
      /* o isométrico que nem no menor fator coube na célula sai espremido (letra por cima das cotas): guarda como refazê-lo maior, para a folha que tiver papel (isosLivres) */
      dLinha.forEach(function (q) {
        var d1 = q.iso; if (d1.coube !== false) return;
        d1.refaz = function (ar) { var g1 = null; try { g1 = H.gerar(resultado, modelo, optIso(ar)); } catch (eR) { return null; } return arr(g1 && g1.desenhos).filter(function (x) { return x.id === d1.id; })[0] || null; };
      });
      /* ⚠ O GERAL NO LUGAR DO "FORA DOS AMBIENTES" (25/12/2026, casa de referência): água fria, água quente e esgoto fora dos cômodos saíam em até três folhas de pedaços soltos, sem dizer onde
         a rede entrava nos banheiros. Agora são dois desenhos da rede inteira (água; esgoto e ventilação), com "VER FOLHA nn" em cada cômodo que já tem a folha dele. */
      if (temCaderno) {
        var gerais = geraisDoIso(ctx0, resultado, { sistemas: sistemas, cadAmbs: cadAmbs, soltos: isoDe, feitos: arr(iso.desenhos), area: areaIso, areaCel: areaCel, juntar: cfg.mosaico !== false && cfg.agrupar !== false, colunaMinima_m: opcoes.colunaMinima_m });
        refazGeral = gerais.refaz || null; omit.fora += gerais.curtos; gerais.avisos.forEach(function (m) { avisos.push(m); }); gerais.defs.forEach(function (d) { defs.push(d); });
        iso.desenhos = arr(iso.desenhos).concat(gerais.desenhos);
      }
    }
    if (CJ.perspectivas) {
      var escA = cfg.perspectiva.ambientes.map(function (x) { return x.toUpperCase(); });
      pavsA.forEach(function (pv) {
        ambsSala.forEach(function (am) {
          if (!ambienteDoPav(ctx0, am, pv)) return;   /* 17/11/2026: o prumo que só atravessa o nível não cria ambiente */
          if ((temCaderno && ambCoberto(am, pv)) || isoAmbs[txt(am.nome).toUpperCase()] || isoAmbs[txt(am.id).toUpperCase()]) { omit.persp++; return; }
          if (escA.length && escA.indexOf(txt(am.id).toUpperCase()) < 0 && escA.indexOf(txt(am.nome).toUpperCase()) < 0) return;
          if (am.semSis && !ambienteQuer(am, sistemas.filter(function (x) { return /^(agua_fria|agua_quente|esgoto|ventilacao)$/.test(x); }))) return;   /* nenhum aparelho do cômodo ligado: só haveria tubo do vizinho */
          var pz = perspectivaDe(ctx0, am, pv);
          if (pz && perspVazia(pz)) { avisos.push("Perspectiva " + txt(am.nome) + " - " + pv.nome + ": sem tubo nem peça (folha vazia) - suprimida."); pz = null; }
          if (pz) defs.push({ id: "perspectiva-" + am.id + "-" + defs.length, titulo: "PERSPECTIVA ISOMÉTRICA - " + txt(am.nome).toUpperCase() + (pavsA.length > 1 ? " - " + pv.nome.toUpperCase() : ""), tipo: "perspectiva", persp: pz, pv: pv, grupo: "perspectivas", ambiente: am.id });
        });
      });
    }
    /* 14/11/2026: ESQUEMA ISOMÉTRICO (planta chapada + linha única + altura dos pontos): um por ambiente x sistema (água | esgoto) */
    if (CJ.isometricos) pavsA.forEach(function (pv) {
      ambsSala.forEach(function (am) {
        if (!ambienteDoPav(ctx0, am, pv)) return;   /* 17/11/2026: ambiente fantasma (BANHEIRO - PLATIBANDA) não tem folha */
        if ((temCaderno && ambCoberto(am, pv)) || isoAmbs[txt(am.nome).toUpperCase()] || isoAmbs[txt(am.id).toUpperCase()]) { omit.esqIso++; return; }
        [["ÁGUA", ["agua_fria", "agua_quente"]], [EXISTE && !EXISTE.sis.ventilacao ? "ESGOTO" : "ESGOTO E VENTILAÇÃO", ["esgoto", "ventilacao"]]].forEach(function (g) {
          var sl = g[1].filter(function (x) { return sistemas.indexOf(x) >= 0 || (x === "ventilacao" && sistemas.indexOf("esgoto") >= 0); }); if (!sl.length) return; if (!ambienteQuer(am, sl)) return;
          var pzE = null; try { pzE = esquemaIsoDe(ctx0, am, pv, sl); } catch (eE) { pzE = null; avisos.push("Esquema isométrico " + txt(am.nome) + ": " + (eE && eE.message || eE)); }
          if (pzE && perspVazia(pzE)) { avisos.push("Esquema isométrico " + txt(am.nome) + " - " + g[0] + ": só um toco de tubo (folha quase vazia) - suprimido."); pzE = null; }
          if (pzE) defs.push({ id: "esquemaiso-" + am.id + "-" + g[0].charAt(0) + "-" + defs.length, titulo: "ESQUEMA ISOMÉTRICO - " + g[0] + " - " + txt(am.nome).toUpperCase() + (pavsA.length > 1 ? " - " + pv.nome.toUpperCase() : ""), tipo: "esquemaIso", persp: pzE, pv: pv, grupo: "isometricos", ambiente: am.id });
        });
      });
    });
    if (!temCaderno && (omit.persp || omit.esqIso)) avisos.push("Uma representação por ambiente: o isométrico de cada ambiente já está na prancha; não repeti " + [omit.persp ? omit.persp + " perspectiva(s)" : "", omit.esqIso ? omit.esqIso + " esquema(s) isométrico(s)" : ""].filter(Boolean).join(" nem ") + ".");
    if (temCaderno && (omit.iso || omit.persp || omit.esqIso || omit.fora || nElevCad)) avisos.push("Isométrico por ambiente já mostra planta, vista cotada e isométrico de cada ambiente: não repeti " + [nElevCad ? nElevCad + " elevação(ões) já cotada(s) na folha do ambiente" : "", omit.iso ? omit.iso + " isométrico(s) por ambiente" : "", omit.persp ? omit.persp + " perspectiva(s)" : "", omit.esqIso ? omit.esqIso + " esquema(s) isométrico(s)" : "", omit.fora ? omit.fora + " isométrico(s) geral(is) que só teriam toco de tubo fora dos ambientes (< " + K2.compacta.foraAmbMinM + " m)" : ""].filter(Boolean).join(", ") + ".");
    /* 15/11/2026: ISOMÉTRICOS (PRANCHA ÚNICA): por pavimento, uma folha grande (A0/A1) com o GERAL, o AF e o ES de cada ambiente e a caixa d'água, numerados */
    var molhados = ambsSala.filter(function (am) { return pavsA.some(function (pv) { return ambienteDoPav(ctx0, am, pv); }); }).length, obraPequena = pavsA.length <= K2.compacta.pavMax && molhados <= K2.compacta.ambMax;
    if (CJ.isoprancha && obraPequena && (temCaderno || CJ.isometricos)) avisos.push("Obra pequena (" + pavsA.length + " pavimento, " + molhados + " ambiente(s) molhado(s)): a prancha única de isométricos não foi gerada (repetiria o isométrico por ambiente).");
    else if (CJ.isoprancha) {
      var geoI = geoHid(P, cfg.isoFormato);
      pavsA.forEach(function (pv) {
        var vsI = []; try { vsI = vistasIsos(ctx0, pv, ambsSala, sistemas, pavsA); } catch (eV) { vsI = []; avisos.push("Isométricos (prancha única) " + pv.nome + ": " + (eV && eV.message || eV)); }
        /* ⚠ 17/12/2026 (HID-R00 (13): a folha "ISOMÉTRICOS - GERAL E ESQUEMAS" repetia AF/ES de cada detalhe, que o caderno já traz na folha dele): com o
           isométrico por ambiente ligado, a prancha única fica só com o que o caderno NÃO tem (o geral e a caixa d'água); sem nada disso, a folha não sai. */
        if (temCaderno) { var nAntes = vsI.length; vsI = vsI.filter(function (v) { return !v.porAmbiente; }); if (nAntes > vsI.length) avisos.push("Isométricos (prancha única) " + pv.nome + ": " + (nAntes - vsI.length) + " isométrico(s) por ambiente já estão no caderno de cada ambiente; ficaram fora da prancha única" + (vsI.length ? "." : ", que não saiu (não sobrou desenho).")); }
        var flI = vsI.length ? folhasIsos(vsI, geoI) : [];
        flI.forEach(function (it, ki) {
          defs.push({ id: "isoprancha-" + defs.length, titulo: "ISOMÉTRICOS - " + (ki ? "ESQUEMAS" : "GERAL E ESQUEMAS") + (pavsA.length > 1 ? " - " + pv.nome.toUpperCase() : "") + (flI.length > 1 ? " (" + (ki + 1) + "/" + flI.length + ")" : ""), tipo: "isoprancha", itens: it, pv: pv, grupo: "isoprancha", geo: geoI });
        });
      });
    }
    var CSan = CJ.esquema && cfg.corteSanitario !== false ? cortesDoSanitario(ctxV) : null;   /* corteSanitario: false = a porta de volta ao esquema vertical para todas as colunas */
    /* na folha grande os cortes entram no vão da folha das plantas (como o reservatório): não abrem folha */
    if (CSan && cfg.mosaico !== false && cfg.agrupar !== false) CSan.folhas = CSan.folhas.filter(function (fl) {
      return !defs.some(function (d) {
        if (!d.vistas || d.geo || (d.grupo !== "plantas" && d.grupo !== "cortes")) return false; var J = empacotar(copiaItens(d.vistas).concat(copiaItens(fl.itens)), geo.area); if (J.length !== 1) return false;
        d.vistas = J[0].itens; d.ocupacao = J[0].ocupacao; d.titulo += " E " + tituloDosCortes(fl.nomes.length) + " - " + fl.nomes.join(", ").toUpperCase(); return true;
      });
    });
    if (CSan) CSan.folhas.forEach(function (fl, k) { defs.push({ id: "corte-sanitario" + (k ? "-" + (k + 1) : ""), titulo: tituloDosCortes(fl.nomes.length) + " - " + fl.nomes.join(", ").toUpperCase(), tipo: "corte-sanitario", vistas: fl.itens, grupo: "esquema", ocupacao: fl.ocupacao }); });
    /* casa térrea (28/12/2026, pedido 226): duas colunas de 2,80 m viravam meia folha de riscos soltos. Com um pavimento só, a altura de cada descida já está na elevação da parede, no corte do banheiro e no
       isométrico do ambiente; a caixa d'água tem a folha dela. O esquema vertical fica para o prédio */
    var terreo = !!CSan && pavsA.length === 1 && (temCaderno || !!CJ.isometricos) && (!caixasReais(modelo).length || !!CJ.reservatorio);
    if (CJ.esquema && !terreo && !(CSan && CSan.cobre)) paginasDoEsquema(ctx0, colunas).forEach(function (pg, kE, L0) {
      defs.push({ id: "esquema-vertical" + (kE ? "-" + (kE + 1) : ""), titulo: "ESQUEMA VERTICAL - " + (caixasReais(modelo).length ? "RESERVAÇÃO, BARRILETE, " : "") + "ÁGUA FRIA E ESGOTO" + (L0.length > 1 ? " (" + (kE + 1) + "/" + L0.length + ")" : ""), tipo: "esquema", grupo: "esquema", colunasDe: pg });
    });
    /* 15/11/2026: FOLHA DO RESERVATÓRIO - uma por caixa d'água/reservatório do modelo (planta cotada + corte com os DN das ligações) */
    if (CJ.reservatorio) {
      var cxsR = caixasReais(modelo).map(function (qr, iq) { return { q: qr, i: iq }; }).filter(function (o2) { return !cxNaPlanta[o2.i] && isFinite(o2.q.x) && isFinite(o2.q.y) && isFinite(o2.q.z); });
      /* ETAPA 2: a caixa LIGADA (com a boia) divide a folha com outra quando as vistas das duas cabem; a caixa sem ligação segue na folha dela, que sai marcada */
      cxsR.forEach(function (o2) { var lg = null; try { lg = ligacoesCaixa(ctx0, o2.q); } catch (eL) { lg = null; } o2.ligada = !!(lg && lg.alim && (lg.alim.tubo || lg.alim.dn != null)); });
      folhasDosReservatorios(ctxV, cxsR, cfg.mosaico !== false && cfg.agrupar !== false).forEach(function (fl) {
        defs.push({ id: "reservatorio" + (fl.is.length > 1 || fl.is[0] ? "-" + fl.is.map(function (i) { return i + 1; }).join("-") : ""), titulo: "RESERVATÓRIO - " + fl.nomes.join(" E ").toUpperCase(), tipo: "reservatorio", vistas: fl.itens, caixas: fl.nomes, grupo: "reservatorio", ocupacao: fl.ocupacao });
      });
      cxsR.forEach(function (o2) { if (!resvReal(ctxV, o2.q)) avisos.push("Reservatório " + o2.q.nome + ": a família não tem a geometria da caixa no modelo - a folha com a planta e os cortes não sai. Trocar pela caixa da biblioteca."); });
    }
    /* PRESSURIZAÇÃO (js/hidpressao.js): folha própria com o detalhe da instalação e a curva com o ponto de operação */
    var HPZp = dep("HidPressao", "./hidpressao.js");
    if (CJ.detalhes && HPZp && HPZp.temNoModelo && HPZp.temNoModelo(modelo)) defs.push({ id: "detalhe-pressurizador", titulo: "DETALHE DO PRESSURIZADOR", tipo: "pressurizador", grupo: "detalhes" });
    if (CJ.detalhes) { var lay = layoutDetalhes(geo, resultado); if (lay.semLugar) avisos.push("Detalhe da caixa de inspeção: a peça em 1:5 não cabe nesta folha - usar A3 ou maior."); for (var pd = 0; pd < lay.paginas.length; pd++) defs.push({ id: "detalhes" + (pd ? "-" + (pd + 1) : ""), titulo: "DETALHES TÍPICOS" + (lay.paginas.length > 1 ? " (" + (pd + 1) + "/" + lay.paginas.length + ")" : ""), tipo: "detalhes", parte: pd, grupo: "detalhes" }); }
    var lq = null;
    if (CJ.quadro) {
      lq = linhasQuadro(ctx0);
      arr(lq).forEach(function (l) { if (PROIBIDA_QUADRO.test(txt(l.descricao))) pecaProibidaQuadro = true; if (PROIBIDA_QUADRO.test(txt(l.descricao))) avisos.push("PEÇA PROIBIDA no quadro de materiais: \"" + txt(l.descricao) + "\" - no esgoto a derivação de redução é junção 45° do catálogo, nunca tê de redução."); });
      if (lq && lq.length) { var ehCt = comCartoes(cfg), pq = ehCt ? paginarCartoes(ctx0, lq) : paginarQuadro(ctx0, lq), item0Q = 0; pq.paginas.forEach(function (pg, k) { var item0 = item0Q; pg.cols.forEach(function (cl0) { arr(cl0).forEach(function (l0) { if (!l0.grupo) item0Q++; }); }); defs.push({ item0: item0, lq: lq, id: "quadro" + (k ? "-" + (k + 1) : ""), titulo: "QUADRO DE MATERIAIS" + (pq.paginas.length > 1 ? " (" + (k + 1) + "/" + pq.paginas.length + ")" : ""), tipo: "quadro", pagina: pg, nCol: pq.nCol, linha: pq.linha, larg: pq.larg, cartoes: ehCt ? pq : null, grupo: "quadro" }); }); }
      else defs.push({ id: "quadro", titulo: "QUADRO DE MATERIAIS", tipo: "quadro", pagina: null, nCol: 1, grupo: "quadro" });
    }
    if (CJ.esquema && CJ.quadro) defs = juntarEsquemaQuadro(defs, { semEsquema: !!(CSan && CSan.cobre), geo: geo, cfg: cfg, rede: rede, ix: ix, colunas: colunas, modelo: modelo, resultado: resultado, pavs: pavs }, lq, avisos);
    /* ETAPA 2: o que a folha tem de pouco desenho se junta (plantas de vários pavimentos; isométricos pequenos em mosaico) e a folha duplicada sai */
    /* V10 (P13) — PRANCHA NO NÍVEL DO ANALISTA: (1) o quadro "ponto / P dinâmica / P estática / P mínima / atende" de TODOS os pontos (obra pequena: só se o conjunto for pedido
       de propósito, para não inchar a folha compacta; o memorial já traz a tabela); (2) a folha da rede externa de esgoto, quando o modelo tem a linha da rede. */
    var linPtNotas = null;
    if (CJ.analista && AN()) {
      var linPt = AN().pontosUtilizacao(resultado, { nomeAp: nomeAp, limites: ix.pressao });
      if (AN().nadaVerificado(linPt)) linPt = [];   /* nenhuma pressão calculada: vai para a lista de itens a confirmar (listaConfirmar), não para a folha */
      /* a tabela é a prova do cálculo que vai para a obra: sai SEMPRE que o conjunto estiver marcado, em qualquer porte. Obra pequena: vai como bloco da coluna de notas (folha de NOTAS se não couber), para não abrir uma folha só para ela */
      if (linPt.length && obraPequena) linPtNotas = linPt;
      else if (linPt.length && !pontosNoQuadro(defs, linPt, geo) && !pontosNoEsquema(defs, linPt, geo)) { var pgPt = AN().paginarPontos(linPt, geo.area, K2.titulo); pgPt.forEach(function (pg, kp) { defs.push({ id: "pressoes" + (kp ? "-" + (kp + 1) : ""), titulo: AN().TITULO.pontos + (pgPt.length > 1 ? " (" + (kp + 1) + "/" + pgPt.length + ")" : ""), tipo: "pressoes", linhas: pg, grupo: "pressoes" }); }); }
      var PfL = PERF(), perfis = []; if (PfL) { try { PfL.todos(modelo.estado, ix).forEach(function (p) { perfis = perfis.concat(PfL.partes(p, (geo.area.w - 34) * 75 / 1000 - 1.1)); }); }   /* hid:ok até 1:75 (perfil) por folha; 34 mm = coluna dos níveis, 1,1 m = beira do terreno (redeExternaReal) */ catch (eP) { avisos.push("Perfil longitudinal: " + (eP && eP.message || eP)); } }   /* os perfis que o usuário riscou na planta (js/hidperfil.js) */
      arr(AN().redeExterna(modelo.estado, ix)).concat(perfis).forEach(function (rx, kr) {
        var pgR = AN().paginarRede(rx, geo.area, K2.titulo, apiAN());
        pgR.forEach(function (q) { defs.push({ id: rx.manual ? "perfil-" + txt(rx.id) + (rx.parte && rx.parte.k > 1 ? "-f" + rx.parte.k : "") + (q.k ? "-p" + (q.k + 1) : "") : "rede-externa" + (kr ? "-" + (kr + 1) : "") + (q.k ? "-p" + (q.k + 1) : ""), titulo: (rx.manual ? "PERFIL LONGITUDINAL" : AN().TITULO.rede) + (txt(rx.nome) ? " - " + txt(rx.nome).toUpperCase() : "") + (rx.parte ? " (" + rx.parte.k + "/" + rx.parte.n + ")" : "") + (q.n > 1 ? " (" + (q.k + 1) + "/" + q.n + ")" : ""), tipo: "redeExterna", redeExt: rx, redePag: q, grupo: "redeExterna" }); });
      });
      /* a folha avulsa de UM perfil (HidPranchasUI.perfilNaFolha): só ela, numerada desde a 01 e sem mandar ver folha que não saiu */
      if (txt(opcoes && opcoes.soPerfil)) { for (var iSo = defs.length - 1; iSo >= 0; iSo--) if (!(defs[iSo].redeExt && defs[iSo].redeExt.manual && txt(defs[iSo].redeExt.id) === txt(opcoes.soPerfil))) defs.splice(iSo, 1); linPtNotas = null; }
    }
    /* V10 (P13): o que as folhas leem — nós críticos e UHC por TQ (do resultado) e o número do item do quadro para o balão de cada conexão */
    var nosCrit = AN() ? AN().nosCriticos(resultado, { colunas: colunas }) : [], tqs = AN() ? AN().tubosQueda(resultado) : [], numFn = null;
    if (AN() && CJ.quadro && lq && lq.length && cfg.baloesQuadro !== false) {
      try { var numQ = AN().numeracaoConexoes({ B: B, PC: PEC(), est: modelo.estado, aval: modelo.avaliarFam, lq: lq }); numFn = function (obj) { var n0 = obj && numQ.porId[obj.id]; return n0 ? dois(n0) : null; };   /* o mesmo formato do ITEM do quadro ("05") */ }
      catch (eNq) { numFn = null; avisos.push("Balões do isométrico: numeração do quadro indisponível (" + (eNq && eNq.message || eNq) + ")."); }
    }
    defs = tirarDuplicadas(defs, avisos); defs = juntarPoucoOcupadas(defs, geo, cfg, avisos); defs = montarMosaicos(defs, geo, cfg, avisos); if (celIso) defs = juntarIsosLinha(defs, geo, celIso, avisos);
    if (!defs.length) return { ok: false, folhas: [], avisos: avisos.concat(["Nenhum conjunto de folhas escolhido (ou nada a desenhar nos sistemas escolhidos)."]) };
    if (refazGeral && cfg.mosaico !== false && cfg.agrupar !== false) {
      var faixaG = faixaDaFolha(geo, { tipo: "isolinha" }, resultado, prefixo, !!portalDe(cfg)); defs = geraisNaFaixa(defs, { refaz: refazGeral, faixa: faixaG, avisos: avisos });
      defs = juntarGeralEsquema(defs, { semEsquema: !!(CSan && CSan.cobre), geo: geo, refaz: refazGeral, faixa: faixaG, cx: { rede: rede, ix: ix, colunas: colunas, pavs: pavs, modelo: modelo }, avisos: avisos });
    }
    if (cfg.mosaico !== false && cfg.agrupar !== false) defs = usarColuna(defs, geo, resultado, prefixo, !!portalDe(cfg), avisos);
    /* a coluna: legenda + convenções + notas + normas + pendências; o que não couber vai para a folha de NOTAS */
    var blocos = notasDe({ r: resultado, cfg: cfg }), qrTxt = portalDe(cfg);
    /* a folha de cômodo cujas notas não couberam na faixa (js/hidcaderno.js tabelasNaFaixa): só o que as notas gerais ainda não dizem, num item delas. ⚠ Um bloco próprio com as cinco notas fazia a coluna
       transbordar e abria uma folha só de notas (25/12/2026) */
    if (defs.some(function (df) { return df._faixa && df._faixa.semNotas; })) blocos[0].itens.push(K2.notaFolhaAmbiente);
    blocos.splice(0, 0, { titulo: "CONVENÇÕES", itens: convencoesDe() });
    if (linPtNotas) blocos.splice(1, 0, { titulo: TIT_PRESSOES, itens: linPtNotas.map(function (r) { return { t: AN().textoPonto(r), cor: r.atende === "NÃO" ? K2.vermelho : AN().COR_SIT[r.cor] || null }; }) });   /* V10 (P13): a tabela de pressões da obra pequena */
    var linPts = linhasLegendaPontos(modelo, rede, nomeAp);
    if (linPts.length) blocos.splice(0, 0, { titulo: K2.legTab.titulo, tabela: linPts });
    blocos.splice(0, 0, { titulo: K2.simbLeg.titulo, cab: K2.simbLeg.cab, tabela: linhasSimbolos() });
    blocos.splice(0, 0, { titulo: K2.coresSis.titulo, cab: K2.coresSis.cab, tabela: K2.coresSis.linhas.map(function (q) { return [q[0], "", q[1]]; }) });
    blocos.splice(0, 0, { titulo: "OBSERVAÇÕES", numerar: true, itens: K2.observacoes.slice() });
    if (txt(opcoes && opcoes.soPerfil)) blocos = blocos.filter(function (b) { return /^(OBSERVAÇÕES|NOTAS GERAIS)/.test(txt(b.titulo)); });   /* a folha de um perfil só: nem símbolo de isométrico nem lista de aparelho, e nenhuma segunda folha só de notas */
    var plano = planejarColuna(geo, blocos, resultado, !!qrTxt);
    /* as notas que não couberam na 1ª folha vão para a faixa livre de uma folha de quadro/esquema, se couberem INTEIRAS; só sem isso abre-se a folha de notas */
    var defNotas = null;
    if (plano.saem.length && cfg.mosaico !== false && cfg.agrupar !== false) defs.forEach(function (df, i) {
      if (defNotas || i === 0 || df.geo || df.usaColuna || !/^(esqquadro|quadro|esquema|corte-sanitario|reservatorio)$/.test(df.tipo)) return;   /* o corte e o reservatório são a peça em escala, com o nome escrito: a tabela de símbolos unifilares na faixa não servia a nada */
      var hN = alturaNotasColuna(geo, plano.saem, resultado, df, !!qrTxt); if (hN) { df.notasNaColuna = hN; defNotas = df; }
    });
    if (plano.saem.length && !defNotas) {
      var pgN = paginarNotas(plano.saem, geo.area, AP().estilo().T, AP()), dN = cfg.mosaico !== false && cfg.agrupar !== false ? distribuirNotas(defs, plano.saem, geo, resultado, !!qrTxt) : null, dividido = false;
      /* ⚠ em até K2.compacta.notasFolhas folhas (27/12/2026): no A4 cada bloco caía numa folha e a remissão saía "VER FOLHAS HID-01, HID-06, HID-07, HID-08, HID-09, HID-10 E HID-11"; aí a folha de
         notas é mais fácil de usar na obra do que seis folhas para procurar uma nota */
      var dfsN = dN ? dN.usos.map(function (u) { return u.vaga.df; }).filter(function (d, k, L) { return L.indexOf(d) === k; }).length : 0;   /* a mesma folha pode ter dois vãos */
      if (dfsN && dfsN <= K2.compacta.notasFolhas) {
        var pgR = dN.resto.length ? paginarNotas(dN.resto, geo.area, AP().estilo().T, AP()) : [];
        if (pgR.length < pgN.length) {   /* só reparte se isso poupa folha */
          dividido = true; pgN = pgR;
          dN.usos.forEach(function (u) { var d0 = u.vaga.df; if (u.vaga.faixa) { d0.notasNaColuna = dN.h; d0.notasBlocos = u.blocos; } else d0.notasArea = arr(d0.notasArea).concat([{ rect: u.vaga.rect, blocos: u.blocos, h: dN.h }]); });
        }
      }
      pgN.forEach(function (pg, ip) { defs.push({ id: ip ? "notas" + (ip + 1) : "notas", titulo: "NOTAS GERAIS, CONVENÇÕES E NORMAS" + (pgN.length > 1 ? " (" + (ip + 1) + "/" + pgN.length + ")" : ""), tipo: "notas", grupo: "notas", blocos: pgN.length > 1 || dividido ? pg : null }); });
    }
    encherVistas(defs, geo, cfg, ctxV);
    var feitas = [], offs = [];
    if (cfg.mosaico !== false && cfg.agrupar !== false) defs = juntarFolhas(defs, geo.area, desenharParte, cabemIsos, avisos);
    if (!qrTxt && defs.some(function (df) { return ambDaDef(df, ambientes); })) avisos.push(K2.avisoSemPortal);
    /* ⚠ GERAR EM PASSOS (16/12/2026, o Rogério: "tem que mostrar a porcentagem, senão o cliente acha que o sistema travou"). O laço das folhas virou
       folhaDef e o fechamento virou concluir(): o gerar() de sempre roda tudo de uma vez (testes, documentos, linha de comando); com opcoes._passos ele
       devolve os passos e quem chama (gerarPassos) desenha UMA folha por vez e devolve a tela entre elas — a barra anda e o navegador não dá "a página
       não responde". O estado do módulo (FOTO3D, IMAGENS, DEF_ATUAL…) só é limpo no concluir(): nunca dois gerar em passos ao mesmo tempo (a tela trava o botão). */
    /* o desenho de UMA definição de folha no desenhador de c (separado do folhaDef para o passo "enche a folha" poder desenhar à parte) */
    function desenharDef(c, df) {
      var D = c.D, geoF = c.geo, res = null;
      if (df.partes) res = folhaJuntas(c, df);
      else if (df.vistas) { c.vistas = df.vistas; res = folhaVistas(c); if (df.isoFaixa) { folhaIsosLinha(c, { itens: [df.isoFaixa], n0: df.vistas.length }); res.escala += " / SEM ESCALA"; }
        if (df.pontos) { var aV = geoF.area; AN().folhaPontos(subFolha(c, { x: aV.x, y: aV.y + df.pontosY, w: aV.w, h: aV.h - df.pontosY }, { titulo: AN().TITULO.pontos, linhasPontos: df.pontos, colunasPontos: df.pontosCols }), apiAN()); } }
      else if (df.tipo === "incendio") res = folhaIncendio(c);
      else if (df.tipo === "tratamento") res = folhaTratamento(c);
      else if (df.tipo === "iso") res = folhaIso(c);
      else if (df.tipo === "isolinha") res = folhaIsosLinha(c, df);
      else if (df.tipo === "esquema" && df.pontos) {
        var ae = geoF.area;
        res = folhaEsquema(subFolha(c, { x: ae.x, y: ae.y, w: ae.w, h: df.pontosY - K2.blocoEntre }, {}));
        AN().folhaPontos(subFolha(c, { x: ae.x, y: ae.y + df.pontosY, w: ae.w, h: ae.h - df.pontosY }, { titulo: AN().TITULO.pontos, linhasPontos: df.pontos, colunasPontos: df.pontosCols }), apiAN());
      }
      else if (df.tipo === "esquema") res = folhaEsquema(c);
      else if (df.tipo === "pressoes") res = AN().folhaPontos(c, apiAN());
      else if (df.tipo === "redeExterna") res = AN().folhaRedeExterna(c, apiAN());
      else if (df.tipo === "quadro") {
        if (df.pontos) c.titulo = df.tituloQuadro;
        res = folhaQuadro(c);
        if (df.pontos) { var aq = geoF.area; AN().folhaPontos(subFolha(c, { x: aq.x, y: aq.y + df.pontosY, w: aq.w, h: aq.h - df.pontosY }, { titulo: AN().TITULO.pontos, linhasPontos: df.pontos, colunasPontos: df.pontosCols }), apiAN()); c.titulo = df.titulo; }
      }
      else if (df.tipo === "esqquadro") res = folhaEsqQuadro(c, df);
      else if (df.tipo === "notas") res = folhaNotas(c);
      else if (df.tipo === "esquemaIso") { c.persp = df.persp; res = folhaEsquemaIso(c); }
      else if (df.tipo === "perspectiva") { c.persp = df.persp; c.raster = rasterDe(df.persp); res = folhaPerspectiva(c); c.raster = null; }
      else if (df.tipo === "isoprancha") { c.pv = df.pv; res = folhaIsos(c, df); }
      else if (df.tipo === "mosaico") { c.pv = df.pv; res = folhaMosaico(c, df); }
      else if (df.tipo === "ambientes") { c.pv = df.pv; res = dep("HidCaderno", "./hidcaderno.js").folhaAmbientes(c, df); }
      else if (df.tipo === "pressurizador") { c.modelo = c.modelo || modelo; res = dep("HidPressao", "./hidpressao.js").folhaPrancha(c); }
      else res = folhaDetalhes(c);
      return res;
    }
    function ctxDaFolha(df, i, D) {
      var chk = { tubos: [], cotas: [] };
      var geoF = df.geo || geo; D._kFolha = kTitPapel(geoF); D._area = geoF.area; var c = { D: D, geo: geoF, r: resultado, rede: rede, ix: ix, colunas: colunas, pavs: pavs, avisos: avisos, n: i + 1, AP: A, titulo: df.titulo, sis: df.sis, trs: df.trs, iso: df.iso, pv: df.pv, prims: prims, offs: offs,
                cfg: cfg, modelo: modelo, ambientes: ambientes, nomeAp: nomeAp, chk: chk, cortes: df.cortes, parte: df.parte, colunasDe: df.colunasDe || null, quadroPagina: df.pagina, quadroItem0: df.item0, quadroNCol: df.nCol, quadroCartoes: df.cartoes || null, quadroLinha: df.linha, quadroLarg: df.larg, blocosExtra: df.blocos || plano.saem, nosCriticos: nosCrit, tubosQueda: tqs, numeracaoQuadro: numFn, linhasPontos: df.linhas, redeExt: df.redeExt, redePag: df.redePag, estaticaMax: AN() ? AN().notaEstatica(resultado) : null };
      return c;
    }
    /* uma parte da folha juntada, desenhada sozinha (para medir e depois levar ao lugar dela) */
    function desenharParte(df, num0, nBloco, nClip, i) {
      var D = folhaNova(E), c = ctxDaFolha(df, i || 0, D), d = {}, k, res = null, antes = DEF_ATUAL;
      for (k in df) if (Object.prototype.hasOwnProperty.call(df, k)) d[k] = df[k];
      d.num0 = num0; c.avisos = []; c.prims = []; c.offs = []; c.semLivre = true; D._nVistaRv = num0; D._nBloco = nBloco; D._nClip = nClip; DEF_ATUAL = df;
      try { res = desenharDef(c, d); if (res && D.resolverRotulos) D.resolverRotulos(c.chk); } catch (e) { res = null; }
      DEF_ATUAL = antes;
      return res ? { T: D, c: c, res: res, caixa: caixaDoDesenho(D) } : null;
    }
    /* os isométricos da folha juntada cabem sem encolher? */
    function cabemIsos(df) {
      var D = folhaNova(E), c = ctxDaFolha(df, 0, D), antes = DEF_ATUAL, ok = false; c.avisos = []; c.prims = []; c.offs = []; DEF_ATUAL = df;
      try { ok = !!isosLivres(c, df, 0, function (cc, q) { isoNaCelula(cc, q, 1); }); } catch (e) { ok = false; }
      DEF_ATUAL = antes; return ok;
    }
    function folhaJuntas(c, df) {
      var escs = [], nl = [];
      df.partes.forEach(function (p) {
        var m = desenharParte(p.df, p.num0, c.D._nBloco || 0, c.D._nClip || 0, c.n - 1); if (!m) { c.avisos.push("Folha " + dois(c.n) + ": " + txt(p.df.titulo) + " não pôde ser desenhada."); return; }
        var rect = { x: p.tx, y: p.ty, w: m.caixa.x1 - m.caixa.x0, h: m.caixa.y1 - m.caixa.y0 }, semBloco = !m.T.s.some(function (q) { return /^<g data-bloco=/.test(q); }), n0 = c.D.s.length;
        juntarDesenho(c.D, c.chk, m.T, m.c.chk, 1, m.caixa.x0, m.caixa.y0, p.tx, p.ty);
        c.D._nBloco = m.T._nBloco; c.D._nClip = m.T._nClip;
        /* o editor move a folha por blocos: a parte que não abriu os dela vira um */
        if (semBloco) { c.D.s.splice(n0, 0, blocoAbre(c.D, txt(p.df.tipo), m.res.escala, rect, "")); c.D.s.push("</g>"); }
        arr(m.c.avisos).forEach(function (a0) { c.avisos.push(a0); }); arr(m.c.prims).forEach(function (a0) { c.prims.push(a0); });
        txt(m.res.escala).split(" / ").forEach(function (e0) { if (e0 && escs.indexOf(e0) < 0) escs.push(e0); }); if (m.res.naoLiberado) nl.push(m.res.naoLiberado);
      });
      return { escala: escs.join(" / ") || "INDICADA", naoLiberado: nl.join("  |  ") };
    }
    function folhaDef(df, i) {
      var D = marcarCamadas(new A.Desenho(E, [])), c = ctxDaFolha(df, i, D), chk = c.chk, geoF = c.geo, res = {};
      var nS0 = D.s.length; DEF_ATUAL = df;
      try {
        res = encherSemEscala(c, df, desenharDef) || desenharDef(c, df);
        if (df.detalhesNaColuna) folhaDetalhes(subFolha(c, df.rectColuna, { titulo: "DETALHES TÍPICOS", parte: 0, cabecalho: true }));
        arr(df.notasArea).forEach(function (q) { var Tn = E.T; desenharBlocos(D, A, q.blocos, q.rect.x, q.rect.y, q.rect.w, q.h, Tn.quadro * K2.tituloQuadro, q.rect.y + q.rect.h); });
        /* DWG POR VIEWPORTS: a folha que não marcou as próprias vistas vira UM bloco (escala = a do rótulo da folha; "SEM ESCALA" = sem) */
        if (res && D.s.length > nS0 && !D.s.slice(nS0).some(function (q) { return /^<g data-bloco=/.test(q); })) {
          D.s.splice(nS0, 0, blocoAbre(D, txt(df.tipo) || "vista", res.escala, geoF.area, df.persp && df.persp.chave ? df.persp.chave : "")); D.s.push("</g>");
          arr(D._rot).forEach(function (rc) { if (rc.i >= nS0) rc.i++; });   /* o posicionador guarda o índice do texto no SVG: a abertura do bloco desloca tudo 1 */
          arr(D._grp).forEach(function (g) { if (g.s >= nS0) { g.s++; g.s1++; } g.ch.forEach(function (q) { if (q.s >= nS0) q.s++; }); });
        }
      } catch (e) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (e && e.message ? e.message : String(e))); D.texto(geo.area.x + K2.erroX, geo.area.y + K2.erroY, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", E.T.titulo, { cor: K2.vermelho }); }
      if (!res) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): nada a desenhar (sem colunas de AF nem tubos de queda); folha mantida vazia."); res = {}; D.texto(geo.area.x + K2.erroX, geo.area.y + K2.vazioY, "Sem colunas de água fria nem tubos de queda no modelo.", E.T.nota, { cor: K2.vermelho }); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1), chk: chk, geo: geoF, naoLib: txt(res && res.naoLiberado) });
    }
    function concluir() {
    /* 23/12/2026, decisão do RT da RA: a prancha não leva "NÃO LIBERADO", "ERRO DE CÁLCULO" nem "PRELIMINAR - COM PENDÊNCIAS". Com erro pendente, o texto PADRÃO do carimbo
       diz só "EMISSÃO INICIAL" (o programa não afirma "projeto executivo" sozinho); o que o usuário escreveu na descrição da revisão vale como está. */
    var errosCalc = arr(resultado.avisos).filter(function (q) { return q && q.gravidade === "erro"; }), temErroCalc = !!(resultado.fixture || errosCalc.length), descRev = txt(opcoes.descricaoRevisao) || cfg.descricaoRevisao;
    if (temErroCalc && descRev === configPadrao().descricaoRevisao) descRev = descRev.replace(/\s*-\s*PROJETO EXECUTIVO$/, "");
    var faltaCarimbo = [["OBRA", opcoes.obra], ["PROPRIETÁRIO", opcoes.proprietario], ["LOCAL", opcoes.local], ["RESPONSÁVEL TÉCNICO", opcoes.responsavel]].filter(function (q) { return !txt(q[1]).trim(); }).map(function (q) { return q[0]; });
    if (faltaCarimbo.length) avisos.push("Carimbo sem " + faltaCarimbo.join(", ") + ": preencher os dados da obra antes de emitir.");
    if (temErroCalc) avisos.push("Cálculo com erro pendente" + (errosCalc.length ? ": " + errosCalc.length + " item(ns) para o calculista conferir antes de emitir" : "") + ". Não sai escrito nas pranchas.");
    errosCalc.forEach(function (q) { avisos.push("Erro de cálculo: " + txt(q.texto)); });
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, revNum = rev.replace(/^R/i, "") || "00";
    /* ⚠ o id da folha é a chave dela na aba do BIM (imagem, ajuste e o que a pessoa desenha): "ambientes-1" se repetia em cada pavimento e a folha do térreo
       mostrava a imagem da do andar de cima — o desenho à mão de uma iria para a outra */
    var idsUsados = {};
    feitas.forEach(function (f) {
      var id = f.def.id, k = 2; while (idsUsados[id]) id = f.def.id + "-p" + (k++);
      idsUsados[id] = 1;
      if (id !== f.def.id) { var d2 = {}; Object.keys(f.def).forEach(function (c) { d2[c] = f.def[c]; }); d2.id = id; f.def = d2; }
    });
    var pr = P.normalizar({ id: "hidpranchas", nome: "Projeto hidrossanitário", formato: formato, orientacao: "paisagem", origem: "hidro",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional),
                 obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario), contratante: txt(opcoes.contratante), local: txt(opcoes.local),
                 codigo: codigo, data: data, revisoes: arr(opcoes.revisoesAnteriores).map(function (q) { return [txt(q[0]), txt(q[1]), txt(q[2])]; }).concat([[revNum, descRev, data]]) },   /* R01: a linha da R00 fica no quadro de revisões */
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: prefixo + "-" + f.rotulo }; }) });   /* R01: o código do desenho é HID-nn (a revisão vai na coluna REV do carimbo), não "HID R00" */
    var nPrinc = feitas.length, verif = { folhas: [], sobreposicoes: 0, rotuloTubo: 0, rotuloCota: 0 }, nNotas = null;
    feitas.forEach(function (f) { if ((f.def.tipo === "notas" || f.def.notasNaColuna || f.def.notasArea) && nNotas == null) nNotas = prefixo + "-" + f.rotulo; });
    var mapaNotas = null, folhasNotas = [];   /* só com 2+ folhas de notas (ou com as notas repartidas pelas faixas): título do bloco -> folha onde ele está (ver colunaLegenda) */
    feitas.forEach(function (f) {
      var bl = f.def.tipo === "notas" && f.def.blocos ? f.def.blocos : arr(f.def.notasBlocos); arr(f.def.notasArea).forEach(function (q) { bl = bl.concat(q.blocos); }); if (!bl.length) return;
      mapaNotas = mapaNotas || {}; folhasNotas.push(prefixo + "-" + f.rotulo); bl.forEach(function (b) { mapaNotas[b.titulo] = prefixo + "-" + f.rotulo; });
    });
    /* ETAPA 2: o contexto do auditor (a casa inteira, o nº de ambientes, a peça proibida do quadro) */
    var casaBB = (function () { var xs = [], zs = []; arr(rede.trechos).forEach(function (t) { if (t.sistema === "incendio") return; xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); }); return xs.length ? { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs) } : null; })();
    var ctxAud = { c0: ctx0, casa: casaBB, nAmb: arr(ambientes).length, pecaProibida: pecaProibidaQuadro }, audFolhas = [];
    var folhas = feitas.map(function (f, i) {
      var gF = f.geo || geo, plF = colunaEnxuta(gF === geo ? plano : planejarColuna(gF, blocos, resultado, !!qrTxt), i, f.def), D = f.D, fl = pr.folhas[i], W = gF.papel.w, Hp = gF.papel.h, M = gF.moldura, Fd = marcarCamadas(new A.Desenho(E, null));
      if (D.resolverRotulos) verif.rotulosMovidos = (verif.rotulosMovidos || 0) + D.resolverRotulos(f.chk);   /* POSICIONADOR: uma vez por folha, com cotas e rótulos já criados, ANTES de montar o SVG */
      var corpoBase = D.svg(), corpoSvg = corpoBase, aud = auditarFolha(f.def, corpoBase, gF, ctxAud), marcasAud = aud.problemas.filter(function (q) { return q.marca; }).map(function (q) { return q.texto; });
      audFolhas.push({ numero: prefixo + "-" + f.rotulo, titulo: f.def.titulo, tipo: f.def.tipo, ocupacao: aud.ocupacao, oculto: aud.oculto, problemas: aud.problemas });
      aud.problemas.forEach(function (q) { avisos.push("Auditor da folha " + prefixo + "-" + f.rotulo + ": " + q.texto + (q.marca ? " - conferir antes de emitir." : ".")); });
      Fd.ret(M.x, M.y, M.w, M.h, "HID-MOLDURA"); marcasDobra(Fd, gF);
      /* o que a TELA mostra como pendência desta folha (não é desenhado: ver o comentário de 23/12/2026 acima) */
      var motivoNL = [temErroCalc ? K2.conferir.erroCalc : "", f.naoLib, marcasAud.length ? K2.conferir.auditoria + marcasAud.join("; ").toUpperCase() : ""].filter(Boolean).join("  |  ");
      var ambF = qrTxt ? ambDaDef(f.def, ambientes) : null, qrF = ambF ? linkAmbientes(qrTxt, ambF.ids) : qrTxt;
      if (!colunaLegenda(Fd, gF, plF, { qr: qrF, qrAmb: ambF ? ambF.nomes : null, folhaNotas: nNotas, mapaNotas: mapaNotas, folhasNotas: folhasNotas, numero: prefixo + "-" + f.rotulo, titulosFicam: plano.ficam.map(function (b) { return b.titulo; }), folhaRef: prefixo + "-" + feitas[0].rotulo, folhaDef: f.def, primeira: i === 0, r: resultado }) && i === 0) avisos.push("Legenda e notas não cabem na coluna com a letra mínima do padrão: conferir.");
      A.carimbo(Fd, pr, fl, gF, empObj, opcoes.logo || null, f.rotulo + "/" + dois(nPrinc));
      var numero = prefixo + "-" + f.rotulo;
      /* ETAPA 3: o AJUSTE MANUAL (viewport, rótulos movidos, camadas escondidas) entra por cima do desenho automático; svgBase = a folha SEM ele (o "voltar ao automático" da tela e o que se guarda no projeto) */
      var EDX = EDT(), temAj = !!(EDX && AJ && Object.keys(AJ.vistas).length), moldura = Fd.svg();
      if (temAj) {
        var recAj = [], sobAj = []; corpoSvg = EDX.aplicarSvg(corpoBase, AJ, recAj, sobAj);
        sobAj.forEach(function (q) { avisos.push("Folha " + numero + ": pelo ajuste manual, \"" + q.nome + "\" está por cima de \"" + q.com + "\" - conferir antes de emitir."); });
        recAj.forEach(function (q) { avisos.push("Folha " + numero + ": o ajuste manual que movia \"" + q.nome + "\" fazia a vista cobrir \"" + q.com + "\"; ela saiu na posição automática (o ajuste continua guardado; no editor, \"Voltar ao automático\" apaga)."); });
      }
      /* ⚠ 16/12/2026 (prancha de referência: "Arial regular em tudo; não há negrito na folha"): o desenhador comum (js/acopranchas.js DP.texto) põe font-weight bold em todo texto para engrossar a RomanS; a folha hidro é Arial e sai REGULAR */
      var semNegrito = function (s) { return String(s).replace(/ font-weight="bold"/g, ""); };
      var montarSvg = function (corpo) { corpo = semNegrito(corpo); return '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(Hp) + 'mm" viewBox="0 0 ' + n(W) + " " + n(Hp) + '" font-family="' + FONTE + '" data-folha="' + esc(f.def.id) + '" data-numero="' + esc(numero) + '"' + (qrF ? ' data-qr="' + esc(qrF) + '"' + (ambF ? ' data-qr-ambiente="' + esc(ambF.ids.join(K2.qrSep)) + '"' : "") : "") + '>' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" +
        '<rect x="0" y="0" width="' + n(W) + '" height="' + n(Hp) + '" fill="#fff"/>' + '<g data-corpo="1">' + corpo + "</g>" + '<g data-folha-moldura="1">' + moldura + "</g></svg>"; };
      var svg = montarSvg(corpoSvg), svgBase = corpoSvg === corpoBase ? svg : montarSvg(corpoBase);
      var cx = D.caixas || [], pares = A.sobreposicoes(cx), cf = conferirFolha(cx, f.chk);
      verif.folhas.push({ numero: numero, tipo: f.def.tipo, textos: cx.length, sobreposicoes: pares.length, pares: pares.slice(0, K2.parEx), rotuloTubo: cf.rotuloTubo.length, rotuloCota: cf.rotuloCota.length, chamadaTexto: cf.chamadaTexto.length, chamadasConferidas: arr(f.chk && f.chk.chamadas).length, exTubo: cf.rotuloTubo.slice(0, K2.parEx), exCota: cf.rotuloCota.slice(0, K2.parEx) });
      verif.sobreposicoes += pares.length; verif.rotuloTubo += cf.rotuloTubo.length; verif.rotuloCota += cf.rotuloCota.length; verif.chamadaTexto = (verif.chamadaTexto || 0) + cf.chamadaTexto.length; verif.chamadasConferidas = (verif.chamadasConferidas || 0) + arr(f.chk && f.chk.chamadas).length; verif.chamadasOmitidas = (verif.chamadasOmitidas || 0) + ((f.chk && f.chk.chamadasOmitidas) || 0);
      if (pares.length) avisos.push("Folha " + numero + ": " + pares.length + " par(es) de textos sobrepostos (ex.: " + pares.slice(0, K2.parAviso).map(function (q) { return q[0] + " x " + q[1]; }).join("; ") + ").");
      if (cf.rotuloTubo.length) avisos.push("Folha " + numero + ": " + cf.rotuloTubo.length + " rótulo(s) sobre tubo (ex.: " + cf.rotuloTubo.slice(0, K2.parAviso).map(function (q) { return q[0]; }).join("; ") + ").");
      if (cf.chamadaTexto.length) avisos.push("Folha " + numero + ": " + cf.chamadaTexto.length + " linha(s) de chamada cruzando texto (ex.: " + cf.chamadaTexto.slice(0, K2.parAviso).map(function (q) { return q[0]; }).join("; ") + ").");
      if (cf.rotuloCota.length) avisos.push("Folha " + numero + ": " + cf.rotuloCota.length + " rótulo(s) sobre cota (ex.: " + cf.rotuloCota.slice(0, K2.parAviso).map(function (q) { return q[0]; }).join("; ") + ").");
      return { id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, ambIds: arr(f.def.ambientes).map(function (a) { return a && a.id; }).concat(f.def.ambiente ? [f.def.ambiente] : []),
               ambGrupos: arr(f.def.ambientes).map(function (a, k) { return a && arr(f.def.grupos)[k] ? txt(a.id) + "|" + f.def.grupos[k] : null; }).filter(Boolean), tipo: f.def.tipo, grupo: f.def.grupo, formato: f.def.geo ? cfg.isoFormato : formato, escala: f.escala, svg: svg, areaDes: f.geo.area, caixasTexto: cx,
               naoLiberado: motivoNL, qr: qrF || "", qrAmbientes: ambF ? ambF.ids : [], vistas: arr(f.def.vistas).map(function (it) { return it.titulo; }), trechos: Object.keys(f.D._vistos || {}), ocupacao: f.def.ocupacao == null ? null : Math.round(f.def.ocupacao * 100) / 100,
               svgBase: svgBase, editaveis: EDX ? EDX.blocosDoSvg(corpoBase) : [], ajustada: svg !== svgBase };
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg.replace(/data:image\/[^"']+/g, ""))) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    var auditoria = (function () {
      var oc = audFolhas.filter(function (q) { return q.ocupacao != null; }), ov = audFolhas.filter(function (q) { return q.oculto != null; });
      return { folhas: audFolhas, nFolhas: audFolhas.length, ocupacaoMedia: oc.length ? oc.reduce(function (a0, q) { return a0 + q.ocupacao; }, 0) / oc.length : null, ocultoMedio: ov.length ? ov.reduce(function (a0, q) { return a0 + q.oculto; }, 0) / ov.length : null,
        vazias: audFolhas.filter(function (q) { return q.problemas.some(function (p0) { return p0.codigo === "QUASE_VAZIA"; }); }).length, reprovadas: audFolhas.filter(function (q) { return q.problemas.some(function (p0) { return p0.marca; }); }).length };
    })();
    var imgsR = IMAGENS || {}, vistasMod = VISTAS_GER; FOTO3D = null; IMAGENS = null; ICONES = null; EXISTE = null; AJ = null; DEF_ATUAL = null; VISTAS_GER = {};
    resolverFolhasChamada(folhas); CH_FOLHA = [];
    resolverMarcasElev(folhas); ELEV_NUM = {};
    return { ok: true, folhas: folhas, avisos: avisos, confirmar: listaConfirmar(resultado), verificacao: verif, isometricos: iso.desenhos, fixture: !!resultado.fixture, config: cfg, ambientes: ambientes, prefixo: prefixo, revisao: rev, imagensPorChave: imgsR, vistasModelo: vistasMod, auditoria: auditoria, liberado: auditoria.reprovadas === 0 && !temErroCalc };   /* liberado = o auditor não reprovou folha E não há erro de cálculo pendente */
    }
    /* a maior escala em que uma planta saiu (o menor denominador); largar() solta o estado do motor quando só o preparo foi usado */
    function escalaPlanta() { var m = 0; defs.forEach(function (d) { arr(d.vistas).forEach(function (it) { if (it.ref && it.ref.g === "planta" && (!m || it.ref.e < m)) m = it.ref.e; }); }); return m || null; }
    function largar() { FOTO3D = null; IMAGENS = null; ICONES = null; EXISTE = null; AJ = null; DEF_ATUAL = null; VISTAS_GER = {}; CH_FOLHA = []; ELEV_NUM = {}; }
    if (opcoes._passos) return { passos: true, n: defs.length, titulo: function (k) { return txt(defs[k] && defs[k].titulo); }, passo: function (k) { folhaDef(defs[k], k); }, concluir: concluir, escalaPlanta: escalaPlanta, largar: largar };
    defs.forEach(folhaDef);
    return concluir();
  }
  /* a geração em passos, para a tela: aoProgresso(fração 0–1, texto). espera(fn) devolve a tela antes do próximo passo (padrão: setTimeout 0).
     As frações são de APRESENTAÇÃO (preparo, folhas, fechamento), não medição: o preparo (plantas, cortes, isométricos) leva uma parte fixa da barra. */
  function gerarPassos(resultado, modelo, opcoes, aoProgresso, espera) {
    var PG = K2.passos, avisa = function (f, t) { if (typeof aoProgresso === "function") { try { aoProgresso(f, t); } catch (e) { /* a barra não derruba a geração */ } } };
    espera = espera || function (fn) { setTimeout(fn, 0); };
    return new Promise(function (ok, falha) {
      avisa(PG.inicio, "Preparando plantas, cortes e isométricos");
      espera(function () {
        var o = {}, g = null; for (var k in opcoes) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k]; o._passos = true;
        try { g = gerar(resultado, modelo, o); } catch (e) { falha(e); return; }
        if (!g || !g.passos) { ok(g); return; }
        var i = 0;
        (function proximo() {
          if (i >= g.n) { avisa(PG.fim, "Conferindo as folhas e montando o carimbo"); espera(function () { try { ok(g.concluir()); } catch (e2) { falha(e2); } }); return; }
          avisa(PG.preparo + (PG.fim - PG.preparo) * i / g.n, "Folha " + (i + 1) + " de " + g.n + ": " + g.titulo(i));
          espera(function () { try { g.passo(i); } catch (e3) { falha(e3); return; } i++; proximo(); });
        })();
      });
    });
  }
  /* a escala em que as plantas sairiam no Automático, com o resto das opções como está (só o preparo: nenhuma folha é desenhada nem a cena fotografada). A tela
     usa para avisar quando a escala fixa escolhida deixa a planta menor. null = não há planta */
  function escalaAutomatica(resultado, modelo, opcoes) {
    var o = {}, k; for (k in opcoes) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k];
    o.escala = "auto"; o._passos = true; o.foto3d = undefined;
    var g = gerar(resultado, modelo, o); if (!g || !g.passos) return null;
    var e = g.escalaPlanta(); g.largar(); return e;
  }
  /* as colunas de AF (mesmo critério do isométrico) */
  function colunasPublicas(H, trAF, opcoes) {
    /* reaproveita o gerador do isométrico: ele nomeia AF-n pela cadeia vertical; aqui só precisamos do mapa trecho → coluna */
    var vert = trAF.filter(function (t) { return t.vertical; }), cad = [], KI = H.K;
    vert.forEach(function (t) {
      var c = null; cad.forEach(function (q) { if (!c && Math.abs(q.x - t.p1.x) < KI.tolNo_m && Math.abs(q.z - t.p1.z) < KI.tolNo_m) c = q; });
      if (!c) { c = { ids: [], x: t.p1.x, z: t.p1.z, L: 0 }; cad.push(c); }
      c.ids.push(t.id); c.L += Math.abs(t.p2.y - t.p1.y);
    });
    var min = num(opcoes && opcoes.colunaMinima_m, KI.colunaMin_m);
    return H.colunasAF ? H.colunasAF(trAF, min) : {};   /* o MESMO critério do isométrico (coluna AF-n × sub-ramal SR-n) */
  }

  /* ------------------------------------------------------------ EXPORTAR (mesmo caminho das outras pranchas: SVG → SvgPdf) */
  function exportar(r, formato) {
    if (!r || !r.ok) return null;
    if (formato === "svg") return r.folhas.map(function (f) { return { nome: f.numero + " " + f.titulo + ".svg", svg: f.svg }; });
    if (formato === "pdf") { var S = PDF(); return S ? S.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Projeto hidrossanitário", imagensPorChave: r.imagensPorChave || {} }) : null; }
    if (formato === "dxf") return paraDxf(r);
    return null;
  }

  /* R01: o contexto-base (rede, índices do cálculo, pavimentos, ambientes) que o CADERNO (js/hidcaderno.js) e o isométrico por ambiente usam, no formato de folha escolhido */
  function ctxBase(resultado, modelo, opcoes, formato) {
    opcoes = opcoes || {};
    var P = PR(), A = AP(), H = HI(), B = BI(), cfg = normalizarConfig(opcoes);
    var rede = redeDoHidro(B.rede(modelo.estado, modelo.avaliarFam)), ix = H.indicesResultado(resultado), avisos = [];
    var pavs = arr(opcoes.pavimentos).filter(function (p) { return p && isFinite(+p.cota); }).map(function (p) { return { nome: txt(p.nome), cota: +p.cota }; }).sort(function (a, b) { return a.cota - b.cota; });
    if (!pavs.length) pavs = [{ nome: "PISO", cota: 0 }];
    pavs.forEach(function (p, i) { p.topo = i + 1 < pavs.length ? pavs[i + 1].cota : Infinity; p.base = i ? p.cota - K2.cortePiso : -Infinity; p.sup = i + 1 < pavs.length ? pavs[i + 1].cota - K2.cortePiso : Infinity; });
    var geo = geoHid(P, formato || "A3");
    var colunas = colunasPublicas(H, arr(rede.trechos).filter(function (t) { return t.sistema === "agua_fria"; }), opcoes);
    nomesPrumadas(modelo, colunas, ix);
    var ambientes = arr(opcoes.ambientes).length ? opcoes.ambientes : ambientesAuto(modelo.estado, pavs);
    return { cfg: cfg, rede: rede, ix: ix, pavs: pavs, geo: geo, colunas: colunas, ambientes: ambientes, nomeAp: nomeAparelhoFn(modelo.estado), avisos: avisos, prims: [], modelo: modelo, r: resultado, AP: A, E: estilo() };
  }
  /* F5: as convenções e o texto do balão da legenda para um projeto (a rede e o modelo), sem gerar folha — o teste confere os nomes de prumada */
  function convencoesTeste(rede, modelo, ix) { var a = EXISTE; EXISTE = existeDe(rede, modelo, ix || {}); try { return { convencoes: convencoesDe(), balao: textoBalao(), temBalao: legendaExiste("balao") }; } finally { EXISTE = a; } }
  var _int = { pegadaRegistros: pegadaRegistros, conexoesDaElevacao: conexoesDaElevacao, simbElevacao: simbElevacao, marcarVistos: marcarVistos, caixaDoSvg: caixaDoSvg, caixaAcima: caixaAcima, foraDaPlanta: foraDaPlanta, limitesIso: limitesIso, textoPressao: textoPressao, marcarSemLigacao: marcarSemLigacao, ambienteQuer: ambienteQuer, geoHid: geoHid, marcasDobra: marcasDobra, tubosDoComodo: tubosDoComodo, pecasDoComodo: pecasDoComodo, caixaCom: caixaCom, linhasEspeciais: linhasEspeciais, volumeParede: volumeParede, destinosIso: destinosIso, tagsColunaIso: tagsColunaIso, quebrarNota: quebrarNota, blocoRemissao: blocoRemissao, tituloRemissao: tituloRemissao, letraNotas: letraNotas, paginarNotas: paginarNotas, escadaNotas: escadaNotas, tituloVistaRv: tituloVistaRv, escalaRv: escalaRv, simboloLoucaPlanta: simboloLoucaPlanta, envolventeLocal: envolventeLocal, linhasFamilia: linhasFamilia, legLinhas: legLinhas, siglaLeg: siglaLeg, medirLegenda: medirLegenda, contornoUniao: contornoUniao, recorteAmp: recorteAmp, convencoesTeste: convencoesTeste, etiquetasDoPav: etiquetasDoPav, cotasFundoDoPav: cotasFundoDoPav, vistasDoPav: vistasDoPav, paginarQuadro: paginarQuadro, largurasQuadro: largurasQuadro, juntarEsquemaQuadro: juntarEsquemaQuadro, letraQuadro: letraQuadro, auditarFolha: auditarFolha, ocupacaoSvg: ocupacaoSvg, caixaDoSvg: caixaDoSvg, gradeMosaico: gradeMosaico, escalaCelula: escalaCelula, montarMosaicos: montarMosaicos, juntarPoucoOcupadas: juntarPoucoOcupadas, tirarDuplicadas: tirarDuplicadas, ocultoDaVista: ocultoDaVista, setFoto3d: function (f) { FOTO3D = typeof f === "function" ? f : null; }, oclusaoVista: oclusaoVista, vistaDuasParedes: vistaDuasParedes, vistaAuto: vistaAuto, trechosDaVista: trechosDaVista, pavsEfetivos: pavsEfetivos, pavsDosAmbientes: pavsDosAmbientes, pavDoAmbiente: pavDoAmbiente, ambienteMolhado: ambienteMolhado, ambienteDoPav: ambienteDoPav, perspVazia: perspVazia, plantaComConteudo: plantaComConteudo, assinaturaCorte: assinaturaCorte, PROIBIDA_QUADRO: PROIBIDA_QUADRO, clipSegCaixa: clipSegCaixa, produtoDoAcessorio: produtoDoAcessorio, setPosicionador: function (v) { POS_ATIVO = !!v; }, posicionador: posicionador, caixaLivre: caixaLivre, blocoVista: blocoVista, soHidro: soHidro, linhasQuadro: linhasQuadro, K2: K2, volumesLoucas: volumesLoucas, isoReferencia: isoReferencia, nomeAparelhoFn: nomeAparelhoFn, linhasLegendaPontos: linhasLegendaPontos, medirTabela: medirTabela, desenharQr: desenharQr, portalDe: portalDe, linkAmbientes: linkAmbientes, rotuloQrAmb: rotuloQrAmb, rasterDe: rasterDe, fotoPlanta: fotoPlanta, paredesDoPav: paredesDoPav, ctxBase: ctxBase, estilo: estilo, marcarCamadas: marcarCamadas, perspectivaDe: perspectivaDe, folhaPerspectiva: folhaPerspectiva, formasDe: formasDe, formasPlanta: formasPlanta, plantaPrim: plantaPrim, desenhar: desenhar,
    bordasTubo: bordasTubo, obstaculosFormas: obstaculosFormas, deTubo: deTubo, listasArq: listasArq, arqDaFoto: arqDaFoto, fundoArquitetura: fundoArquitetura, trechosDoPav: trechosDoPav, poliCheio: poliCheio, br: br, larg: larg, larguraNota: larguraNota, n: n, dois: dois, esc: esc,
    CAMADA_SIS: CAMADA_SIS, NOME_SIS: NOME_SIS, NOME_SIS_Q: NOME_SIS_Q, ORD_SIS_P: ORD_SIS_P, notasDe: notasDe, legendaItens: legendaItens, simboloLeg: simboloLeg, nomeFamilia: nomeFamilia, rotuloPecaPlanta: rotuloPecaPlanta,
    paredesDoPav: paredesDoPav, paredesHidraulicas: paredesHidraulicas, donoDaPeca: donoDaPeca, tubosDosPontos: tubosDosPontos, RE_CAIXA_REDE: RE_CAIXA_REDE, cotasFundoDoPav: cotasFundoDoPav, regiaoDaPlanta: regiaoDaPlanta, referenciaElev: referenciaElev, chaveElev: chaveElev, desenhoCorte: desenhoCorte, cadeiasElevacao: cadeiasElevacao, recortaEixo: recortaEixo, linhasLoucas: linhasLoucas, ehLoucaDe: ehLoucaDe, redeDoHidro: redeDoHidro, famForaDoGrupo: famForaDoGrupo, APARELHO_RE: APARELHO_RE, caixasReais: caixasReais, barrileteDaCaixa: barrileteDaCaixa, dnRotulo: dnRotulo, gruposRotulo: gruposRotulo, iconePeca: iconePeca, conferirFolha: conferirFolha, hoje: hoje, FONTE: FONTE, PAD: PAD, dist3d: dist3d };
  /* BIBLIOTECA DA FOLHA MANUAL (26/12/2026): UM painel de detalhe típico, desenhado pelos MESMOS pintores da folha de
     detalhes, numa área do tamanho de um painel. Sem modelo, sai o desenho padrão dele; nada é gravado no modelo. */
  function detalheAvulso(id, op) {
    op = op || {};
    var pn = PAINEIS.filter(function (p) { return p.id === id; })[0], A = AP(); if (!pn || !A) return null;
    var ex0 = EXISTE, ic0 = ICONES, im0 = IMAGENS;
    EXISTE = null; ICONES = op.icones || null; IMAGENS = null;
    try {
      var area = { x: 0, y: 0, w: num(op.w, 150), h: num(op.h, 165) }, D = marcarCamadas(new A.Desenho(estilo(), [])); D._area = area;
      var c = { D: D, geo: { area: area }, r: op.resultado || {}, modelo: op.modelo || {}, colunas: {}, parte: 0, titulo: pn.titulo, AP: A, so: id, cfg: configPadrao(), ambientes: [], avisos: [], prims: [] };
      folhaDetalhes(c);
      return { id: id, titulo: pn.titulo, svg: D.s.join(""), w: area.w, h: area.h, imagens: IMAGENS };
    } finally { EXISTE = ex0; ICONES = ic0; IMAGENS = im0; }
  }
  /* um símbolo da legenda das pranchas (o MESMO desenho da legenda), no ponto (0,0) */
  function simboloAvulso(tipo) {
    var A = AP(); if (!A) return null;
    var D = marcarCamadas(new A.Desenho(estilo(), [])); simboloLeg(D, tipo, 0, 0);
    return D.s.length ? D.s.join("") : null;
  }
  var HidPranchas = { listaConfirmar: listaConfirmar, simboloAvulso: simboloAvulso, detalheAvulso: detalheAvulso, PAINEIS_DETALHE: PAINEIS.map(function (p) { return { id: p.id, titulo: p.titulo }; }), FIGURAS: FIGURAS, gerarPassos: gerarPassos, escalaAutomatica: escalaAutomatica, folhaPiscina: folhaPiscina, temPiscina: temPiscina, PSC: PSC, _int: _int, VERSAO: 2, K2: K2, gerar: gerar, exportar: exportar, estilo: estilo, trechosDoPav: trechosDoPav,
    configPadrao: configPadrao, normalizarConfig: normalizarConfig, ambientesAuto: ambientesAuto, ambientesDeChamadas: ambientesDeChamadas, ambienteQuer: ambienteQuer, paraDxf: paraDxf, conferirFolha: conferirFolha, rotearChamada: rotearChamada,
    CONJUNTOS: CONJUNTOS, ROTULO_CONJUNTO: ROTULO_CONJUNTO, SISTEMAS_FOLHA: SISTEMAS_FOLHA, FORMATOS: FORMATOS_OK, _segQuad: segQuad, _aciDe: aciDe, _linhasQuadro: linhasQuadro };
  global.HidPranchas = HidPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
