/* =====================================================================
 * demo3d.js — A DEMONSTRAÇÃO 3D DO SITE (?demo=1&exemplo=casa)
 *
 * A demonstração do site precisa mostrar todas as ferramentas do 3D: a página demo-bim.html
 * abria um visualizador à parte, com dois IFC antigos. Agora ela leva para o modelador de
 * verdade (o app em ?demo=1&exemplo=casa), com a casa de referência aberta, uma tela de
 * carregamento e a faixa "Experimente".
 *
 * ⚠ REGRA DA DEMONSTRAÇÃO 3D: modela, mas não exporta. Arquivo, impressão e
 *   PDF ficam no teste grátis. A trava fica AQUI, na porta do navegador
 *   (link de download, window.open em branco/blob, window.print), e não em cada
 *   um dos mais de cem botões de exportar: botão novo nasce travado.
 *   ⚠ Vale SÓ para ?exemplo=casa. A vitrine comum (?demo=1) segue como era: o
 *   Painel de Apresentação imprime relatório a partir dela.
 *
 * Motor puro (ehDemo3d, planoClique, progresso, ehSaida, janelaProibida)
 * + fiação fina. Teste: node tools/test-demo3d.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var URL_TESTE = "https://orcaprogestao.com.br/testar";
  var RECADO = "Na demonstração você modela e navega à vontade. Salvar em arquivo, imprimir e exportar ficam no teste grátis de 7 dias.";
  var BOTOES = [
    { id: "realista", rotulo: "Realista", icone: "sol" },
    { id: "explodir", rotulo: "Explodir", icone: "camadas" },
    { id: "hidro", rotulo: "Hidrossanitário", icone: "tubo" },
    { id: "eletrica", rotulo: "Elétrica", icone: "raio" },
    { id: "planta", rotulo: "Planta baixa", icone: "planta" },
    { id: "corte", rotulo: "Corte", icone: "corte" },
    { id: "pranchas", rotulo: "Pranchas", icone: "prancha" },
    { id: "orcamento", rotulo: "Orçamento", icone: "calculadora" }
  ];

  /* ---------------------------------------------------------- motor puro */
  function ehDemo3d(qs) {
    qs = String(qs || "");
    return /[?&]demo=1(&|$)/.test(qs) && /[?&]exemplo=casa(&|$)/.test(qs);
  }

  function conhecido(id) {
    for (var i = 0; i < BOTOES.length; i++) if (BOTOES[i].id === id) return true;
    return false;
  }

  /* Uma ferramenta por vez: todo clique parte da casa como ela abriu ("voltar");
     clicar de novo no botão aceso só volta. */
  function planoClique(ativo, id) {
    if (!conhecido(id)) return { ativo: ativo || "", passos: [] };
    if (ativo === id) return { ativo: "", passos: ["voltar"] };
    return { ativo: id, passos: ["voltar", id] };
  }

  /* A barra de progresso anda por MARCOS REAIS (arquivos baixados, tela do BIM,
     casa na cena), nunca por relógio. */
  function progresso(s) {
    s = s || {};
    if (s.pronta) return { pct: 100, texto: "Pronto" };
    if (s.temModelo) return { pct: 85, texto: "Preparando as pranchas…" };
    if (s.abrindo) return { pct: 68, texto: "Montando a casa em 3D…" };
    if (s.telaBim) return { pct: 60, texto: "Abrindo a casa de referência…" };
    var total = +s.total || 0, feitos = Math.min(+s.feitos || 0, total);
    if (total > 0) return { pct: Math.round(10 + 45 * feitos / total), texto: "Carregando o modelador (" + feitos + " de " + total + ")…" };
    return { pct: 5, texto: "Preparando a demonstração…" };
  }

  /* link que entrega arquivo */
  function ehSaida(download, href) {
    return (download !== null && download !== undefined) || /^\s*(blob:|data:)/i.test(String(href || ""));
  }
  /* janela em branco/blob é por onde o app imprime e exporta; endereço de verdade abre normal */
  function janelaProibida(url, aqui) {
    var u = String(url == null ? "" : url).replace(/^\s+/, "");
    return u === "" || /^(about:blank|blob:|data:)/i.test(u) || janelaDoApp(u, aqui);
  }
  /* ⚠ revisão 1.2.613, item 5: o próprio app em outra janela ("3D em outra janela", js/janelas.js) é esta página com uma rota depois do #, SEM o ?demo=1: abria
     fora da demonstração, sem a casa e sem a trava ("Esta obra não foi encontrada"). aqui = window.location */
  function janelaDoApp(u, aqui) {
    var i = u.indexOf("#");
    if (i < 0 || !aqui) return false;
    return u.slice(0, i).split("?")[0] === aqui.protocol + "//" + aqui.host + aqui.pathname;
  }

  /* -------------------------------------------------------------- estado */
  var est = { ligada: false, ativo: "", camera: null, pronta: false, pct: 0, timer: null, promessa: null, t0: 0, fazendo: false };

  function ativa() { var A = global.App; return !!(A && A._demo && A._demoCasa); }

  /* --------------------------------------------------- trava de exportação */
  function recadoNaTela(doc) {
    /* ⚠ depois do tique: o exportador costuma dizer "arquivo baixado" logo em
       seguida — esse recado mentiria, então sai antes do nosso. Vale para TODA
       vez (o "em lote" baixa vários): limpa e deixa um recado só na tela. */
    global.setTimeout(function () {
      try { var c = doc && doc.getElementById("toasts"); if (c) while (c.firstChild) c.removeChild(c.firstChild); } catch (e) {}
      try { global.UI.toast(RECADO, "aviso", 8000); } catch (e2) {}
    }, 30);
  }

  function instalarTrava(win) {
    win = win || global;
    if (win.__demo3dTrava) return false;
    var doc = win.document, P = win.HTMLAnchorElement && win.HTMLAnchorElement.prototype;
    if (!doc || !P) return false;
    win.__demo3dTrava = true;
    function barrar() { recadoNaTela(doc); }
    function saida(a) { return !!a && !!a.getAttribute && ehSaida(a.getAttribute("download"), a.getAttribute("href")); }

    /* link solto, fora da página (o jeito dos exportadores) */
    var clicar = P.click, despachar = P.dispatchEvent;
    P.click = function () { if (saida(this)) { barrar(); return; } return clicar.apply(this, arguments); };
    P.dispatchEvent = function (ev) { if (ev && ev.type === "click" && saida(this)) { barrar(); return false; } return despachar.apply(this, arguments); };
    /* link que a pessoa toca na tela */
    doc.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (saida(a)) { e.preventDefault(); e.stopPropagation(); barrar(); }
    }, true);

    win.print = function () { barrar(); };
    var abrir = win.open;
    win.open = function (url) {
      if (!janelaProibida(url, win.location)) return abrir.apply(win, arguments);
      barrar();
      var doApp = janelaDoApp(String(url == null ? "" : url), win.location);
      /* ⚠ janela de mentira, e não null: com null quem chamou diria "libere os
         pop-ups", e o problema não é esse */
      var d = null;
      try { d = doc.implementation.createHTMLDocument(""); } catch (e) {}
      var nada = function () {};
      /* a do app nasce "fechada" (quem vigia a janela para de vigiar) e marcada: js/janelas.js não anuncia que ela abriu */
      return { closed: doApp, demo3dBarrada: true, document: d, location: { href: "" }, focus: nada, print: nada, close: nada, addEventListener: nada, removeEventListener: nada, postMessage: nada };
    };
    /* impressão por quadro escondido (js/andaimeui.js): a captura chega antes do onload de quem criou */
    doc.addEventListener("load", function (e) {
      var f = e.target;
      if (f && f.tagName === "IFRAME") { try { f.contentWindow.print = function () { barrar(); }; } catch (x) {} }
    }, true);
    return true;
  }

  /* -------------------------------------------------------------- telas */
  function embutida() { try { return global.top !== global.self; } catch (e) { return true; } }
  function apertada() { return embutida() || (global.innerWidth || 0) < 900 || (global.innerHeight || 0) < 700; }
  function ico(n) { try { return global.Icones ? global.Icones.get(n, 16) : ""; } catch (e) { return ""; } }

  function estilo(doc) {
    if (doc.getElementById("demo3d-css")) return;
    var s = doc.createElement("style");
    s.id = "demo3d-css";
    s.textContent =
      "#demo3d-carregando{position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;background:#0b1a2b;color:#dbe8f5;font-family:Inter,system-ui,sans-serif}" +
      "#demo3d-carregando b{font-size:20px}#demo3d-carregando .d3-trilho{width:min(360px,80vw);height:8px;border-radius:99px;background:#24435f;overflow:hidden}" +
      "#demo3d-carregando .d3-barra{height:100%;width:5%;background:#16a34a;border-radius:99px;transition:width .3s}#demo3d-carregando .d3-tx{font-size:13px;color:#b7c9dd}" +
      "#demo3d-carregando button{min-height:40px;padding:8px 16px;border-radius:10px;border:1px solid #2e6f9e;background:transparent;color:#dbe8f5;font-weight:600;cursor:pointer}" +
      "#demo3d-faixa{position:fixed;left:50%;transform:translateX(-50%);bottom:58px;z-index:900;display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:6px;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;padding:8px 10px;border-radius:14px;background:rgba(11,26,43,.95);border:1px solid #2e6f9e;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif}" +
      "#demo3d-faixa .d3-tit{color:#9fc7ee;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:0 4px}" +
      "#demo3d-faixa button,#demo3d-faixa a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 11px;border-radius:10px;border:1px solid #2e6f9e;background:transparent;color:#e8f1fa;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none;white-space:nowrap}" +
      "#demo3d-faixa button:hover{background:#163552}#demo3d-faixa button[aria-pressed=true]{background:#1F6FD1;border-color:#5AA2F0;color:#fff}" +
      "#demo3d-faixa a{background:#15803d;border-color:#22c55e;color:#fff}#demo3d-faixa a.d3-abrir{background:transparent;border-color:#2e6f9e}#demo3d-faixa :focus-visible{outline:2px solid #fff;outline-offset:2px}" +
      /* janela média (o quadro do site tem 540 de altura): uma linha só, compacta, sem cobrir o 3D */
      "@media (max-width:1320px){#demo3d-faixa{gap:4px;padding:5px 6px}#demo3d-faixa .d3-tit{display:none}#demo3d-faixa button,#demo3d-faixa a{gap:4px;padding:5px 8px;min-height:34px;font-size:12px}}" +
      "@media (max-width:1180px){#demo3d-faixa button svg{display:none}}" +
      /* celular: TODAS as ferramentas à vista, em grade — fila com rolagem escondia metade */
      "@media (max-width:760px){#demo3d-faixa{left:6px;right:6px;transform:none;width:auto;max-width:none;bottom:6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}#demo3d-faixa button,#demo3d-faixa a{justify-content:center;min-height:40px;padding:4px;font-size:11px;white-space:normal;line-height:1.15;text-align:center}#demo3d-faixa a{grid-column:1/-1}}";
    /* celular: o título e o seletor de obra da tela do BIM não servem à demonstração e tiravam 130 px do 3D */
    s.textContent += "@media (max-width:760px){body.demo3d #main .tela-head{display:none}}";
    doc.head.appendChild(s);
    if (doc.body.classList) doc.body.classList.add("demo3d");
  }

  function telaCarregando(doc) {
    var t = doc.getElementById("demo3d-carregando");
    if (t) return t;
    t = doc.createElement("div");
    t.id = "demo3d-carregando";
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    t.innerHTML = '<b>NativBIM — demonstração</b><div class="d3-trilho" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="5"><div class="d3-barra"></div></div><div class="d3-tx">Preparando a demonstração…</div>';
    doc.body.appendChild(t);
    return t;
  }

  function pintarProgresso(p) {
    var doc = global.document, t = doc && doc.getElementById("demo3d-carregando");
    if (!t) return;
    est.pct = Math.max(est.pct, p.pct);   /* a barra nunca anda para trás */
    t.querySelector(".d3-barra").style.width = est.pct + "%";
    t.querySelector(".d3-trilho").setAttribute("aria-valuenow", String(est.pct));
    t.querySelector(".d3-tx").textContent = p.texto;
  }

  function tirarCarregando() {
    var t = global.document && global.document.getElementById("demo3d-carregando");
    if (t && t.parentNode) t.parentNode.removeChild(t);
  }

  function falhou(motivo) {
    var doc = global.document, t = doc && doc.getElementById("demo3d-carregando");
    parar();
    if (!t) return;
    t.setAttribute("role", "alert");
    t.innerHTML = '<b>Não consegui abrir a demonstração.</b><div class="d3-tx"></div><button type="button" data-d3="repetir">Tentar de novo</button>';
    t.querySelector(".d3-tx").textContent = motivo;
    t.querySelector("button").onclick = function () { global.location.reload(); };
  }

  function faixa(doc) {
    var f = doc.getElementById("demo3d-faixa");
    if (f) return f;
    f = doc.createElement("div");
    f.id = "demo3d-faixa";
    f.setAttribute("role", "toolbar");
    f.setAttribute("aria-label", "Experimente as ferramentas");
    var h = '<span class="d3-tit">Experimente</span>';
    BOTOES.forEach(function (b) { h += '<button type="button" data-d3="' + b.id + '" aria-pressed="false">' + ico(b.icone) + b.rotulo + "</button>"; });
    h += '<a href="' + URL_TESTE + '" target="_blank" rel="noopener">Testar 7 dias grátis</a>';
    /* dentro do quadro das páginas do site: a porta para ver em tamanho inteiro */
    if (embutida()) h += '<a class="d3-abrir" href="' + String(global.location.href).replace(/"/g, "%22") + '" target="_blank" rel="noopener">Tela cheia</a>';
    f.innerHTML = h;
    f.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("button[data-d3]") : null;
      if (b) clicar(b.getAttribute("data-d3"));
    });
    doc.body.appendChild(f);
    return f;
  }

  function pintarFaixa() {
    var doc = global.document, f = doc && doc.getElementById("demo3d-faixa");
    if (!f) return;
    var bs = f.querySelectorAll("button[data-d3]");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-d3") === est.ativo ? "true" : "false");
  }

  /* --------------------------------------------------------- ferramentas */
  function chavesDe(disciplina) {
    var B = global.BIM, lista = B.elementos || [], out = [], i;
    for (i = 0; i < lista.length; i++) if (lista[i].disciplina === disciplina) out.push(B.chaveDe(lista[i]));
    return out;
  }

  function registroDe(origem) {
    var BF = global.BimFolhaUI, regs = (BF && BF.registros) ? BF.registros() : [], i;
    for (i = 0; i < regs.length; i++) if (regs[i] && regs[i].origem === origem && (regs[i].folhas || []).length) return regs[i];
    return null;
  }

  var PASSOS = {
    voltar: function () {
      var B = global.BIM, Sh = global.BimShell, doc = global.document;
      if (Sh && Sh.abrirDoc) Sh.abrirDoc("3d");
      var x = doc && doc.querySelector('#bim-drawer [data-gacao="bim-drawer-fechar"]');
      var gaveta = doc && doc.getElementById("bim-drawer");
      if (x && gaveta && gaveta.offsetParent !== null) x.click();
      try { if (B.corteEstado && B.corteEstado() && B.corteEstado().on) B.corte(false); } catch (e1) {}
      try { B.explodirMontar({ agora: true }); } catch (e2) {}
      B.restaurarVisibilidade();
      try { B.sistema(false); } catch (e3) {}
      if (est.estiloMudado) { est.estiloMudado = false; B.estiloVisual("sombreado", { naoGravar: true }); }
      if (est.camera) B.aplicarVista({ camera: est.camera }, {});
    },
    realista: function () { est.estiloMudado = true; global.BIM.estiloVisual("realista", { naoGravar: true }); },
    explodir: function () {
      var r = global.BIM.explodir();
      if (r && r.ok === false) throw new Error(r.motivo || "vista explodida indisponível");
    },
    hidro: function () {
      var c = chavesDe("hidraulica");
      if (!c.length) throw new Error("a casa ainda não trouxe as peças do hidrossanitário");
      global.BIM.isolarChaves(c);
      global.BIM.sistema(true);
      /* em tela pequena a legenda das cores cobriria a própria tubulação: fica só a cor */
      if (apertada()) {
        var x = global.document.querySelector('[data-sx="fechar"]');
        if (x && x.parentNode && x.parentNode.parentNode) x.parentNode.parentNode.style.display = "none";
      }
    },
    eletrica: function () {
      var c = chavesDe("eletrica");
      if (!c.length) throw new Error("a casa ainda não trouxe as peças da elétrica");
      global.BIM.isolarChaves(c);
    },
    planta: function () {
      var Sh = global.BimShell, docs = (Sh && Sh._estado && Sh._estado.docs) || [], i, alvo = null;
      for (i = 0; i < docs.length; i++) if (/^d2p-/.test(docs[i].id)) { alvo = docs[i].id; break; }
      if (alvo) Sh.abrirDoc(alvo); else Sh.executar("planta");
    },
    corte: function () { global.BIM.corte(true); },
    pranchas: function () {
      var r = registroDe("arq") || registroDe("hidro") || registroDe("folhas");
      if (!r) throw new Error("as pranchas ainda estão sendo preparadas");
      /* a 2ª do jogo de arquitetura é a planta baixa; a 1ª é situação */
      var f = r.folhas[r.folhas.length > 1 ? 1 : 0];
      if (!global.BimFolhaUI.abrir("fl-" + r.id + "--" + f.id)) throw new Error("não consegui abrir a folha");
    },
    orcamento: function () {
      global.BimShell.executar("orc-modelo");
      var O = global.OrcModeloUI;
      if (O && O.carregarBase) O.carregarBase(function () { if (est.ativo === "orcamento") O.renderPainel(); });
    }
  };

  function clicar(id) {
    if (est.fazendo || !est.pronta) return false;
    var p = planoClique(est.ativo, id);
    if (!p.passos.length) return false;
    est.fazendo = true;
    est.ativo = p.ativo;
    pintarFaixa();
    var ok = true;
    for (var i = 0; i < p.passos.length; i++) {
      try { PASSOS[p.passos[i]](); }
      catch (e) {
        ok = false; est.ativo = ""; pintarFaixa();
        try { global.UI.toast("Não consegui abrir essa ferramenta agora: " + (e && e.message || e) + ".", "erro", 6000); } catch (eT) {}
        break;
      }
    }
    est.fazendo = false;
    return ok;
  }

  /* ------------------------------------------------------------ abertura */
  function parar() { if (est.timer) { global.clearInterval(est.timer); est.timer = null; } }

  function concluir() {
    var U = global.BimProjetosUI, B = global.BIM;
    parar();
    try { if (U._faixaReferencia) U._faixaReferencia(false); } catch (e) {}   /* a faixa "Experimente" toma o lugar */
    try { est.camera = B.cameraAtual(); } catch (e2) {}
    est.pronta = true;
    pintarProgresso(progresso({ pronta: true }));
    faixa(global.document);
    pintarFaixa();
    global.setTimeout(tirarCarregando, 250);
  }

  function tique() {
    var U = global.BimProjetosUI, B = global.BIM, C = global.Carregar;
    var info = (C && C.info) ? C.info("bim") : {};
    if (info.erro) { falhou("Faltou baixar: " + info.erro.join(", ") + ". Confira a conexão."); return; }
    var montado = !!(U && U._G && B && B.abrirBytes);
    var s = { total: info.total, feitos: info.feitos, telaBim: montado, abrindo: !!est.promessa };
    try { s.temModelo = !!(est.promessa && B && B.modelos && B.modelos.length); } catch (e) {}
    pintarProgresso(progresso(s));
    if (montado && !est.promessa) {
      est.promessa = U.abrirReferencia({ silencioso: true }).then(function (ok) {
        if (ok) concluir(); else falhou("A casa de exemplo não abriu.");
      }, function (e) { falhou(String(e && e.message || e)); });
    }
    if (!est.pronta && Date.now() - est.t0 > 180000) falhou("Demorou demais para carregar.");
  }

  function iniciar() {
    var doc = global.document;
    if (!doc || !doc.body || est.ligada) return false;
    est.ligada = true;
    est.t0 = Date.now();
    estilo(doc);
    telaCarregando(doc);
    est.timer = global.setInterval(tique, 200);
    return true;
  }

  var Demo3d = {
    URL_TESTE: URL_TESTE, RECADO: RECADO, BOTOES: BOTOES,
    ehDemo3d: ehDemo3d, planoClique: planoClique, progresso: progresso, ehSaida: ehSaida, janelaProibida: janelaProibida,
    instalarTrava: instalarTrava, ativa: ativa, iniciar: iniciar, clicar: clicar,
    estado: function () { return { ativo: est.ativo, pronta: est.pronta, pct: est.pct }; }
  };
  global.Demo3d = Demo3d;
  if (typeof module !== "undefined" && module.exports) module.exports = Demo3d;
})(typeof window !== "undefined" ? window : this);
