/* =====================================================================
 * memvigia.js — VIGIA DA MEMÓRIA DA PÁGINA (19/10/2026, 1.2.158).
 *
 * ⚠ ROTEIRO DO DEFEITO. Em 19/10/2026 o Edge derrubou o OrçaPRO do Rogério 17 vezes com "Esta página está com
 * problemas — Out of Memory": a memória do JavaScript da página chegava a 4 GB (o teto do Edge por aba) em ~10–14 min
 * de uso. Os registros de queda do Edge (Crashpad) não dizem QUEM cresceu; uma cópia dos dados dele, parada, fica em
 * ~100 MB; e o Edge não deixa depurar o perfil principal. A 1.2.157 tirou a volta do SDK da nuvem com documento acima
 * de 1 MiB — e a queda continuou (20:06, 12 min depois de atualizar). O que cresce só aparece no USO REAL.
 *
 * Por isso este vigia faz duas coisas, sem mexer em dado nenhum:
 *  1. MEDE a cada INTERVALO_MS: memória usada/limite (performance.memory, do Chromium), a tela (App.view) e o
 *     tamanho das estruturas que já foram suspeitas (cena do BIM, espelho do Store, nuvem, DOM) — e manda para o
 *     servidor LOCAL (/__diag/memoria → <pasta padrão>/diag/memoria-AAAA-MM-DD.jsonl). Nada sai do PC.
 *  2. PROTEGE: passou de FRACAO_RECARREGAR do limite, grava o pendente do BIM, avisa e RECARREGA a página antes de o
 *     Edge derrubá-la (o que se perde é só o estado da tela; a queda perderia o mesmo, sem aviso). Uma vez a cada
 *     JANELA_ANTI_LACO_MS no máximo — se voltar a encher logo depois, só avisa (nunca recarrega em laço).
 *
 * ⚠ PICO PASSAGEIRO NÃO É QUEDA (07/11/2026, "ele tá com mania de toda hora ficar saindo"). O heap medido inclui o lixo
 * que o coletor ainda não recolheu: o desenho da planta/corte (js/biminstsombra.js), a mescla do 3D e a leitura da nuvem
 * passam de 1,9 GB por segundos e voltam. Nos diag/ de 27/10 a 06/11, nas 12 vezes em que o vigia NÃO recarregou (a trava
 * anti-laço), o heap caiu sozinho na amostra seguinte (2.454 → 392 MB, 2.039 → 141 MB, 6.435 → 1.365 MB) e a página não
 * caiu; nas outras ele recarregou — 2 a 7 vezes por dia, cada uma "o sistema saiu". Agora: acima de FRACAO_RECARREGAR ele
 * AVISA e ALIVIA (solta os caches de desenho, evento "orcapro:memoria-alta") e só recarrega se a amostra SEGUINTE continuar
 * alta; acima de FRACAO_TETO protege na hora, como antes (o pico síncrono de 19/10 foi de 0,5 a 2,97 GB em < 100 s).
 *
 * ⚠ RECARGA SÓ POR PISO, NÃO POR PICO (15/11/2026, etapa A1 do plano de desempenho do BIM). A regra "duas amostras
 * seguidas acima de 45 %" ainda recarregava: no diag de 14/11 foram 8 e no de 15/11 até as 23:52 mais 15 alertas
 * "recarregando", com 85–210 peças na cena e o heap oscilando 1,9–2,9 GB de 4,1 GB (ex.: 01:58–02:12 de 15/11, doze
 * amostras entre 1.981 e 2.713 MB) — o heap da amostra inclui o lixo ainda não coletado, e duas amostras de 20 s caem
 * facilmente em dois picos. Agora a recarga olha o PISO: o MENOR heap das últimas AMOSTRAS_PISO amostras (≥ 3, ~60 s).
 * Se até o piso passou de FRACAO_PISO (~60 % do teto), não é lixo passageiro — o coletor já teve três chances. Abaixo
 * disso só ALIVIA (solta caches) e avisa. Antes de recarregar, alivia e avisa também. FRACAO_TETO (80 %) segue
 * protegendo na hora: ali a próxima amostra pode já ser o "Out of Memory" de 19/10, pior que recarregar.
 * FRACAO_RECARREGAR (45 %) continua sendo a porta de entrada de tudo: abaixo dela o vigia não faz nada — as e2e que
 * desligam o vigia pondo FRACAO_RECARREGAR = 9 dependem disso.
 *
 * ⚠ O PISO TAMBÉM NÃO RECARREGA (03/12/2026, "não pode ficar saindo"). No diag de 21/11 a 03/12 a regra do piso recarregou
 * em 28/11 (3.544 MB) e em 02/12 (2.607 MB, piso 2.553): as 3 amostras (~60 s) ainda cabem numa rajada só da nuvem, e uma
 * página que chegou a 3.848 MB na mesma semana sobreviveu e voltou a 2.458 sozinha. Agora só o TETO recarrega sozinho: duas
 * medidas seguidas ≥ FRACAO_TETO (a 2ª em RAPIDO_MS, não em 20 s) ou uma ≥ FRACAO_ULTIMA. O piso alto vira uma FAIXA com o
 * botão "Recarregar e voltar aqui" — quem decide é a pessoa, e a tela volta como estava (js/retomar.js). O aviso dos 45 %
 * saiu: o alívio é calado, porque não há o que a pessoa faça com ele.
 * Sem performance.memory (Firefox, Safari) não faz nada.
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE_RECARGA = "orcapro:memvigia:recarga";
  function msgSegura(m) {
    return String(m || "").replace(/[^\s@]+@[^\s@]+/g, "<email>").replace(/[A-Za-z0-9_\-]{20,}/g, "<id>").slice(0, 80);
  }
  var V = {
    INTERVALO_MS: 20000,
    FRACAO_RECARREGAR: 0.45,
    FRACAO_TETO: 0.8,        /* duas medidas seguidas aqui recarregam */
    FRACAO_ULTIMA: 0.9,      /* uma medida aqui recarrega: a próxima pode ser o "Out of Memory" */
    FRACAO_RAPIDA: 0.7,      /* daqui para cima mede de novo em RAPIDO_MS */
    RAPIDO_MS: 5000,
    FRACAO_PISO: 0.6,        /* faixa com o botão se o MENOR heap das últimas AMOSTRAS_PISO amostras passar disto (ver o roteiro acima) */
    AMOSTRAS_PISO: 3,
    ALIVIO_INTERVALO_MS: 5 * 60 * 1000,   /* no máximo 1 limpeza de cache a cada 5 min: soltar o cache e refazê-lo em seguida viraria pico em ciclo */
    ESPERA_RECARREGAR_MS: 2500,
    SALTO_PERFIL_MB: 400,
    JANELA_ANTI_LACO_MS: 10 * 60 * 1000,
    _t: null, _seq: 0, _recarregando: false, _hist: null, _avisouLaco: false, _tetoSeg: 0, _rapT: null, _faixaEm: 0, _inicio: 0, _perfil: null, _ultimoUsado: 0, _perfisEnviados: 0,

    medir: function () {
      var pm = global.performance && global.performance.memory;
      if (!pm || !pm.jsHeapSizeLimit) return null;
      return { usadoMB: Math.round(pm.usedJSHeapSize / 1048576), totalMB: Math.round(pm.totalJSHeapSize / 1048576), limiteMB: Math.round(pm.jsHeapSizeLimit / 1048576) };
    },
    /* contadores BARATOS (nada que percorra a cena ou serialize lista grande) */
    /* ⚠ nuvemUltMsgs (20/10/2026): o `code` sozinho não separa as recusas — o Firestore diz invalid-argument para lista
       dentro de lista E para documento grande demais, e só o texto diz qual. Vão os 80 primeiros caracteres da mensagem
       (a do SDK fala de campo e documento, nunca do valor), com e-mail e identificador longo trocados por marcas — o
       registro é diagnóstico, não pode levar dado de cliente. */
    contadores: function () {
      var c = {}, d = global.document;
      try { c.tela = global.App ? String(global.App.view || "") : ""; } catch (e) {}
      try { if (d) { c.dom = d.getElementsByTagName("*").length; c.canvas = d.getElementsByTagName("canvas").length; c.iframes = d.getElementsByTagName("iframe").length; } } catch (e) {}
      try { var B = global.BIM; if (B) { c.bimOps = B.editarOps ? B.editarOps().length : -1; c.bimModelos = (B.modelos || []).length; } } catch (e) {}
      try { var G = global.Gestao; if (G) { c.bimSel = String(G._bimSel || ""); c.bimElementos = (G._bimElementos || []).length; } } catch (e) {}
      /* a saúde do DESENHO do 3D (23/10/2026, "o 3D some do nada"): perdas de contexto WebGL, quadros com erro e o
         aviso que está na vista — o próximo relato chega com prova (js/bim.js, "O 3D NUNCA FICA PRESO VAZIO") */
      try { var B3 = global.BIM; if (B3 && B3.saude3d) { var s3 = B3.saude3d(); if (s3) { c.bim3dPerdas = s3.perdas; c.bim3dErros = s3.erros; c.bim3dAviso = s3.aviso ? String(s3.aviso.cod || s3.aviso.tipo || "") : ""; } } } catch (e) {}
      try {
        var esp = global.Store && global.Store._d && global.Store._d.esp;
        if (esp) { var n = 0, ch = 0; for (var k in esp) if (Object.prototype.hasOwnProperty.call(esp, k)) { n++; ch += (esp[k] && esp[k].raw) ? esp[k].raw.length : 0; } c.storeChaves = n; c.storeMB = Math.round(ch / 1048576); }
      } catch (e) {}
      try { var N = global.Nuvem; if (N) { c.nuvemLigada = !!N.ligado; c.nuvemFalhas = (N._falhas || []).length; c.nuvemOuvintes = (N._un || []).length; c.nuvemUltFalhas = (N._falhas || []).slice(-4).map(function (f) { return String(f.entidade || "") + ":" + String(f.codigo || "").slice(0, 40) + (typeof f.tam === "number" ? ":" + f.tam : ""); }); c.nuvemUltMsgs = (N._falhas || []).slice(-4).map(function (f) { return msgSegura(f.msg); }); var fe = N._filaEsc || {}, fa = 0; for (var kf in fe) if (Object.prototype.hasOwnProperty.call(fe, kf) && fe[kf]) fa += fe[kf].ativos || 0; c.nuvemNoAr = fa; } } catch (e) {}
      /* ⚠ O QUE ESPERA CONFIRMAÇÃO, DE QUE TAMANHO, HÁ QUANTO TEMPO, E O QUE O SDK DISSE (23/10/2026). Com só o
         nuvemNoAr e as falhas, "o servidor nunca confirma" e "confirma em 2 minutos" pareciam a mesma coisa. A vigia de
         saúde acusa: nuvemPendIdadeS alto (o mais velho sem confirmação), nuvemPendMaior (entidade:tamanho da carga em
         caracteres do JSON) e nuvemSdk (código:mensagem do Firestore — o motivo real quando ele repete calado). */
      try {
        var Nd = global.Nuvem;
        if (Nd && typeof Nd.diag === "function") {
          var dg = Nd.diag() || {};
          c.nuvemPend = dg.pendentes || 0;
          c.nuvemPendIdadeS = dg.idadeS || 0;
          c.nuvemPendMaior = dg.maior ? String(dg.maior.ent || "") + ":" + (+dg.maior.tam || 0) : "";
          c.nuvemSdk = (dg.sdk || []).map(function (x) { return String((x && x.cod) || "").slice(0, 30) + ":" + msgSegura(x && x.msg); });
        }
      } catch (e) {}
      /* FLUIDEZ (25/10/2026): a TROCA DE VISTA do BIM (do clique ao 2º quadro, as últimas 40: js/gestao.js _bimVxMedir),
         as vistas 2D abertas/feitas de antemão, o segundo plano e o TAMANHO DO CACHE — o vigia de saúde
         (RA-Central\scripts\saude-orcapro) acusa a regressão (troca lenta, cache acima do teto) sem ninguém medir à mão */
      try {
        var Gv = global.Gestao, tr = Gv && Gv._bimTrocas && Gv._bimTrocas.resumo ? Gv._bimTrocas.resumo() : null;
        if (tr) { c.vistaTrocaN = tr.n; c.vistaTrocaMed = tr.mediana; c.vistaTrocaMax = tr.maior; c.vistaTrocaUlt = tr.ultimo; }
        /* 28/12/2026: a VOLTA (meta 150 ms) separada da 1ª ABERTURA (com o montar), o tempo por TIPO de vista [trocas, mediana]
           e quantas ficaram fora por a janela estar escondida — só tipo, nunca o nome da vista */
        if (tr) { c.vistaVoltaN = tr.nVolta; c.vistaVoltaMed = tr.medVolta; c.vistaTrabMed = tr.medTrab; c.vistaAbreN = tr.nAbre; c.vistaAbreMed = tr.medAbre; c.vistaTipos = tr.tipos; c.vistaTrocaFora = tr.fora; }
        if (Gv && typeof Gv._bimCacheTotalB === "number") c.bimcacheMB = Math.round(Gv._bimCacheTotalB / 1048576);
        var P2 = global.Bim2D;
        if (P2 && P2._cache) { c.d2Abertas = Object.keys(P2._cache).length; c.d2Antes = Object.keys(P2._pre || {}).length; if (P2._fila) { c.d2Fundo = P2._fila.feitas; c.d2FundoUltMs = Math.round(P2._fila.ultMs || 0); } }
      } catch (e) {}
      try { if (this._armaz) { c.armazMB = this._armaz.usoMB; if (this._armaz.idbMB != null) c.armazIdbMB = this._armaz.idbMB; } this._lerArmaz(); } catch (e) {}
      try { var A = global.Analitico; if (A) { c.analitico = !!A.carregado; c.analiticoComp = String(A.competencia || ""); } } catch (e) {}
      try { if (global.Carregar && global.Carregar._grupos) c.grupos = Object.keys(global.Carregar._grupos).join(","); } catch (e) {}
      return c;
    },
    /* o armazenamento do site (navigator.storage: IndexedDB + cache do service worker + localStorage), no máximo a cada
       5 min — a resposta é assíncrona e entra na leitura SEGUINTE (os contadores são síncronos) */
    _armaz: null, _armazEm: 0,
    _lerArmaz: function () {
      var nav = global.navigator, self = this, t = this.agora();
      if (!nav || !nav.storage || typeof nav.storage.estimate !== "function" || (this._armazEm && t - this._armazEm < 300000)) return;
      this._armazEm = t;
      try {
        nav.storage.estimate().then(function (e) {
          var d = e && e.usageDetails;
          self._armaz = { usoMB: Math.round(((e && e.usage) || 0) / 1048576), idbMB: d && d.indexedDB != null ? Math.round(d.indexedDB / 1048576) : null };
        })["catch"](function () {});
      } catch (e) {}
    },
    enviar: function (a) {
      try {
        var loc = global.location;
        if (!loc || !/^(localhost|127\.0\.0\.1)$/.test(loc.hostname) || typeof global.fetch !== "function") return;
        global.fetch("/__diag/memoria", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a), keepalive: true })["catch"](function () {});
      } catch (e) {}
    },
    /* ⚠ O PICO É SÍNCRONO (medido em 19/10/2026 21:19→21:21 no uso real): 506 MB → 2,97 GB em <100 s, sem mudar
       tela, operações nem DOM, e o intervalo de 20 s não rodou nesse meio (a página estava ocupada) — por isso a
       recarga de 6 s não chegou a tempo e a página caiu. O Profiler do navegador (precisa do cabeçalho
       `Document-Policy: js-profiling`, que o server/static.js manda no HTML) amostra a pilha o tempo todo; no
       primeiro tick depois do salto, ele é parado e as funções que mais apareceram vão para o diag/. */
    _iniciarPerfil: function () {
      var P = global.Profiler, self = this;
      if (typeof P !== "function" || this._perfil) return false;
      try {
        this._perfil = new P({ sampleInterval: 50, maxBufferSize: 12000 });
        if (this._perfil.addEventListener) this._perfil.addEventListener("samplebufferfull", function () { var pf = self._perfil; self._perfil = null; try { pf.stop()["catch"](function () {}); } catch (e) {} self._iniciarPerfil(); });
        return true;
      } catch (e) { this._perfil = null; return false; }
    },
    /* resume um rastro do Profiler: as funções no topo da pilha (próprio) e em qualquer ponto dela (total) */
    resumirRastro: function (tr) {
      var fr = (tr && tr.frames) || [], st = (tr && tr.stacks) || [], sa = (tr && tr.samples) || [], rs = (tr && tr.resources) || [];
      var memoNome = {};   /* o nome de cada quadro da pilha, uma vez só (as amostras repetem os mesmos quadros milhares de vezes) */
      var nome = function (i) { if (memoNome[i] !== undefined) return memoNome[i]; var f = fr[i] || {}; var r = f.resourceId != null ? String(rs[f.resourceId] || "").replace(/^.*\/\/[^/]+\//, "").replace(/\?.*$/, "") : ""; return (memoNome[i] = (f.name || "(anônima)") + (r ? " " + r + ":" + (f.line || 0) : "")); };
      var proprio = {}, total = {}, n = 0;
      sa.forEach(function (x) {
        if (x.stackId == null) return; n++;
        var s0 = st[x.stackId]; if (!s0) return;
        var top = nome(s0.frameId); proprio[top] = (proprio[top] || 0) + 1;
        var visto = {}, s1 = s0, g = 0;
        while (s1 && g++ < 200) { var k = nome(s1.frameId); if (!visto[k]) { visto[k] = 1; total[k] = (total[k] || 0) + 1; } s1 = s1.parentId != null ? st[s1.parentId] : null; }
      });
      var topo = function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 25); };
      return { amostras: n, proprio: topo(proprio), total: topo(total) };
    },
    _mandarPerfil: function (motivo, m) {
      var self = this, pf = this._perfil;
      if (!pf || this._perfisEnviados >= 3) return;
      this._perfil = null; this._perfisEnviados++;
      try {
        pf.stop().then(function (tr) {
          self.enviar({ tipo: "perfil", em: new Date(self.agora()).toISOString(), motivo: motivo, m: m, c: self.contadores(), r: self.resumirRastro(tr), versao: global.CONFIG && global.CONFIG.versao });
          self._iniciarPerfil();
        })["catch"](function () { self._iniciarPerfil(); });
      } catch (e) { this._iniciarPerfil(); }
    },
    _lerRecarga: function () { try { return +(global.sessionStorage.getItem(CHAVE_RECARGA) || 0); } catch (e) { return 0; } },
    _gravarRecarga: function (t) { try { global.sessionStorage.setItem(CHAVE_RECARGA, String(t)); } catch (e) {} },
    agora: function () { return Date.now(); },
    tick: function (rapida) {
      var m = this.medir(); if (!m) return null;
      var a = { em: new Date(this.agora()).toISOString(), seq: ++this._seq, segDesdeAbrir: Math.round((this.agora() - this._inicio) / 1000), m: m, c: this.contadores() };
      try { a.versao = global.CONFIG && global.CONFIG.versao; } catch (e) {}
      var fr = m.limiteMB ? m.usadoMB / m.limiteMB : 0, salto = this._ultimoUsado ? m.usadoMB - this._ultimoUsado : 0;
      this._ultimoUsado = m.usadoMB;
      if (salto >= this.SALTO_PERFIL_MB || fr >= this.FRACAO_RECARREGAR) this._mandarPerfil(salto >= this.SALTO_PERFIL_MB ? "salto de " + salto + " MB" : "memória alta", m);
      /* as últimas AMOSTRAS_PISO medidas — o piso é a menor delas (o que sobra depois que o coletor passou) */
      /* ⚠ a medida rápida (5 s) não entra no piso: três dela são 10 s, e o piso é sobre ~60 s */
      var h = this._hist || (this._hist = []);
      if (!rapida) { h.push(m.usadoMB); while (h.length > this.AMOSTRAS_PISO) h.shift(); }
      var piso = h.length >= this.AMOSTRAS_PISO ? Math.min.apply(Math, h) : 0;
      a.pisoMB = piso;
      this._tetoSeg = fr >= this.FRACAO_TETO ? this._tetoSeg + 1 : 0;
      if (fr >= this.FRACAO_RAPIDA && !this._recarregando) this._medirLogo();
      if (fr >= this.FRACAO_RECARREGAR) {
        var pisoAlto = !!(m.limiteMB && piso / m.limiteMB >= this.FRACAO_PISO);
        if (this._recarregando) a.alerta = "recarregando";
        else if (this._tetoSeg >= 2 || fr >= this.FRACAO_ULTIMA) {
          /* antes de recarregar, solta os caches e avisa (aliviar ignora o intervalo de 5 min aqui: é a última chance) */
          this.aliviar(m, true);
          a.alerta = this.proteger(m) || "alto";
        } else {
          a.alerta = this.aliviar(m);        /* o coletor recolhe em segundos: só solta caches, calado */
          if (pisoAlto) { a.alerta = "piso"; this.sugerir(m); }
        }
      }
      this.enviar(a);
      return a;
    },
    _medirLogo: function () {
      if (this._rapT) return;
      var self = this;
      this._rapT = (global.setTimeout || setTimeout)(function () { self._rapT = null; try { self.tick(true); } catch (e) {} }, this.RAPIDO_MS);
    },
    /* a memória segue alta mesmo depois de o coletor passar: a pessoa escolhe a hora de recarregar (1 vez a cada 30 min) */
    SUGERIR_MS: 30 * 60 * 1000,
    sugerir: function (m) {
      var t = this.agora(), d = global.document, self = this;
      if (this._faixaEm && t - this._faixaEm < this.SUGERIR_MS) return false;
      this._faixaEm = t;
      if (!d || !d.createElement || !d.body) return false;
      try {
        var f = d.getElementById("orc-memoria"); if (f && f.parentNode) f.parentNode.removeChild(f);
        f = d.createElement("div"); f.id = "orc-memoria"; f.setAttribute("role", "status");
        f.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99998;display:flex;flex-wrap:wrap;gap:10px;align-items:center;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 14px;border-radius:12px;background:#0f2740;color:#fff;font:13px/1.35 'Segoe UI',system-ui,Arial,sans-serif;box-shadow:0 8px 26px rgba(0,0,0,.3)";
        var tx = d.createElement("span"); tx.style.cssText = "flex:1 1 260px"; tx.textContent = "O OrçaPRO está usando muita memória (" + m.usadoMB + " MB). Quando puder, recarregue: ele volta nesta mesma tela.";
        var b = d.createElement("button"); b.type = "button"; b.textContent = "Recarregar e voltar aqui"; b.style.cssText = "background:#fff;color:#0f2740;border:0;border-radius:6px;padding:7px 12px;font-weight:700;cursor:pointer";
        var x = d.createElement("button"); x.type = "button"; x.textContent = "Depois"; x.style.cssText = "background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:6px;padding:7px 12px;cursor:pointer";
        x.onclick = function () { if (f.parentNode) f.parentNode.removeChild(f); };
        b.onclick = function () { b.disabled = true; self._soltarPendente(); self._recarregarDepoisDoBanco(); };
        f.appendChild(tx); f.appendChild(b); f.appendChild(x); d.body.appendChild(f);
      } catch (e) { return false; }
      return true;
    },
    _soltarPendente: function () { try { if (global.Gestao && global.Gestao._bimEdFlush) global.Gestao._bimEdFlush(); } catch (e) {} },
    /* a memória passou do limite: solta o que é refeito sob demanda (o cache do desenho das instalações na planta/corte) e
       avisa quem mais guarda cache (evento). Calado para a pessoa. Devolve "aliviando". */
    aliviar: function (m, forcar) {
      var t = this.agora();
      if (forcar || !this._alivioEm || t - this._alivioEm >= this.ALIVIO_INTERVALO_MS) {
        this._alivioEm = t;
        try { var HS = global.HidSombra; if (HS && HS.cache && HS.cache.clear) { HS.cache.clear(); HS.cache.bytes = 0; } } catch (e) {}
        /* quem ouve: js/biminstui.js (o cache de geometria das instalações solta as gerações que não estão na cena) */
        try { if (typeof global.dispatchEvent === "function" && typeof global.CustomEvent === "function") global.dispatchEvent(new global.CustomEvent("orcapro:memoria-alta", { detail: { usadoMB: m.usadoMB } })); } catch (e) {}
      }
      return "aliviando";
    },
    /* devolve o que fez: "recarregando" | "so-aviso" | null */
    proteger: function (m) {
      if (this._recarregando) return "recarregando";
      var ult = this._lerRecarga(), t = this.agora();
      var toast = function (msg) { try { if (global.UI && global.UI.toast) global.UI.toast(msg, "aviso", 9000); } catch (e) {} };
      if (ult && t - ult < this.JANELA_ANTI_LACO_MS) {
        if (!this._avisouLaco) { this._avisouLaco = true; toast("A memória desta página está alta de novo (" + m.usadoMB + " MB). Salve o que estiver fazendo e recarregue (F5) quando puder."); }
        return "so-aviso";
      }
      this._recarregando = true;
      this._gravarRecarga(t);
      try { if (global.Gestao && global.Gestao._bimEdFlush) global.Gestao._bimEdFlush(); } catch (e) {}
      toast("A memória desta página chegou a " + m.usadoMB + " MB. O OrçaPRO vai salvar e recarregar em " + Math.round(this.ESPERA_RECARREGAR_MS / 1000) + " s para não cair e voltar nesta mesma tela. Seus dados ficam.");
      var self = this;
      (global.setTimeout || setTimeout)(function () { try { if (global.Gestao && global.Gestao._bimEdFlush) global.Gestao._bimEdFlush(); } catch (e) {} self._recarregarDepoisDoBanco(); }, this.ESPERA_RECARREGAR_MS);
      return "recarregando";
    },
    /* ⚠ o banco termina a gravação da última edição ANTES de recarregar (gravação segura, 20/12/2026; teto 4 s) */
    _recarregarDepoisDoBanco: function () {
      var self = this, esp = null, okBim = true;
      /* ⚠ as DUAS confirmações (revisão Codex v2): o BIM sem nada só na memória, e o banco terminado */
      try { if (global.Gestao && global.Gestao._bimEdFlush) okBim = global.Gestao._bimEdFlush() !== false; } catch (eB) { okBim = false; }
      try { if (global.Store && global.Store.aguardarGravacoes) esp = global.Store.aguardarGravacoes(4000); } catch (e) { esp = null; }
      /* ⚠ o banco não confirmou (revisão Codex v2): recarregar perderia o que só está no espelho — não recarrega e avisa */
      var naoDeu = function () {
        self._recarregando = false;
        try { if (global.UI && global.UI.toast) global.UI.toast("Não recarreguei a página: há dados ainda não gravados no disco. Faça o Backup (ou salve o projeto em arquivo) e então recarregue com F5.", "erro", 15000); } catch (e) {}
      };
      if (!okBim) { naoDeu(); return; }
      if (esp && esp.then) esp.then(function (ok) { if (ok === false) naoDeu(); else self.recarregar(); }, naoDeu);
      else this.recarregar();
    },
    recarregar: function () { try { if (global.Retomar) global.Retomar.marcarSaida("memoria"); } catch (eR) {} try { global.location.reload(); } catch (e) {} },
    iniciar: function () {
      if (this._t || !this.medir()) return false;
      var self = this; this._inicio = this.agora(); this._iniciarPerfil();
      this._t = (global.setInterval || setInterval)(function () { try { self.tick(); } catch (e) {} }, this.INTERVALO_MS);
      return true;
    }
  };
  global.MemVigia = V;
  if (global.document && global.setTimeout) global.setTimeout(function () { V.iniciar(); }, 5000);
})(typeof window !== "undefined" ? window : this);
