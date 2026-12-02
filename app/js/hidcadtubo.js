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

    /* LIGAR NO QUE JÁ EXISTE (rodada 2 do Hidro): a ponta do desenho que cai na ponta (ou no meio) de um tubo do MESMO sistema liga nele — mesmo lote, nenhuma conexão a mais */
    var liga = null;
    if (o.ligar !== false && HE() && HE()._int) {
      var Wc = null; try { Wc = HE()._int.estadoCom(estado, ops); } catch (eW) { Wc = null; }
      if (Wc) { try { liga = ligarPontas(Wc, ids, { avaliarFam: o.avaliarFam, ops: o.ops, tol: o.tolLiga, soExistentes: true }); } catch (eL) { liga = null; avisos.push("A ligação aos tubos que já existem não rodou (" + (eL && eL.message ? eL.message : eL) + "): os tubos novos ficam soltos."); } }
      if (liga && liga.ok) {
        var extras = [];
        liga.ops.forEach(function (p) {
          var k = -1; if (p.op === "trecho" && ids.indexOf(p.id) >= 0) ops.forEach(function (q, i) { if (q.op === "trecho" && q.id === p.id) k = i; });
          if (k >= 0) { ops[k].p1 = { x: p.p1.x, y: p.p1.y, z: p.p1.z }; ops[k].p2 = { x: p.p2.x, y: p.p2.y, z: p.p2.z }; } else extras.push(p);
        });
        ops = ops.concat(extras); avisos = avisos.concat(liga.avisos);
        ops.forEach(function (q) { if (q.op !== "trecho") return; previa.forEach(function (pv) { if (pv.id === q.id) { pv.a = { x: q.p1.x, y: q.p1.z }; pv.b = { x: q.p2.x, y: q.p2.z }; } }); });
      }
    }
    var msg = ids.length + (ids.length > 1 ? " tubos" : " tubo") + " (" + m2(comprimento) + " m) de " + S.nome.toLowerCase() + " DN " + dn + ", ligados pelos nós do desenho" + (rd ? " — " + rd.n + (rd.n === 1 ? " conexão" : " conexões") + " na rede" : "") + (liga && liga.ligados.length ? ". " + liga.mensagem : "");
    return { ok: true, ops: ops, ids: ids, apagados: [], avisos: avisos, naoVirou: naoVirou, previa: previa, mensagem: msg, motivo: null,
      resumo: { trechos: ids.length, comprimento: Math.round(comprimento * 100) / 100, conexoes: rd ? rd.n + (liga && liga.ok ? liga.ligados.filter(function (l) { return l.conexao !== "emenda sem luva"; }).length : 0) : null, esperado: esperado, tipos: rd ? rd.tipos : null, declividade: grav ? decl : 0, queda: grav ? Math.round(queda * 1000) / 1000 : 0, cruzamentos: cruz, deslocMax: Math.round(deslocMax * 1000) / 1000, ligacoes: liga ? liga.ligados.length : 0 },   // hid:ok arredondamentos de exibição
      cota: cota, material: mat, liga: liga && liga.ok ? { ligados: liga.ligados, recusados: liga.recusados, alterados: liga.alterados } : null };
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

  /* ===================================================================== LIGAR AS PONTAS (02/12/2026, rodada 2 do Hidro, frente 2)
   * A ideia vem dos plugins "Create pipes from CAD lines": o tubo criado a partir da linha NÃO fica solto ao lado do tubo que já existe — a ponta que cai na
   * ponta de um tubo do MESMO sistema liga nela; a que cai no meio divide o existente (sem luva: HidEditar.dividir) e o encontro vira tê/junção.
   *
   *   ligarPontas(estado, idsNovos, opts)   estado = { instalacoes, familias } JÁ com os tubos novos (ids em idsNovos); devolve
   *     { ok, ops, ligados:[{ tipo:"ponta"|"meio", novo, lado, alvo, ponto, conexao, deslocou, dy }], recusados:[{ novo, lado, alvo, motivo }], avisos, ids, alterados, estado, mensagem }
   *     ops = o que ACRESCENTAR (trecho do tubo novo com a posição acertada, o tubo existente dividido, marcas de "partido"); vão no MESMO lote do criar (um Ctrl+Z).
   *     opts = { avaliarFam, ops (histórico: id de tubo apagado não volta), tol (m, planta; padrão TOL_LIGA), soExistentes (não liga novo com novo) }
   *
   * COMO. O componente do tubo novo (as linhas ligadas entre si) ANDA INTEIRO — translação rígida até a ponta cair em cima do alvo: os ângulos de 45°/90° e os
   * comprimentos não mudam (mexer só na ponta entortaria o tubo). Água: só liga na mesma altura (a diferença cabe em TOL_COTA_AGUA); o esgoto acompanha a cota do
   * existente (a "cota do início" pedida é um chute; o escoamento é o que manda). Cada encontro é CONFERIDO pela rede (BimInst.rede): nenhuma conexão a mais; no meio, a
   * conexão deduzida tem de ser o tê (água) ou a junção de 45° a favor do fluxo (esgoto). O que não passa NÃO liga e o motivo vai para `recusados`/`avisos`.
   * REGRAS (esgoto): nunca sobe; o novo só entra no MEIO do existente por jusante (nunca sai dele); o diâmetro não diminui a jusante; só 45° (junção). */
  var TOL_LIGA = 0.05;         // hid:ok 5 cm em planta: a ponta do desenho que cai a até isso do tubo existente é puxada para ele (o criar só junta novo com novo a 2 cm)
  var TOL_COTA_AGUA = 0.03;    // hid:ok 3 cm: a água só liga na mesma altura (ou compatível); mais que isso pede uma subida e não é encontro
  var ANG_JUNCAO = [35, 55];   // hid:ok junção a 45° ± 10° a favor do escoamento (a mesma janela do HidEditar.estender)
  var ANG_TE_MIN = 80;         // hid:ok tê da água a 90° ± 10°
  var FOLGA_ESG = 0.05;        // hid:ok 5 cm: o esgoto novo desce até a queda do PRÓPRIO ramal + esta folga para encaixar e nunca sobe mais que ela (revisão R2, achado 1: o ramal do 2º pavimento descia 3 m até o coletor do térreo)
  var MARGEM_JANELA = 0.5;     // hid:ok 50 cm em volta do encontro: a conta de conexões olha só os tubos desta janela (o encontro é local; montar a rede do projeto inteiro por ponta era o gargalo)
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function hzd(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  function distSeg3(p, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz;
    if (L2 < 1e-12) return d3(p, a);   // hid:ok segmento degenerado (zero numérico)
    var t = ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2; t = Math.max(0, Math.min(1, t));
    return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t });
  }
  /* a projeção do ponto P no corpo (em planta) do tubo a→b: { t (0–1), d (distância em planta), x, y, z (o ponto no eixo), L (comprimento em planta) } | null se vertical */
  function projPlanta(P, a, b) {
    var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz; if (L2 < 1e-6) return null;   // hid:ok tubo vertical (< 1 mm em planta)
    var t = ((P.x - a.x) * dx + (P.z - a.z) * dz) / L2, tc = Math.max(0, Math.min(1, t)), qx = a.x + dx * tc, qz = a.z + dz * tc;
    return { t: t, d: Math.sqrt((P.x - qx) * (P.x - qx) + (P.z - qz) * (P.z - qz)), x: qx, y: a.y + (b.y - a.y) * tc, z: qz, L: Math.sqrt(L2) };
  }
  function trechosDe(estado) { return arr(estado && estado.instalacoes && estado.instalacoes.trechos); }
  function porIdDe(estado) { var m = {}; trechosDe(estado).forEach(function (t) { m[String(t.id)] = t; }); return m; }
  function ladoOutro(l) { return l === "p1" ? "p2" : "p1"; }
  function nomeSis(B, s) { return (B.SISTEMAS[s] && B.SISTEMAS[s].nome ? B.SISTEMAS[s].nome : String(s)).toLowerCase(); }
  /* o papel da ponta de um tubo de gravidade: "mont" (a ponta alta: o esgoto sai por ela) | "jus" (a baixa: chega) | null (sem declividade) */
  function papelPonta(t, lado) { var dy = t[lado].y - t[ladoOutro(lado)].y; return dy > 1e-6 ? "mont" : (dy < -1e-6 ? "jus" : null); }   // hid:ok micrômetro

  /* o que encosta no ponto P (tubos fora de `excluir`, ponto de aparelho, peça com cubo, ponta de registro) */
  function tocando(B, W, P, excluir, cons) {
    var out = [], tol = B.TOL, hubs = arr(W.instalacoes && W.instalacoes.pecas);
    trechosDe(W).forEach(function (x) { if (excluir[String(x.id)]) return; if (d3(x.p1, P) <= tol || d3(x.p2, P) <= tol || distSeg3(P, x.p1, x.p2) <= tol) out.push(String(x.id)); });
    arr(cons).forEach(function (c) { if (d3(c, P) <= B.TOL_CONECTOR) out.push("conector"); });
    hubs.forEach(function (k) { var h = k.hub; if (h && hzd(P, h) <= h.r + tol && P.y <= h.yTop + tol && P.y >= h.yBot - tol) out.push("peca:" + k.id); });
    arr(W.instalacoes && W.instalacoes.acessorios).forEach(function (a) { if ((a.a && d3(a.a, P) <= tol) || (a.b && d3(a.b, P) <= tol)) out.push("acessorio:" + a.id); });
    return out;
  }
  /* os componentes dos tubos novos: id → número do componente (tubos que se tocam pelas pontas ou por ponta no corpo) */
  function componentesNovos(B, W, ids) {
    var por = porIdDe(W), lista = ids.filter(function (id) { return por[id]; }), pai = {};
    lista.forEach(function (id) { pai[id] = id; });
    function raiz(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    for (var i = 0; i < lista.length; i++) for (var j = i + 1; j < lista.length; j++) {
      var a = por[lista[i]], b = por[lista[j]], liga = false;
      [a.p1, a.p2].forEach(function (p) { if (distSeg3(p, b.p1, b.p2) <= B.TOL) liga = true; });
      [b.p1, b.p2].forEach(function (p) { if (distSeg3(p, a.p1, a.p2) <= B.TOL) liga = true; });
      if (liga) { var ra = raiz(lista[i]), rb = raiz(lista[j]); if (ra !== rb) pai[ra] = rb; }
    }
    var comp = {}; lista.forEach(function (id) { comp[id] = raiz(id); });
    return comp;
  }
  function motivoRecusa(r, extra) { var o = { ok: false, motivo: r }; if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return o; }

  function ehVertical(x) { return hzd(x.p1, x.p2) < 1e-3; }   // hid:ok menos de 1 mm em planta = tubo vertical
  /* a diferença de cota que o encontro aceita. Água: até 3 cm. Esgoto: desce até a queda do próprio componente + 5 cm e NUNCA sobe mais que 5 cm.
     Componente já preso (a outra ponta num aparelho/caixa/tubo, ou o primeiro encontro já feito): só o encaixe de verdade (≤ TOL), sem andar. */
  function cotaCabe(lim, dy, dist3) {
    if (lim.fixa) return dist3 <= lim.B.TOL + 1e-9;   // hid:ok tolerância numérica de comparação
    if (lim.grav) return dy <= FOLGA_ESG + 1e-9 && dy >= -(lim.qC + FOLGA_ESG) - 1e-9;   // hid:ok tolerância numérica de comparação
    return Math.abs(dy) <= TOL_COTA_AGUA + 1e-9;   // hid:ok tolerância numérica de comparação
  }
  /* a queda (cota mais alta − mais baixa) do componente novo */
  function quedaDe(por, compIds) {
    var lo = Infinity, hi = -Infinity;
    compIds.forEach(function (id) { var q = por[id]; if (!q) return; [q.p1.y, q.p2.y].forEach(function (y) { if (y < lo) lo = y; if (y > hi) hi = y; }); });
    return hi >= lo ? hi - lo : 0;
  }
  /* o que as OUTRAS pontas do componente novo encostam (aparelho, caixa, tubo, peça): se encostam, o componente não pode andar */
  function pontasPresas(B, W, por, compIds, compSet, pp, cons) {
    var out = [];
    compIds.forEach(function (id) {
      var q = por[id]; if (!q) return;
      ["p1", "p2"].forEach(function (lx) {
        if (id === pp.id && lx === pp.lado) return;
        tocando(B, W, q[lx], compSet, cons).forEach(function (n) { if (out.indexOf(n) < 0) out.push(n); });
      });
    });
    return out;
  }
  /* a JANELA da conta de conexões: o encontro é local, então só os tubos (e peças, registros, aparelhos) em volta dele entram na rede. Mesma janela nos 3 lados da conta. */
  function caixaLigacao(W, ctx, pt, x, dx, dy, dz) {
    var por = porIdDe(W), b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
    function add(p) { if (p.x < b.x0) b.x0 = p.x; if (p.x > b.x1) b.x1 = p.x; if (p.y < b.y0) b.y0 = p.y; if (p.y > b.y1) b.y1 = p.y; if (p.z < b.z0) b.z0 = p.z; if (p.z > b.z1) b.z1 = p.z; }
    ctx.compIds.forEach(function (id) { var q = por[id]; if (!q) return; [q.p1, q.p2].forEach(function (p) { add(p); add({ x: p.x + dx, y: p.y + dy, z: p.z + dz }); }); });
    add(x.p1); add(x.p2); add(pt);
    var m = MARGEM_JANELA; b.x0 -= m; b.x1 += m; b.y0 -= m; b.y1 += m; b.z0 -= m; b.z1 += m;
    return b;
  }
  function janelaDe(S, b) {
    var ins = (S && S.instalacoes) || {}, ficam = {};
    function noXZ(x, z, mm) { return x >= b.x0 - mm && x <= b.x1 + mm && z >= b.z0 - mm && z <= b.z1 + mm; }
    var trechos = trechosDe(S).filter(function (t) {
      var ok = Math.max(t.p1.x, t.p2.x) >= b.x0 && Math.min(t.p1.x, t.p2.x) <= b.x1 && Math.max(t.p1.y, t.p2.y) >= b.y0 && Math.min(t.p1.y, t.p2.y) <= b.y1 && Math.max(t.p1.z, t.p2.z) >= b.z0 && Math.min(t.p1.z, t.p2.z) <= b.z1;
      if (ok) ficam[String(t.id)] = 1; return ok;
    });
    var pecas = arr(ins.pecas).filter(function (k) { return !isFinite(num(k.x, NaN)) || !isFinite(num(k.z, NaN)) || noXZ(+k.x, +k.z, 1.5); });   // hid:ok 1,5 m: o cubo da peça
    var acess = arr(ins.acessorios).filter(function (a) { return ficam[String(a.trecho)] || (a.novoId != null && ficam[String(a.novoId)]) || (a.a && noXZ(a.a.x, a.a.z, 1.5)) || (a.b && noXZ(a.b.x, a.b.z, 1.5)) || (!a.a && !a.b && a.trecho == null); });   // hid:ok 1,5 m: a mesma vizinhança da peça, para o acessório
    var fams = arr(S && S.familias).filter(function (f) { return !isFinite(num(f.x, NaN)) || !isFinite(num(f.z, NaN)) || noXZ(+f.x, +f.z, 3); });   // hid:ok 3 m: o aparelho com o conector longe do ponto de inserção
    return { instalacoes: { trechos: trechos, pecas: pecas, acessorios: acess }, familias: fams };
  }
  /* os ids do que ficou FORA da janela, como "ops" de histórico: o dividir não pode batizar um pedaço com id que existe lá fora */
  function idsForaDaJanela(S, J) {
    var dentro = {}; trechosDe(J).concat(arr(J.instalacoes.pecas), arr(J.instalacoes.acessorios)).forEach(function (k) { dentro[String(k.id)] = 1; });
    var out = []; trechosDe(S).concat(arr(S.instalacoes.pecas), arr(S.instalacoes.acessorios)).forEach(function (k) { if (!dentro[String(k.id)]) out.push({ id: String(k.id) }); });
    return out;
  }

  /* o melhor alvo para a ponta `lado` do tubo novo t: a ponta de um tubo do mesmo sistema (kind 0) ou o corpo dele (kind 1), a até `tol` em planta.
     → { alvo, difSis: [{ id, sistema, d }] } */
  function acharAlvo(B, W, t, lado, comp, novosSet, tol, soExistentes, lim) {
    var P = t[lado], melhor = null, difSis = [];
    trechosDe(W).forEach(function (x) {
      if (x.id === t.id) return;
      if (comp[String(x.id)] != null && comp[String(x.id)] === comp[String(t.id)]) return;
      if (soExistentes && novosSet[String(x.id)]) return;
      if (FORA[x.sistema]) return;
      var cands = [], vert = ehVertical(x);
      /* a ponta de tubo VERTICAL nunca é alvo de ponta com ponta (era assim que o ramal subia 3 m e ligava no TOPO do tubo de queda): só o corpo dele, na cota da ponta do novo */
      if (!vert) ["p1", "p2"].forEach(function (lx) { var dh = hzd(x[lx], P); if (dh <= tol + 1e-9) cands.push({ kind: 0, x: x, lx: lx, X: { x: x[lx].x, y: x[lx].y, z: x[lx].z }, dh: dh }); });   // hid:ok tolerância numérica de comparação
      if (!cands.length) {
        if (vert) {
          var yMn = Math.min(x.p1.y, x.p2.y), yMx = Math.max(x.p1.y, x.p2.y), dhv = hzd(P, x.p1);
          if (dhv <= tol + 1e-9 && P.y > yMn + B.TOL && P.y < yMx - B.TOL) cands.push({ kind: 1, x: x, J: { x: x.p1.x, y: P.y, z: x.p1.z }, dh: dhv, L: 0, t: null, vert: true });   // hid:ok tolerância numérica de comparação
        } else {
          var pr = projPlanta(P, x.p1, x.p2);
          if (pr && pr.d <= tol + 1e-9 && pr.t > 0 && pr.t < 1) cands.push({ kind: 1, x: x, J: { x: pr.x, y: pr.y, z: pr.z }, dh: pr.d, L: pr.L, t: pr.t });   // hid:ok tolerância numérica de comparação
        }
      }
      if (!cands.length) return;
      if (x.sistema !== t.sistema) { difSis.push({ id: String(x.id), sistema: x.sistema, d: cands[0].dh }); return; }
      /* o que cabe na cota vem primeiro (depois ponta antes de corpo, depois o mais perto em planta): o alvo no pavimento errado só sobra quando não há outro, e aí vira recusa com aviso */
      cands.forEach(function (c) {
        var pc = c.kind === 0 ? c.X : c.J; c.cabe = !lim || cotaCabe(lim, pc.y - P.y, d3(pc, P));
        if (!melhor || (c.cabe && !melhor.cabe) || (c.cabe === melhor.cabe && (c.kind < melhor.kind || (c.kind === melhor.kind && c.dh < melhor.dh)))) melhor = c;
      });
    });
    return { alvo: melhor, difSis: difSis };
  }

  /* tenta UM encontro. W = o estado com tudo; t = tubo novo; ctx = { B, E, aval, hist, compIds, ancorada, novosSet, cons }. → { ok, W2, ops, ligado, ids, alterados } | { ok:false, motivo } */
  function tentarLigar(W, t, lado, alvo, ctx) {
    var B = ctx.B, E = ctx.E, grav = !!(B.SISTEMAS[t.sistema] && B.SISTEMAS[t.sistema].gravidade), P = t[lado], F = t[ladoOutro(lado)], x = alvo.x;
    var nome = String(x.id), pt = alvo.kind === 0 ? alvo.X : alvo.J, dx = pt.x - P.x, dz = pt.z - P.z, dy = pt.y - P.y;
    var desloc = Math.sqrt(dx * dx + dz * dz), vx = alvo.kind === 1 && ehVertical(x);   // vx: o corpo de um tubo de queda / coluna (o encontro é na cota da ponta do novo)
    /* a ponta do novo tem de estar livre (só o alvo encosta nela) e a do alvo também (só o tubo novo) */
    var exT = {}; exT[String(t.id)] = 1;
    var tocaP = tocando(B, W, P, exT, ctx.cons).filter(function (id) { return id !== nome; });
    if (tocaP.length) return motivoRecusa("a ponta do tubo novo já encosta em outra coisa (" + tocaP.join(", ") + ")");
    if (t.continua === lado || t.continua === "ambos") return motivoRecusa("essa ponta do tubo novo é uma espera (o tubo continua fora do modelo)");
    if (alvo.kind === 0) {
      var exX = {}; exX[nome] = 1; var compSet = ctx.compSet;
      var tocaX = tocando(B, W, alvo.X, exX, ctx.cons).filter(function (id) { return !compSet[id]; });
      if (tocaX.length) return motivoRecusa("a ponta do " + nome + " já tem outras ligações (" + tocaX.join(", ") + ")");
      if (x.continua === alvo.lx || x.continua === "ambos") return motivoRecusa("a ponta do " + nome + " é uma espera (o tubo continua fora do modelo)");
    }
    /* a cota */
    var fixa = !!(ctx.ancorada || ctx.presa);
    if (fixa) {
      if (d3(pt, P) > B.TOL) return motivoRecusa(ctx.ancorada
        ? "este segundo encontro com o " + nome + " cai a " + cm(d3(pt, P)) + " cm da ponta depois de encaixar o primeiro (o desenho não fecha; o tubo não é entortado para fechar)"
        : "o tubo novo já está preso pela outra ponta (" + ctx.presa.join(", ") + ") e não anda: o encontro com o " + nome + " cai a " + cm(d3(pt, P)) + " cm da ponta (só liga com o encaixe de até " + cm(B.TOL) + " cm; ligue com Ligar A → B)");
      dx = 0; dz = 0; dy = 0;
    } else if (!grav && Math.abs(dy) > TOL_COTA_AGUA + 1e-9) {   // hid:ok tolerância numérica de comparação
      return motivoRecusa("o tubo novo fica a " + cm(dy) + " cm " + (dy > 0 ? "abaixo" : "acima") + " do " + nome + " (só liga na mesma altura; uma diferença assim pede uma subida — ligue com Ligar A → B)");
    }
    /* o esgoto: sentido, ângulo e diâmetro */
    var tipoEsperado = null;
    if (grav) {
      var rT = papelPonta(t, lado);
      if (!rT) return motivoRecusa("o tubo novo não tem declividade nessa ponta");
      if (alvo.kind === 1) {
        if (rT !== "jus") return motivoRecusa("o esgoto novo SAIRIA do meio do " + nome + " (essa ponta é a de montante do tubo novo; o esgoto só entra no meio de outro por jusante): escolha a saída do outro lado");
        var Lh = hzd(P, F); if (!(Lh > 0.05)) return motivoRecusa("o tubo novo é vertical: a junção no meio do " + nome + " pede o ramal deitado");   // hid:ok 5 cm
        if (vx) {   /* tubo de queda / coluna: o ramal deitado entra de lado; não há ângulo em planta a conferir */
          if (t.dn > x.dn + 0.5) return motivoRecusa("o ramal novo (DN " + t.dn + ") é mais largo que o " + nome + " (DN " + x.dn + "): no esgoto o diâmetro não diminui a jusante");   // hid:ok meio milímetro: compara DN inteiro sem erro de ponto flutuante
        } else {
        var ux = (P.x - F.x) / Lh, uz = (P.z - F.z) / Lh, hi = x.p1.y >= x.p2.y ? x.p1 : x.p2, lo = hi === x.p1 ? x.p2 : x.p1, Lx = hzd(hi, lo);
        if (!(Lx > 0.05)) return motivoRecusa("o " + nome + " é vertical");   // hid:ok 5 cm
        var fx = (lo.x - hi.x) / Lx, fz = (lo.z - hi.z) / Lx, ang = Math.acos(Math.max(-1, Math.min(1, ux * fx + uz * fz))) * 180 / Math.PI;   // hid:ok rad → graus
        if (!(ang >= ANG_JUNCAO[0] && ang <= ANG_JUNCAO[1])) return motivoRecusa("no esgoto o ramal entra no coletor em JUNÇÃO de 45° a favor do escoamento; este chegaria a " + Math.round(ang) + "° do sentido do escoamento do " + nome + (ang >= 80 && ang <= 100 ? " (um tê a 90°, que a NBR 8160 não aceita no esgoto horizontal)" : ang > 100 ? " (contra o fluxo)" : ""));   // hid:ok 80–100° = tê
        if (t.dn > x.dn + 0.5) return motivoRecusa("o ramal novo (DN " + t.dn + ") é mais largo que o " + nome + " (DN " + x.dn + "): no esgoto o diâmetro não diminui a jusante");   // hid:ok meio milímetro: compara DN inteiro sem erro de ponto flutuante
        tipoEsperado = ["juncao", "juncao_reducao"];
        }
      } else {
        var rX = papelPonta(x, alvo.lx); if (!rX) return motivoRecusa("o " + nome + " não tem declividade nessa ponta");
        var saem = (rT === "mont" ? 1 : 0) + (rX === "mont" ? 1 : 0);
        if (saem === 2) return motivoRecusa("os dois tubos SAIRIAM desse ponto e nenhum chega (o esgoto novo correria em sentido oposto ao do " + nome + ")");
        if (saem === 0) return motivoRecusa("os dois tubos CHEGARIAM nesse ponto e nenhum sai (o esgoto empoçaria): a saída do esgoto novo tem de ser a outra ponta");
        var chega = rT === "jus" ? t : x, sai = rT === "jus" ? x : t;
        if (chega.dn > sai.dn + 0.5) return motivoRecusa("o diâmetro do esgoto não diminui a jusante (DN " + chega.dn + " chegando em DN " + sai.dn + ")");   // hid:ok meio milímetro: compara DN inteiro sem erro de ponto flutuante
      }
    } else if (alvo.kind === 1) {
      var Lt = hzd(P, F); if (!(Lt > 0.05)) return motivoRecusa("o tubo novo é vertical: o tê no meio do " + nome + " pede o ramal deitado");   // hid:ok 5 cm
      var ax = (P.x - F.x) / Lt, az = (P.z - F.z) / Lt, Lq = vx ? 1 : hzd(x.p1, x.p2), qx = vx ? 0 : (x.p2.x - x.p1.x) / Lq, qz = vx ? 0 : (x.p2.z - x.p1.z) / Lq;
      var a0 = Math.acos(Math.max(-1, Math.min(1, ax * qx + az * qz))) * 180 / Math.PI, agudo = Math.min(a0, 180 - a0);   // hid:ok rad → graus e ângulo agudo
      if (agudo < ANG_TE_MIN) return motivoRecusa("na água o ramal liga no meio do tubo em TÊ a 90°; este chegaria a " + Math.round(agudo) + "° (os ângulos aceitos são 45° e 90°, e 45° só em mudança de direção)");
      tipoEsperado = ["te", "te_reducao"];
    }
    if (grav && !fixa) {   /* a cota do esgoto: o componente só acompanha o existente dentro da própria queda + 5 cm, e nunca sobe mais que 5 cm (o resto é outro pavimento ou cota errada) */
      if (dy > FOLGA_ESG + 1e-9) return motivoRecusa("o esgoto novo teria de SUBIR " + cm(dy) + " cm para encaixar no " + nome + " (o esgoto nunca sobe mais que " + cm(FOLGA_ESG) + " cm): ligue com Ligar A → B");   // hid:ok tolerância numérica de comparação
      if (dy < -(ctx.qC + FOLGA_ESG) - 1e-9) return motivoRecusa("o esgoto novo teria de DESCER " + cm(dy) + " cm para chegar no " + nome + " (a queda do próprio ramal é " + cm(ctx.qC) + " cm, mais " + cm(FOLGA_ESG) + " cm de folga): é outro pavimento ou a cota do desenho está errada — ligue com Ligar A → B");   // hid:ok tolerância numérica de comparação
    }
    /* as ops: o componente anda inteiro; o existente é dividido (meio) ou as pontas em linha são marcadas como partidas (sem luva) */
    var por = porIdDe(W), ops = [], W1 = W;
    if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) > 1e-9) {   // hid:ok zero numérico: deslocamento nulo
      ctx.compIds.forEach(function (id) {
        var q = por[id], o = E._int.opCompleta(q, { x: r4(q.p1.x + dx), y: r6(q.p1.y + dy), z: r4(q.p1.z + dz) }, { x: r4(q.p2.x + dx), y: r6(q.p2.y + dy), z: r4(q.p2.z + dz) });
        ops.push(o);
      });
      W1 = E._int.estadoCom(W, ops); if (!W1) return motivoRecusa("o editor recusaria o tubo novo na posição nova (geometria inválida)");
    }
    var esperado = 1, alterados = [nome], tubosNaLigacao = null;
    if (alvo.kind === 0) {
      var t1 = porIdDe(W1)[String(t.id)], x1 = porIdDe(W1)[nome], N = x1[alvo.lx];
      var vt = { x: t1[ladoOutro(lado)].x - N.x, y: t1[ladoOutro(lado)].y - N.y, z: t1[ladoOutro(lado)].z - N.z }, vx = { x: x1[ladoOutro(alvo.lx)].x - N.x, y: x1[ladoOutro(alvo.lx)].y - N.y, z: x1[ladoOutro(alvo.lx)].z - N.z };
      var lt = Math.sqrt(vt.x * vt.x + vt.y * vt.y + vt.z * vt.z), lx2 = Math.sqrt(vx.x * vx.x + vx.y * vx.y + vx.z * vx.z), cosA = lt > 0 && lx2 > 0 ? (vt.x * vx.x + vt.y * vx.y + vt.z * vx.z) / (lt * lx2) : 0;
      var mesmo = Math.abs(t.dn - x.dn) <= 0.5 && t.material === x.material && t.sistema === x.sistema;   // hid:ok meio milímetro: compara DN inteiro sem erro de ponto flutuante
      if (cosA <= -0.9998 && mesmo) {   // hid:ok os dois em linha (menos de ~1°) e iguais: é UM tubo, a emenda não leva luva a mais (a mesma marca do dividir)
        var o1 = { op: "instAlterar", id: String(t.id) }, o2 = { op: "instAlterar", id: nome };
        o1[lado === "p1" ? "partidoIni" : "partidoFim"] = true; o2[alvo.lx === "p1" ? "partidoIni" : "partidoFim"] = true;
        ops.push(o1, o2); esperado = 0;
      }
    } else {
      var Wbase = { instalacoes: { trechos: trechosDe(W).filter(function (q) { return !ctx.compSet[String(q.id)]; }), pecas: arr(W.instalacoes.pecas), acessorios: arr(W.instalacoes.acessorios) }, familias: arr(W.familias) };
      var onde = vx ? { distancia: Math.abs(x.p1.y - pt.y), daPonta: "p1" } : { ponto: { x: pt.x, z: pt.z } };
      var caixa = ctx.semJanela ? null : caixaLigacao(W, ctx, pt, x, dx, dy, dz), Wb = caixa ? janelaDe(Wbase, caixa) : Wbase;
      var r = E.dividir(Wb, nome, onde, { avaliarFam: ctx.aval, ops: caixa ? arr(ctx.hist).concat(idsForaDaJanela(Wbase, Wb)) : ctx.hist });
      if (!r.ok) return motivoRecusa("não deu para dividir o " + nome + " ali: " + String(r.motivo).replace(/\.$/, ""));
      ops = ops.concat(r.ops); alterados = [r.idP1, r.idP2];
    }
    var W2 = E._int.estadoCom(W, ops); if (!W2) return motivoRecusa("o editor recusaria a ligação (geometria inválida)");
    /* a conta: (conexões do resto) + (conexões do tubo novo sozinho) + o encontro = conexões de agora */
    var Wresto = { instalacoes: { trechos: trechosDe(W).filter(function (q) { return !ctx.compSet[String(q.id)]; }), pecas: arr(W.instalacoes.pecas), acessorios: arr(W.instalacoes.acessorios) }, familias: arr(W.familias) };
    var Wnovo = { instalacoes: { trechos: trechosDe(W).filter(function (q) { return ctx.compSet[String(q.id)]; }), pecas: [], acessorios: [] }, familias: [] };
    var cxa = ctx.semJanela ? null : caixaLigacao(W, ctx, pt, x, dx, dy, dz);
    function jan(S) { return cxa ? janelaDe(S, cxa) : S; }
    var cD = E._int.contar(jan(W2), ctx.aval), delta;
    if (fixa) { var cW = E._int.contar(jan(W), ctx.aval); delta = cD.n - cW.n; /* a ponta já sobre o CORPO do existente (≤ TOL) a rede já contava como encontro: dividir ali só troca o tipo da conexão (delta 0) */
      var jaContava = alvo.kind === 1 && arr(cW.R.conexoes).some(function (c) { return c.juntaDe == null && d3(c, pt) <= (B.TOL || 0.02) * 2.5; });   // hid:ok reserva da tolerância de nó do biminst e raio de 2,5 tolerâncias para reconhecer a mesma conexão
      if (delta !== esperado && !(alvo.kind === 0 && delta === esperado - 1) && !(jaContava && delta === 0)) return motivoRecusa("a rede deduziria " + delta + " conexão(ões) novas no encontro com o " + nome + " em vez de " + esperado + " (nenhuma conexão a mais)"); }
    else { var cR = E._int.contar(jan(Wresto), ctx.aval), cN = E._int.contar(Wnovo, null); delta = cD.n - (cR.n + cN.n); if (delta !== esperado) return motivoRecusa("a rede deduziria " + delta + " conexão(ões) novas no encontro com o " + nome + " em vez de " + esperado + " (nenhuma conexão a mais)"); }
    var conexao = esperado ? null : "emenda sem luva";
    if (esperado) {
      var cxs = arr(cD.R.conexoes).filter(function (c) { return c.juntaDe == null && d3(c, pt) <= (B.TOL || 0.02) * 2.5; });   // hid:ok 2,5 × a tolerância: o ponto de encontro já andou até 5 cm no encaixe
      if (!cxs.length) return motivoRecusa("a rede não montou conexão nenhuma no encontro com o " + nome);
      conexao = cxs[0].tipo;
      if (tipoEsperado && tipoEsperado.indexOf(conexao) < 0) return motivoRecusa("a rede deduziria " + String(conexao).replace(/_/g, " ") + " no encontro com o " + nome + ", e não " + (grav ? "a junção de 45°" : "o tê"));
    }
    return { ok: true, W2: W2, ops: ops, ligado: { tipo: alvo.kind === 0 ? "ponta" : "meio", novo: String(t.id), lado: lado, alvo: nome, ponto: { x: pt.x, y: r6(pt.y), z: pt.z }, conexao: conexao, deslocou: desloc, dy: dy }, alterados: alterados };
  }

  function ligarPontas(estado, idsNovos, opts) {
    opts = opts || {}; var B = BI(), E = HE();
    var vazio = { ok: true, ops: [], ligados: [], recusados: [], avisos: [], ids: [], alterados: [], estado: estado, mensagem: "" };
    if (!B || !E || !E._int) return vazio;
    var tol = num(opts.tol, TOL_LIGA), novos = arr(idsNovos).map(String), novosSet = {};
    novos.forEach(function (id) { novosSet[id] = 1; });
    var W = estado, ops = [], ligados = [], recusados = [], avisos = [], ids = [], alterados = [], ancorada = {}, vistoDif = {};
    var comp = componentesNovos(B, W, novos);
    var cons = []; try { cons = arr(B.conectoresDoEstado(W, opts.avaliarFam)); } catch (eC) { cons = []; }
    var pontas = [];
    novos.forEach(function (id) { if (porIdDe(W)[id]) { pontas.push({ id: id, lado: "p1" }); pontas.push({ id: id, lado: "p2" }); } });
    pontas.forEach(function (pp) {
      var por = porIdDe(W), t = por[pp.id]; if (!t) return;
      if (FORA[t.sistema]) return;
      var interna = novos.some(function (id2) { var q = por[id2]; return q && id2 !== pp.id && comp[id2] === comp[pp.id] && (d3(q.p1, t[pp.lado]) <= B.TOL || d3(q.p2, t[pp.lado]) <= B.TOL || distSeg3(t[pp.lado], q.p1, q.p2) <= B.TOL); });
      if (interna) return;   /* o nó é do próprio desenho novo (joelho/tê entre as linhas): não é ponta */
      /* a ponta que JÁ encosta na PONTA de um tubo do mesmo sistema, ou num conector/cubo de peça, está ligada: não procura alvo. Ponta sobre o CORPO de um tubo NÃO está ligada: divide ali e vira tê/junção (sem mover) */
      var Pj = t[pp.lado], jaToca = trechosDe(W).some(function (x) {
        var xi = String(x.id); if (xi === String(t.id) || x.sistema !== t.sistema || (comp[xi] != null && comp[xi] === comp[pp.id]) || (opts.soExistentes && novosSet[xi])) return false;
        return d3(Pj, x.p1) <= B.TOL + 1e-9 || d3(Pj, x.p2) <= B.TOL + 1e-9;   // hid:ok tolerância numérica de comparação
      }) || tocando(B, W, Pj, (function () { var e = {}; trechosDe(W).forEach(function (q) { e[String(q.id)] = 1; }); return e; })(), cons).length > 0;
      if (jaToca) return;
      var compIds = novos.filter(function (id) { return por[id] && comp[id] === comp[pp.id]; }), compSet = {}; compIds.forEach(function (id) { compSet[id] = 1; });
      var presa = pontasPresas(B, W, por, compIds, compSet, pp, cons), jaAnc = !!ancorada[comp[pp.id]];
      var lim = { B: B, grav: !!(B.SISTEMAS[t.sistema] && B.SISTEMAS[t.sistema].gravidade), qC: quedaDe(por, compIds), fixa: jaAnc || presa.length > 0 };
      var res = acharAlvo(B, W, t, pp.lado, comp, novosSet, tol, !!opts.soExistentes, lim);
      res.difSis.forEach(function (d) {
        var ch = pp.id + "|" + d.id; if (vistoDif[ch]) return; vistoDif[ch] = 1;
        var vent = (t.sistema === "esgoto" && d.sistema === "ventilacao") || (t.sistema === "ventilacao" && d.sistema === "esgoto");
        var m = "O tubo novo " + pp.id + " termina a " + cm(d.d) + " cm do " + d.id + ", que é de " + nomeSis(B, d.sistema) + " (o novo é de " + nomeSis(B, t.sistema) + "): " + (vent ? "ligação de ventilação no esgoto: use Ligar A→B." : "sistemas diferentes não se ligam.");
        avisos.push(m); recusados.push({ novo: pp.id, lado: pp.lado, alvo: d.id, motivo: "sistema diferente (" + nomeSis(B, d.sistema) + " × " + nomeSis(B, t.sistema) + ")" });
      });
      if (!res.alvo) return;
      var ctx = { B: B, E: E, aval: opts.avaliarFam, hist: opts.ops, compIds: compIds, compSet: compSet, ancorada: jaAnc, presa: presa.length ? presa : null, qC: lim.qC, semJanela: !!opts.semJanela, novosSet: novosSet, cons: cons };
      var r = tentarLigar(W, t, pp.lado, res.alvo, ctx);
      if (!r.ok) {
        recusados.push({ novo: pp.id, lado: pp.lado, alvo: String(res.alvo.x.id), motivo: r.motivo });
        avisos.push("Não liguei o tubo novo " + pp.id + " ao " + res.alvo.x.id + ": " + r.motivo.replace(/\.$/, "") + ".");
        return;
      }
      W = r.W2; ops = ops.concat(r.ops); ligados.push(r.ligado); ancorada[comp[pp.id]] = true;
      compIds.forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
      r.alterados.forEach(function (id) { if (alterados.indexOf(id) < 0) alterados.push(id); });
      var l = r.ligado;
      if (l.deslocou > 0.01) avisos.push("O tubo novo andou " + cm(l.deslocou) + " cm (inteiro, sem entortar) para encaixar no " + l.alvo + ".");   // hid:ok 1 cm: só avisa deslocamento visível
      if (Math.abs(l.dy) > 0.01 && B.SISTEMAS[t.sistema] && B.SISTEMAS[t.sistema].gravidade) avisos.push("A cota do " + nomeSis(B, t.sistema) + " novo acompanhou a do " + l.alvo + ": " + cm(l.dy) + " cm " + (l.dy > 0 ? "mais alta" : "mais baixa") + " que a pedida (o escoamento manda).");   // hid:ok 1 cm: só avisa mudança de cota visível
    });
    var resumo = ligados.length ? "Ligou " + ligados.length + (ligados.length === 1 ? " ponta" : " pontas") + " no que já existia: " + ligados.map(function (l) { return l.novo + " → " + l.alvo + " (" + (l.tipo === "meio" ? "no meio, " : "") + String(l.conexao).replace(/_/g, " ") + ")"; }).join("; ") : "";
    return { ok: true, ops: ops, ligados: ligados, recusados: recusados, avisos: avisos, ids: ids, alterados: alterados, estado: W, mensagem: resumo };
  }

  var HidCadTubo = {
    VERSAO: 2, camadas: camadas, criar: criar, caixasDoEstado: caixasDoEstado, polilinhaEm: polilinhaEm, ligarPontas: ligarPontas, TOL_LIGA: TOL_LIGA, TOL_COTA_AGUA: TOL_COTA_AGUA,
    JUNTA: JUNTA, MIN_SEG: MIN_SEG, TOL_ANG: TOL_ANG,
    _int: { montar: montar, endireitar: endireitar, componentes: componentes, fundirColineares: fundirColineares, redeDe: redeDe, agrupar: agrupar, filtrar: filtrar }
  };
  global.HidCadTubo = HidCadTubo;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCadTubo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
