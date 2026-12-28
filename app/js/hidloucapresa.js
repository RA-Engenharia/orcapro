/* =====================================================================
 * hidloucapresa.js — LOUÇAS E METAIS PRESOS (28/12/2026). ES5. Global: HidLoucaPresa.
 * Pedido do Rogério: "uma vez lançadas as louças e metais no projeto, elas vão ficar presas, só podendo selecionar a peça se deixar ligado em
 * propriedade ou em um botão, para que só selecionemos de fato o que precisamos dela, que são os pontos de entrada e saída de água, esgoto e elétrica;
 * assim não vai ficar atrapalhando no traçado".
 *
 * Presa quer dizer: o CLIQUE, a JANELA e o ARRASTO passam por ela.
 *   · clicou nela com um tubo atrás (ou embaixo): pega o tubo;
 *   · clicou só nela: nada fica selecionado, os pontos de ligação aparecem com "+" (js/biminstcon.js) e a ficha dela abre em Propriedades;
 *   · a janela e o arrasto não a levam, então mover, apagar e selecionar tudo mexem só no resto.
 * Quem pega a peça inteira: o botão "Louças presas" desligado, "Soltar esta peça" (Propriedades, clique direito ou o botão ao lado dos pontos) e o
 * Ctrl+clique (o Ligar selecionados soma aparelhos assim). As listas, o Mostrar no 3D e as ferramentas armadas não passam por aqui: seguem como eram.
 * ⚠ O "Traçar" vale para os aparelhos da seleção. Com eles presos a janela não os traria, e o Traçar perguntaria "nada selecionado": por isso a última
 *   seleção guarda à parte as presas que ficaram de fora (`presas()`), e o Traçar as lê.
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro_bim_loucas_presas", soltas = {}, pend = [], ultimas = [], ID = "loucas-presas", BANCADA = /^bancada_/, METAL = { "hid-ducha-eletrica": 1 };
  function arr(v) { return Array.isArray(v) ? v : []; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function idDe(u) { return String(u).replace(/^edit:/, ""); }
  function ligada() { try { return global.localStorage ? global.localStorage.getItem(CHAVE) !== "0" : true; } catch (e) { return true; } }
  /* a família posta no modelo (sem refazer o estado: quem responde é o visor) */
  function fam(u) { if (!/^edit:/.test(String(u))) return null; try { return global.BIM && global.BIM.famDaPeca ? global.BIM.famDaPeca(idDe(u)) : null; } catch (e) { return null; } }

  /* louça ou metal: o que o Projeto inteligente trata como aparelho, mais o que o catálogo põe em "louças". Bancada só quando tem ponto de água (com cuba) */
  function ehLouca(f, avaliarFam) {
    if (!f || !f.famId) return false;
    if (METAL[f.famId]) return true;
    var K = dep("HidKit", "./hidkit.js"), H = dep("HidFamilias", "./hidfamilias.js"), k = K ? K.tipoDaFamilia(f.famId, f.tipoId) : null, d = null;
    if (k && BANCADA.test(k)) { try { return arr((avaliarFam(f.famId, f.tipoId, f.inst) || {}).conectores).length > 0; } catch (e) { return false; } }
    if (k) return true;
    try { d = H && H.porId ? H.porId(f.famId) : null; } catch (e2) { d = null; }
    return !!(d && d.categoria === "loucas");
  }
  function aval() { return function (f, t, i) { return global.BIM.familiaAvaliar(f, t, i); }; }
  function presa(u) { if (!ligada() || !u || soltas[idDe(u)]) return false; var f = fam(u); return !!f && ehLouca(f, aval()); }

  var L = {
    ID: ID, ehLouca: ehLouca, ligada: ligada, presa: presa,
    solta: function (u) { return !!soltas[idDe(u)]; },
    /* CLIQUE: u = a peça sob o cursor; outras = o que mais o raio (ou o desenho) achou ali; op.ctrl e op.sel (a seleção de agora) → { u, presa } */
    clique: function (u, outras, op) {
      op = op || {}; if (!u || op.ctrl || !presa(u) || arr(op.sel).indexOf(u) >= 0) return { u: u, presa: null };
      /* atrás da louça só interessa a instalação: a parede de trás continuaria atrapalhando */
      var t = arr(outras).filter(function (x) { return x && x !== u && !presa(x) && (typeof op.ehInst === "function" ? op.ehInst(x) : false); })[0] || null;
      return { u: t, presa: t ? null : u };
    },
    /* JANELA: tira as presas da lista e guarda quais eram */
    janela: function (ids) { var fica = []; pend = []; arr(ids).forEach(function (u) { if (presa(u)) pend.push(u); else fica.push(u); }); return fica; },
    /* o visor chama a cada seleção nova: as presas valem só para a seleção que as deixou de fora */
    _selecaoMudou: function () { ultimas = pend; pend = []; },
    presas: function () { return ultimas.slice(); },
    /* depois do clique que caiu só na louça: os pontos dela e a ficha */
    mostrar: function (u) {
      ultimas = [u];
      try { if (global.BimInstCon) global.BimInstCon.aoSelecionar([u]); } catch (e) {}
      try { if (global.BIM && global.BIM.mostrarFicha) global.BIM.mostrarFicha(u); } catch (e2) {}
      status("Peça presa: clique num ponto (+) para puxar o tubo dali. Para mover ou apagar a peça, use Soltar esta peça.");
      return true;
    },
    textoJanela: function () { return pend.length || ultimas.length ? " " + (pend.length || ultimas.length) + " louça(s) e metal(is) presos ficaram de fora." : ""; },
    ligar: function (v) {
      v = !!v; try { global.localStorage.setItem(CHAVE, v ? "1" : "0"); } catch (e) {}
      if (v) soltas = {};
      try { if (global.BimRibbon && global.BimRibbon.setAtivo) global.BimRibbon.setAtivo(ID, v); } catch (e2) {}
      if (v && global.BIM && global.BIM.selecao && global.BIM.selecionar) { var s = arr(global.BIM.selecao().uids), f = s.filter(function (u) { return !presa(u); }); if (f.length !== s.length) global.BIM.selecionar(f, "trocar"); }
      status(v ? "Louças e metais presos: o clique pega só os pontos de ligação." : "Louças e metais soltos: o clique volta a pegar a peça inteira.");
      return v;
    },
    soltar: function (u) { soltas[idDe(u)] = 1; if (global.BIM && global.BIM.selecionar) global.BIM.selecionar(["edit:" + idDe(u)], "trocar"); status("Peça solta: dá para mover, girar e apagar. Prenda de novo em Propriedades."); return true; },
    prender: function (u) { delete soltas[idDe(u)]; if (!ligada()) L.ligar(true); if (global.BIM && global.BIM.selecionar) global.BIM.selecionar([], "trocar"); status("Peça presa de novo."); return true; },
    itensMenu: function (o) {
      var u = o && o.uid ? "edit:" + idDe(o.uid) : null, f = u && /^edit:/.test(String(o.uid)) ? fam(u) : null; if (!f || !ehLouca(f, aval())) return [];
      return presa(u) ? [{ id: "louca-soltar", rotulo: "Soltar esta peça (louças presas)", fn: function () { L.soltar(u); } }] : [{ id: "louca-prender", rotulo: "Prender esta peça", fn: function () { L.prender(u); } }];
    },
    /* Propriedades: a seção da louça */
    secao: function (u) {
      if (!u || !/^edit:/.test(String(u))) return null; var f = fam(u); if (!f || !ehLouca(f, aval())) return null;
      var p = presa(u);
      return { nome: "Seleção no traçado", params: [
        { id: "louca-est", rotulo: "Situação", leitura: true, valor: p ? "Presa: o clique pega só os pontos" : "Solta: o clique pega a peça" },
        { id: "louca-uma", rotulo: "Esta peça", tipo: "botao", rotuloBotao: p ? "Soltar esta peça" : "Prender esta peça", fn: function () { if (p) L.soltar(u); else L.prender(u); } },
        { id: "louca-todas", rotulo: "Louças e metais", tipo: "botao", rotuloBotao: ligada() ? "Soltar todas" : "Prender todas", fn: function () { L.ligar(!ligada()); } }] };
    },
    registrar: function (reg, R, G) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: ID, rotulo: "Louças\npresas", icone: "cadeado", tipo: "alterna", persistente: true,
          dica: "Ligado: louças e metais não são pegos pelo clique, pela janela nem pelo arrasto. O clique mostra só os pontos de água, esgoto e elétrica. Desligado: a peça inteira volta a ser selecionada. Ctrl+clique pega a peça nos dois casos." }]);
        if (global.BimDisciplinas && global.BimDisciplinas.declarar) global.BimDisciplinas.declarar([ID], "hidraulica");
        if (R.setAtivo) R.setAtivo(ID, ligada());
      } catch (e) {}
      reg[ID] = function (c) { L.ligar(c && c.ligado != null ? c.ligado : !ligada()); return true; };
      if (G && G._bimPropsPeca && !G._loucaPresaProps) {
        var antes = G._bimPropsPeca; G._loucaPresaProps = true;
        G._bimPropsPeca = function (info) { var p = antes.apply(this, arguments); try { var s = p && p.secoes && info ? L.secao(info.uid) : null; if (s) p.secoes = p.secoes.concat([s]); } catch (x) {} return p; };
      }
      return true;
    },
    _zerar: function () { soltas = {}; pend = []; ultimas = []; }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = L;
  global.HidLoucaPresa = L;
})(typeof window !== "undefined" ? window : globalThis);
