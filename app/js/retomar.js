/* =====================================================================
 * retomar.js — VOLTAR ONDE ESTAVA + NÃO SAIR SEM QUERER (03/12/2026).
 *
 * ⚠ ROTEIRO DO DEFEITO ("de vez em quando o sistema reseta, volta para a página inicial, sai"). Lidos os diag/ de 21/11
 * a 03/12: a página recarregava por quatro motivos diferentes — a recarga do vigia de memória, a troca de versão (até 11
 * num dia), o abrir do BIM com versão nova no disco e reaberturas sem motivo registrado (F5, aba descartada pelo navegador,
 * queda do processo da aba). Cada um tem o seu conserto, mas TODOS doíam pelo mesmo motivo: nada guardava a tela. Qualquer
 * recarga caía no Painel, com o orçamento, a aba e o projeto do BIM fechados — para quem usa, "o sistema saiu".
 *
 * Três coisas, sem mexer em dado nenhum:
 *  1. GUARDA a tela (módulo, orçamento + aba, obra/projeto/vista do BIM, rolagem) no sessionStorage — por JANELA: sobrevive
 *     ao F5, à recarga, à aba descartada e à queda da aba; janela nova começa do zero, como sempre — e REPÕE no boot.
 *     Só para a MESMA pessoa na MESMA empresa, e quem decide permissão continua sendo o App.render.
 *  2. FECHA AS PORTAS: arquivo solto fora da área (o navegador ABRE o arquivo no lugar do sistema) e o botão voltar
 *     (mouse, Alt+←, gesto, celular) — o primeiro voltar só avisa, o segundo seguido sai.
 *  3. ANOTA POR QUE A PÁGINA FECHOU (diag/ do PC, só localhost): "versao", "memoria", "saiu" (F5/fechar) ou "queda" (nada
 *     se despediu). Antes, a reabertura sem motivo não tinha como ser investigada.
 * Prova: tools/test-retomar.js e tools/e2e-retomar.js.
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:tela:retomar:v1", CHAVE_FIM = "orcapro:tela:retomar-fim:v1", CHAVE_BIM = "orcapro:tela:retomar-bim:v1";
  function ss() { try { return global.sessionStorage || null; } catch (e) { return null; } }
  function ler(k) { try { var s = ss(); return s ? JSON.parse(s.getItem(k) || "null") : null; } catch (e) { return null; } }
  function gravar(k, v) { try { var s = ss(); if (s) s.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function apagar(k) { try { var s = ss(); if (s) s.removeItem(k); } catch (e) {} }
  function toast(t, tipo, ms) { try { if (global.UI && global.UI.toast) global.UI.toast(t, tipo, ms); } catch (e) {} }

  var R = {
    VALIDADE_MS: 12 * 3600 * 1000,
    LACO_BIM_MS: 3 * 60 * 1000,      /* o BIM que caiu logo depois de reaberto sozinho não é reaberto de novo: viraria laço */
    INTERVALO_MS: 2000,
    ESPERA_BIM_MS: 60000,
    SAIR_MS: 2500,
    _ligado: false, _t: null, _aplicado: false, _motivo: "", _abertura: null,
    agora: function () { return Date.now(); },

    /* de quem é a tela guardada: outra pessoa na mesma janela nunca herda a tela da anterior */
    quem: function () {
      try {
        var u = global.Auth && global.Auth.usuario && global.Auth.usuario();
        if (!u) return "";
        /* uso solo não tem usuarioId nem e-mail (sessão única do aparelho): o papel e o nome entram juntos */
        return [u.empresaId, u.usuarioId, u.email, u.papel, u.nome].map(function (x) { return String(x || ""); }).join("|");
      } catch (e) { return ""; }
    },
    /* telas que não são a do usuário: vitrine, janela destacada, visor do QR, endereço com pedido próprio */
    _fora: function (app) {
      try {
        if (!app || app._demo || app._janela) return true;
        var l = global.location || {}, q = String(l.search || ""), h = String(l.hash || "");
        if (/[?&](demo|importar|view|aba|lic|previa|perfil)=/.test(q)) return true;
        if (/^#(rv|placa|janela|bim3d|parear)/i.test(h) || /[?&]t=[a-f0-9]{12,40}/.test(q + h)) return true;
      } catch (e) { return true; }
      return false;
    },
    _rolagem: function () {
      try { var d = global.document, m = d.getElementById("main"), e = d.scrollingElement || d.documentElement; return { w: Math.round((e && e.scrollTop) || 0), m: Math.round((m && m.scrollTop) || 0) }; }
      catch (e) { return { w: 0, m: 0 }; }
    },
    foto: function () {
      var app = global.App;
      if (this._fora(app) || app.tela === "login") return null;
      var quem = this.quem(); if (!quem) return null;
      var f = { em: this.agora(), quem: quem, view: String(app.view || ""), tela: String(app.tela || ""), rol: this._rolagem() };
      if (app.tela === "editor" && app.orcAtual && app.orcAtual.id) {
        f.orcId = String(app.orcAtual.id); f.aba = String(app.aba || "");
        try { var sub = app._cronoSub && app._cronoSub[f.orcId]; if (sub) f.sub = String(sub); } catch (e) {}
      }
      if (app.view === "bim") { var b = this._fotoBim(); if (b) f.bim = b; }
      return f;
    },
    _fotoBim: function () {
      var g = global.Gestao, U = global.BimProjetosUI;
      /* reabrindo: o que está na tela ainda não é o que a pessoa tinha — não troca o guardado pela tela inicial */
      if (this._bimPend) return this._bimPend;
      if (!g || !U) return null;
      var p = U._proj || null, b = { cena: g._bimCenaObra == null ? null : String(g._bimCenaObra) };
      if (p) {
        b.proj = { id: String(p.id || ""), nome: String(p.nome || ""), obraId: String(p.obraId || ""), obraNome: String(p.obraNome || ""), criadoEm: String(p.criadoEm || ""), salvoEm: String(p.salvoEm || "") };
        if (p.pasta != null) b.proj.pasta = String(p.pasta);
        if (typeof p.base === "string" && p.base.length <= 4096) b.proj.base = p.base;
      } else if (b.cena == null) return null;      /* a tela inicial do BIM */
      try {
        var st = g._bimVx, v = null;
        if (st && st.ativa) (st.lista || []).forEach(function (x) { if (x && x.id === st.ativa) v = x; });
        b.vista = v ? { id: String(v.id), nome: String(v.nome || ""), tipo: String(v.tipo || "3d") } : { id: "3d", nome: "", tipo: "3d" };
      } catch (e) {}
      return b;
    },
    guardar: function () {
      if (!this._ligado || this._repondo) return false;
      var f = null; try { f = this.foto(); } catch (e) { f = null; }
      if (f) { gravar(CHAVE, f); return true; }
      /* saiu pelo login: a próxima pessoa não herda a tela */
      try { if (global.App && global.App.tela === "login") apagar(CHAVE); } catch (e2) {}
      return false;
    },
    /* a tela guardada, se vale para quem está entrando agora */
    guardada: function () {
      var f = ler(CHAVE);
      if (!f || typeof f !== "object" || !f.view && !f.orcId && !f.tela) return null;
      var idade = this.agora() - (+f.em || 0);
      if (!(idade >= 0 && idade <= this.VALIDADE_MS) || f.quem !== this.quem()) return null;
      return f;
    },

    /* App.iniciar, imediatamente ANTES do primeiro render: põe o módulo. Devolve a foto quando há o que repor depois. */
    antesDoRender: function (app) {
      if (this._aplicado) return null;
      this._aplicado = true;
      /* os ouvintes antes do 1º desenho: abrir o BIM pode pedir a recarga da versão nova ali dentro (Carregar.grupo) */
      this.ligar();
      if (this._fora(app) || !this.quem()) return null;
      var f = this.guardada();
      if (!f) return null;
      this._repondo = true;              /* até repor tudo, o guardado não é trocado pela tela pela metade */
      try {
        if (f.orcId) { app.view = "orcamentos"; app.tela = "lista"; }
        else if (f.view && app.viewValida && app.viewValida(f.view)) { app.view = f.view; app.tela = f.view === "orcamentos" ? "lista" : "gestao"; }
        else { this._repondo = false; return null; }
        if (f.view === "bim" && f.bim) this._bimPend = f.bim;
      } catch (e) { this._repondo = false; return null; }
      return f;
    },
    /* ... e logo DEPOIS dele: o orçamento, a rolagem e o projeto do BIM */
    depoisDoRender: function (app, f) {
      this.ligar();
      if (!f) return false;
      var self = this;
      try {
        if (f.orcId && app.view === "orcamentos") {
          var orc = null; try { orc = global.Store.obterOrcamento(global.Auth.empresaId(), f.orcId); } catch (e0) {}
          if (orc) {                                    /* excluído noutro aparelho: fica na lista, sem recado de erro */
            app.abrirOrcamento(f.orcId);                /* a função de sempre: escopo por obra e reparos valem igual */
            if (app.tela === "editor" && app.orcAtual && String(app.orcAtual.id) === f.orcId && f.aba && f.aba !== app.aba) {
              app.aba = f.aba;
              if (f.sub) { app._cronoSub = (app._cronoSub && typeof app._cronoSub === "object") ? app._cronoSub : {}; app._cronoSub[f.orcId] = f.sub; }
              app.render();
            }
          }
        }
      } catch (e) {}
      this._repondo = false;
      if (f.rol && (f.rol.w || f.rol.m)) (global.setTimeout || setTimeout)(function () { self._rolar(f); }, 350);
      if (f.view === "bim" && f.bim) {
        if (app.view === "bim") this._bim(f.bim); else this._bimPend = null;
      }
      return true;
    },
    _rolar: function (f) {
      try {
        if (this._tocou) return;                        /* a pessoa já mexeu na tela */
        var d = global.document, m = d.getElementById("main"), e = d.scrollingElement || d.documentElement;
        if (m && f.rol.m) m.scrollTop = f.rol.m;
        if (e && f.rol.w) e.scrollTop = f.rol.w;
      } catch (x) {}
    },
    /* o BIM monta assíncrono: espera a tela inicial dele e então reabre o que estava aberto */
    _bim: function (b) {
      var self = this, t0 = this.agora(), ult = ler(CHAVE_BIM), fim = this._abertura && this._abertura.fim;
      var nome = b.proj && b.proj.nome ? "“" + b.proj.nome + "”" : "a modelagem em que você estava";
      if (ult && t0 - (+ult.em || 0) < this.LACO_BIM_MS && (fim === "queda" || fim === "memoria")) {
        this._bimPend = null;
        toast("O BIM fechou duas vezes seguidas com " + nome + " aberto. Não reabri sozinho para não repetir; nada foi perdido. Abra pelos Projetos recentes.", "aviso", 12000);
        return;
      }
      var tic = function () {
        var app = global.App, U = global.BimProjetosUI, g = global.Gestao;
        if (!app || app.view !== "bim" || self.agora() - t0 > self.ESPERA_BIM_MS) { self._bimPend = null; return; }
        var pronto = !!(U && U._G && g && global.BIM && global.BIM.editarAplicar);
        if (pronto && U._proj) { self._bimPend = null; return; }        /* a pessoa já abriu outra coisa */
        if (!pronto || !U.inicioVisivel()) { (global.setTimeout || setTimeout)(tic, 300); return; }
        gravar(CHAVE_BIM, { em: self.agora() });
        var pr = null;
        try { pr = U.retomar ? U.retomar(b) : null; } catch (e) { pr = null; }
        Promise.resolve(pr).then(function (ok) {
          self._bimPend = null;
          if (ok) toast("Voltei ao BIM com " + nome + ", do ponto em que estava.", "ok", 6000);
        }, function () { self._bimPend = null; });
      };
      tic();
    },

    /* ====================================================== por que fechou */
    marcarSaida: function (motivo) { this._motivo = String(motivo || ""); },
    _despedir: function () {
      try { this.guardar(); } catch (e) {}
      gravar(CHAVE_FIM, { em: this.agora(), motivo: this._motivo || "saiu" });
    },
    /* no boot: como a página anterior DESTA janela terminou */
    lerAbertura: function () {
      if (this._abertura) return this._abertura;
      var tela = ler(CHAVE), fim = ler(CHAVE_FIM), a = { nav: "", descartada: false, fim: "", desdeFimS: null };
      apagar(CHAVE_FIM);
      try { var n = global.performance && global.performance.getEntriesByType && global.performance.getEntriesByType("navigation")[0]; if (n) a.nav = String(n.type || ""); } catch (e) {}
      try { a.descartada = !!(global.document && global.document.wasDiscarded); } catch (e2) {}
      if (fim) { a.fim = String(fim.motivo || "saiu"); a.desdeFimS = Math.round((this.agora() - (+fim.em || 0)) / 1000); }
      else if (tela) { a.fim = a.descartada ? "descartada" : "queda"; a.desdeFimS = Math.round((this.agora() - (+tela.em || 0)) / 1000); }
      else a.fim = "nova";
      this._abertura = a;
      return a;
    },
    _mandarAbertura: function () {
      var a = this.lerAbertura(), M = global.MemVigia;
      if (!M || !M.enviar) return;
      var m = null; try { m = M.medir(); } catch (e) {}
      try { M.enviar({ tipo: "abertura", em: new Date(this.agora()).toISOString(), nav: a.nav, descartada: a.descartada, fim: a.fim, desdeFimS: a.desdeFimS, m: m || { usadoMB: 0, totalMB: 0, limiteMB: 0 }, c: { tela: String((global.App && global.App.view) || "") }, versao: global.CONFIG && global.CONFIG.versao }); } catch (e2) {}
    },

    ligar: function () {
      if (this._ligado) return;
      this._ligado = true;
      var self = this;
      this.lerAbertura();
      this._t = (global.setInterval || setInterval)(function () { try { self.guardar(); } catch (e) {} }, this.INTERVALO_MS);
      if (global.addEventListener) global.addEventListener("pagehide", function () { self._despedir(); });
      /* voltou do cache do navegador (bfcache): a despedida não vale mais */
      if (global.addEventListener) global.addEventListener("pageshow", function (e) { if (e && e.persisted) { apagar(CHAVE_FIM); self._motivo = ""; } });
      (global.setTimeout || setTimeout)(function () { try { self._mandarAbertura(); } catch (e) {} }, 4000);
      this._portas();
    },

    /* ======================================================== as portas */
    _portas: function () {
      var self = this, d = global.document;
      if (!global.addEventListener || !d) return;
      /* ARQUIVO SOLTO FORA DA ÁREA: sem isto o navegador troca o sistema pelo arquivo. ⚠ Na fase de BOLHA e só quando
         ninguém tratou (quem recebe arquivo já chama preventDefault); o <input type=file> continua recebendo. */
      var temArquivo = function (e) { try { var t = e.dataTransfer && e.dataTransfer.types; return !!t && Array.prototype.indexOf.call(t, "Files") >= 0; } catch (x) { return false; } };
      var ehCampo = function (e) { var t = e.target; return !!(t && t.tagName === "INPUT" && String(t.type).toLowerCase() === "file"); };
      global.addEventListener("dragover", function (e) { if (e.defaultPrevented || !temArquivo(e) || ehCampo(e)) return; e.preventDefault(); try { e.dataTransfer.dropEffect = "none"; } catch (x) {} });
      global.addEventListener("drop", function (e) { if (e.defaultPrevented || !temArquivo(e) || ehCampo(e)) return; e.preventDefault(); toast("Solte o arquivo dentro da área indicada na tela (ou use o botão de importar). Nada foi aberto.", "aviso", 5000); });
      ["pointerdown", "keydown", "wheel"].forEach(function (n) { try { d.addEventListener(n, function () { self._tocou = true; self._armarVoltar(); }, { capture: true, passive: true }); } catch (e) {} });
      global.addEventListener("popstate", function (e) { self._aoVoltar(e); });
    },
    /* ⚠ só depois de um gesto: o navegador pula, no voltar, a entrada criada sem gesto */
    _armarVoltar: function () {
      if (this._armado) return;
      try { var h = global.history; if (!h || !h.pushState) return; h.pushState({ orcaproGuarda: 1 }, ""); this._armado = true; this._armEnd = String((global.location || {}).href || ""); } catch (e) {}
    },
    _aoVoltar: function (e) {
      if (!this._armado || (e && e.state && e.state.orcaproGuarda)) return;
      this._armado = false;
      /* âncora (#…) também dispara popstate: mudou o endereço, não é o voltar que sai — rearma no próximo gesto */
      if (String((global.location || {}).href || "") !== this._armEnd) return;
      var t = this.agora();
      if (this._voltouEm && t - this._voltouEm < this.SAIR_MS) { this._voltouEm = 0; try { global.history.back(); } catch (x) {} return; }
      this._voltouEm = t;
      this._armarVoltar();
      toast("Você continua no OrçaPRO. Para sair mesmo, volte de novo em seguida.", "aviso", this.SAIR_MS);
    }
  };
  global.Retomar = R;
  if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : this);
