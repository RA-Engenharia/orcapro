/* =====================================================================
 * bimrevest.js (BimRevest) — REVESTIMENTO COM VOLUME (24/12/2026, motor PURO, ES5)
 *
 * Pedido do RT da RA: escolher a pedra, clicar na parede e ela entrar PEDRA POR
 * PEDRA, irregular, com a junta e a textura; o ripado entrar com a espessura da
 * madeira; a grama e a hera subirem no muro — e poder digitar até que altura
 * (parede de 3 m revestida só até 1,10 m). "Quando a gente aplicar, ele vai
 * entrar como se fosse uma volumetria. Com textura, com tudo."
 *
 * Antes o Pintar só punha uma película de 3 mm com foto: de lado era um plano, no
 * corte não existia e a foto repetia. Aqui cada peça é um sólido.
 *
 * O QUE ENTRA. Uma REGIÃO no plano da face (u para a direita de quem olha, y para
 * cima, em metros) + os furos (portas e janelas) + a RECEITA `rev`, gravada na
 * própria op `pintar` como mapa de valores simples:
 *   { tipo, esp, junta, larg, alt, semente, cor, corJunta, sentido, ... }
 * ⚠ Todos os números vão EXPLÍCITOS na op. Se o padrão do catálogo mudar numa
 *   versão futura, a obra salva continua com a pedra que a pessoa aprovou.
 *
 * O QUE SAI. Malhas em (u, y, w), w para FORA da face: posição, normal, textura,
 * cor por vértice (linear) e índice, por papel ("peca", "fundo", "folha"), mais o
 * contorno de cada peça para o desenho 2D. Quem chama leva para o mundo (parede
 * reta, curva, pilar, viga, piso) — o motor não conhece three.js nem a parede.
 *
 * SEMPRE IGUAL. O sorteio é por POSIÇÃO (hash da semente com a casa da pedra), não
 * em sequência: aumentar a altura de 1,10 para 1,20 m não embaralha as pedras de
 * baixo, e o mesmo projeto abre com as mesmas pedras em qualquer máquina.
 *
 * COMO A PEDRA FICA PARECIDA COM PEDRA. A face quebrada é o MENOR de vários planos
 * (o do meio, um chanfro por aresta e algumas lascas), que é o que a talhadeira
 * faz; os pontos de dentro entram numa malha de Delaunay e a luz bate faceta por
 * faceta. A foto da rocha é neutra (cinza-claro) e a cor vem da paleta, pedra a
 * pedra. Cada pedra pega um pedaço diferente da foto, girado: sem isso o desenho
 * da rocha atravessa a junta e denuncia a imagem.
 *
 * ⚠ O TETO DE TRIÂNGULOS (`TETO`) não é enfeite: um muro de 40 m de canjiquinha
 *   sem teto passa de 300 mil triângulos e trava o projeto no notebook do cliente.
 *   Passou do teto, a peça perde detalhe (menos facetas), nunca a volumetria.
 *
 * Teste: node tools/test-bimrevest.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var PI = Math.PI, TETO0 = 90000, TETO = TETO0;   /* quem desenha a obra inteira pede um teto menor por trecho (gerar, op.teto) */

  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function lim(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function degrau(a, b, x) { var t = lim((x - a) / ((b - a) || 1e-9), 0, 1); return t * t * (3 - 2 * t); }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }

  /* ------------------------------------------------------------- sorteio */
  function imul(a, b) { var ah = (a >>> 16) & 0xffff, al = a & 0xffff, bh = (b >>> 16) & 0xffff, bl = b & 0xffff; return ((al * bl) + (((ah * bl + al * bh) << 16) >>> 0)) | 0; }
  /* [0, 1) a partir da semente e da casa (i, j) — k separa os sorteios da mesma casa */
  function sorte(sem, i, j, k) {
    var h = imul(sem | 0, 0x9E3779B1) ^ imul((i + 32749) | 0, 0x85EBCA6B) ^ imul((j + 65521) | 0, 0xC2B2AE35) ^ imul(((k || 0) + 911) | 0, 0x27D4EB2F);
    h ^= h >>> 15; h = imul(h, 0x2C1B3C6D); h ^= h >>> 12; h = imul(h, 0x297A2D39); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }
  function semDe(s) { s = txt(s); var h = 2166136261, i; for (i = 0; i < s.length; i++) h = imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) % 2147483647; }
  /* ruído suave [-1, 1] */
  function ruido(sem, x, y) {
    var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    return mix(mix(sorte(sem, i, j, 1), sorte(sem, i + 1, j, 1), fx), mix(sorte(sem, i, j + 1, 1), sorte(sem, i + 1, j + 1, 1), fx), fy) * 2 - 1;
  }

  /* ----------------------------------------------------------------- cor */
  function linC(v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lin(hex) { var m = /^#?([0-9a-f]{6})$/i.exec(txt(hex)); var n = m ? parseInt(m[1], 16) : 0x999999; return [linC(((n >> 16) & 255) / 255), linC(((n >> 8) & 255) / 255), linC((n & 255) / 255)]; }
  function vezes(c, k) { return [c[0] * k, c[1] * k, c[2] * k]; }

  /* ----------------------------------------------------------- polígonos */
  function area(p) { var s = 0, n = p.length, i, a, b; for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function centro(p) {
    var A = 0, x = 0, y = 0, n = p.length, i, a, b, c;
    for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; c = a[0] * b[1] - b[0] * a[1]; A += c; x += (a[0] + b[0]) * c; y += (a[1] + b[1]) * c; }
    if (Math.abs(A) < 1e-14) return [p[0][0], p[0][1]];
    return [x / (3 * A), y / (3 * A)];
  }
  function caixa(p) { var b = [Infinity, Infinity, -Infinity, -Infinity], i; for (i = 0; i < p.length; i++) { if (p[i][0] < b[0]) b[0] = p[i][0]; if (p[i][1] < b[1]) b[1] = p[i][1]; if (p[i][0] > b[2]) b[2] = p[i][0]; if (p[i][1] > b[3]) b[3] = p[i][1]; } return b; }
  function cruza(a, b) { return a[0] < b[2] - 1e-9 && b[0] < a[2] - 1e-9 && a[1] < b[3] - 1e-9 && b[1] < a[3] - 1e-9; }
  function dentro(p, x, y) {
    var ok = false, i, j, n = p.length;
    for (i = 0, j = n - 1; i < n; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) ok = !ok;
    return ok;
  }
  function distBorda(p, x, y) {
    var m = Infinity, i, n = p.length, a, b, dx, dy, t, ex, ey, d;
    for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; dx = b[0] - a[0]; dy = b[1] - a[1]; t = lim(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1e-12), 0, 1); ex = a[0] + t * dx - x; ey = a[1] + t * dy - y; d = ex * ex + ey * ey; if (d < m) m = d; }
    return Math.sqrt(m);
  }
  /* mantém o lado a·x + b·y <= c */
  function corta(p, a, b, c) {
    var out = [], n = p.length, i, P, Q, dP, dQ, t;
    if (!n) return out;
    P = p[n - 1]; dP = a * P[0] + b * P[1] - c;
    for (i = 0; i < n; i++) {
      Q = p[i]; dQ = a * Q[0] + b * Q[1] - c;
      if (dQ <= 1e-9) {
        if (dP > 1e-9) { t = dP / (dP - dQ); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
        out.push(Q);
      } else if (dP <= 1e-9) { t = dP / (dP - dQ); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
      P = Q; dP = dQ;
    }
    return out;
  }
  /* tira pontos repetidos e colineares */
  function limpa(p, tol) {
    var q = [], i, n, a, b, c, L; tol = tol || 1e-6;
    for (i = 0; i < p.length; i++) { a = q.length ? q[q.length - 1] : null; if (!a || Math.abs(a[0] - p[i][0]) > tol || Math.abs(a[1] - p[i][1]) > tol) q.push(p[i]); }
    while (q.length > 2 && Math.abs(q[0][0] - q[q.length - 1][0]) <= tol && Math.abs(q[0][1] - q[q.length - 1][1]) <= tol) q.pop();
    /* ⚠ compara com o último ponto que FICOU, não com o vizinho original: duas quinas a menos de 4 mm uma da outra eram "colineares" uma com a outra, as duas
       saíam e a ponta da pedra era cortada (um buraco em forma de ampulheta no meio da parede, 1 em cada ~200 pedras) */
    var r = []; n = q.length;
    for (i = 0; i < n; i++) {
      a = r.length ? r[r.length - 1] : q[n - 1]; b = q[i]; c = i + 1 < n ? q[i + 1] : (r[0] || q[0]); L = Math.sqrt((c[0] - a[0]) * (c[0] - a[0]) + (c[1] - a[1]) * (c[1] - a[1])) || 1e-9;
      if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / L > tol) r.push(b);
    }
    return r.length > 2 ? r : q;
  }
  function interRetas(p, d, q, e) { var den = d[0] * e[1] - d[1] * e[0]; if (Math.abs(den) < 1e-9) return null; var s = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den; return [p[0] + s * d[0], p[1] + s * d[1]]; }
  /* encolhe o polígono (anti-horário) d para dentro: a metade da junta. Aresta curta que some é retirada e os vizinhos se encontram. */
  function encolher(p, d) {
    var q = limpa(p, 1e-5), volta, n, i, L, r, ok, a, b, dx, dy, l, X;
    for (volta = 0; volta < 12; volta++) {
      n = q.length; if (n < 3) return null;
      L = [];
      for (i = 0; i < n; i++) { a = q[i]; b = q[(i + 1) % n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = Math.sqrt(dx * dx + dy * dy) || 1e-9; L.push({ p: [a[0] - dy / l * d, a[1] + dx / l * d], d: [dx / l, dy / l] }); }
      r = [];
      for (i = 0; i < n; i++) { X = interRetas(L[(i + n - 1) % n].p, L[(i + n - 1) % n].d, L[i].p, L[i].d); r.push(X || L[i].p); }
      ok = -1;
      for (i = 0; i < n; i++) { a = r[i]; b = r[(i + 1) % n]; if ((b[0] - a[0]) * L[i].d[0] + (b[1] - a[1]) * L[i].d[1] <= 1e-7) { ok = i; break; } }
      if (ok < 0) return area(r) > 1e-7 ? r : null;
      if (n === 3) return null;
      /* a aresta `ok` virou: as vizinhas passam a se encontrar */
      X = interRetas(q[(ok + n - 1) % n], L[(ok + n - 1) % n].d, q[(ok + 1) % n], L[(ok + 1) % n].d);
      if (!X) return null;
      var N = []; for (i = 0; i < n; i++) { if (i === ok) N.push(X); else if (i !== (ok + 1) % n) N.push(q[i]); }
      q = N;
    }
    return null;
  }
  /* recuo por aresta (0 = não recua) SEM perder a correspondência dos vértices: serve ao chanfro. null = não cabe */
  function recuar(p, ds) {
    var n = p.length, L = [], r = [], i, a, b, dx, dy, l, X;
    for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = Math.sqrt(dx * dx + dy * dy); if (l < 1e-7) return null; L.push({ p: [a[0] - dy / l * ds[i], a[1] + dx / l * ds[i]], d: [dx / l, dy / l] }); }
    for (i = 0; i < n; i++) { X = interRetas(L[(i + n - 1) % n].p, L[(i + n - 1) % n].d, L[i].p, L[i].d); if (!X) X = L[i].p; r.push(X); }
    for (i = 0; i < n; i++) { a = r[i]; b = r[(i + 1) % n]; if ((b[0] - a[0]) * L[i].d[0] + (b[1] - a[1]) * L[i].d[1] <= 1e-6) return null; }
    return r;
  }
  /* cantos arredondados (pedra rolada, moledo): corta cada canto em f da aresta */
  function arredondar(p, f, vezesN) {
    var q = p, k, i, n, a, b, r;
    for (k = 0; k < (vezesN || 1); k++) { r = []; n = q.length; for (i = 0; i < n; i++) { a = q[i]; b = q[(i + 1) % n]; r.push([mix(a[0], b[0], f), mix(a[1], b[1], f)]); r.push([mix(a[0], b[0], 1 - f), mix(a[1], b[1], 1 - f)]); } q = r; }
    return q;
  }
  /* aresta maior que `s` ganha pontos no meio */
  function subdividir(p, s) {
    var out = [], n = p.length, i, k, m, a, b, L;
    for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; out.push(a); L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); m = Math.round(L / s); for (k = 1; k < m; k++) out.push([mix(a[0], b[0], k / m), mix(a[1], b[1], k / m)]); }
    return out;
  }

  /* triangulação de polígono simples (orelhas), para decompor a região */
  function orelhas(p) {
    var idx = [], tri = [], i, n, guarda = 0; for (i = 0; i < p.length; i++) idx.push(i);
    function cruz(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    while (idx.length > 3 && guarda++ < 4000) {
      n = idx.length; var achou = false;
      for (i = 0; i < n; i++) {
        var ia = idx[(i + n - 1) % n], ib = idx[i], ic = idx[(i + 1) % n], a = p[ia], b = p[ib], c = p[ic], k, limpo = true;
        if (cruz(a, b, c) <= 1e-12) { if (Math.abs(cruz(a, b, c)) <= 1e-12) { idx.splice(i, 1); achou = true; break; } continue; }
        for (k = 0; k < n && limpo; k++) { var im = idx[k]; if (im === ia || im === ib || im === ic) continue; var q = p[im]; if (cruz(a, b, q) >= -1e-12 && cruz(b, c, q) >= -1e-12 && cruz(c, a, q) >= -1e-12) limpo = false; }
        if (limpo) { tri.push([ia, ib, ic]); idx.splice(i, 1); achou = true; break; }
      }
      if (!achou) break;
    }
    if (idx.length === 3) tri.push([idx[0], idx[1], idx[2]]);
    return tri;
  }
  /* partes CONVEXAS de um polígono simples: triângulos que se juntam enquanto continuam convexos */
  function convexas(p) {
    p = limpa(p, 1e-6); if (area(p) < 0) p = p.slice().reverse();
    function ehConvexa(q) { var n = q.length, i; for (i = 0; i < n; i++) { var a = p[q[i]], b = p[q[(i + 1) % n]], c = p[q[(i + 2) % n]]; if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < -1e-10) return false; } return true; }
    var todos = []; p.forEach(function (x, i) { todos.push(i); });
    if (ehConvexa(todos)) return [p];
    var P = orelhas(p), mudou = true, i, j, a, b, ia, ib, u;
    while (mudou) {
      mudou = false;
      for (i = 0; i < P.length && !mudou; i++) for (j = i + 1; j < P.length && !mudou; j++) for (ia = 0; ia < P[i].length && !mudou; ia++) {
        a = P[i][ia]; b = P[i][(ia + 1) % P[i].length]; ib = -1;
        for (u = 0; u < P[j].length; u++) if (P[j][u] === b && P[j][(u + 1) % P[j].length] === a) ib = u;
        if (ib < 0) continue;
        var q = [], k; for (k = 1; k <= P[i].length; k++) q.push(P[i][(ia + k) % P[i].length]); for (k = 2; k < P[j].length; k++) q.push(P[j][(ib + k) % P[j].length]);
        if (ehConvexa(q)) { P[i] = q; P.splice(j, 1); mudou = true; }
      }
    }
    return P.map(function (t) { return t.map(function (k2) { return p[k2]; }); });
  }

  /* ------------------------------------------------------------- região
   * { poli, furos } → partes convexas + furos convexos + as retas da borda (a peça que encosta nelas é CORTADA ali, sem junta) */
  function meiosPlanos(p) { return p.map(function (a, i) { var b = p[(i + 1) % p.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1e-9, nx = dy / l, ny = -dx / l; return [nx, ny, nx * a[0] + ny * a[1]]; }); }
  function parteDe(q) { return { p: q, bb: caixa(q), h: meiosPlanos(q) }; }
  function intersecta(q, h) { var i; for (i = 0; i < h.length; i++) { q = corta(q, h[i][0], h[i][1], h[i][2]); if (q.length < 3) return null; } return Math.abs(area(q)) > 1e-7 ? q : null; }
  /* q (convexo) MENOS f (convexo): pedaços convexos; o que não encosta volta inteiro */
  function subtrai(q, f) {
    if (!cruza(caixa(q), f.bb) || !intersecta(q, f.h)) return [q];
    var N = [], resto = q, k, fora;
    for (k = 0; k < f.h.length; k++) {
      fora = corta(resto, -f.h[k][0], -f.h[k][1], -f.h[k][2]);
      if (fora.length > 2 && Math.abs(area(fora)) > 1e-6) N.push(fora);
      resto = corta(resto, f.h[k][0], f.h[k][1], f.h[k][2]); if (resto.length < 3) break;
    }
    return N;
  }
  /* DELIMITAÇÃO (24/12/2026, js/bimdelimita.js): limites = [{ s: +1 | -1, p: polígono }] na ordem em que a pessoa desenhou. O 1º "+" troca a
     face inteira pela forma dele; se o 1º é "−", parte-se da face inteira. Cada "+" seguinte soma e cada "−" tira. */
  function limitar(partes, limites) {
    var sel = limites[0].s > 0 ? [] : partes.slice();
    limites.forEach(function (L) {
      if (!L.p || L.p.length < 3) return;
      var C = convexas(L.p).filter(function (q) { return Math.abs(area(q)) > 1e-7; }).map(parteDe);
      if (L.s > 0) {
        var novos = [];
        partes.forEach(function (pt) { C.forEach(function (c) { var q = cruza(pt.bb, c.bb) ? intersecta(pt.p, c.h) : null; if (q) novos.push(q); }); });
        sel.forEach(function (s) { var N = []; novos.forEach(function (q) { N = N.concat(subtrai(q, s)); }); novos = N; });
        novos.forEach(function (q) { q = limpa(q, 1e-7); if (q.length > 2 && Math.abs(area(q)) > 1e-7) sel.push(parteDe(q)); });
      } else C.forEach(function (c) { var N = []; sel.forEach(function (s) { subtrai(s.p, c).forEach(function (q) { N.push(q === s.p ? s : parteDe(limpa(q, 1e-7))); }); }); sel = N.filter(function (s) { return s.p.length > 2; }); });
    });
    return sel;
  }
  /* a borda VERDADEIRA: dos lados candidatos (face, vãos, formas), só o trecho com região de um lado e nada do outro. ⚠ Sem isto duas formas que se
     somam deixavam a emenda delas desenhada como borda no meio da pedra, e o vão que passa da face contava como lado à vista. */
  /* a área coberta em pedaços convexos, já sem os vãos */
  function pedacos(R) {
    var out = []; R.partes.forEach(function (pt) { var L = [pt.p]; R.furos.forEach(function (f) { var N = []; L.forEach(function (q) { N = N.concat(subtrai(q, f)); }); L = N; }); out = out.concat(L); });
    return out.filter(function (p) { return Math.abs(area(p)) > 1e-6; }).map(function (p) { return area(p) < 0 ? p.slice().reverse() : p; });
  }
  function bordas(R, cand) {
    var out = [], e = 2e-4;
    cand.forEach(function (s, i) {
      var dx = s[2] - s[0], dy = s[3] - s[1], L = Math.sqrt(dx * dx + dy * dy); if (L < 1e-6) return;
      var ts = [0, 1], nx = -dy / L, ny = dx / L, bx0 = Math.min(s[0], s[2]) - 1e-6, bx1 = Math.max(s[0], s[2]) + 1e-6, by0 = Math.min(s[1], s[3]) - 1e-6, by1 = Math.max(s[1], s[3]) + 1e-6;
      cand.forEach(function (o, j) {
        if (i === j || Math.max(o[0], o[2]) < bx0 || Math.min(o[0], o[2]) > bx1 || Math.max(o[1], o[3]) < by0 || Math.min(o[1], o[3]) > by1) return;
        var ex = o[2] - o[0], ey = o[3] - o[1], den = dx * ey - dy * ex;
        if (Math.abs(den) > 1e-12) { var t = ((o[0] - s[0]) * ey - (o[1] - s[1]) * ex) / den, r = ((o[0] - s[0]) * dy - (o[1] - s[1]) * dx) / den; if (t > 1e-9 && t < 1 - 1e-9 && r > -1e-9 && r < 1 + 1e-9) ts.push(t); }
        else if (Math.abs((o[0] - s[0]) * dy - (o[1] - s[1]) * dx) / L < 1e-6) [[o[0], o[1]], [o[2], o[3]]].forEach(function (q) { var t2 = ((q[0] - s[0]) * dx + (q[1] - s[1]) * dy) / (L * L); if (t2 > 1e-9 && t2 < 1 - 1e-9) ts.push(t2); });
      });
      ts.sort(function (a, b) { return a - b; });
      var ini = null, k;
      function fecha(t1) { if (ini == null || (t1 - ini) * L < 1e-5) { ini = null; return; } out.push([s[0] + dx * ini, s[1] + dy * ini, s[0] + dx * t1, s[1] + dy * t1]); ini = null; }
      for (k = 0; k + 1 < ts.length; k++) {
        if ((ts[k + 1] - ts[k]) * L < 1e-6) continue;
        var tm = (ts[k] + ts[k + 1]) / 2, mx = s[0] + dx * tm, my = s[1] + dy * tm;
        if (pontoNaRegiao(R, mx + nx * e, my + ny * e) !== pontoNaRegiao(R, mx - nx * e, my - ny * e)) { if (ini == null) ini = ts[k]; } else fecha(ts[k]);
      }
      fecha(1);
    });
    /* o mesmo trecho vindo de dois candidatos (a forma encostada na quina da parede) sai uma vez só */
    var visto = {}; return out.filter(function (s) { var a = Math.round(s[0] * 1e4) + "," + Math.round(s[1] * 1e4), b = Math.round(s[2] * 1e4) + "," + Math.round(s[3] * 1e4), k = a < b ? a + "|" + b : b + "|" + a; if (visto[k]) return false; visto[k] = 1; return true; });
  }
  /* as linhas da borda por célula: a peça pergunta "esta aresta está na borda?" milhares de vezes, e a delimitação em curva tem centenas de lados */
  var CEL = 0.25;
  function gradear(linhas) {
    var g = {};
    linhas.forEach(function (s, i) {
      var L = Math.sqrt((s[2] - s[0]) * (s[2] - s[0]) + (s[3] - s[1]) * (s[3] - s[1])), n = Math.max(1, Math.ceil(L / (CEL * 0.5))), k, a, b;
      for (k = 0; k <= n; k++) { var x = s[0] + (s[2] - s[0]) * k / n, y = s[1] + (s[3] - s[1]) * k / n; for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) { var c = Math.floor(x / CEL + a * 0.5) + "_" + Math.floor(y / CEL + b * 0.5), l = g[c] || (g[c] = []); if (l[l.length - 1] !== i && l.indexOf(i) < 0) l.push(i); } }
    });
    return g;
  }
  function regiao(poli, furos, limites) {
    var P = limpa(poli, 1e-6); if (area(P) < 0) P = P.slice().reverse();
    var F = [], lims = (limites || []).filter(function (l) { return l && l.p && l.p.length > 2; });
    (furos || []).forEach(function (f) { if (!f || f.length < 3) return; convexas(f).forEach(function (q) { if (Math.abs(area(q)) > 1e-6) F.push(parteDe(q)); }); });
    var partes = convexas(P).map(parteDe);
    if (lims.length) partes = limitar(partes, lims);
    var B = [Infinity, Infinity, -Infinity, -Infinity], linhas = [], tot = 0;
    partes.forEach(function (pt) { B[0] = Math.min(B[0], pt.bb[0]); B[1] = Math.min(B[1], pt.bb[1]); B[2] = Math.max(B[2], pt.bb[2]); B[3] = Math.max(B[3], pt.bb[3]); });
    if (!partes.length) B = [0, 0, 0, 0];
    function seg(p) { p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; linhas.push([a[0], a[1], b[0], b[1]]); }); }
    seg(P); (furos || []).forEach(function (f) { if (f && f.length > 2) seg(f); }); lims.forEach(function (l) { seg(l.p); });
    /* ⚠ a área conta cada vão UMA vez, mesmo com dois vãos encavalados (a janela que toca o trecho coberto pela outra parede) */
    partes.forEach(function (pt) { var L = [pt.p]; F.forEach(function (f) { var N = []; L.forEach(function (q) { N = N.concat(subtrai(q, f)); }); L = N; }); L.forEach(function (q) { tot += Math.abs(area(q)); }); });
    var R = { poli: P, furos: F, partes: partes, linhas: linhas, u0: B[0], y0: B[1], u1: B[2], y1: B[3], area: Math.max(0, tot) };
    if (F.length || lims.length) R.linhas = bordas(R, linhas);
    R.grade = gradear(R.linhas);
    return R;
  }
  /* a peça recortada pela região: lista de polígonos (a peça que só encosta num vão não é partida à toa) */
  function recortar(p, R) {
    var out = [], bb = caixa(p);
    R.partes.forEach(function (pt) {
      if (!cruza(bb, pt.bb)) return;
      var q = p, i;
      for (i = 0; i < pt.h.length; i++) { q = corta(q, pt.h[i][0], pt.h[i][1], pt.h[i][2]); if (q.length < 3) return; }
      if (Math.abs(area(q)) < 1e-6) return;
      var L = [q];
      R.furos.forEach(function (f) {
        if (!cruza(bb, f.bb)) return;
        var N = [];
        L.forEach(function (r) {
          var dq = r, k; for (k = 0; k < f.h.length; k++) { dq = corta(dq, f.h[k][0], f.h[k][1], f.h[k][2]); if (dq.length < 3) break; }
          if (dq.length < 3 || Math.abs(area(dq)) < 1e-7) { N.push(r); return; }
          var resto = r;
          for (k = 0; k < f.h.length; k++) {
            var fora = corta(resto, -f.h[k][0], -f.h[k][1], -f.h[k][2]);
            if (fora.length > 2 && Math.abs(area(fora)) > 1e-6) N.push(fora);
            resto = corta(resto, f.h[k][0], f.h[k][1], f.h[k][2]); if (resto.length < 3) break;
          }
        });
        L = N;
      });
      var partida = L.length > 1 || R.partes.length > 1;
      L.forEach(function (r) { r = limpa(r, 1e-7); if (r.length > 2 && area(r) > 1e-6) { if (partida) costurar(r, p, R); out.push(r); } });
    });
    return out;
  }
  /* COSTURA: quando a peça passa de uma parte da região para outra (ou dá a volta num vão, ou encosta numa curva), o recorte a divide em pedaços
     convexos. O lado entre dois pedaços da MESMA peça não é junta nem borda: r.tp[i] = 0 lado da peça · 1 borda da região · 2 costura.
     Sem isto a tábua que cruza um arco ganhava chanfro em cada emenda e parecia rachada em gomos. */
  function costurar(r, p, R) {
    r.tp = r.map(function (a, i) {
      var b = r[(i + 1) % r.length], j, n = p.length; if (naBorda(R, a, b)) return 1;
      for (j = 0; j < n; j++) { var c = p[j], d = p[(j + 1) % n], dx = d[0] - c[0], dy = d[1] - c[1], l = Math.sqrt(dx * dx + dy * dy) || 1e-9; if (Math.abs((a[0] - c[0]) * dy - (a[1] - c[1]) * dx) / l < 2e-6 && Math.abs((b[0] - c[0]) * dy - (b[1] - c[1]) * dx) / l < 2e-6) return 0; }
      return 2;
    });
    return r;
  }
  function pontoNaRegiao(R, x, y) {
    var i, ok = false; for (i = 0; i < R.partes.length && !ok; i++) if (x >= R.partes[i].bb[0] && x <= R.partes[i].bb[2] && y >= R.partes[i].bb[1] && y <= R.partes[i].bb[3] && dentro(R.partes[i].p, x, y)) ok = true;
    if (!ok) return false;
    for (i = 0; i < R.furos.length; i++) if (x >= R.furos[i].bb[0] && x <= R.furos[i].bb[2] && y >= R.furos[i].bb[1] && y <= R.furos[i].bb[3] && dentro(R.furos[i].p, x, y)) return false;
    return true;
  }
  /* a aresta ab está em cima da borda da região ou de um vão? (ali a peça foi cortada: sem junta, sem chanfro, lateral à vista) */
  function naBorda(R, a, b) {
    var i, s, dx, dy, l, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, G = R.grade ? R.grade[Math.floor(mx / CEL) + "_" + Math.floor(my / CEL)] : null, n = R.grade ? (G ? G.length : 0) : R.linhas.length;
    for (i = 0; i < n; i++) {
      s = R.linhas[G ? G[i] : i]; dx = s[2] - s[0]; dy = s[3] - s[1]; l = Math.sqrt(dx * dx + dy * dy) || 1e-9;
      if (Math.abs((a[0] - s[0]) * dy - (a[1] - s[1]) * dx) / l < 2e-6 && Math.abs((b[0] - s[0]) * dy - (b[1] - s[1]) * dx) / l < 2e-6) {
        var t = ((mx - s[0]) * dx + (my - s[1]) * dy) / (l * l); if (t > -1e-6 && t < 1 + 1e-6) return true;
      }
    }
    return false;
  }

  /* -------------------------------------------------------------- malha */
  function Malha() { this.p = []; this.n = []; this.t = []; this.c = []; this.i = []; this.q = 0; }
  Malha.prototype.v = function (x, y, w, nx, ny, nw, s, t, c, k) { if (k == null) k = 1; this.p.push(x, y, w); this.n.push(nx, ny, nw); this.t.push(s, t); this.c.push(c[0] * k, c[1] * k, c[2] * k); return this.q++; };
  Malha.prototype.tri = function (a, b, c) { this.i.push(a, b, c); };

  /* coordenada de textura em metros, girada e deslocada (cada peça pega um pedaço da foto) */
  function uvDe(m, asp, rot, ox, oy) { var co = Math.cos(rot || 0) / m, si = Math.sin(rot || 0) / m, a = 1 / (asp || 1); ox = ox || 0; oy = oy || 0; return function (x, y) { return [x * co + y * si + ox, (-x * si + y * co) * a + oy]; }; }

  /* a lateral de uma aresta (a → b, anti-horário), do topo até w0; a textura "dobra" na quina */
  function lateral(M, a, b, wa, wb, w0, cor, uv, kt, kb) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); if (L < 1e-7 || (wa - w0 < 1e-6 && wb - w0 < 1e-6)) return;
    var nx = dy / L, ny = -dx / L, ta = uv(a[0], a[1]), tb = uv(b[0], b[1]), tc = uv(b[0] + nx * (wb - w0), b[1] + ny * (wb - w0)), td = uv(a[0] + nx * (wa - w0), a[1] + ny * (wa - w0));
    var A = M.v(a[0], a[1], w0, nx, ny, 0, td[0], td[1], cor, kb), B = M.v(b[0], b[1], w0, nx, ny, 0, tc[0], tc[1], cor, kb), C = M.v(b[0], b[1], wb, nx, ny, 0, tb[0], tb[1], cor, kt), D = M.v(a[0], a[1], wa, nx, ny, 0, ta[0], ta[1], cor, kt);
    M.tri(A, B, C); M.tri(A, C, D);
  }
  /* face plana de um polígono convexo com w = w0 + gx·x + gy·y */
  function face(M, p, fw, gx, gy, cor, uv, k) {
    var l = Math.sqrt(gx * gx + gy * gy + 1), ids = [], i, t;
    for (i = 0; i < p.length; i++) { t = uv(p[i][0], p[i][1]); ids.push(M.v(p[i][0], p[i][1], fw(p[i][0], p[i][1]), -gx / l, -gy / l, 1 / l, t[0], t[1], cor, k)); }
    for (i = 1; i + 1 < ids.length; i++) M.tri(ids[0], ids[i], ids[i + 1]);
  }
  /* PLACA: polígono convexo de w0 a w1 com chanfro (cd = recuo no plano, ch = altura). Na borda da região a placa foi serrada: sem chanfro */
  function placa(M, R, p, w0, w1, cd, ch, cor, uv, o) {
    o = o || {};
    var n = p.length, i, j, q = null, ds = [], tem = false, kt = o.kt == null ? 0.82 : o.kt, kb = o.kb == null ? 0.42 : o.kb;
    if (cd > 0) { for (i = 0; i < n; i++) { var bo = p.tp ? p.tp[i] > 0 : naBorda(R, p[i], p[(i + 1) % n]); ds.push(bo ? 0 : cd); if (!bo) tem = true; } if (tem) q = recuar(p, ds); }
    var wt = q ? w1 - ch : w1, gx = o.gx || 0, gy = o.gy || 0, c0 = centro(p);
    function fw(x, y) { return w1 + gx * (x - c0[0]) + gy * (y - c0[1]); }
    function fl(x, y) { return wt + gx * (x - c0[0]) + gy * (y - c0[1]); }
    face(M, q || p, fw, gx, gy, cor, uv, o.k);
    if (q) for (i = 0; i < n; i++) {
      j = (i + 1) % n; var a = p[i], b = p[j], c = q[j], d = q[i], wa = fl(a[0], a[1]), wb = fl(b[0], b[1]), wc = fw(c[0], c[1]), wd = fw(d[0], d[1]);
      var e1 = [b[0] - a[0], b[1] - a[1], wb - wa], e2 = [d[0] - a[0], d[1] - a[1], wd - wa], nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nw = e1[0] * e2[1] - e1[1] * e2[0], l = Math.sqrt(nx * nx + ny * ny + nw * nw);
      if (l < 1e-12) continue;
      nx /= l; ny /= l; nw /= l;
      var ta = uv(a[0], a[1]), tb = uv(b[0], b[1]), tc = uv(c[0], c[1]), td = uv(d[0], d[1]), kk = o.kc == null ? 0.96 : o.kc;
      var A = M.v(a[0], a[1], wa, nx, ny, nw, ta[0], ta[1], cor, kk), B = M.v(b[0], b[1], wb, nx, ny, nw, tb[0], tb[1], cor, kk), C = M.v(c[0], c[1], wc, nx, ny, nw, tc[0], tc[1], cor, 1), D = M.v(d[0], d[1], wd, nx, ny, nw, td[0], td[1], cor, 1);
      M.tri(A, B, C); M.tri(A, C, D);
    }
    for (i = 0; i < n; i++) { j = (i + 1) % n; if (p.tp && p.tp[i] === 2) continue; if (o.lado && !o.lado(p[i], p[j])) continue; lateral(M, p[i], p[j], fl(p[i][0], p[i][1]), fl(p[j][0], p[j][1]), w0, cor, uv, kt, kb); }
  }
  /* o fundo (argamassa, chapa, terra): a região inteira numa lâmina de 0 a w, com a espessura à vista nas bordas */
  function fundo(M, R, w, cor, uv, o) {
    o = o || {};
    R.partes.forEach(function (pt) {
      recortar(pt.p, R).forEach(function (q) {
        face(M, q, function () { return w; }, 0, 0, cor, uv, o.k == null ? 1 : o.k);
        q.forEach(function (a, i) { var b = q[(i + 1) % q.length]; if (naBorda(R, a, b)) lateral(M, a, b, w, w, 0, cor, uv, o.kt == null ? 0.9 : o.kt, o.kb == null ? 0.8 : o.kb); });
      });
    });
  }

  /* ---------------------------------------------------------- Delaunay */
  function delaunay(P) {
    var n = P.length, i, j, T, b = caixa(P), D = Math.max(b[2] - b[0], b[3] - b[1]) * 20 + 1, mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2, V = P.concat([[mx - D, my - D], [mx + D, my - D], [mx, my + D]]);
    function tri(a, b2, c) {
      var ax = V[a][0], ay = V[a][1], bx = V[b2][0] - ax, by = V[b2][1] - ay, cx = V[c][0] - ax, cy = V[c][1] - ay, d = 2 * (bx * cy - by * cx); if (Math.abs(d) < 1e-14) d = 1e-14;
      var b22 = bx * bx + by * by, c2 = cx * cx + cy * cy, ux = (cy * b22 - by * c2) / d, uy = (bx * c2 - cx * b22) / d;
      return { a: a, b: b2, c: c, x: ax + ux, y: ay + uy, r: ux * ux + uy * uy };
    }
    T = [tri(n, n + 1, n + 2)];
    for (i = 0; i < n; i++) {
      var x = P[i][0], y = P[i][1], bordas = {}, N = [], t, k, chave;
      for (j = 0; j < T.length; j++) {
        t = T[j];
        if ((x - t.x) * (x - t.x) + (y - t.y) * (y - t.y) < t.r * (1 + 1e-10)) {
          var es = [[t.a, t.b], [t.b, t.c], [t.c, t.a]];
          for (k = 0; k < 3; k++) { chave = es[k][0] < es[k][1] ? es[k][0] + "_" + es[k][1] : es[k][1] + "_" + es[k][0]; if (bordas[chave]) bordas[chave] = 0; else if (bordas[chave] === undefined) bordas[chave] = es[k]; }
        } else N.push(t);
      }
      for (chave in bordas) if (bordas[chave]) N.push(tri(bordas[chave][0], bordas[chave][1], i));
      T = N;
    }
    return T.filter(function (q) { return q.a < n && q.b < n && q.c < n; }).map(function (q) {
      var s = (P[q.b][0] - P[q.a][0]) * (P[q.c][1] - P[q.a][1]) - (P[q.b][1] - P[q.a][1]) * (P[q.c][0] - P[q.a][0]);
      return s >= 0 ? [q.a, q.b, q.c] : [q.a, q.c, q.b];
    });
  }

  /* -------------------------------------------------------------- pedra
   * p0 = a célula (com a junta); k = a semente DESTA pedra; F = o jeito da face (tabela FEITIO) */
  var FEITIO = {
    /* fiadas irregulares de face quebrada: miolo quase plano, beirada lascada, uma ou duas lascas grandes */
    bruta: { lascas: 2, ml: [0.10, 0.34], incl: 0.045, borda: [0.52, 0.74], mb: [0.7, 2.6], alt: [0.84, 1.08], ru: 0.0022, suave: 0.38, passo: 0.058, treme: 0.0045 },
    /* poligonal: facetas grandes atravessando a pedra */
    poligonal: { lascas: 5, ml: [0.22, 0.62], incl: 0.10, borda: [0.42, 0.66], mb: [0.6, 2.2], alt: [0.84, 1.12], ru: 0.0024, suave: 0.14, passo: 0.054, treme: 0.0035, queda: 0.5 },
    /* moledo: a pedra do campo, gorda e de canto gasto */
    moledo: { lascas: 3, ml: [0.16, 0.46], incl: 0.08, borda: [0.30, 0.52], mb: [0.7, 1.7], alt: [0.78, 1.12], ru: 0.0034, suave: 0.5, passo: 0.056, treme: 0.004, arred: 0.2, voltas: 1 },
    /* lasca chata (São Tomé, Goiás, ardósia): plana, com degraus finos de lâmina */
    chata: { lascas: 1, ml: [0.02, 0.07], incl: 0.012, borda: [0.78, 0.92], mb: [1.6, 4], alt: [0.88, 1.06], ru: 0.0008, suave: 0.2, passo: 0.11, treme: 0.003 },
    /* seixo: domo liso */
    seixo: { domo: 1, borda: [0.25, 0.35], alt: [0.75, 1.12], ru: 0, suave: 1, passo: 0.05, treme: 0, arred: 0.27, voltas: 1 },
    /* pedra talhada em fiada (basalto, granito, macaquinho): face almofadada */
    almofada: { lascas: 2, ml: [0.10, 0.30], incl: 0.05, borda: [0.38, 0.56], mb: [0.8, 1.7], alt: [0.86, 1.1], ru: 0.0026, suave: 0.3, passo: 0.05, treme: 0.0025 }
  };
  function relevo(p, k, F, esp) {
    var c = centro(p), n = p.length, i, bb = caixa(p), raio = Math.min(bb[2] - bb[0], bb[3] - bb[1]) / 2, e = esp * mix(F.alt[0], F.alt[1], sorte(k, 1, 0, 2));
    var gx = (sorte(k, 2, 0, 3) - 0.5) * 2 * (F.incl || 0), gy = (sorte(k, 3, 0, 4) - 0.5) * 2 * (F.incl || 0), B = [], L = [];
    /* pedra pequena não tem espaço para a mesma lasca da grande: o calço fica mais raso, como na obra */
    var peq = lim(raio / 0.09, 0.45, 1); e *= mix(0.86, 1, peq);
    if (F.domo) return function (x, y) { var d = distBorda(p, x, y), t = lim(d / Math.max(raio * 0.92, 1e-4), 0, 1), r = esp * F.borda[0]; return r + (e - r) * Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t))); };
    for (i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1e-9; B.push([-dy / l, dx / l, a[0], a[1], esp * mix(F.borda[0], F.borda[1], sorte(k, 10 + i, 1, 5)), mix(F.mb[0], F.mb[1], sorte(k, 30 + i, 1, 6))]); }
    for (i = 0; i < (F.lascas || 0); i++) {
      var ang = 2 * PI * sorte(k, 50 + i, 2, 7), f = mix(0.05, 0.55, sorte(k, 60 + i, 2, 8)), v = p[Math.floor(sorte(k, 70 + i, 2, 9) * n) % n], qx = mix(c[0], v[0], f), qy = mix(c[1], v[1], f);
      /* a lasca cai para FORA da pedra: o plano desce do miolo para a beirada */
      var ox = qx - c[0], oy = qy - c[1], ol = Math.sqrt(ox * ox + oy * oy) || 1, ux = Math.cos(ang) * 0.55 + ox / ol, uy = Math.sin(ang) * 0.55 + oy / ol, ul = Math.sqrt(ux * ux + uy * uy) || 1;
      ux /= ul; uy /= ul;
      /* ⚠ a queda da lasca até a beirada tem limite: sem ele, na pedra de 45 cm o plano descia abaixo da argamassa e a pedra
         aparecia com um buraco dentado no canto */
      var alc = 0.02, j2; for (j2 = 0; j2 < n; j2++) alc = Math.max(alc, (p[j2][0] - qx) * ux + (p[j2][1] - qy) * uy);
      L.push([qx, qy, ux, uy, Math.min(mix(F.ml[0], F.ml[1], sorte(k, 80 + i, 2, 1)), esp * (F.queda || 0.42) / alc)]);
    }
    var piso = esp * 0.42;
    return function (x, y) {
      var h = e + gx * (x - c[0]) + gy * (y - c[1]), j, t, d;
      for (j = 0; j < L.length; j++) { t = (x - L[j][0]) * L[j][2] + (y - L[j][1]) * L[j][3]; if (t > 0) { d = e + gx * (L[j][0] - c[0]) + gy * (L[j][1] - c[1]) - L[j][4] * t; if (d < h) h = d; } }
      for (j = 0; j < B.length; j++) { d = (x - B[j][2]) * B[j][0] + (y - B[j][3]) * B[j][1]; t = B[j][4] + B[j][5] * (d > 0 ? d : 0); if (t < h) h = t; }
      if (F.ru) h += F.ru * (ruido(k, x * 34, y * 34) + 0.6 * ruido(k + 5, x * 71, y * 71));
      return h > piso ? h : piso;
    };
  }
  function pedra(M, R, p0, k, F, o) {
    var p = encolher(p0, o.junta / 2); if (!p) return 0;
    if (F.arred) p = arredondar(p, F.arred, F.voltas);
    var A = area(p); if (A < (o.amin || 0.0007)) return 0;
    var fh = relevo(p, k, F, o.esp), passo = o.passo, i, j;
    /* a beirada é tremida, sempre para DENTRO (nunca invade a junta da vizinha) */
    var borda = subdividir(p, passo), tr = F.treme || 0;
    if (tr && !F.domo) {
      var nb = borda.length, B2 = [];
      for (i = 0; i < nb; i++) { var a = borda[(i + nb - 1) % nb], b = borda[(i + 1) % nb], q = borda[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1e-9, s = tr * sorte(k, Math.round(q[0] * 997), Math.round(q[1] * 997), 3); B2.push([q[0] - dy / l * s, q[1] + dx / l * s]); }
      borda = B2;
    }
    var pedacos = recortar(borda, R), n = 0;
    if (!pedacos.length) return 0;
    var uv = uvDe(o.m, o.asp, (sorte(k, 5, 5, 1) - 0.5) * (o.giro == null ? 2.4 : o.giro), sorte(k, 6, 5, 1), sorte(k, 7, 5, 1));
    pedacos.forEach(function (q) {
      var bb = caixa(q); if (Math.min(bb[2] - bb[0], bb[3] - bb[1]) < 0.006) return;
      var P = [], nB, g = subdividir(q, passo * 1.35), ix, iy;
      for (i = 0; i < g.length; i++) P.push(g[i]); nB = P.length;
      for (ix = Math.floor(bb[0] / passo); ix * passo < bb[2]; ix++) for (iy = Math.floor(bb[1] / passo); iy * passo < bb[3]; iy++) {
        var x = (ix + 0.5 + 0.7 * (sorte(k, ix, iy, 11) - 0.5) + (iy & 1 ? 0.25 : -0.25)) * passo, y = (iy + 0.5 + 0.7 * (sorte(k, ix, iy, 12) - 0.5)) * passo;
        if (dentro(q, x, y) && distBorda(q, x, y) > passo * 0.42) P.push([x, y]);
      }
      if (P.length === nB && nB > 6) { var c0 = centro(q); if (dentro(q, c0[0], c0[1])) P.push(c0); }
      var T = delaunay(P).filter(function (t) { var x1 = (P[t[0]][0] + P[t[1]][0] + P[t[2]][0]) / 3, y1 = (P[t[0]][1] + P[t[1]][1] + P[t[2]][1]) / 3; return Math.abs((P[t[1]][0] - P[t[0]][0]) * (P[t[2]][1] - P[t[0]][1]) - (P[t[1]][1] - P[t[0]][1]) * (P[t[2]][0] - P[t[0]][0])) > 1e-8 && dentro(q, x1, y1); });
      var S = 0; T.forEach(function (t) { S += Math.abs((P[t[1]][0] - P[t[0]][0]) * (P[t[2]][1] - P[t[0]][1]) - (P[t[1]][1] - P[t[0]][1]) * (P[t[2]][0] - P[t[0]][0])) / 2; });
      if (Math.abs(S - area(q)) > area(q) * 0.03) { P = g.slice(); T = orelhas(g); }   /* a malha não cobriu a pedra (canto muito agudo): vai só a beirada */
      var H = P.map(function (z) { return fh(z[0], z[1]); }), N = P.map(function () { return [0, 0, 0]; }), fn = [];
      T.forEach(function (t) {
        var A0 = P[t[0]], B0 = P[t[1]], C0 = P[t[2]], e1x = B0[0] - A0[0], e1y = B0[1] - A0[1], e1w = H[t[1]] - H[t[0]], e2x = C0[0] - A0[0], e2y = C0[1] - A0[1], e2w = H[t[2]] - H[t[0]];
        var nx = e1y * e2w - e1w * e2y, ny = e1w * e2x - e1x * e2w, nw = e1x * e2y - e1y * e2x, l = Math.sqrt(nx * nx + ny * ny + nw * nw) || 1e-12;
        fn.push([nx / l, ny / l, nw / l]);
        for (j = 0; j < 3; j++) { N[t[j]][0] += nx; N[t[j]][1] += ny; N[t[j]][2] += nw; }
      });
      N.forEach(function (z) { var l = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2]) || 1e-12; z[0] /= l; z[1] /= l; z[2] /= l; });
      /* a sombra da junta e a mancha da rocha, por vértice */
      var K = P.map(function (z) { var d = distBorda(p, z[0], z[1]), m = 1 + 0.07 * ruido(k + 9, z[0] * 9, z[1] * 9) + 0.04 * ruido(k + 3, z[0] * 31, z[1] * 31); return m * mix(0.8, 1, degrau(0, 0.016, d)); });
      var c1 = o.cor, C = P.map(function (z) { return o.corEm ? o.corEm(k, z[0], z[1], c1) : c1; });
      T.forEach(function (t, it) {
        var ids = [];
        for (j = 0; j < 3; j++) { var ii = t[j], z = P[ii], nn = N[ii], f = fn[it], s2 = F.suave, vx = mix(f[0], nn[0], s2), vy = mix(f[1], nn[1], s2), vw = mix(f[2], nn[2], s2), l2 = Math.sqrt(vx * vx + vy * vy + vw * vw) || 1, tt = uv(z[0], z[1]); ids.push(M.v(z[0], z[1], H[ii], vx / l2, vy / l2, vw / l2, tt[0], tt[1], C[ii], K[ii])); }
        M.tri(ids[0], ids[1], ids[2]);
      });
      for (i = 0; i < g.length; i++) { j = (i + 1) % g.length; var bo = naBorda(R, g[i], g[j]); lateral(M, g[i], g[j], fh(g[i][0], g[i][1]), fh(g[j][0], g[j][1]), 0, c1, uv, bo ? 0.92 : 0.7, bo ? 0.8 : 0.16); }
      n++;
    });
    return n;
  }

  /* -------------------------------------------------------- PARTIÇÕES */
  /* fiadas irregulares: retângulos de vários tamanhos numa malha, com os encontros tortos, cantos quebrados e o calço no canto */
  var TAM = [[5, 3, 9], [4, 3, 15], [4, 4, 6], [3, 3, 13], [5, 4, 3], [3, 2, 14], [4, 2, 9], [2, 2, 14], [2, 3, 7], [2, 1, 7], [3, 1, 3], [1, 2, 4], [1, 1, 5]];
  function partBruta(R, sem, mod) {
    var L = R.u1 - R.u0, H = R.y1 - R.y0, nx = Math.max(1, Math.round(L / mod)), ny = Math.max(1, Math.round(H / mod)), gx = L / nx, gy = H / ny, oc = {}, ret = [], canto = {}, i, j, ix, iy, tot = 0;
    TAM.forEach(function (t) { tot += t[2]; });
    function livre(x, y) { return x >= 0 && x < nx && y >= 0 && y < ny && !oc[x + "_" + y]; }
    var junta = {};   /* prumo de junta que chega por baixo: x_y */
    for (iy = 0; iy < ny; iy++) for (ix = 0; ix < nx; ix++) {
      if (!livre(ix, iy)) continue;
      var run = 0; while (run < 6 && livre(ix + run, iy)) run++;
      var melhor = null, mp = Infinity, tt;
      for (tt = 0; tt < 4; tt++) {
        var s = sorte(sem, ix, iy, 20 + tt) * tot, t = TAM[TAM.length - 1], a; for (a = 0; a < TAM.length; a++) { s -= TAM[a][2]; if (s < 0) { t = TAM[a]; break; } }
        var w = Math.min(t[0], run), h = Math.min(t[1], ny - iy), pen = (t[0] - w) * 0.8 + (t[1] - h) * 0.4;
        if (w === 1 && h > 2) h = 2;
        if (run - w === 1) pen += 0.5;                                        /* deixa uma fresta de 1 módulo */
        if (junta[(ix + w) + "_" + iy]) pen += 1.6;                             /* junta a prumo: pedreiro não faz */
        if (ret.length && ret[ret.length - 1].y === iy && ret[ret.length - 1].h === h) pen += 0.7;   /* fiada corrida */
        if (pen < mp) { mp = pen; melhor = [w, h]; }
      }
      ret.push({ x: ix, y: iy, w: melhor[0], h: melhor[1] });
      for (i = 0; i < melhor[0]; i++) for (j = 0; j < melhor[1]; j++) oc[(ix + i) + "_" + (iy + j)] = 1;
      junta[ix + "_" + (iy + melhor[1])] = 1; junta[(ix + melhor[0]) + "_" + (iy + melhor[1])] = 1;
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (c) { canto[(ix + c[0] * melhor[0]) + "_" + (iy + c[1] * melhor[1])] = 1; });
    }
    /* os encontros saem do esquadro; o que cai no MEIO da aresta de uma pedra grande acompanha a aresta dela (senão a pedra fica serrilhada) */
    var P = {};
    Object.keys(canto).forEach(function (q) {
      var c = q.split("_"), a = Number(c[0]), b = Number(c[1]);
      P[q] = [R.u0 + a * gx + (a === 0 ? -0.02 : (a === nx ? 0.02 : (sorte(sem, a, b, 31) - 0.5) * 0.66 * gx)), R.y0 + b * gy + (b === 0 ? -0.02 : (b === ny ? 0.02 : (sorte(sem, a, b, 32) - 0.5) * 0.62 * gy))];
    });
    function pt(a, b) { return P[a + "_" + b]; }
    for (var volta = 0; volta < 3; volta++) ret.forEach(function (r) {
      var k, A, B, z, f;
      [0, 1].forEach(function (lado) {
        var yy = r.y + lado * r.h; A = pt(r.x, yy); B = pt(r.x + r.w, yy);
        if (yy > 0 && yy < ny) for (k = 1; k < r.w; k++) { z = pt(r.x + k, yy); if (z) { f = (z[0] - A[0]) / ((B[0] - A[0]) || 1); z[1] = mix(A[1], B[1], f) + (sorte(sem, r.x + k, yy, 33) - 0.5) * 0.24 * gy; } }
        var xx = r.x + lado * r.w; A = pt(xx, r.y); B = pt(xx, r.y + r.h);
        if (xx > 0 && xx < nx) for (k = 1; k < r.h; k++) { z = pt(xx, r.y + k); if (z) { f = (z[1] - A[1]) / ((B[1] - A[1]) || 1); z[0] = mix(A[0], B[0], f) + (sorte(sem, xx, r.y + k, 34) - 0.5) * 0.24 * gx; } }
      });
    });
    var usados = {}, cel = [];
    ret.forEach(function (r, ir) {
      var poly = [], k, z, id = r.x * 4099 + r.y * 131;
      function poe(a, b, quina) { z = pt(a, b); if (z) poly.push({ p: z, q: quina ? a + "_" + b : null, borda: a === 0 || b === 0 || a === nx || b === ny }); }
      for (k = 0; k < r.w; k++) poe(r.x + k, r.y, k === 0);
      for (k = 0; k < r.h; k++) poe(r.x + r.w, r.y + k, k === 0);
      for (k = 0; k < r.w; k++) poe(r.x + r.w - k, r.y + r.h, k === 0);
      for (k = 0; k < r.h; k++) poe(r.x, r.y + r.h - k, k === 0);
      var grande = r.w * r.h >= 6, medio = r.w * r.h >= 4, out = [], n = poly.length;
      for (k = 0; k < n; k++) {
        var v = poly[k], a = poly[(k + n - 1) % n].p, b = poly[(k + 1) % n].p;
        if (v.q && !v.borda && !usados[v.q] && medio && sorte(sem, id, k, 41) < (grande ? 0.46 : 0.28)) {
          /* CANTO QUEBRADO: a pedra perde a quina e o vazio vira uma pedrinha de calço */
          var la = Math.sqrt((a[0] - v.p[0]) * (a[0] - v.p[0]) + (a[1] - v.p[1]) * (a[1] - v.p[1])), lb = Math.sqrt((b[0] - v.p[0]) * (b[0] - v.p[0]) + (b[1] - v.p[1]) * (b[1] - v.p[1]));
          var mx = (grande ? 2.1 : 1.05) * mod, mn = 0.45 * mod, da = Math.min(la * 0.55, mix(mn, mx, sorte(sem, id, k, 42))), db = Math.min(lb * 0.55, mix(mn, mx, sorte(sem, id, k, 43)));
          var pa = [mix(v.p[0], a[0], da / la), mix(v.p[1], a[1], da / la)], pb = [mix(v.p[0], b[0], db / lb), mix(v.p[1], b[1], db / lb)];
          usados[v.q] = 1; out.push(pa); out.push(pb); cel.push({ p: [pa, v.p, pb], k: id + 100003 + k, calco: true });
        } else out.push(v.p);
      }
      /* algumas pedras médias e compridas racham na diagonal */
      if (!grande && r.w >= 3 && out.length === 4 && sorte(sem, id, 0, 44) < 0.42) {
        var f1 = mix(0.34, 0.66, sorte(sem, id, 0, 45)), f2 = lim(f1 + (sorte(sem, id, 0, 46) < 0.5 ? -1 : 1) * mix(0.12, 0.3, sorte(sem, id, 0, 47)), 0.2, 0.8);
        var m1 = [mix(out[0][0], out[1][0], f1), mix(out[0][1], out[1][1], f1)], m2 = [mix(out[3][0], out[2][0], f2), mix(out[3][1], out[2][1], f2)];
        cel.push({ p: [out[0], m1, m2, out[3]], k: id + 7 }); cel.push({ p: [m1, out[1], out[2], m2], k: id + 13 });
      } else cel.push({ p: out, k: id + 1 });
    });
    return cel;
  }
  /* poligonal: Voronoi de pontos sorteados, relaxado uma vez; os pontos espelhados na borda fazem a célula terminar em cima dela */
  function partPoligonal(R, sem, lx, ly, solto) {
    var L = R.u1 - R.u0, H = R.y1 - R.y0, nx = Math.max(1, Math.round(L / lx)), ny = Math.max(1, Math.round(H / ly)), gx = L / nx, gy = H / ny, memo = {}, memo1 = {}, cel = [], i, j;
    if (solto == null) solto = 0.44;
    function p0(a, b) {
      var q = a + "_" + b, r = memo[q]; if (r) return r;
      if (a < 0) r = [-p0(-1 - a, b)[0], p0(-1 - a, b)[1]];
      else if (a >= nx) r = [2 * L - p0(2 * nx - 1 - a, b)[0], p0(2 * nx - 1 - a, b)[1]];
      else if (b < 0) r = [p0(a, -1 - b)[0], -p0(a, -1 - b)[1]];
      else if (b >= ny) r = [p0(a, 2 * ny - 1 - b)[0], 2 * H - p0(a, 2 * ny - 1 - b)[1]];
      /* ⚠ o ponto não sai da parede: fora dela quem ficava dentro era o espelhado, e a pedra da beirada sumia (buraco na argamassa) */
      else r = [lim(a + 0.5 + (b & 1 ? -0.23 : 0.23) + (sorte(sem, a, b, 51) - 0.5) * 2 * solto, 0.16, nx - 0.16) * gx, lim(b + 0.5 + (sorte(sem, a, b, 52) - 0.5) * 2 * solto, 0.16, ny - 0.16) * gy];
      memo[q] = r; return r;
    }
    function celula(f, a, b) {
      var c = f(a, b), w = 2.2 * Math.max(gx, gy), p = [[c[0] - w, c[1] - w], [c[0] + w, c[1] - w], [c[0] + w, c[1] + w], [c[0] - w, c[1] + w]], x, y;
      for (x = -2; x <= 2; x++) for (y = -2; y <= 2; y++) { if (!x && !y) continue; var o = f(a + x, b + y), dx = o[0] - c[0], dy = o[1] - c[1]; if (dx * dx + dy * dy < 1e-12) continue; p = corta(p, dx, dy, dx * (c[0] + o[0]) / 2 + dy * (c[1] + o[1]) / 2); if (p.length < 3) return []; }
      return p;
    }
    function p1(a, b) {
      var q = a + "_" + b, r = memo1[q]; if (r) return r;
      if (a < 0) r = [-p1(-1 - a, b)[0], p1(-1 - a, b)[1]];
      else if (a >= nx) r = [2 * L - p1(2 * nx - 1 - a, b)[0], p1(2 * nx - 1 - a, b)[1]];
      else if (b < 0) r = [p1(a, -1 - b)[0], -p1(a, -1 - b)[1]];
      else if (b >= ny) r = [p1(a, 2 * ny - 1 - b)[0], 2 * H - p1(a, 2 * ny - 1 - b)[1]];
      else { var c = celula(p0, a, b), z = c.length > 2 ? centro(c) : p0(a, b), v = p0(a, b); r = [lim(mix(v[0], z[0], 0.45), 0.14 * gx, L - 0.14 * gx), lim(mix(v[1], z[1], 0.45), 0.14 * gy, H - 0.14 * gy)]; }
      memo1[q] = r; return r;
    }
    /* o lado que cai na borda passa 2 cm dela: a pedra é cortada na borda, sem a meia junta */
    function passa(v, T) { return v < 1e-6 ? -0.02 : (v > T - 1e-6 ? T + 0.02 : v); }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var c = celula(p1, i, j); if (c.length > 2) cel.push({ p: limpa(c.map(function (z) { return [passa(z[0], L) + R.u0, passa(z[1], H) + R.y0]; }), 0.004), k: i * 4099 + j * 131 + 1 }); }
    return cel;
  }

  /* ---------------------------------------------------------- PALETAS
   * ⚠ A obra salva guarda só o NOME da paleta: não mude a cor de uma que já saiu numa versão (crie outra), senão a fachada
   *   aprovada pelo cliente muda de cor sozinha. */
  var PAL = {
    branca: ["#d9d7d1", "#cfcdc7", "#c7c5bf", "#dedad2", "#d3cdc1", "#c2c2bf", "#d6d3cc"],
    creme: ["#ebe5da", "#e6ddcd", "#dcdad5", "#cfd2d3", "#eeeae2", "#c6cbce", "#e4d8c5", "#e7e2d8", "#d9d8d4", "#f0ece4"],
    moledo: ["#b09d7a", "#9b8d70", "#877d69", "#bb9f6a", "#777164", "#a98446", "#948d7e", "#a39576"],
    ferro: ["#5a4a41", "#695446", "#4c4543", "#735743", "#46423f", "#7a5a44", "#574b45"],
    saotome: ["#e3d2ac", "#d9c293", "#ecdfc4", "#cfb27f", "#e6d8bc", "#caa671", "#dccaa2"],
    saotomebranca: ["#e9e3d6", "#dfd8c8", "#f0ebe1", "#d6cdbb", "#e4ddd0"],
    madeiraamarela: ["#c99f60", "#d5b076", "#bb8c53", "#d9bd8d", "#b18250", "#cda86e"],
    madeirarosa: ["#c99a86", "#d4ab98", "#ba8672", "#dcbcab", "#c08f7c"],
    miracema: ["#8d8d89", "#999893", "#81817d", "#a3a19b", "#757679"],
    ardosia: ["#4d5458", "#575e61", "#42494d", "#5f6767", "#3d4346"],
    ardosiaverde: ["#5e6a5c", "#6a7566", "#525d51", "#747e6d", "#4c564b"],
    basalto: ["#4c4d4f", "#58595b", "#404143", "#636466", "#494a4b"],
    goias: ["#cbb88b", "#bdab83", "#d6c8a3", "#a8a481", "#c7af78", "#b9b08e"],
    granito: ["#a5a3a0", "#b3b1ad", "#959391", "#bebcb6", "#9d9a96"],
    portuguesa: ["#d9d6ce", "#cdcac1", "#e2dfd8", "#c4c1b8"],
    portuguesapreta: ["#3c3d3f", "#48494b", "#333436", "#525355"],
    hijau: ["#5f7d6c", "#6e8c79", "#4f6b5c", "#7b9682", "#58756a", "#668672"],
    seixo: ["#d5cfc3", "#c3baa9", "#e2ddd3", "#a79f92", "#b9b1a3", "#8f8a82"],
    seixoescuro: ["#4a4a4b", "#58585a", "#3b3c3e", "#666562"],
    travertino: ["#d8c9ae", "#e0d3bb", "#cfbea1"],
    tijolo: ["#a9583a", "#b56643", "#9c4d33", "#bd704c", "#8f4932", "#b0603f"],
    demolicao: ["#a55a3e", "#b86f50", "#8a4a36", "#c08a6b", "#75402f", "#c9a68c", "#9a5139", "#ad7255"],
    tijolopalha: ["#d2b184", "#c9a675", "#dabd94", "#bf9a69"],
    tijolobranco: ["#e4e0d8", "#dcd7cd", "#ebe8e1", "#d6d1c6"],
    tijolografite: ["#4b4d4f", "#565859", "#414345", "#5f6162"],
    folha: ["#4f7a34", "#5d8b3c", "#3f6a2c", "#6d9a47", "#4a7431"],
    folhaescura: ["#33592a", "#3f6a31", "#2b4c24", "#4a7638"],
    folhaclara: ["#83ab4c", "#96bb5a", "#729c42", "#a7c76b"],
    buxo: ["#4c7331", "#587f38", "#40662a", "#658c40"],
    primavera: ["#c2256b", "#d23a80", "#ab1d5c", "#dd5a96"]
  };
  /* a direção do veio na foto de cada madeira: 'v' = em pé, 'h' = deitado. A peça gira a foto para o veio seguir o comprimento dela */
  var VEIO = { madeira_carvalho: "v", madeira_escura_imbuia: "v", madeira_angelim_pedra: "v", madeira_nogueira: "h", madeira_clara_freijo: "h", madeira_deck: "h", pvc_amadeirado_caramelo: "h" };

  /* ------------------------------------------------------- CATÁLOGO
   * [id, nome, grupo, sub, receita]. A receita é a que vai gravada na op (ver `receita()`).
   *   tipo   = o gerador       feitio = o jeito da face da pedra      pal = paleta (ou `cor`)
   *   slug/rug/met/ns = material                                      medidas em metros
   * Medida com fonte: São Tomé 1,5 a 3 cm; Miracema 1,2 a 1,5 cm, 11,5×23; pedra madeira 8 a 12 mm, 11,5×23; ripado ripa/vão
   * 3/2 e 5/5, 12 a 18 mm (MDF) e 26 mm (WPC); grama sintética 12 a 50 mm. As outras (moledo, canjiquinha, basalto, juntas) são
   * o padrão da RA e a pessoa muda na barra. */
  var G_P = "rev-pedra", G_M = "rev-madeira", G_T = "rev-tijolo", G_C = "rev-placa", G_V = "rev-verde";
  function P_(o) { o.slug = o.slug || "rocha_bruta"; o.rug = o.rug == null ? 0.92 : o.rug; return o; }
  var CAT = [
    /* ---- pedras naturais */
    ["pedra-bruta-branca", "Pedra bruta branca (fiadas irregulares)", G_P, "Pedra irregular", P_({ tipo: "bruta", feitio: "bruta", pal: "branca", esp: 0.045, junta: 0.005, larg: 0.10, corJunta: "#8b877e" })],
    ["pedra-poligonal-creme", "Pedra poligonal creme e cinza", G_P, "Pedra irregular", P_({ tipo: "poligonal", feitio: "poligonal", pal: "creme", mancha: 0.22, esp: 0.045, junta: 0.006, larg: 0.27, alt: 0.24, corJunta: "#8b877e" })],
    ["pedra-moledo", "Pedra moledo em fiadas", G_P, "Pedra irregular", P_({ tipo: "bruta", feitio: "moledo", pal: "moledo", mancha: 0.15, esp: 0.06, junta: 0.010, larg: 0.11, corJunta: "#7d7362" })],
    ["pedra-moledo-poligonal", "Pedra moledo poligonal", G_P, "Pedra irregular", P_({ tipo: "poligonal", feitio: "moledo", pal: "moledo", mancha: 0.2, esp: 0.055, junta: 0.012, larg: 0.25, alt: 0.22, corJunta: "#7d7362" })],
    ["pedra-clara-lisa", "Pedra clara de junta seca", G_P, "Pedra irregular", P_({ tipo: "poligonal", feitio: "chata", pal: "saotomebranca", esp: 0.03, junta: 0.004, larg: 0.42, alt: 0.34, corJunta: "#77736b" })],
    ["pedra-ferro", "Pedra ferro", G_P, "Pedra irregular", P_({ tipo: "bruta", feitio: "bruta", pal: "ferro", mancha: 0.35, esp: 0.04, junta: 0.006, larg: 0.09, corJunta: "#3f3833" })],
    ["pedra-sao-tome-caco", "Pedra São Tomé em cacos", G_P, "Pedra irregular", P_({ tipo: "poligonal", feitio: "chata", pal: "saotome", esp: 0.02, junta: 0.012, larg: 0.32, alt: 0.26, corJunta: "#b9ab8d", slug: "rocha_laminada" })],
    ["pedra-goias", "Pedra Goiás em cacos", G_P, "Pedra irregular", P_({ tipo: "poligonal", feitio: "chata", pal: "goias", esp: 0.02, junta: 0.012, larg: 0.34, alt: 0.28, corJunta: "#a59a7d", slug: "rocha_laminada" })],
    ["canjiquinha-sao-tome", "Canjiquinha São Tomé (filete)", G_P, "Filete e canjiquinha", P_({ tipo: "filete", pal: "saotome", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#6b5c42" })],
    ["canjiquinha-branca", "Canjiquinha branca (filete)", G_P, "Filete e canjiquinha", P_({ tipo: "filete", pal: "branca", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#66635c" })],
    ["canjiquinha-ferro", "Canjiquinha ferro (filete)", G_P, "Filete e canjiquinha", P_({ tipo: "filete", pal: "ferro", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#2d2826" })],
    ["filete-ardosia", "Filete de ardósia", G_P, "Filete e canjiquinha", P_({ tipo: "filete", pal: "ardosia", esp: 0.03, junta: 0, larg: 0.30, alt: 0.034, corJunta: "#25292b", slug: "rocha_laminada", rug: 0.78 })],
    ["pedra-madeira-amarela", "Pedra madeira amarela 11,5x23", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "madeiraamarela", esp: 0.012, junta: 0.004, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#8c7350", slug: "rocha_laminada" })],
    ["pedra-madeira-rosa", "Pedra madeira rosa 11,5x23", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "madeirarosa", esp: 0.012, junta: 0.004, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#8a6a5d", slug: "rocha_laminada" })],
    ["pedra-miracema", "Pedra Miracema 11,5x23", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "miracema", esp: 0.015, junta: 0.006, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#6c6b67" })],
    ["pedra-sao-tome-serrada", "Pedra São Tomé 20x40", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "saotome", esp: 0.02, junta: 0.004, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#a3946f", slug: "rocha_laminada" })],
    ["ardosia-20x40", "Ardósia 20x40", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "ardosia", esp: 0.012, junta: 0.004, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#2f3436", slug: "rocha_laminada", rug: 0.75 })],
    ["basalto-rachao", "Basalto rachão 10x20", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "almofada", pal: "basalto", esp: 0.04, junta: 0.008, larg: 0.20, alt: 0.10, amarra: 0.5, corJunta: "#2c2c2d" })],
    ["granito-almofadado", "Granito bruto almofadado 20x40", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "almofada", pal: "granito", esp: 0.05, junta: 0.008, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#6f6d69" })],
    ["pedra-hijau", "Pedra hijau 10x20", G_P, "Pedra em fiada", P_({ tipo: "fiadas", feitio: "chata", pal: "hijau", esp: 0.012, junta: 0.003, larg: 0.20, alt: 0.10, amarra: 0.5, corJunta: "#3f5247", slug: "rocha_laminada", rug: 0.7 })],
    ["travertino-30x60", "Travertino bruto 30x60", G_P, "Pedra em fiada", { tipo: "fiadas", pal: "travertino", esp: 0.02, junta: 0.002, larg: 0.60, alt: 0.30, amarra: 0.5, chanfro: 0.001, corJunta: "#a08f72", slug: "porcelanato_acetinado_claro", rug: 0.55 }],
    ["pedra-portuguesa-branca", "Pedra portuguesa branca", G_P, "Pedra miúda", P_({ tipo: "poligonal", feitio: "almofada", pal: "portuguesa", esp: 0.03, junta: 0.005, larg: 0.065, alt: 0.06, irreg: 0.27, corJunta: "#8f8b80" })],
    ["pedra-portuguesa-preta", "Pedra portuguesa preta", G_P, "Pedra miúda", P_({ tipo: "poligonal", feitio: "almofada", pal: "portuguesapreta", esp: 0.03, junta: 0.005, larg: 0.065, alt: 0.06, irreg: 0.27, corJunta: "#6b6963" })],
    ["seixo-rolado", "Seixo rolado claro", G_P, "Pedra miúda", P_({ tipo: "poligonal", feitio: "seixo", pal: "seixo", esp: 0.028, junta: 0.002, larg: 0.075, alt: 0.055, irreg: 0.32, corJunta: "#9d9586", rug: 0.6, ns: 0.25 })],
    ["seixo-escuro", "Seixo rolado escuro", G_P, "Pedra miúda", P_({ tipo: "poligonal", feitio: "seixo", pal: "seixoescuro", esp: 0.028, junta: 0.002, larg: 0.075, alt: 0.055, irreg: 0.32, corJunta: "#7a7772", rug: 0.5, ns: 0.25 })],

    /* ---- madeira */
    ["ripado-carvalho", "Ripado carvalho", G_M, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
    ["ripado-freijo", "Ripado freijó", G_M, "Ripado", { tipo: "ripado", slug: "madeira_clara_freijo", cor: "#bd9566", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
    ["ripado-angelim", "Ripado angelim", G_M, "Ripado", { tipo: "ripado", slug: "madeira_angelim_pedra", rug: 0.6, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
    ["ripado-imbuia", "Ripado imbuia (escuro)", G_M, "Ripado", { tipo: "ripado", slug: "madeira_escura_imbuia", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
    ["ripado-preto", "Ripado preto", G_M, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", cor: "#2a2a2b", rug: 0.6, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
    ["ripado-branco", "Ripado branco", G_M, "Ripado", { tipo: "ripado", slug: "", cor: "#efeeea", rug: 0.5, esp: 0.018, larg: 0.03, junta: 0.02, sentido: "v", base: 0.006 }],
    ["ripado-largo-carvalho", "Ripado largo carvalho 5/5", G_M, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.03, larg: 0.05, junta: 0.05, sentido: "v", base: 0.008 }],
    ["ripado-feltro", "Ripado carvalho com fundo preto", G_M, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.022, larg: 0.027, junta: 0.013, sentido: "v", base: 0.009, corJunta: "#1c1c1d" }],
    ["ripado-meia-cana", "Ripado meia-cana freijó", G_M, "Ripado", { tipo: "ripado", perfil: "cana", slug: "madeira_clara_freijo", cor: "#bd9566", rug: 0.5, esp: 0.022, larg: 0.03, junta: 0.004, sentido: "v", base: 0.006 }],
    ["lambri-angelim", "Lambri de madeira 10 cm", G_M, "Lambri e painel", { tipo: "tabuas", slug: "madeira_angelim_pedra", rug: 0.6, esp: 0.012, larg: 0.10, junta: 0, chanfro: 0.004, sentido: "v" }],
    ["lambri-branco", "Lambri branco 10 cm", G_M, "Lambri e painel", { tipo: "tabuas", slug: "", cor: "#f0efeb", rug: 0.5, esp: 0.012, larg: 0.10, junta: 0, chanfro: 0.004, sentido: "v" }],
    ["painel-carvalho", "Painel de madeira carvalho", G_M, "Lambri e painel", { tipo: "tabuas", slug: "madeira_carvalho", rug: 0.5, esp: 0.018, larg: 0.60, junta: 0.004, chanfro: 0.0006, sentido: "v" }],
    ["painel-nogueira", "Painel de madeira nogueira", G_M, "Lambri e painel", { tipo: "tabuas", slug: "madeira_nogueira", cor: "#6e4a31", rug: 0.5, esp: 0.018, larg: 0.60, junta: 0.004, chanfro: 0.0006, sentido: "v" }],
    ["tabua-sobreposta", "Tábua sobreposta (siding)", G_M, "Tábua e deck", { tipo: "siding", slug: "madeira_angelim_pedra", rug: 0.7, esp: 0.025, larg: 0.15, junta: 0, sentido: "h" }],
    ["tabua-sobreposta-branca", "Tábua sobreposta branca (siding)", G_M, "Tábua e deck", { tipo: "siding", slug: "", cor: "#eeedea", rug: 0.6, esp: 0.022, larg: 0.15, junta: 0, sentido: "h" }],
    ["deck-madeira", "Deck de madeira 10 cm", G_M, "Tábua e deck", { tipo: "tabuas", slug: "madeira_angelim_pedra", rug: 0.65, esp: 0.03, larg: 0.10, junta: 0.005, chanfro: 0.002, comp: 2.4, sentido: "h", corJunta: "#1e1711", base: 0.006 }],
    ["deck-cinza", "Deck cinza (madeira envelhecida)", G_M, "Tábua e deck", { tipo: "tabuas", slug: "madeira_nogueira", rug: 0.75, esp: 0.03, larg: 0.14, junta: 0.005, chanfro: 0.002, comp: 2.4, sentido: "h", corJunta: "#1b1a19", base: 0.006 }],

    /* ---- tijolinho e cerâmica */
    ["tijolinho-aparente", "Tijolinho aparente com volume", G_T, "Tijolinho", { tipo: "fiadas", pal: "tijolo", slug: "rocha_bruta", ns: 0.45, rug: 0.92, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#a9a398" }],
    ["tijolinho-demolicao", "Tijolinho de demolição", G_T, "Tijolinho", { tipo: "fiadas", pal: "demolicao", slug: "rocha_bruta", ns: 0.9, rug: 0.95, esp: 0.025, junta: 0.014, larg: 0.22, alt: 0.06, amarra: 0.5, chanfro: 0.004, solto: 3, corJunta: "#b7ad9b" }],
    ["tijolinho-palha", "Tijolinho palha", G_T, "Tijolinho", { tipo: "fiadas", pal: "tijolopalha", slug: "rocha_bruta", ns: 0.45, rug: 0.92, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#b9ad97" }],
    ["tijolinho-branco", "Tijolinho branco", G_T, "Tijolinho", { tipo: "fiadas", pal: "tijolobranco", slug: "rocha_bruta", ns: 0.6, rug: 0.85, esp: 0.02, junta: 0.010, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.003, solto: 1.5, corJunta: "#d2cec4" }],
    ["tijolinho-grafite", "Tijolinho grafite", G_T, "Tijolinho", { tipo: "fiadas", pal: "tijolografite", slug: "rocha_bruta", ns: 0.45, rug: 0.88, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#8b8a86" }],
    ["metro-branco", "Azulejo metrô branco 10x20", G_T, "Azulejo", { tipo: "fiadas", cor: "#f1f1ee", slug: "", rug: 0.14, esp: 0.009, junta: 0.002, larg: 0.20, alt: 0.10, amarra: 0.5, chanfro: 0.0012, corJunta: "#c9c8c3" }],
    ["metro-bisotado", "Azulejo metrô bisotado 10x20", G_T, "Azulejo", { tipo: "fiadas", cor: "#f1f1ee", slug: "", rug: 0.12, esp: 0.011, junta: 0.002, larg: 0.20, alt: 0.10, amarra: 0.5, chanfro: 0.011, chanfroH: 0.004, corJunta: "#c9c8c3" }],
    ["metro-verde", "Azulejo metrô verde 7,5x15", G_T, "Azulejo", { tipo: "fiadas", cor: "#4f7563", slug: "", rug: 0.14, varia: 0.12, esp: 0.009, junta: 0.002, larg: 0.15, alt: 0.075, amarra: 0.5, chanfro: 0.0012, corJunta: "#d0cfc9" }],
    ["metro-vertical", "Azulejo palito vertical 5x20", G_T, "Azulejo", { tipo: "fiadas", cor: "#d8cdbb", slug: "", rug: 0.2, varia: 0.08, esp: 0.009, junta: 0.002, larg: 0.05, alt: 0.20, amarra: 0, chanfro: 0.0012, corJunta: "#b9b0a1" }],
    ["hexagonal-branco", "Hexagonal branco 17 cm", G_T, "Azulejo", { tipo: "hex", cor: "#eeeeea", slug: "", rug: 0.35, esp: 0.010, junta: 0.003, larg: 0.17, chanfro: 0.0012, corJunta: "#b3b1ab" }],
    ["hexagonal-cimento", "Hexagonal cimento 20 cm", G_T, "Azulejo", { tipo: "hex", slug: "cimento_queimado", rug: 0.75, varia: 0.16, esp: 0.012, junta: 0.003, larg: 0.20, chanfro: 0.0012, corJunta: "#8f8e8a" }],
    ["pastilha-5x5-azul", "Pastilha 5x5 azul", G_T, "Azulejo", { tipo: "fiadas", cor: "#5f93a6", slug: "", rug: 0.18, varia: 0.18, esp: 0.006, junta: 0.003, larg: 0.05, alt: 0.05, amarra: 0, chanfro: 0.001, corJunta: "#d6d8d6" }],
    ["porcelanato-120-marmore", "Porcelanato 60x120 mármore com junta", G_T, "Porcelanato", { tipo: "fiadas", slug: "marmore_branco", cor: "#e6e7ea", rug: 0.18, esp: 0.010, junta: 0.002, larg: 1.20, alt: 0.60, amarra: 0, chanfro: 0.0006, corJunta: "#c4c4c4" }],
    ["porcelanato-60-cimento", "Porcelanato 60x60 cimento com junta", G_T, "Porcelanato", { tipo: "fiadas", slug: "cimento_queimado", cor: "#a3a19c", rug: 0.6, esp: 0.010, junta: 0.002, larg: 0.60, alt: 0.60, amarra: 0, chanfro: 0.0006, corJunta: "#83827e" }],

    /* ---- placas e gesso 3D */
    ["placa-concreto", "Placa de concreto com furos", G_C, "Concreto e cimento", { tipo: "fiadas", slug: "concreto_liso_claro", cor: "#b4b2ac", rug: 0.8, varia: 0.05, esp: 0.025, junta: 0.006, larg: 1.20, alt: 0.60, amarra: 0, chanfro: 0.0015, furosPlaca: 1, corJunta: "#4d4c49" }],
    ["placa-cimenticia", "Placa cimentícia", G_C, "Concreto e cimento", { tipo: "fiadas", slug: "cimento_queimado", cor: "#9b9a95", rug: 0.8, varia: 0.04, esp: 0.010, junta: 0.005, larg: 1.20, alt: 2.40, amarra: 0, chanfro: 0.0008, corJunta: "#4d4c49" }],
    ["gesso-ondas", "Gesso 3D ondas", G_C, "Gesso 3D", { tipo: "relevo", desenho: "ondas", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.03, junta: 0, larg: 0.125, alt: 0.50 }],
    ["gesso-diamante", "Gesso 3D diamante", G_C, "Gesso 3D", { tipo: "relevo", desenho: "diamante", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.035, junta: 0, larg: 0.25, alt: 0.25 }],
    ["gesso-trancado", "Gesso 3D trançado", G_C, "Gesso 3D", { tipo: "relevo", desenho: "trancado", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.035, junta: 0, larg: 0.15, alt: 0.15 }],
    ["gesso-canelado", "Gesso canelado (meia-cana)", G_C, "Gesso 3D", { tipo: "ripado", perfil: "cana", cor: "#f2f1ed", slug: "", rug: 0.8, esp: 0.02, larg: 0.05, junta: 0, sentido: "v", base: 0.004 }],
    ["boiserie", "Boiserie (molduras)", G_C, "Gesso 3D", { tipo: "relevo", desenho: "boiserie", cor: "#efeeea", slug: "", rug: 0.7, esp: 0.02, junta: 0.12, larg: 0.70, alt: 0.90 }],

    /* ---- verde para muro e parede */
    ["jardim-vertical", "Jardim vertical", G_V, "Planta no muro", { tipo: "folhas", planta: "jardim", esp: 0.16, larg: 0.32, rug: 0.75, corJunta: "#23301b" }],
    ["hera", "Hera", G_V, "Planta no muro", { tipo: "folhas", planta: "hera", pal: "folhaescura", esp: 0.09, larg: 0.07, rug: 0.6, corJunta: "#22301a" }],
    ["unha-de-gato", "Unha-de-gato", G_V, "Planta no muro", { tipo: "folhas", planta: "unha", pal: "folha", esp: 0.035, larg: 0.03, rug: 0.7, corJunta: "#2c3d20" }],
    ["primavera", "Primavera (buganvília)", G_V, "Planta no muro", { tipo: "folhas", planta: "primavera", pal: "folha", esp: 0.22, larg: 0.055, rug: 0.7, corJunta: "#263519" }],
    ["cerca-viva", "Cerca viva (buxinho)", G_V, "Planta no muro", { tipo: "folhas", planta: "buxo", pal: "buxo", esp: 0.35, larg: 0.038, rug: 0.75, corJunta: "#22301a" }],
    ["grama-sintetica", "Grama sintética", G_V, "Grama", { tipo: "folhas", planta: "grama", pal: "folha", esp: 0.03, larg: 0.03, rug: 0.85, corJunta: "#3a5524", slugBase: "grama" }]
  ];

  /* ---------------------------------------------------------- material */
  function daBib(slug) { var T = dep("BimTextura", "./bimtextura.js"); return (slug && T && T.BIB && T.BIB[slug]) || null; }
  function mediaLin(slug) { var e = daBib(slug); return e && e.media ? [linC(e.media[0]), linC(e.media[1]), linC(e.media[2])] : [1, 1, 1]; }
  /* a cor de longe do revestimento, em #rrggbb: a média da paleta (ou da foto). É a cor da miniatura, da vista por cor e de quem lê o material pelo nome */
  function hexDe(c) { return "#" + c.map(function (v) { v = lim(v, 0, 1); v = Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  function corMedia(item) {
    var r = item && item.rev ? item.rev : receita(item), l = r.cor ? [r.cor] : (PAL[r.pal] || (r.tipo === "folhas" ? PAL.folhaescura.concat(PAL.folhaclara) : null)), s = [0, 0, 0];
    if (!l) return hexDe(mediaLin(r.slug));
    l.map(lin).forEach(function (c) { s[0] += c[0]; s[1] += c[1]; s[2] += c[2]; }); return hexDe(vezes(s, 1 / l.length));
  }
  /* a cor de cada peça, já dividida pela cor média da foto (o desenho multiplica as duas) */
  function tintaDe(r, sem) {
    var lista = r.cor ? [lin(r.cor)] : (PAL[r.pal] ? PAL[r.pal].map(lin) : null), md = mediaLin(r.slug), va = num(r.varia, lista && lista.length > 1 ? 0.13 : 0.07), fe = lin(r.pal === "ferro" ? "#8d5a38" : (r.pal === "moledo" ? "#a57a45" : "#cf9a68")), nl = lista ? lista.length : 1;
    function brilho(k) { return 1 - va / 2 + va * sorte(sem, k, 3, 4); }
    function sai(c, b) { return [c[0] / md[0] * b, c[1] / md[1] * b, c[2] / md[2] * b]; }
    var t = { de: function (k) { return sai(lista ? lista[Math.floor(sorte(sem, k, 3, 3) * nl)] : md, brilho(k)); }, em: null };
    /* a pedra natural não é de uma cor só: duas da paleta se misturam dentro dela, e algumas têm mancha de ferrugem */
    if (lista && nl > 1 && r.feitio) t.em = function (k, x, y) {
      var a = lista[Math.floor(sorte(sem, k, 3, 3) * nl)], b = lista[Math.floor(sorte(sem, k, 3, 5) * nl)], m = lim(0.5 + 1.1 * ruido(k + 1, x * 6, y * 6), 0, 1), l = brilho(k), q = 0;
      if (r.mancha && sorte(sem, k, 3, 6) < r.mancha) q = Math.min(0.75, Math.max(0, ruido(k + 17, x * 8, y * 8) - 0.12) * 1.7);
      return sai([mix(mix(a[0], b[0], m), fe[0], q), mix(mix(a[1], b[1], m), fe[1], q), mix(mix(a[2], b[2], m), fe[2], q)], l);
    };
    return t;
  }
  /* o pedaço da foto que cada peça usa; na madeira o veio segue o comprimento da peça */
  function uvPeca(r, sem, k, emPe) {
    var e = daBib(r.slug), m = e ? e.m : 1, asp = e ? e.asp : 1, v = VEIO[r.slug], rot = 0;
    if (v) rot = (v === "v") === !!emPe ? 0 : PI / 2;
    else if (r.giro) rot = (sorte(sem, k, 8, 1) - 0.5) * r.giro;
    return uvDe(m, asp, rot, sorte(sem, k, 8, 2), sorte(sem, k, 8, 3));
  }

  /* superfície de um polígono convexo com altura e normal por ponto (onda, meia-cana) */
  function pele(M, p, fw, fn, cor, uv, fk) {
    var ids = [], i, t, n;
    for (i = 0; i < p.length; i++) { t = uv(p[i][0], p[i][1]); n = fn(p[i][0], p[i][1]); ids.push(M.v(p[i][0], p[i][1], fw(p[i][0], p[i][1]), n[0], n[1], n[2], t[0], t[1], cor, fk ? fk(p[i][0], p[i][1]) : 1)); }
    for (i = 1; i + 1 < ids.length; i++) M.tri(ids[0], ids[i], ids[i + 1]);
  }
  /* leque em volta de um ponto de dentro: a face quebrada do filete */
  function leque(M, p, fw, q, hq, cor, uv, kb) {
    var n = p.length, i, j, tq = uv(q[0], q[1]);
    for (i = 0; i < n; i++) {
      j = (i + 1) % n; var a = p[i], b = p[j], wa = fw(a[0], a[1]), wb = fw(b[0], b[1]), e1 = [b[0] - a[0], b[1] - a[1], wb - wa], e2 = [q[0] - a[0], q[1] - a[1], hq - wa];
      var nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nw = e1[0] * e2[1] - e1[1] * e2[0], l = Math.sqrt(nx * nx + ny * ny + nw * nw); if (l < 1e-12) continue;
      nx /= l; ny /= l; nw /= l; var ta = uv(a[0], a[1]), tb = uv(b[0], b[1]);
      M.tri(M.v(a[0], a[1], wa, nx, ny, nw, ta[0], ta[1], cor, kb), M.v(b[0], b[1], wb, nx, ny, nw, tb[0], tb[1], cor, kb), M.v(q[0], q[1], hq, nx, ny, nw, tq[0], tq[1], cor, 1));
    }
  }
  function ret(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function nInfo(S, porM2) { return S.R.area * porM2; }

  /* --------------------------------------------------------- GERADORES
   * S = { R, r (a receita), sem, T (tinta), cont, pecas, m(papel, slug) } */
  var GER = {};
  function opPedra(S) {
    var r = S.r, e = daBib(r.slug), F = FEITIO[r.feitio] || FEITIO.bruta, passo = F.passo, tri;
    /* pedra miúda (portuguesa, seixo) com malha proporcional ao tamanho dela; área grande com malha mais larga (TETO) */
    var lado = Math.min(num(r.larg, 0.25), num(r.alt, num(r.larg, 0.25) * 2.5)); if (r.tipo !== "bruta") passo = Math.min(passo, Math.max(0.02, lado * (F.domo ? 0.5 : (lado < 0.08 ? 0.45 : 0.34))));
    tri = S.R.area * (4.4 / (passo * passo) + 14 / (lado * passo) * (r.tipo === "bruta" ? 0.4 : 0.35)); if (tri > TETO) passo *= Math.sqrt(tri / TETO);
    return { F: F, o: { junta: r.junta, esp: r.esp, passo: passo, m: e ? e.m : 1, asp: e ? e.asp : 1, giro: F.domo ? 6.2 : 2.4, cor: null, corEm: S.T.em, amin: Math.min(0.0007, lado * lado * 0.12) } };
  }
  function poePedras(S, cels) {
    var P = opPedra(S), M = S.m("peca", S.r.slug);
    /* ⚠ calçada inteira de pedra portuguesa ou muro comprido de pedrinha: são milhares de peças e cada uma modelada custa ~30
       triângulos. Acima do teto a pedra perde detalhe em dois degraus (primeiro só o chanfro, depois a lasca plana com a inclinação
       dela sobre a massa): de longe é a mesma parede, e o projeto não trava. */
    if (cels.length * 30 > TETO * 1.35) {
      var media = !P.F.domo && cels.length * 22 <= TETO * 1.7, ld = Math.min(S.r.larg, S.r.alt), cd = media ? Math.min(0.012, ld * 0.13) : 0, chh = media ? S.r.esp * 0.38 : 0;
      cels.forEach(function (q) {
        var e = encolher(q.p, S.r.junta / 2); if (!e) return; if (P.F.arred) e = arredondar(e, P.F.arred, 1);
        var k = q.k * 31 + S.sem % 9973, w = S.r.esp * mix(0.86, 1, sorte(k, 1, 0, 2)), gx = (sorte(k, 2, 0, 3) - 0.5) * 0.16, gy = (sorte(k, 3, 0, 4) - 0.5) * 0.16, c = centro(e), cor = S.T.de(q.k), uv = uvDe(P.o.m, P.o.asp, 0, sorte(k, 6, 5, 1), sorte(k, 7, 5, 1)), pc = recortar(e, S.R);
        if (pc.length) S.pecas++;
        if (media) { pc.forEach(function (z) { S.cont.push(z); placa(M, S.R, z, 0, w, cd, chh, cor, uv, { gx: gx * 0.7, gy: gy * 0.7, kt: 0.7, kb: 0.25, kc: 0.85 }); }); return; }
        pc.forEach(function (z) { S.cont.push(z); function fw(X, Y) { return w + gx * (X - c[0]) + gy * (Y - c[1]); } face(M, z, fw, gx, gy, cor, uv, 1); z.forEach(function (a, i) { var b = z[(i + 1) % z.length]; if (naBorda(S.R, a, b)) lateral(M, a, b, fw(a[0], a[1]), fw(b[0], b[1]), 0, cor, uv, 0.9, 0.8); }); });
      });
      return;
    }
    cels.forEach(function (q) {
      P.o.cor = S.T.de(q.k); var n = pedra(M, S.R, q.p, q.k * 31 + S.sem % 9973, P.F, P.o);
      if (n) { S.pecas++; var e = encolher(q.p, S.r.junta / 2); if (e) { if (P.F.arred) e = arredondar(e, P.F.arred, 1); recortar(e, S.R).forEach(function (z) { S.cont.push(z); }); } }
    });
  }
  function junta(S, prof, k) { fundo(S.m("fundo", S.r.slugBase || ""), S.R, prof, lin(S.r.corJunta || "#8b877e"), uvDe(1, 1, 0, 0, 0), { k: k == null ? 0.55 : k }); }

  GER.bruta = function (S) { poePedras(S, partBruta(S.R, S.sem, S.r.larg)); junta(S, S.r.esp * 0.3, 0.5); };
  GER.poligonal = function (S) {
    var n = (S.R.u1 - S.R.u0) * (S.R.y1 - S.R.y0) / (S.r.larg * S.r.alt), mx = FEITIO[S.r.feitio] && FEITIO[S.r.feitio].domo ? 9000 : 18000, esc = n > mx ? Math.sqrt(n / mx) : 1;
    poePedras(S, partPoligonal(S.R, S.sem, S.r.larg * esc, S.r.alt * esc, S.r.irreg)); junta(S, S.r.esp * (FEITIO[S.r.feitio] && FEITIO[S.r.feitio].domo ? 0.24 : 0.32), 0.6);
  };

  GER.fiadas = function (S) {
    var r = S.r, R = S.R, a = r.larg, b = r.alt, j = r.junta, px = a + j, py = b + j, am = num(r.amarra, 0), L = R.u1 - R.u0, H = R.y1 - R.y0, li, co, k;
    var n = R.area / (px * py), mini = n * 18 > TETO ? (n * 10 > TETO ? 2 : 1) : 0, cels = [], F = !!r.feitio, M = S.m("peca", r.slug), cd = mini ? 0 : num(r.chanfro, 0), ch = num(r.chanfroH, cd * 0.8), so = num(r.solto, 0) * 0.001;
    if (n > 60000) { var esc = Math.sqrt(n / 60000); a *= esc; b *= esc; px = a + j; py = b + j; }
    for (li = 0; li * py < H - 1e-6; li++) {
      var des = ((li * am) % 1) * px;
      for (co = 0; co * px - des < L - 1e-6; co++) {
        var x = R.u0 + co * px - des, y = R.y0 + li * py; k = li * 4099 + co * 131 + 17;
        if (F) { cels.push({ p: ret(x - j / 2, y - j / 2, x + a + j / 2, y + b + j / 2), k: k }); continue; }
        var p = so ? [[x + so * sorte(k, 1, 1, 1), y + so * sorte(k, 1, 1, 2)], [x + a - so * sorte(k, 1, 1, 3), y + so * sorte(k, 1, 1, 4)], [x + a - so * sorte(k, 1, 1, 5), y + b - so * sorte(k, 1, 1, 6)], [x + so * sorte(k, 1, 1, 7), y + b - so * sorte(k, 1, 1, 8)]] : ret(x, y, x + a, y + b);
        var q = recortar(p, R); if (!q.length) continue;
        S.pecas++;
        var cor = S.T.de(k), uv = uvPeca(r, S.sem, k, b > a), w1 = r.esp - so * 0.8 * sorte(k, 2, 1, 1), gx = so ? (sorte(k, 2, 1, 2) - 0.5) * so * 1.6 / a : 0, gy = so ? (sorte(k, 2, 1, 3) - 0.5) * so * 1.2 / b : 0;
        q.forEach(function (z) {
          S.cont.push(z);
          placa(M, R, z, 0, w1, cd, ch, cor, uv, { gx: gx, gy: gy, kt: 0.8, kb: 0.5, lado: mini === 2 ? function (s, t) { return naBorda(R, s, t); } : null });
          if (r.furosPlaca) [[0.16, 0.2], [0.84, 0.2], [0.16, 0.8], [0.84, 0.8]].forEach(function (f) { var fx = x + a * f[0], fy = y + b * f[1]; if (dentro(z, fx, fy) && distBorda(z, fx, fy) > 0.02) disco(M, fx, fy, w1, 0.013, vezes(cor, 0.28)); });
        });
      }
    }
    if (F) poePedras(S, cels);
    /* ⚠ a junta fica abaixo da pior quina do tijolo solto (folga + inclinação): senão a argamassa cobria um pedaço dele e o tijolo parecia quebrado na diagonal */
    junta(S, F ? r.esp * 0.45 : Math.max(0.001, r.esp - Math.max(0.0015, Math.min(0.006, j * 0.4)) - so * 1.6), 0.92);
  };
  /* o furo da fôrma na placa de concreto: um disco escuro com o aro */
  function disco(M, x, y, w, raio, cor) { var n = 12, i, c = M.v(x, y, w + 0.0006, 0, 0, 1, 0, 0, cor, 1), a = []; for (i = 0; i < n; i++) a.push(M.v(x + raio * Math.cos(2 * PI * i / n), y + raio * Math.sin(2 * PI * i / n), w + 0.0006, 0, 0, 1, 0, 0, cor, 1.6)); for (i = 0; i < n; i++) M.tri(c, a[i], a[(i + 1) % n]); }

  GER.hex = function (S) {
    var r = S.r, R = S.R, w = r.larg + r.junta, raio = r.larg / Math.sqrt(3), py = w * Math.sqrt(3) / 2, li, co, M = S.m("peca", r.slug), n = R.area / (w * py), cd = n * 26 > TETO ? 0 : num(r.chanfro, 0);
    for (li = 0; li * py < R.y1 - R.y0 + raio; li++) for (co = 0; co * w < R.u1 - R.u0 + w; co++) {
      var x = R.u0 + co * w - (li & 1 ? w / 2 : 0), y = R.y0 + li * py, p = [], i, k = li * 4099 + co * 131 + 17;
      for (i = 0; i < 6; i++) p.push([x + raio * Math.cos(PI / 6 + i * PI / 3), y + raio * Math.sin(PI / 6 + i * PI / 3)]);
      var q = recortar(p, R); if (!q.length) continue;
      S.pecas++; var cor = S.T.de(k), uv = uvPeca(r, S.sem, k, false);
      q.forEach(function (z) { S.cont.push(z); placa(M, R, z, 0, r.esp, cd, cd * 0.8, cor, uv, { kt: 0.8, kb: 0.5 }); });
    }
    junta(S, Math.max(0.001, r.esp - Math.max(0.0015, r.junta * 0.5)), 0.92);
  };

  /* canjiquinha: tiras de pedra de altura, comprimento e ressalto sorteados, sem junta à vista */
  GER.filete = function (S) {
    var r = S.r, R = S.R, a = r.larg, b = r.alt, n = R.area / (a * b), li = 0, y = R.y0, M = S.m("peca", r.slug), e = daBib(r.slug), m = e ? e.m : 1;
    if (n * 13 > TETO) { var esc = Math.min(1.7, Math.sqrt(n * 13 / TETO)); a *= esc; b *= esc; }
    while (y < R.y1 - 1e-4 && li < 4000) {
      var h = mix(b * 0.6, b * 1.5, sorte(S.sem, li, 1, 61)); if (R.y1 - y - h < b * 0.45) h = R.y1 - y;
      var x = R.u0 - a * 0.9 * sorte(S.sem, li, 2, 61), co = 0;
      while (x < R.u1 - 1e-4) {
        var c = a * mix(0.35, 1.7, sorte(S.sem, li, co, 62)), k0 = li * 4099 + co * 131 + 17, duas = h > b * 1.02 && sorte(S.sem, li, co, 63) < 0.34, f = mix(0.38, 0.62, sorte(S.sem, li, co, 64));
        (duas ? [[y, y + h * f], [y + h * f, y + h]] : [[y, y + h]]).forEach(function (v, iv) {
          var k = k0 + iv * 7, fol = 0.0007, q = recortar(ret(x + fol, v[0] + fol, x + c - fol, v[1] - fol), R); if (!q.length) return;
          S.pecas++;
          var ek = r.esp * mix(0.42, 1, sorte(k, 1, 7, 1)), hh = v[1] - v[0], gx = (sorte(k, 1, 7, 2) - 0.5) * 0.012 / c, gy = (sorte(k, 1, 7, 3) - 0.5) * 0.14, mx = x + c / 2, my = (v[0] + v[1]) / 2, cor = S.T.de(k), uv = uvDe(m, 1, sorte(k, 1, 7, 9) < 0.5 ? 0 : PI, sorte(k, 1, 7, 4), sorte(k, 1, 7, 5));
          function fw(X, Y) { return Math.max(0.006, ek + gx * (X - mx) + gy * (Y - my)); }
          q.forEach(function (z) {
            S.cont.push(z); var c0 = centro(z), bb = caixa(z), qx = c0[0] + (sorte(k, 1, 7, 6) - 0.5) * 0.5 * (bb[2] - bb[0]), qy = c0[1] + (sorte(k, 1, 7, 7) - 0.5) * 0.4 * (bb[3] - bb[1]);
            leque(M, z, fw, [qx, qy], fw(qx, qy) + mix(0.0005, 0.0035, sorte(k, 1, 7, 8)), cor, uv, 0.86);
            z.forEach(function (s, i) { var t = z[(i + 1) % z.length]; lateral(M, s, t, fw(s[0], s[1]), fw(t[0], t[1]), 0, cor, uv, 0.72, 0.2); });
          });
        });
        x += c; co++;
      }
      y += h; li++;
    }
    junta(S, 0.004, 0.6);
  };

  /* ------------------------------------------------------------ madeira */
  GER.ripado = function (S) {
    var r = S.r, R = S.R, v = r.sentido !== "h", ini = v ? R.u0 : R.y0, L = v ? R.u1 - R.u0 : R.y1 - R.y0, a = r.larg, j = r.junta, passo = a + j, base = Math.min(num(r.base, 0.006), r.esp * 0.7), M = S.m("peca", r.slug), i, s, cana = r.perfil === "cana";
    var n = j > 0 ? Math.max(1, Math.floor((L + j + 1e-6) / passo)) : Math.max(1, Math.ceil(L / passo - 1e-6)), x0 = ini + (L - (n * passo - j)) / 2;   /* a sobra fica dividida nas duas pontas */
    if (r.corJunta) junta(S, base, 0.95);
    else fundo(M, R, base, S.T.de(1), uvPeca(r, S.sem, 1, v), { k: 0.5, kt: 0.8, kb: 0.7 });
    for (i = 0; i < n; i++) {
      var x = x0 + i * passo, k = i * 131 + 17, cor = S.T.de(k), uv = uvPeca(r, S.sem, k, v), q;
      S.pecas++;
      if (!cana) {
        q = recortar(v ? ret(x, R.y0 - 1, x + a, R.y1 + 1) : ret(R.u0 - 1, x, R.u1 + 1, x + a), R);
        q.forEach(function (z) { S.cont.push(z); placa(M, R, z, base - 0.0005, r.esp, Math.min(0.0018, a * 0.1), Math.min(0.0018, r.esp * 0.1), cor, uv, { kt: 0.86, kb: 0.4 }); });
        continue;
      }
      recortar(v ? ret(x, R.y0 - 1, x + a, R.y1 + 1) : ret(R.u0 - 1, x, R.u1 + 1, x + a), R).forEach(function (z) { S.cont.push(z); });
      var N = 8;
      for (s = 0; s < N; s++) {
        var t0 = PI * s / N, t1 = PI * (s + 1) / N, xa = x + a * (1 - Math.cos(t0)) / 2, xb = x + a * (1 - Math.cos(t1)) / 2, wa = base + (r.esp - base) * Math.sin(t0), wb = base + (r.esp - base) * Math.sin(t1);
        q = recortar(v ? ret(xa, R.y0 - 1, xb, R.y1 + 1) : ret(R.u0 - 1, xa, R.u1 + 1, xb), R);
        (function (xa, xb, wa, wb, xc, uv, cor) {
          function fw(X, Y) { return wa + ((v ? X : Y) - xa) / (xb - xa) * (wb - wa); }
          function fn(X, Y) { var d = lim(((v ? X : Y) - xc) / (a / 2), -1, 1), e = Math.sqrt(1 - d * d), nx = d / (a / 2), nw = e / (r.esp - base), l = Math.sqrt(nx * nx + nw * nw) || 1; return v ? [nx / l, 0, nw / l] : [0, nx / l, nw / l]; }
          q.forEach(function (z) {
            pele(M, z, fw, fn, cor, uv, function (X, Y) { return mix(0.55, 1, degrau(0, 0.5, (fw(X, Y) - base) / (r.esp - base))); });
            z.forEach(function (b0, iz) { var b1 = z[(iz + 1) % z.length]; if (naBorda(R, b0, b1)) lateral(M, b0, b1, fw(b0[0], b0[1]), fw(b1[0], b1[1]), 0, cor, uv, 0.9, 0.7); });
          });
        })(xa, xb, wa, wb, x + a / 2, uv, cor);
      }
    }
  };
  /* tábuas lado a lado: lambri (chanfro em V), painel (friso) e deck (vão entre as réguas e emendas desencontradas) */
  GER.tabuas = function (S) {
    var r = S.r, R = S.R, v = r.sentido !== "h", ini = v ? R.u0 : R.y0, L = v ? R.u1 - R.u0 : R.y1 - R.y0, a = r.larg, passo = a + r.junta, M = S.m("peca", r.slug), i, comp = num(r.comp, 0), c0 = v ? R.y0 : R.u0, c1 = v ? R.y1 : R.u1;
    for (i = 0; i * passo < L - 1e-6; i++) {
      var x = ini + i * passo, tr = [[c0 - 1, c1 + 1]];
      if (comp > 0 && c1 - c0 > comp * 1.05) { tr = []; var z0 = c0 - comp * mix(0.1, 0.9, sorte(S.sem, i, 4, 65)); while (z0 < c1) { tr.push([z0, z0 + comp - 0.002]); z0 += comp; } }
      tr.forEach(function (t, it) {
        var k = i * 131 + it * 7 + 17, q = recortar(v ? ret(x, t[0], x + a, t[1]) : ret(t[0], x, t[1], x + a), R); if (!q.length) return;
        S.pecas++; var cor = S.T.de(k), uv = uvPeca(r, S.sem, k, v);
        q.forEach(function (z) { S.cont.push(z); placa(M, R, z, 0, r.esp, num(r.chanfro, 0), num(r.chanfro, 0) * 0.9, cor, uv, { kt: 0.75, kb: 0.3, kc: 0.8 }); });
      });
    }
    if (r.junta > 0) junta(S, num(r.base, Math.max(0.002, r.esp - 0.006)), 0.8);
  };
  /* tábua sobreposta: cada régua sai na base e entra no topo, com a sombra da de cima */
  GER.siding = function (S) {
    var r = S.r, R = S.R, a = r.larg, H = R.y1 - R.y0, M = S.m("peca", r.slug), i, comp = 3;
    for (i = 0; i * a < H - 1e-6; i++) (function (y, i) {
      var x = R.u0 - comp * mix(0.05, 0.95, sorte(S.sem, i, 5, 66)), it = 0, g = -r.esp * 0.62 / a;
      function fw(X, Y) { return r.esp + g * (Y - y); }
      while (x < R.u1) {
        var k = i * 131 + it * 7 + 17, cor = S.T.de(k), uv = uvPeca(r, S.sem, k, false);
        recortar(ret(x, y, x + comp - 0.0015, y + a), R).forEach(function (z) {
          S.cont.push(z); S.pecas++;
          face(M, z, fw, 0, g, cor, uv, 1);
          z.forEach(function (b0, iz) { var b1 = z[(iz + 1) % z.length], bx = naBorda(R, b0, b1), baixo = Math.abs(b0[1] - y) < 1e-6 && Math.abs(b1[1] - y) < 1e-6; if (bx || baixo) lateral(M, b0, b1, fw(b0[0], b0[1]), fw(b1[0], b1[1]), 0, cor, uv, baixo ? 0.55 : 0.85, baixo ? 0.3 : 0.7); });
        });
        x += comp; it++;
      }
    })(R.y0 + i * a, i);
  };

  /* ------------------------------------------------------ película lisa
   * A tinta, o azulejo ou a textura que a pessoa DELIMITOU (arco, curva, altura): uma lâmina fina no contorno exato, com a foto em metros. Quem dá a
   * cor e o brilho é o catálogo do Pintar (js/bimacabvis.js), por isso a cor do vértice é branca. */
  GER.pele = function (S) { fundo(S.m("peca", ""), S.R, S.r.esp, [1, 1, 1], function (x, y) { return [x, y]; }, { k: 1, kt: 1, kb: 1 }); S.pecas = 1; };

  /* ------------------------------------------------------ relevo (gesso) */
  GER.relevo = function (S) {
    var r = S.r, R = S.R, M = S.m("peca", r.slug), cor = S.T.de(1), uv = uvPeca(r, S.sem, 1, false), a = r.larg, b = r.alt, e = r.esp, i, j;
    cor = vezes(cor, 1 / (1 - 0.035 + 0.07 * sorte(S.sem, 1, 3, 4)));   /* o gesso é de uma cor só */
    function tri3(A, B, C) {   /* triângulo no espaço (u, y, w), recortado pela região */
      var nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(nw) < 1e-12) return;
      var gx = -nx / nw, gy = -ny / nw; function fw(X, Y) { return A[2] + gx * (X - A[0]) + gy * (Y - A[1]); }
      recortar(nw > 0 ? [[A[0], A[1]], [B[0], B[1]], [C[0], C[1]]] : [[A[0], A[1]], [C[0], C[1]], [B[0], B[1]]], R).forEach(function (z) { face(M, z, fw, gx, gy, cor, uv, 1); z.forEach(function (s, iz) { var t = z[(iz + 1) % z.length]; if (naBorda(R, s, t)) lateral(M, s, t, fw(s[0], s[1]), fw(t[0], t[1]), 0, cor, uv, 0.95, 0.85); }); });
    }
    if (r.desenho === "ondas") {
      var nx = Math.ceil((R.u1 - R.u0) / a * 10), ny = Math.max(1, Math.ceil((R.y1 - R.y0) / b * 8)), tot = nx * ny * 2; if (tot > TETO) { ny = Math.max(1, Math.floor(ny * TETO / tot)); }
      var dx = (R.u1 - R.u0) / nx, dy = (R.y1 - R.y0) / ny, onda = function (X, Y) { return e * (0.3 + 0.35 * (1 + Math.cos(2 * PI * ((X - R.u0) / a + 0.32 * Math.sin(2 * PI * (Y - R.y0) / b))))); };
      var no = function (X, Y) { var gx = (onda(X + 1e-4, Y) - onda(X - 1e-4, Y)) / 2e-4, gy = (onda(X, Y + 1e-4) - onda(X, Y - 1e-4)) / 2e-4, l = Math.sqrt(gx * gx + gy * gy + 1); return [-gx / l, -gy / l, 1 / l]; };
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) recortar(ret(R.u0 + i * dx, R.y0 + j * dy, R.u0 + (i + 1) * dx, R.y0 + (j + 1) * dy), R).forEach(function (z) {
        pele(M, z, onda, no, cor, uv, function (X, Y) { return mix(0.86, 1, onda(X, Y) / e); });
        z.forEach(function (s, iz) { var t = z[(iz + 1) % z.length]; if (naBorda(R, s, t)) lateral(M, s, t, onda(s[0], s[1]), onda(t[0], t[1]), 0, cor, uv, 0.95, 0.85); });
      });
      for (i = 0; i * a < R.u1 - R.u0; i++) recortar(ret(R.u0 + i * a, R.y0 - 1, R.u0 + (i + 1) * a, R.y1 + 1), R).forEach(function (z) { S.cont.push(z); });
      S.pecas = Math.ceil(R.area / 0.25); return;
    }
    if (r.desenho === "boiserie") { boiserie(S, M, cor, uv); return; }
    for (i = 0; i * a < R.u1 - R.u0 - 1e-6; i++) for (j = 0; j * b < R.y1 - R.y0 - 1e-6; j++) {
      var x = R.u0 + i * a, y = R.y0 + j * b, w0 = e * 0.25, z0;
      z0 = recortar(ret(x, y, x + a, y + b), R); if (!z0.length) continue;
      S.pecas++; z0.forEach(function (z) { S.cont.push(z); });
      if (r.desenho === "trancado") {   /* cada quadro inclina para um lado, alternando: a trama */
        var gX = (i + j) & 1 ? (e - w0) / a : 0, gY = (i + j) & 1 ? 0 : (w0 - e) / b, wI = (i + j) & 1 ? w0 : e;
        (function (x, y, gX, gY, wI) { function fT(X, Y) { return wI + gX * (X - x) + gY * (Y - y); } z0.forEach(function (z) { face(M, z, fT, gX, gY, cor, uv, 1); z.forEach(function (s0, iz) { var s1 = z[(iz + 1) % z.length]; lateral(M, s0, s1, fT(s0[0], s0[1]), fT(s1[0], s1[1]), 0, cor, uv, 0.8, 0.55); }); }); })(x, y, gX, gY, wI);
      } else {   /* diamante: o bico sai do centro de cada quadro, em losangos alternados */
        var ap = [x + a / 2, y + b / 2, e], P0 = [x, y, w0], P1 = [x + a, y, w0], P2 = [x + a, y + b, w0], P3 = [x, y + b, w0];
        tri3(P0, P1, ap); tri3(P1, P2, ap); tri3(P2, P3, ap); tri3(P3, P0, ap);
      }
    }
  };
  /* molduras: quadros repartidos na largura, rodameio e quadros de cima; o quadro que pegaria a janela encolhe para o lado livre */
  function boiserie(S, M, cor, uv) {
    var r = S.r, R = S.R, vao = Math.max(0.04, r.junta || 0.12), L = R.u1 - R.u0, H = R.y1 - R.y0, n = Math.max(1, Math.round((L - vao) / (r.larg + vao))), lw = (L - (n + 1) * vao) / n, meio = r.alt, faixas = H > meio + 0.6 ? [[R.y0 + vao, R.y0 + meio - vao * 0.6], [R.y0 + meio + vao * 0.6, R.y1 - vao]] : [[R.y0 + vao, R.y1 - vao]], perfil = [[0, 0.1], [0.008, 1], [0.020, 0.72], [0.030, 0.1]], base = 0.003;
    fundo(M, R, base, cor, uv, { k: 1, kt: 0.95, kb: 0.9 });
    function trapezio(p, q, u, v, wa, wb) {   /* faixa da moldura em meia-esquadria: p→q por fora (altura wa), u→v por dentro (altura wb) */
      var z0 = [p, q, v, u], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l, d = (u[0] - p[0]) * nx + (u[1] - p[1]) * ny, g = (wb - wa) / d;
      recortar(z0, R).forEach(function (z) { face(M, z, function (X, Y) { return wa + g * ((X - p[0]) * nx + (Y - p[1]) * ny); }, g * nx, g * ny, cor, uv, 1); });
    }
    function quadro(x0, y0, x1, y1) {
      if (x1 - x0 < 0.16 || y1 - y0 < 0.16) return;
      var i, k; S.pecas++;
      for (i = 0; i + 1 < perfil.length; i++) {
        var a = perfil[i], b = perfil[i + 1], A = ret(x0 + a[0], y0 + a[0], x1 - a[0], y1 - a[0]), B = ret(x0 + b[0], y0 + b[0], x1 - b[0], y1 - b[0]);
        for (k = 0; k < 4; k++) trapezio(A[k], A[(k + 1) % 4], B[k], B[(k + 1) % 4], base + (r.esp - base) * a[1], base + (r.esp - base) * b[1]);
      }
      S.cont.push(ret(x0, y0, x1, y1)); S.cont.push(ret(x0 + 0.03, y0 + 0.03, x1 - 0.03, y1 - 0.03));
    }
    var i;
    for (i = 0; i < n; i++) faixas.forEach(function (f) {
      var q = [R.u0 + vao + i * (lw + vao), f[0], 0, f[1]], ok = true; q[2] = q[0] + lw;
      R.furos.forEach(function (h) {
        var g = h.bb, m = vao * 0.6; if (!ok || q[2] <= g[0] - m || q[0] >= g[2] + m || q[3] <= g[1] - m || q[1] >= g[3] + m) return;
        var op = [[q[0], q[1], g[0] - m, q[3]], [g[2] + m, q[1], q[2], q[3]], [q[0], q[1], q[2], g[1] - m], [q[0], g[3] + m, q[2], q[3]]], mel = null, ma = 0;
        op.forEach(function (o) { var w = o[2] - o[0], hh = o[3] - o[1], ar = w > 0.16 && hh > 0.16 ? w * hh : 0; if (ar > ma) { ma = ar; mel = o; } });
        if (mel) q = mel; else ok = false;
      });
      if (ok) quadro(q[0], q[1], q[2], q[3]);
    });
    if (faixas.length > 1) {   /* o rodameio */
      var y = R.y0 + meio, h2 = 0.035;
      recortar(ret(R.u0 - 1, y - h2, R.u1 + 1, y + h2), R).forEach(function (z) { S.cont.push(z); placa(M, R, z, 0, r.esp * 1.15, 0.008, 0.008, cor, uv, { kt: 0.9, kb: 0.8 }); });
    }
  }

  /* ------------------------------------------------------------- plantas
   * Cada folha é uma peça de 2 a 4 triângulos sobre uma base escura; a densidade cai e a folha cresce quando a área passa do teto. */
  var FORMA = {   /* pontos [lado, ao longo, dobra] em frações da largura e do comprimento */
    oval: { p: [[0, 0, 0], [0.5, 0.42, -1], [0, 1, 0], [-0.5, 0.42, -1]], t: [[0, 1, 2], [0, 2, 3]] },
    hera: { p: [[-0.22, 0.18, 0], [0.22, 0.18, 0], [0, 1, 0], [0, 0, 0], [0.56, 0.30, -1], [0.10, 0.58, 0], [-0.10, 0.58, 0], [-0.56, 0.30, -1]], t: [[0, 1, 2], [3, 4, 5], [3, 6, 7]] },
    coracao: { p: [[0, 0.10, 0], [0.40, 0, -0.6], [0.50, 0.34, -1], [0, 1, 0], [-0.50, 0.34, -1], [-0.40, 0, -0.6]], t: [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]] },
    tira: { p: [[-0.5, 0, 0], [0.5, 0, 0], [0.42, 0.5, 0], [-0.42, 0.5, 0], [0, 1, 0]], t: [[0, 1, 2], [0, 2, 3], [3, 2, 4]] },
    lamina: { p: [[-0.5, 0, 0], [0.5, 0, 0], [0, 1, 0]], t: [[0, 1, 2]] }
  };
  function folha(M, b, d, lado, comp, larg, forma, cor, k0, k1, queda) {
    var F = FORMA[forma], n = [lado[1] * d[2] - lado[2] * d[1], lado[2] * d[0] - lado[0] * d[2], lado[0] * d[1] - lado[1] * d[0]], P = [], i, j; if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
    for (i = 0; i < F.p.length; i++) { var q = F.p[i], t = q[1] * comp, s = q[0] * larg, h = q[2] * larg * 0.16; P.push([b[0] + d[0] * t + lado[0] * s + n[0] * h, b[1] + d[1] * t + lado[1] * s + n[1] * h - (queda || 0) * q[1] * q[1] * comp, Math.max(0.002, b[2] + d[2] * t + lado[2] * s + n[2] * h - (queda || 0) * 0.25 * q[1] * q[1] * comp), mix(k0, k1, q[1])]); }
    for (i = 0; i < F.t.length; i++) {
      var A = P[F.t[i][0]], B = P[F.t[i][1]], C = P[F.t[i][2]], nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]), l = Math.sqrt(nx * nx + ny * ny + nw * nw); if (l < 1e-14) continue;
      if (nw < 0) { j = B; B = C; C = j; nx = -nx; ny = -ny; nw = -nw; }
      /* a normal puxa um pouco para fora do muro: a folhagem recebe a luz como um volume, não como papel picado */
      nx = nx / l * 0.6; ny = ny / l * 0.6 + 0.14; nw = nw / l * 0.6 + 0.4; l = Math.sqrt(nx * nx + ny * ny + nw * nw) || 1;
      M.tri(M.v(A[0], A[1], A[2], nx / l, ny / l, nw / l, 0, 0, cor, A[3]), M.v(B[0], B[1], B[2], nx / l, ny / l, nw / l, 0, 0, cor, B[3]), M.v(C[0], C[1], C[2], nx / l, ny / l, nw / l, 0, 0, cor, C[3]));
    }
  }
  /* d = densidade (folhas/m²), c = comprimento [min, max], l = largura em fração do comprimento, ab = quanto abre para fora, q = queda, tri = triângulos */
  var ESPECIE = {
    samambaia: { d: 300, f: "tira", c: [0.18, 0.30], l: 0.15, pal: "folhaclara", ab: 0.75, q: 0.75, tri: 3 },
    jiboia: { d: 380, f: "coracao", c: [0.08, 0.13], l: 0.85, pal: "folhaclara", ab: 0.45, q: 0, tri: 4 },
    clorofito: { d: 520, f: "tira", c: [0.16, 0.26], l: 0.085, pal: "folhaclara", ab: 0.8, q: 0.8, tri: 3 },
    peperomia: { d: 560, f: "coracao", c: [0.045, 0.065], l: 0.95, pal: "folhaescura", ab: 0.5, q: 0, tri: 4 },
    lambari: { d: 480, f: "oval", c: [0.06, 0.095], l: 0.42, pal: "roxa", ab: 0.5, q: 0.1, tri: 2 },
    lirio: { d: 210, f: "coracao", c: [0.13, 0.20], l: 0.5, pal: "folhaescura", ab: 0.6, q: 0.25, tri: 4, flor: "#eceae2", pf: 0.10 },
    hera: { d: 430, f: "hera", c: [0.055, 0.085], l: 1.05, pal: "folhaescura", ab: 0.35, q: 0, tri: 3 }
  };
  PAL.roxa = ["#6d3f6b", "#7f4a78", "#57315a", "#8a5a83"];
  GER.folhas = function (S) {
    var r = S.r, R = S.R, sem = S.sem, M = S.m("folha", ""), e = r.esp, pl = r.planta, i, j, deitado = !!S.op.deitado, base = Math.min(0.012, e * 0.4), corB = lin(r.corJunta || "#22301a");
    function pal(nome) { return (r.cor && nome !== "primavera" && nome !== "roxa" ? [lin(r.cor), vezes(lin(r.cor), 0.82), vezes(lin(r.cor), 1.15)] : PAL[nome].map(lin)); }
    function sorteia(l, k, c) { return l[Math.floor(sorte(k, 21, c || 0, 5) * l.length)]; }
    /* n folhas por m² na malha tremida; devolve a escala da folha quando o teto corta */
    function espalha(dens, tri, fn, area) {
      var tot = (area || R.area) * dens * tri, cap = TETO, f = tot > cap ? tot / cap : 1, sp = Math.sqrt(f / dens), esc = Math.min(2.2, Math.sqrt(f)), nx = Math.ceil((R.u1 - R.u0) / sp), ny = Math.ceil((R.y1 - R.y0) / sp), a, b;
      for (b = 0; b < ny; b++) for (a = 0; a < nx; a++) { var x = R.u0 + (a + sorte(sem, a, b, 71)) * sp, y = R.y0 + (b + sorte(sem, a, b, 72)) * sp; if (pontoNaRegiao(R, x, y)) { fn(x, y, (a * 7919 + b * 104729 + sem) | 0, esc); S.pecas++; } }
    }
    /* a direção da folha: ang no plano da parede (−90° = para baixo), ab = quanto sai da parede */
    function dir(ang, ab) { var c = Math.sqrt(1 - ab * ab); return [Math.cos(ang) * c, Math.sin(ang) * c, ab]; }
    function ladoDe(d, k) { var s = [-d[1], d[0], 0], l = Math.sqrt(s[0] * s[0] + s[1] * s[1]) || 1, g = (sorte(k, 22, 0, 1) - 0.5) * 0.9; s = [s[0] / l, s[1] / l, g]; l = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]); return [s[0] / l, s[1] / l, s[2] / l]; }
    /* a folha não atravessa a janela nem o piso: encolhe, e se nem assim couber não nasce */
    function cabe(x, y, d, c) { var t; for (t = 0; t < 3; t++) { var X = x + d[0] * c, Y = y + d[1] * c, i2, bate = Y < R.y0 - 0.01; for (i2 = 0; i2 < R.furos.length && !bate; i2++) if (X > R.furos[i2].bb[0] && X < R.furos[i2].bb[2] && Y > R.furos[i2].bb[1] && Y < R.furos[i2].bb[3]) bate = true; if (!bate) return c; c *= 0.6; } return 0; }

    if (pl === "grama") {
      fundo(S.m("fundo", "grama"), R, base, vezes([1, 1, 1], 0.62), uvDe(2, 1, 0, 0, 0), { k: 1 });
      var Pg = pal("folha").concat(pal("folhaclara"));
      espalha(1500, 1, function (x, y, k, esc) { var d = dir(2 * PI * sorte(k, 1, 0, 1), mix(0.62, 0.97, sorte(k, 1, 0, 2))), s = [Math.cos(k), Math.sin(k), 0]; folha(M, [x, y, base * 0.6], d, s, (e - base * 0.6) * mix(0.75, 1.1, sorte(k, 1, 0, 3)) * Math.min(1.3, esc), 0.011 * esc, "lamina", sorteia(Pg, k), 0.5, 1.12, deitado ? 0 : 0.18); });
      semiContorno(S, 0.5); return;
    }
    if (pl === "buxo") {   /* cerca viva: o bloco cheio, com folha miúda na frente, em cima e nas pontas */
      var Px = pal("buxo"), wb = e * 0.86;
      fundo(S.m("fundo", "grama"), R, wb, vezes([1, 1, 1], 0.4), uvDe(1.3, 1, 0, 0, 0), { k: 1, kt: 0.9, kb: 0.8 });
      var topo = R.y1, larguraTopo = (R.u1 - R.u0) * e, extra = (R.y1 - R.y0) * e * 2;
      espalha(2100, 2, function (x, y, k, esc) { var w = wb + (e - wb) * mix(0.1, 1, 0.5 + 0.5 * ruido(sem + 3, x * 2.6, y * 2.6)) * sorte(k, 1, 0, 4), d = dir(2 * PI * sorte(k, 1, 0, 1), mix(0.1, 0.8, sorte(k, 1, 0, 2))); folha(M, [x, y, w], d, ladoDe(d, k), r.larg * mix(0.8, 1.3, sorte(k, 1, 0, 3)) * esc, r.larg * 0.62 * esc, "oval", sorteia(Px, k), 0.6, 1.15, 0); }, R.area + larguraTopo + extra);
      /* em cima e nas duas pontas o bloco também é folha */
      var spT = Math.sqrt(1 / Math.min(2100, TETO / 2 / Math.max(0.1, R.area + larguraTopo + extra))), foTopo = function (a, b, ponta) {
        var kt = (a * 7907 + b * 104723 + sem + ponta * 31) | 0, p1 = (a + sorte(kt, 2, 0, 1)) * spT, w2 = (b + sorte(kt, 2, 0, 2)) * spT, x2 = ponta === 0 ? R.u0 + p1 : (ponta < 0 ? R.u0 + 0.004 : R.u1 - 0.004), y2 = ponta === 0 ? topo - 0.004 : R.y0 + p1;
        if (w2 > e || !pontoNaRegiao(R, x2, y2)) return;
        var g2 = 2 * PI * sorte(kt, 2, 0, 3), f2 = 0.25 + 0.6 * sorte(kt, 2, 0, 4), d2 = ponta === 0 ? [Math.cos(g2) * 0.7, f2, Math.sin(g2) * 0.5] : [ponta * f2, Math.cos(g2) * 0.7, Math.sin(g2) * 0.5], l2 = Math.sqrt(d2[0] * d2[0] + d2[1] * d2[1] + d2[2] * d2[2]);
        d2 = [d2[0] / l2, d2[1] / l2, d2[2] / l2]; folha(M, [x2, y2, w2], d2, ladoDe(d2, kt), r.larg * 1.1, r.larg * 0.62, "oval", sorteia(Px, kt), 0.7, 1.15, 0);
      };
      for (i = 0; i * spT < R.u1 - R.u0; i++) for (j = 0; j * spT < e; j++) foTopo(i, j, 0);
      for (i = 0; i * spT < R.y1 - R.y0; i++) for (j = 0; j * spT < e; j++) { foTopo(i, j, -1); foTopo(i, j, 1); }
      semiContorno(S, 0.4); return;
    }
    fundo(S.m("fundo", "grama"), R, base, vezes([1, 1, 1], pl === "unha" ? 0.42 : 0.26), uvDe(2, 1, 0, 0, 0), { k: pl === "jardim" ? 1.5 : 1 });
    if (pl === "unha") {
      var Pu = pal(r.pal || "folha");
      espalha(1250, 2, function (x, y, k, esc) { var d = dir(-PI / 2 + (sorte(k, 1, 0, 1) - 0.5) * 5, mix(0.05, 0.45, sorte(k, 1, 0, 2))), prof = sorte(k, 1, 0, 4), w = mix(base, e * 0.86, prof), c = cabe(x, y, d, r.larg * mix(0.8, 1.35, sorte(k, 1, 0, 3)) * esc); if (c) folha(M, [x, y, w], d, ladoDe(d, k), c, c * 0.78, "oval", sorteia(Pu, k), mix(0.5, 0.95, prof), mix(0.7, 1.15, prof), 0); });
      semiContorno(S, 0.16); return;
    }
    if (pl === "primavera") {
      var Pf = pal(r.pal || "folha"), Pr = pal("primavera");
      espalha(780, 2, function (x, y, k, esc) {
        var vol = 0.5 + 0.5 * ruido(sem + 11, x * 2.1, y * 2.1), fl = ruido(sem + 23, x * 3.1, y * 3.1) + 0.35 * ruido(sem + 29, x * 9, y * 9), prof = sorte(k, 1, 0, 4), w = mix(base, e * mix(0.45, 0.95, vol), prof), flor = fl > 0.02 && prof > 0.35, d = dir(-PI / 2 + (sorte(k, 1, 0, 1) - 0.5) * 5.4, mix(0.15, 0.75, sorte(k, 1, 0, 2))), c = cabe(x, y, d, r.larg * mix(0.8, 1.3, sorte(k, 1, 0, 3)) * esc * (flor ? 0.72 : 1.15));
        if (c) folha(M, [x, y, w], d, ladoDe(d, k), c, c * (flor ? 0.85 : 0.6), "oval", sorteia(flor ? Pr : Pf, k), mix(0.42, 0.92, prof), mix(0.62, 1.2, prof), 0);
      });
      semiContorno(S, 0.22); return;
    }
    /* hera (uma planta só) e jardim vertical (canteiros de espécies diferentes) */
    var nomes = pl === "hera" ? ["hera"] : ["samambaia", "jiboia", "clorofito", "peperomia", "lambari", "lirio", "hera", "samambaia", "jiboia"], cel = Math.max(0.2, r.larg), cache = {}, dm = 0, tm = 0;
    nomes.forEach(function (q) { dm = Math.max(dm, ESPECIE[q].d); tm += ESPECIE[q].d * ESPECIE[q].tri / nomes.length; });
    function canteiro(x, y) {   /* a espécie do ponto: o canteiro mais perto, de beirada irregular */
      if (nomes.length === 1) return nomes[0];
      x += 0.09 * ruido(sem + 41, x * 7, y * 7); y += 0.09 * ruido(sem + 43, x * 7, y * 7);
      var a = Math.floor(x / cel), b = Math.floor(y / cel), m = Infinity, q = 0, u, v;
      for (u = a - 1; u <= a + 1; u++) for (v = b - 1; v <= b + 1; v++) { var X = (u + 0.5 + (sorte(sem, u, v, 73) - 0.5) * 0.9) * cel, Y = (v + 0.5 + (sorte(sem, u, v, 74) - 0.5) * 0.9) * cel, dd = (X - x) * (X - x) + (Y - y) * (Y - y); if (dd < m) { m = dd; q = Math.floor(sorte(sem, u, v, 75) * nomes.length); } }
      return nomes[q];
    }
    espalha(dm, tm / dm, function (x, y, k, esc) {
      var nome = canteiro(x, y), E = ESPECIE[nome]; if (sorte(k, 1, 0, 9) > E.d / dm) return;
      var Pe = cache[nome] || (cache[nome] = pal(E.pal)), larga = E.f !== "tira", prof = sorte(k, 1, 0, 4), w = mix(base, e * (larga ? 0.72 : 0.4), prof), kk = pl === "hera" ? r.larg / 0.07 : 1;
      var ang = larga ? -PI / 2 + (sorte(k, 1, 0, 1) - 0.5) * 2.5 : -PI / 2 + (sorte(k, 1, 0, 1) - 0.5) * 5.2, d = dir(ang, lim(E.ab * mix(0.6, 1.2, sorte(k, 1, 0, 2)), 0.05, 0.95)), c = cabe(x, y, d, mix(E.c[0], E.c[1], sorte(k, 1, 0, 3)) * esc * kk); if (!c) return;
      folha(M, [x, y, w], d, ladoDe(d, k), c, c * E.l, E.f, sorteia(Pe, k), mix(0.4, 0.9, prof), mix(0.66, 1.18, prof), deitado ? 0 : E.q);
      if (E.flor && sorte(k, 1, 0, 8) < E.pf) folha(M, [x, y, e * 0.8], dir(PI / 2 + (sorte(k, 1, 0, 7) - 0.5), 0.6), [1, 0, 0], 0.09, 0.06, "coracao", lin(E.flor), 0.9, 1.05, 0);
    });
    semiContorno(S, pl === "hera" ? 0.2 : 0.3);
  };
  /* no desenho 2D a planta é um símbolo: folhinhas soltas, não mil contornos */
  function semiContorno(S, passo) {
    var R = S.R, a, b, nx = Math.ceil((R.u1 - R.u0) / passo), ny = Math.ceil((R.y1 - R.y0) / passo); if (nx * ny > 4000) { passo *= Math.sqrt(nx * ny / 4000); nx = Math.ceil((R.u1 - R.u0) / passo); ny = Math.ceil((R.y1 - R.y0) / passo); }
    S.simbolo = true;
    for (b = 0; b < ny; b++) for (a = 0; a < nx; a++) { var x = R.u0 + (a + mix(0.15, 0.85, sorte(S.sem, a, b, 81))) * passo, y = R.y0 + (b + mix(0.15, 0.85, sorte(S.sem, a, b, 82))) * passo, g = 2 * PI * sorte(S.sem, a, b, 83), c = passo * 0.3, l = c * 0.32, co = Math.cos(g), si = Math.sin(g); if (!pontoNaRegiao(R, x, y) || !pontoNaRegiao(R, x + co * c, y + si * c)) continue; S.cont.push([[x, y], [x + co * c * 0.5 - si * l, y + si * c * 0.5 + co * l], [x + co * c, y + si * c], [x + co * c * 0.5 + si * l, y + si * c * 0.5 - co * l]]); }
  }

  /* ------------------------------------------------------- receita e API */
  var LIMITE = { esp: [0.003, 0.8], junta: [0, 0.15], larg: [0.01, 3], alt: [0.008, 4], chanfro: [0, 0.03], base: [0.001, 0.2], comp: [0, 6], amarra: [0, 1] };
  /* os campos que a pessoa muda na barra e que vão gravados na op */
  var CAMPOS = ["tipo", "item", "esp", "junta", "larg", "alt", "semente", "cor", "corJunta", "sentido", "amarra", "pal", "feitio", "slug", "rug", "perfil", "desenho", "planta", "chanfro", "chanfroH", "base", "comp", "mancha", "solto", "varia", "ns", "furosPlaca", "irreg"];
  var _porId = {}, _porNome = {};
  function norm(s) { s = txt(s); return (s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s).toLowerCase().replace(/\s+/g, " ").trim(); }
  var ITENS = CAT.map(function (c) { var it = { id: c[0], nome: c[1], grupo: c[2], sub: c[3], rev: c[4] }; it.rev.item = c[0]; _porId[c[0]] = it; _porNome[norm(c[1])] = it; return it; });
  function valido(r) { return !!r && typeof r === "object" && typeof r.tipo === "string" && !!GER[r.tipo]; }
  /* a receita completa: o que está gravado manda; o que faltar vem do item do catálogo; número absurdo volta para o limite */
  function receita(rev) {
    var it = _porId[rev && rev.item], b = it ? it.rev : {}, r = {}, k;
    for (k in b) if (b.hasOwnProperty(k)) r[k] = b[k];
    for (k in (rev || {})) if (rev.hasOwnProperty(k) && rev[k] != null && rev[k] !== "") r[k] = rev[k];
    for (k in LIMITE) if (r[k] != null) r[k] = lim(num(r[k], num(b[k], LIMITE[k][0])), LIMITE[k][0], LIMITE[k][1]);
    r.esp = num(r.esp, 0.02); r.junta = num(r.junta, 0); r.larg = num(r.larg, 0.2); r.alt = num(r.alt, r.larg);
    return r;
  }
  /* o que se grava na op: só valores simples, todos os números do item + os ajustes da pessoa */
  function revDe(item, ajuste) {
    var it = typeof item === "string" ? (_porId[item] || _porNome[norm(item)]) : item; if (!it) return null;
    var r = {}, a = ajuste || {}; CAMPOS.forEach(function (k) { var v = a[k] != null && a[k] !== "" ? a[k] : it.rev[k]; if (v != null && v !== "") r[k] = v; });
    r.item = it.id; r.tipo = it.rev.tipo; return r;
  }
  /* a mesma receita em poucas letras: o item, a espessura e só o que a pessoa mudou nele. O piso do ambiente guarda a receita num parâmetro de texto de
     300 caracteres (js/bimambiente.js): inteira, a do tijolinho não cabia e voltava cortada ao reabrir */
  function compacta(rev) {
    var it = _porId[rev && rev.item]; if (!it) return rev && valido(rev) ? rev : null;
    var r = { item: it.id, tipo: it.rev.tipo, esp: receita(rev).esp };
    CAMPOS.forEach(function (k) { if (k !== "item" && k !== "tipo" && k !== "esp" && rev[k] != null && rev[k] !== "" && rev[k] !== it.rev[k]) r[k] = rev[k]; });
    return r;
  }
  function gerar(desenho, rev, op) {
    var r = receita(rev); if (!valido(r)) return null;
    var R = desenho && desenho.partes ? desenho : regiao(desenho.poli, desenho.furos, desenho.limites); if (!(R.area > 1e-4)) return null;
    op = op || {}; TETO = op.teto ? lim(num(op.teto, TETO0), 3000, 200000) : TETO0;
    var S = { R: R, r: r, sem: Math.abs(num(r.semente, num(op.semente, 1)) | 0) || 1, op: op, cont: [], pecas: 0, malhas: {} };
    S.m = function (papel, slug) { var k = papel + "|" + (slug || ""); if (!S.malhas[k]) { var peca = papel === "peca"; S.malhas[k] = { papel: papel, slug: slug || "", rug: peca ? num(r.rug, 0.85) : (papel === "folha" ? num(r.rug, 0.7) : 0.95), met: peca ? num(r.met, 0) : 0, ns: peca ? num(r.ns, 1) : 0.6, dupla: papel === "folha", M: new Malha() }; } return S.malhas[k].M; };
    S.T = tintaDe(r, S.sem);
    GER[r.tipo](S);
    var out = [], tri = 0; Object.keys(S.malhas).forEach(function (k) { var q = S.malhas[k]; if (q.M.i.length) { tri += q.M.i.length / 3; out.push({ papel: q.papel, slug: q.slug, rug: q.rug, met: q.met, ns: q.ns, dupla: q.dupla, pos: q.M.p, nor: q.M.n, uv: q.M.t, cor: q.M.c, idx: q.M.i }); } });
    return { malhas: out, contornos: S.cont, simbolo: !!S.simbolo, pecas: S.pecas, tri: tri, esp: r.esp, area: R.area, rev: r, regiao: R };
  }

  /* O QUE A PESSOA REGULA em cada tipo (a ficha da aba Revestimentos, js/bimrevestui.js): [campo, rótulo, unidade da tela, opções].
     Na receita toda medida é em metro; cm e mm são só da tela. A cor só aparece no item de uma cor (a pedra tem paleta, a madeira tem veio). */
  var SENTIDO = ["sentido", "Sentido", "op", [["v", "Em pé"], ["h", "Deitado"]]], COR_JUNTA = ["corJunta", "Cor da junta", "cor"], AJUSTES = {
    bruta: [["larg", "Tamanho médio", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], COR_JUNTA],
    poligonal: [["larg", "Tamanho médio", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], COR_JUNTA],
    filete: [["alt", "Altura do filete", "cm"], ["larg", "Comprimento", "cm"], ["esp", "Espessura", "cm"]],
    fiadas: [["larg", "Comprimento", "cm"], ["alt", "Altura", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], ["amarra", "Amarração", "op", [["0", "Alinhada"], ["0.5", "Meia peça"], ["0.3333", "Um terço"]]], COR_JUNTA],
    hex: [["larg", "Tamanho", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], COR_JUNTA],
    ripado: [["larg", "Ripa", "cm"], ["junta", "Vão", "cm"], ["esp", "Profundidade", "cm"], SENTIDO],
    tabuas: [["larg", "Tábua", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], SENTIDO],
    siding: [["larg", "Tábua", "cm"], ["esp", "Espessura", "cm"]],
    relevo: [["larg", "Largura do desenho", "cm"], ["alt", "Altura do desenho", "cm"], ["esp", "Relevo", "cm"]],
    boiserie: [["larg", "Largura do quadro", "cm"], ["alt", "Altura do rodameio", "cm"], ["junta", "Entre quadros", "cm"], ["esp", "Relevo", "cm"]],
    jardim: [["larg", "Canteiro", "cm"], ["esp", "Volume da folhagem", "cm"]],
    folhas: [["esp", "Volume da folhagem", "cm"]]
  }, ESCALA = { cm: 100, mm: 1000 };
  function ajustes(rev) {
    var r = receita(rev), k = r.desenho === "boiserie" ? "boiserie" : (r.planta === "jardim" ? "jardim" : r.tipo), L = (AJUSTES[k] || []).slice();
    if (r.cor && !r.pal) L.push(["cor", "Cor", "cor"]);
    return L.map(function (a) {
      var o = { campo: a[0], rotulo: a[1], un: a[2], valor: r[a[0]] }, f = ESCALA[a[2]], l = LIMITE[a[0]];
      if (f) { o.valor = Math.round(num(r[a[0]], 0) * f * 100) / 100; o.min = l[0] * f; o.max = l[1] * f; }
      if (a[3]) { o.opcoes = a[3]; o.valor = a[0] === "amarra" ? (r.amarra > 0.4 ? "0.5" : (r.amarra > 0.1 ? "0.3333" : "0")) : txt(r[a[0]]); }
      return o;
    });
  }
  /* a receita com um campo mudado pela tela; null quando o valor não serve (a ficha volta ao que estava e avisa a faixa) */
  function comAjuste(rev, campo, valor) {
    var a = ajustes(rev).filter(function (x) { return x.campo === campo; })[0], r = {}, k, v = valor; if (!a) return null;
    if (ESCALA[a.un]) { v = num(txt(valor).trim().replace(",", "."), NaN); if (!isFinite(v) || v < a.min - 1e-9 || v > a.max + 1e-9 || (v === 0 && a.min > 0)) return null; v = Math.round(v / ESCALA[a.un] * 1e5) / 1e5; }
    else if (a.un === "cor") { if (!/^#[0-9a-f]{6}$/i.test(txt(valor))) return null; }
    else if (!a.opcoes.some(function (o) { return o[0] === txt(valor); })) return null; else if (campo === "amarra") v = Number(valor);
    for (k in rev) if (rev.hasOwnProperty(k)) r[k] = rev[k];
    r[campo] = v; return r;
  }
  /* tem sorteio que se vê: o botão Embaralhar troca a semente e as pedras (ou o veio, ou as folhas) mudam de lugar */
  function embaralha(rev) { var r = receita(rev); return r.tipo !== "relevo" && !!(r.pal || r.slug || r.tipo === "folhas"); }

  var GRUPOS = [{ id: G_P, rotulo: "Pedras naturais com volume" }, { id: G_M, rotulo: "Ripado e madeira com volume" }, { id: G_T, rotulo: "Tijolinho e cerâmica com volume" }, { id: G_C, rotulo: "Placas e gesso 3D" }, { id: G_V, rotulo: "Grama e plantas de muro" }];

  var BimRevest = {
    TETO: TETO0, FEITIO: FEITIO, PAL: PAL, GRUPOS: GRUPOS, ITENS: ITENS, CAMPOS: CAMPOS, LIMITE: LIMITE, TIPOS: Object.keys(GER),
    porId: function (id) { return _porId[id] || null; }, porNome: function (n) { return _porNome[norm(n)] || null; },
    valido: valido, receita: receita, revDe: revDe, compacta: compacta, ajustes: ajustes, comAjuste: comAjuste, embaralha: embaralha, regiao: regiao, pedacos: pedacos, gerar: gerar, semDe: semDe, lin: lin, mediaLin: mediaLin, corMedia: corMedia,
    _g: { sorte: sorte, ruido: ruido, area: area, centro: centro, corta: corta, encolher: encolher, recuar: recuar, convexas: convexas, regiao: regiao, recortar: recortar, naBorda: naBorda, delaunay: delaunay, partBruta: partBruta, partPoligonal: partPoligonal, Malha: Malha, pedra: pedra, placa: placa, fundo: fundo, uvDe: uvDe, lin: lin, vezes: vezes, semDe: semDe, pontoNaRegiao: pontoNaRegiao, face: face, lateral: lateral, dentro: dentro }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = BimRevest;
  global.BimRevest = BimRevest;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
