/* =====================================================================
 * BimInicio — a TELA INICIAL do NativBIM (pedido 164 do RT da RA, 26/12/2026)
 * ---------------------------------------------------------------------
 * Pedido: abrir o NativBIM numa tela atrativa, com o cubo BIM bem grande no
 * centro que "vai explodir e virar o logo", as fases do BIM e o que cada uma
 * faz, o que muda no Brasil e em que ano o BIM passa a ser obrigatório,
 * novidades, e os projetos recentes com a imagem isométrica de cada um.
 *
 * Aqui moram os DADOS dessa tela, o motor PURO do palco (o que está acontecendo
 * no instante t) e o desenho dele. Quem abre projeto, lista recentes e liga os
 * botões continua sendo js/bimprojetosui.js; o cubo e o N são de
 * js/bimcubologo.js, os mesmos do canto do 3D.
 *
 * ⚠ DATA E NÚMERO DE LEI só entram aqui com o texto oficial aberto na frente.
 *   Muito blog escreve "BIM obrigatório em 2026"; o Decreto 10.306/2020 não diz
 *   isso. As datas abaixo são as dele (planalto.gov.br).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* a mesma ordem das FASES do cubo; `cor` sai do degradê da viga */
  var FASES = [
    { sigla: "3D", nome: "Modelo", cor: "#ffd528", oque: "A obra construída primeiro no computador, peça por peça, com medida e material.", aqui: "Arquitetura, estrutura, hidráulica, elétrica e climatização no mesmo modelo. As pranchas saem dele." },
    { sigla: "4D", nome: "Planejamento", cor: "#a9d04f", oque: "Cada peça ganha uma data. Dá para ver a obra subir antes de ela começar.", aqui: "As peças se ligam às tarefas do cronograma, com a obra dia a dia no 3D e a curva S." },
    { sigla: "5D", nome: "Orçamento", cor: "#37c36d", oque: "Quantidade e preço saem do próprio modelo, sem medir de novo na régua.", aqui: "O quantitativo do modelo vira orçamento com as composições da SINAPI." },
    { sigla: "6D", nome: "Sustentabilidade", cor: "#29b2b4", oque: "Quanto a construção dura e quanto consome ao longo da vida dela.", aqui: "Plano de manutenção preventiva por serviço, com a vida útil mínima da NBR 15575." },
    { sigla: "7D", nome: "Operação e manutenção", cor: "#5b9dff", oque: "O modelo acompanha o prédio pronto: o que manter, quando e a que custo.", aqui: "Custo do ciclo de vida em 20 anos, estimado serviço por serviço." }
  ];

  /* Decreto 10.306, de 2/4/2020: as três fases da obrigação (conferido no planalto.gov.br em 26/12/2026) */
  var MARCOS = [
    { em: "2021-01-01", ano: "2021", nome: "Projetos", texto: "Arquitetura e engenharia, nas obras de grande relevância." },
    { em: "2024-01-01", ano: "2024", nome: "Obra", texto: "Entram a execução e a gestão da obra." },
    { em: "2028-01-01", ano: "2028", nome: "Vida útil", texto: "Entram as obras de média relevância e a manutenção depois de pronta." }
  ];
  var LEIS = [
    { nome: "Decreto 10.306/2020", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10306.htm" },
    { nome: "Estratégia BIM BR", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm" }
  ];
  /* só fonte do governo, com o endereço da notícia */
  var NOTICIAS = [
    { t: "Cartilha orienta o uso do BIM na administração pública", f: "Obrasgov, 2026", url: "https://www.gov.br/obrasgov/pt-br/noticias/2026/cartilha-orienta-implementacao-do-bim-na-administracao-publica" },
    { t: "Ministério leva Células BIM a todas as regiões do Brasil", f: "MDIC, maio de 2026", url: "https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/maio/mdic-leva-celulas-bim-a-todas-as-regioes-do-brasil" },
    { t: "Governo anuncia estratégia nacional da construção industrializada", f: "MDIC, maio de 2026", url: "https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/maio/governo-vai-lancar-estrategia-nacional-da-construcao-industrializada-anuncia-ministro" },
    { t: "Federal do Mato Grosso do Sul terá o primeiro laboratório BIM do Centro-Oeste", f: "MDIC, fevereiro de 2026", url: "https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/fevereiro/federal-do-mato-grosso-do-sul-sera-a-primeira-a-ter-laboratorio-bim-na-regiao-centro-oeste" }
  ];
  /* o que chegou nas últimas versões: trocar aqui a cada entrega que a pessoa enxerga */
  var NOVO = [
    { t: "Alvenaria estrutural num painel só", d: "Aba Alvenaria: blocos de 14 e 19, vergas, cinta, canaleta J no apoio da laje e caderno de montagem." },
    { t: "Troque o tipo da parede vendo a parede", d: "Selecione a parede e clique no tipo, em Propriedades: aparecem o bloco e as camadas de cada uma." },
    { t: "Detalhe isométrico livre", d: "Recorte qualquer trecho do hidrossanitário e leve o isométrico para a prancha." }
  ];

  /* ==================================================== PURO */
  var TEMPO = { chega: 950, espera: 850, monta: 3400, brilho: 620, abre: 700, fase: 4800 };      /* ms */
  function lim(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function suave(t) { t = lim(t); return t * t * (3 - 2 * t); }
  /* o que está acontecendo `t` ms depois de a tela abrir: o cubo chega, se parte, monta o N, dá lugar ao texto e passa UMA vez pelas cinco fases */
  function momento(t) {
    var T = TEMPO, a = T.chega + T.espera, b = a + T.monta, c = b + T.abre, f;
    var o = { entrada: lim(t / T.chega), montagem: lim((t - a) / T.monta), brilho: lim((t - b + 0.06 * T.monta) / (0.06 * T.monta + T.brilho)), abre: suave((t - b) / T.abre), giro: suave((t - a) / (T.monta + 300)), fase: -1, anima: true };
    if (o.brilho >= 1) o.brilho = 0;
    if (t >= c) { f = Math.floor((t - c) / T.fase); o.fase = f < FASES.length ? f : 0; if (f >= FASES.length) o.anima = false; }
    return o;
  }
  var PRONTO = TEMPO.chega + TEMPO.espera + TEMPO.monta + TEMPO.abre + TEMPO.fase * 5 + 1;
  /* em que ponto da obrigação estamos: `hoje` = Date. `parte` = onde fica o "hoje" na régua de 2021 a 2028 (0 a 1) */
  function andamento(hoje) {
    var d = MARCOS.map(function (m) { var p = m.em.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); }), h = hoje.getTime(), i, atual = -1;
    for (i = 0; i < d.length; i++) if (h >= d[i]) atual = i;
    var dias = atual + 1 < d.length ? Math.ceil((d[atual + 1] - h) / 86400000) : 0;
    return { atual: atual, dias: dias, parte: lim((h - d[0]) / (d[d.length - 1] - d[0])), frase: dias ? (dias === 1 ? "Falta 1 dia" : "Faltam " + String(dias).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " dias") + " para a " + (atual + 2) + "ª fase" : "As três fases estão valendo" };
  }
  /* a vista do cubo: azimute (0 = de frente, 90 = da direita) e altura do olho, em graus → a mesma matriz que a câmera do 3D entrega */
  function matriz(az, el) {
    var a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
    return [ca, -sa * se, sa * ce, 0, 0, ce, se, 0, -sa, -ca * se, ca * ce, 0, 0, 0, 0, 1];
  }

  /* ==================================================== O PALCO */
  var BASE = 80;       /* o cubo é desenhado com esta meia-aresta e ampliado: assim o traço engrossa junto e não some no tamanho grande */
  function pontoN(M, CHAO, x, y, z) { return [(x - 1.5 * M.A) * M.K, CHAO + y * M.K, (z - M.B / 2) * M.K]; }
  function piso(c, LG, v) {
    /* a malha do chão, que some para longe */
    var i, k, n = 7, p, q, a;
    c.lineWidth = 0.6; c.strokeStyle = "#5f9bdc";
    for (i = -n; i <= n; i++) for (k = -n; k < n; k++) {
      a = 0.30 * (1 - Math.sqrt(i * i + (k + 0.5) * (k + 0.5)) / n); if (a <= 0.01) continue;
      c.globalAlpha = a; c.beginPath();
      p = LG.projetar(v, [i * 0.5, -1, k * 0.5]); q = LG.projetar(v, [i * 0.5, -1, (k + 1) * 0.5]); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]);
      p = LG.projetar(v, [k * 0.5, -1, i * 0.5]); q = LG.projetar(v, [(k + 1) * 0.5, -1, i * 0.5]); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
    }
    c.globalAlpha = 1;
  }
  /* o cubo da fase escolhida acende: as faces dele que estão à vista. Devolve de onde sai a linha de chamada */
  function acende(c, LG, v, i, forca) {
    var M = LG.MEDIDAS, h = M.H / 5, x0 = 2 * M.A, x1 = 3 * M.A, y0 = h * i, y1 = h * (i + 1), F = LG.FACES, sai = null, fs = [["direita", [[x1, y0, 0], [x1, y0, M.B], [x1, y1, M.B], [x1, y1, 0]]]], k, j, p;
    if (i > 2) { fs.push(["frontal", [[x0, y0, M.B], [x1, y0, M.B], [x1, y1, M.B], [x0, y1, M.B]]], ["posterior", [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]]); }
    if (i === 4) fs.push(["superior", [[x0, y1, 0], [x1, y1, 0], [x1, y1, M.B], [x0, y1, M.B]]]);
    for (k = 0; k < fs.length; k++) {
      if (LG.frente(v, F[fs[k][0]].n) <= 0.05) continue;
      c.beginPath(); for (j = 0; j < 4; j++) { p = LG.projetar(v, pontoN(M, LG.CHAO, fs[k][1][j][0], fs[k][1][j][1], fs[k][1][j][2])); if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }
      c.closePath(); c.globalAlpha = 0.62 * forca; c.fillStyle = FASES[i].cor; c.fill(); c.globalAlpha = forca; c.strokeStyle = "#ffffff"; c.lineWidth = 1.3; c.stroke();
      if (!k) sai = LG.projetar(v, pontoN(M, LG.CHAO, x1, (y0 + y1) / 2, 0));
    }
    c.globalAlpha = 1; return sai || LG.projetar(v, pontoN(M, LG.CHAO, x1, (y0 + y1) / 2, M.B / 2));
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  /* monta o palco dentro de `host`. Devolve { tocar, parar, irPara, estado } */
  function palco(host, op) {
    op = op || {};
    var LG = global.BimCuboLogo, cv = el("canvas", "bi-tela"), txt = el("div", "bi-fase"), abas = el("div", "bi-abas"), novo = el("button", "bi-denovo", "Ver de novo");
    var t0 = 0, corre = 0, fixo = null, az = 0, elv = 0, raf = 0, mostrada = -2, arr = null, ultAbre = -1;
    var quieto = false; try { quieto = !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { quieto = false; }
    host.innerHTML = ""; host.setAttribute("role", "group"); host.setAttribute("aria-label", "As fases do BIM");
    cv.setAttribute("aria-hidden", "true"); novo.type = "button"; novo.setAttribute("data-bi", "denovo");
    abas.setAttribute("role", "tablist"); abas.setAttribute("aria-label", "Fases do BIM, de 3D a 7D"); txt.setAttribute("role", "tabpanel"); txt.id = "bi-fase-texto";
    FASES.forEach(function (f, i) { var b = el("button", "bi-aba", "<b>" + f.sigla + "</b><span>" + f.nome + "</span>"); b.type = "button"; b.style.setProperty("--bi-cor", f.cor); b.setAttribute("role", "tab"); b.setAttribute("data-bi-fase", String(i)); b.setAttribute("aria-controls", "bi-fase-texto"); abas.appendChild(b); });
    host.appendChild(cv); host.appendChild(txt); host.appendChild(abas); host.appendChild(novo);

    function escreve(i) {
      if (i === mostrada) return; mostrada = i;
      [].forEach.call(abas.children, function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); b.tabIndex = k === Math.max(0, i) ? 0 : -1; });
      if (i < 0) { txt.innerHTML = ""; return; }
      var f = FASES[i]; txt.style.setProperty("--bi-cor", f.cor);
      txt.innerHTML = '<div class="bi-f-tit"><b>' + f.sigla + "</b><span>" + f.nome + "</span></div><p>" + f.oque + '</p><p class="bi-f-aqui"><strong>No NativBIM:</strong> ' + f.aqui + "</p>";
    }
    function agora() { return (global.performance && global.performance.now) ? global.performance.now() : Date.now(); }
    function estado() { var m = momento(quieto ? PRONTO : (corre ? agora() - t0 : 0)); if (fixo != null) { m = momento(PRONTO); m.fase = fixo; m.anima = false; } return m; }
    function pintar() {
      var W = cv.clientWidth, H = cv.clientHeight; if (!W || !H || !LG) return null;
      var jan = (cv.ownerDocument && cv.ownerDocument.defaultView) || window, d = Math.min(2, jan.devicePixelRatio || 1), m = estado(), estreito = W <= 640;
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      var c = cv.getContext("2d"); if (!c) return null;
      var meia = estreito ? Math.min(W * 0.27, H * 0.25) : Math.min(W * 0.17, (H - 62) * 0.385), k = meia / BASE, x = estreito ? W / 2 : W * (0.5 - 0.215 * m.abre), y = estreito ? H * 0.27 : (H - 62) * 0.49;
      var v = LG.vista(matriz(18 + 17 * m.giro + az, 24 + elv), x / k, y / k, BASE);
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(d * k, 0, 0, d * k, 0, 0);
      piso(c, LG, v);
      var l = LG.lista(v, { montagem: m.montagem, entrada: m.entrada, brilho: m.brilho, nomes: { frontal: "NATIVBIM", direita: "NATIVBIM", posterior: "NATIVBIM", esquerda: "NATIVBIM" } }); LG.desenhar(c, l, { escala: d * k });
      if (m.fase >= 0) {
        var p = acende(c, LG, v, m.fase, 1);
        LG.desenhar(c, l.filter(function (o) { return o.t === "texto" && o.cubo === m.fase; }), { escala: d * k });      /* o 3D, 4D… por cima da cor que acendeu */
        /* a linha de chamada, como num detalhe de prancha: do cubo até o texto */
        if (!estreito && Math.abs(az) < 60) { var r = txt.getBoundingClientRect(), q = cv.getBoundingClientRect(), X = (r.left - q.left - 12) / k, Y = (r.top - q.top + 22) / k; c.globalAlpha = 0.95; c.strokeStyle = FASES[m.fase].cor; c.lineWidth = 1.1; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(X - 14, Y); c.lineTo(X, Y); c.stroke(); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(p[0], p[1], 2.1, 0, 7); c.fill(); }
      }
      c.globalAlpha = 1; escreve(m.fase);
      if (m.abre !== ultAbre) { ultAbre = m.abre; host.style.setProperty("--bi-abre", String(m.abre)); host.classList.toggle("bi-aberto", m.abre >= 1); }
      cv._bi = { v: v, k: k, m: m };
      return m;
    }
    /* o quadro só corre enquanto há o que andar e a tela está à vista: parado, não gasta placa de vídeo */
    function gira() { raf = 0; var m = pintar(); if (m && m.anima && host.offsetParent && !document.hidden) raf = requestAnimationFrame(gira); }
    function anda() { if (!raf) raf = requestAnimationFrame(gira); }
    function irPara(i) { fixo = i; corre = 1; escreve(i); anda(); }   /* o texto sai no clique, sem esperar o quadro do desenho (PC ocupado atrasava) */
    function tocar(doComeco) { if (doComeco || !corre) { fixo = null; corre = 1; t0 = agora(); az = elv = 0; mostrada = -2; } anda(); }
    function parar() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    abas.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-bi-fase]") : null; if (b) irPara(+b.getAttribute("data-bi-fase")); });
    abas.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : (e.key === "ArrowLeft" ? -1 : 0), i; if (!d) return; e.preventDefault(); i = (Math.max(0, mostrada) + d + 5) % 5; irPara(i); abas.children[i].focus(); });
    novo.addEventListener("click", function () { tocar(true); });
    function sob(e) { var b = cv._bi, r = cv.getBoundingClientRect(), f = b && b.m.montagem >= 1 ? LG.faseEm(b.v, (e.clientX - r.left) / b.k, (e.clientY - r.top) / b.k) : null; return f ? LG.FASES.indexOf(f) : -1; }
    cv.addEventListener("pointerdown", function (e) { if (e.button) return; arr = { x: e.clientX, y: e.clientY, az: az, el: elv, andou: false }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", function (e) {
      if (!arr) { cv.style.cursor = sob(e) >= 0 ? "pointer" : "grab"; return; }
      var dx = e.clientX - arr.x, dy = e.clientY - arr.y; if (Math.abs(dx) + Math.abs(dy) > 4) arr.andou = true;
      if (arr.andou) { cv.style.cursor = "grabbing"; az = arr.az - dx * 0.5; elv = Math.max(-18, Math.min(50, arr.el + dy * 0.35)); anda(); }
    });
    cv.addEventListener("pointerup", function (e) { var a = arr, i; arr = null; if (a && !a.andou && (i = sob(e)) >= 0) irPara(i); });
    cv.addEventListener("pointercancel", function () { arr = null; });
    if (global.ResizeObserver) { try { new global.ResizeObserver(function () { if (corre) anda(); }).observe(cv); } catch (e2) {} }
    document.addEventListener("visibilitychange", function () { if (!document.hidden && host.offsetParent && corre) anda(); });
    return { tocar: tocar, parar: parar, irPara: irPara, estado: estado, pintar: pintar };
  }

  function link(u, t, cls) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer"' + (cls ? ' class="' + cls + '"' : "") + ">" + t + "</a>"; }
  /* a coluna da direita: o que vale no Brasil, notícias e o que chegou no programa */
  function htmlDireita(hoje) {
    var a = andamento(hoje);
    return '<section class="bi-sec bi-brasil"><h3>BIM nas obras públicas federais</h3>' +
      '<p class="bi-conta">' + a.frase + "</p>" +
      '<div class="bi-regua" aria-hidden="true"><i style="width:' + (a.parte * 100).toFixed(1) + '%"></i>' + MARCOS.map(function (m, i) { return '<b style="left:' + [0, 42.85, 100][i] + '%"' + (i <= a.atual ? ' class="bi-ja"' : "") + "></b>"; }).join("") + '<em style="left:' + (a.parte * 100).toFixed(1) + '%">hoje</em></div>' +
      '<ol class="bi-marcos">' + MARCOS.map(function (m, i) { return '<li class="' + (i <= a.atual ? "bi-ja" : "bi-vem") + '"><b>' + m.ano + "</b><span><strong>" + m.nome + ".</strong> " + m.texto + "</span></li>"; }).join("") + "</ol>" +
      '<p class="bi-nota">Vale para a administração pública federal. O decreto não trata da obra particular.</p><p class="bi-links">' + LEIS.map(function (l) { return link(l.url, l.nome); }).join("") + "</p></section>" +
      '<section class="bi-sec"><h3>Novidades do BIM no Brasil</h3><ul class="bi-noticias">' + NOTICIAS.map(function (n) { return "<li>" + link(n.url, n.t) + "<span>" + n.f + "</span></li>"; }).join("") + "</ul></section>" +
      '<section class="bi-sec"><h3>Novo no NativBIM</h3><ul class="bi-novo">' + NOVO.map(function (n) { return "<li><b>" + n.t + "</b><span>" + n.d + "</span></li>"; }).join("") + "</ul></section>";
  }

  var BimInicio = { FASES: FASES, MARCOS: MARCOS, LEIS: LEIS, NOTICIAS: NOTICIAS, NOVO: NOVO, TEMPO: TEMPO, PRONTO: PRONTO, momento: momento, andamento: andamento, matriz: matriz, palco: palco, htmlDireita: htmlDireita };
  global.BimInicio = BimInicio;
  if (typeof module !== "undefined" && module.exports) module.exports = BimInicio;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
