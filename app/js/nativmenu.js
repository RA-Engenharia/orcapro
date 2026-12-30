/* =====================================================================
 * nativmenu.js — NATIV Menu (27/12/2026): o CATÁLOGO das disciplinas e dos
 * MÓDULOS do NativBIM (cada módulo com as ferramentas dele), e a pergunta
 * "o que este cartão pode fazer agora?". Motor PURO (ES5, sem DOM, Node-testável). A tela é o
 * js/nativmenuui.js. Teste: node tools/test-nativmenu.js
 *
 * Pedido do dono do produto: a tela principal do BIM mostra o potencial inteiro do
 * programa, separado por disciplina, para vender licença por produto. O produto
 * é o MÓDULO ("Ligações metálicas"), não o comando ("Pilar").
 *
 * ⚠ OS CÓDIGOS DE MÓDULO SÃO PARA SEMPRE. `nativ.<disciplina>.<módulo>` é o que
 * uma licença vai guardar; mudar um código depois de vendido tira o módulo de
 * quem pagou. Renomeie o `nome` à vontade, nunca o código. (Os códigos por
 * ferramenta da primeira versão nunca saíram numa versão nem numa licença.)
 *
 * ⚠ Aqui NÃO há trava nova nem preço. O que já é trancado continua sendo
 * pela disciplina da fita (js/bimdisciplinas.js), pelo teste de 1 hora e
 * pela licença de função (dentro do BimCmd.executar). O menu só PERGUNTA a
 * mesma coisa que a fita pergunta, para não virar um atalho que pula a
 * trava.
 *
 * Módulo sem ferramentas é "em breve": aparece no mapa e não faz nada.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }

  /* MÓDULO é o produto que se vende (27/12/2026): uma entrega inteira, com as ferramentas dela. O código
     `nativ.<disciplina>.<módulo>` é o que a licença vai guardar. Ferramenta não se vende sozinha.
     m(chave, nome, o que entrega, grupos) — sem grupos, o módulo está "em breve".
     ferramenta: [chave, nome, descrição, comando da fita, seletor do trecho do painel a mostrar] */
  function m(key, nome, entrega, grupos) { return { key: key, nome: nome, entrega: entrega, grupos: grupos || [] }; }
  function d(id, nome, sub, cor, disc, modulos) {
    return { id: id, nome: nome, sub: sub, cor: cor, disc: disc, modulos: modulos.map(function (x) {
      var cod = "nativ." + id + "." + x.key;
      return { id: cod, nome: x.nome, entrega: x.entrega, disciplina: id,
        grupos: x.grupos.map(function (g) {
          return { nome: g[0], itens: g.slice(1).map(function (t) {
            return { id: cod + "." + t[0], nome: t[1], desc: t[2], cmd: t[3] || "", ir: t[4] || "", produto: cod, modulo: cod, disciplina: id };
          }) };
        }) };
    }) };
  }
  var HC = function (s) { return '[data-hid="' + s + '"]'; };

  /* a cor marca a disciplina nos dois temas: a mesma do ponto da aba no modelador (js/bimdisciplinas.js acentoEscuro) */
  var DISCIPLINAS = [
    d("arquitetura", "Arquitetura", "Modelo, acabamentos e apresentação", "#8FD14F", "civil", [
      m("projeto", "Projeto de arquitetura", "Modela a edificação, das paredes à cobertura, e confere esquadrias e acessibilidade.", [
        ["Modelagem",
          ["parede", "Paredes", "Paredes com camadas e espessura real", "parede"],
          ["piso", "Lajes e pisos", "Lance lajes e pisos por contorno", "piso"],
          ["forro", "Forros", "Forro por ambiente", "forro"],
          ["telhado", "Telhado automático", "Águas do telhado a partir das paredes", "telhado-auto"],
          ["escadas-rampas", "Escadas e rampas", "21 modelos prontos pela norma", "esc-auto"],
          ["folhas-escadas", "Folhas de escadas e rampas", "Plantas, cortes, guarda-corpo e quantitativo", "esc-folhas"],
          ["escada", "Escadas", "Escada reta entre níveis", "escada"],
          ["rampa", "Rampas", "Rampa com inclinação", "rampa"],
          ["guarda-corpo", "Guarda-corpo", "Guarda-corpo por caminho", "guarda-corpo"],
          ["porta", "Portas", "Portas na parede", "porta"],
          ["janela", "Janelas", "Janelas na parede", "janela"],
          ["ambientes", "Ambientes", "Nome e área dos ambientes", "ambiente"],
          ["modelar-ia", "Modelar com IA", "Peça em palavras o que modelar", "modelar-ia"]],
        ["Conferência",
          ["esquadrias", "Auditar esquadrias", "Confere portas e janelas", "esq-auditar"],
          ["banheiro-acessivel", "Banheiro acessível", "Acha onde cabe cada peça e lança", "acs-banheiro"],
          ["folhas-acessibilidade", "Folhas de acessibilidade", "Rota, giros, banheiro com vistas e detalhes", "acs-folhas"],
          ["acessibilidade", "Acessibilidade", "Confere a NBR 9050 no modelo", "acs-auditar"]]]),
      m("acabamentos", "Acabamentos e interiores", "Revestimentos, paginação de piso e parede, móveis e bancadas.", [
        ["Acabamentos",
          ["revestimentos", "Revestimentos", "Revestimento por parede e piso", "revestimentos"],
          ["paginar-piso", "Paginação de piso", "Peças, recortes e sobras do piso", "paginar-piso"],
          ["paginar-parede", "Paginação de parede", "Peças e recortes na parede", "paginar-parede"],
          ["mobiliario", "Mobiliar ambiente", "Móveis no ambiente selecionado", "mob-auto-sel"],
          ["marm-banho", "Bancada de banheiro", "Bancada de pedra com cuba", "marm-banho"],
          ["marm-cozinha", "Bancada de cozinha", "Bancada de pedra da cozinha", "marm-cozinha"]]]),
      m("apresentacao", "Apresentação", "Imagens realistas e antes e depois para mostrar ao cliente.", [
        ["Apresentação",
          ["render", "Render", "Imagem realista do modelo", "render-fisico"],
          ["reforma", "Apresentação de reforma", "Antes e depois para o cliente", "apresentar-reforma"]]])
    ]),
    d("paredes", "Paredes estruturais", "Alvenaria, Blocok e wood frame", "#D9946C", "civil", [
      m("alvenaria", "Alvenaria estrutural", "Modula, calcula, grauteia e detalha paredes de bloco, com caderno de obra.", [
        ["Modulação e desenho",
          ["modulacao", "Conferir modulação", "Vãos e paredes no módulo do bloco", "conferir-modulacao"],
          ["paginar", "Paginar alvenaria", "Fiadas e blocos de cada parede", "paginar-alvenaria"],
          ["elevacoes", "Elevações de parede", "Elevação fiada a fiada", "elevacoes"],
          ["assentada", "Parede como assentada", "Blocos como na obra, no 3D", "alvenaria-assentada"],
          ["caderno", "Caderno de montagem", "Caderno para a obra", "alv-caderno"]],
        ["Cálculo",
          ["estrutural", "Alvenaria estrutural", "Cálculo das paredes (NBR 16868)", "alv-estrutural"],
          ["graute", "Graute e armadura", "Pontos grauteados", "graute"],
          ["vergas", "Vergas e contravergas", "Sobre portas e janelas", "alv-vergas"],
          ["arrimo", "Contenção e reservatório", "Bloco que segura terra ou água", "alv-arrimo"]]]),
      m("blocok", "Painéis Blocok", "Calcula e documenta edificações com paredes prontas de painel.", [
        ["Painéis",
          ["blocok", "Blocok", "Paredes prontas de painel", "blocok"],
          ["blocok-exec", "Executivo Blocok", "Cálculo e montagem da edificação", "blocok-exec"],
          ["blocok-docs", "Documentos Blocok", "Pranchas, memorial e orçamento", "blocok-docs"]]]),
      m("wood-frame", "Wood frame", "Quadros de madeira, verificação das paredes e pranchas de montagem.", [
        ["Wood frame",
          ["wf-quadro", "Quadro de madeira", "Montantes e travessas da parede", "wf-quadro"],
          ["wf-memorial", "Memorial wood frame", "Verificação das paredes", "wf-memorial"],
          ["wf-pranchas", "Pranchas wood frame", "Montagem e detalhes", "wf-pranchas"]]]),
      m("steel-frame", "Steel frame", "Calcula paredes de perfis leves, com 3D, desenho e memorial.", [["Dimensionar",
          ["parede-sf", "Parede de steel frame", "Montantes e fita em X (NBR 14762), com quantidades", "sf-parede"]]]),
      m("parede-concreto", "Paredes de concreto", "Paredes moldadas no local (NBR 16055).")
    ]),
    d("concreto", "Concreto armado", "Lançamento, cálculo, simulação e entrega", "#9FB0C4", "estrutura", [
      m("estrutura", "Estrutura de concreto armado", "Lança, calcula, simula e detalha pilares, vigas e lajes.", [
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
          ["lajes", "Lajes no 3D", "Resultado das lajes", "conc-sim-laje"],
          ["gama-z", "Estabilidade global", "Gama-Z e segunda ordem", "conc-gamaz"]],
        ["Entrega",
          ["memorial", "Memorial de cálculo", "Memorial do concreto", "conc-memorial"],
          ["pranchas", "Pranchas executivas", "Formas e armaduras", "conc-pranchas"],
          ["armaduras", "Armaduras paramétricas", "Barras e estribos em 3D", "nativ-armaduras"],
          ["ver-armadura", "Armadura no 3D", "Mostra ou esconde o ferro dentro do concreto do modelo", "ver-armadura"],
          ["ferros", "Ferros de vigas e pilares", "Escolher barras e estribos, com conferência", "conc-ferros"],
          ["detalhe", "Detalhe de peça", "Detalhe da peça selecionada", "detalhe-peca"],
          ["quantitativos", "Quantitativos", "Concreto, aço e fôrma", "conc-quant"],
          ["ifc", "IFC da estrutura", "Estrutura em IFC", "conc-ifc"]]]),
      m("especiais", "Elementos especiais de concreto", "Punção em lajes, escadas, reservatórios, consolos e dentes Gerber, com armadura e memorial.", [
        ["Peças especiais",
          ["puncao", "Punção", "Lajes lisas e cogumelo", "conc-puncao"],
          ["escadas", "Escadas de concreto", "Cálculo e armadura", "conc-escada"],
          ["consolos", "Consolos e dentes Gerber", "Tirante, biela, costura e suspensão", "conc-consolo"],
          ["reservatorios", "Reservatórios", "Enterrados e elevados", "conc-reservatorio"]]]),
      m("protendido", "Concreto protendido", "Vigas e lajes protendidas biapoiadas, com perdas, traçado do cabo e memorial.", [
        ["Peças",
          ["viga-laje", "Viga e laje protendidas", "Cordoalhas, tensões e traçado do cabo", "conc-protendido"]]])
    ]),
    d("fundacoes", "Fundações", "Solo, sapatas, blocos e estacas", "#C9A27A", "estrutura", [
      m("solo", "Sondagem e modelagem de fundações", "Sondagem 3D pelo SPT e fundações paramétricas no modelo.", [
        ["Solo e modelo",
          ["sondagem", "Sondagem 3D (SPT)", "Boletim, camadas e profundidade", "sondagem"],
          ["modelar", "Sapatas, blocos e estacas", "Fundação paramétrica no modelo", "fundacao"]]]),
      m("rasas", "Sapatas e radier", "Dimensiona sapatas, baldrames e radier, com recalque.", [
        ["Fundações rasas",
          ["sapata-isolada", "Sapata isolada", "Pressão no solo e armadura", "fund-sapata"],
          ["sapata-corrida", "Sapata corrida e associada", "Inclui viga de equilíbrio", "fund-corrida"],
          ["baldrames", "Baldrames", "Vigas de fundação", "fund-baldrame"],
          ["radier", "Radier", "Laje sobre o solo", "fund-radier"],
          ["recalques", "Recalques", "Deslocamento das fundações", "fund-recalque"]]]),
      m("profundas", "Estacas e tubulões", "Capacidade de carga pelo SPT, blocos de coroamento e tubulões.", [
        ["Fundações profundas",
          ["estacas", "Estacas pelo SPT", "Cravadas e moldadas no local: capacidade, concreto e armadura", "fund-estaca"],
          ["blocos", "Blocos de coroamento", "Bielas e tirantes", "fund-bloco"],
          ["tubuloes", "Tubulões", "Fuste, base e arranque", "fund-tubulao"]]])
    ]),
    d("contencao", "Contenção e geotecnia", "Muros, taludes e subsolos", "#C7B46A", "infra", [
      m("muros", "Muros e taludes", "Muros de contenção e estabilidade de taludes.", [
        ["Contenção",
          ["muros", "Muros de contenção", "Gravidade, flexão e gabião: cálculo, armadura, 3D e memorial", "cont-muro"],
          ["taludes", "Estabilidade de taludes", "Seção no modelo: Fellenius, Bishop e pranchas", "inf-cont-abrir"]]]),
      m("escavacoes", "Escavações e subsolos", "Cortinas, paredes diafragma, solo grampeado, tirantes e rebaixamento.", [
        ["Escavações",
          ["cortina", "Cortina de estacas e parede diafragma", "Em balanço ou com estronca: ficha, armadura, 3D e memorial", "cont-cortina"],
          ["tirantes", "Cortina atirantada", "Cargas, trecho livre, bulbo, cordoalhas, 3D e memorial", "cont-tirante"],
          ["grampeado", "Solo grampeado", "Ruptura global com grampos, fases de escavação, 3D e memorial", "cont-grampeado"],
          ["rebaixamento", "Rebaixamento de lençol", "Ponteiras ou poços: vazão, quantidade, curva, 3D e memorial", "cont-rebaixo"]]])
    ]),
    d("metalica", "Estrutura metálica", "Cálculo, ligações, fabricação e içamento", "#E08A5B", "metalica", [
      m("estrutura", "Estrutura metálica", "Lança e calcula galpões, mezaninos e estruturas de aço (NBR 8800 e 14762).", [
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
        ["Cálculo",
          ["calcular", "Calcular estrutura", "Vento, NBR 8800 e NBR 14762", "met-calc-calcular"],
          ["resultados", "Resultados", "Aproveitamento no 3D e pendências", "met-calc-resultados"],
          ["memorial", "Memorial de cálculo", "Memorial da metálica", "met-calc-memorial"]]]),
      m("ligacoes", "Ligações metálicas", "Dimensiona e detalha ligações parafusadas e soldadas e placas de base.", [
        ["Dimensionar",
          ["lig-avulsa", "Ligação parafusada", "Sem modelo: perfis e esforços, com 3D, chapas cotadas e memorial", "met-lig-avulsa"],
          ["ligacao", "Ligação inteligente", "Ligações das peças selecionadas", "met-lig-inteligente"],
          ["lig-lote", "Ligações em lote", "Várias ligações de uma vez", "met-lig-lote"],
          ["lig-memorial", "Memorial das ligações", "O cálculo de cada ligação", "met-lig-memorial"]],
        ["Ligações à mão",
          ["placa-base", "Placa de base", "Base ancorada na fundação", "met-placa-base"],
          ["chapa-ext", "Chapa de extremidade", "Viga aparafusada no pilar ou na viga", "met-chapa-ext"],
          ["cant-dupla", "Cantoneira dupla", "Viga presa pela alma", "met-cant-dupla"],
          ["emenda", "Emenda de vigas", "Talas parafusadas na alma e nas mesas", "met-emenda"],
          ["contravento", "Chapa de contraventamento", "Gusset da diagonal", "met-contravento"],
          ["conferir-lig", "Conferir furos", "Distâncias pela NBR 8800", "met-conferir"]]]),
      m("fabricacao", "Fabricação e montagem", "Desenhos de fábrica, furação, corte de chapas, montagem e orçamento por peso.", [
        ["Fabricação",
          ["pranchas", "Pranchas executivas", "Projeto executivo", "met-executivo"],
          ["numerar", "Numerar peças", "Marcas de fabricação", "met-numerar"],
          ["desenho", "Desenho de fabricação", "Desenho de cada peça", "met-desenho"],
          ["dstv", "Arquivo de furação (DSTV)", "Para a máquina da fábrica", "met-dstv"],
          ["nesting", "Aproveitamento de chapas", "Nesting das chapas", "met-nesting"],
          ["montagem", "Plano de montagem", "Sequência de montagem", "met-montagem"],
          ["orcamento", "Orçamento por peso", "Orçamento da estrutura", "met-orcamento"]]]),
      m("icamento", "Içamento", "Peso das peças, simulação do guindaste e plano de rigging.", [
        ["Içamento",
          ["peso", "Peso das peças", "Peso de cada peça", "peso-pecas"],
          ["simular-icamento", "Simular içamento", "Guindaste, vento e alcance no 3D", "icar-simular"],
          ["rigging", "Plano de rigging", "Documento do içamento", "icar-plano"]]]),
      m("torres", "Torres e mastros", "Torres treliçadas autoportantes: vento, barras, reações e memorial.", [
        ["Dimensionar",
          ["torre", "Torre treliçada", "Vento NBR 6123 e barras NBR 8800, seção quadrada ou triangular", "met-torre"]]]),
      m("mista", "Estrutura mista", "Dimensiona vigas mistas de aço e concreto, com 3D e memorial.", [
        ["Dimensionar",
          ["viga-mista", "Viga mista", "Viga de aço com laje e conectores (NBR 8800)", "met-misto"]]]),
      m("incendio", "Aço em incêndio", "Temperatura, resistência ao fogo e revestimento de peças de aço, com 3D e memorial.", [["Dimensionar",
          ["aco-incendio", "Aço em incêndio", "Viga, pilar ou tirante no TRRF (NBR 14323)", "met-incendio"]]])
    ]),
    d("madeira", "Madeira e marcenaria", "Estrutura, telhados e móveis", "#C79A6B", "marcenaria", [
      m("estrutura", "Estrutura de madeira", "Calcula e modela telhados, tesouras, deck e pergolado (NBR 7190).", [
        ["Estrutura",
          ["engenharada", "Madeira engenharada", "MLC: casas, telhados e deck", "mad-eng-abrir"],
          ["calculo", "Estrutura de madeira", "Cálculo pela NBR 7190", "mad-calc-abrir"],
          ["cobertura", "Madeira do telhado", "Calcula o telhado modelado", "mad-cob-calc"],
          ["pergolado", "Pergolado", "Pergolado paramétrico", "marc-pergolado"],
          ["deck", "Deck", "Deck paramétrico", "marc-deck"],
          ["tesoura", "Tesouras", "Tesoura paramétrica", "marc-tesoura"]]]),
      m("marcenaria", "Marcenaria", "Móveis paramétricos com plano de corte, etiquetas e arquivo para a máquina.", [
        ["Marcenaria",
          ["modulo", "Móveis em chapa", "Módulos paramétricos", "marc-inserir"],
          ["corte", "Plano de corte", "Aproveitamento das chapas", "marc-plano"],
          ["etiquetas", "Etiquetas", "Uma por peça", "marc-etiquetas"],
          ["cnc", "DXF para CNC", "Arquivo para a máquina", "marc-dxf"]]])
    ]),
    d("hidro", "Hidrossanitário", "Água, esgoto, gás, piscina e tratamento", "#3FA9F5", "hidraulica", [
      m("predial", "Instalações hidrossanitárias", "Água fria e quente, esgoto e chuva: traça, dimensiona e confere.", [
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
          ["pluvial", "Águas pluviais", "Calhas, ralos e condutores", "conexao", HC("ap")]]]),
      m("gas", "Gás combustível", "Rede de GLP e gás natural.", [
        ["Gás",
          ["gas", "Gás combustível", "GLP e gás natural", "conexao", HC("ind")]]]),
      m("piscina", "Piscinas", "Casa de máquinas e rede da piscina.", [
        ["Piscina",
          ["piscina", "Piscinas", "Casa de máquinas e rede", "conexao", HC("pisc")]]]),
      m("tratamento", "Tratamento de água e esgoto", "Fossa, filtro, estação de esgoto e de água.", [
        ["Tratamento",
          ["tratamento", "Tratamento", "Fossa, filtro, ETE e ETA", "conexao", HC("tr")]]]),
      m("industrial", "Fluidos industriais", "Ar comprimido, vapor, água e óleo.", [
        ["Fluidos",
          ["industrial", "Fluidos industriais", "Ar, vapor, água e óleo", "conexao", HC("ind")]]])
    ]),
    d("incendio", "Prevenção de incêndio", "Extintores, hidrantes e chuveiros", "#FF8A80", "civil", [
      m("protecao", "Proteção contra incêndio", "Medidas exigidas, extintores, sinalização e conferência (regras de Minas Gerais).", [
        ["Projeto",
          ["painel", "Projeto Legal e Segurança", "Prefeitura, Bombeiro, acessibilidade e folhas num painel só", "proj-legal"],
          ["dados", "Dados de incêndio", "Ocupação, área e medidas exigidas", "inc-dados"],
          ["lancar", "Extintores, placas e luzes", "Lança num clique (regras de MG)", "inc-lancar"],
          ["auditar", "Auditar incêndio", "Confere o caminhamento e as medidas", "inc-auditar"],
          ["pranchas", "Folhas do Bombeiro", "Quadros, plantas com rota de fuga, memória e detalhes (IT 03 de Minas Gerais)", "inc-folhas"]]]),
      m("hidrantes", "Hidrantes e chuveiros", "Rede, bombas e reserva de incêndio.", [
        ["Combate",
          ["hidrantes", "Hidrantes e chuveiros", "Rede, bombas e reserva", "conexao", HC("inc")]]]),
      m("alarme", "Detecção e alarme", "Detectores, acionadores e central.", [
        ["Alarme",
          ["lancar", "Alarme de incêndio", "Lança acionadores, avisadores e central (IT 14 de Minas Gerais)", "inc-alarme"]]])
    ]),
    d("eletrica", "Elétrica", "Baixa tensão, subestação e aterramento", "#FFC93C", "eletrica", [
      m("predial", "Elétrica predial (baixa tensão)", "Pontos, circuitos, quadro, fiação em 3D e documentos.", [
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
        ["Força e quadros",
          ["alimentador", "Circuito e alimentador", "Cabo, disjuntor, queda de tensão e partida de motor", "ele-alim"],
          ["quadro-alim", "Quadro de cargas", "Vários alimentadores, equilíbrio de fases e geral", "ele-quadro-alim"],
          ["curto", "Curto-circuito do quadro", "Confere os circuitos já dimensionados no modelo", "ele-curto"],
          ["capacitor", "Fator de potência", "Banco de capacitores e ressonância", "ele-capacitor"]]]),
      m("media-alta", "Média tensão e subestação", "Subestação abaixadora e malha de aterramento, com 3D e memorial.", [
        ["Média tensão",
          ["subestacao", "Subestação", "Transformador, curtos e proteção 50/51", "ele-subestacao"],
          ["aterramento", "Malha de aterramento", "Tensões de toque e de passo", "ele-aterramento"]]]),
      m("spda", "SPDA", "Proteção contra raios (NBR 5419): captação, descidas, aterramento e triagem do risco, com 3D e memorial.", [
        ["Proteção contra raios",
          ["projeto", "SPDA", "Captação, descidas, aterramento e materiais", "ele-spda"],
          ["risco", "Análise de risco", "NBR 5419-2: risco, frequência de danos e proteção indicada", "ele-spda-risco"]]]),
      m("fotovoltaico", "Fotovoltaico", "Módulos, inversores e geração.", [
        ["Geração solar", ["projeto", "Projeto conectado à rede", "Potência pelo consumo, strings, fusíveis, DPS, cabos, geração, telhado e unifilar.", "ele-fv"]]]),
      m("cabeamento", "Cabeamento e automação", "Rede, racks, Wi-Fi e câmeras, com 3D e memorial. Comandos e automação ainda não incluídos.", [
        ["Dados e segurança", ["projeto", "Cabeamento estruturado", "Enlaces, caixas de cabo, switches, racks, PoE, câmeras, gravação e backbone.", "ele-cab"]]])
    ]),
    d("climatizacao", "Climatização (AVAC)", "Carga térmica, equipamentos e rede", "#4FD1C5", "hidraulica", [
      m("projeto", "Climatização", "Carga térmica, escolha do equipamento e rede frigorígena.", [
        ["Projeto",
          ["carga", "Carga térmica", "Por ambiente, com sol e pessoas", "conexao", '[data-clim="raiz"]'],
          ["equipamentos", "Escolha do equipamento", "Split, cassete, duto, VRF e chiller", "conexao", '[data-clim="raiz"]'],
          ["rede", "Rede frigorígena e dreno", "Linhas e caimento", "conexao", '[data-clim="raiz"]']]]),
      m("dutos", "Dutos e ventilação", "Renovação de ar, exaustão, coifas, rede de dutos e piso radiante, com 3D e memorial.", [
        ["Ventilação e dutos",
          ["renovacao", "Renovação de ar", "Ar externo por ambiente e CO2", "vent-renovacao"],
          ["exaustor-banheiro", "Exaustor de banheiro", "Banheiro sem janela: aparelho, duto e grelha", "exa-auto"],
          ["exaustao", "Exaustão mecânica", "Banheiros, vestiários e garagens", "vent-exaustao"],
          ["coifa", "Coifa de cozinha", "Cozinha profissional: vazão, duto e reposição", "vent-coifa"],
          ["rede-dutos", "Rede de dutos e ventilador", "Medidas, pressão e motor", "vent-dutos"]],
        ["Aquecimento",
          ["piso-radiante", "Piso radiante", "Circuitos de água, vazão e perda de carga", "vent-piso"]]]),
      m("conforto", "Energia e conforto", "Consumo do edifício, acústica e iluminação.")
    ]),
    d("infra", "Terraplenagem e infraestrutura", "Terreno, vias, redes e pontes", "#B79CFF", "infra", [
      m("terreno", "Terreno e terraplenagem", "Topografia, superfícies, volumes de corte e aterro e terreno pelo mapa.", [
        ["Terreno",
          ["topografia", "Topografia", "Terreno sólido", "p11-topo"],
          ["curvas-dxf", "Levantamento em DXF", "Curvas e pontos cotados viram terreno", "p11-dxf"],
          ["pontos", "Pontos do levantamento", "Pontos cotados em CSV ou TXT", "p11-csv"],
          ["landxml", "LandXML", "Importa e exporta superfícies", "inf-sup-xml"],
          ["superficies", "Superfícies", "Curvas e volumes de terra", "inf-sup-abrir"],
          ["mapa", "Terreno pelo mapa", "Relevo da localização", "inf-mapa-abrir"],
          ["plataforma", "Plataformas", "Corte e aterro", "p11-plataforma"],
          ["divisas", "Divisas", "Linhas do lote", "p11-divisa"],
          ["cercas", "Cercas", "Mourões e arame sobre o terreno", "p11-cerca"],
          ["entorno", "Entorno 3D", "Vizinhança no modelo", "inf-entorno-abrir"]],
        ["Terraplenagem",
          ["equipamentos", "Equipamentos e prazo", "Frota, fila simulada, prazo e custo, com 3D e memorial", "terra-equip"],
          ["aterro-mole", "Aterro sobre solo mole", "Recalque, drenos, ruptura e etapas, com 3D e memorial", "terra-aterro"]]]),
      m("vias", "Vias e loteamentos", "Traçado, greide, pavimento, sinalização, iluminação e lotes.", [
        ["Vias e lotes",
          ["curvas", "Eixo e curvas", "Traçado horizontal", "inf-curvas"],
          ["secao-tipo", "Seção-tipo da via", "Faixas, meio-fio, calçada e camadas", "inf-via-secao"],
          ["greide", "Perfil e greide", "Traçado vertical", "inf-greide"],
          ["corredor", "Corredor viário", "Seção ao longo do eixo", "inf-via-corredor"],
          ["intersecao", "Interseção", "Cruzamento em T ou cruz", "inf-via-intersecao"],
          ["pavimento", "Pavimentação", "Camadas e tráfego", "inf-pav-abrir"],
          ["sinalizacao", "Sinalização", "Placas e faixas", "inf-sinal-abrir"],
          ["iluminacao", "Iluminação pública", "Postes e níveis de luz", "inf-ilum-abrir"],
          ["loteamento", "Loteamento", "Quadras e lotes", "inf-lote-abrir"],
          ["planta-perfil", "Prancha planta-perfil", "Folhas do eixo", "inf-prancha"]]]),
      m("saneamento", "Saneamento e drenagem", "Redes de água e esgoto, drenagem, bueiros e tanques.", [
        ["Redes e água",
          ["agua", "Rede de água", "Pressões e diâmetros", "inf-rede-abrir"],
          ["esgoto", "Rede de esgoto", "Coleta por gravidade", "inf-esgoto-abrir"],
          ["drenagem", "Drenagem pluvial", "Sarjetas, bocas e galerias", "inf-dren-abrir"],
          ["bueiro", "Bueiros", "Hidrologia e peça", "inf-bueiro-abrir"],
          ["tanque", "Tanques escavados", "Volumes e revestimento", "inf-tanque-abrir"],
          ["chuva", "Simular chuva", "A água correndo no terreno", "inf-agua-abrir"],
          ["quimica", "Química e sedimento", "Qualidade da água", "inf-quim-abrir"]]]),
      m("pontes", "Pontes", "Cargas, armadura e sequência de montagem de pontes.", [
        ["Pontes",
          ["ponte", "Pontes", "Cargas, armadura e sequência", "inf-ponte-abrir"]]]),
      m("barragens", "Barragens", "Barragens de terra: vertedouro, borda livre, percolação, estabilidade e memorial.", [
        ["Barragens",
          ["terra", "Barragem de terra", "Cheia, onda, saturação, filtro, estabilidade, 3D e memorial", "barragem-terra"]]]),
      m("ferrovias", "Ferrovias e túneis", "Via permanente, curvas e trem; escavação e revestimento de túneis.", [
        ["Ferrovia",
          ["via", "Via ferroviária", "Superelevação, trem na rampa, trilho, dormente e lastro, 3D e memorial", "ferrovia-via"]],
        ["Túneis",
          ["tunel", "Túnel: suporte e revestimento", "Sistema Q ou convergência-confinamento, concreto projetado e tirantes", "tunel-ferradura"]]])
    ]),
    d("orcamento", "Orçamento e obra", "Quantidades, custo e prazo", "#57C28D", "completo", [
      m("orcamento", "Orçamento do modelo", "Quantidades do 3D, composições, preços, insumos e pedido de material.", [
        ["Orçamento",
          ["quantitativos", "Quantitativos do modelo", "Medidas direto do 3D", "qto"],
          ["orcamento", "Orçamento do modelo", "Composições e preços", "orc-modelo"],
          ["eap", "Gerar orçamento", "Estrutura de etapas", "eap"],
          ["insumos", "Insumos do modelo", "Materiais e mão de obra", "insumos-modelo"],
          ["requisitar", "Requisitar material", "Pedido a partir do modelo", "req-bim"]]]),
      m("planejamento", "Planejamento 4D a 7D", "A obra no tempo, curva S e operação.", [
        ["Prazo",
          ["4d", "Simulação 4D", "A obra crescendo no tempo", "quatro-d"],
          ["curva-s", "Curva S", "Previsto e realizado", "curva-s"],
          ["6d", "Ciclo de vida (6D/7D)", "Operação e manutenção", "seis-d"]]])
    ]),
    d("documentos", "Coordenação e entrega", "Interferências, pranchas e apresentação", "#3FB5E5", "completo", [
      m("coordenacao", "Coordenação", "Interferências entre disciplinas e reunião no modelo.", [
        ["Coordenação",
          ["interferencias", "Interferências", "Choques entre disciplinas", "clash"],
          ["reuniao", "Reunião no modelo", "Ao vivo com a equipe", "reuniao"],
          ["prancha-viva", "Prancha Viva", "Toque na folha e o 3D abre", "prancha-viva"]]]),
      m("pranchas", "Pranchas e arquivos", "Folhas, PDF em lote, DXF, IFC e conferência de requisitos.", [
        ["Entrega",
          ["pranchas", "Gerar pranchas", "Folhas automáticas", "gerar-pranchas"],
          ["folha", "Nova folha", "Folha à mão", "nova-folha"],
          ["pdf", "PDF em lote", "Todas as folhas", "pdf-lote"],
          ["dxf", "Exportar DXF", "Para CAD", "exportar-dxf"],
          ["ifc", "Exportar IFC", "Modelo aberto", "exportar-ifc"],
          ["ids", "Conferir requisitos (IDS)", "O modelo contra os requisitos do contratante", "conferir-ids"]]])
    ])
  ];

  /* ferramentas de um módulo, ou de todos os módulos de uma disciplina */
  function itens(x) {
    var l = [];
    if (x && x.modulos) x.modulos.forEach(function (md) { l = l.concat(itens(md)); });
    else arr(x && x.grupos).forEach(function (g) { l = l.concat(g.itens); });
    return l;
  }
  function todos() { var l = []; DISCIPLINAS.forEach(function (x) { l = l.concat(itens(x)); }); return l; }
  function modulos() { var l = []; DISCIPLINAS.forEach(function (x) { l = l.concat(x.modulos); }); return l; }
  function disciplina(id) { var r = null; DISCIPLINAS.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function modulo(id) { var r = null; modulos().forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function ferramenta(id) { var r = null; todos().forEach(function (t) { if (t.id === id) r = t; }); return r; }

  /* sem acento e em minúscula, para a busca achar "fundacao" em "Fundação" */
  var ACENTOS = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
  /* "-ões" vira "-ão": quem digita "fundacao" acha a disciplina Fundações */
  function limpo(s) { return String(s || "").toLowerCase().replace(/[áàâãéêíóôõúüç]/g, function (c) { return ACENTOS[c]; }).replace(/oes(?![a-z])/g, "ao"); }
  /* a busca olha o módulo inteiro: nome, o que entrega e as ferramentas de dentro */
  function bate(disc, md, busca) {
    var q = limpo(busca).replace(/^\s+|\s+$/g, "");
    if (!q) return true;
    var alvo = limpo(disc.nome + " " + md.nome + " " + md.entrega + " " + itens(md).map(function (t) { return t.nome + " " + t.desc; }).join(" "));
    return q.split(/\s+/).every(function (p) { return alvo.indexOf(p) >= 0; });
  }

  /* ---------------------------------------------------------------
   * O ESTADO DE UMA FERRAMENTA. A `porta` é o que o programa sabe:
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

  /* ---------------------------------------------------------------
   * O ESTADO DE UM MÓDULO, pelas ferramentas dele:
   *   breve       sem ferramenta: ainda não existe
   *   pronta      pelo menos uma ferramenta abre (as trancadas aparecem com "Licença" lá dentro)
   *   trancada    nenhuma abre e há o que liberar → oferta de `disc`
   *   oculta      "Mostrar só o que comprei" esconde tudo
   *   indisponivel as ferramentas estão atrás de prévia ou fora da fita desta versão
   * --------------------------------------------------------------- */
  function estadoModulo(md, porta) {
    var l = itens(md);
    if (!l.length) return { estado: "breve" };
    var sts = l.map(function (t) { return estado(t, porta); });
    var de = function (e) { return sts.filter(function (x) { return x.estado === e; }); };
    var prontas = de("pronta");
    if (prontas.length) {
      var dono = disciplina(md.disciplina), pref = dono ? dono.disc : "";
      var naPref = prontas.filter(function (x) { return x.disc === pref; });
      return { estado: "pronta", disc: naPref.length ? pref : prontas[0].disc };
    }
    if (de("trancada").length) return { estado: "trancada", disc: de("trancada")[0].disc };
    if (de("oculta").length === sts.length) return { estado: "oculta" };
    return { estado: "indisponivel" };
  }

  /* quantos módulos a disciplina tem e quantos abrem hoje (não depende de licença: é o que o programa tem) */
  function contar(disc) {
    var l = arr(disc && disc.modulos), prontos = l.filter(function (md) { return itens(md).length > 0; }).length;
    return { total: l.length, prontos: prontos, roteiro: l.length - prontos };
  }

  var NativMenu = { DISCIPLINAS: DISCIPLINAS, itens: itens, todos: todos, modulos: modulos, disciplina: disciplina, modulo: modulo,
    ferramenta: ferramenta, bate: bate, estado: estado, estadoModulo: estadoModulo, contar: contar };
  global.NativMenu = NativMenu;
  if (typeof module !== "undefined" && module.exports) module.exports = NativMenu;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
