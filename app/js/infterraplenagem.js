/* =====================================================================
 * infterraplenagem.js — TERRAPLENAGEM, ETAPA 1 (NativBIM Infra): TALUDE
 * até o terreno + volumes EXATOS + cota de equilíbrio + seções e notas
 * de serviço. Motor PURO (ES5, Node-testável); a tela é js/bimterrenoui.js
 * e o motor do terreno que o chama é js/bimterreno.js (P11).
 *
 * O MÉTODO (é dinheiro, por isso escrito aqui)
 *  1. CRISTA. O contorno da plataforma é densificado no `espacamento` e
 *     recebe um ponto EXTRA onde d = terreno − h troca de sinal (troca
 *     corte↔aterro: ali o talude tem comprimento zero).
 *  2. RAIOS saindo para fora. Meio de aresta: a normal da aresta. Canto
 *     CONVEXO: leque de raios da normal da aresta que chega até a da que
 *     sai (passo ≤ passoLeque, as duas normais entram). Canto CÔNCAVO: um
 *     raio na bissetriz, com a inclinação horizontal efetiva m/cos(α/2)
 *     (α = giro entre as normais) — fica na interseção dos dois planos.
 *  3. Cada raio: d>0 (corte) o projeto SOBE a 1/corteH; d<0 (aterro) DESCE a
 *     1/aterroH (H:V = metros horizontais por 1 m vertical). Banqueta: a
 *     cada `alturaH` de desnível, um trecho horizontal de `largura`. O PÉ é
 *     onde terreno(p(t)) = projeto(t): passos de espacamento/2 até trocar
 *     de sinal, bissecção e fecho linear (exato no trecho linear). Saiu do
 *     terreno medido sem cruzar: pé na borda + aviso.
 *  4. MALHA do talude: faixas entre raios vizinhos (cada raio é uma polilinha
 *     crista → banquetas → pé; costura pelo parâmetro normalizado, com os
 *     vértices extras de uma e de outra), triângulos planos. No leque a
 *     crista é a mesma: sai um triângulo por setor.
 *  5. VOLUME EXATO. Plataforma = BimTerreno.corteAterro (prismas sobre a
 *     triangulação). Talude: para cada triângulo da malha, o MESMO princípio
 *     generalizado — d = plano do terreno − plano do triângulo (linear);
 *     triângulo do terreno ∩ triângulo do talude por recorte convexo-convexo;
 *     ∫ d dA = área × d(centroide), separado em Q+ (corte) e Q− (aterro).
 *     Sem grade, sem amostragem: o número depende só da malha e dos pontos.
 *     (O talude do leque é por CORDAS — triângulos —, não por arcos.)
 *  6. SUPERFÍCIE FINAL: o terreno recortado EXATAMENTE na linha do pé (cada
 *     triângulo do terreno menos o polígono do pé, em peças convexas) + a
 *     plataforma + o talude. Fecha sem buraco nem sobreposição.
 *  7. SEÇÕES: eixo = direção do lado mais longo do retângulo mínimo da
 *     plataforma; seções perpendiculares a cada `passoSecao`, de pé a pé; o
 *     terreno e o projeto são lineares por trecho ao longo da linha, então
 *     a área de corte e de aterro da seção é EXATA. O volume por médias das
 *     áreas, V = (A1 + A2)/2 · L, só é exato onde a área varia linearmente:
 *     os leques dos cantos e as pontas fogem disso — a diferença para o
 *     volume exato sai no relatório.
 *  8. EQUILÍBRIO: bissecção em h para corte − Fh·aterro = 0 (com talude).
 *
 * VALORES INICIAIS de inclinação (corte 1,0 e aterro 1,5 H:V) são "valor
 * inicial usual de projeto — confirmar com a geotecnia"; não são norma.
 * Estabilidade do talude NÃO é verificada aqui (vira pendência).
 *
 * Coordenadas: planta (x, z) da cena e cota y. Pontos internos [x, z, y];
 * triângulos de saída em coordenadas da cena [x, y, z].
 * Teste: node tools/test-infterraplenagem.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function BT() { return global.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function ptXZ(p) { return Array.isArray(p) ? [Number(p[0]), Number(p[1])] : [Number(p.x), Number(p.z)]; }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var PADROES = { corteH: 1.0, aterroH: 1.5, passoLeque: 15, espacamento: 1, passoSecao: 10, fh: 1 };
  var LIMITES = { incl: [0.1, 20], bAlturaH: [0.5, 50], bLargura: [0.1, 20], passoLeque: [1, 45], espacamento: [0.1, 10], fh: [0.3, 3], vegetal: [0, 2], passoSecao: [1, 500] };
  var EPS_D = 1e-9;

  /* os parâmetros do talude, com padrão e limite (entrada de uma op, de uma tela ou de um teste) */
  function normTalude(t) {
    if (!t) t = { ativo: false };
    function lim(v, d, L) { var x = num(v, d); return x < L[0] ? L[0] : (x > L[1] ? L[1] : x); }
    var bAltura = num(t.bAlturaH != null ? t.bAlturaH : (t.banqueta && t.banqueta.alturaH), 0), bLarg = num(t.bLargura != null ? t.bLargura : (t.banqueta && t.banqueta.largura), 0);
    var temB = bAltura > 0 && bLarg > 0;
    return { ativo: t.ativo !== false && t.ativo !== 0 && t.ativo !== "", corteH: lim(t.corteH, PADROES.corteH, LIMITES.incl), aterroH: lim(t.aterroH, PADROES.aterroH, LIMITES.incl),
             bAlturaH: temB ? lim(bAltura, 0, LIMITES.bAlturaH) : 0, bLargura: temB ? lim(bLarg, 0, LIMITES.bLargura) : 0,
             passoLeque: lim(t.passoLeque, PADROES.passoLeque, LIMITES.passoLeque), espacamento: lim(t.espacamento, PADROES.espacamento, LIMITES.espacamento) };
  }

  /* ------------------------------------------------------------ geometria */
  function plano3(A, Bp, C) {   /* y = a + b·x + c·z a partir de três [x, z, y] */
    var D = (Bp[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (Bp[1] - A[1]);
    if (Math.abs(D) < 1e-15) return null;
    var b = ((Bp[2] - A[2]) * (C[1] - A[1]) - (C[2] - A[2]) * (Bp[1] - A[1])) / D;
    var c = ((C[2] - A[2]) * (Bp[0] - A[0]) - (Bp[2] - A[2]) * (C[0] - A[0])) / D;
    return { a: A[2] - b * A[0] - c * A[1], b: b, c: c };
  }
  function area2(a, b, c) { return ((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2; }
  function area3(a, b, c) {   /* área real do triângulo [x, z, y] */
    var ux = b[0] - a[0], uz = b[1] - a[1], uy = b[2] - a[2], vx = c[0] - a[0], vz = c[1] - a[1], vy = c[2] - a[2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    return Math.sqrt(nx * nx + ny * ny + nz * nz) / 2;
  }
  function segCruza(a, b, c, d) {
    function o(p, q, r) { var v = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return Math.abs(v) < 1e-12 ? 0 : (v > 0 ? 1 : -1); }
    var o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
    return o1 !== o2 && o3 !== o4 && o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0;
  }
  function simples(P) {
    var n = P.length;
    for (var i = 0; i < n; i++) for (var j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      if (segCruza(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) return false;
    }
    return true;
  }
  function semRepetidos(P, tol) {
    var out = [];
    P.forEach(function (q) { var u = out[out.length - 1]; if (!u || Math.abs(u[0] - q[0]) > tol || Math.abs(u[1] - q[1]) > tol) out.push(q); });
    while (out.length > 1 && Math.abs(out[0][0] - out[out.length - 1][0]) <= tol && Math.abs(out[0][1] - out[out.length - 1][1]) <= tol) out.pop();
    return out;
  }
  function dentroTri(p, a, b, c) {   /* dentro OU NA BORDA (anti-horário): um vértice sobre a diagonal também impede a orelha */
    var e = -1e-12;
    return area2(a, b, p) > e && area2(b, c, p) > e && area2(c, a, p) > e;
  }
  /* ORELHAS: triangula um polígono simples anti-horário [[x, z]] → [[i, j, k]] (null se não for simples) */
  function triangular(P) {
    var n = P.length, V = [], tris = [], i;
    for (i = 0; i < n; i++) V.push(i);
    var guarda = 0, lim = n * n + 50;
    while (V.length > 3 && guarda++ < lim) {
      var feito = false;
      for (var a = 0; a < V.length; a++) {
        var ip = V[(a - 1 + V.length) % V.length], ic = V[a], iq = V[(a + 1) % V.length];
        var p = P[ip], c = P[ic], q = P[iq], cr = area2(p, c, q);
        if (Math.abs(cr) <= 1e-12) { V.splice(a, 1); feito = true; break; }   /* colinear (ou espinho): sai sem triângulo */
        if (cr < 0) continue;   /* reflexo */
        var tem = false;
        for (var k = 0; k < V.length && !tem; k++) {
          var iv = V[k]; if (iv === ip || iv === ic || iv === iq) continue;
          var v = P[iv];
          if ((v[0] === p[0] && v[1] === p[1]) || (v[0] === c[0] && v[1] === c[1]) || (v[0] === q[0] && v[1] === q[1])) continue;
          if (dentroTri(v, p, c, q)) tem = true;
        }
        if (tem) continue;
        tris.push([ip, ic, iq]); V.splice(a, 1); feito = true; break;
      }
      if (!feito) return null;
    }
    if (V.length === 3 && Math.abs(area2(P[V[0]], P[V[1]], P[V[2]])) > 1e-12) tris.push([V[0], V[1], V[2]]);
    return tris;
  }

  /* terreno: triângulos candidatos numa caixa, pela grade da superfície (S._g) */
  function candTri(S, x0, z0, x1, z1) {
    var G = S._g, out = [], seen = {};
    var imax = Math.floor((G.caixa[2] - G.x0) / G.cx) + 1, jmax = Math.floor((G.caixa[3] - G.z0) / G.cz) + 1;
    var i0 = Math.max(0, Math.floor((x0 - G.x0) / G.cx)), i1 = Math.min(imax, Math.floor((x1 - G.x0) / G.cx));
    var j0 = Math.max(0, Math.floor((z0 - G.z0) / G.cz)), j1 = Math.min(jmax, Math.floor((z1 - G.z0) / G.cz));
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
      var ks = G.g[i + "|" + j]; if (!ks) continue;
      for (var n = 0; n < ks.length; n++) { var k = ks[n]; if (!seen[k]) { seen[k] = 1; out.push(k); } }
    }
    return out;
  }
  function triXZ(S, k) { var t = S.T[k]; return [[S.P[t[0]][0], S.P[t[0]][1]], [S.P[t[1]][0], S.P[t[1]][1]], [S.P[t[2]][0], S.P[t[2]][1]]]; }

  /* ------------------------------------------------------------- RAIOS */
  function tipoDe(d) { if (d == null) return "fora"; return d > EPS_D ? "corte" : (d < -EPS_D ? "aterro" : "zero"); }

  /* a crista densificada de uma aresta: pontos interiores [{x, z, d}] (com o ponto de troca de sinal inserido) */
  function arestaPontos(S, B, a, b, dA, dB, h, esp) {
    var L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), n = Math.max(1, Math.ceil(L / esp - 1e-9));
    function em(f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
    function dEm(f) { var q = em(f), y = B.cota(S, q[0], q[1]); return y == null ? null : y - h; }
    var amos = [{ f: 0, d: dA }], j;
    for (j = 1; j < n; j++) amos.push({ f: j / n, d: dEm(j / n) });
    amos.push({ f: 1, d: dB });
    var out = [];
    for (j = 1; j < amos.length; j++) {
      var s0 = amos[j - 1], s1 = amos[j];
      if (s0.d != null && s1.d != null && Math.abs(s0.d) > EPS_D && Math.abs(s1.d) > EPS_D && s0.d * s1.d < 0) {
        var lo = s0.f, hi = s1.f, dlo = s0.d;
        for (var it = 0; it < 60 && hi - lo > 1e-12; it++) {
          var mid = (lo + hi) / 2, dm = dEm(mid);
          if (dm == null) break;
          if (Math.abs(dm) <= EPS_D) { lo = hi = mid; break; }
          if (dm * dlo < 0) hi = mid; else { lo = mid; dlo = dm; }
        }
        var fz = (lo + hi) / 2, qz = em(fz);
        out.push({ x: qz[0], z: qz[1], d: 0 });
      }
      if (j < amos.length - 1) out.push({ x: em(s1.f)[0], z: em(s1.f)[1], d: s1.d });
    }
    return out;
  }

  /* o desnível (vertical) a t metros da crista, com banqueta */
  function fazDrop(mEf, tal) {
    var Hb = tal.bAlturaH, W = tal.bLargura, run = Hb * mEf, P = run + W;
    return {
      run: run, P: P,
      drop: function (t) {
        if (!(Hb > 0)) return t / mEf;
        var k = Math.floor(t / P + 1e-12), r = t - k * P;
        return k * Hb + Math.min(r, run) / mEf;
      },
      vertices: function (tf) {
        var out = []; if (!(Hb > 0)) return out;
        for (var k = 0; k < 100000; k++) {
          var t1 = k * P + run, t2 = (k + 1) * P;
          if (t1 >= tf - 1e-9) break; out.push(t1);
          if (t2 >= tf - 1e-9) break; out.push(t2);
        }
        return out;
      }
    };
  }

  /* lança um raio até o terreno. → { pts:[[x, z, y]], tf, drop, saiu, semPe } */
  function lancar(S, B, r, h, tal, tMax, avisos) {
    var o = { pts: [[r.x, r.z, h]], tf: 0, drop: 0, saiu: false, semPe: false };
    if (r.tipo !== "corte" && r.tipo !== "aterro") return o;
    var sg = r.tipo === "corte" ? 1 : -1, m = r.tipo === "corte" ? tal.corteH : tal.aterroH, mEf = m / (r.cosMeio || 1);
    var D = fazDrop(mEf, tal);
    function proj(t) { return h + sg * D.drop(t); }
    function g(t) { var y = B.cota(S, r.x + r.dx * t, r.z + r.dz * t); return y == null ? null : sg * (y - proj(t)); }
    var passo = Math.max(tal.espacamento / 2, 0.05), lo = 0, glo = sg * r.d, t = 0, k = 0, tf = null, gt;
    while (k++ < 200000) {
      t = lo + passo; if (t > tMax) { t = tMax; }
      gt = g(t);
      if (gt == null) {   /* saiu do terreno medido: a borda por bissecção */
        var a0 = lo, b0 = t;
        for (var i0 = 0; i0 < 60 && b0 - a0 > 1e-9; i0++) { var md = (a0 + b0) / 2; if (g(md) == null) b0 = md; else a0 = md; }
        tf = a0; o.saiu = true; break;
      }
      if (gt <= 0) {
        var a1 = lo, b1 = t, ga = glo, gb = gt;
        for (var i1 = 0; i1 < 60 && b1 - a1 > 1e-7; i1++) { var m1 = (a1 + b1) / 2, gm = g(m1); if (gm == null) break; if (gm <= 0) { b1 = m1; gb = gm; } else { a1 = m1; ga = gm; } }
        tf = ga - gb !== 0 ? a1 + ga / (ga - gb) * (b1 - a1) : a1;   /* fecho linear (exato no trecho linear) */
        break;
      }
      lo = t; glo = gt;
      if (t >= tMax) { tf = t; o.semPe = true; break; }
    }
    if (tf == null) { tf = lo; o.semPe = true; }
    if (tf < 0) tf = 0;
    D.vertices(tf).forEach(function (tv) { o.pts.push([r.x + r.dx * tv, r.z + r.dz * tv, proj(tv)]); });
    o.pts.push([r.x + r.dx * tf, r.z + r.dz * tf, proj(tf)]);
    o.tf = tf; o.drop = D.drop(tf);
    if (o.saiu) avisos.saiu++;
    if (o.semPe) avisos.semPe++;
    return o;
  }

  /* a lista de raios em volta do contorno (anti-horário) */
  function montarRaios(S, B, P, h, tal, avisos) {
    var n = P.length, rays = [], norms = [], i, cv = [], elen = [];
    var stepRad = tal.passoLeque * Math.PI / 180;
    for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); norms.push([dz / L, -dx / L]); elen.push(L); }
    var dv = [];
    for (i = 0; i < n; i++) { var y = B.cota(S, P[i][0], P[i][1]); dv.push(y == null ? null : y - h); }
    function raio(x, z, nx, nz, d, extra) { var r = { x: x, z: z, dx: nx, dz: nz, d: d, tipo: tipoDe(d), cosMeio: 1 }; if (extra) for (var k in extra) r[k] = extra[k]; return r; }
    for (i = 0; i < n; i++) {
      var e0 = (i - 1 + n) % n, nin = norms[e0], nout = norms[i];
      var cr = nin[0] * nout[1] - nin[1] * nout[0], dt = nin[0] * nout[0] + nin[1] * nout[1], al = Math.atan2(cr, dt);
      if (al > 1e-9) {
        var ks = Math.max(1, Math.ceil(al / stepRad - 1e-9));
        for (var j = 0; j <= ks; j++) {
          var th = al * j / ks, c = Math.cos(th), s = Math.sin(th);
          rays.push(raio(P[i][0], P[i][1], nin[0] * c - nin[1] * s, nin[0] * s + nin[1] * c, dv[i], { leque: true }));
        }
      } else if (al < -1e-9) {
        var bx = nin[0] + nout[0], bz = nin[1] + nout[1], bl = Math.sqrt(bx * bx + bz * bz);
        cv[i] = Math.tan(-al / 2);
        rays.push(raio(P[i][0], P[i][1], bx / bl, bz / bl, dv[i], { cosMeio: bl / 2, concavo: true }));
      } else rays.push(raio(P[i][0], P[i][1], nout[0], nout[1], dv[i]));
      var mids = arestaPontos(S, B, P[i], P[(i + 1) % n], dv[i], dv[(i + 1) % n], h, tal.espacamento);
      mids.forEach(function (q) { rays.push(raio(q.x, q.z, nout[0], nout[1], q.d, { ed: i, s: Math.sqrt(Math.pow(q.x - P[i][0], 2) + Math.pow(q.z - P[i][1], 2)) })); });
    }
    rays.cv = cv; rays.elen = elen;
    return rays;
  }

  /* ------------------------------------------------------------- MALHA */
  function paramIdx(n) { var u = []; for (var i = 0; i < n; i++) u.push(n > 1 ? i / (n - 1) : 0); return u; }
  function paramArco(poly) {
    var c = [0], i;
    for (i = 1; i < poly.length; i++) { var a = poly[i - 1], b = poly[i]; c.push(c[i - 1] + Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2) + Math.pow(b[2] - a[2], 2))); }
    var T = c[c.length - 1], u = [];
    for (i = 0; i < c.length; i++) u.push(T > 0 ? c[i] / T : 0);
    return u;
  }
  function avalia(poly, us, u) {
    if (poly.length === 1) return poly[0];
    for (var i = 0; i + 1 < poly.length; i++) {
      if (u <= us[i + 1] + 1e-12) {
        var d = us[i + 1] - us[i], f = d > 0 ? (u - us[i]) / d : 0; if (f < 0) f = 0; if (f > 1) f = 1;
        var a = poly[i], b = poly[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
      }
    }
    return poly[poly.length - 1];
  }
  /* costura duas polilinhas → triângulos [[p, q, r]] com p = [x, z, y] */
  function costurar(A, Bp) {
    var ua, ub;
    if (A.length === Bp.length) { ua = paramIdx(A.length); ub = ua; } else { ua = paramArco(A); ub = paramArco(Bp); }
    var U = ua.concat(ub).sort(function (x, y) { return x - y; }), us = [];
    U.forEach(function (u) { if (!us.length || u - us[us.length - 1] > 1e-9) us.push(u); });
    var out = [];
    for (var i = 0; i + 1 < us.length; i++) {
      var a0 = avalia(A, ua, us[i]), a1 = avalia(A, ua, us[i + 1]), b0 = avalia(Bp, ub, us[i]), b1 = avalia(Bp, ub, us[i + 1]);
      out.push([a0, b0, b1]); out.push([a0, b1, a1]);
    }
    return out;
  }
  function ccwTri(t) { return area2(t[0], t[1], t[2]) >= 0 ? t : [t[0], t[2], t[1]]; }

  /* ----------------------------------------------------------- VOLUMES */
  /* INF-NBR: alturas maximas do corte e do aterro (talude por raio, ja em ahC/ahA, e os vertices do terreno DENTRO da plataforma) e a especificacao do aterro (NBR 5681:2015) /
   * corte acima de 5,00 m sem patamar (NBR 9061:1985 7.3.4). O corte acima de 5 m acusa mesmo sem talude ativo (a plataforma sozinha pode ser funda). */
  function avaliarSolo(res, S, P, h, ahC, ahA, tal) {
    function dentroP(x, z, Q) { var d = false, a, b; for (a = 0, b = Q.length - 1; a < Q.length; b = a++) if (((Q[a][1] > z) !== (Q[b][1] > z)) && (x < (Q[b][0] - Q[a][0]) * (z - Q[a][1]) / (Q[b][1] - Q[a][1]) + Q[a][0])) d = !d; return d; }
    var k9;
    for (k9 = 0; k9 < S.P.length; k9++) { var pp = S.P[k9]; if (dentroP(pp[0], pp[1], P)) { if (pp[2] - h > ahC) ahC = pp[2] - h; if (h - pp[2] > ahA) ahA = h - pp[2]; } }
    res.alturaMaxCorte = ahC; res.alturaMaxAterro = ahA;
    var NBS = global.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (e) { return null; } })() : null);
    if (NBS) {
      res.especAterro = NBS.especAterro(res.aterro, ahA);
      if (res.especAterro && res.especAterro.aviso) res.avisos.push("Aterro: " + res.especAterro.aviso);
      var av9061 = NBS.avisoCorte(ahC, tal && tal.bAlturaH > 0); if (av9061) res.avisos.push("Corte: " + av9061);
    }
  }
  /* uma lista de triângulos de projeto [[x, z, y]×3] contra o terreno → { corte, aterro, areaCorte, areaAterro } */
  /* volume e centroide do VOLUME (não da área) de um polígono convexo [[x, z]] onde a altura d é linear: ∫d dA, ∫d·x dA, ∫d·z dA.
     Por triângulo (leque), com d_i nos vértices: ∫ d dA = A/3·Σd; ∫ d·x dA = A/12·(Σ d_i x_i + Σd · Σx). */
  function volCentroide(Q, dfun) {
    var V = 0, Vx = 0, Vz = 0, c0 = Q[0], d0 = dfun(c0);
    for (var i = 1; i + 1 < Q.length; i++) {
      var a = Q[i], b = Q[i + 1], A = area2(c0, a, b); if (!(A > 0)) continue;
      var da = dfun(a), db = dfun(b), sd = d0 + da + db;
      V += A / 3 * sd;
      Vx += A / 12 * (d0 * c0[0] + da * a[0] + db * b[0] + sd * (c0[0] + a[0] + b[0]));
      Vz += A / 12 * (d0 * c0[1] + da * a[1] + db * b[1] + sd * (c0[1] + a[1] + b[1]));
    }
    return { v: V, x: V > 0 ? Vx / V : 0, z: V > 0 ? Vz / V : 0 };
  }
  /* opts.coletar = [] recebe uma peça por (triângulo do projeto × triângulo do terreno × sinal): { s: 1 corte | -1 aterro, v, x, z } (para o transporte, Brückner de área) */
  function volumeTris(S, B, tris, opts) {
    var col = opts && opts.coletar;
    var r = { corte: 0, aterro: 0, areaCorte: 0, areaAterro: 0 };
    tris.forEach(function (t0) {
      var t = ccwTri(t0), A = [t[0][0], t[0][1]], Bq = [t[1][0], t[1][1]], C = [t[2][0], t[2][1]];
      if (!(area2(A, Bq, C) > 1e-12)) return;
      var pt = plano3(t[0], t[1], t[2]); if (!pt) return;
      var x0 = Math.min(A[0], Bq[0], C[0]), x1 = Math.max(A[0], Bq[0], C[0]), z0 = Math.min(A[1], Bq[1], C[1]), z1 = Math.max(A[1], Bq[1], C[1]);
      var cs = candTri(S, x0, z0, x1, z1), T2 = [A, Bq, C];
      for (var n = 0; n < cs.length; n++) {
        var k = cs[n], Tk = triXZ(S, k), Q = B.cortarConvexo(T2, Tk);
        if (Q.length < 3) continue;
        var mq = B.momentos(Q); if (!(mq.a > 1e-14)) continue;
        var pl = B.plano(S, k);
        var d = function (p) { return (pl.a + pl.b * p[0] + pl.c * p[1]) - (pt.a + pt.b * p[0] + pt.c * p[1]); };
        var Qp = B.cortarSemiplano(Q, d), Qn = B.cortarSemiplano(Q, function (p) { return -d(p); });
        var mp = Qp.length >= 3 ? B.momentos(Qp) : { a: 0 }, mn = Qn.length >= 3 ? B.momentos(Qn) : { a: 0 };
        if (mp.a > 0) { r.corte += mp.a * Math.max(0, d([mp.cx, mp.cz])); r.areaCorte += mp.a; if (col) { var vc = volCentroide(Qp, d); if (vc.v > 1e-12) col.push({ s: 1, v: vc.v, x: vc.x, z: vc.z }); } }
        if (mn.a > 0) { r.aterro += mn.a * Math.max(0, -d([mn.cx, mn.cz])); r.areaAterro += mn.a; if (col) { var vn = volCentroide(Qn, function (p) { return -d(p); }); if (vn.v > 1e-12) col.push({ s: -1, v: vn.v, x: vn.x, z: vn.z }); } }
      }
    });
    return r;
  }

  /* as peças de volume (com o centroide do volume) da plataforma + talude, para o transporte (js/infterrabruckner.js) */
  function coletarPecas(S, B, P, h, taludeTris) {
    var col = [], pt = triangular(P), pl = [];
    if (pt) pt.forEach(function (t) { pl.push([[P[t[0]][0], P[t[0]][1], h], [P[t[1]][0], P[t[1]][1], h], [P[t[2]][0], P[t[2]][1], h]]); });
    volumeTris(S, B, pl, { coletar: col });
    if (taludeTris && taludeTris.length) volumeTris(S, B, taludeTris, { coletar: col });
    return col;
  }
  /* CORTE ACIMA DE UMA COTA e (só o talude): ∫ max(0, terreno − max(projeto, e)) dA — a mesma integração exata por triângulo do volumeTris.
     A divisão do corte por camada da sondagem usa a diferença corteAcima(e1) − corteAcima(e2) (a plataforma entra por BimTerreno.corteAterro). */
  function corteAcima(S, res, e) {
    var B = BT(), m = res && res._m, tot = 0; if (!m) return 0;
    m.tris.forEach(function (x) {
      var t = ccwTri(x.t), A = [t[0][0], t[0][1]], Bq = [t[1][0], t[1][1]], C = [t[2][0], t[2][1]];
      if (!(area2(A, Bq, C) > 1e-12)) return;
      var pt = plano3(t[0], t[1], t[2]); if (!pt) return;
      var cs = candTri(S, Math.min(A[0], Bq[0], C[0]), Math.min(A[1], Bq[1], C[1]), Math.max(A[0], Bq[0], C[0]), Math.max(A[1], Bq[1], C[1])), T2 = [A, Bq, C];
      for (var n = 0; n < cs.length; n++) {
        var k = cs[n], Q = B.cortarConvexo(T2, triXZ(S, k)); if (Q.length < 3) continue;
        var pl = B.plano(S, k);
        var yt = function (p) { return pl.a + pl.b * p[0] + pl.c * p[1]; }, yp = function (p) { return pt.a + pt.b * p[0] + pt.c * p[1]; };
        var Q1 = B.cortarSemiplano(B.cortarSemiplano(Q, function (p) { return yt(p) - yp(p); }), function (p) { return yt(p) - e; });
        if (Q1.length < 3) continue;
        var Qa = B.cortarSemiplano(Q1, function (p) { return yp(p) - e; }), Qb = B.cortarSemiplano(Q1, function (p) { return e - yp(p); });
        if (Qa.length >= 3) { var ma = B.momentos(Qa); if (ma.a > 0) tot += ma.a * Math.max(0, yt([ma.cx, ma.cz]) - yp([ma.cx, ma.cz])); }
        if (Qb.length >= 3) { var mb = B.momentos(Qb); if (mb.a > 0) tot += mb.a * Math.max(0, yt([mb.cx, mb.cz]) - e); }
      }
    });
    return tot;
  }

  /* ------------------------------------------------------------ CALCULAR
   * S superfície; contorno [[x, z]] ou [{x, z}] (anti-horário); h cota; talude (normTalude).
   * opts: leve (só volumes), fh, espessuraVegetal.  */
  function calcular(S, contorno, h, taludeIn, opts) {
    opts = opts || {};
    var B = BT(), tal = normTalude(taludeIn), P = B.validarContorno(arr(contorno).map(function (q) { var p = ptXZ(q); return { x: p[0], z: p[1] }; }));
    var res = { ok: false, ativo: !!tal.ativo, talude: tal, avisos: [], pendencias: [] };
    if (!P.ok) { res.avisos.push(P.motivo); return res; }
    P = P.pts;
    if (!S || !S.ok) { res.avisos.push("Sem terreno medido sob a plataforma."); return res; }
    var plat = B.corteAterro(S, P, h);
    res.plataforma = { corte: plat.corte, aterro: plat.aterro, areaCorte: plat.areaCorte, areaAterro: plat.areaAterro, areaFora: plat.areaFora };
    var zero = { corte: 0, aterro: 0, areaCorte: 0, areaAterro: 0 };
    if (!tal.ativo) {
      res.ok = true; res.taludeVol = zero; res.corte = plat.corte; res.aterro = plat.aterro; res.liquido = plat.corte - plat.aterro;
      res.areaTalude = 0; res.areaLimpeza = Math.abs(B.areaSinal(P)); res.alturaMax = 0; res.comprimentoCrista = perimetro(P); res.comprimentoPe = 0; res.pe = []; res.simples = true;
      avaliarSolo(res, S, P, h, 0, 0, tal);
      if (opts.pecas) res.pecas = coletarPecas(S, B, P, h, null);
      return res;
    }
    var av = { saiu: 0, semPe: 0 }, bx = S._g.caixa, diag = Math.sqrt(Math.pow(bx[2] - bx[0], 2) + Math.pow(bx[3] - bx[1], 2)) * 1.05 + 1;
    var rays = montarRaios(S, B, P, h, tal, av), feitos = rays.map(function (r) { return lancar(S, B, r, h, tal, diag, av); }), forAvisos = rays.filter(function (r) { return r.tipo === "fora"; }).length;
    /* CANTO CÔNCAVO: perto do vértice os raios de uma aresta cruzam o plano da vizinha (os dois taludes se sobrepõem); vale o plano até a
       bissetriz, que é a interseção dos dois planos — os raios dessa zona saem (s < pé × tan(α/2) a partir do vértice côncavo). */
    var cvx = rays.cv, elx = rays.elen, nP = P.length, manter = rays.map(function (r, k) {
      if (r.ed == null || r.tipo === "zero" || r.tipo === "fora") return true;
      var tf = feitos[k].tf, c0 = cvx[r.ed], c1 = cvx[(r.ed + 1) % nP];
      if (c0 && r.s < tf * c0 - 1e-9) return false;
      if (c1 && (elx[r.ed] - r.s) < tf * c1 - 1e-9) return false;
      return true;
    });
    rays = rays.filter(function (r, k) { return manter[k]; }); feitos = feitos.filter(function (r, k) { return manter[k]; });
    /* faixas */
    var tris = [], N = rays.length, i;
    for (i = 0; i < N; i++) {
      var A = feitos[i].pts, Bq = feitos[(i + 1) % N].pts, tipoA = rays[i].tipo, tipoB = rays[(i + 1) % N].tipo;
      costurar(A, Bq).forEach(function (t) { if (Math.abs(area2(t[0], t[1], t[2])) > 1e-12) tris.push({ t: t, ra: tipoA, rb: tipoB }); });
    }
    var vt = volumeTris(S, B, tris.map(function (x) { return x.t; }));
    res.taludeVol = vt;
    res.corte = plat.corte + vt.corte; res.aterro = plat.aterro + vt.aterro; res.liquido = res.corte - res.aterro;
    /* pé */
    var pe = semRepetidos(feitos.map(function (f) { var q = f.pts[f.pts.length - 1]; return [q[0], q[1]]; }), 1e-9);
    res.pe = pe; res.areaLimpeza = Math.abs(B.areaSinal(pe));
    res.comprimentoCrista = perimetro(P); res.comprimentoPe = perimetro(pe);
    var at = 0; tris.forEach(function (x) { at += area3(x.t[0], x.t[1], x.t[2]); });
    res.areaTalude = at;
    var am = 0; feitos.forEach(function (f) { if (f.drop > am) am = f.drop; }); res.alturaMax = am;
    /* INF-NBR: alturas maximas e especificacao do aterro (ver avaliarSolo) */
    var ahC = 0, ahA = 0;
    feitos.forEach(function (f, k) { var tp = rays[k].tipo; if (tp === "corte" && f.drop > ahC) ahC = f.drop; if (tp === "aterro" && f.drop > ahA) ahA = f.drop; });
    avaliarSolo(res, S, P, h, ahC, ahA, tal);
    res.ok = true;
    if (av.saiu) res.avisos.push("O talude sai do terreno medido em " + av.saiu + " raio(s): o pé ficou na borda do terreno.");
    if (av.semPe) res.avisos.push("O talude não encontra o terreno em " + av.semPe + " raio(s) (limite do terreno).");
    if (forAvisos) res.avisos.push("Parte do contorno está fora do terreno medido: sem talude ali.");
    if (plat.areaFora > 1e-6) res.avisos.push("Parte da plataforma está fora do terreno medido: " + fmt(plat.areaFora, 2) + " m².");
    res.pendencias.push("Estabilidade dos taludes não verificada (altura máxima " + fmt(am, 2) + " m) — verificar com a geotecnia");
    res.pendencias.push("Inclinações iniciais (corte " + fmt(tal.corteH, 2) + " H:V, aterro " + fmt(tal.aterroH, 2) + " H:V) são valor inicial usual de projeto — confirmar com a geotecnia");
    var fhIn = opts.fh != null && Number(opts.fh) > 0 ? Number(opts.fh) : null;
    res.fh = fhIn || PADROES.fh;
    if (!fhIn) res.pendencias.push("Fh não informado — informe com fonte (ensaio ou referência)");
    var ev = num(opts.espessuraVegetal, 0);
    res.vegetal = ev > 0 ? { espessura: ev, area: res.areaLimpeza, volume: res.areaLimpeza * ev } : null;
    if (opts.pecas) res.pecas = coletarPecas(S, B, P, h, tris.map(function (x) { return x.t; }));
    if (opts.leve) return res;
    res.simples = simples(pe) && pe.length >= 3;
    if (!res.simples) res.avisos.push("Os taludes se cruzam — revise o contorno");
    /* a geometria grande fica fora do JSON */
    var platTri = triangular(P), platTris = [];
    if (platTri) platTri.forEach(function (t) { platTris.push([[P[t[0]][0], P[t[0]][1], h], [P[t[1]][0], P[t[1]][1], h], [P[t[2]][0], P[t[2]][1], h]]); });
    Object.defineProperty(res, "_m", { value: { P: P, h: h, rays: rays, feitos: feitos, tris: tris, platTris: platTris }, enumerable: false, configurable: true });
    return res;
  }
  function perimetro(P) { var s = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); } return s; }

  /* -------------------------------------------------- SUPERFÍCIE FINAL
   * → { removidos:[k do terreno], terreno:[tri], plataforma:[tri], talude:[{tri, tipo}] }, tri = [x, y, z, x, y, z, x, y, z] (cena) */
  function flat(t) { return [t[0][0], t[0][2], t[0][1], t[1][0], t[1][2], t[1][1], t[2][0], t[2][2], t[2][1]]; }
  function superficieFinal(S, res) {
    var B = BT(), m = res && res._m; if (!m || !res.simples) return null;
    var pe = B.areaSinal(res.pe) < 0 ? res.pe.slice().reverse() : res.pe, ears = triangular(pe);
    if (!ears) return null;
    var earsP = ears.map(function (e) { return [pe[e[0]], pe[e[1]], pe[e[2]]]; });
    var bx = [Infinity, Infinity, -Infinity, -Infinity];
    pe.forEach(function (q) { if (q[0] < bx[0]) bx[0] = q[0]; if (q[1] < bx[1]) bx[1] = q[1]; if (q[0] > bx[2]) bx[2] = q[0]; if (q[1] > bx[3]) bx[3] = q[1]; });
    var cs = candTri(S, bx[0], bx[1], bx[2], bx[3]), out = { removidos: [], terreno: [], plataforma: [], talude: [] };
    var reg = {}, remSet = {}, pend = [];   /* pontos do recorte que caem no MEIO de uma aresta do terreno (para a vizinha ficar conforme) */
    var earsB = earsP.map(function (E) { return { E: E, eb: caixa2(E) }; });   /* a caixa de cada orelha do pé, UMA vez (antes era refeita a cada triângulo do terreno) */
    cs.forEach(function (k) {
      var T2 = triXZ(S, k), tb = caixa2(T2), cand = [];
      for (var ie = 0; ie < earsB.length; ie++) { var eq = earsB[ie].eb; if (!(tb[2] < eq[0] || tb[0] > eq[2] || tb[3] < eq[1] || tb[1] > eq[3])) cand.push(earsB[ie].E); }
      if (!cand.length) return;   /* nenhuma orelha do pé toca o triângulo: intacto */
      var pl = B.plano(S, k), lista = [T2];
      cand.forEach(function (E) {
        var eb = caixa2(E), nova = [];
        lista.forEach(function (Q) {
          var qb = caixa2(Q);
          if (qb[2] < eb[0] || qb[0] > eb[2] || qb[3] < eb[1] || qb[1] > eb[3]) { nova.push(Q); return; }
          subtrair(B, Q, E).forEach(function (pc) { nova.push(pc); });
        });
        lista = nova;
      });
      if (lista.length === 1 && lista[0] === T2) return;   /* intacto: fica na malha do terreno */
      if (lista.length === 1) {   /* o recorte devolveu o mesmo triângulo (só tocou o pé): também é intacto — senão a vizinha ganharia um ponto e a aresta ficaria em T */
        var Q1 = semRepetidos(lista[0], 1e-10), igual = Q1.length === 3 && Q1.every(function (q) { return T2.some(function (w) { return Math.abs(w[0] - q[0]) < 1e-9 && Math.abs(w[1] - q[1]) < 1e-9; }); });
        if (igual) return;
      }
      out.removidos.push(k); remSet[k] = 1;
      var tv = S.T[k];
      lista.forEach(function (Q) {
        var Qd = semRepetidos(Q, 1e-10); if (Qd.length < 3) return;
        Qd.forEach(function (q) {
          for (var e = 0; e < 3; e++) {
            var ia = tv[e], ib = tv[(e + 1) % 3], lo = Math.min(ia, ib), hi = Math.max(ia, ib), A0 = S.P[lo], B0 = S.P[hi];
            var ex = B0[0] - A0[0], ez = B0[1] - A0[1], L2 = ex * ex + ez * ez, u = ((q[0] - A0[0]) * ex + (q[1] - A0[1]) * ez) / L2;
            if (u <= 1e-9 || u >= 1 - 1e-9) continue;
            if (Math.abs((q[0] - A0[0]) * ez - (q[1] - A0[1]) * ex) / Math.sqrt(L2) > 1e-9) continue;
            var key = lo + "_" + hi, lst = reg[key] = reg[key] || [];
            if (!lst.some(function (w) { return Math.abs(w.u - u) < 1e-9; })) lst.push({ u: u, x: q[0], z: q[1] });
          }
        });
        pend.push({ Qd: Qd, pl: pl, tv: tv });
      });
    });
    /* as peças saem DEPOIS de conhecidos todos os pontos de aresta: cada aresta da peça que corre sobre uma aresta do terreno ganha os pontos que a peça da vizinha criou ali */
    pend.forEach(function (it) {
      var Qd = it.Qd, pl = it.pl, tv = it.tv, P2 = [], ins = false;
      function z(p) { return [p[0], p[1], pl.a + pl.b * p[0] + pl.c * p[1]]; }
      for (var i = 0; i < Qd.length; i++) {
        var a = Qd[i], b = Qd[(i + 1) % Qd.length], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, ex = [];
        P2.push(a);
        for (var e = 0; e < 3; e++) {
          var ia = tv[e], ib = tv[(e + 1) % 3], lst = reg[Math.min(ia, ib) + "_" + Math.max(ia, ib)]; if (!lst) continue;
          lst.forEach(function (w) {
            var u = ((w.x - a[0]) * dx + (w.z - a[1]) * dz) / L2;
            if (u <= 1e-9 || u >= 1 - 1e-9) return;
            if (Math.abs((w.x - a[0]) * dz - (w.z - a[1]) * dx) / Math.sqrt(L2) > 1e-9) return;
            if (!ex.some(function (y) { return Math.abs(y.u - u) < 1e-9; })) ex.push({ u: u, p: [w.x, w.z] });
          });
        }
        ex.sort(function (p, q) { return p.u - q.u; }).forEach(function (y) { P2.push(y.p); ins = true; });
      }
      if (!ins) {
        for (var i2 = 1; i2 + 1 < Qd.length; i2++) {
          var p0 = Qd[0], p1 = Qd[i2], p2 = Qd[i2 + 1]; if (Math.abs(area2(p0, p1, p2)) < 1e-12) continue;
          out.terreno.push(flat([z(p0), z(p1), z(p2)]));
        }
        return;
      }
      var cx = 0, cz = 0; Qd.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= Qd.length; cz /= Qd.length;   /* peça convexa: leque a partir do centro, sem triângulo degenerado */
      for (var i3 = 0; i3 < P2.length; i3++) {
        var q1 = P2[i3], q2 = P2[(i3 + 1) % P2.length]; if (Math.abs(area2([cx, cz], q1, q2)) < 1e-14) continue;
        out.terreno.push(flat([z([cx, cz]), z(q1), z(q2)]));
      }
    });
    /* a VIZINHA de um triângulo recortado ganha os pontos do recorte na aresta comum (malha conforme, sem aresta aberta): leque a partir do centro */
    var G = S._g, mg = Math.max(G.cx, G.cz) * 2;
    candTri(S, bx[0] - mg, bx[1] - mg, bx[2] + mg, bx[3] + mg).forEach(function (k) {
      if (remSet[k]) return;
      var tv = S.T[k], per = [], tem = false, e;
      for (e = 0; e < 3; e++) {
        var ia = tv[e], ib = tv[(e + 1) % 3], lo = Math.min(ia, ib), hi = Math.max(ia, ib), lst = reg[lo + "_" + hi], a0 = S.P[ia];
        per.push([a0[0], a0[1]]);
        if (lst && lst.length) {
          tem = true;
          var ord = lst.slice().sort(function (p, q) { return ia === lo ? p.u - q.u : q.u - p.u; });
          ord.forEach(function (w) { per.push([w.x, w.z]); });
        }
      }
      if (!tem) return;
      var pl = B.plano(S, k), cx = 0, cz = 0; per.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= per.length; cz /= per.length;
      var T3 = triXZ(S, k); cx = (T3[0][0] + T3[1][0] + T3[2][0]) / 3; cz = (T3[0][1] + T3[1][1] + T3[2][1]) / 3;
      function zz(p) { return [p[0], p[1], pl.a + pl.b * p[0] + pl.c * p[1]]; }
      out.removidos.push(k);
      for (var i = 0; i < per.length; i++) { var p1 = per[i], p2 = per[(i + 1) % per.length]; if (Math.abs(area2([cx, cz], p1, p2)) < 1e-14) continue; out.terreno.push(flat([zz([cx, cz]), zz(p1), zz(p2)])); }
    });
    m.platTris.forEach(function (t) { out.plataforma.push(flat(t)); });
    m.tris.forEach(function (x) {
      var tipo = x.ra === "corte" || x.rb === "corte" ? (x.ra === "aterro" || x.rb === "aterro" ? null : "corte") : "aterro";
      if (tipo == null) {   /* faixa entre um corte e um aterro: decide pelo projeto × terreno no centroide */
        var cx = (x.t[0][0] + x.t[1][0] + x.t[2][0]) / 3, cz = (x.t[0][1] + x.t[1][1] + x.t[2][1]) / 3, yt = B.cota(S, cx, cz), pj = plano3(x.t[0], x.t[1], x.t[2]);
        tipo = yt != null && pj && pj.a + pj.b * cx + pj.c * cz < yt ? "corte" : "aterro";
      }
      out.talude.push({ tri: flat(x.t), tipo: tipo });
    });
    soldar(out);
    /* ENROLAMENTO: o terreno intacto da cena sobe com a normal para cima (ordem k0,k2,k1); estas peças saíam viradas para baixo, e a planta 2D
       desenhava como silhueta (preto grosso) a fronteira entre as faces viradas para cima e as viradas para baixo. Aqui a normal sobe. */
    function inv(t) { return [t[0], t[1], t[2], t[6], t[7], t[8], t[3], t[4], t[5]]; }
    out.terreno = out.terreno.map(inv); out.plataforma = out.plataforma.map(inv);
    return out;
  }
  /* MALHA CONFORME: um vértice que cai no MEIO da aresta de outro triângulo (junção em T — as peças recortadas do terreno, o pé do talude)
     abre a aresta para quem extrai arestas da malha (a planta 2D desenhava um retângulo preto ali). Cada triângulo ganha os vértices
     que estão sobre as suas arestas e vira um leque a partir do centro; o vértice novo usa a altura do vértice encontrado. */
  function soldar(out) {
    var C = 2, H = {}, lotes = [out.terreno, out.plataforma, out.talude];
    function cel(v) { return Math.floor(v / C); }
    function kc(i, j) { return (i + 40000) * 80000 + (j + 40000); }   /* chave NUMÉRICA da célula (string concatenada pesava no coletor) */
    function tris(fn) { lotes.forEach(function (L, li) { L.forEach(function (x, i) { fn(li === 2 ? x.tri : x, L, i, li); }); }); }
    /* cada vértice entra UMA vez (o mesmo ponto é vértice de ~6 triângulos: sem isto a busca testava cada um 6 vezes); duplicata achada dentro da própria célula */
    tris(function (t) {
      for (var i = 0; i < 3; i++) {
        var px = t[3 * i], pz = t[3 * i + 2], k = kc(cel(px), cel(pz)), L = H[k] || (H[k] = []), dup = false;
        for (var q = 0; q < L.length; q++) if (Math.abs(L[q][0] - px) < 1e-7 && Math.abs(L[q][2] - pz) < 1e-7) { dup = true; break; }
        if (!dup) L.push([px, t[3 * i + 1], pz]);
      }
    });
    function sobre(t) {
      var per = [], tem = false;
      for (var i = 0; i < 3; i++) {
        var a = [t[3 * i], t[3 * i + 1], t[3 * i + 2]], b = [t[3 * ((i + 1) % 3)], t[3 * ((i + 1) % 3) + 1], t[3 * ((i + 1) % 3) + 2]];
        var dx = b[0] - a[0], dz = b[2] - a[2], L2 = dx * dx + dz * dz, Ln = Math.sqrt(L2), ach = [], vistos = {};
        per.push(a); if (L2 < 1e-18) continue;
        var n = Math.max(1, Math.ceil(Ln / C));   /* amostra a cada C: o vértice sobre a aresta fica a ≤ C/2 de uma amostra, dentro da vizinhança 3×3 de células de C */
        for (var s = 0; s <= n; s++) {
          var px = a[0] + dx * s / n, pz = a[2] + dz * s / n, ci = cel(px), cj = cel(pz);
          for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) {
            var kk = kc(ci + di, cj + dj); if (vistos[kk]) continue; vistos[kk] = 1;
            var Hk = H[kk]; if (!Hk) continue;
            for (var iw = 0; iw < Hk.length; iw++) {
              var w = Hk[iw], u = ((w[0] - a[0]) * dx + (w[2] - a[2]) * dz) / L2; if (u <= 1e-7 || u >= 1 - 1e-7) continue;
              if (Math.abs((w[0] - a[0]) * dz - (w[2] - a[2]) * dx) > 1e-6 * Ln) continue;
              var dup = false; for (var ia = 0; ia < ach.length; ia++) if (Math.abs(ach[ia].u - u) < 1e-7) { dup = true; break; }
              if (!dup) ach.push({ u: u, w: w });
            }
          }
        }
        ach.sort(function (p, q) { return p.u - q.u; }).forEach(function (y) { per.push(y.w); tem = true; });
      }
      return tem ? per : null;
    }
    lotes.forEach(function (L, li) {
      var nova = [];
      L.forEach(function (x) {
        var t = li === 2 ? x.tri : x, per = sobre(t);
        if (!per) { nova.push(x); return; }
        var cx = (t[0] + t[3] + t[6]) / 3, cz = (t[2] + t[5] + t[8]) / 3, ch = (t[1] + t[4] + t[7]) / 3, c = [cx, ch, cz];
        for (var i = 0; i < per.length; i++) {
          var p1 = per[i], p2 = per[(i + 1) % per.length];
          if (Math.abs((p1[0] - cx) * (p2[2] - cz) - (p2[0] - cx) * (p1[2] - cz)) < 1e-12) continue;
          var tn = [c[0], c[1], c[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]];
          nova.push(li === 2 ? { tri: tn, tipo: x.tipo } : tn);
        }
      });
      L.length = 0; nova.forEach(function (x) { L.push(x); });
    });
  }
  function caixa2(Q) { var b = [Infinity, Infinity, -Infinity, -Infinity]; Q.forEach(function (q) { if (q[0] < b[0]) b[0] = q[0]; if (q[1] < b[1]) b[1] = q[1]; if (q[0] > b[2]) b[2] = q[0]; if (q[1] > b[3]) b[3] = q[1]; }); return b; }
  /* Q (convexo) menos o convexo E (anti-horário) → peças convexas disjuntas */
  function subtrair(B, Q, E) {
    var pecas = [], resto = Q;
    for (var i = 0; i < 3 && resto.length >= 3; i++) {
      var a = E[i], b = E[(i + 1) % 3], ex = b[0] - a[0], ez = b[1] - a[1];
      var f = function (p) { return ex * (p[1] - a[1]) - ez * (p[0] - a[0]); };
      var fora = B.cortarSemiplano(resto, function (p) { return -f(p); });
      if (fora.length >= 3 && Math.abs(B.areaSinal(fora)) > 1e-12) pecas.push(fora);
      resto = B.cortarSemiplano(resto, f);
    }
    return pecas;
  }

  /* ---------------------------------------------------------- EQUILÍBRIO
   * h em que corte − Fh·aterro = 0 (com o talude do `talude`); null + motivo se não houver raiz. */
  function equilibrio(S, contorno, taludeIn, opts) {
    opts = opts || {};
    var fh = opts.fh != null && Number(opts.fh) > 0 ? Number(opts.fh) : 1;
    var tal = normTalude(taludeIn);
    function f(h) { var r = calcular(S, contorno, h, tal, { leve: true }); return r.ok ? r.corte - fh * r.aterro : null; }
    if (!S || !S.ok) return { ok: false, h: null, motivo: "Sem terreno medido." };
    var lo = S.zmin, hi = S.zmax, flo = f(lo), fhi = f(hi);
    if (flo == null || fhi == null) return { ok: false, h: null, motivo: "Contorno inválido." };
    if (Math.abs(flo) < 1e-9) return { ok: true, h: lo, f: flo, iter: 0 };
    if (Math.abs(fhi) < 1e-9) return { ok: true, h: hi, f: fhi, iter: 0 };
    if (flo * fhi > 0) return { ok: false, h: null, motivo: "Não há cota de equilíbrio entre a menor e a maior cota do terreno (corte − Fh·aterro não muda de sinal)." };
    var side = 0, hm = lo, fm = flo, it = 0;
    for (; it < 100; it++) {   /* Illinois (falsa posição com correção) — poucas avaliações */
      hm = (lo * fhi - hi * flo) / (fhi - flo);
      if (!(hm > Math.min(lo, hi) && hm < Math.max(lo, hi))) hm = (lo + hi) / 2;
      fm = f(hm);
      if (fm == null) return { ok: false, h: null, motivo: "Contorno inválido." };
      if (Math.abs(fm) < (opts.tol || 1e-6) || Math.abs(hi - lo) < 1e-10) break;
      if (fm * fhi > 0) { hi = hm; fhi = fm; if (side === -1) flo /= 2; side = -1; }
      else { lo = hm; flo = fm; if (side === 1) fhi /= 2; side = 1; }
    }
    return { ok: true, h: hm, f: fm, iter: it };
  }

  /* ------------------------------------------------- SEÇÕES E NOTAS */
  /* o eixo: direção do lado mais longo do retângulo mínimo (por aresta) → { x, z, ux, uz, comp, larg } */
  function eixoPadrao(P) {
    var best = null, n = P.length;
    for (var i = 0; i < n; i++) {
      var a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); if (L < 1e-9) continue;
      var ux = dx / L, uz = dz / L, wx = -uz, wz = ux, s0 = Infinity, s1 = -Infinity, t0 = Infinity, t1 = -Infinity;
      P.forEach(function (q) { var s = q[0] * ux + q[1] * uz, t = q[0] * wx + q[1] * wz; if (s < s0) s0 = s; if (s > s1) s1 = s; if (t < t0) t0 = t; if (t > t1) t1 = t; });
      var A = (s1 - s0) * (t1 - t0);
      if (!best || A < best.A - 1e-9) best = { A: A, ux: ux, uz: uz, s0: s0, s1: s1, t0: t0, t1: t1 };
    }
    if (!best) return null;
    var w0x = -best.uz, w0z = best.ux, sm = (best.s0 + best.s1) / 2, tm = (best.t0 + best.t1) / 2;
    var cx = sm * best.ux + tm * w0x, cz = sm * best.uz + tm * w0z, comp = best.s1 - best.s0, larg = best.t1 - best.t0, ux2 = best.ux, uz2 = best.uz;
    if (larg > comp) { ux2 = w0x; uz2 = w0z; var tt = comp; comp = larg; larg = tt; }   /* o eixo segue o lado mais longo */
    return { x: cx, z: cz, ux: ux2, uz: uz2, comp: comp, larg: larg };
  }
  /* o intervalo [t0, t1] do segmento A + t·dir (t em [ta, tb]) dentro do triângulo (anti-horário); null se vazio */
  function clipSegTri(ox, oz, ux, uz, ta, tb, T) {
    var lo = ta, hi = tb;
    for (var i = 0; i < 3; i++) {
      var a = T[i], b = T[(i + 1) % 3], ex = b[0] - a[0], ez = b[1] - a[1];
      var f0 = ex * (oz - a[1]) - ez * (ox - a[0]), fd = ex * uz - ez * ux;   /* f(t) = f0 + fd·t ≥ 0 dentro */
      var sc = Math.sqrt(ex * ex + ez * ez) || 1, tol = 1e-11 * sc;
      if (Math.abs(fd) < 1e-14 * sc) { if (f0 < -tol) return null; continue; }
      var t = -f0 / fd;
      if (fd > 0) { if (t > lo) lo = t; } else { if (t < hi) hi = t; }
      if (lo > hi + 1e-12) return null;
    }
    return hi - lo >= -1e-12 ? [lo, Math.max(lo, hi)] : null;
  }
  function grade2(tris) {   /* grade de busca dos triângulos de projeto [[x, z, y]×3] (plano precomputado) */
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity, L = [];
    tris.forEach(function (t0) {
      var t = ccwTri(t0), pl = plano3(t[0], t[1], t[2]); if (!pl || !(area2(t[0], t[1], t[2]) > 1e-12)) return;
      L.push({ t: t, pl: pl, b: caixa2(t) });
    });
    L.forEach(function (e) { if (e.b[0] < x0) x0 = e.b[0]; if (e.b[1] < z0) z0 = e.b[1]; if (e.b[2] > x1) x1 = e.b[2]; if (e.b[3] > z1) z1 = e.b[3]; });
    var nc = Math.max(1, Math.round(Math.sqrt(L.length / 2))), cx = (x1 - x0) / nc || 1, cz = (z1 - z0) / nc || 1, g = {};
    L.forEach(function (e, k) {
      for (var i = Math.floor((e.b[0] - x0) / cx); i <= Math.floor((e.b[2] - x0) / cx); i++) for (var j = Math.floor((e.b[1] - z0) / cz); j <= Math.floor((e.b[3] - z0) / cz); j++) { var ch = i + "|" + j; (g[ch] = g[ch] || []).push(k); }
    });
    function cel(x0_, z0_, x1_, z1_) {
      var o = [], seen = {};
      for (var i = Math.floor((x0_ - x0) / cx); i <= Math.floor((x1_ - x0) / cx); i++) for (var j = Math.floor((z0_ - z0) / cz); j <= Math.floor((z1_ - z0) / cz); j++) {
        var ks = g[i + "|" + j]; if (!ks) continue;
        ks.forEach(function (k) { if (!seen[k]) { seen[k] = 1; o.push(k); } });
      }
      return o;
    }
    return {
      L: L,
      alt: function (x, z) {
        var ks = cel(x - 1e-7, z - 1e-7, x + 1e-7, z + 1e-7);
        for (var n = 0; n < ks.length; n++) {
          var e = L[ks[n]], t = e.t, tol = 1e-9;
          if (area2(t[0], t[1], [x, z]) >= -tol && area2(t[1], t[2], [x, z]) >= -tol && area2(t[2], t[0], [x, z]) >= -tol) return e.pl.a + e.pl.b * x + e.pl.c * z;
        }
        return null;
      },
      cel: cel
    };
  }
  function estacaTxt(d) { if (d < -1e-9) return "-" + estacaTxt(-d); var k = Math.floor(d / 20 + 1e-9), r = d - k * 20; return k + "+" + fmt(r, 2); }
  function interPoligono(P, ox, oz, ux, uz) {   /* parâmetros t em que a reta O + t·u cruza as arestas de P (colineares: as pontas) */
    var ts = [], n = P.length;
    for (var i = 0; i < n; i++) {
      var a = P[i], b = P[(i + 1) % n], ex = b[0] - a[0], ez = b[1] - a[1], den = ux * ez - uz * ex;
      var f0 = (a[0] - ox) * uz - (a[1] - oz) * ux, f1 = (b[0] - ox) * uz - (b[1] - oz) * ux;   /* distância assinada à reta (×|u|) */
      if (Math.abs(f0) < 1e-10 && Math.abs(f1) < 1e-10) { ts.push((a[0] - ox) * ux + (a[1] - oz) * uz, (b[0] - ox) * ux + (b[1] - oz) * uz); continue; }
      if ((f0 > 1e-10 && f1 > 1e-10) || (f0 < -1e-10 && f1 < -1e-10)) continue;
      if (Math.abs(den) < 1e-14) continue;
      var t = ((a[0] - ox) * ez - (a[1] - oz) * ex) / den;
      ts.push(t);
    }
    return ts;
  }
  /* SEÇÕES. res = calcular(...) completo. opts: passoSecao, eixo {x, z, ang(graus)} */
  function secoes(S, res, opts) {
    opts = opts || {};
    var B = BT(), m = res && res._m; if (!m) return { ok: false, motivo: "Sem talude calculado (ou resultado leve)." };
    var P = m.P, h = m.h, passo = num(opts.passoSecao, PADROES.passoSecao); if (!(passo >= 1)) passo = PADROES.passoSecao;
    var eixo = eixoPadrao(P);
    if (opts.eixo && fin(Number(opts.eixo.x)) && fin(Number(opts.eixo.z)) && fin(Number(opts.eixo.ang))) { var an = Number(opts.eixo.ang) * Math.PI / 180; eixo = { x: Number(opts.eixo.x), z: Number(opts.eixo.z), ux: Math.cos(an), uz: Math.sin(an) }; }
    if (!eixo) return { ok: false, motivo: "Contorno sem eixo." };
    var ux = eixo.ux, uz = eixo.uz, wx = -uz, wz = ux, pe = res.pe;
    function proj(Q, f) { var a = Infinity, b = -Infinity; Q.forEach(function (q) { var s = f(q); if (s < a) a = s; if (s > b) b = s; }); return [a, b]; }
    var sOf = function (q) { return (q[0] - eixo.x) * ux + (q[1] - eixo.z) * uz; };
    var sC = proj(P, sOf), sPe = proj(pe.length ? pe : P, sOf);
    var est = [sPe[0]];
    function poe(s) { if (s - est[est.length - 1] > 1e-6) est.push(s); }
    poe(sC[0]);
    for (var k = 1; sC[0] + k * passo < sC[1] - 1e-6; k++) poe(sC[0] + k * passo);
    poe(sC[1]); poe(sPe[1]);
    var proj3 = m.platTris.concat(m.tris.map(function (x) { return x.t; })), GP = grade2(proj3);
    var falhas = 0, out = [], prev = null;
    var somaC = 0, somaA = 0;
    est.forEach(function (s, ie) {
      var ox = eixo.x + s * ux, oz = eixo.z + s * uz;
      var tp = interPoligono(pe, ox, oz, wx, wz), tc = interPoligono(P, ox, oz, wx, wz);
      var sec = { i: ie, s: s, distancia: s - sC[0], estaca: estacaTxt(s - sC[0]), areaCorte: 0, areaAterro: 0 };
      if (!tp.length) { out.push(sec); prev = sec; return; }
      var ta = Math.min.apply(null, tp), tb = Math.max.apply(null, tp);
      var bp = [ta, tb];
      var wbx0 = Math.min(ox + wx * ta, ox + wx * tb), wbx1 = Math.max(ox + wx * ta, ox + wx * tb), wbz0 = Math.min(oz + wz * ta, oz + wz * tb), wbz1 = Math.max(oz + wz * ta, oz + wz * tb);
      candTri(S, wbx0 - 1e-6, wbz0 - 1e-6, wbx1 + 1e-6, wbz1 + 1e-6).forEach(function (kk) { var r = clipSegTri(ox, oz, wx, wz, ta, tb, triXZ(S, kk)); if (r) { bp.push(r[0], r[1]); } });
      GP.cel(wbx0 - 1e-6, wbz0 - 1e-6, wbx1 + 1e-6, wbz1 + 1e-6).forEach(function (kk) { var r = clipSegTri(ox, oz, wx, wz, ta, tb, GP.L[kk].t); if (r) { bp.push(r[0], r[1]); } });
      bp.sort(function (x, y) { return x - y; });
      var us = []; bp.forEach(function (t) { if (t >= ta - 1e-9 && t <= tb + 1e-9 && (!us.length || t - us[us.length - 1] > 1e-9)) us.push(t); });
      function dEm(t) {
        var x = ox + wx * t, z = oz + wz * t, yt = B.cota(S, x, z), yp = GP.alt(x, z);
        return yt == null || yp == null ? null : yt - yp;
      }
      var dd = us.map(dEm);
      /* o PERFIL da seção (para as pranchas): [t, cota do terreno, cota do projeto] em cada quebra; ox/oz = o ponto da seção no eixo */
      sec.perfil = us.map(function (t) { var xx = ox + wx * t, zz = oz + wz * t; return [t, B.cota(S, xx, zz), GP.alt(xx, zz)]; }); sec.ox = ox; sec.oz = oz;
      for (var q = 0; q + 1 < us.length; q++) {
        var d0 = dd[q], d1 = dd[q + 1], L = us[q + 1] - us[q];
        if (d0 == null || d1 == null) { if (L > 1e-6) falhas++; continue; }
        if (d0 >= 0 && d1 >= 0) sec.areaCorte += (d0 + d1) / 2 * L;
        else if (d0 <= 0 && d1 <= 0) sec.areaAterro += -(d0 + d1) / 2 * L;
        else { var tz = d0 / (d0 - d1) * L, a1 = Math.abs(d0) * tz / 2, a2 = Math.abs(d1) * (L - tz) / 2; if (d0 > 0) { sec.areaCorte += a1; sec.areaAterro += a2; } else { sec.areaAterro += a1; sec.areaCorte += a2; } }
      }
      /* notas de serviço */
      var yTe = B.cota(S, ox, oz), yPe = GP.alt(ox, oz);
      sec.cotaTerrenoEixo = yTe; sec.cotaProjetoEixo = yPe; sec.cotaVermelha = yTe != null && yPe != null ? yPe - yTe : null;
      if (tc.length) { sec.offCristaE = Math.min.apply(null, tc); sec.offCristaD = Math.max.apply(null, tc); sec.cotaCristaE = h; sec.cotaCristaD = h; }
      else { sec.offCristaE = null; sec.offCristaD = null; sec.cotaCristaE = null; sec.cotaCristaD = null; }
      sec.offPeE = ta; sec.offPeD = tb;
      sec.cotaPeE = B.cota(S, ox + wx * ta, oz + wz * ta); sec.cotaPeD = B.cota(S, ox + wx * tb, oz + wz * tb);
      if (prev) {
        var Ls = s - prev.s;
        sec.volCorteMedias = (prev.areaCorte + sec.areaCorte) / 2 * Ls; sec.volAterroMedias = (prev.areaAterro + sec.areaAterro) / 2 * Ls; sec.intervalo = Ls;
        somaC += sec.volCorteMedias; somaA += sec.volAterroMedias;
      }
      out.push(sec); prev = sec;
    });
    function cmp(media, exato) { var d = exato - media; return { medias: media, exato: exato, diferenca: d, pct: exato !== 0 ? d / exato * 100 : 0 }; }
    var cc = cmp(somaC, res.corte), ca = cmp(somaA, res.aterro);
    return { ok: true, eixo: { x: eixo.x, z: eixo.z, ux: ux, uz: uz, comprimento: eixo.comp, largura: eixo.larg }, passoSecao: passo, secoes: out, falhas: falhas,
             corte: cc, aterro: ca,
             texto: "O método das médias das áreas, V = (A1 + A2)/2 · L, só é exato quando a área da seção varia linearmente entre duas seções. Os leques dos cantos (o talude em cordas), as pontas da plataforma e o relevo irregular entre duas seções não variam assim; por isso o volume exato (prismas sobre a triangulação) difere do das seções: corte " + fmt(cc.diferenca, 3) + " m³ (" + fmt(cc.pct, 2) + " %), aterro " + fmt(ca.diferenca, 3) + " m³ (" + fmt(ca.pct, 2) + " %). Vale o volume exato." };
  }
  /* o CSV das seções (separador ;, decimal vírgula) */
  function csvSecoes(r) {
    function v(x, c) { return x == null || !isFinite(x) ? "" : (Math.round(x * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
    var L = [["Estaca", "Distancia (m)", "Area corte (m2)", "Area aterro (m2)", "Vol. corte medias (m3)", "Vol. aterro medias (m3)", "Cota terreno eixo", "Cota projeto eixo", "Cota vermelha", "Offset crista E", "Offset crista D", "Cota crista", "Offset pe E", "Offset pe D", "Cota pe E", "Cota pe D"].join(";")];
    arr(r && r.secoes).forEach(function (s) {
      L.push([s.estaca, v(s.distancia, 3), v(s.areaCorte, 3), v(s.areaAterro, 3), v(s.volCorteMedias, 3), v(s.volAterroMedias, 3), v(s.cotaTerrenoEixo, 3), v(s.cotaProjetoEixo, 3), v(s.cotaVermelha, 3),
              v(s.offCristaE, 3), v(s.offCristaD, 3), v(s.cotaCristaE, 3), v(s.offPeE, 3), v(s.offPeD, 3), v(s.cotaPeE, 3), v(s.cotaPeD, 3)].join(";"));
    });
    if (r && r.corte) { L.push(""); L.push(["Total corte: medias", v(r.corte.medias, 3), "exato", v(r.corte.exato, 3), "diferenca", v(r.corte.diferenca, 3), v(r.corte.pct, 2) + " %"].join(";")); L.push(["Total aterro: medias", v(r.aterro.medias, 3), "exato", v(r.aterro.exato, 3), "diferenca", v(r.aterro.diferenca, 3), v(r.aterro.pct, 2) + " %"].join(";")); }
    return L.join("\r\n");
  }

  var InfTerraplenagem = {
    PADROES: PADROES, LIMITES: LIMITES, normTalude: normTalude, calcular: calcular, equilibrio: equilibrio, superficieFinal: superficieFinal,
    secoes: secoes, csvSecoes: csvSecoes, eixoPadrao: eixoPadrao, triangular: triangular, plano3: plano3, corteAcima: corteAcima, coletarPecas: coletarPecas
  };
  global.InfTerraplenagem = InfTerraplenagem;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTerraplenagem;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
