/* =====================================================================
 * ui.js — Renderização (telas, abas, modais, toasts, tabelas)
 * Consome o estado de app.js e os cálculos de orcamento.js.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* O KIT DO PADRÃO DE TELA (js/modulo.js + ROTEIRO-MODULO.md, 08/10/2026).
     Resolvido na hora do uso, e não na carga: o index.html carrega o
     modulo.js antes deste arquivo, e as bancadas Node que montam só o ui.js
     num vm acham o mesmo kit pelo require. Sem kit, a tela falha em voz alta
     (não existe segunda versão "sem padrão" das telas). */
  function MOD() {
    if (typeof Modulo !== "undefined") return Modulo;
    if (global && global.Modulo) return global.Modulo;
    if (typeof require === "function") { try { return require("./modulo.js"); } catch (e) {} }
    throw new Error("js/modulo.js (kit do padrão de tela) não carregou");
  }

  var UI = {
    el: function (id) { return document.getElementById(id); },

    /* =================================================================
     * RÓTULO COM ÍCONE — título de modal, botão de rodapé e toast
     *
     * ⚠ POR QUE ISTO EXISTE (09/08/2026, v1.1.190 já na frota):
     * Esses três lugares são slots de TEXTO (`textContent` / `Util.esc`).
     * Quando os emoji viraram ícones próprios, passou-se a inlinar
     * `Icones.get(...)` — que devolve MARKUP — dentro deles. Resultado no
     * cliente: o título do modal virou o código-fonte do SVG, literalmente
     * `<svg class="ic-svg" viewBox="0 0 24 24" …> Composição 92543`.
     * São 50 títulos, 32 botões de rodapé e 46 toasts com o mesmo defeito.
     *
     * ⚠ E A CORREÇÃO NÃO PODE SER "DEIXAR O SVG PASSAR".
     * Por estes rótulos passa dado que não é nosso: nome de obra, e-mail e,
     * em uma dúzia de pontos, a mensagem de erro que o SERVIDOR devolveu
     * (`UI.toast(r.erro)`). Desescapar o trecho que "parece ícone" abriria
     * execução de script — provei que `<svg class="ic-svg"><animate
     * onbegin="…">` dispara.
     * Por isso aqui o ícone é REGENERADO a partir do nome (`data-ic`), nunca
     * recolado: mesmo que alguém digite o markup inteiro num campo, o pior
     * que acontece é aparecer um ícone da nossa própria biblioteca.
     * ================================================================= */
    _rotuloHtml: function (txt) {
      var s = String(txt == null ? "" : txt);
      if (typeof Icones === "undefined" || s.indexOf('class="ic-svg"') < 0) return Util.esc(s);
      var re = /<svg class="ic-svg" data-ic="([A-Za-z0-9_-]+)"[^>]*width="(\d+)"[^>]*>[\s\S]*?<\/svg>/g;
      var out = "", ultimo = 0, m;
      /* laço global: o ícone aparece no começo, no meio e às vezes três vezes
         no mesmo toast — uma versão ancorada em `^` cobriria só metade */
      while ((m = re.exec(s)) !== null) {
        out += Util.esc(s.slice(ultimo, m.index));
        out += (Icones.tem(m[1]) ? Icones.get(m[1], Number(m[2]) || 15) : "");
        ultimo = m.index + m[0].length;
      }
      return out + Util.esc(s.slice(ultimo));
    },
    _rotulo: function (el, txt) {
      var s = String(txt == null ? "" : txt);
      if (typeof Icones === "undefined" || s.indexOf('class="ic-svg"') < 0) { el.textContent = s; return; }
      el.innerHTML = this._rotuloHtml(s);
    },

    // ---------- Toast ----------
    /* `ms` (opcional): quanto tempo o recado fica na tela. Sem ele, os 2,6 s de
       sempre — os ~400 toasts do app continuam iguais.
       ⚠ EXISTE POR CAUSA DA RECUSA DA TRAVA DE CARIMBO (F2, 14/09/2026): o
       recado "Este orçamento foi alterado em outra janela… às 10:32:05. A sua
       última alteração não foi gravada…" tem ~190 caracteres, e em 2,6 s
       ninguém lê isso — a pessoa via uma faixa vermelha sumir e seguia
       achando que tinha salvo. Recado de dado NÃO gravado tem de durar o
       tempo de ler (App._msRecado). */
    /* ⚠ O DOCUMENTO QUE RECEBE O QUADRO E O RECADO. Com um painel do BIM
       levado para outra janela (Gestao._bimPopAbrir, window.__bimPop), o
       código do painel continua rodando AQUI — sem isto o quadro que ele
       abre e o recado que ele dá apareciam na janela de trás, no outro
       monitor, e a pessoa via o botão "não fazer nada". Vale a janela que
       está com o foco; sem janela de painel, é sempre este documento. */
    _docAlvo: function () {
      try {
        var w = window.__bimPop;
        if (w && !w.closed && w.document && w.document.hasFocus && w.document.hasFocus() && w.document.body) return w.document;
      } catch (e) {}
      return document;
    },
    toast: function (msg, tipo, ms) {
      var D = this._docAlvo();
      var wrap = D === document ? this.el("toasts") : D.getElementById("toasts");
      if (!wrap) wrap = this.el("toasts");
      /* com quadro aberto o recado vai para o topo (ver .toasts.sobre-modal em
         css/app.css): no canto de baixo ele tampava o rodapé do quadro */
      try { if (wrap && wrap.classList) wrap.classList.toggle("sobre-modal", !!D.getElementById("modal-bg")); } catch (eSm) {}
      var t = document.createElement("div");
      t.className = "toast " + (tipo || "");
      this._rotulo(t, msg);
      wrap.appendChild(t);
      /* ⚠ MENSAGEM DO CANTO NÃO FICA MAIS NA TELA (Rogério, 10/11/2026): o
         recado continua sendo montado em #toasts (as e2e e o toastJuntar leem
         o elemento), mas o contêiner nasce `silencioso` (CSS: opacity:0, sem
         clique) e o texto vai para o histórico do sino (UI.mensagens). A
         preferência "Mostrar as mensagens na tela" devolve o comportamento
         antigo. ⚠ Não é visibility:hidden de propósito: ele zera o
         `innerText`, que dezenas de e2e leem nos `.toast`. */
      try { this._silenciar(wrap); this._registrarMensagem(t, tipo); } catch (eMs) {}
      /* ⚠ DENTRO DO BIM O RECADO VAI PARA A BARRA DE STATUS (Rogério, 13/11/2026): balão verde de 5 linhas cobrindo a vista
         ("A modelagem que estava na obra… foi guardada como o projeto…") não tem lugar num programa de projeto. Com o BIM na
         tela, o recado vira uma linha fina embaixo (o texto inteiro fica no tooltip e no histórico do sino) e o balão nunca
         aparece. Com "Mostrar as mensagens na tela" LIGADO o balão volta (preferência vence), e erro/licença/quadro aberto sempre têm balão (abaixo). O elemento continua montado em #toasts (as e2e leem). */
      var dura = (typeof ms === "number" && ms > 0) ? ms : 2600;
      try {
        if (this._bimNaTela() && !this.mensagensNaTela()) {
          if (this._recadoForte(tipo, t.textContent, D)) {
            /* ⚠ 14/11/2026 (revisão): erro, aviso de licença/dado não gravado (pelo texto) e QUALQUER recado com quadro aberto continuam
               como balão — a barra de status fica atrás do quadro, e erro numa linha fina some. O balão forte vence o
               `silencioso` (CSS .tem-forte); os recados "ok" soltos continuam só na barra. */
            t.classList.add("toast-forte");
            if (wrap && wrap.classList) wrap.classList.add("tem-forte");
            setTimeout(function () { try { if (wrap && !wrap.querySelector(".toast-forte")) wrap.classList.remove("tem-forte"); } catch (e) {} }, dura + 400);
            if (/(^|\s)(erro|aviso|warn)(\s|$)/.test(String(tipo || ""))) global.BimShell.aviso(String(t.textContent || ""), tipo, ms);   /* erro/aviso forte também na barra */
          } else {
            if (wrap && wrap.classList) wrap.classList.add("silencioso");
            global.BimShell.aviso(String(t.textContent || ""), tipo, ms);
          }
        }
      } catch (eBim) {}
      setTimeout(function () { t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 250); }, dura);
    },

    /* o recado precisa de balão mesmo com o BIM na tela? erro, licença, dado não gravado, ou quadro aberto */
    _recadoForte: function (tipo, texto, D) {
      try { if (D && D.getElementById("modal-bg")) return true; } catch (e) {}
      /* ⚠ só "erro" — NÃO "aviso": são ~520 usos de "aviso" no app e a maioria é informativa ("Pranchas geradas… fora: Corte A…"); como balão
         eram 5 linhas sobre a vista (print 390 px, 14/11/2026). Aviso de licença e de dado não gravado são pegos pelo texto, abaixo. */
      if (/(^|\s)erro(\s|$)/.test(String(tipo || ""))) return true;
      return /(licen[cç]a|teste (gr[aá]tis )?(encerrado|terminou)|n[aã]o (foi |foram )?(salv|grav)|sem salvar|perd(eu|ido|a de)|falha ao salvar|n[aã]o salvou|n[aã]o ficou guardad|ficar guardad|fica guardad)/i.test(String(texto || ""));
    },

    /* o BIM está montado e visível? (então os recados vão para a barra de status dele) */
    _bimNaTela: function () {
      var B = global.BimShell, r = B && B._raiz;
      return !!(r && r.isConnected && r.getClientRects().length > 0 && typeof B.aviso === "function" && !this._docAlvoEhPopup());   /* (offsetParent é null em elemento position:fixed — a casca em tela cheia) */
    },
    _docAlvoEhPopup: function () { return this._docAlvo() !== document; },

    /* ---------- Mensagens guardadas no sino ---------- */
    mensagens: [],
    _erroNaoVisto: false,
    _chaveMsgTela: "orcapro:tela:mensagens:v1",
    /* preferência POR APARELHO (nunca em prefs, que sincroniza): "tela" = mostra
       os recados no canto como antes; qualquer outra coisa = silencioso */
    mensagensNaTela: function (novo) {
      if (arguments.length) {
        try { if (novo) window.localStorage.setItem(this._chaveMsgTela, "tela"); else window.localStorage.removeItem(this._chaveMsgTela); } catch (e) {}
        try { this._silenciar(document.getElementById("toasts")); } catch (e2) {}
        return !!novo;
      }
      try { return window.localStorage.getItem(this._chaveMsgTela) === "tela"; } catch (e3) { return false; }
    },
    _silenciar: function (wrap) {
      if (wrap && wrap.classList) wrap.classList.toggle("silencioso", !this.mensagensNaTela());
    },
    _registrarMensagem: function (el, tipo) {
      var tp = /(^|\s)erro(\s|$)/.test(String(tipo || "")) ? "erro" : (/(^|\s)ok(\s|$)/.test(String(tipo || "")) ? "ok" : "info");
      var d = new Date(), p2 = function (n) { return (n < 10 ? "0" : "") + n; };
      this.mensagens.unshift({ texto: String(el.textContent || ""), tipo: tp, hora: p2(d.getHours()) + ":" + p2(d.getMinutes()) });
      if (this.mensagens.length > 50) this.mensagens.length = 50;
      if (tp === "erro") { this._erroNaoVisto = true; this._pintarPontoErro(); }
      try { if (typeof AvisosUI !== "undefined" && AvisosUI.mensagensMudaram) AvisosUI.mensagensMudaram(); } catch (e) {}
    },
    _pintarPontoErro: function () {
      var b = document.querySelector("[data-avisos-abrir]");
      if (!b) return;
      b.classList.toggle("tem-erro", !!this._erroNaoVisto);
      b.setAttribute("aria-label", this._erroNaoVisto ? "Central de avisos — há mensagem de erro não vista" : "Central de avisos");
    },
    verMensagens: function () { this._erroNaoVisto = false; this._pintarPontoErro(); },
    limparMensagens: function () { this.mensagens.length = 0; this._erroNaoVisto = false; this._pintarPontoErro(); },

    /* ⚠ UM RECADO SÓ POR ASSUNTO (frente cf-grade, 16/09/2026). Roteiro do
       defeito (revisão da F6 e auditoria de tela da 1.2.80, galpão): cada
       gravação do cronograma soltava o seu toast. O Tab corrido pela grade do
       Gantt empilhou 12 toasts verdes (o modo executivo soma o "Modo
       executivo: o prazo passou…" do persistir); três arrastos seguidos
       deixaram três toasts de 560 × 115 px por 2,6 s em cima das barras que
       tinham acabado de mudar; o Desfazer mostrava dois. Quem edita em série
       perdia a vista do que estava editando.
       `toastMarca()` fotografa a pilha ANTES da ação; `toastJuntar(marca,
       chave, largura)` junta num toast só o que a ação criou e tira o toast
       anterior da MESMA chave (o recado velho sai, o novo fica).
       ⚠ Pela FOTO, e não por índice: a chamada de dentro (o caminho único)
       tira o recado anterior e os índices da de fora andariam. Chamadas
       aninhadas com a mesma chave dão o mesmo resultado.
       ⚠ Recado de erro vence: ele fica (com o tempo de leitura dele) e o resto
       entra no texto. ⚠ Texto puro ao juntar (textContent), nunca innerHTML:
       por aqui passa nome de obra e mensagem de servidor. */
    toastMarca: function () {
      var w = this.el("toasts");
      return (w && w.children) ? [].slice.call(w.children) : [];
    },
    toastJuntar: function (marca, chave, largura) {
      var w = this.el("toasts");
      if (!w || !w.children) return null;
      marca = marca || [];
      this._toastChave = this._toastChave || {};
      var todos = [].slice.call(w.children), novos = [], i;
      for (i = 0; i < todos.length; i++) if (marca.indexOf(todos[i]) < 0) novos.push(todos[i]);
      var velho = this._toastChave[chave];
      if (velho && velho.parentNode && novos.indexOf(velho) < 0) { try { velho.parentNode.removeChild(velho); } catch (eR) {} }
      this._toastChave[chave] = null;
      if (!novos.length) return null;
      var fica = null;
      for (i = 0; i < novos.length && !fica; i++) if (/(^|\s)erro(\s|$)/.test(novos[i].className)) fica = novos[i];
      for (i = 0; i < novos.length && !fica; i++) if (/(^|\s)ok(\s|$)/.test(novos[i].className)) fica = novos[i];
      fica = fica || novos[0];
      if (novos.length > 1) {
        var partes = [fica.textContent];
        for (i = 0; i < novos.length; i++) {
          if (novos[i] === fica) continue;
          partes.push(novos[i].textContent);
          try { novos[i].parentNode.removeChild(novos[i]); } catch (eX) {}
        }
        fica.textContent = partes.join(" · ");
      }
      fica.setAttribute("data-toast-chave", String(chave));
      if (Number(largura) > 0) fica.style.maxWidth = Number(largura) + "px";
      this._toastChave[chave] = fica;
      return fica;
    },
    /* ⚠ O RECADO ATUAL DA CHAVE DEIXA DE SER SUBSTITUÍVEL. Para um gesto que
       grava DUAS vezes (App._gxUp: o campo pendente e a soltura do arrasto).
       Roteiro do defeito (revisão adversarial da 1.2.81, MutationObserver no
       #toasts): "abc" digitado na Dur. da 2.2 sem Enter e a pessoa arrasta a
       4.3. A 1ª gravação recusava o "abc" com toast de erro e o registrava na
       chave "crono"; a 2ª (a soltura) juntava de novo e TIRAVA o toast anterior
       da mesma chave — erro incluído. Ele vivia 0 ms, ficava só o verde, e o
       campo fechava descartando o texto. Solto da chave, ele entra como "novo"
       na junção de fora do gesto, e lá o erro vence. */
    toastSoltar: function (chave) {
      if (this._toastChave) this._toastChave[chave] = null;
    },

    // ---------- Modal ----------
    modal: function (titulo, corpoHTML, rodapeBotoes, opcoes) {
      this.fecharModal();
      var bg = document.createElement("div");
      bg.className = "modal-bg"; bg.id = "modal-bg";
      /* ⚠ QUEM PEDE A LARGURA É O CONTEÚDO, NÃO CADA CHAMADOR. São ~140
         `UI.modal` no app: marcar um por um garantiria que o próximo modal com
         grade nasce apertado de novo, e ninguém ia lembrar da regra. Corpo com
         <table> é grade de itens/comparativo — o caso que os 760 px de antes
         cortavam (ver o comentário de `.modal.largo` em css/app.css).
         `data-modal-largo` fica como saída manual para o corpo que precisa de
         espaço sem ter tabela (ex.: duas colunas lado a lado). */
      var corpo = String(corpoHTML == null ? "" : corpoHTML);
      var largo = corpo.indexOf("<table") > -1 || corpo.indexOf("data-modal-largo") > -1;
      bg.innerHTML =
        '<div class="modal' + (largo ? " largo" : "") + '"><header><h2>' + this._rotuloHtml(titulo) + '</h2>' +
        '<span style="flex:1"></span><button class="btn ghost sm" data-fechar>' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></header>' +
        '<div class="body">' + corpoHTML + '</div>' +
        '<footer id="modal-footer"></footer></div>';
      /* ⚠ ANTES das janelas minimizadas (27/12/2026, Rogério): a minimizada continua na página, e a tela que se preenche procurando a própria
         raiz (querySelector/getElementById) acha a PRIMEIRA. Com a "Alvenaria estrutural" na pílula, abri-la de novo enchia a escondida e
         a nova ficava em branco. A que está à vista fica sempre na frente. */
      var corpoDoc = this._docAlvo().body, minz = corpoDoc.querySelector ? corpoDoc.querySelector(".modal-bg-min") : null;
      if (minz && minz.parentNode === corpoDoc) corpoDoc.insertBefore(bg, minz); else corpoDoc.appendChild(bg);
      /* o recado que JÁ estava na tela sobe para o topo e larga o clique (css/app.css .toasts.sobre-modal): senão o balão nascido antes do quadro tampava o rodapé dele */
      try { var twM = this._docAlvo().getElementById("toasts"); if (twM && twM.classList) twM.classList.add("sobre-modal"); } catch (eTw) {}
      var footer = bg.querySelector("#modal-footer");
      (rodapeBotoes || []).forEach(function (b) {
        var btn = document.createElement("button");
        btn.className = "btn " + (b.classe || "");
        UI._rotulo(btn, b.texto);
        btn.onclick = b.onClick;
        footer.appendChild(btn);
      });
      /* FECHAR NO CLIQUE-FORA SÓ QUANDO O GESTO COMEÇOU FORA.
         O navegador sintetiza o click no ANCESTRAL COMUM quando mousedown e
         mouseup têm alvos diferentes — selecionar o texto de um input
         arrastando e soltar fora da caixa disparava click no véu e fechava
         o modal, levando junto tudo que o usuário digitou (reproduzido:
         mousedown no #cp-descricao + mouseup fora = formulário perdido).
         Guardar o alvo do mousedown separa o clique real no fundo do
         acidente de seleção. */
      bg._downNoBg = false;
      bg.addEventListener("mousedown", function (e) { bg._downNoBg = (e.target === bg); });
      /* QUALQUER digitação marca o modal como "tem trabalho": a guarda vale
         para todo formulário do app sem precisar instrumentar um a um */
      bg.addEventListener("input", function () { bg._tocado = true; });
      bg.addEventListener("change", function () { bg._tocado = true; });
      bg.addEventListener("click", function (e) {
        /* ⚠ O ALVO DE UM TOQUE SOBRE ÍCONE NUNCA É O BOTÃO.
           `data-fechar` está no <button>, mas o conteúdo dele é um <svg>
           inline: o alvo do evento é o <svg> ou o <path>, jamais o <button>
           que os contém. Com a comparação direta, o ✕ só fechava quando o
           clique caía no anel de padding em volta do ícone de 15px — no mouse
           o usuário tem hover e acerta a borda; no dedo o alvo é o centro, e
           o modal simplesmente não fechava. Subir a árvore com `closest`
           resolve, e `getAttribute` no fallback cobre navegador sem closest. */
        var alvoFechar = null;
        try { alvoFechar = e.target.closest ? e.target.closest("[data-fechar]") : null; } catch (eC) {}
        if (!alvoFechar) {
          var n = e.target;
          while (n && n !== bg) { if (n.hasAttribute && n.hasAttribute("data-fechar")) { alvoFechar = n; break; } n = n.parentNode; }
        }
        var fechar = !!alvoFechar || (e.target === bg && bg._downNoBg);
        if (!fechar) return;
        /* v1.1.235 — modal BLOQUEANTE (o do teste grátis): fechar deixaria o
           app numa tela branca, porque o gate aborta o boot antes do render */
        if (bg.dataset && bg.dataset.semFecharFora === "1") return;
        /* a confirmação é SÓ para gesto do usuário (véu/✕). Fluxos de salvar
           fecham por UI.fecharModal() direto e não podem ganhar pergunta. */
        if (UI.temTrabalhoNaoSalvo() &&
            !window.confirm("Há informações não salvas neste formulário. Fechar e perder o que foi preenchido?")) return;
        UI.fecharModal();
      });
      /* JANELAS (16/11/2026): o modal de verdade continua modal (véu + foco), mas ganha a barra padrão —
         arrastar pelo título e maximizar/restaurar (js/janelas.js) */
      try { if (typeof JanelasFlut !== "undefined" && JanelasFlut.decorarModal) JanelasFlut.decorarModal(bg, titulo, opcoes); } catch (eJn) {}
      return bg;
    },
    /* "sujo" = usuário digitou algo no modal aberto. Um modal pode refinar
       com UI.modalSujo(fn) — fn decide (ex.: criador de composição, que
       re-renderiza o corpo e perderia o _tocado do DOM). */
    _modalDirty: null,
    _modalConsulta: false,
    /* modalSujo REFINA PARA CIMA, nunca rebaixa: o fn do criador lia um
       estado que só sincroniza no "Próximo →", e digitar no passo 1 ficava
       DESPROTEGIDO (o fn dizia limpo e vencia o _tocado do DOM). Agora é
       fn() OU _tocado. Modal somente-consulta (busca, detalhamento) usa
       modalConsulta(): nunca pergunta — pergunta falsa treina o usuário a
       dar OK no reflexo e corrói a que protege de verdade. */
    modalSujo: function (fn) { this._modalDirty = fn || null; this._modalConsulta = false; },
    modalConsulta: function () { this._modalDirty = null; this._modalConsulta = true; },
    /* O modal do "Analítico do item" (13/11/2026): leitura (nunca pergunta ao fechar)
       + a classe `an-modal`, que dá a ele largura própria (até 1100 px), cabeçalho
       e rodapé fixos e a tabela rolando só na vertical (css/app.css, bloco `.an`).
       Largura/altura moram no CSS, não em `style.maxWidth` solto por chamador. */
    modalAnalitico: function (bg) {
      this.modalConsulta();
      var m = bg && bg.querySelector ? bg.querySelector(".modal") : null;
      if (m) m.className += " an-modal";
      return bg;
    },
    temTrabalhoNaoSalvo: function () {
      var m = this.el("modal-bg"); if (!m) return false;
      if (this._modalConsulta) return false;
      var fnDiz = false;
      try { fnDiz = !!(this._modalDirty && this._modalDirty()); } catch (e) {}
      return fnDiz || !!m._tocado;
    },
    fecharModal: function () { this._modalDirty = null; this._modalConsulta = false; var m = this.el("modal-bg"); if (m) m.remove();
      try { var twF = this._docAlvo().getElementById("toasts"); if (twF && twF.classList && !this._docAlvo().getElementById("modal-bg")) twF.classList.remove("sobre-modal"); } catch (eTw) {} },
    /* ⚠ o MINIMIZADO (js/janflut.js troca o id para modal-bg-min) NÃO sai aqui: abrir outro modal por cima (ex.: o "?" dos
       atalhos) não pode jogar fora o formulário nem deixar a promessa do chamador pendurada. Ele fica na pílula. */

    // LOTE 5: overlay de carregamento p/ operações longas (analítico 17MB, IA).
    // Sem isso o app parece travado e a primeira impressão morre ali.
    /* `opts.botao` = { rotulo, aoClicar }: uma saída para a espera longa (ex.: "Parar a IA" do Escopo).
       ⚠ O botão vai FORA da caixa, embaixo dela: quem troca o texto do aviso no meio do caminho
       (setTxt/setTxtE do Escopo) acha o texto em `#ui-loading > 1º filho > último nó` — um botão dentro
       da caixa viraria o último nó e o texto deixaria de andar. */
    loading: function (msg, opts) {
      this.loadingFim();
      if (!document.getElementById("ui-loading-css")) {
        var s = document.createElement("style"); s.id = "ui-loading-css";
        s.textContent = "@keyframes uiSpin{to{transform:rotate(360deg)}}";
        document.head.appendChild(s);
      }
      var d = document.createElement("div");
      d.id = "ui-loading";
      d.style.cssText = "position:fixed;inset:0;background:rgba(10,29,57,.5);z-index:9999;display:flex;align-items:center;justify-content:center";
      d.innerHTML = '<div style="background:#fff;border-radius:12px;padding:18px 26px;font-weight:600;color:#1e293b;box-shadow:0 18px 50px rgba(0,0,0,.3);display:flex;gap:12px;align-items:center">' +
        '<span style="width:18px;height:18px;border:3px solid #cbd5e1;border-top-color:var(--aco,#1463c6);border-radius:50%;display:inline-block;animation:uiSpin .8s linear infinite"></span>' +
        Util.esc(msg || "Carregando…") + "</div>";
      if (opts && opts.botao) {
        d.style.flexDirection = "column"; d.style.gap = "12px";
        var b = document.createElement("button");
        b.type = "button"; b.id = "ui-loading-botao";
        b.style.cssText = "background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 16px;font-weight:600;color:#1e293b;cursor:pointer";
        b.textContent = opts.botao.rotulo || "Parar";
        b.onclick = function () {
          b.disabled = true; b.textContent = "Parando…";
          try { if (opts.botao.aoClicar) opts.botao.aoClicar(); } catch (e) { try { console.error("[loading] botão:", e); } catch (e2) {} }
        };
        d.appendChild(b);
      } else {
        /* ⚠ SAÍDA DE EMERGÊNCIA: o aviso cobre a tela inteira. Chamada que fica pendurada (servidor de IA que não
           responde, rede que caiu no meio) deixava a pessoa presa atrás dele, sem nenhum botão, até fechar o app.
           Passado o tempo, aparece "Fechar este aviso" — a operação segue por baixo e responde quando puder. */
        setTimeout(function () {
          try {
            if (!d.parentNode || d.querySelector("#ui-loading-sair")) return;
            var sair = document.createElement("button");
            sair.type = "button"; sair.id = "ui-loading-sair";
            sair.style.cssText = "background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 16px;font-weight:600;color:#1e293b;cursor:pointer";
            sair.textContent = "Está demorando — fechar este aviso";
            sair.onclick = function () { if (d.parentNode) d.parentNode.removeChild(d); };
            d.style.flexDirection = "column"; d.style.gap = "12px";
            d.appendChild(sair);
          } catch (eS) {}
        }, this.LOADING_SAIDA_MS || 120000);
      }
      document.body.appendChild(d);
    },
    loadingFim: function () { var d = document.getElementById("ui-loading"); if (d) d.remove(); },

    /* A MARCA DO ORÇAPRO (aprovada em 23/12/2026: três barras em volume, a última azul). Cor fixa: é marca.
       Vem de RA-Equipe/marketing/marca-nativbim/final/OrçaPRO/icone-pequeno.svg (até 48 px).
       ⚠ Fica inline (e não <img>) porque o CSS e a e2e da vitrine miram `.logo > svg` e `.sb-top svg`.
       ⚠ "@" vira um nome novo a cada chamada: duas marcas com o mesmo id de gradiente, a primeira escondida, apagam a segunda. */
    _marcaSeq: 0,
    marcaOrca: function (t) {
      var id = "opm" + (++UI._marcaSeq) + "-";
      return '<svg class="op-marca" width="' + (t || 34) + '" height="' + (t || 34) + '" viewBox="0 0 512 512" style="flex:none" aria-hidden="true" focusable="false">' +
        ('<defs><linearGradient id="@x0" gradientUnits="userSpaceOnUse" x1="337.4" y1="116.7" x2="337.4" y2="370.7"><stop offset="0" stop-color="#1d4480"/><stop offset="1" stop-color="#132c52"/></linearGradient><linearGradient id="@x1" gradientUnits="userSpaceOnUse" x1="280.6" y1="88.3" x2="398.0" y2="86.4"><stop offset="0" stop-color="#b4d2ff"/><stop offset="1" stop-color="#95bfff"/></linearGradient><linearGradient id="@x2" gradientUnits="userSpaceOnUse" x1="337.4" y1="116.7" x2="337.4" y2="370.7"><stop offset="0" stop-color="#5699ff"/><stop offset="1" stop-color="#3780f0"/></linearGradient><linearGradient id="@x3" gradientUnits="userSpaceOnUse" x1="254.1" y1="238.8" x2="254.1" y2="412.3"><stop offset="0" stop-color="#0b1e3a"/><stop offset="1" stop-color="#040c1a"/></linearGradient><linearGradient id="@x4" gradientUnits="userSpaceOnUse" x1="197.3" y1="210.4" x2="314.7" y2="208.5"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#d3e1f2"/></linearGradient><linearGradient id="@x5" gradientUnits="userSpaceOnUse" x1="254.1" y1="238.8" x2="254.1" y2="412.3"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6eef8"/></linearGradient><linearGradient id="@x6" gradientUnits="userSpaceOnUse" x1="170.8" y1="356.6" x2="170.8" y2="454.0"><stop offset="0" stop-color="#0b1e3a"/><stop offset="1" stop-color="#040c1a"/></linearGradient><linearGradient id="@x7" gradientUnits="userSpaceOnUse" x1="114.0" y1="328.2" x2="231.4" y2="326.3"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#d3e1f2"/></linearGradient><linearGradient id="@x8" gradientUnits="userSpaceOnUse" x1="170.8" y1="356.6" x2="170.8" y2="454.0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6eef8"/></linearGradient><linearGradient id="@xb" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#1c4c80"/><stop offset="1" stop-color="#0a1d39"/></linearGradient></defs><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@xb)"/><rect x="6" y="6" width="500" height="500" rx="112" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="10"/><polygon points="337.4,370.7 337.4,116.7 280.6,88.3 280.6,342.3" fill="url(#@x0)" stroke="url(#@x0)" stroke-width=".6" stroke-linejoin="round"/><polygon points="337.4,116.7 398.0,86.4 341.2,58.0 280.6,88.3" fill="url(#@x1)" stroke="url(#@x1)" stroke-width=".6" stroke-linejoin="round"/><polygon points="337.4,370.7 398.0,340.4 398.0,86.4 337.4,116.7" fill="url(#@x2)" stroke="url(#@x2)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,412.3 254.1,238.8 197.3,210.4 197.3,384.0" fill="url(#@x3)" stroke="url(#@x3)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,238.8 314.7,208.5 257.9,180.1 197.3,210.4" fill="url(#@x4)" stroke="url(#@x4)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,412.3 314.7,382.1 314.7,208.5 254.1,238.8" fill="url(#@x5)" stroke="url(#@x5)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,454.0 170.8,356.6 114.0,328.2 114.0,425.6" fill="url(#@x6)" stroke="url(#@x6)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,356.6 231.4,326.3 174.6,297.9 114.0,328.2" fill="url(#@x7)" stroke="url(#@x7)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,454.0 231.4,423.7 231.4,326.3 170.8,356.6" fill="url(#@x8)" stroke="url(#@x8)" stroke-width=".6" stroke-linejoin="round"/>').replace(/@/g, id) + "</svg>";
    },

    // ---------- Topbar ----------
    _temaEscuro: function () { try { return document.documentElement.getAttribute("data-tema") === "dark"; } catch (e) { return false; } },
    botaoTemaHtml: function () {
      var esc = this._temaEscuro();
      return '<button class="topo-ic-btn topo-tema" type="button" data-acao="tema-alternar" aria-pressed="' + (esc ? "true" : "false") + '" aria-label="Tema escuro" title="' + (esc ? "Voltar ao tema claro" : "Usar o tema escuro") + '">' +
        (typeof Icones !== "undefined" ? Icones.solo(esc ? "lua" : "sol", 18) : (esc ? "☾" : "☀")) + "</button>";
    },
    /* Põe o(s) botão(ões) de tema do topo de acordo com o <html>. Idempotente: pode ser chamado a qualquer hora (App.aplicarTema chama). */
    sincronizarTema: function () {
      if (typeof document === "undefined" || !document.querySelectorAll) return;
      var esc = this._temaEscuro(), bs = document.querySelectorAll(".topo-tema");
      for (var i = 0; i < bs.length; i++) {
        bs[i].setAttribute("aria-pressed", esc ? "true" : "false");
        bs[i].setAttribute("title", esc ? "Voltar ao tema claro" : "Usar o tema escuro");
        if (typeof Icones !== "undefined") bs[i].innerHTML = Icones.solo(esc ? "lua" : "sol", 18);
      }
    },
    renderTopbar: function (usuario) {
      function appInstalado() { try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (eI) { return false; } }
      var plano = usuario.plano || "FREE";
      var freeCls = plano === "FREE" ? "free" : "";
      var admin = usuario.papel !== "usuario"; // sub-usuário não vê ações de dono (empresa/licença/backup)
      var deptoLbl = (usuario.departamento && typeof Gestao !== "undefined" && Gestao.rot) ? Gestao.rot(Gestao.P.departamento, usuario.departamento) : (usuario.departamento || "usuário");
      return '' +
        '<button class="topbar-burger" data-acao="menu" aria-label="Menu de módulos" title="Módulos">☰</button>' +
        '<div class="logo" style="display:flex;align-items:center;gap:10px">' +
          /* ⚠ MARCA (23/12/2026): o desenho mora em UI.marcaOrca, uma vez só. Mudar a marca é mudar juntos: UI.marcaOrca, img/logo-icon.svg,
             loja/logo-icon.svg, js/obravitrine.js (barras) e os PNG/ICO. */
          ((typeof Produto !== "undefined" && Produto.ehCplpro()) ? Produto.seloHtml(34) : UI.marcaOrca(34)) +
          '<div style="display:flex;flex-direction:column;line-height:1.05">' + CONFIG.marca.logoTexto + '<small>' + CONFIG.marca.slogan + '</small></div>' +
        '</div>' +
        '<span class="spacer"></span>' +
        /* licença só do NativBIM: o selo diz "NativBIM", não o "PRO" da conta (ela não tem o OrçaPRO inteiro) */
        '<span class="badge-plano ' + freeCls + '">' + ((typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela()) ? "NativBIM" : (CONFIG.planos[plano] ? CONFIG.planos[plano].nome : plano)) + '</span>' +
        /* ⚠ INSTALAR COMO APP MORA NA BARRA, NÃO FLUTUANDO — e não some.
           O botão anterior era um balão no canto inferior direito que (a) só
           nascia no evento `beforeinstallprompt`, que NÃO EXISTE no iOS, então
           iPhone e iPad nunca viam; (b) tinha um ✕ que gravava dispensa
           PERMANENTE em localStorage — um clique sem querer e ele não voltava
           nunca mais; e (c) disputava o canto com o FAB do BIM.
           Aqui ele é parte da barra: aparece sempre que o app NÃO está
           instalado, em qualquer aparelho, e desaparece sozinho quando passa
           a rodar em modo standalone — que é o único motivo legítimo de
           sumir. */
        (function () {
          if (appInstalado()) return "";
          return '<button class="topo-ic-btn topo-instalar" data-acao="instalar-app" aria-label="Instalar o OrçaPRO como aplicativo" title="Instalar o OrçaPRO IA como aplicativo — ícone na tela inicial, tela cheia e abre offline">' +
            (typeof Icones !== "undefined" ? Icones.get("baixar", 15) : "") + '<span class="topo-instalar-txt">Instalar app</span></button>';
        })() +
        /* ⚠ A BUSCA É UM BOTÃO COM CARA DE CAMPO (14/12/2026). Continua abrindo a MESMA busca universal (Ctrl+K, js/busca-ui.js) — o clique
           é tratado pelo `[data-busca-abrir]` do App. Um <input> de verdade aqui obrigaria a duplicar o campo do overlay e perderia o
           foco ao abrir; o botão diz, para o leitor de tela, que abre um diálogo. Abaixo de 1024 px o CSS esconde o texto e sobra o ícone. */
        '<button class="topo-ic-btn topo-busca" data-busca-abrir aria-haspopup="dialog" aria-label="Buscar obras, orçamentos e documentos (Ctrl+K)" title="Busca universal — pule pra qualquer obra, orçamento ou ação (Ctrl+K)">' + (typeof Icones !== 'undefined' ? Icones.solo('buscar', 17) : '') + '<span class="topo-busca-txt">Buscar obras, orçamentos e documentos</span><span class="topo-kbd">Ctrl+K</span></button>' +
        /* TEMA CLARO/ESCURO EM 1 CLIQUE. O ícone mostra o tema de AGORA (sol = claro, lua = escuro) e `aria-pressed` diz se o escuro está
           ligado. ⚠ O topo é redesenhado a cada render, mas o tema muda SEM render (App.alternarTema só troca o atributo do <html>):
           quem mantém o botão em dia é `UI.sincronizarTema()`, chamado por `App.aplicarTema` — por qualquer caminho que o tema mude. */
        /* ⚠ SELO DA VERSÃO (20/12/2026, pedido do Rogério): "v1.2.591" sempre à vista, em TODOS os módulos, junto do tema e do sino. Com versão
           nova pronta ganha o ↻ (clicar aplica; não clicar = entra na próxima abertura) — ver AutoUpdate.seloHtml em js/autoupdate.js. Substitui o
           "· v…" que morava no pé do logo (escondido na cara nova e quando o menu lateral está à vista). O estado é refeito pelo
           AutoUpdate.sincronizarSelos; o clique é tratado pelo data-acao "versao-selo" do App. */
        ((typeof AutoUpdate !== "undefined" && AutoUpdate.seloHtml) ? AutoUpdate.seloHtml("topo-selo") : "") +
        UI.botaoTemaHtml() +
        (function () {
          var n = (typeof AvisosUI !== "undefined") ? AvisosUI.contar() : 0;
          return '<button class="topo-ic-btn' + (UI._erroNaoVisto ? ' tem-erro' : '') + '" data-avisos-abrir aria-label="' + (UI._erroNaoVisto ? 'Central de avisos — há mensagem de erro não vista' : 'Central de avisos') + '" title="Central de avisos — medições a aprovar, tarefas atrasadas, restrições e atrasos do cronograma das obras">' + (typeof Icones !== "undefined" ? Icones.solo("sino", 17) : "") +
            (n ? '<span class="aviso-badge">' + (n > 99 ? "99+" : n) + "</span>" : "") + "</button>";
        })() +
        '<div class="topbar-conta">' +
          '<button class="conta-btn" data-acao="conta" aria-label="Conta e configurações" title="Conta e configurações">' +
            /* A MARCA DE QUEM ESTA USANDO, NAO A NOSSA.
               O logo da empresa ja existia e so aparecia nos impressos. Na
               barra do topo ele diz, o dia inteiro, de quem e aquele sistema —
               que e o que faz o cliente sentir que o programa e da empresa
               dele. Sem logo, cai no ⚙ de sempre: nada quebra. */
            /* o tamanho desta imagem NÃO depende só do css/app.css: veja
               UI.chaoDeEstilo(), no fim deste arquivo — ele existe porque um
               tablet do cliente abriu o logo em 1200px por causa de folha de
               estilo velha presa no cache do service worker */
            (function () {
              var lg = (typeof Empresa !== "undefined" && Empresa.logo) ? Empresa.logo() : "";
              if (lg) return '<img class="conta-logo" src="' + lg + '" alt="">';
              return '<span class="conta-ic">' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>';
            })() +
            /* ⚠ O NOME QUE APARECE AQUI É O DA EMPRESA DO CLIENTE.
               `usuario.empresa` vem da CONTA/licença — no cliente que comprou,
               isso mostrava o nome de quem vendeu o sistema, não o dele. Ele
               abria o próprio OrçaPRO e via outra empresa na barra o dia
               inteiro. O nome certo é o que ele cadastrou em ⚙ Empresa, que é
               o mesmo que já sai nos documentos (Empresa.nomeDoc). */
            '<span class="conta-nome">' + Util.esc(
              (typeof Empresa !== "undefined" && Empresa.nomeDoc && Empresa.nomeDoc()) || usuario.empresa
            ) + '</span>' +
            /* e a foto de QUEM esta logado: sem foto, as iniciais — melhor que
               um bonequinho generico, porque a pessoa se reconhece de relance */
            (function () {
              var f = (typeof Empresa !== "undefined" && Empresa.fotoUsuario) ? Empresa.fotoUsuario() : "";
              /* ⚠ `usuario.nome` cai na EMPRESA quando o dono nao preencheu o
                 proprio nome — era o circulo do topo mostrando as iniciais da
                 razao social. `Auth.nome()` ja resolve pessoa antes de empresa. */
              var quem = (typeof Auth !== "undefined" && Auth.nome && Auth.nome()) || usuario.empresa || usuario.email || "";
              if (f) return '<img class="conta-foto" src="' + f + '" alt="" title="' + Util.esc(quem) + '">';
              var ini = (typeof Empresa !== "undefined" && Empresa.iniciais) ? Empresa.iniciais(quem) : "?";
              return '<span class="conta-foto ini" title="' + Util.esc(quem) + '">' + Util.esc(ini) + '</span>';
            })() +
            '<span class="conta-ca">▾</span>' +
          '</button>' +
          '<div class="conta-drop">' +
            '<div class="conta-cab"><b>' + Util.esc(usuario.empresa) + '</b><span>' + (function () {
              /* o cabecalho do menu responde "quem sou eu nesta conta": a
                 empresa em cima, a PESSOA embaixo. O dono so via o e-mail. */
              var pes = (typeof Auth !== "undefined" && Auth.nomePessoal) ? Auth.nomePessoal() : "";
              /* ⚠ o separador só entra quando há os DOIS lados. A conta de
                 demonstração não tem e-mail, e a primeira versão desta linha
                 deixava um "Rogério Souza ·" com o ponto pendurado no vazio. */
              if (admin) return Util.esc([pes, usuario.email].filter(Boolean).join(' · '));
              return Util.esc(pes || usuario.nome || usuario.email) + ' · ' + Util.esc(deptoLbl);
            })() + '</span></div>' +
            (function () {
              if (!admin) return "";
              var lic = (typeof Licenca !== "undefined") ? Licenca.status() : null;
              if (!lic) return "";
              var lbl, alerta = false;
              // LOTE 5: trial 7 dias completo — mostra o tempo restante e acende no fim
              if (lic.trial && lic.ativo) { lbl = "Teste grátis: " + (lic.rotulo || "") + " restantes"; alerta = (lic.restanteMs || 0) < 2 * 86400000; }
              else if (lic.trial && lic.pendente) { lbl = "Confirme telefone e e-mail para testar"; alerta = true; }
              else if (lic.trial) { lbl = "Teste encerrado (ativar licença)"; alerta = true; }
              else if (lic.expirada) { lbl = "Licença vencida"; alerta = true; }
              else if (lic.suspensa) { lbl = "Licença suspensa (pagamento)"; alerta = true; }
              else if (lic.outroDispositivo) { lbl = "Ativada em outra máquina"; alerta = true; }
              else if (lic.revalidar) { lbl = "Reconecte para validar"; alerta = true; }
              else if (lic.diasRestantes != null) { lbl = "Licença: " + lic.diasRestantes + " dias"; alerta = lic.diasRestantes <= 7; }
              else lbl = "Licenciado";
              return '<button class="conta-item' + (alerta ? " alerta" : "") + '" data-acao="licenca"><span>' + (typeof Icones !== 'undefined' ? Icones.get('chave', 15) : '') + '</span>' + Util.esc(lbl) + '</button>';
            })() +
            (admin ? '<button class="conta-item" data-acao="empresa"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>Dados da empresa</button>' : '') +
            /* o usuário comum com a permissão `editaGestao` (marcada pelo admin em
               Usuários) vê SÓ este campo dos Dados da empresa — ver Auth.podeEditarGestao */
            (!admin && usuario.editaGestao === true ? '<button class="conta-item" data-acao="gestao-empresa"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>Planejamento e gestão</button>' : '') +
            '<button class="conta-item" data-acao="tabelas"><span>' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + '</span>Tabelas de preço</button>' +
            (admin ? '<button class="conta-item" data-acao="nuvem"><span>' + (typeof Icones !== 'undefined' ? Icones.get('nuvem', 15) : '') + '</span>Nuvem — sincronizar aparelhos</button>' : '') +
            (admin && typeof LicitacaoFilaUi !== 'undefined' ? '<button class="conta-item" data-acao="fila-certamepro"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + '</span>Fila do CertamePRO</button>' : '') +
            (admin ? '<button class="conta-item" data-acao="celular"><span>' + (typeof Icones !== 'undefined' ? Icones.get('celular', 15) : '') + '</span>Usar no celular ou tablet</button>' : '') +
            (admin ? '<button class="conta-item" data-acao="backup"><span>' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + '</span>Backup dos dados</button>' : '') +
            /* ⚠ Em tela estreita o "Instalar app" da barra não cabe e o CSS o esconde (css/app.css, ≤600 px): este item é o caminho que sobra,
               para qualquer usuário. Acima de 600 px o CSS esconde o item, para não haver dois. */
            (appInstalado() ? '' : '<button class="conta-item conta-instalar" data-acao="instalar-app"><span>' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + '</span>Instalar app neste aparelho</button>') +
            '<button class="conta-item" data-acao="minha-foto"><span>' + (typeof Icones !== 'undefined' ? Icones.get('pessoa', 15) : '') + '</span>Meu perfil — nome e foto</button>' +
            '<button class="conta-item" data-acao="tema"><span>' + (typeof Icones !== 'undefined' ? Icones.get('paleta', 15) : '') + '</span>Tema do aplicativo</button>' +
            '<button class="conta-item" data-acao="atualizar"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + '</span>Buscar atualização</button>' +
            /* ⚠ SÓ NA MÁQUINA DE QUEM IMPLANTA. `PreviewCli.disponiveis()` lê o
               catálogo privado (venda/perfis-clientes.js), que não vai em pacote
               nenhum — no cliente a lista é vazia e este item não existe. É o
               mesmo tipo de gate do Painel de Apresentação: o segredo é o
               arquivo ausente, não uma flag que dê para ligar. */
            ((typeof PreviewCli !== "undefined" && PreviewCli.disponiveis().length && !PreviewCli.ativo())
              ? '<div class="conta-sep"></div><button class="conta-item" data-acao="previa-abrir"><span>'
                + (typeof Icones !== 'undefined' ? Icones.get('olho', 15) : '') + '</span>Ver a versão de um cliente</button>'
              : '') +
            '<div class="conta-sep"></div>' +
            '<button class="conta-item sair" data-acao="logout"><span>' + (typeof Icones !== 'undefined' ? Icones.get('porta', 15) : '') + '</span>Sair</button>' +
            '<div class="conta-sep"></div>' +
            '<div style="padding:4px 12px 6px;font-size:11.5px;color:var(--texto-fraco);text-align:center">' + Util.esc(CONFIG.marca.nomeProduto || "OrçaPRO IA") + ' · <b>v' + Util.esc(CONFIG.versao) + '</b></div>' +
          '</div>' +
        '</div>';
    },

    // ---------- Atualizar tabelas (backend sinapi-fetcher) ----------
    renderAtualizar: function (info) {
      if (!info.online) {
        return '<div class="vazio card">⚠️ <b>Backend offline.</b><br>O atualizador automático usa o servidor <b>sinapi-fetcher</b> do ERP (porta 3040). ' +
          'Ligue o ERP/servidor e tente de novo — ou use <b>' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + ' Tabelas</b> / <b>' + (typeof Icones !== 'undefined' ? Icones.get('importar', 15) : '') + ' Importar base SINAPI</b> para subir o arquivo manualmente.</div>';
      }
      var html = '<p>Backend <b style="color:var(--verde,#16a34a)">conectado</b> · base atual no app: <b>' + Util.esc(info.atual || "—") + ' / ' + Util.esc(info.uf) + '</b></p>';
      if (info.desatualizado) {
        html += '<div class="card" style="border-color:var(--amarelo,#f59e0b)">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Competência mais nova disponível na Caixa: <b>' + Util.esc(info.ultimaOficial || info.ultimaCache) + '</b></div>';
      } else {
        html += '<div class="muted mb">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Sua base está na competência mais recente.</div>';
      }
      html += '<h3 style="margin:12px 0 6px">Competências prontas no cache</h3>';
      if (info.cacheMeses.length) {
        html += '<div class="flex" style="flex-wrap:wrap;gap:8px">' + info.cacheMeses.map(function (m) {
          return '<button class="btn sm ' + (m === info.atual ? "" : "primary") + '" data-atz-carregar="' + Util.esc(m) + '">' + (m === info.atual ? "✔ " : "⬇ ") + Util.esc(m) + '</button>';
        }).join("") + '</div>';
      } else { html += '<p class="muted">Nenhuma no cache.</p>'; }
      if (info.ultimaOficial && info.cacheMeses.indexOf(info.ultimaOficial) === -1) {
        html += '<h3 style="margin:14px 0 6px">Baixar da Caixa</h3>' +
          '<button class="btn sm success" data-atz-baixar="' + Util.esc(info.ultimaOficial) + '">' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + ' Baixar ' + Util.esc(info.ultimaOficial) + ' (30–60s)</button>';
      }
      return html;
    },

    /* ==================================================================
     * BASES PRONTAS — uma linha por banco, dirigida pelo CATÁLOGO.
     *
     * ⚠ AQUI MORAVAM TRÊS DOS QUATRO CAMINHOS DE INSTALAÇÃO. Eram cinco
     * botões `data-inclusa` com o caminho do arquivo escrito na mão, mais um
     * bloco de selects para o SETOP (`carregar-setop`) e outro para a GOINFRA
     * (`carregar-goinfra`) — cada um com a sua ideia de qual é o padrão. Foi
     * assim que a GOINFRA acabou com DOIS defaults para o mesmo dado: um no
     * `<option>` desta tela e outro no `|| "onerada"` do handler.
     *
     * Agora a lista sai de BasesCat: os eixos de variante, os rótulos, o
     * arquivo e o peso vêm todos da mesma fonte que o Passo 3 do assistente
     * usa. Banco novo no catálogo aparece aqui sozinho; banco sem fonte não
     * aparece de jeito nenhum, porque nem está no catálogo.
     * ================================================================== */
    _basesProntas: function (lista, srv) {
      if (typeof BasesCat === "undefined") return '<p class="muted">Catálogo de bancos indisponível.</p>';
      var inst = {};
      (lista || []).forEach(function (b) { inst[b.fonte] = b; });
      /* o que o servidor anunciou na última consulta: é daqui que saem as UFs
         do SICRO e da SINAPI desonerada. Sem isso, a linha aparece sem opção
         de Local — que é o certo: não se oferece estado que não foi publicado. */
      srv = srv || {};
      var ctxSrv = {
        instaladas: inst,
        sicroUfs: (srv.sicroUfs || []).map(function (u) { return { v: u, r: u }; }),
        sinapiDesUfs: (srv.sinapiDesoneradaUfs || []).map(function (u) { return { v: u, r: u }; })
      };
      /* COMPETÊNCIA da desonerada e do SICRO (licitação): "" = a mais recente,
         que se atualiza sozinha; um mês = FIXADA (Bases.instalarCompetencia).
         As opções são só os meses que alguma fonte DIZ ter — o disco (/__bases),
         o anúncio do servidor, o acervo do espelho, a instalada. Mês do edital
         que não aparece aqui ainda pode existir: o painel "Bases exigidas pelo
         edital" procura o mês exato nas três fontes. */
      if (typeof BasesCat !== "undefined" && BasesCat.competenciasConhecidas) {
        var fatosC = { instaladas: lista || [], servidor: srv,
          disco: (typeof App !== "undefined" && App._basesDisco) || null, espelho: (typeof App !== "undefined" && App._espelhoStatus) || null };
        var opsComp = function (id) {
          var cs = BasesCat.competenciasConhecidas(id, "", fatosC);
          return cs.length ? [{ v: "", r: "Mais recente" }].concat(cs.map(function (c) { return { v: c, r: BasesCat.fmtVersao(c) + " (fixa)" }; })) : [];
        };
        ctxSrv.sinapiDesComps = opsComp("SINAPI_DES");
        ctxSrv.sicroComps = opsComp("SICRO");
      }
      var ic = (typeof Icones !== "undefined") ? Icones.get("estoque", 15) : "";
      var linhas = BasesCat.CATALOGO.filter(function (e) {
        return !e.principal && !(e.entrega && e.entrega.autoral);
      }).map(function (e) {
        var jaTem = inst[e.id];
        var av = BasesCat.avaliar(e, ctxSrv);
        var eixos = (e.eixos || []).filter(function (x) { return BasesCat.opcoesDoEixo(e, x, ctxSrv).length > 1; });
        var selects = eixos.map(function (ex) {
          var atual = (jaTem && jaTem.sel && jaTem.sel[ex.id]) || ex.padrao;
          /* largura travada: com dois eixos (SETOP, AGETOP) os selects em
             tamanho natural empurravam o botão para a linha de baixo e a
             lista perdia o alinhamento de coluna */
          return '<select id="tabi-' + Util.esc(e.id) + "-" + Util.esc(ex.id) + '" class="btn sm" style="padding:5px;max-width:150px" ' +
            'aria-label="' + Util.esc(ex.rotulo + " de " + e.nome) + '">' +
            BasesCat.opcoesDoEixo(e, ex, ctxSrv).map(function (o) {
              return '<option value="' + Util.esc(o.v) + '"' + (String(o.v) === String(atual) ? " selected" : "") + ">" + Util.esc(o.r || o.v) + "</option>";
            }).join("") + "</select>";
        }).join("");
        /* a competência FIXADA aparece na linha: sem isto, "SICRO · 01/2026"
           fixado para uma licitação e "SICRO · 01/2026" que ainda não atualizou
           seriam a mesma frase — e só um dos dois anda sozinho */
        var fixada = jaTem && jaTem.sel && jaTem.sel.competencia;
        return '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 0;border-bottom:1px dashed var(--linha)">' +
          '<b style="font-size:12.5px;min-width:92px">' + Util.esc(e.nome) + "</b>" +
          '<span class="muted" style="font-size:11.5px;flex:1;min-width:150px">' + Util.esc(e.localRotulo || (jaTem && jaTem.uf) || e.uf) +
          " · " + Util.esc(BasesCat.fmtVersao(av.versao) || "—") +
          (fixada ? ' <b data-fixada="' + Util.esc(e.id) + '" title="Competência fixada (licitação): a atualização automática não troca o mês. Para voltar a atualizar, reinstale com Mais recente.">· fixada</b>' : "") +
          (e.pesoMb ? " · " + String(e.pesoMb).replace(".", ",") + " MB" : "") + "</span>" +
          selects +
          '<button class="btn sm ' + (jaTem ? "" : "primary") + '" data-instalar="' + Util.esc(e.id) + '">' + ic + " " +
          (jaTem ? "Reinstalar" : "Instalar") + "</button></div>";
      }).join("");
      return '<p class="muted" style="font-size:12px;margin:-2px 0 8px">O app tenta primeiro a versão mais nova no servidor da RA e cai no arquivo que veio no pacote se estiver sem internet.</p>' +
        '<div style="margin-bottom:6px">' + linhas + "</div>";
    },

    /* ==================================================================
     * FONTES POR ASSINATURA DO ÓRGÃO (leva K, 10/11/2026) — FDE, EMOP e afins.
     * A RA não distribui estas tabelas (sem licença de redistribuição): a empresa
     * contrata no site do órgão e importa o arquivo DELE, que fica só na conta
     * dela. Dirigido por BasesCat.ASSINATURAS — fonte nova entra sozinha.
     * ================================================================== */
    _assinaturas: function (lista) {
      if (typeof BasesCat === "undefined" || !BasesCat.ASSINATURAS || !BasesCat.ASSINATURAS.length) return "";
      var inst = {};
      (lista || []).forEach(function (b) { inst[String(b.fonte).toUpperCase()] = b; });
      var linhas = BasesCat.ASSINATURAS.map(function (e) {
        var a = e.assinatura || {}, b = inst[e.id], o = b && b.assinatura;
        var precos = (a.precos && a.precos.length)
          ? '<ul class="assin-precos">' + a.precos.map(function (p) { return "<li><b>" + Util.esc(p.produto) + ":</b> " + Util.esc(p.valores) + "</li>"; }).join("") + "</ul>"
          : "";
        var rodapePreco = (a.precos && a.precos.length ? "Preço informado, visto em " + Util.esc(a.precoVistoEm) + " (confira no site: pode ter mudado). " : "") + Util.esc(a.precoNota || "");
        var status;
        if (b) {
          status = '<span class="assin-ok">Importada: <b>' + (b.total || 0).toLocaleString("pt-BR") + "</b> itens"
            + (b.competencia ? " · " + Util.esc((BasesCat.fmtVersao(b.competencia)) || b.competencia) : "") + "</span>"
            + ((typeof BasesAssinatura !== "undefined" && o) ? '<small class="assin-origem">' + Util.esc(BasesAssinatura.textoOrigem(o)) + ". Fica só nesta conta.</small>" : "");
        } else {
          status = '<span class="muted">Ainda não importada nesta conta.</span>';
        }
        return '<div class="assin-lin" data-assin="' + Util.esc(e.id) + '">' +
          '<div class="assin-topo"><span class="pill ' + Util.esc(e.id.toLowerCase()) + '">' + Util.esc(e.nome) + '</span>' +
          '<span class="selo-assin">Assinatura do órgão</span>' +
          '<small class="muted">' + Util.esc(e.orgao) + "</small></div>" +
          '<p class="assin-pede"><b>O que o órgão pede:</b> ' + Util.esc(a.pede || "") + "</p>" +
          precos + (rodapePreco ? '<p class="assin-nota">' + rodapePreco + "</p>" : "") +
          '<div class="assin-acoes">' +
          '<button class="btn sm ' + (b ? "" : "primary") + '" data-acao="assin-contratar" data-id="' + Util.esc(e.id) + '">Contratar no site</button>' +
          '<button class="btn sm ' + (b ? "primary" : "") + '" data-acao="assin-importar" data-id="' + Util.esc(e.id) + '">Importar meu arquivo</button>' +
          '<input type="file" id="assin-file-' + Util.esc(e.id) + '" accept=".xlsx,.xls,.csv" style="display:none" aria-label="Arquivo da ' + Util.esc(e.nome) + '">' +
          "</div>" + '<div class="assin-status">' + status + "</div></div>";
      }).join("");
      return '<h3 style="margin:18px 0 6px">Fontes por assinatura do órgão</h3>' +
        '<p class="muted" style="font-size:12px;margin:-2px 0 8px">Estas tabelas o órgão só entrega a quem assina. Cada empresa usa a <b>sua</b> assinatura: contrate no site, baixe o arquivo da sua área e importe aqui. O arquivo <b>fica só nesta conta</b> — o OrçaPRO não o envia a servidor nenhum e não o repassa a outra empresa.</p>' +
        linhas;
    },

    // ---------- Tabelas de Preço (multi-base) ----------
    /* ===================================================================
     * O RASTRO DA VARREDURA DIÁRIA
     *
     * A varredura sempre existiu (1×/dia, 9s após o boot), mas era MUDA: sem
     * novidade ela não dizia nada, e "não avisou" é indistinguível de "não
     * rodou". A pergunta que chegou — "dá pra fazer o sistema varrer sozinho?"
     * — era, na verdade, esta: não dava pra VER que ele já varria.
     *
     * Aqui a tela mostra o que cada fonte respondeu na última passada. Sem
     * inventar: quando não há registro, diz que ainda não rodou nesta máquina.
     * =================================================================== */
    _linhaVarredura: function () {
      if (typeof Atualizacao === "undefined" || !Atualizacao.ultimaVarredura) return "";
      var v = Atualizacao.ultimaVarredura();
      var box = function (txt, cor) {
        return '<div style="font-size:11.5px;padding:7px 10px;border-radius:8px;margin:0 0 10px;' +
          'background:var(--surface-2);border-left:3px solid ' + (cor || "var(--linha-forte)") + '">' + txt + '</div>';
      };
      if (!v) {
        return box('<b>Varredura automática:</b> ainda não rodou nesta máquina. Ela dispara sozinha ' +
          '9 segundos depois de abrir o app, <b>uma vez por dia</b> — reabrir no mesmo dia não repete.');
      }
      var quando = Atualizacao.fmtData(v.dia);
      try {
        var hoje = new Date().toISOString().slice(0, 10);
        if (v.dia === hoje) quando = "hoje";
      } catch (e) {}
      var p = ['<b>Última varredura:</b> ' + Util.esc(quando) +
               ' · base instalada ' + Util.esc(Atualizacao.fmtComp(v.instalada)) +
               (v.uf ? " / " + Util.esc(v.uf) : "")];

      if (v.servidor && v.servidor.competencia) {
        p.push('servidor OrçaPRO: <b>' + Util.esc(Atualizacao.fmtComp(v.servidor.competencia)) + '</b>' +
          (v.servidor.publicadoEm ? " (no ar desde " + Util.esc(Atualizacao.fmtData(v.servidor.publicadoEm)) + ")" : ""));
      } else {
        p.push('servidor OrçaPRO: <span style="color:#b45309">não respondeu</span>');
      }

      if (v.espelho && v.espelho.competencia) {
        p.push('espelho do app: <b>' + Util.esc(Atualizacao.fmtComp(v.espelho.competencia)) + '</b>' +
          (v.espelho.temUf === false ? ' <span style="color:#b45309">(sem esta UF)</span>' : ""));
      } else if (v.espelho) {
        p.push('espelho do app: <span style="color:#b45309">não respondeu</span>');
      }

      if (v.fetcher && v.fetcher.online) {
        var mn = v.fetcher.ultimaOficial || v.fetcher.ultimaCache;
        p.push('fetcher local: <b>' + Util.esc(mn ? Atualizacao.fmtComp(mn) : "—") + '</b>');
      } else if (v.fetcher) {
        p.push('fetcher local: fora do ar');
      }

      var cor = "var(--linha-forte)";
      if (v.basePropria) {
        p.push('<span style="color:#b45309">você usa uma base PRÓPRIA importada — a atualização oficial não mexe nela</span>');
        cor = "#b45309";
      } else if (v.aplicou) {
        p.push('<b style="color:var(--verde)">aplicou ' + Util.esc(Atualizacao.fmtComp(v.aplicou.de)) + ' → ' +
          Util.esc(Atualizacao.fmtComp(v.aplicou.para)) + '</b> (' + (v.aplicou.itens || 0).toLocaleString("pt-BR") + ' itens, via ' +
          /* ⚠ MAPA, e não um ternário. A versão anterior perguntava só "é
             fetcher?" e mandava todo o resto para "servidor" — então a
             atualização que veio do ESPELHO aparecia na tela como "via
             servidor", justamente na linha que existe para dizer de onde o
             preço veio. Fonte nova entra no mapa; o que não estiver nele
             aparece cru, e não disfarçado de outra coisa. */
          ({ fetcher: "fetcher local", espelho: "espelho do app", servidor: "servidor OrçaPRO" }[v.aplicou.fonte] || v.aplicou.fonte) + ')');
        cor = "var(--verde)";
        /* o descasamento preço × insumo aparece AQUI, não só no toast que
           passou: é a tela onde a pessoa vem conferir de onde vem o número. */
        if (v.aplicou.insumosEm) {
          p.push('<span style="color:#b45309">atenção: o detalhamento de insumos continua na ' +
            Util.esc(Atualizacao.fmtComp(v.aplicou.insumosEm)) + ' — o unitário da linha e a soma dos insumos não vão fechar até o analítico alcançar</span>');
          cor = "#b45309";
        }
      } else if (v.erro) {
        p.push('<span style="color:#b45309">' + Util.esc(v.erro) + '</span>');
        cor = "#b45309";
      } else {
        p.push("nada novo — você já está na mais recente que as três fontes conhecem");
      }
      return box(p.join(" · "), cor) + this._avisoAtraso();
    },

    /* ===================================================================
     * "ESTAR ATRÁS DO CALENDÁRIO" NÃO É "ESTAR ATRASADO"
     *
     * A primeira versão media só a distância em meses até o mês corrente e
     * gritava "a coleta parou" a partir de dois. Errado, e provado na tela do
     * usuário: em 05/09/2026, com a 07/2026 instalada — que é a MAIS NOVA QUE
     * A CAIXA PUBLICOU —, o app acusava "2 meses atrás, a coleta parou".
     *
     * O calendário não serve sozinho porque a CAIXA publica a competência M
     * por volta do dia 11 do mês M+2:
     *     07/2026 → publicada em 11/08/2026
     *     06/2026 → publicada em 10/07/2026
     * Ou seja, a distância NORMAL oscila entre 1 e 2 todo mês. Um limiar de
     * dois acusa falha em metade dos dias do ano.
     *
     * O sinal honesto é outro: comparar a competência instalada com a MAIS
     * NOVA QUE QUALQUER FONTE CONHECE, que a varredura já registrou.
     *   · alguma fonte tem coisa mais nova  → o aviso diz por que ainda não
     *     entrou (base própria, ou a falha da última tentativa automática);
     *   · você está na mais nova que existe → não é atraso seu, e calar é o
     *     certo. Só volta a avisar se ATÉ as fontes estiverem velhas demais,
     *     porque aí quem parou foi a coleta lá atrás;
     *   · nunca varreu nesta máquina → sobra o calendário, com folga de três
     *     meses (um ciclo inteiro perdido), nunca dois.
     * =================================================================== */
    _avisoAtraso: function () {
      if (typeof Atualizacao === "undefined" || !Atualizacao.mesesAtras) return "";
      var comp = (typeof Sinapi !== "undefined") ? Sinapi.competencia : "";
      var n = Atualizacao.mesesAtras(comp);
      if (n == null) return "";
      var inst = Atualizacao._normComp(comp);

      /* a mais nova que qualquer fonte anunciou na última varredura */
      var maisNova = "";
      var v = Atualizacao.ultimaVarredura ? Atualizacao.ultimaVarredura() : null;
      if (v) {
        [v.servidor && v.servidor.competencia,
         v.espelho && v.espelho.competencia,
         v.fetcher && (v.fetcher.ultimaOficial || v.fetcher.ultimaCache)]
          .forEach(function (c) {
            c = Atualizacao._normComp(c || "");
            if (c && c > maisNova) maisNova = c;
          });
      }

      var caixa = function (txt, cor, fundo) {
        return '<div style="font-size:11.5px;padding:8px 10px;border-radius:8px;margin:0 0 10px;' +
          'background:' + fundo + ';border-left:3px solid ' + cor + '">' + txt + '</div>';
      };

      /* 1) EXISTE COISA MAIS NOVA — o único caso em que a pessoa pode agir */
      if (maisNova && maisNova > inst) {
        /* sem botão (01/10/2026): o texto diz POR QUE ainda não entrou —
           base própria (a oficial nunca passa por cima) ou falha da última
           tentativa — em vez de mandar clicar num botão que não existe mais */
        if (v && v.basePropria) {
          return caixa('<b>Você usa uma base SINAPI própria</b> (competência <b>' + Util.esc(Atualizacao.fmtComp(inst)) +
            '</b>). A oficial já está na <b>' + Util.esc(Atualizacao.fmtComp(maisNova)) + '</b>, mas nunca passa por cima de uma base que você importou. ' +
            'Para voltar à oficial: <b>Importar base própria</b> → <b>Voltar para a oficial</b>.',
            "#b45309", "rgba(234,88,12,.09)");
        }
        return caixa('<b>Existe competência mais nova.</b> Você está na <b>' +
          Util.esc(Atualizacao.fmtComp(inst)) + '</b> e já saiu a <b>' + Util.esc(Atualizacao.fmtComp(maisNova)) +
          '</b>. O app aplica sozinho na próxima abertura' +
          (v && v.erro ? ' — a última tentativa falhou: ' + Util.esc(v.erro) : '') + '.',
          "#b45309", "rgba(234,88,12,.09)");
      }

      /* 2) VOCÊ ESTÁ NA MAIS NOVA QUE EXISTE — calar é o certo.
            Só reclama quando até as fontes estão velhas: aí a coleta parou
            mesmo, e o silêncio é que seria o erro. */
      if (maisNova && maisNova === inst) {
        if (n < 3) return "";
        return caixa('<b>A coleta da SINAPI parou em algum lugar.</b> A competência instalada é a <b>' +
          Util.esc(Atualizacao.fmtComp(inst)) + '</b>, e <b>nenhuma das fontes conhece nada mais novo</b> — ' +
          'mas ela é de ' + n + ' meses atrás e a SINAPI é publicada mensalmente. ' +
          'Isso não significa que você está em dia: significa que ninguém está buscando na CAIXA. ' +
          'Orçamento fechado com preço desta idade fica defasado.',
          "#dc2626", "rgba(220,38,38,.09)");
      }

      /* 3) AINDA NÃO VARREU nesta máquina — sobra o calendário, e com folga:
            a distância normal oscila entre 1 e 2, então só três acusa. */
      if (n < 3) return "";
      return caixa('<b>Base possivelmente atrasada.</b> A competência instalada é a <b>' +
        Util.esc(Atualizacao.fmtComp(inst)) + '</b> — ' + n + ' meses atrás do mês corrente, e a SINAPI é ' +
        'publicada mensalmente. A varredura ainda não rodou nesta máquina para dizer se existe algo mais novo; ' +
        'ela roda sozinha alguns segundos depois de abrir o app (é preciso estar conectado à internet).',
        "#b45309", "rgba(234,88,12,.09)");
    },

    renderTabelas: function (lista) {
      var rows = (lista || []).map(function (b) {
        /* v1.1.203 — a VARIANTE carregada aparece aqui. Sem isto, uma SETOP
           instalada na região Central e outra em Triângulo eram
           indistinguíveis na tela, e como só existe UMA cópia de cada banco
           no app, era impossível saber qual preço estava valendo. */
        var varTxt = "";
        try {
          if (b.sel && typeof BasesCat !== "undefined") {
            var e = BasesCat.get(b.catId || b.fonte), p = [];
            Object.keys(b.sel).forEach(function (k) {
              var v = b.sel[k];
              if (e) (e.eixos || []).forEach(function (ex) {
                if (ex.id !== k) return;
                (ex.opcoes || []).forEach(function (o) { if (String(o.v) === String(v)) v = o.r; });
              });
              if (v) p.push(v);
            });
            if (p.length) varTxt = '<small style="display:block;opacity:.7">' + Util.esc(p.join(" · ")) + "</small>";
          }
        } catch (eV) {}
        var comp = (typeof BasesCat !== "undefined" && BasesCat.fmtVersao) ? (BasesCat.fmtVersao(b.competencia) || "—") : (b.competencia || "—");
        /* ⚠ desativada por estar em OUTRA UF não é o mesmo que desmarcada
           pelo usuário — e o checkbox mostra a ESCOLHA, não a circunstância */
        var porUf = b.inativaPorUf ? '<small style="display:block;color:#b45309">silenciada: base de ' + Util.esc(b.uf || "?") + ', a atual é outra UF</small>' : "";
        return '<tr><td><span class="pill ' + (b.cor || "proprio") + '">' + Util.esc(b.label) + '</span>' + varTxt + '</td>' +
          '<td>' + Util.esc(comp + " / " + (b.uf || "—")) + '</td>' +
          '<td class="num">' + (b.total || 0).toLocaleString("pt-BR") + '</td>' +
          '<td><label style="cursor:pointer"><input type="checkbox" data-base-toggle="' + Util.esc(b.fonte) + '"' + (b.ativaUsuario !== false ? " checked" : "") + '> ativa</label>' + porUf + '</td>' +
          '<td class="right">' + (b.fonte === "PROPRIA" ? '<button class="btn sm" data-acao="minhas-composicoes">' + (typeof Icones !== 'undefined' ? Icones.get('checklist', 15) : '') + ' ver itens</button> ' : '') +
            (b.fonte !== "SINAPI" ? '<button class="btn sm danger" data-base-remover="' + Util.esc(b.fonte) + '">remover</button>' : '') + '</td></tr>';
      }).join("");
      var fontes = (typeof Bases !== "undefined" && Bases.META) ? Object.keys(Bases.META).filter(function (k) { return k !== "SINAPI"; }) : ["SICRO", "SEINFRA", "SETOP", "ORSE", "SUDECAP", "SBC", "PROPRIA"];
      var opts = fontes.map(function (x) { var m = (typeof Bases !== "undefined" && Bases.META && Bases.META[x]) || {}; return '<option value="' + x + '">' + Util.esc(m.label || x) + '</option>'; }).join("");
      // v1.1.122 — Central de Atualização: 1 botão por banco; o servidor OrçaPRO
      // responde a competência mais recente e QUANDO entrou no ar. Sem novidade,
      // a resposta é honesta: "sem atualização — a última é a de tal data".
      var _icT = function (n) { return (typeof Icones !== "undefined") ? Icones.get(n, 14) : ""; };
      var compSin = (typeof Atualizacao !== "undefined" && Atualizacao.fmtComp) ? Atualizacao.fmtComp(Sinapi.competencia) : (Sinapi.competencia || "—");
      /* Os bancos que TÊM canal de atualização saem do catálogo (quem declara
         `chaveStatus`), não de um array escrito aqui — era a quarta cópia da
         mesma informação, e foi por causa dela que a GOINFRA precisava de um
         desvio próprio no handler. */
      var comCanal = (typeof BasesCat !== "undefined")
        ? BasesCat.CATALOGO.filter(function (e) { return e.chaveStatus && !e.principal; })
        : [];
      /* ⚠ SEM BOTÃO "VERIFICAR ATUALIZAÇÃO" (01/10/2026, pedido do Rogério:
         "isso tem que subir automaticamente"). A SINAPI e toda base que o
         servidor anuncia se atualizam na varredura diária
         (Atualizacao.checarAuto / _varrerExtras); a linha só INFORMA. O que
         ela não pode é calar uma falha: o resultado da última atualização
         automática de cada base aparece aqui, inclusive o erro. */
      var vEx = (typeof Atualizacao !== "undefined" && Atualizacao.ultimaVarreduraExtras) ? Atualizacao.ultimaVarreduraExtras() : null;
      var resExtra = function (id) {
        var r = vEx && (vEx.itens || []).filter(function (i) { return i.id === id; })[0];
        if (!r) return "";
        var quando = (typeof Atualizacao !== "undefined" && Atualizacao.fmtData) ? Atualizacao.fmtData(vEx.dia) : vEx.dia;
        var fc = function (c) { return (typeof Atualizacao !== "undefined" && Atualizacao.fmtComp) ? Atualizacao.fmtComp(c) : c; };
        return r.ok
          ? '<span style="flex-basis:100%;font-size:11.5px;color:var(--verde)">Atualizada sozinha em ' + Util.esc(quando) + ': ' + Util.esc(fc(r.de)) + ' → ' + Util.esc(fc(r.para)) + '.</span>'
          : '<span style="flex-basis:100%;font-size:11.5px;color:#b45309">A atualização automática de ' + Util.esc(quando) + ' (' + Util.esc(fc(r.de)) + ' → ' + Util.esc(fc(r.para)) + ') falhou: ' + Util.esc(r.erro || "erro") + '. A base atual foi mantida; o app tenta de novo amanhã.</span>';
      };
      var auto = '<span class="muted" style="margin-left:auto;font-size:11.5px">' + _icT("ciclo") + 'atualiza sozinha</span>';
      var atuLinhas = '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--linha)">' +
        '<span class="pill sinapi">SINAPI</span><span style="font-size:12.5px">competência ativa: <b>' + Util.esc(compSin) + '</b> · ' + Util.esc(String(Sinapi.uf || "")) + '</span>' +
        auto +
        '<button class="btn sm ghost" data-acao="importar-sinapi" title="Usar uma tabela SINAPI sua (preços negociados). Base própria não é atualizada sozinha.">' + _icT("importar") + 'Importar base própria</button></div>';
      comCanal.forEach(function (e) {
        var inst = (lista || []).filter(function (b) { return String(b.fonte).toUpperCase() === e.id; })[0];
        var comp = inst ? (BasesCat.fmtVersao(inst.competencia) || "—") : "";
        /* fixada (licitação): o "atualiza sozinha" seria mentira — a varredura
           não toca nela (Atualizacao.planoExtras) */
        var fix = inst && inst.sel && inst.sel.competencia;
        atuLinhas += '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--linha)">' +
          '<span class="pill ' + Util.esc((inst && inst.cor) || "proprio") + '">' + Util.esc(e.nome) + '</span>' +
          '<span style="font-size:12.5px">' + (inst ? "competência ativa: <b>" + Util.esc(comp) + "</b> · " + Util.esc(inst.uf || "") : '<span class="muted">não instalada — instale nos botões ' + (typeof Icones !== 'undefined' ? Icones.get('estoque', 15) : '') + ' abaixo</span>') + '</span>' +
          (inst ? (fix ? '<span class="muted" style="margin-left:auto;font-size:11.5px">competência fixada — não atualiza sozinha</span>' : auto) : '') +
          (inst && !fix ? resExtra(e.id) : '') + '</div>';
      });
      return '<h3 style="margin:0 0 6px;display:flex;align-items:center">' + _icT("reimportar") + 'Atualização dos bancos de preço</h3>' +
        '<p class="muted" style="font-size:12px;margin:0 0 8px">As tabelas se atualizam <b>sozinhas</b>, <b>1× por dia</b>, ao abrir o app: quando sai competência nova da SINAPI (onerada e desonerada), do SICRO, ORSE, DER-ES Edificações (antigo IOPES) ou GOINFRA, o app baixa e aplica sem você clicar em nada. Uma base <b>própria</b> que você importou nunca é substituída.</p>' +
        this._linhaVarredura() +
        '<div style="margin-bottom:16px">' + atuLinhas + '</div>' +
        '<p class="muted mb">Habilite/priorize bancos de preço. A busca de itens varre todas as bases <b>ativas</b> (badge mostra a origem). A SINAPI continua padrão.</p>' +
        '<table class="tbl"><thead><tr><th>Base</th><th>Competência/UF</th><th class="num">Itens</th><th>Status</th><th></th></tr></thead><tbody>' +
        (rows || '<tr><td colspan="5">—</td></tr>') + '</tbody></table>' +
        '<h3 style="margin:18px 0 8px;display:flex;align-items:center">' + _icT("mais") + 'Criar composição própria</h3>' +
        '<p class="muted" style="font-size:12px;margin:-2px 0 8px">Monte a SUA composição (código PROP-XXXX): informações gerais + estrutura de insumos pescada das bases reais, com custo no seu método de cálculo. O <b>agente especialista</b> propõe a estrutura pela referência oficial mais parecida — nada é inventado e tudo passa por um checklist duro antes de gravar.</p>' +
        '<button class="btn primary" data-acao="criar-composicao" style="margin-bottom:10px">' + _icT("escopo") + 'Criar composição própria</button>' +
        this._assinaturas(lista) +
        '<h3 style="margin:18px 0 8px">Importar base extra</h3>' +
        '<p class="muted" style="font-size:12px;margin:-2px 0 8px">Carregue a <b>planilha oficial da base do seu estado</b> (EMOP-RJ, CPOS/FDE-SP, ORSE-SE, AGETOP-GO…). O detector reconhece as colunas (código, descrição, unidade, custo) sozinho — nada é inventado.</p>' +
        '<div class="row"><div class="field"><label>Fonte</label><select id="tab-fonte">' + opts + '</select></div>' +
        '<div class="field"><label>UF (opcional)</label><input id="tab-uf" placeholder="MG"></div></div>' +
        '<div class="field"><label>Arquivo (planilha oficial: Excel .xlsx/.xls, CSV, ou JSON do fetcher)</label><input type="file" id="tab-file" accept=".xlsx,.xls,.json,.csv,.txt"></div>' +
        '<div class="field"><label>ou cole o conteúdo (JSON, ou CSV: Código;Descrição;Custo)</label><textarea id="tab-text" rows="3"></textarea></div>' +
        '<h3 style="margin:18px 0 6px">' + (typeof Icones !== 'undefined' ? Icones.get('estoque', 15) : '') + ' Bases prontas (1 clique)</h3>' +
        this._basesProntas(lista, (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) || null) +
        '<h3 style="margin:18px 0 6px">' + (typeof Icones !== 'undefined' ? Icones.get('pasta', 15) : '') + ' Escanear pasta inteira (de uma vez)</h3>' +
        '<p class="muted" style="font-size:12px">Pasta DENTRO do projeto do ERP (ex.: <b>mg-01-2026</b> = SICRO-MG). O fetcher parseia TUDO (composições com MO/MAT/EQ + materiais + equipamentos + mão de obra) e organiza no multi-base sozinho.</p>' +
        '<div class="row"><div class="field"><label>Pasta</label><input id="scan-pasta" value="mg-01-2026"></div>' +
        '<div class="field"><label>UF</label><input id="scan-uf" placeholder="MG (auto)"></div>' +
        '<div class="field"><label>Competência</label><input id="scan-mes" placeholder="2026-01 (auto)"></div></div>' +
        '<div class="flex" style="align-items:center;gap:12px"><label style="cursor:pointer"><input type="checkbox" id="scan-deson"> com desoneração</label>' +
        '<button class="btn sm primary" data-acao="escanear-pasta">' + (typeof Icones !== 'undefined' ? Icones.get('pasta', 15) : '') + ' Escanear e organizar</button></div>' +
        /* ⚠ OS RECADOS DE "ARMAZENAMENTO CHEIO" MANDAVAM A PESSOA PARA CÁ, E
           ESTA SEÇÃO NÃO EXISTIA (achado de 10/10/2026). Quem preenche é o
           App.abrirTabelas (a estimativa do navegador é assíncrona). */
        '<h3 id="tab-saude-h" style="margin:18px 0 6px">Saúde do armazenamento</h3>' +
        '<div id="tab-saude"><p class="muted" style="font-size:12px">Medindo…</p></div>';
    },
    /* A Saúde do armazenamento: onde está cada coisa e o que tem teto.
       `sd` = Store.saude(empresa); `es` = Store.espaco() (null = o navegador
       não sabe responder). Texto puro escapado — nada vem cru para o HTML. */
    renderSaudeArmazenamento: function (sd, es) {
      sd = sd || {}; var idb = sd.idb || {};
      var nome = function (e) { return (typeof Store !== "undefined" && Store.nomeEntidade) ? Store.nomeEntidade(e) : e; };
      var lista = function (l) {
        return (l || []).map(function (x) { return '<li>' + Util.esc(nome(x.chave)) + ' — ' + Number(x.kb || 0).toLocaleString("pt-BR") + ' KB</li>'; }).join("");
      };
      var mb = function (b) { return (Math.round(b / 104857.6) / 10).toLocaleString("pt-BR"); };
      var h = '<div style="font-size:12.5px;line-height:1.5">';
      h += '<p style="margin:0 0 6px"><b>Banco de dados do aparelho</b> (onde ficam orçamentos, obras, diário, BIM…): ' +
        (idb.ativo ? 'ativo — ' + Number(idb.tamanhoKB || 0).toLocaleString("pt-BR") + ' KB em ' + (idb.entidades || 0) + ' lista(s).'
                   : '<b style="color:#b45309">indisponível nesta sessão</b> — os dados continuam no armazenamento local do navegador, que tem limite de cerca de 5 MB.') + '</p>';
      if (idb.ativo && idb.maiores && idb.maiores.length) h += '<ul style="margin:0 0 8px 18px;padding:0">' + lista(idb.maiores) + '</ul>';
      if (idb.ativo && idb.persistente !== null && idb.persistente !== undefined) h += '<p style="margin:0 0 6px" class="muted">Proteção contra a limpeza automática do navegador: ' + (idb.persistente ? 'ativa.' : 'não concedida pelo navegador — mantenha o 💾 Backup em dia.') + '</p>';
      h += '<p style="margin:0 0 6px"><b>Armazenamento local</b> (preferências; limite de cerca de 5 MB): ' + Number(sd.usoPct || 0) + '% — ' + Number(sd.tamanhoKB || 0).toLocaleString("pt-BR") + ' KB.</p>';
      if ((sd.usoPct || 0) >= 50 && sd.maiores && sd.maiores.length) h += '<ul style="margin:0 0 8px 18px;padding:0">' + lista(sd.maiores) + '</ul>';
      h += '<p style="margin:0 0 6px"><b>Espaço que o navegador reserva para o OrçaPRO</b>: ' +
        (es ? es.pct + '% usado (' + mb(es.usado) + ' de ' + mb(es.cota) + ' MB — inclui as bases de preço, as fotos e o cache do 3D).' : 'o navegador não informa.') + '</p>';
      if (idb.trancadas && idb.trancadas.length) h += '<p style="margin:0 0 6px;color:#b45309"><b>Não carregadas</b> (nada foi apagado; feche e abra o OrçaPRO): ' + Util.esc(idb.trancadas.map(nome).join(", ")) + '</p>';
      if (idb.pendentes && idb.pendentes.length) h += '<p style="margin:0 0 6px;color:#b45309"><b>Ainda não gravadas no banco</b> (valem até fechar o app — faça 💾 Backup): ' + Util.esc(idb.pendentes.map(nome).join(", ")) + '</p>';
      if (idb.falhas && idb.falhas.length) h += '<p style="margin:0 0 6px" class="muted">Ficaram no armazenamento local nesta abertura: ' + Util.esc(idb.falhas.map(function (f) { return nome(f.entidade) + " (" + f.motivo + ")"; }).join("; ")) + '</p>';
      if (idb.sobras && idb.sobras.length) h += '<p style="margin:0 0 6px" class="muted">' + idb.sobras.length + ' cópia(s) guardada(s) à parte (de uma janela de versão antiga) — o suporte consegue recuperá-las.</p>';
      return h + '</div>';
    },

    // ---------- Comparar cenários de preço ----------
    renderCenarios: function (custo, cenarios) {
      var f = Util.fmtNum;
      var cards = cenarios.map(function (c) {
        var bdiV = custo * c.bdi / 100, venda = custo + bdiV;
        var border = c.dest ? "2px solid #16a34a" : "1px solid var(--linha,#e2e8f0)";
        return '<div style="flex:1;min-width:150px;border:' + border + ';border-radius:12px;padding:14px;text-align:center;background:' + (c.dest ? "#f0fdf4" : "#fff") + '">' +
          '<div style="font-weight:800;font-size:15px;color:' + c.cor + '">' + c.nome + (c.dest ? " ★" : "") + '</div>' +
          '<div style="font-size:11px;color:var(--mut,#64748b);min-height:30px">' + c.desc + '</div>' +
          '<div style="font-size:12px;color:var(--mut,#64748b);margin-top:6px">BDI ' + f(c.bdi, 2) + '%</div>' +
          '<div style="font-size:22px;font-weight:900;color:#0f2740;line-height:1.25">R$ ' + f(venda, 2) + '</div>' +
          '<div style="font-size:11px;color:#16a34a;margin-bottom:10px">margem R$ ' + f(bdiV, 2) + '</div>' +
          '<button class="btn sm primary" data-acao="aplicar-cenario" data-bdi="' + c.bdi + '">Aplicar</button>' +
          '</div>';
      }).join("");
      return '<p class="muted mb">Custo direto: <b>R$ ' + f(custo, 2) + '</b> (igual nos três). O que muda é o <b>BDI</b> (sua margem) e o preço final:</p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' + cards + '</div>' +
        '<p class="muted" style="font-size:12px;margin-top:12px"><b>Agressivo</b> = preço menor pra ganhar a obra · <b>Conservador</b> = margem maior pra risco maior. Clique <b>Aplicar</b> pra usar o cenário no orçamento.</p>';
    },

    // ---------- Licença ----------
    renderLicenca: function (st) {
      var cplL = false;
      try { cplL = typeof Produto !== "undefined" && Produto.semTesteGratis(); } catch (eP) {}
      var html = '<p class="muted mb">Status da sua licença do ' + (cplL ? 'CPLPRO' : 'OrçaPRO') + '.</p>';
      if (cplL && st.trial) {
        /* CPLPRO não tem teste grátis: sem chave, o app fica só para consulta e a porta é a chave (ou a RA) */
        html += '<div class="card"><b>Acesso do órgão não liberado neste aparelho</b><br>Cole abaixo a chave de acesso que a RA Engenharia entregou ao órgão. Até lá o app fica só para consulta.</div>';
      } else if (st.trial && st.ativo) {
        html += '<div class="card"><b>' + (typeof Icones !== 'undefined' ? Icones.get('destravado', 15) : '') + ' Teste grátis — ' + Util.esc(st.rotulo || "") + ' restantes</b><br>Durante o teste você usa <b>TUDO</b>: monta orçamento, salva e exporta (PDF, Excel, proposta, laudo). Ao final dos 7 dias, ative uma licença para continuar — seus orçamentos ficam preservados.</div>';
      } else if (st.trial && st.pendente) {
        html += '<div class="card"><b>Falta confirmar o seu telefone e o seu e-mail</b><br>O teste de 7 dias começa quando os dois forem confirmados por código. Até lá o app fica só para consulta. Se você já comprou, cole a chave da licença abaixo.</div>';
      } else if (st.trial) {
        html += '<div class="card"><b>⏰ Seu período de teste terminou</b><br>Seus orçamentos continuam aqui para consulta. ' + ('Ative sua licença') + ' com a chave da compra para voltar a editar e exportar.</div>';
      } else if (st.expirada) {
        /* a renovação vale NESTA chave: o texto não pode sugerir chave nova */
        /* ⚠ NÃO DIZ MAIS "renove COM A RA ENGENHARIA". Enquanto renovar era
           telefonema, mandar falar com a RA era o caminho verdadeiro. Com o
           bloco de assinatura logo abaixo (js/assinatura.js), esta frase
           passou a contradizer a porta que está na tela: a pessoa lia "fale
           com a RA" e ligava, que é exatamente o que este trabalho existe
           para acabar. Também NÃO promete "o botão abaixo": o botão depende
           do servidor deixar assinar, e porta prometida que não existe é pior
           que nenhuma. Quando o bloco não pode oferecer nada, é ele que
           manda falar com a RA — com o motivo. */
        html += '<div class="card"><b style="color:#b91c1c">Licença vencida</b>' + (st.expira ? ' em ' + new Date(st.expira).toLocaleDateString("pt-BR") : '') + '<br>' + Util.esc(st.email || "") + '. Para voltar a salvar e exportar, renove sua licença. A renovação vale nesta mesma chave: depois do pagamento, basta abrir o OrçaPRO com internet. Seus dados continuam onde estão.</div>';
      } else if (st.revalidar) {
        html += '<div class="card"><b style="color:#b45309">Reconecte à internet</b><br>A licença precisa ser confirmada com o servidor. Abra o OrçaPRO com internet e ela volta sozinha.</div>';
      } else if (st.outroDispositivo) {
        html += '<div class="card"><b style="color:#b91c1c">Licença de outro computador</b><br>Esta licença foi ativada em outro aparelho. Fale com a RA Engenharia para liberar este.</div>';
      } else {
        html += '<div class="card"><b style="color:var(--verde,#16a34a)">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Licenciado</b><br>' + Util.esc(st.email || "") + (st.expira && st.expira < Date.UTC(2999, 0, 1) ? ' · válida até ' + new Date(st.expira).toLocaleDateString("pt-BR") : ' · permanente') + '</div>';   /* 2999 = vitalícia com o BIM em um computador (server/pacote-srv.js) */
        /* licença só do NativBIM (tier "modela"): diz o que ela abre */
        if (String(st.tier || "").toLowerCase() === "modela") html += '<div class="card" style="margin-top:8px" data-licenca-modela="1"><b>NativBIM</b>: esta licença abre o <b>BIM com o modelador</b>, nas disciplinas contratadas. Orçamento, cronograma, compras e gestão fazem parte dos planos do OrçaPRO.</div>';
        /* o teste de 1 hora por módulo e a preferência "Mostrar só o que comprei" (js/testemoduloui.js) */
        try { if (typeof TesteModuloUI !== "undefined" && TesteModuloUI.cartaoLicenca) html += TesteModuloUI.cartaoLicenca(); } catch (eTm) {}
        /* usuariosMax > 0: o titular liberou usuários da própria empresa para esta
           licença independente (server/licencas-filhas.js, usuariosPorIndependente) */
        var mxU = Number(st.usuariosMax) || 0;
        if (st.tipoLicenca === "equipe") html += '<div class="card" style="margin-top:8px">Licença <b>independente</b>: ' + (mxU > 0
          ? 'você e até ' + mxU + (mxU === 1 ? ' usuário' : ' usuários') + ' da sua empresa, em até ' + (st.dispositivosMax || 3) + ' aparelhos no total.'
          : 'uso individual, em até ' + (st.dispositivosMax || 3) + ' aparelhos, sem criar usuários.') + '</div>';
        else if (st.tipoLicenca === "titular" && st.equipe) html += '<div class="card" style="margin-top:8px">Titular com <b>' + st.equipe.max + '</b> vagas de equipe, entre usuários da empresa e licenças independentes (' + (st.equipe.independentes || 0) + ' independente(s) emitida(s)' +
          (st.equipe.indepMax != null && st.equipe.indepMax < st.equipe.max ? ', até ' + st.equipe.indepMax + ' pelo contrato' : '') + ')' +
          (st.equipe.usuariosPorIndependente ? '. Cada licença independente cadastra ' + st.equipe.usuariosPorIndependente + (st.equipe.usuariosPorIndependente === 1 ? ' usuário' : ' usuários') + ' da própria empresa' : '') + '.</div>';
      }
      /* ⚠ A PORTA DA RENOVAÇÃO FICA AQUI, e não numa tela nova. Esta é a tela
         onde o cliente vencido CAI: tentar salvar chama App._avisoTrial(), que
         abre este modal. Um botão de pagar em qualquer outro lugar não seria
         encontrado por quem precisa dele. Quem preenche é js/assinatura.js
         (App.abrirLicenca chama Assinatura.montar), depois de perguntar ao
         servidor — daí o espaço nascer vazio: sem módulo ou sem internet,
         fica exatamente a tela que existia antes. */
      html += '<div id="assin-box"></div>';
      /* RENDER-IA: a carteira de créditos de IA (saldo e extrato) — quem preenche é js/iaacabamento.js; sem servidor fica vazio */
      html += '<div id="iacart-box"></div>';
      html += '<div class="field" style="margin-top:12px"><label>Chave de licença</label><input id="lic-chave" placeholder="cole aqui a chave que você recebeu"></div>';
      return html;
    },

    // ---------- Cadastro da Empresa / Responsável Técnico ----------
    renderEmpresa: function (emp, logo) {
      function f(id, lab, val) { return '<div class="field"><label>' + lab + '</label><input id="emp-' + id + '" value="' + Util.esc(val || "") + '"></div>'; }
      return '<p class="muted mb">Estes dados aparecem nos documentos (Anexo de Laudo, Proposta).</p>' +
        '<div class="row">' + f("nome", "Razão social / Empresa", emp.nome) + f("cnpj", "CNPJ", emp.cnpj) + '</div>' +
        '<div class="row">' + f("responsavel", "Responsável técnico", emp.responsavel) + f("titulo", "Título profissional", emp.titulo) + '</div>' +
        '<div class="row">' + f("crea", "Registro CREA/CAU", emp.crea) + f("registroNacional", "Reg. Nacional", emp.registroNacional) + '</div>' +
        '<div class="row">' + f("cidade", "Cidade / UF", emp.cidade) + f("contato", "Contato (tel/e-mail)", emp.contato) + '</div>' +
        '<div class="field"><label>Endereço (rua, nº, bairro — usado nos documentos)</label><input id="emp-endereco" value="' + Util.esc(emp.endereco || "") + '"></div>' +
        /* REGIME TRIBUTÁRIO — só o campo (vai no _meta do Excel e vira dica ao lado do BDI) */
        '<div class="field"><label>Regime tributário</label><select id="emp-regimeTributario">' +
          '<option value=""' + (!emp.regimeTributario ? " selected" : "") + '>Não informado</option>' +
          [["simples", "Simples Nacional"], ["presumido", "Lucro Presumido"], ["real", "Lucro Real"]].map(function (r) {
            return '<option value="' + r[0] + '"' + (emp.regimeTributario === r[0] ? " selected" : "") + '>' + r[1] + '</option>';
          }).join("") + '</select>' +
        '<div class="muted" style="font-size:11.5px;margin-top:3px">Não muda nenhum cálculo. Aparece como dica na aba BDI e segue no Excel exportado.</div></div>' +
        /* PARÂMETRO "PLANEJAMENTO E GESTÃO" — vai para as composições próprias
           criadas/editadas e para as requisições geradas do orçamento */
        '<div class="field"><label>Responsável pelo planejamento e gestão</label><input id="emp-gestao" value="' + Util.esc(emp.gestao || "") + '" placeholder="Nome de quem responde pelo planejamento e gestão das obras">' +
        '<div class="muted" style="font-size:11.5px;margin-top:3px">Aparece nas composições próprias (criadas ou editadas daqui em diante) e nas requisições geradas do orçamento.</div></div>' +
        '<h3 style="margin:10px 0 4px;border-top:1px solid var(--linha);padding-top:12px;font-size:13px">Canais de contato (viram links clicáveis na proposta em PDF)</h3>' +
        '<div class="row">' + f("telefone", "Telefone (com DDD)", emp.telefone) + f("whatsapp", "WhatsApp (só números, com DDD)", emp.whatsapp) + '</div>' +
        '<div class="row">' + f("email", "E-mail", emp.email) + f("site", "Site (https://…)", emp.site) + '</div>' +
        f("instagram", "Instagram (@usuario)", emp.instagram) +
        '<div class="field"><label>Logo (PNG/JPG — aparece na capa dos documentos)</label>' +
        '<input type="file" id="emp-logo" accept="image/png,image/jpeg,image/jpg,image/webp">' +
        '<div id="emp-logo-prev" class="mt">' + (logo ? '<img src="' + logo + '" style="max-height:72px;border:1px solid var(--linha);border-radius:6px;padding:4px;background:#fff">' : '<span class="muted">Nenhum logo carregado.</span>') + '</div></div>' +
        /* DADOS DA PROPOSTA DE LICITAÇÃO (js/licitacaodocs.js) — opcionais; faltando algum, o pacote sai
           com [PREENCHER: ...] em vermelho */
        '<h3 style="margin:10px 0 4px;border-top:1px solid var(--linha);padding-top:12px;font-size:13px">Proposta de licitação (opcional)</h3>' +
        '<div class="muted" style="font-size:11.5px;margin:0 0 6px">Usados na carta, no rodapé e nas assinaturas do pacote da proposta. O que ficar em branco sai marcado em vermelho no PDF.</div>' +
        '<div class="row">' + f("inscricaoMunicipal", "Inscrição municipal", emp.inscricaoMunicipal) + f("banco", "Banco (código e nome)", emp.banco) + '</div>' +
        '<div class="row">' + f("agencia", "Agência", emp.agencia) + f("conta", "Conta corrente", emp.conta) + '</div>' +
        '<div class="row">' + f("socioNome", "Sócio administrador (nome)", emp.socioNome) + f("socioCargo", "Cargo do sócio", emp.socioCargo) + '</div>' +
        '<div class="row">' + f("socioRg", "Identidade do sócio (RG e órgão expedidor)", emp.socioRg) + f("socioCpf", "CPF do sócio", emp.socioCpf) + '</div>' +
        '<div class="row">' + f("rtNome", "Responsável técnico (nome na proposta)", emp.rtNome) + f("rtCrea", "CREA do responsável técnico", emp.rtCrea) + '</div>' +
        '<div class="row">' +
          '<div class="field"><label>Timbrado: imagem do topo (logo)</label><input type="file" id="emp-timbradoTopo-arq" accept="image/png,image/jpeg,image/webp">' +
            '<div id="emp-timbradoTopo-prev" class="mt">' + (emp.timbradoTopo ? '<img src="' + emp.timbradoTopo + '" style="max-height:56px;border:1px solid var(--linha);border-radius:6px;padding:3px;background:#fff">' : '<span class="muted">Nenhuma.</span>') + '</div></div>' +
          '<div class="field"><label>Timbrado: marca d&#39;água (fundo)</label><input type="file" id="emp-timbradoFundo-arq" accept="image/png,image/jpeg,image/webp">' +
            '<div id="emp-timbradoFundo-prev" class="mt">' + (emp.timbradoFundo ? '<img src="' + emp.timbradoFundo + '" style="max-height:56px;border:1px solid var(--linha);border-radius:6px;padding:3px;background:#fff">' : '<span class="muted">Nenhuma.</span>') + '</div></div>' +
        '</div>' +
        this._renderEmpresaDocs() + this._renderEmpresaPerfil();
    },
    /* ==================================================================
     * PERFIL DE IMPLANTAÇÃO — a tela que faltava
     *
     * O `js/perfis.js` existe desde a v1.1.24x e nunca teve por onde ser
     * ligado: `Perfis.aplicar` não tinha um único chamador no repositório, e
     * a implantação de um cliente era digitar no console. Catálogo que
     * ninguém alcança é catálogo que não existe.
     *
     * ⚠ SÓ O DONO DA CONTA. O perfil decide o que a empresa INTEIRA enxerga;
     *   sub-usuário mexendo nisso enxuga a barra dos colegas.
     * ================================================================== */
    _renderEmpresaPerfil: function () {
      if (typeof Perfis === "undefined") return "";
      /* ⚠ A VITRINE NÃO É UMA CONTA. Ela monta `Auth._usuario` sem `papel`
         (js/app.js), então `ehAdmin()` responde true e este bloco desenharia
         numa página pública — com o catálogo de perfis e a caixa de semear.
         `Perfis.listar` já esconde perfil privado, mas quem visita a vitrine
         não tem empresa para configurar: aqui o bloco simplesmente não existe. */
      if (typeof App !== "undefined" && App._demo) return "";
      if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) return "";
      var lista = Perfis.listar();
      if (lista.length < 2) return "";
      var atual = Perfis.idAtual();
      return '' +
        '<div class="card mt" style="padding:12px 14px">' +
          '<b>Perfil de implantação</b>' +
          '<p class="muted" style="font-size:12px;margin:4px 0 8px">Enxuga o sistema para a operação da sua empresa. ' +
          '<b>Nada é apagado</b>: o módulo oculto continua com os dados dele, e voltar para “Completo” devolve tudo.</p>' +
          '<div style="display:grid;grid-template-columns:1fr;gap:5px">' +
          lista.map(function (p) {
            return '<label class="opt-linha" style="font-size:12.5px">' +
              '<input type="radio" name="emp-perfil" value="' + Util.esc(p.id) + '"' + (p.id === atual ? " checked" : "") + ">" +
              "<span><b>" + Util.esc(p.nome) + "</b>" +
              (p.qtd ? ' <span class="muted">— ' + p.qtd + " módulos</span>" : "") +
              '<br><span class="muted" style="font-size:11px">' + Util.esc(p.desc) + "</span></span></label>";
          }).join("") + "</div>" +
          '<label class="flex" style="gap:8px;align-items:center;margin:8px 0 0"><input type="checkbox" id="emp-perfil-semear"> ' +
          'Preencher os parâmetros de fábrica deste perfil <span class="muted" style="font-size:11px">(só o que ainda estiver em branco — nada que você já ajustou é sobrescrito)</span></label>' +
        "</div>";
    },
    /* Seção "Documentos & entregáveis" do ⚙ Empresa — white-label: os docs saem com a
     * marca DO CLIENTE; menção ao produto, marca d'água e QR são opcionais. */
    _renderEmpresaDocs: function () {
      var cfg = (typeof Empresa !== "undefined" && Empresa.docsCfg) ? Empresa.docsCfg() : { creditos: true, marcaDagua: "empresa", qr: true };
      return '' +
        '<div class="card mt" style="padding:12px 14px">' +
          '<b>Documentos &amp; entregáveis (sua marca)</b>' +
          '<p class="muted" style="font-size:12px;margin:4px 0 8px">Todos os documentos saem com a SUA logo e os SEUS dados. Aqui você escolhe o que mais aparece neles.</p>' +
          '<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-creditos"' + (cfg.creditos ? " checked" : "") + '> Mencionar “Gerado pelo OrçaPRO IA” no rodapé dos documentos</label>' +
          '<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-qr"' + (cfg.qr ? " checked" : "") + '> Incluir QR de verificação (Portal do Cliente) nos impressos</label>' +
          /* a frase "elaborada… na base de preços SINAPI…, regime desonerado" (13/10/2026):
             vale para a proposta padrão e para os modelos que seguem o padrão */
          '<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-base"' + (cfg.citarBase !== false ? " checked" : "") + '> Citar na proposta a base de preços (SINAPI, SICRO…) e o regime (onerado / desonerado)</label>' +
          '<div class="field" style="margin:6px 0 0"><label>Marca d’água das páginas internas (Proposta / Laudo / Relatório)</label>' +
            '<select id="emp-doc-wm">' +
              '<option value="empresa"' + (cfg.marcaDagua !== "nenhuma" ? " selected" : "") + '>Nome da minha empresa</option>' +
              '<option value="nenhuma"' + (cfg.marcaDagua === "nenhuma" ? " selected" : "") + '>Nenhuma</option>' +
            '</select></div>' +
        '</div>';
    },

    // ---------- Tela: Login ----------
    /* ⚠ SEM BOTÃO "Trocar a chave deste navegador" AQUI (30/10/2026). Tentou-se, e
       a revisão barrou: `abrirLicenca()` sem sessão mostra o e-mail inteiro, a
       carteira de IA, a assinatura e o PIX numa tela pública; e o portão `_dono`
       (js/nuvem.js) não separa empresas no uso solo (empresaId é sempre "local"),
       então a troca MISTURARIA as bases. A troca é do administrador, logado. */
    _caixaRecadoLicenca: function () {
      var t = (typeof Auth !== "undefined" && Auth._recadoLicenca) ? Auth._recadoLicenca : "";
      if (!t) return "";
      return '<div class="card" id="lg-recado-lic" role="alert" style="background:#fffbeb;border-color:#fde68a;color:#92400e;margin:0 0 14px">' + Util.esc(t) +
        '</div>';
    },
    /* põe/atualiza o recado na tela de login que já está aberta (o toast some em segundos) */
    mostrarRecadoLicenca: function () {
      var f = document.getElementById("login-form"); if (!f) return;
      var ant = document.getElementById("lg-recado-lic"); if (ant && ant.parentNode) ant.parentNode.removeChild(ant);
      var h = this._caixaRecadoLicenca(); if (!h) return;
      var d = document.createElement("div"); d.innerHTML = h;
      f.insertBefore(d.firstChild, f.firstChild);
    },
    renderLogin: function () {
      var contas = (typeof Auth !== "undefined" && Auth.listarContas) ? Auth.listarContas() : [];
      // Login sugerido pelo link de acesso do admin (?u=): a pessoa só digita a senha.
      var sugLogin = ""; try { sugLogin = localStorage.getItem("orcapro:login-sugerido") || ""; } catch (e) {}
      var chips = contas.length
        ? '<div class="field"><label>Suas contas neste navegador (clique p/ preencher o e-mail)</label><div class="flex" style="flex-wrap:wrap;gap:6px">' +
            contas.map(function (c) { return '<button type="button" class="btn sm" data-conta="' + Util.esc(c.email) + '">👤 ' + Util.esc(c.email) + '</button>'; }).join("") +
          '</div></div>'
        : '';
      /* ⚠ O PORQUÊ DA SAÍDA FORÇADA (acesso com prazo, js/auth.js). O toast
         some em segundos; quem volta ao computador depois do prazo encontra
         só a tela de login e conclui que "o sistema caiu". O recado fica aqui
         até o próximo login ou "Sair". Fundo claro FIXO pede texto escuro
         fixo (mesma régua do aviso de usuário criado, js/gestao.js). */
      var recadoSaida = (typeof Auth !== "undefined" && Auth.recadoSaida) ? Auth.recadoSaida() : "";
      var caixaRecado = recadoSaida
        ? '<div class="card" id="lg-recado" role="alert" style="background:#fffbeb;border-color:#fde68a;color:#92400e;margin:0 0 14px">' + Util.esc(recadoSaida) + '</div>'
        : '';
      /* recado fixo: licença de outra empresa neste navegador (Auth.textoLicencaOutraEmpresa).
         Mesmo padrão do recado de saída; o link pede confirmação antes de trocar a chave. */
      var caixaLic = this._caixaRecadoLicenca();
      var badge = UI.marcaOrca(46);
      /* produto CPLPRO (js/produto.js): troca a marca, o título e as 3 linhas da tela de entrada; sem Produto ou no OrçaPRO, `pr` é null e nada muda */
      var pr = (typeof Produto !== "undefined" && Produto.login) ? Produto.login() : null;
      if (pr) badge = Produto.seloHtml(46);
      return '' +
        '<div class="login-wrap">' +
          /* A tela de entrada (identidade de 23/12/2026): a frase da marca e a peça 3D do produto, sem animação. O nome e o símbolo
             ficam UMA vez, em cima do formulário (no celular ele é a única parte alta da tela). */
          '<div class="login-hero' + (pr ? ' lh-cplpro' : '') + '"><div class="lh-arte" aria-hidden="true"></div><div class="lh-content">' +
            (pr
              ? '<h2 class="lh-h">' + Util.esc(pr.chamada) + ' ' + Util.esc(pr.destaque) + '</h2>' +
                '<ul class="lh-feats">' + pr.linhas.map(function (l) { return '<li>' + Util.esc(l) + '</li>'; }).join("") + '</ul>'
              : '<h2 class="lh-h">Do modelo 3D ao fim da obra, tudo integrado.</h2>' +
                '<ul class="lh-feats">' +
                  '<li>Você descreve a obra e a IA monta o orçamento</li>' +
                  '<li>SINAPI, SICRO, SUDECAP e mais, já com BDI (TCU/DNIT)</li>' +
                  '<li>Cronograma de Gantt e Excel profissional</li>' +
                  '<li>Proposta comercial e anexo para laudo pericial</li>' +
                '</ul>') +
            '<div class="lh-trust">' + (typeof Icones !== 'undefined' ? Icones.get('cadeado', 15) : '') + ' ' + (pr && pr.rodape ? Util.esc(pr.rodape.charAt(0).toUpperCase() + pr.rodape.slice(1)) : 'Roda no seu PC. Seus orçamentos ficam salvos no dispositivo.') + '</div>' +
          '</div></div>' +
          '<div class="login-formside"><div class="login-card">' +
            '<div class="brand"><div class="lc-logo">' + badge + (pr ? '<span class="nome">' + Util.esc(pr.nome) + '</span>' : '<span class="nome">OrçaPRO<span class="ia">IA</span></span>') + '</div>' +
            '<div class="slogan">' + (pr ? Util.esc(pr.titulo) + '<br><small>' + Util.esc(pr.assinatura) + '</small>' : 'Entre ou crie sua conta para começar.') + '</div></div>' +
            '<div id="login-form">' +
            caixaRecado +
            caixaLic +
            chips +
            /* ⚠ ENTRAR PELO CELULAR ERA O QUE MAIS GERAVA CHAMADO (11/09/2026).
               Três coisas faziam a pessoa errar sem saber por quê, e as três
               só aparecem no telefone:

               1. O TECLADO DO CELULAR CAPITALIZA E CORRIGE. Um login em letra
                  minúscula chega ao campo com a inicial maiúscula, antes mesmo
                  de a pessoa sair dele. O login é normalizado no Auth
                  (trim+toLowerCase), então isso não derrubava a entrada — mas
                  ela VIA o próprio usuário escrito errado na tela e concluía
                  que o sistema não a reconhecia. autocapitalize e autocorrect
                  desligados param de sujar o que ela digitou.
               2. SENHA ÀS CEGAS. Num teclado de vidro não há tato: erro de uma
                  letra é invisível, e a única resposta é "senha inválida". O
                  olho resolve — e é por isso que ele existe em todo app de
                  banco.
               3. O GERENCIADOR DE SENHAS NÃO PREENCHIA. Sem <form> e sem
                  autocomplete username/current-password, nem o iPhone nem o
                  Android ofereciam a senha salva; a pessoa tinha de lembrar e
                  digitar à mão toda vez.

               ⚠ O <form> tem onsubmit que CANCELA o envio: sem isso a página
                 recarregaria (GET com os campos na URL — a senha iria parar no
                 histórico do navegador). Ele existe para o teclado do celular
                 mostrar "Ir" e para o gerenciador de senhas reconhecer o
                 conjunto, não para navegar. */
            '<form id="lg-form" onsubmit="return false" autocomplete="on">' +
            '<div class="field"><label>E-mail ou usuário</label><input id="lg-email" type="text" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="' + String(sugLogin).replace(/"/g, "&quot;") + '" placeholder="voce@empresa.com (ou seu login de usuário)"></div>' +
            '<div class="field"><label>Senha</label><div class="lg-senha-wrap">' +
              '<input id="lg-senha" type="password" name="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="••••••">' +
              /* ⚠ type=button: dentro de um <form>, um <button> sem type é
                 submit — o olho enviaria o formulário em vez de mostrar a senha */
              '<button type="button" class="lg-olho" data-acao="ver-senha" aria-label="Mostrar a senha" title="Mostrar a senha">' + (typeof Icones !== 'undefined' ? Icones.get('olho', 17) : 'ver') + '</button>' +
            '</div></div>' +
            '<button class="btn primary" style="width:100%" data-acao="entrar">Entrar / Criar conta</button>' +
            /* ⚠ A EMPRESA SAIU DO TOPO E VIROU OPCIONAL. Ela só é usada por
               Auth.registrar — para quem JÁ tem conta o campo não faz nada, e
               mesmo assim era o primeiro da tela: no celular, o primeiro
               obstáculo entre a pessoa e o login era um campo que não servia
               para ela. Agora fica depois do botão, aberto só por quem vai
               criar conta. Quem não abrir cria com "Minha Empresa", que é o
               que App.entrar já usava quando o campo vinha vazio, e o nome se
               corrige depois em Cadastro da Empresa. */
            '<details class="lg-nova"><summary>Primeira vez aqui? Criar ' + (pr && pr.contaNova ? Util.esc(pr.contaNova) : 'conta da empresa') + '</summary>' +
              '<div class="field" style="margin-top:8px"><label>' + (pr && pr.contaNova ? 'Órgão / Prefeitura' : 'Empresa / Escritório') + '</label><input id="lg-empresa" autocomplete="organization" placeholder="Ex.: Studio Arq + Eng"></div>' +
              '<p class="muted" style="font-size:12px;margin:0">Preencha só se esta for a primeira conta ' + (pr && pr.contaNova ? 'do seu órgão' : 'da sua empresa') + '. Para entrar numa conta que já existe, use o e-mail ou o usuário acima.</p>' +
            '</details>' +
            '</form>' +
            /* ⚠ O RODAPÉ DIZIA "Conta nova é criada automaticamente no 1º
               acesso (modo demo PRO)" — jargão de dentro de casa ("modo demo
               PRO" não quer dizer nada para quem usa), e desde que a caixa
               "Primeira vez aqui?" existe, o mesmo recado apareceria duas
               vezes na mesma tela. No lugar entra a dúvida que a pessoa
               realmente tem quando abre no telefone: se precisa de outra
               conta. Não precisa — é a mesma do computador, e é isso que os
               relatos de "não consigo entrar pelo celular" costumavam ser. */
            /* ⚠ O LINK SÓ APARECIA COM CONTA REGISTRADA NESTE NAVEGADOR. No
               celular e no segundo computador o administrador entra pela conta
               mestre que desceu da nuvem (`orcapro:<empresa>:conta`), a lista
               de contas registradas é vazia — e justamente ali, onde é mais
               fácil esquecer a senha, não havia "Esqueci a senha". */
            ((contas.length || (typeof Auth !== "undefined" && Auth.contasAdminNoAparelho && Auth.contasAdminNoAparelho().length) || (typeof Auth !== "undefined" && Auth.resgateAdminPossivel && Auth.resgateAdminPossivel()))
              ? '<p class="muted mt" style="font-size:12px;text-align:center"><a href="#" data-acao="esqueci-senha" style="color:var(--aco)">Esqueci a senha</a> · ' + (pr && pr.rodape ? Util.esc(pr.rodape) : 'seus orçamentos ficam salvos neste navegador') + '</p>'
              : '<p class="muted mt" style="font-size:12px;text-align:center">' + (pr ? 'Já usa o ' + Util.esc(pr.nome) + ' em outro aparelho?' : 'Já usa o OrçaPRO no computador?') + ' Entre com o <b>mesmo e-mail (ou usuário) e senha</b> — não precisa criar outra conta.</p>') +
            '</div>' +
          '</div></div>' +
        '</div>';
    },

    // ---------- Tela: Lista de orçamentos ----------
    /* =====================================================================
     * ⚠ O AVISO FIXO DO CONTEÚDO ILEGÍVEL (js/store.js, nota da quarentena).
     *   A lista vazia que ele substitui dizia "Nenhum orçamento ainda — crie
     *   o primeiro" a quem tinha trinta orçamentos num arquivo que não abriu:
     *   o convite exato para gravar por cima. Aqui diz o que houve, que nada
     *   foi apagado, e dá as duas portas (restaurar e recomeçar).
     *   `lista`: as marcas que travam (App._ilegiveisTravando). Texto do
     *   Store, escapado aqui.
     * ===================================================================== */
    renderAvisoIlegivel: function (lista, admin) {
      lista = lista || [];
      if (!lista.length) return "";
      var orc = null, outras = [];
      lista.forEach(function (m) { if (m.entidade === "orcamentos" && !orc) orc = m; else outras.push(m); });
      var prim = orc || lista[0];
      if (!orc) outras = lista.slice(1);
      var ic = typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "⚠";
      var tit = orc ? "A lista de orçamentos deste aparelho não pôde ser lida" : "Há dados deste aparelho que não puderam ser lidos";
      var h = '<div class="card mb" id="aviso-ilegivel" role="alert" style="padding:14px 16px;border:1px solid rgba(220,38,38,.45);background:rgba(220,38,38,.07)">' +
        '<div style="font-weight:600;margin-bottom:6px">' + ic + ' ' + Util.esc(tit) + '</div>' +
        '<p style="margin:0 0 6px;line-height:1.45">' + Util.esc(Store.recadoIlegivel(prim, { admin: admin !== false })) + '</p>';
      if (outras.length) {
        h += '<p class="muted" style="margin:0 0 6px;font-size:12.5px">Também ilegíveis: ' + Util.esc(outras.map(function (m) {
          return (Store.nomeEntidade ? Store.nomeEntidade(m.entidade) : m.entidade) + " (" + Math.max(1, Math.round((m.bytes || 0) / 1024)) + " KB)";
        }).join(", ")) + '.</p>';
      }
      if (admin !== false) {
        h += '<div class="flex" style="gap:8px;flex-wrap:wrap;margin-top:8px">' +
          '<button class="btn primary sm" data-acao="backup">' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + ' Restaurar um backup</button>' +
          '<button class="btn sm" data-acao="liberar-ilegivel" title="Guarda o conteúdo ilegível à parte (nada é apagado) e deixa esta parte recomeçar vazia. Use quando não houver backup — com a nuvem ligada, ela traz de volta o que tem.">Guardar à parte e recomeçar</button>' +
          '</div>';
      }
      return h + '</div>';
    },

    /* =====================================================================
     * ⚠ O AVISO DA PAUSA DO BACKUP (App._bkpPausa). Depois do "recomeçar" o
     *   aviso vermelho some — a lista voltou a abrir — e com ele sumia a data
     *   do arquivo a restaurar. Este fica até a pessoa restaurar ou dizer que
     *   não tem backup, com as duas portas.
     * `pausa`: {desde, entidades}; `antes`: "de antes de dd/mm/aaaa hh:mm".
     * ===================================================================== */
    renderAvisoPausa: function (pausa, admin, antes) {
      if (!pausa) return "";
      var ic = typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "⚠";
      var partes = Util.arr(pausa.entidades).map(function (e) { return Store.nomeEntidade ? Store.nomeEntidade(e) : e; }).join(", ");
      var h = '<div class="card mb" id="aviso-bkp-pausa" role="status" style="padding:12px 16px;border:1px solid rgba(217,119,6,.5);background:rgba(217,119,6,.08)">' +
        '<div style="font-weight:600;margin-bottom:6px">' + ic + ' Backup automático parado: falta restaurar o arquivo ' + Util.esc(antes || "de antes do problema") + '</div>' +
        '<p style="margin:0 0 6px;line-height:1.45">' + Util.esc(
          (partes ? "Recomeçou sem o conteúdo ilegível: " + partes + ". " : "") +
          "O que só existia nele volta restaurando, em 💾 Backup, o arquivo " + (antes || "de antes do problema") +
          " (o nome do arquivo traz a data). Até lá o backup automático não grava, para esse arquivo não sair da rotação da pasta.") + '</p>';
      if (admin !== false) {
        h += '<div class="flex" style="gap:8px;flex-wrap:wrap;margin-top:8px">' +
          '<button class="btn primary sm" data-acao="backup">' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + ' Restaurar um backup</button>' +
          '<button class="btn sm" data-acao="backup-pausa-fim" title="Use se não houver backup de antes do problema: o backup automático volta a gravar, e com o tempo os arquivos antigos saem da pasta.">Não tenho backup: voltar a fazer backup automático</button>' +
          '</div>';
      } else {
        h += '<p class="muted" style="margin:0;font-size:12.5px">Avise o administrador da conta — só ele restaura o backup.</p>';
      }
      return h + '</div>';
    },

    renderLista: function (orcamentos, baseInfo) {
      /* =================================================================
       * A LISTA NO PADRÃO DE TELA (ROTEIRO-MODULO.md, 08/10/2026)
       *
       * Pedido do Rogério: "um módulo está de um jeito, outro de outro".
       * A lista monta com o kit (js/modulo.js), na ordem fixa:
       *   cabeçalho → aviso (no máx. 1) → filtros → indicadores → cartões.
       * O que saiu, e por quê:
       *  - o título era "Meus Orçamentos"; agora é o nome do menu, "Orçamentos";
       *  - QUATRO botões soltos no topo viraram 2 à vista + "Mais" + o primário;
       *    [Copiar de outro] foi para o "Mais" com o mesmo data-acao;
       *  - DOIS avisos (sem resposta, parados) viraram UM, com as duas frases;
       *  - os KPIs em cartões soltos (.kpis/.kpi-compacto) viraram a faixa
       *    única do kit (.mod-kpis) — mesmo desenho do resto do sistema;
       *  - o cartão com rótulos soltos dos filtros virou a barra do kit.
       * O que NÃO mudou: cálculo (Orcamento.filtrarLista/indicadoresCarteira),
       * ids dos filtros (fo-*), data-acao e o texto dos botões.
       * ================================================================= */
      var M = MOD(), html = "";
      var ilegiveis = (baseInfo && baseInfo.ilegiveis) || [];
      var listaIlegivel = ilegiveis.some(function (m) { return m && m.entidade === "orcamentos"; });
      var ic = function (n) { return typeof Icones !== "undefined" ? Icones.get(n) : ""; };
      /* ⚠ ESCOPO POR OBRA (js/auth.js): o usuário restrito vê só os orçamentos
         ligados às obras dele, e NÃO cria orçamento solto (nasceria sem obra
         e sumiria da lista dele — Auth.orcNovoRestrito). Os botões de criar
         saem da tela; a guarda de verdade está nas funções (App.novoOrcamento
         e as outras). O recorte é dito na linha de contexto do cabeçalho
         (#orc-escopo-aviso): lista curta sem explicação é a pessoa achando que
         orçamento sumiu. */
      var escopo = !!(baseInfo && baseInfo.escopoObras);
      var n = (orcamentos || []).length;
      /* ⚠ a contagem, e nunca "Nenhum orçamento ainda" aqui: com a lista
         ILEGÍVEL (quarentena do Store) essa frase é o convite a gravar por
         cima — e2e-store-corrompido [3b] reprova */
      var subTxt = n ? (n + (n === 1 ? " orçamento" : " orçamentos")) : (listaIlegivel ? "a lista deste aparelho não pôde ser lida — veja o aviso" : "a carteira de orçamentos da empresa");
      var cab = { icone: "calculadora", titulo: "Orçamentos" };
      if (escopo) {
        cab.subHtml = Util.esc(subTxt) + ' · <span id="orc-escopo-aviso" title="Para criar orçamento novo ou ver o de outra obra, fale com o administrador da conta.">só os das obras liberadas para o seu usuário</span>';
      } else {
        cab.sub = subTxt;
        /* "RECUPERAR" TEM PORTA PRÓPRIA (v1.1.212). Quem perdeu um orçamento
           não procura "importar" — procura "recuperar", e por isso ele fica à
           vista e ANTES do Importar (e2e-restaurar-planilha confere a ordem). São ações diferentes: importar é ler
           planilha de TERCEIRO por heurística; recuperar é devolver o que ESTE
           sistema gravou, sem adivinhar nada. */
        cab.acoes = [
          '<button class="btn" data-acao="recuperar-planilha" title="Perdeu um orçamento e tem o Excel que o sistema gerou? Ele volta inteiro — etapas, sub etapas, BDI, cronograma e memórias de cálculo">' + ic("reimportar") + 'Recuperar de uma planilha</button>',
          '<button class="btn" data-acao="importar-planilha" title="Importe uma planilha de orçamento (Excel/CSV) de QUALQUER formato — o agente detecta as etapas e itens e casa o código SINAPI">' + ic("importar") + 'Importar planilha</button>',
          '<button class="btn" data-acao="copiar-orc" title="Criar um orçamento a partir de outro que já existe">' + ic("copiar") + 'Copiar de outro</button>'
        ];
        cab.primariaHtml = '<button class="btn primary" data-acao="novo">+ Novo Orçamento</button>';
      }
      html += M.cab(cab);
      /* o aviso de dado ilegível e o da pausa do backup são os do sistema
         inteiro (os mesmos da Gestão) e vencem o da carteira: um aviso só */
      var avisoDado = this.renderAvisoIlegivel(ilegiveis, !(baseInfo && baseInfo.admin === false));
      if (!ilegiveis.length && baseInfo && baseInfo.pausa) avisoDado = this.renderAvisoPausa(baseInfo.pausa, baseInfo.admin, baseInfo.pausaAntes);
      html += avisoDado;
      /* ⚠ A BARRA DA SINAPI QUE FICAVA AQUI SAIU (01/10/2026, pedido do
         Rogério: "essa aba não faz sentido"). Ela tinha três defeitos: o botão
         "Atualizar" usava o fetcher local, que gravava a base SEM a marca de
         oficial e a travava como "base própria" para sempre; o rótulo dizia
         "base própria importada" para QUALQUER base gravada, inclusive a
         atualização oficial; e a atualização já é automática. Cada orçamento
         escolhe a sua UF e competência no assistente; importar uma base
         própria ficou em Tabelas, na linha da SINAPI. */
      /* lista ilegível: o aviso lá em cima já diz tudo, e "crie o primeiro" é o
         convite para gravar por cima (ver renderAvisoIlegivel) */
      if (!n && listaIlegivel) return html;
      if (!n) {
        if (escopo) {
          return html + M.vazio({ icone: "calculadora", titulo: "Nenhum orçamento ligado às suas obras",
            texto: "Quando o administrador ligar o orçamento à obra (ficha da obra → Vincular a um orçamento), ele aparece aqui." });
        }
        /* A LISTA VAZIA É EXATAMENTE A TELA DE QUEM PERDEU O ORÇAMENTO.
           Oferecer só "criar o primeiro" a quem acabou de perder o dele é a
           mensagem errada na hora errada — e foi o que aconteceu com um
           cliente que tinha o Excel na mão e redigitaria tudo. Por isso o
           texto fala da recuperação e a porta [Recuperar de uma planilha]
           está à vista no cabeçalho, logo acima. */
        return html + M.vazio({ icone: "calculadora", titulo: "Nenhum orçamento ainda",
          texto: "Crie o primeiro e comece a buscar composições SINAPI. Já tinha um orçamento aqui e ele sumiu? Se você exportou o Excel dele, o orçamento inteiro está dentro daquele arquivo — use Recuperar de uma planilha, aqui em cima.",
          acaoHtml: '<button class="btn primary" data-acao="novo">+ Criar primeiro orçamento</button>' });
      }
      /* ============ CARTEIRA: filtros, KPIs e prazo (fases 1 e 2) ============
         O motor (Orcamento.filtrarLista) faz a conta; aqui só desenha. O
         filtro vive em App._filtroOrc — estado de TELA, nunca do orçamento. */
      var f = (typeof App !== "undefined" && App._filtroOrc) || {};
      var r = Orcamento.filtrarLista(orcamentos, f, Util.agoraISO());
      var k = r.kpis, temFiltro = !!(f.busca || f.cliente || f.tipo || f.faixa || f.prazo || f.estado);
      /* indicadores sobre a carteira INTEIRA, não sobre o filtro: conversão de
         um recorte não é conversão, é amostra escolhida a dedo. */
      var ind = Orcamento.indicadoresCarteira(orcamentos, Util.agoraISO());

      /* UM AVISO SÓ (roteiro §1). Proposta enviada e sem resposta é o
         DINHEIRO NA MESA — vem primeiro porque já custou trabalho inteiro: foi
         orçada, virou documento e foi ao cliente. O orçamento parado (quem
         preencheu esqueceu, e ninguém cobra o que não aparece) entra na mesma
         caixa, como segunda frase. Só conta o que AINDA NÃO FOI ENVIADO —
         esperar decisão de outra pessoa não é atraso de quem orçou. Com aviso
         de dado ilegível na tela, este cede: um aviso por vez. */
      var semResp = ind.semResposta || [];
      if (!avisoDado && (semResp.length || ind.parados.length)) {
        var frases = [], tituloAv = "";
        if (semResp.length) {
          tituloAv = semResp.length + " proposta(s) enviada(s) sem resposta há mais de " + ind.limiteParado + " dias";
          frases.push(semResp.slice(0, 4).map(function (x) {
            return '<a href="#" data-abrir="' + Util.esc(x.orc.id) + '">' + Util.esc(x.orc.nome || x.orc.numero) + "</a> (" + x.dias + "d)";
          }).join(" · ") + (semResp.length > 4 ? " e mais " + (semResp.length - 4) : "") +
            " — um telefonema resolve mais que uma proposta nova.");
        }
        if (ind.parados.length) {
          var parTxt = ind.parados.length + " orçamento(s) parado(s) há mais de " + ind.limiteParado + " dias sem edição e ainda não enviados: " +
            ind.parados.slice(0, 3).map(function (p) { return Util.esc(p.orc.nome || p.orc.numero) + " (" + p.dias + "d)"; }).join(" · ") +
            (ind.parados.length > 3 ? " …" : "");
          if (!tituloAv) tituloAv = ind.parados.length + " orçamento(s) parado(s)";
          frases.push(parTxt);
        }
        html += M.aviso({ tom: semResp.length ? "info" : "alerta", titulo: tituloAv,
          textoHtml: frases.map(function (x) { return "<span>" + x + "</span>"; }).join("") });
      }

      var opt = function (v, rot, sel) { return '<option value="' + Util.esc(v) + '"' + (sel === v ? " selected" : "") + '>' + Util.esc(rot) + '</option>'; };
      var campo = function (rot, dentro) { return '<div class="field"><label>' + rot + '</label>' + dentro + '</div>'; };
      html += M.filtros([
        /* a busca é o campo mais largo (classe do kit: 1º campo cresce) */
        campo("Buscar", '<input id="fo-busca" placeholder="nome, número, cliente…" value="' + Util.esc(f.busca || "") + '" autocomplete="off">'),
        campo("Cliente", '<select id="fo-cliente">' + opt("", "Todos", f.cliente || "") + r.clientes.map(function (c) { return opt(c, c, f.cliente || ""); }).join("") + '</select>'),
        (k.porEstado && Object.keys(k.porEstado).length > 1 ? campo("Estado", '<select id="fo-estado">' +
          opt("", "Todos", f.estado || "") + Orcamento.ORDEM_ESTADO.filter(function (e) { return k.porEstado[e]; }).map(function (e) {
            return opt(e, ((typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[e]) ? Aprovacao.ESTADOS[e].rotulo : e) + " (" + k.porEstado[e].qtd + ")", f.estado || ""); }).join("") + '</select>') : ""),
        (r.tipos.length ? campo("Tipo", '<select id="fo-tipo">' + opt("", "Todos", f.tipo || "") + r.tipos.map(function (c) { return opt(c, c, f.tipo || ""); }).join("") + '</select>') : ""),
        campo("Valor", '<select id="fo-faixa">' + opt("", "Qualquer", f.faixa || "") + Orcamento.FAIXAS.map(function (x) { return opt(x.id, x.rotulo, f.faixa || ""); }).join("") + '</select>'),
        (k.comControle ? campo("Prazo", '<select id="fo-prazo">' + opt("", "Todos", f.prazo || "") + opt("avencer", "A vencer", f.prazo || "") + opt("vencidos", "Vencidos", f.prazo || "") + '</select>') : ""),
        campo("Ordenar por", '<select id="fo-ordem">' +
          opt("atualizado", "Atualização", f.ordem || "atualizado") + opt("valor", "Maior valor", f.ordem || "atualizado") +
          opt("prazo", "Prazo mais próximo", f.ordem || "atualizado") + opt("estado", "Estado da aprovação", f.ordem || "atualizado") + opt("nome", "Nome", f.ordem || "atualizado") + '</select>')
      ], { direitaHtml:
        (temFiltro ? '<button class="btn sm ghost" data-acao="fo-limpar">Limpar filtros</button>' : "") +
        '<button class="btn sm" data-acao="fo-exportar" title="Exporta a lista como está na tela — o arquivo registra o filtro aplicado">' +
          (typeof Icones !== "undefined" ? Icones.get("excel", 15) : "") + 'Exportar</button>' });

      /* ⚠ `sub` NAO E ENFEITE: sem ele, frases como "ligue em Parâmetros"
         viravam ROTULO — em caixa alta e pesando como titulo. Rotulo nomeia,
         explicacao explica; cada um faz um trabalho so. A cor so com
         significado (roteiro §3): prazo vencido em alerta, conversão boa em pos. */
      html += M.kpis([
        { rotulo: temFiltro ? "no filtro" : "orçamentos", valor: String(k.qtd), sub: temFiltro ? "de " + r.total + " na carteira" : "" },
        { rotulo: "carteira" + (temFiltro ? " (filtrada)" : ""), valor: Util.fmtMoeda(k.carteira) },
        { rotulo: "valor médio", valor: Util.fmtMoeda(k.medio) },
        (k.comControle
          ? { rotulo: "prazos", tom: k.vencidos ? "alerta" : "pos", valor: k.aVencer + (k.vencidos ? " + " + k.vencidos : ""), sub: k.vencidos ? "a vencer · vencidos" : "a vencer" }
          /* sem nenhum prazo controlado, o KPI vira convite — e explica onde
             se liga isso, senão o usuário não descobre que existe */
          : { rotulo: "prazos", valor: "—", sub: "ligue em Parâmetros" }),
        /* FASE 5 — o número que o dono olha. « — » quando nada foi enviado
           ainda: 0% ali seria mentira sobre um funil que nem começou.
           ⚠ ATÉ 03/09/2026 ESTE NÚMERO MEDIA A APROVAÇÃO INTERNA e era lido
           como venda. Agora é o funil comercial: aceitas ÷ enviadas ao cliente. */
        (ind.enviadas
          ? { rotulo: "conversão", tom: ind.conversao >= 50 ? "pos" : "", valor: Util.fmtNum(ind.conversao, 1) + "%", sub: ind.aceitas + " de " + ind.enviadas + " enviadas ao cliente" }
          : { rotulo: "conversão", valor: "—", sub: "registre o envio no orçamento" })
      ]);

      /* VAZIO POR FILTRO ≠ VAZIO DE VERDADE. Sem esta distinção, quem filtra
         demais acha que perdeu orçamento de novo — e a tela de recuperação,
         aqui, seria a resposta errada. */
      if (!r.lista.length) {
        return html + M.vazio({ icone: "buscar", titulo: "Nenhum orçamento neste filtro",
          texto: "São " + r.total + " no total — ajuste ou limpe o filtro para vê-los.",
          acaoHtml: '<button class="btn" data-acao="fo-limpar">Limpar filtros</button>' });
      }

      /* ⚠ A GRADE DE CARTÕES FICA (é o "quadro" do roteiro), sem moldura de
         seção em volta: cartão dentro de cartão é o que o roteiro proíbe. E
         `.orc-card[data-abrir]` é o alvo de clique de sete e2e. */
      /* EXCLUIR EM LOTE (15/12/2026, pedido do Rogério): a lista enchia de cópias "(antes da reimportação …)" que o pacote do
         CertamePRO grava a cada reimportação (js/pacote.js, copiaMotivo "reimportacao-pacote") e só dava para apagar uma a uma.
         A seleção mora em App._loteOrc (id → true) e vale só para o que está nesta lista (filtro e escopo por obra respeitados). */
      var loteSel = (typeof App !== "undefined" && App._loteOrc) || {}, nSel = 0, nCop = 0;
      r.lista.forEach(function (m) { if (loteSel[m.orc.id]) nSel++; if (m.orc.copiaMotivo === "reimportacao-pacote") nCop++; });
      html += '<div class="orc-lote">' +
        '<button class="btn sm" data-acao="orc-lote-todos">' + (nSel === r.lista.length ? "Desmarcar todos" : "Selecionar todos") + '</button>' +
        (nSel ? '<button class="btn sm danger" data-acao="orc-lote-excluir">Excluir selecionados (' + nSel + ')</button>' : "") +
        (nCop ? '<button class="btn sm" data-acao="orc-lote-copias" title="Apaga só as cópias que o sistema guardou antes de cada reimportação do pacote; o orçamento atual de cada edital fica">Limpar cópias de reimportação (' + nCop + ')</button>' : "") +
      '</div>';
      html += '<div class="grid-cards">';
      r.lista.forEach(function (m) {
        var o = m.orc, t = m.tot, p = m.prazo;
        var selo = "";
        if (p.controla) {
          /* ⚠ cor em linha como no resto do sistema: o kit ainda não tem a
             pílula de status (anotado no relatório do padrão de tela) */
          var cor = p.estado === "vencido" ? "#dc2626" : (p.estado === "ok" ? "#16a34a" : "#ea580c");
          var txt = p.estado === "vencido" ? "vencido há " + Math.abs(p.dias) + "d"
                  : (p.estado === "hoje" ? "vence hoje" : "vence em " + p.dias + "d");
          selo = '<span class="g-pill" style="background:' + cor + '22;color:' + cor + '">' + txt + '</span> ';
        }
        /* pilula do estado: rascunho nao vira ruido visual - so aparece quando
           o orcamento JA entrou no ciclo (foi enviado alguma vez) */
        var est = m.estado, info = (typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[est]) ? Aprovacao.ESTADOS[est] : null;
        var CORES = { cinza: "#64748b", ambar: "#ea580c", verde: "#16a34a", vermelho: "#dc2626" };
        var pilula = (info && est !== "rascunho")
          ? '<span class="g-pill" style="background:' + CORES[info.cor] + '22;color:' + CORES[info.cor] + '">' + Util.esc(info.rotulo) + '</span> ' : "";
        var el = Orcamento.tempoElaboracao(o);
        html += '<div class="card orc-card" data-abrir="' + o.id + '">' +
          // lixeira dentro do card clicável: o dispatch resolve o botão ANTES do abrir
          '<button class="btn sm ico danger orc-del" data-del-orc="' + o.id + '" title="Excluir este orçamento (pede confirmação)" aria-label="Excluir este orçamento">' + (typeof Icones !== 'undefined' ? Icones.get('lixeira', 15) : '') + '</button>' +
          '<label class="orc-sel" title="Selecionar para excluir em lote"><input type="checkbox" data-lote-orc="' + o.id + '"' + (loteSel[o.id] ? " checked" : "") + ' aria-label="Selecionar este orçamento"></label>' +
          '<h3>' + Util.esc(o.nome) + '</h3>' +
          '<div class="meta">' + Util.esc(o.numero) + ' · ' + Util.esc(o.cliente.nome || "Sem cliente") + '</div>' +
          '<div class="meta">' + t.qtdEtapas + ' etapas · ' + t.qtdItens + ' itens · BDI ' + Util.fmtPct(t.bdiPercentual) + '</div>' +
          '<div class="valor">' + Util.fmtMoeda(t.precoVenda) + '</div>' +
          '<div class="meta mt">' + pilula + selo + 'Atualizado ' + Util.fmtData(o.atualizadoEm) +
            /* esforço quando existe (dias em que o orçamento foi mexido),
               calendário como retaguarda para quem é anterior à fase 3 —
               e o title diz QUAL das duas contas está na tela, senão o
               número muda de significado sem o usuário perceber */
            (el.diasTrabalhados
              ? ' · <span title="Dias em que este orçamento foi editado (esforço, não calendário)">elaboração: ' +
                el.diasTrabalhados + (el.diasTrabalhados === 1 ? " dia" : " dias") + ' de trabalho</span>'
              : (el.dias != null ? ' · <span title="Do primeiro salvamento até a última edição (tempo de calendário)">elaboração: ' +
                (el.dias >= 1 ? el.dias + (el.dias === 1 ? " dia" : " dias") : (el.horas || 0) + "h") + '</span>' : "")) +
          '</div>' +
        '</div>';
      });
      html += '</div>';
      return html;
    },

    /* AVISO DE PRECISÃO — modo "Não arredondar".
     *
     * O motor guarda os totais com toda a precisão e a tela imprime cada um ao
     * centavo. Nesse modo (e SÓ nele) isso faz a conta parecer não fechar por um
     * centavo: round2(custo) + round2(BDI) ≠ round2(preço) quando as frações
     * conspiram — medido em ~19% dos orçamentos. Nos outros quatro modos,
     * inclusive o padrão TCU, fecha sempre.
     *
     * A tentação é "consertar" o número exibido. Não dá: o mesmo trio aparece em
     * seis lugares (cartões, planilha, sintético, relatório, Excel, laudo), e
     * ajustar alguns deles cria DUAS verdades na mesma página — pior que a
     * diferença de um centavo. Então o número fica o do motor, igual em todos, e
     * o documento AVISA de onde vem a diferença. Quem não quer conviver com ela
     * troca o arredondamento em Parâmetros. */
    _seloPrecisao: function (modo) {
      return modo === "nenhum"
        ? ' · valores exibidos ao centavo (arredondamento: "não arredondar")'
        : "";
    },

    // ---------- Tela: Editor de orçamento ----------
    /* =====================================================================
     * O EDITOR NO PADRÃO DE TELA (ROTEIRO-MODULO.md, 08/10/2026)
     *
     * Pedido do Rogério: "tá muito feio, principalmente a parte do orçamento
     * … coisa repetida, mal organizada, poluindo demais: fora". Medido antes
     * desta troca, a 1440 px: título + 3 LINHAS DE BOTÕES (16 botões do mesmo
     * peso) + 4 cartões de KPI de 128 px + abas = a planilha começava em
     * y≈480, mais da metade da tela de um notebook. A barra antiga dizia
     * "nada foi escondido, posição que muda é pior que fila comprida" — o
     * roteiro novo do dono decide o contrário para TODO módulo: 2 ações à
     * vista, o resto no menu "Mais" (sempre no mesmo lugar), UMA primária.
     *
     * A tela agora é, na ordem do kit (js/modulo.js):
     *   CABEÇALHO  nome do orçamento; na linha de contexto [← Orçamentos],
     *              número, cliente e os selos (aprovação, proposta);
     *              à vista [Editar com IA] e [Excel (13 abas)]; "Mais" com o
     *              resto; primária [Gerar Proposta] (vazio: Escopo Inteligente)
     *   AVISO      um só: item sem preço / sem quantidade / desfazer da IA
     *   INDICADORES a faixa única: custo direto, BDI, preço (com o
     *              [Fechar em um valor…] colado ao número que ele muda), itens
     *   ABAS       as nove de sempre, acessíveis por teclado
     *
     * ⚠ O QUE NÃO MUDOU: todo botão continua com o mesmo data-acao e o mesmo
     *   texto (o "Mais" só muda o lugar — Modulo.mais), e as guardas de item
     *   sem preço/sem quantidade são as das funções, não da tela.
     * ⚠ O "Abrir em outra janela" (⧉) e as PORTAS DO MODO FOCO do Cronograma
     *   ([Gerar Proposta]/[Apresentar] repetidos na linha do título) SAÍRAM
     *   da linha do título: o cabeçalho novo não some no foco — só a faixa de
     *   indicadores e o aviso somem (`.orc-cab`) —, então a primária e o
     *   "Mais" ficam à mão na aba Cronograma sem botão em dobro.
     * ===================================================================== */
    renderEditor: function (orc, abaAtiva) {
      var t = Orcamento.totais(orc), M = MOD();
      var ap = (typeof App !== "undefined") ? App : null;
      var vazio = !t.qtdItens;
      var ic = function (n, s) { return typeof Icones !== "undefined" ? Icones.get(n, s) : ""; };
      var bt = function (acao, icone, rot, attrs, classe) {
        return '<button class="btn' + (classe ? " " + classe : "") + '" data-acao="' + acao + '"' + (attrs || "") + '>' + ic(icone) + rot + '</button>';
      };
      /* Escopo Inteligente e o unico caminho para o orcamento VAZIO — ali ele e
         o primario da tela. Com itens dentro, virar item a item ja e o normal e
         ele desce para o "Mais": destaque permanente em botao que ja cumpriu o
         papel e ruido. `t.qtdItens` (do motor) e nao `orc.itens` — os itens
         moram em orc.etapas[].itens[], a lista de primeiro nivel nao existe. */
      var bEscopo = bt("escopo", "escopo", "Escopo Inteligente", ' aria-label="Escopo Inteligente" title="Escopo Inteligente — descreva a obra em texto livre e o agente monta etapas e itens"', vazio ? "primary" : "");
      /* v1.2.83 — o orçamentista também roda num orçamento JÁ montado: pega
         os itens sem preço (ou todos) e casa/precifica/elabora.
         ⚠ ORÇAMENTO VAZIO NÃO TEM O BOTÃO: sem itens ele só respondia "O
         orçamento não tem itens" — botão morto, e bem na tela em que o Escopo
         Inteligente é o primário. */
      var bOrcm = vazio ? "" : bt("orcamentista-orcamento", "ia", "Orçamentista", ' title="Casa os itens desta planilha nas bases escolhidas (código, depois descrição), precifica e elabora composição própria com insumos e coeficientes para o que não existir"');
      /* ⚠ EDITAR COM IA: um botão só para os três alvos (planilha, cronograma,
         textos da proposta) — o atalho [Refinar com IA] da aba Cronograma abre
         este MESMO modal (duas portas com validadores diferentes foi o defeito
         da crítica ia-seguranca). No cabeçalho novo o nome cabe inteiro: o
         rótulo encurtado ("IA", .ia-rot-largo) era remendo da barra de 16
         botões a 1366 px, e saiu com ela. */
      var bIA = '<button class="btn" data-acao="ia-editar" aria-label="Editar com IA" title="Editar com IA — escreva o que mudar: a IA propõe mudanças na planilha, no cronograma ou nos textos da proposta, e você confere cada uma antes de aplicar">' + ic("ia") + 'Editar com IA</button>';
      /* ⚠ O NÚMERO NO RÓTULO É MEDIDO, NÃO ESCRITO DE MEMÓRIA. Dizia "3 abas"
         desde a v1.1.x; em 08/09/2026 o workbook do orçamento de exemplo tinha
         13 planilhas (Resumo, Sintética, Analítica, Parâmetros, Insumos, Curva
         ABC, Cronograma, Gantt, Feriados, Gráficos, Dados IA, Leia-me, _meta).
         A loja vende "Excel VIVO de 13 abas": tools/test-loja-home.js amarra
         os três — rótulo, promessa e exportador. */
      var bExcel = '<button class="btn" data-acao="exportar-excel" title="Workbook vivo com fórmulas: Resumo, Sintética, Analítica, Insumos, Curva ABC, Cronograma, Gantt e mais">' + ic("excel") + 'Excel (13 abas)</button>';
      var bProp = bt("proposta", "proposta", "Gerar Proposta", ' title="Gerar a proposta comercial deste orçamento"', "primary");
      /* ⧉ abre a aba de agora numa janela separada (js/janelas.js), para o
         segundo monitor. Some na demo, dentro da própria janela destacada, e
         sem a trava de carimbo entre janelas (sem ela duas janelas perdiam dado). */
      var abasJan = { planilha: 1, sintetico: 1, insumos: 1, cronograma: 1, execucao: 1, graficos: 1, relatorios: 1 };
      var bJanela = (typeof Janelas !== "undefined" && Janelas.suportado() && Janelas.podeEditar(typeof Store !== "undefined" ? Store : null) && ap && !ap._janela && !ap._demo && abasJan[abaAtiva])
        ? '<button type="button" class="btn jan-abrir" data-acao="janela-abrir" title="Abrir esta aba numa janela separada, para levar ao outro monitor. O que gravar numa aparece na outra." aria-label="Abrir em outra janela">⧉ Abrir em outra janela</button>'
        : '';
      /* O CICLO na mesma fila do "Mais": aprovação interna (aval do gestor
         sobre o preço) e o que aconteceu com o CLIENTE (enviada, resposta).
         Os selos dos dois vão para a linha de contexto — são estado, não ação. */
      var aprov = (ap && ap._aprovBotoesOrc) ? ap._aprovBotoesOrc(orc, true) : null;
      var comercial = (ap && ap._propComercialBotoes) ? ap._propComercialBotoes(orc, true) : null;
      aprov = aprov || { selo: "", botoes: [] };
      comercial = comercial || { selo: "", botoes: [] };

      /* a ordem do "Mais" segue o trabalho: montar → ajustar → planilha →
         conferir → aprovar → entregar → acompanhar */
      /* "O que sai no documento" (js/saidasui.js): só com a prévia ?previa=motor ligada neste aparelho. Desligada, a lista de ações é a de sempre. */
      var bSaidas = (typeof Saidas !== "undefined" && Saidas.previaLigada && Saidas.previaLigada() && !vazio)
        ? bt("saidas-doc", "proposta", "O que sai", ' title="Escolha as seções do documento por tipo de obra (prefeitura, edital, residencial…) e salve como modelo seu"') : "";
      var acoes = [bIA, bExcel].concat(bSaidas ? [bSaidas] : [])
        .concat(vazio ? [] : [bEscopo, bOrcm])
        .concat([
          bt("config-orc", "dados", "Dados", ' title="Cliente, obra, endereço, validade e os textos da proposta"'),
          bt("parametros-orc", "parametros", "Parâmetros", ' title="Arredondamento, encargos, incidência do BDI, categoria e licitação"'),
          bt("reimportar-excel", "reimportar", "Reimportar", ' title="Traz de volta as edições de Qtd/Custo feitas no Excel exportado"'),
          bt("cenarios", "cenarios", "Comparar cenários"),
          bt("orcprec-hub", "ciclo", "Revisões e preços", ' title="Guardar revisões (R00, R01…) e compará-las, atualizar os preços para outra base, comparar bases lado a lado e achar o mesmo serviço em outras bases"'),
          bt("orcprec-conf", "relatorio", "Conferir antes de enviar", ' title="Raio-x do orçamento: sem preço, sem quantidade, BDI fora da faixa do TCU, itens repetidos, parcelas que não fecham, unidade diferente da base e avisos da licitação"'),
          bt("relatorio", "relatorio", "Relatório completo", ' aria-label="Relatório completo" title="Relatório completo"'),
          bt("orc-ref", "relatorio", "Pacote da prefeitura", ' title="Orçamento de referência no padrão do órgão público: sintética, analítica, BDI, encargos, curva ABC, cronograma, memória, cotação e declarações (PDF + Excel)"'),
          bt("orc-precospub", "relatorio", "Comparar com preços públicos", ' title="Compara o preço de cada item com atas e contratos públicos (faixa praticada), com fonte e link; alerta se estiver fora da faixa"'),
          bt("orc-reajuste", "ciclo", "Reajustar por índice", ' title="Reajusta os custos pelo IPCA, INCC-M ou IGP-M oficiais (Banco Central), com a conta mês a mês e a fonte; dá para desfazer"')
        ])
        .concat(aprov.botoes || [])
        .concat(vazio ? [bProp.replace(' primary"', '"')] : [])
        .concat(comercial.botoes || [])
        .concat([
          bt("apresentar", "apresentar", "Apresentar", ' title="Modo apresentação: tela cheia pra reunião com o cliente (setas navegam, Esc sai)"'),
          bt("laudo", "laudo", "Anexo p/ Laudo"),
          bJanela
        ]);

      var html = M.cab({
        id: "orc-ed-cab", icone: "calculadora", titulo: orc.nome,
        /* ← Orçamentos é a porta de volta (data-acao="voltar", N3: texto sem
           moldura em repouso) — na linha de contexto, como uma trilha */
        subHtml: '<button class="btn ghost sm n3" data-acao="voltar" title="Voltar à lista de orçamentos">' + ic("voltar", 15) + 'Orçamentos</button> ' +
          Util.esc(orc.numero || "") + (orc.cliente && orc.cliente.nome ? " · " + Util.esc(orc.cliente.nome) : "") +
          (aprov.selo ? " " + aprov.selo : "") + (comercial.selo ? " " + comercial.selo : ""),
        acoes: acoes,
        primariaHtml: vazio ? bEscopo : bProp
      });

      /* ⚠ `.orc-cab` marca o que o modo foco do Cronograma esconde (app.css):
         o aviso e a faixa de indicadores. A regra antiga mirava `#main > .kpis`
         — qualquer KPI de qualquer tela — e, com a classe do body vazando,
         apagava os cartões da lista e do Painel. Marca no próprio bloco: só o
         que É do editor some. */
      var cab2 = "";

      /* UM AVISO SÓ (roteiro §1): o que exige ação AGORA neste orçamento.
         Item sem preço (erro: proposta e apresentação ficam bloqueadas), item
         sem quantidade (v1.1.232: o item trazido sem metragem não soma no
         total, e a proposta bloqueia por ele) e a última edição da IA que
         ainda dá para desfazer. Antes eram duas faixas soltas mais o botão
         perdido na 1ª linha da barra. */
      var _semPreco = Orcamento.itensSemPreco ? Orcamento.itensSemPreco(orc) : [];
      var _semQtd = Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(orc) : [];
      var _desf = (ap && ap._iaDesfazerBotao) ? ap._iaDesfazerBotao(orc) : '';
      var linhasAv = [];
      /* ORÇAMENTO GUIADO (prévia ?previa=orcamento): o roteiro do topo já diz "N itens sem preço / sem quantidade" e leva à linha;
         o aviso solto com a mesma frase sai — um recado só por assunto. Fora da prévia nada muda. */
      var guiado = (typeof OrcGuia !== "undefined" && typeof OrcGuiaUI !== "undefined" && OrcGuia.previa());
      if (_semPreco.length && !guiado) {
        linhasAv.push('<span><b>' + _semPreco.length + ' item(ns) sem preço:</b> ' +
          _semPreco.slice(0, 5).map(function (i) { return '<b>' + Util.esc(i.numero) + '</b>' + (i.codigo ? ' (' + Util.esc(i.codigo) + ')' : ''); }).join(', ') +
          (_semPreco.length > 5 ? '…' : '') +
          ' — informe o custo unitário nos campos em vermelho. <b>Proposta e apresentação ficam bloqueadas</b> enquanto houver item zerado.</span>');
      }
      if (_semQtd.length && !guiado) {
        linhasAv.push('<span><b>' + _semQtd.length + ' item(ns) sem quantidade:</b> ' +
          _semQtd.slice(0, 5).map(function (x) { return '<b>' + Util.esc(x.item.codigo || String(x.item.descricao || '').slice(0, 18)) + '</b>'; }).join(', ') +
          (_semQtd.length > 5 ? '…' : '') +
          ' — eles não somam no total. Clique em <b>Calcular</b> na linha para levantar a metragem. <b>Proposta e laudo ficam bloqueados</b> enquanto houver item pendente.</span>');
      }
      /* revisão A1: PENDÊNCIAS DE PREÇO — item com preço provisório (mobiliário de alto padrão sob consulta): soma no total
         com o maior preço da categoria, não bloqueia, mas a tela diz que tem de ser cotado */
      var _prov = Orcamento.itensPrecoProvisorio ? Orcamento.itensPrecoProvisorio(orc) : [];
      if (_prov.length) {
        linhasAv.push('<span data-orc-preco-provisorio="' + _prov.length + '"><b>' + _prov.length + ' item(ns) com preço provisório — cotar com o fornecedor:</b> ' +
          _prov.slice(0, 5).map(function (i) { return '<b>' + Util.esc(i.numero) + '</b>' + (i.codigo ? ' (' + Util.esc(i.codigo) + ')' : ''); }).join(', ') +
          (_prov.length > 5 ? '…' : '') + ' — ' + Util.esc(_prov[0].motivo) + '. Entram no total com o maior preço da categoria; ao digitar o preço cotado a pendência sai.</span>');
      }
      /* o roteiro de 4 passos (js/orcguia.js): base → itens → BDI e condições → proposta. Reaproveita o que este render já calculou. */
      if (guiado) cab2 += OrcGuiaUI.roteiroHtml(orc, { totais: t, semPreco: _semPreco, semQtd: _semQtd, provisorio: _prov.length });
      cab2 += this._licitacaoPainel(orc);
      if (_desf && !linhasAv.length) linhasAv.push('<span>A última edição da IA ainda pode ser desfeita — o que você mexeu depois dela fica.</span>');
      if (linhasAv.length || _desf) {
        cab2 += M.aviso({ tom: guiado ? (_prov.length ? "alerta" : "info") : (_semPreco.length ? "erro" : (_semQtd.length || _prov.length ? "alerta" : "info")),
          textoHtml: linhasAv.join(""), acaoHtml: _desf });
      }

      /* FECHAR EM UM VALOR — colado ao Preço de Venda, porque é a pergunta que
         nasce olhando exatamente para esse número: "preciso que dê outro".
         Ação longe do número que ela muda é ação que ninguém acha. O selo do
         fechamento ativo (de onde este preço veio) fica na mesma linha, com o
         texto inteiro no `title` — rastreio, não parágrafo fixo na tela. */
      var subPreco = "";
      if (typeof Fechamento !== "undefined") {
        if (orc.fechamento) {
          var _fx = orc.fechamento, _dl = Util.num(_fx.delta);
          var _rastro = "Este orçamento foi fechado em " + Util.fmtMoeda(_fx.alvo) +
            /* alvo sem os adicionais (js/fechamento.js): ao lado de um preço de venda que os soma */
            (_fx.base === "semOpcionais" ? " (valor da proposta, sem os adicionais opcionais)" : "") + " — " +
            (_dl >= 0 ? "acréscimo" : "desconto") + " de " + Util.fmtMoeda(Math.abs(_dl)) + " sobre os " +
            Util.fmtMoeda(_fx.valorAnterior) + " originais, " +
            /* no combinado o interessante é a DIVISÃO: é ela que responde "de
               onde saiu esse dinheiro?" seis meses depois. 1 casa, não 0: com
               inteiro, 57,5 + 42,5 virava "58% + 43%" = 101% na cara do usuário */
            (_fx.modo === "combinado" && _fx.criterios
              ? _fx.criterios.map(function (c) {
                  return String(((Fechamento.MODOS[c.modo] || {}).rotulo) || c.modo).toLowerCase() + " " + Util.fmtNum(c.pct, 1) + "%";
                }).join(" + ")
              : String(((Fechamento.MODOS[_fx.modo] || {}).rotulo) || _fx.modo).toLowerCase()) + ".";
          subPreco = '<span title="' + Util.esc(_rastro) + '">fechado em ' + Util.fmtMoeda(_fx.alvo) + '</span> ' +
            '<button class="btn ghost sm n3" data-acao="fechar-desfazer" title="Volta os preços ao que eram antes do fechamento">Desfazer fechamento</button>';
        }
        subPreco += '<button class="btn ghost sm n3" data-acao="fechar-valor" title="Chegar a um valor final definido, distribuindo a diferença no BDI, nos itens ou numa parcela">' +
          ic("dinheiro", 14) + 'Fechar em um valor…</button>';
      }
      /* MARGEM DE LUCRO (prévia ?previa=motor): colada ao preço de venda, ao lado do "Fechar em um valor…" — é a pergunta
         "quanto sobra de lucro neste preço?" e a inversa. Fora da prévia o botão não existe. */
      if (typeof Margem !== "undefined" && Margem.previa()) {
        subPreco += '<button class="btn ghost sm n3" data-acao="margem-abrir" title="Quanto sobra de lucro neste preço (em R$ e em %) e o BDI que leva ao lucro que você quer">' +
          ic("dinheiro", 14) + 'Margem de lucro</button>';
      }
      var _parcial = Orcamento.avisoTotalParcial ? Orcamento.avisoTotalParcial(orc) : "";
      if (_parcial) subPreco = '<b data-orc-total-parcial="1" style="color:var(--perigo,#b42318)">' + Util.esc(_parcial) + '</b> ' + (subPreco || "");
      cab2 += M.kpis([
        { rotulo: "custo direto", valor: Util.fmtMoeda(t.custoDireto) },
        { rotulo: "BDI", valor: Util.fmtPct(t.bdiPercentual), sub: Util.fmtMoeda(t.bdiValor) },
        { rotulo: "preço de venda", tom: "pos", valor: Util.fmtMoeda(t.precoVenda), subHtml: subPreco },
        { rotulo: "itens / etapas", valor: t.qtdItens + " / " + t.qtdEtapas }
      ]);
      html += '<div class="orc-cab">' + cab2 + '</div>';

      // Abas — ícone SVG padronizado em todas (nada de emoji), pelo kit (teclado)
      /* ⚠ A LISTA DE COMPRAS FICA COLADA NO RESUMO, e nao no fim. A planilha
         responde por SERVICO (alvenaria, reboco); "Insumos & ABC" responde a
         mesma obra por MATERIAL, que e como se compra. */
      html += M.abas([
        ["planilha", "Planilha", "planilha"],
        ["sintetico", "Sintético", "sintetico"],
        ["insumos", "Insumos & ABC", "insumo"],
        ["cronograma", "Cronograma", "cronograma"],
        ["execucao", "Execução", "execucao"],
        ["paredecebola", "Parede-Cebola", "paredecebola"],
        ["graficos", "Gráficos", "graficos"],
        ["relatorios", "Relatórios", "relatorios"],
        ["bdi", "BDI & Parâmetros", "bdi"]
      ].map(function (a) { return { id: a[0], rotulo: a[1], icone: a[2], ativa: abaAtiva === a[0] }; }));

      html += '<div id="aba-conteudo">';
      if (abaAtiva === "sintetico") html += this.renderSintetico(orc);
      else if (abaAtiva === "insumos") html += this.renderInsumosOrc(orc);
      else if (abaAtiva === "cronograma") html += this.renderCronograma(orc);
      else if (abaAtiva === "execucao") html += this.renderExecucao(orc);
      else if (abaAtiva === "paredecebola") html += this.renderParedeCebola(orc);
      else if (abaAtiva === "graficos") html += this.renderGraficos(orc);
      else if (abaAtiva === "relatorios") html += this.renderRelatorios(orc);
      else if (abaAtiva === "bdi") html += this.renderBdi(orc);
      else html += this.renderPlanilha(orc);
      html += '</div>';
      return html;
    },

    // ----- Aba Planilha (analítico editável) -----
    /* =================================================================
     * ÍNDICE DE ETAPAS — o "mestre" do mestre-detalhe
     *
     * Com 22 etapas e 220 itens (o tamanho que uma obra de verdade tem), a
     * planilha vira uma fita: chegar na última etapa custa rolar o
     * orçamento inteiro, e não existe nenhum lugar onde se veja a
     * ESTRUTURA — quantas etapas há e quanto pesa cada uma.
     *
     * O concorrente resolve isso com um painel de fases à esquerda e o
     * detalhe à direita. Reescrever a planilha nesse molde seria mexer na
     * tela mais sensível do sistema (edição na célula, mover item, sub
     * etapa, arredondamento vindo do motor). Aqui o mesmo ganho vem por
     * FILTRO: o índice mostra a estrutura e escolhe qual etapa a tabela
     * desenha. A tabela não mudou.
     *
     * ⚠ O FILTRO É DE EXIBIÇÃO, NUNCA DE CONTA. Os totais do topo, o
     * subtotal de cada etapa e tudo que sai em documento continuam vindo de
     * `Orcamento.calcular(orc)` INTEIRO. Filtrar a tabela e deixar o total
     * seguir o recorte faria a tela dizer que o orçamento encolheu — e
     * alguém mandaria proposta com o preço de uma etapa só.
     *
     * ⚠ E SÓ APARECE A PARTIR DE 5 ETAPAS. Num orçamento de três, o painel
     * ocuparia um quarto da largura para listar o que já está inteiro na
     * tela ao lado.
     * ================================================================= */
    _indiceEtapas: function (orc, calc) {
      var etapas = orc.etapas || [];
      if (etapas.length < 5) return "";
      var foco = (typeof App !== "undefined") ? App._etapaFoco : "";
      var porEtapa = [];
      Util.arr(calc.linhas).forEach(function (L) {
        var s = porEtapa[L.etapaIdx] || (porEtapa[L.etapaIdx] = { custo: 0 });
        s.custo += L.custoTotal;
      });
      var total = 0;
      etapas.forEach(function (e, i) { total += (porEtapa[i] || { custo: 0 }).custo; });

      var h = '<aside class="idx-etapas" aria-label="Etapas do orçamento">'
        + '<button class="idx-item' + (!foco ? " on" : "") + '" data-etapa-foco="">'
        + '<span class="idx-nome">Todas as etapas</span>'
        + '<span class="idx-val">' + Util.fmtMoeda(total) + '</span></button>';
      etapas.forEach(function (e, i) {
        var c = (porEtapa[i] || { custo: 0 }).custo;
        /* a barrinha e a leitura de RELEVANCIA: qual etapa leva o dinheiro.
           E o mesmo que a curva ABC faz por insumo, aqui por etapa. */
        var pct = total > 0 ? Math.round(c / total * 100) : 0;
        h += '<button class="idx-item' + (foco === e.id ? " on" : "") + '" data-etapa-foco="' + Util.esc(e.id) + '"'
          + ' title="' + Util.esc(e.nome) + ' — ' + pct + '% do custo direto">'
          + '<span class="idx-num">' + (i + 1) + '</span>'
          + '<span class="idx-nome">' + Util.esc(e.nome) + '</span>'
          + '<span class="idx-val">' + Util.fmtMoeda(c) + '</span>'
          + '<span class="idx-barra"><i style="width:' + pct + '%"></i></span>'
          + '</button>';
      });
      return h + '</aside>';
    },
    /* A LARGURA ESCOLHIDA DO ÍNDICE e a ALÇA de puxar a borda dele (espec
       crono-janelas, F7). Devolve {estilo, alca} para o `.pl-com-indice`.
       ⚠ Só com a fiação das alças (js/paineisui.js): sem ela ninguém consegue
       voltar ao padrão, e uma largura esquecida no disco viraria trava sem
       porta (a mesma regra do Paineis.opcoesGantt). Sem ela sai "" e "" — a
       Planilha da 1.2.77.
       ⚠ A largura vai na variável `--idx-w`, e não em `grid-template-columns`
       em linha: o atributo `style` venceria a media query de 1100 px do
       app.css e, no tablet, a tabela ficaria espremida ao lado de um índice
       que deveria ter virado fita horizontal. */
    _indiceAlca: function () {
      var out = { estilo: "", alca: "" };
      if (typeof PaineisUI === "undefined" || typeof Paineis === "undefined" || !Paineis || typeof Paineis.alcaHtml !== "function") return out;
      var prefs = {};
      try { prefs = (typeof App !== "undefined" && typeof App._gxPaineis === "function") ? (App._gxPaineis() || {}) : {}; } catch (e) { prefs = {}; }
      var w = Paineis.limitar("idxLargura", prefs.idxLargura, {});
      if (w != null) out.estilo = ' style="--idx-w:' + w + 'px"';
      out.alca = Paineis.alcaHtml("idxLargura", "vertical", "Largura do índice de etapas", w, Paineis.IDX[0], Paineis.IDX[1]);
      return out;
    },

    /* BARRA DA SELEÇÃO EM LOTE: quantidade, etapa e exclusão para as linhas selecionadas. Flutua
       embaixo da tela (a planilha rola por baixo). Vazia quando não há seleção.
       ⚠ NÃO TEM "BDI": o item não carrega BDI próprio — o BDI é do orçamento inteiro (Parâmetros) —,
       e inventar um campo por item mudaria o preço de venda de todos os documentos. */
    renderSelBar: function (orc, sel) {
      var n = 0; for (var k in sel) { if (sel[k]) n++; }
      if (!n) return "";
      var ops = '<option value="">escolher…</option>' + Util.arr(orc.etapas).map(function (e, i) {
        return '<option value="' + Util.esc(e.id) + '">' + Util.esc((i + 1) + ". " + (e.nome || "Etapa")) + '</option>';
      }).join("");
      return '<div class="pl-sel" id="pl-sel-bar" role="region" aria-label="Itens selecionados">' +
        '<span class="pl-sel-n"><b>' + n + '</b> ' + (n === 1 ? "item selecionado" : "itens selecionados") + '</span>' +
        '<span class="pl-sel-fim"><button type="button" class="btn sm danger" data-acao="pl-sel-excluir">Excluir</button>' +
        '<button type="button" class="btn sm ghost" data-acao="pl-sel-limpar" title="Tira a seleção (Esc)">Limpar</button></span>' +
        '<span class="pl-sel-g"><label class="pl-sel-c"><span class="pl-sel-t">Quantidade</span><input id="pl-sel-qtd" inputmode="decimal" placeholder="ex.: 12,5" aria-label="Quantidade para as linhas selecionadas" autocomplete="off"></label>' +
        '<button type="button" class="btn sm" data-acao="pl-sel-qtd" title="Define esta quantidade em todas as linhas selecionadas">Aplicar</button></span>' +
        '<span class="pl-sel-g"><label class="pl-sel-c"><span class="pl-sel-t">Etapa</span><select id="pl-sel-etapa" aria-label="Etapa de destino">' + ops + '</select></label>' +
        '<button type="button" class="btn sm" data-acao="pl-sel-mover" title="Leva as linhas selecionadas para o fim da etapa escolhida">Mover</button></span></div>';
    },

    renderPlanilha: function (orc) {
      /* MODO LICITAÇÃO (js/licitacao.js): quem passou da referência do órgão
         ganha selo na linha; item do órgão trava quantidade e remoção. Sem
         licitação ligada `_licAv` é null e a planilha sai como sempre saiu. */
      var _licAv = (typeof Licitacao !== "undefined" && Licitacao.ativo(orc)) ? Licitacao.avisos(orc) : null;
      var recTudo = (typeof App !== "undefined" && App._etapasRecolhidas && orc.etapas.length)
        ? !orc.etapas.some(function (e) { return !App.etapaRecolhida(orc.id, e.id); }) : false;
      /* o índice de etapas (barra lateral) ROUBA largura da planilha, então
         nasce OCULTO e só aparece quando o usuário pede — a escolha fica salva.
         Botão só quando há índice para mostrar (>= 5 etapas, ver _indiceEtapas). */
      var _idxOn = (typeof App !== "undefined") ? !!App._idxAberto : false;
      var _temIdx = orc.etapas.length >= 5;
      /* MODO COMPACTO: linha mais baixa e fonte menor, para caber mais item na
         tela em obra grande. É preferência de TELA (não do orçamento), então
         mora no localStorage e vale para qualquer planilha que o usuário abrir. */
      var _cmpOn = (typeof App !== "undefined") ? !!App._plCompacta : false;
      /* MODO LEITURA (14/12/2026, desenho do NT Orça a pedido do Rogério): a planilha sai pela tabela
         própria de js/planilhant.js. Preferência de TELA (App._plLeitura); os números são os mesmos. */
      var _leitOn = (typeof App !== "undefined") && !!App._plLeitura && typeof PlanilhaNT !== "undefined";
      /* ITEM SEM PREÇO → A IA COMPÕE (Rogério, 21/10/2026: "tem que ter a opção de clicar onde está sem
         o valor e gerar a composição com valores usando a IA; e uma opção para todos os pendentes"). */
      var _semPreco = 0;
      /* também conta a composição PRÓPRIA com insumo sem preço: ela tem preço "parcial" (barato) e o botão
         completa pelas bases, sem IA (App._completarInsumosProprias) */
      var _insSem = function (i0) {
        if (i0.baseFonte !== "PROPRIA" || !i0.codigo || typeof Bases === "undefined" || !Bases.obter) return false;
        var c0 = Bases.obter("PROPRIA", i0.codigo);
        return !!(c0 && (c0.insumos || []).some(function (x) { return !(Number(x.custoUnitario) > 0); }));
      };
      orc.etapas.forEach(function (e0) { (e0.itens || []).forEach(function (i0) { if (!(Util.num(i0.custoUnitario) > 0) || _insSem(i0)) _semPreco++; }); });
      UI._insSemPreco = _insSem;
      /* CURVA ABC NA PLANILHA (13/11/2026): a classe de cada item vem de
         Orcamento.curvaABC — a MESMA do Excel e do relatório (A até 80% do custo,
         B até 95%, C o resto); a tela não faz conta própria. É preferência de TELA
         (App._plAbc: "" desligada · "1" marcador · "A" só os itens A). */
      var _abcModo = (typeof App !== "undefined") ? String(App._plAbc || "") : "";
      var _abcBotoes = '<button class="btn sm ghost' + (_abcModo ? ' primary' : '') + '" data-acao="pl-abc" aria-pressed="' + (_abcModo ? 'true' : 'false') + '" title="' +
          (_abcModo ? 'Esconder a marca A, B ou C dos itens' : 'Marcar cada item com a classe da curva ABC: A = os itens que somam 80% do custo, B = os 15% seguintes, C = os 5% finais') + '">Curva ABC</button>' +
        (_abcModo ? '<button class="btn sm ghost' + (_abcModo === "A" ? ' primary' : '') + '" data-acao="pl-abc-a" aria-pressed="' + (_abcModo === "A" ? 'true' : 'false') + '" title="Mostrar só os itens da classe A (os poucos que decidem o preço)">Só A</button>' : '');
      /* ANALÍTICOS NA PLANILHA: o analítico de cada item aberto embaixo dele. A escolha fica NO ORÇAMENTO
         (config.analiticosPlanilha = { ativo, abertos: { itemId: true } }), não só na tela. */
      var _anCfg = (orc.config && orc.config.analiticosPlanilha) || {}, _anAtivo = !!_anCfg.ativo, _anAbertos = _anCfg.abertos || {};
      var _anBotoes = '<button class="btn sm ghost' + (_anAtivo ? ' primary' : '') + '" data-acao="pl-an-toggle" aria-pressed="' + (_anAtivo ? 'true' : 'false') + '" title="' +
          (_anAtivo ? 'Esconder os analíticos (a composição de cada item) da planilha' : 'Mostrar o analítico (insumos, coeficientes e custos) embaixo de cada item') + '">' + (_anAtivo ? 'Ocultar analíticos' : 'Mostrar analíticos') + '</button>' +
        (_anAtivo ? '<button class="btn sm ghost" data-acao="pl-an-abrir" title="Abrir o analítico de todos os itens">Abrir todos</button><button class="btn sm ghost" data-acao="pl-an-fechar" title="Fechar o analítico de todos os itens">Fechar todos</button>' : '');
      var html = '<div class="flex between mb"><div>' +
        (_semPreco ? '<button class="btn sm success" data-acao="pendentes-ia" title="A IA cria a composição (insumos, coeficientes e o preço das bases) de cada item sem preço deste orçamento">' +
          (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' ' + _semPreco + (_semPreco === 1 ? ' item sem preço' : ' itens sem preço') + ' — Precificar com IA</button>' : '') +
        '</div><div style="display:flex;gap:6px;align-items:flex-start">' +
        '<!--colmenu-->' +
        _anBotoes +
        _abcBotoes +
        '<button class="btn sm ghost' + (_leitOn ? ' primary' : '') + '" data-acao="pl-leitura" aria-pressed="' + (_leitOn ? 'true' : 'false') + '" title="' +
          (_leitOn ? 'Voltar à planilha clássica' : 'Modo leitura: uma coluna para cada coisa, peso de cada item e os botões aparecendo só no item apontado') + '">' +
          (_leitOn ? 'Planilha clássica' : 'Modo leitura') + '</button>' +
        '<button class="btn sm ghost pl-ajuda" data-acao="pl-atalhos" aria-label="Atalhos da planilha" title="Atalhos de teclado e seleção de várias linhas">?</button>' +
        '<button class="btn sm ghost' + (_cmpOn ? ' primary' : '') + '" data-acao="pl-compacta" title="' +
          (_cmpOn ? 'Voltar ao tamanho normal das linhas' : 'Modo compacto: linhas mais baixas, cabe mais item na tela') + '">' +
          (typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + (_cmpOn ? ' Normal' : ' Compacto') + '</button>' +
        (_temIdx ? '<button class="btn sm ghost' + (_idxOn ? ' primary' : '') + '" data-acao="idx-toggle" title="Mostrar/ocultar o índice de etapas na lateral (some para dar mais largura à planilha)">' +
          (typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + ' Etapas</button>' : "") +
        (orc.etapas.length > 1 ? '<button class="btn sm ghost" data-acao="etapas-recolher-todas" title="Orçamento grande: recolha as etapas para enxergar o todo">' +
          (recTudo ? "\u25BE Expandir todas" : "\u25B8 Recolher todas") + '</button>' : "") +
        '<button class="btn sm" data-acao="add-etapa">+ Etapa</button></div></div>';
      if (!orc.etapas.length) {
        html = html.replace("<!--colmenu-->", "");
        html += MOD().vazio({ icone: "planilha", titulo: "Planilha vazia", texto: "Adicione uma etapa (ex.: Serviços Preliminares) em + Etapa e depois os itens da SINAPI — ou descreva a obra no Escopo Inteligente." });
        return html;
      }
      html += this._faixaAjustes(orc);
      var _calcIdx = Orcamento.calcular(orc);
      /* COLUNAS EXTRAS (js/colunas.js): preço c/ BDI, custo MO/MAT/EQ e preço de
         referência. O menu "Colunas" fica no topo; a escolha mora no orçamento. */
      var _lay = (typeof Colunas !== "undefined") ? Colunas.layout(orc) : { pubdi: false, cat: false, ref: false, nPre: 0, nPos: 0, total: 9, algumaNova: false };
      html = html.replace("<!--colmenu-->", (typeof Colunas !== "undefined") ? UI._menuColunas(orc, _calcIdx) : "");
      /* só monta o índice quando o usuário ligou — oculto por padrão, para a
         planilha usar a largura toda (era a queixa do espaço roubado). */
      var _idx = _idxOn ? this._indiceEtapas(orc, _calcIdx) : "";
      /* a tabela SEMPRE mora num container que rola de lado (.pl-tabela):
         sem isso, no caminho sem índice, dar min-width à Descrição empurraria
         a página inteira em vez de rolar só a planilha.
         ⚠ O .pl-tabela abre SÓ antes do <table>, dentro da coluna .pl-col: ele é
         a caixa que rola (js/plfixa.js), e o aviso de filtro e a faixa "Custo
         MO/MAT/EQ" têm de ficar parados acima dela, junto com os títulos. */
      var _idxA = _idx ? this._indiceAlca() : null;
      if (_idx) html += '<div class="pl-com-indice"' + _idxA.estilo + '>' + _idx + _idxA.alca + '<div class="pl-col">';
      else html += '<div class="pl-col">';
      var _foco = (typeof App !== "undefined") ? App._etapaFoco : "";
      if (_foco) {
        var _nomeFoco = "";
        (orc.etapas || []).forEach(function (e) { if (e.id === _foco) _nomeFoco = e.nome; });
        /* ⚠ QUEM FILTROU TEM DE VER QUE FILTROU. Tabela curta sem aviso se le
           como orçamento pequeno — e o total do topo continua sendo o do
           orçamento inteiro, o que faria os dois números parecerem brigar. */
        html += '<div class="pl-foco">Mostrando só <b>' + Util.esc(_nomeFoco) + '</b>'
          + ' <span class="muted">— os totais acima continuam sendo do orçamento inteiro</span>'
          + ' <button class="btn sm ghost" data-etapa-foco="">Ver todas</button></div>';
      }
      // Linhas e subtotais vêm da FONTE ÚNICA (Orcamento.calcular): a planilha da
      // tela precisa mostrar exatamente o mesmo número do Excel, do relatório e
      // do laudo — o critério de arredondamento é do orçamento, não da tela.
      var _c = Orcamento.calcular(orc);
      /* SELEÇÃO DE LINHAS (13/11/2026): estado de TELA (App._sel, por orçamento); a linha selecionada
         ganha `lin-sel`, e a barra de lote flutua embaixo (renderSelBar). */
      var _sel = (typeof App !== "undefined" && App._selOrc === orc.id && App._sel) ? App._sel : {};
      var _abcDe = null;
      if (_abcModo) {
        _abcDe = {};
        var _ab = Orcamento.curvaABC(orc, _c);
        _ab.linhas.forEach(function (x) { _abcDe[x.itemId] = x.classe; });
        if (_abcModo === "A") {
          html += '<div class="pl-foco">Mostrando só os <b>' + _ab.resumo.A.qtd + '</b> itens da classe A, que somam <b>' + Util.fmtNum(_ab.resumo.A.pct, 1) + '%</b> do custo direto' +
            ' <span class="muted">— os subtotais das etapas e os totais do topo continuam sendo do orçamento inteiro</span>' +
            ' <button class="btn sm ghost" data-acao="pl-abc-a">Ver todos</button></div>';
        }
      }
      /* ⚠ O RÓTULO DA COLUNA TEM DE DIZER O QUE ESTÁ NELA. Com o BDI incidindo
         sobre o preço FINAL (`bdiIncidencia: "final"`), `L.precoTotal` é CUSTO
         — o BDI é uma parcela única no fim — e a coluna chamada "Preço Venda"
         mostrava custo, na etapa e no item. O subtotal da etapa continua sendo
         a SOMA DAS LINHAS IMPRESSAS (trocá-lo pelo sintético faria a etapa não
         bater com os próprios itens e o BDI aparecer duas vezes no documento):
         o que estava errado era o nome, não o número. Mesmo critério que o
         boletim de medição já usa (js/gestao.js: "Preço c/BDI" × "Preço de
         custo"). Achado na revisão de 11/09/2026: a seção 1 do laudo mostrava
         110,00 na etapa e a seção 2 do MESMO laudo, 100,00. */
      var _rotPreco = _c.bdiNoPU ? "Preço Venda" : "Preço de custo";
      /* MO/MAT/EQ: o analítico que falta (SINAPI e estaduais) é pedido aqui, e
         a planilha redesenha quando chega (App._colunasAnaGarantir) */
      if (_lay.cat && typeof App !== "undefined" && App._colunasAnaGarantir) { try { App._colunasAnaGarantir(orc); } catch (eCA) {} }
      var _catX = _lay.cat ? Colunas.categorias(orc, _c, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(orc) : null) : null;
      var _refX = _lay.ref ? Colunas.mapaReferencias(orc, _c) : {};
      if (_catX) html += UI._faixaCobCat(_catX.cobertura);
      html += UI.renderSelBar(orc, _sel);
      if (_leitOn) {
        html += '<div class="pl-tabela pl-tabela-nt">' + PlanilhaNT.tabela(orc, _c, {
          sel: _sel, foco: _foco, abcDe: _abcDe, abcModo: _abcModo, licAv: _licAv, anAtivo: _anAtivo, anAbertos: _anAbertos,
          recolhida: function (id) { return (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(orc.id, id) : false; },
          travado: function (it) { return !!(_licAv && Licitacao.itemTravado(orc, it)); },
          insSemPreco: _insSem,
          /* lançamento rápido (js/lancrapido.js): só vale para ESTE orçamento */
          lanc: (typeof App !== "undefined" && App._lancRap && App._lancRap.orc === orc.id) ? App._lancRap : null,
          lancChips: (typeof App !== "undefined" && App._lancRapChips) ? App._lancRapChips(orc) : []
        }) + '</div>';
        /* fecha o .pl-col; com índice, também o .pl-com-indice */
        html += _idx ? '</div></div>' : '</div>';
        return html;
      }
      html += '<div class="pl-tabela"><table class="tbl tbl-plan' + (_cmpOn ? ' tbl-compacta' : '') + (_lay.algumaNova ? ' tbl-plan-larga' : '') + '"><thead><tr>' +
        '<th>Item</th><th>Código</th><th>Descrição</th><th>Unid</th>' +
        '<th class="num">Qtd</th><th class="num">Custo Unit</th>' +
        (_lay.pubdi ? '<th class="num pl-w1 col-nosso" title="Preço unitário COM BDI (' + Util.esc(Util.fmtPct(_c.pct)) + '), no mesmo arredondamento do orçamento. Ao lado, o Custo Unit é sem BDI.">Preço unit. c/ BDI</th>' : '') +
        (_lay.ref ? '<th class="num pl-w1 col-ref" title="Preço unitário de referência do órgão (com BDI quando o edital traz).">Preço ref.</th>' +
          '<th class="num pl-w1" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA) + '. Vermelho: nosso preço ABAIXO da referência. Verde: igual ou até ' + Util.esc(Util.fmtNum(Colunas.limite(orc), 1)) + '% acima. Laranja: mais de ' + Util.esc(Util.fmtNum(Colunas.limite(orc), 1)) + '% acima.">Dif. %</th>' : '') +
        '<th class="num">Custo Total</th>' +
        (_lay.cat ? '<th class="num pl-w1" title="Parte de mão de obra do Custo Total da linha, na proporção do analítico do item (MO + MAT + EQ fecha com o Custo Total).">Custo MO</th><th class="num pl-w1" title="Parte de material do Custo Total da linha, na proporção do analítico do item.">Custo MAT</th><th class="num pl-w1" title="Parte de equipamento do Custo Total da linha, na proporção do analítico do item.">Custo EQ</th>' : '') +
        '<th class="num"' + (_c.bdiNoPU ? '' : ' title="Neste orçamento o BDI incide sobre o preço final: as linhas saem a custo e o BDI é uma parcela única. O preço de venda por etapa está no Resumo Sintético."') + '>' + _rotPreco + '</th><th></th></tr></thead><tbody>';

      var _porEtapa = [], _porItem = {}, _porSub = {};
      _c.linhas.forEach(function (L) {
        var s = _porEtapa[L.etapaIdx] || (_porEtapa[L.etapaIdx] = { custo: 0, venda: 0 });
        s.custo += L.custoTotal; s.venda += L.precoTotal;
        _porItem[L.etapaIdx + "|" + L.itemIdx] = L;
      });
      // subtotal de sub etapa vem do MOTOR (c.grupos) — a tela nunca refaz a conta
      Util.arr(_c.grupos).forEach(function (g) { _porSub[g.subEtapaId] = g; });
      var nEtapas = orc.etapas.length;
      orc.etapas.forEach(function (e, ei) {
        /* ⚠ O FILTRO SAI AQUI DENTRO, e `ei` continua sendo o indice REAL do
           array. Filtrar antes (com um `.filter()`) renumeraria as etapas e,
           pior, faria "mover item" e "+ Item" apontarem para a posicao
           errada — as acoes carregam etapaIdx. */
        if (_foco && e.id !== _foco) return;
        // Subtotal da etapa = SOMA DAS LINHAS IMPRESSAS abaixo dela. Com o BDI
        // apartado ("no preço final") o preço do item é de custo, então usar o
        // sintético aqui (que já rateia o BDI) faria a etapa não bater com os
        // próprios itens — e o BDI apareceria duas vezes no documento.
        var sm = _porEtapa[ei] || { custo: 0, venda: 0 };
        var se = { custoDireto: Arred.valor(sm.custo, _c.modo), precoVenda: Arred.valor(sm.venda, _c.modo) };
        // número da etapa = posição (1, 2, 3…); item = 2.1, 2.2… (derivado da posição)
        var numEtapa = String(ei + 1);
        /* recolhido é estado de TELA (App._etapasRecolhidas), nunca do dado.
           A própria linha da etapa jamais some: é ela que segura os subtotais. */
        var rec = (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(orc.id, e.id) : false;
        var nItensEt = e.itens.length;
        var _ehIdentEt = (typeof Licitacao !== "undefined" && Licitacao.ehEtapaIdentificados && Licitacao.ehEtapaIdentificados(e));
        html += '<tr class="etapa-row' + (_ehIdentEt ? ' etapa-ident' : '') + '"><td data-toggle-etapa="' + e.id + '" style="cursor:pointer" title="' + (rec ? "Expandir" : "Recolher") + ' esta etapa"><span data-chevron-etapa="' + e.id + '">' + (rec ? "▸" : "▾") + '</span> <b>' + numEtapa + '</b></td>' +
          '<td colspan="' + (5 + _lay.nPre) + '" data-toggle-etapa="' + e.id + '" style="cursor:pointer" title="' + (rec ? "Expandir" : "Recolher") + ' esta etapa">' + Util.esc(e.nome) +
            ' <span class="muted" style="font-weight:400;font-size:11px">(' + nItensEt + (nItensEt === 1 ? " item" : " itens") + ')</span>' +
            /* ⚠ A ETAPA OPCIONAL CONTINUA NO TOTAL DA TELA (e do Excel, e da
               medição): o que muda é a PROPOSTA, onde ela sai fora do valor
               fechado. Sem este selo, o usuário veria o papel com um total
               menor que o da planilha e pensaria em erro de conta. */
            (_ehIdentEt ? ' <span class="pill ident-edital" title="Itens que o edital, o memorial ou os projetos pedem e a planilha do órgão não tem (ou tem com outra quantidade). Ficam FORA do valor da proposta: servem para justificar preço/risco e para o pedido de esclarecimento. A origem de cada um está na memória de cálculo.">fora da planilha do órgão</span>' : '') +
            (e.opcional ? ' <span class="g-pill" style="background:#7a6b4e22;color:#7a6b4e;font-weight:700;font-size:10.5px" title="Na proposta esta etapa sai como adicional, fora do valor total">adicional</span>' : "") + '</td>' +
          '<td class="num">' + Util.fmtMoeda(se.custoDireto) + '</td>' +
          UI._celulasCatSub(_lay, _catX && _catX.porEtapa[ei]) +
          '<td class="num">' + Util.fmtMoeda(se.precoVenda) + '</td>' +
          '<td class="right"><div class="acoes">' +
          '<button class="btn sm ico" data-mover-etapa="' + e.id + '|-1"' + (ei === 0 ? ' disabled title="Já é a primeira etapa."' : ' title="Subir etapa"') + '>▲</button>' +
          '<button class="btn sm ico" data-mover-etapa="' + e.id + '|1"' + (ei === nEtapas - 1 ? ' disabled title="Já é a última etapa."' : ' title="Descer etapa"') + '>▼</button>' +
          '<button class="btn sm" data-add-item="' + e.id + '">+ Item</button>' +
          (typeof MorUI !== 'undefined' ? MorUI.botaoEtapa(e) : '') +
          '<button class="btn sm" data-add-sub="' + e.id + '" title="Dividir esta etapa em sub etapas (ex.: 1.1 Canteiro de Obras)">+ Sub etapa</button>' +
          '<button class="btn sm ico" data-edit-etapa="' + e.id + '" title="Renomear etapa">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button>' +
          '<button class="btn sm ico' + (e.opcional ? ' primary' : '') + '" data-opc-etapa="' + e.id + '" title="' + (e.opcional
            ? "Voltar a ser parte do valor fechado da proposta"
            : "Marcar como ADICIONAL: na proposta esta etapa sai fora do total, como um opcional que o cliente pode incluir") + '">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '+') + '</button>' +
          '<button class="btn sm ico danger" data-del-etapa="' + e.id + '" title="Remover etapa">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></div></td></tr>';

        /* CORPO DA ETAPA — soltos primeiro, depois um bloco por sub etapa (a mesma
           ordem canônica que Orcamento._normalizarEtapa impõe em e.itens; render
           e numeração TÊM que andar juntos, senão a tela mostra 1.3 em cima de 1.1). */
        var _subs = Orcamento.subEtapas(e), _idxDe = {}, _valido = {}, _soltos = [], _blocos = {};
        e.itens.forEach(function (it, ii) { _idxDe[it.id] = ii; });
        _subs.forEach(function (sx) { _valido[sx.id] = true; _blocos[sx.id] = []; });
        e.itens.forEach(function (it) {
          var sid0 = (it.subEtapaId && _valido[it.subEtapaId]) ? it.subEtapaId : "";
          if (sid0) _blocos[sid0].push(it); else _soltos.push(it);
        });
        // opções do seletor "em que grupo este item está" (só aparece se a etapa tem sub etapa)
        var _optsSub = "";
        if (_subs.length) {
          _optsSub = '<option value="">— solto na etapa —</option>' + _subs.map(function (sx) {
            var gg = _porSub[sx.id];
            return '<option value="' + sx.id + '">' + Util.esc((gg ? gg.numero + " " : "") + sx.nome) + '</option>';
          }).join("");
        }

        function temCodBase(x) { return !!(x && x.codigo && x.codigo !== "—"); }
        function linhaItem(it, posNoGrupo, tamGrupo, subId) {
          var ii = _idxDe[it.id];
          var L = _porItem[ei + "|" + ii] || { custoTotal: 0, precoTotal: 0, numero: "" };
          /* de que base é o item e o que dá para abrir dele: UI._fonteItem (a MESMA regra da planilha
             em modo leitura, js/planilhant.js — as duas não podem discordar sobre o banco do item) */
          var _F = UI._fonteItem(it), fonte = _F.fonte, ehSinapi = _F.ehSinapi, ehPropriaDet = _F.ehPropriaDet,
            ehBaseAna = _F.ehBaseAna, attrBase = _F.attrBase, pillCls = _F.pillCls, rotuloFonte = _F.rotuloFonte;
          // número vem da FONTE ÚNICA (1.2 solto, 1.1.1 dentro de sub etapa)
          var numItem = L.numero || Orcamento.itemNumero(ei, ii);
          var _ehVaga = it.vaga === true;
          var _linkVaga = (_ehVaga && typeof Licitacao !== "undefined") ? Licitacao.linkVagaPdf(orc, it) : "";
          var temCod = it.codigo && it.codigo !== "—";
          /* cadeia do accordion: item de sub etapa some se a SUB ou a ETAPA
             estiver recolhida — por isso os dois ids na mesma marcação. */
          var cadeia = subId ? (subId + " " + e.id) : e.id;
          var recSub = subId && typeof App !== "undefined" && App.etapaRecolhida ? App.etapaRecolhida(orc.id, subId) : false;
          var recLinha = rec || recSub;
          /* "Só A" esconde por classe PRÓPRIA (`abc-fora`), e não por `oculta`: o
             accordion (_aplicarRecolhidas) tira `oculta` de toda linha da etapa
             que expande, e traria de volta os itens que o filtro escondeu. */
          var _abcCls = _abcDe ? _abcDe[it.id] : "";
          var _abcFora = _abcModo === "A" && _abcCls !== "A";
          /* ⚠ A CLASSE `lin` MARCA "ESTA LINHA TEM AS 9 COLUNAS". Sem ela as
             regras de coluna (largura da Descrição, nowrap do Código) eram
             escritas por `td:nth-child(N)` solto e VAZAVAM para a linha de
             etapa, que tem um `<td colspan="5">`: ali o nth-child(3) não é a
             Descrição, é o Custo Total — e a min-width de 280px da Descrição
             inflava a coluna do dinheiro, que foi o vão vazio reclamado no
             print. `table.tbl tr.lin:hover` (css/app.css:537) e o clamp de 2
             linhas do modo compacto já esperavam esta classe; ela nunca foi
             emitida, então as duas regras nasceram mortas. */
          var _ehIdentIt = !!(it.identificadoEdital && it.aCompor);
          /* ORÇAMENTO AUTOMÁTICO: "Ver itens" destaca as linhas que ficaram com o preço do órgão
             (js/licitacaoautoui.js; App._licAutoVer liga e desliga) */
          var _ehAutoBaixa = !!(it.autoOrc && it.autoOrc.baixa === true && typeof App !== "undefined" && App._licAutoVer === true);
          var out = '<tr class="lin' + (recLinha ? ' oculta' : '') + (_abcFora ? ' abc-fora' : '') + (_sel[e.id + "|" + it.id] ? ' lin-sel' : '') + (_ehIdentIt ? ' lin-ident' : '') + (_ehAutoBaixa ? ' lin-auto-baixa' : '') + (_ehVaga ? ' lin-vaga' : '') + '" data-etapa-linhas="' + cadeia + '" data-sel="' + e.id + '|' + it.id + '"' +
            (_ehAutoBaixa ? ' title="' + Util.esc("Preço do órgão mantido pelo orçamento automático: " + (LicitacaoAuto.motivoDoItem(orc, it) || "")) + '"' : '') + '>' +
            // COLUNA "Item" = número hierárquico (2.1). Código SINAPI vai na coluna ao lado (separado).
            '<td class="num-item" title="Clique para selecionar a linha. Ctrl ou Shift + clique seleciona várias."><b>' + numItem + '</b>' +
              (_abcCls ? '<span class="abc-marca abc-' + _abcCls.toLowerCase() + '" title="' + (_abcCls === "A" ? "Classe A: entre os itens que somam 80% do custo direto" : _abcCls === "B" ? "Classe B: os 15% seguintes do custo direto" : "Classe C: os 5% finais do custo direto") + '">' + _abcCls + '</span>' : '') + '</td>' +
            // código CLICÁVEL: abre a composição analítica (mesma ação do 🔍 Insumos)
            '<td>' + (temCod
              ? '<span class="pill ' + pillCls + (ehSinapi || ehPropriaDet || ehBaseAna ? ' cod-click" data-ver-insumos="' + Util.esc(it.codigo) + '" data-vi-item="' + e.id + '|' + it.id + '"' + attrBase + ' title="Clique para abrir o analítico do item (insumos e coeficientes)"' : '"') + '>' + Util.esc(it.codigo) + '</span>'
              /* regime como BADGE colorido (não texto cinza): desonerado salta
                 aos olhos, que é o item que muda o encargo. Onerado é o padrão
                 e não recebe selo, para não virar ruído em toda linha. */
              + (it.desonerado === true ? '<br><span class="pill regime-des" title="SINAPI — encargos COM desoneração">desonerado</span>'
                 : (fonte !== "SINAPI" && fonte !== "SINAPI_DES" ? '<br><span class="pill ' + pillCls + '" style="font-size:9px;padding:1px 6px"' + (fonte === "PROPRIO" ? ' title="Item sem base oficial: preço e composição são da empresa (ou do órgão, sem base informada)"' : '') + '>' + Util.esc(fonte === "PROPRIO" ? "próprio" : rotuloFonte) + '</span>' : ''))
              : '<span class="muted" style="font-size:11px">—</span>') + '</td>' +
            /* ⚠ ITEM PARCIAL NÃO PODE PARECER IGUAL AOS OUTROS. Um serviço
               lançado só com a mão de obra soma ~40% do preço de tabela — sem
               a etiqueta, a planilha entregue não explica a diferença e quem
               confere pensa em erro de preço. */
            /* title com a descrição inteira: no modo compacto a célula corta em
               2 linhas, e sem isto o resto do texto ficaria inalcançável */
            '<td title="' + Util.esc(it.descricao) + '">' + Util.esc(it.descricao) +
              (typeof MorUI !== 'undefined' ? MorUI.marcaItem(e, it) : '') +
              (_ehIdentIt ? ' <span class="pill ident-edital" title="Item identificado no edital, fora da planilha do órgão. Sem código e sem preço: escolha a composição. Motivo e origem (documento, página, trecho) estão na memória de cálculo.">a compor · edital</span>' : '') +
              (_ehVaga ? '<div class="vaga-aviso"><span class="pill vaga-pill">vaga do órgão</span> ' + Util.esc(it.vagaMotivo || "item não lido") +
                ' <span class="vaga-acoes">' + (_linkVaga ? '<button class="btn sm" data-acao="vaga-pdf" data-item="' + e.id + '|' + it.id + '" title="Abre o PDF do edital na página onde este item está">Abrir no PDF' + (it.vagaPdf && it.vagaPdf.pagina ? ' (p. ' + Util.esc(String(it.vagaPdf.pagina)) + ')' : '') + '</button> ' : '') +
                '<button class="btn sm primary" data-acao="vaga-preencher" data-item="' + e.id + '|' + it.id + '" title="Busca o item na base e ocupa esta vaga, no mesmo lugar e com o mesmo número">Preencher</button></span></div>' : '') +
              (it.modoCusto && it.modoCusto !== "total" && Orcamento.MODOS_CUSTO[it.modoCusto]
                ? ' <span class="g-pill" style="background:#2e6f9e22;--gp-t:#29648e;--gp-td:#71abd6;font-weight:700;font-size:10px" title="' +
                  Util.esc(Orcamento.MODOS_CUSTO[it.modoCusto].ajuda) + '">' +
                  Util.esc(Orcamento.MODOS_CUSTO[it.modoCusto].curto) + '</span>' : "") +
              /* marcador discreto: este item usa o BDI DIFERENCIADO (fornecimento). Só aparece quando o motor o aplicou de fato (L.bdiDiferenciado);
                 marcado com a incidência no preço final, o motor o ignora e o selo diz isso em vez de prometer um preço que não existe. */
              (L.bdiDiferenciado ? ' <span class="g-pill" style="background:#0f766e22;--gp-t:#0d6a63;--gp-td:#5eead4;font-weight:700;font-size:10px" title="Este item usa o BDI diferenciado de fornecimento (' + Util.esc(Util.fmtNum(L.bdiPct, 2)) + '%), não o BDI geral.">BDI dif.</span>'
                : (it.bdiDiferenciado === true ? ' <span class="g-pill" style="background:#b4530922;color:#b45309;font-weight:700;font-size:10px" title="Item marcado com BDI diferenciado, mas o BDI incide sobre o preço final (ou o percentual diferenciado está vazio): o diferenciado NÃO está sendo aplicado.">BDI dif. inativo</span>' : "")) + '</td>' +
            '<td>' + Util.esc(Util.unidadeDe(it.unidade, orc)) + '</td>' +
            /* QUANTIDADE PENDENTE (v1.1.226): item trazido de propósito sem
               metragem, para calcular no memorial depois. Ele NÃO soma no
               total — e some do total calado seria pior que o 1 fabricado que
               isto substituiu. Por isso o campo grita, igual ao custo zerado. */
            '<td class="num"><input class="cell' + (it.qtdPendente ? ' cell-erro' : '') + '" data-edit="quantidade" data-eta="' + e.id + '" data-itm="' + it.id + '" value="' + (it.qtdPendente ? '' : Util.fmtNum(it.quantidade, 2)) + '"' +
              (_licAv && Licitacao.itemTravado(orc, it) ? ' readonly title="Item do órgão: quantidade travada no modo licitação (o preço é editável)."' : '') +
              (it.qtdPendente ? ' placeholder="pendente" title="QUANTIDADE PENDENTE — este item não está somando no total. Abra a memória de cálculo para calcular e lançar."' : '') + '></td>' +
            // custo ZERADO = pendência que trava a finalização: o campo grita
            '<td class="num"><input class="cell' + (Util.num(it.custoUnitario) > 0 ? '' : ' cell-erro') + '" data-edit="custoUnitario" data-eta="' + e.id + '" data-itm="' + it.id + '" value="' + Util.fmtNum(it.custoUnitario, 2) + '"' +
              (Util.num(it.custoUnitario) > 0 ? '' : ' title="SEM PREÇO — informe o custo unitário. Orçamento com item zerado não gera proposta nem apresentação."') + '>' +
              UI._seloAjuste(e.id, it) +
              (typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.seloHtml(e.id, it) : "") +
              (_licAv && _licAv.porItem[it.id]
                ? '<br><span class="pill lic-alerta" title="Preço unitário COM BDI de ' + Util.esc(Util.fmtMoeda(_licAv.porItem[it.id].precoUnit)) + ' acima da referência do órgão (' + Util.esc(Util.fmtMoeda(_licAv.porItem[it.id].refComBdi)) + ' com BDI). Não bloqueia; confira.">acima do órgão</span>' : '') + '</td>' +
            UI._celulasRefLinha(orc, L, _lay, _refX) +
            '<td class="num">' + Util.fmtMoeda(L.custoTotal) + '</td>' +
            UI._celulasCatLinha(_lay, _catX && _catX.porLinha[it.id]) +
            '<td class="num">' + Util.fmtMoeda(L.precoTotal) + '</td>' +
            '<td class="right pl-w1"><div class="acoes">' +
              // ▲▼ andam DENTRO do grupo: subir o 1º item de uma sub etapa o
              // arrancaria dela e a numeração sairia 1.1.1, 1.2, 1.1.2.
              '<button class="btn sm ico" data-mover-item="' + e.id + '|' + it.id + '|-1"' + (posNoGrupo === 0 ? ' disabled title="Já é o primeiro item do grupo."' : ' title="Subir item"') + '>▲</button>' +
              '<button class="btn sm ico" data-mover-item="' + e.id + '|' + it.id + '|1"' + (posNoGrupo === tamGrupo - 1 ? ' disabled title="Já é o último item do grupo."' : ' title="Descer item"') + '>▼</button>' +
              ((orc.bdiDiferenciado && Util.num(orc.bdiDiferenciado.percentual) > 0) || it.bdiDiferenciado === true
                ? '<button class="btn sm ico" data-bdi-dif="' + e.id + '|' + it.id + '" aria-pressed="' + (it.bdiDiferenciado === true ? 'true' : 'false') + '" title="' + (it.bdiDiferenciado === true ? 'Usa o BDI diferenciado (fornecimento). Clique para voltar ao BDI geral.' : 'Usar o BDI diferenciado (fornecimento de materiais e equipamentos) neste item.') + '"' + (it.bdiDiferenciado === true ? ' style="font-weight:700;color:#0f766e"' : '') + '>BDI</button>' : '') +
              (_subs.length ? '<select class="cell sel-sub" data-item-sub="' + e.id + '|' + it.id + '" title="Mover este item para outro grupo da etapa">' +
                _optsSub.replace('value="' + (subId || "") + '"', 'value="' + (subId || "") + '" selected') + '</select>' : '') +
              (_anAtivo ? '<button class="btn sm ico" data-acao="pl-an-item" data-item="' + e.id + '|' + it.id + '" aria-pressed="' + (_anAbertos[it.id] ? 'true' : 'false') + '" title="' + (_anAbertos[it.id] ? 'Fechar' : 'Abrir') + ' o analítico deste item">' + (_anAbertos[it.id] ? '\u25BE' : '\u25B8') + '</button>' : '') +
              (typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.botaoHtml(e.id, it) : "") +
              (Util.num(it.custoUnitario) > 0 && !(UI._insSemPreco && UI._insSemPreco(it)) ? '' : '<button class="btn sm success" data-acao="item-compor-ia" data-item="' + e.id + '|' + it.id + '" title="Gera a composição deste item com a IA: insumos, coeficientes e o preço das bases">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Compor com IA</button>') +
              (ehSinapi || ehPropriaDet || ehBaseAna ? '<button class="btn sm" data-ver-insumos="' + Util.esc(it.codigo) + '" data-vi-item="' + e.id + '|' + it.id + '"' + attrBase + ' title="Analítico do item: os insumos e coeficientes desta composição — ver e ajustar">' + (typeof Icones !== 'undefined' ? Icones.get('buscar', 15) : '') + ' Analítico do item</button>' : '') +
              /* com quantidade pendente o botão do memorial vira o caminho
                 principal: é lá que a metragem nasce, então ele se destaca */
              '<button class="btn sm' + (it.qtdPendente ? ' primary' : ' ico') + (!it.qtdPendente && it.memoriaCalculo ? ' primary' : '') + '" data-memoria="' + e.id + '|' + it.id + '" title="' + (it.qtdPendente ? 'CALCULAR A QUANTIDADE — descreva o serviço e o agente monta a conta' : 'Memória de cálculo do quantitativo (Lei 14.133) — sai na aba Memória do Excel') + '">' + (typeof Icones !== 'undefined' ? Icones.get('nota', 15) : '') + (it.qtdPendente ? ' Calcular' : '') + '</button>' +
              (_licAv && Licitacao.itemTravado(orc, it)
                ? '<span class="pill" title="Item da planilha do órgão: não pode ser removido no modo licitação.">órgão</span>'
                : '<button class="btn sm ico danger" data-del-item="' + e.id + '|' + it.id + '" title="Remover item">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button>') + '</div></td></tr>';
          // v1.1.123 — SEMPRE que a composição tiver insumo sem preço coletado no
          // detalhamento, o aviso fica AQUI, embaixo dela na planilha (pedido do
          // Rogério): o usuário clica e informa a cotação manualmente no modal.
          if (ehSinapi) {
            var nSem = UI._insumosSemPrecoDe(it.codigo);
            if (nSem > 0) {
              out += '<tr class="tr-aviso-insumo' + (recLinha ? " oculta" : "") + (_abcFora ? " abc-fora" : "") + '" data-etapa-linhas="' + cadeia + '"><td colspan="' + _lay.total + '">' + UI._avisoInsumoHtml(it.codigo, nSem) + '</td></tr>';
            }
          }
          if (_anAtivo && _anAbertos[it.id]) {
            out += '<tr class="tr-analitico-inline' + (recLinha ? " oculta" : "") + (_abcFora ? " abc-fora" : "") + '" data-etapa-linhas="' + cadeia + '"><td colspan="' + _lay.total + '">' + UI.renderAnaliticoItem(it) + '</td></tr>';
          }
          return out;
        }

        // 1) itens soltos na etapa
        _soltos.forEach(function (it, k) { html += linhaItem(it, k, _soltos.length, ""); });
        // 2) um bloco por sub etapa — cabeçalho (1.1) + os itens dela (1.1.1…)
        _subs.forEach(function (sx, si) {
          var g = _porSub[sx.id] || { numero: "", custoTotal: 0, precoTotal: 0, qtdItens: 0 };
          var recS = (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(orc.id, sx.id) : false;
          var lst = _blocos[sx.id] || [];
          /* Sub etapa VAZIA não tem número (ver Orcamento.calcular): ela ainda não é
             uma linha do orçamento e os entregáveis não a imprimem — dar número aqui
             abriria um buraco na planilha entregue (1.1 → 1.3). Mostra "—" e explica. */
          var rotNum = g.numero ? '<b>' + g.numero + '</b>'
            : '<span class="muted" title="Recebe o número assim que tiver o primeiro item">—</span>';
          /* classe "subetapa", NÃO "sub": `.main .sub` (css/app.css:137) é a regra de
             SUBTÍTULO do app e estava pintando esta linha com --texto-fraco e 13.5px,
             que é justamente o oposto do pedido (mesma fonte e cor da etapa). */
          html += '<tr class="etapa-row subetapa' + (rec ? " oculta" : "") + '" data-etapa-linhas="' + e.id + '">' +
            '<td data-toggle-etapa="' + sx.id + '" style="cursor:pointer" title="' + (recS ? "Expandir" : "Recolher") + ' esta sub etapa"><span data-chevron-etapa="' + sx.id + '">' + (recS ? "▸" : "▾") + '</span> ' + rotNum + '</td>' +
            '<td colspan="' + (5 + _lay.nPre) + '" data-toggle-etapa="' + sx.id + '" style="cursor:pointer" title="' + (recS ? "Expandir" : "Recolher") + ' esta sub etapa">' + Util.esc(sx.nome) +
              ' <span class="muted" style="font-weight:400;font-size:11px">(' + g.qtdItens + (g.qtdItens === 1 ? " item" : " itens") + ')</span></td>' +
            '<td class="num">' + Util.fmtMoeda(g.custoTotal) + '</td>' +
            UI._celulasCatSub(_lay, _catX && _catX.porSub[sx.id]) +
            '<td class="num">' + Util.fmtMoeda(g.precoTotal) + '</td>' +
            '<td class="right"><div class="acoes">' +
            '<button class="btn sm ico" data-mover-sub="' + e.id + '|' + sx.id + '|-1"' + (si === 0 ? ' disabled title="Já é a primeira sub etapa."' : ' title="Subir sub etapa"') + '>▲</button>' +
            '<button class="btn sm ico" data-mover-sub="' + e.id + '|' + sx.id + '|1"' + (si === _subs.length - 1 ? ' disabled title="Já é a última sub etapa."' : ' title="Descer sub etapa"') + '>▼</button>' +
            '<button class="btn sm" data-add-item="' + e.id + '|' + sx.id + '">+ Item</button>' +
            '<button class="btn sm ico" data-edit-sub="' + e.id + '|' + sx.id + '" title="Renomear sub etapa">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button>' +
            '<button class="btn sm ico danger" data-del-sub="' + e.id + '|' + sx.id + '" title="Remover sub etapa (os itens voltam para a etapa)">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></div></td></tr>';
          if (!lst.length) {
            html += '<tr data-etapa-linhas="' + sx.id + ' ' + e.id + '"' + ((rec || recS) ? ' class="oculta"' : "") + '><td></td><td colspan="' + (_lay.total - 1) + '" class="muted" style="font-size:12px">Sub etapa ainda sem itens — use <b>+ Item</b> na linha acima.</td></tr>';
          }
          lst.forEach(function (it, k) { html += linhaItem(it, k, lst.length, sx.id); });
        });
      });
      /* RODAPÉ DE TOTAIS — a planilha fechava sem somar nada e o usuário tinha de
         subir até os cartões do topo para saber quanto deu. Os números saem do
         MESMO _c de Orcamento.calcular que gerou as linhas acima, então batem
         com os cartões, o Excel, o relatório e o laudo.
         Com o BDI apartado ("no preço final") o preço unitário dos itens é de
         CUSTO: aí o BDI PRECISA aparecer como linha própria, senão a coluna não
         fecha com o total — o mesmo cuidado que o relatório completo já tem. */
      var _tt = _c; // mesmos números do motor que geraram as linhas acima
      html += '</tbody><tfoot>';
      if (!_c.bdiNoPU) {
        var _vaziasCat = _lay.cat ? '<td></td><td></td><td></td>' : '';
        html += '<tr class="tot-linha"><td colspan="' + (6 + _lay.nPre) + '">Custo direto</td>' +
          '<td class="num">' + Util.fmtMoeda(_tt.custoDireto) + '</td>' + _vaziasCat + '<td class="num">—</td><td></td></tr>' +
          '<tr class="tot-linha"><td colspan="' + (6 + _lay.nPre) + '">BDI ' + Util.fmtPct(_c.pct) + ' (sobre o preço final)</td>' +
          '<td class="num">—</td>' + _vaziasCat + '<td class="num">' + Util.fmtMoeda(_tt.bdiValor) + '</td><td></td></tr>';
      }
      html += '<tr class="tot-geral"><td colspan="' + (6 + _lay.nPre) + '">TOTAL GERAL' +
          '<span class="muted" style="font-weight:400;font-size:11px">' +
          ' — ' + _c.qtdItens + (_c.qtdItens === 1 ? " item" : " itens") +
          " em " + _c.qtdEtapas + (_c.qtdEtapas === 1 ? " etapa" : " etapas") +
          (_c.qtdSubEtapas ? " e " + _c.qtdSubEtapas + (_c.qtdSubEtapas === 1 ? " sub etapa" : " sub etapas") : "") +
          (_c.bdiNoPU ? " · BDI " + Util.fmtPct(_c.pct) + " embutido no preço unitário" : "") +
          this._seloPrecisao(_c.modo) +
          '</span>' + (Orcamento.avisoTotalParcial && Orcamento.avisoTotalParcial(orc) ? ' <b style="color:var(--perigo,#b42318);font-size:11px">' + Util.esc(Orcamento.avisoTotalParcial(orc)) + '</b>' : '') + '</td>' +
        '<td class="num">' + Util.fmtMoeda(_tt.custoDireto) + '</td>' +
        UI._celulasCatSub(_lay, _catX && _catX.total) +
        '<td class="num">' + Util.fmtMoeda(_tt.precoVenda) + '</td><td></td></tr>' +
        '</tfoot></table>';
      /* fecha o .pl-tabela e o .pl-col; com índice, também o .pl-com-indice */
      html += _idx ? '</div></div></div>' : '</div></div>';
      return html;
    },

    /* De que base é o item e o que dá para abrir dele (planilha clássica E modo leitura).
     * 29/11/2026 (Rogério, Cataguases/MG): o pacote do CertamePRO manda a base do item na ORIGEM
     * (origem "SICRO", "SETOP"…) sem `baseFonte`. A linha só olhava `baseFonte` e o item caía em
     * "PROPRIO": etiqueta laranja e sem botão Analítico — embora o SICRO MG 07/2026 tenha as fichas
     * (4805752, 5501706, 5213419, 5213865) com o MESMO preço da planilha. Origem que é base conhecida
     * (Bases.META, fora PROPRIA) vale como base, igual ao "Analítico do item" (app.js verInsumos). */
    _fonteItem: function (it) {
      var temCodBase = !!(it && it.codigo && it.codigo !== "—");
      var _oB = String(it.origem || "").toUpperCase().trim();
      var _oBase = !it.baseFonte && _oB && _oB !== "PROPRIA" && !Orcamento.ehSinapi(_oB) &&
        typeof Bases !== "undefined" && Bases.META && Bases.META[_oB] ? _oB : "";
      var fonte = it.baseFonte || (Orcamento.ehSinapi(it.origem) ? "SINAPI" : (_oBase || "PROPRIO"));
      /* SINAPI ou SINAPI desonerada: as duas têm analítico oficial e botão de insumos */
      var ehSinapi = Orcamento.ehSinapi(it.origem) && (!it.baseFonte || Orcamento.ehSinapi(it.baseFonte));
      // v1.1.123: composição PRÓPRIA criada no app tem estrutura de insumos → detalhável
      var ehPropriaDet = fonte === "PROPRIA" && (typeof Bases !== "undefined") && (function () {
        var bp = Bases.obter("PROPRIA", it.codigo);
        return !!(bp && bp.insumos && bp.insumos.length);
      })();
      /* base ESTADUAL com analítico (IOPES, SICRO, SEINFRA...): até 16/10/2026
         o botão nem aparecia — o cliente do ES só conseguia abrir a SINAPI */
      var ehBaseAna = !ehSinapi && !ehPropriaDet && temCodBase && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(fonte);
      /* 29/11/2026: composição DO ÓRGÃO trazida no item pelo CertamePRO (Morada Nova 1.1 COM-XXXXX): também abre (app.js verInsumos) */
      if (!ehSinapi && !ehPropriaDet && !ehBaseAna && temCodBase && Array.isArray(it.insumos) && it.insumos.length) ehPropriaDet = true;
      return {
        fonte: fonte, ehSinapi: ehSinapi, ehPropriaDet: ehPropriaDet, ehBaseAna: ehBaseAna,
        attrBase: ehBaseAna ? ' data-vi-base="' + Util.esc(String(fonte).toUpperCase()) + '"' : '',
        pillCls: Orcamento.ehSinapi(fonte) ? "sinapi" : (fonte === "PROPRIO" ? "proprio" : String(fonte).toLowerCase()),
        rotuloFonte: fonte === "SINAPI_DES" ? "desonerado" : ((typeof Bases !== "undefined" && Bases.rotuloCurto) ? Bases.rotuloCurto(fonte) : fonte)
      };
    },

    /* v1.1.123 — quantos insumos da composição estão SEM preço coletado na UF,
     * já descontando as cotações que o usuário preencheu (Store.precosInsumos).
     * Usa o analítico carregado; sem ele carregado, devolve 0 (o modal cobre). */
    _insumosSemPrecoDe: function (codigo) {
      try {
        if (typeof Analitico === "undefined" || !Analitico.carregado) return 0;
        var a = Analitico.obter(codigo);
        if (!a || !a.insumos || !a.insumos.length) return 0;
        var meus = (typeof Store !== "undefined" && Store.precosInsumos) ? Store.precosInsumos(Auth.empresaId()) : {};
        var n = 0;
        a.insumos.forEach(function (i) {
          // conta TODA linha zerada (insumo OU sub-composição) — mesmo critério
          // do modal de detalhamento e da trava de finalização, senão a contagem
          // do aviso diverge do "⛔ N insumo(s) sem preço" do modal
          var cotado = meus[String(i.codigo)] && Number(meus[String(i.codigo)].preco) > 0;
          if (!(Number(i.custoUnitario) > 0) && !cotado) n++;
        });
        return n;
      } catch (e) { return 0; }
    },

    /* Conteúdo do aviso "insumo sem preço" da planilha — compartilhado entre o
     * renderPlanilha e o refresh in-place pós-cotação. */
    _avisoInsumoHtml: function (codigo, n) {
      return '⚠ ' + n + ' insumo(s) desta composição sem preço coletado na sua região — ' +
        '<b data-ver-insumos="' + Util.esc(codigo) + '">clique aqui para informar os valores manualmente</b>. A cotação fica salva para a sua empresa.';
    },

    /* v1.1.123 — depois que o usuário informa cotações no modal, os avisos da
     * planilha atrás são atualizados/removidos SEM re-renderizar a tela. */
    _refreshAvisosInsumo: function () {
      try {
        var trs = document.querySelectorAll("tr.tr-aviso-insumo");
        for (var i = 0; i < trs.length; i++) {
          var b = trs[i].querySelector("[data-ver-insumos]");
          var cod = b ? b.getAttribute("data-ver-insumos") : null;
          if (!cod) continue;
          var n = UI._insumosSemPrecoDe(cod);
          var td = trs[i].querySelector("td");
          if (n > 0) { if (td) td.innerHTML = UI._avisoInsumoHtml(cod, n); }
          else if (trs[i].parentNode) trs[i].parentNode.removeChild(trs[i]);
        }
      } catch (e) {}
    },

    /* v1.1.209 — as unidades que o app conhece, oferecidas em TODO campo de
     * unidade (composição própria e insumo próprio). Um <datalist> só: o id é
     * fixo e o navegador aceita o mesmo para vários inputs; repetir o bloco em
     * cada modal duplicaria 80 <option> por abertura de tela. */
    datalistUnidades: function () {
      var us = (typeof ComposicaoPropria !== "undefined" && ComposicaoPropria.unidadesSugeridas)
        ? ComposicaoPropria.unidadesSugeridas() : [];
      if (!us.length) return "";
      return '<datalist id="lista-unidades">' +
        us.map(function (u) { return '<option value="' + Util.esc(u) + '">'; }).join("") +
        '</datalist>';
    },

    /* v1.1.123 — CRIADOR DE COMPOSIÇÃO PRÓPRIA (2 passos, paridade de mercado).
     * st = App._cp: { passo, comp{codigo,codigoSec,descricao,grupo,unidade,uf,
     *   modeloRef,metodo,maoDeObra,observacao,insumos[]}, referencia, valida } */
    renderCriadorComposicao: function (st) {
      var _ic = function (n, s) { return (typeof Icones !== "undefined") ? Icones.get(n, s || 14) : ""; };
      var c = st.comp;
      var html = '<div class="tabs" style="margin-bottom:14px">' +
        '<div class="tab ' + (st.passo === 1 ? "ativa" : "") + '">Passo 1 — Informações gerais</div>' +
        '<div class="tab ' + (st.passo === 2 ? "ativa" : "") + '">Passo 2 — Estrutura e bases de referência</div></div>';
      if (st.passo === 1) {
        var gruposOpts = ComposicaoPropria.GRUPOS.map(function (g) { return '<option value="' + Util.esc(g) + '"' + (c.grupo === g ? " selected" : "") + '>' + Util.esc(g) + '</option>'; }).join("");
        html += '<div class="row">' +
          '<div class="field"><label>Código *</label><input id="cp-codigo" value="' + Util.esc(c.codigo) + '"></div>' +
          '<div class="field"><label>Código secundário (opcional)</label><input id="cp-codigosec" value="' + Util.esc(c.codigoSec || "") + '" placeholder="Seu código interno"></div></div>' +
          '<div class="field"><label>Descrição do serviço *</label><input id="cp-descricao" value="' + Util.esc(c.descricao || "") + '" placeholder="Ex.: Assentamento de tubo PVC DN 100 com anel elástico, inclusive escavação"></div>' +
          '<div class="row"><div class="field"><label>Tipo de composição (grupo) *</label><select id="cp-grupo"><option value="">— escolha —</option>' + gruposOpts + '</select></div>' +
          /* as unidades vêm do catálogo do motor (datalist): digitar continua
             livre — a lista é atalho, não gaiola. Antes o campo era um input
             seco e a única pista do vocabulário era a mensagem de erro. */
          '<div class="field" style="max-width:140px"><label>Unidade *</label><input id="cp-unidade" list="lista-unidades" autocomplete="off" value="' + Util.esc(c.unidade || "") + '" placeholder="m², un, cx…">' + UI.datalistUnidades() + '</div></div>' +
          /* ⚠ ÍCONE NUNCA DENTRO DE title="". O Icones.get devolve um <svg …>
             com aspas duplas: a primeira delas FECHAVA o title e o resto do
             texto vazava para a tela — o modal mostrava um « Tabelas"> » solto
             embaixo do campo Estado, e o tooltip nunca aparecia. title é texto
             puro; o nome da tela basta. */
          '<div class="row"><div class="field"><label>Estado (base de preços ativa)</label><input value="' + Util.esc(c.uf || "") + '" disabled title="A composição usa os preços da base ativa — troque o estado na tela Tabelas"></div>' +
          '<div class="field"><label>Modelo de referência</label><div class="flex" style="gap:12px;padding-top:8px">' +
            '<label style="cursor:pointer"><input type="radio" name="cp-modelo" value="SINAPI"' + (c.modeloRef !== "SICRO" ? " checked" : "") + '> SINAPI</label>' +
            '<label style="cursor:pointer"><input type="radio" name="cp-modelo" value="SICRO"' + (c.modeloRef === "SICRO" ? " checked" : "") + '> SICRO3</label></div></div></div>' +
          '<div class="field"><label>Método de cálculo</label>' +
            '<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="truncar2"' + (c.metodo !== "arred2" && c.metodo !== "nenhum" ? " checked" : "") + '> Truncar em 2 casas decimais <span class="ow-selo" style="background:#16a34a;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;margin-left:6px">Padrão TCU</span></label>' +
            '<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="arred2"' + (c.metodo === "arred2" ? " checked" : "") + '> Arredondar em 2 casas decimais</label>' +
            '<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="nenhum"' + (c.metodo === "nenhum" ? " checked" : "") + '> Não arredondar</label></div>' +
          '<label style="cursor:pointer;display:inline-flex;align-items:center;gap:8px;margin:6px 0"><input type="checkbox" id="cp-mo"' + (c.maoDeObra ? " checked" : "") + '> Composição com mão de obra</label>' +
          '<div class="field"><label>Observação</label><textarea id="cp-obs" rows="2">' + Util.esc(c.observacao || "") + '</textarea></div>' +
          /* PLANEJAMENTO E GESTÃO — nasce com o parâmetro da conta (⚙ Empresa)
             e fica gravado na composição (campo `gestao`) */
          '<div class="field"><label>Planejamento e gestão</label><input id="cp-gestao" value="' + Util.esc(c.gestao || "") + '" placeholder="Responsável pelo planejamento e gestão (padrão: ⚙ Empresa)"></div>' +
          '<div class="flex" style="gap:8px;margin-top:6px;flex-wrap:wrap">' +
            /* `longo`: o rótulo tem 355px e a caixa cabe em 313px a 375px. Sem a
               exceção, o `white-space: nowrap` do `.btn` trava tudo numa linha
               e a centralização derrama o excedente PARA OS DOIS LADOS — o
               usuário lia um pedaço do meio da frase, sem começo nem fim. */
            '<button class="btn primary longo" data-acao="cp-agente">' + _ic("escopo") + 'Agente especialista — montar pela referência oficial</button>' +
            '<button class="btn success" data-acao="cp-passo2" style="margin-left:auto">Próximo →</button></div>' +
          '<p class="muted" style="font-size:11px;margin-top:8px">O agente lê a sua descrição, encontra a composição oficial mais parecida no detalhamento da sua UF e propõe a estrutura com <b>coeficientes reais</b> — nunca inventa código nem preço; você revisa tudo no passo 2.</p>';
      } else {
        var custo = ComposicaoPropria.custo(c.insumos, c.metodo);
        var linhas = (c.insumos || []).map(function (i, idx) {
          var tot = (Number(i.coeficiente) || 0) * (Number(i.custoUnitario) || 0);
          var semPreco = !(Number(i.custoUnitario) > 0);
          return '<tr>' +
            '<td><span class="pill sinapi">' + Util.esc(i.codigo) + '</span></td>' +
            '<td style="max-width:320px">' + Util.esc(i.descricao) + '</td>' +
            /* a composição própria mistura bases de propósito (um insumo da
               SINAPI, outro do SICRO): sem normalizar, a MESMA unidade sai
               "M2" numa linha e "m²" na de baixo, na mesma tabela. O DADO
               continua como o órgão publicou — só a exibição é uniformizada. */
            '<td>' + Util.esc(Util.unidadeExibir(i.unidade)) + '</td>' +
            /* MEMÓRIA DO COEFICIENTE (v1.1.223): o número mais difícil de
               defender numa própria ganha o "por quê" ao lado. A calculadora
               abre no clique; o campo aceita texto livre para quem prefere
               escrever. Verde quando já tem justificativa — é o sinal de que
               aquela linha se defende sozinha. */
            '<td class="num"><input class="cell" data-cp-coef="' + idx + '" value="' + Util.fmtNum(i.coeficiente, 4) + '" style="width:86px">' +
              '<button class="btn sm ' + (i.memoria ? "success" : "ghost") + '" data-acao="cp-memoria" data-i="' + idx + '" ' +
              'style="font-size:10px;padding:1px 5px;margin-top:2px" title="' +
              (i.memoria ? Util.esc(String(i.memoria).replace(/\n/g, " · ")) : "Justificar este coeficiente (calculadora ou texto)") + '">' +
              (i.memoria ? "✓ justificado" : "por quê?") + '</button></td>' +
            // sem preço coletado na região → o usuário informa a cotação AQUI
            // (fica salva p/ a empresa, igual ao modal de detalhamento)
            '<td class="num">' + (semPreco
              ? '<input class="cell cell-erro" data-cp-preco="' + idx + '" value="" placeholder="informe R$" title="Insumo sem preço coletado na sua região — informe a cotação (fica salva para a sua empresa)" style="width:96px">'
              : Util.fmtMoeda(i.custoUnitario)) + '</td>' +
            '<td>' + Util.esc(i.categoria || "") + '</td>' +
            '<td class="num" data-cp-tot="' + idx + '">' + Util.fmtMoeda(tot) + '</td>' +
            '<td><button class="btn sm ico danger" data-cp-del="' + idx + '">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></td></tr>';
        }).join("");
        html += '<div class="muted" style="font-size:12px;margin-bottom:8px"><b>' + Util.esc(c.codigo) + '</b> — ' + Util.esc(c.descricao || "(sem descrição)") + ' · ' + Util.esc(Util.unidadeExibir(c.unidade) || "?") + (st.referencia ? ' · <span class="pill sinapi">ref. ' + Util.esc(st.referencia.codigo) + '</span>' : '') +
          (c.gestao ? ' · Planejamento e gestão: <b>' + Util.esc(c.gestao) + '</b>' : '') + '</div>' +
          '<div class="field"><label>Adicionar insumo/composição das bases reais (busque por código ou descrição)</label>' +
          '<input id="cp-busca" placeholder="Ex.: 88316, servente, tubo pvc 100…"></div>' +
          '<div id="cp-busca-res" style="max-height:180px;overflow-y:auto;margin-bottom:10px"></div>' +
          '<table class="tbl"><thead><tr><th>Código</th><th>Insumo</th><th>Und</th><th class="num">Coef.</th><th class="num">Preço</th><th>Categoria</th><th class="num">Total</th><th></th></tr></thead>' +
          '<tbody>' + (linhas || '<tr><td colspan="8" class="muted">Nenhum insumo ainda — busque acima ou use o Agente no passo 1.</td></tr>') + '</tbody></table>' +
          '<div class="kpis" style="margin-top:12px">' +
            '<div class="kpi"><div class="rotulo">Mão de obra</div><div class="num" id="cp-kpi-mo">' + Util.fmtMoeda(custo.mo) + '</div></div>' +
            '<div class="kpi"><div class="rotulo">Material</div><div class="num" id="cp-kpi-mat">' + Util.fmtMoeda(custo.mat) + '</div></div>' +
            '<div class="kpi"><div class="rotulo">Equipamento</div><div class="num" id="cp-kpi-eq">' + Util.fmtMoeda(custo.eq) + '</div></div>' +
            '<div class="kpi destaque"><div class="rotulo">Custo unitário (' + (c.metodo === "nenhum" ? "sem arredondar" : c.metodo === "arred2" ? "arredondado" : "truncado · TCU") + ')</div><div class="num destaque" id="cp-kpi-total">' + Util.fmtMoeda(custo.total) + '</div></div></div>' +
          '<div id="cp-valida" style="margin-top:10px"></div>' +
          '<div class="flex" style="gap:8px;margin-top:10px">' +
            '<button class="btn ghost" data-acao="cp-passo1">' + (typeof Icones !== 'undefined' ? Icones.get('voltar', 15) : '') + ' Voltar</button>' +
            '<button class="btn success" data-acao="cp-salvar" style="margin-left:auto">' + _ic("check") + 'Validar e gravar na base própria</button></div>';
      }
      return html;
    },

    // ----- Modal: composição explodida em insumos (base analítica SINAPI) -----
    /* `opts.fonte` (16/10/2026) = analítico de BASE ESTADUAL (js/analiticobases.js):
       { fonte, rotulo, competencia, uf, avisos:[html] }. Sem `opts.fonte`, é a
       SINAPI de sempre — a conta e as travas abaixo não mudaram.
       `opts.trilha` (13/11/2026) = códigos das composições por onde o usuário
       passou até aqui (navegação por sub-composição); com ela aparece o "Voltar".

       DESENHO (13/11/2026, pedido do Rogério: "padronizar as letras, ficar mais
       fácil visualizar as composições, não perder espaço na tela, tirar a cara de
       IA"). Antes: 4 cartões grandes, a própria composição repetida como 1ª linha
       da tabela, selos coloridos C/S/I, coluna Categoria cortada e rolagem
       horizontal. Agora: resumo + UMA faixa de totais com barra de proporção +
       tabela só com os insumos, rolando só na vertical (CSS `.an-*` em app.css).
       Os ganchos que o resto do app e as e2e usam continuam: `.tbl-analitico`,
       `tr.lin-ins`/`tr.lin-sub`, `a.cod-link[data-ver-insumos]`,
       `[data-preco-insumo]`, `[data-coef-aj]`, `[data-cp-gestao-ver]`. */
    renderInsumos: function (a, ufAtivo, opts) {
      opts = opts || null;
      var est = !!(opts && opts.fonte);          // analítico de base estadual
      var catLabel = { MO: "Mão de obra", MAT: "Material", EQ: "Equipamento" };
      var catCurta = { MO: "MO", MAT: "MAT", EQ: "EQ" };
      var catCls = { MO: "mo", MAT: "mat", EQ: "eq" };
      function ic(nome) { return (typeof Icones !== 'undefined') ? Icones.get(nome, 15) : ''; }
      var anaUf = est ? (opts.uf || null) : ((typeof Analitico !== "undefined") ? Analitico.uf : null);
      var aviso = est ? (opts.avisos || []).join("") : (ufAtivo && anaUf && ufAtivo !== anaUf)
        ? '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + ic('alerta') + '</span><div>Analítico de referência da UF <b>' + Util.esc(anaUf) + '</b> (a base ativa é <b>' + Util.esc(ufAtivo) + '</b>). Coeficientes são nacionais; os preços exibidos aqui são da UF de referência.</div></div>'
        : '';

      /* ----- resumo: quem é a composição (a própria composição NÃO volta a ser
         linha da tabela: o resumo já diz código, unidade, grupo, descrição e custo) ----- */
      var trilha = (opts && opts.trilha) || [];
      var htmlTrilha = '';
      if (trilha.length) {
        htmlTrilha = '<nav class="an-trilha" aria-label="Caminho das composições"><button type="button" class="btn ghost" data-an-voltar>' + ic('voltar') + ' Voltar</button><ol>' +
          trilha.map(function (c) { return '<li>' + Util.esc(c) + '</li>'; }).join("") +
          '<li aria-current="page">' + Util.esc(a.codigo) + '</li></ol></nav>';
      }
      var htmlRes = '<div class="an-res"><div class="an-id"><span class="an-cod">' + Util.esc(a.codigo) + '</span>' +
        (a.unidade ? '<span class="an-meta">Unidade ' + Util.esc(Util.unidadeExibir(a.unidade)) + '</span>' : '') +
        (a.grupo ? '<span class="an-meta">' + Util.esc(a.grupo) + '</span>' : '') + '</div>' +
        '<p class="an-desc-comp">' + Util.esc(a.descricao) + '</p>' +
        /* composição própria com responsável gravado (campo `gestao`) */
        (a.gestao ? '<p class="an-meta" data-cp-gestao-ver>Planejamento e gestão: <b>' + Util.esc(a.gestao) + '</b></p>' : '') + '</div>';

      /* ----- faixa de totais: 1 linha, com a proporção MO/MAT/EQ ----- */
      var vMO = Util.num(a.custoMO), vMAT = Util.num(a.custoMAT), vEQ = Util.num(a.custoEQ);
      var baseCat = vMO + vMAT + vEQ;
      function pct(v) { return baseCat > 0 ? Util.fmtNum(v / baseCat * 100, 0) + "%" : ""; }
      function tot(cls, rotulo, v) {
        return '<div class="an-t"><span class="an-t-r"><i class="an-pt ' + cls + '" aria-hidden="true"></i>' + rotulo + '</span>' +
          '<span class="an-t-v">' + Util.fmtMoeda(v) + '</span><span class="an-t-p">' + pct(v) + '</span></div>';
      }
      var htmlTot = '<div class="an-tot" role="group" aria-label="Custo unitário por categoria">' +
        tot("mo", "Mão de obra", vMO) + tot("mat", "Material", vMAT) + tot("eq", "Equipamento", vEQ) +
        '<div class="an-t an-t-final"><span class="an-t-r">Custo unitário</span><span class="an-t-v">' + Util.fmtMoeda(a.custoUnitario) + '</span></div></div>';
      if (baseCat > 0) {
        htmlTot += '<div class="an-barra" role="img" aria-label="Proporção do custo: mão de obra ' + pct(vMO) + ', material ' + pct(vMAT) + ', equipamento ' + pct(vEQ) + '">' +
          (vMO > 0 ? '<i class="mo" style="flex-grow:' + vMO + '"></i>' : '') +
          (vMAT > 0 ? '<i class="mat" style="flex-grow:' + vMAT + '"></i>' : '') +
          (vEQ > 0 ? '<i class="eq" style="flex-grow:' + vEQ + '"></i>' : '') + '</div>';
      }

      // "não coletado": preço zerado NA FONTE para esta UF (o SINAPI publica em
      // branco o que não coletou na região). O usuário COTA e informa o preço
      // dele — fica salvo por empresa (vale p/ toda composição com o insumo) e
      // os entregáveis marcam "informado por você". Enquanto houver pendência,
      // o orçamento com item zerado não finaliza.
      var meusPrecos = {};
      try { if (typeof Store !== "undefined" && Store.precosInsumos) meusPrecos = Store.precosInsumos(Auth.empresaId()); } catch (eP) {}
      var somaIns = 0, temZero = false, pendentes = 0;

      var linhas = "";
      Util.arr(a.insumos).forEach(function (it) {
        var sub = (it.tipo === "COMPOSICAO");
        var zerado = !Util.num(it.custoUnitario);
        var meu = zerado ? meusPrecos[String(it.codigo)] : null;
        var celUnit, celTotal, classeExtra = "";
        if (!zerado) {
          somaIns += Util.num(it.custoTotal);
          celUnit = Util.fmtNum(it.custoUnitario, 2);
          celTotal = Util.fmtNum(it.custoTotal, 2);
        } else if (meu && Util.num(meu.preco) > 0) {
          // cotação do usuário preenche a lacuna — some no total e leva o selo
          temZero = true;
          var totMeu = Util.num(it.coeficiente) * Util.num(meu.preco);
          somaIns += totMeu;
          celUnit = '<input class="preco-user" data-preco-insumo="' + Util.esc(it.codigo) + '" value="' + Util.fmtNum(meu.preco, 2) + '" aria-label="Preço informado por você para ' + Util.esc(it.codigo) + '" title="Preço informado por você — edite ou apague para voltar a pendente">';
          celTotal = Util.fmtNum(totMeu, 2) + ' <span class="selo-user" title="Calculado com o preço que você informou">' + ic('pessoa') + '</span>';
        } else {
          // PENDENTE: o SINAPI não coletou nesta UF — o usuário precisa cotar
          temZero = true; pendentes++;
          classeExtra = " lin-pendente";
          celUnit = '<input class="preco-user pendente" data-preco-insumo="' + Util.esc(it.codigo) + '" placeholder="informe R$" aria-label="Informe o preço de ' + Util.esc(it.codigo) + '" title="Preço não coletado pelo SINAPI nesta UF — informe a sua cotação">';
          celTotal = '<span class="txt-pendente">' + ic('alerta') + ' sem preço</span>';
        }
        // sub-composição: código clicável abre o detalhamento DELA (drill-down,
        // com "Voltar": data-vi-nav empilha a composição atual)
        var celCod = sub
          ? '<a href="javascript:void 0" class="cod-link" data-ver-insumos="' + Util.esc(it.codigo) + '" data-vi-nav="1"' + (est ? ' data-vi-base="' + Util.esc(opts.fonte) + '"' : '') + ' title="Abrir o analítico da composição ' + Util.esc(it.codigo) + '">' + Util.esc(it.codigo) + '</a><span class="an-tag">Comp.</span>'
          : '<span class="an-cod-ins">' + Util.esc(it.codigo) + '</span>';
        var undI = Util.unidadeExibir(it.unidade);
        var descI = Util.esc(it.descricao);
        var memo = it.memoria ? String(it.memoria).replace(/\n/g, " · ") : "";
        var catK = String(it.categoria || "");
        var celCoef = (opts && opts.embutido) ? UI._coefTexto(it.coeficiente) : UI._celCoeficiente(it);   // texto (4 casas) ou, vindo de um item do orçamento, o campo editável; embutido na planilha = só leitura
        linhas += '<tr class="' + (sub ? "lin-sub" : "lin-ins") + classeExtra + '">' +
          '<td class="an-c-cod">' + celCod + '</td>' +
          '<td class="an-c-desc"><button type="button" class="an-desc" data-an-desc aria-expanded="false" title="' + descI + '">' + descI + '</button>' +
            /* JUSTIFICATIVA DO COEFICIENTE (v1.1.223): quem abre o detalhamento
               está perguntando "de onde vem esse número". Quando a composição
               própria responde, a resposta fica ali, não escondida. */
            (memo ? '<span class="an-memo" title="' + Util.esc(memo) + '">' + Util.esc(memo.slice(0, 140)) + '</span>' : '') + '</td>' +
          '<td class="an-c-und">' + Util.esc(undI) + '</td>' +
          '<td class="num an-c-coef' + (celCoef.indexOf("<input") > -1 ? " an-ed" : "") + '" data-rot="Coeficiente' + (celCoef.indexOf("<input") > -1 && undI ? " (" + Util.esc(undI) + ")" : "") + '" data-und="' + Util.esc(undI) + '">' + celCoef + '</td>' +
          '<td class="num an-c-unit" data-rot="Unitário (R$)">' + celUnit + '</td>' +
          '<td class="num an-c-tot" data-rot="Total (R$)">' + celTotal + '</td>' +
          '<td class="an-c-cat"><span class="an-cat ' + (catCls[catK] || "") + '" title="' + Util.esc(catLabel[catK] || catK) + '">' + Util.esc(catCurta[catK] || catK) + '</span></td></tr>';
      });
      if (!linhas) linhas = '<tr class="an-vazio"><td colspan="7">Esta composição não traz insumos no detalhamento.</td></tr>';
      var htmlTab = '<div class="an-rolagem"><table class="tbl-analitico an-tab"><thead><tr>' +
        '<th scope="col" class="an-c-cod">Código</th><th scope="col" class="an-c-desc">Insumo</th><th scope="col" class="an-c-und">Und</th>' +
        '<th scope="col" class="num">Coef.</th><th scope="col" class="num">Custo unit. (R$)</th><th scope="col" class="num">Custo total (R$)</th><th scope="col" class="an-c-cat">Categoria</th></tr></thead>' +
        '<tbody>' + linhas + '</tbody></table></div>';

      var avisos = '';
      if (pendentes > 0) {
        avisos += '<div class="an-aviso an-erro" role="alert"><span class="an-aviso-ic">' + ic('alerta') + '</span><div><b>' + pendentes + ' insumo(s) sem preço coletado' + (anaUf ? ' em ' + Util.esc(anaUf) : '') + '.</b> ' +
          'Informe a sua cotação nos campos <b>“informe R$”</b> — o valor fica salvo para a sua empresa e vale em toda composição que usa o insumo. ' +
          'Orçamento com item zerado <b>não pode ser finalizado</b>.</div></div>';
      }
      // reconciliação honesta: se a soma dos insumos ficou longe do custo oficial
      // (preços não coletados na UF), avisa — e reafirma que o orçamento não é
      // afetado. O "oficial" vem do cabeçalho analítico e, quando este também
      // está zerado, do SINTÉTICO — que é o preço que o orçamento realmente usa.
      var oficialRef = Util.num(a.custoUnitario);
      var fonte = '';
      if (est) {
        /* BASE ESTADUAL: o órgão publica o detalhamento e o preço; quando a
           soma publicada não fecha com o preço, a gente MOSTRA a diferença —
           não ajusta coeficiente para "fechar" (seria inventar composição). */
        if (a.confere === false && oficialRef > 0) {
          avisos += '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + ic('alerta') + '</span><div><b>A soma dos insumos publicada pelo órgão (' + Util.fmtMoeda(a.somaInsumos) + ') difere do preço oficial da composição (' +
            Util.fmtMoeda(oficialRef) + ') em ' + Util.fmtMoeda(a.diferenca) + '.</b> Seu orçamento usa o preço oficial. ' +
            'A diferença vem da própria publicação (arredondamento ou item que o órgão não detalha).</div></div>';
        }
        if (a.obs) avisos += '<p class="an-nota">' + Util.esc(a.obs) + '</p>';
        fonte = 'Base analítica ' + Util.esc(opts.rotulo || opts.fonte || "") +
          (opts.competencia ? ' ' + Util.esc(opts.competencia) : '') + (opts.uf ? ' / ' + Util.esc(opts.uf) : '') +
          '. Coeficientes como o órgão publica. Clique no código de uma composição para abrir o detalhamento dela. O orçamento usa o preço oficial da composição.';
      } else {
        if (!oficialRef && typeof Sinapi !== "undefined" && Sinapi.obter) {
          var _sRef = Sinapi.obter(a.codigo);
          if (_sRef) oficialRef = Util.num(_sRef.custoUnitario);
        }
        if (temZero && oficialRef > 0 && somaIns < oficialRef * 0.98) {
          avisos += '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + ic('alerta') + '</span><div><b>Detalhamento parcial nesta UF:</b> o SINAPI não coletou o preço de parte dos insumos ' +
            (anaUf ? 'em <b>' + Util.esc(anaUf) + '</b>' : 'nesta região') +
            '. A soma exibida (' + Util.fmtMoeda(somaIns) + ') fica abaixo do preço oficial da composição (<b>' + Util.fmtMoeda(oficialRef) + '</b>), que é o valor usado no seu orçamento.</div></div>';
        }
        fonte = 'Base analítica SINAPI ' +
          (typeof Analitico !== "undefined" ? (Analitico.competencia || "") + " / " + (Analitico.uf || "") : "") +
          '. Clique no código de uma composição para abrir o detalhamento dela. O orçamento usa o preço da sua competência.';
      }
      /* `aviso` (UF de referência / avisos da base) e `avisos` (pendências) ficam
         ACIMA da tabela e fora da rolagem: o que impede finalizar o orçamento
         não pode morar no fim de uma lista comprida. */
      return '<div class="an">' + htmlTrilha + htmlRes + htmlTot + aviso + avisos + htmlTab + '<p class="an-fonte">' + fonte + '</p></div>';
    },

    /* -----------------------------------------------------------------
     * QUADRO DE JUSTIFICATIVA DE PREÇOS — o anexo do orçamento impresso.
     *
     * POR QUE ISTO É UM ANEXO E NÃO UMA COLUNA: quem analisa um orçamento não
     * lê a planilha inteira procurando o que foi mexido; quer a lista curta do
     * que difere da referência oficial, com o motivo ao lado. É a peça que a
     * Lei 14.133/2021 espera junto da proposta quando há preço acima da base —
     * e a que o TCU pede para entender como se chegou nele.
     *
     * Sai ordenado por IMPACTO EM DINHEIRO, não por número do item: um desvio
     * de 40% num item de R$ 200 importa menos que 3% num item de R$ 80.000, e
     * quem revisa tem tempo para os primeiros da lista.
     * ----------------------------------------------------------------- */
    renderQuadroAjustes: function (orc, numeroSecao) {
      /* ⚠ LICITAÇÃO: a base usada no lugar da exigida pelo edital sai neste
         quadro mesmo SEM ajuste de item (js/licitacao.js, justificativaBases) —
         a divergência de tabela é exatamente o que o analista do órgão
         precisa ler junto do preço. */
      var jb = (typeof Licitacao !== "undefined" && Licitacao.justificativaBases) ? Licitacao.justificativaBases(orc) : [];
      var blocoBases = "";
      if (jb.length) {
        blocoBases = '<h3 style="font-size:13px;margin:12px 0 6px">Base de preço diferente da exigida pelo edital</h3>' +
          '<table class="prop-tbl"><thead><tr><th>Exigida pelo edital</th><th>Usada nos preços</th><th>Motivo e registro</th></tr></thead><tbody>' +
          jb.map(function (j) {
            return "<tr><td>" + Util.esc(j.exigida) + "</td><td><b>" + Util.esc(j.usada) + "</b></td><td>" +
              Util.esc((j.motivo ? j.motivo + ". " : "") + "Escolha registrada" + (j.por ? " por " + j.por : "") + (j.em ? " em " + j.em : "") + ".") + "</td></tr>";
          }).join("") + "</tbody></table>";
      }
      if (typeof Ajustes === "undefined" || !Ajustes.resumo) {
        return blocoBases ? '<h2 class="rel-tit">' + (numeroSecao ? numeroSecao + ". " : "") + 'Quadro de Justificativa de Preços</h2>' + blocoBases : "";
      }
      var r = Ajustes.resumo(orc);
      if (!r.n) {
        return blocoBases ? '<h2 class="rel-tit">' + (numeroSecao ? numeroSecao + ". " : "") + 'Quadro de Justificativa de Preços</h2>' +
          '<p class="muted" style="margin:-6px 0 10px;font-size:12px">Nenhum item com preço diferente do da base de referência ' + Util.esc(Orcamento.basesUsadasTexto(orc)) + '.</p>' + blocoBases : "";
      }
      var semJust = r.itens.filter(function (i) { return i.preco && i.preco.dif > 0 && !i.preco.motivo; }).length;

      /* o número do item vem da MESMA fonte da planilha (Orcamento.calcular) —
         numerar por índice aqui produziria "2.3" no quadro e "2.1.3" na
         planilha para o mesmo item, e quem confere as duas acha erro */
      var numDe = {};
      try {
        Util.arr(Orcamento.calcular(orc).linhas).forEach(function (L) {
          if (L && L.itemId) numDe[L.itemId] = L.numero || "";
        });
      } catch (e) {}

      var html = '<h2 class="rel-tit">' + (numeroSecao ? numeroSecao + ". " : "") +
        'Quadro de Justificativa de Preços</h2>';
      html += '<p class="muted" style="margin:-6px 0 10px;font-size:12px">' +
        '<b>' + r.n + '</b> item(ns) com preço diferente do da base de referência' +
        (r.nCoeficientes ? ', e <b>' + r.nCoeficientes + '</b> coeficiente(s) de composição ajustado(s)' : '') +
        '. Os demais itens do orçamento seguem integralmente o preço da base ' +
        Util.esc(Orcamento.basesUsadasTexto(orc)) + '. Ordenado pelo impacto em reais.</p>';

      html += '<table class="prop-tbl"><thead><tr>' +
        '<th>Item</th><th>Código</th><th>Descrição</th><th class="r">Qtd</th>' +
        '<th class="r">Preço da base</th><th class="r">Preço adotado</th>' +
        '<th class="r">Var.</th><th class="r">Impacto</th><th>Justificativa</th>' +
        '</tr></thead><tbody>';

      r.itens.forEach(function (i) {
        var d = i.preco;
        var coefs = i.deltas.filter(function (x) { return x.coeficiente; });
        var just = (d && d.motivo) || (i.deltas[0] && i.deltas[0].motivo) || "";
        html += '<tr>' +
          '<td>' + Util.esc(numDe[i.itemId] || "") + '</td>' +
          '<td>' + Util.esc(i.codigo) + '</td>' +
          '<td>' + Util.esc(Util.fixEnc(i.descricao)) +
            (coefs.length ? '<br><span class="muted" style="font-size:10.5px">' + coefs.length +
              ' coeficiente(s) ajustado(s): ' +
              Util.esc(coefs.map(function (c) {
                return String(c.campo).slice(5) + " " + Ajustes.fmtN(c.base, 4) + "→" + Ajustes.fmtN(c.atual, 4);
              }).join(" · ")) + '</span>' : '') + '</td>' +
          '<td class="r">' + Util.fmtNum(i.quantidade, 2) + ' ' + Util.esc(Util.unidadeExibir(i.unidade)) + '</td>' +
          (d
            ? '<td class="r">' + (d.semBase ? "—" : Util.fmtMoeda(d.base)) + '</td>' +
              '<td class="r"><b>' + Util.fmtMoeda(d.atual) + '</b></td>' +
              '<td class="r">' + (d.semBase ? "sem preço na base" : Ajustes.fmtPct(d.pct)) + '</td>' +
              '<td class="r">' + (i.impacto > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(i.impacto)) + '</td>'
            : '<td class="r">—</td><td class="r">—</td><td class="r">—</td><td class="r">—</td>') +
          '<td>' + (just ? Util.esc(just)
            : '<span style="font-style:italic">' + (d && d.dif > 0 ? "a justificar" : "—") + '</span>') + '</td>' +
          '</tr>';
      });

      html += '<tr class="sub"><td colspan="7">Efeito líquido das alterações sobre o custo direto</td>' +
        '<td class="r"><b>' + (r.impacto > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(r.impacto)) + '</b>' +
        (r.pct == null ? "" : '<br><span class="muted" style="font-size:10.5px">' + Ajustes.fmtPct(r.pct) +
          ' sobre estes itens</span>') + '</td><td></td></tr>';
      html += '</tbody></table>';

      if (semJust) {
        html += '<p class="muted" style="font-size:11.5px;margin-top:6px">' +
          '<b>' + semJust + '</b> item(ns) acima do preço de referência ainda sem justificativa registrada.</p>';
      }
      return html + blocoBases;
    },

    /* -----------------------------------------------------------------
     * CÉLULA DO COEFICIENTE no detalhamento analítico.
     *
     * Editável só quando o modal foi aberto por um ITEM do orçamento
     * (`UI._ajusteCtx`). Pela aba de bases continua texto: ali o usuário está
     * olhando a referência oficial, e campo editável naquele contexto sugere
     * que dá para reescrever a SINAPI — que é justamente o que não pode.
     * ----------------------------------------------------------------- */
    /* Coeficiente só-leitura: 4 casas quando bastam; 8 quando o coeficiente é de um desconto pela produtividade (licitação) */
    _coefTexto: function (v) {
      var n = Util.num(v);
      return Util.fmtNum(n, Math.abs(Math.round(n * 1e4) / 1e4 - n) < 1e-9 ? 4 : 8);
    },
    /* Composição do item para o analítico EMBUTIDO na planilha: a lista gravada no item (a do órgão, já com o desconto
       pelo coeficiente quando houve) ou, sem ela, a da base já carregada. Nunca abre rede: sem composição em memória
       devolve null e a planilha manda usar o botão "Analítico do item". */
    _analiticoDoItem: function (it) {
      var lista = null, cod = String(it.codigo || ""), base = null;
      if (Array.isArray(it.insumos) && it.insumos.length) lista = it.insumos;
      else if (cod && cod !== "—") {
        try {
          var fonte = it.baseFonte || (Orcamento.ehSinapi(it.origem) ? "SINAPI" : "PROPRIO");
          var fEst = String(it.baseFonte || (Orcamento.ehSinapi(it.origem) ? "" : (it.origem || ""))).toUpperCase().trim();
          if (fonte === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) base = Bases.obter("PROPRIA", cod);
          /* 27/11/2026: base estadual (SEINFRA, IOPES…) pelo MESMO caminho do botão "Analítico do item" (AnaliticoBases.obter,
             síncrono: só o que já está carregado; renderAnaliticoItem pede a carga) */
          else if (fEst && fEst !== "PROPRIA" && fEst !== "PROPRIO" && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(fEst)) {
            var metaE = AnaliticoBases.meta(fEst);
            var instE = AnaliticoBases.baseInstalada(fEst);
            if (metaE && instE && !AnaliticoBases.regimeDiverge(metaE, instE) && AnaliticoBases.conferirCompetencia(metaE, instE).mesmo) base = AnaliticoBases.obter(fEst, cod);
          }
          else if (Orcamento.ehSinapi(fonte) && typeof Analitico !== "undefined" && Analitico.carregado && Analitico.obter) {
            var regOk = !(typeof it.desonerado === "boolean" && Analitico.desonerado !== null && Analitico.desonerado !== undefined && Analitico.desonerado !== it.desonerado);
            if (regOk) base = Analitico.obter(cod);
          }
        } catch (e) { base = null; }
        if (base && Array.isArray(base.insumos) && base.insumos.length) lista = base.insumos;
      }
      if (!lista) return null;
      var ajust = it.coeficientes || {};
      var ordem = { MO: 0, MAT: 1, EQ: 2 }, soma = { MO: 0, MAT: 0, EQ: 0 };
      var ins = lista.filter(function (x) { return x && typeof x === "object"; }).map(function (x, k) {
        var c = {}, p;
        for (p in x) c[p] = x[p];
        if (!(Array.isArray(it.insumos) && it.insumos.length) && String(c.codigo) in ajust) c.coeficiente = Util.num(ajust[String(c.codigo)]);
        c.custoTotal = Util.num(c.coeficiente) * Util.num(c.custoUnitario);
        var cat = String(c.categoria || "").toUpperCase();
        if (soma[cat] !== undefined && String(c.tipo || "").toUpperCase() !== "COMPOSICAO") soma[cat] += c.custoTotal;
        c._k = k;
        return c;
      });
      ins.sort(function (x, y) {
        var ox = ordem[String(x.categoria || "").toUpperCase()], oy = ordem[String(y.categoria || "").toUpperCase()];
        ox = ox === undefined ? 3 : ox; oy = oy === undefined ? 3 : oy;
        return ox !== oy ? ox - oy : x._k - y._k;
      });
      return { codigo: it.codigo, descricao: it.descricao, unidade: it.unidade, custoUnitario: Util.num(it.custoUnitario),
        custoMO: soma.MO, custoMAT: soma.MAT, custoEQ: soma.EQ, insumos: ins };
    },
    /* HTML do analítico embutido embaixo do item: o MESMO desenho do modal "Analítico do item" (renderInsumos) */
    renderAnaliticoItem: function (it) {
      var a = UI._analiticoDoItem(it);
      if (!a) {
        /* base estadual ainda não aberta: abre uma vez (cache do AnaliticoBases) e redesenha; falha não vira laço (60 s) */
        var fE = String(it.baseFonte || (Orcamento.ehSinapi(it.origem) ? "" : (it.origem || ""))).toUpperCase().trim();
        if (fE && it.codigo && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(fE) && !AnaliticoBases.semPublicacao(fE) && !AnaliticoBases.meta(fE) && AnaliticoBases.baseInstalada(fE)) {
          var stE = (UI._anaEmbSt = UI._anaEmbSt || {})[fE];
          if (!stE || (stE.falhou && Date.now() - stE.quando > 60000)) {
            UI._anaEmbSt[fE] = { quando: Date.now() };
            AnaliticoBases.carregar(fE).then(function () {
              delete UI._anaEmbSt[fE];
              try { if (typeof App !== "undefined" && App.render) (App.renderFundo || App.render).call(App); } catch (eR) {}
            }, function () { UI._anaEmbSt[fE] = { falhou: true, quando: Date.now() }; });
          }
          if (!UI._anaEmbSt[fE] || !UI._anaEmbSt[fE].falhou) return '<p class="muted" style="margin:6px 4px;font-size:12px">Abrindo a composição na base ' + Util.esc(fE) + '…</p>';
        }
        if (fE && it.codigo && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(fE) && AnaliticoBases.meta(fE)) {
          return '<p class="muted" style="margin:6px 4px;font-size:12px">O código ' + Util.esc(String(it.codigo)) + ' não tem composição detalhada na base ' + Util.esc(fE) + ' (ou ela é de outro regime). O preço do item é o da planilha.</p>';
        }
        return '<p class="muted" style="margin:6px 4px;font-size:12px">Composição não carregada neste item (preço lançado à mão ou base ainda não aberta). Use o botão "Analítico do item" para carregá-la.</p>';
      }
      /* 20/11 (Rogério): item com a composição do órgão (SEINFRA etc., it.insumos) não é "analítico SINAPI de referência":
         mostra a fonte do item e a UF do ORÇAMENTO, sem o aviso "base ativa é PA" quando o orçamento é do CE. */
      var orcUf = (typeof App !== "undefined" && App.orcAtual && App.orcAtual.uf) ? String(App.orcAtual.uf).toUpperCase() : null;
      var fonteIt = String(it.baseFonte || it.origem || "").toUpperCase();
      if (Array.isArray(it.insumos) && it.insumos.length && fonteIt && !/SINAPI/.test(fonteIt)) {
        return '<div class="an-embutido">' + UI.renderInsumos(a, orcUf, { embutido: true, fonte: fonteIt, uf: orcUf,
          rotulo: fonteIt + " (composição publicada pelo órgão)", avisos: [] }) + '</div>';
      }
      if (fonteIt && !/SINAPI|PROPRI/.test(fonteIt) && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(fonteIt)) {
        return '<div class="an-embutido">' + UI.renderInsumos(a, orcUf, { embutido: true, fonte: fonteIt, uf: orcUf,
          rotulo: fonteIt + " (tabela de referência, pelo código)", avisos: [] }) + '</div>';
      }
      var ufAtivo = orcUf || (typeof App !== "undefined" && App._baseUf) || (typeof Sinapi !== "undefined" ? Sinapi.uf : null) || null;
      return '<div class="an-embutido">' + UI.renderInsumos(a, ufAtivo, { embutido: true }) + '</div>';
    },
    _celCoeficiente: function (ins) {
      var ctx = UI._ajusteCtx;
      var cod = String(ins.codigo || "");
      if (!ctx || !ctx.item || typeof Ajustes === "undefined") return Util.fmtNum(ins.coeficiente, 4);
      var ajust = ctx.item.coeficientes || {};
      var val = (cod in ajust) ? Util.num(ajust[cod]) : Util.num(ins.coeficiente);
      var d = Ajustes.delta(ctx.item, "coef:" + cod, val);
      var out = '<input class="cell coef-edit' + (d ? " mexido" : "") + '" data-coef-aj="' + Util.esc(cod) +
        '" value="' + Util.fmtNum(val, 4) + '" style="width:82px"' +
        ' title="Coeficiente da composição. Altere para a produtividade da sua equipe — a referência da base fica guardada.">';
      if (d) {
        out += '<button class="selo-ajuste ' + (d.dif > 0 ? "sobe" : "desce") + '" data-coef-restaurar="' + Util.esc(cod) + '"' +
          ' title="Era ' + Ajustes.fmtN(d.base, 4) + ' na base. Clique para restaurar.">' + Util.esc(Ajustes.selo(d)) + '</button>';
      }
      return out;
    },

    /* -----------------------------------------------------------------
     * SELO "ALTERADO POR VOCÊ" — mora DENTRO da célula do custo unitário.
     *
     * Por que não uma coluna nova: a planilha já tem 9 colunas e é o lugar
     * mais disputado da tela. Uma coluna a mais espremeria descrição em toda
     * linha por causa de um aviso que aparece em 4% delas. O selo fica
     * embaixo do próprio campo que mudou — onde o olho já está.
     *
     * O selo é BOTÃO, não texto: quem vê "+4,0%" quer saber de quanto era, e
     * a resposta tem que estar a um clique, não numa outra tela.
     * ----------------------------------------------------------------- */
    /* ------------------------------------------------------------------
     * COLUNAS EXTRAS DA PLANILHA (js/colunas.js) — só desenho; a conta é do motor
     * ------------------------------------------------------------------ */
    /* menu "Colunas" no topo da planilha: cada grupo liga/desliga e a escolha
       fica salva no orçamento (config.colunas). Aberto/fechado é estado de tela. */
    _menuColunas: function (orc, calc) {
      var aberto = (typeof App !== "undefined") ? !!App._colMenuAberto : false;
      var lay = Colunas.layout(orc), cfg = Colunas.cfg(orc);
      var temRef = false;
      /* só custa a varredura quando o quadrinho está aberto */
      if (aberto) { try { temRef = Colunas.temReferencia(orc, calc); } catch (e) { temRef = false; } }
      var n = (lay.pubdi ? 1 : 0) + (lay.cat ? 1 : 0) + (lay.ref ? 1 : 0);
      var caixa = function (id, marcado, rotulo, ajuda, desab) {
        return '<label class="col-op" title="' + Util.esc(ajuda) + '"><input type="checkbox" data-acao="col-grupo" data-col="' + id + '"' + (marcado ? ' checked' : '') + (desab ? ' disabled' : '') + '> ' + Util.esc(rotulo) + '</label>';
      };
      var h = '<div class="col-menu"><button class="btn sm ' + (aberto || n ? 'primary' : 'ghost') + '" data-acao="col-menu" aria-expanded="' + (aberto ? 'true' : 'false') + '" title="Mostrar ou ocultar as colunas extras da planilha: preço c/ BDI, custo MO/MAT/EQ e preço de referência. A escolha fica salva neste orçamento e vale também no relatório e no laudo.">' +
        (typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + ' Colunas' + (n ? ' (' + n + ')' : '') + '</button>';
      if (aberto) {
        h += '<div class="col-pop" role="dialog" aria-label="Colunas da planilha">' +
          '<div class="col-pop-tit">Colunas extras <span class="muted">— planilha, relatório e laudo</span></div>' +
          caixa("pubdi", lay.pubdi, Colunas.GRUPOS[0].rotulo, Colunas.GRUPOS[0].ajuda, false) +
          caixa("cat", lay.cat, Colunas.GRUPOS[1].rotulo, Colunas.GRUPOS[1].ajuda, false) +
          caixa("ref", lay.ref, Colunas.GRUPOS[2].rotulo, temRef ? Colunas.GRUPOS[2].ajuda : "Este orçamento não tem preço de referência de órgão (ele vem no pacote do CertamePRO).", !temRef && cfg.ref !== true && !lay.ref) +
          '<div class="col-lim"><label>Verde até <input class="cell" data-col-limite="1" value="' + Util.esc(Util.fmtNum(Colunas.limite(orc), 1)) + '" inputmode="decimal" size="4"> % acima da referência</label></div>' +
          '<div class="col-pop-rod"><button class="btn sm ghost" data-acao="col-padrao" title="Volta ao padrão: colunas ocultas (em licitação, aparecem o preço c/ BDI e o de referência)">Voltar ao padrão</button> <button class="btn sm" data-acao="col-menu">Fechar</button></div>' +
          '</div>';
      }
      return h + '</div>';
    },
    _fmtCelulaCat: function (v) { return Util.fmtMoeda(v); },
    /* subtotal MO/MAT/EQ de etapa, sub etapa ou total; item sem analítico fica de fora e a célula diz quantos */
    _celulasCatSub: function (lay, a) {
      if (!lay.cat) return '';
      if (!a) return '<td></td><td></td><td></td>';
      var nota = a.sem ? ' title="' + a.sem + (a.sem === 1 ? ' item sem' : ' itens sem') + ' analítico (sem discriminação MO/MAT/EQ) ficou' + (a.sem === 1 ? '' : 'ram') + ' fora deste subtotal — nada é rateado."' : '';
      var mk = a.sem ? '<sup class="muted">*</sup>' : '';
      var c = function (v) { return '<td class="num"' + nota + '>' + Util.fmtMoeda(v) + mk + '</td>'; };
      return c(a.mo) + c(a.mat) + c(a.eq);
    },
    _celulasCatLinha: function (lay, lin) {
      if (!lay.cat) return '';
      if (!lin || !lin.tem) {
        var tipS = (lin && lin.motivo ? lin.motivo + ' ' : 'Item sem analítico. ') + 'Sem discriminação MO/MAT/EQ, o sistema não faz rateio.';
        var v = '<td class="num muted" title="' + Util.esc(tipS) + '">—</td>';
        return v + v + v;
      }
      var tip = (typeof Colunas !== "undefined" && Colunas.textoOrigem) ? Colunas.textoOrigem(lin) : '';
      var ti = tip ? ' title="' + Util.esc(tip) + '"' : '';
      return '<td class="num"' + ti + '>' + Util.fmtMoeda(lin.mo) + '</td><td class="num"' + ti + '>' + Util.fmtMoeda(lin.mat) + '</td><td class="num"' + ti + '>' + Util.fmtMoeda(lin.eq) + '</td>';
    },
    /* faixa acima da planilha: "MO/MAT/EQ: 61 de 191 itens separados · 130 sem
       separação (ver quais)". ⚠ Recado que mente é pior que recado nenhum: com
       o analítico ainda chegando, a faixa diz que está carregando — não que o
       item "não tem composição". */
    _faixaCobCat: function (cob) {
      if (!cob || !cob.n || typeof Colunas === "undefined") return '';
      var car = (cob.carregando || []).length ? ' · <span class="col-cob-car">carregando analítico ' + Util.esc(cob.carregando.join(", ")) + '…</span>' : '';
      var ver = cob.sem ? ' <button class="btn sm ghost" data-acao="col-cat-sem" title="' + Util.esc(Colunas.textoMotivos(cob)) + '">ver quais</button>' : '';
      return '<div class="col-cob muted" style="font-size:12.5px;margin:4px 0 6px">Custo MO/MAT/EQ: <b>' + Util.esc(Colunas.textoCobertura(cob)) + '</b>' + car + ver + '</div>';
    },
    /* Preço c/ BDI, Preço ref. e a diferença % (vermelho abaixo · verde próximo · laranja acima) */
    _celulasRefLinha: function (orc, L, lay, refs) {
      if (typeof Colunas === "undefined") return '';
      var h = '';
      if (lay.pubdi) h += '<td class="num col-nosso">' + Util.fmtMoeda(Colunas.precoUnitComBdi(orc, L)) + '</td>';
      if (lay.ref) {
        var r = refs[L.itemId];
        if (!r) {
          h += '<td class="num muted" title="Item sem preço de referência do órgão.">—</td><td class="num muted">—</td>';
        } else {
          var semBdi = r.tipo === "semBdi";
          var tip = 'Referência do órgão: ' + Util.fmtMoeda(r.ref) + (semBdi ? ' (sem BDI)' : ' (com BDI)') + (r.origem ? ' · ' + r.origem : '') +
            ' · nosso: ' + Util.fmtMoeda(r.nosso) + (semBdi ? ' (custo sem BDI)' : ' (com BDI)') + (r.bdiAssumido ? ' · BDI da referência estimado pelo BDI deste orçamento' : '');
          h += '<td class="num col-ref" title="' + Util.esc(tip) + '">' + Util.fmtMoeda(r.ref) + (semBdi ? ' <span class="muted ref-sbdi">s/ BDI</span>' : '') + '</td>' +
            '<td class="num"><span class="dif dif-' + r.faixa + '" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA + '. ' + tip) + '">' + Util.esc(r.texto) + '</span></td>';
        }
      }
      return h;
    },

    _seloAjuste: function (etapaId, it) {
      if (typeof Ajustes === "undefined" || !Ajustes.delta) return "";
      var d = Ajustes.delta(it, "custoUnitario", it.custoUnitario);
      var nCoef = Ajustes.campos(it).filter(function (c) { return c.indexOf("coef:") === 0; }).length;
      if (!d && !nCoef) return "";
      var out = "";
      if (d) {
        var cls = d.semBase ? "novo" : (d.dif > 0 ? "sobe" : "desce");
        out += '<button class="selo-ajuste ' + cls + '" data-ajuste="' + etapaId + '|' + it.id + '"' +
          ' title="' + Util.esc(Ajustes.frase(d)) + ' Clique para ver e restaurar.">' +
          Util.esc(Ajustes.selo(d)) + '</button>';
      }
      if (nCoef) {
        out += '<button class="selo-ajuste coef" data-ajuste="' + etapaId + '|' + it.id + '"' +
          ' title="' + nCoef + ' coeficiente(s) desta composição alterado(s) por você. Clique para ver e restaurar.">' +
          nCoef + ' coef.</button>';
      }
      return out;
    },

    /* Faixa no alto da planilha: o revisor precisa da conta em DINHEIRO
       ("12 itens mexidos somam +R$ 8.430"), não do número de itens solto. */
    _faixaAjustes: function (orc) {
      if (typeof Ajustes === "undefined" || !Ajustes.resumo) return "";
      var r = Ajustes.resumo(orc);
      if (!r.n) return "";
      var sinal = r.impacto > 0 ? "acima" : (r.impacto < 0 ? "abaixo" : "no mesmo valor");
      var pct = r.pct == null ? "" : " (" + Ajustes.fmtPct(r.pct) + ")";
      return '<div class="faixa-ajustes">' +
        '<span class="fa-ico">' + (typeof Icones !== "undefined" ? Icones.get("editar", 16) : "") + '</span>' +
        '<span class="fa-txt"><b>' + r.n + ' item(ns) com valor alterado por você</b> — ' +
        (r.impacto === 0 ? 'as alterações se anulam, o total fica ' + sinal :
          'somam <b>' + Util.fmtMoeda(Math.abs(r.impacto)) + '</b> ' + sinal + ' do preço da base' + pct) +
        (r.nCoeficientes ? ' · ' + r.nCoeficientes + ' coeficiente(s) ajustado(s)' : '') +
        '</span>' +
        '<button class="btn sm" data-ajustes-lista="1">Ver todos</button></div>';
    },

    // ----- Aba Sintético -----
    /* =================================================================
     * INSUMOS DESTE ORÇAMENTO — a lista de compras, e a curva ABC
     *
     * O motor esta em js/insumosorc.js (puro, testavel). Aqui so a tela.
     *
     * ⚠ ESTA TELA MOSTRA A COBERTURA NA CARA, E ISSO NAO E DETALHE. Item
     * digitado a mao, composicao propria sem analitico ou codigo de outra
     * base nao explodem em insumo. Sem o aviso, a lista sai curta com cara
     * de completa — e alguem compra material a menos numa obra inteira por
     * causa de uma tela que parecia certa.
     *
     * ⚠ E DIZ QUE E CUSTO DIRETO, SEM BDI. O total daqui nao bate com o do
     * orcamento de proposito; quem comparar tem de achar a explicacao
     * escrita, senao procura um erro que nao existe.
     * ================================================================= */
    /* ABA INSUMOS & ABC no padrão de tela (08/10/2026): os quatro cartões de
       número viraram a linha de contexto da seção (uma faixa de indicadores
       por tela é a do orçamento, lá em cima — roteiro §3), a busca e a
       categoria viraram a barra de filtros do kit, e cada bloco (a lista, o
       que ficou de fora, o preço que não bate) é uma seção com título. Os ids
       (ins-busca, ins-cat), os data-acao e os textos que as e2e leem ficaram. */
    renderInsumosOrc: function (orc) {
      var M = MOD();
      if (typeof InsumosOrc === "undefined") return M.vazio({ icone: "insumo", titulo: "Módulo de insumos indisponível" });
      if (!(orc.etapas || []).length) return M.vazio({ icone: "insumo", titulo: "Sem itens para abrir em insumos",
        texto: "Monte a planilha primeiro: cada serviço lançado vira material, mão de obra e equipamento aqui." });

      var linhas = (typeof Orcamento !== "undefined") ? Orcamento.linhas(orc) : [];
      var R = App._insumosOrcResolver();
      var temBase = (typeof Analitico !== "undefined" && Analitico.carregado);
      /* ⚠ o botao dos 17 MB so aparece se ALGUM item precisa do SINAPI: o
         orcamento so de composicao propria abre direto da base propria */
      if (!temBase && R.precisaAnalitico(linhas)) {
        /* ⚠ NAO CARREGA SOZINHO AO ABRIR A ABA. O analitico tem ~17 MB; puxar
           isso porque alguem passou pela aba gasta a franquia de quem esta no
           celular do canteiro. O botao deixa a escolha com quem le. */
        return M.vazio({ icone: "insumo", titulo: "Abrir o orçamento em insumos",
          texto: "Para listar o material da obra e montar a curva ABC, é preciso carregar a base analítica do estado — são cerca de 17 MB, e só na primeira vez.",
          acaoHtml: '<button class="btn primary" data-acao="insumos-carregar-base">Carregar a base e abrir</button>' });
      }

      /* bases estaduais (IOPES, SICRO, ORSE…): arquivo pequeno, carrega
         sozinho e redesenha esta aba quando chega (App._anaBasesGarantir) */
      var pendEst = R.basesEstaduaisPendentes ? R.basesEstaduaisPendentes(linhas) : [];
      if (pendEst.length) {
        var orcId = orc.id;
        App._anaBasesGarantir(pendEst, function () {
          if (App.orcAtual && App.orcAtual.id === orcId && document.getElementById("ins-busca")) (App.renderFundo || App.render).call(App);
        });
        R = App._insumosOrcResolver();
      }
      var res = InsumosOrc.consolidar(linhas, R.obter, { motivoSem: R.motivoSem });
      var abc = InsumosOrc.resumoABC(res);
      var f = App._insumosOrcFiltro || { busca: "", cat: "TODAS" };
      var lista = InsumosOrc.filtrar(res.insumos, f.busca, f.cat);
      var self = this;

      var html = M.filtros([
        '<div class="field"><label>Buscar</label><input type="search" id="ins-busca" placeholder="Buscar insumo ou código…" value="' + Util.esc(f.busca) + '"></div>',
        '<div class="field"><label>Categoria</label><select id="ins-cat"><option value="TODAS">Todas as categorias</option>'
          + '<option value="MAT"' + (f.cat === "MAT" ? " selected" : "") + '>Só material</option>'
          + '<option value="MO"' + (f.cat === "MO" ? " selected" : "") + '>Só mão de obra</option>'
          + '<option value="EQ"' + (f.cat === "EQ" ? " selected" : "") + '>Só equipamento</option></select></div>'
      ], { direitaHtml: '<button class="btn sm" data-acao="insumos-csv">Exportar CSV</button>' });

      /* a linha de contexto diz de quanto do orcamento esta lista da conta —
         a COBERTURA na frente: abaixo de 100% a lista de compras está
         incompleta, e o bloco "fora da lista de compras" logo abaixo diz o
         porquê de cada item */
      var resumo = "Cobertura " + Util.fmtNum(res.cobertura, 1) + "%" +
        (res.naoDetalhado.length ? " (" + res.naoDetalhado.length + " item(ns) fora da lista — ver abaixo)" : " (todo o orçamento abriu em insumo)") +
        " · " + res.nInsumos + " insumos diferentes de " + res.nLinhas + " serviço(s) · custo direto aberto " + Util.fmtMoeda(res.somaInsumos) +
        " · classe A: " + abc.A.n + " insumo(s), " + Util.fmtMoeda(abc.A.valor) + " — os que levam 80% do dinheiro";

      var corpo;
      if (!lista.length) {
        corpo = M.vazio({ icone: "buscar", titulo: "Nenhum insumo neste recorte", texto: "Tire o filtro para ver a lista inteira." });
      } else {
        corpo = '<table class="tbl"><thead><tr>'
          + '<th style="width:44px">ABC</th><th>Insumo</th><th>Un</th>'
          + '<th class="num">Quantidade</th><th class="num">Custo unit.</th><th class="num">Custo total</th>'
          + '<th class="num">% do custo</th></tr></thead><tbody>';
        lista.forEach(function (x) {
          corpo += '<tr><td><span class="ins-abc ins-' + x.classe + '">' + x.classe + '</span></td>'
            + '<td><b>' + Util.esc(x.descricao || "(sem descrição)") + '</b>'
            + '<div class="muted" style="font-size:var(--t-micro)">' + (x.codigo ? Util.esc(x.codigo) + " · " : "")
            + self._catRotulo(x.categoria) + (x.emServicos > 1 ? " · em " + x.emServicos + " serviços" : "")
            + (x.subcomposicao ? ' · <span title="Composição usada dentro de outra. Entra aqui como uma linha só: a mão de obra e o material dela não foram separados.">subcomposição, não aberta</span>' : '') + '</div></td>'
            + '<td>' + Util.esc(x.unidade || "") + '</td>'
            + '<td class="num">' + Util.fmtNum(x.quantidade, 2) + '</td>'
            + '<td class="num">' + Util.fmtMoeda(x.custoUnitario) + '</td>'
            + '<td class="num"><b>' + Util.fmtMoeda(x.custoTotal) + '</b></td>'
            + '<td class="num">' + Util.fmtNum(x.pct, 1) + '%</td></tr>';
        });
        corpo += '</tbody></table>';
      }
      /* "Quantidade e custo somam o mesmo insumo em todos os serviços; custo
         direto, sem BDI — é o que se paga ao fornecedor, não o que vai na
         proposta": era um parágrafo fixo na tela; virou a dica do título */
      html += M.secao({ id: "ins-lista", titulo: "Insumos da obra · custo direto, sem BDI", sub: resumo, corpoHtml: corpo });

      /* ⚠ O BALDE DO QUE NAO ABRIU FICA VISIVEL, com o motivo de cada um.
         E aqui que a pessoa descobre por que a lista de compras esta
         incompleta — e o que fazer para completa-la. */
      if (res.naoDetalhado.length) {
        var cND = '<table class="tbl"><thead><tr><th>Código</th><th>Serviço</th><th class="num">Custo</th><th>Por quê</th></tr></thead><tbody>';
        res.naoDetalhado.slice(0, 40).forEach(function (x) {
          cND += '<tr><td>' + Util.esc(x.codigo || "—") + '</td><td>' + Util.esc(x.descricao || "—") + '</td>'
            + '<td class="num">' + Util.fmtMoeda(x.custoTotal) + '</td>'
            + '<td class="muted">' + Util.esc(x.motivo) + '</td></tr>';
        });
        cND += '</tbody></table>';
        html += M.secao({ titulo: res.naoDetalhado.length + " item(ns) fora da lista de compras",
          sub: "Somam " + Util.fmtMoeda(res.custoFechado) + " do custo direto e não viraram material porque não abriram em insumos — o motivo de cada um está na última coluna. O valor está no orçamento; o que falta é o detalhamento." +
            (res.naoDetalhado.length > 40 ? " Mostrando os 40 maiores de " + res.naoDetalhado.length + "." : ""),
          corpoHtml: cND });
      }

      /* ⚠ COMPOSICAO PROPRIA COM PRECO DIFERENTE DO ITEM. A lista acima usa
         o custo de cada insumo, e nao o preco do item; quando o item foi
         editado na planilha (ou a composicao mudou depois de lancada), a
         soma dos insumos nao fecha com o custo direto. Sem este bloco o
         "Custo direto aberto" parece conta errada. NAO se corrige nada
         sozinho: qual dos dois esta certo e decisao de quem orca. */
      var dv = res.divergentes || [];
      if (dv.length) {
        var somaDv = 0;
        dv.forEach(function (x) { somaDv += x.diferencaTotal; });
        var cDv = '<table class="tbl"><thead><tr><th>Código</th><th>Serviço</th><th class="num">Preço do item</th><th class="num">Soma da composição</th><th class="num">Diferença no total</th></tr></thead><tbody>';
        dv.slice(0, 40).forEach(function (x) {
          cDv += '<tr><td>' + Util.esc(x.codigo || "—") + '</td><td>' + Util.esc(x.descricao || "—") + '</td>'
            + '<td class="num">' + Util.fmtMoeda(x.custoItem) + '</td>'
            + '<td class="num">' + Util.fmtMoeda(x.custoComposicao) + '</td>'
            + '<td class="num"><b>' + Util.fmtMoeda(x.diferencaTotal) + '</b></td></tr>';
        });
        cDv += '</tbody></table>';
        html += M.secao({ titulo: dv.length + " item(ns) com preço diferente da composição",
          sub: "A lista acima soma o custo dos insumos da composição própria; o orçamento usa o preço do item. Nestes itens os dois não batem e a diferença soma " +
            Util.fmtMoeda(somaDv) + ". Nada foi alterado: confira qual está certo e ajuste o item ou a composição.",
          corpoHtml: cDv });
      }
      return html;
    },

    _catRotulo: function (c) {
      var m = { MAT: "Material", MO: "Mão de obra", EQ: "Equipamento" };
      return m[String(c || "").toUpperCase()] || "Material";
    },

    renderSintetico: function (orc) {
      var M = MOD();
      var lin = Orcamento.sintetico(orc);
      if (!lin.length) return M.vazio({ icone: "sintetico", titulo: "Sem etapas para resumir", texto: "Adicione etapas e itens na aba Planilha." });
      var html = '<table class="tbl"><thead><tr><th>Cód</th><th>Etapa</th>' +
        '<th class="num">Itens</th><th class="num">Custo Direto</th><th class="num">Preço Venda</th><th class="num">Peso %</th></tr></thead><tbody>';
      lin.forEach(function (l) {
        html += '<tr><td>' + Util.esc(l.codigo) + '</td><td>' + Util.esc(l.nome) + '</td>' +
          '<td class="num">' + l.qtdItens + '</td>' +
          '<td class="num">' + Util.fmtMoeda(l.custoDireto) + '</td>' +
          '<td class="num">' + Util.fmtMoeda(l.precoVenda) + '</td>' +
          '<td class="num">' + Util.fmtPct(l.peso, 1) + '</td></tr>';
      });
      var t = Orcamento.totais(orc);
      html += '</tbody><tfoot><tr class="etapa-row"><td colspan="3">TOTAL GERAL</td>' +
        '<td class="num">' + Util.fmtMoeda(t.custoDireto) + '</td>' +
        '<td class="num">' + Util.fmtMoeda(t.precoVenda) + '</td><td class="num">100%</td></tr></tfoot></table>';
      return M.secao({ titulo: "Resumo por etapa", sub: lin.length + " etapa(s) · o peso de cada uma no preço de venda", corpoHtml: html });
    },

    /* Selo dos feriados: quantos dias de obra eles custaram e quais foram.
       ⚠ O NÚMERO PRECISA SER CONFERÍVEL. Uma entrega que muda de data sem nada
       na tela explicando faz a pessoa achar que o sistema errou — e ela
       desliga o recurso certo. Aqui o title lista data por data, e quem
       trabalha em feriado desmarca o interruptor ao lado. */
    _pillFeriados: function (r) {
      var f = r.feriados || {};
      var html = "";
      if (f.ajusteInicio) {
        html += '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:600" title="A obra não começa em dia parado: o início foi empurrado para o primeiro dia útil.">' +
          'início ajustado: ' + Util.esc(f.ajusteInicio.motivo) + '</span>';
      }
      if ((f.invalidos || []).length) {
        html += '<span class="pill" style="background:#dc262622;color:#b91c1c;font-weight:700" title="Data fora do formato AAAA-MM-DD — ignorada no cálculo, para um erro de digitação não deslocar a entrega da obra.">' +
          (f.invalidos.length === 1 ? 'feriado local não entendido' : f.invalidos.length + ' feriados locais não entendidos') + ': ' + Util.esc(f.invalidos.slice(0, 3).join(", ")) + '</span>';
      }
      var n = (f.noPeriodo || []).length;
      if (!n) return html;
      var lista = f.noPeriodo.map(function (x) {
        return x.data.slice(8, 10) + "/" + x.data.slice(5, 7) + " " + x.nome + (x.tipo === "facultativo" ? " (ponto facultativo)" : "");
      }).join(" · ");
      return html + '<span class="pill" style="background:#0d6ebd14;color:var(--aco,#0d6ebd);font-weight:600" title="' + Util.esc(lista) + '">' +
        n + ' feriado' + (n === 1 ? '' : 's') + ' descontado' + (n === 1 ? '' : 's') + ' do prazo</span>';
    },

    // ----- Aba Cronograma (Gantt parametrizado pelo agente) -----
    /* Desde o cronograma executivo (espec v2, Fase 2) a aba é desenhada por
       js/cronoexecui.js (CronoExecUI, puro e testado em Node); aqui só se
       juntam os dados (fiação fina). O que continua dono do ui.js: o cartão
       de parâmetros (ids cron-*), o Gantt por etapa (UI._gantt — a proposta e
       o PDF desenham o mesmo) e a tabela físico-financeira por etapa (a mesma
       da aba Relatórios).
       ⚠ Sem o CronoExecUI carregado (arquivo novo que um cache velho não
       trouxe, ou um teste que monta só o ui.js num vm) a aba cai no desenho
       por etapa de antes (_renderCronogramaEtapa) em vez de sumir. */
    renderCronograma: function (orc) {
      if (typeof Cronograma === "undefined") return MOD().vazio({ icone: "cronograma", titulo: "Módulo de cronograma indisponível" });
      if (!(orc.etapas || []).length) return MOD().vazio({ icone: "cronograma", titulo: "Sem etapas para o cronograma", texto: "Adicione etapas e itens para o agente montar o cronograma." });
      var CX = this._cronoExecUI();
      if (!CX) return this._renderCronogramaEtapa(orc);
      var self = this, ap = (typeof App !== "undefined") ? App : null;
      /* ⚠ O ALVO decide O QUE a aba desenha (Fase 3): orçamento APROVADO com a
         obra e o plano de execução dela → o PLANO (CronoBase.orcComPlano), que
         é para onde os handlers gravam (App._cronoAlvo). Desenhar a proposta e
         gravar no plano seria a tela mostrando uma coisa e o salvar gravando
         outra — o valor digitado "sumiria" a cada render. */
      var alvo = null;
      if (ap && ap.orcAtual === orc && typeof ap._cronoAlvo === "function") { try { alvo = ap._cronoAlvo(); } catch (eAl) { alvo = null; } }
      var noPlano = !!(alvo && alvo.tipo === "plano" && alvo.orc);
      var orcD = noPlano ? alvo.orc : orc;
      // um cálculo por render (App._rtok): ver CronoExecUI.preparar
      var d = CX.preparar(orcD, { tok: ap ? ap._rtok : null });
      var r = d.r, crD = (orcD.cronograma && typeof orcD.cronograma === "object") ? orcD.cronograma : {};
      d.orc = orcD;
      d.exec = (crD.exec && typeof crD.exec === "object") ? crD.exec : {};
      d.iaMotivos = crD.iaMotivos || {};
      /* ⚠ PLANEJADOR 2A — A FIAÇÃO FINA DAS QUATRO FUNÇÕES DE DATA.
         Tudo aqui é LEITURA: o cronograma gravado (que diz a origem de cada
         restrição e o calendário de cada linha), o cronograma do orçamento de
         origem (para o `CronoPlan.textoIA` achar o texto que a porta do teto
         deixou lá), as camadas do Gantt e o modo Planejar | Avançar. Nada
         disso muda o resultado do motor; sem App, tudo fica vazio e a aba é a
         de sempre, byte a byte (tools/test-crono-tomadas.js). */
      d.cron = crD;
      d.plano = noPlano ? (alvo.plano || true) : null;
      try { d.cronOrc = (noPlano && orcD._iaOrc) ? orcD._iaOrc : null; } catch (eIa) { d.cronOrc = null; }
      d.orcOrigemNumero = (noPlano && orc && orc.numero) ? String(orc.numero) : "";
      /* o carimbo do registro de avanço que esta tela está desenhando: é ele
         que, comparado com `mat.avEm`, diz se a janela `D-AVANCO-PENDENTE`
         está aberta (ver `CronoExecUI.compatItens`) */
      d.avancoEm = (noPlano && alvo.avancoRec && alvo.avancoRec.atualizadoEm) ? String(alvo.avancoRec.atualizadoEm) : null;
      if (ap) {
        try { d.camadas = (typeof ap._cronoCamadasLer === "function") ? ap._cronoCamadasLer() : null; } catch (eCm) { d.camadas = null; }
        var chv = (alvo && alvo.chave) ? alvo.chave : ("orc:" + orc.id);
        try { d.compatAberto = !!(ap._cronoCompat && ap._cronoCompat[chv]); } catch (eCa) { d.compatAberto = false; }
        if (noPlano) {
          var obId = String((alvo.plano && alvo.plano.obraId) || (alvo.obra && alvo.obra.id) || "");
          var tel = (ap._cronoAvancoTela && ap._cronoAvancoTela[obId]) || null;
          d.modoAv = (tel && tel.modo === "avancar") ? "avancar" : "planejar";
          /* ⚠ A PORTA DA FAIXA DE COMPATIBILIDADE, LIGADA NA FUSÃO DA ONDA 2.
             A faixa é da 2A e o handler `crono-avanco-frota` é da 2B: cada
             fatia tinha metade, e sozinha nenhuma podia ligar a outra. Até
             aqui a faixa dizia só "entram no próximo salvar do plano" —
             verdade, mas sem saída: quem queria fechar a janela
             `D-AVANCO-PENDENTE` hoje tinha de achar o botão dentro do modal
             do avanço, que já estava fechado.
             ⚠ Quem decide MOSTRAR é a faixa (só com o item
             `D-AVANCO-PENDENTE` na lista), e quem decide DEIXAR GRAVAR são
             as guardas de `_cronoAtualizarDatasFrota` — esconder botão não é
             guarda. Aqui é só a fiação. */
          if (obId) {
            d.portaAtualizarDatas = '<p class="cx-compat-porta"><button type="button" class="btn sm primary" data-acao="crono-avanco-frota" data-obra="' +
              Util.esc(obId) + '">' + Util.esc("Atualizar as datas para aparelhos de versão anterior") + '</button></p>';
          }
        }
        /* a faixa D-PENDENTE fica SEMPRE à vista: sem início fixo, as datas
           das tarefas sem preço, dos calendários, do "o mais tarde possível" e
           do avanço NÃO ficam gravadas para quem tem versão anterior — e essa
           é a única pendência que muda o que o outro aparelho desenha. */
        if (r && r.compat && r.compat.pendente === "sem-inicio" && typeof ap._cronoPortaInicioHtml === "function") {
          try {
            d.portaInicio = ap._cronoPortaInicioHtml(alvo, null,
              "Sem data de início fixa, as tarefas sem preço, os calendários das frentes e o avanço lançado NÃO ficam gravados para aparelhos com uma versão anterior do app — eles mostram outras datas desta obra.");
          } catch (ePi) { d.portaInicio = ""; }
        }
      }
      d.cartao = this._cronCartao(r, true, {
        inicioObra: (noPlano && alvo.inicioObra) ? alvo.inicioObra : "",
        /* ⚠ o sinal vem do ORÇAMENTO, não de `r`: o motor não publica `opcional`
           em `r.etapas[i]` (medido — as chaves são id/codigo/nome/…/dataLimite) e
           acrescentá-lo reprovaria a paridade com o master. */
        temOpcional: this._temEtapaOpcional(orcD)
      });
      // aprovado: o recado do motor "salve o orçamento" vira "crie uma revisão" (a trava recusa o salvar) — no PLANO não há trava
      if (alvo) d.travado = !!alvo.travado;
      else { try { d.travado = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(orc)); } catch (eT) { d.travado = false; } }
      d.pillFeriados = this._pillFeriados(r);
      d.ganttEtapa = function (rr) { return self._gantt(rr); };
      d.fisicoEtapa = function (modo) {
        if (typeof Orcamento === "undefined" || !Orcamento.cronograma) return '<div class="vazio card">Físico-financeiro por etapa indisponível.</div>';
        return self._fisicoFinanceiroEtapa(orcD, Orcamento.cronograma(orcD), { modo: modo, pico: true });
      };
      /* jornada: dona é a aba Execução (orc.execucao.params) — aqui só se mostra */
      var jp = orc.execucao && orc.execucao.params;
      d.jornada = (jp && jp.jornadaH) ? jp.jornadaH : ((typeof Execucao !== "undefined" && Execucao.DEFAULTS && Execucao.DEFAULTS.jornadaH) || null);
      var dec = alvo && alvo.decisao ? alvo.decisao : null;
      d.obra = (dec && dec.info) ? dec.info : this._cronoObraInfo(orc);
      d.obra.alvo = dec || (CX.decidirAlvo ? CX.decidirAlvo({ info: d.obra, travado: !!d.travado }) : null);
      /* ⚠ a chave do ALVO (1C): busca, filtro e pilha são do orçamento OU do
         plano da obra — os dois têm o mesmo id de orçamento */
      var est = CX.estado(ap, orc, alvo && alvo.chave ? alvo.chave : null), ao = d.obra.alvo;
      /* os números reais da obra ligada A ESTE orçamento: o chip da faixa e a
         sub-aba Previsto × Realizado saem da MESMA montagem (App._cronoPainelDados,
         que a ficha da obra também usa) — duas montagens divergiriam na data de
         corte, no plano ou na régua (memória "conserto que para no segundo
         consumidor"). Falhou: a aba continua, sem os números. */
      if (ao && ao.obra && ao.nivel === 0 && ap && typeof ap._cronoPainelDados === "function") {
        var pd = null;
        /* `comCusto`: a sub-aba Previsto × Realizado mostra o Prazo × Custo
           (valor agregado com o custo real); o chip da faixa não precisa */
        try { pd = ap._cronoPainelDados(ao.obra, orc, { comGantt: est.sub === "real", comCusto: est.sub === "real" }); } catch (eP) { pd = null; }
        if (pd && pd.painel) {
          /* texto e porta SEPARADOS: na faixa o texto encolhe com reticências
             (a 1366 ela divide a linha com as sub-abas) e a porta não pode sumir junto */
          var cp = CX.chipPartes ? CX.chipPartes(pd.painel) : null;
          d.obra.chip = cp ? cp.txt : (CX.chipNumeros ? CX.chipNumeros(pd.painel) : "");
          d.obra.chipPorta = cp ? cp.porta : ""; d.obra.chipTitulo = cp ? cp.titulo : "";
          d.pr = pd;
        }
      }
      /* A GEOMETRIA DO GANTT (espec crono-janelas, F3): as preferências de
         tamanho da pessoa, se há colunas Dur./Depende de, alças e janela
         destacada. Monta `d.paineis`, `d.gx` (Paineis.opcoesGantt — a MESMA
         conta que App._gxPro usa ao remedir), `d.alcas`, `d.colunas`,
         `d.janelaAltura`, `d.painel` e `d.modo`.
         ⚠ Os globais PaineisUI (F7), GanttGradeUI (F6) e App._janela (F8) são
         das outras fatias e são procurados AQUI, na hora do render: enquanto
         não existem, tudo sai vazio e a aba é a da 1.2.77 (sem alça, sem
         grade, sem janela) — de propósito. Motor sem fiação não vira porta
         que não abre. */
      var PNs = (typeof Paineis !== "undefined") ? Paineis : null;
      if (!PNs && typeof require === "function" && typeof module !== "undefined") { try { PNs = require("./paineis.js"); } catch (eRq) { PNs = null; } }
      var janAp = (ap && ap._janela && typeof ap._janela === "object") ? ap._janela : null;
      var prefsPn = {};
      if (PNs) {
        try {
          prefsPn = (ap && typeof ap._gxPaineis === "function") ? ap._gxPaineis()
            : PNs.ler(typeof localStorage !== "undefined" ? localStorage : null,
              PNs.hashUsuario(typeof Auth !== "undefined" && Auth.empresaId ? Auth.empresaId() : "", typeof Auth !== "undefined" && Auth.usuario && Auth.usuario() ? Auth.usuario().email : ""));
        } catch (ePn) { prefsPn = {}; }
      }
      d.paineis = prefsPn || {};
      d.gx = PNs ? PNs.opcoesGantt(d.paineis, {
        alcas: typeof PaineisUI !== "undefined", grade: typeof GanttGradeUI !== "undefined", janela: janAp, tela: !janAp,
        janelaAltura: typeof window !== "undefined" ? window.innerHeight : null, janelaLargura: typeof window !== "undefined" ? window.innerWidth : null
      }) : null;
      d.alcas = !!(d.gx && d.gx.alcas);
      d.colunas = !!(d.gx && d.gx.colunas);
      d.janelaAltura = d.gx ? d.gx.janelaAltura : null;
      d.painel = (janAp && typeof janAp.painel === "string") ? janAp.painel : "";
      d.modo = janAp ? "preencher" : "px";
      /* A BUSCA, O FILTRO E A PILHA (planejador, 1C). A foto de AGORA vai ao
         estado para os botões ↶ ↷ dizerem, no título, se dá para desfazer; e o
         filtro é resolvido UMA vez por render, com o painel da obra (`pd`) —
         a mesma resolução que a fiação do arrasto lê (`App._cronoGanttCtx`). */
      if (est.uso && ap && CX.filtroDoRender) {
        try { est.uso.atual = (alvo && typeof alvo.foto === "function") ? alvo.foto() : null; } catch (eFo) { est.uso.atual = null; }
        est.uso.restricoes = (crD.restricoes && typeof crD.restricoes === "object") ? crD.restricoes : null;
        try { d.filtroUso = CX.filtroDoRender(ap, r, est, typeof pd !== "undefined" ? pd : null); } catch (eFu) { d.filtroUso = null; }
      }
      return CX.render(d, est);
    },
    _cronoExecUI: function () {
      if (typeof CronoExecUI !== "undefined") return CronoExecUI;
      /* Node: tools/test-cronograma-render.js carrega só o ui.js por require —
         assim a suíte antiga continua medindo a TELA NOVA, e não a reserva. No
         navegador `require` não existe e o arquivo vem pelo index.html. */
      if (typeof require === "function" && typeof module !== "undefined") { try { return require("./cronoexecui.js"); } catch (e) { return null; } }
      return null;
    },
    /* A obra deste orçamento pela cadeia de revisões, só com a Gestão (plano
       Plus) e só o que o usuário pode ver (RBAC por módulo e por obra). */
    _cronoObraInfo: function (orc) {
      var podeG = typeof Gestao !== "undefined" && ((typeof App !== "undefined" && App._demo) || (Gestao.podeGestao && Gestao.podeGestao()));
      if (!podeG || typeof CronoExecUI === "undefined") return { podeGestao: !!podeG, obras: [], ocultas: 0 };
      var E = (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : null, obras = [], orcs = [];
      try { obras = Store.listar(E, "obras") || []; } catch (e) { obras = []; }
      /* a lista de orçamentos é lida quando há revisão para subir na cadeia OU
         obra ligada a outro orçamento — que pode ser uma revisão MAIS NOVA ou
         irmã deste (a família inteira; ver CronoExecUI.obraDaCadeia). ⚠ Sem
         isto, a R0 com a obra passada para a R1 oferecia [Criar obra]. */
      var outraObra = obras.some(function (ob) { return !!ob && !!ob.orcamentoId && String(ob.orcamentoId) !== String(orc.id); });
      if (orc.revisaoDe || outraObra) { try { orcs = (Store.listarOrcamentos && Store.listarOrcamentos(E)) || []; } catch (e2) { orcs = []; } }
      var podeVer = function (ob) {
        if (typeof Auth === "undefined") return true;
        if (Auth.podeModulo && !Auth.podeModulo("obras")) return false;
        return !(Auth.podeObra && !Auth.podeObra(ob.id));
      };
      var info = CronoExecUI.obraDaCadeia(orc, orcs, obras, podeVer);
      info.podeGestao = true;
      /* criar obra, passar a obra de revisão e iniciar o plano de execução
         gravam no cadastro da obra: exigem o módulo Obras. O RBAC por obra
         (Auth.podeObra) é conferido de novo NA FUNÇÃO, no clique — botão
         escondido não é guarda. */
      /* (revisão R8) e a Gestão liberada: vencida no teste de 1 hora ela só aparece; criar/editar obra daqui gravaria nela */
      info.podeCriar = info.podeEditarObra = !(typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("obras")) &&
        !(typeof Gestao !== "undefined" && Gestao.podeGestaoLiberada && !(typeof App !== "undefined" && App._demo) && !Gestao.podeGestaoLiberada());
      return info;
    },
    /* O cartão de parâmetros de HOJE (mesmos ids cron-*, Recalcular, Limpar
       edições, Refinar com IA) — um só, para a tela nova e a de reserva. */
    /* `compacto` (tela nova): o MESMO cartão numa linha só, com campos mais
       estreitos. ⚠ Medido por foto a 1366×768: em duas linhas ele empurrava a
       primeira barra do Gantt para y=832, abaixo da dobra — e o engenheiro
       edita a tabela olhando a barra mexer. A reserva segue o de antes. */
    /* ⚠ NUMA LINHA a 1366: medido por foto (revisão da Fase 2), o cartão
       compacto ainda quebrava o [Refinar com IA] para uma 2ª linha (126 px de
       altura) e, com a faixa da obra e os avisos, a 1ª barra do Gantt ia para
       y=898. Por isso os campos mais estreitos e os dois botões secundários
       com rótulo curto (o nome inteiro fica no title). */
    /* `opts.inicioObra` ("AAAA-MM-DD"): o cartão desenha o PLANO DE EXECUÇÃO
       da obra, que conta do início DELA — o campo Início fica só leitura, com
       o motivo. ⚠ Editável, a pessoa digitaria outra data e o salvar seguinte
       a trocaria de volta pela da obra: trava sem porta e sem recado. */
    /* A etapa marcada como OPCIONAL fica fora do "Valor total" que a proposta
       cobra — e é por isso que ela pode ficar fora do PRAZO também. Ver o
       interruptor `cron-opcionais` abaixo e CronoExecUI.pillOpcionais. */
    _temEtapaOpcional: function (orc) {
      var ets = (orc && orc.etapas) || [];
      for (var i = 0; i < ets.length; i++) if (ets[i] && ets[i].opcional) return true;
      return false;
    },
    _cronCartao: function (r, compacto, opts) {
      var p = r.params, c = !!compacto, iniObra = opts && opts.inicioObra ? String(opts.inicioObra) : "";
      var temOpc = !!(opts && opts.temOpcional);
      /* ⚠ compacto: rótulo 12/500 e larguras por CLASSE (CSS da aba, js/cronoexecui.js).
         Eram `style="font-size:11px"` e `style="width:52px"` em linha: 11 px não
         existe na régua, e em linha nenhuma folha alcança (14/09/2026). */
      function lb(t) { return c ? '<label class="cx-lb">' + t + '</label>' : '<label>' + t + '</label>'; }
      function larg(cls, px) { return c ? ' class="' + cls + '"' : ' style="width:' + px + 'px"'; }
      /* ⚠ data LOCAL (Cronograma._ch), nunca toISOString: sem início gravado o
         motor usa "agora", e das 21h à meia-noite (UTC-3) o ISO já é amanhã —
         o campo mostrava o dia seguinte e o Recalcular o gravava assim. */
      function ini() { try { return Cronograma._ch(r.dataInicio); } catch (e) { return ""; } }
      function opt(v, txt, sel) { return '<option value="' + v + '"' + (String(sel) === String(v) ? " selected" : "") + '>' + txt + '</option>'; }
      /* ⚠ compacto numa LINHA SÓ a 1366 (menu aberto, com o campo "Escopo"): o
         vão de 6 px e o [N datas] no lugar do campo de 108 px pagam os ~38 px
         da 2ª linha da barra do Cronograma (D1) — com o [IA] quebrando, a 1ª
         barra do Gantt ia a y 836 de 768 (medido). */
      return '<div class="card' + (c ? ' cx-cartao' : '') + '" style="margin-bottom:' + (c ? '4px;padding:5px 12px' : '12px') + '"><div class="flex" style="flex-wrap:wrap;gap:' + (c ? 6 : 12) + 'px;align-items:flex-end">' +
        '<div class="field" style="margin:0">' + lb(iniObra ? 'Início (obra)' : 'Início') + '<input id="cron-inicio" type="date" value="' + (iniObra ? Util.esc(iniObra) : ini()) + '"' + (c ? ' class="cx-c-ini"' : '') +
          (iniObra ? ' readonly aria-readonly="true" title="É o início da obra (cadastro da obra): o plano de execução, a linha de base e o previsto × realizado contam dele. Para mudar, edite a obra."' : '') + '></div>' +
        '<div class="field" style="margin:0">' + lb(c ? 'Equipes' : 'Equipes/frentes') + '<input id="cron-equipes" type="number" min="1" value="' + p.equipes + '"' + larg("cx-c-eq", 80) + (c ? ' title="Equipes/frentes trabalhando ao mesmo tempo"' : '') + '></div>' +
        /* ⚠ SÓ 5, 6 OU 7 (Cronograma.validarDiasSemana): o calendário não sabe
           folgar outros dias, e 1 a 4 davam datas de 5 com semanas de 4. O
           `title` diz por quê e o Recalcular recusa com o mesmo texto. */
        '<div class="field" style="margin:0">' + lb(c ? 'Dias/sem.' : 'Dias úteis/sem.') + '<input id="cron-dias" type="number" min="5" max="7" step="1" value="' + p.diasUteisSemana + '"' + larg("cx-c-dias", 80) +
          ' title="Dias úteis por semana: 5 (folga sábado e domingo), 6 (folga só domingo) ou 7 (sem folga). Se a obra para mais dias, use 5 e lance os dias parados em Feriados locais."></div>' +
        '<div class="field" style="margin:0">' + lb('Paralelismo') + '<select id="cron-paral"' + (c ? ' class="cx-c-paral"' : '') + '>' + opt(0, "Nenhum", p.paralelismo) + opt(0.15, "Leve 15%", p.paralelismo) + opt(0.3, "Médio 30%", p.paralelismo) + opt(0.5, "Alto 50%", p.paralelismo) + '</select></div>' +
        '<div class="field" style="margin:0">' + lb('R$/dia-equipe') + '<input id="cron-custodia" type="number" value="' + p.custoDiaEquipe + '"' + larg("cx-c-custo", 100) + '></div>' +
        /* Feriado é prazo: uma obra de um ano atravessa uns 12 e o cronograma
           antigo os contava como dia de trabalho. O campo de locais fica ao
           lado do interruptor porque é a primeira pergunta de quem liga isso
           ("e o feriado da minha cidade?"). */
        '<div class="field" style="margin:0">' + lb('Feriados') +
          '<label style="display:flex;align-items:center;gap:6px;font-weight:400;cursor:pointer" title="Desconta feriados nacionais do prazo. Inclui Carnaval e Corpus Christi, que são ponto facultativo mas param a obra.">' +
          '<input id="cron-feriados" type="checkbox"' + (p.descontarFeriados !== false ? " checked" : "") + '> descontar</label></div>' +
        /* ⚠ SÓ APARECE QUANDO HÁ ETAPA OPCIONAL, e a caixa reflete o valor REAL
           de hoje (`p.opcionaisNoPrazo !== false`), não o que eu gostaria que
           fosse. Desmarcar e Recalcular tira a opcional do prazo — a mesma porta
           do "descontar feriados". Não troquei o padrão por conta própria: mudar
           a data calada foi o que aconteceu quando o feriado nasceu ligado, e
           aqui o cartaz melhor é o prazo ao lado dizendo os dois números. */
        /* ⚠ O TEXTO DESTE INTERRUPTOR É UMA PORTA PROMETIDA (12/09/2026).
           A etiqueta do prazo em js/cronoexecui.js (`pillOpcionais`) manda a
           pessoa marcar “Contar opcionais no prazo” em Parâmetros. O controle
           dizia "Opcionais / contar no prazo": quem lê a etiqueta procura uma
           frase que não está escrita em lugar nenhum, no meio de uma fileira
           de oito campos. Porta prometida que não existe já custou quatro
           recados nesta base. O rótulo da coluna virou "Escopo" (é do que se
           trata, e é o par de "Feriados / descontar" ao lado) para a frase
           inteira caber sem gaguejar "opcionais … opcionais".
           ⚠ Mexeu aqui, mexa lá: tools/test-crono-fiacao.js tira a frase
           entre aspas do próprio js/cronoexecui.js e exige que ela apareça
           neste HTML — os dois textos não podem andar separados. */
        (temOpc ? ('<div class="field" style="margin:0">' + lb('Escopo') +
          '<label style="display:flex;align-items:center;gap:6px;font-weight:400;cursor:pointer" title="A etapa marcada como opcional fica fora do “Valor total” que a proposta cobra. Desmarque para que ela fique fora do PRAZO também — assim a data de entrega passa a ser a do escopo contratado.">' +
          '<input id="cron-opcionais" type="checkbox"' + (p.opcionaisNoPrazo !== false ? " checked" : "") + '> contar opcionais no prazo</label></div>') : '') +
        /* ⚠ COMPACTO: [N datas] e os três botões num GRUPO que não quebra por
           dentro (`.cx-fer-grupo`, CSS da aba). O quadro das datas se ancora na
           ESQUERDA do grupo, e o grupo sempre tem 68 + ~244 px (Recalcular,
           Limpar, IA) — mais que os 260 do quadro: ele nunca passa da borda
           direita do cartão nem por baixo do menu lateral.
           Roteiro do defeito (revisão da F5, 14/09/2026): o quadro era
           ancorado à DIREITA do [N datas]; a 1024 e a 1100 px com o menu aberto
           o botão quebrava para o começo da 2ª linha do cartão, o quadro crescia
           para a esquerda (x 67–327) e o menu (até x 212) cobria as datas — o
           elementFromPoint na 1ª data devolvia `button.sb-item`, e a textarea
           parecia vazia na foto. */
        (c ? '<div class="cx-fer-grupo">' + this._cronFeriadosLocais(p) :
        '<div class="field" style="margin:0">' + lb('Feriados locais') +
          '<input id="cron-feriados-extras" type="text" placeholder="2026-06-24; 2026-08-15" value="' +
          Util.esc(((p.feriadosExtras || []).map(function (x) { return (x && x.data) ? x.data : x; })).join("; ")) +
          '" title="Feriados municipais/estaduais e paradas da empresa, em AAAA-MM-DD, separados por ; — o app não adivinha o feriado da sua cidade." style="width:170px"></div>') +
        '<button class="btn sm primary" data-acao="cron-recalc">' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Recalcular</button>' +
        '<button class="btn sm" data-acao="cron-reset"' + (c ? ' title="Limpar edições: durações, dependências e marcos voltam à estimativa do agente"' : '') + '>' + (c ? 'Limpar' : 'Limpar edições') + '</button>' +
        /* ⚠ o atalho abre o MESMO modal do [Editar com IA], no chip Cronograma e
           com o pedido de refinar pronto: a resposta passa pelo diff com
           checkbox antes de gravar (o Refinar antigo gravava direto) */
        '<button class="btn sm" data-acao="cron-ia" title="Refinar com IA: abre o Editar com IA no cronograma com o pedido de refinar as durações pronto — você confere cada mudança antes de aplicar">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + (c ? ' IA' : ' Refinar com IA') + '</button>' +
        (c ? '</div>' : '') +
        '</div></div>';
    },
    /* ⚠ FERIADOS LOCAIS NO CARTÃO COMPACTO: um botão com a CONTAGEM que abre
       as datas UMA POR LINHA (14/09/2026). Roteiro do defeito: o campo tinha
       108 px e 15 px de letra; o valor da obra de demonstração, com 4 datas,
       tem 543 px — a tela mostrava "2026-10-11;" e a pessoa não tinha como
       conferir o que digitou (o `title` explicava o formato, não o valor).
       É um `<details>`: a MESMA `#cron-feriados-extras` fica no DOM fechada, e
       o [Recalcular] a lê como sempre (`App._cronDoForm` já separa por `;`, `,`
       e quebra de linha). Nenhuma fiação nova, nada gravado sem Recalcular.
       O cartão cabe numa linha a 1366 por causa disto — é o espaço que paga a
       2ª linha da barra do Cronograma (decisão D1). */
    _cronFeriadosLocais: function (p) {
      var datas = ((p.feriadosExtras || []).map(function (x) { return (x && x.data) ? x.data : x; })).filter(function (x) { return x; });
      var n = datas.length;
      var rot = n ? n + (n === 1 ? ' data' : ' datas') : 'Incluir';
      return '<div class="field" style="margin:0"><label class="cx-lb">Feriados locais</label>' +
        '<details class="cx-fer"><summary class="btn sm" title="' + (n ? Util.esc(datas.join(" · ")) + ' — clique para conferir ou editar' : 'Incluir feriados municipais/estaduais e paradas da empresa') + '">' + rot + '</summary>' +
        '<div class="cx-fer-quadro">' +
          '<textarea id="cron-feriados-extras" rows="6" spellcheck="false" placeholder="2026-06-24' + String.fromCharCode(10) + '2026-08-15">' + Util.esc(datas.join(String.fromCharCode(10))) + '</textarea>' +
          '<p class="cx-fer-dica">Uma data por linha, em AAAA-MM-DD: feriado municipal, estadual ou parada da empresa — o app não adivinha o feriado da sua cidade. Vale depois de <b>Recalcular</b>.</p>' +
        '</div></details></div>';
    },
    /* A aba por ETAPA de antes do cronograma executivo — a reserva de
       renderCronograma (ver o comentário lá). */
    _renderCronogramaEtapa: function (orc) {
      var r = Cronograma.estimar(orc);
      var iaM = (orc.cronograma && orc.cronograma.iaMotivos) || {};
      /* ⚠ O MOTIVO DA IA PASSA PELO `CronoPlan.textoIA` (planejador 2A, O31).
         Esta é a tabela de RESERVA (sem o CronoExecUI), e ela também é lida
         pelo cliente quando o cache não trouxe o arquivo novo. Com a porta (1)
         do teto de 60 KB, `iaMotivos[id]` guarda só a MARCA ("motivo não
         guardado (limite do plano)") e o texto mora no orçamento de origem:
         lido cru, o aviso da marca apareceria como se fosse a justificativa.
         Aqui não há plano (é a aba do orçamento), então o texto de origem é o
         do próprio cronograma — mas a marca continua tendo de ser filtrada.
         Sem o módulo, cai na leitura de sempre. */
      var _CP2A = (typeof CronoPlan !== "undefined") ? CronoPlan : (typeof window !== "undefined" ? window.CronoPlan : null);
      function motivoIA2A(id) {
        if (_CP2A && typeof _CP2A.textoIA === "function" && orc.cronograma) {
          var res = null;
          try { res = _CP2A.textoIA(orc.cronograma, orc.cronograma, "etapa", id); } catch (e2a) { res = null; }
          return (res && res.texto) ? res.texto : "";
        }
        return iaM[id] ? String(iaM[id]) : "";
      }
      var html = this._cronCartao(r, false, { temOpcional: this._temEtapaOpcional(orc) });
      var nCrit = (r.caminhoCritico || []).length;
      html += '<div class="flex" style="gap:18px;margin-bottom:8px;align-items:baseline;flex-wrap:wrap"><b style="font-size:16px">⏱ ' + r.totalDias + ' dias úteis (~' + r.totalSemanas + ' semanas)</b>' +
        '<span class="muted">' + r.dataInicio.toLocaleDateString("pt-BR") + ' → ' + r.dataFim.toLocaleDateString("pt-BR") + '</span>' +
        '<span class="pill" style="background:#b91c1c14;color:var(--graf-alerta,#b91c1c);font-weight:600" title="Etapas sem folga: atrasar qualquer uma delas atrasa a entrega da obra.">caminho crítico: ' + nCrit + ' de ' + r.etapas.length + ' etapa' + (r.etapas.length === 1 ? '' : 's') + '</span>' +
        (r.temCiclo ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700" title="Uma etapa depende de outra que, por sua vez, depende dela. O elo que fecha o laço foi ignorado no cálculo.">dependência circular — elo ignorado; revise a coluna “Depende de”</span>' : '') +
        this._pillFeriados(r) +
        '<span class="muted" style="font-size:12px">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' estimado pelo agente · edite duração e dependências na tabela</span></div>';
      html += this._gantt(r);
      /* "Depende de" fala em Nº DA LINHA (1, 2, 3…), como o MS Project — o
         código da etapa pode ser "01.02" ou vazio, e ninguém digita id. O
         placeholder mostra o padrão em vigor (a linha anterior). */
      var numPorId = {}; r.etapas.forEach(function (e, i) { numPorId[e.id] = i + 1; });
      html += '<table class="tbl" style="margin-top:12px"><thead><tr><th>Etapa</th><th>Categoria (agente)</th><th class="num">Eq-dias</th><th class="num" title="Dias úteis. 0 = marco (entrega, vistoria, liberação): sem barra, um losango no Gantt.">Duração (d)</th>' +
        '<th class="num" title="Nº das etapas que precisam terminar antes desta (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = 7 dias úteis depois da 1ª; 1-3 = começa 3 dias antes de a 1ª acabar.">Depende de</th>' +
        '<th class="num" title="Quanto a etapa pode atrasar sem mudar a entrega. Folga zero = caminho crítico.">Folga</th><th>Início</th><th>Fim</th></tr></thead><tbody>';
      r.etapas.forEach(function (e, i) {
        var c = Cronograma.cat(e.categoria);
        /* O CAMPO mostra só o que foi DIGITADO; a rede efetiva vai no tooltip
           da barra e nos documentos. Preenchê-lo com a cascata padrão ("1", "2",
           "3"…) apaga a distinção entre o que a pessoa escolheu e o que o
           sistema assumiu — some o placeholder que ensina o padrão, e a tabela
           inteira passa a parecer customizada. Elo para etapa apagada já caiu
           no motor, então o texto vem do resultado, não do que está gravado. */
        /* ⚠ com a T que segura a etapa (Cronograma.textoDependeDe): o texto
           que a pessoa corrige e devolve precisa ter a T, senão o caminho
           único da digitação a solta calada */
        var valPred = (typeof Cronograma.textoDependeDe === "function") ? Cronograma.textoDependeDe(e, numPorId) : (e.predsExplicito ? Cronograma.predsTexto(e, numPorId) : "");
        html += '<tr><td>' + Util.esc(e.codigo) + ' ' + Util.esc(e.nome) + (e.marco ? ' <span class="pill" style="background:#0f172a14;color:#0f172a;font-weight:700;font-size:11px" title="Marco: evento sem duração (entrega, vistoria, liberação).">◆ marco</span>' : '') + '</td>' +
          '<td><span class="pill" style="background:' + c.cor + '22;color:' + c.cor + '">' + Util.esc(c.nome) + '</span></td>' +
          '<td class="num">' + e.equipeDias + '</td>' +
          /* ⚠ esc no id: vem também de pacote, backup e sincronização — um id com
             aspas fechava o atributo e injetava evento (revisão da Fase 2) */
          '<td class="num"><input class="cell" type="number" min="0" data-cron-dur="' + Util.esc(e.id) + '" value="' + e.duracao + '" title="Dias úteis · 0 = marco" style="width:60px;text-align:right' + (e.editado || e.marco ? ';border-color:var(--azul,#2563eb)' : '') + '">' + (motivoIA2A(e.id) ? ' <span title="🤖 IA: ' + Util.esc(motivoIA2A(e.id)) + '" style="cursor:help">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + '</span>' : '') + '</td>' +
          '<td class="num"><input class="cell" type="text" data-cron-pred="' + Util.esc(e.id) + '" value="' + Util.esc(valPred) + '" placeholder="' + (i > 0 ? i : '—') + '" title="Nº das etapas que precisam terminar antes (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = espera 7 dias úteis; 1-3 = começa 3 dias antes." style="width:72px;text-align:right' + (e.predsExplicito ? ';border-color:var(--aco,#0d6ebd)' : '') + '"></td>' +
          '<td class="num">' + (e.critico ? '<span class="pill" style="background:#b91c1c14;color:var(--graf-alerta,#b91c1c);font-weight:700" title="Sem folga: atrasar esta etapa atrasa a obra inteira.">crítica</span>' : '+' + e.folga + ' d') + '</td>' +
          '<td>' + e.dataInicio.toLocaleDateString("pt-BR") + '</td><td>' + e.dataFim.toLocaleDateString("pt-BR") + '</td></tr>';
      });
      html += '</tbody></table>';
      html += '<div class="muted" style="font-size:11px;margin-top:6px"><b>Depende de:</b> nº das etapas que precisam terminar antes (ex.: <code>1,3</code>). Vazio = a etapa anterior · <code>0</code> = começa no início da obra · <code>1+7</code> = espera 7 dias úteis depois da 1ª (cura, secagem) · <code>1-3</code> = começa 3 dias antes de a 1ª acabar · sem lag, vale a sobreposição do paralelismo. <b>Duração 0</b> = marco (◆). <b>Folga:</b> quanto a etapa pode atrasar sem mudar a entrega — folga zero é o caminho crítico.</div>';
      html += '<div class="flex" style="gap:8px;margin-top:10px;flex-wrap:wrap">' +
        '<button class="btn sm" data-acao="cron-pdf" title="Abre o cronograma pronto para imprimir ou salvar em PDF (A4 paisagem)">' + (typeof Icones !== 'undefined' ? Icones.get('imprimir', 15) : '') + ' Imprimir / PDF</button>' +
        '<button class="btn sm" data-acao="cron-msproject" title="Exporta as etapas, durações e dependências para o MS Project (XML). Abre também no Project Libre e no GanttProject.">' + (typeof Icones !== 'undefined' ? Icones.get('exportar', 15) : '') + ' MS Project (XML)</button>' +
        '<span class="muted" style="font-size:11.5px;align-self:center">A planilha Excel do orçamento leva este cronograma com fórmulas vivas (aba Gantt).</span></div>';
      return html;
    },

    // ----- Aba Execução (agente de canteiro: equipe/prazo/custo × orçamento) -----
    renderExecucao: function (orc) {
      if (typeof Execucao === "undefined") return MOD().vazio({ icone: "execucao", titulo: "Agente de execução indisponível" });
      if (!(orc.etapas || []).length) return MOD().vazio({ icone: "execucao", titulo: "Sem itens para o agente", texto: "Adicione etapas e itens para o agente dimensionar equipe, prazo e custo." });
      // RBAC: só usa as diárias REAIS do RH se o usuário tem o módulo 'colaboradores'
      // (senão vazaria salário via a aba de orçamento). Sem acesso -> cai no fallback SINAPI.
      var podeRH = (typeof Auth === "undefined" || !Auth.podeModulo) ? true : Auth.podeModulo("colaboradores");
      var colab = [];
      if (podeRH) { try { colab = Store.listar(Auth.empresaId(), "colaboradores") || []; } catch (e) {} }
      var sim = Execucao.simular(orc, { colaboradores: colab });
      var p = sim.params;
      function d10(v) { try { var x = new Date(v); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); } catch (e) { return ""; } }
      function moeda(v) { return Util.fmtMoeda(Math.round(v || 0)); }
      /* ⚠ A 1ª PALAVRA SÓ BASTA QUANDO NINGUÉM MAIS A TEM. MEDIDO na obra de
         demonstração: "Operador" aparecia 5 vezes (escavadeira, betoneira,
         guincho, guindaste, máquinas), "Ajudante" 3 e "Auxiliar" 2 — a equipe
         lia como postos repetidos, e o revisor contou 23 "postos" iguais.
         Palavra repetida entre as profissões da obra mostra o nome inteiro. */
      var nPrimeira = {};
      (function () {
        var vistos = {};
        function marca(pf) { if (vistos[pf]) return; vistos[pf] = 1; var w = String(pf).split(" ")[0]; nPrimeira[w] = (nPrimeira[w] || 0) + 1; }
        for (var kp in sim.equipePico) marca(kp);
        sim.etapas.forEach(function (et) { for (var kq in et.prof) marca(kq); });
      })();
      function curto(prof) {
        var s = String(prof), w = s.split(" ")[0];
        var t = (nPrimeira[w] > 1 ? s : w).toLowerCase();
        return t.charAt(0).toUpperCase() + t.slice(1);
      }
      var COR = { dentro: "#16a34a", acima: "#dc2626", abaixo: "#2563eb", "sem-base": "#64748b" };
      var ROT = { dentro: "DENTRO DO ORÇADO", acima: "ACIMA DO ORÇADO", abaixo: "ABAIXO DO ORÇADO", "sem-base": "SEM BASE P/ RECONCILIAR" };
      var cor = COR[sim.status] || "#64748b";

      /* PADRÃO DE TELA (08/10/2026): os cartões soltos desta aba viraram as
         seções do kit — parâmetros, o resultado do agente, a equipe e a
         tabela por etapa —, os ícones-emoji saíram e o rodapé explicativo
         virou a linha de contexto da tabela. Os textos que as suítes leem
         (test-execucao-render, test-execucao-propria) ficaram. */
      var M = MOD(), html = "", res = "";
      // form de parâmetros
      var form = '<div class="flex" style="flex-wrap:wrap;gap:12px;align-items:flex-end">' +
        '<div class="field" style="margin:0"><label>Início da obra</label><input id="exec-inicio" type="date" value="' + d10(sim.dataInicio) + '"></div>' +
        '<div class="field" style="margin:0"><label>Entrega desejada</label><input id="exec-entrega" type="date" value="' + (p.dataEntrega || "") + '"></div>' +
        '<div class="field" style="margin:0"><label>Jornada (h/dia)</label><input id="exec-jornada" type="number" min="1" max="12" value="' + p.jornadaH + '" style="width:80px"></div>' +
        /* ⚠ só 5, 6 ou 7 — a mesma régua do cartão do Cronograma (App.execRecalc recusa o resto) */
        '<div class="field" style="margin:0"><label>Dias úteis/sem.</label><input id="exec-dias" type="number" min="5" max="7" step="1" value="' + p.diasUteisSemana + '" style="width:80px" title="Dias úteis por semana: 5 (folga sábado e domingo), 6 (folga só domingo) ou 7 (sem folga). Se a obra para mais dias, use 5 e lance os dias parados em Feriados locais, na aba Cronograma."></div>' +
        '<div class="field" style="margin:0"><label title="Onera a diária de colaboradores CLT p/ comparar com o SINAPI (que já vem onerado). Diarista/autônomo/PJ entram cheios.">Encargos CLT (%)</label><input id="exec-encargos" type="number" min="0" max="150" value="' + (p.encargosPct || 0) + '" style="width:90px"></div>' +
        '<button class="btn sm primary" data-acao="exec-recalc">' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Recalcular</button>' +
        '<button class="btn sm" data-acao="exec-cronograma" title="Usar estas durações no Cronograma">' + Icones.get("cronograma") + 'Enviar ao cronograma</button>' +
        '</div>' +
        '<div class="muted" style="font-size:var(--t-micro);margin-top:8px">Produtividade = coeficientes de mão-de-obra do SINAPI (horas-homem). Custo/dia = diária dos seus colaboradores (RH); onde não há colaborador da profissão, usa a <b>referência SINAPI</b>.' +
        (colab.length ? '' : ' <b>Cadastre colaboradores em RH</b> para usar suas diárias reais — por ora tudo está na referência SINAPI.') + '</div>';
      html += M.secao({ titulo: "Parâmetros da execução", corpoHtml: form });

      var semBase = sim.semBaseMO;

      // headline + semáforo (sem prazo/equipe FANTASMA quando a base não tem MO)
      res += '<div class="flex" style="gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:10px">';
      if (semBase) {
        res += '<b style="font-size:var(--t-med);color:var(--amarelo)">prazo/equipe não estimáveis</b>';
      } else {
        var parcial = sim.nEtapasSemBase > 0; // prazo cobre só as etapas estimáveis; as estaduais ficam de fora
        res += '<b style="font-size:var(--t-med)">' + sim.prazoDias + ' dias úteis (~' + sim.prazoSemanas + ' semanas)' + (parcial ? ' <span style="color:var(--amarelo)">*parcial</span>' : '') + '</b>' +
          (sim.dataFim ? '<span class="muted">' + sim.dataInicio.toLocaleDateString("pt-BR") + ' → ' + sim.dataFim.toLocaleDateString("pt-BR") + (parcial ? ' (só etapas estimáveis)' : '') + '</span>' : '') +
          /* a premissa no próprio número: sem entrega, é 1 pessoa por profissão (ver `recados` do motor) */
          (sim.modo === "equipe" ? '<span class="pill" style="background:#64748b18;color:var(--texto-fraco,#475569);font-weight:600" title="Sem “Entrega desejada”, o agente põe 1 pessoa de cada profissão em cada etapa, com as etapas em fila. Preencha a entrega para ele dimensionar a equipe.">com a equipe mínima (1 por profissão)</span>' : '') +
          (sim.metaAtingida === false ? '<span class="pill" style="background:#dc262622;color:#dc2626;font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' não bate a entrega pedida</span>' : '') +
          (parcial ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' prazo parcial — ' + sim.nEtapasSemBase + ' etapa(s) sem base de MO fora da conta</span>' : '');
      }
      res += '<span class="pill" style="background:' + cor + '22;color:' + cor + ';font-weight:700">' + (ROT[sim.status] || sim.status) + (sim.reconConfiavel ? ' · ' + (sim.desvioPct >= 0 ? "+" : "") + sim.desvioPct.toFixed(1) + '%' : '') + '</span>';
      if (!semBase) res += '<span class="muted" style="font-size:var(--t-micro)' + (sim.coberturaBaixa ? ';color:var(--amarelo);font-weight:600' : '') + '">' + sim.cobertura.pct + '% dos itens (com qtd) têm produtividade SINAPI' + (sim.coberturaBaixa ? ' — reconciliação parcial' : '') + '</span>';
      res += '</div>';

      // aviso forte quando é 100% base estadual/própria sem custo de MO
      if (semBase) {
        res += '<div style="margin:0 0 12px;padding:10px 14px;border-left:4px solid var(--amarelo);background:var(--surface-2);border-radius:var(--raio)"><b style="color:var(--amarelo)">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Orçamento de base estadual/própria sem custo de mão-de-obra.</b><div class="muted" style="font-size:12px;margin-top:4px">O agente precisa de composições SINAPI (horas-homem) — ou da produtividade informada — para dimensionar equipe, prazo e custo. Os números abaixo NÃO são uma estimativa de obra.</div></div>';
      } else {
        // reconciliação — SÓ sobre a porção com DIÁRIA REAL (real × orçado-SINAPI da mesma profissão)
        res += '<div style="margin:0 0 12px;padding:12px 14px;border-left:4px solid ' + cor + ';background:var(--surface-2);border-radius:var(--raio)">';
        if (sim.reconConfiavel) {
          res += '<div class="flex" style="gap:24px;flex-wrap:wrap;align-items:baseline">' +
            '<div><div class="muted" style="font-size:12px" title="MO orçada (SINAPI) das profissões que têm diária cadastrada no RH">MO orçada (porção reconciliável)</div><b style="font-size:18px">' + moeda(sim.orcadoMOReal) + '</b></div>' +
            '<div style="font-size:20px;color:var(--aco,#64748b)">→</div>' +
            '<div><div class="muted" style="font-size:12px">MO simulada (diárias reais do RH)</div><b style="font-size:18px;color:' + cor + '">' + moeda(sim.custoMOReal) + '</b></div>' +
            '<div><div class="muted" style="font-size:12px">Diferença</div><b style="font-size:16px;color:' + cor + '">' + (sim.desvio >= 0 ? "+" : "") + moeda(sim.desvio) + ' (' + (sim.desvioPct >= 0 ? "+" : "") + sim.desvioPct.toFixed(1) + '%)</b></div>' +
            '</div>' +
            (sim.coberturaBaixa ? '<div class="pill" style="display:inline-block;margin-top:8px;background:#f59e0b22;color:#b45309;font-weight:600;font-size:11px">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Cobre só ' + Math.round(sim.reconCobPct) + '% do custo de MO-SINAPI — só as profissões com diária real cadastrada</div>' : '');
        } else {
          res += '<div style="font-size:13px">' + (sim.orcadoMOExato > 0 ? 'Há itens SINAPI, mas nenhuma <b>diária real</b> no RH que case as profissões — comparar SINAPI × SINAPI daria sempre 0%. Cadastre sua equipe em RH para reconciliar custo real × orçado.' : 'Nenhum item com composição SINAPI para reconciliar o custo de MO — a base é própria/estadual.') + '</div>';
        }
        res += '<div class="muted" style="font-size:11px;margin-top:8px">Custo total de MO simulado (obra inteira): <b>' + moeda(sim.custoMOSimulado) + '</b> · MO total orçada: ' + moeda(sim.orcadoMO) +
          /* de onde veio parte do número: a base desses itens não separa MO (ver Execucao._moUnit) */
          (sim.orcadoMODerivado > 0 ? ' (' + moeda(sim.orcadoMODerivado) + ' pela proporção de mão de obra da composição, em ' + sim.nItensMODerivado + ' item(ns) cuja base não separa MO)' : '') +
          (sim.orcadoMOExato ? ' · com produtividade SINAPI: ' + moeda(sim.orcadoMOExato) : '') + '.</div>';
        res += '</div>';
      }

      // observações do agente (sempre)
      res += '<ul style="margin:0;padding-left:18px;font-size:var(--t-peq);line-height:1.6">';
      // `recados` é a chave nova do motor (a premissa da equipe mínima e as opcionais fora); some quando o motor é antigo
      (Array.isArray(sim.recados) ? sim.recados : []).forEach(function (s) { res += '<li>' + Util.esc(s) + '</li>'; });
      sim.sugestoes.forEach(function (s) { res += '<li>' + Util.esc(s) + '</li>'; });
      res += '</ul>';
      html += M.secao({ titulo: "Prazo, equipe e custo de mão de obra", corpoHtml: res });

      /* ⚠ PICO SIMULTÂNEO × MAIOR EQUIPE DE CADA PROFISSÃO. O título dizia
         "máximo simultâneo no canteiro" sobre a lista `equipePico`, que é o
         maior número de cada profissão em ALGUMA etapa — 23 pessoas que nunca
         estiveram juntas na obra de demonstração. O simultâneo vem do motor
         (`picoSimultaneo`); a lista ganha o rótulo do que ela é. */
      var picoKeys = Object.keys(sim.equipePico);
      if (picoKeys.length) {
        var ps = sim.picoSimultaneo;
        var eqH = "", eqTit = "Equipe ao longo da obra", eqSub = "";
        if (ps && ps.pessoas > 0) {
          eqTit = 'Pico simultâneo no canteiro: ' + ps.pessoas + ' pessoa(s)' + (ps.data ? ' a partir de ' + ps.data.toLocaleDateString("pt-BR") : '');
          eqSub = 'Etapas ao mesmo tempo nesse dia: ' + ps.etapas.join(" + ") + '. ' + (sim.modo === "prazo" ? 'Com a equipe dimensionada para a entrega pedida.' : 'Com a equipe mínima deste prazo (1 pessoa por profissão).');
        }
        eqH += '<h3 style="margin:0 0 8px;font-size:var(--t-peq)">Maior equipe de cada profissão ao longo da obra <span class="muted" style="font-weight:400">(não ficam todas ao mesmo tempo)</span></h3><div class="flex" style="gap:8px;flex-wrap:wrap">';
        picoKeys.sort(function (a, b) { return sim.equipePico[b] - sim.equipePico[a]; }).forEach(function (pf) {
          var estim = pf.indexOf("estimada") >= 0;
          var lbl = estim ? (sim.equipePico[pf] + '× equipe geral (est.)') : (sim.equipePico[pf] + '× ' + curto(pf));
          var bg = estim ? '#f59e0b18' : '#0f274012', bd = estim ? '#f59e0b55' : 'var(--linha,#e2e8f0)';
          eqH += '<span class="pill" title="' + (estim ? 'itens sem código SINAPI — equipe geral estimada pela MO do orçamento' : Util.esc(pf)) + '" style="background:' + bg + ';border:1px solid ' + bd + ';font-weight:600">' + Util.esc(lbl) + '</span>';
        });
        eqH += '</div>';
        html += M.secao({ titulo: eqTit, sub: eqSub, corpoHtml: eqH });
      }

      // tabela por etapa
      var tb = '<table class="tbl"><thead><tr><th>Etapa</th><th class="num">Duração</th><th>Equipe por profissão</th><th class="num">Custo MO</th></tr></thead><tbody>';
      sim.etapas.forEach(function (et) {
        if (!et.temBaseMO) {
          tb += '<tr><td><b>' + Util.esc(et.nome) + '</b></td><td class="num muted">—</td>' +
            '<td><span class="pill" style="background:#f59e0b22;color:#b45309;font-size:11px" title="base estadual/própria sem custo de MO — sem coeficiente p/ dimensionar equipe/prazo">não estimável (base sem MO)</span></td>' +
            '<td class="num muted">—</td></tr>';
          return;
        }
        var chips = Object.keys(et.prof).map(function (pf) {
          var s = et.prof[pf], ref = s.fonteCusto !== "real";
          return '<span class="pill" title="' + Util.esc(pf) + ' · R$' + Math.round(s.custoDia) + '/dia ' + (ref ? '(ref. SINAPI)' : '(diária real)') + '" style="background:' + (ref ? '#94a3b822' : '#16a34a1a') + ';color:' + (ref ? '#64748b' : '#16a34a') + ';font-size:11px">' + s.equipe + '× ' + Util.esc(curto(pf)) + '</span>';
        }).join(" ");
        if (et.homensDiaEstim > 0) chips += ' <span class="pill" style="background:#f59e0b22;color:#b45309;font-size:11px" title="itens sem código SINAPI mas com custoMO — equipe/produtividade estimada pela MO do orçamento">~' + (et.equipeEstim || 1) + '× equipe geral (est.)</span>';
        tb += '<tr><td><b>' + Util.esc(et.nome) + '</b>' + (et.dataInicio ? '<br><span class="muted" style="font-size:11px">' + et.dataInicio.toLocaleDateString("pt-BR") + ' → ' + et.dataFim.toLocaleDateString("pt-BR") + '</span>' : '') +
          (et.foraDoPrazo ? '<br><span class="pill" style="background:#64748b18;color:#475569;font-size:11px" title="Etapa opcional: o Cronograma está com “contar opcionais no prazo” desligado, então ela não entra na data de entrega. A duração e a equipe ao lado são o que ela pede se for contratada.">opcional · fora do prazo</span>' : '') + '</td>' +
          '<td class="num">' + et.duracao + ' d</td>' +
          '<td>' + (chips || '<span class="muted">—</span>') + '</td>' +
          '<td class="num">' + moeda(et.custoMO) + '</td></tr>';
      });
      tb += '<tr style="font-weight:700;border-top:2px solid var(--linha,#e2e8f0)"><td>Total</td><td class="num">' + (semBase ? '—' : sim.prazoDias + ' d') + '</td><td></td><td class="num">' + moeda(sim.custoMOSimulado) + '</td></tr>';
      tb += '</tbody></table>';
      /* o rodapé explicativo virou a linha de contexto da seção (roteiro §5) */
      html += M.secao({ titulo: "Por etapa", corpoHtml: tb,
        sub: 'O custo de MO é pelo conteúdo de trabalho (equipe eficientemente dimensionada). A hora do SINAPI já vem com encargos sociais/complementares; por isso, ao comparar, as diárias de CLT são oneradas em ' + (p.encargosPct || 0) + '% (campo acima — mesmo % da Folha de pagamento) e as de diarista/autônomo/PJ entram cheias. A reconciliação vale só sobre as profissões com diária real cadastrada no RH — se a cobertura for baixa, o veredito é parcial. Itens de base estadual sem custo de MO aparecem como “não estimável”.' });
      return html;
    },

    renderParedeCebola: function (orc) {
      /* PADRÃO DE TELA (08/10/2026): os dois cartões viraram seções do kit
         (a parede → o resultado), o texto de apresentação virou a linha de
         contexto e o emoji da cebola saiu dos botões e do título */
      var M = MOD();
      if (typeof ParedeCebola === "undefined") return M.vazio({ icone: "paredecebola", titulo: "Parede-Cebola indisponível" });
      // preview TRANSIENTE (não polui o orçamento salvo/sincronizado): vive em App._pcPreview
      var pc = (typeof App !== "undefined" && App._pcPreview && App._pcPreview.orcId === orc.id) ? App._pcPreview : {};
      var esc = Util.esc, inp = pc.inputs || {};
      var receitas = ParedeCebola.receitas();
      function selReceita() {
        return receitas.map(function (r) { return '<option value="' + r.id + '"' + (inp.receita === r.id ? " selected" : "") + '>' + esc(r.rotulo) + '</option>'; }).join("");
      }
      var form = '<div class="flex" style="flex-wrap:wrap;gap:10px;align-items:flex-end">' +
        '<div class="field" style="margin:0"><label>Nome</label><input id="pc-nome" value="' + esc(inp.nome || "") + '" placeholder="Parede sala" style="width:150px"></div>' +
        '<div class="field" style="margin:0"><label>Área (m²)</label><input id="pc-area" type="number" min="0" step="0.01" value="' + (inp.area != null ? inp.area : "") + '" placeholder="ou C×A →" style="width:100px"></div>' +
        '<div class="field" style="margin:0"><label>Comprim. (m)</label><input id="pc-comp" type="number" min="0" step="0.01" value="' + (inp.comprimento != null ? inp.comprimento : "") + '" style="width:90px"></div>' +
        '<div class="field" style="margin:0"><label>Altura (m)</label><input id="pc-alt" type="number" min="0" step="0.01" value="' + (inp.altura != null ? inp.altura : "") + '" style="width:80px"></div>' +
        '<div class="field" style="margin:0"><label title="Portas/janelas em m² a abater">Vãos (m²)</label><input id="pc-vaos" type="number" min="0" step="0.01" value="' + (inp.descontos != null ? inp.descontos : "") + '" style="width:80px"></div>' +
        '<div class="field" style="margin:0"><label>Faces</label><select id="pc-faces"><option value="2"' + (inp.faces == 1 ? "" : " selected") + '>2 faces</option><option value="1"' + (inp.faces == 1 ? " selected" : "") + '>1 face</option></select></div>' +
        '<div class="field" style="margin:0"><label>Receita (tipo de parede)</label><select id="pc-receita">' + selReceita() + '</select></div>' +
        '<div class="field" style="margin:0"><label style="white-space:nowrap"><input id="pc-alv" type="checkbox"' + (inp.incluiAlvenaria === false ? "" : " checked") + '> incluir alvenaria</label></div>' +
        '<button class="btn sm acao-forte" data-acao="parede-explodir">Explodir em camadas</button>' +
        '</div>';
      var html = M.secao({ titulo: "Parede-Cebola — do 2D à obra real",
        sub: "Uma parede é UMA linha, mas na obra ela é um empilhamento: bloco → chapisco → reboco → massa → pintura. Informe a parede e o sistema explode nas camadas de serviço, casando cada uma num código SINAPI real (nunca inventa — sem match vira “pendente”). Você revisa e joga no orçamento.",
        corpoHtml: form });

      if (pc.resultado) {
        var r = pc.resultado, badge = { ok: ["#16a34a", "casou"], revisar: ["#b45309", "revisar unidade"], pendente: ["#dc2626", "sem código"] };
        var rh = '<div class="flex" style="gap:18px;flex-wrap:wrap;align-items:baseline">' +
          '<span class="muted" style="font-size:12px">' + r.parede.areaLiquida + ' m² líquidos' + (r.parede.descontos ? ' (' + r.parede.areaBruta + ' − ' + r.parede.descontos + ' de vãos)' : '') + ' · ' + r.parede.faces + ' face(s) · ' + esc(r.receita.rotulo) + '</span>' +
          '<span class="pill" style="background:#16a34a22;color:#16a34a;font-weight:700">' + r.nOk + ' casaram</span>' +
          (r.nRevisar ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700">' + r.nRevisar + ' p/ revisar</span>' : '') +
          (r.nPendentes ? '<span class="pill" style="background:#dc262622;color:#dc2626;font-weight:700">' + r.nPendentes + ' sem código</span>' : '') +
          '</div>';
        rh += '<table class="tbl" style="margin-top:10px;font-size:13px"><thead><tr><th>#</th><th>Camada</th><th style="text-align:right">Qtd</th><th>Un</th><th>Código casado (base)</th><th>Confiança</th><th></th></tr></thead><tbody>';
        r.camadas.forEach(function (c) {
          var cand = (c.escolhido >= 0 && c.candidatos[c.escolhido]) ? c.candidatos[c.escolhido] : null;
          var b = badge[c.status] || badge.pendente;
          var codCel;
          if (c.candidatos && c.candidatos.length) {
            codCel = '<select data-pc-cand="' + c.seq + '" style="max-width:340px">' + c.candidatos.map(function (k, i) {
              /* ⚠ a FONTE na cara. A coluna dizia "Código SINAPI casado" e a
                 opção não mostrava banco nenhum — item de SICRO ou SETOP era
                 lançado com o usuário lendo "SINAPI". k.fonte já existe desde
                 sempre (paredecebola.js) e era jogado fora. Agora que a
                 denylist age aqui, ver a origem deixou de ser cosmético: é
                 como o usuário percebe que o filtro agiu (ou não). */
              return '<option value="' + i + '"' + (i === c.escolhido ? " selected" : "") + '>' + esc("[" + (k.fonte || "SINAPI") + "] " + (k.item.codigo || "—") + " · " + (k.item.descricao || "").slice(0, 60)) + " [" + (k.item.unidade || "?") + "]</option>";
            }).join("") + '</select>' + (c.unidadeDivergente ? ' <span class="muted" style="color:#b45309;font-size:11px">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' unidade ' + esc(cand ? cand.item.unidade : "") + ' ≠ ' + c.unidade + '</span>' : "");
          } else {
            codCel = '<span class="muted" style="color:#dc2626">nenhum código casou — ajuste o termo ou lance manualmente</span>';
          }
          rh += '<tr><td>' + c.seq + '</td><td>' + esc(c.camada) + (c.base ? ' <span class="muted" style="font-size:10px">(núcleo)</span>' : '') + '</td>' +
            '<td style="text-align:right">' + c.quantidade + '</td><td>' + c.unidade + '</td>' +
            '<td>' + codCel + '</td>' +
            '<td>' + (cand ? Math.round(c.confianca) + '%' : '—') + '</td>' +
            '<td><span class="pill" style="background:' + b[0] + '22;color:' + b[0] + ';font-size:11px;font-weight:700">' + b[1] + '</span></td></tr>';
        });
        rh += '</tbody></table>';
        var etapas = (orc.etapas || []);
        var selEt = '<select id="pc-etapa"><option value="__nova__">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Nova etapa: Parede — ' + esc(r.parede.nome) + '</option>' +
          etapas.map(function (e) { return '<option value="' + e.id + '">' + esc((e.codigo ? e.codigo + " " : "") + e.nome) + '</option>'; }).join("") + '</select>';
        var aplicaveis = r.nOk + (r.nRevisar ? 0 : 0);
        rh += '<div class="flex" style="gap:10px;align-items:flex-end;margin-top:12px;flex-wrap:wrap">' +
          '<div class="field" style="margin:0"><label>Adicionar em</label>' + selEt + '</div>' +
          '<button class="btn sm acao-forte" data-acao="parede-aplicar" title="Só as camadas com código casado (OK) entram. Pendentes e as de unidade divergente ficam de fora.">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Adicionar ' + r.nOk + ' camada(s) ao orçamento</button>' +
          (r.nRevisar || r.nPendentes ? '<span class="muted" style="font-size:11px">' + (r.nRevisar ? r.nRevisar + ' de unidade divergente' : "") + (r.nRevisar && r.nPendentes ? " e " : "") + (r.nPendentes ? r.nPendentes + ' sem código' : "") + ' NÃO entram — resolva antes.</span>' : "") +
          '</div>';
        rh += '<div class="muted" style="font-size:var(--t-micro);margin-top:8px">Cada camada vira um <b>item normal do orçamento</b> (código SINAPI + qtd) — então o Agente de Execução (aba Execução) dimensiona equipe, prazo e custo dessas camadas automaticamente.</div>';
        html += M.secao({ titulo: r.parede.nome || "Parede", corpoHtml: rh });
      }
      return html;
    },

    /* Gantt em SVG: barras por etapa, folga tracejada, setas de dependência,
       caminho crítico em vermelho e a linha de hoje.
       ⚠ É PAPEL BRANCO de propósito (fundo #fff cravado, como os outros
       gráficos deste arquivo): as cores das categorias (Cronograma.CATS) foram
       calibradas para fundo claro, e token de tema aqui trocaria a tinta do
       texto para a do tema escuro SOBRE o papel branco — ilegível. O antigo
       `var(--card,#fff)` já caía sempre no #fff, porque --card não existe. */
    /* opts.limpo = versão para o CLIENTE (proposta comercial): só as barras, a
       grade de semanas e os marcos. Some o que é linguagem de planejamento —
       folga, setas de precedência, contorno do caminho crítico e a linha de
       hoje. Não é enfeite: "folga de 3 dias" impressa na proposta é um convite
       a negociar prazo em cima de uma reserva que existe para absorver chuva,
       e a legenda de caminho crítico só faz sentido para quem gerencia a obra.
       O engenheiro continua vendo tudo na aba e no PDF do cronograma. */
    _gantt: function (r, opts) {
      var limpo = !!(opts && opts.limpo);
      var dias = r.totalDias || 1, W = 880, labelW = 184, rowH = 30, top = 22;
      var plotW = W - labelW - 14, h = top + r.etapas.length * rowH + 12, dpw = r.params.diasUteisSemana || 5;
      var CRIT = "#b91c1c", CINZA = "#94a3b8", HOJE = "#b45309";
      var X = function (d) { return labelW + Math.min(1, d / dias) * plotW; };
      var yBar = function (i) { return top + i * rowH + 5; };
      var yc = function (i) { return yBar(i) + 9; };
      var idx = {}, numPorId = {}; r.etapas.forEach(function (e, i) { idx[e.id] = i; numPorId[e.id] = i + 1; });
      var svg = '<svg class="gantt" viewBox="0 0 ' + W + ' ' + h + '" style="width:100%;max-width:100%;background:#fff;border:1px solid var(--linha,#e2e8f0);border-radius:8px;font-family:inherit">';
      /* grade semanal com PASSO. Obra de 94 semanas desenhava 94 linhas e 94
         rótulos em 700 px: o topo virava um borrão de "S1S2S3…" ilegível e a
         grade escondia as barras (visto na foto da proposta). O passo mantém no
         máximo ~26 marcas, que é o que cabe com folga. */
      var passoS = Math.max(1, Math.ceil((r.totalSemanas || 1) / 26));
      for (var s = 0; s <= r.totalSemanas; s += passoS) {
        var gx = X(s * dpw);
        svg += '<line x1="' + gx.toFixed(1) + '" y1="' + top + '" x2="' + gx.toFixed(1) + '" y2="' + (h - 8) + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (s < r.totalSemanas) svg += '<text x="' + (gx + 3).toFixed(1) + '" y="' + (top - 7) + '" font-size="9" fill="#94a3b8">S' + (s + 1) + '</text>';
      }
      /* linha de HOJE — índice de dia útil COM FERIADOS, pelo motor
         (Cronograma.diaUtilDoCorte, a mesma régua das barras).
         ⚠ A conta daqui contava só fim de semana: numa obra que atravessou
         Carnaval e Páscoa a linha ficava 3 dias à frente das barras, e "à
         frente" se lê como atraso. `opts.hoje` (Date ou "AAAA-MM-DD") fixa a
         data de corte; sem ele, hoje. Antes do início ou depois do fim: sem
         marcador. */
      var hojeX = null;
      (function () {
        if (limpo) return;
        var j = null;
        try { j = Cronograma.diaUtilDoCorte(r, opts && opts.hoje); } catch (e) { j = null; }
        if (j == null || j > dias) return;
        hojeX = X(j);
      })();
      if (hojeX != null) svg += '<line x1="' + hojeX.toFixed(1) + '" y1="' + (top - 2) + '" x2="' + hojeX.toFixed(1) + '" y2="' + (h - 8) + '" stroke="' + HOJE + '" stroke-width="1.2" stroke-dasharray="4,3"><title>hoje</title></line>';
      // barras (+ folga tracejada depois da barra)
      r.etapas.forEach(function (e, i) {
        var y = yBar(i), x = X(e.inicio), w = Math.max(4, ((e.fim - e.inicio) / dias) * plotW);
        var cor = Cronograma.cat(e.categoria).cor, folga = e.folga || 0;
        var depTxt = (e.preds && e.preds.length) ? Cronograma.predsTexto(e, numPorId) : "início da obra";
        var tip = Util.esc(e.nome) + (e.marco ? ' — MARCO (sem duração) · ' + e.dataInicio.toLocaleDateString("pt-BR") : ' — ' + e.duracao + ' dia(s) · ' + e.dataInicio.toLocaleDateString("pt-BR") + ' → ' + e.dataFim.toLocaleDateString("pt-BR")) +
          (e.critico ? ' · CRÍTICA (sem folga)' : ' · folga de ' + folga + ' dia(s), até ' + e.dataLimite.toLocaleDateString("pt-BR")) +
          ' · depende de: ' + depTxt;
        // etapa sem `codigo` (importada, BIM) saía "undefined 1 FUNDACAO" no rótulo — a tabela protege, o SVG não protegia
        svg += '<text x="6" y="' + (y + 13) + '" font-size="10" fill="#475569"' + (e.critico ? ' font-weight="600"' : '') + '>' + Util.esc(((e.codigo ? e.codigo + " " : "") + (e.nome || "")).slice(0, 30)) + '</text>';
        if (e.marco) {
          // marco: losango no dia, sem barra (como no MS Project). A folga do marco continua valendo.
          var cx = x, cy = y + 9;
          svg += '<polygon class="gantt-marco' + (e.critico && !limpo ? ' gantt-critica' : '') + '" points="' + cx.toFixed(1) + ',' + (cy - 9) + ' ' + (cx + 9).toFixed(1) + ',' + cy + ' ' + cx.toFixed(1) + ',' + (cy + 9) + ' ' + (cx - 9).toFixed(1) + ',' + cy + '" fill="' + (e.critico && !limpo ? CRIT : '#0f172a') + '"><title>' + tip + '</title></polygon>';
          svg += '<text x="' + Math.min(W - 24, cx + 12).toFixed(1) + '" y="' + (y + 13) + '" font-size="9" fill="#64748b" pointer-events="none">' + e.dataInicio.toLocaleDateString("pt-BR").slice(0, 5) + '</text>';
          return;
        }
        if (folga > 0 && !limpo) {
          var wF = Math.max(2, (folga / dias) * plotW);
          svg += '<rect class="gantt-folga" x="' + (x + w).toFixed(1) + '" y="' + y + '" width="' + wF.toFixed(1) + '" height="18" rx="3" fill="' + cor + '" fill-opacity="0.13" stroke="' + cor + '" stroke-opacity="0.55" stroke-dasharray="3,3"><title>folga: pode ir até ' + e.dataLimite.toLocaleDateString("pt-BR") + ' sem atrasar a obra</title></rect>';
        }
        svg += '<rect class="gantt-barra' + (e.critico && !limpo ? ' gantt-critica' : '') + '" x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + cor + '" opacity="0.92"' + (e.critico && !limpo ? ' stroke="' + CRIT + '" stroke-width="1.6"' : '') + '><title>' + tip + '</title></rect>';
        // duração DENTRO da barra: do lado de fora ela caía em cima da seta que sai do fim da barra
        // (visto na foto do e2e). pointer-events none para o <title> da barra continuar respondendo.
        if (w >= 30) svg += '<text x="' + (x + w - 4).toFixed(1) + '" y="' + (y + 13) + '" font-size="9" font-weight="600" fill="#fff" text-anchor="end" pointer-events="none">' + e.duracao + 'd</text>';
        else svg += '<text x="' + Math.min(W - 24, x + w + 3).toFixed(1) + '" y="' + (y + 13) + '" font-size="9" fill="#64748b" pointer-events="none">' + e.duracao + 'd</text>';
        if (folga > 0 && !limpo) svg += '<text x="' + Math.min(W - 24, X(e.fim + folga) + 3).toFixed(1) + '" y="' + (y + 13) + '" font-size="9" fill="#64748b" pointer-events="none">+' + folga + '</text>';
      });
      /* setas de dependência, por cima das barras (como no MS Project). Fica
         vermelho só o elo que APERTA duas etapas críticas — entre duas críticas
         pode haver elo com sobra, e pintá-lo de vermelho mentiria o caminho.
         ⚠ O CAMINHO E O “APERTA” NÃO MORAM MAIS AQUI (planejador 2A): são
         `CronoExecUI.caminhoElo` (Onda 0, T7) e `GanttUI.eloAperta`. A cópia
         local saiu porque este SVG é o do PDF e o da proposta, e o da aba é
         outro: com duas cópias, um TT desenhado na tela sairia como TI no
         papel do cliente (memória “réplica de parser apodrece”; a mesma
         razão do `conserto que para no segundo consumidor`).
         ⚠ `corredor: 15` é o `rowH / 2` deste desenho (rowH 30) escrito com
         todas as letras: o `caminhoElo` usa `rowH / 2` quando ele falta, e
         aqui o rowH não é passado. Byte a byte contra
         tools/fixtures/ui-gantt-pre2a.js (60 orçamentos, 174 setas). */
      var CXg = (typeof CronoExecUI !== "undefined") ? CronoExecUI : (typeof window !== "undefined" ? window.CronoExecUI : null);
      var GUg = (typeof GanttUI !== "undefined") ? GanttUI : (typeof window !== "undefined" ? window.GanttUI : null);
      if (!limpo && CXg && GUg) r.etapas.forEach(function (e, si) {
        (e.preds || []).forEach(function (pid) {
          var pi = idx[pid]; if (pi == null) return;
          var p = r.etapas[pi];
          // o deslocamento do elo vem do MOTOR (lag explícito ou sobreposição do paralelismo)
          var verm = GUg.eloAperta(e, p, pid, r.params) && e.critico && p.critico;
          var px = X(p.fim), py = yc(pi), sx = X(e.inicio), sy = yc(si);
          var corD = verm ? CRIT : CINZA;
          svg += CXg.caminhoElo("TI", px, py, sx, sy, { cor: corD, cls: "gantt-dep" + (verm ? " gantt-dep-critica" : ""),
            larg: verm ? 1.8 : 1.1, tracejada: false, labelW: labelW, corredor: 15 });
          // lag explícito ("1+7") vira rótulo no elo — a espera pedida tem de ser visível, senão a barra parece solta
          var lagE = e.predLag && e.predLag[pid];
          if (lagE != null && sx >= px + 12) svg += '<text class="gantt-lag" x="' + ((px + sx) / 2).toFixed(1) + '" y="' + (py - 4) + '" font-size="8.5" fill="' + corD + '" text-anchor="middle" pointer-events="none">' + (lagE >= 0 ? '+' : '') + lagE + 'd</text>';
        });
      });
      svg += '</svg>';
      /* documento traz a própria legenda (com as categorias da obra): devolver
         a de HTML aqui imprimia DUAS legendas quase iguais, uma embaixo da
         outra — visto na foto do PDF do cronograma. */
      if (limpo || (opts && opts.semLegenda)) return svg;
      // legenda em HTML (herda o tema do card; as amostras repetem a tinta do papel)
      var amostra = function (css) { return '<span style="display:inline-block;width:16px;' + css + ';vertical-align:middle;margin-right:5px"></span>'; };
      return svg + '<div class="muted" style="font-size:11px;margin-top:4px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">' +
        '<span>' + amostra('height:0;border-top:2px solid ' + CRIT) + 'caminho crítico (sem folga)</span>' +
        '<span>' + amostra('height:0;border-top:2px solid ' + CINZA) + 'dependência</span>' +
        '<span>' + amostra('width:12px;height:10px;border:1px dashed ' + CINZA + ';border-radius:2px') + 'folga</span>' +
        (hojeX != null ? '<span>' + amostra('height:0;border-top:2px dashed ' + HOJE) + 'hoje</span>' : '') +
        '</div>';
    },

    // ----- Aba Gráficos -----
    /* ABA GRÁFICOS no padrão de tela: cada gráfico é uma seção com título (o
       kit), em grade de duas colunas; a Curva S ocupa a largura toda, abaixo */
    renderGraficos: function (orc) {
      var M = MOD();
      if (!(orc.etapas || []).length) return M.vazio({ icone: "graficos", titulo: "Sem dados para os gráficos", texto: "Adicione etapas e itens para ver os gráficos." });
      var sint = Orcamento.sintetico(orc);
      var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));column-gap:18px">';
      html += M.secao({ titulo: "Custo por etapa", corpoHtml: this._barH(sint.map(function (s) { return { rotulo: s.codigo + " " + s.nome, valor: s.custoDireto }; }), function (v) { return Util.fmtMoeda(v); }) });
      html += M.secao({ titulo: "Curva ABC das etapas (Pareto)", corpoHtml: this._pareto(sint) });
      var mme = this._mmeOrc(orc);
      if (mme.total > 0) html += M.secao({ titulo: "Composição (MO/MAT/EQ)", corpoHtml: this._donut([{ rotulo: "Mão de obra", valor: mme.mo, cor: "#2563eb" }, { rotulo: "Material", valor: mme.mat, cor: "#16a34a" }, { rotulo: "Equipamento", valor: mme.eq, cor: "#f59e0b" }]) +
        (mme.cobertura ? '<p class="muted" style="font-size:12px;margin:6px 0 0">' + Util.esc(mme.cobertura) + ". O gráfico conta só os separados.</p>" : "") });
      if (typeof Cronograma !== "undefined") {
        var r = Cronograma.estimar(orc), porCat = {};
        r.etapas.forEach(function (e) { porCat[e.categoria] = (porCat[e.categoria] || 0) + e.duracao; });
        var dd = Object.keys(porCat).map(function (k) { return { rotulo: Cronograma.cat(k).nome, valor: porCat[k], cor: Cronograma.cat(k).cor }; });
        /* ⚠ dias, e dito por extenso: sem o formatador este gráfico ganharia
           "R$" no dia em que uma categoria passasse de mil dias, porque o
           padrão antigo do `_barH` escolhia a unidade pela magnitude. */
        html += M.secao({ titulo: "Prazo por categoria (dias)", corpoHtml: this._barH(dd, function (v) { return Util.fmtNum(v, 0) + ' dia(s)'; }) });
      }
      html += '</div>';
      html += M.secao({ titulo: "Curva S — avanço físico-financeiro acumulado", corpoHtml: this._curvaS(orc) });
      return html;
    },

    _curvaS: function (orc) {
      if (typeof Cronograma === "undefined") return '<div class="muted">—</div>';
      var r = Cronograma.estimar(orc), nSem = r.totalSemanas, dpw = r.params.diasUteisSemana || 5;
      var custoSem = [], totalCusto = 0, w;
      for (w = 0; w < nSem; w++) custoSem[w] = 0;
      r.etapas.forEach(function (e) {
        totalCusto += e.custo;
        var s0 = e.inicio / dpw, s1 = e.fim / dpw, dur = Math.max(0.01, s1 - s0);
        for (var ww = 0; ww < nSem; ww++) { var ov = Math.max(0, Math.min(ww + 1, s1) - Math.max(ww, s0)); if (ov > 0) custoSem[ww] += e.custo * (ov / dur); }
      });
      var acc = 0, pts = [], totV = totalCusto || 1;
      for (w = 0; w < nSem; w++) { acc += custoSem[w]; pts.push(acc / totV * 100); }
      var W = 640, H = 200, padL = 34, padB = 22, padT = 10, padR = 12, plotW = W - padL - padR, plotH = H - padB - padT;
      var X = function (i) { return padL + (nSem <= 1 ? plotW : (i / (nSem - 1)) * plotW); };
      var Y = function (v) { return padT + (1 - v / 100) * plotH; };
      var grid = "";
      [0, 25, 50, 75, 100].forEach(function (g) { var yy = Y(g); grid += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="#e2e8f0"/><text x="2" y="' + (yy + 3).toFixed(1) + '" font-size="9" fill="#94a3b8">' + g + '%</text>'; });
      var area = "M" + X(0).toFixed(1) + "," + Y(0).toFixed(1) + " " + pts.map(function (v, i) { return "L" + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ") + " L" + X(nSem - 1).toFixed(1) + "," + Y(0).toFixed(1) + " Z";
      var line = pts.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ");
      var dots = pts.map(function (v, i) { return '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="2.5" fill="#2563eb"><title>Semana ' + (i + 1) + ': ' + v.toFixed(1) + '% acumulado</title></circle>'; }).join("");
      var xlab = "", step = Math.max(1, Math.ceil(nSem / 10));
      for (var i3 = 0; i3 < nSem; i3 += step) xlab += '<text x="' + X(i3).toFixed(1) + '" y="' + (H - 6) + '" font-size="8" fill="#94a3b8">S' + (i3 + 1) + '</text>';
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%">' + grid + '<path d="' + area + '" fill="#2563eb" opacity="0.08"/><path d="' + line + '" fill="none" stroke="#2563eb" stroke-width="2"/>' + dots + xlab + '</svg>' +
        '<div class="muted" style="font-size:11px">Custo distribuído ao longo das ' + nSem + ' semanas do cronograma (etapas em paralelo somam na semana). Total: ' + Util.fmtMoeda(totalCusto) + '.</div>';
    },

    /* v1.1.233 — respeita o MODO DE CUSTO. Item "só MO" fatura só a mão de
       obra: somar as três parcelas cruas fazia a pizza mostrar Material que o
       CLIENTE fornece como se fosse custo do orçamento — o gráfico contradizia
       a planilha da tela ao lado. */
    _mmeOrc: function (orc) {
      var mo = 0, mat = 0, eq = 0;
      /* ⚠ ORÇAMENTO COM ITEM SEM PARCELA GRAVADA (importado só com o preço): a divisão é a da coluna Custo MO/MAT/EQ. Somar só o gravado
         mostrava 56% de material onde a planilha dizia 31%, porque o "Fechar em um valor" grava a parcela só nos itens em que mexeu (26/12/2026). */
      var falta = (orc.etapas || []).some(function (e) { return (e.itens || []).some(function (it) {
        return Util.num(it.custoUnitario) > 0 && !(Util.num(it.custoMO) + Util.num(it.custoMAT) + Util.num(it.custoEQ) > 0); }); });
      if (falta && typeof Colunas !== "undefined" && Colunas.categorias) {
        try {
          var K = Colunas.categorias(orc, null, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(orc) : null), T = K.total;
          return { mo: T.mo, mat: T.mat, eq: T.eq, total: T.mo + T.mat + T.eq, cobertura: K.cobertura.sem ? Colunas.textoCobertura(K.cobertura) : "" };
        } catch (eK) { /* sem o contexto, soma o que está gravado */ }
      }
      (orc.etapas || []).forEach(function (e) { (e.itens || []).forEach(function (it) {
        var q = Util.num(it.quantidade);
        var m = it.modoCusto;
        if (m !== "matEq") mo += Util.num(it.custoMO) * q;
        if (m !== "mo") { mat += Util.num(it.custoMAT) * q; eq += Util.num(it.custoEQ) * q; }
      }); });
      return { mo: mo, mat: mat, eq: eq, total: mo + mat + eq };
    },
    /* ⚠ QUEM SABE A UNIDADE É QUEM CHAMA, não este desenho. A versão anterior
       escolhia pela MAGNITUDE — `valor >= 1000 ? fmtMoeda : fmtNum` — e isso
       dava dois erros de leitura ao mesmo tempo:

         · "Custo por m²" mostrava 698 pelado e R$ 1.975,31 com moeda, no mesmo
           cartão, só porque um passou de mil e o outro não;
         · "Prazo por categoria (dias)" ganharia "R$" no dia em que alguma
           categoria passasse de mil dias.

       Agora o formato vem por parâmetro. O padrão continua o de antes para não
       quebrar chamador que ainda não passa nada, mas os três que existem
       passam o seu.

       ⚠ E AS CORES SÃO TOKEN, não hexadecimal cravado. `#475569` sobre o
       cartão escuro dava contraste de 2,41:1 (a WCAG AA pede 4,5:1) e o trilho
       `#e2e8f0` era um retângulo quase branco no meio do tema escuro. */
    _barH: function (dados, fmt) {
      var max = dados.reduce(function (m, d) { return Math.max(m, d.valor); }, 0) || 1;
      var f = fmt || function (v) { return v >= 1000 ? Util.fmtMoeda(v) : Util.fmtNum(v, 0); };
      return '<div>' + dados.map(function (d) {
        var pct = (d.valor / max) * 100, cor = d.cor || "#2563eb";
        return '<div style="margin:5px 0"><div style="font-size:11px;color:var(--texto-fraco);display:flex;justify-content:space-between"><span>' + Util.esc(String(d.rotulo).slice(0, 34)) + '</span><span>' + f(d.valor) + '</span></div>' +
          '<div style="background:var(--linha);border-radius:4px;height:14px"><div style="width:' + pct.toFixed(1) + '%;background:' + cor + ';height:14px;border-radius:4px"></div></div></div>';
      }).join("") + '</div>';
    },
    _pareto: function (sint) {
      var ord = sint.slice().sort(function (a, b) { return b.custoDireto - a.custoDireto; });
      var tot = ord.reduce(function (s, x) { return s + x.custoDireto; }, 0) || 1, acc = 0;
      return '<table class="tbl" style="font-size:12px"><thead><tr><th>Etapa</th><th class="num">Custo</th><th class="num">%</th><th class="num">acum.</th><th>Cl.</th></tr></thead><tbody>' +
        ord.map(function (x) {
          var pc = x.custoDireto / tot * 100; acc += pc; var cl = acc <= 80 ? "A" : (acc <= 95 ? "B" : "C"), cor = cl === "A" ? "#dc2626" : (cl === "B" ? "#f59e0b" : "#16a34a");
          return '<tr><td>' + Util.esc((x.codigo + " " + x.nome).slice(0, 26)) + '</td><td class="num">' + Util.fmtMoeda(x.custoDireto) + '</td><td class="num">' + Util.fmtPct(pc, 1) + '</td><td class="num">' + Util.fmtPct(acc, 1) + '</td><td><b style="color:' + cor + '">' + cl + '</b></td></tr>';
        }).join("") + '</tbody></table>';
    },
    _donut: function (dados) {
      var tot = dados.reduce(function (s, d) { return s + d.valor; }, 0) || 1, ang = -Math.PI / 2, R = 60, cx = 80, cy = 80, parts = "";
      dados.forEach(function (d) {
        var frac = d.valor / tot, a0 = ang, a1 = ang + frac * 2 * Math.PI; ang = a1;
        /* fatia de ~100%: o arco com início = fim degenera e o SVG não desenha
           NADA — orçamento só de material aparecia como donut vazio (v1.1.233).
           Círculo cheio resolve o caso extremo sem tocar nos normais. */
        if (frac >= 0.999) {
          parts += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + d.cor + '"><title>' + Util.esc(d.rotulo) + ': ' + Util.fmtPct(frac * 100, 1) + '</title></circle>';
          return;
        }
        var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), large = frac > 0.5 ? 1 : 0;
        parts += '<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + R + ',' + R + ' 0 ' + large + ',1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + d.cor + '"><title>' + Util.esc(d.rotulo) + ': ' + Util.fmtPct(frac * 100, 1) + '</title></path>';
      });
      var leg = dados.map(function (d) { return '<div style="font-size:12px;display:flex;align-items:center;gap:6px"><span style="width:11px;height:11px;background:' + d.cor + ';border-radius:2px;display:inline-block"></span>' + Util.esc(d.rotulo) + ' — <b>' + Util.fmtPct(d.valor / tot * 100, 1) + '</b></div>'; }).join("");
      return '<div style="display:flex;gap:14px;align-items:center"><svg viewBox="0 0 160 160" style="width:140px;flex:none">' + parts + '<circle cx="' + cx + '" cy="' + cy + '" r="32" fill="var(--card,#fff)"/></svg><div>' + leg + '</div></div>';
    },

    // ----- Aba Relatórios (Curva ABC + Cronograma) -----
    /* No padrão de tela (08/10/2026): os três cartões A/B/C viraram a linha de
       contexto da seção da Curva ABC (a faixa de indicadores da tela é a do
       orçamento, lá em cima), e o físico-financeiro é a segunda seção. */
    renderRelatorios: function (orc) {
      var M = MOD();
      var abc = Orcamento.curvaABC(orc);
      var cron = Orcamento.cronograma(orc);
      if (!abc.linhas.length) return M.vazio({ icone: "relatorios", titulo: "Sem itens para a Curva ABC", texto: "Adicione itens para ver Curva ABC e Cronograma." });

      var corClasse = { A: "verde", B: "amarelo", C: "vermelho" };
      var resumo = ["A", "B", "C"].map(function (k) {
        var r = abc.resumo[k];
        return "Classe " + k + ": " + r.qtd + " itens, " + Util.fmtMoeda(r.valor) + " (" + Util.fmtPct(r.pct, 1) + " do custo)";
      }).join(" · ");

      var html = '<table class="tbl"><thead><tr><th>Classe</th><th>Código</th><th>Descrição</th>' +
        '<th class="num">Custo</th><th class="num">% Indiv.</th><th class="num">% Acum.</th><th style="width:120px">Participação</th></tr></thead><tbody>';
      abc.linhas.forEach(function (x) {
        html += '<tr><td><span class="pill" style="background:var(--' + corClasse[x.classe] + ');color:var(--sobre-aco,#fff)">' + x.classe + '</span></td>' +
          '<td>' + Util.esc(x.codigo) + '</td><td>' + Util.esc(x.descricao.slice(0, 50)) + '</td>' +
          '<td class="num">' + Util.fmtMoeda(x.custoTotal) + '</td>' +
          '<td class="num">' + Util.fmtPct(x.pct, 1) + '</td>' +
          '<td class="num">' + Util.fmtPct(x.acumPct, 1) + '</td>' +
          '<td><div style="background:var(--surface-2);border-radius:4px;height:10px;overflow:hidden">' +
          '<div style="background:var(--' + corClasse[x.classe] + ');height:100%;width:' + Math.max(2, x.pct) + '%"></div></div></td></tr>';
      });
      html += '</tbody></table>';
      var out = M.secao({ titulo: "Curva ABC de Itens", sub: resumo, corpoHtml: html });

      /* preços de fornecedor (cotação ou catálogo) no lugar da base — só quando há (js/cotpreco.js) */
      if (typeof OrcPrecosUI !== "undefined") out += OrcPrecosUI.secaoRelatorio(orc);
      // Cronograma
      out += this._fisicoFinanceiroEtapa(orc, cron, { link: true });
      return out;
    },

    /* Cronograma FÍSICO-FINANCEIRO por etapa (Orcamento.cronograma) — a MESMA
       tabela na aba Relatórios e na sub-aba Cronograma → Físico-financeiro.
       ⚠ Um lugar só: duas cópias desta tabela já tinham dado duas
       explicações opostas da mesma distribuição, e o campo "Prazo (meses)"
       (#cron-meses) tem de ser o mesmo nas duas telas.
       opts.modo "pct" = células em % do total; opts.pico = linha do mês de
       maior desembolso; opts.link = porta para a sub-aba (só em Relatórios). */
    _fisicoFinanceiroEtapa: function (orc, cron, opts) {
      opts = opts || {};
      var pctM = opts.modo === "pct", html = "";
      /* modo R$ = exatamente as células de antes (a aba Relatórios não muda) */
      function cel(v) { return pctM ? (cron.total ? Util.fmtPct((v / cron.total) * 100, 1) : "—") : (v > 0.005 ? Util.fmtMoeda(v) : "—"); }
      function celT(v) { return pctM ? (cron.total ? Util.fmtPct((v / cron.total) * 100, 1) : "—") : Util.fmtMoeda(v); }
      /* SEÇÃO DO KIT (padrão de tela, 08/10/2026): o título e o campo do prazo
         na cabeça da seção; a porta para a sub-aba do Cronograma, o recado do
         estouro, a tabela e o rodapé no corpo */
      var prazoHtml = '<label class="muted" for="cron-meses" style="font-size:var(--t-micro);align-self:center">Prazo (meses)</label>' +
        '<input id="cron-meses" class="cell" style="width:70px;border:1px solid var(--linha)" value="' + cron.meses + '">';
      if (opts.link) html += '<div style="font-size:var(--t-micro);margin:0 0 10px"><a role="button" tabindex="0" style="cursor:pointer;text-decoration:underline" data-acao="crono-ir-ff">ver em Cronograma → Físico-financeiro</a> <span class="muted">(também por subetapa e por serviço, em R$ ou %)</span></div>';
      /* ⚠ De onde vieram estes meses. A distribuição segue a DURAÇÃO de cada
         etapa no Gantt; quando o prazo digitado é MENOR que a obra, o que
         sobra se acumula na última coluna — e isso tem de estar escrito, senão
         o último mês parece um pico de desembolso que não existe.
         ⚠ A frase geral ("distribuído pela duração de cada etapa no
         cronograma") saiu DAQUI: ela repetia, com outras palavras, o rodapé
         da tabela logo abaixo (que é o que as suítes amarram). Fica o recado
         que só aparece quando há o que dizer: o estouro. */
      if (cron.base === "gantt" && cron.estouro) {
        html += '<div class="muted" style="font-size:var(--t-micro);margin:0 0 10px">' +
          '<b style="color:var(--amarelo)">A obra dura ' + (cron.meses + cron.estouro) + ' meses:</b> os ' + cron.estouro +
            ' mês(es) que passam do prazo digitado estão somados na última coluna (' + Util.esc(cron.rotulos[cron.meses - 1]) + ').' +
          '</div>';
      }
      html += '<div style="overflow:auto"><table class="tbl"><thead><tr><th>Etapa</th>';
      // mês/ano de verdade quando a distribuição segue o Gantt (ver Orcamento.cronograma)
      for (var m = 0; m < cron.meses; m++) html += '<th class="num">' + Util.esc((cron.rotulos && cron.rotulos[m]) || ('Mês ' + (m + 1))) + '</th>';
      html += '<th class="num">Total</th></tr></thead><tbody>';
      cron.etapas.forEach(function (e) {
        html += '<tr><td>' + Util.esc(e.codigo + " " + e.nome) + '</td>';
        e.meses.forEach(function (v) { html += '<td class="num">' + cel(v) + '</td>'; });
        html += '<td class="num"><b>' + celT(e.total) + '</b></td></tr>';
      });
      html += '</tbody><tfoot>';
      html += '<tr class="etapa-row"><td>Total mensal</td>';
      cron.totaisMes.forEach(function (v) { html += '<td class="num">' + celT(v) + '</td>'; });
      html += '<td class="num">' + celT(cron.total) + '</td></tr>';
      html += '<tr><td class="muted">Acumulado %</td>';
      cron.acumPct.forEach(function (p) { html += '<td class="num muted">' + Util.fmtPct(p, 1) + '</td>'; });
      html += '<td class="num muted">100%</td></tr>';
      html += '</tfoot></table></div>';
      /* mês de pico de DESEMBOLSO (o número que o cliente usa para o caixa);
         com estouro, a última coluna soma meses — e isso já está dito acima */
      if (opts.pico && cron.totaisMes.length) {
        var iP = 0;
        cron.totaisMes.forEach(function (v, i) { if (v > cron.totaisMes[iP]) iP = i; });
        html += '<div class="muted" style="font-size:var(--t-micro);margin-top:6px">Mês de maior desembolso: <b>' + Util.esc((cron.rotulos && cron.rotulos[iP]) || ('Mês ' + (iP + 1))) + '</b> (' + celT(cron.totaisMes[iP]) + ')' +
          (cron.estouro && iP === cron.meses - 1 ? ' — é a coluna que soma os meses além do prazo digitado' : '') + '.</div>';
      }
      /* ⚠ o rodapé diz a régua que RESPONDEU (cron.base). Ele dizia sempre
         "proporcional ao peso", logo abaixo do recado que diz "pela duração
         de cada etapa no cronograma" — duas explicações opostas na mesma
         tabela. Na régua do Gantt, o prazo (meses) só decide as colunas. */
      html += cron.base === "gantt"
        ? '<p class="watermark-hint mt">Valores com BDI distribuídos pela duração de cada etapa no cronograma (aba Cronograma). O prazo em meses define as colunas — para mudar a distribuição, ajuste as durações no cronograma.</p>'
        : '<p class="watermark-hint mt">Distribuição sequencial proporcional ao peso de cada etapa (valores com BDI). Ajuste o prazo para recalcular.</p>';
      return MOD().secao({ titulo: "Cronograma Físico-Financeiro", acoesHtml: prazoHtml, corpoHtml: html });
    },

    // ----- Relatório completo (sintético + analítico) para impressão/PDF -----
    /* Linhas de metadados do orçamento que precisam sair NO documento: critério de
     * arredondamento (quem confere a planilha em licitação checa isso) e o bloco
     * de licitação quando o orçamento foi marcado como tal. */
    /* Dica do regime tributário da empresa, ao lado do BDI. ⚠ SÓ ORIENTA: não
       toca em nenhum percentual. Os impostos do BDI (campo "Impostos") dependem
       do regime, e quem monta BDI de licitação precisa conferir que o item
       reflete o regime da empresa. Sem regime informado, diz onde informar. */
    _dicaRegimeBdi: function () {
      var r = (typeof Empresa !== "undefined" && Empresa.regime) ? Empresa.regime() : "";
      var txt;
      if (r === "simples") txt = "Simples Nacional: os tributos saem em guia única (DAS), pela alíquota efetiva da empresa. Confira se o item Impostos do BDI reflete isso em vez de somar PIS, COFINS e ISS por fora.";
      else if (r === "presumido") txt = "Lucro Presumido: PIS e COFINS são cumulativos. Confira se o item Impostos do BDI usa as alíquotas desse regime; o ISS depende do município da obra.";
      else if (r === "real") txt = "Lucro Real: PIS e COFINS são não cumulativos (com créditos). Confira se o item Impostos do BDI reflete o regime e os créditos que a empresa realmente aproveita.";
      else txt = "Regime tributário não informado. Cadastre em Empresa para ver aqui uma orientação sobre o item Impostos do BDI.";
      return '<div class="muted" style="font-size:var(--t-micro);margin-top:8px" data-regime="' + Util.esc(r) + '"><b>Regime da empresa' + (r ? ": " + Util.esc(Empresa.regimeRotulo()) : "") + '.</b> ' + Util.esc(txt) + '</div>';
    },

    /* PAINEL DA LICITAÇÃO — topo do editor, só com o modo ligado. Mostra o
       certame, os avisos (sem bloquear) e as ações: desconto linear, liberar a
       trava dos itens do órgão e devolver ao CertamePRO. */
    _licitacaoPainel: function (orc) {
      if (typeof Licitacao === "undefined" || !Licitacao.ativo(orc)) return "";
      var M = MOD(), lic = Licitacao.cfg(orc), id = Licitacao.identificacao(orc) || {}, av = Licitacao.avisos(orc);
      var partes = [id.orgao, id.processo ? "processo " + id.processo : "", id.sessao ? "sessão " + id.sessao : "", id.criterio,
        id.valorEstimado > 0 ? "estimado " + Util.fmtMoeda(id.valorEstimado) : "", id.dataBase ? "data-base " + id.dataBase : ""].filter(function (x) { return !!x; });
      var bt = function (acao, rot, tit) { return '<button class="btn ghost sm n3" data-acao="' + acao + '" title="' + Util.esc(tit) + '">' + rot + '</button>'; };
      var acoes = "", outras = [];
      if (lic.certamepro) {
        outras.push(bt("lic-desconto", "Desconto linear…", "Um percentual único sobre os preços de referência do órgão"));
        if (lic.descontoLinear) outras.push(bt("lic-desconto-desfazer", "Desfazer desconto (" + Util.fmtNum(lic.descontoLinear.pct, 2) + "%)", "Volta os preços ao que eram antes do desconto linear"));
        outras.push(bt("lic-desconto-itens", "Desconto por item…", "Um percentual por item (e um padrão) sobre os preços de referência do órgão"));
        if (lic.descontoItens) outras.push(bt("lic-desconto-itens-desfazer", "Desfazer desconto por item", "Volta os preços ao que eram antes do desconto por item"));
        outras.push(bt("lic-readequar", "Readequar ao lance…", "Cria uma cópia do orçamento no preço do último lance (mesmo fator em todos os itens, centavos acertados item a item) e gera a proposta completa nela. O orçamento do certame não muda."));
        if (typeof LicitacaoDocs !== "undefined") acoes += bt("lic-pacote", "Gerar pacote da proposta", "Carta, resumo, planilha, analítico, composições, curva ABC, cronograma, BDI e encargos no timbrado da empresa (PDF). Confere antes se falta algum dado.");
        outras.push(bt("lic-cenarios", "Comparar cenários…", "Total, % do estimado, margem e exequibilidade para vários descontos, sem alterar nada"));
        if (typeof LicitacaoAuto !== "undefined") acoes += bt("lic-orcar-auto", "Orçar sozinho", "Aplica o preset, refaz o preço pelas bases que o edital exige, calcula o BDI e devolve ao CertamePRO, sem clique. Pede confirmação.");
        acoes += bt("lic-trava", lic.travaLiberada ? "Travar itens do órgão" : "Liberar edição", lic.travaLiberada
          ? "Trava de novo quantidade, descrição e remoção dos itens do órgão"
          : "Permite alterar quantidade, descrição e remover itens do órgão (só quando o edital permitir)");
      }
      if (lic.devolverPara) acoes += bt("lic-devolver", "Devolver ao CertamePRO", "Gera o Excel _PRO.xlsx e envia ao certame de origem");
      /* 29/11/2026 (Rogério: "está muito difícil para as pessoas mexer?"): eram 9 botões soltos. Ficam à vista o que todo
         certame usa (gerar a proposta — em destaque —, orçar sozinho, trava, devolver); desconto, readequação e cenários
         vão para "Mais ações" (mesmos botões, mesmo data-acao). */
      acoes = acoes.replace('class="btn ghost sm n3" data-acao="lic-pacote"', 'class="btn primary sm n3" data-acao="lic-pacote"');
      if (outras.length) acoes += MOD().mais(outras, "Mais ações");
      var h = M.aviso({ tom: "info", titulo: "Licitação" + (lic.certamepro ? " (CertamePRO)" : ""),
        textoHtml: "<span> " + Util.esc(partes.join(" · ") || "dados do edital não informados") + "</span>" +
          (lic.certamepro && !lic.travaLiberada ? " <span class=\"muted\">· itens do órgão travados (só o preço muda)</span>" : "") +
          (lic.travaLiberada ? " <span class=\"muted\">· trava liberada</span>" : "") + this._licFaixa(orc),
        acaoHtml: acoes });
      /* 29/11/2026 (teste de uso, Cascavel): 3 avisos = 3 caixas, e a planilha começava uma tela abaixo. Com 2 ou mais, uma linha
         só, recolhida, com o tom do mais grave; aviso de ERRO continua sempre aberto. */
      var avR = av.resumo || [], avErro = avR.filter(function (a) { return a.tom === "erro"; }), avResto = avR.filter(function (a) { return a.tom !== "erro"; });
      if (avResto.length >= 2) {
        var tomR = avResto.some(function (a) { return a.tom === "alerta"; }) ? "alerta" : "info";
        h += M.aviso({ tom: tomR, textoHtml: '<details class="lic-avisos"><summary><b>Avisos do CertamePRO (' + avResto.length + ')</b> <span class="muted">— ver</span></summary><ul style="margin:6px 0 0 18px">' +
          avResto.map(function (a) {
            return "<li>" + Util.esc(a.texto) + (a.detalhes && a.detalhes.length ? '<ul style="margin:4px 0 0 16px">' + a.detalhes.map(function (t) { return "<li>" + Util.esc(t) + "</li>"; }).join("") + "</ul>" : "") + "</li>";
          }).join("") + "</ul></details>" });
        avR = avErro;
      }
      avR.forEach(function (a) {
        if (a.detalhes && a.detalhes.length) {   /* bloco recolhido (ex.: leitura das composições do órgão) */
          h += M.aviso({ tom: a.tom, textoHtml: "<details><summary>" + Util.esc(a.texto) + " <span class=\"muted\">(ver)</span></summary><ul style=\"margin:6px 0 0 18px\">" +
            a.detalhes.map(function (t) { return "<li>" + Util.esc(t) + "</li>"; }).join("") + "</ul></details>" });
          return;
        }
        h += M.aviso({ tom: a.tom, texto: a.texto });
      });
      h += this._licAutoAviso(orc);
      h += this._licBasesPainel(orc);
      return h;
    },

    /* FAIXA "O QUE FALTA PARA ENTREGAR" (29/11/2026, Rogério: "dá para deixar mais intuitivo?"). Uma linha no topo do
       orçamento de licitação com os pontos que travam a proposta, cada um clicável para o lugar que resolve:
       bases do edital · itens sem detalhamento publicado · BDI · e o botão de conferir e gerar. Não calcula nada novo:
       lê Licitacao.situacaoBases, a base de cada item (a mesma regra da planilha) e Orcamento.calcular. */
    _licItensSemDetalhe: function (orc) {
      var out = [];
      (orc && orc.etapas || []).forEach(function (e) {
        var vis = function (it) {
          if (!it || !it.codigo || it.codigo === "—") return;
          var oB = String(it.origem || "").toUpperCase().trim();
          var f = String(it.baseFonte || (Orcamento.ehSinapi(it.origem) ? "SINAPI" : ((oB && oB !== "PROPRIA" && typeof Bases !== "undefined" && Bases.META && Bases.META[oB]) ? oB : "PROPRIO"))).toUpperCase();
          if (Orcamento.ehSinapi(f)) return;
          if (Array.isArray(it.insumos) && it.insumos.length) return;   /* composição do órgão veio no item (pacote do CertamePRO) */
          var motivo = "";
          if (f === "PROPRIO" || f === "PROPRIA") {
            var bp = (typeof Bases !== "undefined" && Bases.obter) ? Bases.obter("PROPRIA", it.codigo) : null;
            if (!(bp && bp.insumos && bp.insumos.length)) motivo = "item sem base oficial e sem composição própria";
          } else if (typeof AnaliticoBases !== "undefined") {
            if (!AnaliticoBases.suporta(f)) motivo = f + ": o OrçaPRO não tem o detalhamento desta base";
            else if (AnaliticoBases.semPublicacao(f)) motivo = AnaliticoBases.semPublicacao(f);
          }
          if (motivo) out.push({ codigo: String(it.codigo), descricao: String(it.descricao || ""), fonte: f, motivo: motivo });
        };
        (e.itens || []).forEach(vis);
        (e.subetapas || e.subs || []).forEach(function (sb) { (sb && sb.itens || []).forEach(vis); });
      });
      return out;
    },
    _licFaixa: function (orc) {
      if (typeof Licitacao === "undefined" || !Licitacao.ativo(orc)) return "";
      var passos = [];
      var chip = function (tom, txt, attr, tit) {
        return '<button type="button" class="lic-faixa-chip lic-faixa-' + tom + '" ' + attr + (tit ? ' title="' + Util.esc(tit) + '"' : '') + '>' +
          '<span class="lic-faixa-ic" aria-hidden="true">' + (tom === "ok" ? "✓" : (tom === "info" ? "i" : "!")) + '</span>' + txt + '</button>';
      };
      if (Licitacao.temBasesExigidas && Licitacao.temBasesExigidas(orc)) {
        var ctx = (typeof App !== "undefined" && App._licCtxBases) ? App._licCtxBases() : {};
        var sits = [];
        try { sits = Licitacao.situacaoBases(orc, ctx); } catch (eS) { sits = []; }
        var falta = sits.filter(function (x) { return x.estado !== "instalada" && x.estado !== "outra"; });
        passos.push(falta.length
          ? chip("alerta", "Faltam " + falta.length + " base(s) do edital", 'data-acao="lic-bases-auto"', "Instalar agora: " + falta.map(function (x) { return Licitacao.fmtBase(x.exigida); }).join(", "))
          : chip("ok", "Bases do edital em uso", 'data-acao="lic-bases-auto"', sits.map(function (x) { return Licitacao.fmtBase(x.exigida); }).join(", ")));
      }
      var sem = this._licItensSemDetalhe(orc);
      if (sem.length) {
        var fontes = {}; sem.forEach(function (x) { fontes[x.fonte] = (fontes[x.fonte] || 0) + 1; });
        passos.push(chip("info", sem.length + " item(ns) sem detalhamento publicado", 'data-acao="lic-faixa-semdet"',
          Object.keys(fontes).map(function (f) { return f + ": " + fontes[f]; }).join(" · ") + " — clique para ver quais e o que fazer"));
      } else passos.push(chip("ok", "Todos os itens com detalhamento", 'data-acao="lic-faixa-semdet"', ""));
      var c = null;
      try { c = Orcamento.calcular(orc); } catch (eC) { c = null; }
      if (c) passos.push(c.pct > 0 ? chip("ok", "BDI " + Util.fmtPct(c.pct), 'data-aba="bdi"', "Abrir BDI & Parâmetros")
        : chip("alerta", "BDI 0%: informe o BDI", 'data-aba="bdi"', "Sem BDI todos os preços ficam abaixo da referência do órgão"));
      /* sem botão próprio: "Gerar pacote da proposta" está em destaque na mesma caixa (três botões para a mesma coisa confundiam) */
      return '<div class="lic-faixa" role="group" aria-label="O que falta para entregar a proposta"><span class="lic-faixa-tit">Para entregar:</span>' +
        passos.join('<span class="lic-faixa-sep" aria-hidden="true">›</span>') + '</div>';
    },

    /* AVISO FIXO do orçamento automático: fica à vista enquanto a pessoa não marcar
       "conferido" (config.licitacao.automatico.conferido_pelo_usuario). Conta os itens
       que ficaram com o preço do órgão e dá a porta de olhar cada um. */
    _licAutoAviso: function (orc) {
      if (typeof LicitacaoAuto === "undefined" || !LicitacaoAuto.naoConferido(orc)) return "";
      var a = LicitacaoAuto.automatico(orc), nb = (a.baixa_confianca || []).length;
      var ver = (typeof App !== "undefined" && App._licAutoVer === true);
      var bts = '<button class="btn ghost sm n3" data-acao="lic-auto-ver" title="Destaca na planilha as linhas que ficaram com o preço do órgão">' + (ver ? "Esconder destaque" : "Ver itens") + '</button>' +
        '<button class="btn sm n3" data-acao="lic-auto-conferido" title="Confirma que você conferiu o orçamento. Ao devolver depois, o CertamePRO recebe a marca de conferido.">Marcar como conferido</button>';
      var txt = (a.resumo ? a.resumo.pela_base + " de " + a.resumo.itens + " itens pelo preço da base exigida; " : "") +
        '<b>' + nb + ' item(ns) de baixa confiança</b> ficaram com o preço do órgão.' +
        (nb ? '' : ' Nenhum item ficou de fora.') + ' Preset: ' + Util.esc(a.preset || "") + (a.preset_deduzido ? " (deduzido)" : "") + '.';
      return MOD().aviso({ tom: "alerta", titulo: "Orçamento montado sozinho — não conferido por você", textoHtml: txt, acaoHtml: bts });
    },

    /* BASES EXIGIDAS PELO EDITAL — uma linha por tabela que o edital fixa, com
       a situação conferida (js/licitacao.js, situacaoBases) e a porta de cada
       uma: instalar a exigida, ou usar a que está em uso registrando a escolha
       na justificativa de preços. Sem `bases_exigidas` no pacote, não aparece. */
    _licBasesPainel: function (orc) {
      if (typeof Licitacao === "undefined" || !Licitacao.temBasesExigidas || !Licitacao.temBasesExigidas(orc)) return "";
      var ctx = (typeof App !== "undefined" && App._licCtxBases) ? App._licCtxBases() : {};
      if (typeof App !== "undefined" && App._licBasesFatos) App._licBasesFatos();
      var sits = Licitacao.situacaoBases(orc, ctx);
      var pend = sits.filter(function (x) { return x.estado !== "instalada" && x.estado !== "outra"; }).length;
      var outras = sits.filter(function (x) { return x.estado === "outra"; });
      var lic = Licitacao.cfg(orc) || {};
      var M = MOD();
      var txt = this._licBasesLinhas(sits) +
        (lic.basesExigidasIgnoradas ? '<div class="muted" style="font-size:11.5px;margin-top:4px">' + lic.basesExigidasIgnoradas +
          " entrada(s) do pacote sem fonte ou competência válida foram ignoradas — confira no edital.</div>" : "") +
        (pend ? '<div style="font-size:12px;margin-top:6px"><b>O Orçamentista fica bloqueado</b> até cada base estar em uso ou com a escolha registrada — nunca precifica com outra tabela em silêncio.</div>' : "");
      var h = M.aviso({ tom: pend ? "alerta" : (outras.length ? "alerta" : "ok"), titulo: "Bases exigidas pelo edital", textoHtml: txt });
      /* ⚠ o aviso de base diferente da exigida fica À VISTA enquanto durar,
         não só no toast da hora em que foi escolhida */
      outras.forEach(function (x) {
        h += M.aviso({ tom: "alerta", texto: "Usando " + Licitacao.fmtBase(x.emUso) + " — o edital pede " + Licitacao.fmtBase(x.exigida) + ". A escolha está registrada no Quadro de Justificativa de Preços." });
      });
      return h;
    },
    _licBasesLinhas: function (sits) {
      var cor = { instalada: "var(--verde)", outra: "#b45309", disponivel: "#1d4ed8", indisponivel: "#b91c1c" };
      var rot = { instalada: "em uso", outra: "outra em uso (registrada)", disponivel: "disponível para baixar", indisponivel: "indisponível" };
      return '<div class="lic-bases" style="margin-top:4px">' + sits.map(function (x) {
        var k = Util.esc(Licitacao.chaveBase(x.exigida));
        var bts = "";
        if (x.estado === "disponivel" || x.estado === "indisponivel" || x.estado === "outra") {
          if (!x.semFonte) bts += '<button class="btn ghost sm n3" data-acao="lic-base-instalar" data-lic-base="' + k + '" title="Procura o mês exato no disco, no servidor da RA e no espelho, e confere UF, mês e regime pelo conteúdo">' +
            (x.estado === "disponivel" ? "Instalar" : "Procurar e instalar") + "</button>";
          if (x.estado !== "outra") bts += '<button class="btn ghost sm n3" data-acao="lic-base-outra" data-lic-base="' + k + '" title="Usar a base em uso (ou a atual) no lugar da exigida — fica registrado na justificativa de preços">Usar outra e registrar</button>';
        }
        return '<div class="lic-base" data-lic-base-linha="' + k + '" data-estado="' + Util.esc(x.estado) + '" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:3px 0">' +
          "<b>" + Util.esc(Licitacao.fmtBase(x.exigida)) + "</b>" +
          '<span style="font-size:12px;color:' + (cor[x.estado] || "inherit") + '">' + Util.esc(rot[x.estado] || x.estado) + "</span>" +
          '<span class="muted" style="font-size:11.5px">' + Util.esc(x.texto) + "</span>" + bts + "</div>";
      }).join("") + "</div>";
    },
    _dataBr: function (s) {
      var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
      return m ? (m[3] + "/" + m[2] + "/" + m[1] + (m[4] ? " " + m[4] + ":" + m[5] : "")) : "";
    },
    _metaParametros: function (orc) {
      var cfg;
      try { cfg = Orcamento.garantirConfig(orc); } catch (e) { return ""; }
      var h = "";
      var crit = (typeof Arred !== "undefined")
        ? Arred.rotulo(cfg.arredondamento) + (Arred.ehPadraoTcu(cfg.arredondamento) ? " (padrão do TCU)" : "") +
          " · BDI " + (cfg.bdiIncidencia === "final" ? "no preço final" : "no preço unitário")
        : "";
      if (crit) h += '<div><span>Critério</span> ' + Util.esc(crit) + "</div>";
      var lic = cfg.licitacao || {};
      if (lic.ativo) {
        var partes = [lic.tipo || "", lic.processo ? "Processo " + lic.processo : "",
          this._dataBr(lic.abertura) ? "Abertura " + this._dataBr(lic.abertura) : ""].filter(function (x) { return !!x; });
        h += '<div><span>Licitação</span> ' + Util.esc(partes.join(" · ") || "sim") + "</div>";
      }
      if (cfg.categoria) h += '<div><span>Categoria</span> ' + Util.esc(cfg.categoria) + "</div>";
      return h;
    },

    renderRelatorioCompleto: function (orc, usuario) {
      var t = Orcamento.totais(orc);
      var sint = Orcamento.sintetico(orc);
      var pct = orc.bdi ? orc.bdi.percentual : 0;
      // White-label: cadastro completo da Empresa primeiro; nunca cai no fabricante.
      var empresa = ((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") || (usuario && usuario.empresa) || "Sua Empresa";
      var hoje = new Date().toLocaleDateString("pt-BR");

      var html = '<div class="rel-doc">';
      // marca d'água (mesmo padrão da Proposta/Laudo — configurável em ⚙ Empresa)
      var wmRel = (typeof Empresa !== "undefined" && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : empresa;
      if (wmRel) html += '<div class="wm">' + Util.esc(wmRel) + '</div>';

      // Cabeçalho
      html += '<div class="rel-head">' +
        '<div><div class="rel-emp">' + Util.esc(empresa) + '</div><h1>Relatório de Orçamento</h1>' +
        '<div class="rel-sub">' + Util.esc(orc.nome) + '</div></div>' +
        '<div class="rel-meta">' +
          '<div><span>Nº</span> ' + Util.esc(orc.numero) + '</div>' +
          '<div><span>Cliente</span> ' + Util.esc(orc.cliente.nome || "—") + '</div>' +
          '<div><span>Obra</span> ' + Util.esc((orc.obra && orc.obra.nome) || "—") + '</div>' +
          '<div><span>' + (Orcamento.basesUsadas(orc).length > 1 ? "Bases" : "Base") + '</span> ' + Util.esc(Orcamento.basesUsadasTexto(orc)) + '</div>' +
          '<div><span>Data</span> ' + hoje + '</div>' +
          this._metaParametros(orc) +
        '</div></div>';

      // Resumo
      html += '<div class="rel-kpis">' +
        '<div><span>Custo Direto</span><b>' + Util.fmtMoeda(t.custoDireto) + '</b></div>' +
        '<div><span>BDI</span><b>' + Util.fmtPct(t.bdiPercentual) + '</b></div>' +
        '<div><span>Valor BDI</span><b>' + Util.fmtMoeda(t.bdiValor) + '</b></div>' +
        '<div class="dest"><span>Preço de Venda</span><b>' + Util.fmtMoeda(t.precoVenda) + '</b></div></div>';
      var _parcialR = Orcamento.avisoTotalParcial ? Orcamento.avisoTotalParcial(orc) : "";
      if (_parcialR) html += '<p style="color:#b42318;font-weight:700;margin:4px 0">' + Util.esc(_parcialR) + '</p>';
      /* ⚠ ADICIONAL OPCIONAL NO RELATÓRIO (revisão de 13/09/2026). O "Preço de
         Venda" deste documento é o `precoVenda` — COM as etapas marcadas como
         adicional opcional — e nada dizia isso, ao lado de uma proposta que as
         imprime fora do valor total. O número não muda (é o da planilha e do
         Excel); a etapa sai marcada e os dois subtotais saem escritos. Sem
         etapa opcional, o documento é o de antes. */
      var _opcRel = Util.arr(orc.etapas).some(function (e) { return e && e.opcional; });
      var _marcaOpc = ' <i data-opcional="1" style="font-weight:400;color:#b45309">(adicional opcional)</i>';
      if (_opcRel) html += '<p class="muted" data-nota="rel-opcional" style="font-size:11.5px;margin:-4px 0 8px">O preço de venda inclui <b>' + Util.fmtMoeda(t.precoOpcional) +
        '</b> de etapas marcadas como <b>adicional opcional</b>, que a proposta imprime fora do valor total. Valor total da proposta, sem elas: <b>' + Util.fmtMoeda(t.precoObrigatorio) + '</b>.</p>';

      // 1) Planilha SINTÉTICA
      html += '<h2 class="rel-tit">1. Planilha Sintética (por etapa)</h2>';
      html += '<table class="prop-tbl"><thead><tr><th>Cód</th><th>Etapa</th>' +
        '<th class="r">Itens</th><th class="r">Custo Direto</th><th class="r">Preço Venda</th><th class="r">Peso</th></tr></thead><tbody>';
      sint.forEach(function (s) {
        html += '<tr><td>' + Util.esc(s.codigo) + '</td><td>' + Util.esc(s.nome) + (s.opcional ? _marcaOpc : '') + '</td>' +
          '<td class="r">' + s.qtdItens + '</td><td class="r">' + Util.fmtMoeda(s.custoDireto) + '</td>' +
          '<td class="r">' + Util.fmtMoeda(s.precoVenda) + '</td><td class="r">' + Util.fmtPct(s.peso, 1) + '</td></tr>';
      });
      html += '</tbody><tfoot><tr><td colspan="3">TOTAL</td><td class="r">' + Util.fmtMoeda(t.custoDireto) +
        '</td><td class="r">' + Util.fmtMoeda(t.precoVenda) + '</td><td class="r">100%</td></tr>' +
        (_opcRel ? '<tr><td colspan="4">Adicionais opcionais (incluídos no total acima)</td><td class="r">' + Util.fmtMoeda(t.precoOpcional) + '</td><td></td></tr>' +
          '<tr><td colspan="4">Valor total da proposta (sem os adicionais opcionais)</td><td class="r">' + Util.fmtMoeda(t.precoObrigatorio) + '</td><td></td></tr>' : '') +
        '</tfoot></table>';

      // 2) Planilha ANALÍTICA (detalhada, item a item, por etapa)
      /* as seções 3 e 4 são condicionais (a analítica pode não estar carregada,
         e o quadro só existe se houve alteração) — numerar por contador evita
         o relatório sair "1, 2, 4" quando uma delas não aparece */
      var _secRel = 2;
      // Linhas da FONTE ÚNICA: o documento assinado não pode divergir do Excel
      var calc = Orcamento.calcular(orc), porItem = {}, porEtapa = [];
      /* ⚠ MESMO CASO DA PLANILHA DA TELA (ver o ⚠ em renderPlanilha): no BDI
         "final" o que sai nesta coluna é CUSTO. O Resumo Sintético (seção 1
         deste mesmo laudo) mostra o preço de venda da etapa, com o BDI
         rateado; aqui o subtotal é a soma das linhas impressas. Eram os dois
         certos com o mesmo rótulo — o documento assinado dizia "Preço Venda"
         em cima de custo, e as duas seções pareciam brigar. */
      var _rotPrecoRel = calc.bdiNoPU ? "Preço Venda" : "Preço de custo";
      html += '<h2 class="rel-tit">2. Planilha Analítica (detalhada)</h2>';
      if (!calc.bdiNoPU) html += '<p class="muted" style="font-size:11.5px;margin:-4px 0 6px">Neste orçamento o BDI incide sobre o preço final: as linhas abaixo saem a <b>custo</b> e o BDI é uma parcela única. O preço de venda por etapa está no <b>Resumo Sintético</b> (seção 1).</p>';
      /* COLUNAS EXTRAS (js/colunas.js): o relatório obedece à escolha salva no orçamento */
      var _layR = (typeof Colunas !== "undefined") ? Colunas.layout(orc) : { pubdi: false, cat: false, ref: false, nPre: 0, nPos: 0, total: 8 };
      var _catR = _layR.cat ? Colunas.categorias(orc, calc, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(orc) : null) : null;
      /* o documento diz quantos itens separaram e por quê os outros não */
      if (_catR && _catR.cobertura.sem) html += '<p class="muted" style="font-size:11.5px;margin:-2px 0 6px">Custo MO/MAT/EQ: ' + Util.esc(Colunas.textoCobertura(_catR.cobertura)) + ' (' + Util.esc(Colunas.textoMotivos(_catR.cobertura)) + '). Itens sem separação ficam com “—” e fora dos subtotais: nada é rateado.</p>';
      var _refR = _layR.ref ? Colunas.mapaReferencias(orc, calc) : {};
      var _paraR = function (h) { return String(h || "").replace(/class="num/g, 'class="r'); };
      var _totR = 8 + _layR.nPre + _layR.nPos;
      html += '<table class="prop-tbl"><thead><tr><th>Item</th><th>Código</th><th>Descrição</th><th>Un</th>' +
        '<th class="r">Qtd</th><th class="r">Custo Unit.</th>' +
        (_layR.pubdi ? '<th class="r">Preço unit. c/ BDI</th>' : '') +
        (_layR.ref ? '<th class="r">Preço ref.</th><th class="r" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA) + '">Dif. %</th>' : '') +
        '<th class="r">Custo Total</th>' +
        (_layR.cat ? '<th class="r">Custo MO</th><th class="r">Custo MAT</th><th class="r">Custo EQ</th>' : '') +
        '<th class="r">' + _rotPrecoRel + '</th></tr></thead><tbody>';
      calc.linhas.forEach(function (L) {
        porItem[L.etapaIdx + "|" + L.itemIdx] = L;
        var s2 = porEtapa[L.etapaIdx] || (porEtapa[L.etapaIdx] = { custo: 0, venda: 0 });
        s2.custo += L.custoTotal; s2.venda += L.precoTotal;
      });
      var porSubRel = {};
      Util.arr(calc.grupos).forEach(function (g) { porSubRel[g.subEtapaId] = g; });
      Util.arr(orc.etapas).forEach(function (e, ei) {
        // subtotal = soma das linhas impressas (ver comentário em renderPlanilha)
        var sm2 = porEtapa[ei] || { custo: 0, venda: 0 };
        var se = { custoDireto: Arred.valor(sm2.custo, calc.modo), precoVenda: Arred.valor(sm2.venda, calc.modo) };
        html += '<tr class="grp"><td><b>' + (ei + 1) + '</b></td><td colspan="' + (_totR - 1) + '">' + Util.esc(e.nome) + (e.opcional ? _marcaOpc : '') + '</td></tr>';
        if (!e.itens.length) html += '<tr><td colspan="' + _totR + '" class="muted">(sem itens)</td></tr>';
        var _subRelAtual = null;
        e.itens.forEach(function (it, ii) {
          var L = porItem[ei + "|" + ii] || { custoTotal: 0, precoTotal: 0, custoUnitario: 0, numero: "" };
          // cabeçalho da sub etapa (1.1) quando o bloco muda
          if ((L.subEtapaId || "") !== _subRelAtual) {
            _subRelAtual = L.subEtapaId || "";
            if (_subRelAtual) {
              var gR = porSubRel[_subRelAtual] || { numero: "", nome: "", custoTotal: 0, precoTotal: 0 };
              html += '<tr class="grp subetapa"><td style="padding-left:14px"><b>' + Util.esc(gR.numero) + '</b></td>' +
                '<td colspan="' + (5 + _layR.nPre) + '" style="padding-left:14px">' + Util.esc(gR.nome) + '</td>' +
                '<td class="r">' + Util.fmtMoeda(gR.custoTotal) + '</td>' + _paraR(UI._celulasCatSub(_layR, _catR && _catR.porSub[_subRelAtual])) + '<td class="r">' + Util.fmtMoeda(gR.precoTotal) + '</td></tr>';
            }
          }
          html += '<tr><td><b>' + (L.numero || Orcamento.itemNumero(ei, ii)) + '</b></td><td>' + Util.esc(it.codigo) + '</td><td>' + Util.esc(it.descricao) + '</td>' +
            '<td>' + Util.esc(Util.unidadeDe(it.unidade, orc)) + '</td>' +
            '<td class="r">' + Util.fmtNum(it.quantidade, 2) + '</td>' +
            '<td class="r">' + Util.fmtMoeda(L.custoUnitario) + '</td>' +
            _paraR(UI._celulasRefLinha(orc, L, _layR, _refR)) +
            '<td class="r">' + Util.fmtMoeda(L.custoTotal) + '</td>' +
            _paraR(UI._celulasCatLinha(_layR, _catR && _catR.porLinha[it.id])) +
            '<td class="r">' + Util.fmtMoeda(L.precoTotal) + '</td></tr>';
        });
        html += '<tr class="sub"><td colspan="' + (6 + _layR.nPre) + '">Subtotal ' + (ei + 1) + " · " + Util.esc(e.nome) + '</td>' +
          '<td class="r">' + Util.fmtMoeda(se.custoDireto) + '</td>' + _paraR(UI._celulasCatSub(_layR, _catR && _catR.porEtapa[ei])) + '<td class="r">' + Util.fmtMoeda(se.precoVenda) + '</td></tr>';
      });
      html += '</tbody><tfoot>';
      // BDI apartado (incidência "no preço final"): a coluna soma o CUSTO, então
      // o BDI precisa aparecer como linha própria para o rodapé fechar.
      if (!calc.bdiNoPU) {
        html += '<tr><td colspan="' + (6 + _layR.nPre) + '">Custo direto</td><td class="r">' + Util.fmtMoeda(t.custoDireto) + '</td>' + (_layR.cat ? '<td></td><td></td><td></td>' : '') + '<td class="r">' + Util.fmtMoeda(t.custoDireto) + '</td></tr>' +
          '<tr><td colspan="' + (7 + _layR.nPre + _layR.nPos) + '">BDI ' + Util.fmtPct(t.bdiPercentual) + ' (sobre o preço final)</td><td class="r">' + Util.fmtMoeda(t.bdiValor) + '</td></tr>';
      }
      html += '<tr><td colspan="' + (6 + _layR.nPre) + '">TOTAL GERAL' + this._seloPrecisao(calc.modo) + '</td><td class="r">' + Util.fmtMoeda(t.custoDireto) +
        '</td>' + _paraR(UI._celulasCatSub(_layR, _catR && _catR.total)) + '<td class="r">' + Util.fmtMoeda(t.precoVenda) + '</td></tr></tfoot></table>';
      if (_layR.cat && _catR && _catR.total.sem) html += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px"><sup>*</sup> ' + _catR.total.sem + (_catR.total.sem === 1 ? ' item não tem' : ' itens não têm') + ' analítico (sem discriminação de mão de obra, material e equipamento): fica(m) fora dos subtotais de Custo MO/MAT/EQ — nada é rateado.</p>';

      // 3) COMPOSIÇÕES E INSUMOS (analítico SINAPI) — cada composição detalhada em seus insumos
      if (typeof Analitico !== "undefined" && Analitico.carregado) {
        var vistos = {}, comps = [];
        Util.arr(orc.etapas).forEach(function (e) {
          Util.arr(e.itens).forEach(function (it) {
            if (Orcamento.ehSinapi(it.origem) && it.codigo && it.codigo !== "—" && !vistos[it.codigo]) {
              var a = Analitico.obter(it.codigo);
              if (a && Util.arr(a.insumos).length) { vistos[it.codigo] = 1; comps.push({ it: it, a: a }); }
            }
          });
        });
        if (comps.length) {
          _secRel++;
          html += '<h2 class="rel-tit">' + _secRel + '. Composições e Insumos (analítico SINAPI)</h2>';
          html += '<p class="muted" style="margin:-6px 0 10px;font-size:12px">' + comps.length +
            ' composição(ões) do orçamento, detalhada(s) em insumos, mão de obra e equipamentos — coeficientes da base SINAPI ' +
            Util.esc((Analitico.competencia || "") + (Analitico.uf ? " / " + Analitico.uf : "")) + '.</p>';
          comps.forEach(function (c) {
            var a = c.a;
            html += '<table class="prop-tbl" style="margin-bottom:12px"><thead>' +
              '<tr class="grp"><td colspan="6">' + Util.esc(c.it.codigo) + ' · ' +
              Util.esc(Util.fixEnc(a.descricao || c.it.descricao)) + ' — un. ' + Util.esc(a.unidade || c.it.unidade) + '</td></tr>' +
              '<tr><th>Tipo</th><th>Código</th><th>Insumo</th><th>Un</th><th class="r">Coef.</th><th class="r">Custo Unit.</th></tr></thead><tbody>';
            Util.arr(a.insumos).forEach(function (ins) {
              html += '<tr><td>' + (ins.tipo === "COMPOSICAO" ? "Sub-comp." : "Insumo") + '</td>' +
                '<td>' + Util.esc(ins.codigo) + '</td>' +
                '<td>' + Util.esc(Util.fixEnc(ins.descricao)) + '</td>' +
                '<td>' + Util.esc(ins.unidade) + '</td>' +
                '<td class="r">' + Util.fmtNum(ins.coeficiente, 4) + '</td>' +
                '<td class="r">' + Util.fmtMoeda(ins.custoUnitario) + '</td></tr>';
            });
            html += '<tr class="sub"><td colspan="4">Composição — MO ' + Util.fmtMoeda(a.custoMO) +
              ' · MAT ' + Util.fmtMoeda(a.custoMAT) + ' · EQ ' + Util.fmtMoeda(a.custoEQ) + '</td>' +
              '<td class="r">Custo unit.</td><td class="r">' + Util.fmtMoeda(a.custoUnitario) + '</td></tr>';
            html += '</tbody></table>';
          });
        }
      }

      /* o quadro de justificativa fecha o relatório: quem analisa lê a planilha
         primeiro e vem aqui conferir o que destoou da referência */
      var _qa = this.renderQuadroAjustes(orc, _secRel + 1);
      if (_qa) { _secRel++; html += _qa; }

      var credRel = (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "";
      /* declaração factual de conformidade de preços: um analista precisa saber
         se "não tem quadro de justificativa" quer dizer "nada foi alterado" ou
         "o relatório não mostra isso". A frase responde, e é conferível. */
      var _rAj = (typeof Ajustes !== "undefined" && Ajustes.resumo) ? Ajustes.resumo(orc) : { n: 0 };
      var _totIt = Orcamento.totais(orc).qtdItens;
      html += '<div class="rel-rod">' + (credRel ? Util.esc(credRel) + " · " : "") + hoje +
        ' · Custos ref. ' + Util.esc(Orcamento.basesUsadasTexto(orc)) +
        ' com BDI ' + Util.fmtPct(pct) + ' incluso no preço de venda.' +
        (_rAj.n
          ? ' Preços: ' + (_totIt - _rAj.n) + ' de ' + _totIt + ' itens conforme a base; <b>' + _rAj.n +
            '</b> com preço próprio, detalhado(s) no quadro de justificativa.'
          : ' Todos os ' + _totIt + ' itens seguem o preço da base, sem alteração.') +
        '</div>';
      html += '</div>';
      return html;
    },

    // ----- Aba BDI -----
    renderBdi: function (orc) {
      /* BDI manual (só percentual, sem params) NÃO pode renderizar o preset
         padrão por baixo: os campos diziam 27,03 % sob um número grande de
         20 %, e "Aplicar BDI" sem editar nada trocava o BDI do orçamento.
         Deriva os params do percentual gravado — idempotente por construção. */
      var p = orc.bdi.params;
      if (!p && orc.bdi.percentual != null && isFinite(Util.num(orc.bdi.percentual))) {
        p = Bdi.paramsParaPercentual(orc.bdi.percentual);
      }
      p = p || Bdi.paramsDoModelo("padrao");
      var modSel = orc.bdi.modeloId;
      if (!CONFIG.bdiPresets[modSel] && modSel !== "dnit") modSel = "custom";
      var campos = Bdi.PARCELAS;   /* a mesma lista da página "Composição do BDI" da proposta (js/bdi.js) */
      /* SEÇÃO DO KIT (padrão de tela, 08/10/2026): o modelo na cabeça da seção,
         os sete campos no corpo e o resultado com o [Aplicar BDI] no pé. A
         fórmula (Acórdão TCU 2.622/2013) é a linha de contexto, e o rodapé
         que repetia "ajuste e clique em Aplicar BDI" saiu. Ids (bdi-*) e o
         data-acao ficaram: App.recalcBdiPreview e App.salvarBdi os leem. */
      var modeloHtml = '<label for="bdi-modelo" class="muted" style="font-size:var(--t-micro);align-self:center">Modelo</label>' +
        '<select id="bdi-modelo" class="btn sm">' +
          Object.keys(CONFIG.bdiPresets).map(function (k) {
            return '<option value="' + k + '"' + (modSel === k ? " selected" : "") + '>' + CONFIG.bdiPresets[k].nome + '</option>';
          }).join("") +
        '<option value="dnit"' + (modSel === "dnit" ? " selected" : "") + '>DNIT (Acórdão TCU 2.622/2013)</option>' +
        '<option value="custom"' + (modSel === "custom" ? " selected" : "") + '>Personalizado</option>' +
        '</select>';
      var html = "";
      if (typeof DnitBdi !== "undefined") {
        html += '<div class="muted mb" style="font-size:var(--t-micro)"><b>DNIT · Acórdão 2.622/2013</b> — CPRB atualiza por ano (Lei 14.973/2024): ' +
          DnitBdi.cprbDoAno() + '% em ' + (new Date().getFullYear()) + ' · Selic ref. ' + Util.fmtNum(DnitBdi.selic, 2) + '% · ISS ' + Util.fmtNum(DnitBdi.tributos.iss, 2) + '%</div>';
      }
      html += '<div class="row">';
      campos.forEach(function (c) {
        html += '<div class="field"><label>' + c[1] + ' (%)</label>' +
          '<input id="bdi-' + c[0] + '" type="text" value="' + Util.fmtNum(p[c[0]], c[0] === "L" ? 4 : 2) + '"></div>';
      });
      html += '</div>';
      html += this._dicaRegimeBdi();
      html += '<div class="flex between mt" style="align-items:flex-end">' +
        '<div><div class="muted" style="font-size:var(--t-micro)">BDI resultante</div>' +
        '<div style="font-size:var(--t-tit);font-weight:var(--p-forte);color:var(--verde);font-variant-numeric:tabular-nums" id="bdi-resultado">' + Util.fmtPct(orc.bdi.percentual) + '</div></div>' +
        '<button class="btn acao-forte" data-acao="salvar-bdi">Aplicar BDI</button></div>';
      /* BDI DIFERENCIADO (Súmula TCU 253 / Acórdão 2622/2013): o edital traz um BDI menor para o FORNECIMENTO de materiais e equipamentos
         relevantes. Vazio = um BDI só, como sempre. Vale para os itens marcados com o botão "BDI" na planilha; é gravado junto com o
         [Aplicar BDI]. Só tem efeito com o BDI no preço unitário — o aviso abaixo diz isso quando a incidência é no preço final. */
      var _bd = orc.bdiDiferenciado || null, _calcBd = (_bd && Util.num(_bd.percentual) > 0) ? Orcamento.calcular(orc) : null;
      html += '<div class="row mt"><div class="field"><label for="bdi-dif">BDI diferenciado (fornecimento de materiais e equipamentos) %</label>' +
        '<input id="bdi-dif" type="text" inputmode="decimal" placeholder="vazio = BDI único" value="' + (_bd && Util.num(_bd.percentual) > 0 ? Util.fmtNum(_bd.percentual, 2) : "") +
        '" data-exibido="' + (_bd && Util.num(_bd.percentual) > 0 ? Util.fmtNum(_bd.percentual, 2) : "") + '"></div>' +
        '<div class="field muted" style="font-size:var(--t-micro);align-self:flex-end">Depois de aplicar, marque os itens de fornecimento com o botão <b>BDI</b> na planilha.</div></div>';
      if (_calcBd && _calcBd.bdiDiferenciadoIgnorado) {
        html += '<div class="alerta" style="margin:6px 0;padding:8px 10px;border-radius:6px;background:rgba(180,83,9,.10);border:1px solid rgba(180,83,9,.45);font-size:12.5px">' +
          '<b>BDI diferenciado não aplicado.</b> Há item marcado, mas o BDI deste orçamento incide sobre o preço final (parcela única). O diferenciado só vale com o BDI no preço unitário: mude a incidência em Parâmetros ou desmarque os itens.</div>';
      }
      /* ORÇAMENTO GUIADO (prévia ?previa=orcamento): esta aba é o PASSO ③ — o BDI, o cliente e as condições e o resumo dos parâmetros
         numa porta só. Fora da prévia: a seção do BDI, como sempre. */
      if (typeof OrcGuia !== "undefined" && typeof OrcGuiaUI !== "undefined" && OrcGuia.previa()) {
        return MOD().secao({ id: "og-bdi", titulo: "BDI do orçamento", sub: "Fórmula do Acórdão TCU 2.622/2013", acoesHtml: modeloHtml, corpoHtml: html }) +
          OrcGuiaUI.secaoCondicoes(orc) + OrcGuiaUI.secaoParametros(orc);
      }
      return MOD().secao({ titulo: "BDI do orçamento", sub: "Fórmula do Acórdão TCU 2.622/2013 · arredondamento, encargos e licitação ficam em Parâmetros (menu Mais)",
        acoesHtml: modeloHtml, corpoHtml: html });
    },

    // ---------- Importar base SINAPI ----------
    /* `temPropria`: existe base importada gravada para esta empresa. Ver o
       bloco no fim desta função — é a saída que faltava. */
    renderImportSinapi: function (resumo, temPropria) {
      return '' +
        '<p class="muted">Use a base SINAPI da sua região/competência. Aceita <b>JSON</b> (export do ' +
        'sinapi-fetcher) ou <b>CSV</b> com colunas Código, Descrição, Unidade e Custo.</p>' +
        '<div class="row"><div class="field"><label>Competência</label><input id="imp-comp" value="' + Util.esc(resumo.competencia || "") + '" placeholder="2026-05"></div>' +
        '<div class="field"><label>UF</label><input id="imp-uf" value="' + Util.esc(resumo.uf || "") + '" placeholder="MG"></div></div>' +
        '<div class="field"><label>Arquivo (.json / .csv)</label><input id="imp-file" type="file" accept=".json,.csv,.txt"></div>' +
        '<div class="field"><label>…ou cole o conteúdo aqui</label><textarea id="imp-text" rows="5" placeholder=\'{"mes":"2026-05","uf":"MG","dados":[...]}  ou  Codigo;Descricao;Unidade;Custo\'></textarea></div>' +
        '<div class="watermark-hint">A base fica salva por empresa e passa a ser usada na busca e no Escopo. Bases muito grandes podem ficar só na sessão atual (aviso na hora).</div>' +
        /* ⚠ A SAÍDA PRECISA EXISTIR AQUI.
           Quem importa uma base própria para de receber a atualização oficial, e
           isso é DE PROPÓSITO: o auto-update já destruiu tabela de preço
           negociada uma vez. Só que o aviso mandava "remova a base própria em
           ⬆ Importar" e esta tela não tinha como remover — `Store.apagarBaseSinapi`
           existia no store sem UMA chamada no app inteiro. O cliente ficava preso
           numa competência velha sem caminho de volta: no caso real, 8.380 itens
           contra 12.815 da oficial, ~4.400 serviços fora da busca e do Escopo. */
        (temPropria
          ? '<div class="card" style="margin-top:12px;padding:10px 12px;border-left:3px solid #c90">'
            + '<div style="font-size:13px;margin-bottom:8px">Você usa uma <b>base própria importada</b>. '
            + 'Enquanto ela estiver aqui, a atualização oficial da SINAPI não roda.</div>'
            + '<button class="btn sm" data-acao="base-oficial">' + (typeof Icones !== 'undefined' ? Icones.get('voltar', 15) : '') + ' Voltar para a SINAPI oficial</button>'
            + '<div class="muted" style="font-size:11px;margin-top:6px">Apaga só a tabela de preços importada. '
            + 'Suas <b>composições próprias</b>, orçamentos e obras não são tocados.</div></div>'
          : "");
    },

    // ---------- Agente Importador: preview + mapeamento de colunas ----------
    renderImportPreview: function (imp, semWrap) {
      var res = imp.res, mat = imp.matriz || [];
      // headerRow é índice do array SEM linhas vazias (o Importador filtra) — filtrar igual aqui,
      // senão o rótulo da coluna sai da linha errada quando há linha em branco no topo (comum no Excel).
      var matNV = mat.filter(function (r) { return r && r.some(function (c) { return String(Importador._txt(c)).trim() !== ""; }); });
      var nCols = 0; matNV.forEach(function (r) { if (r.length > nCols) nCols = r.length; });
      var hdr = (res.headerRow >= 0) ? (matNV[res.headerRow] || []) : [];
      function letra(i) { var s = ""; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
      function colLabel(i) { var h = hdr[i] != null ? String(Importador._txt(hdr[i])).trim() : ""; return letra(i) + (h ? ": " + h : ""); }
      var roles = [["item", "Nº do item"], ["fonte", "Fonte / banco"], ["codigo", "Código"], ["descricao", "Descrição"], ["unidade", "Unidade"], ["quantidade", "Quantidade"], ["custoUnit", "Custo unit."], ["custoTotal", "Custo total"]];
      function selCol(role) {
        var cur = res.colunas ? res.colunas[role[0]] : null, opts = '<option value="">— nenhuma —</option>';
        for (var i = 0; i < nCols; i++) opts += '<option value="' + i + '"' + (cur === i ? " selected" : "") + ">" + Util.esc(colLabel(i)) + "</option>";
        return '<div class="field" style="margin:0"><label style="font-size:11px">' + role[1] + '</label><select id="imp-col-' + role[0] + '">' + opts + "</select></div>";
      }
      var conf = Math.round((res.confianca || 0) * 100), corConf = conf >= 80 ? "#16a34a" : conf >= 50 ? "#f59e0b" : "#dc2626";
      var html = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px">' +
        '<span class="g-pill" style="background:' + corConf + '22;color:' + corConf + ';font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Confiança ' + conf + "%</span>" +
        '<span class="muted" style="font-size:13px">' + res.resumo.etapas + " etapas · " + res.resumo.itens + " itens" + (res.resumo.ignoradas ? " · " + res.resumo.ignoradas + " linhas ignoradas (totais/vazias)" : "") + "</span></div>";
      html += '<p class="muted" style="font-size:12.5px;margin:0 0 6px">O agente detectou o mapeamento abaixo. Se alguma coluna estiver errada, corrija e clique <b>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Reanalisar</b>.</p>';
      html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px">' + roles.map(selCol).join("") + "</div>";
      html += '<input id="imp-header" type="hidden" value="' + (res.headerRow != null ? res.headerRow : -1) + '">';
      if (res.avisos && res.avisos.length) html += '<div class="card" style="background:#fffbeb;border-color:#fde68a;padding:8px 12px;margin-bottom:12px;font-size:12.5px;color:#92400e">⚠️ ' + res.avisos.map(function (a) { return Util.esc(a); }).join("<br>⚠️ ") + "</div>";
      var prev = [], nP = 0, LIMP = 40, cortou = false;
      Util.arr(res.etapas).forEach(function (e) {
        if (nP >= LIMP) { cortou = true; return; }   // não empurra cabeçalho de etapa depois do limite (senão sobram etapas vazias)
        prev.push('<tr class="etapa-row"><td colspan="6"><b>' + Util.esc((e.codigo ? e.codigo + " · " : "") + e.nome) + "</b></td></tr>");
        Util.arr(e.itens).forEach(function (it) { if (nP >= LIMP) { cortou = true; return; } prev.push("<tr><td>" + Util.esc(it.fonte || "—") + "</td><td>" + Util.esc(it.codigo || "—") + "</td><td>" + Util.esc(it.descricao) + "</td><td>" + Util.esc(Util.unidadeExibir(it.unidade)) + '</td><td class="num">' + Util.fmtNum(it.quantidade, 2) + '</td><td class="num">' + Util.fmtMoeda(it.custoUnitario) + "</td></tr>"); nP++; });
      });
      if (cortou) prev.push('<tr><td colspan="6" class="muted" style="text-align:center">… e mais ' + Math.max(0, res.resumo.itens - nP) + ' item(ns) — mostrando os ' + nP + ' primeiros</td></tr>');
      html += '<div style="max-height:300px;overflow:auto;border:1px solid var(--linha);border-radius:8px"><table class="tbl"><thead><tr><th>Fonte</th><th>Código</th><th>Descrição</th><th>Un</th><th class="num">Qtd</th><th class="num">Custo unit.</th></tr></thead><tbody>' + (prev.join("") || '<tr><td colspan="6" class="muted">Nada detectado — ajuste o mapeamento.</td></tr>') + "</tbody></table></div>";
      html += '<p class="muted" style="font-size:11px;margin:8px 0 0"><b>Importar como orçamento</b>: itens com código SINAPI são casados na base; os demais entram com os valores da planilha. ' +
        '<b>Orçamentista</b>: casa cada item pelo código na base que a planilha indica (SINAPI, CPOS, tabela importada…), depois pela descrição, precifica na competência ativa e, sem correspondência, elabora a <b>composição própria com insumos e coeficientes</b> a partir da base analítica. Nenhum código é inventado.</p>';
      return semWrap ? html : '<div id="imp-body">' + html + "</div>";
    },

    // ---------- Escopo Inteligente: entrada ----------
    renderEscopoEntrada: function () {
      return '' +
        '<p class="muted">Cole a <b>descrição da obra</b> (texto livre / trecho do laudo) ou itens linha a linha. ' +
        'O <b>' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Estruturar com IA</b> quebra a obra em serviços, casa com as bases (SINAPI/SICRO/SUDECAP/SEINFRA/SETOP) e estima as quantidades. Nunca inventa código.</p>' +
        '<div class="field"><textarea id="esc-txt" rows="8" placeholder="Ex. (prosa livre): Reforma de banheiro 6m²: demolir revestimento antigo, novo contrapiso, assentar porcelanato no piso e paredes, instalar bacia e lavatório, impermeabilizar o box e pintar o forro...&#10;&#10;ou linha a linha:&#10;240 m2 alvenaria de bloco ceramico&#10;12 m3 concreto fck 25"></textarea></div>' +
        /* NÍVEL DE DETALHE (v1.1.219): com pouca informação, trazer o serviço
           inteiro é o certo — mas quem quer só o que escreveu tem de poder
           dizer isso. Padrão é "padrao": completo de saída viraria ruído. */
        '<div class="row" style="gap:8px;align-items:flex-end;margin-bottom:8px">' +
          '<div class="field" style="flex:1;min-width:0;margin:0"><label style="font-size:11px">Nível de detalhe</label>' +
            '<select id="esc-nivel" style="width:100%;box-sizing:border-box">' +
            Object.keys(Escopo.NIVEIS).map(function (k) {
              var N = Escopo.NIVEIS[k];
              return '<option value="' + k + '"' + (k === "padrao" ? " selected" : "") + ' title="' + Util.esc(N.ajuda) + '">' + Util.esc(N.rotulo) + '</option>';
            }).join("") + '</select></div>' +
          '<button class="btn" data-acao="escopo-planilha" title="Traz a planilha de quantitativos do arquiteto para cá — descrição, quantidade e unidade viram linhas do escopo">' +
            (typeof Icones !== 'undefined' ? Icones.get('excel', 15) : '') + ' Anexar planilha</button>' +
          '<button class="btn" data-acao="escopo-documento" title="Planta em DXF ou memorial em PDF: o sistema le as etiquetas de ambiente com area (SALA 12,50 m2) e traz para o escopo">' +
            (typeof Icones !== 'undefined' ? Icones.get('laudo', 15) : '') + ' Anexar planta/PDF</button>' +
          '<button class="btn" data-acao="escopo-memorial" title="Memorial descritivo em .docx ou .pdf: o texto inteiro vai para o campo do escopo, lido aqui no seu navegador (sem enviar nada)">' +
            (typeof Icones !== 'undefined' ? Icones.get('laudo', 15) : '') + ' Anexar memorial (.docx ou .pdf)</button>' +
        '</div>' +
        '<div id="esc-aux"></div>' +
        (UI.renderEscopoParametros ? UI.renderEscopoParametros() : '') +
        /* O CAMINHO PRINCIPAL (20/10/2026): gera e GRAVA o orçamento inteiro —
           texto e/ou parâmetros → IA em blocos → Orçamentista sem pendente.
           Os botões de antes continuam para quem quer revisar linha a linha. */
        '<div class="flex" style="gap:8px;margin-bottom:6px;flex-wrap:wrap"><button class="btn success" data-acao="escopo-completo" title="Estrutura o texto com a IA (em partes, se for grande), soma os parâmetros da obra, casa com as bases, cria composição própria para o que não existir e grava o orçamento">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Gerar orçamento completo</button>' +
        '<button class="btn primary" data-acao="escopo-ia">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Estruturar com IA e revisar</button>' +
        '<button class="btn" data-acao="escopo-analisar">Analisar linha a linha (sem IA)</button>' +
        '<button class="btn ghost" data-acao="escopo-sugerir" title="Mostra os serviços auxiliares que a boa técnica exige para o que você escreveu">Sugerir complementos</button></div>' +
        '<div class="watermark-hint"><b>Gerar orçamento completo</b> não deixa pendência: o que não existe nas bases vira <b>composição própria</b> (insumos e coeficientes da base analítica) e a dúvida vai para o relatório de conferência, pelo preço mais alto. Nunca inventamos código. (A IA roda no servidor do OrçaPRO — precisa de internet e da licença ativa; sem ela, o texto é analisado linha a linha.)</div>';
    },

    // ---------- Escopo Inteligente: resultado ----------
    renderEscopoResultado: function (analise, etapas) {
      var totalOk = analise.filter(function (l) { return l.status === "ok"; }).length;
      var temIA = analise.some(function (l) { return l.etapaSugerida; });
      var html = '<div class="flex between mb"><div><b>' + analise.length + '</b> serviços · ' +
        '<span style="color:var(--verde)">' + totalOk + ' com sugestão</span> · ' +
        '<span style="color:var(--vermelho)">' + (analise.length - totalOk) + ' pendentes</span>' +
        (temIA ? ' <button class="btn sm primary" data-acao="escopo-casar" title="A IA escolhe o código exato entre os candidatos (em lotes)" style="margin-left:8px">' + (typeof Icones !== 'undefined' ? Icones.get('alvo', 15) : '') + ' Refinar com IA</button>' : '') +
        ' <button class="btn sm success" data-acao="escopo-completo-rev" title="Gera TODOS os serviços desta lista — os pendentes viram composição própria — e grava o orçamento" style="margin-left:8px">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Gerar tudo sem pendência</button></div>' +
        '<div class="flex"><label class="muted" style="font-size:12px">Adicionar à etapa:</label>' +
        '<select id="esc-etapa" class="btn sm">' +
          (temIA ? '<option value="__por_ia__" selected>★ Criar etapas conforme a IA</option>' : '') +
          '<option value="__por_categoria__"' + (temIA ? '' : ' selected') + '>★ Criar etapas por tipo de serviço (auto)</option>' + // FASE 1.3
          etapas.map(function (e) { return '<option value="' + e.id + '">' + Util.esc(e.codigo + " " + e.nome) + '</option>'; }).join("") +
          '<option value="__nova__">+ Nova etapa "Escopo"</option>' +
        '</select></div></div>';

      html += '<table class="tbl"><thead><tr><th>Serviço detectado</th><th class="num">Qtd</th><th>Unid</th>' +
        '<th>Composição sugerida (base)</th><th>Confiança</th></tr></thead><tbody>';

      analise.forEach(function (l, idx) {
        var qtd = '<input class="cell" style="max-width:80px" data-esc-qtd="' + idx + '" value="' + Util.fmtNum(l.quantidade, 2) + '">' +
                  (l.qtdInferida ? '<div class="watermark-hint">inferida</div>' : '');
        var unid = Util.esc(l.unidade || "—");

        var sel = '<select class="btn sm" style="max-width:340px" data-esc-pick="' + idx + '">';
        if (l.candidatos.length) {
          l.candidatos.forEach(function (c, ci) {
            sel += '<option value="' + ci + '"' + (l.escolhido === ci ? " selected" : "") + '>' +
              '[' + Util.esc(c.fonte || "SINAPI") + '] ' + Util.esc(c.item.codigo + " · " + String(c.item.descricao || "").slice(0, 54)) + ' (' + c.confianca + '%)</option>';
          });
        }
        sel += '<option value="-1"' + (l.escolhido === -1 ? " selected" : "") + '>— Ignorar / pendente —</option></select>';

        var confHtml = "—";
        var marca = l.refinadoIA ? ' <span title="Código escolhido pela IA do ERP">' + (typeof Icones !== 'undefined' ? Icones.get('alvo', 15) : '') + '</span>' : '';
        if (l.escolhido > -1 && l.candidatos[l.escolhido]) {
          var c = l.candidatos[l.escolhido];
          var n = Escopo.nivel(c.confianca);
          confHtml = '<span class="pill" style="background:var(--' + n.cor + ');color:#fff">' + n.rotulo + ' ' + c.confianca + '%</span>' + marca;
        } else {
          /* ⚠ PENDENTE É ONDE O AGENTE MAIS VALE. O escopo já sabe exatamente
             o que não casou com base nenhuma — e é justamente aí que o
             orçamentista abandonava o sistema e ia para o Excel. */
          confHtml = '<span class="pill proprio">Pendente</span>' + marca +
            '<br><button class="btn sm success" data-acao="esc-elaborar" data-i="' + idx + '" ' +
            'style="margin-top:4px;font-size:11px" title="O agente monta uma composição própria a partir da composição oficial mais parecida — insumos e coeficientes reais, nunca inventados">' +
            (typeof Icones !== 'undefined' ? Icones.get('escopo', 14) : '') + ' Elaborar composição</button>';
        }

        html += '<tr><td>' + Util.esc(l.textoOriginal) + '</td>' +
          '<td class="num">' + qtd + '</td><td>' + unid + '</td>' +
          '<td data-esc-conf-cell="' + idx + '">' + sel + '</td>' +
          '<td data-esc-conf="' + idx + '">' + confHtml + '</td></tr>';
      });
      html += '</tbody></table>';
      return html;
    }
  };

  /* `extra` sai DENTRO do card, embaixo do número (v1.1.227.1). Nasceu porque
     o botão de fechar em um valor, solto entre os KPIs e a barra de abas,
     simplesmente não era encontrado — o Rogério não achou. Ali é ponto morto:
     abaixo de quatro cards grandes e acima das abas, que puxam o olho. A ação
     tem de morar no card do número que ela muda. */
  function kpi(rotulo, valor, cls, extra) {
    return '<div class="kpi ' + (cls || "") + '"><div class="rotulo">' + rotulo + '</div><div class="num">' + valor + '</div>' +
      (extra ? '<div style="margin-top:7px">' + extra + "</div>" : "") + "</div>";
  }

  /* ============================================================
   * CHÃO DE ESTILO DAS IMAGENS DO USUÁRIO
   *
   * POR QUE ISTO EXISTE — aconteceu num tablet do cliente: o logo da
   * empresa apareceu do tamanho ORIGINAL do arquivo (1200 px), cobrindo
   * meia tela, junto com a foto de perfil gigante.
   *
   * A causa NÃO foi CSS errado. Foi CSS que não CHEGOU: o nome do cache
   * do service worker ficou parado na v1.1.146 durante as v1.1.147 e
   * v1.1.148 — e a v1.1.148 é justamente a que criou `.conta-logo`,
   * `.conta-foto` e `.obra-capa`. O JS novo desenhava elementos que a
   * folha de estilo antiga não sabia dimensionar. Nenhum erro, em lugar
   * nenhum: só a tela quebrada.
   *
   * A regra que fica: imagem que vem do USUÁRIO tem tamanho desconhecido,
   * então o dimensionamento dela não pode morar SÓ no css/app.css.
   *
   * Aqui vai por <style> injetado, e NÃO por style inline em cada <img>,
   * porque inline vence media query — a primeira tentativa deste conserto
   * travou a capa da obra em 132px e comeu os 152px que ela tem no tablet
   * e no celular. Injetado, o responsivo continua funcionando.
   *
   * São as MESMAS regras do css/app.css (linhas ~1019-1040). Duplicadas de
   * propósito: se um dia mudarem lá, mude aqui junto — quem garante isso é
   * o tools/e2e-imagem-sem-css.js, que derruba as regras da folha de
   * estilo e exige que os tamanhos se mantenham.
   * ============================================================ */
  UI.chaoDeEstilo = function () {
    try {
      var d = global.document;
      if (!d || !d.head || d.getElementById("ui-chao-imagens")) return false;
      var st = d.createElement("style");
      st.id = "ui-chao-imagens";
      st.textContent = [
        ".conta-logo{height:22px;max-width:84px;width:auto;object-fit:contain;border-radius:4px;background:rgba(255,255,255,.92);padding:1px 3px;flex:none}",
        ".conta-foto{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none}",
        ".orc-card .obra-capa{margin:-24px -24px 14px;height:132px;overflow:hidden;background:var(--surface-2,#eef1f5)}",
        ".orc-card .obra-capa img{width:100%;height:100%;object-fit:cover;display:block}",
        "@media screen and (max-width:820px){.orc-card .obra-capa{height:152px}}",
        "@media screen and (max-width:620px){.conta-logo{display:none}}",
        "@media print{.orc-card .obra-capa,.conta-logo,.conta-foto{display:none!important}}"
      ].join("\n");
      d.head.appendChild(st);
      return true;
    } catch (e) { return false; }
  };
  UI.chaoDeEstilo();

  global.UI = UI;
})(window);
