/* =====================================================================
 * biminstprevia.js (BimInstPrevia) — A PRÓPRIA PEÇA NA PRÉVIA DA PLANTA E DO CORTE (pedido 274, 30/12/2026). Motor PURO, ES5; a tela só chama.
 *
 * O pedido do Rogério: "antes de eu clicar, ele fica mostrando essa área azulzinha. Eu queria que ele mostrasse a própria projeção da caixa, o próprio
 * desenho dela, meio com a transparência (…). Sempre que for colocar qualquer conexão, qualquer coisa, tem que mostrar o produto."
 *
 * De onde sai o desenho: da MESMA malha da prévia do 3D (js/biminstcolocar.js, T.grupo) — a peça que o clique põe. Ela é projetada na vista uma vez só, com
 * as linhas escondidas tiradas, e guardada por tipo + giro + vista: a cada movimento do mouse só muda o `transform` do desenho.
 *
 * ⚠ Por que não um caminho com todos os triângulos: a caixa de inspeção tem milhares, e o navegador repinta o caminho inteiro a cada movimento. Aqui o fundo
 *   transparente é a mancha da peça numa grade (algumas centenas de retângulos, não importa o tamanho da malha) e o traço são só as arestas que se veem.
 *
 *   desenho({ tri, seg, fixas, proj, fundo }) → { mancha, linhas, x0, y0, x1, y1, n } | null     (tri/seg: [x, y, z, …] no lugar da peça sem posição)
 *   doGrupo(grupo, arestas, planta)           → { tri, seg, fixas }                               (lê as malhas do THREE)
 *   seta(papel, d2, k)                        → { corpo, ponta, texto }                           (ENTRADA e SAÍDA, em unidades do desenho)
 * ===================================================================== */
(function (global) {
  "use strict";
  var GEO = { grade: 200, maxTri: 150000, maxSilhueta: 24000, maxLinhas: 5000, quina: 1e-4, guarda: 60 };
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function arr(a) { return Array.isArray(a) || (a && typeof a.length === "number") ? a : []; }

  /* a vista é uma conta linear: três vetores bastam, e a projeção de cada vértice vira seis multiplicações */
  function lin(f) {
    function P(x, y, z) { return f({ x: x, y: y, z: z }); }
    var o = P(0, 0, 0), a = P(1, 0, 0), b = P(0, 1, 0), c = P(0, 0, 1); if (!o || !a || !b || !c) return null;
    return { ax: a.x - o.x, ay: a.y - o.y, bx: b.x - o.x, by: b.y - o.y, cx: c.x - o.x, cy: c.y - o.y };
  }
  function linF(f) { var o = f({ x: 0, y: 0, z: 0 }); return { a: f({ x: 1, y: 0, z: 0 }) - o, b: f({ x: 0, y: 1, z: 0 }) - o, c: f({ x: 0, y: 0, z: 1 }) - o }; }

  function desenho(o) {
    var T = arr(o && o.tri), S = arr(o && o.seg), F = arr(o && o.fixas), L = lin(o.proj), D = linF(o.fundo), n = Math.floor(T.length / 9), i, k;
    if (!L || (!n && !S.length && !F.length) || n > GEO.maxTri) return null;
    var nv = n * 3, U = new Float64Array(nv), V = new Float64Array(nv), Z = new Float64Array(nv), x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    function ve(u, v) { if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; }
    for (i = 0; i < nv; i++) { var x = T[i * 3], y = T[i * 3 + 1], z = T[i * 3 + 2]; U[i] = x * L.ax + y * L.bx + z * L.cx; V[i] = x * L.ay + y * L.by + z * L.cy; Z[i] = x * D.a + y * D.b + z * D.c; ve(U[i], V[i]); }
    var P = []; for (i = 0; i + 5 < S.length; i += 6) { var q = []; for (k = 0; k < 6; k += 3) q.push(S[i + k] * L.ax + S[i + k + 1] * L.bx + S[i + k + 2] * L.cx, S[i + k] * L.ay + S[i + k + 1] * L.by + S[i + k + 2] * L.cy, S[i + k] * D.a + S[i + k + 1] * D.b + S[i + k + 2] * D.c); P.push(q); if (!n) { ve(q[0], q[1]); ve(q[3], q[4]); } }
    for (i = 0; i + 3 < F.length; i += 4) for (k = 0; k < 4; k += 2) ve(F[i + k] * L.ax + F[i + k + 1] * L.cx, F[i + k] * L.ay + F[i + k + 1] * L.cy);
    if (!(x1 >= x0)) return null;
    var tam = Math.max(x1 - x0, y1 - y0, 1e-3), c = tam / GEO.grade, W = Math.max(1, Math.ceil((x1 - x0) / c)), H = Math.max(1, Math.ceil((y1 - y0) / c)), G = new Float32Array(W * H).fill(Infinity);
    /* 1) a mancha: a profundidade do que está na frente em cada quadradinho */
    for (i = 0; i < n; i++) {
      var a = i * 3, b = a + 1, d = a + 2, ax = (U[a] - x0) / c, ay = (V[a] - y0) / c, bx = (U[b] - x0) / c, by = (V[b] - y0) / c, dx = (U[d] - x0) / c, dy = (V[d] - y0) / c, ar = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
      if (Math.abs(ar) < 1e-9) continue;
      var i0 = Math.max(0, Math.floor(Math.min(ax, bx, dx) - 0.5)), i1 = Math.min(W - 1, Math.ceil(Math.max(ax, bx, dx))), j0 = Math.max(0, Math.floor(Math.min(ay, by, dy) - 0.5)), j1 = Math.min(H - 1, Math.ceil(Math.max(ay, by, dy)));
      for (var j = j0; j <= j1; j++) for (var m = i0; m <= i1; m++) {
        var px = m + 0.5, py = j + 0.5, w0 = ((bx - px) * (dy - py) - (by - py) * (dx - px)) / ar, w1 = ((dx - px) * (ay - py) - (dy - py) * (ax - px)) / ar, w2 = 1 - w0 - w1; if (w0 < -0.02 || w1 < -0.02 || w2 < -0.02) continue;
        var zz = w0 * Z[a] + w1 * Z[b] + w2 * Z[d]; if (zz < G[j * W + m]) G[j * W + m] = zz;
      }
    }
    var mancha = manchaDe(G, W, H, c, x0, y0), linhas = [], feito = {};
    /* 2) o contorno das superfícies curvas: a aresta entre uma face de frente e uma de costas (o tubo não tem quina, e sem isto sairia sem lado) */
    if (n && n <= GEO.maxSilhueta && !F.length) P = P.concat(silhueta(T, U, V, Z, n));
    /* 3) só o pedaço que se vê */
    var folga = c * 2.5;
    function escondido(u, v, w) {
      var ci = Math.floor((u - x0) / c), cj = Math.floor((v - y0) / c), mx = -Infinity;
      for (var jj = cj - 1; jj <= cj + 1; jj++) for (var ii = ci - 1; ii <= ci + 1; ii++) { var g = ii < 0 || jj < 0 || ii >= W || jj >= H ? Infinity : G[jj * W + ii]; if (g > mx) mx = g; }
      return w > mx + folga;
    }
    function por(u0, v0, u1, v1) {
      var L2 = Math.hypot(u1 - u0, v1 - v0); if (L2 < c * 0.6) return;
      var A = Math.round(u0 / c * 2) + "," + Math.round(v0 / c * 2), B = Math.round(u1 / c * 2) + "," + Math.round(v1 / c * 2), ch = A < B ? A + "|" + B : B + "|" + A; if (feito[ch]) return; feito[ch] = 1; linhas.push([L2, u0, v0, u1, v1]);
    }
    P.forEach(function (q) {
      if (!n) { por(q[0], q[1], q[3], q[4]); return; }
      var N = Math.max(1, Math.min(60, Math.ceil(Math.hypot(q[3] - q[0], q[4] - q[1]) / c))), ini = null, t;
      for (var s = 0; s <= N; s++) {
        t = (Math.min(s, N - 1) + 0.5) / N; var on = s < N && !escondido(q[0] + (q[3] - q[0]) * t, q[1] + (q[4] - q[1]) * t, q[2] + (q[5] - q[2]) * t);
        if (on && ini == null) ini = s / N; else if (!on && ini != null) { var f = s / N; por(q[0] + (q[3] - q[0]) * ini, q[1] + (q[4] - q[1]) * ini, q[0] + (q[3] - q[0]) * f, q[1] + (q[4] - q[1]) * f); ini = null; }
      }
    });
    for (i = 0; i + 3 < F.length; i += 4) por(F[i] * L.ax + F[i + 1] * L.cx, F[i] * L.ay + F[i + 1] * L.cy, F[i + 2] * L.ax + F[i + 3] * L.cx, F[i + 2] * L.ay + F[i + 3] * L.cy);
    if (linhas.length > GEO.maxLinhas) { linhas.sort(function (p, q2) { return q2[0] - p[0]; }); linhas.length = GEO.maxLinhas; }
    return { mancha: mancha, linhas: linhas.map(function (l) { return "M" + r4(l[1]) + " " + r4(l[2]) + "L" + r4(l[3]) + " " + r4(l[4]); }).join(""), x0: r4(x0), y0: r4(y0), x1: r4(x1), y1: r4(y1), n: linhas.length };
  }
  /* os quadradinhos cheios, juntados em retângulos (as linhas iguais seguidas viram um só) */
  function manchaDe(G, W, H, c, x0, y0) {
    var out = [], ab = {}, j, i;
    for (j = 0; j <= H; j++) {
      var novo = {}; if (j < H) { i = 0; while (i < W) { if (G[j * W + i] === Infinity) { i++; continue; } var a = i; while (i < W && G[j * W + i] !== Infinity) i++; novo[a + "|" + i] = [a, i, j]; } }
      Object.keys(ab).forEach(function (k) { if (novo[k]) { novo[k][2] = ab[k][2]; return; } var q = ab[k]; out.push("M" + r4(x0 + q[0] * c) + " " + r4(y0 + q[2] * c) + "H" + r4(x0 + q[1] * c) + "V" + r4(y0 + j * c) + "H" + r4(x0 + q[0] * c) + "Z"); });
      ab = novo;
    }
    return out.join("");
  }
  function silhueta(T, U, V, Z, n) {
    var ids = new Map(), E = new Map(), idx = new Int32Array(n * 3), i, k, q = 1 / GEO.quina, out = [];
    for (i = 0; i < n * 3; i++) { var ch = Math.round(T[i * 3] * q) + "," + Math.round(T[i * 3 + 1] * q) + "," + Math.round(T[i * 3 + 2] * q), id = ids.get(ch); if (id === undefined) { id = ids.size; ids.set(ch, id); } idx[i] = id; }
    var M = ids.size;
    for (i = 0; i < n; i++) {
      var a = i * 3, s = (U[a + 1] - U[a]) * (V[a + 2] - V[a]) - (V[a + 1] - V[a]) * (U[a + 2] - U[a]); if (Math.abs(s) < 1e-12) continue;
      for (k = 0; k < 3; k++) {
        var p = a + k, r = a + (k + 1) % 3, i0 = idx[p], i1 = idx[r]; if (i0 === i1) continue;
        var ke = i0 < i1 ? i0 * M + i1 : i1 * M + i0, e = E.get(ke); if (!e) E.set(ke, { p: p, r: r, s: s, n: 1 }); else { e.n++; if (e.s * s < 0) e.troca = true; }
      }
    }
    E.forEach(function (e) { if (e.troca) out.push([U[e.p], V[e.p], Z[e.p], U[e.r], V[e.r], Z[e.r]]); });
    return out;
  }

  /* as malhas do THREE, no lugar da peça sem posição (só a matriz de cada malha dentro do grupo) */
  function doGrupo(grupo, arestas, planta) {
    var tri = [], seg = [], fixas = null; if (!grupo) return null;
    arr(grupo.children).forEach(function (m) { if (planta && m.userData && (m.userData.fimpPlanta || m.userData.mobPlanta)) fixas = m.userData.fimpPlanta || m.userData.mobPlanta; });   /* o símbolo de planta que a família traz (js/bim.js famMalhas): giro da porta, copa da árvore */
    grupo.traverse(function (m) {
      if (!m.isMesh || !m.geometry || !m.geometry.attributes || !m.geometry.attributes.position) return;
      m.updateMatrix(); var e = m.matrix.elements, p = m.geometry.attributes.position.array, ix = m.geometry.index ? m.geometry.index.array : null, n = ix ? ix.length : p.length / 3, i, j;
      function por(D, x, y, z) { D.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); }
      for (i = 0; i < n; i++) { j = (ix ? ix[i] : i) * 3; por(tri, p[j], p[j + 1], p[j + 2]); }
      if (!fixas && arestas) { var s = arestas(m.geometry) || []; for (i = 0; i + 2 < s.length; i += 3) por(seg, s[i], s[i + 1], s[i + 2]); }
    });
    return { tri: tri, seg: seg, fixas: fixas };
  }

  /* guarda por chave: o mouse passa muitas vezes pela mesma peça no mesmo giro */
  var guarda = {}, fila = [];
  function guardado(chave, fazer) {
    if (Object.prototype.hasOwnProperty.call(guarda, chave)) return guarda[chave];
    var r = null; try { r = fazer(); } catch (e) { r = null; }
    guarda[chave] = r; fila.push(chave); if (fila.length > GEO.guarda) delete guarda[fila.shift()];
    return r;
  }

  /* A SETA de entrada/saída: d = a direção da boca no desenho (unitária); k = unidades do desenho por pixel. A entrada aponta para a peça, a saída sai dela */
  function seta(papel, P, d, k) {
    var a = 5 * k, b = 30 * k, h = 9 * k, w = 5 * k, A = { x: P.x + d.x * a, y: P.y + d.y * a }, B = { x: P.x + d.x * b, y: P.y + d.y * b }, ent = papel === "entrada", pt = ent ? A : B, s = ent ? 1 : -1;
    var c = { x: pt.x + d.x * h * s, y: pt.y + d.y * h * s };
    return { corpo: "M" + r4(ent ? B.x : A.x) + " " + r4(ent ? B.y : A.y) + "L" + r4(c.x) + " " + r4(c.y),
      ponta: "M" + r4(pt.x) + " " + r4(pt.y) + "L" + r4(c.x - d.y * w) + " " + r4(c.y + d.x * w) + "L" + r4(c.x + d.y * w) + " " + r4(c.y - d.x * w) + "Z",
      texto: { x: r4(P.x + d.x * (b + 7 * k)), y: r4(P.y + d.y * (b + 12 * k) + 4 * k), ancora: d.x > 0.5 ? "start" : (d.x < -0.5 ? "end" : "middle") } };
  }
  var PAPEL = { entrada: { rotulo: "Entrada", cor: "#16a34a" }, saida: { rotulo: "Saída", cor: "#ea580c" } };

  /* as bocas com sentido de uma família (a caixa, o hidrômetro, a caixa d'água…): só quando há entrada E saída do mesmo sistema; muita boca não ajuda */
  function bocasDaFamilia(conectores, pose) {
    var cs = arr(conectores), por = {}; cs.forEach(function (c) { if (!c || c.opcional) return; var s = por[c.sistema] = por[c.sistema] || { e: 0, s: 0 }; if (c.papel === "entrada") s.e++; else if (c.papel === "saida") s.s++; });
    var co = Math.cos(pose.rotY), si = Math.sin(pose.rotY), L = cs.filter(function (c) { return c && !c.opcional && por[c.sistema].e && por[c.sistema].s && (c.papel === "entrada" || c.papel === "saida"); });
    if (!L.length || L.length > 6) return [];
    return L.map(function (c) {
      var x = Number(c.x) || 0, y = Number(c.y) || 0, z = Number(c.z) || 0, v = c.dir && isFinite(c.dir.x) ? c.dir : { x: x, y: 0, z: z }, n = Math.sqrt(v.x * v.x + (v.y || 0) * (v.y || 0) + v.z * v.z);
      if (n < 0.01) { v = { x: 0, y: y < 0 ? -1 : 1, z: 0 }; n = 1; }
      return { papel: c.papel, x: pose.x + x * co + z * si, y: pose.y + y, z: pose.z - x * si + z * co, d: { x: (v.x * co + v.z * si) / n, y: (v.y || 0) / n, z: (-v.x * si + v.z * co) / n }, ligado: null };
    });
  }

  var API = { VERSAO: 1, GEO: GEO, PAPEL: PAPEL, desenho: desenho, doGrupo: doGrupo, guardado: guardado, limparGuarda: function () { guarda = {}; fila = []; }, seta: seta, bocasDaFamilia: bocasDaFamilia };
  global.BimInstPrevia = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
