/* =====================================================================
 * bimcontagotas.js — o CONTA-GOTAS do BIM (16/12/2026, Fase 2 do plano
 * "caminho curto"). A regra e a leitura da peça são do js/bimfavoritos.js
 * (gesto, receitaDoElemento); aqui é a fiação no clique.
 *
 *   Alt + clique numa peça ........... capta o tipo e as opções DELA e já arma
 *                                      a ferramenta que cria uma igual (parede
 *                                      → Parede com aquele tipo e linha de
 *                                      localização; porta → Porta com aquela
 *                                      família/tipo e o peitoril dela)
 *   Ctrl + Alt + clique numa peça .... aplica o tipo captado na peça clicada
 *                                      (o "Igualar tipo" de sempre — a mesma
 *                                      op do js/bimprecisao.js
 *                                      opCorresponderTipo; um Ctrl+Z desfaz)
 *
 * ⚠ O QUE O ALT JÁ FAZIA, E CONTINUA FAZENDO (não brigar):
 *  · no 3D, Alt + clique na FOLHA de porta/gaveta a abre (js/bimabrirui.js).
 *    Peça sob o cursor que é parte móvel fica com ele: o conta-gotas não pega.
 *  · com um TRAÇO em andamento (parede começada, contorno, tubo) o Alt é do
 *    traço — ângulo livre, sem snap (js/biminstui.js, js/bimcontornoui.js).
 *    Aí o conta-gotas não pega, e a Tubulação armada também fica de fora.
 *  · Alt+1…4 são teclas (nível de detalhe, fases): não são clique.
 *  · o que não tem ferramenta na caixa (tubo, peça do IFC importado, anotação)
 *    deixa o clique seguir como sempre.
 *  ⚠ O clique consumido leva junto o pointerup e o click do mesmo dedo: sem
 *    isso, a ferramenta recém-armada pelo conta-gotas recebia o soltar do
 *    mouse e punha uma parede/porta no lugar do clique.
 *
 * No 3D a peça vem do BIM.pegarEm (o raio sem selecionar e sem mover a
 * câmera); na planta e no corte, do js/bimselecao.js pecaEm (o mesmo "o que
 * está aqui" do clique de selecionar), pelo gancho no js/bim2dui.js.
 * Prova: tools/e2e-bim-favoritos.js [conta-gotas].
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.BimFavoritos || null; }
  function B() { return global.BIM || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function rotFerr(id) { try { var c = global.BimRibbon && global.BimRibbon.comando(id); return c ? String(c.rotulo || id).split("\n").join(" ") : id; } catch (e) { return id; } }

  var BimContaGotas = {
    _fonte: null, _pend: null, _talvez: null, _instalado: false,
    /* ------------------------------------------------------------ o estado do editor */
    _estado: function () { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } },
    _elemento: function (id) {
      var st = this._estado(), s = String(id); if (!st) return null;
      var L = (st.caixas || []).concat(st.familias || []);
      for (var i = 0; i < L.length; i++) if (L[i] && String(L[i].id) === s) return L[i];
      return null;
    },
    _deps: function () {
      var b = B();
      return {
        categoriaFamilia: function (famId) { var U = global.BimFavoritosUI; return U && U.categoriaFamilia ? U.categoriaFamilia(famId) : ""; },
        tipoParedeExiste: function (id) { var A = global.AlvTipos; return !!(A && A.TIPOS && A.TIPOS[id]); },
        tipoLajeExiste: function (id) { var Ar = global.BimArq; return !!(Ar && Ar.TIPOS_LAJE && Ar.TIPOS_LAJE.some(function (t) { return t.id === id; })); },
        peitoril: function (famId, tipoId, inst) {
          if (!b || !b.familiaAvaliar) return null;
          var ab = b.familiaAbertura ? b.familiaAbertura(famId) : null, av = b.familiaAvaliar(famId, tipoId, inst || {});
          var nm = (ab && ab.peitoril) || "Peitoril", v = av && av.valores ? +av.valores[nm] : NaN;
          return isFinite(v) ? v : null;
        }
      };
    },
    receitaDe: function (id) { var Fv = F(), el = this._elemento(id); return Fv && el ? Fv.receitaDoElemento(el, this._deps()) : null; },
    /* um traço está em andamento? (o Alt é dele) */
    tracando: function () {
      try {
        var P = global.BimPlantaModelar, a = P && P.api ? P.api() : null, t = a && a.traco ? a.traco() : null;
        if (t && (t.p1 || (t.pts && t.pts.length) || (t.vol && t.vol.length))) return true;
        var Bo = global.BimBarraOpcoes; if (Bo && Bo.ferramenta && Bo.ferramenta() === "inst") return true;
        if (global.document && global.document.querySelector('[data-ct="concluir"]')) return true;   /* editando um contorno (js/bimcontornoui.js) */
        /* VÁRIAS CÓPIAS (Fase 3): Ctrl+Alt no clique de Mover/Copiar/Girar/Espelhar e com as cópias presas ao cursor é das cópias, não do conta-gotas */
        var Bc = global.BIM, pz = Bc && Bc.precisao ? Bc.precisao() : null, fz = pz && pz.ferramenta ? pz.ferramenta() : null;
        if (fz === "mover" || fz === "copiar" || fz === "girar" || fz === "espelhar") return true;
        if (Bc && Bc.multiCopia && Bc.multiCopia()) return true;
        if (global.BimSelecao && global.BimSelecao.multiCopia && global.BimSelecao.multiCopia()) return true;
      } catch (e) {}
      return false;
    },

    /* ------------------------------------------------------------ as duas ações */
    /* Alt + clique: capta a receita da peça e arma a ferramenta dela */
    captar: function (id) {
      var r = this.receitaDe(id); if (!r) return false;
      var U = global.BimFavoritosUI, Fv = F();
      this._fonte = { id: String(id), r: r };
      var ok = !!(U && U.aplicar && U.aplicar(r));
      var nm = Fv ? Fv.nome(r, U && U.deps ? U.deps() : {}) : "";
      status("Conta-gotas: " + rotFerr(r.ferr) + " armada com " + nm + ". Clique para colocar; Ctrl+Alt+clique noutra peça da mesma categoria aplica este tipo nela.");
      return ok;
    },
    /* Ctrl + Alt + clique: o tipo captado vai para a peça clicada (uma op, um Ctrl+Z) */
    aplicarEm: function (alvoId) {
      var f = this._fonte, Pr = global.BimPrecisao, b = B();
      if (!f) { status("Conta-gotas: primeiro capte um tipo com Alt+clique numa peça; depois Ctrl+Alt+clique aplica nas outras."); return false; }
      if (!this._elemento(f.id)) { this._fonte = null; status("Conta-gotas: a peça de onde o tipo foi captado não existe mais. Capte de novo com Alt+clique."); return false; }
      if (!Pr || !Pr.opCorresponderTipo || !b || !b.editarLote) return false;
      var r = Pr.opCorresponderTipo(this._estado(), f.id, String(alvoId), function (p) { return (p || "l") + Date.now().toString(36); });
      if (!r || r.erro || !r.op) { status("Conta-gotas: " + ((r && r.erro) || "não deu para aplicar.")); return false; }
      var lote = r.op.op === "lote" ? r.op : { op: "lote", id: "cg-" + Date.now().toString(36), origem: "contagotas", pedido: "Conta-gotas: aplicar o tipo", ops: [r.op] };
      lote.origem = "contagotas";
      var ok = !!b.editarLote(lote);
      status(ok ? "Conta-gotas: tipo aplicado (Ctrl+Z desfaz). Ctrl+Alt+clique em outra peça aplica de novo." : "Conta-gotas: o editor recusou a mudança.");
      return ok;
    },
    /* o que fazer com o gesto sobre a peça id: true = o clique é do conta-gotas (consumir) */
    _agir: function (acao, id) {
      if (acao === "captar") return this.captar(id) || !!this._fonte;
      if (acao === "aplicar") { this.aplicarEm(id); return true; }
      return false;
    },
    /* a peça serve ao gesto? captar: tem receita; aplicar: é do editor (o erro de categoria vira recado, não clique perdido) */
    _serve: function (acao, id) { return acao === "aplicar" ? !!this._elemento(id) : !!this.receitaDe(id); },

    /* ------------------------------------------------------------ planta e corte (o js/bim2dui.js chama no pointerdown) */
    down2d: function (vistaId, ev, p) {
      var Fv = F(), SL = global.BimSelecao; if (!Fv || !SL || !SL.pecaEm || !p) return false;
      /* ⚠ Alt sobre a ALÇA da peça selecionada é do arrasto ("solta sem unir no canto", js/bimprecisaoui.js encaixarPonta):
         a alça fica em cima da própria parede, e sem esta guarda o Alt+arrasto da ponta captava o tipo em vez de arrastar */
      if (ev && ev.target && ev.target.closest && ev.target.closest("[data-sl-alca]")) return false;
      var acao = Fv.gesto(ev, { tracando: this.tracando() }); if (!acao) return false;
      var u = null; try { u = SL.pecaEm(vistaId, p); } catch (e) { u = null; }
      if (!u || !/^edit:/.test(u)) return false;
      var id = String(u).replace(/^edit:/, "");
      if (!this._serve(acao, id)) return false;
      if (this._esperar(acao, id, ev)) return false;
      this._engolir(ev);
      this._agir(acao, id);
      return true;
    },
    /* ------------------------------------------------------------ 3D: na captura da janela, antes da seleção e da órbita */
    _down3d: function (ev) {
      var Fv = F(), b = B(); if (!Fv || !b || !b.pegarEm) return;
      var acao = Fv.gesto(ev, { tracando: this.tracando() }); if (!acao) return;
      var h = null; try { h = b.pegarEm(ev.clientX, ev.clientY, ev.target); } catch (e) { h = null; }
      if (!h || h.parte || h.mid !== "edit") return;   /* fora do 3D, folha que abre (js/bimabrirui.js) ou peça do IFC: segue como sempre */
      if (!this._serve(acao, h.id)) return;
      if (this._esperar(acao, h.id, ev)) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      this._engolir(ev);
      this._agir(acao, h.id);
    },
    /* ⚠ Alt + ARRASTAR a peça já SELECIONADA é do arrasto ("Alt: só esta peça", js/bimselecao.js): o conta-gotas pegava o aperto do botão, armava a Parede e a parede
       selecionada não saía do lugar (30/12/2026). Na peça selecionada quem decide é o soltar: parado = conta-gotas; andou = arrasto. */
    ANDOU: 4,   /* px de tela */
    _esperar: function (acao, id, ev) {
      var b = B(), u = []; this._talvez = null; if (acao !== "captar") return false;
      try { u = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { u = []; }
      if (u.map(String).indexOf("edit:" + id) < 0) return false;
      this._talvez = { id: id, ptr: ev.pointerId, x: ev.clientX, y: ev.clientY, andou: false }; return true;
    },
    _moveu: function (ev) { var t = this._talvez; if (t && ev.pointerId === t.ptr && Math.max(Math.abs(ev.clientX - t.x), Math.abs(ev.clientY - t.y)) > this.ANDOU) t.andou = true; },
    _decidir: function (ev) {
      var t = this._talvez, self = this; if (!t || ev.pointerId !== t.ptr) return; this._moveu(ev); this._talvez = null;
      if (!t.andou && ev.type === "pointerup" && ev.altKey) setTimeout(function () { try { self.captar(t.id); } catch (e) {} }, 0);   /* depois do soltar e do click deste gesto: a ferramenta recém-armada não pode recebê-los */
    },
    /* o soltar e o click do MESMO ponteiro não chegam a ninguém (a ferramenta recém-armada não pode receber o clique) */
    _engolir: function (ev) { this._pend = { id: ev.pointerId, t: Date.now() }; },
    _soltar: function (ev) {
      var p = this._pend; if (!p) return;
      if (Date.now() - p.t > 4000) { this._pend = null; return; }
      if (ev.type === "pointerup" && ev.pointerId !== p.id) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (ev.type === "click") this._pend = null;
      else { var self = this; p.solto = true; setTimeout(function () { if (self._pend === p) self._pend = null; }, 350); }
    },
    instalar: function () {
      if (this._instalado || !global.addEventListener) return false;
      this._instalado = true;
      var self = this;
      global.addEventListener("pointerdown", function (ev) { try { self._down3d(ev); } catch (e) {} }, true);
      global.addEventListener("pointermove", function (ev) { if (self._talvez) self._moveu(ev); }, true);
      global.addEventListener("pointercancel", function () { self._talvez = null; }, true);
      global.addEventListener("pointerup", function (ev) { self._decidir(ev); self._soltar(ev); }, true);
      global.addEventListener("click", function (ev) { self._soltar(ev); }, true);
      global.addEventListener("dblclick", function (ev) { if (self._pend) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);
      return true;
    },
    fonte: function () { return this._fonte ? { id: this._fonte.id, r: JSON.parse(JSON.stringify(this._fonte.r)) } : null; }
  };

  global.BimContaGotas = BimContaGotas;
  if (typeof module !== "undefined" && module.exports) module.exports = BimContaGotas;
  try { if (typeof window !== "undefined" && window.document) BimContaGotas.instalar(); } catch (e) {}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
