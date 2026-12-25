/* =====================================================================
 * bimuniao3d.js — O CONTORNO DA PAREDE NO 3D, motor PURO (24/12/2026).
 *
 * Pedido do RT da RA (24/12/2026): "no 3D, as paredes estão criando linhas como
 * se estivesse dividindo a parede em vários segmentos. E não é assim que
 * acontece. As linhas são nos cantos, delimitações de ambiente."
 *
 * O QUE ACONTECIA: a parede é desenhada em PEDAÇOS (js/bimarq.js pecasParede):
 * um prisma de cada lado do vão, um embaixo do peitoril, um em cima da verga, e
 * um corte em cada encontro com outra parede. As linhas de contorno saíam de
 * cada prisma em separado, e a junta entre dois pedaços do MESMO pano virava um
 * risco do piso ao teto ao lado de toda porta e janela. A planta já junta os
 * pedaços desde 09/10/2026 (js/bimuniao.js); o 3D não juntava.
 *
 * O QUE ESTÁ AQUI: dados os prismas da parede e os das vizinhas que encostam
 * nela, devolve só as arestas da UNIÃO: canto de parede, contorno do vão, topo,
 * pé e a troca de tipo de parede no mesmo pano. A junta entre pedaços e a
 * emenda de duas paredes iguais em linha não são arestas de nada.
 *
 * COMO DECIDE: cada aresta de cada prisma é partida onde outro prisma começa ou
 * termina; no meio de cada pedaço olha-se a MATÉRIA em volta (24 direções, a
 * 1 mm da aresta). Matéria em meia volta = o pano continua reto, não há canto.
 * Volta inteira = está dentro da parede. Qualquer outra fatia (90°, 270°…) é
 * canto de verdade. É a definição de aresta de um sólido, então vale para vão,
 * L, T, X, meia-esquadria, oitão e parede curva sem um caso para cada um.
 *
 * ⚠ A parede "não unir" entra SEM vizinhas: a pessoa pediu a junta à vista.
 *
 * Node: node tools/test-bimuniao3d.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var RAIO = 1e-3;        /* a sonda: 1 mm. Menor que o menor vão/sobra de parede e 1.000 × maior que o arredondamento (1e-6) */
  var NDIR = 24;          /* uma amostra a cada 15°, deslocada de 7,5°: nenhuma cai em cima de face a 0°, 45° ou 90° */
  var FOLGA_RETO = 1;     /* ± 1 amostra (22,5°) ainda é "pano reto": a mesma régua de 25° das arestas do programa — a corda da parede curva não vira risco */
  var TOL = 1e-4;         /* 0,1 mm: pontos iguais */
  var MIN_SEG = 2e-3;     /* pedaço menor que 2 mm não é linha */

  function arr(x) { return Array.isArray(x) ? x : []; }

  /* prisma vertical de base poligonal: { pts:[[x,z]…], y0, ytopo:[…] ou número, k: assinatura do tipo } */
  function preparar(p) {
    var P = [], T = [], i, q, n0 = arr(p && p.pts).length;
    if (n0 < 3) return null;
    for (i = 0; i < n0; i++) {
      q = p.pts[i];
      var yt = Array.isArray(p.ytopo) ? p.ytopo[i] : p.ytopo, u = P.length ? P[P.length - 1] : null;
      if (u && Math.abs(u[0] - q[0]) < 1e-6 && Math.abs(u[1] - q[1]) < 1e-6) continue;   /* a ponta em bico repete o vértice */
      P.push([+q[0], +q[1]]); T.push(+yt);
    }
    if (P.length > 2 && Math.abs(P[0][0] - P[P.length - 1][0]) < 1e-6 && Math.abs(P[0][1] - P[P.length - 1][1]) < 1e-6) { P.pop(); T.pop(); }
    var n = P.length; if (n < 3) return null;
    var A = 0; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; }
    if (Math.abs(A) < 1e-10) return null;
    var sg = A > 0 ? 1 : -1, o = { P: P, T: T, y0: +p.y0, k: p.k == null ? "" : String(p.k), n: n, L: [], conv: true,
      x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y1: -Infinity };
    for (i = 0; i < n; i++) {
      var c = P[i], d = P[(i + 1) % n], dx = d[0] - c[0], dz = d[1] - c[1], h = Math.sqrt(dx * dx + dz * dz) || 1;
      o.L.push([-dz / h * sg, dx / h * sg, (dz * c[0] - dx * c[1]) / h * sg]);   /* a·x + b·z + c > 0 = dentro */
      if (c[0] < o.x0) o.x0 = c[0]; if (c[0] > o.x1) o.x1 = c[0]; if (c[1] < o.z0) o.z0 = c[1]; if (c[1] > o.z1) o.z1 = c[1];
      if (T[i] > o.y1) o.y1 = T[i];
    }
    for (i = 0; i < n && o.conv; i++) for (var j = 0; j < n; j++) if (o.L[i][0] * P[j][0] + o.L[i][1] * P[j][1] + o.L[i][2] < -1e-5) { o.conv = false; break; }
    /* o topo é um plano (a parede tem topo linear por fatia): os três vértices que mais se afastam */
    var m = 0, tr = null, i1, i2;
    for (i1 = 1; i1 < n - 1; i1++) for (i2 = i1 + 1; i2 < n; i2 += Math.max(1, Math.floor(n / 8))) {
      var s = Math.abs((P[i1][0] - P[0][0]) * (P[i2][1] - P[0][1]) - (P[i2][0] - P[0][0]) * (P[i1][1] - P[0][1]));
      if (s > m) { m = s; tr = [0, i1, i2]; }
    }
    o.top = [0, 0, o.y1];
    if (tr) {
      var A0 = P[tr[0]], A1 = P[tr[1]], A2 = P[tr[2]], ux = A1[0] - A0[0], uz = A1[1] - A0[1], vx = A2[0] - A0[0], vz = A2[1] - A0[1], den = ux * vz - vx * uz;
      var du = T[tr[1]] - T[tr[0]], dv = T[tr[2]] - T[tr[0]], tb = (du * vz - dv * uz) / den, tc = (dv * ux - du * vx) / den;
      if (Math.abs(tb) < 1e-9) tb = 0; if (Math.abs(tc) < 1e-9) tc = 0;
      o.top = [tb, tc, T[tr[0]] - tb * A0[0] - tc * A0[1]];
    }
    return o;
  }
  function dentro(o, x, y, z) {
    if (x < o.x0 || x > o.x1 || z < o.z0 || z > o.z1 || y <= o.y0 || y > o.y1) return false;
    if (y >= o.top[0] * x + o.top[1] * z + o.top[2]) return false;
    var i, l;
    if (o.conv) { for (i = 0; i < o.n; i++) { l = o.L[i]; if (l[0] * x + l[1] * z + l[2] <= 0) return false; } return true; }
    var dn = false, P = o.P, j = o.n - 1;
    for (i = 0; i < o.n; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) dn = !dn;
    return dn;
  }

  /* o que há em volta do ponto M, no plano perpendicular a D: "canto" (aresta de verdade), "tipo" (o pano segue reto,
     mas troca de tipo de parede) ou "" (junta de pedaços, dentro da matéria ou no ar) */
  var COS = [], SEN = [];
  (function () { for (var i = 0; i < NDIR; i++) { var a = (i + 0.5) * 2 * Math.PI / NDIR; COS.push(Math.cos(a) * RAIO); SEN.push(Math.sin(a) * RAIO); } })();
  function classe(M, D, perto, dono) {
    var ax, ay, az, bx, by, bz;
    if (Math.abs(D[1]) > 0.999999) { ax = dono.L[0][0]; ay = 0; az = dono.L[0][1]; bx = -az; by = 0; bz = ax; }
    else {
      /* a = "para cima", tirado o que segue a aresta; b = D × a */
      ax = -D[1] * D[0]; ay = 1 - D[1] * D[1]; az = -D[1] * D[2];
      var h = Math.sqrt(ax * ax + ay * ay + az * az); ax /= h; ay /= h; az /= h;
      bx = D[1] * az - D[2] * ay; by = D[2] * ax - D[0] * az; bz = D[0] * ay - D[1] * ax;
    }
    var oc = [], n = 0, i, k;
    for (i = 0; i < NDIR; i++) {
      var x = M[0] + COS[i] * ax + SEN[i] * bx, y = M[1] + COS[i] * ay + SEN[i] * by, z = M[2] + COS[i] * az + SEN[i] * bz, de = null;
      for (k = 0; k < perto.length; k++) if (dentro(perto[k], x, y, z)) { de = perto[k].k; if (de === dono.k) break; }
      oc.push(de); if (de !== null) n++;
    }
    if (!n || n >= NDIR - 1) return "";
    var ini = -1, trocas = 0;
    for (i = 0; i < NDIR; i++) { var an = oc[(i + NDIR - 1) % NDIR]; if ((oc[i] === null) !== (an === null)) { trocas++; if (oc[i] !== null) ini = i; } }
    if (trocas > 2) return "canto";   /* dois sólidos que só se tocam na aresta */
    if (Math.abs(n - NDIR / 2) > FOLGA_RETO) return "canto";
    return oc[ini] === oc[(ini + n - 1) % NDIR] ? "" : "tipo";
  }

  function arestasDoPrisma(o) {
    var out = [], i, n = o.n;
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n, a = o.P[i], b = o.P[j];
      out.push([[a[0], o.y0, a[1]], [b[0], o.y0, b[1]]], [[a[0], o.T[i], a[1]], [b[0], o.T[j], b[1]]]);
      if (o.T[i] - o.y0 > MIN_SEG) out.push([[a[0], o.y0, a[1]], [a[0], o.T[i], a[1]]]);
    }
    return out;
  }

  /* as arestas da união que pertencem aos prismas `meus` (os `vizinhos` só informam o que está encostado).
     → [{ a:[x,y,z], b:[x,y,z], de: índice do prisma de origem }] */
  function linhas(meus, vizinhos) {
    var Me = arr(meus).map(function (p, i) { var o = preparar(p); if (o) o.i = i; return o; }).filter(Boolean);
    if (!Me.length) return [];
    var todos = Me.concat(arr(vizinhos).map(function (p) { return p && p.L ? p : preparar(p); }).filter(Boolean)), segs = [], F = 3 * RAIO;
    Me.forEach(function (o) {
      var junto = todos.filter(function (q) { return q.x0 <= o.x1 + F && q.x1 >= o.x0 - F && q.z0 <= o.z1 + F && q.z1 >= o.z0 - F && q.y0 <= o.y1 + F && q.y1 >= o.y0 - F; });
      arestasDoPrisma(o).forEach(function (e) {
        var a = e[0], b = e[1], D = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], C = Math.sqrt(D[0] * D[0] + D[1] * D[1] + D[2] * D[2]);
        if (C < MIN_SEG) return;
        D[0] /= C; D[1] /= C; D[2] /= C;
        var ex0 = Math.min(a[0], b[0]) - F, ex1 = Math.max(a[0], b[0]) + F, ey0 = Math.min(a[1], b[1]) - F, ey1 = Math.max(a[1], b[1]) + F, ez0 = Math.min(a[2], b[2]) - F, ez1 = Math.max(a[2], b[2]) + F;
        var perto = junto.filter(function (q) { return q.x0 <= ex1 && q.x1 >= ex0 && q.z0 <= ez1 && q.z1 >= ez0 && q.y0 <= ey1 && q.y1 >= ey0; });
        var ts = [0, C];
        function corta(da, db) { if ((da > 0) !== (db > 0) && Math.abs(da - db) > 1e-9) { var t = da / (da - db) * C; if (t > TOL && t < C - TOL) ts.push(t); } }
        perto.forEach(function (q) {
          for (var i = 0; i < q.n; i++) { var l = q.L[i]; corta(l[0] * a[0] + l[1] * a[2] + l[2], l[0] * b[0] + l[1] * b[2] + l[2]); }
          corta(a[1] - q.y0, b[1] - q.y0);
          corta(a[1] - (q.top[0] * a[0] + q.top[1] * a[2] + q.top[2]), b[1] - (q.top[0] * b[0] + q.top[1] * b[2] + q.top[2]));
        });
        ts.sort(function (x, y) { return x - y; });
        var ini = null, fim = null, i;
        function fecha() { if (ini !== null && fim - ini >= MIN_SEG) segs.push({ a: [a[0] + D[0] * ini, a[1] + D[1] * ini, a[2] + D[2] * ini], b: [a[0] + D[0] * fim, a[1] + D[1] * fim, a[2] + D[2] * fim], de: o.i }); ini = null; }
        for (i = 0; i + 1 < ts.length; i++) {
          var t0 = ts[i], t1 = ts[i + 1]; if (t1 - t0 < 1e-7) continue;
          /* lasca menor que a sonda: não decide nada, segue o que vinha (não abre nem fecha linha) */
          if (t1 - t0 < 2 * RAIO && ts.length > 2) { if (ini !== null) fim = t1; continue; }
          var m = (t0 + t1) / 2;
          if (classe([a[0] + D[0] * m, a[1] + D[1] * m, a[2] + D[2] * m], D, perto, o)) { if (ini === null) ini = t0; fim = t1; } else fecha();
        }
        fecha();
      });
    });
    return emendar(segs);
  }

  /* junta os pedaços em linha (o topo da parede vem em um pedaço por fatia) e tira os repetidos: sobra UMA linha por aresta,
     então a ponta e o meio dela são os da parede (é o que o encaixe do cursor lê) */
  function emendar(S) {
    var i, j;
    S = S.map(function (s) {
      var d = [s.b[0] - s.a[0], s.b[1] - s.a[1], s.b[2] - s.a[2]], c = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
      d = [d[0] / c, d[1] / c, d[2] / c];
      if (d[0] < -1e-6 || (Math.abs(d[0]) <= 1e-6 && (d[1] < -1e-6 || (Math.abs(d[1]) <= 1e-6 && d[2] < 0)))) d = [-d[0], -d[1], -d[2]];
      return { a: s.a, b: s.b, de: s.de, d: d };
    });
    var fora = [];
    for (i = 0; i < S.length; i++) {
      if (fora[i]) continue;
      var s = S[i], mudou = true;
      while (mudou) {
        mudou = false;
        for (j = i + 1; j < S.length; j++) {
          if (fora[j]) continue;
          var q = S[j];
          if (Math.abs(s.d[0] * q.d[0] + s.d[1] * q.d[1] + s.d[2] * q.d[2]) < 0.9999995) continue;
          /* q na reta de s? (as duas pontas a menos de 0,1 mm dela) e encostado ou por cima */
          var ta = proj(s, q.a), tb = proj(s, q.b), t1 = proj(s, s.b);
          if (ta.fora > TOL || tb.fora > TOL) continue;
          var lo = Math.min(ta.t, tb.t), hi = Math.max(ta.t, tb.t), s0 = Math.min(0, t1.t), s1 = Math.max(0, t1.t);
          if (lo > s1 + 2 * TOL || hi < s0 - 2 * TOL) continue;
          var pts = [[0, s.a], [t1.t, s.b], [ta.t, q.a], [tb.t, q.b]].sort(function (x, y) { return x[0] - y[0]; });
          s.a = pts[0][1]; s.b = pts[3][1]; if (q.de < s.de) s.de = q.de;
          fora[j] = true; mudou = true;
        }
      }
    }
    return S.filter(function (_, k) { return !fora[k]; }).map(function (s) { return { a: s.a, b: s.b, de: s.de }; });
  }
  function proj(s, p) {
    var v = [p[0] - s.a[0], p[1] - s.a[1], p[2] - s.a[2]], t = v[0] * s.d[0] + v[1] * s.d[1] + v[2] * s.d[2];
    var x = v[0] - s.d[0] * t, y = v[1] - s.d[1] * t, z = v[2] - s.d[2] * t;
    return { t: t, fora: Math.sqrt(x * x + y * y + z * z) };
  }

  /* ------------------------------------------------------------------ as paredes do modelo
   * CONTEXTO de uma reconstrução da cena: as paredes, os vãos de cada uma e as peças (calculadas uma vez por parede).
   * novo(caixas, pecasDe, chave): pecasDe(c) → [{pts,y0,ytopo}…]; chave(c) → a assinatura do tipo (js/bimuniao.js). */
  function faixaDe(c) {
    if (!c || !(c.comprimento > 0)) return null;
    var r = c.comprimento / 2 + (c.espessura || 0) * 2 + 0.05;   /* a ponta estica até a face da outra: folga de duas espessuras */
    var co = Math.abs(Math.cos(c.rotY || 0)), si = Math.abs(Math.sin(c.rotY || 0)), h = (c.espessura || 0) + 0.02;
    /* parede curva: a caixa da corda com a flecha para qualquer lado (a flecha nunca passa do comprimento da corda sem dar a volta: 2 × serve de teto) */
    var ex = c.arco ? 2 * r : r * co + h * si, ez = c.arco ? 2 * r : r * si + h * co, topo = c.cy + (c.altura || 0) / 2;
    arr(c.topo).forEach(function (s) { if (isFinite(s.a)) topo = Math.max(topo, s.a + Math.abs(s.b || 0) * r); });
    return { c: c, id: c.id == null ? null : String(c.id), x0: c.cx - ex, x1: c.cx + ex, z0: c.cz - ez, z1: c.cz + ez, y0: c.cy - (c.altura || 0) / 2 - 0.01, y1: topo + 0.01 };
  }
  function novo(caixas, pecasDe, chave) {
    var C = { lista: arr(caixas).map(faixaDe).filter(function (it) { return it && it.id != null; }), memo: {} };
    C.prismas = function (it) {
      var m = C.memo[it.id];
      if (!m) { var k = chave(it.c); m = C.memo[it.id] = arr(pecasDe(it.c)).map(function (p) { return preparar({ pts: p.pts, y0: p.y0, ytopo: p.ytopo, k: k }); }).filter(Boolean); }
      return m;
    };
    C.vizinhos = function (c) {
      if (!c || c.unir === false) return [];
      var eu = faixaDe(c), out = [], id = c.id == null ? null : String(c.id); if (!eu) return [];   /* a parede que ainda está sendo puxada não tem id: encosta em todas */
      C.lista.forEach(function (it) {
        if (it.id === id || it.c.unir === false || it.x0 > eu.x1 || it.x1 < eu.x0 || it.z0 > eu.z1 || it.z1 < eu.z0 || it.y0 > eu.y1 || it.y1 < eu.y0) return;
        out.push.apply(out, C.prismas(it));
      });
      return out;
    };
    return C;
  }

  /* a conta de uma parede só depende das peças dela e das vizinhas: guardada pela impressão digital desses números (cada
     operação refaz a cena inteira, e quase nenhuma parede mudou) */
  /* duas gerações: ao encher, a cheia vira a VELHA e o que ainda é usado volta para a nova. Zerar tudo fazia a obra com mais de 4.000 paredes recontar todas a cada operação */
  var GUARDA = {}, VELHA = {}, GN = 0, GMAX = 4000;
  function chaveDe(meus, viz) {
    var h1 = 0x811c9dc5, h2 = 0x9e3779b9, n = 0;
    function poe(v) { var i = Math.round(v * 1e5) | 0; h1 = Math.imul(h1 ^ i, 0x01000193); h2 = Math.imul(h2 + i, 0x85ebca6b) ^ (h2 >>> 13); n++; }
    function txt(s) { for (var i = 0; i < s.length; i++) poe(s.charCodeAt(i)); }
    meus.forEach(function (p) { poe(p.pts.length); p.pts.forEach(function (q) { poe(q[0]); poe(q[1]); }); poe(p.y0); (Array.isArray(p.ytopo) ? p.ytopo : [p.ytopo]).forEach(poe); txt(String(p.k || "")); });
    poe(-7);
    viz.forEach(function (o) { poe(o.n); o.P.forEach(function (q) { poe(q[0]); poe(q[1]); }); poe(o.y0); o.T.forEach(poe); txt(o.k); });
    return n + ":" + (h1 >>> 0).toString(36) + ":" + (h2 >>> 0).toString(36);
  }
  function daParede(meus, viz) {
    var k = chaveDe(meus, viz), r = GUARDA[k];
    if (r) { api.contas.guardadas++; return r; }
    r = VELHA[k];
    if (++GN > GMAX) { VELHA = GUARDA; GUARDA = {}; GN = 1; }
    if (r) { api.contas.guardadas++; return (GUARDA[k] = r); }
    api.contas.feitas++;
    return (GUARDA[k] = linhas(meus, viz));
  }

  /* ---- AS EMENDAS: o pano da parede sem risco nem pontinho entre os pedaços ----
     peças = [{ pts:[[x,z]…], y0, ytopo:[altura em cada ponto] }], as de js/bimarq.js pecasParede. */
  function ch(p) { return Math.round(p[0] * 1e5) + "," + Math.round(p[1] * 1e5); }
  /* COSTURA: a peça alta ao lado do vão tem uma quina inteira, do piso ao teto; a verga e o peitoril encostam nela no MEIO dessa quina. Sem um vértice
     ali, o arredondamento do desenho deixa passar pontinhos da cor do fundo ao longo da emenda.
     niveis(lista)(peça)(i) → as alturas em que as OUTRAS peças têm vértice na quina i. A forma não muda. */
  function niveis(lista) {
    var M = {};
    lista.forEach(function (pc) { pc.pts.forEach(function (p, i) { var k = ch(p); (M[k] = M[k] || []).push(pc.y0, pc.ytopo[i]); }); });
    return function (pc) {
      return function (i) {
        var y0 = pc.y0, y1 = pc.ytopo[i], l = (M[ch(pc.pts[i])] || []).filter(function (y) { return y > y0 + 1e-5 && y < y1 - 1e-5; });
        if (l.length > 1) { l.sort(function (a, b) { return a - b; }); l = l.filter(function (y, k) { return k === 0 || y - l[k - 1] > 1e-5; }); }
        return l;
      };
    };
  }
  /* FACES ESCONDIDAS: a peça alta e a verga (ou o peitoril) encostam uma na outra por uma face que ninguém vê. Na tela as duas disputavam a
     profundidade com o pano da frente bem na quina, e sobrava uma linha pontilhada do piso ao teto.
     tapadas(lista)(peça)(i, j) → as faixas [de, até em i, até em j] do lado (i, j) encostadas em outra peça da MESMA lista.
     ⚠ Sempre em PAR (as duas peças perdem a mesma faixa): o corte técnico conta faces da frente e de trás, e uma faixa sem par abriria um buraco na
     hachura. Por isso só vale entre lados de sentidos opostos (duas peças encostadas), nunca entre duas peças sobrepostas. */
  function tapadas(lista) {
    var M = {};
    function lado(pc, i, j) {
      var a = ch(pc.pts[i]), b = ch(pc.pts[j]); if (a === b) return null;
      var ida = a < b;
      return { k: ida ? a + "|" + b : b + "|" + a, pc: pc, ida: ida, y0: pc.y0, ya: pc.ytopo[ida ? i : j], yb: pc.ytopo[ida ? j : i] };
    }
    lista.forEach(function (pc) { pc.pts.forEach(function (p, i) { var l = lado(pc, i, (i + 1) % pc.pts.length); if (l) (M[l.k] = M[l.k] || []).push(l); }); });
    return function (pc) {
      return function (i, j) {
        var l = lado(pc, i, j), fx = [], fim = -Infinity; if (!l || !M[l.k]) return fx;
        M[l.k].forEach(function (o) {
          if (o.pc === pc || o.ida === l.ida) return;
          var de = Math.max(l.y0, o.y0), a = Math.min(l.ya, o.ya), b = Math.min(l.yb, o.yb);
          if (a - de > 1e-4 && b - de > 1e-4) fx.push(l.ida ? [de, a, b] : [de, b, a]);
        });
        fx.sort(function (a, b) { return a[0] - b[0]; });
        return fx.filter(function (f) { if (f[0] < fim - 1e-4) return false; fim = Math.max(f[1], f[2]); return true; });
      };
    };
  }

  var api = { RAIO: RAIO, NDIR: NDIR, preparar: preparar, linhas: linhas, emendar: emendar, novo: novo, daParede: daParede, niveis: niveis, tapadas: tapadas, contas: { feitas: 0, guardadas: 0 } };
  global.BimUniao3d = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
