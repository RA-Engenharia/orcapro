/* =====================================================================
 * infviainterseccao.js — INTERSEÇÃO SIMPLES DE VIAS, T e CRUZ (INF-4, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * Cada via entra pelo EIXO { p:[x,z], az (azimute horário do norte, rad), hw (meia largura até a FACE do meio-fio, m) }. A esquina de cada quadrante é um
 * filete (concordância circular) tangente às duas linhas de face do meio-fio, com o raio de esquina `raio`:
 *   centro C (do lado de fora das pistas):  (C − pA)·nA = sA·(hwA + r)   e   (C − pB)·nB = sB·(hwB + r)       (n = normal à direita do sentido; s = ±1 o lado)
 *   tangentes: TA = C − sA·r·nA, TB = C − sB·r·nB;  varredura φ = ângulo entre (TA − C) e (TB − C);  ângulo interno do canto α = π − φ.
 *   comprimento da tangente (de P, o canto vivo, a TA e a TB) = r·tan(φ/2) = r / tan(α/2);   arco = r·φ.
 *   área ACRESCENTADA ao pavimento pelo arredondamento (entre as duas linhas e o arco) = r²·(1/tan(α/2) − φ/2)   [90°: r²·(1 − π/4)].
 * Raio de esquina: VALOR INICIAL de catálogo comum (6,00 m) — confirmar com o padrão da prefeitura (nenhuma das fontes lidas fixa o raio).
 * Cada esquina devolve: o caminho do meio-fio (TA → arco → TB, para a família meioFio), o furo/rampa de acessibilidade no meio do arco (diagonal) e o polígono
 * de pavimento acrescentado. T: a via secundária nasce do lado `lado` (+1 / −1) da principal; só os dois cantos desse lado existem.
 * Teste: node tools/test-infviainterseccao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  var RAIO_INICIAL = 6.0, FONTE_RAIO = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";
  function dirDe(az) { return [Math.sin(az), -Math.cos(az)]; }
  function nrm(az) { return [Math.cos(az), Math.sin(az)]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function areaPoli(P) { var s = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }

  /* canto vivo P: interseção das duas linhas de face (offset sA·hwA de A e sB·hwB de B) */
  function cantoVivo(A, B, sA, sB) {
    var nA = nrm(A.az), nB = nrm(B.az), a = sA * A.hw + dot(A.p, nA), b = sB * B.hw + dot(B.p, nB);
    var det = nA[0] * nB[1] - nA[1] * nB[0]; if (Math.abs(det) < 1e-9) return null;
    return [(a * nB[1] - b * nA[1]) / det, (nA[0] * b - nB[0] * a) / det];
  }
  /* esquina(A, B, sA, sB, raio, passoArco) */
  function esquina(A, B, sA, sB, raio, passo) {
    var r = Math.max(0.5, num(raio, RAIO_INICIAL)), nA = nrm(A.az), nB = nrm(B.az), det = nA[0] * nB[1] - nA[1] * nB[0];
    if (Math.abs(det) < 1e-9) return null;
    var a = sA * (A.hw + r) + dot(A.p, nA), b = sB * (B.hw + r) + dot(B.p, nB);
    var C = [(a * nB[1] - b * nA[1]) / det, (nA[0] * b - nB[0] * a) / det];
    var TA = [C[0] - sA * r * nA[0], C[1] - sA * r * nA[1]], TB = [C[0] - sB * r * nB[0], C[1] - sB * r * nB[1]];
    var v1 = [TA[0] - C[0], TA[1] - C[1]], v2 = [TB[0] - C[0], TB[1] - C[1]];
    var phi = Math.acos(Math.max(-1, Math.min(1, dot(v1, v2) / (r * r)))), alfa = Math.PI - phi;
    var sinal = (v1[0] * v2[1] - v1[1] * v2[0]) >= 0 ? 1 : -1, a0 = Math.atan2(v1[1], v1[0]), n = Math.max(6, Math.ceil(phi * r / num(passo, 0.4))), arco = [], i;
    for (i = 0; i <= n; i++) { var t = a0 + sinal * phi * i / n; arco.push([C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)]); }
    arco[0] = TA; arco[n] = TB;
    var P = cantoVivo(A, B, sA, sB), meio = arco[Math.round(n / 2)];
    var tm = a0 + sinal * phi / 2, pm = [C[0] + r * Math.cos(tm), C[1] + r * Math.sin(tm)], tg = [-sinal * Math.sin(tm), sinal * Math.cos(tm)];
    var patch = [P].concat(arco);    /* canto vivo → TA → arco → TB */
    return { quadrante: [sA, sB], raio: r, centro: C, canto: P, tA: TA, tB: TB, phi: phi, alfa: alfa, tangente: r * Math.tan(phi / 2), comprimentoArco: r * phi, arco: arco,
      sA: dot([TA[0] - A.p[0], TA[1] - A.p[1]], dirDe(A.az)), sB: dot([TB[0] - B.p[0], TB[1] - B.p[1]], dirDe(B.az)),
      areaAcrescida: Math.abs(areaPoli(patch)), poligonoPavimento: patch,
      rampa: { ponto: pm, tang: tg, fora: [(C[0] - pm[0]) / r, (C[1] - pm[1]) / r], tipo: "diagonal" } };
  }
  /* intersecao({ tipo: "T" | "cruz", principal: {p, az, hw}, secundaria: {p, az, hw}, lado (T: +1/−1, o lado da principal onde a secundária nasce), raio }) */
  function intersecao(o) {
    o = o || {}; var A = o.principal, B = o.secundaria, tipo = o.tipo === "T" ? "T" : "cruz", av = [], pend = [];
    if (!A || !B) return { ok: false, avisos: ["Informe a via principal e a secundária."], esquinas: [] };
    var r = num(o.raio, RAIO_INICIAL); if (o.raio == null) pend.push("Raio de esquina " + r.toFixed(2).replace(".", ",") + " m: " + FONTE_RAIO + ".");
    var ang = Math.abs(((B.az - A.az) % Math.PI + Math.PI) % Math.PI); if (ang > Math.PI / 2) ang = Math.PI - ang;
    if (ang < 60 * Math.PI / 180 - 1e-9) av.push("Interseção a " + (ang * 180 / Math.PI).toFixed(1).replace(".", ",") + "°: o encontro de vias costuma ser feito o mais próximo possível de 90° — confira o traçado.");
    var qs = [], lado = o.lado < 0 ? -1 : 1;
    if (tipo === "cruz") qs = [[1, 1], [1, -1], [-1, 1], [-1, -1]]; else qs = [[lado, 1], [lado, -1]];
    /* na secundária, o sentido s é relativo à normal dela: para o T, a via secundária parte do lado `lado` da principal na direção `lado·n_A`; s = ±1 são os dois flancos */
    var esquinas = qs.map(function (q) { return esquina(A, B, q[0], q[1], r, o.passoArco); }).filter(function (e) { return !!e; });
    var soma = 0; esquinas.forEach(function (e) { soma += e.areaAcrescida; });
    return { ok: esquinas.length === qs.length, tipo: tipo, raio: r, esquinas: esquinas, areaAcrescida: soma, avisos: av, pendencias: pend,
      fonte: "geometria de concordância circular (filete tangente às duas faces de meio-fio); raio: " + FONTE_RAIO };
  }

  /* =====================================================================
   * INTERSEÇÃO COMPLETA (INF-4, 04/12/2026): do traçado dos dois eixos à esquina pronta.
   *   planejar(o)  → onde os eixos se cruzam, as janelas de abertura da via principal (onde meio-fio, sarjeta, passeio e talude do lado da secundária saem), o
   *                  corte do corredor da secundária (a faixa de estacas que sobra: sIni/sFim ou um corte no meio, em cruz) e as marcas de estaca extras;
   *   montar(...)  → com os dois corredores já calculados (com esses cortes), as MALHAS da esquina: pavimento da boca, meio-fio e sarjeta contornando o raio, passeio de canto
   *                  (com a rampa de acessibilidade e o piso tátil), as pegadas (para o terreno ser recortado sem buraco nem saia) e as quantidades.
   * Em cruz a esquina é feita como DOIS "T" sobre a mesma via principal: a principal passa reta; cada lado tem a sua boca.
   * ===================================================================== */
  function dep(nome, arq) { if (typeof window !== "undefined" && window[nome]) return window[nome]; if (typeof global !== "undefined" && global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function FM() { return dep("InfFamilias", "./inffamilias.js"); }
  function CO() { return dep("InfViaCorredor", "./infviacorredor.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fm2(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function hyp(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function dentroPoli(P, x, z) { var d = false, n = P.length; for (var a = 0, b = n - 1; a < n; b = a++) { if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; } return d; }

  /* a meia largura do eixo até a FACE do meio-fio (lado +1 direita, −1 esquerda) de uma seção-tipo normalizada */
  function hwDe(T, lado) {
    var L = lado > 0 ? T.lado : T.ladoE, s = 0, i, e;
    for (i = 0; i < L.length; i++) { e = L[i]; if (e.tipo === "meio_fio") { if (e.sentido === "desce") { s += e.base - e.topo; continue; } break; } s += e.largura; }
    return s;
  }
  function elementoDe(T, lado, tipo) { var L = lado > 0 ? T.lado : T.ladoE, r = null; L.forEach(function (e) { if (!r && e.tipo === tipo && (tipo !== "meio_fio" || e.sentido !== "desce")) r = e; }); return r; }

  /* onde os dois eixos se cruzam: { x, z, s1, s2, az1, az2 } (a primeira travessia); null se não se cruzam */
  function cruzamento(A1, A2) {
    var X = EX(), p1 = X.polilinha(A1, 2), p2 = X.polilinha(A2, 2), i, j;
    function bb(a, b) { return [Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z)]; }
    for (i = 0; i + 1 < p1.length; i++) {
      var b1 = bb(p1[i], p1[i + 1]);
      for (j = 0; j + 1 < p2.length; j++) {
        var b2 = bb(p2[j], p2[j + 1]); if (b1[2] < b2[0] || b2[2] < b1[0] || b1[3] < b2[1] || b2[3] < b1[1]) continue;
        var ax = p1[i].x, az = p1[i].z, bx = p1[i + 1].x - ax, bz = p1[i + 1].z - az, cx = p2[j].x, cz = p2[j].z, dx = p2[j + 1].x - cx, dz = p2[j + 1].z - cz, den = bx * dz - bz * dx;
        if (Math.abs(den) < 1e-12) continue;
        var t = ((cx - ax) * dz - (cz - az) * dx) / den, u = ((cx - ax) * bz - (cz - az) * bx) / den;
        if (t < -1e-9 || t > 1 + 1e-9 || u < -1e-9 || u > 1 + 1e-9) continue;
        var x = ax + t * bx, z = az + t * bz, e1 = X.estacaDe(A1, x, z), e2 = X.estacaDe(A2, x, z);
        return { x: x, z: z, s1: e1.s, s2: e2.s, az1: e1.az, az2: e2.az };
      }
    }
    return null;
  }

  /* planejar({ tipo: "T"|"cruz", A1, A2, raio, tipoA, tipoB (seções-tipo normalizadas), lado (T: +1/−1; omitido = pelo lado onde a secundária fica mais longa) }) */
  function planejar(o) {
    o = o || {}; var X = EX(), V = VS(), av = [], pend = [];
    var R = { ok: false, avisos: av, pendencias: pend, lados: [] };
    if (!o.A1 || !o.A1.ok || !o.A2 || !o.A2.ok) { R.motivo = "Eixo inválido."; return R; }
    var c = o.ponto ? o.ponto : cruzamento(o.A1, o.A2); if (!c) { R.motivo = "Os dois eixos não se cruzam."; return R; }
    var tipo = o.tipo === "T" ? "T" : "cruz", T1 = V.normalizar(o.tipoA), T2 = V.normalizar(o.tipoB), r = o.raio == null ? RAIO_INICIAL : num(o.raio, RAIO_INICIAL);
    var d1 = dirDe(c.az1), n1 = nrm(c.az1), d2 = dirDe(c.az2);
    var s2ini = o.A2.def.estacaInicial, s2fim = o.A2.sFim, lado = o.lado < 0 ? -1 : 1;
    if (tipo === "T" && o.lado == null) { /* o lado da principal onde a secundária fica (o trecho mais comprido da secundária) */
      var maior = (s2fim - c.s2) >= (c.s2 - s2ini) ? 1 : -1;   /* +1: o trecho para a frente (estacas crescentes) é o que fica */
      lado = (d2[0] * n1[0] + d2[1] * n1[1]) * maior >= 0 ? 1 : -1;
    }
    var P = [c.x, c.z], Ap = { p: P, az: c.az1 }, Bp = { p: P, az: c.az2 };
    var lados = tipo === "T" ? [lado] : [1, -1], maxB = { pos: 0, neg: 0 }, janelas = [], extras = [], pistas = [];
    lados.forEach(function (ld) {
      var hwA = hwDe(T1, ld), esq = [];
      [1, -1].forEach(function (sB) {
        var A = { p: P, az: c.az1, hw: hwA }, B = { p: P, az: c.az2, hw: hwDe(T2, sB) }, e = esquina(A, B, ld, sB, r, o.passoArco);
        if (e) { e.sB_lado = sB; esq.push(e); }
      });
      if (esq.length < 2) return;
      esq.sort(function (a, b) { return a.sA - b.sA; });
      var s0 = c.s1 + esq[0].sA, s1b = c.s1 + esq[1].sA;
      /* a secundária sai do lado `ld` da principal: ramo "pos" se as estacas crescentes da secundária se afastam da principal para esse lado */
      var ramo = (d2[0] * n1[0] + d2[1] * n1[1]) * ld >= 0 ? "pos" : "neg", m = Math.max(Math.abs(esq[0].sB), Math.abs(esq[1].sB));
      if (m > maxB[ramo]) maxB[ramo] = m;
      janelas.push({ s0: s0, s1: s1b, lado: ld }); extras.push(s0, s1b);
      R.lados.push({ lado: ld, hwA: hwA, esquinas: esq, ramo: ramo, mSec: m, janela: { s0: s0, s1: s1b } });
    });
    if (!R.lados.length) { R.motivo = "Não foi possível arredondar as esquinas (vias paralelas?)."; return R; }
    var sec = { estacoesExtras: [], cortes: [] };
    if (tipo === "T") {
      var l0 = R.lados[0], mm = l0.mSec;
      if (l0.ramo === "pos") { sec.sIni = c.s2 + mm; sec.estacoesExtras.push(sec.sIni); } else { sec.sFim = c.s2 - mm; sec.estacoesExtras.push(sec.sFim); }
    } else {
      var mp = maxB.pos, mn = maxB.neg; sec.cortes.push({ s0: c.s2 - mn, s1: c.s2 + mp }); sec.estacoesExtras.push(c.s2 - mn, c.s2 + mp);
    }
    var ang = Math.abs(((c.az2 - c.az1) % Math.PI + Math.PI) % Math.PI); if (ang > Math.PI / 2) ang = Math.PI - ang;
    if (ang < 60 * Math.PI / 180 - 1e-9) av.push("Interseção a " + fm2(ang * 180 / Math.PI, 1) + "°: o encontro de vias costuma ser feito o mais próximo possível de 90° — confira o traçado.");
    if (o.raio == null) pend.push("Raio de esquina " + fm2(r, 2) + " m: " + FONTE_RAIO + ".");
    R.ok = true; R.tipo = tipo; R.raio = r; R.ponto = c; R.principal = { aberturas: janelas, estacoesExtras: extras }; R.secundaria = sec; R.tipoA = T1; R.tipoB = T2; R.angulo = ang;
    return R;
  }

  /* ---------- geometria auxiliar da montagem */
  function matKey(F, k) { var m = F.mat(k); return { materialKey: k, material: m.slug, pbr: { slug: m.slug, cor: m.cor, rug: m.rug, metal: m.metal, tom: m.tom || null, soRelevo: !!m.soRelevo } }; }
  function novoG(F, cls, k) { var g = matKey(F, k); g.cls = cls; g.pos = []; g.nor = []; g.uv = []; g.col = []; g.idx = []; return g; }
  function tri3(g, a, b, c, ca, cb, cc) {   /* triângulo com a normal para CIMA; a, b, c = [x, y, z] */
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    if (ny < 0) { var t = b; b = c; c = t; var tc = cb; cb = cc; cc = tc; nx = -nx; ny = -ny; nz = -nz; }
    var n0 = g.pos.length / 3; [a, b, c].forEach(function (p, i) { g.pos.push(p[0], p[1], p[2]); g.nor.push(nx / l, ny / l, nz / l); g.uv.push(p[0], p[2]); var q = i === 0 ? ca : (i === 1 ? cb : cc); g.col.push(q == null ? 1 : q, q == null ? 1 : q, q == null ? 1 : q); });
    g.idx.push(n0, n0 + 1, n0 + 2);
  }
  function quad3(g, a, b, c, d, ca, cb, cc, cd) { tri3(g, a, b, c, ca, cb, cc); tri3(g, a, c, d, ca, cc, cd); }
  function poli3(g, pts) {   /* polígono (x, z) com y por vértice: pts = [[x, z, y]…] */
    var tr = CO().triangular(pts), a = 0; tr.forEach(function (t) { tri3(g, [t[0][0], t[0][2], t[0][1]], [t[1][0], t[1][2], t[1][1]], [t[2][0], t[2][2], t[2][1]]); a += Math.abs(areaPoli(t)); }); return a;
  }
  function comp(path) { var L = [0], i; for (i = 1; i < path.length; i++) L.push(L[i - 1] + hyp(path[i], path[i - 1])); return L; }
  /* faixa ao longo de um caminho [[x, z, y]…] entre os afastamentos o0 e o1 (+ = para a DIREITA do sentido), na cota do caminho (+ dy0 em o0 e dy1 em o1) */
  function faixaAo(g, path, o0, o1, dy0, dy1, cor0, cor1) {
    var n = path.length, nv = [], i, area = 0;
    for (i = 0; i < n; i++) {
      var a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz) || 1; nv.push([-dz / l, dx / l]);
    }
    for (i = 0; i + 1 < n; i++) {
      var p = path[i], q = path[i + 1], A0 = [p[0] + nv[i][0] * o0, p[2] + dy0, p[1] + nv[i][1] * o0], A1 = [p[0] + nv[i][0] * o1, p[2] + dy1, p[1] + nv[i][1] * o1], B1 = [q[0] + nv[i + 1][0] * o1, q[2] + dy1, q[1] + nv[i + 1][1] * o1], B0 = [q[0] + nv[i + 1][0] * o0, q[2] + dy0, q[1] + nv[i + 1][1] * o0];
      quad3(g, A0, A1, B1, B0, cor0, cor1, cor1, cor0); area += Math.abs(o1 - o0) * hyp(p, q);
    }
    return area;
  }
  function secEm(R, s) { var r = null; arr(R && R.estacoes).forEach(function (st) { if (st.ok && Math.abs(st.s - s) < 1e-5 && !r) r = st; }); return r; }
  function trechoFace(st, lado) { var t = null; st.perfil.trechos.forEach(function (x) { if (x.cls === "meio_fio" && x.lado === lado && x.sinal > 0 && !t) t = x; }); return t; }
  function faceDe(st, lado) { var t = trechoFace(st, lado); if (!t) return null; var off = lado > 0 ? t.off0 : t.off1, y = lado > 0 ? t.y0 : t.y1; return { off: off, y: y, x: st.x + st.nn[0] * off, z: st.z + st.nn[1] * off }; }
  function bordaPista(st, lado) {
    var t = null; st.perfil.trechos.forEach(function (x) { if (x.cls === "pista" && x.lado === lado) { if (!t || (lado > 0 ? x.off1 > t.off1 : x.off0 < t.off0)) t = x; } });
    if (!t) return null; var off = lado > 0 ? t.off1 : t.off0, y = lado > 0 ? t.y1 : t.y0; return { off: off, y: y, x: st.x + st.nn[0] * off, z: st.z + st.nn[1] * off };
  }
  /* os pontos da superfície da seção entre dois afastamentos (de offA a offB, na ordem) → [[x, z, y]…] */
  function pontosEntre(st, offA, offB) {
    var P = st.perfil.pontos, lo = Math.min(offA, offB), hi = Math.max(offA, offB), out = [], i;
    function yEm(off) { for (var k = 0; k + 1 < P.length; k++) { if (off >= P[k].off - 1e-9 && off <= P[k + 1].off + 1e-9 && P[k + 1].off - P[k].off > 1e-9) return P[k].y + (P[k + 1].y - P[k].y) * (off - P[k].off) / (P[k + 1].off - P[k].off); } return P[P.length - 1].y; }
    out.push({ off: lo, y: yEm(lo) });
    for (i = 0; i < P.length; i++) if (P[i].off > lo + 1e-6 && P[i].off < hi - 1e-6) out.push({ off: P[i].off, y: P[i].y });
    out.push({ off: hi, y: yEm(hi) });
    if (offA > offB) out.reverse();
    return out.map(function (p) { return [st.x + st.nn[0] * p.off, st.z + st.nn[1] * p.off, p.y]; });
  }

  /* montar(plano, RA, RB, opts) — opts: { cota(x, z) do terreno (opcional), raioMinRampa… } */
  function montar(plano, RA, RB, opts) {
    opts = opts || {};
    var F = FM(), Co = CO(), V = VS(), P = PF(), X = EX();
    var res = { ok: false, avisos: [], pendencias: (plano && plano.pendencias ? plano.pendencias.slice() : []), grupos: [], pegadas: [], lados: [], rampas: [], quant: { meioFioM: 0, sarjetaM: 0, sarjetaAreaM2: 0, calcadaM2: 0, revestimentoM2: 0, pisoTatilM2: 0, rampaM2: 0, nRampas: 0, concretoMeioFioM3: 0, camadas: {}, camadasCalcada: {} } };
    if (!plano || !plano.ok || !F || !Co || !RA || !RA.ok) { res.motivo = (plano && plano.motivo) || "Sem plano de interseção."; return res; }
    var Q = res.quant, T1 = plano.tipoA, T2 = plano.tipoB, c = plano.ponto;
    var mfA = elementoDe(T1, 1, "meio_fio") || elementoDe(T1, -1, "meio_fio"), sjA = elementoDe(T1, 1, "sarjeta") || elementoDe(T1, -1, "sarjeta"), clA = elementoDe(T1, 1, "calcada") || elementoDe(T1, -1, "calcada");
    if (!mfA || !clA) { res.motivo = "A seção-tipo precisa de meio-fio e calçada para a esquina."; return res; }
    var altura = mfA.altura, base = mfA.base, wCal = clA.faixaServico + clA.faixaLivre + clA.faixaAcesso, caim = (clA.caimento == null ? 2 : clA.caimento) / 100, wSj = sjA ? sjA.largura : 0, r = plano.raio;
    var camP = T1.camadas, camC = T1.camadasCalcada;
    var Gp = novoG(F, "pista", "asfalto"), Gj = novoG(F, "sarjeta", "sarjeta"), Gc = novoG(F, "calcada", "concreto_calcada"), Gs = novoG(F, "parede", "terra"), Gt = novoG(F, "talude", "grama");
    var cotaT = typeof opts.cota === "function" ? opts.cota : null;
    plano.lados.forEach(function (L) {
      var ld = L.lado, lo = L.esquinas[0], hi = L.esquinas[1], A1 = RA, ramo = L.ramo;
      var sLo = c.s1 + lo.sA, sHi = c.s1 + hi.sA, stLo = secEm(RA, sLo), stHi = secEm(RA, sHi);
      var LL = { lado: ld, avisos: [], rampas: [] };
      if (!stLo || !stHi) { LL.avisos.push("A seção da principal na esquina não foi calculada (fora do traçado?)."); res.avisos.push(LL.avisos[0]); res.lados.push(LL); return; }
      /* a seção da secundária no corte */
      var sCut = ramo === "pos" ? plano.secundaria.sIni != null ? plano.secundaria.sIni : (plano.secundaria.cortes[0] ? plano.secundaria.cortes[0].s1 : null) : (plano.secundaria.sFim != null ? plano.secundaria.sFim : (plano.secundaria.cortes[0] ? plano.secundaria.cortes[0].s0 : null));
      var stCut = RB && RB.ok && sCut != null ? secEm(RB, sCut) : null;
      /* na secundária em cruz o ramo escolhido é o "pos" ou "neg": a seção do corte pode estar duplicada (duas pontas); pega a do ramo certo */
      if (RB && RB.ok && sCut != null) { var cand = RB.estacoes.filter(function (st) { return st.ok && Math.abs(st.s - sCut) < 1e-5; }); if (cand.length > 1) { cand.sort(function (a, b) { return (a.ramo || 0) - (b.ramo || 0); }); stCut = ramo === "pos" ? cand[cand.length - 1] : cand[0]; } else if (cand.length) stCut = cand[0]; }
      var gB = function (s) { return RB && RB.def && RB.def.G && RB.def.G.ok ? P.cota(RB.def.G, s) : null; };
      /* ---- as duas esquinas (lo, hi): caminho do meio-fio TA → arco → TB → Q, com a cota da face */
      var caminhos = [];
      [lo, hi].forEach(function (e, k) {
        var stA = k === 0 ? stLo : stHi, fa = faceDe(stA, ld);
        if (!fa) { LL.avisos.push("A seção-tipo da principal não tem meio-fio deste lado."); return; }
        var sB = e.sB_lado, fq = stCut ? faceDe(stCut, sB) : null;
        var yTA = fa.y, yTB, yQ = null;
        if (fq) { /* cota da face em TB: a do corte + a variação do greide da secundária entre o corte e TB */
          yQ = fq.y; var sOfTB = c.s2 + e.sB, gg0 = gB(sCut), gg1 = gB(sOfTB); yTB = fq.y + (gg0 != null && gg1 != null ? gg1 - gg0 : 0);
        } else yTB = yTA;
        var n = e.arco.length - 1, path = [];
        e.arco.forEach(function (q, i) { var t = i / n; path.push([q[0], q[1], yTA + (yTB - yTA) * t]); });
        path[0] = [fa.x, fa.z, yTA];
        var strip = 0;
        if (fq) { var dq = hyp([fq.x, fq.z], [path[n][0], path[n][1]]); if (dq > 0.05) { path.push([fq.x, fq.z, yQ]); strip = dq; } }
        var declive = Math.abs(yTB - yTA) / Math.max(0.01, hyp(e.tA, e.tB));
        if (declive > 0.12) LL.avisos.push("A cota da secundária na esquina difere da principal em " + fm2((yTB - yTA) * 100, 0) + " cm entre os pontos de tangência (" + fm2(declive * 100, 1) + " %): ajuste o greide da secundária na interseção.");
        caminhos.push({ e: e, path: path, nArco: n, strip: strip, fa: fa, fq: fq, yTA: yTA, yTB: yTB, sB: sB });
      });
      if (caminhos.length < 2) { res.avisos = res.avisos.concat(LL.avisos); res.lados.push(LL); return; }
      /* ---- o pavimento da boca: principal (borda da pista) → TA → arco → TB → Q … cortes … Q → TB → arco → TA → borda da pista (de volta pelas seções) */
      var bpLo = bordaPista(stLo, ld), bpHi = bordaPista(stHi, ld), poly = [];
      if (!bpLo || !bpHi) { LL.avisos.push("A pista da principal não tem borda neste lado."); res.lados.push(LL); return; }
      poly.push([bpLo.x, bpLo.z, bpLo.y]);
      caminhos[0].path.forEach(function (q) { poly.push([q[0], q[1], q[2]]); });
      var cl = caminhos[0], ch = caminhos[1];
      if (stCut && cl.fq && ch.fq) { pontosEntre(stCut, cl.fq.off, ch.fq.off).forEach(function (q, i, a) { if (i === 0 || i === a.length - 1) return; poly.push(q); }); }
      else if (!stCut) LL.avisos.push("Sem seção da secundária no corte: a boca fecha direto entre as esquinas.");
      for (var i2 = ch.path.length - 1; i2 >= 0; i2--) poly.push([ch.path[i2][0], ch.path[i2][1], ch.path[i2][2]]);
      poly.push([bpHi.x, bpHi.z, bpHi.y]);
      /* de volta pela borda da pista da principal, de sHi para sLo */
      RA.estacoes.filter(function (st) { return st.ok && st.s > sLo + 1e-5 && st.s < sHi - 1e-5; }).sort(function (a, b) { return b.s - a.s; }).forEach(function (st) { var bp = bordaPista(st, ld); if (bp) poly.push([bp.x, bp.z, bp.y]); });
      var areaPav = poli3(Gp, poly);
      res.pegadas.push(poly.map(function (q) { return [q[0], q[1]]; }));
      Q.revestimentoM2 += areaPav;
      camP.forEach(function (cm) { var o = Q.camadas[cm.id] = Q.camadas[cm.id] || { volume: 0, material: cm.material, nome: cm.nome, espessura: cm.espessura }; o.volume += areaPav * cm.espessura; });
      LL.areaPavimento = areaPav;
      /* ---- meio-fio, sarjeta e passeio contornando o raio, esquina a esquina */
      caminhos.forEach(function (cm, k) {
        var e = cm.e, path = cm.path, Lc = comp(path), total = Lc[Lc.length - 1], mid = comp(path.slice(0, cm.nArco + 1)); var sMid = mid[mid.length - 1] / 2;
        /* qual lado do caminho é o de fora (onde ficam as costas e o passeio): o do centro do arco */
        var pm = e.rampa.ponto, fora = e.rampa.fora;
        /* o caminho anda de TA a TB; a tangente `rampa.tang` pode andar ao contrário: pelo caminho mesmo */
        var i0 = Math.round(cm.nArco / 2), a0 = path[Math.max(0, i0 - 1)], b0 = path[Math.min(path.length - 1, i0 + 1)], dx = b0[0] - a0[0], dz = b0[1] - a0[1], dl = Math.sqrt(dx * dx + dz * dz) || 1, rN = [-dz / dl, dx / dl];
        var lado = (rN[0] * fora[0] + rN[1] * fora[1]) >= 0 ? 1 : -1;
        /* rampa de acessibilidade no meio do arco: afastada das duas tangentes; só se o arco comporta a rampa e as abas */
        var rampaL = altura / (1 / 12), aba = rampaL, W = 1.5, rb = [], rampa = null, arcLen = e.comprimentoArco;
        var yMid = cm.yTA + (cm.yTB - cm.yTA) * 0.5;
        if (arcLen >= W + 2 * 0.4) {
          aba = Math.min(rampaL, Math.max(0.3, (arcLen - W) / 2 - 0.2));
          rampa = F.rampaAcessibilidade({ ponto: [pm[0], pm[1]], yRua: yMid, tang: [dl > 0 ? dx / dl : 1, dl > 0 ? dz / dl : 0], fora: [fora[0], fora[1]], altura: altura, largura: W, inclinacao: 1 / 12, aba: aba, alerta: true, afastamento: 0.40 });
          rb.push({ s0: Math.max(0, sMid - W / 2 - aba), s1: Math.min(total, sMid + W / 2 + aba), altura: 0.015, rampa: 0.2 });
        } else LL.avisos.push("O arco de esquina (" + fm2(arcLen, 2) + " m) é curto demais para a rampa de acessibilidade: aumente o raio.");
        /* meio-fio (família): o caminho vai de TA a TB; as costas para o lado de fora */
        var mfp = { lado: lado, altura: mfA.altura, topo: mfA.topo, base: mfA.base, raio: mfA.raio, embutido: mfA.embutido, modelo: mfA.modelo && mfA.modelo !== "personalizado" ? mfA.modelo : undefined, rebaixos: rb };
        var mf = F.meioFio(path.map(function (p) { return [p[0], p[2], p[1]]; }), mfp);   /* a família anda em [x, y, z] */
        mf.grupos.forEach(function (g) { res.grupos.push(g); });
        Q.meioFioM += mf.medidas.comprimento; Q.concretoMeioFioM3 += mf.medidas.volumeConcreto; (res.mfPend = res.mfPend || []).push(mf.pendencias[0] || "");
        /* a sarjeta (concreto) do lado de DENTRO do meio-fio: faixa de largura wSj entre a face e a pista, 4 mm acima do pavimento */
        if (wSj > 0) {
          /* a sarjeta em faixas: mais suja (pó, pneu, selante) junto ao asfalto e mais limpa junto ao meio-fio */
          var ar = 0, nSj = Math.max(3, Math.ceil(wSj / 0.06)), kS;
          for (kS = 0; kS < nSj; kS++) { var d0 = kS / nSj * wSj, d1 = (kS + 1) / nSj * wSj, cs0 = 0.66 + 0.34 * Math.min(1, (wSj - d0) / 0.2), cs1 = 0.66 + 0.34 * Math.min(1, (wSj - d1) / 0.2); ar += faixaAo(Gj, path, -lado * (wSj - d0), -lado * (wSj - d1), 0.004, 0.004, cs0, cs1); }
          Q.sarjetaM += total; Q.sarjetaAreaM2 += ar; Q.revestimentoM2 -= ar;
        }
        /* o passeio de canto: do dorso do meio-fio para dentro do lote, `wCal` de largura, caindo para a rua (mais alto no fundo) */
        var yTop = function (p) { return p[2] + altura; };
        var buracos = rampa ? rampa.buraco : [];
        var nR = 5, areaC = 0;
        /* afastamentos do dorso: d = 0 (dorso) … wCal; o alargamento p/ comportar a rampa e o piso tátil, no meio do arco */
        var need = rampa ? rampaL + 0.40 + 0.5 + 0.10 : 0, w0 = base + wCal, dw = Math.max(0, need - w0);
        function wDe(s) { /* largura do passeio (do dorso para dentro) na posição s do caminho: base + wCal, alargada em torno da rampa */
          if (!rampa || dw <= 0) return wCal;
          var dd = Math.abs(s - sMid), plat = W / 2 + 0.25, queda = 1.2, f = dd <= plat ? 1 : Math.max(0, 1 - (dd - plat) / queda); return wCal + dw * (0.5 - 0.5 * Math.cos(Math.PI * f));
        }
        var ptsIn = [], ptsNN = [];
        var ponto = function (s) { var kk = 1; while (kk < Lc.length - 1 && Lc[kk] < s) kk++; var t = (s - Lc[kk - 1]) / ((Lc[kk] - Lc[kk - 1]) || 1), p0 = path[kk - 1], p1 = path[kk], x = p0[0] + (p1[0] - p0[0]) * t, z = p0[1] + (p1[1] - p0[1]) * t, y = p0[2] + (p1[2] - p0[2]) * t, ddx = p1[0] - p0[0], ddz = p1[1] - p0[1], ll = Math.sqrt(ddx * ddx + ddz * ddz) || 1; return { x: x, z: z, y: y, nx: -ddz / ll * lado, nz: ddx / ll * lado }; };
        for (var q = 0; q + 1 < path.length; q++) {
          var sA0 = Lc[q], sB0 = Lc[q + 1], nSub = Math.max(1, Math.ceil((sB0 - sA0) / 0.25));
          for (var u = 0; u < nSub; u++) {
            var s0 = sA0 + (sB0 - sA0) * u / nSub, s1 = sA0 + (sB0 - sA0) * (u + 1) / nSub;
            var a = ponto(s0), b = ponto(s1), wa = wDe(s0), wb = wDe(s1);
            for (var rr = 0; rr < nR; rr++) {
              var d0a = base + wa * rr / nR, d1a = base + wa * (rr + 1) / nR, d0b = base + wb * rr / nR, d1b = base + wb * (rr + 1) / nR;
              /* o centro da célula (para o furo da rampa) */
              var cx2 = (a.x + b.x) / 2 + (a.nx + b.nx) / 2 * (d0a + d1a + d0b + d1b) / 4, cz2 = (a.z + b.z) / 2 + (a.nz + b.nz) / 2 * (d0a + d1a + d0b + d1b) / 4;
              /* furo só se a célula INTEIRA cabe no recorte da rampa (os 4 cantos dentro): pelo centro, a célula que passava da borda deixava uma fresta aberta entre o passeio e a rampa */
              var furo = false, cantos = [[a.x + a.nx * d0a, a.z + a.nz * d0a], [a.x + a.nx * d1a, a.z + a.nz * d1a], [b.x + b.nx * d1b, b.z + b.nz * d1b], [b.x + b.nx * d0b, b.z + b.nz * d0b]];
              for (var bk = 0; bk < buracos.length && !furo; bk++) { var todos = true; for (var ck = 0; ck < 4; ck++) if (!dentroPoli(buracos[bk], cantos[ck][0], cantos[ck][1])) { todos = false; break; } if (todos) furo = true; }
              if (furo) continue;
              var P00 = [a.x + a.nx * d0a, a.y + altura + caim * (d0a - base), a.z + a.nz * d0a], P01 = [a.x + a.nx * d1a, a.y + altura + caim * (d1a - base), a.z + a.nz * d1a], P11 = [b.x + b.nx * d1b, b.y + altura + caim * (d1b - base), b.z + b.nz * d1b], P10 = [b.x + b.nx * d0b, b.y + altura + caim * (d0b - base), b.z + b.nz * d0b];
              quad3(Gc, P00, P01, P11, P10, 1, 1.03, 1.03, 1); areaC += (hyp([P00[0], P00[2]], [P10[0], P10[2]]) + hyp([P01[0], P01[2]], [P11[0], P11[2]])) / 2 * (wa / nR + wb / nR) / 2;
            }
            ptsIn.push([a.x + a.nx * (base + wa), a.z + a.nz * (base + wa), a.y + altura + caim * wa]); ptsNN.push([a.nx, a.nz]);
          }
        }
        var pl2 = ponto(total), wl = wDe(total); ptsIn.push([pl2.x + pl2.nx * (base + wl), pl2.z + pl2.nz * (base + wl), pl2.y + altura + caim * wl]); ptsNN.push([pl2.nx, pl2.nz]);
        Q.calcadaM2 += areaC;
        camC.forEach(function (cm2) { var o = Q.camadasCalcada[cm2.id] = Q.camadasCalcada[cm2.id] || { volume: 0, material: cm2.material, nome: cm2.nome, espessura: cm2.espessura }; o.volume += areaC * cm2.espessura; });
        /* o ACABAMENTO da borda do passeio até o terreno (sem degrau solto): um ombro de terra de 0,25 m com 2 % de queda e, dali, um talude suave de grama (1 V : 2,5 H, no máximo 4 m)
           que desce (ou sobe) até a cota do terreno. A pegada que recorta o terreno passa a ser a borda de fora desse acabamento. */
        var ptsOut = ptsIn;
        if (cotaT) {
          ptsOut = []; var ombro = [];
          for (var z3 = 0; z3 < ptsIn.length; z3++) {
            var pi0 = ptsIn[z3], nn0 = ptsNN[z3], yS = pi0[2] - 0.005, xs = pi0[0] + nn0[0] * 0.25, zs = pi0[1] + nn0[1] * 0.25, ts0 = cotaT(xs, zs), run = 0.3, xo = xs, zo = zs, to = ts0;
            if (ts0 != null) { for (var it = 0; it < 3; it++) { run = Math.min(4, Math.max(0.3, 2.5 * Math.abs(yS - (to == null ? ts0 : to)))); xo = xs + nn0[0] * run; zo = zs + nn0[1] * run; var tt = cotaT(xo, zo); if (tt != null) to = tt; } }
            ombro.push({ i: [pi0[0], pi0[2], pi0[1]], s: [xs, yS, zs], o: to == null ? null : [xo, to, zo] });
            ptsOut.push([to == null ? xs : xo, to == null ? zs : zo, to == null ? yS : to]);
          }
          for (var z4 = 0; z4 + 1 < ombro.length; z4++) {
            var m0 = ombro[z4], m1 = ombro[z4 + 1];
            quad3(Gs, m0.i, m1.i, m1.s, m0.s, 1, 1, 0.9, 0.9);
            if (m0.o && m1.o) quad3(Gt, m0.s, m1.s, m1.o, m0.o, 1, 1, 1, 1);
          }
        }
        /* pegada do canto (para recortar o terreno): o contorno do meio-fio + a borda de fora do acabamento */
        var contorno = []; path.forEach(function (p) { contorno.push([p[0], p[1]]); }); for (var z2 = ptsOut.length - 1; z2 >= 0; z2--) contorno.push([ptsOut[z2][0], ptsOut[z2][1]]);
        res.pegadas.push(contorno);
        if (rampa) {
          LL.rampas.push({ esquina: k, ponto: pm, medidas: rampa.medidas, avisos: rampa.avisos });
          /* o passeio sobe para o lote (queda `caim`): o piso tátil, que a família põe na cota do topo do meio-fio, ficava enterrado — sobe junto, até o centro da placa */
          var dTatil = 0; rampa.grupos.forEach(function (g) { if (g.cls === "piso_tatil" || g.cls === "piso_tatil_relevo") { if (!dTatil && rampa.medidas && rampa.medidas.alerta) dTatil = caim * (rampaL + 0.40 + rampa.medidas.alerta.profundidade / 2 - base) + 0.002; for (var iy = 1; iy < g.pos.length; iy += 3) g.pos[iy] += dTatil; } });
          rampa.grupos.forEach(function (g) { res.grupos.push(g); });
          Q.nRampas++; Q.rampaM2 += rampa.medidas.area; Q.pisoTatilM2 += rampa.medidas.alerta ? rampa.medidas.alerta.area : 0;
          rampa.avisos.forEach(function (a) { LL.avisos.push(a); });
          res.pendencias = res.pendencias.concat(rampa.pendencias);
        }
      });
      LL.pegadas = true; res.lados.push(LL); LL.avisos.forEach(function (a) { if (res.avisos.indexOf(a) < 0) res.avisos.push(a); });
    });
    [Gp, Gj, Gc, Gs, Gt].forEach(function (g) { if (g.idx.length) res.grupos.push(g); });
    res.ok = true;
    return res;
  }
  /* quad com as duas faces (o rodapé de terra) */
  function quad3Dupla(g, a, b, c, d) {
    var n0 = g.pos.length / 3, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    [a, b, c, d].forEach(function (p) { g.pos.push(p[0], p[1], p[2]); g.nor.push(nx / l, ny / l, nz / l); g.uv.push(p[0] + p[2], p[1]); g.col.push(1, 1, 1); });
    g.idx.push(n0, n0 + 1, n0 + 2, n0, n0 + 2, n0 + 3, n0, n0 + 2, n0 + 1, n0, n0 + 3, n0 + 2); g.dupla = true;
  }

  var InfViaInterseccao = { VERSAO: 2, RAIO_INICIAL: RAIO_INICIAL, FONTE_RAIO: FONTE_RAIO, cantoVivo: cantoVivo, esquina: esquina, intersecao: intersecao, cruzamento: cruzamento, hwDe: hwDe, planejar: planejar, montar: montar };
  global.InfViaInterseccao = InfViaInterseccao;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaInterseccao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
