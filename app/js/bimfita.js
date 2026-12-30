/* =====================================================================
 * bimfita.js — ORGANIZAÇÃO DA INTERFACE DO BIM (18/10/2026)
 *
 * Pedido do Rogério: "Está ficando muito confuso onde a gente tem que achar
 * cada coisa. Deixa as principais ferramentas de modelagem visíveis, fáceis
 * de encontrar: cotar, tirar medida, selecionar o objeto."
 *
 * O que este arquivo faz, sem reescrever nenhuma ação que já existia:
 *
 *  1. BARRA DE ACESSO RÁPIDO na barra de título (vale em qualquer aba):
 *     Salvar, Modificar, Desfazer/Refazer, Medir (entre dois pontos / ao
 *     longo), Cota alinhada, Rótulo por categoria, Texto, Vista 3D padrão,
 *     Corte, Linhas finas, Fechar inativas, Alternar janelas. Configurável:
 *     o "▾" no fim adiciona/remove; o botão direito em qualquer comando da
 *     fita oferece "Adicionar à barra de acesso rápido". Gravada por aparelho
 *     (`orcapro:bim:acesso-rapido:v1`).
 *  2. ABA "MODIFICAR" logo depois do Arquivo: Selecionar, Área de
 *     transferência, Geometria, Modificar (as ferramentas do editor que
 *     moravam no fim da aba Arquitetura), Vista (ocultar/isolar temporário),
 *     Medir, Criar e a CAIXA DE SELEÇÃO (BX). Com algo selecionado ela vira
 *     "Modificar | Tubos" (ou Conexões, Aparelhos e peças, Paredes…) e ganha
 *     os painéis da categoria.
 *  3. ABA "VISTA" na ordem de trabalho: Gráficos, Apresentação, Criar,
 *     Composição de folha, Janelas — e depois Navegar, Exibir, Exportar.
 *     Planta e Corte (que estavam em Analisar) e Legenda (em Anotar) vão
 *     para Vista › Criar.
 *  4. A ORDEM DAS ABAS segue o fluxo de projeto (ORDEM, abaixo).
 *  5. DICA RICA em todo botão da fita e da barra rápida: nome, atalho, o
 *     que faz e o ícone grande.
 *
 * ⚠ SÓ NA FITA ORGANIZADA (BimRibbon.reorganizado()). A fita de sempre é o
 *   mapa ORIGINAL do js/bimribbon.js (ABAS_ORIG): mexer nela por dentro
 *   faria o `conferirLayout` achar ids que o layout não tem e RECUSAR a
 *   reorganização da próxima vez — a fita nova sumiria inteira.
 * ⚠ NADA DE COMANDO EM DOIS LUGARES: os comandos são MOVIDOS (o mesmo
 *   objeto, o mesmo id, a mesma ação registrada no BimCmd). Onde o desenho
 *   de referência repete de propósito (Medir e Cota alinhada também em
 *   Modificar; os da aba contextual), o botão é um ATALHO com id próprio
 *   (`fx-…`/`ctx-…`) que executa o comando original.
 * ⚠ NENHUM "EM BREVE" NA FITA (regra de 09/10/2026, P3 da junção 18/10/2026):
 *   todo botão daqui executa. O que ainda não dá para fazer com segurança
 *   (cortar geometria, espelhar por eixo, perfil de corte, caixa de escopo,
 *   justificar e desconectar o tubo, segmentar a marca de corte) NÃO está na
 *   fita: fica listado em EM_DESENVOLVIMENTO, que a tela de Atalhos (a ajuda
 *   do BIM, tecla ?) mostra como texto, com o que fazer hoje.
 * ⚠ SÓ COM A PRÉVIA `?previa=hidro` (P8 da junção, 18/10/2026: até o Rogério
 *   decidir): sem ela `registrar` e `antesDePintar` não fazem NADA e a fita é
 *   a do master 0a2e06d2 (prova: tools/e2e-hid-previa.js [4]).
 *
 * Ganchos: js/gestao.js (_bimCascaAcoes → BimFita.registrar(reg, G)),
 * js/bimshell.js (pintarFita → BimFita.antesDePintar()), js/bim.js
 * (BIM.caixaUids). Prova: tools/test-bimfita.js, tools/e2e-bim-fita-org.js.
 * Auditoria: docs/hidro/AUDITORIA-INTERFACE-BIM.md.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function str(v) { return v == null ? "" : String(v); }
  function esc(s) { return str(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function R() { return global.BimRibbon || null; }
  function SH() { return global.BimShell || null; }
  function CMD() { return global.BimCmd || null; }
  function B() { return global.BIM || null; }
  function SI() { return global.BimSelInst || null; }
  function doc() { return global.document || null; }
  function status(t) { try { var s = SH(); if (s && s.status) s.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function lsGet(k) { try { return global.localStorage ? global.localStorage.getItem(k) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { if (global.localStorage) { if (v == null) global.localStorage.removeItem(k); else global.localStorage.setItem(k, v); } } catch (e) {} }
  function ico(nome, tam, id) {
    tam = !tam || tam < 20 ? 16 : (tam > 28 ? 32 : 24);   /* só 16, 24 ou 32 (js/bimshell.js ico) */
    if (global.IconesBim && global.IconesBim.get) { var sb = global.IconesBim.get(nome, tam || 15, id); if (sb) return sb; }
    try { if (global.Icones && global.Icones.get) { var s = global.Icones.get(nome, tam || 15); if (s) return s; } } catch (e) {}
    var t = tam || 15;
    return '<svg viewBox="0 0 16 16" width="' + t + '" height="' + t + '" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
  }
  function G() { return global.Gestao || null; }
  /* P8: a fita organizada, a barra de acesso rápido e a aba contextual só com a prévia hidro */
  function hidro() { try { return !!(global.BimPrevia && global.BimPrevia.hidro && global.BimPrevia.hidro()); } catch (e) { return false; } }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function d3(a, b) { var x = b.x - a.x, y = b.y - a.y, z = b.z - a.z; return Math.sqrt(x * x + y * y + z * z); }
  function cp3(p) { return { x: p.x, y: p.y, z: p.z }; }
  var TOL_NO = 0.02;   /* hid:ok o mesmo TOL do js/biminst.js (2 cm: pontas mais perto que isto são o MESMO nó) — não é valor de norma */

  /* ---------------------------------------------------------------
   * A ORDEM DAS ABAS: Modificar logo depois do Arquivo (é a que mais se
   * usa), depois a modelagem por disciplina, documentação e análise.
   * Aba que não está aqui (módulo novo) entra antes do Gerenciar.
   * --------------------------------------------------------------- */
  /* ⚠ 23/10/2026: a ordem do FLUXO de trabalho do projeto — o que se modela primeiro vem primeiro: arquitetura, alvenaria,
     estrutura (concreto → aço, com o içamento colado nele → madeira), instalações, acabamentos, formas livres e terreno;
     depois o que vale para todos (anotar, vista, analisar, quantitativos, gerenciar). */
  /* ⚠ 12/12/2026 (rodada 7 do especialista de interface, pedido do Rogério): Arquitetura, Anotar e Vista DIVIDIDAS DE PROPÓSITO em
     duas abas cada — a aba nova vem logo depois da mãe (Arquitetura › Cobertura, Anotar › Detalhar, Vista › Folhas). */
  /* ⚠ 12/12/2026 (rodada 8, pedido do Rogério: "o nome do botão é importante; só-ícone é o ÚLTIMO recurso, não o normal a 1440"):
     a Vista ganhou a irmã EXIBIR (navegar, exibir, estilo — o que a referência põe na barra de controle da vista, não na fita) e a Vista
     ficou como a aba Vista da referência (Gráficos, Apresentação, Criar). Medido com tools/bim-fita-varredura-mais.js. */
  /* ⚠ 29/12/2026 (pedido 263, decisão do Rogério: "a gente tem que ter as coisas no mesmo lugar, para ficar didático"): a ordem que o projetista
     já conhece de cor — modelagem, sistemas, Inserir, Anotar, Analisar, Terreno; depois as abas que só nós temos; Vista e Gerenciar; e MODIFICAR É
     A ÚLTIMA: é ela que vira a aba verde "Modificar | Colocar Parede" ou "Modificar | Paredes", no fim da fileira. */
  var ORDEM = ["arquivo", "arquitetura", "estrutura", "metalica", "instalacoes", "eletrica", "inserir", "anotar", "detalhar", "analisar", "massa-terreno",
    "cobertura", "alvenaria", "acabamentos", "marcenaria", "volume", "infraestrutura", "icamento", "quantitativos", "vista", "exibir", "folhas", "gerenciar", "modificar"];

  /* um comando novo (o mesmo formato do js/bimribbon.js) */
  function c(id, rotulo, icone, dica, extra) {
    var o = { id: id, rotulo: rotulo, icone: icone, dica: dica };
    if (extra) for (var k in extra) if (extra.hasOwnProperty(k)) o[k] = extra[k];
    return o;
  }

  /* ---- os comandos que faltavam (fx-*) ---- */
  var FX = [
    /* Modificar › Selecionar */
    c("fx-modificar", "Modificar", "desSelecionarParedes", "Solta a ferramenta em uso e volta a selecionar: clique seleciona, Ctrl+clique soma, arrastar faz janela.", { grande: true }),
    c("fx-propriedades", "Propriedades", "ajustes", "Mostra ou esconde a janela Propriedades: com seleção, os parâmetros dela; sem seleção, os da vista."),
    c("fx-filtro-selecao", "Filtro", "categorias", "Filtro de seleção: com vários elementos selecionados, marque as categorias que ficam (ex.: só os tubos de uma janela que pegou paredes e louças)."),
    /* Área de transferência */
    c("fx-copiar-area", "Copiar", "copiar", "Copia os elementos selecionados para a área de transferência. Colar pede o ponto base e o destino."),
    c("fx-colar", "Colar", "importar", "Cola o que foi copiado: os elementos ficam selecionados e a ferramenta Copiar pede o ponto base e o destino — dá para colar várias vezes."),
    c("fx-colar-alinhado", "Colar alinhado", "niveis", "Cola o grupo copiado alinhado aos níveis escolhidos, na mesma posição em planta (crie o grupo antes: Modificar › Criar › Criar grupo)."),
    /* Modificar */
    c("fx-excluir", "Excluir", "lixeira", "Apaga os elementos selecionados (um Ctrl+Z desfaz tudo). Peça fixada não sai; parte de peça pronta pergunta antes; a peça do IFC importado fica oculta e marcada como removida (o arquivo não muda)."),
    /* Vista (temporário) */
    c("fx-ocultar", "Ocultar elemento", "olhoFechado", "Oculta temporariamente os selecionados nesta vista. Redefinir traz de volta."),
    c("fx-isolar", "Isolar elemento", "olho", "Isola temporariamente os selecionados: o resto do modelo some. Redefinir traz de volta."),
    c("fx-restaurar-temp", "Redefinir temporário", "ciclo", "Desfaz o ocultar/isolar temporário: tudo volta a aparecer."),
    c("fx-sobrepor", "Sobrepor gráficos", "paleta", "Sobrepor gráficos: na vista 2D abre Visibilidade/Gráficos (cor, pena e meio-tom por categoria e por filtro)."),
    /* Medir. ⚠ A Trena (Anotar › Medir › `medir`) e a Cota (Anotar › Cotas › `p7-cota-alinhada`) NÃO têm mais um irmão
       "Modificar › Medir" (`fx-medir`, `fx-cota`): eram dois botões para a mesma ação. A parte que o `fx-medir` tinha de
       diferente — medir na PLANTA, no corte e na elevação — foi para a própria Trena (`medirTrena`, ligada no `registrar`);
       o id antigo na barra de acesso rápido vira `medir` (QA_LEGADO). */
    /* FERRAMENTA NA MÃO (30/12/2026, js/ferramaoui.js): o painel mora em Gerenciar; enquanto se mede, a mesma escolha aparece na barrinha embaixo da vista */
    c("fx-mao", "Ferramentas\nna mão", "ajustes", "Escolhe qual ferramenta de obra aparece no cursor em cada comando, ou a seta normal. O ponto do clique e a conta não mudam."),
    c("fx-medir-longo", "Medir ao longo", "regua", "Mede ao longo de um caminho: na planta, corte ou elevação, cada clique soma um trecho (Backspace tira o último, Esc encerra); no 3D, soma o comprimento dos tubos selecionados."),
    /* Caixa de seleção (BX) */
    c("fx-caixa-selecao", "Caixa de\nseleção", "quadrado", "Isola os elementos selecionados na vista 3D com uma caixa de corte justa em volta deles. Selecione em qualquer vista (planta, corte ou 3D) e aperte BX. Para voltar, desligue a Caixa de corte (tecla C).", { grande: true }),
    /* Vista › Apresentação. ⚠ A ação "acabamento-ia" já estava registrada (js/gestao.js) e o botão só existia DENTRO do diálogo do
       Render — o console avisava "ação registrada para acabamento-ia, que não existe na fita" a cada abertura do BIM. Agora é um
       comando de verdade ao lado do Render por IA (o diálogo mostra o preço antes de gerar). Só na fita organizada: a fita de
       sempre (sem a prévia hidro) é a do master e não ganha botão. */
    c("acabamento-ia", "Acabamento\ncom IA", "pincel", "Testa acabamentos na imagem desta vista com IA: o preço aparece ANTES de gerar e o resultado vai para a galeria de renders. Ilustração, não projeto executivo.", { grande: true, requer: "modelo" }),
    /* Vista › Gráficos */
    c("fx-filtros", "Filtros", "categorias", "Filtros da vista: as regras de visibilidade e sobreposição por filtro, na Visibilidade/Gráficos da vista 2D ativa."),
    c("fx-linhas-finas", "Linhas finas", "desLinha", "Mostra todas as linhas das vistas 2D com a espessura mínima, para conferir detalhe sem o peso das penas. Não muda a impressão nem o PDF.", { tipo: "alterna" }),
    c("fx-linhas-ocultas-exibir", "Exibir linhas ocultas", "olho", "Mostra tracejadas, no {3D}, as arestas dos elementos selecionados que estão escondidas atrás de outros."),
    c("fx-linhas-ocultas-remover", "Remover linhas ocultas", "olhoFechado", "Tira o tracejado das linhas ocultas dos selecionados (sem seleção: de todos)."),
    /* Vista › Criar */
    c("fx-vista-3d", "Vista 3D", "vista3d", "Vista 3D padrão: volta para a vista {3D} e enquadra o modelo inteiro.", { grande: true }),
    /* Vista › Navegar: o 3D sumiu e não volta (23/10/2026, js/bim.js "O 3D NUNCA FICA PRESO VAZIO") */
    c("fx-recuperar-vista", "Recuperar\nvista 3D", "ciclo", "O 3D sumiu ou não volta? Desliga o que pode estar escondendo o modelo (caixa de corte, planta, corte, isolar/ocultar temporário, 4D), enquadra o modelo inteiro e, se a placa de vídeo descartou o desenho, cria o 3D de novo. Nada do modelo muda. Atalho: RV."),
    /* Vista › Composição de folha */
    c("fx-titulo-folha", "Título da vista", "nota", "Título da vista na folha (número, nome e escala debaixo do desenho): com uma vista posicionada selecionada, mostra ou esconde o dela; sem seleção, põe o título em todas as vistas da folha."),
    c("fx-carimbo", "Carimbo", "assinar", "Carimbo da folha: com uma folha aberta, os campos do carimbo (obra, prancha, escala, revisão, responsável) ficam em Propriedades. Sem folha, abre as Pranchas."),
    /* Vista › Janelas */
    c("fx-alternar-janelas", "Alternar\njanelas", "camadas", "Lista as vistas abertas ({3D}, plantas, cortes, folhas) para ir direto a uma.", { grande: true }),
    c("fx-fechar-inativas", "Fechar\ninativas", "fechar", "Fecha todas as vistas abertas menos a ativa (a {3D} principal fica).", { grande: true }),
    c("fx-guia-vistas", "Guia de\nvistas", "lista", "As vistas abertas em guias (uma de cada vez) — o contrário de Vistas lado a lado.", { grande: true }),
    /* TEMA DO DESENHO (29/12/2026, pedido 263): separado do ◐ da interface — troca SÓ o fundo da área de desenho; js/bimshell.js temaDesenho */
    c("fx-tema-desenho", "Tema da área\nde desenho", "tema", "Troca só o fundo da área de desenho entre claro e escuro, sem mexer no tema da interface. Fica guardado neste computador. A folha, o PDF e o DXF não mudam.", { grande: true, tipo: "alterna" }),
    c("fx-interface", "Interface do\nusuário", "ajustes", "Liga e desliga o Navegador de projeto, Propriedades e a barra de status; tamanho da interface, estilo clássico e painéis no padrão.", { grande: true, tipo: "menu", menu: ["tamanho-ui", "pele-revit", "paineis"] })
  ];

  /* ---- a aba contextual (ctx-*): só aparece com algo selecionado ---- */
  var CTX = [
    c("ctx-tipo", "Trocar\ntipo", "editar", "Troca o tipo do elemento selecionado (no tubo: o material; na peça: o tamanho) — em Propriedades, vale para toda a seleção (um Ctrl+Z).", { grande: true }),
    c("ctx-dn", "Diâmetro", "medir", "Diâmetro (DN) do tubo ou tamanho da peça, em Propriedades. O dimensionamento pela norma fica no painel Instalações.", { grande: true }),
    c("ctx-inclinacao", "Inclinação", "angulo", "Muda a inclinação dos trechos selecionados (%): a ponta final desce a partir da inicial e as pontas ligadas nela vão junto (um Ctrl+Z)."),
    c("ctx-isolamento", "Isolamento", "camadas", "Põe ou tira o isolamento dos trechos selecionados, quando o material tem as duas opções (cobre, duto de chapa)."),
    c("ctx-ajustar-caixa", "Ajustar caixa\nao tubo", "medir", "Caixa (gordura, inspeção, sifonada) + tubo selecionados (Ctrl+clique): a CAIXA desce pelo prolongador até a boca ficar na cota do tubo; o tubo não mexe (um Ctrl+Z). Atalho AJ."),
    /* TROCAR CONEXÃO POR CAIXA (pedido 273, js/hidcaixa90ui.js): o mesmo da aba Hidrossanitário, à mão com a área selecionada */
    c("ctx-trocar-caixa", "Conexão\npor caixa", "conexao", "Troca a conexão do esgoto (ou as que estão na área selecionada) por caixa de inspeção, de gordura, sifonada ou de areia: os tubos entram na caixa e a altura e o caimento são acertados, com a prévia antes (um Ctrl+Z desfaz).", { alias: "hid-trocar-caixa" }),
    /* LIGAR PONTAS SOLTAS (pedido 276, js/hidpontasui.js): as da seleção */
    c("ctx-ligar-pontas", "Ligar pontas\nsoltas", "conexao", "Liga as pontas soltas da seleção (marcadas em vermelho): estica o tubo, desce a caixa, põe o prolongador ou um desvio curto, sem mudar diâmetro nem caimento, com a prévia antes (um Ctrl+Z desfaz).", { alias: "hid-ligar-pontas" }),
    c("ctx-conectar", "Conectar a", "link", "Liga a ponta livre do 1º tubo selecionado ao 2º (Ctrl+clique): na ponta dele ou no meio, que é dividido no nó (um Ctrl+Z)."),
    c("ctx-conectar-altura", "Conectar\npela altura", "link", "Liga a ponta livre do 1º tubo ao 2º (Ctrl+clique) NA COTA DO 2º: desce/sobe na vertical e corre em L até ele (tê no meio; no esgoto, junção 45° a favor do escoamento e a declividade mínima), sem diagonal no ar — e recusa se as conexões não couberem (um Ctrl+Z)."),
    /* EDITAR TUBO (01/12/2026, js/hideditar.js + js/hideditarui.js): o painel "Editar" da aba do tubo — todos abrem a prévia do Traçar (Enter aplica, Esc cancela, um Ctrl+Z) */
    c("ctx-ed-dividir", "Dividir\ntubo", "regua", "Parte o tubo selecionado em dois, a uma distância da ponta, SEM luva (nenhuma conexão a mais). No botão direito sobre o tubo na planta, divide no ponto clicado. Atalho: DV."),
    c("ctx-ed-unir", "Unir\ntubos", "link", "Une dois tubos em linha (o 2º com Ctrl+clique; ou um tubo que encosta noutro) num só: mesmo sistema, DN e material, e nenhum tê, peça ou registro no nó. A luva do nó sai do orçamento. Atalho: UN."),
    c("ctx-ed-estender", "Estender\naté", "eixo", "A ponta solta do 1º tubo selecionado cresce na própria direção até o eixo do 2º (Ctrl+clique) e liga: tê na água, junção de 45° no esgoto (com a declividade). Recusa dizendo a cota ou o ângulo que não fecha. Atalho: ET."),
    c("ctx-ed-desvio", "Desvio\n45°", "angulo", "No tubo deitado: 45° + reta paralela + 45° (4 joelhos de 45°). Abre a janela com lado A, lado B, por cima e por baixo à vista, as duas medidas para digitar e a prévia na hora; o que não dá aparece apagado com o motivo. Lateral em qualquer sistema (o esgoto mantém a declividade pelo caminho mais longo); por cima ou por baixo só na água. Enter aplica, um Ctrl+Z desfaz. Atalho: DS."),
    c("ctx-ed-alinhar", "Alinhar\ncota", "camadas", "Põe os tubos de água selecionados na cota do ÚLTIMO selecionado (Ctrl+clique), pelo eixo, topo ou fundo (Tab). As verticais ligadas esticam ou encolhem. O esgoto fica de fora: a cota vem da declividade. Atalho: AT."),
    c("ctx-ed-unirconexao", "Unir à\nconexão", "link", "Unir à conexão: clique no que fica ESTÁTICO — caixa, ralo, conexão (joelho, tê, junção) ou aparelho, do traçado ou de família — e depois no TUBO. Ele vem até o ponto de ligação livre mais perto, mantendo a inclinação que tinha. Sem nada ligado e sem mexer na inclinação de outros tubos: faz direto. Com tubos ligados (ou se mexer na inclinação de algum): pergunta A mover tudo junto (cada trecho mantém a inclinação; o que sai de ponto fixo só ganha inclinação e é nomeado) ou B ajustar só o tubo (a inclinação dele muda e é dita). Caixa de família precisa ter prolongador para descer. Um Ctrl+Z desfaz tudo. Esc cancela. Atalho: UB."),
    c("ctx-ed-inspecao", "Ponto de\ninspeção", "buscar", "Põe o tê de inspeção do catálogo no tubo de esgoto deitado (NBR 8160) — só onde a peça existe (DN 75, 100 e 150). Entra no orçamento. Atalho: TS."),
    c("ctx-desconexoes", "Mostrar\ndesconexões", "alerta", "Mostra as pontas livres da rede (o mesmo de Instalações › Sistemas).", { grande: true, alias: "desconexoes" }),
    c("ctx-inspetor", "Inspetor de\nsistema", "buscar", "Confere o sistema da seleção: inclinação mínima, desconexões, diâmetros e o que falta (o mesmo de Instalações › Verificar sistemas).", { grande: true, alias: "verificar-sistemas" }),
    c("ctx-cotar-tubo", "Cotar\ntubo", "regua", "Cota o tubo selecionado (diâmetro, inclinação e comprimento) — o mesmo de Instalações › Rede.", { grande: true, alias: "cota" }),
    c("ctx-girar90", "Girar\n90°", "ciclo", "Gira 90° a peça solta selecionada em volta do centro dela (piscina, casa de máquinas, móvel, equipamento). Atalho: Espaço. Um Ctrl+Z desfaz.", { grande: true }),
    c("ctx-sel-tipo", "Selecionar\ndo tipo", "lista", "Seleciona no projeto todos os elementos do mesmo tipo do selecionado.", { grande: true }),
    /* SELECIONAR A REDE (F1 do hidro, 01/12/2026): js/hidselrede.js (motor) + js/hidselredeui.js (tela); atalhos de duas letras ST e SS */
    c("ctx-sel-trecho", "Selecionar\ntrecho", "link", "Seleciona o trecho do tubo: todos os tubos e conexões encadeados até a próxima ramificação (tê, junção), caixa, aparelho, registro ou ponta solta — joelho e luva não param. Atalho: ST. Tab no tubo selecionado amplia: trecho → sistema → tubo.", { grande: true }),
    c("ctx-sel-sistema", "Selecionar\nsistema", "categorias", "Seleciona o sistema inteiro ligado ao tubo (AF-1, ES-2…): os tubos, as conexões, os registros e as caixas dele. Atalho: SS.", { grande: true }),
    c("ctx-sel-dn", "Selecionar\nmesmo DN", "lista", "Seleciona no projeto todos os tubos do mesmo sistema e do mesmo diâmetro (DN) do tubo selecionado. Na vista: botão direito › Selecionar todas as instâncias › Do mesmo sistema e DN.", { grande: true }),
    c("ctx-isolar-sistema", "Isolar\nsistema", "olho", "Seleciona o sistema do tubo e isola na vista (temporário): o resto do modelo some. Mostrar todos (Restaurar visibilidade temporária) traz de volta.", { grande: true }),
    c("ctx-trocar-sistema", "Trocar\nsistema", "ciclo", "Troca o sistema dos tubos selecionados (água fria ↔ água quente; esgoto ↔ pluvial ↔ ventilação) num lote só: mostra antes o material que muda e, no esgoto e no pluvial, os tubos abaixo da declividade mínima. Se a seleção é só parte da rede, oferece trocar a rede inteira.", { grande: true }),
    c("ctx-nome-prumada", "Nome da\nprumada", "nota", "Dá nome à prumada (tubo vertical): AF-1, TQ-2, TV-1, AP-1… ou o nome que você quiser (Coluna Cozinha). O nome vale na planta, no isométrico, no esquema vertical e nas pranchas; vazio volta ao automático. Um Ctrl+Z desfaz.", { grande: true }),
    /* COPIAR PARA PAVIMENTOS (rodada 2 do Hidro, frente 3, 02/12/2026): js/hidpavimentos.js (motor) + js/hidpavimentosui.js (tela) */
    c("ctx-hid-pavimentos", "Copiar para\npavimentos", "copiar", "Copia os tubos, conexões, registros e louças selecionados para outros pavimentos do projeto, num gesto só: a cota de cada cópia acompanha o nível de destino, o ramal liga na prumada que já passa em cada pavimento e o que não ligar vira aviso (\"ponta solta a 12 cm da TQ-1\"). A prumada que já passa não é duplicada. Um Ctrl+Z desfaz todos os pavimentos.", { grande: true }),
    /* ATRIBUIR PAVIMENTO (rodada 3 do Hidro, 02/12/2026): grava o pavimento da peça sem mover nada (js/hidpavimentos.js opsAtribuir + js/hidpavimentosui.js) */
    c("ctx-hid-atribuir-pav", "Atribuir\npavimento", "niveis", "Marca os tubos, conexões, peças e louças selecionados como parte de um pavimento do projeto, SEM mover nada: só o pavimento a que cada peça pertence é gravado (a cópia para outro pavimento usa essa marca como origem). As peças criadas numa planta já nascem com o pavimento dela. Um Ctrl+Z desfaz.", { grande: true }),
    c("ctx-andaime-pranchas", "Pranchas\nexecutivas", "grade", "Gera o jogo completo de pranchas (AND-01..05, A1) do andaime selecionado: PDF para imprimir e DXF com o carimbo RA. Só vale para uma peça de andaime.", { grande: true }),
    c("ctx-sel-cat", "Selecionar\na categoria", "categorias", "Seleciona no projeto todos os elementos da mesma categoria do selecionado.", { grande: true })
  ];

  /* EM DESENVOLVIMENTO (P3 da junção, 18/10/2026 — regra de 09/10: nenhum botão sem função): o que a organização
     previa e ainda NÃO dá para fazer com segurança. Não vira botão: a tela de Atalhos (js/bimatalhos.js, tecla ?)
     lista como texto, com o que já dá para fazer no lugar. */
  var EM_DESENVOLVIMENTO = [
    { id: "fx-cortar-geometria", nome: "Cortar geometria (um elemento recorta o outro)", hoje: "Para volumes: Modelar volume › Subtrair corta um pelo outro; para o shaft: Arquitetura › Furo na laje." },
    { id: "fx-espelhar-eixo", nome: "Espelhar por eixo (escolhendo um eixo existente)", hoje: "Espelhar (MM) pela linha de dois cliques: com o snap, clique em cima do eixo que já existe." },
    { id: "fx-perfil-corte", nome: "Perfil de corte (a forma do corte só nesta vista)", hoje: "A hachura e a pena do corte se mudam em Vista › Gráficos › Estilos de objeto." },
    { id: "fx-caixa-escopo", nome: "Caixa de escopo (limitar níveis, eixos e vistas por uma caixa nomeada)", hoje: "Para limitar o 3D: Caixa de corte (tecla C) ou Caixa de seleção (BX)." },
    { id: "ctx-justificar", nome: "Justificar o tubo (geratriz de cima, de baixo ou eixo)", hoje: "O tubo é traçado pelo eixo; para encostar a geratriz use Alinhar (AL)." },
    { id: "ctx-desconectar", nome: "Desconectar o tubo do que está ligado nele", hoje: "Apague o trecho (Delete) ou mova a ponta; Mostrar desconexões lista as pontas livres." },
    { id: "mc-segmentar", nome: "Corte com degrau (segmentar a marca de corte)", hoje: "Faça dois cortes e posicione cada um no trecho que interessa." }
  ];
  /* nada mais é "em breve" aqui; o mapa fica (vazio) para quem lê BimFita.ALTERNATIVA */
  var ALTERNATIVA = {};


  /* ===================================================================
   * A ORGANIZAÇÃO DIDÁTICA DA FITA (23/10/2026)
   *
   * Pedido do Rogério: "tira qualquer botão duplicado; organiza as ferramentas do modo mais didático possível, com
   * itens e subitens de acordo com a disciplina, para deixar a interface mais intuitiva."
   *
   * ORG é a ÚNICA fonte de "em que aba e em que painel mora cada comando", na ORDEM DO FLUXO de trabalho de cada
   * disciplina (Arquitetura: construir → circulação → cobertura → esquadrias → mobiliário → ambientes; Instalações:
   * hidro → elétrica → verificar; Vista: navegar → exibir → gráficos → criar vistas → janelas → apresentar → folhas →
   * exportar). Os comandos são MOVIDOS (o mesmo objeto, o mesmo id, a mesma ação registrada no BimCmd): nenhum some.
   *   · `ids` aceita, no lugar de um id, um SUBMENU: { grupo, rotulo, icone, dica, disc, itens: [ids] } — o botão abre
   *     um menu suspenso com as variantes (quando o painel ficaria cheio de botões que são variações do mesmo trabalho);
   *   · o que chegar à fita e NÃO estiver aqui cai no painel "Mais" da aba — o teste reprova (tools/test-bimfita.js,
   *     tools/e2e-bim-ferramentas-org.js): comando novo precisa de endereço.
   * ⚠ Mexeu aqui? Rode `node tools/bim-fita-inventario.js` (antes/depois) e as e2e que clicam na fita pela aba
   *   (e2e-bim-fita-org, e2e-bim-p1, e2e-bim-p10…): elas encontram o botão pela ABA + id.
   * =================================================================== */
  /* ⚠ 29/12/2026 (pedido 263): a aba Modificar em GRADE de ícones (TAM_MODIFICAR, mais abaixo): 24 px em duas fileiras no que se usa a toda hora,
     16 px em três fileiras no resto. O primeiro painel é o mesmo de TODA aba (só o Modificar); é por ele que `organizado()` reconhece a fita. */
  var ABA_MODIFICAR = [
    { nome: "Selecionar", ids: ["fx-modificar"] },
    { nome: "Propriedades", ids: ["fx-propriedades", "fx-filtro-selecao", "fx-caixa-selecao"] },
    { nome: "Área de transferência", ids: ["fx-colar", "fx-copiar-area", "fx-colar-alinhado"] },
    { nome: "Geometria", ids: ["unir-geometria", "desunir-geometria", "juntas-parede", "fechar-cantos", "alternar-uniao", "converter-ifc", "demolir"] },
    { nome: "Modificar", ids: ["alinhar", "mover-preciso", "deslocamento", "copiar", "espelhar", "girar", "aparar-canto", "aparar-varios",
      "dividir-elemento", "matriz", "escala", "fixar", "desafixar", "fx-excluir", "elevar", "apoiar", "snaps-editor"] },
    { nome: "Vista", ids: ["fx-ocultar", "fx-isolar", "fx-restaurar-temp", "fx-sobrepor"] },
    { nome: "Criar", ids: ["criar-similar", "criar-grupo", "editar-grupo", "desagrupar", "colar-niveis"] }
  ];
  /* ⚠ Explodida é o PRIMEIRO painel da Vista (03/11/2026): a faixa tem ~4.400 px e o painel, no meio, ficava fora da tela, rolado. */
  /* ⚠ RODADA 8 (12/12/2026): a VISTA É A ABA VISTA DE REFERÊNCIA — Gráficos · Apresentação · Criar (plantas, cortes, elevações). Navegar,
     Exibir, Estilo e a Explodida foram para a aba EXIBIR (logo depois); Tabelas e legenda para Quantitativos (é levantamento).
     A 1440 px a Vista tinha 5 painéis só com o ícone em todas as 8 disciplinas (2.704 px de faixa num lugar de 1.440). */
  var ABA_EXIBIR = [
    /* ⚠ Explodida é o PRIMEIRO painel (03/11/2026: no meio da faixa ele ficava fora da tela) — agora da aba Exibir */
    { nome: "Explodida", ids: ["explodir", "explodir-montar", "cotas-vivas"] },
    { nome: "Navegar", ids: ["home", "zoom-janela", "zoom-anterior", "fx-recuperar-vista", "orbita", "voo", "mesa", "imersivo", "vistas", "atalhos", "travar-vista"] },
    { nome: "Exibir", ids: ["visibilidade", "pavimentos", "disciplinas", "sistemas", "conjuntos", "cores-categoria", "cores-categoria-paleta", "foco-categorias", "cotas-ocultar", "ambientes-3d", "alv-ver"] },
    { nome: "Estilo e projeção", ids: ["estilo", "ceu", "materiais", "ultra", "ortogonal", "grade", "contorno-linhas", "caixa-corte"] }
  ];
  var ABA_VISTA = [
    { nome: "Gráficos da vista", ids: ["visual-pronto", "modelos-vista", "vg-vista", "fx-filtros", "fx-linhas-finas", "fx-linhas-ocultas-exibir", "fx-linhas-ocultas-remover",
      "estilos-objeto", "vista-ocultos", "vista-recortar", "vista-regiao"] },
    { nome: "Apresentação", ids: ["cena", "unreal", "render-fisico", "render-ia", "acabamento-ia", "galeria-ia", "apresentar-reforma"] },
    { nome: "Plantas e cortes", ids: ["fx-vista-3d", "planta-2d", "planta-nova", "planta-forro", "planta-estrutural", "corte-2d", "chamada-detalhe", "chamada-circular"] },
    { nome: "Elevações e outras vistas", ids: ["elevacao-vista", "elevacao-interior", "vista-desenho", "duplicar-vista", "salvar-vista-3d"] },
    /* 29/12/2026 (pedido 263): as Janelas voltaram da Folhas para o fim da Vista, o lugar em que todo projetista procura; com o tema da área de desenho */
    { nome: "Janelas", ids: ["fx-alternar-janelas", "fx-fechar-inativas", "fx-guia-vistas", "lado-a-lado", "fx-tema-desenho", "fx-interface", "nova-vista", "max-3d", "janela-3d", "navegador-org"] }
  ];
  /* ⚠ 12/12/2026 — a Vista DIVIDIDA DE PROPÓSITO (pedido do Rogério: "cada aba cabe a 1440 px sem Mais painéis"). Eram 14 painéis e
     ~5.000 px de faixa: a 1440 px onze iam para o "Mais painéis". Fica na Vista o que se faz NA vista (navegar, exibir, gráficos, criar
     vistas e tabelas — o View › Create do Revit); vai para FOLHAS o que monta e entrega o desenho (folhas, desenho na folha, exportar,
     apresentação) e as janelas, como o fim da aba View da referência (Sheet Composition · Windows). Nenhum id, ação ou atalho mudou. */
  /* rodada 8: ficam a composição da folha, o Exportar e as Janelas (Revit: Sheet Composition · Windows); o Desenho na folha foi para
     Detalhar (é desenho 2D, junto da linha de detalhe e da nuvem), a Apresentação para a Vista e o Wood Frame para a Alvenaria */
  var ABA_FOLHAS = [
    { nome: "Folhas", ids: ["nova-folha", "duplicar-folha", "excluir-folha", "posicionar-vista", "fx-titulo-folha", "fx-carimbo", "gerar-pranchas", "revisoes-folha", "lista-folhas", "lista-vistas", "construir-demolir", "tabela-demolicao", "tabela-cobertura", "tabela-construcao", "tabela-esquadrias", "prancha-viva"] },
    { nome: "Exportar", ids: ["exportar-dxf", "exportar-cad", "exportar-dwg", "pdf-lote", "plotar", "pdf-folha"] }
  ];
  /* na Vista os botões são pequenos (3 por coluna): são ~60 comandos — fora estes, que são o que mais se usa */
  var GRANDES_VISTA = { "visual-pronto": 1, "modelos-vista": 1, "vg-vista": 1, "render-fisico": 1, "cena": 1, "apresentar-reforma": 1, "fx-vista-3d": 1, "corte-2d": 1, "planta-2d": 1, "chamada-detalhe": 1,
    "nova-folha": 1, "posicionar-vista": 1, "fx-alternar-janelas": 1, "fx-fechar-inativas": 1, "fx-guia-vistas": 1, "lado-a-lado": 1, "fx-interface": 1, "fx-tema-desenho": 1,
    "home": 1, "orbita": 1, "voo": 1, "gerar-pranchas": 1, "estilo": 1 };

  var ABA_ARQUITETURA = [
    /* 29/12/2026 (pedido 263): Porta, Janela, Cobertura e Forro voltaram para Construir (estavam em Esquadrias, Cobertura e Acabamentos) e ele abre a aba,
       com um botão grande por peça. O que o programa faz SOZINHO tem painel próprio, Automação, no fim (FIXOS_ORG: nunca vai para o "Mais painéis"). */
    { nome: "Construir", ids: ["parede", "porta", "janela", "componente", "cobertura", "forro", "piso", "rodape"] },
    { nome: "Circulação", ids: ["guarda-corpo", "rampa", "escada", "escada-u", "esc-folhas"] },
    { nome: "Modelo", ids: ["tipos-parede", "editar-tipo", "combinar"] },
    { nome: "Ambiente e área", ids: ["ambiente", "separador-ambiente", "identificador-ambiente", "esquema-cores"] },
    { nome: "Abertura", ids: ["abertura-parede", "furo-laje"] },
    { nome: "Referência", ids: ["niveis", "eixo", "nivel-atual"] },
    { nome: "Plano de trabalho", ids: ["plano-trabalho"] },
    { nome: "Automação", ids: ["modelar-ia", "gerar-ambientes", "esq-auto", "esq-auditar", "esq-criterios", "esc-auto"] }
  ];
  var GRANDES_ARQUITETURA = { "parede": 1, "porta": 1, "janela": 1, "componente": 1, "cobertura": 1, "forro": 1, "piso": 1, "guarda-corpo": 1, "rampa": 1, "escada": 1,
    "ambiente": 1, "furo-laje": 1, "plano-trabalho": 1, "modelar-ia": 1 };
  /* ⚠ 12/12/2026 — a Arquitetura DIVIDIDA DE PROPÓSITO (pedido do Rogério): 16 painéis, ~4.000 px; a 1440 px dez iam para o "Mais
     painéis". A COBERTURA (telhado, estrutura e telhas, calhas e pluvial, forro e o contorno ligado às paredes) vira aba própria — é um
     trabalho à parte, de uma vez, depois das paredes. Nenhum id, ação ou atalho mudou; a disciplina de cada comando é a de sempre. */
  var ABA_COBERTURA = [
    { nome: "Cobertura", ids: ["telhado-modelo", "telhado-borda", "telhado-unir"] },
    /* rodada 5 (11/12/2026): os telhados que se lançam sozinhos e o contorno ligado às paredes (js/bimp3ui.js, bimtelhadoparamui.js,
       madcoberturaui.js, bimcontornoui.js) chegavam depois da organização e caíam num painel chamado só "Mais" */
    { nome: "Estrutura e telhas", ids: ["cob-estrutura", "cob-telha", "cob-platibanda", "cob-quant"] },
    { nome: "Calhas e pluvial", ids: ["cob-calha", "cob-calha-calc", "cob-pluvial", "cob-descida"] },
    /* rodada 8: o Forro (forro, sanca, estrutura do forro, luminárias embutidas) foi para Acabamentos — é o teto pronto, não o telhado */
    { nome: "Contorno", ids: ["editar-contorno", "ajustar-paredes", "ajustar-tudo-paredes"] },
    { nome: "Automação", ids: ["telhado-auto", "telhado-ambientes", "telhado-param", "mad-cob"] }
  ];
  var ABA_ALVENARIA = [
    { nome: "Paginação", ids: ["elevacoes", "alvenaria-assentada"] },
    /* 26/12/2026: o assunto estrutural num painel só (js/alvmodulo.js) */
    { nome: "Alvenaria estrutural", ids: ["alv-pecas", "graute", "alv-vergas", "alv-cinta", "alv-estrutural", "alv-arrimo", "alv-caderno"] },
    { nome: "Blocok", ids: ["blocok", "blocok-exec", "blocok-pecas", "blocok-docs"] },
    /* rodada 8 (12/12/2026): o Wood Frame (js/woodframeui.js) é sistema de VEDAÇÃO, como a alvenaria e o Blocok — saiu da Folhas, que
       a 1440 px tinha 5 painéis só com o ícone */
    { nome: "Wood Frame", ids: ["wf-quadro", "wf-aplicar", "wf-memorial", "wf-pranchas", "wf-pranchas-dxf"] },
    /* 27/12/2026: parede de perfis leves (js/steelframeui.js) */
    { nome: "Steel Frame", ids: ["sf-parede"] },
    { nome: "Automação", ids: ["paginar-alvenaria", "conferir-modulacao"] }
  ];
  /* ⚠ RODADA 5 DO ESPECIALISTA DE INTERFACE (11/12/2026): 12 comandos do concreto (js/concui.js, js/concvisual.js) chegavam
     depois da organização e caíam no painel "Mais" — que ia inteiro para o "Mais painéis" com ~540 px vazios na faixa.
     Agora cada um tem endereço, na ordem do trabalho: lançar → pré-lançar → calcular → ver o resultado no 3D → documentar.
     Só os principais ficam grandes (GRANDES_ESTRUTURA); o resto empilha 3 por coluna e a aba cabe inteira a 1440 px.
     Nenhum id, ação ou atalho mudou: os comandos só mudaram de painel. */
  var ABA_ESTRUTURA = [
    { nome: "Elementos", ids: ["pilar", "viga", "trelica"] },
    /* 29/12/2026 (pedido 263): 16 comandos de fundação e concreto chegaram depois da última organização e caíam no painel "Mais" */
    { nome: "Fundação", ids: ["fundacao", "fund-sapata", "fund-bloco", "fund-corrida", "fund-baldrame", "fund-radier", "fund-tubulao", "fund-estaca", "fund-recalque", "sondagem"] },
    { nome: "Concreto armado", ids: ["conc-escada", "conc-reservatorio", "conc-consolo", "conc-puncao", "conc-gamaz", "conc-protendido"] },
    { nome: "Armadura", ids: ["nativ-armaduras", "conc-ferros", "ver-armadura"] },
    { nome: "Cálculo e critérios", ids: ["conc-calcular", "conc-memorial", "conc-criterios", "conc-opc"] },
    { nome: "Ver no 3D", ids: ["conc-ocultar", "conc-sim-def", "conc-sim-diag", "conc-sim-util", "conc-sim-laje", "conc-sim-limpar"] },
    { nome: "Projeto estrutural", ids: ["estrutural", "conc-vista", "conc-pranchas", "detalhe-peca"] },
    { nome: "Automação", ids: ["conc-sugerir", "conc-prelancar", "conc-auditar", "conc-quant", "conc-ifc"] }
  ];
  var GRANDES_ESTRUTURA = { "pilar": 1, "viga": 1, "trelica": 1, "fundacao": 1, "nativ-armaduras": 1, "conc-sugerir": 1, "conc-prelancar": 1, "conc-calcular": 1, "estrutural": 1 };
  var ABA_ACABAMENTOS = [
    /* 24/12/2026: a aba das bolas (js/bimrevestui.js) e o Pintar abrem a fila: revestir a parede pronta é o que mais se faz aqui */
    { nome: "Pintar e revestir", ids: ["revestimentos", "pintar-face", "dividir-face", "remover-pintura"] },
    { nome: "Camadas e padrões", ids: ["parede-cebola", "presets-acabamento", "aplicar-ambiente"] },
    { nome: "Piso e revestimento", ids: ["paginar-piso", "paginar-parede", "pranchas-paginacao", "rodape-acab"] },
    /* rodada 8 (12/12/2026): o interior pronto mora aqui — o teto (Forro, saiu da Cobertura), os móveis (Mobiliário) e as bancadas de
       pedra (Marmoraria), as duas da Arquitetura. Nenhum id, ação ou atalho mudou. */
    { nome: "Forro", ids: ["cob-sanca", "cob-forro-estrutura", "cob-luminarias"] },
    { nome: "Marmoraria", ids: ["marm-ambiente", "marm-banho", "marm-cozinha", "marm-executivo", "marm-precos", "marm-orcamento"] },
    { nome: "Automação", ids: ["mob-auto", "mob-opcoes", "mob-auditar"] }
  ];
  var ABA_INSTALACOES = [
    /* 25/12/2026: "Instalações do IFC" veio para a coluna do "Tubos do DWG" (as duas trazem rede de fora): sozinha no Projeto inteligente abria uma coluna de ~130 px */
    /* 30/12/2026: eram 16 comandos num painel só, chamado como a própria aba; a 1366 px ele ocupava meia fita e a Automação perdia os nomes.
       Três painéis pelo que se faz: pôr peça, ligar/corrigir o que está posto e trazer rede de fora. Nenhum id mudou. */
    { nome: "Modelar", ids: ["componentes", "tubo", "conexao", "aparelho", "acessorio-tubo", "hid-parede", "linha-ref", "hid-perfil"] },
    { nome: "Ligar e corrigir", ids: ["hid-ligar-selecao", "hid-religar", "hid-ligar-pontas", "hid-desvio45", "hid-trocar-caixa", "loucas-presas", "hid-apagar-caminho", "hid-apagar-tracado"] },
    { nome: "Importar", ids: ["hid-cad-tubo", "ifc-instalacoes-hid"] },
    /* rodada 5: "Traçar neste ambiente" e "Traçar o projeto todo" (js/hidkitui.js) já se diziam deste painel e caíam no "Mais" */
    /* rodada 6 (11/12/2026): o "Auditar ambientes" é VERIFICAÇÃO e foi para o Verificar e documentar — sozinho numa coluna aqui ele
       alargava o painel em ~140 px e, a 1440 px, o Verificar e documentar ia inteiro para o "Mais painéis" */
    { nome: "Rede de tubos", ids: ["cota", { grupo: "gm-cota-rede", rotulo: "Cotar a\nrede", icone: "regua", disc: "hidraulica", grande: true,
        dica: "Cota e numera a rede de uma vez: os trechos iguais ao último tocado, a rede inteira à vista, a numeração R01-T001…, a planilha por ramal e a limpeza das cotas.",
        itens: ["cota-iguais", "cota-todas", "cota-numerar", "cota-planilha", "cota-limpar"] },
      /* ETIQUETAS DE TUBO (F4 da noite de 01/12/2026, js/hidetiquetasui.js): etiquetar a vista, arrumar, seta de escoamento e cota de fundo.
         25/12/2026: eram cinco botões grandes num painel próprio (~400 px) que a 1440 px não cabia; ficam num botão com ▾, irmão do "Cotar a rede" */
      { grupo: "gm-etq-rede", rotulo: "Etiquetar\nos tubos", icone: "nota", disc: "hidraulica", grande: true,
        dica: "Etiqueta os tubos da planta aberta (sistema, DN e inclinação): todos, só os que faltam, arrumar as etiquetas, seta de escoamento e cota de fundo.",
        itens: ["hid-etq-todos", "hid-etq-faltam", "hid-etq-arrumar", "hid-etq-seta", "hid-etq-cf"] }] },
    /* 25/12/2026: o "Detalhe" (retângulo na planta → corte com chamadas, js/detalhecorte.js) não estava na lista e caía no "Mais painéis" */
    /* 27/12/2026: cálculos de climatização na janela única (js/ventui.js); fora da lista caíam no "Mais" */
    { nome: "Ventilação", ids: ["exa-auto", "vent-renovacao", "vent-exaustao", "vent-coifa", "vent-dutos", "vent-piso"] },
    { nome: "Verificar e documentar", ids: ["hid-detalhe", "verificar-sistemas", "desconexoes", "hid-vista-calculo", "legenda-mep", "tabela-mep"] },
    { nome: "Automação", ids: ["tracar-auto", "tracar-ambiente", "tracar-projeto", "tracar-zero", "montar-barrilete", "hid-equipar", "hid-equipar-auditar"] }
  ];
  /* 14/11/2026 — a ELÉTRICA ganhou aba própria (pedido do Rogério: a faixa única de Instalações não cabia e o "Mais painéis" a engolia).
     Hidrossanitário fica em `instalacoes` (o id é o que os módulos de hidro e a vista Instalações conhecem); nenhum id mudou de nome.
     "Verificar e documentar" (sistemas, desconexões, legenda, tabela) serve às duas e fica na aba Instalações. */
  var ABA_ELETRICA = [
    { nome: "Elétrica · Modelar", ids: ["eletroduto", "ele-perfil", "eletrocalha", "ele-m-caixa", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "ele-m-aparelhos"] },
    { nome: "Elétrica · Dimensionar", ids: ["ele-circ", "ele-criterios", "ele-circ-criterios"] },
    /* 27/12/2026: circuito, quadro, curto, fator de potência, subestação e aterramento (js/ele{alim,sub,aterr}ui.js); fora da lista caíam na aba Hidrossanitário */
    { nome: "Elétrica · Força e média tensão", ids: ["ele-alim", "ele-quadro-alim", "ele-curto", "ele-capacitor", "ele-subestacao", "ele-aterramento"] },
    { nome: "Elétrica · SPDA e energia", ids: ["ele-spda", "ele-spda-risco", "ele-fv"] },
      { nome: "Elétrica · Dados e segurança", ids: ["ele-cab"] },
    { nome: "Elétrica · Documentos", ids: ["ele-docs", "ele-circ-pranchas"] },
    { nome: "Elétrica · Ver", ids: ["ele-fiacao"] },
    { nome: "Automação", ids: ["ele-projeto", "ele-auto", "ele-ilum", "ele-aparelho-ponto", "ele-auditar", "ele-circ-auditar"] }
  ];
  /* a disciplina Metálica: do eixo à fabricação (o fluxo do detalhista).
     21/11/2026 — FITA ENXUTA (decisão do Rogério: "OK na fita"): eram 15 painéis e ~95 botões; ficam 6 painéis na ordem do
     trabalho (Modelar → Projeto → Calcular → Documentar → Fabricar → Custo) e ~20 botões à vista. NENHUM comando sumiu: as
     variantes moram nos submenus (▾) e o que é consulta (catálogos, fontes, estrutura desenhada avulsa) foi para Gerenciar ›
     Metálica. Os três lugares que faziam galpão (Assistente de galpão, Modelos prontos e Pórticos industriais) viraram a
     entrada única "Galpão / pórtico" (js/metalporticosui.js); os ids antigos caem nela (REMOVIDOS_ORG + SUBSTITUIDOS_B1).
     Prova: tools/test-bimfita.js [7], tools/e2e-bim-fita-org.js, tools/bim-fita-inventario.js (antes/depois). */
  var ABA_METALICA = [
    { nome: "Modelar", ids: ["met-pilar", "met-viga", "met-diagonal", "met-terca",
      { grupo: "gm-met-pecas", rotulo: "Chapa e\npeças", icone: "chapa", disc: "metalica", dica: "Chapa por cliques ou por diálogo, perfil avulso, enrijecedor, vigas entre pilares e peça mecânica.",
        itens: ["met-chapa-cliques", "met-chapa", "met-perfil", "met-enrijecedor", "met-vigas-pilares", "met-mecanica"] },
      { grupo: "gm-met-eixos", rotulo: "Eixos e\nvista", icone: "grade", disc: "metalica", dica: "Plano das peças de aço, grade de eixos, cotas dos eixos, níveis no 3D e mostrar/ocultar os parafusos.",
        itens: ["met-plano", "met-grade-eixos", "met-cotas-eixos", "met-niveis-3d", "met-parafusos-ver"] }] },
    { nome: "Projeto", ids: [
      { grupo: "gm-met-prontas", rotulo: "Peças\nprontas", icone: "camadas", disc: "metalica", dica: "Treliça, escada, mezanino, viga de rolamento, rack, skid, tanques e andaimes (tubo-roll e multidirecional).",
        itens: ["met-pronta-trelica", "met-pronta-escada", "met-pronta-mezanino", "met-pronta-rolamento", "met-pronta-rack", "met-pronta-skid", "met-pronta-editar",
                "met-tq-novo", "met-tq-modelos", "met-tq-editar", "met-tq-calcular", "met-andaime", "met-andaime-contorno", "met-andaime-pranchas", "met-andaime-ifc", "met-andaime-multi"] },
      { grupo: "gm-met-acessos", rotulo: "Acessos", icone: "escada", disc: "metalica", dica: "Escadas, marinheiro, helicoidal, rampa, plataforma, passarela, guarda-corpo, corrimão, piso e a verificação dos acessos (NR-12).",
        itens: ["met-ac-escolher", "met-ac-galeria", "met-ac-escada", "met-ac-escada-linha", "met-ac-marinheiro", "met-ac-helicoidal", "met-ac-rampa",
                "met-ac-plataforma", "met-ac-anelar", "met-ac-passarela", "met-ac-guarda", "met-ac-corrimao", "met-ac-piso", "met-ac-verificar"] }] },
    { nome: "Calcular", grande: true, ids: ["met-calc-calcular", "met-calc-resultados", "met-dados-obra", "met-calc-normas",
      /* 27/12/2026: os cálculos NativBIM que não são o galpão moram num submenu só, para o painel não crescer */
      { grupo: "gm-met-outros", rotulo: "Outros\ncálculos", icone: "calculadora", disc: "metalica", dica: "Viga mista, torre treliçada e os demais cálculos de aço na janela única.",
        itens: ["met-lig-avulsa", "met-misto", "met-torre", "met-incendio"] }] },
    { nome: "Documentar", ids: [
      { grupo: "gm-met-pranchas", rotulo: "Pranchas", icone: "prancha", disc: "metalica", dica: "As pranchas do cálculo, as pranchas executivas do pórtico e a vista isolada de um pórtico.",
        itens: ["met-calc-pranchas", "met-executivo", "met-vista-portico"] },
      "met-calc-memorial", "met-desenho"] },
    { nome: "Fabricar", ids: ["met-numerar",
      { grupo: "gm-met-pacote", rotulo: "Pacote da\nfábrica", icone: "pasta", disc: "metalica", dica: "Tudo o que vai para a fábrica: o pacote .zip, DSTV, DXF, nesting, lista de corte, chapa dobrada, planificação, pintura e peso, listas, relação para a metalúrgica, IFC e lista de montagem.",
        itens: ["met-pacote", "met-dstv", "met-dxf", "met-nesting", "met-corte", "met-dobrada", "met-planif", "met-pintura", "met-listas", "met-relacao", "met-ifc", "met-lista-montagem"] },
      { grupo: "gm-met-producao", rotulo: "Produção\npor QR", icone: "grafico", disc: "metalica", dica: "Acompanhar a fábrica por marca e etapa e imprimir as etiquetas com QR.",
        itens: ["met-producao", "met-etiquetas"] }] },
    { nome: "Custo", ids: ["met-orcamento",
      { grupo: "gm-met-montagem", rotulo: "Montagem", icone: "guindaste", disc: "metalica", dica: "Plano de montagem (içamento) e o orçamento de fábrica.",
        itens: ["met-montagem", "met-orcfab"] }] },
    { nome: "Automação", ids: ["met-galpao-portico",
      { grupo: "gm-met-ligacao", rotulo: "Ligação\ninteligente", icone: "link", disc: "metalica", dica: "A ligação sugerida e calculada pelo sistema, em lote ou uma a uma; as ligações manuais (placa de base, chapa de extremidade, cantoneira dupla, emenda, clip, contraventamento, nó); conferir furos e o catálogo de ligações.",
        itens: ["met-lig-inteligente", "met-lig-lote", "met-lig-config", "met-lig-tipos", "met-lig-biblio", "met-lig-memorial",
                "met-placa-base", "met-chapa-ext", "met-cant-dupla", "met-emenda", "met-clip", "met-contravento", "met-no", "met-conferir", "met-apagar-lig", "met-lig-catalogo"] }] }
  ];
  var ABA_MARCENARIA = [
    { nome: "Módulos", ids: ["marc-inserir", "marc-editar", "marc-explodir"] },
    { nome: "Chapas e fitas", ids: ["marc-catalogo"] },
    { nome: "Corte", ids: ["marc-plano", "marc-planilha", "marc-cortecloud", "marc-csv", "marc-dxf", "marc-etiquetas", "marc-ferragens"] },
    { nome: "Carpintaria", ids: ["marc-pergolado", "marc-deck", "marc-tesoura", "marc-serradas"] },
    { nome: "Estruturas de madeira", ids: ["mad-eng-abrir", "mad-eng-exemplo", "mad-eng-calcular"] },
    { nome: "Cálculo da madeira", ids: ["mad-calc-abrir", "mad-calc-exemplo", "mad-calc-calcular", "mad-calc-resultados", "mad-calc-memorial", "mad-calc-pranchas", "mad-calc-manual", "mad-calc-cype", "mad-calc-compra"] }
  ];
  var ABA_VOLUME = [
    { nome: "Formas", ids: ["extrusao", "revolucao", "varredura"] },
    { nome: "Combinar", ids: ["unir", "subtrair", "empurrar"] }
  ];
  var ABA_TERRENO = [
    { nome: "Modelar terreno", ids: ["p11-topo", "p11-dxf", "p11-csv", "p11-subregiao", "p11-rotular", "p11-entorno", "p11-entorno-ver", "p11-entorno-remover"] },
    { nome: "Terraplenagem", ids: ["p11-plataforma"] },
    { nome: "Implantação", ids: ["p11-divisa", "p11-norte", "p11-comp", "vaga-estacionamento", "p11-cerca", "p11-cerca-divisa", "p11-cercas"] },
    { nome: "Superfícies", ids: ["inf-sup-abrir", "inf-sup-calor", "inf-sup-xml"] },
    { nome: "Terreno pelo mapa", ids: ["inf-mapa-abrir"] },
    { nome: "Vias", ids: ["inf-via-secao", "inf-via-corredor", "inf-via-intersecao", "inf-via-eixo-ver", "inf-via-familias"] },
    { nome: "Eixos e greides", ids: ["p11-eixo", "inf-greide", "inf-curvas", "inf-notas", "inf-prancha"] }
  ];
  /* 05/12/2026 (NativBIM Infra 0.7.0): as REDES ganharam aba própria, no padrão da Elétrica (14/11) — a Terreno já tinha 6 painéis e a 1440 px
     "Drenagem pluvial", "Simular chuva", "Rede de água" e "Rede de esgoto" iam para o "Mais painéis". Sem endereço aqui o botão cai no painel "Mais" da aba. */
  var ABA_INFRAESTRUTURA = [
    { nome: "Chuva e drenagem", ids: ["inf-agua-abrir", "inf-quim-abrir", "inf-dren-abrir"] },
    { nome: "Redes", ids: ["inf-rede-abrir", "inf-esgoto-abrir"] },
    { nome: "Lagos e tanques", ids: ["inf-tanque-abrir"] },
    { nome: "Loteamento", ids: ["inf-lote-abrir"] },
    { nome: "Bueiros", ids: ["inf-bueiro-abrir"] },
    { nome: "Iluminação e sinalização", ids: ["inf-ilum-abrir", "inf-sinal-abrir"] },
    { nome: "Contenções", ids: ["inf-cont-abrir", "cont-muro", "cont-cortina", "cont-tirante", "cont-grampeado", "cont-rebaixo"] },
    { nome: "Terraplenagem", ids: ["terra-equip", "terra-aterro"] },
    { nome: "Barragens", ids: ["barragem-terra"] },
    { nome: "Ferrovias e túneis", ids: ["ferrovia-via", "tunel-ferradura"] },
    { nome: "Pontes", ids: ["inf-ponte-abrir"] },
    { nome: "Pavimentação", ids: ["inf-pav-abrir"] },
    { nome: "Mapa e entorno", ids: ["inf-entorno-abrir"] }
  ];
  var ABA_ANOTAR = [
    { nome: "Medir", ids: ["medir", "area", "angulo", "snap", "fx-medir-longo", "limpar-medidas"] },
    { nome: "Cotas", ids: ["p7-cota-alinhada", "cota-continua", "cotar-selecao", "cotar-vista", "cotas-automaticas", "p7-cota-linear"] },
    { nome: "Cotas especiais", ids: ["p7-cota-angular", "p7-cota-radial", "p7-cota-diametro", "p7-cota-arco", "p7-cota-elevacao", "p7-nivel-cota", "p7-cota-inclinacao", "cota-coordenada", "cota-furacao"] },
    { nome: "Padrão das cotas", ids: ["cotas-padrao", "padrao-cotas-projeto", "p7-tipos"] },
    { nome: "Texto e símbolos", ids: ["p7-texto", "p7-simbolo", "p7-nota-chave"] },
    { nome: "Identificar", ids: ["identificar-categoria", "identificar-todos"] }
  ];
  /* ⚠ 12/12/2026 — o Anotar DIVIDIDO DE PROPÓSITO (pedido do Rogério): a 1440 px o Detalhe 2D, as Revisões e o Documentar iam para o
     "Mais painéis". Anotar = medir, cotar, escrever e identificar; DETALHAR = o desenho 2D de detalhe, as revisões e a documentação
     (o Detail da referência). Nenhum id, ação ou atalho mudou. */
  var ABA_DETALHAR = [
    { nome: "Detalhe 2D", ids: ["detalhe-area", "p7-linha-detalhe", "p7-regiao", "p7-mascara", "p7-componente", "p7-estilos-linha", "p7-padroes-linha"] },
    /* B3 (01/12): o desenho na folha tem painel próprio — sem estar aqui ia para "Mais" e ninguém achava. Rodada 8: veio da Folhas para
       cá — linha, retângulo, círculo, imagem, norte, escala e nuvem são desenho 2D, como a linha de detalhe */
    { nome: "Desenho na folha", ids: ["folha-linha", "folha-retangulo", "folha-circulo",
      { grupo: "folha-formas", rotulo: "Formas", icone: "editar", grande: true, dica: "Polilinha, arco, elipse, polígono regular, seta e hachura na folha (orto F8, encaixe F3, medida digitada).",
        itens: ["folha-polilinha", "folha-arco", "folha-elipse", "folha-poligono", "folha-seta", "folha-hachura"] },
      { grupo: "folha-cotar", rotulo: "Cotar", icone: "regua", grande: true, dica: "Cotas na folha (na escala da vista embaixo) e chamada com várias setas.",
        itens: ["folha-cota-linear", "folha-cota-alinhada", "folha-cota-cadeia", "folha-chamada"] },
      { grupo: "folha-tabelas", rotulo: "Tabela", icone: "tabela", grande: true, dica: "Tabela na folha: livre ou colada do Excel, e quantitativos ligados ao modelo (tubos, conexões, acessórios).",
        itens: ["folha-tabela", "folha-tab-tubos", "folha-tab-conexoes", "folha-tab-acessorios", "folha-tab-modelo"] },
      { grupo: "folha-editar", rotulo: "Editar", icone: "editar", grande: true, dica: "Girar, espelhar, repetir, alinhar, distribuir, agrupar, travar e ordem do que está selecionado na folha (Shift+clique soma).",
        itens: ["folha-ed-girar", "folha-ed-espelhar", "folha-ed-repetir", "folha-ed-alinhar", "folha-ed-distribuir", "folha-ed-agrupar", "folha-ed-desagrupar", "folha-ed-travar", "folha-ed-soltar", "folha-ed-frente", "folha-ed-tras", "folha-ed-vistas-x", "folha-ed-vistas-y"] },
      { grupo: "folha-bib", rotulo: "Biblioteca", icone: "estrela", grande: true, dica: "Detalhes típicos, símbolos, legenda, notas gerais e os seus blocos.",
        itens: ["folha-biblioteca", "folha-salvar-bloco", "folha-legenda", "folha-notas"] },
      { grupo: "folha-saida", rotulo: "Folha", icone: "prancha", dica: "Formato do papel digitado e exportação em PNG.",
        itens: ["folha-formato", "folha-renumerar", "folha-png"] },
      "folha-imagem", "folha-norte", "folha-escala", "folha-nuvem"] },
    { nome: "Revisões", ids: ["p7-nuvem", "p7-revisoes"] },
    { nome: "Documentar", ids: ["anotacao", "foto", "pranchas"] }
  ];
  var ABA_ANALISAR = [
    { nome: "Compatibilizar", ids: ["clash", "conferir-ids"] },
    { nome: "Cortes no 3D", ids: ["planta", "corte"] },
    { nome: "Tempo e custo", ids: ["quatro-d", "tarefas4d", "curva-s", "seis-d"] },
    /* rodada 8: veio da Arquitetura — auditar incêndio e acessibilidade é verificação do projeto */
    { nome: "Incêndio e acessibilidade", ids: ["proj-legal", "inc-dados", "inc-lancar", "inc-alarme", "inc-folhas", "inc-auditar", "acs-banheiro", "acs-folhas", "acs-auditar"] }
  ];
  var ABA_QUANTITATIVOS = [
    { nome: "Levantar", ids: ["qto", "insumos-modelo", "quant-ilustrado", "peso-total"] },
    { nome: "Orçamento", ids: ["orc-modelo", "eap", "rastrear", "req-bim"] },
    { nome: "Equipamentos", ids: ["equipamentos"] },
    /* rodada 8: veio da Vista — a tabela de quantidades e o levantamento de material são o levantamento do modelo */
    { nome: "Tabelas e legenda", ids: ["tabela-quantidades", "levantamento-material", "p7-legenda"] }
  ];
  var ABA_ICAMENTO = [
    { nome: "Peso", ids: ["peso-pecas", "peso-coletar", "peso-tipo", "peso-relatorio"] },
    { nome: "Plano de içamento", ids: ["icar-equipamento", "icar-posicao", "icar-pontos", "icar-vento", "icar-simular", "icar-plano"] }
  ];
  /* INSERIR (29/12/2026, pedido 263): o que vem de fora para dentro do projeto — os modelos vinculados, a leitura de outros programas e a biblioteca de
     famílias. Estavam espalhados por Gerenciar, Arquitetura e Elétrica. */
  var ABA_INSERIR = [
    { nome: "Vínculo", ids: ["modelos", "remover-modelos"] },
    { nome: "Importar", ids: ["ifc-instalacoes", "qib-importar"] },
    { nome: "Carregar da biblioteca", ids: ["acervo", "familias-param", "familias", "templates", "materiais-proj"] },
    { nome: "Criar família", ids: ["editor-familia", "familia-ia"] }
  ];
  var ABA_GERENCIAR = [
    /* rodada 6 (11/12/2026): os modelos abertos (federação) e a colaboração (reunião no modelo, link) num painel só — como o
       Colaborar da referência, que cuida dos modelos vinculados. Eram dois painéis de 2 botões grandes (~340 px) e, a 1440 px, o
       Colaborar e o Metálica iam para o "Mais painéis" com 131 px vazios. */
    { nome: "Colaborar", ids: ["compartilhar", "reuniao"] },
    { nome: "Fases e opções", ids: ["fases", "filtro-fase", "opcoes-projeto"] },
    { nome: "Consultar e limpar", ids: ["selecionar-id", "localizar-substituir", "advertencias", "limpar-nao-usados", "vista-inicial"] },
    { nome: "Configurações", ids: ["unidades-projeto", "fx-mao"] },
    { nome: "Estilos de linha", ids: ["gerenc-estilos-linha", "gerenc-padroes-linha"] },
    /* 21/11/2026: o que saiu da fita da Metálica por ser CONSULTA (catálogos e fontes) e o cálculo avulso da estrutura desenhada
       (o "Calcular e corrigir" da Metálica já escolhe entre galpão e estrutura desenhada) */
    { nome: "Metálica", ids: ["met-calc-livre", "met-catalogo-br", "met-catalogo", "met-fontes"] }
  ];
  /* a lista que o `organizar` percorre: aba → painéis (a ordem das ABAS é a de ORDEM, mais abaixo). `rotulo` só quando muda. */
  var ORG = [
    { id: "modificar", rotulo: "Modificar", paineis: ABA_MODIFICAR },
    { id: "arquitetura", rotulo: "Arquitetura", paineis: ABA_ARQUITETURA, grandes: GRANDES_ARQUITETURA },
    { id: "cobertura", rotulo: "Cobertura", paineis: ABA_COBERTURA },
    { id: "alvenaria", rotulo: "Alvenaria", paineis: ABA_ALVENARIA },
    { id: "estrutura", rotulo: "Estrutura", paineis: ABA_ESTRUTURA, grandes: GRANDES_ESTRUTURA },
    { id: "acabamentos", rotulo: "Acabamentos", paineis: ABA_ACABAMENTOS },
    { id: "instalacoes", rotulo: "Hidrossanitário", paineis: ABA_INSTALACOES },
    { id: "eletrica", rotulo: "Elétrica", paineis: ABA_ELETRICA },
    { id: "metalica", paineis: ABA_METALICA },
    { id: "marcenaria", paineis: ABA_MARCENARIA },
    { id: "volume", paineis: ABA_VOLUME },
    { id: "massa-terreno", paineis: ABA_TERRENO },
    { id: "infraestrutura", rotulo: "Infraestrutura", paineis: ABA_INFRAESTRUTURA },
    { id: "inserir", rotulo: "Inserir", paineis: ABA_INSERIR },
    { id: "anotar", rotulo: "Anotar", paineis: ABA_ANOTAR },
    { id: "detalhar", rotulo: "Detalhar", paineis: ABA_DETALHAR },
    { id: "vista", rotulo: "Vista", paineis: ABA_VISTA, grandes: GRANDES_VISTA },
    { id: "exibir", rotulo: "Exibir", paineis: ABA_EXIBIR, grandes: GRANDES_VISTA },
    { id: "folhas", rotulo: "Folhas", paineis: ABA_FOLHAS, grandes: GRANDES_VISTA },
    { id: "analisar", rotulo: "Analisar", paineis: ABA_ANALISAR },
    { id: "quantitativos", rotulo: "Quantitativos", paineis: ABA_QUANTITATIVOS },
    { id: "icamento", rotulo: "Içamento", paineis: ABA_ICAMENTO },
    { id: "gerenciar", rotulo: "Gerenciar", paineis: ABA_GERENCIAR }
  ];
  /* rótulos que a organização troca para NÃO haver dois botões com o mesmo nome na mesma disciplina (o objeto é COPIADO:
     o mapa de sempre fica como era). Pilar e Viga genéricos (a seção diz o material) × os de perfil de aço; a Copiar da
     área de transferência × a ferramenta Copiar (ponto base e destino). */
  /* 21/11/2026: os três lugares que faziam galpão saíram da fita — o id antigo cai na entrada única (Ribbon.SUBSTITUIDOS_B1) */
  var REMOVIDOS_ORG = ["met-eixo", "met-cotas", "met-galpao", "met-calc-assistente", "met-calc-modelos", "met-porticos"];
  var ROTULOS_ORG = {
    "fx-copiar-area": "Copiar\npara colar", "copiar": "Copiar\nelemento",
    "met-pilar": "Pilar\nde aço", "met-viga": "Viga\nde aço", "met-plano": "Plano das\npeças de aço",
    "met-ac-guarda": "Guarda-corpo\nde aço", "met-ac-rampa": "Rampa\nde aço",
    "met-calc-calcular": "Calcular\ne corrigir", "met-calc-resultados": "Resultados e\npendências", "met-calc-normas": "Normas",
    /* "Traçar automaticamente" (15 letras sem espaço) passava por cima do vizinho no botão da fita */
    "tracar-auto": "Traçado\nautomático",
    /* rodada 6: "Tubos pelas linhas do DWG" alargava a 2ª pilha do painel Hidrossanitário em ~50 px (a dica diz o resto) */
    "hid-cad-tubo": "Tubos do DWG",
    "hid-parede": "Na parede",
    /* rodada 5: no painel "Cálculo e critérios" o "do pré-lançamento" (≈ 90 px) empurrava o Projeto estrutural para o "Mais" (a dica diz tudo) */
    "conc-criterios": "Critérios"
  };
  /* RÓTULOS CURTOS (rodada 8, 12/12/2026 — o nome do botão importa, e o só-ícone é o último recurso): dentro do painel o contexto já
     diz o resto ("Esquadrias › Auditar"), e o nome curto cabe com o nome à vista a 1440 px. A DICA começa com o nome completo
     (o title do botão é a dica; o aria-label e o rótulo do botão pequeno são o nome curto). Nenhum id, ação ou atalho muda. */
  var ROTULOS_CURTOS = {
    "esq-auto": "Automáticas", "esq-auditar": "Auditar", "esq-criterios": "Critérios",
    "separador-ambiente": "Separador", "identificador-ambiente": "Identificador", "esquema-cores": "Cores",
    /* aba Exibir: a 3ª coluna do painel Exibir (164 px) era o que tirava o nome dos botões do Estilo e projeção a 1440 px */
    "foco-categorias": "Categorias", "cores-categoria-paleta": "Paleta de cores",
    /* a Desenho na folha veio para Detalhar, ao lado do painel Revisões: duas "Nuvem de revisão" na mesma aba — a da folha diz onde é */
    "folha-nuvem": "Nuvem na folha"
  };

  /* O TAMANHO de cada botão da aba Modificar (29/12/2026, pedido 263): g = 32 px com o nome embaixo · m = 24 px só o ícone, 2 por coluna · p = 16 px com o
     nome · i = 16 px só o ícone, 3 por coluna. O nome do que é só ícone está na dica e no leitor de tela. */
  var TAM_MODIFICAR = { "fx-modificar": "g", "fx-propriedades": "m", "fx-filtro-selecao": "m", "fx-caixa-selecao": "m", "fx-colar": "g", "fx-copiar-area": "i", "fx-colar-alinhado": "i",
    "unir-geometria": "p", "desunir-geometria": "p", "juntas-parede": "p", "fechar-cantos": "i", "alternar-uniao": "i", "converter-ifc": "i", "demolir": "i",
    "alinhar": "m", "mover-preciso": "m", "deslocamento": "m", "copiar": "m", "espelhar": "m", "girar": "m", "aparar-canto": "m", "aparar-varios": "m",
    "dividir-elemento": "i", "matriz": "i", "escala": "i", "fixar": "i", "desafixar": "i", "fx-excluir": "i", "elevar": "i", "apoiar": "i", "snaps-editor": "i",
    "fx-ocultar": "m", "fx-isolar": "m", "fx-restaurar-temp": "m", "fx-sobrepor": "m", "criar-similar": "m", "criar-grupo": "m", "editar-grupo": "i", "desagrupar": "i", "colar-niveis": "i" };
  /* abas em que TODO botão marcado como grande fica grande (o teto de 2 por painel do BimShell._tamanhos não vale) */
  var LIVRES = { "arquitetura": 1, "estrutura": 1 };
  /* aba|painel em que se escolhe um a um quem é grande: no Modelar da hidráulica e no da elétrica, as peças que se põem o dia todo */
  var GRANDES_DE = { "instalacoes|Modelar": { "componentes": 1, "tubo": 1, "conexao": 1, "aparelho": 1, "acessorio-tubo": 1 },
    "eletrica|Elétrica · Modelar": { "eletroduto": 1, "dispositivo-eletrico": 1, "luminaria-mep": 1, "quadro-eletrico": 1 } };
  /* FALTOU LARGURA: quem se recolhe primeiro (maior = antes). O resto vai da direita para a esquerda, e a Automação por último: é o que só nós temos,
     e com o nome escrito é que ela se explica (coordenador, 30/12/2026: a 1366 px a Automação do Hidrossanitário virava sete ícones mudos) */
  var RECOLHE = { "instalacoes": { "Importar": 3, "Ventilação": 2, "Rede de tubos": 1, "Verificar e documentar": 2 },
    "eletrica": { "Força e média tensão": 3, "SPDA e energia": 2, "Dados e segurança": 1 } };
  /* o painel que nunca vai para o "Mais painéis": as automações são o que só nós temos (pedido 263: "nossa diferença vai ser a automação") */
  var FIXO = "Automação";

  /* a aba contextual: os painéis por categoria da seleção */
  var CTX_PAINEIS = {
    tubos: [{ nome: "Tubo", ids: ["ctx-tipo", "ctx-dn", "ctx-inclinacao", "ctx-isolamento"] },
      { nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] },
      { nome: "Conexões", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa", "ctx-conectar", "ctx-conectar-altura", "ctx-ligar-pontas", "ctx-desconexoes"] },
      { nome: "Editar", ids: ["ctx-ed-dividir", "ctx-ed-unir", "ctx-ed-estender", "ctx-ed-desvio", "ctx-ed-alinhar", "ctx-ed-inspecao", "ctx-ed-unirconexao"] },
      { nome: "Sistema", ids: ["ctx-inspetor", "ctx-cotar-tubo", "ctx-sel-tipo", "ctx-sel-trecho", "ctx-sel-sistema", "ctx-sel-dn", "ctx-isolar-sistema", "ctx-trocar-sistema", "ctx-nome-prumada"] }],
    pecas: [{ nome: "Andaime", ids: ["ctx-andaime-pranchas"] }, { nome: "Posição", ids: ["ctx-girar90"] }, { nome: "Peça", ids: ["ctx-tipo", "ctx-dn"] },
      { nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] },
      { nome: "Conexões", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa", "ctx-ed-unirconexao", "ctx-ligar-pontas", "ctx-desconexoes"] },
      { nome: "Sistema", ids: ["ctx-inspetor", "ctx-sel-tipo", "ctx-sel-cat", "ctx-sel-sistema"] }],
    geral: [{ nome: "Tipo", ids: ["ctx-tipo"] }, { nome: "Andaime", ids: ["ctx-andaime-pranchas"] }, { nome: "Posição", ids: ["ctx-girar90"] }, { nome: "Caixa", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa"] }, { nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] }, { nome: "Seleção", ids: ["ctx-sel-tipo", "ctx-sel-cat"] }]
  };

  /* barra de acesso rápido: o padrão (o pedido do Rogério, nesta ordem) */
  var CHAVE_QA = "orcapro:bim:acesso-rapido:v1";
  var QA_PADRAO = ["abrir-opbim", "salvar-modelo", "fx-modificar", "desfazer", "refazer", "plotar", "pdf-folha", "medir", "p7-cota-alinhada", "identificar-categoria", "p7-texto",
    "fx-vista-3d", "corte-2d", "fx-linhas-finas", "fx-fechar-inativas", "fx-alternar-janelas"];
  /* ABRIR, PLOTAR e PDF chegaram em 23/12/2026. Quem já tinha personalizado a barra tem a lista DELE gravada no aparelho e nunca veria os três: entram uma
     vez só (a marca fica gravada) — quem tirar depois não os vê voltar. Os dois da impressão ficam logo depois do Refazer, o lugar do padrão. */
  var CHAVE_QA_NOVOS = "orcapro:bim:acesso-rapido:novos", QA_NOVOS_MARCA = "2026-12-23";
  /* os grupos da barra (um fio fino entre eles, só desenho): arquivo · editar · saída · anotar · vistas */
  var QA_GRUPO = { "abrir-opbim": 1, "salvar-modelo": 1, "fx-modificar": 2, "desfazer": 2, "refazer": 2, "plotar": 3, "pdf-folha": 3, "pdf-lote": 3, "medir": 4, "p7-cota-alinhada": 4, "identificar-categoria": 4, "p7-texto": 4,
    "fx-vista-3d": 5, "corte-2d": 5, "fx-linhas-finas": 5, "fx-fechar-inativas": 5, "fx-alternar-janelas": 5 };
  /* ⚠ O QUE SAIU DA FITA NA ORGANIZAÇÃO DE 23/10/2026 (cada um fazia o MESMO que outro botão): quem tinha o id antigo na barra
     de acesso rápido (gravada por aparelho) passa para o botão que ficou — sem isso a barra do cliente perdia o Medir calada. */
  var QA_LEGADO = { "fx-medir": "medir", "fx-cota": "p7-cota-alinhada" };
  /* os botões que já moravam na barra de título (js/bimshell.js) — continuam os MESMOS nós (ids e cliques) */
  var QA_NATIVOS = { "salvar-modelo": "Salvar no projeto", "desfazer": "Desfazer", "refazer": "Refazer" };
  /* teclas que não vêm dos mapas de duas letras */
  var TECLA_FIXA = { "desfazer": "Ctrl+Z", "refazer": "Ctrl+Y", "fx-modificar": "Esc", "fx-excluir": "Delete", "medir": "M",
    "caixa-corte": "C", "fx-ocultar": "H", "fx-isolar": "I", "home": "F", "grade": "G", "atalhos": "?", "fx-copiar-area": "Ctrl+C", "fx-colar": "Ctrl+V" };
  /* atalhos de duas letras que este arquivo acrescenta (valem fora e dentro do modo de edição) */
  /* 29/12/2026 (Rogério: "a mesma organização em tudo"): os pares que todo projetista já tem no dedo. Entram só onde o par estava livre (quem carrega antes ganha: _mapaTeclas) */
  var ATALHOS_FX = { BX: "fx-caixa-selecao", TL: "fx-linhas-finas", RV: "fx-recuperar-vista",
                     DR: "porta", WN: "janela", SB: "piso", CL: "pilar", GR: "eixo", LL: "niveis", TX: "p7-texto", DL: "p7-linha-detalhe",
                     VG: "vg-vista", EH: "fx-ocultar", UG: "desagrupar", ZF: "home", PP: "fx-propriedades", KS: "atalhos", ZR: "zoom-janela", ZP: "zoom-anterior" };
  /* ⚠ chave nova em 24/12/2026: as linhas finas nasciam LIGADAS e deixavam parede, hachura e cota com o mesmo traço ("tá feio, visibilidade melhor").
     Agora nascem desligadas, com as penas de cada coisa; quem ligar fica com elas ligadas. A chave antiga guardava o padrão velho, por isso não é lida */
  var CHAVE_FINAS = "orcapro:bim:linhas-finas2";

  var BimFita = {
    ORDEM: ORDEM, FX: FX, CTX: CTX, ABA_MODIFICAR: ABA_MODIFICAR, ABA_VISTA: ABA_VISTA, ABA_FOLHAS: ABA_FOLHAS, ABA_EXIBIR: ABA_EXIBIR, ABA_COBERTURA: ABA_COBERTURA, ABA_DETALHAR: ABA_DETALHAR, ABA_INSERIR: ABA_INSERIR, ABA_ARQUITETURA: ABA_ARQUITETURA,
    /* as abas divididas em 12/12/2026: a mãe de cada aba nova (quem procura um comando "na Vista" acha também na Folhas) */
    ABA_MAE: { cobertura: "arquitetura", detalhar: "anotar", folhas: "vista", exibir: "vista" }, CTX_PAINEIS: CTX_PAINEIS, ORG: ORG, REMOVIDOS_ORG: REMOVIDOS_ORG, ROTULOS_ORG: ROTULOS_ORG, ROTULOS_CURTOS: ROTULOS_CURTOS,
    QA_PADRAO: QA_PADRAO, ALTERNATIVA: ALTERNATIVA, ATALHOS_FX: ATALHOS_FX, EM_DESENVOLVIMENTO: EM_DESENVOLVIMENTO,
    _clip: null, _ctx: null, _ctxAssin: "", _G: null,

    /* ============================================================ MOTOR (puro sobre a fita) */
    _achar: function (id) {
      var r = R(); if (!r) return null;
      var A = r.ABAS;
      for (var i = 0; i < A.length; i++) {
        var ps = arr(A[i].paineis);
        for (var j = 0; j < ps.length; j++) {
          var cs = arr(ps[j].comandos);
          for (var k = 0; k < cs.length; k++) if (cs[k].id === id) return { aba: A[i], painel: ps[j], i: k, c: cs[k] };
        }
      }
      return null;
    },
    _tirar: function (id) { var f = this._achar(id); if (!f) return null; f.painel.comandos.splice(f.i, 1); return f.c; },
    _novo: function (id) {
      var l = FX.concat(CTX);
      for (var i = 0; i < l.length; i++) if (l[i].id === id) {
        var o = {}; for (var k in l[i]) if (l[i].hasOwnProperty(k)) o[k] = l[i][k];
        /* o atalho herda o TIPO do comando de verdade (alterna acende junto) */
        if (o.alias) { var f = this._achar(o.alias); if (f && f.c.tipo === "alterna") o.tipo = "alterna"; }
        /* comando-menu: os comandos de verdade MORAM dentro dele (itens) — BimRibbon.comando e ids() os acham lá */
        if (o.menu) { var self = this; o.itens = o.menu.map(function (id) { return self._tirar(id); }).filter(Boolean); }
        return o;
      }
      return null;
    },
    /* monta a aba `abaId` com os painéis `paineis` (ids MOVIDOS de onde estiverem, ou novos);
       o que já estava na aba e não foi citado fica no painel "Mais" — nada se perde */
    _copia: function (cm, extra) { var cp = {}; for (var k in cm) if (cm.hasOwnProperty(k)) cp[k] = cm[k]; for (var e in extra) if (extra.hasOwnProperty(e)) cp[e] = extra[e]; return cp; },
    /* um SUBMENU da organização (`{ grupo, rotulo, itens }`): um botão com ▾ cujas variantes MORAM dentro dele (os mesmos
       objetos, os mesmos ids). Quem já é menu (cob-telha…) continua como é; este é o menu que a organização cria. */
    _novoGrupo: function (g) {
      var self = this;
      /* ⚠ o `organizar` roda de novo quando um módulo chega depois: o submenu JÁ existe e as variantes já moram dentro dele
         (o `_tirar` só enxerga o nível de cima) — reaproveita o botão e só puxa o que ainda faltar */
      var o = this._tirar(g.grupo) || { id: g.grupo, rotulo: g.rotulo, icone: g.icone || "camadas", tipo: "menu", grande: g.grande !== false, dica: g.dica || "", itens: [] };
      arr(g.itens).forEach(function (id) {
        if (o.itens.some(function (i) { return i.id === id; })) return;
        var cm = self._tirar(id); if (cm) o.itens.push(cm);
      });
      return o.itens.length ? o : null;
    },
    _montarAba: function (abaId, rotulo, paineis, grandes) {
      var r = R(), self = this, A = r.ABAS, aba = r.aba(abaId);
      var novos = paineis.map(function (p) {
        var cs = [];
        p.ids.forEach(function (id) {
          var cm = typeof id === "object" ? self._novoGrupo(id) : (self._tirar(id) || self._novo(id));
          if (!cm) return;
          if (grandes) {
            var g = !!grandes[cm.id];
            if (!!cm.grande !== g) cm = self._copia(cm, { grande: g });
          }
          /* painel com `grande: true`: todos os botões dele no tamanho grande (poucos botões, todos com nome) */
          if (p.grande === true && !cm.grande) cm = self._copia(cm, { grande: true });
          /* o rótulo trocado pela organização (dois botões com o mesmo nome na mesma disciplina) */
          if (ROTULOS_ORG[cm.id] && cm.rotulo !== ROTULOS_ORG[cm.id]) cm = self._copia(cm, { rotulo: ROTULOS_ORG[cm.id] });
          if (ROTULOS_CURTOS[cm.id] && cm.rotulo !== ROTULOS_CURTOS[cm.id]) {
            var nomeInteiro = String(cm.rotulo || "").split("\n").join(" ");
            cm = self._copia(cm, { rotulo: ROTULOS_CURTOS[cm.id], dica: nomeInteiro + ": " + String(cm.dica || "") });
          }
          cs.push(cm);
        });
        return { nome: p.nome, comandos: cs };
      }).filter(function (p) { return p.comandos.length; });
      if (aba) {
        var resto = [];
        arr(aba.paineis).forEach(function (p) { arr(p.comandos).forEach(function (cm) { resto.push(cm); }); });
        if (resto.length) novos.push({ nome: "Mais", comandos: resto });
        aba.paineis = novos; if (rotulo) aba.rotulo = rotulo;
      } else if (novos.length) {
        aba = { id: abaId, rotulo: rotulo || abaId, paineis: novos };
        A.push(aba);
      }
      return aba;
    },
    _limparVazios: function () {
      var r = R(), A = r.ABAS;
      A.forEach(function (a) { if (a.paineis) a.paineis = a.paineis.filter(function (p) { return arr(p.comandos).length; }); });
    },
    _ordenar: function () {
      var r = R(), A = r.ABAS, pos = function (a, i) { var k = ORDEM.indexOf(a.id); return k >= 0 ? k * 100 : (ORDEM.indexOf("gerenciar") * 100 - 50 + i * 0.1); };
      var l = A.map(function (a, i) { return { a: a, p: pos(a, i) }; }).sort(function (x, y) { return x.p - y.p; }).map(function (x) { return x.a; });
      A.length = 0; l.forEach(function (a) { A.push(a); });
    },
    /* ⚠ pela FORMA, não por marca no objeto: o `acrescentar` do js/bimribbon.js copia as abas e perde propriedade extra */
    organizado: function () { var r = R(), m = r && r.aba ? r.aba("modificar") : null; return !!(m && arr(m.paineis).length && m.paineis[0].nome === "Selecionar"); },
    /* a fita inteira (abas, painéis e ids), sem os painéis da seleção e sem o rótulo "Modificar | X" */
    _assinFita: function () {
      var r = R(), self = this; if (!r || !r.ABAS) return "";
      return r.ABAS.map(function (a) { return a.id + ":" + arr(a.paineis).filter(function (p) { return !self._ehCtx(p); }).map(function (p) { return p.nome + "=" + arr(p.comandos).map(function (cm) { return cm.id; }).join(","); }).join(";"); }).join("|");
    },
    _ehCtx: function (p) { return arr(p.comandos).length > 0 && arr(p.comandos).every(function (cm) { return /^ctx-/.test(cm.id); }); },
    /* organiza a fita ATUAL, mexendo nos arrays por dentro (o js/bimribbon.js guarda a referência) */
    organizar: function () {
      var r = R();
      if (!r || !r.ABAS || !r.reorganizado || !r.reorganizado()) return { ok: false, motivo: "fita de sempre" };
      /* módulo que chega DEPOIS (o grupo "bim" carrega aos poucos e o _bimCascaAcoes roda de novo) acrescenta
         comandos na fita já organizada: a assinatura muda e a organização roda de novo (mover é idempotente) */
      if (this._assinFita() === this._orgAssin) return { ok: true, ja: true };
      var ctx = this._ctx, self0 = this;
      if (ctx) this.aplicarContexto(null);
      var antes = r.ids().length;
      /* os botões que faziam o MESMO que outro saem da fita (Ribbon.SUBSTITUIDOS_B1 leva o id antigo ao que ficou) */
      /* ⚠ só sai o que tem substituto NA FITA: sem a entrada Galpão / pórtico carregada, o Assistente de galpão fica onde estava */
      REMOVIDOS_ORG.forEach(function (id) { var sb = r.SUBSTITUIDOS_B1 && r.SUBSTITUIDOS_B1[id]; if (sb && !r.comando(sb)) return; self0._tirar(id); });
      /* a aba Modificar leva o rótulo da seleção ("Modificar | Tubos"): o `organizar` roda com o contexto já tirado (acima) */
      ORG.forEach(function (o) { self0._montarAba(o.id, o.rotulo, o.paineis, o.grandes || null); });
      this._limparVazios();
      /* as abas sem painel (Analisar perdeu o Desenho, mas tem mais) somem; Arquivo é backstage */
      var A = r.ABAS;
      for (var i = A.length - 1; i >= 0; i--) if (A[i].tipo !== "backstage" && !arr(A[i].paineis).length) A.splice(i, 1);
      this._ordenar();
      this._orgAssin = this._assinFita();
      this._ligarGrupos();
      if (ctx) this.aplicarContexto(ctx);
      var ids = r.ids(), vistos = {}, rep = [];
      ids.forEach(function (id) { if (vistos[id]) rep.push(id); vistos[id] = 1; });
      return { ok: !rep.length, repetidos: rep, antes: antes, depois: ids.length };
    },

    /* ⚠ o submenu cujos comandos chegam DEPOIS (o grupo hidro carrega sob demanda) só nasce nesta reorganização: o `registrar` abaixo já passou, e o botão
       aparecia sem abrir nada (25/12/2026, "Etiquetar os tubos"). Só entra o que ainda não tem ação. */
    _ligarGrupos: function () {
      var r = R(), c = CMD(), self = this, novos = {}, n = 0; if (!r || !c || !c.tem || !this._G) return 0;
      this.grupos().forEach(function (g) { if (r.comando(g.grupo) && !c.tem(g.grupo)) { novos[g.grupo] = function () { return self.menuGrupo(g.grupo); }; n++; } });
      if (n) c.registrar(novos);
      return n;
    },

    /* ============================================================ CATEGORIA DA SELEÇÃO */
    _selecao: function () { var b = B(); try { return (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { return []; } },
    _instEstado: function () { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e && e.estado ? (e.estado.instalacoes || null) : null; } catch (e2) { return null; } },
    /* {chave, rotulo} da categoria de UM uid */
    _catDe: function (uid, itens) {
      var u = str(uid), id = u.replace(/^edit:/, ""), I = global.BimInstUI, inst = null;
      try { inst = I && I.ehInst && I.ehInst(u) ? this._instEstado() : null; } catch (e) { inst = null; }
      if (inst || /^edit:(t|k|ac|cx)\d/.test(u)) {
        var em = function (l) { return arr(l).some(function (x) { return x && x.id === id; }); };
        if (inst && em(inst.trechos)) return { k: "tubos", rot: "Tubos" };
        if (inst && em(inst.acessorios)) return { k: "pecas", rot: "Acessórios de tubo" };
        if (inst && em(inst.pecas)) return { k: "pecas", rot: "Aparelhos e peças" };
        if (/^edit:t\d/.test(u)) return { k: "tubos", rot: "Tubos" };
        return { k: "pecas", rot: "Conexões de tubo" };
      }
      var it = itens ? itens[u] : null, nome = it ? (it.catNome || it.cat || "") : "";
      if (/equip|bomba|tanque|aquecedor|reservat/i.test(nome)) return { k: "pecas", rot: "Equipamentos" };
      return { k: "geral", rot: /^flow ?storage/i.test(nome) ? "Equipamentos" : nome || "Elemento" };   /* equipamento sem palavra conhecida no nome saía com a classe crua do IFC na aba */
    },
    /* a categoria da seleção inteira (null sem seleção); "Vários" quando mistura */
    categoriaSelecao: function (uids) {
      uids = arr(uids || this._selecao());
      if (!uids.length) return null;
      var itens = null, si = SI();
      if (uids.some(function (u) { return !/^edit:(t|k|ac|cx)\d/.test(u); }) && si && si.itens) {
        try { itens = {}; si.itens(null).forEach(function (it) { itens[it.uid] = it; }); } catch (e) { itens = null; }
      }
      var self = this, cats = uids.map(function (u) { return self._catDe(u, itens); }), r0 = cats[0];
      var mesma = cats.every(function (x) { return x.rot === r0.rot; });
      if (mesma) return { k: r0.k, rot: r0.rot, n: uids.length };
      var mesmoK = cats.every(function (x) { return x.k === r0.k; });
      /* tubos + conexões/caixas/registros da rede (o resultado de "Selecionar trecho/sistema") seguem na aba dos tubos: sem isso a seleção virava "geral" e os botões da rede sumiam */
      var soInst = cats.every(function (x) { return x.k === "tubos" || (x.k === "pecas" && x.rot !== "Equipamentos"); }) && cats.some(function (x) { return x.k === "tubos"; });   /* "Equipamentos" é do IFC (bomba, tanque), não da rede */
      if (!mesmoK && soInst) return { k: "tubos", rot: "Tubos e conexões (" + uids.length + ")", n: uids.length };
      return { k: mesmoK ? r0.k : "geral", rot: "Vários (" + uids.length + ")", n: uids.length };
    },
    /* a aba Modificar acompanha a seleção: rótulo "Modificar | X" e os painéis da categoria no fim */
    aplicarContexto: function (cat) {
      var r = R(), m = r && r.aba ? r.aba("modificar") : null;
      if (!m) return false;
      var self = this;
      m.paineis = arr(m.paineis).filter(function (p) { return !self._ehCtx(p); });
      /* a ordem da organização de volta (a seleção anterior pode ter mandado a Geometria para depois dos painéis dela) */
      var ordemMod = ABA_MODIFICAR.map(function (p) { return p.nome; }), posMod = function (p) { var k = ordemMod.indexOf(p.nome); return k < 0 ? 999 : k; };
      m.paineis = m.paineis.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) { return (posMod(a.p) - posMod(b.p)) || (a.i - b.i); }).map(function (o) { return o.p; });
      if (cat) {
        /* 29/12/2026 (pedido 263): os painéis da categoria vão no FIM da aba, à direita dos do Modificar, como nos programas que o projetista já usa. Em
           11/12 eles tinham vindo para o meio porque no fim caíam no "Mais painéis"; com o Modificar em grade de ícones (TAM_MODIFICAR) a aba inteira
           ocupa ~700 px e eles cabem à vista. */
        var ins = m.paineis.length;
        (CTX_PAINEIS[cat.k] || CTX_PAINEIS.geral).forEach(function (p) {
          if (p.nome === "Andaime") {   /* só com UMA peça de andaime selecionada (o botão existia sem painel: nunca aparecia) */
            var alvoA = null; try { alvoA = global.MetalProntasUI && MetalProntasUI.prontaSelecionada ? MetalProntasUI.prontaSelecionada() : null; } catch (eA) { alvoA = null; }
            if (!alvoA || alvoA.tipo !== "andaime") return;
          }
          if (p.nome === "Posição" && !(global.BimGirar90 && BimGirar90.pode())) return;
          /* AJ (ajustar caixa ao tubo, 15/12/2026): a seleção mista caixa + tubo cai na "geral", que é também a das paredes — o painel só aparece com 2 elementos e 1 deles tubo */
          if (p.nome === "Caixa" && !(self._selecao().length === 2 && self._trechosSel().length === 1)) return;
          if (p.nome === "Copiar" && cat.k === "geral" && !(global.HidPavimentosUI && HidPavimentosUI.pode && HidPavimentosUI.pode())) return;   /* a seleção mista (tubos + louças + reservatório) cai em "geral": o botão só aparece com instalação ou louça do hidro selecionada */   /* parede e porta não giram por aqui: só a peça solta */
          var cs = p.ids.map(function (id) { return self._ctxCmd(id); }).filter(Boolean);
          if (cs.length) m.paineis.splice(ins++, 0, { nome: p.nome, comandos: cs });
        });
        }
      this._ctx = cat || null;
      m.rotulo = this._rotuloMod();
      return true;
    },
    /* ============================================================ A FERRAMENTA NA ABA (29/12/2026, pedido 263)
     * Ferramenta armada → a aba Modificar vira "Modificar | Colocar Parede" (amarela: você está editando) e vem para a frente com os campos dela à direita (a barra de opções,
     * js/bimbarraopcoes.js, mora dentro da fita); contorno → filete tracejado, com o painel Modo (cancelar e concluir). Soltou a ferramenta ou a seleção → a fita
     * volta sozinha para a aba de antes. Quem trocou de aba à mão fica onde está. */
    CONTORNO: { laje: 1, furo: 1, forro: 1, telhado: 1, cobertura: 1, extrusao: 1, revolucao: 1, varredura: 1 },
    TRANSFORMAR: { mover: 1, copiar: 1, espelhar: 1, girar: 1, matriz: 1, escala: 1, alinhar: 1, deslocar: 1, aparar: 1, aparar2: 1, "aparar-varios": 1, dividir: 1, apagar: 1, unir: 1, subtrair: 1, empurrar: 1,
      volprops: 1, pintar: 1, "remover-pintura": 1, "dividir-face": 1, elevar: 1, apoiar: 1,
      fixar: 1, desafixar: 1, similar: 1, "corresp-tipo": 1, juntas: 1, "alternar-uniao": 1, "unir-geo": 1, "desunir-geo": 1 },
    /* quem edita não "coloca": sem isto a aba dizia "Colocar Similar" */
    NOME_TRANSF: { similar: "Criar similar", "corresp-tipo": "Igualar tipo", juntas: "Juntas de parede", "alternar-uniao": "Alternar união", "unir-geo": "Unir geometria", "desunir-geo": "Desunir geometria" },
    TAM_MODIFICAR: TAM_MODIFICAR, FIXO: FIXO,
    _ferr: null, _abaOrigem: null, _tinhaCtx: false, CHAVE_ABA: "orcapro:bim:aba-contexto",
    /* js/bimbarraopcoes.js: a ferramenta armada mudou (null = nenhuma) */
    armou: function (sub, nome) {
      this._ferr = sub ? { sub: String(sub), nome: this.NOME_TRANSF[sub] || String(nome || sub), modo: this.CONTORNO[sub] ? "contorno" : (this.TRANSFORMAR[sub] ? "transformar" : "colocar") } : null;
    },
    /* "Ir para a aba Modificar ao escolher ferramenta ou peça" (Vista › Janelas › Interface do usuário): ligado por padrão */
    abaSegue: function (on) { if (on != null) lsSet(this.CHAVE_ABA, on ? null : "0"); return lsGet(this.CHAVE_ABA) !== "0"; },
    abaManual: function () { this._abaOrigem = null; },
    /* a aba em que a pessoa estava antes de a fita pular sozinha para a Modificar */
    abaBase: function () { var r = R(); return this._abaOrigem || (r ? r.abaAtiva() : ""); },
    _rotuloMod: function () {
      var f = this._ferr, c = this._ctx;
      if (f && f.modo === "contorno") return "Modificar | Contorno: " + f.nome;
      if (f && f.modo === "colocar") return "Modificar | Colocar " + f.nome;
      if (c) return "Modificar | " + c.rot;
      return f ? "Modificar | " + f.nome : "Modificar";
    },
    /* o estado da aba (comando em uso, contorno em desenho ou só peça selecionada: css/bim-padrao.css) e a ida e volta; roda dentro do antesDePintar (antes de a fita ler a aba ativa) */
    _seguirAba: function (raiz) {
      var r = R(), f = this._ferr, tem = !!(f || this._ctx), m = r.aba("modificar"); if (!m) return;
      m.rotulo = this._rotuloMod();
      var cor = f ? (f.modo === "contorno" ? "contorno" : "comando") : (tem ? "selecao" : "");
      if ((raiz.getAttribute("data-rv-contexto") || "") !== cor) { if (cor) raiz.setAttribute("data-rv-contexto", cor); else raiz.removeAttribute("data-rv-contexto"); }
      var chave = f ? f.sub : (tem ? "sel" : "");
      if (chave !== this._ctxChave) {
        var novaFerr = !!f && chave !== this._ctxChave;
        if (this.abaSegue()) {
          if (tem && (!this._tinhaCtx || novaFerr) && r.abaAtiva() !== "modificar") { this._abaOrigem = r.abaAtiva(); r.irPara("modificar"); }
          else if (!tem && this._tinhaCtx && this._abaOrigem && r.abaAtiva() === "modificar") r.irPara(this._abaOrigem);
        }
        if (!tem) this._abaOrigem = null;
        this._ctxChave = chave; this._tinhaCtx = tem;
      }
      /* quem desligou o "ir sozinha para a Modificar" vê as opções da ferramenta em qualquer aba */
      if (this.abaSegue()) raiz.removeAttribute("data-rv-aba-fixa"); else raiz.setAttribute("data-rv-aba-fixa", "1");
      if (raiz.getAttribute("data-rv-aba-ativa") !== r.abaAtiva()) raiz.setAttribute("data-rv-aba-ativa", r.abaAtiva());
    },
    /* O TAMANHO dos botões de um painel → ["g" | "m" | "p" | "i"] ou null (a regra de sempre do BimShell._tamanhos) */
    tamanhos: function (abaId, p) {
      if (!this.organizado()) return null;
      var self = this, ctx = !!(this._ferr || this._ctx);
      if (abaId === "modificar" && !this._ehCtx(p) && p.nome !== "Mais") return arr(p.comandos).map(function (cm) {
        var t = TAM_MODIFICAR[cm.id] || "p";
        /* com ferramenta ou seleção a Geometria fica só nos ícones: o lugar é dos painéis da peça */
        return ctx && t === "p" && p.nome === "Geometria" ? "i" : t;
      });
      var gd = GRANDES_DE[abaId + "|" + p.nome];
      if (gd) return arr(p.comandos).map(function (cm) { return gd[cm.id] ? "g" : "p"; });
      if (LIVRES[abaId]) return arr(p.comandos).map(function (cm) { return cm.grande ? "g" : "p"; });
      /* Vista › Janelas: quatro grandes (as que se procuram pelo nome) e o resto em ícone; com tudo grande o painel não cabia e virava só ícone */
      if (abaId === "vista" && p.nome === "Janelas") return arr(p.comandos).map(function (cm) { return { "fx-alternar-janelas": 1, "lado-a-lado": 1, "fx-interface": 1, "fx-tema-desenho": 1 }[cm.id] ? "g" : "i"; });
      void self; return null;
    },
    /* a ordem de recolher de um painel (js/bimshell.js _ajustarFita): maior = antes; -1 = por último */
    recolhe: function (abaId, nome) { return nome === FIXO ? -1 : ((RECOLHE[abaId] || {})[nome] || 0); },
    /* o painel "Selecionar" que abre TODA aba: o Modificar grande, aceso quando nenhuma ferramenta está armada. Nasce só na pintura (js/bimshell.js):
       o comando continua morando num lugar só, a aba Modificar */
    painelSelecionar: function () {
      var r = R(); if (!this.organizado() || !r.comando("fx-modificar")) return null;
      var cm = r.comando("fx-modificar"), d = r.disponibilidade("fx-modificar");
      return { nome: "Selecionar", comandos: [{ id: "fx-modificar", rotulo: str(cm.rotulo), linhas: [str(cm.rotulo)], icone: cm.icone || "quadrado", dica: str(cm.dica), tipo: "alterna", grande: true, pro: false,
        ativo: !this._ferr && !this._m2, habilitado: d.ok, motivo: d.motivo, emBreve: false, itens: [] }] };
    },
    _ctxObjs: null,
    _ctxCmd: function (id) {
      if (!this._ctxObjs) this._ctxObjs = {};
      if (!this._ctxObjs[id]) this._ctxObjs[id] = this._novo(id);
      return this._ctxObjs[id];
    },

    /* ============================================================ AÇÕES */
    _api: function () { var b = B(); try { return b && b.precisao ? b.precisao() : null; } catch (e) { return null; } },
    _exec: function (id) { var s = SH(); if (s && s.executar) return s.executar(id); var cm = CMD(); return cm ? cm.executar(id) : null; },
    _vx: function () { var g = G(); try { return g && g._bimVxEst ? g._bimVxEst() : null; } catch (e) { return null; } },
    _ativa2d: function () {
      var st = this._vx(), P2 = global.Bim2D;
      try { return st && P2 && P2.ehVista2d && P2.ehVista2d(st.ativa) ? st.ativa : null; } catch (e) { return null; }
    },
    _precisaSel: function (o) {
      var s = this._selecao();
      if (!s.length) { var t = "Selecione um ou mais elementos primeiro (clique; Ctrl+clique soma; arraste em janela)" + (o ? " e use " + o : "") + "."; status(t); toast(t, "aviso"); }
      return s;
    },
    /* Propriedades À VISTA: fora do recolhimento, na aba da frente do grupo, desenrolada se solta (js/bimdocaui.js) */
    _garantirProps: function () {
      var s = SH(); if (!s || !s._raiz) return;
      var dk = s.doca && s.doca();
      if (dk && dk.mostrar) { dk.mostrar("props"); return; }
      try { if (s._raiz.getAttribute("data-rv-lateral-off") === "1") s.alternarLateralFixa(false); } catch (e) {}
      s._raiz.removeAttribute("data-fx-sem-props");
    },
    /* foca um campo de Propriedades (o tubo: material e DN) — a edição é a que já existe lá */
    _focarProp: function (ids, texto) {
      var s = SH(), d = doc();
      this._garantirProps();
      var alvo = null;
      for (var i = 0; d && i < ids.length && !alvo; i++) alvo = d.querySelector('.rv-props [data-rv-p="' + ids[i] + '"]');
      if (!alvo) return false;
      try { alvo.scrollIntoView({ block: "center" }); } catch (e1) {}
      try { alvo.focus(); } catch (e2) {}
      alvo.classList.add("fx-realce");
      setTimeout(function () { try { alvo.classList.remove("fx-realce"); } catch (e3) {} }, 1600);
      status(texto);
      return true;
    },
    acoes: function () {
      var self = this, a = {};
      a["fx-modificar"] = function () {
        var n = 0, cm = CMD(); try { n = cm ? cm.cancelar() : 0; } catch (e) {}
        if (self._m2) { self.medir2d(false); n++; }
        /* a ferramenta de INSTALAÇÕES (tubo, aparelho, eletroduto…) não é ferramenta do desenho de precisão: sem isto o Modificar só apagava o botão da fita e ela seguia armada */
        try { if (global.BimInstUI && BimInstUI.sairDaFerramenta && BimInstUI.sairDaFerramenta()) n++; } catch (eI) {}
        var api = self._api(), d = doc();
        /* a ferramenta do editor (mover, copiar, parede…) sai pelo Esc dela, que não limpa a seleção quando há ferramenta */
        try { if (api && api.ferramenta && api.ferramenta() && d) d.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })); } catch (e2) {}
        status((n ? "Ferramenta solta. " : "") + "Modificar: clique seleciona, Ctrl+clique soma, arrastar faz janela; Esc limpa.");
        return true;
      };
      a["fx-propriedades"] = function () {
        var s = SH(); if (!s || !s._raiz) return false;
        var dk = s.doca && s.doca();
        if (dk) {
          /* com os painéis encaixáveis: recolhe na borda (a aba fina traz de volta) ou fixa de volta */
          var rec = !!(dk.layout() && dk.layout().rec.props);
          if (rec) dk.mostrar("props"); else dk.recolher("props", true);
          status(rec ? "Propriedades à vista." : "Propriedades recolhida na borda (a aba traz de volta; o botão também).");
          return true;
        }
        var off = s._raiz.getAttribute("data-rv-lateral-off") === "1" || s._raiz.getAttribute("data-fx-sem-props") === "1";
        if (off) { s._raiz.removeAttribute("data-fx-sem-props"); if (s._raiz.getAttribute("data-rv-lateral-off") === "1") s.alternarLateralFixa(false); }
        else { s._raiz.setAttribute("data-fx-sem-props", "1"); if (s._raiz.getAttribute("data-fx-sem-nav") === "1") s.alternarLateralFixa(true); }
        self._relayout();
        status(off ? "Propriedades à vista." : "Propriedades escondida (o botão traz de volta).");
        return true;
      };
      a["fx-filtro-selecao"] = function () { return self.filtroSelecao(); };
      a["fx-copiar-area"] = function () {
        var api = self._api(), ids = [];
        try { ids = api && api.selecao ? api.selecao() : []; } catch (e) { ids = []; }
        if (!ids.length) {
          var t = self._selecao().length ? "A área de transferência leva elementos modelados aqui; a peça do IFC importado não se copia (o arquivo é de outro programa)." : "Selecione o que vai copiar.";
          status(t); toast(t, "aviso"); return true;
        }
        self._clip = { ids: ids.slice(), em: Date.now() };
        status(ids.length + (ids.length === 1 ? " elemento copiado" : " elementos copiados") + " para a área de transferência. Colar pede o ponto base e o destino.");
        return true;
      };
      a["fx-colar"] = function () {
        var clip = self._clip, b = B();
        if (!clip || !clip.ids.length) { var t = "A área de transferência está vazia: selecione e use Copiar (Ctrl+C) antes."; status(t); toast(t, "aviso"); return true; }
        var feitos = []; try { feitos = b.selecionar(clip.ids.map(function (i) { return "edit:" + i; }), "trocar") || []; } catch (e) { feitos = []; }
        if (!feitos.length) { var t2 = "Os elementos copiados não existem mais no modelo (apagados ou desfeitos)."; status(t2); toast(t2, "aviso"); self._clip = null; return true; }
        self._exec("copiar");
        status("Colar: clique o ponto base e depois o destino (" + feitos.length + (feitos.length === 1 ? " elemento" : " elementos") + "). Esc encerra.");
        return true;
      };
      a["fx-colar-alinhado"] = function () {
        var clip = self._clip, b = B();
        if (clip && clip.ids.length) { try { b.selecionar(clip.ids.map(function (i) { return "edit:" + i; }), "trocar"); } catch (e) {} }
        if (!self._selecao().length) { var t = "Copie (ou selecione) o grupo que vai colar nos níveis."; status(t); toast(t, "aviso"); return true; }
        self._exec("colar-niveis");
        return true;
      };
      a["fx-excluir"] = function () {
        var s = self._precisaSel("Excluir"); if (!s.length) return true;
        var si = SI(); if (si && si.apagar) { si.apagar(si.alvos ? si.alvos() : s); return true; }
        return false;
      };
      a["fx-ocultar"] = function () { var si = SI(), s = self._precisaSel("Ocultar"); if (s.length && si) si.ocultar(si.alvos()); return true; };
      a["fx-isolar"] = function () { var si = SI(), s = self._precisaSel("Isolar"); if (s.length && si) si.isolar(si.alvos()); return true; };
      a["fx-restaurar-temp"] = function () { var si = SI(); if (si && si.mostrarTodos) si.mostrarTodos(); else { var b = B(); if (b && b.restaurarVisibilidade) b.restaurarVisibilidade(); status("Tudo visível de novo."); } return true; };
      a["fx-sobrepor"] = function () {
        if (self._ativa2d()) return self._exec("vg-vista") !== false;
        var t = "Sobrepor gráficos vale na vista 2D (planta, corte, elevação): abra uma e use de novo. No 3D, use Vista › Gráficos › Cores por categoria (a sobreposição por elemento ainda não existe).";
        status(t); toast(t, "aviso"); return true;
      };
      a["fx-filtros"] = function () {
        if (self._ativa2d()) return self._exec("vg-vista") !== false;
        var t = "Os filtros da vista ficam na Visibilidade/Gráficos da vista 2D (aba Filtros): abra uma planta, corte ou elevação e use de novo.";
        status(t); toast(t, "aviso"); return true;
      };
      a["fx-caixa-selecao"] = function () { self.caixaSelecao(); return true; };

      a["fx-linhas-finas"] = function (e) { self.linhasFinas(e && e.ligado != null ? !!e.ligado : null); return true; };
      a["fx-vista-3d"] = function () {
        var g = G(), b = B();
        try { if (g && g._bimVxAtivar) g._bimVxAtivar("3d"); } catch (e) {}
        try { if (b && b.home) b.home(); } catch (e2) {}
        status("Vista {3D}: o modelo inteiro enquadrado.");
        return true;
      };
      /* RECUPERAR VISTA 3D: a vista {3D} na frente (numa aba de ponto de vista o 3D principal nem desenha) e o BIM desliga o que esconde */
      a["fx-recuperar-vista"] = function () {
        var g = G(), b = B(), r = null;
        try { if (g && g._bimVxAtivar) g._bimVxAtivar("3d"); } catch (e) {}
        try { r = (b && b.recuperarVista) ? b.recuperarVista({ origem: "comando" }) : null; } catch (e2) { r = null; }
        if (!r || !r.ok) { status("O 3D não está aberto — abra um modelo ou a área de teste."); return true; }
        status(r.feito.length ? "Vista 3D recuperada (" + r.feito.join(", ") + "). O modelo inteiro está enquadrado." : "Vista 3D recuperada: nada estava escondendo o modelo. O modelo inteiro está enquadrado.");
        return true;
      };
      a["fx-carimbo"] = function () {
        var st = self._vx(), v = null, g = G(), s = SH();
        if (st) st.lista.forEach(function (x) { if (x.id === st.ativa && x.tipo === "folha") v = x; });
        if (v) {
          try { self._garantirProps(); } catch (e) {}
          status("Carimbo da folha \"" + (v.nome || "") + "\": os campos estão em Propriedades.");
          return true;
        }
        try { if (g && g.bimPranchas) g.bimPranchas(); } catch (e2) {}
        status("Abra uma folha nas Pranchas: os campos do carimbo aparecem em Propriedades.");
        return true;
      };
      a["fx-alternar-janelas"] = function () { self.menuJanelas(); return true; };
      a["fx-fechar-inativas"] = function () {
        var st = self._vx(), g = G(); if (!st || !g || !g._bimVxFechar) return false;
        var fora = st.lista.filter(function (v) { return v.id !== st.ativa; }).map(function (v) { return v.id; });
        fora.forEach(function (id) { try { g._bimVxFechar(id); } catch (e) {} });
        var vivas = st.lista.length;
        status(fora.length ? fora.length + (fora.length === 1 ? " vista inativa fechada" : " vistas inativas fechadas") + (vivas ? "." : " — fica a {3D}.") : "Nenhuma vista inativa para fechar.");
        return true;
      };
      a["fx-guia-vistas"] = function () {
        var st = self._vx(), g = G(); if (!st || !g || !g._bimVxLayout) return false;
        st.lado = false; st.max = null; g._bimVxLayout();
        status("Vistas em guias: uma de cada vez (Vistas lado a lado volta à grade).");
        return true;
      };
      a["fx-tema-desenho"] = function () {
        var s = SH(); if (!s || !s.trocarTemaDesenho) return false;
        var t = s.trocarTemaDesenho(); status("Área de desenho " + (t === "escuro" ? "escura" : "clara") + " (a interface, a folha e o PDF continuam como estão)."); return true;
      };
      a["fx-interface"] = function () { self.menuInterface(); return true; };
      /* contextuais */
      a["ctx-tipo"] = function () {
        if (self._ctx && self._ctx.k !== "geral" && self._focarProp(["itp:material", "it:material", "ik:dn", "ik:material"], "Tipo/material do elemento em Propriedades: a troca vale para a seleção (um Ctrl+Z).")) return true;
        var si = SI(); if (si && si.trocarTipo) { si.trocarTipo(); return true; }
        return false;
      };
      a["ctx-dn"] = function () {
        if (self._focarProp(["it:dn", "ik:dn"], "Diâmetro/tamanho em Propriedades: escolha na lista (um Ctrl+Z desfaz).")) return true;
        var t = "Este elemento não tem diâmetro para trocar."; status(t); toast(t, "aviso"); return true;
      };
      a["ctx-girar90"] = function () {
        if (global.BimGirar90 && BimGirar90.girar(90)) return true;
        var t = "Selecione uma peça solta para girar (a porta e a janela seguem a parede)."; status(t); toast(t, "aviso"); return true;
      };
      /* a ação mora AQUI (como as outras ctx-*): a que o js/andaimeui.js punha no registro caía fora — a aba contextual só existe com seleção e o
         BimCmd recusa id que não está na fita —, e o botão respondia "ainda não está disponível nesta versão" (visto na tela em 23/12/2026) */
      a["ctx-andaime-pranchas"] = function () {
        var AU = global.AndaimeUI;
        if (!AU || !AU.pranchasExecutivas) { var tA = "Pranchas do andaime: o módulo não carregou."; status(tA); toast(tA, "erro"); return true; }
        try { AU.pranchasExecutivas(); } catch (eAP) { toast("Andaime: " + (eAP && eAP.message ? eAP.message : eAP), "erro", 8000); }
        return true;
      };
      a["ctx-sel-tipo"] = function () { return self._selPor("tipo"); };
      a["ctx-sel-cat"] = function () { return self._selPor("cat"); };
      /* SELECIONAR A REDE (js/hidselredeui.js): o trecho, o sistema, o mesmo DN, isolar e trocar sistema */
      a["ctx-sel-trecho"] = function () { var u = global.HidSelRedeUI; return !!u && (u.selecionarTrecho() || true); };
      a["ctx-sel-sistema"] = function () { var u = global.HidSelRedeUI; return !!u && (u.selecionarSistema() || true); };
      a["ctx-sel-dn"] = function () { var u = global.HidSelRedeUI; return !!u && (u.selecionarDn() || true); };
      a["ctx-isolar-sistema"] = function () { var u = global.HidSelRedeUI; return !!u && (u.isolarSistema() || true); };
      a["ctx-trocar-sistema"] = function () { var u = global.HidSelRedeUI; return !!u && (u.trocarSistema() || true); };
      a["ctx-nome-prumada"] = function () { var u = global.HidEtiquetasUI; return !!u && (u.nomePrumada() || true); };   /* nome da prumada (js/hidetiquetasui.js) */
      a["ctx-hid-pavimentos"] = function () { var u = global.HidPavimentosUI; return !!u && (u.abrir() || true); };   /* copiar para pavimentos (js/hidpavimentosui.js) */
      a["ctx-hid-atribuir-pav"] = function () { var u = global.HidPavimentosUI; return !!u && (u.abrirAtribuir() || true); };   /* atribuir pavimento (js/hidpavimentosui.js) */
      /* P3 (junção 18/10/2026): os que eram "em breve" e agora fazem */
      a["fx-medir-longo"] = function () { return self.medirAoLongo(); };
      a["fx-mao"] = function () { var u = global.FerramaoUI; if (!u) { self._aviso("Ferramentas na mão: o módulo js/ferramaoui.js não carregou."); return true; } u.abrir(); return true; };
      a["fx-linhas-ocultas-exibir"] = function () { return self.linhasOcultas(true); };
      a["fx-linhas-ocultas-remover"] = function () { return self.linhasOcultas(false); };
      a["fx-titulo-folha"] = function () { return self.tituloFolha(); };
      a["ctx-inclinacao"] = function () { return self.inclinacaoTela(); };
      a["ctx-isolamento"] = function () { return self.isolamentoTela(); };
      a["ctx-conectar"] = function () { return self.conectarTela(); };
      a["ctx-ajustar-caixa"] = function () { return self.ajustarCaixaTela(); };
      a["ctx-conectar-altura"] = function () { return self.conectarAlturaTela(); };
      /* EDITAR TUBO (js/hideditarui.js) */
      ["dividir", "unir", "estender", "desvio", "alinhar", "inspecao", "unirconexao"].forEach(function (k) { a["ctx-ed-" + k] = function () { var E = global.HidEditarUI; if (E && E.fita) return E.fita(k); self._aviso("Editar tubo: o módulo js/hideditarui.js não carregou."); return true; }; });
      /* os SUBMENUS da organização: o botão abre a lista das variantes (cada uma é um comando de verdade, com a ação e a
         disponibilidade dele) */
      this.grupos().forEach(function (g) { a[g.grupo] = function () { return self.menuGrupo(g.grupo); }; });
      /* os atalhos: executam o comando de verdade */
      FX.concat(CTX).forEach(function (cm) {
        if (!cm.alias || a[cm.id]) return;
        a[cm.id] = function () {
          var cmd = CMD(), res = cmd ? cmd.executar(cm.alias) : null;
          if (res && !res.ok && res.motivo) { status(res.motivo); toast(res.motivo, "aviso"); }
          return true;
        };
      });
      return a;
    },
    /* a TRENA: no 3D é a de sempre (`orig` = a ação que o gestao.js registrou); com uma planta/corte/elevação ativa, a
       medida da vista 2D. ⚠ Na vista 2D quem manda é o `_m2` (a medida de verdade), NÃO o `e.ligado` do BimCmd: o Esc da
       medida a encerra sem repintar a fita, e o estado "ligado" do botão ficava velho — o clique seguinte desligava o que já
       estava desligado e a Trena só começava no segundo clique. O botão é acertado pelo que a medida fez. */
    medirTrena: function (e, orig) {
      if (this._ativa2d()) {
        var on = !(this._m2 && !this._m2.longo);
        this.medir2d(on);
        try { var r = R(); if (r && r.comando("medir")) r.setAtivo("medir", on); } catch (eT) {}
        return true;
      }
      if (this._m2) this.medir2d(false);
      return orig ? orig(e) : false;
    },
    /* os submenus declarados em ORG: [{ grupo, rotulo, disc, itens }] */
    grupos: function () {
      var l = [];
      ORG.forEach(function (o) { arr(o.paineis).forEach(function (p) { arr(p.ids).forEach(function (id) { if (id && typeof id === "object") l.push(id); }); }); });
      return l;
    },
    menuGrupo: function (id) {
      var self = this, r = R(), cm = r ? r.comando(id) : null; if (!cm) return false;
      var itens = [{ tit: str(cm.rotulo).replace(/\s*\n\s*/g, " ") }].concat(arr(cm.itens).map(function (it) {
        var d = r.disponibilidade(it.id), tec = self.tecla(it.id);
        return { id: it.id, rot: str(it.rotulo).replace(/\s*\n\s*/g, " "), dir: tec || "", check: it.tipo === "alterna" ? r.ativo(it.id) : null,
          off: d.ok || d.emBreve ? "" : d.motivo,
          fn: function () { self._exec(it.id); } };
      }));
      this._abrirMenu(this._ancora(id), itens, "grupo");
      return true;
    },
    _selPor: function (k) {
      var si = SI(), s = this._selecao();
      if (!s.length || !si || !si.selecionarPor) { this._precisaSel(); return true; }
      var r = si.selecionarPor(s[s.length - 1], k, "projeto", null, false);
      if (!r || !r.length) status("Nenhum outro elemento com o mesmo " + (k === "tipo" ? "tipo" : "categoria") + " para selecionar.");
      return true;
    },

    /* ---- CAIXA DE SELEÇÃO (BX) ---- */
    caixaSelecao: function () {
      var s = this._precisaSel("a Caixa de seleção (BX)"); if (!s.length) return { ok: false, motivo: "sem selecao" };
      var b = B(), g = G();
      if (!b || !b.caixaUids || !b.caixaCorteEm) { status("A caixa de seleção precisa do visualizador 3D carregado."); return { ok: false }; }
      var cx = b.caixaUids(s);
      if (!cx) { var t = "Os elementos selecionados não têm geometria no 3D (anotação, cota ou vista)."; status(t); toast(t, "aviso"); return { ok: false, motivo: "sem geometria" }; }
      /* folga de 5% (mín. 10 cm) para a peça não encostar no plano de corte */
      var dx = Math.max(0.1, (cx.max[0] - cx.min[0]) * 0.05), dy = Math.max(0.1, (cx.max[1] - cx.min[1]) * 0.05), dz = Math.max(0.1, (cx.max[2] - cx.min[2]) * 0.05);
      var min = [cx.min[0] - dx, cx.min[1] - dy, cx.min[2] - dz], max = [cx.max[0] + dx, cx.max[1] + dy, cx.max[2] + dz];
      try { if (g && g._bimVxAtivar && g._bimVxEst && g._bimVxEst().ativa !== "3d") g._bimVxAtivar("3d"); } catch (e) {}
      var ok = !!b.caixaCorteEm(min, max, [0.62, 0.48, 0.62]);
      try { var r = R(); if (r && ok) { r.setAtivo("caixa-corte", true); } } catch (e2) {}
      status(ok ? "Caixa de seleção: " + s.length + (s.length === 1 ? " elemento isolado" : " elementos isolados") + " na vista {3D} por uma caixa de corte justa. Desligue a Caixa de corte (tecla C) para ver tudo." : "Não consegui ligar a caixa de corte.");
      return { ok: ok, min: min, max: max, n: s.length };
    },

    /* ============================================================ P3 (junção 18/10/2026): os que eram "em breve"
     * Motores PUROS (Node: tools/test-bimfita.js [7]) + a tela de cada um. Nada de número de norma: a inclinação é a
     * que a pessoa digita; o TOL_NO é o mesmo do js/biminst.js. */
    /* comprimento de uma polilinha [{x,y}] (m) */
    comprimentoPolilinha: function (pts) {
      var s = 0, l = arr(pts);
      for (var i = 1; i < l.length; i++) { var dx = l[i].x - l[i - 1].x, dy = l[i].y - l[i - 1].y; s += Math.sqrt(dx * dx + dy * dy); }
      return s;
    },
    /* a soma 3D dos TUBOS (trechos) entre os uids; o resto é contado à parte */
    comprimentoTubos: function (estado, uids) {
      var por = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { por["edit:" + t.id] = t; });
      var tot = 0, n = 0, outros = 0;
      arr(uids).forEach(function (u) { var t = por[u]; if (!t || !t.p1 || !t.p2) { outros++; return; } tot += d3(t.p1, t.p2); n++; });
      return { total: tot, n: n, outros: outros };
    },
    /* TÍTULO DA VISTA na folha: ix = o bloco selecionado (−1 = nenhum). Devolve uma CÓPIA da folha. */
    titulosNaFolha: function (folha, ix) {
      var f = JSON.parse(JSON.stringify(folha || {})), bl = arr(f.blocos), vps = [];
      bl.forEach(function (b, i) { if (b && b.tipo === "viewport") vps.push(i); });
      if (!vps.length) return { n: 0, folha: f, msg: "Esta folha não tem vista posicionada: arraste uma planta ou um corte do Navegador para ela (ou Folhas › Posicionar vista)." };
      if (ix >= 0 && bl[ix] && bl[ix].tipo === "viewport") {
        var on = bl[ix].mostrarTitulo === false;
        bl[ix].mostrarTitulo = on;
        return { n: 1, folha: f, acao: on ? "mostrar" : "ocultar", msg: "Título da vista \"" + (bl[ix].tituloVista || "") + "\" " + (on ? "posto na folha." : "escondido (o botão traz de volta).") };
      }
      var n = 0; vps.forEach(function (i) { if (bl[i].mostrarTitulo === false) { bl[i].mostrarTitulo = true; n++; } });
      return { n: n, folha: f, acao: "mostrar", msg: n ? "Título posto em " + n + (n === 1 ? " vista" : " vistas") + " da folha." : "Todas as vistas desta folha já mostram o título (selecione uma vista na folha para esconder o dela)." };
    },
    _trechos: function (estado) { var o = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { if (t && t.id != null) o[t.id] = t; }); return o; },
    /* INCLINAÇÃO: a ponta final (p2) desce a partir da inicial (p1) — esgoto e pluvial escoam de p1 para p2 — e as
       pontas dos outros trechos que estavam nela vão junto (BimInst.moverCota). Vários trechos: um depois do outro,
       sobre a geometria já mudada (a cadeia acompanha). */
    opsInclinacao: function (BI, estado, ids, pct) {
      var p = Number(String(pct == null ? "" : pct).replace(",", "."));
      if (String(pct == null ? "" : pct).trim() === "" || !isFinite(p) || p < 0 || p > 100) return { ok: false, erro: "Inclinação inválida: digite de 0 a 100 (%).", ops: [] };
      if (!BI || !BI.moverCota) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [] };
      var tr = arr(estado && estado.instalacoes && estado.instalacoes.trechos).map(function (t) { var o = {}; for (var k in t) if (t.hasOwnProperty(k)) o[k] = t[k]; o.p1 = cp3(t.p1); o.p2 = cp3(t.p2); return o; });
      var est = { instalacoes: { trechos: tr } }, por = {}, saida = {}, ordem = [], n = 0;
      tr.forEach(function (t) { por[t.id] = t; });
      for (var i = 0; i < arr(ids).length; i++) {
        var t = por[ids[i]]; if (!t) continue;
        var Lh = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2));
        if (!(Lh > TOL_NO)) return { ok: false, erro: "O trecho " + t.id + " é vertical (prumada): inclinação não se aplica.", ops: [] };
        var r = BI.moverCota(est, t.id, "p2", r4(t.p1.y - Lh * p / 100));
        if (!r || !r.ok) return { ok: false, erro: (r && r.erro) || "A inclinação não coube.", ops: [] };
        r.ops.forEach(function (o) { var w = por[o.id]; if (w) { w.p1 = cp3(o.p1); w.p2 = cp3(o.p2); } if (!saida[o.id]) ordem.push(o.id); saida[o.id] = o; });
        n++;
      }
      if (!n) return { ok: false, erro: "Selecione um tubo para mudar a inclinação.", ops: [] };
      return { ok: true, n: n, ops: ordem.map(function (k) { return saida[k]; }) };
    },
    /* ISOLAMENTO: o próximo da lista do material (cobre: sem ⇄ com; duto de chapa: sem ⇄ colada). Material sem as duas
       opções não muda e diz por quê (o PVC não tem; o cobre frigorígeno é sempre isolado). */
    opsIsolamento: function (BI, estado, ids) {
      if (!BI || !BI.MATERIAIS) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [], nao: [] };
      var por = this._trechos(estado), ops = [], nao = [], vistos = {};
      arr(ids).forEach(function (id) {
        var t = por[id]; if (!t) return;
        var M = BI.MATERIAIS[t.material] || {}, isos = arr(M.isos), nome = M.nome || t.material;
        if (isos.length < 2) { var m = isos.length ? nome + ": sempre " + (isos[0] === "com" ? "isolado" : isos[0]) : nome + ": não tem opção de isolamento"; if (!vistos[m]) { vistos[m] = 1; nao.push(m); } return; }
        var at = isos.indexOf(t.iso) >= 0 ? t.iso : (isos.indexOf(M.iso) >= 0 ? M.iso : isos[0]);
        ops.push({ op: "instAlterar", id: t.id, iso: isos[(isos.indexOf(at) + 1) % isos.length] });
      });
      if (!ops.length) return { ok: false, erro: nao.length ? "Nada mudou — " + nao.join("; ") + "." : "Selecione um tubo para pôr ou tirar o isolamento.", ops: [], nao: nao };
      return { ok: true, ops: ops, nao: nao };
    },
    /* CONECTAR A: a ponta LIVRE do 1º trecho vai até o 2º — à ponta dele (a mais perto) ou ao MEIO (o 2º é dividido no
       nó, BimInst.dividirTrecho). Mesmo sistema; já ligados (≤ TOL_NO) não faz nada. */
    opsConectar: function (BI, estado, idA, idB) {
      if (!BI || !BI.opDoTrecho || !BI.dividirTrecho) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [] };
      var tr = arr(estado && estado.instalacoes && estado.instalacoes.trechos), por = this._trechos(estado), A = por[idA], Bt = por[idB];
      if (!A || !Bt || A === Bt) return { ok: false, erro: "Selecione dois tubos: o que vai ligar e, com Ctrl+clique, o de destino.", ops: [] };
      if (A.sistema !== Bt.sistema) return { ok: false, erro: "Os tubos são de sistemas diferentes (" + A.sistema + " × " + Bt.sistema + "): não se ligam.", ops: [] };
      /* já têm um nó em comum: não liga de novo (senão a ponta livre do outro lado viraria um triângulo) */
      if (["p1", "p2"].some(function (k) { return d3(A[k], Bt.p1) <= TOL_NO || d3(A[k], Bt.p2) <= TOL_NO; })) return { ok: false, erro: "Os dois tubos já estão ligados.", ops: [] };
      var livre = function (k) { return !tr.some(function (o) { return o.id !== A.id && (d3(o.p1, A[k]) <= TOL_NO || d3(o.p2, A[k]) <= TOL_NO); }); };
      var pontas = ["p1", "p2"].filter(livre);
      if (!pontas.length) return { ok: false, erro: "O 1º tubo não tem ponta livre: as duas já estão ligadas.", ops: [] };
      var mel = null;
      pontas.forEach(function (k) {
        var E = A[k];
        ["p1", "p2"].forEach(function (kb) { var d = d3(E, Bt[kb]); if (!mel || d < mel.d) mel = { k: k, d: d, P: cp3(Bt[kb]), meio: false }; });
        var v = { x: Bt.p2.x - Bt.p1.x, y: Bt.p2.y - Bt.p1.y, z: Bt.p2.z - Bt.p1.z }, L2 = v.x * v.x + v.y * v.y + v.z * v.z;
        if (L2 > 0) {
          var s = ((E.x - Bt.p1.x) * v.x + (E.y - Bt.p1.y) * v.y + (E.z - Bt.p1.z) * v.z) / L2;
          if (s > 0.001 && s < 0.999) { var P = { x: Bt.p1.x + v.x * s, y: Bt.p1.y + v.y * s, z: Bt.p1.z + v.z * s }, dm = d3(E, P); if (dm < mel.d - 1e-9) mel = { k: k, d: dm, P: P, meio: true }; }
        }
      });
      if (mel.d <= TOL_NO) return { ok: false, erro: "Os dois tubos já estão ligados.", ops: [] };
      var ops = [];
      if (mel.meio) {
        var dv = BI.dividirTrecho(estado, Bt.id, mel.P);
        if (!dv || dv.length !== 2) return { ok: false, erro: "Não deu para dividir o 2º tubo nesse ponto (perto demais da ponta).", ops: [] };
        ops = ops.concat(dv); mel.P = cp3(dv[0].p2);
      }
      var oA = BI.opDoTrecho(A); oA[mel.k] = cp3(mel.P);
      if (oA.continua === mel.k) delete oA.continua; else if (oA.continua === "ambos") oA.continua = mel.k === "p1" ? "p2" : "p1";
      if (!(d3(oA.p1, oA.p2) > TOL_NO)) return { ok: false, erro: "O 1º tubo ficaria sem comprimento.", ops: [] };
      ops.push(oA);
      return { ok: true, ops: ops, meio: mel.meio, ponta: mel.k, d: mel.d };
    },
    /* ---- as telas ---- */
    _estadoEd: function () { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } },
    _trechosSel: function () { var por = this._trechos(this._estadoEd()), out = []; this._selecao().forEach(function (u) { var id = String(u).replace(/^edit:/, ""); if (/^edit:/.test(u) && por[id] && out.indexOf(id) < 0) out.push(id); }); return out; },
    _despachar: function (ops, rotulo) {
      var PU = global.BimPropsUI, b = B();
      /* op "trecho" (inclinação, conectar) vai SEMPRE em lote: o despachar de uma op só manda pelo b2Op, que não é das instalações */
      var lote = ops.some(function (o) { return o && o.op === "trecho"; });
      try { if (PU && PU.despachar && !lote) return !!PU.despachar(ops, rotulo); } catch (e) {}
      try { return !!(b && b.editarLote && b.editarLote({ op: "lote", id: "fx-" + Date.now().toString(36), origem: "fita", pedido: rotulo, ops: ops })); } catch (e2) { return false; }
    },
    _aviso: function (t) { status(t); toast(t, "aviso"); },
    medirAoLongo: function () {
      if (this._ativa2d()) { this.medir2d(!(this._m2 && this._m2.longo), true); return true; }
      if (this._m2) this.medir2d(false);
      var r = this.comprimentoTubos(this._estadoEd(), this._selecao());
      if (!r.n) { this._aviso("Medir ao longo: abra uma planta, corte ou elevação (cada clique soma um trecho) ou selecione tubos no 3D (soma o comprimento deles)."); return true; }
      var t = "Ao longo: " + (Math.round(r.total * 1000) / 1000).toFixed(3).replace(".", ",") + " m em " + r.n + (r.n === 1 ? " tubo" : " tubos") + (r.outros ? " (" + r.outros + " outro(s) elemento(s) da seleção fora da soma)" : "") + ".";
      this._medLongo = r; status(t);
      return true;
    },
    linhasOcultas: function (on) {
      var b = B(), s = this._selecao(), g = G();
      if (!b || !b.linhasOcultas) { status("As linhas ocultas precisam do visualizador 3D carregado."); return false; }
      if (on) {
        if (!s.length) { this._precisaSel("Exibir linhas ocultas"); return true; }
        try { if (g && g._bimVxAtivar && g._bimVxEst && g._bimVxEst().ativa !== "3d") g._bimVxAtivar("3d"); } catch (e) {}
        var n = b.linhasOcultas(s, true);
        var cortou = false; try { cortou = !!(b.linhasOcultasEstado && b.linhasOcultasEstado().cortou); } catch (eC) {}
        if (n) status("Linhas ocultas: as arestas de " + n + (n === 1 ? " elemento" : " elementos") + " tracejadas no {3D}, também o que está atrás de outro." + (cortou ? " A seleção é grande: o resto ficou de fora (selecione menos)." : "") + " Remover linhas ocultas tira.");
        else this._aviso("Os selecionados não têm geometria no 3D (anotação, cota ou vista).");
        return true;
      }
      var n2 = b.linhasOcultas(s.length ? s : null, false);
      status(n2 ? "Linhas ocultas removidas de " + n2 + (n2 === 1 ? " elemento." : " elementos.") : "Nenhuma linha oculta para remover" + (s.length ? " nos selecionados." : "."));
      return true;
    },
    tituloFolha: function () {
      var st = this._vx(), v = null, g = G(), Fo = global.BimFolhaUI;
      if (st) st.lista.forEach(function (x) { if (x.id === st.ativa && x.tipo === "folha") v = x; });
      var a = v && Fo && Fo.achar ? Fo.achar(v.id) : null;
      if (!a) {
        try { if (g && g.bimPranchas) g.bimPranchas(); } catch (e) {}
        status("Título da vista: abra uma folha. Com uma vista posicionada selecionada, mostra ou esconde o título dela; sem seleção, põe o título em todas.");
        return true;
      }
      var ix = Fo._sel && Fo._sel.id === v.id ? Fo._sel.ix : -1, r = this.titulosNaFolha(a.folha, ix);
      if (r.n) { Fo.gravarFolha(a, r.folha); Fo.pintar(v.id); if (ix >= 0 && Fo._pintarProps) Fo._pintarProps(); }
      status(r.msg);
      return true;
    },
    inclinacaoTela: function () {
      var ids = this._trechosSel(), self = this, est = this._estadoEd();
      if (!ids.length) { this._aviso("Inclinação: selecione um ou mais tubos."); return true; }
      var t = this._trechos(est)[ids[0]], Lh = t ? Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)) : 0;
      var atual = Lh > TOL_NO ? (Math.round((t.p1.y - t.p2.y) / Lh * 10000) / 100) : 0;
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal("Inclinação do trecho", '<label style="display:flex;gap:8px;align-items:center">Inclinação (%) <input data-fx-incl type="text" inputmode="decimal" style="width:7em" value="' + esc(String(atual).replace(".", ",")) + '"></label>' +
        '<p class="muted" style="margin:8px 0 0">' + ids.length + (ids.length === 1 ? " trecho" : " trechos") + ". A ponta final desce a partir da inicial (esgoto e pluvial escoam da inicial para a final); as pontas ligadas nela vão junto. Um Ctrl+Z desfaz.</p>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Aplicar", onClick: function () { var d = doc(), inp = d && d.querySelector("[data-fx-incl]"), v = inp ? inp.value : ""; global.UI.fecharModal(); self.aplicarInclinacao(ids, v); } }
      ]);
      return true;
    },
    aplicarInclinacao: function (ids, pct) {
      var r = this.opsInclinacao(global.BimInst, this._estadoEd(), ids, pct);
      if (!r.ok) { this._aviso(r.erro); return r; }
      if (!this._despachar(r.ops, "Inclinação")) { this._aviso("O editor recusou a mudança de inclinação."); return { ok: false }; }
      status("Inclinação " + String(pct).replace(".", ",") + " % em " + r.n + (r.n === 1 ? " trecho" : " trechos") + " (" + r.ops.length + " trecho(s) acompanharam). Um Ctrl+Z desfaz.");
      return r;
    },
    isolamentoTela: function () {
      var ids = this._trechosSel();
      if (!ids.length) { this._aviso("Isolamento: selecione um ou mais tubos."); return true; }
      var r = this.opsIsolamento(global.BimInst, this._estadoEd(), ids);
      if (!r.ok) { this._aviso(r.erro); return true; }
      if (!this._despachar(r.ops, "Isolamento")) { this._aviso("O editor recusou a troca do isolamento."); return true; }
      status("Isolamento trocado em " + r.ops.length + (r.ops.length === 1 ? " trecho" : " trechos") + " (" + r.ops.map(function (o) { return o.iso; }).join(", ") + ")" + (r.nao.length ? "; sem mudança — " + r.nao.join("; ") : "") + ".");
      return true;
    },
    conectarTela: function () {
      var ids = this._trechosSel();
      if (ids.length < 2) { this._aviso("Conectar a: selecione o tubo que vai ligar e, com Ctrl+clique, o tubo de destino; depois clique em Conectar a."); return true; }
      var r = this.opsConectar(global.BimInst, this._estadoEd(), ids[0], ids[1]);
      if (!r.ok) { this._aviso(r.erro); return true; }
      if (!this._despachar(r.ops, "Conectar a")) { this._aviso("O editor recusou a ligação."); return true; }
      status("Ligado: a ponta livre do " + ids[0] + " foi " + (r.meio ? "ao meio do " + ids[1] + " (dividido no nó)" : "à ponta do " + ids[1]) + ". Um Ctrl+Z desfaz.");
      return true;
    },

    /* N23 (23/10/2026): CONECTAR PELA ALTURA DE REFERÊNCIA — o motor é o js/biminstconectar.js (a cota é a do tubo de destino, a rota é
       ortogonal e o encaixe das conexões é conferido); recusado, a mensagem diz o que falta */
    /* AJUSTAR A CAIXA AO TUBO (15/12/2026): o motor é o js/hidselrede.js (ajustarCaixaAoTubo); aqui só a seleção, o despacho e o recado */
    ajustarCaixaTela: function () {
      var HSR = global.HidSelRede, b = B();
      if (!HSR || !HSR.ajustarCaixaAoTubo || !b || !b.familiaAvaliar) { this._aviso("O motor de ajuste da caixa (js/hidselrede.js) não carregou nesta página."); return true; }
      var r = HSR.ajustarCaixaAoTubo(this._estadoEd(), function (f, t, i) { return b.familiaAvaliar(f, t, i); }, this._selecao());
      if (!r.ok) { this._aviso(r.erro); return true; }
      if (r.ops.length && !this._despachar(r.ops, "Ajustar caixa ao tubo")) { this._aviso("O editor recusou o ajuste da caixa."); return true; }
      status(r.texto + (r.ops.length ? " Um Ctrl+Z desfaz." : ""));
      return true;
    },
    conectarAlturaTela: function () {
      var ids = this._trechosSel(), MC = global.BimInstConectar;
      if (ids.length < 2) { this._aviso("Conectar pela altura: selecione o tubo que vai ligar e, com Ctrl+clique, o tubo de destino (a cota de referência é a dele); depois clique em Conectar pela altura."); return true; }
      if (!MC || !MC.conectarRef) { this._aviso("O motor de conexão pela altura (js/biminstconectar.js) não carregou nesta página."); return true; }
      var r = MC.conectarRef(this._estadoEd(), ids[0], ids[1]);
      if (!r.ok) { this._aviso(r.erro); return true; }
      if (!this._despachar(r.ops, "Conectar pela altura")) { this._aviso("O editor recusou a ligação."); return true; }
      status("Ligado na cota " + String(r.cota).replace(".", ",") + " m do " + ids[1] + " (" + (r.ligacao === "juncao45" ? "junção 45°" : r.ligacao === "te" ? "tê no meio dele" : "na ponta dele") + "), em " + (r.rota.length - 1) + " trecho(s) ortogonais" + (r.avisos.length ? " — " + r.avisos.join("; ") : "") + ". Um Ctrl+Z desfaz.");
      return true;
    },

    /* ---- MEDIR NA VISTA 2D ----
     * Dois cliques na planta/corte/elevação ativa: a distância (e o Δ em x e y) na barra de status e um traço
     * provisório com o valor. A coordenada do desenho é a do mundo (m). Snap nas pontas das linhas do próprio
     * desenho (10 px). Esc, Modificar ou trocar de vista encerram; a medida não vai para o modelo. */
    _m2: null,
    /* longo = MEDIR AO LONGO (P3): cada clique soma um trecho à polilinha; Backspace tira o último ponto; Esc encerra */
    medir2d: function (on, longo) {
      var self = this, d = doc(), m = this._m2;
      if (!on) {
        if (m) {
          try { m.cont.removeEventListener("pointerdown", m.down, true); m.cont.removeEventListener("pointermove", m.move, true); } catch (e) {}
          try { d.removeEventListener("keydown", m.tecla, true); } catch (e2) {}
          try { if (m.g && m.g.parentNode) m.g.parentNode.removeChild(m.g); } catch (e3) {}
          try { m.cont.style.cursor = m.cursor || ""; } catch (e4) {}
          if (!m.longo && global.FerramaoUI) global.FerramaoUI.m2("desliga");
        }
        this._m2 = null;
        try { var r0 = R(); if (r0 && r0.comando("fx-medir")) r0.setAtivo("fx-medir", false); if (r0 && r0.comando("fx-medir-longo")) r0.setAtivo("fx-medir-longo", false); } catch (e5) {}
        return false;
      }
      if (m) this.medir2d(false);
      var id = this._ativa2d(); if (!id || !d) return false;
      var svg = d.querySelector('.bim-tela[data-ativa="1"] .d2-vista-tela svg'), cont = svg ? svg.parentNode : null;
      if (!svg || !cont) { status("Abra uma planta, corte ou elevação para medir nela."); return false; }
      try { var cm = CMD(); if (cm) cm.cancelar(); } catch (eC) {}
      var NS = "http://www.w3.org/2000/svg";
      var g = d.createElementNS(NS, "g"); g.setAttribute("class", "fx-med2d"); g.setAttribute("pointer-events", "none"); svg.appendChild(g);
      m = { id: id, svg: svg, cont: cont, g: g, a: null, b: null, cursor: cont.style.cursor, pts: null, longo: !!longo, lista: [] };
      this._m2 = m;
      var paraSvg = function (cx, cy) { var M = svg.getScreenCTM(); if (!M) return null; var q = svg.createSVGPoint(); q.x = cx; q.y = cy; q = q.matrixTransform(M.inverse()); return { x: q.x, y: q.y }; };
      var escala = function () { var M = svg.getScreenCTM(); return M ? Math.max(1e-9, Math.sqrt(M.a * M.a + M.b * M.b)) : 1; };
      var pontos = function () {
        if (m.pts) return m.pts;
        var out = [], R0 = svg.getScreenCTM(); if (!R0) return out;
        var inv = R0.inverse();
        var add = function (el, x, y) { var M = el.getScreenCTM(); if (!M) return; var q = svg.createSVGPoint(); q.x = +x; q.y = +y; q = q.matrixTransform(inv.multiply(M)); if (isFinite(q.x) && isFinite(q.y)) out.push({ x: q.x, y: q.y }); };
        [].slice.call(svg.querySelectorAll("line,polyline,polygon,path,rect")).some(function (el) {
          if (el.closest && el.closest(".fx-med2d")) return false;
          var t = el.tagName.toLowerCase();
          try {
            if (t === "line") { add(el, el.getAttribute("x1"), el.getAttribute("y1")); add(el, el.getAttribute("x2"), el.getAttribute("y2")); }
            else if (t === "rect") { var x = +el.getAttribute("x") || 0, y = +el.getAttribute("y") || 0, w = +el.getAttribute("width") || 0, h = +el.getAttribute("height") || 0; add(el, x, y); add(el, x + w, y); add(el, x, y + h); add(el, x + w, y + h); }
            else if (t === "path") { var dd = el.getAttribute("d") || "", rx = /[MLml]\s*(-?[\d.]+(?:e-?\d+)?)[\s,]+(-?[\d.]+(?:e-?\d+)?)/g, k; if (!/[ml]/.test(dd.replace(/[eE]-?\d/g, ""))) while ((k = rx.exec(dd))) add(el, k[1], k[2]); }
            else { var nums = (el.getAttribute("points") || "").trim().split(/[\s,]+/); for (var i = 0; i + 1 < nums.length; i += 2) add(el, nums[i], nums[i + 1]); }
          } catch (eP) {}
          return out.length > 40000;
        });
        m.pts = out;
        return out;
      };
      var snap = function (p) {
        var tol = 10 / escala(), best = null, bd = tol;
        pontos().forEach(function (q) { var dx = q.x - p.x, dy = q.y - p.y, dist = Math.sqrt(dx * dx + dy * dy); if (dist < bd) { bd = dist; best = q; } });
        return best ? { x: best.x, y: best.y, snap: true } : { x: p.x, y: p.y, snap: false };
      };
      var fmt = function (v) { return (Math.round(v * 1000) / 1000).toFixed(3).replace(".", ","); };
      /* LASER NA VISTA 2D (30/12/2026): o vão livre a partir do ponto do mouse, só contra as PEÇAS CORTADAS (`d2-corte`) que a vista já
         desenhou. Quem decide a regra é o js/ferramao.js; a conta da medida continua sendo a dos dois pontos, aqui embaixo. */
      m.vao = function (p) {
        var F = global.Ferramao; if (!F || !F.vaoDesenho || !p) return null;
        if (!m.cortes) {
          var R1 = svg.getScreenCTM(); if (!R1) return null; var i1 = R1.inverse(); m.cortes = [];
          [].slice.call(svg.querySelectorAll("path.d2-corte")).forEach(function (el) {
            var M = el.getClientRects().length ? el.getScreenCTM() : null; if (!M) return; M = i1.multiply(M);   /* sem retângulo = escondido pelo filtro da vista: não segura o feixe */
            m.cortes.push(F.contornos(el.getAttribute("d")).map(function (c) { return { f: c.f, pts: c.pts.map(function (q) { return [q[0] * M.a + q[1] * M.c + M.e, q[0] * M.b + q[1] * M.d + M.f]; }) }; }));
          });
        }
        var v = F.vaoDesenho(m.cortes, p, 14 / escala()); if (v.ok) v.texto = fmt(v.d) + " m"; return v;
      };
      var desenhar = function (a, b) {
        g.innerHTML = "";
        if (!a) return;
        var k = 1 / escala(), el = function (tag, at) { var e = d.createElementNS(NS, tag); for (var n in at) if (at.hasOwnProperty(n)) e.setAttribute(n, at[n]); g.appendChild(e); return e; };
        el("circle", { cx: a.x, cy: a.y, r: 4 * k, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * k });
        if (!b) { mao(a, null); return; }
        el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "#d97706", "stroke-width": 1.5 * k, "stroke-dasharray": (6 * k) + " " + (3 * k) });
        el("circle", { cx: b.x, cy: b.y, r: 4 * k, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * k });
        var dist = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
        var t = el("text", { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 6 * k, "font-size": 12 * k, "text-anchor": "middle", fill: "#b45309", stroke: "#fff", "stroke-width": 3 * k, "paint-order": "stroke" });
        t.textContent = fmt(dist) + " m";
        mao(a, b);
      };
      /* FERRAMENTA NA MÃO (js/ferramaoui.js): só ouve; `fim` = o 2º ponto foi clicado */
      var mao = function (a, b) { if (!m.longo && global.FerramaoUI) global.FerramaoUI.m2("fita", { a: a, b: b, fim: !!b && b === m.b, txt: b ? g.lastChild.textContent : "" }); };
      /* AO LONGO: a polilinha com o valor de cada trecho e o TOTAL no último ponto */
      var desenharLongo = function (cur) {
        g.innerHTML = "";
        var L = m.lista.concat(cur ? [cur] : []); if (!L.length) return;
        var k = 1 / escala(), el = function (tag, at) { var e = d.createElementNS(NS, tag); for (var n in at) if (at.hasOwnProperty(n)) e.setAttribute(n, at[n]); g.appendChild(e); return e; };
        el("polyline", { points: L.map(function (q) { return q.x + "," + q.y; }).join(" "), fill: "none", stroke: "#d97706", "stroke-width": 1.5 * k, "stroke-dasharray": (6 * k) + " " + (3 * k) });
        m.lista.forEach(function (q) { el("circle", { cx: q.x, cy: q.y, r: 3.5 * k, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * k }); });
        var tot = self.comprimentoPolilinha(L), u = L[L.length - 1];
        if (L.length > 1) { var t = el("text", { x: u.x, y: u.y - 8 * k, "font-size": 12 * k, "text-anchor": "middle", fill: "#b45309", stroke: "#fff", "stroke-width": 3 * k, "paint-order": "stroke" }); t.textContent = "Σ " + fmt(tot) + " m"; }
      };
      m.down = function (ev) {
        if (ev.button !== 0) return;
        ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        var p = paraSvg(ev.clientX, ev.clientY); if (!p) return;
        var vl = !m.longo && (!m.a || m.b) && global.FerramaoUI && global.FerramaoUI.m2vao ? global.FerramaoUI.m2vao(p) : null;   /* laser em "vão livre": um clique dá os dois pontos */
        p = vl && vl.ok ? vl.b : snap(p);
        if (m.longo) {
          m.lista.push({ x: p.x, y: p.y }); desenharLongo(null);
          var tl = self.comprimentoPolilinha(m.lista), nt = m.lista.length - 1;
          self._med2d = { d: tl, longo: true, trechos: nt, pts: m.lista.slice(), vista: m.id };
          status(nt ? "Ao longo: " + fmt(tl) + " m em " + nt + (nt === 1 ? " trecho" : " trechos") + ". Clique o próximo ponto; Backspace tira o último; Esc encerra." : "Medir ao longo: clique o 2º ponto (cada clique soma um trecho). Esc encerra.");
          return;
        }
        if (vl && vl.ok) { m.a = vl.a; m.b = null; }
        else if (!m.a || m.b) { m.a = p; m.b = null; desenhar(p, null); status((vl ? (vl.motivo === "aberto" ? "Não há peça cortada em frente a esta linha. " : "O vão livre sai da linha de uma peça cortada. ") + "A medida segue entre dois pontos: clique o 2º" : "Medir: clique o 2º ponto") + (p.snap ? " (1º ponto na ponta da linha)" : "") + ". Esc encerra."); return; }
        m.b = p; desenhar(m.a, m.b);
        var dx = m.b.x - m.a.x, dy = m.b.y - m.a.y, dist = Math.sqrt(dx * dx + dy * dy);
        self._med2d = { d: dist, dx: dx, dy: dy, a: m.a, b: m.b, vista: m.id };
        status("Medida: " + fmt(dist) + " m (Δx " + fmt(Math.abs(dx)) + " · Δy " + fmt(Math.abs(dy)) + "). Clique de novo para outra; Esc encerra.");
      };
      m.move = function (ev) {
        if (m.longo) { if (!m.lista.length) return; var pl = paraSvg(ev.clientX, ev.clientY); if (pl) desenharLongo(snap(pl)); return; }
        var p = paraSvg(ev.clientX, ev.clientY); if (!p) return;
        if (!m.a || m.b) { if (global.FerramaoUI) global.FerramaoUI.m2("mira", p); return; }
        desenhar(m.a, snap(p));
      };
      m.tecla = function (ev) {
        if (ev.key === "Escape") { ev.stopPropagation(); var fim = m.longo && self._med2d && self._med2d.longo ? " Ao longo: " + fmt(self._med2d.d) + " m." : ""; self.medir2d(false); status("Medir encerrado." + fim); return; }
        if (m.longo && ev.key === "Backspace" && m.lista.length) { ev.preventDefault(); ev.stopPropagation(); m.lista.pop(); desenharLongo(null); var tb = self.comprimentoPolilinha(m.lista); self._med2d = { d: tb, longo: true, trechos: Math.max(0, m.lista.length - 1), pts: m.lista.slice(), vista: m.id }; status("Ao longo: " + fmt(tb) + " m (último ponto tirado)."); }
      };
      cont.addEventListener("pointerdown", m.down, true);
      cont.addEventListener("pointermove", m.move, true);
      d.addEventListener("keydown", m.tecla, true);
      cont.style.cursor = "crosshair";
      if (!m.longo && global.FerramaoUI) global.FerramaoUI.m2("liga", m);
      try { var r1 = R(), kA = m.longo ? "fx-medir-longo" : "fx-medir"; if (r1 && r1.comando(kA)) r1.setAtivo(kA, true); } catch (eA) {}
      status(m.longo ? "Medir ao longo na vista 2D: clique o 1º ponto; cada clique soma um trecho (encaixa nas pontas das linhas). Esc encerra." : "Medir na vista 2D: clique o 1º ponto (encaixa nas pontas das linhas). Esc encerra.");
      return true;
    },

    /* ---- LINHAS FINAS ---- */
    linhasFinas: function (on) {
      var s = SH(), raiz = s && s._raiz; if (!raiz) return false;
      var novo = on == null ? raiz.getAttribute("data-fx-linhas-finas") !== "1" : !!on;
      if (novo) raiz.setAttribute("data-fx-linhas-finas", "1"); else raiz.removeAttribute("data-fx-linhas-finas");
      lsSet(CHAVE_FINAS, novo ? "1" : "0");   /* "1" = a pessoa ligou de propósito; sem nada gravado vale o padrão (desligado) */
      try { var r = R(); if (r) r.setAtivo("fx-linhas-finas", novo); } catch (e) {}
      status(novo ? "Linhas finas: as vistas 2D com a espessura mínima (a impressão e o PDF continuam com as penas)." : "Linhas finas desligadas: as penas voltam.");
      return novo;
    },

    /* ---- FILTRO DE SELEÇÃO ---- */
    filtroSelecao: function () {
      var self = this, s = this._selecao(), b = B();
      if (!s.length) { this._precisaSel("o Filtro"); return true; }
      var itens = null, si = SI();
      try { if (si && si.itens) { itens = {}; si.itens(null).forEach(function (it) { itens[it.uid] = it; }); } } catch (e) { itens = null; }
      var grupos = {}, ordem = [];
      s.forEach(function (u) { var k = self._catDe(u, itens).rot; if (!grupos[k]) { grupos[k] = []; ordem.push(k); } grupos[k].push(u); });
      if (!global.UI || !global.UI.modal) return false;
      var h = '<p class="muted" style="margin:0 0 8px">Marque as categorias que continuam selecionadas.</p><div data-fx-filtro="lista">' +
        ordem.map(function (k, i) { return '<label style="display:flex;gap:8px;align-items:center;padding:4px 0"><input type="checkbox" checked data-fx-filtro-cat="' + i + '"> ' + esc(k) + ' <span class="muted">(' + grupos[k].length + ")</span></label>"; }).join("") +
        '</div><p class="muted" style="margin:8px 0 0">' + s.length + " selecionado(s) no total.</p>";
      global.UI.modal("Filtro de seleção", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Aplicar", onClick: function () {
          var d = doc(), fica = [];
          ordem.forEach(function (k, i) { var cb = d.querySelector('[data-fx-filtro-cat="' + i + '"]'); if (cb && cb.checked) fica = fica.concat(grupos[k]); });
          global.UI.fecharModal();
          try { b.selecionar(fica, "trocar"); } catch (e2) {}
          status(fica.length + " de " + s.length + " ficaram selecionados.");
          try { var sh = SH(); if (sh) sh.pintarFita(); } catch (e3) {}
        } }
      ]);
      return true;
    },

    /* ---- MENUS (janelas, interface, barra rápida) ---- */
    _fecharMenu: function () {
      var m = this._menu; this._menu = null;
      if (m && m.el && m.el.parentNode) m.el.parentNode.removeChild(m.el);
      var d = doc(); if (d && this._menuFora) { d.removeEventListener("pointerdown", this._menuFora, true); d.removeEventListener("keydown", this._menuFora, true); this._menuFora = null; }
    },
    /* itens: [{rot, fn, check, sep, tit, html}] ; ancora: elemento (o menu abre embaixo dele) */
    _abrirMenu: function (ancora, itens, nome) {
      var self = this, d = doc(); if (!d) return null;
      this._fecharMenu();
      var m = d.createElement("div"); m.className = "fx-menu"; m.setAttribute("role", "menu"); m.setAttribute("data-fx-menu", nome || "menu");
      itens.forEach(function (it) {
        if (it.sep) { var sp = d.createElement("div"); sp.className = "fx-sep"; m.appendChild(sp); return; }
        if (it.tit) { var tt = d.createElement("div"); tt.className = "fx-tit"; tt.textContent = it.tit; m.appendChild(tt); return; }
        if (it.no) { m.appendChild(it.no); return; }
        var bt = d.createElement("button"); bt.type = "button";
        bt.setAttribute("role", it.check != null ? "menuitemcheckbox" : "menuitem");
        if (it.check != null) bt.setAttribute("aria-checked", it.check ? "true" : "false");
        if (it.id) bt.setAttribute("data-fx-op", it.id);
        bt.innerHTML = (it.check != null ? '<span class="fx-check">' + (it.check ? "✓" : "") + "</span>" : "") + (it.ico ? ico(it.ico, 14) : "") + "<span>" + esc(it.rot) + "</span>" + (it.dir ? '<span class="fx-dir">' + esc(it.dir) + "</span>" : "");
        /* item que não dá para usar: meio transparente, com o motivo; `aria-disabled` (e não `disabled`) para o menu continuar aberto e o balão explicar */
        if (it.off) { bt.setAttribute("aria-disabled", "true"); bt.setAttribute("data-motivo", it.off); bt.title = it.off; }
        bt.onclick = function (ev) { if (ev) ev.stopPropagation(); if (it.off) return; if (!it.manter) self._fecharMenu(); try { it.fn(); } catch (e) {} };
        m.appendChild(bt);
      });
      d.body.appendChild(m);
      var r = ancora && ancora.getBoundingClientRect ? ancora.getBoundingClientRect() : { left: 80, bottom: 60 };
      var vw = global.innerWidth || 1200;
      m.style.left = Math.max(4, Math.min(r.left, vw - m.offsetWidth - 8)) + "px";
      m.style.top = (r.bottom + 2) + "px";
      this._menu = { el: m, nome: nome };
      this._menuFora = function (ev) {
        if (ev.type === "keydown") { if (ev.key === "Escape") { ev.stopPropagation(); self._fecharMenu(); } return; }
        if (!m.contains(ev.target) && !(ancora && ancora.contains && ancora.contains(ev.target))) self._fecharMenu();
      };
      d.addEventListener("pointerdown", this._menuFora, true);
      d.addEventListener("keydown", this._menuFora, true);
      var pri = m.querySelector("button"); try { if (pri) pri.focus(); } catch (e) {}
      return m;
    },
    _ancora: function (id) {
      var d = doc(); if (!d) return null;
      return d.querySelector('[data-rv-qa="' + id + '"]') || d.querySelector('[data-rv-cmd="' + id + '"]') || d.querySelector(".rv-abas");
    },
    menuJanelas: function () {
      var self = this, st = this._vx(), g = G();
      if (!st || !g) return false;
      var l = [{ id: "3d", nome: "{3D}" }].concat(st.lista.map(function (v) { return { id: v.id, nome: v.nome || v.id }; }));
      var itens = [{ tit: "Vistas abertas (" + l.length + ")" }].concat(l.map(function (v) {
        return { id: "vista:" + v.id, rot: v.nome, check: v.id === st.ativa, fn: function () { try { g._bimVxAtivar(v.id); } catch (e) {} status("Vista ativa: " + v.nome + "."); } };
      }));
      itens.push({ sep: true });
      itens.push({ id: "fechar-inativas", rot: "Fechar inativas", fn: function () { self._exec("fx-fechar-inativas"); } });
      itens.push({ id: "lado", rot: st.lado ? "Vistas em guias" : "Vistas lado a lado", fn: function () { self._exec(st.lado ? "fx-guia-vistas" : "lado-a-lado"); } });
      this._abrirMenu(this._ancora("fx-alternar-janelas"), itens, "janelas");
      return true;
    },
    menuInterface: function () {
      var self = this, s = SH(); if (!s || !s._raiz) return false;
      var raiz = s._raiz, dk = s.doca && s.doca(), Lm = dk && dk.layout ? dk.layout() : null;
      var st = raiz.getAttribute("data-fx-sem-status") !== "1";
      /* com os painéis encaixáveis (js/bimdocaui.js) "esconder" = recolher na borda: a aba fina traz de volta */
      var vis = function (id) { return Lm ? !Lm.rec[id] : !(raiz.getAttribute("data-rv-lateral-off") === "1" || raiz.getAttribute("data-fx-sem-" + id) === "1"); };
      var alterna = function (id, rot) {
        var ver = vis(id);
        if (dk) { if (ver) dk.recolher(id, true); else dk.mostrar(id); }
        else { if (ver) raiz.setAttribute("data-fx-sem-" + id, "1"); else raiz.removeAttribute("data-fx-sem-" + id); }
        status(ver ? rot + " recolhido na borda (a aba traz de volta)." : rot + " à vista.");
        self._relayout();
      };
      var itens = [
        { tit: "Interface do usuário" },
        { id: "nav", rot: "Navegador de projeto", check: vis("nav"), fn: function () { alterna("nav", "Navegador de projeto"); } },
        { id: "props", rot: "Propriedades", check: vis("props"), fn: function () { alterna("props", "Propriedades"); } },
        { id: "status", rot: "Barra de status", check: st, fn: function () { if (st) raiz.setAttribute("data-fx-sem-status", "1"); else raiz.removeAttribute("data-fx-sem-status"); self._relayout(); } }]
        /* CAIXA DE FERRAMENTAS (17/12/2026): o Rogério recolheu sem querer e não achou o filete — volta também por aqui (js/bimcaixaui.js) */
        .concat(global.BimCaixaUI && global.BimCaixaUI.elemento && global.BimCaixaUI.elemento() ? [{ id: "caixa", rot: "Caixa de ferramentas (lateral)", check: !global.BimCaixaUI.recolhida(), fn: function () { global.BimCaixaUI.recolher(); } }] : [])
        .concat([{ id: "aba-segue", rot: "Ir para a aba Modificar ao escolher ferramenta ou peça", check: self.abaSegue(), fn: function () { self.abaSegue(!self.abaSegue()); } }])
        .concat([{ sep: true }]).concat(arr((R().comando("fx-interface") || {}).itens).map(function (it) {
          var al = it.tipo === "alterna";
          return { id: it.id, rot: str(it.rotulo).replace(/\s*\n\s*/g, " "), check: al ? R().ativo(it.id) : null, fn: function () { self._exec(it.id); } };
        }));
      if (dk) {
        /* arrastar qualquer painel pela barra de título; layouts prontos; fita só com as abas; modo modelagem */
        itens.push({ sep: true }); itens.push({ tit: "Layouts prontos (arraste os painéis pela barra para onde quiser)" });
        arr(global.BimDoca && global.BimDoca.PRONTOS).forEach(function (p) { itens.push({ id: "layout-" + p.id, rot: p.rotulo, fn: function () { dk.pronto(p.id); } }); });
        itens.push({ id: "fita-rec", rot: "Fita só com as abas (Ctrl+F1)", check: !!(Lm && Lm.fita.rec), fn: function () { dk.fitaRec(); } });
        itens.push({ id: "modo-modelagem", rot: "Modo modelagem: só a vista (F11)", fn: function () { s.alternarFoco(); } });
      }
      itens.push({ id: "atalhos", rot: "Atalhos do teclado e do mouse", dir: "?", fn: function () { self._exec("atalhos"); } });
      itens.push({ id: "padrao-ui", rot: "Tudo à vista de novo (layout padrão)", fn: function () {
        raiz.removeAttribute("data-fx-sem-nav"); raiz.removeAttribute("data-fx-sem-props"); raiz.removeAttribute("data-fx-sem-status");
        try { if (global.BimCaixaUI && global.BimCaixaUI.recolhida && global.BimCaixaUI.recolhida()) global.BimCaixaUI.recolher(false); } catch (eCx) {}
        if (dk) dk.restaurar(); else if (raiz.getAttribute("data-rv-lateral-off") === "1") s.alternarLateralFixa(false);
        self._relayout();
      } });
      this._abrirMenu(this._ancora("fx-interface"), itens, "interface");
      return true;
    },
    _relayout: function () {
      var s = SH();
      try { if (s && s._opts && typeof s._opts.onLayout === "function") s._opts.onLayout(); } catch (e) {}
    },

    /* ============================================================ BARRA DE ACESSO RÁPIDO */
    qaLista: function () {
      var v = lsGet(CHAVE_QA), l = null;
      try { l = v ? JSON.parse(v) : null; } catch (e) { l = null; }
      if (!arr(l).length) return QA_PADRAO.slice();
      var vistos = {}, out = [];
      arr(l).forEach(function (x) {
        if (typeof x !== "string" || !x) return;
        x = QA_LEGADO[x] || x;
        if (!vistos[x]) { vistos[x] = 1; out.push(x); }
      });
      if (lsGet(CHAVE_QA_NOVOS) !== QA_NOVOS_MARCA) {
        var depois = Math.max(out.indexOf("refazer"), out.indexOf("desfazer"), out.indexOf("salvar-modelo")) + 1;
        ["plotar", "pdf-folha"].forEach(function (x) { if (!vistos[x]) out.splice(depois++, 0, x); });
        if (!vistos["abrir-opbim"]) out.unshift("abrir-opbim");
        lsSet(CHAVE_QA, JSON.stringify(out)); lsSet(CHAVE_QA_NOVOS, QA_NOVOS_MARCA);
      }
      return out;
    },
    qaGravar: function (l) {
      var u = [], vistos = {};
      arr(l).forEach(function (x) { if (x && !vistos[x]) { vistos[x] = 1; u.push(x); } });
      lsSet(CHAVE_QA, JSON.stringify(u)); lsSet(CHAVE_QA_NOVOS, QA_NOVOS_MARCA);
      this._qaAssin = "";
      this.pintarQa();
      return u;
    },
    qaAdicionar: function (id) { var l = this.qaLista(); if (l.indexOf(id) < 0) l.push(id); this.qaGravar(l); status("\"" + this._nome(id) + "\" na barra de acesso rápido."); return l; },
    qaRemover: function (id) { var l = this.qaLista().filter(function (x) { return x !== id; }); this.qaGravar(l); status("\"" + this._nome(id) + "\" saiu da barra de acesso rápido."); return l; },
    qaPadrao: function () { lsSet(CHAVE_QA, null); this._qaAssin = ""; this.pintarQa(); status("Barra de acesso rápido no padrão."); return this.qaLista(); },
    _nome: function (id) {
      if (QA_NATIVOS[id]) return QA_NATIVOS[id];
      var r = R(), cm = r ? r.comando(id) : null;
      return cm ? str(cm.rotulo).replace(/\/\s*\n\s*/g, "/").replace(/\s*\n\s*/g, " ") : id;
    },
    montarQa: function () {
      var s = SH(), d = doc(); if (!s || !s._raiz || !d) return null;
      var raiz = s._raiz, qa = raiz.querySelector(".rv-qa");
      if (qa) return qa;
      var nat = raiz.querySelector(".rv-titulo > .rv-qat"); if (!nat) return null;
      qa = d.createElement("div"); qa.className = "rv-qat rv-qa"; qa.setAttribute("role", "toolbar"); qa.setAttribute("aria-label", "Barra de acesso rápido");
      nat.parentNode.insertBefore(qa, nat);   /* antes de Pranchas/Cena/Prancha Viva (23/12/2026): o acesso rápido é o primeiro da linha, junto da marca */
      this._qaAssin = "";
      return qa;
    },
    pintarQa: function () {
      var self = this, s = SH(), d = doc(), r = R(); if (!s || !s._raiz || !d || !r) return;
      var qa = this.montarQa(); if (!qa) return;
      var raiz = s._raiz, nat = raiz.querySelector(".rv-titulo > .rv-qat:not(.rv-qa)");
      var l = this.qaLista().filter(function (id) { return QA_NATIVOS[id] || r.comando(id); });
      var assin = l.join("|");
      if (assin !== this._qaAssin) {
        this._qaAssin = assin;
        /* os nativos voltam para a barra deles (escondidos) antes de remontar */
        Object.keys(QA_NATIVOS).forEach(function (id) { var b = raiz.querySelector('[data-rv-qat="' + id + '"]'); if (b && nat) { b.style.display = "none"; if (b.parentNode !== nat) nat.insertBefore(b, nat.querySelector(".rv-qat-pranchas")); } });
        qa.innerHTML = "";
        var gAnt = 0;
        l.forEach(function (id) {
          var gr = QA_GRUPO[id] || gAnt;
          if (gAnt && gr !== gAnt) { var fio = d.createElement("i"); fio.className = "rv-qa-fio"; fio.setAttribute("aria-hidden", "true"); qa.appendChild(fio); }
          gAnt = gr;
          if (QA_NATIVOS[id]) {
            var bn = raiz.querySelector('[data-rv-qat="' + id + '"]');
            if (bn) { bn.style.display = ""; bn.setAttribute("data-rv-qa", id); qa.appendChild(bn); }
            return;
          }
          var cm = r.comando(id);
          var b = d.createElement("button"); b.type = "button"; b.setAttribute("data-rv-qa", id);
          /* o mesmo ícone da fita: antes a barra pulava o desenho próprio do comando */
          b.innerHTML = ico((global.Icones && global.Icones.deComando ? global.Icones.deComando(id, cm.icone) : cm.icone) || "quadrado", 16, id);
          b.setAttribute("aria-label", self._nome(id));
          b.onclick = function () { self.qaExecutar(id); };
          qa.appendChild(b);
          /* Medir: o "▾" escolhe entre dois pontos e ao longo */
          if (id === "medir") {
            var sb = d.createElement("button"); sb.type = "button"; sb.className = "fx-qa-seta"; sb.setAttribute("data-rv-qa-seta", id);
            sb.setAttribute("aria-label", "Opções de medir"); sb.textContent = "▾";
            sb.onclick = function () {
              self._abrirMenu(sb, [{ tit: "Medir" },
                { id: "medir", ico: "medir", rot: "Medir entre dois pontos", dir: "M", fn: function () { self.qaExecutar("medir"); } },
                { id: "fx-medir-longo", ico: "regua", rot: "Medir ao longo de um elemento", fn: function () { self.qaExecutar("fx-medir-longo"); } },
                { tit: "O que aparece no cursor" }].concat([["trena", "Trena de obra"], ["laser", "Trena a laser"], ["linha", "Só a linha"]].map(function (q) {
                  return { id: "fx-mao-" + q[0], check: !!global.FerramaoUI && global.FerramaoUI.prefs().itens.medir === q[0], rot: q[1], off: global.FerramaoUI ? "" : "Abra um modelo antes.", fn: function () { if (global.FerramaoUI) global.FerramaoUI.escolher("medir", q[0]); if (!r.ativo("medir")) self.qaExecutar("medir"); } };   /* já medindo: só troca o cursor (executar de novo desligaria) */
                }), [{ id: "fx-mao", ico: "ajustes", rot: "Ferramentas na mão…", fn: function () { self.qaExecutar("fx-mao"); } }]), "medir");
            };
            qa.appendChild(sb);
          }
        });
        var cfg = d.createElement("button"); cfg.type = "button"; cfg.className = "fx-qa-seta"; cfg.setAttribute("data-rv-qa-menu", "1");
        cfg.setAttribute("aria-label", "Personalizar a barra de acesso rápido"); cfg.textContent = "▾";
        cfg.onclick = function () { self.menuQa(cfg); };
        qa.appendChild(cfg);
      }
      /* estado: disponível, em breve, aceso */
      [].slice.call(qa.querySelectorAll("[data-rv-qa]")).forEach(function (b) {
        var id = b.getAttribute("data-rv-qa"); if (QA_NATIVOS[id]) return;
        var cm = r.comando(id), dp = r.disponibilidade(id), alvo = cm && cm.alias ? cm.alias : id;
        b.disabled = !dp.ok && !dp.emBreve;
        if (dp.emBreve) b.setAttribute("data-rv-embreve", "1"); else b.removeAttribute("data-rv-embreve");
        var tit = self._nome(id) + (self.tecla(id) ? " (" + self.tecla(id) + ")" : "") + (dp.ok ? "" : " — " + dp.motivo);
        /* com o mouse em cima, o title está guardado (a dica rica no lugar): atualiza a cópia */
        if (b.getAttribute("data-fx-title") != null) b.setAttribute("data-fx-title", tit); else b.title = tit;
        if (cm && cm.tipo === "alterna") b.setAttribute("aria-pressed", r.ativo(alvo) || r.ativo(id) ? "true" : "false"); else b.removeAttribute("aria-pressed");
      });
    },
    qaExecutar: function (id) {
      var r = R(), s = SH(), cm = r ? r.comando(id) : null;
      if (cm && cm.emBreve && s && s._emBreve) { s._emBreve(cm); return { ok: false, emBreve: true }; }
      return s ? s.executar(id) : null;
    },
    menuQa: function (ancora) {
      var self = this, l = this.qaLista(), cat = QA_PADRAO.concat(l.filter(function (x) { return QA_PADRAO.indexOf(x) < 0; }));
      var d = doc();
      var itens = [{ tit: "Barra de acesso rápido" }].concat(cat.map(function (id) {
        var on = l.indexOf(id) >= 0;
        return { id: "qa:" + id, rot: self._nome(id), check: on, fn: function () { if (on) self.qaRemover(id); else self.qaAdicionar(id); } };
      }));
      /* adicionar qualquer comando da fita pela busca */
      var caixa = d.createElement("div");
      var inp = d.createElement("input"); inp.type = "search"; inp.placeholder = "Adicionar comando… (digite o nome)"; inp.setAttribute("data-fx-qa-busca", "1");
      var res = d.createElement("div");
      inp.oninput = function () {
        res.innerHTML = "";
        var t = inp.value.trim(); if (t.length < 2) return;
        arr(R().buscar(t)).slice(0, 8).forEach(function (x) {
          var b = d.createElement("button"); b.type = "button"; b.setAttribute("data-fx-op", "add:" + x.id);
          b.innerHTML = "<span>" + esc(x.rotulo) + '</span><span class="fx-dir">' + esc(x.abaRotulo + " › " + x.painel) + "</span>";
          b.onclick = function (ev) { if (ev) ev.stopPropagation(); self._fecharMenu(); self.qaAdicionar(x.id); };
          res.appendChild(b);
        });
      };
      inp.addEventListener("keydown", function (ev) { ev.stopPropagation(); if (ev.key === "Escape") self._fecharMenu(); });
      caixa.appendChild(inp); caixa.appendChild(res);
      itens.push({ sep: true }, { no: caixa }, { sep: true },
        { id: "padrao", rot: "Restaurar o padrão", fn: function () { self.qaPadrao(); } });
      var m = this._abrirMenu(ancora, itens, "acesso-rapido");
      try { inp.focus(); } catch (e) {}
      return m;
    },

    /* ============================================================ ATALHO E DICA RICA */
    _mapaTeclas: null,
    tecla: function (id) {
      if (TECLA_FIXA[id]) return TECLA_FIXA[id];
      var m = this._mapaTeclas;
      if (!m) {
        m = {};
        var Pr = global.BimPrecisao, subId = {};
        try { if (Pr && Pr.FITA) Object.keys(Pr.FITA).forEach(function (g) { arr(Pr.FITA[g]).forEach(function (cm) { if (cm && cm.sub && !subId[cm.sub]) subId[cm.sub] = cm.id; }); }); } catch (e) {}
        try { if (Pr && Pr.ATALHOS) Object.keys(Pr.ATALHOS).forEach(function (k) { var v = Pr.ATALHOS[k]; m[subId[v] || v] = m[subId[v] || v] || k; }); } catch (e2) {}
        try { if (Pr && Pr.ATALHOS_CMD) Object.keys(Pr.ATALHOS_CMD).forEach(function (k) { var v = Pr.ATALHOS_CMD[k]; m[v] = m[v] || k; }); } catch (e3) {}
        Object.keys(ATALHOS_FX).forEach(function (k) { m[ATALHOS_FX[k]] = k; });
        if (m["p7-cota-alinhada"] == null && m["cota-alinhada"]) m["p7-cota-alinhada"] = m["cota-alinhada"];

        this._mapaTeclas = m;
      }
      return m[id] || "";
    },
    _tt: null,
    _ttMostrar: function (b) {
      var d = doc(), r = R(); if (!d || !r || !b) return;
      var id = b.getAttribute("data-rv-cmd") || b.getAttribute("data-rv-qa") || b.getAttribute("data-rv-rap");
      if (!id) return;
      var cm = r.comando(id), dp = cm ? r.disponibilidade(id) : { ok: true }, nome = this._nome(id), tec = this.tecla(id);
      var dica = cm ? str(cm.dica) : (b.getAttribute("data-fx-title") || "");
      if (!cm && QA_NATIVOS[id]) dica = id === "salvar-modelo" ? "Guarda o modelo e as edições dentro da obra." : (id === "desfazer" ? "Desfaz a última alteração do modelo." : "Refaz o que foi desfeito.");
      /* o botão que cria um objeto abre a dica com o objeto GRANDE (320 px, js/iconesreais.js), o nome, a tecla e UMA linha.
         ⚠ a imagem grande só é pedida aqui, com a dica aberta: são ~2 MB no total, que não podem entrar na abertura do modelador */
      var IR = global.IconesReais, icN = cm ? (global.Icones && global.Icones.deComando ? global.Icones.deComando(id, cm.icone) : cm.icone) : "", kR = cm && IR && IR.doComando ? IR.doComando(icN, id) : "";
      if (kR && this._ttFalta && this._ttFalta[kR]) kR = "";
      if (kR) { var fr = /^[\s\S]*?[.!?](?=\s|$)/.exec(dica); if (fr) dica = fr[0]; }
      var tt = this._tt;
      if (!tt) { tt = d.createElement("div"); tt.className = "fx-tt"; tt.setAttribute("role", "tooltip"); this._tt = tt; }
      if (kR) tt.setAttribute("data-real", kR); else tt.removeAttribute("data-real");
      tt.innerHTML = (kR ? '<div class="fx-tt-real"><img width="148" height="148" alt="' + esc(IR.nome(kR)) + '" src="' + esc(IR.url(kR, true)) + '"></div>' : "") + '<div class="fx-tt-cab"><b>' + esc(nome) + "</b>" + (tec ? ' <kbd>' + esc(tec) + "</kbd>" : "") + "</div>" +
        '<div class="fx-tt-corpo">' + (kR ? "" : '<div class="fx-tt-ico">' + ico(cm ? (cm.icone || "quadrado") : (id === "desfazer" ? "voltar" : id === "refazer" ? "avancar" : "salvar"), 32, id) + "</div>") +
        "<div>" + esc(dica) + (dp && !dp.ok && dp.motivo ? '<div class="fx-tt-motivo">' + esc(dp.motivo) + (ALTERNATIVA[id] ? " " + esc(ALTERNATIVA[id]) : "") + "</div>" : "") + "</div></div>" +
        (b.getAttribute("data-rv-cmd") ? '<div class="fx-tt-pe">Botão direito: ' + (this.qaLista().indexOf(id) >= 0 ? "tirar da" : "pôr na") + " barra de acesso rápido</div>" : "");
      var im = kR ? tt.querySelector(".fx-tt-real img") : null, eu = this;
      if (im) im.onerror = function () { (eu._ttFalta || (eu._ttFalta = {}))[kR] = 1; if (tt.getAttribute("data-real") === kR && tt.style.display !== "none") eu._ttMostrar(b); };   /* sem a imagem, a dica volta ao desenho e ao texto inteiro */
      if (!tt.parentNode) d.body.appendChild(tt);
      tt.style.display = "block";
      var rb = b.getBoundingClientRect(), vw = global.innerWidth || 1200, vh = global.innerHeight || 800;
      var x = Math.max(6, Math.min(rb.left, vw - tt.offsetWidth - 8)), y = rb.bottom + 6;
      if (y + tt.offsetHeight > vh - 6) y = Math.max(6, rb.top - tt.offsetHeight - 6);
      tt.style.left = x + "px"; tt.style.top = y + "px";
    },
    _ttEsconder: function () { if (this._tt) this._tt.style.display = "none"; },
    _instalarEventos: function (raiz) {
      if (!raiz || raiz._fxEventos) return;
      raiz._fxEventos = true;
      var self = this, timer = null, atual = null;
      var alvoDe = function (t) { return t && t.closest ? t.closest("[data-rv-cmd],[data-rv-qa],[data-rv-rap]") : null; };
      raiz.addEventListener("mouseover", function (ev) {
        var b = alvoDe(ev.target); if (b === atual) return;
        if (atual && atual.getAttribute("data-fx-title") != null) { atual.title = atual.getAttribute("data-fx-title"); atual.removeAttribute("data-fx-title"); }
        atual = b; clearTimeout(timer); self._ttEsconder();
        if (!b) return;
        /* o title nativo sairia por cima da dica rica: fica guardado enquanto o mouse está no botão */
        if (b.title) { b.setAttribute("data-fx-title", b.title); b.title = ""; }
        timer = setTimeout(function () { if (atual === b && b.isConnected) self._ttMostrar(b); }, 450);
      });
      raiz.addEventListener("mouseleave", function () { clearTimeout(timer); self._ttEsconder(); if (atual && atual.getAttribute("data-fx-title") != null) { atual.title = atual.getAttribute("data-fx-title"); atual.removeAttribute("data-fx-title"); } atual = null; });
      raiz.addEventListener("pointerdown", function () { clearTimeout(timer); self._ttEsconder(); }, true);
      /* botão direito num comando da fita: pôr/tirar da barra de acesso rápido */
      raiz.addEventListener("contextmenu", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest(".rv-fita [data-rv-cmd]") : null; if (!b) return;
        ev.preventDefault();
        var id = b.getAttribute("data-rv-cmd"), on = self.qaLista().indexOf(id) >= 0;
        self._abrirMenu(b, [{ id: on ? "qa-tirar" : "qa-por", rot: on ? "Tirar da barra de acesso rápido" : "Adicionar à barra de acesso rápido", fn: function () { if (on) self.qaRemover(id); else self.qaAdicionar(id); } }], "fita");
      });
      /* a seleção mudou por clique/teclado: a aba Modificar acompanha (pintarFita já chama antesDePintar) */
      var refazer = function () { setTimeout(function () { if (self._assinSel() !== self._ctxAssin) { try { var s = SH(); if (s) s.pintarFita(); } catch (e) {} } }, 90); };
      raiz.addEventListener("pointerup", refazer, true);
      raiz.addEventListener("keyup", refazer, true);
    },
    _teclado: function () {
      var d = doc(); if (!d || this._ouvindo) return;
      this._ouvindo = true;
      var self = this, buf = "", t0 = 0;
      d.addEventListener("keydown", function (e) {
        var t = e.target || {};
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
        if (d.getElementById("modal-bg")) return;
        var s = SH(), raiz = s && s._raiz;
        /* ⚠ "a casca está na tela" é ter CAIXA, não `offsetParent`: a casca é `position:fixed`, e elemento fixo tem
           offsetParent null SEMPRE — com ele, nenhum atalho de duas letras daqui (BX, TL, RV…) disparava (medido
           em 23/10/2026 na e2e-bim-3d-volta). `display:none` continua barrando: sem caixa, sem atalho. */
        if (!raiz || !d.body.contains(raiz) || !raiz.getClientRects().length) return;
        if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && /^[cv]$/i.test(e.key || "")) {
          var txt = ""; try { txt = String(global.getSelection ? global.getSelection() : ""); } catch (eS) {}
          if (txt) return;
          var api = self._api(), selEd = []; try { selEd = api && api.selecao ? api.selecao() : []; } catch (eA) {}
          if (/c/i.test(e.key) && selEd.length) { e.preventDefault(); s.executar("fx-copiar-area"); }
          else if (/v/i.test(e.key) && self._clip) { e.preventDefault(); s.executar("fx-colar"); }
          return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-zA-Z]$/.test(e.key || "")) return;
        var agora = Date.now(); buf = (agora - t0 < 1200 ? buf : "") + e.key.toUpperCase(); t0 = agora;
        var id = ATALHOS_FX[buf.slice(-2)];
        if (!id) return;
        buf = ""; e.preventDefault();
        s.executar(id);
      });
    },
    _css: function () {
      var d = doc(); if (!d || d.getElementById("fx-css")) return;
      var st = d.createElement("style"); st.id = "fx-css";
      st.textContent = [
        ".rv-qa{margin-left:6px;padding-left:6px;border-left:1px solid var(--rv-linha-forte)}",
        ".rv-qa .fx-qa-seta{min-width:14px;width:14px;padding:0;font-size:var(--t-micro,10px);line-height:1}",
        ".rv-qa button[aria-pressed=\"true\"]{background:var(--rv-ativo);color:var(--rv-fita-tx);opacity:1}",
        ".rv-qa button[data-rv-embreve=\"1\"]{opacity:.5}",
        ".fx-menu{position:fixed;z-index:100001;min-width:230px;max-width:380px;max-height:70vh;overflow:auto;background:var(--rv-painel-bg,var(--card,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));border:1px solid var(--rv-linha-forte,var(--linha,#b4b4b4));box-shadow:0 8px 24px var(--rv-sombra,rgba(0,0,0,.18));border-radius:6px;padding:4px;font-size:var(--t-mini,11.5px)}",
        ".fx-menu button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:6px 8px;background:transparent;border:0;border-radius:4px;color:inherit;cursor:pointer;font:inherit}",
        ".fx-menu button:hover,.fx-menu button:focus-visible{background:var(--rv-hover,var(--aco-claro,#d8e6f2));outline:none}",
        ".fx-menu .fx-check{display:inline-block;width:14px;text-align:center}",
        ".fx-menu .fx-dir{margin-left:auto;color:var(--rv-tx-fraco,var(--texto-2,#6a6a6a));padding-left:12px}",
        ".fx-menu .fx-sep{height:1px;background:var(--rv-linha,var(--linha,#d4d4d4));margin:4px 2px}",
        ".fx-menu .fx-tit{padding:6px 8px 2px;font-weight:600;color:var(--rv-tx-fraco,var(--texto-2,#6a6a6a))}",
        ".fx-menu input[type=search]{width:100%;box-sizing:border-box;margin:2px 0 4px;padding:5px 7px;border:1px solid var(--rv-linha-forte,var(--linha,#b4b4b4));border-radius:4px;font:inherit;background:var(--rv-tela,#fff);color:inherit}",
        ".fx-tt{position:fixed;z-index:100002;max-width:360px;display:none;background:var(--rv-painel-bg,#f7f7f7);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-linha-forte,#b4b4b4);box-shadow:0 8px 22px var(--rv-sombra,rgba(0,0,0,.2));border-radius:5px;padding:8px 10px;font-size:var(--t-mini,11.5px);line-height:1.45;pointer-events:none}",
        ".fx-tt-cab{margin-bottom:6px}.fx-tt kbd{font:inherit;font-weight:600;border:1px solid var(--rv-linha-forte,#b4b4b4);border-radius:3px;padding:0 4px;margin-left:4px}",
        ".fx-tt-corpo{display:flex;gap:10px;align-items:flex-start}.fx-tt-ico{flex:0 0 auto;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--rv-linha,#d4d4d4);border-radius:4px;background:var(--rv-tela,#fff)}",
        ".fx-tt[data-real]{width:340px;max-width:340px;min-height:170px;padding:12px 12px 10px 172px;box-sizing:border-box}.fx-tt-real{position:absolute;left:10px;top:10px;width:148px;height:148px;display:flex;align-items:center;justify-content:center;background:var(--rv-tela,#fff);border:1px solid var(--rv-linha,#d4d4d4);box-sizing:border-box;border-radius:4px}.fx-tt-real img{display:block}",
        ".fx-tt[data-real] .fx-tt-corpo{display:block}",
        ".fx-tt-motivo{margin-top:6px;color:var(--rv-tx-fraco,#6a6a6a)}.fx-tt-pe{margin-top:6px;padding-top:5px;border-top:1px solid var(--rv-linha,#d4d4d4);color:var(--rv-tx-fraco,#6a6a6a)}",
        ".bim-revit[data-fx-linhas-finas=\"1\"] .bim-tela svg:not(.ic-svg):not(.dl-svg) *:not(text):not(tspan){stroke-width:1px !important;vector-effect:non-scaling-stroke}",
        ".bim-revit[data-fx-sem-nav=\"1\"] .rv-nav,.bim-revit[data-fx-sem-nav=\"1\"] .rv-split-h,.bim-revit[data-fx-sem-props=\"1\"] .rv-props,.bim-revit[data-fx-sem-props=\"1\"] .rv-split-h{display:none !important}",
        ".bim-revit[data-fx-sem-props=\"1\"] .rv-nav,.bim-revit[data-fx-sem-nav=\"1\"] .rv-props{flex:1 1 auto !important;height:auto !important}",
        ".bim-revit[data-fx-sem-status=\"1\"] .rv-status{display:none !important}",
        ".bim-revit .rv-painel[data-fx-compacto] .rv-cmd-sm .rv-cmd-rot{display:none}",
        ".bim-revit .rv-painel[data-fx-compacto] .rv-cmd-sm{width:auto;min-width:28px;padding:3px 5px}",
        ".rv-props .fx-realce{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:1px}"
      ].join("\n");
      (d.head || d.documentElement).appendChild(st);
    },

    /* ============================================================ GANCHOS */
    /* js/gestao.js _bimCascaAcoes: depois de TODOS os módulos acrescentarem à fita, antes do BimCmd.registrar(reg) */
    registrar: function (reg, Gest) {
      this._G = Gest || this._G;
      if (!hidro()) return false;   /* P8: sem a prévia hidro, a fita do master */
      var r = R(); if (!r) return false;
      var org = this.organizar();
      if (!org.ok) return false;
      var a = this.acoes(), self = this;
      FX.forEach(function (cm) { if (a[cm.id] && r.comando(cm.id)) reg[cm.id] = a[cm.id]; });
      /* os submenus da organização e a Trena (2D) */
      this.grupos().forEach(function (g) { if (a[g.grupo] && r.comando(g.grupo)) reg[g.grupo] = a[g.grupo]; });
      if (r.comando("medir")) { var medOrig = reg["medir"]; reg["medir"] = function (e) { return self.medirTrena(e, medOrig); }; }
      /* a aba contextual só existe com seleção: os comandos dela entram na fita só para registrar e saem */
      this.aplicarContexto({ k: "tubos", rot: "—" });
      var extra = {};
      CTX.forEach(function (cm) { if (a[cm.id]) extra[cm.id] = a[cm.id]; });
      ["pecas", "geral"].forEach(function (k) { CTX_PAINEIS[k].forEach(function (p) { p.ids.forEach(function (id) { if (!r.comando(id)) { var m = r.aba("modificar"); m.paineis.push({ nome: "_reg", comandos: [self._ctxCmd(id)] }); } }); }); });
      try { var cmd = CMD(); if (cmd) cmd.registrar(extra); } catch (e) {}
      this.aplicarContexto(null);
      this._ctxAssin = "";
      /* disciplina: tudo daqui é comum a todas */
      try {
        var D = global.BimDisciplinas;
        if (D && D.declarar) {
          D.declarar(FX.concat(CTX).map(function (cm) { return cm.id; }), D.COMUM || "comum");
          D.declarar(["ctx-andaime-pranchas"], "metalica");   /* o par dele na fita (met-andaime-pranchas) é da Metálica: a mesma licença */
          /* o submenu é da disciplina das variantes que moram nele */
          this.grupos().forEach(function (g) { D.declarar([g.grupo], g.disc || D.COMUM || "comum"); });
        }
      } catch (eD) {}
      /* em breve: o clique conta a alternativa */
      try { var s = SH(); if (s) { s._ALTERNATIVA = s._ALTERNATIVA || {}; Object.keys(ALTERNATIVA).forEach(function (k) { s._ALTERNATIVA[k] = ALTERNATIVA[k]; }); } } catch (eA) {}
      /* atalhos de duas letras: o modo de edição (js/bimprecisaoui.js) e a tela de atalhos também os conhecem */
      try { var Pr = global.BimPrecisao; if (Pr) { Pr.ATALHOS_CMD = Pr.ATALHOS_CMD || {}; Object.keys(ATALHOS_FX).forEach(function (k) { if (!Pr.ATALHOS_CMD[k] && !(Pr.ATALHOS && Pr.ATALHOS[k])) Pr.ATALHOS_CMD[k] = ATALHOS_FX[k]; }); } } catch (eP) {}
      this._mapaTeclas = null;
      this._css();
      this._teclado();
      return true;
    },
    _assinSel: function () { return this._selecao().join(","); },
    /* js/bimshell.js pintarFita: antes de desenhar (não chama pintarFita — está dentro dela) */
    antesDePintar: function () {
      if (!hidro()) return;   /* P8: sem a prévia hidro, nada daqui (nem barra rápida, nem aba contextual, nem dica rica) */
      var s = SH(), r = R(); if (!s || !s._raiz || !r) return;
      if (r.reorganizado && r.reorganizado()) this.organizar();
      if (this.organizado()) {
        var assin = this._assinSel();
        if (assin !== this._ctxAssin) {
          this._ctxAssin = assin;
          var cat = assin ? this.categoriaSelecao() : null;
          this.aplicarContexto(cat);
          if (global.BimGirar90) BimGirar90.atualizar();
          if (cat) s._raiz.setAttribute("data-fx-ctx", "1"); else s._raiz.removeAttribute("data-fx-ctx");
        }
        this._seguirAba(s._raiz);
        /* os atalhos (alias) acendem junto com o comando de verdade */
        var self0 = this;
        if (this._m2 && this._ativa2d() !== this._m2.id) this.medir2d(false);   /* trocou de vista: a medida 2D sai */
        FX.concat(CTX).forEach(function (cm) { if (cm.alias && r.comando(cm.id)) { var on = r.ativo(cm.alias); if (r.ativo(cm.id) !== on) r.setAtivo(cm.id, on); } });
        /* a Trena acende com a medida da vista 2D (planta, corte, elevação) igual acende no 3D */
        if (r.comando("medir") && this._ativa2d()) { var on2 = !!(this._m2 && !this._m2.longo); if (r.ativo("medir") !== on2) r.setAtivo("medir", on2); }
        if (r.comando("fx-tema-desenho") && s.temaDesenho) r.setAtivo("fx-tema-desenho", s.temaDesenho() === "escuro");
        if (r.comando("fx-linhas-finas")) r.setAtivo("fx-linhas-finas", s._raiz.getAttribute("data-fx-linhas-finas") === "1");
        if (r.comando("fx-medir-longo")) r.setAtivo("fx-medir-longo", !!(this._m2 && this._m2.longo));
      }
      this._css();
      this._instalarEventos(s._raiz);
      /* as linhas finas só voltam ligadas para quem as ligou (js/bimpenaszoom.js cuida da espessura de cada pena no zoom) */
      if (lsGet(CHAVE_FINAS) === "1" && !s._raiz.hasAttribute("data-fx-finas-init")) { s._raiz.setAttribute("data-fx-finas-init", "1"); s._raiz.setAttribute("data-fx-linhas-finas", "1"); try { var rF = R(); if (rF && rF.comando("fx-linhas-finas")) rF.setAtivo("fx-linhas-finas", true); } catch (eF) {} }
      try { this.pintarQa(); } catch (eQ) {}
      /* depois do desenho (síncrono): os painéis da categoria ganham a marca */
      var self = this;
      Promise.resolve().then(function () { self._marcarCtx(); });
    },
    _marcarCtx: function () {
      var s = SH(); if (!s || !s._raiz) return;
      var self = this, nomes = {}, mudouLargura = false; arr((R().aba("modificar") || {}).paineis).forEach(function (p) { if (self._ehCtx(p)) nomes[p.nome] = 1; });
      [].slice.call(s._raiz.querySelectorAll(".rv-fita .rv-painel")).forEach(function (pn) {
        var n = pn.querySelector(".rv-painel-nome"), on = R().abaAtiva() === "modificar" && n && nomes[n.textContent];
        if (on) pn.setAttribute("data-fx-ctx-painel", "1"); else pn.removeAttribute("data-fx-ctx-painel");
        /* Modificar › Modificar: 17 ferramentas só com o ícone (o nome e o atalho estão na dica) — a aba cabe na tela */
        var compacto = R().abaAtiva() === "modificar" && n && n.textContent === "Modificar" && !pn.hasAttribute("data-rv-grade");   /* a grade de ícones do js/bimshell.js já é compacta */
        if (compacto !== pn.hasAttribute("data-fx-compacto")) mudouLargura = true;
        if (compacto) pn.setAttribute("data-fx-compacto", "1"); else pn.removeAttribute("data-fx-compacto");
      });
      /* ⚠ RODADA 4 DO ESPECIALISTA DE INTERFACE (11/12/2026): a marca de compacto chega DEPOIS do pintarFita, que já tinha
         decidido o "Mais painéis" medindo o painel Modificar com os 17 rótulos (1.980 px de faixa em vez de 1.520). Resultado:
         a aba Modificar mandava Modificar (Mover, Copiar, Girar, Espelhar…), Ocultar e isolar, Similar e grupos e Caixa de
         seleção para o "Mais" e deixava ~600 px vazios na faixa. A largura mudou → refaz o ajuste (os nós são os mesmos). */
      if (mudouLargura && s._ajustarFita) { try { s._ajustarFita(); } catch (eAj) {} }
    }
  };

  global.BimFita = BimFita;
  if (typeof module !== "undefined" && module.exports) module.exports = BimFita;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
