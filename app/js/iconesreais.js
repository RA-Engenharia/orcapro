/* =====================================================================
 * iconesreais.js — ÍCONES REAIS DO NATIVBIM: qual arquivo mostra a peça de obra de verdade (pedido 266, 29/12/2026)
 *
 * No botão GRANDE da fita (32 px) o comando que CRIA UM OBJETO mostra a peça renderizada (bloco furado, joelho, extintor...); no botão
 * pequeno (16/24 px) continua o desenho do iconesbim.js, porque ali a foto vira borrão. Aqui mora só o mapa: chave do ícone -> arquivo.
 *   IconesReais.url("parede")          -> "img/icones-reais/parede.webp"     96 px, serve 32 px em tela 3x (e 48 px em 2x)
 *   IconesReais.url("parede", true)    -> "img/icones-reais/parede-g.webp"   320 px, para a dica do botão
 *   chave sem peça real                -> "" (quem chama fica com o desenho)
 * As imagens saem de tools/icones-reais/gerar.js (modelo, luz e recorte próprios; nada baixado). Peça nova = pecas-*.js + a chave aqui.
 * A mesma imagem serve ao tema claro e ao escuro: a borda e a sombra já vêm no arquivo.
 * ===================================================================== */
(function (global) {
  "use strict";
  var PASTA = "img/icones-reais/";
  /* chave (a do iconesbim.js) -> nome do arquivo e o que se vê, para o texto alternativo da dica */
  var PECAS = {
    parede: "Parede de bloco cerâmico com chapisco, reboco e pintura", porta: "Porta de madeira com batente e fechadura", janela: "Janela de correr de alumínio",
    telhado: "Telhado de telha cerâmica capa-canal sobre madeiramento", escada: "Escada de concreto", paginarPiso: "Porcelanato assentado sobre argamassa",
    guardaCorpo: "Guarda-corpo de inox e vidro", pilar: "Pilar de concreto com a armadura de espera", viga: "Viga de concreto com a armadura em corte",
    fundacao: "Sapata de concreto com arranque", laje: "Laje de vigota treliçada e lajota cerâmica", metViga: "Perfil I de aço com chapa parafusada",
    telha: "Telha metálica trapezoidal sobre terça", tubo: "Tubo de PVC marrom com luva", conexao: "Joelho de PVC marrom", tee: "Tê de PVC marrom",
    registro: "Registro de esfera com alavanca vermelha", aparelho: "Bacia sanitária com caixa acoplada", pia: "Cuba de louça com torneira", quadro: "Quadro de distribuição com disjuntores",
    tomada: "Tomada 2P+T padrão brasileiro", luminaria: "Luminária pendente acesa", extintor: "Extintor de incêndio", incendio: "Abrigo de hidrante com mangueira",
    /* alvenaria, arquitetura e cobertura */
    rodape: "Rodapé branco no encontro da parede com o piso", furo: "Furo na laje com a prumada passando", componente: "Poltrona", rampa: "Rampa de concreto com corrimão",
    escadaU: "Escada em U com patamar", forro: "Forro suspenso por tirantes na laje", calha: "Calha de chapa na beira do telhado, com o condutor", pluvial: "Tubo de queda de água pluvial com o ralo",
    tesoura: "Tesoura de madeira com chapas e parafusos", platibanda: "Platibanda com rufo à frente do telhado", estrutura: "Madeiramento do telhado: tesouras e terças",
    alvPecas: "Bloco estrutural e canaleta de concreto", graute: "Bloco grauteado com as barras", alvCinta: "Cinta de canaleta com armadura e graute",
    alvVergas: "Verga e contraverga no vão da parede", alvArrimo: "Arrimo de bloco com drenos", alvAssentada: "Alvenaria de bloco sendo assentada", wfQuadro: "Quadro de wood frame com chapa de OSB",
    sfParede: "Parede de steel frame com placa", demolir: "Parede de tijolo sendo demolida com marreta",
    /* fundação e concreto */
    fundBloco: "Bloco de coroamento sobre estacas", fundCorrida: "Sapata corrida sob a parede", fundBaldrame: "Viga baldrame entre dois blocos", fundTubulao: "Tubulão com base alargada no solo",
    fundEstaca: "Estacas cravadas no solo", fundRadier: "Radier de concreto com a tela aparente", concReservatorio: "Reservatório de concreto com água",
    concConsolo: "Consolo de concreto apoiando a viga", armadura: "Armadura de viga com estribos", sondagem: "Tripé de sondagem no terreno",
    /* metálica e içamento */
    metPilar: "Pilar de aço com placas", trelica: "Treliça de aço com chapas de nó", contraventamento: "Contraventamento em X entre pilares", placaBase: "Placa de base com chumbadores",
    parafuso: "Parafuso com porca e arruela", terca: "Terça de aço em perfil U enrijecido", chapaExt: "Ligação de viga em pilar com chapa parafusada", solda: "Cordão de solda com o eletrodo",
    enrijecedor: "Enrijecedores na alma da viga", chapa: "Chapa de aço furada", galpao: "Galpão de pórticos de aço", rolamento: "Viga de rolamento com ponte rolante",
    escadaMarinheiro: "Escada marinheiro com gaiola", escadaHelicoidal: "Escada helicoidal", andaime: "Andaime tubular com piso de prancha",
    plataformaMet: "Plataforma de aço com guarda-corpo e escada", pisoGrade: "Piso de grade de aço", tanqueV: "Tanque vertical de aço", rack: "Suporte de tubulações",
    guindaste: "Guindaste com a lança estendida", caminhao: "Caminhão carregado",
    /* madeira e marcenaria */
    pergolado: "Pergolado de madeira", deck: "Deck de madeira sobre barrotes", madEng: "Arcos de madeira laminada colada", inserirModulo: "Armário com portas e gavetas",
    chapasFitas: "Chapas de MDF e rolo de fita de borda", ferragens: "Dobradiça de aço com parafusos", serradas: "Pilha de madeira serrada",
    /* hidráulica, climatização e incêndio */
    componentesHid: "Caixa sifonada com a grelha", ralo: "Ralo de inox no piso", caixaInspecao: "Caixa de inspeção de concreto com tampa", caixaDagua: "Caixa d'água com tampa",
    registroGaveta: "Registro de gaveta com volante", chuveiro: "Chuveiro com registro", tanqueLavar: "Tanque de lavar com torneira", hidrometro: "Hidrômetro com conexões",
    bomba: "Bomba centrífuga com motor", torneira: "Torneira de bica alta", exaustor: "Exaustor axial", ventDutos: "Duto de ar com grelha", ventCoifa: "Coifa sobre o fogão",
    arCondicionado: "Ar-condicionado: evaporadora e condensadora", barrilete: "Barrilete com três registros", redeAgua: "Tubo de rede de água na vala com registro",
    redeEsgoto: "Rede de esgoto na vala com poço de visita", hidranteColuna: "Hidrante de coluna", detector: "Detector de fumaça no teto", placaSaida: "Placa de saída de emergência",
    alarme: "Acionador de alarme com sinalizador",
    /* elétrica, acabamento e acessibilidade */
    eletroduto: "Rolo de eletroduto corrugado com fios", eletrocalha: "Eletrocalha perfurada com cabos", caixaPassagem: "Caixa 4x2 com eletrodutos e fios", interruptor: "Interruptor de duas teclas",
    disjuntor: "Disjuntor bipolar", padraoEntrada: "Padrão de entrada com medidor", aterramento: "Haste de aterramento com conector", fotovoltaica: "Painel solar na estrutura",
    spda: "Captor e malha de para-raios na cobertura", subestacao: "Transformador", capacitor: "Banco de capacitores", cabeamento: "Cabo de rede com conector", aparelhosEle: "Chuveiro elétrico",
    fiacao: "Fios de cobre desencapados", revestimento: "Azulejo sendo assentado", sanca: "Sanca com luz indireta", lampadaEmb: "Luminária de embutir", marmCozinha: "Bancada de cozinha em granito",
    marmBanho: "Bancada de banheiro em mármore", acsBanheiro: "Sanitário acessível com barras de apoio",
    /* terreno e infraestrutura */
    terreno: "Terreno com curvas de nível", arvore: "Árvore", cerca: "Cerca de mourões com tela", corredor: "Rua com meio-fio e calçada", pavimentacao: "Camadas do pavimento",
    poste: "Poste de iluminação", placaVia: "Placa de sinalização viária", bueiro: "Bueiro tubular com alas", drenagem: "Boca de lobo com grelha", tanque: "Lagoa de detenção",
    contencao: "Muro de contenção de concreto", contMuro: "Muro de gabião", contCortina: "Cortina de estacas com tirantes", barragem: "Barragem de terra",
    ferrovia: "Via férrea com trilhos e dormentes", tunel: "Boca de túnel", ponte: "Ponte de concreto", terraEquip: "Escavadeira hidráulica"
  };
  /* chaves diferentes para a mesma peça (não gera arquivo repetido) */
  var IGUAIS = {
    sapata: "fundacao", acessorioTubo: "registroGaveta", hidrante: "incendio", piso: "paginarPiso", descida: "pluvial", acessos: "plataformaMet", mezanino: "plataformaMet", ligacao: "chapaExt",
    metDiagonal: "contraventamento", chapaCliques: "chapa", noTrelica: "trelica", alvEstrutural: "alvAssentada", concEscada: "escada", forroEstrutura: "forro", corrimao: "guardaCorpo", andaimeMulti: "andaime", skid: "bomba"
  };

  function tem(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function peca(chave) { var k = String(chave || ""); if (tem(IGUAIS, k)) k = IGUAIS[k]; return tem(PECAS, k) ? k : ""; }
  function url(chave, grande) { var k = peca(chave); return k ? PASTA + k + (grande ? "-g" : "") + ".webp" : ""; }
  function nome(chave) { var k = peca(chave); return k ? PECAS[k] : ""; }
  /* ⚠ COMANDO QUE USA O DESENHO DE UMA PEÇA MAS NÃO CRIA A PEÇA (calcula, confere, emite, edita): fica no desenho. Foto em botão que não põe
     nada no modelo promete o que o clique não faz. Regra pelo nome do comando + as exceções abaixo. */
  var ACAO = /-(calcular|calc|auditar|memorial|pranchas?|dxf|ifc|pdf|criterios|resultados|editar|quant|precos|orcamento|executivo|opcoes|dados|folhas|docs|ver|tipos|catalogo|biblio|config|lote|conferir|ocultar|sugerir|exemplo|verificar|limpar|apagar|normas)$/;
  var NAO_CRIA = { "demolir": 1, "ele-fiacao": 1, "ver-armadura": 1, "ele-capacitor": 1, "marc-serradas": 1, "marc-catalogo": 1, "marc-ferragens": 1, "mad-calc-abrir": 1, "alv-estrutural": 1, "terra-equip": 1, "icar-posicao": 1 };
  /* a chave da foto do comando, ou "" (fica com o desenho) */
  function doComando(nome, id) {
    var i = String(id || ""), I = global.IconesBim;
    if (tem(NAO_CRIA, i) || ACAO.test(i)) return "";
    return peca(I && I.desenhoDe ? I.desenhoDe(nome, i) : nome);
  }
  function lista() { var r = [], k; for (k in PECAS) if (tem(PECAS, k)) r.push(k); return r; }

  var API = { PASTA: PASTA, PECAS: PECAS, IGUAIS: IGUAIS, tem: function (c) { return !!peca(c); }, url: url, nome: nome, lista: lista, doComando: doComando };
  global.IconesReais = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : this);
