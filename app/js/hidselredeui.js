/* =====================================================================
 * hidselredeui.js — SELECIONAR A REDE na tela (fiação FINA do js/hidselrede.js; F1 da noite de 01/12/2026). ES5.
 * Global: HidSelRedeUI.
 *
 *  · aba contextual de tubos (js/bimfita.js, painel Sistema): Selecionar trecho · Selecionar sistema · Mesmo DN · Isolar sistema · Trocar sistema;
 *  · botão direito no tubo (js/gestao.js → itensMenu): os mesmos itens; na caixa/conexão/registro, "Selecionar sistema";
 *  · Tab com 1 tubo selecionado e NENHUMA ferramenta armada: tubo → trecho → sistema → tubo (a barra de status diz "Trecho: N tubos" /
 *    "Sistema AF-1: N tubos, X m"). O Tab que já é de outro lugar NÃO muda: o traço (js/bimplantamodelar.js), o arraste do joelho
 *    (js/biminstarr.js), as opções do Ligar A→B (js/biminstui.js) e a troca de peça sob o cursor (js/bimselecao.js) tratam antes e
 *    marcam o evento (defaultPrevented) — este ouvinte entra DEPOIS e só age se ninguém usou o Tab;
 *  · atalhos de duas letras: ST (selecionar trecho) e SS (selecionar sistema), no modo de edição.
 * Trocar sistema: prévia num diálogo (material que muda, DN fora da lista, declividade do destino gravitacional, "o resto da rede continua…")
 * e UM lote (um Ctrl+Z desfaz). Isolar: o isolar temporário de js/bimselinst.js; "Mostrar todos" desfaz.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function B() { return global.BIM || null; }
  function H() { return global.HidSelRede || null; }
  function SI() { return global.BimSelInst || null; }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "info"); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  var ATALHOS_EDITAR_TUBO = [["DV", "ctx-ed-dividir"], ["UN", "ctx-ed-unir"], ["ET", "ctx-ed-estender"], ["DS", "ctx-ed-desvio"], ["AT", "ctx-ed-alinhar"], ["TS", "ctx-ed-inspecao"], ["UB", "ctx-ed-unirconexao"], ["AJ", "ctx-ajustar-caixa"]];   /* AJ: ajustar a caixa ao tubo (15/12/2026; J não é tecla de uma letra) */
  var ROTULO_PARADA = { ramificacao: "tê/junção", peca: "caixa ou ralo", aparelho: "aparelho", acessorio: "registro ou acessório", ponta: "ponta solta" };

  var U = {
    VERSAO: 2, _tab: null, ATALHOS_EDITAR: ATALHOS_EDITAR_TUBO,
    /* só com a prévia hidro — o mesmo critério dos outros menus do hidro */
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _ctx: function () {
      var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; }
      return e && e.estado && H() ? { b: b, estado: e.estado, aval: b.familiaAvaliar, n: e.ops } : null;
    },
    /* a rede do estado atual, guardada até a edição mudar (o Tab não recalcula o projeto inteiro a cada aperto) */
    _rede: function (c) { return H().redeGuardada ? H().redeGuardada(c.estado, c.aval, c.n) : null; },
    /* o foco está na vista do BIM? (nada focado, ou a própria tela de desenho). Botão da fita, painel de Propriedades, lista ou qualquer outro controle com foco: o Tab é do navegador */
    _focoNaVista: function () {
      var d = global.document; if (!d) return true;
      var ae = d.activeElement; if (!ae || ae === d.body || ae === d.documentElement) return true;
      if (String(ae.tagName || "").toLowerCase() === "canvas") return true;
      try { if (ae.closest && ae.closest("canvas")) return true; } catch (e) {}
      return false;
    },
    _selecao: function () { var b = B(); try { return (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { return []; } },
    /* o tubo de partida: o uid dado, ou o último selecionado que seja de instalação */
    _tubo: function (c, uid) {
      var h = H(), lista = uid ? [uid] : U._selecao().slice().reverse();
      for (var i = 0; i < lista.length; i++) { var id = h.tuboDoElemento(c.estado, c.aval, lista[i]); if (id) return id; }
      return null;
    },
    _precisa: function () { var t = "Selecione um tubo (ou uma conexão, caixa ou registro) do hidrossanitário primeiro."; status(t); toast(t, "aviso"); return false; },
    _selecionar: function (c, uids, nivel, origem, extra) {
      var feitos = [];
      try { feitos = c.b.selecionar(uids, "trocar") || []; } catch (e) { feitos = []; }
      var atual = U._selecao();
      U._tab = { nivel: nivel, origem: origem, uids: atual.slice() };
      if (extra) { U._tab.frente = extra.frente; U._tab.hist = extra.hist; }
      return feitos;
    },
    selecionarTrecho: function (uid) {
      var c = U._ctx(); if (!c) return false;
      var id = U._tubo(c, uid); if (!id) return U._precisa();
      var r = H().trechoDe(c.estado, c.aval, id); if (!r) return U._precisa();
      U._selecionar(c, r.uids, "trecho", id);
      var par = {}; r.paradas.forEach(function (p) { par[ROTULO_PARADA[p.tipo] || p.tipo] = 1; });
      status(H().textoNivel("trecho", r) + (Object.keys(par).length ? " (vai até: " + Object.keys(par).join(", ") + ")" : "") + ". Tab amplia até o sistema; Esc limpa.");
      return true;
    },
    selecionarSistema: function (uid) {
      var c = U._ctx(); if (!c) return false;
      var id = U._tubo(c, uid); if (!id) return U._precisa();
      var r = H().sistemaDe(c.estado, c.aval, id); if (!r) return U._precisa();
      U._selecionar(c, r.uids, "sistema", id);
      status(H().textoNivel("sistema", r) + (r.acessorios.length || r.pecas.length ? " (+" + plural(r.acessorios.length, "acessório", "acessórios") + ", " + plural(r.pecas.length, "peça", "peças") + ")" : "") + ". Isolar sistema e Trocar sistema valem para ele.");
      return true;
    },
    /* o mesmo sistema e o mesmo DN: escopo "projeto" (padrão) ou "vista" (o que a vista do clique mostra — o menu do botão direito usa o critério "dn" do js/bimselinst.js) */
    selecionarDn: function (uid, escopo) {
      var c = U._ctx(); if (!c) return false;
      var id = U._tubo(c, uid); if (!id) return U._precisa();
      var vis = null; if (escopo === "vista" && SI() && SI().visiveis) { try { vis = SI().visiveis("3d"); } catch (e) { vis = null; } }
      var r = H().porDn(c.estado, c.aval, id, { escopo: vis ? "vista" : "projeto", visiveis: vis });
      if (!r || !r.n) { status("Nenhum tubo do mesmo sistema e DN para selecionar."); return false; }
      U._selecionar(c, r.uids, "dn", id);
      status(r.nomeSistema + " DN " + r.dn + ": " + plural(r.n, "tubo", "tubos") + ", " + String(Math.round(r.metros * 100) / 100).replace(".", ",") + " m (" + (r.escopo === "vista" ? "nesta vista" : "no projeto") + ").");
      return true;
    },
    isolarSistema: function (uid, o) {
      var c = U._ctx(), si = SI(); if (!c) return false;
      var id = U._tubo(c, uid); if (!id) return U._precisa();
      var r = H().sistemaDe(c.estado, c.aval, id); if (!r || !si || !si.isolar) { status("Isolar precisa do visualizador carregado."); return false; }
      U._selecionar(c, r.uids, "sistema", id);
      /* COM CONTEXTO (02/12/2026): tubos e louças ligadas normais; a arquitetura e a louça não ligada de fundo em meio-tom; as outras instalações somem.
         Sem o motor do meio-tom (módulo antigo) ou com o.semContexto, o isolar de sempre. */
      if (!(o && o.semContexto) && si.isolarComContexto && H().planoContexto) {
        var pl = H().planoContexto(c.estado, c.aval, id, si.itens(null), { sistema: r });
        if (pl) {
          var n2 = si.isolarComContexto(pl.normais, { meiotom: pl.meiotom, ocultar: pl.ocultos });
          status("Sistema " + r.codigo + " isolado: " + plural(r.n, "tubo", "tubos") + (pl.ligados.length ? " e " + plural(pl.ligados.length, "aparelho ligado", "aparelhos ligados") : "") + "; a arquitetura fica de fundo em meio-tom (temporário). Mostrar todos (Modificar › Visibilidade) traz o resto de volta.");
          return n2 > 0;
        }
      }
      var n = si.isolar(r.uids);
      status("Sistema " + r.codigo + " isolado: " + plural(r.n, "tubo", "tubos") + " (temporário). Mostrar todos (Modificar › Visibilidade) traz o resto de volta.");
      return n > 0;
    },

    /* ---------------------------------------------------------------- TROCAR SISTEMA */
    _tubosSel: function (c) {
      var ts = arr(c.estado.instalacoes && c.estado.instalacoes.trechos), mapa = {}; ts.forEach(function (t) { mapa["edit:" + t.id] = t; });
      return U._selecao().filter(function (u) { return mapa[u]; }).map(function (u) { return mapa[u]; });
    },
    /* os destinos que servem a TODOS os tubos da seleção */
    destinos: function () {
      var c = U._ctx(); if (!c) return [];
      var tubos = U._tubosSel(c), h = H(), ok = null;
      tubos.forEach(function (t) { var d = h.destinosPara(t.sistema); ok = ok == null ? d : ok.filter(function (s) { return d.indexOf(s) >= 0; }); });
      return ok || [];
    },
    /* a prévia (sem gravar): { ok, ... } do HidSelRede.trocarSistema para a seleção */
    previaTroca: function (destino, o) {
      var c = U._ctx(); if (!c) return { ok: false, erro: "Sem projeto aberto." };
      return H().trocarSistema(c.estado, c.aval, U._tubosSel(c).map(function (t) { return t.id; }), destino, o || {});
    },
    /* grava: UM lote. Sem diálogo (a tela chama depois de confirmar; os testes chamam direto) */
    aplicarTroca: function (destino, o) {
      var c = U._ctx(); if (!c) return { ok: false };
      var r = U.previaTroca(destino, o); if (!r.ok) { status("Trocar sistema: " + r.erro); return r; }
      var ok = false; try { ok = !!c.b.editarLote(r.lote); } catch (e) { ok = false; }
      if (!ok) { status("Trocar sistema: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
      status(plural(r.n, "tubo agora é", "tubos agora são") + " " + r.nomeDestino + " (um Ctrl+Z desfaz de uma vez)." + (r.declividade.n ? " Atenção: " + plural(r.declividade.n, "tubo está", "tubos estão") + " abaixo da declividade mínima." : "") + (r.parcial && !r.redeInteira ? " O resto da rede continua como estava." : ""));
      return r;
    },
    trocarSistema: function () {
      var c = U._ctx(); if (!c) return false;
      var tubos = U._tubosSel(c);
      if (!tubos.length) { var t0 = "Selecione os tubos para trocar de sistema."; status(t0); toast(t0, "aviso"); return false; }
      var ds = U.destinos();
      if (!ds.length) { var t1 = "Esta seleção não tem um sistema para onde trocar (água fria ↔ água quente; esgoto ↔ pluvial ↔ ventilação)."; status(t1); toast(t1, "aviso"); return false; }
      var nome = function (s) { return global.BimInst && BimInst.SISTEMAS[s] ? BimInst.SISTEMAS[s].nome : s; };
      if (ds.length === 1) return U._confirmar(ds[0]);
      if (!global.UI || !UI.modal) return U._confirmar(ds[0]);
      UI.modal("Trocar sistema", '<div data-hsr="escolha"><p style="margin:0">Trocar ' + plural(tubos.length, "tubo", "tubos") + " para qual sistema?</p></div>",
        ds.map(function (s) { return { texto: nome(s), classe: "primary", onClick: function () { UI.fecharModal(); U._confirmar(s); } }; }).concat([{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]));
      return true;
    },
    _confirmar: function (destino) {
      var r = U.previaTroca(destino); if (!r.ok) { status("Trocar sistema: " + r.erro); toast(r.erro, "aviso"); return false; }
      if (!global.UI || !UI.modal) { U.aplicarTroca(destino); return true; }
      var h = '<div data-hsr="previa"><p style="margin:0 0 8px"><b>' + plural(r.n, "tubo vira", "tubos viram") + " " + esc(r.nomeDestino) + ".</b></p>" +
        (r.avisos.length ? '<ul style="margin:0 0 8px;padding-left:18px">' + r.avisos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="muted" style="margin:0">Só o sistema (e o material, quando o novo não serve) muda: a geometria fica. Um Ctrl+Z desfaz.</p></div>';
      var bts = [{ texto: "Trocar", classe: "primary", onClick: function () { UI.fecharModal(); U.aplicarTroca(destino); } }];
      if (r.parcial && !r.redeInteira) bts.push({ texto: "Trocar a rede inteira (+" + plural(r.parcial.n, "tubo", "tubos") + ")", onClick: function () { UI.fecharModal(); U.aplicarTroca(destino, { redeInteira: true }); } });
      bts.push({ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); status("Nada foi trocado."); } });
      UI.modal("Trocar sistema para " + r.nomeDestino, h, bts);
      return true;
    },

    /* ---------------------------------------------------------------- BOTÃO DIREITO */
    itensMenu: function (o) {
      o = o || {}; if (!o.uid || !U._ativo()) return [];
      var c = U._ctx(); if (!c) return [];
      var id = H().tuboDoElemento(c.estado, c.aval, o.uid); if (!id) return [];
      var uid = o.uid, ehTubo = ("edit:" + id) === String(uid);
      var it = [];
      if (ehTubo) it.push({ id: "hid-sel-trecho", rotulo: "Selecionar trecho", fn: function () { U.selecionarTrecho(uid); } });
      it.push({ id: "hid-sel-sistema", rotulo: "Selecionar sistema", fn: function () { U.selecionarSistema(uid); } });
      if (ehTubo) {
        it.push({ id: "hid-isolar-sistema", rotulo: "Isolar sistema", fn: function () { U.isolarSistema(uid); } });
        it.push({ id: "hid-trocar-sistema", rotulo: "Trocar sistema…", fn: function () { if (U._selecao().indexOf(uid) < 0) { try { c.b.selecionar([uid], "trocar"); } catch (e) {} } U.trocarSistema(); } });
      }
      return it;
    },

    /* ---------------------------------------------------------------- TAB */
    /* o que está armado agora: o Tab é de quem armou */
    ferramentas: function () {
      var b = B(), I = global.BimInstUI, v = null;
      try { v = b && b._volEstado ? b._volEstado() : null; } catch (e) { v = null; }
      var traco = null; try { traco = global.BimPlantaModelar && BimPlantaModelar.ferramenta ? BimPlantaModelar.ferramenta() : null; } catch (e2) { traco = null; }
      var arr0 = false; try { arr0 = !!(global.BimInstArr && BimInstArr.arrastando && BimInstArr.arrastando()); } catch (e3) { arr0 = false; }
      return { armada: !!(v && v.on && v.sub) || !!(I && I.armada && I.armada()), ligacao: !!(I && I._ligacao), linhaRef: !!(I && I._ref), arrasto: arr0, tracando: !!traco || !!(v && v.traco) };
    },
    passoTab: function () {
      var c = U._ctx(); if (!c) return null;
      return H().tabPasso(c.estado, c.aval, U._selecao(), U._tab, U._redeSe(c));
    },
    /* só calcula a rede (guardada) quando o Tab vai mesmo agir: com a seleção que não é de um tubo o tabPasso nem a pede */
    _redeSe: function (c) {
      var sel = U._selecao(); if (!sel.length) return null;
      return U._rede(c);
    },
    aplicarTab: function (voltar) {
      var c = U._ctx(); if (!c) return null;
      var p = H().tabPasso(c.estado, c.aval, U._selecao(), U._tab, U._redeSe(c), !!voltar); if (!p) return null;
      if (p.igual) { status(p.texto); return p; }
      U._selecionar(c, p.uids, p.nivel, p.origem, { frente: p.frente, hist: p.hist });
      if (p.nivel === "passo" || voltar) { status(p.texto); return p; }
      status(p.texto + (p.nivel === "sistema" ? ". Tab de novo volta ao tubo." : (p.nivel === "trecho" ? ". Tab de novo amplia até o sistema." : ".")));
      return p;
    },
    _tecla: function (e) {
      if (e.key !== "Tab" || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.shiftKey && !(U._tab && U._tab.hist && U._tab.hist.length)) return;   /* Shift+Tab só volta um passo do Tab da linha */
      var t = e.target || {}, tag = t.tagName ? String(t.tagName).toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable) return;
      try { if (global.document && global.document.getElementById("modal-bg")) return; } catch (e0) {}
      if (!U._focoNaVista()) return;   /* botão da fita ou painel com foco: o Tab é do navegador (move o foco), não amplia a seleção */
      if (!U._ativo()) return;
      var sel = U._selecao(); if (!sel.length || sel.length > 1 && !(U._tab && U._tab.uids && H().mesmoConjunto(sel, U._tab.uids))) return;   /* barato: sem seleção ou mais de 1 que não veio daqui, não é nosso */
      var f = U.ferramentas(), ctx = { armada: f.armada, ligacao: f.ligacao, linhaRef: f.linhaRef, arrasto: f.arrasto, tracando: f.tracando };
      if (!H().podeTab(ctx)) return;
      var p = null; try { p = U.aplicarTab(e.shiftKey); } catch (ex) { p = null; }
      if (p) { e.preventDefault(); e.stopPropagation(); }
    },
    _atalhos: function () {
      try {
        var P = global.BimPrecisao; if (!P) return false;
        P.ATALHOS_CMD = P.ATALHOS_CMD || {};
        if (!P.ATALHOS_CMD.ST) P.ATALHOS_CMD.ST = "ctx-sel-trecho";
        if (!P.ATALHOS_CMD.SS) P.ATALHOS_CMD.SS = "ctx-sel-sistema";
        /* PAINEL EDITAR (js/hideditarui.js; 02/12/2026): letras conferidas contra BimPrecisao.ATALHOS/ATALHOS_CMD, BimInstTipos.ATALHOS_PADRAO, BimFita.ATALHOS_FX
           e as teclas de UMA letra do BimMouse (F H I C M P 1-6, mais G e O): NENHUMA das duas letras pode ser uma delas, porque a tecla de uma letra age ANTES do par
           fechar (listener da janela, captura) — "RI" dispararia o Isolar (tecla I) junto com a inspeção, "CI" a caixa de corte. Achado na e2e de 02/12/2026.
           UB unir à conexão (Unir à Boca; "UC" não: a tecla C sozinha é a caixa de corte) · DV dividir · UN unir · ET estender · DS desvio · AT alinhar a cota do tubo ("AL" já é Alinhar do editor) · TS tê de inSpeção */
        /* os atalhos PERSONALIZADOS do usuário (BimInstTipos.atalhos: os dele ou os padrão) também contam: se ele já usa o par, o novo NÃO se registra (revisão R2, achado 9) */
        var uso = {}; try { var IT = global.BimInstTipos; uso = IT && IT.atalhos ? IT.atalhos() || {} : {}; } catch (eIT) { uso = {}; }
        ATALHOS_EDITAR_TUBO.forEach(function (a) { if (!P.ATALHOS_CMD[a[0]] && !(P.ATALHOS && P.ATALHOS[a[0]]) && !uso[a[0]]) P.ATALHOS_CMD[a[0]] = a[1]; });
        return true;
      } catch (e) { return false; }
    },
    _instalar: function () {
      if (U._instalado || !global.document || !global.document.addEventListener) return;
      U._instalado = true;
      /* depois de todos os scripts: o ouvinte do js/bimselecao.js (Tab entre peças sob o cursor) já está no documento e roda ANTES deste */
      global.document.addEventListener("keydown", function (e) { try { U._tecla(e); } catch (x) {} });
    }
  };
  U._atalhos();
  if (global.document && global.addEventListener) {
    if (global.document.readyState === "complete") U._instalar(); else global.addEventListener("load", function () { U._instalar(); U._atalhos(); });
  }
  global.HidSelRedeUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
