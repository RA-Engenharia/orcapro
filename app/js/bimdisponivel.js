/* =====================================================================
 * bimdisponivel.js — QUANDO UMA FERRAMENTA DO BIM NÃO DÁ PARA USAR, E POR QUÊ.
 *
 * Pedido do RT da RA (24/12/2026): "toda vez que uma ferramenta não for possível usar, tem que estar meio transparente.
 * Aí fala lá o motivo." Antes a fita ficava toda acesa: na prancha, o "Parede" armava por trás da folha e nada acontecia;
 * sem parede de bloco, a Paginação só recusava depois do clique.
 *
 * Motor PURO (sem DOM): responde "" (dá para usar) ou o texto do motivo, a partir de FATOS.
 * ⚠ FATO DESCONHECIDO (undefined/null) NUNCA apaga botão. Apagar um comando que funciona é pior que deixar aceso um que
 * recusa: na dúvida, o comando NÃO entra na tabela.
 *
 * Quem consulta: BimRibbon.disponibilidade (js/bimribbon.js) — e por ele a fita, a caixa de ferramentas, o acesso rápido,
 * os menus, a busca, o BimCmd.executar e os atalhos.
 * Teste: node tools/test-bimdisponivel.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(a) { return a && a.length ? a : []; }

  /* ============================================================ VISTAS
   * letras: 3 = 3D · P = planta (vale também na CHAMADA DE DETALHE de planta, que recebe o clique como a planta) ·
   * C = corte · E = elevação · D = vista de desenho (papel em branco) · F = folha (prancha) · T = tabela.
   * Levantado comando a comando no código e conferido no navegador por grupo (folha, corte, 3D e planta).
   * Comando que TROCA sozinho para a vista certa, abre janela ou não foi confirmado não entra: fica aceso. */
  var REGRAS_VISTA = [
    /* pegam a face/aresta da peça: só o 3D responde ao clique (js/bimprecisaoui.js — na planta só devolve a dica) */
    ["3", "unir-geometria desunir-geometria juntas-parede alternar-uniao escala criar-similar combinar wf-quadro pintar-face dividir-face remover-pintura"],
    /* mudam a cena 3D (câmera, estilo, explodida, recorte): com uma vista 2D ou a folha na frente, acontecem escondidas */
    ["3", "home orbita voo mesa travar-vista foco-categorias cotas-ocultar estilo ceu materiais ultra ortogonal grade contorno-linhas caixa-corte planta corte area angulo"],
    ["3", "explodir explodir-montar cotas-vivas explodir-geral explodir-paineis explodir-niveis explodir-coberturas"],
    ["3", "conc-ocultar conc-sim-def conc-sim-diag conc-sim-util conc-sim-laje conc-sim-limpar met-vista-portico peso-coletar inf-via-eixo-ver p11-entorno-ver"],
    /* desenham ou modificam no plano horizontal: planta e 3D (o corte/elevação recusa — js/bimvistaplano.js RECUSA — ou nem escuta) */
    ["PCE", "vista-recortar vista-regiao"],
    ["3PCED", "vista-ocultos"],
    ["3P", "piso furo-laje abertura-parede eixo escada escada-u rampa guarda-corpo fundacao forro rodape rodape-acab"],
    ["3P", "fx-colar deslocamento espelhar mover-preciso copiar girar dividir-elemento matriz fixar desafixar"],
    ["3P", "ambiente separador-ambiente aplicar-ambiente telhado-borda telhado-unir cob-descida editar-contorno anotacao"],
    ["3P", "met-pilar met-viga met-diagonal met-terca met-chapa-cliques met-andaime met-andaime-contorno met-andaime-multi"],
    ["3P", "componentes aparelho acessorio-tubo linha-ref hid-perfil ele-perfil eletroduto eletrocalha extrusao revolucao varredura unir subtrair empurrar"],
    ["3P", "p11-topo p11-subregiao p11-rotular p11-plataforma p11-divisa p11-comp p11-cerca p11-eixo vaga-estacionamento"],
    /* desenham também no plano do corte e da elevação (js/bimvistaplano.js DIRETO_CORTE; o Alinhar e o Aparar de tubo têm caminho próprio lá) */
    ["3PCE", "parede porta janela pilar viga trelica cobertura tubo dispositivo-eletrico luminaria-mep quadro-eletrico alinhar aparar-canto aparar-varios"],
    /* cotas, anotações e medidas: trazem a vista 2D sozinhas quando o 3D está na frente; só a folha e a tabela não recebem */
    ["3PCED", "medir fx-medir-longo vg-vista cotar-vista cota-continua cota-coordenada p7-cota-alinhada p7-cota-linear p7-cota-angular p7-cota-radial p7-cota-diametro p7-cota-arco p7-cota-elevacao p7-nivel-cota p7-cota-inclinacao"],
    ["3PCED", "p7-texto p7-simbolo p7-nota-chave p7-linha-detalhe p7-regiao p7-mascara p7-componente p7-nuvem p7-legenda identificar-categoria identificar-todos"],
    /* CRIAM OU MUDAM O MODELO (lançam sozinhas, abrem uma janela e esperam o clique, ou agem na seleção): com uma prancha ou uma
       tabela na frente a peça nascia escondida atrás dela. É o exemplo do pedido: "se eu tiver numa prancha, onde não dá para modelar
       o hidrossanitário, aí mostra transparente". Só apagam na folha e na tabela; o que é documento (auditar, critérios, memorial,
       prancha, quantitativo) segue aceso ali. */
    ["3PCED", "fechar-cantos elevar apoiar criar-grupo editar-grupo desagrupar colar-niveis fx-colar-alinhado fx-caixa-selecao fx-ocultar fx-isolar fx-restaurar-temp"],
    ["3PCED", "componente acervo modelar-ia plano-trabalho esq-auto-sel esq-auto-todos esq-auto-acess gerar-ambientes identificador-ambiente esquema-cores demolir ambientes-3d"],
    ["3PCED", "telhado-auto telhado-ambientes telhado-param ajustar-tudo-paredes conc-sugerir conc-pre-auto conc-pre-macica conc-pre-trelicada conc-pre-refazer"],
    ["3PCED", "met-chapa met-perfil met-enrijecedor met-vigas-pilares met-mecanica met-dobrada met-plano met-grade-eixos met-cotas-eixos met-niveis-3d met-parafusos-ver"],
    ["3PCED", "met-lig-inteligente met-lig-lote met-placa-base met-chapa-ext met-cant-dupla met-emenda met-clip met-contravento met-no met-apagar-lig met-galpao-portico"],
    ["3PCED", "icar-equipamento icar-posicao icar-pontos icar-simular peso-pecas peso-tipo marc-inserir marc-pergolado marc-deck marc-tesoura"],
    ["3PCED", "conexao hid-parede hid-cad-tubo tracar-auto tracar-ambiente tracar-projeto tracar-zero hid-apagar-tracado hid-ligar-pontas loucas-presas montar-barrilete hid-equipar-sel hid-equipar-todos cota cota-iguais cota-todas cota-numerar cota-limpar desconexoes"],
    ["3PCED", "ele-m-caixa ele-m-aparelhos ele-projeto ele-auto-sel ele-auto-todos ele-ilum ele-circ ele-fiacao mob-auto-sel mob-auto-todos mob-auto-refazer mob-auto-acess"],
    ["3PCED", "marm-ambiente marm-banho marm-cozinha p11-dxf p11-csv p11-entorno p11-cerca-divisa p11-cercas cotar-selecao cota-furacao"],
    /* gráficos e vistas derivadas: pedem uma vista 2D na frente */
    ["PCED", "fx-sobrepor fx-filtros fx-linhas-finas duplicar-vista"],
    /* ⚠ LINHAS OCULTAS é ferramenta DO 3D (tracejado na cena; js/bimfita.js linhasOcultas traz o 3D para a frente quando se está numa vista
       2D). Estava no grupo de cima e o botão apagava justamente no 3D, o único lugar onde o tracejado aparece. */
    ["3PCED", "fx-linhas-ocultas-exibir fx-linhas-ocultas-remover"],
    ["PCE", "chamada-detalhe chamada-circular"],
    /* DETALHE por retângulo: abre a planta de trabalho sozinho, de onde quer que se esteja */
    ["3PCED", "hid-detalhe detalhe-area"],
    /* VISTA DE CÁLCULO (js/hidvistacalcui.js): pinta o 3D e a planta; na folha e na tabela não há o que pintar */
    ["3PCED", "hid-vista-calculo"],
    /* zoom por janela e anterior: em qualquer vista desenhada, folha inclusive; na tabela não há o que ampliar */
    ["3PCEDF", "zoom-janela zoom-anterior"],
    /* desenho no papel da folha (js/bimfolhaui.js: "Abra uma folha") */
    ["F", "folha-linha folha-retangulo folha-circulo folha-imagem folha-norte folha-escala folha-nuvem folha-polilinha folha-arco folha-elipse folha-poligono folha-seta folha-hachura folha-cota-linear folha-cota-alinhada folha-cota-cadeia folha-chamada folha-tabela folha-tab-tubos folha-tab-conexoes folha-tab-acessorios folha-tab-modelo folha-biblioteca folha-salvar-bloco folha-legenda folha-notas folha-formato folha-png folha-renumerar folha-ed-vistas-x folha-ed-vistas-y folha-ed-girar folha-ed-espelhar folha-ed-repetir folha-ed-alinhar folha-ed-distribuir folha-ed-agrupar folha-ed-desagrupar folha-ed-travar folha-ed-soltar folha-ed-frente folha-ed-tras duplicar-folha excluir-folha"]
  ];

  /* ============================================================ CONTEÚDO DO MODELO
   * Só entra o que HOJE o clique recusa por falta daquilo (o arquivo que recusa está no comentário).
   * [fato, motivo, ids] */
  var MOTIVOS_CONTEUDO = [
    /* paginar, elevações, graute, cálculo e assentada contam a parede que tem bloco (js/alvassentamento3d.js familiaDe) */
    ["paredesBloco", "Não há parede de bloco no modelo. Escolha um tipo de parede de bloco em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
      "conferir-modulacao paginar-alvenaria elevacoes graute alv-estrutural alvenaria-assentada alv-ver alv-vergas alv-cinta alv-caderno"],
    /* js/blocokexecui.js só trabalha com parede de tipo Blocok */
    ["paredesBlocok", "Não há parede Blocok no modelo. Escolha um tipo de parede Blocok em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
      "blocok blocok-exec blocok-pecas blocok-docs"],
    /* js/woodframeui.js:115, 209 */
    ["paredesWoodFrame", "Não há parede de Wood Frame no modelo. Escolha um tipo Wood Frame em Arquitetura › Parede, ou troque o tipo de uma parede em Propriedades.",
      "wf-quadro wf-aplicar wf-memorial wf-pranchas wf-pranchas-dxf"],
    /* js/conclanc.js:609 ("Nenhuma parede para apoiar a estrutura") e js/bimcotasui.js:321 */
    ["paredes", "Não há parede no modelo. Lance as paredes em Arquitetura › Parede.",
      "conc-sugerir conc-pre-auto conc-pre-macica conc-pre-trelicada conc-pre-refazer cotas-automaticas"],
    /* js/hideditarui.js: o Desvio de 45° à mão na aba Hidrossanitário */
    ["umaPecaSel", "Selecione antes o trecho do meio (ou um joelho dele) entre dois tubos.", "hid-religar"],
    ["duasPecasSel", "Selecione antes duas peças do mesmo traçado (Ctrl+clique soma).", "hid-apagar-caminho"],
    ["pecaLigavelSel", "Selecione antes as peças a ligar (aparelhos ou equipamentos; Ctrl+clique soma).", "hid-ligar-selecao"],
    /* js/hidcaixa90ui.js: a conexão, ou a área com tubos e conexões */
    ["conexaoSel", "Selecione antes a conexão do esgoto, ou arraste uma janela em volta dos tubos e conexões.", "hid-trocar-caixa"],
    ["tuboDeitado", "Selecione antes um tubo deitado (clique nele no 3D ou na planta).", "hid-desvio45"],
    /* js/hidparede.js: parede do editor OU face de um modelo aberto (IFC) */
    ["paredeOuModelo", "Não há parede no modelo. Lance as paredes em Arquitetura › Parede ou abra um modelo IFC.", "hid-parede"],
    /* js/esqautoui.js:91, js/mobautoui.js:59, js/eleautoui.js:69 */
    ["ambientes", "Não há ambiente no modelo. Crie os ambientes em Arquitetura › Ambientes.",
      "esq-auto-sel esq-auto-todos esq-auto-acess mob-auto-sel mob-auto-todos mob-auto-refazer mob-auto-acess ele-auto-sel hid-equipar-sel"],
    /* js/bimcoberturaui.js:62, 201; js/madcoberturaui.js:172, 329 */
    ["telhados", "Não há telhado no modelo. Lance um telhado na aba Cobertura.",
      "cob-platibanda cob-calha cob-pluvial cob-estr-auto cob-estr-aco cob-estr-madeira cob-estr-verificar mad-calc-calcular " +
      "mad-cob-calc mad-cob-ver mad-cob-saidas mad-cob-modulo mad-cob-migrar mad-cob-manter mad-cob-limpar mad-cob-aparente mad-cob-oculta " +
      "mad-cob-ap-auto mad-cob-ap-laje mad-cob-ap-paredes mad-cob-ap-pilares mad-cob-fech-fechado mad-cob-fech-aberto mad-cob-tes-auto mad-cob-tes-pratt mad-cob-tes-howe mad-cob-tes-fink"],
    /* js/bimcoberturaui.js:145 */
    ["calhas", "Não há calha no modelo. Lance uma calha na aba Cobertura antes.", "cob-calha-calc"],
    /* js/bimcoberturaui.js:228 */
    ["forros", "Não há forro no modelo. Lance um em Acabamentos › Forro.", "cob-sanca cob-forro-estrutura cob-luminarias"],
    /* js/bimcoberturaui.js:263 */
    ["cobertura", "Não há telhado nem forro no modelo.", "cob-quant"],
    /* js/conccalcular.js:124 */
    ["concEstrutura", "Não há estrutura lançada. Use Estrutura › Sugerir estrutura antes.", "conc-calcular"],
    /* js/concui.js quant(): só conta peça pré-lançada */
    ["concPrelancada", "Não há peça pré-lançada. Use o Pré-lançar estrutura antes.", "conc-quant"],
    /* js/concui.js:327, 521 e js/concvisual.js:547 */
    ["concCalculado", "Rode o Calcular estrutura antes: esta saída usa o último cálculo.",
      "conc-memorial conc-pranchas conc-sim-def conc-sim-diag conc-sim-util conc-sim-laje"],
    /* js/metalui.js:593, 620, 646; js/metalfabui.js:140, 344, 514; js/metalorcfabui.js:62; js/metalproducaoui.js:77 */
    ["aco", "Não há peça de aço no modelo. Lance as peças na aba Metálica.",
      "met-numerar met-desenho met-pintura met-relacao met-listas met-pacote met-etiquetas met-orcfab met-dstv"],
    ["acoPerfil", "Não há perfil de aço no modelo. Lance as peças na aba Metálica.", "met-corte"],
    ["acoChapa", "Não há chapa de aço no modelo.", "met-nesting met-dxf"],
    ["acoDobrada", "Não há chapa dobrada no modelo. Crie em Metálica › Chapa dobrada antes.", "met-planif"],
    ["acoMetal", "Não há peça de aço da aba Metálica no modelo.", "met-lista-montagem"],
    /* js/metalfabui.js:241 */
    ["portico", "As pranchas executivas saem de um pórtico da biblioteca (Metálica › Pórticos). Este modelo não tem nenhum.", "met-executivo"],
    /* js/marcenariaui.js:110, 208, 446 */
    ["marcenaria", "Nenhum módulo de marcenaria no modelo. Use Marcenaria › Inserir módulo.", "marc-editar marc-explodir marc-etiquetas"],
    /* js/marcenariaui.js _semNada: módulo OU peça de madeira do modelo */
    ["madeiraMarcenaria", "Nenhum módulo nem peça de madeira no modelo. Use Marcenaria › Inserir módulo, Pergolado, Deck ou Tesoura.",
      "marc-plano marc-planilha marc-cortecloud marc-csv marc-dxf marc-ferragens marc-serradas"],
    /* js/marmorariaui.js:187 */
    ["marmore", "Nenhuma bancada de pedra no modelo. Use Bancada de banheiro ou Bancada de cozinha.", "marm-executivo marm-orcamento"],
    /* js/elecircuitosui.js:150 */
    ["circuitos", "Rode \"Circuitos e quadro\" antes: as pranchas leem o projeto gravado no quadro.", "ele-circ-pdf ele-circ-dxf"]
  ];

  /* famílias inteiras de comandos com o mesmo começo de nome (as telhas entram conforme o catálogo): a mesma regra de cima.
     Ficam de fora os que só calculam ou conferem (met-ac-verificar, met-tq-calcular). */
  var PREFIXOS = [["3PCED", /^(tel-mod-|cob-tt-|met-pronta-|met-ac-(?!verificar$)|met-tq-(?!calcular$))/]];
  function letrasDe(id) {
    if (VISTA_DE[id]) return VISTA_DE[id];
    for (var i = 0; i < PREFIXOS.length; i++) if (PREFIXOS[i][1].test(id)) return PREFIXOS[i][0];
    return "";
  }

  var VISTA_DE = {}, FATO_DE = {}, TEXTO_DE = {};
  REGRAS_VISTA.forEach(function (r) { r[1].split(" ").forEach(function (id) { if (id) VISTA_DE[id] = r[0]; }); });
  MOTIVOS_CONTEUDO.forEach(function (r) {
    TEXTO_DE[r[0]] = r[1];
    r[2].split(" ").forEach(function (id) { if (id) FATO_DE[id] = r[0]; });
  });

  var LETRA = { "3d": "3", planta: "P", detalhe: "P", corte: "C", elevacao: "E", desenho: "D", folha: "F", tabela: "T", delim: "R" };

  /* o tipo da vista pelo id (`def` = Bim2D.def(id), só preciso nas vistas novas d2v-: planta duplicada, chamada de
     detalhe, vista de desenho e cortes novos têm o MESMO prefixo). Sem saber, devolve "" (não apaga nada). */
  function tipoVista(id, def) {
    var s = String(id == null ? "" : id);
    if (!s) return "";
    if (/^fl-/.test(s)) return "folha";
    if (/^dl-/.test(s)) return "delim";   /* a aba de delimitar o revestimento (js/bimdelimitaui.js) */
    if (/^d2t-/.test(s)) return "tabela";
    if (/^d2p-/.test(s)) return "planta";
    if (/^d2c-/.test(s)) return "corte";
    if (/^d2e-/.test(s)) return "elevacao";
    if (/^d2v-/.test(s)) {
      if (!def) return "";
      if (def.tipo === "desenho") return "desenho";
      if (def.tipo === "corte") return (def.p6 === "elevacao" || def.p6base === "elevacao") ? "elevacao" : "corte";
      return def.p6 === "chamada" ? "detalhe" : "planta";
    }
    return "3d";   /* a {3D} e as abas 3D salvas */
  }

  var ONDE = {
    "3d": "Não funciona no 3D.", planta: "Não funciona na planta.", detalhe: "Não funciona na vista de detalhe.", corte: "Não funciona no corte.",
    elevacao: "Não funciona na elevação.", desenho: "Não funciona na vista de desenho.", folha: "Você está numa prancha.", tabela: "Você está numa tabela.",
    delim: "Você está delimitando um revestimento."
  };
  /* no corte e na elevação, o PORQUÊ (o resumo da tabela RECUSA de js/bimvistaplano.js, que só aparecia depois do clique) */
  var PORQUE_DE_LADO = {
    piso: "O contorno da laje se desenha de cima.", "furo-laje": "O furo é um contorno na laje, visto de cima.",
    eixo: "O eixo é uma linha de referência vista de cima.", escada: "A escada nasce do 1º degrau e da direção da subida, vistos de cima.",
    "escada-u": "A escada nasce do 1º degrau e da direção da subida, vistos de cima.", rampa: "A rampa nasce do pé e da direção da subida, vistos de cima.",
    "guarda-corpo": "O guarda-corpo segue um caminho visto de cima.", fundacao: "A fundação se posiciona pelos eixos e pelo pilar, de cima.",
    forro: "O contorno do forro se desenha de cima."
  };
  function motivoVista(id, fatos, rotulo) {
    var letras = letrasDe(id), t = fatos.vista;
    if (!letras || !t || !LETRA[t]) return "";
    if (letras.indexOf(LETRA[t]) >= 0) return "";
    /* lado a lado o 3D continua à vista: o que funciona nele não se apaga */
    if (fatos.ladoALado && letras.indexOf("3") >= 0) return "";
    if (t === "delim") return ONDE[t] + " Conclua ou cancele para usar " + (rotulo || "esta ferramenta") + ".";
    if (letras === "F") return "Abra uma folha para usar esta ferramenta.";
    if (letras === "3") return (t === "folha" || t === "tabela" ? ONDE[t] + " " : "") + "Só funciona no 3D. Abra a vista 3D.";
    var onde = ONDE[t], usar = " para usar " + (rotulo || "esta ferramenta") + ".";
    if (letras.indexOf("3") < 0) return onde + " Abra uma planta" + (letras.indexOf("C") >= 0 ? ", um corte ou uma elevação" : " ou um corte") + usar;
    if ((t === "corte" || t === "elevacao") && PORQUE_DE_LADO[id]) onde += " " + PORQUE_DE_LADO[id];
    return onde + " Abra a planta ou o 3D" + usar;
  }

  /* A VISTA QUE RESOLVE, para o botão do balão (js/indisponivel.js): "planta", "3d" ou "". Antes do botão apagado, a Laje no
     corte abria uma caixa com "Abrir a planta do Térreo"; apagada, sobrava só a frase e a pessoa ia procurar a planta sozinha.
     "" = a vista não é o problema (falta parede, falta calcular…), ou a saída é outra: concluir a delimitação, escolher a folha. */
  function destino(id, fatos) {
    if (!fatos || fatos.vista === "delim" || !motivoVista(id, fatos)) return "";
    var letras = letrasDe(id);
    if (letras.indexOf("P") >= 0) return "planta";
    return letras.indexOf("3") >= 0 ? "3d" : "";
  }
  /* comandos que só ARMAM uma ferramenta: nada muda no modelo até o clique na vista. Com eles o botão do balão abre a vista e
     já deixa a ferramenta na mão. ⚠ Quem age na seleção ou lança peça sozinho (Fixar, Unir telhado, Demolir, Gerar ambientes)
     fica FORA: rodar junto com a troca de vista mudaria o projeto sem a pessoa ver. */
  var SO_ARMA = {};
  "parede porta janela pilar viga trelica piso furo-laje eixo escada escada-u rampa guarda-corpo fundacao".split(" ").forEach(function (id) { SO_ARMA[id] = 1; });

  /* `fatos` = { vista, ladoALado, paredes, paredesBloco, … } (fatosDoModelo). Devolve "" ou o motivo. */
  function motivo(id, fatos, rotulo) {
    if (!fatos) return "";
    var m = motivoVista(id, fatos, rotulo);
    if (m) return m;
    var f = FATO_DE[id];
    if (f && (fatos[f] === false || fatos[f] === 0)) return TEXTO_DE[f];
    return "";
  }

  /* ---- os fatos do modelo ---------------------------------------------- */
  function ehBlocok(c) {
    var tp = c && c.tipoParede; if (!tp) return false;
    if (/^blk-/.test(String(tp.id || ""))) return true;
    return arr(tp.camadas).some(function (k) { return k && k.face === "nucleo" && /^blocok_/.test(String(k.id || "")); });
  }
  function ehAcoArq(c) { return (c.tipo === "viga" || c.tipo === "pilar") && !!c.perfil && (c.material === "aco" || /^(I|U|L|tubo-ret|tubo-circ)$/.test(c.perfil.forma)); }

  /* `estado` = BIM.editarEstado().estado · `deps` = { familiaDe, ehWf, listarCalhas, ehMarmoraria, madeiraMarcenaria }.
     Sem a dependência, o fato que precisa dela fica desconhecido (não apaga nada). */
  function fatosDoModelo(estado, deps) {
    if (!estado) return {};
    deps = deps || {};
    var f = { paredes: false, paredesBlocok: false, concEstrutura: false, concPrelancada: false, aco: false, acoPerfil: false, acoChapa: false,
      acoDobrada: false, acoMetal: false, portico: false, circuitos: false, marcenaria: false };
    if (deps.familiaDe) f.paredesBloco = false;
    if (deps.ehWf) f.paredesWoodFrame = false;
    if (deps.ehMarmoraria) f.marmore = false;
    arr(estado.caixas).forEach(function (c) {
      if (!c) return;
      if (c.tipo === "parede") {
        f.paredes = true;
        if (ehBlocok(c)) f.paredesBlocok = true;
        else if (deps.familiaDe && !f.paredesBloco && deps.familiaDe(c, false)) f.paredesBloco = true;
        if (deps.ehWf && !f.paredesWoodFrame && deps.ehWf(c)) f.paredesWoodFrame = true;
      }
      if (c.porticoInfo && c.porticoInfo.tipo) f.portico = true;
      if (c.conc) {
        if (c.conc.papel === "pilar" || c.conc.papel === "viga" || c.conc.papel === "laje") f.concEstrutura = true;
        if (c.conc.origem === "prelanc") f.concPrelancada = true;
      }
      if (c.andaime) return;   /* tubo de locação não é aço fabricado (js/metalfab.js pecasFab) */
      if (c.tipo === "metal" && c.metal) {
        var k = c.metal.kind, dobrada = k === "perfil" && !!c.metal.perfil && c.metal.perfil.forma === "dobrada";
        f.acoMetal = true;
        if (k === "chapa" || k === "perfil" || k === "mecanica") f.aco = true;
        if (k === "chapa" || dobrada) f.acoChapa = true;
        if (dobrada) f.acoDobrada = true;
        if (k === "perfil" && !dobrada) f.acoPerfil = true;
      } else if (ehAcoArq(c)) { f.aco = true; f.acoPerfil = true; }
    });
    var fams = arr(estado.familias);
    fams.forEach(function (x) {
      if (!x) return;
      if (/^ra-(marc|carp)-/.test(String(x.famId || ""))) f.marcenaria = true;
      if (deps.ehMarmoraria && !f.marmore && deps.ehMarmoraria(x.famId)) f.marmore = true;
      if (x.inst && x.inst.Projeto_eletrico) f.circuitos = true;
    });
    if (f.marcenaria) f.madeiraMarcenaria = true;
    else if (!fams.length) f.madeiraMarcenaria = false;
    else if (deps.madeiraMarcenaria) f.madeiraMarcenaria = !!deps.madeiraMarcenaria(fams);
    function algumOk(l) { return arr(l).some(function (t) { return t && t.ok; }); }
    f.paredeOuModelo = f.paredes || !!deps.modeloAberto;
    f.ambientes = arr(estado.ambientes).length > 0;
    f.telhados = algumOk(estado.telhados);
    f.forros = algumOk(estado.forros);
    f.cobertura = f.telhados || f.forros || arr(estado.coberturas).length > 0;
    if (deps.listarCalhas) f.calhas = arr(deps.listarCalhas(estado)).length > 0;
    return f;
  }

  /* ids das regras — o teste confere que todos existem na fita */
  function ids() {
    var o = {};
    Object.keys(VISTA_DE).forEach(function (k) { o[k] = 1; });
    Object.keys(FATO_DE).forEach(function (k) { o[k] = 1; });
    return Object.keys(o);
  }

  var BimDisponivel = {
    motivo: motivo, destino: destino, soArma: function (id) { return !!SO_ARMA[id]; }, fatosDoModelo: fatosDoModelo, tipoVista: tipoVista, ids: ids,
    regraVista: letrasDe, regraConteudo: function (id) { return FATO_DE[id] || ""; }
  };
  global.BimDisponivel = BimDisponivel;
  if (typeof module !== "undefined" && module.exports) module.exports = BimDisponivel;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
