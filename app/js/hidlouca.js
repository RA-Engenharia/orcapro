/* =====================================================================
 * hidlouca.js — GEOMETRIA REAL das louças, metais e equipamentos do hidrossanitário e da
 * climatização (motor puro, Node-testável). QUALIDADE VISUAL 3, 17/10/2026: o Rogério reprovou o 3D
 * ("a bacia e o lavatório viraram caixas brancas") e pediu famílias no nível de um projeto feito em
 * software BIM comercial.
 *
 * O QUE É: um gerador de MALHA por tipo de aparelho, a partir das COTAS do tipo (as que o catálogo dá,
 * as de instalação e as de reserva "a conferir"). Nenhum arquivo .rfa/.ifc/malha de fabricante entra
 * aqui (docs/hidro/PESQUISA-OBJETOS-BIM.md: nenhum fabricante autoriza embutir o objeto dele; o
 * BIMobject proíbe, 4.7(g)). A forma é NOSSA: proporções de desenho sobre as cotas do catálogo.
 *
 * COMO ENTRA NA FAMÍLIA: um sólido { forma: "gerada", gerador: "<nome>", p: { <chave>: "<fórmula>" } }
 * do js/familia.js. Na avaliação, as fórmulas viram números e HidLouca.gerar() devolve as PARTES (uma
 * por peça: louça, assento, tampa, torneira, sifão…), cada uma uma malha FECHADA, indexada (normais
 * suaves no 3D) e com o material dela. O familia.js junta as partes por material (uma chamada de desenho
 * por material) e guarda os NÍVEIS DE DETALHE (lod) que o 3D troca pela distância da câmera.
 *
 * FERRAMENTAS (formas compostas):
 *   loft      — liga anéis (seções) de mesma contagem de pontos: seção que muda de forma ao longo da
 *               peça (bacia: pé estreito → corpo → borda oval → cuba por dentro);
 *   torno     — revolução de um perfil em volta de um eixo qualquer (canopla, volante, reservatório);
 *   tubo      — varredura de um círculo por um caminho, com as curvas arredondadas (bica, braço,
 *               engate flexível, sifão sanfonado);
 *   caixaR    — caixa com cantos e arestas arredondados (caixa acoplada, gabinete, painel);
 *   chaikin   — arredondamento de contorno por subdivisão (o filete do perfil da evaporadora).
 * ORÇAMENTO DE TRIÂNGULOS por gerador (ORCAMENTO) e três NÍVEIS: 0 (perto), 1 (médio), 2 (longe).
 *
 * ⚠ REGRAS (cada uma existe por um defeito que ela impede):
 *  1. A envolvente da LOUÇA/CORPO bate com as cotas da família (tools/test-hid-louca.js). Metais, sifão
 *     e engates são ACESSÓRIOS (parte.acessorio = true): saem da conta da envolvente, mas o ponto de
 *     saída deles vai até o conector da família quando a família tem o conector ali.
 *  2. Toda parte é malha FECHADA de volume positivo, sem NaN, normais para fora (o volume com sinal
 *     decide e vira a parte que sair do avesso).
 *  3. Nenhum número de NORMA aqui: todo número é desenho (proporção, raio de arredondamento,
 *     segmentos) — bloco hid:geometria (tools/test-hid-sem-numero-magico.js).
 *  4. Nenhuma marca no nome das partes.
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — daqui até o marcador de fim, todo número é DESENHO (proporção sobre a cota do
     catálogo, raio de arredondamento, segmentos de malha), nunca valor de norma */

  var TAU = Math.PI * 2;
  var LOUCA = "Louça branca", CROMO = "Metal cromado", INOX = "Inox", BRANCO = "Branco", PRETO = "Preto",
      PLAST = "Plástico", PVC = "PVC", ESCURO = "Cinza escuro", CLARO = "Cinza claro", LATAO = "Latão",
      FERRO = "Ferro fundido", AZUL = "Azul", POLI = "Polietileno azul", BORRACHA = "Preto", MARROM = "PVC marrom";
  var NIVEIS = [
    { N: 32, n: 14, arco: 4, k: 4, kv: 3, R: 32 },   /* R = lados das peças redondas dos metais (canopla, base, volante): sem faceta de perto */
    { N: 20, n: 10, arco: 3, k: 2, kv: 2, R: 20 },
    { N: 12, n: 6, arco: 2, k: 1, kv: 1, R: 12 }
  ];

  function sgn(x) { return x < 0 ? -1 : 1; }
  function cl(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function soma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function esc(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function pe(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vx(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function cmp(a) { return Math.sqrt(pe(a, a)); }
  function nrm(a) { var c = cmp(a); return c > 1e-12 ? esc(a, 1 / c) : [0, 0, 0]; }

  /* ------------------------------------------------------------------ MALHA */
  function Malha() { return { v: [], f: [] }; }
  /* FAMÍLIAS R2 (14/11/2026): GRAVAÇÃO DO FABRICANTE na peça — uma placa fina FECHADA (6 faces, 0,3 mm) colada na face do produto, com a
     textura do texto (js/bim.js famMatMarca, o mesmo desenho de letra da marcação dos tubos, js/biminstgeoreal.js canvasMarca) na face
     da frente; as outras faces pegam o canto transparente da textura. c = centro na superfície, n = normal (para fora), u = direção da
     leitura; L × H = tamanho da gravação na peça. A logomarca é a do fabricante (uso liberado, memória familias-logo-e-foto-do-fabricante). */
  function decal(id, texto, cor, c, n, u, L, H) {
    n = nrm(n); u = nrm(u); var v = nrm(vx(n, u)), e = 0.0003, m = Malha(), uv = [];
    function P(a, b, d) { return [c[0] + u[0] * a + v[0] * b + n[0] * d, c[1] + u[1] * a + v[1] * b + n[1] * d, c[2] + u[2] * a + v[2] * b + n[2] * d]; }
    var cs = [[-L / 2, -H / 2], [L / 2, -H / 2], [L / 2, H / 2], [-L / 2, H / 2]], k;
    for (k = 0; k < 4; k++) { var q = P(cs[k][0], cs[k][1], 0.0002); m.v.push(q[0], q[1], q[2]); uv.push(0.002, 0.002); }                     /* fundo (canto transparente) */
    for (k = 0; k < 4; k++) { var q2 = P(cs[k][0], cs[k][1], 0.0002 + e); m.v.push(q2[0], q2[1], q2[2]); uv.push(k === 1 || k === 2 ? 1 : 0, k >= 2 ? 1 : 0); }   /* frente com o texto */
    m.f.push(0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7);
    m.uv = uv;
    return { id: id, nome: "Gravação " + texto, material: "gravação " + texto, acessorio: true, marca: { texto: texto, cor: cor || "#1a1a1a", aspecto: L / H }, m: m };
  }
  function anelAdd(m, pts) { var i0 = m.v.length / 3; for (var i = 0; i < pts.length; i++) m.v.push(pts[i][0], pts[i][1], pts[i][2]); return i0; }
  function liga(m, a, b, n) { for (var j = 0; j < n; j++) { var j2 = (j + 1) % n; m.f.push(a + j, b + j, b + j2, a + j, b + j2, a + j2); } }
  function centro(pts) { var c = [0, 0, 0]; pts.forEach(function (p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }); return esc(c, 1 / pts.length); }
  function tampa(m, pts, inicio) {
    var n = pts.length, a = anelAdd(m, pts), c = centro(pts), ic = m.v.length / 3;
    m.v.push(c[0], c[1], c[2]);
    for (var j = 0; j < n; j++) { var j2 = (j + 1) % n; if (inicio) m.f.push(ic, a + j, a + j2); else m.f.push(ic, a + j2, a + j); }
  }
  function volumeFaces(m, f0) {
    var v = m.v, f = m.f, vol = 0;
    for (var q = f0; q + 2 < f.length; q += 3) {
      var i0 = f[q] * 3, i1 = f[q + 1] * 3, i2 = f[q + 2] * 3;
      vol += v[i0] * (v[i1 + 1] * v[i2 + 2] - v[i1 + 2] * v[i2 + 1]) - v[i0 + 1] * (v[i1] * v[i2 + 2] - v[i1 + 2] * v[i2]) + v[i0 + 2] * (v[i1] * v[i2 + 1] - v[i1 + 1] * v[i2]);
    }
    return vol / 6;
  }
  /* componente do avesso (volume com sinal negativo) → inverte a ordem dos vértices das faces dele */
  function orientar(m, f0) {
    if (volumeFaces(m, f0) >= 0) return;
    for (var k = f0; k + 2 < m.f.length; k += 3) { var t = m.f[k + 1]; m.f[k + 1] = m.f[k + 2]; m.f[k + 2] = t; }
  }
  function pts0(a) { return a.p || a; }
  /* LOFT: liga os anéis na ordem; `quebra` num anel = aresta viva ali (o anel é repetido e a luz não
     amacia a dobra); o.fechado = o último liga no primeiro (anel/toro, sem tampas); senão tampa as pontas */
  function loft(m, aneis, o) {
    o = o || {};
    var f0 = m.f.length, n = pts0(aneis[0]).length, ini = null, prev = null, k;
    for (k = 0; k < aneis.length; k++) {
      var A = aneis[k], P = pts0(A), i = anelAdd(m, P);
      if (prev != null) liga(m, prev, i, n); else ini = i;
      if (A.quebra && k > 0 && k < aneis.length - 1) i = anelAdd(m, P);
      prev = i;
    }
    if (o.fechado) liga(m, prev, ini, n);
    else {
      if (o.ini !== false) tampa(m, pts0(aneis[0]), true);
      if (o.fim !== false) tampa(m, pts0(aneis[aneis.length - 1]), false);
    }
    orientar(m, f0);
    return m;
  }
  function Q(p, q) { var o = { p: p }; if (q) o.quebra = true; return o; }

  /* ------------------------------------------------------------ ANÉIS (SEÇÕES) */
  /* superelipse no plano XZ, na altura y. o = { cx, cz, ax, azF (frente, +z), azB (fundo), p, pB, af }
     p = 2 é elipse; p maior, mais quadrada. af afina a frente (bacia em forma de ovo), afB afina o fundo. */
  function anelSup(y, o, n) {
    var pts = [], j, azB = o.azB != null ? o.azB : o.azF;
    for (j = 0; j < n; j++) {
      var t = TAU * j / n, c = Math.cos(t), s = Math.sin(t), fr = s >= 0;
      var p = fr ? o.p : (o.pB || o.p), e = 2 / p, zn = sgn(s) * Math.pow(Math.abs(s), e);
      var x = o.ax * sgn(c) * Math.pow(Math.abs(c), e) * (1 - (o.af || 0) * (zn + 1) / 2) * (1 - (o.afB || 0) * (1 - zn) / 2);
      pts.push([(o.cx || 0) + x, y, (o.cz || 0) + (fr ? o.azF : azB) * zn]);
    }
    return pts;
  }
  /* retângulo de cantos redondos (arcos de verdade) no plano XZ: 4·(k+1) pontos, mesmo sentido do anelSup */
  function anelRR(y, cx, cz, hx, hz, r, k) {
    r = cl(r, 0.0004, Math.min(hx, hz));
    var pts = [], cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]], c, i;
    for (c = 0; c < 4; c++) {
      var a0 = c * Math.PI / 2, ccx = cs[c][0] * (hx - r), ccz = cs[c][1] * (hz - r);
      for (i = 0; i <= k; i++) { var a = a0 + (Math.PI / 2) * i / k; pts.push([cx + ccx + r * Math.cos(a), y, cz + ccz + r * Math.sin(a)]); }
    }
    return pts;
  }
  /* troca de eixos de um anel feito no plano XZ: "z" → o anel fica no plano XY (loft ao longo de Z);
     "x" → plano YZ (loft ao longo de X) */
  function trocar(pts, eixo) {
    return pts.map(function (p) { return eixo === "z" ? [p[0], p[2], p[1]] : [p[1], p[2], p[0]]; });
  }

  /* --------------------------------------------------------- CAIXA ARREDONDADA */
  /* o = { x0, x1, y0, y1, z0, z1, r (arredondamento das arestas de cima/baixo), rad (canto em planta) } */
  function caixaR(m, o, q) {
    var cx = (o.x0 + o.x1) / 2, cz = (o.z0 + o.z1) / 2, hx = (o.x1 - o.x0) / 2, hz = (o.z1 - o.z0) / 2;
    var r = cl(o.r, 0, Math.min(hx, hz, (o.y1 - o.y0) / 2) * 0.9), rad = o.rad != null ? o.rad : r * 2, kv = r > 0 ? q.kv : 0, an = [], i, a, ins;
    for (i = 0; i <= kv; i++) { a = kv ? (Math.PI / 2) * i / kv : Math.PI / 2; ins = r * (1 - Math.sin(a)); an.push(anelRR(o.y0 + r * (1 - Math.cos(a)), cx, cz, hx - ins, hz - ins, rad - ins, q.k)); }
    for (i = kv; i >= 0; i--) { a = kv ? (Math.PI / 2) * i / kv : Math.PI / 2; ins = r * (1 - Math.sin(a)); an.push(anelRR(o.y1 - r * (1 - Math.cos(a)), cx, cz, hx - ins, hz - ins, rad - ins, q.k)); }
    return loft(m, an);
  }
  /* caixa arredondada deitada: o mesmo, com o "alto" ao longo de Z (painel na parede) */
  function caixaRz(m, o, q) {
    var t = Malha(); caixaR(t, { x0: o.x0, x1: o.x1, y0: o.z0, y1: o.z1, z0: o.y0, z1: o.y1, r: o.r, rad: o.rad }, q);
    var i0 = m.v.length / 3, k;
    for (k = 0; k < t.v.length; k += 3) m.v.push(t.v[k], t.v[k + 2], t.v[k + 1]);
    var f0 = m.f.length;
    for (k = 0; k < t.f.length; k++) m.f.push(t.f[k] + i0);
    orientar(m, f0);
    return m;
  }

  /* ------------------------------------------------------------------ TORNO */
  function baseDe(ax) {
    var a = nrm(ax);
    if (Math.abs(a[1]) > 0.999) return [[1, 0, 0], [0, 0, 1]];
    if (Math.abs(a[0]) > 0.999) return [[0, 1, 0], [0, 0, 1]];
    if (Math.abs(a[2]) > 0.999) return [[1, 0, 0], [0, 1, 0]];
    var u = nrm(vx([0, 1, 0], a)); return [u, vx(a, u)];
  }
  /* perfil [[raio, posição ao longo do eixo]…] girado em volta do eixo `o.eixo` (vetor) passando por o.c;
     o.ex/o.ez estiram a seção (oval); raio 0 na ponta fecha no eixo */
  function torno(m, perfil, n, o) {
    o = o || {};
    var c = o.c || [0, 0, 0], ax = nrm(o.eixo || [0, 1, 0]), b = baseDe(ax), u = b[0], w = b[1], ex = o.ex || 1, ez = o.ez || 1, an = [];
    perfil.forEach(function (q) {
      var pts = [], j;
      for (j = 0; j < n; j++) {
        var t = TAU * j / n, ru = q[0] * Math.cos(t) * ex, rw = q[0] * Math.sin(t) * ez;
        pts.push([c[0] + ax[0] * q[1] + u[0] * ru + w[0] * rw, c[1] + ax[1] * q[1] + u[1] * ru + w[1] * rw, c[2] + ax[2] * q[1] + u[2] * ru + w[2] * rw]);
      }
      an.push(q[2] ? Q(pts, true) : pts);
    });
    return loft(m, an, { ini: perfil[0][0] > 1e-9, fim: perfil[perfil.length - 1][0] > 1e-9, fechado: o.fechado });
  }

  /* ------------------------------------------------------------------- TUBO */
  /* arredonda os cantos do caminho (Bézier quadrática com o canto como controle) */
  function suavizar(cam, rc, arco) {
    if (cam.length < 3 || !(rc > 0)) return cam.slice();
    var out = [cam[0]], i, t;
    for (i = 1; i < cam.length - 1; i++) {
      var A = cam[i - 1], P = cam[i], B = cam[i + 1], dA = sub(A, P), dB = sub(B, P), lA = cmp(dA), lB = cmp(dB);
      var d = Math.min(rc, lA / 2, lB / 2);
      if (!(d > 1e-6)) { out.push(P); continue; }
      var a = soma(P, esc(dA, d / lA)), b = soma(P, esc(dB, d / lB));
      for (t = 0; t <= arco; t++) {
        var s = t / arco, s1 = 1 - s;
        out.push([s1 * s1 * a[0] + 2 * s1 * s * P[0] + s * s * b[0], s1 * s1 * a[1] + 2 * s1 * s * P[1] + s * s * b[1], s1 * s1 * a[2] + 2 * s1 * s * P[2] + s * s * b[2]]);
      }
    }
    out.push(cam[cam.length - 1]);
    return out.filter(function (p, k) { return !k || cmp(sub(p, out[k - 1])) > 1e-7; });
  }
  function densificar(pts, passo) {
    var out = [pts[0]];
    for (var i = 1; i < pts.length; i++) {
      var d = sub(pts[i], pts[i - 1]), L = cmp(d), n = Math.max(1, Math.ceil(L / passo));
      for (var k = 1; k <= n; k++) out.push(soma(pts[i - 1], esc(d, k / n)));
    }
    return out;
  }
  /* o = { rc (raio das curvas), arco, raio: fn(i, total) opcional, ini, fim } */
  function tubo(m, cam, r, n, o) {
    o = o || {};
    var pts = suavizar(cam, o.rc != null ? o.rc : r * 2.5, o.arco || 4);
    if (o.passo) pts = densificar(pts, o.passo);
    if (pts.length < 2) return m;
    var T = [], i;
    for (i = 0; i < pts.length; i++) T.push(nrm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])));
    var up = o.up || (Math.abs(T[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]), N = nrm(sub(up, esc(T[0], pe(up, T[0])))), an = [];
    for (i = 0; i < pts.length; i++) {
      if (i) { N = nrm(sub(N, esc(T[i], pe(N, T[i])))); if (cmp(N) < 0.5) N = nrm(vx(T[i], [0, 0, 1])); }
      var B = vx(T[i], N), ri = o.raio ? o.raio(i, pts.length) : r, ring = [], j;
      for (j = 0; j < n; j++) { var t = TAU * j / n, cs = Math.cos(t) * ri, sn = Math.sin(t) * ri; ring.push([pts[i][0] + N[0] * cs + B[0] * sn, pts[i][1] + N[1] * cs + B[1] * sn, pts[i][2] + N[2] * cs + B[2] * sn]); }
      an.push(ring);
    }
    return loft(m, an, { ini: o.ini !== false, fim: o.fim !== false });
  }

  /* ---------------------------------------------------------------- CHAIKIN */
  function chaikin(pts, it) {
    var p = pts;
    for (var k = 0; k < it; k++) {
      var o = [];
      for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
      p = o;
    }
    return p;
  }
  /* reamostra um contorno fechado em n pontos igualmente espaçados (anéis do loft com a mesma contagem) */
  function reamostrar(pts, n) {
    var L = [0], i, tot;
    for (i = 1; i <= pts.length; i++) { var a = pts[i - 1], b = pts[i % pts.length]; L.push(L[i - 1] + Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]))); }
    tot = L[pts.length]; var out = [], s = 0;
    for (i = 0; i < n; i++) {
      var d = tot * i / n; while (s < pts.length - 1 && L[s + 1] < d) s++;
      var A = pts[s], B = pts[(s + 1) % pts.length], f = (d - L[s]) / Math.max(1e-12, L[s + 1] - L[s]);
      out.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]);
    }
    return out;
  }

  /* gira os vértices [v0, fim) em volta do eixo X que passa por (y, z) */
  function girarX(m, v0, py, pz, ang) {
    var c = Math.cos(ang), s = Math.sin(ang);
    for (var k = v0 * 3; k < m.v.length; k += 3) { var y = m.v[k + 1] - py, z = m.v[k + 2] - pz; m.v[k + 1] = py + y * c - z * s; m.v[k + 2] = pz + y * s + z * c; }
  }

  /* ======================================================== PEÇAS REPETIDAS */
  /* canopla (espelho redondo na parede): eixo para fora da parede */
  function canopla(m, c, eixo, r, esp, n) {
    return torno(m, [[r * 0.6, 0], [r, esp * 0.15], [r * 0.98, esp * 0.55], [r * 0.82, esp * 0.92], [r * 0.45, esp], [r * 0.3, esp]], n, { c: c, eixo: eixo });
  }
  /* volante de registro (manopla redonda com saia) */
  function volante(m, c, eixo, r, h, n) {
    return torno(m, [[r * 0.55, 0], [r * 0.9, h * 0.15], [r, h * 0.45], [r * 0.96, h * 0.8], [r * 0.7, h], [r * 0.2, h * 1.04], [0, h * 1.05]], n, { c: c, eixo: eixo });
  }
  /* engate flexível trançado (cromado) entre dois pontos, com porcas nas pontas */
  function engate(m, cam, q, r) {
    r = r || 0.0055;
    tubo(m, cam, r, Math.max(6, q.n - 4), { rc: 0.03, arco: q.arco });
    var a = cam[0], b = cam[cam.length - 1], da = nrm(sub(cam[1], a)), db = nrm(sub(cam[cam.length - 2], b));
    torno(m, [[r * 1.9, 0], [r * 1.9, 0.016]], 6, { c: a, eixo: da });
    torno(m, [[r * 1.9, 0], [r * 1.9, 0.016]], 6, { c: b, eixo: db });
    return m;
  }
  /* registro de ângulo na parede (canopla + corpo + manopla), saída para cima */
  function registroAngulo(m, c, q) {
    canopla(m, c, [0, 0, 1], 0.024, 0.008, q.n);
    torno(m, [[0.009, 0], [0.009, 0.03], [0.007, 0.034]], q.n, { c: c, eixo: [0, 0, 1] });
    torno(m, [[0.012, 0], [0.012, 0.018], [0.009, 0.022], [0, 0.023]], q.n, { c: [c[0], c[1], c[2] + 0.022], eixo: [-1, 0, 0] });
    return m;
  }
  /* torneira de mesa dos conjuntos (lavatório, cuba, tanque): base, bica alta com arejador e alavanca/cruzeta; c = base no tampo; alcance = distância da bica */
  function torneiraMesa(m, c, alt, alcance, q, alavancaLado) {
    var x = c[0], y = c[1], z = c[2];
    sino(m, c, 0.0236, 0.037, q);
    bicaAlta(m, c, alt * 1.3, alcance, q);
    if (alavancaLado) {
      var d = nrm([1, 1, 0]), o = [x + 0.004, y + 0.019, z];
      haste(m, o, soma(o, esc(d, 0.042)), 0.0105, q.n);
      haste(m, soma(o, esc(d, 0.04)), soma(o, esc(d, 0.056)), 0.006, q.n);
      cruzeta(m, soma(o, esc(d, 0.06)), d, 0.027, q, -Math.PI / 6);
    }
    return m;
  }
  /* válvula de escoamento (ralo da cuba): disco cromado, com o rabicho para baixo até yFim */
  function valvulaEscoamento(m, c, r, yFim, q) {
    torno(m, [[r * 0.3, 0.004], [r, 0.002], [r * 1.05, 0], [r * 0.98, -0.004], [r * 0.6, -0.006]], q.n, { c: c });
    if (yFim < c[1] - 0.01) torno(m, [[0.016, 0], [0.016, c[1] - yFim]], q.n, { c: c, eixo: [0, -1, 0] });
    return m;
  }
  /* louça sem os metais: os furos (torneira no deck, válvula no fundo) ficam à vista, como na foto do produto */
  function furosLouca(partes, pontos, q) {
    var f = parte("furos-louca", "Furos da louça", ESCURO), seg = q.N > 20 ? 20 : 8;
    pontos.forEach(function (p) { torno(f.m, [[p[3], 0], [p[3] * 0.9, 0.001]], seg, { c: [p[0], p[1], p[2]] }); });
    partes.push(f);
  }
  /* furos da válvula vistos de cima (grelha da válvula de escoamento) — longe viram um disco só */
  function raloValvula(partes, c, r, q) {
    var f = parte("furos-valvula", "Furos da válvula", ESCURO, true), k, a;
    if (q.N <= 20) torno(f.m, [[r * 0.55, 0], [r * 0.5, 0.0008]], 8, { c: [c[0], c[1] + 0.0036, c[2]] });
    else for (k = 0; k < 6; k++) { a = k * Math.PI / 3; torno(f.m, [[r * 0.19, 0], [r * 0.17, 0.001]], 8, { c: [c[0] + r * 0.62 * Math.cos(a), c[1] + 0.0027, c[2] + r * 0.62 * Math.sin(a)] }); }
    partes.push(f);
  }
  /* ladrão na parede de trás da cuba: ponto entre dois anéis do loft (no vértice mais ao fundo), com aro de louça saliente */
  function ladrao(partes, lo, A, B, t, q) {
    var i, j = 0;
    for (i = 1; i < A.length; i++) if (A[i][2] < A[j][2]) j = i;
    var a = A[j], b = B[j], p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], n = nrm([0, b[2] - a[2], a[1] - b[1]]);
    if (n[2] < 0) n = [0, -n[1], -n[2]];
    var seg = q.N > 20 ? 16 : 8, f = parte("ladrao", "Furo do ladrão", ESCURO);
    torno(lo.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], seg, { c: p, eixo: n });
    torno(f.m, [[0.0078, 0], [0.0072, 0.0008]], seg, { c: [p[0] + n[0] * 0.0022, p[1] + n[1] * 0.0022, p[2] + n[2] * 0.0022], eixo: n });
    partes.push(f);
  }
  /* sifão de copo cromado: entrada de cima em (x, yEntrada, z), saída horizontal até o ponto `saida` */
  function sifaoCopo(m, ent, saida, q, semCanopla) {
    var x = ent[0], z = ent[2], ys = saida[1], h = 0.13, y0 = ys - 0.075;
    torno(m, [[0.02, 0], [0.033, 0.006], [0.034, 0.03], [0.034, h * 0.85], [0.03, h * 0.92], [0.018, h], [0.016, h]], q.n, { c: [x, y0, z] });
    if (ent[1] > y0 + h + 0.002) torno(m, [[0.0155, 0], [0.0155, ent[1] - (y0 + h)]], q.n, { c: [x, y0 + h, z] });
    tubo(m, [[x, ys, z], [saida[0], ys, saida[2]]], 0.016, q.n, { rc: 0 });
    if (!semCanopla) canopla(m, [saida[0], ys, saida[2]], nrm(sub([x, ys, z], [saida[0], ys, saida[2]])), 0.03, 0.01, q.n);
    return m;
  }
  /* sifão sanfonado (flexível branco), de `ent` descendo em U e voltando para `saida` */
  function sifaoSanfonado(m, ent, saida, q) {
    var x = ent[0], yb = Math.min(ent[1], saida[1]) - 0.11, meio = [x, yb, ent[2] + (saida[2] - ent[2]) * 0.25];
    var cam = [ent, [x, ent[1] - 0.05, ent[2]], meio, [saida[0], yb + 0.02, (meio[2] + saida[2]) / 2], [saida[0], saida[1], saida[2] + (ent[2] > saida[2] ? 0.06 : -0.06)], saida];
    var nn = Math.max(6, q.n - 4);
    tubo(m, cam, 0.02, nn, { rc: 0.05, arco: q.arco + 1, passo: q.N > 20 ? 0.012 : 0.03, raio: function (i) { return q.N > 20 ? (i % 2 ? 0.0205 : 0.0185) : 0.02; } });
    return m;
  }

  /* ================================================================ GERADORES
   * P = parâmetros numéricos (m); q = nível de detalhe. Cada um devolve [parte…]. */
  function parte(id, nome, mat, acessorio) { return { id: id, nome: nome, material: mat, acessorio: !!acessorio, m: Malha() }; }

  /* ======================================================================================
   * LOUÇAS — silhueta tirada do DESENHO TÉCNICO COTADO do produto de referência (ficha pública do
   * fabricante, só as medidas; nada de geometria de família BIM). As seções abaixo são FRAÇÕES das cotas
   * de letra do tipo (A, B, C…), medidas nas vistas frontal, lateral e superior do desenho de referência:
   *   bacia com caixa acoplada .... Celite Azálea 91353 + caixa 13570 (catálogo geral Celite, pág. 32)
   *   bacia convencional ......... Celite Azálea 91303 (pág. 32)
   *   lavatório com coluna ....... Celite Azálea 91006 + coluna 91201 (pág. 32)
   *   lavatório com coluna suspensa Celite Aloha 56005 + 56202 (pág. 22)
   *   cuba de apoio .............. Celite Aloha 56086 (pág. 22)
   *   tanque ..................... Celite G Builders 51264 + coluna 51203 (pág. 50)
   *   mictório ................... Celite 08280 (pág. 52)
   * Cada tipo do catálogo usa as PRÓPRIAS cotas; o desenho de referência dá só as proporções do perfil.
   * ====================================================================================== */
  /* seção em planta: h = altura (m), hw = meia largura, dF/dB = distância da parede à frente/ao fundo (m);
     o = { pF, pB, af (afina a frente), afB (afina o fundo), zW (plano da parede) } */
  function sec(h, hw, dF, dB, o, N) {
    var a = anelSup(h, { cx: 0, cz: o.zW + (dF + dB) / 2, ax: hw, azF: (dF - dB) / 2, azB: (dF - dB) / 2, p: o.pF, pB: o.pB, af: o.af || 0, afB: o.afB || 0 }, N);
    if (o.af || o.afB) { var mx = 0; a.forEach(function (p) { mx = Math.max(mx, Math.abs(p[0])); }); if (mx > 1e-9) a.forEach(function (p) { p[0] *= hw / mx; }); }
    return a;
  }
  /* interpola dois anéis de mesma contagem (t = 0 → A, 1 → B) e soma dy na altura */
  function mistura(A, B, t, dy) { return A.map(function (p, i) { var q = B[i]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + (dy || 0), p[2] + (q[2] - p[2]) * t]; }); }
  function reduz(A, k) { var c = centro(A); return A.map(function (p) { return [c[0] + (p[0] - c[0]) * k, p[1], c[2] + (p[2] - c[2]) * k]; }); }

  /* ---------- assento + tampa (seguem o contorno da borda O e a abertura I do desenho) ---------- */
  function assentoTampa(partes, O, I, aberta, q, eixoDobr) {
    var as = parte("assento", "Assento", BRANCO, true), tp = parte("tampa", "Tampa", BRANCO, true), hS = 0.017, hT = 0.024;   /* vendidos à parte: fora da envolvente da louça */
    var perf = [[0.03, 0], [0, hS * 0.6], [0.05, hS], [0.95, hS], [1, hS * 0.6], [0.97, 0]];
    loft(as.m, perf.map(function (p) { return mistura(O, I, p[0], 0.002 + p[1]); }), { fechado: true });
    var y1 = 0.002 + hS + 0.0025, Ot = reduz(O, 0.985), Ip = reduz(O, 0.12), v0 = tp.m.v.length / 3;
    loft(tp.m, [[0.012, 0], [0, 0.008], [0.05, hT * 0.85], [0.4, hT * 0.98], [1, hT]].map(function (p) { return mistura(Ot, Ip, p[0], y1 + p[1]); }));
    if (aberta) girarX(tp.m, v0, eixoDobr[0] + y1 + 0.01, eixoDobr[1], -1.62);
    var dob = parte("dobradicas", "Dobradiças", BRANCO, true);
    [-1, 1].forEach(function (s) { torno(dob.m, [[0.009, 0], [0.009, 0.026]], q.n, { c: [s * 0.075 - 0.013, eixoDobr[0] + y1 + 0.006, eixoDobr[1]], eixo: [1, 0, 0] }); });
    partes.push(as, tp, dob);
  }

  /* ---------- bacia com caixa acoplada (Azálea 91353) e convencional (Azálea 91303) ----------
     origem = eixo do esgoto no piso; parede em z = −Esgoto_parede. */
  function geoBacia(P, q, comCaixa) {
    var L = P.L, A = P.C, Hb = P.Hb, zW = -P.Ep, N = q.N, partes = [], lo = parte("louca", "Bacia", LOUCA), an = [], o;
    function S(h, hw, dF, dB, oo) { return sec(Hb * h, L * hw, dF, dB, oo, N); }
    var O, I, rimTopo;
    if (comCaixa) {
      /* Azálea 91353: E = A + 15 mm (a caixa fica a 15 mm da parede); perfil lateral e frontal medidos no desenho */
      var E = A + 0.015, oP = { zW: zW, pF: 3, pB: 3 }, oB = { zW: zW, pF: 2.6, pB: 3.2 }, oR = { zW: zW, pF: 2.9, pB: 4, af: 0.16 };
      an.push(Q(S(0, 0.325, E * 0.817, E * 0.19, oP), true));
      an.push(Q(S(0.07, 0.325, E * 0.817, E * 0.19, oP), true));
      /* pé estreito (coluna da frente, 0,23·E de fundo) e a barriga subindo para trás: o vão entre a coluna e a
         saia traseira deixa o SIFÃO aparente na vista lateral, como no desenho */
      an.push(S(0.072, 0.29, E * 0.7875, E * 0.56, oP));
      an.push(S(0.42, 0.25, E * 0.7875, E * 0.57, oP));
      an.push(S(0.52, 0.262, E * 0.84, E * 0.5, oB));
      an.push(S(0.59, 0.275, E * 0.903, E * 0.4, oB));
      an.push(S(0.7, 0.385, E * 0.945, E * 0.24, oB));
      an.push(S(0.765, 0.44, E * 0.966, E * 0.11, oR));
      an.push(S(0.868, 0.476, E * 0.988, 0.032, oR));
      O = S(0.9, 0.5, E, 0.02, oR); an.push(O);
      an.push(S(0.985, 0.5, E, 0.02, oR));
      an.push(S(0.997, 0.497, E - 0.003, 0.023, oR));
      rimTopo = S(1, 0.49, E - 0.009, 0.03, oR); an.push(rimTopo);
      I = S(1, 0.34, E * 0.905, E * 0.47, { zW: zW, pF: 2.3, pB: 2.6, af: 0.28 });
    } else {
      /* Azálea 91303: fundo da louça a 95 mm da parede (D − A = 580 − 485, proporção 0,2·A), fundo reto */
      var g = A * 0.196, oV = { zW: zW + g, pF: 2.8, pB: 8, afB: 0.25 }, oT = { zW: zW + g, pF: 2.3, pB: 3, afB: 0.44 };
      an.push(Q(S(0, 0.273, A * 0.763, 0, oV), true));
      an.push(Q(S(0.06, 0.27, A * 0.763, 0, oV), true));
      an.push(S(0.062, 0.25, A * 0.763, A * 0.42, { zW: zW + g, pF: 2.8, pB: 3 }));
      an.push(S(0.5, 0.222, A * 0.763, A * 0.45, { zW: zW + g, pF: 2.8, pB: 3 }));
      an.push(S(0.56, 0.26, A * 0.78, A * 0.2, oT));
      an.push(S(0.6, 0.3, A * 0.8, 0, oT));
      an.push(S(0.75, 0.43, A * 0.92, 0, oT));
      an.push(S(0.858, 0.476, A * 0.975, 0, oT));
      O = S(0.892, 0.5, A * 0.99, 0, oT); an.push(O);
      an.push(S(0.985, 0.5, A, 0, oT));
      an.push(S(0.997, 0.497, A - 0.003, 0.003, oT));
      rimTopo = S(1, 0.49, A - 0.009, 0.009, oT); an.push(rimTopo);
      I = S(1, 0.387, A * 0.89, A * 0.22, { zW: zW + g, pF: 2.1, pB: 2.1 });
    }
    /* borda por dentro e a cuba até o espelho d'água */
    an.push(mistura(I, rimTopo, -0.06, 0));
    an.push(mistura(reduz(I, 0.98), I, 0, -0.012));
    var Ic = centro(I), fundo = reduz(I, 0.32).map(function (p) { return [p[0], p[1], p[2] - (Ic[2] - zW) * 0.08]; });
    an.push(mistura(reduz(I, 0.86), I, 0, -Hb * 0.16));
    an.push(mistura(reduz(I, 0.6), I, 0, -Hb * 0.33).map(function (p) { return [p[0], p[1], p[2] - 0.02]; }));
    an.push(mistura(fundo, fundo, 0, -Hb * 0.42));
    loft(lo.m, an);
    /* a ALMA do pé (louça contínua atrás da coluna da frente, como no desenho: o fundo sobe côncavo até a plataforma) e,
       em relevo dos dois lados dela, o SIFÃO — o S da própria louça, não um tubo solto — até a saída de esgoto no piso */
    var zb0 = comCaixa ? zW : zW + A * 0.196, Lb = comCaixa ? A + 0.015 : A, rS = L * 0.125, hS = Hb;
    var fAl = comCaixa ? 0.62 : 0.45;
    loft(lo.m, [[0.055, 0.21, 0.085], [0.3, 0.18, 0.085], [0.55, 0.19, 0.085], [0.68, 0.12, 0.16], [0.78, 0.05, 0.29], [0.87, 0.03, 0.34]].map(function (a) {
      return sec(Hb * a[0], L * a[2], Lb * (a[0] > 0.75 ? fAl + 0.1 : fAl), comCaixa ? Lb * a[1] : 0, { zW: zb0, pF: 3, pB: 4 }, Math.max(12, N >> 1));
    }));
    var cS = comCaixa ? [[0.6, 0.45], [0.47, 0.67], [0.35, 0.6], [0.33, 0.32]] : [[0.55, 0.35], [0.42, 0.62], [0.22, 0.56], [0.18, 0.3]];   /* (d/comprimento, h/Hb) do S medido em cada desenho */
    tubo(lo.m, cS.map(function (c) { return [0, hS * c[1], zb0 + Lb * c[0]]; }).concat([[0, hS * 0.1, zW + P.Ep], [0, 0.004, zW + P.Ep]]), rS, Math.max(8, q.n - 4), { rc: rS * 1.6, arco: Math.max(2, q.arco - 1) });
    /* espelho d'água (sifão cheio) */
    var ag = parte("agua", "Espelho d'água", "Água", true), yA = Hb * 0.62, Ia = mistura(reduz(I, 0.52), I, 0, -Hb * 0.38).map(function (p) { return [p[0], p[1], p[2] - 0.022]; });
    loft(ag.m, [mistura(Ia, Ia, 0, yA - Ia[0][1] - 0.004), mistura(Ia, Ia, 0, yA - Ia[0][1])]);
    partes.push(ag);
    /* capas dos parafusos de fixação no pé */
    [-1, 1].forEach(function (s) { torno(lo.m, [[0.011, 0], [0.011, 0.004], [0.008, 0.011], [0, 0.013]], Math.max(6, q.n - 6), { c: [s * L * 0.26, Hb * 0.04, comCaixa ? zW + (A + 0.015) * 0.3 : zW + A * 0.4], eixo: [s, 0.4, 0] }); });
    partes.push(lo);
    /* assento: contorno = borda O recuada 3 mm; na caixa acoplada ele começa na frente da caixa */
    var Os = comCaixa ? sec(Hb, L * 0.49, A + 0.012, P.Pc + 0.04, { zW: zW, pF: 2.35, pB: 3.2, af: 0.16 }, N) : reduz(rimTopo, 0.995);
    Os = Os.map(function (p) { return [p[0], Hb, p[2]]; });
    var Is = I.map(function (p) { return [p[0], Hb, p[2]]; }), zD = comCaixa ? zW + P.Pc + 0.05 : zW + A * 0.2 + 0.03;
    assentoTampa(partes, Os, Is, P.aberta > 0.5, q, [Hb, zD]);
    if (comCaixa) {
      /* caixa 13570: corpo afunila para baixo (frontal: base = 0,9 do topo), tampa com 54 mm e beiral de 27 mm na frente */
      var cx = parte("caixa", "Caixa acoplada", LOUCA), Ht = P.Ht, Pc = P.Pc, hT = Math.min(0.054, (Ht - Hb) * 0.15), z0 = zW + 0.015;
      var kk = q.k + 1;
      loft(cx.m, [Q(anelRR(Hb + 0.004, 0, z0 + Pc / 2, L * 0.44, Pc / 2 - 0.004, 0.028, kk), true), anelRR(Hb + 0.012, 0, z0 + Pc / 2, L * 0.445, Pc / 2, 0.03, kk),
        anelRR(Ht - hT - 0.01, 0, z0 + Pc / 2, L * 0.49, Pc / 2, 0.035, kk), Q(anelRR(Ht - hT, 0, z0 + Pc / 2, L * 0.488, Pc / 2 - 0.002, 0.034, kk), true)]);
      caixaR(cx.m, { x0: -L * 0.52, x1: L * 0.52, y0: Ht - hT, y1: Ht, z0: z0 - 0.003, z1: z0 + Pc + 0.027, r: Math.min(0.016, hT * 0.4), rad: 0.04 }, { k: Math.max(1, q.k - 1), kv: Math.max(1, q.kv - 1) });
      partes.push(cx);
      var bt = parte("botao", "Acionamento duplo", CROMO), zb = z0 + (Pc + 0.027) / 2;
      torno(bt.m, [[0.021, 0], [0.021, 0.003], [0.019, 0.005], [0, 0.005]], q.n + 4, { c: [0, Ht - 0.001, zb] });
      caixaR(bt.m, { x0: -0.017, x1: -0.0015, y0: Ht + 0.003, y1: Ht + 0.0065, z0: zb - 0.014, z1: zb + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
      caixaR(bt.m, { x0: 0.0015, x1: 0.017, y0: Ht + 0.003, y1: Ht + 0.0065, z0: zb - 0.014, z1: zb + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
      partes.push(bt);
    }
    if (P.metais > 0.5) {
      var mt = parte("ligacao", comCaixa ? "Registro e engate flexível" : "Tubo de ligação", CROMO, true), ax = P.Al, ay = P.Aa;
      if (comCaixa) {
        registroAngulo(mt.m, [ax, ay, zW], q);
        var xe = cl(ax, -L * 0.4, L * 0.4);
        engate(mt.m, [[ax, ay + 0.012, zW + 0.022], [ax, ay + 0.05, zW + 0.012], [xe, Hb - 0.05, zW + 0.01], [xe, Hb + 0.012, zW + 0.03]], q);
      } else {
        /* tubo de ligação da válvula: sai da parede no ponto de água e entra no fundo da bacia (bolsa de borracha) */
        canopla(mt.m, [ax, ay, zW], [0, 0, 1], 0.03, 0.008, q.n);
        var zEnt = zW + A * 0.196 + 0.01;
        tubo(mt.m, [[ax, ay, zW], [ax, ay, zW + 0.03], [0, ay, zEnt - 0.012]], 0.0185, q.n, { rc: 0.02, arco: q.arco });
        var bo = parte("bolsa", "Bolsa de ligação", BORRACHA, true);
        torno(bo.m, [[0.026, 0], [0.026, 0.016], [0.02, 0.02]], q.n, { c: [0, ay, zEnt - 0.026], eixo: [0, 0, 1] });
        partes.push(bo);
      }
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- lavatório: bacia (Azálea 91006 / Aloha 56005) ----------
     Desenho Azálea: A = 430 profundidade, B = 530 largura, C = 210 altura da bacia, D = 820 topo.
     Planta em "D": fundo reto na parede, frente redonda; aba de 45 mm nas laterais, 30 mm na frente;
     deck da torneira no fundo (a abertura começa a 0,23·A da parede); válvula a 0,37·A da parede. */
  function baciaLav(m, W, A, Hb, Hc, zW, q) {
    var N = q.N, oD = { zW: zW, pF: 2.3, pB: 8 }, an = [];
    function S(y, hw, dF, dB, oo) { return sec(y, hw, dF, dB, oo || oD, N); }
    /* barriga: de y = Hb − 0,3·C (fim da aba, contorno cheio) até Hb − C (topo da coluna), quarto de elipse */
    [1, 0.92, 0.8, 0.62, 0.4, 0.2, 0].forEach(function (u) {
      var k = Math.sqrt(1 - u * u), y = Hb - Hc * 0.3 - Hc * 0.7 * u;
      an.push(S(y, W * (0.19 + 0.31 * k), A * (0.66 + 0.34 * k), A * 0.22 * (1 - k), { zW: zW, pF: 2.3 + 0.1 * u, pB: 4 + 4 * k }));
    });
    an.push(S(Hb - 0.016, W * 0.5, A, 0));
    an.push(S(Hb - 0.0075, W * 0.5 - 0.0022, A - 0.0022, 0.001));
    an.push(S(Hb - 0.002, W * 0.5 - 0.0065, A - 0.0065, 0.003));
    var topo = S(Hb, W * 0.5 - 0.0125, A - 0.0125, 0.006); an.push(topo);
    var I = S(Hb, W * 0.415, A * 0.93, A * 0.23, { zW: zW, pF: 2.2, pB: 2.6 });
    an.push(mistura(I, topo, -0.05, 0));
    an.push(mistura(reduz(I, 0.985), I, 0, -0.01));
    var Ic = centro(I), dv = (zW + A * 0.37) - Ic[2];
    function D(k, dy, t) { return mistura(reduz(I, k), I, 0, dy).map(function (p) { return [p[0], p[1], p[2] + dv * t]; }); }
    an.push(D(0.9, -Hc * 0.35, 0.3));
    an.push(D(0.62, -Hc * 0.68, 0.7));
    an.push(D(0.2, -Hc + 0.022, 1));
    loft(m, an);
    return { yFundo: Hb - Hc + 0.022, zValv: zW + A * 0.37, y0: Hb - Hc };
  }
  /* coluna Azálea 91201: estreita no meio, alarga no pé e no topo; fundo a 0,245·A da parede */
  function colunaLav(m, A, zW, yTopo, Rc, suspensa, q) {
    var N = q.N, o = { zW: zW, pF: 2.4, pB: 6 };
    function C(h, kw, dF) { return sec(h, Rc * kw, dF, A * 0.245, o, N); }
    if (suspensa) {
      var y0 = yTopo - 0.3;
      loft(m, [C(y0, 1.4, A * 0.5), C(y0 + 0.008, 1.55, A * 0.53), C(y0 + 0.06, 1.68, A * 0.56), C(yTopo - 0.12, 1.95, A * 0.6), C(yTopo, 2.3, A * 0.65)]);
      return;
    }
    loft(m, [Q(C(0, 1.52, A * 0.59), true), C(0.02, 1.52, A * 0.59), C(0.06, 1.25, A * 0.57), C(yTopo * 0.35, 0.975, A * 0.56), C(yTopo * 0.8, 1.15, A * 0.6), C(yTopo, 1.45, A * 0.65)]);
  }
  function geoLavatorio(P, q) {
    var W = P.W, A = P.P, Hb = P.Hb, Hc = P.Hc, zW = -A / 2, partes = [], lo = parte("louca", "Lavatório", LOUCA);
    var b = baciaLav(lo.m, W, A, Hb, Hc, zW, q);
    partes.push(lo);
    /* semColuna (04/12/2026): o lavatório suspenso SEM coluna (a ra-lavatorio antiga: cuba na parede e sifão aparente embaixo).
       As famílias hid- não passam a chave e continuam com a coluna */
    if (!(P.semColuna > 0.5)) {
      var col = parte("coluna", P.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", LOUCA);
      colunaLav(col.m, A, zW, b.y0 + 0.012, P.Rc, P.suspenso > 0.5, q);
      partes.push(col);
    }
    if (!(P.metais > 0.5)) furosLouca(partes, [[0, b.yFundo + 0.0005, b.zValv, 0.022], [0, Hb - 0.0004, zW + A * 0.13, 0.0175]], q);
    if (P.metais > 0.5) {
      var mt = parte("metais", "Misturador, válvula, sifão e engates", CROMO, true), zT = zW + A * 0.13;
      torneiraMesa(mt.m, [0, Hb, zT], 0.15, Math.max(0.09, b.zValv - zT + 0.03), q, true);
      valvulaEscoamento(mt.m, [0, b.yFundo + 0.004, b.zValv], 0.021, b.y0 - 0.02, q);
      raloValvula(partes, [0, b.yFundo + 0.004, b.zValv], 0.021, q);
      sifaoCopo(mt.m, [0, b.y0 - 0.02, b.zValv], [0, P.Ea, zW], q);
      [-1, 1].forEach(function (s) {
        var px = s * P.Af / 2;
        registroAngulo(mt.m, [px, P.Aa, zW], q);
        engate(mt.m, [[px, P.Aa + 0.012, zW + 0.022], [px, P.Aa + 0.06, zW + 0.03], [s * 0.012, Hb - Hc * 0.6, zT], [s * 0.012, Hb - 0.02, zT]], q);
      });
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- cuba (origem = superfície do tampo) ----------
     de apoio — Aloha 56086: oval A = 510 × B = 390, C = 125; parede quase reta (o pé recua 4,5 %), borda
     arredondada, deck da torneira no fundo (furo a E = 80 mm da borda), abertura deslocada para a frente. */
  function geoCuba(P, q) {
    var W = P.W, Pp = P.P, Hc = P.Hc, Ea = Math.max(P.Ea, 0.1), partes = [], lo = parte("louca", "Cuba", LOUCA), mod = Math.round(P.modelo || 0), N = q.N;
    var pp = P.ret > 0.5 ? 4.5 : 2.15, zB = -Pp / 2, yb, yTopo, zv = 0, yF;
    function R(y, hw, dF, dB, p2) { return sec(y, hw, dF, dB, { zW: zB, pF: p2 || pp, pB: p2 || pp }, N); }
    if (mod === 1) {
      /* de embutir/sobrepor: aba fina sobre o tampo e a bacia abaixo dele (desenho sem cota de perfil: proporção) */
      yTopo = 0.008;
      var Ia = R(yTopo, W / 2 - 0.03, Pp - 0.03, 0.03);
      loft(lo.m, [Q(R(0, W / 2, Pp, 0), true), R(0.005, W / 2 - 0.002, Pp - 0.002, 0.002), R(yTopo, W / 2 - 0.008, Pp - 0.008, 0.008), Ia,
        mistura(reduz(Ia, 0.98), Ia, 0, -0.012), mistura(reduz(Ia, 0.93), Ia, 0, -Hc * 0.45), mistura(reduz(Ia, 0.7), Ia, 0, -Hc * 0.85), mistura(reduz(Ia, 0.3), Ia, 0, -Hc + 0.008)]);
      yF = -Hc + 0.012; yb = -Hc;
    } else {
      var dy = mod === 2 ? -Hc * 0.55 : 0;
      yTopo = Hc + dy; yb = dy;
      var Iv = R(yTopo, W * 0.41, Pp - 0.032, 0.11, 2.1);
      var topo = R(yTopo, W / 2 - 0.008, Pp - 0.008, 0.008);
      topo = R(yTopo, W / 2 - 0.014, Pp - 0.014, 0.014);
      loft(lo.m, [Q(R(yb, W * 0.405, Pp * 0.91, Pp * 0.09), true), R(yb + 0.004, W * 0.432, Pp * 0.93, Pp * 0.07), R(yb + 0.018, W * 0.466, Pp * 0.965, Pp * 0.035), R(yb + Hc * 0.42, W * 0.497, Pp * 0.997, Pp * 0.003),
        R(yTopo - 0.03, W / 2, Pp, 0), R(yTopo - 0.012, W / 2 - 0.0015, Pp - 0.0015, 0.0015), R(yTopo - 0.004, W / 2 - 0.006, Pp - 0.006, 0.006), topo,
        mistura(Iv, topo, -0.08, 0), mistura(reduz(Iv, 0.98), Iv, 0, -0.01), mistura(reduz(Iv, 0.9), Iv, 0, -(Hc - 0.02) * 0.5), mistura(reduz(Iv, 0.55), Iv, 0, -(Hc - 0.02) * 0.92), mistura(reduz(Iv, 0.22), Iv, 0, -(Hc - 0.018))]);
      zv = centro(Iv)[2]; yF = yb + 0.018;
      if (!(P.metais > 0.5)) furosLouca(partes, [[0, yF + 0.0005, zv, 0.022]].concat(dy ? [] : [[0, yTopo - 0.0004, zB + Math.min(0.08, Pp * 0.2), 0.0175]]), q);
      if (!dy) ladrao(partes, lo, mistura(reduz(Iv, 0.98), Iv, 0, -0.01), mistura(reduz(Iv, 0.9), Iv, 0, -(Hc - 0.02) * 0.5), 0.45, q);
    }
    partes.push(lo);
    if (P.metais > 0.5) {
      /* Lote 1b: a torneira de embutir ficava 5 cm atrás da cuba MESMO que isso a pusesse atrás da parede (cuba funda, Distancia_parede padrão): agora para 3 cm dentro da parede */
      var mt = parte("metais", "Torneira, válvula e sifão", CROMO, true);
      var zT = mod === 1 ? (num(P.Dp, 0) > Pp / 2 ? Math.max(zB - 0.05, -num(P.Dp, 0) + 0.03) : zB - 0.05) : zB + Math.min(0.08, Pp * 0.2), yT = mod === 1 ? 0 : yTopo, alt = mod === 1 ? 0.18 : Math.max(0.16, Hc * 1.2);
      /* LOTE 3-5 (13/11/2026, cuba de apoio 2.800 → menos triângulos): a válvula fica no fundo da cuba e o corpo dela sob o tampo — o giro com
         menos faces (12 em vez de N) não muda a silhueta nas 3 vistas; a torneira (a peça que aparece) segue no nível de detalhe cheio */
      var qVal = { N: Math.min(q.N, 16), n: Math.min(q.n, 8), arco: Math.min(q.arco, 2), k: q.k, kv: q.kv }, qTor = { N: q.N, n: Math.min(q.n, 12), arco: Math.min(q.arco, 3), k: q.k, kv: q.kv, R: q.R };
      torneiraMesa(mt.m, [0, yT, zT], alt, Math.max(0.1, zv - zT + 0.02), qTor, true);
      valvulaEscoamento(mt.m, [0, yF + 0.003, zv], 0.021, yb - 0.03, qVal);
      raloValvula(partes, [0, yF + 0.003, zv], 0.021, q);
      /* sifão de copo: a saída termina no CONECTOR de esgoto — N23 EMBUTIDO (26/10/2026): com a parede atrás (Distancia_parede além do
         fundo da cuba) a saída do sifão vai até a PAREDE, com a canopla (o tubo de saída do sifão entra no ponto de esgoto da parede);
         sem parede (ilha), no eixo (0, −Esgoto_abaixo_tampo, 0), como antes */
      var yE = -Ea, zc = zv + 0.05, naParede = num(P.Dp, 0) > Pp / 2, zS = naParede ? -num(P.Dp, 0) : 0;
      if (yb - 0.03 > yE + 0.07) {
        /* o sifão de copo e o tubo até ele ficam sob o tampo, à sombra da cuba: menos faces no giro (o orçamento de triângulos do gerador), a mesma forma e as mesmas cotas */
        var qSob = { N: q.N, n: Math.min(q.n, 10), arco: Math.min(q.arco, 2), k: q.k, kv: q.kv };
        tubo(mt.m, [[0, yb - 0.03, zv], [0, yE + 0.075, zv], [0, yE + 0.06, zc]], 0.0155, qSob.n, { rc: 0.02, arco: qSob.arco });
        sifaoCopo(mt.m, [0, yE + 0.06, zc], [0, yE, zS], qSob, !naParede);
      } else tubo(mt.m, [[0, yb - 0.03, zv], [0, yE, zv], [0, yE, zS]], 0.0155, q.n, { rc: 0.02, arco: q.arco });
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- tanque — Celite G Builders 51264 (+ coluna 51203) ----------
     A = 520 profundidade, B = 590 largura, C = 340 altura da cuba, D = 845 topo. Frontal: a cuba afina para
     baixo (fundo = 0,88 do topo), aba de 50 mm no topo; abas internas: laterais 6 %, frente 6 %, fundo 8 %;
     rampa de esfregar na frente (de 0,94·A no topo a 0,57·A no fundo); coluna afunila para o piso (0,46·B → 0,22·B). */
  function geoTanque(P, q) {
    var W = P.W, A = P.P, H = P.H, zW = -A / 2, partes = [], lo = parte("louca", "Tanque", LOUCA), N = q.N, kk = q.k + 1;
    var C = Math.min(0.34, H * 0.4), y0 = H - C;
    function RR(y, hw, dF, dB, r) { return anelRR(y, 0, zW + (dF + dB) / 2, hw, (dF - dB) / 2, r, kk); }
    var ex = [Q(RR(y0, W * 0.4, A * 0.83, 0, 0.055), true), RR(y0 + 0.012, W * 0.428, A * 0.87, 0, 0.06), RR(y0 + 0.05, W * 0.45, A * 0.915, 0, 0.062),
      RR(H - 0.11, W * 0.47, A * 0.965, 0, 0.065), RR(H - 0.062, W * 0.485, A * 0.99, 0, 0.068), RR(H - 0.042, W * 0.498, A + 0.001, 0, 0.07), RR(H - 0.014, W * 0.5, A + 0.003, 0, 0.07), RR(H - 0.004, W * 0.498, A + 0.001, 0, 0.069)];
    var topo = RR(H, W * 0.5 - 0.009, A - 0.006, 0.006, 0.062);
    var iw = W * 0.5 - W * 0.061, iF = A * 0.93, iB = A * 0.15;
    var In = [RR(H, iw + 0.005, iF + 0.005, iB - 0.005, 0.055), RR(H - 0.012, iw, iF, iB, 0.048)];
    [[0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]].forEach(function (s) { var yy = H - 0.012 - (C - 0.05) * s[0]; In.push(RR(yy, iw * (1 - 0.1 * s[0]), A * s[1], iB, 0.045)); });
    In.push(RR(y0 + 0.035, iw * 0.86, A * 0.57, iB + 0.006, 0.035));
    loft(lo.m, ex.concat([topo], In));
    partes.push(lo);
    /* rampa de esfregar: frisos horizontais sobre a rampa da frente */
    var es = parte("esfregador", "Esfregador", LOUCA), nf = q.N > 20 ? 11 : 5;
    for (var i = 0; i < nf; i++) {
      /* o friso assenta na PRÓPRIA rampa (mesmos trechos do loft) e sobressai dela: abaixo da superfície ele sumia */
      var s = 0.12 + 0.8 * i / (nf - 1), yy = H - 0.012 - (C - 0.05) * s, rp = [[0, 0.93], [0.25, 0.9], [0.5, 0.78], [0.75, 0.66], [0.97, 0.58]], j = 1;
      while (j < rp.length - 1 && s > rp[j][0]) j++;
      var dF = A * (rp[j - 1][1] + (rp[j][1] - rp[j - 1][1]) * (s - rp[j - 1][0]) / (rp[j][0] - rp[j - 1][0])) - 0.0025;
      tubo(es.m, [[-iw * 0.76, yy, zW + dF], [iw * 0.76, yy, zW + dF]], 0.0055, Math.max(6, q.n - 6), { rc: 0 });
    }
    partes.push(es);
    /* orelhas de fixação na parede, dos dois lados do bojo (como no produto) */
    [-1, 1].forEach(function (s) { caixaR(lo.m, { x0: s * W * 0.47 - W * 0.022, x1: s * W * 0.47 + W * 0.022, y0: y0 + C * 0.18, y1: H - 0.07, z0: zW + 0.002, z1: zW + 0.026, r: 0.006, rad: 0.01 }, { k: 2, kv: 1 }); });
    /* sem os metais: os dois furos de torneira nos cantos do deck (E = 70 da lateral, F = 40 da parede) */
    var xT = W * 0.5 - 0.07, zT = zW + 0.04;   /* hid:ok geometria do desenho Celite 51264 */
    if (!(P.metais > 0.5)) furosLouca(partes, [[-xT, H - 0.0004, zT, 0.0175], [xT, H - 0.0004, zT, 0.0175]], q);
    var col = parte("coluna", "Coluna", LOUCA);
    function CL(h, hw, dF) { return sec(h, hw, dF, 0.012, { zW: zW, pF: 3, pB: 8 }, N); }
    loft(col.m, [Q(CL(0, W * 0.11, A * 0.35), true), CL(0.012, W * 0.112, A * 0.355), CL(y0 * 0.5, W * 0.17, A * 0.41), CL(y0 + 0.005, W * 0.23, A * 0.475)]);
    partes.push(col);
    if (P.metais > 0.5) {
      var mt = parte("metais", "Torneira e válvula", CROMO, true);
      torneiraMesa(mt.m, [-xT, H, zT], 0.1, 0.14, q, true);   /* o produto recebe a torneira na própria louça, no canto */
      furosLouca(partes, [[xT, H - 0.0004, zT, 0.0175]], q);
      var zr = zW + 0.115;
      valvulaEscoamento(mt.m, [0, y0 + 0.037, zr], 0.022, y0 - 0.03, q);
      tubo(mt.m, [[0, y0 - 0.03, zr], [0, 0.06, zr], [0, 0.025, zW + 0.03], [0, 0.025, zW]], 0.02, q.n, { rc: 0.04, arco: q.arco });
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- mictório — Celite 08280 ----------
     Largura 345, profundidade 315, altura 565 (D = 940 do topo ao piso). Frontal: topo estreito (0,41·L), o mais
     largo a 0,49·H, lábio a 0,41·H, sifão em "V" até 75 mm no pé. Lateral: capuz fino no alto, lábio na frente a
     0,41·H (= A), sifão atrás (0,59·A no pé). A concha abre num plano inclinado do alto (0,2·A) ao lábio (A). */
  function geoMictorio(P, q) {
    var W = P.W, A = P.P, H = P.H, zW = -A / 2, N = q.N, partes = [], lo = parte("louca", "Mictório", LOUCA);
    /* anel no plano XY (x, y) na profundidade d (+z inclinação), "ovo" de topo estreito e pé estreito */
    function E(d, cy, ax, up, dn, afT, afB, incl) {
      var a = anelSup(0, { cx: 0, cz: cy, ax: ax, azF: up, azB: dn, p: 2.2, pB: 2.4, af: afT, afB: afB }, N), mx = 0;
      a.forEach(function (p) { mx = Math.max(mx, Math.abs(p[0])); }); if (mx > 1e-9) a.forEach(function (p) { p[0] *= ax / mx; });
      return a.map(function (p) { return [p[0], p[2], zW + d + (incl || 0) * (p[2] - cy)]; });
    }
    var sl = -(0.8 * A) / (0.48 * H), cyR = 0.66 * H;
    var an = [Q(E(0.0, 0.5 * H, W / 2, 0.5 * H, 0.5 * H, 0.8, 0.78), true), E(0.01, 0.5 * H, W / 2, 0.5 * H, 0.5 * H, 0.8, 0.78),
      E(0.3 * A, 0.53 * H, W / 2 * 0.99, 0.47 * H, 0.4 * H, 0.78, 0.6), E(0.6 * A, cyR, W / 2 * 0.96, 0.31 * H, 0.27 * H, 0.7, 0.25, sl * 0.55),
      E(0.62 * A, cyR, W / 2 * 0.9, 0.26 * H, 0.245 * H, 0.68, 0.15, sl), E(0.6 * A, cyR, W / 2 * 0.74, 0.215 * H, 0.2 * H, 0.66, 0.12, sl),
      E(0.45 * A, cyR + 0.01, W / 2 * 0.66, 0.19 * H, 0.17 * H, 0.6, 0.1, sl * 0.8), E(0.22 * A, cyR + 0.02, W / 2 * 0.5, 0.16 * H, 0.12 * H, 0.4, 0.1, sl * 0.4),
      E(0.08 * A, cyR + 0.02, W / 2 * 0.3, 0.1 * H, 0.08 * H, 0.3, 0.1)];
    loft(lo.m, an);
    /* os três furos de escoamento no piso da concha (foto do produto): no vértice mais baixo entre os dois anéis do piso */
    var ra = an[5], rb = an[6], jm = 0, jj;
    for (jj = 1; jj < ra.length; jj++) if (ra[jj][1] < ra[jm][1]) jm = jj;
    var pf = [0, 0, 0].map(function (v, k) { return ra[jm][k] + (rb[jm][k] - ra[jm][k]) * 0.45; }), nf2 = nrm([0, rb[jm][2] - ra[jm][2], ra[jm][1] - rb[jm][1]]);
    if (nf2[1] < 0) nf2 = [0, -nf2[1], -nf2[2]];
    var fm = parte("furos-louca", "Furos de escoamento", ESCURO);
    [-1, 0, 1].forEach(function (s) { torno(fm.m, [[0.0042, 0], [0.0036, 0.0012]], q.N > 20 ? 10 : 6, { c: [s * 0.017 + nf2[0], pf[1] + nf2[1] * 0.0008, pf[2] + nf2[2] * 0.0008], eixo: nf2 }); });
    partes.push(fm);
    /* corpo do sifão (abaixo do lábio, encostado na parede) */
    var o = { zW: zW, pF: 2.1, pB: 8 };
    loft(lo.m, [Q(sec(0, W * 0.11, A * 0.59, 0.005, o, N), true), sec(0.004, W * 0.115, A * 0.595, 0.005, o, N), sec(0.15 * H, W * 0.22, A * 0.6, 0.005, o, N), sec(0.32 * H, W * 0.34, A * 0.66, 0.005, o, N), sec(0.42 * H, W * 0.36, A * 0.6, 0.005, o, N)]);
    partes.push(lo);
    if (P.metais > 0.5) {
      var mt = parte("metais", "Válvula de mictório e saída", CROMO, true);
      /* o ponto de água (Ya) e a saída de esgoto (Ye) vêm da ficha (Agua_altura/Esgoto_altura da família), sobre a base da louça */
      var Ya = P.Ya > 0 ? P.Ya : H, Ye = P.Ye > 0 ? P.Ye : 0.02;
      canopla(mt.m, [0, Ya, zW], [0, 0, 1], 0.025, 0.008, q.n);
      tubo(mt.m, [[0, Ya, zW], [0, Ya, zW + 0.06], [0, Ya - 0.05, zW + 0.06]], 0.009, q.n, { rc: 0.02, arco: q.arco });
      torno(mt.m, [[0.02, 0], [0.02, 0.06], [0.016, 0.07], [0, 0.072]], q.n, { c: [0, Ya + 0.005, zW + 0.06] });
      if (Ya - 0.05 > H) torno(mt.m, [[0.013, 0], [0.009, 0.006], [0.009, Ya - 0.05 - H + 0.012]], q.n, { c: [0, H - 0.012, zW + 0.06] });   /* descida até a entrada no topo da louça (antes ficava solta no ar) */
      torno(mt.m, [[0.011, 0], [0.016, 0.004], [0, 0.008]], q.n, { c: [0, Ya + 0.077, zW + 0.06], eixo: [0, 1, 0] });
      tubo(mt.m, [[0, Ye + 0.02, zW + 0.05], [0, Ye, zW + 0.03], [0, Ye, zW]], 0.02, q.n, { rc: 0.015, arco: q.arco });
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- pia de cozinha (bancada inox com cuba prensada) ---------- */
  function geoPia(P, q) {
    var L = P.L, Pp = P.P, Hc = P.Hc, partes = [], ix = parte("bancada", "Bancada e cuba", INOX), k = q.k + 1;
    var wc = Math.min(0.5, L * 0.42) / 2, pc = Math.min(Pp - 0.12, 0.42) / 2, rc = 0.05, ab = 0.035, e = 0.0012;
    function R(y, hx, hz, r) { return anelRR(y, 0, 0, hx, hz, r, k); }
    var hx = L / 2, hz = Pp / 2;
    loft(ix.m, [
      Q(R(0, hx, hz, 0.012), true), R(0, wc + 0.008, pc + 0.008, rc + 0.008), R(-0.008, wc, pc, rc), R(-Hc * 0.5, wc - 0.004, pc - 0.004, rc), R(-Hc + 0.025, wc - 0.008, pc - 0.008, rc),
      R(-Hc + 0.004, wc - 0.03, pc - 0.03, rc - 0.02), R(-Hc, wc - 0.05, pc - 0.05, rc - 0.03),
      R(-Hc - e, wc - 0.05, pc - 0.05, rc - 0.03), R(-Hc + 0.004 - e, wc - 0.03 + e, pc - 0.03 + e, rc - 0.02), R(-Hc + 0.025, wc - 0.008 + e, pc - 0.008 + e, rc), R(-0.008 - e, wc + e, pc + e, rc),
      Q(R(-0.012, wc + 0.012, pc + 0.012, rc + 0.012), true), Q(R(-0.012, hx - 0.006, hz - 0.006, 0.01), true), R(-ab, hx - 0.006, hz - 0.006, 0.01), Q(R(-ab, hx, hz, 0.012), true)
    ], { fechado: true });
    loft(ix.m, [R(-Hc - e, wc - 0.048, pc - 0.048, rc - 0.028), R(-Hc, wc - 0.048, pc - 0.048, rc - 0.028)]);   /* o fundo da cuba: o loft fechado em anel deixava o meio aberto */
    partes.push(ix);
    /* frisos do escorredor (dos dois lados da cuba) */
    var fr = parte("frisos", "Frisos do escorredor", INOX), x0 = wc + 0.04, x1 = hx - 0.05;
    if (x1 - x0 > 0.08) [-1, 1].forEach(function (s) {
      for (var i = 0; i < 7; i++) { var z = -pc * 0.75 + i * pc * 0.25; caixaR(fr.m, { x0: s > 0 ? x0 : -x1, x1: s > 0 ? x1 : -x0, y0: -0.002, y1: 0.003, z0: z - 0.004, z1: z + 0.004, r: 0.0012, rad: 0.004 }, q); }
    });
    partes.push(fr);
    if (P.metais > 0.5) {
      var mt = parte("metais", "Torneira de bica móvel e válvula", CROMO, true), zT = -hz + 0.045, alt = 0.282;   /* Docol Uno 00524906 (pág. 95): 282 de altura, arejador a 190, alcance 153, base Ø 52 */
      var x = 0, y = 0;
      torno(mt.m, [[0.026, 0], [0.026, 0.008], [0.02, 0.016], [0.019, 0.111], [0.017, 0.125], [0, 0.13]], q.n, { c: [x, y, zT] });
      tubo(mt.m, [[x, 0.12, zT], [x, alt, zT], [x, alt, zT + 0.153], [x, 0.19 + 0.022, zT + 0.153]], 0.011, Math.max(8, q.n - 2), { rc: 0.06, arco: q.arco + 2 });
      torno(mt.m, [[0.013, 0], [0.013, 0.022], [0.01, 0.025]], q.n, { c: [x, 0.19 + 0.025, zT + 0.153], eixo: [0, -1, 0] });
      tubo(mt.m, [[x + 0.018, 0.1, zT], [x + 0.066, 0.111, zT]], 0.006, 8, { rc: 0 });
      valvulaEscoamento(mt.m, [0, -Hc + 0.002, 0], 0.045, -Hc - 0.03, q);
      raloValvula(partes, [0, -Hc + 0.002, 0], 0.045, q);
      partes.push(mt);
      var sf = parte("sifao", "Sifão sanfonado", BRANCO, true);
      sifaoSanfonado(sf.m, [0, -Hc - 0.03, 0], [0, -Hc - 0.06, -hz + 0.02], q);
      partes.push(sf);
    }
    return partes;
  }

  /* ---------- chuveiro / ducha (braço de parede; elétrico opcional) ---------- */
  function geoChuveiro(P, q) {
    var L = P.L, H = P.H, Pp = P.P, partes = [], mt = parte("metais", "Braço e ducha", CROMO);
    canopla(mt.m, [0, 0, 0], [0, 0, 1], 0.03, 0.01, q.n);
    /* braço de parede: sai do ponto de água subindo em ângulo e termina na vertical sobre o crivo */
    var zc = Pp - L / 2, yc = H - 0.035;
    if (P.eletrico > 0.5) {
      /* elétrico: o cano entra QUASE NA HORIZONTAL no flanco do corpo, a 0,32 da altura a partir do topo (desenho Maxi Ducha) */
      var Re = 0.0655, he = 0.156, ytop = 0.05, zce = Pp - Re;
      tubo(mt.m, [[0, 0, 0.005], [0, 0, 0.05], [0, ytop - he * 0.32, zce - Re * 0.55]], 0.0105, q.n, { rc: 0.03, arco: q.arco });
      var el = parte("chuveiro", "Chuveiro elétrico", BRANCO);
      torno(el.m, [[0, 0], [Re * 0.5, 0.003], [Re * 0.65, 0.015], [Re * 0.68, 0.04], [Re * 0.68, he * 0.55], [Re * 0.76, he * 0.66], [Re * 0.93, he * 0.76], [Re, he * 0.82], [Re, he * 0.9], [Re * 0.88, he * 0.96], [Re * 0.6, he], [0, he]], q.N, { c: [0, ytop, zce], eixo: [0, -1, 0] });
      torno(el.m, [[0.012, 0], [0.012, 0.03], [0.015, 0.032], [0.015, 0.045]], q.n, { c: [0, ytop - he * 0.32, zce - Re * 0.6], eixo: [0, 0, -1] });
      var cr = parte("crivo", "Espalhador e seletor", PLAST);
      torno(cr.m, [[Re * 0.86, 0], [Re * 0.86, 0.004], [0, 0.007]], q.N, { c: [0, ytop - he, zce], eixo: [0, -1, 0] });
      caixaR(cr.m, { x0: -0.022, x1: 0.022, y0: ytop - 0.03, y1: ytop - 0.018, z0: zce + Re * 0.6, z1: zce + Re * 0.72, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 });
      var fu = parte("furos", "Furos do espalhador", ESCURO), aneisE = [[Re * 0.2, 6], [Re * 0.42, 12], [Re * 0.64, 18]];
      if (q.N > 20) aneisE.forEach(function (an) { for (var f = 0; f < an[1]; f++) { var tf = TAU * f / an[1]; torno(fu.m, [[0.0022, 0], [0.001, 0.0022]], 5, { c: [Math.cos(tf) * an[0], ytop - he - 0.0058, zce + Math.sin(tf) * an[0]], eixo: [0, -1, 0] }); } });
      torno(cr.m, [[0.013, 0], [0.013, 0.008, 1], [0.010, 0.010], [0, 0.0105]], q.n + 6, { c: [Re * 0.92, ytop - he * 0.84, zce], eixo: [1, 0, 0] });   /* seletor de temperatura */
      partes.push(el, cr); if (q.N <= 20) torno(fu.m, [[Re * 0.6, 0], [Re * 0.5, 0.0012]], 8, { c: [0, ytop - he - 0.0058, zce], eixo: [0, -1, 0] });
      partes.push(fu);
      partes.unshift(mt);
      return partes;
    }
    if (P.est > 0.5) return chuveiroClassico(P, q);
    tubo(mt.m, [[0, 0, 0.005], [0, 0, 0.04], [0, yc * 0.85, zc * 0.75], [0, yc, zc], [0, yc - 0.03, zc]], 0.0105, q.n, { rc: 0.045, arco: q.arco + 1 });
    {
      var R2 = L / 2;
      torno(mt.m, [[0.011, 0], [0.016, 0.012], [R2 * 0.7, 0.024], [R2, 0.032], [R2 * 0.99, 0.04], [R2 * 0.94, 0.044]], q.N, { c: [0, yc - 0.03, zc], eixo: [0, -1, 0] });
      var cr2 = parte("crivo", "Face do crivo", PRETO);
      torno(cr2.m, [[R2 * 0.92, 0], [R2 * 0.92, 0.002], [0, 0.004]], q.N, { c: [0, yc - 0.03 - 0.044, zc], eixo: [0, -1, 0] });
      partes.push(cr2);
    }
    partes.unshift(mt);
    return partes;
  }
  /* ---------- chuveiro de parede — Docol Clássico 00118406 (catálogo geral pág. 186) ----------
     Flange Ø52 (G 1/2"), braço que sai HORIZONTAL e curva para baixo, articulação, cabeça em sino Ø95,8 inclinada e a face com anéis de bicos.
     Cotas: 223,7 da parede à borda do crivo, 113,7 do eixo do braço à face. A flange é o acabamento (fora da envolvente). */
  function chuveiroClassico(P, q) {
    var mt = parte("metais", "Braço e ducha", CROMO), fg = parte("canopla", "Flange de apoio", CROMO, true), cr = parte("crivo", "Face do crivo", CLARO), bk = parte("bicos", "Bicos do crivo", ESCURO);
    var Rc = 0.0479, ang = 0.34, a = [0, -Math.cos(ang), Math.sin(ang)], F = [0, -0.1137, 0.2237 - Rc], h = 0.066, p = sub(F, esc(a, h)), N = q.R, k, j;
    flange(fg.m, [0, 0, 0], [0, 0, 1], 0.026, 0.014, q.R);
    tubo(mt.m, [[0, 0, 0.006], [0, 0, p[2] + a[2] / a[1] * -p[1]], p], 0.0105, q.n + 2, { rc: 0.075, arco: q.arco + 4, up: [1, 0, 0] });
    /* porca, articulação (bola) e a cabeça em sino */
    torno(mt.m, [[0.0105, -0.006], [0.0162, -0.004, 1], [0.0162, 0.012, 1], [0.0125, 0.014, 1], [0.0196, 0.019], [0.0245, 0.027], [0.0252, 0.034], [0.0215, 0.041, 1], [0.028, 0.048], [0.039, 0.0535], [0.0468, 0.057], [Rc, 0.06, 1], [Rc, 0.064, 1], [0.0445, h, 1], [0.043, h - 0.001]], N, { c: p, eixo: a });
    torno(cr.m, [[0.043, -0.001], [0.043, 0.0012, 1], [0.012, 0.0022], [0, 0.0024]], N, { c: F, eixo: a });
    var w = nrm(vx(a, [1, 0, 0])), aneis = [[0.0105, 6], [0.022, 11], [0.0335, 17]];
    if (q.N > 12) aneis.forEach(function (an) {
      if (q.N <= 20) an = [an[0], Math.ceil(an[1] / 2)];
      for (k = 0; k < an[1]; k++) { var t = TAU * k / an[1]; j = soma(F, soma(esc([1, 0, 0], an[0] * Math.cos(t)), esc(w, an[0] * Math.sin(t)))); torno(bk.m, [[0.0021, 0.0012], [0.0012, 0.0042]], 5, { c: j, eixo: a }); }
    });
    if (q.N <= 12) torno(bk.m, [[0.012, 0.002], [0.009, 0.0036]], 8, { c: F, eixo: a });   /* longe: os bicos viram um só disco */
    var partes = [mt, fg, cr, bk];
    return ajustar(partes, P.L, P.H, P.P);
  }

  /* ---------- ducha higiênica — Docol Trio 00502606 (catálogo geral pág. 44) ----------
     Registro de parede (flange Ø52, projeção 85,7, cruzeta), saída para baixo, flexível corrugado de 1,20 m, suporte de parede (projeção 32,8)
     ao lado e o gatilho (Ø24, 151,3 de altura) com a cabeça de crivo e a alavanca. O flexível fica fora da envolvente. */
  function curva(pts, passo) {   /* Catmull-Rom pelos pontos, amostrada a cada ~passo metros */
    var out = [pts[0]], i, k, c;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], n = Math.max(2, Math.ceil(cmp(sub(p2, p1)) / passo));
      for (k = 1; k <= n; k++) {
        var t = k / n, t2 = t * t, t3 = t2 * t, o = [0, 0, 0];
        for (c = 0; c < 3; c++) o[c] = 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3);
        out.push(o);
      }
    }
    return out;
  }
  function geoDucha(P, q) {
    var mt = parte("metais", "Registro, suporte e gatilho", CROMO), fl = parte("flexivel", "Flexível", CROMO, true), cv = parte("crivo", "Crivo do gatilho", ESCURO), ga = parte("gatilho", "Gatilho (ABS)", BRANCO);
    var gx = 0.125, gz = 0.036, N = q.R;
    /* registro */
    flange(mt.m, [0, 0, 0], [0, 0, 1], 0.026, 0.012, N);
    haste(mt.m, [0, 0, 0.010], [0, 0, 0.060], 0.0132, q.n + 4);
    torno(mt.m, [[0.0132, 0], [0.0152, 0.0015, 1], [0.0152, 0.008, 1], [0.0105, 0.010, 1], [0.0062, 0.013]], q.n + 4, { c: [0, 0, 0.053], eixo: [0, 0, 1] });
    cruzeta(mt.m, [0, 0, 0.0745], [0, 0, 1], 0.028, q, Math.PI / 2);
    torno(mt.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.03, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], q.n + 2, { c: [0, -0.008, 0.036], eixo: [0, -1, 0] });
    /* suporte de parede */
    torno(mt.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, gz - 0.012]], q.n + 6, { c: [gx, -0.018, 0], eixo: [0, 0, 1] });
    torno(mt.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], q.n + 6, { c: [gx, -0.029, gz] });
    /* gatilho: cabo, pescoço e a cabeça com o crivo voltado para a frente */
    torno(ga.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], q.n + 6, { c: [gx, -0.068, gz] });
    var d = nrm([0, 0.28, 1]), c = [gx, 0.064, gz - 0.008];
    torno(ga.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], q.n + 6, { c: c, eixo: d });
    var face = soma(c, esc(d, 0.0448)), w = nrm(vx(d, [1, 0, 0])), k, p;
    torno(cv.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], q.n + 6, { c: face, eixo: d });
    if (q.N > 20) for (k = 0; k < 13; k++) {
      var rr = k === 0 ? 0 : (k < 5 ? 0.0048 : 0.0094), t = k < 5 ? TAU * k / 4 : TAU * (k - 4) / 9;
      p = soma(face, soma([rr * Math.cos(t), 0, 0], esc(w, rr * Math.sin(t))));
      torno(mt.m, [[0.0015, 0.0006], [0.0006, 0.0028]], 5, { c: p, eixo: d });
    }
    /* alavanca do gatilho, presa sob a cabeça */
    bica(ga.m, [[gx, 0.060, gz + 0.020], [gx, 0.052, gz + 0.029], [gx, 0.034, gz + 0.0305], [gx, 0.012, gz + 0.027], [gx, 0.000, gz + 0.0215]],
      [[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], q.N > 20 ? 10 : 6, 2.6);
    /* flexível corrugado: do registro ao pé do cabo, em laço */
    var cam = curva([[0, -0.052, 0.036], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [gx, -0.068, gz]],
      q.N > 20 ? 0.0105 : (q.N > 12 ? 0.022 : 0.045));
    tubo(fl.m, cam, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (i) { return q.N > 20 && i % 2 ? 0.0050 : 0.0074; } });
    torno(fl.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], q.n, { c: [0, -0.052, 0.036], eixo: [0, -1, 0] });
    var partes = [mt, ga, fl]; if (cv.m.f.length) partes.splice(1, 0, cv);
    return ajustar(partes, P.W, P.H, P.P);
  }

  /* cilindro com as duas arestas chanfradas, do ponto a ao ponto b */
  function haste(m, a, b, r, n) {
    var d = sub(b, a), L = cmp(d), ch = Math.min(r * 0.22, L * 0.2);
    return torno(m, [[r - ch, 0, 1], [r, ch, 1], [r, L - ch, 1], [r - ch, L, 1]], n, { c: a, eixo: d });
  }
  /* canopla/flange de parede Ø52: borda, ombro cônico e o cubo de onde sai o corpo */
  function flange(m, c, eixo, r, esp, n) {
    return torno(m, [[r * 0.95, 0, 1], [r, 0.0016], [r * 0.98, 0.0038, 1], [r * 0.83, esp * 0.62], [r * 0.62, esp * 0.96], [r * 0.46, esp, 1]], n, { c: c, eixo: eixo });
  }
  /* base de mesa em sino (torneira e misturador de lavatório): Ø47–50 no tampo, afinando até o pescoço */
  function sino(m, c, r, h, q) {
    return torno(m, [[r * 0.95, 0, 1], [r, 0.0048, 1], [r * 0.9, h * 0.3], [r * 0.7, h * 0.66], [r * 0.56, h * 0.9, 1], [r * 0.46, h, 1]], q.R, { c: c });
  }
  /* volante em cruzeta de três braços com as pontas levantadas (Trio); ax = eixo da haste */
  function cruzeta(m, c, ax, R, q, giro) {
    var a = nrm(ax), b = baseDe(a), u = b[0], w = b[1], n = q.N > 20 ? 8 : (q.N > 12 ? 6 : 4), k, i, j;
    torno(m, [[0.0078, -0.0085, 1], [0.0098, -0.0065], [0.0104, 0.004], [0.0086, 0.008], [0, 0.011]], q.N > 20 ? 16 : (q.N > 12 ? 12 : 8), { c: c, eixo: a });
    /* [raio, meia largura, meia espessura, torção (rad), levante] */
    var est = [[0.007, 0.0080, 0.0056, 0, 0], [R * 0.52, 0.0062, 0.0046, 0.07, -0.0003], [R * 0.82, 0.0066, 0.0043, 0.14, 0.0004], [R * 0.96, 0.0070, 0.0042, 0.18, 0.0018], [R * 1.02, 0.0038, 0.0026, 0.19, 0.0028]];
    for (k = 0; k < 3; k++) {
      var an = [];
      for (i = 0; i < est.length; i++) {
        var e = est[i], t = (giro || 0) + TAU * k / 3 + e[3], rad = soma(esc(u, Math.cos(t)), esc(w, Math.sin(t))), lat = vx(a, rad), anel = [];
        for (j = 0; j < n; j++) {
          var ph = TAU * j / n;
          anel.push(soma(soma(soma(c, esc(rad, e[0])), esc(lat, e[1] * Math.cos(ph))), esc(a, e[4] + e[2] * Math.sin(ph))));
        }
        an.push(anel);
      }
      loft(m, an);
    }
    return m;
  }
  /* bica de seção variável: cam = pontos no plano YZ; sec = [meia largura, meia altura] em cada ponto */
  function bica(m, cam, sec_, n, p) {
    var an = [], i, j, e = 2 / (p || 2);
    for (i = 0; i < cam.length; i++) {
      var T = nrm(sub(cam[Math.min(i + 1, cam.length - 1)], cam[Math.max(i - 1, 0)])), B = vx(T, [1, 0, 0]), anel = [];
      for (j = 0; j < n; j++) {
        var t = TAU * j / n, cs = Math.cos(t), sn = Math.sin(t);
        anel.push(soma(soma(cam[i], [sec_[i][0] * sgn(cs) * Math.pow(Math.abs(cs), e), 0, 0]), esc(B, sec_[i][1] * sgn(sn) * Math.pow(Math.abs(sn), e))));
      }
      an.push(anel);
    }
    return loft(m, an);
  }
  /* bica em pescoço de ganso: sobe de (y0, z0), faz o arco até a frente (rz, ry) e termina no arejador apontado para baixo.
     yArco = altura do centro do arco; yBoca = altura da saída; devolve [z, y] da boca */
  function ganso(m, x, y0, z0, yArco, rz, ry, yBoca, r, q, comJunta) {
    var cam = [[x, y0, z0]], na = q.N > 20 ? 11 : (q.N > 12 ? 8 : 6), i, t;
    for (i = 0; i <= na; i++) { t = Math.PI - (Math.PI - 0.12) * i / na; cam.push([x, yArco + ry * Math.sin(t), z0 + rz + rz * Math.cos(t)]); }
    var fim = cam[cam.length - 1], d = nrm([0, -1, 0.2]), ha = 0.02, yj = yBoca + ha * 0.98;
    var pj = fim[1] > yj ? soma(fim, esc(d, (fim[1] - yj) / -d[1])) : fim;
    cam.push(pj);
    tubo(m, cam, r, q.N > 20 ? 14 : (q.N > 12 ? 10 : 6), { rc: 0, up: [1, 0, 0] });
    if (comJunta) torno(m, [[r * 0.7, 0], [r * 0.7, 0.0035]], q.n, { c: pj, eixo: d });
    var c = comJunta ? soma(pj, esc(d, 0.0035)) : pj;
    torno(m, [[r * 1.02, 0, 1], [r * 1.18, 0.0014, 1], [r * 1.18, ha * 0.64], [r * 1.05, ha * 0.69, 1], [r * 1.18, ha * 0.74], [r * 1.18, ha, 1], [r * 0.66, ha - 0.0022, 1]], q.n + 6, { c: c, eixo: d });
    return [c[2] + d[2] * ha, c[1] + d[1] * ha];
  }
  /* castelo da torneira de parede: ombro, porca e haste até a cruzeta */
  function castelo(m, c, alt, q) {
    torno(m, [[0.0126, 0.004], [0.0112, 0.014, 1], [0.0098, 0.024, 1], [0.0064, 0.026, 1], [0.0064, alt - 0.017, 1], [0.0088, alt - 0.0155, 1], [0.0088, alt - 0.003, 1]], q.n + 2, { c: c });
    return m;
  }
  /* ---------- torneira de jardim/tanque de parede (Trio 1130) e longa (1158) ---------- */
  function torneiraJardim(partes, q) {
    var mt = partes[0].m, bi = parte("espigao", "Bico para mangueira", BRANCO);
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.012, q.R);
    haste(mt, [0, 0, 0.010], [0, 0, 0.052], 0.0112, q.n + 2);
    torno(mt, [[0.0112, 0], [0.0132, 0.001, 1], [0.0132, 0.006, 1], [0.0112, 0.007]], q.n, { c: [0, 0, 0.014], eixo: [0, 0, 1] });
    torno(mt, [[0.0112, 0], [0.0146, 0.008], [0.0150, 0.016], [0.0122, 0.028]], q.n + 2, { c: [0, 0, 0.048], eixo: [0, 0, 1] });
    castelo(mt, [0, 0, 0.062], 0.057, q);
    cruzeta(mt, [0, 0.060, 0.062], [0, 1, 0], 0.0285, q, Math.PI / 2);
    var d = nrm([0, -1, 0.24]), p0 = [0, -0.020, 0.0915];
    tubo(mt, [[0, 0, 0.070], [0, -0.001, 0.081], [0, -0.008, 0.0885], p0], 0.0108, q.n, { rc: 0.012, arco: q.kv, up: [1, 0, 0] });
    torno(mt, [[0.0122, 0, 1], [0.0165, 0.0022, 1], [0.0165, 0.0095, 1], [0.0134, 0.0115, 1], [0.0105, 0.012]], q.n + 6, { c: soma(p0, esc(d, -0.001)), eixo: d });
    [-1, 1].forEach(function (s) { var c = soma(p0, esc(d, 0.005)); caixaR(mt, { x0: s > 0 ? 0.015 : -0.0205, x1: s > 0 ? 0.0205 : -0.015, y0: c[1] - 0.0035, y1: c[1] + 0.0035, z0: c[2] - 0.0045, z1: c[2] + 0.0045, r: 0, rad: 0.002 }, { k: 1, kv: 0 }); });
    torno(bi.m, [[0.0062, 0, 1], [0.0062, 0.008, 1], [0.0078, 0.010, 1], [0.0062, 0.0125, 1], [0.0075, 0.0145, 1], [0.0062, 0.018, 1], [0.0052, 0.022]], Math.max(8, q.n - 4), { c: soma(p0, esc(d, 0.010)), eixo: d });
    partes.push(bi);
  }
  function torneiraLonga(mt, q) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.012, q.R);
    haste(mt, [0, 0, 0.010], [0, 0, 0.098], 0.0108, q.n + 2);
    torno(mt, [[0.0108, 0, 1], [0.0128, 0.001, 1], [0.0128, 0.007, 1], [0.0108, 0.008, 1]], q.n + 2, { c: [0, 0, 0.013], eixo: [0, 0, 1] });
    torno(mt, [[0.0108, 0], [0.0142, 0.008], [0.0144, 0.016], [0.0115, 0.028]], q.N > 20 ? 20 : q.n + 2, { c: [0, 0, 0.087], eixo: [0, 0, 1] });
    castelo(mt, [0, 0, 0.101], 0.062, q);
    cruzeta(mt, [0, 0.0645, 0.101], [0, 1, 0], 0.0285, q, Math.PI / 2);
    tubo(mt, [[0, 0, 0.110], [0, 0, 0.127], [0, -0.003, 0.1395], [0, -0.0224, 0.1405]], 0.0105, q.n + 2, { rc: 0.017, arco: q.arco + 1, up: [1, 0, 0] });
    torno(mt, [[0.0105, 0, 1], [0.0114, 0.001, 1], [0.0114, 0.004, 1], [0.008, 0.0042]], q.n + 2, { c: [0, -0.0196, 0.1405], eixo: [0, -1, 0] });
  }
  /* ---------- torneira de lavatório de mesa, bica baixa (Trio 00500906: base Ø47,3, H 83, alcance 115) ---------- */
  function torneiraTrio(mt, q) {
    torno(mt, [[0.022, 0, 1], [0.0236, 0.0018], [0.0236, 0.0042, 1], [0.0212, 0.0072], [0.0186, 0.018], [0.0172, 0.032], [0.0168, 0.044], [0.0152, 0.052, 1], [0.0096, 0.055, 1], [0.0072, 0.058, 1], [0.0072, 0.068]], q.R, { c: [0, 0, 0] });
    cruzeta(mt, [0, 0.072, 0], [0, 1, 0], 0.030, q, -Math.PI / 6);
    bica(mt, [[0, 0.026, 0.004], [0, 0.0285, 0.018], [0, 0.033, 0.034], [0, 0.040, 0.062], [0, 0.047, 0.090], [0, 0.050, 0.108], [0, 0.0495, 0.116], [0, 0.0485, 0.119]],
      [[0.0145, 0.017], [0.0142, 0.0148], [0.013, 0.0118], [0.012, 0.0096], [0.0126, 0.0092], [0.0132, 0.0094], [0.0128, 0.0088], [0.0112, 0.0074]], q.N > 20 ? 14 : 8, 3.2);
    torno(mt, [[0.0078, 0], [0.0078, 0.004], [0.006, 0.0045]], q.n, { c: [0, 0.046, 0.107], eixo: [0, -1, 0.14] });
  }
  /* ---------- bica alta de lavatório (Trio 00503206: saída a 131,5, alcance 141, topo 210) ---------- */
  function bicaAlta(mt, c, alt, alcance, q) {
    var x = c[0], y = c[1], z = c[2], k = alt / 0.21;
    torno(mt, [[0.0118, 0, 1], [0.0128, 0.0015], [0.0128, 0.006, 1], [0.0098, 0.0078]], q.n + 2, { c: [x, y + 0.032 * k, z] });
    ganso(mt, x, y + 0.03 * k, z, y + 0.134 * k, alcance / 2 - 0.0015, 0.066 * k, y + 0.1315 * k, 0.0094, q, false);
  }
  function torneiraAlta(mt, q) {
    var d = nrm([1, 1, 0]);
    sino(mt, [0, 0, 0], 0.0236, 0.037, q);
    bicaAlta(mt, [0, 0, 0], 0.21, 0.141, q);
    haste(mt, [0.004, 0.019, 0], soma([0.004, 0.019, 0], esc(d, 0.044)), 0.0112, q.n + 2);
    torno(mt, [[0.0098, 0, 1], [0.0128, 0.0012, 1], [0.0128, 0.008, 1], [0.0094, 0.0095]], q.n + 2, { c: soma([0.004, 0.019, 0], esc(d, 0.036)), eixo: d });
    haste(mt, soma([0.004, 0.019, 0], esc(d, 0.044)), soma([0.004, 0.019, 0], esc(d, 0.060)), 0.0062, q.n);
    cruzeta(mt, soma([0.004, 0.019, 0], esc(d, 0.064)), d, 0.030, q, -Math.PI / 6);
  }
  /* ---------- cozinha (Novitá 00406806 / 00406706): corpo horizontal, alavanca em haste e bica giratória ---------- */
  function alavanca(mt, x, y, z, lado, q) {
    haste(mt, [x, y, z], [x + lado * 0.014, y, z], 0.0122, q.n + 4);
    torno(mt, [[0.0058, 0, 1], [0.0052, 0.012], [0.0052, 0.070], [0.0056, 0.073], [0.004, 0.076], [0, 0.077]], q.n, { c: [x + lado * 0.007, y, z] });
  }
  function peMesa(mt, x, yc, q) {
    torno(mt, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088, 1], [0.0128, 0.012]], q.R, { c: [x, 0, 0] });
    haste(mt, [x, 0.010, 0], [x, yc - 0.008, 0], 0.0122, q.n + 4);
  }
  function cozinhaMesa(mt, q) {
    peMesa(mt, 0, 0.053, q);
    haste(mt, [-0.024, 0.053, 0], [0.050, 0.053, 0], 0.0158, q.n + 6);
    haste(mt, [0.0475, 0.053, 0], [0.056, 0.053, 0], 0.0132, q.n + 4);
    alavanca(mt, 0.056, 0.053, 0, 1, q);
    torno(mt, [[0.0122, 0, 1], [0.0122, 0.012, 1], [0.0102, 0.014]], q.n + 4, { c: [0, 0.064, 0] });
    ganso(mt, 0, 0.062, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, q, true);
  }
  function cozinhaParede(mt, q) {
    torno(mt, [[0.029, 0, 1], [0.030, 0.0012], [0.030, 0.0072], [0.029, 0.0085, 1], [0.0145, 0.0088]], q.R, { c: [0, 0, 0], eixo: [0, 0, 1] });
    haste(mt, [0, 0, 0.007], [0, 0, 0.032], 0.0135, q.n + 4);
    haste(mt, [-0.024, 0, 0.040], [0.058, 0, 0.040], 0.0158, q.n + 6);
    alavanca(mt, 0.058, 0, 0.040, 1, q);
    ganso(mt, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, q, true);
  }
  /* torneira de fechamento automático (botão no topo): forma de referência, sem desenho cotado — a conferir */
  function pressao(mt, q) {
    torno(mt, [[0.0235, 0, 1], [0.025, 0.0018], [0.025, 0.005, 1], [0.0196, 0.009, 1], [0.0186, 0.070], [0.0205, 0.074, 1], [0.0205, 0.084, 1], [0.016, 0.0855]], q.R, { c: [0, 0, 0] });
    torno(mt, [[0.0158, 0.085], [0.0158, 0.096], [0.014, 0.1005], [0.008, 0.103], [0, 0.1035]], q.R, { c: [0, 0, 0] });
    bica(mt, [[0, 0.046, 0.012], [0, 0.053, 0.035], [0, 0.063, 0.068], [0, 0.066, 0.090], [0, 0.0635, 0.103], [0, 0.0605, 0.106]],
      [[0.0128, 0.015], [0.012, 0.0118], [0.0105, 0.0095], [0.0105, 0.0092], [0.0102, 0.0084], [0.0062, 0.005]], q.N > 20 ? 14 : 8, 2.3);
    torno(mt, [[0.0072, 0], [0.0072, 0.006], [0.0055, 0.0065]], q.n, { c: [0, 0.060, 0.094], eixo: [0, -1, 0.1] });
  }
  /* ajusta a forma desenhada (cotas do desenho de referência) às cotas da família: a caixa das partes da peça vira Largura × Altura × Projeção,
     em volta da origem (ponto de água na parede, ou a base no tampo) */
  function ajustar(todas, W, H, Pp) {
    var partes = todas.filter(function (p) { return !p.acessorio; }), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], k, i;
    partes.forEach(function (p) { for (i = 0; i < p.m.v.length; i++) { k = i % 3; if (p.m.v[i] < mn[k]) mn[k] = p.m.v[i]; if (p.m.v[i] > mx[k]) mx[k] = p.m.v[i]; } });
    var s = [W / (mx[0] - mn[0]), H / (mx[1] - mn[1]), Pp / (mx[2] - mn[2])];
    todas.forEach(function (p) { for (i = 0; i < p.m.v.length; i++) p.m.v[i] *= s[i % 3]; });
    return todas;
  }
  /* uso: 0 jardim/tanque · 1 lavatório de mesa · 2 mesa bica alta · 3 cozinha de mesa · 4 cozinha de parede · 5 parede longa · 6 fechamento automático;
     -1 = pelo modelo (parede ou mesa) */
  function geoTorneira(P, q) {
    var partes = [parte("metais", "Torneira", CROMO)], mt = partes[0].m, u = Math.round(num(P.uso, -1));
    if (u < 0) u = Math.round(P.modelo) === 1 ? 1 : 0;
    if (u === 0) torneiraJardim(partes, q);
    else if (u === 1) torneiraTrio(mt, q);
    else if (u === 2) torneiraAlta(mt, q);
    else if (u === 3) cozinhaMesa(mt, q);
    else if (u === 4) cozinhaParede(mt, q);
    else if (u === 5) torneiraLonga(mt, q);
    else pressao(mt, q);
    return ajustar(partes, P.W, P.H, P.P);
  }
  /* ---------- misturador ----------
     uso: 0 lavatório de mesa bica alta (Trio 00501806) · 1 lavatório de parede · 2 cozinha de mesa (Novitá 00406606) · 3 cozinha de parede · 4 bidê (Trio 00502406) */
  function baseCruzeta(mt, x, q) {
    sino(mt, [x, 0, 0], 0.025, 0.036, q);
    haste(mt, [x, 0.034, 0], [x, 0.044, 0], 0.0064, q.n);
    cruzeta(mt, [x, 0.047, 0], [0, 1, 0], 0.030, q, -Math.PI / 6);
  }
  function geoMisturador(P, q) {
    var partes = [parte("metais", "Misturador", CROMO)], mt = partes[0].m, u = Math.round(num(P.uso, -1));
    if (u < 0) u = Math.round(P.modelo) === 1 ? 0 : 1;
    if (u === 0) {
      [-1, 1].forEach(function (s) { baseCruzeta(mt, s * 0.105, q); });
      sino(mt, [0, 0, 0], 0.025, 0.037, q);
      bicaAlta(mt, [0, 0, 0], 0.21, 0.141, q);
    } else if (u === 1) {
      [-1, 1].forEach(function (s) {
        flange(mt, [s * 0.1, 0, 0], [0, 0, 1], 0.026, 0.012, q.R);
        haste(mt, [s * 0.1, 0, 0.01], [s * 0.1, 0, 0.040], 0.012, q.n + 2);
        cruzeta(mt, [s * 0.1, 0, 0.044], [0, 0, 1], 0.030, q, Math.PI / 2);
      });
      flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.012, q.R);
      tubo(mt, [[0, 0, 0.01], [0, 0, 0.140], [0, -0.003, 0.155], [0, -0.022, 0.158]], 0.0108, q.n + 2, { rc: 0.018, arco: q.arco + 1, up: [1, 0, 0] });
      torno(mt, [[0.0108, 0, 1], [0.0122, 0.0012, 1], [0.0122, 0.009, 1], [0.009, 0.0095]], q.R, { c: [0, -0.019, 0.158], eixo: [0, -1, 0] });
    } else if (u === 2) {
      [-1, 1].forEach(function (s) { peMesa(mt, s * 0.1, 0.053, q); alavanca(mt, s * 0.146, 0.053, 0, s, q); });
      haste(mt, [-0.147, 0.053, 0], [0.147, 0.053, 0], 0.0148, q.n + 6);
      torno(mt, [[0.0128, 0, 1], [0.0128, 0.012, 1], [0.0102, 0.014]], q.n + 4, { c: [0, 0.064, 0] });
      ganso(mt, 0, 0.060, 0, 0.240, 0.101, 0.097, 0.216, 0.0102, q, true);
    } else if (u === 3) {
      [-1, 1].forEach(function (s) {
        torno(mt, [[0.025, 0, 1], [0.026, 0.0012], [0.026, 0.0072], [0.025, 0.0085, 1], [0.0135, 0.0088]], q.R, { c: [s * 0.095, 0, 0], eixo: [0, 0, 1] });
        haste(mt, [s * 0.095, 0, 0.007], [s * 0.095, 0, 0.040], 0.0135, q.n + 4);
        alavanca(mt, s * 0.146, 0, 0.040, s, q);
      });
      haste(mt, [-0.147, 0, 0.040], [0.147, 0, 0.040], 0.0148, q.n + 6);
      ganso(mt, 0, 0.006, 0.040, 0.187, 0.102, 0.097, 0.164, 0.0102, q, true);
    } else {
      [-1, 0, 1].forEach(function (s) { baseCruzeta(mt, s * 0.0895, q); });
      tubo(mt, [[-0.09, 0.004, -0.02], [-0.05, 0.006, -0.055], [0, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: q.arco });
      tubo(mt, [[0, 0.004, -0.02], [0.05, 0.006, -0.055], [0.09, 0.004, -0.02]], 0.0062, 8, { rc: 0.025, arco: q.arco });
    }
    return ajustar(partes, P.W, P.H, P.P);
  }
  /* ---------- registro (corpo em linha ao longo de X; castelo para fora da parede ou para cima) ---------- */
  function geoRegistro(P, q) {
    var C = P.C, H = P.H, Pp = P.P, tipo = Math.round(P.tipo || 0), parede = P.parede > 0.5, partes = [];
    var ax = parede ? [0, 0, 1] : [0, 1, 0], corpo = parte("corpo", "Corpo do registro", LATAO), rb = Math.min(Pp * 0.32, 0.022), lc = H - Pp / 2 - 0.035;
    if (tipo === 2 && P.dn > 0) {
      /* REGISTRO DE ESFERA = A MESMA FORMA DO ACESSÓRIO NO TUBO (pedido da coordenação, 16/11/2026): corpo de PVC marrom, porcas de união ranhuradas, bolsas,
         haste e borboleta vermelha vêm do HidGeo.registro (js/biminstgeo.js, a ponte geoRegistroTubo) e a peça é ESCALADA, eixo a eixo, para a caixa das cotas da família
         (Comprimento no eixo do tubo, Profundidade = largura, Altura = da base do corpo ao topo da borboleta; origem no eixo, corpo de -P/2 a Altura - P/2). Sem o HidGeo, cai no desenho simples abaixo. */
      var rs = null; try { rs = geoRegistroTubo({ C: C, DN: P.dn, ac: 1, vi: 0 }, q); } catch (e0) { rs = null; }
      if (rs && rs.length) {
        var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], i, k;   /* comprimento e largura = os do CORPO (a borboleta pode abrir mais que ele); a altura é a do conjunto */
        rs.forEach(function (pt) { for (i = 0; i + 2 < pt.m.v.length; i += 3) for (k = 0; k < 3; k++) { if (k !== 1 && pt.nome === "alavanca") continue; var c = pt.m.v[i + k]; if (c < mn[k]) mn[k] = c; if (c > mx[k]) mx[k] = c; } });
        var sx = C / Math.max(1e-6, mx[0] - mn[0]), sy = H / Math.max(1e-6, mx[1] - mn[1]), sz = Pp / Math.max(1e-6, mx[2] - mn[2]), cx = (mn[0] + mx[0]) / 2, cz = (mn[2] + mx[2]) / 2;
        var lx0 = 1e9, lx1 = -1e9;   /* as asas da borboleta não passam do comprimento da peça (a caixa do fabricante é o comprimento entre as pontas) */
        rs.forEach(function (pt) { if (pt.nome !== "alavanca") return; for (i = 0; i + 2 < pt.m.v.length; i += 3) { var xx = (pt.m.v[i] - cx) * sx; if (xx < lx0) lx0 = xx; if (xx > lx1) lx1 = xx; } });
        var kl = lx1 > lx0 ? Math.min(1, C / 2 / Math.max(Math.abs(lx0), Math.abs(lx1))) : 1;
        rs.forEach(function (pt) {
          for (i = 0; i + 2 < pt.m.v.length; i += 3) { pt.m.v[i] = (pt.m.v[i] - cx) * sx * (pt.nome === "alavanca" ? kl : 1); pt.m.v[i + 1] = (pt.m.v[i + 1] - mn[1]) * sy - Pp / 2; pt.m.v[i + 2] = (pt.m.v[i + 2] - cz) * sz; }
          pt.material = pt.nome === "alavanca" ? "Vermelho" : (pt.nome === "anel" ? "Preto" : "PVC marrom"); pt.acessorio = pt.nome === "alavanca";
        });
        return rs;
      }
    }
    if (tipo === 2) {
      /* REGISTRO DE ESFERA (16/11/2026): a forma ESCALA com as três cotas da família — Comprimento entre as pontas, Profundidade = Ø das porcas de união
         (a largura do registro) e Altura = da base do corpo ao topo da alavanca (a caixa do fabricante, tabela de cotas; o DN 60 tem 173,5 × 115,8 × 160,9).
         Antes o corpo era limitado a Ø 44 e o castelo a Altura − 35 mm: o registro de DN 60 saía com 70 × 47 × 36 mm. Bolsas nas pontas, porca de união
         em cada lado e o corpo da esfera no meio; a alavanca (a "borboleta") fecha a Altura. A forma é desenho RA; a caixa é a do fabricante. */
      var kP = 1 / Math.cos(Math.PI / Math.max(6, q.n || 12)), Re = Pp / 2 * kP, rE = Re * 0.62, rK = Re * 0.97, rN = Re * 0.99;   /* kP: o polígono de n lados fecha na largura Profundidade (não 3 % abaixo) */
      torno(corpo.m, [[rE * 0.88, 0], [rE, 0.004], [rE, C * 0.13], [rN, C * 0.13], [rN, C * 0.29], [rK, C * 0.29], [rK, C * 0.71], [rN, C * 0.71], [rN, C * 0.87], [rE, C * 0.87], [rE, C - 0.004], [rE * 0.88, C]], q.n, { c: [-C / 2, 0, 0], eixo: [1, 0, 0] });
      lc = H - Pp / 2 - 0.009;   /* o topo da alavanca (9 mm de espessura) fecha em Altura − Profundidade/2 acima do eixo */
      var rp = Math.min(Pp / 2 * 0.5, 0.03), rh = Math.max(0.005, Math.min(Pp / 2 * 0.2, 0.012));
      torno(corpo.m, [[rp * 0.8, 0], [rp * 0.8, lc * 0.55], [rp * 0.6, lc * 0.6], [rp * 0.45, lc]], q.n, { c: [0, 0, 0], eixo: ax });
      partes.push(corpo);
      var al = parte("acabamento", "Alavanca", "Vermelho", true);
      torno(al.m, [[rh, 0], [rh, lc]], q.n, { c: [0, 0, 0], eixo: ax });
      if (parede) caixaRz(al.m, { x0: -C * 0.45, x1: C * 0.45, y0: -0.007, y1: 0.007, z0: lc, z1: lc + 0.009, r: 0.002, rad: 0.005 }, q);
      else caixaR(al.m, { x0: -C * 0.45, x1: C * 0.45, y0: lc, y1: lc + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, q);
      partes.push(al);
      return partes;
    }
    torno(corpo.m, [[rb * 0.85, 0], [rb, 0.004], [rb, C * 0.22], [rb * 0.92, C * 0.26], [rb * 1.15, C * 0.4], [rb * 1.15, C * 0.6], [rb * 0.92, C * 0.74], [rb, C * 0.78], [rb, C - 0.004], [rb * 0.85, C]], q.n, { c: [-C / 2, 0, 0], eixo: [1, 0, 0] });
    torno(corpo.m, [[rb * 0.8, 0], [rb * 0.8, lc * 0.55], [rb * 0.6, lc * 0.6], [rb * 0.45, lc]], q.n, { c: [0, 0, 0], eixo: ax });
    partes.push(corpo);
    var ac = parte("acabamento", tipo === 2 ? "Alavanca" : "Canopla e volante", tipo === 2 ? "Vermelho" : CROMO, true);
    function em(t) { return parede ? [0, 0, t] : [0, t, 0]; }
    if (tipo === 2) {
      torno(ac.m, [[0.005, 0], [0.005, lc]], q.n, { c: [0, 0, 0], eixo: ax });
      var t0 = em(lc);
      if (parede) caixaRz(ac.m, { x0: -C * 0.45, x1: C * 0.45, y0: -0.007, y1: 0.007, z0: t0[2], z1: t0[2] + 0.009, r: 0.002, rad: 0.005 }, q);
      else caixaR(ac.m, { x0: -C * 0.45, x1: C * 0.45, y0: t0[1], y1: t0[1] + 0.009, z0: -0.007, z1: 0.007, r: 0.002, rad: 0.005 }, q);
    } else {
      /* acabamento DocolBase (Docol, catálogo geral pág. 44): canopla cônica Ø 58 com 40 de altura e volante Ø 57;
         projeção total de 64,9 da face da parede (a parede fica a Altura − 64,9 mm do eixo do tubo) */
      var zw = Math.max(0.02, H - 0.0649), rc0 = Pp / 2;
      torno(ac.m, [[rc0 * 0.9, 0], [rc0, 0.003], [rc0 * 0.97, 0.008], [rc0 * 0.62, 0.04], [rc0 * 0.55, 0.042]], q.N, { c: em(zw), eixo: ax });
      torno(ac.m, [[0.007, 0], [0.007, zw + 0.044]], q.n, { c: [0, 0, 0], eixo: ax });
      var rvol = rc0 * 0.98;
      torno(ac.m, [[rvol * 0.5, 0], [rvol * 0.92, 0.004], [rvol, 0.01], [rvol, 0.016], [rvol * 0.9, 0.021], [rvol * 0.35, 0.0245], [0, 0.025]], q.N, { c: em(zw + 0.04), eixo: ax });
    }
    partes.push(ac);
    return partes;
  }
  /* ---------- válvula de descarga: corpo no interior da parede, acabamento e botão ---------- */
  function geoValvula(P, q) {
    var W = P.W, H = P.H, Pp = P.P, partes = [], cp = parte("corpo", "Corpo da base (latão fundido)", LATAO), ac = parte("acabamento", "Acabamento e botão", CROMO);
    /* BASE DE VÁLVULA DE DESCARGA 1 1/2" EMBUTIDA (15/11/2026, ficha técnica da base enviada pelo Rogério; fonte: "ficha técnica da base de válvula de descarga
       1 1/2" do fabricante", cotas em mm). Antes: um cilindro cinza e uma placa — o Rogério recusou. Agora a forma da ficha, em revolução/varredura:
       vista lateral = 122 (da ponta do acionador à face de trás do corpo) × 89 (do topo do sextavado ao pé da porca de nylon); vista frontal = orelhas de
       fixação com furos a 80 e largura total 90, flange redondo do assento do castelo centrado; mecanismo = castelo, mola espiral, haste e plaqueta cromada
       com parafuso de latão. O corpo é um cilindro DEITADO no eixo do acionador (z, perpendicular à parede); o bocal de entrada (sextavado, rosca fêmea) sobe e a
       saída (porca de nylon branca recartilhada) desce, os dois no MESMO prumo vertical (x = 0, z = −Embutir): os conectores "af" (topo) e "descarga" (pé)
       ficam em ±H/2 — o kit não muda. A cota que a ficha não dá (diâmetro do corpo Ø52, porca Ø57, sextavado = 60 % do corpo, posição do prumo a 45 mm da
       face de trás) é a PROPORÇÃO da figura: a conferir com a peça. As cotas do corpo são as da ficha e não escalam com W/P (só H leva o prumo: as hastes
       dos bocais esticam). */
    var E = P.emb > 0 ? P.emb : 0.075, zc = -E, zr = zc - 0.045, hT = H / 2, yB = -H / 2, rb = 0.026, k;
    /* corpo cilíndrico deitado + flange redondo do assento do castelo (z crescente para a frente; zr = face de trás) */
    torno(cp.m, [[0, 0], [0.016, 0], [0.0225, 0.002], [0.0252, 0.006], [rb, 0.012], [rb, 0.0735], [0.029, 0.0745], [0.0335, 0.0755], [0.034, 0.0765], [0.034, 0.0825], [0.0332, 0.083], [0, 0.083]], q.N, { c: [0, 0, zr], eixo: [0, 0, 1] });
    /* bocal de entrada: colar redondo e SEXTAVADO no topo (largura entre faces = 60 % do corpo), com a rosca fêmea escura no furo */
    var rh = (rb * 2 * 0.6 / 2) / Math.cos(Math.PI / 6);
    torno(cp.m, [[0, 0], [0.0215, 0], [0.0215, hT - 0.0145], [0.0232, hT - 0.0132], [0.0215, hT - 0.0128], [0, hT - 0.0128]], q.N, { c: [0, 0, zc], eixo: [0, 1, 0] });
    torno(cp.m, [[rh * 0.97, hT - 0.0132], [rh, hT - 0.0125], [rh, hT - 0.0027], [rh * 0.9, hT - 0.0005], [0, hT - 0.0005]], 6, { c: [0, 0, zc], eixo: [0, 1, 0] });
    var rosca = parte("rosca", "Rosca fêmea da entrada", PRETO);
    torno(rosca.m, [[0.0105, hT - 0.0005], [0.0105, hT], [0, hT]], q.n, { c: [0, 0, zc], eixo: [0, 1, 0] });
    /* bocal de saída: o pescoço de latão que desce do corpo e entra na porca (a boca da saída fica recuada, dentro da porca) */
    torno(cp.m, [[0, -0.014], [0.0155, -0.014], [0.0155, yB + 0.009], [0, yB + 0.009]], q.n, { c: [0, 0, zc], eixo: [0, 1, 0] });
    /* PORCA DE NYLON branca recartilhada (frisos verticais), mais larga que o corpo; anel fechado (a saída passa pelo furo) */
    var pn = parte("porca-nylon", "Porca de nylon da saída (recartilhada)", BRANCO), nF = q.N >= 32 ? 72 : (q.N >= 20 ? 48 : 24), fr = nF / 4, Ro = 0.0285, Ri = 0.0165, y0 = yB, y1 = yB + 0.025;
    var perfN = [[Ri, y1, 0], [Ro - 0.0025, y1, 0], [Ro, y1 - 0.0025, 1], [Ro, y0 + 0.003, 1], [Ro - 0.002, y0, 0], [Ri, y0, 0]], aneisN = [];
    perfN.forEach(function (pq) {
      var pts = [], j, rr;
      for (j = 0; j < nF; j++) { var t = TAU * j / nF; rr = pq[0] - (pq[2] ? 0.0012 * (0.5 - 0.5 * Math.cos(fr * t)) : 0); pts.push([rr * Math.cos(t), pq[1], zc + rr * Math.sin(t)]); }
      aneisN.push(Q(pts, true));
    });
    loft(pn.m, aneisN, { fechado: true });
    /* ORELHAS DE FIXAÇÃO: abas laterais com furo, centro dos furos a ±40 (80 entre furos), largura total 90, no plano do flange */
    var orelhas = [];
    [-1, 1].forEach(function (sx) {
      var oe = parte(sx < 0 ? "orelha-esq" : "orelha-dir", sx < 0 ? "Orelha de fixação esquerda" : "Orelha de fixação direita", LATAO);
      torno(oe.m, [[0.0025, 0], [0.0048, 0], [0.005, 0.0004], [0.005, 0.0036], [0.0048, 0.004], [0.0025, 0.004]], q.n + 4, { c: [sx * 0.04, 0, zr + 0.079], eixo: [0, 0, 1], fechado: true });
      caixaRz(oe.m, { x0: sx < 0 ? -0.0362 : 0.027, x1: sx < 0 ? -0.027 : 0.0362, y0: -0.0045, y1: 0.0045, z0: zr + 0.079, z1: zr + 0.083, r: 0.0008, rad: 0.0012 }, q);
      orelhas.push(oe);
    });
    /* MECANISMO FRONTAL: castelo, mola espiral, haste, plaqueta cromada de acionamento e parafuso de latão (a ponta do parafuso = 122 mm da face de trás) */
    var cs = parte("castelo", "Castelo do registro integrado", LATAO), hs = parte("haste", "Haste de acionamento", CROMO), ml = parte("mola", "Mola espiral", INOX), pq2 = parte("plaqueta", "Plaqueta cromada de acionamento", CROMO), pf = parte("parafuso", "Parafuso de latão", LATAO);
    torno(cs.m, [[0, 0.0825], [0.0198, 0.0825], [0.0205, 0.0832], [0.0205, 0.0975], [0.0185, 0.1003], [0.0125, 0.1005], [0, 0.1005]], q.N, { c: [0, 0, zr], eixo: [0, 0, 1] });
    torno(hs.m, [[0, 0.1003], [0.005, 0.1003], [0.005, 0.1165], [0, 0.1165]], q.n, { c: [0, 0, zr], eixo: [0, 0, 1] });
    var hel = [], nv = 4, pp = Math.max(8, q.n);
    for (k = 0; k <= nv * pp; k++) { var ta = TAU * k / pp; hel.push([0.0095 * Math.cos(ta), 0.0095 * Math.sin(ta), zr + 0.1003 + 0.0165 * k / (nv * pp)]); }
    tubo(ml.m, hel, 0.0011, Math.max(5, q.n - 6), { rc: 0 });
    caixaRz(pq2.m, { x0: -0.012, x1: 0.012, y0: -0.0085, y1: 0.0085, z0: zr + 0.1165, z1: zr + 0.1205, r: 0.0012, rad: 0.003 }, q);
    torno(pf.m, [[0, 0.1205], [0.0045, 0.1205], [0.0045, 0.1213], [0.0036, 0.122], [0, 0.122]], q.n, { c: [0, 0, zr], eixo: [0, 0, 1] });
    var base = [cp, rosca, pn, orelhas[0], orelhas[1], cs, hs, ml, pq2, pf];
    var A0 = acabHydra(P.cod), yc = A0 && A0.alav ? 0.028 : 0;   /* botão na ORIGEM = altura do acionamento da tabela; no Conforto a alavanca (173 mm) pende abaixo do botão: sobe a placa para ela caber na envolvente */
    if (A0) {
      acabamentoHydra(partes, ac, A0, yc, q); partes = base.concat(partes);
      partes.forEach(function (pt) { if (pt.material === CROMO) pt.material = "Metal cromado acetinado"; });   /* FAMÍLIAS R2: a placa plana saía preta com o cromado polido (js/bim.js FAM_PBR) */
      /* FAMÍLIAS R2: a marca "Deca" gravada no pé da placa (foto do Catálogo Válvulas Hydra, p.437); a Retrô (espelho redondo) não leva */
      if (!A0.D) partes.push(decal("logo", "Deca", "#6F747B", [0, yc - A0.A * 0.4, (A0.placa || A0.P * 0.62) + 0.0002], [0, 0, 1], [1, 0, 0], A0.L * 0.2, A0.L * 0.05));
      return partes;
    }
    /* sem o modelo do catálogo: acabamento de parede GENÉRICO, parâmetro Formato_acabamento (0 = placa cromada redonda, 1 = quadrada), botão no centro; na face da
       parede (z ≥ 0), fina (a ficha: saliente no máximo 1 mm além da parede acabada, embutimento até 19 mm — a conferir com o acabamento escolhido) */
    var Dp = 0.11;
    if (P.acab === 1) caixaRz(ac.m, { x0: -Dp / 2, x1: Dp / 2, y0: yc - Dp / 2, y1: yc + Dp / 2, z0: 0, z1: 0.004, r: 0.0012, rad: 0.006 }, q);
    else torno(ac.m, [[Dp / 2, 0], [Dp / 2, 0.003], [Dp / 2 * 0.97, 0.004], [0, 0.004]], q.N, { c: [0, yc, 0], eixo: [0, 0, 1] });
    var bt0 = parte("botao", "Botão", CROMO);
    torno(bt0.m, [[0.0155, 0.0038], [0.0155, 0.007], [0.0135, 0.0092], [0.008, 0.0098], [0, 0.0098]], q.N, { c: [0, yc, 0], eixo: [0, 0, 1] });
    partes.push(ac, bt0);
    partes.forEach(function (pt) { if (pt.material === CROMO) pt.material = "Metal cromado acetinado"; });
    return base.concat(partes);
  }
  /* FAMÍLIAS REAIS (07/11/2026): o ACABAMENTO da válvula pelo MODELO do tipo (o código Deca), com as cotas do desenho do
     Catálogo Válvulas Hydra (Deca, AECweb — págs. impressas 437 a 448): largura L × altura A da placa e a profundidade P
     total a partir da parede (botão/tecla incluído); placa = espessura da placa quando o desenho a cota. O tamanho do botão
     não é cotado: sai em escala do próprio desenho (fração da placa, medida na figura). Antes: a mesma placa genérica
     100 × 120 com botão redondo para os 20 tipos. */
  var HYDRA = {
    "2553": { m: "Slim", L: 0.130, A: 0.130, P: 0.016, placa: 0.010, bt: "quadrado", kb: 0.23, pag: 437 },
    "2545": { m: "Duo", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, pag: 438 },
    "2545PRO": { m: "Duo Pro", L: 0.112, A: 0.091, P: 0.032, bt: "meia", kb: 0.62, pag: 439 },
    "2545KD": { m: "Duo Kids", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, pag: 440 },
    "2565": { m: "Eco", L: 0.110, A: 0.090, P: 0.034, bt: "redondo", kb: 0.6, pag: 441 },
    "2565PRO": { m: "Eco Pro", L: 0.112, A: 0.090, P: 0.030, bt: "redondo", kb: 0.66, pag: 442 },
    "2565CONF": { m: "Eco Conforto", L: 0.112, A: 0.091, P: 0.035, bt: "alavanca", kb: 0.5, alav: 0.173, pag: 443 },
    "2525": { m: "Retrô", D: 0.100, P: 0.0395, bt: "retro", pag: 444 },
    "2555": { m: "Plus", L: 0.111, A: 0.111, P: 0.018, placa: 0.012, bt: "redondo", kb: 0.3, pag: 445 },
    "2550": { m: "Max", L: 0.107, A: 0.096, P: 0.048, bt: "tecla", pag: 446 },
    "2590": { m: "Clean", L: 0.110, A: 0.112, P: 0.054, bt: "tecla", pag: 447 },
    "2551": { m: "Max Pro", L: 0.111, A: 0.113, P: 0.054, bt: "tecla", pag: 448 }
  };
  function acabHydra(cod) {
    var c = String(cod || ""), mm = /^(\d{4})\./.exec(c); if (!mm) return null;
    var k = mm[1] + (/\.PRO$/.test(c) ? "PRO" : (/\.CONF$/.test(c) ? "CONF" : (/\.KD$/.test(c) ? "KD" : "")));
    return HYDRA[k] || HYDRA[mm[1]] || null;
  }
  function acabamentoHydra(partes, ac, A0, yc, q) {
    var bt = parte("botao", "Botão / tecla de acionamento", CROMO), P = A0.P;
    if (A0.D) {   /* Retrô: espelho redondo abaulado Ø D e o botão central com o anel de borda */
      var R = A0.D / 2;
      torno(ac.m, [[R, 0], [R, 0.004], [R * 0.96, 0.012], [R * 0.8, 0.022], [R * 0.5, 0.028], [R * 0.3, 0.029], [0, 0.029]], q.N, { c: [0, yc, 0], eixo: [0, 0, 1] });
      torno(bt.m, [[R * 0.32, 0], [R * 0.32, P - 0.029 - 0.003], [R * 0.28, P - 0.029], [0, P - 0.029]], q.N, { c: [0, yc, 0.029], eixo: [0, 0, 1] });
      partes.push(ac, bt); return;
    }
    var L = A0.L, A = A0.A, pl = A0.placa || P * 0.62, rad = Math.min(L, A) * (A0.placa ? 0.04 : 0.16);
    caixaRz(ac.m, { x0: -L / 2, x1: L / 2, y0: yc - A / 2, y1: yc + A / 2, z0: 0, z1: pl, r: Math.min(0.004, pl * 0.4), rad: rad }, q);
    var hb = P - pl, d = Math.min(L, A) * (A0.kb || 0.5);
    /* a folga escura em volta do botão (na foto do catálogo é o que separa o botão cromado da placa cromada) */
    if (A0.bt === "quadrado") { var gq = parte("folga", "Folga do botão", PRETO); partes.push(gq); caixaRz(gq.m, { x0: -d / 2 - 0.0012, x1: d / 2 + 0.0012, y0: yc - d / 2 - 0.0012, y1: yc + d / 2 + 0.0012, z0: pl - 0.0008, z1: pl + 0.0004, r: 0, rad: 0 }, q); }
    else if (A0.bt === "redondo" || A0.bt === "meia" || A0.bt === "duplo") { var gr0 = parte("folga", "Folga do botão", PRETO); partes.push(gr0); torno(gr0.m, [[d / 2 + 0.0012, 0], [d / 2 + 0.0012, 0.0012], [0, 0.0012]], q.n, { c: [0, yc, pl - 0.0008], eixo: [0, 0, 1] }); }
    if (A0.bt === "quadrado") caixaRz(bt.m, { x0: -d / 2, x1: d / 2, y0: yc - d / 2, y1: yc + d / 2, z0: pl - 0.001, z1: P, r: 0.0015, rad: 0.002 }, q);
    else if (A0.bt === "redondo" || A0.bt === "meia") torno(bt.m, [[d / 2, 0], [d / 2, hb * 0.6], [d * 0.46, hb * 0.9], [d * 0.3, hb], [0, hb]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
    else if (A0.bt === "duplo") {   /* Duo: o botão redondo partido em dois (descarga menor e maior) */
      torno(bt.m, [[d / 2, 0], [d / 2, hb * 0.6], [d * 0.46, hb * 0.9], [d * 0.3, hb], [0, hb]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
      var fd = parte("fenda", "Divisão do botão duplo", PRETO); partes.push(fd);
      caixaRz(fd.m, { x0: -0.0009, x1: 0.0009, y0: yc - d * 0.47, y1: yc + d * 0.47, z0: pl, z1: P + 0.0004, r: 0, rad: 0 }, q);
    } else if (A0.bt === "alavanca") {   /* Conforto: o botão e a alavanca que desce até 173 mm do topo da placa */
      torno(bt.m, [[d / 2, 0], [d / 2, hb * 0.5], [0, hb * 0.6]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
      var yT = yc + A / 2, yB = yT - A0.alav;
      caixaRz(bt.m, { x0: -0.012, x1: 0.012, y0: yB, y1: yc, z0: pl + hb * 0.3, z1: P, r: 0.003, rad: 0.006 }, q);
    } else {   /* tecla (Max, Clean, Max Pro): a tecla larga que se projeta mais embaixo (vista lateral do desenho) */
      var mg = Math.min(L, A) * 0.12;
      caixaRz(bt.m, { x0: -L / 2 + mg, x1: L / 2 - mg, y0: yc - A / 2 + mg, y1: yc + A / 2 - mg, z0: pl - 0.001, z1: P, r: 0.004, rad: rad * 0.8 }, q);
      /* a face inclinada: a parte de cima da tecla recua (a tecla sai mais funda embaixo) */
      var vT = bt.m.v;
      for (var i = 0; i < vT.length; i += 3) if (vT[i + 2] > pl + 0.002) { var t = (vT[i + 1] - (yc - A / 2)) / A; vT[i + 2] = pl + (vT[i + 2] - pl) * (1 - 0.45 * Math.max(0, Math.min(1, t))); }
    }
    partes.push(ac, bt);
  }
  function geoCaixaEmbutida(P, q) {
    var W = P.W, H = P.H, E = P.E, cx = parte("caixa", "Caixa embutida", PLAST), pl = parte("placa", "Placa de acionamento", CROMO);
    caixaR(cx.m, { x0: -W / 2, x1: W / 2, y0: 0, y1: H, z0: -E * 0.92, z1: -0.005, r: 0.006, rad: 0.02 }, q);
    var yp = H * 0.69;
    caixaRz(pl.m, { x0: -W * 0.36, x1: W * 0.36, y0: yp - H * 0.14, y1: yp + H * 0.14, z0: -0.006, z1: E * 0.08, r: 0.003, rad: 0.012 }, q);
    var bt = parte("botoes", "Botões (descarga menor e maior)", BRANCO);
    caixaRz(bt.m, { x0: -W * 0.3, x1: -0.004, y0: yp - H * 0.1, y1: yp + H * 0.1, z0: E * 0.06, z1: E * 0.1, r: 0.002, rad: 0.008 }, q);
    caixaRz(bt.m, { x0: 0.004, x1: W * 0.3, y0: yp - H * 0.1, y1: yp + H * 0.1, z0: E * 0.06, z1: E * 0.1, r: 0.002, rad: 0.008 }, q);
    return [cx, pl, bt];
  }

  /* ---------- grelha (quadrada ou redonda) com fendas escuras ---------- */
  /* lisa (15/12/2026): ralo OCULTO — tampa lisa, sem fendas, que recebe a peça de porcelanato (tom de piso claro no lugar do inox) */
  function grelha(partes, lado, redonda, y, q, lisa) {
    var pg = parte("porta-grelha", "Porta-grelha", BRANCO), gr = parte("grelha", "Grelha", lisa ? CLARO : INOX), fe = parte("fendas", "Fendas da grelha", PRETO), h = lado / 2;
    if (lisa) { fe = null; }
    if (redonda) {
      torno(pg.m, [[h * 0.86, -0.004], [h, -0.004], [h, y + 0.002], [h * 0.97, y + 0.004], [h * 0.86, y + 0.004]], q.N, { c: [0, 0, 0], fechado: false });
      torno(gr.m, [[h * 0.86, 0], [h * 0.86, y + 0.003], [0, y + 0.0035]], q.N, { c: [0, 0, 0] });
      if (!lisa) [0.25, 0.45, 0.65].forEach(function (r) { torno(fe.m, [[h * r, y + 0.0032], [h * (r + 0.08), y + 0.0032], [h * (r + 0.08), y + 0.0042], [h * r, y + 0.0042]], q.N, { fechado: true }); });
    } else {
      caixaR(pg.m, { x0: -h, x1: h, y0: -0.004, y1: y + 0.004, z0: -h, z1: h, r: 0.002, rad: 0.006 }, q);
      caixaR(gr.m, { x0: -h * 0.86, x1: h * 0.86, y0: y + 0.002, y1: y + 0.0045, z0: -h * 0.86, z1: h * 0.86, r: 0.0008, rad: 0.004 }, q);
      var n = 6, i, j, p = h * 1.6 / n;
      for (i = 0; i < n && !lisa; i++) for (j = 0; j < n; j++) {
        if ((i === 0 || i === n - 1) && (j === 0 || j === n - 1)) continue;
        var x = -h * 0.8 + p * (i + 0.5), z = -h * 0.8 + p * (j + 0.5);
        caixaR(fe.m, { x0: x - p * 0.3, x1: x + p * 0.3, y0: y + 0.0042, y1: y + 0.0052, z0: z - p * 0.3, z1: z + p * 0.3, r: 0, rad: p * 0.12 }, { k: 1, kv: 0 });
      }
    }
    partes.push(pg, gr); if (fe) partes.push(fe);
  }
  /* FAMÍLIAS CAIXAS (14/11/2026): a caixa sifonada da FICHA (Amanco, "caixas sifonadas e ralos" p.8) desenhada pelo MESMO motor da peça do
     traçado (js/biminstgeo.js HidGeo.peca / cotasPeca) — uma fonte só para o corpo, o porta-grelha, a grelha e as bocas da família e da peça */
  /* BOCAS DA FAMÍLIA = CONECTORES (18/12/2026, uso real do Rogério na 1.2.580): a família passa a CADA boca (entrada/saída) a conta DO CONECTOR dela — b<i>x/y/z (ponto), b<i>dx/dy/dz (direção),
     b<i>n (DN), b<i>p (1 entrada, 2 saída) e b<i>v (1 = visível) — com as MESMAS fórmulas do conector (js/hidfamilias.js ligarBocas). O desenho põe a bolsa nesse ponto e nessa direção: o
     parâmetro que move o conector (Entrada_prof, Prolongador, Saida_altura, Diametro_corpo, Entradas, DN…) move o desenho junto. ⚠ Não pôr cota fixa de boca aqui: foi o que deixou os anéis
     0,40 m abaixo das bolsas (Entrada_prof 0,20 + Prolongador 0,20 numa caixa sifonada da ficha). */
  function bocasDe(P, todas) {
    var out = [], i;
    for (i = 0; i < 12 && P["b" + i + "p"] != null; i++) {
      if (!(P["b" + i + "v"] > 0.5)) continue;
      /* ⚠ CABE (js/hidfamilias.js ligarBocas): só a boca cuja bolsa cabe INTEIRA no corpo na cota do conector é desenhada nele; a que cai fora (piso furado, bolsa pendurada abaixo do fundo)
         NÃO entra na lista e o gerador desenha como antes (revisão 18/12/2026: nenhuma regressão visual em projeto de cliente). `todas` devolve também as que não cabem. */
      var cabe = P["b" + i + "k"] == null ? true : P["b" + i + "k"] > 0.5;
      out.push({ i: i, cabe: cabe, papel: P["b" + i + "p"] > 1.5 ? "saida" : "entrada", x: P["b" + i + "x"], y: P["b" + i + "y"], z: P["b" + i + "z"], dir: [P["b" + i + "dx"], P["b" + i + "dy"], P["b" + i + "dz"]], dn: P["b" + i + "n"] });
    }
    /* ⚠ TUDO OU NADA por peça: com UMA boca que não cabe no corpo a peça inteira é desenhada como antes (a mistura — bolsa nova numa boca e antiga na vizinha — é o que o revisor reprovou) */
    if (!todas && out.some(function (b) { return !b.cabe; })) return [];
    return out;
  }
  function bocaDoPapel(BS, papel) { return BS.filter(function (b) { return b.papel === papel; })[0] || null; }
  /* o desenho SEM o prolongador (o prolongador desce depois, em bloco, com as bocas): as bocas sobem o quanto ele desce, para voltarem ao conector */
  function semProlongador(P) {
    var P0 = {}, i; Object.keys(P).forEach(function (k) { P0[k] = P[k]; });
    for (i = 0; i < 12; i++) if (P0["b" + i + "y"] != null) P0["b" + i + "y"] = P["b" + i + "y"] + (P.Pl || 0);
    P0.Pl = 0; return P0;
  }
  /* a bolsa simples (desenho sem a peça da ficha): o tubo e a bolsa terminam NO ponto do conector (a face da caixa — a envolvente da família não cresce) e entram 30 mm no corpo */
  function bolsaNoConector(m, b, q) {
    var h = Math.hypot(b.dir[0], b.dir[2]); if (h < 0.5) return;
    var r = (b.dn > 0 ? b.dn : 40) / 2000 + 0.002;   // hid:ok meio-DN + 2 mm (desenho)
    torno(m, [[r, -0.030], [r, -0.010], [r + 0.003, -0.008], [r + 0.003, 0]], q.n, { c: [b.x, b.y, b.z], eixo: [b.dir[0] / h, 0, b.dir[2] / h] });
  }
  var PAPEL_PECA = { corpo: "Branco", grelha: "Metal cromado acetinado", fenda: ESCURO, sifao: "Branco" };   /* acetinado: a grelha plana com o cromado polido saía preta (js/bim.js FAM_PBR) */
  function pecaFicha(peca, chave, q, rebaixo, bocas, diamCorpo, entradasNoConector) {
    var G = global.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (e) { return null; } })() : null);
    if (!G || !G.peca) throw new Error("HidGeo.peca indisponível (js/biminstgeo.js)");
    var HB = global.HidBocas || (typeof require === "function" ? (function () { try { return require("./hidbocas.js"); } catch (e) { return null; } })() : null), ef = null;
    if ((!bocas || !entradasNoConector) && HB && HB.bocas && peca === "caixa_sifonada") { try { ef = HB.bocas({ instalacoes: {} }, { peca: peca, dn: chave, x: 0, y: 0, z: 0, rotY: 0 }).filter(function (b) { return b.papel === "entrada"; }).map(function (b) { return { dir: [b.dir.x, 0, b.dir.z], y: b.y }; }); } catch (eB) { ef = null; } }
    var r = G.peca({ peca: peca, dn: chave, x: 0, y: 0, z: 0, rebaixo: rebaixo > 0 ? rebaixo : undefined }, [], { lod: q && q.N <= 20 ? "longe" : "perto", entradasFicha: ef,
      bocasFicha: bocas ? bocas.map(function (b) { return { pos: [b.x, b.y, b.z], dir: [b.dir[0], 0, b.dir[2]], dn: b.dn, papel: b.papel }; }) : undefined, diam: diamCorpo > 0 ? diamCorpo * 1000 : undefined }); if (!r) throw new Error("sem cotas da ficha para " + peca + " " + chave);
    return r.partes.filter(function (pt) { return pt.malha.idx.length; }).map(function (pt, i) {
      var p = parte(pt.papel + "-" + i, pt.papel, PAPEL_PECA[pt.papel] || PVC, false); p.m.v = pt.malha.pos.slice(); p.m.f = pt.malha.idx.slice(); return p;
    });
  }
  function geoCaixaSifonada(P, q) {
    /* PROLONGADOR (15/12/2026): na peça da ficha o motor da peça já desce o corpo e desenha o prolongador (rebaixo, js/biminstgeo.js corpoPeca);
       no desenho simples, o corpo desce e o tubo do prolongador liga ao porta-grelha, que fica no piso */
    /* as bocas = os conectores (acima); as ENTRADAS vão juntas ao conector ou todas ficam como antes (o motor da peça as espalha em grupo); a SAÍDA decide sozinha; sem a lista, o desenho de antes */
    var TD = bocasDe(P, true), E0 = TD.filter(function (b) { return b.papel === "entrada"; }), S0 = TD.filter(function (b) { return b.papel === "saida"; });
    var tudo = TD.length > 0 && TD.every(function (b) { return b.cabe; }), okE = tudo && E0.length > 0, okS = tudo && S0.length > 0;
    var BS = (okE ? E0 : []).concat(okS ? S0 : []);
    if (P.pf > 0.5) return pecaFicha("caixa_sifonada", Math.round(P.W * 1000) + "x" + Math.round(P.H * 1000) + "x" + Math.round(P.dn), q, P.Pl || 0, BS.length ? BS : null, BS.length ? P.dc : 0, okE);
    if (P.Pl > 0.001) return comProlongador(geoCaixaSifonada(semProlongador(P), q), P.Pl, 0, q, { fica: { grelha: 1, "porta-grelha": 1, fendas: 1 }, raio: Math.min(P.W, P.P) * 0.47, cor: PVC });
    var W = P.W, Pp = P.P, H = P.H, lado = Math.min(W, Pp), partes = [], co = parte("corpo", "Corpo", PVC, false), kR = P.dc > 0 && BS.length ? P.dc / lado : 1;   /* kR: o Ø do corpo da ficha (Diametro_corpo), quando há, é o do desenho — as bocas ficam no raio dele */
    torno(co.m, [[lado * 0.42 * kR, -H], [lado * 0.46 * kR, -H + 0.01], [lado * 0.47 * kR, -0.02], [lado * 0.49 * kR, -0.006], [lado * 0.49 * kR, -0.004]], q.N, { c: [0, 0, 0] });
    BS.forEach(function (b) { bolsaNoConector(co.m, b, q); });
    /* a entrada lateral e a saída embaixo de antes: sem a lista de conectores ou quando a bolsa do conector não cabe no corpo */
    if (!okE) torno(co.m, [[0.021, 0], [0.021, lado * 0.06]], q.n, { c: [-lado / 2 + lado * 0.06, -0.026, 0], eixo: [-1, 0, 0] });
    if (!okS) torno(co.m, [[0.027, 0], [0.027, lado * 0.14]], q.n, { c: [lado * 0.36, -H + 0.027, 0], eixo: [1, 0, 0] });
    partes.push(co);
    grelha(partes, lado, false, 0, q);
    return partes;
  }
  /* RALO DE SAÍDA LATERAL (26/12/2026, Amanco FTC000036 págs. 9 e 11): corpo de paredes retas (quadrado ou redondo), bocal DN 40 de lado com o eixo abaixo da grelha e ponta no
     conector (Sx, Se), grelha branca de fendas em pétala ou de alumínio com fendas em diagonal (corpo cinza). Proporções da foto do catálogo; só o bocal usa a cota C. */
  var CINZA_AM = "PVC cinza Amanco";
  function fitaPlana(m, pts, larg, y) {   /* faixa horizontal ao longo dos pontos [x, z], face para cima (as fendas da grelha) */
    var i, n = pts.length, i0 = m.v.length / 3;
    for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, w = larg * (i === 0 || i === n - 1 ? 0.25 : 0.5), nx = -dz / L * w, nz = dx / L * w;
      m.v.push(pts[i][0] + nx, y, pts[i][1] + nz, pts[i][0] - nx, y, pts[i][1] - nz);
    }
    for (i = 0; i < n - 1; i++) { var k = i0 + 2 * i; m.f.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  function fendaChapa(m, pts, larg, y) {   /* a fitaPlana com 1 mm de espessura: sólido fechado */
    var v0 = m.v.length / 3, f0 = m.f.length, n = pts.length, i;
    fitaPlana(m, pts, larg, y);
    for (i = 0; i < 2 * n; i++) m.v.push(m.v[3 * (v0 + i)], y - 0.001, m.v[3 * (v0 + i) + 2]);
    var fim = m.f.length, b = 2 * n;
    for (i = f0; i < fim; i += 3) m.f.push(m.f[i] + b, m.f[i + 2] + b, m.f[i + 1] + b);
    function lado(a, c) { m.f.push(a, a + b, c, c, a + b, c + b); }
    for (i = 0; i < n - 1; i++) { lado(v0 + 2 * i, v0 + 2 * i + 2); lado(v0 + 2 * i + 3, v0 + 2 * i + 1); }
    lado(v0 + 1, v0); lado(v0 + 2 * n - 2, v0 + 2 * n - 1);
    orientar(m, f0);
  }
  function geoRaloLateral(P, q) {
    var D = P.D, H = P.H, h = D / 2, redondo = !(P.quadrado > 0.5), cor = P.cz > 0.5 ? CINZA_AM : PVC, partes = [], k, i;
    var co = parte("corpo", "Corpo", cor), bc = parte("bocal", "Bocal de saída (DN 40)", cor), dentro = parte("boca", "Interior do bocal", PRETO),
      pg = parte("porta-grelha", "Aro da grelha", cor), gr = parte("grelha", "Grelha", P.al > 0.5 ? "Alumínio" : BRANCO), fe = parte("fendas", "Fendas da grelha", PRETO);
    var hc = h * 0.94, rb = 0.019, ri = 0.017, ye = -P.Se;   /* hid:ok geometria: bocal rente ao fundo, como no desenho da ficha (DN 40) */
    if (redondo) {
      torno(co.m, [[hc * 0.9, -H], [hc * 0.97, -H + 0.003], [hc, -H + 0.008], [hc, -0.006]], q.N, { c: [0, 0, 0] });
      torno(pg.m, [[hc, -0.007], [h * 0.983, -0.006], [h * 0.983, 0.0012], [h * 0.95, 0.0016], [h * 0.93, 0.0012]], q.N, { c: [0, 0, 0], fechado: false });
      torno(gr.m, [[h * 0.93, 0], [h * 0.93, 0.0022], [0, 0.0026]], q.N, { c: [0, 0, 0] });
    } else {
      caixaR(co.m, { x0: -hc, x1: hc, y0: -H, y1: -0.006, z0: -hc, z1: hc, r: 0.004, rad: 0.008 }, q);
      caixaR(pg.m, { x0: -h * 0.983, x1: h * 0.983, y0: -0.007, y1: 0.0012, z0: -h * 0.983, z1: h * 0.983, r: 0.0012, rad: 0.006 }, q);
      caixaR(gr.m, { x0: -h * 0.92, x1: h * 0.92, y0: 0, y1: 0.0026, z0: -h * 0.92, z1: h * 0.92, r: 0.0006, rad: 0.004 }, q);
    }
    /* o bocal: tubo de parede fina da face do corpo até a ponta (a ponta = o conector), com o colar junto ao corpo */
    var x0 = hc - 0.006, L = P.Sx - x0;
    torno(bc.m, [[rb + 0.0012, 0], [rb + 0.0012, 0.007], [rb, 0.0085], [rb, L], [ri, L], [ri, 0.006]], q.N, { c: [x0, ye, 0], eixo: [1, 0, 0], fechado: false });
    torno(dentro.m, [[0, 0.0072], [ri, 0.0072], [ri, 0.008], [0, 0.008]], q.N, { c: [x0, ye, 0], eixo: [1, 0, 0] });   /* fundo escuro do bocal: disco fino fechado */
    var yf = 0.0029;
    if (P.al > 0.5) {
      /* quatro quadrantes com três fendas paralelas em diagonal, o sentido alternado */
      var m0 = h * 0.42, e = h * 0.2;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (qd) {
        var s = qd[0] * qd[1], cx = qd[0] * m0, cz = qd[1] * m0;
        for (i = -1; i <= 1; i++) {
          var meia = h * (i ? 0.3 : 0.44), ox = cx + i * e * 0.707, oz = cz - s * i * e * 0.707;
          fendaChapa(fe.m, [[ox - meia * 0.707, oz - s * meia * 0.707], [ox, oz], [ox + meia * 0.707, oz + s * meia * 0.707]], h * 0.105, yf);
        }
      });
    } else {
      /* dez pétalas curvas em volta do centro */
      for (k = 0; k < 10; k++) {
        var pts = [], a0 = TAU * k / 10;
        for (i = 0; i <= 6; i++) { var t = i / 6, rr = h * (0.2 + 0.54 * t), a = a0 + 1.0 * t * t; pts.push([rr * Math.cos(a), rr * Math.sin(a)]); }
        fendaChapa(fe.m, pts, h * 0.14, yf);
      }
    }
    partes.push(co, bc, dentro, pg, gr, fe);
    return partes;
  }
  function geoRalo(P, q) {
    if (P.lat > 0.5) return geoRaloLateral(P, q);
    var D = P.D, H = P.H, partes = [], co = parte("corpo", "Corpo", PVC);
    torno(co.m, [[D * 0.18, -H], [D * 0.2, -H + 0.004], [D * 0.36, -H * 0.55], [D * 0.44, -0.012], [D * 0.47, -0.004]], q.N, { c: [0, 0, 0] });
    partes.push(co);
    grelha(partes, D, !(P.quadrado > 0.5), 0, q, P.oculto > 0.5);
    return partes;
  }
  function geoCaixaCil(P, q) {
    var D = P.D, H = P.H, R = D / 2, partes = [], co = parte("corpo", "Corpo", PVC), tp = parte("tampa", "Tampa", CLARO), N = q.N;
    var pf = [[R * 0.97, -H], [R, -H + 0.01]];
    for (var i = 1; i <= 4; i++) { var y = -H + (H - 0.03) * i / 5; pf.push([R, y - 0.012], [R * 1.0, y - 0.006], [R * 0.985, y]); }
    pf.push([R * 0.985, -0.03], [R, -0.02]);
    torno(co.m, pf, N, { c: [0, 0, 0] });
    torno(tp.m, [[R * 0.99, -0.02], [R * 0.99, -0.004], [R * 0.95, 0], [0, 0.002]], N, { c: [0, 0, 0] });
    caixaR(tp.m, { x0: -R * 0.3, x1: R * 0.3, y0: 0, y1: 0.012, z0: -0.008, z1: 0.008, r: 0.004, rad: 0.006 }, q);
    [0.45, 0.75].forEach(function (k) { torno(tp.m, [[R * k, 0], [R * (k + 0.03), 0], [R * (k + 0.03), 0.003], [R * k, 0.003]], N, { c: [0, 0.0005, 0], fechado: true }); });
    partes.push(co, tp);
    return partes;
  }

  /* ---------- REGISTROS E VÁLVULAS NO TUBO (27/10/2026): a peça avulsa (família ra-registro-*) desenha o MESMO que o tubo ----------
     Quem desenha o registro/válvula no tubo é o HidGeo.registro (js/biminstgeo.js, perfis medidos nas famílias do fabricante: Deca para gaveta e pressão,
     PVC soldável da Tigre/Amanco para a esfera, js/biminst.js ACESSORIOS para as variantes). Este gerador é só a PONTE: chama o HidGeo.registro na origem,
     eixo do tubo em X e haste para +Y, e devolve as partes no formato do HidLouca — assim o ícone, a peça avulsa e o tubo ficam iguais.
     P: C (face a face, m), DN (mm), ac (0 gaveta, 1 esfera, 2 pressão, 3 retenção), vi (índice da variante em REG_VAR[ac]). */
  var REG_AC = ["registro_gaveta", "registro_esfera", "registro_pressao", "valvula_retencao"];
  var REG_VAR = [[["bruto", "latao"], ["acabamento", "latao"]],
    [["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["borboleta", "pvc_roscavel"]],
    [["soldavel", "pvc_soldavel"], ["roscavel", "pvc_roscavel"], ["bruto", "latao"], ["acabamento", "latao"]],
    [["bronze", "bronze"], ["pe_crivo", "bronze"], ["pvc", "pvc_soldavel"]]];
  var REG_MAT = { latao: LATAO, latao_fundido: LATAO, volantePreto: "Preto", corpo: PVC, cromado: "Metal cromado", volante: "Vermelho", volanteAmarelo: "Amarelo", adaptador: MARROM };
  function geoRegistroTubo(P, q) {
    var nivel = q && q.N <= 12 ? 2 : (q && q.N <= 20 ? 1 : 0);   /* NIVEIS: N 32 / 20 / 12 */
    var G = global.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (e) { return null; } })() : null);
    G = (global.HidGeo || G);
    if (!G || !G.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
    var ac = Math.round(P.ac), vi = Math.round(P.vi), V = (REG_VAR[ac] || [])[vi];
    if (!V) throw new Error("variante " + vi + " inexistente em " + REG_AC[ac]);
    var r = G.registro({ centro: [0, 0, 0], dir: [1, 0, 0], comprimento: P.C, dn: P.DN, material: "pvc_soldavel", variante: V[0], acessorio: REG_AC[ac], varMaterial: V[1], base: true }, { lod: nivel ? "longe" : "perto", frente: [0, 1, 0] });
    var ps = r.partes || [];
    if (nivel === 2 && ps.length > 1) {   /* nível 2 (longe): só a maior parte — a silhueta do corpo */
      ps = [ps.reduce(function (a, b) { return b.malha.idx.length > a.malha.idx.length ? b : a; })];
    }
    return ps.map(function (q, i) {
      var pt = parte(q.papel + (i ? "-" + i : ""), q.papel, REG_MAT[q.papel] || PVC, false);
      pt.m.v = q.malha.pos.slice(); pt.m.f = q.malha.idx.slice();
      /* a gravação do fabricante é o texto por cima do corpo (decal), não uma plaquinha da cor do tubo */
      if (q.papel === "marca" && q.texto && q.malha.uv) { pt.nome = "Gravação " + q.texto; pt.material = "gravação " + q.texto; pt.acessorio = true; pt.marca = { texto: q.texto, cor: q.cor || "#1a1a1a", aspecto: q.aspecto }; pt.m.uv = q.malha.uv.slice(); }
      return pt;
    });
  }

  /* ---------- CAIXAS ENTERRADAS DE PVC DN300 — Amanco Wavin, ficha técnica FTC000003 (rev. ago/2024), págs. 7 a 10 ----------
     (27/10/2026, "famílias iguais ao catálogo"): a de gordura, a de inspeção e a de areia eram o MESMO cilindro com outra altura. Cada uma agora
     tem a forma do produto, com as letras do desenho da ficha (medidas aproximadas, mm):
       GORDURA   (pág. 7)  A Ø do corpo 308 · B altura do corpo 461 · C largura com os bocais 422 · E altura total 508 (= B + G) · F lado da tampa 321 ·
                           G espessura da tampa 47 · bocais: D1 DN100 (saída), D2 DN75 e D3 DN50/40 (entradas);
       INSPEÇÃO  (pág. 8)  A Ø do tambor 332 · B altura 201 · C1 424 (largura nos bocais, eixo X) · C2 386 (eixo Z) · E altura total 248 (= B + G) · F 321 · G 47 ·
                           4 bocais DN100 (D1, D2);
       AREIA     (NBR 10844, caixa de areia = bolsão de sedimentos abaixo da geratriz do tubo): o MESMO tambor da inspeção sobre um PROLONGADOR DN300 × 200
                           (pág. 10, cód. 70900: comprimento 200, Ø externo 307) — o bolsão de areia de ≥ 0,15 m (NBR 10844).
     Origem: o piso acabado, no eixo; a face de cima da tampa em y = 0. A altura do bocal NÃO vem em cota da ficha (só no desenho): a posição é lida
     do desenho, em fração do corpo — está na lista "a conferir" da família. P: D (Ø corpo), H (altura corpo), Ft/Gt (tampa), Cx/Cz (largura nos bocais),
     Pr (prolongador, 0 = sem), Dn (DN dos bocais, mm), n3 (1 = o terceiro bocal DN50/40 da gordura). */
  function bocalX(m, x0, x1, y, z, r, N) { tubo(m, [[x0, y, z], [x1, y, z]], r, Math.max(8, N), { rc: 0 }); }
  function bocalZ(m, x, y, z0, z1, r, N) { tubo(m, [[x, y, z0], [x, y, z1]], r, Math.max(8, N), { rc: 0 }); }
  function tampaQuadrada(tp, Ft, Gt, q, grelha) {
    caixaR(tp.m, { x0: -Ft / 2, x1: Ft / 2, y0: -Gt, y1: -0.006, z0: -Ft / 2, z1: Ft / 2, r: 0.006, rad: 0.014 }, q);
    caixaR(tp.m, { x0: -Ft * 0.44, x1: Ft * 0.44, y0: -0.007, y1: 0, z0: -Ft * 0.44, z1: Ft * 0.44, r: 0.002, rad: 0.01 }, q);
    if (grelha) for (var i = 1; i <= 5; i++) { var z = -Ft * 0.44 + Ft * 0.88 * i / 6; caixaR(tp.m, { x0: -Ft * 0.4, x1: Ft * 0.4, y0: 0, y1: 0.004, z0: z - 0.004, z1: z + 0.004, r: 0.001, rad: 0.002 }, q); }
  }
  function tamborCaixa(co, R, yTop, yBase, N, nervuras) {
    var pf = [[R * 0.97, yBase], [R, yBase + 0.01]], i;
    for (i = 1; i <= nervuras; i++) { var y = yBase + (yTop - yBase - 0.03) * i / (nervuras + 1); pf.push([R, y - 0.01], [R * 1.012, y - 0.005], [R, y]); }
    pf.push([R, yTop - 0.02], [R * 1.05, yTop - 0.014], [R * 1.05, yTop]);
    torno(co.m, pf, N, { c: [0, 0, 0] });
  }
  /* FAMÍLIAS CAIXAS (14/11/2026): o ESTILO TIGRE das caixas múltiplas (ficha técnica Tigre "Caixas de Gordura", nov/2018, p.1 e p.4; foto do
     produto): corpo de PVC CINZA-ESCURO que afina para baixo, PORTA-TAMPA quadrado (C = 388) com aba, TAMPA REFORÇADA PRETA quadrada (A = B =
     348, E = 50) com a grelha de ondas e a marca TIGRE em relevo. As bocas ficam a P.yb do topo do corpo (letra C do desenho). */
  var CINZA_TIGRE = "PVC cinza Tigre", TAMPA_TIGRE = "Tampa preta Tigre";
  function tampaTigre(partes, Ft, Gt, Fpt, q) {
    var tp = parte("tampa", "Tampa reforçada", TAMPA_TIGRE), pt = parte("porta-tampa", "Porta-tampa", CINZA_TIGRE), k, n = q.N > 20 ? 7 : 4;
    caixaR(pt.m, { x0: -Fpt / 2, x1: Fpt / 2, y0: -Gt + 0.012, y1: -Gt + 0.018, z0: -Fpt / 2, z1: Fpt / 2, r: 0.002, rad: 0.008 }, q);   /* aba do porta-tampa (388) */
    /* 14/11/2026 — o Rogério (fotos Tigre): o porta-tampa tem a SAIA vertical em volta e as ALETAS triangulares por fora, de 4 em 4 cm.
       A saia desce do nível da aba até o colarinho do corpo; as aletas são placas finas em cunha (larga embaixo da aba, fina embaixo) */
    var Hs = KCX.saia, es = KCX.paredeSaia, Fs = Ft + 2 * es, nAl = Math.max(4, Math.round(Fs / KCX.passoAleta)), ia;
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (lado) {
      var xa = lado[0] ? lado[0] * (Fs / 2 - es / 2) : 0, za = lado[1] ? lado[1] * (Fs / 2 - es / 2) : 0;
      caixaR(pt.m, { x0: lado[0] ? xa - es / 2 : -Fs / 2, x1: lado[0] ? xa + es / 2 : Fs / 2, y0: -Gt + 0.012 - Hs, y1: -Gt + 0.012, z0: lado[1] ? za - es / 2 : -Fs / 2, z1: lado[1] ? za + es / 2 : Fs / 2, r: 0, rad: 0.001 }, q);
      for (ia = 0; ia <= nAl; ia++) {
        var t = -Fs / 2 + Fs * ia / nAl, xo = lado[0] ? lado[0] * Fs / 2 : t, zo = lado[1] ? lado[1] * Fs / 2 : t, sai = (Fpt - Fs) / 2;
        for (var kk = 0; kk < 2; kk++) {   /* a cunha em 2 degraus: sai (Fpt − Fs)/2 em cima e quase nada embaixo */
          var f = 1 - kk / 2, y1 = -Gt + 0.012 - Hs * kk / 2, y0 = -Gt + 0.012 - Hs * (kk + 1) / 2, d = sai * f;
          caixaR(pt.m, { x0: lado[0] ? (lado[0] > 0 ? xo : xo - d) : xo - 0.0012, x1: lado[0] ? (lado[0] > 0 ? xo + d : xo) : xo + 0.0012, y0: y0, y1: y1, z0: lado[1] ? (lado[1] > 0 ? zo : zo - d) : zo - 0.0012, z1: lado[1] ? (lado[1] > 0 ? zo + d : zo) : zo + 0.0012, r: 0, rad: 0.0005 }, q);
        }
      }
    });
    caixaR(tp.m, { x0: -Ft / 2, x1: Ft / 2, y0: -Gt + 0.012, y1: -0.004, z0: -Ft / 2, z1: Ft / 2, r: 0.004, rad: 0.012 }, q);   /* tampa 348 */
    n = q.N > 20 ? 8 : 5;
    for (k = 0; k < n; k++) {   /* as RANHURAS onduladas em diagonal da tampa reforçada (foto Tigre): sulcos escuros curvos, do canto ao canto */
      var off = -Ft * 0.42 + Ft * 0.84 * k / (n - 1), pts = [], j;
      for (j = 0; j <= 14; j++) {
        var s0 = -Ft * 0.5 + Ft * j / 14, xx = s0 * 0.82 + off * 0.57, zz = -s0 * 0.57 + off * 0.82 + 0.008 * Math.sin(j * 0.7);
        if (Math.abs(xx) < Ft * 0.44 && Math.abs(zz) < Ft * 0.44) pts.push([xx, -0.0035, zz]);
      }
      if (pts.length >= 2) tubo(tp.m, pts, 0.0022, 6, { rc: 0.01, arco: 2 });
    }
    partes.push(pt, tp, decal("logo", "TIGRE", "#3A3D42", [0, -0.001, Ft * 0.42], [0, 1, 0], [1, 0, 0], Ft * 0.22, Ft * 0.045));
  }
  /* a boca ABERTA da bolsa (o furo escuro da foto): disco escuro rente à ponta, a 1 mm para dentro */
  function furoBolsa(m, c, ax, r, N) { torno(m, [[0, 0], [r * 0.84, 0], [r * 0.84, 0.0012], [0, 0.0012]], N, { c: c, eixo: ax }); }
  function corpoTigre(co, R, yTop, yBase, N) {   /* afina 8 % para baixo, com o colarinho do porta-tampa no topo */
    torno(co.m, [[R * 0.9, yBase], [R * 0.92, yBase + 0.012], [R, yTop - 0.06], [R * 1.04, yTop - 0.03], [R * 1.04, yTop]], N, { c: [0, 0, 0] });
  }
  var KCX = { saia: 0.028, paredeSaia: 0.004, passoAleta: 0.09, bolsa: 0.055, anel: 0.004, nervuras: 8, cesto: 0.38 };   // hid:ok forma das fotos Tigre (não cotada na ficha)
  /* o BOCAL Tigre da foto: o tubo que sai do corpo, a BOLSA mais larga na ponta com o ANEL de borracha escuro e a boca aberta */
  function bocalTigre(bo, an, fu, c, ax, dn, Lb, N) {
    var r = (dn + 14) / 2000, rb = r * 1.12, p0 = c, p1 = [c[0] + ax[0] * (Lb - KCX.bolsa), c[1] + ax[1] * (Lb - KCX.bolsa), c[2] + ax[2] * (Lb - KCX.bolsa)];
    tubo(bo.m, [p0, p1], r, Math.max(10, N), { rc: 0 });
    torno(bo.m, [[r, 0], [rb, 0.006], [rb, KCX.bolsa - 0.004], [rb * 0.98, KCX.bolsa], [r * 0.9, KCX.bolsa]], Math.max(10, N), { c: p1, eixo: ax });
    torno(an.m, [[rb * 1.005, KCX.bolsa * 0.42], [rb * 1.02, KCX.bolsa * 0.45], [rb * 1.02, KCX.bolsa * 0.45 + KCX.anel], [rb * 1.005, KCX.bolsa * 0.48 + KCX.anel]], Math.max(10, N), { c: p1, eixo: ax, fechado: true });
    furoBolsa(fu.m, [c[0] + ax[0] * (Lb + 0.0003), c[1] + ax[1] * (Lb + 0.0003), c[2] + ax[2] * (Lb + 0.0003)], ax, rb * 0.98, N);   /* a boca aberta: o disco escuro rente à ponta da bolsa (por fora da tampa do torno) */
  }
  /* o corpo com as NERVURAS verticais (a caixa de gordura Tigre é lobada em planta: 8 gomos) — o tambor que afina e as costelas por fora */
  function corpoNervurado(co, R, yTop, yBase, N, n) {
    corpoTigre(co, R * 0.97, yTop, yBase, N);
    for (var i = 0; i < n; i++) {
      var a = (i + 0.5) * TAU / n, cx = Math.cos(a), cz = Math.sin(a), pts = [];
      tubo(co.m, [[cx * R * 0.88, yBase + 0.012, cz * R * 0.88], [cx * R * 0.985, yTop - 0.06, cz * R * 0.985]], R * 0.11, Math.max(8, N / 2), { rc: 0 });
      void pts;
    }
  }
  /* PROLONGADOR TIGRE (15/12/2026, pedido do Rogério: "tem que ter prolongador"): a tampa e o porta-tampa ficam no piso; o resto da caixa
     (corpo, bocais, anéis, sifão, cesto) desce Pl e, entre o porta-tampa e o corpo, entra o tubo do prolongador DN 300 (Ø externo 307 mm,
     o mesmo das caixas Amanco p.10) com a bolsa de encaixe embaixo. */
  function comProlongador(pt, Pl, Gt, q, o) {
    if (!(Pl > 0.001)) return pt;
    o = o || {};
    var fica = o.fica || { tampa: 1, "porta-tampa": 1, logo: 1 };
    pt.forEach(function (p) { if (fica[p.id] || !p.m || !p.m.v) return; for (var i = 1; i < p.m.v.length; i += 3) p.m.v[i] -= Pl; });
    var pr = parte("prolongador", o.raio ? "Prolongador" : "Prolongador DN 300", o.cor || CINZA_TIGRE), Rp = o.raio || 0.307 / 2, y0 = -Gt - Pl - 0.03, y1 = -Gt + (o.raio ? -0.004 : 0.005);
    torno(pr.m, [[Rp * 0.96, y0], [Rp * 1.03, y0], [Rp * 1.03, y0 + 0.05], [Rp, y0 + 0.06], [Rp, y1], [Rp * 0.96, y1]], q.N, { c: [0, 0, 0], fechado: true });
    pt.push(pr);
    return pt;
  }
  /* o bocal Tigre no CONECTOR: o ponto do conector é a ponta da bolsa (ficha p.1); o tubo nasce a 0,9 do raio do corpo e vai até lá (nunca menor que 30 mm).
     Sem conector na lista (chamada antiga) devolve false e o chamador desenha na cota de antes. */
  function bocalTigreNoConector(bot, an, fu, b, dnPad, Rt, q) {
    if (!b) return false;
    var h = Math.hypot(b.dir[0], b.dir[2]); if (h < 0.5) return false;
    var ax = [b.dir[0] / h, 0, b.dir[2] / h], s0 = b.x * ax[0] + b.z * ax[2], Lb = Math.max(0.03, s0 - 0.9 * Rt);
    bocalTigre(bot, an, fu, [b.x - ax[0] * Lb, b.y, b.z - ax[2] * Lb], ax, b.dn > 0 ? b.dn : dnPad, Lb, q.N);
    return true;
  }
  /* o bocal Amanco (liso) no CONECTOR (eixo X): o conector fica na parede do corpo; o tubo vai 40 mm para dentro e L para fora */
  function bocalAmancoNoConector(m, b, L, dnPad, N, xPonta) {
    if (!b || Math.abs(b.dir[0]) < 0.7) return false;
    var sg = b.dir[0] > 0 ? 1 : -1, r = ((b.dn > 0 ? b.dn : dnPad) + 14) / 2000;
    L = Math.max(L, xPonta - Math.abs(b.x));   /* a ponta da bolsa fica onde o desenho da ficha a põe (metade da largura nos bocais), mesmo com o conector da família um pouco para dentro */
    bocalX(m, sg > 0 ? b.x - 0.04 : b.x - L, sg > 0 ? b.x + L : b.x + 0.04, b.y, b.z, r, N);
    return true;
  }
  /* ---------- CAIXAS AMANCO PELO DESENHO DA FICHA (26/12/2026, pedido do Rogério: caixas "com tampa e entradas de verdade") ----------
     FT FTC000003 (rev. ago/2024) págs. 7, 8 e 10: o desenho técnico está em escala (conferido contra as letras A, B, C, E, F e G com até 2 mm).
     Do desenho saem os eixos das bocas (a ficha não os cota) e a assimetria da largura C: a bolsa da SAÍDA vai mais longe que as das entradas.
     Forma pela foto do produto: PVC bege, corpo com o ressalto na altura das bocas, bolsas curtas abertas, porta-tampa quadrado com aletas,
     tampa com a grelha circular, e por dentro o sifão e o cesto (gordura) ou a calha de meia-cana (inspeção).
     P: D, H (corpo), Ft, Gt (tampa), Pl (prolongador), ct (tem tampa), cc (tem cesto), Xs/Xe (ponta da saída e das entradas), Ys (eixo da saída
     abaixo do piso), dE (entrada acima da saída), Dn/De (DN), gd (1 = gordura, 0 = inspeção). Origem = piso acabado no eixo. */
  var BEGE_AM = "PVC bege Amanco", TAMPA_AM = "Tampa bege Amanco";
  /* corpo ABERTO (copo com parede): quem olha de cima vê o que há dentro — é o que distingue o "corpo" (sem tampa) do cilindro maciço */
  function copoAm(m, R, yT, yB, yRessalto, N) {
    var e = 0.006;   // hid:ok espessura de parede do desenho
    torno(m, [[0, yB], [R * 0.93, yB], [R * 0.985, yB + 0.012], [R, yB + 0.03], [R, yRessalto - 0.012], [R * 1.035, yRessalto], [R * 1.035, yT - 0.022], [R * 1.06, yT - 0.018], [R * 1.06, yT],
      [R * 1.035 - e, yT], [R * 1.035 - e, yRessalto], [R - e, yRessalto - 0.012], [R - e, yB + 0.03], [R * 0.93 - e, yB + e], [0, yB + e]], N, { c: [0, 0, 0] });
  }
  /* boca da ficha: o toco que sai da parede, a bolsa na ponta e o fundo recuado (a membrana que se vê na foto: mesma cor da peça, não um furo preto) */
  function bolsaAm(m, ax, y, xParede, xPonta, dn, N) {
    var r = (dn + 8) / 2000, rb = r + 0.006, Lb = Math.min(0.026, (xPonta - xParede) * 0.7), n = Math.max(12, N);   // hid:ok bolsa do desenho (meio-DN + 4 mm)
    var c0 = [ax[0] * xParede, y, ax[2] * xParede], c1 = [ax[0] * (xPonta - Lb), y, ax[2] * (xPonta - Lb)];
    tubo(m, [c0, c1], r, n, { rc: 0 });
    torno(m, [[r, 0], [rb, 0.004], [rb, Lb - 0.002], [rb - 0.002, Lb], [r - 0.003, Lb], [r - 0.005, Lb - 0.004], [r - 0.006, Lb - 0.022], [r * 0.62, Lb - 0.022], [r * 0.6, Lb - 0.018], [r * 0.3, Lb - 0.018], [0, Lb - 0.018]], n, { c: c1, eixo: ax });
  }
  /* a aba de reforço em arco sobre a boca (a foto da gordura e da inspeção) */
  function arcoAm(m, ang, y, R, raio) {
    var pts = [], i;
    for (i = 0; i <= 8; i++) { var t = -1 + i / 4, a = ang + t * raio / R; pts.push([Math.cos(a) * R * 1.038, y + Math.cos(t * Math.PI / 2) * raio * 1.15, Math.sin(a) * R * 1.038]); }
    tubo(m, pts, 0.004, 6, { rc: 0.01, arco: 2 });
  }
  /* aleta: cunha triangular de 5 mm entre a aba e a parede do porta-tampa; l = lado ([±1, 0] ou [0, ±1]), t = posição no lado */
  function aletaAm(m, l, t, o, sai, y0, y1) {
    var f0 = m.f.length, i0 = m.v.length / 3;
    [-0.0025, 0.0025].forEach(function (e) {
      [[o, y0], [o + sai, y0], [o, y1]].forEach(function (p) { var u = t + e; m.v.push(l[0] ? l[0] * p[0] : u, p[1], l[1] ? l[1] * p[0] : u); });
    });
    [[0, 1, 2], [3, 5, 4], [0, 3, 4], [0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 3], [2, 3, 0]].forEach(function (f) { m.f.push(i0 + f[0], i0 + f[1], i0 + f[2]); });
    orientar(m, f0);
  }
  function tampaAm(partes, Ft, Gt, q) {
    var pt = parte("porta-tampa", "Porta-tampa", TAMPA_AM), tp = parte("tampa", "Tampa", TAMPA_AM), Fp = Ft + 0.042, i, k, N = Math.max(12, q.N);   // hid:ok aba de 21 mm (desenho)
    var yA = -Gt + 0.004;
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (l) {   /* a moldura: quatro réguas (a boca do porta-tampa fica aberta) */
      var e = (Fp - Ft) / 2 + 0.006;
      caixaR(pt.m, { x0: l[0] ? (l[0] > 0 ? Fp / 2 - e : -Fp / 2) : -Fp / 2, x1: l[0] ? (l[0] > 0 ? Fp / 2 : -Fp / 2 + e) : Fp / 2, y0: yA, y1: yA + 0.008,
        z0: l[1] ? (l[1] > 0 ? Fp / 2 - e : -Fp / 2) : -Fp / 2, z1: l[1] ? (l[1] > 0 ? Fp / 2 : -Fp / 2 + e) : Fp / 2, r: 0.002, rad: 0.004 }, q);
      for (i = 0; i < 5; i++) aletaAm(pt.m, l, -Ft * 0.4 + Ft * 0.2 * i, Ft / 2 + 0.004, (Fp - Ft) / 2 - 0.004, yA + 0.008, -0.008);   /* as aletas triangulares em cima da aba (foto da pág. 9) */
      caixaR(pt.m, { x0: l[0] ? l[0] * Ft / 2 - 0.004 : -Ft / 2, x1: l[0] ? l[0] * Ft / 2 + 0.004 : Ft / 2, y0: -0.064, y1: yA, z0: l[1] ? l[1] * Ft / 2 - 0.004 : -Ft / 2, z1: l[1] ? l[1] * Ft / 2 + 0.004 : Ft / 2, r: 0, rad: 0.001 }, q);   /* a saia: C = 64 da tampa 13151 (pág. 9) */
    });
    /* a face do porta-tampa é QUADRADA; a tampa que abre é REDONDA dentro dela (fotos da pág. 9) */
    caixaR(pt.m, { x0: -Ft / 2 - 0.004, x1: Ft / 2 + 0.004, y0: yA + 0.006, y1: -0.006, z0: -Ft / 2 - 0.004, z1: Ft / 2 + 0.004, r: 0.003, rad: 0.008 }, q);
    var rT = Ft * 0.47;
    torno(tp.m, [[0, -0.008], [rT, -0.008], [rT, -0.001], [rT - 0.003, 0], [0, 0]], Math.max(32, N), { c: [0, 0, 0] });
    [0.14, 0.23, 0.32, 0.41].forEach(function (f) { torno(tp.m, [[Ft * f, 0], [Ft * f + 0.0045, 0], [Ft * f + 0.0045, 0.0022], [Ft * f, 0.0022]], Math.max(32, N), { c: [0, -0.0004, 0], fechado: true }); });   /* a grelha circular em relevo */
    for (i = 0; i < 20; i++) { var a = i * TAU / 20; tubo(tp.m, [[Math.cos(a) * Ft * 0.14, 0.0004, Math.sin(a) * Ft * 0.14], [Math.cos(a) * Ft * 0.41, 0.0004, Math.sin(a) * Ft * 0.41]], 0.0016, 4, { rc: 0 }); }
    var rg = parte("rasgos", "Rasgos de levantar a tampa", PRETO);
    for (i = 0; i < 4; i++) {   /* os quatro rasgos de levantar, a 45° (foto da pág. 9) */
      var ar = Math.PI / 4 + i * Math.PI / 2, cr = Math.cos(ar), sr = Math.sin(ar), rm = Ft * 0.345, lt = Ft * 0.052, lr = Ft * 0.019, i0 = rg.m.v.length / 3;
      var f0 = rg.m.f.length;
      [0.0016, 0.0026].forEach(function (yy) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) { var d = rm + c[1] * lr, t = c[0] * lt; rg.m.v.push(cr * d - sr * t, yy, sr * d + cr * t); }); });
      [[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1], [1, 5, 6], [1, 6, 2], [2, 6, 7], [2, 7, 3], [3, 7, 4], [3, 4, 0]].forEach(function (f) { rg.m.f.push(i0 + f[0], i0 + f[1], i0 + f[2]); });
      orientar(rg.m, f0);
    }
    partes.push(pt, tp, rg);
  }
  function geoCaixaAmanco(P, q) {
    if (P.Pl > 0.001) return comProlongador(geoCaixaAmanco(semProlongador(P), q), P.Pl, P.Gt, q, { cor: BEGE_AM, fica: { tampa: 1, "porta-tampa": 1 } });
    var R = P.D / 2, B = P.H, Gt = P.Gt, N = q.N, gd = P.gd > 0.5, partes = [];
    var co = parte("corpo", "Corpo", BEGE_AM), bo = parte("bocais", "Bocais", BEGE_AM);
    var BS = bocasDe(P), bS = bocaDoPapel(BS, "saida"), bE = bocaDoPapel(BS, "entrada");
    var yT = -Gt, yB = -Gt - B, ys = bS ? bS.y : -P.Ys, ye = bE ? bE.y : -P.Ys + P.dE, xs = bS ? Math.abs(bS.x) : P.Xs, xe = bE ? Math.abs(bE.x) : P.Xe;
    var dnS = bS && bS.dn > 0 ? bS.dn : P.Dn, dnE = bE && bE.dn > 0 ? bE.dn : P.De;
    var yR = gd ? yT - B * 0.53 : ye - (dnE + 8) / 2000 - 0.014;   /* o ressalto do corpo abaixo das bocas */
    copoAm(co.m, R, yT, yB, yR, Math.max(16, N));
    var Rp = R * 1.02;
    bolsaAm(bo.m, [1, 0, 0], ys, Rp, xs, dnS, N); arcoAm(co.m, 0, ys, R, (dnS + 40) / 2000);
    bolsaAm(bo.m, [-1, 0, 0], ye, Rp, xe, dnE, N); arcoAm(co.m, Math.PI, ye, R, (dnE + 40) / 2000);
    /* as duas bocas de lado (±Z): na gordura DN50/40 (D3), na inspeção DN100; ficha: mesma cota da entrada, C2 na inspeção = as duas pontas */
    var dnL = gd ? 50 : dnE;
    bolsaAm(bo.m, [0, 0, 1], ye, Rp, xe, dnL, N); arcoAm(co.m, Math.PI / 2, ye, R, (dnL + 40) / 2000);
    bolsaAm(bo.m, [0, 0, -1], ye, Rp, xe, dnL, N); arcoAm(co.m, -Math.PI / 2, ye, R, (dnL + 40) / 2000);
    partes.push(co, bo);
    var i, k;
    if (gd) {
      /* o sifão da saída (sifonagem 22109: Ø 94, 346 de altura, pág. 10): sai da boca, curva e desce com a ponta em bisel */
      var sif = parte("sifao", "Sifão da saída (interno)", BEGE_AM), rS = 0.047, xS = R - 0.055, yFim = ys + (dnS / 2000) - 0.344;
      tubo(sif.m, [[R * 1.02, ys, 0], [xS, ys, 0], [xS, Math.max(yFim, yB + 0.05), 0]], rS, Math.max(10, N), { rc: 0.06 });
      partes.push(sif);
      if (P.cc > 0.5) {
        /* o cesto de limpeza (21522: C = 363, pág. 8): aberto do lado do sifão (o recorte da peça), com os rasgos e a alça */
        var ce = parte("cesto", "Cesto de limpeza (interno)", BEGE_AM), rc = R - 0.022, rb = rc * 0.86, y0 = yT - 0.02, y1 = yT - 0.35, n = 22;
        var pos = function (ang, f) { var r = rc + (rb - rc) * f; return [Math.cos(ang) * r, y0 + (y1 - y0) * f, Math.sin(ang) * r]; };
        var a0 = Math.PI * 0.3, a1 = TAU - Math.PI * 0.3;
        for (i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; tubo(ce.m, [pos(a, 0), pos(a, 1)], 0.006, 5, { rc: 0 }); }
        [0, 0.34, 0.67, 1].forEach(function (f) { var pts = []; for (k = 0; k <= n; k++) pts.push(pos(a0 + (a1 - a0) * k / n, f)); tubo(ce.m, pts, f === 0 || f === 1 ? 0.007 : 0.0045, 5, { rc: 0 }); });
        for (i = -2; i <= 2; i++) tubo(ce.m, [[i * rb * 0.3, y1, -rb * 0.75], [i * rb * 0.3, y1, rb * 0.75]], 0.005, 5, { rc: 0 });   /* o fundo gradeado */
        tubo(ce.m, [[-0.02, y0, -rc * 0.92], [-0.02, y0 + 0.012, -rc * 0.4], [-0.02, y0 + 0.014, rc * 0.4], [-0.02, y0, rc * 0.92]], 0.005, 6, { rc: 0.03, arco: 4 });   /* a alça */
        partes.push(ce);
      }
    } else {
      /* a calha em meia-cana e os dois calços arredondados do fundo (foto do corpo 13154) */
      var ca = parte("calha", "Calha do fundo", BEGE_AM), yF = ys - (dnS + 8) / 2000;
      [-1, 1].forEach(function (s) {
        caixaR(ca.m, { x0: -R * 0.7, x1: R * 0.7, y0: yB + 0.006, y1: yF + 0.045, z0: s > 0 ? (dnS + 8) / 2000 : -R * 0.82, z1: s > 0 ? R * 0.82 : -(dnS + 8) / 2000, r: 0.02, rad: 0.03 }, q);
      });
      caixaR(ca.m, { x0: -R * 0.96, x1: R * 0.96, y0: yB + 0.006, y1: Math.max(yB + 0.012, yF), z0: -(dnS + 8) / 2000, z1: (dnS + 8) / 2000, r: 0.002, rad: 0.004 }, q);
      partes.push(ca);
    }
    if (P.ct > 0.5) tampaAm(partes, P.Ft, Gt, q);
    return partes;
  }
  function geoCaixaGordura(P, q) {
    if (P.am > 0.5) return geoCaixaAmanco(P, q);
    if (P.tg > 0.5) return comProlongador(geoCaixaGorduraTigre(semProlongador(P), q), P.Pl || 0, P.Gt, q);   /* as bocas voltam ao conector depois de o prolongador descer o conjunto */
    return geoCaixaGorduraTigre(P, q);
  }
  function geoCaixaGorduraTigre(P, q) {
    if (P.tg > 0.5) {
      /* ⚠ CAIXA DE GORDURA TIGRE DN 100 (14/11/2026 — fotos e ficha do Rogério: C 5, D 295, E 392, H 449, DN1 50 ×2, DN2 75, DN3 100). Por fora: o
         corpo cinza LOBADO (nervuras verticais), os bocais com bolsa e anel, o porta-tampa com a saia e as aletas, a tampa preta com as ranhuras.
         POR DENTRO (o Rogério: "tem que ter tudo, a sifonada tem o sifão dentro"): o SIFÃO da saída (tubo DN 100 que desce do bocal até perto do
         fundo — a gordura fica em cima, a água sai por baixo) e o CESTO DE LIMPEZA perfurado pendurado sob a tampa, do lado da entrada. */
      var Rt = P.D / 2, Bt = P.H, Gtt = P.Gt, pt = [], cot = parte("corpo", "Corpo", CINZA_TIGRE), bot = parte("bocais", "Bocais", CINZA_TIGRE), ant = parte("aneis", "Anéis de borracha", ESCURO);
      var BS = bocasDe(P), bSa = bocaDoPapel(BS, "saida"), bEn = bocaDoPapel(BS, "entrada");
      var yT = -Gtt, yB = -Gtt - Bt, yb = yT - (P.yb > 0 ? P.yb : 0.05), Lt = Math.max(0.03, (P.Cx - P.D) / 2), fu = parte("furos", "Bocas abertas", "Preto");
      if (bSa) yb = bSa.y;   /* o sifão e as bocas ficam na cota do conector da saída */
      corpoNervurado(cot, Rt, yT, yB, q.N, KCX.nervuras);
      if (!bocalTigreNoConector(bot, ant, fu, bSa, P.Dn, Rt, q)) bocalTigre(bot, ant, fu, [Rt * 0.9, yb, 0], [1, 0, 0], P.Dn, Lt + Rt * 0.1, q.N);          /* DN3 100: saída */
      if (!bocalTigreNoConector(bot, ant, fu, bEn, 75, Rt, q)) bocalTigre(bot, ant, fu, [-Rt * 0.9, yb, 0], [-1, 0, 0], 75, Lt + Rt * 0.1, q.N);          /* DN2 75: entrada */
      bocalTigre(bot, ant, fu, [0, yT - 0.035, Rt * 0.9], [0, 0, 1], 50, Lt * 0.7 + Rt * 0.1, q.N);   /* DN1 50 */
      bocalTigre(bot, ant, fu, [0, yT - 0.035, -Rt * 0.9], [0, 0, -1], 50, Lt * 0.7 + Rt * 0.1, q.N);
      /* por dentro: o sifão da saída (tê descendo) e o cesto */
      var sif = parte("sifao", "Sifão da saída (interno)", CINZA_TIGRE), rS = (P.Dn + 14) / 2000;
      tubo(sif.m, [[Rt * 0.9, yb, 0], [Rt * 0.55, yb, 0], [Rt * 0.55, yB + Bt * 0.2, 0]], rS, Math.max(10, q.N), { rc: rS * 1.2 });
      var ce = parte("cesto", "Cesto de limpeza (interno)", ESCURO), rc = Rt * KCX.cesto, xc = -Rt * 0.35, yc0 = yT - 0.01, yc1 = yT - Bt * 0.55, nb = 3;
      for (var k = 0; k <= nb; k++) { var yk = yc0 + (yc1 - yc0) * k / nb; torno(ce.m, [[rc, yk], [rc + 0.0025, yk], [rc + 0.0025, yk + 0.004], [rc, yk + 0.004]], q.N, { c: [xc, 0, 0], fechado: true }); }   /* os aros do cesto */
      for (k = 0; k < 8; k++) { var ak = k * TAU / 8; tubo(ce.m, [[xc + Math.cos(ak) * rc, yc0, Math.sin(ak) * rc], [xc + Math.cos(ak) * rc * 0.9, yc1, Math.sin(ak) * rc * 0.9]], 0.0018, 4, { rc: 0 }); }   /* as varetas */
      torno(ce.m, [[0, yc1], [rc * 0.9, yc1], [rc * 0.9, yc1 + 0.003], [0, yc1 + 0.003]], q.N, { c: [xc, 0, 0] });   /* o fundo */
      tubo(ce.m, [[xc - rc, yc0 + 0.01, 0], [xc, yc0 + 0.05, 0], [xc + rc, yc0 + 0.01, 0]], 0.0025, 6, { rc: 0.03, arco: 4 });   /* a alça */
      pt.push(cot, bot, ant, fu, sif, ce); tampaTigre(pt, P.Ft, Gtt, P.Fpt > 0 ? P.Fpt : P.Ft * 1.11, q);
      return pt;
    }
    if (false) {
      /* Tigre: 2 entradas DN 50 (laterais ±Z), 1 entrada DN 75 (−X) e a saída DN 100 (+X), todas a C abaixo do topo (ficha p.1) */
      var Rt = P.D / 2, Bt = P.H, Gtt = P.Gt, pt = [], cot = parte("corpo", "Corpo", CINZA_TIGRE), bot = parte("bocais", "Bocais", CINZA_TIGRE);
      var yT = -Gtt, yB = -Gtt - Bt, yb = yT - (P.yb > 0 ? P.yb : 0.05), Lt = Math.max(0.03, (P.Cx - P.D) / 2);
      corpoTigre(cot, Rt, yT, yB, q.N);
      bocalX(bot.m, Rt * 0.96, Rt + Lt, yb, 0, (P.Dn + 14) / 2000, q.N);
      bocalX(bot.m, -Rt - Lt, -Rt * 0.96, yb, 0, (75 + 14) / 2000, q.N);
      bocalZ(bot.m, 0, yb, Rt * 0.96, Rt + Lt * 0.7, (50 + 14) / 2000, q.N);
      bocalZ(bot.m, 0, yb, -Rt - Lt * 0.7, -Rt * 0.96, (50 + 14) / 2000, q.N);
      var fu = parte("furos", "Bocas abertas", "Preto");
      furoBolsa(fu.m, [Rt + Lt - 0.001, yb, 0], [1, 0, 0], (P.Dn + 14) / 2000, q.N); furoBolsa(fu.m, [-Rt - Lt + 0.001, yb, 0], [-1, 0, 0], (75 + 14) / 2000, q.N);
      furoBolsa(fu.m, [0, yb, Rt + Lt * 0.7 - 0.001], [0, 0, 1], (50 + 14) / 2000, q.N); furoBolsa(fu.m, [0, yb, -Rt - Lt * 0.7 + 0.001], [0, 0, -1], (50 + 14) / 2000, q.N);
      pt.push(cot, bot, fu); tampaTigre(pt, P.Ft, Gtt, P.Fpt > 0 ? P.Fpt : P.Ft * 1.11, q);
      return pt;
    }
    var R = P.D / 2, B = P.H, Gt = P.Gt, N = q.N, partes = [], co = parte("corpo", "Corpo", PVC), tp = parte("tampa", "Tampa", CLARO), bo = parte("bocais", "Bocais", PVC);
    var yTop = -Gt, yBase = -Gt - B, rB = (P.Dn + 14) / 2000, BS = bocasDe(P), bSa = bocaDoPapel(BS, "saida"), bEn = bocaDoPapel(BS, "entrada");   // bolsa = DN + 14 mm (bolsa de esgoto série normal)
    tamborCaixa(co, R, yTop, yBase, N, 4);
    tampaQuadrada(tp, P.Ft, Gt, q, true);
    var L = Math.max(0.03, (P.Cx - P.D) / 2), yE = yTop - B * 0.12, ySd = yTop - B * 0.42;
    /* 18/12/2026: as bocas ficam NO CONECTOR da família (cota e posição dele); a 3ª entrada (DN50/40) não tem conector — vai ao lado da entrada, na mesma cota */
    if (!bocalAmancoNoConector(bo.m, bSa, L, P.Dn, N, P.Cx / 2)) bocalX(bo.m, R * 0.96, R + L, ySd, 0, rB, N);                                                          // D1 DN100 — saída (+X)
    if (!bocalAmancoNoConector(bo.m, bEn, L, 75, N, P.Cx / 2)) bocalX(bo.m, -R - L, -R * 0.96, yE, -R * 0.2, (75 + 14) / 2000, N);                                    // D2 DN75 — entrada (−X)
    if (P.n3 > 0.5) { if (bEn) bocalX(bo.m, -R - L, -R * 0.96, bEn.y, bEn.z + R * 0.55, (50 + 14) / 2000, N); else bocalX(bo.m, -R - L, -R * 0.96, yE, R * 0.28, (50 + 14) / 2000, N); }                    // D3 DN50/40 — entrada (−X)
    partes.push(co, tp, bo);
    return partes;
  }
  function geoCaixaInspecao(P, q) {
    if (P.am > 0.5) return geoCaixaAmanco(P, q);
    if (P.tg > 0.5 && P.Pl > 0.001) return comProlongador(geoCaixaInspecao(semProlongador(P), q), P.Pl, P.Gt, q);   /* as bocas sobem o que o prolongador desce: voltam ao conector */
    if (P.tg > 0.5) {
      /* ⚠ CAIXA DE INSPEÇÃO TIGRE DN 100 (14/11/2026 — fotos e ficha do Rogério: A 388 porta-tampa, C 458 nos bocais, D 300 corpo, H 249, 4 × DN 100).
         Por fora (fotos): o corpo com os PAINÉIS recortados em arco entre os bocais e os pilares nos cantos, os 4 bocais com bolsa e anel de borracha,
         o porta-tampa com a saia e as aletas e a tampa reforçada. Por dentro: a CALHA (meia-cana) no fundo, de bocal a bocal, como no corte da ficha. */
      var Ri = P.D / 2, Bi = P.H, Gi = P.Gt, pi = [], coi = parte("corpo", "Tambor", CINZA_TIGRE), boi = parte("bocais", "Bocais", CINZA_TIGRE), ani = parte("aneis", "Anéis de borracha", ESCURO);
      var BSi = bocasDe(P), bSi = bocaDoPapel(BSi, "saida"), bEi = bocaDoPapel(BSi, "entrada");
      var yTi = -Gi, yBi = -Gi - Bi, ybi = yTi - (P.yb > 0 ? P.yb : Bi * 0.5), Lx = Math.max(0.03, (P.Cx - P.D) / 2), Lz = Math.max(0.03, (P.Cz - P.D) / 2), fui = parte("furos", "Bocas abertas", "Preto");
      if (bSi) ybi = bSi.y;   /* as 4 bocas e a calha na cota do conector (as duas de lado não têm conector: ficam na mesma cota) */
      torno(coi.m, [[Ri * 0.93, yBi], [Ri * 0.96, yBi + 0.01], [Ri * 0.96, yTi - 0.03], [Ri * 1.04, yTi - 0.02], [Ri * 1.04, yTi]], q.N, { c: [0, 0, 0] });   /* o tambor e o colarinho */
      for (var kp = 0; kp < 4; kp++) {   /* os pilares de canto (entre os bocais) — os painéis em arco da foto ficam entre eles */
        var ap = Math.PI / 4 + kp * Math.PI / 2, cpx = Math.cos(ap) * Ri * 0.98, cpz = Math.sin(ap) * Ri * 0.98;
        caixaR(coi.m, { x0: cpx - 0.02, x1: cpx + 0.02, y0: yBi + 0.004, y1: yTi - 0.02, z0: cpz - 0.02, z1: cpz + 0.02, r: 0.003, rad: 0.008 }, q);
        tubo(coi.m, [[Math.cos(ap - 0.35) * Ri * 0.97, ybi + 0.06, Math.sin(ap - 0.35) * Ri * 0.97], [Math.cos(ap) * Ri * 1.0, ybi + 0.075, Math.sin(ap) * Ri * 1.0], [Math.cos(ap + 0.35) * Ri * 0.97, ybi + 0.06, Math.sin(ap + 0.35) * Ri * 0.97]], 0.006, 6, { rc: 0.03, arco: 4 });   /* o arco do painel */
      }
      if (P.Pr > 0) torno(coi.m, [[0.1535 * 0.98, yBi - P.Pr], [0.1535, yBi - P.Pr + 0.008], [0.1535, yBi + 0.01], [Ri * 0.88, yBi + 0.01]], q.N, { c: [0, 0, 0] });   /* prolongador DN300 */
      if (!bocalTigreNoConector(boi, ani, fui, bSi, P.Dn, Ri, q)) bocalTigre(boi, ani, fui, [Ri * 0.9, ybi, 0], [1, 0, 0], P.Dn, Lx + Ri * 0.1, q.N);
      if (!bocalTigreNoConector(boi, ani, fui, bEi, P.Dn, Ri, q)) bocalTigre(boi, ani, fui, [-Ri * 0.9, ybi, 0], [-1, 0, 0], P.Dn, Lx + Ri * 0.1, q.N);
      bocalTigre(boi, ani, fui, [0, ybi, Ri * 0.9], [0, 0, 1], P.Dn, Lz + Ri * 0.1, q.N); bocalTigre(boi, ani, fui, [0, ybi, -Ri * 0.9], [0, 0, -1], P.Dn, Lz + Ri * 0.1, q.N);
      var cal = parte("calha", "Calha (meia-cana) do fundo", CINZA_TIGRE), rCa = (P.Dn + 14) / 2000;
      caixaR(cal.m, { x0: -Ri * 0.9, x1: Ri * 0.9, y0: yBi + 0.004, y1: ybi - rCa * 0.15, z0: -rCa * 1.15, z1: rCa * 1.15, r: 0.004, rad: 0.01 }, q);   /* o leito da calha */
      caixaR(cal.m, { x0: -rCa * 1.15, x1: rCa * 1.15, y0: yBi + 0.004, y1: ybi - rCa * 0.15, z0: -Ri * 0.9, z1: Ri * 0.9, r: 0.004, rad: 0.01 }, q);
      pi.push(coi, boi, ani, fui, cal); tampaTigre(pi, P.Ft, Gi, P.Fpt > 0 ? P.Fpt : P.Ft * 1.11, q);
      return pi;
    }
    if (false) {
      /* Tigre: 3 entradas DN 100 (−X, ±Z) e a saída DN 100 (+X) à meia altura do corpo (AECweb: 218 × 300; mesmo porta-tampa e tampa da gordura) */
      var Ri = P.D / 2, Bi = P.H, Gi = P.Gt, pi = [], coi = parte("corpo", "Tambor", CINZA_TIGRE), boi = parte("bocais", "Bocais", CINZA_TIGRE);
      var yTi = -Gi, yBi = -Gi - Bi, ybi = yTi - (P.yb > 0 ? P.yb : Bi * 0.5), Lx = Math.max(0.02, (P.Cx - P.D) / 2), Lz = Math.max(0.02, (P.Cz - P.D) / 2), rBi = (P.Dn + 14) / 2000;
      corpoTigre(coi, Ri, yTi, yBi, q.N);
      if (P.Pr > 0) torno(coi.m, [[0.1535 * 0.98, yBi - P.Pr], [0.1535, yBi - P.Pr + 0.008], [0.1535, yBi + 0.01], [Ri * 0.88, yBi + 0.01]], q.N, { c: [0, 0, 0] });   /* prolongador DN300 (Tigre 27801552) */
      bocalX(boi.m, Ri * 0.96, Ri + Lx, ybi, 0, rBi, q.N); bocalX(boi.m, -Ri - Lx, -Ri * 0.96, ybi, 0, rBi, q.N);
      bocalZ(boi.m, 0, ybi, Ri * 0.96, Ri + Lz, rBi, q.N); bocalZ(boi.m, 0, ybi, -Ri - Lz, -Ri * 0.96, rBi, q.N);
      var fui = parte("furos", "Bocas abertas", "Preto");
      furoBolsa(fui.m, [Ri + Lx - 0.001, ybi, 0], [1, 0, 0], rBi, q.N); furoBolsa(fui.m, [-Ri - Lx + 0.001, ybi, 0], [-1, 0, 0], rBi, q.N);
      furoBolsa(fui.m, [0, ybi, Ri + Lz - 0.001], [0, 0, 1], rBi, q.N); furoBolsa(fui.m, [0, ybi, -Ri - Lz + 0.001], [0, 0, -1], rBi, q.N);
      pi.push(coi, boi, fui); tampaTigre(pi, P.Ft, Gi, P.Fpt > 0 ? P.Fpt : P.Ft * 1.11, q);
      return pi;
    }
    var R = P.D / 2, B = P.H, Gt = P.Gt, N = q.N, partes = [], co = parte("corpo", "Tambor", PVC), tp = parte("tampa", "Tampa", CLARO), bo = parte("bocais", "Bocais", PVC);
    var yTop = -Gt, yBase = -Gt - B, rB = (P.Dn + 14) / 2000, BSa = bocasDe(P), bSa = bocaDoPapel(BSa, "saida"), bEa = bocaDoPapel(BSa, "entrada");
    tamborCaixa(co, R, yTop, yBase, N, 1);
    if (P.Pr > 0) {   // prolongador DN300: Ø externo 307, na vertical sob o tambor (pág. 10)
      var Rp = 0.307 / 2, pf = [[Rp * 0.98, yBase - P.Pr], [Rp, yBase - P.Pr + 0.008], [Rp, yBase + 0.01], [R * 0.97, yBase + 0.01]];
      torno(co.m, pf, N, { c: [0, 0, 0] });
    }
    tampaQuadrada(tp, P.Ft, Gt, q, true);
    var y = yTop - B * 0.5, Lx = Math.max(0.02, (P.Cx - P.D) / 2), Lz = Math.max(0.02, (P.Cz - P.D) / 2);
    /* 18/12/2026: as bocas de X ficam no CONECTOR (cada uma na cota dele); as de Z não têm conector e seguem a cota da saída */
    if (!bocalAmancoNoConector(bo.m, bSa, Lx, P.Dn, N, P.Cx / 2)) bocalX(bo.m, R * 0.96, R + Lx, y, 0, rB, N);        // +X
    if (!bocalAmancoNoConector(bo.m, bEa, Lx, P.Dn, N, P.Cx / 2)) bocalX(bo.m, -R - Lx, -R * 0.96, y, 0, rB, N);      // −X
    if (bSa) y = bSa.y;
    bocalZ(bo.m, 0, y, R * 0.96, R + Lz, rB, N);        // +Z
    bocalZ(bo.m, 0, y, -R - Lz, -R * 0.96, rB, N);      // −Z
    partes.push(co, tp, bo);
    return partes;
  }

  /* ---------- ADAPTADOR SOLDÁVEL COM FLANGE E ANEL PARA CAIXA D'ÁGUA (24/12/2026) ----------
     O RT da RA: "as conexões que saem da caixa d'água devem mostrar no 3D como é nos catálogos". Era um cilindro com uma aba, cinza, no lado
     de dentro. Agora é a peça da foto do catálogo (img/hid-fotos/af-adaptador-caixa.jpg): por FORA a flange com o anel de vedação preto
     encostado na parede e a bolsa onde o tubo entra; por DENTRO a flange solta, a porca com nervuras e a ponta roscada.
     Cotas da ficha (Amanco Wavin, FT Água Fria Soldável, pág. 9 — HidGeoRealAgua.COTAS.adaptador_caixa): A comprimento total, B Ø da flange.
     Posição da flange, espessuras e porca não têm cota: proporção medida na foto.
     o = { c: ponto no eixo, na FACE DE FORA da parede; eixo: para fora; dn; ate: distância da parede até o conector; esp: parede da caixa;
           piso: distância do eixo até o apoio }. ⚠ a flange nunca passa do apoio: em caixa traçada antes da cota Y_saida (eixo a 3 cm do
     fundo) ela sai aparada no piso em vez de atravessar a laje. Devolve as peças já nas partes `pv` (PVC marrom) e `an` (anel preto). */
  var ADAPT_PAR = { 20: ["20x1/2", 28], 25: ["25x3/4", 34], 32: ["32x1", 43], 40: ["40x1 1/4", 52], 50: ["50x1 1/2", 63], 60: ["60x2", 76], 75: ["75x2 1/2", 95], 85: ["85x3", 107], 110: ["110x4", 137] };   /* [chave da ficha, Ø externo da bolsa (mm)] */
  function cotasAdaptador(dn) {
    var R = global.HidGeoRealAgua, T, k = null, d = +dn || 25;
    if (!R && typeof require === "function") { try { R = require("./biminstgeoreal-agua.js"); } catch (e) { R = null; } }
    T = R && R.COTAS && R.COTAS.adaptador_caixa ? R.COTAS.adaptador_caixa.dns : null;
    Object.keys(ADAPT_PAR).forEach(function (x) { if (k == null && +x >= d - 0.5) k = +x; });
    if (k == null) k = 110;
    var f = T && T[ADAPT_PAR[k][0]], e = k === d ? 1 : d / k;   /* DN fora da ficha: a bitola de cima, na escala do tubo */
    return { A: (f ? f.A : k * 0.9 + 40) * e, B: (f ? f.B : k * 1.5 + 32) * e, od: ADAPT_PAR[k][1] * e, de: d, ficha: !!f && e === 1 };
  }
  /* a cota do furo (m acima do fundo da caixa) em que a flange do adaptador CABE: raio da flange + folga, de 5 em 5 mm, nunca menos que os 3 cm de sempre.
     O Traçar (js/hidbarrilete.js) grava essa cota em Y_saida; com o furo a 3 cm a flange do DN 50 (Ø 97) atravessaria a laje. */
  function cotaFuro(dn) { return Math.max(0.03, Math.ceil((cotasAdaptador(dn).B / 2 + 6) / 5) * 5 / 1000); }
  function estrela(m, c, ax, s0, s1, r, n, fundo) {   /* corpo com nervuras (porca): raio alternado entre r e r·fundo */
    var b = baseDe(ax), u = b[0], w = b[1], an = [s0, s1].map(function (h) {
      var pts = [], j, nn = n * 4;
      for (j = 0; j < nn; j++) { var t = TAU * (j + 0.5) / nn, rr = (j % 4) < 2 ? r : r * fundo; pts.push([c[0] + ax[0] * h + (u[0] * Math.cos(t) + w[0] * Math.sin(t)) * rr, c[1] + ax[1] * h + (u[1] * Math.cos(t) + w[1] * Math.sin(t)) * rr, c[2] + ax[2] * h + (u[2] * Math.cos(t) + w[2] * Math.sin(t)) * rr]); }
      return pts;
    });
    loft(m, an);
  }
  function adaptadorCaixa(pv, an, o, q) {
    var k = cotasAdaptador(o.dn), mm = 0.001, A = k.A * mm, rf = k.B * mm / 2, rb = k.od * mm / 2, rt = k.de * mm / 2, ax = nrm(o.eixo), perto = q.N > 20, medio = q.N > 14;
    var n = perto ? 20 : (medio ? 14 : 10), c = o.c, esp = o.esp > 0 ? o.esp : 0.005, piso = o.piso > 0 ? o.piso : 1;
    rf = Math.max(rb * 1.08, Math.min(rf, piso));
    function eu(h) { return [c[0] + ax[0] * h, c[1] + ax[1] * h, c[2] + ax[2] * h]; }
    var ga = Math.max(0.0022, A * 0.045), ef = Math.max(0.003, 0.05 * rf * 2), sB = A * 0.36 + ga, s0 = ga + ef, h1 = s0 + (sB - s0) * 0.55, rc = rb + (rf - rb) * 0.45;
    /* FORA: anel de vedação, flange, cone de reforço, bolsa com o reforço da boca */
    torno(an.m, [[rf * 0.93, 0], [rf * 0.93, ga]], n, { c: eu(0), eixo: ax });
    torno(pv.m, [[rf * 0.97, 0], [rf, ef * 0.2], [rf, ef * 0.75, 1], [rf * 0.965, ef, 1], [rc, ef + 0.0006, 1], [rb * 1.03, h1 - ga], [rb, sB - ga - 0.0052, 1], [rb * 1.035, sB - ga - 0.0044], [rb * 1.035, sB - ga - 0.0006], [rb * 1.01, sB - ga, 1], [rt * 1.02, sB - ga]], n, { c: eu(ga), eixo: ax });
    /* o tubo que sai da bolsa até o conector da família (o conector NÃO muda de lugar) */
    if (o.ate > sB) torno(pv.m, [[rt, 0], [rt, o.ate - sB + 0.004]], n, { c: eu(sB - 0.004), eixo: ax });
    if (!medio) return k;
    /* DENTRO: flange solta com o cubo, porca com nervuras e a ponta roscada (a flange e a porca apertam a parede contra o anel) */
    var ei = [-ax[0], -ax[1], -ax[2]], ci = eu(-esp), li = A - sB, rr2 = rb * 0.95, fl = li * 0.17, cb = li * 0.36, p1 = li * 0.4, p2 = li * 0.8;
    torno(pv.m, [[rf * 0.96, 0], [rf * 0.98, fl * 0.2], [rf * 0.98, fl * 0.8, 1], [rf * 0.93, fl, 1], [rb * 1.32, fl + 0.0006, 1], [rb * 1.2, cb, 1], [rr2 * 0.98, cb]], n, { c: ci, eixo: ei });
    var po = [c[0] - ax[0] * esp, c[1] - ax[1] * esp, c[2] - ax[2] * esp];
    torno(pv.m, [[rb * 1.16, p1], [rb * 1.2, p1 + 0.001], [rb * 1.2, p2 - 0.001], [rb * 1.12, p2, 1], [rr2 * 0.98, p2]], n, { c: po, eixo: ei });
    if (perto) estrela(pv.m, po, ei, p1 + 0.0015, p2 - 0.0015, rb * 1.33, 8, 0.88);
    /* a ponta: filetes no nível de perto, lisa nos outros; a boca é funda (rosca fêmea) */
    var pr = [[rr2, cb * 0.9]], nf = perto ? 4 : 0, i, h0 = p2 + 0.0006;
    for (i = 0; i < nf; i++) { var ha = h0 + (li - h0 - 0.0015) * i / nf, pa = (li - h0 - 0.0015) / nf; pr.push([rr2 * 0.955, ha], [rr2, ha + pa * 0.5]); }
    pr.push([rr2 * 0.97, li - 0.001], [rr2 * 0.93, li, 1], [rr2 * 0.74, li, 1], [rr2 * 0.74, li - Math.min(0.012, li * 0.35), 1], [0, li - Math.min(0.012, li * 0.35)]);
    torno(pv.m, pr, n, { c: po, eixo: ei });
    return k;
  }

  /* ---------- TORNEIRA DE BOIA por dentro da caixa (24/12/2026) — a forma da foto do catálogo (img/hid-fotos/boia-torneira.jpg): bico
     roscado que entra no adaptador, corpo em JOELHO com a saída da água para baixo, o suporte com o pino, a haste e o balão com a emenda.
     o = { c: onde o bico entra na ponta do adaptador; eixo: para o centro da caixa; dn; alc: alcance até o centro do balão } */
  function torneiraBoia(co, ha, bl, o, q) {
    var ax = nrm(o.eixo), n = q.N > 20 ? 18 : 9, r = Math.max(0.0105, o.dn / 2000 * 0.9), c = o.c, rB = cl(o.alc * 0.24, 0.035, 0.062);
    function em(h, y) { return [c[0] + ax[0] * h, c[1] + y, c[2] + ax[2] * h]; }
    var Lb = r * 4.6, xs = Lb - r * 0.4;
    torno(co.m, [[r * 0.86, -0.012], [r * 0.86, r * 0.5, 1], [r * 1.45, r * 0.5, 1], [r * 1.45, r * 1.15, 1], [r * 1.05, r * 1.2], [r * 1.22, Lb - r * 1.4]], n, { c: c, eixo: ax });   /* rosca, batente e corpo cônico */
    tubo(co.m, [em(Lb - r * 1.45, 0), em(xs, 0), em(xs, -r * 2.1)], r * 1.22, n, { rc: r * 1.15, arco: q.N > 20 ? 6 : 3 });   /* o joelho com a saída para baixo */
    torno(co.m, [[r * 1.38, 0], [r * 1.38, r * 0.45], [r * 1.2, r * 0.5]], n, { c: em(xs, -r * 2.5), eixo: [0, 1, 0] });   /* reforço da boca */
    /* suporte do pino e a haste, com o balão na água: a haste desce ~25° e o nível fica logo abaixo da boca */
    var pv0 = em(xs + r * 1.9, r * 0.35), bx = o.alc - rB * 0.2, dy = -(bx - xs) * 0.42, w = [-ax[2], 0, ax[0]];
    [-1, 1].forEach(function (s) {
      var d = r * 0.5 * s, a = em(xs + r * 0.6, r * 0.55), b = pv0;
      tubo(co.m, [[a[0] + w[0] * d, a[1], a[2] + w[2] * d], [b[0] + w[0] * d, b[1], b[2] + w[2] * d]], r * 0.2, 6, { rc: 0 });
    });
    torno(co.m, [[r * 0.24, 0], [r * 0.24, r * 1.7]], 8, { c: [pv0[0] - w[0] * r * 0.85, pv0[1], pv0[2] - w[2] * r * 0.85], eixo: w });
    var pB = em(bx, dy), v = nrm(sub(pB, pv0)), fim = [pB[0] - v[0] * rB * 0.98, pB[1] - v[1] * rB * 0.98, pB[2] - v[2] * rB * 0.98];
    tubo(ha.m, [pv0, fim], 0.0032, 8, { rc: 0 });
    torno(ha.m, [[r * 0.42, -r * 0.5], [r * 0.42, r * 0.7], [0.0034, r * 0.9]], 10, { c: pv0, eixo: v });
    var pf = [], i, nn = q.N > 20 ? 12 : 7;   /* balão: ovalado, com a emenda no meio e o bocal da haste */
    pf.push([rB * 0.14, -rB * 1.14], [rB * 0.16, -rB * 0.95]);
    for (i = 1; i < nn; i++) { var t = Math.PI * i / nn; pf.push([rB * Math.pow(Math.sin(t), 0.86), -rB * Math.cos(t) * 0.98]); if (i === Math.floor(nn / 2)) pf.push([rB * 1.03, -rB * 0.03], [rB * 1.03, rB * 0.03]); }
    pf.push([0, rB * 0.98]);
    pf.sort(function (a, b) { return a[1] - b[1]; });
    torno(bl.m, pf, q.N > 20 ? 24 : 12, { c: pB, eixo: v });
    return { rB: rB, fundo: pB[1] - rB };
  }

  /* ---------- reservatório de polietileno — Fortlev caixa d'água 1000 L (Manual Técnico 2020, pág. 3) ----------
     Cotas da ficha: A altura com tampa, B sem tampa, C Ø com tampa, D Ø sem tampa, E Ø da base (1000 L: 0,97 /
     0,76 / 1,52 / 1,51 / 1,16 m). Perfil medido no desenho: faixa de base até 0,24·B com degrau, corpo cônico
     com degrau a 0,5·B, colarinho de 0,11·B no alto, aba da tampa de 42 mm em C e tampa cônica com 8 nervuras e
     tampão central. Sem as cotas B/D/E no tipo, valem as proporções do 1000 L (a conferir). */
  function geoReservatorio(P, q) {
    var C = P.D, A = P.H, B = P.Hc > 0 ? P.Hc : A * 0.784, D = P.Dc > 0 ? P.Dc : C * 0.993, E = P.Db > 0 ? P.Db : C * 0.763;
    var R = D / 2, Rb = E / 2, tipo = Math.round(P.tipo || 0), N = q.N + 8, partes = [], co = parte("corpo", "Reservatório", POLI), tp = parte("tampa", "Tampa", POLI);
    function lr(h0, r0, h1, r1, h) { return r0 + (r1 - r0) * (h - h0) / (h1 - h0); }
    var r27 = Rb * 1.07, r50 = R * 0.914, pf;
    if (tipo === 1 || tipo === 2) {
      /* cisterna e tanque: corpo reto corrugado e tampa de inspeção (sem desenho cotado lido: proporção, a conferir) */
      B = P.Hc > 0 ? P.Hc : A * 0.93; R = C / 2;
      var Rt = P.Dt > 0 ? P.Dt / 2 : R * 0.33;
      pf = [[R * 0.92, 0], [R * 0.96, 0.012]];
      for (var i = 1; i <= 5; i++) { var y = B * 0.9 * i / 6; pf.push([R * 0.96, y - 0.025], [R, y - 0.008], [R, y + 0.008], [R * 0.96, y + 0.025]); }
      pf.push([R * 0.96, B * 0.9], [R * 0.86, B * 0.97], [Rt * 0.97, B]);
      torno(co.m, pf, N, { c: [0, 0, 0] });
      torno(tp.m, [[Rt * 0.98, B - 0.01], [Rt * 1.03, B + 0.004], [Rt * 1.03, A - 0.012], [Rt * 0.97, A], [0, A]], N, { c: [0, 0, 0] });
    } else {
      pf = [[Rb, 0], [Rb + 0.005, 0.006], [Rb * 1.035, B * 0.235], [Rb * 1.06, B * 0.24, 1], [Rb * 1.06, B * 0.265], [r27, B * 0.27],
        [lr(B * 0.27, r27, B * 0.5, r50, B * 0.495), B * 0.495], [R * 0.935, B * 0.505, 1], [R * 0.971, B * 0.885],
        [R * 0.985, B * 0.89], [R, B * 0.905], [R, B - 0.004], [R * 0.95, B], [0, B]];
      torno(co.m, pf, N, { c: [0, 0, 0] });
      var hs = B + Math.min(0.042, (A - B) * 0.2), Rc = C / 2;
      torno(tp.m, [[Rc - 0.004, B - 0.006], [Rc, B - 0.002], [Rc, hs - 0.003], [Rc - 0.004, hs], [R * 0.95, hs + 0.004], [R * 0.6, hs + (A - hs) * 0.42], [R * 0.12, A - (A - B) * 0.12], [R * 0.09, A - (A - B) * 0.12], [R * 0.085, A - 0.004], [R * 0.08, A], [0, A]], N, { c: [0, 0, 0] });
      /* nervuras radiais da tampa */
      for (var j = 0; j < 8; j++) {
        var a = TAU * (j + 0.5) / 8, c = Math.cos(a), s = Math.sin(a), r0 = R * 0.14, r1 = R * 0.88;
        var h0 = A - (A - B) * 0.14, h1 = hs + (A - hs) * 0.08;
        tubo(tp.m, [[c * r0, h0, s * r0], [c * r1, h1, s * r1]], 0.012, 6, { rc: 0 });
      }

    }
    partes.unshift(co, tp);
    /* CAIXA PARAMÉTRICA (14/11/2026): a marca do FABRICANTE no corpo, como nas outras famílias da R2 (decal) — só na caixa d'água de
       polietileno (tipo 0; todos os tipos da família são da ficha Fortlev, Mini Catálogo Rev. Out-25 p.5) e quando a família pede (P.mc). */
    if (tipo === 0 && P.mc > 0) partes.push(decal("logo", "FORTLEV", "#FFFFFF", [0, B * 0.7, R * 0.953 + 0.0005], [0, 0, 1], [1, 0, 0], R * 0.55, R * 0.55 * 0.17));   // hid:ok posição/tamanho do desenho (raio do perfil a 70 % da altura do corpo)
    /* conexões: adaptador com flange na saída (embaixo, lado +X) e na entrada (em cima, lado −X) */
    /* N23 (26/10/2026, referências Fortlev/Tigre do Rogério: "o nosso está saindo com 50 ou 60 mm"): o adaptador era desenhado com
       Ø 52 mm fixo em qualquer caixa. Agora o corpo e a flange seguem o DN que o Traçar automaticamente (js/hidbarrilete.js) grava na
       instância (Ad_*; 0 = o DN 25 da entrada/saída padrão, e extravasor/limpeza/2ª saída não desenhados). A flange fica encostada na
       parede da caixa e o corpo sai até a face externa (onde o tubo começa). */
    var pfC = tipo === 1 || tipo === 2 ? null : pf, cn = parte("conexoes", "Adaptadores com flange", MARROM, true), cnA = parte("conexoes-anel", "Anéis de vedação dos adaptadores", BORRACHA, true);
    var cil = tipo === 1 || tipo === 2, rS = cil ? R * 0.96 : Rb * 1.03, rE = cil ? R * 0.96 : R * 0.97, Rext = C / 2 + 0.004;
    /* 24/12/2026: a peça do catálogo (adaptadorCaixa), com a flange por FORA. r0 = raio da parede na cota do furo; r1 = até onde o tubo vai (o
       conector). A parede do corpo é cônica e curva: o RESSALTO PLANO do furo (as caixas de polietileno têm a face plana moldada) dá o assento
       da flange — sem ele, meia flange entraria na parede. */
    function adapt(dn, ang, y, r0, r1) {
      var c = Math.cos(ang), s = -Math.sin(ang), k = cotasAdaptador(dn), rA = Math.max(k.od / 2000 * 1.08, Math.min(k.B / 2000, y)) + 0.004, rp = paredeEm(y), alto = Math.max(rp, paredeEm(y + rA * 0.8), paredeEm(Math.max(0.006, y - rA * 0.8)));
      if (!cil) r0 = rp;
      var fl = Math.min(0.02, alto - r0) + 0.0015, rt0 = Math.min(rA, y);   // hid:ok o ressalto cobre a inclinação da parede atrás da flange, no máximo 2 cm (desenho)
      torno(co.m, [[rt0 + 0.008, -0.01 - rA * rA / (2 * r0)], [rt0 + 0.0015, fl - 0.001], [rt0, fl]], q.n + 6, { c: [c * r0, y, s * r0], eixo: [c, 0, s] });
      adaptadorCaixa(cn, cnA, { c: [c * (r0 + fl), y, s * (r0 + fl)], eixo: [c, 0, s], dn: dn, ate: r1 - r0 - fl, esp: fl + 0.012, piso: y }, q);
    }
    /* raio da parede do corpo na cota y (o perfil desenhado): o furo da saída fica na base cônica, mais estreita que o meio do corpo */
    function paredeEm(y) {
      if (!pfC) return cil ? R * 0.96 : R;
      for (var i = 1; i < pfC.length; i++) if (pfC[i][1] >= y && pfC[i][1] > pfC[i - 1][1]) return pfC[i - 1][0] + (pfC[i][0] - pfC[i - 1][0]) * Math.max(0, y - pfC[i - 1][1]) / (pfC[i][1] - pfC[i - 1][1]);
      return R;
    }
    var lgs = tipo === 0 && P.lg > 0;   /* com as ligações modeladas, o adaptador é do DN da ligação — antes ficava DN 25 com o registro de 50 na frente */
    var dS = P.aS > 0 ? P.aS : (lgs && P.dS > 0 ? P.dS : (lgs ? 32 : 25)), dE = P.aE > 0 ? P.aE : (lgs && P.dE > 0 ? P.dE : 25);   // hid:ok DN 25 (3/4") = o padrão da entrada e da saída sem o Traçar
    /* ⚠ o tubo do modelo começa no CONECTOR da família (caixa d'água: R + 0,19 = a ponta do toco com registro; demais: R + 0,026). Sem as ligações
       modeladas o adaptador parava em R + 0,03 e sobrava um VÃO de 16 cm entre a caixa e o barrilete */
    var rSc = tipo === 0 && !lgs ? R + 0.192 : R + 0.03, yS = P.yS > 0 ? P.yS : 0.03;   // hid:ok 0,03 = a cota do conector "saida" (js/hidfamilias.js) sem o Traçar; P.yS = a que ele grava
    adapt(dS, 0, yS, rS, rSc);
    adapt(dE, Math.PI, B * 0.86, rE, rE + 0.06);
    if (P.a2 > 0) adapt(P.a2, P.g2 || 0, yS, rS, rSc);   // hid:ok a 2ª saída na cota da 1ª
    /* ⚠ com as LIGAÇÕES MODELADAS (P.lg) o extravasor e a limpeza saem do bloco abaixo (adaptador + tubo + registro), não daqui — senão o adaptador sairia em dobro */
    if (!(tipo === 0 && P.lg > 0)) {
      if (P.aX > 0 && P.yX > 0) adapt(P.aX, P.gX || 0, P.yX, R * 0.96, Rext + P.aX / 2000);
      if (P.aL > 0 && P.yL > 0) adapt(P.aL, P.gL || 0, P.yL, cil ? R * 0.96 : Rb, Rext + P.aL / 2000);
    }
    partes.push(cn, cnA);
    /* LIGAÇÕES DA CAIXA (14/11/2026, pedido do Rogério com a foto da caixa azul Fortlev de cobertura): a caixa já sai com as quatro bocas
       modeladas — ENTRADA com a torneira de boia por dentro, SAÍDA com o toco e o registro de gaveta, EXTRAVASOR com o tubo descendo por
       fora e LIMPEZA com registro ligada ao MESMO tubo descendente ("extravasor e limpeza" da referência). Só na caixa de polietileno (tipo 0)
       e só quando a família pede (P.lg: Com_ligacoes = sim e SEM o Traçar ter gravado Ad_*; com o Traçar os tubos, o registro e a boia
       reais são os do barrilete, e desenhar de novo duplicaria tudo). Cada parte tem id "lig-…" (o teste de famílias reais conta por esse id).
       DN: P.dE/dS/dX/dL (DN_entrada/saída/extravasor/limpeza; 0 = o padrão 25/32/32/32). Ângulos em planta: entrada −X, saída +X, extravasor
       e limpeza +Z (o mesmo azimute do conector do extravasor) — fixos de propósito: o Ang_* da família é do Traçar. */
    if (tipo === 0 && P.lg > 0) {
      var dE2 = P.dE > 0 ? P.dE : 25, dS2 = P.dS > 0 ? P.dS : 32, dX2 = P.dX > 0 ? P.dX : 32, dL2 = P.dL > 0 ? P.dL : 32;   // hid:ok DN padrão de cada boca (25 entrada, 32 saída/extravasor/limpeza)
      var rg = {}, cr = function (a) { return Math.cos(a); }, sr = function (a) { return -Math.sin(a); };   /* a mesma convenção do adapt(): ang → (cos, −sen) em (X, Z) */
      var pL = function (ang, r, y) { return [cr(ang) * r, y, sr(ang) * r]; };
      var rt = function (dn) { return dn / 2000; };   // hid:ok no soldável o DN já é o Ø externo (antes somava 2 mm e o toco saía mais grosso que a bolsa)
      /* registro de gaveta bruto = o MESMO desenho do tubo/peça avulsa (HidGeo.registro, variante bruto): uma fonte só. Os pedaços saem por papel
         (latão, volante…) e ficam em partes "lig-…-reg" para o material de cada um ir certo. ⚠ não desenhar à mão: o Rogério já recusou o registro "amador" */
      var Gg = global.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (e) { return null; } })() : null);
      Gg = global.HidGeo || Gg;
      /* esf = 1 → REGISTRO DE ESFERA soldável (RE) em vez do de gaveta: o conjunto de reservatórios com motobomba (geoCasaReservatorios) pede RE na saída
         de cada caixa (barrilete de sucção); o padrão da caixa avulsa segue o de gaveta bruto (P.rs = 0) */
      var reg = function (id, nome, dn, ang, r0, y, Lr, esf) {
        if (!Gg || !Gg.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
        var rc = r0 + Lr / 2, o = Gg.registro({ centro: [cr(ang) * rc, y, sr(ang) * rc], dir: [cr(ang), 0, sr(ang)], comprimento: Lr, dn: dn, material: "pvc_soldavel", variante: esf ? "soldavel" : "bruto", acessorio: esf ? "registro_esfera" : "registro_gaveta", varMaterial: esf ? "pvc_soldavel" : "latao" },
          { lod: q.N > 20 ? "perto" : "longe", frente: [0, 1, 0] });
        (o.partes || []).forEach(function (p) {
          var k = id + "-" + p.papel, pt = rg[k] || (rg[k] = parte(k, nome + " (" + p.papel + ")", REG_MAT[p.papel] || LATAO, true)), b0 = pt.m.v.length / 3, i;
          for (i = 0; i < p.malha.pos.length; i++) pt.m.v.push(p.malha.pos[i]);
          for (i = 0; i < p.malha.idx.length; i++) pt.m.f.push(p.malha.idx[i] + b0);
        });
      };
      var Lr = 0.07;   // hid:ok comprimento face a face do registro de gaveta bruto (a ficha Deca dá por DN; este é o de reserva do desenho)
      /* ENTRADA — a torneira de boia por dentro: corpo horizontal saindo da parede para o centro, haste que desce e a boia esférica (a que
         flutua e fecha a água). A boia fica DENTRO da caixa (como na foto): o alcance cabe no raio da caixa (min com 0,35·R). */
      var pb = parte("lig-boia", "Torneira de boia (corpo e balão)", BRANCO, true), ph = parte("lig-boia-haste", "Torneira de boia (haste)", LATAO, true);
      var aE = Math.PI, yE = B * 0.86, lin = Math.min(0.26, R * 0.45), kE = cotasAdaptador(dE2), fE = kE.B * kE.B / 8e6 / rE + 0.02, rBo = rE - fE - kE.A / 1000 * 0.6;   // hid:ok alcance interno máx. 26 cm; o bico entra na ponta roscada do adaptador
      torneiraBoia(pb, ph, pb, { c: pL(aE, rBo, yE), eixo: [-cr(aE), 0, -sr(aE)], dn: dE2, alc: lin }, q);
      /* SAÍDA — do adaptador (já desenhado acima) sai o toco de tubo e, logo depois, o registro de gaveta; depois mais um toco (onde o tubo do barrilete pega) */
      var ps = parte("lig-saida", "Saída: toco de tubo (consumo)", MARROM, true), aS2 = 0, r0S = R + 0.03, ySa = yS;   // hid:ok o adaptador da saída termina em R + 3 cm, na cota do conector
      tubo(ps.m, [pL(aS2, r0S - 0.005, ySa), pL(aS2, r0S + 0.04, ySa)], rt(dS2), q.n, { rc: 0 });   // hid:ok toco antes do registro (4 cm)
      reg("lig-saida-reg", P.rs > 0 ? "Saída: registro de esfera (RE)" : "Saída: registro de gaveta", dS2, aS2, r0S + 0.04, ySa, Lr, P.rs > 0);
      tubo(ps.m, [pL(aS2, r0S + 0.04 + Lr, ySa), pL(aS2, r0S + 0.04 + Lr + 0.05, ySa)], rt(dS2), q.n, { rc: 0 });   // hid:ok toco depois do registro (5 cm)
      /* EXTRAVASOR + LIMPEZA — o mesmo azimute (+Z): o extravasor perto do topo, a limpeza baixa; os dois horizontais encontram UM tubo
         descendente por fora, a rV do eixo. A limpeza leva registro; o extravasor não (nunca fecha o ladrão). ⚠ a junção é na mesma linha vertical */
      var aV = -Math.PI / 2, yX = B * 0.93, yL = 0.07, rV = Rext + 0.04 + Lr + 0.05 + rt(dL2), px = parte("lig-extravasor", "Extravasor e limpeza (tubo descendente)", MARROM, true);   // hid:ok o extravasor a 93 % do corpo (o conector); limpeza 7 cm acima da base; tubo descendente depois do registro da limpeza
      adapt(dX2, aV, yX, R * 0.96, Rext);
      adapt(dL2, aV, yL, Rb, Rext);
      tubo(px.m, [pL(aV, Rext - 0.005, yX), pL(aV, rV, yX), pL(aV, rV, 0.02)], rt(dX2), q.n, { rc: 0.03 });   // hid:ok extravasor sai pela parede, vai ao tubo descendente e desce até 2 cm do piso; raio da curva 3 cm
      tubo(px.m, [pL(aV, Rext - 0.005, yL), pL(aV, Rext + 0.04, yL)], rt(dL2), q.n, { rc: 0 });   // hid:ok toco da limpeza antes do registro (4 cm)
      reg("lig-limpeza-reg", "Limpeza: registro de gaveta", dL2, aV, Rext + 0.04, yL, Lr);
      tubo(px.m, [pL(aV, Rext + 0.04 + Lr, yL), pL(aV, rV, yL)], rt(dL2), q.n, { rc: 0 });   /* da saída do registro até o tubo descendente */
      partes.push(pb, ph, ps, px);
      Object.keys(rg).forEach(function (k) { partes.push(rg[k]); });
    }
    return partes;
  }

  /* ---------- motobomba centrífuga monobloco — Dancor CAM-W4C ½ cv (catálogo Dancor, pág. 1) ----------
     A 211 (carcaça + motor), B 55 (bocal de sucção à frente da carcaça), C 76 (eixo), D 170 (topo do recalque),
     E 137 (largura da carcaça), F 156 (pé), G 173,5 (topo da caixa de ligação), J 40 (recalque atrás da face).
     O EIXO segue a fórmula do conector de sucção (0,03 + Largura/2), que é da frente de traçado: com a Largura
     da ficha (156) ele fica 32 mm acima do C da ficha — anotado no doc. */
  function geoBomba(P, q) {
    /* LOTE 3-5 (13/11/2026): P.yc = eixo da sucção (letra C da ficha Dancor) e P.xr = face da sucção → eixo do recalque (B + J); 0 = proporção antiga */
    var C = P.C, W = P.W, H = P.H, x0 = -C / 2, yc = P.yc > 0 ? P.yc : 0.03 + W / 2, partes = [], N = q.N, k = C / 0.266;
    /* LOTE 3-5: tipo da ficha Dancor (P.yc > 0) nas cores da foto do catálogo — motor e pé pretos, carcaça em liga de alumínio-silício (p.160) */
    var dancor = P.yc > 0, cMot = dancor ? "metal preto" : AZUL, cVol = dancor ? "alumínio fundido" : FERRO;
    var ba = parte("base", "Pé", cMot), vo = parte("voluta", "Carcaça em voluta e bocais", cVol), mo = parte("motor", "Motor", cMot), vt = parte("ventilador", "Tampa traseira", PRETO);
    var xf = x0 + 0.055 * k, ec = 0.06 * k, xm0 = xf + ec, xm1 = C / 2, rv = Math.min(W * 0.44, yc - 0.004), rm = Math.min(W * 0.4, yc - 0.006), xp = (xm0 + xm1) / 2;
    var xr = P.xr > 0 ? x0 + P.xr : xf + ec * 0.45;   /* eixo do recalque (o conector da família usa a mesma conta) */
    /* pé central em chapa (base F × 100, alma até o motor) */
    caixaR(ba.m, { x0: xp - 0.05 * k, x1: xp + 0.05 * k, y0: 0, y1: 0.008, z0: -W / 2, z1: W / 2, r: 0.002, rad: 0.01 }, q);
    loft(ba.m, [anelRR(0.008, xp, 0, 0.04 * k, W * 0.36, 0.008, 2), anelRR(yc - rm * 0.8, xp, 0, 0.03 * k, W * 0.2, 0.008, 2)]);
    /* carcaça: disco com a voluta em caracol, 4 parafusos e o bocal de sucção no eixo */
    torno(vo.m, [[rv * 0.4, 0], [rv * 0.92, 0.004], [rv, 0.012], [rv, ec - 0.012], [rv * 0.92, ec - 0.004], [rv * 0.5, ec]], N, { c: [xf, yc, 0], eixo: [1, 0, 0] });
    var esp = [], ns = q.N > 20 ? 18 : 9, kk;
    for (kk = 0; kk <= ns; kk++) { var f = kk / ns, ph = Math.PI * 0.5 + f * Math.PI * 1.55, r = rv * (0.72 + 0.2 * f); esp.push([xf + ec * 0.45, yc + r * Math.cos(ph), r * Math.sin(ph)]); }   /* voluta no plano da carcaça */
    var ult = esp[esp.length - 1];
    esp.push([xf + ec * 0.45, ult[1] + 0.012, ult[2] * 0.4], [xr, H - 0.05, 0]);
    tubo(vo.m, esp, rv * 0.2, Math.max(8, q.n - 2), { rc: 0, arco: q.arco, raio: function (i, n) { return rv * (0.1 + 0.14 * Math.min(1, i / (n * 0.8))); } });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (sg) { torno(vo.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [xf, yc + sg[0] * rv * 0.72, sg[1] * rv * 0.72], eixo: [-1, 0, 0] }); });
    /* recalque: pescoço cônico até o topo (conector) e bocal de sucção na frente, no eixo (conector) */
    torno(vo.m, [[0.016, 0], [0.017, 0.02], [0.022, 0.034], [0.022, 0.05]], q.n + 4, { c: [xr, H - 0.05, 0], eixo: [0, 1, 0] });
    torno(vo.m, [[0.019, 0], [0.019, xf - x0 - 0.012], [0.023, xf - x0 - 0.01], [0.023, xf - x0]], q.n + 4, { c: [xf, yc, 0], eixo: [-1, 0, 0] });
    /* motor: cilindro liso com aberturas de ventilação, 4 tirantes e a caixa de ligação em cima */
    torno(mo.m, [[rm * 0.9, 0], [rm, 0.006], [rm, xm1 - xm0 - 0.03], [rm * 0.96, xm1 - xm0 - 0.012]], N, { c: [xm0, yc, 0], eixo: [1, 0, 0] });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (sg) { tubo(mo.m, [[xm0, yc + sg[0] * rm * 0.78, sg[1] * rm * 0.78], [xm1 - 0.004, yc + sg[0] * rm * 0.78, sg[1] * rm * 0.78]], 0.0035, 6, { rc: 0 }); });
    caixaR(mo.m, { x0: xm0 + (xm1 - xm0) * 0.2, x1: xm0 + (xm1 - xm0) * 0.72, y0: yc + rm * 0.7, y1: yc + rm + 0.03 * k, z0: -rm * 0.45, z1: rm * 0.45, r: 0.006, rad: 0.01 }, q);
    torno(vt.m, [[rm * 0.96, 0], [rm * 0.96, 0.014], [rm * 0.7, 0.02], [0, 0.021]], N, { c: [xm1 - 0.02, yc, 0], eixo: [1, 0, 0] });
    [0.25, 0.75].forEach(function (t) { caixaR(vt.m, { x0: xm0 + (xm1 - xm0) * t - 0.02, x1: xm0 + (xm1 - xm0) * t + 0.02, y0: yc - rm * 0.5, y1: yc - rm * 0.3, z0: rm * 0.96, z1: rm * 1.01, r: 0.002, rad: 0.004 }, { k: 1, kv: 1 }); });
    partes.push(ba, vo, mo, vt);
    /* FAMÍLIAS R2: a marca DANCOR na lateral da caixa de ligação (foto do catálogo p.160), só no tipo da ficha */
    if (dancor) partes.push(decal("logo", "DANCOR", "#F2F2F2", [xm0 + (xm1 - xm0) * 0.46, yc + rm * 0.7 + (rm * 0.3 + 0.03 * k) * 0.55, rm * 0.45], [0, 0, 1], [1, 0, 0], (xm1 - xm0) * 0.4, 0.012));
    return partes;
  }

  /* ---------- LOTE 3-5 (13/11/2026): DUCHA ELÉTRICA pelo desenho cotado da ficha Zagonel ----------
     Origem = o PONTO DE ÁGUA (rosca de 1/2"); a parede em Z = 0, a ducha sai para +Z; Y para cima.
     P.mod = 1 → MOMENT Eletrônica (ficha técnica Zagonel Rev.03 Mar/2026, "Dimensões do produto", p.8 do PDF): 182 (largura) × 350 (da parede
       à frente) × 126 (do topo do espalhador ao fundo da câmara); 360 até a ponta do puxador; espalhador Ø150 (características técnicas, p.3);
       a entrada é a rosca vertical no topo, junto da parede.
     P.mod = 2 → DUCALI Eletrônica (ficha Zagonel Rev.02 Jun/2024, p.8): 476 (da parede à frente) × 265 (largura) × 458 (altura total);
       237 do topo ao fundo do corpo; espalhador 210 × 130 (p.3); entrada horizontal atrás, no alto do corpo.
     P.L, P.P, P.H = largura, profundidade e altura total (cotas da ficha); detalhe sem cota (raio de canto, espessura da placa, braço) é
     proporção do desenho. */
  function geoDuchaZagonel(P, q) {
    var W = P.W, Pp = P.P, H = P.H, mod = P.mod > 2.5 ? 3 : P.mod > 1.5 ? 2 : 1, partes = [], N = q.N;   /* a mesma régua do conector (1 Moment, 2 Ducali, 3 Acqua Duo) */
    var co = parte("corpo", "Corpo da ducha", BRANCO), es = parte("espalhador", "Espalhador", CLARO), ac = parte("ligacoes", "Rosca, cordão e puxador", LATAO, true), pu = parte("puxador", "Cordão e puxador", BRANCO, true);
    if (mod === 3) {
      /* FAMÍLIAS R2: LORENZETTI ACQUA DUO (foto do produto, img 11: corpo do aquecedor preto na parede, braço cromado e espalhador QUADRADO
         cromado com a face preta). A × L × P = 228 × 210 × 520 (dimensões de varejo — fonte secundária, ver a família); o corpo, o braço e a
         espessura do espalhador são proporção da foto. Entrada atrás do corpo, no alto (como a Ducali). */
      var yA = 0.02, Lc = Math.max(0.07, W * 0.42), hB = H * 0.92, eE = 0.022, aE = Math.min(W, Pp * 0.42);
      var pr = parte("corpo-preto", "Corpo do aquecedor", PRETO), cr = parte("cromado", "Braço e espalhador", CROMO);
      caixaR(pr.m, { x0: -Lc / 2, x1: Lc / 2, y0: yA - hB, y1: yA, z0: 0.004, z1: 0.075, r: 0.012, rad: 0.02 }, q);   /* corpo na parede */
      caixaR(es.m, { x0: -Lc * 0.32, x1: Lc * 0.32, y0: yA - hB * 0.55, y1: yA - hB * 0.4, z0: 0.075, z1: 0.078, r: 0.001, rad: 0.006 }, { k: 1, kv: 1 });   /* seletor */
      caixaR(cr.m, { x0: -0.022, x1: 0.022, y0: yA - 0.012, y1: yA + 0.002, z0: 0.06, z1: Pp - aE + 0.01, r: 0.004, rad: 0.008 }, q);   /* braço cromado */
      caixaR(cr.m, { x0: -W / 2, x1: W / 2, y0: yA - eE, y1: yA - 0.004, z0: Pp - aE, z1: Pp, r: 0.004, rad: 0.012 }, q);   /* espalhador quadrado */
      caixaR(pr.m, { x0: -W / 2 + 0.008, x1: W / 2 - 0.008, y0: yA - eE - 0.002, y1: yA - eE + 0.002, z0: Pp - aE + 0.008, z1: Pp - 0.008, r: 0.001, rad: 0.008 }, q);   /* face preta */
      var bA = parte("bicos", "Bicos do espalhador", ESCURO), nA = q.N > 20 ? 9 : 4, ia, ja;
      for (ia = 0; ia < nA; ia++) for (ja = 0; ja < nA; ja++) torno(bA.m, [[0.0025, 0], [0.002, 0.003], [0, 0.0034]], q.N > 20 ? 6 : 4, { c: [-W / 2 + 0.025 + (W - 0.05) * ia / (nA - 1), yA - eE - 0.002, Pp - aE + 0.025 + (aE - 0.05) * ja / (nA - 1)], eixo: [0, -1, 0] });
      torno(ac.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], q.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });
      torno(pu.m, [[0, 0], [0.01, 0.003], [0.01, 0.012], [0.007, 0.015], [0, 0.016]], 16, { c: [0, yA - hB * 0.47, 0.078], eixo: [0, 0, 1] });   /* botão do seletor (sem cordão: a Acqua Duo é eletrônica) */
      partes.push(pr, cr, bA, decal("logo", "LORENZETTI", "#E8E8E8", [0, yA - hB * 0.25, 0.075], [0, 0, 1], [1, 0, 0], Lc * 0.8, 0.012));
    } else if (mod === 2) {
      /* o espalhador 210 × 130 acompanha a largura e a profundidade do tipo (proporção da ficha: 210/265 e 130/476) */
      var hc = num(P.Hc, 0.237), ex = num(P.Ex, 0.21 * W / 0.265), ez = num(P.Ez, 0.13 * Pp / 0.476), yT = 0.022, tp = 0.016;
      /* placa de cima (476): afina para a frente como no desenho lateral (16 → 13 → 9 mm, face de cima reta) com a borda arredondada */
      [[0.004, Pp * 0.45, tp], [Pp * 0.45, Pp * 0.75, tp * 0.8], [Pp * 0.75, Pp, tp * 0.56]].forEach(function (g) { caixaR(co.m, { x0: -W / 2, x1: W / 2, y0: yT - g[2], y1: yT, z0: g[0], z1: g[1], r: 0.003, rad: 0.008 }, q); });
      caixaR(co.m, { x0: -W / 2, x1: W / 2, y0: yT - hc, y1: yT - tp + 0.002, z0: 0.004, z1: 0.04, r: 0.008, rad: 0.012 }, q);   /* corpo do aquecedor na parede (237 × 265, ~36 de espessura no desenho) */
      /* espalhador 210 × 130 sob a frente da placa, com a grade de bicos (76 furos Ø1, p.3) */
      var zE0 = Pp - 0.02 - ez, zE1 = Pp - 0.02, yE = yT - tp * 0.56 - 0.004;
      caixaR(es.m, { x0: -ex / 2, x1: ex / 2, y0: yE, y1: yT - tp * 0.56 + 0.001, z0: zE0, z1: zE1, r: 0.002, rad: 0.012 }, q);
      var bi = parte("bicos", "Bicos do espalhador", ESCURO), nx = q.N > 20 ? 11 : 5, nz = q.N > 20 ? 7 : 3, ib, jb;
      for (ib = 0; ib < nx; ib++) for (jb = 0; jb < nz; jb++) {
        var xb = -ex / 2 + 0.012 + (ex - 0.024) * ib / (nx - 1), zb = zE0 + 0.012 + (ez - 0.024) * jb / (nz - 1);
        torno(bi.m, [[0.0028, 0], [0.0022, 0.004], [0, 0.0045]], q.N > 20 ? 8 : 5, { c: [xb, yE + 0.0005, zb], eixo: [0, -1, 0] });
      }
      partes.push(bi);
      /* faixa da cascata na frente do corpo, logo abaixo da placa (vista frontal: a fileira de 11 bicos) */
      caixaR(es.m, { x0: -W / 2 + 0.012, x1: W / 2 - 0.012, y0: yT - tp - 0.018, y1: yT - tp + 0.001, z0: 0.038, z1: 0.05, r: 0.002, rad: 0.004 }, q);
      for (ib = 0; ib < 11; ib++) torno(bi.m, [[0.003, 0], [0.003, 0.005], [0, 0.0055]], 6, { c: [-W / 2 + 0.03 + (W - 0.06) * ib / 10, yT - tp - 0.009, 0.05], eixo: [0, 0, 1] });
      /* braços diagonais com o PIVÔ embaixo (a abraçadeira com parafuso do desenho) */
      [-1, 1].forEach(function (sg) {
        var xa = sg * (W / 2 - 0.012);
        tubo(co.m, [[xa, yT - hc + 0.035, 0.045], [xa, yT - tp * 0.8 - 0.002, Pp * 0.62]], 0.007, 8, { rc: 0 });
        caixaR(co.m, { x0: xa - 0.008, x1: xa + 0.008, y0: yT - hc + 0.012, y1: yT - hc + 0.06, z0: 0.035, z1: 0.058, r: 0.003, rad: 0.004 }, q);
        torno(ac.m, [[0.0045, 0], [0.0045, 0.003], [0, 0.0035]], 8, { c: [xa + sg * 0.008, yT - hc + 0.035, 0.047], eixo: [sg, 0, 0] });
      });
      /* painel digital (visor) e o botão redondo da vista frontal */
      caixaR(es.m, { x0: -0.045, x1: 0.045, y0: yT - hc * 0.62, y1: yT - hc * 0.5, z0: 0.04, z1: 0.043, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
      torno(es.m, [[0.007, 0], [0.007, 0.003], [0.005, 0.005], [0, 0.0052]], 12, { c: [0.06, yT - hc + 0.03, 0.04], eixo: [0, 0, 1] });
      partes.push(decal("logo", "Zagonel", "#00A651", [0, yT - hc * 0.36, 0.04], [0, 0, 1], [1, 0, 0], 0.1, 0.024));   /* FAMÍLIAS R2: a marca no corpo, acima do visor (foto do produto) */
      torno(ac.m, [[0.0105, 0], [0.0105, 0.02], [0.012, 0.022], [0.012, 0.03]], q.n, { c: [0, 0, 0.03], eixo: [0, 0, -1] });   /* rosca de 1/2" para a parede */
      tubo(pu.m, [[0, yT - hc, 0.025], [0, yT - H + 0.04, 0.025]], 0.0025, 6, { rc: 0 });
      torno(pu.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], q.n, { c: [0, yT - H, 0.025] });
    } else {
      /* espalhador e cúpula acompanham a largura do tipo (proporção da ficha: Ø150 em 182) */
      var R = W / 2, kM = W / 0.182, zc = Pp - R, hE = num(P.Hc, 0.126), rE = num(P.Re, 0.075 * kM), yTop = -0.012;
      /* cabeça (revisão 13/11 com a foto do produto, img 11): CÚPULA em cima e o ESPALHADOR Ø150 virado PARA BAIXO, com o anel de abas (182) na borda
         e os 75 furos Ø0,9 em anéis (ficha p.3); 126 = do topo da cúpula à face do espalhador */
      var yB = yTop - hE;
      torno(co.m, [[0, 0], [rE * 0.98, 0], [R * 0.97, 0.004], [R, 0.014], [R * 0.95, 0.026], [rE * 0.92, 0.036], [0.066 * kM, 0.055], [0.052 * kM, 0.085], [0.03 * kM, 0.112], [0, hE]], N, { c: [0, yB, zc] });
      torno(es.m, [[0, 0], [rE, 0], [rE, 0.0015], [0, 0.0015]], N, { c: [0, yB - 0.0015, zc] });   /* face do espalhador */
      var fu = parte("furos", "Furos do espalhador (75 × Ø0,9)", ESCURO), aneis = [[0.018 * kM, 8], [0.033 * kM, 14], [0.048 * kM, 22], [0.063 * kM, 31]];
      if (q.N > 20) aneis.forEach(function (an) { for (var kf = 0; kf < an[1]; kf++) { var tf = TAU * kf / an[1]; torno(fu.m, [[0, 0], [0.0016, 0], [0.0016, 0.0008], [0, 0.0008]], 6, { c: [Math.cos(tf) * an[0], yB - 0.0022, zc + Math.sin(tf) * an[0]] }); } });
      else aneis.forEach(function (an) { torno(fu.m, [[an[0] - 0.0015, 0], [an[0] + 0.0015, 0], [an[0] + 0.0015, 0.0008], [an[0] - 0.0015, 0.0008]], N, { c: [0, yB - 0.0022, zc] }); });   /* longe: os anéis de furos viram faixas */
      partes.push(fu);
      /* pescoço até a parede: o "gargalo" do desenho em planta (afina de 2R para ~0,62 × 2R junto da parede) */
      caixaR(co.m, { x0: -R * 0.62, x1: R * 0.62, y0: yTop - 0.075, y1: yTop - 0.002, z0: 0.004, z1: zc - R * 0.5, r: 0.014, rad: 0.03 }, q);
      partes.push(decal("logo", "Zagonel", "#00A651", [0, yTop - 0.002, (0.004 + zc - R * 0.5) / 2 + 0.01], [0, 1, 0], [1, 0, 0], Math.min(0.07, R * 1.1), 0.016));   /* FAMÍLIAS R2: a marca no alto do pescoço */
      torno(ac.m, [[0.0105, 0], [0.0105, 0.016], [0.012, 0.018], [0.012, 0.024]], q.n, { c: [0, -0.024, 0.03], eixo: [0, 1, 0] });   /* rosca de 1/2" para cima */
      tubo(pu.m, [[0, yTop - 0.075, 0.07], [0, yTop - H + 0.04, 0.07]], 0.0025, 6, { rc: 0 });   /* o cordão sai de baixo do pescoço */
      torno(pu.m, [[0, 0], [0.006, 0.004], [0.009, 0.03], [0.007, 0.04], [0, 0.041]], q.n, { c: [0, yTop - H, 0.07] });
    }
    partes.push(co, es, ac, pu);
    return partes;
  }

  /* ---------- FAMÍLIAS R2 (14/11/2026): TORNEIRA DE BOIA pelo desenho cotado da ficha Docol (Catálogo Geral Docol, p.253: Torneira de Boia
     Alta Vazão 1/2" 00032100). Origem = a ponta da rosca G 1/2" (o conector, entrando pela parede da caixa em −X); o eixo da entrada em Y = 0.
     Cotas da ficha (mm): 166,5 da ponta da rosca ao fim do regulador; 106 da ponta ao eixo vertical da boia; 33 do eixo ao topo da cabeça;
     250 do topo da cabeça ao fim do tubo de baixo; em planta 33 + 39 do eixo às laterais. Detalhe sem cota (porca, cabeça, degraus da boia):
     proporção do desenho. P.L = 166,5; P.H = 250; P.W = 72 (em m). ---------- */
  function geoBoia(P, q) {
    var L = P.L, H = P.H, W = P.W, k = L / 0.1665, xa = 0.106 * k, yT = 0.033 * H / 0.25, yB = yT - H, rB = W / 2 * 0.9, N = q.N, n = q.n, partes = [];
    var co = parte("corpo", "Corpo e boia", BRANCO), pr = parte("porca", "Porca de união e regulador", PRETO), rg = parte("regulador", "Regulagem de nível", AZUL);
    torno(co.m, [[0.0105, 0], [0.0105, 0.016 * k], [0.0085, 0.017 * k], [0, 0.0172 * k]], n, { c: [0, 0, 0], eixo: [1, 0, 0] });   /* rosca G 1/2" */
    torno(pr.m, [[0.0155, 0], [0.0155, 0.02 * k], [0.013, 0.022 * k], [0, 0.0222 * k]], q.N > 20 ? 18 : 8, { c: [0.018 * k, 0, 0], eixo: [1, 0, 0] });   /* porca tipo união (serrilhada) */
    torno(co.m, [[0.0095, 0], [0.0095, xa - 0.05 * k], [0, xa - 0.05 * k]], n, { c: [0.04 * k, 0, 0], eixo: [1, 0, 0] });   /* corpo horizontal */
    caixaR(co.m, { x0: xa - 0.02 * k, x1: L - 0.018 * k, y0: -0.014, y1: yT, z0: -0.015, z1: 0.015, r: 0.006, rad: 0.012 }, q);   /* cabeça (alavanca e obturador) */
    torno(rg.m, [[0.015, 0], [0.015, 0.016 * k], [0.012, 0.018 * k], [0, 0.0185 * k]], q.N > 20 ? 16 : 8, { c: [L - 0.0185 * k, -0.003, 0], eixo: [1, 0, 0] });   /* botão de regulagem (azul na foto) */
    /* a boia vertical: colar, rosca, flutuador e o tubo de baixo */
    torno(co.m, [[0, 0], [rB * 0.82, 0], [rB * 0.82, 0.018], [rB * 0.6, 0.026], [0.012, 0.03], [0, 0.03]], N, { c: [xa, -0.044, 0] });
    var sH = H / 0.25;
    torno(co.m, [[0, 0], [rB * 0.95, 0], [rB, 0.006 * sH], [rB, 0.098 * sH], [rB * 0.92, 0.104 * sH], [0, 0.104 * sH]], N, { c: [xa, -0.152 * sH, 0] });   /* flutuador */
    torno(co.m, [[0, 0], [rB * 0.68, 0], [rB * 0.68, yB * -1 - 0.152 * H / 0.25 + 0.002], [0, yB * -1 - 0.152 * H / 0.25 + 0.002]], N, { c: [xa, yB, 0] });   /* tubo de baixo */
    partes.push(co, pr, rg, decal("logo", "DOCOL", "#8A8F96", [xa, -0.1 * H / 0.25, rB + 0.0002], [0, 0, 1], [1, 0, 0], rB * 1.1, 0.011));
    return partes;
  }

  /* ---------- aquecedor a gás de passagem (origem = centro da face de baixo, na parede) ---------- */
  function geoAquecedor(P, q) {
    var W = P.W, H = P.H, Pp = P.P, partes = [], ga = parte("gabinete", "Gabinete", BRANCO), pa = parte("painel", "Painel e visor", PRETO), cn = parte("ligacoes", "Ligações e chaminé", LATAO, true);
    caixaR(ga.m, { x0: -W / 2, x1: W / 2, y0: 0, y1: H, z0: 0.004, z1: Pp, r: 0.012, rad: 0.03 }, q);
    caixaRz(pa.m, { x0: -W * 0.3, x1: W * 0.3, y0: H * 0.18, y1: H * 0.4, z0: Pp - 0.004, z1: Pp + 0.003, r: 0.002, rad: 0.012 }, q);
    torno(pa.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], q.n, { c: [W * 0.18, H * 0.29, Pp], eixo: [0, 0, 1] });
    torno(pa.m, [[0.016, 0], [0.016, 0.01], [0.012, 0.014]], q.n, { c: [-W * 0.18, H * 0.29, Pp], eixo: [0, 0, 1] });
    /* FRENTE H6: o aquecedor ELÉTRICO de passagem usa o mesmo corpo (P.ch = 0: sem a ligação de gás do meio nem a chaminé) */
    var semGas = P.ch != null && P.ch < 0.5;
    (semGas ? [W * 0.25, -W * 0.25] : [W * 0.25, 0, -W * 0.25]).forEach(function (x) { torno(cn.m, [[0.012, 0], [0.012, 0.05], [0.015, 0.052], [0.015, 0.062]], q.n, { c: [x, 0, Pp * 0.45], eixo: [0, -1, 0] }); });
    if (!semGas) torno(cn.m, [[0.034, 0], [0.034, 0.1]], q.n + 4, { c: [0, H, Pp * 0.5], eixo: [0, 1, 0] });
    partes.push(ga, pa, cn);
    return partes;
  }
  /* ---------- FRENTE H6: aquecedor de ACUMULAÇÃO (boiler) — cilindro do catálogo (Diâmetro × Altura; horizontal: × Comprimento).
     Origem = centro da face de baixo, rente à parede (o corpo sai D da parede, Z local). P.hz = 1 horizontal; P.gas = 1 a gás (chaminé
     e defletor no topo); P.vs = 1 válvula de segurança na entrada de água fria (o manual manda: entre o registro e o aquecedor), com
     altura P.vh abaixo do corpo; P.xa = posição X da entrada de água fria. Tampos abaulados e cintas: proporção de desenho. */
  /* ---------- N23 (23/10/2026): BASE DE APOIO da caixa d'água elevada — a forma (o js/hidbaseapoio.js dimensiona e escolhe as seções).
     4 pilares nos cantos; 2 vigas principais ao longo de X sobre os pilares; barrotes ao longo de Z sobre as vigas; tablado no topo;
     travessas a meia altura nas 4 faces e as diagonais em X (o contraventamento que o cálculo considera: pilar travado, K = 1).
     Origem = centro da base, no apoio; topo do tablado = H. P.met = 1: metálica (tubo quadrado, chapa xadrez); 0: madeira serrada. */
  function geoBaseCaixa(P, q) {
    var L = P.L, H = P.H, sp = P.sp, bv = P.bv, hv = P.hv, bb = P.bb, hb = P.hb, et = P.et, nb = Math.max(2, Math.round(P.nb || 0)), met = P.met > 0.5;
    var rr = met ? 0.002 : 0.0005, rad = met ? 0.004 : 0.0008;   /* quina: tubo dobrado x madeira serrada (desenho) */
    var es = parte("estrutura", met ? "Estrutura metálica (pilares, vigas, barrotes, travessas e diagonais)" : "Estrutura de madeira (pilares, vigas, barrotes, travessas e diagonais)", met ? "metal preto" : "madeira escura");
    var tb = parte("tablado", met ? "Chapa xadrez do tablado" : "Tablado de tábuas", met ? ESCURO : "madeira deck"), partes = [es, tb];
    var hP = Math.max(sp, H - et - hb - hv), a = L / 2 - sp / 2;   /* topo do pilar = fundo da viga */
    function bx(m, x0, x1, y0, y1, z0, z1) { caixaR(m, { x0: x0, x1: x1, y0: y0, y1: y1, z0: z0, z1: z1, r: rr, rad: rad }, q); }
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { bx(es.m, s[0] * a - sp / 2, s[0] * a + sp / 2, 0, hP, s[1] * a - sp / 2, s[1] * a + sp / 2); });
    [-1, 1].forEach(function (s) { bx(es.m, -L / 2, L / 2, hP, hP + hv, s * a - bv / 2, s * a + bv / 2); });
    for (var i = 0; i < nb; i++) { var x = -L / 2 + bb / 2 + (L - bb) * i / (nb - 1); bx(es.m, x - bb / 2, x + bb / 2, hP + hv, hP + hv + hb, -L / 2, L / 2); }
    bx(tb.m, -L / 2, L / 2, H - et, H, -L / 2, L / 2);
    /* travessas a meia altura (entre as faces internas dos pilares) e diagonais do pé de um pilar ao alto do outro, nas 4 faces */
    var yt = hP / 2, ht = Math.min(sp, hv) * 0.8, bt = sp * 0.6, td = sp * 0.5, y0 = Math.min(0.05, hP * 0.1), y1 = hP - Math.min(0.05, hP * 0.1);
    function diag(x0, z0, ya, x1, z1, yb) { loft(es.m, [anelRR(ya, x0, z0, td / 2, td / 2, rad, q.k), anelRR(yb, x1, z1, td / 2, td / 2, rad, q.k)]); }
    var e = a - sp / 2 - td / 2;
    [-1, 1].forEach(function (s) {
      bx(es.m, -a + sp / 2, a - sp / 2, yt - ht / 2, yt + ht / 2, s * a - bt / 2, s * a + bt / 2);
      bx(es.m, s * a - bt / 2, s * a + bt / 2, yt - ht / 2, yt + ht / 2, -a + sp / 2, a - sp / 2);
      if (hP > 4 * td) { diag(-e, s * a, y0, e, s * a, y1); diag(e, s * a, y0, -e, s * a, y1); diag(s * a, -e, y0, s * a, e, y1); diag(s * a, e, y0, s * a, -e, y1); }
    });
    return partes;
  }
  function geoBoiler(P, q) {
    var D = P.D, R = D / 2, H = P.H, Lh = P.Lh > 0 ? P.Lh : D, hz = P.hz > 0.5, partes = [], N = q.N + 8;
    var co = parte("corpo", hz ? "Corpo do boiler (horizontal)" : "Corpo do boiler", BRANCO), ci = parte("cintas", "Cintas e tampos", CLARO), cn = parte("ligacoes", "Ligações", LATAO, true);
    var zc = R + 0.004, k = Math.min(R * 0.18, 0.06);
    if (!hz) {
      torno(co.m, [[0, 0], [R * 0.7, 0.004], [R * 0.96, k * 0.55], [R, k], [R, H - k], [R * 0.96, H - k * 0.55], [R * 0.7, H - 0.004], [0, H]], N, { c: [0, 0, zc] });
      [k, H - k].forEach(function (y) { torno(ci.m, [[R * 1.005, y - 0.012], [R * 1.012, y - 0.008], [R * 1.012, y + 0.008], [R * 1.005, y + 0.012]], N, { c: [0, 0, zc], fechado: true }); });
      if (P.gas > 0.5) {
        var cm = parte("chamine", "Defletor e saída da chaminé", ESCURO);
        torno(cm.m, [[R * 0.28, 0], [R * 0.32, 0.03], [R * 0.32, 0.08], [R * 0.2, 0.1], [R * 0.17, 0.1], [R * 0.17, 0.22]], q.n + 6, { c: [0, H, zc], eixo: [0, 1, 0] });
        partes.push(cm);
      }
    } else {
      torno(co.m, [[0, -Lh / 2], [R * 0.7, -Lh / 2 + 0.004], [R * 0.96, -Lh / 2 + k * 0.55], [R, -Lh / 2 + k], [R, Lh / 2 - k], [R * 0.96, Lh / 2 - k * 0.55], [R * 0.7, Lh / 2 - 0.004], [0, Lh / 2]], N, { c: [0, R, zc], eixo: [1, 0, 0] });
      [-Lh / 2 + k, Lh / 2 - k].forEach(function (x) { torno(ci.m, [[R * 1.005, x - 0.012], [R * 1.012, x - 0.008], [R * 1.012, x + 0.008], [R * 1.005, x + 0.012]], N, { c: [0, R, zc], eixo: [1, 0, 0], fechado: true }); });
      /* suportes de parede */
      [-Lh / 2 + Lh * 0.2, Lh / 2 - Lh * 0.2].forEach(function (x) { caixaR(ci.m, { x0: x - 0.02, x1: x + 0.02, y0: R * 0.2, y1: R * 1.8, z0: 0, z1: zc * 0.35, r: 0.003, rad: 0.006 }, q); });
    }
    /* as duas ligações de água (embaixo; a gás: em cima) */
    var xa = P.xa, yL = P.gas > 0.5 && !hz ? H : 0, sg = P.gas > 0.5 && !hz ? 1 : -1;
    [xa, -xa].forEach(function (x) { torno(cn.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], q.n, { c: [x, yL, zc], eixo: [0, sg, 0] }); });
    if (P.vs > 0.5 && P.vh > 0) {
      /* válvula de segurança (latão) e a saída de alívio voltada para a frente */
      var vs = parte("valvula-seguranca", "Válvula de segurança (entrada de água fria)", LATAO, true), vh = P.vh;
      torno(vs.m, [[0.016, 0], [0.016, vh * 0.3], [0.024, vh * 0.35], [0.024, vh * 0.75], [0.016, vh * 0.8], [0.016, vh]], q.n, { c: [xa, -vh, zc], eixo: [0, 1, 0] });
      torno(vs.m, [[0.01, 0], [0.01, 0.04]], q.n, { c: [xa, -vh * 0.55, zc], eixo: [0, 0, 1] });
      partes.push(vs);
    }
    partes.unshift(co, ci); partes.push(cn);
    return partes;
  }

  /* ================================================================ CLIMATIZAÇÃO */
  function geoHiwall(P, q) {
    var L = P.L, H = P.H, Pp = P.P, partes = [], co = parte("corpo", "Corpo", BRANCO), N = q.N + 8;
    var y0 = -H / 2, z0 = -Pp / 2, base = [[z0, y0 + 0.03], [z0, H / 2 - 0.02], [z0 + 0.02, H / 2], [Pp / 2 - 0.06, H / 2], [Pp / 2 - 0.012, H / 2 - 0.03], [Pp / 2, H * 0.1],
      [Pp / 2 - 0.006, y0 + H * 0.3], [Pp / 2 - 0.035, y0 + 0.03], [Pp / 2 - 0.09, y0], [z0 + 0.03, y0 + 0.004]];
    var perf = reamostrar(chaikin(base, 3), N);
    function anel(x, k) { return perf.map(function (p) { return [x, p[1] * k, p[0] * k + (1 - k) * 0.0]; }); }
    loft(co.m, [anel(-L / 2, 0.9), anel(-L / 2 + 0.004, 0.97), anel(-L / 2 + 0.015, 1), anel(L / 2 - 0.015, 1), anel(L / 2 - 0.004, 0.97), anel(L / 2, 0.9)]);
    partes.push(co);
    /* saída de ar (fenda escura) e a aleta direcional */
    var sa = parte("saida", "Saída de ar", PRETO), al = parte("aleta", "Aleta", BRANCO);
    caixaR(sa.m, { x0: -L * 0.44, x1: L * 0.44, y0: y0 + 0.002, y1: y0 + 0.012, z0: Pp / 2 - 0.1, z1: Pp / 2 - 0.035, r: 0.003, rad: 0.01 }, q);
    var pa = reamostrar(chaikin([[Pp / 2 - 0.095, y0 + 0.004], [Pp / 2 - 0.04, y0 - 0.006], [Pp / 2 - 0.035, y0 - 0.002], [Pp / 2 - 0.09, y0 + 0.008]], 2), 16);
    loft(al.m, [-L * 0.43, -L * 0.428, L * 0.428, L * 0.43].map(function (x, i) { var k = i === 0 || i === 3 ? 0.98 : 1; return pa.map(function (p) { return [x, p[1], p[0] * k]; }); }));
    partes.push(sa, al);
    var vi = parte("visor", "Visor", PRETO);
    caixaRz(vi.m, { x0: L * 0.3, x1: L * 0.38, y0: -H * 0.02, y1: H * 0.04, z0: Pp / 2 - 0.006, z1: Pp / 2 + 0.002, r: 0.002, rad: 0.006 }, q);
    partes.push(vi);
    return partes;
  }
  function geoCondensadora(P, q) {
    var L = P.L, H = P.H, Pp = P.P, partes = [], ga = parte("gabinete", "Gabinete", BRANCO), N = q.N;
    caixaR(ga.m, { x0: -L / 2, x1: L / 2 - 0.004, y0: -H / 2 + 0.03, y1: H / 2, z0: -Pp / 2 + 0.006, z1: Pp / 2 - 0.004, r: 0.008, rad: 0.018 }, q);
    partes.push(ga);
    var xf = -L * 0.12, R = Math.min(L * 0.36, H * 0.42), zf = Pp / 2 - 0.004;
    var ab = parte("abertura", "Abertura e hélice", PRETO), gr = parte("grade", "Grade do ventilador", ESCURO);
    torno(ab.m, [[R, 0], [R, 0.004], [0, 0.004]], N, { c: [xf, 0, zf - 0.003], eixo: [0, 0, 1] });
    torno(ab.m, [[R * 0.16, 0], [R * 0.16, 0.03], [0, 0.04]], q.n, { c: [xf, 0, zf - 0.05], eixo: [0, 0, 1] });
    for (var b = 0; b < 3; b++) {
      var a = TAU * b / 3, c = Math.cos(a), s = Math.sin(a), c2 = Math.cos(a + 0.9), s2 = Math.sin(a + 0.9);
      loft(ab.m, [[[xf + c * R * 0.15, s * R * 0.15, zf - 0.04], [xf + c2 * R * 0.15, s2 * R * 0.15, zf - 0.03], [xf + c2 * R * 0.15, s2 * R * 0.15, zf - 0.026], [xf + c * R * 0.15, s * R * 0.15, zf - 0.036]],
        [[xf + c * R * 0.88, s * R * 0.88, zf - 0.042], [xf + c2 * R * 0.88, s2 * R * 0.88, zf - 0.022], [xf + c2 * R * 0.88, s2 * R * 0.88, zf - 0.018], [xf + c * R * 0.88, s * R * 0.88, zf - 0.038]]]);
    }
    var nan = q.N > 20 ? 6 : 3;
    for (var i = 1; i <= nan; i++) { var rr = R * (0.18 + 0.82 * i / nan); torno(gr.m, [[rr - 0.004, 0], [rr, 0], [rr, 0.008], [rr - 0.004, 0.008]], N, { c: [xf, 0, zf], eixo: [0, 0, 1], fechado: true }); }
    for (var k = 0; k < 4; k++) { var ak = TAU * k / 4 + 0.4; tubo(gr.m, [[xf + Math.cos(ak) * R * 0.15, Math.sin(ak) * R * 0.15, zf + 0.005], [xf + Math.cos(ak) * R, Math.sin(ak) * R, zf + 0.005]], 0.003, 5, { rc: 0 }); }
    partes.push(ab, gr);
    /* tampa das válvulas (lado direito) e as válvulas de serviço nos conectores */
    var tv = parte("tampa-valvulas", "Tampa das válvulas", CLARO), vs = parte("valvulas", "Válvulas de serviço", LATAO, true);
    caixaR(tv.m, { x0: L / 2 - 0.006, x1: L / 2, y0: -H / 2 + 0.05, y1: -H / 2 + H * 0.55, z0: -Pp * 0.2, z1: Pp * 0.3, r: 0.002, rad: 0.01 }, q);
    [0, P.Af || 0.04].forEach(function (d, i) { torno(vs.m, [[0.011, 0], [0.011, 0.03], [0.014, 0.032], [0.014, 0.045]], q.n, { c: [L / 2 - 0.045, -H / 2 + H / 4 + d, 0], eixo: [1, 0, 0] }); });
    /* grade traseira (serpentina) e pés */
    var pe0 = parte("pes", "Pés", ESCURO);
    [-1, 1].forEach(function (s) { caixaR(pe0.m, { x0: s * L * 0.35 - 0.04, x1: s * L * 0.35 + 0.04, y0: -H / 2, y1: -H / 2 + 0.032, z0: -Pp / 2, z1: Pp / 2, r: 0.004, rad: 0.008 }, q); });
    var se = parte("serpentina", "Serpentina (traseira)", CLARO);
    var nl = q.N > 20 ? 14 : 6;
    for (var j = 0; j < nl; j++) { var y = -H / 2 + 0.06 + (H - 0.1) * j / (nl - 1); caixaR(se.m, { x0: -L / 2 + 0.03, x1: L / 2 - 0.08, y0: y, y1: y + 0.006, z0: -Pp / 2, z1: -Pp / 2 + 0.008, r: 0.001, rad: 0.002 }, { k: 1, kv: 0 }); }
    partes.push(tv, vs, pe0, se);
    return partes;
  }
  function geoCassete(P, q) {
    var L = P.L, H = P.H, Pp = P.P, partes = [], y0 = -H / 2, co = parte("corpo", "Corpo (acima do forro)", CLARO), pn = parte("painel", "Painel", BRANCO);
    caixaR(co.m, { x0: -L * 0.43, x1: L * 0.43, y0: y0 + 0.03, y1: H / 2, z0: -Pp * 0.43, z1: Pp * 0.43, r: 0.006, rad: 0.02 }, q);
    caixaR(pn.m, { x0: -L / 2, x1: L / 2, y0: y0, y1: y0 + 0.034, z0: -Pp / 2, z1: Pp / 2, r: 0.012, rad: 0.03 }, q);
    partes.push(co, pn);
    var fe = parte("saidas", "Saídas de ar", PRETO), al = parte("aletas", "Aletas", BRANCO), gr = parte("grade", "Grade de retorno", CLARO), li = parte("linhas", "Grade (frestas)", ESCURO);
    var a = L / 2 - 0.07, b = Pp / 2 - 0.07, w = 0.05, cmpr = 0.62, umaVia = L > Pp * 1.6;
    var saidas = umaVia ? [[0, Pp / 2 - 0.09, L * 0.8, 0.07]] : [[0, b, cmpr * L, w], [0, -b, cmpr * L, w], [a, 0, w, cmpr * Pp], [-a, 0, w, cmpr * Pp]];
    saidas.forEach(function (s) {
      caixaR(fe.m, { x0: s[0] - s[2] / 2, x1: s[0] + s[2] / 2, y0: y0 - 0.001, y1: y0 + 0.004, z0: s[1] - s[3] / 2, z1: s[1] + s[3] / 2, r: 0, rad: 0.01 }, { k: 2, kv: 0 });
      caixaR(al.m, { x0: s[0] - s[2] * 0.47, x1: s[0] + s[2] * 0.47, y0: y0 - 0.006, y1: y0 - 0.002, z0: s[1] - s[3] * 0.47, z1: s[1] + s[3] * 0.47, r: 0.001, rad: 0.008 }, { k: 2, kv: 1 });
    });
    var g = Math.min(L, Pp) * 0.26, gx = umaVia ? L * 0.4 : g, gz = umaVia ? Pp * 0.22 : g, gc = umaVia ? -Pp * 0.12 : 0;
    caixaR(gr.m, { x0: -gx, x1: gx, y0: y0 - 0.004, y1: y0 + 0.002, z0: gc - gz, z1: gc + gz, r: 0.002, rad: 0.012 }, q);
    var nl = q.N > 20 ? 12 : 5;
    for (var i = 0; i < nl; i++) { var z = gc - gz * 0.9 + gz * 1.8 * i / (nl - 1); caixaR(li.m, { x0: -gx * 0.9, x1: gx * 0.9, y0: y0 - 0.0052, y1: y0 - 0.0038, z0: z - 0.002, z1: z + 0.002, r: 0, rad: 0.001 }, { k: 1, kv: 0 }); }
    partes.push(fe, al, gr, li);
    return partes;
  }
  function geoPisoteto(P, q) {
    var L = P.L, H = P.H, Pp = P.P, co = parte("corpo", "Corpo", BRANCO), sa = parte("saida", "Saída de ar", PRETO), al = parte("aleta", "Aleta", BRANCO);
    caixaR(co.m, { x0: -L / 2, x1: L / 2, y0: -H / 2, y1: H / 2, z0: -Pp / 2, z1: Pp / 2, r: 0.03, rad: 0.04 }, q);
    caixaRz(sa.m, { x0: -L * 0.42, x1: L * 0.42, y0: -H * 0.4, y1: -H * 0.05, z0: Pp / 2 - 0.004, z1: Pp / 2 + 0.002, r: 0.002, rad: 0.012 }, q);
    caixaRz(al.m, { x0: -L * 0.41, x1: L * 0.41, y0: -H * 0.3, y1: -H * 0.16, z0: Pp / 2, z1: Pp / 2 + 0.008, r: 0.002, rad: 0.006 }, q);
    return [co, sa, al];
  }

  /* ================= SANEAMENTO ENTERRADO E EQUIPAMENTOS (06/11/2026) =================
   * Pedido do Rogério: modelar um hidrossanitário de terceiro "só com famílias do sistema, nada de volumetria esquisita".
   * Caixas, poços e sumidouro ENTERRADOS: origem no TOPO DA TAMPA (y = 0) e o corpo desce. Reservatório retangular e
   * pressurizador: origem no centro da BASE. As cotas vêm do tipo da família (js/hidfamilias.js, bloco "SANEAMENTO
   * ENTERRADO"); os números daqui são desenho (junta entre anéis, alça, aba, chanfro, barra da grelha), nunca norma. */
  var CONC = "Concreto", BRITA = "Brita";
  /* contorno CONVEXO em planta [[x, z]…] extrudado de y0 a y1 (malha fechada) */
  function prisma(m, pl, y0, y1) { loft(m, [pl.map(function (p) { return [p[0], y0, p[1]]; }), pl.map(function (p) { return [p[0], y1, p[1]]; })]); }
  function anelCil(m, ri, re, y0, y1, N) { torno(m, [[ri, y0], [re, y0], [re, y1], [ri, y1]], N, { c: [0, 0, 0], fechado: true }); }
  function discoCil(m, r, y0, y1, N) { torno(m, [[r, y0], [r, y1]], N, { c: [0, 0, 0] }); }
  function alca(m, y, q) { caixaR(m, { x0: -0.06, x1: 0.06, y0: y, y1: y + 0.015, z0: -0.012, z1: 0.012, r: 0.004, rad: 0.006 }, q); }
  function barra(m, x0, x1, y0, y1, z0, z1) { caixaR(m, { x0: x0, x1: x1, y0: y0, y1: y1, z0: z0, z1: z1, r: 0, rad: 0 }, { k: 1, kv: 0 }); }
  /* SUMIDOURO de anéis: P = { Di (Ø interno), E (parede do anel), Hr (altura dos anéis), Ha (altura de UM anel), Hb (brita sob o
     fundo), Lb (lado do envelope de brita em planta), Tt (tampa), Pg (profundidade da grelha abaixo do topo) }. A manta geotêxtil
     que envolve a brita é fina demais para o 3D: fica no nome e no aviso da família. */
  function geoSumidouroAneis(P, q) {
    var Ri = P.Di / 2, Re = Ri + P.E, N = q.N, yT = -P.Tt, yF = yT - P.Hr, j;
    var an = parte("aneis", "Anéis de concreto", CONC), tp = parte("tampa", "Tampa", CONC), gr = parte("grelha", "Grelha metálica", FERRO), br = parte("brita", "Envelope de brita", BRITA);
    var n = Math.min(40, Math.max(1, Math.ceil(P.Hr / P.Ha - 1e-6))), h = P.Hr / n;
    for (j = 0; j < n; j++) anelCil(an.m, Ri, Re, yT - (j + 1) * h + (j + 1 < n ? 0.003 : 0), yT - j * h, N);   // junta de 3 mm entre anéis
    discoCil(tp.m, Re + 0.02, -P.Tt, 0, N); alca(tp.m, 0, q);
    var yg = -P.Pg;
    anelCil(gr.m, Ri - 0.03, Ri - 0.002, yg - 0.03, yg, N);
    for (var z = -Ri + 0.05; z < Ri - 0.04; z += 0.05) { var hx = Math.sqrt(Math.max(0, (Ri - 0.015) * (Ri - 0.015) - z * z)); if (hx > 0.02) barra(gr.m, -hx, hx, yg - 0.03, yg, z - 0.005, z + 0.005); }
    var L = P.Lb / 2, n8 = 8 * Math.ceil(N / 8), yb = yF - P.Hb;
    prisma(br.m, [[-L, -L], [L, -L], [L, L], [-L, L]], yb, yF);
    /* o envelope lateral é UM sólido (quadrado por fora, o anel por dentro) de faces planas sem vértice compartilhado: em pedaços
       separados ele saía listrado no 3D e com raios na planta (print de 06/11/2026) */
    function sq(a) { var c = Math.cos(a), s = Math.sin(a), k = L / Math.max(Math.abs(c), Math.abs(s)); return [c * k, s * k]; }
    function quad(p, nE) {
      var u = sub(p[1], p[0]), w = sub(p[2], p[0]), nn = vx(u, w);
      if (pe(nn, nE) < 0) p = [p[0], p[3], p[2], p[1]];
      var i0 = anelAdd(br.m, p); br.m.f.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3);
    }
    for (j = 0; j < n8; j++) {
      var a = TAU * j / n8, b = TAU * (j + 1) / n8, A = sq(a), B = sq(b), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cm = Math.cos((a + b) / 2), sm = Math.sin((a + b) / 2);
      var Ia = [Re * ca, Re * sa], Ib = [Re * cb, Re * sb];
      quad([[Ia[0], yT, Ia[1]], [Ib[0], yT, Ib[1]], [B[0], yT, B[1]], [A[0], yT, A[1]]], [0, 1, 0]);
      quad([[Ia[0], yF, Ia[1]], [Ib[0], yF, Ib[1]], [B[0], yF, B[1]], [A[0], yF, A[1]]], [0, -1, 0]);
      quad([[A[0], yF, A[1]], [B[0], yF, B[1]], [B[0], yT, B[1]], [A[0], yT, A[1]]], [cm, 0, sm]);
      quad([[Ia[0], yF, Ia[1]], [Ib[0], yF, Ib[1]], [Ib[0], yT, Ib[1]], [Ia[0], yT, Ia[1]]], [-cm, 0, -sm]);
    }
    return [an, tp, gr, br];
  }
  /* CÂMARA CILÍNDRICA enterrada (poço de recalque, PV, caixa de gradeamento de PRFV): P = { Di, E, H (do fundo da tampa ao fundo
     interno), Tt (tampa), Hl (laje de fundo), Dt (Ø da tampa; 0 = o externo), Db (Ø da laje de base; 0 = o externo), mat (0 concreto,
     1 PRFV) } */
  function geoCamaraCil(P, q) {
    var Ri = P.Di / 2, Re = Ri + P.E, N = q.N, prfv = P.mat > 0.5, yT = -P.Tt, yF = yT - P.H, Rb = P.Db / 2 > Re ? P.Db / 2 : Re, Rt = P.Dt / 2 > 0.05 ? P.Dt / 2 : Re;
    var co = parte("corpo", prfv ? "Corpo de PRFV" : "Parede", prfv ? AZUL : CONC), fu = parte("fundo", "Fundo", prfv ? AZUL : CONC), tp = parte("tampa", "Tampa", prfv ? AZUL : FERRO);
    anelCil(co.m, Ri, Re, yF, yT, N);
    discoCil(fu.m, Rb, yF - P.Hl, yF, N);
    discoCil(tp.m, Rt, -P.Tt, 0, N); alca(tp.m, 0, q);
    return [co, fu, tp];
  }
  /* CÂMARA RETANGULAR enterrada (caixa de inspeção, de gordura especial, de quebra de pressão, de retenção de sólidos):
     P = { Li (interno em X), Wi (interno em Z), E (parede), H (do fundo da tampa ao fundo interno), Tt (tampa), Hl (laje de fundo),
     se (1 = septo), sx (X do septo), sb / st (fundo e topo do septo abaixo do topo da tampa), gr (1 = grade), gx (X do pé da
     grade), ga (inclinação da grade, graus), eg (espaçamento entre as barras) } */
  function geoCamaraRet(P, q) {
    var hx = P.Li / 2, hz = P.Wi / 2, E = P.E, yT = -P.Tt, yF = yT - P.H;
    var pa = parte("paredes", "Paredes", CONC), fu = parte("fundo", "Laje de fundo", CONC), tp = parte("tampa", "Tampa", FERRO), out = [pa, fu, tp];
    barra(pa.m, -hx - E, -hx, yF, yT, -hz - E, hz + E); barra(pa.m, hx, hx + E, yF, yT, -hz - E, hz + E);
    barra(pa.m, -hx, hx, yF, yT, -hz - E, -hz); barra(pa.m, -hx, hx, yF, yT, hz, hz + E);
    barra(fu.m, -hx - E, hx + E, yF - P.Hl, yF, -hz - E, hz + E);
    barra(tp.m, -hx - E, hx + E, -P.Tt, 0, -hz - E, hz + E); alca(tp.m, 0, q);
    if (P.se > 0.5) { var se = parte("septo", "Septo", CONC); barra(se.m, P.sx - 0.025, P.sx + 0.025, -P.sb, -P.st, -hz, hz); out.push(se); }
    if (P.gr > 0.5) {
      var g = parte("grade", "Grade de barras", FERRO), an = P.ga * Math.PI / 180, Lg = (P.H - 0.05) / Math.max(0.2, Math.sin(an)), y0 = yF + 0.02;
      for (var z = -hz + P.eg / 2; z <= hz - P.eg / 2 + 1e-9; z += P.eg) tubo(g.m, [[P.gx, y0, z], [P.gx - Math.cos(an) * Lg, y0 + Math.sin(an) * Lg, z]], 0.006, 6, { rc: 0 });
      out.push(g);
    }
    return out;
  }
  /* RESERVATÓRIO RETANGULAR de PRFV com paredes inclinadas (Bakof Tec): P = { Lt, Wt (topo), Lb, Wb (fundo), H (altura total, com
     a tampa), Ht (tampa), Rc (raio de canto no topo) } — origem no centro da base */
  function geoReservatorioRet(P, q) {
    var k = q.k, Hc = P.H - P.Ht, co = parte("corpo", "Reservatório", AZUL), tp = parte("tampa", "Tampa", AZUL);
    function sec(y, d) { var f = Math.max(0, Math.min(1, y / Hc)), hx = (P.Lb + (P.Lt - P.Lb) * f) / 2 + (d || 0), hz = (P.Wb + (P.Wt - P.Wb) * f) / 2 + (d || 0); return anelRR(y, 0, 0, hx, hz, P.Rc * (0.6 + 0.4 * f) + (d || 0), k); }
    loft(co.m, [sec(0, -0.012), sec(0.012), sec(Hc - 0.03), sec(Hc - 0.03, 0.025), sec(Hc, 0.025)]);
    loft(tp.m, [sec(Hc, 0.03), sec(Hc + Math.min(0.012, P.Ht * 0.3), 0.03), sec(P.H, -0.04)]);
    return [co, tp];
  }
  /* PRESSURIZADOR COMPACTO (gabinete vertical): P = { L (largura, X), H (altura), Pp (profundidade, Z) } — origem no centro da base;
     as bocas de entrada e saída no alto (a ficha não cota a posição: a conferir na família) */
  function geoPressurizador(P, q) {
    var ga = parte("gabinete", "Gabinete", BRANCO), bo = parte("bocas", "Bocas de 1\"", LATAO, true), N = q.n + 4;
    caixaR(ga.m, { x0: -P.L / 2, x1: P.L / 2, y0: 0, y1: P.H, z0: -P.Pp / 2, z1: P.Pp / 2, r: 0.012, rad: 0.02 }, q);
    [-1, 1].forEach(function (s) { torno(bo.m, [[0.0167, 0], [0.0167, 0.035]], N, { c: [0, P.H, s * P.Pp / 4], eixo: [0, 1, 0] }); });
    return [ga, bo];
  }

  /* ---------- MOTOBOMBA CENTRÍFUGA MONOESTÁGIO — Schneider BC-22 R (bocais roscados), lâmina técnica BC-22 (2023), "Dimensões do produto" ----------
     (15/11/2026, pedido do Rogério: "casa de reservatórios inferiores" com a BC-22 R). Origem = centro do comprimento A no PISO, eixo da bomba ao longo do X,
     SUCÇÃO em −X (face da carcaça), motor para +X, recalque para cima do lado +Z, caixa de ligação do motor do lado −Z. Cotas da lâmina (mm → m):
       A comprimento total · D da face da sucção ao flange do motor (carcaça + intermediário) · J eixo acima da base · H largura dos pés · B e C dos pés do motor
       (B entre furos, C do flange ao primeiro pé) · F do eixo ao topo da boca de recalque · G da face da sucção ao eixo do recalque · K do eixo ao lado do recalque
       · L do eixo ao lado da caixa de ligação.
     O QUE A LÂMINA NÃO COTA fica em proporção da foto/desenho, marcada aConferir na família: raio do motor (0,92·J) e da carcaça (0,95·J), aletas, tampa do
     ventilador, ombro da voluta, e a leitura de F, G e K como distâncias ao EIXO (o desenho tem os colchetes; a leitura é nossa). */
  function geoMotobombaBC(P, q) {
    var A = P.la, D = P.ld, J = P.hj, F = P.ff, K = P.kk, Lz = P.ll, G = P.gg, Hb = P.lb, Bf = P.fb, Cf = P.fc, N = q.N, i, j;
    var xs = -A / 2, xf = xs + D, xm1 = A / 2, rm = J * 0.92, rv = J * 0.95, rbS = P.ds / 2000 + 0.014, rbR = P.dr / 2000 + 0.014;
    var xr = xs + G, zr = K - rbR * 1.25, xmc = xf + (xm1 - xf) * 0.45;
    var ba = parte("base", "Pés", PRETO), vo = parte("carcaca", "Carcaça (caracol) e bocais", AZUL), mo = parte("motor", "Motor elétrico", AZUL), vt = parte("ventilador", "Tampa do ventilador", ESCURO);
    /* pés: dois do motor (C do flange ao 1º, B entre eles) e um sob a carcaça; chapa de apoio + alma até o corpo */
    [xf + Cf, xf + Cf + Bf].forEach(function (xc) {
      caixaR(ba.m, { x0: xc - 0.025, x1: xc + 0.025, y0: 0, y1: 0.012, z0: -Hb / 2, z1: Hb / 2, r: 0.002, rad: 0.008 }, q);
      caixaR(ba.m, { x0: xc - 0.02, x1: xc + 0.02, y0: 0.012, y1: J - rm * 0.5, z0: -Hb * 0.3, z1: Hb * 0.3, r: 0.002, rad: 0.006 }, q);
    });
    caixaR(ba.m, { x0: xs + D * 0.45 - 0.03, x1: xs + D * 0.45 + 0.03, y0: 0, y1: 0.012, z0: -Hb / 2, z1: Hb / 2, r: 0.002, rad: 0.008 }, q);
    caixaR(ba.m, { x0: xs + D * 0.45 - 0.025, x1: xs + D * 0.45 + 0.025, y0: 0.012, y1: J - rv * 0.55, z0: -Hb * 0.3, z1: Hb * 0.3, r: 0.002, rad: 0.006 }, q);
    /* carcaça: disco em caracol (tampa frontal, corpo, intermediário) e o bocal de sucção axial com a rosca BSP */
    torno(vo.m, [[rv * 0.35, xs + 0.04], [rv * 0.9, xs + 0.045], [rv, xs + 0.06], [rv, xf - 0.045], [rv * 0.9, xf - 0.03], [rv * 0.55, xf - 0.022]], N, { c: [0, J, 0], eixo: [1, 0, 0] });
    torno(vo.m, [[rbS * 0.85, xs], [rbS * 1.05, xs + 0.003], [rbS * 1.05, xs + 0.05], [rv * 0.4, xs + 0.06]], N, { c: [0, J, 0], eixo: [1, 0, 0] });
    torno(vo.m, [[rv * 0.55, xf - 0.025], [rv * 0.62, xf - 0.02], [rv * 0.62, xf], [rm * 0.8, xf]], N, { c: [0, J, 0], eixo: [1, 0, 0] });   /* intermediário até o flange do motor */
    /* ombro da voluta até o lado do recalque e o bocal de recalque subindo até o topo (F acima do eixo), com a rosca BSP no alto */
    caixaR(vo.m, { x0: xs + 0.05, x1: xf - 0.04, y0: J + rv * 0.1, y1: J + rv * 0.95, z0: 0, z1: zr + rbR, r: 0.01, rad: 0.03 }, q);
    torno(vo.m, [[rbR * 1.25, J + rv * 0.7], [rbR * 1.1, J + F - 0.04], [rbR * 1.2, J + F - 0.03], [rbR * 1.2, J + F - 0.012], [rbR * 0.9, J + F]], N, { c: [xr, 0, zr], eixo: [0, 1, 0] });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (sg) { torno(vo.m, [[0.007, 0], [0.007, 0.008], [0, 0.009]], 6, { c: [xs + 0.06, J + sg[0] * rv * 0.78, sg[1] * rv * 0.78], eixo: [-1, 0, 0] }); });
    /* motor: corpo com aletas de resfriamento, tampa do ventilador com nervuras e a caixa de ligação lateral (−Z) com o prensa-cabo */
    var Lm = xm1 - 0.1 - xf, pf = [[rm * 0.8, xf], [rm, xf + 0.006], [rm, xf + 0.03]];
    for (i = 1; i <= 7; i++) { var xa = xf + 0.03 + (Lm - 0.03) * i / 8; pf.push([rm, xa - 0.008], [rm * 0.955, xa - 0.004], [rm * 0.955, xa + 0.004], [rm, xa + 0.008]); }
    pf.push([rm, xm1 - 0.1], [rm * 0.96, xm1 - 0.09]);
    torno(mo.m, pf, N, { c: [0, J, 0], eixo: [1, 0, 0] });
    torno(vt.m, [[rm * 0.96, xm1 - 0.1], [rm * 0.98, xm1 - 0.095], [rm * 0.98, xm1 - 0.02], [rm * 0.7, xm1 - 0.005], [0, xm1]], N, { c: [0, J, 0], eixo: [1, 0, 0] });
    for (j = 0; j < 8; j++) { var ag = TAU * j / 8, rr2 = rm * 0.985; tubo(vt.m, [[xm1 - 0.095, J + rr2 * Math.cos(ag), rr2 * Math.sin(ag)], [xm1 - 0.02, J + rr2 * Math.cos(ag), rr2 * Math.sin(ag)]], 0.003, 6, { rc: 0 }); }
    caixaR(mo.m, { x0: xmc - 0.04, x1: xmc + 0.04, y0: J - 0.04, y1: J + 0.045, z0: -(Lz - 0.022), z1: -rm * 0.6, r: 0.006, rad: 0.012 }, q);
    torno(mo.m, [[0.012, 0], [0.012, 0.02], [0.008, 0.022]], 8, { c: [xmc, J, -(Lz - 0.022)], eixo: [0, 0, -1] });   /* o prensa-cabo termina exatamente em L */
    return [ba, vo, mo, vt];
  }

  /* ---------- CONJUNTO DE RESERVATÓRIOS COM MOTOBOMBA ("casa de reservatórios inferiores", referência do Rogério, 15/11/2026) ----------
     Referência: dois reservatórios de 3.000 L (água potável e aproveitamento pluvial) sobre base de concreto; motobomba Schneider BC-22 R entre eles; barrilete de
     SUCÇÃO e de RECALQUE com registros de esfera (RE) e válvulas de retenção (VR); extravasor e limpeza de todas as caixas juntando num tubo até um ralo de
     coleta; entrada "vem do hidrômetro" (ALP-01) e recalque seguindo para o reservatório superior (AR-01).
     COMO É FEITO (nada é desenhado de novo): cada caixa é a MESMA geoReservatorio (caixa Fortlev com as ligações modeladas — boia, saída, extravasor e limpeza), girada
     +90° em volta de Y: a SAÍDA aponta para −Z (frente, onde corre o barrilete), a ENTRADA (boia) para +Z (trás, onde chega a alimentação) e o tubo descendente do
     extravasor/limpeza para +X. A saída de cada caixa sai com REGISTRO DE ESFERA (P.rs) e leva uma VÁLVULA DE RETENÇÃO logo depois; os registros/retenções são os do
     HidGeo.registro (a mesma fonte da peça avulsa). A motobomba é a geoMotobombaBC no vão entre as caixas, com a sucção virada para o barrilete.
     LAYOUT (m, origem = centro do vão da bomba no eixo das caixas, Y = 0 no piso da base): n caixas em fila ao longo de X, piso(n/2) à esquerda do vão e o resto à
     direita; Vão = P.vao; entre caixas = P.gt. Barrilete a z = −(RC + P.db), no eixo da bomba (y = hb + J). Recalque sobe ao lado da carcaça, com VR e RE, e termina numa
     placa "AR-01". Alimentação: o tubo da boia de cada caixa avança P.ext para trás; na 1ª caixa termina na placa "ALP-01".
     VOLUME: as cotas da caixa são as da Fortlev 3000 L (catálogo 0.202.000.5: C 2,28 · A 1,49 · B 1,21 · D 2,22 · E 1,72 m) ESCALADAS por ∛(V/3000) — um volume
     paramétrico por semelhança (aConferir: para o produto real, o tipo da caixa d'água). Limite 1 a 3 caixas. Declividade do coletor: tubo horizontal no desenho
     (a do projeto é do Traçar, NBR 10844/8160). ORÇAMENTO de triângulos: caixas (~12 mil cada, 2 registros) + bomba + ~8 registros/retenções. */
  function geoCasaReservatorios(P, q) {
    var n = Math.max(1, Math.min(3, Math.round(P.n))), s = Math.pow(P.V / 3000, 1 / 3), partes = [], i;   // V0 = 3000 L da referência
    var C = 2.28 * s, A = 1.49 * s, B = 1.21 * s, Dc = 2.22 * s, E = 1.72 * s, RC = C / 2, R = Dc / 2, hb = P.hb, J = P.hj, Lr = 0.07, LrV = 0.09;   // Fortlev 3000 L; Lr = o do registro da caixa; LrV = comprimento da retenção
    var rt = function (dn) { return dn / 2000 + 0.002; };   // raio externo do tubo = DN/2 + 2 mm
    var Gg = global.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (e) { return null; } })() : null);
    Gg = global.HidGeo || Gg;
    if (!Gg || !Gg.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
    /* cores da convenção RA (js/bimfoco.js): água fria em AZUL (barrilete e alimentação); o coletor do extravasor/limpeza em cinza escuro (pluvial/descarte) */
    var pt = {};   /* partes por id */
    function P0(id, nome, mat, ac) { return pt[id] || (pt[id] = parte(id, nome, mat, ac)); }
    function cam(id, nome, mat, pts, dn) { tubo(P0(id, nome, mat, true).m, pts, rt(dn), q.n, { rc: Math.min(0.05, rt(dn) * 3) }); }
    function reg(id, nome, ac, dn, c, dir, L, fr) {
      var vr = ac === "valvula_retencao", o = Gg.registro({ centro: c, dir: dir, comprimento: L, dn: dn, material: "pvc_soldavel", variante: vr ? "pvc" : "soldavel", acessorio: ac, varMaterial: "pvc_soldavel" },
        { lod: q.N > 20 ? "perto" : "longe", frente: fr });
      (o.partes || []).forEach(function (p) {
        var kk = id + "-" + p.papel, pp = P0(kk, nome + " (" + p.papel + ")", REG_MAT[p.papel] || PVC, true), b0 = pp.m.v.length / 3, ii;
        for (ii = 0; ii < p.malha.pos.length; ii++) pp.m.v.push(p.malha.pos[ii]);
        for (ii = 0; ii < p.malha.idx.length; ii++) pp.m.f.push(p.malha.idx[ii] + b0);
      });
    }
    /* posição das caixas (centros em X) */
    var m = Math.floor(n / 2), xc = [];
    for (i = 0; i < m; i++) xc.push(-(P.vao / 2 + RC + i * (2 * RC + P.gt)));
    for (i = 0; i < n - m; i++) xc.push(P.vao / 2 + RC + i * (2 * RC + P.gt));
    xc.sort(function (a, b) { return a - b; });
    /* 1) as caixas: a geoReservatorio (com as ligações) girada +90° e posta no lugar. rs = 1: saída com registro de esfera */
    var cx = geoReservatorio({ D: C, H: A, Hc: B, Dc: Dc, Db: E, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: P.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: P.lg > 0 ? 1 : 0, dE: P.dA, dS: P.dS, dX: P.dX, dL: P.dX, rs: 1, yS: cotaFuro(P.dS) }, q);
    xc.forEach(function (x0, idx) {
      cx.forEach(function (p) {
        var c = parte("cx" + (idx + 1) + "-" + p.id, p.nome + " (caixa " + (idx + 1) + ")", p.material, p.acessorio), v = p.m.v, ii;
        for (ii = 0; ii < v.length; ii += 3) c.m.v.push(v[ii + 2] + x0, v[ii + 1] + hb, -v[ii]);   /* (x, y, z) → (z + x0, y + hb, −x): giro de +90° em Y */
        c.m.f = p.m.f.slice(); if (p.m.uv) c.m.uv = p.m.uv.slice(); if (p.marca) c.marca = p.marca;
        partes.push(c);
      });
    });
    /* 2) base de concreto, em planta cobrindo as caixas, o barrilete, a bomba e o ralo */
    var zh = -(RC + P.db), zs = zh + P.dp, zb = zs + P.la / 2, zc = RC + 0.5, yh = hb + J, ys = hb + cotaFuro(P.dS), xf = [], rV = RC + 0.004 + 0.04 + Lr + 0.05 + rt(P.dX);   // 0,5 m: o coletor corre atrás das caixas; ys = a cota da saída da caixa; rV = o do tubo descendente da caixa
    xc.forEach(function (x0) { xf.push(x0 + rV); });
    var xR = Math.max.apply(null, xf) + 0.5, xmin = Math.min(xc[0] - RC, -0.3), xmax = xR + 0.3;
    var bs = parte("base", "Base de concreto", "Concreto");
    caixaR(bs.m, { x0: xmin - P.fo, x1: xmax, y0: 0, y1: hb, z0: zh - P.fo - 0.1, z1: zc + 0.3, r: 0.01, rad: 0.03 }, q);
    partes.push(bs);
    /* 3) barrilete de sucção: de cada caixa (RE já na saída) a retenção, a subida até o eixo da bomba e o coletor; dele, o ramal à bomba com RE */
    xc.forEach(function (x0, idx) {
      var zE = -(R + 0.19);   // a ponta do toco de saída da caixa: R + 0,03 + 0,04 + registro + 0,05 (geoReservatorio)
      cam("barr-succao", "Barrilete de sucção", AZUL, [[x0, ys, zE + 0.002], [x0, ys, zE - 0.03]], P.dS);
      reg("vr-succao-" + (idx + 1), "Retenção da sucção " + (idx + 1), "valvula_retencao", P.dS, [x0, ys, zE - 0.03 - LrV / 2], [0, 0, -1], LrV, [0, 1, 0]);
      cam("barr-succao", "Barrilete de sucção", AZUL, [[x0, ys, zE - 0.03 - LrV], [x0, ys, zh], [x0, yh, zh]], P.dS);
    });
    cam("barr-succao", "Barrilete de sucção", AZUL, [[xc[0], yh, zh], [xc[xc.length - 1], yh, zh]], P.dS);
    var zRE = zh + (P.dp - Lr) / 2;   /* RE do ramal da bomba, no meio */
    cam("barr-succao", "Barrilete de sucção", AZUL, [[0, yh, zh], [0, yh, zRE]], P.dS);
    reg("re-bomba", "Registro de esfera da sucção da bomba", "registro_esfera", P.dS, [0, yh, zRE + Lr / 2], [0, 0, 1], Lr, [0, 1, 0]);
    cam("barr-succao", "Barrilete de sucção", AZUL, [[0, yh, zRE + Lr], [0, yh, zs + 0.03]], P.dS);
    /* 4) a motobomba, girada para a sucção (−X) olhar o barrilete (−Z): (x, y, z) → (−z, y + hb, x + zb) */
    var mb = geoMotobombaBC({ la: P.la, ld: P.ld, hj: J, ff: P.ff, kk: P.kk, ll: P.ll, gg: P.gg, lb: P.lb, fb: P.fb, fc: P.fc, ds: P.bs, dr: P.br }, q);
    mb.forEach(function (p) {
      var c = parte("bomba-" + p.id, p.nome, p.material, p.acessorio), v = p.m.v, ii;
      for (ii = 0; ii < v.length; ii += 3) c.m.v.push(-v[ii + 2], v[ii + 1] + hb, v[ii] + zb);
      c.m.f = p.m.f.slice(); partes.push(c);
    });
    /* 5) recalque: sobe do bocal da bomba com VR e depois RE e termina na ponta marcada AR-01 */
    var xr = -(P.kk - (P.br / 2000 + 0.014) * 1.25), zr = zs + P.gg, yt = hb + J + P.ff, y0 = yt + 0.12, y1 = y0 + LrV + 0.1, yE = yt + P.ha;
    cam("barr-recalque", "Barrilete de recalque", AZUL, [[xr, yt - 0.01, zr], [xr, y0, zr]], P.dR);
    reg("vr-recalque", "Retenção do recalque", "valvula_retencao", P.dR, [xr, y0 + LrV / 2, zr], [0, 1, 0], LrV, [1, 0, 0]);
    cam("barr-recalque", "Barrilete de recalque", AZUL, [[xr, y0 + LrV, zr], [xr, y1, zr]], P.dR);
    reg("re-recalque", "Registro de esfera do recalque", "registro_esfera", P.dR, [xr, y1 + Lr / 2, zr], [0, 1, 0], Lr, [1, 0, 0]);
    cam("barr-recalque", "Barrilete de recalque", AZUL, [[xr, y1 + Lr, zr], [xr, yE, zr]], P.dR);
    /* ponta que segue: flange e seta + placa com a etiqueta AR-01 (a da referência do Rogério; as etiquetas são fixas no desenho) */
    var pm = P0("marca-ar01", "Ponta marcada AR-01 (segue para o reservatório superior)", BRANCO, true);
    torno(pm.m, [[rt(P.dR) + 0.012, 0], [rt(P.dR) + 0.012, 0.01], [rt(P.dR) * 1.5, 0.01], [0, 0.05]], q.n + 4, { c: [xr, yE, zr], eixo: [0, 1, 0] });
    caixaR(pm.m, { x0: xr, x1: xr + 0.11, y0: yE - 0.05, y1: yE - 0.005, z0: zr - 0.002, z1: zr + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
    partes.push(decal("etiqueta-ar01", "AR-01", "#1A1A1A", [xr + 0.055, yE - 0.0275, zr + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
    /* 6) alimentação: do adaptador da boia (atrás, +Z) o tubo avança P.ext; na 1ª caixa, a placa ALP-01 (vem do hidrômetro) */
    var yA = hb + B * 0.86, zA = R * 0.97 + 0.06;
    xc.forEach(function (x0, idx) {
      cam("alimentacao", "Alimentação (boia)", AZUL, [[x0, yA, zA - 0.005], [x0, yA, zA + P.ext]], P.dA);
      if (idx === 0) {
        var pa = P0("marca-alp01", "Entrada marcada ALP-01 (vem do hidrômetro)", BRANCO, true);
        caixaR(pa.m, { x0: x0 + 0.02, x1: x0 + 0.13, y0: yA - 0.025, y1: yA + 0.025, z0: zA + P.ext - 0.002, z1: zA + P.ext + 0.002, r: 0.001, rad: 0.004 }, { k: 1, kv: 1 });
        torno(pa.m, [[rt(P.dA) + 0.012, 0], [rt(P.dA) + 0.012, 0.01], [rt(P.dA) * 0.6, 0.01]], q.n + 4, { c: [x0, yA, zA + P.ext - 0.01], eixo: [0, 0, 1] });
        partes.push(decal("etiqueta-alp01", "ALP-01", "#1A1A1A", [x0 + 0.075, yA, zA + P.ext + 0.002], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
      }
    });
    /* 7) extravasor e limpeza de TODAS as caixas: do pé do tubo descendente (+X de cada caixa) ao coletor atrás das caixas e ao ralo de coleta */
    if (P.lg > 0) {
      var yc = hb + 0.02;
      xf.forEach(function (x1) { cam("coletor", "Coletor de extravasor e limpeza", ESCURO, [[x1, yc, 0], [x1, yc, zc]], P.dX); });
      cam("coletor", "Coletor de extravasor e limpeza", ESCURO, [[xf[0], yc, zc], [xR, yc, zc], [xR, hb + 0.005, zc]], P.dX);
    }
    var rl = geoRalo({ D: 0.15, H: Math.min(hb, 0.1), quadrado: 1 }, q);   // ralo quadrado 15 cm; embutido na base (topo rente)
    rl.forEach(function (p) {
      var c = parte("ralo-" + p.id, "Ralo de coleta (" + p.nome + ")", p.material, true), v = p.m.v, ii;
      for (ii = 0; ii < v.length; ii += 3) c.m.v.push(v[ii] + xR, v[ii + 1] + hb, v[ii + 2] + zc);
      c.m.f = p.m.f.slice(); if (p.m.uv) c.m.uv = p.m.uv.slice(); partes.push(c);
    });
    Object.keys(pt).forEach(function (kk) { partes.push(pt[kk]); });
    /* FRENTE VOLTADA PARA +Z: a convenção da família (js/familia.js: Z para fora, onde está quem olha). Todo o desenho acima foi montado com o barrilete em −Z;
       um giro de 180° em Y (x → −x, z → −z) leva o barrilete, a bomba e as etiquetas para a frente (as etiquetas giram junto: seguem legíveis de frente) e a alimentação
       e o coletor para trás. Giro próprio: a ordem das faces não muda. Os conectores da família (js/hidfamilias.js) usam as coordenadas JÁ giradas. */
    partes.forEach(function (p) { var v = p.m.v, ii; for (ii = 0; ii < v.length; ii += 3) { v[ii] = -v[ii]; v[ii + 2] = -v[ii + 2]; } });
    return partes;
  }

  /* ---------- CENTRAL DE ÁGUA QUENTE E FRIA COM BOILER (referência do Rogério, 15/11/2026) ----------
     Referência: boiler de ALTA PRESSÃO de 800 L deitado (verde/cinza, sobre pés), 2 caixas d'água de polietileno de 1.500 L sobre ESTRADO de madeira, pressurizador,
     vaso de expansão, barrilete de ÁGUA FRIA com N saídas numeradas AF-1…AF-n (cada uma com registro e etiqueta), barrilete de ÁGUA QUENTE com M saídas AQ-1…AQ-m,
     recirculação em amarelo. AF azul, AQ vermelho.
     COMO É FEITO (nada é desenhado de novo): cada caixa é a MESMA geoReservatorio da casa de reservatórios (ligações modeladas), girada para a SAÍDA olhar a FRENTE (+Z);
     o pressurizador é a MESMA geoMotobombaBC (a BC-22 de 3 cv, a lâmina da mesma geração); os registros são os do HidGeo.registro (a mesma fonte da peça avulsa).
     O boiler é próprio (horizontal, tampos abaulados, pés): cotas da ficha Komeco "Reservatório térmico 800 AP: 880 × 1950 mm" (diâmetro × comprimento, pressão 40 m.c.a.);
     outro volume = SEMELHANÇA ∛(V/800) (a Komeco não é semelhante entre volumes: aConferir); a posição dos bocais, a altura dos pés e as cores não vêm da ficha.
     LAYOUT (m): origem X = eixo da subida do recalque (início do barrilete AF); Y = piso; Z = o barrilete AF (frente = +Z). A sucção/boiler ficam em z = −Dist_barrilete;
     as caixas ficam atrás delas, à esquerda (−X), sobre o estrado. Barrilete AF a y = hAF, saídas a x = 0,15 + (i−1)·passo; barrilete AQ em z = +Espaco_barriletes, y = hAQ.
     Os conectores da família (js/hidfamilias.js) usam estas MESMAS coordenadas (sem giro). ORÇAMENTO de triângulos: 2 caixas (~12 mil cada) + bomba + ~22 registros. */
  function geoCentralAgua(P, q) {
    var nAF = cl(Math.round(P.nAF), 1, 24), nAQ = cl(Math.round(P.nAQ), 1, 16), n = cl(Math.round(P.n), 1, 3), partes = [], i;
    var sC = Math.pow(P.Vc / 3000, 1 / 3), sB = Math.pow(P.Vb / 800, 1 / 3);   // caixa: Fortlev 3000 L escalada (como na casa); boiler: Komeco 800 AP escalada
    var C = 2.28 * sC, A = 1.49 * sC, B = 1.21 * sC, Dc = 2.22 * sC, E = 1.72 * sC, RC = C / 2, R = Dc / 2;
    var Db = 0.88 * sB, Lb = 1.95 * sB, Rb = Db / 2, hs = P.hs, hb = P.he, J = P.hj, Lr = 0.07;   // Komeco 800 AP: 880 × 1950; Lr = comprimento do registro
    var rt = function (dn) { return dn / 2000 + 0.002; };   // raio externo do tubo = DN/2 + 2 mm
    var Gg = global.HidGeo || (typeof require === "function" ? (function () { try { return require("./biminstgeo.js"); } catch (e) { return null; } })() : null);
    Gg = global.HidGeo || Gg;
    if (!Gg || !Gg.registro) throw new Error("HidGeo.registro indisponível (js/biminstgeo.js)");
    var pt = {}, lodR = q.N > 20 ? "perto" : "longe";
    function P0(id, nome, mat, ac) { return pt[id] || (pt[id] = parte(id, nome, mat, ac)); }
    function cam(id, nome, mat, pts, dn) { tubo(P0(id, nome, mat, true).m, pts, rt(dn), q.n, { rc: Math.min(0.05, rt(dn) * 3) }); }
    function reg(id, nome, mat, ac, dn, c, dir, fr, matTubo) {
      var o = Gg.registro({ centro: c, dir: dir, comprimento: Lr, dn: dn, material: matTubo || "pvc_soldavel", variante: "soldavel", acessorio: ac, varMaterial: "pvc_soldavel" }, { lod: lodR, frente: fr });
      (o.partes || []).forEach(function (p) {
        var kk = id + "-" + p.papel, pp = P0(kk, nome + " (" + p.papel + ")", mat, true), b0 = pp.m.v.length / 3, ii;
        for (ii = 0; ii < p.malha.pos.length; ii++) pp.m.v.push(p.malha.pos[ii]);
        for (ii = 0; ii < p.malha.idx.length; ii++) pp.m.f.push(p.malha.idx[ii] + b0);
      });
    }
    /* ---- posições (ver o LAYOUT acima) ---- */
    var zP = -P.db, ys = hb + cotaFuro(P.dS), G = P.gg, Af = P.la, xP = Af / 2 - G;   // xP: a subida do recalque da bomba cai em x = 0
    var rbR = P.br / 2000 + 0.014, zr = P.kk - rbR * 1.25, pr = P.pr > 0.5, zRs = pr ? zP + zr : zP;
    var zcx = zP - R - 0.49, xEr = -P.dc, x0 = [];   // as caixas: a saída da 1ª (a mais perto) a z = zcx + R + 0.19 + 0,3 = zP
    for (i = 0; i < n; i++) x0.push(xEr - 0.1 - RC - i * (2 * RC + P.gt));
    var xB = P.xb, yAx = hs + Rb, xBl = xB - Lb / 2, xBr = xB + Lb / 2, xAQ0 = xB + 0.3 * Lb, xAQ1 = xAQ0 + (nAQ - 1) * P.pa, zAQ = P.eb;
    var hAF = P.haf, hAQ = P.haq, sa = P.sa, xrec = Math.max(xAQ1 + 0.2, xBr + 0.3), xAF1 = 0.15 + (nAF - 1) * P.pa;
    /* 1) caixas: a geoReservatorio girada (x, y, z) → (−z + x0, y + hb, x + zcx): a SAÍDA aponta para +Z (frente), a ENTRADA (boia) para −Z, o descendente do extravasor para −X */
    var cx = geoReservatorio({ D: C, H: A, Hc: B, Dc: Dc, Db: E, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: P.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: P.lg > 0 ? 1 : 0, dE: P.dA, dS: P.dS, dX: P.dX, dL: P.dX, rs: 1, yS: cotaFuro(P.dS) }, q);
    x0.forEach(function (xc, idx) {
      cx.forEach(function (p) {
        var c = parte("cx" + (idx + 1) + "-" + p.id, p.nome + " (caixa " + (idx + 1) + ")", p.material, p.acessorio), v = p.m.v, ii;
        for (ii = 0; ii < v.length; ii += 3) c.m.v.push(-v[ii + 2] + xc, v[ii + 1] + hb, v[ii] + zcx);
        c.m.f = p.m.f.slice(); if (p.m.uv) c.m.uv = p.m.uv.slice(); if (p.marca) c.marca = p.marca;
        partes.push(c);
      });
    });
    /* 2) ESTRADO de madeira: pés de bloco, vigas ao longo de X, tábuas ao longo de Z (cada caixa de 1.500 L cheia pesa ~1,5 t: o estrado é do desenho, o dimensionamento é do projeto) */
    var ex0 = x0[n - 1] - RC - 0.1, ex1 = xEr, ez0 = zcx - R - 0.6, ez1 = zcx + R + 0.25, es = parte("estrado", "Estrado de madeira", "Madeira"), yv = hb - 0.03, yp = yv - 0.1, kx;
    var nb = Math.max(3, Math.ceil((ex1 - ex0) / 0.9) + 1), zbs = [ez0 + 0.05, (ez0 + ez1) / 2, ez1 - 0.05], bk = { k: 1, kv: 1 };
    for (kx = 0; kx < nb; kx++) {
      var xb = ex0 + 0.05 + (ex1 - ex0 - 0.1) * kx / (nb - 1);
      zbs.forEach(function (zb) { caixaR(es.m, { x0: xb - 0.05, x1: xb + 0.05, y0: 0, y1: yp, z0: zb - 0.05, z1: zb + 0.05, r: 0, rad: 0.002 }, bk); });
    }
    zbs.forEach(function (zb) { caixaR(es.m, { x0: ex0, x1: ex1, y0: yp, y1: yv, z0: zb - 0.05, z1: zb + 0.05, r: 0, rad: 0.002 }, bk); });
    var nt = Math.floor((ex1 - ex0) / 0.16);
    for (kx = 0; kx < nt; kx++) { var xt = ex0 + 0.08 + kx * 0.16; caixaR(es.m, { x0: xt - 0.07, x1: xt + 0.07, y0: yv, y1: hb, z0: ez0, z1: ez1, r: 0, rad: 0.002 }, bk); }
    partes.push(es);
    /* 3) barrilete de sucção: da saída de cada caixa (já com registro) ao coletor, e dele à bomba (ou direto à subida, sem pressurizador) */
    x0.forEach(function (xc) { cam("barr-succao", "Barrilete de sucção", AZUL, [[xc, ys, zcx + R + 0.19 + 0.002], [xc, ys, zP]], P.dS); });
    var xdrop = xEr + 0.3;
    if (pr) cam("barr-succao", "Barrilete de sucção", AZUL, [[x0[n - 1], ys, zP], [xdrop, ys, zP], [xdrop, J, zP], [-G, J, zP]], P.dS);
    else cam("barr-succao", "Barrilete de sucção", AZUL, [[x0[n - 1], ys, zP], [0, ys, zP]], P.dS);
    /* 4) pressurizador (a motobomba BC-22 de 3 cv) e o vaso de expansão do lado do recalque */
    var yR0 = ys, yt = J + P.ff;
    if (pr) {
      var mb = geoMotobombaBC({ la: Af, ld: P.ld, hj: J, ff: P.ff, kk: P.kk, ll: P.ll, gg: G, lb: P.lb, fb: P.fb, fc: P.fc, ds: P.bs, dr: P.br }, q);
      mb.forEach(function (p) {
        var c = parte("bomba-" + p.id, "Pressurizador (" + p.nome + ")", p.material, p.acessorio), v = p.m.v, ii;
        for (ii = 0; ii < v.length; ii += 3) c.m.v.push(v[ii] + xP, v[ii + 1], v[ii + 2] + zP);
        c.m.f = p.m.f.slice(); partes.push(c);
      });
      yR0 = yt - 0.01;
      var zV = zP - 0.6, Rv = 0.15, Hv = 0.55, vv = parte("vaso", "Vaso de expansão", AZUL);
      torno(vv.m, [[0, 0.06], [Rv * 0.6, 0.06], [Rv * 0.97, 0.11], [Rv, 0.2], [Rv, Hv - 0.12], [Rv * 0.9, Hv - 0.04], [Rv * 0.4, Hv], [0, Hv]], q.N + 8, { c: [0, 0, zV] });
      [0, 1, 2].forEach(function (a) { var an = TAU * a / 3, px = Rv * 0.8 * Math.cos(an), pz = zV + Rv * 0.8 * Math.sin(an); caixaR(vv.m, { x0: px - 0.015, x1: px + 0.015, y0: 0, y1: 0.1, z0: pz - 0.015, z1: pz + 0.015, r: 0, rad: 0.002 }, bk); });
      partes.push(vv);
      cam("lig-vaso", "Ligação do vaso de expansão", AZUL, [[0, 0.8, zRs], [0, 0.8, zV], [0, Hv + 0.04, zV]], P.dV);
    }
    /* 5) boiler horizontal de alta pressão sobre pés: tampos abaulados, cintas, bocais (AF no tampo esquerdo, AQ no topo, recirculação no tampo direito) */
    var bo = parte("boiler-corpo", "Boiler de alta pressão (corpo)", "equipamento verde"), bp = parte("boiler-pes", "Boiler: pés e cintas", ESCURO), bc = parte("boiler-bocais", "Boiler: bocais", LATAO, true), kd = Math.min(Rb * 0.3, 0.14), NB = q.N + 8;
    var bocal = [[rt(P.dQ), 0], [rt(P.dQ) + 0.012, 0.01], [rt(P.dQ) + 0.012, 0.04], [rt(P.dQ), 0.05]];
    torno(bo.m, [[0, -Lb / 2], [Rb * 0.5, -Lb / 2 + 0.012], [Rb * 0.82, -Lb / 2 + kd * 0.4], [Rb * 0.96, -Lb / 2 + kd * 0.75], [Rb, -Lb / 2 + kd], [Rb, Lb / 2 - kd], [Rb * 0.96, Lb / 2 - kd * 0.75], [Rb * 0.82, Lb / 2 - kd * 0.4], [Rb * 0.5, Lb / 2 - 0.012], [0, Lb / 2]], NB, { c: [xB, yAx, zP], eixo: [1, 0, 0] });
    [-0.3, 0.3].forEach(function (f) {
      var xs2 = xB + f * Lb;
      torno(bp.m, [[Rb * 1.004, -0.03], [Rb * 1.014, -0.02], [Rb * 1.014, 0.02], [Rb * 1.004, 0.03]], NB, { c: [xs2, yAx, zP], eixo: [1, 0, 0], fechado: true });
      caixaR(bp.m, { x0: xs2 - 0.07, x1: xs2 + 0.07, y0: 0, y1: hs, z0: zP - Rb * 0.85, z1: zP + Rb * 0.85, r: 0.004, rad: 0.01 }, q);   /* pé: berço de chapa */
      caixaR(bp.m, { x0: xs2 - 0.09, x1: xs2 + 0.09, y0: 0, y1: 0.012, z0: zP - Rb * 0.95, z1: zP + Rb * 0.95, r: 0.002, rad: 0.006 }, q);   /* sapata */
    });
    torno(bc.m, bocal, q.n, { c: [xAQ0, yAx + Rb - 0.01, zP], eixo: [0, 1, 0] });   /* AQ: topo */
    torno(bc.m, bocal, q.n, { c: [xBl - 0.05, yAx, zP], eixo: [1, 0, 0] });   /* AF: tampo esquerdo */
    torno(bc.m, bocal, q.n, { c: [xBr, yAx, zP], eixo: [1, 0, 0] });   /* recirculação: tampo direito */
    partes.push(bo, bp, bc);
    partes.push(decal("etiqueta-boiler", "BOILER " + Math.round(P.Vb) + " L", "#F2F2F2", [xB, yAx, zP + Rb + 0.0003], [0, 0, 1], [1, 0, 0], 0.4, 0.08));
    /* 6) subida do recalque → barrilete AF; ramal ao boiler (com RE) e ligação do vaso saem dela */
    cam("barr-af", "Barrilete de água fria", AZUL, [[0, yR0, zRs], [0, hAF, zRs], [0, hAF, 0], [xAF1 + 0.1, hAF, 0]], P.dAF);
    var zBr = zRs === zP ? [[0, yAx, zP]] : [[0, yAx, zRs], [0, yAx, zP]], xRe = xBl - 0.45;
    cam("ramal-boiler", "Ramal de água fria ao boiler", AZUL, zBr.concat([[xRe - Lr / 2, yAx, zP]]), P.dQ);
    reg("re-boiler", "Registro de esfera do boiler", AZUL, "registro_esfera", P.dQ, [xRe, yAx, zP], [1, 0, 0], [0, 1, 0]);
    cam("ramal-boiler", "Ramal de água fria ao boiler", AZUL, [[xRe + Lr / 2, yAx, zP], [xBl - 0.05, yAx, zP]], P.dQ);
    /* 7) barrilete AQ (CPVC) e recirculação (amarelo): AQ sai do topo do boiler, sobe, vai à frente e corre ao longo de X; a recirculação volta do fim dele ao tampo direito */
    cam("barr-aq", "Barrilete de água quente", "Vermelho", [[xAQ0, yAx + Rb + 0.03, zP], [xAQ0, hAQ, zP], [xAQ0, hAQ, zAQ], [xAQ1 + 0.1, hAQ, zAQ]], P.dAQ);
    cam("recirc", "Recirculação", "Polietileno amarelo", [[xAQ1 + 0.1, hAQ, zAQ], [xrec, hAQ, zAQ], [xrec, yAx, zAQ], [xrec, yAx, zP], [xBr + 0.05, yAx, zP]], P.dQ);
    /* 8) saídas numeradas: cada uma sobe do barrilete com REGISTRO e termina numa ponta com flange e uma PLACA com o número (AF-n / AQ-m) */
    function saida(pref, j, x, hh, zz, dnS, mat, cor, matTubo) {
      var rS = rt(dnS), yr = hh + 0.12, yT = hh + sa, id = pref.toLowerCase() + "-" + j, nm = pref + "-" + j, gr = "saidas-" + pref.toLowerCase(), nmg = "Saídas de " + (pref === "AF" ? "água fria" : "água quente");
      cam(gr, nmg, mat, [[x, hh, zz], [x, yr - Lr / 2, zz]], dnS);
      reg("reg-" + id, "Registro da saída " + nm, mat, "registro_esfera", dnS, [x, yr, zz], [0, 1, 0], [1, 0, 0], matTubo);
      cam(gr, nmg, mat, [[x, yr + Lr / 2, zz], [x, yT, zz]], dnS);
      var pf = P0("pontas-" + pref.toLowerCase(), "Pontas das saídas " + pref, BRANCO, true);
      torno(pf.m, [[rS + 0.012, 0], [rS + 0.012, 0.01], [rS * 1.4, 0.01], [rS * 0.6, 0.05]], q.n + 4, { c: [x, yT - 0.02, zz], eixo: [0, 1, 0] });
      var pl = P0("placas-" + pref.toLowerCase(), "Placas de numeração " + pref, BRANCO, true), yp2 = yr + 0.17;
      caixaR(pl.m, { x0: x - 0.055, x1: x + 0.055, y0: yp2 - 0.02, y1: yp2 + 0.02, z0: zz + rS + 0.004, z1: zz + rS + 0.008, r: 0, rad: 0.002 }, bk);
      partes.push(decal("etiqueta-" + id, nm, cor, [x, yp2, zz + rS + 0.008], [0, 0, 1], [1, 0, 0], 0.1, 0.04));
    }
    for (i = 1; i <= nAF; i++) saida("AF", i, 0.15 + (i - 1) * P.pa, hAF, 0, P.dsAF, AZUL, "#0B3D91", "pvc_soldavel");
    for (i = 1; i <= nAQ; i++) saida("AQ", i, xAQ0 + (i - 1) * P.pa, hAQ, zAQ, P.dsAQ, "Vermelho", "#8B0000", "cpvc");
    /* 9) alimentação (boia) de cada caixa, atrás (−Z); extravasor/limpeza juntando num coletor ao longo de X até a ponta marcada */
    var yA = hb + B * 0.86, zA = zcx - (R * 0.97 + 0.06), rV = RC + 0.004 + 0.04 + Lr + 0.05 + rt(P.dX);
    x0.forEach(function (xc) { cam("alimentacao", "Alimentação (boia)", AZUL, [[xc, yA, zA + 0.005], [xc, yA, zA - P.ext]], P.dA); });
    if (P.lg > 0) {
      var yc = hb + 0.02, zc = zcx - R - 0.5;
      x0.forEach(function (xc) { cam("coletor", "Coletor de extravasor e limpeza", ESCURO, [[xc - rV, yc, zcx], [xc - rV, yc, zc]], P.dX); });
      cam("coletor", "Coletor de extravasor e limpeza", ESCURO, [[x0[0] - rV, yc, zc], [x0[n - 1] - rV - 0.3, yc, zc]], P.dX);
    }
    Object.keys(pt).forEach(function (kk) { partes.push(pt[kk]); });
    return partes;
  }

  /* PORCA SEXTAVADA MACIÇA (esgoto SN, curvar ajustável — 15/11/2026): sólido de seis lados com a espessura axial da porca, chanfro nas duas faces e FURO REDONDO em ampulheta
     (cintura abraçando a bola da junta, bocas largas para o tubo inclinado passar). Eixo = X, origem = centro. P: pa = apótema (entre faces / 2), pw = meia espessura axial,
     pr = raio do furo nas faces, pq = raio do furo na cintura. Vértice do sextavado em ±Y. Anéis de 24 pontos (4 por lado do sextavado): o sextavado e o círculo ligam sem sobra. */
  function geoPorcaSext(P, q) {
    var A = P.pa, W = P.pw, Rf = P.pr, Rw = P.pq, partes = [], pt = parte("porca", "Porca sextavada", ESCURO), N = q.N >= 32 ? 24 : (q.N >= 20 ? 12 : 6), cf = 0.93, cx = (1 - cf) * A / Math.cos(Math.PI / 6) * 0.58;
    function hex(x, k) { var o = [], j; for (j = 0; j < N; j++) { var t = TAU * j / N, r = k * A / Math.cos(((t * 180 / Math.PI) % 60 - 30) * Math.PI / 180); o.push([x, r * Math.cos(t), r * Math.sin(t)]); } return o; }
    function circ(x, r) { var o = [], j; for (j = 0; j < N; j++) { var t = TAU * j / N; o.push([x, r * Math.cos(t), r * Math.sin(t)]); } return o; }
    loft(pt.m, [Q(circ(-W, Rf)), Q(hex(-W, cf), true), Q(hex(-W + cx, 1), true), Q(hex(W - cx, 1), true), Q(hex(W, cf), true), Q(circ(W, Rf), true), Q(circ(0, Rw)), Q(circ(-W, Rf))], { fechado: true });
    partes.push(pt);
    return partes;
  }

  var GERADORES = {
    bacia_caixa: function (P, q) { return geoBacia(P, q, true); },
    bacia_valvula: function (P, q) { return geoBacia(P, q, false); },
    lavatorio: geoLavatorio, cuba: geoCuba, pia: geoPia, tanque: geoTanque, mictorio: geoMictorio,
    chuveiro: geoChuveiro, ducha_higienica: geoDucha, torneira: geoTorneira, misturador: geoMisturador, registro: geoRegistro,
    valvula_descarga: geoValvula, caixa_descarga_embutida: geoCaixaEmbutida, caixa_sifonada: geoCaixaSifonada, ralo: geoRalo, caixa_cil: geoCaixaCil,
    caixa_gordura: geoCaixaGordura, caixa_inspecao: geoCaixaInspecao, registro_tubo: geoRegistroTubo,
    reservatorio: geoReservatorio, bomba: geoBomba, aquecedor: geoAquecedor, boiler: geoBoiler, base_caixa: geoBaseCaixa,
    hiwall: geoHiwall, condensadora: geoCondensadora, cassete: geoCassete, pisoteto: geoPisoteto,
    sumidouro_aneis: geoSumidouroAneis, camara_cil: geoCamaraCil, camara_ret: geoCamaraRet, reservatorio_ret: geoReservatorioRet, pressurizador: geoPressurizador, ducha_zagonel: geoDuchaZagonel, boia: geoBoia,
    porca_sextavada: geoPorcaSext, motobomba_bc: geoMotobombaBC, casa_reservatorios: geoCasaReservatorios, central_agua: geoCentralAgua
  };
  /* ORÇAMENTO de triângulos do nível 0 (perto), por gerador — tools/test-hid-louca.js mede e reprova acima */
  var ORCAMENTO = {
    bacia_caixa: 4000, bacia_valvula: 3300, lavatorio: 7000, cuba: 4400, pia: 7000, tanque: 4000, mictorio: 1800,
    chuveiro: 3200, ducha_higienica: 3800, torneira: 2000, misturador: 3200,   /* 24/12/2026 (metais remodelados pelo catálogo: canopla e base com 32 lados, cruzeta de três braços, bica curva) */ registro: 7500,   /* 16/11/2026: a esfera usa a forma do acessório no tubo (porcas ranhuradas, borboleta: ~7000 triângulos no DN 60) */ valvula_descarga: 5600, caixa_descarga_embutida: 1400,   /* 15/11/2026: a base da ficha (orelhas com furo, mola espiral, porca recartilhada, sextavado, castelo) — antes 1250 com o cilindro e a placa */
    caixa_sifonada: 4200, ralo: 2200, caixa_cil: 2300, caixa_gordura: 14000, caixa_inspecao: 14000,   /* 14/11/2026: a forma Tigre das fotos (aletas, ranhuras, bolsas com anel, sifão, cesto e calha internos) — o Rogério pediu realismo; nível longe reduz */ registro_tubo: 5000, reservatorio: 20500,   /* 24/12/2026: adaptador com flange, boia e registro com volante como no catálogo — medido 20228 com as ligações (o registro remodelado pela ficha somou 2.448) e a metade depois do Traçar; é uma peça por casa */   /* 14/11/2026: a caixa d'água com as ligações modeladas — 2 registros de gaveta bruto (roscas e sextavados, ~4500 triângulos cada no nível perto), boia esférica, adaptadores e tubo descendente; medido 12100 na caixa de 1000 L (a de gordura Tigre tem 14000); nível longe reduz */ bomba: 6000, aquecedor: 1350, boiler: 2600, base_caixa: 9000,
    hiwall: 1400, condensadora: 4200, cassete: 2150, pisoteto: 1100,
    sumidouro_aneis: 3000, camara_cil: 900, camara_ret: 1500, reservatorio_ret: 400, pressurizador: 600, ducha_zagonel: 6000, boia: 2600,
    porca_sextavada: 600, motobomba_bc: 7000, casa_reservatorios: 56000, central_agua: 98000   /* 24/12/2026: as caixas com as conexões do catálogo e os registros de corpo fundido (medido 54728 e 95360; o registro sozinho 4560); o nível de longe cai a um terço */
  };
  /* chaves de cota de tamanho (têm de ser > 0); OPCIONAIS: 0 = "use a proporção do desenho de referência" */
  var POSITIVAS = ["L", "C", "Hb", "Ht", "Pc", "W", "P", "Hc", "H", "D", "E", "Rc", "Ft", "Gt", "Cx", "Cz", "Dn", "DN",
    /* divisores e passos de laço dos geradores de saneamento enterrado: 0, negativo ou NaN travavam o laço (revisão 1.2.253) */
    "Ha", "Hr", "eg", "Di", "Li", "Wi", "Lb", "Wb", "Lt", "Wt", "Pp"];
  var MINIMOS = { eg: 0.005 };   // passo mínimo entre barras da grade (m)
  var OPCIONAIS = { reservatorio: ["Hc"] };

  /* ------------------------------------------------------------- SAÍDA */
  function limpar(m) {
    var v = m.v, f = [], vol, k;
    for (k = 0; k < v.length; k++) v[k] = Math.round(v[k] * 1e6) / 1e6;
    for (k = 0; k + 2 < m.f.length; k += 3) {
      var i0 = m.f[k] * 3, i1 = m.f[k + 1] * 3, i2 = m.f[k + 2] * 3;
      var ux = v[i1] - v[i0], uy = v[i1 + 1] - v[i0 + 1], uz = v[i1 + 2] - v[i0 + 2], wx = v[i2] - v[i0], wy = v[i2 + 1] - v[i0 + 1], wz = v[i2 + 2] - v[i0 + 2];
      var cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx;
      if (cx * cx + cy * cy + cz * cz > 1e-22) f.push(m.f[k], m.f[k + 1], m.f[k + 2]);
    }
    m.f = f;
    vol = volumeFaces(m, 0);
    return vol;
  }
  /* gera as partes do aparelho. P = {chave: número}; o.nivel 0|1|2. → { ok, erros, partes:[{id,nome,material,acessorio,v,f,volume}] } */
  function gerar(nome, P, o) {
    var g = GERADORES[nome];
    if (!g) return { ok: false, erros: ["gerador de forma \"" + nome + "\" não existe"], partes: [] };
    var nv = NIVEIS[Math.max(0, Math.min(NIVEIS.length - 1, (o && o.nivel) || 0))], erros = [];
    Object.keys(P || {}).forEach(function (k) { if (k !== "cod" && (typeof P[k] !== "number" || !isFinite(P[k]))) erros.push("parâmetro " + k + " não é número"); });
    /* cota de tamanho tem de ser > 0 (a forma sairia do avesso ou sumiria calada) */
    Object.keys(P || {}).forEach(function (k) { if (POSITIVAS.indexOf(k) >= 0 && (OPCIONAIS[nome] || []).indexOf(k) < 0 && !(P[k] > 0)) erros.push("cota " + k + " ≤ 0 (" + P[k] + ")"); });
    Object.keys(MINIMOS).forEach(function (k) { if (P && typeof P[k] === "number" && P[k] < MINIMOS[k]) erros.push("cota " + k + " < " + MINIMOS[k] + " (" + P[k] + ")"); });
    if (erros.length) return { ok: false, erros: erros, partes: [] };
    var partes;
    try { partes = g(P, nv); } catch (e) { return { ok: false, erros: ["gerador \"" + nome + "\": " + e.message], partes: [] }; }
    var out = [];
    partes.forEach(function (p) {
      if (!p.m.f.length) return;
      var vol = limpar(p.m), bad = p.m.v.some(function (x) { return !isFinite(x); });
      if (bad) { erros.push("parte " + p.id + ": vértice não finito (cota fora do esperado?)"); return; }
      var o2 = { id: p.id, nome: p.nome, material: p.material, acessorio: p.acessorio, v: p.m.v, f: p.m.f, volume: vol };
      if (p.marca && p.m.uv && p.m.uv.length === p.m.v.length / 3 * 2) { o2.marca = p.marca; o2.uv = p.m.uv; }   /* FAMÍLIAS R2: a gravação do fabricante (decal) */
      out.push(o2);
    });
    return { ok: !erros.length, erros: erros, partes: out };
  }
  function existe(nome) { return !!GERADORES[nome]; }
  function nomes() { return Object.keys(GERADORES); }

  /* hid:geometria-fim */
  var HidLouca = { gerar: gerar, cotaFuro: cotaFuro, cotasAdaptador: cotasAdaptador, existe: existe, nomes: nomes, ORCAMENTO: ORCAMENTO, acabHydra: acabHydra, HYDRA: HYDRA, NIVEIS: NIVEIS.length,
    /* ferramentas expostas para teste e para outras famílias */
    _f: { loft: loft, torno: torno, tubo: tubo, caixaR: caixaR, chaikin: chaikin, anelSup: anelSup, anelRR: anelRR, Malha: Malha, volume: function (m) { return volumeFaces(m, 0); } } };
  global.HidLouca = HidLouca;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLouca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
