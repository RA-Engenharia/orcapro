/* =====================================================================
 * bimfluidez.js — A FLUIDEZ DO BIM (25/10/2026): o motor puro de três coisas que a tela usa para não refazer o que
 * não mudou e para fazer de antemão o que vai ser pedido.
 *
 * PEDIDO DO ROGÉRIO (24/10/2026): "estou na vista 3D, clico na vista planta baixa e ela já abre no mesmo instante. O que
 * precisa fazer para ser mais fluido e não ter problema com espaço de memória, cache etc.?"
 *
 * ⚠ ROTEIRO DO QUE A MEDIÇÃO MOSTROU (tools/medir-fluidez.js, Chrome com a placa de vídeo, 25/10/2026):
 *  - creche (4 IFCs, 7.486 malhas): a 2ª troca 3D → planta levava 146 ms, e o desenho não era refeito. O tempo ia em
 *    `BIM.pavimentos2d()` (39 ms CADA chamada: a caixa do modelo e a "edificação" sobre todas as malhas), chamado 3 a 8
 *    vezes por troca — `Bim2D.def()` → `niveis()` pergunta os pavimentos a cada vez;
 *  - projeto exemplo: a 1ª planta levava 1,1–1,5 s; depois de editar no 3D, a volta para a planta, 0,4–0,8 s (a planta
 *    escondida fica "suja" e era refeita na hora do clique).
 *
 * O QUE ESTE ARQUIVO DÁ:
 *  1. assinaturaCena(raiz, opts) — um resumo BARATO (uma passada de números, sem caixa nem vértice) de tudo o que muda a
 *     geometria da cena: cada grupo e cada malha (id, geometria, matriz, camada; com `vis`, também a visibilidade e o
 *     material). Igual = a cena é a mesma para quem só LÊ a geometria. ⚠ A geometria da família com nível de detalhe
 *     (userData.famLod) troca com a distância da câmera — entra a do nível 0, senão girar a câmera "mudaria a cena".
 *  2. Memo — guarda UM resultado e a assinatura com que ele foi calculado; assinatura diferente recalcula.
 *  3. Fila — as tarefas de segundo plano (refazer a vista escondida, desenhar de antemão): uma de cada vez, só com a
 *     pessoa PARADA (sem mouse/teclado há QUIETO_MS), nunca duas seguidas sem deixar a tela respirar. Relógio e
 *     agendador injetados: a política inteira roda em Node (tools/test-bim-fluidez.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ---------------------------------------------------------------- 1. assinatura */
  /* soma de mistura de 32 bits (duas, para colisão não passar despercebida): número a número, sem texto */
  function Hash() { this.a = 0x811c9dc5; this.b = 0x9e3779b9; this.n = 0; }
  var F64 = new Float64Array(1), U32 = new Uint32Array(F64.buffer);
  Hash.prototype.num = function (x) {
    var v = +x;
    if (v !== v) v = -1.2345e-300;   /* NaN tem bits variados: um valor fixo */
    F64[0] = v;
    this._u(U32[0]); this._u(U32[1]);
    return this;
  };
  Hash.prototype._u = function (u) {
    this.a = Math.imul(this.a ^ u, 0x01000193) >>> 0;
    this.b = (Math.imul(this.b + u, 0x85ebca6b) ^ (this.b >>> 13)) >>> 0;
    this.n++;
  };
  Hash.prototype.txt = function (s) { s = String(s == null ? "" : s); this.num(s.length); for (var i = 0; i < s.length; i++) this._u(s.charCodeAt(i)); return this; };
  Hash.prototype.valor = function () { return this.n + ":" + this.a.toString(36) + ":" + this.b.toString(36); };

  function idGeo(m) {
    var ud = m.userData || {}, g = ud.famLod && ud.famLod.length ? ud.famLod[0] : m.geometry;
    return g ? (g.id != null ? g.id : -2) : -1;
  }
  function matIds(h, m) {
    var mt = m.material;
    if (!mt) { h.num(-1); return; }
    if (mt.length != null && typeof mt !== "string") { h.num(mt.length); for (var i = 0; i < mt.length; i++) h.num(mt[i] && mt[i].id != null ? mt[i].id : -1); }
    else h.num(mt.id != null ? mt.id : -1);
  }
  function matriz(h, o) {
    var e = o && o.matrixWorld && o.matrixWorld.elements;
    if (e) { for (var i = 0; i < 16; i++) h.num(e[i]); return; }
    var p = o && o.position, q = o && o.quaternion, s = o && o.scale;
    h.num(p ? p.x : 0).num(p ? p.y : 0).num(p ? p.z : 0).num(q ? q.x : 0).num(q ? q.y : 0).num(q ? q.z : 0).num(q ? q.w : 1).num(s ? s.x : 1).num(s ? s.y : 1).num(s ? s.z : 1);
  }
  /* raiz = o modelRoot (grupos → malhas, o mesmo formato do cadaMalha do js/bim.js).
     opts.vis: a visibilidade (da malha, do grupo e da raiz) e os materiais entram — é o que a vista 2D enxerga.
     opts.extra: valores de fora da cena (versão do editor, caixa de corte...) — entram na ordem dada. */
  function assinaturaCena(raiz, opts) {
    opts = opts || {};
    var h = new Hash(), vis = !!opts.vis;
    if (!raiz) return "vazio";
    h.num(raiz.id != null ? raiz.id : -1); matriz(h, raiz); if (vis) h.num(raiz.visible === false ? 0 : 1);
    var gs = raiz.children || [];
    h.num(gs.length);
    for (var i = 0; i < gs.length; i++) {
      var g = gs[i]; if (!g) { h.num(-3); continue; }
      h.num(g.id != null ? g.id : -1); matriz(h, g);
      if (vis) h.num(g.visible === false ? 0 : 1);
      var ms = g.children || [];
      h.num(ms.length);
      for (var j = 0; j < ms.length; j++) {
        var m = ms[j]; if (!m) { h.num(-3); continue; }
        h.num(m.id != null ? m.id : -1).num(idGeo(m)).num(m.layers && m.layers.mask != null ? m.layers.mask : 1);
        /* da malha, só o que um movimento muda (posição, a diagonal e o giro em volta do eixo vertical): 8 dos 16 números
           — com 7 mil malhas a assinatura inteira fica em ~1 ms; o grupo (o modelo inteiro) entra com a matriz toda */
        var e = m.matrixWorld && m.matrixWorld.elements;
        if (e) h.num(e[0]).num(e[2]).num(e[5]).num(e[8]).num(e[10]).num(e[12]).num(e[13]).num(e[14]); else matriz(h, m);
        if (vis) { h.num(m.visible === false ? 0 : 1); matIds(h, m); }
      }
    }
    var ex = opts.extra || [];
    for (var k = 0; k < ex.length; k++) { var x = ex[k]; if (typeof x === "number") h.num(x); else h.txt(x == null ? "" : (typeof x === "string" ? x : JSON.stringify(x))); }
    return h.valor();
  }

  /* ---------------------------------------------------------------- 2. memória por assinatura */
  function Memo() { this.sig = null; this.val = undefined; this.acertos = 0; this.calculos = 0; }
  /* sig null = não dá para assinar agora: calcula sempre e não guarda (nunca devolve o velho às cegas) */
  Memo.prototype.obter = function (sig, calc) {
    if (sig != null && sig === this.sig) { this.acertos++; return this.val; }
    var v = calc(); this.calculos++;
    if (sig != null) { this.sig = sig; this.val = v; } else { this.sig = null; this.val = undefined; }
    return v;
  };
  Memo.prototype.esquecer = function () { this.sig = null; this.val = undefined; };

  /* ---------------------------------------------------------------- 3. fila de segundo plano */
  /* o: { agora(), agendar(fn, ms) → alça, cancelar(alça), ocupado() → bool, quietoMs, pausaMs, log(msg) }
     ⚠ UMA TAREFA POR VEZ, E SÓ COM A PESSOA PARADA. A tarefa é síncrona e pode levar meio segundo (o desenho da planta);
     se rodasse com a pessoa girando o 3D, a fluidez que ela ganha na troca de vista se perderia no giro. */
  function Fila(o) {
    o = o || {};
    this.o = o;
    /* ⚠ 1 s parado (25/10/2026): com 0,6 s o soak de 30 min teve UMA troca de 2,4 s — o clique caiu no meio de uma
       tarefa já começada (a tarefa não é interrompível). Mais espera = menos colisão; o pior caso só volta ao de antes
       (a vista refeita na hora do clique). */
    /* ⚠ 2,5 s parado (29/11/2026, pedido do Rogério: "traçar à mão está com delay"): modelando à mão a pessoa clica a cada ~1 s —
       com 1 s a tarefa de fundo (a planta escondida, ~0,8 s no projeto da Casa 487, não interrompível) caía entre um clique e o
       seguinte e o tubo seguinte esperava ela acabar. A vista de antemão só fica pronta um pouco depois; o clique não espera mais. */
    this.QUIETO_MS = o.quietoMs > 0 ? o.quietoMs : 2500;
    this.PAUSA_MS = o.pausaMs > 0 ? o.pausaMs : 150;
    this.tarefas = [];
    this.ultEntrada = -1e15;
    this._alca = null; this._seq = 0;
    this.feitas = 0; this.falhas = 0; this.ultMs = 0;
  }
  Fila.prototype.agora = function () { return this.o.agora ? this.o.agora() : Date.now(); };
  /* id repetido substitui (a tarefa mais nova é a que vale) e fica com a MAIOR prioridade das duas.
     `quieto` (opcional, ms): esta tarefa só roda com a pessoa parada há pelo menos isso (nunca menos que o QUIETO_MS da fila).
     FLUIDEZ (29/11/2026, traçado à mão na Casa 487): a planta ESCONDIDA leva ~0,9 s e não é interrompível — com 2,5 s ela caía na
     pausa de quem pensa o próximo tubo e o clique seguinte esperava. A vista escondida pede mais calma (o bim2dui.js passa 6 s). */
  Fila.prototype.pedir = function (id, fn, prio, quieto) {
    id = String(id); prio = +prio || 0; quieto = +quieto > 0 ? +quieto : 0;
    for (var i = 0; i < this.tarefas.length; i++) {
      if (this.tarefas[i].id === id) { this.tarefas[i].fn = fn; this.tarefas[i].q = quieto; if (prio > this.tarefas[i].prio) this.tarefas[i].prio = prio; this._agendar(this._espera()); return false; }
    }
    this.tarefas.push({ id: id, fn: fn, prio: prio, ordem: ++this._seq, q: quieto });
    this._agendar(this._espera());
    return true;
  };
  Fila.prototype.tirar = function (id) { id = String(id); var n0 = this.tarefas.length; this.tarefas = this.tarefas.filter(function (t) { return t.id !== id; }); return n0 !== this.tarefas.length; };
  Fila.prototype.limpar = function () { this.tarefas = []; this._cancelar(); };
  Fila.prototype.tem = function (id) { id = String(id); return this.tarefas.some(function (t) { return t.id === id; }); };
  /* mouse, roda, teclado: a pessoa está mexendo — a fila espera ela parar */
  Fila.prototype.entrada = function () { this.ultEntrada = this.agora(); };
  Fila.prototype._espera = function () { var d = this.agora() - this.ultEntrada; return d >= this.QUIETO_MS ? this.PAUSA_MS : (this.QUIETO_MS - d); };
  Fila.prototype._cancelar = function () { if (this._alca != null && this.o.cancelar) { try { this.o.cancelar(this._alca); } catch (e) {} } this._alca = null; };
  Fila.prototype._agendar = function (ms) {
    if (this._alca != null || !this.tarefas.length || !this.o.agendar) return;
    var self = this;
    this._alca = this.o.agendar(function () { self._alca = null; self.passo(); }, Math.max(0, ms));
  };
  /* um passo: roda a tarefa de maior prioridade se a pessoa está parada; senão reagenda. Devolve o id rodado ou null. */
  Fila.prototype.passo = function () {
    if (!this.tarefas.length) return null;
    var esp = this.agora() - this.ultEntrada;
    var ocup = false; try { ocup = !!(this.o.ocupado && this.o.ocupado()); } catch (e) { ocup = false; }
    if (esp < this.QUIETO_MS || ocup) { this._agendar(ocup ? this.QUIETO_MS : this.QUIETO_MS - esp); return null; }
    this.tarefas.sort(function (a, b) { return (b.prio - a.prio) || (a.ordem - b.ordem); });
    /* a primeira (na ordem de prioridade) cujo `quieto` já passou; nenhuma → espera a que falta menos */
    var ix = -1, falta = Infinity;
    for (var i = 0; i < this.tarefas.length; i++) { var qi = this.tarefas[i].q || 0; if (esp >= qi) { ix = i; break; } if (qi - esp < falta) falta = qi - esp; }
    if (ix < 0) { this._agendar(falta); return null; }
    var t = this.tarefas.splice(ix, 1)[0], t0 = this.agora();
    try { t.fn(); this.feitas++; } catch (e) { this.falhas++; try { if (this.o.log) this.o.log("tarefa de segundo plano falhou: " + t.id, e); } catch (x) {} }
    this.ultMs = this.agora() - t0;
    this._agendar(this.PAUSA_MS);
    return t.id;
  };

  /* ---------------------------------------------------------------- 4. tempos de troca (o vigia lê) */
  /* os últimos N tempos de troca de vista: mediana, maior e o último — o js/memvigia.js manda para o diag/ */
  function Tempos(n) { this.n = n > 0 ? n : 40; this.l = []; }
  /* ⚠ 28/12/2026 — O NÚMERO MISTURAVA TRÊS COISAS e ninguém sabia o que era lento (vigia: "mediana de 657 ms", com 5 trocas
     feitas 3 min depois de abrir):
       - a VOLTA a uma vista já aberta (a da meta, 150 ms) e a PRIMEIRA ABERTURA, que ainda monta o desenho;
       - o tempo com a JANELA ESCONDIDA: o requestAnimationFrame para, e a troca "levava" 185 s ou 3.706 s;
       - na primeira abertura o relógio só começava DEPOIS de montar a planta (Gestao._d2Abrir monta e então ativa).
     `ms` continua medindo o de sempre (a série antiga segue comparável); `montar` é o que veio antes, só na 1ª abertura.
     29/12/2026 — `trab`: quanto da troca é o JavaScript do clique (até o passo acabar); o resto é o desenho refeito e a espera
     pelo quadro. Roteiro: um projeto de 7 a 18 peças trocava de vista em 472 ms e, na medição com perfil, o clique gastava só 80 a
     200 ms — sem separar os dois, não dava para saber se o que falta otimizar é o clique ou o quadro. */
  Tempos.prototype.anotar = function (de, para, ms, extra) {
    if (!(ms >= 0)) return;
    var x = { de: String(de || ""), para: String(para || ""), ms: Math.round(ms) };
    if (extra && extra.montar >= 0) x.montar = Math.round(extra.montar);
    if (extra && extra.tipo) x.tipo = String(extra.tipo);
    if (extra && extra.trab >= 0) x.trab = Math.round(extra.trab);
    this.l.push(x); if (this.l.length > this.n) this.l.shift();
  };
  /* mede uma troca até o 2º quadro. amb = { agora, raf, doc, passo (roda a função quando o passo do clique acaba), montar (ms, só na 1ª
     abertura), tipo (função: só roda depois de medir) } */
  Tempos.prototype.medir = function (de, para, amb) {
    var self = this, doc = amb.doc || null, t0 = amb.agora(), oculta = !!(doc && doc.hidden), trab;
    if (amb.passo) amb.passo(function () { trab = amb.agora() - t0; });
    var ver = function () { if (doc.hidden) oculta = true; };
    if (doc && doc.addEventListener) doc.addEventListener("visibilitychange", ver);
    amb.raf(function () { amb.raf(function () {
      var ms = amb.agora() - t0, tipo = "";
      if (doc && doc.removeEventListener) doc.removeEventListener("visibilitychange", ver);
      if (oculta) { self.fora = (self.fora || 0) + 1; return; }
      try { tipo = amb.tipo ? amb.tipo() : tipoVista(para); } catch (e) { tipo = tipoVista(para); }
      self.anotar(de, para, ms, { montar: amb.montar, tipo: tipo, trab: trab });
    }); });
  };
  /* o TIPO da vista pelo id, nunca o nome (o nome pode trazer o cliente, e o registro vai para o diag/) */
  function tipoVista(id) {
    var s = String(id || ""), m = /^(d2[a-z])-/.exec(s);
    return s === "3d" ? "3d" : m ? m[1] : /^fl-/.test(s) ? "folha" : "outra";
  }
  function mediana(v) { if (!v.length) return null; v = v.slice().sort(function (a, b) { return a - b; }); return v[Math.floor(v.length / 2)]; }
  Tempos.prototype.resumo = function () {
    if (!this.l.length) return this.fora ? { n: 0, fora: this.fora } : null;
    var v = this.l.map(function (x) { return x.ms; }).sort(function (a, b) { return a - b; });
    var u = this.l[this.l.length - 1], volta = [], abre = [], trab = [], porTipo = {}, tipos = {};
    this.l.forEach(function (x) {
      if (x.montar >= 0) { abre.push(x.ms + x.montar); return; }
      var t = x.tipo || tipoVista(x.para);
      if (x.trab >= 0) trab.push(x.trab);
      volta.push(x.ms); (porTipo[t] = porTipo[t] || []).push(x.ms);
    });
    Object.keys(porTipo).forEach(function (t) { tipos[t] = [porTipo[t].length, mediana(porTipo[t])]; });
    return { n: v.length, mediana: v[Math.floor(v.length / 2)], maior: v[v.length - 1], ultimo: u.ms, ultimoPara: u.para,
      nVolta: volta.length, medVolta: mediana(volta), medTrab: mediana(trab), nAbre: abre.length, medAbre: mediana(abre), tipos: tipos, fora: this.fora || 0 };
  };

  /* cópia funda de dado simples (objeto, lista, número, texto): ⚠ não usa JSON — Infinity e NaN viravam null, e quem
     recebe a cópia de um valor guardado tem de ver o MESMO que veria no cálculo novo */
  function copia(o, prof) {
    prof = prof || 0;
    if (o == null || typeof o !== "object" || prof > 40) return o;
    if (Array.isArray(o)) { var a = new Array(o.length); for (var i = 0; i < o.length; i++) a[i] = copia(o[i], prof + 1); return a; }
    if (o.buffer && o.BYTES_PER_ELEMENT) return o.slice();
    var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = copia(o[k], prof + 1);
    return r;
  }

  /* TRAÇOS DA LOUÇA NA PLANTA (20/12/2026): a bacia, a cuba e a caixa sifonada entram na planta Médio/Alto pela
     extração das arestas da MALHA no detalhe máximo — cada anel da superfície curva vira dezenas de traços de 1 mm,
     e um vaso sozinho dava ~6 mil traços (234 KB de SVG). O Rogério sentiu: "colocou um vaso, já começa a pesar".
     Aqui os traços de UMA peça viram poucas linhas: (1) pontas a menos de tol/4 viram o mesmo ponto e o traço
     repetido sai; (2) os pedaços se encadeiam pelas pontas comuns em polilinhas; (3) Douglas-Peucker tira o vértice
     que não afasta a linha mais que tol; (4) o traço que corre inteiro a menos de tol de outro já guardado (os anéis
     quase iguais da curva) sai. tol em metros (3 mm: abaixo da espessura da pena no papel em 1:50).
     Entra [[x1,y1,x2,y2],...]; sai a lista nova e, por índice, de qual traço de entrada cada um veio (para a tela
     manter a etiqueta da peça). Nunca devolve MAIS traços que recebeu. */
  function simplificarTracos(linhas, tol) {
    tol = tol > 0 ? tol : 0.003;
    var n = linhas ? linhas.length : 0, saida = [], origem = [];
    if (!n) return { linhas: saida, origem: origem };
    var eps = tol / 4, pts = [], chave = {}, adj = [], vistos = {}, segs = [];
    function no(x, y) {
      var k = Math.round(x / eps) + "," + Math.round(y / eps), i = chave[k];
      if (i == null) { i = chave[k] = pts.length; pts.push([x, y]); adj.push([]); }
      return i;
    }
    for (var i = 0; i < n; i++) {
      var l = linhas[i]; if (!l || !(isFinite(l[0]) && isFinite(l[1]) && isFinite(l[2]) && isFinite(l[3]))) continue;
      var a = no(l[0], l[1]), b = no(l[2], l[3]); if (a === b) continue;
      var ks = a < b ? a + "|" + b : b + "|" + a; if (vistos[ks]) continue; vistos[ks] = 1;
      var si = segs.length; segs.push({ a: a, b: b, src: i, usado: false });
      adj[a].push(si); adj[b].push(si);
    }
    /* encadear: começa nas pontas soltas e nas junções (grau ≠ 2), depois o que sobrou são anéis fechados */
    var polis = [];
    function andar(ini, sIni) {
      var p = [ini], fonte = [], atual = ini, s = sIni;
      while (s != null && !segs[s].usado) {
        segs[s].usado = true; fonte.push(segs[s].src);
        atual = segs[s].a === atual ? segs[s].b : segs[s].a; p.push(atual);
        if (adj[atual].length !== 2) break;
        var prox = null; for (var j = 0; j < 2; j++) if (!segs[adj[atual][j]].usado) prox = adj[atual][j];
        s = prox;
      }
      polis.push({ p: p, f: fonte });
    }
    for (var v = 0; v < pts.length; v++) if (adj[v].length !== 2) for (var e = 0; e < adj[v].length; e++) if (!segs[adj[v][e]].usado) andar(v, adj[v][e]);
    for (var s2 = 0; s2 < segs.length; s2++) if (!segs[s2].usado) andar(segs[s2].a, s2);
    /* Douglas-Peucker em cada polilinha (iterativo: anel de milhares de pontos não estoura a pilha) */
    function distSeg(P, A, B) {
      var dx = B[0] - A[0], dy = B[1] - A[1], L2 = dx * dx + dy * dy, t = L2 > 0 ? ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / L2 : 0;
      t = t < 0 ? 0 : (t > 1 ? 1 : t); var qx = A[0] + t * dx - P[0], qy = A[1] + t * dy - P[1];
      return Math.sqrt(qx * qx + qy * qy);
    }
    var cand = [];
    polis.forEach(function (pl) {
      var P = pl.p, m = P.length, manter = new Array(m), pilha = [[0, m - 1]];
      manter[0] = manter[m - 1] = true;
      if (P[0] === P[m - 1] && m > 3) { manter[Math.floor(m / 2)] = true; pilha = [[0, Math.floor(m / 2)], [Math.floor(m / 2), m - 1]]; }   /* anel: as duas metades */
      while (pilha.length) {
        var r = pilha.pop(), i0 = r[0], i1 = r[1], dMax = -1, iMax = -1;
        for (var k = i0 + 1; k < i1; k++) { var d = distSeg(pts[P[k]], pts[P[i0]], pts[P[i1]]); if (d > dMax) { dMax = d; iMax = k; } }
        if (dMax > tol) { manter[iMax] = true; pilha.push([i0, iMax], [iMax, i1]); }
      }
      var ant = 0;
      for (var q = 1; q < m; q++) if (manter[q]) {
        var A = pts[P[ant]], B = pts[P[q]];
        cand.push({ l: [A[0], A[1], B[0], B[1]], src: pl.f[ant] != null ? pl.f[ant] : pl.f[0], len: Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) });
        ant = q;
      }
    });
    /* o traço que corre inteiro rente a outro (anéis quase iguais da curva) sai — os longos primeiro ficam */
    cand.sort(function (x, y) { return y.len - x.len; });
    var cel = tol * 2, grade = {};
    function perto(x, y) {
      var cx = Math.floor(x / cel), cy = Math.floor(y / cel);
      for (var gx = cx - 1; gx <= cx + 1; gx++) for (var gy = cy - 1; gy <= cy + 1; gy++) {
        var lst = grade[gx + "," + gy]; if (!lst) continue;
        for (var z = 0; z < lst.length; z++) { var L = lst[z]; if (distSeg([x, y], [L[0], L[1]], [L[2], L[3]]) <= tol) return true; }
      }
      return false;
    }
    function guardar(L) {
      var len = Math.sqrt((L[2] - L[0]) * (L[2] - L[0]) + (L[3] - L[1]) * (L[3] - L[1])), passos = Math.max(1, Math.ceil(len / cel)), feito = {};
      for (var t = 0; t <= passos; t++) {
        var x = L[0] + (L[2] - L[0]) * t / passos, y = L[1] + (L[3] - L[1]) * t / passos, kk = Math.floor(x / cel) + "," + Math.floor(y / cel);
        if (feito[kk]) continue; feito[kk] = 1; (grade[kk] = grade[kk] || []).push(L);
      }
    }
    /* ⚠ só o traço CURTO (≤ 5 cm) entra na conferência e na grade: os anéis da curva viram pedaços curtos depois do
       Douglas-Peucker, e é ali que mora a repetição. Traço longo na grade de 6 mm ocupava ~170 casas por metro — 2 mil
       traços de 1 m custavam 370 ms para não tirar nada (e2e-hid-sombra-worker: o extrair foi de 0,2 s a 2,8 s). */
    var CURTO = 0.05;
    cand.forEach(function (c) {
      var L = c.l;
      if (c.len > CURTO) { saida.push(L); origem.push(c.src); return; }
      var passos = Math.max(2, Math.ceil(c.len / tol)), coberto = true;
      for (var t = 0; t <= passos && coberto; t++) coberto = perto(L[0] + (L[2] - L[0]) * t / passos, L[1] + (L[3] - L[1]) * t / passos);
      if (coberto) return;
      guardar(L); saida.push(L); origem.push(c.src);
    });
    if (saida.length > n) return { linhas: linhas.slice(), origem: linhas.map(function (_, i) { return i; }) };
    return { linhas: saida, origem: origem };
  }

  var BimFluidez = { Hash: Hash, assinaturaCena: assinaturaCena, Memo: Memo, Fila: Fila, Tempos: Tempos, tipoVista: tipoVista, copia: copia, simplificarTracos: simplificarTracos };
  global.BimFluidez = BimFluidez;
  if (typeof module !== "undefined" && module.exports) module.exports = BimFluidez;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
