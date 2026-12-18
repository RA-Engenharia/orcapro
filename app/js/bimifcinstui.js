/* =====================================================================
 * bimifcinstui.js — "INSTALAÇÕES DO IFC" na tela (fiação fina; a conta é do js/bimifcinst.js). 17/12/2026.
 *
 * O IFC de instalações (o do QiBuilder, por exemplo) abre como malha morta. Este comando LÊ o diâmetro, o material,
 * o circuito e a potência que o arquivo já traz, mostra "o que vira o quê" com a confiança de cada classe e o que
 * fica como IFC (com o motivo), e só grava o que o usuário confirmar — UM lote, Ctrl+Z desfaz tudo. O IFC original
 * NÃO é alterado: as peças trocadas ficam ocultas (apagarIfc).
 *
 * ⚠ NÃO TRAVA A PÁGINA: a análise anda em fatias de ~30 ms, com barra e Cancelar (mesmo padrão do bimifcconvui.js).
 * ⚠ Confiança "baixa" nunca é aplicada.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FATIA_MS = 30;
  function B() { return global.BIM || null; }
  function X() { return global.BimIfcInst || null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function br(v, c) { var k = Math.pow(10, c == null ? 1 : c); return String(Math.round(v * k) / k).replace(".", ","); }
  function agora() { return (global.performance && global.performance.now) ? global.performance.now() : Date.now(); }

  var UI = {
    _res: null, _els: [], _lista: [], _i: 0, _cancelar: false, _ocupado: false, _aceitar: {}, _ultimo: null,

    /* 1) analisar em fatias. cb(res) ao terminar; cb(null, motivo) se cancelou/falhou */
    analisar: function (o, cb) {
      o = o || {};
      var b = B(), motor = X(), self = this;
      if (!motor || !motor.analisar) { status("O motor de conversão (js/bimifcinst.js) não carregou."); if (cb) cb(null, "motor"); return false; }
      if (!b || !b.ifcInstLista || !b.ifcInstAdapt) { status("Abra o BIM para converter."); if (cb) cb(null, "bim"); return false; }
      if (this._ocupado) { status("Já estou analisando — aguarde ou cancele."); return false; }
      this._lista = b.ifcInstLista(); this._i = 0; this._cancelar = false; this._ocupado = true; this._res = null; this._els = [];
      var n = this._lista.length, ctx = {};
      if (!n) { this._ocupado = false; if (cb) cb(null, "vazio"); return true; }
      /* o índice (tipo, propriedades, camada) sai UMA vez por modelo, só das peças da lista */
      try {
        var porMid = {};
        this._lista.forEach(function (p) { (porMid[p.mid] = porMid[p.mid] || {})[p.id] = 1; });
        Object.keys(porMid).forEach(function (mid) {
          var ad = b.ifcInstAdapt(+mid);
          ctx[mid] = { adapt: ad, escala: ad.escala, idx: motor.indice(ad, { so: porMid[mid] }) };
        });
      } catch (eIdx) { self._ocupado = false; status("Falhou ao ler as propriedades do IFC: " + eIdx.message); if (cb) cb(null, "erro"); return false; }
      function passo() {
        if (self._cancelar) { self._ocupado = false; if (cb) cb(null, "cancelado"); return; }
        var t0 = agora();
        while (self._i < n && agora() - t0 < FATIA_MS) {
          var it = self._lista[self._i++], pc = null;
          try { pc = b.ifcInstPeca(it.uid); } catch (e) { pc = null; }
          if (pc) {
            var c = ctx[pc.mid];
            try { self._els.push(motor.prepararPeca(c.adapt, c.idx, c.escala, pc)); } catch (e2) { /* uma peça ruim não derruba a análise */ }
          }
        }
        if (typeof o.progresso === "function") { try { o.progresso(self._i, n); } catch (e3) {} }
        if (self._i < n) { global.setTimeout(passo, 0); return; }
        try { self._res = motor.analisar(self._els); } catch (e4) { self._ocupado = false; status("Falhou ao analisar: " + e4.message); if (cb) cb(null, "erro"); return; }
        self._ocupado = false;
        if (cb) cb(self._res);
      }
      global.setTimeout(passo, 0);
      return true;
    },

    plano: function () { return this._res ? X().gerarOps(this._res, { aceitar: this._aceitar }) : null; },

    aplicar: function () {
      var b = B(), g = this.plano();
      if (!g || !g.lote) { status("Nada a converter com as classes marcadas."); return { ok: false, erro: "vazio" }; }
      var ok = false;
      try { ok = !!(b && b.editarLote && b.editarLote(g.lote)); } catch (e) { ok = false; }
      if (!ok) { var er = "O editor recusou a conversão (nada mudou)."; status(er); return { ok: false, erro: er }; }
      var p = [];
      Object.keys(g.criadas).forEach(function (k) { p.push(g.criadas[k] + " " + (X().ROTULO[k] || k).toLowerCase()); });
      var t = "Instalações convertidas: " + p.join(", ") + ". " + g.ocultados + " peça(s) do IFC ocultada(s) (Ctrl+Z desfaz tudo e o IFC volta).";
      status(t); toast(t, "info");
      this._ultimo = { ok: true, criadas: g.criadas, ocultados: g.ocultados, metros: g.metros, pendencias: g.pendencias, lote: g.lote.id };
      return this._ultimo;
    },

    _q: function (k) { return global.document.querySelector('[data-ci="' + k + '"]'); },

    abrir: function () {
      var U = global.UI, self = this, b = B();
      if (!U || !U.modal || !b) return false;
      if (b.editarEstado && !b.editarEstado()) { try { b.editar(true); } catch (e) {} }
      var lista = b.ifcInstLista ? b.ifcInstLista() : [];
      if (!lista.length) {
        U.modal("Instalações do IFC", '<p style="font-size:13px;margin:0 0 6px">Não há eletroduto, eletrocalha, tubo, caixa, luminária nem quadro de IFC nos modelos abertos.</p>' +
          '<p class="muted" style="font-size:12.5px;margin:0">Este comando troca as instalações de um IFC (por exemplo, o do QiBuilder) por peças editáveis do modelador. Abra um IFC de instalações e tente de novo.</p>',
          [{ texto: "Entendi", classe: "primary", onClick: function () { U.fecharModal(); } }]);
        status("Nenhuma instalação de IFC nos modelos abertos."); return true;
      }
      var corpo = '<div style="min-width:340px;font-size:13px"><p style="margin:0 0 8px" data-ci="txt">Lendo ' + lista.length + ' peças de instalação do IFC…</p>' +
        '<div style="height:10px;border-radius:6px;background:var(--borda,#d0d5dd);overflow:hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div data-ci="barra" style="height:100%;width:0%;background:var(--primaria,#2d6a9c);transition:width .1s"></div></div>' +
        '<p class="muted" style="margin:8px 0 0;font-size:12px">A página continua livre. Nada é gravado antes de você confirmar.</p></div>';
      U.modal("Analisando as instalações do IFC", corpo, [{ texto: "Cancelar", classe: "ghost", onClick: function () { self._cancelar = true; U.fecharModal(); status("Conversão cancelada: nada mudou."); } }]);
      this.analisar({
        progresso: function (i, n) {
          var bar = self._q("barra"), tx = self._q("txt"); if (bar) bar.style.width = Math.round(100 * i / n) + "%";
          if (tx) tx.textContent = "Lendo a geometria e as propriedades: " + i + " de " + n + " peças…";
        }
      }, function (res, motivo) {
        if (!res) { if (motivo !== "cancelado") { try { U.fecharModal(); } catch (e) {} } return; }
        self._previa();
      });
      return true;
    },

    _linha: function (c) {
      var res = this._res, s = res.porClasse[c], itens = res.itens.filter(function (it) { return it.classe === c; }), ex = itens.filter(function (it) { return it.conf !== "baixa"; })[0] || itens[0], conf = [];
      if (s.alta) conf.push("alta " + s.alta); if (s.media) conf.push("média " + s.media); if (s.baixa) conf.push("baixa " + s.baixa + " (não aplica)");
      var det = itens.slice(0, 40).map(function (it) {
        return "<li><b>" + esc(it.conf) + "</b>" + (it.conf === "baixa" ? " — <i>não aplica</i>" : "") + " — " + esc(it.nome || it.tipoNome) + ": " + esc(it.motivo) + "</li>";
      }).join("") + (itens.length > 40 ? "<li>… e mais " + (itens.length - 40) + "</li>" : "");
      return '<tr><td><input type="checkbox" data-ci="cat-' + c + '" ' + (s.aplicaveis ? "checked" : "disabled") + ' aria-label="Converter ' + esc(res.ROTULO[c].toLowerCase()) + '"></td>' +
        '<td><b>' + esc(res.ROTULO[c]) + '</b></td><td style="white-space:nowrap;padding:0 12px">' + s.aplicaveis + " de " + s.n + (s.metros ? " · " + br(s.metros, 1) + " m" : "") + '</td>' +
        '<td style="font-size:12px;padding:0 12px">' + (conf.join(" · ") || "—") + '</td>' +
        '<td style="font-size:12px">' + (ex ? esc(ex.motivo) : "—") + (itens.length > 1 ? '<details style="margin-top:4px"><summary style="cursor:pointer">ver os itens</summary><ul style="margin:4px 0 0 16px;padding:0;max-height:140px;overflow:auto">' + det + "</ul></details>" : "") + "</td></tr>";
    },

    _previa: function () {
      var U = global.UI, self = this, res = this._res, aj = res.ajuste;
      var linhas = res.ORDEM.filter(function (c) { return res.porClasse[c].n > 0; }).map(function (c) { return self._linha(c); }).join("");
      var ficam = res.ficam.slice(0, 60).map(function (f) { return "<li>" + esc(f.nome || f.tipoNome || f.classeIfc) + " — " + esc(f.motivo) + "</li>"; }).join("") + (res.ficam.length > 60 ? "<li>… e mais " + (res.ficam.length - 60) + "</li>" : "");
      var aviso = !aj.ok ? '<p style="margin:0 0 8px;color:var(--erro,#b42318)"><b>Nada será convertido:</b> ' + esc(aj.motivo) + ".</p>" : "";
      var corpo = '<div data-modal-largo="1" style="font-size:13px">' + aviso +
        '<p style="margin:0 0 8px">Li <b>' + res.total + '</b> peças de instalação do IFC. Diâmetro, material, circuito e potência saem do próprio arquivo; a posição foi conferida contra a malha desenhada' +
        (aj.ok ? " (diferença máxima " + br(aj.residuoMax * 100, 1) + " cm)" : "") + '. O que não bate com segurança <b>fica como IFC</b> — nunca chuto.</p>' +
        '<table class="tabela" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th style="text-align:left;padding:0 8px">O que vira</th><th style="padding:0 12px">Peças</th><th style="text-align:left;padding:0 12px">Confiança</th><th style="text-align:left;padding:0 8px">Exemplo e motivo</th></tr></thead><tbody>' +
        (linhas || '<tr><td colspan="5" class="muted">Nada reconhecido com segurança neste modelo.</td></tr>') + '</tbody></table>' +
        '<div data-ci="resumo" class="muted" style="margin:8px 0;font-size:12.5px" aria-live="polite"></div>' +
        (ficam ? '<details><summary style="cursor:pointer">Fica como IFC (' + res.ficam.length + ')</summary><ul style="margin:4px 0 0 16px;padding:0;font-size:12px;max-height:200px;overflow:auto">' + ficam + "</ul></details>" : "") +
        '<div data-ci="pend"></div>' +
        '<p class="muted" style="margin:8px 0 0;font-size:12px">O arquivo IFC original <b>não é alterado</b>: as peças trocadas ficam ocultas, e <b>Ctrl+Z desfaz a conversão inteira</b>.</p></div>';
      U.modal("Instalações do IFC", corpo, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { U.fecharModal(); status("Conversão: nada mudou."); } },
        { texto: "Converter", classe: "primary", onClick: function () { self._confirmar(); } }
      ]);
      var raiz = global.document.querySelector(".modal [data-modal-largo]");
      function ler() {
        var ac = {}; res.ORDEM.forEach(function (c) { var cb = self._q("cat-" + c); if (cb) ac[c] = !!cb.checked; });
        self._aceitar = ac; self._resumo();
      }
      if (raiz) raiz.addEventListener("change", ler);
      ler();
    },

    _resumo: function () {
      var g = this.plano(), el = this._q("resumo"), pe = this._q("pend"), btn = global.document.querySelector("#modal-footer .primary");
      if (!g) return;
      var p = []; Object.keys(g.criadas).forEach(function (k) { p.push(g.criadas[k] + " " + (X().ROTULO[k] || k).toLowerCase()); });
      var m = []; if (g.metros.eletroduto) m.push(br(g.metros.eletroduto) + " m de eletroduto"); if (g.metros.eletrocalha) m.push(br(g.metros.eletrocalha) + " m de eletrocalha"); if (g.metros.tubo) m.push(br(g.metros.tubo) + " m de tubo");
      if (el) el.innerHTML = g.lote ? "Vai criar <b>" + esc(p.join(", ")) + "</b>" + (m.length ? " (" + esc(m.join(", ")) + ")" : "") + " e ocultar <b>" + g.ocultados + "</b> peça(s) do IFC" + (g.conexoesOcultadas ? ", " + g.conexoesOcultadas + " delas conexões (o BIM gera as suas)" : "") + "." : "Nada marcado para converter.";
      if (pe) pe.innerHTML = g.pendencias.length ? '<details open style="margin-top:6px"><summary style="cursor:pointer"><b>Pendências (' + g.pendencias.length + ')</b></summary><ul style="margin:4px 0 0 16px;padding:0;font-size:12px">' + g.pendencias.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></details>" : "";
      if (btn) { btn.disabled = !g.lote; btn.textContent = g.lote ? "Converter " + g.ocultados + " peça(s)" : "Converter"; }
    },

    _confirmar: function () {
      var self = this, tx = global.document.querySelector("#modal-footer .primary");
      if (tx) { tx.disabled = true; tx.textContent = "Gravando…"; }
      status("Gravando a conversão…");
      global.setTimeout(function () {
        var r = self.aplicar();
        if (!r.ok) { if (tx) { tx.disabled = false; tx.textContent = "Converter"; } toast(r.erro || "Não foi possível converter.", "erro"); return; }
        var U = global.UI, p = Object.keys(r.criadas).map(function (k) { return "<li>" + esc(r.criadas[k] + " " + (X().ROTULO[k] || k).toLowerCase()) + "</li>"; });
        U.modal("Conversão concluída", '<div style="font-size:13px"><p style="margin:0 0 6px">Criei:</p><ul style="margin:0 0 8px 18px;padding:0">' + p.join("") + '</ul><p style="margin:0">E ocultei <b>' + r.ocultados + '</b> peça(s) do IFC, num único passo. <b>Ctrl+Z</b> desfaz tudo e o IFC volta.</p>' +
          (r.pendencias.length ? '<p style="margin:8px 0 0"><b>Pendências:</b></p><ul style="margin:4px 0 0 18px;padding:0;font-size:12px">' + r.pendencias.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") + "</div>",
          [{ texto: "Fechar", classe: "primary", onClick: function () { U.fecharModal(); } }]);
      }, 30);
    },

    /* Instalações › Projeto elétrico (e Hidrossanitário): mesmo comando nas duas abas, como o qibimportui.js se registra */
    registrar: function (reg) {
      var R = global.BimRibbon, self = this;
      if (!reg) return false;
      var dica = "Troca o eletroduto, a eletrocalha, a caixa, a luminária, o quadro e o tubo de um IFC de instalações (o do QiBuilder, por exemplo) por peças editáveis, lendo o diâmetro, o material, o circuito e a potência que o arquivo já traz. Mostra o que vira o quê, com a confiança, e só grava o que você confirmar — um lote, Ctrl+Z desfaz tudo.";
      if (R && R.acrescentar) {
        try { R.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [{ id: "ifc-instalacoes", rotulo: "Instalações\ndo IFC", icone: "ciclo", grande: true, dica: dica }]); } catch (e) {}
        try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "ifc-instalacoes-hid", rotulo: "Instalações\ndo IFC", icone: "ciclo", dica: dica }]); } catch (e2) {}
      }
      reg["ifc-instalacoes"] = function () { self.abrir(); return true; };
      reg["ifc-instalacoes-hid"] = function () { self.abrir(); return true; };
      return true;
    }
  };
  global.BimIfcInstUI = UI;
  if (typeof module !== "undefined" && module.exports) module.exports = UI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
