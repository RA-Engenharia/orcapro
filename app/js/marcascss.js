/* =====================================================================
 * MARCAS PARA O CSS: o que as folhas de estilo perguntavam com `:has()`.
 *
 * O DEFEITO (medido em 29/12/2026, planta aberta, mouse passeando):
 *   as folhas tinham regras como `html:has(body.bim-app .bim-revit…) …`,
 *   `.app:has(.ov-cena) …` e `.rv-palco:has(…) …`. Com o `:has()` preso no
 *   topo da página, QUALQUER peça que entra ou sai da tela (o realce azul do
 *   mouse sobre a parede, uma dica, um contador) obriga o navegador a
 *   perguntar de novo se a resposta mudou e a recalcular o estilo da página
 *   INTEIRA: 885 elementos por movimento do mouse, 5 ms aqui e bem mais num
 *   notebook. É o "delay" que se sente em tudo e que nenhum perfil de script
 *   mostra, porque o tempo é do estilo, não do JavaScript.
 *   60 movimentos do mouse: 310 ms de estilo antes, 9 ms sem o `:has()`.
 *
 * O QUE ESTE ARQUIVO FAZ: responde às mesmas perguntas UMA vez, quando a
 *   resposta muda de verdade, e escreve a resposta como atributo `data-mk-*`
 *   no elemento que a regra enfeita. O CSS lê o atributo.
 *
 * ⚠ REGRA NOVA: não escreva `:has()` com html, body, .app, .bim-revit,
 *   .rv-palco, table ou .tela-head na frente. Ponha a pergunta em REGRAS e
 *   use o atributo. tools/test-marcascss.js reprova quem voltar.
 * ⚠ a especificidade foi mantida: por isso o atributo aparece repetido no CSS
 *   (`html[data-mk-bim][data-mk-bim]`) e com `:not(b)` no fim. Não "limpe":
 *   a ordem da cascata muda e o tema do BIM perde para o do app.
 *
 * Exporta o global `MarcasCss`.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* quando existe `tem`, o ancestral `alvo` dele ganha `attr` */
  var REGRAS = [
    { attr: "data-mk-cena", alvo: ".app", tem: ".ov-cena" },
    { attr: "data-mk-compra", alvo: "table.tbl", tem: '[data-gacao="doc-compra"]' },
    { attr: "data-mk-compra", alvo: "td", tem: 'td > [data-gacao="doc-compra"]' },
    { attr: "data-mk-obra", alvo: ".tela-head", tem: '[data-gacao="bim-troca-obra"]' },
    { attr: "data-mk-delim", alvo: ".rv-palco", tem: '.bim-tela-delim[data-ativa="1"], .bim-grade[data-quadros] > .bim-tela-delim' },
    { attr: "data-mk-ferr", alvo: ".rv-palco", tem: ".d2-vista-tela[data-a7-ferr]" },
    { attr: "data-mk-sub", alvo: ".bim-revit", tem: '.bbo[data-bbo-sub]:not([data-bbo-sub=""])' },
    { attr: "data-mk-selo", alvo: "body", tem: '.bim-revit:not([data-rv-foco="1"]) .rv-status .selo-versao' },
    { attr: "data-mk-selotopo", alvo: "body", tem: "#topbar .selo-versao" }
  ];
  /* só o que contém uma destas peças pode mudar alguma resposta: o realce do mouse, que entra e sai o tempo todo, não passa daqui */
  var GATILHO = '.bim-revit,.app,.ov-cena,.selo-versao,.bbo,.d2-vista-tela,.bim-tela-delim,.bim-grade,[data-gacao="doc-compra"],[data-gacao="bim-troca-obra"]';
  var ATRIBUTOS = ["class", "data-rv-tema", "data-rv-foco", "data-ativa", "data-quadros", "data-a7-ferr", "data-bbo-sub"];

  function por(el, nome, v) {
    if (!el) return;
    if (v == null || v === "") { if (el.hasAttribute(nome)) el.removeAttribute(nome); }
    else if (el.getAttribute(nome) !== v) el.setAttribute(nome, v);
  }

  /* o tema do BIM, visto pelas janelas que ficam FORA dele (menu, modal, janela destacada): vai no <html> */
  function estadoBim(doc) {
    var r = { bim: "", app: "", escuro: "" }, L = doc.querySelectorAll(".bim-revit"), i, e, t;
    for (i = 0; i < L.length; i++) {
      e = L[i]; t = e.getAttribute("data-rv-tema") === "escuro" ? "escuro" : "claro";
      if (t === "escuro") r.escuro = "1";
      if (!e.classList.contains("bim-pele-revit") && r.bim !== "escuro") r.bim = t;
    }
    if (r.bim && doc.body && doc.body.classList.contains("bim-app")) r.app = r.bim;
    return r;
  }

  function avaliar(doc) {
    var raiz = doc && doc.documentElement; if (!raiz) return;
    var b = estadoBim(doc), i, j, R, A, T, novos;
    por(raiz, "data-mk-bim", b.bim); por(raiz, "data-mk-app", b.app); por(raiz, "data-mk-esc", b.escuro);
    for (i = 0; i < REGRAS.length; i++) {
      R = REGRAS[i]; T = doc.querySelectorAll(R.tem); novos = [];
      for (j = 0; j < T.length; j++) { A = T[j].parentNode && T[j].parentNode.closest ? T[j].parentNode.closest(R.alvo) : null; if (A && novos.indexOf(A) < 0) novos.push(A); }
      A = doc.querySelectorAll(R.alvo + "[" + R.attr + "]");
      for (j = 0; j < A.length; j++) if (novos.indexOf(A[j]) < 0) A[j].removeAttribute(R.attr);
      for (j = 0; j < novos.length; j++) por(novos[j], R.attr, "1");
    }
  }

  function interessa(reg) {
    var i, n, L;
    if (reg.type === "attributes") return reg.target === reg.target.ownerDocument.body || (reg.target.matches && reg.target.matches(GATILHO));
    for (L = reg.addedNodes, i = 0; i < L.length; i++) { n = L[i]; if (n.nodeType === 1 && (n.matches(GATILHO) || (n.firstElementChild && n.querySelector(GATILHO)))) return true; }
    for (L = reg.removedNodes, i = 0; i < L.length; i++) { n = L[i]; if (n.nodeType === 1 && (n.matches(GATILHO) || (n.firstElementChild && n.querySelector(GATILHO)))) return true; }
    return false;
  }

  var obs = null;
  function ligar(doc) {
    doc = doc || global.document; if (!doc || !doc.documentElement || obs) return !!obs;
    avaliar(doc);
    if (typeof global.MutationObserver !== "function") return false;
    /* o aviso chega ANTES da pintura (microtarefa): a tela não pisca com o estilo errado */
    obs = new global.MutationObserver(function (regs) {
      for (var i = 0; i < regs.length; i++) if (interessa(regs[i])) { avaliar(doc); return; }
    });
    obs.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ATRIBUTOS });
    return true;
  }

  var MarcasCss = { REGRAS: REGRAS, GATILHO: GATILHO, avaliar: avaliar, estadoBim: estadoBim, interessa: interessa, ligar: ligar };
  global.MarcasCss = MarcasCss;
  if (typeof module !== "undefined" && module.exports) module.exports = MarcasCss;
  if (global.document && global.document.documentElement) ligar(global.document);
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
