/* =====================================================================
 * hidcadtubo.js — TUBO A PARTIR DAS LINHAS DO DWG (motor puro, ES5, Node-testável; 01/12/2026, noite do fluxo à mão, frente F6). Global: HidCadTubo.
 *
 * POR QUE. Muito projeto chega com o hidráulico já desenhado em 2D no DWG (camadas "HID-AF", "ESGOTO"…). Refazer cada tubo clicando ponto a ponto é o
 * trabalho que o "tubo pelas linhas" dos plugins de MEP tira das costas do projetista. Aqui as linhas do vínculo CAD (js/bim2dui.js cadGeometria, em
 * coordenadas da PLANTA: X = x do 3D, Y = z do 3D) viram trechos ligados no modelo.
 *
 * O QUE O MOTOR FAZ (sem tela, sem estado: recebe o estado do editor { instalacoes, familias } e as linhas, devolve ops):
 *   camadas(segs)               [{ nome, n, comprimento }] — o que há para escolher
 *   preparar(segs, o)           o grafo limpo: junta pontas a ≤ 2 cm, liga ponta em meio de linha (T), descarta o que é menor que 5 cm, endireita ângulo
 *                               a ≤ 3° de 45°/90° (o que não chega lá NÃO vira tubo — sem inventar), tira os trechos colineares (nenhuma luva a mais)
 *   criar(estado, segs, o)      { ok, ops, avisos, naoVirou, previa, resumo, ... } — as ops (um trecho por aresta, nó comum ⇒ a rede deduz joelho/tê)
 *                               vão num LOTE só (um Ctrl+Z desfaz). Esgoto/pluvial: escoa para a SAÍDA escolhida com a declividade do DN (nunca abaixo da
 *                               BimInst.declMinDn); água: tudo na altura de trabalho.
 *
 * REGRAS (não se quebram): nenhuma conexão a mais (confere a rede do desenho novo e avisa se a conta não fecha); esgoto nunca sobe contra o escoamento;
 * só 45° e 90°; o que não virou tubo é DITO (naoVirou). Nenhum valor de norma aqui: a declividade vem do biminst/HidNormas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok o biminst grava x e z com 4 casas (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }       // hid:ok e a cota com 6
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
  function m2(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }              // hid:ok m com 2 casas
  function pct(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }             // hid:ok % com 2 casas
  function maiusc(s) { return String(s == null ? "" : s).toUpperCase(); }

  /* GEOMETRIA DE DESENHO (não é norma) */
  var JUNTA = 0.02;           // hid:ok pontas a até 2 cm são o mesmo nó
  var MIN_SEG = 0.05;         // hid:ok segmento menor que 5 cm não vira tubo
  var TOL_ANG = 3;            // hid:ok graus: até 3° de um múltiplo de 45° é endireitado; mais que isso não vira tubo
  var PASSO_ANG = 45;         // hid:ok os ângulos aceitos são 45° e 90°
  var TOL_ANEL = 1;           // hid:ok graus: o trecho que fecha um anel só fica se já cai a menos de 1° do ângulo aceito
  var TOL_ANEL_COMP = 0.03;   // hid:ok m: e com o comprimento a menos de 3 cm do desenhado
  var RAIO_SAIDA = 1.0;       // hid:ok m: o ponto de saída clicado a mais que isso da ponta mais perto é avisado
  var DESLOC_AVISO = 0.10;    // hid:ok m: o nó que o endireitamento levou a mais de 10 cm do desenho é avisado
  var COS_COLINEAR = 0.9999;  // hid:ok dois trechos de um nó são "em linha" quando o ângulo entre eles é menor que ~0,8°
  var EPS = 1e-9;             // hid:ok tolerância numérica de comparação
  var FORA = { eletrica: 1, ar: 1, frigorigeno: 1, bandeja: 1 };   // sistemas que não são hidrossanitários

  function recusa(motivo, extra) { var r = { ok: false, motivo: motivo, erro: motivo, mensagem: motivo, ops: [], avisos: [], naoVirou: [], previa: [], ids: [], apagados: [] }; if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; }); return r; }

  /* ---------------------------------------------------------------- as camadas do desenho */
  function camadas(segs) {
    var m = {}, ordem = [];
    arr(segs).forEach(function (s) {
      var k = String(s && s.layer != null && s.layer !== "" ? s.layer : "(sem camada)");
      if (!m[k]) { m[k] = { nome: k, n: 0, comprimento: 0 }; ordem.push(k); }
      var dx = num(s.x2, 0) - num(s.x1, 0), dy = num(s.y2, 0) - num(s.y1, 0);
      m[k].n++; m[k].comprimento += Math.sqrt(dx * dx + dy * dy);
    });
    return ordem.map(function (k) { m[k].comprimento = Math.round(m[k].comprimento * 100) / 100; return m[k]; })   // hid:ok 2 casas
      .sort(function (a, b) { return b.comprimento - a.comprimento; });
  }

  /* ---------------------------------------------------------------- o grafo */
  /* agrupa os pontos a ≤ tol (grade + união): devolve { id: [índice do nó de cada ponto], nos: [{x,y}] } */
  function agrupar(pts, tol) {
    var pai = pts.map(function (p, i) { return i; }), mapa = {};
    function raiz(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    pts.forEach(function (p, i) {
      var cx = Math.floor(p.x / tol), cy = Math.floor(p.y / tol), dx, dy;
      for (dx = -1; dx <= 1; dx++) for (dy = -1; dy <= 1; dy++) {
        arr(mapa[(cx + dx) + "," + (cy + dy)]).forEach(function (j) {
          var ex = pts[j].x - p.x, ey = pts[j].y - p.y;
          if (ex * ex + ey * ey <= tol * tol) { var a = raiz(i), b = raiz(j); if (a !== b) pai[a] = b; }
        });
      }
      var k = cx + "," + cy; (mapa[k] = mapa[k] || []).push(i);
    });
    var ids = [], nos = [], mapaRaiz = {}, soma = [];
    pts.forEach(function (p, i) {
      var r = raiz(i); if (mapaRaiz[r] == null) { mapaRaiz[r] = nos.length; nos.push({ x: 0, y: 0 }); soma.push(0); }
      var k = mapaRaiz[r]; ids.push(k); nos[k].x += p.x; nos[k].y += p.y; soma[k]++;
    });
    nos.forEach(function (n, k) { n.x /= soma[k]; n.y /= soma[k]; });
    return { id: ids, nos: nos };
  }
  function dist(a, b) { var x = a.x - b.x, y = a.y - b.y; return Math.sqrt(x * x + y * y); }
  function limpar(v) { return Math.abs(v) < 1e-12 ? 0 : v; }   // hid:ok zero numérico
  function paraGraus(rad) { return rad * 180 / Math.PI; }       // hid:ok rad → graus
  function paraRad(g) { return g * Math.PI / 180; }              // hid:ok graus → rad

  /* as linhas que entram: filtra por camada, tira curvas e blocos, descarta o inválido */
  function filtrar(segs, o) {
    var set = null, out = [], curvas = 0;
    if (arr(o.camadas).length) { set = {}; o.camadas.forEach(function (c) { set[maiusc(c)] = 1; }); }
    arr(segs).forEach(function (s, i) {
      if (!s || !isFinite(num(s.x1, NaN)) || !isFinite(num(s.y1, NaN)) || !isFinite(num(s.x2, NaN)) || !isFinite(num(s.y2, NaN))) return;
      if (set && !set[maiusc(s.layer != null && s.layer !== "" ? s.layer : "(sem camada)")]) return;
      if (s.curva || s.bloco) { curvas++; return; }
      out.push({ x1: +s.x1, y1: +s.y1, x2: +s.x2, y2: +s.y2, layer: s.layer, i: i });
    });
    return { segs: out, curvas: curvas };
  }

  /* monta o grafo de uma lista de linhas. → { nos, arestas: [{a,b,L}], naoVirou, avisos } (ainda com os ângulos do desenho) */
  function montar(segs, o) {
    var naoVirou = [], avisos = [];
    var f = filtrar(segs, o);
    if (f.curvas) avisos.push(f.curvas + " linha" + (f.curvas > 1 ? "s" : "") + " de curva ou de bloco do desenho não " + (f.curvas > 1 ? "entram" : "entra") + " (só linha reta vira tubo).");
    var pts = []; f.segs.forEach(function (s) { pts.push({ x: s.x1, y: s.y1 }); pts.push({ x: s.x2, y: s.y2 }); });
    var G = agrupar(pts, JUNTA), nos = G.nos, arestas = [];
    f.segs.forEach(function (s, k) {
      var a = G.id[2 * k], b = G.id[2 * k + 1];
      if (a === b) { naoVirou.push({ motivo: "curto", texto: "linha menor que " + cm(JUNTA) + " cm (as duas pontas são o mesmo ponto)", a: { x: s.x1, y: s.y1 }, b: { x: s.x2, y: s.y2 } }); return; }
      arestas.push({ a: a, b: b });
    });
    /* PONTA EM MEIO DE LINHA (T): o nó que cai a ≤ 2 cm do corpo de outra linha parte a linha nele — o tê nasce do nó comum */
    var novas = [];
    arestas.forEach(function (e) {
      var A = nos[e.a], B = nos[e.b], L = dist(A, B), ux = (B.x - A.x) / L, uy = (B.y - A.y) / L, sobre = [];
      nos.forEach(function (n, k) {
        if (k === e.a || k === e.b) return;
        if (n.x < Math.min(A.x, B.x) - JUNTA || n.x > Math.max(A.x, B.x) + JUNTA || n.y < Math.min(A.y, B.y) - JUNTA || n.y > Math.max(A.y, B.y) + JUNTA) return;
        var t = (n.x - A.x) * ux + (n.y - A.y) * uy, d = Math.abs(-(n.x - A.x) * uy + (n.y - A.y) * ux);
        if (d <= JUNTA && t > JUNTA && t < L - JUNTA) sobre.push({ k: k, t: t });
      });
      if (!sobre.length) { novas.push(e); return; }
      sobre.sort(function (p, q) { return p.t - q.t; });
      var ant = e.a; sobre.forEach(function (p) { novas.push({ a: ant, b: p.k }); ant = p.k; }); novas.push({ a: ant, b: e.b });
    });
    arestas = [];
    var v2 = {};   // a mesma linha desenhada duas vezes (ou partida nos mesmos nós) vira UM trecho
    novas.forEach(function (e) {
      var ch = Math.min(e.a, e.b) + "-" + Math.max(e.a, e.b); if (v2[ch]) return; v2[ch] = 1;
      e.L = dist(nos[e.a], nos[e.b]);
      if (e.L < MIN_SEG) { naoVirou.push({ motivo: "curto", texto: "linha de " + cm(e.L) + " cm (menor que " + cm(MIN_SEG) + " cm)", a: { x: nos[e.a].x, y: nos[e.a].y }, b: { x: nos[e.b].x, y: nos[e.b].y } }); return; }
      arestas.push(e);
    });
    return { nos: nos, arestas: arestas, naoVirou: naoVirou, avisos: avisos };
  }

  /* o ângulo de a → b em graus (0 = +X da planta) */
  function anguloDe(A, B) { return paraGraus(Math.atan2(B.y - A.y, B.x - A.x)); }
  function normGraus(g) { g = g % 180; if (g < 0) g += 180; return g; }   // hid:ok o ângulo de uma linha (sem sentido) fica entre 0 e 180

  /* endireita: cada aresta ganha dir (unitário, de a para b) — as que ficam a mais de 3° de 45°/90° saem e viram "naoVirou" */
  function endireitar(G, o) {
    var eixo = num(o.eixo, 0), ficam = [];
    G.arestas.forEach(function (e) {
      var th = anguloDe(G.nos[e.a], G.nos[e.b]), rel = th - eixo, k = Math.round(rel / PASSO_ANG), err = Math.abs(rel - k * PASSO_ANG);
      if (err > TOL_ANG + EPS) {
        G.naoVirou.push({ motivo: "angulo", texto: "linha a " + pct(normGraus(th - eixo)) + "° (só 45° e 90° viram tubo; a mais próxima fica a " + pct(err) + "° dela)", a: { x: G.nos[e.a].x, y: G.nos[e.a].y }, b: { x: G.nos[e.b].x, y: G.nos[e.b].y }, angulo: normGraus(th - eixo) });
        return;
      }
      var g = paraRad(eixo + k * PASSO_ANG);
      e.dir = { x: limpar(Math.cos(g)), y: limpar(Math.sin(g)) }; e.corrigiu = err; ficam.push(e);
    });
    G.arestas = ficam;
  }

  function adjacencia(G) {
    var adj = G.nos.map(function () { return []; });
    G.arestas.forEach(function (e, i) { adj[e.a].push(i); adj[e.b].push(i); });
    return adj;
  }
  function outroNo(e, n) { return e.a === n ? e.b : e.a; }

  /* os componentes (listas de nós com aresta) */
  function componentes(G) {
    var adj = adjacencia(G), visto = {}, out = [];
    G.nos.forEach(function (n, k) {
      if (visto[k] || !adj[k].length) return;
      var pilha = [k], comp = []; visto[k] = 1;
      while (pilha.length) { var u = pilha.pop(); comp.push(u); adj[u].forEach(function (i) { var w = outroNo(G.arestas[i], u); if (!visto[w]) { visto[w] = 1; pilha.push(w); } }); }
      out.push(comp);
    });
    return out;
  }

  /* o nó da saída de cada componente. saida = {x,y} da planta (clique); caixas = [{x,y}] */
  function escolherRaizes(G, comps, o, avisos) {
    var adj = adjacencia(G);
    var saida = o.saida && isFinite(num(o.saida.x, NaN)) && isFinite(num(o.saida.y != null ? o.saida.y : o.saida.z, NaN)) ? { x: +o.saida.x, y: +(o.saida.y != null ? o.saida.y : o.saida.z) } : null;
    var caixas = arr(o.caixas).map(function (c) { return { x: num(c.x, NaN), y: num(c.y != null ? c.y : c.z, NaN) }; }).filter(function (c) { return isFinite(c.x) && isFinite(c.y); });
    var raizes = [], noSaida = null, dm = Infinity;
    function pontas(comp) { var f = comp.filter(function (k) { return adj[k].length === 1; }); return f.length ? f : comp; }
    /* 1) o ponto que a pessoa clicou: o componente do nó mais perto dele escoa para a ponta mais perto do clique */
    if (saida) G.nos.forEach(function (n, k) { var d = dist(n, saida); if (adj[k].length && d < dm) { dm = d; noSaida = k; } });
    comps.forEach(function (comp) {
      var cand = pontas(comp), melhor = null, d0 = Infinity;
      if (saida && comp.indexOf(noSaida) >= 0) {
        cand.forEach(function (k) { var d = dist(G.nos[k], saida); if (d < d0) { d0 = d; melhor = k; } });
        if (d0 > RAIO_SAIDA) avisos.push("O ponto de saída ficou a " + m2(d0) + " m da ponta mais perto do desenho: usei essa ponta (" + m2(G.nos[melhor].x) + "; " + m2(G.nos[melhor].y) + ").");
        raizes.push(melhor); return;
      }
      /* 2) a ponta mais perto de uma caixa/ralo do projeto */
      cand.forEach(function (k) { caixas.forEach(function (c) { var d = dist(G.nos[k], c); if (d < d0) { d0 = d; melhor = k; } }); });
      raizes.push(melhor);
    });
    return { raizes: raizes };
  }

  /* coloca os nós: a raiz fica onde o desenho a pôs; cada vizinho = nó + comprimento × direção endireitada. O que fecha um anel só fica se já cai no lugar. */
  function colocar(G, comp, raiz, soArvore, naoVirou) {
    var adj = adjacencia(G), pos = {}, orig = {}, usadas = {}, pai = {}, fila = [raiz];
    comp.forEach(function (k) { orig[k] = { x: G.nos[k].x, y: G.nos[k].y }; });
    pos[raiz] = { x: orig[raiz].x, y: orig[raiz].y }; pai[raiz] = null;
    while (fila.length) {
      var u = fila.shift();
      adj[u].forEach(function (i) {
        var e = G.arestas[i]; if (usadas[i]) return;
        var w = outroNo(e, u); if (pos[w]) return;
        var s = e.a === u ? 1 : -1;
        pos[w] = { x: pos[u].x + s * e.dir.x * e.L, y: pos[u].y + s * e.dir.y * e.L };
        usadas[i] = 1; pai[w] = u; fila.push(w);
      });
    }
    var fora = [], desloc = 0;
    comp.forEach(function (k) { var d = dist(pos[k], orig[k]); if (d > desloc) desloc = d; });
    G.arestas.forEach(function (e, i) {
      if (comp.indexOf(e.a) < 0 || usadas[i]) return;
      var A = pos[e.a], B = pos[e.b], th = anguloDe(A, B), alvo = anguloDe({ x: 0, y: 0 }, e.dir), dif = Math.abs(((th - alvo + 540) % 360) - 180);   // hid:ok volta de 360°
      var okA = !soArvore && dist(A, B) > 0 && dif <= TOL_ANEL && Math.abs(dist(A, B) - e.L) <= TOL_ANEL_COMP;
      if (okA) { usadas[i] = 1; return; }
      e.solta = true;
      naoVirou.push({ motivo: "anel", texto: soArvore ? "o esgoto não faz anel: este trecho fecharia uma volta (a rede de esgoto é uma árvore que escoa para a saída)" : "este trecho fecharia um anel e, endireitado a 45°/90°, não cai no ponto do desenho (diferença de " + cm(Math.abs(dist(A, B) - e.L)) + " cm no comprimento)", a: { x: A.x, y: A.y }, b: { x: B.x, y: B.y } });
    });
    comp.forEach(function (k) { G.nos[k].x = pos[k].x; G.nos[k].y = pos[k].y; });
    G.arestas = G.arestas.filter(function (e) { return !e.solta; });
    return { desloc: desloc, pai: pai };
  }

  /* junta os trechos colineares (nó de grau 2 em linha): nenhuma luva a mais. `guardar` = nós que não somem (a saída) */
  function fundirColineares(G, guardar) {
    var mudou = true, rod = 0;
    while (mudou && rod++ < 100000) {   // hid:ok laço de segurança
      mudou = false;
      var adj = adjacencia(G);
      for (var k = 0; k < G.nos.length; k++) {
        if (adj[k].length !== 2 || guardar[k]) continue;
        var e1 = G.arestas[adj[k][0]], e2 = G.arestas[adj[k][1]], a = outroNo(e1, k), b = outroNo(e2, k);
        var v1 = { x: G.nos[a].x - G.nos[k].x, y: G.nos[a].y - G.nos[k].y }, v2 = { x: G.nos[b].x - G.nos[k].x, y: G.nos[b].y - G.nos[k].y };
        var l1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y), l2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);
        if ((v1.x * v2.x + v1.y * v2.y) / (l1 * l2) > -COS_COLINEAR) continue;
        if (a === b) continue;
        var ja = G.arestas.some(function (e, i) { return i !== adj[k][0] && i !== adj[k][1] && ((e.a === a && e.b === b) || (e.a === b && e.b === a)); });
        if (ja) continue;
        var nova = { a: a, b: b, L: l1 + l2 }; nova.dir = { x: (G.nos[b].x - G.nos[a].x) / nova.L, y: (G.nos[b].y - G.nos[a].y) / nova.L };
        var fora = {}; fora[adj[k][0]] = 1; fora[adj[k][1]] = 1;
        G.arestas = G.arestas.filter(function (e, i) { return !fora[i]; }); G.arestas.push(nova);
        mudou = true; break;
      }
    }
  }

  /* quantos pares de tubos se cruzam sem ponto comum (mesma cota na água: se atravessam) */
  function cruzamentos(G) {
    var n = 0, i, j;
    for (i = 0; i < G.arestas.length; i++) for (j = i + 1; j < G.arestas.length; j++) {
      var e = G.arestas[i], f = G.arestas[j];
      if (e.a === f.a || e.a === f.b || e.b === f.a || e.b === f.b) continue;
      var p = G.nos[e.a], q = G.nos[e.b], r = G.nos[f.a], s = G.nos[f.b];
      var d1x = q.x - p.x, d1y = q.y - p.y, d2x = s.x - r.x, d2y = s.y - r.y, den = d1x * d2y - d1y * d2x;
      if (Math.abs(den) < 1e-12) continue;   // hid:ok paralelos
      var t = ((r.x - p.x) * d2y - (r.y - p.y) * d2x) / den, u = ((r.x - p.x) * d1y - (r.y - p.y) * d1x) / den;
      if (t > 0 && t < 1 && u > 0 && u < 1) n++;
    }
    return n;
  }

  /* ---------------------------------------------------------------- CRIAR */
  function usadosDe(estado) {
    var u = {}, ins = (estado && estado.instalacoes) || {};
    arr(ins.trechos).forEach(function (t) { u[t.id] = 1; }); arr(ins.pecas).forEach(function (k) { u[k.id] = 1; }); arr(ins.acessorios).forEach(function (a) { u[a.id] = 1; });
    return u;
  }
  /* a rede de conexões de um conjunto de ops (só elas): quantas conexões e de que tipo */
  function redeDe(ops) {
    var B = BI(); if (!B) return null;
    try {
      var st = B.novoEstado(); for (var i = 0; i < ops.length; i++) if (!B.aplicarOp(st, ops[i])) return null;
      var f = B.fechar(st), R = B.rede({ instalacoes: { trechos: f.trechos, pecas: f.pecas, acessorios: f.acessorios || [] }, familias: [] }, null), tipos = {}, n = 0;
      arr(R.conexoes).forEach(function (c) { if (c.juntaDe != null) return; tipos[c.tipo] = (tipos[c.tipo] || 0) + 1; n++; });
      return { n: n, tipos: tipos, R: R };
    } catch (e) { return null; }
  }
  /* as caixas e ralos do projeto (para escolher a saída do esgoto sozinho): [{ x, y }] em coordenadas da planta */
  function caixasDoEstado(estado) {
    var ins = (estado && estado.instalacoes) || {}, out = [];
    arr(ins.pecas).forEach(function (k) { if (/caixa|ralo/.test(String(k.peca || "")) && isFinite(num(k.x, NaN)) && isFinite(num(k.z, NaN))) out.push({ x: +k.x, y: +k.z }); });
    arr(estado && estado.familias).forEach(function (f) { if (/caixa|ralo/i.test(String(f.famId || "")) && isFinite(num(f.x, NaN)) && isFinite(num(f.z, NaN))) out.push({ x: +f.x, y: +f.z }); });
    return out;
  }

  /* o = { sistema, dn, material, camadas: [nomes] (vazio = todas as linhas passadas), cota (m, absoluta: água = altura de trabalho; esgoto = cota do INÍCIO,
           a ponta mais longe da saída), declividade (%, esgoto: ao menos a mínima do DN), saida: {x,y} planta, caixas: [{x,y}], prefixo, eixo (graus), aplicacao } */
  function criar(estado, segs, o) {
    o = o || {}; var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var S = B.SISTEMAS[o.sistema]; if (!S || FORA[o.sistema]) return recusa("Escolha um sistema hidrossanitário (água, esgoto, ventilação, pluvial…).");
    var dn = num(o.dn, NaN); if (!(dn > 0)) return recusa("Informe o DN do tubo (maior que zero).");
    var avisos = [], mat = S.materiais.indexOf(o.material) >= 0 ? o.material : S.material;
    if (o.material && mat !== o.material) avisos.push("O material " + o.material + " não serve para " + S.nome.toLowerCase() + ": usei " + mat + ".");
    var M = B.MATERIAIS[mat]; if (M && M.dns && M.dns.length && M.dns.map(Number).indexOf(dn) < 0) avisos.push("O DN " + dn + " não está na lista comercial do material " + mat + " (a lista é " + M.dns.join(", ") + "): o tubo fica, com pendência na SINAPI.");
    var cota = num(o.cota, NaN); if (!isFinite(cota)) return recusa(S.gravidade ? "Informe a cota do início do esgoto." : "Informe a altura do tubo.");
    var lista = arr(segs); if (!lista.length) return recusa("Não há linhas do desenho para virar tubo. Vincule o DWG (Propriedades › Vínculos CAD) e escolha a camada do hidráulico.");

    var G = montar(lista, o);
    var naoVirou = G.naoVirou; avisos = avisos.concat(G.avisos);
    if (!G.arestas.length) return recusa("Nenhuma linha serve para tubo (todas são menores que " + cm(MIN_SEG) + " cm ou curvas).", { naoVirou: naoVirou, avisos: avisos });
    endireitar(G, o); G.naoVirou = naoVirou;
    if (!G.arestas.length) return recusa("Nenhuma linha está a menos de " + TOL_ANG + "° de 45° ou 90°: nada virou tubo (o desenho pode estar girado — informe o ângulo do eixo).", { naoVirou: naoVirou, avisos: avisos });

    var comps = componentes(G), grav = !!S.gravidade, raizes = [], semSaida = [];
    if (grav) {
      var cx = o.caixas != null ? o.caixas : caixasDoEstado(estado);
      var esc = escolherRaizes(G, comps, { saida: o.saida, caixas: cx }, avisos); raizes = esc.raizes;
      comps.forEach(function (comp, i) { if (raizes[i] == null) semSaida.push(comp); });
      if (semSaida.length === comps.length) return recusa("Esgoto precisa de uma saída: clique o ponto onde o esgoto sai (a caixa ou a ponta mais baixa) — o projeto não tem caixa ou ralo perto para eu escolher.", { naoVirou: naoVirou, avisos: avisos });
      if (semSaida.length) {
        semSaida.forEach(function (comp) { comp.forEach(function (k) { var adj = adjacencia(G); adj[k].forEach(function (i) { G.arestas[i].solta = true; }); }); });
        var nSolto = G.arestas.filter(function (e) { return e.solta; }).length;
        naoVirou.push({ motivo: "sem-saida", texto: nSolto + " trecho" + (nSolto > 1 ? "s" : "") + " de " + semSaida.length + " rede" + (semSaida.length > 1 ? "s" : "") + " separada" + (semSaida.length > 1 ? "s" : "") + " sem saída definida (escolha a saída de cada uma)", a: null, b: null });
        G.arestas = G.arestas.filter(function (e) { return !e.solta; });
      }
    } else {
      comps.forEach(function (comp) {
        var cen = { x: 0, y: 0 }; comp.forEach(function (k) { cen.x += G.nos[k].x; cen.y += G.nos[k].y; }); cen.x /= comp.length; cen.y /= comp.length;
        var m = comp[0], d0 = Infinity; comp.forEach(function (k) { var d = dist(G.nos[k], cen); if (d < d0) { d0 = d; m = k; } });
        raizes.push(m);
      });
    }
    /* coloca (endireita de verdade) cada componente que tem raiz */
    var deslocMax = 0, comps2 = componentes(G), raizDe = {};
    comps.forEach(function (comp, i) { if (raizes[i] != null) comp.forEach(function (k) { raizDe[k] = raizes[i]; }); });
    var guardar = {};
    comps2.forEach(function (comp) {
      var raiz = raizDe[comp[0]]; if (raiz == null) return;
      var r = colocar(G, comp, raiz, grav, naoVirou); if (r.desloc > deslocMax) deslocMax = r.desloc;
      if (grav) guardar[raiz] = true;
    });
    if (deslocMax > DESLOC_AVISO) avisos.push("Para endireitar a 45°/90° o desenho andou até " + cm(deslocMax) + " cm em algum ponto: confira a prévia.");
    fundirColineares(G, guardar);
    if (!G.arestas.length) return recusa("Nenhum trecho sobrou depois de endireitar.", { naoVirou: naoVirou, avisos: avisos });

    /* as alturas */
    var yDe = {}, flux = {};   // flux[i] = true quando p1→p2 é o sentido do desenho (a→b); false = invertido
    var decl = 0, queda = 0;
    if (grav) {
      var imin = num(B.declMinDn(o.sistema, dn), 0), ped = num(o.declividade, NaN);
      decl = isFinite(ped) ? ped : imin;
      if (decl < imin - EPS) { avisos.push("A declividade pedida (" + pct(decl) + " %) está abaixo da mínima do DN " + dn + " (" + pct(imin) + " %): usei a mínima."); decl = imin; }
      var adj2 = adjacencia(G), maxD = 0, dd = {}, fila = [], visitado = {};
      comps2.forEach(function (comp) { var rz = raizDe[comp[0]]; if (rz == null) return; dd[rz] = 0; visitado[rz] = true; fila.push(rz); });
      while (fila.length) {
        var u = fila.shift();
        adj2[u].forEach(function (i) { var e = G.arestas[i], w = outroNo(e, u); if (visitado[w]) return; visitado[w] = true; dd[w] = dd[u] + dist(G.nos[u], G.nos[w]); if (dd[w] > maxD) maxD = dd[w]; fila.push(w); });
      }
      /* a ponta mais longe da saída fica na cota do início; as outras descem a partir da saída com a mesma declividade (nenhuma abaixo da mínima, nenhuma acima do início) */
      queda = decl / 100 * maxD;   // hid:ok % → fração
      var yRaiz = cota - queda;
      Object.keys(dd).forEach(function (k) { yDe[k] = r6(yRaiz + decl / 100 * dd[k]); });   // hid:ok % → fração
    } else {
      G.nos.forEach(function (n, k) { yDe[k] = r6(cota); });
    }

    var usados = usadosDe(estado), pref = o.prefixo || "cad", ops = [], previa = [], ids = [], comprimento = 0;
    /* BimInst.idLivre: nenhum id de trecho, de etiqueta, de nome de prumada ou de sistema (nem o do histórico de ops, quando o.ops vem) */
    function novoId() {
      var B = BI();
      if (B && B.idLivre) return B.idLivre(estado, pref, { sufixo: "", usados: usados, ops: o.ops });
      var n = 0; do { n++; } while (usados[pref + n]); usados[pref + n] = 1; return pref + n;
    }
    var nosUsados = {};
    G.arestas.forEach(function (e) {
      var a = e.a, b = e.b;
      if (grav) { if (yDe[a] == null || yDe[b] == null) return; if (yDe[a] < yDe[b]) { var t = a; a = b; b = t; } }   // p1 = montante (o esgoto escoa de p1 para p2)
      var id = novoId(), op = { op: "trecho", id: id, sistema: o.sistema, material: mat, dn: dn,
        p1: { x: r4(G.nos[a].x), y: yDe[a], z: r4(G.nos[a].y) }, p2: { x: r4(G.nos[b].x), y: yDe[b], z: r4(G.nos[b].y) } };
      if (o.aplicacao) op.aplicacao = o.aplicacao;
      ops.push(op); ids.push(id); comprimento += e.L; nosUsados[e.a] = (nosUsados[e.a] || 0) + 1; nosUsados[e.b] = (nosUsados[e.b] || 0) + 1;
      previa.push({ a: { x: op.p1.x, y: op.p1.z }, b: { x: op.p2.x, y: op.p2.z }, id: id });
    });
    if (!ops.length) return recusa("Nenhum trecho sobrou para criar.", { naoVirou: naoVirou, avisos: avisos });

    /* a conta de conexões: um nó de grau 2 ou mais = uma conexão, e só */
    var esperado = 0; Object.keys(nosUsados).forEach(function (k) { if (nosUsados[k] >= 2) esperado++; });
    var rd = redeDe(ops), cruz = grav ? 0 : cruzamentos(G);
    if (rd && rd.n !== esperado) avisos.push("A rede deduziu " + rd.n + " conexão(ões) e o desenho tem " + esperado + " nó(s) de ligação: confira os cantos na prévia.");
    if (cruz) avisos.push(cruz + " cruzamento" + (cruz > 1 ? "s" : "") + " de tubos sem ponto comum (ficam na mesma altura e se atravessam): confira — onde é só passagem, mude a altura de um deles depois.");
    if (grav && queda > 0) avisos.push("Do início à saída o esgoto desce " + m2(queda) + " m (" + pct(decl) + " %): confira se a saída fica na cota do coletor.");
    var fora = naoVirou.length;
    if (fora) avisos.push(fora + " linha" + (fora > 1 ? "s" : "") + " do desenho não " + (fora > 1 ? "viraram" : "virou") + " tubo (veja a lista).");

    var msg = ops.length + (ops.length > 1 ? " tubos" : " tubo") + " (" + m2(comprimento) + " m) de " + S.nome.toLowerCase() + " DN " + dn + ", ligados pelos nós do desenho" + (rd ? " — " + rd.n + " conexão" + (rd.n === 1 ? "" : "ões") + " na rede" : "");
    return { ok: true, ops: ops, ids: ids, apagados: [], avisos: avisos, naoVirou: naoVirou, previa: previa, mensagem: msg, motivo: null,
      resumo: { trechos: ops.length, comprimento: Math.round(comprimento * 100) / 100, conexoes: rd ? rd.n : null, esperado: esperado, tipos: rd ? rd.tipos : null, declividade: grav ? decl : 0, queda: grav ? Math.round(queda * 1000) / 1000 : 0, cruzamentos: cruz, deslocMax: Math.round(deslocMax * 1000) / 1000 },   // hid:ok arredondamentos de exibição
      cota: cota, material: mat };
  }

  /* o que o clique numa linha escolhe: a polilinha inteira (as linhas ligadas da MESMA camada, ponta a ponta) em volta do ponto p ({x,y} da planta).
     → { camada, indices: [índices de segs], dist } | null  (tol em m: a distância máxima do clique à linha) */
  function polilinhaEm(segs, p, tol) {
    segs = arr(segs); tol = num(tol, 0.1); var melhor = -1, d0 = Infinity;   // hid:ok 10 cm de alcance do clique, a tela passa o dela
    segs.forEach(function (s, i) {
      if (s.curva) return;
      var dx = s.x2 - s.x1, dy = s.y2 - s.y1, L2 = dx * dx + dy * dy, t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - s.x1) * dx + (p.y - s.y1) * dy) / L2)) : 0;
      var d = dist({ x: s.x1 + t * dx, y: s.y1 + t * dy }, p); if (d < d0) { d0 = d; melhor = i; }
    });
    if (melhor < 0 || d0 > tol) return null;
    var cam = maiusc(segs[melhor].layer), mesmos = [];
    segs.forEach(function (s, i) { if (maiusc(s.layer) === cam && !s.curva) mesmos.push(i); });
    var pts = []; mesmos.forEach(function (i) { pts.push({ x: segs[i].x1, y: segs[i].y1 }); pts.push({ x: segs[i].x2, y: segs[i].y2 }); });
    var G = agrupar(pts, JUNTA), pai = mesmos.map(function (x, k) { return k; });
    function raiz(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    var porNo = {};
    mesmos.forEach(function (i, k) { [G.id[2 * k], G.id[2 * k + 1]].forEach(function (n) { if (porNo[n] != null) { var a = raiz(k), b = raiz(porNo[n]); if (a !== b) pai[a] = b; } else porNo[n] = k; }); });
    /* ponta de uma linha no CORPO de outra (T, o ramal que acaba no meio do tronco): são da mesma polilinha */
    mesmos.forEach(function (i, k) {
      [[segs[i].x1, segs[i].y1], [segs[i].x2, segs[i].y2]].forEach(function (q) {
        mesmos.forEach(function (j, m) {
          if (m === k) return;
          var s = segs[j], dx = s.x2 - s.x1, dy = s.y2 - s.y1, L2 = dx * dx + dy * dy; if (!(L2 > 0)) return;
          var t = ((q[0] - s.x1) * dx + (q[1] - s.y1) * dy) / L2; if (t < 0 || t > 1) return;
          if (dist({ x: s.x1 + t * dx, y: s.y1 + t * dy }, { x: q[0], y: q[1] }) <= JUNTA) { var a = raiz(k), b = raiz(m); if (a !== b) pai[a] = b; }
        });
      });
    });
    var alvo = raiz(mesmos.indexOf(melhor)), indices = [];
    mesmos.forEach(function (i, k) { if (raiz(k) === alvo) indices.push(i); });
    return { camada: segs[melhor].layer, indices: indices, dist: d0 };
  }

  var HidCadTubo = {
    VERSAO: 1, camadas: camadas, criar: criar, caixasDoEstado: caixasDoEstado, polilinhaEm: polilinhaEm,
    JUNTA: JUNTA, MIN_SEG: MIN_SEG, TOL_ANG: TOL_ANG,
    _int: { montar: montar, endireitar: endireitar, componentes: componentes, fundirColineares: fundirColineares, redeDe: redeDe, agrupar: agrupar, filtrar: filtrar }
  };
  global.HidCadTubo = HidCadTubo;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCadTubo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
