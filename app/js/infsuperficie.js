/* =====================================================================
 * infsuperficie.js — SUPERFÍCIES DA INFRAESTRUTURA (INF-1, 04/12/2026), motor PURO (ES5, Node-testável).
 * Plano: PLANO-INFRAESTRUTURA.md §2.2, §3.3–3.6 e §5 INF-1.
 *
 * A estrutura S é a MESMA do js/bimterreno.js (P11): { ok, P:[[x,z,y]], T:[[i,j,k]] anti-horários, borda, areaProjetada,
 * areaSuperficie, zmin, zmax, avisos, _g } — a terraplenagem (js/infterraplenagem.js) consome S sem saber de onde veio.
 * Coordenadas: planta (x, z), cota y (a mesma convenção do P11).
 *
 * 1. TRIANGULAÇÃO COM RESTRIÇÃO (triangular)
 *    Delaunay dos pontos (o do bimterreno) + inserção das arestas de LINHA DE QUEBRA (crista, pé, meio-fio, borda d'água) e do
 *    CONTORNO (externo e ilhas) pelo método de Sloan: acha as arestas que a reta cruza, troca a diagonal de cada uma (quadrilátero
 *    convexo) até a aresta existir; depois LAWSON em tudo, MENOS nas arestas fixas. O resultado é a triangulação de Delaunay
 *    RESTRITA (círculo vazio, exceto através de aresta fixa). Quebras que se cruzam ganham um vértice no cruzamento (cota média,
 *    com aviso se discordarem); vértice quase em cima de uma quebra a divide nele.
 *    Contorno e ilhas: as arestas do contorno viram fixas e uma BUSCA em largura marca cada triângulo com a paridade de contornos
 *    atravessados desde fora; fica o que está DENTRO do contorno externo e FORA das ilhas. Vértice de contorno sem cota (y) e fora
 *    do levantamento NÃO recebe cota inventada: o contorno é descartado com aviso.
 * 2. VOLUME ENTRE DUAS SUPERFÍCIES (volumeEntre) — o mesmo princípio do corteAterro do P11: cada par de triângulos (um de cada
 *    superfície) tem a sobreposição convexo ∩ convexo na planta; a diferença das duas cotas é LINEAR nela; a reta d = 0 a divide
 *    em corte e aterro e ∫d dA = área × d(centroide), exato. Mapa de calor = essas peças coloridas pelo d.
 * 3. ANÁLISES: declividade e cotas em faixas, escoamento por triângulo, talvegues, bacia a partir de um exutório.
 * 4. EDIÇÃO E QUALIDADE: trocar diagonal, simplificar com erro vertical máximo declarado, relatório do TIN.
 *
 * Teste: node tools/test-infsuperficie.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function BT() { return global.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function chave(x, z) { return Math.round(x * 1000) + "|" + Math.round(z * 1000); }   /* repetido = 1 mm, como o superficie() do P11 */
  function pXZ(p) { return Array.isArray(p) ? { x: Number(p[0]), z: Number(p[1]), y: p.length > 2 ? Number(p[2]) : NaN } : { x: Number(p && p.x), z: Number(p && p.z), y: (p && p.y != null && p.y !== "") ? Number(p.y) : NaN }; }

  var TIPOS_QUEBRA = { crista: "Crista", pe: "Pé", meiofio: "Meio-fio", agua: "Borda d'água", diagonal: "Diagonal fixa", outra: "Outra" };
  var TOL_QUEBRA_M = 0.01;   /* um vértice do levantamento a menos de 1 cm de uma linha de quebra está EM CIMA dela: divide a quebra nele e toma a cota dela
                                (a 1 mm, 3 mm... sem isto sobra um triângulo-agulha entre a quebra e o vértice, com a cota dos dois discordando) */

  /* ============================================================ MALHA DE SEMIARESTAS
   * Igual ao legalizar() do P11 e ao Delaunator: t = (v0, v1, v2) nas posições 3t..3t+2; a semiaresta a vai de tri[a] para
   * tri[seg(a)]; he[a] = a oposta (−1 na borda); vh[v] = uma semiaresta que PARTE de v. */
  function seg(a) { return a % 3 === 2 ? a - 2 : a + 1; }
  function ant(a) { return a % 3 === 0 ? a + 2 : a - 1; }
  function orient(Q, a, b, c) { return (Q[b][0] - Q[a][0]) * (Q[c][1] - Q[a][1]) - (Q[b][1] - Q[a][1]) * (Q[c][0] - Q[a][0]); }
  function noCirculo(Q, a, b, c, d) {
    var ax = Q[a][0] - Q[d][0], ay = Q[a][1] - Q[d][1], bx = Q[b][0] - Q[d][0], by = Q[b][1] - Q[d][1], cx = Q[c][0] - Q[d][0], cy = Q[c][1] - Q[d][1];
    return (ax * ax + ay * ay) * (bx * cy - cx * by) - (bx * bx + by * by) * (ax * cy - cx * ay) + (cx * cx + cy * cy) * (ax * by - bx * ay);
  }
  function chaveAresta(M, a, b) { return a < b ? a * M.n + b : b * M.n + a; }
  function malha(Q, T) {
    var nt = T.length, M = { Q: Q, n: Q.length, tri: new Array(3 * nt), he: new Array(3 * nt), vh: new Array(Q.length), fixo: {}, cont: {}, erros: 0 }, mapa = {}, t, x;
    for (x = 0; x < Q.length; x++) M.vh[x] = -1;
    for (t = 0; t < nt; t++) {
      var v = T[t]; if (orient(Q, v[0], v[1], v[2]) < 0) v = [v[0], v[2], v[1]];
      M.tri[3 * t] = v[0]; M.tri[3 * t + 1] = v[1]; M.tri[3 * t + 2] = v[2];
    }
    for (x = 0; x < 3 * nt; x++) {
      M.he[x] = -1; M.vh[M.tri[x]] = x;
      var u = M.tri[x], w = M.tri[seg(x)], k = chaveAresta(M, u, w), o = mapa[k];
      if (o === undefined) mapa[k] = x; else { M.he[x] = o; M.he[o] = x; }
    }
    return M;
  }
  /* as semiarestas que PARTEM de u, em volta dele */
  function saidas(M, u) {
    var h0 = M.vh[u]; if (h0 < 0) return [];
    var out = [h0], h = h0, g = 0, o;
    while (g++ < 100000) { o = M.he[ant(h)]; if (o === -1) break; h = o; if (h === h0) return out; out.push(h); }
    h = h0;
    while (g++ < 200000) { o = M.he[h]; if (o === -1) break; h = seg(o); out.push(h); }
    return out;
  }
  function achaSemi(M, p, q) {
    var s = saidas(M, p);
    for (var i = 0; i < s.length; i++) if (M.tri[seg(s[i])] === q) return s[i];
    return -1;
  }
  function liga(M, a, b) { M.he[a] = b; if (b !== -1) M.he[b] = a; }
  /* troca a diagonal da semiaresta a (a aresta A–B vira c–d). Devolve [c, d] ou null se o quadrilátero não é convexo. */
  function trocar(M, a) {
    var b = M.he[a]; if (b === -1) return null;
    var tri = M.tri, he = M.he, Q = M.Q;
    var A = tri[a], B = tri[seg(a)], c = tri[ant(a)], d = tri[ant(b)];
    if (!(orient(Q, A, d, c) > 1e-15 && orient(Q, d, B, c) > 1e-15)) return null;
    var na = seg(a), nb = seg(b), pb = ant(b), pa = ant(a);
    var oAd = he[nb], oDB = he[pb], oBc = he[na];
    tri[na] = d; tri[b] = d; tri[nb] = B; tri[pb] = c;
    liga(M, a, oAd); liga(M, na, pb); liga(M, b, oDB); liga(M, nb, oBc);
    M.vh[A] = a; M.vh[d] = b; M.vh[B] = nb; M.vh[c] = pa;
    return [c, d];
  }
  /* LAWSON em toda a malha, sem mexer nas arestas fixas */
  function legalizarFixas(M) {
    var pilha = [], nS = M.tri.length, x, guarda = 0, LIM = 400 * (nS / 3) + 1000;
    for (x = 0; x < nS; x++) pilha.push(x);
    while (pilha.length && guarda++ < LIM) {
      var a = pilha.pop(), b = M.he[a]; if (b === -1) continue;
      var A = M.tri[a], B = M.tri[seg(a)];
      if (M.fixo[chaveAresta(M, A, B)]) continue;
      var c = M.tri[ant(a)], d = M.tri[ant(b)];
      if (!(noCirculo(M.Q, A, B, c, d) > 1e-13)) continue;
      var pa = ant(a), nb = seg(b);
      if (!trocar(M, a)) continue;
      pilha.push(a, b, nb, pa);
    }
    return guarda < LIM;
  }
  /* cruzamento PRÓPRIO dos segmentos p1–p2 e p3–p4 (pontas de fora) */
  function cruzaProprio(Q, p1, p2, p3, p4) {
    if (p1 === p3 || p1 === p4 || p2 === p3 || p2 === p4) return false;
    var o1 = orient(Q, p1, p2, p3), o2 = orient(Q, p1, p2, p4), o3 = orient(Q, p3, p4, p1), o4 = orient(Q, p3, p4, p2);
    return ((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0));
  }
  /* distância (normalizada) do ponto w à reta u–v e a posição ao longo dela (0 = u, 1 = v) */
  function sobreReta(Q, u, v, w) {
    var dx = Q[v][0] - Q[u][0], dz = Q[v][1] - Q[u][1], L = Math.sqrt(dx * dx + dz * dz); if (!(L > 0)) return null;
    var dist = Math.abs(orient(Q, u, v, w)) / L, t = ((Q[w][0] - Q[u][0]) * dx + (Q[w][1] - Q[u][1]) * dz) / (L * L);
    return { dist: dist, t: t };
  }
  /* insere a aresta u–v como FIXA (divide nos vértices que estiverem em cima dela). Devolve a lista dos pedaços [[a, b], …] ou null. */
  function inserirAresta(M, u, v, avisos) {
    var pedacos = [], guarda = 0;
    function fixar(a, b) { M.fixo[chaveAresta(M, a, b)] = 1; pedacos.push([a, b]); }
    while (u !== v && guarda++ < 100000) {
      if (achaSemi(M, u, v) >= 0) { fixar(u, v); u = v; break; }
      var S = saidas(M, u), ach = -1, i, parada = -1;
      for (i = 0; i < S.length && ach < 0 && parada < 0; i++) {
        var a = S[i], w = M.tri[seg(a)], x = M.tri[ant(a)];
        var sw = sobreReta(M.Q, u, v, w), sx = sobreReta(M.Q, u, v, x);
        if (sw && sw.dist < M.tol && sw.t > 0 && sw.t < 1) { parada = w; break; }
        if (sx && sx.dist < M.tol && sx.t > 0 && sx.t < 1) { parada = x; break; }
        if (orient(M.Q, u, w, v) >= 0 && orient(M.Q, u, v, x) >= 0) ach = a;
      }
      if (parada >= 0) { fixar(u, parada); u = parada; continue; }
      if (ach < 0) { avisos.push("Uma aresta fixa saiu da malha (fora do levantamento) e foi ignorada."); M.erros++; return pedacos.length ? pedacos : null; }
      /* caminha pelos triângulos que a reta atravessa; cada aresta cruzada vira um par de vértices */
      var cruz = [], e = seg(ach), alvo = v, ok = true, passos = 0;
      while (passos++ < 1000000) {
        var p = M.tri[e], q = M.tri[seg(e)];
        if (M.fixo[chaveAresta(M, p, q)]) { avisos.push("Uma aresta fixa cruza outra aresta fixa fora de um vértice; a segunda foi ignorada."); M.erros++; ok = false; break; }
        cruz.push([p, q]);
        var o = M.he[e]; if (o === -1) { avisos.push("Uma aresta fixa sai do levantamento e foi ignorada."); M.erros++; ok = false; break; }
        var y = M.tri[ant(o)];
        if (y === v) break;
        var sy = sobreReta(M.Q, u, v, y);
        if (sy && sy.dist < M.tol && sy.t > 0 && sy.t < 1) { alvo = y; break; }
        var oy = orient(M.Q, u, v, y);
        e = oy > 0 ? seg(o) : ant(o);   /* y à esquerda de u→v: sai pela aresta w–y; à direita: y–x */
      }
      if (!ok) return pedacos.length ? pedacos : null;
      /* Sloan: troca as diagonais cruzadas até não restar nenhuma */
      var fila = cruz.slice(), g = 0, LIMS = 20 * (cruz.length + 5) * (cruz.length + 5);
      while (fila.length && g++ < LIMS) {
        var pr = fila.shift(), h = achaSemi(M, pr[0], pr[1]); if (h < 0) continue;
        var rd = trocar(M, h);
        if (!rd) { fila.push(pr); continue; }
        if (cruzaProprio(M.Q, u, alvo, rd[0], rd[1])) fila.push(rd);
      }
      if (fila.length) { avisos.push("Não foi possível inserir uma aresta fixa (geometria degenerada); ela foi ignorada."); M.erros++; return pedacos.length ? pedacos : null; }
      fixar(u, alvo); u = alvo;
    }
    return pedacos;
  }

  /* sem restrição e com muitos pontos: o mesmo que o superficie() do P11 (repetidos a 1 mm, avisos), mas pela triangulação rápida */
  function triangularLivre(pontos) {
    var bt = BT(), vistos = {}, P = [], rep = 0, ruins = 0, avisos = [];
    arr(pontos).forEach(function (q) {
      var p = pXZ(q);
      if (!fin(p.x) || !fin(p.z) || !fin(p.y)) { ruins++; return; }
      var k = chave(p.x, p.z); if (vistos[k]) { rep++; return; }
      vistos[k] = 1; P.push([p.x, p.z, p.y]);
    });
    if (rep) avisos.push(rep + " ponto(s) repetido(s) na planta (mesmo x, z): ficou o primeiro.");
    if (ruins) avisos.push(ruins + " ponto(s) sem coordenada ou sem cota foram ignorados.");
    if (P.length < 3) return { ok: false, motivo: "O terreno precisa de 3 pontos cotados ou mais (distintos na planta).", P: P, T: [], avisos: avisos };
    var T = delaunayAuto(P.map(function (q) { return [q[0], q[1]]; }));
    if (!T.length) return { ok: false, motivo: "Os pontos estão alinhados: não formam terreno.", P: P, T: [], avisos: avisos };
    return bt.montar(P, T, avisos);
  }

  /* ============================================================ A TRIANGULAÇÃO COM RESTRIÇÃO
   * pontos [{x,z,y}]; opts: { quebras:[{id, tipo, pts:[{x,z,y}]}], limite:[{x,z[,y]}], ilhas:[{pts:[…]}] | [[…]] }
   * → S (o formato do P11) + S.fixas (não enumerável: [[i,j]]) e S.restricao (resumo). */
  function triangular(pontos, opts) {
    var bt = BT(); opts = opts || {};
    var quebras = arr(opts.quebras).filter(function (q) { return q && arr(q.pts).length >= 2; });
    var limite = arr(opts.limite).length >= 3 ? arr(opts.limite) : null;
    var ilhas = arr(opts.ilhas).map(function (i) { return Array.isArray(i) ? i : arr(i && i.pts); }).filter(function (i) { return i.length >= 3; });
    if (!quebras.length && !limite && !ilhas.length) {
      if (arr(pontos).length < LIMITE_RAPIDO) return bt.superficie(pontos);
      return triangularLivre(pontos);
    }
    var avisos = [], P = [], idx = {}, rep = 0, ruins = 0;
    /* grade de 1 cm: um vértice de quebra/contorno a menos de 1 cm de um ponto do levantamento É esse ponto (sem isso nascem dois pontos a milímetros
       um do outro, com cotas diferentes: uma parede de milhares de % entre eles) */
    var cel = {};
    function k1(x, z) { return Math.floor(x / TOL_QUEBRA_M) + "|" + Math.floor(z / TOL_QUEBRA_M); }
    function perto1(x, z) {
      var ci = Math.floor(x / TOL_QUEBRA_M), cj = Math.floor(z / TOL_QUEBRA_M), mj = -1, md = TOL_QUEBRA_M * TOL_QUEBRA_M;
      for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
        var l = cel[(ci + a) + "|" + (cj + b)]; if (!l) continue;
        for (var n = 0; n < l.length; n++) { var q = P[l[n]], d2 = (q[0] - x) * (q[0] - x) + (q[1] - z) * (q[1] - z); if (d2 <= md) { md = d2; mj = l[n]; } }
      }
      return mj;
    }
    function addPonto(x, z, y, sobrepor, snap) {
      var k = chave(x, z), i = idx[k];
      if (i === undefined && snap) i = perto1(x, z) < 0 ? undefined : perto1(x, z);
      if (i !== undefined) { if (sobrepor && fin(y)) P[i][2] = y; return i; }
      idx[k] = P.length; P.push([x, z, y]); (cel[k1(x, z)] = cel[k1(x, z)] || []).push(P.length - 1); return P.length - 1;
    }
    arr(pontos).forEach(function (q) {
      var p = pXZ(q);
      if (!fin(p.x) || !fin(p.z) || !fin(p.y)) { ruins++; return; }
      var k = chave(p.x, p.z); if (idx[k] !== undefined) { rep++; return; }
      addPonto(p.x, p.z, p.y, false);
    });
    if (rep) avisos.push(rep + " ponto(s) repetido(s) na planta (mesmo x, z): ficou o primeiro.");
    if (ruins) avisos.push(ruins + " ponto(s) sem coordenada ou sem cota foram ignorados.");
    /* os segmentos de restrição: { a:[x,z,y], b:[x,z,y], cont:0|1 } */
    var segs = [], pendente = [];   /* pendente: índices de vértice de contorno sem cota */
    quebras.forEach(function (q) {
      var L = arr(q.pts).map(pXZ).filter(function (p) { return fin(p.x) && fin(p.z) && fin(p.y); });
      if (L.length < arr(q.pts).length) avisos.push("Linha de quebra" + (q.id != null ? " " + q.id : "") + ": vértice sem cota ignorado.");
      for (var i = 0; i + 1 < L.length; i++) segs.push({ a: [L[i].x, L[i].z, L[i].y], b: [L[i + 1].x, L[i + 1].z, L[i + 1].y], cont: 0, quebra: true });
    });
    function anel(R, nome) {
      var L = R.map(pXZ).filter(function (p) { return fin(p.x) && fin(p.z); });
      if (L.length < 3) return;
      for (var i = 0; i < L.length; i++) { var a = L[i], b = L[(i + 1) % L.length]; segs.push({ a: [a.x, a.z, a.y], b: [b.x, b.z, b.y], cont: 1, nome: nome }); }
    }
    if (limite) anel(limite, "contorno");
    ilhas.forEach(function (i) { anel(i, "ilha"); });
    /* 1) cruzamentos e T: divide os segmentos */
    var EPSX = 1e-9, adicionados = 0, difCota = 0;
    function ptSeg(s, t) { return [s.a[0] + t * (s.b[0] - s.a[0]), s.a[1] + t * (s.b[1] - s.a[1]), (fin(s.a[2]) && fin(s.b[2])) ? s.a[2] + t * (s.b[2] - s.a[2]) : NaN]; }
    var cortes = segs.map(function () { return []; });   /* por segmento: [{t, pt}] */
    var nsg = segs.length, i, j;
    for (i = 0; i < nsg; i++) for (j = i + 1; j < nsg; j++) {
      var s1 = segs[i], s2 = segs[j];
      if (Math.max(s1.a[0], s1.b[0]) < Math.min(s2.a[0], s2.b[0]) - 1e-3 || Math.max(s2.a[0], s2.b[0]) < Math.min(s1.a[0], s1.b[0]) - 1e-3 ||
          Math.max(s1.a[1], s1.b[1]) < Math.min(s2.a[1], s2.b[1]) - 1e-3 || Math.max(s2.a[1], s2.b[1]) < Math.min(s1.a[1], s1.b[1]) - 1e-3) continue;
      var d1x = s1.b[0] - s1.a[0], d1z = s1.b[1] - s1.a[1], d2x = s2.b[0] - s2.a[0], d2z = s2.b[1] - s2.a[1], den = d1x * d2z - d1z * d2x;
      if (Math.abs(den) > 1e-12) {
        var t1 = ((s2.a[0] - s1.a[0]) * d2z - (s2.a[1] - s1.a[1]) * d2x) / den, t2 = ((s2.a[0] - s1.a[0]) * d1z - (s2.a[1] - s1.a[1]) * d1x) / den;
        var e1 = 1e-3 / Math.sqrt(d1x * d1x + d1z * d1z), e2 = 1e-3 / Math.sqrt(d2x * d2x + d2z * d2z);   /* 1 mm: perto da ponta = a ponta */
        if (t1 > -e1 && t1 < 1 + e1 && t2 > -e2 && t2 < 1 + e2) {
          var p1 = ptSeg(s1, Math.max(0, Math.min(1, t1))), p2 = ptSeg(s2, Math.max(0, Math.min(1, t2)));
          var interno1 = t1 > e1 && t1 < 1 - e1, interno2 = t2 > e2 && t2 < 1 - e2;
          if (interno1 && interno2) {
            var z = fin(p1[2]) && fin(p2[2]) ? (p1[2] + p2[2]) / 2 : (fin(p1[2]) ? p1[2] : p2[2]);
            if (fin(p1[2]) && fin(p2[2]) && Math.abs(p1[2] - p2[2]) > 0.01) difCota++;
            var pm = [p1[0], p1[1], z];
            cortes[i].push({ t: t1, pt: pm }); cortes[j].push({ t: t2, pt: pm });
          } else if (interno1) cortes[i].push({ t: t1, pt: [p2[0], p2[1], fin(p2[2]) ? p2[2] : p1[2]] });
          else if (interno2) cortes[j].push({ t: t2, pt: [p1[0], p1[1], fin(p1[2]) ? p1[2] : p2[2]] });
        }
      }
    }
    if (difCota) avisos.push(difCota + " cruzamento(s) de linhas de quebra com cotas diferentes (mais de 1 cm): ficou a média.");
    var seg2 = [];
    segs.forEach(function (s, k) {
      var c = cortes[k].sort(function (p, q) { return p.t - q.t; }), ant0 = s.a, base = s;
      c.forEach(function (cc) { seg2.push({ a: ant0, b: cc.pt, cont: s.cont, quebra: s.quebra }); ant0 = cc.pt; adicionados++; });
      seg2.push({ a: ant0, b: s.b, cont: s.cont, quebra: s.quebra });
    });
    /* 2) os vértices viram pontos (a quebra manda na cota; o contorno sem cota espera a superfície base) */
    var sem = {};
    seg2.forEach(function (s) {
      ["a", "b"].forEach(function (lado) {
        var v = s[lado], k = chave(v[0], v[1]), jaTinha = idx[k] !== undefined;
        if (s.quebra) { s[lado + "i"] = addPonto(v[0], v[1], v[2], true, true); }
        else if (fin(v[2])) { s[lado + "i"] = addPonto(v[0], v[1], v[2], false, true); }
        else { var ii = addPonto(v[0], v[1], NaN, false, true); s[lado + "i"] = ii; if (!jaTinha && !fin(P[ii][2])) sem[ii] = 1; }
      });
    });
    /* 3) a malha de Delaunay. Contorno sem cota: P[i][2] = NaN até a superfície base responder. */
    var Pxy = P.map(function (q) { return [q[0], q[1]]; });
    var T0 = delaunayAuto(Pxy);
    if (!T0.length) return { ok: false, motivo: "Os pontos estão alinhados: não formam terreno.", P: P, T: [], avisos: avisos };
    var semLista = Object.keys(sem).map(Number);
    var contornoDescartado = false;
    if (semLista.length) {
      /* a superfície do levantamento SEM os vértices sem cota: é ela que responde (fora dela = sem resposta, nunca extrapola) */
      var Sb = bt.superficie(P.filter(function (q) { return fin(q[2]); }));
      semLista.forEach(function (ii) {
        var zz = bt.cota(Sb, P[ii][0], P[ii][1]);
        if (zz == null) contornoDescartado = true; else P[ii][2] = zz;
      });
      if (contornoDescartado) {
        avisos.push("O contorno tem vértice fora do levantamento e sem cota: o contorno (e as ilhas) foram descartados. Informe a cota (y) do vértice.");
        var S2 = triangular(pontos, { quebras: quebras });
        S2.avisos = avisos.concat(S2.avisos || []);
        return S2;
      }
    }
    /* 4) as arestas fixas */
    var c0 = Pxy.reduce(function (acc, q) { return [Math.min(acc[0], q[0]), Math.min(acc[1], q[1]), Math.max(acc[2], q[0]), Math.max(acc[3], q[1])]; }, [Infinity, Infinity, -Infinity, -Infinity]);
    var cx = (c0[0] + c0[2]) / 2, cz = (c0[1] + c0[3]) / 2, dd = Math.max(c0[2] - c0[0], c0[3] - c0[1]) || 1;
    var Q = Pxy.map(function (q) { return [(q[0] - cx) / dd, (q[1] - cz) / dd]; });
    var M = malha(Q, T0), fixas = 0; M.tol = TOL_QUEBRA_M / dd;
    seg2.forEach(function (s) {
      if (s.ai === s.bi) return;
      var ped = inserirAresta(M, s.ai, s.bi, avisos);
      if (!ped) return;
      ped.forEach(function (pp) {
        fixas++; if (s.cont) M.cont[chaveAresta(M, pp[0], pp[1])] = 1;
        /* vértice do levantamento que ficou EM CIMA da quebra: a cota da quebra manda (linear entre as pontas do segmento) */
        if (s.quebra) [pp[0], pp[1]].forEach(function (vi) {
          if (vi === s.ai || vi === s.bi) return;
          var dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], L2 = dx * dx + dz * dz;
          if (L2 > 0 && fin(s.a[2]) && fin(s.b[2])) P[vi][2] = s.a[2] + ((P[vi][0] - s.a[0]) * dx + (P[vi][1] - s.a[1]) * dz) / L2 * (s.b[2] - s.a[2]);
        });
      });
    });
    legalizarFixas(M);
    /* 5) dentro/fora: busca em largura pela paridade de contornos atravessados desde fora */
    var nt = M.tri.length / 3, manter = null, temContorno = seg2.some(function (s) { return s.cont; });
    if (temContorno) {
      var prof = new Array(nt), fila = [], h, w;
      for (h = 0; h < nt; h++) prof[h] = -1;
      for (h = 0; h < 3 * nt; h++) if (M.he[h] === -1) {
        var tt = Math.floor(h / 3), wv = M.cont[chaveAresta(M, M.tri[h], M.tri[seg(h)])] ? 1 : 0;
        if (prof[tt] < 0) { prof[tt] = wv; fila.push(tt); }
      }
      var ini = 0;
      while (ini < fila.length) {
        var t = fila[ini++];
        for (var e = 0; e < 3; e++) {
          var he0 = 3 * t + e, o2 = M.he[he0]; if (o2 === -1) continue;
          var t2 = Math.floor(o2 / 3); if (prof[t2] >= 0) continue;
          var wv2 = M.cont[chaveAresta(M, M.tri[he0], M.tri[seg(he0)])] ? 1 : 0;
          prof[t2] = prof[t] ^ wv2; fila.push(t2);
        }
      }
      var alvoPar = limite ? 1 : 0;
      manter = new Array(nt);
      for (h = 0; h < nt; h++) manter[h] = prof[h] === alvoPar;
      if (!limite && ilhas.length) { /* só ilhas: dentro da ilha = profundidade 1 = sai */ }
    }
    /* 6) compacta: só os vértices usados */
    var novoIdx = {}, P2 = [], T2 = [];
    for (var k2 = 0; k2 < nt; k2++) {
      if (manter && !manter[k2]) continue;
      var tr = [M.tri[3 * k2], M.tri[3 * k2 + 1], M.tri[3 * k2 + 2]], nv = [];
      for (var q = 0; q < 3; q++) { var vi = tr[q]; if (novoIdx[vi] === undefined) { novoIdx[vi] = P2.length; P2.push(P[vi]); } nv.push(novoIdx[vi]); }
      /* triângulo achatado (pontos alinhados na borda) não entra */
      var A = P2[nv[0]], B = P2[nv[1]], C = P2[nv[2]];
      if (Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) < 1e-12) continue;
      T2.push(nv);
    }
    if (!T2.length) return { ok: false, motivo: "Depois do contorno e das ilhas não sobrou terreno (o contorno está fora do levantamento?).", P: P2, T: [], avisos: avisos };
    var S = bt.montar(P2, T2, avisos, true);
    var lista = [];
    Object.keys(M.fixo).forEach(function (kf) { var n = M.n, a0 = Math.floor(Number(kf) / n), b0 = Number(kf) - a0 * n; if (novoIdx[a0] !== undefined && novoIdx[b0] !== undefined) lista.push([novoIdx[a0], novoIdx[b0]]); });
    Object.defineProperty(S, "fixas", { value: lista, enumerable: false, configurable: true });
    Object.defineProperty(S, "restricao", { value: { quebras: quebras.length, contorno: !!limite, ilhas: ilhas.length, arestasFixas: lista.length, divididas: adicionados, erros: M.erros }, enumerable: false, configurable: true });
    return S;
  }

  /* ============================================================ TRIANGULAÇÃO RÁPIDA (Delaunator, ISC — js/vendor/delaunator.js)
   * Medido (04/12/2026, Node, 200 mil pontos aleatórios): o Delaunay próprio do P11 leva 2,1 a 3,0 s; o Delaunator 0,17 s. Acima de LIMITE_RAPIDO pontos
   * usa-se o Delaunator; abaixo, o próprio (o resultado dos levantamentos pequenos não muda). O MESMO teste de círculo vazio vale para os dois
   * (tools/test-infsuperficie.js, grupo [6]). Se o Delaunator não está carregado, ou se deixa ponto de fora / não cobre o casco, cai no próprio. */
  var LIMITE_RAPIDO = 20000;
  function delaunayRapido(P2) {
    var D = global.Delaunator || (typeof require === "function" ? (function () { try { return require("./vendor/delaunator.js"); } catch (e) { return null; } })() : null);
    if (!D || !P2.length) return null;
    var n = P2.length, c = new Float64Array(2 * n), i;
    for (i = 0; i < n; i++) { c[2 * i] = P2[i][0]; c[2 * i + 1] = P2[i][1]; }
    var d; try { d = new D(c); } catch (e) { return null; }
    var tri = d.triangles, T = [], usados = new Uint8Array(n), area = 0;
    for (i = 0; i + 2 < tri.length; i += 3) {
      var a = tri[i], b = tri[i + 1], e = tri[i + 2], s = (c[2 * b] - c[2 * a]) * (c[2 * e + 1] - c[2 * a + 1]) - (c[2 * b + 1] - c[2 * a + 1]) * (c[2 * e] - c[2 * a]);
      if (Math.abs(s) < 1e-12) continue;
      T.push(s > 0 ? [a, b, e] : [a, e, b]); usados[a] = usados[b] = usados[e] = 1; area += Math.abs(s) / 2;
    }
    for (i = 0; i < n; i++) if (!usados[i]) return null;          /* ponto que ficou sem triângulo: o próprio resolve */
    var H = BT().casco(P2), aH = Math.abs(BT().areaSinal(H));
    if (Math.abs(aH - area) > 1e-6 * Math.max(1, aH)) return null;   /* não cobriu o casco */
    return T;
  }
  function delaunayAuto(P2) {
    if (P2.length >= LIMITE_RAPIDO) { var T = delaunayRapido(P2); if (T) return T; }
    return BT().delaunay(P2);
  }

  /* quebra com cota "do terreno": a reta 3D entre os pontos clicados não acompanha o terreno (ele é uma malha de triângulos); sem isso os vértices do levantamento
     a poucos cm da reta ficam com desnível de dm em cm (agulha, centenas de %). Devolve a mesma linha com um vértice em cada cruzamento com uma aresta da
     malha S, cada um com a cota que o terreno tem ali. Os pontos clicados ficam como estão. Só para cota do terreno: quebra com cota digitada NÃO passa aqui. */
  var RAIO_ENCOSTO = 0.25;
  function densificarQuebra(S, pts) {
    if (!S || !S.ok || !pts || pts.length < 2) return pts;
    var arestas = {}, E = [];
    S.T.forEach(function (t) { for (var k = 0; k < 3; k++) { var a = t[k], b = t[(k + 1) % 3], c = a < b ? a + "|" + b : b + "|" + a; if (!arestas[c]) { arestas[c] = 1; E.push([a, b]); } } });
    var out = [pts[0]];
    for (var i = 0; i + 1 < pts.length; i++) {
      var p = pts[i], q = pts[i + 1], dx = q.x - p.x, dz = q.z - p.z, L = Math.sqrt(dx * dx + dz * dz), cr = [];
      for (var e = 0; e < E.length; e++) {
        var A = S.P[E[e][0]], B = S.P[E[e][1]], ex = B[0] - A[0], ez = B[1] - A[1], den = dx * ez - dz * ex;
        if (Math.abs(den) < 1e-12) continue;
        var t = ((A[0] - p.x) * ez - (A[1] - p.z) * ex) / den, u = ((A[0] - p.x) * dz - (A[1] - p.z) * dx) / den;
        if (t <= 1e-6 || t >= 1 - 1e-6 || u < -1e-9 || u > 1 + 1e-9) continue;
        if (t * L < TOL_QUEBRA_M || (1 - t) * L < TOL_QUEBRA_M) continue;
        var x = p.x + t * dx, z = p.z + t * dz, y = BT().cota(S, x, z);
        /* cruzamento a menos de RAIO_ENCOSTO de um vértice da aresta: a linha encosta no vértice (senão nasce um triângulo-agulha entre os dois) */
        var da = Math.sqrt((A[0] - x) * (A[0] - x) + (A[1] - z) * (A[1] - z)), dbv = Math.sqrt((B[0] - x) * (B[0] - x) + (B[1] - z) * (B[1] - z)), V = da <= dbv ? A : B;
        if (Math.min(da, dbv) < RAIO_ENCOSTO) { x = V[0]; z = V[1]; y = V[2]; t = ((x - p.x) * dx + (z - p.z) * dz) / (L * L); if (t <= 1e-6 || t >= 1 - 1e-6) continue; }
        if (y != null && isFinite(y)) cr.push({ t: t, x: Math.round(x * 1e4) / 1e4, z: Math.round(z * 1e4) / 1e4, y: Math.round(y * 1e4) / 1e4 });
      }
      cr.sort(function (a, b) { return a.t - b.t; });
      cr.forEach(function (c, n) { if (!n || c.t - cr[n - 1].t > 2 * TOL_QUEBRA_M / L) out.push({ x: c.x, z: c.z, y: c.y }); });
      out.push(q);
    }
    return out;
  }

  var API = {
    densificarQuebra: densificarQuebra,
    LIMITE_RAPIDO: LIMITE_RAPIDO, delaunayRapido: delaunayRapido, delaunayAuto: delaunayAuto,
    TIPOS_QUEBRA: TIPOS_QUEBRA,
    triangular: triangular
  };

  /* ============================================================ 2. VÁRIAS SUPERFÍCIES, PAPEL E VOLUME ENTRE DUAS
   * Papéis: o campo `papel` do topossolido (existente, projeto, final, camada). Sem papel = existente (a P11 só tinha esse). */
  var PAPEIS = { existente: "Existente", projeto: "Projeto", final: "Final", camada: "Camada" };
  /* a lista de superfícies da obra: o `terreno` do estado do BimEdit (topos + _sup) → [{id, nome, papel, S, el}] */
  function listar(terreno) {
    var out = [], topos = arr(terreno && terreno.topos), sups = (terreno && terreno._sup) || [];
    topos.forEach(function (el, i) {
      var S = sups[i]; if (!S || !S.ok) return;
      out.push({ id: el.id, nome: el.nome || ("Superfície " + el.id), papel: PAPEIS[el.papel] ? el.papel : "existente", S: S, el: el });
    });
    return out;
  }
  function planoDe(S, k) { return BT().plano(S, k); }
  function triPoly(S, k) { var t = S.T[k]; return [[S.P[t[0]][0], S.P[t[0]][1]], [S.P[t[1]][0], S.P[t[1]][1]], [S.P[t[2]][0], S.P[t[2]][1]]]; }
  /* triângulos de S que tocam a caixa (usa a grade de busca de S) */
  function candidatos(S, bx, marca, carimbo) {
    var G = S._g, out = [], i0 = Math.floor((bx[0] - G.x0) / G.cx), i1 = Math.floor((bx[2] - G.x0) / G.cx), j0 = Math.floor((bx[1] - G.z0) / G.cz), j1 = Math.floor((bx[3] - G.z0) / G.cz);
    var nci = Math.max(1, Math.round((G.caixa[2] - G.x0) / G.cx)), ncj = Math.max(1, Math.round((G.caixa[3] - G.z0) / G.cz));
    if (i1 < 0 || j1 < 0 || i0 > nci || j0 > ncj) return out;
    i0 = Math.max(0, i0); j0 = Math.max(0, j0); i1 = Math.min(nci, i1); j1 = Math.min(ncj, j1);
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
      var ks = G.g[i + "|" + j]; if (!ks) continue;
      for (var n = 0; n < ks.length; n++) { var k = ks[n]; if (marca[k] === carimbo) continue; marca[k] = carimbo; out.push(k); }
    }
    return out;
  }
  /* percorre os pares (triângulo de A, triângulo de B) que se sobrepõem na planta; chama f(Q, plA, plB, kA, kB) para cada pedaço Q */
  function paraCadaSobreposicao(A, B, f) {
    var bt = BT(), marca = new Array(B.T.length), carimbo = 0, k;
    for (k = 0; k < marca.length; k++) marca[k] = -1;
    for (var ka = 0; ka < A.T.length; ka++) {
      var Pa = triPoly(A, ka), bx = [Math.min(Pa[0][0], Pa[1][0], Pa[2][0]), Math.min(Pa[0][1], Pa[1][1], Pa[2][1]), Math.max(Pa[0][0], Pa[1][0], Pa[2][0]), Math.max(Pa[0][1], Pa[1][1], Pa[2][1])];
      var cs = candidatos(B, bx, marca, ++carimbo), plA = null;
      for (var n = 0; n < cs.length; n++) {
        var kb = cs[n], Pb = triPoly(B, kb), Q = bt.cortarConvexo(Pa, Pb);
        if (Q.length < 3) continue;
        var m = bt.momentos(Q); if (!(m.a > 1e-12)) continue;
        if (!plA) plA = bt.plano(A, ka);
        f(Q, m, plA, bt.plano(B, kb), ka, kb);
      }
    }
  }
  /* VOLUME ENTRE DUAS SUPERFÍCIES. d = cota de A − cota de B: onde A está ACIMA de B é CORTE (A = existente, B = projeto).
   * → { corte, aterro, liquido, areaComum, areaCorte, areaAterro, areaSoA, areaSoB, areaA, areaB } (m³, m²) */
  function volumeEntre(A, B) {
    var bt = BT(), r = { corte: 0, aterro: 0, liquido: 0, areaComum: 0, areaCorte: 0, areaAterro: 0, areaSoA: 0, areaSoB: 0, areaA: 0, areaB: 0, ok: false };
    if (!A || !A.ok || !B || !B.ok) return r;
    r.areaA = A.areaProjetada; r.areaB = B.areaProjetada;
    paraCadaSobreposicao(A, B, function (Q, m, pa, pb) {
      var a0 = pa.a - pb.a, b0 = pa.b - pb.b, c0 = pa.c - pb.c;
      function d(p) { return a0 + b0 * p[0] + c0 * p[1]; }
      var Qp = bt.cortarSemiplano(Q, d), Qn = bt.cortarSemiplano(Q, function (p) { return -d(p); });
      var mp = Qp.length >= 3 ? bt.momentos(Qp) : { a: 0 }, mn = Qn.length >= 3 ? bt.momentos(Qn) : { a: 0 };
      if (mp.a > 0) { r.corte += mp.a * Math.max(0, d([mp.cx, mp.cz])); r.areaCorte += mp.a; }
      if (mn.a > 0) { r.aterro += mn.a * Math.max(0, -d([mn.cx, mn.cz])); r.areaAterro += mn.a; }
      r.areaComum += m.a;
    });
    r.areaSoA = Math.max(0, r.areaA - r.areaComum); r.areaSoB = Math.max(0, r.areaB - r.areaComum);
    if (r.areaSoA < 1e-9 * Math.max(1, r.areaA)) r.areaSoA = 0; if (r.areaSoB < 1e-9 * Math.max(1, r.areaB)) r.areaSoB = 0;
    r.liquido = r.corte - r.aterro; r.ok = true;
    return r;
  }
  /* MAPA DE CALOR: as peças da sobreposição repartidas em FAIXAS de diferença d (m); cada peça tem d linear, então a faixa é um recorte exato.
   * faixas: [{lo, hi, cor, rotulo}] (d em m; corte = positivo). → { faixas:[{…, area, vol}], pecas:[{poly:[[x,z]], f: índice da faixa, dm}], total } */
  var FAIXAS_CALOR = [
    { lo: -Infinity, hi: -2, cor: "#1d4e89", rotulo: "aterro acima de 2 m" }, { lo: -2, hi: -1, cor: "#3a7bc8", rotulo: "aterro de 1 a 2 m" },
    { lo: -1, hi: -0.5, cor: "#6aa6e0", rotulo: "aterro de 0,5 a 1 m" }, { lo: -0.5, hi: -0.1, cor: "#a9cdee", rotulo: "aterro de 0,1 a 0,5 m" },
    { lo: -0.1, hi: 0.1, cor: "#d9d9d4", rotulo: "sem alteração (até 0,1 m)" },
    { lo: 0.1, hi: 0.5, cor: "#f3c58b", rotulo: "corte de 0,1 a 0,5 m" }, { lo: 0.5, hi: 1, cor: "#ee9a52", rotulo: "corte de 0,5 a 1 m" },
    { lo: 1, hi: 2, cor: "#d9622b", rotulo: "corte de 1 a 2 m" }, { lo: 2, hi: Infinity, cor: "#a8321a", rotulo: "corte acima de 2 m" }
  ];
  function mapaCalor(A, B, faixas) {
    var bt = BT(); faixas = faixas || FAIXAS_CALOR;
    var res = { faixas: faixas.map(function (f) { return { lo: f.lo, hi: f.hi, cor: f.cor, rotulo: f.rotulo, area: 0, vol: 0 }; }), pecas: [], total: { corte: 0, aterro: 0, area: 0 } };
    if (!A || !A.ok || !B || !B.ok) return res;
    paraCadaSobreposicao(A, B, function (Q, m, pa, pb) {
      var a0 = pa.a - pb.a, b0 = pa.b - pb.b, c0 = pa.c - pb.c;
      function d(p) { return a0 + b0 * p[0] + c0 * p[1]; }
      res.total.area += m.a;
      for (var i = 0; i < faixas.length; i++) {
        /* a faixa que atravessa d = 0 (a "sem alteração") é cortada em 0 para o corte e o aterro saírem separados */
        var subs = (faixas[i].lo < 0 && faixas[i].hi > 0) ? [[faixas[i].lo, 0], [0, faixas[i].hi]] : [[faixas[i].lo, faixas[i].hi]];
        for (var sI = 0; sI < subs.length; sI++) {
          var lo = subs[sI][0], hi = subs[sI][1], R = Q;
          if (lo > -Infinity) R = bt.cortarSemiplano(R, function (p) { return d(p) - lo; });
          if (R.length >= 3 && hi < Infinity) R = bt.cortarSemiplano(R, function (p) { return hi - d(p); });
          if (R.length < 3) continue;
          var mr = bt.momentos(R); if (!(mr.a > 1e-12)) continue;
          var dm = d([mr.cx, mr.cz]);
          res.faixas[i].area += mr.a; res.faixas[i].vol += mr.a * dm;
          if (hi <= 0 ? true : (lo >= 0 ? false : dm < 0)) res.total.aterro += -mr.a * dm; else res.total.corte += mr.a * dm;
          res.pecas.push({ poly: R, f: i, dm: dm });
        }
      }
    });
    return res;
  }
  API.PAPEIS = PAPEIS; API.listar = listar; API.volumeEntre = volumeEntre; API.mapaCalor = mapaCalor; API.FAIXAS_CALOR = FAIXAS_CALOR;
  API.paraCadaSobreposicao = paraCadaSobreposicao;

  /* ============================================================ 3. ANÁLISES
   * Tudo por triângulo: o terreno é linear em cada um, então a declividade e a direção de descida são constantes nele. */
  function gradTri(S, k) { var p = planoDe(S, k); return { b: p.b, c: p.c, pct: 100 * Math.sqrt(p.b * p.b + p.c * p.c) }; }
  /* DECLIVIDADE EM FAIXAS (em % = 100 × tg). `limites` crescentes: faixa i = [limites[i-1], limites[i]) — o valor EXATAMENTE igual ao limite
   * cai na faixa de cima (30% é "30% ou mais"). A de 30% é a da Lei 6.766/79 (loteamento) que o plano manda destacar. */
  var LIMITES_DECLIVIDADE = [3, 8, 15, 30, 45];
  var CORES_DECLIVIDADE = ["#cfe8c4", "#9fd18b", "#f2e285", "#f0a94e", "#d9534f", "#8e1b2b"];
  function declividade(S, limites) {
    var L = (arr(limites).length ? arr(limites) : LIMITES_DECLIVIDADE).map(Number).filter(fin).sort(function (a, b) { return a - b; });
    var faixas = [], i;
    for (i = 0; i <= L.length; i++) {
      var lo = i === 0 ? 0 : L[i - 1], hi = i === L.length ? Infinity : L[i];
      faixas.push({ lo: lo, hi: hi, cor: CORES_DECLIVIDADE[Math.min(i, CORES_DECLIVIDADE.length - 1)], n: 0, areaProj: 0, areaSup: 0, pct: 0,
                    rotulo: i === 0 ? ("até " + L[0] + "%") : (i === L.length ? ("a partir de " + L[i - 1] + "%") : (L[i - 1] + " a " + L[i] + "%")), loteamento: lo === 30 });
    }
    var res = { faixas: faixas, tri: new Array(S && S.ok ? S.T.length : 0), pct: new Array(S && S.ok ? S.T.length : 0), areaProj: 0, areaSup: 0, maxPct: 0, mediaPct: 0 };
    if (!S || !S.ok) return res;
    var soma = 0;
    S.T.forEach(function (t, k) {
      var g = gradTri(S, k), a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]];
      var ap = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2, f = 0;
      while (f < L.length && g.pct >= L[f] - 1e-9) f++;
      res.tri[k] = f; res.pct[k] = g.pct;
      faixas[f].n++; faixas[f].areaProj += ap; faixas[f].areaSup += ap * Math.sqrt(1 + (g.pct / 100) * (g.pct / 100));
      res.areaProj += ap; res.areaSup += ap * Math.sqrt(1 + (g.pct / 100) * (g.pct / 100)); soma += g.pct * ap; if (g.pct > res.maxPct) res.maxPct = g.pct;
    });
    faixas.forEach(function (f) { f.pct = res.areaProj > 0 ? 100 * f.areaProj / res.areaProj : 0; });
    res.mediaPct = res.areaProj > 0 ? soma / res.areaProj : 0;
    return res;
  }
  /* COTAS EM FAIXAS (hipsometria): bandas de altura [y0 + i·passo, …). → { faixas:[{lo, hi, cor, area}], pecas:[{poly, f}] } */
  function rampa(t) {   /* verde → amarelo → marrom → branco */
    var C = [[86, 140, 78], [196, 204, 110], [226, 184, 96], [170, 120, 80], [245, 240, 232]], x = Math.max(0, Math.min(1, t)) * (C.length - 1), i = Math.min(C.length - 2, Math.floor(x)), f = x - i;
    function h(v) { v = Math.round(v); return (v < 16 ? "0" : "") + v.toString(16); }
    return "#" + [0, 1, 2].map(function (k) { return h(C[i][k] + f * (C[i + 1][k] - C[i][k])); }).join("");
  }
  function cotasFaixas(S, opts) {
    opts = opts || {};
    var bt = BT(), res = { faixas: [], pecas: [] };
    if (!S || !S.ok) return res;
    var passo = num(opts.passo, 0), y0, n;
    if (!(passo > 0)) { n = Math.max(2, Math.round(num(opts.n, 8))); passo = (S.zmax - S.zmin) / n || 1; y0 = S.zmin; }
    else { y0 = Math.floor(S.zmin / passo + 1e-9) * passo; n = Math.max(1, Math.ceil((S.zmax - y0) / passo - 1e-9)); }
    if (n > 200) { n = 200; passo = (S.zmax - y0) / n; }
    for (var i = 0; i < n; i++) res.faixas.push({ lo: y0 + i * passo, hi: y0 + (i + 1) * passo, cor: rampa(n > 1 ? i / (n - 1) : 0), area: 0 });
    S.T.forEach(function (t, k) {
      var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]], zmn = Math.min(a[2], b[2], c[2]), zmx = Math.max(a[2], b[2], c[2]), pl = planoDe(S, k);
      var poly = [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]];
      var i0 = Math.max(0, Math.floor((zmn - y0) / passo - 1e-9)), i1 = Math.min(n - 1, Math.floor((zmx - y0) / passo - 1e-9));
      for (var f = i0; f <= i1; f++) {
        var lo = res.faixas[f].lo, hi = res.faixas[f].hi;
        var R = bt.cortarSemiplano(poly, function (p) { return pl.a + pl.b * p[0] + pl.c * p[1] - lo; });
        if (R.length >= 3) R = bt.cortarSemiplano(R, function (p) { return hi - (pl.a + pl.b * p[0] + pl.c * p[1]); });
        if (R.length < 3) continue;
        var m = bt.momentos(R); if (!(m.a > 1e-12)) continue;
        res.faixas[f].area += m.a; res.pecas.push({ poly: R, f: f });
      }
    });
    return res;
  }
  /* ESCOAMENTO: uma seta por triângulo, na direção da descida (−gradiente). → [{k, cx, cz, dx, dz (unitário), pct, plano}] */
  function escoamento(S) {
    var out = [];
    if (!S || !S.ok) return out;
    S.T.forEach(function (t, k) {
      var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]], g = gradTri(S, k), nn = Math.sqrt(g.b * g.b + g.c * g.c);
      out.push({ k: k, cx: (a[0] + b[0] + c[0]) / 3, cz: (a[1] + b[1] + c[1]) / 3, dx: nn > 1e-9 ? -g.b / nn : 0, dz: nn > 1e-9 ? -g.c / nn : 0, pct: g.pct, plano: !(nn > 1e-9) });
    });
    return out;
  }
  /* vizinhança por aresta: nb[k][e] = triângulo do outro lado da aresta e (a de t[e] a t[e+1]) ou −1 */
  function vizinhos(S) {
    var m = {}, nb = S.T.map(function () { return [-1, -1, -1]; });
    S.T.forEach(function (t, k) {
      for (var e = 0; e < 3; e++) {
        var a = t[e], b = t[(e + 1) % 3], ch = a < b ? a + "_" + b : b + "_" + a, o = m[ch];
        if (o === undefined) m[ch] = [k, e]; else { nb[k][e] = o[0]; nb[o[0]][o[1]] = k; }
      }
    });
    return nb;
  }
  /* TALVEGUES: arestas interiores onde os DOIS triângulos escoam um para o outro (o fundo do vale); emendadas em polilinhas,
   * da montante para a jusante. → { arestas:[[i,j]], linhas:[{pts:[[x,z,y]], comprimento}], comprimento } */
  function talvegues(S) {
    var res = { arestas: [], linhas: [], comprimento: 0 };
    if (!S || !S.ok) return res;
    var nb = vizinhos(S), F = escoamento(S);
    S.T.forEach(function (t, k) {
      for (var e = 0; e < 3; e++) {
        var k2 = nb[k][e]; if (k2 < k) continue;       /* -1 e as já vistas */
        var a = S.P[t[e]], b = S.P[t[(e + 1) % 3]], c = S.P[t[(e + 2) % 3]];
        var ex = b[0] - a[0], ez = b[1] - a[1], nx = ez, nz = -ex;                 /* a normal da aresta; aponta para fora de t quando t é anti-horário */
        var L = Math.sqrt(nx * nx + nz * nz); nx /= L; nz /= L;
        /* garante "para fora de t": o vértice oposto fica do lado de dentro */
        if ((c[0] - a[0]) * nx + (c[1] - a[1]) * nz > 0) { nx = -nx; nz = -nz; }
        var f1 = F[k], f2 = F[k2];
        if (f1.plano || f2.plano) continue;
        if (f1.dx * nx + f1.dz * nz > 1e-9 && f2.dx * -nx + f2.dz * -nz > 1e-9) res.arestas.push([t[e], t[(e + 1) % 3]]);
      }
    });
    /* emenda pelas pontas: cada vértice com suas arestas; começa nos de grau ≠ 2 e anda pela vizinha mais baixa */
    var adj = {};
    res.arestas.forEach(function (ar, i) { (adj[ar[0]] = adj[ar[0]] || []).push(i); (adj[ar[1]] = adj[ar[1]] || []).push(i); });
    var usada = {};
    function andar(ini) {
      var pts = [], v = ini, g = 0; pts.push(v);
      while (g++ < 1e6) {
        var cand = (adj[v] || []).filter(function (i) { return !usada[i]; }); if (!cand.length) break;
        var i = cand[0]; usada[i] = 1; v = res.arestas[i][0] === v ? res.arestas[i][1] : res.arestas[i][0]; pts.push(v);
      }
      return pts;
    }
    var vs = Object.keys(adj).map(Number).sort(function (a, b) { return S.P[b][2] - S.P[a][2]; });   /* da mais alta para a mais baixa */
    vs.filter(function (v) { return adj[v].length !== 2; }).concat(vs).forEach(function (v) {
      if (!(adj[v] || []).some(function (i) { return !usada[i]; })) return;
      var pts = andar(v); if (pts.length < 2) return;
      if (S.P[pts[0]][2] < S.P[pts[pts.length - 1]][2]) pts.reverse();
      var len = 0; for (var q = 0; q + 1 < pts.length; q++) { var A = S.P[pts[q]], B = S.P[pts[q + 1]]; len += Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])); }
      res.linhas.push({ pts: pts.map(function (i) { return [S.P[i][0], S.P[i][1], S.P[i][2]]; }), comprimento: len }); res.comprimento += len;
    });
    return res;
  }
  /* DRENAGEM PELOS VÉRTICES: cada vértice escoa pela aresta de MAIOR descida (queda ÷ comprimento) para o vizinho mais baixo;
   * sem vizinho mais baixo = sumidouro (fundo ou borda). → { para:[i|-1], viz:[[…]] } */
  function drenagem(S) {
    var viz = S.P.map(function () { return []; }), seen = {};
    S.T.forEach(function (t) { for (var e = 0; e < 3; e++) { var a = t[e], b = t[(e + 1) % 3], ch = a < b ? a + "_" + b : b + "_" + a; if (seen[ch]) continue; seen[ch] = 1; viz[a].push(b); viz[b].push(a); } });
    var para = S.P.map(function (p, v) {
      var melhor = -1, taxa = 1e-12;
      viz[v].forEach(function (w) {
        var q = S.P[w], dx = q[0] - p[0], dz = q[1] - p[1], queda = p[2] - q[2]; if (!(queda > 1e-12)) return;
        var r = queda / Math.sqrt(dx * dx + dz * dz); if (r > taxa + 1e-15 || (Math.abs(r - taxa) <= 1e-15 && melhor >= 0 && w < melhor)) { taxa = r; melhor = w; }
      });
      return melhor;
    });
    return { para: para, viz: viz };
  }
  function verticeMaisPerto(S, x, z) {
    var m = -1, md = Infinity;
    for (var i = 0; i < S.P.length; i++) { var dx = S.P[i][0] - x, dz = S.P[i][1] - z, d = dx * dx + dz * dz; if (d < md) { md = d; m = i; } }
    return m;
  }
  /* O CAMINHO DA ÁGUA a partir de um ponto: sai do triângulo do ponto pelo vértice mais baixo e desce de vértice em vértice até o sumidouro.
   * → { pts:[[x,z,y]], comprimento, fim:[x,z,y], triangulos:[k] } */
  function caminho(S, x, z) {
    var res = { pts: [], comprimento: 0, triangulos: [], fim: null };
    if (!S || !S.ok) return res;
    var D = S._drn || (Object.defineProperty(S, "_drn", { value: drenagem(S), enumerable: false, configurable: true }), S._drn);
    var y0 = BT().cota(S, x, z); if (y0 == null) return res;
    res.pts.push([x, z, y0]);
    /* o vértice de partida: o mais baixo do triângulo que contém o ponto */
    var v = -1, ks = S._g.g[Math.floor((x - S._g.x0) / S._g.cx) + "|" + Math.floor((z - S._g.z0) / S._g.cz)] || [], k;
    for (var i = 0; i < ks.length; i++) {
      var t = S.T[ks[i]], a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]], dd = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(dd) < 1e-14) continue;
      var l1 = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (z - c[1])) / dd, l2 = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (z - c[1])) / dd, l3 = 1 - l1 - l2;
      if (l1 >= -1e-9 && l2 >= -1e-9 && l3 >= -1e-9) { k = ks[i]; v = t[0]; if (S.P[t[1]][2] < S.P[v][2]) v = t[1]; if (S.P[t[2]][2] < S.P[v][2]) v = t[2]; break; }
    }
    if (v < 0) return res;
    res.triangulos.push(k);
    var g = 0, ult = res.pts[0];
    while (v >= 0 && g++ < S.P.length + 5) {
      var P = S.P[v]; res.pts.push([P[0], P[1], P[2]]);
      res.comprimento += Math.sqrt((P[0] - ult[0]) * (P[0] - ult[0]) + (P[1] - ult[1]) * (P[1] - ult[1])); ult = P;
      v = D.para[v];
    }
    res.fim = res.pts[res.pts.length - 1];
    return res;
  }
  /* BACIA DE CONTRIBUIÇÃO do exutório clicado: o vértice mais próximo do clique e tudo o que escoa até ele (cada vértice desce pela aresta de maior
   * descida); o triângulo entra quando o seu vértice MAIS BAIXO entra. → { exutorio:[x,z,y], vertices:n, triangulos:[k], area, borda:[[[x,z],[x,z]]] (segmentos) } */
  function bacia(S, x, z) {
    var res = { exutorio: null, vertices: 0, triangulos: [], area: 0, borda: [] };
    if (!S || !S.ok) return res;
    var D = S._drn || (Object.defineProperty(S, "_drn", { value: drenagem(S), enumerable: false, configurable: true }), S._drn);
    var ex = verticeMaisPerto(S, x, z); res.exutorio = [S.P[ex][0], S.P[ex][1], S.P[ex][2]];
    /* quem escoa para quem (grafo ao contrário), a partir do exutório */
    var filhos = S.P.map(function () { return []; });
    D.para.forEach(function (w, v) { if (w >= 0) filhos[w].push(v); });
    var dentro = {}, pilha = [ex]; dentro[ex] = 1;
    while (pilha.length) { var v = pilha.pop(); filhos[v].forEach(function (u) { if (!dentro[u]) { dentro[u] = 1; pilha.push(u); } }); }
    res.vertices = Object.keys(dentro).length;
    var uso = {};
    S.T.forEach(function (t, k) {
      var m = t[0]; if (S.P[t[1]][2] < S.P[m][2]) m = t[1]; if (S.P[t[2]][2] < S.P[m][2]) m = t[2];
      if (!dentro[m]) return;
      res.triangulos.push(k);
      var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]]; res.area += Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
      for (var e = 0; e < 3; e++) { var p = t[e], q = t[(e + 1) % 3], ch = p < q ? p + "_" + q : q + "_" + p; (uso[ch] = uso[ch] || { n: 0, p: p, q: q }).n++; }
    });
    Object.keys(uso).forEach(function (ch) { var u = uso[ch]; if (u.n === 1) res.borda.push([[S.P[u.p][0], S.P[u.p][1]], [S.P[u.q][0], S.P[u.q][1]]]); });
    return res;
  }
  API.declividade = declividade; API.LIMITES_DECLIVIDADE = LIMITES_DECLIVIDADE; API.cotasFaixas = cotasFaixas; API.escoamento = escoamento;
  API.talvegues = talvegues; API.caminho = caminho; API.bacia = bacia; API.drenagem = drenagem; API.vizinhos = vizinhos;

  /* ============================================================ 4. EDIÇÃO E QUALIDADE */
  /* o triângulo que contém (x, z): índice ou −1 */
  function triDe(S, x, z) {
    if (!S || !S.ok || !S._g) return -1;
    var G = S._g, i = Math.floor((x - G.x0) / G.cx), j = Math.floor((z - G.z0) / G.cz), ks = G.g[i + "|" + j];
    if (!ks) {
      i = Math.min(i, Math.round((G.caixa[2] - G.x0) / G.cx) - 1); j = Math.min(j, Math.round((G.caixa[3] - G.z0) / G.cz) - 1);
      ks = G.g[i + "|" + j]; if (!ks) return -1;
    }
    for (var n = 0; n < ks.length; n++) {
      var t = S.T[ks[n]], a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]], d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(d) < 1e-14) continue;
      var l1 = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (z - c[1])) / d, l2 = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (z - c[1])) / d, l3 = 1 - l1 - l2;
      if (l1 >= -1e-9 && l2 >= -1e-9 && l3 >= -1e-9) return ks[n];
    }
    return -1;
  }
  /* muda a cota do ponto em (x, z) (1 mm) numa lista de pontos; devolve a lista NOVA (a original não é tocada) */
  function editarCota(pontos, x, z, y) {
    var k = chave(x, z), achou = false;
    var out = arr(pontos).map(function (q) {
      var p = pXZ(q);
      if (chave(p.x, p.z) === k) { achou = true; return { x: p.x, z: p.z, y: y }; }
      return { x: p.x, z: p.z, y: p.y };
    });
    return achou ? out : null;
  }
  /* TROCAR A DIAGONAL da aresta i–j (índices de S.P): vira a outra diagonal do quadrilátero. Recusa aresta da borda, fixa ou quadrilátero côncavo.
   * → { ok, S, quebra:{tipo:"diagonal", pts:[…]} (para gravar na op e a troca valer no replay) } ou { ok:false, motivo } */
  function trocarDiagonal(S, i, j) {
    var bt = BT(); if (!S || !S.ok) return { ok: false, motivo: "Sem superfície." };
    var ts = [];
    S.T.forEach(function (t, k) { if (t.indexOf(i) >= 0 && t.indexOf(j) >= 0) ts.push(k); });
    if (ts.length !== 2) return { ok: false, motivo: "A aresta está na borda da superfície: não tem outra diagonal." };
    var fx = (S.fixas || []).some(function (f) { return (f[0] === i && f[1] === j) || (f[0] === j && f[1] === i); });
    if (fx) return { ok: false, motivo: "A aresta é uma linha de quebra ou de contorno: não pode ser trocada." };
    var t1 = S.T[ts[0]], t2 = S.T[ts[1]];
    var c = t1.filter(function (v) { return v !== i && v !== j; })[0], d = t2.filter(function (v) { return v !== i && v !== j; })[0];
    function o(a, b, e) { return (S.P[b][0] - S.P[a][0]) * (S.P[e][1] - S.P[a][1]) - (S.P[b][1] - S.P[a][1]) * (S.P[e][0] - S.P[a][0]); }
    /* quadrilátero c, i, d, j convexo: c e d de lados opostos de i–j e i, j de lados opostos de c–d */
    if (!(o(i, j, c) * o(i, j, d) < 0 && o(c, d, i) * o(c, d, j) < 0)) return { ok: false, motivo: "O quadrilátero é côncavo: a outra diagonal sairia do terreno." };
    var T2 = S.T.map(function (t) { return t.slice(); });
    function ccw3(a, b, e) { return o(a, b, e) > 0 ? [a, b, e] : [a, e, b]; }
    T2[ts[0]] = ccw3(c, d, i); T2[ts[1]] = ccw3(c, d, j);
    var P2 = S.P.map(function (q) { return q.slice(); }), S2 = bt.montar(P2, T2, (S.avisos || []).slice(), true);
    var fixas = (S.fixas || []).map(function (f) { return f.slice(); }); fixas.push([c, d]);
    Object.defineProperty(S2, "fixas", { value: fixas, enumerable: false, configurable: true });
    return { ok: true, S: S2, quebra: { tipo: "diagonal", pts: [{ x: r6(S.P[c][0]), z: r6(S.P[c][1]), y: r6(S.P[c][2]) }, { x: r6(S.P[d][0]), z: r6(S.P[d][1]), y: r6(S.P[d][2]) }] } };
  }
  /* SIMPLIFICAR com ERRO VERTICAL MÁXIMO declarado. Método: começa só com o que é obrigatório (casco, vértices de quebra, contorno e ilhas) e vai INSERINDO,
   * a cada rodada, o pior ponto de cada triângulo que ainda erra mais que erroMax (cota do ponto original − cota do TIN simplificado). Para quando
   * nenhum ponto do levantamento erra mais que erroMax. O limite vale nos PONTOS do levantamento (entre eles o TIN é linear, como o original).
   * → { pontos:[{x,z,y}], antes, depois, removidos, erroMax (pedido), erroReal (o maior medido), rodadas, S } */
  function simplificar(pontos, erroMax, opts) {
    var bt = BT(); opts = opts || {}; erroMax = num(erroMax, 0.1);
    var todos = [], vistos = {};
    arr(pontos).forEach(function (q) { var p = pXZ(q); if (!fin(p.x) || !fin(p.z) || !fin(p.y)) return; var k = chave(p.x, p.z); if (vistos[k]) return; vistos[k] = 1; todos.push({ x: p.x, z: p.z, y: p.y }); });
    var res = { pontos: todos, antes: todos.length, depois: todos.length, removidos: 0, erroMax: erroMax, erroReal: 0, rodadas: 0, S: null };
    if (todos.length < 4) { res.S = triangular(todos, opts); return res; }
    var obrig = {};
    var H = bt.casco(todos.map(function (p) { return [p.x, p.z]; }));
    H.forEach(function (h) { obrig[chave(h[0], h[1])] = 1; });
    arr(opts.quebras).forEach(function (q) { arr(q.pts).forEach(function (p) { obrig[chave(Number(p.x), Number(p.z))] = 1; }); });
    [arr(opts.limite)].concat(arr(opts.ilhas).map(function (i) { return Array.isArray(i) ? i : arr(i && i.pts); })).forEach(function (R) { R.forEach(function (p) { obrig[chave(Number(p.x), Number(p.z))] = 1; }); });
    var sel = {}, lista = [];
    todos.forEach(function (p, i) { if (obrig[chave(p.x, p.z)]) { sel[i] = 1; lista.push(p); } });
    if (lista.length < 3) { todos.slice(0, 3).forEach(function (p, i) { if (!sel[i]) { sel[i] = 1; lista.push(p); } }); }
    var S = null, g = 0, LIM = 80;
    while (g++ < LIM) {
      S = triangular(lista, opts);
      if (!S.ok) break;
      var pior = {}, maior = 0, algum = false;
      for (var i = 0; i < todos.length; i++) {
        if (sel[i]) continue;
        var p = todos[i], k = triDe(S, p.x, p.z); if (k < 0) continue;
        var pl = bt.plano(S, k), e = Math.abs(p.y - (pl.a + pl.b * p.x + pl.c * p.z));
        if (e > maior) maior = e;
        if (e > erroMax + 1e-12 && (!pior[k] || e > pior[k].e)) pior[k] = { i: i, e: e };
      }
      var ks = Object.keys(pior);
      if (!ks.length) { res.erroReal = maior; break; }
      ks.forEach(function (k) { var i = pior[k].i; sel[i] = 1; lista.push(todos[i]); algum = true; });
      if (!algum) break;
    }
    res.rodadas = g;
    /* o erro real: o maior, medido de novo no resultado final, sobre TODOS os pontos do levantamento que caem na superfície */
    if (S && S.ok) {
      var m = 0; todos.forEach(function (p) { var z = bt.cota(S, p.x, p.z); if (z != null) m = Math.max(m, Math.abs(p.y - z)); });
      res.erroReal = m; res.S = S;
    }
    res.pontos = lista; res.depois = lista.length; res.removidos = todos.length - lista.length;
    return res;
  }
  /* RELATÓRIO DE QUALIDADE do TIN. opts: { areaMin (m², padrão 1e-6), anguloMin (°, padrão 5), dzPico (m; padrão max(0,3; 4× a queda média das arestas)), pontos (a lista bruta, para achar duplicados) }
   * → { ok, degenerados:[k], agulhas:[{k, angulo}], picos:[{i, x, z, y, dz, tipo}], duplicados:{mesmaPlanta, conflitantes, lista:[{x,z,y1,y2}]}, resumo, avisos } */
  function qualidade(S, opts) {
    opts = opts || {};
    var r = { ok: true, degenerados: [], agulhas: [], picos: [], duplicados: { mesmaPlanta: 0, conflitantes: 0, lista: [] }, resumo: {}, avisos: [] };
    if (!S || !S.ok) { r.ok = false; r.avisos.push("Sem superfície válida."); return r; }
    var areaMin = num(opts.areaMin, 1e-6), angMin = num(opts.anguloMin, 5), menorAng = 180, maiorAresta = 0, somaDz = 0, nDz = 0;
    S.T.forEach(function (t, k) {
      var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]];
      var ar = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
      var L = [Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1]), Math.hypot(a[0] - c[0], a[1] - c[1])];
      L.forEach(function (l) { if (l > maiorAresta) maiorAresta = l; });
      if (ar < areaMin) { r.degenerados.push(k); return; }
      /* menor ângulo pela lei dos cossenos */
      var m = 180;
      for (var e = 0; e < 3; e++) { var l1 = L[e], l2 = L[(e + 1) % 3], l3 = L[(e + 2) % 3]; var ang = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + l2 * l2 - l3 * l3) / (2 * l1 * l2)))) * 180 / Math.PI; if (ang < m) m = ang; }
      if (m < menorAng) menorAng = m;
      if (m < angMin) r.agulhas.push({ k: k, angulo: m });
    });
    var viz = S.P.map(function () { return []; }), seen = {};
    S.T.forEach(function (t) { for (var e = 0; e < 3; e++) { var a = t[e], b = t[(e + 1) % 3], ch = a < b ? a + "_" + b : b + "_" + a; if (seen[ch]) continue; seen[ch] = 1; viz[a].push(b); viz[b].push(a); somaDz += Math.abs(S.P[a][2] - S.P[b][2]); nDz++; } });
    var dzPico = num(opts.dzPico, Math.max(0.3, 4 * (nDz ? somaDz / nDz : 0)));
    S.P.forEach(function (p, i) {
      var v = viz[i]; if (v.length < 3) return;
      var mx = -Infinity, mn = Infinity; v.forEach(function (w) { var y = S.P[w][2]; if (y > mx) mx = y; if (y < mn) mn = y; });
      if (p[2] - mx > dzPico) r.picos.push({ i: i, x: p[0], z: p[1], y: p[2], dz: p[2] - mx, tipo: "pico" });
      else if (mn - p[2] > dzPico) r.picos.push({ i: i, x: p[0], z: p[1], y: p[2], dz: mn - p[2], tipo: "poço" });
    });
    if (arr(opts.pontos).length) {
      var vis = {};
      arr(opts.pontos).forEach(function (q) {
        var p = pXZ(q); if (!fin(p.x) || !fin(p.z) || !fin(p.y)) return; var k = chave(p.x, p.z);
        if (vis[k] === undefined) { vis[k] = p.y; return; }
        r.duplicados.mesmaPlanta++;
        if (Math.abs(vis[k] - p.y) > 0.01) { r.duplicados.conflitantes++; r.duplicados.lista.push({ x: p.x, z: p.z, y1: vis[k], y2: p.y }); }
      });
    }
    if (r.degenerados.length) r.avisos.push(r.degenerados.length + " triângulo(s) degenerado(s) (área menor que " + areaMin + " m²).");
    if (r.agulhas.length) r.avisos.push(r.agulhas.length + " triângulo(s) em agulha (ângulo menor que " + angMin + "°).");
    if (r.picos.length) r.avisos.push(r.picos.length + " pico(s)/poço(s) isolado(s) (mais de " + r6(dzPico) + " m acima/abaixo de todos os vizinhos).");
    if (r.duplicados.conflitantes) r.avisos.push(r.duplicados.conflitantes + " ponto(s) na mesma posição com cotas diferentes.");
    r.ok = !r.degenerados.length && !r.agulhas.length && !r.picos.length && !r.duplicados.conflitantes;
    r.resumo = { pontos: S.P.length, triangulos: S.T.length, areaProjetada: S.areaProjetada, menorAngulo: menorAng, maiorAresta: maiorAresta, dzPico: dzPico };
    return r;
  }
  API.triDe = triDe; API.editarCota = editarCota; API.trocarDiagonal = trocarDiagonal; API.simplificar = simplificar; API.qualidade = qualidade;
  /*@@SECOES@@*/
  global.InfSuperficie = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
