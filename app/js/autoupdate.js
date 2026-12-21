/* =====================================================================
 * autoupdate.js — Atualização AUTOMÁTICA e silenciosa (sem pedir nada).
 * Conversa com o servidor local (server/static.js):
 *   GET  /__update/check  -> { temAtualizacao, instalada, disponivel, notas }
 *   POST /__update/apply  -> baixa e extrai a nova versão por cima
 *
 * Política (21/11/2026): havendo versão nova, o app BAIXA E INSTALA sozinho em
 * segundo plano (o servidor confere arquivo por arquivo e troca a versão de uma
 * vez — server/static.js, "ATUALIZAÇÃO CONFERIDA"); a página NÃO recarrega
 * sozinha.
 * ⚠ SEM FAIXA, SEM JANELA (pedido do Rogério, 20/12/2026): "não precisa mais
 * mostrar para os usuários que está atualizando — simplesmente atualiza ao abrir
 * novamente, ou tem um símbolo de atualizar onde mostra a versão". A faixa
 * #opr-upd ("Nova versão pronta — Aplicar agora / Ao reabrir") saiu. Quem
 * mostra o estado é o SELO DA VERSÃO ("v1.2.591", ver seloHtml): com versão
 * nova pronta ele ganha o símbolo ↻; clicar nele aplica na hora (mesmo caminho
 * seguro do antigo "Aplicar agora"); não clicar = a versão entra na próxima
 * abertura do programa. Ninguém precisa baixar nada. Falhou (offline, servidor
 * fora)? Silencioso — tenta de novo na próxima verificação/boot.
 * Até a 1.2.427 a página recarregava sozinha no "momento seguro" e isso virava
 * laço durante o reinício do servidor (roteiro em agendarRecarga).
 * Os dados do cliente ficam no navegador (localStorage/IndexedDB) — a troca
 * de arquivos não os toca.
 * ===================================================================== */
(function (global) {
  "use strict";

  var estilosInjetados = false;
  var aplicando = false;          // evita apply duplo (boot + verificação periódica)
  var recarregarPendente = false; // update aplicado no disco, aguardando momento seguro
  var ultimaInteracao = 0;        // último keydown/pointerdown — mede ociosidade REAL

  // higiene: limpa a chave do fluxo ANTIGO de "agora não" (v1), que não existe mais.
  // ⚠ A chave do fluxo atual é OUTRA (:v2) de propósito — usar o mesmo nome fazia
  // esta linha apagar a escolha do usuário a cada boot, e o aviso de versão nova
  // voltava em TODA abertura do app.
  try { localStorage.removeItem("orcapro:update:adiada"); } catch (e) {}
  try {
    document.addEventListener("keydown", function () { ultimaInteracao = Date.now(); }, true);
    document.addEventListener("pointerdown", function () { ultimaInteracao = Date.now(); }, true);
  } catch (e) {}

  function injetarEstilos() {
    if (estilosInjetados) return; estilosInjetados = true;
    /* só o girador da tela "Buscando a versão mais nova…" (botão manual do menu da conta). A faixa #opr-upd saiu (20/12/2026);
       o estilo do SELO fica em css/app.css (.selo-versao), junto do da barra de cima. */
    var css =
      ".opr-sp{width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:oprSpin .8s linear infinite;flex:none}" +
      "@keyframes oprSpin{to{transform:rotate(360deg)}}" +
      "@media (prefers-reduced-motion:reduce){.opr-sp{animation-duration:2.4s}}";
    var s = document.createElement("style"); s.id = "opr-upd-style"; s.textContent = css;
    document.head.appendChild(s);
  }

  /* ⚠ AVISO DISCRETO, NÃO FAIXA. Só fala quando a PESSOA pediu algo (clicou no selo) ou quando um aviso evita perda de dado
     ("não troquei de versão: há dados não gravados"). A atualização normal é muda. Sem UI (bancada de teste) fica quieto. */
  function avisar(msg, tipo, ms) {
    try { if (typeof UI !== "undefined" && UI.toast) UI.toast(msg, tipo || "", ms || 5000); } catch (e) {}
  }

  /* Momento seguro pra recarregar: nada aberto/digitando/carregado que o reload perderia. */
  function seguroRecarregar() {
    try {
      if (document.querySelector(".modal-bg")) return false;                 // modal aberto
      if (document.getElementById("proposta-print")) return false;           // documento em impressão
      /* ⚠ v1.1.235 — APRESENTAÇÃO AO CLIENTE É AO VIVO. Recarregar a página
         no meio dela derruba o deck na frente de quem está comprando: a tela
         pisca, volta ao Painel e o vendedor perde o fio. Mesma razão da
         reunião RA/RV logo abaixo — o update espera o próximo boot. */
      if (document.querySelector(".apres-overlay")) return false;            // apresentação em curso
      if (document.fullscreenElement) return false;                          // qualquer tela cheia (deck, viewer)
      if (document.getElementById("opr-upd-forcar")) return false;           // update manual em curso
      if (global.BIM && BIM.reuniao && BIM.reuniao.ativa) return false;      // reunião RA/RV ao vivo
      // modelo IFC carregado vive só em MEMÓRIA — recarregar descartaria o trabalho do viewer;
      // sessão BIM fica na versão atual e pega a nova no próximo boot (update já está no disco)
      if (global.BIM && BIM.visiveis && BIM.visiveis() > 0) return false;
      if (document.getElementById("ui-loading")) return false;               // operação longa em curso (spinner)
      var ae = document.activeElement;
      // foco em campo NÃO trava sozinho (cursor esquecido numa busca prenderia p/ sempre):
      // com foco, exige 60s sem NENHUMA interação; sem foco, basta não estar no meio de algo
      if (ae && /INPUT|SELECT|TEXTAREA/.test(ae.tagName) && Date.now() - ultimaInteracao < 60000) return false;
    } catch (e) {}
    return true;
  }

  /* ⚠ O CACHE DO NAVEGADOR DEVOLVIA O JS VELHO NA RECARGA (medido 11/09/2026).
   * O GitHub Pages manda `Cache-Control: max-age=600` para cada .js e .css do
   * PWA. A recarga troca o endereço do index.html (?_upd=), mas os <script>
   * vêm sem quebra-cache — e o que o aparelho baixou nos últimos 10 minutos
   * sai do cache HTTP sem ir à rede. O app voltava com o código ANTIGO, e a
   * trava de laço (uma recarga por versão-alvo por sessão) impedia a segunda
   * tentativa: o celular seguia na versão velha até alguém fechar o app.
   * Aqui cada arquivo do shell é pedido de novo com `cache: "reload"`, que vai
   * à rede e SUBSTITUI a cópia do cache HTTP; a recarga já acha os novos.
   * No computador o servidor local manda `no-store`, e isto só custa uns
   * pedidos a mais no localhost.
   * ⚠ A MESMA EXPRESSÃO do `sw.js` (pré-cache do shell): as duas listas têm de
   * ser a mesma, e tools/test-foto-obra-remoto.js confere. */
  var RE_SHELL = /(?:src|href)="((?:js|css)\/[^"]+)"/g;
  /* ⚠ NA PUBLICAÇÃO OS SCRIPTS SÃO PACOTES (10/10/2026, mesma regra do
     sw.js). O index.html continua citando os ~300 arquivos soltos (dentro de
     <template>), e renovar todos faria o celular baixar de novo, a cada
     atualização, tudo o que os pacotes evitam. Com o js/pacotes/lista.json
     (só existe na publicação), os scripts são os pacotes dele; o CSS sai do
     index.html. Sem a lista (desenvolvimento), tudo como antes. */
  function urlsDoShell(html, pacotes) {
    var out = [], m;
    RE_SHELL.lastIndex = 0;
    while ((m = RE_SHELL.exec(String(html || "")))) { if (!pacotes || m[1].indexOf("css/") === 0) out.push(m[1]); }
    if (pacotes) pacotes.forEach(function (u) { out.push(u); });
    return out;
  }
  function renovarShell() {
    if (typeof fetch !== "function") return Promise.resolve([]);
    var lista = fetch("js/pacotes/lista.json", { cache: "reload" })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    return Promise.all([fetch("index.html", { cache: "reload" }).then(function (r) { return r.ok ? r.text() : ""; }), lista])
      .then(function (rs) {
        var html = rs[0], pac = rs[1] && rs[1].precache && rs[1].precache.length ? rs[1].precache : null;
        var us = urlsDoShell(html, pac);
        return Promise.all(us.map(function (u) { return fetch(u, { cache: "reload" }).catch(function () {}); }))
          .then(function () { return us; });
      })
      .catch(function () { return []; });
  }

  function limparCachesERecarregar() {
    var done = false;
    function go() {
      if (done) return; done = true;
      // PRESERVA ?query e #hash — o visor da RA/RV na nuvem carrega o token no #rv?t=<token>;
      // recarregar só com pathname perderia o token e quebraria o link. Cache-bust no query,
      // removendo _upd anteriores (senão a URL acumula um parâmetro por atualização).
      var s = location.search.replace(/[?&]_upd=\d+/g, "").replace(/^&/, "?");
      var sep = s ? "&" : "?";
      try { if (global.Retomar) global.Retomar.marcarSaida("versao"); } catch (eRt) {}
      location.replace(location.pathname + s + sep + "_upd=" + Date.now() + location.hash);
    }
    try {
      var tarefas = [];
      if (global.caches && caches.keys) tarefas.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) tarefas.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); }));
      tarefas.push(renovarShell());
      Promise.all(tarefas).then(go, go);
    } catch (e) { go(); }
    /* fallback: recarrega de qualquer jeito. Era 1,5 s — curto demais agora que
       a recarga espera o shell ser baixado de novo; em 3G de obra isso passa de
       1,5 s e a recarga saía no meio, com metade dos arquivos ainda velhos. */
    setTimeout(go, 15000);
  }

  /* ⚠ A PÁGINA NUNCA MAIS RECARREGA SOZINHA POR CAUSA DE VERSÃO (21/11/2026).
   *
   * ROTEIRO DO DEFEITO ("a página fica recarregando várias vezes durante a
   * atualização", notebook do Rogério, 1.2.308 → 1.2.410). Até aqui, com a
   * versão nova no disco, esta função esperava o "momento seguro" e chamava
   * `limparCachesERecarregar`, que (1) APAGAVA todos os caches do PWA,
   * (2) DESREGISTRAVA o service worker e (3) recarregava — exatamente enquanto
   * o servidor local se reiniciava com o código novo (o /__update/apply
   * derruba o Node 0,8 s depois de responder). A recarga caía sem servidor e
   * sem cache: a página de "O OrçaPRO está reiniciando" do sw.js se recarrega
   * a cada 3 s; a outra janela (o NativBIM abre em janela própria) fazia o
   * mesmo pelo 409; e o service worker novo, instalado no meio disso, guardava
   * o que conseguia — `c.add(...).catch()` engolia o que falhou. Resultado:
   * várias recargas seguidas e um cache sem o js/pacotes/bim.js ("Faltou
   * baixar"), que é cache-first e não ia à rede de novo.
   *
   * AGORA, quando a versão nova está pronta:
   *   · nada é apagado nem desregistrado: o service worker novo baixa e
   *     CONFERE tudo em segundo plano (sw.js, "PRÉ-CACHE CONFERIDO") e fica
   *     esperando; se faltar arquivo ele não se instala e o velho continua;
   *   · o SELO DA VERSÃO ganha o ↻ (desde 20/12/2026 não há mais faixa).
   *     Quem decide a hora é quem está usando;
   *   · clicar no selo com ↻ grava o pendente do BIM, pede ao worker novo para
   *     assumir e recarrega UMA vez; não clicar = a versão entra na próxima
   *     abertura.
   * A única recarga sem clique é a de `antesDoGrupo` (abrir o BIM com a
   * versão nova já no disco, para não juntar o núcleo velho com o BIM novo) —
   * e ela passa pelo freio `podeRecarregarSozinho` (no máximo 2 em 10 min). */
  var CHAVE_RECARGAS = "orcapro:update:recargas";
  var versaoPronta = "";
  var prontoVisivel = false;   // o ↻ do selo só acende com a versão nova CONFERIDA (ver agendarRecarga)
  var buscandoSelo = false;    // clique no selo sem versão nova: uma busca por vez
  /* ⚠ O WORKER QUE CONTROLAVA ESTA PÁGINA AO ABRIR (revisão adversarial, 20/12/2026, achado B): a troca de worker pode chegar por
     outro caminho (outra aba clicou no ↻; o controllerchange veio depois do prazo). Controlador diferente do do boot = a troca JÁ
     aconteceu — sem isto o próximo clique via "nada-novo", apagava o ↻ para sempre e a aba ficava com o js velho sob o worker novo. */
  var ctrlBoot = null;
  try { ctrlBoot = (global.navigator && navigator.serviceWorker && navigator.serviceWorker.controller) || null; } catch (eCb) { ctrlBoot = null; }
  function trocouController() {
    try { var c = navigator.serviceWorker && navigator.serviceWorker.controller; return !!c && c !== ctrlBoot; } catch (eTc) { return false; }
  }
  /* quem precisa saber que a troca foi CANCELADA (js/carregar.js: abrir o BIM não espera 20 s às cegas — achado C) */
  var aoCancelar = [];
  var origemPronta = "disco";  // "disco" (servidor local instalou e o disco foi conferido) ou "pwa" (só o worker novo prova a versão) — ver agendarRecarga
  function podeRecarregarSozinho() {
    var agora = Date.now(), lista = [];
    try { lista = JSON.parse(sessionStorage.getItem(CHAVE_RECARGAS) || "[]") || []; } catch (e) { lista = []; }
    lista = lista.filter(function (t) { return typeof t === "number" && agora - t < 10 * 60 * 1000; });
    if (lista.length >= 2) return false;
    lista.push(agora);
    try { sessionStorage.setItem(CHAVE_RECARGAS, JSON.stringify(lista)); } catch (e) {}
    return true;
  }
  /* O service worker novo está de fato pronto? Resolve SEMPRE com { estado, reg } — nunca "supõe" pronto:
       · "pronto"        há worker novo esperando (waiting) ou que acabou de se instalar (installed/activated);
       · "sem-sw"        este aparelho não tem service worker (API ausente ou nada registrado) — não há o que esperar;
       · "nada-novo"     o registro existe, a verificação respondeu, mas NÃO há worker novo;
       · "update-falhou" reg.update() falhou (rede, servidor reiniciando): não dá para afirmar nada;
       · "tempo"         o worker novo não terminou de instalar em 120 s;
       · "recusado"      o worker novo foi rejeitado (faltou arquivo): o velho continua.
     ⚠ Só "pronto" prova que há uma versão nova do PWA para assumir (revisão Codex, 20/12/2026: o ↻ acendia com a atualização
     recusada e nenhum worker aguardando). Quem decide o que cada estado vale é agendarRecarga. */
  function esperarSwNovo() {
    try {
      if (!navigator.serviceWorker || !navigator.serviceWorker.getRegistration) return Promise.resolve({ estado: "sem-sw", reg: null });
      return navigator.serviceWorker.getRegistration().then(function (reg) {
        if (!reg) return { estado: "sem-sw", reg: null };
        var p = reg.update ? reg.update().then(function () { return true; }, function () { return false; }) : Promise.resolve(true);
        return p.then(function (atualizou) {
          if (!atualizou) return { estado: "update-falhou", reg: reg };
          var w = reg.installing;
          if (!w) return { estado: reg.waiting ? "pronto" : "nada-novo", reg: reg };
          return new Promise(function (ok) {
            var fim = setTimeout(function () { ok({ estado: "tempo", reg: reg }); }, 120000);   // rede lenta: não segura o selo para sempre
            w.addEventListener("statechange", function () {
              if (w.state === "installed" || w.state === "activated") { clearTimeout(fim); ok({ estado: "pronto", reg: reg }); }
              else if (w.state === "redundant") { clearTimeout(fim); ok({ estado: "recusado", reg: reg }); }
            });
          });
        });
      }).catch(function () { return { estado: "update-falhou", reg: null }; });
    } catch (e) { return Promise.resolve({ estado: "sem-sw", reg: null }); }
  }
  function recarregarParaVersao() {
    /* ⚠ A TRAVA ANTI-LAÇO SÓ VALE PARA NAVEGAÇÃO REALMENTE PEDIDA (revisão Codex, 20/12/2026): a marca da versão-alvo (memória e
       sessionStorage) é gravada AQUI, no instante em que a recarga é pedida — não ao começar a preparar. Preparação que falha não
       marca nada, e a próxima verificação tenta de novo. Se a recarga não trouxer a versão nova (worker velho servindo o js
       antigo), a marca impede que pedirRecarga volte a oferecer o mesmo alvo em círculo. */
    try {
      if (versaoPronta) {
        alvosTentados[versaoPronta] = 1;
        try { sessionStorage.setItem(CHAVE_ALVO, versaoPronta); } catch (eS) {}
      }
    } catch (eM) {}
    try { if (global.Retomar) global.Retomar.marcarSaida("versao"); } catch (eRt) {}   /* a tela volta (js/retomar.js) e o diag/ sabe o motivo */
    var s = location.search.replace(/[?&]_upd=\d+/g, "").replace(/^&/, "?");
    var sep = s ? "&" : "?";
    location.replace(location.pathname + s + sep + "_upd=" + Date.now() + location.hash);
  }
  /* troca de versão pedida (clique, ou abrir o BIM com versão nova no disco).
     ⚠ UMA TRAVA SÓ para todos os selos e para a abertura do BIM (revisão Codex, 20/12/2026): o segundo clique enquanto aplica é
     ignorado — antes, dois cliques rápidos iniciavam duas aplicações e duas navegações. A trava só fica presa quando a navegação
     foi de fato pedida; qualquer cancelamento a solta (e o selo volta ao normal).
     ⚠ SÓ RECARREGA COM AS GRAVAÇÕES CONFIRMADAS (revisão Codex, 20/12/2026): exceção no flush do BIM ou no Store.aguardarGravacoes
     CANCELA a recarga — antes `okBim` ficava verdadeiro e a página recarregava com edição só na memória. O temporizador de
     segurança passa pelo MESMO `ir`, então também não recarrega sem a confirmação. Devolve true se começou, false se ignorou. */
  var aplicandoAgora = false, tentativaSeq = 0;
  var MSG_NAO_GRAVOU = "Não deu para gravar antes de atualizar — salve e tente de novo.";
  function aplicarAgora() {
    if (aplicandoAgora) return false;
    aplicandoAgora = true;
    var feito = false, swPronto = false, trocouSw = false, ret = 0, ouvinte = null;
    var minha = ++tentativaSeq;   /* ⚠ resposta de tentativa já encerrada não mexe em nada (revisão Codex v2, item 4) */
    function viva() { return !feito && minha === tentativaSeq; }
    function soltarOuvinte() { try { if (ouvinte && navigator.serviceWorker) navigator.serviceWorker.removeEventListener("controllerchange", ouvinte); } catch (eO) {} ouvinte = null; }
    function liberar() { soltarOuvinte(); if (minha === tentativaSeq) { aplicandoAgora = false; sincronizarSelos(false); } }
    function cancelar(msg, ms) {
      if (feito) return; feito = true; liberar(); avisar(msg, "erro", ms || 12000);
      var l = aoCancelar; aoCancelar = []; l.forEach(function (f) { try { f(msg); } catch (eF) {} });
    }
    /* ⚠ A PRIMEIRA GRAVAÇÃO DO BIM TAMBÉM VALE (revisão Codex v2, item 1): antes o resultado desta chamada era ignorado — se ela
       falhava e a segunda (dentro de `ir`) respondia "nada pendente", a página recarregava. Falhou aqui = não troca de versão. */
    var ok0 = true;
    try { if (global.Gestao && Gestao._bimEdFlush) ok0 = Gestao._bimEdFlush() !== false; } catch (e0) { ok0 = false; }
    if (!ok0) { cancelar(MSG_NAO_GRAVOU); return true; }   /* exceção ou "ficou só na memória": nos dois casos NÃO troca */
    avisar("Aplicando a versão " + versaoPronta + "…", "", 3500);
    sincronizarSelos(true);
    /* ⚠ o banco termina a gravação da última edição ANTES de recarregar (Store.aguardarGravacoes; teto 4 s) */
    var emCurso = false;
    function ir() {
      if (!viva() || emCurso) return;
      /* ⚠ PWA: SÓ NAVEGA DEPOIS QUE O WORKER NOVO ASSUMIU (controllerchange) (revisão Codex v2, item 3). Achar o worker em `waiting`
         não basta: se o velho continuar servindo, a recarga traz a versão velha e a marca do alvo faria as próximas verificações
         pularem a versão. Tempo esgotado sem a troca = cancela SEM marcar nada (o ↻ continua para nova tentativa). */
      if (origemPronta === "pwa" && !trocouSw && !trocouController()) { cancelar("A versão nova ainda não terminou de chegar a este aparelho. Tente de novo em instantes.", 8000); return; }
      emCurso = true; soltarOuvinte();
      /* ⚠ as DUAS confirmações (revisão Codex v2): o BIM gravou (o flush não deixou nada só na memória) e o banco terminou */
      var okBim = true, esp = null;
      try {
        if (global.Gestao && Gestao._bimEdFlush) okBim = Gestao._bimEdFlush() !== false;
        if (global.Store && Store.aguardarGravacoes) esp = Store.aguardarGravacoes(4000);
      } catch (eA) { cancelar(MSG_NAO_GRAVOU); return; }   // exceção = gravação NÃO confirmada
      /* ⚠ o banco NÃO confirmou em 4 s (revisão Codex v2): recarregar agora jogaria fora o que só está no espelho.
         Não recarrega; diz o que fazer. A versão nova entra na próxima abertura. */
      var naoDeu = function () { cancelar("Não troquei de versão agora: há dados ainda não gravados no disco. Faça o Backup e feche/abra o OrçaPRO — a versão nova entra na abertura."); };
      /* ⚠ CONFERE DE NOVO NO INSTANTE DE NAVEGAR (revisão Codex v2, item 2): durante a espera do banco o editor continua aceitando
         edição. Logo antes do location.replace: grava o que o BIM juntou nesse meio (flush síncrono) e pergunta ao Store, de forma
         síncrona, se ainda há gravação em voo. Havendo, espera de novo (até 3 rodadas); persistindo, não troca de versão. */
      var rodadas = 0;
      var seguir = function () {
        if (feito) return;
        var limpo = true;
        try {
          if (global.Gestao && Gestao._bimEdFlush && Gestao._bimEdFlush() === false) limpo = false;
          if (limpo && global.Store && Store.temGravacaoPendente && Store.temGravacaoPendente()) limpo = false;
        } catch (eL) { naoDeu(); return; }
        if (!limpo) {
          if (++rodadas > 3 || !(global.Store && Store.aguardarGravacoes)) { naoDeu(); return; }
          Store.aguardarGravacoes(4000).then(function () { seguir(); }, function () { naoDeu(); });
          return;
        }
        feito = true;
        try { recarregarParaVersao(); } catch (eR) { feito = false; cancelar(MSG_NAO_GRAVOU); return; }
        ret = setTimeout(liberar, 20000);   // a navegação pedida não aconteceu (bloqueada): solta a trava
      };
      if (!okBim || esp === false) { naoDeu(); return; }
      if (esp && esp.then) esp.then(function (ok) { if (ok === false) naoDeu(); else seguir(); }, function () { cancelar(MSG_NAO_GRAVOU); });
      else seguir();
    }
    setTimeout(ir, 8000);   // o worker novo não respondeu: no computador segue (network-first traz o novo) — SÓ com as gravações confirmadas (ir); no PWA, sem a troca do worker, cancela
    esperarSwNovo().then(function (r) {
      if (!viva() || emCurso) return;   /* ⚠ resposta atrasada de tentativa encerrada não mexe em nada (revisão Codex v2, item 4) */
      var reg = r && r.reg;
      swPronto = !!r && (r.estado === "pronto" || r.estado === "sem-sw" || r.estado === "nada-novo");
      /* aparelho SEM service worker (http na rede local, registro que falhou): não há troca de worker a esperar — a recarga vem da
         rede (achado A: o ↻ acendia e o clique cancelava, em ciclo, a cada 15 min). Controlador já trocado por outro caminho: idem. */
      if (r && (r.estado === "sem-sw" || (r.estado === "nada-novo" && trocouController()))) { trocouSw = true; renovarShell().then(ir, ir); return; }
      if (r && r.estado === "pronto" && reg && reg.waiting) {
        ouvinte = function () { trocouSw = true; ir(); };
        navigator.serviceWorker.addEventListener("controllerchange", ouvinte);
        reg.waiting.postMessage({ tipo: "orcapro:aplicar" });
      } else if (origemPronta === "pwa") {
        /* PWA: sem worker novo esperando não há o que aplicar; mantém a versão atual e solta o ↻ para nova tentativa */
        if (!(r && r.estado === "pronto")) { prontoVisivel = false; recarregarPendente = false; versaoPronta = ""; }
        cancelar("A versão nova ainda não está pronta neste aparelho. Tente de novo em instantes.", 8000);
      } else { renovarShell().then(ir, ir); }
    });
    return true;
  }
  /* Update pronto (no disco, ou no servidor que esta página usa): NÃO avisa e NÃO recarrega — só acende o ↻ no selo da versão.
     ⚠ `prontoVisivel` só vira true depois que a preparação foi CONFERIDA (esperarSwNovo + origem): o ↻ não pode aparecer antes de o
     clique ter o que aplicar. Duas origens, que NÃO são a mesma prova (revisão Codex, 20/12/2026):
       · "disco" — o servidor local instalou (/__update/apply ok) e a versão no disco foi conferida (/__update/check); aqui o disco é a
         prova, e `versaoPronta` (que antesDoGrupo usa) já vale. Worker novo: esperando, ausente ou sem registro servem; recusado,
         tempo esgotado ou reg.update() falho NÃO acendem.
       · "pwa"   — só o sw.js do servidor de distribuição diz que há versão nova. A prova é um worker NOVO de fato esperando
         (ou aparelho sem service worker, que recarrega direto da rede). Sem isso o ↻ não acende e a versão atual continua.
     Falha de preparação NÃO deixa marca nenhuma: libera o alvo para a próxima verificação. `aoFalhar` (opcional) avisa quem pediu. */
  function agendarRecarga(versao, origem, aoFalhar) {
    if (recarregarPendente) return;
    recarregarPendente = true;
    var alvo = String(versao || "");
    origemPronta = origem === "pwa" ? "pwa" : "disco";
    if (origemPronta === "disco") versaoPronta = alvo;
    function falhar(estado) {
      recarregarPendente = false; versaoPronta = ""; prontoVisivel = false; sincronizarSelos(false);
      try { if (aoFalhar) aoFalhar(estado); } catch (eF) {}
    }
    esperarSwNovo().then(function (r) {
      var e = r && r.estado;
      var bom = e === "pronto" || e === "sem-sw" || (e === "nada-novo" && (origemPronta === "disco" || trocouController()));
      if (!bom) { falhar(e); return; }
      versaoPronta = alvo; prontoVisivel = true; sincronizarSelos(false);
    }, function () { falhar("erro"); });
  }
  /* Abrir o BIM com a versão nova já pronta: o pacote do BIM viria do disco NOVO
     para um núcleo VELHO. Se é seguro (nada aberto/digitando) e o freio deixa,
     aplica a versão antes; devolve true quando a recarga foi pedida. */
  function antesDoGrupo() {
    if (!versaoPronta) return false;
    var rodando = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
    if (rodando === versaoPronta) return false;
    if (aplicandoAgora) return true;   // já há uma aplicação em curso (trava única): a recarga vem dela
    if (!seguroRecarregar() || !podeRecarregarSozinho()) return false;
    return aplicarAgora();
  }

  /* ⚠ O DISCO ANDOU EMBAIXO DESTA PÁGINA.
   *
   * `agendarRecarga` só era chamado por quem TINHA acabado de aplicar o update.
   * Quando os arquivos trocam por fora — outra janela do app que atualizou
   * primeiro, o instalador, ou alguém chamando /__update/apply direto — esta
   * página continua executando o código que carregou, para sempre, sem nada na
   * tela. O `/__update/check` respondia `temAtualizacao: false` (o disco JÁ
   * está na última) e as duas chamadas desistiam ali, com `d.instalada` na mão
   * e sem comparar com a versão que a própria página está rodando.
   *
   * MEDIDO NA FROTA, 28/08/2026: uma janela aberta havia 13h20 e 161 pings
   * seguia reportando 1.2.4 com o disco em 1.2.7 — três versões de correção
   * atrás, incluindo a guarda que impede duas empresas de caírem no mesmo
   * balde. Quem olhasse a telemetria leria "instalação desatualizada" e iria
   * procurar defeito no pacote, que estava certo.
   *
   * ⚠ TRAVA DE LAÇO: se por algum motivo o recarregamento não trouxer a versão
   *   nova (service worker preso servindo o js antigo), sem isto a página
   *   recarregaria em círculo. Marca a versão já tentada na sessão e não
   *   insiste — melhor ficar velho e visível do que piscar para sempre. */
  var CHAVE_ALVO = "orcapro:recarga-alvo";
  var alvosTentados = {};   // rede de segurança quando sessionStorage não existe (aba anônima)

  /* Uma recarga por versão-alvo, e só uma — mas SÓ conta como "tentada" a que foi realmente PEDIDA (recarregarParaVersao grava a
     marca no instante da navegação). Preparação que falha não marca nada: o alvo fica livre para a próxima verificação (revisão
     Codex, 20/12/2026: a marca era gravada antes de o worker instalar e, se ele fosse recusado, o ↻ nunca mais acendia na sessão).
     O `sessionStorage` é o freio que SOBREVIVE ao reload (é a mesma aba); o mapa em memória cobre o navegador que proíbe storage.
     `origem`: "disco" (padrão) ou "pwa" — ver agendarRecarga. */
  function pedirRecarga(alvo, origem) {
    var v = String(alvo || "").trim();
    if (!v || alvosTentados[v] || recarregarPendente) return false;
    try { if (sessionStorage.getItem(CHAVE_ALVO) === v) { alvosTentados[v] = 1; return false; } } catch (e) {}
    agendarRecarga(v, origem);
    return true;
  }

  function conferirDescompasso(d) {
    var noDisco = String((d && d.instalada) || "").trim();
    var rodando = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
    if (!noDisco || !rodando || noDisco === rodando) return false;
    return pedirRecarga(noDisco);
  }

  /* ===================================================================
   * ATUALIZAR NO CELULAR E NO TABLETE — onde não existe servidor local.
   *
   * `/__update/check` e `/__update/apply` só existem onde roda o
   * server/static.js: o computador. No celular, no tablete e em qualquer
   * aparelho que abre o app pela LAN ou pelo endereço público, aquele fetch
   * dá 404, cai no `.catch` e o app NUNCA soube que saiu versão nova. A
   * única saída era o cliente achar o botão "Buscar atualização" — ou seja,
   * justamente depender de ele procurar.
   *
   * O que serve nos dois mundos é o próprio `sw.js`: ele fica ao lado do
   * index.html em toda hospedagem (servidor local, LAN, GitHub Pages, VPS) e
   * carrega a versão no nome do cache — `orcapro-app-vX.Y.Z`. O packer já
   * REPROVA o pacote se esse número divergir de js/config.js
   * (tools/check-versao.js), então ele é uma fonte confiável de "qual versão
   * este servidor está entregando agora".
   *
   * Comparar isso com a versão que a página está EXECUTANDO responde a
   * pergunta certa — "o que estou rodando é o que existe?" — sem precisar de
   * endpoint nenhum. E quando difere, `limparCachesERecarregar` apaga os
   * caches, desregistra o service worker e recarrega: no celular não há zip
   * para baixar, os arquivos novos vêm do servidor na própria recarga. É o
   * "já atualizar completo" sem download e sem clique.
   *
   * ⚠ NÃO SUBSTITUI o caminho do computador. Lá os arquivos precisam mesmo
   *   ser trocados no disco (`/__update/apply`), senão a recarga volta a
   *   servir o mesmo código velho. Os dois convivem: onde há disco, o disco
   *   anda primeiro; onde não há, a recarga basta. */
  function urlDoSw() {
    try { return new URL("sw.js", document.baseURI || location.href).href; }
    catch (e) { return "sw.js"; }
  }
  function versaoDoServidor() {
    /* no-store E cache-bust no endereço: o próprio service worker intercepta
       este fetch (mesma origem) e, offline, devolveria a cópia do cache — que
       é exatamente a versão velha que estamos tentando detectar. */
    return fetch(urlDoSw() + "?_v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) { var m = /orcapro-app-v([0-9][0-9.]*)/.exec(t || ""); return m ? m[1] : ""; })
      .catch(function () { return ""; });   // offline: fica quieto e tenta depois
  }
  function conferirServidor() {
    if (aplicando || recarregarPendente) return;
    var rodando = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
    if (!rodando) return;
    versaoDoServidor().then(function (noServidor) {
      if (!noServidor || noServidor === rodando) return;
      /* pede ao navegador para trocar o service worker ANTES de recarregar: o
         sw.js novo tem `skipWaiting` + `clients.claim` e o `activate` apaga os
         caches das versões antigas. Sem isso a recarga poderia ser servida
         pelo worker velho mais uma vez. */
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
          navigator.serviceWorker.getRegistration()
            .then(function (reg) { if (reg && reg.update) reg.update().catch(function () {}); })
            .catch(function () {});
        }
      } catch (e) {}
      pedirRecarga(noServidor, "pwa");
    });
  }

  /* ⚠ INSTALAÇÃO LOCAL SÓ CONTA QUANDO O DISCO DIZ (revisão Codex, 20/12/2026). `/__update/apply` ok (ou 409 de outra janela) NÃO é
     prova de que os arquivos foram trocados: a outra janela pode falhar, o servidor pode ter caído no meio. Antes de acender o ↻,
     pergunta de novo ao servidor local qual versão ESTÁ NO DISCO e só segue se for a nova (ou maior). O servidor reinicia ~1 s depois
     do apply — daí as tentativas espaçadas. Resolve com a versão encontrada no disco, ou "" se não confirmou. */
  function versaoNoDisco() {
    return fetch("/__update/check", { method: "GET" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d ? String(d.instalada || "").trim() : ""; })
      .catch(function () { return ""; });
  }
  function versaoMaiorOuIgual(a, b) {
    var pa = String(a).split("."), pb = String(b).split(".");
    for (var i = 0; i < 3; i++) { var x = parseInt(pa[i] || 0, 10), y = parseInt(pb[i] || 0, 10); if (x > y) return true; if (x < y) return false; }
    return true;
  }
  function confirmarNoDisco(alvo, tentativas) {
    return versaoNoDisco().then(function (inst) {
      if (inst && alvo && versaoMaiorOuIgual(inst, alvo)) return inst;
      if (tentativas <= 1) return "";
      return new Promise(function (ok) { setTimeout(function () { ok(confirmarNoDisco(alvo, tentativas - 1)); }, 3000); });
    });
  }

  /* Baixa e aplica SEM perguntar. Silencioso na falha (tenta de novo depois). */
  function aplicarSilencioso(d) {
    if (aplicando || recarregarPendente) return;
    aplicando = true;
    var alvo = String((d && d.disponivel) || "").trim();
    var MSG_FALHOU = "Não consegui atualizar agora. Verifique a internet — o app tenta de novo sozinho.";
    /* depois da espera: consulta o disco; só marca pronto se o disco JÁ está na versão nova. Senão solta a trava (`aplicando`) e
       NÃO deixa recarregarPendente prender as próximas verificações — a próxima rodada tenta de novo. */
    function conferir(aposApply, tentativas) {
      setTimeout(function () {
        confirmarNoDisco(aposApply, tentativas).then(function (inst) {
          aplicando = false;
          /* ⚠ REPARO DA PRÓPRIA VERSÃO (revisão Codex v2, item 5): o servidor deixa reinstalar a versão em uso (server/static.js). Aí o
             número do disco já é igual ao que roda ANTES de o reparo terminar — não há nada a trocar nesta página. Não agenda recarga e
             não deixa `recarregarPendente` ligada (com ela a verificação seguinte fazia ZERO consultas). */
          if (inst && inst === versaoRodando()) { recarregarPendente = false; return; }
          if (inst) {
            agendarRecarga(inst, "disco", function () { if (d && d.pediuUsuario) avisar("A versão " + inst + " foi instalada, mas ainda não ficou pronta para trocar. O app tenta de novo sozinho.", "erro", 9000); });
          } else if (d && d.pediuUsuario) avisar(MSG_FALHOU, "erro", 9000);
        });
      }, 4000);
    }
    /* ⚠ SILENCIOSO (20/12/2026): nenhuma faixa "Atualizando… aguarde". Baixa e instala por baixo; quando termina o selo ganha o ↻. */
    fetch("/__update/apply", { method: "POST" })
      .then(function (r) {
        // 409 = outra janela já está aplicando: o disco VAI ficar atualizado — mas só se ela terminar. Espera e CONFERE o disco.
        if (r.status === 409) { conferir(alvo, 3); return null; }
        return r.json().catch(function () { return { ok: false }; });
      })
      .then(function (res) {
        if (res === null) return;
        /* o servidor local se reinicia ~1 s depois de responder: espera ele voltar antes de conferir o disco e de pedir o sw.js novo */
        if (res && res.ok) { conferir(String(res.versao || alvo).trim(), 4); return; }
        aplicando = false;
        /* A pessoa CLICOU no selo pedindo a atualização: sumir em silêncio faz ela achar que atualizou. Quando ela não pediu
           (update silencioso), o silêncio é correto — o próximo check tenta de novo sozinho. */
        if (d && d.pediuUsuario) avisar(MSG_FALHOU, "erro", 9000);
      })
      .catch(function () { aplicando = false; if (d && d.pediuUsuario) avisar(MSG_FALHOU, "erro", 9000); });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ⚠ NÃO EXISTE MAIS "PERGUNTAR SE ATUALIZA".
   *
   * Havia aqui uma tela cheia com "Agora não" / "Atualizar agora", usada
   * quando o manifesto marcava a versão como "maior", mais um localStorage
   * que lembrava quem tinha dispensado para não perguntar de novo.
   *
   * Saiu inteira, por decisão de produto de 28/08/2026: atualização sobe
   * sozinha em TODO aparelho, sem o cliente aprovar nem procurar nada. Quem
   * está orçando não tem como julgar se deve clicar em "Atualizar agora" — a
   * pergunta transferia para ele um risco que é nosso, e a resposta natural
   * ("agora não") deixava a máquina parada em versão com defeito já corrigido.
   * Medido na frota em 28/08: 13 de 14 instalações ativas fora da última.
   *
   * O que sobra é `agendarRecarga`, que já espera o momento seguro — sem modal
   * aberto, sem campo sendo digitado, sem apresentação ou reunião BIM em curso.
   * O cliente vê a faixa dizendo que atualizou; nunca uma pergunta. */

  // Botão manual "🔄 Buscar atualização" (topbar + visor da nuvem): puxa a versão nova SEM baixar ZIP —
  // limpa o cache do navegador + desregistra o service worker e recarrega buscando os arquivos novos do
  // servidor. Essencial no CELULAR, que não tem Ctrl+Shift+R. Preserva o token do visor da nuvem (#rv?t=).
  function forcarAtualizacao() {
    injetarEstilos(); // garante os keyframes do spinner
    // Um /apply está em voo (arquivos sendo trocados no disco)? Recarregar AGORA pegaria
    // uma mistura de versão velha+nova. Espera o apply terminar — a recarga vem sozinha.
    if (aplicando) {
      avisar("A atualização já está sendo instalada… quando terminar, o selo da versão mostra o ↻.", "", 6000);
      return;
    }
    if (!document.getElementById("opr-upd-forcar")) {
      var ov = document.createElement("div");
      ov.id = "opr-upd-forcar";
      ov.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;gap:14px;" +
        "align-items:center;justify-content:center;background:rgba(11,26,43,.94);color:#fff;text-align:center;padding:24px;" +
        "font-family:'Segoe UI',system-ui,Arial,sans-serif;font-size:16px;font-weight:600";
      ov.innerHTML = '<div class="opr-sp" style="width:30px;height:30px"></div><div>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Buscando a versão mais nova…</div>';
      document.body.appendChild(ov);
    }
    limparCachesERecarregar();
  }

  /* Uma rodada de verificação. Roda os DOIS caminhos, sempre, porque um
     aparelho só tem um deles:
       · disco  — /__update/apply troca os arquivos (só onde há servidor local);
       · página — sw.js diz qual versão o servidor entrega (vale em toda parte).
     Nenhum dos dois fala se estiver offline ou se já estamos em dia. */
  function umaRodada() {
    if (aplicando || recarregarPendente) return;
    fetch("/__update/check", { method: "GET" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        if (conferirDescompasso(d)) return;   // o disco andou embaixo desta página
        if (!d.temAtualizacao || !d.disponivel) return;
        aplicarSilencioso(d);                 // sempre sozinho: ninguém é perguntado
      })
      .catch(function () { /* sem endpoint (celular/tablete) ou offline */ });
    conferirServidor();
  }

  /* ⚠ 4 HORAS ERA TARDE DEMAIS, e no celular nem isso valia.
   * O intervalo antigo era de 4h e só existia o caminho do disco. Publicar às
   * 9h e o cliente seguir na versão velha até as 13h não é "atualização
   * automática" — e no aparelho sem servidor local não havia intervalo nenhum.
   * 15 minutos é um GET pequeno; para a frota inteira é ruído.
   *
   * ⚠ E O GATILHO QUE MAIS IMPORTA NO CELULAR NÃO É O RELÓGIO. O app fica em
   *   segundo plano e o navegador congela os timers: um PWA aberto na segunda
   *   e retomado na sexta não teria disparado nem um `setInterval`. Voltar
   *   para o app é o momento em que a pessoa está lá e a rede está viva —
   *   é aí que a verificação tem de acontecer. Com trava de 60s para o
   *   vai-e-volta de trocar de aba não virar enxurrada de fetch. */
  var INTERVALO = 15 * 60 * 1000;
  var ultimaConferencia = 0;
  function conferirComTrava() {
    var agora = Date.now();
    if (agora - ultimaConferencia < 60000) return;
    ultimaConferencia = agora;
    umaRodada();
  }

  /* ===================================================================
   * SELO DA VERSÃO (20/12/2026) — o único lugar onde a atualização aparece.
   *
   * Pedido do Rogério: mostrar a versão em QUALQUER módulo, num lugar que fique bom, e trocar o aviso de "atualizando" por um
   * símbolo de recarregar (↻, como o do navegador) ao lado da versão. Três estados:
   *   · normal      "v1.2.591"        — clique = "Buscar atualização" (sem recarregar à toa; toast "Você está na versão mais nova")
   *   · pronta      "v1.2.591 ↻"      — versão nova instalada e conferida; clique = Aplicar agora (aplicarAgora)
   *   · ocupado     (data-ocupado)    — buscando ou aplicando; sem clique repetido
   * O selo é desenhado em vários lugares (barra de cima, barra de status do BIM, janela destacada): TODOS levam a classe
   * `.selo-versao` e são mantidos em dia por `sincronizarSelos`, que o AutoUpdate chama a cada mudança — a barra de cima é
   * redesenhada a cada render e nasce já com o estado certo (seloHtml). ⚠ NÃO duplicar o estado em cada tela.
   * ⚠ O clique com ↻ passa por `aplicarAgora` e NUNCA recarrega com dado pendente (Store.aguardarGravacoes + gravação do BIM).
   * Sem animação: o ↻ é só um símbolo (prefers-reduced-motion nem precisa de exceção).
   * =================================================================== */
  var TXT_PRONTA = "Versão {v} pronta — clique para atualizar agora. Se preferir, ela entra sozinha quando você abrir o programa de novo.";
  function versaoRodando() { return String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim(); }
  function estadoSelo() {
    var rodando = versaoRodando();
    var pronta = (prontoVisivel && versaoPronta && versaoPronta !== rodando) ? versaoPronta : "";
    return {
      versao: rodando, pronta: pronta,
      title: pronta ? TXT_PRONTA.replace("{v}", pronta) : "Versão " + rodando + " — clique para buscar atualização. Quando sai versão nova ela entra sozinha; você não precisa fazer nada."
    };
  }
  /* HTML do selo (a barra de cima monta por string). `extra` = classe a mais do lugar onde ele mora. */
  function seloHtml(extra) {
    var e = estadoSelo();
    return '<button type="button" class="selo-versao' + (extra ? " " + esc(extra) : "") + '" data-acao="versao-selo"' +
      (e.pronta ? ' data-pronta="' + esc(e.pronta) + '"' : "") + ' title="' + esc(e.title) + '" aria-label="' + esc(e.title) + '">' +
      '<span class="sv-v">v' + esc(e.versao) + '</span><span class="sv-ic" aria-hidden="true">\u21bb</span></button>';
  }
  /* mantém todos os selos da tela em dia; `ocupado` liga/desliga o estado de "trabalhando" */
  function sincronizarSelos(ocupado) {
    try {
      var e = estadoSelo(), ss = document.querySelectorAll ? document.querySelectorAll(".selo-versao") : [];
      for (var i = 0; i < ss.length; i++) {
        var s = ss[i];
        if (e.pronta) s.setAttribute("data-pronta", e.pronta); else s.removeAttribute("data-pronta");
        if (typeof ocupado === "boolean") { if (ocupado) s.setAttribute("data-ocupado", "1"); else s.removeAttribute("data-ocupado"); }
        s.setAttribute("title", e.title); s.setAttribute("aria-label", e.title);
        var v = s.querySelector ? s.querySelector(".sv-v") : null; if (v) v.textContent = "v" + e.versao;
      }
    } catch (eS) {}
    garantirSeloFlutuante();
  }
  /* "Buscar atualização" sem recarregar à toa: pergunta ao disco (/__update/check) e ao servidor (sw.js) e, só se houver
     versão nova, segue o caminho normal (instala por baixo e acende o ↻). Sem nada novo: um toast curto e pronto.
     ⚠ "VOCÊ ESTÁ NA VERSÃO MAIS NOVA" SÓ COM RESPOSTA CONFIRMADA DA FONTE DE DISTRIBUIÇÃO (revisão Codex, 20/12/2026): com as duas
     consultas sem resposta (rede/servidor) o selo dizia que estava em dia. Agora:
       · computador (servidor local respondeu): vale o /__update/check SE ele consultou o manifesto (sem `offline` nem `erro`) — ler o
         sw.js do próprio localhost não prova nada sobre o servidor de distribuição;
       · celular/PWA (sem servidor local): vale o sw.js lido do servidor de distribuição (resposta não vazia).
     Inconclusivo → "Não consegui verificar agora", nunca "mais nova". */
  function buscarDoSelo() {
    if (buscandoSelo) return;
    if (aplicando) { avisar("A atualização já está sendo instalada… quando terminar, o selo mostra o ↻.", "", 6000); return; }
    buscandoSelo = true; sincronizarSelos(true);
    var rodando = versaoRodando();
    /* ⚠ 404 = não há servidor local (hospedagem do PWA): vale o sw.js. Erro de rede ou 5xx = HÁ servidor local e ele falhou →
       inconclusivo, qualquer que seja o endereço (achado D: em 192.168.x.x o selo dizia "mais nova" sem consultar o manifesto). */
    var checkFalhou = false;
    var pCheck = fetch("/__update/check", { method: "GET" }).then(function (r) { if (r.ok) return r.json(); if (r.status !== 404) checkFalhou = true; return null; }).catch(function () { checkFalhou = true; return null; });
    Promise.all([pCheck, versaoDoServidor()]).then(function (rs) {
      buscandoSelo = false; sincronizarSelos(false);
      var d = rs[0], srv = rs[1];
      if (d && d.temAtualizacao && d.disponivel) {
        d.pediuUsuario = true;
        avisar("Baixando a versão " + d.disponivel + "… o selo mostra o ↻ quando ela estiver pronta.", "", 6000);
        aplicarSilencioso(d); return;
      }
      var doDisco = (d && d.instalada && String(d.instalada).trim() !== rodando) ? String(d.instalada).trim() : "";
      var doSrv = (srv && srv !== rodando) ? srv : "";
      var alvo = doDisco || doSrv;
      if (alvo) {
        try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (reg) { if (reg && reg.update) reg.update().catch(function () {}); }).catch(function () {}); } catch (eSw) {}
        agendarRecarga(alvo, doDisco ? "disco" : "pwa", function () { avisar("A versão " + alvo + " ainda não ficou pronta para trocar. O app tenta de novo sozinho.", "erro", 8000); });
        avisar("A versão " + alvo + " está sendo preparada — o selo mostra o ↻ quando estiver pronta.", "", 6000);
        return;
      }
      /* ⚠ NO COMPUTADOR o servidor local é quem consulta o manifesto (revisão Codex v2, item 6): se o /__update/check falhou, o sw.js
         lido do próprio localhost não prova nada sobre a distribuição — inconclusivo. Só o celular/PWA (sem servidor local) vale pelo sw.js. */
      var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(String(location.hostname || ""));
      var confirmou = d ? !!(d.disponivel && !d.offline && !d.erro) : (!local && !checkFalhou && !!srv);
      if (!confirmou) { avisar("Não consegui verificar agora. Tente de novo em instantes.", "erro", 5000); return; }
      avisar("Você está na versão mais nova.", "ok", 3500);
    }).catch(function () { buscandoSelo = false; sincronizarSelos(false); avisar("Não consegui verificar agora. Tente de novo em instantes.", "erro", 5000); });
  }
  function clicarSelo() {
    var e = estadoSelo();
    if (e.pronta) { aplicarAgora(); return; }
    buscarDoSelo();
  }
  /* Selo flutuante: nos lugares onde NENHUM selo fixo está visível. Três casos (revisão Codex, 20/12/2026):
       · janela destacada (body.modo-janela) — sem barra de cima;
       · janela exclusiva do 3D (body.modo-bim3d, js/app.js) — sem barra de cima nem de lado;
       · modo foco do BIM (.bim-revit[data-rv-foco="1"]) — a barra de status também some.
     ⚠ SEM DUPLICAR: só existe um flutuante, e ele sai de cena quando a barra de cima ou a de status (com o selo) está visível. É
     reavaliado no boot (verificar), ao entrar/sair do foco (BimShell.alternarFoco) e a cada sincronizarSelos. */
  function seloFixoVisivel() {
    try {
      var ss = document.querySelectorAll ? document.querySelectorAll(".selo-versao") : [];
      for (var i = 0; i < ss.length; i++) {
        var s = ss[i];
        if (s.className && String(s.className).indexOf("selo-flutuante") > -1) continue;
        var vis = (s.getClientRects ? s.getClientRects().length > 0 : true) && (s.offsetParent !== null || (s.getClientRects && s.getClientRects().length > 0));
        if (vis) return true;
      }
    } catch (e) {}
    return false;
  }
  function precisaSeloFlutuante() {
    try {
      var cl = document.body && document.body.classList;
      if (!cl) return false;
      var semBarra = cl.contains("modo-janela") || cl.contains("modo-bim3d");
      var foco = !!(document.querySelector && document.querySelector('.bim-revit[data-rv-foco="1"]'));
      if (!semBarra && !foco) return false;
      return !seloFixoVisivel();
    } catch (e) { return false; }
  }
  var garantindoFlut = false;
  function garantirSeloFlutuante() {
    if (garantindoFlut) return; garantindoFlut = true;
    try {
      var atual = document.querySelector(".selo-versao.selo-flutuante");
      var precisa = precisaSeloFlutuante();
      if (!precisa) { if (atual && atual.parentNode && atual.parentNode.removeChild) atual.parentNode.removeChild(atual); return; }
      if (atual) return;
      var w = document.createElement("div"); w.innerHTML = seloHtml("selo-flutuante");
      /* ⚠ stopPropagation: o selo leva data-acao="versao-selo" e o App também escuta esse clique no documento — sem isto o
         clique valeria DUAS vezes (aplicar + aplicar / buscar + buscar). */
      var b = w.firstChild; b.onclick = function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); clicarSelo(); }; document.body.appendChild(b);
    } catch (e) {} finally { garantindoFlut = false; }
  }

  var AutoUpdate = {
    seloHtml: seloHtml,           // js/ui.js (barra de cima), js/bimshell.js (barra de status)
    clicarSelo: clicarSelo,       // clique em qualquer selo
    sincronizarSelos: sincronizarSelos,
    estadoSelo: estadoSelo,
    garantirSeloFlutuante: garantirSeloFlutuante,
    forcar: forcarAtualizacao, // botão manual — continua existindo para quem quiser puxar na hora
    aplicarAgora: aplicarAgora,  // clique no selo com ↻ (versão pronta)
    antesDoGrupo: antesDoGrupo,  // js/carregar.js, antes de baixar o BIM
    /* js/carregar.js registra ANTES de chamar antesDoGrupo (o cancelamento pode ser síncrono); `cancelarAviso` tira o registro */
    aoCancelarAplicacao: function (f) { if (typeof f === "function") aoCancelar.push(f); return f; },
    cancelarAviso: function (f) { aoCancelar = aoCancelar.filter(function (g) { return g !== f; }); },
    pronta: function () { return versaoPronta; },
    _podeRecarregarSozinho: podeRecarregarSozinho,
    _esperarSwNovo: esperarSwNovo,
    _urlsDoShell: urlsDoShell,   // expostos para tools/e2e-foto-obra-aparelhos.js
    _renovarShell: renovarShell,
    // Verifica e ATUALIZA sozinho. Silencioso se: não há servidor de update, offline, ou já é a última.
    verificar: function () {
      garantirSeloFlutuante();
      ultimaConferencia = Date.now();
      umaRodada();
      if (AutoUpdate._timer) return;          // já armado: não duplica relógio nem ouvintes
      AutoUpdate._timer = setInterval(umaRodada, INTERVALO);
      try {
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden) conferirComTrava();
        });
        // iOS devolve o PWA por 'pageshow' vindo do cache de retrocesso, sem visibilitychange
        global.addEventListener("pageshow", function () { conferirComTrava(); });
        global.addEventListener("online", function () { conferirComTrava(); });
      } catch (e) {}
    }
  };

  global.AutoUpdate = AutoUpdate;
})(window);
