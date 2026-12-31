/* =====================================================================
 * ferramao.js — FERRAMENTA NA MÃO: o motor (30/12/2026, pedidos 267 a 269)
 *
 * No modelador, o cursor vira a ferramenta de obra do comando em uso: a
 * trena que puxa a fita, a trena a laser que dispara o feixe. Aqui moram as
 * contas e as decisões (posição, lado, transparência, graduação, estados,
 * preferências). Quem desenha é o js/ferramaoui.js; quem mede continua sendo
 * a trena de sempre (js/bim.js e js/bimfita.js).
 * As outras doze (nível, esquadro, colher…) só acompanham o cursor: quem as
 * desenha é o js/ferramaogeral.js e o comando continua o mesmo.
 *
 * ⚠ ESTE MÓDULO NÃO MEDE. A distância chega pronta da trena; daqui saem só
 *   os riscos da fita (na posição verdadeira) e o desenho. A única conta
 *   nova é a do laser de UM clique, e ela só escolhe o segundo ponto
 *   (`oposta`): quem grava a medida é o mesmo registro da trena.
 *
 * Tela: x para a direita, y para BAIXO, ângulos em radianos no sentido do
 * relógio. Sem DOM e sem three: roda no Node (tools/test-ferramao.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  var CHAVE = "orcapro:bim:ferramao:v1";
  var PI = Math.PI, RAD = PI / 180;

  /* ---------------------------------------------------------------
   * AS FERRAMENTAS. `pronta` = já existe na tela: o painel só mostra as
   * prontas (linha que não faz nada seria promessa falsa).
   * --------------------------------------------------------------- */
  var REAL = [{ id: "real", rot: "Real" }, { id: "linha", rot: "Seta normal" }];
  /* `gesto` = o movimento curto do clique que CONCLUI (nunca antes dele); sem gesto, a ferramenta fica parada na mão: é o caso das
   * de uso contínuo (parede, tubo, eletroduto, aparar, linha), em que movimento a cada clique cansaria. */
  function obra(id, rot, dica, gesto) { return { id: id, rot: rot, dica: dica, pronta: true, opcoes: REAL, padrao: "real", gesto: gesto || null }; }
  var FERRAMENTAS = [
    { id: "medir", rot: "Medir", dica: "Trena, no 3D e nas vistas", pronta: true,
      opcoes: [{ id: "trena", rot: "Trena de obra" }, { id: "laser", rot: "Trena a laser" }, { id: "linha", rot: "Linha simples" }], padrao: "trena" },
    obra("nivel", "Nível a laser", "Topografia, platô e cotas de nível", "linha"),
    obra("esquadro", "Esquadro", "Ângulo, cota angular e inclinação", "giro"),
    obra("colher", "Colher de pedreiro", "Parede, pilar, viga, fundação, escada e rampa"),
    obra("desempenadeira", "Desempenadeira", "Laje, piso, rodapé e ambiente", "desliza"),
    obra("grifo", "Chave grifo", "Tubos e peças de água, esgoto, gás e ar"),
    obra("alicate", "Alicate", "Eletroduto, eletrocalha e pontos de elétrica"),
    obra("serrote", "Serrote", "Aparar, estender e dividir"),
    obra("rolo", "Rolo de pintura", "Pintar e tirar a pintura", "faixa"),
    obra("marreta", "Marreta", "Apagar e demolir", "golpe"),
    obra("lapis", "Lápis de carpinteiro", "Eixos, divisas, linhas, cotas e textos"),
    obra("tocha", "Tocha de solda", "Pilar, viga, terça e chapa de aço", "faisca"),
    obra("carimbo", "Carimbo", "Símbolos e legendas das vistas e da prancha", "bate")
  ];

  /* ---------------------------------------------------------------
   * QUE FERRAMENTA CADA COMANDO PÕE NA MÃO (30/12/2026)
   * Os nomes são os do próprio modelador: `sub` = o comando armado no editor
   * (js/bim.js, edit.sub), `anot` = a anotação da vista 2D (js/bimanot2dui.js),
   * `folha` = o desenho da prancha (js/bimfolhaui.js).
   * ⚠ Selecionar, mover, copiar, girar, espelhar, navegar e tudo o que não
   *   está aqui ficam com a SETA NORMAL: comando novo nasce com a seta, e só
   *   ganha ferramenta quando alguém escrever o nome dele nesta lista.
   * --------------------------------------------------------------- */
  function lista(o) { var r = {}, k; for (k in o) if (o.hasOwnProperty(k)) o[k].split(" ").forEach(function (n) { if (n) r[n] = k; }); return r; }
  var POR_SUB = lista({
    nivel: "p11-topo p11-plataforma p11-rotular",
    colher: "parede pilar viga fundacao escada rampa",
    desempenadeira: "laje piso rodape ambiente",
    grifo: "cob-descida",
    serrote: "aparar aparar-varios dividir dividir-face",
    rolo: "pintar remover-pintura",
    marreta: "apagar",
    lapis: "eixo separador anotar cota extrusao varredura p11-divisa p11-subregiao p11-eixo p11-cerca",
    tocha: "met-pilar met-viga met-diagonal met-terca met-chapa-cliques met-pronta-colocar met-tanque-colocar"
  });
  var POR_COTA3D = { angular: "esquadro", inclinacao: "esquadro", elevacao: "nivel" };   /* as demais cotas do 3D são linha: lápis */
  var POR_ANOT = lista({
    esquadro: "p7-cota-angular p7-cota-inclinacao", nivel: "p7-cota-elevacao p7-nivel-cota", carimbo: "p7-simbolo p7-legenda p7-componente p7-nota-chave",
    lapis: "p7-cota-alinhada cota-continua p7-cota-linear p7-cota-radial p7-cota-diametro p7-cota-arco cota-coordenada p7-texto p7-linha-detalhe p7-regiao p7-mascara p7-nuvem"
  });
  var FOLHA_CARIMBO = { norte: 1, imagem: 1, escala: 1 };
  var ELETRICA = { eletrica: 1, bandeja: 1 };
  /* e = { ang, corte, sub, inst: { ferramenta, grupo }, cota3d, anot, folha } → id da ferramenta ou null (seta normal) */
  function comando(e) {
    if (!e) return null;
    if (e.folha) return FOLHA_CARIMBO[e.folha] ? "carimbo" : "lapis";
    if (e.anot) return POR_ANOT[e.anot] || null;
    if (e.ang) return "esquadro";
    if (e.corte) return "lapis";
    if (e.sub === "inst") { var i = e.inst || {}; if (i.ferramenta === "linha-ref") return "lapis"; if (!i.grupo) return null; return ELETRICA[i.grupo] ? "alicate" : "grifo"; }
    if (e.sub === "cota3d") return POR_COTA3D[e.cota3d] || "lapis";
    return e.sub && POR_SUB.hasOwnProperty(e.sub) ? POR_SUB[e.sub] : null;
  }
  /* a mesma pergunta, já com a escolha da pessoa */
  function naMao(e, p) { var f = comando(e), d = f && ferramenta(f); return d && d.pronta && escolha(p, f) === "real" ? f : null; }
  function ferramenta(id) { for (var i = 0; i < FERRAMENTAS.length; i++) if (FERRAMENTAS[i].id === id) return FERRAMENTAS[i]; return null; }
  function prontas() { return FERRAMENTAS.filter(function (f) { return f.pronta; }); }

  /* ---------------------------------------------------------------
   * PREFERÊNCIAS (por computador)
   * --------------------------------------------------------------- */
  var TAMANHOS = { pequeno: 0.76, medio: 1 };
  /* transparência: longe de tudo · sobre peça, parede ou ímã · parado mirando */
  var TRANSP = { auto: { rot: "Automática", sobre: 0.35, mira: 0.35 }, forte: { rot: "Mais visível", sobre: 0.65, mira: 0.5 }, leve: { rot: "Mais discreta", sobre: 0.22, mira: 0.15 } };
  /* O RECORTE: raio, em px, em volta do ponto de mira onde NADA da ferramenta é desenhado. É ele que garante que a peça e o
   * símbolo do ímã nunca ficam cobertos; por isso a ferramenta pode ficar em 35 % parada (a 15 % ela sumia, 30/12/2026). */
  var FURO = 14;
  function padrao() {
    var p = { v: 1, ligado: true, tam: "medio", transp: "auto", laser: "auto", la: 1, itens: {} };
    FERRAMENTAS.forEach(function (f) { p.itens[f.id] = f.padrao; });
    return p;
  }
  /* ⚠ nunca lança e nunca devolve valor de fora da lista: o que não entende volta ao de fábrica, campo por campo —
     um campo estragado não pode apagar as outras escolhas da pessoa */
  function lerPrefs(txt) {
    var p = padrao(), o = null;
    try { o = typeof txt === "string" ? JSON.parse(txt) : txt; } catch (e) { o = null; }
    if (!o || typeof o !== "object") return p;
    if (typeof o.ligado === "boolean") p.ligado = o.ligado;
    if (typeof o.tam === "string" && TAMANHOS.hasOwnProperty(o.tam)) p.tam = o.tam;
    if (typeof o.transp === "string" && TRANSP.hasOwnProperty(o.transp)) p.transp = o.transp;
    /* ⚠ sem a marca `la` a escolha é de ANTES do automático (30/12/2026): ele entra uma vez; a que a pessoa fizer daqui em diante fica */
    if (o.la === 1 && (o.laser === "auto" || o.laser === "vao" || o.laser === "dois")) p.laser = o.laser;
    var it = o.itens && typeof o.itens === "object" ? o.itens : {};
    FERRAMENTAS.forEach(function (f) { var v = it[f.id]; if (typeof v === "string" && f.opcoes.some(function (q) { return q.id === v; })) p.itens[f.id] = v; });
    return p;
  }
  function escolha(p, id) { if (!p || !p.ligado) return "linha"; return (p.itens && p.itens[id]) || "linha"; }

  /* ---------------------------------------------------------------
   * DE QUE LADO FICA O CORPO
   * O rótulo do ímã e a distância penduram EMBAIXO do ponto (js/bim.js,
   * snapMarca), então o corpo sobe para a direita. Perto da borda troca de
   * lado; volta só com folga (senão ficaria pulando no limite).
   * --------------------------------------------------------------- */
  var ANG_LIVRE = 38 * RAD, FOLGA = 26;
  function ladoLivre(x, y, w, h, alc, antes, abaixo) {
    var a = antes || { sx: 1, sy: abaixo ? 1 : -1 }, r = { sx: a.sx, sy: a.sy };
    var ax = alc * Math.cos(ANG_LIVRE), ay = alc * Math.sin(ANG_LIVRE), pref = abaixo ? 1 : -1;
    if (r.sx > 0) { if (x + ax > w) r.sx = -1; } else if (x + ax + FOLGA < w) r.sx = 1;
    if (x - ax < 0 && r.sx < 0) r.sx = 1;
    if (r.sy === pref) { if (pref < 0 ? y - ay < 0 : y + ay > h) r.sy = -pref; } else if (pref < 0 ? y - ay - FOLGA > 0 : y + ay + FOLGA < h) r.sy = pref;
    r.ang = Math.atan2(r.sy * Math.sin(ANG_LIVRE), r.sx * Math.cos(ANG_LIVRE));
    return r;
  }
  /* ONDE CAI A FOTO DE UMA FERRAMENTA DE OBRA. `at` = o registro dela no mapa gerado (até quatro poses: à direita/esquerda e
   * acima/abaixo do ponto). O afastamento de cada pose foi medido na própria foto (tools/ferramao/estudio.js) para que nenhum
   * pixel caia dentro do recorte. Sai em px a partir do ponto de mira. */
  function posicao(at, lado, tam) {
    var pq = tam === "pequeno", k = TAMANHOS[pq ? "pequeno" : "medio"], h = lado.sx > 0 ? "d" : "e", v = lado.sy > 0 ? "b" : "c", p = at.poses[h + v] || at.poses[h + (v === "b" ? "c" : "b")], r = p.rec[pq ? 1 : 0];
    return { pose: p.i, x: p.u[0] * r - p.anc[0] * k, y: p.u[1] * r - p.anc[1] * k, w: at.cel[0] * k, h: at.cel[1] * k, larg: p.tam[0] * k, alt: p.tam[1] * k, ax: p.anc[0] * k, ay: p.anc[1] * k, ux: p.u[0], uy: p.u[1], k: k };
  }
  /* o quanto a ferramenta alcança para fora do ponto, para a troca de lado na borda da vista */
  function alcance(at, tam) { var q = posicao(at, { sx: 1, sy: -1 }, tam); return Math.max((q.x + q.larg) / Math.cos(ANG_LIVRE), -q.y / Math.sin(ANG_LIVRE)); }
  function norm(a) { while (a > PI) a -= 2 * PI; while (a <= -PI) a += 2 * PI; return a; }
  /* anda o ângulo pelo caminho curto; `tau` em ms (0 = na hora) */
  function giraPara(de, para, dt, tau) { var d = norm(para - de); if (!tau || Math.abs(d) < 0.002) return norm(para); return norm(de + d * (1 - Math.exp(-dt / tau))); }
  function suave(a, b, x) { var t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  /* A FOTO CERTA PARA CADA GIRO. `ang` = para onde a ponta olha. A trena tem foto dos dois lados (a caixa nunca fica de
     cabeça para baixo): a foto "+" nasce com a ponta para a direita, a "-" para a esquerda. Devolve o lado, o giro a
     aplicar na foto e as duas fotos de luz vizinhas com o peso da segunda. */
  function fotoDe(ang, giros, doisLados, antes) {
    var lado = 1, g = norm(ang);
    if (doisLados) {
      var ab = Math.abs(g), h = 9 * RAD;   /* histerese: na vertical a mão treme e a caixa não pode ficar virando */
      lado = antes === 1 ? (ab > PI / 2 + h ? -1 : 1) : antes === -1 ? (ab < PI / 2 - h ? 1 : -1) : (ab > PI / 2 ? -1 : 1);
      if (lado < 0) g = norm(g - PI);
    }
    var gr = g / RAD, n = giros.length, i;
    if (gr <= giros[0]) { if (!doisLados && giros[n - 1] - giros[0] < 359) { var vao = giros[0] + 360 - giros[n - 1], t0 = (gr + 360 - giros[n - 1]) / vao; return { lado: lado, giro: g, a: n - 1, b: 0, p: Math.max(0, Math.min(1, t0)) }; } return { lado: lado, giro: g, a: 0, b: 0, p: 0 }; }
    if (gr >= giros[n - 1]) return { lado: lado, giro: g, a: n - 1, b: n - 1, p: 0 };
    for (i = 0; i + 1 < n; i++) if (gr <= giros[i + 1]) return { lado: lado, giro: g, a: i, b: i + 1, p: (gr - giros[i]) / (giros[i + 1] - giros[i]) };
    return { lado: lado, giro: g, a: n - 1, b: n - 1, p: 0 };
  }

  /* ---------------------------------------------------------------
   * TRANSPARÊNCIA (o corpo). A ponta e a fita têm piso próprio: a fita é a
   * medida, e "parado mirando" tem de deixar a ponta à vista.
   * --------------------------------------------------------------- */
  var T_CLIQUE = 200, T_MIRA = 300;
  function alfaAlvo(e, transp) {
    var t = TRANSP[transp] || TRANSP.auto;
    if (e.clique != null && e.clique < T_CLIQUE) return 1;
    if (!e.sobre) return 1;
    return e.parado >= T_MIRA ? t.mira : t.sobre;
  }
  function alfaPasso(atual, alvo, dt, seco) { if (seco) return alvo; var d = alvo - atual; return Math.abs(d) < 0.01 ? alvo : atual + d * (1 - Math.exp(-dt / (d > 0 ? 28 : 75))); }
  function alfaPonta(a) { return Math.max(0.62, a); }
  function alfaFita(a) { return 0.72 + 0.28 * a; }

  /* ---------------------------------------------------------------
   * O SEGMENTO MEDIDO NA TELA, COM PERSPECTIVA
   * A e B em coordenadas de recorte da câmera [x, y, z, w]; na vista 2D,
   * w = 1. `em(f)` é o ponto do MODELO na fração f do segmento — não a
   * fração na tela: é isso que faz o risco de 1 m cair em 1 m mesmo com a
   * fita indo para o fundo.
   * --------------------------------------------------------------- */
  var PERTO = 1e-4;
  function segmento(A, B, w, h) {
    var f0 = 0, f1 = 1, dw = B[3] - A[3];
    if (A[3] < PERTO && B[3] < PERTO) return null;
    if (A[3] < PERTO) f0 = (PERTO - A[3]) / dw + 1e-6; else if (B[3] < PERTO) f1 = (PERTO - A[3]) / dw - 1e-6;
    var mx = w / 2, my = h / 2;
    var X0 = (A[0] + A[3]) * mx, Xd = (B[0] + B[3]) * mx - X0, Y0 = (A[3] - A[1]) * my, Yd = (B[3] - B[1]) * my - Y0, W0 = A[3];
    /* derivada da posição na tela: (N'W − NW')/W² — o numerador é constante, então a escala é K/W² */
    var kx = Xd * W0 - X0 * dw, ky = Yd * W0 - Y0 * dw, K = Math.sqrt(kx * kx + ky * ky);
    function em(f) { var W = W0 + dw * f; return [(X0 + Xd * f) / W, (Y0 + Yd * f) / W, W]; }
    var a = em(f0), b = em(f1);
    return { f0: f0, f1: f1, a: a, b: b, em: em, dw: dw, W0: W0, K: K, comp: Math.hypot ? Math.hypot(b[0] - a[0], b[1] - a[1]) : Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), cortadoA: f0 > 0, cortadoB: f1 < 1 };
  }
  /* px por metro na fração f (d = comprimento em metros) */
  function pxPorM(s, d, f) { var W = s.W0 + s.dw * f; return s.K / (W * W) / d; }

  /* ---------------------------------------------------------------
   * A GRADUAÇÃO DA FITA — verdadeira
   * Cada risco sai de um múltiplo inteiro do passo, em metros, a partir do
   * gancho. O passo mais fino é o que cabe na tela naquele TRECHO: de longe
   * só os metros, de perto os milímetros.
   * opc: { minRisco, minRotulo, minMetro (o metro sai numa tarja, que é mais larga), caixa: [x0, y0, x1, y1], teto }
   * → { riscos: [{ t, x, y, W, n }], rotulos: [{ t, x, y, W, txt, metro, dez }] }
   *   n = 0 (o risco mais curto daquele trecho) … 3 (o mais comprido)
   * --------------------------------------------------------------- */
  var PASSOS = [0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 5, 10, 50, 100];
  /* os passos dos NÚMEROS (o 2 e o 20 só existem aqui: entre "todo metro" e "de 5 em 5" sobrava uma fita de 9 m com um número só) */
  var ROTULOS = [0.01, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
  function multiplo(k, s, maior) { var r = k * s / maior; return Math.abs(r - Math.round(r)) < 1e-6; }
  /* a faixa [fa, fb] do segmento onde o passo s ocupa pelo menos `min` px (W cresce com a distância: é um intervalo) */
  function faixa(s, d, passo, min) {
    var Wm = Math.sqrt(s.K * passo / (min * d));   /* W máximo */
    if (Math.abs(s.dw) < 1e-12) return s.W0 <= Wm ? [s.f0, s.f1] : null;
    var f = (Wm - s.W0) / s.dw, r = s.dw > 0 ? [s.f0, Math.min(s.f1, f)] : [Math.max(s.f0, f), s.f1];
    return r[1] >= r[0] ? r : null;
  }
  /* o trecho do segmento que aparece na tela (com folga): só ele ganha riscos */
  function visivel(s, cx) {
    if (!cx) return [s.f0, s.f1];
    var a = s.a, b = s.b, u0 = 0, u1 = 1, dx = b[0] - a[0], dy = b[1] - a[1];
    var t = [[-dx, a[0] - cx[0]], [dx, cx[2] - a[0]], [-dy, a[1] - cx[1]], [dy, cx[3] - a[1]]];
    for (var i = 0; i < 4; i++) { var p = t[i][0], q = t[i][1]; if (Math.abs(p) < 1e-9) { if (q < 0) return null; continue; } var r = q / p; if (p < 0) { if (r > u1) return null; if (r > u0) u0 = r; } else { if (r < u0) return null; if (r < u1) u1 = r; } }
    /* da fração na TELA para a fração no modelo */
    function f(u) { var x = a[0] + dx * u, y = a[1] + dy * u, X = Math.abs(dx) >= Math.abs(dy), p0 = X ? s.a[0] : s.a[1], p1 = X ? s.b[0] : s.b[1], pp = X ? x : y; if (Math.abs(p1 - p0) < 1e-9) return s.f0; var v = (pp - p0) / (p1 - p0), Wa = s.a[2], Wb = s.b[2]; return s.f0 + (s.f1 - s.f0) * (v * Wa) / (Wb + v * (Wa - Wb)); }
    var fa = f(u0), fb = f(u1); return fa <= fb ? [fa, fb] : [fb, fa];
  }
  function rotuloDe(t) {
    var mm = Math.round(t * 1000), m = Math.floor(mm / 1000), r = mm - m * 1000;
    if (r === 0) return { txt: m + " m", metro: true };
    return { txt: String(r / 10).replace(".", ","), dez: r % 100 === 0 };   /* centímetros dentro do metro, como na trena */
  }
  function graduacao(s, d, opc) {
    var o = opc || {}, min = o.minRisco || 4.5, minR = o.minRotulo || 26, minM = Math.max(minR, o.minMetro || 0), teto = o.teto || 700, out = { riscos: [], rotulos: [], passo: 0 }, i, k;
    if (!s || !(d > 0)) return out;
    var v = visivel(s, o.caixa); if (!v) return out;
    var fx = PASSOS.map(function (p) { return faixa(s, d, p, min); });
    function finoEm(f) { for (var q = 0; q < PASSOS.length; q++) if (fx[q] && f >= fx[q][0] - 1e-9 && f <= fx[q][1] + 1e-9) return q; return PASSOS.length; }
    for (i = PASSOS.length - 1; i >= 0; i--) {   /* do grosso ao fino: se bater no teto, o que falta é o risco mais miúdo */
      var p = PASSOS[i], r = fx[i]; if (!r) continue;
      var ka = Math.ceil(Math.max(r[0], v[0]) * d / p - 1e-6), kb = Math.floor(Math.min(r[1], v[1]) * d / p + 1e-6), maior = PASSOS[i + 1];
      if (kb < ka) continue; if (out.riscos.length + (kb - ka) > teto) break;
      out.passo = p;
      for (k = ka; k <= kb; k++) { if (maior && multiplo(k, p, maior)) continue; var f = k * p / d; if (f > 1 + 1e-9) continue; var q = s.em(f); out.riscos.push({ t: k * p, x: q[0], y: q[1], W: q[2], n: Math.min(3, i - finoEm(f)) }); }
    }
    /* ⚠ OS NÚMEROS TÊM UM PASSO SÓ NA FITA INTEIRA (1-2-3-4-5 ou 2-4-6), como na trena de verdade: o menor passo em que o par
     * de números mais APERTADO (a ponta que está mais longe de quem olha) ainda tem folga. Até 30/12/2026 o passo mudava no
     * meio da fita e a numeração pulava: 2, 4, 5 m, sem o 1 e sem o 3. */
    for (i = 0; i < ROTULOS.length; i++) {
      var pr = ROTULOS[i], ja = Math.max(1, Math.ceil(v[0] * d / pr - 1e-6)), jb = Math.floor(Math.min(1, v[1]) * d / pr + 1e-6); if (jb < ja) break;
      if (jb - ja > 160) continue;
      if (jb > ja) { var kt = s.dw > 0 ? jb : ja, e1 = s.em(kt * pr / d), e2 = s.em((kt === jb ? jb - 1 : ja + 1) * pr / d), ex = e1[0] - e2[0], ey = e1[1] - e2[1]; if (Math.sqrt(ex * ex + ey * ey) < (pr >= 1 ? minM : minR)) continue; }
      out.passoNum = pr;
      for (k = ja; k <= jb; k++) { var z = s.em(k * pr / d), rt = rotuloDe(k * pr); out.rotulos.push({ t: k * pr, x: z[0], y: z[1], W: z[2], txt: rt.txt, metro: !!rt.metro, dez: !!rt.dez }); }
      break;
    }
    return out;
  }

  /* ---------------------------------------------------------------
   * OS ESTADOS DA TRENA
   *   fora → livre → puxando → travada → recolhe → livre
   * A fita só vive em `puxando`, `travada` e `recolhe`. O clique vale na
   * hora; a animação corre DEPOIS e nunca segura o próximo clique.
   * `seco` = "reduzir movimento" do sistema: sem recolher, sem tranco.
   * --------------------------------------------------------------- */
  var T_SEGURA = 1100, SOLTA_PX = 16, T_TRANCO = 150;
  function Estado() { this.fase = "fora"; this.desde = 0; this.saindo = false; this.dur = 0; this.mx = 0; this.my = 0; }
  Estado.prototype.vai = function (f, t) { this.fase = f; this.desde = t; };
  Estado.prototype.ligar = function (t) { if (this.fase === "fora" || this.saindo) this.vai("livre", t); this.saindo = false; };
  /* Esc, outro comando: recolhe a fita que estiver para fora e só então some */
  Estado.prototype.desligar = function (t, comp, seco) { if (this.fase === "fora") return; var fita = this.fase === "puxando" || this.fase === "travada" || this.fase === "recolhe"; if (!fita || seco || !(comp > 4)) { this.vai("fora", t); this.saindo = false; return; } if (this.fase !== "recolhe") this.recolher(t, comp); this.saindo = true; };
  Estado.prototype.ponto = function (t) { this.vai("puxando", t); this.saindo = false; };
  Estado.prototype.medida = function (t, x, y) { this.vai("travada", t); this.mx = x; this.my = y; };
  Estado.prototype.recolher = function (t, comp) { this.vai("recolhe", t); this.dur = Math.max(130, Math.min(280, 110 + comp * 0.25)); };
  /* anda o tempo; devolve true enquanto há movimento a desenhar */
  Estado.prototype.quadro = function (t, x, y, comp, seco) {
    var d = t - this.desde;
    if (this.fase === "travada") {
      if (d > T_SEGURA || Math.abs(x - this.mx) + Math.abs(y - this.my) > SOLTA_PX) { if (seco) this.vai("livre", t); else this.recolher(t, comp); }
      return true;
    }
    if (this.fase === "recolhe") { if (seco || d >= this.dur + T_TRANCO) { this.vai(this.saindo ? "fora" : "livre", t); this.saindo = false; } return true; }
    return false;
  };
  /* quanto da fita ainda está para fora (1 → 0): começa devagar e dispara, como a mola */
  Estado.prototype.fora = function (t) { if (this.fase !== "recolhe") return this.fase === "puxando" || this.fase === "travada" ? 1 : 0; var k = Math.min(1, (t - this.desde) / this.dur); return 1 - k * k * (0.35 + 0.65 * k); };
  /* o tranco: a caixa é puxada para trás quando o gancho bate (px, some sozinho) */
  Estado.prototype.tranco = function (t) { if (this.fase !== "recolhe") return 0; var k = (t - this.desde - this.dur) / T_TRANCO; return k <= 0 || k >= 1 ? 0 : 6 * Math.sin(k * PI * 2) * (1 - k) * (1 - k); };

  /* ---------------------------------------------------------------
   * LASER DE UM CLIQUE: O VÃO LIVRE
   * ⚠ A REGRA (vale para porta, janela, vidro, tubo, móvel): o feixe sai
   *   perpendicular da face clicada, para o lado de quem olha, e para na
   *   PRIMEIRA SUPERFÍCIE VISÍVEL — o que um laser de verdade faz. Peça
   *   oculta e o que o corte escondeu não contam; vidro conta. Superfície
   *   colada na face (até 5 mm: reboco, pintura) é a própria face.
   * acertos: [{ dist, visivel, nome }] em ordem de distância.
   * --------------------------------------------------------------- */
  var COLADO = 0.005;
  function oposta(acertos) { for (var i = 0; i < (acertos || []).length; i++) { var a = acertos[i]; if (a && a.visivel && a.dist > COLADO) return a; } return null; }
  /* O VÃO NO DESENHO (planta e corte). A mesma regra, com o que a vista já desenhou: os CONTORNOS DAS PEÇAS CORTADAS. Cota, eixo,
   * hachura e o que se vê ao fundo ficam de fora — um feixe que parasse numa linha de cota daria um vão que não existe.
   * `pecas` = uma lista por desenho de `contornos(d)`; `p` = o ponto do clique, na medida do desenho; `tol` = até onde "junto à linha". */
  function contornos(d) {
    var s = String(d || ""), out = [], re = /([MLZ])([^MLZ]*)/g, m, at = null, n; if (/[^MLZ\d\s.,eE+-]/.test(s)) return out;   /* curva: o desenho de corte não usa; se um dia usar, melhor não medir do que medir errado */
    while ((m = re.exec(s))) { if (m[1] === "Z") { if (at) at.f = true; continue; } n = m[2].match(/-?\d*\.?\d+(?:[eE][+-]?\d+)?/g) || []; if (m[1] === "M") { at = { pts: [], f: false }; out.push(at); } for (var i = 0; at && i + 1 < n.length; i += 2) at.pts.push([+n[i], +n[i + 1]]); }
    return out.filter(function (c) { return c.pts.length > 1; });
  }
  function porLado(pecas, f) { var i, j, k; for (i = 0; i < pecas.length; i++) for (j = 0; j < pecas[i].length; j++) { var c = pecas[i][j], q = c.pts, n = c.f ? q.length : q.length - 1; for (k = 0; k < n; k++) f(q[k], q[(k + 1) % q.length]); } }
  /* dentro do cheio, como a tela pinta (par-ímpar por desenho) */
  function noCheio(pecas, x, y) {
    for (var i = 0; i < pecas.length; i++) { var d = false; for (var j = 0; j < pecas[i].length; j++) { var c = pecas[i][j], q = c.pts; if (!c.f) continue; for (var k = 0, l = q.length - 1; k < q.length; l = k++) if ((q[k][1] > y) !== (q[l][1] > y) && x < (q[l][0] - q[k][0]) * (y - q[k][1]) / (q[l][1] - q[k][1]) + q[k][0]) d = !d; } if (d) return true; }
    return false;
  }
  function vaoDesenho(pecas, p, tol) {
    var bd = tol, q = null, n = null, e = COLADO + 0.001;
    porLado(pecas || [], function (a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1e-10) return; var k = Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / l2)), x = a[0] + dx * k, y = a[1] + dy * k, d = Math.sqrt((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y)); if (d < bd) { bd = d; q = { x: x, y: y }; var l = Math.sqrt(l2); n = [-dy / l, dx / l]; } });
    if (!q) return { ok: false, motivo: "longe" };
    var A = noCheio(pecas, q.x + n[0] * e, q.y + n[1] * e), B = noCheio(pecas, q.x - n[0] * e, q.y - n[1] * e), s = A && !B ? -1 : B && !A ? 1 : (p.x - q.x) * n[0] + (p.y - q.y) * n[1] < 0 ? -1 : 1;
    if (A && B) return { ok: false, motivo: "dentro" };   /* a face entre duas peças encostadas não tem vão */
    var ux = n[0] * s, uy = n[1] * s, t = Infinity;
    porLado(pecas, function (a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], den = ux * dy - uy * dx; if (Math.abs(den) < 1e-9) return; var wx = a[0] - q.x, wy = a[1] - q.y, k = (wx * dy - wy * dx) / den, v = (wx * uy - wy * ux) / den; if (k > COLADO && k < t && v > -1e-9 && v < 1 + 1e-9) t = k; });
    return t < Infinity ? { ok: true, a: q, b: { x: q.x + ux * t, y: q.y + uy * t }, d: t } : { ok: false, motivo: "aberto" };
  }
  /* o meio do que se VÊ do feixe. O outro lado do vão costuma estar atrás da câmera ou fora da tela, e o
   * meio do feixe inteiro mandava o número para o canto. Corta o segmento na caixa [m, w−m] × [m, h−m]. */
  function meioVisivel(a, b, w, h, m) {
    var t0 = 0, t1 = 1, d = [b[0] - a[0], b[1] - a[1]], lim = [w - m, h - m];
    for (var i = 0; i < 2; i++) { if (Math.abs(d[i]) < 1e-9) { if (a[i] < m || a[i] > lim[i]) return null; continue; } var p = (m - a[i]) / d[i], q = (lim[i] - a[i]) / d[i]; if (p > q) { var z = p; p = q; q = z; } if (p > t0) t0 = p; if (q < t1) t1 = q; }
    if (t0 >= t1) return null; var k = (t0 + t1) / 2; return [a[0] + d[0] * k, a[1] + d[1] * k];
  }
  /* o que vai no visor: o MESMO texto da etiqueta, separado do sufixo ("2,92 m (vertical)" → 2,92 · m; "12,40 m² · per 14,10 m" → 12,40 · m²) */
  function visor(txt) { var m = /(-?\d+(?:[.,]\d+)?)\s*(m²|(?:mm|cm|m)\b)/.exec(String(txt || "")); return m ? { n: m[1], un: m[2] } : { n: "\u2013 \u2013", un: "m" }; }

  var Ferramao = {
    CHAVE: CHAVE, FERRAMENTAS: FERRAMENTAS, TAMANHOS: TAMANHOS, TRANSP: TRANSP, FURO: FURO, PASSOS: PASSOS, COLADO: COLADO, T_MIRA: T_MIRA, T_CLIQUE: T_CLIQUE,
    comando: comando, naMao: naMao, MAPA: { sub: POR_SUB, anot: POR_ANOT, folha: FOLHA_CARIMBO, cota3d: POR_COTA3D }, posicao: posicao, alcance: alcance,
    ferramenta: ferramenta, prontas: prontas, padrao: padrao, lerPrefs: lerPrefs, escolha: escolha,
    ladoLivre: ladoLivre, norm: norm, giraPara: giraPara, suave: suave, fotoDe: fotoDe,
    alfaAlvo: alfaAlvo, alfaPasso: alfaPasso, alfaPonta: alfaPonta, alfaFita: alfaFita,
    segmento: segmento, pxPorM: pxPorM, visivel: visivel, graduacao: graduacao, rotuloDe: rotuloDe,
    Estado: Estado, oposta: oposta, contornos: contornos, vaoDesenho: vaoDesenho, visor: visor, meioVisivel: meioVisivel
  };
  global.Ferramao = Ferramao;
  if (typeof module !== "undefined" && module.exports) module.exports = Ferramao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
