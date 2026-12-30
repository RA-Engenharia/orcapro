/* =====================================================================
 * icones.js — Registro central de ícones SVG do OrçaPRO (sem emoji).
 *
 * SISTEMA DE ÍCONES v2 (16/12/2026) — especificação em docs/ICONES-BIM.md.
 * O Rogério achou os ícones antigos "feios demais, sem padrão": eram 300
 * desenhos feitos em rodadas diferentes (grade 24, traço 1,8 com CSS que
 * trocava para 1/1,25/1,5/1,7 conforme a tela), cada um com uma ideia de
 * canto, ponta e tamanho. Aqui TODOS foram redesenhados numa regra só:
 *
 *   - grade 16 × 16 (viewBox 0 0 16 16), área viva 1..15, respiro de 1;
 *   - UM traço: 1 unidade = 1 px exato a 16 px e 2 px exatos a 32 px
 *     (fita grande). Linha reta em coordenada x,5 = nítida nos dois tamanhos;
 *   - ponta reta (butt) e canto vivo (miter): cara de desenho técnico;
 *   - DUAS cores: a neutra (currentColor, grafite no claro e cinza-claro no
 *     escuro) e UM acento azul técnico, que marca "a parte que importa"
 *     (o elemento que a ferramenta cria). Fora do BIM o acento vira a
 *     própria cor do texto: o resto do app continua monocromático.
 *
 * ⚠ O traço vem num <g stroke-width="1"> POR DENTRO do svg, de propósito: o
 *   CSS antigo (css/visual.css, css/bim-fino.css) mexe no stroke-width do
 *   <svg> e cada tela deixava o ícone com uma espessura. O atributo do grupo
 *   ganha da herança — a espessura é uma só em qualquer tela. Não "limpe".
 *
 * Desenho: cada ícone é um texto "camada:primitivas|camada:primitivas".
 *   camadas  n  traço neutro          k  traço de acento
 *            d  traço neutro tracejado kd traço de acento tracejado
 *            f  chapado leve neutro    kf chapado leve de acento
 *            s  cheio neutro (pontos)  ks cheio de acento
 *   primitivas separadas por ";": um caminho SVG (começa com M), "c cx cy r"
 *   (círculo) ou "e cx cy rx ry" (elipse).
 * Uso: Icones.get("cronograma") → <svg> inline; Icones.get("obra", 16).
 * Carrega ANTES de ui.js/gestao.js (ver index.html).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* peças repetidas — o mesmo documento, a mesma prancha, o mesmo "automático" em todo lugar */
  var DOC = "M3.5 1.5h6l3 3v10h-9z M9.5 1.5v3h3";
  var DOCB = "M8.5 14.5h-5v-13h6l3 3v3 M9.5 1.5v3h3";            /* documento com canto livre para um selo embaixo à direita */
  var FOLHA = "M1.5 3.5h13v9h-13z M9.5 12.5v-3h5";               /* prancha deitada com o carimbo */
  var CAL = "M1.5 3.5h13v10h-13z M1.5 6.5h13 M4.5 2v3 M11.5 2v3";
  var SPK = "M12 8.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z";        /* "automático", embaixo à direita */
  var SPKT = "M12.5 .5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z";      /* "automático", em cima à direita */
  var MAIS = "M12.5 10v5 M10 12.5h5";
  var VISTO = "M9.5 12.5l2 2 3.5-4";
  var CURSOR = "M6.5 7.5l7.5 3-3.2 1.3-1.3 3.2z";
  var CUBO = "M8 1.5l6 3.5v7l-6 3.5-6-3.5v-7z M2 5l6 3.5 6-3.5 M8 8.5v7";
  var CUBOTOPO = "M8 1.5l6 3.5-6 3.5-6-3.5z";
  var ENGR = "M6.24 3.75L6.45 2.2L9.55 2.2L9.76 3.75L10.8 4.35L12.24 3.76L13.8 6.45L12.56 7.4L12.56 8.6L13.8 9.55L12.24 12.24L10.8 11.65L9.76 12.25L9.55 13.8L6.45 13.8L6.24 12.25L5.2 11.65L3.76 12.24L2.2 9.55L3.44 8.6L3.44 7.4L2.2 6.45L3.76 3.76L5.2 4.35z";
  var TELHADO = "M1.5 8l6.5-6 6.5 6 M3.5 6.5v8h9v-8";
  var IPERFIL = "M3.5 2.5h10v2h-4v7h4v2h-10v-2h4v-7h-4z";
  var COTA = "M1 8.5h14 M.5 9.5l2-2 M13.5 9.5l2-2";

  var P = {
    /* ---- editor de orçamento: abas ---- */
    planilha: "n:M1.5 2.5h13v11h-13z M1.5 6.5h13 M1.5 10.5h13 M5.5 6.5v7|kf:M2 3h12v3h-12z",
    sintetico: "n:M1.5 8l6.5 3.5 6.5-3.5 M1.5 11l6.5 3.5 6.5-3.5|k:M8 1.5l6.5 3.5-6.5 3.5-6.5-3.5z|kf:M8 1.5l6.5 3.5-6.5 3.5-6.5-3.5z",
    cronograma: "n:" + CAL + "|k:M4 9.5h5 M7 11.5h5",
    execucao: "n:M3.5 10.5v-5l4.5-3.5 4.5 3.5v5 M1.5 12.5h13v2h-13z|k:M6.5 10.5v-3h3v3|kf:M2 13h7v1h-7z",
    paredecebola: "n:M1.5 3.5h13v9h-13z|k:M1.5 6.5h13 M1.5 9.5h13|kf:M1.5 6.5h13v3h-13z",
    graficos: "n:M1.5 1.5v13h13|k:M3.5 13.5v-5h2v5 M7.5 13.5v-8h2v8 M11.5 13.5v-3h2v3|kf:M3.5 8.5h2v5h-2z M7.5 5.5h2v8h-2z M11.5 10.5h2v3h-2z",
    relatorios: "n:M5.5 1.5h5l3 3v9h-8z M10.5 1.5v3h3 M3.5 3.5v11h7|k:M7.5 7.5h4 M7.5 9.5h4",
    bdi: "n:c 4.5 4.5 2;c 11.5 11.5 2|k:M3 13l10-10",

    /* ---- editor de orçamento: barra ---- */
    escopo: "n:" + DOCB + " M5.5 6.5h4 M5.5 8.5h3 M5.5 10.5h2|k:" + SPK + "|kf:" + SPK,
    relatorio: "n:" + DOC + "|k:M5.5 7.5h5 M5.5 9.5h5 M5.5 11.5h3",
    proposta: "n:" + DOC + "|k:M5.5 10l1.5 1.5 3-3.5",
    apresentar: "n:M1.5 2.5h13v9h-13z M8.5 11.5v3 M5 14.5h7|k:M6.5 4.5l3.5 2.5-3.5 2.5z|kf:M6.5 4.5l3.5 2.5-3.5 2.5z",
    laudo: "n:M3.5 2.5h9v12h-9z M5.5 7.5h5 M5.5 9.5h5 M5.5 11.5h3|k:M6 1.5h4v2h-4z|kf:M6 1.5h4v2h-4z",
    dados: "n:" + ENGR + "|k:c 8 8 2",
    parametros: "n:M1.5 4.5h7 M11.5 4.5h3 M1.5 11.5h2 M6.5 11.5h8|k:c 10 4.5 1.5;c 5 11.5 1.5|kf:c 10 4.5 1.5;c 5 11.5 1.5",
    cenarios: "n:M5.5 1.5h-3v13h3 M10.5 1.5h3v13h-3|k:M8.5 4v8 M6.5 6l2-2 2 2 M6.5 10l2 2 2-2",
    excel: "n:M1.5 2.5h13v11h-13z M1.5 6.5h13 M5.5 6.5v7|k:M8 8.5l4 3.5 M12 8.5l-4 3.5",
    reimportar: "n:M1.5 10.5v4h13v-4|k:M11.5 5a3.5 3.5 0 1 0-1 3 M11.5 1.5v3.5h-3.5",
    voltar: "n:M6.5 3.5l-5 5 5 5 M1.5 8.5h13",

    /* ---- painel ---- */
    obra: "n:M1.5 14.5h13 M2.5 14.5v-12h7v12 M9.5 6.5h4v8 M4.5 5.5h3 M4.5 8.5h3|k:M4.5 14.5v-3h3v3|kf:M4.5 11.5h3v3h-3z",
    periodo: "n:" + CAL + "|k:M4 10.5h8 M4.5 9v3 M11.5 9v3",
    fluxo: "n:M1.5 1.5v13h13|k:M3.5 11l3-3.5 2.5 2 4.5-5.5",
    prevreal: "n:M1.5 1.5v13h13 M4.5 13.5v-6 M9.5 13.5v-8|k:M6.5 13.5v-4 M11.5 13.5v-6",
    categorias: "n:M14 8a6 6 0 1 1-6-6v6z|k:M9.5 1.5v5h5a5 5 0 0 0-5-5z|kf:M9.5 1.5v5h5a5 5 0 0 0-5-5z",
    custoobra: "n:M1.5 14.5h6 M2.5 14.5v-10l5-3v13|k:c 11.5 10.5 3.5;M11.5 8.5v4|kf:c 11.5 10.5 3.5",
    alerta: "n:M8.5 1.5l6.5 12.5h-13z|k:M8.5 6v4.5 M8.5 11.5v1.5",
    relogio: "n:c 8 8 6.5|k:M8.5 4v4.5h3",
    medicao: "n:" + DOC + "|k:M5.5 12.5v-2 M7.5 12.5v-4 M9.5 12.5v-3",
    dinheiro: "n:M1.5 4.5h13v7h-13z M3 6.5h1 M12 9.5h1|k:c 8 8 2|kf:c 8 8 2",

    /* ---- genéricos ---- */
    buscar: "n:c 6.5 6.5 4.5;M10 10l4.5 4.5",
    check: "n:M2.5 8.5l3.5 3.5 7.5-8",
    fechar: "n:M3.5 3.5l9 9 M12.5 3.5l-9 9",
    mais: "n:M8.5 2v13 M2 8.5h13",
    /* atalho / caminho curto — usado no "Gasto rápido" do Financeiro e na disciplina Elétrica */
    raio: "k:M9.5 1.5l-6 7.5h4l-1 5.5 6-7.5h-4z|kf:M9.5 1.5l-6 7.5h4l-1 5.5 6-7.5h-4z",
    baixar: "n:M1.5 10.5v4h13v-4|k:M8.5 1v10 M5 7.5l3.5 3.5 3.5-3.5",
    imprimir: "n:M4.5 5.5v-4h7v4 M4.5 11.5h-3v-6h13v6h-3|k:M4.5 9.5h7v5h-7z",
    tabela: "n:M1.5 2.5h13v11h-13z M1.5 6.5h13 M5.5 2.5v11",
    camadas: "n:M1.5 9.5l6.5 3.5 6.5-3.5|k:M8 2.5l6.5 3.5-6.5 3.5-6.5-3.5z|kf:M8 2.5l6.5 3.5-6.5 3.5-6.5-3.5z",
    editar: "n:M2.5 13.5l.8-3.3 8.2-8.2 2.5 2.5-8.2 8.2z M9.7 3.8l2.5 2.5",
    lixeira: "n:M2.5 4.5h11 M6.5 4.5v-2h3v2 M3.5 4.5l1 10h7l1-10 M6.5 7v5 M9.5 7v5",

    /* ---- BIM: construir ---- */
    parede: "n:M3 10.5l5-5 M8 10.5l5-5|k:M1.5 5.5h13v5h-13z|kf:M1.5 5.5h13v5h-13z",
    laje: "n:M1.5 8v2l7 3.5 7-3.5v-2 M8.5 11.5v2|k:M1.5 8l7-3.5 7 3.5-7 3.5z|kf:M1.5 8l7-3.5 7 3.5-7 3.5z",
    pilar: "n:M1 8.5h3.5 M11.5 8.5h3.5 M8.5 1v3.5 M8.5 11.5v3.5|k:M4.5 4.5h7v7h-7z|kf:M4.5 4.5h7v7h-7z",
    porta: "n:M1 13.5h2.5 M12.5 13.5h2.5 M3.5 4.5a9 9 0 0 1 9 9|k:M3.5 13.5v-9|ks:M3 4h1v10h-1z",
    janela: "n:M1.5 4.5h2v8h-2z M12.5 4.5h2v8h-2z|f:M1.5 4.5h2v8h-2z M12.5 4.5h2v8h-2z|k:M3.5 7.5h9v2h-9z|kf:M3.5 7.5h9v2h-9z|n:M3.5 4.5h9 M3.5 12.5h9",
    telhado: "n:M3.5 7.5v7h9v-7|k:M1.5 8l7-6.5 7 6.5|kf:M1.5 8l7-6.5 7 6.5z",
    niveis: "n:M1.5 3.5h9 M1.5 13.5h9 M10.5 3.5l2-2h2.5v4h-2.5z M10.5 13.5l2-2h2.5v4h-2.5z|k:M1.5 8.5h9 M10.5 8.5l2-2h2.5v4h-2.5z|kf:M10.5 8.5l2-2h2.5v4h-2.5z",
    alvo: "n:c 8 8 6;M8 .5v3 M8 12.5v3 M.5 8h3 M12.5 8h3|k:c 8 8 2.5",
    planta: "n:M1.5 1.5h13v13h-13z|k:M1.5 7.5h6v-6 M10.5 14.5v-5h4",
    bloco: "n:M1.5 4.5h13v7h-13z M5.5 4.5v7 M10.5 4.5v7|k:M5.5 4.5h5v7h-5z|kf:M5.5 4.5h5v7h-5z",
    regua: "n:M1 11.5l10.5-10.5 3.5 3.5-10.5 10.5z|k:M4 9l1.5 1.5 M6.5 6.5l1.5 1.5 M9 4l1.5 1.5",
    ajustes: "n:M3.5 1.5v3 M3.5 7.5v7 M8.5 1.5v8 M8.5 12.5v2 M12.5 1.5v1 M12.5 5.5v9|k:c 3.5 6 1.5;c 8.5 11 1.5;c 12.5 4 1.5|kf:c 3.5 6 1.5;c 8.5 11 1.5;c 12.5 4 1.5",
    grade: "n:M1.5 1.5h13v13h-13z|k:M5.5 1.5v13 M10.5 1.5v13 M1.5 5.5h13 M1.5 10.5h13",
    prancha: "n:" + FOLHA + "|k:M3.5 5.5h4 M3.5 7.5h3",
    estrutura: "n:M2.5 1.5v13 M13.5 1.5v13 M1 14.5h14|k:M2.5 3.5h11v2h-11z M2.5 9.5h11v2h-11z|kf:M2.5 3.5h11v2h-11z M2.5 9.5h11v2h-11z",
    checklist: "n:M6.5 3.5h8 M6.5 8.5h8 M6.5 13.5h8|k:M1.5 3.5l1 1 2-2 M1.5 8.5l1 1 2-2 M1.5 13.5l1 1 2-2",
    /* ⚠ `lista` faltava e DOIS botões da planilha já a pediam (Compacto e
       Etapas, 1.2.43/1.2.41 pela linha da landing). `Icones.get` devolve ""
       calado para nome desconhecido, então os dois saíam sem ícone e ninguém
       via — o mesmo defeito que `enviar` produziu na fusão do dia anterior.
       É por isso que test-sem-emoji confere nome usado contra nome existente. */
    lista: "n:M5 3.5h9.5 M5 8.5h9.5 M5 13.5h9.5|s:M1.5 2.5h2v2h-2z M1.5 7.5h2v2h-2z M1.5 12.5h2v2h-2z",
    balanca: "n:M8.5 2v12.5 M5.5 14.5h6 M3.5 4.5h10|k:M3.5 4.5l-2 5h4z M13.5 4.5l-2 5h4z|kf:M3.5 4.5l-2 5h4z M13.5 4.5l-2 5h4z",
    /* içamento: a lança do guindaste com o cabo e o gancho */
    guindaste: "n:M2.5 14.5v-12 M1 14.5h4 M2.5 2.5h12 M2.5 5.5l3-3|k:M12.5 2.5v5 M11 9.5a1.5 1.5 0 1 0 1.5-2",
    /* vento: três correntes */
    vento: "n:M1.5 5.5h8a2 2 0 1 0-2-2 M1.5 8.5h11a2 2 0 1 1-2 2 M1.5 11.5h5",
    cebola: "n:M1.5 3.5h13v9h-13z|k:M1.5 6.5h13 M1.5 9.5h13|kf:M1.5 6.5h13v3h-13z",
    estrela: "k:M8 1.5l2 4.2 4.5.6-3.3 3.1.8 4.6-4-2.2-4 2.2.8-4.6-3.3-3.1 4.5-.6z|kf:M8 1.5l2 4.2 4.5.6-3.3 3.1.8 4.6-4-2.2-4 2.2.8-4.6-3.3-3.1 4.5-.6z",
    ambiente: "n:M1.5 2.5h13v11h-13z|k:M5 7.5h6 M6 9.5h4|kf:M2 3h12v10h-12z",
    revestimento: "n:c 8 8 6.5|k:M6.2 6.3L10 9.3M6.2 6.3L7.4 1.5M6.2 6.3L1.8 9.9M10 9.3L14.2 6.1M10 9.3L8.6 14.5|kf:M6.2 6.3L7.4 1.5A6.5 6.5 0 0 1 14.2 6.1L10 9.3z",   /* a bola de pedras da aba Revestimentos */
    azulejo: "n:M1.5 1.5h6v6h-6z M8.5 1.5h6v6h-6z M1.5 8.5h6v6h-6z|k:M8.5 8.5h6v6h-6z|kf:M8.5 8.5h6v6h-6z",
    medir: "n:M1.5 4.5h8v9h-8z;c 5.5 9 2|k:M9.5 11.5h5 M14.5 10v3.5",
    area: "k:M2.5 2.5h11v11h-11z|kf:M2.5 2.5h11v11h-11z|n:M5.5 10.5l5-5",
    angulo: "n:M1.5 13.5h13 M1.5 13.5l9-9|k:M6.5 13.5a5 5 0 0 0-1.5-3.5",
    ima: "n:M2.5 1.5v7a5.5 5.5 0 0 0 11 0v-7h-3v7a2.5 2.5 0 0 1-5 0v-7z|k:M2.5 4.5h3 M10.5 4.5h3|kf:M2.5 1.5h3v3h-3z M10.5 1.5h3v3h-3z",
    /* a MÃO de mover a vista (rodapé da vista, js/bimselecao.js) */
    mao: "n:M5.5 8.5v-5a1 1 0 0 1 2 0v4 M7.5 7.5v-5a1 1 0 0 1 2 0v5 M9.5 7.5v-4a1 1 0 0 1 2 0v5 M11.5 8.5v-2a1 1 0 0 1 2 0v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-3.8-1.8l-2.4-3a1 1 0 0 1 1.5-1.3l1.7 1.6v-3",
    nota: "n:M1.5 2.5h13v9h-7l-3 3v-3h-3z|k:M4.5 5.5h7 M4.5 8.5h4",
    camera: "n:M1.5 4.5h3l1.5-2h4l1.5 2h3v9h-13z|k:c 8 9 2.5|kf:c 8 9 2.5",
    clash: "n:M1.5 1.5h8v8h-8z M6.5 6.5h8v8h-8z|ks:M6.5 6.5h3v3h-3z",
    corte: "k:M1 6.5h14|ks:M1.5 7.5h4l-2 4z M10.5 7.5h4l-2 4z|d:M3.5 12.5v2 M12.5 12.5v2",
    calendario: "n:" + CAL + "|ks:M4 8.5h3v3h-3z",
    ciclo: "n:M13.5 8.5a5.5 5.5 0 1 1-1.6-3.9 M12.5 1.5v3.5h-3.5|ks:c 8 8.5 1.5",
    grafico: "n:M1.5 1.5v13h13|k:M3.5 11l3-4 3 2 4.5-6",
    calculadora: "n:M3.5 1.5h9v13h-9z|k:M5.5 3.5h5v3h-5z|s:M5 8h2v1.5h-2z M9 8h2v1.5h-2z M5 11h2v1.5h-2z M9 11h2v1.5h-2z",
    ia: "n:M4.5 4.5h7v7h-7z M6.5 1v3.5 M9.5 1v3.5 M6.5 11.5v3.5 M9.5 11.5v3.5 M1 6.5h3.5 M1 9.5h3.5 M11.5 6.5h3.5 M11.5 9.5h3.5|k:M6.5 6.5h3v3h-3z|kf:M6.5 6.5h3v3h-3z",
    insumo: "n:" + CUBO + "|kf:" + CUBOTOPO,
    casa: "n:" + TELHADO + "|k:M6.5 14.5v-4h3v4|kf:M6.5 10.5h3v4h-3z",
    voo: "n:M1.5 7.5l13-5.5-4.5 12.5-2.5-5z|k:M8 9.5l3-4.5",
    vr: "n:M1.5 4.5h13v7h-4l-1.5-2h-2l-1.5 2h-4z|k:c 4.5 7.5 1.2;c 11.5 7.5 1.2",
    olho: "n:M1.5 8.5c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5c-1.5 3-4 4.5-7 4.5s-5.5-1.5-7-4.5z|k:c 8.5 8.5 2.5|kf:c 8.5 8.5 2.5",
    paleta: "n:M8 1.5a6.5 6.5 0 1 0 0 13c1 0 1.5-.7 1.5-1.5 0-1-1-1.3-1-2.3 0-.9.7-1.4 1.6-1.4h1.6a2.8 2.8 0 0 0 2.8-2.8c0-2.8-2.9-5-6.5-5z|ks:c 4.5 8 1.1;c 6 4.8 1.1;c 9.8 4.5 1.1",
    pincel: "n:M9 7l5-5.5 1 1-5 5.5|k:M9 7l1 1c-.5 2.5-2 4-4.5 4.5-1.5.3-3.5 1.5-4 2.5.5-2 1-4.5 3.5-6 1.3-.8 2.5-1.5 4-2z|kf:M9 7l1 1c-.5 2.5-2 4-4.5 4.5-1.5.3-3.5 1.5-4 2.5.5-2 1-4.5 3.5-6 1.3-.8 2.5-1.5 4-2z",
    link: "n:M7 9.5a3 3 0 0 0 4.2.3l2.5-2.5a3 3 0 0 0-4.2-4.2l-1 1 M9 6.5a3 3 0 0 0-4.2-.3l-2.5 2.5a3 3 0 0 0 4.2 4.2l1-1",
    pasta: "n:M1.5 3.5h5l1.5 1.5h6.5v8.5h-13z",
    abrir: "n:M1.5 13.5v-10h5l1.5 1.5h5.5v2|k:M1.5 13.5l2-6h11l-2 6z|kf:M1.5 13.5l2-6h11l-2 6z",
    salvar: "n:M2.5 1.5h9l2 2v11h-11z M5.5 1.5v4h5v-4|k:M4.5 14.5v-5h7v5|kf:M4.5 9.5h7v5h-7z",
    exportar: "n:M9.5 2.5h-7v11h7|k:M6 8.5h8.5 M11.5 5.5l3 3-3 3",
    enviar: "n:M14.5 1.5l-13 5.5 5 2 2 5z M6.5 9l8-7.5",
    importar: "n:M6.5 2.5h7v11h-7|k:M1 8.5h8.5 M6.5 5.5l3 3-3 3",
    revit: "n:" + CUBO,
    quadrado: "n:M2.5 2.5h11v11h-11z",
    tema: "n:c 8 8 6.5|s:M8 1.5a6.5 6.5 0 0 0 0 13z",
    expandir: "n:M1.5 5.5v-4h4 M10.5 1.5h4v4 M14.5 10.5v4h-4 M5.5 14.5h-4v-4",
    sol: "n:c 8 8 3;M8 .5v2 M8 13.5v2 M.5 8h2 M13.5 8h2 M2.7 2.7l1.4 1.4 M11.9 11.9l1.4 1.4 M13.3 2.7l-1.4 1.4 M4.1 11.9l-1.4 1.4",
    lua: "n:M13.5 10a6 6 0 0 1-7.5-7.5 6 6 0 1 0 7.5 7.5z",   /* lua: par do sol no botão de tema do topo (js/ui.js botaoTemaHtml) */
    avancar: "n:M9.5 3.5l5 5-5 5 M1.5 8.5h13",
    elevar: "n:M1.5 14.5h13|k:M8.5 12V1.5 M5 5l3.5-3.5L12 5",          /* ELEVAR (js/bimelevarui.js): a seta sobe da linha do nível */
    apoiar: "n:M1.5 12.5h13 M3 14.5l2-2 M7 14.5l2-2 M11 14.5l2-2|k:M8.5 1v9 M5 6.5l3.5 3.5 3.5-3.5",   /* APOIAR EM… (js/bimapoiarui.js): a seta desce até a superfície */
    copiar: "n:M4.5 4.5v-3h10v10h-3|k:M1.5 4.5h10v10h-10z",

    /* ---- substitutos dos emoji de interface (v1.1.190) ---- */
    estoque: "n:M1.5 2.5h13v3h-13z M2.5 5.5v8h11v-8|k:M6.5 8.5h3",
    celular: "n:M4.5 1.5h7v13h-7z|k:M7 12.5h2",
    pessoa: "n:c 8 5 3;M2.5 14.5c.5-3 2.7-4.5 5.5-4.5s5 1.5 5.5 4.5",
    pessoas: "n:c 6 5.5 2.5;M1 14.5c.4-2.6 2.3-4 5-4s4.6 1.4 5 4 M10.5 3.2a2.5 2.5 0 0 1 0 4.6 M12 10.7c1.6.5 2.7 1.7 3 3.8",
    capacete: "n:M2.5 11.5a5.5 5.5 0 0 1 11 0 M1.5 11.5h13v2h-13z|k:M6.5 6v-3h3v3",
    cadeado: "n:M3.5 7.5h9v7h-9z M5.5 7.5v-2.5a2.5 2.5 0 0 1 5 0v2.5|k:M8 10v2",
    destravado: "n:M3.5 7.5h9v7h-9z M5.5 7.5v-2.5a2.5 2.5 0 0 1 4.8-1",
    chave: "n:c 5 11 3;M7.2 8.8l6.3-6.3 M11.5 4.5l1.5 1.5 M10 6l1.5 1.5",
    nuvem: "n:M4.5 13a3 3 0 0 1-.5-6 4.5 4.5 0 0 1 8.6-1A3.5 3.5 0 0 1 12 13z",
    microfone: "n:M6 1.5h4v8h-4z M3.5 7.5a4.5 4.5 0 0 0 9 0 M8 12v3",
    sino: "n:M3 11.5c.8-1 1-2 1-4.5a4 4 0 0 1 8 0c0 2.5.2 3.5 1 4.5z M6.5 13.5a1.5 1.5 0 0 0 3 0",
    lampada: "n:M6 12h4 M6.5 14.5h3|k:M8 1.5a4.5 4.5 0 0 0-2.7 8.1c.4.4.7.9.7 1.4v1h4v-1c0-.5.3-1 .7-1.4A4.5 4.5 0 0 0 8 1.5z|kf:M8 1.5a4.5 4.5 0 0 0-2.7 8.1c.4.4.7.9.7 1.4v1h4v-1c0-.5.3-1 .7-1.4A4.5 4.5 0 0 0 8 1.5z",
    foguete: "n:M8 1c2.2 1.5 3.5 4 3.5 7l-1.5 2h-4l-1.5-2c0-3 1.3-5.5 3.5-7z M6.5 12.5l-1 2.5 M9.5 12.5l1 2.5|k:c 8 6.5 1.2",
    mensagem: "n:M14.5 8a6.5 6 0 0 1-9.4 5.4l-3.6 1.1 1.1-3.3A6.5 6 0 1 1 14.5 8z",
    megafone: "n:M1.5 6.5h3l6-4v11l-6-4h-3z|k:M12.5 6a3 3 0 0 1 0 5",
    /* BACKLOG #63: a tela de atalhos do BIM */
    teclado: "n:M1.5 4.5h13v8h-13z M4 10.5h8|s:M3 6h1.5v1.5h-1.5z M6 6h1.5v1.5h-1.5z M9 6h1.5v1.5h-1.5z M12 6h1.5v1.5h-1.5z",
    livro: "n:M2.5 13V2.5h11v9.5h-9.5a1.5 1.5 0 0 0 0 3h9.5|k:M5.5 5.5h5",
    assinar: "n:M1.5 13.5c2.5 0 2.5-2 5-2s2.5 2 5 2 3-1 3-1|k:M4 10l7-7 2 2-7 7-2.7.7z",
    caminhar: "n:c 9 2.5 1.5;M7.5 15l1.2-4.8-2.2-1.7v-3l2.5-.7 2 2 2 .7 M6 15l1-3",
    quebracabeca: "n:M2.5 2.5h4a1.5 1.5 0 1 1 3 0h4v4a1.5 1.5 0 1 1 0 3v4h-4a1.5 1.5 0 1 0-3 0h-4z",
    proibido: "n:c 8 8 6.5;M3.4 3.4l9.2 9.2",
    caminhao: "n:M1.5 4.5h8v7h-8z M9.5 6.5h3l2 2.5v2.5h-5 c 4.5 12.5 1.5;c 11.5 12.5 1.5",
    reciclar: "n:M5 5.5l2-3.5h2l1.5 2.5 M11.5 2.5l-1 2.5-2.5-.5 M13 8l1.5 2.5-1 2h-3 M10.5 15l-1.5-2.5 1.5-2.5 M5.5 12.5h-2.5l-1-2 1.5-2.5 M1 6.5l2.5 1.3.8-2.5",
    olhoFechado: "n:M1.5 8.5c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5c-1.5 3-4 4.5-7 4.5s-5.5-1.5-7-4.5z|k:M2.5 2.5l12 12",

    /* ---- painel Desenhar do modelador (js/bimdesenho.js): a peça em acento, as alças (grips) cheias ---- */
    desLinha: "k:M2.5 13.5l11-11|s:M1 12h3v3h-3z M12 1h3v3h-3z",
    desRetangulo: "k:M2.5 4.5h11v7h-11z|s:M1 3h3v3h-3z M12 10h3v3h-3z",
    desPoligonoInscrito: "d:c 8 8.5 6.5|k:M8 2l5.6 9.7h-11.2z",
    desPoligonoCircunscrito: "d:c 8 10 3.2|k:M8 1.5l6.5 11.5h-13z",
    desCirculo: "k:c 8 8 6.5|d:M8 8h6.5|s:M7 7h2v2h-2z",
    desArco3p: "k:M2 12.5a6 6 0 0 1 12 0|s:M.5 11h3v3h-3z M12.5 11h3v3h-3z M6.5 5h3v3h-3z",
    desArcoCentro: "ks:c 4 12 1.3|d:M4 12h8.5 M4 12v-8.5|k:M4 3.5a8.5 8.5 0 0 1 8.5 8.5",
    desArcoTangente: "n:M1.5 13.5h6|k:M7.5 13.5a5 5 0 0 0 5-5v-6|s:M6 12h3v3h-3z",
    desArcoConcordancia: "n:M2.5 14.5v-6 M8.5 2.5h6|k:M2.5 8.5a6 6 0 0 1 6-6|d:M2.5 8.5v-6h6",
    desElipse: "k:e 8 8 6.5 4|s:M7 7h2v2h-2z",
    desElipseParcial: "k:M1.5 10a6.5 4.5 0 0 1 13 0|d:M1.5 10h13",
    desSpline: "k:M1.5 12c2-6 4.5-7 6.5-3s4.5 3 6.5-4|s:M0 10.5h3v3h-3z M13 3.5h3v3h-3z",
    desSelecionarLinhas: "d:M1.5 4.5h13|k:" + CURSOR + "|kf:" + CURSOR,
    desSelecionarParedes: "n:M1.5 2.5h13v4h-13z|f:M1.5 2.5h13v4h-13z|k:" + CURSOR + "|kf:" + CURSOR,

    /* ---- BIM: um ícone por comando (14/11/2026 e 23/11/2026; mapa em POR_COMANDO) ---- */
    rampa: "n:M1.5 13.5h13|k:M1.5 13.5l12-7v7|kf:M1.5 13.5l12-7v7z",
    guardaCorpo: "n:M1.5 14.5h13 M3.5 5v9.5 M6.5 5v9.5 M9.5 5v9.5 M12.5 5v9.5|k:M1.5 4.5h13",
    rodape: "n:M2.5 1.5h11v13h-11z|k:M2.5 11.5h11|kf:M2.5 11.5h11v3h-11z",
    calha: "n:M1.5 2l9 3.5 M12.5 12v2.5|k:M8.5 5.5v3.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5v-3.5|kf:M8.5 7.5h6v1.5a2.5 2.5 0 0 1-2.5 2.5h-1a2.5 2.5 0 0 1-2.5-2.5z",
    pluvial: "n:M1.5 2.5h9|k:M8.5 2.5v8a3 3 0 0 0 3 3h3",
    criterios: "n:M2.5 1.5h11v13h-11z M8 5.5h3.5 M8 10.5h3.5|k:M4.5 5.5l1 1 1.5-2 M4.5 10.5l1 1 1.5-2",
    auditar: "n:M8 1.5l5.5 2v4.5c0 3.5-2.3 5.8-5.5 7-3.2-1.2-5.5-3.5-5.5-7v-4.5z|k:M5.5 8l2 2 3.5-3.5",
    cotaLinear: "n:M1.5 3v10 M14.5 3v10|k:" + COTA,
    cotaContinua: "n:M1.5 3v10 M7.5 3v10 M14.5 3v10|k:M1 8.5h14 M.5 9.5l2-2 M6.5 9.5l2-2 M13.5 9.5l2-2",
    cotaSelecao: "n:M1.5 2v7 M11.5 2v7|k:M1 5.5h11 M.5 6.5l2-2 M10.5 6.5l2-2|kf:M9 9.5l6 2.5-2.5 1-1 2.5z|n:M9 9.5l6 2.5-2.5 1-1 2.5z",
    cotasAuto: "n:M1.5 7v8 M11.5 7v8|k:M1 11.5h11 M.5 12.5l2-2 M10.5 12.5l2-2 " + SPKT + "|kf:" + SPKT,
    cotaRadial: "n:c 8 8 6.5|k:M8 8l4.6-4.6 M10.5 3.2l2.2-.1-.1 2.2|s:M7 7h2v2h-2z",
    cotaDiametro: "n:c 8 8 6.5|k:M3.4 12.6l9.2-9.2 M10.5 3.2l2.2-.1-.1 2.2 M5.5 12.8l-2.2.1.1-2.2",
    cotaNivel: "n:M1.5 12.5h13|k:M3.5 8.5h4l-2 4z M7.5 8.5h7|kf:M3.5 8.5h4l-2 4z",
    medirLongo: "k:M1.5 12.5l4-7 4 5 5-8|s:M0 11h3v3h-3z M4 4h3v3h-3z M8 9h3v3h-3z M13 1h3v3h-3z",
    varredura: "n:M2 13.5c3 0 3.5-9 6.5-9s3.5 9 6.5 9|k:M.5 11.5h3v4h-3z|kf:M.5 11.5h3v4h-3z",
    revolucao: "d:M8.5 1v14|k:M8.5 2.5c4 0 6 2.5 6 6s-2 6-6 6|n:M8.5 2.5c-1.5 0-2.5 2.5-2.5 6s1 6 2.5 6",
    divisa: "kd:M1.5 12.5l4-8 4.5 6 4.5-8|s:M0 11h3v3h-3z M13 1h3v3h-3z",
    cubo: "n:" + CUBO + "|kf:" + CUBOTOPO,
    /* Vista 3D (17/12/2026): era a "casa" — telhado sobre corpo, igual à Cobertura na caixa lateral; cubo + órbita não confunde */
    vista3d: "n:" + CUBO + "|k:M1 9a7 2.6 0 0 0 14 0 M13.3 7.3l1.7 1.7-2.3 .7",
    unir: "d:M6.5 4.5v6h3|k:M1.5 4.5h5v-3h8v9h-5v3h-8z|kf:M1.5 4.5h5v-3h8v9h-5v3h-8z",
    subtrair: "d:M5.5 5.5h9v9h-9z|k:M1.5 1.5h9v4h-5v5h-4z|kf:M1.5 1.5h9v4h-5v5h-4z",
    similar: "n:M1.5 1.5h8v8h-8z|kd:M6.5 6.5h8v8h-8z",
    familia: "n:M1.5 1.5h6v6h-6z M11.5 1.5l3 6h-6z M8.5 8.5h6v6h-6z|k:c 4.5 11.5 3|kf:c 4.5 11.5 3",
    extintor: "n:M8.5 5.5v-2 M8.5 3.5h3l1.5 1.5 M6 2h3|k:M6.5 5.5h4v9h-4z|kf:M6.5 5.5h4v9h-4z",
    pia: "n:M1.5 3.5h13v10h-13z M8 1v3.5|k:M4.5 5.5h7a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z|kf:M4.5 5.5h7a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z|s:c 8 9.5 .9",
    pontos: "ks:c 3.5 3.5 1.5;c 12.5 3.5 1.5;c 8 8 1.5;c 3.5 12.5 1.5;c 12.5 12.5 1.5",
    tomada: "n:M2.5 2.5h11v11h-11z|k:c 8 8 4|ks:c 6.5 7.5 .9;c 9.5 7.5 .9;c 8 10 .9",
    quadro: "n:M3.5 1.5h9v13h-9z|k:M5.5 4.5h5 M5.5 7.5h2 M8.5 7.5h2 M5.5 10.5h2 M8.5 10.5h2",
    diamante: "n:M4 2h8l3 4-7 8.5-7-8.5z M1 6h14|k:M6 2l2 4 2-4 M8 14.5l-2-8.5 M8 14.5l2-8.5",
    simbolo: "n:c 8 8 6.5|k:M8 3.5l3.5 8-3.5-2-3.5 2z|kf:M8 3.5l3.5 8-3.5-2-3.5 2z",
    canto: "n:M1.5 1.5h3v10h10v3h-13z|k:M1.5 11.5h3v3h-3z|kf:M1.5 11.5h3v3h-3z",
    aparar: "n:M1.5 3.5h8 M12.5 6.5v8|kd:M9.5 3.5h3v3",
    caixaSel: "kd:M2.5 2.5h11v11h-11z|s:M1 1h3v3h-3z M12 1h3v3h-3z M1 12h3v3h-3z M12 12h3v3h-3z",
    chapa: "k:M1.5 5.5h13v5h-13z|kf:M1.5 5.5h13v5h-13z|s:c 4 8 1;c 12 8 1",
    mascara: "d:M2.5 2.5h11v11h-11z|f:M2.5 2.5h11v11h-11z",
    propriedades: "n:M2.5 1.5h11v13h-11z M7.5 1.5v13 M4 4.5h2 M4 7.5h2 M4 10.5h2|k:M9 4.5h3 M9 7.5h3 M9 10.5h3",
    engrenagem: "n:" + ENGR + "|k:c 8 8 2",
    arredondar: "n:M1.5 13.5h3 M11.5 13.5h3|k:M3 10.5c0-4 2.3-6.5 5.5-6.5s5.5 2.5 5.5 6.5",
    texto: "n:M3.5 2.5h10 M8.5 2.5v12 M6.5 14.5h4",
    tiposTexto: "n:M1.5 3.5h7 M4.5 3.5v10|k:M9.5 8.5h5 M11.5 8.5v5",
    interfaceUi: "n:M1.5 2.5h13v11h-13z M1.5 5.5h13|k:M5.5 5.5v8|kf:M2 6h3.5v7h-3.5z",
    perfil: "k:" + IPERFIL + "|kf:" + IPERFIL,
    trelica: "n:M1.5 4.5h13v8h-13z|k:M1.5 12.5l4-8 M5.5 4.5v8 M5.5 12.5l5-8 M10.5 4.5v8 M10.5 12.5l4-8",
    tesoura: "n:M1.5 12.5h13|k:M1.5 12.5l7-7 7 7 M8.5 5.5v7 M5 12.5l3.5-3 3.5 3",
    portico: "n:M2.5 14.5v-9 M13.5 14.5v-9 M1 14.5h3 M12 14.5h3|k:M2.5 5.5l5.5-3.5 5.5 3.5",
    alinhar: "n:M2.5 1.5v13|k:M4.5 3.5h9v3h-9z M4.5 9.5h6v3h-6z|kf:M4.5 3.5h9v3h-9z M4.5 9.5h6v3h-6z",
    nivelAtual: "n:M1.5 13.5h13|k:M1.5 7.5h9 M10.5 7.5l2-2h2.5v4h-2.5z|kf:M10.5 7.5l2-2h2.5v4h-2.5z",
    etiqueta: "n:M1.5 8.5v-7h7l6.5 6.5-7 7z|ks:c 5 5 1.2",
    girar: "n:M6.5 6.5h3v3h-3z|k:M13.5 8.5a5.5 5.5 0 1 1-1.6-3.9 M12.5 1v3.5h-3.5",
    orbita: "n:M8 5.5l3 1.5v3.5l-3 1.5-3-1.5v-3.5z|k:e 8 8.5 7 3.2;M12.6 4.6l2.2.7-.9 2.2",
    espelhar: "d:M8.5 1v14|n:M6.5 4.5l-5 8h5z|k:M10.5 4.5l5 8h-5z|kf:M10.5 4.5l5 8h-5z",
    dividir: "n:M1.5 5.5h13v5h-13z|k:M8.5 2v12",
    furo: "n:M1.5 3.5h13v9h-13z|f:M1.5 3.5h13v9h-13zM5.5 5.5v5h5v-5z|k:M5.5 5.5h5v5h-5z",
    escada: "n:M1.5 14.5h13|k:M1.5 14.5v-3h3v-3h3v-3h3v-3h3|kf:M1.5 14.5v-3h3v-3h3v-3h3v-3h3v12z",
    escadaU: "n:M1.5 1.5h13v13h-13z M8.5 5.5v9|k:M5 14.5v-10h7v10 M10 12.5l2 2 2-2",
    sondagem: "n:M1.5 4.5h13 M2.5 7.5l2-2 M12.5 7.5l2-2|k:M8.5 1.5v11 M6.5 10.5l2 3 2-3",
    colarAlinhado: "n:M3.5 2.5h9v12h-9z|k:M5.5 6.5h5 M5.5 9.5h5 M5.5 12.5h5|s:M6 1h4v3h-4z",
    viga: "n:M1.5 14.5v-7 M14.5 14.5v-7|k:M1.5 4.5h13v3h-13z|kf:M1.5 4.5h13v3h-13z",
    armadura: "n:M1.5 1.5h13v13h-13z|k:M4.5 4.5h7v7h-7z|ks:M5 5h2v2h-2z M9 5h2v2h-2z M5 9h2v2h-2z M9 9h2v2h-2z",
    graute: "n:M1.5 4.5h13v7h-13z M5.5 4.5v7 M10.5 4.5v7|kf:M5.5 4.5h5v7h-5z|k:M5.5 4.5h5v7h-5z",
    projetoEstrutural: "n:M1.5 1.5h13v13h-13z|k:M4.5 4.5h7v7h-7z|s:M3 3h3v3h-3z M10 3h3v3h-3z M3 10h3v3h-3z M10 10h3v3h-3z",
    forroEstrutura: "n:M1.5 2.5h13 M3.5 2.5v5 M8.5 2.5v5 M13.5 2.5v5 M1.5 12.5h13|k:M2.5 7.5h2v3h-2z M7.5 7.5h2v3h-2z M12.5 7.5h2v3h-2z|kf:M2.5 7.5h2v3h-2z M7.5 7.5h2v3h-2z M12.5 7.5h2v3h-2z",
    pergolado: "n:M2.5 14.5v-9 M13.5 14.5v-9|k:M.5 5.5h15 M4.5 5.5v-2 M8.5 5.5v-2 M12.5 5.5v-2",
    enrijecedor: "n:M1.5 2.5h13 M1.5 4.5h13 M1.5 11.5h13 M1.5 13.5h13|k:M5.5 4.5v7 M10.5 4.5v7",
    estruturaDesenhada: "n:M1.5 13.5h9 M1.5 13.5l2.5-6 2.5 6 2.5-6 2 4|k:M10 9l4.5-4.5 1.5 1.5-4.5 4.5-2 .5z",
    ifcFabricacao: "n:" + DOCB + "|k:M12 8.5l3 1.7v3.6l-3 1.7-3-1.7v-3.6z M9 10.2l3 1.7 3-1.7 M12 11.9v3.6|kf:M12 8.5l3 1.7-3 1.7-3-1.7z",
    planoMontagem: "n:M1.5 14.5h13 M3.5 14.5v-5h4v5 M9.5 14.5v-3h4v3|k:M5.5 9.5v-7 M5.5 2.5h7 M12.5 2.5v3",
    modelosAbertos: "n:M5.5 1.5l4 2v4.5l-4 2-4-2v-4.5z M1.5 3.5l4 2 4-2 M5.5 5.5v4.5|k:M10.5 6l4 2v4.5l-4 2-4-2v-4.5z M6.5 8l4 2 4-2 M10.5 10v4.5|kf:M10.5 6l4 2-4 2-4-2z",
    tiposParede: "n:M1.5 2.5h7v11h-7z|k:M4 2.5v11 M6 2.5v11|n:M10.5 4.5h4 M10.5 8.5h4 M10.5 12.5h4|kf:M4 2.5h2v11h-2z",
    cotarIguais: "n:M1.5 3v10 M8.5 3v10 M14.5 3v10|k:M1 6.5h14 M.5 7.5l2-2 M7.5 7.5l2-2 M13.5 7.5l2-2 M4 10.5h2 M4 12.5h2 M11 10.5h2 M11 12.5h2",
    disciplinas: "n:M1.5 5.5h9v9h-9z|k:M5.5 5.5v-4h9v9h-4|kf:M5.5 1.5h9v9h-4v-5h-5z",
    organizarPaineis: "n:M1.5 2.5h13v11h-13z M5.5 2.5v11 M5.5 8.5h9|kf:M2 3h3v10h-3z",
    sanca: "n:M1.5 2.5h13 M1.5 13.5h13 M9 8.5l2 2.5 M10 7l3 1|k:M1.5 2.5v6h5.5v-2.5|kf:M1.5 2.5h5.5v6h-5.5z|ks:c 6.5 7 0.9",
    forro: "n:M1.5 2.5h13 M3.5 2.5v6 M8.5 2.5v6 M13.5 2.5v6|k:M1.5 8.5h13v2h-13z|kf:M1.5 8.5h13v2h-13z",
    criarGrupo: "kd:M1.5 1.5h13v13h-13z|n:M4.5 4.5h3v3h-3z|k:c 10.5 10.5 2|kf:c 10.5 10.5 2",
    chapasFitas: "n:M1.5 2.5h6v11h-6z M8.5 2.5h6v11h-6z|k:M6.5 2.5v11 M9.5 2.5v11|kf:M6.5 2.5h3v11h-3z",
    planoTrabalho: "n:M1.5 11l6.5-3.5 6.5 3.5-6.5 3.5z|f:M1.5 11l6.5-3.5 6.5 3.5-6.5 3.5z|k:M8 9.5v-8 M6 3.5l2-2 2 2",
    cantoneiraDupla: "n:M8.5 1v14|k:M2.5 2.5v11h4.5 M14.5 2.5v11h-4.5",
    modelosProntos: "n:M1.5 2.5h13v11h-13z|k:M8 4.5l1.1 2.3 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z|kf:M8 4.5l1.1 2.3 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z",
    planificacao: "n:M1.5 12.5v-7l4-2v7z M5.5 10.5l5 2v-7l-5-2|k:M10.5 12.5l4-2v-7l-4 2z|kf:M10.5 12.5l4-2v-7l-4 2z",
    elevacoes: "n:M1.5 14.5h13 M2.5 14.5v-10h11v10|k:M4.5 7.5h3v3h-3z M9.5 14.5v-7h2v7|kf:M4.5 7.5h3v3h-3z",
    pranchasProjeto: "n:M4.5 3.5v-2h10v8h-2|k:M1.5 4.5h11v9h-11z M8.5 13.5v-3h4",
    detalhePeca: "n:M1.5 9.5h6v5h-6z|k:c 10.5 5.5 4;M7.7 8.3l-1.7 1.7",
    template: "n:" + DOC + "|k:M6.5 8l-1.5 1.5 1.5 1.5 M9.5 8l1.5 1.5-1.5 1.5",
    galeriaRenders: "n:M4.5 3.5v-2h10v9h-2 M1.5 11.5l3-3 2 2 1.5-1.5 3 3|k:M1.5 4.5h10v9h-10z",
    gerarPranchas: "n:M1.5 3.5h10v11h-10z M3.5 6.5h6 M3.5 8.5h4|k:" + SPKT + "|kf:" + SPKT,
    novaFolha: "n:M2.5 1.5h11v13h-11z|k:M8.5 5v7 M5 8.5h7",
    construirDemolir: "n:M1.5 14.5v-7h6v7z M1.5 11h6|k:M9 7l5-5 1.5 1.5-5 5z M10.5 5.5l-3 3",
    desenhoFabricacao: "n:M1.5 2.5h13v11h-13z M4 11.5h8 M4 10.5v2 M12 10.5v2|k:M4.5 5.5h7v3h-7z|kf:M4.5 5.5h7v3h-7z",
    pranchasExecutivas: "n:" + FOLHA + " M3.5 5.5h4 M3.5 7.5h3|kf:M9.5 9.5h5v3h-5z|k:M9.5 9.5h5v3h-5z",
    paginarPiso: "n:M1.5 1.5h13v13h-13z M1.5 8.5h13 M8.5 1.5v7 M5 8.5v6 M12 8.5v6|kf:M2 2h6v6h-6z",
    vistasLadoALado: "n:M1.5 2.5h6v11h-6z|k:M8.5 2.5h6v11h-6z|kf:M8.5 2.5h6v11h-6z",
    eixo: "k:c 8.5 3.5 2.5|kd:M8.5 6v9",
    deck: "n:M1.5 2.5h13v11h-13z M1.5 5.5h13 M1.5 8.5h13 M1.5 11.5h13|kf:M2 6h12v2h-12z",
    vigasEntrePilares: "s:M1 1h3v3h-3z M12 1h3v3h-3z M1 12h3v3h-3z M12 12h3v3h-3z|k:M4 2.5h8 M4 13.5h8 M2.5 4v8 M13.5 4v8",
    contraventamento: "n:M2.5 1.5v13 M13.5 1.5v13 M2.5 1.5h11 M2.5 14.5h11|k:M2.5 1.5l11 13 M13.5 1.5l-11 13",
    nesting: "n:M1.5 1.5h13v13h-13z|k:M3.5 3.5h4v6h-4z M9.5 3.5h3v3h-3z;c 11 11 2.5|kf:M3.5 3.5h4v6h-4z M9.5 3.5h3v3h-3z;c 11 11 2.5",
    quantIlustrado: "n:M1.5 1.5h13v13h-13z M1.5 8.5h13 M8.5 8.5v6|k:M3.5 6.5l2-2.5 2 1.5 2-2.5 3 2",
    pontosLevantamento: "n:M1.5 14.5h13|k:c 4.5 10.5 1.5;c 8.5 4.5 1.5;c 12.5 8.5 1.5|ks:c 4.5 10.5 .6;c 8.5 4.5 .6;c 12.5 8.5 .6",
    modular: "n:M1.5 6.5h12v5h-12z M5.5 6.5v5 M9.5 6.5v5|k:M1.5 3.5h12 M1.5 2v3 M13.5 2v3",
    separadorAmbiente: "n:M1.5 2.5h13v11h-13z|kd:M8.5 2.5v11",
    cotaOculta: "n:M1.5 4v8 M14.5 4v8 M1 8.5h14|k:M2.5 14.5l11-13",
    eletrocalha: "n:M1.5 5.5v7h13v-7|ks:c 5 10 1.2;c 8.5 10 1.2;c 12 10 1.2",
    telhadoBorda: "n:M1.5 9.5l7-6.5 7 6.5|k:M1.5 9.5h13 M3.5 9.5v5 M13.5 9.5v5",
    terca: "n:M1.5 12.5l7-7 7 7 M1.5 12.5h13|k:M3.5 7.5h2.5v2.5h-2.5z M11 7.5h2.5v2.5h-2.5z|kf:M3.5 7.5h2.5v2.5h-2.5z M11 7.5h2.5v2.5h-2.5z",
    perfilCoord: "k:" + IPERFIL + "|s:M2 1h3v3h-3z M12 1h3v3h-3z M2 12h3v3h-3z M12 12h3v3h-3z",
    listaCorte: "n:M1.5 3.5h7 M1.5 7.5h7 M1.5 11.5h7|k:M11.5 1.5v13 M11.5 3l2 1-2 1 2 1-2 1 2 1-2 1 2 1-2 1",
    numerar: "n:M6.5 3.5h8 M6.5 8.5h8 M6.5 13.5h8|k:M2.5 2v3 M1.5 7h2v1.5h-2v1.5h2 M1.5 12h2v3h-2 M1.5 13.5h2",
    tee: "n:M1.5 4.5h13 M1.5 9.5h5v5 M10.5 14.5v-5h4|k:M5.5 3.5h6v7h-6z|kf:M5.5 3.5h6v7h-6z",
    legendaTubulacao: "n:M1.5 3.5h3 M1.5 8.5h3 M1.5 13.5h3 M6.5 13.5h2 M10 13.5h1 M12.5 13.5h2|k:M6.5 3.5h8|kd:M6.5 8.5h8",
    localizarSubstituir: "n:c 6.5 6.5 4;M9.5 9.5l5 5|k:M9.5 2.5h5 M13 1l1.5 1.5-1.5 1.5",
    explodirPecas: "n:M3 3l2 2 M13 3l-2 2 M3 13l2-2 M13 13l-2-2 M8.5 1v3 M8.5 12v3 M1 8.5h3 M12 8.5h3|k:M6.5 6.5h4v4h-4z|kf:M6.5 6.5h4v4h-4z",
    telha: "n:M1.5 4.5c2-2 4-2 6 0s4 2 6 0 M1.5 12.5c2-2 4-2 6 0s4 2 6 0|k:M1.5 8.5c2-2 4-2 6 0s4 2 6 0",
    ajustarParedes: "n:M1.5 14.5h13|k:M1.5 6.5l7-5 7 5|n:M3.5 5v9.5 M13.5 5v9.5|kf:M3.5 5h10v9.5h-10z",
    telhadoAuto: "n:M1.5 9l6.5-5.5 6.5 5.5 M3.5 8v6.5h9v-6.5|k:" + SPKT + "|kf:" + SPKT,
    telhadoAmbientes: "n:M1.5 7l6.5-5.5 6.5 5.5 M2.5 6v8.5h11v-8.5|k:M8.5 9v5.5 M2.5 9.5h11",
    telhadoParam: "n:M1.5 7l6.5-5.5 6.5 5.5 M2.5 6v8.5h11v-8.5|k:M4.5 11.5h7|ks:c 9.5 11.5 1.5",
    varinha: "n:M1.5 14.5l9-9 M10.5 5.5l1 1|k:M12.5 1v3 M11 2.5h3 M14 7v2 M13 8h2 M7.5 1.5v2 M6.5 2.5h2",
    fabrica: "n:M1.5 14.5v-7l4 2.5v-2.5l4 2.5v-2.5l5 3v4z|k:M11.5 7.5v-6h2.5v7",
    clique: "k:M3.5 2.5l10 4-4.3 1.7-1.7 4.3z|kf:M3.5 2.5l10 4-4.3 1.7-1.7 4.3z",
    conexao: "n:M1.5 6.5h4v4h-4z M10.5 5.5h4v6h-4z|k:M5.5 8.5h5",
    arvore: "n:M8.5 14.5v-3|k:M8.5 1.5l5 6h-2.5l3 4h-11l3-4h-2.5z|kf:M8.5 1.5l5 6h-2.5l3 4h-11l3-4h-2.5z",
    noTrelica: "n:M1.5 8.5h13 M8.5 1.5v7 M8.5 8.5l-6 6 M8.5 8.5l6 6|k:c 8.5 8.5 2|kf:c 8.5 8.5 2",
    demolir: "n:M2 14l6.5-6.5 M6 6.5l3.5 3.5|k:M6.5 4.5l3-3 4.5 4.5-3 3z|kf:M6.5 4.5l3-3 4.5 4.5-3 3z",
    posicionar: "n:M1.5 2.5h13v11h-13z M8.5 2.5v2 M8.5 11.5v2 M1.5 8.5h2 M13.5 8.5h1|k:M5.5 5.5h6v6h-6z|kf:M5.5 5.5h6v6h-6z",
    terreno: "n:M1.5 14.5h13|k:M1.5 11c2.5-5 5-5 7.5-1s3.5 2 5.5 0|kf:M1.5 11c2.5-5 5-5 7.5-1s3.5 2 5.5 0v4.5h-13z",
    desconexao: "n:M6 12H4.5a3.5 3.5 0 0 1 0-7H6 M10 5h1.5a3.5 3.5 0 0 1 0 7H10|k:M7 2.5l2 11",
    filtro: "n:M1.5 2.5h13l-5 6v5l-3 1.5v-6.5z",
    parafuso: "n:M8 1.5l5.6 3.25v6.5L8 14.5l-5.6-3.25v-6.5z|k:c 8 8 2.5",
    contorno: "k:M2.5 13.5v-11h6l5 5v6z|s:M1 1h3v3h-3z M7 1h3v3h-3z M12 6h3v3h-3z M12 12h3v3h-3z M1 12h3v3h-3z",
    conferirModulacao: "n:M1.5 2.5h9v7h-9z M5.5 2.5v7 M1.5 6h9|k:" + VISTO,
    furoConferir: "n:M1.5 1.5h9v9h-9z;c 6 6 2.5|k:" + VISTO,
    caixaCorte: "kd:M8 1.5l6 3.5v7l-6 3.5-6-3.5v-7z|n:M2 5l6 3.5 6-3.5 M8 8.5v7",
    plataforma: "n:M1.5 14.5h13 M3.5 10.5v4 M12.5 10.5v4|k:M1.5 10.5h13l-2-3h-9z|kf:M1.5 10.5h13l-2-3h-9z",
    planoCorte: "n:M1.5 2.5h13v11h-13z|k:M.5 8.5h15|kf:M1.5 8.5h13v5h-13z",
    entorno: "n:M1.5 14.5h13 M2.5 14.5v-6h3v6 M11.5 14.5v-8h3v8|k:M6.5 14.5v-9h4v9|kf:M6.5 5.5h4v9h-4z",
    gerarDeDesenho: "n:M1.5 14.5v-13h6l2.5 2.5v3 M1.5 14.5h6|k:M12 7.5l3 1.7v3.6l-3 1.7-3-1.7v-3.6z M9 9.2l3 1.7 3-1.7 M12 10.9v3.6|kf:M12 7.5l3 1.7-3 1.7-3-1.7z",
    curvas: "n:M1.5 13.5c3-4 5 1 7.5-3s4-2 5.5 0|k:M1.5 8.5c3-4 5 1 7.5-3s4-2 5.5 0",
    renderIa: "n:M1.5 5.5h3l1.5-2h3l1.5 2h1.5 M1.5 5.5v8h12v-4|k:c 7 9.5 2.5;" + SPKT + "|kf:" + SPKT,
    familiaNova: "n:M6.5 1.5l5 2.8v5.7l-5 2.8-5-2.8v-5.7z M1.5 4.3l5 2.8 5-2.8 M6.5 7.1v5.7|k:" + MAIS,
    inserirModulo: "n:M1.5 6.5h10v8h-10z M1.5 10.5h10 M6.5 10.5v4|k:M12.5 1.5v5 M10 4.5h5",
    janelaNova: "n:M9.5 2.5h-7v11h11v-7|k:M9.5 1.5h5v5 M14.5 1.5l-6 6",
    placaBase: "n:M6.5 1.5h3v9h-3z|k:M1.5 10.5h13v3h-13z|kf:M1.5 10.5h13v3h-13z|s:c 3.5 12 .8;c 12.5 12 .8",
    pavimentos: "n:M2.5 1.5v13 M13.5 1.5v13|k:M1.5 4.5h13 M1.5 9.5h13 M1.5 14.5h13",
    clip: "n:M5.5 4.5v6a2.5 2.5 0 0 0 5 0v-7a1.5 1.5 0 0 0-3 0v6.5",
    fases: "n:M1.5 6.5h4v4h-4z M6.5 6.5h4v4h-4z M1.5 13.5h13|k:M11.5 6.5h3v4h-3z|kf:M11.5 6.5h3v4h-3z",
    qr: "n:M1.5 1.5h5v5h-5z M9.5 1.5h5v5h-5z M1.5 9.5h5v5h-5z|s:M3 3h2v2h-2z M11 3h2v2h-2z M3 11h2v2h-2z M9 9h2v2h-2z M13 9h2v2h-2z M11 11h2v2h-2z M9 13h2v2h-2z M13 13h2v2h-2z",
    comando: "n:M1.5 2.5h13v11h-13z|k:M4 6l2.5 2.5-2.5 2.5 M8 11.5h4",
    galpao: "n:M1.5 14.5h13 M6.5 14.5v-3h4v3|k:M2.5 14.5v-6a6 6 0 0 1 12 0v6",
    desagrupar: "n:M1.5 1.5h5v5h-5z|k:M9.5 9.5h5v5h-5z|kd:M6.5 6.5l3 3",
    platibanda: "n:M2.5 14.5v-10h11v10|k:M1.5 4.5v-3h13v3z|kf:M1.5 4.5v-3h13v3z",
    chapaExt: "n:M1.5 4.5h10 M1.5 11.5h10 M6.5 4.5v7|k:M11.5 2.5h2v11h-2z|kf:M11.5 2.5h2v11h-2z",
    materiais: "n:M1.5 1.5h13v13h-13z M8 1.5v13 M1.5 8h13 M2 5.5l3.5-3.5 M2 7.5l5.5-5.5 M4.5 7.5l3-3|kf:M8 8h6.5v6.5h-6.5z",
    subregiao: "n:M1.5 1.5h13v13h-13z|kd:M4.5 4.5h7v7h-7z|kf:M4.5 4.5h7v7h-7z",
    vassoura: "n:M9.5 1.5l-3 6 M5.5 14.5l1-4 M8.5 14.5v-4|k:M3.5 7.5h6l1.5 7h-9z",
    mesa: "k:M1.5 5.5h13v2h-13z|kf:M1.5 5.5h13v2h-13z|n:M3.5 7.5v7 M12.5 7.5v7",
    emenda: "n:M1.5 6.5h4 M1.5 10.5h4 M11.5 6.5h3 M11.5 10.5h3|k:M5.5 5.5h6v6h-6z|s:c 7 8.5 .8;c 10 8.5 .8",
    acessorioTubo: "n:M1.5 8.5h3 M12.5 8.5h3|k:M4.5 5.5v6l8-6v6z|kf:M4.5 5.5v6l8-6v6z",
    lampadaEmb: "n:M1.5 3.5h13 M8.5 10.5v2.5 M5 11l-1 1.5 M12 11l1 1.5|k:M5.5 3.5v2a3 3 0 0 0 6 0v-2|kf:M5.5 3.5v2a3 3 0 0 0 6 0v-2z",
    /* rodada 4 (11/12/2026): comandos que, na MESMA aba, dividiam o ícone com o vizinho */
    docEletrico: "n:" + DOC + "|k:M9 6l-3 4h2.5l-1 3.5 3-4h-2.5z|kf:M9 6l-3 4h2.5l-1 3.5 3-4h-2.5z",
    pranchaEletrica: "n:" + FOLHA + "|k:M6 4.5l-2.5 3.5h2l-.5 3 2.5-3.5h-2z",
    seta: "n:M1.5 4.5h13 M1.5 12.5h13|k:M3.5 8.5h9 M10 6l2.5 2.5-2.5 2.5",
    prelancar: "n:M3.5 14.5v-9 M10.5 14.5v-9 M1.5 5.5h11 M1.5 8.5h11|k:M13.5 1v5 M11 3.5h5",

    /* ---- DISCIPLINAS (16/12/2026): cada disciplina com a sua figura — a Hidráulica era um elo de corrente
       e a Elétrica um vento; Carpintaria e Marmoraria dividiam o sofá. js/bimdisciplinas.js aponta para estes. ---- */
    tubo: "n:M1.5 3.5h7a5 5 0 0 1 5 5v6 M1.5 7.5h7a1 1 0 0 1 1 1v6|kf:M1.5 3.5h7a5 5 0 0 1 5 5v6h-4v-6a1 1 0 0 0-1-1h-7z|k:M1.5 5.5h7a3 3 0 0 1 3 3v6",
    madeira: "n:M1.5 5.5h11 M1.5 11.5h11 M3.5 8.5c2-.8 4-.8 6 0|k:e 12.5 8.5 2 3|kf:e 12.5 8.5 2 3|n:e 12.5 8.5 .8 1.4",
    bancada: "n:M2.5 8v6.5 M13.5 8v6.5|f:M1.5 5.5h13v2.5h-13z|n:M1.5 5.5h13v2.5h-13z|k:M5.5 8v1.5a2.5 2.5 0 0 0 5 0V8",
    via: "n:M1.5 14.5l4.5-13 M15 14.5l-4.5-13|kd:M8.5 2.5v12",
    /* quadro das vistas e barra de acesso rápido (23/12/2026) */
    recorte: "n:M4.5 1.5v10h10|k:M1.5 4.5h10v10",
    restaurar: "n:M5.5 5.5v-3h8v8h-3|kf:M2.5 5.5h8v8h-8z|k:M2.5 5.5h8v8h-8z",
    pdf: "n:M3.5 7v-5.5h6l3 3v2.5 M9.5 1.5v3h3|ks:M1 8h14v6.5h-14z"
  };

  /* o icone ESPECIFICO de cada comando da faixa do BIM: o `icone` do mapa de comandos fica como esta (outras telas o usam) */
  var POR_COMANDO = {"rampa": "rampa", "guarda-corpo": "guardaCorpo", "rodape": "rodape", "rodape-acab": "rodape", "cob-calha": "calha", "cob-pluvial": "pluvial", "cob-descida": "pluvial", "esq-criterios": "criterios", "conc-criterios": "criterios", "ele-criterios": "criterios", "ele-circ-criterios": "criterios", "inc-dados": "criterios", "inc-alarme": "sino", "mob-opcoes": "engrenagem", "esq-auditar": "auditar", "mob-auditar": "auditar", "inc-auditar": "auditar", "proj-legal": "auditar", "acs-auditar": "auditar", "conc-auditar": "auditar", "hid-equipar-auditar": "auditar", "ele-circ-auditar": "auditar", "ele-auditar": "auditar", "p7-cota-alinhada": "cotaLinear", "cota-continua": "cotaContinua", "cotar-selecao": "cotaSelecao", "cotas-automaticas": "cotasAuto", "p7-cota-linear": "cotaLinear", "cotas-vivas": "cotaLinear", "p7-cota-radial": "cotaRadial", "p7-cota-diametro": "cotaDiametro", "p7-cota-elevacao": "cotaNivel", "cota": "cotaLinear", "gm-cota-rede": "cotasAuto", "fx-medir-longo": "medirLongo", "varredura": "varredura", "revolucao": "revolucao", "p11-divisa": "divisa", "vista-desenho": "cubo", "unir-geometria": "unir", "unir": "unir", "telhado-unir": "unir", "subtrair": "subtrair", "criar-similar": "similar", "mob-auto": "familia", "editor-familia": "familia", "inc-lancar": "extintor", "hid-equipar": "pia", "ele-auto": "pontos", "ele-aparelho-ponto": "tomada", "ele-circ": "quadro", "quadro-eletrico": "quadro", "ele-projeto": "raio", "luminaria-mep": "lampada", "cob-luminarias": "lampadaEmb", "ultra": "diamante", "p7-simbolo": "simbolo", "presets-acabamento": "paleta", "fechar-cantos": "canto", "aparar-canto": "aparar", "fx-caixa-selecao": "caixaSel", "met-chapa": "chapa", "p7-mascara": "mascara", "fx-propriedades": "propriedades", "met-mecanica": "engrenagem", "cotas-padrao": "arredondar", "p7-texto": "texto", "p7-tipos": "tiposTexto", "fx-interface": "interfaceUi", "viga": "perfil", "met-viga": "perfil", "trelica": "trelica", "met-pronta-trelica": "trelica", "cob-estrutura": "tesoura", "marc-tesoura": "tesoura", "met-porticos": "portico", "met-galpao-portico": "portico", "alinhar": "alinhar", "nivel-atual": "nivelAtual", "identificador-ambiente": "etiqueta", "identificar-todos": "etiqueta", "girar": "girar", "orbita": "orbita", "espelhar": "espelhar", "dividir-elemento": "dividir", "furo-laje": "furo", "escada": "escada", "escada-u": "escadaU", "sondagem": "sondagem", "fx-colar-alinhado": "colarAlinhado", "esq-auto": "porta", "nova-vista": "cubo"};
  /* fita do BIM, 23/11/2026: os comandos que dividiam o mesmo ícone genérico */
  var POR_COMANDO_FITA = {"viga":"viga","met-viga":"viga","graute":"graute","estrutural":"projetoEstrutural","cob-forro-estrutura":"forroEstrutura","marc-pergolado":"pergolado","met-enrijecedor":"enrijecedor","met-calc-livre":"estruturaDesenhada","met-ifc":"ifcFabricacao","met-montagem":"planoMontagem","trelica":"trelica","marc-tesoura":"tesoura","met-vista-portico":"portico","met-galpao":"galpao","modelos":"modelosAbertos","tipos-parede":"tiposParede","cota-iguais":"cotarIguais","disciplinas":"disciplinas","paineis":"organizarPaineis","ambientes-3d":"cubo","cob-sanca":"sanca","forro":"forro","criar-grupo":"criarGrupo","marc-catalogo":"chapasFitas","met-plano":"planoTrabalho","plano-trabalho":"planoTrabalho","met-cant-dupla":"cantoneiraDupla","met-calc-modelos":"modelosProntos","met-planif":"planificacao","elevacoes":"elevacoes","elevacao-vista":"elevacoes","pranchas":"pranchasProjeto","detalhe-peca":"detalhePeca","templates":"template","galeria-ia":"galeriaRenders","gerar-pranchas":"gerarPranchas","nova-folha":"novaFolha","construir-demolir":"construirDemolir","duplicar-folha":"copiar","met-desenho":"desenhoFabricacao","met-executivo":"pranchasExecutivas","paginar-alvenaria":"paredecebola","paginar-piso":"paginarPiso","lado-a-lado":"vistasLadoALado","eixo":"eixo","met-eixo":"eixo","met-grade-eixos":"eixo","quadro-eletrico":"quadro","marc-deck":"deck","met-vigas-pilares":"vigasEntrePilares","met-contravento":"contraventamento","met-nesting":"nesting","quant-ilustrado":"quantIlustrado","p11-csv":"pontosLevantamento","familias":"familia","modular":"modular","cotas-auto":"cotasAuto","separador-ambiente":"separadorAmbiente","met-cotas":"cotaLinear","cotas-ocultar":"cotaOculta","eletrocalha":"eletrocalha","telhado-borda":"telhadoBorda","met-terca":"terca","met-perfil":"perfilCoord","met-corte":"listaCorte","marc-serradas":"listaCorte","cota-numerar":"numerar","met-numerar":"numerar","componentes":"tee","legenda-mep":"legendaTubulacao","localizar-substituir":"localizarSubstituir","marc-explodir":"explodirPecas","met-etiquetas":"etiqueta","met-lista-montagem":"checklist","cob-telha":"telha","ajustar-paredes":"ajustarParedes","ajustar-tudo-paredes":"ajustarParedes","telhado-auto":"telhadoAuto","telhado-ambientes":"telhadoAmbientes","telhado-param":"telhadoParam","orc-modelo":"dinheiro","cob-calha-calc":"calha","cob-quant":"tabela","met-calc-assistente":"varinha","met-pintura":"pincel","met-orcamento":"dinheiro","met-orcfab":"fabrica","peso-coletar":"clique","conjuntos":"caixaSel","cota-furacao":"furo","acessorio-tubo":"acessorioTubo","p11-comp":"arvore","met-no":"noTrelica","demolir":"demolir","cotar-vista":"cotasAuto","posicionar-vista":"posicionar","p11-topo":"terreno","desconexoes":"desconexao","filtro-fase":"filtro","p11-entorno-ver":"olhoFechado","met-parafusos-ver":"parafuso","editar-contorno":"contorno","editar-grupo":"criarGrupo","conferir-modulacao":"conferirModulacao","verificar-sistemas":"auditar","advertencias":"alerta","met-conferir":"furoConferir","marc-planilha":"excel","met-listas":"excel","caixa-corte":"caixaCorte","p11-plataforma":"plataforma","marc-plano":"planoCorte","exemplo":"cubo","reuniao":"pessoas","p11-entorno":"entorno","gerar-volumetria":"gerarDeDesenho","p3d":"gerarDeDesenho","p11-dxf":"curvas","render-ia":"renderIa","salvar-vista-3d":"salvar","editor-familia":"familiaNova","componente":"cubo","marc-inserir":"inserirModulo","janela-3d":"janelaNova","met-placa-base":"placaBase","pavimentos":"pavimentos","sondagem":"sondagem","escada":"escada","escada-u":"escadaU","furo-laje":"furo","orbita":"orbita","met-chapa":"chapa","dispositivo-eletrico":"tomada","met-clip":"clip","p11-rotular":"etiqueta","marc-etiquetas":"etiqueta","quatro-d":"cronograma","fases":"fases","met-producao":"qr","modelar-ia":"comando","vista-inicial":"casa","desagrupar":"desagrupar","cob-platibanda":"platibanda","met-chapa-ext":"chapaExt","materiais":"materiais","p11-subregiao":"subregiao","opcoes-projeto":"parametros","limpar-nao-usados":"vassoura","mesa":"mesa","met-emenda":"emenda","met-cotas-eixos":"cotaLinear","cob-estr-verificar":"auditar","peso-pecas":"balanca","ele-docs":"docEletrico","ele-circ-pranchas":"pranchaEletrica","hid-etq-seta":"seta","conc-prelancar":"prelancar","conc-ifc":"ifcFabricacao","conc-sugerir":"varinha","conc-ocultar":"olhoFechado","conc-vista":"pilar","conc-pranchas":"projetoEstrutural","conc-opc":"ajustes","conc-sim-diag":"grafico","conc-memorial":"livro","ele-circ-auditar":"checklist","ele-circ-criterios":"parametros","marm-banho":"pia","marm-cozinha":"mesa","marm-precos":"tabela","marm-orcamento":"proposta"};
  (function () { for (var k in POR_COMANDO_FITA) if (Object.prototype.hasOwnProperty.call(POR_COMANDO_FITA, k)) POR_COMANDO[k] = POR_COMANDO_FITA[k]; })();
  /* RODADA 5 do especialista de interface (11/12/2026): o mesmo ícone 2 a 6 vezes DENTRO DO MESMO PAINEL (Folhas: 6 tabelas iguais;
     Plantas e cortes: 3 plantas; Exportar: 3 setas; Projeto inteligente: 4 elos...) — o olho não separa os botões sem ler o
     rótulo. Cada um ganha um ícone que já existe e diz o assunto; o comando, o id e a ação não mudam (só o desenho). */
  var POR_COMANDO_R5 = {
    "conc-pranchas": "pranchasExecutivas", "conc-sim-def": "ciclo",
    "lista-folhas": "prancha", "lista-vistas": "camadas", "tabela-demolicao": "demolir", "tabela-cobertura": "telha", "tabela-construcao": "parede", "tabela-esquadrias": "janela",
    "planta-nova": "niveis", "planta-forro": "forro", "exportar-dxf": "baixar", "exportar-cad": "enviar",
    "foco-categorias": "alvo", "sistemas": "link", "ortogonal": "quadrado", "fx-linhas-ocultas-exibir": "corte", "elevacao-interior": "ambiente",
    "navegador-org": "pasta", "apresentar-reforma": "construirDemolir", "wf-aplicar": "check", "wf-memorial": "livro", "wf-pranchas-dxf": "baixar",
    "p7-linha-detalhe": "desLinha", "p7-padroes-linha": "lista", "gerenc-padroes-linha": "lista", "p7-cota-linear": "regua", "cotar-vista": "planta",
    "met-catalogo": "pasta", "met-catalogo-br": "estoque", "familias-param": "parametros",
    "abrir-ifc": "importar", "salvar-opbim": "baixar", "editar-grupo": "editar",
    "cob-calha-calc": "calculadora", "cob-descida": "seta", "esq-auto": "varinha", "acs-auditar": "pessoa", "acs-banheiro": "varinha", "exa-auto": "varinha", "esc-auto": "varinha", "esc-folhas": "prancha", "ajustar-tudo-paredes": "parede",
    "icar-simular": "ciclo", "gerar-ambientes": "varinha", "chamada-circular": "desCirculo", "tracar-auto": "varinha", "tracar-ambiente": "ambiente", "tracar-projeto": "planta"
  };
  (function () { for (var k in POR_COMANDO_R5) if (Object.prototype.hasOwnProperty.call(POR_COMANDO_R5, k)) POR_COMANDO[k] = POR_COMANDO_R5[k]; })();

  /* ---- montagem do SVG a partir do texto de camadas ---- */
  /* a ordem de pintura: chapados atrás, depois traços, o acento por cima — o azul nunca fica escondido pela linha cinza */
  var ORDEM = ["f", "kf", "s", "n", "d", "k", "kd", "ks"];
  var ABRE = {
    f: '<g class="ic-f" fill="currentColor" fill-opacity=".18" stroke="none" fill-rule="evenodd">',
    kf: '<g class="ic-kf" fill="currentColor" fill-opacity=".2" stroke="none" fill-rule="evenodd">',
    s: '<g class="ic-s" fill="currentColor" stroke="none">',
    n: "", d: '<g class="ic-d" stroke-dasharray="2 1.5">',
    k: '<g class="ic-k">', kd: '<g class="ic-k ic-kd" stroke-dasharray="2 1.5">',
    ks: '<g class="ic-ks" fill="currentColor" stroke="none">'
  };
  function prim(t) {
    var p = t.replace(/^\s+|\s+$/g, "").split(/\s+/);
    if (p[0] === "c") return '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="' + p[3] + '"/>';
    if (p[0] === "e") return '<ellipse cx="' + p[1] + '" cy="' + p[2] + '" rx="' + p[3] + '" ry="' + p[4] + '"/>';
    return "";
  }
  function camada(corpo) {
    var partes = corpo.split(";"), d = "", o = "";
    for (var i = 0; i < partes.length; i++) {
      var t = partes[i].replace(/^\s+|\s+$/g, "");
      if (!t) continue;
      /* "M... c 4.5 12.5 1.5" (caminho seguido de círculo sem o ";") também vale: separa no " c " */
      var m = /^(.*?)\s+(c|e)\s+([\d.\s]+)$/.exec(t);
      if (m && /^M/.test(m[1])) { d += (d ? " " : "") + m[1]; o += prim(m[2] + " " + m[3]); continue; }
      if (/^[ce]\s/.test(t)) o += prim(t);
      else d += (d ? " " : "") + t;
    }
    return (d ? '<path d="' + d + '"/>' : "") + o;
  }
  var CACHE = {};
  function corpoDe(nome) {
    if (CACHE[nome]) return CACHE[nome];
    var def = P[nome]; if (!def) return "";
    var porTag = {}, ls = def.split("|");
    for (var i = 0; i < ls.length; i++) {
      var j = ls[i].indexOf(":"); if (j < 0) continue;
      var tag = ls[i].slice(0, j), c = camada(ls[i].slice(j + 1));
      porTag[tag] = (porTag[tag] || "") + c;
    }
    var h = "";
    for (var k = 0; k < ORDEM.length; k++) {
      var t2 = ORDEM[k]; if (!porTag[t2]) continue;
      h += ABRE[t2] ? ABRE[t2] + porTag[t2] + "</g>" : porTag[t2];
    }
    CACHE[nome] = h;
    return h;
  }

  var Icones = {
    /* HTML do ícone; size default 15 (inline com texto de botão/aba). */
    get: function (nome, size, extraStyle) {
      if (!P[nome]) return "";
      var s = size || 15;
      /* ⚠ `data-ic` não é enfeite: é o que permite ao `UI._rotulo` REGENERAR o
         ícone a partir do nome em vez de recolar markup que veio de uma
         string. Sem ele, a única saída seria confiar no texto — e por esses
         rótulos passa nome de obra, mensagem de erro do servidor e outros
         dados que não são nossos. */
      return '<svg class="ic-svg" data-ic="' + nome + '" viewBox="0 0 16 16" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true" style="vertical-align:-2.5px;margin-right:6px;flex:0 0 auto' + (extraStyle ? ";" + extraStyle : "") + '"><g stroke-width="1">' + corpoDe(nome) + "</g></svg>";
    },
    /* Variante sem margem (ícone sozinho, ex.: botão-ícone). */
    solo: function (nome, size) {
      return this.get(nome, size, "margin-right:0");
    },
    tem: function (nome) { return !!P[nome]; },
    /* os nomes registrados (folha-catálogo docs/icones-catalogo.html e testes) */
    nomes: function () { var r = []; for (var k in P) if (Object.prototype.hasOwnProperty.call(P, k)) r.push(k); return r; },
    /* o nome do icone a desenhar para o comando `id` (cai no `padrao` quando nao ha um especifico) */
    deComando: function (id, padrao) { var n = POR_COMANDO[id]; return n && P[n] ? n : padrao; }
  };

  global.Icones = Icones;
})(typeof window !== "undefined" ? window : this);
