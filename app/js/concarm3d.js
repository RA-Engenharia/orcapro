/* =====================================================================
 * concarm3d.js — O DETALHAMENTO DO PÓRTICO VIRA FERRO NO LUGAR (motor puro).
 *
 * Pega as `posicoes` do js/concdetalhe.js (as MESMAS do memorial e das
 * pranchas: bitola, quantidade, trecho, ganchos, espaçamento) e escreve o
 * texto `arm` do js/bimarmadura.js em cada viga, pilar e laje que ATENDE.
 * Nada aqui dimensiona: só distribui no espaço o que já saiu do cálculo.
 *
 * ⚠ A quantidade de barras e estribos do 3D é a das posições, uma por uma
 * (o teste confere a soma). Posição sem lugar conhecido é contada e avisada,
 * nunca inventada.
 *
 * ⚠ Peça reprovada ou sem cálculo NÃO recebe ferro e PERDE o antigo: barra
 * desenhada dentro de peça que não passou parece aprovação.
 *
 * Teste: node tools/test-concarm3d.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  var TOPO = { negativa: 1, "negativa-meia-barra": 1, "porta-estribo": 1, "armadura-comprimida": 1 };
  var ORDEM = { "positiva-corrida": 0, "armadura-comprimida": 0, negativa: 1, "negativa-meia-barra": 1, "porta-estribo": 2, "positiva-cortada": 3 };

  function BA() { return dep("BimArmadura", "./bimarmadura.js"); }
  function novaConta() { return { semLugar: 0, barrasSemLugar: 0, cortadas: 0, esperaFora: 0 }; }
  function semLugar(K, p) { K.semLugar++; K.barrasSemLugar += num(p.qtd, 0); }

  /* ---------------------------------------------------------------- VIGA (uma peça = um ou mais tramos do pórtico) */
  /* tramos: [{ det (resultado do detalharTramo), apoios (t.apoios do C2), s0, s1 (posição dos nós ni e nj sobre o eixo da peça, m, a partir da ponta da caixa) }] */
  function ferroViga(c, tramos, K) {
    var M = BA(), itens = [], barras = [], Lc = num(c.comprimento, 0);
    if (!M || !(Lc > 0) || !tramos.length) return "";
    var bwP = 0, hP = 0, cobP = 0, phiTP = 0;
    tramos.forEach(function (tr) {
      var r = tr.det, en = r.entrada, bw = en.bw, h = en.h, cob = en.cob, phiT = en.phiEstribo, sg = tr.s1 >= tr.s0 ? 1 : -1;
      bwP = bw; hP = h; cobP = cob; phiTP = Math.max(phiTP, phiT);
      function X(xcm) { return (tr.s0 + sg * xcm / 100 - Lc / 2) * 1000; }
      var ap = tr.apoios || {};
      r.posicoes.forEach(function (p) {
        if (p.tipo === "estribo") {
          var Ga = arr(p.ganchos)[0], g = Ga ? num(Ga.pontaCm, 5) * 10 : 50;
          arr(p.zonas).forEach(function (z) {
            var passo = z.len / z.n, x0 = X(z.x0 + passo / 2);
            /* o BimArmadura.estribo recebe a linha que o ferro percorre: tiro meia bitola do cobrimento de cada lado */
            itens.push(M.estribo(p.phi, x0, (bw - 2 * cob) * 10 - p.phi, (h - 2 * cob) * 10 - p.phi, cob * 10 + p.phi / 2, 0, [[z.n, sg * passo * 10, 0, 0]], g));
          });
          if (!arr(p.zonas).length) semLugar(K, p);
          return;
        }
        if (p.tipo === "pele") {
          var porFace = Math.round(p.qtd / 2), k, f, yb = cob * 10 + phiT + p.phi / 2, yt = h * 10 - yb, z = bw * 5 - cob * 10 - phiT - p.phi / 2;
          if (!p.trecho) { semLugar(K, p); return; }
          for (f = -1; f <= 1; f += 2) for (k = 0; k < porFace; k++) {
            var y = yb + (yt - yb) * (k + 1) / (porFace + 1);
            itens.push(M.item(p.phi, "P", [[X(p.trecho[0]), y, f * z], [X(p.trecho[1]), y, f * z]]));
          }
          return;
        }
        if (!p.trecho || ORDEM[p.tipo] == null) { semLugar(K, p); return; }
        var x0cm = p.trecho[0], x1cm = p.trecho[1], ext = en.ext || { esq: 0, dir: 0 };
        /* o porta-estribo leva 40 cm de traspasse construtivo de cada lado: na ponta sem continuação ele para no cobrimento do apoio */
        if (p.tipo === "porta-estribo") {
          if (!ap.esq || ap.esq.tipo !== "intermediario") x0cm = Math.max(x0cm, -ext.esq);
          if (!ap.dir || ap.dir.tipo !== "intermediario") x1cm = Math.min(x1cm, en.L + ext.dir);
        }
        var gE = 0, gD = 0;
        arr(p.ganchos).forEach(function (gq) { if (gq.lado === "dir") gD = num(gq.pontaCm, 0); else if (gq.lado === "esq") gE = num(gq.pontaCm, 0); });
        if (p.tipo === "positiva-cortada" && en.gancho) {
          if (x0cm <= -ext.esq + 0.5) gE = en.gancho.esq || 0;
          if (x1cm >= en.L + ext.dir - 0.5) gD = en.gancho.dir || 0;
        }
        var a = X(x0cm), b = X(x1cm), troca = a > b, q;
        for (q = 0; q < p.qtd; q++) barras.push({ p: p, topo: !!TOPO[p.tipo], x0: troca ? b : a, x1: troca ? a : b, g0: (troca ? gD : gE) * 10, g1: (troca ? gE : gD) * 10 });
      });
    });

    /* distribuição na largura e em camadas: os cantos primeiro; quem não cabe sobe (ou desce) uma camada */
    [false, true].forEach(function (topo) {
      var lista = barras.filter(function (b) { return b.topo === topo; });
      if (!lista.length) return;
      var maxPhi = Math.max.apply(null, lista.map(function (b) { return b.p.phi; }));
      var cap = Math.max(2, Math.floor((bwP - 2 * (cobP + phiTP / 10)) / (maxPhi / 10 + 2)) + 1), ordem = [], i;
      for (i = 0; ordem.length < cap; i++) { ordem.push(i); if (ordem.length < cap) ordem.push(cap - 1 - i); }
      lista.sort(function (a, b) { return (ORDEM[a.p.tipo] - ORDEM[b.p.tipo]) || ((b.x1 - b.x0) - (a.x1 - a.x0)) || (a.x0 - b.x0); });
      var camadas = [];
      /* traspasse = duas barras que só se cruzam na ponta: dividem o mesmo lugar, lado a lado */
      function sobra(a, b) { return Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0); }
      function traspasse(a, b) {
        var s = sobra(a, b), pontas = (a.x0 < b.x0 && a.x1 < b.x1) || (b.x0 < a.x0 && b.x1 < a.x1);
        return s > 1 && pontas && s <= Math.max(450, 0.35 * Math.min(a.x1 - a.x0, b.x1 - b.x0));
      }
      lista.forEach(function (b) {
        var m, s, k;
        for (m = 0; m < 20; m++) {
          camadas[m] = camadas[m] || {};
          for (k = 0; k < ordem.length; k++) {
            s = ordem[k];
            var la = camadas[m][s] || [];
            if (la.every(function (o) { return sobra(o, b) <= 1 || traspasse(o, b); })) {
              b.cam = m; b.slot = s; b.lado = 0;
              la.forEach(function (o) { if (traspasse(o, b) && o.lado === 0) b.lado = (o.p.phi + b.p.phi) / 2; });
              la.push(b); camadas[m][s] = la;
              return;
            }
          }
        }
        b.cam = 19; b.slot = ordem[0]; b.lado = 0;
      });
      camadas.forEach(function (cm, m) {
        var usados = Object.keys(cm).map(Number).sort(function (a, b) { return a - b; });
        usados.forEach(function (s, i) {
          cm[s].forEach(function (b) {
            var phi = b.p.phi, meia = bwP * 5 - cobP * 10 - phiTP - phi / 2, z = usados.length === 1 ? 0 : -meia + 2 * meia * i / (usados.length - 1);
            if (b.lado) z += z <= 0 ? b.lado : -b.lado;
            var yMin = cobP * 10 + phiTP + phi / 2, yMax = hP * 10 - yMin, y = topo ? yMax - m * (maxPhi + 20) : yMin + m * (maxPhi + 20);
            var sinal = topo ? -1 : 1, pts = [];
            /* o gancho vai para dentro da peça e nunca passa do cobrimento da outra face */
            function ponta(g) { return Math.max(yMin, Math.min(yMax, y + sinal * g)); }
            if (b.g0) pts.push([b.x0, ponta(b.g0), z]);
            pts.push([b.x0, y, z]); pts.push([b.x1, y, z]);
            if (b.g1) pts.push([b.x1, ponta(b.g1), z]);
            itens.push(M.item(phi, topo ? "S" : "L", pts));
          });
        });
      });
    });
    return M.juntar(itens);
  }

  /* ---------------------------------------------------------------- PILAR (um ou mais lances) */
  /* lances: [{ det (detalharPilar), q (dp.pilares), base (m, a partir do fundo da caixa), acima, abaixo (há continuação), nivel (quantos lances abaixo),
     deCima (o pilar do modelo que continua por cima, quando é outra peça) }] */
  function ferroPilar(c, lances, K) {
    var M = BA(), DT = dep("ConcDetalhe", "./concdetalhe.js"), itens = [], H = num(c.altura, 0) * 1000;
    if (!M || !DT || !(H > 0) || !lances.length) return "";
    lances.forEach(function (l) {
      var r = l.det, q = l.q, en = r.entrada, cob = en.cobrimento * 10, L = en.LCm, base = l.base * 1000, hx = q.secao.hx * 10, hy = q.secao.hy * 10;
      r.posicoes.forEach(function (p) {
        var i, n, a, b, g, yBase;
        if (p.tipo === "longitudinal") {
          var pos = arr(q.armadura && q.armadura.posicoes);
          if (pos.length !== p.qtd) { semLugar(K, p); return; }
          var y0 = l.abaixo ? base : base + cob, y1 = base + p.comprimentoCm * 10, teto = l.acima ? y1 : H - cob;
          /* ⚠ último lance: a barra reta acima do piso não pode furar o topo do pilar */
          if (y1 > teto + 0.5) { y1 = teto; K.cortadas += p.qtd; }
          pos.forEach(function (b2) {
            var topoBarra = y1;
            var x = b2.x * 10, z = b2.y * 10, k = l.nivel % 2 ? p.phi : 0;   /* lance de cima: a barra passa ao lado da espera, por dentro */
            if (k && b2.lado !== "y" && z) z -= z > 0 ? k : -k;
            if (k && b2.lado !== "x" && x) x -= x > 0 ? k : -k;
            /* ⚠ o pilar de cima pode mudar de seção ou de giro: a espera que cairia fora do concreto dele para no topo deste e é avisada
               (a emenda pede dobra ou arranque, que é decisão de projeto — não se desenha dobra que ninguém calculou) */
            if (l.deCima && !cabe(l.deCima, c, x / 1000, z / 1000)) { topoBarra = Math.min(y1, H - cob); K.esperaFora++; }
            itens.push(M.item(p.phi, "L", [[x, y0, z], [x, topoBarra, z]]));
          });
          return;
        }
        if (p.tipo !== "estribo" && p.tipo !== "grampo") { semLugar(K, p); return; }
        var e = q.estribos || {}, s = num(e.s, p.s), nBase = DT.conta(L, s), phi = p.phi, passo = L * 10 / nBase;
        var est = r.posicoes.filter(function (z) { return z.tipo === "estribo"; })[0], nExtra = est ? est.qtd - nBase : 0;
        /* os níveis: os de sempre ao longo do lance e os extras da emenda (9.5.2.4: um a 4φ além de cada ponta, o resto nos terços) */
        var niveis = [[base + passo / 2, nBase]];
        if (nExtra > 0) {
          var l0 = en.l0c * 10, phiL = q.armadura.phi, soltos = [];
          soltos.push(l.abaixo ? base - 4 * phiL : base + cob);
          if (nExtra > 1) soltos.push(base + l0 + 4 * phiL);
          var resto = nExtra - soltos.length, baixo = Math.ceil(resto / 2), alto = resto - baixo;
          for (i = 0; i < baixo; i++) soltos.push(base + l0 / 3 * (i + 0.5) / baixo);
          for (i = 0; i < alto; i++) soltos.push(base + l0 * 2 / 3 + l0 / 3 * (i + 0.5) / alto);
          soltos.forEach(function (y) { niveis.push([Math.max(cob + phi / 2, Math.min(H - cob - phi / 2, y)), 1]); });
        }
        g = (arr(p.ganchos)[0] ? num(p.ganchos[0].pontaCm, 5) * 10 : 50) * 0.7071;
        a = hx / 2 - cob - phi / 2; b = hy / 2 - cob - phi / 2;
        if (p.tipo === "estribo") {
          if (p.qtd !== nBase + Math.max(nExtra, 0)) { semLugar(K, p); return; }
          niveis.forEach(function (nv) {
            var y = nv[0];
            itens.push(M.item(phi, "E", [[-a + g, y, -b + g], [-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b], [-a, y + phi, -b], [-a + g, y + phi, -b + g]], [[nv[1], 0, passo, 0]]));
          });
          return;
        }
        /* GRAMPOS: um em cada barra sem proteção, na direção que atravessa a seção */
        var eixos = {}, lista = [];
        arr(e.semProtecao).forEach(function (sp) {
          var nx = Math.abs(sp.x) / (q.secao.hx / 2), ny = Math.abs(sp.y) / (q.secao.hy / 2), d = ny >= nx ? "x" : "y", v = d === "x" ? sp.x : sp.y, k = d + Math.round(v * 100);
          if (d === p.dir && !eixos[k]) { eixos[k] = 1; lista.push(v * 10); }
        });
        n = lista.length;
        if (!n || n * (nBase + Math.max(nExtra, 0)) !== p.qtd) { semLugar(K, p); return; }
        lista.forEach(function (v) {
          niveis.forEach(function (nv) {
            yBase = nv[0] + phi;
            var pts = p.dir === "x"
              ? [[v + g, yBase, -b + g], [v, yBase, -b], [v, yBase, b], [v + g, yBase, b - g]]
              : [[-a + g, yBase, v + g], [-a, yBase, v], [a, yBase, v], [a - g, yBase, v + g]];
            itens.push(M.item(phi, "E", pts, [[nv[1], 0, passo, 0]]));
          });
        });
      });
    });
    return M.juntar(itens);
  }

  /* o ponto (x, z do referencial da caixa, m) cai dentro da seção do pilar do modelo p? */
  function cabe(p, c, x, z) {
    var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0));
    var dx = num(c.cx, 0) + co * x + si * z - p.cx, dz = num(c.cz, 0) - si * x + co * z - p.cz, C = Math.cos(p.rotY), S = Math.sin(p.rotY);
    return Math.abs(dx * C - dz * S) <= p.comp / 2 - 0.005 && Math.abs(dx * S + dz * C) <= p.esp / 2 - 0.005;
  }

  /* ---------------------------------------------------------------- LAJE */
  /* a mesma geometria de bordas do detalhamento (x1,x2 = bordas longas; y1,y2 = curtas), no plano do mundo */
  function geomLaje(lm) {
    var p = arr(lm.poli), ed = arr(lm.ed); if (p.length !== 4 || ed.length !== 4) return null;
    var Ls = ed.map(function (e) { return e.L; }), curtas = Ls[0] <= Ls[1] ? [0, 2] : [1, 3], longas = Ls[0] <= Ls[1] ? [1, 3] : [0, 2], mapa = { x1: longas[0], x2: longas[1], y1: curtas[0], y2: curtas[1] }, E = {}, cen = [0, 0];
    p.forEach(function (q) { cen[0] += q.x / 4; cen[1] += q.z / 4; });
    Object.keys(mapa).forEach(function (k) {
      var i = mapa[k], a = p[i], b = p[(i + 1) % 4], dx = b.x - a.x, dz = b.z - a.z, L = Math.sqrt(dx * dx + dz * dz) || 1, m = [(a.x + b.x) / 2, (a.z + b.z) / 2];
      var t = [dx / L, dz / L], n = [-t[1], t[0]];
      if (n[0] * (cen[0] - m[0]) + n[1] * (cen[1] - m[1]) < 0) n = [-n[0], -n[1]];
      E[k] = { a: [a.x, a.z], m: m, t: t, n: n, L: L, apoios: arr(ed[i].apoios).length, engastada: ed[i].tipo === "engastada" };
    });
    function un(a, b) { var dx = b[0] - a[0], dz = b[1] - a[1], d = Math.sqrt(dx * dx + dz * dz) || 1; return [dx / d, dz / d, d]; }
    var ux = un(E.x1.m, E.x2.m), uy = un(E.y1.m, E.y2.m);
    return { E: E, ux: [ux[0], ux[1]], uy: [uy[0], uy[1]], lx: ux[2], ly: uy[2] };
  }

  /* det = detalharLaje; g = gDeLajeModelo; lm = laje do modelo do pórtico */
  function ferroLaje(c, det, g, lm, K) {
    var M = BA(), G = geomLaje(lm), itens = [];
    if (!M || !G || !det || !det.entrada || !g) return "";
    var en = det.entrada, h = en.h * 10, cP = en.cobrimentoPos * 10, cN = en.cobrimentoNeg * 10, bwM = num(g.bwCm, 15) / 100, bd = g.bordas || {};
    var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0));
    function bwDe(ref) { var b = bd[ref] || {}; return num(b.bwCm, bwM * 100) / 100; }
    /* mundo (m) → referencial da caixa (mm) */
    function loc(P, y) { var dx = P[0] - num(c.cx, 0), dz = P[1] - num(c.cz, 0); return [(dx * co - dz * si) * 1000, y, (dx * si + dz * co) * 1000]; }
    function locV(v, d) { return [(v[0] * co - v[1] * si) * d * 1000, 0, (v[0] * si + v[1] * co) * d * 1000]; }
    function av(P, v, d) { return [P[0] + v[0] * d, P[1] + v[1] * d]; }
    var phiXpos = 0, phiXneg = 0, phiNegB = 0;
    det.posicoes.forEach(function (p) {
      if ((p.tipo === "positiva" || p.tipo === "distribuicao") && p.dir === "x") phiXpos = Math.max(phiXpos, p.phi);
      if (p.tipo === "negativa-balanco") phiNegB = Math.max(phiNegB, p.phi);
      if ((p.tipo === "negativa" || p.tipo === "negativa-borda") && p.borda && p.borda.charAt(0) === "x") phiXneg = Math.max(phiXneg, p.phi);
    });
    /* n barras iguais, repartidas entre w0 e w1 ao longo de v */
    function serie(p, tipo, pts, v, w0, w1) {
      var n = p.qtd, passo = (w1 - w0) / n, d0 = locV(v, w0 + passo / 2), d = locV(v, passo);
      itens.push(M.item(p.phi, tipo, pts.map(function (q) { return [q[0] + d0[0], q[1], q[2] + d0[2]]; }), [[n, d[0], 0, d[2]]]));
    }
    function apoio() { return G.E.x2.apoios && !G.E.x1.apoios ? G.E.x2 : G.E.x1; }   /* balanço: a borda que tem viga */
    det.posicoes.forEach(function (p) {
      if (!(p.qtd > 0)) return;
      var comp = p.comprimentoCm / 100, y, y2, ref, e, reto, A, B, gk, meio;
      if ((p.tipo === "positiva" || p.tipo === "distribuicao") && p.trecho) {
        var dir = p.dir === "y" ? "y" : "x", u = dir === "x" ? G.ux : G.uy, v = dir === "x" ? G.uy : G.ux, o = dir === "x" ? G.E.x1.m : G.E.y1.m, span = dir === "x" ? G.ly : G.lx;
        y = cP + (dir === "x" ? p.phi / 2 : phiXpos + p.phi / 2);
        A = av(o, u, p.trecho[0] / 100); B = av(o, u, p.trecho[1] / 100);
        serie(p, "L", [loc(A, y), loc(B, y)], v, -span / 2 + bwDe(dir === "x" ? "y1" : "x1") / 2, span / 2 - bwDe(dir === "x" ? "y2" : "x2") / 2);
        return;
      }
      if (p.tipo === "distribuicao") {   /* balanço: ao longo do apoio, em cima, por baixo da negativa */
        e = apoio(); y = h - cN - phiNegB - p.phi / 2; meio = e.m;
        A = av(meio, e.t, -comp / 2); B = av(meio, e.t, comp / 2);
        serie(p, "S", [loc(A, y), loc(B, y)], e.n, 0, G.lx - cN / 1000);
        return;
      }
      if (p.tipo === "anticolapso") {
        e = apoio(); y = cP + p.phi / 2;
        A = av(e.m, e.n, G.lx - cP / 1000); B = av(A, e.n, -comp);
        serie(p, "L", [loc(A, y), loc(B, y)], e.t, -e.L / 2 + bwM / 2, e.L / 2 - bwM / 2);
        return;
      }
      if (p.tipo === "negativa-balanco") {
        e = apoio(); y = h - cN - p.phi / 2; gk = arr(p.ganchos)[0] ? num(p.ganchos[0].pontaCm, 0) : 0; reto = Math.max(comp - gk / 100, 0.2);
        A = av(e.m, e.n, G.lx - cN / 1000); B = av(A, e.n, -reto); y2 = Math.max(cP + p.phi / 2, y - gk * 10);
        serie(p, "S", [loc(A, y2), loc(A, y), loc(B, y)], e.t, -e.L / 2 + bwM / 2, e.L / 2 - bwM / 2);
        return;
      }
      if ((p.tipo === "negativa" || p.tipo === "negativa-borda") && G.E[p.borda]) {
        ref = p.borda; e = G.E[ref];
        y = h - cN - (ref.charAt(0) === "x" ? 0 : phiXneg) - p.phi / 2;
        var ga = arr(p.ganchos), gPropria, gVizinha, ida, volta, bw = bwDe(ref);
        if (p.tipo === "negativa") {
          gPropria = ga[0] ? num(ga[0].pontaCm, 0) : 0; gVizinha = ga[1] ? num(ga[1].pontaCm, 0) : 0;
          reto = Math.max(comp - (gPropria + gVizinha) / 100, 0.2);
          volta = reto / 3; ida = 2 * reto / 3;   /* 2/3 para dentro desta laje, 1/3 para a vizinha (arranjo 3) */
        } else {
          gPropria = 0; gVizinha = Math.max((h - cP - cN) / 10, 0);
          reto = Math.max(comp - gVizinha / 100, 0.2);
          volta = bw / 2 - cN / 1000; ida = reto - volta;
        }
        A = av(e.m, e.n, -volta); B = av(e.m, e.n, ida);
        var pts = [], yMin = cP + p.phi / 2;
        if (gVizinha) pts.push(loc(A, Math.max(yMin, y - gVizinha * 10)));
        pts.push(loc(A, y)); pts.push(loc(B, y));
        if (gPropria) pts.push(loc(B, Math.max(yMin, y - gPropria * 10)));
        /* ao longo da borda, de face a face (ou só o trecho desta posição) */
        var w0 = bwM / 2, w1 = e.L - bwM / 2;
        if (p.iniBordaCm != null) {
          var cota = arr(p.trechosBorda).reduce(function (s, t) { return s + t.cotaCm; }, 0) / 100;
          w0 = Math.max(w0, p.iniBordaCm / 100); w1 = Math.min(w1, p.iniBordaCm / 100 + cota);
        }
        serie(p, "S", pts, e.t, w0 - e.L / 2, w1 - e.L / 2);
        return;
      }
      semLugar(K, p);
    });
    return M.juntar(itens);
  }

  /* ---------------------------------------------------------------- O CÁLCULO INTEIRO → UM LOTE */
  /* estado = o do editor (o mesmo que foi calculado); r = resultado do ConcCalcular (com r.motor).
     Devolve { ok, ops, resumo: { pecas, barras, kg, semLugar, barrasSemLugar, cortadas, grandes }, det } — ops só do que MUDA. */
  function doCalculo(estado, r) {
    var M = BA(), DT = dep("ConcDetalhe", "./concdetalhe.js"), CM = dep("ConcMemorial", "./concmemorial.js");
    var out = { ok: false, ops: [], resumo: { pecas: 0, barras: 0, kg: 0, semLugar: 0, barrasSemLugar: 0, cortadas: 0, esperaFora: 0, grandes: 0 }, det: null, textos: {} };
    var pac = CM && r && CM.pacoteDe ? CM.pacoteDe(r) : null;
    if (!M || !DT || !pac) return out;
    var an = pac.an, mod = an.modelo, lj = arr(pac.lajes).map(function (L) { return { res: L.res, lm: L.lm, g: L.lm ? DT.gDeLajeModelo(an, L.lm) : null }; }).filter(function (x) { return x.g; });
    var det = DT.detalharDeAnalise(an, pac.dv, pac.dp, lj, { caa: pac.projeto && pac.projeto.caa });
    out.det = det;
    var caixas = {}, K = novaConta(), texto = {}, noModelo = {};
    arr(estado && estado.caixas).forEach(function (c) { if (c && c.id != null) caixas[String(c.id)] = c; });
    arr(r.pecas).forEach(function (p) { noModelo[String(p.id)] = p.estado; });
    function aprovada(id) { return noModelo[id] === "ok" || noModelo[id] === "fora-norma"; }   /* fora-norma = pilar de 12 a 14 cm que o responsável liberou: foi dimensionado */
    var barra = {}, no = {};
    arr(mod.barras).forEach(function (b) { barra[b.id] = b; });
    arr(mod.nos).forEach(function (n) { no[n.id] = n; });

    /* VIGAS: todos os tramos da peça têm de atender e ter detalhamento */
    var dvDe = {}, detDe = {};
    arr(pac.dv && pac.dv.vigas).forEach(function (v) { dvDe[v.id] = v; });
    arr(det.vigas).forEach(function (d) { detDe[d.id] = d; });
    var tramosDe = {};
    arr(mod.barras).forEach(function (b) { if (b.tipo === "viga" && !b.rigida) (tramosDe[b.peca] || (tramosDe[b.peca] = [])).push(b); });
    Object.keys(tramosDe).forEach(function (id) {
      var c = caixas[id]; if (!c || c.arco || !aprovada(id)) return;
      var rot = num(c.rotY, 0), ux = Math.cos(rot), uz = -Math.sin(rot), ax = num(c.cx, 0) - num(c.comprimento, 0) / 2 * ux, az = num(c.cz, 0) - num(c.comprimento, 0) / 2 * uz, todos = [];
      var passou = tramosDe[id].every(function (b) {
        var v = dvDe[b.id], d = detDe[b.id], ni = no[b.ni], nj = no[b.nj];
        if (!v || !d || !ni || !nj || CM.reprovada(v, "viga")) return false;
        todos.push({ det: d, apoios: v.tramos[0] && v.tramos[0].apoios, s0: (ni.x - ax) * ux + (ni.z - az) * uz, s1: (nj.x - ax) * ux + (nj.z - az) * uz });
        return true;
      });
      if (passou) texto[id] = ferroViga(c, todos, K);
    });

    /* PILARES: cada lance é uma barra do pórtico */
    var lancesDe = {}, qDe = {}, dpDe = {};
    arr(pac.dp && pac.dp.pilares).forEach(function (q) { qDe[q.id] = q; });
    arr(det.pilares).forEach(function (d) { dpDe[d.id] = d; });
    arr(mod.barras).forEach(function (b) { if (b.tipo === "pilar") (lancesDe[b.peca] || (lancesDe[b.peca] = [])).push(b); });
    var pils = mod.pecas && mod.pecas.pilares ? mod.pecas.pilares : {};
    function vizinho(id, emCima) {
      var p = pils[id], achou = null;
      if (p) Object.keys(pils).forEach(function (k) {
        var o = pils[k];
        if (k !== id && Math.abs(o.cx - p.cx) < 0.05 && Math.abs(o.cz - p.cz) < 0.05 && Math.abs(emCima ? o.base - p.top : o.top - p.base) < 0.05) achou = k;
      });
      return achou;
    }
    function lancesAbaixo(id) { var n = 0, k = id; while (n < 60 && (k = vizinho(k, false))) n += (lancesDe[k] || []).length; return n; }
    Object.keys(lancesDe).forEach(function (id) {
      var c = caixas[id]; if (!c || !aprovada(id)) return;
      var fundo = num(c.cy, 0) - num(c.altura, 0) / 2, abaixoDaPeca = lancesAbaixo(id), deCima = vizinho(id, true), temCima = !!deCima, temBaixo = !!vizinho(id, false);
      var bs = lancesDe[id].slice().sort(function (a, b) { return Math.min(no[a.ni].y, no[a.nj].y) - Math.min(no[b.ni].y, no[b.nj].y); }), todos = [];
      var passou = bs.every(function (b, i) {
        var q = qDe[b.id], d = dpDe[b.id];
        if (!q || !d || CM.reprovada(q, "pilar")) return false;
        todos.push({ det: d, q: q, base: Math.min(no[b.ni].y, no[b.nj].y) - fundo, acima: temCima || i < bs.length - 1, abaixo: temBaixo || i > 0, nivel: abaixoDaPeca + i, deCima: temCima && i === bs.length - 1 ? pils[deCima] : null });
        return true;
      });
      if (passou) texto[id] = ferroPilar(c, todos, K);
    });

    /* LAJES */
    var dlDe = {};
    arr(det.lajes).forEach(function (d) { dlDe[d.id] = d; });
    lj.forEach(function (L) {
      var id = String(L.res.id), c = caixas[id];
      if (!c || !aprovada(id) || !dlDe[id] || CM.reprovada(L.res, "laje")) return;
      texto[id] = ferroLaje(c, dlDe[id], L.g, L.lm, K);
    });

    /* só grava o que muda; só tira ferro de peça que ESTE cálculo olhou */
    Object.keys(noModelo).forEach(function (id) {
      var c = caixas[id]; if (!c) return;
      var t = texto[id] || "", de = M.medidas(c), tem = c.armadura;
      if (t && !M.validaOp(M.op(id, t, de))) { out.resumo.grandes++; t = ""; }   /* passou do tamanho que o modelo guarda: melhor sem ferro que com ferro pela metade */
      if (t) {
        var rs = M.resumo(t);
        out.resumo.pecas++; out.resumo.barras += rs.barras; out.resumo.kg += rs.kg; out.textos[id] = t;
        if (!tem || tem.arm !== t || tem.de !== de) out.ops.push(M.op(id, t, de));
      } else if (tem) out.ops.push(M.op(id, null));
    });
    out.resumo.kg = Math.round(out.resumo.kg * 10) / 10;
    out.resumo.semLugar = K.semLugar; out.resumo.barrasSemLugar = K.barrasSemLugar; out.resumo.cortadas = K.cortadas; out.resumo.esperaFora = K.esperaFora;
    out.ok = true;
    return out;
  }

  var ConcArm3D = { doCalculo: doCalculo, ferroViga: ferroViga, ferroPilar: ferroPilar, ferroLaje: ferroLaje, geomLaje: geomLaje };
  global.ConcArm3D = ConcArm3D;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcArm3D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
