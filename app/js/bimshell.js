/* =====================================================================
 * bimshell.js — A CASCA do módulo BIM: aparência de programa de desktop (fita, navegador de projeto, propriedades, barra de status).
 *
 * Monta em volta do viewer 3D: barra de título, acesso rápido, abas,
 * fita de comandos, Propriedades, Navegador de Projeto, abas de documento,
 * barra de controle da vista e barra de status.
 *
 * Onde isto mora na arquitetura:
 *   js/bimribbon.js  → QUE comandos existem e o estado deles  (puro)
 *   js/bimcmd.js     → o que cada comando FAZ                 (puro)
 *   js/bimshell.js   → como isso APARECE                      (este)
 *   js/bim.js        → o viewer three.js                      (motor)
 *
 * A casca fica FORA do host do viewer. O bim.js continua dono só do
 * canvas e dos painéis flutuantes que vivem sobre ele — assim o re-home
 * do viewer (que reaproveita o WebGL entre renders) não é afetado por
 * nada daqui, e trocar a casca não arrisca vazar contexto gráfico.
 *
 * ES5, sem framework. Desenho burro: recebe de BimRibbon.render() tudo já
 * resolvido (ativo, habilitado, motivo) e só pinta.
 * ===================================================================== */
(function (global) {
  "use strict";

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
  }
  /* `id` = o comando: o mesmo ícone serve a comandos de assunto diferente, e o desenho colorido (js/iconesbim.js) é do comando */
  /* ⚠ ícone só em 16, 24 ou 32 px (pedido 263): fora disso o traço cai em meio pixel e borra. O tamanho pedido vai para o mais perto. */
  function ico(nome, tam, id) {
    tam = tam && tam < 20 ? 16 : (tam > 28 ? 32 : 24);
    if (typeof IconesBim !== "undefined" && IconesBim.get) { var sb = IconesBim.get(nome, tam || 24, id); if (sb) return sb; }
    if (typeof Icones !== "undefined" && Icones.get) {
      var s = Icones.get(nome, tam || 24);
      if (s) return s;
    }
    /* sem ícone registrado: um quadrado discreto, nunca um buraco */
    var t = tam || 24;
    return '<svg viewBox="0 0 16 16" width="' + t + '" height="' + t + '" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
  }
  /* A PEÇA DE VERDADE NO BOTÃO GRANDE (pedido 266, 30/12/2026): o comando que CRIA um objeto mostra o objeto (js/iconesreais.js: bloco furado,
     joelho, extintor); ação, 16 e 24 px continuam no desenho da família, porque ali a foto vira borrão.
     ⚠ `usadas` = as imagens que já saíram neste painel: "Escada" e "Escada (concreto)" lado a lado com a MESMA foto não se distinguem — a segunda fica no desenho.
     ⚠ data-ic e ix27 vão na <img> porque o _encolherPainel lê os dois para trocar o grande pelo miúdo.
     A imagem que não chega (sem sinal, pacote antigo) marca a chave como faltando e a fita se pinta UMA vez de novo, já com o desenho. */
  var _realFalta = {}, _realVolta = null;
  function icoReal(nome, id, usadas) {
    var IR = global.IconesReais, k = IR && IR.doComando ? IR.doComando(nome, id) : "";
    if (!k || _realFalta[k] || (usadas && usadas[k])) return null;
    if (usadas) usadas[k] = 1;
    var im = el("img", "rv-real ix27");
    im.setAttribute("data-ic", nome); im.setAttribute("data-real", k); im.setAttribute("width", "32"); im.setAttribute("height", "32");
    im.alt = ""; im.draggable = false; im.decoding = "sync";
    im.onerror = function () {
      _realFalta[k] = 1;
      if (_realVolta) return;
      _realVolta = setTimeout(function () { _realVolta = null; Shell._fitaSig = null; try { Shell.pintarFita(); } catch (e) {} }, 60);
    };
    im.src = IR.url(k);
    return im;
  }
  function R() { return global.BimRibbon || null; }
  function D() { return global.BimDisciplinas || null; }
  function CMD() { return global.BimCmd || null; }

  var Shell = {
    _raiz: null,
    _palco: null,
    _opts: null,
    _focoTravado: "",      /* ver travarFoco */
    _estado: { docs: [{ id: "3d", nome: "{3D}", ativo: true }], selecao: null, arvore: null, props: null },

    /* ---------------------------------------------------------------
     * montar(container, opts)
     * opts = {
     *   arquivo: "Obra Murumbir",          // vai no alto da janela
     *   tema: "claro" | "escuro",
     *   onPalco: function(divDoPalco) {},  // aqui o bim.js monta o viewer
     *   onComando: function(id, res) {},   // depois de cada comando
     *   onVista: function(id, ligado) {},  // barra de controle da vista
     *   onNo: function(no) {}              // clique no Navegador
     * }
     * --------------------------------------------------------------- */
    montar: function (container, opts) {
      if (!container) return null;
      /* Só existe UMA casca. Montar outra sem enterrar a anterior deixava a
         primeira viva no DOM, respondendo a clique e recebendo eventos de
         teclado, enquanto pintarProps/pintarFita já mexiam só na nova. */
      if (this._raiz && this._raiz !== container) {
        var velha = this._raiz;
        this.desmontar();
        /* mas não arranca a velha se o container novo mora DENTRO dela — isso
           levaria junto o canvas do 3D, que vive no palco. */
        var dentro = velha.contains && velha.contains(container);
        if (!dentro && velha.parentNode) velha.parentNode.removeChild(velha);
      }
      this._opts = opts = opts || {};
      var self = this;

      var raiz = el("div", "bim-revit");
      raiz.id = "bimpd";   /* ⚠ o css/bim-padrao.css se prende a este id: a camada do padrão vence as anteriores sem precisar de !important */
      raiz.setAttribute("data-rv-tema", opts.tema === "escuro" ? "escuro" : "claro");
      raiz.setAttribute("data-rv-desenho", this.temaDesenho());
      this._raiz = raiz;

      raiz.appendChild(this._titulo(opts));
      raiz.appendChild(this._abas());
      raiz.appendChild(el("div", "rv-fita"));   /* a barra de opções da ferramenta (js/bimbarraopcoes.js) mora DENTRO dela: a pintura preserva esse nó */

      var corpo = el("div", "rv-corpo");
      /* PAINÉIS ENCAIXÁVEIS (25/10/2026, js/bimdoca.js + js/bimdocaui.js): o corpo tem quatro ZONAS
         (esquerda, direita, embaixo, em cima) em volta do 3D, uma faixa fina por zona para os painéis
         RECOLHIDOS, uma alça de tamanho por zona e uma camada de janelas SOLTAS. Quem preenche as
         zonas é o BimDocaUI — os painéis (Propriedades, Navegador, Ferramentas) são nós que ele MOVE.
         As classes de sempre ficam: .rv-lateral (zona esquerda), .rv-lat-aba (faixa da esquerda),
         .rv-alca-lat / .rv-alca-dir (alças), .rv-split-h (divisória), .rv-direita (painel Ferramentas). */
      var Z = {}, B = {}, AL = {};
      ["esq", "dir", "base", "topo"].forEach(function (z) {
        var zn = el("div", "rv-zona rv-zona-" + z + (z === "esq" ? " rv-lateral" : ""));
        zn.setAttribute("data-z", z); zn.setAttribute("data-vazia", "1"); Z[z] = zn;
        var bd = el("div", "rv-borda rv-borda-" + z + (z === "esq" ? " rv-lat-aba" : ""));
        bd.setAttribute("data-z", z); bd.setAttribute("data-n", "0"); B[z] = bd;
        var al = el("div", "rv-alca rv-alca-" + z + (z === "esq" ? " rv-alca-lat" : z === "dir" ? " rv-alca-dir" : " rv-alca-h"));
        al.setAttribute("data-z", z); al.setAttribute("data-vazia", "1"); al.setAttribute("role", "separator"); al.tabIndex = 0;
        al.setAttribute("aria-orientation", z === "esq" || z === "dir" ? "vertical" : "horizontal");
        al.title = z === "esq" || z === "dir" ? "Arraste para alargar ou estreitar o painel (setas do teclado também)" : "Arraste para mudar a altura do painel (setas do teclado também)";
        AL[z] = al;
      });
      var pns = this._lateral();           /* { props, nav } */
      var dir = el("div", "rv-direita rv-doca rv-ferr");
      this._direita = dir;
      var rvst = el("div", "rv-doca rv-revest");   /* REVESTIMENTOS (24/12/2026, js/bimrevestui.js): as texturas em bolas; quem enche é o painelRevest() */
      this._revest = rvst;
      var guarda = el("div", "rv-guarda");
      guarda.setAttribute("aria-hidden", "true");
      guarda.appendChild(pns.props); guarda.appendChild(pns.nav); guarda.appendChild(dir); guarda.appendChild(rvst);
      var flutEl = el("div", "rv-flut");

      var centro = el("div", "rv-centro");
      var area = el("div", "rv-area");
      area.appendChild(this._docs());
      var palco = el("div", "rv-palco");
      this._palco = palco;
      /* SELO DA DISCIPLINA (09/10/2026): "NativBIM · Hidráulica & Sanitária"
         no canto da vista, na cor da disciplina — sai no print da tela. É da
         TELA: prancha, PDF e DXF são desenhados do modelo e não o levam. */
      var selo = el("div", "rv-disc-selo");
      selo.setAttribute("aria-hidden", "true");
      palco.appendChild(selo);
      area.appendChild(palco);
      area.appendChild(this._vistabar());
      centro.appendChild(B.topo); centro.appendChild(Z.topo); centro.appendChild(AL.topo);
      centro.appendChild(area);
      centro.appendChild(AL.base); centro.appendChild(Z.base); centro.appendChild(B.base);
      corpo.appendChild(B.esq); corpo.appendChild(Z.esq); corpo.appendChild(AL.esq);
      /* CAIXA DE FERRAMENTAS (16/12/2026, js/bimcaixa.js + js/bimcaixaui.js): a faixa de 40 px entre Propriedades e a vista.
         Mora no corpo, logo antes do centro: os painéis encaixáveis medem o centro, e a faixa encolhe a vista sem cobri-la. */
      try { if (global.BimCaixaUI && global.BimCaixa) corpo.appendChild(global.BimCaixaUI.montar()); } catch (eCx) {}
      corpo.appendChild(centro);
      corpo.appendChild(AL.dir); corpo.appendChild(Z.dir); corpo.appendChild(B.dir);
      corpo.appendChild(flutEl);
      corpo.appendChild(guarda);
      raiz.appendChild(corpo);
      this._zonas = Z;

      raiz.appendChild(this._status());

      /* o tamanho da interface (letras e botões) é lembrado à parte — nunca mexe no 3D */
      try {
        var ui = +localStorage.getItem("orcapro:bim:escala-ui"); if (ui >= 0.7 && ui <= 1.3) raiz.style.setProperty("--rv-ui", String(ui));
      } catch (eL) {}
      /* pele do BIM na cara nova: "revit" = cinza clássico (Vista › Janelas › Estilo clássico) */
      try { if (localStorage.getItem("orcapro:bim:pele") === "revit") raiz.classList.add("bim-pele-revit"); } catch (eP) {}
      /* com disciplina escolhida, abre numa aba que tenha ferramenta DELA
         (e não na Arquitetura de sempre, que fora do civil só tem as comuns) */
      try {
        var dd0 = D(), r0 = R();
        if (dd0 && r0 && dd0.filtrando() && !dd0.temNaAba(r0.abaAtiva(), dd0.atual(), true, r0)) {
          var ai0 = dd0.abaInicial(dd0.atual(), r0); if (ai0) r0.irPara(ai0);
        }
      } catch (eD0) {}
      this._aplicarDisc();

      container.innerHTML = "";
      container.appendChild(raiz);

      /* os painéis encaixáveis — depois de a casca estar no documento (mede o corpo) */
      this._doca = null;
      if (global.BimDocaUI && global.BimDoca) {
        this._doca = global.BimDocaUI.montar(raiz, {
          zonas: Z, bordas: B, alcas: AL, corpo: corpo, centro: centro, flutEl: flutEl, guarda: guarda,
          paineis: { props: { el: pns.props }, nav: { el: pns.nav }, ferr: { el: dir },
            revest: { el: rvst, abrir: function () { self.painelRevest(true); }, fechar: function () { if (global.BimRevestUI) global.BimRevestUI.fechar(); else self.painelRevest(false); } } },
          usuario: function () { try { return (global.Auth && Auth._usuario && (Auth._usuario._usuarioId || Auth._usuario.uid || Auth._usuario.email)) || ""; } catch (e) { return ""; } },
          rotulo: function (id) {
            if (id === "ferr") { var t = document.getElementById("bim-drawer-tit"); return (t && t.textContent && t.textContent.trim()) || "Ferramentas"; }
            return "";
          },
          visivel: function (id) { return id === "ferr" ? raiz.getAttribute("data-rv-direita") === "1" : (id === "revest" ? raiz.getAttribute("data-rv-revest") === "1" : true); },
          largFerr: function () { return self._dirLarg || 0; },
          salvarLargFerr: function (px) {
            self._dirLarg = px;
            try { localStorage.setItem("orcapro:bim:direita-w:" + (self._dirChave || ""), String(px)); } catch (e) {}
          },
          status: function (t) { self.status(t); },
          foco: function () { self.alternarFoco(); },
          onLayout: function () { if (self._opts && typeof self._opts.onLayout === "function") self._opts.onLayout(); }
        });
      }

      this.pintarFita();
      this.pintarProps(null);
      this.pintarArvore(opts.arvore || null);

      /* teclado: Esc cancela, Enter repete */
      this._onKey = function (ev) {
        if (!self._raiz || !document.body.contains(self._raiz)) return;
        var alvo = ev.target || {};
        var digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName || "") || alvo.isContentEditable;
        if (digitando) return;
        /* ⚠ o foco sai ANTES de cancelar o comando: quem está no modo foco e
           aperta Esc quer voltar a ver a tela inteira. Cancelar a ferramenta
           junto tiraria as duas coisas de uma vez, e a pessoa não saberia
           qual das duas ela pediu. Um Esc, uma ação. */
        /* ⚠ `stopPropagation`, não só `return`. O `return` sai DESTE handler; o do
           viewer está pendurado no `window` (js/bim.js) e o `document` borbulha ANTES
           dele — os dois rodavam no mesmo Esc. Quem estava no modo foco com a trena
           no 1º ponto saia do foco E perdia a medição de uma vez. Parar a propagação
           aqui é o que faz valer o "um Esc, uma ação" que a nota acima promete. */
        /* foco TRAVADO (janela do 3D, ver `travarFoco`): o Esc não sai do
           foco — segue para cancelar a ferramenta, como fora do foco */
        /* F11 = MODO MODELAGEM (tela cheia do 3D, só a vista e o mini-acesso); Ctrl+F1 = fita só com as abas */
        if (ev.key === "F11" && !ev.ctrlKey && !ev.altKey && !ev.metaKey) { self.alternarFoco(); ev.preventDefault(); ev.stopPropagation(); return; }
        if (ev.key === "F1" && ev.ctrlKey && !ev.altKey && !ev.metaKey && self._doca) { self._doca.fitaRec(); ev.preventDefault(); return; }
        if (ev.key === "Escape" && !self._focoTravado && self.focoAtivo()) { self.alternarFoco(false); ev.preventDefault(); ev.stopPropagation(); return; }
        if (ev.key === "Escape") { var n = CMD() && CMD().cancelar(); if (n) { self.pintarFita(); ev.preventDefault(); } }
        /* janela de pergunta aberta: o Enter é do botão com foco (26/12/2026: ele repetia o último comando e o "Excluir" não confirmava) */
        else if (ev.key === "Enter" && !self._semRepetir && !(alvo.closest && alvo.closest(".modal-bg")) && !document.getElementById("modal-bg")) { var c = CMD(); if (c && c.ultimo()) { c.repetir(); self.pintarFita(); ev.preventDefault(); } }
        else if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && (ev.key === "z" || ev.key === "Z") && !ev.shiftKey) { self.executar("desfazer"); ev.preventDefault(); }
        else if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && (ev.key === "y" || ev.key === "Y" || ((ev.key === "z" || ev.key === "Z") && ev.shiftKey))) { self.executar("refazer"); ev.preventDefault(); }
        /* G = grade do chão (fita Vista › Exibir › Grade), sem Ctrl/Alt: o Ctrl+G do navegador fica livre */
        else if ((ev.key === "g" || ev.key === "G") && !ev.ctrlKey && !ev.altKey && !ev.metaKey && R() && R().comando("grade")) {
          /* ⚠ GR (eixo) e GP (criar grupo) começam com G: sem esperar a segunda letra, a grade do chão piscava a cada um desses atalhos (29/12/2026) */
          var gT = 0, gSolta = function () { clearTimeout(gT); global.removeEventListener("keydown", gSolta, true); };
          gT = setTimeout(function () { gSolta(); self.executar("grade"); }, 280); ev.preventDefault();
          global.addEventListener("keydown", gSolta, true);   /* na janela e na captura: o editor para a 2ª letra antes de ela chegar aqui */
        }
      };
      document.addEventListener("keydown", this._onKey);

      if (typeof opts.onPalco === "function") opts.onPalco(palco);
      return { raiz: raiz, palco: palco };
    },

    /* O que dizer quando o usuário clica num comando que ainda não existe.
       Cada um aponta o que já dá para fazer no lugar — a alternativa é o que
       importa, não o pedido de desculpas. */
    _ALTERNATIVA: {
      "exportar-ifc": "Por enquanto: \"Enviar ao Revit\" leva o orçamento e o avanço para o plugin dentro do Revit.",
      "porta": "Por enquanto: em \"Paginar alvenaria\" você lança o vão de porta e ele desconta o bloco fiada a fiada, com a verga.",
      "janela": "Por enquanto: em \"Paginar alvenaria\" o vão de janela sai com verga, contraverga e o desconto de área.",
      "cobertura": "Por enquanto: a cobertura entra pelo IFC importado.",
      "combinar": "Por enquanto: use \"Tipos de parede\" e escolha o mesmo tipo nos dois.",
      "plano-trabalho": "Por enquanto: a altura de referência vem do nível ativo, em Níveis.",
      "graute": "Por enquanto: \"Paginar alvenaria\" já posiciona a cinta, a verga e a contraverga em canaleta — falta só o m³ de graute e o kg de aço.",
      "aplicar-ambiente": "Por enquanto: escolha o tipo em \"Padrões prontos\" e ele vale para as paredes novas."
    },

    /* CARA NOVA (07/10/2026) — pele do BIM. `revit` true = cinza clássico;
       false = padrão novo (vidro). Os comandos e os painéis são os mesmos. */
    pele: function (revit) {
      if (revit != null) {
        try { localStorage.setItem("orcapro:bim:pele", revit ? "revit" : "nova"); } catch (e) {}
        if (this._raiz) this._raiz.classList.toggle("bim-pele-revit", !!revit);
      }
      return !!(this._raiz && this._raiz.classList.contains("bim-pele-revit"));
    },
    /* ENCAIXE (25/10/2026): o antigo "pegar o cabeçalho e soltar perto da outra borda" virou o
       arrastar de QUALQUER painel para qualquer borda (js/bimdocaui.js). Estas duas continuam
       existindo — a fita e as provas as chamam — e falam com o gerenciador. */
    /* lado da coluna Propriedades/Navegador: "esq" (padrão) ou "dir" */
    ladoLateral: function (lado) {
      if (this._doca) return this._doca.ladoLateral(lado);
      return "esq";
    },
    /* Organizar painéis: o layout padrão — tudo no lugar, no tamanho e à vista de novo. */
    organizarPaineis: function () {
      if (this._doca) { this._doca.restaurar(); this._dirLarg = 0; }
      return true;
    },
    /* o gerenciador de painéis (para a fita, o menu "Painéis" e as provas) */
    doca: function () { return this._doca || null; },

    _emBreve: function (c) {
      var rot = String(c.rotulo || "").split(String.fromCharCode(10)).join(" ");
      var alt = this._ALTERNATIVA[c.id] || "";
      var txt = "\"" + rot + "\" ainda não está pronto — está no roteiro." + (alt ? " " + alt : "");
      this.status(txt);
      if (typeof UI !== "undefined" && UI.toast) UI.toast(txt, "aviso");
    },

    desmontar: function () {
      if (this._onKey) { document.removeEventListener("keydown", this._onKey); this._onKey = null; }
      if (this._fecharDisc) { document.removeEventListener("pointerdown", this._fecharDisc, true); document.removeEventListener("keydown", this._fecharDisc, true); this._fecharDisc = null; }
      /* ⚠ `_btnSairFoco` TEM de morrer junto. `Shell` é singleton e o app remonta
         a casca a cada visita à aba BIM. Se a referência sobrevive, a guarda
         `if (novo && !this._btnSairFoco)` fica falsa para sempre e o botão de sair
         do foco aponta para uma raiz já descartada: da 2ª visita em diante o
         usuário entra em tela cheia e NÃO TEM COMO SAIR pelo botão. */
      this._raiz = null; this._palco = null; this._revest = null; this._btnSairFoco = null; this._focoMini = null;
      /* a faixa sai junto: o observador de largura solta a faixa velha e a próxima pintura refaz tudo (pintarFita, FLUIDEZ 04/12) */
      try { if (this._roFita) this._roFita.disconnect(); } catch (eRd) {}
      this._roFita = null; this._roFitaEl = null; this._fitaSig = null;
      try { if (this._doca && global.BimDocaUI) global.BimDocaUI.desmontar(); } catch (eDo) {}
      this._doca = null;
    },
    palco: function () { return this._palco; },
    raiz: function () { return this._raiz; },

    /* ---------------------------------------------------------- TÍTULO */
    /* BOTÕES DE JANELA (23/12/2026), no canto de sempre: tela cheia/restaurar e fechar o modelador. Fechar é o MESMO caminho do "OrçaPRO" (onSair), com a
       pergunta de salvar que já existe; no programa separado (?app=bim) não há onSair e quem fecha é o × da janela do sistema. Minimizar não entra:
       página de navegador não minimiza a janela do Windows, e botão que não faz nada é pior que botão nenhum. */
    _janela: function (opts) {
      var self = this, j = el("div", "rv-janela"), d = document;
      var b = el("button"); b.type = "button"; b.setAttribute("data-rv-jan", "cheia");
      function pintar() {
        var on = !!d.fullscreenElement || !!(self._raiz && self._raiz.getAttribute("data-rv-cheia") === "1"), t = on ? "Restaurar o tamanho da janela" : "Tela cheia";
        b.title = t; b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", on ? "true" : "false"); b.innerHTML = ico(on ? "restaurar" : "expandir", 16);
      }
      b.onclick = function () {
        /* a reserva (navegador que recusa a tela cheia: iframe, política do aparelho) é a tela cheia da própria casca, que só esconde o que está em volta */
        function reserva() { self.telaCheia(); pintar(); }
        if (self._raiz && self._raiz.getAttribute("data-rv-cheia") === "1") return reserva();
        try {
          if (d.fullscreenElement) { d.exitFullscreen(); return; }
          var pr = d.documentElement.requestFullscreen ? d.documentElement.requestFullscreen() : null;
          if (!pr) return reserva();
          if (pr.then) pr.then(null, reserva);
        } catch (e) { reserva(); }
      };
      /* a casca é remontada várias vezes na sessão: um ouvinte só, que pinta o botão da vez */
      this._pintarCheia = pintar;
      if (!this._ouveCheia) { this._ouveCheia = true; d.addEventListener("fullscreenchange", function () { if (self._pintarCheia) self._pintarCheia(); }); }
      pintar(); j.appendChild(b);
      if (typeof opts.onSair === "function") {
        var f = el("button"); f.type = "button"; f.setAttribute("data-rv-jan", "fechar"); f.title = "Fechar o modelador e voltar ao OrçaPRO"; f.setAttribute("aria-label", f.title);
        f.innerHTML = ico("fechar", 16); f.onclick = function () { opts.onSair(); };
        j.appendChild(f);
      }
      return j;
    },
    _titulo: function (opts) {
      var self = this;
      var t = el("div", "rv-titulo");
      /* o BIM abre como um programa à parte (tela inteira): esta é a porta de
         volta para o resto do OrçaPRO */
      /* A MARCA no canto (23/12/2026): o N do NativBIM onde todo modelador põe o ícone dele. É marca, não botão: quem volta ao OrçaPRO é o botão ao lado */
      if (typeof IconesBim !== "undefined" && IconesBim.marca) {
        var mk = el("span", "rv-marca"); mk.title = "NativBIM"; mk.innerHTML = IconesBim.marca(20);
        t.appendChild(mk);
      }
      if (typeof opts.onSair === "function") {
        var bSair = el("button", "rv-sair");
        bSair.type = "button"; bSair.title = "Voltar ao OrçaPRO (os módulos de orçamento, obras, financeiro…)";
        bSair.innerHTML = ico("voltar", 14) + "<span>OrçaPRO</span>";
        bSair.onclick = function () { opts.onSair(); };
        t.appendChild(bSair);
      }
      var qat = el("div", "rv-qat");
      [
        { id: "salvar-modelo", ico: "salvar", dica: "Salvar no projeto" },
        { id: "abrir-ifc", ico: "abrir", dica: "Abrir modelo IFC" },
        { id: "desfazer", ico: "voltar", dica: "Desfazer (Ctrl+Z)" },
        { id: "refazer", ico: "avancar", dica: "Refazer (Ctrl+Y)" },
        { id: "foto", ico: "camera", dica: "Foto da vista" }
      ].forEach(function (b) {
        var bt = el("button");
        bt.type = "button"; bt.title = b.dica; bt.setAttribute("aria-label", b.dica);
        /* a cara nova (css/visual.css) esconde os que repetem a fita, por este nome */
        bt.setAttribute("data-rv-qat", b.id);
        bt.innerHTML = ico(b.ico, 16, b.id);
        bt.onclick = function () { self.executar(b.id); };
        qat.appendChild(bt);
      });
      /* PRANCHAS À VISTA (09/10/2026: o dono não achava onde ficam as pranchas): botão com o nome,
         ao lado do Salvar/Desfazer — a cara nova esconde as ações da direita, esta fica. Quem monta
         passa onPranchas (js/gestao.js → painel das folhas do js/bimfolhaui.js) */
      if (typeof opts.onPranchas === "function") {
        var bp = el("button", "rv-tacao rv-qat-pranchas");
        bp.type = "button"; bp.id = "bim-btn-pranchas"; bp.setAttribute("data-rv-qat", "pranchas");
        bp.title = "Pranchas do projeto: abrir as folhas, Gerar pranchas (o jogo do modelo num clique, com o carimbo do escritório), nova folha e PDF em lote";
        bp.setAttribute("aria-label", "Pranchas");
        bp.innerHTML = ico("prancha", 14) + '<span class="rv-tacao-rot">Pranchas</span>';
        bp.onclick = function () { opts.onPranchas(); };
        qat.appendChild(bp);
      }
      /* NATIVBIM CENA à vista (23/10/2026): o módulo de apresentação ao vivo, ao lado de Pranchas */
      if (typeof opts.onCena === "function") {
        var bc = el("button", "rv-tacao rv-qat-cena");
        bc.type = "button"; bc.id = "bim-btn-cena"; bc.setAttribute("data-rv-qat", "cena");
        bc.title = "NativBIM Cena: apresente o projeto ao vivo — arraste móveis e árvores, troque materiais, escolha hora e estação, ligue as luzes, salve câmeras e exporte a imagem";
        bc.setAttribute("aria-label", "NativBIM Cena");
        bc.innerHTML = ico("apresentar", 14) + '<span class="rv-tacao-rot">NativBIM Cena</span>';
        bc.onclick = function () { opts.onCena(); };
        qat.appendChild(bc);
      }
      /* PRANCHA VIVA À VISTA (23/10/2026, "deixa de fácil acesso"): ao lado de Pranchas — a folha que abre o 3D no ponto
         tocado. Sem a licença o próprio comando mostra a oferta (a trava é na função) */
      if (typeof opts.onPranchaViva === "function") {
        var bpv = el("button", "rv-tacao rv-qat-pranchas rv-qat-pviva");
        bpv.type = "button"; bpv.id = "bim-btn-pviva"; bpv.setAttribute("data-rv-qat", "pranchaviva");
        bpv.title = "Prancha Viva: toque num ponto da prancha e o 3D abre ali — corte na cota, disciplinas, medir, a peça com o orçamento; e o link para o celular";
        bpv.setAttribute("aria-label", "Prancha Viva");
        bpv.innerHTML = ico("prancha", 14, "pranchaviva") + '<span class="rv-tacao-rot">Prancha Viva</span>';
        bpv.onclick = function () { opts.onPranchaViva(); };
        qat.appendChild(bpv);
      }
      t.appendChild(qat);

      var nome = el("div", "rv-titulo-nome");
      /* a obra é escolhida AQUI (o cabeçalho da página some no modo programa):
         o <select> fala pela delegação do app (data-gacao + change) */
      if (opts.obras && opts.obras.length) {
        var sel = el("select", "rv-obra");
        sel.setAttribute("data-gacao", "bim-troca-obra");
        sel.title = "Obra (o cronograma 4D e o que fica guardado no BIM são dela)";
        var o0 = el("option", null, "— sem obra (sequência padrão) —"); o0.value = ""; sel.appendChild(o0);
        opts.obras.forEach(function (o) { var op = el("option", null, o.nome); op.value = o.id; if (o.id === opts.obraSel) op.selected = true; sel.appendChild(op); });
        nome.appendChild(sel);
        nome.appendChild(el("span", "rv-titulo-app", "— NativBIM"));
      } else {
        nome.textContent = (opts.arquivo ? opts.arquivo + " — " : "") + "NativBIM";
      }
      t.appendChild(nome);

      var dir = el("div", "rv-qat");
      /* AS AÇÕES DA PÁGINA MORAM AQUI (Reunião, Maximizar, 3D em outra janela,
         Revit, orçamento, quantitativo, QR). Eram duas linhas de botões ACIMA da
         janela do BIM, que roubavam altura do 3D. Vêm prontas de quem monta
         (opts.acoes) com o `data-gacao` de sempre: o clique segue pela delegação
         do app (App.onClick), os ids ficam (as e2e e o contador da Reunião os
         procuram) — só muda o lugar. */
      if (opts.acoes && opts.acoes.length) {
        var ac = el("div", "rv-titulo-acoes");
        opts.acoes.forEach(function (a) {
          var b = el("button", "rv-tacao" + (a.primario ? " rv-tacao-pri" : ""));
          b.type = "button";
          if (a.id) b.id = a.id;
          if (a.gacao) b.setAttribute("data-gacao", a.gacao);
          b.title = a.dica || a.rotulo || "";
          b.setAttribute("aria-label", a.rotulo || a.dica || "");
          /* no botão de fundo cheio o ícone é o de uma cor só (a do texto): o colorido some sobre o azul */
          b.innerHTML = (a.primario && typeof Icones !== "undefined" ? Icones.get(a.ico || "quadrado", 16) : ico(a.ico || "quadrado", 14)) + '<span class="rv-tacao-rot">' + esc(a.rotulo || "") + "</span>";
          ac.appendChild(b);
        });
        dir.appendChild(ac);
      }
      /* PAINÉIS: mostrar/recolher cada painel, layouts prontos (Modelar, Documentar, Instalações, Modelagem ampla),
         fita só com as abas, modo modelagem e "Restaurar layout padrão" */
      var bPn = el("button", "rv-qat-paineis");
      bPn.type = "button"; bPn.setAttribute("data-rv-qat", "paineis"); bPn.title = "Painéis e layouts: arraste qualquer painel pela barra de título para encaixar onde quiser, ou recolha";
      bPn.setAttribute("aria-label", "Painéis e layouts"); bPn.setAttribute("aria-haspopup", "menu");
      bPn.innerHTML = ico("camadas", 15);
      bPn.onclick = function () { self.menuPaineis(bPn); };
      dir.appendChild(bPn);
      var bTema = el("button");
      bTema.type = "button"; bTema.title = "Alternar tema claro/escuro"; bTema.className = "rv-bt-tema";
      bTema.innerHTML = ico("tema", 15);
      bTema.onclick = function () { self.trocarTema(); };
      dir.appendChild(bTema);
      t.appendChild(dir);
      t.appendChild(this._janela(opts));
      return t;
    },

    /* ------------------------------------------------------------ ABAS */
    _abas: function () {
      var self = this, r = R();
      var d = el("div", "rv-abas");
      d.setAttribute("role", "tablist");
      if (!r) return d;
      /* ⚠ as abas rolam NUMA lista própria; os botões rápidos e o da fita ficam FIXOS à direita.
         Antes tudo rolava junto e, em 1366 px, "Arquivo da obra / Órbita / Voo / Enquadrar / Ultra"
         ficavam fora da tela (achado da crítica de 25/10/2026) */
      var lista = el("div", "rv-abas-lista");
      this._listaAbas(r).forEach(function (a) { lista.appendChild(self._botaoAba(a)); });
      d.appendChild(lista);
      this._assinAbas = this._assinaturaAbas(this._listaAbas(r));
      /* o SELETOR DE DISCIPLINA (js/bimdisciplinas.js) fica à DIREITA das abas (29/12/2026, pedido 263): a fileira começa na aba Arquivo, no canto, onde a mão já procura */
      if (D()) d.appendChild(this._seletorDisc());
      /* a FITA recolhe: só as abas; clicar numa aba abre por cima do 3D (Ctrl+F1 também) */
      var pin = el("button", "rv-fita-pin");
      pin.type = "button"; pin.setAttribute("aria-label", "Recolher a fita"); pin.setAttribute("aria-pressed", "false");
      pin.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
      pin.title = "Recolher a fita (só as abas; clique numa aba para abrir por cima do 3D) — Ctrl+F1";
      d.appendChild(pin);
      d.appendChild(this._rapidos());
      return d;
    },
    /* O MENU "Mais" DA BARRA DE BAIXO: os grupos que os módulos penduram na barra (Reforma, Portas, Twinmotion) moram num menu só.
       São os MESMOS nós (os módulos seguem ligando/desligando `hidden` e o estado deles): o botão some quando nenhum está à mostra,
       e o menu abre PARA CIMA, flutuando sobre a vista, fecha com Esc, clique fora ou ao escolher. */
    _menuMaisBarra: function (itens, el) {
      var wrap = el("span", "rv-vb-mais"), bt = el("button", "rv-vb rv-vb-mais-bt"), menu = el("div", "rv-vb-mais-menu");
      bt.type = "button"; bt.setAttribute("data-rv-vb", "mais"); bt.setAttribute("aria-haspopup", "menu"); bt.setAttribute("aria-expanded", "false");
      bt.title = "Mais: abrir e fechar portas, apresentar a reforma, sincronizar com o Twinmotion";
      bt.innerHTML = ico("mais", 14) + "<span>Mais</span><span class=\"rv-cmd-seta\" aria-hidden=\"true\">▾</span>";
      menu.setAttribute("role", "menu"); menu.hidden = true;
      itens.forEach(function (i) { menu.appendChild(i); });
      wrap.appendChild(bt); wrap.appendChild(menu);
      function algum() { return itens.some(function (i) { return !i.hidden; }); }
      /* ⚠ LAÇO INFINITO (15/11/2026, numa conta de cliente o BIM ficava parado em "Abrindo o BIM..."): o observador abaixo vigia o atributo
         hidden do PRÓPRIO menu; sinc → fechar gravava menu.hidden = true (dispara o observador mesmo sem mudar) → sinc → fechar… Em microtarefa,
         a página nunca mais redesenhava. Acontecia quando nenhum item do "Mais" estava à mostra. Só gravar quando MUDA; o observador ignora o menu. */
      function sinc() { var h = !algum(); if (wrap.hidden !== h) wrap.hidden = h; if (h && !menu.hidden) fechar(); }
      function fechar() { if (!menu.hidden) menu.hidden = true; if (bt.getAttribute("aria-expanded") !== "false") bt.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", fora, true); document.removeEventListener("keydown", tecla, true); global.removeEventListener("resize", fechar); }
      function fora(ev) { if (!wrap.contains(ev.target)) fechar(); }
      function visiveis() { return [].filter.call(menu.querySelectorAll("button"), function (b) { return !b.disabled && b.getClientRects().length > 0; }); }
      function tecla(ev) {
        if (ev.key === "Escape") { fechar(); try { bt.focus(); } catch (e) {} return; }
        /* setas, Home e End andam pelos itens do menu */
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp" || ev.key === "Home" || ev.key === "End") {
          var l = visiveis(); if (!l.length) return;
          var k = l.indexOf(document.activeElement), n = l.length;
          var alvo = ev.key === "Home" ? 0 : ev.key === "End" ? n - 1 : ev.key === "ArrowDown" ? (k + 1) % n : (k <= 0 ? n - 1 : k - 1);
          try { l[alvo].focus(); } catch (e2) {}
          ev.preventDefault();
        }
      }
      bt.onclick = function () {
        if (!menu.hidden) { fechar(); return; }
        menu.hidden = false; bt.setAttribute("aria-expanded", "true");
        /* itens do menu para o leitor de tela (os botões são dos módulos; o papel se põe aqui) */
        [].forEach.call(menu.querySelectorAll("button"), function (b) { b.setAttribute("role", "menuitem"); });
        [].forEach.call(menu.children, function (g) { g.setAttribute("role", "group"); });
        /* fixa na tela (a barra corta o que passa dela): logo acima do botão, alinhada à esquerda dele; a escala da interface (zoom) é compensada */
        var z = Shell._zoomDe(bt), rb = bt.getBoundingClientRect(), Hh = global.innerHeight || document.documentElement.clientHeight;
        menu.style.position = "fixed"; menu.style.left = (Math.max(8, Math.round(rb.left)) / z) + "px"; menu.style.bottom = (Math.round(Hh - rb.top + 4) / z) + "px"; menu.style.top = "auto";
        /* tela estreita: o menu nunca passa da borda direita nem da esquerda */
        var mr = menu.getBoundingClientRect(), Ww = global.innerWidth || document.documentElement.clientWidth;
        if (mr.right > Ww - 8) menu.style.left = (Math.max(8, Math.round(rb.left - (mr.right - (Ww - 8)))) / z) + "px";
        document.addEventListener("pointerdown", fora, true); document.addEventListener("keydown", tecla, true); global.addEventListener("resize", fechar);
        var p1 = visiveis()[0]; if (p1) { try { p1.focus(); } catch (e3) {} }
      };
      /* escolher um comando do menu fecha (o clique chega ao botão primeiro) */
      menu.addEventListener("click", function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest("button") : null; if (b && b.getAttribute("data-pt") !== "modo") setTimeout(fechar, 0); });
      try { if (global.MutationObserver) new global.MutationObserver(function (lista) { if (lista.some(function (m) { return m.target !== menu; })) sinc(); }).observe(menu, { attributes: true, subtree: true, attributeFilter: ["hidden"] }); } catch (eMo) {}
      sinc();
      return wrap;
    },
    _ABA_CURTA: { "Metálica & Mecânica": "Metálica", "Carpintaria & Marcenaria": "Marcenaria", "Modelar volume": "Volume", "Massa e terreno": "Terreno", "Instalações hidrossanitárias": "Hidrossanitário" },
    _listaAbas: function (r) { return r.abasVisiveis ? r.abasVisiveis() : r.abas(); },
    _assinaturaAbas: function (lista) { return lista.map(function (a) { return a.id + "=" + a.rotulo; }).join("|"); },
    _pontoAba: function (id) { var dd = D(); return dd && dd.pontoAba ? dd.pontoAba(id) : ""; },
    /* a disciplina de uma vista aberta (o mesmo ponto do Navegador, pela disciplina GRAVADA: a efetiva vira Coordenação quando a fita está
       em Completo e o ponto sumia da ficha com a planta aberta); o {3D}, a folha e a tabela servem a todas e não têm */
    _pontoDoc: function (id) {
      try {
        var dd = D(), M = global.BimModeloVista, V = global.BimVistasDisc, est = M && M.estado ? M.estado() : null; id = String(id || "");
        if (!dd || !dd.pontoVista || !est || !/^(d2|pl)/.test(id)) return "";
        var v = est.vistas[id];
        return dd.pontoVista(v ? { kit: V ? V.kitDaVista(id, v) : "", tipo: v.tipo, disciplina: v.disciplina } : { disciplina: "arquitetura" });
      } catch (e) { return ""; }
    },
    _botaoAba: function (a) {
      var self = this, r = R();
      /* 18 abas numa linha só a 1366 px: os nomes compridos viram curtos NA ABA (a dica e o leitor de tela têm o nome inteiro) */
      var curto = Shell._ABA_CURTA[a.rotulo];
      var b = el("button", "rv-aba" + (a.id === "arquivo" ? " rv-aba-arquivo" : ""), curto || a.rotulo);
      if (curto) { b.title = a.rotulo; b.setAttribute("aria-label", a.rotulo); }
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("data-rv-aba", a.id);
      var pt = this._pontoAba(a.id); if (pt) b.setAttribute("data-nb-disc", pt);   /* o ponto de cor da disciplina na aba */
      b.setAttribute("aria-selected", a.id === r.abaAtiva() ? "true" : "false");
      b.onclick = function () {
        try { if (global.BimFita && global.BimFita.abaManual) global.BimFita.abaManual(); } catch (eAm) {}   /* trocou à mão: ao largar a ferramenta a fita não volta sozinha */
        r.irPara(a.id);
        try { if (global.BimInstUI && global.BimInstUI.aoTrocarAba) global.BimInstUI.aoTrocarAba(a.id); } catch (eVI) {}   /* VISTA INSTALAÇÕES liga/desliga com a aba */
        self._raiz.querySelectorAll("[data-rv-aba]").forEach(function (x) {
          x.setAttribute("aria-selected", x.getAttribute("data-rv-aba") === a.id ? "true" : "false");
        });
        self.pintarFita();
      };
      return b;
    },
    /* As abas acompanham a disciplina (e as que os módulos acrescentam depois
       de montar): se a lista mudou, troca só os botões das abas — o seletor e
       os botões rápidos ficam. A aba ativa que sumiu cede lugar à aba de
       entrada da disciplina. */
    _sincAbas: function () {
      var self = this, r = R();
      if (!this._raiz || !r) return;
      var barra = this._raiz.querySelector(".rv-abas-lista") || this._raiz.querySelector(".rv-abas");
      if (!barra) return;
      var lista = this._listaAbas(r);
      if (lista.length && !lista.some(function (a) { return a.id === r.abaAtiva(); })) {
        var dd = D(), alvo = dd ? dd.abaInicial(dd.atual(), r) : null;
        r.irPara(alvo || lista[0].id);
      }
      var assin = this._assinaturaAbas(lista);
      if (assin === this._assinAbas) {
        barra.querySelectorAll("[data-rv-aba]").forEach(function (x) { x.setAttribute("aria-selected", x.getAttribute("data-rv-aba") === r.abaAtiva() ? "true" : "false"); });
        return;
      }
      this._assinAbas = assin;
      barra.querySelectorAll("[data-rv-aba]").forEach(function (x) { x.parentNode.removeChild(x); });
      lista.forEach(function (a) { barra.appendChild(self._botaoAba(a)); });
    },

    /* --------------------------------------------- SELETOR DE DISCIPLINA
     * Botão com a cor e o nome da disciplina; o menu lista todas, com o
     * cadeado nas que não foram compradas (o clique nelas abre a oferta). */
    _seletorDisc: function () {
      var self = this, b = el("button", "rv-disc-sel");
      b.type = "button";
      b.setAttribute("data-rv-disc-sel", "1");
      b.setAttribute("aria-haspopup", "menu");
      b.setAttribute("aria-expanded", "false");
      b.innerHTML = '<span class="rv-disc-ponto" aria-hidden="true"></span><span class="rv-disc-nome"></span><span class="rv-disc-seta" aria-hidden="true">▾</span>';
      b.onclick = function (ev) { if (ev) ev.stopPropagation(); self.menuDisciplina(); };
      return b;
    },
    menuDisciplina: function (abrir) {
      var self = this, dd = D(), raiz = this._raiz;
      if (!raiz || !dd) return false;
      var velho = raiz.querySelector(".rv-disc-menu"), sel = raiz.querySelector("[data-rv-disc-sel]");
      if (velho || abrir === false) {
        if (velho) velho.parentNode.removeChild(velho);
        if (sel) sel.setAttribute("aria-expanded", "false");
        if (this._fecharDisc) { document.removeEventListener("pointerdown", this._fecharDisc, true); document.removeEventListener("keydown", this._fecharDisc, true); this._fecharDisc = null; }
        if (velho || abrir === false) return false;
      }
      var atual = dd.atual(), m = el("div", "rv-disc-menu");
      m.setAttribute("role", "menu");
      m.setAttribute("aria-label", "Disciplina da modelagem");
      dd.lista().forEach(function (d) {
        if (dd.oculta && dd.oculta(d.id)) return;   /* "Mostrar só o que comprei" (js/testemoduloui.js) */
        var tr = dd.trancada(d.id);
        var o = el("button", "rv-disc-op");
        o.type = "button";
        o.setAttribute("role", "menuitemradio");
        o.setAttribute("aria-checked", d.id === atual ? "true" : "false");
        o.setAttribute("data-rv-disc-op", d.id);
        if (tr) o.setAttribute("data-rv-disc-trancada", "1");
        o.title = tr ? "Disponível no NativBIM " + d.nome : d.descricao;
        o.innerHTML = '<span class="rv-disc-ponto" aria-hidden="true" style="background:' + esc(d.cor) + '"></span>' +
          '<span class="rv-disc-op-nome">' + esc(d.nome) + "</span>" +
          (tr ? '<span class="rv-disc-cadeado" aria-label="trancada">' + ico("cadeado", 13) + "</span>" : "");
        o.onclick = function () { self.menuDisciplina(false); self.escolherDisciplina(d.id); };
        m.appendChild(o);
      });
      raiz.appendChild(m);
      if (sel) {
        var rr = raiz.getBoundingClientRect(), rs = sel.getBoundingClientRect();
        m.style.left = Math.max(4, Math.min(rs.left - rr.left, rr.width - m.offsetWidth - 6)) + "px";   /* o seletor mora à direita: o menu não passa da borda da tela */
        m.style.top = (rs.bottom - rr.top + 2) + "px";
        sel.setAttribute("aria-expanded", "true");
      }
      var marcado = m.querySelector('[aria-checked="true"]') || m.querySelector("button");
      try { if (marcado) marcado.focus(); } catch (eF) {}
      this._fecharDisc = function (ev) {
        if (ev.type === "keydown") {
          if (ev.key === "Escape") { ev.stopPropagation(); ev.preventDefault(); self.menuDisciplina(false); try { if (sel) sel.focus(); } catch (e) {} }
          else if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
            var ops = [].slice.call(m.querySelectorAll("button")), i = ops.indexOf(document.activeElement);
            var j = ev.key === "ArrowDown" ? (i + 1) % ops.length : (i - 1 + ops.length) % ops.length;
            if (ops[j]) ops[j].focus(); ev.preventDefault();
          }
          return;
        }
        if (!m.contains(ev.target) && !(sel && sel.contains(ev.target))) self.menuDisciplina(false);
      };
      document.addEventListener("pointerdown", this._fecharDisc, true);
      document.addEventListener("keydown", this._fecharDisc, true);
      return true;
    },
    /* troca a disciplina: a fita mostra só o que é dela + os comuns, a cor
       muda, e abre a aba de entrada da disciplina. Trancada → a oferta. */
    escolherDisciplina: function (id) {
      var dd = D(), r = R();
      if (!dd) return { ok: false, motivo: "sem disciplinas" };
      var res = dd.escolher(id);
      if (!res.ok) {
        if (res.trancada) {
          var M = global.Modela;
          /* a Marmoraria é módulo à parte: a oferta é a dela (js/marmorariaui.js), não a do Modela por disciplina */
          if (id === "marmoraria" && global.MarmorariaUI && global.MarmModulo) { try { MarmorariaUI.oferta(MarmModulo.guarda("disciplina")); } catch (eM) {} }
          else if (M && typeof M.oferta === "function") { try { M.oferta(id); } catch (e) {} }
          else { this.status(res.motivo); try { if (global.UI && UI.toast) UI.toast(res.motivo, "aviso"); } catch (e2) {} }
        }
        return res;
      }
      if (r && res.mudou) {
        var alvo = dd.abaInicial(id, r);
        if (alvo) r.irPara(alvo);
      }
      this._aplicarDisc();
      this.pintarFita();
      /* DISCIPLINA DA VISTA (16/11/2026): a escolha da fita grava no campo "Disciplina" da vista ativa (o campo e a fita são um só) */
      try { if (global.BimFocoUI && global.BimFocoUI.daFita) global.BimFocoUI.daFita(id); } catch (eVD) {}
      /* A DISCIPLINA ATIVA TAMBÉM É O FOCO DO 3D (js/bimfocoui.js): as outras ficam esmaecidas e sem clique; Coordenação = tudo normal */
      var fr = ""; try { fr = global.BimFocoUI ? global.BimFocoUI.frase() : ""; } catch (eFr) {}
      this.status("Disciplina: " + dd.get(id).nome + (id === dd.PADRAO ? " — a fita inteira." : " — só as ferramentas dela e as comuns.") + (fr ? " " + fr : ""));
      return res;
    },
    disciplina: function () { var dd = D(); return dd ? dd.atual() : "completo"; },
    /* a cor da disciplina na casca: variáveis --rv-disc* na raiz (o CSS pinta
       a faixa do título, a aba Arquivo, a aba ativa, o foco e o selo) */
    _aplicarDisc: function () {
      var raiz = this._raiz, dd = D();
      if (!raiz || !dd) return;
      var id = dd.atual(), tema = raiz.getAttribute("data-rv-tema") === "escuro" ? "escuro" : "claro";
      var c = dd.cores(id, tema), s = dd.selo(id), reg = dd.get(id);
      raiz.setAttribute("data-rv-disc", id);
      if (id !== dd.PADRAO) raiz.setAttribute("data-rv-disc-on", "1"); else raiz.removeAttribute("data-rv-disc-on");
      raiz.style.setProperty("--rv-disc", c.cor);
      raiz.style.setProperty("--rv-disc-texto", c.texto);
      raiz.style.setProperty("--rv-disc-acento", c.acento);
      var sel = raiz.querySelector("[data-rv-disc-sel]");
      if (sel) {
        var nm = sel.querySelector(".rv-disc-nome");
        if (nm) nm.textContent = reg.curto;
        sel.title = "Disciplina: " + reg.nome + " — trocar (a fita mostra só as ferramentas da disciplina e as comuns)";
        sel.setAttribute("aria-label", "Disciplina: " + reg.nome);
      }
      var selo = raiz.querySelector(".rv-disc-selo");
      if (selo) { selo.textContent = s.texto; selo.setAttribute("data-rv-disc-selo", id); }
      try { if (global.BimFocoUI) global.BimFocoUI.sincronizar(); } catch (eFoco) {}
      try { if (global.BimCaixaUI) global.BimCaixaUI.sincronizar(); } catch (eCx) {}   /* o grupo da disciplina da caixa troca junto */   /* o foco do 3D segue a disciplina (na montagem e a cada troca) */
    },

    /* ------------------------------------------------- BOTÕES RÁPIDOS
     * À direita das abas, o que se usa o tempo todo e morava FLUTUANDO em cima
     * do 3D (+ IFC, órbita/voo, enquadrar, ultra) — agora com o arquivo da obra.
     * São comandos da fita: passam por `executar` e herdam disponibilidade e
     * estado (aceso/apagado) do BimRibbon, repintados junto com a fita. */
    _RAPIDOS: [
      { id: "abrir-ifc", rot: "+ IFC", ico: "abrir", pri: true },
      { id: "arquivo-obra", rot: "Arquivo da obra", ico: "pasta" },
      { sep: true },
      { id: "orbita", rot: "Órbita", ico: "ciclo" },
      { id: "voo", rot: "Voo", ico: "voo" },
      { id: "home", rot: "Enquadrar", ico: "casa" },
      /* no tablet a fita é o que menos se vê: a mesa fica à mão */
      { id: "mesa", rot: "Mesa", ico: "cadeado" },
      { id: "ultra", rot: "Ultra", ico: "estrela" }
    ],
    _rapidos: function () {
      var self = this, d = el("div", "rv-abas-dir");
      this._RAPIDOS.forEach(function (q) {
        if (q.sep) { d.appendChild(el("span", "rv-rap-sep")); return; }
        var b = el("button", "rv-rap" + (q.pri ? " rv-rap-pri" : ""));
        b.type = "button";
        b.setAttribute("data-rv-rap", q.id);
        b.innerHTML = ico(q.ico, 14) + '<span class="rv-rap-rot">' + esc(q.rot) + "</span>";
        b.onclick = function () { self.executar(q.id); };
        d.appendChild(b);
      });
      return d;
    },
    _pintarRapidos: function () {
      var r = R();
      if (!this._raiz || !r) return;
      var noVoo = r.ativo("voo");
      this._raiz.querySelectorAll("[data-rv-rap]").forEach(function (b) {
        var id = b.getAttribute("data-rv-rap"), c = r.comando(id), d = r.disponibilidade(id);
        var rot = c ? String(c.rotulo || "").split("\n").join(" ") : id;
        b.disabled = !d.ok;
        b.title = d.ok ? ((c && c.dica) || rot) : (d.motivo || rot);
        /* órbita é o "não voo": aceso quando há modelo e o voo está desligado */
        var aceso = id === "orbita" ? (d.ok && !noVoo) : r.ativo(id);
        if (id === "orbita" || (c && c.tipo === "alterna")) b.setAttribute("aria-pressed", aceso ? "true" : "false");
      });
    },

    /* ------------------------------------------------------------ FITA */
    /* QUEM É GRANDE NA FAIXA (14/11/2026, pedido do Rogério: "ícone grande só nos comandos principais, os demais em pilha de 3 linhas").
       O mapa de comandos marca `grande` em quase tudo (cada autor achava o seu comando o principal) e a faixa de altura fixa não
       comporta isso. Regra de exibição (o comando e o mapa não mudam): painel de até 3 comandos mantém o que o mapa marcou; painel
       maior leva no máximo os 2 primeiros marcados como grandes e o resto vira pilha pequena (ícone 16 px, rótulo ao lado). */
    _tamanhos: function (cmds) {
      var n = cmds.length, out = [], k = 0, marcados = 0;
      cmds.forEach(function (c) { if (c.grande) marcados++; });
      cmds.forEach(function (c) {
        var g = !!c.grande;
        if (n > 3 && g) { g = k < 2; k++; }
        out.push(g);
      });
      /* painel só de pequenos, de 1 a 2 comandos: grande (um botão pequeno sozinho fica perdido na faixa) */
      if (n <= 2 && !marcados) out = cmds.map(function () { return true; });
      return out;
    },
    /* o rótulo em NO MÁXIMO 2 linhas (grande) ou 1 (pequeno): o que veio sem quebra é partido ao meio, no espaço mais central */
    _linhasRotulo: function (rotulo, grande) {
      var txt = String(rotulo == null ? "" : rotulo).replace(/\s+/g, " ").trim().replace(/- /g, "-");   /* o hifen de quebra de linha ("Guarda-" + "corpo") vira "Guarda-corpo" */
      txt = txt.replace("Planifi-cação", "Planificação").replace("Contra-ventamento", "Contraventamento");   /* hifen de quebra de linha, nao de palavra */
      var partes = String(rotulo == null ? "" : rotulo).split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
      if (!grande) return [txt];
      if (partes.length === 2 && partes[0].length <= 15 && partes[1].length <= 15) return partes;
      if (txt.length <= 11 || txt.indexOf(" ") < 0) return [txt];
      var pal = txt.split(" "), melhor = 1, pior = 1e9;
      for (var i = 1; i < pal.length; i++) {
        var a = pal.slice(0, i).join(" ").length, b = pal.slice(i).join(" ").length, m = Math.max(a, b);
        if (m < pior) { pior = m; melhor = i; }
      }
      return [pal.slice(0, melhor).join(" "), pal.slice(melhor).join(" ")];
    },
    pintarFita: function () {
      var self = this, r = R();
      if (!this._raiz || !r) return;
      var fita = this._raiz.querySelector(".rv-fita");
      if (!fita) return;
      /* ORGANIZAÇÃO (js/bimfita.js): a aba Modificar acompanha a seleção e a barra de acesso rápido repinta */
      try { if (global.BimFita && global.BimFita.antesDePintar) global.BimFita.antesDePintar(); } catch (eFx) {}
      try { if (global.BimBarraOpcoes && global.BimBarraOpcoes.lugar) global.BimBarraOpcoes.lugar(); } catch (eBo) {}
      this._sincAbas();
      /* o destaque dos ícones: a cor da disciplina da aba; na Modificar, o amarelo de editar (css/bim-icones.css) */
      var ptF = r.abaAtiva() === "modificar" ? "edit" : this._pontoAba(r.abaAtiva());
      if ((fita.getAttribute("data-nb-disc") || "") !== ptF) { if (ptF) fita.setAttribute("data-nb-disc", ptF); else fita.removeAttribute("data-nb-disc"); }
      if (global.BimGrafico) global.BimGrafico.marcarAba(this._raiz, global.BimFita && global.BimFita.abaBase ? global.BimFita.abaBase() : r.abaAtiva());   /* PADRÃO GRÁFICO: fora das abas de instalação, o tubo e o eletroduto ficam de fundo na planta */
      this._pintarRapidos();
      /* a caixa de ferramentas lê o MESMO estado da fita (ativo, disponível, disciplina): acende e apaga junto */
      try { if (global.BimCaixaUI) global.BimCaixaUI.sincronizar(); } catch (eCx) {}
      /* o botão Linhas de contorno acompanha o que está na cena (o BIM lembra a escolha por aparelho; o módulo do 3D carrega depois da fita) */
      try { if (global.BIM && global.BIM.linhasContorno && r.comando("contorno-linhas")) { var cOn = !!global.BIM.linhasContorno(); if (r.ativo("contorno-linhas") !== cOn) r.setAtivo("contorno-linhas", cOn); } } catch (eCt) {}
      var v = r.render();
      if (!v) {
        this._limparFita(fita); fita.__rvSig = null; this._fitaSig = null;
        if (this._abaDaFita !== r.abaAtiva()) { this._abaDaFita = r.abaAtiva(); try { fita.scrollLeft = 0; } catch (eSc0) {} }
        return;
      }
      /* FOLHA NA FRENTE (01/12): na aba Vista os painéis da folha (Composição, Desenho na folha, Exportar) vêm primeiro —
         antes eles ficavam no fim da faixa, escondidos em "Mais painéis", atrás de Explodir/Órbita/Modo de voo, que não valem na folha */
      try {
        var stVx = global.Gestao && global.Gestao._bimVxEst ? global.Gestao._bimVxEst() : null;
        /* 12/12/2026: a Vista foi dividida e os painéis da folha moram na aba Folhas — a regra vale nas duas */
        if ((r.abaAtiva() === "vista" || r.abaAtiva() === "folhas") && stVx && /^fl-/.test(String(stVx.ativa || ""))) {
          var PRIM = { "Folhas": 1, "Composição da folha": 1, "Desenho na folha": 2, "Exportar": 3 };
          var v2 = {}; for (var kv in v) if (Object.prototype.hasOwnProperty.call(v, kv)) v2[kv] = v[kv];
          v2.paineis = v.paineis.map(function (p, i) { return { p: p, i: i }; }).sort(function (x, y) { return ((PRIM[x.p.nome] || 99) - (PRIM[y.p.nome] || 99)) || (x.i - y.i); }).map(function (o) { return o.p; }); v = v2;
        }
      } catch (eFo) {}
      v = this._comSelecionar(v, r.abaAtiva());
      /* FLUIDEZ (04/12/2026): a faixa só se refaz quando o que ela MOSTRA mudou. A troca de vista pintava a faixa inteira 3×
         (o _bimVxLayout, as cores por categoria e o fim do _bimVxAtivar), cada vez com todos os botões e ícones e o "Mais painéis"
         medido de novo: 40–150 ms por troca (e2e-bim-troca-vista, perfil). A assinatura leva TUDO o que entra nos botões: o modelo
         da aba (rótulos, dicas, ativo, habilitado, motivo, itens dos menus, ordem dos painéis), as teclas das dicas, os atalhos de
         instalações (js/biminsttipos.js marcarFita), se os ícones já carregaram e as duas chaves do ajuste. A faixa é a mesma
         (fita.__rvSig): a casca remontada nasce sem a marca e se pinta. Sem assinatura (erro) pinta como sempre. */
      var sig = null;
      try { sig = this._fitaAssinatura(v); } catch (eSg) { sig = null; }
      if (sig && sig === this._fitaSig && fita.__rvSig === sig && fita.querySelector(".rv-painel")) {
        this._fitaPulos = (this._fitaPulos || 0) + 1;
        /* ⚠ o "Mais painéis" depende do que a assinatura não vê: a faixa à vista, a largura e a escala da interface (revisão
           04/12: a fita recolhida que abre por cima ao clicar na aba ativa, e o "Tamanho da interface", pintam com a MESMA
           assinatura — sem isto a faixa transbordava sem o "Mais"). Mudou desde o último ajuste → ajusta de novo. */
        try { if (fita.clientWidth !== this._fitaLarg || (fita.offsetParent !== null) !== this._fitaVis || this._zoomDe(fita) !== this._fitaZoom) this._ajustarFita(); } catch (eAj) {}
        return;
      }
      this._limparFita(fita);
      fita.__rvSig = null;
      /* ⚠ trocar de aba volta a rolagem da faixa ao início (03/11/2026): a Vista tem ~4.400 px e a rolagem da aba anterior escondia o primeiro painel */
      if (this._abaDaFita !== r.abaAtiva()) { this._abaDaFita = r.abaAtiva(); try { fita.scrollLeft = 0; } catch (eSc) {} }
      this._fitaPinturas = (this._fitaPinturas || 0) + 1;

      v.paineis.forEach(function (p) {
        var pn = el("div", "rv-painel");
        var corpo = el("div", "rv-painel-corpo");
        var col = null;
        var grandes = self._tamanhos(p.comandos), tam = null, colT = "", fotos = {};
        /* 29/12/2026 (pedido 263): quatro tamanhos — g (ícone 32 e nome embaixo), m (só o ícone, 24, em 2 fileiras), p (ícone 16 e nome ao lado,
           3 fileiras) e i (só o ícone, 16, 3 fileiras). Quem decide é o js/bimfita.js; sem ele vale a regra de sempre. */
        try { tam = global.BimFita && global.BimFita.tamanhos ? global.BimFita.tamanhos(r.abaAtiva(), p) : null; } catch (eTm) { tam = null; }
        if (tam && tam.some(function (t) { return t === "m" || t === "i"; })) pn.setAttribute("data-rv-grade", "1");
        if (global.BimFita && p.nome === global.BimFita.FIXO) pn.setAttribute("data-rv-fixo", "1");
        p.comandos.forEach(function (c, ci) {
          var tm = tam ? tam[ci] : (grandes[ci] ? "g" : "p"), gr = tm === "g";
          var b = el("button", "rv-cmd" + (gr ? "" : tm === "m" ? " rv-cmd-m" : " rv-cmd-sm" + (tm === "i" ? " rv-cmd-i" : "")));
          b.type = "button";
          b.setAttribute("data-rv-cmd", c.id);
          /* "em breve" NÃO fica disabled: o botão continua clicável e o clique
             conta o que já dá para fazer no lugar. Botão desabilitado com uma
             dica que manda clicar é convite a um clique impossível — e no
             celular a dica (title) nem aparece. Ele fica com CARA de
             indisponível, mas responde. */
          b.disabled = !c.habilitado && !c.emBreve;
          if (b.disabled && c.motivo) b.setAttribute("data-motivo", c.motivo);   /* o balão do clique (js/indisponivel.js) */
          if (c.emBreve) b.setAttribute("data-rv-embreve", "1");
          /* a dica diz o que faz E o atalho (BimFita.tecla: o das duas letras, o do teclado ou o do mouse) — a mesma regra do cartão rico */
          var tecDica = "";
          try { tecDica = global.BimFita && global.BimFita.tecla ? global.BimFita.tecla(c.id) : ""; } catch (eTec) { tecDica = ""; }
          b.title = (c.habilitado ? c.dica : (c.motivo || c.dica)) + (tecDica && String(c.dica || "").indexOf("(" + tecDica + ")") < 0 && String(c.dica || "").indexOf("atalho " + tecDica) < 0 ? " (atalho " + tecDica + ")" : "");
          /* o rótulo é cortado/dobrado na faixa; quem usa leitor de tela ouve o nome inteiro */
          b.setAttribute("aria-label", String(c.rotulo || "").split("\n").join(" "));
          if (c.tipo === "alterna") b.setAttribute("aria-pressed", c.ativo ? "true" : "false");

          var i = el("span", "rv-cmd-ico");
          var nmIc = (global.Icones && global.Icones.deComando) ? global.Icones.deComando(c.id, c.icone) : c.icone, foto = gr ? icoReal(nmIc, c.id, fotos) : null;
          if (foto) { i.className += " rv-ico-real"; i.appendChild(foto); }
          else i.innerHTML = ico(nmIc, gr ? 32 : tm === "m" ? 24 : 16, c.id);
          b.appendChild(i);

          var rot = el("span", "rv-cmd-rot");
          self._linhasRotulo(c.rotulo, gr).forEach(function (l) { rot.appendChild(el("span", null, l)); });
          /* a setinha do menu fica NA ÚLTIMA LINHA do rótulo (não numa linha só dela: era o que alongava o botão) */
          if (c.tipo === "menu") { var ult = rot.lastChild; if (ult) ult.appendChild(el("span", "rv-cmd-seta", "▾")); else rot.appendChild(el("span", "rv-cmd-seta", "▾")); }
          b.appendChild(rot);
          if (c.pro) b.appendChild(el("span", "rv-cmd-pro", "PRO"));

          b.onclick = function () {
            if (c.emBreve) { self._emBreve(c); return; }
            self.executar(c.id);
          };

          if (gr) {
            /* 11/12/2026 (especialista de interface): o grande NÃO fecha mais a pilha de pequenos. Antes, no painel Referência
               (Níveis · Nível atual · Eixo · Plano de trabalho), cada pequeno entre dois grandes virava uma coluna de UM item, com
               duas linhas vazias embaixo, e o "Eixo" parecia solto no meio. Agora o pequeno seguinte completa a pilha aberta. */
            corpo.appendChild(b);
          } else {
            /* pequenos empilham de três em três; os médios, de dois em dois */
            if (!col || colT !== tm || col.childNodes.length >= (tm === "m" ? 2 : 3)) { col = el("div", "rv-col" + (tm === "m" ? " rv-col-m" : "")); corpo.appendChild(col); colT = tm; }
            col.appendChild(b);
          }
        });
        pn.appendChild(corpo);
        pn.appendChild(el("div", "rv-painel-nome", String(p.nome).replace(/^Elétrica · /, "")));   /* na aba Elétrica o prefixo repetia o nome da aba */
        pn.setAttribute("data-ord", String(fita.children.length));   /* a ordem de origem: o "Mais" devolve os painéis ao lugar */
        fita.appendChild(pn);
      });
      fita.__rvSig = sig; this._fitaSig = sig;
      this._ajustarFita();
    },
    /* esvazia a faixa sem levar junto a barra de opções da ferramenta (js/bimbarraopcoes.js), que mora dentro dela com campo em uso e foco */
    _limparFita: function (fita) {
      [].slice.call(fita.childNodes).forEach(function (n) { if (!(n.classList && n.classList.contains("bbo"))) fita.removeChild(n); });
    },
    /* TODA aba começa pelo painel Selecionar com o Modificar grande, aceso enquanto nenhuma ferramenta está armada (js/bimfita.js) */
    _comSelecionar: function (v, abaId) {
      var ps = null; if (abaId === "arquivo") return v;
      try { ps = global.BimFita && global.BimFita.painelSelecionar ? global.BimFita.painelSelecionar() : null; } catch (e) { ps = null; }
      if (!ps) return v;
      var v2 = {}; for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) v2[k] = v[k];
      v2.paineis = abaId === "modificar" ? v.paineis.map(function (p) { return p.nome === "Selecionar" ? ps : p; }) : [ps].concat(v.paineis);
      return v2;
    },
    /* o que entra nos botões da faixa, num texto só (ver pintarFita, FLUIDEZ 04/12/2026) */
    _fitaAssinatura: function (v) {
      var F = global.BimFita, tec = [], at = "", pref = "";
      v.paineis.forEach(function (p) { p.comandos.forEach(function (c) { var t = ""; try { t = F && F.tecla ? F.tecla(c.id) : ""; } catch (e) { t = ""; } tec.push(t || ""); }); });
      try { at = global.BimInstTipos && global.BimInstTipos.atalhos ? JSON.stringify(global.BimInstTipos.atalhos()) : ""; } catch (e2) { at = "?"; }
      try { pref = global.localStorage ? String(global.localStorage.getItem("orcapro:bim:fita-mais")) : ""; } catch (e3) { pref = "?"; }
      var icones = typeof Icones !== "undefined" && Icones.get ? 1 : 0;
      return JSON.stringify([v, tec, at, pref, icones, (this._raiz && this._raiz.getAttribute("data-rv-foco")) || "", global.BimFita && global.BimFita._ferr ? 1 : 0]);
    },

    /* ------------------------------------------- FAIXA SEM ROLAGEM LATERAL
     * 13/11/2026 (pedido do Rogério): "nada de rolar para o lado para achar ferramenta". Abas como Arquitetura (4.100 px),
     * Metálica (5.900) e Vista (4.400) não cabem em tela nenhuma. Quando a faixa não cabe, os painéis da DIREITA vão para UM
     * botão "Mais painéis" no fim da faixa (a ideia do menu de excesso): o clique abre, por baixo, os painéis que sobraram,
     * inteiros e na mesma ordem; Esc, clique fora ou comando fecham. Os da esquerda ficam como sempre estiveram — o que cabia
     * antes continua à vista. Os nós SÃO OS MESMOS (movidos, não refeitos): a delegação de clique e as e2e seguem achando cada
     * comando, e `scrollIntoView` num comando guardado ABRE o "Mais" (quem rolava a faixa para alcançar o botão segue alcançando).
     * Reaplica a cada repintura e a cada mudança de LARGURA da faixa. */
    _ajustarFita: function () {
      var self = this, raiz = this._raiz, fita = raiz && raiz.querySelector(".rv-fita");
      if (!fita) return;
      var reabrir = this._painelAberto || null;
      this._abrirPainelFita(null, false);
      /* 1) desfaz o ajuste anterior: devolve os painéis do "Mais" ao lugar e tira o botão */
      var velho = fita.querySelector(".rv-fita-mais");
      if (velho) {
        var guardados = [].slice.call(velho.querySelectorAll(".rv-fita-mais-corpo > .rv-painel"));
        guardados.forEach(function (p) {
          [].forEach.call(p.querySelectorAll(".rv-cmd"), function (b) { try { delete b.scrollIntoView; } catch (e) {} });
          var ord = +p.getAttribute("data-ord"), antes = null;
          [].forEach.call(fita.children, function (c) { if (!antes && c !== velho && c.getAttribute && c.getAttribute("data-ord") != null && +c.getAttribute("data-ord") > ord) antes = c; });
          fita.insertBefore(p, antes || velho);
        });
        fita.removeChild(velho);
      }
      /* ... os que ficaram só com ícones (passo 5) ganham o nome de volta ... */
      [].forEach.call(fita.querySelectorAll(".rv-painel[data-rv-icones]"), function (p) { p.removeAttribute("data-rv-icones"); });
      /* ... e os painéis encolhidos no ajuste anterior (passo 3) voltam aos botões grandes: a largura nova decide de novo */
      [].forEach.call(fita.querySelectorAll(".rv-painel[data-rv-encolhido]"), function (p) { self._encolherPainel(p, false); });
      /* ... e a Área de transferência que a seleção escondeu (passo 4) volta — só a 2ª passada do próprio passo 4 a mantém fora */
      var semAreaTransf = this._saiAreaTransf === true; this._saiAreaTransf = false;
      if (!semAreaTransf) [].forEach.call(fita.querySelectorAll(".rv-painel[data-rv-sai-sel]"), function (p) { p.removeAttribute("data-rv-sai-sel"); p.style.display = ""; });
      raiz.removeAttribute("data-rv-recolhe");
      var disp = fita.clientWidth;
      this._fitaLarg = disp; this._fitaVis = fita.offsetParent !== null; this._fitaZoom = this._zoomDe(fita);
      this._vigiarFita(fita);
      /* preferência do aparelho: "0" = a faixa rola para o lado como antes (sem o "Mais painéis"). As e2e de clique em massa nos comandos usam. */
      try { if (global.localStorage && global.localStorage.getItem("orcapro:bim:fita-mais") === "0") return; } catch (eLs) {}
      if (!disp || fita.offsetParent === null || fita.scrollWidth <= disp + 1 || raiz.getAttribute("data-rv-foco") === "1") return;
      /* ⚠ FLUIDEZ DO CLIQUE (16/12/2026, o Rogério: "o hidrossanitário meio que travando"). Medido (e2e-hid-fluidez, perfil): clicar num
         tubo levava 340–550 ms até as Propriedades, e o maior pedaço era ESTE ajuste (passos 2–5 medem a faixa a cada painel movido,
         encolhido ou só-ícone: cada leitura refaz o layout da página com o BIM aberto). Para a MESMA faixa (assinatura do conteúdo), na
         MESMA largura, escala e contexto, o resultado é sempre o mesmo — então o arranjo da 1ª vez fica guardado e as seguintes só o
         repõem, com UMA leitura que confere que coube como da 1ª vez. Não conferiu → apaga a memória e faz a conta inteira (o de sempre).
         `_ajusteLento` (as e2e que comparam as duas maneiras) desliga a memória junto. */
      var chaveAj = null;
      try {
        var icoPref = global.localStorage ? String(global.localStorage.getItem("orcapro:bim:fita-icones")) : "";
        chaveAj = fita.__rvSig ? [fita.__rvSig, disp, this._fitaZoom, raiz.getAttribute("data-fx-ctx") || "", global.BimRibbon && global.BimRibbon.abaAtiva ? global.BimRibbon.abaAtiva() : "", icoPref, semAreaTransf ? 1 : 0, this._largOpcoes(fita)].join("\u0001") : null;
      } catch (eCh) { chaveAj = null; }
      var memoAj = chaveAj && !this._ajusteLento && this._ajMemo ? this._ajMemo[chaveAj] : null;
      if (memoAj) {
        this._ajMemoUsos = (this._ajMemoUsos || 0) + 1;
        if (this._reporFita(fita, raiz, memoAj, disp, reabrir)) return;
        delete this._ajMemo[chaveAj]; this._ajMemoFalhas = (this._ajMemoFalhas || 0) + 1;
        this._ajustarFita(); return;
      }
      /* 2) cria o "Mais" e manda para ele, da direita para a esquerda, o que não cabe (o 1º painel só vai se ainda faltar lugar) */
      var nm0 = this._novoMais(), mais = nm0.mais, rec = nm0.rec, corpo = nm0.corpo;
      fita.appendChild(mais);
      var guardarAj = function () {
        if (!chaveAj || self._ajusteLento) return;
        try {
          var m = self._ajMemo || (self._ajMemo = {}), ks = Object.keys(m); if (ks.length > 40) delete m[ks[0]];   /* poucas faixas por sessão: um teto só para não crescer sem fim */
          m[chaveAj] = { cabe: fita.scrollWidth <= disp + 1, ps: [].map.call(fita.querySelectorAll(".rv-painel[data-ord]"), function (p) {
            return { o: p.getAttribute("data-ord"), m: !!(p.parentNode && p.parentNode.classList && p.parentNode.classList.contains("rv-fita-mais-corpo")), e: p.hasAttribute("data-rv-encolhido"), i: p.hasAttribute("data-rv-icones"), s: p.hasAttribute("data-rv-sai-sel") };
          }) };
        } catch (eG) {}
      };
      /* ⚠ o painel Automação (data-rv-fixo) nunca vai para o "Mais": é o diferencial do programa e fica à vista no fim da aba (pedido 263); pode só encolher */
      var paineis = [].filter.call(fita.children, function (c) { return c !== mais && c.classList && c.classList.contains("rv-painel") && !c.hasAttribute("data-rv-sai-sel") && !c.hasAttribute("data-rv-fixo"); });
      var movidos = 0, n = paineis.length;
      /* FLUIDEZ (04/12/2026): o laço abaixo lia a largura da faixa depois de CADA painel movido, e cada leitura refazia o layout
         da página inteira (com o BIM aberto): ~10 leituras na aba Vista, 30–90 ms por pintura. Agora uma leitura mede todos os
         painéis, a conta diz quantos vão para o "Mais" (a faixa encolhe exatamente a distância entre o fim do último painel e o
         fim do que fica), eles vão de uma vez e o laço de sempre só confere: falta lugar → segue movendo como antes; sobrou
         lugar (a conta errou para mais) → devolve, um por um, enquanto couber. Resultado = o do laço antigo (e2e-bim-troca-vista
         compara as duas maneiras em cada aba e largura; `_ajusteLento` liga o laço puro). */
      if (!this._ajusteLento && n > 1) {
        var z = this._zoomDe(fita), sw = fita.scrollWidth, dir = paineis.map(function (p) { return p.getBoundingClientRect().right; }), k0 = -1;
        for (var kk = n - 1; kk >= 1 && sw > disp + 1; kk--) { if (sw - (dir[n - 1] - dir[kk - 1]) / z <= disp + 1) { k0 = kk; break; } }
        if (k0 > 0) {
          for (var km = k0; km < n; km++) corpo.appendChild(paineis[km]);
          movidos = n - k0;
          if (fita.scrollWidth <= disp + 1) {
            /* sobrou lugar? o primeiro movido volta enquanto couber (o laço antigo pararia antes de movê-lo) */
            while (movidos > 1) {
              var pv = paineis[n - movidos];
              this._voltaFaixa(fita, pv, mais);
              if (fita.scrollWidth > disp + 1) { corpo.insertBefore(pv, corpo.firstChild); break; }
              movidos--;
            }
          }
        }
      }
      for (var k = n - 1 - movidos; k >= 0 && fita.scrollWidth > disp + 1; k--) {
        if (k === 0 && movidos === 0) break;
        corpo.insertBefore(paineis[k], corpo.firstChild); movidos++;
      }
      /* 3) ENCOLHER ANTES DE ESCONDER (rodada 6 do especialista de interface, 11/12/2026 — pedido do Rogério: "nenhum painel no
         Mais quando há espaço livre que caberia ele"). O laço acima só sabe mandar o painel INTEIRO para o "Mais": um painel de
         botões grandes no fim da faixa ia embora e deixava 100–300 px vazios (Metálica › Custo, Carpintaria › Cálculo da madeira,
         Gerenciar › Colaborar, Hidrossanitário › Verificar e documentar — tools/bim-fita-varredura-mais.js). Agora, como a fita do
         Office faz ao estreitar: o 1º painel do "Mais" volta para a faixa com os botões grandes em PILHA PEQUENA (ícone 16 px,
         nome ao lado, 3 por coluna); se couber, fica (e tenta o seguinte); se não, volta ao "Mais" como estava. Só o desenho do
         botão muda — o nó, o id, a ação e a ordem são os mesmos. Sozinho no "Mais", o próprio botão "Mais painéis" sai junto. */
      /* Não coube só ele encolhido? Encolhe também os da faixa, da DIREITA para a esquerda (o que o Office faz ao estreitar), até
         caber; não coube nem assim → tudo desta tentativa volta como era e para. Os da esquerda (os do começo do trabalho) são os
         últimos a perder o botão grande. */
      /* ⚠ encolher nem sempre estreita: painel de 1 ou 2 botões grandes vira uma coluna com o nome inteiro ao lado e ALARGA
         (Modificar › IFC importado 96 → 166 px, medido). Só fica encolhido o que ficou mais estreito. */
      var selfE = this, encolheSeGanha = function (p) {
        var w0 = p.offsetWidth;
        if (!selfE._encolherPainel(p, true)) return false;
        if (p.offsetWidth < w0) return true;
        selfE._encolherPainel(p, false); return false;
      };
      /* a fila de quem cede lugar: o que se usa menos primeiro, depois da direita para a esquerda, e a Automação por último (BimFita.recolhe) */
      var abaR = R() ? R().abaAtiva() : "", filaDe = function (fora) {
        var l = [].filter.call(fita.children, function (c) { return c !== mais && c !== fora && c.classList && c.classList.contains("rv-painel") && !c.hasAttribute("data-rv-sai-sel"); });
        return l.map(function (p, i) {
          var nm = p.querySelector(":scope > .rv-painel-nome"), t = nm ? nm.textContent : "", w = 0;
          try { w = global.BimFita && global.BimFita.recolhe ? global.BimFita.recolhe(abaR, t) : 0; } catch (eR) { w = 0; }
          return { p: p, w: w, i: i, t: t };
        }).filter(function (o) { return o.t !== "Selecionar"; /* o Modificar é o mesmo botão, no mesmo lugar, em toda aba e largura */ }).sort(function (a, b) { return b.w - a.w || b.i - a.i; }).map(function (o) { return o.p; });
      };
      while (movidos > 0) {
        var pq = corpo.firstChild;
        if (!pq) break;
        var ultimo = movidos === 1, feitos = [];
        if (ultimo) mais.style.display = "none";
        this._voltaFaixa(fita, pq, mais);
        if (fita.scrollWidth > disp + 1 && encolheSeGanha(pq)) feitos.push(pq);
        if (fita.scrollWidth > disp + 1) {
          var naFaixa = filaDe(pq);
          for (var ke = 0; ke < naFaixa.length && fita.scrollWidth > disp + 1; ke++) if (encolheSeGanha(naFaixa[ke])) feitos.push(naFaixa[ke]);
        }
        if (fita.scrollWidth <= disp + 1) { movidos--; continue; }
        for (var kd = 0; kd < feitos.length; kd++) this._encolherPainel(feitos[kd], false);
        corpo.insertBefore(pq, corpo.firstChild);
        if (ultimo) mais.style.display = "";
        break;
      }
      /* 4) A SELEÇÃO NÃO CABE → A ÁREA DE TRANSFERÊNCIA É A PRIMEIRA A SAIR (rodada 7, 12/12/2026, decisão do Rogério). Com um tubo
         selecionado a 1440 px, a aba "Modificar | Tubos" tem 5 painéis da categoria e o Sistema (selecionar trecho/sistema, isolar,
         trocar o sistema) ia para o "Mais painéis". Na seleção, se ainda sobra painel no "Mais", o painel Área de transferência sai da
         faixa ENQUANTO DURAR a seleção e o ajuste roda de novo: Copiar para colar e Colar seguem no Ctrl+C / Ctrl+V e no botão direito
         da vista (js/bimselinst.js). Desselecionou → a fita se repinta e ele volta (o passo 1 acima). Vem ANTES do passo 5 (só o ícone): na seleção, o nome dos comandos da peça vale mais que os três botões da área de transferência. */
      if (movidos && !semAreaTransf && raiz.getAttribute("data-fx-ctx") === "1" && global.BimRibbon && global.BimRibbon.abaAtiva && global.BimRibbon.abaAtiva() === "modificar") {
        var areaT = null;
        [].forEach.call(fita.querySelectorAll(".rv-painel"), function (p) { var nm = p.querySelector(":scope > .rv-painel-nome"); if (!areaT && nm && nm.textContent === "Área de transferência") areaT = p; });
        if (areaT) {
          if (areaT.parentNode !== fita) fita.insertBefore(areaT, mais);
          areaT.setAttribute("data-rv-sai-sel", "1"); areaT.style.display = "none";
          this._saiAreaTransf = true;
          this._ajustarFita();
          guardarAj();   /* o arranjo FINAL (com a Área de transferência fora) vale para esta chave também */
          return;
        }
      }
      /* 5) SÓ O ÍCONE ANTES DE ESCONDER (rodada 7, 12/12/2026 — pedido do Rogério: "cada aba cabe a 1440 px sem Mais painéis"). É o
         degrau seguinte da fita do Office ao estreitar: grande → pequeno com nome → pequeno SÓ com o ícone → painel recolhido. O
         painel que ainda iria para o "Mais" volta à faixa com os botões pequenos só com o ícone (o nome fica na dica, no aria-label e no
         nome do painel embaixo); não coube → os da faixa, da DIREITA para a esquerda, perdem o nome até caber; não coube nem assim →
         tudo desta tentativa volta como era. Os da esquerda (o começo do trabalho) são os últimos a perder o nome. Só CSS muda
         (data-rv-icones, css/bim-estudio.css): o nó, o id, a ação e a ordem são os mesmos. Sem a regra de CSS (pele clássica) o painel
         não estreita e o passo não fica. */
      var iconesSeGanha = function (p) {
        if (p.hasAttribute("data-rv-icones")) return null;
        var w0 = p.offsetWidth, enc = !p.__rvEncolhido && selfE._encolherPainel(p, true);
        p.setAttribute("data-rv-icones", "1");
        if (p.offsetWidth < w0) return { p: p, enc: enc };
        p.removeAttribute("data-rv-icones"); if (enc) selfE._encolherPainel(p, false);
        return null;
      };
      var desfazIcones = function (l) { for (var q = l.length - 1; q >= 0; q--) { l[q].p.removeAttribute("data-rv-icones"); if (l[q].enc) selfE._encolherPainel(l[q].p, false); } };
      /* quem prefere ver o NOME dos comandos (e aceita o "Mais") desliga este degrau: localStorage "orcapro:bim:fita-icones" = "0", no
         mesmo molde do "orcapro:bim:fita-mais". As e2e do "Mais" usam a chave: sem ela, de 901 px para cima quase nada vai mais ao "Mais"
         (abaixo de 900 px a fita já é a gaveta que quebra linha) */
      var semIcones = false;
      try { semIcones = !!(global.localStorage && global.localStorage.getItem("orcapro:bim:fita-icones") === "0"); } catch (eSi) { semIcones = false; }
      while (movidos > 0 && !semIcones) {
        var pi = corpo.firstChild;
        if (!pi) break;
        var ultI = movidos === 1, feitosI = [], fz;
        if (ultI) mais.style.display = "none";
        this._voltaFaixa(fita, pi, mais);
        if (fita.scrollWidth > disp + 1 && (fz = iconesSeGanha(pi))) feitosI.push(fz);
        if (fita.scrollWidth > disp + 1) {
          var naFaixaI = filaDe(pi);
          for (var ki = 0; ki < naFaixaI.length && fita.scrollWidth > disp + 1; ki++) if ((fz = iconesSeGanha(naFaixaI[ki]))) feitosI.push(fz);
        }
        if (fita.scrollWidth <= disp + 1) { movidos--; continue; }
        desfazIcones(feitosI);
        corpo.insertBefore(pi, corpo.firstChild);
        if (ultI) mais.style.display = "";
        break;
      }
      /* 6) O PAINEL PRINCIPAL DA ABA NÃO PAGA A CONTA DOS OUTROS (30/12/2026). Ele é o primeiro depois do Selecionar (Construir, Elementos, Modelar): é onde
         se clica o dia todo e onde está a foto da peça. Os passos 3 e 5 podiam encolhê-lo com o resto ainda por extenso (Estrutura a 1920 px, Hidrossanitário
         a 1366 px). Aqui ele volta inteiro — ou, não dando, só com os nomes — e quem cede é o resto da fila (só o ícone) e, por último, a Automação, que
         fica miúda mas COM o nome. Não coube → tudo como estava. */
      var cabeF = function () { return fita.scrollWidth <= disp + 1; }, fixoP = fita.querySelector(":scope > .rv-painel[data-rv-fixo]"), prin = null;
      [].forEach.call(fita.children, function (c) {
        var nm = c !== mais && c !== fixoP && c.classList && c.classList.contains("rv-painel") && !c.hasAttribute("data-rv-sai-sel") ? c.querySelector(":scope > .rv-painel-nome") : null;
        if (!prin && nm && nm.textContent !== "Selecionar") prin = c;
      });
      var tiraNome = function (p, i, e) { if (e && !p.__rvEncolhido) selfE._encolherPainel(p, true); if (i) p.setAttribute("data-rv-icones", "1"); };
      if (prin && !semIcones && (prin.__rvEncolhido || prin.hasAttribute("data-rv-icones"))) {
        [true, false].some(function (inteiro) {
          var eraI = prin.hasAttribute("data-rv-icones"), eraE = !!prin.__rvEncolhido, ced = [], fixoCedeu = false, zf;
          if (!inteiro && !eraI) return true;   /* já está com os nomes */
          prin.removeAttribute("data-rv-icones"); if (inteiro) selfE._encolherPainel(prin, false);
          filaDe(prin).forEach(function (p) { if (p !== fixoP && !cabeF() && (zf = iconesSeGanha(p))) ced.push(zf); });
          if (fixoP && !cabeF()) fixoCedeu = encolheSeGanha(fixoP);
          if (cabeF()) return true;
          if (fixoCedeu) selfE._encolherPainel(fixoP, false);
          desfazIcones(ced); tiraNome(prin, eraI, eraE);
          return false;
        });
      }
      /* 7) SOBROU LUGAR → DEVOLVE. Quem cedeu por último pode ter cedido demais (300 px vazios no Hidrossanitário a 1366 px): do mais importante para o
         menos, cada painel recupera o nome e depois o tamanho, enquanto couber. */
      filaDe(null).reverse().forEach(function (p) {
        if (p.hasAttribute("data-rv-icones")) { p.removeAttribute("data-rv-icones"); if (!cabeF()) p.setAttribute("data-rv-icones", "1"); }
        if (p.__rvEncolhido && !p.hasAttribute("data-rv-icones")) { selfE._encolherPainel(p, false); if (!cabeF()) selfE._encolherPainel(p, true); }
      });
      if (!movidos) { fita.removeChild(mais); guardarAj(); return; }
      this._fecharMais(raiz, mais, rec, corpo, movidos, reabrir);
      guardarAj();
    },
    /* ⚠ o painel que volta do "Mais" entra no lugar DELE (data-ord): a Automação fica fixa na faixa, e pôr o que volta antes do botão "Mais" a deixava no meio
       (Construir, Automação, Circulação…) */
    _voltaFaixa: function (fita, p, mais) {
      var ord = +p.getAttribute("data-ord"), antes = null;
      [].forEach.call(fita.children, function (c) { if (!antes && c !== mais && c.getAttribute("data-ord") != null && +c.getAttribute("data-ord") > ord) antes = c; });
      fita.insertBefore(p, antes || mais);
    },
    /* a largura que a barra de opções da ferramenta ocupa na faixa (0 = não está lá) */
    _largOpcoes: function (fita) { var b = fita.querySelector(":scope > .bbo"); return b ? b.offsetWidth : 0; },
    /* o botão "Mais painéis" (vazio): o mesmo nos dois caminhos do ajuste */
    _novoMais: function () {
      var self = this, mais = el("div", "rv-painel rv-fita-mais"), rec = el("button", "rv-painel-rec"), corpo = el("div", "rv-fita-mais-corpo");
      rec.type = "button"; rec.setAttribute("data-rv-rec", "mais"); rec.setAttribute("aria-haspopup", "true"); rec.setAttribute("aria-expanded", "false");
      rec.innerHTML = ico("camadas", 32) + '<span class="rv-painel-rec-nome">Mais painéis<span class="rv-painel-rec-seta" aria-hidden="true">▾</span></span>';
      rec.onclick = function (ev) { if (ev) ev.stopPropagation(); self._abrirPainelFita(mais, mais.getAttribute("data-aberto") !== "1"); };
      mais.appendChild(rec); mais.appendChild(corpo);
      return { mais: mais, rec: rec, corpo: corpo };
    },
    _fecharMais: function (raiz, mais, rec, corpo, movidos, reabrir) {
      var self = this;
      raiz.setAttribute("data-rv-recolhe", "1");
      rec.setAttribute("data-rv-n", String(movidos));
      rec.title = "Mais painéis (" + movidos + "): abrir os comandos que não couberam na faixa";
      if (corpo.querySelector('.rv-cmd[aria-pressed="true"]')) rec.setAttribute("data-rv-ligado", "1");
      [].forEach.call(corpo.querySelectorAll(".rv-cmd"), function (b) { b.scrollIntoView = function () { self._abrirPainelFita(mais, true); }; });
      if (reabrir) self._abrirPainelFita(mais, true);
    },
    /* repõe o arranjo guardado (FLUIDEZ DO CLIQUE, acima): sem medir nada no caminho; UMA leitura no fim confere. → coube como da 1ª vez? */
    _reporFita: function (fita, raiz, memo, disp, reabrir) {
      var self = this, porOrd = {};
      [].forEach.call(fita.querySelectorAll(".rv-painel[data-ord]"), function (p) { porOrd[p.getAttribute("data-ord")] = p; });
      if (Object.keys(porOrd).length !== memo.ps.length || memo.ps.some(function (q) { return !porOrd[q.o]; })) return false;
      var nm = null, movidos = 0;
      memo.ps.forEach(function (q) {
        var p = porOrd[q.o];
        if (q.s) { p.setAttribute("data-rv-sai-sel", "1"); p.style.display = "none"; self._saiAreaTransf = false; }
        if (q.e) self._encolherPainel(p, true);
        if (q.i) p.setAttribute("data-rv-icones", "1");
        if (q.m) { if (!nm) { nm = self._novoMais(); fita.appendChild(nm.mais); } nm.corpo.appendChild(p); movidos++; }
      });
      if ((fita.scrollWidth <= disp + 1) !== memo.cabe) return false;
      if (nm) this._fecharMais(raiz, nm.mais, nm.rec, nm.corpo, movidos, reabrir);
      return true;
    },
    /* o painel com os botões GRANDES em pilha pequena (sim = true) ou de volta como o pintarFita o fez (sim = false). Devolve se mudou.
       Os botões são os MESMOS nós (o clique, o data-rv-cmd e o aria-label ficam); muda a classe, o ícone (32 → 16 px), o rótulo
       (2 linhas → 1, com a setinha do menu) e o agrupamento de 3 em 3. O desenho original fica guardado no próprio painel. */
    _encolherPainel: function (pn, sim) {
      var corpo = pn && pn.querySelector(".rv-painel-corpo"), self = this;
      if (!corpo) return false;
      if (!sim) {
        var g = pn.__rvEncolhido; if (!g) return false;
        while (corpo.firstChild) corpo.removeChild(corpo.firstChild);
        g.layout.forEach(function (it) { if (it.filhos) it.filhos.forEach(function (b) { it.el.appendChild(b); }); corpo.appendChild(it.el); });
        g.grandes.forEach(function (o) {
          o.b.classList.remove("rv-cmd-sm");
          var rot = o.b.querySelector(".rv-cmd-rot"); if (rot) rot.innerHTML = o.rot;
          if (o.mi && o.mi.parentNode) o.mi.parentNode.replaceChild(o.svg, o.mi);
          else if (o.svg) { o.svg.setAttribute("width", o.w); o.svg.setAttribute("height", o.h); }
        });
        pn.__rvEncolhido = null; pn.removeAttribute("data-rv-encolhido");
        return true;
      }
      if (pn.__rvEncolhido || pn.hasAttribute("data-rv-grade")) return false;   /* o painel em grade de ícones já está no menor tamanho */
      var grandes = [].filter.call(corpo.children, function (c) { return c.classList && c.classList.contains("rv-cmd") && !c.classList.contains("rv-cmd-sm"); });
      if (!grandes.length) return false;
      var layout = [].map.call(corpo.children, function (c) { return { el: c, filhos: c.classList && c.classList.contains("rv-col") ? [].slice.call(c.children) : null }; });
      var guarda = grandes.map(function (b) {
        var rot = b.querySelector(".rv-cmd-rot"), svg = b.querySelector(".rv-cmd-ico > svg, .rv-cmd-ico > img");
        return { b: b, rot: rot ? rot.innerHTML : "", svg: svg, w: svg ? svg.getAttribute("width") : null, h: svg ? svg.getAttribute("height") : null };
      });
      var botoes = [];
      layout.forEach(function (it) { if (it.filhos) botoes = botoes.concat(it.filhos); else botoes.push(it.el); });
      guarda.forEach(function (o) {
        o.b.classList.add("rv-cmd-sm");
        /* ⚠ o ícone 2027 não se encolhe para 16 px (a base e a peça viram mancha): entra o desenho miúdo, e o grande volta com o espaço */
        var cx16 = o.svg && o.svg.classList.contains("ix27") ? el("span") : null;
        if (cx16) { cx16.innerHTML = ico(o.svg.getAttribute("data-ic"), 16, o.b.getAttribute("data-rv-cmd")); o.mi = cx16.firstElementChild; o.svg.parentNode.replaceChild(o.mi, o.svg); }
        else if (o.svg) { o.svg.setAttribute("width", "16"); o.svg.setAttribute("height", "16"); }
        var rot = o.b.querySelector(".rv-cmd-rot");
        if (rot) {
          var menu = !!rot.querySelector(".rv-cmd-seta"), linha = el("span", null, self._linhasRotulo(o.b.getAttribute("aria-label") || rot.textContent, false)[0]);
          if (menu) linha.appendChild(el("span", "rv-cmd-seta", "▾"));
          rot.innerHTML = ""; rot.appendChild(linha);
        }
      });
      while (corpo.firstChild) corpo.removeChild(corpo.firstChild);
      var col = null;
      botoes.forEach(function (b) { if (!col || col.childNodes.length >= 3) { col = el("div", "rv-col"); corpo.appendChild(col); } col.appendChild(b); });
      pn.__rvEncolhido = { layout: layout, grandes: guarda };
      pn.setAttribute("data-rv-encolhido", "1");
      return true;
    },
    /* a LARGURA da faixa vigiada: mudou (janela, tela cheia, painel lateral) → o "Mais painéis" é refeito. ⚠ O observador segue a faixa
       ATUAL (revisão 04/12): antes nascia uma vez, só quando havia "Mais", e ficava preso à faixa da 1ª visita ao BIM (a casca é
       remontada a cada visita) — as repinturas escondiam isso, e a faixa agora só se refaz quando o conteúdo muda. */
    _vigiarFita: function (fita) {
      var self = this;
      if (!global.ResizeObserver || this._roFitaEl === fita) return;
      try {
        if (this._roFita) this._roFita.disconnect();
        this._roFita = new global.ResizeObserver(function () {
          /* ⚠ só a LARGURA conta: mover painéis muda a altura da faixa (a barra de rolagem some e volta) e reagir a isso é laço */
          var f = self._roFitaEl; if (!f) return;
          var w = f.clientWidth;
          if (self._roAg || w === self._fitaLarg) return;
          self._fitaLarg = w;
          self._roAg = true;
          (global.requestAnimationFrame || setTimeout)(function () { self._roAg = false; if (self._raiz) self._ajustarFita(); });
        });
        this._roFita.observe(fita); this._roFitaEl = fita;
      } catch (eRo) { this._roFita = null; this._roFitaEl = null; }
    },
    /* a escala da interface (--rv-ui, Vista › Tamanho da interface) é `zoom` na faixa e na barra de baixo: o que se grava em px dentro delas
       é multiplicado por ela. Medida pelo próprio elemento (largura na tela ÷ largura em px de CSS), serve a qualquer escala. */
    _zoomDe: function (e) {
      try { var w = e.offsetWidth, r = e.getBoundingClientRect().width; return w > 0 && r > 0 ? r / w : 1; } catch (x) { return 1; }
    },
    _posicionarMais: function (mais) {
      var raiz = this._raiz, fita = raiz && raiz.querySelector(".rv-fita"), corpo = mais && mais.querySelector(".rv-fita-mais-corpo");
      if (!fita || !corpo) return;
      var z = this._zoomDe(fita), r = fita.getBoundingClientRect(), W = global.innerWidth || document.documentElement.clientWidth, H = global.innerHeight || document.documentElement.clientHeight;
      var top = Math.round(r.bottom + 2);
      corpo.style.position = "fixed";
      corpo.style.top = (top / z) + "px";
      corpo.style.right = (Math.max(8, Math.round(W - r.right + 4)) / z) + "px";
      corpo.style.left = "auto";
      corpo.style.maxWidth = (Math.max(240, W - 16) / z) + "px";
      corpo.style.maxHeight = (Math.max(140, H - top - 34) / z) + "px";
    },
    _abrirPainelFita: function (mais, abrir) {
      var self = this, raiz = this._raiz; if (!raiz) return;
      [].forEach.call(raiz.querySelectorAll(".rv-fita-mais[data-aberto]"), function (p) {
        if (p === mais && abrir) return;
        p.removeAttribute("data-aberto");
        var r0 = p.querySelector(".rv-painel-rec"); if (r0) r0.setAttribute("aria-expanded", "false");
      });
      if (this._fecharFita) { document.removeEventListener("pointerdown", this._fecharFita, true); document.removeEventListener("keydown", this._fecharFita, true); document.removeEventListener("click", this._fecharFita, true); this._fecharFita = null; }
      if (this._reposMais) { global.removeEventListener("resize", this._reposMais); this._reposMais = null; }
      this._painelAberto = null;
      if (!mais || !abrir) return;
      mais.setAttribute("data-aberto", "1");
      this._painelAberto = "mais";
      var rec = mais.querySelector(".rv-painel-rec"); if (rec) rec.setAttribute("aria-expanded", "true");
      /* a janela FLUTUA sobre a vista: fixa na tela, logo abaixo da faixa, alinhada à direita — a altura da faixa não muda (o defeito da 1.2.296: ela crescia até a tela inteira) */
      this._posicionarMais(mais);
      /* a janela da tela mudou de tamanho com o Mais aberto: reposiciona (a reorganização por largura cuida do resto) */
      this._reposMais = function () { self._posicionarMais(mais); };
      global.addEventListener("resize", this._reposMais);
      this._fecharFita = function (ev) {
        if (ev.type === "keydown") { if (ev.key === "Escape") { self._abrirPainelFita(null, false); try { if (rec) rec.focus(); } catch (e) {} } return; }
        var alvo = ev.target;
        if (ev.type === "click") {
          /* um comando foi acionado: fecha DEPOIS do clique (⚠ não no pointerdown: o painel some antes do botão soltar e o clique se
             perde); o menu do comando, se houver, abre por cima */
          var cm = mais.contains(alvo) && alvo.closest ? alvo.closest(".rv-cmd") : null;
          /* ⚠ comando de MENU (tem a setinha ▾) abre uma lista presa ao botão dele: fechar o Mais aqui esconderia o botão e a lista
             nasceria sem âncora (a e2e-bim-ferramentas pegou: "o clique não fez nada visível"). O Mais fecha no clique de fora/Esc. */
          if (cm && !cm.querySelector(".rv-cmd-seta")) setTimeout(function () { self._abrirPainelFita(null, false); }, 0);
          return;
        }
        if (mais.contains(alvo)) return;
        self._abrirPainelFita(null, false);
      };
      document.addEventListener("pointerdown", this._fecharFita, true);
      document.addEventListener("keydown", this._fecharFita, true);
      document.addEventListener("click", this._fecharFita, true);
    },

    /* despacha e repinta — é por aqui que TODO clique passa */
    executar: function (id) {
      /* Desfazer/Refazer da barra de título: não são comandos da fita — iam ao
         roteador e voltavam "Comando desconhecido." (até 07/10/2026) */
      if (id === "desfazer" || id === "refazer") {
        /* delimitando um revestimento: o botão desfaz o último passo do DESENHO, como o Ctrl+Z de lá */
        var DU = global.BimDelimitaUI; if (DU && DU.ativa && DU.ativa()) { DU[id](); return { ok: true, id: id, delim: true }; }
        /* a aba aberta é uma FOLHA: o Ctrl+Z desfaz a edição da folha (js/bimfolhaui.js), não a modelagem */
        var FU = global.BimFolhaUI;
        if (FU && FU.abaAtiva && FU.abaAtiva()) { var okF = !!FU[id](); if (!okF) this.status(id === "desfazer" ? "Nada para desfazer na folha." : "Nada para refazer na folha."); return { ok: okF, id: id, folha: true }; }
        var bim = global.BIM, ok = !!(bim && bim[id] && bim[id]());
        this.status(ok ? (id === "desfazer" ? "Desfeito (Ctrl+Y refaz)." : "Refeito.") : (id === "desfazer" ? "Nada para desfazer na modelagem." : "Nada para refazer."));
        return { ok: ok, id: id };
      }
      var c = CMD();
      if (!c) return;
      var res = c.executar(id);
      this.pintarFita();
      /* fita recolhida e aberta por cima: depois do comando (que não seja um menu) ela volta a se esconder */
      try {
        var cm = R() && R().comando ? R().comando(id) : null;
        if (this._doca && this._doca.fitaSobre() && !(cm && cm.tipo === "menu")) { this._doca.fitaAbrirSobre(false); }
      } catch (eFs) {}
      if (!res.ok && res.motivo) {
        try { if (global.UI && UI.toast) UI.toast(res.motivo, res.bloqueado || res.semAcao ? "erro" : "erro"); } catch (e) {}
      }
      if (typeof this._opts.onComando === "function") this._opts.onComando(id, res);
      return res;
    },

    /* -------------------------------------------- PROPRIEDADES E ÁRVORE */
    _lateral: function () {
      var props = el("div", "rv-doca rv-props");
      var cabP = el("div", "rv-doca-cab");
      cabP.appendChild(el("span", null, "Propriedades"));
      /* recolher a coluna inteira (Propriedades + Navegador): sobra a faixa fina com a seta.
         Com os painéis encaixáveis o botão que vale é o da barra de cada painel; este continua
         no nó (a tela estreita, sem encaixe, mostra o cabeçalho de sempre) */
      var bRec = el("button", "rv-x rv-recolher", "◀");
      bRec.type = "button"; bRec.title = "Recolher Propriedades e Navegador (fica a aba com a seta para trazer de volta)";
      bRec.onclick = (function (self) { return function () { self.alternarLateralFixa(true); }; })(this);
      cabP.appendChild(bRec);
      props.appendChild(cabP);
      props.appendChild(el("div", "rv-doca-corpo"));
      var pe = el("div", "rv-props-pe");
      var bAp = el("button", "rv-btn-tipo rv-aplicar", "Aplicar");
      bAp.type = "button";
      bAp.onclick = (function (self) { return function () { self._aplicarProps(); }; })(this);
      /* os três botões da esquerda: por grupo, de A a Z, e abrir/fechar todos os grupos (29/12/2026, pedido 263) */
      [["grupo", "lista", "Propriedades por grupo"], ["az", "az", "Propriedades em ordem alfabética"], ["grupos", "recolher", "Abrir ou recolher todos os grupos"]].forEach(function (o) {
        var bO = el("button", "rv-props-ord"); bO.type = "button"; bO.setAttribute("data-rv-ord", o[0]); bO.title = o[2]; bO.setAttribute("aria-label", o[2]);
        bO.innerHTML = Shell._ICO_ORD[o[0]];
        bO.onclick = function () { Shell.ordemProps(o[0]); };
        pe.appendChild(bO);
      });
      pe.appendChild(bAp);
      props.appendChild(pe);

      var nav = el("div", "rv-doca rv-nav");
      var cabN = el("div", "rv-doca-cab");
      cabN.appendChild(el("span", null, "Navegador de projeto"));
      nav.appendChild(cabN);
      var busca = el("div", "rv-busca");
      busca.innerHTML = ico("buscar", 13);
      var inp = el("input");
      inp.type = "search"; inp.placeholder = "Pesquisar"; inp.setAttribute("aria-label", "Pesquisar no Navegador de projeto");
      inp.oninput = (function (self) { return function () { self._filtrarArvore(this.value); }; })(this);
      busca.appendChild(inp);
      var NU = global.BimNavegadorUI;   /* a árvore com as linhas, o [+]/[−], as cores e a legenda (24/12/2026) */
      if (NU) NU.ferramentas(busca);
      nav.appendChild(busca);
      /* FILTRO RÁPIDO (Fase 3): Tudo · Modelo · Vistas · Folhas · Publicar — o motor e a lista de ramos são do js/bimnavegador.js */
      var NV = global.BimNavegador;
      if (NV && NV.FILTROS && NV.filtrar) {
        var fl = el("div", "rv-nav-filtro"); fl.setAttribute("role", "group"); fl.setAttribute("aria-label", "Mostrar no Navegador");
        Object.keys(NV.FILTROS).forEach(function (k) {
          var b = el("button", "rv-nav-filtro-b"); b.type = "button"; b.title = NV.FILTROS[k]; b.setAttribute("aria-label", "Mostrar: " + NV.FILTROS[k]);
          b.innerHTML = ico((NV.ICONES_FILTRO || {})[k] || "lista", 16); b.appendChild(el("span", "rv-nav-filtro-tx", NV.FILTROS[k])); b.setAttribute("data-rv-nav-filtro", k);
          fl.appendChild(b);
        });
        fl.onclick = (function (self) { return function (ev) {
          var b = ev.target && ev.target.closest ? ev.target.closest("[data-rv-nav-filtro]") : null; if (!b) return;
          NV.definirFiltro(b.getAttribute("data-rv-nav-filtro"));
          self.pintarArvore(self._estado.arvore);
        }; })(this);
        nav.appendChild(fl);
      }
      /* ETAPA DO PROJETO (17/12/2026): Todas / Estudo preliminar / Projeto legal / Executivo — só as vistas da etapa (js/bimnavegador.js) */
      if (NV && NV.ETAPAS && NV.definirEtapa) {
        var et = el("label", "rv-nav-etapa"), etS = el("select");
        et.appendChild(el("span", null, "Etapa"));
        etS.setAttribute("data-rv-nav-etapa", "1"); etS.setAttribute("aria-label", "Etapa do projeto: mostrar no Navegador só as vistas desta etapa");
        etS.title = "Mostrar no Navegador só as vistas da etapa do projeto. A etapa de cada vista é automática pelo tipo; Propriedades da vista › Etapa do projeto muda a dela.";
        Object.keys(NV.ETAPAS).forEach(function (k) { var o = el("option", null, NV.ETAPAS[k]); o.value = k; etS.appendChild(o); });
        etS.value = NV.etapa();
        etS.onchange = (function (self) { return function () { NV.definirEtapa(this.value); var Gn = global.Gestao; try { if (Gn && Gn._nivArvore) { Gn._nivArvore(); return; } } catch (eE) {} self.pintarArvore(self._estado.arvore); }   /* a árvore é REFEITA: o ramo das vistas filtra na montagem */; })(this);
        et.appendChild(etS);
        nav.appendChild(et);
      }
      nav.appendChild(el("div", "rv-doca-corpo"));
      if (NU) { nav.appendChild(NU.legenda()); NU.medir(nav); }
      return { props: props, nav: nav };
    },

    /* Propriedades dirigidas por ESQUEMA: o mesmo componente serve para
     * vista, parede, porta, piso — muda só o esquema que chega.
     * esquema = { titulo, tipo, tipos:[{id,rotulo}], secoes:[
     *   { nome, params:[{ id, rotulo, valor, tipo:'texto'|'numero'|'lista'|'sim-nao'|'botao',
     *                     opcoes, unidade, leitura, motivo }] } ] } */
    _ICO_ORD: {
      grupo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M1 2h6v3H1zM3 7h11v1H3zM3 10h11v1H3zM3 13h11v1H3z"/></svg>',
      az: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1.5 7.5 L4 1.5 L6.5 7.5 M2.4 5.5 H5.6 M1.5 9.5 H6.5 L1.5 14.5 H6.5 M11.5 2 V13.5 M9 11 L11.5 13.5 L14 11"/></svg>',
      grupos: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3.5 7 L8 2.5 L12.5 7 M3.5 13 L8 8.5 L12.5 13"/></svg>'
    },
    /* a ORDEM das propriedades fica neste aparelho; "grupos" não é ordem: abre ou recolhe todos de uma vez */
    ordemProps: function (qual) {
      if (qual === "grupos") {
        var ler = function () { return [].slice.call(this._raiz ? this._raiz.querySelectorAll(".rv-props .rv-params th") : []); }.bind(this);
        var aberto = function (th) { var st = th.querySelector(".rv-seta"), tb = th.closest("tbody"), b = th.querySelector("button[aria-expanded]"); return b ? b.getAttribute("aria-expanded") === "true" : st && st.textContent ? st.textContent !== "►" : !(tb && /fechado/.test(tb.className)); };
        var n = ler().length, algum = ler().some(aberto);
        for (var i = 0; i < n; i++) { var th = ler()[i]; if (th && aberto(th) === algum) (th.querySelector("button") || th).click(); }   /* cada clique refaz a paleta: procura de novo a cada volta */
        return;
      }
      try { localStorage.setItem("orcapro:bim:props-ordem", qual === "az" ? "az" : "grupo"); } catch (e) {}
      if (global.BimPropsUI && global.BimPropsUI.repintar && this._raiz && this._raiz.querySelector(".rv-props .bp1-paleta")) { try { global.BimPropsUI.repintar(); return; } catch (e2) {} }
      this.pintarProps(this._estado.props);
    },
    /* depois de cada pintura da paleta (daqui e do js/bimpropsui.js): de A a Z, as linhas saem dos grupos para uma lista só. São os MESMOS campos, só mudam de lugar */
    ordenarProps: function (corpo) {
      corpo = corpo || (this._raiz && this._raiz.querySelector(".rv-props .rv-doca-corpo")); if (!corpo) return;
      var az = false; try { az = localStorage.getItem("orcapro:bim:props-ordem") === "az"; } catch (e) {}
      if (this._raiz) [].forEach.call(this._raiz.querySelectorAll(".rv-props-ord"), function (b) { var k = b.getAttribute("data-rv-ord"); if (k !== "grupos") b.setAttribute("aria-pressed", (k === "az") === az ? "true" : "false"); });
      if (!az) return;
      [].forEach.call(corpo.querySelectorAll("table.rv-params"), function (t) {
        var nomes = [], ls = [].filter.call(t.querySelectorAll("tr"), function (r) { return r.querySelector(".rv-p-nome"); });
        if (!ls.length) return;
        ls.forEach(function (r) { nomes.push({ r: r, n: r.querySelector(".rv-p-nome").textContent }); });
        nomes.sort(function (a, b) { return a.n.localeCompare(b.n, "pt-BR"); });
        var tb = el("tbody"); tb.setAttribute("data-rv-az", "1"); nomes.forEach(function (o) { o.r.style.display = ""; tb.appendChild(o.r); });
        [].forEach.call(t.querySelectorAll("tbody:not([data-rv-az])"), function (g) { [].forEach.call(g.querySelectorAll("tr"), function (r) { if (r.querySelector("th")) r.style.display = "none"; }); });
        t.insertBefore(tb, t.firstChild);
      });
    },
    pintarProps: function (esquema) {
      if (!this._raiz) return;
      var corpo = this._raiz.querySelector(".rv-props .rv-doca-corpo");
      if (!corpo) return;
      /* nada selecionado: Propriedades mostra a VISTA ativa
         (nome, ortogonal, caixa de corte em "Extensões", início) */
      if (!esquema && typeof this._opts.propsVista === "function") { try { esquema = this._opts.propsVista() || null; } catch (eV) { esquema = null; } }
      this._estado.props = esquema;
      corpo.innerHTML = "";

      if (!esquema) {
        var vazio = el("div", null, "Nada selecionado. Dê dois cliques num elemento do modelo.");
        vazio.style.cssText = "padding:14px 10px;color:var(--rv-tx-fraco);font-size:11.5px;line-height:1.5";
        corpo.appendChild(vazio);
        return;
      }
      /* P1-C: a paleta do registro de parâmetros (js/bimpropsui.js) desenha
         sozinha — tipo com busca, Editar tipo, grupos de parâmetros, ‹vários› */
      if (typeof esquema.render === "function") {
        try { esquema.render(corpo); return; } catch (eR) { corpo.innerHTML = ""; }
      }

      var topo = el("div", "rv-tipo");
      var mini = el("div", "rv-tipo-mini");
      mini.innerHTML = ico(esquema.icone || "quadrado", 32);
      topo.appendChild(mini);
      var sel = el("div", "rv-tipo-sel");
      if (esquema.tipos && esquema.tipos.length) {
        var s = el("select");
        esquema.tipos.forEach(function (t) {
          var o = el("option", null, t.rotulo);
          o.value = t.id;
          if (t.id === esquema.tipo) o.selected = true;
          s.appendChild(o);
        });
        s.onchange = (function (self) { return function () { self._trocarTipo(this.value); }; })(this);
        sel.appendChild(s);
      } else {
        sel.appendChild(el("div", null, esquema.titulo || ""));
      }
      /* nome comprido (folha gerada: "ARQ-01 - SITUAÇÃO E IMPLANTAÇÃO / QUADRO…") cabe em 2 linhas; o nome inteiro fica na dica (01/12) */
      try { sel.title = esquema.titulo || ""; } catch (eT) {}
      topo.appendChild(sel);
      corpo.appendChild(topo);

      var lin = el("div", "rv-tipo-linha");
      var linB = el("b", null, esquema.titulo || ""); linB.title = esquema.titulo || ""; lin.appendChild(linB);
      if (!esquema.semEditarTipo) {
        var bt = el("button", "rv-btn-tipo", "Editar tipo");
        bt.type = "button";
        bt.onclick = (function (self) { return function () { self.executar("editar-tipo"); }; })(this);
        lin.appendChild(bt);
      } else if (!(esquema.tipos && esquema.tipos.length)) lin.className += " rv-tipo-linha-rep";   /* o nome já está em cima, ao lado do desenho: a mesma frase duas vezes seguidas */
      corpo.appendChild(lin);

      var tb = el("table", "rv-params");
      var tbody = el("tbody");
      var self = this;
      (esquema.secoes || []).forEach(function (sec) {
        var trh = el("tr");
        var th = el("th");
        th.colSpan = 2;
        th.innerHTML = '<span class="rv-seta">▼</span>' + esc(sec.nome);
        th.onclick = function () { self._colapsar(th); };
        trh.appendChild(th);
        tbody.appendChild(trh);

        (sec.params || []).forEach(function (p) {
          /* DESENHO (BACKLOG #61): uma linha inteira com o html pronto de quem a pediu (o desenho cotado da seção,
             js/perfildesenho.js, que escapa todo texto) — sem nome à esquerda, o desenho precisa da largura toda */
          if (p.tipo === "desenho") {
            if (!p.html) return;
            var trd = el("tr"), tdd = el("td", "rv-p-desenho");
            tdd.colSpan = 2; tdd.innerHTML = p.html; trd.appendChild(tdd); tbody.appendChild(trd);
            return;
          }
          var tr = el("tr");
          if (p.leitura) tr.className = "rv-p-off";
          var td1 = el("td", "rv-p-nome", p.rotulo + (p.unidade ? " (" + p.unidade + ")" : "")); td1.title = td1.textContent;   /* a grade tem uma linha por campo: o nome comprido termina em reticências e aparece inteiro na dica */
          tr.appendChild(td1);
          var td2 = el("td", "rv-p-val");
          td2.appendChild(self._campo(p));
          tr.appendChild(td2);
          tbody.appendChild(tr);
        });
      });
      tb.appendChild(tbody);
      corpo.appendChild(tb);

      /* aviso = a parede está fora da norma; pendência = falta um dado para
         fechar a conta. São coisas diferentes e não podem ter a mesma cara. */
      if (esquema.motivoLeitura) corpo.appendChild(el("div", "rv-p-aviso", esquema.motivoLeitura));
      if (esquema.pendencia) corpo.appendChild(el("div", "rv-p-pend", esquema.pendencia));
      this.ordenarProps(corpo);
    },

    _campo: function (p) {
      var self = this;
      if (p.leitura) {
        /* booleano só de leitura: "Sim"/"Não" — String(false) mostrava
           "false" em Propriedades, que para quem lê é defeito */
        var txt = p.valor == null || p.valor === "" ? "—" : (typeof p.valor === "boolean" ? (p.valor ? "Sim" : "Não") : String(p.valor));
        var ro = el("span", "rv-p-ro", txt);
        if (p.motivo) ro.title = p.motivo;
        return ro;
      }
      if (p.tipo === "botao") {
        var b = el("button", "rv-btn-tipo", p.rotuloBotao || "Editar…");
        b.type = "button";
        /* `fn` (função da tela) vem antes de `acao` (comando da fita): um
           botão de Propriedades nem sempre é um comando — e comando que a
           fita não conhece responde "Comando desconhecido." */
        b.onclick = function () { if (typeof p.fn === "function") p.fn(); else if (p.acao) self.executar(p.acao); };
        return b;
      }
      if (p.tipo === "sim-nao") {
        var c = el("input"); c.type = "checkbox"; c.checked = !!p.valor;
        c.setAttribute("data-rv-p", p.id);
        c.onchange = function () { self._mudouProp(p, this.checked); };
        return c;
      }
      if (p.tipo === "cor") {
        /* COR (17/12/2026, telha): o seletor de cor do sistema; devolve "#rrggbb" */
        var ci = el("input"); ci.type = "color"; ci.value = /^#[0-9a-fA-F]{6}$/.test(String(p.valor || "")) ? String(p.valor) : "#ffffff";
        ci.setAttribute("data-rv-p", p.id); ci.style.cssText = "width:44px;height:24px;padding:0;border:1px solid var(--rv-borda,#999);background:none;cursor:pointer";
        ci.onchange = function () { self._mudouProp(p, this.value); };
        return ci;
      }
      if (p.tipo === "lista") {
        var s = el("select");
        s.setAttribute("data-rv-p", p.id);
        /* `grupo` na opção = <optgroup> (a lista de texturas por categoria,
           estilo visual 07/10/2026); sem grupo, a lista de sempre */
        var grupos = {};
        (p.opcoes || []).forEach(function (o) {
          var op = el("option", null, o.rotulo != null ? o.rotulo : o);
          op.value = o.id != null ? o.id : o;
          if (op.value === String(p.valor)) op.selected = true;
          if (o && o.grupo) {
            if (!grupos[o.grupo]) { grupos[o.grupo] = el("optgroup"); grupos[o.grupo].label = o.grupo; s.appendChild(grupos[o.grupo]); }
            grupos[o.grupo].appendChild(op);
          } else s.appendChild(op);
        });
        s.onchange = function () { self._mudouProp(p, this.value); };
        return s;
      }
      var i = el("input");
      i.type = p.tipo === "numero" ? "number" : "text";
      if (p.tipo === "numero" && p.passo) i.step = p.passo;
      i.value = p.valor == null ? "" : p.valor;
      i.setAttribute("data-rv-p", p.id);
      /* ELEVAR (js/bimelevarui.js): ‹vários› no campo vazio e a dica de como digitar */
      if (p.placeholder) i.placeholder = p.placeholder;
      if (p.title) i.title = p.title;
      if (p.tipo !== "numero" && p.unidade === "m") i.setAttribute("inputmode", "decimal");
      /* devolve a cada alteração — é o que faz o modelo ser paramétrico em
         tempo real. `change` (não `input`) para não recalcular a cada tecla. */
      i.onchange = function () {
        self._mudouProp(p, p.tipo === "numero" ? parseFloat(String(this.value).replace(",", ".")) : this.value);
      };
      i.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); this.blur(); } };
      return i;
    },

    /* Uma propriedade mudou. Avisa quem montou o esquema; se ele devolver um
       esquema novo, repinta — assim o painel reflete o que a mudança causou
       (mexer na espessura de uma camada muda a espessura total da parede). */
    _mudouProp: function (p, valor) {
      var esq = this._estado.props;
      if (!esq) return;
      /* o parâmetro pode trazer a PRÓPRIA ação (a troca de textura do material
         não é do esquema da peça, que só sabe se repintar) */
      if (typeof p.aoMudar === "function") { try { p.aoMudar(valor); } catch (eA) {} }
      var fn = esq.onMudar || this._opts.onMudarProp;
      if (typeof fn !== "function") return;
      var novo = fn(p.id, valor, esq, p);
      if (novo && novo !== esq) this.pintarProps(novo);
      else if (novo === true) this.pintarProps(esq);
    },

    _colapsar: function (th) {
      var tr = th.parentNode, seta = th.querySelector(".rv-seta");
      var aberto = seta.textContent === "▼";
      seta.textContent = aberto ? "►" : "▼"; th.setAttribute("aria-expanded", aberto ? "false" : "true");
      var n = tr.nextSibling;
      while (n && !(n.firstChild && n.firstChild.tagName === "TH")) {
        n.style.display = aberto ? "none" : "";
        n = n.nextSibling;
      }
    },

    _aplicarProps: function () {
      if (!this._raiz || !this._estado.props) return;
      var vals = {};
      this._raiz.querySelectorAll("[data-rv-p]").forEach(function (c) {
        var id = c.getAttribute("data-rv-p");
        vals[id] = c.type === "checkbox" ? c.checked : c.value;
      });
      var fn = this._opts.onAplicarProps;
      if (typeof fn === "function") fn(vals, this._estado.props);
    },
    _trocarTipo: function (tipoId) {
      var fn = this._opts.onTrocarTipo;
      if (typeof fn === "function") fn(tipoId, this._estado.props);
    },

    /* árvore = [{ id, rotulo, icone, n, filhos:[...] }] — quem desenha é js/bimnavegadorui.js; aqui só a fiação */
    pintarArvore: function (arvore) {
      if (!this._raiz) return;
      var corpo = this._raiz.querySelector(".rv-nav .rv-doca-corpo"), NV = global.BimNavegador, NU = global.BimNavegadorUI;
      if (!corpo || !NV || !NU) return;
      this._estado.arvore = arvore;   /* a árvore INTEIRA: o filtro rápido recorta só na hora de pintar */
      var f = NV.filtro();
      this._raiz.querySelectorAll("[data-rv-nav-filtro]").forEach(function (b) { var ap = b.getAttribute("data-rv-nav-filtro") === f ? "true" : "false"; if (b.getAttribute("aria-pressed") !== ap) b.setAttribute("aria-pressed", ap); });
      NU.pintar(corpo, arvore, this._navApi());
    },
    _navApi: function () {
      var self = this;
      return this._navApi0 || (this._navApi0 = {
        ico: ico,
        obra: function () { var G = global.Gestao; return (G && G._bimSel) || "geral"; },
        docs: function () { return self._estado.docs; },
        status: function (t) { self.status(t); },
        onNo: function (no) { if (self._opts && typeof self._opts.onNo === "function") self._opts.onNo(no); },
        onDoc: function (a, id) { if (self._opts && typeof self._opts.onDocAcao === "function") self._opts.onDocAcao(a, id); },
        menu: function (x, y, itens) { self._menuNo(x, y, itens); },
        arrastar: function (ev, id, rotulo) { var F = global.BimFolhaUI; if (F && F.ativo()) F.arrastarInicio(ev, id, rotulo); else ev.preventDefault(); }
      });
    },
    _filtrarArvore: function (termo) { if (this._raiz && global.BimNavegadorUI) global.BimNavegadorUI.pesquisar(termo); },

    /* ------------------------------------------------- ABAS DE DOCUMENTO */
    _docs: function () {
      var d = el("div", "rv-docs");
      this._pintarDocs(d);
      return d;
    },
    /* o ícone da aba pelo tipo da vista: 3D, folha, corte/elevação, tabela ou planta */
    _icoDoc: function (id, tipo) {
      id = String(id || "");
      if (/^fl-/.test(id)) return "prancha";
      if (tipo === "2d" || /^(pl|d2|planta)/.test(id)) return /corte|elev|^co[-:]|^el[-:]|^cx-|^sv/.test(id) ? "corte" : "planta";
      return /tab|qto/.test(id) ? "tabela" : "cubo";
    },
    _pintarDocs: function (cont) {
      var self = this;
      var c = cont || (this._raiz && this._raiz.querySelector(".rv-docs"));
      if (!c) return;
      c.innerHTML = "";
      var acao = function (a, id) { if (typeof self._opts.onDocAcao === "function") self._opts.onDocAcao(a, id); };
      this._estado.docs.forEach(function (doc) {
        var b = el("div", "rv-doc");
        b.setAttribute("data-rv-doc", doc.id);
        var pt = self._pontoDoc(doc.id); if (pt) b.setAttribute("data-nb-disc", pt);
        b.setAttribute("aria-selected", doc.ativo ? "true" : "false");
        if (doc.fora) b.setAttribute("data-rv-fora", "1");
        var bi = el("span", "rv-doc-ico"); bi.innerHTML = ico(self._icoDoc(doc.id, doc.tipo), 16); bi.setAttribute("aria-hidden", "true"); b.appendChild(bi);
        b.appendChild(el("span", "rv-doc-tx", doc.nome + (doc.fora ? " ↗" : "")));
        b.title = doc.nome + " — " + (doc.fora ? "esta vista está em outra janela — clique para trazê-la para a frente" : "botão direito: outra janela, duplicar, fechar");
        /* o {3D} principal não fecha; as vistas abertas fecham no ✕ */
        if (doc.fechavel !== false && doc.id !== "3d") {
          var x = el("span", "rv-x", "✕");
          x.title = "Fechar esta vista";
          x.onclick = function (ev) { ev.stopPropagation(); acao("fechar", doc.id); };
          b.appendChild(x);
        }
        b.onclick = function () { if (doc.fora) acao("focar", doc.id); else self.abrirDoc(doc.id); };
        b.oncontextmenu = function (ev) { ev.preventDefault(); self._menuDoc(ev.clientX, ev.clientY, doc, acao); };
        c.appendChild(b);
      });
      /* à direita das abas: abrir vista nova e alternar abas/lado a lado */
      var dirD = el("div", "rv-docs-dir");
      var bNova = el("button", "rv-docs-bt");
      bNova.type = "button"; bNova.innerHTML = ico("mais", 13) + "<span>Nova vista</span>"; bNova.title = "Duplicar a vista 3D ativa numa aba nova (câmera, caixa de corte e ViewCube próprios)";
      bNova.onclick = function () { acao("nova", null); };
      var bLado = el("button", "rv-docs-bt");
      bLado.type = "button"; bLado.setAttribute("data-rv-lado", "1");
      bLado.setAttribute("aria-pressed", this._estado.lado ? "true" : "false");
      bLado.innerHTML = ico("grade", 13) + "<span>" + (this._estado.lado ? "Abas" : "Lado a lado") + "</span>";
      bLado.title = this._estado.lado ? "Voltar a uma vista por vez (abas)" : "Mostrar as vistas abertas lado a lado";
      bLado.onclick = function () { acao("lado", null); };
      dirD.appendChild(bNova); dirD.appendChild(bLado);
      c.appendChild(dirD);
    },
    _menuDoc: function (x, y, doc, acao) {
      var itens = [["janela", doc.fora ? "Trazer de volta para esta janela" : "Abrir em outra janela (outro monitor)"], ["duplicar", "Duplicar esta vista"], ["lado", this._estado.lado ? "Voltar para abas" : "Vistas lado a lado"]];
      if (doc.id !== "3d") itens.push(["fechar", "Fechar"]);
      this._menuNo(x, y, itens.map(function (it) { return { id: it[0], rotulo: it[1], fn: function () { acao(it[0], doc.id); } }; }));
    },
    /* menu flutuante do clique direito (abas e nós do Navegador): itens = [{ id, rotulo, fn }] */
    _menuNo: function (x, y, itens) {
      var velho = document.querySelector(".rv-menu-doc"); if (velho) velho.parentNode.removeChild(velho);
      var m = el("div", "rv-menu-doc");
      (itens || []).forEach(function (it) {
        var d = el("div", null, it.rotulo);
        if (it.id) d.setAttribute("data-rv-menu-item", it.id);
        /* item com `filhos` = SUBMENU (clique abre/fecha os itens logo abaixo, recuados) */
        if (it.filhos && it.filhos.length) {
          var sub = el("div"); sub.style.cssText = "display:none;padding-left:12px";
          it.filhos.forEach(function (fh) {
            var s = el("div", null, fh.rotulo); if (fh.id) s.setAttribute("data-rv-menu-item", fh.id);
            s.onclick = function (ev) { ev.stopPropagation(); if (m.parentNode) m.parentNode.removeChild(m); if (typeof fh.fn === "function") fh.fn(); };
            sub.appendChild(s);
          });
          d.onclick = function (ev) { ev.stopPropagation(); sub.style.display = sub.style.display === "none" ? "" : "none"; };
          m.appendChild(d); m.appendChild(sub); return;
        }
        d.onclick = function () { if (m.parentNode) m.parentNode.removeChild(m); if (typeof it.fn === "function") it.fn(); };
        m.appendChild(d);
      });
      document.body.appendChild(m);
      var r = m.getBoundingClientRect();
      m.style.left = Math.max(4, Math.min(x, (window.innerWidth || 800) - r.width - 6)) + "px";
      m.style.top = Math.max(4, Math.min(y, (window.innerHeight || 600) - r.height - 6)) + "px";
      setTimeout(function () {
        document.addEventListener("pointerdown", function fora(ev) { if (!m.contains(ev.target)) { if (m.parentNode) m.parentNode.removeChild(m); document.removeEventListener("pointerdown", fora, true); } }, true);
      }, 0);
    },
    /* estado das abas vindo de quem manda nas vistas (Gestao): lista, ativa, lado a lado, fora */
    definirDocs: function (docs, lado) {
      this._estado.docs = (docs || []).map(function (d) { return { id: d.id, nome: d.nome, ativo: !!d.ativo, fechavel: d.fechavel, fora: !!d.fora, pvId: d.pvId }; });
      this._estado.lado = !!lado;
      this._pintarDocs();
      if (this._raiz && global.BimNavegadorUI) global.BimNavegadorUI.marcar();   /* verde = aberta: a cor do nome acompanha as abas */
    },
    abrirDoc: function (id) {
      this._estado.docs.forEach(function (d) { d.ativo = d.id === id; });
      this._pintarDocs();
      if (typeof this._opts.onDoc === "function") this._opts.onDoc(id);
    },
    novoDoc: function (id, nome) {
      if (!this._estado.docs.some(function (d) { return d.id === id; })) {
        this._estado.docs.push({ id: id, nome: nome, ativo: false });
      }
      this.abrirDoc(id);
    },
    fecharDoc: function (id) {
      this._estado.docs = this._estado.docs.filter(function (d) { return d.id !== id; });
      if (this._estado.docs.length && !this._estado.docs.some(function (d) { return d.ativo; })) {
        this._estado.docs[0].ativo = true;
      }
      this._pintarDocs();
    },

    /* -------------------------------------- BARRA DE CONTROLE DA VISTA */
    _vistabar: function () {
      var self = this;
      var d = el("div", "rv-vistabar");
      d.appendChild(el("span", "rv-vb-rot", "Vista 3D"));   /* o rótulo acompanha a vista ativa (js/bimvistasui.js atualizar) */
      [
        { id: "estilo", ico: "pincel", dica: "Estilo de exibição" },
        { id: "sombras", ico: "sol", dica: "Sombras", alterna: true },
        { id: "ceu", ico: "nuvem", dica: "Céu com nuvens atrás do modelo", alterna: true },
        { id: "planta", ico: "planta", dica: "Plano de corte da planta", alterna: true },
        { id: "corte", ico: "corte", dica: "Corte", alterna: true },
        { id: "visibilidade", ico: "olho", dica: "Visibilidade e raio-X" },
        { id: "snap", ico: "ima", dica: "Snap" },
        { id: "home", ico: "casa", dica: "Enquadrar tudo" },
        /* o 3D sumiu e não volta: desliga o que esconde, enquadra e recria o desenho (js/bim.js, "O 3D NUNCA FICA PRESO VAZIO") */
        { id: "fx-recuperar-vista", ico: "ciclo", dica: "Recuperar vista 3D (RV): o modelo sumiu? Desliga corte, isolar e ocultar temporário, enquadra tudo e refaz o desenho" },
        { id: "foto", ico: "camera", dica: "Foto da vista" }
      ].forEach(function (b) {
        var bt = el("button", "rv-vb");
        bt.type = "button"; bt.title = b.dica; bt.setAttribute("aria-label", b.dica);
        bt.setAttribute("data-rv-vb", b.id);
        bt.innerHTML = ico(b.ico, 14);
        /* ESTILO VISUAL (prévia `?previa=visual`): como o cubinho de estilo no
           rodapé da vista — mostra o estilo ativo e abre o menu ali */
        if (b.id === "estilo" && document.documentElement.getAttribute("data-visual") === "nova" && global.BimEstilo) {
          bt.className = "rv-vb rv-vb-estilo"; bt.setAttribute("data-rv-estilo", "1");
          bt.title = "Estilo visual: linha oculta, sombreado, textura ou realista"; bt.setAttribute("aria-label", bt.title);
          bt.setAttribute("aria-haspopup", "menu");
          bt.innerHTML = ico(b.ico, 14) + "<span>" + esc(global.BimEstilo.rotulo()) + "</span>";
          bt.onclick = function () { global.BimEstilo.menu(bt); };
          d.appendChild(bt);
          return;
        }
        bt.onclick = function () {
          var res = self.executar(b.id);
          if (b.alterna && res && res.ok) bt.setAttribute("aria-pressed", res.ligado ? "true" : "false");
        };
        d.appendChild(bt);
      });

      /* ⚠ ESTES DOIS NÃO PASSAM PELO `executar`: eles não são comando do
       * modelo, são estado da TELA. Mandá-los pelo despachante os deixaria
       * sujeitos ao gate de comando (documento carregado, permissão) — e
       * "quero ver o modelo maior" não depende de nada disso.
       *
       * Por que existem: a coluna de Propriedades + Navegador ocupa 268px
       * fixos no computador, e a fita ocupa a faixa de cima. Num notebook
       * sobra pouco para o 3D, e a tela fica cheia demais para trabalhar. */
      /* NÍVEL DE DETALHE (js/biminstui.js): Baixo / Médio / Alto da vista ativa — logo depois do Estilo visual */
      if (global.BimInstUI && global.BimInstUI.botaoNivel) { var bND = global.BimInstUI.botaoNivel(el, ico); if (bND) { var bEst = d.querySelector('[data-rv-vb="estilo"]'); d.insertBefore(bND, bEst ? bEst.nextSibling : null); } }
      /* CORES POR CATEGORIA (js/bimcorescatui.js): o interruptor da vista ativa, ao lado do Estilo */
      if (global.BimCoresCatUI && global.BimCoresCatUI.botaoBarra) { var bCC = global.BimCoresCatUI.botaoBarra(el, ico); if (bCC) d.appendChild(bCC); }
      /* QUADRO WF (js/woodframeui.js): esconde as chapas das paredes Wood Frame e mostra só a estrutura — só aparece com parede Wood Frame no modelo */
      if (global.WoodFrameUI && global.WoodFrameUI.botaoBarra) { var bWF = global.WoodFrameUI.botaoBarra(el, ico); if (bWF) d.appendChild(bWF); }
      /* ANTES · OBRA · DEPOIS · COMPARAR (js/bimapresentacaoui.js): só aparece quando o modelo tem fases; vale na {3D} e nas plantas */
      var maisItens = [];   /* o que só aparece às vezes e ocupava a barra inteira vai para UM menu (14/11/2026: "a barra de baixo está cheia") */
      if (global.BimApresentacaoUI && global.BimApresentacaoUI.botaoBarra) { var bAD = global.BimApresentacaoUI.botaoBarra(el, ico); if (bAD) maisItens.push(bAD); }
      /* PORTAS, PORTÕES E GAVETAS QUE ABREM (js/bimabrirui.js): o botão da mão (O), Abrir todas e Fechar todas — só aparecem quando o modelo tem o que abrir */
      if (global.BimAbrirUI && global.BimAbrirUI.botaoBarra) { var bAP = global.BimAbrirUI.botaoBarra(el, ico); if (bAP) maisItens.push(bAP); }
      /* SINCRONIZAR COM TWINMOTION (js/bimtwinmotion.js): só aparece com o app local; liga câmera + modelo ao OrçaPRO Direct Link */
      if (global.BimTwinmotion && global.BimTwinmotion.botaoBarra) { var bTW = global.BimTwinmotion.botaoBarra(el, ico); if (bTW) maisItens.push(bTW); }
      if (maisItens.length) d.appendChild(this._menuMaisBarra(maisItens, el));
      /* COTA DO TERRENO sob o mouse (js/infterrenomouse.js): liga/desliga a dica da cota ao lado do cursor */
      if (global.InfTerrenoMouse && global.InfTerrenoMouse.botaoBarra) d.appendChild(global.InfTerrenoMouse.botaoBarra(el, ico));
      /* VISTA INSTALAÇÕES (js/biminstui.js): arquitetura translúcida para ver os tubos — liga sozinha na aba Instalações */
      if (global.BimInstUI && global.BimInstUI.botaoBarra) { var bVI = global.BimInstUI.botaoBarra(el, ico); if (bVI) d.appendChild(bVI); }
      /* SELECIONAR (js/bimselecao.js, 09/10/2026): o esquerdo SELECIONA; a Mão é a ferramenta explícita
         de mover a vista com o esquerdo (o botão do meio move sempre). Estado da tela, como os de baixo. */
      var bMao = el("button", "rv-vb");
      bMao.type = "button";
      bMao.title = "Mão: o botão esquerdo move a vista (desligada, o esquerdo seleciona; o botão do meio move sempre)";
      bMao.setAttribute("aria-label", bMao.title);
      bMao.setAttribute("data-rv-vb", "mao");
      bMao.setAttribute("aria-pressed", global.BimSelecao && global.BimSelecao.mao() ? "true" : "false");
      bMao.innerHTML = ico("mao", 14);
      bMao.onclick = function () {
        var SL = global.BimSelecao; if (!SL) return;
        bMao.setAttribute("aria-pressed", SL.mao(!SL.mao()) ? "true" : "false");
      };
      d.appendChild(bMao);

      var bLat = el("button", "rv-vb");
      bLat.type = "button";
      bLat.title = "Esconder/mostrar Propriedades e Navegador de projeto";
      bLat.setAttribute("aria-label", bLat.title);
      bLat.setAttribute("data-rv-vb", "lateral-off");
      bLat.innerHTML = ico("prancha", 14);
      bLat.onclick = function () {
        var off = self.alternarLateralFixa();
        bLat.setAttribute("aria-pressed", off ? "true" : "false");
      };
      d.appendChild(bLat);

      var bFoco = el("button", "rv-vb");
      bFoco.type = "button";
      bFoco.title = "Modo modelagem: só a vista e a ferramenta (F11; Esc sai)";
      bFoco.setAttribute("aria-label", bFoco.title);
      bFoco.setAttribute("data-rv-vb", "foco");
      bFoco.innerHTML = ico("expandir", 14);
      bFoco.onclick = function () {
        var on = self.alternarFoco();
        bFoco.setAttribute("aria-pressed", on ? "true" : "false");
      };
      d.appendChild(bFoco);
      /* C2 (frente C, js/bimvistasui.js): a barra muda com a vista — escala, recorte e ocultar/isolar temporário na 2D; só o que serve na folha */
      try { if (global.BimVistasUI && global.BimVistasUI.montarBarra) global.BimVistasUI.montarBarra(d, el, ico); } catch (eVB) {}
      this._compactarVb(d);

      return d;
    },
    /* BARRA DA VISTA QUE NÃO CABE (16/12/2026, Fase 1 do plano, A2): na planta a 1440 px a barra tinha 1.532 px de conteúdo
       num lugar de 1.151 — a Precisão (Snap, Orto, incrementos, Vínculos) ficava fora da tela, à direita, atrás de uma rolagem
       sem barra. O que cabe depende da vista (a 2D traz escala, recorte, mapa, temporário) e dos módulos carregados, então a
       régua é MEDIDA: enquanto o conteúdo passa da largura, sobe um degrau de `data-rv-vb-compacto` (0 → 3) e o css/bim-estudio.css
       tira os rótulos dos botões menos usados (o nome continua no aria-label e na dica). Medido num quadro só (rAF): não pisca.
       ⚠ O observador de mutação NÃO vigia o próprio data-rv-vb-compacto — gravar o degrau não pode disparar outra medição. */
    _compactarVb: function (d) {
      if (!d || d.__rvCompacto) return;
      d.__rvCompacto = true;
      var agendado = false, espera = null, desde = 0, sigAnt = null, dw = null, estrAnt = null, urgente = false;
      /* RODADA 11 (19/12/2026): `medir` custava 3,1 s de CPU no zoom da planta (Casa 487). Ele roda a cada mutação da barra — inclusive o texto do rótulo
         da escala, que muda a cada passo de zoom — e cada vez zera o degrau e relê scrollWidth até 4× (layout forçado). Agora: (a) o adiamento
         REINICIA a cada mutação (120 ms parado; no máximo 600 ms de espera seguida, para a barra nunca ficar sem medir) em vez de 30 ms fixos;
         (b) se NADA que muda a largura mudou desde a última medição, não mede: a assinatura vem do que o ResizeObserver já entregou (largura da
         barra e de cada grupo) + nº de filhos + hidden/data-ctx de cada filho + tamanho do texto — nenhuma leitura que force layout.
         O degrau final é o do algoritmo de antes (prova: tools/e2e-bim-velocidade-r11.js compara os dois em 1100, 1440 e 1920 px, na planta e no 3D).
         `__rvVbN` (contadores) e `__rvVbMedirAntigo` são ganchos dessa prova; `__r11Mut === "barra"` é a contraprova (pula sempre). */
      var CT = d.__rvVbN = { medir: 0, pula: 0 };
      function algoritmo() {
        var n = 0; d.setAttribute("data-rv-vb-compacto", "0");
        while (n < 3 && d.scrollWidth > d.clientWidth + 1) { n++; d.setAttribute("data-rv-vb-compacto", String(n)); }
        return n;
      }
      d.__rvVbMedirAntigo = function () { if (!d.isConnected || !d.clientWidth) return -1; return algoritmo(); };
      function assinatura() {
        var s = [dw, d.children.length, (d.textContent || "").length];
        for (var i = 0; i < d.children.length; i++) { var c = d.children[i]; s.push((c.hidden ? 1 : 0) + ":" + (c.getAttribute("data-ctx") || "") + ":" + c.__rvW); }
        return s.join("|");
      }
      /* a ESTRUTURA da barra (largura, nº de filhos, hidden/data-ctx de cada um) — o que muda na troca de aba e no redimensionar. Sem layout. */
      function estrutura() {
        var s = [dw, d.children.length];
        for (var i = 0; i < d.children.length; i++) { var c = d.children[i]; s.push((c.hidden ? 1 : 0) + ":" + (c.getAttribute("data-ctx") || "")); }
        return s.join("|");
      }
      function medir() {
        agendado = false; espera = null; urgente = false; estrAnt = estrutura();
        if (global.__r11Mut === "barra") return;
        if (!d.isConnected || !(dw != null ? dw : d.clientWidth)) return;   /* escondida (tela inicial, modo foco): mede quando voltar */
        var sg = assinatura();
        if (sg === sigAnt) { CT.pula++; return; }
        sigAnt = sg; CT.medir++;
        algoritmo();
      }
      /* ⚠ o RO também vigia cada GRUPO da barra: a barra tem largura fixa e o que cresce é o conteúdo (um grupo que aparece por
         classe, a Precisão que ganha rótulo). Só com a barra vigiada, a planta a 1920 px ficou com 1639 de conteúdo em 1607 de
         barra e degrau 0 (e2e-bim-caixa, 16/12/2026) */
      var ro = null;
      function vigiarFilhos() { if (!ro) return; for (var i = 0; i < d.children.length; i++) { var c = d.children[i]; if (!c.__rvVbRo) { c.__rvVbRo = true; try { ro.observe(c); } catch (eO) {} } } }
      /* ⚠ setTimeout, não requestAnimationFrame: com o 3D pesado o quadro demora (medido: nenhum rAF em 500 ms a 1920 × 1080
         com a casa exemplo) e a barra ficava vazando até o próximo quadro sair */
      function agendar() {
        vigiarFilhos();
        /* ⚠ ESTRUTURA mudou (troca de aba, redimensionar, grupo que aparece): mede como antes, em 30 ms e SEM reinício — o degrau certo
           sai na hora, a barra não fica vazando. O adiamento de 120 ms (máx. 600 ms) vale só para o resto (texto da escala no zoom, largura de grupo). */
        if (estrutura() !== estrAnt && global.__r11Mut !== "barra2") {   /* "barra2": contraprova — trata a estrutura como o resto (120 ms) */
          if (urgente) return;
          urgente = true; agendado = true; desde = Date.now();
          if (espera) clearTimeout(espera);
          espera = setTimeout(medir, 30); return;
        }
        if (urgente) return;   /* a medição de 30 ms já está de pé */
        var agora = Date.now();
        if (!agendado) { agendado = true; desde = agora; }
        else if (agora - desde >= 600) return;   /* já espera há 600 ms: deixa o pendente medir */
        if (espera) clearTimeout(espera);
        espera = setTimeout(medir, 120);
      }
      try { if (global.ResizeObserver) { ro = new global.ResizeObserver(function (ents) {
        for (var i = 0; i < ents.length; i++) { var w0 = ents[i].contentRect.width; if (ents[i].target === d) dw = w0; else ents[i].target.__rvW = w0; }
        agendar();
      }); ro.observe(d); } } catch (eRo) {}
      try { if (global.MutationObserver) new global.MutationObserver(agendar).observe(d, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden", "data-ctx"] }); } catch (eMo) {}
      agendar();
    },

    /* ------------------------------------------------ BARRA DE STATUS */
    _status: function () {
      var d = el("div", "rv-status");
      d.appendChild(el("div", "rv-status-sel", "Pronto"));
      var dir = el("div", "rv-status-dir");
      dir.innerHTML = '<span>Elementos: <b data-rv-st="n">0</b></span><span>Selecionado: <b data-rv-st="sel">—</b></span>';
      /* ⚠ SELO DA VERSÃO NO BIM (20/12/2026, pedido do Rogério: a versão aparece em QUALQUER módulo). O BIM tem casca própria em tela
         cheia (e na janela do programa NativBIM a barra de cima nem existe), então a versão mora aqui, no canto direito da barra de
         status, perto de "Elementos". É o MESMO selo da barra de cima (AutoUpdate.seloHtml): "v1.2.591" e, com versão nova pronta, o ↻.
         Clique = AutoUpdate.clicarSelo (aplica pelo caminho seguro, que espera a gravação do BIM; ou busca atualização). */
      try {
        if (global.AutoUpdate && AutoUpdate.seloHtml) {
          var holder = global.document.createElement("span"); holder.innerHTML = AutoUpdate.seloHtml("rv-selo");
          var selo = holder.firstChild; selo.onclick = function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); AutoUpdate.clicarSelo(); };
          dir.appendChild(selo);
        }
      } catch (eSv) {}
      /* SELEÇÃO no canto direito, onde quem modela já procura (pedido 263): os mesmos comandos do Modificar; o funil fica junto da contagem */
      var sc = el("span", "rv-status-icos"), selfI = this;
      [["selecionar-id", "Selecionar pelo ID"], ["ctx-sel-cat", "Selecionar todos da mesma categoria"], ["fx-caixa-selecao", "Isolar a seleção numa caixa de corte (BX)"], ["fx-filtro-selecao", "Filtrar a seleção por categoria"]].forEach(function (q) {
        var bt = el("button", "rv-status-ico"), cR = R() && R().comando ? R().comando(q[0]) : null; bt.type = "button"; bt.title = q[1]; bt.setAttribute("aria-label", q[1]); bt.setAttribute("data-rv-st-cmd", q[0]);
        bt.innerHTML = ico((cR && cR.icone) || "filtro", 16, q[0]); bt.onclick = function () { selfI.executar(q[0]); };
        sc.appendChild(bt);
      });
      dir.insertBefore(sc, dir.children[1]);
      d.appendChild(dir);
      /* BARRA DE AJUSTES DO HIDRO (15/12/2026, pedido do Rogério: "o ícone lá embaixo, fácil de achar"): os ajustes de caixa e
         tubo ficavam só na aba contextual, que some sem seleção. Aqui ficam sempre à vista; cada um confere a seleção e diz o que falta. */
      var aj = el("div", "rv-status-aj"), selfS = this;
      [["ctx-ajustar-caixa", "\u2193 Caixa no tubo", "Caixa + tubo selecionados (Ctrl+clique): a caixa desce pelo prolongador até a boca ficar na cota do tubo. Atalho AJ."],
       ["ctx-conectar-altura", "\u21b3 Ligar pela altura", "Tubo + tubo de destino (Ctrl+clique): liga na cota do destino, em L, sem diagonal."],
       ["ctx-ed-alinhar", "\u2550 Alinhar cota", "Tubos de água selecionados: vão para a cota do último selecionado. Atalho AT."],
       ["ctx-desconexoes", "\u26a0 Desconexões", "Mostra as pontas livres da rede."]].forEach(function (b) {
        var bt = el("button", "rv-status-ajb", b[1]); bt.type = "button"; bt.title = b[2]; bt.setAttribute("data-rv-aj", b[0]);
        bt.onclick = function () { selfS.executar(b[0]); };
        aj.appendChild(bt);
      });
      d.insertBefore(aj, dir);
      /* ESTILO DA VISTA (20/12/2026, requisito de uso): abrir a planta baixa e, no filtro da barra de status, escolher o estilo — planta piso, caderno
         executivo, construir e demolir, hidro, elétrica… e a vista muda na hora. Só aparece com uma planta/corte 2D na frente; o js/bimvistasui.js
         (atualizar) enche a lista e liga o onchange (BimModeloVista.mudarEstilo: UMA op, Ctrl+Z volta). O selo da versão ao lado não se mexe. */
      var es = el("span", "rv-status-estilo"); es.hidden = true; es.setAttribute("data-rv-estilo-caixa", "1");
      es.style.cssText = "display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;margin:0 10px;align-self:center;height:20px;overflow:visible";
      var esl = el("span", "rv-status-estilo-rot", "Estilo da vista"); esl.style.cssText = "font-size:11px;opacity:.8";
      var ess = el("select", "rv-status-estilo-sel"); ess.setAttribute("data-rv-estilo", "1"); ess.setAttribute("aria-label", "Estilo da vista"); ess.title = "Estilo da vista: troca o modelo de vista, a disciplina, o V/G e o desenho desta vista na hora (Ctrl+Z desfaz)";
      ess.style.cssText = "height:18px;min-height:0;line-height:14px;padding:0 2px;margin:0;font-size:11px;min-width:165px;max-width:200px;box-sizing:border-box";
      ess.onchange = function () { try { if (global.BimVistasUI && global.BimVistasUI.mudarEstilo) global.BimVistasUI.mudarEstilo(ess.value); } catch (eEs) {} };
      es.appendChild(esl); es.appendChild(ess); d.insertBefore(es, dir);
      /* DESTACAR (29/12/2026): na Coordenação tudo fica liberado; esta caixa diz qual disciplina salta — as outras vão para o meio-tom e continuam clicáveis.
         Quem enche, mostra e esconde é o js/bimfocoui.js (_pintarCaixa). */
      var ds = el("span", "rv-status-estilo rv-status-destacar"); ds.hidden = true; ds.setAttribute("data-rv-destacar-caixa", "1");
      ds.style.cssText = "display:none;align-items:center;gap:6px;flex:0 0 auto;margin:0 10px 0 0;align-self:center;height:20px;overflow:visible";
      var dsl = el("span", "rv-status-estilo-rot", "Destacar"); dsl.style.cssText = "font-size:11px;opacity:.8";
      var dss = el("select", "rv-status-estilo-sel"); dss.setAttribute("data-rv-destacar", "1"); dss.setAttribute("aria-label", "Disciplina em destaque");
      dss.title = "Coordenação: escolha a disciplina que fica em destaque; as outras ficam em tom claro e continuam liberadas para clicar e editar. Só na tela: a folha não muda.";
      dss.style.cssText = "height:18px;min-height:0;line-height:14px;padding:0 2px;margin:0;font-size:11px;min-width:120px;width:auto;max-width:215px;padding-right:22px;box-sizing:border-box";
      dss.onchange = function () { try { if (global.BimFocoUI) global.BimFocoUI.destacar(dss.value); } catch (eDs) {} };
      ds.appendChild(dsl); ds.appendChild(dss); d.insertBefore(ds, dir);
      /* MODELO DE VISTA PRONTO (29/12/2026, js/bimvisualui.js): a cara do desenho — vale no projeto inteiro, por isso aparece também no 3D e na folha */
      var vz = el("span", "rv-status-estilo rv-status-visual"); vz.hidden = true; vz.setAttribute("data-rv-visual-caixa", "1"); vz.style.cssText = es.style.cssText;
      var vzl = el("span", "rv-status-estilo-rot", "Modelo pronto"); vzl.style.cssText = esl.style.cssText;
      var vzs = el("select", "rv-status-estilo-sel"); vzs.setAttribute("aria-label", "Modelo de vista pronto"); vzs.title = "Modelo de vista pronto: linhas, cores, cotas e símbolos da planta, do corte, do 3D e da folha (Ctrl+Z desfaz)";
      vzs.style.cssText = ess.style.cssText.replace("165px", "120px");
      vzs.onchange = function () { try { if (global.BimVisualUI) global.BimVisualUI.mudarBarra(vzs.value); } catch (eVz) {} };
      vz.appendChild(vzl); vz.appendChild(vzs); d.insertBefore(vz, dir);
      setTimeout(function () { try { if (global.BimFocoUI) global.BimFocoUI._pintarCaixa(); } catch (eCx) {} }, 0);   /* a barra nasce depois da vista: sem isto a caixa "Destacar" só aparecia na 1ª troca de vista */
      return d;
    },
    /* texto da esquerda: o que está sob o cursor, em formato de caminho
       ("Pisos : Piso : PI_15cm_Concreto : R0") */
    status: function (texto, tom) {
      if (!this._raiz) return;
      var s = this._raiz.querySelector(".rv-status-sel");
      if (!s) return;
      /* ⚠ ERRO TEM PRIORIDADE (revisão 14/11/2026): dica de ferramenta, "Pronto" e recado "ok" não apagam um erro antes do
         tempo dele. Só outro erro (ou `forcar` vindo de Esc/limpar) troca o texto. O histórico do sino guarda tudo. */
      if (tom !== "erro" && this._erroAte && Date.now() < this._erroAte) return;
      if (tom !== "erro") this._erroAte = 0;
      s.textContent = texto || "Pronto";
      /* texto comprido é cortado com reticências: o tooltip traz o inteiro */
      if (texto && texto.length > 60) s.setAttribute("title", texto); else s.removeAttribute("title");
      if (tom === "erro" || tom === "aviso") s.setAttribute("data-rv-tom", tom); else s.removeAttribute("data-rv-tom");
    },
    /* RECADO (o que era balão/toast): uma linha na barra de status, que volta a "Pronto" sozinha se ninguém escreveu por
       cima. Erro fica mais tempo e ganha a cor de erro (13/11/2026: nenhum balão cobre a vista). */
    aviso: function (texto, tipo, ms) {
      if (!this._raiz || !texto) return;
      var tom = /(^|\s)erro(\s|$)/.test(String(tipo || "")) ? "erro" : (/(^|\s)(aviso|warn)(\s|$)/.test(String(tipo || "")) ? "aviso" : "");
      var uma = String(texto).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
      var self = this, dura = Math.max(typeof ms === "number" && ms > 0 ? ms : 0, tom === "erro" ? 9000 : 5000);
      if (tom !== "erro" && this._erroAte && Date.now() < this._erroAte) return;   /* erro em curso: não troca texto nem mexe no relógio dele */
      if (this._avisoT) clearTimeout(this._avisoT);
      if (tom === "erro") this._erroAte = Date.now() + dura;
      this.status(uma, tom);
      this._avisoT = setTimeout(function () {
        var s = self._raiz && self._raiz.querySelector(".rv-status-sel");
        self._erroAte = 0;
        if (s && s.textContent === uma) self.status("Pronto");
      }, dura);
    },
    contadores: function (n, sel) {
      if (!this._raiz) return;
      var a = this._raiz.querySelector('[data-rv-st="n"]');
      var b = this._raiz.querySelector('[data-rv-st="sel"]');
      if (a) a.textContent = n == null ? "0" : String(n);
      if (b) b.textContent = sel == null ? "—" : String(sel);
    },

    /* ----------------------------------------------------------- TEMA */
    trocarTema: function (tema) {
      if (!this._raiz) return;
      var atual = this._raiz.getAttribute("data-rv-tema");
      var novo = tema || (atual === "escuro" ? "claro" : "escuro");
      this._raiz.setAttribute("data-rv-tema", novo);
      this._aplicarDisc();   /* o acento da disciplina é outro na fita escura */
      try { localStorage.setItem("orcapro:bim:tema-revit", novo); } catch (e) {}
      this._aplicarDesenho();
      return novo;
    },
    /* TEMA DA ÁREA DE DESENHO (29/12/2026, pedido 263): o fundo onde se desenha (2D e 3D) troca sem mexer na interface. Sem escolha, acompanha o
       tema da interface; escolhido (Vista › Janelas), fica por computador até trocar de novo. A folha, o PDF e o DXF não leem isto. */
    temaDesenho: function () {
      var t = null; try { t = localStorage.getItem("orcapro:bim:tema-desenho"); } catch (e) { t = null; }
      if (t === "claro" || t === "escuro") return t;
      t = this._raiz ? this._raiz.getAttribute("data-rv-tema") : null;
      return t === "claro" || t === "escuro" ? t : this.temaSalvo();
    },
    trocarTemaDesenho: function (tema) {
      var novo = tema === "claro" || tema === "escuro" ? tema : (this.temaDesenho() === "escuro" ? "claro" : "escuro");
      /* igual ao da interface = volta a acompanhar */
      try { if (this._raiz && novo === this._raiz.getAttribute("data-rv-tema")) localStorage.removeItem("orcapro:bim:tema-desenho"); else localStorage.setItem("orcapro:bim:tema-desenho", novo); } catch (e) {}
      this._aplicarDesenho();
      return novo;
    },
    _aplicarDesenho: function () {
      if (!this._raiz) return;
      this._raiz.setAttribute("data-rv-desenho", this.temaDesenho());
      if (this._opts && typeof this._opts.onTema === "function") this._opts.onTema(this.temaDesenho());
      try { this.pintarFita(); } catch (e) {}
    },
    /* ⚠ padrão CLARO: a interface nova trouxe os dois temas; quem nunca escolheu não pode abrir a versão e achar a planta e a tela escuras sem ter pedido */
    temaSalvo: function () {
      try { return localStorage.getItem("orcapro:bim:tema-revit") || "claro"; } catch (e) { return "claro"; }
    },
    telaCheia: function (on) {
      if (!this._raiz) return;
      var atual = this._raiz.getAttribute("data-rv-cheia") === "1";
      var novo = on == null ? !atual : !!on;
      this._raiz.setAttribute("data-rv-cheia", novo ? "1" : "0");
      if (typeof this._opts.onTelaCheia === "function") this._opts.onTelaCheia(novo);
      return novo;
    },
    /* mobile: abre/fecha a fita e a coluna lateral */
    alternarFita: function () {
      if (!this._raiz) return;
      var on = this._raiz.getAttribute("data-rv-fita") === "1";
      this._raiz.setAttribute("data-rv-fita", on ? "0" : "1");
      return !on;
    },
    alternarLateral: function () {
      if (!this._raiz) return;
      var on = this._raiz.getAttribute("data-rv-lateral") === "1";
      this._raiz.setAttribute("data-rv-lateral", on ? "0" : "1");
      return !on;
    },

    /* ================================================================
     * ESCONDER A COLUNA LATERAL — em QUALQUER tamanho de tela
     *
     * `alternarLateral` acima é a GAVETA do celular: ela só faz efeito
     * abaixo de 900px, onde a lateral é sobreposta. No computador a coluna
     * é fixa e come 268px — Propriedades e Navegador ocupando um quinto da
     * largura útil mesmo de quem só quer olhar o modelo.
     * A preferência é lembrada: quem escondeu não quer escolher de novo a
     * cada abertura.
     * ================================================================ */
    /* o menu "Painéis" (barra de título, fita › Vista › Interface do usuário e modo modelagem) */
    menuPaineis: function (ancora) {
      if (this._doca) return this._doca.menuGeral(ancora);
      return null;
    },
    alternarLateralFixa: function (on) {
      if (!this._raiz) return false;
      if (this._doca) return this._doca.lateralFixa(on);
      var atual = this._raiz.getAttribute("data-rv-lateral-off") === "1";
      var novo = on == null ? !atual : !!on;
      this._raiz.setAttribute("data-rv-lateral-off", novo ? "1" : "0");
      try { localStorage.setItem("orcapro:bim:lateral-off", novo ? "1" : "0"); } catch (e) {}
      if (typeof this._opts.onLayout === "function") this._opts.onLayout();
      return novo;
    },

    /* ================================================================
     * O PAINEL "FERRAMENTAS" (a gaveta onde abrem Instalações, Famílias,
     * Pranchas, Render…) — um painel como os outros: vive onde o usuário o
     * encaixar. A largura é lembrada POR FERRAMENTA: a Sondagem pede largura
     * (perfil ao lado do boletim), Pontos de vista cabe estreito — uma
     * largura só não serviria às duas.
     * ================================================================ */
    docaDireita: function () { return this._direita || null; },
    /* repinta as propriedades da vista (se é isso que está em Propriedades) */
    repintarVista: function () {
      if (!this._raiz) return;
      var p = this._estado.props;
      if (!p || p.daVista) this.pintarProps(null);
    },
    direita: function (on, chave, preferida) {
      if (!this._raiz) return;
      var r = this._raiz, abrir = !!on;
      if (abrir) {
        this._dirChave = chave || this._dirChave || "";
        var salvo = 0;
        try { salvo = +localStorage.getItem("orcapro:bim:direita-w:" + this._dirChave) || 0; } catch (e) {}
        var w = salvo || preferida || 440;
        this._dirLarg = this._limitarDir(w);
        r.style.setProperty("--rv-dir-w", this._dirLarg + "px");
      }
      var antes = r.getAttribute("data-rv-direita") === "1";
      r.setAttribute("data-rv-direita", abrir ? "1" : "0");
      /* a gaveta abriu ou fechou: o painel entra ou sai da zona onde mora */
      if (this._doca) {
        if (antes !== abrir) this._doca.sincronizar(abrir);
        else if (abrir) this._doca.aplicarTamanhos();
      }
      if (antes !== abrir && typeof this._opts.onLayout === "function") this._opts.onLayout();
    },
    /* REVESTIMENTOS (24/12/2026): painel encaixável como os outros, aberto e fechado pela fita, pela caixa de ferramentas e pela barra do Pintar.
       on nulo alterna; aberto ATRÁS de outra aba do mesmo quadro, o botão o traz para a frente em vez de fechar (parecia que o clique não fez nada) */
    revestAberto: function () { return !!(this._raiz && this._raiz.getAttribute("data-rv-revest") === "1"); },
    painelRevest: function (on) {
      var r = this._raiz, d = this._doca; if (!r || !this._revest || !global.BimRevestUI) return false;
      var aberto = this.revestAberto(), atras = aberto && this._revest.classList.contains("rv-pn-off"), novo = on == null ? (!aberto || atras) : !!on;
      r.setAttribute("data-rv-revest", novo ? "1" : "0");
      if (novo) global.BimRevestUI.montar(this._revest);
      if (d) { if (novo) d.mostrar("revest"); d.render(); d.aplicarTamanhos(); }
      try { if (R()) R().setAtivo("revestimentos", novo); this.pintarFita(); } catch (eRv) {}
      if (aberto !== novo && typeof this._opts.onLayout === "function") this._opts.onLayout();
      return novo;
    },
    _limitarDir: function (w) {
      var tot = (this._raiz && this._raiz.clientWidth) || (window.innerWidth || 1400);
      return Math.round(Math.max(280, Math.min(w, tot * 0.75)));
    },
    /* o tamanho da interface (letras e botões), sem mexer no 3D */
    escalaUi: function (f) {
      if (!this._raiz) return 1;
      if (f == null) { var a = parseFloat(this._raiz.style.getPropertyValue("--rv-ui")); return a > 0 ? a : 1; }
      f = Math.max(0.7, Math.min(1.3, +f || 1));
      this._raiz.style.setProperty("--rv-ui", String(f));
      try { localStorage.setItem("orcapro:bim:escala-ui", String(f)); } catch (e) {}
      if (typeof this._opts.onLayout === "function") this._opts.onLayout();
      return f;
    },

    /* ================================================================
     * MODO FOCO — só o modelo e a ferramenta
     *
     * "Tela cheia" (`data-rv-cheia`) só estica o quadro: a fita, a coluna
     * lateral, as abas e a barra de status continuam ocupando a tela. O
     * foco tira tudo isso e deixa o 3D com a barra da vista e o dock de
     * ferramentas do próprio visualizador — que é onde mora a ferramenta
     * selecionada.
     *
     * ⚠ SEMPRE COM SAÍDA À VISTA. Modo que se entra sem saber como sair é
     *   armadilha: entra junto um botão fixo no canto, e o Esc também sai.
     * ================================================================ */
    alternarFoco: function (on) {
      if (!this._raiz) return false;
      var atual = this._raiz.getAttribute("data-rv-foco") === "1";
      var novo = on == null ? !atual : !!on;
      /* ⚠ FOCO TRAVADO: sair do foco devolveria a fita inteira (Parede, Piso,
         "Gerar orçamento"…) numa janela que não pode gravar. A trava tem
         porta: o recado diz onde editar (a janela principal). */
      if (atual && !novo && this._focoTravado) {
        if (typeof UI !== "undefined" && UI.toast) UI.toast(this._focoTravado, "aviso");
        return true;
      }
      this._raiz.setAttribute("data-rv-foco", novo ? "1" : "0");
      /* o modo foco esconde a barra de status (onde mora o selo da versão): o selo flutuante entra/sai conforme o caso (js/autoupdate.js) */
      try { if (global.AutoUpdate && AutoUpdate.garantirSeloFlutuante) AutoUpdate.garantirSeloFlutuante(); } catch (eSvF) {}
      if (novo && !this._btnSairFoco) {
        var self = this;
        var b = el("button", "rv-foco-sair");
        b.type = "button";
        b.onclick = function () { self.alternarFoco(false); };
        this._raiz.appendChild(b);
        this._btnSairFoco = b;
        this._pintarSairFoco();
        /* MINI-ACESSO do modo modelagem: o que se usa o tempo todo, sem trazer a tela de volta */
        var mini = el("div", "rv-foco-mini");
        mini.setAttribute("role", "toolbar"); mini.setAttribute("aria-label", "Acesso rápido do modo modelagem");
        [{ ico: "voltar", dica: "Desfazer (Ctrl+Z)", fn: function () { self.executar("desfazer"); } },
         { ico: "avancar", dica: "Refazer (Ctrl+Y)", fn: function () { self.executar("refazer"); } },
         { ico: "camadas", dica: "Abrir Propriedades, Navegador ou a ferramenta por cima do 3D", menu: true }
        ].forEach(function (q) {
          var bt = el("button");
          bt.type = "button"; bt.title = q.dica; bt.setAttribute("aria-label", q.dica);
          bt.innerHTML = ico(q.ico, 15);
          bt.onclick = function () { if (q.menu) { if (self._doca) self._doca.menuGeral(bt, true); } else q.fn(); };
          mini.appendChild(bt);
        });
        this._raiz.appendChild(mini);
        this._focoMini = mini;
      }
      if (this._opts && typeof this._opts.onLayout === "function") this._opts.onLayout();
      return novo;
    },
    focoAtivo: function () { return !!(this._raiz && this._raiz.getAttribute("data-rv-foco") === "1"); },
    /* TRAVA O MODO FOCO (a janela do 3D da Simulação 4D, achado 40.4 da
       revisão da 1.2.98: ela é só visualização). `texto` é o recado que o
       botão do canto passa a mostrar e que sai quando alguém tenta sair do
       foco; "" destrava. */
    travarFoco: function (texto) {
      this._focoTravado = texto ? String(texto) : "";
      this._pintarSairFoco();
      return !!this._focoTravado;
    },
    _pintarSairFoco: function () {
      var b = this._btnSairFoco; if (!b) return;
      if (this._focoTravado) { b.innerHTML = "<span>" + esc(this._focoTravado) + "</span>"; b.title = this._focoTravado; }
      else { b.innerHTML = ico("fechar", 13) + "<span>Sair do foco (Esc)</span>"; b.title = ""; }
    }
  };

  global.BimShell = Shell;
  if (typeof module !== "undefined" && module.exports) module.exports = Shell;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
