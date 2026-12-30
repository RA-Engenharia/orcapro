/* =====================================================================
 * bimdisciplinas.js — DISCIPLINAS do modelador (NativBIM).
 *
 * Pedido do Rogério (09/10/2026): a fita do modelador separa por
 * DISCIPLINA. Quem está na hidráulica vê só as ferramentas de hidráulica
 * (e as comuns a todo mundo: arquivo, vista, anotar, folhas, orçamento…),
 * sem poluição. Cada disciplina tem a SUA cor — para que, no print da tela,
 * dê para saber de longe em qual módulo de modelagem a pessoa estava.
 * O Içamento vai para Metálica & Mecânica.
 *
 * Este arquivo é o MOTOR (puro, testável em Node): o registro das
 * disciplinas (ids fixos — outras frentes usam estes ids), o mapa
 * comando → disciplinas, a escolha gravada por usuário/aparelho e as
 * perguntas que a fita faz ("este comando aparece agora?", "qual aba abre
 * quando troco para hidráulica?"). Quem desenha é o js/bimshell.js; quem
 * filtra a fita é o BimRibbon.render (js/bimribbon.js), perguntando aqui.
 *
 * REGRA QUE O TESTE COBRA: todo comando da fita tem disciplina declarada —
 * "comum" ou uma lista. Comando novo sem disciplina NÃO some da fita (na
 * tela ele aparece em todas, para ninguém perder botão), mas
 * tools/test-bimdisciplinas.js e tools/e2e-bim-disciplinas.js REPROVAM.
 * Como declarar (frentes de marcenaria, metálica e as próximas):
 *   - aba com o id de uma disciplina (ex. BimRibbon.acrescentar("marcenaria",
 *     "Marcenaria", …)) → os comandos dela são daquela disciplina sozinhos;
 *   - BimDisciplinas.declarar(["cmd-a", "cmd-b"], "metalica") — ou uma
 *     lista: declarar(["viga-x"], ["estrutura", "metalica"]) — ou "comum".
 *
 * Trava por licença: `BimPrevia.disciplina(id)` (outra frente, js/modela.js)
 * diz se a disciplina está liberada; sem essa função, tudo liberado.
 * Teste: node tools/test-bimdisciplinas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }

  /* ---------------------------------------------------------------
   * O REGISTRO. `cor` é o fundo (aba Arquivo, selo, pílula da aba ativa)
   * e `texto` é a letra sobre ele — contraste AA (≥ 4,5:1) conferido.
   * `acento` é a cor de linha/ícone sobre a fita clara (≥ 3:1 sobre o
   * branco) e `acentoEscuro` a mesma coisa sobre a fita escura (≥ 3:1
   * sobre #383838 e sobre o vidro escuro da cara nova).
   * Identidade do NativBIM (29/12/2026): `acento`/`acentoEscuro` são o PONTO da disciplina na aba, no Navegador e na vista, e o destaque
   * dos ícones: os mesmos valores de --nd-* em css/bim-icones.css (tools/test-interface-padrao.js confere que os dois concordam).
   *   civil       #447A16 × branco 5,20 · acento 4,13 · escuro #8FD14F 8,43
   *   estrutura   #5F7288 × branco 4,94 · #9FB0C4 7,01
   *   hidraulica  #1474C4 × branco 4,86 · #3FA9F5 6,07
   *   eletrica    #D99A00 × #15181d 7,26 · acento claro #B07600 3,86 · #FFC93C 10,11
   *   metalica    #A8521F × branco 5,40 · #E08A5B 5,88 (cobre)
   *   marcenaria  #8A5A2E × branco 5,86 · #C79A6B 6,11
   *   infra       #6B4FC4 × branco 5,93 · #B79CFF 6,81
   *   completo    #2D6A9C × branco 5,75 · #3FB5E5 5,00 (a cor da marca)
   *   marmoraria  #6E5F52 × branco 6,1 · acento escuro #B8A89A 5,1 (pedra)
   * --------------------------------------------------------------- */
  var REGISTRO = [
    { id: "completo", nome: "Coordenação", curto: "Coordenação", cor: "#2D6A9C", texto: "#FFFFFF", acento: "#2D6A9C", acentoEscuro: "#3FB5E5", icone: "camadas",
      descricao: "Coordenação: tudo à vista e editável, e a fita inteira, com as ferramentas de todas as disciplinas." },
    { id: "civil", nome: "Arquitetura & Civil", curto: "Arquitetura", cor: "#447A16", texto: "#FFFFFF", acento: "#4E8C1A", acentoEscuro: "#8FD14F", icone: "parede",
      descricao: "Parede, piso, forro, telhado, escada, ambiente, porta, janela, alvenaria, acabamentos e terreno." },
    { id: "estrutura", nome: "Estrutura", curto: "Estrutura", cor: "#5F7288", texto: "#FFFFFF", acento: "#5F7288", acentoEscuro: "#9FB0C4", icone: "estrutura",
      descricao: "Concreto, fundação, armação e fôrma: pilar, viga, laje, sapata, bloco e estaca." },
    { id: "hidraulica", nome: "Hidráulica & Sanitária", curto: "Hidrossanitário", cor: "#1474C4", texto: "#FFFFFF", acento: "#1474C4", acentoEscuro: "#3FA9F5", icone: "tubo",
      descricao: "Tubos, conexões, registros, louças, ralos e caixas — água fria, quente, esgoto e pluvial." },
    { id: "eletrica", nome: "Elétrica & Dados", curto: "Elétrica", cor: "#D99A00", texto: "#15181D", acento: "#B07600", acentoEscuro: "#FFC93C", icone: "raio",
      descricao: "Eletrodutos, eletrocalhas, tomadas, interruptores, quadros, luminárias e cabos." },
    { id: "metalica", nome: "Metálica & Mecânica", curto: "Metálica", cor: "#A8521F", texto: "#FFFFFF", acento: "#B25A2B", acentoEscuro: "#E08A5B", icone: "perfil",
      descricao: "Perfis de aço, chapas, ligações, galpões, peças mecânicas e o içamento." },
    { id: "marcenaria", nome: "Carpintaria & Marcenaria", curto: "Carpintaria", cor: "#8A5A2E", texto: "#FFFFFF", acento: "#8A5A2E", acentoEscuro: "#C79A6B", icone: "madeira",
      descricao: "Estrutura de madeira, móveis em chapa e plano de corte." },
    /* MARMORARIA (módulo à parte, js/marmmodulo.js, 20/10/2026): a área ENXUTA do marmorista — parede, bancada,
       executivo, plano de chapa, tabela de preços, orçamento e proposta. Os comandos "comuns" aqui são SÓ os da lista
       ENXUTA_MARM abaixo (arquivo, mover, medir, cotar, vista): a fita inteira de comuns (4D, 6D, render, clash…)
       enterrava os seis botões que o marmorista usa. */
    { id: "marmoraria", nome: "Marmoraria", curto: "Marmoraria", cor: "#6E5F52", texto: "#FFFFFF", acento: "#6E5F52", acentoEscuro: "#B8A89A", icone: "bancada",
      descricao: "Parede, bancada de pedra com cuba e torneira, executivo, plano de chapa, tabela de preços, orçamento e proposta." },
    /* INFRAESTRUTURA & URBANISMO (INF-0, 04/12/2026): a fita dela é, por ora, a aba do terreno (massa-terreno, comandos p11-*,
       que seguem também no civil). Sem direito próprio no Modela ainda: só abre com licença "tudo". */
    { id: "infra", nome: "Infraestrutura & Urbanismo", curto: "Infraestrutura", cor: "#6B4FC4", texto: "#FFFFFF", acento: "#6B4FC4", acentoEscuro: "#B79CFF", icone: "via",
      descricao: "Terreno, terraplenagem e implantação: topografia, curvas de nível, plataformas, divisas e entorno." }
  ];
  var COMUM = "comum";
  /* O PONTO DE COR (29/12/2026): a disciplina de cada aba da fita e de cada vista → a chave do data-nb-disc (a cor é do css/bim-padrao.css). Aba
     comum (Inserir, Anotar, Vista…) não tem ponto: ela serve a todas. A Modificar usa o amarelo de editar só no destaque dos ícones. */
  var PONTO_ABA = { arquitetura: "arq", cobertura: "arq", alvenaria: "arq", acabamentos: "arq", marmoraria: "arq", estrutura: "est", metalica: "met", icamento: "met",
    instalacoes: "hid", eletrica: "ele", marcenaria: "mad", "massa-terreno": "inf", infraestrutura: "inf" };
  var PONTO_KIT = { arquitetura: "arq", piso: "arq", cd: "arq", forro: "arq", estrutural: "est", metalica: "met", madeira: "mad", hidro: "hid", eletrica: "ele", clima: "cli" };
  var PONTO_DISC = { arquitetura: "arq", estrutural: "est", hidraulica: "hid", eletrica: "ele", mecanica: "cli" };
  var PADRAO = "completo";
  var MARM = "marmoraria";
  /* os comuns que a área da marmoraria mostra (o resto dos comuns some nela) */
  var ENXUTA_MARM = {};
  ["novo-projeto", "abrir-opbim", "salvar-opbim", "salvar-modelo", "arquivo-obra", "niveis",
   "mover-preciso", "copiar", "espelhar", "girar", "alinhar", "deslocamento", "aparar-canto",
   "medir", "area", "limpar-medidas", "snap", "cotar-selecao", "cotar-vista", "cotas-automaticas", "p7-cota-alinhada", "cota-continua", "p7-cota-linear", "p7-texto",
   "planta-2d", "home", "zoom-janela", "zoom-anterior", "orbita", "ortogonal", "estilo", "materiais", "vistas", "lado-a-lado", "tamanho-ui", "atalhos"].forEach(function (id) { ENXUTA_MARM[id] = 1; });
  /* a licença deste aparelho é só a da marmoraria? (js/marmmodulo.js) — então a área enxuta é a única */
  function soMarm() { try { var MM = global.MarmModulo; return !!(MM && MM.soMarmoraria && MM.soMarmoraria()); } catch (e) { return false; } }

  /* ---------------------------------------------------------------
   * O MAPA comando → disciplinas. Comum = aparece em todas.
   * Conferido contra a fita inteira (js/bimribbon.js ABAS, NOVOS, LAYOUT_B1)
   * e contra cada `acrescentar(` dos módulos do modelador.
   * --------------------------------------------------------------- */
  var MAPA = {};
  function def(disc, ids) { ids.forEach(function (id) { MAPA[id] = disc === COMUM ? COMUM : arr(disc).length ? disc.slice() : [disc]; }); }

  /* COMUNS: arquivo, vista, anotar, folhas, render, gerenciar, orçamento, colaborar */
  def(COMUM, [
    /* Arquivo */
    "novo-projeto", "abrir-opbim", "abrir-ifc", "arquivo-obra", "exemplo", "importar-outros", "gerar-volumetria", "p3d",
    "salvar-opbim", "salvar-modelo", "exportar-ifc", "exportar-ifc4", "exportar-revit", "enviar-sketchup", "modelos", "remover-modelos",
    /* referência e tipo (todo elemento de qualquer disciplina tem nível, plano e tipo) */
    "niveis", "nivel-atual", "plano-trabalho", "editar-tipo", "combinar", "componente", "acervo", "eixo",
    /* Modificar (js/bimprecisao.js FITA.modificar) */
    "mover-preciso", "copiar", "espelhar", "girar", "matriz", "snaps-editor", "alinhar", "deslocamento",
    "aparar-canto", "aparar-varios", "dividir-elemento", "fixar", "desafixar", "criar-similar", "escala", "elevar",
    /* IFC do SketchUp chega genérico: converter em parede/laje/pilar/viga/porta/janela/telhado vale em toda disciplina (js/bimifcconvui.js) */
    "converter-ifc",
    /* grupos, fases e opções (js/bimp10ui.js) */
    "demolir", "criar-grupo", "colar-niveis", "editar-grupo", "desagrupar",
    "fases", "filtro-fase", "opcoes-projeto", "selecionar-id", "localizar-substituir", "advertencias", "limpar-nao-usados", "vista-inicial", "unidades-projeto", "fx-mao",
    /* volume livre (peça de qualquer disciplina) */
    "extrusao", "revolucao", "varredura", "unir", "subtrair", "empurrar",
    /* Anotar */
    "medir", "area", "angulo", "snap", "limpar-medidas", "cotas-auto", "anotacao", "foto", "pranchas",
    /* COTAS (js/bimcotasui.js): o grupo Anotar › Cotas vale em toda disciplina */
    "cotar-selecao", "cotar-vista", "cotas-automaticas", "cota-coordenada", "cota-furacao", "cotas-padrao",
    "identificar-categoria", "identificar-todos",
    "p7-cota-alinhada", "cota-continua", "p7-cota-linear", "p7-cota-angular", "p7-cota-radial", "p7-cota-diametro", "p7-cota-arco",
    "p7-cota-elevacao", "p7-cota-inclinacao", "p7-tipos", "p7-texto", "p7-simbolo", "p7-nota-chave",
    "p7-linha-detalhe", "p7-regiao", "p7-mascara", "p7-componente", "p7-legenda", "p7-nuvem", "p7-revisoes",
    /* Analisar (desenho, compatibilização, tempo e custo) */
    "planta-2d", "corte-2d", "corte-tecnico", "clash", "conferir-ids", "planta", "corte", "quatro-d", "tarefas4d", "curva-s", "seis-d",
    /* Quantitativos e orçamento */
    "qto", "insumos-modelo", "quant-ilustrado", "peso-total", "orc-modelo", "eap", "rastrear", "req-bim",
    /* fichas e garantias (js/ativosbim.js): bomba, quadro, ar e elevador são de disciplinas diferentes */
    "equipamentos",
    /* Vista: navegar, exibir, janelas, criar vistas, gráficos, render */
    "home", "zoom-janela", "zoom-anterior", "orbita", "voo", "mesa", "imersivo", "ultra", "atalhos",
    "visibilidade", "pavimentos", "disciplinas", "sistemas", "conjuntos", "estilo", "materiais", "caixa-corte", "ortogonal", "ceu", "grade", "contorno-linhas", "foco-categorias", "cotas-ocultar",
    "nova-vista", "lado-a-lado", "vistas", "max-3d", "janela-3d", "paineis", "tamanho-ui", "pele-revit",
    "render-ia", "acabamento-ia", "galeria-ia", "render-fisico", "cena", "unreal", "apresentar-reforma",
    "vista-ocultos", "vista-recortar", "vista-regiao", "elevacao-vista", "elevacao-interior", "planta-forro", "planta-estrutural", "planta-nova", "chamada-detalhe", "detalhe-area", "vista-desenho", "duplicar-vista",
    "visual-pronto", "modelos-vista", "vg-vista", "estilos-objeto", "cores-categoria", "cores-categoria-paleta", "navegador-org", "tabela-quantidades", "levantamento-material",
    /* Folhas e exportação técnica */
    "nova-folha", "posicionar-vista", "revisoes-folha", "lista-folhas", "lista-vistas", "exportar-dxf", "exportar-dwg", "pdf-lote", "plotar", "pdf-folha",
    "construir-demolir", "tabela-demolicao", "tabela-cobertura", "tabela-construcao", "tabela-esquadrias",
    "travar-vista", "salvar-vista-3d", "duplicar-folha", "excluir-folha",
    /* jogo de pranchas no carimbo do escritório (js/bimfolhaui.js; o botão "Pranchas" da barra de título fica fora da fita) */
    "gerar-pranchas",
    /* PRANCHA VIVA (js/pranchavivaui.js): a folha que abre o 3D — vale em toda disciplina (módulo à parte, a trava é dele) */
    "prancha-viva",
    /* VISTA EXPLODIDA E COTAS VIVAS (js/bimexplodirui.js): o painel Vista › Explodida vale em toda disciplina; o botão se desabilita sozinho (com o motivo) quando o modelo não tem o que explodir */
    "explodir", "explodir-geral", "explodir-paineis", "explodir-niveis", "explodir-coberturas", "explodir-montar", "cotas-vivas",
    /* Gerenciar: biblioteca, materiais, colaborar */
    "familias-param", "editor-familia", "familia-ia", "familias", "templates", "materiais-proj", "reuniao", "compartilhar"
  ]);
  /* 23/12/2026: comandos que entraram na fita SEM disciplina. Já apareciam em todas as áreas e continuam (só a
     marmoraria, que é enxuta por decisão de 21/10/2026, deixa de mostrar — vazavam para lá por falta de declaração): restringir um deles tira da tela, e pela trava da licença recusa, o que o cliente já usava (o de só Metálica ou só Hidráulica com
     telhado de madeira calculado perderia "Ver o resultado" e "Migrar"). Mudar é decisão comercial, não arrumação. */
  var SEMPRE = [
    "componentes", "gerar-ambientes", "editar-contorno", "apoiar", "chamada-circular", "padrao-cotas-projeto",
    "p7-nivel-cota", "p7-estilos-linha", "p7-padroes-linha", "gerenc-estilos-linha", "gerenc-padroes-linha",
    "folha-linha", "folha-retangulo", "folha-circulo", "folha-imagem", "folha-norte", "folha-escala", "folha-nuvem", "folha-polilinha", "folha-arco", "folha-elipse", "folha-poligono", "folha-seta", "folha-hachura", "folha-cota-linear", "folha-cota-alinhada", "folha-cota-cadeia", "folha-chamada", "folha-tabela", "folha-tab-tubos", "folha-tab-conexoes", "folha-tab-acessorios", "folha-tab-modelo", "folha-biblioteca", "folha-salvar-bloco", "folha-legenda", "folha-notas", "folha-formato", "folha-png", "folha-renumerar", "folha-ed-vistas-x", "folha-ed-vistas-y", "folha-ed-girar", "folha-ed-espelhar", "folha-ed-repetir", "folha-ed-alinhar", "folha-ed-distribuir", "folha-ed-agrupar", "folha-ed-desagrupar", "folha-ed-travar", "folha-ed-soltar", "folha-ed-frente", "folha-ed-tras",
    "exportar-cad", "ifc-instalacoes", "ifc-instalacoes-hid", "qib-importar",
    "ajustar-paredes", "ajustar-tudo-paredes", "rodape", "rodape-acab", "telhado-auto", "telhado-ambientes", "telhado-param", "hid-detalhe", "hid-vista-calculo",
    /* o que a parede de bloco mostra no 3D (30/12/2026): atrapalha em qualquer disciplina, então o menu vale em todas */
    "alv-ver", "alv-ferro-sel", "alv-ferro-sempre", "alv-ferro-nunca", "alv-blocos-estilo", "alv-blocos-sempre", "alv-blocos-nunca",
    /* madeiramento da cobertura (tesouras, terças, apoios) */
    "mad-cob", "mad-cob-calc", "mad-cob-ver", "mad-cob-ap-auto", "mad-cob-ap-laje", "mad-cob-ap-paredes", "mad-cob-ap-pilares",
    "mad-cob-fech-fechado", "mad-cob-fech-aberto", "mad-cob-tes-auto", "mad-cob-tes-pratt", "mad-cob-tes-howe", "mad-cob-tes-fink", "mad-cob-aparente", "mad-cob-oculta",
    "mad-cob-saidas", "mad-cob-modulo", "mad-cob-migrar", "mad-cob-manter", "mad-cob-limpar"
  ];
  def(COMUM, SEMPRE);

  /* ARQUITETURA & CIVIL */
  def("civil", [
    "parede", "porta", "janela", "cobertura", "tipos-parede", "modelar-ia", "forro", "esc-auto", "esc-folhas", "escada", "escada-u", "rampa",
    "telhado-borda", "telhado-unir", "juntas-parede", "fechar-cantos",
    "ambiente", "separador-ambiente", "identificador-ambiente", "esquema-cores", "ambientes-3d",
    /* alvenaria */
    "familia-bloco", "modular", "junta", "paginar-alvenaria", "elevacoes", "alvenaria-assentada", "blocok", "conferir-modulacao", "peso-alvenaria",
    /* acabamentos */
    "parede-cebola", "presets-acabamento", "aplicar-ambiente", "paginar-piso", "paginar-parede", "pranchas-paginacao",
    "revestimentos", "pintar-face", "dividir-face", "remover-pintura"
  ]);
  /* massa e terreno (js/bimterrenoui.js): do civil e da infraestrutura (INF-0) */
  def(["civil", "infra"], [
    "p11-topo", "p11-dxf", "p11-csv", "p11-subregiao", "p11-rotular", "p11-plataforma", "p11-divisa", "p11-norte", "p11-comp", "vaga-estacionamento", "p11-entorno", "p11-entorno-ver", "p11-entorno-remover",
    "inf-via-secao", "inf-via-corredor", "inf-via-intersecao", "inf-via-eixo-ver", "inf-via-familias",
    "p11-eixo", "inf-greide", "inf-curvas", "inf-notas", "inf-prancha",
    "p11-cerca", "p11-cerca-divisa", "p11-cercas"
  ]);
  /* INF-1 (js/infsuperficieui.js): janela das superfícies (quebras, contorno, análises, comparação, LandXML) */
  def("infra", ["inf-sup-abrir", "inf-sup-calor", "inf-sup-xml"]);
  /* TERRENO PELO MAPA (js/infmapaui.js): busca, mapa, área e topografia de satélite */
  def("infra", ["inf-mapa-abrir", "inf-entorno-abrir"]);
  /* INF-H1 (js/infaguaui.js): simular chuva e a agua correndo */
  def("infra", ["inf-agua-abrir"]);
  def("infra", ["inf-quim-abrir"]);
  /* INF-8 (js/infredeui.js): rede de agua (abastecimento publico) */
  def("infra", ["inf-rede-abrir"]);
  /* INF-7 (js/infesgotoui.js): rede coletora de esgoto */
  def("infra", ["inf-esgoto-abrir"]);
  /* INF-6 (js/infdrenui.js): drenagem pluvial */
  def("infra", ["inf-dren-abrir"]);
  /* INF-9 (js/infpavui.js): pavimentação */
  def("infra", ["inf-pav-abrir"]);
  /* INF-TANQUE (js/inftanqueui.js): tanque escavado / lago */
  def("infra", ["inf-tanque-abrir"]);
  /* INF-5 (js/inflotesui.js): loteamento */
  def("infra", ["inf-lote-abrir"]);
  /* INF-13 (js/infbueiroui.js): bueiros sob a via */
  def("infra", ["inf-bueiro-abrir"]);
  /* INF-11 e INF-12 (js/infilumui.js, js/infsinalui.js): iluminação e sinalização viárias */
  def("infra", ["inf-ilum-abrir"]);
  def("infra", ["inf-sinal-abrir"]);
  /* INF-10 (js/infcontui.js): contenções e taludes */
  def("infra", ["inf-cont-abrir", "cont-muro", "cont-cortina", "cont-tirante", "cont-grampeado", "cont-rebaixo"]);
  /* INF-14 (js/infponteui.js): pontes e pontilhões */
  def("infra", ["inf-ponte-abrir"]);
  /* NATIV (js/terraui.js): terraplenagem */
  def("infra", ["terra-equip", "terra-aterro", "barragem-terra", "ferrovia-via", "tunel-ferradura"]);
  def(["civil", "estrutura"], ["piso", "editor", "graute", "alv-estrutural", "alv-pecas", "alv-vergas", "alv-cinta", "alv-arrimo", "alv-caderno", "alternar-uniao", "unir-geometria", "desunir-geometria"]);
  /* WOOD FRAME (js/woodframeui.js): sem disciplina declarada ele valia em todas — inofensivo enquanto morava na Folhas (comum); na
     rodada 8 da interface (12/12/2026) foi para a Alvenaria (é sistema de vedação) e a aba Alvenaria passou a aparecer na Hidráulica
     e na Elétrica. A parede de madeira é da arquitetura, da estrutura e da carpintaria. */
  def(["civil", "estrutura", "marcenaria"], ["wf-quadro", "wf-aplicar", "wf-memorial", "wf-pranchas", "wf-pranchas-dxf"]);
  def(["civil", "estrutura"], ["sf-parede"]);
  /* PORTAS E JANELAS AUTOMÁTICAS (js/esqautoui.js, 20/10/2026): arquitetura */
  def("civil", ["esq-auto", "esq-auto-sel", "esq-auto-todos", "esq-auto-acess", "esq-auditar", "esq-criterios"]);
  /* MOBILIAR AMBIENTE (js/mobautoui.js, 21/10/2026) */
  def("civil", ["mob-auto", "mob-auto-sel", "mob-auto-todos", "mob-auto-refazer", "mob-auto-acess", "mob-opcoes", "mob-auditar"]);
  /* COBERTURA COMPLETA e TELHADO PARAMÉTRICO (Casa 487 + noite de 19→20/10/2026): o telhado é civil; a estrutura dele é
     também da madeira (marcenaria) e da metálica; a calha/descida também da hidráulica (pluvial); a luminária do forro,
     da elétrica */
  def(["civil", "estrutura", "marcenaria", "metalica"], ["cob-estrutura", "cob-estr-auto", "cob-estr-aco", "cob-estr-madeira", "cob-estr-verificar",
    "cob-forro-estrutura", "telhado-modelo", "tel-mod-auto", "tel-mod-mad-tesoura", "tel-mod-mad-terca", "tel-mod-mad-terca-direta",
    "tel-mod-mad-onduline", "tel-mod-mad-shingle", "tel-mod-aco-trapezoidal", "tel-mod-aco-sanduiche", "tel-mod-nenhum",
    "tel-mod-aco-viga", "tel-mod-mad-tesoura-terca"]);
  def("civil", ["cob-telha", "cob-platibanda", "cob-sanca", "cob-quant"]);
  def(["civil", "hidraulica"], ["cob-calha", "cob-calha-calc", "cob-pluvial", "cob-descida"]);
  /* MARMORARIA (js/marmorariaui.js): a bancada de pedra é arquitetura, leva os pontos do hidro e o executivo é de oficina (como a marcenaria) */
  def(["civil", "hidraulica", "marcenaria", MARM], ["marm-banho", "marm-cozinha", "marm-executivo"]);
  /* o módulo Marmoraria (js/marmorariaui.js): tabela de preços, orçamento/proposta e o ambiente pelas medidas */
  def(["civil", MARM], ["marm-ambiente", "marm-precos", "marm-orcamento"]);
  /* a parede também é da área da marmoraria (a bancada encosta nela) */
  def(["civil", MARM], ["parede"]);
  def(["civil", "eletrica"], ["cob-luminarias"]);
  def(["civil", "metalica"], ["guarda-corpo"]);
  /* furo na laje: shaft de tubo e de eletroduto também */
  def(["civil", "estrutura", "hidraulica", "eletrica"], ["furo-laje", "abertura-parede"]);

  /* ESTRUTURA (concreto, fundação, armação, fôrma) */
  def("estrutura", ["fundacao", "estrutural", "sondagem"]);
  def("estrutura", ["fund-sapata", "fund-bloco", "fund-corrida", "fund-baldrame", "fund-tubulao", "fund-radier", "fund-recalque", "fund-estaca", "nativ-armaduras", "conc-puncao", "conc-escada", "conc-reservatorio", "conc-gamaz", "conc-consolo", "conc-ferros", "conc-protendido"]);   /* js/fundui.js: cálculo de fundações e famílias de armadura */
  def(["civil", "estrutura"], ["ver-armadura"]);   /* o ferro no 3D: do pórtico, da fundação e das vergas da alvenaria */
  /* PRÉ-LANÇAR ESTRUTURA DE CONCRETO (js/concui.js, 21/10/2026) */
  def("estrutura", ["conc-prelancar", "conc-pre-auto", "conc-pre-macica", "conc-pre-trelicada", "conc-pre-refazer", "conc-auditar", "conc-quant", "conc-ifc", "conc-criterios"]);
  /* pilar e viga: concreto, aço ou madeira — a seção diz o material */
  def(["estrutura", "metalica", "marcenaria"], ["pilar", "viga"]);
  def(["estrutura", "marcenaria"], ["trelica"]);
  /* o detalhe da peça (ficha, cálculo, vista do projeto estrutural) mora na aba
     Estrutura: é da peça estrutural, seja de concreto, aço ou madeira */
  def(["estrutura", "metalica", "marcenaria"], ["detalhe-peca"]);

  /* HIDRÁULICA & SANITÁRIA */
  def("hidraulica", ["tubo", "conexao", "aparelho", "acessorio-tubo", "linha-ref", "hid-perfil", "legenda-mep",
    "cota", "cota-iguais", "cota-todas", "cota-numerar", "cota-planilha", "cota-limpar",
    /* o submenu "Cotar a rede" da organização de 23/10/2026 (js/bimfita.js ORG) */
    "gm-cota-rede",
    /* ETIQUETAS DE TUBO (F4 da noite de 01/12/2026, js/hidetiquetasui.js) */
    "hid-etq-todos", "hid-etq-faltam", "hid-etq-arrumar", "hid-etq-seta", "hid-etq-cf",
    "hid-ligar-selecao", "hid-apagar-caminho", "hid-religar", "hid-ligar-pontas", "hid-trocar-caixa", "hid-apagar-tracado", "loucas-presas", "tracar-zero"]);
  def(["hidraulica", "eletrica"], ["verificar-sistemas", "desconexoes", "tabela-mep"]);
  /* CLIMATIZAÇÃO NATIV (27/12/2026, js/ventui.js): segue a licença de hidráulica, como o painel Climatização */
  def("hidraulica", ["exa-auto", "vent-renovacao", "vent-exaustao", "vent-coifa", "vent-dutos", "vent-piso"]);

  /* ELÉTRICA & DADOS */
  def("eletrica", ["eletroduto", "ele-perfil", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "eletrocalha"]);
  /* PONTOS ELÉTRICOS POR AMBIENTE (js/eleautoui.js, 21/10/2026) */
  def("eletrica", ["ele-auto", "ele-auto-sel", "ele-auto-todos", "ele-auditar", "ele-criterios"]);
  /* CIRCUITOS E QUADRO (js/elecircuitosui.js, frente E2, 21/10/2026) */
  def("eletrica", ["ele-circ", "ele-circ-auditar", "ele-circ-pranchas", "ele-circ-pdf", "ele-circ-dxf", "ele-circ-memorial", "ele-circ-criterios"]);
  /* ELÉTRICA v2 (L6): documentos, projeto completo, biblioteca filtrada, ligação da iluminação, chaves */
  def("eletrica", ["ele-docs", "ele-projeto", "ele-m-caixa", "ele-m-aparelhos", "ele-ilum", "ele-aparelho-ponto", "ele-fiacao"]);
  /* ELÉTRICA NATIV (27/12/2026): força, média tensão e aterramento (js/elealimui.js, js/elesubui.js, js/eleaterrui.js) */
  def("eletrica", ["ele-alim", "ele-quadro-alim", "ele-curto", "ele-capacitor", "ele-subestacao", "ele-aterramento", "ele-spda", "ele-spda-risco", "ele-fv", "ele-cab"]);
  /* INCÊNDIO E ACESSIBILIDADE (js/incacsui.js, 21/10/2026): o incêndio é de arquitetura, da hidráulica (extintor, hidrante) e da elétrica
     (luminária de emergência); a acessibilidade é de arquitetura */
  def(["civil", "hidraulica", "eletrica"], ["proj-legal", "inc-dados", "inc-lancar", "inc-alarme", "inc-folhas", "inc-auditar"]);
  def("civil", ["acs-banheiro", "acs-folhas", "acs-auditar"]);

  /* METÁLICA & MECÂNICA — o içamento inteiro mora aqui (pedido do Rogério) */
  def("metalica", ["peso-pecas", "peso-coletar", "peso-tipo", "peso-relatorio",
    "icar-equipamento", "icar-posicao", "icar-pontos", "icar-vento", "icar-simular", "icar-plano"]);

  /* ---------------------------------------------------------------
   * Abas: a que abre ao trocar de disciplina e o nome da aba quando ela
   * mostra só parte do que tem (Instalações vira "Hidráulica" na
   * hidráulica; Arquitetura vira "Modelar" fora do civil, porque lá só
   * sobram Modificar, Referência e Tipo).
   * --------------------------------------------------------------- */
  var ABA_INICIAL = {
    civil: ["civil", "arquitetura"], estrutura: ["estrutura"], hidraulica: ["hidraulica", "instalacoes"],
    eletrica: ["eletrica", "instalacoes"], metalica: ["metalica", "icamento"], marcenaria: ["marcenaria"], marmoraria: ["arquitetura"], infra: ["massa-terreno"]
  };
  var ROTULO_ABA = {
    estrutura: { arquitetura: "Modelar" },
    hidraulica: { arquitetura: "Modelar", instalacoes: "Hidráulica" },
    eletrica: { arquitetura: "Modelar", instalacoes: "Elétrica" },
    metalica: { arquitetura: "Modelar" },
    marcenaria: { arquitetura: "Modelar" },
    marmoraria: { arquitetura: "Marmoraria" },
    infra: { "massa-terreno": "Terreno" }
  };

  var CHAVE = "orcapro:bim:disciplina:v1";
  var memoria = {};   /* sem localStorage (Node, aba anônima bloqueada): fica na memória */

  function porId(id) { for (var i = 0; i < REGISTRO.length; i++) if (REGISTRO[i].id === id) return REGISTRO[i]; return null; }
  function ehDisc(id) { return !!porId(id) && id !== PADRAO; }

  var D = {
    REGISTRO: REGISTRO,
    COMUM: COMUM,
    ENXUTA_MARM: ENXUTA_MARM,
    PADRAO: PADRAO,
    MAPA: MAPA,
    CHAVE: CHAVE,
    _atual: null,
    _ouvintes: [],

    /* ---- registro ---- */
    lista: function () { return REGISTRO.slice(); },
    ids: function () { return REGISTRO.map(function (d) { return d.id; }); },
    get: function (id) { return porId(id); },

    /* ---- declaração (as outras frentes) ----
     * declarar(["cmd-a","cmd-b"], "marcenaria") · declarar([...], ["estrutura","metalica"]) · declarar([...], "comum").
     * Devolve quantos ids entraram; disciplina desconhecida é recusada inteira (0). */
    declarar: function (ids, disc) {
      var lista = disc === COMUM ? COMUM : (typeof disc === "string" ? [disc] : arr(disc).slice());
      if (lista !== COMUM && (!lista.length || lista.some(function (d) { return !ehDisc(d); }))) return 0;
      var n = 0;
      arr(ids).forEach(function (id) { if (id) { MAPA[String(id)] = lista === COMUM ? COMUM : lista.slice(); n++; } });
      return n;
    },

    /* "comum" | [disciplinas] | null (sem declaração — o teste reprova) */
    disciplinasDe: function (cmdId, abaId) {
      if (Object.prototype.hasOwnProperty.call(MAPA, cmdId)) return MAPA[cmdId];
      if (abaId && ehDisc(abaId)) return [abaId];   /* aba com o id da disciplina: é dela */
      return null;
    },

    /* o comando aparece com a disciplina `disc` (padrão: a escolhida)? */
    mostra: function (cmdId, abaId, disc) {
      var d = disc || this.atual();
      if (d === PADRAO || !ehDisc(d)) return true;
      var de = this.disciplinasDe(cmdId, abaId);
      if (de === null) return true;   /* sem declaração: aparece (e o teste reprova) */
      if (de === COMUM) return d !== MARM || !!ENXUTA_MARM[cmdId];
      return de.indexOf(d) >= 0;
    },

    /* comandos da fita sem disciplina: [{id, aba}] — vazio é o único resultado aceito */
    semDisciplina: function (ribbon) {
      var R = ribbon || global.BimRibbon, out = [], self = this;
      if (!R) return out;
      arr(R.ABAS).forEach(function (a) {
        arr(a.paineis).forEach(function (p) {
          arr(p.comandos).forEach(function (c) {
            if (self.disciplinasDe(c.id, a.id) === null) out.push({ id: c.id, aba: a.id });
            arr(c.itens).forEach(function (i) { if (self.disciplinasDe(i.id, a.id) === null && self.disciplinasDe(c.id, a.id) === null) out.push({ id: i.id, aba: a.id }); });
          });
        });
      });
      return out;
    },

    /* ---- trava por licença (js/modela.js) ---- */
    trancada: function (id) {
      /* licença só da marmoraria: as outras disciplinas (e "Todas") ficam trancadas, mesmo no teste do Modela */
      if (id !== MARM && soMarm()) return true;
      try {
        var P = global.BimPrevia;
        if (P && typeof P.disciplina === "function") return !P.disciplina(id);
      } catch (e) {}
      return false;
    },

    /* "Mostrar só o que comprei" (js/testemoduloui.js): a disciplina não comprada some do seletor (trancada, ela
       aparecia com cadeado). "Todas" some junto quando não está inteira comprada. Sem o js/testemodulo.js: nada some. */
    oculta: function (id) {
      try {
        var T = global.TesteModulo;
        if (!T || !T.soComprados || !T.soComprados() || !T.status().regime) return false;
        if (id === PADRAO) return this.trancada(PADRAO);
        var tid = T.idDisciplina(id);
        return !!tid && T.estado(tid) === "oculto";
      } catch (e) { return false; }
    },

    /* ---- escolha (gravada por usuário e aparelho) ---- */
    _chave: function () {
      var u = "";
      try { var A = global.Auth, us = A && (A.usuario ? A.usuario() : A._usuario); if (us && (us.email || us.id)) u = ":" + String(us.email || us.id).toLowerCase(); } catch (e) {}
      return CHAVE + u;
    },
    _ler: function () {
      var k = this._chave();
      try { if (global.localStorage) { var v = global.localStorage.getItem(k); return v == null ? null : v; } } catch (e) {}
      return Object.prototype.hasOwnProperty.call(memoria, k) ? memoria[k] : null;
    },
    _gravar: function (id) {
      var k = this._chave();
      memoria[k] = id;
      try { if (global.localStorage) global.localStorage.setItem(k, id); } catch (e) {}
    },
    /* a disciplina valendo agora: a gravada, se existe e está liberada; senão
       "Todas"; se até "Todas" estiver trancada, a primeira liberada */
    atual: function () {
      var self = this, salvo = this._ler();
      if (salvo && porId(salvo) && !this.trancada(salvo)) return salvo;
      if (!this.trancada(PADRAO)) return PADRAO;
      var livre = REGISTRO.filter(function (d) { return !self.trancada(d.id); })[0];
      return livre ? livre.id : PADRAO;
    },
    /* {ok, id} · {ok:false, trancada:true, id} · {ok:false, motivo} */
    escolher: function (id) {
      if (!porId(id)) return { ok: false, motivo: "Disciplina desconhecida: " + id };
      if (this.trancada(id)) return { ok: false, trancada: true, id: id, motivo: id !== MARM && soMarm() ? "A sua licença é a do módulo Marmoraria: as outras disciplinas fazem parte do NativBIM." : (id === MARM ? "Disponível no módulo Marmoraria." : "Disponível no NativBIM " + porId(id).nome + ".") };
      var antes = this.atual();
      this._gravar(id);
      if (antes !== id) this._ouvintes.forEach(function (fn) { try { fn(id, antes); } catch (e) {} });
      return { ok: true, id: id, mudou: antes !== id };
    },
    aoMudar: function (fn) { if (typeof fn === "function") this._ouvintes.push(fn); },
    filtrando: function () { return this.atual() !== PADRAO; },

    /* ---- o que a fita pergunta ---- */
    rotuloAba: function (abaId, rotulo, disc) {
      /* 14/11/2026: com a Elétrica em aba própria, a Instalações (só o que é comum: verificar sistemas, desconexões, tabela) não pode se chamar "Elétrica" também */
      var Rb = global.BimRibbon;
      if (abaId === "instalacoes" && (disc || this.atual()) === "eletrica" && Rb && Rb.aba && Rb.aba("eletrica")) return "Sistemas";
      var t = ROTULO_ABA[disc || this.atual()];
      return (t && t[abaId]) || rotulo;
    },
    /* a aba que abre ao trocar para `disc`: a preferida da disciplina, se
       aparece; senão a 1ª que tem comando PRÓPRIO dela; senão a 1ª visível */
    /* a aba tem comando à vista (proprio = comando DA disciplina, não comum)? */
    temNaAba: function (abaId, disc, proprio, ribbon) {
      var R = ribbon || global.BimRibbon, self = this, a = R && R.aba ? R.aba(abaId) : null;
      if (!a) return false;
      return arr(a.paineis).some(function (p) {
        return arr(p.comandos).some(function (c) {
          if (R.visivel && !R.visivel(c)) return false;
          if (!self.mostra(c.id, a.id, disc)) return false;
          if (!proprio) return true;
          var de = self.disciplinasDe(c.id, a.id);
          return de !== null && de !== COMUM && de.indexOf(disc) >= 0;
        });
      });
    },
    abaInicial: function (disc, ribbon) {
      var R = ribbon || global.BimRibbon, self = this;
      if (!R) return null;
      var abas = arr(R.ABAS).filter(function (a) { return a.id !== "arquivo"; });
      function temVisivel(a, proprio) { return self.temNaAba(a.id, disc, proprio, R); }
      var pref = ABA_INICIAL[disc] || [];
      for (var i = 0; i < pref.length; i++) {
        for (var j = 0; j < abas.length; j++) if (abas[j].id === pref[i] && temVisivel(abas[j], disc !== PADRAO)) return abas[j].id;
      }
      if (disc !== PADRAO) for (var k = 0; k < abas.length; k++) if (temVisivel(abas[k], true)) return abas[k].id;
      for (var m = 0; m < abas.length; m++) if (temVisivel(abas[m], false)) return abas[m].id;
      return abas.length ? abas[0].id : null;
    },

    /* ---- cor e selo ---- */
    PONTO_ABA: PONTO_ABA,
    pontoAba: function (aba) { return PONTO_ABA[aba] || ""; },
    /* a vista: o kit dela manda (planta metálica tem disciplina "Estrutural"); sem kit, o tipo e depois o campo Disciplina */
    pontoVista: function (v) { return v ? PONTO_KIT[v.kit] || (v.tipo === "estrutural" ? "est" : PONTO_DISC[v.disciplina] || "") : ""; },
    cores: function (disc, tema) {
      var d = porId(disc || this.atual()) || porId(PADRAO);
      return { id: d.id, cor: d.cor, texto: d.texto, acento: tema === "escuro" ? d.acentoEscuro : d.acento };
    },
    /* o selo do canto da vista e da foto: "NativBIM · Hidráulica & Sanitária" */
    selo: function (disc) {
      var d = porId(disc || this.atual()) || porId(PADRAO);
      return { id: d.id, texto: "NativBIM · " + d.nome, cor: d.cor, textoCor: d.texto };
    }
  };

  global.BimDisciplinas = D;
  if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
