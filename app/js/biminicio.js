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

  /* a mesma ordem das FASES do cubo; `cor` sai do degradê da viga.
     `ano` e `prazo` = desde quando o art. 4º do Decreto 10.306/2020 pede aquele uso (planalto.gov.br, conferido em 26/12/2026).
     ⚠ O decreto não numera dimensões e NÃO dá data para sustentabilidade: o 6D diz isso, em vez de ganhar um ano inventado. */
  var FASES = [
    { sigla: "3D", nome: "Modelo", cor: "#ffd528", ano: "2021", prazo: "Nas obras federais, desde 1º de janeiro de 2021", oque: "A obra construída primeiro no computador, peça por peça, com medida e material.", aqui: "Arquitetura, estrutura, hidráulica, elétrica e climatização no mesmo modelo. As pranchas saem dele." },
    { sigla: "4D", nome: "Planejamento", cor: "#a9d04f", ano: "2024", prazo: "Nas obras federais, desde 1º de janeiro de 2024", oque: "Cada peça ganha uma data. Dá para ver a obra subir antes de ela começar.", aqui: "As peças se ligam às tarefas do cronograma, com a obra dia a dia no 3D e a curva S." },
    { sigla: "5D", nome: "Orçamento", cor: "#37c36d", ano: "2024", prazo: "Nas obras federais: quantitativo desde 2021, orçamento desde 2024", oque: "Quantidade e preço saem do próprio modelo, sem medir de novo na régua.", aqui: "O quantitativo do modelo vira orçamento com as composições da SINAPI." },
    { sigla: "6D", nome: "Sustentabilidade", cor: "#29b2b4", ano: "", prazo: "Sem data no decreto. É objetivo da Estratégia BIM BR", oque: "Quanto a construção dura e quanto consome ao longo da vida dela.", aqui: "Plano de manutenção preventiva por serviço, com a vida útil mínima da NBR 15575." },
    { sigla: "7D", nome: "Operação e manutenção", cor: "#5b9dff", ano: "2028", prazo: "Nas obras federais, a partir de 1º de janeiro de 2028", oque: "O modelo acompanha o prédio pronto: o que manter, quando e a que custo.", aqui: "Custo do ciclo de vida em 20 anos, estimado serviço por serviço." }
  ];

  /* Decreto 10.306, de 2/4/2020: as três fases da obrigação (conferido no planalto.gov.br em 26/12/2026) */
  var MARCOS = [
    { em: "2021-01-01", ano: "2021", nome: "Projeto", texto: "Construção nova, ampliação e reabilitação de grande relevância.", pede: [
      ["Modelos de arquitetura, estruturas, hidráulica, elétrica e ar-condicionado", "Todas as disciplinas no mesmo modelo"],
      ["Detecção de interferências entre as disciplinas", "Conflitos marcados no 3D, com lista para resolver"],
      ["Extração de quantitativos", "Quantitativo por tipo, ambiente e pavimento"],
      ["Documentação gráfica extraída do modelo", "Plantas, cortes, isométricos e pranchas com carimbo"]] },
    { em: "2024-01-01", ano: "2024", nome: "Obra", texto: "Entram a reforma e a gestão da obra, além de tudo da 1ª fase.", pede: [
      ["Orçamentação", "Orçamento com composições da SINAPI, a partir do modelo"],
      ["Planejamento da execução", "Cronograma ligado às peças e a obra dia a dia no 3D"],
      ["Controle da execução", "Curva S, medição e avanço da obra"],
      ["Modelo atualizado como construído", "O mesmo modelo é corrigido com o que a obra executou"]] },
    { em: "2028-01-01", ano: "2028", nome: "Vida útil", texto: "Entram as obras de média relevância, além de tudo das duas primeiras.", pede: [
      ["Gerenciamento do prédio depois de pronto", "Custo do ciclo de vida em 20 anos"],
      ["Manutenção depois de pronto", "Plano de manutenção preventiva pela NBR 15575"]] }
  ];
  var LEIS = [
    { nome: "Decreto 10.306/2020", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10306.htm" },
    { nome: "Estratégia BIM BR", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm" }
  ];
  /* as páginas do nosso site: abrem dentro da própria tela (js/bimradar.js) */
  var BLOG = [
    { t: "BIM na obra: do modelo federado ao orçamento, ao cronograma e à manutenção", d: "Com uma escola real como exemplo.", img: "blog-bim.webp", url: "https://orcaprogestao.com.br/blog/bim-na-obra-modelo-federado-orcamento-cronograma/" },
    { t: "Como fazer orçamento de obra com a SINAPI, passo a passo", d: "Da escolha da competência à conferência final.", img: "blog-sinapi.webp", url: "https://orcaprogestao.com.br/blog/como-fazer-orcamento-de-obra-com-sinapi/" },
    { t: "Orçamento de obras e licitações: a planilha que passa na comissão", d: "SINAPI, SICRO, BDI e o que a Lei 14.133/2021 exige.", img: "blog-licitacao.webp", url: "https://orcaprogestao.com.br/blog/orcamento-de-obras-e-licitacoes/" },
    { t: "Gestão de obra completa: do contrato à entrega", d: "O custo real acompanhado em cada etapa.", img: "blog-gestao.webp", url: "https://orcaprogestao.com.br/blog/gestao-de-obra-completa/" }
  ];
  var CASA = [
    { nome: "NativBIM", cor: "#1fbf64", d: "Modelagem, pranchas e quantitativos no mesmo modelo.", vai: "Conhecer a página", url: "https://orcaprogestao.com.br/bim/" },
    { nome: "OrçaPRO", cor: "#3a88ff", d: "Orçamento, cronograma, compras e gestão da obra.", vai: "Abrir o site", url: "https://orcaprogestao.com.br/" },
    { nome: "CertamePRO", cor: "#ffd21a", d: "Licitação de engenharia, do edital ao contrato.", vai: "Abrir no navegador", url: "https://certamepro.com.br/" }
  ];
  /* O DADO QUE O RT PEDIU EM DESTAQUE (26/12/2026). ⚠ É a frase da matéria, palavra por palavra; o recorte dela aparece ao lado.
     O número é do MGI (Ministério da Gestão), dito na apresentação do Projeto BIM 360 Brasil. Quem publicou foi a Plataforma BIM BR, da ABDI. */
  var DESTAQUE = { numero: "Menos de 2%", texto: "dos investimentos federais em obras usam BIM", resto: "O universo passa de 126 mil projetos, segundo o Ministério da Gestão e da Inovação. A exigência cresce e quase ninguém está pronto: quem se prepara agora chega na frente.",
    frase: "menos de 2% dos investimentos federais em obras usam BIM, segundo o MGI, em um universo de mais de 126 mil projetos", img: "img/inicio/fonte-2porcento.webp", fonte: "Plataforma BIM BR (ABDI), 14 de dezembro de 2026", titulo: "Governo abre 11 intenções de registro de preços para softwares BIM",
    url: "https://plataformabimbr.abdi.com.br/noticia/governo-abre-11-intencoes-de-registro-de-precos-para-softwares-bim-e-prazo-termina-em-23-de-dezembro" };
  /* o que chegou nas últimas versões: trocar aqui a cada entrega que a pessoa enxerga */
  var NOVO = [
    { ic: "similar", t: "156 ícones redesenhados", d: "A fita inteira ganhou volume, contorno preto e uma cor para cada assunto." },
    { ic: "bloco", t: "Alvenaria estrutural num painel só", d: "Aba Alvenaria: blocos de 14 e 19, vergas, cinta, canaleta J no apoio da laje e caderno de montagem." },
    { ic: "tiposParede", t: "Troque o tipo da parede vendo a parede", d: "Selecione a parede e clique no tipo, em Propriedades: aparecem o bloco e as camadas de cada uma." },
    { ic: "redeAgua", t: "Detalhe isométrico livre", d: "Recorte qualquer trecho do hidrossanitário e leve o isométrico para a prancha." }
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
    /* ⚠ a abertura roda para todos, por decisão do RT: o Windows com as animações desligadas pede "menos movimento" sem a pessoa saber. Ela dura uma vez e para sozinha */
    host.innerHTML = ""; host.setAttribute("role", "group"); host.setAttribute("aria-label", "As fases do BIM");
    cv.setAttribute("aria-hidden", "true"); novo.type = "button"; novo.setAttribute("data-bi", "denovo");
    abas.setAttribute("role", "tablist"); abas.setAttribute("aria-label", "Fases do BIM, de 3D a 7D"); txt.setAttribute("role", "tabpanel"); txt.id = "bi-fase-texto";
    FASES.forEach(function (f, i) { var b = el("button", "bi-aba", "<b>" + f.sigla + "</b><span>" + f.nome + "<i>" + (f.ano ? (i === 4 ? "a partir de " : "desde ") + f.ano : "sem data") + "</i></span>"); b.type = "button"; b.style.setProperty("--bi-cor", f.cor); b.setAttribute("role", "tab"); b.setAttribute("data-bi-fase", String(i)); b.setAttribute("aria-controls", "bi-fase-texto"); abas.appendChild(b); });
    host.appendChild(cv); host.appendChild(txt); host.appendChild(abas); host.appendChild(novo);

    function escreve(i) {
      if (i === mostrada) return; mostrada = i;
      [].forEach.call(abas.children, function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); b.tabIndex = k === Math.max(0, i) ? 0 : -1; });
      if (i < 0) { txt.innerHTML = ""; return; }
      var f = FASES[i]; txt.style.setProperty("--bi-cor", f.cor);
      txt.innerHTML = '<div class="bi-f-tit"><b>' + f.sigla + "</b><span>" + f.nome + "</span></div><p class=\"bi-f-prazo\">" + f.prazo + "</p><p>" + f.oque + '</p><p class="bi-f-aqui"><strong>No NativBIM:</strong> ' + f.aqui + "</p>";
    }
    function agora() { return (global.performance && global.performance.now) ? global.performance.now() : Date.now(); }
    function estado() { var m = momento(corre ? agora() - t0 : 0); if (fixo != null) { m = momento(PRONTO); m.fase = fixo; m.anima = false; } return m; }
    function pintar() {
      var W = cv.clientWidth, H = cv.clientHeight; if (!W || !H || !LG) return null;
      var jan = (cv.ownerDocument && cv.ownerDocument.defaultView) || window, d = Math.min(2, jan.devicePixelRatio || 1), m = estado(), estreito = W <= 640;
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      var c = cv.getContext("2d"); if (!c) return null;
      var meia = estreito ? Math.min(W * 0.27, H * 0.25) : Math.min(W * 0.17, (H - 78) * 0.375), k = meia / BASE, x = estreito ? W / 2 : W * (0.5 - 0.215 * m.abre), y = estreito ? H * 0.27 : (H - 78) * 0.485;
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

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* `data-bi-abre`: se o leitor da própria tela tiver o que mostrar, ele abre aqui; senão o link segue para o navegador, como sempre */
  function link(u, t, cls) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + esc(u) + '"' + (cls ? ' class="' + cls + '"' : "") + ">" + esc(t) + "</a>"; }
  function ic(n, t) { return global.IconesBim ? global.IconesBim.get(n, t || 48) : ""; }

  /* a barra que leva a cada parte da tela */
  var PARTES = [["projetos", "Projetos"], ["mundo", "BIM no mundo"], ["brasil", "O que a lei pede"], ["leituras", "Notícias e blog"], ["eventos", "Eventos"], ["casa", "Nossos sistemas"]];
  function htmlNav() { return PARTES.map(function (p) { return '<button type="button" class="bi-ir" data-bi-ir="' + p[0] + '">' + p[1] + "</button>"; }).join(""); }

  /* ao lado do logo: quanto falta, e o que fazer a respeito */
  function htmlPrazo(hoje) {
    var a = andamento(hoje);
    return '<p class="bi-pz-t">BIM obrigatório nas obras federais</p><p class="bi-conta">' + a.frase + "</p>" +
      '<div class="bi-regua" aria-hidden="true"><i style="width:' + (a.parte * 100).toFixed(1) + '%"></i>' + MARCOS.map(function (m, i) { return '<b style="left:' + [0, 42.85, 100][i] + '%"' + (i <= a.atual ? ' class="bi-ja"' : "") + "><u>" + m.ano + "</u></b>"; }).join("") + "</div>" +
      '<button type="button" class="bi-pz-bt" data-bi-ir="brasil">Ver o que a lei pede</button>';
  }

  function htmlDestaque() {
    var d = DESTAQUE;
    return '<section class="bi-dest"><div class="bi-dest-t"><b>' + d.numero + "</b><h3>" + d.texto + "</h3><p>" + d.resto + '</p><button type="button" class="bi-cta" data-bi-ir="projetos">Começar um projeto em BIM</button></div>' +
      '<figure><button type="button" data-bi-print aria-label="Ampliar o recorte da matéria"><img src="' + d.img + '" alt="Recorte da matéria: ' + esc(d.frase) + '." width="1018" height="318" loading="lazy"></button><figcaption>Fonte: ' + link(d.url, d.fonte) + "</figcaption></figure></section>";
  }

  /* o que o decreto pede, uso por uso, e onde isso está no programa.
     ⚠ a coluna "aqui" só leva o que EXISTE no NativBIM hoje. A do decreto é resumo do art. 4º; o texto literal abre no leitor. */
  function htmlBrasil(hoje, D) {
    var a = andamento(hoje);
    return '<div class="bi-sec bi-lei"><div class="bi-lei-cab"><div><h3>O que a lei pede, e desde quando</h3><p>O Decreto 10.306/2020 obriga os órgãos federais em três datas. O prazo da última está acabando: quem projeta, orça ou constrói para o governo precisa chegar em 2028 já trabalhando em BIM, com profissional que comprove experiência ou formação (art. 6º, § 2º).</p></div>' +
      '<p class="bi-links">' + LEIS.map(function (l) { return link(l.url, l.nome); }).join("") + "</p></div>" +
      '<ol class="bi-marcos">' + MARCOS.map(function (m, i) {
        return '<li class="' + (i <= a.atual ? "bi-ja" : "bi-vem") + '"><div class="bi-m-ano"><b>' + m.ano + "</b><span>" + (i <= a.atual ? "já vale" : a.frase.replace(/ para a.*$/, "").replace(/^Faltam? /, "em ")) + "</span></div><h4>" + (i + 1) + "ª fase: " + m.nome + "</h4><p>" + m.texto + "</p><dl>" +
          m.pede.map(function (p) { return "<dt>" + p[0] + "</dt><dd>" + p[1] + "</dd>"; }).join("") + "</dl></li>";
      }).join("") + "</ol>" + '<p class="bi-nota">Vale para a administração pública federal, nos órgãos e nas obras que o decreto lista. Ele não trata da obra particular.</p></div>' +
      (D && D.pesquisas && D.pesquisas.length ? '<div class="bi-numeros">' + D.pesquisas.map(function (p) { return '<div class="bi-num"><b>' + esc(p.numero) + "</b><p>" + esc(p.texto) + "</p>" + link(p.fonte.url, p.fonte.nome) + "</div>"; }).join("") + "</div>" : "");
  }

  /* a prateleira: cartões lado a lado, que se arrastam ou andam pelas setas */
  function prateleira(id, titulo, sub, cartoes) {
    if (!cartoes.length) return "";
    return '<section class="bi-prat" data-bi-prat="' + id + '"><header><div><h3>' + titulo + "</h3>" + (sub ? "<p>" + sub + "</p>" : "") + '</div><span class="bi-setas"><button type="button" data-bi-anda="-1" aria-label="Voltar">‹</button><button type="button" data-bi-anda="1" aria-label="Avançar">›</button></span></header><div class="bi-trilho" tabindex="0" role="list" aria-label="' + titulo + '">' + cartoes.join("") + "</div></section>";
  }
  function htmlLeituras(R, D) {
    var Rd = global.BimRadar;
    return prateleira("noticias", "Notícias do BIM no Brasil", "De órgãos públicos e entidades do setor. Atualiza sozinho quando há internet.", (R.noticias || []).slice(0, 14).map(function (n) {
        return '<a role="listitem" class="bi-card bi-c-not" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + esc(n.url) + '"><span class="bi-c-f">' + esc(n.f) + "</span><b>" + esc(n.t) + "</b>" + (n.resumo ? "<p>" + esc(n.resumo) + "</p>" : "") + "<i>" + esc(Rd && n.data ? Rd.porExtenso(n.data) : "") + "</i></a>";
      })) +
      prateleira("blog", "Do nosso blog", "", BLOG.map(function (b) { return '<a role="listitem" class="bi-card bi-c-blog" href="' + b.url + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + b.url + '"><img src="img/inicio/' + b.img + '" alt="" width="560" height="315" loading="lazy"><b>' + b.t + "</b><p>" + b.d + "</p></a>"; })) +
      prateleira("tendencias", "Para onde o BIM vai", "", (D.tendencias || []).map(function (t) { return '<div role="listitem" class="bi-card bi-c-tend"><b>' + esc(t.nome) + "</b><p>" + esc(t.texto) + "</p>" + (t.fonte && t.fonte.url ? link(t.fonte.url, t.fonte.nome) : "") + "</div>"; }));
  }
  var MES3 = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  function htmlEventos(R, hoje) {
    var Rd = global.BimRadar, l = Rd ? Rd.proximos(R.eventos, hoje) : [];
    return '<div class="bi-sec bi-ev"><h3>Próximos eventos de BIM</h3>' + (l.length ? '<ul class="bi-ev-l">' + l.slice(0, 10).map(function (e) {
      var p = e.inicio.split("-"); return '<li><span class="bi-ev-d"><b>' + +p[2] + "</b>" + MES3[+p[1] - 1] + (p[0] !== String(hoje.getFullYear()) ? "<i>" + p[0] + "</i>" : "") + "</span><div><b>" + esc(e.nome) + "</b><p>" + esc([Rd.periodo(e.inicio, e.fim), e.local, e.organizador].filter(function (x) { return x; }).join(" · ")) + "</p>" + link(e.url, "Página do evento") + "</div></li>"; }).join("") + "</ul>"
      : '<p class="bi-nota">Nenhum evento com data publicada nas fontes que acompanhamos. Quando uma delas marcar, ele aparece aqui.</p>') + "</div>";
  }
  function htmlCasa() {
    return '<div class="bi-meta"><div class="bi-meta-t"><h3>Nossa meta</h3><p>Fazer do NativBIM o sistema de modelagem BIM mais completo do Brasil, pronto para todas as diretrizes que passam a ser obrigatórias.</p><span>Feito no Brasil, com norma, base de preço e prancha daqui.</span></div><div class="bi-casa">' +
      CASA.map(function (c) { return '<a class="bi-casa-c" style="--bi-cor:' + c.cor + '" href="' + c.url + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + c.url + '"><b>' + c.nome + "</b><p>" + c.d + "</p><i>" + c.vai + "</i></a>"; }).join("") + "</div></div>";
  }
  function htmlNovo() { return '<section class="bi-sec bi-novo-s"><h3>Novo no NativBIM</h3><ul class="bi-novo">' + NOVO.map(function (n) { return '<li><i>' + ic(n.ic, 40) + "</i><div><b>" + n.t + "</b><span>" + n.d + "</span></div></li>"; }).join("") + "</ul></section>"; }

  /* liga a parte viva: o globo, as prateleiras, a barra de cima e o leitor. `el` = a tela inicial; `vao` = { nome: elemento } */
  function ligar(tela, vao) {
    var D = global.BimMundoDados || {}, Rd = global.BimRadar, R = { noticias: [], eventos: [] }, hoje = new Date();
    function radar(r) { R = r; vao.leituras.innerHTML = htmlLeituras(R, D); vao.eventos.innerHTML = htmlEventos(R, hoje); }
    radar(Rd ? Rd.carregar({ noticias: D.noticias || [], eventos: D.eventos || [] }, radar) : R);
    vao.brasil.innerHTML = htmlBrasil(hoje, D); vao.casa.innerHTML = htmlCasa(); vao.novo.innerHTML = htmlNovo(); vao.destaque.innerHTML = htmlDestaque(); vao.prazo.innerHTML = htmlPrazo(hoje); vao.nav.innerHTML = htmlNav();
    var g = null;
    if (global.BimMundo && global.BimMundoGeo && D.paises) { try { g = global.BimMundo.globo(vao.mundo, D, global.BimMundoGeo); } catch (e) { g = null; } }
    if (!g) vao.mundo.style.display = "none";            /* sem o globo o resto da tela vale do mesmo jeito */
    function conteudo(u) {
      var n = null, l = null;
      R.noticias.forEach(function (x) { if (x.url === u && x.corpo && x.corpo.length) n = x; });
      (D.leis || []).forEach(function (x) { if (x.url === u) l = x; });
      if (n) return { titulo: n.t, fonte: n.f + (n.data && Rd ? ", " + Rd.porExtenso(n.data) : ""), url: u, corpo: n.corpo, licenca: n.licenca || "Texto de " + n.f + "." };
      if (l) return { titulo: l.titulo, fonte: l.fonte, url: u, corpo: l.corpo, licenca: l.licenca };
      return Rd && Rd.embute(u) ? { titulo: "Página de " + Rd.hostDe(u), fonte: Rd.hostDe(u), url: u } : null;
    }
    tela.addEventListener("click", function (e) {
      var q = function (s) { var b = e.target.closest ? e.target.closest(s) : null; return b && tela.contains(b) ? b : null; }, b, t, c;
      if ((b = q("[data-bi-ir]"))) { t = tela.querySelector('[data-bi-parte="' + b.getAttribute("data-bi-ir") + '"]'); if (t) tela.scrollTo({ top: tela.scrollTop + t.getBoundingClientRect().top - tela.getBoundingClientRect().top - 62, behavior: "smooth" }); return; }
      if ((b = q("[data-bi-anda]"))) { t = b.closest(".bi-prat").querySelector(".bi-trilho"); t.scrollBy({ left: +b.getAttribute("data-bi-anda") * t.clientWidth * 0.85, behavior: "smooth" }); return; }
      if (q("[data-bi-print]") && Rd) { Rd.ler(tela, { titulo: DESTAQUE.titulo, fonte: DESTAQUE.fonte, url: DESTAQUE.url, html: '<p><img src="' + DESTAQUE.img + '" alt="' + esc(DESTAQUE.frase) + '"></p><p>O trecho marcado: “' + esc(DESTAQUE.frase) + '”.</p>', licenca: "Recorte da página da Plataforma BIM BR, com o destaque em amarelo feito por nós." }); return; }
      if ((b = q("[data-bi-abre]")) && Rd && !e.ctrlKey && !e.metaKey && !e.shiftKey && (c = conteudo(b.getAttribute("data-bi-abre")))) { e.preventDefault(); Rd.ler(tela, c); }
    });
    return { globo: g, radar: radar, conteudo: conteudo };
  }

  var BimInicio = { FASES: FASES, MARCOS: MARCOS, LEIS: LEIS, NOVO: NOVO, TEMPO: TEMPO, PRONTO: PRONTO, momento: momento, andamento: andamento, matriz: matriz, palco: palco, DESTAQUE: DESTAQUE, htmlDestaque: htmlDestaque, BLOG: BLOG, CASA: CASA, PARTES: PARTES, htmlNav: htmlNav, htmlPrazo: htmlPrazo, htmlBrasil: htmlBrasil, htmlLeituras: htmlLeituras, htmlEventos: htmlEventos, htmlCasa: htmlCasa, htmlNovo: htmlNovo, ligar: ligar };
  global.BimInicio = BimInicio;
  if (typeof module !== "undefined" && module.exports) module.exports = BimInicio;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
