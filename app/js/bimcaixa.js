/* =====================================================================
 * bimcaixa.js — CAIXA DE FERRAMENTAS LATERAL do BIM (motor puro, 16/12/2026)
 *
 * Pedido do Rogério (plano "caminho curto", Fase 1): "aquela aba lateral
 * que você mostra ali, para chegar na porta, chegar nos componentes mais
 * rápido". A fita continua sendo o mapa completo; a caixa é o ATALHO de
 * quem modela: uma faixa estreita entre Propriedades e a vista com as
 * ferramentas de todo dia, em grupos (Modelar · Vista · Documentar · a
 * disciplina ativa).
 *
 * As regras que este arquivo guarda (o desenho é js/bimcaixaui.js):
 *  ⚠ O ID DA CAIXA É O ID DA FITA. A caixa não tem comando próprio: o
 *    clique chama BimShell.executar(id) com o MESMO id, e a ferramenta
 *    acende nos dois lugares. Comando inventado aqui seria um segundo
 *    caminho para a mesma coisa — e o dia em que a fita mudar, o botão da
 *    caixa ficaria mudo. tools/test-bimcaixa.js reprova id que não esteja
 *    na fita organizada (BimFita.ORG).
 *  · A dica diz ONDE o comando mora na fita ("Também em Arquitetura ›
 *    Esquadrias"): quem aprendeu pela caixa acha o resto do painel.
 *  · Recolhida/aberta é preferência do aparelho (localStorage, com
 *    try/catch): sem armazenamento a caixa nasce aberta e segue.
 *
 * PURO: não toca no DOM. Teste: node tools/test-bimcaixa.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function str(v) { return v == null ? "" : String(v); }

  var CHAVE = "orcapro:bim:caixa:v1";

  /* os três grupos fixos, na ordem do trabalho (criar → olhar → documentar). ⚠ Curtos de propósito: a 900 px de altura cabem
     ~17 botões de 32 px; o Medir já mora na barra de acesso rápido e a Região de detalhe na aba Detalhar (medido em 16/12/2026:
     com 21 botões a lista passava 165 px da faixa e os últimos só apareciam rolando). */
  var GRUPOS = [
    { id: "modelar", nome: "Modelar", ids: ["parede", "piso", "pilar", "viga", "porta", "janela", "escada", "cobertura", "componente"] },
    { id: "vista", nome: "Vista", ids: ["fx-modificar", "planta-2d", "corte-2d", "elevacao-vista", "fx-vista-3d"] },
    { id: "documentar", nome: "Documentar", ids: ["p7-cota-alinhada", "p7-nivel-cota", "p7-texto", "identificar-categoria", "p7-linha-detalhe"] }
  ];
  /* o 4º grupo muda com a disciplina ativa (js/bimdisciplinas.js). Coordenação ("completo") não tem: ali vale o geral. */
  var DISC = {
    civil: ["revestimentos", "ambiente", "forro", "guarda-corpo", "paginar-alvenaria", "demolir"],
    estrutura: ["fundacao", "trelica", "conc-prelancar", "conc-calcular", "estrutural"],
    hidraulica: ["tubo", "conexao", "aparelho", "acessorio-tubo", "tracar-ambiente", "verificar-sistemas"],
    eletrica: ["eletroduto", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "ele-circ"],
    metalica: ["met-pilar", "met-viga", "met-diagonal", "met-terca", "met-calc-calcular"],
    marcenaria: ["marc-inserir", "marc-pergolado", "marc-deck", "mad-calc-calcular"],
    marmoraria: ["marm-ambiente", "marm-banho", "marm-cozinha"],
    infra: ["p11-topo", "p11-plataforma", "inf-via-corredor", "inf-rede-abrir"]
  };

  /* procura o id num painel no formato do BimFita.ORG (ids: texto ou { grupo, itens }) */
  function noPainelOrg(p, id) {
    var L = arr(p.ids);
    for (var i = 0; i < L.length; i++) {
      var x = L[i];
      if (x === id) return true;
      if (x && typeof x === "object" && (x.grupo === id || arr(x.itens).indexOf(id) >= 0)) return true;
    }
    return false;
  }
  /* procura o id num painel no formato do BimRibbon.ABAS (comandos: { id, itens: [{ id }] }) */
  function noPainelVivo(p, id) {
    var L = arr(p.comandos);
    for (var i = 0; i < L.length; i++) {
      var c = L[i]; if (!c) continue;
      if (c.id === id) return true;
      var it = arr(c.itens);
      for (var k = 0; k < it.length; k++) if (it[k] && it[k].id === id) return true;
    }
    return false;
  }

  var BimCaixa = {
    CHAVE: CHAVE, GRUPOS: GRUPOS, DISC: DISC,

    /* os grupos à vista com a disciplina `disc`: os três fixos e, quando a disciplina tem, o dela (no fim, com o nome dela) */
    grupos: function (disc, nomeDisc) {
      var out = GRUPOS.map(function (g) { return { id: g.id, nome: g.nome, ids: g.ids.slice() }; });
      var d = DISC[str(disc)];
      /* ⚠ o grupo da disciplina vem logo depois de Modelar, não no fim: a 1440 × 900 a lista inteira não cabe e o que
         sobra fica embaixo, na rolagem — no fim, o Tubo do Hidro (o grupo que mais importa naquela disciplina) sumia (16/12/2026) */
      if (d && d.length) out.splice(1, 0, { id: "disc", disc: str(disc), nome: str(nomeDisc) || str(disc), ids: d.slice() });
      return out;
    },
    /* todos os ids que a caixa pode mostrar, sem repetir (para o teste conferir contra a fita) */
    ids: function () {
      var vistos = {}, out = [];
      function por(L) { L.forEach(function (id) { if (!vistos[id]) { vistos[id] = 1; out.push(id); } }); }
      GRUPOS.forEach(function (g) { por(g.ids); });
      Object.keys(DISC).forEach(function (k) { por(DISC[k]); });
      return out;
    },
    /* "Aba › Painel" de um id no layout ORGANIZADO (BimFita.ORG). `rotuloAba(abaId)` dá o nome da aba quando o ORG não traz.
       Devolve "" quando o id não está na fita — é o que o teste reprova. */
    caminhoOrg: function (id, org, rotuloAba) {
      var L = arr(org);
      for (var i = 0; i < L.length; i++) {
        var a = L[i], ps = arr(a && a.paineis);
        for (var j = 0; j < ps.length; j++) {
          if (noPainelOrg(ps[j], id)) {
            var ra = str(a.rotulo) || (typeof rotuloAba === "function" ? str(rotuloAba(a.id)) : "") || str(a.id);
            return ra + " › " + str(ps[j].nome);
          }
        }
      }
      return "";
    },
    /* o mesmo, na fita VIVA (BimRibbon.ABAS, já reorganizada ou não): é o que a dica usa — a verdade é a fita desenhada */
    caminhoVivo: function (id, abas, rotuloAba) {
      var L = arr(abas);
      for (var i = 0; i < L.length; i++) {
        var a = L[i], ps = arr(a && a.paineis);
        if (a && a.tipo === "backstage") continue;
        for (var j = 0; j < ps.length; j++) {
          if (noPainelVivo(ps[j], id)) {
            var ra = (typeof rotuloAba === "function" ? str(rotuloAba(a.id, a.rotulo)) : "") || str(a.rotulo) || str(a.id);
            return { aba: str(a.id), texto: ra + " › " + str(ps[j].nome).replace(/^Elétrica · /, "") };
          }
        }
      }
      return null;
    },
    /* ids da caixa que NÃO estão na fita organizada (o teste reprova a lista não vazia) */
    orfaos: function (org) {
      var self = this;
      return this.ids().filter(function (id) { return !self.caminhoOrg(id, org); });
    },
    /* a dica do botão: o nome, o que faz (a dica da própria fita), onde mora na fita e o duplo clique */
    dica: function (rotulo, dicaFita, caminho, temTipo) {
      var t = str(rotulo).replace(/\n/g, " ");
      var d = str(dicaFita);
      var out = t + (d ? " — " + d : "");
      if (caminho) out += "\nTambém em " + caminho + ".";
      if (temTipo) out += "\nDuplo clique: escolher o tipo (Propriedades) e as opções da ferramenta.";
      return out;
    },

    /* preferência do aparelho: { recolhida }. Sem escolha gravada a caixa nasce RECOLHIDA (29/12/2026, pedido 263: a fita já traz tudo e o desenho fica
       com o lugar); quem a deixou aberta continua com ela aberta, e Vista › Janelas › Interface do usuário a traz de volta */
    lerEstado: function (storage) {
      var o = { recolhida: true };
      try { var s = storage && storage.getItem(CHAVE); if (s) { var v = JSON.parse(s); if (v && typeof v === "object") o.recolhida = v.recolhida === true; } } catch (e) {}
      return o;
    },
    gravarEstado: function (storage, est) {
      var o = { recolhida: !!(est && est.recolhida) };
      try { if (storage) storage.setItem(CHAVE, JSON.stringify(o)); } catch (e) { return false; }
      return true;
    }
  };

  global.BimCaixa = BimCaixa;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCaixa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
