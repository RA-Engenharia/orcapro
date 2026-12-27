/* =====================================================================
 * alvpaginador.js — PAGINAÇÃO DA ALVENARIA ESTRUTURAL (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (26/12/2026, com o caderno que saiu errado): cantos sem bloco 34, encontros em T sem 54,
 * peças cortadas e colunas de compensador na mesma posição em todas as fiadas (junta a prumo).
 *
 * O que estava errado no preenchimento antigo (js/alvassentamento.js, preencher0): cada fiada era enchida sozinha, da
 * esquerda para a direita, e a sobra ia sempre para a ponta. A fiada de cima não sabia onde estavam as juntas da de baixo,
 * e quem atravessa cada encontro era decidido pelo id da parede. Aqui:
 *   1. NÓS: acha os encontros (canto, T, cruzamento, continuação), também quando a parede foi desenhada até a FACE da outra.
 *   2. PAR DE FIADAS: as duas fiadas são escolhidas JUNTAS (caminho de menor custo). Bloco inteiro não custa; meio bloco, 34 no
 *      meio do pano, compensador 9 e 4 custam cada vez mais; junta em cima de junta custa muito.
 *   3. PARIDADE: qual parede passa na fiada ímpar de cada encontro é escolhido pelo menor custo das paredes que chegam nele.
 *   4. JUNTA: a diferença até a medida que fecha vai para as juntas (10 ± 3 mm) e para o requadro dos vãos. Só corta bloco se
 *      nem o compensador de 4 cm cabe, e diz qual medida fecharia.
 *
 * Medidas internas em MILÍMETROS (tudo cai na malha de 5 cm: 39+1, 34+1, 19+1, 9+1, 4+1).
 * Teste: node tools/test-alvpaginador.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  var TOL_J = 3, FOLGA_VAO = 10, J_MAX = 10, J_MIN = 4;   /* mm: tolerância da junta (10 ± 3), folga do requadro, quanto a junta abre/fecha no limite, antes de cortar */
  var INF = 1e15;

  /* ------------------------------------------------ custo de duas juntas a d mm uma da outra, em fiadas vizinhas */
  function custoJunta(d) { return d < 25 ? 40 : (d < 75 ? 14 : (d < 125 ? 5 : (d < 175 ? 1 : 0))); }

  /* a sobra (res, mm) de um trecho com n peças → quanto cada junta abre/fecha e a folga em cada requadro */
  function repartir(res, n, ini, fim) {
    var flex = Math.max(0, n - 1) + (ini === "junta" ? 1 : 0) + (fim === "junta" ? 1 : 0);
    var nl = (ini === "vao" || ini === "livre" ? 1 : 0) + (fim === "vao" || fim === "livre" ? 1 : 0);
    if (Math.abs(res) <= flex * TOL_J + 1e-6) return { d: flex ? res / flex : 0, g: 0, ok: true, flex: flex };
    if (res > 0) {
      var resto = res - flex * TOL_J;
      if (nl && resto <= nl * FOLGA_VAO + 1e-6) return { d: flex ? TOL_J : 0, g: resto / nl, ok: true, flex: flex };
      var g = nl ? FOLGA_VAO : 0;
      return { d: flex ? (res - nl * g) / flex : INF, g: g, ok: false, flex: flex };
    }
    return { d: flex ? res / flex : -INF, g: 0, ok: false, flex: flex };
  }
  function custoSobra(res, n, ini, fim) {
    var r = repartir(res, n, ini, fim);
    if (r.ok) return Math.abs(r.d) * 0.5 + r.g * 0.4;
    if (r.d > J_MAX || r.d < -J_MIN) return null;
    return r.d > 0 ? 30 + 6 * (r.d - TOL_J) : 40 + 12 * (-r.d - TOL_J);
  }

  /* ------------------------------------------------ o grafo de uma fiada
     itens = [{ x0, x1, ini, fim, pecaIni, pecaFim } | { fixa: papel, c, x0, x1 }], em mm, na ordem.
     ini/fim: "junta" (encosta em outra parede ou no bloco fixo), "vao", "livre", "face" (face de fora do canto).
     Nó = { x, q (posição da junta ao chegar nele, ou null), sai: [{ p, custo, pecas }] } */
  function grafo(itens, cat, ext) {
    var nos = [], vj = [];
    function no(x, q) { nos.push({ x: x, q: q, sai: [], e: q == null ? 0 : extra(q) }); return nos.length - 1; }
    function extra(q) {
      var s = 0, i;
      arr(ext && ext.viz).forEach(function (l) { var m = 1e9; for (i = 0; i < l.length; i++) m = Math.min(m, Math.abs(l[i] - q)); s += custoJunta(m); });
      if (ext && ext.igual && ext.igual.length) { var m2 = 1e9; for (i = 0; i < ext.igual.length; i++) m2 = Math.min(m2, Math.abs(ext.igual[i] - q)); if (m2 > 25) s += 1.5; }
      arr(ext && ext.cobrir).forEach(function (c) { if (Math.abs(c - q) < 70) s += 30; });   /* encontro sem 54: o bloco tem de cobrir o eixo da outra parede */
      return s;
    }
    var j = cat.j, ent = no(itens.length ? itens[0].x0 : 0, itens.length && itens[0].ini === "junta" ? itens[0].x0 - j / 2 : null), atual = ent;
    itens.forEach(function (it, ii) {
      if (ii) {   /* salto: da ponta do trecho anterior até o começo deste (a outra parede ou o vão no meio) */
        var s0 = no(it.x0, it.ini === "junta" && !it.colado ? it.x0 - j / 2 : null);
        nos[atual].sai.push({ p: s0, custo: 0, pecas: null }); atual = s0;
      }
      var q1 = it.fim === "junta" ? it.x1 + j / 2 : null, L = it.x1 - it.x0;
      if (it.fixa) { var f1 = no(it.x1, q1); nos[atual].sai.push({ p: f1, custo: 0, pecas: [{ papel: it.fixa, c: it.c }], item: ii }); atual = f1; return; }
      var fim, arestasFim = [];
      if (L < 25) { arestasFim.push({ de: atual, custo: 0.5, pecas: null }); }
      else {
        /* a malha conta o módulo com junta de 10; com outra junta (kj ≠ 1) a mesma peça anda mais ou menos na parede */
        var GRADE = cat.grade, achou = 0, kj = (cat.mod - 10 + j) / cat.mod, Lm = (L + j) / kj, M0 = Math.round(Lm / GRADE) * GRADE;
        [M0, (Lm > M0 ? M0 + GRADE : M0 - GRADE)].forEach(function (M) {
          if (M < GRADE) return;
          var n = Math.max(1, Math.ceil(M / cat.mod)), res = L - (M - 10 * n + (n - 1) * j), cs = custoSobra(res, n, it.ini, it.fim);
          if (cs == null) return;
          malha(M, (L + j) / M, cs, false); achou++;
        });
        if (!achou) malha(Math.floor(Lm / GRADE) * GRADE + GRADE, kj, 60, true);
      }
      function malha(M, esc, cs, corta) {
        var GRADE = cat.grade, idx = {}, o; idx[0] = atual;
        for (o = 0; o < M; o += GRADE) {
          if (idx[o] == null) continue;
          var de = idx[o];
          for (var ip = 0; ip < cat.pecas.length; ip++) {
            var pc = cat.pecas[ip], o2 = o + pc.m; if (o2 > M || (corta && o2 >= M)) continue;
            var pri = o === 0, ult = o2 === M, bIni = pri && (it.ini === "livre" || it.ini === "vao"), bFim = ult && (it.fim === "livre" || it.fim === "vao"), cu = pc.custo;
            if (pc.papel === "meio" && (bIni || bFim)) cu = 1;
            if (pc.papel === "compensador" && (pri || ult)) cu += 8;
            if (pc.papel === "amarracao-l") { if ((pri && it.pecaIni === "amarracao-l") || (ult && it.pecaFim === "amarracao-l")) cu = 0; else if (bIni || bFim) cu += 4; }
            if (pri && it.pecaIni && it.pecaIni !== pc.papel) cu += 25;
            if (ult && it.pecaFim && it.pecaFim !== pc.papel) cu += 25;
            var peca = [{ papel: pc.papel, c: pc.c }];
            if (ult) { arestasFim.push({ de: de, custo: cu + cs, pecas: peca }); continue; }
            if (idx[o2] == null) idx[o2] = no(it.x0 + o2 * esc, it.x0 + o2 * esc - j / 2);
            nos[de].sai.push({ p: idx[o2], custo: cu, pecas: peca, item: ii });
          }
          if (corta) { var r = L - o * esc; if (r >= 25 && r <= cat.pecas[0].c + 1) arestasFim.push({ de: de, custo: 60 + cs + (r < 90 ? 20 : 0), pecas: [{ papel: "cortado", c: r }] }); }
        }
      }
      fim = no(it.x1, q1);
      arestasFim.forEach(function (a) { nos[a.de].sai.push({ p: fim, custo: a.custo, pecas: a.pecas, item: ii }); });
      atual = fim;
    });
    /* os nós de dentro de um trecho com duas malhas não saem em ordem de x, mas toda aresta vai para um índice maior: basta para o caminho */
    nos.fim = atual;
    return nos;
  }

  /* o par de menor custo: avança sempre a fiada que está atrás e cobra cada junta contra a última junta da outra */
  function caminho(A, B) {
    if (!B) B = [{ x: 0, q: null, sai: [], e: 0 }], B.fim = 0;
    var na = A.length, nb = B.length, D = new Array(na * nb), P = new Array(na * nb), i, k, s;
    for (i = 0; i < D.length; i++) D[i] = INF;
    D[0] = 0;
    for (i = 0; i < na; i++) for (k = 0; k < nb; k++) {
      s = i * nb + k; var d = D[s]; if (d >= INF) continue;
      var a = A[i], b = B[k], emA = k === B.fim || (i !== A.fim && a.x <= b.x), lista = emA ? a.sai : b.sai;
      for (var e = 0; e < lista.length; e++) {
        var ar = lista[e], t = emA ? A[ar.p] : B[ar.p], o = emA ? b : a, c = d + ar.custo + t.e;
        if (t.q != null && o.q != null) c += custoJunta(Math.abs(t.q - o.q));
        var s2 = emA ? ar.p * nb + k : i * nb + ar.p;
        if (c < D[s2] - 1e-9) { D[s2] = c; P[s2] = [s, emA ? 0 : 1, ar]; }
      }
    }
    s = A.fim * nb + B.fim; var out = { custo: D[s], a: [], b: [] };
    if (D[s] >= INF) return out;
    while (P[s]) { var pp = P[s]; (pp[1] ? out.b : out.a).push(pp[2]); s = pp[0]; }
    out.a.reverse(); out.b.reverse();
    return out;
  }

  /* arestas → peças com posição, com a sobra repartida nas juntas do trecho. Devolve { pecas, juntas, fora } em mm */
  function posicionar(itens, arestas, cat) {
    var out = { pecas: [], juntas: [], fora: [] }, por = {};
    arestas.forEach(function (a) { if (a.pecas) (por[a.item] = por[a.item] || []).push(a.pecas[0]); });
    itens.forEach(function (it, ii) {
      if (it.ini === "junta" && !it.colado) out.juntas.push(it.x0 - cat.j / 2);
      if (it.fim === "junta") out.juntas.push(it.x1 + cat.j / 2);
      var ps = por[ii] || []; if (!ps.length) return;
      if (it.fixa) { out.pecas.push({ papel: it.fixa, c: it.c, x: it.x0, item: ii, ponta: it.ponta || "" }); return; }
      var B = 0; ps.forEach(function (p) { B += p.c; });
      var n = ps.length, res = (it.x1 - it.x0) - B - (n - 1) * cat.j, r = repartir(res, n, it.ini, it.fim);
      if (Math.abs(r.d) >= INF) r = { d: 0, g: 0, ok: true };
      var x = it.x0 + (it.ini === "junta" ? r.d : (it.ini === "face" ? 0 : r.g));
      ps.forEach(function (p, i) {
        out.pecas.push({ papel: p.papel, c: p.c, x: x, item: ii, ponta: (i === 0 && it.pecaIni ? "ini" : (i === n - 1 && it.pecaFim ? "fim" : "")) });
        x += p.c + cat.j + r.d;
        if (i < n - 1) out.juntas.push(x - (cat.j + r.d) / 2);
      });
      if (!r.ok) out.fora.push({ x0: it.x0, x1: it.x1, junta: cat.j + r.d, sobra: res, limite: r.flex * TOL_J });
    });
    out.juntas.sort(function (a, b) { return a - b; });
    return out;
  }

  function mdc(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  /* o catálogo da família em mm. A malha é o maior divisor comum dos módulos (5 cm na família 39 com compensador, 20 cm sem ele);
     null quando ela fica miúda demais para escolher peça (aí vale o preenchimento antigo) */
  function catalogo(fam, U, j) {
    var I = U.unidade(fam.pecas.inteiro); if (!I) return null;
    var cat = { j: j, mod: Math.round(I.c * 1000) + 10, pecas: [], ids: {}, grade: 0, L: 0 };
    function poe(chave, papel, custo) {
      var u = fam.pecas[chave] && U.unidade(fam.pecas[chave]); if (!u) return;
      var c = Math.round(u.c * 1000), m = c + 10;
      if (papel === "amarracao-l") { cat.L = c; if (m % 50) { cat.ids[papel + "|" + c] = u.id; cat.Lfixo = true; return; } }   /* canto fora da malha (31,5 no bloco de 11,5): entra como peça fixa na ponta */
      cat.grade = mdc(cat.grade, m); cat.ids[papel + "|" + c] = u.id; cat.pecas.push({ papel: papel, c: c, m: m, custo: custo });
    }
    poe("inteiro", "inteiro", 0); poe("amarracao-l", "amarracao-l", 8); poe("meio", "meio", 6); poe("comp9", "compensador", 14); poe("comp4", "compensador", 18);
    var T = fam.pecas["amarracao-t"] && U.unidade(fam.pecas["amarracao-t"]);
    cat.T = T ? Math.round(T.c * 1000) : 0; if (T) cat.ids["amarracao-t|" + cat.T] = T.id;
    return cat.grade >= 25 ? cat : null;
  }

  /* ================================================= as fiadas de uma parede
     fiadas = [{ par, sig, itens, cobrir }] na ordem de baixo para cima. As vizinhas de mesma `sig` (mesmos vãos) formam uma
     FAIXA, resolvida aos pares; a faixa com mais vãos vai primeiro, porque é a que tem menos liberdade. */
  function resolver(fiadas, cat) {
    var faixas = [], res = new Array(fiadas.length), custo = 0;
    fiadas.forEach(function (f, i) { var u = faixas[faixas.length - 1]; if (u && u.sig === f.sig) u.fim = i; else faixas.push({ sig: f.sig, ini: i, fim: i, n: f.itens.length }); });
    faixas.slice().sort(function (a, b) { return b.n - a.n || a.ini - b.ini; }).forEach(function (fx) {
      var i0 = fx.ini, dois = fx.fim > fx.ini;
      function ext(i) {   /* i = 0 ou 1: a 1ª ou a 2ª fiada do par */
        var e = { viz: [], igual: null, cobrir: fiadas[i0 + i].cobrir }, ult = (fx.fim - fx.ini) % 2;
        if (i === 0 && res[fx.ini - 1]) e.viz.push(res[fx.ini - 1].juntas);
        if (ult === i && res[fx.fim + 1]) e.viz.push(res[fx.fim + 1].juntas);
        [fx.ini - 1, fx.ini - 2, fx.fim + 1, fx.fim + 2].forEach(function (k) { if (!e.igual && res[k] && fiadas[k].par === fiadas[i0 + i].par) e.igual = res[k].juntas; });
        return e;
      }
      var A = grafo(fiadas[i0].itens, cat, ext(0)), B = dois ? grafo(fiadas[i0 + 1].itens, cat, ext(1)) : null, c = caminho(A, B);
      custo += c.custo;
      for (var k = fx.ini; k <= fx.fim; k++) { var im = (k - fx.ini) % 2; res[k] = posicionar(fiadas[k].itens, im ? c.b : c.a, cat); }
    });
    return { fiadas: res, custo: custo };
  }

  /* os itens de uma fiada: pontas (ini, fim = { x, tipo, peca }), cortes = [[x0, x1, tipo]] (vão ou outra parede) e fixas = [x do eixo] (o 54) */
  function itensDe(ini, fim, cortes, fixas, proibido, cat) {
    var j = cat.j, livres = [{ x0: ini.x, x1: fim.x, ini: ini.tipo, fim: fim.tipo, pecaIni: ini.peca, pecaFim: fim.peca }], cobrir = [];
    cortes.forEach(function (c) {
      var n = [];
      livres.forEach(function (t) {
        if (c[1] <= t.x0 || c[0] >= t.x1) { n.push(t); return; }
        if (c[0] > t.x0 + 1) n.push({ x0: t.x0, x1: c[0], ini: t.ini, fim: c[2], pecaIni: t.pecaIni, pecaFim: null });
        if (c[1] < t.x1 - 1) n.push({ x0: c[1], x1: t.x1, ini: c[2], fim: t.fim, pecaIni: null, pecaFim: t.pecaFim });
      });
      livres = n;
    });
    /* a ponta com 54 (parede partida em duas no eixo do T) */
    var out = [];
    livres.forEach(function (t) {
      function fixo(p) { return p === "amarracao-t" ? cat.T : (p === "amarracao-l" && cat.Lfixo ? cat.L : 0); }
      var a = t.pecaIni, b = t.pecaFim, pI = fixo(a), pF = fixo(b);
      if (a === "amarracao-t" || pI || (a && !cat.L)) t.pecaIni = null;   /* família sem 34: a ponta que passa começa com o bloco inteiro mesmo */
      if (b === "amarracao-t" || pF || (b && !cat.L)) t.pecaFim = null;
      if (pI && t.x1 - t.x0 >= pI + 60) { out.push({ fixa: a, c: pI, x0: t.x0, x1: t.x0 + pI, ini: t.ini, fim: "junta", ponta: "ini" }); t = { x0: t.x0 + pI + j, x1: t.x1, ini: "junta", fim: t.fim, pecaFim: t.pecaFim, colado: true }; }
      if (pF && t.x1 - t.x0 >= pF + 60) { out.push({ x0: t.x0, x1: t.x1 - pF - j, ini: t.ini, fim: "junta", pecaIni: t.pecaIni, colado: t.colado }); out.push({ fixa: b, c: pF, x0: t.x1 - pF, x1: t.x1, ini: "junta", colado: true, fim: t.fim, ponta: "fim" }); return; }
      out.push(t);
    });
    livres = out;
    fixas.forEach(function (x) {
      var a = x - cat.T / 2, b = x + cat.T / 2, ok = false;
      if (cat.T && !proibido.some(function (p) { return p[0] < b && p[1] > a; })) livres = [].concat.apply([], livres.map(function (t) {
        if (ok || t.fixa || a < t.x0 - 1 || b > t.x1 + 1) return [t];
        var ga = a - t.x0, gb = t.x1 - b, minA = t.pecaIni ? 350 : 50, minB = t.pecaFim ? 350 : 50;
        if ((ga > 13 && ga < minA) || (gb > 13 && gb < minB)) return [t];   /* o 54 não deixa lugar para a peça da ponta: o encontro fica coberto por bloco comum */
        ok = true; var r = [];
        if (ga > 13) r.push({ x0: t.x0, x1: a - j, ini: t.ini, fim: "junta", pecaIni: t.pecaIni, colado: t.colado });
        r.push({ fixa: "amarracao-t", c: cat.T, x0: a, x1: b, ini: ga > 13 ? "junta" : t.ini, colado: ga > 13 || t.colado, fim: gb > 13 ? "junta" : t.fim });
        if (gb > 13) r.push({ x0: b + j, x1: t.x1, ini: "junta", colado: true, fim: t.fim, pecaFim: t.pecaFim });
        return r;
      }));
      if (!ok) cobrir.push(x);
    });
    return { itens: livres, cobrir: cobrir };
  }

  /* ================================================= OS NÓS DA PLANTA
     paredes = [{ id, p1, p2, l (largura do bloco), T (comprimento da peça de T, ou do inteiro) }] em metros.
     Nó = { tipo: "L"|"T"|"X"|"C", linhas: [ { tipo: "corpo", w, s } | { tipo: "par", a, b } | { tipo: "ponta", a } ] }, a/b = { w, q: "p1"|"p2" } */
  function nos(paredes) {
    var pts = [], out = [];
    function dir(w) { var dx = w.p2.x - w.p1.x, dy = w.p2.y - w.p1.y, L = Math.sqrt(dx * dx + dy * dy) || 1; return { x: dx / L, y: dy / L, L: L }; }
    function paralelas(a, b) { var A = dir(a), B = dir(b); return Math.abs(A.x * B.y - A.y * B.x) < 0.17; }
    function cruz(a, b) {   /* onde os eixos se cruzam (as retas) */
      var A = dir(a), B = dir(b), den = A.x * B.y - A.y * B.x; if (Math.abs(den) < 0.17) return null;
      var t = ((b.p1.x - a.p1.x) * B.y - (b.p1.y - a.p1.y) * B.x) / den, s = ((b.p1.x - a.p1.x) * A.y - (b.p1.y - a.p1.y) * A.x) / den;
      return { x: a.p1.x + A.x * t, y: a.p1.y + A.y * t, sa: t, sb: s, La: A.L, Lb: B.L };
    }
    /* ⚠ 27/12/2026: o encontro é por ALTURA também. Sem isto, com dois pavimentos o canto juntava as quatro paredes num nó só, as de cima
       repetiam as de baixo e saíam com a ponta livre: zero bloco de canto no 3D, na planta e na quantidade do andar de cima. */
    function juntas(a, b) {
      var i1 = a.info, i2 = b.info; if (a === b || !i1 || !i2 || !(i1.H > 0) || !(i2.H > 0)) return true;
      return Math.min(i1.y0 + i1.H, i2.y0 + i2.H) - Math.max(i1.y0, i2.y0) >= Math.min(0.4, Math.min(i1.H, i2.H) / 2) - 1e-6;
    }
    function junta(P, a, qa, sa, b, qb, sb) {   /* acumula no ponto mais perto, entre paredes que se tocam na altura */
      var n = null; pts.forEach(function (o) {
        if (!n && Math.sqrt((o.x - P.x) * (o.x - P.x) + (o.y - P.y) * (o.y - P.y)) < 0.11 && o.r.every(function (r) { return juntas(r.w, a) && juntas(r.w, b); })) n = o;
      });
      if (!n) { n = { x: P.x, y: P.y, r: [] }; pts.push(n); }
      [{ w: a, q: qa, s: sa }, { w: b, q: qb, s: sb }].forEach(function (m) { if (!n.r.some(function (r) { return r.w === m.w; })) n.r.push(m); });
    }
    for (var i = 0; i < paredes.length; i++) for (var k = i + 1; k < paredes.length; k++) {
      var a = paredes[i], b = paredes[k]; if (!juntas(a, b)) continue;
      var X = cruz(a, b);
      if (!X) {   /* colineares: ponta com ponta */
        ["p1", "p2"].forEach(function (qa) { ["p1", "p2"].forEach(function (qb) {
          if (a.solto && b.solto && a.solto[qa] && b.solto[qb]) return;   /* junta de controle: cada lado termina por si, sem bloco atravessando */
          var A = a[qa], B = b[qb]; if (Math.sqrt((A.x - B.x) * (A.x - B.x) + (A.y - B.y) * (A.y - B.y)) < 0.05) junta(A, a, qa, null, b, qb, null);
        }); });
        continue;
      }
      /* a ponta pode ter parado no eixo OU na face da outra: até meia largura + 3 cm */
      var ta = b.l / 2 + 0.03, tb = a.l / 2 + 0.03;
      if (X.sa < -ta || X.sa > X.La + ta || X.sb < -tb || X.sb > X.Lb + tb) continue;
      var qa2 = Math.abs(X.sa) <= ta ? "p1" : (Math.abs(X.sa - X.La) <= ta ? "p2" : null), qb2 = Math.abs(X.sb) <= tb ? "p1" : (Math.abs(X.sb - X.Lb) <= tb ? "p2" : null);
      junta(X, a, qa2, X.sa, b, qb2, X.sb);
    }
    pts.forEach(function (n) {
      var linhas = [];
      n.r.forEach(function (r) {
        var g = linhas.filter(function (g2) { return paralelas(g2[0].w, r.w); })[0];
        if (g) g.push(r); else linhas.push([r]);
      });
      linhas = linhas.map(function (g) {
        var corpo = g.filter(function (r) { return !r.q; })[0];
        if (corpo) return { tipo: "corpo", w: corpo.w, s: sNo(corpo.w, n), l: corpo.w.l };
        /* duas pontas só formam uma parede contínua se saem para lados OPOSTOS do nó */
        if (g.length > 1 && lado(g[0], g[1]) < 0) return { tipo: "par", a: g[0], b: g[1], l: g[0].w.l };
        return { tipo: "ponta", a: g[0], l: g[0].w.l };
      });
      function lado(r1, r2) { var A = fora(r1), B = fora(r2); return A.x * B.x + A.y * B.y; }
      function fora(r) { var d = dir(r.w), s = r.q === "p1" ? 1 : -1; return { x: d.x * s, y: d.y * s }; }
      function peso(l) { return l.tipo === "ponta" ? 1 : 0; }
      linhas.sort(function (p, q) { return peso(p) - peso(q); });
      if (linhas.length === 1) { if (linhas[0].tipo === "par") out.push({ tipo: "C", x: n.x, y: n.y, linhas: linhas, v: 0 }); return; }
      var t = linhas[0].tipo === "ponta" ? "L" : (linhas[1].tipo === "ponta" ? "T" : "X");
      out.push({ tipo: t, x: n.x, y: n.y, linhas: linhas, v: 0 });
    });
    function sNo(w, n) { var d = dir(w); return (n.x - w.p1.x) * d.x + (n.y - w.p1.y) * d.y; }
    out.sNo = sNo;
    andares(out);
    return out;
  }

  /* PAVIMENTO REPETIDO: o encontro de cima segue a amarração do de baixo (mesma 1ª fiada, uma folha só para o andar tipo).
     Segue quando todas as paredes dele têm a irmã igual embaixo: mesmo lugar, mesmo bloco, mesmos vãos (w.chave). Também segue o encontro que
     divide com outro, no mesmo ponto, uma parede de pé-direito duplo: ela não pode passar numa fiada para um e parar para o outro.
     n.segue = { n: o de baixo, inv: a linha que lá é a 1ª aqui é a 2ª } */
  function membrosDo(n) { var r = []; n.linhas.forEach(function (li, i) { [li.w, li.a && li.a.w, li.b && li.b.w].forEach(function (w, j) { if (w) r.push({ w: w, i: i, b: j === 2 }); }); }); return r; }
  function andares(lista) {
    lista.forEach(function (n, k) {
      var M = membrosDo(n), pe = Math.min.apply(null, M.map(function (m) { return m.w.info ? m.w.info.y0 : 0; }));
      for (var j = 0; j < lista.length && !n.segue; j++) {
        var o = lista[j]; if (j === k || o.tipo !== n.tipo || Math.abs(o.x - n.x) > 0.02 || Math.abs(o.y - n.y) > 0.02) continue;
        var O = membrosDo(o), peO = Math.min.apply(null, O.map(function (m) { return m.w.info ? m.w.info.y0 : 0; }));
        if (peO > pe + 0.01 || (peO > pe - 0.01 && j > k)) continue;
        var par = M.map(function (m) { return O.filter(function (q) { return q.w === m.w || (m.w.chave && q.w.chave === m.w.chave); })[0]; });
        var comum = M.map(function (m, i) { return i; }).filter(function (i) { return par[i] && par[i].w === M[i].w; })[0];
        if (comum == null && (O.length !== M.length || par.some(function (q) { return !q; }))) continue;
        var i0 = comum == null ? 0 : comum;
        n.segue = { n: o, inv: n.tipo === "C" ? M[i0].b !== par[i0].b : M[i0].i !== par[i0].i };
      }
    });
  }
  /* de baixo para cima, até a raiz (o 5º andar segue o 4º, que segue o 3º…) */
  function seguir(lista) { lista.forEach(function (n) { var inv = false, r = n, g = 0; while (r.segue && g++ < 200) { if (r.segue.inv) inv = !inv; r = r.segue.n; } if (r !== n) n.v = inv ? 1 - r.v : r.v; }); }

  /* escreve na entrada de cada parede o que o nó manda em cada paridade; v = paridade em que a 1ª linha atravessa */
  function aplicar(lista, porId) {
    seguir(lista);
    Object.keys(porId).forEach(function (id) { var e = porId[id].entrada; e.ini = { tipo: "livre" }; e.fim = { tipo: "livre" }; e.interrupcoes = []; e.fixas = []; e.telas = []; });
    lista.forEach(function (n) {
      if (n.tela) { semBloco(n); return; }
      n.linhas.slice(0, 2).forEach(function (li, i) {
        var ot = n.linhas[1 - i], passa = i === 0 ? n.v : 1 - n.v;
        if (n.tipo === "C") {   /* continuação: a emenda anda 20 cm de uma fiada para a outra */
          var d = 0.0975;
          ponta(n, li.a, passa, d * 2, "C", null, d, -d); ponta(n, li.b, 1 - passa, d * 2, "C", null, d, -d); return;
        }
        if (li.tipo === "corpo") {
          var e = porId[li.w.id].entrada, J = li.w.junta || 0.01;
          e.interrupcoes.push({ x0: li.s - ot.l / 2 - J, x1: li.s + ot.l / 2 + J, paridade: 1 - passa }); e.fixas.push({ x: li.s, paridade: passa, papel: "amarracao-t" });
        } else if (li.tipo === "par") {   /* a 1ª parede leva o 54 inteiro; a 2ª começa depois dele */
          var T = li.a.w.T || 0.39, m = T / 2;
          ponta(n, li.a, passa, ot.l, n.tipo, "amarracao-t", m, -ot.l / 2); ponta(n, li.b, 9, ot.l, n.tipo, null, 0, -ot.l / 2, passa, -m);
        } else ponta(n, li.a, passa, ot.l, n.tipo, "amarracao-l", ot.l / 2, -ot.l / 2);
      });
      sobram(n);
    });
    /* a 3ª direção do encontro: chega na face e, na estrutural, liga por tela */
    function sobram(n) { n.linhas.slice(2).forEach(function (li) { [li.a, li.b].forEach(function (r) { if (r) { ponta(n, r, 9, n.linhas[0].l, n.tipo, null, 0, -n.linhas[0].l / 2); if (n.telaExtra) tela(r.w, r, n.linhas[0], n.telaExtra, n); } }); }); }
    /* ENCONTRO SEM BLOCO DE AMARRAÇÃO (js/alvtela.js): uma linha passa inteira, as outras param na face dela em toda fiada e levam tela */
    function semBloco(n) {
      var mot = n.tela.motivo;
      if (n.tipo === "C") { var q = n.linhas[0], J2 = (q.a.w.junta || 0.01) / 2; ponta(n, q.a, 9, 0, "C", null, 0, J2); ponta(n, q.b, 9, 0, "C", null, 0, J2); tela(q.a.w, q.a, q, mot, n, true, q.b.w); return; }
      var D = n.linhas[n.tela.dom], o = n.linhas[1 - n.tela.dom];
      if (D.tipo === "ponta") ponta(n, D.a, 2, o.l, n.tipo, null, o.l / 2, 0);   /* canto: vai até a face de fora, sem a peça de canto */
      else if (D.tipo === "par") { ponta(n, D.a, 0, D.l, "C", null, 0.0975, -0.0975); ponta(n, D.b, 1, D.l, "C", null, 0.0975, -0.0975); }
      if (o.tipo === "corpo") {
        var J = o.w.junta || 0.01; porId[o.w.id].entrada.interrupcoes.push({ x0: o.s - D.l / 2 - J, x1: o.s + D.l / 2 + J });
        tela(o.w, { s: o.s, sent: 1 }, D, mot, n); tela(o.w, { s: o.s, sent: -1 }, D, mot, n);
      } else [o.a, o.b].forEach(function (r) { if (r) { ponta(n, r, 9, D.l, n.tipo, null, 0, -D.l / 2); tela(r.w, r, D, mot, n); } });
      sobram(n);
    }
    function tela(w, r, D, mot, n, emLinha, outra) {
      var T = global.AlvTela || (typeof require === "function" ? require("./alvtela.js") : null); if (!T) return;
      var ot = outra || (D.w || D.a.w), i1 = w.info || {}, i2 = ot.info || {}, dy = (i2.y0 || 0) - (i1.y0 || 0);
      porId[w.id].entrada.telas.push(T.noEncontro({ s: r.s != null && r.sent ? r.s : lista.sNo(w, n), sent: r.sent || (r.q === "p1" ? 1 : -1), meia: D.l / 2, l: w.l, l2: ot.l, motivo: mot, com: ot.id, emLinha: !!emLinha,
        /* fiadas que não casam: a tela não atravessa, dobra 10 cm na face da outra */
        dobra: Math.abs((i1.a || 0) - (i2.a || 0)) > 0.002 || (i1.a && Math.abs(dy / (i1.a + 0.01) - Math.round(dy / (i1.a + 0.01))) > 0.05), desde: Math.max(0, dy), ate: i2.H ? dy + i2.H : null,
        /* a parede que recebe tem porta ou janela bem no encontro: naquela altura não há onde a tela entrar */
        semY: emLinha ? [] : ((porId[ot.id] && porId[ot.id].entrada.vaos) || []).filter(function (v) { var s2 = lista.sNo(ot, n); return s2 > v.x0 - w.l / 2 && s2 < v.x1 + w.l / 2; }).map(function (v) { return { y0: dy + (v.y0 || 0), y1: dy + v.y1 }; }) }));
    }
    function ponta(n, r, par, t, tipo, peca, eP, eN, parB, eB) {
        var w = r.w, d = lista.sNo(w, n), L = Math.sqrt((w.p2.x - w.p1.x) * (w.p2.x - w.p1.x) + (w.p2.y - w.p1.y) * (w.p2.y - w.p1.y));
        var ate = r.q === "p1" ? -d : d - L;   /* quanto falta (+) ou passa (−) da ponta desenhada até o eixo do encontro */
        var o = { tipo: tipo, passa: par === 2 ? "sempre" : par === 0 ? "par" : (par === 1 ? "impar" : "nunca"), t: t, d: ate, fiadas: [0, 1].map(function (p) {
          if (par === 2) return { e: ate + eP, tipo: "livre", peca: null };
          return p === par ? { e: ate + eP, tipo: "face", peca: peca } : { e: ate + (p === parB ? eB : eN), tipo: "junta", peca: null };
        }) };
        porId[w.id].entrada[r.q === "p1" ? "ini" : "fim"] = o;
    }
  }

  /* a paridade de cada nó pelo menor custo. custoDe(entrada) = custo da parede (AlvAssentamento.custo) */
  function acertarParidades(lista, porId, custoDe) {
    var memo = {}, nosDe = {};
    lista.forEach(function (n, i) { n.linhas.forEach(function (li) { [li.w, li.a && li.a.w, li.b && li.b.w].forEach(function (w) { if (w) { var l = nosDe[w.id] = nosDe[w.id] || []; if (l.indexOf(i) < 0) l.push(i); } }); }); });
    function custoParede(id) {
      var ch = id + ":" + (nosDe[id] || []).map(function (i) { return lista[i].v; }).join("");
      if (memo[ch] == null) memo[ch] = custoDe(porId[id].entrada);
      return memo[ch];
    }
    function vizinhas(i) { return Object.keys(nosDe).filter(function (id) { return nosDe[id].indexOf(i) >= 0; }); }
    function soma(ids) { aplicar(lista, porId); return ids.reduce(function (s, id) { return s + custoParede(id); }, 0); }
    var ids = Object.keys(nosDe), mudou = true, volta = 0;
    function tenta(grupo) {
      var vs = {}; grupo.forEach(function (i) { vizinhas(i).forEach(function (id) { vs[id] = 1; }); }); vs = Object.keys(vs);
      var antes = soma(vs); grupo.forEach(function (i) { lista[i].v = 1 - lista[i].v; });
      if (soma(vs) < antes - 0.5) { mudou = true; return; }
      grupo.forEach(function (i) { lista[i].v = 1 - lista[i].v; });
    }
    /* 1ª passada em ordem de vizinhança: cada nó escolhe olhando só o que já foi escolhido */
    while (mudou && volta++ < 8) {
      mudou = false;
      lista.forEach(function (n, i) { if (!n.segue) tenta([i]); });
      ids.forEach(function (id) { var l = nosDe[id].filter(function (i) { return !lista[i].segue; }); if (l.length > 1) { tenta(l.slice()); for (var a = 0; a < l.length - 1; a++) tenta([l[a], l[a + 1]]); } });
    }
    aplicar(lista, porId);
    return soma(ids);
  }

  var AlvPaginador = { TOL_J: TOL_J, custoJunta: custoJunta, catalogo: catalogo, itensDe: itensDe, resolver: resolver, nos: nos, aplicar: aplicar, acertarParidades: acertarParidades };
  global.AlvPaginador = AlvPaginador;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvPaginador;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
