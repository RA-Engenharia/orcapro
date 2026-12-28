/* =====================================================================
 * hidpecafoto.js (HidPecaFoto) — A PEÇA COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (27/12/2026): "o registro também, tem que colocar igual tá no catálogo. Tem que chegar a textura também do mesmo jeito".
 * A folha, a miniatura e o 3D desenham a MESMA malha; então a correção é na malha: superfície curva com normal contínua (nada de faixa
 * facetada) e aresta viva só onde a peça tem.
 *
 * O QUE TEM AQUI
 *   núcleo     — torno, loft e placa em malha SOLDADA; `vincar` separa os vértices só onde o ângulo entre as faces passa do vinco e devolve a
 *                normal média do lado liso (a conta das normais é uma só para toda peça);
 *   monobloco  — registro de esfera monobloco, soldável e roscável (cotas A, B, C e D da ficha por DN).
 *
 * ⚠ ORIGEM DAS MEDIDAS
 *   Cota de ficha: vem de js/hidfotosdados.js (id da ficha) — nunca copiada para cá.
 *   Forma sem cota (raio do bojo, aba da bolsa, cubo, espessura da alavanca): PROPORÇÃO medida no desenho em escala da própria ficha ou na foto,
 *   escalada pela cota mais próxima. A saída diz quais são (`cotas.proporcao`).
 *   Nenhum arquivo do fabricante é lido ou embutido: a malha é nossa.
 *
 * ARESTA NA LUZ: o vértice pode trazer um 4º número (m.luz = true): +0,4 = a aresta arredondada que na foto é um fio de luz; −0,3 = o canto que é mais escuro do que
 * a sombra de contato explica. `vincar` devolve em `luz` e a conta final é esc = 1 − (1 − oclusão)·(1 + luz).
 *
 * SAÍDA: { partes: [{ papel, malha: { pos, nrm, idx, cascas } }], cotas } em METROS, no sistema da peça (X = eixo do tubo, Y = para onde a haste
 * aponta, origem no meio). Quem chama gira e translada (`por`).
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, raio de arredondamento e segmentos de malha; nenhum valor de norma */
  var MM = 0.001, TAU = Math.PI * 2;

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vx(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function pe(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function nr(a) { var L = Math.sqrt(pe(a, a)); return L > 1e-14 ? [a[0] / L, a[1] / L, a[2] / L] : [0, 0, 0]; }

  /* ------------------------------------------------------------------ MALHA SOLDADA: v = [[x,y,z]…] em mm, f = [[a,b,c]…] */
  function Bruta() { return { v: [], f: [], ini: 0 }; }
  function abrir(m) { m.ini = m.f.length; }
  /* fecha a casca: volume com sinal negativo = a casca saiu do avesso → vira. Assim o perfil pode vir em qualquer sentido */
  function fechar(m) {
    var s = 0, i, t;
    for (i = m.ini; i < m.f.length; i++) { t = m.f[i]; s += pe(m.v[t[0]], vx(m.v[t[1]], m.v[t[2]])); }
    if (s < 0) for (i = m.ini; i < m.f.length; i++) { t = m.f[i]; m.f[i] = [t[0], t[2], t[1]]; }
    m.cascas = m.cascas || []; m.cascas.push([m.ini, m.f.length]);
  }
  function tri(m, a, b, c) { if (a !== b && b !== c && a !== c) m.f.push([a, b, c]); }
  function anel(m, pts) { var a = m.v.length, i; for (i = 0; i < pts.length; i++) m.v.push(pts[i]); return { i: a, n: pts.length }; }
  function liga(m, A, B) {   /* dois anéis (mesma contagem) ou anel e ponta */
    var n = Math.max(A.n, B.n), j, k;
    for (j = 0; j < n; j++) {
      k = (j + 1) % n;
      if (A.n > 1 && B.n > 1) { tri(m, A.i + j, A.i + k, B.i + j); tri(m, A.i + k, B.i + k, B.i + j); }
      else if (B.n > 1) tri(m, A.i, B.i + k, B.i + j);
      else if (A.n > 1) tri(m, A.i + j, A.i + k, B.i);
    }
  }
  function tampa(m, A, inverte) {   /* leque pelo centro: seção convexa */
    var c = [0, 0, 0], j, q; for (j = 0; j < A.n; j++) { q = m.v[A.i + j]; c[0] += q[0]; c[1] += q[1]; c[2] += q[2]; }
    m.v.push([c[0] / A.n, c[1] / A.n, c[2] / A.n]); var k = m.v.length - 1;
    for (j = 0; j < A.n; j++) { if (inverte) tri(m, k, A.i + (j + 1) % A.n, A.i + j); else tri(m, k, A.i + j, A.i + (j + 1) % A.n); }
  }
  /* loft: anéis de mesma contagem, com tampa nas duas pontas (ou a volta fechada: o último anel liga no primeiro) */
  function loft(m, aneis, o) {
    o = o || {}; abrir(m);
    var R = aneis.map(function (p) { return anel(m, p); }), i;
    for (i = 1; i < R.length; i++) liga(m, R[i - 1], R[i]);
    if (o.volta) liga(m, R[R.length - 1], R[0]);
    else { if (R[0].n > 1) tampa(m, R[0], true); if (R[R.length - 1].n > 1) tampa(m, R[R.length - 1], false); }
    fechar(m);
  }
  /* torno: perfil [[s, r]…] em volta do eixo `eixo` a partir de `c`. perfil fechado (o.volta) = peça vazada; senão começa e acaba em r = 0 */
  function torno(m, perfil, segs, o) {
    o = o || {};
    var e = o.eixo || [1, 0, 0], c = o.c || [0, 0, 0], u = o.u || (Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
    u = nr(sub(u, [e[0] * pe(u, e), e[1] * pe(u, e), e[2] * pe(u, e)])); var w = vx(e, u);
    abrir(m);
    /* o.aberto = o perfil é a volta inteira da seção e toca o eixo no meio dela (copo com fundo): liga o último anel no primeiro e pula o trecho em cima do eixo */
    var P = perfil.slice(); if (o.aberto) o.volta = true; if (!o.volta) { if (P[0][1] > 1e-9) P.unshift([P[0][0], 0]); if (P[P.length - 1][1] > 1e-9) P.push([P[P.length - 1][0], 0]); }
    var R = P.map(function (q) {
      var p0 = [c[0] + e[0] * q[0], c[1] + e[1] * q[0], c[2] + e[2] * q[0]]; if (q[1] <= 1e-9) return anel(m, [p0]);
      var pts = [], j, a, x, y; for (j = 0; j < segs; j++) { a = TAU * j / segs + (o.fase || 0); x = Math.cos(a) * q[1]; y = Math.sin(a) * q[1]; pts.push([p0[0] + u[0] * x + w[0] * y, p0[1] + u[1] * x + w[1] * y, p0[2] + u[2] * x + w[2] * y]); }
      return anel(m, pts);
    }), i;
    for (i = 1; i < R.length; i++) if (R[i - 1].n > 1 || R[i].n > 1) liga(m, R[i - 1], R[i]);
    if (o.volta) liga(m, R[R.length - 1], R[0]);
    fechar(m);
  }
  /* pontos de um arco (centro cs,cr; raio; de a0 a a1 em radianos) para o perfil do torno */
  function arco(cs, cr, R, a0, a1, n) { var o = [], i, a; for (i = 0; i <= n; i++) { a = a0 + (a1 - a0) * i / n; o.push([cs + R * Math.cos(a), cr + R * Math.sin(a)]); } return o; }

  /* VINCO: solda o que é liso, separa o que é aresta. Normal = média das faces lisas do vértice, pesada por área × ângulo (a face grande e plana
     não é puxada pelo filete estreito do lado). Devolve as listas do contrato do HidGeo ({pos,nrm,idx,cascas}) em metros */
  function vincar(m, graus) {
    var lim = Math.cos((graus == null ? 32 : graus) * Math.PI / 180), nf = m.f.length, N = [], A = [], i, j, k, t, a, b, c, n, L;
    for (i = 0; i < nf; i++) { t = m.f[i]; a = m.v[t[0]]; b = m.v[t[1]]; c = m.v[t[2]]; n = vx(sub(b, a), sub(c, a)); L = Math.sqrt(pe(n, n)); A.push(L / 2); N.push(L > 1e-14 ? [n[0] / L, n[1] / L, n[2] / L] : null); }
    var ar = {}, porV = [], pai = [];
    function acha(x) { while (pai[x] !== x) { pai[x] = pai[pai[x]]; x = pai[x]; } return x; }
    for (i = 0; i < m.v.length; i++) porV.push([]);
    for (i = 0; i < nf; i++) for (j = 0; j < 3; j++) { k = i * 3 + j; pai.push(k); porV[m.f[i][j]].push(k); var p = m.f[i][j], q = m.f[i][(j + 1) % 3], ch = p < q ? p + "_" + q : q + "_" + p; (ar[ch] = ar[ch] || []).push(i); }
    function canto(fa, v) { t = m.f[fa]; return fa * 3 + (t[0] === v ? 0 : t[1] === v ? 1 : 2); }
    Object.keys(ar).forEach(function (ch) {
      var fs = ar[ch]; if (fs.length !== 2) return; var n0 = N[fs[0]], n1 = N[fs[1]];
      if (n0 && n1 && pe(n0, n1) < lim) return;   /* aresta viva */
      ch.split("_").forEach(function (vs) { var v = +vs, x = acha(canto(fs[0], v)), y = acha(canto(fs[1], v)); if (x !== y) pai[x] = y; });
    });
    var pos = [], nrm = [], idx = new Array(nf * 3), novo = {}, soma = [], luz = m.luz ? [] : null;
    for (i = 0; i < nf; i++) for (j = 0; j < 3; j++) {
      k = acha(i * 3 + j); var v0 = m.f[i][j];
      if (novo[k] == null) { novo[k] = soma.length; soma.push([0, 0, 0]); pos.push(m.v[v0][0] * MM, m.v[v0][1] * MM, m.v[v0][2] * MM); if (luz) luz.push(m.v[v0][3] || 0); }
      idx[i * 3 + j] = novo[k];
      if (N[i]) { a = m.v[v0]; b = nr(sub(m.v[m.f[i][(j + 1) % 3]], a)); c = nr(sub(m.v[m.f[i][(j + 2) % 3]], a)); L = A[i] * Math.acos(Math.max(-1, Math.min(1, pe(b, c)))); n = soma[novo[k]]; n[0] += N[i][0] * L; n[1] += N[i][1] * L; n[2] += N[i][2] * L; }
    }
    soma.forEach(function (q0) { var z = nr(q0); nrm.push(z[0], z[1], z[2]); });
    return { pos: pos, nrm: nrm, idx: idx, luz: luz, cascas: (m.cascas || []).map(function (z) { return [z[0] * 3, z[1] * 3]; }) };
  }
  /* a malha da peça posta no lugar: origem C (m) e os eixos X, Y, Z da peça no mundo (base destra) */
  function por(ml, C, X, Y, Z) {
    function ap(l, com) { var o = new Array(l.length), i; for (i = 0; i < l.length; i += 3) { o[i] = X[0] * l[i] + Y[0] * l[i + 1] + Z[0] * l[i + 2] + (com ? C[0] : 0); o[i + 1] = X[1] * l[i] + Y[1] * l[i + 1] + Z[1] * l[i + 2] + (com ? C[1] : 0); o[i + 2] = X[2] * l[i] + Y[2] * l[i + 1] + Z[2] * l[i + 2] + (com ? C[2] : 0); } return o; }
    var o = { pos: ap(ml.pos, true), nrm: ap(ml.nrm, false), idx: ml.idx.slice(), cascas: ml.cascas.slice() }; if (ml.esc) o.esc = ml.esc.slice(); return o;
  }

  /* ================================================================== SOMBRA DE CONTATO (oclusão), por vértice
   * Pedido do Rogério: "falta ajustar sombras e mais tonalidade nas cores para ficar idêntico". A luz da cena não sabe que o fundo da bolsa, o canto embaixo da
   * aba e o pé das nervuras recebem menos luz: a boca saía clara por dentro e a peça parecia de papel. Aqui cada vértice olha em volta (raios em direções fixas,
   * até `alcance`) e guarda quanto do céu dele está tapado: 0 = livre, 1 = fechado. Quem pinta multiplica a luz por (1 − esc) — no 3D, na miniatura e na folha.
   *   partes = [{ v: [x,y,z…] em metros, f: [i,j,k…], tapa: false = não faz sombra nos outros (fita, gravação) }]  →  [[esc por vértice], …]
   * Vértice DENTRO de outra peça (o pé da boca some no corpo) não tem céu nenhum: recebe a média dos vizinhos de fora, senão a mancha preta vazava para a face. */
  var DIRS = null;
  function direcoes(n) { var o = [], i, y, r, a; for (i = 0; i < n; i++) { y = 1 - 2 * (i + 0.5) / n; r = Math.sqrt(1 - y * y); a = i * 2.399963229728653; o.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return o; }
  /* lado da casa da grade. ⚠ peça comprida (haste de 3 m, poste de 7 m com a caixa de medição): dividindo só pelo lado maior, a caixa inteira caía numa casa de 20 cm e cada raio
     testava milhares de triângulos (7 s no padrão de entrada). A casa menor só muda o tempo: o raio acha o mesmo triângulo. */
  function casaDaGrade(h, ex, ey, ez, nt) { var L = Math.max(ex, ey, ez), m = 0.02; return L < 1.5 ? h : Math.min(h, Math.max(L / 400, Math.pow(Math.max(ex, m) * Math.max(ey, m) * Math.max(ez, m) / (40 * nt), 1 / 3))); }
  function oclusao(partes, o) {
    o = o || {}; var R = o.alcance || 0.3, dirs = o.raios ? direcoes(o.raios) : (DIRS = DIRS || direcoes(48)), x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1b = -1e9, i, j, k, p, a, b, c, e, nt = 0;
    partes.forEach(function (q) { if (q.tapa !== false) nt += Math.floor(q.f.length / 3); });
    var T = new Float64Array(nt * 9); k = 0;
    partes.forEach(function (q) { if (q.tapa === false) return; var v = q.v, f = q.f; for (i = 0; i + 2 < f.length; i += 3) { a = f[i] * 3; b = f[i + 1] * 3; c = f[i + 2] * 3; for (e = 0; e < 3; e++) { T[k + e] = v[a + e]; T[k + 3 + e] = v[b + e] - v[a + e]; T[k + 6 + e] = v[c + e] - v[a + e]; } k += 9; } for (i = 0; i < v.length; i += 3) { if (v[i] < x0) x0 = v[i]; if (v[i] > x1) x1 = v[i]; if (v[i + 1] < y0) y0 = v[i + 1]; if (v[i + 1] > y1) y1 = v[i + 1]; if (v[i + 2] < z0) z0 = v[i + 2]; if (v[i + 2] > z1b) z1b = v[i + 2]; } });
    /* grade regular com a lista de triângulos de cada casa. ⚠ laços sem função nem lista nova por raio: a 1ª versão levava 8 s por caixa, esta leva décimos */
    var lado = Math.max(x1 - x0, y1 - y0, z1b - z0, 1e-6), G = Math.max(6, Math.min(40, Math.round(Math.pow(nt, 1 / 3) * 1.8))), h = casaDaGrade(lado / G * 1.0001, x1 - x0, y1 - y0, z1b - z0, nt), dx = Math.max(1, Math.ceil((x1 - x0) / h + 1e-6)), dy = Math.max(1, Math.ceil((y1 - y0) / h + 1e-6)), dz = Math.max(1, Math.ceil((z1b - z0) / h + 1e-6)), nc = dx * dy * dz, ini = new Int32Array(nc + 1), lst = null, passo, ax, bx, ay, by, az, bz;
    function lim(v, m, n) { var z = Math.floor((v - m) / h); return z < 0 ? 0 : z >= n ? n - 1 : z; }
    for (passo = 0; passo < 2; passo++) {
      if (passo) { for (i = 0; i < nc; i++) ini[i + 1] += ini[i]; lst = new Int32Array(ini[nc]); var pos = ini.slice(0, nc); }
      for (i = 0; i < nt; i++) {
        p = i * 9; ax = lim(Math.min(T[p], T[p] + T[p + 3], T[p] + T[p + 6]) - 1e-6, x0, dx); bx = lim(Math.max(T[p], T[p] + T[p + 3], T[p] + T[p + 6]) + 1e-6, x0, dx); ay = lim(Math.min(T[p + 1], T[p + 1] + T[p + 4], T[p + 1] + T[p + 7]) - 1e-6, y0, dy); by = lim(Math.max(T[p + 1], T[p + 1] + T[p + 4], T[p + 1] + T[p + 7]) + 1e-6, y0, dy); az = lim(Math.min(T[p + 2], T[p + 2] + T[p + 5], T[p + 2] + T[p + 8]) - 1e-6, z0, dz); bz = lim(Math.max(T[p + 2], T[p + 2] + T[p + 5], T[p + 2] + T[p + 8]) + 1e-6, z0, dz);
        for (a = ax; a <= bx; a++) for (b = ay; b <= by; b++) for (c = az; c <= bz; c++) { k = a + dx * (b + dy * c); if (passo) lst[pos[k]++] = i; else ini[k + 1]++; }
      }
    }
    var visto = new Int32Array(nt), vez = 0, bateu = -1;
    /* o.rebote (refletância 0–1 da peça, uma por parte): a LUZ QUE A PRÓPRIA PEÇA DEVOLVE. Sem ela o fundo do alojamento do anel, que não vê o céu, saía preto numa peça branca; na foto ele é só
       mais escuro e mais quente. Cada raio guarda o triângulo onde bateu e a luz volta em algumas rodadas */
    var RB = o.rebote || null, nTot = 0, base = [], quinas = null, ondeT = null, pesoT = null, nD = dirs.length;
    if (RB) {
      partes.forEach(function (q) { base.push(nTot); nTot += q.v.length / 3; }); quinas = new Int32Array(nt * 3); k = 0;
      partes.forEach(function (q, ip) { if (q.tapa === false) return; for (i = 0; i + 2 < q.f.length; i += 3) { quinas[k++] = base[ip] + q.f[i]; quinas[k++] = base[ip] + q.f[i + 1]; quinas[k++] = base[ip] + q.f[i + 2]; } });
      ondeT = new Int32Array(nTot * nD).fill(-1); pesoT = new Float32Array(nTot * nD);
    }
    /* o 1º triângulo no caminho: distância (negativa quando a face vista é a de DENTRO — o ponto está enterrado num sólido); 0 = livre. O ponto de saída está sempre dentro da grade (é um vértice) */
    function raio(x, y, z, d0, d1, d2) {
      vez++; var ix = lim(x, x0, dx), iy = lim(y, y0, dy), iz = lim(z, z0, dz), a0 = d0 < 0 ? -d0 : d0, a1 = d1 < 0 ? -d1 : d1, a2 = d2 < 0 ? -d2 : d2;
      var tx = a0 < 1e-9 ? 1e9 : (x0 + (ix + (d0 > 0 ? 1 : 0)) * h - x) / d0, ty = a1 < 1e-9 ? 1e9 : (y0 + (iy + (d1 > 0 ? 1 : 0)) * h - y) / d1, tz = a2 < 1e-9 ? 1e9 : (z0 + (iz + (d2 > 0 ? 1 : 0)) * h - z) / d2, sx = a0 < 1e-9 ? 1e9 : h / a0, sy = a1 < 1e-9 ? 1e9 : h / a1, sz = a2 < 1e-9 ? 1e9 : h / a2, melhor = R, sinal = 0;
      for (;;) {
        var cl = ix + dx * (iy + dy * iz), q = ini[cl], qf = ini[cl + 1], fim = tx < ty ? (tx < tz ? tx : tz) : (ty < tz ? ty : tz);
        for (; q < qf; q++) {
          var id = lst[q]; if (visto[id] === vez) continue; visto[id] = vez; var w = id * 9;
          var ex = T[w + 3], ey = T[w + 4], ez = T[w + 5], fx = T[w + 6], fy = T[w + 7], fz = T[w + 8], px = d1 * fz - d2 * fy, py = d2 * fx - d0 * fz, pz = d0 * fy - d1 * fx, det = ex * px + ey * py + ez * pz;
          if (det > -1e-14 && det < 1e-14) continue;
          var inv = 1 / det, ux = x - T[w], uy = y - T[w + 1], uz = z - T[w + 2], uu = (ux * px + uy * py + uz * pz) * inv; if (uu < 0 || uu > 1) continue;
          var qx = uy * ez - uz * ey, qy = uz * ex - ux * ez, qz = ux * ey - uy * ex, vv = (d0 * qx + d1 * qy + d2 * qz) * inv; if (vv < 0 || uu + vv > 1) continue;
          var t = (fx * qx + fy * qy + fz * qz) * inv; if (t > 1e-5 && t < melhor) { melhor = t; sinal = det > 0 ? 1 : -1; bateu = id; }
        }
        if ((sinal && melhor <= fim) || fim >= R) break;
        if (tx <= ty && tx <= tz) { ix += d0 > 0 ? 1 : -1; if (ix < 0 || ix >= dx) break; tx += sx; } else if (ty <= tz) { iy += d1 > 0 ? 1 : -1; if (iy < 0 || iy >= dy) break; ty += sy; } else { iz += d2 > 0 ? 1 : -1; if (iz < 0 || iz >= dz) break; tz += sz; }
      }
      return sinal ? melhor * sinal : 0;
    }
    var saida = partes.map(function (q, iq) {
      if (q.recebe === false) return new Array(q.v.length / 3).join("0").split("").concat("0").map(Number);   /* peça que já é o escuro (fundo da boca, fita do sulco): sem conta */
      var nV = q.v.length / 3, N = new Float64Array(nV * 3), esc = new Array(nV), dentro = [], viz = null;
      for (i = 0; i + 2 < q.f.length; i += 3) {
        a = q.f[i] * 3; b = q.f[i + 1] * 3; c = q.f[i + 2] * 3; var ux = q.v[b] - q.v[a], uy = q.v[b + 1] - q.v[a + 1], uz = q.v[b + 2] - q.v[a + 2], wx = q.v[c] - q.v[a], wy = q.v[c + 1] - q.v[a + 1], wz = q.v[c + 2] - q.v[a + 2], gx = uy * wz - uz * wy, gy = uz * wx - ux * wz, gz = ux * wy - uy * wx;
        [a, b, c].forEach(function (g) { N[g] += gx; N[g + 1] += gy; N[g + 2] += gz; });
      }
      /* centro das faces do vértice: o vértice enterrado noutra peça olha de um ponto a caminho dele */
      var M = new Float64Array(nV * 4); for (i = 0; i + 2 < q.f.length; i += 3) for (j = 0; j < 3; j++) { a = q.f[i + j]; for (k = 1; k < 3; k++) { b = q.f[i + (j + k) % 3] * 3; M[a * 4] += q.v[b]; M[a * 4 + 1] += q.v[b + 1]; M[a * 4 + 2] += q.v[b + 2]; M[a * 4 + 3]++; } }
      function olha(i, f) {
        var nx0 = N[i * 3], ny0 = N[i * 3 + 1], nz0 = N[i * 3 + 2], L = Math.sqrt(nx0 * nx0 + ny0 * ny0 + nz0 * nz0); if (!(L > 0)) return 0; nx0 /= L; ny0 /= L; nz0 /= L;
        var m = M[i * 4 + 3] || 1, s = 0, tot = 0, atras = 0, nR = 0, ox = q.v[i * 3] + nx0 * 6e-4 + (M[i * 4] / m - q.v[i * 3]) * f, oy = q.v[i * 3 + 1] + ny0 * 6e-4 + (M[i * 4 + 1] / m - q.v[i * 3 + 1]) * f, oz = q.v[i * 3 + 2] + nz0 * 6e-4 + (M[i * 4 + 2] / m - q.v[i * 3 + 2]) * f;
        for (j = 0; j < dirs.length; j++) { var d = dirs[j], co = d[0] * nx0 + d[1] * ny0 + d[2] * nz0; if (co < 0.08) continue; nR++; tot += co; var t = raio(ox, oy, oz, d[0], d[1], d[2]); if (t < 0) { atras++; s += co; } else if (t > 0) { var pz = co * Math.sqrt(1 - t / R); s += pz; } if (RB) { k = (base[iq] + i) * nD + j; ondeT[k] = t > 0 ? bateu : -1; pesoT[k] = t > 0 ? pz : 0; } }
        if (RB && tot) for (j = 0; j < nD; j++) pesoT[(base[iq] + i) * nD + j] /= tot;
        return atras > nR * 0.5 ? -1 : tot ? s / tot : 0;
      }
      for (i = 0; i < nV; i++) { var e0 = olha(i, 0); if (e0 < 0) e0 = olha(i, 0.12); if (e0 < 0) e0 = olha(i, 0.4); if (e0 < 0) { dentro.push(i); e0 = 1; } esc[i] = e0; }
      if (dentro.length) {   /* os que continuam enterrados: o valor vem dos vizinhos de fora, em algumas voltas */
        viz = {}; dentro.forEach(function (g) { viz[g] = []; });
        for (i = 0; i + 2 < q.f.length; i += 3) for (j = 0; j < 3; j++) { a = q.f[i + j]; if (viz[a]) viz[a].push(q.f[i + (j + 1) % 3], q.f[i + (j + 2) % 3]); }
        for (k = 0; k < 6 && dentro.length; k++) { var ok = [], falta = dentro.filter(function (g) { var u = viz[g].filter(function (x) { return !viz[x]; }); if (!u.length) return true; ok.push([g, u.reduce(function (z, x) { return z + esc[x]; }, 0) / u.length]); return false; }); ok.forEach(function (x) { esc[x[0]] = x[1]; delete viz[x[0]]; }); if (!ok.length) break; dentro = falta; }
      }
      return esc.map(function (x) { return Math.round(Math.max(0, Math.min(1, x)) * 1000) / 1000; });
    });
    if (!RB) return saida;
    var luz = new Float64Array(nTot), dir = new Float64Array(nTot), rf = new Float64Array(nTot); saida.forEach(function (l, ip) { var r = Array.isArray(RB) ? RB[ip] : RB; l.forEach(function (x, g) { dir[base[ip] + g] = luz[base[ip] + g] = 1 - x; rf[base[ip] + g] = r; }); });
    for (passo = 0; passo < 5; passo++) {
      var nova = new Float64Array(nTot);
      for (i = 0; i < nTot; i++) { var s2 = 0; for (j = 0; j < nD; j++) { a = ondeT[i * nD + j]; if (a < 0) continue; a *= 3; b = quinas[a]; s2 += pesoT[i * nD + j] * (luz[b] * rf[b] + luz[quinas[a + 1]] * rf[quinas[a + 1]] + luz[quinas[a + 2]] * rf[quinas[a + 2]]) / 3; } nova[i] = Math.min(1, dir[i] + s2); }
      luz = nova;
    }
    /* devolve a sombra que, posta na conta fechada do rebote (HidPecaMotor.rebote), dá a luz achada aqui */
    return saida.map(function (l, ip) { return l.map(function (x, g) { var E = luz[base[ip] + g], r = rf[base[ip] + g], a1 = E * (1 - r) / Math.max(1e-6, 1 - r * E); return Math.round(Math.max(0, Math.min(1, 1 - a1)) * 1000) / 1000; }); });
  }

  /* ================================================================== REGISTRO DE ESFERA MONOBLOCO
   * Ficha (id em FICHA): A = comprimento; B = da borda de baixo da bolsa ao topo da alavanca; C = comprimento da alavanca; D = DN do tubo (o
   * roscável traz R, a rosca). O desenho da ficha está em escala: as proporções abaixo foram medidas nele no DN 50 (A 121, B 102, C 102, D 50). */
  var FICHA = { soldavel: "regmono-registro-esfera-soldavel", borboleta: "regmono-registro-esfera-monobloco-roscavel" };
  function fichaDe(id) { var F = dep("HidFotosDados", "./hidfotosdados.js"); F = F && (F.HidFotosDados || F); return ((F && F.itens) || []).filter(function (x) { return x.id === id; })[0] || null; }
  function br(t) { return parseFloat(String(t).replace(",", ".")); }
  var cotMemo = {};
  /* as cotas do DN: a linha da ficha; DN fora dela (tubo de CPVC, DN 75 em diante) = interpolação/extrapolação da ficha, marcada `aConferir` */
  function cotasMonobloco(variante, dn) {
    var id = FICHA[variante]; if (!id) return null; var k = id + "|" + dn; if (cotMemo[k]) return cotMemo[k];
    var F = fichaDe(id); if (!F) return null; var ds = Object.keys(F.cotas).map(Number).sort(function (a, b) { return a - b; });
    function linha(d) { var c = F.cotas[d]; return [br(c[0]), br(c[1]), br(c[2])]; }
    var r, ex = ds.indexOf(+dn) >= 0;
    if (ex) r = linha(+dn);
    else {
      var a = ds[0], b = ds[1], i; for (i = 1; i < ds.length; i++) if (dn > ds[i - 1]) { a = ds[i - 1]; b = ds[i]; }
      var la = linha(a), lb = linha(b), f = (dn - a) / (b - a); r = la.map(function (q, j) { return Math.round((q + (lb[j] - q) * f) * 10) / 10; });
    }
    return (cotMemo[k] = { A: r[0], B: r[1], C: r[2], D: +dn, ficha: id, titulo: F.titulo, pag: F.pag, codigo: (F.cod || {})[dn] || null, aConferir: !ex });
  }
  /* a forma do monobloco nas cotas: tudo em mm, no eixo do tubo a partir da face esquerda (s) ou do eixo para cima (y) */
  function formaMonobloco(q) {
    var u = q.A / 121, k = q.D / 50, kc = q.C / 102, ri = q.D / 2 + 0.15, rL = q.D / 2 + 1.9 + 0.076 * q.D, rS = rL - Math.max(0.7, k), rB = rS * 1.2, topo = q.B - rL, v = (topo - rB) / 34.1;
    return { u: u, k: k, kc: kc, ri: ri, rL: rL, rS: rS, rB: rB, topo: topo, v: v, pb: 32.6 * u, rP: ri * 0.9,
             yPesc: rB + 4.6 * v, yCubo: rB + 13.9 * v, yCone: rB + 19 * v, rPesc: 19.5 * kc, rCubo: 20.85 * kc, rCone0: 17.4 * kc, rCone1: 10.3 * kc, meioC: 9 * kc, meioP: 6.7 * kc };
  }
  var memoMono = {};
  function monobloco(variante, dn, o) {
    o = o || {};
    var q = cotasMonobloco(variante, dn); if (!q) return null;
    var lod = o.detalhe ? "detalhe" : o.lod === "longe" ? "longe" : o.lod === "icone" ? "icone" : o.lod === "medio" ? "medio" : "perto", km = variante + "|" + dn + "|" + lod;
    if (memoMono[km]) return memoMono[km];
    /* 27/12/2026: 36 lados de perto (eram 22): na família, vista de perto, a boca da bolsa saía um polígono. O tubo e a família usam esta mesma malha;
       "medio" (22 lados) fica para os conjuntos com muitos registros (casa de bombas, central de água) */
    var g = formaMonobloco(q), fino = lod === "icone" || lod === "detalhe", longe = lod === "longe", medio = lod === "medio", N = fino ? 72 : longe ? 12 : medio ? 22 : 36, nA = fino ? 12 : 3;
    var rosca = variante === "borboleta", A = q.A, u = g.u, k = g.k, meio = A / 2;
    function X(p) { return p.map(function (z) { return [z[0] - meio, z[1]]; }); }
    /* ---- corpo: meia peça por fora (bolsa com a aba na boca, o ressalto no fim da bolsa e o bojo da esfera), espelhada */
    var ab = 5.1 * u, r1 = 32.3 * u, r2 = 36.9 * u, rR = g.rS + 0.85 * k, meiaCorda = meio - r2, flecha = g.rB - (g.rS + 0.2 * k), RA = (meiaCorda * meiaCorda + flecha * flecha) / (2 * flecha), a0 = Math.asin(Math.min(1, meiaCorda / RA));
    var fora = longe ? [[0, g.rL], [ab, g.rL], [ab, g.rS], [r2, g.rS]]
      : !fino ? [[0, g.rL - 0.5 * k], [0.6 * k, g.rL], [ab - 0.3 * k, g.rL], [ab + 0.4 * k, g.rS], [r1, g.rS], [r1 + 0.8 * k, rR], [r2, g.rS + 0.2 * k]]
      : [[0, g.rL - 0.7 * k], [0.25 * k, g.rL - 0.2 * k], [0.8 * k, g.rL], [ab - 0.5 * k, g.rL], [ab, g.rL - 0.2 * k], [ab + 0.5 * k, g.rS], [r1, g.rS], [r1 + 0.8 * k, rR], [r2 - 0.9 * k, rR], [r2, g.rS + 0.2 * k]];
    if (rosca && !longe) fora = [[0, g.rL - 0.7 * k], [0.8 * k, g.rL], [r1 * 0.55, g.rL - 0.35 * k], [r1 * 0.94, g.rS + 0.05 * k], [r2, g.rS + 0.2 * k]];   /* a bolsa roscada da foto não tem aba nem ressalto: afina até o bojo */
    var dom = []; for (var i = 1; i <= nA; i++) { var an = -a0 + a0 * i / nA; dom.push([meio + RA * Math.sin(an), g.rB - RA + RA * Math.cos(an)]); }
    var lado = fora.concat(dom), inteiro = lado.concat(lado.slice(0, -1).reverse().map(function (z) { return [A - z[0], z[1]]; }));
    /* a superfície do bojo em planta: a altura do corpo no ponto (x, z) — onde o colo da haste nasce */
    function yCorpo(x, z) { var ax = Math.min(Math.abs(x), meiaCorda), R = g.rB - RA + Math.sqrt(Math.max(0, RA * RA - ax * ax)); return Math.sqrt(Math.max(1, R * R - z * z)); }
    /* ---- por dentro: a bolsa até o batente; no detalhe (corte da folha) a passagem, a câmara e a esfera */
    var dentro = fino ? [[0, g.ri + 1.5 * k], [0.5 * k, g.ri + 1.1 * k], [3 * k, g.ri]] : [[0, g.ri + 1.2 * k], [2 * k, g.ri]];
    var filetes = [];
    if (rosca && !longe) {   /* filetes da rosca fêmea: 1 a cada 2,3 mm no DN 50 (11 fios por polegada); de perto, em passo largo */
      var np = fino ? Math.max(7, Math.round((g.pb - 4 * k) / 2.31)) : 4, ps = (g.pb - 4 * k) / np, hf = Math.min(1.2, ps * 0.45);
      for (i = 0; i < np; i++) filetes.push([3 * k + ps * i, g.ri - 0.06], [3 * k + ps * (i + 0.5), g.ri - hf]);
      dentro = dentro.slice(0, -1).concat(filetes);
    }
    dentro.push([g.pb, g.ri - 0.15 * k], [g.pb, g.rP]);
    var corpo = Bruta(), esfera = null, anelV = null;
    if (lod === "detalhe") {
      var rCam = g.rB - 5 * k, xc = Math.sqrt(Math.max(1, rCam * rCam - g.rP * g.rP)), meiaI = dentro.concat([[meio - xc, g.rP]]), ac = Math.asin(xc / rCam), cam = [];
      for (i = 1; i < 2 * nA; i++) { an = -ac + 2 * ac * i / (2 * nA); cam.push([meio + rCam * Math.sin(an), rCam * Math.cos(an)]); }
      var volta = inteiro.concat(meiaI.map(function (z) { return [A - z[0], z[1]]; })).concat(cam.reverse()).concat(meiaI.slice().reverse());
      torno(corpo, X(volta), N, { volta: true });
      /* a esfera aberta: o furo no eixo do tubo, com os dois anéis de vedação encostados nela */
      esfera = Bruta(); var rE = rCam - 0.8 * k, rF = g.rP * 0.92, xE = Math.sqrt(rE * rE - rF * rF), aE = Math.asin(xE / rE), pe0 = [];
      for (i = 0; i <= 2 * nA; i++) { an = -aE + 2 * aE * i / (2 * nA); pe0.push([rE * Math.sin(an), rE * Math.cos(an)]); }
      torno(esfera, pe0, N, { volta: true });
      anelV = Bruta(); [1, -1].forEach(function (s) { var x0 = s * (xc + 1.6 * k), x1 = s * (xE - 1.2 * k); torno(anelV, [[x0, g.rP - 0.1], [x0, rF], [s * (xE + 0.2 * k), rF], [x1, rF + 2.4 * k], [s * (xc - 1.4 * k), g.rP + 1.3 * k]], N, { volta: true }); });
    } else {
      var fundo = dentro.concat([[g.pb + 7 * u, g.rP], [g.pb + 7 * u, 0]]);
      torno(corpo, X(fundo.slice().reverse().concat(inteiro).concat(fundo.map(function (z) { return [A - z[0], z[1]]; }))), N);
    }
    /* ---- colo da haste: nasce no bojo com a curva da foto e sobe reto até o cubo */
    var nC = fino ? 48 : longe ? 10 : medio ? 16 : 24, an2;
    function voltaColo(r, dy, fixo) { var p = [], j, x, z; for (j = 0; j < nC; j++) { an2 = TAU * j / nC; x = Math.sin(an2) * r; z = Math.cos(an2) * r; p.push([x, fixo != null ? fixo : yCorpo(x, z) + dy, z]); } return p; }
    var rp = g.rPesc, colo = longe ? [voltaColo(rp, -3 * k), voltaColo(rp, 0, g.yPesc)]
      : (fino ? [voltaColo(rp * 1.2, -2.2 * k), voltaColo(rp * 1.15, 0.35 * k), voltaColo(rp * 1.09, 1.1 * k), voltaColo(rp * 1.035, 2.2 * k), voltaColo(rp, 4.2 * k)]
        : [voltaColo(rp * 1.16, -2.4 * k), voltaColo(rp * 1.1, 0.9 * k), voltaColo(rp, 3.4 * k)]).concat([   /* o colo ENTRA no bojo com ângulo: rente, a emenda das duas malhas saía serrilhada */ voltaColo(rp, 0, g.yPesc + 2 * k)]);   /* entra no cubo: sem o vão claro entre os dois */
    loft(corpo, colo);
    if (!longe) [-1, 1].forEach(function (s) {   /* a marca do ponto de injeção em cima de cada bolsa (as duas rodelas da foto) */
      var y = g.rS, r = 3.5 * k, p = fino ? [[y - 1.5, 0], [y - 1.5, r * 1.05], [y + 0.12 * k, r], [y + 0.4 * k, r * 0.86], [y + 0.4 * k, r * 0.7], [y + 0.08 * k, r * 0.52], [y + 0.08 * k, 0]] : [[y - 0.8, r], [y + 0.35 * k, r * 0.9], [y + 0.35 * k, 0]];
      torno(corpo, p, fino ? 24 : 8, { c: [s * (meio - 18.6 * u), 0, 0], eixo: [0, 1, 0] });
    });
    /* ---- alavanca: o cubo, o cone que segura a barra e a BARRA em T (mais larga no meio, pontas arredondadas), paralela ao tubo = aberta */
    var al = Bruta(), y0 = g.yPesc + 0.3 * k, yc = g.yCubo, nc = fino ? 56 : longe ? 10 : medio ? 18 : 28;
    torno(al, longe ? [[y0, g.rCubo], [yc, g.rCubo]] : [[y0, g.rCubo - 0.7 * k], [y0 + 0.5 * k, g.rCubo], [yc - 0.9 * k, g.rCubo], [yc - 0.25 * k, g.rCubo - 0.3 * k], [yc, g.rCubo - 1 * k], [yc + 0.15 * k, g.rCone0], [g.yCone - 0.5 * k, g.rCone1 + 0.8 * k], [g.yCone, g.rCone1 - 0.4 * k], [g.yCone, 0]], nc, { c: [0, 0, 0], eixo: [0, 1, 0] });
    var L = q.C / 2, yb0 = yc - 0.2 * k, yb1 = g.topo - (longe ? 0 : 0.7 * k), ra = 1.7 * g.kc, nq = fino ? 4 : 1;
    function secao(x, meia, enc) {   /* retângulo de cantos redondos no plano YZ, encolhido `enc` */
      var a = meia - enc, b0 = yb0 + enc, b1 = yb1 - enc, r = Math.max(0.15, Math.min(ra, a * 0.9)), p = [], c, i2, a2;
      if (longe) return [[x, b0, -a], [x, b0, a], [x, b1, a], [x, b1, -a]];
      [[a - r, b1 - r, 0], [-(a - r), b1 - r, 1], [-(a - r), b0 + r, 2], [a - r, b0 + r, 3]].forEach(function (z) { c = z[2] * Math.PI / 2; for (i2 = 0; i2 <= nq; i2++) { a2 = c + Math.PI / 2 * i2 / nq; p.push([x, z[1] + Math.sin(a2) * r, z[0] + Math.cos(a2) * r]); } });
      return p;
    }
    function meiaEm(x) { return g.meioC + (g.meioP - g.meioC) * Math.abs(x) / L; }
    var rp2 = 2.6 * g.kc, est = longe ? [[-L, 0], [0, 0], [L, 0]] : !fino ? [[-L, rp2 * 0.6], [-L + rp2 * 0.35, rp2 * 0.15], [-L + rp2 * 1.2, 0], [0, 0], [L - rp2 * 1.2, 0], [L - rp2 * 0.35, rp2 * 0.15], [L, rp2 * 0.6]] : [[-L, rp2 * 0.8], [-L + rp2 * 0.18, rp2 * 0.38], [-L + rp2 * 0.6, rp2 * 0.08], [-L + rp2 * 1.2, 0], [-0.01, 0], [0.01, 0], [L - rp2 * 1.2, 0], [L - rp2 * 0.6, rp2 * 0.08], [L - rp2 * 0.18, rp2 * 0.38], [L, rp2 * 0.8]];
    loft(al, est.map(function (z) { return secao(z[0], meiaEm(z[0]), z[1]); }));
    if (!longe) torno(al, [[yb1 - 1, 0], [yb1 - 1, 8.6 * g.kc], [yb1 + 0.35 * k, 8.4 * g.kc], [g.topo, 7.6 * g.kc], [g.topo, 0]], fino ? 40 : 20, { c: [0, 0, 0], eixo: [0, 1, 0] });   /* a tampinha do parafuso no meio da barra */
    var partes = [{ papel: "corpoRegistro", malha: vincar(corpo, 34) }, { papel: "alavanca", malha: vincar(al, 34) }];
    /* a boca escura por dentro e o canto embaixo da alavanca: sombra de contato por vértice (era um forro preto dentro da bolsa: 576 triângulos a mais e sem degradê). O corte da folha faz a dele */
    if (!longe && lod !== "detalhe") { var esM = oclusao(partes.map(function (p) { return { v: p.malha.pos, f: p.malha.idx }; }), { alcance: Math.max(q.A, q.C) * 1.2 * MM, raios: fino ? 96 : 48 }); partes.forEach(function (p, i) { p.malha.esc = esM[i]; }); }
    if (esfera) partes.push({ papel: "esferaPvc", malha: vincar(esfera, 34) }, { papel: "vedacao", malha: vincar(anelV, 34) });
    return (memoMono[km] = { partes: partes, medidas: g, cotas: { A: q.A, B: q.B, C: q.C, D: q.D, faceAFace: q.A, corpo: Math.round(2 * g.rB * 10) / 10, altura: Math.round((g.topo + g.rB) * 10) / 10, topoHaste: Math.round(g.topo * 100) / 100, bolsa: Math.round(g.pb * 10) / 10,
      origem: "produto (ficha do monobloco)", ficha: q.ficha, familia: q.titulo, tipo: "DN " + q.D, codigo: q.codigo, aConferir: q.aConferir ? "DN fora da tabela da ficha: medidas em proporção das linhas vizinhas" : false,
      proporcao: ["Ø do bojo", "aba e ressalto da bolsa", "colo e cubo da haste", "largura da alavanca"] } });
  }

  /* ------------------------------------------------------------------ CHAPA FURADA E CONTORNOS EM PLANTA ([x, z], área positiva)
   * Nasceu em js/hidralofoto.js (grelhas); em 28/12/2026 veio para cá porque a tomada e o interruptor usam a mesma construção e este arquivo é do grupo do modelador, que sempre carrega. */
  var chapa = (function () {
    function F() { return HidPecaFoto; }
    function circulo(R, n, fase) { var p = [], i, a; for (i = 0; i < n; i++) { a = TAU * i / n + (fase || 0); p.push([R * Math.cos(a), R * Math.sin(a)]); } return p; }
    function area(p) { var s = 0, i, q; for (i = 0; i < p.length; i++) { q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return s / 2; }
    function virado(p) { return area(p) < 0 ? p.slice().reverse() : p; }

    /* ------------------------------------------------------------------ TRIANGULAÇÃO de contorno com furos: ponte até cada furo e corte de orelhas, a de menor corda primeiro
       (as lascas compridas pegam mal a luz). pts = todos os pontos; fora = índices; furos = [índices]. Devolve triângulos no sentido de área positiva */
    function triangular(pts, fora, furos) {
      function cr(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
      var P = fora.slice(), H = furos.map(function (f) { return f.slice().reverse(); }), i, j;
      H.forEach(function (h) { var k = 0; for (i = 1; i < h.length; i++) if (pts[h[i]][0] > pts[h[k]][0]) k = i; h.k = k; });
      H.sort(function (a, b) { return pts[b[b.k]][0] - pts[a[a.k]][0]; });
      H.forEach(function (h) {
        var M = pts[h[h.k]], melhor = 1e18, onde = -1;
        /* vértice visível mais perto: nenhuma aresta do contorno nem do próprio furo pode cruzar a ponte */
        var ord = P.map(function (v, n) { var q = pts[v]; return [(q[0] - M[0]) * (q[0] - M[0]) + (q[1] - M[1]) * (q[1] - M[1]), n]; }).sort(function (a, b) { return a[0] - b[0]; });
        function cruza(a, b, L) { for (var u = 0; u < L.length; u++) { var c = pts[L[u]], d = pts[L[(u + 1) % L.length]]; if (c === a || c === b || d === a || d === b) continue; if (igual(c, a) || igual(c, b) || igual(d, a) || igual(d, b)) continue; if (sobre(a, b, c) || (cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0)) return true; } return false; }
        function sobre(a, b, c) { var x = b[0] - a[0], z = b[1] - a[1], L = x * x + z * z, t = ((c[0] - a[0]) * x + (c[1] - a[1]) * z) / L; return t > 0 && t < 1 && Math.abs(cr(a, b, c)) < 1e-6 * L; }   /* vértice em cima da ponte (furos alinhados em grade) */
        for (i = 0; i < ord.length && onde < 0; i++) {
          var n = ord[i][1], q = pts[P[n]], an = pts[P[(n + P.length - 1) % P.length]], pr = pts[P[(n + 1) % P.length]];
          /* a ponte tem de sair para o lado de dentro do contorno naquele vértice (vértice repetido por outra ponte tem dois lados) */
          var dentro = cr(an, q, pr) >= 0 ? cr(an, q, M) > 0 && cr(q, pr, M) > 0 : !(cr(an, q, M) < 0 && cr(q, pr, M) < 0);
          if (!dentro || cruza(M, q, P) || cruza(M, q, h)) continue;
          if (H.some(function (g) { return g !== h && !g.posto && cruza(M, q, g); })) continue;
          onde = n; melhor = ord[i][0];
        }
        if (onde < 0) throw new Error("chapa furada: furo sem ponte");
        h.posto = true;
        P = P.slice(0, onde + 1).concat(h.slice(h.k), h.slice(0, h.k + 1), P.slice(onde));
      });
      function igual(a, b) { return Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9; }
      var T = [];
      while (P.length > 3) {
        var N = P.length, L = [], refl = [];
        for (i = 0; i < N; i++) {
          var a = pts[P[(i + N - 1) % N]], b = pts[P[i]], c = pts[P[(i + 1) % N]], z = cr(a, b, c);
          if (z > 1e-12) L.push([(a[0] - c[0]) * (a[0] - c[0]) + (a[1] - c[1]) * (a[1] - c[1]), i]); else refl.push(b);
        }
        L.sort(function (x, y) { return x[0] - y[0]; });
        var achou = -1;
        for (j = 0; j < L.length && achou < 0; j++) {
          i = L[j][1]; a = pts[P[(i + N - 1) % N]]; b = pts[P[i]]; c = pts[P[(i + 1) % N]];
          var livre = true;
          for (var u = 0; u < refl.length; u++) { var w = refl[u]; if (igual(w, a) || igual(w, b) || igual(w, c)) continue; if (cr(a, b, w) >= -1e-12 && cr(b, c, w) >= -1e-12 && cr(c, a, w) >= -1e-12) { livre = false; break; } }
          if (livre) achou = i;
        }
        if (achou < 0) { if (!L.length) { P.splice(0, 1); continue; } achou = L[0][1]; }
        T.push([P[(achou + N - 1) % N], P[achou], P[(achou + 1) % N]]); P.splice(achou, 1);
      }
      T.push([P[0], P[1], P[2]]); return T;
    }
    var memoT = {};   /* a triangulação só depende da forma em planta: a mesma grelha em outra bitola reaproveita (a conta leva dezenas de ms) */

    /* ------------------------------------------------------------------ CONSTRUTOR: anéis em planta com altura, faixas entre eles e regiões planas ou abauladas */
    function Obra(m, vinco) {
      var H = F();
      var o = {
        anel: function (p, y, l) { var i0 = m.v.length, i; p = virado(p); for (i = 0; i < p.length; i++) m.v.push([p[i][0], typeof y === "function" ? y(p[i][0], p[i][1]) : y, p[i][1], l || 0]); return { i: i0, n: p.length }; },
        /* de cima para baixo por fora (furo = falso) ou por dentro de um furo (furo = verdadeiro) */
        faixa: function (A, B, furo) { var j, k, n = A.n; for (j = 0; j < n; j++) { k = (j + 1) % n; if (furo) { H.tri(m, A.i + j, B.i + j, A.i + k); H.tri(m, A.i + k, B.i + j, B.i + k); } else { H.tri(m, A.i + j, A.i + k, B.i + j); H.tri(m, A.i + k, B.i + k, B.i + j); } } },
        volta: function (L, furo) { for (var i = 1; i < L.length; i++) o.faixa(L[i - 1], L[i], furo); return L[L.length - 1]; },
        regiao: function (A, furos, cima, chave) {
          var id = [], pts = [], fo = [], fs = [], i;
          function poe(R, L) { for (i = 0; i < R.n; i++) { L.push(id.length); id.push(R.i + i); pts.push([m.v[R.i + i][0], m.v[R.i + i][2]]); } }
          poe(A, fo); furos.forEach(function (R) { var l = []; poe(R, l); fs.push(l); });
          var T = chave ? memoT[chave + "|" + id.length] : null; if (!T) { T = triangular(pts, fo, fs); if (chave) memoT[chave + "|" + id.length] = T; }
          T.forEach(function (t) { if (cima) H.tri(m, id[t[0]], id[t[2]], id[t[1]]); else H.tri(m, id[t[0]], id[t[1]], id[t[2]]); });
        },
        tampo: function (A, y, cima) {   /* leque até o centro */
          var c = [0, 0], j, k; for (j = 0; j < A.n; j++) { c[0] += m.v[A.i + j][0] / A.n; c[1] += m.v[A.i + j][2] / A.n; } m.v.push([c[0], y, c[1], 0]); k = m.v.length - 1;
          for (j = 0; j < A.n; j++) { if (cima) H.tri(m, A.i + j, k, A.i + (j + 1) % A.n); else H.tri(m, A.i + j, A.i + (j + 1) % A.n, k); }
        }
      };
      m.luz = true; return o;
    }
    /* torno em volta de Y: seção fechada [[raio, y, luz]…] */
    function torno(m, sec, n, c) { var H = F(), v0 = m.v.length, i, j; m.luz = true; H.torno(m, sec.map(function (q) { return [q[1], q[0]]; }), n, { volta: true, eixo: [0, 1, 0], c: c || [0, 0, 0] }); for (i = 0; i < sec.length; i++) for (j = 0; j < n; j++) m.v[v0 + i * n + j][3] = sec[i][2] || 0; }
    function tornoEixo(m, sec, n, c, eixo) { var H = F(), v0 = m.v.length, i, j; m.luz = true; H.torno(m, sec.map(function (q) { return [q[1], q[0]]; }), n, { volta: true, eixo: eixo, c: c }); for (i = 0; i < sec.length; i++) for (j = 0; j < n; j++) m.v[v0 + i * n + j][3] = sec[i][2] || 0; }
    function prisma(m, planta, y0, y1, recuo) {   /* contorno convexo com topo levemente recuado */
      var H = F(), p = virado(planta), c = [0, 0]; p.forEach(function (q) { c[0] += q[0] / p.length; c[1] += q[1] / p.length; });
      function em(y, d) { return p.map(function (q) { var x = q[0] - c[0], z = q[1] - c[1], L = Math.sqrt(x * x + z * z) || 1, k = Math.max(0.2, 1 - (d || 0) / L); return [c[0] + x * k, y, c[1] + z * k]; }); }
      H.loft(m, recuo ? [em(y0), em(y1 - recuo * 0.7), em(y1, recuo)] : [em(y0), em(y1)]);
    }
    function caixinha(m, q, y0, y1) { F().loft(m, [q.map(function (p) { return [p[0], y0, p[1]]; }), q.map(function (p) { return [p[0], y1, p[1]]; })]); }
    return { circulo: circulo, area: area, virado: virado, triangular: triangular, Obra: Obra, torno: torno, tornoEixo: tornoEixo, prisma: prisma, caixinha: caixinha };
  })();

  /* SOMBRA DE CONTATO das peças feitas da foto (oclusao, acima): `esc` por vértice, 0 = livre … 1 = fechado. Conta cara (dezenas de ms por peça): fica
     guardada pela GEOMETRIA (assinatura dos vértices e das faces). A fita do sulco e a gravação não fazem sombra (estão 0,35 mm acima da tampa e a escureceriam inteira).
     ⚠ 28/12/2026: a chave era forma + cotas e a fila guardava 36 contas. Cada tipo pede 3 (uma por nível de detalhe): as 22 grelhas pediam 66 em roda e a fila NUNCA acertava — abrir a
     lista de tipos refazia tudo, 200 ms por tipo. Pela geometria, a mesma peça em outra cor aproveita a conta; o teto é em vértices guardados (memória), não em número de peças */
  var memoEsc = {}, ordemEsc = [], guardados = 0, TETO_ESC = 900000;
  function assinatura(partes, nivel, SOMBRA) {
    var a = 17, b = 5381, n = 0, i, p, k, x;
    for (k = 0; k < partes.length; k++) {
      p = partes[k]; x = (p.semSombra ? 1 : 0) + (p.id === "sulcos" ? 2 : 0) + (p.id === "logo" ? 4 : 0) + (p.material === SOMBRA ? 8 : 0) + p.v.length * 16; a = (a * 31 + x) | 0; b = (b * 131 + x) | 0; n += p.v.length;
      for (i = 0; i < p.v.length; i++) { x = Math.round(p.v[i] * 1e6); a = (a * 31 + x) | 0; b = (b * 131 + x) | 0; }
      for (i = 0; i < p.f.length; i++) { a = (a * 31 + p.f[i]) | 0; b = (b * 131 + p.f[i]) | 0; }
    }
    return (nivel ? "r32|" : "r48|") + n + "|" + a + "|" + b;
  }
  function sombrear(nivel, partes, SOMBRA) {
    var H = HidPecaFoto, k = assinatura(partes, nivel, SOMBRA), e = memoEsc[k];
    if (!e) {
      e = memoEsc[k] = H.oclusao(partes.map(function (p) { return { v: p.v, f: p.f, tapa: !p.semSombra && p.id !== "sulcos" && p.id !== "logo", recebe: !p.semSombra && p.material !== SOMBRA && p.id !== "logo" }; }), nivel ? { raios: 32 } : null);
      ordemEsc.push(k); e.forEach(function (l) { guardados += l.length; });
      while (guardados > TETO_ESC && ordemEsc.length > 1) { var velha = ordemEsc.shift(); memoEsc[velha].forEach(function (l) { guardados -= l.length; }); delete memoEsc[velha]; }
    }
    partes.forEach(function (p, i) { if (p.semSombra) { delete p.semSombra; return; } if (e[i].length === p.v.length / 3) p.esc = p.luz ? e[i].map(function (x, j) { return Math.round((1 - (1 - x) * (1 + (p.luz[j] || 0))) * 1000) / 1000; }) : e[i]; });
  }

  var HidPecaFoto = { VERSAO: 1, chapa: chapa, sombrear: sombrear, Bruta: Bruta, torno: torno, loft: loft, arco: arco, vincar: vincar, por: por, anel: anel, liga: liga, tampa: tampa, abrir: abrir, fechar: fechar, tri: tri, oclusao: oclusao,
    monobloco: monobloco, cotasMonobloco: cotasMonobloco, formaMonobloco: formaMonobloco, limparMemo: function () { memoMono = {}; cotMemo = {}; } };
  /* hid:geometria-fim */
  global.HidPecaFoto = HidPecaFoto;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPecaFoto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
