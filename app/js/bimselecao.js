/* =====================================================================
 * bimselecao.js — SELECIONAR é o padrão do botão esquerdo (planta e 3D);
 * mover a vista é o botão do MEIO (09/10/2026).
 *
 * Pedido do Rogério: "quando estiver fazendo a modelagem, tem a opção de
 * SELECIONAR qualquer coisa, pela planta, pelo 3D. Hoje ele está mostrando
 * uma MÃOZINHA que você tem que ficar puxando para um lado e para o outro.
 * Essa mãozinha tinha que ser um comando onde eu apertasse Ctrl e o botão
 * Scroll do mouse, aí eu puxasse. Tem que ficar como PADRÃO o SELECIONAR:
 * eu clico na parede, quero alterar a parede, quero puxar a parede."
 *
 * POR QUE ERA A MÃO
 *   · planta (js/bim2dui.js): o pointerdown sem ferramenta caía no arrasto
 *     da vista com o botão esquerdo OU o do meio, e o CSS dava `cursor: grab`
 *     à vista inteira — não havia seleção nenhuma na planta;
 *   · 3D (js/bim.js): o OrbitControls nasce com LEFT = girar, e a seleção
 *     sem editor era só por DUPLO clique (o clique simples só selecionava no
 *     modo visitante e no toque).
 *
 * O MAPA (mouse e teclado; o toque fica como estava)
 *   esquerdo, clique numa peça ........ seleciona (realce + Propriedades)
 *   Ctrl + clique ...................... soma/tira da seleção
 *   esquerdo, clique no vazio .......... limpa a seleção (Esc também)
 *   esquerdo, arrastar no vazio ........ janela: da esquerda para a direita
 *                                        pega só o que está INTEIRO dentro
 *                                        (linha contínua); da direita para a
 *                                        esquerda pega o que TOCA (tracejada)
 *   esquerdo, arrastar a peça .......... move (snap + ortogonal da barra de
 *                                        opções, a config de "Mover")
 *   esquerdo, arrastar a alça .......... estica/encurta a ponta da parede
 *   Delete ............................. apaga a seleção
 *   botão do MEIO (ou Ctrl + meio) ..... move a vista (a mão aparece só aí)
 *   Shift + meio (3D) .................. gira a vista (orbitar)
 *   roda ............................... zoom no cursor
 *   botão Mão (rodapé da vista) ........ o esquerdo volta a mover a vista
 *   toque: um dedo move/gira e dois dão zoom, como antes; tocar seleciona.
 *   Tudo o que muda o modelo vira op do editor (Ctrl+Z desfaz).
 *
 * QUEM FAZ O QUÊ
 *   este arquivo, PURO (Node-testável, tools/test-bimselecao.js): a regra de
 *   botão → ação, a janela (dentro × cruzando), combinar seleções, o ponto
 *   do arrasto (snap + ortogonal) e o casco convexo (janela no 3D);
 *   este arquivo, TELA: a seleção, a janela, o arrasto e as alças NA PLANTA
 *   (o js/bim2dui.js só repassa os eventos);
 *   js/bim.js: o 3D (botões da órbita, clique, janela, arrasto, roda no
 *   cursor) e a seleção ÚNICA de toda a tela (BIM.selecionar / selecao);
 *   js/bimprecisaoui.js: mover/esticar como op (a mesma conta do Mover e das
 *   alças que já existiam).
 * ===================================================================== */
(function (global) {
  "use strict";

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function P(x, z) { return { x: x, z: z }; }
  function dist(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  /* códigos do OrbitControls (THREE.MOUSE): girar, zoom por arrasto, mover; -1 = nada */
  var GIRAR = 0, ZOOM = 1, MOVER = 2, NADA = -1;
  var LIMIAR = 4;   /* px: abaixo disto é clique, acima é arrasto */

  /* =================================================================
   * PURO
   * ================================================================= */
  /* botão → ação. ctx = { botao: 0|1|2, toque, mao, ferramenta, visitante, vista: "2d"|"3d",
     alvo: "alca"|"peca"|"vazio", editavel, modelador, ctrl, shift } */
  function acao(ctx) {
    ctx = ctx || {};
    var tresD = ctx.vista === "3d";
    if (ctx.botao === 1) return tresD && ctx.shift ? "orbitar" : "pan";
    if (ctx.botao === 2) return tresD ? "pan" : null;
    if (ctx.botao !== 0) return null;
    if (ctx.toque) return tresD ? "orbitar" : "pan";   /* o dedo navega como antes; o TOQUE simples seleciona (no soltar) */
    if (tresD && ctx.visitante) return "orbitar";     /* o visitante só olha o modelo: o esquerdo gira, como sempre foi */
    if (ctx.mao) return "pan";
    if (ctx.ferramenta) return "ferramenta";
    if (ctx.alvo === "alca") return "alca";
    if (ctx.alvo === "peca") {
      if (ctx.ctrl) return "alternar";
      return ctx.editavel && ctx.modelador ? "peca-mover" : "peca";
    }
    return ctx.modelador ? "janela" : "vazio";
  }
  /* os botões da órbita no 3D, decididos a cada pointerdown (a captura roda antes do OrbitControls).
     ⚠ O OrbitControls INVERTE com Ctrl/Shift: MOVER + Shift gira, GIRAR + Ctrl move. Por isso o
     Ctrl + meio (o que o Rogério descreveu) é "GIRAR" aqui — que com o Ctrl apertado vira mover. */
  function botoesOrbita(ctx) {
    ctx = ctx || {};
    if (ctx.visitante) return { LEFT: GIRAR, MIDDLE: ZOOM, RIGHT: MOVER };   /* o de sempre */
    var ctrl = !!(ctx.ctrl || ctx.meta);
    return { LEFT: ctx.mao ? MOVER : NADA, MIDDLE: (ctrl && !ctx.shift) ? GIRAR : MOVER, RIGHT: MOVER };
  }
  function arrastou(a, b, lim) { if (!a || !b) return false; var dx = b.x - a.x, dy = b.y - a.y; return dx * dx + dy * dy > (lim == null ? LIMIAR : lim) * (lim == null ? LIMIAR : lim); }
  /* da esquerda para a direita (na TELA) = "dentro"; da direita para a esquerda = "cruzando" */
  function modoJanela(xIni, xFim) { return xFim >= xIni ? "dentro" : "cruzando"; }
  function janela(a, b, modo) {
    return { x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]), modo: modo || modoJanela(a[0], b[0]) };
  }
  function dentroRet(p, r) { return p[0] >= r.x0 - 1e-9 && p[0] <= r.x1 + 1e-9 && p[1] >= r.y0 - 1e-9 && p[1] <= r.y1 + 1e-9; }
  /* o segmento toca o retângulo? (Liang–Barsky) */
  function segToca(s, r) {
    var x0 = s[0], y0 = s[1], dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1;
    var p = [-dx, dx, -dy, dy], q = [x0 - r.x0, r.x1 - x0, y0 - r.y0, r.y1 - y0];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-12) { if (q[i] < -1e-9) return false; continue; }
      var t = q[i] / p[i];
      if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
      else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return t0 <= t1 + 1e-12;
  }
  function pontoEmPol(p, pol) {
    var d = false;
    for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) {
      var a = pol[i], b = pol[j];
      if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / ((b[1] - a[1]) || 1e-12) + a[0])) d = !d;
    }
    return d;
  }
  /* as peças que a janela pega. pecas = [{ id, pts: [[x,y]…], segs: [[x1,y1,x2,y2]…], polis: [[[x,y]…]] }]
     dentro: TODOS os pontos dentro; cruzando: um ponto dentro, uma linha que cruza a borda, ou a
     janela inteira dentro de um contorno fechado da peça (a janela pequena no meio da laje toca a laje) */
  function pegaJanela(r, pecas) {
    var out = [];
    (pecas || []).forEach(function (pc) {
      var pts = pc.pts || [], segs = pc.segs || [];
      if (!pts.length && !segs.length) return;
      var todos = pts.concat(segs.reduce(function (a, s) { a.push([s[0], s[1]], [s[2], s[3]]); return a; }, []));
      var pega;
      if (r.modo === "cruzando") {
        pega = todos.some(function (p) { return dentroRet(p, r); }) || segs.some(function (s) { return segToca(s, r); }) ||
               (pc.polis || []).some(function (pol) { return pol.length >= 3 && pontoEmPol([(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2], pol); });
      } else pega = todos.every(function (p) { return dentroRet(p, r); });
      if (pega && out.indexOf(pc.id) < 0) out.push(pc.id);
    });
    return out;
  }
  /* combinar a seleção: "trocar" (só os novos), "somar" (Ctrl + janela) e "alternar" (Ctrl + clique) */
  function combinar(atual, ids, modo) {
    var a = [], vistos = {};
    (atual || []).forEach(function (x) { if (x != null && !vistos[x]) { vistos[x] = 1; a.push(x); } });
    var n = []; (ids || []).forEach(function (x) { if (x != null && n.indexOf(x) < 0) n.push(x); });
    if (modo === "somar") { n.forEach(function (x) { if (!vistos[x]) { vistos[x] = 1; a.push(x); } }); return a; }
    if (modo === "alternar") {
      n.forEach(function (x) { var i = a.indexOf(x); if (i >= 0) a.splice(i, 1); else a.push(x); });
      return a;
    }
    return n;
  }
  /* casco convexo (cadeia monótona) — a pegada da peça projetada na tela, para a janela no 3D */
  function casco(pts) {
    var p = (pts || []).filter(function (q) { return q && fin(q[0]) && fin(q[1]); }).map(function (q) { return [q[0], q[1]]; });
    p.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    if (p.length < 3) return p;
    function cruz(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], hi = [];
    for (var i = 0; i < p.length; i++) { while (lo.length >= 2 && cruz(lo[lo.length - 2], lo[lo.length - 1], p[i]) <= 0) lo.pop(); lo.push(p[i]); }
    for (var k = p.length - 1; k >= 0; k--) { while (hi.length >= 2 && cruz(hi[hi.length - 2], hi[hi.length - 1], p[k]) <= 0) hi.pop(); hi.push(p[k]); }
    hi.pop(); lo.pop();
    return lo.concat(hi);
  }
  function pecaDoCasco(id, pts) {
    var h = casco(pts), segs = [];
    for (var i = 0; i < h.length; i++) { var a = h[i], b = h[(i + 1) % h.length]; if (h.length > 1) segs.push([a[0], a[1], b[0], b[1]]); }
    return { id: id, pts: h, segs: segs, polis: h.length >= 3 ? [h] : [] };
  }
  /* O PONTO DO ARRASTO (mover a peça, esticar a ponta): o snap do que NÃO está sendo arrastado e,
     se o snap não for um ponto notável, o ortogonal/incrementos da barra de opções a partir da base.
     dep = { R: BimPrecisao, Bo: BimBarraOpcoes } (injetado no teste). Devolve { p, sn, travado }. */
  function pontoArrasto(base, cur, geo, tol, cfg, shift, dep) {
    dep = dep || {};
    var R = dep.R || global.BimPrecisao, Bo = dep.Bo || global.BimBarraOpcoes;
    if (!cur || !fin(cur.x) || !fin(cur.z)) return { p: cur, sn: null, travado: false };
    cfg = cfg || (Bo && Bo.padrao ? Bo.padrao() : { orto: true, inc: [45, 90, 180], snap: true, grade: true, passo: 0.1 });
    var sn = null;
    if (R && cfg.snap && geo) {
      var T = {}; (R.TIPOS || []).forEach(function (t) { T[t] = !cfg.tipos || cfg.tipos[t] !== false; }); T.grade = !!cfg.grade && T.grade !== false;
      /* sem `ref`: a extensão a partir da base é o próprio ortogonal (abaixo), e ela tirava o passo da grade (0,97 m) */
      sn = R.snap(cur, geo, { tol: tol, tipos: T, grade: cfg.grade ? cfg.passo : 0 });
    }
    var q = sn ? P(sn.p.x, sn.p.z) : P(cur.x, cur.z), forte = !!(sn && R && R.CLASSE && R.CLASSE[sn.sub || sn.tipo] <= 1), travado = false;
    if (base && Bo && Bo.ajustarPontoCom && !forte) {
      var daGrade = !sn || sn.tipo === "grade";
      var aj = Bo.ajustarPontoCom(base, daGrade ? P(cur.x, cur.z) : q, cfg, !!shift);
      if (aj.travado) {
        if (daGrade && cfg.snap && cfg.grade && Bo.arredondar) aj = Bo.arredondar(base, aj, cfg.passo);
        q = P(aj.p.x, aj.p.z); travado = true;
        sn = (daGrade && sn) ? { p: q, tipo: "grade" } : (sn && dist(q, sn.p) <= 1e-6 ? sn : null);
      } else if (daGrade && !sn && cfg.snap && cfg.grade && cfg.passo > 0 && base) {
        /* ângulo livre e nada perto: o deslocamento anda no passo da grade */
        q = P(base.x + Math.round((cur.x - base.x) / cfg.passo) * cfg.passo, base.z + Math.round((cur.z - base.z) / cfg.passo) * cfg.passo);
      }
    }
    return { p: P(r4(q.x), r4(q.z)), sn: sn, travado: travado };
  }
  /* a peça sob o ponto num desenho 2D (cortes com `u` e arestas com linhasUd): o menor contorno
     fechado que contém o ponto ganha; senão, a linha mais perto dentro da tolerância */
  /* os cortes POR PEÇA: o contorno que a união de paredes juntou (js/bimuniao.js unirCortes) volta às paredes de
     origem (`partes`) — o clique, o realce e a janela falam de PEÇA, não do desenho. O mesmo `partes` vai em cada
     laço do contorno (fora e furo): entra uma vez só. */
  function cortesDe(dados) {
    var out = [], vistos = [];
    ((dados && dados.cortes) || []).forEach(function (c) {
      if (c && c.partes && c.partes.length) {
        if (vistos.indexOf(c.partes) >= 0) return; vistos.push(c.partes);
        c.partes.forEach(function (q) { if (q && q.u && q.pts) out.push({ u: q.u, pts: q.pts, fechado: true }); });
      } else out.push(c);
    });
    return out;
  }
  /* FLUIDEZ (rodada 4, 17/10/2026) — TODOS os candidatos sob o ponto, em ordem: primeiro a CAMADA (nivel(u): 0 = peça —
     caixa, ralo, conexão, acessório, louça, equipamento; 1 = tubo; 2 = o resto), depois o critério de sempre: o polígono
     que contém o ponto (o de menor área), a linha mais perto (dentro de tol), a projeção acima do corte (linha, depois
     área). Pedido do Rogério: clicar na caixa sifonada selecionava o TUBO que chega nela (o polígono do tubo é menor que
     o da caixa) — como em qualquer software BIM, a peça vence o tubo quando se sobrepõem. Sem nivel(), tudo é camada 2
     e a ordem é exatamente a de antes. Devolve [{u, chave}] sem repetir uid (fica a melhor chave de cada um). */
  function candidatosNoDesenho(dados, p, tol, nivel) {
    if (!dados || !p) return [];
    var CORTES = cortesDe(dados), melhor = {};
    function area(pts) { var s = 0; for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) s += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]); return Math.abs(s / 2); }
    function dSeg(q, a, b) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, t = L2 > 0 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2)) : 0;
      var x = a[0] + dx * t - q[0], y = a[1] + dy * t - q[1]; return Math.sqrt(x * x + y * y);
    }
    function por(u, tipo, m) {
      var cam = nivel ? nivel(u) : 2, k = [cam, tipo, m], o = melhor[u];
      if (!o || k[0] < o[0] || (k[0] === o[0] && (k[1] < o[1] || (k[1] === o[1] && k[2] < o[2])))) melhor[u] = k;
    }
    var dm = tol > 0 ? tol : 0.1;
    CORTES.forEach(function (c) {
      if (!c || !c.u || !c.pts) return;
      if (c.pts.length >= 3 && c.fechado !== false && pontoEmPol(p, c.pts)) por(c.u, 0, area(c.pts));
      var n = c.pts.length;
      for (var i = 0; i + 1 < n + (c.fechado !== false && n > 2 ? 1 : 0); i++) { var d = dSeg(p, c.pts[i], c.pts[(i + 1) % n]); if (d < dm) por(c.u, 1, d); }
    });
    var L = dados.linhas || [], U = dados.linhasUd || [], caixa = {};
    /* SÍMBOLO ELÉTRICO (28/12/2026): a peça é o símbolo desenhado (e a caixinha e os rótulos dele): o clique vale dentro da área deles */
    var EH = dados.eleHit || {}, EA = dados.eleAlias || {};
    Object.keys(EH).forEach(function (u) {
      EH[u].caixas.forEach(function (b) { if (p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]) por(u, 0, Math.max(1e-9, (b[2] - b[0]) * (b[3] - b[1]))); });
      EH[u].segs.forEach(function (q) { var dS = dSeg(p, [q[0], q[1]], [q[2], q[3]]); if (dS < dm) por(u, 1, dS); });
    });
    for (var k = 0; k < L.length && k < U.length; k++) {
      var l = L[k], ud = U[k]; if (!l || !ud || !ud.u || EH[ud.u] || EA[ud.u]) continue;   /* essas linhas não estão no desenho: o símbolo as substituiu */
      var d2 = dSeg(p, [l[0], l[1]], [l[2], l[3]]); if (d2 < dm) por(ud.u, 1, d2);
      /* a PEÇA desenhada só com linhas (o símbolo da caixa sifonada, do ralo, da louça na planta): o clique DENTRO dela
         vale — a caixa que envolve as linhas dela conta como área (só peça: a caixa de uma parede ou de um IFC seria enorme) */
      if (nivel && nivel(ud.u) === 0) {
        var bx = caixa[ud.u] || (caixa[ud.u] = [Infinity, Infinity, -Infinity, -Infinity]);
        bx[0] = Math.min(bx[0], l[0], l[2]); bx[1] = Math.min(bx[1], l[1], l[3]); bx[2] = Math.max(bx[2], l[0], l[2]); bx[3] = Math.max(bx[3], l[1], l[3]);
      }
    }
    Object.keys(caixa).forEach(function (u) { var b = caixa[u]; if (p[0] >= b[0] - dm && p[0] <= b[2] + dm && p[1] >= b[1] - dm && p[1] <= b[3] + dm) por(u, 0, Math.max(1e-9, (b[2] - b[0]) * (b[3] - b[1]))); });
    var AC = dados.acima || [];
    AC.forEach(function (it) {
      if (!it || !it.u) return;
      if (it.segs) it.segs.forEach(function (q) { var d3 = dSeg(p, [q[0], q[1]], [q[2], q[3]]); if (d3 < dm) por(it.u, 1, d3); });
      else if (it.pts) for (var i = 0, n = it.pts.length; i < n; i++) { var d4 = dSeg(p, it.pts[i], it.pts[(i + 1) % n]); if (d4 < dm) por(it.u, 1, d4); }
      if (it.pts && it.pts.length >= 3 && pontoEmPol(p, it.pts)) por(it.u, 2, area(it.pts));
    });
    return Object.keys(melhor).map(function (u) { return { u: u, chave: melhor[u] }; }).sort(function (a, b) {
      return a.chave[0] - b.chave[0] || a.chave[1] - b.chave[1] || a.chave[2] - b.chave[2];
    });
  }
  function pecaNoDesenho(dados, p, tol, nivel) {
    var c = candidatosNoDesenho(dados, p, tol, nivel);
    return c.length ? c[0].u : null;
  }
  /* as peças de um desenho 2D para a janela, agrupadas por uid */
  function pecasDoDesenho(dados, filtro) {
    var m = {}, ordem = [];
    function peca(u) { if (!m[u]) { m[u] = { id: u, pts: [], segs: [], polis: [] }; ordem.push(u); } return m[u]; }
    cortesDe(dados).forEach(function (c) {
      if (!c || !c.u || !c.pts || !c.pts.length || (filtro && !filtro(c.u))) return;
      var pc = peca(c.u), n = c.pts.length, fecha = c.fechado !== false && n > 2;
      c.pts.forEach(function (q) { pc.pts.push([q[0], q[1]]); });
      for (var i = 0; i + 1 < n + (fecha ? 1 : 0); i++) { var a = c.pts[i], b = c.pts[(i + 1) % n]; pc.segs.push([a[0], a[1], b[0], b[1]]); }
      if (fecha) pc.polis.push(c.pts);
    });
    var L = (dados && dados.linhas) || [], U = (dados && dados.linhasUd) || [], EH = (dados && dados.eleHit) || {}, EA = (dados && dados.eleAlias) || {};
    /* a janela pega a peça pelo SÍMBOLO (28/12/2026), não pelas linhas que ele substituiu */
    Object.keys(EH).forEach(function (u) {
      if (filtro && !filtro(u)) return;
      var pc = peca(u); EH[u].segs.forEach(function (q) { pc.segs.push(q.slice()); pc.pts.push([q[0], q[1]], [q[2], q[3]]); });
    });
    for (var k = 0; k < L.length && k < U.length; k++) {
      var ud = U[k]; if (!ud || !ud.u || EH[ud.u] || EA[ud.u] || (filtro && !filtro(ud.u))) continue;
      peca(ud.u).segs.push([L[k][0], L[k][1], L[k][2], L[k][3]]);
    }
    /* ACIMA DO CORTE: a projeção tracejada também entra na janela */
    ((dados && dados.acima) || []).forEach(function (it) {
      if (!it || !it.u || (filtro && !filtro(it.u))) return;
      var pc = peca(it.u);
      if (it.segs) it.segs.forEach(function (q) { pc.segs.push([q[0], q[1], q[2], q[3]]); pc.pts.push([q[0], q[1]], [q[2], q[3]]); });
      else if (it.pts && it.pts.length) {
        var n = it.pts.length;
        it.pts.forEach(function (q) { pc.pts.push([q[0], q[1]]); });
        for (var i = 0; i < n; i++) { var a = it.pts[i], b = it.pts[(i + 1) % n]; pc.segs.push([a[0], a[1], b[0], b[1]]); }
        if (n > 2) pc.polis.push(it.pts);
      }
    });
    return ordem.map(function (u) { return m[u]; });
  }

  /* =================================================================
   * A TELA (planta e as outras vistas 2D)
   * ================================================================= */
  var NS = "http://www.w3.org/2000/svg";
  function B() { return global.BIM || null; }
  function D2() { return global.Bim2D || null; }
  function Pr() { return global.BimPrecisao || null; }
  function Bo() { return global.BimBarraOpcoes || null; }
  function modelador() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  /* ⚠ a Mão NÃO é lembrada entre sessões: o padrão é SELECIONAR — abrir o BIM com o esquerdo
     movendo a vista, sem lembrar de ter ligado a Mão ontem, é justamente o que o pedido tirou */
  var st = { mao: false, d: null, hover: null, tHover: 0 };

  var BimSelecao = {
    /* puro (testes) */
    acao: acao, botoesOrbita: botoesOrbita, arrastou: arrastou, modoJanela: modoJanela, janela: janela, pegaJanela: pegaJanela,
    combinar: combinar, casco: casco, pecaDoCasco: pecaDoCasco, pontoArrasto: pontoArrasto, pecaNoDesenho: pecaNoDesenho, candidatosNoDesenho: candidatosNoDesenho, pecasDoDesenho: pecasDoDesenho, cortesDe: cortesDe,
    segToca: segToca, LIMIAR: LIMIAR,

    /* ------------------------------------------------ a MÃO (ferramenta explícita) */
    mao: function (on) {
      if (on != null) {
        st.mao = !!on;
        this._pintarMao(); this.mudou();
        status(st.mao ? "Mão ligada: o botão esquerdo move a vista. Clique em Mão de novo para voltar a selecionar."
                      : "Selecionar: clique na peça; arraste no vazio para a janela. Botão do meio move a vista.");
      }
      return st.mao;
    },
    _pintarMao: function () {
      try {
        if (global.document && global.document.documentElement) {
          if (st.mao) global.document.documentElement.setAttribute("data-bim-mao", "1"); else global.document.documentElement.removeAttribute("data-bim-mao");
          var b = global.document.querySelectorAll('[data-rv-vb="mao"]');
          for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", st.mao ? "true" : "false");
        }
      } catch (e) {}
    },
    /* este pointerdown da vista 2D é para mover a vista? meio sempre; esquerdo com a Mão ou com o dedo */
    panPlanta: function (ev) { return !!ev && (ev.button === 1 || (ev.button === 0 && (ev.pointerType === "touch" || st.mao))); },

    /* ------------------------------------------------ o que está selecionado (a fonte é o BIM) */
    uids: function () { var b = B(); try { var s = b && b.selecao ? b.selecao() : null; return (s && s.uids) || []; } catch (e) { return []; } },
    selecionar: function (uids, modo) { var b = B(); if (!b || !b.selecionar) return []; return b.selecionar(uids || [], modo || "trocar") || []; },
    /* M5 (14/10/2026): o clique numa peça de PEÇA PRONTA pega o componente inteiro (o Tab entra na peça) */
    _comp: function (u) { var r; try { var C = global.MetalComponenteUI; r = C && C.expandir ? C.expandir(u) : [u]; } catch (e) { r = [u]; } if (r.length <= 1) { try { var E = global.MetalElementoUI; if (E && E.expandir) r = E.expandir(u); } catch (e2) {} } return r; },   /* 21/11: o elemento do pórtico (js/metalelementoui.js) */
    /* alguma ferramenta da vista 2D armada (traçar corte, anotação, ambiente, modelar na planta, P6) */
    ferramenta2d: function () {
      try {
        var P2 = D2(); if (P2 && P2._pick) return true;
        if (global.BimAnot2DUI && global.BimAnot2DUI._f) return true;
        if (global.BimAmbienteUI && global.BimAmbienteUI.ferramenta && global.BimAmbienteUI.ferramenta()) return true;
        if (global.BimPlantaModelar && global.BimPlantaModelar.ativo && global.BimPlantaModelar.ativo() && global.BimPlantaModelar.ferramenta()) return true;
        var M6 = global.BimModeloVista; if (M6 && M6._pick) return true;
        var A5 = global.BimAnot; if (A5 && A5._ferr) return true;
      } catch (e) {}
      return false;
    },
    _cache: function (id) { var P2 = D2(); return P2 && P2._cache ? P2._cache[id] : null; },
    /* RODADA 11: a escala (px por unidade) vem de Bim2D.escalaTela — sem getScreenCTM a cada chamada (cada uma forçava o layout da página); 100 se a vista não tem escala */
    _escala: function (id) { var P2 = D2(), e = P2 && P2.escalaTela ? P2.escalaTela(id) : 0; return e > 0 ? e : 100; },
    /* a planta (não forro, não corte): a coordenada do desenho é a do mundo (x, z) — dá para mover e esticar */
    _ehPlanta: function (id) {
      var P2 = D2(), d = P2 && P2.def ? P2.def(id) : null;
      return !!(d && d.tipo === "planta" && d.p6 !== "forro" && d.p6base !== "forro");
    },
    /* FLUIDEZ (rodada 4): a CAMADA de cada uid — peça de instalação e família 0, tubo 1, o resto 2 (um mapa por estado) */
    _nivelUid: function () {
      var est = this._estado(), U = global.BimInstUI, R = U ? U._ultimaRede : null, c = st.niv;
      if (c && c.est === est && c.R === R) return c.fn;
      var tubo = {}, peca = {};
      if (est) {
        var ins = est.instalacoes || {};
        (ins.trechos || []).forEach(function (t) { tubo["edit:" + t.id] = 1; });
        (ins.pecas || []).forEach(function (k) { peca["edit:" + k.id] = 1; });
        (ins.acessorios || []).forEach(function (a) { peca["edit:" + a.id] = 1; });
        (est.familias || []).forEach(function (f) { peca["edit:" + f.id] = 1; });
      }
      if (R && R.conexoes) R.conexoes.forEach(function (x) { peca["edit:" + x.id] = 1; });
      var fn = function (u) { return peca[u] ? 0 : (tubo[u] ? 1 : 2); };
      st.niv = { est: est, R: R, fn: fn };
      return fn;
    },
    /* P8 (junção 18/10/2026): a camada (peça vence o tubo) e o Tab só com a prévia hidro — sem ela, o clique do master */
    _hidro: function () { var U = global.BimInstUI; return !(U && U._previaHidro && !U._previaHidro()); },
    /* LINHA DE REFERÊNCIA (RP, 29/11/2026): a polilinha tracejada de js/hidlinharef.js — o clique a até 5 px dela, na planta, a pega (Delete apaga). Devolve o uid | null. */
    _refEm: function (id, p) {
      if (!p || !this._ehPlanta(id)) return null;
      var est = this._estado(), rs = est && est.instalacoes && est.instalacoes.referencias, H = global.HidLinhaRef, tol = 5 / this._escala(id), melhor = null;
      if (!rs || !rs.length || !H) return null;
      rs.forEach(function (r) { var pr = H.projetar({ x: p[0], z: p[1] }, r.pts); if (pr && pr.d <= tol && (!melhor || pr.d < melhor.d)) melhor = { d: pr.d, u: "edit:" + r.id }; });
      return melhor ? melhor.u : null;
    },
    /* ISOLAR COM CONTEXTO (02/12/2026, rodada 3 do Hidro): a peça em MEIO-TOM (a parede de fundo do Isolar sistema) não é selecionável e a escondida pelo Ocultar/Isolar nem
       aparece — mas na planta/corte o desenho vetorial ainda a trazia como candidata, e ela engolia o clique, o Tab e o realce (a parede ganhava do tubo atrás dela).
       Mostrar todos limpa as duas listas e tudo volta a ser candidato. */
    _semFundoTemp: function (lista) {
      /* ⚠ o filtro segue o que está DE FATO escondido/em meio-tom (BIM.foraDoCliqueTemp), não a lista do BimSelInst sozinha: com Revelar ocultos, depois de isolar um pavimento ou
         de restaurar pelo painel Visibilidade a lista continua cheia e a peça está à vista — e tinha de pegar clique, Tab, realce e janela (revisão da rodada 3, A1/A2) */
      try {
        var B0 = global.BIM, SIm = global.BimSelInst, mt = SIm && SIm.meioTomMapa ? SIm.meioTomMapa() : null, oc = SIm && SIm.ocultosMapa ? SIm.ocultosMapa() : null;
        if (((mt && Object.keys(mt).length) || (oc && Object.keys(oc).length)) && B0 && B0.foraDoCliqueTemp) {
          var fora = B0.foraDoCliqueTemp();
          return lista.filter(function (u) { return !fora[u]; });
        }
      } catch (eMt) { /* sem o filtro: como antes */ }
      return lista;
    },
    candidatosEm: function (id, p) {
      var uRef = this._refEm(id, p);
      var c = this._cache(id), l = c && c.dados && p ? candidatosNoDesenho(c.dados, p, 6 / this._escala(id), this._hidro() ? this._nivelUid() : null).map(function (x) { return x.u; }) : [];
      if (uRef) return [uRef].concat(l.filter(function (u) { return u !== uRef; }));
      /* PORTAS E JANELAS (js/bimvaoarr.js): o clique no VÃO vazio da porta/janela na planta (entre as ombreiras) pega a
         abertura — só quando nada mais foi pego, então o clique de sempre não muda */
      if (!l.length && p && global.BimVaoArr && global.BimVaoArr.naPlanta && this._ehPlanta(id)) {
        var D = D2(), df = D && D.def ? D.def(id) : null, yc = df && df.nivel && isFinite(df.nivel.y) ? df.nivel.y + (+df.altura || 1.2) : null;
        var v = global.BimVaoArr.naPlanta(this._estado(), this._avaliar(), { x: p[0], z: p[1] }, yc); if (v) l = ["edit:" + v];
      }
      /* GIRAR O JOELHO (F2, 29/11/2026): "se eu clicar no joelho e puxar, ele puxa fácil". Na planta a conexão (joelho, tê…) não tem
         área própria no desenho vetorial — o clique em cima dela pegava o TUBO. Num raio de (metade do DN + 6 px) em volta do nó a
         CONEXÃO ganha do tubo (só quando um dos tubos dela está sob o clique; a mais perto vence). */
      if (l.length && p && this._hidro() && this._ehPlanta(id)) {
        var Ri = global.BimInstUI ? global.BimInstUI._ultimaRede : null, esc = this._escala(id), melhorCx = null, dmCx = Infinity;
        if (Ri && Ri.conexoes) Ri.conexoes.forEach(function (c) {
          var dx = c.x - p[0], dz = c.z - p[1], dd = Math.sqrt(dx * dx + dz * dz), rc = Math.max(0.02, (+c.dn || 50) / 2000 * 1.3) + 6 / esc;
          if (dd > rc || dd >= dmCx) return;
          if (!(c.ramos || []).some(function (rm) { return l.indexOf("edit:" + rm) >= 0; })) return;
          melhorCx = "edit:" + c.id; dmCx = dd;
        });
        if (melhorCx) l = [melhorCx].concat(l.filter(function (u) { return u !== melhorCx; }));
      }
      /* o tubo derivado da piscina (js/piscinaderiv.js) não é peça que se pegue: quem anda é a piscina ou a casa de máquinas */
      if (global.PiscinaDeriv) l = l.filter(function (u) { return !PiscinaDeriv.ehDerivado(String(u).replace(/^edit:/, "")); });
      /* DISCIPLINA DA VISTA (16/11/2026): a peça de OUTRA disciplina que a da vista não pega clique (nem o Tab) — a parede atrás do tubo é a pegada */
      if (global.BimFocoUI && global.BimFocoUI.selecionavelNaVista) l = l.filter(function (u) { return global.BimFocoUI.selecionavelNaVista(id, u); });
      return this._semFundoTemp(l);
    },
    /* a peça sob o ponto: a 1ª candidata — ou a escolhida com Tab, enquanto o cursor não sai do lugar */
    pecaEm: function (id, p) {
      var t = st.tab;
      if (t && t.id === id && p && Math.abs(p[0] - t.p[0]) + Math.abs(p[1] - t.p[1]) <= 3 / this._escala(id)) return t.lista[t.i] || null;
      var l = this.candidatosEm(id, p); return l.length ? l[0] : null;
    },
    /* LOUÇA PRESA (28/12/2026, js/hidloucapresa.js): o clique pega o tubo que está embaixo dela ou só mostra os pontos. A escolhida com Tab é escolha de propósito: vale. */
    _louca: function (id, p, u, ctrl) {
      var L = global.HidLoucaPresa, self = this; if (!L || !u || (st.tab && st.tab.lista[st.tab.i] === u)) return { u: u, presa: null };
      return L.clique(u, self.candidatosEm(id, p), { ctrl: ctrl, sel: self.uids(), ehInst: function (x) { return !!(global.BimInstUI && global.BimInstUI.ehInst && global.BimInstUI.ehInst(x)); } });
    },
    /* TAB: a próxima candidata sob o cursor (realce e barra de status); o clique pega a que está realçada */
    alternar: function () {
      var u0 = st.ult; if (!u0 || st.mao || this.ferramenta2d() || !this._hidro()) return false;
      var t = st.tab && st.tab.id === u0.id && Math.abs(u0.p[0] - st.tab.p[0]) + Math.abs(u0.p[1] - st.tab.p[1]) <= 3 / this._escala(u0.id) ? st.tab : null;
      if (!t) { var l = this.candidatosEm(u0.id, u0.p); if (l.length < 2) return false; t = st.tab = { id: u0.id, p: u0.p.slice(), lista: l, i: 0 }; }
      t.i = (t.i + 1) % t.lista.length;
      st.hover = t.lista[t.i]; st.hoverId = u0.id;
      this.desenhar(u0.id); this._statusHover(t.lista[t.i], t.i, t.lista.length);
      return true;
    },
    _nome: function (u) {
      var nm = null; try { (B().elementos || []).some(function (e) { if (e.uid === u) { nm = e.nome; return true; } return false; }); } catch (e) {}
      return nm || String(u).replace(/^edit:/, "");
    },
    _statusHover: function (u, i, n) {
      if (!u || !this._hidro()) return;   /* P8: o recado do hover só com a prévia hidro */
      status("Clique seleciona: " + this._nome(u) + (n > 1 ? " — Tab alterna (" + (i + 1) + " de " + n + ")" : ""));
    },
    _estado: function () { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } },
    _precisao: function () { var b = B(); try { return b && b.precisao ? b.precisao() : null; } catch (e) { return null; } },
    _avaliar: function () { var b = B(); return b && b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null; },
    _cfgMover: function () { var o = Bo(); return o && o.cfg ? o.cfg("mover") : null; },

    /* ------------------------------------------------ eventos da vista 2D (o js/bim2dui.js repassa) */
    down2d: function (id, ev, p) {
      /* VÁRIAS CÓPIAS (Ctrl+Alt, Fase 3): a cópia presa ao cursor — o clique marca; o soltar (up2d) grava. Outro botão encerra. */
      if (st.d && st.d.flutuante) {
        if (!ev || ev.button !== 0 || st.d.id !== id) { this.cancelar(); status("Cópias encerradas."); return true; }
        st.d.clicou = true; return true;
      }
      if (!ev || ev.button !== 0 || ev.pointerType === "touch" || st.mao || !p) return false;
      var c = this._cache(id); if (!c || !c.dados || !c.el) return false;
      var alcaEl = ev.target && ev.target.closest ? ev.target.closest("[data-sl-alca]") : null;
      var u = alcaEl ? null : this.pecaEm(id, p), mod = modelador(), planta = this._ehPlanta(id), LPd = this._louca(id, p, u, !!(ev.ctrlKey || ev.metaKey)); u = LPd.u;
      /* ARRASTAR O TUBO (js/biminstarr.js): tubo/conexão/caixa das instalações se arrasta na planta E no corte */
      var inst = !!(u && global.BimInstArr && global.BimInstArr.pode && global.BimInstArr.pode(u));
      /* PORTAS E JANELAS (js/bimvaoarr.js): a abertura hospedada se arrasta na planta E no corte/elevação */
      var vao = !inst && !!(u && global.BimVaoArr && global.BimVaoArr.pode && global.BimVaoArr.pode(u));
      var editavel = inst || vao || !!(u && /^edit:/.test(u) && planta && mod && this._precisao());
      var a = acao({ botao: 0, vista: "2d", alvo: alcaEl ? "alca" : (u ? "peca" : "vazio"), editavel: editavel, modelador: mod || inst, ctrl: !!(ev.ctrlKey || ev.metaKey), shift: !!ev.shiftKey });
      st.d = { id: id, x: ev.clientX, y: ev.clientY, p0: p, u: u, presa: LPd.presa, acao: a, ctrl: !!(ev.ctrlKey || ev.metaKey), planta: planta, modo: null,
               alca: alcaEl ? { k: alcaEl.getAttribute("data-sl-alca"), id: alcaEl.getAttribute("data-sl-id") } : null };
      if (st.d.alca && /^[0-9]+$/.test(st.d.alca.k)) st.d.alca.k = +st.d.alca.k;
      try { c.el.setPointerCapture(ev.pointerId); } catch (e) {}
      /* sem preventDefault: o clique na vista tira o foco do campo que estava sendo digitado (o Delete
         seguinte apaga a peça, não o texto do campo) */
      return true;
    },
    move2d: function (id, ev, p) {
      var d = st.d;
      if (!d || d.id !== id) { this._hover(id, ev, p); return false; }
      if (!d.modo) {
        if (!arrastou({ x: d.x, y: d.y }, { x: ev.clientX, y: ev.clientY })) return true;
        this._comecar(d);
      }
      if (d.modo === "inst") { if (global.BimInstArr) global.BimInstArr.mover(ev); return true; }
      if (d.modo === "vao") { if (global.BimVaoArr) global.BimVaoArr.mover(ev); return true; }
      if (d.modo === "alcaV") { if (p && global.BimCorteAlinharUI) global.BimCorteAlinharUI.arrastar(d, p, ev); this.desenhar(id); return true; }
      if (!p) return true;
      if (d.modo === "janela") d.j = janela([d.p0[0], d.p0[1]], [p[0], p[1]], modoJanela(d.x, ev.clientX));
      else if (d.modo === "mover" || d.modo === "alca") {
        var r = pontoArrasto(d.base, P(p[0], p[1]), d.geo, 12 / this._escala(id), this._cfgMover(), !!ev.shiftKey);
        d.dest = r.p; d.sn = r.sn;
        var dd = dist(d.base, d.dest);
        /* VÍNCULOS (js/bimvinculosui.js): o que acompanha, em tempo real (laranja no desenho) */
        var VU = global.BimVinculosUI, opV = null, tv = "";
        if (VU && d.st && dd > 1e-4 && !d.copia) {
          if (d.modo === "mover") opV = { op: "transformar", ids: (d.sel || []).slice(), T: { tipo: "mover", dx: d.dest.x - d.base.x, dz: d.dest.z - d.base.z }, copia: false };
          else if (typeof d.alca.k === "string") opV = { op: "esticar", id: d.alca.id, ponta: d.alca.k, x: d.dest.x, z: d.dest.z };
          d.vinc = opV ? VU.previa(d.st, opV, ev) : null; tv = VU.textoPrevia(d.vinc, ev);
        } else d.vinc = null;
        try { if (global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(d.modo === "mover" && d.sel && d.sel.length === 1 ? d.sel[0] : null, d.dest.x - d.base.x, d.dest.z - d.base.z); } catch (eVP) {}   /* PAREDE: as cotas ao vivo */
        status((d.modo === "mover" ? (d.copia ? "Copiando (a original fica): " : "Movendo: ") : "Esticando: ") + fmt(dd) + " m" + (r.sn && r.sn.tipo ? " · snap " + r.sn.tipo : "") + (tv ? " · " + tv : "") + " (Esc cancela; Shift solta o ângulo).");
      }
      this.desenhar(id);
      return true;
    },
    _comecar: function (d) {
      var a = d.acao, prc = this._precisao();
      d.modo = "nada";
      if (a === "janela") { d.modo = "janela"; return; }
      /* CTRL + ARRASTAR COPIA (#86, 26/10/2026): Ctrl apertado no começo + passou do limiar = o arrasto do mover grava uma CÓPIA
         (a mesma op do Copiar) e a original fica; Ctrl+clique sem arrastar segue somando. Tubo/conexão não têm op de copiar. */
      var copia = a === "alternar" && !!d.ctrl && !!d.u && /^edit:/.test(d.u) && !!prc && (!!d.planta || !!(global.BimVaoArr && global.BimVaoArr.pode && global.BimVaoArr.pode(d.u)));   /* fora da planta (corte/elevação) só a abertura se arrasta */
      if (copia) a = "peca-mover";
      if (a === "peca-mover" && d.u && global.BimVaoArr && global.BimVaoArr.pode && global.BimVaoArr.pode(d.u)) {
        if (global.BimVaoArr.iniciar(d.id, d.u, { clientX: d.x, clientY: d.y }, copia ? { copia: true } : undefined)) d.modo = "vao";
        return;
      }
      if (copia && d.u && global.BimInstArr && global.BimInstArr.pode && global.BimInstArr.pode(d.u)) { status("Esta peça não se copia arrastando (o tubo copiado solto quebraria as ligações)."); return; }
      if (a === "peca-mover" && d.u && global.BimInstArr && global.BimInstArr.pode && global.BimInstArr.pode(d.u)) {
        if (global.BimInstArr.iniciar(d.id, d.u, { clientX: d.x, clientY: d.y }, null)) d.modo = "inst";
        return;
      }
      /* CORTE/ELEVAÇÃO (12/12/2026, js/bimcortealinharui.js): a seta do TOPO ou da BASE da parede sobe/desce a face */
      if (a === "alca" && d.alca && !d.planta && /^c(topo|base)$/.test(String(d.alca.k))) {
        if (global.BimCorteAlinharUI && global.BimCorteAlinharUI.iniciar(d)) d.modo = "alcaV";
        return;
      }
      if (a === "alca" && d.alca && d.planta && prc) {
        var est = this._estado(), R = Pr(), el = est && (est.caixas || []).filter(function (x) { return x.id === d.alca.id; })[0];
        var al = el && R ? R.alcas(el).filter(function (q) { return q.k === d.alca.k; })[0] : null;
        if (!al) return;
        d.modo = "alca"; d.base = P(al.p.x, al.p.z); d.dest = d.base;
        d.geo = R.geometria(est, { excluir: [d.alca.id], avaliar: this._avaliar() });
        d.st = est; if (global.BimVinculosUI) global.BimVinculosUI.preparar(est);   /* VÍNCULOS: a topologia de antes, uma vez */
        return;
      }
      if (a === "peca-mover" && prc) {
        var ed = d.u.slice(5);
        if (this.uids().indexOf(d.u) < 0) this.selecionar(this._comp(d.u), "trocar");   /* M5: o componente inteiro */
        var sel = (prc.selecao ? prc.selecao() : []), est2 = this._estado(), R2 = Pr();
        if (!sel.length || !R2) return;
        var fixa = copia ? [] : sel.filter(function (x) { return R2.fixado(est2, x); });   /* a cópia de peça fixada pode (nasce solta) */
        if (fixa.length) { status("Elemento fixado: use Desafixar antes (a peça fixada não anda)."); return; }
        if (sel.indexOf(ed) < 0) return;
        var geoT = R2.geometria(est2, { avaliar: this._avaliar() }), s = {}; sel.forEach(function (x) { s[x] = 1; });
        d.geoSel = { els: geoT.els.filter(function (g) { return s[g.id]; }), segs: geoT.segs.filter(function (g) { return s[g.id]; }), pontos: geoT.pontos.filter(function (g) { return s[g.id]; }) };
        /* a base agarra na própria peça (ponta, meio): o destino que agarra no vizinho encosta certinho */
        var cur = P(d.p0[0], d.p0[1]), sn0 = R2.snap(cur, d.geoSel, { tol: 12 / this._escala(d.id), tipos: { fim: true, meio: true, centro: true, intersecao: true } });
        d.base = sn0 ? P(sn0.p.x, sn0.p.z) : cur; d.dest = d.base;
        d.geo = R2.geometria(est2, { excluir: sel, avaliar: this._avaliar() });
        d.modo = "mover";
        d.st = est2; d.sel = sel.slice(); d.copia = copia; if (global.BimVinculosUI && !copia) global.BimVinculosUI.preparar(est2);   /* VÍNCULOS (a cópia nasce solta: não leva nada) */
      }
    },
    up2d: function (id, ev, p, cancelou) {
      var d = st.d; if (!d || d.id !== id) return false;
      st.d = null;
      if (d.flutuante && !d.clicou && !cancelou) { st.d = d; return true; }   /* PRESO AO CURSOR (várias cópias / mover vértice): o soltar só vale depois do clique */
      try { if (d.modo === "mover" && global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(null); } catch (eVP) {}   /* PAREDE: fim das cotas ao vivo */
      var c = this._cache(id); try { if (c && c.el && ev) c.el.releasePointerCapture(ev.pointerId); } catch (e) {}
      if (d.modo === "inst") { if (global.BimInstArr) { if (cancelou) global.BimInstArr.cancelar(); else global.BimInstArr.soltar(ev); } this.desenhar(id); return true; }
      if (d.modo === "vao") { if (global.BimVaoArr) { if (cancelou) global.BimVaoArr.cancelar(); else global.BimVaoArr.soltar(ev); } this.desenhar(id); return true; }
      if (d.modo === "alcaV") { var CAu = global.BimCorteAlinharUI; if (CAu) { if (cancelou) CAu.cancelar(); else CAu.soltar(d, ev); } this.desenhar(id); return true; }
      if (cancelou) { if (global.BimVinculosUI) global.BimVinculosUI.soltar(); this.desenhar(id); return true; }
      var prc = this._precisao();
      if (!d.modo) {   /* CLIQUE */
        if (d.acao === "alca") {
          this.desenhar(id);
          /* MINI-BARRA (js/bimpaleta.js): o clique na alça (sem arrastar) abre as opções do ponto */
          if (d.alca && d.planta && ev && global.BimPaletaUI && global.BimPaletaUI.abrirAlca) global.BimPaletaUI.abrirAlca(d.alca.id, d.alca.k, ev.clientX, ev.clientY, id);
          return true;
        }
        if (d.u) this.selecionar(this._comp(d.u), d.ctrl ? "alternar" : "trocar");   /* M5: a peça de uma peça pronta é um componente (js/metalcomponenteui.js) */
        else if (!d.ctrl) this.selecionar([], "trocar");
        if (d.presa && !d.u) global.HidLoucaPresa.mostrar(d.presa);
        this.desenhar(id);
        return true;
      }
      if (d.modo === "janela" && d.j) {
        var ids = pegaJanela(d.j, pecasDoDesenho(c && c.dados, function (u) { return /^edit:/.test(u) && (!global.BimFocoUI || !global.BimFocoUI.selecionavelNaVista || global.BimFocoUI.selecionavelNaVista(id, u)); }));
        ids = this._semFundoTemp(ids); if (global.HidLoucaPresa) ids = global.HidLoucaPresa.janela(ids);   /* louças e metais presos: a janela passa por eles */   /* rodada 3 do Hidro: a peça em meio-tom do Isolar com contexto (ou escondida) não entra na janela */
        /* ANOTAÇÃO (A2, 30/11/2026): a janela também pega o texto, a cota, a etiqueta… (dentro × cruzando, a mesma regra). Quando pega anotação, a seleção
           é só de anotação — peça e anotação juntas fariam o Delete apagar a peça do modelo sem o usuário ter pedido. */
        var ak = []; try { var UA = global.BimAnot2DUI; if (UA && UA.pegarJanela) ak = UA.pegarJanela(id, d.j); } catch (eAk) { ak = []; }
        /* REVISÃO 01/12: numa planta com cotas e etiquetas quase toda janela pega alguma anotação — se a janela pegou PEÇA, vale a peça (como antes);
           a anotação só é selecionada pela janela quando nenhuma peça entrou */
        if (ak.length && !ids.length) {
          global.BimAnot2DUI.selecionarVarios(ak, id, !!d.ctrl);
          status(global.BimAnot2DUI.selecionados().length + " anotação(ões) selecionada(s) pela janela (" + (d.j.modo === "dentro" ? "só o que está inteiro dentro" : "o que a janela toca") + "). Delete apaga todas de uma vez.");
          this.desenhar(id); return true;
        }
        this.selecionar(ids, d.ctrl ? "somar" : "trocar");
        try { if (global.BimInstJanela && global.BimInstJanela.aposJanela) global.BimInstJanela.aposJanela(ids, "2d"); } catch (eJ) {}   /* item 8: a oferta do 3D do ambiente (prévia hidro, js/biminstjanela.js) */
        status((ids.length ? ids.length + " peça(s) selecionada(s) pela janela (" + (d.j.modo === "dentro" ? "só o que está inteiro dentro" : "o que a janela toca") + ")." : "A janela não pegou nenhuma peça.") + (global.HidLoucaPresa ? global.HidLoucaPresa.textoJanela() : ""));
      } else if (d.modo === "mover" && prc && d.dest && d.base) {
        var dx = r4(d.dest.x - d.base.x), dz = r4(d.dest.z - d.base.z);
        /* VÁRIAS CÓPIAS: Ctrl+Alt no soltar (ou já presas ao cursor) = cópia, e a próxima fica presa ao cursor até o Esc */
        var multi = !!(d.flutuante || (ev && (ev.ctrlKey || ev.metaKey) && ev.altKey));
        if (d.flutuante && !d.clicou) { st.d = d; return true; }
        if (multi && Math.abs(dx) + Math.abs(dz) > 1e-4 && prc.copiarDesloc) {
          if (global.BimVinculosUI && !d.copia) global.BimVinculosUI.soltar();
          var rc = prc.copiarDesloc(dx, dz, ev);
          if (rc && rc.ok && rc.novos && rc.novos[0] && p) {
            var nd = { id: id, x: ev.clientX, y: ev.clientY, p0: p, u: "edit:" + rc.novos[0], acao: "alternar", ctrl: true, planta: d.planta, modo: null, flutuante: true, n: (d.n || 0) + 1 };
            this._comecar(nd);
            if (nd.modo === "mover") { st.d = nd; status("Cópia " + nd.n + " feita. Mova e clique para soltar a próxima; Esc termina (cada cópia é um Ctrl+Z)."); }
          }
          this.desenhar(id); return true;
        }
        if (Math.abs(dx) + Math.abs(dz) > 1e-4) { if (d.copia && prc.copiarDesloc) prc.copiarDesloc(dx, dz, ev); else if (prc.mover) prc.mover(dx, dz, ev); }   /* ev: Alt segurado = só esta peça (vínculos) */
      } else if (d.modo === "alca" && prc && d.dest && d.base && dist(d.dest, d.base) > 1e-4 && prc.esticar) {
        prc.esticar(d.alca.id, d.alca.k, d.dest, ev);
      }
      this.desenhar(id);
      return true;
    },
    /* o toque simples (o dedo continua movendo a vista; tocar e soltar no lugar seleciona) */
    clique2d: function (id, ev, p) {
      if (!p) return false;
      var LPc = this._louca(id, p, this.pecaEm(id, p), false), u = LPc.u;
      this.selecionar(u ? this._comp(u) : [], "trocar"); if (LPc.presa) global.HidLoucaPresa.mostrar(LPc.presa);
      this.desenhar(id);
      return true;
    },
    cancelar: function () { var d = st.d; if (!d) return false; st.d = null; try { if (global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(null); } catch (eVP) {} if (d.modo === "inst" && global.BimInstArr) global.BimInstArr.cancelar(); if (d.modo === "vao" && global.BimVaoArr) global.BimVaoArr.cancelar(); if (global.BimVinculosUI) global.BimVinculosUI.soltar(); this.desenhar(d.id); status("Cancelado."); return true; },
    arrastando: function () { return !!(st.d && st.d.modo); },
    multiCopia: function () { return !!(st.d && st.d.flutuante); },
    /* MINI-BARRA › MOVER VÉRTICE (js/bimpaleta.js): a alça da peça na planta `vista` segue o mouse SEM o botão; o próximo clique
       solta (o mesmo esticar do arrastar, com o snap e os vínculos), Esc cancela */
    alcaFlutuante: function (vista, elId, k, ev) {
      if (!this._ehPlanta(vista) || !this._precisao()) return false;
      var p = null; try { var D = global.Bim2DUI || global.Bim2D; p = D && D._ptSvg ? D._ptSvg(vista, ev) : null; } catch (e) { p = null; }
      var d = { id: vista, x: ev.clientX, y: ev.clientY, p0: p || [0, 0], u: null, acao: "alca", ctrl: false, planta: true, modo: null, flutuante: true, alca: { k: k, id: String(elId) } };
      this._comecar(d);
      if (d.modo !== "alca") return false;
      st.d = d; this.desenhar(vista);
      status("Mover vértice: mova o mouse e clique onde o ponto fica (snap ligado); Esc cancela.");
      return true;
    },   /* VÁRIAS CÓPIAS: a cópia presa ao cursor (o conta-gotas deixa o clique passar) */
    _hover: function (id, ev, p) {
      if (st.mao || !p || (ev && ev.buttons)) return;
      st.ult = { id: id, p: [p[0], p[1]] };   /* FLUIDEZ: o ponto do Tab */
      if (st.tab && (st.tab.id !== id || Math.abs(p[0] - st.tab.p[0]) + Math.abs(p[1] - st.tab.p[1]) > 3 / this._escala(id))) st.tab = null;
      var agora = Date.now(); if (agora - st.tHover < 40) return; st.tHover = agora;
      var u = null, lista = [];
      if (!this.ferramenta2d()) { if (st.tab) u = st.tab.lista[st.tab.i]; else { lista = this.candidatosEm(id, p); u = lista[0] || null; } }
      if (u === st.hover && st.hoverId === id) return;
      st.hover = u; st.hoverId = id;
      if (u && !st.tab) this._statusHover(u, 0, lista.length);
      this.desenhar(id);
    },

    /* ------------------------------------------------ o desenho por cima (seleção, alças, janela, fantasma) */
    mudou: function () { var P2 = D2(), self = this; if (!P2 || !P2._cache) return; Object.keys(P2._cache).forEach(function (k) { self.desenhar(k); }); },
    aposDesenhar: function (id) { this.desenhar(id); },
    desenhar: function (id) {
      var c = this._cache(id); if (!c || !c.svg || !global.document) return;
      var g = c.svg.querySelector("g.sl-cam");
      if (!g) { g = global.document.createElementNS(NS, "g"); g.setAttribute("class", "sl-cam"); }
      if (g.parentNode !== c.svg || c.svg.lastChild !== g) c.svg.appendChild(g);
      while (g.firstChild) g.removeChild(g.firstChild);
      if (c.el) { if (st.mao) c.el.setAttribute("data-d2-mao", "1"); else c.el.removeAttribute("data-d2-mao"); }
      var dados = c.dados; if (!dados) return;
      var u1 = 1 / this._escala(id), sel = this.uids(), sm = {}, d = st.d && st.d.id === id ? st.d : null;
      sel.forEach(function (u) { sm[u] = 1; });
      function el(tag, at, pai) { var e = global.document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); (pai || g).appendChild(e); return e; }
      var refsDe = {}; try { var e0 = this._estado(); ((e0 && e0.instalacoes && e0.instalacoes.referencias) || []).forEach(function (r) { refsDe["edit:" + r.id] = r; }); } catch (eR0) {}
      function contorno(u, cls) {
        if (refsDe[u]) { var sR = ""; refsDe[u].pts.forEach(function (q, i) { sR += (i ? "L" : "M") + q.x + " " + q.z; }); el("path", { d: sR, "class": cls, "vector-effect": "non-scaling-stroke" }); }   /* linha de referência (RP) */
        cortesDe(dados).forEach(function (cc) {
          if (!cc || cc.u !== u || !cc.pts || cc.pts.length < 2) return;
          var s = ""; cc.pts.forEach(function (q, i) { s += (i ? "L" : "M") + q[0] + " " + q[1]; }); if (cc.fechado !== false && cc.pts.length > 2) s += "Z";
          el("path", { d: s, "class": cls, "vector-effect": "non-scaling-stroke" });
        });
        /* o realce é no próprio símbolo elétrico (28/12/2026) */
        var eh = dados.eleHit && dados.eleHit[u];
        if (eh) { var sE = ""; eh.segs.forEach(function (q) { sE += "M" + q[0] + " " + q[1] + "L" + q[2] + " " + q[3]; }); if (sE) el("path", { d: sE, "class": cls, "data-sl-simbolo": u, "vector-effect": "non-scaling-stroke" }); }
        var L = eh ? [] : (dados.linhas || []), U = dados.linhasUd || [];
        for (var k = 0; k < L.length && k < U.length; k++) if (U[k] && U[k].u === u) el("line", { x1: L[k][0], y1: L[k][1], x2: L[k][2], y2: L[k][3], "class": cls, "vector-effect": "non-scaling-stroke" });
        /* ACIMA DO CORTE: o realce da peça acima do plano é o contorno da projeção */
        (dados.acima || []).forEach(function (it) {
          if (!it || it.u !== u) return;
          var s2 = "";
          if (it.segs) it.segs.forEach(function (q) { s2 += "M" + q[0] + " " + q[1] + "L" + q[2] + " " + q[3]; });
          else if (it.pts && it.pts.length > 1) { it.pts.forEach(function (q, i) { s2 += (i ? "L" : "M") + q[0] + " " + q[1]; }); s2 += "Z"; }
          if (s2) el("path", { d: s2, "class": cls + " sl-acima", "vector-effect": "non-scaling-stroke" });
        });
      }
      if (st.hover && st.hoverId === id && !sm[st.hover] && !d) contorno(st.hover, "sl-hover");
      sel.forEach(function (u) { contorno(u, "sl-sel"); });
      /* alças: uma peça do editor selecionada, na planta, com o modelador */
      var prc = this._precisao(), R = Pr(), planta = this._ehPlanta(id);
      var eds = sel.filter(function (u) { return /^edit:/.test(u); });
      /* COTAS (14/10/2026): com uma ferramenta da vista armada (cota, texto, corte…) as alças saem — elas ficavam
         POR CIMA das pontas e dos cantos da peça, justo onde a cota encaixa */
      if (planta && modelador() && prc && R && eds.length === 1 && sel.length === 1 && !(d && d.modo === "mover") && !this.ferramenta2d()) {
        var est = this._estado(), eid = eds[0].slice(5), cx = est && (est.caixas || []).filter(function (x) { return x.id === eid; })[0];
        (cx ? R.alcas(cx) : []).forEach(function (a) {
          var p = (d && d.modo === "alca" && d.alca && String(d.alca.k) === String(a.k) && d.dest) ? d.dest : a.p;
          el("circle", { cx: p.x, cy: p.z, r: 5 * u1, "class": "sl-alca", "data-sl-alca": String(a.k), "data-sl-id": eid, "vector-effect": "non-scaling-stroke" });
        });
        if (d && d.modo === "alca" && d.base && d.dest) el("line", { x1: d.base.x, y1: d.base.z, x2: d.dest.x, y2: d.dest.z, "class": "sl-fantasma", "vector-effect": "non-scaling-stroke" });
      }
      /* CORTE/ELEVAÇÃO (12/12/2026, js/bimcortealinharui.js): as setas do topo e da base da parede, a cota do arraste e a
         linha de referência do AL — o próprio módulo decide o que vale (AL armado, parede selecionada, modelador) */
      if (!planta && global.BimCorteAlinharUI && global.BimCorteAlinharUI.desenhar) {
        try { global.BimCorteAlinharUI.desenhar(id, el, u1, { sel: sel, d: d, ferr: this.ferramenta2d(), mod: modelador() }); } catch (eCA) {}
      }
      if (d && d.modo === "mover" && d.geoSel && d.dest) {
        var dx = d.dest.x - d.base.x, dz = d.dest.z - d.base.z;
        d.geoSel.segs.forEach(function (s) { if (s.k === "eixo") return; el("line", { x1: s.a.x + dx, y1: s.a.z + dz, x2: s.b.x + dx, y2: s.b.z + dz, "class": "sl-fantasma", "vector-effect": "non-scaling-stroke" }); });
        el("line", { x1: d.base.x, y1: d.base.z, x2: d.dest.x, y2: d.dest.z, "class": "sl-guia", "vector-effect": "non-scaling-stroke" });
      }
      /* VÍNCULOS: as que acompanham o arraste (parede = contorno; barra = a linha em planta) */
      if (d && (d.modo === "mover" || d.modo === "alca") && d.vinc && global.BimVinculosUI) {
        var VUd = global.BimVinculosUI, fora = d.modo === "mover" ? (d.sel || []) : [d.alca.id];
        VUd.linhas(d.vinc, fora).forEach(function (l) {
          var ss = l.k === "parede" ? VUd.contorno(l) : [[{ x: l.a[0], z: l.a[2] }, { x: l.b[0], z: l.b[2] }]];
          ss.forEach(function (s) { el("line", { x1: s[0].x, y1: s[0].z, x2: s[1].x, y2: s[1].z, "class": "sl-vinculo", "data-sl-vinculo": l.id, "vector-effect": "non-scaling-stroke" }); });
        });
      }
      if (d && d.modo === "janela" && d.j) {
        el("rect", { x: d.j.x0, y: d.j.y0, width: Math.max(d.j.x1 - d.j.x0, 1e-6), height: Math.max(d.j.y1 - d.j.y0, 1e-6),
                     "class": "sl-janela sl-janela-" + d.j.modo, "data-sl-janela": d.j.modo, "vector-effect": "non-scaling-stroke" });
      }
    },
    /* estado para o e2e e o suporte (só leitura) */
    estado: function () { var d = st.d; return { mao: st.mao, arrasto: d ? { id: d.id, modo: d.modo, acao: d.acao, u: d.u, dest: d.dest || null, base: d.base || null, janela: d.j || null, vinculos: d.vinc ? d.vinc.acompanharam.slice() : null } : null, hover: st.hover,
      tab: st.tab ? { i: st.tab.i, n: st.tab.lista.length, u: st.tab.lista[st.tab.i] } : null }; }
  };
  /* FLUIDEZ (rodada 4): TAB com o cursor parado sobre a vista 2D alterna entre as peças sob ele (a outra ferramenta que usa
     Tab — cota, ligação A → B, peça pronta — trata antes e marca o evento) */
  try {
    if (global.document && global.document.addEventListener) global.document.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      var t = e.target, tag = t && t.tagName ? String(t.tagName).toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
      if (!st.ult) return;
      var c = BimSelecao._cache(st.ult.id); if (!c || !c.el || !c.el.matches) return;
      var sobre = false; try { sobre = c.el.matches(":hover"); } catch (eH) { sobre = false; }
      if (!sobre) return;
      if (BimSelecao.alternar()) { e.preventDefault(); e.stopPropagation(); }
    });
  } catch (eK) {}

  global.BimSelecao = BimSelecao;
  if (typeof module !== "undefined" && module.exports) module.exports = BimSelecao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
