/* =====================================================================
 * menuarvore.js — O MENU EM DOIS NÍVEIS
 *
 * POR QUE ESTE ARQUIVO EXISTE (01/09/2026)
 * A barra tinha 37 itens em lista plana e media 2.169 px de altura numa tela
 * de 1.000: rolava duas telas e meia. Em módulo de pouco conteúdo, o menu era
 * o objeto mais pesado da página. Medido, não achado.
 *
 * E não era falta de mecanismo: já existiam menu enxuto (fixar favoritos),
 * recentes, modo foco e busca. O que faltava era HIERARQUIA — seis módulos
 * que são um fluxo só (Insumos → Requisição → Cotação → Compra → Fornecedor
 * → Estoque) ocupavam seis linhas do mesmo nível que "Painel".
 *
 * ⚠ RECOLHER NÃO É ESCONDER. A regra do menu enxuto continua valendo: nada
 * sai do sistema sem o cliente mandar. Grupo fechado é um clique de distância
 * e continua na busca (Ctrl+K); grupo do módulo aberto nasce expandido, para
 * a pessoa nunca perder a referência de onde está.
 *
 * Motor puro de propósito: recebe a lista de módulos e devolve a árvore, sem
 * tocar em DOM. A tela (js/gestao.js `renderSidebar`) só desenha o que sai
 * daqui — nesta base já passou no gate um recurso inteiro cujo motor estava
 * certo e cuja fiação não existia.
 * ===================================================================== */
(function (global) {
  "use strict";

  function texto(s) { return String(s == null ? "" : s); }

  /* O rótulo dentro do grupo pode ser mais curto que o nome do módulo: com o
     grupo "Equipe" na frente, "Ponto / Folha" vira "Ponto" e para de quebrar
     em duas linhas. ⚠ O `nome` NÃO muda — é ele que a busca (Ctrl+K) mostra,
     e lá não há grupo nenhum dando contexto. */
  function rotulo(m) { return texto((m && (m.curto || m.nome)) || ""); }

  /* --------------------------------------------------------------------
   * montar(modulos, grupos, opc) -> lista de nós, na ordem da barra
   *
   *   nó item : { tipo:"item",  mod }
   *   nó grupo: { tipo:"grupo", id, nome, aberto, temAtivo, filhos:[mod] }
   *
   * opc: { ativo, abertos:{id:true} }
   *
   * ⚠ NAO trata "menu enxuto" (fixados). Quem organizou o menu a mao segue
   * no caminho antigo -- lista plana + "Mais modulos" --, que tem suite
   * propria (e2e-menu-enxuto) protegendo seis comportamentos. Dois jeitos de
   * recolher a mesma barra brigariam, e a arvore existe para quem NAO
   * organizou nada: era esse menu que tinha 37 itens.
   * ------------------------------------------------------------------ */
  function montar(modulos, grupos, opc) {
    modulos = modulos || []; grupos = grupos || {}; opc = opc || {};
    var ativo = texto(opc.ativo);
    var abertos = opc.abertos || {};
    var nos = [], porGrupo = {}, ordemGrupo = [];

    modulos.forEach(function (m) {
      if (!m) return;
      var g = texto(m.g);
      if (!g || !grupos[g]) { nos.push({ tipo: "item", mod: m }); return; }
      if (!porGrupo[g]) { porGrupo[g] = []; ordemGrupo.push(g); nos.push({ tipo: "grupo", id: g }); }
      porGrupo[g].push(m);
    });

    /* segunda passada: agora que os filhos existem, o grupo se resolve */
    var saida = [];
    nos.forEach(function (n) {
      if (n.tipo === "item") { saida.push(n); return; }
      var filhos = porGrupo[n.id] || [];
      /* ⚠ GRUPO DE UM FILHO SÓ NÃO É GRUPO. Ele custaria uma linha de
         cabeçalho e um clique para revelar um item — mais navegação, não
         menos. Vira item direto. */
      if (filhos.length === 1) { saida.push({ tipo: "item", mod: filhos[0] }); return; }
      var temAtivo = false;
      filhos.forEach(function (f) { if (f.id === ativo) temAtivo = true; });
      saida.push({
        tipo: "grupo", id: n.id, nome: texto(grupos[n.id]),
        filhos: filhos, temAtivo: temAtivo,
        /* o grupo do módulo aberto SEMPRE expande, mesmo que o cliente o
           tenha fechado: sem isso a barra não mostra onde a pessoa está */
        aberto: temAtivo || abertos[n.id] === true
      });
    });

    return saida;
  }

  /* Quantas LINHAS a barra desenha. É a medida que interessa — foi o número
     que mostrou o problema (37 linhas, 2.169 px) e é o que prova a correção. */
  function linhas(arvore) {
    var n = 0;
    (arvore || []).forEach(function (no) {
      if (no.tipo === "sep") return;
      if (no.tipo === "item") { n++; return; }
      n += 1 + (no.aberto ? no.filhos.length : 0);
    });
    return n;
  }

  /* Alterna um grupo. Devolve o mapa novo — quem grava é a tela, porque a
     preferência é de aparelho (a mesma regra do menu enxuto: cada um
     organiza o seu sem reescrever o do colega pela nuvem). */
  function alternar(abertos, id) {
    var novo = {};
    for (var k in (abertos || {})) { if (Object.prototype.hasOwnProperty.call(abertos, k)) novo[k] = abertos[k]; }
    novo[id] = !novo[id];
    return novo;
  }

  /* Em que grupo mora um módulo (para abrir o grupo certo ao navegar por
     busca ou deep link, sem depender de clique na barra). */
  function grupoDe(modulos, id) {
    var achado = "";
    (modulos || []).forEach(function (m) { if (m && m.id === id) achado = texto(m.g); });
    return achado;
  }

  /* --------------------------------------------------------------------
   * SEÇÕES DA BARRA (14/12/2026) — Planejamento · Operação · Gestão · Análise · Sistema
   *
   * POR QUE EXISTE. Com a barra em lista (ícone + rótulo, 240 px), onze
   * entradas no mesmo nível voltariam a ser o muro de 37 linhas que a árvore
   * tirou. Os títulos de seção dão ao olho onde parar: quem quer "Compras"
   * procura em GESTÃO, não lê a barra de cima a baixo.
   *
   * ⚠ É AGRUPAMENTO DE APRESENTAÇÃO, NÃO DE PERMISSÃO. Quem decide se o módulo
   * aparece é o RBAC/licença (js/gestao.js `renderSidebar`, antes de `montar`).
   * Aqui só se distribui o que já chegou. Por isso seção sem nada some (sub-
   * usuário sem Relatórios não vê o título ANÁLISE vazio).
   *
   * ⚠ NENHUM MÓDULO PODE SUMIR AQUI. A chave de um nó é o id do GRUPO, ou — para
   * item solto — o id do módulo e, na falta, o grupo dele (grupo de um filho só
   * vira item, e o item carrega `g`). O que não casa em lugar nenhum vai para
   * a seção "Outros", no fim: módulo novo de uma versão futura aparece
   * mesmo que ninguém lembre de pôr no mapa, em vez de sumir da barra.
   * ------------------------------------------------------------------ */
  var SECOES = {
    ordem: [
      { id: "inicio", titulo: "" },
      { id: "planejamento", titulo: "Planejamento" },
      { id: "operacao", titulo: "Operação" },
      { id: "gestao", titulo: "Gestão" },
      { id: "analise", titulo: "Análise" },
      { id: "sistema", titulo: "Sistema" }
    ],
    /* chave -> [seção, posição dentro da seção] */
    chaves: {
      dashboard: ["inicio", 0],
      orcar: ["planejamento", 0], bim: ["planejamento", 1], orgao: ["planejamento", 2],
      obra: ["operacao", 0], canteiro: ["operacao", 1], equipe: ["operacao", 2],
      dinheiro: ["gestao", 0], suprimentos: ["gestao", 1], ativos: ["gestao", 2],
      relatorios: ["analise", 0],
      config: ["sistema", 0]
    }
  };

  function chaveDoNo(no, chaves) {
    if (!no) return "";
    if (no.tipo === "grupo") return chaves[no.id] ? no.id : "";
    if (no.tipo !== "item" || !no.mod) return "";
    if (chaves[no.mod.id]) return no.mod.id;
    var g = texto(no.mod.g);
    return g && chaves[g] ? g : "";
  }

  /* secoes(arvore, mapa) -> [{ id, titulo, nos:[nó] }], só as não vazias, na ordem do mapa */
  function secoes(arvore, mapa) {
    mapa = mapa || SECOES;
    var ordem = mapa.ordem || [], chaves = mapa.chaves || {};
    var por = {}, sobras = [];
    ordem.forEach(function (s) { por[s.id] = []; });
    (arvore || []).forEach(function (no, i) {
      if (!no || no.tipo === "sep") return;
      var k = chaveDoNo(no, chaves), alvo = k ? chaves[k] : null;
      if (alvo && por[alvo[0]]) por[alvo[0]].push({ no: no, pos: alvo[1] || 0, i: i });
      else sobras.push(no);
    });
    var saida = [];
    ordem.forEach(function (s) {
      var l = por[s.id];
      if (!l.length) return;
      l.sort(function (a, b) { return (a.pos - b.pos) || (a.i - b.i); });
      saida.push({ id: s.id, titulo: texto(s.titulo), nos: l.map(function (x) { return x.no; }) });
    });
    if (sobras.length) saida.push({ id: "outros", titulo: "Outros", nos: sobras });
    return saida;
  }

  /* ids de TODOS os módulos que as seções carregam (filhos de grupo inclusive) —
     é com isto que a suíte prova que nenhum sumiu na distribuição */
  function idsDasSecoes(lista) {
    var ids = [];
    (lista || []).forEach(function (s) {
      s.nos.forEach(function (no) {
        if (no.tipo === "item") ids.push(no.mod.id);
        else if (no.tipo === "grupo") no.filhos.forEach(function (f) { ids.push(f.id); });
      });
    });
    return ids;
  }

  var MenuArvore = {
    montar: montar, linhas: linhas, alternar: alternar,
    grupoDe: grupoDe, rotulo: rotulo,
    secoes: secoes, idsDasSecoes: idsDasSecoes, SECOES: SECOES
  };
  global.MenuArvore = MenuArvore;
  if (typeof module !== "undefined" && module.exports) module.exports = MenuArvore;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
