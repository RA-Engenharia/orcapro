/* Service Worker do OrçaPRO IA (app instalável). Network-first com cache de fallback:
 * - servidor local rodando -> sempre a versão mais nova (e cacheia tudo);
 * - servidor parado / offline -> abre do cache (dá pra usar sem rodar o Iniciar-OrcaPRO).
 * Só cacheia o MESMO domínio (IA, servidor de licença e fontes externas vão direto pra rede). */
/* IMPORTANTE: o nome do cache carrega a versão. A cada release o 'activate' abaixo apaga
 * os caches de versões antigas -> força buscar o código novo (evita app rodando JS velho após update). */
/* ⚠ ESTE NÚMERO TEM QUE SER O MESMO DE js/config.js.
 * Ele ficou parado na 1.1.146 enquanto o app ia para a 1.1.148 — duas releases
 * sem purgar o cache do PWA. Como o fetch é network-first, quem estava online
 * não viu problema; quem abriu offline seguiu com arquivo velho, sem erro em
 * lugar nenhum. Passo manual em release é passo que uma hora não acontece:
 * agora o packer REPROVA o pacote se os dois números divergirem
 * (tools/check-versao.js, chamado no empacotar-cliente.ps1). */
var CACHE = 'orcapro-app-v1.2.671';

/* ⚠ SEM skipWaiting NO INSTALL, E PRÉ-CACHE CONFERIDO (21/11/2026).
 * Roteiro do defeito (1.2.308 → 1.2.410, notebook do Rogério): o worker novo
 * assumia sozinho (skipWaiting + clients.claim) no meio da atualização, cada
 * `c.add(u).catch(function () {})` engolia o arquivo que falhou (o servidor
 * local estava se reiniciando) e o worker se instalava SEM o
 * js/pacotes/bim.js?v=… — que é cache-first: "Faltou baixar" e nenhuma nova
 * tentativa. Agora:
 *   · o que a página precisa para abrir (index.html, os pacotes do
 *     js/pacotes/lista.json) é OBRIGATÓRIO: até 3 tentativas cada, com o
 *     tamanho conferido pelo `tamanhos` da lista quando ela traz; faltou um,
 *     o install FALHA e o worker velho segue com o cache velho inteiro
 *     (ou entra a versão nova inteira, ou fica a velha);
 *   · o worker novo ESPERA. Ele só assume quando a página pede
 *     ("Aplicar agora" → mensagem orcapro:aplicar, js/autoupdate.js) ou
 *     quando todas as janelas fecham ("Ao reabrir"). Primeiro install
 *     (nenhum worker ativo) assume na hora, como sempre. */
self.addEventListener('message', function (e) {
  if (e && e.data && e.data.tipo === 'orcapro:aplicar') self.skipWaiting();
});
function guardarConferido(c, u, bytes, tentativas) {
  var req = new Request(u, { cache: 'reload' });
  return fetch(req).then(function (r) {
    if (!r || !r.ok) throw new Error('HTTP ' + (r && r.status) + ' em ' + u);
    return r.clone().blob().then(function (b) {
      if (typeof bytes === 'number' && b.size !== bytes) throw new Error('tamanho ' + b.size + ' != ' + bytes + ' em ' + u);
      return c.put(u, r);
    });
  }).catch(function (err) {
    if (tentativas > 1) return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return guardarConferido(c, u, bytes, tentativas - 1); });
    throw err;
  });
}
self.addEventListener('install', function (e) {
  if (!self.registration || !self.registration.active) self.skipWaiting();   // primeira vez: nada a preservar
  // Pré-cacheia o leitor de .xls (SheetJS): é lazy-load — não é baixado no boot normal do app,
  // então sem isto o import de .xls quebraria offline após instalar. Falha silenciosa (não trava o install).
  // Idem para o leitor de PDF (pdf.js): nota fiscal em PDF e volumetria de planta
  // carregam o módulo sob demanda — sem pré-cache, a primeira tentativa offline falha.
  // E idem para o GERADOR de planilha (ExcelJS), vendorizado na v1.1.142: antes vinha
  // de CDN e nunca passava por aqui; agora é arquivo nosso, lazy como os outros dois —
  // sem esta linha, exportar Excel offline falharia justamente em quem instalou o app.
  e.waitUntil(caches.open(CACHE).then(function (c) {
    /* v1.1.234 — O SHELL TAMBÉM SE PRÉ-CACHEIA. Só os vendors entravam no
       install; index/css/js só caíam no cache quando uma página CONTROLADA os
       buscava. Depois de cada atualização (que apaga os caches e desregistra
       o SW), a primeira visita carrega SEM controlador — nada era cacheado e
       o PWA não abria offline até a SEGUNDA visita online. No canteiro sem
       sinal, isso é o app não abrir no dia seguinte ao update.
       A lista vem do próprio index.html em runtime (fetch + regex nos <script>
       e <link>): lista à mão aqui dessincronizaria na primeira release. */
    var fixos = ['./', './index.html', './manifest.webmanifest',
      /* pedido pelo index.html só depois do load, por script: a varredura
         abaixo (src="/href=") não o vê */
      './css/fontes-proposta.css',
      /* a letra do modelador: pedida pelo js/carregar.js quando o BIM abre */
      './css/fontes-bim.css',
      /* a tela de entrada (identidade de 23/12/2026): vêm do CSS, a varredura do index.html não as vê */
      './img/login-3d-orcapro.jpg', './img/login-3d-cplpro.jpg',
      /* as marcas do menu lateral (js/gestao.js MARCA_MENU): pedidas por script */
      './img/nativbim.svg', './img/cplpro.svg',
      /* os ícones da fita do NativBIM (as cores; o desenho é vetor): sem elas a fita abre sem ícone no canteiro sem sinal */
      './css/bim-icones.css',
      /* a ferramenta na mão (js/ferramaoui.js): pedidas por script, na primeira medida */
      './img/ferramao/trena-corpo.webp', './img/ferramao/trena-gancho.webp', './img/ferramao/laser-corpo.webp', './img/ferramao/trena-foto.webp', './img/ferramao/laser-foto.webp',
      './img/ferramao/nivel.webp', './img/ferramao/esquadro.webp', './img/ferramao/colher.webp', './img/ferramao/desempenadeira.webp', './img/ferramao/grifo.webp', './img/ferramao/alicate.webp',
      './img/ferramao/serrote.webp', './img/ferramao/rolo.webp', './img/ferramao/marreta.webp', './img/ferramao/lapis.webp', './img/ferramao/tocha.webp', './img/ferramao/carimbo.webp',
      /* ⚠ OS import DO VISUALIZADOR (js/bim.js). Até 10/10/2026 eles vinham
         em toda abertura (o módulo estava no index.html) e o fetch abaixo os
         guardava; com o BIM sob demanda (js/carregar.js), quem nunca abriu o
         BIM com sinal não os teria no canteiro sem internet. */
      './bim/vendor/three.module.js', './bim/vendor/web-ifc-api.js', './bim/vendor/OrbitControls.js',
      './bim/vendor/Sky.js', './bim/cristal.js', './bim/vendor/RoomEnvironment.js', './bim/vendor/RoundedBoxGeometry.js',
      './js/vendor/xlsx.full.min.js', './js/vendor/exceljs.min.js',
      './js/vendor/pdfjs/pdf.min.mjs', './js/vendor/pdfjs/pdf.worker.min.mjs'];
    /* ⚠ NA PUBLICAÇÃO OS SCRIPTS SÃO PACOTES (tools/construir-pacotes-js.js,
       10/10/2026). O index.html é o mesmo do desenvolvimento e continua citando
       os ~300 arquivos (dentro de <template>); guardar todos eles aqui faria o
       celular baixar de novo, em segundo plano, tudo que os pacotes acabaram de
       evitar. A lista do que guardar vem então do js/pacotes/lista.json, que só
       existe na publicação; sem ele (desenvolvimento), vale a varredura do
       index.html de antes. O CSS sai do index.html nos dois casos. */
    var lista = fetch('./js/pacotes/lista.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    var indice = fetch('./index.html').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; });
    return Promise.all([lista, indice])
      .then(function (rs) {
        var pac = rs[0] && rs[0].precache && rs[0].precache.length ? rs[0].precache : null, html = rs[1], extras = [];
        var tam = (rs[0] && rs[0].tamanhos) || {};
        if (!html) throw new Error('index.html não veio');   // servidor fora: não instala um worker vazio
        var re = /(?:src|href)="((?:js|css)\/[^"]+)"/g, m;
        while ((m = re.exec(html))) { if (!pac || m[1].indexOf('css/') === 0) extras.push('./' + m[1]); }
        var obrig = ['./index.html'];
        if (pac) pac.forEach(function (u) { obrig.push('./' + u); });
        var soltos = fixos.concat(extras).filter(function (u) { return obrig.indexOf(u) < 0; });
        return Promise.all(obrig.map(function (u) { return guardarConferido(c, u, tam[u.slice(2)], 3); }))
          .then(function () { return Promise.all(soltos.map(function (u) { return c.add(u).catch(function () {}); })); });
      });
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    /* ⚠ o cache do LINK da RA/RV (orcapro-rv-*, js/rvvisor.js) não é da
       versão do app: guarda os modelos para abrir sem internet até o link
       vencer. Apagado aqui, toda atualização zerava o uso sem internet de
       quem já tinha aberto o link — e ninguém avisaria. */
    caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return (k === CACHE || k.indexOf('orcapro-rv-') === 0) ? null : caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; // IA (:3041), licença (VPS), SDK do Firebase: rede direto
  /* as rotas do link (/rv/t, /rv/f, /rv/notas…) são do js/rvvisor.js, que
     guarda o que precisa com validade própria; aqui o .ifc (até 80 MB) ficaria
     guardado DUAS vezes no celular */
  if (url.pathname.indexOf('/rv/') === 0) return;
  /* ⚠ /__update/* é a pergunta "qual versão está no disco / há versão nova?": resposta guardada mente. Sem rede, o catch abaixo
     devolvia a consulta ANTIGA do cache e o selo podia dizer "você está na versão mais nova" (revisão Codex v2, 20/12/2026). */
  if (url.pathname.indexOf('/__update/') === 0) return;
  /* PACOTE COM CARIMBO DE CONTEÚDO (js/pacotes/bim.js?v=<hash>, gerado na
     publicação): o endereço muda quando o conteúdo muda, então o que está
     guardado nunca fica velho — sai do cache sem ir à rede. É o que deixa a
     segunda entrada no BIM instantânea no celular, com ou sem sinal. */
  if (/\.js$/.test(url.pathname) && /^\?v=[0-9a-f]{8,}$/.test(url.search)) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req).then(function (m) {
        return m || fetch(req).then(function (r) { if (r && r.ok) c.put(req, r.clone()); return r; });
      });
    }));
    return;
  }
  e.respondWith(
    fetch(req).then(function (r) {
      if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
      return r;
    }).catch(function () {
      /* ⚠ O respondWith NUNCA PODE RECEBER undefined (21/10/2026, console do Rogério na 1.2.168:
         "Uncaught (in promise) TypeError: Failed to convert value to 'Response'" + "The FetchEvent for
         /?_upd=… resulted in a network error"). Roteiro: a atualização automática apaga os caches e
         reinicia o servidor local; a recarga com ?_upd= cai com o servidor ainda subindo; o pré-cache do
         install falhou pelo mesmo motivo; e este catch devolvia `undefined` — página em branco, sem recado.
         Agora: a navegação procura a cópia guardada IGNORANDO a busca (o ?_upd= muda a cada atualização e
         nunca está guardado com ela) e, sem cópia nenhuma, mostra "reiniciando" e tenta de novo sozinha;
         o resto devolve um erro de rede de verdade (Response.error), que o fetch de quem pediu já trata. */
      var nav = req.mode === 'navigate';
      return caches.match(req, nav ? { ignoreSearch: true } : undefined).then(function (m) {
        if (m) return m;
        if (!nav) return Response.error();
        return caches.match('./index.html').then(function (i) { return i || caches.match('./'); }).then(function (i) {
          return i || new Response(
            '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="3">' +
            '<title>OrçaPRO</title><body style="font:16px system-ui,sans-serif;padding:40px;color:#1e293b">' +
            '<b>O OrçaPRO está reiniciando.</b><br>Esta página tenta de novo sozinha a cada 3 segundos. ' +
            'Se não abrir em 1 minuto: no computador, rode o Iniciar-OrcaPRO; no celular, confira a internet.</body>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        });
      });
    })
  );
});
