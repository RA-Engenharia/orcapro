/* =====================================================================
 * bimcaixaui.js — a TELA da caixa de ferramentas lateral do BIM (16/12/2026)
 *
 * O motor (grupos, caminho na fita, preferência) é o js/bimcaixa.js. Aqui:
 *  · a faixa de 40 px entre Propriedades e a vista (o BimShell a põe no
 *    corpo, logo antes do centro), botões de 32 px, ícone de 16 (grade v2);
 *  · CLIQUE = BimShell.executar(id) com o id da fita — a ferramenta acende
 *    na caixa e na fita porque as duas leem o MESMO estado (BimRibbon.ativo);
 *  · DUPLO CLIQUE = liga a ferramenta (se não estava) e leva ao seletor de
 *    tipo em Propriedades, com a Barra de opções realçada;
 *  · recolher deixa um filete de 8 px (clique traz de volta); a escolha é
 *    lembrada no aparelho; abaixo de 640 px a caixa some (css/bim-estudio.css);
 *  · o grupo da DISCIPLINA ativa troca sozinho (sincronizar, chamado a cada
 *    pintura da fita).
 *  ⚠ Botão que a fita esconde (outra disciplina, prévia desligada, módulo que
 *    não carregou) some também da caixa: a caixa nunca oferece o que a fita
 *    não tem — clicar e ouvir "Comando desconhecido" seria pior que não ver.
 *  · A SETINHA de favoritos (Fase 2): cada botão mora num .bcx-item com um
 *    .bcx-seta; à vista só onde há galeria (js/bimfavoritosui.js prepararSeta).
 * Prova: tools/test-bimcaixa.js (puro) e tools/e2e-bim-caixa.js (navegador).
 * ===================================================================== */
(function (global) {
  "use strict";

  function C() { return global.BimCaixa || null; }
  function R() { return global.BimRibbon || null; }
  function D() { return global.BimDisciplinas || null; }
  function SH() { return global.BimShell || null; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function ico(nome, tam, id) {
    if (global.IconesBim && global.IconesBim.get) { var sb = global.IconesBim.get(nome, tam || 16, id); if (sb) return sb; }
    try { if (global.Icones && global.Icones.get) { var s = global.Icones.get(nome, tam || 16); if (s) return s; } } catch (e) {}
    return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
  }
  function armazenamento() { try { return global.localStorage || null; } catch (e) { return null; } }
  function rotulo(c) { return String((c && c.rotulo) || "").split("\n").join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }

  var BimCaixaUI = {
    _el: null, _sig: "", _disc: null,

    /* monta a faixa (o BimShell chama na montagem da casca) e devolve o nó */
    montar: function () {
      var self = this, cx = el("div", "rv-caixa");
      cx.setAttribute("data-rv-caixa", "1");
      cx.setAttribute("role", "toolbar");
      cx.setAttribute("aria-orientation", "vertical");
      cx.setAttribute("aria-label", "Caixa de ferramentas");
      var est = C() ? C().lerEstado(armazenamento()) : { recolhida: false };
      cx.setAttribute("data-recolhida", est.recolhida ? "1" : "0");

      var rec = el("button", "bcx-rec");
      rec.type = "button"; rec.setAttribute("data-bcx", "recolher");
      rec.title = "Recolher a caixa de ferramentas (fica um filete na borda; clique nele para trazer de volta)";
      rec.setAttribute("aria-label", "Recolher a caixa de ferramentas");
      rec.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M9.5 4.5 6 8l3.5 3.5"/></svg>';
      rec.onclick = function () { self.recolher(true); };
      cx.appendChild(rec);

      var corpo = el("div", "bcx-corpo");
      corpo.setAttribute("data-bcx", "corpo");
      cx.appendChild(corpo);

      var fil = el("button", "bcx-filete");
      fil.type = "button"; fil.setAttribute("data-bcx", "abrir");
      fil.title = "Mostrar a caixa de ferramentas (também em Vista › Interface do usuário)";
      fil.setAttribute("aria-label", "Mostrar a caixa de ferramentas");
      fil.onclick = function () { self.recolher(false); };
      cx.appendChild(fil);

      /* clique e duplo clique num botão só (delegado: a faixa se refaz quando a disciplina muda) */
      corpo.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest(".bcx-bt") : null; if (!b || b.disabled) return;
        /* ⚠ o 2º clique de um duplo clique NÃO executa: numa ferramenta que liga/desliga ele a desligaria logo depois
           de ligar, e o duplo clique ficaria com a ferramenta apagada e o seletor de tipo aberto para nada */
        if (ev.detail >= 2) return;
        self.executar(b.getAttribute("data-bcx-cmd"));
      });
      corpo.addEventListener("dblclick", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest(".bcx-bt") : null; if (!b || b.disabled) return;
        self.tipoEOpcoes(b.getAttribute("data-bcx-cmd"));
      });
      /* setas andam pelos botões (barra de ferramentas vertical); Home/End vão às pontas */
      corpo.addEventListener("keydown", function (ev) {
        var k = ev.key; if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "Home" && k !== "End") return;
        var L = [].filter.call(corpo.querySelectorAll(".bcx-bt"), function (b) { return !b.disabled && b.getClientRects().length > 0; });
        if (!L.length) return;
        var i = L.indexOf(document.activeElement), n = L.length;
        var a = k === "Home" ? 0 : k === "End" ? n - 1 : k === "ArrowDown" ? (i + 1) % n : (i <= 0 ? n - 1 : i - 1);
        try { L[a].focus(); } catch (e) {}
        ev.preventDefault();
      });
      /* FAVORITOS (Fase 2, js/bimfavoritosui.js): setinha, botão direito, toque longo e → abrem a galeria do botão */
      try { if (global.BimFavoritosUI && global.BimFavoritosUI.ligarCaixa) global.BimFavoritosUI.ligarCaixa(corpo); } catch (eF) {}
      this._el = cx; this._sig = ""; this._disc = null;
      this.sincronizar();
      /* a altura da faixa muda com a janela: refaz a conta do compacto (ResizeObserver; sem ele, o resize da janela) */
      try {
        if (global.ResizeObserver) { this._ro = new global.ResizeObserver(function () { self._ajustarAltura(); }); this._ro.observe(corpo); }
        else global.addEventListener("resize", function () { self._ajustarAltura(); });
      } catch (eR) {}
      return cx;
    },
    /* ⚠ COMPACTO SÓ QUANDO NÃO CABE (17/12/2026): a 1440 × 900, na disciplina Civil (22 botões), a lista passava 93 px da faixa e o
       grupo Documentar ficava inteiro abaixo da dobra (pendência da rodada Archicad). Com a lista maior que a faixa, os botões
       descem de 32 para 27 px; com espaço, ficam os 32 de sempre (o e2e-bim-caixa mede os dois). */
    _ajustarAltura: function () {
      var cx = this.elemento() || this._el; if (!cx) return false;
      var corpo = cx.querySelector('[data-bcx="corpo"]'); if (!corpo) return false;
      var era = cx.getAttribute("data-compacta") === "1";
      if (era) cx.removeAttribute("data-compacta");
      var h = corpo.clientHeight, precisa = h > 0 && corpo.scrollHeight > h + 1;
      if (precisa) cx.setAttribute("data-compacta", "1");
      return precisa;
    },
    elemento: function () { return this._el && document.body.contains(this._el) ? this._el : null; },
    recolhida: function () { var e = this.elemento(); return !!(e && e.getAttribute("data-recolhida") === "1"); },
    recolher: function (sim) {
      var e = this.elemento(); if (!e) return false;
      sim = sim == null ? !this.recolhida() : !!sim;
      e.setAttribute("data-recolhida", sim ? "1" : "0");
      if (C()) C().gravarEstado(armazenamento(), { recolhida: sim });
      /* o 3D e as vistas 2D medem a área de novo (a faixa mudou de 40 para 8 px) */
      try { global.requestAnimationFrame(function () { try { var b = global.BIM; if (b && b.redimensionar) b.redimensionar(); if (b && b.vistasRedimensionar) b.vistasRedimensionar(); } catch (e2) {} }); } catch (e3) {}
      var f = e.querySelector(sim ? ".bcx-filete" : ".bcx-rec"); if (f && e.contains(document.activeElement)) { try { f.focus(); } catch (e4) {} }
      var s = SH(); if (s && s.status) s.status(sim ? "Caixa de ferramentas recolhida: o filete na borda a traz de volta." : "Caixa de ferramentas à vista.");
      return sim;
    },
    /* onde o id mora na fita viva ({ aba, texto }) — o nome da aba como a disciplina o mostra */
    _caminho: function (id) {
      var c = C(), r = R(), d = D(); if (!c || !r || !r.ABAS) return null;
      return c.caminhoVivo(id, r.ABAS, function (abaId, rot) { try { return d && d.rotuloAba ? d.rotuloAba(abaId, rot) : rot; } catch (e) { return rot; } });
    },
    /* o que o botão mostra: null = esconder (não existe na fita, prévia desligada ou fora da disciplina) */
    _estado: function (id) {
      var r = R(); if (!r || !r.comando) return null;
      var cm = r.comando(id); if (!cm) return null;
      if (r.visivel && !r.visivel(cm)) return null;
      var cam = this._caminho(id);
      if (cam && r.naDisciplina && !r.naDisciplina(cm, cam.aba)) return null;
      var dp = r.disponibilidade ? r.disponibilidade(id) : { ok: true };
      return { cm: cm, cam: cam, ok: !!dp.ok, motivo: dp.motivo || "", emBreve: !!dp.emBreve, ativo: !!(r.ativo && r.ativo(id)), alterna: (cm.tipo || "botao") === "alterna" };
    },
    /* refaz os grupos quando a disciplina (ou o que a fita mostra) muda; senão só acende/apaga — chamado a cada pintura da fita */
    sincronizar: function () {
      var cx = this.elemento() || this._el; if (!cx) return false;
      var c = C(), d = D(); if (!c) return false;
      var disc = "completo", nomeDisc = "";
      try { if (d) { disc = d.atual(); var reg = d.get(disc); nomeDisc = reg ? (reg.curto || reg.nome) : ""; } } catch (e) {}
      var self = this, grupos = c.grupos(disc, nomeDisc), linhas = [], est = {};
      grupos.forEach(function (g) { g.ids.forEach(function (id) { var s = self._estado(id); est[id] = s; linhas.push(id + ":" + (s ? (s.ok ? 1 : 0) + (s.ativo ? "a" : "") + (s.emBreve ? "b" : "") : "-")); }); });
      var sig = disc + "|" + linhas.join(",");
      if (sig === this._sig) return false;
      var forma = disc + "|" + linhas.map(function (l) { return l.replace(/:.*$/, "") + (/:-$/.test(l) ? "-" : ""); }).join(",");
      var corpo = cx.querySelector('[data-bcx="corpo"]');
      if (forma !== this._forma || !corpo.firstChild) { this._desenhar(corpo, grupos, est); this._forma = forma; }
      else this._acender(corpo, est);
      cx.setAttribute("data-bcx-disc", disc);
      this._sig = sig;
      this._ajustarAltura();
      return true;
    },
    _desenhar: function (corpo, grupos, est) {
      var self = this;
      corpo.innerHTML = "";
      grupos.forEach(function (g) {
        var visiveis = g.ids.filter(function (id) { return !!est[id]; });
        if (!visiveis.length) return;
        var gr = el("div", "bcx-grupo" + (g.id === "disc" ? " bcx-grupo-disc" : ""));
        gr.setAttribute("role", "group"); gr.setAttribute("aria-label", g.nome); gr.setAttribute("data-bcx-grupo", g.id);
        gr.title = g.nome;
        visiveis.forEach(function (id) {
          var s = est[id], cm = s.cm;
          var it = el("div", "bcx-item"); it.setAttribute("data-bcx-id", id);
          var b = el("button", "bcx-bt"); b.type = "button"; b.setAttribute("data-bcx-cmd", id);
          b.setAttribute("aria-label", rotulo(cm));
          var temTipo = s.alterna, FU = global.BimFavoritosUI, temGal = !!(FU && FU.temGaleria && FU.temGaleria(id, g.id));
          b.title = C().dica(rotulo(cm), cm.dica, s.cam ? s.cam.texto : "", temTipo) +
            (temGal ? (global.BimFavoritos && global.BimFavoritos.temGaleria(id) ? "\nSetinha ou botão direito: favoritos e recentes, com a miniatura do tipo." : "\nSetinha ou botão direito: mais ferramentas (Medir, Região preenchida).") : "");
          var nomeIco = (global.Icones && global.Icones.deComando) ? global.Icones.deComando(id, cm.icone) : cm.icone;
          b.innerHTML = ico(nomeIco || "quadrado", 16, id);
          it.appendChild(b);
          /* o lugar da setinha dos favoritos (Fase 2): vazio e escondido até a galeria existir */
          var seta = el("span", "bcx-seta"); seta.setAttribute("data-bcx-seta", id); seta.hidden = true; seta.setAttribute("aria-hidden", "true"); it.appendChild(seta);
          if (FU && FU.prepararSeta) FU.prepararSeta(seta, id, g.id, b);
          gr.appendChild(it);
        });
        corpo.appendChild(gr);
      });
      this._acender(corpo, est);
    },
    _acender: function (corpo, est) {
      [].forEach.call(corpo.querySelectorAll(".bcx-bt"), function (b) {
        var s = est[b.getAttribute("data-bcx-cmd")]; if (!s) return;
        b.disabled = !s.ok && !s.emBreve;
        if (s.emBreve) b.setAttribute("data-rv-embreve", "1"); else b.removeAttribute("data-rv-embreve");
        if (s.alterna) b.setAttribute("aria-pressed", s.ativo ? "true" : "false"); else b.removeAttribute("aria-pressed");
        if (!s.ok && s.motivo) b.setAttribute("data-bcx-motivo", s.motivo); else b.removeAttribute("data-bcx-motivo");
      });
    },
    /* o clique: o MESMO caminho do botão da fita (BimShell.executar), inclusive o "ainda não está pronto" */
    executar: function (id) {
      var s = SH(), r = R(); if (!s || !id) return null;
      var cm = r && r.comando ? r.comando(id) : null;
      if (cm && cm.emBreve && s._emBreve) { s._emBreve(cm); return { ok: false, emBreve: true }; }
      return s.executar(id);
    },
    /* o duplo clique: a ferramenta ligada + o seletor de tipo de Propriedades ABERTO + a Barra de opções realçada.
       O seletor de tipo da ferramenta armada é o .rv-tsel (js/biminsttipos.js decorar: lista com miniatura); sem ele, o
       <select> de tipo de sempre. ⚠ Ele é pintado junto com Propriedades — se o armar ainda não repintou, tenta de novo
       um instante depois, uma vez só. */
    tipoEOpcoes: function (id, _segunda) {
      var r = R(), s = SH(), self = this; if (!r || !s || !id) return false;
      var cm = r.comando(id);
      if (!_segunda && cm && (cm.tipo || "botao") === "alterna" && !r.ativo(id)) this.executar(id);
      try { if (global.BimFita && global.BimFita._garantirProps) global.BimFita._garantirProps(); } catch (e) {}
      var raiz = s.raiz ? s.raiz() : null;
      var tsel = raiz ? raiz.querySelector(".rv-props [data-rv-tsel]") : null;
      var sel = tsel || (raiz ? raiz.querySelector(".rv-props .rv-tipo-sel select") : null);
      if (!sel && !_segunda) { setTimeout(function () { self.tipoEOpcoes(id, true); }, 150); return false; }
      var bbo = null; try { bbo = global.BimBarraOpcoes && global.BimBarraOpcoes.elemento ? global.BimBarraOpcoes.elemento() : null; } catch (e2) {}
      [sel, bbo].forEach(function (alvo) {
        if (!alvo) return;
        alvo.classList.add("fx-realce");
        setTimeout(function () { try { alvo.classList.remove("fx-realce"); } catch (e3) {} }, 1600);
      });
      if (sel) { try { sel.focus(); } catch (e4) {} }
      if (tsel && tsel.getAttribute("aria-expanded") !== "true") { try { tsel.click(); } catch (e5) {} }
      s.status(sel ? "Escolha o tipo em Propriedades; as opções da ferramenta (nível, peitoril, lado da folha) estão na barra de opções, sob a fita."
        : "As opções da ferramenta estão na barra de opções, sob a fita.");
      this._ultimoTipo = sel ? (tsel ? "lista" : "select") : "";
      return !!sel;
    },
    /* o slot da setinha de favoritos de um botão (Fase 2) */
    slotSeta: function (id) { var e = this.elemento(); return e ? e.querySelector('[data-bcx-seta="' + String(id).replace(/"/g, "") + '"]') : null; }
  };

  global.BimCaixaUI = BimCaixaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCaixaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
