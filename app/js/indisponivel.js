/* =====================================================================
 * indisponivel.js — O MOTIVO DO BOTÃO APAGADO APARECE TAMBÉM NO CLIQUE.
 *
 * Pedido do RT da RA (24/12/2026): o que não dá para usar fica meio transparente "e fala lá o motivo". O `title` só
 * aparece para quem para o mouse em cima (e nunca no toque); quem clica no botão apagado não recebia nada.
 *
 * Um ajudante só, para o sistema inteiro. ⚠ Botão `disabled` NÃO recebe `click` nem `mousedown` no Chrome, mas o
 * `pointerdown` chega ao `window` na captura, com o alvo no botão (ou no filho dele) — medido no navegador sem tela.
 * ⚠ Sem motivo gravado no botão, não mostra nada: nunca se inventa um.
 *
 * TODA TRAVA PRECISA DE PORTA: quando a tela sabe resolver (a Laje no corte se desenha na planta), ela registra em
 * `Indisponivel.porta(fn)` uma função (botão apagado) → { rotulo, fn } ou null, e o balão ganha um botão que faz aquilo.
 * Teste: node tools/test-bimdisponivel.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var DURA_MS = 4000, DURA_ACAO_MS = 9000;   /* com botão, dá tempo de ler e chegar nele com o mouse */
  var SELETOR = "button:disabled, [aria-disabled=\"true\"]";
  var ATRIBUTOS = ["data-motivo", "data-bcx-motivo", "data-fx-title", "title"];

  var balao = null, timer = 0, portas = [];

  var Indisponivel = {
    /* o motivo gravado no botão ("" = nenhum) */
    motivoDe: function (el) {
      if (!el || !el.getAttribute) return "";
      for (var i = 0; i < ATRIBUTOS.length; i++) {
        var t = String(el.getAttribute(ATRIBUTOS[i]) || "").replace(/^\s+|\s+$/g, "");
        if (t) return t;
      }
      return "";
    },
    /* o botão apagado em que o ponteiro caiu (null = não é um) */
    alvoDe: function (no) {
      while (no && no.nodeType !== 1) no = no.parentNode;
      return no && no.closest ? no.closest(SELETOR) : null;
    },
    /* onde o balão cabe: embaixo do botão; sem lugar, em cima; nunca para fora da tela */
    posicao: function (botao, balaoW, balaoH, telaW, telaH) {
      var x = botao.left + botao.width / 2 - balaoW / 2, y = botao.bottom + 6;
      x = Math.max(6, Math.min(x, telaW - balaoW - 6));
      if (y + balaoH > telaH - 6) y = Math.max(6, botao.top - balaoH - 6);
      return { x: Math.round(x), y: Math.round(y) };
    },
    esconder: function () {
      if (timer) { clearTimeout(timer); timer = 0; }
      if (balao && balao.parentNode) balao.parentNode.removeChild(balao);
      balao = null;
    },
    /* `fn(botão apagado)` devolve { rotulo, fn } quando a tela sabe levar a pessoa aonde a ferramenta funciona */
    porta: function (fn) { if (typeof fn === "function" && portas.indexOf(fn) < 0) portas.push(fn); return portas.length; },
    acaoDe: function (alvo) {
      for (var i = 0; i < portas.length; i++) {
        var a = null;
        try { a = portas[i](alvo); } catch (e) { a = null; }   /* porta com erro não tira o motivo da pessoa */
        if (a && a.rotulo && typeof a.fn === "function") return a;
      }
      return null;
    },
    mostrar: function (alvo, texto, acao) {
      var d = global.document;
      if (!d || !alvo || !texto) return null;
      this.esconder();
      var b = d.createElement("div"), self = this;
      b.className = "indisp-balao";
      b.setAttribute("role", "status");
      b.textContent = texto;
      if (acao) {
        var ir = d.createElement("button");
        ir.type = "button"; ir.className = "indisp-ir"; ir.textContent = acao.rotulo;
        ir.onclick = function (ev) { if (ev) ev.stopPropagation(); self.esconder(); acao.fn(); };
        b.classList.add("indisp-com-acao");
        b.appendChild(ir);
        /* com o mouse em cima ele não some no meio do caminho */
        b.onpointerenter = function () { if (timer) { clearTimeout(timer); timer = 0; } };
        b.onpointerleave = function () { if (balao === b && !timer) timer = setTimeout(function () { self.esconder(); }, DURA_MS); };
      }
      /* dentro de uma janela modal o balão tem de nascer no corpo mesmo assim: o z-index dele passa o da janela */
      this._cores(b, alvo);
      d.body.appendChild(b);
      var p = this.posicao(alvo.getBoundingClientRect(), b.offsetWidth, b.offsetHeight, global.innerWidth || 1200, global.innerHeight || 800);
      b.style.left = p.x + "px";
      b.style.top = p.y + "px";
      balao = b;
      timer = setTimeout(function () { self.esconder(); }, acao ? DURA_ACAO_MS : DURA_MS);
      return b;
    },
    /* dentro do modelador o balão veste as cores do painel dele (no tema escuro do BIM os tokens do app continuam claros) */
    _cores: function (b, alvo) {
      var raiz = alvo.closest ? alvo.closest(".bim-revit") : null;
      if (!raiz || !global.getComputedStyle) return;
      var cs = global.getComputedStyle(raiz), pega = function (n) { return String(cs.getPropertyValue(n) || "").replace(/^\s+|\s+$/g, ""); };
      var fundo = pega("--rv-painel-bg"), tinta = pega("--rv-painel-tx"), linha = pega("--rv-linha-forte");
      if (fundo && tinta) { b.style.background = fundo; b.style.color = tinta; }
      if (linha) b.style.borderColor = linha;
    },
    aoApertar: function (ev) {
      if (balao && ev && ev.target && balao.contains && balao.contains(ev.target)) return;   /* o clique no botão do próprio balão */
      if (balao) this.esconder();
      if (ev && ev.button > 0) return;
      var alvo = this.alvoDe(ev && ev.target);
      if (!alvo) return;
      var texto = this.motivoDe(alvo);
      if (texto) this.mostrar(alvo, texto, this.acaoDe(alvo));
    },
    ligar: function () {
      if (this._ligado || !global.addEventListener || !global.document) return false;
      this._ligado = true;
      var self = this;
      global.addEventListener("pointerdown", function (ev) { self.aoApertar(ev); }, true);
      global.addEventListener("keydown", function (ev) { if (ev.key === "Escape") self.esconder(); }, true);
      global.addEventListener("scroll", function () { self.esconder(); }, true);
      return true;
    }
  };

  global.Indisponivel = Indisponivel;
  Indisponivel.ligar();
  if (typeof module !== "undefined" && module.exports) module.exports = Indisponivel;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
