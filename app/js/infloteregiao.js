/* =====================================================================
 * infloteregiao.js — GEOMETRIA DE REGIÕES PARA O LOTEAMENTO (INF-5, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * POR QUE EXISTE: o loteamento precisa de união, interseção e diferença de polígonos QUAISQUER (gleba côncava menos a faixa de um rio, menos as ruas,
 * menos a área verde…) e o repositório só tinha o recorte convexo (js/bimterreno.js: cortarSemiplano). Não há biblioteca de polígonos no app (regra da casa:
 * nada pesado novo), então este arquivo faz o mínimo que o loteamento exige — e nada além disso.
 *
 * O MÉTODO (classificação de arestas, o mesmo princípio do Weiler–Atherton sem a lista ligada):
 *   1. Cada aresta de A é CORTADA nos pontos onde as arestas de B a cruzam (e nos vértices de B que caem sobre ela, no caso de trechos colineares); idem B.
 *   2. O ponto médio de cada pedaço é classificado contra a outra região: dentro, fora, ou SOBRE a borda (e, sobre a borda, no mesmo sentido ou no oposto).
 *   3. Guarda-se o pedaço conforme a operação (tabela em `guardar`): a borda do resultado é feita só de pedaços guardados.
 *   4. Pedaços opostos iguais (a→b e b→a) se anulam; o resto é encadeado em anéis. Em vértice com várias saídas vale a primeira no sentido horário a partir
 *      da aresta de chegada invertida (separa as regiões que só se tocam num ponto).
 * REGIÃO = lista de ANÉIS { p:[[x,z]…], t:[rótulo da aresta i→i+1] }. Anel de área POSITIVA (fórmula do agrimensor em (x, z)) é contorno; negativa é furo.
 * O RÓTULO da aresta (gleba, via, app…) atravessa as operações: é assim que a quadra sabe quais lados dão para a rua (a frente do lote).
 * ⚠ Tolerância de 1e-6 m. Coordenadas em metros do modelo (x leste, z sul). Não use graus aqui.
 * ⚠ Colinear sobreposto com SENTIDO igual conta como uma só aresta (união e interseção) e some na diferença; com sentido oposto, o contrário —
 *   é a regra que faz duas quadras vizinhas, ou a rua colada na divisa, saírem certas. O teste tem os dois casos.
 * Teste: node tools/test-infloteregiao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var EPS = 1e-6, PI = Math.PI;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ---------- anel e região ---------- */
  function areaPts(p) { var a = 0, n = p.length, i; for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; } return a / 2; }
  function perimetroPts(p) { var s = 0, n = p.length, i; for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n]; s += Math.sqrt(Math.pow(r[0] - q[0], 2) + Math.pow(r[1] - q[1], 2)); } return s; }
  function inverter(an) {
    var n = an.p.length, p = [], t = [], j;
    for (j = 0; j < n; j++) p.push(an.p[n - 1 - j]);
    for (j = 0; j < n; j++) t.push(an.t[((n - 2 - j) % n + n) % n]);
    return { p: p, t: t };
  }
  /* pts: [[x,z]] ou [{x,z}]; tag: rótulo das arestas. Devolve anel de área positiva, sem vértices repetidos */
  function anel(pts, tag) {
    var p = [], i;
    arr(pts).forEach(function (q) { var a = Array.isArray(q) ? [+q[0], +q[1]] : [+q.x, +q.z]; if (fin(a[0]) && fin(a[1])) p.push(a); });
    var lim = [];
    p.forEach(function (q) { var u = lim[lim.length - 1]; if (!u || Math.abs(u[0] - q[0]) > EPS || Math.abs(u[1] - q[1]) > EPS) lim.push(q); });
    while (lim.length > 1 && Math.abs(lim[0][0] - lim[lim.length - 1][0]) <= EPS && Math.abs(lim[0][1] - lim[lim.length - 1][1]) <= EPS) lim.pop();
    var t = []; for (i = 0; i < lim.length; i++) t.push(tag == null ? "" : tag);
    var r = { p: lim, t: t };
    if (lim.length >= 3 && areaPts(lim) < 0) r = inverter(r);
    return r;
  }
  function regiao(pts, tag) { var a = anel(pts, tag); return a.p.length >= 3 && Math.abs(areaPts(a.p)) > 1e-12 ? [a] : []; }
  function area(R) { var s = 0; arr(R).forEach(function (a) { s += areaPts(a.p); }); return s; }
  function perimetro(R) { var s = 0; arr(R).forEach(function (a) { s += perimetroPts(a.p); }); return s; }
  function clonar(R) { return arr(R).map(function (a) { return { p: a.p.map(function (q) { return [q[0], q[1]]; }), t: a.t.slice() }; }); }
  function arestas(R) {
    var out = [];
    arr(R).forEach(function (a) { var n = a.p.length, i; for (i = 0; i < n; i++) out.push({ a: a.p[i], b: a.p[(i + 1) % n], tag: a.t[i] }); });
    return out;
  }
  function caixa(R) {
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    arr(R).forEach(function (a) { a.p.forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }); });
    return { x0: x0, z0: z0, x1: x1, z1: z1 };
  }
  function centroide(p) {
    var a = areaPts(p), cx = 0, cz = 0, n = p.length, i;
    if (Math.abs(a) < 1e-12) { p.forEach(function (q) { cx += q[0]; cz += q[1]; }); return [cx / n, cz / n]; }
    for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n], c = q[0] * r[1] - r[0] * q[1]; cx += (q[0] + r[0]) * c; cz += (q[1] + r[1]) * c; }
    return [cx / (6 * a), cz / (6 * a)];
  }

  /* ---------- cortes e classificação ---------- */
  function cruz(ax, az, bx, bz) { return ax * bz - az * bx; }
  function cortes(e, outras) {
    var dx = e.b[0] - e.a[0], dz = e.b[1] - e.a[1], L2 = dx * dx + dz * dz, L = Math.sqrt(L2), ts = [], k;
    if (L < 1e-12) return ts;
    var bx0 = Math.min(e.a[0], e.b[0]) - EPS, bx1 = Math.max(e.a[0], e.b[0]) + EPS, bz0 = Math.min(e.a[1], e.b[1]) - EPS, bz1 = Math.max(e.a[1], e.b[1]) + EPS, tt = EPS / L;
    for (k = 0; k < outras.length; k++) {
      var o = outras[k];
      if (Math.max(o.a[0], o.b[0]) < bx0 || Math.min(o.a[0], o.b[0]) > bx1 || Math.max(o.a[1], o.b[1]) < bz0 || Math.min(o.a[1], o.b[1]) > bz1) continue;
      var ex = o.b[0] - o.a[0], ez = o.b[1] - o.a[1], Lo = Math.sqrt(ex * ex + ez * ez); if (Lo < 1e-12) continue;
      var d = cruz(dx, dz, ex, ez), rx = o.a[0] - e.a[0], rz = o.a[1] - e.a[1];
      if (Math.abs(d) > 1e-9 * L * Lo) {
        var t = cruz(rx, rz, ex, ez) / d, u = cruz(rx, rz, dx, dz) / d, tu = EPS / Lo;
        if (u >= -tu && u <= 1 + tu && t > tt && t < 1 - tt) ts.push(t);
      } else if (Math.abs(cruz(rx, rz, dx, dz)) / L < EPS) {   /* colinear: os vértices do outro que caem em cima desta aresta */
        var t1 = (rx * dx + rz * dz) / L2, t2 = ((o.b[0] - e.a[0]) * dx + (o.b[1] - e.a[1]) * dz) / L2;
        if (t1 > tt && t1 < 1 - tt) ts.push(t1); if (t2 > tt && t2 < 1 - tt) ts.push(t2);
      }
    }
    ts.sort(function (a, b) { return a - b; });
    return ts.filter(function (v, i) { return i === 0 || v - ts[i - 1] > tt; });
  }
  function pedacos(E, outras) {
    var out = [];
    E.forEach(function (e) {
      var ts = [0].concat(cortes(e, outras), [1]), dx = e.b[0] - e.a[0], dz = e.b[1] - e.a[1], i;
      function pt(t) { return t === 0 ? e.a : (t === 1 ? e.b : [e.a[0] + dx * t, e.a[1] + dz * t]); }
      for (i = 0; i + 1 < ts.length; i++) {
        var a = pt(ts[i]), b = pt(ts[i + 1]);
        if (Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]) < 1e-7) continue;
        out.push({ a: a, b: b, tag: e.tag });
      }
    });
    return out;
  }
  /* 0 fora · 1 dentro · 2 sobre a borda no mesmo sentido · 3 sobre a borda em sentido oposto */
  function localizar(m, dir, E) {
    var w = 0, k;
    for (k = 0; k < E.length; k++) {
      var e = E[k], ex = e.b[0] - e.a[0], ez = e.b[1] - e.a[1], L2 = ex * ex + ez * ez;
      if (L2 < 1e-18) continue;
      var t = ((m[0] - e.a[0]) * ex + (m[1] - e.a[1]) * ez) / L2, tc = Math.max(0, Math.min(1, t)), px = e.a[0] + ex * tc - m[0], pz = e.a[1] + ez * tc - m[1];
      if (px * px + pz * pz < EPS * EPS) return (dir[0] * ex + dir[1] * ez) > 0 ? 2 : 3;
      if ((e.a[1] <= m[1]) !== (e.b[1] <= m[1])) {
        var xi = e.a[0] + (m[1] - e.a[1]) / (e.b[1] - e.a[1]) * ex;
        if (xi > m[0]) w += e.b[1] > e.a[1] ? 1 : -1;
      }
    }
    return w !== 0 ? 1 : 0;
  }
  function guardar(op, deA, c) {
    if (deA) {
      if (op === "uniao") return c === 0 || c === 2;
      if (op === "inter") return c === 1 || c === 2;
      return c === 0 || c === 3;   /* diferença */
    }
    if (op === "uniao") return c === 0;
    if (op === "inter") return c === 1;
    return c === 1;               /* diferença: o contorno de B dentro de A, invertido */
  }
  function chave(p) { return Math.round(p[0] * 1e6) + "," + Math.round(p[1] * 1e6); }
  function angulo(dx, dz) { return Math.atan2(dz, dx); }

  /* lista de arestas → região. Anula opostas iguais e encadeia */
  function montar(E) {
    var cont = {}, i, out = [];
    E.forEach(function (e) { e.ka = chave(e.a); e.kb = chave(e.b); });
    E = E.filter(function (e) { return e.ka !== e.kb; });
    E.forEach(function (e) { var k = e.ka + ">" + e.kb; (cont[k] = cont[k] || []).push(e); });
    var vivos = [];
    E.forEach(function (e) {
      if (e._morta) return;
      var inv = cont[e.kb + ">" + e.ka], k;
      if (inv) { for (k = 0; k < inv.length; k++) if (!inv[k]._morta && inv[k] !== e) { inv[k]._morta = true; e._morta = true; break; } }
      if (!e._morta) vivos.push(e);
    });
    var saida = {};
    vivos.forEach(function (e, j) { e.i = j; (saida[e.ka] = saida[e.ka] || []).push(e); });
    var usada = {};
    vivos.forEach(function (e0) {
      if (usada[e0.i]) return;
      var ring = [e0], cur = e0, fechou = false, guarda = 0;
      usada[e0.i] = true;
      while (guarda++ < 100000) {
        if (cur.kb === e0.ka) { fechou = true; break; }
        var cand = (saida[cur.kb] || []).filter(function (c) { return !usada[c.i]; });
        if (!cand.length) break;
        var nx = cand[0];
        if (cand.length > 1) {
          var ref = angulo(cur.a[0] - cur.b[0], cur.a[1] - cur.b[1]), melhor = Infinity;
          cand.forEach(function (c) {
            var ang = angulo(c.b[0] - c.a[0], c.b[1] - c.a[1]), dlt = ref - ang;
            while (dlt <= 1e-12) dlt += 2 * PI; while (dlt > 2 * PI + 1e-12) dlt -= 2 * PI;
            if (dlt < melhor) { melhor = dlt; nx = c; }
          });
        }
        usada[nx.i] = true; ring.push(nx); cur = nx;
      }
      if (!fechou || ring.length < 3) return;
      var p = ring.map(function (e) { return [e.a[0], e.a[1]]; }), t = ring.map(function (e) { return e.tag; });
      var a = limpar({ p: p, t: t });
      if (a.p.length >= 3 && Math.abs(areaPts(a.p)) > 1e-9) out.push(a);
    });
    return out;
  }
  /* tira vértice no meio de trecho reto de mesmo rótulo (a quadra e o lote não carregam vértices que não são cantos) */
  function limpar(a) {
    var p = a.p.slice(), t = a.t.slice(), mudou = true;
    while (mudou && p.length > 3) {
      mudou = false;
      for (var i = 0; i < p.length; i++) {
        var n = p.length, ip = (i + n - 1) % n, q0 = p[ip], q1 = p[i], q2 = p[(i + 1) % n];
        var ax = q1[0] - q0[0], az = q1[1] - q0[1], bx = q2[0] - q1[0], bz = q2[1] - q1[1], la = Math.sqrt(ax * ax + az * az), lb = Math.sqrt(bx * bx + bz * bz);
        if (la < 1e-7 || lb < 1e-7) { p.splice(i, 1); t.splice(la < 1e-7 ? ip : i, 1); mudou = true; break; }
        if (Math.abs(cruz(ax, az, bx, bz)) / (la * lb) < 1e-9 && ax * bx + az * bz > 0 && t[ip] === t[i]) { p.splice(i, 1); t.splice(i, 1); mudou = true; break; }
      }
    }
    return { p: p, t: t };
  }

  function operar(A, B, op) {
    A = arr(A); B = arr(B);
    if (!A.length && !B.length) return [];
    if (!B.length) return op === "inter" ? [] : clonar(A);
    if (!A.length) return op === "uniao" ? clonar(B) : [];
    var EA = arestas(A), EB = arestas(B), PA = pedacos(EA, EB), PB = pedacos(EB, EA), E = [];
    PA.forEach(function (e) {
      var m = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2], c = localizar(m, [e.b[0] - e.a[0], e.b[1] - e.a[1]], EB);
      if (guardar(op, true, c)) E.push({ a: e.a, b: e.b, tag: e.tag });
    });
    PB.forEach(function (e) {
      var m = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2], c = localizar(m, [e.b[0] - e.a[0], e.b[1] - e.a[1]], EA);
      if (guardar(op, false, c)) E.push(op === "diferenca" ? { a: e.b, b: e.a, tag: e.tag } : { a: e.a, b: e.b, tag: e.tag });
    });
    return montar(E);
  }
  function uniao(A, B) { return operar(A, B, "uniao"); }
  function intersecao(A, B) { return operar(A, B, "inter"); }
  function diferenca(A, B) { return operar(A, B, "diferenca"); }
  /* união de muitas regiões, em pares (a lista cresce devagar: o custo é de n·log n operações, não n²) */
  function uniaoLista(L) {
    var l = arr(L).filter(function (r) { return arr(r).length; });
    if (!l.length) return [];
    while (l.length > 1) { var nx = [], i; for (i = 0; i < l.length; i += 2) nx.push(i + 1 < l.length ? uniao(l[i], l[i + 1]) : l[i]); l = nx; }
    return l[0];
  }

  /* ---------- região a partir de triângulos (declividade): as arestas internas se anulam ---------- */
  function deTriangulos(tris, tag) {
    var E = [];
    arr(tris).forEach(function (t) {
      var a = anel([t[0], t[1], t[2]], tag), n = a.p.length, i;
      if (n < 3) return;
      for (i = 0; i < n; i++) E.push({ a: a.p[i], b: a.p[(i + 1) % n], tag: tag });
    });
    return montar(E);
  }

  /* ---------- ponto dentro / distância ---------- */
  function contem(R, x, z) { return localizar([x, z], [1, 0], arestas(R)) !== 0; }
  function distSeg(px, pz, a, b) {
    var ex = b[0] - a[0], ez = b[1] - a[1], L2 = ex * ex + ez * ez, t = L2 > 0 ? Math.max(0, Math.min(1, ((px - a[0]) * ex + (pz - a[1]) * ez) / L2)) : 0;
    return Math.sqrt(Math.pow(a[0] + ex * t - px, 2) + Math.pow(a[1] + ez * t - pz, 2));
  }
  function distPolilinha(px, pz, pts) { var d = Infinity, i; for (i = 0; i + 1 < pts.length; i++) d = Math.min(d, distSeg(px, pz, pts[i], pts[i + 1])); return d; }

  /* ---------- buffer de polilinha (faixa de rio, rua, rodovia) ---------- */
  /* pts [[x,z]]; d = meia-largura (m). Pontas retas (a faixa de um rio acaba onde o rio acaba); nos vértices de dobra:
     "bisel" (triângulo: não passa de d, o que serve à rua) ou "redondo" (polígono de 16 lados CIRCUNSCRITO ao círculo de raio d: fica até 2 % mais largo
     que d só ao redor do vértice, nunca mais estreito — para uma APP isso é o lado seguro). */
  function buffer(pts, d, opc) {
    opc = opc || {};
    var P = [], tag = opc.tag == null ? "" : opc.tag, juncao = opc.juncao === "redondo" ? "redondo" : "bisel", pecas = [], i;
    arr(pts).forEach(function (q) { var a = Array.isArray(q) ? [+q[0], +q[1]] : [+q.x, +q.z]; var u = P[P.length - 1]; if (fin(a[0]) && fin(a[1]) && (!u || Math.abs(u[0] - a[0]) + Math.abs(u[1] - a[1]) > 1e-9)) P.push(a); });
    if (P.length < 2 || !(d > 0)) return [];
    function nrm(a, b) { var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); return [-dz / L, dx / L, dx / L, dz / L]; }
    for (i = 0; i + 1 < P.length; i++) {
      var a = P[i], b = P[i + 1], n = nrm(a, b);
      var r = regiao([[a[0] + n[0] * d, a[1] + n[1] * d], [b[0] + n[0] * d, b[1] + n[1] * d], [b[0] - n[0] * d, b[1] - n[1] * d], [a[0] - n[0] * d, a[1] - n[1] * d]], tag);
      if (r.length) pecas.push(r);
    }
    for (i = 1; i + 1 < P.length; i++) {
      var n1 = nrm(P[i - 1], P[i]), n2 = nrm(P[i], P[i + 1]), v = P[i], giro = cruz(n1[2], n1[3], n2[2], n2[3]);
      if (Math.abs(giro) < 0.0087) continue;   /* menos de 0,5° */
      if (juncao === "redondo") {
        var N = 16, R = d / Math.cos(PI / N), pol = [], k;
        for (k = 0; k < N; k++) pol.push([v[0] + R * Math.cos(2 * PI * (k + 0.5) / N), v[1] + R * Math.sin(2 * PI * (k + 0.5) / N)]);
        pecas.push(regiao(pol, tag));
      } else {
        var s = giro > 0 ? -1 : 1;   /* o lado de fora da curva */
        var tri = regiao([[v[0], v[1]], [v[0] + s * n1[0] * d, v[1] + s * n1[1] * d], [v[0] + s * n2[0] * d, v[1] + s * n2[1] * d]], tag);
        if (tri.length) pecas.push(tri);
      }
    }
    return uniaoLista(pecas);
  }

  /* Douglas–Peucker (a polilinha do eixo vem de 1 em 1 m; para a faixa basta o que muda de direção) */
  function simplificar(pts, tol) {
    var P = arr(pts).map(function (q) { return Array.isArray(q) ? [+q[0], +q[1]] : [+q.x, +q.z]; });
    if (P.length < 3) return P;
    var keep = new Array(P.length), i; for (i = 0; i < P.length; i++) keep[i] = false; keep[0] = keep[P.length - 1] = true;
    (function rec(a, b) {
      var md = 0, mi = -1, k;
      for (k = a + 1; k < b; k++) { var dd = distSeg(P[k][0], P[k][1], P[a], P[b]); if (dd > md) { md = dd; mi = k; } }
      if (md > tol && mi >= 0) { keep[mi] = true; rec(a, mi); rec(mi, b); }
    })(0, P.length - 1);
    return P.filter(function (q, j) { return keep[j]; });
  }

  var InfLoteRegiao = { VERSAO: 1, EPS: EPS, anel: anel, regiao: regiao, area: area, areaPts: areaPts, perimetro: perimetro, perimetroPts: perimetroPts, clonar: clonar, arestas: arestas, caixa: caixa, centroide: centroide,
    uniao: uniao, intersecao: intersecao, diferenca: diferenca, uniaoLista: uniaoLista, deTriangulos: deTriangulos, contem: contem, distSeg: distSeg, distPolilinha: distPolilinha,
    buffer: buffer, simplificar: simplificar, inverter: inverter, limpar: limpar };
  global.InfLoteRegiao = InfLoteRegiao;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLoteRegiao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
