/* =====================================================================
 * bimfocoui.js — a TELA da disciplina ativa e da visibilidade por categoria
 * (motor: js/bimfoco.js; aplica: js/bim.js, BIM.foco).
 *
 *  1. A DISCIPLINA DA FITA MANDA NO FOCO. O seletor de disciplina (js/bimshell.js, "Todas ▾") já escolhe a
 *     disciplina da modelagem; agora a escolha também esmaece e trava o que é das outras
 *     (Coordenação = tudo normal). `sincronizar()` é chamado pela casca a cada troca e na montagem.
 *  2. VISIBILIDADE POR CATEGORIA: Vista › Exibir › "Visibilidade por categoria" abre um painel pequeno sobre
 *     o 3D — cada categoria com liga/desliga e transparência (100, 75, 50, 25 %), a disciplina ativa no topo
 *     e "Mostrar tudo". Esc ou o X fecham. Só gráfico.
 *  3. (16/11/2026) POR DISCIPLINA E POR CATEGORIA, COM MEMÓRIA POR VISTA: o título de cada disciplina (Arquitetura, Estrutura,
 *     Hidrossanitário, Elétrica, Climatização) é uma caixa que esconde a disciplina inteira num clique (meio marcada = só parte das
 *     categorias); dentro dela, uma caixa por categoria (Hidro: tubos, conexões, acessórios, louças e metais, caixas, equipamentos;
 *     Elétrica: eletrodutos, fiação, caixas, luminárias, tomadas, quadros…). "Ocultar cotas no 3D" fica no topo do painel e na fita
 *     (Vista › Exibir). O que a pessoa escondeu fica GRAVADO por vista (BimFoco.salvarVista) e volta ao reabrir (`restaurar`).
 *     Só visible=false nos grupos — a cena não é recriada. As plantas, cortes e folhas abertos leem a mesma visibilidade da cena
 *     (cadeiaVisivel) e são redesenhados quando ela muda; por isso não há chave "valer no 2D".
 * ES5, sem framework.
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.BimFoco || null; }
  function B() { return global.BIM || null; }
  function SH() { return global.BimShell || null; }
  function R() { return global.BimRibbon || null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function status(t) { try { if (SH() && SH().status) SH().status(t); } catch (e) {} }
  function ico(n, t) { try { return (global.IconesBim || global.Icones) ? (global.IconesBim || global.Icones).get(n, 16) : ""; } catch (e) { return ""; } }

  /* o id da disciplina da FITA que corresponde a cada foco (o inverso de BimFoco.DA_FITA) */
  var PARA_FITA = { coordenacao: "completo", arquitetura: "civil", hidrossanitario: "hidraulica", eletrica: "eletrica", estrutura: "estrutura" };

  var UI = {
    _painel: null,
    _eventos: false,

    /* a casca avisa: a disciplina da fita mudou (ou acabou de montar) → o foco acompanha */
    sincronizar: function () {
      var f = F(), dd = global.BimDisciplinas;
      if (!f || !dd) return false;
      /* na montagem a disciplina GRAVADA na vista ativa manda sobre a fita guardada do outro dia (o campo da vista e a fita são um só) */
      if (!this._montou) {
        this._montou = true;
        /* COORDENAÇÃO LIVRE: quem fechou o programa em Coordenação volta nela, mesmo que a vista ativa seja a planta de uma disciplina */
        if (this.livre()) { this.aplicarVista(this._ativa, this._ativaTipo); this._pintarCaixa(); return false; }
        if (this._ler3()[this._ativa] || (this._ehDois(this._ativa) && this._explicita(this._ativa))) { this._sinc = true; try { return this.aplicarVista(this._ativa, this._ativaTipo); } finally { this._sinc = false; } }
      }
      var id = "completo"; try { id = dd.atual(); } catch (e) {}
      var mudou = f.set({ disc: f.daFita(id) });
      if (mudou) { try { var b = B(); if (b && b.foco) b.foco({}); } catch (e2) {} this.repintar(); }
      this._pintarCaixa();
      return mudou;
    },

    /* ------------------------------------------------------------ COORDENAÇÃO LIVRE + DESTAQUE (29/12/2026)
     * Pedido do Rogério: na Coordenação "você pode fazer qualquer disciplina… vai estar liberado para clicar em qualquer coisa", e uma caixa
     * diz qual disciplina destacar. O DEFEITO QUE ISTO FECHA: as plantas prontas (arquitetura, hidrossanitária, elétrica…) têm a disciplina
     * travada pelo modelo de vista; abrir uma delas empurrava a fita para a disciplina dela e escolher Coordenação de novo era RECUSADO —
     * medido na Casa 487: 0 de 666 peças da elétrica e 0 de 712 do hidro clicáveis na planta de arquitetura, sem saída.
     *   · com a fita em Coordenação, abrir vista nenhuma muda a fita, e nenhuma vista 2D ou 3D recusa clique;
     *   · a vista continua DESENHADA como sempre (a planta hidrossanitária é hidro sobre arquitetura cinza) até a pessoa escolher na caixa;
     *   · a escolha é por vista, no aparelho, e ⚠ só da TELA: a folha e o PDF saem com a disciplina da própria vista. */
    CHAVE_RL: "orcapro:bim:realce:v1", _rl: null,
    livre: function () { var dd = global.BimDisciplinas; try { return !!(dd && dd.atual() === "completo"); } catch (e) { return false; } },
    _lerR: function () {
      if (this._rl) return this._rl;
      var o = {}; try { o = JSON.parse(global.localStorage.getItem(this.CHAVE_RL) || "{}") || {}; } catch (e) { o = {}; }
      return (this._rl = o);
    },
    /* a escolha da caixa nesta vista: "" (nada escolhido), "nenhuma" ou a disciplina */
    realce: function (id) { return this._lerR()[id || this._ativa] || ""; },
    /* para o desenho 2D (BimModeloVista.realceNaTela): null = desenha como a vista manda */
    realceDaVista: function (id) {
      var f = F(); if (!f || !this.livre() || !this._ehDois(id)) return null;
      var r = this.realce(id); if (!r) return null;
      return r === "nenhuma" ? "coordenacao" : f.paraVista(r);
    },
    destacar: function (disc, id) {
      var f = F(); id = id || this._ativa; if (!f) return false;
      disc = String(disc || "");
      if (disc && disc !== "nenhuma" && !f.DISC_VIS.some(function (d) { return d.id === disc; })) return false;
      if (!this.livre() || this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
      var o = this._lerR(), antes = this.realceDaVista(id);
      if (disc) o[id] = disc; else delete o[id];
      try { global.localStorage.setItem(this.CHAVE_RL, JSON.stringify(o)); } catch (e) {}
      if (this._ehDois(id)) { if (antes !== this.realceDaVista(id)) { try { global.BimModeloVista._redesenhar(id, true); } catch (e1) {} } }
      else this.aplicarVista(id, this._ativaTipo);
      this._pintarCaixa(); this.repintar();
      status(this.frase());
      return true;
    },
    /* MODELO DE VISTA PRONTO (js/bimvisual.js) × DESTACAR: quem acaba de escolher um modelo quer vê-lo como na galeria. O "Nenhuma" que ficou na caixa (a própria fita o grava quando
       a pessoa volta à Coordenação numa planta de disciplina) deixava a planta Humanizada cheia de tubo e eletroduto. O destaque de uma disciplina, que é escolha mesmo, fica. */
    modeloEscolhido: function () {
      var o = this._lerR(), n = 0; Object.keys(o).forEach(function (k) { if (o[k] === "nenhuma") { delete o[k]; n++; } });
      if (n) { try { global.localStorage.setItem(this.CHAVE_RL, JSON.stringify(o)); } catch (e) {} }
      return n;
    },
    _temModelo: function (id) { var M = global.BimModeloVista; try { return !!(M && M.visualDe && M.visualDe(id)); } catch (e) { return false; } },
    /* a disciplina com que a vista 2D foi feita (campo Disciplina / modelo de vista), sem o destaque */
    _rotuloDaVista: function (id) {
      var f = F(), d = f.daVista(this.discDaVista(id, "2d")), r = "";
      f.DISC_VIS.forEach(function (x) { if (x.id === d) r = x.rotulo; });
      return r;
    },
    /* o modelo de vista de instalações (Hidro Colorido, Elétrica Colorida…) também manda no 3D: a casa vai para o fundo sem ninguém ter mexido na caixa. Dizer "Nenhuma" aí era mentira,
       e a pessoa não tinha como pedir a casa inteira de volta */
    _rotuloDoModelo3d: function () {
      var M = global.BimModeloVista, V = global.BimVisual, q = null, t = null, r = ""; if (!M || !M.visualDe || !V) return "";
      try { q = M.visualDe(null); t = q ? V.ler(q.id, "tres") : null; t = t && t.tres; } catch (e) { t = null; }
      if (t && t.foco && t.foco.disc) F().DISC_VIS.forEach(function (x) { if (x.id === t.foco.disc) r = x.rotulo; });
      return r;
    },
    /* a caixa "Destacar": mora na barra de status (js/bimshell.js) e só existe na Coordenação */
    _pintarCaixa: function () {
      var f = F(), doc = global.document; if (!f || !doc || !doc.querySelector) return;
      var cx = doc.querySelector("[data-rv-destacar-caixa]"), sel = doc.querySelector("[data-rv-destacar]"); if (!cx || !sel) return;
      var ok = this.livre() && this._ativaTipo !== "folha" && this._ativaTipo !== "delim";
      cx.hidden = !ok; cx.style.display = ok ? "inline-flex" : "none"; if (!ok) return;
      var dois = this._ehDois(this._ativa), rot = dois ? this._rotuloDaVista(this._ativa) : this._rotuloDoModelo3d(), v = this.realce(this._ativa) || (rot ? "" : "nenhuma");
      var h = (rot ? '<option value="">Como ' + (dois ? "a vista" : "o modelo") + " (" + esc(rot) + ")</option>" : "") + '<option value="nenhuma">Nenhuma</option>' +
        f.DISC_VIS.map(function (d) { return '<option value="' + d.id + '">' + esc(d.rotulo) + "</option>"; }).join("");
      if (sel._h !== h) { sel.innerHTML = h; sel._h = h; }
      sel.value = v;
    },

    /* ------------------------------------------------------------ DISCIPLINA DA VISTA (16/11/2026)
     * Pedido do Rogério: o campo "Disciplina" das Propriedades da vista (planta, corte, elevação, 3D) e o seletor da fita ("Arquitetura ▾")
     * são UM SÓ. Escolher uma disciplina: o que é dela fica pleno e selecionável; o das outras fica em meio-tom e sem clique; Coordenação =
     * tudo pleno e selecionável. 3D: o mesmo foco de sempre (bimfoco.js → bim.js). 2D: o desenho sai com as outras em meio-tom
     * (BimModeloVista.classificar) e o clique ignora as outras (BimSelecao.candidatosEm). Folha/PDF: cada viewport desenha com a disciplina da
     * vista dele (hidro sobre arquitetura em cinza).
     *   · 2D: a disciplina é da própria vista (BimModeloVista, gravada com as vistas; o modelo de vista pode travá-la).
     *   · 3D: gravada por vista no aparelho (localStorage; sem nada gravado, a vista nova herda a disciplina de agora).
     *   · A VISTA ATIVA manda no foco do 3D e na fita: trocar de aba troca os dois; mexer na fita grava na vista ativa. */
    _ativa: "3d", _ativaTipo: "3d", _v3: null, _sinc: false,
    _ler3: function () {
      if (this._v3) return this._v3;
      var o = {}; try { o = JSON.parse(global.localStorage.getItem("orcapro:bim:vistadisc:v1") || "{}") || {}; } catch (e) { o = {}; }
      return (this._v3 = o);
    },
    _gravar3: function () { try { global.localStorage.setItem("orcapro:bim:vistadisc:v1", JSON.stringify(this._v3 || {})); } catch (e) {} },
    _ehDois: function (id) { var P = global.Bim2D; return !!(P && P.ehVista2d && P.ehVista2d(id)); },
    /* a disciplina (vocabulário do campo da vista) de uma vista; null = vista sem disciplina (folha, tabela) */
    discDaVista: function (id, tipo) {
      id = id || this._ativa; tipo = tipo || (id === this._ativa ? this._ativaTipo : null);
      var f = F(); if (!f) return null;
      if (this._ehDois(id)) {
        var M = global.BimModeloVista, P = global.Bim2D;
        if (!M || !P) return "arquitetura";
        try {
          var v = M.vistaObj(id, P.def(id));
          if (!v) return "arquitetura";   /* a nativa ainda sem objeto: o padrão da vista (Arquitetura) */
          return M.efetivo(v, M.estado()).disciplina || "arquitetura";
        } catch (e) { return "arquitetura"; }
      }
      if (tipo === "folha" || tipo === "2d" || tipo === "delim") return null;
      var o = this._ler3();
      if (this.livre() && id === this._ativa && !this._cru) return "coordenacao";   /* a 3D na Coordenação é Coordenação; a disciplina gravada nela fica guardada, não se perde */
      if (o[id]) return o[id];
      return f.paraVista(f.get().disc);   /* vista 3D sem nada gravado: a disciplina de agora (a fita) */
    },
    /* escreve a disciplina numa vista; devolve false se o modelo de vista a trava */
    _gravarVista: function (id, disc) {
      if (this._ehDois(id)) {
        var M = global.BimModeloVista, P = global.Bim2D; if (!M || !P || !M.DISCIPLINAS[disc]) return false;
        var v = M.vistaObj(id, P.def(id)); if (!v) return false;
        var ef = M.efetivo(v, M.estado());
        if (ef.travados && ef.travados.disciplina) return false;
        if (v.disciplina === disc && v.discExp === true) return true;
        v.disciplina = disc; v.discExp = true; M.gravar();
        try { M._redesenhar(id, true); } catch (e) {}
        try { if (M._arvore) M._arvore(); } catch (e1) {}
        try { if (global.BimFolhaUI && global.BimFolhaUI._desenhos) { var DD = global.BimFolhaUI._desenhos; Object.keys(DD).forEach(function (k) { if (k === id || k.indexOf(id + "@") === 0 || k.indexOf(id + "#") === 0) delete DD[k]; }); } } catch (e2) {}
        return true;
      }
      var o = this._ler3(); if (o[id] === disc) return true;
      o[id] = disc; this._gravar3(); return true;
    },
    /* põe o foco do 3D e a fita na disciplina da vista (sem trocar a aba da fita nem gravar de volta) */
    aplicarVista: function (id, tipo, escolheu) {
      var f = F(); if (!f) return false;
      if (this.livre() && !escolheu) {   /* COORDENAÇÃO LIVRE: a vista não muda a fita nem trava nada; na 3D vale o destaque escolhido nela */
        var qr = { disc: "coordenacao" }; if (!this._ehDois(id)) { var rl = this.realce(id); qr.realce = rl === "nenhuma" ? "" : rl; }
        var mudouL = f.set(qr);
        if (mudouL) { try { var bL = B(); if (bL && bL.foco) bL.foco({}); } catch (eL) {} }
        this._pintarCaixa(); this.repintar();
        return mudouL;
      }
      this._cru = true; var d; try { d = this.discDaVista(id, tipo); } finally { this._cru = false; }
      if (d == null) return false;
      if (this._ehDois(id) && !this._explicita(id)) return false;   /* vista 2D sem escolha: segue a fita, nada a empurrar */
      var foco = f.daVista(d), mudou = f.set({ disc: foco, vista: true });
      var dd = global.BimDisciplinas, sh = SH();
      if (dd && sh) {
        var fita = PARA_FITA[foco] || null;
        try {
          if (fita && fita !== dd.atual()) {
            var r = dd.escolher(fita);
            if (r && r.ok) { if (sh._aplicarDisc) sh._aplicarDisc(); if (sh.pintarFita) sh.pintarFita(); this._refazerImplicitas(id); }   /* _aplicarDisc → sincronizar: o mesmo valor */
          }
        } catch (eF) {}
      }
      if (mudou) { try { var b = B(); if (b && b.foco) b.foco({}); } catch (e2) {} }
      this.repintar();
      return mudou;
    },
    _explicita: function (id) {
      var M = global.BimModeloVista, P = global.Bim2D; if (!M || !P) return false;
      try { var v = M.vistaObj(id, P.def(id)); return !!(v && v.discExp === true); } catch (e) { return false; }
    },
    /* a fita mudou: as vistas 2D abertas SEM disciplina escolhida (seguem a fita) refazem o desenho; `menos` = a que já foi refeita */
    _refazerImplicitas: function (menos) {
      var M = global.BimModeloVista, P = global.Bim2D; if (!M || !P || !P._cache) return;
      var self = this;
      Object.keys(P._cache).forEach(function (k) {
        if (k === menos || !self._ehDois(k) || self._explicita(k)) return;
        try { M._redesenhar(k, true); } catch (e) {}
      });
    },
    /* a casca avisa: a vista ativa mudou */
    vistaAtiva: function (id, tipo) {
      this._ativa = id || "3d"; this._ativaTipo = tipo || (this._ativa === "3d" ? "3d" : "2d");
      this._pintarCaixa();
      if (this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
      /* cada vista tem o seu destaque: a frase da barra dizia "Hidrossanitário em destaque" ao passar para uma vista em Nenhuma */
      if (this.livre() && this._rlDito != null && this._rlDito !== (this.realce(this._ativa) || "")) status(this.frase());
      /* vista 3D sem nada gravado herda a disciplina de agora e grava (a vista nova nasce igual à anterior) */
      if (!this._ehDois(this._ativa)) { var o = this._ler3(), f = F(); if (f && !o[this._ativa]) { o[this._ativa] = f.paraVista(f.get().disc); this._gravar3(); } }
      this._sinc = true; try { return this.aplicarVista(this._ativa, this._ativaTipo); } finally { this._sinc = false; }
    },
    /* o campo da vista mudou (ou outra vista foi tocada pelas Propriedades) */
    vistaMudou: function (id) { if (id && id === this._ativa) this.aplicarVista(id, this._ativaTipo, true); else if (id && this._ehDois(id) && !this._ativa) this._ativa = id; },
    /* o campo "Disciplina" das Propriedades de uma vista 3D */
    definirVista: function (id, disc) {
      var f = F(); if (!f || !f.DA_VISTA[disc]) return false;
      this._gravarVista(id, disc);
      if (id === this._ativa) this.aplicarVista(id, this._ativaTipo, true);
      status(this.frase());
      return true;
    },
    /* o seletor da FITA foi mexido pela pessoa: grava na vista ativa (a vista e a fita ficam iguais) */
    daFita: function (fitaId) {
      var f = F(); if (!f || this._sinc) return false;
      if (this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
      if (fitaId === "completo" && this._ehDois(this._ativa)) {
        /* Coordenação na planta de uma disciplina: ⚠ não mexe no campo da vista (é o que sai na folha) — só a tela passa a mostrar tudo em tom normal */
        if (this._rotuloDaVista(this._ativa) && !this._temModelo(this._ativa)) this.destacar("nenhuma");   /* com um modelo de vista pronto a planta segue o desenho dele; tubo por cima, só pedindo na caixa */
        this._refazerImplicitas(this._ativa); this._pintarCaixa();
        return true;
      }
      var antesR = this._ehDois(this._ativa) && !!this.realce(this._ativa);
      var disc = f.paraVista(f.daFita(fitaId));
      var ok = this._gravarVista(this._ativa, disc);
      if (!ok) { status("A disciplina desta vista é controlada pelo modelo de vista: tire o modelo para mudar só nela."); this.aplicarVista(this._ativa, this._ativaTipo); return false; }
      try { if (SH() && SH().repintarVista) SH().repintarVista(); } catch (e) {}
      this._refazerImplicitas(this._ativa);
      if (antesR) { try { global.BimModeloVista._redesenhar(this._ativa, true); } catch (eR) {} }   /* saiu da Coordenação: o destaque da tela deixa de valer */
      this._pintarCaixa();
      return true;
    },
    /* o clique desta vista 2D pode pegar a peça? (a de OUTRA disciplina que a da vista não pega) */
    selecionavelNaVista: function (vistaId, uid) {
      var f = F(); if (!f || this.livre()) return true;   /* Coordenação: liberado para clicar em qualquer coisa */
      var d = this.discDaVista(vistaId, "2d"); if (d == null || f.daVista(d) === "coordenacao") return true;
      var inf = this._info(uid); if (!inf) return true;
      /* 30/11/2026: na vista hidrossanitária a família com ponto de água/esgoto (pia, cuba, equipamento) é clicável — a mesma regra do 3D (js/bim.js famComPontoHidro) */
      if (f.daVista(d) === "hidrossanitario" && B() && B().famComPontoHidro && B().famComPontoHidro(uid)) return true;
      return !f.fundoNaVista(d, inf.tipo, inf.disc);
    },
    _info: function (uid) {
      var b = B(), els = b && b.elementos; if (!els) return null;
      if (!this._idx || this._idxN !== els.length || this._idxRef !== els) {
        var m = {}; for (var i = 0; i < els.length; i++) { var e = els[i]; if (e && e.uid != null) m[e.uid] = { tipo: e.tipo, disc: e.disciplina }; }
        this._idx = m; this._idxN = els.length; this._idxRef = els;
      }
      return this._idx[uid] || null;
    },
    /* texto da barra de status ao trocar de disciplina */
    frase: function () {
      var f = F(); if (!f) return "";
      var e = f.get(), d = null;
      f.DISCIPLINAS.concat(f.DISC_VIS).forEach(function (x) { if (x.id === e.disc && !d) d = x; });
      if (!d || e.disc === "coordenacao") {
        var r = this.realce(this._ativa), rt = ""; f.DISC_VIS.forEach(function (x) { if (x.id === r) rt = x.rotulo; });
        this._rlDito = r || "";
        return "Coordenação: todas as disciplinas liberadas" + (rt ? "; " + rt + " em destaque, as outras em meio-tom e também clicáveis." : ".");
      }
      /* OCULTA_EM (js/bimfoco.js, 29/11/2026): no Hidrossanitário a elétrica não fica esmaecida — some */
      var oc = e.esmaecer && f.OCULTA_EM && f.OCULTA_EM[e.disc] ? Object.keys(f.OCULTA_EM[e.disc]).map(function (k) { var r = null; f.DISC_VIS.forEach(function (x) { if (x.id === k) r = x.rotulo; }); return r || k; }) : [];
      if (oc.length) return d.rotulo + " em foco: " + oc.join(", ").replace(/^./, function (c) { return c.toUpperCase(); }) + " oculta; as outras disciplinas ficam esmaecidas e sem clique.";
      return d.rotulo + " em foco: as outras disciplinas ficam esmaecidas e sem clique" + (e.esmaecer ? "." : " (desligado no painel Visibilidade por categoria).");
    },

    /* ------------------------------------------------------------ fita */
    registrar: function (reg, G) {
      var self = this, r = R(); if (!r || !reg) return false;
      r.acrescentar("vista", "Vista", "Exibir", [
        { id: "foco-categorias", rotulo: "Visibilidade\npor categoria", icone: "olho", grande: true, tipo: "alterna", requer: "modelo",
          dica: "Liga e desliga cada categoria (paredes, tubos, conexões, pilares…) e muda a transparência dela — e escolhe a disciplina em foco: as outras ficam esmaecidas e sem clique. Só gráfico: não muda o modelo." }
      ]);
      r.acrescentar("vista", "Vista", "Exibir", [
        { id: "cotas-ocultar", rotulo: "Ocultar\ncotas 3D", icone: "regua", grande: true, tipo: "alterna", requer: "modelo",
          dica: "Esconde (ou mostra) as cotas e os rótulos de medida que ficam sobre o 3D — as de seleção, as de precisão e as cotas gravadas. Só gráfico: nada é apagado, e as cotas da planta, do corte e da folha continuam. Fica lembrado por vista." }
      ]);
      reg["foco-categorias"] = function () { self.alternar(); return true; };
      reg["cotas-ocultar"] = function () { self.cotas(); return true; };
      this._ligarEventos();
      return true;
    },
    _ligarEventos: function () {
      var self = this; if (this._eventos) return; this._eventos = true;
      try {
        global.addEventListener("bim:modelos", function () { self.restaurar(); self.repintar(); });
        global.addEventListener("bim:foco", function () { self.repintar(); });
      } catch (e) {}
    },

    /* ------------------------------------------------------------ painel */
    aberto: function () { return !!(this._painel && this._painel.parentNode); },
    alternar: function (on) {
      var quer = on == null ? !this.aberto() : !!on;
      if (quer) return this.abrir(); this.fechar(); return false;
    },
    fechar: function () {
      if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel);
      this._painel = null;
      try { if (R()) { R().setAtivo("foco-categorias", false); if (SH() && SH().pintarFita) SH().pintarFita(); } } catch (e) {}
    },
    abrir: function () {
      var sh = SH(), palco = sh && sh.palco ? sh.palco() : null, f = F();
      if (!palco || !f) return false;
      if (this._painel && this._painel.parentNode) { this.repintar(); return true; }
      var self = this, p = document.createElement("div");
      p.className = "bim-foco-painel";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-label", "Visibilidade por categoria");
      p.setAttribute("data-bim-foco", "1");
      palco.appendChild(p);
      this._painel = p;
      p.addEventListener("change", function (ev) { self._mudou(ev.target); });
      p.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest("[data-bf]") : null; if (!b) return;
        var k = b.getAttribute("data-bf");
        if (k === "fechar") self.fechar();
        else if (k === "tudo") { f.restaurarCategorias(); self._aplicar(); status("Todas as disciplinas e categorias visíveis e opacas."); }
      });
      p.addEventListener("keydown", function (ev) {
        ev.stopPropagation();   /* digitar/usar o teclado aqui não aciona atalho do visualizador */
        if (ev.key === "Escape") { ev.preventDefault(); self.fechar(); }
      });
      this.repintar();
      try { if (R()) { R().setAtivo("foco-categorias", true); if (sh.pintarFita) sh.pintarFita(); } } catch (e) {}
      try { var c0 = p.querySelector("select,input"); if (c0) c0.focus(); } catch (e2) {}
      return true;
    },
    /* a vista a que o estado pertence: a {3D} principal (as vistas 2D leem a visibilidade da cena) */
    VISTA: "3d",
    _aplicar: function () {
      var f = F();
      try { var b = B(); if (b && b.foco) b.foco({}); } catch (e) {}
      try { if (f) f.salvarVista(this.VISTA); } catch (e1) {}
      this._sincronizarBotao();
      this._redesenhar2D();
      this.repintar();
    },
    /* plantas, cortes e folhas abertos: leem a visibilidade da cena, então refazem o desenho (uma vez, sem recalcular o que não mudou) */
    _redesenhar2D: function () {
      var self = this; if (this._rd) return;
      this._rd = setTimeout(function () {
        self._rd = null;
        try { var B2 = global.Bim2D; if (B2 && B2._cache) Object.keys(B2._cache).forEach(function (k) { try { B2.redesenhar(k, true); } catch (e) {} }); } catch (e2) {}
      }, 120);
    },
    _sincronizarBotao: function () {
      try { var f = F(), r = R(); if (f && r) { r.setAtivo("cotas-ocultar", !!f.cotasOc()); var sh = SH(); if (sh && sh.pintarFita) sh.pintarFita(); } } catch (e) {}
    },
    /* liga/desliga o esconder cotas (a fita e o painel) */
    cotas: function (on) {
      var f = F(); if (!f) return false;
      var quer = on == null ? !f.cotasOc() : !!on;
      f.set({ cotasOc: quer });
      this._aplicar();
      status(quer ? "Cotas escondidas no 3D (nada foi apagado; a planta, o corte e a folha mantêm as cotas). Clique de novo para mostrar." : "Cotas do 3D visíveis de novo.");
      return quer;
    },
    /* o que estava gravado para esta vista volta uma vez por sessão, na primeira vez que o modelo aparece */
    restaurar: function () {
      var f = F(); if (!f || this._restaurado) return false;
      var b = B(); try { if (!(b && b.elementos && b.elementos.length)) return false; } catch (e) { return false; }
      this._restaurado = true;
      var tinha = false; try { tinha = f.carregarVista(this.VISTA); } catch (e1) {}
      if (!tinha) return false;
      try { if (b.foco) b.foco({}); } catch (e2) {}
      this._sincronizarBotao();
      var e3 = f.get(), nc = Object.keys(e3.cats).length, nd = Object.keys(e3.discOc).length;
      if (nc || nd) status("Visibilidade lembrada desta vista: " + (nd ? nd + (nd === 1 ? " disciplina escondida" : " disciplinas escondidas") : "") + (nd && nc ? " e " : "") + (nc ? nc + (nc === 1 ? " categoria alterada" : " categorias alteradas") : "") + ". Painel Visibilidade por categoria › Mostrar tudo desfaz.");
      this.repintar();
      return true;
    },
    _mudou: function (t) {
      var f = F(); if (!f || !t) return;
      if (t.hasAttribute("data-bf-disc")) {
        var id = PARA_FITA[t.value] || "completo", sh = SH();
        if (sh && sh.escolherDisciplina) { var res = sh.escolherDisciplina(id); if (res && res.ok === false) { this.repintar(); return; } }
        else { f.set({ disc: t.value }); this._aplicar(); }
        this.repintar();
        return;
      }
      if (t.hasAttribute("data-bf-realce")) { this.destacar(t.value || "nenhuma"); return; }
      var dv = t.getAttribute("data-bf-dvis");
      if (dv) {   /* a disciplina inteira num clique: marcada = visível */
        var od = {}; od[dv] = !t.checked; f.set({ discOc: od });
        if (t.checked) { var oc0 = {}; f.CATEGORIAS.forEach(function (c) { if (c.disc === dv) oc0[c.id] = { vis: true }; }); f.set({ cats: oc0 }); }   /* ligar a disciplina liga também as categorias que estavam apagadas dentro dela */
        this._aplicar(); status(t.checked ? "Disciplina visível." : "Disciplina escondida (" + dv + "): só visible=false, nada foi apagado."); return;
      }
      if (t.hasAttribute("data-bf-cotas")) { this.cotas(!!t.checked); return; }
      if (t.hasAttribute("data-bf-esm")) { f.set({ esmaecer: !!t.checked }); this._aplicar(); status(this.frase()); return; }
      var cv = t.getAttribute("data-bf-vis"), co = t.getAttribute("data-bf-op");
      if (cv) { var o = {}; o[cv] = { vis: !!t.checked }; f.set({ cats: o }); this._aplicar(); return; }
      if (co) { var o2 = {}; o2[co] = { op: +t.value }; f.set({ cats: o2 }); this._aplicar(); }
    },
    repintar: function () {
      var p = this._painel, f = F(); if (!p || !p.parentNode || !f) return;
      var b = B(), est = f.get(), info = null;
      try { info = b && b.foco ? b.foco() : null; } catch (e) { info = null; }
      var grupos = (info && info.grupos) || [];
      /* não repinta por cima de um controle que a pessoa está usando */
      var ativo = document.activeElement;
      var h = '<div class="bf-cab"><b>Visibilidade por categoria</b><button type="button" class="bf-x" data-bf="fechar" aria-label="Fechar" title="Fechar (Esc)">' + ico("fechar", 12) + "</button></div>";
      h += '<div class="bf-disc"><label>Disciplina em foco <select data-bf-disc="1" aria-label="Disciplina em foco">' +
        f.DISCIPLINAS.map(function (d) { return '<option value="' + d.id + '"' + (d.id === est.disc ? " selected" : "") + ">" + esc(d.rotulo) + "</option>"; }).join("") + "</select></label>" +
        '<label class="bf-esm"><input type="checkbox" data-bf-esm="1"' + (est.esmaecer ? " checked" : "") + '> Esmaecer as outras e travar o clique nelas</label>' +
        (est.disc === "coordenacao" ? '<label>Destacar <select data-bf-realce="1" aria-label="Disciplina em destaque">' + [{ id: "", rotulo: "Nenhuma" }].concat(f.DISC_VIS).map(function (d) { return '<option value="' + d.id + '"' + (d.id === est.realce ? " selected" : "") + ">" + esc(d.rotulo) + "</option>"; }).join("") + "</select></label>" : "") + "</div>";
      h += '<div class="bf-cotas bf-topo"><label><input type="checkbox" data-bf-cotas="1"' + (est.cotasOc ? " checked" : "") + '> Ocultar cotas no 3D</label>' +
        '<span class="bf-nota">Só esconde: as cotas continuam gravadas e saem na planta, no corte e na folha.</span></div>';
      if (!grupos.length) h += '<p class="bf-vazio">Abra um modelo para ver as categorias.</p>';
      grupos.forEach(function (g) {
        /* a caixa da DISCIPLINA: marcada = tudo visível; vazia = disciplina escondida; "meio" = parte das categorias escondida */
        var discOc = !!(est.discOc && est.discOc[g.disc]), escond = 0;
        g.itens.forEach(function (it) { var cc = est.cats[it.id]; if (discOc || (cc && cc.vis === false)) escond++; });
        var estadoD = discOc || escond === g.itens.length ? "off" : escond ? "meio" : "on";
        h += '<div class="bf-grupo' + (estadoD === "off" ? " bf-goff" : "") + '"><div class="bf-gtit">' + (g.disc === "outros" ? esc(g.rotulo) :
          '<label class="bf-gnome"><input type="checkbox" data-bf-dvis="' + g.disc + '" data-bf-meio="' + (estadoD === "meio" ? "1" : "0") + '"' + (estadoD === "on" || estadoD === "meio" ? " checked" : "") + ' aria-label="Mostrar a disciplina ' + esc(g.rotulo) + ' inteira" title="Esconde ou mostra a disciplina inteira num clique"> ' + esc(g.rotulo) + '</label><span class="bf-n">' + (g.n || "") + "</span>") + "</div>";
        g.itens.forEach(function (it) {
          var c = est.cats[it.id] || { vis: true, op: 1 }, vis = c.vis !== false && !discOc, op = c.op == null ? 1 : c.op;
          h += '<div class="bf-lin' + (vis ? "" : " bf-off") + '"><label class="bf-nome"><input type="checkbox" data-bf-vis="' + it.id + '"' + (vis ? " checked" : "") + ' aria-label="Mostrar ' + esc(it.rotulo) + '"> ' + esc(it.rotulo) + '</label><span class="bf-n">' + it.n + "</span>" +
            '<select data-bf-op="' + it.id + '" aria-label="Transparência de ' + esc(it.rotulo) + '"' + (vis ? "" : " disabled") + ">" +
            f.OPACIDADES.map(function (o) { return '<option value="' + o + '"' + (Math.abs(o - op) < 0.01 ? " selected" : "") + ">" + Math.round(o * 100) + " %</option>"; }).join("") + "</select></div>";
        });
        h += "</div>";
      });
      h += '<p class="bf-nota bf-aviso">Plantas, cortes e folhas abertos seguem o que está escondido aqui. A escolha fica lembrada nesta vista.</p>';
      h += '<div class="bf-pe"><button type="button" class="bf-bt" data-bf="tudo">Mostrar tudo</button>' +
        '<span class="bf-leg">' + (info && info.on ? (info.fundo ? info.fundo + " peças esmaecidas" : "") + (info.fundo && info.ocultas ? " · " : "") + (info.ocultas ? info.ocultas + " ocultas" : "") : "Nada esmaecido nem oculto") + "</span></div>";
      if (ativo && p.contains(ativo) && ativo.tagName === "SELECT" && p.getAttribute("data-bf-mexendo") === "1") return;
      var rolou = p.scrollTop;
      p.innerHTML = h;
      p.scrollTop = rolou;
      try { Array.prototype.forEach.call(p.querySelectorAll('[data-bf-meio="1"]'), function (c) { c.indeterminate = true; }); } catch (e4) {}   /* "meio marcada": só parte das categorias da disciplina está escondida */
      try {
        if (ativo && ativo.getAttribute) {
          var q = ativo.getAttribute("data-bf-dvis") ? '[data-bf-dvis="' + ativo.getAttribute("data-bf-dvis") + '"]' : ativo.getAttribute("data-bf-cotas") ? "[data-bf-cotas]" : ativo.getAttribute("data-bf-disc") ? "[data-bf-disc]" : ativo.getAttribute("data-bf-esm") ? "[data-bf-esm]" : ativo.getAttribute("data-bf-vis") ? '[data-bf-vis="' + ativo.getAttribute("data-bf-vis") + '"]' : ativo.getAttribute("data-bf-op") ? '[data-bf-op="' + ativo.getAttribute("data-bf-op") + '"]' : "";
          if (q) { var n = p.querySelector(q); if (n) n.focus(); }
        }
      } catch (e3) {}
    }
  };

  global.BimFocoUI = UI;
  if (typeof module !== "undefined" && module.exports) module.exports = UI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
