/* =====================================================================
 * nativmenu.js — NATIV Menu (27/12/2026): o CATÁLOGO de todas as
 * disciplinas e ferramentas do NativBIM, e a pergunta "o que este cartão
 * pode fazer agora?". Motor PURO (ES5, sem DOM, Node-testável). A tela é o
 * js/nativmenuui.js. Teste: node tools/test-nativmenu.js
 *
 * Pedido do dono do produto: a tela principal do BIM mostra o potencial inteiro do
 * programa, separado por disciplina, para vender licença por produto.
 *
 * ⚠ OS IDS SÃO PARA SEMPRE. `nativ.<disciplina>.<ferramenta>` é o que uma
 * licença por produto vai guardar; mudar um id depois de vendido tira a
 * ferramenta de quem pagou. Renomeie o `nome` à vontade, nunca o id.
 *
 * ⚠ Aqui NÃO há trava nova nem preço. O que já é trancado continua sendo
 * pela disciplina da fita (js/bimdisciplinas.js), pelo teste de 1 hora e
 * pela licença de função (dentro do BimCmd.executar). O menu só PERGUNTA a
 * mesma coisa que a fita pergunta, para não virar um atalho que pula a
 * trava.
 *
 * Ferramenta sem `cmd` é "em breve": aparece no mapa e não faz nada.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }

  /* [chave, nome, descrição, comando da fita ("" = em breve), seletor do trecho do painel a mostrar] */
  function d(id, nome, sub, cor, disc, grupos) {
    var produto = "nativ." + id;
    return { id: id, nome: nome, sub: sub, cor: cor, disc: disc, produto: produto,
      grupos: grupos.map(function (g) {
        return { nome: g[0], itens: g.slice(1).map(function (t) {
          return { id: produto + "." + t[0], nome: t[1], desc: t[2], cmd: t[3] || "", ir: t[4] || "", produto: produto, disciplina: id };
        }) };
      }) };
  }
  var HC = function (s) { return '[data-hid="' + s + '"]'; };

  /* cores claras: o menu é marinho, como a tela inicial */
  var DISCIPLINAS = [
    d("arquitetura", "Arquitetura", "Modelo, acabamentos e apresentação", "#E8835A", "civil", [
      ["Modelagem",
        ["parede", "Paredes", "Paredes com camadas e espessura real", "parede"],
        ["piso", "Lajes e pisos", "Lance lajes e pisos por contorno", "piso"],
        ["forro", "Forros", "Forro por ambiente", "forro"],
        ["telhado", "Telhado automático", "Águas do telhado a partir das paredes", "telhado-auto"],
        ["escada", "Escadas", "Escada reta entre níveis", "escada"],
        ["rampa", "Rampas", "Rampa com inclinação", "rampa"],
        ["guarda-corpo", "Guarda-corpo", "Guarda-corpo por caminho", "guarda-corpo"],
        ["porta", "Portas", "Portas na parede", "porta"],
        ["janela", "Janelas", "Janelas na parede", "janela"],
        ["ambientes", "Ambientes", "Nome e área dos ambientes", "ambiente"],
        ["modelar-ia", "Modelar com IA", "Peça em palavras o que modelar", "modelar-ia"]],
      ["Acabamentos",
        ["revestimentos", "Revestimentos", "Revestimento por parede e piso", "revestimentos"],
        ["paginar-piso", "Paginação de piso", "Peças, recortes e sobras do piso", "paginar-piso"],
        ["paginar-parede", "Paginação de parede", "Peças e recortes na parede", "paginar-parede"],
        ["mobiliario", "Mobiliar ambiente", "Móveis no ambiente selecionado", "mob-auto-sel"],
        ["marm-banho", "Bancada de banheiro", "Bancada de pedra com cuba", "marm-banho"],
        ["marm-cozinha", "Bancada de cozinha", "Bancada de pedra da cozinha", "marm-cozinha"]],
      ["Conferência e apresentação",
        ["esquadrias", "Auditar esquadrias", "Confere portas e janelas", "esq-auditar"],
        ["acessibilidade", "Acessibilidade", "Confere a NBR 9050 no modelo", "acs-auditar"],
        ["render", "Render", "Imagem realista do modelo", "render-fisico"],
        ["reforma", "Apresentação de reforma", "Antes e depois para o cliente", "apresentar-reforma"]]
    ]),
    d("paredes", "Paredes estruturais", "Alvenaria, Blocok e wood frame", "#D9946C", "civil", [
      ["Alvenaria",
        ["modulacao", "Conferir modulação", "Vãos e paredes no módulo do bloco", "conferir-modulacao"],
        ["paginar", "Paginar alvenaria", "Fiadas e blocos de cada parede", "paginar-alvenaria"],
        ["elevacoes", "Elevações de parede", "Elevação fiada a fiada", "elevacoes"],
        ["assentada", "Parede como assentada", "Blocos como na obra, no 3D", "alvenaria-assentada"],
        ["graute", "Graute e armadura", "Pontos grauteados", "graute"],
        ["vergas", "Vergas e contravergas", "Sobre portas e janelas", "alv-vergas"],
        ["estrutural", "Alvenaria estrutural", "Cálculo das paredes (NBR 16868)", "alv-estrutural"],
        ["arrimo", "Contenção e reservatório", "Bloco que segura terra ou água", "alv-arrimo"],
        ["caderno", "Caderno de montagem", "Caderno para a obra", "alv-caderno"]],
      ["Painéis Blocok",
        ["blocok", "Blocok", "Paredes prontas de painel", "blocok"],
        ["blocok-exec", "Executivo Blocok", "Cálculo e montagem da edificação", "blocok-exec"],
        ["blocok-docs", "Documentos Blocok", "Pranchas, memorial e orçamento", "blocok-docs"]],
      ["Wood frame",
        ["wf-quadro", "Quadro de madeira", "Montantes e travessas da parede", "wf-quadro"],
        ["wf-memorial", "Memorial wood frame", "Verificação das paredes", "wf-memorial"],
        ["wf-pranchas", "Pranchas wood frame", "Montagem e detalhes", "wf-pranchas"]],
      ["Outros sistemas",
        ["steel-frame", "Steel frame", "Perfis leves de aço nas paredes", ""],
        ["parede-concreto", "Paredes de concreto", "Moldadas no local (NBR 16055)", ""]]
    ]),
    d("concreto", "Concreto armado", "Lançamento, cálculo, simulação e entrega", "#9AA7B5", "estrutura", [
      ["Lançamento",
        ["pre-lancar", "Pré-lançar estrutura", "Pilares, vigas e lajes pela arquitetura", "conc-pre-auto"],
        ["sugerir", "Sugerir estrutura", "Opções de lançamento para comparar", "conc-sugerir"],
        ["pilar", "Pilares", "Lance pilares no modelo", "pilar"],
        ["viga", "Vigas", "Lance vigas no modelo", "viga"],
        ["auditar", "Auditar concepção", "Confere o lançamento", "conc-auditar"],
        ["criterios", "Critérios de projeto", "Classe, cobrimento e cargas", "conc-criterios"]],
      ["Cálculo e simulação",
        ["calcular", "Calcular estrutura", "Pórtico, vigas, lajes e pilares", "conc-calcular"],
        ["deformada", "Deformada", "Estrutura deslocada, ampliada no 3D", "conc-sim-def"],
        ["diagramas", "Diagramas", "Momentos e cortantes no 3D", "conc-sim-diag"],
        ["aproveitamento", "Aproveitamento", "Cores de quanto cada peça usa", "conc-sim-util"],
        ["lajes", "Lajes no 3D", "Resultado das lajes", "conc-sim-laje"]],
      ["Entrega",
        ["memorial", "Memorial de cálculo", "Memorial do concreto", "conc-memorial"],
        ["pranchas", "Pranchas executivas", "Formas e armaduras", "conc-pranchas"],
        ["quantitativos", "Quantitativos", "Concreto, aço e fôrma", "conc-quant"],
        ["detalhe", "Detalhe de peça", "Detalhe da peça selecionada", "detalhe-peca"],
        ["ifc", "IFC da estrutura", "Estrutura em IFC", "conc-ifc"]],
      ["No roteiro",
        ["armaduras", "Armaduras paramétricas", "Barras e estribos em 3D", ""],
        ["puncao", "Punção", "Lajes lisas e cogumelo", ""],
        ["escadas", "Escadas de concreto", "Cálculo e armadura", ""],
        ["reservatorios", "Reservatórios", "Enterrados e elevados", ""],
        ["gama-z", "Estabilidade global", "Gama-Z e segunda ordem", ""],
        ["consolos", "Consolos e dentes Gerber", "Apoios especiais", ""],
        ["protendido", "Protendido", "Vigas e lajes protendidas", ""]]
    ]),
    d("fundacoes", "Fundações", "Solo, sapatas, blocos e estacas", "#C9A27A", "estrutura", [
      ["Modelagem e solo",
        ["modelar", "Sapatas, blocos e estacas", "Fundação paramétrica no modelo", "fundacao"],
        ["sondagem", "Sondagem 3D (SPT)", "Boletim, camadas e profundidade", "sondagem"]],
      ["Dimensionamento",
        ["sapata-isolada", "Sapata isolada", "Pressão no solo e armadura", ""],
        ["sapata-corrida", "Sapata corrida e associada", "Inclui viga de equilíbrio", ""],
        ["blocos", "Blocos de coroamento", "Bielas e tirantes", ""],
        ["estacas", "Estacas pelo SPT", "Capacidade de carga e comprimento", ""],
        ["tubuloes", "Tubulões", "Fuste, base e armadura", ""],
        ["radier", "Radier", "Laje sobre o solo", ""],
        ["baldrames", "Baldrames", "Vigas de fundação", ""],
        ["recalques", "Recalques", "Deslocamento das fundações", ""]]
    ]),
    d("contencao", "Contenção e geotecnia", "Muros, taludes e subsolos", "#C7B46A", "infra", [
      ["Contenção",
        ["muros", "Muros de contenção", "Gravidade, flexão e gabião", "inf-cont-abrir"],
        ["taludes", "Estabilidade de taludes", "Fellenius, Bishop e círculo crítico", "inf-cont-abrir"]],
      ["No roteiro",
        ["cortina", "Cortina de estacas", "Escavação contida", ""],
        ["diafragma", "Parede diafragma", "Parede moldada no solo", ""],
        ["grampeado", "Solo grampeado", "Grampos e face projetada", ""],
        ["tirantes", "Tirantes", "Ancoragens", ""],
        ["subsolo", "Subsolos e rebaixamento", "Escavação e lençol freático", ""]]
    ]),
    d("metalica", "Estrutura metálica", "Cálculo, ligações, fabricação e içamento", "#ED7A68", "metalica", [
      ["Modelagem",
        ["pilar", "Pilar de aço", "Perfis em pé", "met-pilar"],
        ["viga", "Viga de aço", "Perfis deitados", "met-viga"],
        ["diagonal", "Diagonais", "Contraventamentos", "met-diagonal"],
        ["terca", "Terças e travessas", "Apoio de telha e fechamento", "met-terca"],
        ["galpao", "Galpões e pórticos", "Biblioteca de pórticos industriais", "met-galpao-portico"],
        ["mezanino", "Mezaninos", "Plataforma paramétrica", "met-pronta-mezanino"],
        ["escada", "Escadas industriais", "Escada com norma de acesso", "met-ac-escada"],
        ["guarda-corpo", "Guarda-corpo industrial", "Montantes, corrimão e rodapé", "met-ac-guarda"],
        ["tanques", "Tanques", "Tanques metálicos paramétricos", "met-tq-novo"],
        ["andaimes", "Andaimes", "Tubo-roll com cálculo", "met-andaime"]],
      ["Cálculo e ligações",
        ["calcular", "Calcular estrutura", "Vento, NBR 8800 e NBR 14762", "met-calc-calcular"],
        ["resultados", "Resultados", "Aproveitamento no 3D e pendências", "met-calc-resultados"],
        ["ligacao", "Ligação inteligente", "Ligações das peças selecionadas", "met-lig-inteligente"],
        ["placa-base", "Placa de base", "Base ancorada na fundação", "met-placa-base"],
        ["memorial", "Memorial de cálculo", "Memorial da metálica", "met-calc-memorial"]],
      ["Fabricação e montagem",
        ["pranchas", "Pranchas executivas", "Projeto executivo", "met-executivo"],
        ["numerar", "Numerar peças", "Marcas de fabricação", "met-numerar"],
        ["desenho", "Desenho de fabricação", "Desenho de cada peça", "met-desenho"],
        ["dstv", "Arquivo de furação (DSTV)", "Para a máquina da fábrica", "met-dstv"],
        ["nesting", "Aproveitamento de chapas", "Nesting das chapas", "met-nesting"],
        ["montagem", "Plano de montagem", "Sequência de montagem", "met-montagem"],
        ["orcamento", "Orçamento por peso", "Orçamento da estrutura", "met-orcamento"]],
      ["Içamento",
        ["peso", "Peso das peças", "Peso de cada peça", "peso-pecas"],
        ["simular-icamento", "Simular içamento", "Guindaste, vento e alcance no 3D", "icar-simular"],
        ["rigging", "Plano de rigging", "Documento do içamento", "icar-plano"]],
      ["No roteiro",
        ["torres", "Torres e mastros", "Estruturas treliçadas altas", ""],
        ["misto", "Estrutura mista", "Aço e concreto", ""],
        ["incendio", "Aço em incêndio", "Tempo de resistência ao fogo", ""]]
    ]),
    d("madeira", "Madeira e marcenaria", "Estrutura, telhados e móveis", "#D4A373", "marcenaria", [
      ["Estrutura de madeira",
        ["engenharada", "Madeira engenharada", "MLC: casas, telhados e deck", "mad-eng-abrir"],
        ["calculo", "Estrutura de madeira", "Cálculo pela NBR 7190", "mad-calc-abrir"],
        ["cobertura", "Madeira do telhado", "Calcula o telhado modelado", "mad-cob-calc"],
        ["pergolado", "Pergolado", "Pergolado paramétrico", "marc-pergolado"],
        ["deck", "Deck", "Deck paramétrico", "marc-deck"],
        ["tesoura", "Tesouras", "Tesoura paramétrica", "marc-tesoura"]],
      ["Marcenaria",
        ["modulo", "Móveis em chapa", "Módulos paramétricos", "marc-inserir"],
        ["corte", "Plano de corte", "Aproveitamento das chapas", "marc-plano"],
        ["etiquetas", "Etiquetas", "Uma por peça", "marc-etiquetas"],
        ["cnc", "DXF para CNC", "Arquivo para a máquina", "marc-dxf"]]
    ]),
    d("hidro", "Hidrossanitário", "Água, esgoto, gás, piscina e tratamento", "#5AA2F0", "hidraulica", [
      ["Modelagem",
        ["tubo", "Tubos", "Desenhe a rede", "tubo"],
        ["pecas", "Louças e aparelhos", "Peças dos fabricantes", "aparelho"],
        ["equipar", "Equipar ambiente", "Peças do cômodo de uma vez", "hid-equipar-sel"],
        ["tracar", "Traçado automático", "Rede do projeto inteiro", "tracar-projeto"],
        ["barrilete", "Barrilete e colunas", "A partir da caixa d'água", "montar-barrilete"],
        ["vista-calculo", "Vista de cálculo", "Situação de cada tubo por cor", "hid-vista-calculo"],
        ["verificar", "Verificar sistemas", "Erros do traçado", "verificar-sistemas"]],
      ["Dimensionamento",
        ["agua-fria", "Água fria e recalque", "Vazões, pressões e bombas", "conexao", HC("alimentacao")],
        ["agua-quente", "Água quente", "Aquecimento e rede", "conexao", HC("aq")],
        ["esgoto", "Esgoto e ventilação", "Diâmetros e declividades", "conexao"],
        ["pluvial", "Águas pluviais", "Calhas, ralos e condutores", "conexao", HC("ap")],
        ["gas", "Gás combustível", "GLP e gás natural", "conexao", HC("ind")],
        ["piscina", "Piscinas", "Casa de máquinas e rede", "conexao", HC("pisc")],
        ["tratamento", "Tratamento", "Fossa, filtro, ETE e ETA", "conexao", HC("tr")],
        ["industrial", "Fluidos industriais", "Ar, vapor, água e óleo", "conexao", HC("ind")]]
    ]),
    d("incendio", "Prevenção de incêndio", "Extintores, hidrantes e chuveiros", "#FF8A80", "civil", [
      ["Projeto",
        ["dados", "Dados de incêndio", "Ocupação, área e medidas exigidas", "inc-dados"],
        ["lancar", "Extintores, placas e luzes", "Lança num clique (regras de MG)", "inc-lancar"],
        ["auditar", "Auditar incêndio", "Confere o caminhamento e as medidas", "inc-auditar"],
        ["hidrantes", "Hidrantes e chuveiros", "Rede, bombas e reserva", "conexao", HC("inc")]],
      ["No roteiro",
        ["alarme", "Detecção e alarme", "Detectores e central", ""],
        ["estados", "Regras de outros estados", "Além de Minas Gerais", ""]]
    ]),
    d("eletrica", "Elétrica", "Baixa tensão hoje; alta e média no roteiro", "#F2B632", "eletrica", [
      ["Modelagem",
        ["eletrodutos", "Eletrodutos", "Desenhe a rede", "eletroduto"],
        ["eletrocalhas", "Eletrocalhas", "Bandejas e calhas", "eletrocalha"],
        ["pontos", "Tomadas e interruptores", "Pontos no modelo", "dispositivo-eletrico"],
        ["luminarias", "Luminárias", "Luminárias no teto e parede", "luminaria-mep"],
        ["quadros", "Quadros", "Quadros de distribuição", "quadro-eletrico"]],
      ["Projeto e cálculo",
        ["completo", "Projeto elétrico completo", "Pontos, circuitos e fiação num clique", "ele-projeto"],
        ["lancar", "Lançar pontos", "Em todos os ambientes", "ele-auto-todos"],
        ["iluminacao", "Ligar iluminação", "Lâmpadas e interruptores", "ele-ilum"],
        ["circuitos", "Circuitos e quadro", "Condutores, disjuntores e demanda", "ele-circ"],
        ["fiacao", "Fiação em 3D", "Os fios dentro dos eletrodutos", "ele-fiacao"],
        ["auditar", "Auditar circuitos", "Confere o cálculo", "ele-circ-auditar"],
        ["documentos", "Documentos elétricos", "Memorial, planilhas e pranchas", "ele-docs"]],
      ["No roteiro",
        ["media-alta", "Média e alta tensão", "Subestação e cabine", ""],
        ["spda", "SPDA e aterramento", "Para-raios (NBR 5419)", ""],
        ["fotovoltaico", "Fotovoltaico", "Módulos e inversores", ""],
        ["cabeamento", "Cabeamento e CFTV", "Rede, racks e câmeras", ""],
        ["automacao", "Automação", "Comandos e cenas", ""]]
    ]),
    d("climatizacao", "Climatização (AVAC)", "Carga térmica, equipamentos e rede", "#4FD1C5", "hidraulica", [
      ["Projeto",
        ["carga", "Carga térmica", "Por ambiente, com sol e pessoas", "conexao", '[data-clim="raiz"]'],
        ["equipamentos", "Escolha do equipamento", "Split, cassete, duto, VRF e chiller", "conexao", '[data-clim="raiz"]'],
        ["rede", "Rede frigorígena e dreno", "Linhas e caimento", "conexao", '[data-clim="raiz"]']],
      ["No roteiro",
        ["dutos", "Dutos de ar", "Dimensionamento e peças", ""],
        ["ventilacao", "Ventilação e exaustão", "Renovação de ar", ""],
        ["piso-radiante", "Piso radiante", "Aquecimento", ""],
        ["energia", "Simulação energética", "Consumo do edifício", ""],
        ["acustica", "Acústica e luminotécnica", "Conforto", ""]]
    ]),
    d("infra", "Terraplenagem e infraestrutura", "Terreno, vias, redes e pontes", "#6FBF5F", "infra", [
      ["Terreno",
        ["topografia", "Topografia", "Terreno sólido", "p11-topo"],
        ["superficies", "Superfícies", "Curvas e volumes de terra", "inf-sup-abrir"],
        ["mapa", "Terreno pelo mapa", "Relevo da localização", "inf-mapa-abrir"],
        ["plataforma", "Plataformas", "Corte e aterro", "p11-plataforma"],
        ["divisas", "Divisas", "Linhas do lote", "p11-divisa"]],
      ["Vias e lotes",
        ["curvas", "Eixo e curvas", "Traçado horizontal", "inf-curvas"],
        ["greide", "Perfil e greide", "Traçado vertical", "inf-greide"],
        ["corredor", "Corredor viário", "Seção ao longo do eixo", "inf-via-corredor"],
        ["pavimento", "Pavimentação", "Camadas e tráfego", "inf-pav-abrir"],
        ["sinalizacao", "Sinalização", "Placas e faixas", "inf-sinal-abrir"],
        ["iluminacao", "Iluminação pública", "Postes e níveis de luz", "inf-ilum-abrir"],
        ["loteamento", "Loteamento", "Quadras e lotes", "inf-lote-abrir"],
        ["planta-perfil", "Prancha planta-perfil", "Folhas do eixo", "inf-prancha"]],
      ["Redes e obras",
        ["agua", "Rede de água", "Pressões e diâmetros", "inf-rede-abrir"],
        ["esgoto", "Rede de esgoto", "Coleta por gravidade", "inf-esgoto-abrir"],
        ["drenagem", "Drenagem pluvial", "Sarjetas, bocas e galerias", "inf-dren-abrir"],
        ["bueiro", "Bueiros", "Hidrologia e peça", "inf-bueiro-abrir"],
        ["ponte", "Pontes", "Cargas, armadura e sequência", "inf-ponte-abrir"],
        ["tanque", "Tanques escavados", "Volumes e revestimento", "inf-tanque-abrir"],
        ["chuva", "Simular chuva", "A água correndo no terreno", "inf-agua-abrir"],
        ["quimica", "Química e sedimento", "Qualidade da água", "inf-quim-abrir"],
        ["entorno", "Entorno 3D", "Vizinhança no modelo", "inf-entorno-abrir"]],
      ["No roteiro",
        ["barragens", "Barragens", "Terra e enrocamento", ""],
        ["ferrovias", "Ferrovias", "Traçado e via permanente", ""],
        ["tuneis", "Túneis", "Escavação e revestimento", ""]]
    ]),
    d("orcamento", "Orçamento e obra", "Quantidades, custo e prazo", "#57C28D", "completo", [
      ["Orçamento",
        ["quantitativos", "Quantitativos do modelo", "Medidas direto do 3D", "qto"],
        ["orcamento", "Orçamento do modelo", "Composições e preços", "orc-modelo"],
        ["eap", "Gerar orçamento", "Estrutura de etapas", "eap"],
        ["insumos", "Insumos do modelo", "Materiais e mão de obra", "insumos-modelo"],
        ["requisitar", "Requisitar material", "Pedido a partir do modelo", "req-bim"]],
      ["Prazo",
        ["4d", "Simulação 4D", "A obra crescendo no tempo", "quatro-d"],
        ["curva-s", "Curva S", "Previsto e realizado", "curva-s"],
        ["6d", "Ciclo de vida (6D/7D)", "Operação e manutenção", "seis-d"]]
    ]),
    d("documentos", "Coordenação e entrega", "Interferências, pranchas e apresentação", "#3FB5E5", "completo", [
      ["Coordenação",
        ["interferencias", "Interferências", "Choques entre disciplinas", "clash"],
        ["reuniao", "Reunião no modelo", "Ao vivo com a equipe", "reuniao"],
        ["prancha-viva", "Prancha Viva", "Toque na folha e o 3D abre", "prancha-viva"]],
      ["Entrega",
        ["pranchas", "Gerar pranchas", "Folhas automáticas", "gerar-pranchas"],
        ["folha", "Nova folha", "Folha à mão", "nova-folha"],
        ["pdf", "PDF em lote", "Todas as folhas", "pdf-lote"],
        ["dxf", "Exportar DXF", "Para CAD", "exportar-dxf"],
        ["ifc", "Exportar IFC", "Modelo aberto", "exportar-ifc"]]
    ])
  ];

  function itens(disc) { var l = []; arr(disc && disc.grupos).forEach(function (g) { l = l.concat(g.itens); }); return l; }
  function todos() { var l = []; DISCIPLINAS.forEach(function (x) { l = l.concat(itens(x)); }); return l; }
  function disciplina(id) { var r = null; DISCIPLINAS.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function ferramenta(id) { var r = null; todos().forEach(function (t) { if (t.id === id) r = t; }); return r; }

  /* sem acento e em minúscula, para a busca achar "fundacao" em "Fundação" */
  var ACENTOS = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
  /* "-ões" vira "-ão": quem digita "fundacao" acha a disciplina Fundações */
  function limpo(s) { return String(s || "").toLowerCase().replace(/[áàâãéêíóôõúüç]/g, function (c) { return ACENTOS[c]; }).replace(/oes(?![a-z])/g, "ao"); }
  function bate(disc, t, busca) {
    var q = limpo(busca).replace(/^\s+|\s+$/g, "");
    if (!q) return true;
    var alvo = limpo(t.nome + " " + t.desc + " " + disc.nome);
    return q.split(/\s+/).every(function (p) { return alvo.indexOf(p) >= 0; });
  }

  /* ---------------------------------------------------------------
   * O ESTADO DE UM CARTÃO. A `porta` é o que o programa sabe:
   *   comando(id) → o comando da fita ou null     abaDe(id) → id da aba
   *   visivel(c) → prévia ligada?                 discs → ids das disciplinas da fita
   *   trancada(d), oculta(d), mostra(cmd, aba, d), atual()
   * Volta { estado, disc }:
   *   breve        ainda não existe
   *   ausente      o comando não está na fita desta versão
   *   oculta       "Mostrar só o que comprei" esconde
   *   trancada     nenhuma disciplina liberada mostra o comando → oferta de `disc`
   *   indisponivel o comando existe mas está atrás de prévia
   *   pronta       abre; `disc` = a disciplina da fita a usar
   * --------------------------------------------------------------- */
  function estado(t, porta) {
    if (!t || !t.cmd) return { estado: "breve" };
    var c = porta.comando(t.cmd);
    if (!c) return { estado: "ausente" };
    var aba = porta.abaDe(t.cmd), dono = disciplina(t.disciplina), pref = dono ? dono.disc : "";
    var mostram = arr(porta.discs).filter(function (x) { return porta.mostra(t.cmd, aba, x); });
    var livres = mostram.filter(function (x) { return !porta.trancada(x); });
    if (!livres.length) {
      if (mostram.length && mostram.every(function (x) { return porta.oculta(x); })) return { estado: "oculta" };
      return { estado: "trancada", disc: mostram.indexOf(pref) >= 0 ? pref : (mostram[0] || pref) };
    }
    if (!porta.visivel(c)) return { estado: "indisponivel" };
    /* fica na disciplina em que a pessoa está, se ela já mostra o comando (quem está em Coordenação
       não é jogado para outra); senão vai para a do cartão; senão a primeira liberada */
    var atual = porta.atual ? porta.atual() : "";
    var disc = livres.indexOf(atual) >= 0 ? atual : (livres.indexOf(pref) >= 0 ? pref : livres[0]);
    return { estado: "pronta", disc: disc };
  }

  /* quantas abrem hoje, para o "x de y" (não depende de licença: é o que o programa tem) */
  function contar(disc) {
    var l = itens(disc), prontas = l.filter(function (t) { return !!t.cmd; }).length;
    return { total: l.length, prontas: prontas, roteiro: l.length - prontas };
  }

  var NativMenu = { DISCIPLINAS: DISCIPLINAS, itens: itens, todos: todos, disciplina: disciplina, ferramenta: ferramenta, bate: bate, estado: estado, contar: contar };
  global.NativMenu = NativMenu;
  if (typeof module !== "undefined" && module.exports) module.exports = NativMenu;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
