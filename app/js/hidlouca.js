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
  function furosLouca(partes, pontos, q, mat) {
    var f = parte("furos-louca", "Furos da louça", mat || ESCURO), seg = q.N > 20 ? 20 : 8;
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
  function assentoTampa(partes, O, I, aberta, q, eixoDobr, xDobr) {
    var as = parte("assento", "Assento", BRANCO, true), tp = parte("tampa", "Tampa", BRANCO, true), hS = 0.017, hT = 0.024;   /* vendidos à parte: fora da envolvente da louça */
    var perf = [[0.03, 0], [0, hS * 0.6], [0.05, hS], [0.95, hS], [1, hS * 0.6], [0.97, 0]];
    loft(as.m, perf.map(function (p) { return mistura(O, I, p[0], 0.002 + p[1]); }), { fechado: true });
    var y1 = 0.002 + hS + 0.0025, Ot = reduz(O, 0.985), Ip = reduz(O, 0.12), v0 = tp.m.v.length / 3;
    /* ⚠ o primeiro anel (0,42) é só de sombra: a sombra de contato mora no vértice e, sem ele, o escuro da dobradiça ia até o meio da tampa aberta, em triângulo */
    loft(tp.m, (q.N > 20 && xDobr ? [[0.42, 0], [0.012, 0], [0, 0.008], [0.05, hT * 0.85], [0.2, hT * 0.94], [0.46, hT * 0.985], [1, hT]] : [[0.012, 0], [0, 0.008], [0.05, hT * 0.85], [0.4, hT * 0.98], [1, hT]]).map(function (p) { return mistura(Ot, Ip, p[0], y1 + p[1]); }));
    if (aberta) girarX(tp.m, v0, eixoDobr[0] + y1 + 0.01, eixoDobr[1], -1.62);
    var dob = parte("dobradicas", "Dobradiças", BRANCO, true);
    [-1, 1].forEach(function (s) { torno(dob.m, [[0.009, 0], [0.009, 0.026]], q.n, { c: [s * (xDobr || 0.075) - 0.013, eixoDobr[0] + y1 + 0.006, eixoDobr[1]], eixo: [1, 0, 0] }); });
    partes.push(as, tp, dob);
  }

  /* ---------- A FORMA DO PRÓPRIO PRODUTO (28/12/2026) ----------
     O desenho cotado de cada código (js/hidloucaforma.js, em mm) dá a silhueta de lado, de frente e de cima; aqui ela vira malha, esticada para as COTAS DO
     TIPO. Sem desenho para o código, a peça segue na forma geral (geoBacia, baciaLav). ⚠ Nenhuma boca sai daqui: os pontos de água e de esgoto são os
     conectores da família; a louça só é desenhada em volta deles. */
  function LFM() { if (global.HidLoucaForma) return global.HidLoucaForma; if (typeof require === "function") { try { return require("./hidloucaforma.js"); } catch (e) {} } return null; }
  function naAltura(T, h) {
    if (h <= T[0][0]) return T[0][1];
    for (var i = 1; i < T.length; i++) if (h <= T[i][0]) return T[i][0] - T[i - 1][0] < 1e-9 ? T[i][1] : T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (h - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
    return T[T.length - 1][1];
  }
  function maior(T, c) { var m = -1e9; T.forEach(function (p) { if (p[c] > m) m = p[c]; }); return m; }
  /* meio contorno em planta [[d, x]…] do meio do fundo (x = 0) ao meio da frente (x = 0) → M + 1 pontos [z 0–1, x 0–1]. A curva passa pelos pontos lidos;
     virada de mais de ~50° é canto e fica viva. Os pontos se juntam onde o contorno curva (metade pelo comprimento, metade pelo giro) */
  function meioContorno(pts, M) {
    var n = pts.length, i, k, den = [], P = function (j) { return j < 0 ? [pts[-j][0], -pts[-j][1]] : (j >= n ? [pts[2 * n - 2 - j][0], -pts[2 * n - 2 - j][1]] : pts[j]); };
    function dir(a, b) { var x = b[0] - a[0], y = b[1] - a[1], l = Math.sqrt(x * x + y * y) || 1e-9; return [x / l, y / l, l]; }
    function tg(j, saindo) { var a = dir(P(j - 1), P(j)), b = dir(P(j), P(j + 1)); if (a[0] * b[0] + a[1] * b[1] < 0.62) return saindo ? b : a; var x = a[0] * b[2] + b[0] * a[2], y = a[1] * b[2] + b[1] * a[2], l = Math.sqrt(x * x + y * y) || 1; return [x / l, y / l]; }
    for (i = 0; i + 1 < n; i++) {
      var a = pts[i], b = pts[i + 1], L = dir(a, b)[2], ta = tg(i, true), tb = tg(i + 1, false);
      /* ⚠ trecho reto comprido ao lado de um curto (o fundo da caixa e o canto dela): a tangente vale só o tamanho do vizinho, senão o reto embarriga */
      var La = Math.min(L, 2 * dir(P(i - 1), a)[2]), Lb = Math.min(L, 2 * dir(b, P(i + 2))[2]);
      for (k = 0; k < 8; k++) { var s = k / 8, s2 = s * s, s3 = s2 * s, h0 = 2 * s3 - 3 * s2 + 1, h1 = s3 - 2 * s2 + s, h2 = 3 * s2 - 2 * s3, h3 = s3 - s2; den.push([h0 * a[0] + h1 * La * ta[0] + h2 * b[0] + h3 * Lb * tb[0], h0 * a[1] + h1 * La * ta[1] + h2 * b[1] + h3 * Lb * tb[1]]); }
    }
    den.push(pts[n - 1].slice());
    var C = 0, G = 0, d = [], g = [0], ac = [0], out = [];
    for (i = 0; i + 1 < den.length; i++) { d.push(dir(den[i], den[i + 1])); C += d[i][2]; }
    for (i = 1; i < d.length; i++) { g[i] = Math.acos(cl(d[i - 1][0] * d[i][0] + d[i - 1][1] * d[i][1], -1, 1)); G += g[i]; }
    /* acumulado com dois valores por ponto: antes e depois do giro (o canto vivo pega um ponto da malha em cima dele) */
    var lista = [[0, 0]], tot = 0;
    for (i = 0; i < d.length; i++) { if (i) { tot += g[i] / (G || 1); lista.push([tot, i]); } tot += d[i][2] / C; lista.push([tot, i + 1]); }
    var x0 = 1e9, x1 = -1e9, xm = 1e-9; den.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); xm = Math.max(xm, p[1]); });
    for (k = 0, i = 1; k <= M; k++) {
      var al = tot * k / M; while (i < lista.length - 1 && lista[i][0] < al) i++;
      var A = lista[i - 1], B = lista[i], r = B[0] - A[0] > 1e-12 ? cl((al - A[0]) / (B[0] - A[0]), 0, 1) : 0, p = den[A[1]], q2 = den[B[1]];
      out.push([(p[0] + (q2[0] - p[0]) * r - x0) / (x1 - x0), Math.max(0, p[1] + (q2[1] - p[1]) * r) / xm]);
    }
    out[0][1] = 0; out[M][1] = 0;
    return out;
  }
  /* meia superelipse: k = [expoente da frente, do fundo] */
  function meiaSuper(k, M) { var p = [], j, a, c, s, e; for (j = 0; j <= 40; j++) { a = Math.PI * j / 40; c = Math.cos(a); s = Math.sin(a); e = 2 / (c > 0 ? k[1] : k[0]); p.push([0.5 - 0.5 * sgn(c) * Math.pow(Math.abs(c), e), Math.pow(Math.max(0, s), e)]); } p[0][1] = p[40][1] = 0; return meioContorno(p, M); }
  function mistMeio(a, b, t) { return a.map(function (p, i) { return [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t]; }); }
  /* anel na altura y: meia largura w, do fundo z0 à frente z1 */
  function anelMeio(c, y, w, z0, z1) {
    var M = c.length - 1, p = [], j;
    for (j = M; j >= 0; j--) p.push([c[j][1] * w, y, z0 + (z1 - z0) * c[j][0]]);
    for (j = 1; j < M; j++) p.push([-c[j][1] * w, y, z0 + (z1 - z0) * c[j][0]]);
    return p;
  }
  /* alturas de vários perfis, sem repetir as que ficam a menos de `passo`; as vivas ficam sempre */
  function alturas(tabelas, y0, y1, passo, vivas) {
    var a = [y0, y1], o = []; vivas = vivas || [];
    tabelas.forEach(function (T) { T.forEach(function (p) { if (p[0] > y0 && p[0] < y1) a.push(p[0]); }); });
    a.sort(function (x, y) { return x - y; });
    var fixa = function (h) { return h === y0 || h === y1 || vivas.indexOf(h) >= 0; };
    a.forEach(function (h) {
      var u = o.length ? o[o.length - 1] : null;
      if (u == null) o.push(h);
      else if (h - u >= passo) o.push(h);
      else if (fixa(h) && !fixa(u)) o[o.length - 1] = h;
      else if (fixa(h) && h > u) o.push(h);
    });
    return o;
  }
  /* tubo de seção oval num plano YZ (o sifão em relevo): [[z, y, raio no plano]…]; meia = meia largura para os lados (na foto ele chega perto da largura da coluna) */
  function sifaoRelevo(m, cam, meia, n, passos) {
    var d = [], i, k, N = cam.length, an = [];
    for (i = 0; i + 1 < N; i++) for (k = 0; k < passos; k++) {
      var p0 = cam[Math.max(0, i - 1)], p1 = cam[i], p2 = cam[i + 1], p3 = cam[Math.min(N - 1, i + 2)], t = k / passos;
      d.push([0, 1, 2].map(function (c) { return 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t); }));
    }
    d.push(cam[N - 1]);
    for (i = 0; i < d.length; i++) {
      var a = d[Math.max(0, i - 1)], b = d[Math.min(d.length - 1, i + 1)], dz = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dz * dz + dy * dy) || 1, r = d[i][2], pts = [];
      for (k = 0; k < n; k++) { var g = TAU * k / n, u = Math.cos(g) * r, sn = Math.sin(g), v = sgn(sn) * Math.pow(Math.abs(sn), 0.8) * Math.max(r, meia); pts.push([v, d[i][1] + u * dz / l, d[i][0] - u * dy / l]); }
      an.push(pts);
    }
    return loft(m, an);
  }
  /* corta o contorno da borda no furo do assento (o assento começa ali) e recua `rec` em toda a volta */
  function contornoAssento(r, d0, rc, rec) {
    var x0 = 0, i, o; for (i = 1; i < r.length; i++) if (r[i - 1][0] <= d0 && r[i][0] >= d0 && r[i][0] > r[i - 1][0]) x0 = r[i - 1][1] + (r[i][1] - r[i - 1][1]) * (d0 - r[i - 1][0]) / (r[i][0] - r[i - 1][0]);
    x0 -= rec; o = [[d0, 0], [d0, x0 - rc], [d0 + rc * 0.3, x0 - rc * 0.3], [d0 + rc, x0]];
    r.forEach(function (p) { if (p[0] > d0 + rc * 1.5) o.push([p[0] - (p[1] < 1 ? rec : rec * 0.5), Math.max(0, p[1] - (p[1] < 1 ? 0 : rec))]); });
    return o;
  }
  function menor(T, c) { var m = 1e9; T.forEach(function (p) { if (p[c] < m) m = p[c]; }); return m; }
  /* o contorno do alto da borda à frente da caixa: acompanha a frente dela (reta ou abaulada) e depois a borda, 6 mm para dentro */
  function contornoAteCaixa(D) {
    var X = D.cx.r, dc = function (x) { for (var i = X.length - 1; i > 0; i--) if (X[i - 1][1] >= x && X[i][1] <= x) return X[i][0] + (X[i - 1][0] - X[i][0]) * (X[i][1] === X[i - 1][1] ? 0 : (x - X[i][1]) / (X[i - 1][1] - X[i][1])); return X[X.length - 1][0]; };
    var o = [[dc(0) + 5, 0]], r = D.r, xe = 0, de = 0, i, d;
    for (i = 1; i < r.length; i++) { d = r[i][0]; if (d > dc(Math.min(r[i][1], maior(X, 1))) + 5) { xe = r[i - 1][1] < r[i][1] ? (r[i - 1][1] + r[i][1]) / 2 : r[i][1]; de = d; break; } }
    xe = Math.max(20, xe - 6);
    [0.35, 0.7, 1].forEach(function (k) { o.push([Math.min(de, dc(Math.min(xe * k, maior(X, 1))) + 5), xe * k]); });
    r.forEach(function (p) { if (p[0] > o[o.length - 1][0] + 12) o.push([p[1] < 1 ? p[0] - 6 : p[0] - 3, Math.max(0, p[1] < 1 ? 0 : p[1] - 6)]); });
    return o;
  }
  /* perfil lido [h, v] → curva pelos pontos (o desenho foi lido com 3 mm de folga) e de volta a poucos pontos, os que a curva pede; as alturas vivas ficam em canto */
  function perfilLiso(T, vivas, folga) {
    var n = T.length, d = [], i, k;
    if (n < 3) return T;
    function v(a, b) { var x = b[0] - a[0], y = b[1] - a[1], l = Math.sqrt(x * x + y * y) || 1e-9; return [x / l, y / l, l]; }
    function tg(j, sai) {
      if (j === 0) return v(T[0], T[1]); if (j === n - 1) return v(T[n - 2], T[n - 1]);
      var a = v(T[j - 1], T[j]), b = v(T[j], T[j + 1]); if (a[0] * b[0] + a[1] * b[1] < 0.5 || (vivas || []).indexOf(T[j][0]) >= 0) return sai ? b : a;
      var x = a[0] * b[2] + b[0] * a[2], y = a[1] * b[2] + b[1] * a[2], l = Math.sqrt(x * x + y * y) || 1; return [x / l, y / l];
    }
    for (i = 0; i + 1 < n; i++) {
      var A = T[i], B = T[i + 1], L = v(A, B)[2], ta = tg(i, true), tb = tg(i + 1, false), La = i ? Math.min(L, 2 * v(T[i - 1], A)[2]) : L, Lb = i + 2 < n ? Math.min(L, 2 * v(B, T[i + 2])[2]) : L;
      for (k = 0; k < 5; k++) { var s = k / 5, s2 = s * s, s3 = s2 * s; d.push([0, 1].map(function (c) { return (2 * s3 - 3 * s2 + 1) * A[c] + (s3 - 2 * s2 + s) * La * ta[c] + (3 * s2 - 2 * s3) * B[c] + (s3 - s2) * Lb * tb[c]; })); }
    }
    d.push(T[n - 1]);
    for (i = 1; i < d.length; i++) if (d[i][0] < d[i - 1][0]) d[i][0] = d[i - 1][0];   /* a altura nunca volta */
    function poda(P) {
      if (P.length < 3) return P; var a = P[0], b = P[P.length - 1], u = v(a, b), pior = folga, im = -1, j;
      for (j = 1; j < P.length - 1; j++) { var e = Math.abs((P[j][0] - a[0]) * u[1] - (P[j][1] - a[1]) * u[0]); if (e > pior) { pior = e; im = j; } }
      return im < 0 ? [a, b] : poda(P.slice(0, im + 1)).slice(0, -1).concat(poda(P.slice(im)));
    }
    return poda(d);
  }
  var memoForma = {};
  /* os perfis lisos de um desenho, guardados por nível de detalhe */
  function formaLisa(D, nivel) {
    var ch = [D.pag, D.cod || "", D.C, D.T, D.r ? D.r.length + "/" + D.r[D.r.length - 1][0] : "coluna", D.f.length, D.w.length, D.w[0][1], nivel].join(":"), o = memoForma[ch], k, fg = (D.r ? [1.2, 3, 8] : [0.5, 2, 6])[nivel];
    if (o) return o;
    o = {}; for (k in D) o[k] = D[k];
    ["f", "t", "w", "b"].forEach(function (c) { if (D[c]) o[c] = perfilLiso(D[c], D.q, fg); });
    return (memoForma[ch] = o);
  }
  function geoBaciaFicha(D, P, q, comCaixa) {
    D = formaLisa(D, q.N > 20 ? 0 : (q.N > 12 ? 1 : 2));
    var N = q.N > 20 ? (D.nt ? 56 : 36) : (q.N > 12 ? 22 : 14), M = N / 2, passo = q.N > 20 ? 9.5 : (q.N > 12 ? 26 : 60), partes = [], lo = parte("louca", "Bacia", LOUCA), an = [];
    var L = P.L, A = P.C, Hb = P.Hb, folga = comCaixa ? 0.015 : num(D.g, 0) * 0.001, zW = -P.Ep, z0 = zW + folga, dz = num(D.z, 0);
    var sx = L / 2 / maior(D.w, 1), sr = A / maior(D.r, 0), sl = A / (maior(D.f, 1) - dz), C = D.C, hb = D.hb, sH = Hb / C;
    function y(h) { return h <= C || !D.T ? h * sH : Hb + (h - C) / (D.T - C) * (P.Ht - Hb); }
    function zl(d) { return z0 + (d - dz) * sl; }
    function W(h) { return naAltura(D.w, h) * sx; }
    /* do piso ao joelho a planta é a da coluna; daí para cima abre até o contorno da borda */
    var hj = 0, wMin = 1e9; D.w.forEach(function (p) { if (p[0] < hb && p[1] <= wMin) { wMin = p[1]; hj = p[0]; } });
    var cR = meioContorno(D.r, M), cCol = meiaSuper(D.k, M), cB = cR, wTop = naAltura(D.w, hb);
    if (D.b || D.n) {
      /* bojo solto atrás: a metade da frente é a da borda; a de trás fecha redonda na linha em que o bojo some na parte de trás */
      var tb = naAltura(D.t, D.n || hb), rm = maior(D.r, 1), i0 = D.r.length - 1, fr = maior(D.r, 0), R0 = menor(D.r, 0);
      while (i0 > 0 && D.r[i0][1] < rm * 0.985) i0--;
      var dm = Math.max(D.r[i0][0], tb + (fr - tb) * 0.35), jm = 0, Lj = [0], pR = cR.map(function (p) { return [R0 + p[0] * (fr - R0), p[1] * rm]; });
      pR.forEach(function (p, j) { if (j) Lj.push(Lj[j - 1] + Math.sqrt(Math.pow(p[0] - pR[j - 1][0], 2) + Math.pow(p[1] - pR[j - 1][1], 2))); if (p[0] <= dm) jm = j; });
      /* ⚠ da metade para a frente os pontos são OS MESMOS da borda: com outra distribuição, o canto da borda saía ondulado sobre o bojo */
      cB = pR.map(function (p, j) {
        if (j < jm) { var a2 = Math.PI / 2 * Lj[j] / Lj[jm], e2 = 2 / 2.5; p = [pR[jm][0] - (pR[jm][0] - tb) * Math.pow(Math.cos(a2), e2), pR[jm][1] * Math.pow(Math.sin(a2), e2)]; }
        return [(p[0] - tb) / (fr - tb), p[1] / rm];
      });    }
    var hs = alturas([D.f, D.t, D.w], 0, hb, passo, D.q), gr = q.N > 20 ? D.gr : null, hg, frR = null;
    if (gr) { for (hg = 24; hg < 310; hg += 13) if (!hs.some(function (h) { return Math.abs(h - hg) < 6; })) hs.push(hg); hs.sort(function (a, b) { return a - b; }); }
    function rebaixo(d, h) { var m = 0; gr.forEach(function (g) { var ux = g[2] - g[0], uy = g[3] - g[1], t = cl(((d - g[0]) * ux + (h - g[1]) * uy) / (ux * ux + uy * uy), 0, 1), e = Math.sqrt(Math.pow(d - g[0] - ux * t, 2) + Math.pow(h - g[1] - uy * t, 2)) / g[4]; if (e < 1) m = Math.max(m, g[5] * Math.min(1, 2.2 * (1 - e))); }); return m; }
    hs.forEach(function (h) {
      var k = h > hj ? cl((naAltura(D.w, h) - wMin) / Math.max(1e-6, wTop - wMin), 0, 1) : 0, c = mistMeio(cCol, cB, k * k * (3 - 2 * k));
      if (D.n && h > D.n) c = mistMeio(cB, cR, cl((h - D.n) / (hb - D.n), 0, 1));
      var aH = anelMeio(c, y(h), W(h), zl(naAltura(D.t, h)), zl(naAltura(D.f, h)));
      if (gr) { var rb = rebaixos(aH, gr, cl(h, 24, 310), zl, sx, null, h >= 24 && h <= 310); aH = rb.p; frR = rb.fr; }
      an.push(Q(aH, h === 0 || h === hb || D.q.indexOf(h) >= 0));
    });
    /* a borda: o contorno visto de cima, até o canto arredondado do alto */
    var zb = z0 + D.r[0][0] * sr;
    function borda(h, ins) { var hh = Math.min(h, C - 7); return anelMeio(cR, y(h), W(hh) - ins, zb + ins, zl(naAltura(D.f, hh)) - ins); }
    alturas([D.f, D.w], hb, C - 7, passo, D.q).forEach(function (h) { an.push(Q(borda(h, 0), D.q.indexOf(h) >= 0)); });
    var O = borda(C - 7, 0), topo = borda(C, 0.006); an.push(borda(C - 2, 0.0016), topo);
    /* a abertura e a cuba até o poço */
    var cI = meioContorno(D.i, M), i0z = z0 + D.i[0][0] * sr, i1z = z0 + D.i[D.i.length - 1][0] * sr, iw = maior(D.i, 1) * L / 2 / maior(D.r, 1);
    var I = anelMeio(cI, Hb, iw, i0z, i1z), U = anelMeio(meiaSuper([2.4, 5], M), Hb, D.u[2] * sx, z0 + D.u[0] * sr, z0 + D.u[1] * sr);
    /* ⚠ um anel rente à frente da caixa: a sombra de contato mora no vértice; sem ele, o escuro da borda escondida debaixo da caixa ia até o assento */
    if (comCaixa && q.N > 12) { var cF = contornoAteCaixa(D); an.push(anelMeio(meioContorno(cF, M), Hb, (maior(cF, 1)) * sx * maior(D.w, 1) / maior(D.r, 1), z0 + menor(cF, 0) * sr, z0 + maior(cF, 0) * sr)); }
    if (q.N > 12) an.push(mistura(topo, I, 0.97, 0));
    an.push(mistura(I, U, 0.02, -0.008), mistura(I, U, 0.12, -Hb * 0.13), mistura(I, U, 0.42, -Hb * 0.28), mistura(I, U, 0.86, -Hb * 0.37), mistura(U, U, 0, -Hb * 0.45));
    /* entalhe da frente (bacia de abertura frontal): na frente da abertura, a borda desce até a linha lida na vista de frente */
    if (gr) an = an.map(function (A) { var p = pts0(A); return p.length > N ? A : Q(rebaixos(p, gr, 0, null, sx, frR, false).p, A.quebra); });
    if (D.nt) an = an.map(function (A) { return Q(entalhe(pts0(A), D, sx, i1z - 0.035, y), A.quebra); });
    loft(lo.m, an);
    var ag = parte("agua", "Espelho d'água", "Água", true), aI = mistura(I, U, 0.8, -Hb * 0.355);
    loft(ag.m, [mistura(aI, aI, 0, -0.004), aI]); partes.push(ag);
    if (D.b) {
      /* a parte de trás alarga ao chegar à borda, até quase a largura do pescoço debaixo da caixa */
      var e = D.e * sx, hp = D.p ? D.p[0] : 0, pesc = 1e9; D.r.forEach(function (p) { if (p[0] > 15 && p[0] < 100 && p[1] > 20) pesc = Math.min(pesc, p[1]); });
      pesc = Math.max(e, (pesc > 1e8 ? D.e : Math.min(pesc, 110)) * 0.92 * sx);
      loft(lo.m, alturas([D.b, [[hb - 90, 0], [hb - 45, 0], [hb - 12, 0]]], hp * 0.6, C - 14, passo * 1.3, []).map(function (h) {
        /* ⚠ por trás da cuba: sem este limite o alto desta parte aparecia dentro da bacia, com a tampa aberta */
        var fund = D.i[0][0] + (D.u[0] - D.i[0][0]) * naAltura([[0, 0], [0.13, 0.12], [0.28, 0.42], [0.37, 0.86], [0.45, 1], [0.46, 9]], (C - h) / C) - 14;
        var t = naAltura(D.t, Math.min(h, hb)), f = naAltura(D.f, Math.min(h, hb)), k = cl((h - hb + 95) / 95, 0, 1);
        var ej = D.ej ? naAltura(D.w, Math.min(h, hj)) * sx * D.ej : e;   /* corpo justo: acompanha a largura da coluna */
        return anelMeio(meiaSuper(D.ej ? [6, 3] : [1.5, 3], Math.max(6, M >> 1)), y(h), ej + (Math.max(pesc, ej) - ej) * k * k, zl(naAltura(D.b, h)), Math.max(zl(naAltura(D.b, h)) + 0.02, Math.min(zl(t + (f - t) * 0.55), z0 + fund * sr)));
      }));
    }
    if (D.p) {
      var cP = meiaSuper([D.k[0] * 1.5, 2.8], M), pz0 = zl(D.p[1]), pz1 = zl(D.p[2]), pw = D.p[3] * sx, py = y(D.p[0]);
      loft(lo.m, [Q(anelMeio(cP, 0, pw, pz0, pz1), true), anelMeio(cP, py - 0.007, pw, pz0, pz1), anelMeio(cP, py - 0.002, pw - 0.002, pz0 + 0.002, pz1 - 0.002), anelMeio(cP, py, pw - 0.007, pz0 + 0.007, pz1 - 0.007)]);
    }
    /* a bolsa da entrada de água, quando a vista de cima a mostra passando do fundo da borda: [altura, meia largura] */
    if (D.bs) torno(lo.m, [[D.bs[1] * 0.001 * 0.96, 0], [D.bs[1] * 0.001, 0.004], [D.bs[1] * 0.001, zb - z0 + 0.012]], q.n + 4, { c: [0, y(D.bs[0]), z0], eixo: [0, 0, 1] });
    if (D.s) sifaoRelevo(lo.m, [[2 * D.s[0][0] - D.s[1][0], 2 * D.s[0][1] - D.s[1][1], D.s[0][2]]].concat(D.s).map(function (s) { return [zl(s[0]), y(s[1]), s[2] * sH]; }), D.n ? 0 : wMin * sx * 0.72, q.N > 20 ? 14 : (q.N > 12 ? 8 : 6), q.N > 20 ? 3 : (q.N > 12 ? 2 : 1));
    /* furos dos parafusos de fixação: na base (sifão à vista) ou dos lados, rente ao piso (pedestal fechado). Na foto do catálogo é o ponto ESCURO do pé, sem capa */
    var bx = D.p ? D.p[3] * sx * 0.74 : naAltura(D.w, 28) * sx - 0.001, bz2 = D.p ? zl(D.p[1] + (naAltura(D.t, 0) - D.p[1]) * 0.42) : zl(naAltura(D.t, 0) + (naAltura(D.f, 0) - naAltura(D.t, 0)) * 0.42), by = D.p ? y(D.p[0]) - 0.001 : y(28);
    partes.push(lo);
    /* nos três níveis: a família tem um sólido por material, e um material que some no nível de longe deixa a peça sem os níveis extras */
    var ff = parte("furos-fixacao", "Furos de fixação", SOMBRA); [-1, 1].forEach(function (s) { torno(ff.m, q.N > 12 ? [[0.0046, 0], [0.0046, 0.0026], [0.0036, 0.003], [0, 0.003]] : [[0.0046, 0], [0.0046, 0.003]], Math.max(6, q.n - 4), { c: [s * bx, by, bz2], eixo: D.p ? [0, 1, 0] : [s, 0, 0] }); }); partes.push(ff);
    /* assento e tampa: o contorno da borda, do furo de fixação para a frente */
    if (!D.sa) {
    var Os = anelMeio(meioContorno(contornoAssento(D.r, D.a[0] - 22, 26, 3), M), Hb, (maior(D.r, 1) - 3) * sx * maior(D.w, 1) / maior(D.r, 1), z0 + (D.a[0] - 22) * sr, z0 + (maior(D.r, 0) - 3) * sr);
    assentoTampa(partes, Os, I, P.aberta > 0.5, q, [Hb, z0 + D.a[0] * sr], D.a[1] * sx * maior(D.w, 1) / maior(D.r, 1));
    }
    if (comCaixa) caixaFicha(partes, D, P, q, { y: y, sx: sx, z0: z0, M: M, passo: passo });
    ligacaoBacia(partes, P, q, comCaixa, zW, comCaixa ? 0 : z0 + zbFundo(D, sr), L);
    if (PF()) partes.forEach(function (p) { if (p.id === "louca" || p.id === "caixa" || p.id === "assento" || p.id === "tampa") vincarParte(p, 40); else p.semSombra = true; });   /* metal, água e furo ficam fora da sombra de contato: o cromado não a mostra, e com eles a conta levava o dobro */
    return partes;
  }
  /* REBAIXO OBLÍQUO na lateral da louça [d0, h0, d1, h1, meia largura, fundura]: em cada anel, cinco pontos acompanham o eixo de cada rebaixo (borda, meio,
     fundo, meio, borda). ⚠ Com pontos parados o rebaixo saía em lascas: a malha tem de andar com ele. `fr` = as frações do comprimento já achadas (borda e cuba) */
  function rebaixos(p, gr, h, zl, sx, fr, vale) {
    var M = p.length / 2, ac = [0], i, k, j, cort = [], tot, meia = [], fu = [];
    for (i = 1; i <= M; i++) ac.push(ac[i - 1] + cmp(sub(p[i], p[i - 1])));
    tot = ac[M];
    function em(s) { for (j = 1; j < M && ac[j] < s; j++); return mistura([p[j - 1]], [p[j]], cl((s - ac[j - 1]) / Math.max(1e-9, ac[j] - ac[j - 1]), 0, 1), 0)[0]; }
    function noZ(z) { for (j = 1; j < M && p[j][2] > z; j++); return ac[j - 1] + (ac[j] - ac[j - 1]) * cl((p[j - 1][2] - z) / Math.max(1e-9, p[j - 1][2] - p[j][2]), 0, 1); }
    gr.forEach(function (g, n) {
      var ux = g[2] - g[0], uy = g[3] - g[1], l = Math.sqrt(ux * ux + uy * uy), larg = g[4] * l / Math.abs(uy), t = (h - g[1]) / uy, dc = cl(g[0] + ux * t, n ? 24 : 60, n ? 230 : 300);
      /* nas pontas o rebaixo fecha redondo */
      var ex = Math.max(0, -t * l, (t - 1) * l), w = ex >= g[4] ? 0 : Math.sqrt(1 - Math.pow(ex / g[4], 2));
      [-1, -0.62, 0, 0.62, 1].forEach(function (c, i2) { cort.push([fr ? tot * fr[n * 5 + i2] : noZ(zl(dc - c * larg * Math.max(0.35, w))), vale && Math.abs(c) < 1 ? g[5] * w * (c ? 0.8 : 1) * sx : 0]); });
    });
    var ant = 0, nS = [Math.round(M * 0.5), 1, 1, 1, 1, 2, 1, 1, 1, 1];
    cort.push([tot, 0]); nS.push(4);
    cort.forEach(function (c, k2) { var s1 = Math.max(ant, c[0]); for (k = 0; k < nS[k2]; k++) { meia.push(em(ant + (s1 - ant) * k / nS[k2])); fu.push(k ? 0 : (k2 ? cort[k2 - 1][1] : 0)); } ant = s1; });
    meia.push(em(tot)); fu.push(0);
    meia = meia.map(function (v, i3) { return [Math.max(0, v[0] - fu[i3]), v[1], v[2]]; });
    for (i = meia.length - 2; i > 0; i--) meia.push([-meia[i][0], meia[i][1], meia[i][2]]);
    return { p: meia, fr: cort.map(function (c) { return c[0] / tot; }) };
  }
  /* ENTALHE DA FRENTE da borda (bacia de abertura frontal). Os pontos da frente do anel vão para as MESMAS larguras em todos os anéis, as da linha do
     entalhe — com a distribuição comum o canto do entalhe caía entre dois pontos e saía serrilhado. O que está acima da linha desce até ela */
  function entalhe(p, D, sx, zF, y) {
    var N = p.length, M = N / 2, T = D.nt, xF = T[T.length - 1][0] + 4, K = Math.round(M * 0.3), xs = [0], L = [0], i, k, j, mx = 0, out = p.slice();
    for (i = 1; i < T.length; i++) L.push(L[i - 1] + Math.sqrt(Math.pow(T[i][0] - T[i - 1][0], 2) + Math.pow(T[i][1] - T[i - 1][1], 2)));
    for (k = 1; k < K; k++) { var al = L[L.length - 1] * k / (K - 1); for (i = 1; i < L.length - 1 && L[i] < al; i++); xs.push(T[i - 1][0] + (T[i][0] - T[i - 1][0]) * (al - L[i - 1]) / (L[i] - L[i - 1])); }
    xs.push(xF);
    for (i = 0; i <= M; i++) mx = Math.max(mx, p[i][0]);
    var e = Math.min(sx, 0.72 * mx / xF), ac = [0];
    for (i = 1; i <= M; i++) ac.push(ac[i - 1] + cmp(sub(p[i], p[i - 1])));
    function em(s) { for (j = 1; j < M && ac[j] < s; j++); var t = cl((s - ac[j - 1]) / Math.max(1e-9, ac[j] - ac[j - 1]), 0, 1); return mistura([p[j - 1]], [p[j]], t, 0)[0]; }
    function noX(x) { for (j = 1; j < M && p[j][0] < x; j++); return ac[j - 1] + (ac[j] - ac[j - 1]) * cl((x - p[j - 1][0]) / Math.max(1e-9, p[j][0] - p[j - 1][0]), 0, 1); }
    var sK = noX(xF * e), s0 = ac[K];
    for (i = 0; i <= M; i++) {
      var q = em(i <= K ? noX(xs[i] * e) : sK + (ac[M] - sK) * (ac[i] - s0) / (ac[M] - s0));
      if (i <= K && q[2] > zF) q = [q[0], Math.min(q[1], xs[i] >= T[T.length - 1][0] ? 1e9 : y(naAltura(T, xs[i]))), q[2]];
      out[i] = q; if (i && i < M) out[N - i] = [-q[0], q[1], q[2]];
    }
    return out;
  }
  function zbFundo(D, sr) { return D.r[0][0] * sr; }
  function caixaFicha(partes, D, P, q, o) {
    var X = D.cx, cx = parte("caixa", "Caixa acoplada", LOUCA), dz = num(X.z, 0), dM = maior(X.lf, 1) - dz, sP = P.Pc / dM, M = Math.max(7, Math.round(o.M * 0.8)), cT = meioContorno(X.r, M), y = o.y, an = [];
    function A(h, ins, tf, tw) { return anelMeio(cT, y(h), naAltura(tw, h) * o.sx - ins, o.z0 + ins * 0.5, o.z0 + (naAltura(tf, h) - dz) * sP - ins); }
    var h0 = Math.max(X.f[0][0], X.w[0][0]);
    an.push(Q(A(h0, 0.004, X.f, X.w), true));
    alturas([X.f, X.w], h0 + 4, X.yt, o.passo * 1.2, []).forEach(function (h) { an.push(A(h, 0, X.f, X.w)); });
    an[an.length - 1] = Q(an[an.length - 1], true);
    alturas([X.lf, X.lw], X.yt, Math.max(maior(X.lf, 0), maior(X.lw, 0)), o.passo * 0.5, []).forEach(function (h, i) { an.push(Q(A(i ? h : h + 0.4, 0, X.lf, X.lw), i === 0)); });   /* 0,4 mm acima do corpo: na mesma altura, a faixa entre os dois anéis some nas costas e abre a malha */
    /* o alto abaulado: do fim do canto da tampa ao ponto mais alto do desenho */
    var hL = Math.max(maior(X.lf, 0), maior(X.lw, 0)), wT = naAltura(X.lw, hL) * o.sx, zT = o.z0 + (naAltura(X.lf, hL) - dz) * sP, zm = (o.z0 + zT) / 2, dy = y(D.T) - y(hL);
    /* o abaulado desce para os lados e para a frente; atrás o alto quase não cai (vista lateral): a crista fica no terço de trás */
    var zc = o.z0 + (zT - o.z0) * 0.34;
    function crista(a, s) { return a.map(function (p) { var tr = cl((zc - p[2]) / (zc - o.z0 + 1e-9), 0, 1), xr = cl(1 - (p[0] / wT) * (p[0] / wT), 0, 1); return [p[0], p[1] + dy * 0.75 * tr * s * s * xr, p[2]]; }); }
    an[an.length - 1] = Q(crista(pts0(an[an.length - 1]), 1), false);
    (q.N > 20 ? [0.82, 0.55, 0.22] : [0.6]).forEach(function (s) { an.push(crista(anelMeio(cT, y(hL) + dy * (1 - s * s), wT * s, zc + (o.z0 - zc) * s, zc + (zT - zc) * s), s)); });
    loft(cx.m, an); partes.push(cx);
    if (P.alavanca > 0.5) { var xA = 0.62, zA = 0, iA; for (iA = 0; iA < cT.length; iA++) if (cT[iA][0] > 0.4 && cT[iA][1] >= xA) zA = cT[iA][0]; alavancaCaixa(partes, -naAltura(X.w, X.yt - 30) * o.sx * xA, y(X.yt - 30), o.z0 + (naAltura(X.f, X.yt - 30) - dz) * sP * zA, q); }
    else botaoCaixa(partes, D.bt ? o.z0 + D.bt[0] * sP : zm, y(D.T) - 0.001, D.bt ? D.bt[1] * 0.001 : 0.021, q);
  }
  /* alavanca de descarga na frente da caixa, à esquerda de quem olha (foto da Celite 54361/54359) */
  function alavancaCaixa(partes, xa, ya, za, q) {
    var al = parte("botao", "Alavanca de descarga", CROMO);
    torno(al.m, [[0.0165, -0.004], [0.0165, 0.002], [0.0145, 0.006], [0.0085, 0.009], [0.0085, 0.018], [0.0085, 0.028], [0, 0.03]], q.n + 4, { c: [xa, ya, za], eixo: [0, 0, 1] });
    /* na foto o cabo sai do eixo para a ESQUERDA, até perto da quina da caixa: esfera maior no eixo, cintura fina e a ponta em bola (comprimento e raios: proporção da foto) */
    if (q.N > 12) loft(al.m, [[0.011, 0.0045], [0.0075, 0.0085], [0, 0.0108], [-0.0085, 0.0092], [-0.018, 0.0066], [-0.034, 0.0052], [-0.048, 0.0054], [-0.054, 0.0068], [-0.0605, 0.0076], [-0.067, 0.0058], [-0.0695, 0.0025]].map(function (s) { var pts = [], j, n = q.N > 20 ? 10 : 6, a; for (j = 0; j < n; j++) { a = TAU * j / n; pts.push([xa + s[0], ya + Math.sin(a) * s[1], za + 0.03 - Math.cos(a) * s[1]]); } return pts; }));
    partes.push(al);
  }
  function botaoCaixa(partes, zb, y, r, q) {
    var bt = parte("botao", "Acionamento duplo", CROMO), m = r / 0.021;
    torno(bt.m, [[r, 0], [r, 0.003], [r - 0.002, 0.005], [0, 0.005]], q.n + 4, { c: [0, y, zb] });
    /* na foto do catálogo o botão se lê pelo CONTORNO escuro: a folga entre o aro cromado e as duas teclas */
    if (q.N > 12) { var fo = parte("botao-folga", "Folga do acionamento", SOMBRA); torno(fo.m, [[r - 0.0032, 0], [r - 0.0032, 0.0008], [0, 0.0008]], q.n + 4, { c: [0, y + 0.0048, zb] }); partes.push(fo); }
    [-1, 1].forEach(function (s) { caixaR(bt.m, { x0: s > 0 ? 0.001 * m : -0.0152 * m, x1: s > 0 ? 0.0152 * m : -0.001 * m, y0: y + 0.004, y1: y + 0.0075, z0: zb - 0.0128 * m, z1: zb + 0.0128 * m, r: 0.0012, rad: 0.009 * m }, { k: 2, kv: 1 }); });
    partes.push(bt);
  }

  /* a ligação de água (acessório): registro e engate da caixa, ou o tubo da válvula até o fundo da bacia. Sai do PONTO DE ÁGUA da família */
  function ligacaoBacia(partes, P, q, comCaixa, zW, zFundo, L) {
    if (!(P.metais > 0.5)) return;
    var Hb = P.Hb;
    var mt = parte("ligacao", comCaixa ? "Registro e engate flexível" : "Tubo de ligação", CROMO, true), ax = P.Al, ay = P.Aa;
    if (comCaixa) {
      registroAngulo(mt.m, [ax, ay, zW], q);
      var xe = cl(ax, -L * 0.4, L * 0.4);
      engate(mt.m, [[ax, ay + 0.012, zW + 0.022], [ax, ay + 0.05, zW + 0.012], [xe, Hb - 0.05, zW + 0.01], [xe, Hb + 0.012, zW + 0.03]], q);
    } else {
      /* tubo de ligação da válvula: sai da parede no ponto de água e entra no fundo da bacia (bolsa de borracha) */
      canopla(mt.m, [ax, ay, zW], [0, 0, 1], 0.03, 0.008, q.n);
      var zEnt = zFundo + 0.01;
      tubo(mt.m, [[ax, ay, zW], [ax, ay, zW + 0.03], [0, ay, zEnt - 0.012]], 0.0185, q.n, { rc: 0.02, arco: q.arco });
      var bo = parte("bolsa", "Bolsa de ligação", BORRACHA, true);
      torno(bo.m, [[0.026, 0], [0.026, 0.016], [0.02, 0.02]], q.n, { c: [0, ay, zEnt - 0.026], eixo: [0, 0, 1] });
      partes.push(bo);
    }
    partes.push(mt);
  }
  /* ---------- bacia com caixa acoplada (Azálea 91353) e convencional (Azálea 91303) ----------
     origem = eixo do esgoto no piso; parede em z = −Esgoto_parede. */
  function geoBacia(P, q, comCaixa) {
    var ficha = P.des > 0 && LFM() ? LFM().bacia(P.des) : null;
    if (ficha && !!ficha.cx === !!comCaixa) return geoBaciaFicha(ficha, P, q, comCaixa);
    var L = P.L, A = P.C, Hb = P.Hb, zW = -P.Ep, N = q.N, partes = [], lo = parte("louca", "Bacia", LOUCA), an = [], o;
    /* formato RETO (26/12/2026, Celite 54361/54359/66353 — foto do catálogo): as mesmas cotas, com os cantos da bacia e do
       assento quase em esquadro. Só muda o expoente da superelipse; largura, comprimento e altura seguem os do desenho. */
    function RQ(oo) { if (!(P.reto > 0.5)) return oo; var c = {}, k; for (k in oo) c[k] = oo[k]; c.pF = (c.pF || 2) * 1.9; c.pB = (c.pB || c.pF) * 1.6; if (c.af) c.af = c.af * 0.35; return c; }
    function S(h, hw, dF, dB, oo) { return sec(Hb * h, L * hw, dF, dB, RQ(oo), N); }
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
    var Os = comCaixa ? sec(Hb, L * 0.49, A + 0.012, P.Pc + 0.04, RQ({ zW: zW, pF: 2.35, pB: 3.2, af: 0.16 }), N) : reduz(rimTopo, 0.995);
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
      var zb = z0 + (Pc + 0.027) / 2;
      if (P.alavanca > 0.5) {
        /* alavanca de descarga na frente da caixa, à esquerda de quem olha (foto da Celite 54361/54359) */
        var al = parte("botao", "Alavanca de descarga", CROMO), xa = -L * 0.34, ya = Ht - hT - 0.055, za = z0 + Pc;
        canopla(al.m, [xa, ya, za - 0.002], [0, 0, 1], 0.019, 0.01, q.n);
        tubo(al.m, [[xa, ya, za], [xa, ya, za + 0.022], [xa + 0.062, ya - 0.004, za + 0.022]], 0.0065, 5, { rc: 0.008, arco: 2 });
        partes.push(al);
      } else {
        var bt = parte("botao", "Acionamento duplo", CROMO);
        torno(bt.m, [[0.021, 0], [0.021, 0.003], [0.019, 0.005], [0, 0.005]], q.n + 4, { c: [0, Ht - 0.001, zb] });
        caixaR(bt.m, { x0: -0.017, x1: -0.0015, y0: Ht + 0.003, y1: Ht + 0.0065, z0: zb - 0.014, z1: zb + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
        caixaR(bt.m, { x0: 0.0015, x1: 0.017, y0: Ht + 0.003, y1: Ht + 0.0065, z0: zb - 0.014, z1: zb + 0.014, r: 0.0012, rad: 0.009 }, { k: 2, kv: 1 });
        partes.push(bt);
      }
    }
    ligacaoBacia(partes, P, q, comCaixa, zW, zW + A * 0.196, L);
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
  function colunaLav(m, A, zW, yTopo, Rc, suspensa, q, reta) {
    var N = q.N, o = { zW: zW, pF: 2.4, pB: 6 };
    function C(h, kw, dF) { return sec(h, Rc * kw, dF, A * 0.245, o, N); }
    if (suspensa) {
      var y0 = yTopo - 0.3;
      loft(m, [C(y0, 1.4, A * 0.5), C(y0 + 0.008, 1.55, A * 0.53), C(y0 + 0.06, 1.68, A * 0.56), C(yTopo - 0.12, 1.95, A * 0.6), C(yTopo, 2.3, A * 0.65)]);
      return;
    }
    /* coluna RETA (Celite 12201, foto e desenho do catálogo, pág. 22): meia cana sem cintura nem pé aberto, só o canto de baixo arredondado */
    if (reta) { loft(m, [Q(C(0, 1.27, A * 0.56), true), C(0.012, 1.36, A * 0.58), C(yTopo * 0.82, 1.36, A * 0.58), C(yTopo, 1.55, A * 0.65)]); return; }
    loft(m, [Q(C(0, 1.52, A * 0.59), true), C(0.02, 1.52, A * 0.59), C(0.06, 1.25, A * 0.57), C(yTopo * 0.35, 0.975, A * 0.56), C(yTopo * 0.8, 1.15, A * 0.6), C(yTopo, 1.45, A * 0.65)]);
  }
  /* ---------- lavatório pela forma do próprio código (js/hidloucaforma.js: LAVS e COLUNAS) ----------
     Lá a altura (y) é contada da borda para baixo. A louça estica para as COTAS DO TIPO; água e esgoto continuam nos conectores da família. */
  function dentroDe(p, A, folga) {   /* [x, z] dentro do anel A, com folga para fora */
    var n = A.length, i, j, d = false, c = folga ? centro(A) : null, x = p[0], z = p[1];
    if (folga) { var l = Math.sqrt((x - c[0]) * (x - c[0]) + (z - c[2]) * (z - c[2])) || 1; x += (x - c[0]) / l * folga; z += (z - c[2]) / l * folga; }
    for (i = 0, j = n - 1; i < n; j = i++) if ((A[i][2] > z) !== (A[j][2] > z) && x < (A[j][0] - A[i][0]) * (z - A[i][2]) / (A[j][2] - A[i][2]) + A[i][0]) d = !d;
    return d;
  }
  /* o fundo da louça em cima do ponto (x, z): os anéis de fora vêm de baixo para cima; o primeiro que contém o ponto está logo acima dele */
  function altFundo(an, x, z) {
    for (var i = 0; i < an.length; i++) if (dentroDe([x, z], an[i], 0)) {
      if (!i) return an[0][0][1];
      var a = 0, b = 1, k, m; for (k = 0; k < 6; k++) { m = (a + b) / 2; if (dentroDe([x, z], mistura(an[i - 1], an[i], m, 0), 0)) b = m; else a = m; }
      return an[i - 1][0][1] + (an[i][0][1] - an[i - 1][0][1]) * b;
    }
    return null;
  }
  /* prisma no plano XY (o painel de trás) ou no plano ZY (as abas do lado), com a quina da frente quebrada */
  function chapaPerfil(m, pts, a, b, eixo, r) {
    var c = centro(pts.map(function (p) { return [p[0], p[1], 0]; }));
    function A(s, enc) { return pts.map(function (p) { var dx = p[0] - c[0], dy = p[1] - c[1], l = Math.sqrt(dx * dx + dy * dy) || 1, u = p[0] - dx / l * enc, v = p[1] - dy / l * enc; return eixo === "x" ? [s, v, u] : [u, v, s]; }); }
    var ra = Math.abs(r);   /* r com sinal = o lado; a quina entra sempre (com o sinal, a aba da esquerda crescia 4 mm para dentro da parede) */
    return loft(m, [Q(A(a, 0), true), A(b - r, 0), A(b - r * 0.3, ra * 0.3), Q(A(b, ra), true)]);
  }
  /* planta do lavatório de canto na altura y: o quadrado encostado nas duas paredes mais a cuba redonda, que fecha em meia esfera */
  function plantaCanto(cn, k, M) {
    var h = cn[0] * Math.SQRT1_2, R = cn[2] * k, c = cn[1], p = [[0, 0]], j, a0;
    /* encontro do lado da frente do quadrado (d + x = 2h) com o círculo */
    var e = 2 * h - c, disc = 2 * R * R - e * e, x1 = disc > 0 ? (e + Math.sqrt(disc)) / 2 : 0, d1 = 2 * h - x1;
    if (R < 1 || x1 >= h || x1 <= 0) { x1 = 0; d1 = 2 * h; }
    var n1 = Math.round(M * 0.3), n2 = Math.round(M * 0.1), n3 = M - n1 - n2;
    for (j = 1; j <= n1; j++) p.push([h * j / n1, h * j / n1]);
    for (j = 1; j <= n2; j++) p.push([h + (d1 - h) * j / n2, h + (x1 - h) * j / n2]);
    a0 = Math.atan2(x1, d1 - c);
    for (j = 1; j <= n3; j++) { if (x1 > 0) p.push([c + Math.cos(a0 * (1 - j / n3)) * R, Math.sin(a0 * (1 - j / n3)) * R]); else p.push([2 * h, 0]); }
    return p;
  }
  function geoLavatorioFicha(D0, P, q) {
    var nv = q.N > 20 ? 0 : (q.N > 12 ? 1 : 2), D = formaLisa(D0, nv), N = nv === 0 ? (D.gm ? 56 : 36) : (nv === 1 ? 22 : 14), M = N / 2, passo = [10, 22, 50][nv], partes = [], lo = parte("louca", "Lavatório", LOUCA);
    var W = P.W, A = P.P, Hb = P.Hb, zW = -A / 2, sx = W / 2 / maior(D.w, 1), sf = A / maior(D.f, 1), sr = A / maior(D.r, 0), sy = P.Hc / D.C;
    var yc = Math.min(maior(D.f, 0), maior(D.w, 0)), cR = meioContorno(D.r, M), cP = meiaSuper(D.k, M), wT = maior(D.w, 1), wF = naAltura(D.w, yc), rb = 6;
    function y(v) { return Hb - v * sy; }
    function zd(d) { return zW + d * sr; }
    /* o levantado junto à parede; `ea` = arco: na vista de frente ele morre nas pontas (expoente alto = quase reto, com as pontas arredondadas) */
    function el(z, x) { return D.el ? -naAltura(D.el, (z - zW) / sr) * sy * (D.ea ? 1 - Math.pow(cl(Math.abs(x) / (W * 0.5 * maior(D.r, 1) / wT) / num(D.ew, 0.92), 0, 1), D.ea) : 1) : 0; }
    /* o alto junto à parede sobe com o desenho da borda; k = quanto do levantado chega a este anel */
    function sobe(a, k) { return D.el && k > 0 ? a.map(function (p) { return [p[0], p[1] + el(p[2], p[0]) * k, p[2]]; }) : a; }
    var ya = 6; D.w.forEach(function (p) { if (p[1] >= wT * 0.985) ya = Math.max(ya, p[0]); });   /* até aqui o contorno é o da borda */
    function planta(v) {
      if (D.cn) return null;
      var k = v <= ya ? 1 : cl((naAltura(D.w, v) - wF) / (wT - wF), 0, 1);
      return mistMeio(cP, cR, k * k * (3 - 2 * k));
    }
    function anel(v, ins) {
      if (D.cn) { var pc = plantaCanto(D.cn, Math.sqrt(Math.max(0, 1 - Math.pow(cl(v / D.cn[2] * 1.12, 0, 1), 2))), M).map(function (p) { return [p[0] / maior(D.r, 0), p[1] / wT]; }); return anelMeio(pc, y(v), W / 2 - ins, zW, zW + A - ins); }
      var a = anelMeio(planta(v), y(v), naAltura(D.w, v) * sx - ins, zW + naAltura(D.t, v) * sr + ins, zW + naAltura(D.f, v) * sf - ins);
      if (D.gm && nv === 0 && v > 16) {   /* gomos: a crista fica no contorno e o vale entra */
        var c = centro(a), K = D.gm[0], g = D.gm[1] * 0.001 * Math.min(1, (v - 16) / 8) * (naAltura(D.w, v) / wT);
        a = a.map(function (p, i) { var s = i <= M ? i : N - i, w = p[2] > zW + 0.1 * A ? Math.pow(Math.abs(Math.cos(Math.PI * s * K / N)), 5) : 0, l = Math.sqrt(p[0] * p[0] + (p[2] - c[2]) * (p[2] - c[2])) || 1; return [p[0] - p[0] / l * g * w, p[1], p[2] - (p[2] - c[2]) / l * g * w]; });
      }
      return a;
    }
    var vs = D.cn ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return yc * (nv ? (nv === 1 ? 0.5 * i : i > 2 ? 9 : 0.5 * i) : i / 8); }).filter(function (v) { return v <= yc; }) : alturas([D.f, D.t, D.w], 0, yc, passo, D.q || []), fora = [], an = [];
    if (vs[0] < 0.5) vs[0] = rb;
    vs = vs.filter(function (v, i) { return i === 0 || v > rb + 1; });
    for (var i = vs.length - 1; i >= 0; i--) { var a0 = sobe(anel(vs[i], 0), 1 - cl((vs[i] - rb) / 60, 0, 1)); fora.push(anel(vs[i], 0)); an.push(Q(a0, i === vs.length - 1 || (D.q || []).indexOf(vs[i]) >= 0)); }
    /* a borda: canto redondo, o alto e, quando a louça tem, o degrau antes da cuba */
    function borda(v, ins) { var b = anel(rb, ins); return b.map(function (p) { return [p[0], y(v), p[2]]; }); }
    an.push(sobe(borda(1.8, 0.0017), 1), sobe(borda(0, rb * 0.001), 1));
    function plano(T, v, ins) { var c = D.cn ? cR : meioContorno(T, M), w = maior(T, 1); return anelMeio(c, y(v), w * sx * wT / maior(D.r, 1) - ins, zd(menor(T, 0)) + ins, zd(maior(T, 0)) - ins); }
    var dp = 0;
    if (D.dk) { dp = num(D.dp, 0); an.push(Q(sobe(plano(D.dk, 0, 0), 1), dp > 3), sobe(plano(D.dk, dp, 0.0035), 1)); }
    var I, yi = yc - 14, zu = zd(D.u);
    if (D.cn) { var R = D.ci * sr; I = []; for (i = 0; i < N; i++) { var g = TAU * i / N; I.push([Math.sin(g) * R, y(0), zd(D.cn[1]) + Math.cos(g) * R]); } }
    else I = plano(D.i, dp, 0);
    if (nv < 2) an.push(sobe(mistura(an[an.length - 1].p || an[an.length - 1], I, 0.94, 0), 0));
    /* de dentro: da abertura ao poço, sem deixar menos de 9 mm de louça até a face de fora */
    var U = []; for (i = 0; i < N; i++) { var gu = TAU * i / N; U.push([Math.sin(gu) * 0.034, y(dp), zu + Math.cos(gu) * 0.034]); }
    var pf = D.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], den = [], ult = 0;
    if (nv === 2) pf = [pf[1], pf[3]];
    var foraSobe = fora.slice().reverse(), vsS = vs;
    function foraEm(v) { for (var j = 1; j < vsS.length - 1 && vsS[j] < v; j++); return mistura(foraSobe[j - 1], foraSobe[j], cl((v - vsS[j - 1]) / (vsS[j] - vsS[j - 1]), 0, 1), 0); }
    pf.forEach(function (p) {
      var v = dp + (yi - dp) * p[1], B = foraEm(v), t = Math.max(ult, p[0]), r;
      for (;;) { r = mistura(I, U, t, 0); if (t >= 1 || r.every(function (u) { return dentroDe([u[0], u[2]], B, 0.009); })) break; t = Math.min(1, t + 0.03); }
      ult = t; den.push(r.map(function (u) { return [u[0], y(v), u[2]]; }));
    });
    var zE = el(zd(menor(D.i, 0)), 0);
    if (!D.cn && zE > 1e-4) I = sobe(I, 1);
    an.push(I); an = an.concat(den);
    an.push(U.map(function (u) { return [u[0], y(yi), u[2]]; }));
    loft(lo.m, an); partes.push(lo);
    var yF = y(yi), yB = y(yc);
    /* o painel alto de trás (oratório e toalheiro) e as abas do lado */
    if (D.es) {
      var meia = D.es.map(function (p) { return [p[0] * sx, y(p[1])]; }), pn = meia.slice(1).reverse().map(function (p) { return [-p[0], p[1]]; }).concat(meia[0][0] > 0 ? [[-meia[0][0], meia[0][1]]] : []);
      chapaPerfil(lo.m, pn.concat(meia), zW + 0.0005, zW + D.ee * sr, "z", 0.006);
      if (D.ab) [-1, 1].forEach(function (s) { var pa = D.ab.map(function (p) { return [zd(p[0]), y(p[1])]; }), xa = W / 2 - 0.002, xb = W / 2 - 0.036; chapaPerfil(lo.m, pa, s * xb, s * xa, "x", s * 0.004); });
      if (D.gm) painelOratorio(lo.m, D, { sx: sx, y: y, z: zW + D.ee * sr, n: q.n, nv: nv });
    }
    /* o bico da válvula por baixo, à vista só nas louças sem coluna */
    if (D.C - yc > 8) torno(lo.m, [[0.024, -0.004], [0.0225, (D.C - yc) * sy]], q.n, { c: [0, yB, zu], eixo: [0, -1, 0] });
    /* ladrão na parede de trás (1) ou na da frente (2) */
    if (D.ld && den.length > 1) ladraoFicha(partes, lo, den[Math.min(1, den.length - 2)], den[Math.min(2, den.length - 1)], D.ld === 2, q);   /* nos três níveis, como os furos da bacia */
    var C = P.semColuna > 0.5 ? null : LFM().coluna(P.colDes);
    if (!C && !(P.semColuna > 0.5)) { var cg = parte("coluna", P.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", LOUCA); colunaLav(cg.m, A, zW, yB + 0.012, P.Rc, P.suspenso > 0.5, q, P.reta > 0.5); partes.push(cg); }
    if (C) partes.push.apply(partes, colunaFicha(C, D, P, q, { fora: fora, zW: zW, sx: sx, sr: sr, y: y, yB: yB, M: M, nv: nv }));
    var parede = !D.tn, xT = parede ? 0 : num(D.tn[1], 0) * sx, zT = parede ? zW : zd(D.tn[0]), yT = parede ? y(0) : altoEm(lo.m, xT, zT) || y(0);
    if (!(P.metais > 0.5)) furosLouca(partes, [[0, yF + 0.0005, zu, 0.0215]].concat(parede ? [] : (xT ? [[xT, yT + 0.0008, zT, 0.0165], [-xT, yT + 0.0008, zT, 0.0165]] : [[0, yT + 0.0008, zT, 0.0175]])), q, SOMBRA);
    else {
      var naParede = parede || P.Aa > Hb + 0.05, mt = parte("metais", naParede ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", CROMO, true);
      if (naParede) torneiraParede(mt.m, P.Af / 2, P.Aa, zW, zu, q);
      else torneiraMesa(mt.m, [xT, yT, zT], 0.15, Math.max(0.09, Math.min(zu - zT + 0.03, 0.16)), q, true);
      valvulaEscoamento(mt.m, [0, yF + 0.004, zu], 0.021, yB - 0.02, q);
      raloValvula(partes, [0, yF + 0.004, zu], 0.021, q);
      sifaoCopo(mt.m, [0, yB - 0.02, zu], [0, P.Ea, zW], q);
      if (!naParede) [-1, 1].forEach(function (s) {
        var px = s * P.Af / 2;
        registroAngulo(mt.m, [px, P.Aa, zW], q);
        engate(mt.m, [[px, P.Aa + 0.012, zW + 0.022], [px, P.Aa + 0.06, zW + 0.03], [xT + s * 0.012, Hb - P.Hc * 0.6, zT], [xT + s * 0.012, Hb - 0.02, zT]], q);
      });
      partes.push(mt);
    }
    if (PF()) partes.forEach(function (p) { if (p.id === "louca" || p.id === "coluna" && p.material === LOUCA) vincarParte(p, 40); else p.semSombra = true; });
    return partes;
  }
  /* ladrão no eixo da louça: na parede de trás (ponto do meio do anel) ou na da frente (primeiro ponto) */
  function ladraoFicha(partes, lo, A, B, frente, q) {
    var j = frente ? 0 : A.length / 2, a = A[j], b = B[j], p = [0, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], n = nrm([0, Math.abs(b[2] - a[2]), Math.abs(a[1] - b[1]) * (frente ? -1 : 1)]), seg = q.N > 20 ? 16 : 8, f = parte("ladrao", "Furo do ladrão", SOMBRA);
    torno(lo.m, [[0.0135, -0.002], [0.0135, 0.0008], [0.0105, 0.0024], [0.0078, 0.0024]], seg, { c: p, eixo: n });
    torno(f.m, [[0.0078, 0], [0.0072, 0.0008]], seg, { c: [0, p[1] + n[1] * 0.0022, p[2] + n[2] * 0.0022], eixo: n });
    partes.push(f);
  }
  /* o alto da malha em (x, z): o furo da torneira assenta na louça de verdade, mesmo com o alto inclinado para a parede */
  function altoEm(m, x, z) {
    var v = m.v, f = m.f, k, y = -1e9;
    for (k = 0; k < f.length; k += 3) {
      var a = f[k] * 3, b = f[k + 1] * 3, c = f[k + 2] * 3, dt = (v[b + 2] - v[c + 2]) * (v[a] - v[c]) + (v[c] - v[b]) * (v[a + 2] - v[c + 2]); if (Math.abs(dt) < 1e-12) continue;
      var r = ((v[b + 2] - v[c + 2]) * (x - v[c]) + (v[c] - v[b]) * (z - v[c + 2])) / dt, s = ((v[c + 2] - v[a + 2]) * (x - v[c]) + (v[a] - v[c]) * (z - v[c + 2])) / dt;
      if (r >= -1e-6 && s >= -1e-6 && r + s <= 1.000001) y = Math.max(y, r * v[a + 1] + s * v[b + 1] + (1 - r - s) * v[c + 1]);
    }
    return y > -1e8 ? y : null;
  }
  /* a coluna: o alto dela acompanha o fundo da louça, ponto a ponto */
  function colunaFicha(C0, D, P, q, o) {
    if (C0.metal) return colunaMetal(C0, D, P, q, o);
    /* a curva é alisada em mm: a fração da altura vira mm com uma coluna de 650, só para a conta; na suspensa, a frente (mais curta) vai para a mesma escala do fundo */
    var um = C0.s ? Math.max(C0.h[0], C0.h[1]) : 650, kf = C0.s ? um / C0.h[1] : um, kw = C0.s ? um / C0.h[0] : um, C = { pag: C0.pag, k: C0.k, pl: C0.pl, s: C0.s, h: C0.h };
    C.f = C0.f.map(function (p) { return [p[0] * kf, p[1]]; }); C.w = C0.w.map(function (p) { return [p[0] * kw, p[1]]; });
    C = formaLisa(C, o.nv);
    var M = Math.max(6, Math.round(o.M * 0.8)), cC = C.pl ? meioContorno(C.pl, M) : meiaSuper(C.k, M), col, an = [], k;
    col = parte("coluna", C.s ? "Coluna suspensa" : "Coluna", LOUCA);
    var z0 = o.zW + (C.s ? 0.0005 : num(D.cd, 100) * o.sr), topo = C.s ? 0 : um;
    function seca(u, ins) { return anelMeio(cC, 0, naAltura(C.w, u) * 0.001 - ins, z0 + (C.s ? 0 : ins), z0 + naAltura(C.f, u) * 0.001 - ins); }
    var T = seca(topo, 0), yb = 1e9;
    T = T.map(function (p) { var h = altFundo(o.fora, p[0], p[2]); if (h == null) h = o.yB; yb = Math.min(yb, h); return [p[0], h + 0.003, p[2]]; });
    /* ⚠ o ponto encostado na parede fica sobre a aresta do anel: sem isto um lado subia e o outro não */
    for (k = 1; k < M; k++) { var h2 = Math.min(T[k][1], T[2 * M - k][1]); T[k][1] = T[2 * M - k][1] = h2; }
    /* ⚠ a tampa do alto desce para baixo do fundo da louça: na altura do encaixe ela aparecia DENTRO da cuba */
    var Tb = reduz(T, 0.86).map(function (p) { return [p[0], Math.min(o.yB, yb) - 0.004, p[2]]; });
    var hs = alturas([C.f, C.w], 0, um, [13, 28, 90][o.nv], []);
    if (C.s) {
      an = [Tb, T]; yb -= 0.004;
      hs.forEach(function (u) {
        if (u <= 0) { an.push(seca(0, 0).map(function (p) { return [p[0], yb, p[2]]; })); return; }
        var a = seca(u, 0), zf = z0 + naAltura(C.f, u) * 0.001;
        an.push(a.map(function (p) { var kz = cl((p[2] - z0) / (zf - z0), 0, 1); return [p[0], yb - u / um * (C.h[0] + (C.h[1] - C.h[0]) * kz) * 0.001, p[2]]; }));
      });
      an.reverse(); an[0] = Q(an[0], false);
    } else {
      yb -= 0.004;
      an.push(Q(seca(0, 0.002), true));
      hs.forEach(function (u) { var a = seca(u, 0), h = u <= 0 ? 0.003 : u / um * yb; an.push(a.map(function (p) { return [p[0], h, p[2]]; })); });
      an.push(T, Tb);
    }
    loft(col.m, an);
    return [col];
  }
  /* pernas e toalheiro de metal (Celite 58903): duas pernas com pé, a travessa entre elas e a barra de toalha de cada lado */
  function colunaMetal(C, D, P, q, o) {
    var m = parte("coluna", "Toalheiro com pernas de metal", CROMO), zp = o.zW + C.perna[0] * o.sr, xp = C.perna[1] * o.sx, r = C.perna[2] * 0.001, ya = o.y(100), yt = o.y(C.trav[0]), b = C.barra, n = Math.max(6, q.n - 5);
    [-1, 1].forEach(function (s) {
      torno(m.m, [[C.pe[0] * 0.001, 0], [C.pe[0] * 0.001, 0.004], [r + 0.003, C.pe[1] * 0.001], [r, C.pe[1] * 0.001 + 0.002], [r, ya + 0.004]], n, { c: [s * xp, 0, zp] });
      torno(m.m, [[r + 0.004, -0.011], [r + 0.0055, -0.009], [r + 0.0055, 0.009], [r + 0.004, 0.011]], n, { c: [s * xp, yt, zp] });
      var x0 = P.W / 2 - 0.006, x1 = b[2] * o.sx, z0 = o.zW + b[0] * o.sr, z1 = o.zW + b[1] * o.sr, yb = o.y(b[3]), y0 = o.y(94);
      tubo(m.m, [[s * x0, y0, z0], [s * (x0 + 0.012), y0, z0], [s * x1, yb, z0], [s * x1, yb, z1], [s * (x0 + 0.012), y0, z1], [s * x0, y0, z1]], b[4] * 0.001, Math.max(6, n - 4), { rc: 0.012, arco: q.arco });
    });
    tubo(m.m, [[-xp, yt, zp], [xp, yt, zp]], C.trav[1] * 0.001, n, { rc: 0 });
    return [m];
  }
  /* o painel do oratório (Celite 04038): a concha no alto, as duas pilastras e o furo da torneira (proporção da foto e da vista de frente) */
  function painelOratorio(m, D, o) {
    var i, n = o.nv === 0 ? 7 : 3, y0 = o.y(-420), R = 0.082, k = o.nv === 0 ? 8 : 5;
    for (i = 0; i < n; i++) {
      var a = (i / (n - 1) - 0.5) * Math.PI * 0.92, c = Math.cos(a), s = Math.sin(a), an = [];
      [[0.14, 0.006], [0.5, 0.016], [0.86, 0.021], [1, 0.012], [1.04, 0.003]].forEach(function (t) { var pts = [], j, g, l = R * t[0]; for (j = 0; j < k; j++) { g = TAU * j / k; var u = Math.cos(g) * t[1] * 0.72, w = Math.sin(g) * t[1] * 0.5; pts.push([(s * l + c * u), y0 + c * l - s * u, o.z + w]); } an.push(pts); });
      loft(m, an);
    }
    [-1, 1].forEach(function (s) { [[158, 9], [136, 5]].forEach(function (p) { if (o.nv < 2) tubo(m, [[s * p[0] * o.sx, o.y(0), o.z - 0.001], [s * p[0] * o.sx, o.y(p[1] > 6 ? -372 : -400), o.z - 0.001]], p[1] * 0.001, Math.max(6, o.n - 6), { rc: 0 }); }); });
    /* volutas de cada lado da concha */
    if (o.nv === 0) [-1, 1].forEach(function (s) { torno(m, [[0.02, 0], [0.018, 0.007], [0.012, 0.004], [0.007, 0.009], [0, 0.01]], 12, { c: [s * 138 * o.sx, o.y(-392), o.z - 0.001], eixo: [0, 0, 1] }); });
  }
  /* torneira de PAREDE: canopla, cano saindo da parede com a ponta para baixo sobre a cuba e a manopla junto à parede */
  function torneiraParede(m, x, y, zW, zPonta, q) {
    /* sai do PONTO DE ÁGUA (x) e a bica vai até o eixo da louça: desenhada no eixo, o toco do engate sobrava solto ao lado */
    canopla(m, [x, y, zW], [0, 0, 1], 0.028, 0.008, q.n);
    tubo(m, [[x, y, zW], [x, y, zW + 0.035], [0, y, zPonta], [0, y - 0.035, zPonta + 0.004]], 0.011, Math.max(8, q.n - 4), { rc: 0.022, arco: q.arco });
    torno(m, [[0.012, 0], [0.012, 0.022], [0.008, 0.026], [0, 0.027]], q.n, { c: [x, y, zW + 0.025], eixo: [0, 1, 0] });
    return m;
  }
  function geoLavatorio(P, q) {
    var ficha = P.des > 0 && LFM() ? LFM().lav(P.des) : null;
    if (ficha) return geoLavatorioFicha(ficha, P, q);
    var W = P.W, A = P.P, Hb = P.Hb, Hc = P.Hc, zW = -A / 2, partes = [], lo = parte("louca", "Lavatório", LOUCA);
    var b = baciaLav(lo.m, W, A, Hb, Hc, zW, q);
    /* costas altas (Celite 04038, lavatório oratório): painel na parede, do pé da bacia para cima, com o topo arredondado */
    if (P.costas > 0.01) caixaRz(lo.m, { x0: -W * 0.45, x1: W * 0.45, y0: Hb - Hc, y1: Hb - Hc + P.costas, z0: zW + 0.001, z1: zW + 0.03, r: 0.01, rad: W * 0.4 }, q);
    partes.push(lo);
    /* semColuna (04/12/2026): o lavatório suspenso SEM coluna (a ra-lavatorio antiga: cuba na parede e sifão aparente embaixo).
       As famílias hid- não passam a chave e continuam com a coluna */
    if (!(P.semColuna > 0.5)) {
      var col = parte("coluna", P.suspenso > 0.5 ? "Coluna suspensa" : "Coluna", LOUCA);
      colunaLav(col.m, A, zW, b.y0 + 0.012, P.Rc, P.suspenso > 0.5, q, P.reta > 0.5);
      partes.push(col);
    }
    if (!(P.metais > 0.5)) furosLouca(partes, [[0, b.yFundo + 0.0005, b.zValv, 0.022], [0, Hb - 0.0004, zW + A * 0.13, 0.0175]], q);
    if (P.metais > 0.5) {
      /* ⚠ ponto de água ACIMA da borda = torneira de parede no desenho do fabricante (Celite 32036 a 1,10 m; 04038 a 1,075 m):
         com a torneira de mesa os engates subiam soltos por cima da louça */
      var naParede = P.Aa > Hb + 0.05;
      var mt = parte("metais", naParede ? "Torneira de parede, válvula e sifão" : "Misturador, válvula, sifão e engates", CROMO, true), zT = zW + A * 0.13;
      if (naParede) torneiraParede(mt.m, P.Af / 2, P.Aa, zW, b.zValv, q);
      else torneiraMesa(mt.m, [0, Hb, zT], 0.15, Math.max(0.09, b.zValv - zT + 0.03), q, true);
      valvulaEscoamento(mt.m, [0, b.yFundo + 0.004, b.zValv], 0.021, b.y0 - 0.02, q);
      raloValvula(partes, [0, b.yFundo + 0.004, b.zValv], 0.021, q);
      sifaoCopo(mt.m, [0, b.y0 - 0.02, b.zValv], [0, P.Ea, zW], q);
      if (!naParede) [-1, 1].forEach(function (s) {
        var px = s * P.Af / 2;
        registroAngulo(mt.m, [px, P.Aa, zW], q);
        engate(mt.m, [[px, P.Aa + 0.012, zW + 0.022], [px, P.Aa + 0.06, zW + 0.03], [s * 0.012, Hb - Hc * 0.6, zT], [s * 0.012, Hb - 0.02, zT]], q);
      });
      partes.push(mt);
    }
    return partes;
  }

  /* ---------- BANCADA DE PEDRA SOB A CUBA (pedido 247, 30/12/2026) ----------
     Tampo com o recorte da cuba, saia na frente e frontão no fundo. Só aparece com "Com_pedra" (desligado por padrão: projeto salvo não muda). Como a cuba assenta:
       de apoio     → pedra inteira, só o furo da válvula (Ø 45 mm, a conferir no gabarito)
       de sobrepor  → o recorte é o contorno da própria louça logo abaixo do tampo + 4 mm; a aba apoia na pedra
       por baixo    → o recorte é a BOCA do catálogo (NA_PEDRA, cotas do desenho) com a quina boleada, e a cuba desce para debaixo da pedra
       semiencaixe  → o recorte abre na frente e a pedra termina onde começa o bloco da frente da louça
     ⚠ A malha é UMA casca (tampo, fundo e paredes com os MESMOS vértices): caixas encostadas em volta do recorte deixavam junta em T e a peça saía aberta. */
  /* cubas de embutir POR BAIXO: boca [largura, profundidade] em mm lida do desenho "CUBAS DE EMBUTIR" do Catálogo Geral Celite (letras D × B) */
  var NA_PEDRA = { 10129: { rec: [320, 320], pag: 45 }, 76107: { rec: [460, 330], pag: 45 }, 76117: { rec: [445, 295], pag: 46 }, 10119: { rec: [350, 260], pag: 46 } };
  var pedrasReg = {};
  function registrarPedra(nome) {
    var A = global.BimAcabVis, M = global.MarmorariaDados, r = null;
    if (!A || !A.registrar || pedrasReg[nome]) return;
    pedrasReg[nome] = 1;
    if (A.porNome && A.porNome(nome)) return;
    ((M && M.pedras) || []).forEach(function (x) { if (!r && x.nome === nome) r = x.render; });
    A.registrar([{ id: "marm-" + String(nome).toLowerCase().replace(/[^a-z0-9]+/g, "-"), rotulo: nome, grupo: "pedra", cor: (r && r.cor) || "#cccccc", slug: (r && r.slug) || "", rug: (r && r.rug) || 0.2, met: 0 }]);
  }
  /* anel 3D [[x,y,z]…] → contorno em planta [[x,z]…] sem pontos repetidos, no sentido de área positiva */
  function plantaDe(anel) {
    var o = [];
    anel.forEach(function (p) { var u = o[o.length - 1]; if (!u || Math.abs(u[0] - p[0]) + Math.abs(u[1] - p[2]) > 0.0007) o.push([p[0], p[2]]); });
    if (o.length > 1 && Math.abs(o[0][0] - o[o.length - 1][0]) + Math.abs(o[0][1] - o[o.length - 1][1]) <= 0.0007) o.pop();
    return PF().chapa.virado(o);
  }
  function normaisPlanta(p) {
    var n = p.length;
    function u(a, b) { var x = b[0] - a[0], z = b[1] - a[1], L = Math.sqrt(x * x + z * z) || 1; return [x / L, z / L]; }
    return p.map(function (b, i) { var e1 = u(p[(i + n - 1) % n], b), e2 = u(b, p[(i + 1) % n]), x = e1[1] + e2[1], z = -e1[0] - e2[0], L = Math.sqrt(x * x + z * z) || 1; return [x / L, z / L]; });
  }
  /* laje de y = 0 a −E: aneis[0] = contorno, os demais = furos. desvio[k][i] = para onde o vértice i do anel k recua na quina boleada de cima (vetor de comprimento 1 ou nulo); r = raio */
  function lajeFurada(m, aneis, desvio, E, r) {
    var H = PF().chapa, niveis = r > 0 ? [[0, r], [-r * 0.29, r * 0.29], [-r, 0], [-E, 0]] : [[0, 0], [-E, 0]], ids = [], i, j, k, l;
    for (k = 0; k < aneis.length; k++) {
      ids.push([]);
      for (l = 0; l < niveis.length; l++) {
        var i0 = m.v.length / 3, a = aneis[k], d = desvio[k];
        for (i = 0; i < a.length; i++) { var o = d ? d[i] : null; m.v.push(a[i][0] + (o ? o[0] * niveis[l][1] : 0), niveis[l][0], a[i][1] + (o ? o[1] * niveis[l][1] : 0)); }
        ids[k].push(i0);
      }
    }
    [0, niveis.length - 1].forEach(function (nl) {
      var pts = [], id = [], listas = [];
      for (k = 0; k < aneis.length; k++) { var L = []; for (i = 0; i < aneis[k].length; i++) { var q = (ids[k][nl] + i) * 3; L.push(pts.length); pts.push([m.v[q], m.v[q + 2]]); id.push(ids[k][nl] + i); } listas.push(L); }
      H.triangular(pts, listas[0], listas.slice(1)).forEach(function (t) { if (nl) m.f.push(id[t[0]], id[t[1]], id[t[2]]); else m.f.push(id[t[0]], id[t[2]], id[t[1]]); });
    });
    for (k = 0; k < aneis.length; k++) for (l = 0; l + 1 < niveis.length; l++) for (i = 0; i < aneis[k].length; i++) {
      j = (i + 1) % aneis[k].length;
      var ti = ids[k][l] + i, tj = ids[k][l] + j, bi = ids[k][l + 1] + i, bj = ids[k][l + 1] + j;
      if (!k) m.f.push(ti, tj, bj, ti, bj, bi); else m.f.push(ti, bj, tj, ti, bi, bj);
    }
  }
  function caixaViva(m, x0, x1, y0, y1, z0, z1) {
    if (x1 - x0 < 0.002 || y1 - y0 < 0.002 || z1 - z0 < 0.002) return;
    var i = m.v.length / 3;
    m.v.push(x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1, x0, y1, z0, x1, y1, z0, x1, y1, z1, x0, y1, z1);
    [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2, 6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0].forEach(function (n) { m.f.push(i + n); });
  }
  function circuloPlanta(x, z, r, n) { var o = [], i; for (i = 0; i < n; i++) { var t = TAU * i / n; o.push([x + Math.cos(t) * r, z + Math.sin(t) * r]); } return o; }
  /* o = { modo: "a" apoio | "s" sobrepor | "b" por baixo | "m" semiencaixe, corte: contorno em planta (s, b), semi: {xm, zn, zf} (m), valvula: [x, z] (a), torneira: z do furo na pedra ou null,
     topo: altura da borda da louça (b) }. Devolve { desce: quanto a louça baixa, zt: z da torneira } */
  function bancadaDePedra(partes, P, o, q) {
    var E = cl(num(P.pdE, 0.02), 0.01, 0.06), F = Math.max(0, num(P.pdF, 0)), S = Math.max(0, num(P.pdS, 0)), perto = q.N > 20, r = P.pdB > 0.5 && perto ? Math.min(0.004, E * 0.4) : 0;
    var nome = String(P.pedraOutra || "").replace(/^\s+|\s+$/g, "") || String(P.pedra || "Branco Dallas"), z0 = -Math.max(num(P.Dp, 0), P.P / 2 + 0.02), z1 = z0 + cl(num(P.pdP, 0.55), 0.25, 1.2), hw = 0, frente = 0, i, zt = o.torneira;
    if (o.corte) o.corte.forEach(function (p) { hw = Math.max(hw, Math.abs(p[0])); frente = Math.max(frente, p[1]); });
    if (o.modo === "b") z1 = Math.max(z1, frente + 0.05);
    else if (o.modo === "m") { z1 = Math.max(o.semi.zn + 0.03, Math.min(z1, o.semi.zf)); hw = o.semi.xm; }
    else { z1 = Math.max(z1, P.P / 2 + 0.02); hw = Math.max(hw, num(P.W, P.L) / 2 - 0.01); }
    var comp = cl(num(P.pdC, 1.2), 0.3, 6), esq = num(P.pdX, 0) > 0 ? P.pdX : comp / 2, x0 = -esq, x1 = x0 + comp;
    x0 = Math.min(x0, -(hw + 0.03)); x1 = Math.max(x1, hw + 0.03);
    var cont = [[x0, z0], [x1, z0], [x1, z1]], frontal = [false, false, true];
    if (o.modo === "m") { cont.push([o.semi.xm, z1], [o.semi.xm, o.semi.zn], [-o.semi.xm, o.semi.zn], [-o.semi.xm, z1]); frontal.push(true, false, false, true); }
    cont.push([x0, z1]); frontal.push(true);
    var aneis = [cont], desvio = [frontal.map(function (f) { return f ? [0, -1] : null; })], nc = Math.max(12, q.n);
    if (o.modo === "s" || o.modo === "b") { aneis.push(o.corte); desvio.push(o.modo === "b" ? normaisPlanta(o.corte) : null); }
    else if (o.modo === "a") { aneis.push(circuloPlanta(o.valvula[0], o.valvula[1], 0.0225, nc)); desvio.push(null); }
    if (zt != null) {
      /* o furo da torneira fica à frente do frontão e atrás do recorte */
      zt = Math.max(zt, z0 + (F > 0 ? E : 0) + 0.022);
      var fundo = 1e9; if (o.corte) o.corte.forEach(function (p) { if (Math.abs(p[0]) < 0.03) fundo = Math.min(fundo, p[1]); });
      if (o.modo === "m") fundo = o.semi.zn;
      if (zt + 0.0175 < fundo - 0.004 && !(o.modo === "a" && Math.abs(zt - o.valvula[1]) < 0.045)) { aneis.push(circuloPlanta(0, zt, 0.0175, nc)); desvio.push(null); }
    }
    var pd = parte("pedra", "Bancada de pedra", nome, true);
    lajeFurada(pd.m, aneis, desvio, E, r);
    if (S > E + 0.005) {
      /* a saia desce da face de baixo do tampo até Saia_altura medida do TOPO, como no módulo de marmoraria */
      if (o.modo === "m") { caixaViva(pd.m, x0, -o.semi.xm, -S, -E, z1 - E, z1); caixaViva(pd.m, o.semi.xm, x1, -S, -E, z1 - E, z1); }
      else caixaViva(pd.m, x0, x1, -S, -E, z1 - E, z1);
    }
    if (F > 0.005) caixaViva(pd.m, x0, x1, 0, F, z0, z0 + E);
    for (i = 0; i < pd.m.v.length; i++) pd.m.v[i] = Math.round(pd.m.v[i] * 1e6) / 1e6;
    registrarPedra(nome);
    /* por baixo: a borda da louça encosta na face de baixo da pedra */
    var desce = o.modo === "b" ? o.topo + E : 0;
    if (desce) partes.forEach(function (p) { var v = p.m.v, k; for (k = 1; k < v.length; k += 3) v[k] -= desce; });
    vincarParte(pd, 15); pd.semSombra = true; pd.foto = false;   /* 15°: o tampo fica chapado; com mais, a quina boleada puxava a luz para dentro e apareciam os triângulos */
    partes.push(pd);
    return { desce: desce, zt: zt };
  }

  /* ---------- cuba (origem = superfície do tampo) ----------
     de apoio — Aloha 56086: oval A = 510 × B = 390, C = 125; parede quase reta (o pé recua 4,5 %), borda
     arredondada, deck da torneira no fundo (furo a E = 80 mm da borda), abertura deslocada para a frente. */
  function geoCuba(P, q) {
    var ficha = P.des > 0 && LFM() ? LFM().cuba(P.des) : null;
    if (ficha) return geoCubaFicha(ficha, P, q);
    var W = P.W, Pp = P.P, Hc = P.Hc, Ea = Math.max(P.Ea, 0.1), partes = [], lo = parte("louca", "Cuba", LOUCA), mod = Math.round(P.modelo || 0), N = q.N;
    /* retangular de apoio/semi-encaixe é de canto quase vivo (foto Celite 73073, 61068, 61077); a de embutir segue como era */
    var pp = P.ret > 0.5 ? (mod === 1 ? 4.5 : 9) : 2.15, zB = -Pp / 2, yb, yTopo, zv = 0, yF;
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
      var reta = P.ret > 0.5, Iv = R(yTopo, reta ? W / 2 - 0.022 : W * 0.41, Pp - (reta ? 0.022 : 0.032), 0.11, reta ? 8 : 2.1);
      var topo = R(yTopo, W / 2 - 0.008, Pp - 0.008, 0.008);
      topo = R(yTopo, W / 2 - 0.014, Pp - 0.014, 0.014);
      /* retangular (foto Celite 73073/61068/61077): paredes quase a prumo, borda fina e fundo interno reto — o perfil
         arredondado das ovais deixava a cuba quadrada com cara de bacia */
      if (reta) loft(lo.m, [Q(R(yb, W * 0.465, Pp * 0.965, Pp * 0.035), true), R(yb + 0.006, W * 0.478, Pp * 0.977, Pp * 0.023), R(yTopo - 0.006, W / 2, Pp, 0), R(yTopo - 0.002, W / 2 - 0.0015, Pp - 0.0015, 0.0015), topo,
        mistura(Iv, topo, -0.08, 0), mistura(reduz(Iv, 0.985), Iv, 0, -0.008), mistura(reduz(Iv, 0.95), Iv, 0, -(Hc - 0.02) * 0.6), mistura(reduz(Iv, 0.8), Iv, 0, -(Hc - 0.02) * 0.95), mistura(reduz(Iv, 0.22), Iv, 0, -(Hc - 0.018))]);
      else loft(lo.m, [Q(R(yb, W * 0.405, Pp * 0.91, Pp * 0.09), true), R(yb + 0.004, W * 0.432, Pp * 0.93, Pp * 0.07), R(yb + 0.018, W * 0.466, Pp * 0.965, Pp * 0.035), R(yb + Hc * 0.42, W * 0.497, Pp * 0.997, Pp * 0.003),
        R(yTopo - 0.03, W / 2, Pp, 0), R(yTopo - 0.012, W / 2 - 0.0015, Pp - 0.0015, 0.0015), R(yTopo - 0.004, W / 2 - 0.006, Pp - 0.006, 0.006), topo,
        mistura(Iv, topo, -0.08, 0), mistura(reduz(Iv, 0.98), Iv, 0, -0.01), mistura(reduz(Iv, 0.9), Iv, 0, -(Hc - 0.02) * 0.5), mistura(reduz(Iv, 0.55), Iv, 0, -(Hc - 0.02) * 0.92), mistura(reduz(Iv, 0.22), Iv, 0, -(Hc - 0.018))]);
      zv = centro(Iv)[2]; yF = yb + 0.018;
      if (!(P.metais > 0.5)) furosLouca(partes, [[0, yF + 0.0005, zv, 0.022]].concat(dy ? [] : [[0, yTopo - 0.0004, zB + Math.min(0.08, Pp * 0.2), 0.0175]]), q);
      if (!dy) ladrao(partes, lo, mistura(reduz(Iv, 0.98), Iv, 0, -0.01), mistura(reduz(Iv, 0.9), Iv, 0, -(Hc - 0.02) * 0.5), 0.45, q);
    }
    partes.push(lo);
    var pd = null, tz = null;
    if (P.pd > 0.5 && PF()) {
      var rec = NA_PEDRA[parseInt(P.cod, 10)], modo = rec ? "b" : (mod === 1 ? "s" : (mod === 2 ? "m" : "a")), corte = null;
      if (modo === "s") corte = plantaDe(R(0, W / 2 - 0.026, Pp - 0.026, 0.026));
      else if (modo === "b") {
        /* sem o desenho do código: a boca do catálogo como retângulo de canto redondo (cuba retangular) ou oval */
        var bw = rec.rec[0] / 2000, bp = rec.rec[1] / 1000;
        corte = plantaDe(sec(0, bw, Pp / 2 + bp / 2, Pp / 2 - bp / 2, { zW: zB, pF: P.ret > 0.5 ? 9 : 2.15, pB: P.ret > 0.5 ? 9 : 2.15 }, N));
      }
      pd = bancadaDePedra(partes, P, { modo: modo, corte: corte, semi: modo === "m" ? { xm: W * 0.45, zn: -Pp / 2 + 0.02, zf: Pp * 0.2 } : null, valvula: [0, zv], topo: yTopo,
        torneira: mod === 1 && !(P.parede > 0.5) ? (num(P.Dp, 0) > Pp / 2 ? Math.max(zB - 0.05, -num(P.Dp, 0) + 0.03) : zB - 0.05) : null }, q);
      tz = pd.zt; yF -= pd.desce; yb -= pd.desce;
    }
    if (P.metais > 0.5) {
      /* Lote 1b: a torneira de embutir ficava 5 cm atrás da cuba MESMO que isso a pusesse atrás da parede (cuba funda, Distancia_parede padrão): agora para 3 cm dentro da parede */
      var zT = mod === 1 ? (num(P.Dp, 0) > Pp / 2 ? Math.max(zB - 0.05, -num(P.Dp, 0) + 0.03) : zB - 0.05) : zB + Math.min(0.08, Pp * 0.2), yT = mod === 1 ? 0 : yTopo, alt = mod === 1 ? 0.18 : Math.max(0.16, Hc * 1.2);
      if (tz != null) zT = tz;
      metaisCuba(partes, P, { zB: zB, zT: zT, yT: yT, alt: alt, zv: zv, yF: yF, yb: yb }, q);
    }
    return partes;
  }
  /* ---------- cuba pela forma do próprio código (js/hidloucaforma.js: CUBAS) ----------
     A origem segue na SUPERFÍCIE DO TAMPO e a louça estica para as cotas do tipo. ⚠ O sistema não recorta o tampo: a cuba de embutir (que na obra fica por baixo da pedra)
     continua com a aba 8 mm acima dele, senão ela sumiria dentro da bancada. */
  /* vira as faces de f0 em diante quando a soma das normais das faces de `amostra` em diante não aponta para o lado `s` do eixo Y */
  function ladoY(m, f0, amostra, s) {
    var k, v = m.v, y = 0; for (k = amostra; k + 2 < m.f.length; k += 3) { var a = m.f[k] * 3, b = m.f[k + 1] * 3, c = m.f[k + 2] * 3; y += (v[b + 2] - v[a + 2]) * (v[c] - v[a]) - (v[b] - v[a]) * (v[c + 2] - v[a + 2]); }
    if (y * s < 0) for (k = f0; k + 2 < m.f.length; k += 3) { var t = m.f[k + 1]; m.f[k + 1] = m.f[k + 2]; m.f[k + 2] = t; }
  }
  function geoCubaFicha(D0, P, q) {
    var gira = !!D0.gira, W = gira ? P.P : P.W, A = gira ? P.W : P.P, nv = q.N > 20 ? 0 : (q.N > 12 ? 1 : 2), D = formaLisa(D0, nv), N = [56, 36, 14][nv], M = N / 2, partes = [], lo = parte("louca", "Cuba", LOUCA);
    var wT = maior(D.w, 1), sx = W / 2 / maior(D.r, 1), sw = W / 2 / wT, sr = A / maior(D.r, 0), sf = A / maior(D.f, 1), sy = P.Hc / D.C, zW = -A / 2, rb = 5, yc = Math.min(maior(D.f, 0), maior(D.w, 0)), wF = naAltura(D.w, yc), cR = meioContorno(D.r, M), cP = meiaSuper(D.k, M), i, k;
    function y(v) { return (D.tp - v) * sy; }
    function zd(d) { return zW + d * sr; }
    function plano(T, v, ins) { return anelMeio(meioContorno(T, M), y(v), maior(T, 1) * sx - ins, zd(menor(T, 0)) + ins, zd(maior(T, 0)) - ins); }
    function anel(v, ins) { var t = D.pr ? 1 : cl((naAltura(D.w, v) - wF) / (wT - wF), 0, 1); return anelMeio(D.pr ? cR : mistMeio(cP, cR, t * t * (3 - 2 * t)), y(v), naAltura(D.w, v) * sw - ins, zW + naAltura(D.t, v) * sr + ins, zW + naAltura(D.f, v) * sf - ins); }
    var fora = [], vs, an = [];   /* de baixo para cima */
    if (D.sc) {
      for (i = D.sc.length - 1; i >= 0; i--) { an.push(Q(plano(D.sc[i][1], D.sc[i][0], 0), true)); fora.push([D.sc[i][0], plano(D.sc[i][1], D.sc[i][0], 0)]); }
      vs = [D.sc[0][0] - 0.4, rb];
    } else vs = alturas([D.f, D.t, D.w], rb, yc, [9, 20, 46][nv], D.q || []).reverse();
    vs.forEach(function (v, j) { var a = anel(v, 0); fora.push([v, a]); an.push(Q(a, j === 0 || (D.q || []).indexOf(v) >= 0)); });
    function borda(v, ins) { return anel(rb, ins).map(function (p) { return [p[0], y(v), p[2]]; }); }
    /* quina boleada por fora e por dentro, em três passos de 30° */
    an.push(borda(2.5, 0.0007), borda(0.7, 0.0025), borda(0, rb * 0.001));
    var dp = 0, I, U, den = [], yi = yc - (D.bc ? 9 : 14), zu = zd(D.u), ult = 0;
    if (D.dk) { dp = D.dp; an.push(Q(plano(D.dk, 0, 0), true), plano(D.dk, dp, 0.0035)); }
    var rI = (function () { var m = 1e9, a = plano(D.i, dp, 0), b = an[an.length - 1].p || an[an.length - 1]; b.forEach(function (p, i) { if (Math.abs(p[2]) > 1e-6 && i === N / 2) m = a[i][2] - p[2]; }); return Math.max(0.0015, Math.min(num(D.ri, 5) * 0.001, m * 0.75)); })();
    I = plano(D.i, dp + rI * 1000, 0);
    if (nv < 2) an.push(plano(D.i, dp, -rI), plano(D.i, dp + rI * 134, -rI * 0.5), plano(D.i, dp + rI * 500, -rI * 0.134)); else an.push(plano(D.i, dp, 0));
    an.push(I);
    function foraEm(v) { for (var j = fora.length - 1; j > 1 && fora[j - 1][0] < v; j--); var a = fora[j], b = fora[j - 1]; return b[0] - a[0] < 0.01 ? b[1] : mistura(a[1], b[1], cl((v - a[0]) / (b[0] - a[0]), 0, 1), 0); }
    if (D.rp || D.cv) {
      var J;
      if (D.rp) {
        /* válvula oculta: o fundo sobe em rampa do pé da parede de trás até a borda da frente */
        var d0 = menor(D.rp, 0), fd = D.rp.filter(function (p) { return p[1] > 0 || p[0] > d0; }).map(function (p) { return [p[0], p[2]]; });
        J = plano(D.rp, 0, 0).map(function (p) { return [p[0], y(naAltura(fd, (p[2] - zW) / sr)), p[2]]; });
        if (nv < 2) an.push(mistura(I, J, 0.5, 0));
      } else {
        D.cv.forEach(function (c, i) { if (nv === 2 && i % 3) return; J = I.map(function (p) { return [p[0] * c[0], y(dp + (yi - dp) * c[1]), p[2] + (p[2] < 0 ? 1 : -1) * 0.004 * c[1]]; }); if (i < D.cv.length - 1) an.push(J); });
      }
      /* ⚠ meio milímetro de caída para o meio: na parede de trás, reta, os pontos do fundo ficavam em linha, a tira que o fecha saía com área zero e a malha abria ali */
      var xM = 0; J.forEach(function (p) { xM = Math.max(xM, Math.abs(p[0])); }); J.forEach(function (p) { p[1] -= 0.0005 * (1 - Math.abs(p[0]) / xM); });
      loft(lo.m, an.concat([J]), { fim: false });
      /* casca ainda aberta: o lado certo sai da tampa do pé (as últimas N faces), que olha para baixo; o fundo fecha de lado a lado */
      ladoY(lo.m, 0, lo.m.f.length - 3 * N, -1);
      var i0 = lo.m.v.length / 3, f0 = lo.m.f.length; J.forEach(function (p) { lo.m.v.push(p[0], p[1], p[2]); });
      for (i = 0; i < M; i++) { var a1 = i0 + i, a2 = i0 + i + 1, b1 = i0 + (N - i) % N, b2 = i0 + N - i - 1; lo.m.f.push(a1, b2, a2, a1, b1, b2); }
      ladoY(lo.m, f0, f0, 1);
    }
    if (D.rp) {
      var fr = parte("furos-louca", "Fresta da válvula oculta", SOMBRA), h = D.rp[1], xf = h[1] * sx * 0.985, zp = zd(h[0]), yp = y(h[2]), nT = nrm([0, zp - zd(menor(D.i, 0)), y(0) - yp]);
      function pf0(u, x, e) { return [x, yp + (y(0) - yp) * u + nT[1] * e, zp + (zd(menor(D.i, 0)) - zp) * u + nT[2] * e]; }
      [0.0012, 0.0004].forEach(function (e) { fr.m.v = fr.m.v.concat(pf0(0.004, -xf, e), pf0(0.004, xf, e), pf0(0.1, xf, e), pf0(0.1, -xf, e)); });
      fr.m.f = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6]; for (i = 0; i < 4; i++) { k = (i + 1) % 4; fr.m.f.push(i, i + 4, k, k, i + 4, k + 4); }
      partes.push(fr); yi = h[2]; zu = zp + 0.012;
    } else if (!D.cv) {
      U = []; for (i = 0; i < N; i++) { var g = TAU * i / N; U.push([Math.sin(g) * 0.033, 0, zu + Math.cos(g) * 0.033]); }
      var J2 = D.j ? plano(D.j, 0, 0) : null, pi = D.pi || [[0.012, 0.03], [0.05, 0.16], [0.13, 0.4], [0.28, 0.66], [0.52, 0.87], [0.8, 0.965]], pt = [];
      if (J2) { pi.forEach(function (p) { pt.push([I, J2, p[0], p[1] * D.jv]); }); pt.push([I, J2, 0.985, D.jv * 0.993], [J2, U, 0.05, D.jv + 0.012], [J2, U, 0.55, 0.985]); }
      else pi.forEach(function (p) { pt.push([I, U, p[0], p[1]]); });
      if (nv === 2) pt = pt.filter(function (p, j) { return J2 ? j === 0 || j === pt.length - 2 : j % 3 === 1; });
      pt.forEach(function (p) {
        /* ⚠ o poço começa onde a quina de dentro termina: contado da borda, com a quina larga (14 a 30 mm) a primeira fileira voltava para cima e a dobra desenhava um risco escuro em volta */
        var v0 = dp + rI * 1000, v = v0 + (yi - v0) * p[3], B = foraEm(v), t = J2 ? p[2] : Math.max(ult, p[2]), r;
        /* nunca menos de 7 mm de louça até a face de fora */
        for (;;) { r = mistura(p[0], p[1], t, 0); if (t >= 1 || r.every(function (u) { return dentroDe([u[0], u[2]], B, 0.007); })) break; t = Math.min(1, t + 0.03); }
        ult = t; den.push(r.map(function (u) { return [u[0], y(v), u[2]]; }));
      });
      loft(lo.m, an.concat(den, [U.map(function (u) { return [u[0], y(yi), u[2]]; })]));
    }
    partes.push(lo);
    if (D.C - yc > 5) torno(lo.m, [[(D.bc || [32])[0] * 0.001, -0.006], [(D.bc || [32])[0] * 0.001, 0], [(D.bc || [0, 30])[1] * 0.001, (D.C - yc) * sy]], q.n, { c: [0, y(yc), zu], eixo: [0, -1, 0] });
    if (D.ld && den.length > 1) ladraoFicha(partes, lo, den[num(D.la, 1)], den[num(D.la, 1) + 1] || den[1], D.ld === 2, q);
    /* a mesa no lado curto: a louça vira 90° e o fundo do desenho vai para a esquerda de quem usa */
    if (gira) partes.forEach(function (p) { var v = p.m.v, t; for (k = 0; k < v.length; k += 3) { t = v[k]; v[k] = v[k + 2]; v[k + 2] = -t; } });
    var xv = gira ? zu : 0, zv = gira ? 0 : zu, yF = y(yi), yT = y(D.dk ? dp : 0), zT = D.tn ? zd(D.tn[0]) : 0, pd = null, yb = y(D.C);
    var noTampo = -P.P / 2, zPedra = !D.tn && !(P.parede > 0.5) ? (num(P.Dp, 0) > P.P / 2 ? Math.max(noTampo - 0.05, -num(P.Dp, 0) + 0.03) : noTampo - 0.05) : null;
    if (P.pd > 0.5 && PF()) {
      var rec = NA_PEDRA[D0.cod], modo = rec ? "b" : (D.sc ? "m" : (D.tp < D.C ? "s" : "a")), corte = null, semi = null;
      if (modo === "s") corte = plantaDe(anel(D.tp + 0.004 / sy, -0.004));
      else if (modo === "b") {
        /* a BOCA do desenho do código, esticada para a cota exata do catálogo */
        var bc = plantaDe(plano(D.i, 0, 0)), ax = 1e9, bx = -1e9, az = 1e9, bz = -1e9;
        bc.forEach(function (p) { ax = Math.min(ax, p[0]); bx = Math.max(bx, p[0]); az = Math.min(az, p[1]); bz = Math.max(bz, p[1]); });
        var kx = rec.rec[0] * sx / (bx - ax), kz = rec.rec[1] * sr / (bz - az);
        corte = bc.map(function (p) { return [(p[0] - (ax + bx) / 2) * kx + (ax + bx) / 2, (p[1] - (az + bz) / 2) * kz + (az + bz) / 2]; });
      } else if (modo === "m") semi = { xm: D.sc[0][1][1][1] * sx + 0.004, zn: zd(D.sc[0][1][0][0]) - 0.004, zf: zd(D.sc[0][1][2][0]) };
      if (gira && corte) corte = PF().chapa.virado(corte.map(function (p) { return [p[1], -p[0]]; }));
      pd = bancadaDePedra(partes, P, { modo: modo, corte: corte, semi: semi, valvula: [xv, zv], topo: y(0), torneira: zPedra }, q);
      yF -= pd.desce; yb -= pd.desce;
    }
    if (!(P.metais > 0.5)) { if (!D.rp) furosLouca(partes, [[xv, yF + 0.0005, zv, 0.0215]].concat(D.tn && !D.fo ? [[0, yT + 0.0006, zT, 0.0175]] : []), q, SOMBRA); }
    else {
      /* sem furo na louça a torneira sai do TAMPO, atrás da cuba, com a bica acima da borda */
      var zB = -P.P / 2, tampo = !D.tn, zt = tampo ? (num(P.Dp, 0) > P.P / 2 ? Math.max(zB - 0.05, -num(P.Dp, 0) + 0.03) : zB - 0.05) : zT;
      if (tampo && pd && pd.zt != null) zt = pd.zt;
      metaisCuba(partes, P, { zB: zB, zT: zt, yT: tampo ? 0 : yT, alt: tampo ? Math.max(0.18, y(0) - (pd ? pd.desce : 0) + 0.13) : 0.16, zv: zv, xv: xv, yF: yF, yb: yb, oculta: !!D.rp }, q);
    }
    if (PF()) partes.forEach(function (p) { if (p.id === "louca") vincarParte(p, 40); else p.semSombra = true; });
    return partes;
  }
  /* torneira, válvula e sifão da cuba. o = { zB fundo, zT/yT pé da torneira, alt altura da bica, zv/xv válvula, yF fundo por dentro, yb pé da louça, oculta } */
  function metaisCuba(partes, P, o, q) {
    var mt = parte("metais", "Torneira, válvula e sifão", CROMO, true), zB = o.zB, zT = o.zT, yT = o.yT, alt = o.alt, zv = o.zv, xv = o.xv || 0, yF = o.yF, yb = o.yb, Pp = P.P, Ea = Math.max(P.Ea, 0.1);
    /* LOTE 3-5 (13/11/2026, cuba de apoio 2.800 → menos triângulos): a válvula fica no fundo da cuba e o corpo dela sob o tampo — o giro com
       menos faces (12 em vez de N) não muda a silhueta nas 3 vistas; a torneira (a peça que aparece) segue no nível de detalhe cheio */
    var qVal = { N: Math.min(q.N, 16), n: Math.min(q.n, 8), arco: Math.min(q.arco, 2), k: q.k, kv: q.kv }, qTor = { N: q.N, n: Math.min(q.n, 12), arco: Math.min(q.arco, 3), k: q.k, kv: q.kv, R: q.R };
    /* Torneira_de_parede (26/12/2026): a torneira desenhada sai da parede no ponto de água; antes ficava a de mesa mesmo assim */
    if (P.parede > 0.5) {
      var xF = num(P.Af, 0.2) / 2, yP = num(P.Aw, 0.22), zP = Math.min(zB - 0.02, -num(P.Dp, 0.275));
      torneiraParede(mt.m, xF, yP, zP, zv, qTor);
      /* misturador de parede: a água quente entra pelo outro ponto e encontra a mesma bica */
      if (P.quente > 0.5) { canopla(mt.m, [-xF, yP, zP], [0, 0, 1], 0.028, 0.008, qTor.n); tubo(mt.m, [[-xF, yP, zP], [-xF, yP, zP + 0.035], [0, yP, zv]], 0.011, Math.max(8, qTor.n - 4), { rc: 0.022, arco: qTor.arco }); }
    }
    else torneiraMesa(mt.m, [0, yT, zT], alt, Math.max(0.1, zv - zT + 0.02), qTor, true);
    if (o.oculta) torno(mt.m, [[0.021, -0.002], [0.021, 0.006], [0.016, 0.008], [0.016, 0.03]], qVal.n, { c: [xv, yb, zv], eixo: [0, -1, 0] });   /* a válvula escondida só aparece por baixo */
    else {
      valvulaEscoamento(mt.m, [xv, yF + 0.003, zv], 0.021, yb - 0.03, qVal);
      raloValvula(partes, [xv, yF + 0.003, zv], 0.021, q);
    }
    /* sifão de copo: a saída termina no CONECTOR de esgoto — N23 EMBUTIDO (26/10/2026): com a parede atrás (Distancia_parede além do
       fundo da cuba) a saída do sifão vai até a PAREDE, com a canopla (o tubo de saída do sifão entra no ponto de esgoto da parede);
       sem parede (ilha), no eixo (0, −Esgoto_abaixo_tampo, 0), como antes */
    var yE = -Ea, zc = zv + 0.05, naParede = num(P.Dp, 0) > Pp / 2, zS = naParede ? -num(P.Dp, 0) : 0;
    if (yb - 0.03 > yE + 0.07) {
      /* o sifão de copo e o tubo até ele ficam sob o tampo, à sombra da cuba: menos faces no giro (o orçamento de triângulos do gerador), a mesma forma e as mesmas cotas */
      var qSob = { N: q.N, n: Math.min(q.n, 10), arco: Math.min(q.arco, 2), k: q.k, kv: q.kv };
      tubo(mt.m, [[xv, yb - 0.03, zv], [xv, yE + 0.075, zv], [xv, yE + 0.06, zc]], 0.0155, qSob.n, { rc: 0.02, arco: qSob.arco });
      sifaoCopo(mt.m, [xv, yE + 0.06, zc], [0, yE, zS], qSob, !naParede);
    } else tubo(mt.m, [[xv, yb - 0.03, zv], [xv, yE, zv], [0, yE, zS]], 0.0155, q.n, { rc: 0.02, arco: q.arco });
    partes.push(mt);
  }

  /* ---------- tanque — Celite G Builders 51264 (+ coluna 51203) ----------
     A = 520 profundidade, B = 590 largura, C = 340 altura da cuba, D = 845 topo. Frontal: a cuba afina para
     baixo (fundo = 0,88 do topo), aba de 50 mm no topo; abas internas: laterais 6 %, frente 6 %, fundo 8 %;
     rampa de esfregar na frente (de 0,94·A no topo a 0,57·A no fundo); coluna afunila para o piso (0,46·B → 0,22·B). */
  /* ---------- tanques pelo desenho de cada código (js/hidloucaforma.js TANQUES), 30/12/2026 ---------- */
  function interp(t, h) {
    if (h <= t[0][0]) return t[0][1];
    for (var i = 1; i < t.length; i++) if (h <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (h - t[i - 1][0]) / (t[i][0] - t[i - 1][0]);
    return t[t.length - 1][1];
  }
  function geoTanqueFicha(D, P, q) {
    var W = P.W, A = P.P, H = P.H, sx = W * 1000 / D.B, sz = A * 1000 / D.A,   /* escala do desenho (mm) para a peça; o /1000 adiante volta a metro */
       C = D.C / 1000, aba = D.aba / 1000, zW = -A / 2, N = q.N, partes = [], lo = parte("louca", "Tanque", LOUCA);
    var y0 = H - C, hx = W / 2, IN = D.in, perto = q.N > 20;
    function S(y, hw, dF, dB, pF, pB, afB) { return sec(y, hw, dF, dB, { zW: zW, pF: pF, pB: pB, afB: afB || 0 }, N); }
    /* o bojo: a frente segue o perfil de lado e a largura o da vista de frente, do pé até a borda */
    var hs = {}, an = [];
    D.fr.concat(D.lado).forEach(function (p) { if (p[0] >= D.aba && p[0] <= D.C) hs[p[0]] = 1; });
    hs[D.aba] = 1; hs[D.C] = 1; hs[D.C - 12] = 1;
    Object.keys(hs).map(Number).sort(function (a, b) { return b - a; }).forEach(function (h) {
      var enc = h === D.C ? 10 : 0;   /* o pé do bojo boleado */
      an.push(S(H - h / 1000, interp(D.lado, h) * sx / 1000 - enc / 1000, interp(D.fr, h) * sz / 1000 - enc / 1000, 0.004, 4.5, 9));
    });
    an[0] = Q(an[0], true);
    var rim = interp(D.fr, 0) * sz / 1000;
    an.push(Q(S(H - aba + 0.003, hx - 0.004, rim - 0.004, 0.001, 5, 12), true), S(H - aba + 0.008, hx, rim, 0, 5, 12), S(H - 0.008, hx, rim + 0.001, 0, 5, 12), S(H - 0.002, hx - 0.003, rim - 0.003, 0.002, 5, 12), Q(S(H, hx - 0.009, rim - 0.009, 0.006, 5, 12), true));
    /* a bacia: borda, a parede da frente desce pela rampa do esfregador até o fundo */
    var hf = IN.hf * sx / 1000, hb = IN.hb * sx / 1000, afB = 1 - hb / hf, db = IN.db * sz / 1000, df = IN.df * sz / 1000, pB = IN.rb ? 2.6 : 5, fundo = D.C - 45;
    /* a frente por dentro segue a de fora (20 mm de parede): a rampa do esfregador é o próprio perfil de lado, e não atravessa a louça */
    function dentro(h) { return Math.min(IN.df, interp(D.fr, h) - 20); }
    /* a bacia passa pelos mesmos joelhos do perfil de fora: entre eles a parede é reta, e o friso assenta nela */
    var hr = {}; [0, 8, 25, 50, 90, 150, 210, 260].concat(D.fr.map(function (p) { return p[0]; })).forEach(function (h) { if (h < fundo - 25) hr[h] = 1; });
    var alturas = Object.keys(hr).map(Number).sort(function (a, b) { return a - b; }).concat([fundo - 14, fundo]);
    var rampa = alturas.map(function (h) { return [h, h ? dentro(h) - (h >= fundo ? 25 : 0) : IN.df + 4]; });
    rampa.forEach(function (r, i) {
      var h = r[0], ult = i === rampa.length - 1, meia = Math.min(IN.hf, interp(D.lado, h) - 20) * sx / 1000 - (ult ? 0.014 : 0);
      an.push(S(H - h / 1000, meia + (i ? 0 : 0.005), r[1] * sz / 1000, db + (ult ? 0.012 : (i ? 0 : -0.005)), 5, pB, afB));
    });
    loft(lo.m, an);
    partes.push(lo);
    /* frisos do esfregador, assentados na rampa */
    var es = parte("esfregador", "Esfregador", LOUCA), nf = perto ? D.es[2] : Math.ceil(D.es[2] / 2), i, j;
    /* cada friso na distância da parede que o desenho de cima mostra (es = [d0, d1, n]); a altura sai da própria rampa */
    function altura(d) {
      var k = 1; while (k < rampa.length - 2 && rampa[k][1] > d) k++;
      var p = rampa[k - 1], s = rampa[k];
      return p[0] + (s[0] - p[0]) * Math.max(0, Math.min(1, (p[1] - d) / (p[1] - s[1] || 1)));
    }
    var d0 = D.es[0], d1 = Math.min(D.es[1], rampa[0][1] - 8);
    for (i = 0; i < nf; i++) {
      var d = d0 + (d1 - d0) * i / Math.max(1, nf - 1), h = altura(d), larg = Math.min(IN.hf, interp(D.lado, h) - 20) * sx / 1000 * 0.72, zz = zW + (d - 1) * sz / 1000;
      tubo(es.m, [[-larg, H - h / 1000, zz - 0.008], [-larg * 0.55, H - h / 1000, zz], [larg * 0.55, H - h / 1000, zz], [larg, H - h / 1000, zz - 0.008]], 0.0042, perto ? 8 : 5, { rc: 0 });
    }
    partes.push(es);
    /* a chapa de fixação atrás, na largura toda, com os furos dos parafusos */
    caixaR(lo.m, { x0: -hx + 0.006, x1: hx - 0.006, y0: y0, y1: H - aba + 0.004, z0: zW, z1: zW + 0.024, r: 0.006, rad: 0.008 }, q);
    var fx = parte("furos-fixacao", "Furos de fixação", ESCURO), xf = hx - 0.028;
    [-1, 1].forEach(function (s) { torno(fx.m, [[0.007, 0], [0.006, 0.001]], perto ? 16 : 8, { c: [s * xf, y0 + 0.045, zW + 0.0242], eixo: [0, 0, 1] }); });
    partes.push(fx);
    var zr = zW + D.ralo * sz / 1000, yf = H - fundo / 1000, fur = D.furos, xT = fur ? fur[1] * sx / 1000 : 0, zT = fur ? zW + fur[0] / 1000 : 0;
    if (D.col) {
      var col = parte("coluna", "Coluna", LOUCA), cf = D.col.fr, cw = D.col.hw, tr = D.col.tras * sz / 1000;
      function CL(y, t) { return S(y, (cw[1] + (cw[0] - cw[1]) * t) * sx / 1000, (cf[1] + (cf[0] - cf[1]) * t) * sz / 1000, tr, 3, 8); }
      loft(col.m, [Q(CL(0, 0), true), CL(0.012, 0.012 / y0), CL(y0 * 0.5, 0.5), CL(y0 + 0.004, 1)]);
      partes.push(col);
    }
    if (P.metais > 0.5) {
      var mt = parte("metais", fur ? "Torneira e válvula" : "Válvula", CROMO, true);
      if (fur) torneiraMesa(mt.m, [-xT, H, zT], 0.1, 0.14, q, true);
      if (fur) furosLouca(partes, [[xT, H - 0.0004, zT, 0.0175]], q);
      valvulaEscoamento(mt.m, [0, yf + 0.002, zr], 0.022, y0 - 0.03, q);
      tubo(mt.m, [[0, y0 - 0.03, zr], [0, 0.06, zr], [0, 0.025, zW + 0.03], [0, 0.025, zW]], 0.02, q.n, { rc: 0.04, arco: q.arco });
      partes.push(mt);
    } else if (fur) furosLouca(partes, [[-xT, H - 0.0004, zT, 0.0175], [xT, H - 0.0004, zT, 0.0175]], q);
    return partes;
  }
  function geoTanque(P, q) {
    var ficha = P.des > 0 && LFM() ? LFM().tanque(P.des) : null;
    if (ficha) return geoTanqueFicha(ficha, P, q);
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

  /* ---------- mictório 08280 pela ficha (30/12/2026) ----------
     Cotas e contornos lidos nas três vistas do desenho vetorial da pág. 52 do catálogo Celite (ampliado a 900 dpi): de frente (meias larguras pela altura), de lado
     (distância da parede) e de cima (arco do lábio). A, B e C são da tabela (315 × 345 × 565); o resto é medido no desenho. Unidades aqui: mm; y sobe da base da
     louça, d sai da parede. Os três furos do piso são os que a foto mostra (o desenho de cima marca nove). */
  var MIC = {
    borda: [[232, 321], [245, 248], [252, 219], [270, 191], [304, 163], [372, 136], [446, 116], [508, 100], [559, 89]],   /* de lado: a distância da borda pela altura */
    arco: [[0, 322], [60, 312],   /* o lábio desenhado fica 7 atrás deste arco: a ponta sai nos 315 da ficha */ [110, 282], [145, 245], [170, 198], [173, 190]]                                            /* de cima: o lábio recua dos lados */
  };
  function geoMictorioFicha(P, q) {
    var sx = P.W / 0.345, sy = P.H / 0.565, sz = P.P / 0.315, zW = -P.P / 2, partes = [], lo = parte("louca", "Mictório", LOUCA);   /* hid:ok geometria do desenho (B, C, A) */
    var M = Math.max(8, Math.round(q.N * 1.35)), perto = q.N > 20;
    function X(x) { return x * sx / 1000; } function Y(y) { return y * sy / 1000; } function Z(d) { return zW + d * sz / 1000; }
    /* a curva passa pelas cotas lidas (Catmull-Rom); nas pontas a vizinha é a espelhada, para o eixo não fazer bico */
    function macio(p) {
      var n = p.length, out = [], i, k;
      function V(i) { return i < 0 ? [-p[-i][0], p[-i][1]] : i >= n ? [-p[2 * n - 2 - i][0], p[2 * n - 2 - i][1]] : p[i]; }
      for (i = 0; i < n - 1; i++) for (k = 0; k < 4; k++) {
        var t = k / 4, a = V(i - 1), b = p[i], e = p[i + 1], g = V(i + 2), v = [0, 1].map(function (j) { return 0.5 * (2 * b[j] + (e[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * e[j] - g[j]) * t * t + (3 * b[j] - a[j] - 3 * e[j] + g[j]) * t * t * t); });
        out.push([Math.max(0, v[0]), v[1]]);
      }
      out.push(p[n - 1]);
      return out;
    }
    /* anel: a meia silhueta de frente (do topo ao pé), repartida por igual no comprimento e espelhada; d(x, y) dá a distância da parede */
    function anel(cotas, d) {
      var c = [0], i, j, pts = [], L, s, meia = macio(cotas);
      for (i = 1; i < meia.length; i++) c.push(c[i - 1] + Math.hypot(meia[i][0] - meia[i - 1][0], meia[i][1] - meia[i - 1][1]));
      L = c[c.length - 1];
      for (i = 0; i <= M; i++) {
        s = L * i / M; j = 1; while (j < meia.length - 1 && c[j] < s) j++;
        var u = (s - c[j - 1]) / (c[j] - c[j - 1] || 1);
        pts.push([meia[j - 1][0] + (meia[j][0] - meia[j - 1][0]) * u, meia[j - 1][1] + (meia[j][1] - meia[j - 1][1]) * u]);
      }
      var volta = [];
      for (i = 0; i <= M; i++) volta.push([-pts[i][0], pts[i][1]]);
      for (i = M - 1; i > 0; i--) volta.push(pts[i]);
      return volta.map(function (p) { return [X(p[0]), Y(p[1]), Z(typeof d === "function" ? d(Math.abs(p[0]), p[1]) : interp(d, p[1]))]; });
    }
    /* as seções de fora nunca passam à frente da borda (no canto do lábio elas dobrariam a face) */
    function atras(t, recuo) { return function (x, y) { return Math.min(interp(t, y), interp(MIC.borda, y) - recuo, interp(MIC.arco, x) - recuo); }; }
    function borda(recuo) { return function (x, y) { return Math.min(interp(MIC.borda, y), interp(MIC.arco, x)) - recuo; }; }
    function fundo(min, recuo) { return function (x, y) { return Math.max(interp(min, y), Math.min(interp(MIC.borda, y), interp(MIC.arco, x)) - recuo); }; }
    var labio = [[0, 557], [80, 556], [90, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [165, 262], [148, 247], [112, 237], [60, 232], [0, 230]];
    loft(lo.m, [
      /* por fora: das costas à silhueta mais larga e dela ao lábio */
      Q(anel([[0, 540], [70, 538], [95, 500], [115, 440], [135, 385], [150, 330], [152, 290], [140, 225], [112, 170], [60, 147], [0, 143]], [[143, 82], [200, 66], [260, 58], [350, 52], [450, 58], [540, 58]]), true),
      anel([[0, 553], [82, 552], [104, 507], [124, 449], [147, 392], [163, 334], [166, 293], [158, 245], [130, 185], [78, 150], [0, 144]], atras([[144, 160], [185, 108], [260, 75], [350, 66], [450, 72], [553, 70]], 40)),
      anel([[0, 559], [83, 558], [95, 540], [107, 507], [128, 449], [151, 392], [167, 334], [171, 293], [163, 253], [144, 218], [101, 172], [60, 155], [0, 149]], atras([[149, 228], [183, 205], [200, 165], [260, 145], [350, 110], [450, 92], [559, 76]], 24)),
      anel([[0, 558], [83, 557], [96, 538], [108, 507], [129, 449], [152, 392], [168, 334], [172, 293], [167, 262], [152, 232], [118, 205], [65, 188], [0, 183]], atras([[183, 276], [232, 290], [262, 200], [300, 150], [450, 106], [559, 80]], 12)),
      anel(labio, borda(7)),
      /* a crista da borda e a descida para dentro */
      anel([[0, 536], [74, 533], [96, 495], [116, 440], [137, 385], [152, 332], [155, 295], [148, 270], [130, 256], [100, 248], [55, 243], [0, 241]], borda(0)),
      anel([[0, 504], [66, 504], [78, 495], [100, 430], [121, 362], [136, 310], [134, 285], [118, 266], [90, 256], [50, 251], [0, 250]], borda(10)),
      anel([[0, 488], [55, 486], [80, 430], [102, 370], [118, 320], [114, 282], [95, 262], [60, 252], [0, 250]], fundo([[250, 150], [300, 100], [488, 72]], 55)),
      anel([[0, 455], [42, 450], [66, 400], [85, 340], [86, 292], [72, 265], [42, 253], [0, 250]], [[250, 150], [262, 120], [300, 90], [455, 70]]),
      anel([[0, 420], [30, 415], [45, 380], [55, 330], [50, 292], [34, 272], [0, 262]], [[262, 112], [300, 82], [420, 70]])
    ]);
    /* o colarinho do topo, encostado na parede, e a tomada de água em cima dele */
    caixaR(lo.m, { x0: X(-76), x1: X(76), y0: Y(524), y1: Y(558), z0: zW, z1: Z(80), r: 0.014, rad: 0.012 }, q);
    torno(lo.m, [[0.02, 0], [0.019, Y(6)], [0.013, Y(6)]], perto ? 16 : 8, { c: [0, Y(559), Z(46)] });
    /* o corpo do sifão, embaixo da concha, pelas vistas cotadas de lado e de frente (ficha p.52). ⚠ A largura só cresce até encontrar a
       concha (~179 mm) e o topo fica por dentro dela: com o topo mais estreito que o meio, o funil saía solto, com um degrau */
    var o = { zW: zW, pF: 2.4, pB: 8 };   /* [altura, meia largura, frente, costas]; em 143 fica o degrau das costas do desenho, e dali para cima elas entram na concha */
    var sif = [[0, 30, 134, 39], [8, 39, 157, 39], [32, 48, 178, 39], [75, 69, 189, 39], [117, 89, 198, 39], [143, 101, 207, 39], [144, 101, 207, 66], [160, 104, 208, 66], [172, 104, 204, 68], [188, 94, 150, 72]];
    loft(lo.m, sif.map(function (a, i) { var r = sec(Y(a[0]), X(a[1]), a[2] * sz / 1000, a[3] * sz / 1000, o, q.N); return i ? r : Q(r, true); }));
    partes.push(lo);
    var fm = parte("furos-louca", "Furos de escoamento", ESCURO);
    [-17, 0, 17].forEach(function (x) { torno(fm.m, [[0.0042, 0], [0.0036, 0.0012]], perto ? 10 : 6, { c: [X(x), Y(250.6), Z(182)] }); });
    if (perto) [-50, -31, -10, 10, 31, 50].forEach(function (x) { torno(fm.m, [[0.0032, 0], [0.0026, 0.001]], 8, { c: [X(x), Y(493), Z(interp(MIC.borda, 493) - 24)], eixo: [0, 0, 1] }); });   /* a lavagem, no alto da borda */
    partes.push(fm);
    return partes;
  }

  /* a válvula de descarga em cima e a saída de esgoto: os mesmos metais nas duas formas */
  function mictorioMetais(partes, P, q) {
    var H = P.H, zW = -P.P / 2;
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

  /* ---------- mictório — Celite 08280 ----------
     Largura 345, profundidade 315, altura 565 (D = 940 do topo ao piso). Frontal: topo estreito (0,41·L), o mais
     largo a 0,49·H, lábio a 0,41·H, sifão em "V" até 75 mm no pé. Lateral: capuz fino no alto, lábio na frente a
     0,41·H (= A), sifão atrás (0,59·A no pé). A concha abre num plano inclinado do alto (0,2·A) ao lábio (A). */
  function geoMictorio(P, q) {
    var W = P.W, A = P.P, H = P.H, zW = -A / 2, N = q.N, partes = [], lo = parte("louca", "Mictório", LOUCA);
    if (P.des === 8280) return mictorioMetais(geoMictorioFicha(P, q), P, q);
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
    return mictorioMetais(partes, P, q);
  }

  /* ---------- cubas e pia de inox Tramontina pela ficha técnica (30/12/2026) ----------
     Cotas em mm da página 2 de https://assets.tramontina.com.br/upload/tramon/imagens/TEC/<código>FIP001.pdf. O que a ficha não cota (raio do canto de fora, chanfro,
     recorte das torneiras, frisos) é proporção medida no desenho ou na foto da própria ficha. fl = aba de fora [L, P]; bocas = [cx, cz, L, P, raio]; dr = válvulas
     [x, z]; rv = raio do disco da válvula (4½" ou 3½"); nicho = recorte da pedra [L, P, raio]; z negativo = lado da parede. */
  var PIAS = {
    93041: { tipo: "apoio", fl: [1200, 525, 8], bocas: [[0, 15, 400, 340, 80]], dr: [[0, -40]], h: 130, rv: 45, pag: 2 },                  /* New Raggi 40: A=525, B=1200, C=400, D=340, E=600, G=222,5 */
    94024: { tipo: "baixo", fl: [590, 370, 95], bocas: [[0, 0, 560, 340, 80]], dr: [[0, -58]], h: 170, rv: 57, nicho: [550, 330, 75], pag: 2 },   /* Lavínia 56 BL: ralo a 112 da borda de trás */
    94007: { tipo: "baixo", fl: [540, 440, 0], chanfro: 30, bocas: [[0, 0, 500, 400, 12]], dr: [[0, -80]], h: 205, rv: 57, nicho: [500, 400, 12], pag: 2 },   /* Quadrum 50 U */
    93806: { tipo: "cima", fl: [685, 485, 22], bocas: [[0, 6, 600, 397, 70]], recorte: [53, 48, 111], torneiras: [[-35, -184], [35, -184]], dr: [[0, 25]], h: 203, rv: 57, nicho: [660, 460, 30], pag: 2 },   /* Morgana 60 FX */
    94032: { tipo: "baixo", fl: [780, 398, 130], bocas: [[-190, 0, 340, 340, 100], [190, 0, 340, 340, 100]], dr: [[-142, 0], [142, 0]], h: 145, rv: 57, nicho: [751, 369, 125], pag: 2 }   /* Isis 2C 34 B6 */
  };
  /* contorno de retângulo de canto redondo com pontos também nos lados retos; `rec` = [fundo, meia largura de baixo, meia largura de cima] do recorte das torneiras no lado da parede */
  function anelPia(y, cx, cz, hx, hz, r, k, ms, rec) {
    r = cl(r, 0.0004, Math.min(hx, hz));
    var o = [], cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]], c, i, a, x, z, t, m = rec ? ms * 3 : ms;
    for (c = 0; c < 4; c++) {
      var a0 = c * Math.PI / 2, ccx = cs[c][0] * (hx - r), ccz = cs[c][1] * (hz - r);
      for (i = 0; i <= k; i++) { a = a0 + (Math.PI / 2) * i / k; o.push([cx + ccx + r * Math.cos(a), y, cz + ccz + r * Math.sin(a)]); }
      var p = o[o.length - 1], d = cs[(c + 1) % 4], a1 = (c + 1) * Math.PI / 2, qx = cx + d[0] * (hx - r) + r * Math.cos(a1), qz = cz + d[1] * (hz - r) + r * Math.sin(a1), nm = c === 2 ? m : ms;
      for (i = 1; i <= nm; i++) {
        t = i / (nm + 1); x = p[0] + (qx - p[0]) * t; z = p[2] + (qz - p[2]) * t;
        if (rec && c === 2) { a = Math.abs(x - cx); z += rec[0] * (a <= rec[1] ? 1 : (a >= rec[2] ? 0 : (rec[2] - a) / (rec[2] - rec[1]))); }
        o.push([x, y, z]);
      }
    }
    return o;
  }
  /* cuba estampada: casca fechada de espessura `e`, da boca (em y0) ao furo da válvula, com o fundo em leve caimento */
  function cubaInox(m, b, y0, H, dr, rd, rec, e, q, dupla) {
    var k = q.N > 20 ? (dupla ? 4 : 6) : 2, ms = q.N > 20 ? (dupla ? 3 : 5) : 2,   /* a dupla leva duas: menos pontos para caber no teto de triângulos */
      cx = b[0], cz = b[1], hx = b[2] / 2, hz = b[3] / 2, r = b[4], fr = Math.min(0.03, H * 0.2, r);
    function A(y, rec2) { return anelPia(y, cx, cz, hx - rec2, hz - rec2, Math.max(r - rec2, Math.min(r, 0.012)), k, ms, rec); }
    function C(y) { return A(y, 0.009 + fr).map(function (p) { var x = p[0] - dr[0], z = p[2] - dr[1], L = Math.sqrt(x * x + z * z) || 1; return [dr[0] + x * rd / L, y, dr[1] + z * rd / L]; }); }
    var yb = y0 - H;
    function M(y) { var a = A(y, 0.009 + fr), c = C(y); return a.map(function (p, i) { return [(p[0] + c[i][0]) / 2, y, (p[2] + c[i][2]) / 2]; }); }
    /* o fundo é PLANO: com caimento, os triângulos do canto reto até o furo redondo apareciam como vincos em leque */
    /* o anel rente ao pé da parede (13 + fr) segura a luz do fundo: sem ele o arredondado puxava o sombreado em leque até o furo */
    var an = [A(y0, 0), A(y0 - 0.008, 0.004), A(yb + fr, 0.009), A(yb + fr * 0.35, 0.009 + fr * 0.3), A(yb, 0.009 + fr), A(yb, 0.013 + fr), M(yb), C(yb),
      C(yb - e), M(yb - e), A(yb - e, 0.009 + fr - e), A(yb + fr * 0.35 - e, 0.009 + fr * 0.3 - e), A(yb + fr - e, 0.009 - e), A(y0 - 0.008 - e, 0.004 - e), A(y0, -e)];
    loft(m, an, { fechado: true });
    return plantaDe(A(0, -e));
  }
  /* válvula de cesto da cozinha (foto Tramontina): aro largo, o cesto rebaixado com os furos escuros em coroa e o pino no meio */
  function cestoPia(partes, mt, c, r, yFim, q) {
    var perto = q.N > 20, f = parte("furos-valvula", "Furos da válvula", ESCURO, true), n = perto ? 24 : 12, i, a;
    torno(mt, [[r * 0.64, -0.007], [r * 0.7, -0.004], [r * 0.76, 0.0015], [r * 0.95, 0.0025], [r, 0], [r * 0.8, -0.008]], n, { c: c, fechado: true });   /* o aro, em anel: tampado ele cobria o cesto */
    torno(mt, [[r * 0.66, -0.006], [0.012, -0.0055], [0.01, 0.0015], [0, 0.0035]], n, { c: c });
    if (perto) for (i = 0; i < 12; i++) { a = i * Math.PI / 6; torno(f.m, [[r * 0.11, 0], [r * 0.1, 0.0008]], 8, { c: [c[0] + r * 0.45 * Math.cos(a), c[1] - 0.0054, c[2] + r * 0.45 * Math.sin(a)] }); }
    else torno(f.m, [[r * 0.55, 0], [r * 0.5, 0.0008]], 8, { c: [c[0], c[1] - 0.005, c[2]] });
    if (yFim < c[1] - 0.012) torno(mt, [[0.022, 0], [0.022, c[1] - 0.006 - yFim]], n, { c: [c[0], c[1] - 0.006, c[2]], eixo: [0, -1, 0] });
    partes.push(f);
  }
  /* friso em volta de um retângulo redondo (o rebordo estampado do inox) */
  function frisoPia(m, y, cx, cz, hx, hz, r, raio, q) {
    var a = anelRR(y, cx, cz, hx, hz, r, q.N > 20 ? 5 : 2); a.push(a[0].slice());
    tubo(m, a, raio, q.N > 20 ? 6 : 4, { rc: 0 });
  }
  function contornoPia(f, k) {
    var hx = f.fl[0] / 2000, hz = f.fl[1] / 2000, c = (f.chanfro || 0) / 1000;
    if (c) return PF().chapa.virado([[hx - c, -hz], [hx, -hz + c], [hx, hz - c], [hx - c, hz], [-hx + c, hz], [-hx, hz - c], [-hx, -hz + c], [-hx + c, -hz]]);
    return plantaDe(anelRR(0, 0, 0, hx, hz, f.fl[2] / 1000, k));
  }
  function geoPiaInox(f, P, q) {
    var partes = [], ix = parte("bancada", "Cuba de inox", INOX), e = 0.0012, perto = q.N > 20, H = f.h / 1000, hx = f.fl[0] / 2000, hz = f.fl[1] / 2000;
    var k = perto ? 7 : 2, cima = f.tipo === "cima", y0 = cima ? 0.0025 : 0, rec = f.recorte ? [f.recorte[0] / 1000, f.recorte[1] / 1000, f.recorte[2] / 1000] : null, desce = 0;
    var bocas = f.bocas.map(function (b) { return [b[0] / 1000, b[1] / 1000, b[2] / 1000, b[3] / 1000, b[4] / 1000]; });
    var dr = f.dr.map(function (d) { return [d[0] / 1000, d[1] / 1000]; }), rv = f.rv / 1000;
    var furos = bocas.map(function (b, i) { return cubaInox(ix.m, b, y0, H, dr[i], rv * 0.9, rec, e, q, bocas.length > 1); });
    var ext = contornoPia(f, k + 2);
    function laje(m, aneis, y, esp, boleada) {
      var t = Malha(), i, i0 = m.v.length / 3;
      lajeFurada(t, aneis, aneis.map(function (a, n) { return boleada && !n ? normaisPlanta(a) : null; }), esp, boleada && perto ? esp * 0.7 : 0);
      for (i = 0; i < t.v.length; i += 3) m.v.push(t.v[i], t.v[i + 1] + y, t.v[i + 2]);
      for (i = 0; i < t.f.length; i++) m.f.push(t.f[i] + i0);
    }
    if (f.tipo === "apoio") {
      /* pia inteiriça: moldura em y = 0, o rebaixo dos escorredores 4 mm abaixo, a saia da frente e das pontas e o espelho de 28 mm no fundo */
      var reb = plantaDe(anelRR(0, 0, 0, hx - 0.045, hz - 0.045, 0.03, k));
      laje(ix.m, [ext, reb], 0, 0.005, true);
      furos = bocas.map(function (b) { return plantaDe(anelPia(0, b[0], b[1], b[2] / 2 + e, b[3] / 2 + e, b[4] + e, perto ? 7 : 2, perto ? 6 : 2, null)); });
      laje(ix.m, [plantaDe(anelRR(0, 0, 0, hx - 0.043, hz - 0.043, 0.032, k))].concat(furos), -0.004, 0.0012, false);
      caixaViva(ix.m, -hx, hx, -0.035, -0.003, hz - 0.0015, hz);   /* proporção da foto: saia de 35 mm */
      caixaViva(ix.m, -hx, -hx + 0.0015, -0.035, -0.003, -hz, hz - 0.0015); caixaViva(ix.m, hx - 0.0015, hx, -0.035, -0.003, -hz, hz - 0.0015);
      caixaViva(ix.m, -hx, hx, -0.001, 0.028, -hz, -hz + 0.004);   /* espelho 28 mm (ficha) */
      var fr = parte("frisos", "Frisos do escorredor", INOX);
      [-1, 1].forEach(function (s) {   /* 7 frisos em leque de cada lado (proporção da foto): mais juntos do lado da cuba */
        for (var i = -3; i <= 3; i++) tubo(fr.m, [[s * 0.265, -0.0045, 0.012 + i * 0.043], [s * 0.525, -0.0045, 0.012 + i * 0.048]], 0.0038, perto ? 10 : 6, { rc: 0 });
        frisoPia(fr.m, -0.004, s * 0.395, 0.012, 0.155, 0.178, 0.05, 0.0025, q);
      });
      partes.push(ix, fr);
    } else {
      var aneis = [ext].concat(furos);
      if (f.torneiras) f.torneiras.forEach(function (t) { aneis.push(circuloPlanta(t[0] / 1000, t[1] / 1000, 0.0175, perto ? 16 : 8)); });
      laje(ix.m, aneis, y0, cima ? 0.0025 : 0.0012, cima);
      if (cima) frisoPia(ix.m, y0, 0, 0, hx - 0.012, hz - 0.012, f.fl[2] / 1000 - 0.008, 0.0028, q);
      partes.push(ix);
      if (bocas.length > 1) {   /* a cuba dupla: o rebordo em volta e os dois meios-círculos estampados entre as cubas (foto) */
        var fr2 = parte("frisos", "Rebordo estampado", INOX);
        frisoPia(fr2.m, y0, 0, 0, hx - 0.012, hz - 0.012, f.fl[2] / 1000 - 0.012, 0.0024, q);
        [-1, 1].forEach(function (s) {
          var u = [], i, n = perto ? 10 : 4, a;
          for (i = 0; i <= n; i++) { a = Math.PI * i / n; u.push([-0.022 * Math.cos(a), y0, s * (hz - 0.014 - 0.038 * Math.sin(a))]); }
          tubo(fr2.m, u, 0.0024, perto ? 8 : 4, { rc: 0 });
        });
        partes.push(fr2);
      }
    }
    vincarParte(ix, 35);
    if (P.pd > 0.5 && PF() && f.nicho) {
      var corte = plantaDe(anelRR(0, 0, 0, f.nicho[0] / 2000, f.nicho[1] / 2000, f.nicho[2] / 1000, perto ? 9 : 3));
      desce = bancadaDePedra(partes, P, { modo: cima ? "s" : "b", corte: corte, semi: null, valvula: [0, 0], topo: 0, torneira: null }, q).desce;
    }
    if (P.metais > 0.5) {
      var mt = parte("metais", dr.length > 1 ? "Válvulas" : "Válvula", CROMO, true), sf = parte("sifao", "Sifão sanfonado", BRANCO, true);
      var yv = y0 - H - desce + 0.001, yr = yv - 0.033, zp = -(P.Dp > 0 ? P.Dp : hz), yc = -H - 0.06;
      dr.forEach(function (d) { cestoPia(partes, mt.m, [d[0], yv + 0.0025, d[1]], rv, yr, q); });
      if (dr.length > 1) {
        dr.forEach(function (d) { tubo(sf.m, [[d[0], yr + 0.004, d[1]], [d[0], yr - 0.03, d[1]], [0, yr - 0.03, d[1]]], 0.02, perto ? 10 : 6, { rc: 0.02, arco: perto ? 5 : 2 }); });
        sifaoSanfonado(sf.m, [0, yr - 0.03, dr[0][1]], [0, yc, zp], q);
      } else sifaoSanfonado(sf.m, [dr[0][0], yr, dr[0][1]], [0, yc, zp], q);
      partes.push(mt, sf);
    }
    return partes;
  }

  /* ---------- pia de cozinha (bancada inox com cuba prensada) ---------- */
  function geoPia(P, q) {
    var ficha = PIAS[parseInt(P.cod, 10)]; if (ficha && PF()) return geoPiaInox(ficha, P, q);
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
  /* ---------- chuveiros Docol pelo desenho cotado (catálogo geral págs. 166 e 181 a 194), lote 39 ----------
     Origem = ponto de água (na parede, ou no forro quando é de teto). y = 0 é o eixo do braço; o crivo fica em y = -queda.
     Parede: z = 0 na parede e a borda do crivo no alcance. Teto: a peça é centrada no ponto e desce. */
  function chuvBicos(bk, y, z, meiaX, meiaZ, n, redondo) {
    var i, j, x, dz, p = 2 * Math.max(meiaX, meiaZ) / n;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      x = -meiaX + meiaX * 2 * (i + 0.5) / n; dz = -meiaZ + meiaZ * 2 * (j + 0.5) / n;
      if (redondo && x * x / (meiaX * meiaX) + dz * dz / (meiaZ * meiaZ) > 0.9) continue;
      torno(bk, [[Math.min(0.0032, p * 0.18), 0], [0.001, 0.0035]], 5, { c: [x, y, z + dz], eixo: [0, -1, 0] });
    }
  }
  function chuvBraco(mt, yc, zc, r, q) { tubo(mt, [[0, 0, 0.004], [0, 0, zc], [0, yc, zc]], r, q.n + 2, { rc: 0.045, arco: q.arco + 2, up: [1, 0, 0] }); }
  function chuvDocol(P, q) {
    var partes7 = null, n = Math.round(P.des), L = P.L, H = P.H, A = P.P, N = q.R, fino = q.N > 20, k;
    var cor = n === 12 ? "Plástico azul" : (n === 13 ? "Pintura automotiva vermelha" : (n === 14 ? "Equipamento preto" : (n === 15 ? "Equipamento verde" : CROMO)));
    var mt = parte("metais", "Braço e ducha", cor), fg = parte("canopla", "Flange de apoio", cor, true), cr = parte("crivo", "Face do crivo", PRETO), bk = parte("bicos", "Bicos do crivo", ESCURO);
    var R = L / 2, zc = A - R, yf = -H;
    /* cabeça quadrada de cantos retos (Square) ou redondos (Fiji): espessura e, centro em z */
    function placa(z, e, canto) {
      var t = Malha(), i0 = mt.m.v.length / 3, f0 = mt.m.f.length, i;
      loft(t, [anelRR(yf, 0, z, R - 0.003, R - 0.003, canto, 3), anelRR(yf + 0.003, 0, z, R, R, canto + 0.003, 3), anelRR(yf + e, 0, z, R, R, canto + 0.003, 3)]);
      for (i = 0; i < t.v.length; i++) mt.m.v.push(t.v[i]);
      for (i = 0; i < t.f.length; i++) mt.m.f.push(t.f[i] + i0);
      orientar(mt.m, f0);
      if (fino) chuvBicos(bk.m, yf - 0.0005, z, R * 0.86, R * 0.86, 9, false); else bloco(cr.m, -R * 0.86, R * 0.86, yf - 0.001, yf, z - R * 0.86, z + R * 0.86, null, 0);
    }
    function pescoco(z, y0, y1, r) { torno(mt.m, [[r, 0, 1], [r, (y1 - y0) * 0.45, 1], [r * 1.45, (y1 - y0) * 0.5, 1], [r * 1.45, (y1 - y0) * 0.8, 1], [r * 0.9, y1 - y0]], N, { c: [0, y1, z], eixo: [0, -1, 0] }); }
    /* cabeça de revolução inclinada: perfil [raio, distância da face para trás] */
    function cabeca(F, ang, perfil, rFace) {
      var a = [0, -Math.cos(ang), Math.sin(ang)], w = nrm(vx(a, [1, 0, 0])), h = perfil[0][1], p = sub(F, esc(a, h));
      torno(mt.m, perfil.map(function (s) { return [s[0], h - s[1]]; }), N, { c: p, eixo: a });
      torno(cr.m, [[rFace, -0.001], [rFace, 0.0012, 1], [0, 0.0026]], N, { c: F, eixo: a });
      if (fino) [[rFace * 0.3, 5], [rFace * 0.56, 10], [rFace * 0.82, 14]].forEach(function (an) {
        var j, t, c;
        for (j = 0; j < an[1]; j++) { t = TAU * j / an[1]; c = soma(F, soma(esc([1, 0, 0], an[0] * Math.cos(t)), esc(w, an[0] * Math.sin(t)))); torno(bk.m, [[0.0022, 0.0012], [0.001, 0.0042]], 5, { c: c, eixo: a }); }
      });
      return p;
    }
    function canoplaParede(r) { flange(fg.m, [0, 0, 0], [0, 0, 1], r, 0.014, N); }
    function canoplaTeto(r) { torno(fg.m, [[r, 0, 1], [r, 0.004, 1], [r * 0.6, 0.014]], N, { c: [0, 0, 0], eixo: [0, -1, 0] }); }
    if (n === 1) {   /* Square de parede: braço de seção quadrada 27,8 até 405, placa 210 */
      bloco(fg.m, -0.0535, 0.0535, -0.0535, 0.0535, 0, 0.008, null, 0.002);
      bloco(mt.m, -0.0139, 0.0139, -0.0139, 0.0139, 0.006, zc + 0.016, null, 0.002);
      pescoco(zc, yf + 0.012, -0.0139, 0.012); placa(zc, 0.012, 0.002);
    } else if (n === 2) {   /* Square de teto */
      bloco(fg.m, -0.0296, 0.0296, -0.016, 0, -0.0296, 0.0296, null, 0.002);
      pescoco(0, yf + 0.012, -0.015, 0.012); placa(0, 0.012, 0.002);
    } else if (n === 3 || n === 4) {   /* Bilbao: cúpula baixa Ø 220 com os bicos em cone */
      var z3 = n === 3 ? zc : 0, topo = yf + 0.040;
      if (n === 3) { canoplaParede(0.026); chuvBraco(mt.m, topo + 0.030, z3, 0.0105, q); } else { canoplaTeto(0.026); haste(mt.m, [0, -0.010, 0], [0, topo + 0.028, 0], 0.0105, q.n + 2); }
      torno(mt.m, [[0.011, 0, 1], [0.019, 0.002, 1], [0.019, 0.016, 1], [R * 0.45, 0.019], [R * 0.78, 0.026], [R, 0.036, 1], [R, 0.040, 1], [R * 0.94, 0.0405]], N, { c: [0, topo + 0.040 - 0.008, z3], eixo: [0, -1, 0] });
      torno(cr.m, [[R * 0.9, 0], [R * 0.9, 0.001, 1], [0, 0.002]], N, { c: [0, yf + 0.009, z3], eixo: [0, -1, 0] });
      for (k = 0; k < (fino ? 34 : 8); k++) { var rr = k < 6 ? R * 0.22 : (k < 18 ? R * 0.5 : R * 0.76), t = TAU * k / (k < 6 ? 6 : (k < 18 ? 12 : 16)); torno(bk.m, [[0.0045, 0], [0.001, 0.008]], 5, { c: [rr * Math.cos(t), yf + 0.008, z3 + rr * Math.sin(t)], eixo: [0, -1, 0] }); }
    } else if (n === 5 || n === 6) {   /* Fiji: placa 220 de cantos redondos, 15 de espessura */
      var z5 = n === 5 ? zc : 0;
      if (n === 5) { bloco(fg.m, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.012); chuvBraco(mt.m, yf + 0.040, z5, 0.0105, q); } else { canoplaTeto(0.026); haste(mt.m, [0, -0.010, 0], [0, yf + 0.030, 0], 0.0105, q.n + 2); }
      pescoco(z5, yf + 0.015, yf + 0.042, 0.011); placa(z5, 0.015, 0.035);
    } else if (n === 7) {   /* Technoshower: tambor Ø 122,8 na ponta do braço Ø 23,8, face preta */
      canoplaParede(0.025);
      haste(mt.m, [0, 0, 0.006], [0, 0, zc - R + 0.010], 0.0119, q.n + 4);
      var bo = parte("junta", "Junta", PRETO, false);
      torno(bo.m, [[0.0155, 0, 1], [0.0175, 0.008], [0.0155, 0.016, 1]], N, { c: [0, 0, zc - R - 0.008], eixo: [0, 0, 1] });
      torno(mt.m, [[R * 0.84, 0, 1], [R * 0.98, 0.006], [R, 0.018, 1], [R * 0.96, 0.019, 1], [R * 0.96, 0.021, 1], [R, 0.022, 1], [R * 0.96, 0.038], [R * 0.72, 0.0475], [R * 0.3, H - 0.001]], N, { c: [0, yf, zc], eixo: [0, 1, 0] });
      torno(cr.m, [[R * 0.8, -0.0008], [R * 0.8, 0.001, 1], [0, 0.002]], N, { c: [0, yf, zc], eixo: [0, -1, 0] });
      torno(mt.m, [[0.017, 0, 1], [0.017, 0.0015, 1], [0, 0.003]], N, { c: [0, yf - 0.0015, zc], eixo: [0, -1, 0] });
      if (fino) for (k = 0; k < 30; k++) torno(bk.m, [[0.0018, 0], [0.0008, 0.0028]], 5, { c: [R * 0.66 * Math.cos(TAU * k / 30), yf - 0.0015, zc + R * 0.66 * Math.sin(TAU * k / 30)], eixo: [0, -1, 0] });
      partes7 = bo;
    } else if (n === 8) {   /* Barcelona de parede: cabeça abaulada Ø 94,5 inclinada */
      canoplaParede(0.026);
      var p8 = cabeca([0, yf, zc], 0.34, [[R * 0.9, 0.040], [0.012, 0.040], [0.016, 0.034], [R * 0.55, 0.028], [R * 0.9, 0.019], [R, 0.010], [R * 0.93, 0.001]].reverse(), R * 0.72);
      chuvBraco(mt.m, p8[1] + 0.012, p8[2] - 0.004, 0.0105, q);
      torno(mt.m, [[0.0105, 0], [0.0145, 0.004, 1], [0.0145, 0.016, 1], [0.0105, 0.018]], N, { c: [0, p8[1] + 0.012, p8[2] - 0.004], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
    } else if (n === 9 || n === 10 || n === 17) {   /* de teto: Barcelona (abaulada), Clássico (sino) e BonnaDucha (copo) */
      canoplaTeto(0.02615);
      var perf = n === 9 ? [[R * 0.3, 0], [R * 0.72, 0.007], [R, 0.020], [R * 0.96, 0.028], [R * 0.6, 0.038], [0.014, 0.043]] :
        (n === 10 ? [[R * 0.9, 0], [R, 0.003], [R, 0.008], [R * 0.6, 0.014], [R * 0.36, 0.024], [0.0215, 0.038], [0.016, 0.044]] :
          [[R * 0.92, 0], [R, 0.004], [R, 0.020], [R * 0.72, 0.026], [R * 0.6, 0.040], [0.016, 0.046]]);
      var alt = perf[perf.length - 1][1];
      haste(mt.m, [0, -0.010, 0], [0, yf + alt - 0.001, 0], 0.0105, q.n + 2);
      torno(mt.m, [[0.0105, 0], [0.0155, 0.001, 1], [0.0155, 0.016, 1], [0.0105, 0.017]], N, { c: [0, yf + alt + 0.020, 0], eixo: [0, -1, 0] });
      cabeca([0, yf, 0], 0, perf, R * 0.82);
    } else if (n === 11 || n === 12 || n === 13 || n === 14 || n === 15) {   /* Lumina: peça única que abre em pá (126), de pescoço fino, e sobe na ponta */
      var t = Malha(), i0 = mt.m.v.length / 3, f0 = mt.m.f.length, est = [[0.003, 0.031, 0, 0.031], [0.014, 0.017, 0, 0.017], [0.045, 0.009, -0.002, 0.008], [0.125, 0.010, -0.008, 0.007], [0.195, 0.019, -0.006, 0.007], [0.252, 0.038, 0.004, 0.009], [0.302, 0.054, 0.016, 0.012], [0.331, R, 0.024, 0.017], [0.338, R * 0.96, 0.026, 0.014]];
      loft(t, est.map(function (s) { var an = [], j, u, c, sn; for (j = 0; j < 16; j++) { u = TAU * j / 16; c = Math.cos(u); sn = Math.sin(u); an.push([s[1] * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 0.7), s[2] + s[3] * (sn < 0 ? -1 : 1) * Math.pow(Math.abs(sn), 0.7), s[0]]); } return an; }));
      for (k = 0; k < t.v.length; k++) mt.m.v.push(t.v[k]);
      for (k = 0; k < t.f.length; k++) mt.m.f.push(t.f[k] + i0);
      orientar(mt.m, f0);
      var mold = parte("moldura", "Moldura do crivo", CROMO, false);
      /* ⚠ a face do crivo acompanha a subida da pá: placa reta aqui virava um tijolo pendurado */
      var yb = function (z) { return -0.007 + (z - 0.232) * 0.14; };
      var lamina = function (m, meiaX, z0, z1, cima, baixo) {
        var g = Malha(), v0 = m.v.length / 3, g0 = m.f.length, q2;
        loft(g, [z0, z1].map(function (z) { return [[meiaX, yb(z) + baixo, z], [meiaX, yb(z) + cima, z], [-meiaX, yb(z) + cima, z], [-meiaX, yb(z) + baixo, z]]; }));
        for (q2 = 0; q2 < g.v.length; q2++) m.v.push(g.v[q2]);
        for (q2 = 0; q2 < g.f.length; q2++) m.f.push(g.f[q2] + v0);
        orientar(m, g0);
      };
      lamina(mold.m, 0.043, 0.232, 0.320, 0.001, -0.005);
      lamina(cr.m, 0.037, 0.238, 0.314, -0.004, -0.007);
      if (fino) for (k = 0; k < 49; k++) { var bz = 0.245 + 0.062 * (k % 7) / 6; torno(bk.m, [[0.0024, 0], [0.001, 0.0025]], 5, { c: [-0.031 + 0.062 * Math.floor(k / 7) / 6, yb(bz) - 0.007, bz], eixo: [0, -1, 0] }); }
      partes7 = mold;
    } else if (n === 16) {   /* Tradicional de teto: anel recartilhado e o sino Ø 54 */
      canoplaTeto(0.026);
      haste(mt.m, [0, -0.010, 0], [0, yf + 0.058, 0], 0.0103, q.n + 2);
      torno(mt.m, [[0.0103, 0], [0.0165, 0.001, 1], [0.0165, 0.012, 1], [0.0120, 0.013]], N, { c: [0, yf + 0.070, 0], eixo: [0, -1, 0] });
      cabeca([0, yf, 0], 0, [[R * 0.82, 0], [R, 0.004], [R * 0.96, 0.018], [R * 0.66, 0.042], [0.014, 0.060]], R * 0.7);
    } else if (n === 18) {   /* Éden de parede: disco Ø 100 inclinado */
      canoplaParede(0.0263);
      var p18 = cabeca([0, yf, zc], 0.34, [[R * 0.9, 0], [R, 0.004], [R, 0.014], [R * 0.6, 0.019], [0.014, 0.025]], R * 0.84);
      chuvBraco(mt.m, p18[1] + 0.022, p18[2] - 0.008, 0.0103, q);
      torno(mt.m, [[0.0103, 0], [0.0142, 0.004, 1], [0.0142, 0.022, 1], [0.0103, 0.024]], N, { c: [0, p18[1] + 0.022, p18[2] - 0.008], eixo: [0, -Math.cos(0.34), Math.sin(0.34)] });
    } else if (n === 19) {   /* BonnaDucha de parede: braço reto de Ø 21 com o joelho na ponta e o copo Ø 65 a 30° */
      canoplaParede(0.0265);
      var p19 = cabeca([0, yf, zc], 0.52, [[R * 0.92, 0], [R, 0.004], [R, 0.018], [R * 0.72, 0.024], [R * 0.6, 0.038], [0.016, 0.044]], R * 0.82);
      tubo(mt.m, [[0, 0, 0.004], [0, 0, p19[2] - 0.022], [0, p19[1], p19[2]]], 0.0105, q.n + 2, { rc: 0.012, arco: q.arco + 1, up: [1, 0, 0] });
    } else {   /* 20: Alta Segurança, passante 200 a 300 mm: tubo G 1/2 com as porcas e o capuz Ø 56 na face de fora */
      var zf = A - 0.043;
      haste(mt.m, [0, 0, 0], [0, 0, zf], 0.0105, q.n + 4);
      [0.012, 0.020, zf - 0.205, zf - 0.197].forEach(function (z) { torno(mt.m, [[0.0105, 0], [0.020, 0.001, 1], [0.020, 0.005, 1], [0.0105, 0.006]], N, { c: [0, 0, z], eixo: [0, 0, 1] }); });
      bica(mt.m, [[0, 0, zf - 0.004], [0, -0.001, zf + 0.012], [0, -0.008, zf + 0.028], [0, -0.019, zf + 0.039], [0, -0.028, zf + 0.043]],
        [[R, R * 0.86], [R, R * 0.8], [R, R * 0.66], [R * 0.96, R * 0.45], [R * 0.82, R * 0.2]], 18, 2.4);
      cabeca([0, -0.031, zf + 0.024], -0.95, [[0.018, 0], [0.021, 0.004], [0.018, 0.008]], 0.016);
    }
    var partes = [mt, fg, cr, bk];
    if (partes7) partes.push(partes7);
    partes = partes.filter(function (p) { return p.m.f.length; });
    return ajustar(partes, L, H, A);
  }
  function geoChuveiro(P, q) {
    if (Math.round(num(P.des, 0)) > 0 && !(P.eletrico > 0.5)) return chuvDocol(P, q);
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
  /* o laço do flexível desce no máximo 0,42 m abaixo do ponto (28/12/2026): a escala da família também esticava a mangueira, e com o ponto a 0,50 do piso
     ela saía 8 cm ENTERRADA no corte e na elevação. O laço encurta só abaixo da porca; o conjunto cotado do catálogo não muda. */
  var LACO_MAX = 0.42, LACO_TOPO = 0.10;
  function lacoCurto(partes, fl) {
    var v = fl.m.v, mn = 0, i; for (i = 1; i < v.length; i += 3) if (v[i] < mn) mn = v[i];
    if (mn >= -LACO_MAX) return partes;
    var s = (LACO_MAX - LACO_TOPO) / (-mn - LACO_TOPO);
    for (i = 1; i < v.length; i += 3) if (v[i] < -LACO_TOPO) v[i] = -LACO_TOPO + (v[i] + LACO_TOPO) * s;
    return partes;
  }
  /* ---------- duchas higiênicas Docol pelo desenho cotado (catálogo geral págs. 19 a 44, 197 e 263 a 265), lote 40 ----------
     Conjunto: registro (canopla + corpo + o volante da linha) em x = 0, suporte com o gatilho em x = 125 mm (posição relativa de
     desenho: o catálogo não cota a distância entre os dois, ela é de instalação) e o flexível. A projeção do registro é a profundidade
     do tipo (P.P). g: gatilho "m" (metálico, linhas Arte e Luxo) ou "a" (ABS); gh: altura do gatilho; c: canopla quadrada ou redonda;
     cs: lado ou Ø; k: volante da linha; der: com derivação (saída extra em cima do registro). */
  var DUCHAS = [null,
    { g: "m", gh: 0.138, c: "q", cs: 0.0594, k: "sq", der: 1 }, { g: "m", gh: 0.1403, c: "q", cs: 0.059, k: "edge", der: 1 },
    { g: "m", gh: 0.1403, c: "q", cs: 0.0592, k: "cross", der: 1 }, { g: "m", gh: 0.1383, c: "q", cs: 0.0467, ch: 0.0592, k: "epic", der: 1 },
    { g: "m", gh: 0.1383, c: "q", cs: 0.0466, ch: 0.0592, k: "kira", der: 1 }, { g: "m", gh: 0.14, c: "q", cs: 0.06, k: "priori", der: 1 },
    { g: "m", gh: 0.167, c: "r", cs: 0.052, k: "prov", der: 1 }, { g: "m", gh: 0.154, c: "r", cs: 0.06, k: "astor", der: 1 },
    { g: "m", gh: 0.1669, c: "q", cs: 0.0592, k: "match", der: 1 }, { g: "m", gh: 0.1403, c: "r", cs: 0.059, k: "adhara", der: 1 },
    { g: "m", gh: 0.14, c: "q", cs: 0.0592, k: "stillo", der: 1 }, { g: "m", gh: 0.1669, c: "q", cs: 0.0592, k: "next", der: 1 },
    { g: "m", gh: 0.1403, c: "q", cs: 0.0592, k: "city", der: 1 }, { g: "m", gh: 0.138, c: "r", cs: 0.06, k: "loggica", der: 1 },
    { g: "m", gh: 0.138, c: "r", cs: 0.0595, k: "street", der: 1 }, { g: "m", gh: 0.138, c: "r", cs: 0.06, k: "triplus", der: 1 },
    /* 17 e 18: Itapema Bella (com derivação e só com registro) */
    { g: "a", gh: 0.1193, c: "r", cs: 0.0595, k: "itapema", der: 1 }, { g: "a", gh: 0.1043, c: "r", cs: 0.0526, k: "itapema", der: 0 },
    /* 19 e 20: Delicatta */
    { g: "a", gh: 0.1193, c: "r", cs: 0.0595, k: "delicatta", der: 1 }, { g: "a", gh: 0.1193, c: "r", cs: 0.052, k: "delicatta", der: 0 },
    /* 21 e 22: Riva; 23 e 24: Docolinova; 25 e 26: Trio (só registro / derivação) */
    { g: "a", gh: 0.1586, c: "r", cs: 0.0595, k: "riva", der: 1 }, { g: "a", gh: 0.1586, c: "r", cs: 0.052, k: "riva", der: 0 },
    { g: "a", gh: 0.1065, c: "r", cs: 0.0595, k: "inova", der: 1 }, { g: "a", gh: 0.1065, c: "r", cs: 0.0526, k: "inova", der: 0 },
    { g: "a", gh: 0.1513, c: "r", cs: 0.052, k: "trio", der: 0 }, { g: "a", gh: 0.1348, c: "r", cs: 0.0595, k: "trio", der: 1 },
    /* 27 e 28: Luxo com gatilho (cromada e dourada): sem registro, só a saída de parede Ø 52 */
    { g: "m", gh: 0.1383, c: "r", cs: 0.052, k: "" }, { g: "m", gh: 0.1383, c: "r", cs: 0.052, k: "", ouro: 1 },
    /* 29 a 31: DocolBrilho, Pertutti e Fiesta */
    { g: "a", gh: 0.158, c: "r", cs: 0.052, k: "brilho", der: 0 }, { g: "a", gh: 0.1586, c: "r", cs: 0.0587, k: "pertutti", der: 0 },
    { g: "a", gh: 0.158, c: "r", cs: 0.0526, k: "fiesta", der: 0 }];
  /* volante da linha na ponta do registro (z = zk, para a frente); devolve nada: a projeção de cada um está em DUCHA_VOL */
  var DUCHA_VOL = { sq: 0.018, edge: 0.021, cross: 0.013, epic: 0.021, kira: 0.019, priori: 0.016, prov: 0.018, astor: 0.030, match: 0.028,
    adhara: 0.0125, stillo: 0.017, next: 0.018, city: 0.0125, loggica: 0.038, street: 0.042, triplus: 0.053, itapema: 0.0434, delicatta: 0.028,
    riva: 0.0495, inova: 0.038, trio: 0.045, brilho: 0.061, pertutti: 0.049, fiesta: 0.0595 };
  function duchaVolante(m, k, zk, q) {
    var c = [0, 0, zk], f = [0, 0, 1];
    function cubo(r, h) { torno(m, [[r, 0, 1], [r, h - 0.002, 1], [r * 0.8, h]], 16, { c: c, eixo: f }); }
    /* alavanca chata descendo a partir do cubo */
    function chata(meia, desce, z0, z1, raio) { bloco(m, -meia, meia, -desce, 0.010, zk + z0, zk + z1, null, raio); }
    if (k === "sq") { bloco(m, -0.012, 0.012, -0.012, 0.012, zk - 0.001, zk + 0.012, null, 0.001); chata(0.009, 0.069, 0.010, 0.018, 0.001); }
    else if (k === "edge") { cubo(0.0125, 0.012); tubo(m, [[0, 0, zk + 0.004], [0, 0, zk + 0.012], [0, -0.070, zk + 0.012]], 0.0085, q.n, { rc: 0.010, arco: q.arco, up: [1, 0, 0] }); }
    else if (k === "cross") cruzQuatro(m, c, f, 0.034);
    else if (k === "epic") { cubo(0.015, 0.012); bica(m, [[0, 0.006, zk + 0.010], [0, -0.012, zk + 0.015], [0, -0.038, zk + 0.015], [0, -0.060, zk + 0.011]], [[0.012, 0.006], [0.0115, 0.0055], [0.010, 0.005], [0.007, 0.004]], 10, 3); }
    else if (k === "kira") { bloco(m, -0.012, 0.012, -0.012, 0.012, zk - 0.001, zk + 0.010, null, 0.004); chata(0.010, 0.060, 0.008, 0.019, 0.002); }
    else if (k === "priori") { cubo(0.015, 0.008); chata(0.014, 0.055, 0.004, 0.016, 0.008); }
    else if (k === "prov") { cubo(0.0125, 0.018); provAlavanca(m, [0, 0, zk + 0.009], [1, 0, 0], 0.048); }
    else if (k === "astor") astorDisco(m, c, f, 0.027, 0.030);
    else if (k === "match") { cubo(0.011, 0.020); matchVolante(m, c, f); }
    else if (k === "adhara") adharaCruz(m, c, f);
    else if (k === "stillo") { cubo(0.012, 0.010); chata(0.008, 0.056, 0.008, 0.017, 0.001); }
    else if (k === "next") { bloco(m, -0.012, 0.012, -0.012, 0.012, zk - 0.001, zk + 0.008, null, 0.0015); chata(0.020, 0.045, 0.006, 0.018, 0.002); }
    else if (k === "city") cityVolante(m, c, f);
    else if (k === "loggica") { cubo(0.0165, 0.032); haste(m, [0, 0, zk + 0.022], [0, -0.040, zk + 0.038], 0.0042, 8); }
    else if (k === "street") streetVolante(m, c, f);
    else if (k === "triplus") triplusVolante(m, c, f);
    else if (k === "itapema") itapemaVolante(m, c, f);
    else if (k === "delicatta") delicattaVolante(m, c, f);
    else if (k === "riva") rivaVolante(m, c, f);
    else if (k === "inova") inovaVolante(m, c, f);
    else if (k === "trio") trioVolante(m, c, f);
    else if (k === "brilho") brilhoVolante(m, c, f);
    else if (k === "pertutti") pertuttiVolanteLeve(m, c, f);
    else if (k === "fiesta") fiestaVolante(m, c, f);
  }
  function duchaDocol(P, q) {
    var t = DUCHAS[Math.round(P.des)], N = q.R, gx = 0.125, gz = 0.036, k;
    var cor = t.ouro ? LATAO : CROMO;
    var mt = parte("metais", "Registro, suporte e gatilho", cor), fl = parte("flexivel", "Flexível", cor, true), cv = parte("crivo", "Crivo do gatilho", ESCURO), ga = parte("gatilho", t.g === "a" ? "Gatilho (ABS)" : "Gatilho", t.g === "a" ? BRANCO : cor);
    var ys = -0.068, zo = 0.036, yo = -0.052;
    if (t.k) {
      var zk = Math.max(0.030, P.P - DUCHA_VOL[t.k]);
      zo = Math.min(0.036, zk - 0.012);
      if (t.c === "q") bloco(mt.m, -t.cs / 2, t.cs / 2, -(t.ch || t.cs) / 2, (t.ch || t.cs) / 2, 0, 0.012, null, t.ch ? 0.010 : 0.002);
      else flange(mt.m, [0, 0, 0], [0, 0, 1], t.cs / 2, 0.014, N);
      haste(mt.m, [0, 0, 0.010], [0, 0, zk + 0.002], 0.0132, q.n + 4);
      if (t.der) torno(mt.m, [[0.0095, 0], [0.0095, 0.016, 1], [0.0115, 0.017, 1], [0.0115, 0.027, 1], [0.008, 0.028]], q.n + 2, { c: [0, 0.006, zo], eixo: [0, 1, 0] });
      torno(mt.m, [[0.0105, 0], [0.0095, 0.022], [0.0095, 0.030, 1], [0.0112, 0.032, 1], [0.0112, 0.044, 1], [0.0085, 0.046]], q.n + 2, { c: [0, -0.008, zo], eixo: [0, -1, 0] });
      duchaVolante(mt.m, t.k, zk, q);
    } else {
      /* Luxo: só a saída de parede (avança 42,3 mm) com o cotovelo para baixo */
      zo = 0.030; yo = -0.040;
      flange(mt.m, [0, 0, 0], [0, 0, 1], t.cs / 2, 0.012, N);
      tubo(mt.m, [[0, 0, 0.008], [0, 0, zo], [0, yo, zo]], 0.011, q.n + 2, { rc: 0.012, arco: q.arco + 1, up: [1, 0, 0] });
      torno(mt.m, [[0.0112, 0], [0.0112, 0.012, 1], [0.0085, 0.014]], q.n + 2, { c: [0, yo, zo], eixo: [0, -1, 0] });
    }
    /* suporte de parede */
    torno(mt.m, [[0.0155, 0, 1], [0.0168, 0.0015], [0.0168, 0.005, 1], [0.009, 0.010], [0.0085, gz - 0.012]], q.n + 6, { c: [gx, -0.018, 0], eixo: [0, 0, 1] });
    torno(mt.m, [[0.0135, 0, 1], [0.0172, 0.002, 1], [0.0172, 0.020, 1], [0.0135, 0.022, 1]], q.n + 6, { c: [gx, -0.029, gz] });
    var d, c, face, w, p, ig = ga.m.v.length, ic = cv.m.v.length, im;
    if (t.g === "m") {
      /* gatilho metálico: cabo, pescoço e a cabeça com o crivo voltado para a frente (desenhado na altura de 138 e esticado para gh) */
      var s = t.gh / 0.138;
      torno(ga.m, [[0.0072, 0, 1], [0.0092, 0.003, 1], [0.0092, 0.014, 1], [0.0122, 0.018], [0.0118, 0.058], [0.0112, 0.096], [0.0122, 0.118], [0.0118, 0.126]], q.n + 6, { c: [gx, ys, gz] });
      d = nrm([0, 0.28, 1]); c = [gx, 0.064, gz - 0.008];
      torno(ga.m, [[0.0075, 0], [0.0128, 0.004], [0.0142, 0.014], [0.0158, 0.030], [0.0172, 0.040, 1], [0.0172, 0.045, 1], [0.0142, 0.046, 1], [0.0135, 0.0448]], q.n + 6, { c: c, eixo: d });
      face = soma(c, esc(d, 0.0448)); w = nrm(vx(d, [1, 0, 0]));
      torno(cv.m, [[0.0135, 0], [0.0135, 0.0008, 1], [0, 0.0016]], q.n + 6, { c: face, eixo: d });
      bica(ga.m, [[gx, 0.060, gz + 0.020], [gx, 0.052, gz + 0.029], [gx, 0.034, gz + 0.0305], [gx, 0.012, gz + 0.027], [gx, 0.000, gz + 0.0215]],
        [[0.0062, 0.004], [0.0058, 0.0034], [0.0052, 0.0028], [0.0048, 0.0026], [0.0028, 0.0016]], q.N > 20 ? 10 : 6, 2.6);
      for (k = ig + 1; k < ga.m.v.length; k += 3) ga.m.v[k] = ys + (ga.m.v[k] - ys) * s;
      for (k = ic + 1; k < cv.m.v.length; k += 3) cv.m.v[k] = ys + (cv.m.v[k] - ys) * s;
    } else {
      /* gatilho de ABS: cabo reto Ø 24, cabeça cilíndrica de 73,6 no topo e o gatilho curto por baixo dela */
      var yc = ys + t.gh - 0.0145;
      torno(mt.m, [[0.0085, 0, 1], [0.0112, 0.002, 1], [0.0112, 0.010, 1], [0.0095, 0.011]], q.n + 4, { c: [gx, ys - 0.004, gz] });
      torno(ga.m, [[0.0105, 0.006, 1], [0.012, 0.012], [0.012, t.gh - 0.030], [0.0128, t.gh - 0.018]], q.n + 6, { c: [gx, ys, gz] });
      d = nrm([0, 0.12, 1]); c = [gx, yc - 0.002, gz - 0.020];
      torno(ga.m, [[0.009, 0], [0.0135, 0.006, 1], [0.0128, 0.026], [0.0142, 0.040], [0.0142, 0.058, 1], [0.012, 0.059, 1], [0.0115, 0.0575]], q.n + 6, { c: c, eixo: d });
      face = soma(c, esc(d, 0.0578));
      torno(cv.m, [[0.0114, 0], [0.0114, 0.0008, 1], [0, 0.0016]], q.n + 6, { c: face, eixo: d });
      bica(ga.m, [[gx, yc - 0.010, gz + 0.012], [gx, yc - 0.022, gz + 0.022], [gx, yc - 0.040, gz + 0.022], [gx, yc - 0.050, gz + 0.015]],
        [[0.0058, 0.0034], [0.0052, 0.003], [0.0048, 0.0026], [0.0028, 0.0016]], q.N > 20 ? 10 : 6, 2.6);
      w = nrm(vx(d, [1, 0, 0]));
    }
    if (q.N > 20) for (k = 0; k < 13; k++) {
      var rr = k === 0 ? 0 : (k < 5 ? 0.0042 : 0.0082), a = k < 5 ? TAU * k / 4 : TAU * (k - 4) / 9;
      p = soma(face, soma([rr * Math.cos(a), 0, 0], esc(w, rr * Math.sin(a))));
      if (t.g === "m") p[1] = ys + (p[1] - ys) * (t.gh / 0.138);
      torno(mt.m, [[0.0014, 0.0006], [0.0006, 0.0028]], 5, { c: p, eixo: d });
    }
    /* flexível corrugado: do registro (ou da saída) ao pé do cabo, em laço */
    var cam = curva([[0, yo, zo], [-0.006, -0.16, 0.040], [-0.012, -0.30, 0.046], [0.035, -0.405, 0.050], [0.115, -0.40, 0.050], [0.168, -0.30, 0.046], [0.160, -0.17, 0.040], [gx, ys, gz]],
      q.N > 20 ? 0.0105 : (q.N > 12 ? 0.022 : 0.045));
    tubo(fl.m, cam, 0.0068, 6, { rc: 0, up: [0, 0, 1], raio: function (i) { return q.N > 20 && i % 2 ? 0.0050 : 0.0074; } });
    torno(fl.m, [[0.0085, 0], [0.0085, 0.016, 1], [0.0068, 0.018]], q.n, { c: [0, yo, zo], eixo: [0, -1, 0] });
    var partes = [mt, ga, fl]; if (cv.m.f.length) partes.splice(1, 0, cv);
    return lacoCurto(ajustar(partes, P.W, P.H, P.P), fl);
  }
  function geoDucha(P, q) {
    var mt = parte("metais", "Registro, suporte e gatilho", CROMO), fl = parte("flexivel", "Flexível", CROMO, true), cv = parte("crivo", "Crivo do gatilho", ESCURO), ga = parte("gatilho", "Gatilho (ABS)", BRANCO);
    if (Math.round(num(P.des, 0)) > 0) return duchaDocol(P, q);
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
    return lacoCurto(ajustar(partes, P.W, P.H, P.P), fl);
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
    bica(mt, [[0, 0, 0.108], [0, -0.0004, 0.120], [0, -0.0026, 0.1305], [0, -0.0072, 0.1385], [0, -0.0138, 0.1428], [0, -0.0224, 0.1432]],
      [[0.0108, 0.0108], [0.0106, 0.0106], [0.0101, 0.0101], [0.0093, 0.0093], [0.0085, 0.0085], [0.0082, 0.0082]], q.N > 20 ? 16 : (q.N > 12 ? 10 : 8));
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
  /* torneira de fechamento automático INCLINADA (Docol PressMatic Inox 00108316, desenho cotado pág. 135): base Ø 57, corpo a 45° para a frente,
     botão na ponta de cima (topo a 118), bico com o arejador a 116 do eixo, a 47 do tampo e inclinado 20°; alcance total 135 do eixo */
  function pressaoInclinada(mt, q) {
    var d = nrm([0, 1, 1]), i, t, n = q.N > 20 ? 20 : (q.N > 12 ? 14 : 10);
    function eixo(s) { return [0, d[1] * s, d[2] * s]; }
    /* corpo: a seção da base é o corte horizontal do cilindro a 45° (elipse 46 × 57) e afina até o colar do botão */
    var est = [[0, 0.023, 0.0285, -0.0025], [0.012, 0.0222, 0.0252, 0.0095], [0.03, 0.0212, 0.0216, 0.029], [0.055, 0.0205, 0.0196, 0.055], [0.078, 0.0196, 0.0186, 0.079]], an = [];
    for (i = 0; i < est.length; i++) {
      var e = est[i], inc = i === 0 ? 0 : (i === 1 ? 0.6 : 1), anel = [], j;   /* a seção gira de deitada (base) para perpendicular ao eixo */
      for (j = 0; j < n; j++) {
        t = TAU * j / n;
        var a = TAU / 8 * inc;
        anel.push([e[1] * Math.cos(t), e[0] - e[2] * Math.sin(t) * Math.sin(a), e[3] + e[2] * Math.sin(t) * Math.cos(a)]);
      }
      an.push(anel);
    }
    loft(mt, an);
    torno(mt, [[0.019, 0, 1], [0.019, 0.007, 1], [0.0132, 0.008, 1], [0.0132, 0.016, 1], [0.018, 0.017, 1], [0.018, 0.027], [0.0155, 0.029], [0, 0.0295]], q.R, { c: eixo(0.109), eixo: d });
    /* bico: sai do corpo para a frente, achatado, com o arejador por baixo */
    bica(mt, [[0, 0.062, 0.062], [0, 0.066, 0.085], [0, 0.064, 0.108], [0, 0.0605, 0.125], [0, 0.0585, 0.135]],
      [[0.015, 0.0135], [0.0142, 0.0118], [0.0135, 0.0095], [0.012, 0.0072], [0.008, 0.0045]], q.N > 20 ? 14 : 8, 2.3);
    torno(mt, [[0.0078, 0, 1], [0.0078, 0.0085, 1], [0.0055, 0.0095]], q.n + 4, { c: [0, 0.0555, 0.1125], eixo: [0, -1, 0.36] });
  }
  /* ---------- LOTE 13: formas da linha que o desenho cotado mostra (Desenho_metal 1…7; 0 = forma pelo uso). Antes estes
     códigos saíam com a torneira de referência do mesmo uso, que não se parece com a foto. As cotas de fora vêm da família
     (ajustar); o que está aqui dentro é proporção da figura. Origem: ponto de água na parede, ou o centro da base no tampo. ---------- */
  function bloco(m, x0, x1, y0, y1, z0, z1, q, rad) { return caixaR(m, { x0: x0, x1: x1, y0: y0, y1: y1, z0: z0, z1: z1, r: 0.0012, rad: rad != null ? rad : 0.002 }, { k: 2, kv: 1 }); }
  /* lâmina reta (bica "fita"): seção retangular de w × esp ao longo de um caminho no plano YZ */
  function fita(m, cam, w, esp) { return bica(m, cam, cam.map(function () { return [w / 2, esp / 2]; }), 12, 9); }
  /* bica descendo em arco: reta até zr, quarto de curva até a ponta (zf, yf) */
  function bicaParede(m, z0, zr, zf, yf, w, esp) {
    var cam = [[0, 0, z0], [0, 0, (z0 + zr) / 2], [0, 0, zr]], i, a;
    for (i = 1; i <= 7; i++) { a = (Math.PI / 2 - 0.21) * i / 7; cam.push([0, yf * (1 - Math.cos(a)) / (1 - Math.cos(Math.PI / 2 - 0.21)), zr + (zf - zr) * Math.sin(a) / Math.sin(Math.PI / 2 - 0.21)]); }
    return fita(m, cam, w, esp);
  }
  /* monta a peça no plano YZ (para a frente) e a deita para o lado: x = cx + s·z, z = cz + x (punho que aponta para fora) */
  function paraOLado(m, s, cx, cz, fn) {
    var t = Malha(), i0 = m.v.length / 3, f0 = m.f.length, k;
    fn(t);
    for (k = 0; k < t.v.length; k += 3) m.v.push(cx + s * t.v[k + 2], t.v[k + 1], cz + t.v[k]);
    for (k = 0; k < t.f.length; k++) m.f.push(t.f[k] + i0);
    orientar(m, f0);
  }
  /* 1: Docol Square, torneira de parede — canopla 72 × 50, corpo quadrado, bica em lâmina e alavanca chata do lado */
  function squareParede(mt) {
    bloco(mt, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null);
    bloco(mt, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null);
    bloco(mt, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null);
    bicaParede(mt, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
    bloco(mt, 0.026, 0.050, -0.009, 0.009, 0.024, 0.044, null);
    bloco(mt, 0.046, 0.055, -0.011, 0.011, 0.022, 0.105, null);
  }
  /* 2: Docol Square, misturador de parede — três canoplas quadradas de 59 e alavancas chatas apontando para fora */
  function squareMisturador(mt) {
    [-1, 0, 1].forEach(function (s) { bloco(mt, s * 0.1 - 0.0295, s * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null); });
    bloco(mt, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null);
    bicaParede(mt, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
    [-1, 1].forEach(function (s) {
      bloco(mt, s * 0.1 - 0.012, s * 0.1 + 0.012, -0.012, 0.012, 0.012, 0.080, null);
      bloco(mt, Math.min(s * 0.088, s * 0.166), Math.max(s * 0.088, s * 0.166), -0.012, 0.012, 0.078, 0.090, null);
    });
  }
  /* base Epic: pedestal quadrado de cantos redondos, mais largo embaixo (51 × 55 × 14 mm) */
  function peEpic(m, x) {
    bloco(m, x - 0.0255, x + 0.0255, 0, 0.010, -0.0275, 0.0275, null, 0.012);
    bloco(m, x - 0.0215, x + 0.0215, 0.008, 0.015, -0.0225, 0.0225, null, 0.010);
  }
  /* bica Epic: sobe fina, curva para a frente e termina numa cabeça achatada. topo = alto da cabeça; zp = ponta */
  function bicaEpic(m, topo, zp) {
    var y = function (f) { return topo * f; };
    bica(m, [[0, 0.012, 0], [0, y(0.25), -0.001], [0, y(0.48), 0.001], [0, y(0.68), 0.009], [0, y(0.82), 0.029], [0, y(0.895), 0.057], [0, y(0.925), zp * 0.68], [0, y(0.915), zp * 0.86], [0, y(0.895), zp - 0.004]],
      [[0.018, 0.019], [0.0155, 0.0165], [0.0148, 0.0152], [0.015, 0.0145], [0.0155, 0.013], [0.0165, 0.012], [0.018, 0.0125], [0.019, 0.0135], [0.0165, 0.0115]], 14, 3.2);
    torno(m, [[0.0085, 0], [0.0085, 0.008], [0.006, 0.0085]], 12, { c: [0, y(0.875), zp - 0.0157], eixo: [0, -1, 0.17] });
  }
  /* 3: Docol Epic, misturador de mesa — bica curva no centro e dois punhos que sobem e dobram para fora */
  function epicTrio(mt) {
    [-1, 1].forEach(function (s) {
      peEpic(mt, s * 0.1);
      paraOLado(mt, s, s * 0.1, 0, function (t) {
        bica(t, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
          [[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
      });
    });
    peEpic(mt, 0); bicaEpic(mt, 0.210, 0.1414);
  }
  /* 4: Docol Epic monocomando — corpo que já é a bica e a alavanca em cima, subindo para a frente */
  function epicMono(mt) {
    peEpic(mt, 0); bicaEpic(mt, 0.191, 0.1405);
    /* a haste entra no corpo: começando em 168 a alavanca ficava solta no ar acima da bica */
    torno(mt, [[0.0145, 0, 1], [0.0135, 0.064, 1], [0.010, 0.070]], 16, { c: [0, 0.120, -0.006], eixo: [0, 1, 0.09] });
    bica(mt, [[0, 0.190, -0.018], [0, 0.194, 0.002], [0, 0.197, 0.030], [0, 0.202, 0.058], [0, 0.210, 0.084], [0, 0.2165, 0.104]],
      [[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
  }
  /* 5: Docol Mangiare, monocomando de cozinha com ducha que puxa — corpo cônico, alavanca em haste do lado e ganso alto */
  function mangiare(mt, partes) {
    var cam = [[0, 0.095, 0], [0, 0.200, 0]], i, a, R = 0.104;
    torno(mt, [[0.0275, 0, 1], [0.028, 0.004], [0.0245, 0.045], [0.022, 0.080], [0.0195, 0.100, 1], [0.015, 0.110]], 20, { c: [0, 0, 0] });
    haste(mt, [0.010, 0.062, 0], [0.052, 0.062, 0], 0.0185, 16);
    torno(mt, [[0.0085, 0, 1], [0.0065, 0.030], [0.008, 0.100], [0.0105, 0.128, 1], [0.008, 0.133]], 12, { c: [0.058, 0.060, 0], eixo: [0.12, 1, 0] });
    for (i = 0; i <= 10; i++) { a = Math.PI - (Math.PI - 0.16) * i / 10; cam.push([0, 0.343 + R * Math.sin(a), R + R * Math.cos(a)]); }
    cam.push([0, 0.320, 2 * R + 0.006]);
    tubo(mt, cam, 0.0142, 14, { rc: 0, up: [1, 0, 0] });
    torno(mt, [[0.0142, 0, 1], [0.0165, 0.006], [0.0175, 0.050], [0.0235, 0.072, 1], [0.0235, 0.083, 1], [0.018, 0.086]], 18, { c: [0, 0.320, 2 * R + 0.006], eixo: [0, -1, 0.17] });
    var bt = parte("botao", "Botão do jato", "Preto"); bloco(bt.m, -0.007, 0.007, 0.262, 0.296, 2 * R + 0.0245, 2 * R + 0.032, null, 0.005); partes.push(bt);
  }
  /* 6: Docol City, misturador de cozinha de parede — ponte entre duas canoplas, bica em arco e cruzetas de três braços */
  function cityParede(mt) {
    var cam = [[0, 0.004, 0.078], [0, 0.154, 0.078]], i, a, R = 0.0815;
    [-1, 1].forEach(function (s) {
      torno(mt, [[0.026, 0, 1], [0.026, 0.039, 1], [0.022, 0.041]], 20, { c: [s * 0.1, 0, 0], eixo: [0, 0, 1] });
      haste(mt, [s * 0.1, 0, 0.038], [s * 0.1, 0, 0.092], 0.015, 14);
      haste(mt, [s * 0.1, 0, 0.090], [s * 0.1, 0, 0.122], 0.007, 10);
      haste(mt, [s * 0.1, 0, 0.120], [s * 0.1, 0, 0.136], 0.010, 12);
      for (i = 0; i < 3; i++) { a = Math.PI / 2 + TAU * i / 3 * 1; haste(mt, [s * 0.1, 0, 0.130], [s * 0.1 + 0.026 * Math.cos(a), 0.026 * Math.sin(a), 0.130], 0.0048, 8); }
    });
    haste(mt, [-0.1, 0, 0.076], [0.1, 0, 0.076], 0.0125, 16);
    for (i = 0; i <= 10; i++) { a = Math.PI - Math.PI * i / 10; cam.push([0, 0.154 + R * Math.sin(a), 0.078 + R + R * Math.cos(a)]); }
    cam.push([0, 0.122, 0.241]);
    bica(mt, cam, cam.map(function () { return [0.011, 0.0085]; }), 12, 5);
    bloco(mt, -0.011, 0.011, 0.098, 0.121, 0.230, 0.251, null, 0.008);
  }
  /* 7: DocolBrilho 1158, torneira longa de parede — canopla Ø52,5, tubo reto, bico curvo e volante em bloco */
  function brilhoLonga(mt) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.02625, 0.012, 28);
    haste(mt, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 16);
    bica(mt, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
      [[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
    torno(mt, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.022]], 16, { c: [0, 0.009, 0.105] });
    torno(mt, [[0.0122, 0, 1], [0.0135, 0.008], [0.01625, 0.034, 1], [0.0145, 0.0368]], 4 * 6, { c: [0, 0.03065, 0.105], ex: 1, ez: 1 });
  }
  /* 8 a 12: DocolBrilho (catálogo geral pág. 263, desenho cotado): o "volante em bloco" (quadrado de cantos redondos, mais largo em cima)
     é o mesmo nas cinco. Mede 60,7 mm da raiz ao topo; o bloco, 32,5 mm de lado. */
  function brilhoVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), t = Malha(), i0 = m.v.length / 3, f0 = m.f.length, k;
    torno(m, [[0.0115, 0, 1], [0.010, 0.012, 1], [0.0072, 0.014, 1], [0.0072, 0.023]], 10, { c: c, eixo: a });
    i0 = m.v.length / 3; f0 = m.f.length;
    loft(t, [[0.0215, 0.0112, 0.0045], [0.030, 0.0122, 0.0045], [0.052, 0.0158, 0.0045], [0.0575, 0.01625, 0.005], [0.059, 0.0135, 0.006]].map(function (s) { return anelRR(s[0], 0, 0, s[1], s[1], s[2], 2); }));
    for (k = 0; k < t.v.length; k += 3) m.v.push(c[0] + a[0] * t.v[k + 1] + b[0][0] * t.v[k] + b[1][0] * t.v[k + 2], c[1] + a[1] * t.v[k + 1] + b[0][1] * t.v[k] + b[1][1] * t.v[k + 2], c[2] + a[2] * t.v[k + 1] + b[0][2] * t.v[k] + b[1][2] * t.v[k + 2]);
    for (k = 0; k < t.f.length; k++) m.f.push(t.f[k] + i0);
    orientar(m, f0);
    torno(m, [[0.006, 0], [0.006, 0.0017]], 10, { c: [c[0] + a[0] * 0.059, c[1] + a[1] * 0.059, c[2] + a[2] * 0.059], eixo: a });
  }
  /* bico de mangueira: porca de 29 mm e espiga com dois ressaltos (33 mm ao todo) */
  function brilhoEspiga(m, c, eixo) {
    torno(m, [[0.0145, 0, 1], [0.0145, 0.012, 1], [0.0062, 0.0121, 1], [0.0074, 0.018, 1], [0.0056, 0.0185], [0.0072, 0.026, 1], [0.0054, 0.027], [0.0054, 0.033]], 10, { c: c, eixo: nrm(eixo) });
  }
  function brilhoPe(m, x, r) { torno(m, [[r, 0, 1], [r, 0.009, 1], [r * 0.9, 0.012], [r * 0.66, 0.0135], [r * 0.62, 0.019]], 20, { c: [x, 0, 0] }); }
  /* 8: DocolBrilho 00542606, lavatório de mesa: volante em cima e bica baixa que desce até o arejador (saída a 35 mm) */
  function brilhoMesa(mt, vol, pe, fino) {
    (pe || brilhoPe)(mt, 0, 0.0225);
    haste(mt, [0, 0.016, 0], [0, 0.046, 0], 0.0138, 14);
    (vol || brilhoVolante)(mt, [0, 0.0293, 0], [0, 1, 0]);
    bica(mt, [[0, 0.028, 0.006], [0, 0.043, 0.030], [0, 0.049, 0.060], [0, 0.047, 0.084], [0, 0.0425, 0.101], [0, 0.036, 0.1085]],
      [[0.0145, 0.015], [0.0135, 0.012], [0.0125, 0.0095], [0.0112, 0.0088], [0.0098, 0.0088], [0.007, 0.006]].map(function (s, i) { var k = i ? fino || 1 : 1; return [s[0] * k, s[1] * k]; }), 12, 2.6);
    torno(mt, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0062, 0.009]], 14, { c: [0, 0.0415, 0.1015], eixo: nrm([0, -1, 0.47]) });
  }
  /* 9: DocolBrilho 00549106, bica alta: pescoço de ganso (218 mm de alto, saída a 145) e volante do lado, a 60° do prumo */
  function brilhoAlta(mt, vol, pe) {
    var R = 0.0695, yc = 0.1425, cam = [[0, 0.040, 0], [0, 0.092, 0], [0, yc, 0]], i, a;
    (pe || brilhoPe)(mt, 0, 0.0225);
    haste(mt, [0, 0.016, 0], [0, 0.050, 0], 0.0136, 14);
    for (i = 1; i <= 12; i++) { a = Math.PI - (Math.PI - 0.05) * i / 12; cam.push([0, yc + R * Math.sin(a), R + R * Math.cos(a)]); }
    tubo(mt, cam, 0.0078, 10, { rc: 0, up: [1, 0, 0] });
    torno(mt, [[0.0078, 0, 1], [0.0095, 0.004, 1], [0.0095, 0.013, 1], [0.0065, 0.014]], 12, { c: cam[cam.length - 1], eixo: nrm([0, -1, -0.29]) });
    (vol || brilhoVolante)(mt, [0.004, 0.031, 0], [0.866, 0.5, 0]);
  }
  /* 10: DocolBrilho 00548106, misturador de mesa: dois volantes a 210 mm um do outro e a bica baixa no meio */
  function brilhoMisturador(mt, vol) {
    vol = vol || brilhoVolante;
    [-1, 1].forEach(function (s) {
      brilhoPe(mt, s * 0.105, 0.025);
      vol(mt, [s * 0.105, -0.0064, 0], [0, 1, 0]);
    });
    brilhoPe(mt, 0, 0.0225);
    torno(mt, [[0.0155, 0.015, 1], [0.0148, 0.048], [0.012, 0.060], [0.006, 0.064]], 18, { c: [0, 0, 0] });
    bica(mt, [[0, 0.030, 0.006], [0, 0.046, 0.030], [0, 0.052, 0.060], [0, 0.049, 0.086], [0, 0.043, 0.104], [0, 0.036, 0.1105]],
      [[0.0155, 0.015], [0.014, 0.012], [0.0128, 0.0095], [0.0115, 0.009], [0.01, 0.009], [0.0072, 0.0062]], 12, 2.6);
    torno(mt, [[0.0094, 0, 1], [0.0094, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, 0.042, 0.103], eixo: nrm([0, -1, 0.47]) });
  }
  /* 11: DocolBrilho 1134 (00548706), tanque e máquina: duas saídas para mangueira, um volante em cima (na ponta) e outro do lado */
  function brilhoTanque(mt, vol) {
    vol = vol || brilhoVolante;
    flange(mt, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
    bloco(mt, -0.0145, 0.0145, -0.0145, 0.0145, 0.043, 0.071, null, 0.007);
    vol(mt, [0.007, 0, 0.057], [1, 0, 0]);
    haste(mt, [0, -0.006, 0.057], [0, -0.033, 0.057], 0.0105, 12);
    brilhoEspiga(mt, [0, -0.032, 0.057], [0, -1, 0]);
    bloco(mt, -0.013, 0.013, -0.013, 0.013, 0.095, 0.119, null, 0.008);
    vol(mt, [0, 0, 0.107], [0, 1, 0]);
    bica(mt, [[0, 0, 0.110], [0, -0.006, 0.120], [0, -0.018, 0.1245], [0, -0.032, 0.125]], [[0.0115, 0.0115], [0.011, 0.011], [0.0105, 0.0105], [0.0105, 0.0105]], 12);
    brilhoEspiga(mt, [0, -0.031, 0.125], [0, -1, 0.176]);
  }
  /* 12: DocolBrilho 1130 (00548606), jardim: canopla na parede, volante em cima e bico de mangueira inclinado 20° */
  function brilhoJardim(mt, vol) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.056], 0.0112, 14);
    bloco(mt, -0.0135, 0.0135, -0.0135, 0.0135, 0.037, 0.064, null, 0.008);
    (vol || brilhoVolante)(mt, [0, 0.006, 0.050], [0, 1, 0]);
    bica(mt, [[0, 0, 0.058], [0, -0.005, 0.068], [0, -0.016, 0.0735], [0, -0.029, 0.074]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
    brilhoEspiga(mt, [0, -0.028, 0.074], [0, -1, 0.364]);
  }
  /* 13 a 18: Docol Pertutti (pág. 264): os mesmos corpos da Brilho com "volante em cruzeta" (Ø 59) e canopla em sino */
  function pertuttiVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), h = [c[0] + a[0] * 0.041, c[1] + a[1] * 0.041, c[2] + a[2] * 0.041];
    torno(m, [[0.0115, 0, 1], [0.009, 0.013], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.005, 0.047], [0.004, 0.049]], 12, { c: c, eixo: a });
    [b[0], [-b[0][0], -b[0][1], -b[0][2]], b[1], [-b[1][0], -b[1][1], -b[1][2]]].forEach(function (d) {
      torno(m, [[0.0036, 0.004], [0.0044, 0.014], [0.0064, 0.027, 1], [0.0064, 0.029, 1], [0.0035, 0.0295]], 6, { c: h, eixo: d });
    });
  }
  function pertuttiPe(m, x) { torno(m, [[0.0262, 0, 1], [0.0262, 0.005, 1], [0.021, 0.009], [0.015, 0.018], [0.0128, 0.030]], 20, { c: [x, 0, 0] }); }
  /* 13: Pertutti 1158, longa de parede: a mesma bica da Brilho, com a cruzeta a 105 mm da parede */
  function pertuttiLonga(mt) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.090], 0.0108, 14);
    bica(mt, [[0, 0, 0.088], [0, 0, 0.110], [0, -0.001, 0.128], [0, -0.006, 0.142], [0, -0.014, 0.1495], [0, -0.0224, 0.150]],
      [[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
    pertuttiVolante(mt, [0, 0.005, 0.105], [0, 1, 0]);
  }
  /* 14: Pertutti misturador bica alta: três canoplas em sino, ganso no meio e uma cruzeta de cada lado */
  function pertuttiMisturador(mt) {
    var R = 0.0705, yc = 0.130, cam = [[0, 0.028, 0], [0, 0.080, 0], [0, yc, 0]], i, a;
    [-1, 1].forEach(function (s) { pertuttiPe(mt, s * 0.105); pertuttiVolante(mt, [s * 0.105, 0.018, 0], [0, 1, 0]); });
    pertuttiPe(mt, 0);
    for (i = 1; i <= 12; i++) { a = Math.PI - (Math.PI - 0.05) * i / 12; cam.push([0, yc + R * Math.sin(a), R + R * Math.cos(a)]); }
    tubo(mt, cam, 0.0095, 10, { rc: 0, up: [1, 0, 0] });
    torno(mt, [[0.0095, 0, 1], [0.0108, 0.004, 1], [0.0108, 0.014, 1], [0.0075, 0.015]], 12, { c: cam[cam.length - 1], eixo: nrm([0, -1, -0.29]) });
  }
  /* 19 a 26: cozinha Brilho (pág. 269) e Pertutti (pág. 270). A bica é a mesma nas oito: sobe reta, segue inclinada e vira para baixo;
     muda o apoio (mesa ou parede, uma torneira ou ponte com dois volantes). (y0, z0) = onde o cano nasce; (topo, zs, ys) = cotas. */
  function bicaCozinha(mt, y0, z0, topo, zs, ys) {
    var R = 0.033, cz = zs - R, cy = topo - R, cam = [[0, y0, z0], [0, y0 + 0.048, z0], [0, y0 + 0.07, z0 + 0.012]], i, a;
    for (i = 0; i <= 8; i++) { a = (Math.PI * 0.75) * (1 - i / 8); cam.push([0, cy + R * Math.sin(a), cz + R * Math.cos(a)]); }
    cam.push([0, ys + 0.012, zs]);
    tubo(mt, cam, 0.008, 8, { rc: 0.012, up: [1, 0, 0] });
    torno(mt, [[0.008, 0, 1], [0.0105, 0.001, 1], [0.0105, 0.012, 1], [0.007, 0.013]], 10, { c: [0, ys + 0.012, zs], eixo: nrm([0, -1, 0.09]) });
    torno(mt, [[0.0105, -0.004, 1], [0.0105, 0.008, 1], [0.008, 0.0085]], 10, { c: [0, y0, z0], eixo: [0, 1, 0] });
  }
  function cozinhaTorneiraMesa(mt, vol, pe) {
    pe(mt, 0, 0.0223);
    haste(mt, [0, 0.016, 0], [0, 0.058, 0], 0.0145, 12);
    vol(mt, [0.006, 0.040, 0], [0.866, 0.5, 0]);
    bicaCozinha(mt, 0.058, 0, 0.236, 0.167, 0.189);
  }
  function cozinhaTorneiraParede(mt, vol) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.052], 0.0115, 12);
    bloco(mt, -0.0135, 0.0135, -0.0135, 0.0135, 0.028, 0.054, null, 0.008);
    vol(mt, [0.008, 0, 0.048], [0.707, 0, 0.707]);
    bicaCozinha(mt, 0.016, 0.0405, 0.199, 0.2065, 0.153);
  }
  function cozinhaPonteMesa(mt, vol, pe, yv) {
    [-1, 1].forEach(function (s) {
      pe(mt, s * 0.1, 0.022);
      haste(mt, [s * 0.1, 0.016, 0], [s * 0.1, 0.060, 0], 0.0145, 10);
      vol(mt, [s * 0.1, yv, 0], [0, 1, 0]);
    });
    haste(mt, [-0.1, 0.045, 0], [0.1, 0.045, 0], 0.0097, 10);
    bicaCozinha(mt, 0.052, 0, 0.232, 0.166, 0.185);
  }
  function cozinhaPonteParede(mt, vol) {
    [-1, 1].forEach(function (s) {
      torno(mt, [[0.026, 0, 1], [0.026, 0.041, 1], [0.0175, 0.066], [0.0145, 0.070]], 18, { c: [s * 0.1, 0, 0], eixo: [0, 0, 1] });
      haste(mt, [s * 0.1, 0, 0.066], [s * 0.1, 0, 0.084], 0.0135, 10);
      vol(mt, [s * 0.1, 0, 0.076], [0, 0, 1]);
    });
    haste(mt, [-0.1, 0, 0.070], [0.1, 0, 0.070], 0.0097, 10);
    bicaCozinha(mt, 0.008, 0.070, 0.198, 0.237, 0.151);
  }
  /* 27 a 43: linhas Itapema Bella (pág. 40), Delicatta (41), Riva (42) e Docolinova (43). Cada linha tem o seu pé e o seu volante; as peças
     (torneira baixa, bica alta, misturador de três furos e bidê) se montam com eles. Volante: c = onde nasce, eixo = para onde aponta. */
  function itapemaPe(m, x, z) { torno(m, [[0.025, 0, 1], [0.025, 0.006, 1], [0.022, 0.0095], [0.017, 0.0105, 1], [0.017, 0.016]], 20, { c: [x, 0, z || 0] }); }
  function itapemaVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), n = 24;
    torno(m, [[0.015, 0, 1], [0.0135, 0.009, 1], [0.0165, 0.010]], 12, { c: c, eixo: a });
    /* corpo frisado: o anel alterna o raio (os frisos verticais da foto) e a tampa lisa fecha em cima */
    loft(m, [0.010, 0.038].map(function (h) {
      var an = [], j;
      for (j = 0; j < n; j++) { var t = TAU * j / n, r = j % 2 ? 0.0191 : 0.02075; an.push(soma(soma(soma(c, esc(a, h)), esc(b[0], r * Math.cos(t))), esc(b[1], r * Math.sin(t)))); }
      return an;
    }));
    torno(m, [[0.02075, 0.038, 1], [0.02075, 0.041], [0.0185, 0.0432, 1], [0.0145, 0.0434], [0.0138, 0.0422], [0, 0.0425]], 24, { c: c, eixo: a });
  }
  function delicattaPe(m, x, z) { torno(m, [[0.029, 0, 1], [0.029, 0.006, 1], [0.0245, 0.0085], [0.0235, 0.013, 1], [0.019, 0.016], [0.013, 0.030], [0.0105, 0.040, 1], [0.0115, 0.043]], 20, { c: [x, 0, z || 0] }); }
  /* cruzeta de quatro braços com bolinha nas pontas (Delicatta) */
  function delicattaVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), h = soma(c, esc(a, 0.017));
    torno(m, [[0.0105, 0, 1], [0.0105, 0.010, 1], [0.0075, 0.0115], [0.009, 0.0135], [0.009, 0.021], [0.005, 0.0235], [0.0055, 0.027], [0, 0.028]], 12, { c: c, eixo: a });
    [b[0], esc(b[0], -1), b[1], esc(b[1], -1)].forEach(function (d) {
      torno(m, [[0.0042, 0.005], [0.0036, 0.019, 1], [0.0056, 0.0215], [0.0056, 0.0255], [0.0028, 0.028]], 6, { c: h, eixo: d });
    });
  }
  function rivaPe(m, x, z) { torno(m, [[0.026, 0, 1], [0.026, 0.0095, 1], [0.025, 0.010, 1], [0.0195, 0.0102]], 24, { c: [x, 0, z || 0] }); }
  function rivaVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a);
    torno(m, [[0.019, 0, 1], [0.019, 0.022, 1], [0.0222, 0.023, 1], [0.0222, 0.047, 1], [0.0212, 0.049, 1], [0, 0.0492]], 24, { c: c, eixo: a });
    [b[0], esc(b[0], -1)].forEach(function (d) { haste(m, soma(soma(c, esc(a, 0.030)), esc(d, 0.0215)), soma(soma(c, esc(a, 0.0495)), esc(d, 0.0215)), 0.0032, 6); });
  }
  function inovaPe(m, x, z) { torno(m, [[0.026, 0, 1], [0.026, 0.008, 1], [0.0235, 0.0115], [0.017, 0.012, 1], [0.017, 0.015]], 24, { c: [x, 0, z || 0] }); }
  /* volante maciço com a tampa mais larga, de cantos redondos (Docolinova) */
  function inovaVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), t = Malha(), i0, f0, k;
    torno(m, [[0.0165, 0, 1], [0.0155, 0.022, 1], [0.017, 0.024]], 20, { c: c, eixo: a });
    loft(t, [[0.023, 0.0172, 0.0150, 0.014], [0.028, 0.0215, 0.0185, 0.012], [0.035, 0.0222, 0.0195, 0.012], [0.038, 0.0185, 0.0160, 0.012]].map(function (s) { return anelRR(s[0], 0, 0, s[1], s[2], s[3], 3); }));
    i0 = m.v.length / 3; f0 = m.f.length;
    for (k = 0; k < t.v.length; k += 3) m.v.push(c[0] + a[0] * t.v[k + 1] + b[0][0] * t.v[k] + b[1][0] * t.v[k + 2], c[1] + a[1] * t.v[k + 1] + b[0][1] * t.v[k] + b[1][1] * t.v[k + 2], c[2] + a[2] * t.v[k + 1] + b[0][2] * t.v[k] + b[1][2] * t.v[k + 2]);
    for (k = 0; k < t.f.length; k++) m.f.push(t.f[k] + i0);
    orientar(m, f0);
  }
  /* pescoço de ganso de mesa: sobe de y0, arco de raio R até a frente e desce ao arejador (inclinado 15°) */
  function gansoMesa(mt, y0, topo, R, r, yBoca, z0) {
    var z = z0 || 0, yc = topo - R - r, cam = [[0, y0, z], [0, (y0 + yc) / 2, z], [0, yc, z]], i, a;
    for (i = 1; i <= 12; i++) { a = Math.PI - (Math.PI - 0.06) * i / 12; cam.push([0, yc + R * Math.sin(a), z + R + R * Math.cos(a)]); }
    cam.push([0, yBoca + 0.011, z + 2 * R]);
    tubo(mt, cam, r, 10, { rc: 0, up: [1, 0, 0] });
    torno(mt, [[r, 0, 1], [r * 1.16, 0.001, 1], [r * 1.16, 0.012, 1], [r * 0.7, 0.013]], 12, { c: [0, yBoca + 0.011, z + 2 * R], eixo: nrm([0, -1, 0.27]) });
  }
  /* bica baixa em cunha, da base para a frente (Itapema e Docolinova): larga atrás, fina na boca. ys = a altura do eixo em seis pontos (na
     Itapema ela desce do corpo até a boca; na Docolinova ela sobe um pouco) */
  function cunha(mt, ys, z1, meia) {
    bica(mt, [[0, ys[0], -0.012], [0, ys[1], 0.012], [0, ys[2], z1 * 0.42], [0, ys[3], z1 * 0.72], [0, ys[4], z1 - 0.012], [0, ys[5], z1]],
      [[meia * 0.8, 0.013], [meia, 0.017], [meia * 0.82, 0.0125], [meia * 0.66, 0.0095], [meia * 0.6, 0.0082], [meia * 0.4, 0.0055]], 14, 2.8);
    torno(mt, [[0.0092, 0, 1], [0.0092, 0.008, 1], [0.0064, 0.009]], 14, { c: [0, ys[5], z1 - 0.010], eixo: nrm([0, -1, 0.34]) });
  }
  function baixaItapema(mt, comVolante) {
    itapemaPe(mt, 0, 0);
    torno(mt, [[0.0215, 0.009, 1], [0.0205, 0.024], [0.018, 0.031]], 20, { c: [0, 0, 0] });
    cunha(mt, [0.032, 0.033, 0.030, 0.026, 0.021, 0.019], 0.118, 0.019);
    if (comVolante) itapemaVolante(mt, [0, 0.029, 0], [0, 1, 0]);
  }
  function baixaInova(mt) {
    inovaPe(mt, 0, 0);
    torno(mt, [[0.0222, 0.010, 1], [0.0205, 0.036], [0.0178, 0.046]], 20, { c: [0, 0, 0] });
    cunha(mt, [0.028, 0.032, 0.043, 0.048, 0.048, 0.046], 0.122, 0.018);
    inovaVolante(mt, [0, 0.044, 0], [0, 1, 0]);
  }
  /* bica baixa tubular da Riva: coluna Ø 38,1 e cano Ø 22,5 reto para a frente, com o arejador a 15° */
  function baixaRiva(mt, comVolante) {
    var topo = comVolante ? 0.100 : 0.116, y = 0.089;
    rivaPe(mt, 0, 0);
    torno(mt, [[0.01905, 0.009, 1], [0.01905, topo - 0.0015, 1], [0.0176, topo, 1], [0, topo + 0.0002]], 24, { c: [0, 0, 0] });
    haste(mt, [0, y, 0.014], [0, y, 0.1237], 0.01125, 14);
    torno(mt, [[0.0082, 0, 1], [0.0082, 0.006, 1], [0.0058, 0.007]], 12, { c: [0, y - 0.008, 0.113], eixo: nrm([0, -1, 0.27]) });
    if (comVolante) rivaVolante(mt, [0, topo - 0.001, 0], [0, 1, 0]);
  }
  /* torneira de bica alta com o volante de lado */
  function altaLado(mt, pe, vol, topo, yv, saida) {
    pe(mt, 0, 0);
    haste(mt, [0, 0.010, 0], [0, yv + 0.022, 0], 0.0136, 14);
    gansoMesa(mt, yv + 0.020, topo, 0.064, 0.0095, saida);
    vol(mt, [0.008, yv, 0], [1, 0, 0]);
  }
  /* Delicatta de um furo: corpo em sino Ø 57, ganso e a cruzeta a 45° */
  function altaDelicatta(mt) {
    torno(mt, [[0.0285, 0, 1], [0.0285, 0.007, 1], [0.026, 0.012], [0.0215, 0.030], [0.0165, 0.052], [0.0118, 0.070, 1], [0.0128, 0.074]], 24, { c: [0, 0, 0] });
    gansoMesa(mt, 0.070, 0.2001, 0.069, 0.0095, 0.122);
    delicattaVolante(mt, [0.012, 0.040, 0], [0.707, 0.707, 0]);
  }
  function mistAlta(mt, pe, vol, yv, topo, R, saida, bico) {
    [-1, 1].forEach(function (s) { pe(mt, s * 0.105, 0); vol(mt, [s * 0.105, yv, 0], [0, 1, 0]); });
    (bico || pe)(mt, 0, 0);
    gansoMesa(mt, 0.012, topo, R, 0.0095, saida);
  }
  function mistBaixa(mt, pe, vol, yv, bico) {
    [-1, 1].forEach(function (s) { pe(mt, s * 0.105, 0); vol(mt, [s * 0.105, yv, 0], [0, 1, 0]); });
    bico(mt);
  }
  /* bidê: três comandos, o do meio recuado 28 mm (planta do desenho) */
  function bideTres(mt, pe, vol, yv) {
    [-0.0925, 0, 0.0925].forEach(function (x) { var z = x ? 0 : -0.028; pe(mt, x, z); vol(mt, [x, yv, z], [0, 1, 0]); });
  }
  /* 44 a 57: linhas Lóggica (pág. 35), Street (36) e Triplus (37) */
  function streetPe(m, x, z) { torno(m, [[0.025, 0, 1], [0.0252, 0.004], [0.0225, 0.0095], [0.018, 0.012, 1], [0.0165, 0.018]], 24, { c: [x, 0, z || 0] }); }
  /* volante maciço que abre para cima, com a tampa de cantos redondos (Street) */
  function streetVolante(m, c, eixo) {
    torno(m, [[0.0135, 0, 1], [0.0145, 0.008, 1], [0.0185, 0.034], [0.019, 0.037, 1], [0.0165, 0.040], [0.010, 0.0415], [0, 0.042]], 16, { c: c, eixo: nrm(eixo) });
  }
  /* corpo em trompa com a bica chata para a frente (Street de mesa) */
  function baixaStreet(mt, comVolante) {
    var y = comVolante ? 0.066 : 0.060;
    torno(mt, [[0.0257, 0, 1], [0.024, 0.006], [0.0188, 0.022], [0.0182, 0.050], [0.019, y + 0.006, 1], [0.0155, y + 0.010, 1], [0, y + 0.0105]], 24, { c: [0, 0, 0] });
    bica(mt, [[0, y - 0.008, 0], [0, y - 0.003, 0.030], [0, y - 0.001, 0.070], [0, y + 0.001, 0.108], [0, y + 0.002, 0.128]],
      [[0.017, 0.011], [0.0165, 0.0085], [0.017, 0.0062], [0.0177, 0.0058], [0.017, 0.005]], 16, 5);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.005]], 12, { c: [0, y - 0.0035, 0.112], eixo: nrm([0, -1, 0.14]) });
    if (comVolante) streetVolante(mt, [0, y + 0.006, 0], [0, 1, 0]);
  }
  /* Triplus: corpo liso com volante de três braços finos */
  function triplusPe(m, x, z) { torno(m, [[0.026, 0, 1], [0.026, 0.009, 1], [0.025, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, 0.014]], 24, { c: [x, 0, z || 0] }); }
  function triplusVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), h = soma(c, esc(a, 0.047)), k;
    torno(m, [[0.0165, 0, 1], [0.0165, 0.028, 1], [0.0095, 0.029, 1], [0.0095, 0.040, 1], [0.007, 0.041, 1], [0.007, 0.052], [0, 0.053]], 16, { c: c, eixo: a });
    for (k = 0; k < 3; k++) {
      var t = TAU * k / 3 + Math.PI / 2, d = soma(esc(b[0], Math.cos(t)), esc(b[1], Math.sin(t)));
      haste(m, h, soma(h, esc(d, 0.030)), 0.0045, 8);
    }
  }
  /* misturador de parede Triplus: dois comandos a 200 mm e a bica curva no meio */
  function paredeTriplus(mt) {
    [-1, 1].forEach(function (s) {
      flange(mt, [s * 0.1, 0, 0], [0, 0, 1], 0.029, 0.010, 24);
      torno(mt, [[0.020, 0.008, 1], [0.020, 0.072, 1], [0.0095, 0.073, 1], [0.0095, 0.086, 1], [0.007, 0.087], [0.007, 0.100], [0, 0.101]], 16, { c: [s * 0.1, 0, 0], eixo: [0, 0, 1] });
      var k, h = [s * 0.1, 0, 0.094];
      for (k = 0; k < 3; k++) { var t = TAU * k / 3 + Math.PI / 2; haste(mt, h, [h[0] + 0.030 * Math.cos(t), 0.030 * Math.sin(t), h[2]], 0.0045, 8); }
    });
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.010, 24);
    tubo(mt, [[0, 0, 0.008], [0, 0, 0.190], [0, -0.004, 0.213], [0, -0.022, 0.232], [0, -0.048, 0.240]], 0.010, 12, { rc: 0.02, up: [1, 0, 0] });
  }
  /* Lóggica: tubo fino, cabeça inclinada com a alavanca em pino. p = a saída da água; d = para onde ela sai */
  function loggicaPe(m) { torno(m, [[0.025, 0, 1], [0.025, 0.009, 1], [0.0235, 0.011, 1], [0.0105, 0.0115]], 24, { c: [0, 0, 0] }); }
  function loggicaCabeca(mt, p, d, alav) {
    var u = nrm(d), alto = soma(p, esc(u, -0.085));
    torno(mt, [[0.0118, 0, 1], [0.0165, 0.001, 1], [0.0165, 0.040, 1], [0.0142, 0.041, 1], [0.0142, 0.045, 1], [0.0165, 0.046, 1], [0.0165, 0.083, 1], [0.014, 0.085], [0, 0.0855]], 20, { c: p, eixo: esc(u, -1) });
    haste(mt, alto, soma(alto, esc(nrm(alav), 0.042)), 0.0042, 8);
    return alto;
  }
  function loggicaMesa(mt, yb, z, y, comJoelho) {
    /* sobe reto, dobra a 53° e chega por trás da cabeça */
    var d = nrm([0, -Math.cos(0.436), Math.sin(0.436)]), p = [0, y, z], meio = soma(p, esc(d, -0.040)), dz = meio[2], y1 = meio[1] - dz * Math.tan(0.925);
    loggicaPe(mt);
    tubo(mt, [[0, 0.008, 0], [0, Math.max(yb, y1), 0], meio], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
    loggicaCabeca(mt, p, d, [0, 0.85, 0.53]);
  }
  function loggica90(mt) {
    var y = 0.362, z = 0.1885, p = [0, 0.2972, z];
    loggicaPe(mt);
    tubo(mt, [[0, 0.008, 0], [0, y, 0], [0, y, z - 0.012]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
    loggicaCabeca(mt, p, [0, -1, 0], [0, 0.30, 0.95]);
  }
  function loggicaParede(mt, z, y, jardim) {
    var d = nrm([0, -Math.cos(0.16), Math.sin(0.16)]), p = [0, y, z], meio = soma(p, esc(d, -0.035)), zc = meio[2] - meio[1] / Math.tan(0.646);
    flange(mt, [0, 0, 0], [0, 0, 1], 0.025, 0.012, 24);
    tubo(mt, [[0, 0, 0.008], [0, 0, Math.max(0.03, zc)], meio], 0.0105, 12, { rc: 0.030, up: [1, 0, 0] });
    loggicaCabeca(mt, p, d, [0, 0.75, 0.66]);
    if (jardim) brilhoEspiga(mt, p, d);
  }
  /* ---------- Next (pág. 32) e City (págs. 33 e 34): base quadrada no tampo ou na parede e bica de seção retangular ---------- */
  /* caminho em quarto ou meio de volta no plano YZ, do ângulo a0 ao a1, em torno de (yc, zc) */
  function arcoYZ(cam, yc, zc, R, a0, a1, n) {
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; cam.push([0, yc + R * Math.sin(a), zc - R * Math.cos(a)]); }
    return cam;
  }
  /* Next: bica em fita que sobe, dobra duas vezes e termina apontada 20° para a frente */
  function fitaNext(mt, y0, topo, zf, yf) {
    var cam = [[0, y0, 0]];
    arcoYZ(cam, topo - 0.028, 0.028, 0.028, 0, Math.PI / 2, 4);
    arcoYZ(cam, topo - 0.030, zf - 0.036, 0.030, Math.PI / 2, Math.PI - 0.20, 4);
    cam.push([0, yf, zf]);
    fita(mt, cam, 0.032, 0.0085);
  }
  function nextPe(m, x, z) { bloco(m, x - 0.0256, x + 0.0256, 0, 0.012, (z || 0) - 0.0256, (z || 0) + 0.0256, null, 0.0015); }
  /* comando do misturador Next: placa em pé, larga e fina */
  function nextPaleta(m, c) { bloco(m, c[0] - 0.020, c[0] + 0.020, 0.012, 0.0575, c[2] - 0.009, c[2] + 0.009, null, 0.002); }
  function nextMesa(mt) {
    nextPe(mt, 0, 0);
    bloco(mt, -0.017, 0.017, 0.012, 0.088, -0.017, 0.017, null, 0.0015);
    fitaNext(mt, 0.086, 0.237, 0.112, 0.201);
    bloco(mt, 0.017, 0.040, 0.052, 0.076, -0.012, 0.012, null, 0.0015);
    bloco(mt, 0.040, 0.062, 0.045, 0.083, -0.019, 0.019, null, 0.002);
  }
  function nextMisturador(mt) {
    [-1, 1].forEach(function (s) { nextPe(mt, s * 0.100, 0); nextPaleta(mt, [s * 0.100, 0, 0]); });
    nextPe(mt, 0, 0);
    fitaNext(mt, 0.012, 0.220, 0.114, 0.1825);
  }
  function nextParede(mt) {
    var cam = [[0, 0, 0.078], [0, 0, 0.150]];
    bloco(mt, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
    bloco(mt, -0.016, 0.016, -0.016, 0.016, 0.014, 0.080, null, 0.0015);
    arcoYZ(cam, -0.030, 0.180, 0.030, Math.PI / 2, Math.PI - 0.27, 5);
    cam.push([0, -0.045, 0.212]);
    fita(mt, cam, 0.032, 0.0085);
    bloco(mt, 0.016, 0.040, -0.012, 0.012, 0.052, 0.074, null, 0.0015);
    bloco(mt, 0.040, 0.062, -0.019, 0.019, 0.044, 0.082, null, 0.002);
  }
  /* City: cruzeta de três braços chatos e retos */
  function cityVolante(m, c, eixo, giro) {
    var a = nrm(eixo), b = baseDe(a), h = soma(c, esc(a, 0.0055)), k;
    torno(m, [[0.0105, 0, 1], [0.0105, 0.011, 1], [0, 0.0112]], 12, { c: c, eixo: a });
    for (k = 0; k < 3; k++) {
      var t = TAU * k / 3 + (giro != null ? giro : Math.PI / 2), d = soma(esc(b[0], Math.cos(t)), esc(b[1], Math.sin(t))), lat = vx(a, d), an = [], r = [0.006, 0.030], i;
      for (i = 0; i < 2; i++) {
        var q = soma(h, esc(d, r[i]));
        an.push([soma(soma(q, esc(lat, 0.0048)), esc(a, 0.0035)), soma(soma(q, esc(lat, -0.0048)), esc(a, 0.0035)), soma(soma(q, esc(lat, -0.0048)), esc(a, -0.0035)), soma(soma(q, esc(lat, 0.0048)), esc(a, -0.0035))]);
      }
      var i0 = m.f.length; loft(m, an); orientar(m, i0);
    }
  }
  /* base quadrada de 50 com o castelo cilíndrico do comando */
  function cityPe(m, x, z) {
    bloco(m, x - 0.025, x + 0.025, 0, 0.012, (z || 0) - 0.025, (z || 0) + 0.025, null, 0.0025);
    torno(m, [[0.0155, 0, 1], [0.0155, 0.036, 1], [0.0125, 0.037, 1], [0.007, 0.038, 1], [0.007, 0.052]], 14, { c: [x, 0.012, z || 0] });
  }
  function cityBicaMesa(m, yb, yc) {
    var cam = [[0, yb, 0], [0, (yb + yc) / 2, 0]];
    arcoYZ(cam, yc, 0.070, 0.070, 0, Math.PI - 0.13, 14);
    fita(m, cam, 0.022, 0.0125);
  }
  /* cor = material da pintura (City Colors); sem cor, tudo cromado. O anel cromado fica na haste do comando, como na foto */
  function cityPintada(mt, partes, cor) {
    var p;
    if (!cor) return mt;
    p = parte("pintura", "Corpo pintado", cor); partes.push(p); return p.m;
  }
  function cityMesa(mt, partes, cor) {
    var m = cityPintada(mt, partes, cor);
    bloco(m, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
    torno(m, [[0.0175, 0, 1], [0.0165, 0.012, 1], [0.0165, 0.070, 1], [0.0125, 0.078]], 18, { c: [0, 0.011, 0] });
    cityBicaMesa(m, 0.084, 0.151);
    haste(m, [0.014, 0.0605, 0], [0.042, 0.0605, 0], 0.0125, 14);
    haste(mt, [0.042, 0.0605, 0], [0.047, 0.0605, 0], 0.0132, 14);
    haste(m, [0.046, 0.0605, 0], [0.058, 0.0605, 0], 0.0072, 10);
    cityVolante(m, [0.0567, 0.0605, 0], [1, 0, 0], Math.PI / 2);
  }
  function cityMisturador(mt) {
    [-1, 1].forEach(function (s) { cityPe(mt, s * 0.105, 0); cityVolante(mt, [s * 0.105, 0.062, 0], [0, 1, 0]); });
    bloco(mt, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0025);
    torno(mt, [[0.017, 0, 1], [0.015, 0.018, 1], [0.0125, 0.026]], 16, { c: [0, 0.011, 0] });
    cityBicaMesa(mt, 0.032, 0.121);
  }
  /* bica de parede: reta e depois em curva até a saída (z, y) */
  function cityBicaParede(m, z0, zf, yf, fim) {
    var R = -yf / (1 - Math.cos(fim)), zr = zf - R * Math.sin(fim), cam = [[0, 0, z0], [0, 0, (z0 + zr) / 2]];
    arcoYZ(cam, -R, zr, R, Math.PI / 2, Math.PI / 2 + fim, 10);
    fita(m, cam, 0.022, 0.0135);
  }
  function cityParedeTorneira(mt, partes, cor) {
    var m = cityPintada(mt, partes, cor);
    bloco(m, -0.0296, 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015);
    haste(m, [0, 0, 0.014], [0, 0, 0.066], 0.0165, 18);
    cityBicaParede(m, 0.064, 0.2011, -0.051, 1.20);
    haste(m, [0.014, 0, 0.0485], [0.042, 0, 0.0485], 0.0125, 14);
    haste(mt, [0.042, 0, 0.0485], [0.047, 0, 0.0485], 0.0132, 14);
    haste(m, [0.046, 0, 0.0485], [0.058, 0, 0.0485], 0.0072, 10);
    cityVolante(m, [0.0567, 0, 0.0485], [1, 0, 0], Math.PI / 2);
  }
  function cityParedeMisturador(mt) {
    [-1, 0, 1].forEach(function (s) { bloco(mt, s * 0.100 - 0.0296, s * 0.100 + 0.0296, -0.0296, 0.0296, 0, 0.016, null, 0.0015); });
    [-1, 1].forEach(function (s) {
      torno(mt, [[0.0165, 0, 1], [0.0165, 0.048, 1], [0.0125, 0.049, 1], [0.007, 0.050, 1], [0.007, 0.070]], 14, { c: [s * 0.100, 0, 0.015], eixo: [0, 0, 1] });
      cityVolante(mt, [s * 0.100, 0, 0.084], [0, 0, 1]);
    });
    cityBicaParede(mt, 0.014, 0.2307, -0.052, 1.08);
  }
  /* ---------- Square, Square Edge e Square Cross (págs. 19 a 21): a mesma bica em lâmina e a mesma base quadrada; muda o comando.
     est: "sq" = alavanca chata · "edge" = alavanca curva · "cross" = cruzeta de quatro braços ---------- */
  function cruzQuatro(m, c, eixo, R) {
    var a = nrm(eixo), b = baseDe(a), h = soma(c, esc(a, 0.0075)), k;
    torno(m, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: c, eixo: a });
    for (k = 0; k < 4; k++) {
      var t = TAU * k / 4 + Math.PI / 2, d = soma(esc(b[0], Math.cos(t)), esc(b[1], Math.sin(t))), lat = vx(a, d), an = [], r = [0.006, R], lg = [0.0062, 0.0038], i;
      for (i = 0; i < 2; i++) {
        var q = soma(h, esc(d, r[i]));
        an.push([soma(soma(q, esc(lat, lg[i])), esc(a, 0.003)), soma(soma(q, esc(lat, -lg[i])), esc(a, 0.003)), soma(soma(q, esc(lat, -lg[i])), esc(a, -0.003)), soma(soma(q, esc(lat, lg[i])), esc(a, -0.003))]);
      }
      var i0 = m.f.length; loft(m, an); orientar(m, i0);
    }
  }
  function sqBase(m, x, z, w, d) { bloco(m, x - w / 2, x + w / 2, 0, 0.013, z - d / 2, z + d / 2, null, 0.0015); }
  /* bica alta em lâmina: sobe, faz meia volta e desce reta até a saída */
  function sqGanso(m, y0, topo, alcance, yf) {
    var R = alcance / 2, yc = topo - 0.0045 - R, cam = [[0, y0, 0], [0, (y0 + yc) / 2, 0]];
    arcoYZ(cam, yc, R, R, 0, Math.PI, 16);
    cam.push([0, yf, alcance]);
    fita(m, cam, 0.035, 0.009);
  }
  /* alavanca curva do Edge: sobe, dobra e segue deitada até `ate` (no plano de fora, s = lado) */
  function sqCotovelo(m, s, x, z, y0, topo, ate) {
    paraOLado(m, s, x, z, function (t) {
      var cam = [[0, y0, 0], [0, topo - 0.026, 0]];
      arcoYZ(cam, topo - 0.026, 0.020, 0.020, 0, Math.PI / 2, 6);
      cam.push([0, topo - 0.006, ate]);
      bica(t, cam, cam.map(function () { return [0.012, 0.0055]; }), 10, 3);
    });
  }
  /* comando de mesa: base quadrada, haste e o comando de cada linha. s = lado (−1, +1; 0 = o do meio do bidê) */
  function sqComando(m, x, z, s, est, alt) {
    sqBase(m, x, z, 0.050, 0.050);
    if (est === "edge" && s) { sqCotovelo(m, s, x, z, 0.012, alt, 0.070); return; }
    haste(m, [x, 0.012, z], [x, alt - 0.008, z], 0.0105, 12);
    if (est === "cross") { haste(m, [x, 0.012, z], [x, 0.032, z], 0.0145, 14); cruzQuatro(m, [x, alt - 0.012, z], [0, 1, 0], 0.034); }
    else if (est === "edge") bloco(m, x - 0.022, x + 0.022, alt - 0.012, alt, z - 0.009, z + 0.009, null, 0.003);
    else bloco(m, x - (s < 0 ? 0.068 : (s > 0 ? 0.012 : 0.030)), x + (s > 0 ? 0.068 : (s < 0 ? 0.012 : 0.030)), alt - 0.007, alt, z - 0.008, z + 0.008, null, 0.001);
  }
  /* comando do lado do corpo da torneira (para +x), na altura y */
  function sqLado(m, x, y, z, est, ponta) {
    if (est === "cross") { haste(m, [x, y, z], [x + 0.026, y, z], 0.0085, 10); cruzQuatro(m, [x + 0.022, y, z], [1, 0, 0], 0.036); return; }
    if (est === "edge") {
      paraOLado(m, 1, x, z, function (t) {
        /* sai do corpo, dobra e vai até `ponta`: para cima na torneira de mesa, para baixo na de parede */
        var lado = ponta > y ? 1 : -1, cam = [[0, y, -0.004]], i;
        for (i = 0; i <= 5; i++) { var a = i / 5 * Math.PI / 2; cam.push([0, y + lado * 0.018 * (1 - Math.cos(a)), 0.012 + 0.018 * Math.sin(a)]); }
        cam.push([0, ponta, 0.030]);
        bica(t, cam, cam.map(function () { return [0.0075, 0.006]; }), 10, 3);
      });
      return;
    }
    bloco(m, x, x + 0.022, y - 0.008, y + 0.008, z - 0.008, z + 0.008, null, 0.001);
    bloco(m, x + 0.022, x + 0.029, y - 0.010, ponta, z - 0.009, z + 0.009, null, 0.001);
  }
  function sqTorneiraMesa(mt, est, topo, alcance, yf) {
    sqBase(mt, 0, 0, 0.063, 0.041);
    bloco(mt, -0.028, 0.028, 0.012, 0.085, -0.018, 0.018, null, 0.001);
    bloco(mt, -0.024, 0.024, 0.085, 0.096, -0.016, 0.016, null, 0.001);
    sqGanso(mt, 0.094, topo, alcance, yf);
    if (est === "sq") sqLado(mt, 0.027, 0.045, 0, est, 0.112);
    else if (est === "edge") sqLado(mt, 0.027, 0.048, 0, est, 0.112);
    else sqLado(mt, 0.027, 0.046, 0, est);
  }
  function sqMisturadorMesa(mt, est, altCmd, alcance, yf) {
    [-1, 1].forEach(function (s) { sqComando(mt, s * 0.105, 0, s, est, altCmd); });
    sqBase(mt, 0, 0, 0.057, 0.057);
    sqGanso(mt, 0.012, 0.263, alcance, yf);
  }
  function sqBide(mt, est, altCmd) {
    [-1, 0, 1].forEach(function (s) { sqComando(mt, s * 0.0925, s ? 0 : -0.028, s, est, altCmd); });
  }
  function sqParedeTorneira(mt, est) {
    bloco(mt, -0.036, 0.036, -0.025, 0.025, 0, 0.014, null, 0.0015);
    bloco(mt, -0.0275, 0.0275, -0.016, 0.018, 0.012, 0.070, null, 0.001);
    bloco(mt, -0.022, 0.022, -0.008, 0.009, 0.068, 0.084, null, 0.001);
    bicaParede(mt, 0.082, 0.140, 0.2395, -0.076, 0.035, 0.010);
    if (est === "edge") sqLado(mt, 0.026, 0, 0.040, est, -0.040);
    else { haste(mt, [0.026, 0, 0.040], [0.048, 0, 0.040], 0.0085, 10); cruzQuatro(mt, [0.044, 0, 0.040], [1, 0, 0], 0.035); }
  }
  function sqParedeMisturador(mt, est) {
    [-1, 0, 1].forEach(function (s) { bloco(mt, s * 0.1 - 0.0295, s * 0.1 + 0.0295, -0.0295, 0.0295, 0, 0.014, null, 0.0015); });
    bloco(mt, -0.020, 0.020, -0.012, 0.012, 0.012, 0.046, null, 0.001);
    bicaParede(mt, 0.044, 0.130, 0.2455, -0.079, 0.035, 0.010);
    [-1, 1].forEach(function (s) {
      var x = s * 0.1;
      if (est === "edge") {
        /* a alavanca sai para a frente, dobra e segue para fora */
        haste(mt, [x, 0, 0.012], [x, 0, 0.074], 0.010, 12);
        var an = [], i;
        for (i = 0; i <= 6; i++) { var a = Math.PI / 2 * i / 6; an.push([x + s * 0.020 * (1 - Math.cos(a)), 0, 0.072 + 0.020 * Math.sin(a)]); }
        an.push([x + s * 0.067, 0, 0.092]);
        tubo(mt, an, 0.008, 10, { rc: 0, up: [0, 1, 0] });
      } else { haste(mt, [x, 0, 0.012], [x, 0, 0.078], 0.0105, 12); cruzQuatro(mt, [x, 0, 0.074], [0, 0, 1], 0.034); }
    });
  }
  /* ---------- Epic de parede e bidê (pág. 22), Kira (23) e Priori (24) ---------- */
  /* barra de seção retangular por um caminho no plano YZ, com a seção de cada ponto [meia largura, meia espessura] */
  function secao(m, pts, secs, p) { return bica(m, pts, secs, 12, p || 6); }
  function epicParede(mt) {
    bloco(mt, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.014, null, 0.003);
    secao(mt, [[0, 0.004, 0.012], [0, 0.005, 0.120], [0, 0.006, 0.180], [0, 0.001, 0.208], [0, -0.012, 0.226], [0, -0.027, 0.2335]],
      [[0.019, 0.017], [0.018, 0.0135], [0.019, 0.0115], [0.0195, 0.0105], [0.019, 0.0095], [0.018, 0.0085]], 3.5);
    haste(mt, [0.015, 0.002, 0.0813], [0.052, 0.002, 0.0813], 0.0095, 12);
    paraOLado(mt, 1, 0.0555, 0.066, function (t) { secao(t, [[0, 0.004, 0], [0, 0.003, 0.028], [0, 0.000, 0.058], [0, -0.004, 0.090]], [[0.008, 0.014], [0.0075, 0.011], [0.0065, 0.008], [0.005, 0.006]], 3); });
  }
  /* comando do Epic: a mesma alavanca dobrada para fora do misturador de mesa */
  function epicComando(mt, s, x, z) {
    bloco(mt, x - 0.0255, x + 0.0255, 0, 0.010, z - 0.0275, z + 0.0275, null, 0.012);
    bloco(mt, x - 0.0215, x + 0.0215, 0.008, 0.015, z - 0.0225, z + 0.0225, null, 0.010);
    paraOLado(mt, s, x, z, function (t) {
      bica(t, [[0, 0.012, 0], [0, 0.034, 0], [0, 0.052, 0.004], [0, 0.064, 0.018], [0, 0.072, 0.040], [0, 0.078, 0.060], [0, 0.079, 0.06475]],
        [[0.014, 0.015], [0.0115, 0.012], [0.0115, 0.0115], [0.013, 0.0095], [0.0125, 0.0075], [0.0105, 0.0065], [0.007, 0.004]], 10, 3);
    });
  }
  function epicBide(mt) {
    epicComando(mt, -1, -0.0925, 0); epicComando(mt, 1, 0.0925, 0);
    bloco(mt, -0.0255, 0.0255, 0, 0.012, -0.0555, -0.0005, null, 0.010);
    bloco(mt, -0.013, 0.013, 0.010, 0.062, -0.041, -0.015, null, 0.005);
  }
  /* Kira: corpo quadrado de 34, bica em barra reta e a alavanca chata deitada em cima. topo = alto da alavanca */
  function kiraTorneira(mt, topo) {
    var yb = topo - 0.0278;
    bloco(mt, -0.02515, 0.02515, 0, 0.011, -0.02515, 0.02515, null, 0.008);
    bloco(mt, -0.017, 0.017, 0.010, yb + 0.010, -0.017, 0.017, null, 0.004);
    bloco(mt, -0.017, 0.017, yb - 0.022, yb, 0.012, 0.1512, null, 0.004);
    bloco(mt, -0.011, 0.011, yb + 0.008, topo - 0.009, -0.014, 0.010, null, 0.003);
    bloco(mt, -0.016, 0.016, topo - 0.010, topo, -0.017, 0.066, null, 0.003);
  }
  function kiraComando(mt, s, x, z) {
    bloco(mt, x - 0.02525, x + 0.02525, 0, 0.0125, z - 0.02525, z + 0.02525, null, 0.006);
    bloco(mt, x - 0.012, x + 0.012, 0.011, 0.056, z - 0.012, z + 0.012, null, 0.004);
    bloco(mt, x - (s < 0 ? 0.067 : 0.012), x + (s > 0 ? 0.067 : 0.012), 0.052, 0.0632, z - 0.012, z + 0.012, null, 0.003);
  }
  function kiraMisturador(mt) {
    [-1, 1].forEach(function (s) { kiraComando(mt, s, s * 0.100, 0); });
    bloco(mt, -0.02525, 0.02525, 0, 0.011, -0.02525, 0.02525, null, 0.008);
    bloco(mt, -0.017, 0.017, 0.010, 0.1195, -0.017, 0.017, null, 0.004);
    bloco(mt, -0.017, 0.017, 0.0975, 0.1195, 0.012, 0.1512, null, 0.004);
  }
  function kiraBide(mt) {
    kiraComando(mt, -1, -0.0925, 0); kiraComando(mt, 1, 0.0925, 0);
    bloco(mt, -0.02525, 0.02525, 0, 0.0125, -0.05325, -0.00275, null, 0.006);
    bloco(mt, -0.012, 0.012, 0.011, 0.060, -0.040, -0.016, null, 0.004);
  }
  function kiraParede(mt) {
    bloco(mt, -0.03025, 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004);
    bloco(mt, -0.018, 0.018, -0.018, 0.018, 0.012, 0.100, null, 0.004);
    bloco(mt, -0.017, 0.017, -0.010, 0.012, 0.095, 0.2387, null, 0.004);
    bloco(mt, 0.015, 0.042, -0.012, 0.012, 0.070, 0.092, null, 0.003);
    bloco(mt, 0.039, 0.053, -0.016, -0.004, 0.072, 0.172, null, 0.003);
  }
  function kiraParedeMisturador(mt) {
    [-1, 0, 1].forEach(function (s) { bloco(mt, s * 0.097 - 0.03025, s * 0.097 + 0.03025, -0.03025, 0.03025, 0, 0.0145, null, 0.004); });
    bloco(mt, -0.017, 0.017, -0.011, 0.011, 0.012, 0.2393, null, 0.004);
    [-1, 1].forEach(function (s) {
      bloco(mt, s * 0.097 - 0.013, s * 0.097 + 0.013, -0.013, 0.013, 0.012, 0.074, null, 0.004);
      bloco(mt, Math.min(s * 0.085, s * 0.180), Math.max(s * 0.085, s * 0.180), -0.011, 0.011, 0.066, 0.078, null, 0.003);
    });
  }
  /* Priori: corpo inclinado para a frente, de seção arredondada, com a alavanca chata deitada no alto */
  function prioriPe(m, x, z, w, d) { bloco(m, x - w / 2, x + w / 2, 0, 0.012, z - d / 2, z + d / 2, null, 0.011); }
  function prioriCorpo(mt, comAlavanca) {
    prioriPe(mt, 0, 0, 0.064, 0.050);
    secao(mt, [[0, 0.008, -0.002], [0, 0.060, 0.022], [0, 0.112, 0.052], [0, 0.140, 0.072]], [[0.0245, 0.019], [0.0215, 0.0165], [0.0215, 0.016], [0.0215, 0.016]], 4);
    secao(mt, [[0, 0.142, 0.060], [0, 0.128, 0.090], [0, 0.112, 0.130], [0, 0.104, 0.148]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
    if (comAlavanca) secao(mt, [[0, 0.155, 0.044], [0, 0.172, 0.052], [0, 0.160, 0.080], [0, 0.141, 0.112]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
  }
  function prioriComando(mt, x, z) {
    prioriPe(mt, x, z, 0.052, 0.052);
    bloco(mt, x - 0.016, x + 0.016, 0.010, 0.072, z - 0.017, z + 0.017, null, 0.008);
    secao(mt, [[x, 0.070, z - 0.006], [x, 0.090, z - 0.004], [x, 0.083, z + 0.022], [x, 0.068, z + 0.046]].map(function (q) { return [q[0], q[1], q[2]]; }), [[0.013, 0.007], [0.0145, 0.0055], [0.0145, 0.0045], [0.0135, 0.004]], 4);
  }
  function prioriMisturador(mt) {
    [-1, 1].forEach(function (s) { prioriComando(mt, s * 0.105, 0); });
    prioriCorpo(mt, false);
  }
  function prioriBide(mt) {
    prioriComando(mt, -0.0925, 0); prioriComando(mt, 0.0925, 0);
    prioriPe(mt, 0, -0.029, 0.052, 0.052);
    bloco(mt, -0.014, 0.014, 0.010, 0.074, -0.043, -0.015, null, 0.007);
    bloco(mt, -0.0305, 0.0305, 0.072, 0.084, -0.038, -0.020, null, 0.004);
  }
  function prioriBicaParede(mt) {
    secao(mt, [[0, 0.000, 0.012], [0, 0.002, 0.090], [0, -0.001, 0.150], [0, -0.014, 0.195], [0, -0.038, 0.222], [0, -0.052, 0.232]],
      [[0.0155, 0.018], [0.0145, 0.012], [0.0145, 0.011], [0.015, 0.010], [0.016, 0.0085], [0.016, 0.007]], 4);
  }
  function prioriCanopla(m, x) { bloco(m, x - 0.030, x + 0.030, -0.030, 0.030, 0, 0.014, null, 0.014); }
  function prioriParede(mt) {
    prioriCanopla(mt, 0); prioriBicaParede(mt);
    secao(mt, [[0, 0.000, 0.199], [0, -0.012, 0.220], [0, -0.028, 0.234], [0, -0.048, 0.2405]], [[0.012, 0.0045], [0.0145, 0.0045], [0.015, 0.004], [0.015, 0.0035]], 4);
  }
  function prioriParedeMisturador(mt) {
    prioriCanopla(mt, 0); prioriBicaParede(mt);
    [-1, 1].forEach(function (s) {
      var x = s * 0.097;
      prioriCanopla(mt, x);
      haste(mt, [x, 0, 0.012], [x, 0, 0.082], 0.0155, 16);
      bloco(mt, x - 0.0135, x + 0.0135, -0.070, 0.008, 0.081, 0.091, null, 0.004);
    });
  }
  /* ---------- Provence (pág. 25), Astor (26) e Match (27) ---------- */
  /* Provence: coluna torneada com anéis (o ar clássico da linha) e alavanca fina com bolinha na ponta */
  function provColuna(m, x, z, h) {
    torno(m, [[0.0265, 0, 1], [0.0262, 0.006], [0.021, 0.012], [0.0145, 0.020], [0.0135, 0.032, 1], [0.017, 0.034, 1], [0.017, 0.040, 1], [0.0128, 0.042], [0.0142, h - 0.040], [0.017, h - 0.022, 1], [0.017, h - 0.016, 1], [0.011, h - 0.012], [0.008, h, 1], [0, h]], 18, { c: [x, 0, z] });
  }
  function provAlavanca(m, p, d, L) {
    var u = nrm(d), q = soma(p, esc(u, L - 0.007));
    haste(m, p, soma(p, esc(u, 0.018)), 0.0065, 10);
    haste(m, soma(p, esc(u, 0.016)), q, 0.0042, 8);
    torno(m, [[0, 0], [0.0062, 0.0025], [0.0075, 0.007], [0.0062, 0.0115], [0, 0.014]], 10, { c: soma(q, esc(u, -0.004)), eixo: u });
  }
  function provBocal(m, p, d) { torno(m, [[0.0095, 0, 1], [0.0128, 0.002, 1], [0.0128, 0.014, 1], [0.0095, 0.016], [0, 0.016]], 14, { c: p, eixo: nrm(d) }); }
  function provTorneira(mt) {
    provColuna(mt, 0, 0, 0.176);
    tubo(mt, [[0, 0.108, 0.006], [0, 0.130, 0.040], [0, 0.133, 0.090], [0, 0.118, 0.118], [0, 0.096, 0.130]], 0.0105, 12, { rc: 0.022, up: [1, 0, 0] });
    provBocal(mt, [0, 0.098, 0.129], [0, -0.94, 0.34]);
    provAlavanca(mt, [0, 0.187, -0.008], [0, 0.10, 1], 0.090);
    haste(mt, [0, 0.170, 0], [0, 0.199, 0], 0.008, 10);
  }
  function provComandoMesa(m, x, z, s) {
    provColuna(m, x, z, 0.110);
    haste(m, [x, 0.105, z], [x, 0.123, z], 0.008, 10);
    if (s) provAlavanca(m, [x, 0.115, z], [s, 0.05, 0], 0.071);
    else { provAlavanca(m, [x, 0.115, z], [1, 0, 0], 0.040); provAlavanca(m, [x, 0.115, z], [-1, 0, 0], 0.040); }
  }
  function provMisturador(mt) {
    var cam = [[0, 0.150, 0]];
    [-1, 1].forEach(function (s) { provComandoMesa(mt, s * 0.105, 0, s); });
    provColuna(mt, 0, 0, 0.165);
    cam.push([0, 0.209, 0]);
    arcoYZ(cam, 0.209, 0.0745, 0.0745, 0, Math.PI - 0.14, 12);
    tubo(mt, cam, 0.0105, 12, { rc: 0, up: [1, 0, 0] });
    provBocal(mt, cam[cam.length - 1], [0, -0.99, -0.14]);
  }
  function provBide(mt) { provComandoMesa(mt, -0.0925, 0, -1); provComandoMesa(mt, 0.0925, 0, 1); provComandoMesa(mt, 0, -0.028, 0); }
  function provCanopla(m, x) { torno(m, [[0.030, 0, 1], [0.030, 0.006], [0.024, 0.012], [0.019, 0.016, 1], [0.019, 0.022]], 20, { c: [x, 0, 0], eixo: [0, 0, 1] }); }
  function provParedeMisturador(mt) {
    var cam = [[0, 0, 0.090]];
    [-1, 1].forEach(function (s) {
      provCanopla(mt, s * 0.097);
      torno(mt, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.012, 0.064], [0.012, 0.090, 1], [0.017, 0.092, 1], [0.017, 0.100, 1], [0.009, 0.102], [0.009, 0.112]], 16, { c: [s * 0.097, 0, 0.020], eixo: [0, 0, 1] });
      provAlavanca(mt, [s * 0.097, 0, 0.127], [s, 0, 0], 0.071);
    });
    provCanopla(mt, 0);
    torno(mt, [[0.0145, 0, 1], [0.0175, 0.004, 1], [0.0175, 0.060, 1], [0.0105, 0.064]], 16, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
    cam.push([0, 0, 0.195]);
    arcoYZ(cam, -0.043, 0.195, 0.043, Math.PI / 2, Math.PI / 2 + 1.33, 8);
    tubo(mt, [[0, 0, 0.076]].concat(cam), 0.0105, 12, { rc: 0, up: [1, 0, 0] });
    provBocal(mt, cam[cam.length - 1], [0, -0.97, 0.24]);
  }
  function provParede(mt) {
    var cam = [[0, 0, 0.012], [0, 0, 0.110], [0, 0, 0.190]];
    provCanopla(mt, 0);
    arcoYZ(cam, -0.045, 0.190, 0.045, Math.PI / 2, Math.PI / 2 + 1.31, 8);
    tubo(mt, cam, 0.0108, 12, { rc: 0, up: [1, 0, 0] });
    provBocal(mt, cam[cam.length - 1], [0, -0.97, 0.26]);
    torno(mt, [[0.0165, 0, 1], [0.0165, 0.030, 1], [0.0135, 0.032]], 16, { c: [0, 0, 0.035], eixo: [0, 0, 1] });
    haste(mt, [0, 0.008, 0.050], [0, 0.066, 0.050], 0.010, 12);
    torno(mt, [[0.014, 0, 1], [0.014, 0.006, 1], [0.0085, 0.008]], 14, { c: [0, 0.030, 0.050] });
    provAlavanca(mt, [0, 0.070, 0.050], [0, 0.08, 1], 0.071);
  }
  /* Astor: coluna e bica de seção retangular e o comando em disco com um friso em pé */
  function astorDisco(m, c, eixo, r, h) {
    var a = nrm(eixo), b = baseDe(a), u = Math.abs(a[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], v = vx(a, u), top = soma(c, esc(a, h)), an = [], i, e = [-r * 0.92, r * 0.92];
    torno(m, [[r, 0, 1], [r, h * 0.62, 1], [r * 0.93, h * 0.66], [r * 0.93, h * 0.70, 1], [0, h * 0.70]], 22, { c: c, eixo: a });
    for (i = 0; i < 2; i++) {
      var q = soma(c, esc(u, e[i]));
      an.push([soma(soma(q, esc(v, 0.0075)), esc(a, h)), soma(soma(q, esc(v, -0.0075)), esc(a, h)), soma(soma(q, esc(v, -0.0075)), esc(a, h * 0.66)), soma(soma(q, esc(v, 0.0075)), esc(a, h * 0.66))]);
    }
    var i0 = m.f.length; loft(m, an); orientar(m, i0);
  }
  function astorBase(m, x, z) { torno(m, [[0.030, 0, 1], [0.030, 0.011, 1], [0.028, 0.012], [0, 0.012]], 24, { c: [x, 0, z] }); }
  function astorTorneira(mt, yb) {
    /* yb = alto da bica; o disco vai por cima do corpo */
    astorBase(mt, 0, 0);
    bloco(mt, -0.021, 0.021, 0.010, yb, -0.017, 0.015, null, 0.006);
    bloco(mt, -0.021, 0.021, yb - 0.020, yb, 0.008, 0.151, null, 0.005);
    astorDisco(mt, [0, yb - 0.001, -0.001], [0, 1, 0], 0.0255, 0.036);
  }
  function astorMisturador(mt) {
    [-1, 1].forEach(function (s) { astorDisco(mt, [s * 0.100, 0, 0], [0, 1, 0], 0.029, 0.035); });
    astorBase(mt, 0, 0);
    bloco(mt, -0.021, 0.021, 0.010, 0.069, -0.016, 0.016, null, 0.006);
    bloco(mt, -0.021, 0.021, 0.049, 0.069, 0.008, 0.138, null, 0.005);
  }
  function astorBide(mt) { [-1, 0, 1].forEach(function (s) { astorDisco(mt, [s * 0.0925, 0, s ? 0 : -0.028], [0, 1, 0], 0.0275, 0.035); }); }
  function astorParede(mt) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.013, 1], [0.027, 0.015], [0, 0.015]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
    bloco(mt, -0.020, 0.020, -0.018, 0.014, 0.013, 0.105, null, 0.007);
    bloco(mt, -0.022, 0.022, -0.012, 0.012, 0.095, 0.240, null, 0.004);
    haste(mt, [0.018, 0, 0.084], [0.040, 0, 0.084], 0.012, 14);
    astorDisco(mt, [0.038, 0, 0.084], [1, 0, 0], 0.0235, 0.024);
  }
  /* Match: volante em bloco em cruz (quatro braços grossos) */
  function matchVolante(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), u = Math.abs(a[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], v = vx(a, u), k;
    for (k = 0; k < 4; k++) {
      var d = k === 0 ? u : (k === 1 ? v : (k === 2 ? esc(u, -1) : esc(v, -1))), lat = vx(a, d), an = [], r = [0.002, 0.0255], i;
      for (i = 0; i < 2; i++) {
        var q = soma(c, esc(d, r[i]));
        an.push([soma(soma(q, esc(lat, 0.0085)), esc(a, 0.028)), soma(soma(q, esc(lat, -0.0085)), esc(a, 0.028)), soma(q, esc(lat, -0.0085)), soma(q, esc(lat, 0.0085))]);
      }
      var i0 = m.f.length; loft(m, an); orientar(m, i0);
    }
  }
  function matchBase(m, x, z) { bloco(m, x - 0.0255, x + 0.0255, 0, 0.012, z - 0.0255, z + 0.0255, null, 0.0015); }
  function matchComando(m, x, z) {
    matchBase(m, x, z);
    haste(m, [x, 0.010, z], [x, 0.022, z], 0.016, 14);
    matchVolante(m, [x, 0.020, z], [0, 1, 0]);
  }
  function matchBica(m, yb) {
    var cam = [[0, yb, 0], [0, (yb + 0.175) / 2, 0]];
    arcoYZ(cam, 0.175, 0.070, 0.070, 0, Math.PI - 0.14, 14);
    fita(m, cam, 0.020, 0.0125);
  }
  function matchTorneira(mt) {
    matchBase(mt, 0, 0);
    bloco(mt, -0.010, 0.010, 0.010, 0.090, -0.0065, 0.0065, null, 0.001);
    matchBica(mt, 0.088);
    haste(mt, [0.008, 0.075, 0], [0.050, 0.075, 0], 0.0115, 14);
    matchVolante(mt, [0.046, 0.075, 0], [1, 0, 0]);
  }
  function matchMisturador(mt) {
    [-1, 1].forEach(function (s) { matchComando(mt, s * 0.100, 0); });
    matchBase(mt, 0, 0);
    matchBica(mt, 0.010);
  }
  function matchBide(mt) { matchComando(mt, -0.0925, 0); matchComando(mt, 0.0925, 0); matchComando(mt, 0, -0.028); }
  function matchParede(mt) {
    bloco(mt, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
    haste(mt, [0, 0, 0.014], [0, 0, 0.096], 0.0125, 16);
    cityBicaParede(mt, 0.094, 0.232, -0.051, 1.30);
    haste(mt, [0.010, 0, 0.079], [0.050, 0, 0.079], 0.0115, 14);
    matchVolante(mt, [0.046, 0, 0.079], [1, 0, 0]);
  }
  /* ---------- Adhara (pág. 28) e Stillo / Stillo Colors (29 e 30) ---------- */
  function adharaCruz(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), h = soma(c, esc(a, 0.006)), k;
    torno(m, [[0.0095, 0, 1], [0.0095, 0.012, 1], [0, 0.0125]], 12, { c: c, eixo: a });
    for (k = 0; k < 4; k++) {
      var t = TAU * k / 4 + Math.PI / 2, d = soma(esc(b[0], Math.cos(t)), esc(b[1], Math.sin(t)));
      haste(m, h, soma(h, esc(d, 0.033)), 0.0044, 8);
    }
  }
  function adharaComando(m, x, z, alto) {
    torno(m, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.012, 1], [0.0165, alto - 0.032, 1], [0.0085, alto - 0.030, 1], [0.0085, alto - 0.012]], 20, { c: [x, 0, z] });
    adharaCruz(m, [x, alto - 0.012, z], [0, 1, 0]);
  }
  function adharaBica(m, topo, alcance, yf) {
    var R = 0.0685, yc = topo - 0.0125 - R, cam = [[0, 0.008, 0], [0, yc / 2, 0]];
    arcoYZ(cam, yc, R, R, 0, Math.PI - 0.14, 14);
    cam.push([0, yf, alcance]);
    tubo(m, cam, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
  }
  function adharaTorneira(mt) {
    bloco(mt, -0.026, 0.131, 0, 0.012, -0.026, 0.026, null, 0.025);
    adharaBica(mt, 0.271, 0.145, 0.180);
    adharaComando(mt, 0.105, 0, 0.091);
  }
  function adharaMisturador(mt) {
    [-1, 1].forEach(function (s) { adharaComando(mt, s * 0.105, 0, 0.090); });
    torno(mt, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0125, 0.012]], 20, { c: [0, 0, 0] });
    adharaBica(mt, 0.279, 0.145, 0.188);
  }
  function adharaBide(mt) { adharaComando(mt, -0.0925, 0, 0.0895); adharaComando(mt, 0.0925, 0, 0.0895); adharaComando(mt, 0, -0.028, 0.0895); }
  function adharaCanopla(m, x, r) { torno(m, [[r, 0, 1], [r, 0.014, 1], [r * 0.85, 0.016], [0, 0.016]], 22, { c: [x, 0, 0], eixo: [0, 0, 1] }); }
  function adharaBicaParede(m, z1) {
    var cam = [[0, 0, 0.012], [0, 0, 0.100]];
    arcoYZ(cam, -0.038, z1 - 0.058, 0.038, Math.PI / 2, Math.PI / 2 + 1.31, 8);
    cam.push([0, -0.076, z1 - 0.010]);
    tubo(m, cam, 0.0125, 14, { rc: 0, up: [1, 0, 0] });
  }
  function adharaComandoParede(m, x, z) {
    torno(m, [[0.0175, 0, 1], [0.0175, z - 0.040, 1], [0.0085, z - 0.038, 1], [0.0085, z - 0.012]], 16, { c: [x, 0, 0.012], eixo: [0, 0, 1] });
    adharaCruz(m, [x, 0, z - 0.002], [0, 0, 1]);
  }
  function adharaParede(mt) {
    adharaCanopla(mt, 0, 0.026); adharaCanopla(mt, 0.105, 0.026);
    adharaBicaParede(mt, 0.258);
    adharaComandoParede(mt, 0.105, 0.093);
  }
  function adharaParedeMisturador(mt) {
    adharaCanopla(mt, 0, 0.027); adharaBicaParede(mt, 0.245);
    [-1, 1].forEach(function (s) { adharaCanopla(mt, s * 0.095, 0.027); adharaComandoParede(mt, s * 0.095, 0.081); });
  }
  /* Stillo: fuste quadrado inclinado, cabeça com o pino redondo do lado e a alavanca chata deitada para a frente */
  function stilloCabeca(m, anel, y, z) {
    haste(m, [0.012, y, z], [0.040, y, z], 0.014, 16);
    haste(anel, [0.039, y, z], [0.043, y, z], 0.0145, 16);
    haste(m, [0.042, y, z], [0.049, y, z], 0.011, 14);
    bloco(m, 0.047, 0.055, y - 0.006, y + 0.006, z - 0.004, z + 0.048, null, 0.001);
  }
  function stilloTorneira(mt, partes, alta, cor) {
    var m = cityPintada(mt, partes, cor), yt = alta ? 0.310 : 0.186;
    bloco(m, -0.025, 0.025, 0, 0.0125, -0.025, 0.025, null, 0.0015);
    fita(m, alta ? [[0, 0.010, 0], [0, 0.136, 0], [0, yt - 0.006, 0.108]] : [[0, 0.010, 0], [0, yt - 0.006, 0.108]], 0.030, 0.022);
    bloco(m, -0.013, 0.013, yt - 0.009, yt + 0.013, 0.094, 0.130, null, 0.003);
    fita(m, [[0, yt + 0.004, 0.126], [0, yt - 0.004, 0.152]], 0.024, 0.012);
    stilloCabeca(m, mt, yt, 0.108);
  }
  function stilloParede(mt, partes, cor) {
    var m = cityPintada(mt, partes, cor);
    bloco(m, -0.0295, 0.0295, -0.0295, 0.0295, 0, 0.016, null, 0.0015);
    bloco(m, -0.012, 0.012, -0.010, 0.010, 0.014, 0.172, null, 0.002);
    haste(m, [-0.013, 0, 0.172], [0.013, 0, 0.172], 0.017, 16);
    fita(m, [[0, -0.002, 0.180], [0, -0.048, 0.210]], 0.024, 0.014);
    haste(m, [0.012, 0, 0.172], [0.040, 0, 0.172], 0.014, 16);
    haste(mt, [0.039, 0, 0.172], [0.043, 0, 0.172], 0.0145, 16);
    haste(m, [0.042, 0, 0.172], [0.049, 0, 0.172], 0.011, 14);
    paraOLado(m, 1, 0.051, 0.172, function (t) { bica(t, [[0, 0.002, -0.005], [0, -0.020, -0.001], [0, -0.052, 0.006]], [[0.004, 0.009], [0.004, 0.0075], [0.004, 0.006]], 10, 4); });
  }
  function stilloComandoMesa(m, x, z, s, alto) {
    bloco(m, x - 0.025, x + 0.025, 0, 0.012, z - 0.025, z + 0.025, null, 0.0015);
    torno(m, [[0.0175, 0, 1], [0.0165, 0.030, 1], [0.0105, 0.032, 1], [0.0085, alto - 0.022]], 16, { c: [x, 0.012, z] });
    bloco(m, x - (s < 0 ? 0.060 : (s > 0 ? 0.012 : 0.028)), x + (s > 0 ? 0.060 : (s < 0 ? 0.012 : 0.028)), alto - 0.012, alto, z - 0.008, z + 0.008, null, 0.001);
  }
  function stilloMisturador(mt) {
    var cam = [[0, 0.010, 0], [0, 0.066, 0]];
    [-1, 1].forEach(function (s) { stilloComandoMesa(mt, s * 0.105, 0, s, 0.067); });
    bloco(mt, -0.025, 0.025, 0, 0.012, -0.025, 0.025, null, 0.0015);
    arcoYZ(cam, 0.1205, 0.070, 0.070, 0, Math.PI - 0.14, 14);
    fita(mt, cam, 0.020, 0.0125);
  }
  function stilloBide(mt) { stilloComandoMesa(mt, -0.0925, 0, -1, 0.0717); stilloComandoMesa(mt, 0.0925, 0, 1, 0.0717); stilloComandoMesa(mt, 0, -0.028, 0, 0.0717); }
  function stilloParedeMisturador(mt) {
    [-1, 0, 1].forEach(function (s) { bloco(mt, s * 0.097 - 0.030, s * 0.097 + 0.030, -0.030, 0.030, 0, 0.016, null, 0.0015); });
    cityBicaParede(mt, 0.014, 0.236, -0.051, 1.15);
    [-1, 1].forEach(function (s) {
      var x = s * 0.097;
      torno(mt, [[0.0175, 0, 1], [0.0165, 0.050, 1], [0.0105, 0.052, 1], [0.0085, 0.078]], 16, { c: [x, 0, 0.014], eixo: [0, 0, 1] });
      bloco(mt, x - (s < 0 ? 0.058 : 0.012), x + (s > 0 ? 0.058 : 0.012), -0.008, 0.008, 0.088, 0.097, null, 0.001);
    });
  }
  /* ---------- Uno monobloco (pág. 38): um furo só, os dois comandos em cruz no corpo, com alavancas de pino, e o ganso ---------- */
  function unoMonobloco(mt) {
    var R = 0.0715, yc = 0.283 - 0.0105 - R, cam = [[0, 0.085, 0], [0, yc, 0]];
    torno(mt, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.0125, 1], [0.019, 0.022, 1], [0.0215, 0.024], [0.0215, 0.082, 1], [0.016, 0.086, 1], [0.0125, 0.096], [0.0105, 0.100]], 22, { c: [0, 0, 0] });
    [-1, 1].forEach(function (s) {
      haste(mt, [s * 0.015, 0.051, 0], [s * 0.0685, 0.051, 0], 0.0165, 18);
      haste(mt, [s * 0.058, 0.060, 0], [s * 0.058, 0.109, 0], 0.0048, 10);
    });
    arcoYZ(cam, yc, R, R, 0, Math.PI - 0.39, 14);
    tubo(mt, cam, 0.0105, 14, { rc: 0, up: [1, 0, 0] });
    var f = cam[cam.length - 1];
    torno(mt, [[0.0105, 0, 1], [0.0135, 0.001, 1], [0.0135, 0.020, 1], [0.0105, 0.022], [0, 0.022]], 16, { c: f, eixo: [0, -0.92, 0.39] });
  }
  /* ---------- 130 a 143: cozinha Itapema Bella (pág. 100), Delicatta (101) e Riva (102) ----------
     As três linhas têm o mesmo corpo; muda o pé e o volante. Nas de parede o eixo da água é y = 0 e a parede z = 0; z0 = eixo do cano que sobe. */
  function cozAncora(mt, x, canopla) {
    torno(mt, [[canopla, 0, 1], [canopla, 0.010, 1], [canopla * 0.72, 0.030], [0.0145, 0.034]], 20, { c: [x, 0, 0], eixo: [0, 0, 1] });
  }
  /* bica baixa em U: sobe do corpo, vai reta à frente e desce no arejador articulado */
  function cozBicaU(mt, z0, alto, alcance) {
    var y = alto - 0.0095;
    tubo(mt, [[0, 0, z0], [0, y, z0], [0, y, z0 + alcance], [0, 0.040, z0 + alcance]], 0.0095, 10, { rc: 0.024, up: [1, 0, 0] });
    torno(mt, [[0.0135, 0, 1], [0.0135, 0.008, 1], [0.0095, 0.012]], 12, { c: [0, 0.008, z0], eixo: [0, 1, 0] });
    torno(mt, [[0.0118, 0, 1], [0.0118, 0.024, 1], [0.0095, 0.026]], 12, { c: [0, 0.019, z0 + alcance], eixo: [0, 1, 0] });
  }
  function cozTorneiraBancada(mt, pe, vol) {
    pe(mt, 0, 0);
    haste(mt, [0, 0.010, 0], [0, 0.090, 0], 0.0136, 14);
    gansoMesa(mt, 0.088, 0.284, 0.0735, 0.0095, 0.207);
    vol(mt, [0.010, 0.055, 0], [1, 0, 0]);
  }
  function cozTorneiraMural(mt, vol) {
    cozAncora(mt, 0, 0.0265);
    haste(mt, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
    haste(mt, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
    gansoMesa(mt, 0.022, 0.229, 0.0735, 0.0095, 0.152, 0.050);
    vol(mt, [0.008, 0, 0.056], [0.707, 0, 0.707]);
  }
  function cozMisturadorBancada(mt, pe, vol, yv, fuso) {
    [-1, 1].forEach(function (s) {
      pe(mt, s * 0.1, 0);
      haste(mt, [s * 0.1, 0.010, 0], [s * 0.1, yv + 0.004, 0], 0.0145, 10);
      /* Delicatta: corpo em fuso debaixo da cruzeta, que fica alta (desenho: cruzeta a ~90 mm da bancada) */
      if (fuso) torno(mt, [[0.0145, 0.030], [0.0190, 0.052], [0.0125, 0.072, 1], [0.0105, 0.076]], 16, { c: [s * 0.1, 0, 0] });
      vol(mt, [s * 0.1, yv, 0], [0, 1, 0]);
    });
    haste(mt, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
    haste(mt, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
    gansoMesa(mt, 0.064, 0.268, 0.0735, 0.0095, 0.191);
  }
  function cozPonteMural(mt, vol, z0) {
    [-1, 1].forEach(function (s) {
      cozAncora(mt, s * 0.1, 0.026);
      haste(mt, [s * 0.1, 0, 0.030], [s * 0.1, 0, 0.066], 0.0135, 10);
      vol(mt, [s * 0.1, 0, 0.060], [0, 0, 1]);
    });
    haste(mt, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
    haste(mt, [0, 0, 0.048], [0, 0, z0], 0.0120, 12);
    haste(mt, [0, -0.012, z0], [0, 0.022, z0], 0.0130, 14);
  }
  function trioPe(m, x, z) { torno(m, [[0.025, 0, 1], [0.025, 0.012, 1], [0.017, 0.0125, 1], [0.0155, 0.018]], 24, { c: [x, 0, z || 0] }); }
  function trioVolante(m, c, eixo) {
    var a = nrm(eixo);
    torno(m, [[0.0155, 0, 1], [0.012, 0.024, 1], [0.006, 0.026]], 16, { c: c, eixo: a });
    cruzeta(m, soma(c, esc(a, 0.033)), a, 0.030, { N: 16 }, -Math.PI / 6);
  }
  /* DocolVitta: alavanca chata e comprida (a ponta mais larga é a pega) */
  function vittaAlavanca(m, de, ate) {
    var meio = [de[0] + (ate[0] - de[0]) * 0.55, de[1] + (ate[1] - de[1]) * 0.55, de[2] + (ate[2] - de[2]) * 0.55];
    haste(m, de, meio, 0.0042, 8);
    haste(m, meio, ate, 0.0075, 8);
  }
  function cozVitta(mt, k) {
    var disco = function (x) { torno(mt, [[0.026, 0, 1], [0.026, 0.010, 1], [0.0145, 0.0105]], 24, { c: [x, 0, 0] }); };
    if (k === 0) {
      disco(0);
      haste(mt, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
      gansoMesa(mt, 0.088, 0.282, 0.0765, 0.0095, 0.189);
      haste(mt, [0, 0.052, 0], [0.054, 0.052, 0], 0.0150, 14);
      vittaAlavanca(mt, [0.042, 0.060, 0], [0.0875, 0.146, 0]);
    } else if (k === 1) {
      cozAncora(mt, 0, 0.026);
      haste(mt, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
      haste(mt, [0, -0.014, 0.050], [0, 0.024, 0.050], 0.0136, 14);
      gansoMesa(mt, 0.022, 0.229, 0.0765, 0.0095, 0.136, 0.050);
      haste(mt, [0, 0, 0.050], [0.036, 0, 0.086], 0.0150, 14);
      vittaAlavanca(mt, [0.031, 0.008, 0.081], [0.038, 0.098, 0.088]);
    } else if (k === 2) {
      [-1, 1].forEach(function (s) {
        disco(s * 0.1);
        haste(mt, [s * 0.1, 0.008, 0], [s * 0.1, 0.090, 0], 0.0150, 14);
        vittaAlavanca(mt, [s * 0.1, 0.086, 0], [s * 0.145, 0.114, 0]);
      });
      haste(mt, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
      haste(mt, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
      gansoMesa(mt, 0.064, 0.261, 0.0765, 0.0095, 0.169);
    } else {
      [-1, 1].forEach(function (s) {
        cozAncora(mt, s * 0.1, 0.026);
        haste(mt, [s * 0.1, 0, 0.030], [s * 0.1, 0, 0.102], 0.0145, 14);
        vittaAlavanca(mt, [s * 0.1, 0.008, 0.088], [s * 0.1, 0.098, 0.096]);
      });
      haste(mt, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
      haste(mt, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
      haste(mt, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
      gansoMesa(mt, 0.020, 0.229, 0.0785, 0.0095, 0.136, 0.082);
    }
  }
  /* Uno: corpo liso com pino fino de comando (nas de um volante ele fica de pé; no misturador de mesa aponta para a frente) */
  function cozUno(mt, k) {
    var disco = function (x) { torno(mt, [[0.026, 0, 1], [0.026, 0.009, 1], [0.0145, 0.0095]], 24, { c: [x, 0, 0] }); };
    var pino = function (de, ate) { haste(mt, de, ate, 0.0042, 8); };
    if (k === 0) {
      disco(0);
      haste(mt, [0, 0.008, 0], [0, 0.090, 0], 0.0136, 14);
      gansoMesa(mt, 0.088, 0.282, 0.0765, 0.0095, 0.190);
      haste(mt, [0, 0.052, 0], [0.052, 0.052, 0], 0.0155, 16);
      pino([0.040, 0.060, 0], [0.040, 0.111, 0]);
    } else if (k === 1) {
      cozAncora(mt, 0, 0.026);
      haste(mt, [0, 0, 0.030], [0, 0, 0.051], 0.0135, 12);
      haste(mt, [0, -0.014, 0.051], [0, 0.024, 0.051], 0.0136, 14);
      gansoMesa(mt, 0.022, 0.229, 0.0765, 0.0095, 0.137, 0.051);
      haste(mt, [0, 0, 0.051], [0.032, 0, 0.083], 0.0155, 16);
      pino([0.026, 0.008, 0.077], [0.026, 0.059, 0.077]);
    } else if (k === 2) {
      [-1, 1].forEach(function (s) {
        disco(s * 0.1);
        haste(mt, [s * 0.1, 0.008, 0], [s * 0.1, 0.090, 0], 0.0155, 16);
        pino([s * 0.1, 0.076, 0.010], [s * 0.112, 0.076, 0.058]);
      });
      haste(mt, [-0.1, 0.040, 0], [0.1, 0.040, 0], 0.0097, 10);
      haste(mt, [0, 0.028, 0], [0, 0.066, 0], 0.0130, 14);
      gansoMesa(mt, 0.064, 0.263, 0.0765, 0.0095, 0.171);
    } else {
      [-1, 1].forEach(function (s) {
        cozAncora(mt, s * 0.1, 0.026);
        haste(mt, [s * 0.1, 0, 0.030], [s * 0.1, 0, 0.098], 0.0155, 16);
        pino([s * 0.1, 0.008, 0.088], [s * 0.1, 0.059, 0.088]);
      });
      haste(mt, [-0.1, 0, 0.048], [0.1, 0, 0.048], 0.0097, 10);
      haste(mt, [0, 0, 0.048], [0, 0, 0.082], 0.0120, 12);
      haste(mt, [0, -0.012, 0.082], [0, 0.022, 0.082], 0.0130, 14);
      gansoMesa(mt, 0.020, 0.2285, 0.0765, 0.0095, 0.137, 0.082);
    }
  }
  /* bica em arco de tubo redondo, num plano x = cx: sobe de y0, vira à frente (z0 + alcance) e desce no arejador */
  function cozGanso(m, cx, z0, y0, topo, alcance, r, saida) {
    var R = alcance / 2, yc = topo - R - r, cam = [[cx, y0, z0], [cx, (y0 + yc) / 2, z0], [cx, yc, z0]], i, a;
    for (i = 1; i <= 12; i++) { a = Math.PI - (Math.PI - 0.06) * i / 12; cam.push([cx, yc + R * Math.sin(a), z0 + R + R * Math.cos(a)]); }
    cam.push([cx, saida + 0.011, z0 + alcance]);
    tubo(m, cam, r, 10, { rc: 0, up: [1, 0, 0] });
    torno(m, [[r, 0, 1], [r * 1.2, 0.001, 1], [r * 1.2, 0.016, 1], [r * 0.7, 0.017]], 12, { c: [cx, saida + 0.011, z0 + alcance], eixo: nrm([0, -1, 0.30]) });
  }
  /* DocolCity: a mesma bica, de seção retangular */
  function cozGansoChato(m, cx, z0, y0, topo, alcance, saida) {
    var R = alcance / 2, yc = topo - R - 0.0085, cam = [[cx, y0, z0], [cx, yc, z0]], i, a;
    for (i = 0; i <= 10; i++) { a = Math.PI - Math.PI * i / 10; cam.push([cx, yc + R * Math.sin(a), z0 + R + R * Math.cos(a)]); }
    cam.push([cx, saida + 0.022, z0 + alcance]);
    bica(m, cam, cam.map(function () { return [0.012, 0.0085]; }), 12, 5);
    bloco(m, cx - 0.011, cx + 0.011, saida, saida + 0.022, z0 + alcance - 0.011, z0 + alcance + 0.011, null, 0.006);
  }
  function cozCity(mt, k) {
    if (k === 0) {
      cityPe(mt, 0.028, 0);
      cityVolante(mt, [0.028, 0.064, 0], [0, 1, 0]);
      haste(mt, [0.028, 0.040, 0], [-0.028, 0.040, 0], 0.0125, 14);
      cozGansoChato(mt, -0.028, 0, 0.030, 0.289, 0.166, 0.171);
    } else if (k === 1) {
      torno(mt, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.014]], 24, { c: [0.020, 0, 0], eixo: [0, 0, 1] });
      haste(mt, [0.020, 0, 0.010], [0.020, 0, 0.080], 0.0150, 14);
      cityVolante(mt, [0.020, 0, 0.080], [0, 0, 1]);
      haste(mt, [0.020, 0, 0.055], [-0.021, 0, 0.055], 0.0125, 14);
      cozGansoChato(mt, -0.021, 0.055, -0.012, 0.246, 0.166, 0.127);
    } else {
      [-1, 1].forEach(function (s) { cityPe(mt, s * 0.101, 0); cityVolante(mt, [s * 0.101, 0.064, 0], [0, 1, 0]); });
      haste(mt, [-0.101, 0.040, 0], [0.101, 0.040, 0], 0.0110, 12);
      cozGansoChato(mt, 0, 0, 0.030, 0.289, 0.166, 0.170);
    }
  }
  /* Degusto: coluna cilíndrica com a cruzeta em cima e a bica grande saindo de um braço ao lado */
  function degustoColuna(mt, x, alto) {
    torno(mt, [[0.0275, 0, 1], [0.0275, 0.010, 1], [0.0165, 0.0102, 1], [0.0165, alto, 1], [0.0125, alto + 0.001]], 20, { c: [x, 0, 0] });
    triplusVolante(mt, [x, alto, 0], [0, 1, 0]);
  }
  function degustoCastelo(mt, x, y) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.014, 1], [0.022, 0.016]], 24, { c: [x, y, 0], eixo: [0, 0, 1] });
    haste(mt, [x, y, 0.012], [x, y, 0.070], 0.0165, 16);
    triplusVolante(mt, [x, y, 0.070], [0, 0, 1]);
  }
  function cozDegusto(mt, k) {
    if (k === 0) {
      degustoColuna(mt, 0.028, 0.088);
      haste(mt, [0.028, 0.048, 0], [-0.029, 0.048, 0], 0.0120, 14);
      cozGanso(mt, -0.029, 0, 0.040, 0.343, 0.213, 0.0105, 0.213);
    } else if (k === 1) {
      degustoCastelo(mt, 0.022, 0);
      haste(mt, [0.022, 0, 0.049], [-0.022, 0, 0.049], 0.0120, 14);
      cozGanso(mt, -0.022, 0.049, -0.010, 0.294, 0.213, 0.0105, 0.165);
    } else if (k === 2) {
      [-1, 1].forEach(function (s) { degustoColuna(mt, s * 0.1, 0.090); });
      haste(mt, [-0.1, 0.050, 0], [0.1, 0.050, 0], 0.0125, 14);
      cozGanso(mt, 0, 0, 0.050, 0.346, 0.213, 0.0105, 0.216);
    } else {
      degustoCastelo(mt, -0.1, 0); degustoCastelo(mt, 0.1, 0);
      haste(mt, [-0.1, 0, 0.050], [0.1, 0, 0.050], 0.0125, 14);
      haste(mt, [0, 0, 0.050], [0, 0, 0.078], 0.0120, 12);
      cozGanso(mt, 0, 0.078, -0.012, 0.294, 0.213, 0.0105, 0.165);
    }
  }
  /* Áttica: corpo arredondado com a alavanca a 45° descendo para a frente */
  function atticaComando(mt, c) {
    var x = c[0], y = c[1], z = c[2];
    torno(mt, [[0.012, -0.012, 1], [0.020, -0.002], [0.0235, 0.012], [0.018, 0.026], [0.008, 0.032], [0, 0.033]], 18, { c: c, eixo: [0, 1, 0] });
    haste(mt, [x, y + 0.014, z + 0.012], [x, y - 0.006, z + 0.034], 0.0100, 10);
    haste(mt, [x, y - 0.006, z + 0.034], [x, y - 0.024, z + 0.054], 0.0062, 8);
  }
  function atticaPe(mt, x) { torno(mt, [[0.029, 0, 1], [0.029, 0.005, 1], [0.022, 0.012], [0.014, 0.020], [0.012, 0.034]], 24, { c: [x, 0, 0] }); }
  function atticaParede(mt, x) { torno(mt, [[0.029, 0, 1], [0.029, 0.008, 1], [0.022, 0.018], [0.015, 0.030]], 24, { c: [x, 0, 0], eixo: [0, 0, 1] }); }
  function cozAttica(mt, k) {
    if (k === 0) {
      atticaPe(mt, 0.022); atticaComando(mt, [0.022, 0.050, 0]);
      haste(mt, [0.022, 0.028, 0], [-0.028, 0.028, 0], 0.0125, 14);
      cozGanso(mt, -0.028, 0, 0.022, 0.266, 0.153, 0.0100, 0.178);
    } else if (k === 1) {
      atticaParede(mt, 0.022); haste(mt, [0.022, 0, 0.028], [0.022, 0, 0.040], 0.0140, 12); atticaComando(mt, [0.022, 0.006, 0.040]);
      haste(mt, [0.022, -0.006, 0.037], [-0.028, -0.006, 0.037], 0.0125, 14);
      cozGanso(mt, -0.028, 0.037, -0.012, 0.239, 0.162, 0.0100, 0.147);
    } else if (k === 2) {
      [-1, 1].forEach(function (s) { atticaPe(mt, s * 0.1); atticaComando(mt, [s * 0.1, 0.048, 0]); });
      haste(mt, [-0.1, 0.034, 0], [0.1, 0.034, 0], 0.0115, 12);
      cozGanso(mt, 0, 0, 0.030, 0.272, 0.162, 0.0100, 0.180);
    } else {
      [-1, 1].forEach(function (s) { atticaParede(mt, s * 0.1); haste(mt, [s * 0.1, 0, 0.028], [s * 0.1, 0, 0.066], 0.0140, 12); atticaComando(mt, [s * 0.1, 0.006, 0.066]); });
      haste(mt, [-0.1, 0, 0.065], [0.1, 0, 0.065], 0.0115, 12);
      cozGanso(mt, 0, 0.065, -0.012, 0.235, 0.162, 0.0100, 0.143);
    }
  }
  /* Lóggica de cozinha: cano em L com o comando na ponta, o arejador embaixo dele e a alavanca de pino em cima */
  function cozLoggica(mt, parede) {
    var z0 = parede ? 0.052 : 0, z1 = parede ? 0.249 : 0.178, y = parede ? 0.235 : 0.265, y0 = parede ? 0.006 : 0.008;
    if (parede) {
      torno(mt, [[0.02975, 0, 1], [0.02975, 0.012, 1], [0.022, 0.014]], 24, { c: [0, 0, 0], eixo: [0, 0, 1] });
      haste(mt, [0, 0, 0.010], [0, 0.006, z0], 0.0165, 16);
      haste(mt, [0, 0.006, z0], [0, 0.050, z0], 0.0165, 16);
    } else torno(mt, [[0.025, 0, 1], [0.025, 0.010, 1], [0.0125, 0.0105]], 24, { c: [0, 0, 0] });
    tubo(mt, [[0, y0, z0], [0, y, z0], [0, y, z1 - 0.012]], 0.0105, 12, { rc: 0.040, up: [1, 0, 0] });
    torno(mt, [[0.017, 0, 1], [0.017, 0.070, 1], [0.0155, 0.072, 1], [0.0155, 0.084, 1], [0, 0.0845]], 18, { c: [0, y - 0.030, z1] });
    torno(mt, [[0.012, 0, 1], [0.012, 0.022, 1], [0.008, 0.023]], 12, { c: [0, y - 0.030, z1], eixo: [0, -1, 0] });
    haste(mt, [0, y + 0.050, z1 + 0.006], [0, y + 0.070, z1 + 0.044], 0.0050, 8);
  }
  /* Monet: corpo cilíndrico com o cartucho de lado e a alavanca de pino, e a bica alta de 373 mm */
  function cozMonet(mt) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
    haste(mt, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
    haste(mt, [0.065, 0.060, 0], [0.065, 0.123, 0], 0.0045, 8);
    cozGanso(mt, 0, 0, 0.088, 0.373, 0.195, 0.0110, 0.243);
  }
  function cozinhaDocol(n, mt) {
    if (n >= 144 && n <= 147) { cozVitta(mt, n - 144); return; }
    if (n >= 168) {
      if (n <= 170) cozCity(mt, n - 168); else if (n <= 174) cozDegusto(mt, n - 171); else if (n <= 178) cozAttica(mt, n - 175);
      else if (n <= 180) cozLoggica(mt, n === 180); else cozMonet(mt);
      return;
    }
    if (n >= 164) { cozUno(mt, n - 164); return; }
    if (n >= 156) {
      var p2 = n < 160 ? streetPe : triplusPe, v2 = n < 160 ? streetVolante : triplusVolante, k2 = (n - 156) % 4;
      if (k2 === 0) cozTorneiraBancada(mt, p2, v2);
      else if (k2 === 1) cozTorneiraMural(mt, v2);
      else if (k2 === 2) cozMisturadorBancada(mt, p2, v2, 0.056, false);
      else { cozPonteMural(mt, v2, 0.090); gansoMesa(mt, 0.020, 0.229, 0.0765, 0.0095, 0.137, 0.090); }
      return;
    }
    var linha = n < 136 ? [itapemaPe, itapemaVolante, n - 130] : n < 140 ? [delicattaPe, delicattaVolante, n - 136]
      : n < 144 ? [rivaPe, rivaVolante, n - 140] : n < 152 ? [inovaPe, inovaVolante, n - 148] : [trioPe, trioVolante, n - 152];
    var pe = linha[0], vol = linha[1], k = linha[2];
    if (k === 0) cozTorneiraBancada(mt, pe, vol);
    else if (k === 1) cozTorneiraMural(mt, vol);
    else if (k === 2) cozMisturadorBancada(mt, pe, vol, n < 136 ? 0.060 : n < 140 ? 0.072 : n < 152 ? 0.050 : 0.052, n >= 136 && n < 140);
    else if (k === 3) { cozPonteMural(mt, vol, 0.090); gansoMesa(mt, 0.020, 0.229, 0.0735, 0.0095, 0.152, 0.090); }
    else if (k === 4) { cozPonteMural(mt, vol, 0.092); cozBicaU(mt, 0.092, 0.102, 0.205); }
    else {
      cozAncora(mt, 0, 0.026);
      haste(mt, [0, 0, 0.030], [0, 0, 0.050], 0.0135, 12);
      haste(mt, [0, -0.014, 0.050], [0, 0.020, 0.050], 0.0136, 14);
      cozBicaU(mt, 0.050, 0.104, 0.205);
      vol(mt, [0.008, 0, 0.056], [0.707, 0, 0.707]);
    }
  }
  /* ---------- 182 a 195: monocomandos de lavatório e bidê (catálogo geral págs. 71 a 79) ---------- */
  function monoEpicAlta(mt) {
    peEpic(mt, 0); bicaEpic(mt, 0.259, 0.1405);
    torno(mt, [[0.0160, 0, 1], [0.0145, 0.102, 1], [0.010, 0.108]], 16, { c: [0, 0.150, -0.004], eixo: [0, 1, 0.03] });
    bica(mt, [[0, 0.258, -0.018], [0, 0.262, 0.002], [0, 0.265, 0.030], [0, 0.270, 0.058], [0, 0.278, 0.084], [0, 0.2845, 0.104]],
      [[0.010, 0.0035], [0.015, 0.0065], [0.0105, 0.0048], [0.0115, 0.0042], [0.0165, 0.0042], [0.0185, 0.0034]], 10, 3);
  }
  function monoPrioriAlta(mt) {
    prioriPe(mt, 0, 0, 0.064, 0.050);
    secao(mt, [[0, 0.008, -0.002], [0, 0.140, 0.004], [0, 0.215, 0.030], [0, 0.270, 0.066]], [[0.0245, 0.019], [0.0200, 0.0155], [0.0215, 0.016], [0.0215, 0.016]], 4);
    secao(mt, [[0, 0.272, 0.052], [0, 0.258, 0.082], [0, 0.243, 0.122], [0, 0.235, 0.140]], [[0.0215, 0.017], [0.0215, 0.014], [0.020, 0.010], [0.019, 0.008]], 4);
    secao(mt, [[0, 0.285, 0.036], [0, 0.306, 0.046], [0, 0.291, 0.076], [0, 0.272, 0.110]], [[0.012, 0.0055], [0.0145, 0.0055], [0.0145, 0.0048], [0.014, 0.0042]], 4);
  }
  function monoPrioriBide(mt) {
    torno(mt, [[0.02785, 0, 1], [0.02785, 0.006, 1], [0.024, 0.010], [0.019, 0.080], [0.020, 0.096, 1], [0, 0.097]], 24, { c: [0, 0, 0] });
    secao(mt, [[0, 0.103, -0.026], [0, 0.108, 0.010], [0, 0.106, 0.052], [0, 0.099, 0.084]], [[0.019, 0.006], [0.0225, 0.0058], [0.022, 0.0048], [0.021, 0.0045]], 4);
    haste(mt, [-0.032, 0.022, 0], [0.032, 0.022, 0], 0.0055, 10);
  }
  /* Monet de bica curta: coluna Ø 44 sobre base Ø 60, bica reta inclinada e o pino em cima */
  function monoMonet(mt) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.118, 1], [0.0205, 0.119, 1], [0.022, 0.121, 1], [0.022, 0.148, 1], [0, 0.1485]], 24, { c: [0, 0, 0] });
    haste(mt, [0, 0.096, 0.016], [0, 0.074, 0.116], 0.0125, 14);
    torno(mt, [[0.0138, 0, 1], [0.0138, 0.018, 1], [0.010, 0.019]], 14, { c: [0, 0.077, 0.112], eixo: nrm([0, -0.97, 0.26]) });
    haste(mt, [0, 0.136, 0.018], [0, 0.140, 0.100], 0.0048, 8);
  }
  function monoMonetAlta(mt) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.012, 1], [0.022, 0.0125, 1], [0.022, 0.090, 1], [0.012, 0.092]], 24, { c: [0, 0, 0] });
    haste(mt, [0, 0.047, 0], [0.075, 0.047, 0], 0.022, 18);
    haste(mt, [0.065, 0.060, 0], [0.065, 0.122, 0], 0.0045, 8);
    cozGanso(mt, 0, 0, 0.088, 0.2686, 0.128, 0.0105, 0.191);
  }
  /* Lóggica monocomando: cano fino que sai a 45° e termina num corpo inclinado, ou em L (a 90°) */
  function monoLoggica(mt, k) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.012, 1], [0.0127, 0.0125]], 24, { c: [0, 0, 0] });
    if (k === 2) {
      tubo(mt, [[0, 0.008, 0], [0, 0.345, 0], [0, 0.345, 0.172]], 0.0127, 12, { rc: 0.042, up: [1, 0, 0] });
      torno(mt, [[0.0227, 0, 1], [0.0227, 0.082, 1], [0.020, 0.084, 1], [0.0227, 0.086, 1], [0.0227, 0.106, 1], [0, 0.1065]], 20, { c: [0, 0.2976, 0.1876] });
      haste(mt, [0, 0.394, 0.196], [0, 0.424, 0.262], 0.0050, 8);
      return;
    }
    var z = k ? 0.169 : 0.121, y = k ? 0.303 : 0.185, a = [0, 0.906, -0.423], h = 0.086;
    tubo(mt, [[0, 0.008, 0], [0, 0.062, 0], [0, y + 0.020, z - 0.012]], 0.0127, 12, { rc: 0.030, up: [1, 0, 0] });
    torno(mt, [[0.0227, 0, 1], [0.0227, h - 0.024, 1], [0.020, h - 0.022, 1], [0.0227, h - 0.020, 1], [0.0227, h, 1], [0, h + 0.0005]], 20, { c: [0, y, z], eixo: nrm(a) });
    haste(mt, [0, y + 0.084, z - 0.030], [0, y + 0.127, z + 0.002], 0.0050, 8);
  }
  function monoNexus(mt, bide) {
    if (bide) {
      torno(mt, [[0.0277, 0, 1], [0.0277, 0.004, 1], [0.0245, 0.010], [0.020, 0.090], [0.0218, 0.094, 1], [0.0218, 0.112, 1], [0, 0.114]], 24, { c: [0, 0, 0] });
      secao(mt, [[0, 0.114, -0.012], [0, 0.122, 0.014], [0, 0.128, 0.044], [0, 0.131, 0.070]], [[0.014, 0.008], [0.012, 0.006], [0.009, 0.0048], [0.0075, 0.0042]], 3);
      haste(mt, [0.015, 0.030, 0], [0.032, 0.030, 0], 0.0065, 10);
      return;
    }
    torno(mt, [[0.0245, 0, 1], [0.0245, 0.010], [0.0225, 0.085], [0.0238, 0.089, 1], [0.0238, 0.105, 1], [0, 0.107]], 24, { c: [0, 0, 0] });
    secao(mt, [[0, 0.056, 0.008], [0, 0.066, 0.052], [0, 0.078, 0.098], [0, 0.082, 0.122]], [[0.018, 0.015], [0.0165, 0.0125], [0.0175, 0.0100], [0.0165, 0.0085]], 3);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.008]], 12, { c: [0, 0.072, 0.108], eixo: nrm([0, -0.96, 0.29]) });
    secao(mt, [[0, 0.108, -0.014], [0, 0.116, 0.014], [0, 0.123, 0.044], [0, 0.128, 0.070]], [[0.014, 0.008], [0.012, 0.0062], [0.009, 0.0048], [0.0078, 0.0044]], 3);
  }
  function monoPrinz(mt, bide) {
    if (bide) {
      torno(mt, [[0.028, 0, 1], [0.027, 0.012], [0.021, 0.060], [0.0235, 0.088, 1], [0.0235, 0.102], [0.015, 0.110], [0, 0.111]], 24, { c: [0, 0, 0] });
      secao(mt, [[0, 0.104, -0.020], [0, 0.114, 0.006], [0, 0.124, 0.036], [0, 0.133, 0.066]], [[0.016, 0.008], [0.019, 0.0075], [0.016, 0.0055], [0.010, 0.004]], 2.6);
      haste(mt, [0, 0.030, 0.022], [0, 0.030, 0.032], 0.0075, 12);
      return;
    }
    torno(mt, [[0.026, 0, 1], [0.025, 0.012], [0.0235, 0.062, 1], [0.0245, 0.072], [0.0235, 0.082], [0.014, 0.090], [0, 0.091]], 24, { c: [0, 0, 0] });
    secao(mt, [[0, 0.036, 0.008], [0, 0.052, 0.048], [0, 0.058, 0.082], [0, 0.055, 0.108]], [[0.019, 0.017], [0.015, 0.012], [0.0145, 0.0095], [0.0140, 0.0085]], 2.8);
    torno(mt, [[0.0095, 0, 1], [0.0095, 0.008]], 12, { c: [0, 0.052, 0.100], eixo: nrm([0, -0.95, 0.31]) });
    secao(mt, [[0, 0.086, -0.022], [0, 0.096, 0.006], [0, 0.104, 0.040], [0, 0.113, 0.076]], [[0.018, 0.008], [0.021, 0.0078], [0.018, 0.0058], [0.011, 0.0042]], 2.6);
  }
  function monoDocol(n, mt) {
    if (n === 182) monoEpicAlta(mt); else if (n === 183) monoPrioriAlta(mt); else if (n === 184) monoPrioriBide(mt);
    else if (n === 185) kiraTorneira(mt, 0.1543); else if (n === 186) kiraTorneira(mt, 0.2872);
    else if (n === 187) monoMonet(mt); else if (n === 188) monoMonetAlta(mt);
    else if (n <= 191) monoLoggica(mt, n - 189); else if (n <= 193) monoNexus(mt, n === 193); else monoPrinz(mt, n === 195);
  }
  /* 196: Docolmassima — corpo em vírgula que abre para o cartucho (eixo de frente), alavanca chata e bica Ø 31 com ducha que puxa. O tubo
     fica à esquerda do cartucho: 23 mm da borda ao eixo dele e 59 do eixo ao cartucho (desenho).
     ⚠ A alavanca vai inclinada (dentro do giro de 55° do desenho): é a ponta dela que fecha a largura de 147; em pé, a caixa esticava o tubo */
  function monoMassima(mt) {
    var x = -0.0505, cx = 0.0085;
    torno(mt, [[0.026, 0, 1], [0.027, 0.006], [0.0265, 0.012]], 20, { c: [x + 0.004, 0, 0] });
    /* ⚠ tubo, e não bica(): bica só serve para caminho no plano Y-Z; atravessando em X a seção achata e a malha abre */
    tubo(mt, [[x + 0.004, 0.008, 0], [x + 0.004, 0.050, 0], [cx, 0.085, 0]], 0.0255, 16, { rc: 0.028, up: [0, 0, 1] });
    haste(mt, [cx, 0.085, -0.024], [cx, 0.085, 0.032], 0.028, 18);
    secao(mt, [[cx + 0.006, 0.092, 0.034], [cx + 0.034, 0.125, 0.040], [cx + 0.062, 0.160, 0.044]], [[0.008, 0.005], [0.0075, 0.004], [0.010, 0.0038]], 4);
    tubo(mt, [[x, 0.040, 0], [x, 0.311, 0], [x, 0.311, 0.123]], 0.0145, 12, { rc: 0.062, up: [1, 0, 0] });
    haste(mt, [x, 0.311, 0.121], [x, 0.311, 0.256], 0.0158, 14);
    torno(mt, [[0.012, 0, 1], [0.012, 0.012, 1], [0.008, 0.013]], 12, { c: [x, 0.299, 0.231], eixo: [0, -1, 0] });
  }
  /* 197/198: Bistrô — peças separadas na bancada: a bica inclinada de seção retangular, o comando de alavanca chata e, no 198, a ducha.
     Os eixos ficam a 110 um do outro (desenho da versão com ducha) */
  function monoBistro(mt, ducha, partes) {
    var xs = ducha ? 0 : -0.055, xh = ducha ? 0.110 : 0.055;
    bloco(mt, xs - 0.025, xs + 0.025, 0, 0.008, -0.025, 0.025, null, 0.002);
    bica(mt, [[xs, 0.006, 0], [xs, 0.140, 0.014], [xs, 0.252, 0.026], [xs, 0.270, 0.040], [xs, 0.2737, 0.075], [xs, 0.2745, 0.160], [xs, 0.2745, 0.2553]],
      [[0.0123, 0.016], [0.0125, 0.013], [0.0155, 0.011], [0.019, 0.0088], [0.0225, 0.0086], [0.0235, 0.0082], [0.0235, 0.0075]], 14, 6);
    torno(mt, [[0.0112, 0, 1], [0.0112, 0.030, 1], [0.008, 0.031]], 16, { c: [xs, 0.2665, 0.2364], eixo: [0, -1, 0] });
    bloco(mt, xh - 0.0252, xh + 0.0252, 0, 0.008, -0.025, 0.025, null, 0.002);
    torno(mt, [[0.0193, 0, 1], [0.0193, 0.067, 1], [0.0175, 0.069, 1], [0.0193, 0.071, 1], [0.0193, 0.089, 1], [0.010, 0.090]], 20, { c: [xh, 0.007, 0] });
    secao(mt, [[xh, 0.0905, -0.017], [xh, 0.092, 0.020], [xh, 0.092, 0.095]], [[0.014, 0.0055], [0.0155, 0.0048], [0.019, 0.0042]], 5);
    if (!ducha) return;
    bloco(mt, -0.135, -0.085, 0, 0.008, -0.025, 0.025, null, 0.002);
    torno(mt, [[0.014, 0, 1], [0.014, 0.080, 1], [0.012, 0.082]], 16, { c: [-0.110, 0.007, 0] });
    torno(mt, [[0.012, 0, 1], [0.017, 0.012], [0.017, 0.044, 1], [0.015, 0.046]], 18, { c: [-0.110, 0.105, -0.020], eixo: [0, 0, 1] });
    var f = parte("face", "Face da ducha", "Preto"); torno(f.m, [[0.011, 0, 1], [0.011, 0.003]], 14, { c: [-0.110, 0.105, 0.0255], eixo: [0, 0, 1] }); partes.push(f);
  }
  /* 199: Lóggica de cozinha — base Ø 66, haste Ø 25,4 que sobe e vira para a frente, e o corpo Ø 45 do comando na ponta, com o arejador
     embaixo e a alavanca de pino em cima (187,5 do eixo da haste ao eixo do corpo) */
  function monoLoggicaCozinha(mt) {
    var z = 0.1875;
    torno(mt, [[0.033, 0, 1], [0.033, 0.019, 1], [0.031, 0.021], [0.0127, 0.022]], 28, { c: [0, 0, 0] });
    tubo(mt, [[0, 0.015, 0], [0, 0.318, 0], [0, 0.318, z - 0.018]], 0.0127, 14, { rc: 0.070, up: [1, 0, 0] });
    torno(mt, [[0.0205, 0, 1], [0.0225, 0.003, 1], [0.0225, 0.078, 1], [0.020, 0.080, 1], [0.0225, 0.083, 1], [0.0225, 0.116, 1], [0, 0.117]], 24, { c: [0, 0.292, z] });
    torno(mt, [[0.0165, 0, 1], [0.0165, 0.033, 1], [0.012, 0.035]], 18, { c: [0, 0.292, z], eixo: [0, -1, 0] });
    haste(mt, [0, 0.398, z + 0.014], [0, 0.4155, z + 0.0655], 0.0055, 10);
  }
  /* 200: Prinz de cozinha — corpo cilíndrico, alavanca em cunha para a frente e a ducha que puxa saindo inclinada do corpo, com a cabeça em bulbo */
  function monoPrinzCozinha(mt, partes) {
    torno(mt, [[0.029, 0, 1], [0.029, 0.005, 1], [0.0255, 0.007], [0.0245, 0.062, 1], [0.0232, 0.063, 1], [0.0245, 0.065, 1], [0.0245, 0.104, 1], [0.020, 0.108, 1], [0.020, 0.114], [0, 0.115]], 24, { c: [0, 0, 0] });
    secao(mt, [[0, 0.119, -0.022], [0, 0.124, 0.008], [0, 0.129, 0.046], [0, 0.135, 0.090]], [[0.019, 0.008], [0.020, 0.0085], [0.014, 0.0055], [0.009, 0.0032]], 2.6);
    haste(mt, [0, 0.030, 0.006], [0, 0.100, 0.086], 0.0175, 16);
    bica(mt, [[0, 0.096, 0.080], [0, 0.126, 0.114], [0, 0.150, 0.138], [0, 0.162, 0.158], [0, 0.156, 0.178]],
      [[0.0175, 0.0175], [0.0165, 0.0165], [0.019, 0.019], [0.022, 0.020], [0.021, 0.0165]], 14, 2.2);
    var f = parte("face", "Face do arejador", "Preto"); torno(f.m, [[0.015, 0, 1], [0.015, 0.012]], 16, { c: [0, 0.146, 0.176], eixo: nrm([0, -0.86, 0.52]) }); partes.push(f);
  }
  /* Novità: alavanca de pino em pé, numa ponteira no fim do corpo horizontal (x = a face da ponteira, s = o lado) */
  function novitaPino(m, x, y, z, s) {
    haste(m, [x - s * 0.018, y, z], [x, y, z], 0.0165, 14);
    haste(m, [x - s * 0.007, y, z], [x - s * 0.007, y + 0.070, z], 0.0062, 10);
    haste(m, [x - s * 0.007, y + 0.069, z], [x - s * 0.007, y + 0.075, z], 0.0072, 10);
  }
  /* 201/202: Novità de mesa — bica em arco de 207 de alcance; o misturador tem as bases a 200 entre si */
  function novitaMesa(mt, mist) {
    var y = 0.052;
    if (mist) {
      [-1, 1].forEach(function (s) {
        torno(mt, [[0.026, 0, 1], [0.026, 0.013, 1], [0.020, 0.0135], [0.016, 0.030, 1], [0.0155, 0.052]], 20, { c: [s * 0.1, 0, 0] });
        novitaPino(mt, s * 0.161, y, 0, s);
      });
      haste(mt, [-0.145, y, 0], [0.145, y, 0], 0.0155, 16);
    } else {
      torno(mt, [[0.0275, 0, 1], [0.0275, 0.030, 1], [0.020, 0.032], [0.0165, 0.052]], 22, { c: [0, 0, 0] });
      haste(mt, [-0.018, y, 0], [0.060, y, 0], 0.0155, 16);
      novitaPino(mt, 0.0715, y, 0, 1);
    }
    cozGanso(mt, 0, 0, y, 0.347, 0.207, 0.0115, 0.216);
  }
  /* 203/204: Novità de parede — a água entra pela canopla e a bica sobe 294 do eixo da entrada */
  function novitaParede(mt, mist) {
    var z = mist ? 0.052 : 0.040;
    if (mist) {
      [-1, 1].forEach(function (s) {
        cozAncora(mt, s * 0.1, 0.026);
        haste(mt, [s * 0.1, 0, 0.026], [s * 0.1, 0, z], 0.0150, 14);
        novitaPino(mt, s * 0.1605, 0, z, s);
      });
      haste(mt, [-0.145, 0, z], [0.145, 0, z], 0.0155, 16);
    } else {
      cozAncora(mt, 0, 0.030);
      haste(mt, [0, 0, 0.008], [0, 0, z], 0.0165, 14);
      haste(mt, [-0.018, 0, z], [0.058, 0, z], 0.0155, 16);
      novitaPino(mt, 0.069, 0, z, 1);
    }
    cozGanso(mt, 0, z, 0, 0.294, 0.207, 0.0115, 0.164);
  }
  function cozinhaFecho(n, mt, partes) {
    if (n === 196) monoMassima(mt); else if (n <= 198) monoBistro(mt, n === 198, partes); else if (n === 199) monoLoggicaCozinha(mt);
    else if (n === 200) monoPrinzCozinha(mt, partes); else if (n <= 202) novitaMesa(mt, n === 201); else novitaParede(mt, n === 203);
  }
  /* lote 36: Trio de lavatório e de bidê, Torneiras Trio e a linha ResidencialFlex (desenhos cotados das págs. 44, 45 e 53 a 55) */
  /* volante em cruzeta da Trio de parede: haste fina e a cruzeta de Ø 57 lá em cima */
  function trioCruz(m, c, eixo) {
    var a = nrm(eixo);
    torno(m, [[0.0115, 0, 1], [0.009, 0.012, 1], [0.0062, 0.014], [0.0062, 0.040, 1], [0.0095, 0.041, 1], [0.0095, 0.047]], 12, { c: c, eixo: a });
    cruzeta(m, soma(c, esc(a, 0.051)), a, 0.0285, { N: 16 }, -Math.PI / 6);
  }
  /* 205: Trio de mesa baixa — corpo em sino Ø 47,3, bica em cunha descendo até a boca e a cruzeta no alto */
  function trioBaixa(mt) {
    torno(mt, [[0.02365, 0, 1], [0.02365, 0.008, 1], [0.017, 0.030], [0.013, 0.052, 1], [0.009, 0.056]], 24, { c: [0, 0, 0] });
    bica(mt, [[0, 0.042, 0.004], [0, 0.048, 0.035], [0, 0.050, 0.070], [0, 0.050, 0.105], [0, 0.049, 0.122]],
      [[0.011, 0.013], [0.0135, 0.010], [0.0135, 0.0078], [0.014, 0.0066], [0.011, 0.005]], 12, 3);
    torno(mt, [[0.009, 0, 1], [0.009, 0.007, 1], [0.006, 0.008]], 12, { c: [0, 0.0505, 0.115], eixo: nrm([0, -1, 0.14]) });
    trioCruz(mt, [0, 0.026, 0], [0, 1, 0]);
  }
  /* 206: Trio de bica alta — corpo em sino, pescoço de ganso (141 de alcance) e a cruzeta numa haste a 45° */
  function trioAlta(mt) {
    torno(mt, [[0.025, 0, 1], [0.025, 0.012, 1], [0.018, 0.035], [0.014, 0.055, 1], [0.0105, 0.058]], 24, { c: [0, 0, 0] });
    cozGanso(mt, 0, 0, 0.055, 0.2097, 0.1406, 0.0100, 0.131);
    trioVolante(mt, [0.004, 0.034, 0], [0.707, 0.707, 0]);
  }
  /* 207: Trio misturador de lavatório — três peças na bancada: a bica alta no meio e um sino com cruzeta de cada lado */
  function trioMist(mt) {
    [-1, 1].forEach(function (s) { trioPe(mt, s * 0.1015, 0); trioVolante(mt, [s * 0.1015, 0.016, 0], [0, 1, 0]); });
    torno(mt, [[0.025, 0, 1], [0.025, 0.012, 1], [0.014, 0.034, 1], [0.0105, 0.037]], 24, { c: [0, 0, 0] });
    cozGanso(mt, 0, 0, 0.034, 0.2101, 0.141, 0.0100, 0.128);
  }
  /* 208: Trio de bidê — três sinos com cruzeta, os de fora a 185 um do outro */
  function trioBide(mt) {
    [-0.0862, 0, 0.0862].forEach(function (x) {
      torno(mt, [[0.0145, 0, 1], [0.025, 0.006, 1], [0.025, 0.010, 1], [0.011, 0.026]], 24, { c: [x, 0, 0] });
      torno(mt, [[0.009, 0, 1], [0.0085, 0.010]], 12, { c: [x, 0.025, 0] });
      cruzeta(mt, [x, 0.0435, 0], [0, 1, 0], 0.0285, { N: 16 }, -Math.PI / 6);
    });
    haste(mt, [-0.0862, 0.006, 0], [0.0862, 0.006, 0], 0.005, 8);
  }
  /* 209: Torneira Lavatório 1193 — base larga, bica curva que desce na ponta e a cruzeta no alto */
  function trio1193(mt) {
    torno(mt, [[0.0265, 0, 1], [0.0265, 0.006, 1], [0.017, 0.016], [0.0125, 0.045, 1], [0.010, 0.050]], 24, { c: [0, 0, 0] });
    tubo(mt, [[0, 0.024, 0.004], [0, 0.046, 0.040], [0, 0.0535, 0.068], [0, 0.0495, 0.086], [0, 0.040, 0.090]], 0.0095, 12, { rc: 0.016, up: [1, 0, 0] });
    trioCruz(mt, [0, 0.030, 0], [0, 1, 0]);
  }
  /* 212: Torneira Longa 1158 — canopla Ø 52, tubo até a boca curva (150,5 da parede) e a cruzeta a ~106 da parede */
  function trioLonga(mt) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.013, 28);
    tubo(mt, [[0, 0, 0.010], [0, 0, 0.128], [0, -0.004, 0.146], [0, -0.022, 0.1505]], 0.0108, 14, { rc: 0.016, up: [1, 0, 0] });
    bloco(mt, -0.0135, 0.0135, -0.0135, 0.0135, 0.092, 0.120, null, 0.008);
    trioCruz(mt, [0, 0.006, 0.106], [0, 1, 0]);
  }
  /* alavanca lateral de temperatura das Flex: toco que sai do lado e pino fino para cima */
  function flexPino(m, x, y) {
    haste(m, [x - 0.008, y, 0], [x + 0.010, y, 0], 0.0075, 12);
    haste(m, [x + 0.005, y, 0], [x + 0.005, y + 0.034, 0], 0.0030, 8);
  }
  /* 213 a 215: Genius Flex — corpo quadrado que afina para cima, bico chato de baixo em curva e o botão quadrado de 37. topo = alto do corpo */
  function genius(mt, topo, alto, misturador) {
    var yb = topo - 0.012;
    torno(mt, [[0.025, 0, 1], [0.025, 0.009, 1], [0.021, 0.010]], 28, { c: [0, 0, 0] });
    loftQ(mt, [[0.008, 0.0195], [topo * 0.55, 0.0165], [topo, 0.0185]]);
    bica(mt, [[0, yb - 0.006, 0], [0, yb, 0.028], [0, yb + 0.002, 0.060], [0, yb - 0.004, 0.095], [0, yb - 0.009, 0.116]],
      [[0.016, 0.017], [0.0165, 0.012], [0.017, 0.0085], [0.0175, 0.0065], [0.0175, 0.005]], 12, 6);
    torno(mt, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, yb - 0.012, 0.108], eixo: nrm([0, -1, 0.36]) });
    haste(mt, [0, topo, 0], [0, topo + 0.010, 0], 0.012, 14);
    loftQ(mt, [[topo + 0.009, 0.0165], [alto, 0.0185]]);
    if (misturador) flexPino(mt, 0.024, 0.028);
  }
  /* prisma de seção quadrada de cantos redondos entre alturas: [[y, meio-lado], ...] */
  function loftQ(m, seg) {
    var t = Malha(), i0 = m.v.length / 3, f0 = m.f.length, k;
    loft(t, seg.map(function (s) { return anelRR(s[0], 0, 0, s[1], s[1], 0.005, 2); }));
    for (k = 0; k < t.v.length; k++) m.v.push(t.v[k]);
    for (k = 0; k < t.f.length; k++) m.f.push(t.f[k] + i0);
    orientar(m, f0);
  }
  /* 216 a 219: Oásis Flex — corpo redondo Ø 35, bico reto e inclinado e o botão de topo chanfrado; o prolongador sobe 158 e leva o anel no meio */
  function oasis(mt, sobe, misturador) {
    var y = sobe;
    torno(mt, [[0.0275, 0, 1], [0.0275, 0.012, 1], [0.019, 0.013]], 28, { c: [0, 0, 0] });
    if (sobe) { haste(mt, [0, 0.010, 0], [0, sobe + 0.012, 0], 0.0178, 24); torno(mt, [[0.019, 0, 1], [0.019, 0.010, 1], [0.0178, 0.011]], 24, { c: [0, sobe - 0.002, 0] }); }
    haste(mt, [0, y + 0.012, 0], [0, y + 0.122, 0], 0.0175, 24);
    haste(mt, [0, y + 0.082, 0.010], [0, y + 0.103, 0.104], 0.0115, 16);
    torno(mt, [[0.0125, 0, 1], [0.0125, 0.014, 1], [0.008, 0.015]], 14, { c: [0, y + 0.101, 0.098], eixo: nrm([0, -1, 0.18]) });
    haste(mt, [0, y + 0.122, 0], [0, y + 0.130, 0], 0.012, 16);
    torno(mt, [[0.017, 0, 1], [0.0175, 0.030, 1], [0.0175, 0.033, 1], [0, 0.0355]], 24, { c: [0, y + 0.129, 0] });
    if (misturador) flexPino(mt, 0.0205, y + 0.030);
  }
  /* 220/221: Comfort Flex — corpo em sino que abre na base (Ø 53), bica curva e o botão sextavado Ø 43. O misturador é 30 mais alto */
  function comfort(mt, sobe, misturador) {
    torno(mt, [[0.0265, 0, 1], [0.0265, 0.004, 1], [0.0205, 0.028], [0.016, 0.052], [0.0175, 0.066 + sobe, 1], [0.012, 0.070 + sobe]], 28, { c: [0, 0, 0] });
    tubo(mt, [[0, 0.030 + sobe, 0.002], [0, 0.060 + sobe, 0.040], [0, 0.080 + sobe, 0.080], [0, 0.080 + sobe, 0.112], [0, 0.060 + sobe, 0.122]], 0.0112, 14, { rc: 0.018, up: [1, 0, 0] });
    torno(mt, [[0.0122, 0, 1], [0.0122, 0.008, 1], [0.008, 0.009]], 14, { c: [0, 0.064 + sobe, 0.1205], eixo: nrm([0, -1, 0.14]) });
    haste(mt, [0, 0.068 + sobe, 0], [0, 0.078 + sobe, 0], 0.0125, 14);
    torno(mt, [[0.0165, 0, 1], [0.0158, 0.010], [0.0215, 0.028, 1], [0.0205, 0.033, 1], [0, 0.035]], 6 * 3, { c: [0, 0.077 + sobe, 0] });
    if (misturador) flexPino(mt, 0.022, 0.018);
  }
  function linhasTrioFlex(n, mt) {
    if (n === 205) trioBaixa(mt); else if (n === 206) trioAlta(mt); else if (n === 207) trioMist(mt); else if (n === 208) trioBide(mt);
    else if (n === 209) trio1193(mt); else if (n === 210) brilhoTanque(mt, trioCruz); else if (n === 211) brilhoJardim(mt, trioCruz); else if (n === 212) trioLonga(mt);
    else if (n === 213) genius(mt, 0.096, 0.142, false); else if (n === 214) genius(mt, 0.108, 0.157, true); else if (n === 215) genius(mt, 0.250, 0.296, false);
    else if (n <= 217) oasis(mt, 0, n === 217); else if (n <= 219) oasis(mt, 0.158, n === 219);
    else comfort(mt, n === 221 ? 0.030 : 0, n === 221);
  }
  /* lote 37: torneiras de sensor (DocolSensor) e PressMatic (desenhos cotados das págs. 122 a 171) */
  function olhos(partes, pts) {   /* janelas do sensor */
    var f = parte("sensor", "Janela do sensor", "Preto");
    pts.forEach(function (p) { torno(f.m, [[0.0055, 0, 1], [0.0055, 0.0025]], 12, { c: p, eixo: [0, 0, 1] }); });
    partes.push(f);
  }
  function anelLed(partes, x, y) { var a = parte("anel", "Anel luminoso", "Preto"); torno(a.m, [[0.0245, 0, 1], [0.0245, 0.004]], 28, { c: [x, y, 0] }); partes.push(a); }
  /* 222: Galaxi — coluna chata sobre a base Ø 50 e a bica reta saindo do topo */
  function galaxi(mt, partes) {
    torno(mt, [[0.025, 0, 1], [0.025, 0.004, 1], [0.0235, 0.006]], 28, { c: [0, 0, 0] });
    torno(mt, [[0.025, 0, 1], [0.025, 0.006, 1], [0.018, 0.0065]], 28, { c: [0, 0.008, 0] });
    anelLed(partes, 0, 0.004);
    bica(mt, [[0, 0.012, 0], [0, 0.122, 0], [0, 0.141, 0.006], [0, 0.1475, 0.022], [0, 0.1465, 0.070], [0, 0.1470, 0.134]],
      [[0.0175, 0.0145], [0.0175, 0.0135], [0.0175, 0.0110], [0.0175, 0.0080], [0.0175, 0.0062], [0.0175, 0.0042]], 14, 6);
  }
  /* 223: Blink — tubo fino Ø 20,5 em arco sobre a base com anel */
  function blink(mt, partes) {
    torno(mt, [[0.025, 0, 1], [0.025, 0.004]], 28, { c: [0, 0, 0] });
    anelLed(partes, 0, 0.004);
    torno(mt, [[0.025, 0, 1], [0.024, 0.008, 1], [0.012, 0.012]], 28, { c: [0, 0.008, 0] });
    cozGanso(mt, 0, 0, 0.016, 0.218, 0.142, 0.01025, 0.133);
  }
  /* 224: Formatta — coluna Ø 59 com a cabeça que avança como bica */
  function formatta(mt, partes) {
    torno(mt, [[0.0295, 0, 1], [0.0295, 0.098, 1], [0.027, 0.0995, 1], [0.029, 0.101, 1], [0.029, 0.132, 1], [0.012, 0.136]], 28, { c: [0, 0, 0] });
    secao(mt, [[0, 0.142, -0.026], [0, 0.147, 0.010], [0, 0.150, 0.070], [0, 0.149, 0.128]], [[0.022, 0.011], [0.029, 0.0130], [0.022, 0.0100], [0.015, 0.0055]], 3);
    olhos(partes, [[0, 0.046, 0.028], [0, 0.064, 0.028]]);
  }
  /* 225: Zenit de mesa — corpo que sobe e vira bica numa curva só */
  function zenitMesa(mt, partes) {
    bica(mt, [[0, 0.002, 0], [0, 0.062, 0], [0, 0.098, 0.008], [0, 0.120, 0.035], [0, 0.129, 0.074], [0, 0.126, 0.134]],
      [[0.028, 0.019], [0.026, 0.019], [0.0245, 0.018], [0.022, 0.0130], [0.020, 0.0100], [0.016, 0.0065]], 16, 2.6);
    torno(mt, [[0.009, 0, 1], [0.009, 0.006, 1], [0.006, 0.007]], 12, { c: [0, 0.121, 0.128], eixo: nrm([0, -1, 0.17]) });
    olhos(partes, [[0, 0.038, 0.0180], [0, 0.056, 0.0180]]);
  }
  /* 226/227: DocolEletric e On/Off — coluna do sensor sobre a base Ø 65 e o pescoço de ganso fino */
  function sensorGanso(mt, partes, alto, raio, topo, alcance, saida) {
    torno(mt, [[0.0325, 0, 1], [0.0325, 0.009, 1], [raio, 0.0105, 1], [raio, alto, 1], [0.012, alto + 0.002]], 28, { c: [0, 0, 0] });
    cozGanso(mt, 0, 0, alto, topo, alcance, 0.01025, saida);
    olhos(partes, [[0, 0.034, raio - 0.001], [0, 0.052, raio - 0.001]]);
  }
  /* 228/229: Zenit de parede — caixa 92 x 152 x 70 e a bica móvel que sai por baixo (220) */
  function zenitParede(mt, partes, branca) {
    var cx = mt;
    if (branca) { var c = parte("caixa", "Caixa do sensor", "Branco"); cx = c.m; partes.push(c); }
    bloco(cx, -0.046, 0.046, 0.012, 0.152, 0, 0.070, null, 0.018);
    olhos(partes, [[0, 0.094, 0.069]]);
    haste(mt, [0, 0.014, 0.034], [0, -0.002, 0.036], 0.0110, 14);
    tubo(mt, [[0, 0.000, 0.034], [0, 0.000, 0.070], [0, 0.016, 0.212]], 0.0090, 12, { rc: 0.020, up: [1, 0, 0] });
    torno(mt, [[0.0105, 0, 1], [0.0105, 0.012]], 14, { c: [0, 0.018, 0.2095], eixo: [0, -1, 0] });
  }
  /* 230: torneira embutida — placa de inox 147 x 164 e a bica Ø 20,5 que sai embaixo dela (228,2 da parede) */
  function embutida(mt, partes) {
    var pl = parte("placa", "Placa de inox", "Inox");
    bloco(pl.m, -0.0735, 0.0735, 0.091, 0.255, 0, 0.0141, null, 0.008); partes.push(pl);
    olhos(partes, [[0, 0.188, 0.0135], [0, 0.206, 0.0135]]);
    [-1, 1].forEach(function (s) { [0.104, 0.242].forEach(function (y) { torno(mt, [[0.005, 0, 1], [0.005, 0.0022]], 10, { c: [s * 0.060, y, 0.0138], eixo: [0, 0, 1] }); }); });
    flange(mt, [0, 0.087, 0], [0, 0, 1], 0.0275, 0.009, 28);
    tubo(mt, [[0, 0.087, 0.006], [0, 0.087, 0.200], [0, 0.066, 0.2225], [0, 0.004, 0.2226]], 0.01025, 12, { rc: 0.030, up: [1, 0, 0] });
  }
  /* 231: misturador PressMatic 110 — base Ø 60, corpo que afina para trás, botão a 30° e a alavanca de temperatura do lado */
  function pmMist(mt) {
    torno(mt, [[0.030, 0, 1], [0.030, 0.006, 1], [0.028, 0.007]], 28, { c: [0, 0, 0] });
    bica(mt, [[0, 0.006, 0], [0, 0.040, -0.002], [0, 0.066, -0.006], [0, 0.086, -0.012]], [[0.027, 0.028], [0.022, 0.024], [0.019, 0.021], [0.0172, 0.0180]], 16, 2.4);
    torno(mt, [[0.0172, 0, 1], [0.0172, 0.006, 1], [0.0145, 0.0065, 1], [0.0145, 0.010, 1], [0.0172, 0.0105, 1], [0.0172, 0.020], [0.010, 0.022]], 20, { c: [0, 0.086, -0.012], eixo: nrm([0, 0.866, -0.5]) });
    bica(mt, [[0, 0.052, 0.006], [0, 0.066, 0.052], [0, 0.072, 0.095], [0, 0.063, 0.121]], [[0.016, 0.014], [0.014, 0.011], [0.0135, 0.0095], [0.012, 0.007]], 14, 2.4);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.060, 0.110], eixo: nrm([0, -0.94, 0.34]) });
    flexPino(mt, 0.029, 0.018);
  }
  /* 232: misturador de parede PressMatic — canopla Ø 70 e volante Ø 41 estriado; o corpo de 3/4" fica embutido */
  function pmParedeMist(mt, partes) {
    torno(mt, [[0.035, 0, 1], [0.035, 0.004, 1], [0.0225, 0.012], [0.019, 0.022]], 32, { c: [0, 0, 0], eixo: [0, 0, 1] });
    torno(mt, [[0.0205, 0, 1], [0.0205, 0.040, 1], [0.017, 0.048], [0.006, 0.050]], 24, { c: [0, 0, 0.020], eixo: [0, 0, 1] });
    haste(mt, [0, 0, 0.002], [0, 0, -0.029], 0.016, 16);
    haste(mt, [-0.035, 0, -0.015], [0.035, 0, -0.015], 0.0135, 14);
    var v = parte("quente", "Marca da água quente", "Vermelho"), a = parte("fria", "Marca da água fria", "Azul");
    torno(v.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [-0.007, 0.006, 0.069], eixo: [0, 0, 1] });
    torno(a.m, [[0.0028, 0, 1], [0.0028, 0.0015]], 10, { c: [0.007, 0.006, 0.069], eixo: [0, 0, 1] });
    partes.push(v); partes.push(a);
    var e = parte("entradas", "Entradas embutidas", CROMO, true);
    [-1, 1].forEach(function (s) { haste(e.m, [s * 0.030, 0, -0.015], [s * 0.042, 0, -0.015], 0.012, 10); });
    partes.push(e);
  }
  /* 233: PressMatic bica alta — a bica e o botão em duas bases Ø 45 afastadas 52, ligadas por baixo */
  function pmBicaAlta(mt) {
    [-0.026, 0.026].forEach(function (x) { torno(mt, [[0.0225, 0, 1], [0.0225, 0.006, 1], [0.012, 0.008]], 24, { c: [x, 0, 0] }); });
    haste(mt, [-0.026, 0.006, 0], [-0.026, 0.040, 0], 0.012, 16);
    haste(mt, [-0.026, 0.028, 0], [0.026, 0.028, 0], 0.011, 14);
    torno(mt, [[0.016, 0, 1], [0.016, 0.046, 1], [0.0135, 0.047, 1], [0.0135, 0.052, 1], [0.0165, 0.053, 1], [0.0165, 0.067], [0.009, 0.069]], 20, { c: [0.026, 0.006, 0] });
    cozGanso(mt, -0.026, 0, 0.038, 0.261, 0.147, 0.0095, 0.185);
  }
  function pmBotao(mt, c, eixo) {
    torno(mt, [[0.0172, 0, 1], [0.0172, 0.004, 1], [0.0145, 0.0045, 1], [0.0145, 0.009, 1], [0.0172, 0.0095, 1], [0.0172, 0.019], [0.010, 0.021]], 20, { c: c, eixo: nrm(eixo || [0, 1, 0]) });
  }
  /* 234/235: PressMatic Alfa (93) e Compact (75) — flange Ø 44, corpo Ø 34,5 com o botão em cima e a bica para a frente */
  function pmMesa(mt, alto, tip, yb, ys) {
    torno(mt, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0172, 0.006, 1], [0.0172, alto - 0.021, 1], [0.012, alto - 0.020]], 28, { c: [0, 0, 0] });
    pmBotao(mt, [0, alto - 0.021, 0]);
    bica(mt, [[0, yb, 0.006], [0, ys - 0.006, tip * 0.55], [0, ys - 0.003, tip - 0.022], [0, ys - 0.010, tip - 0.006]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, ys - 0.013, tip - 0.011], eixo: nrm([0, -0.9, 0.43]) });
  }
  /* 236: PressMatic 110 — o corpo inclinado a 30° para a frente, com o botão no alto dele */
  function pm110(mt) {
    var a = [0, 0.866, 0.5];
    torno(mt, [[0.022, 0, 1], [0.022, 0.004, 1], [0.0185, 0.006]], 28, { c: [0, 0, 0] });
    haste(mt, [0, 0.002, 0], [0, 0.082, 0.046], 0.0172, 24);
    pmBotao(mt, [0, 0.080, 0.045], a);
    bica(mt, [[0, 0.046, 0.030], [0, 0.066, 0.066], [0, 0.070, 0.100], [0, 0.062, 0.118]], [[0.0135, 0.012], [0.0125, 0.0100], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.058, 0.110], eixo: nrm([0, -0.94, 0.34]) });
  }
  /* 237: PressMatic 120 de parede — canopla Ø 50, corpo Ø 34,5 deitado, botão na ponta e a saída embaixo (115) */
  function pm120(mt) {
    torno(mt, [[0.025, 0, 1], [0.025, 0.003, 1], [0.019, 0.010]], 28, { c: [0, 0, 0], eixo: [0, 0, 1] });
    haste(mt, [0, 0, 0.008], [0, 0, 0.129], 0.01725, 24);
    pmBotao(mt, [0, 0, 0.128], [0, 0, 1]);
    bica(mt, [[0, -0.008, 0.092], [0, -0.022, 0.108], [0, -0.035, 0.115]], [[0.0135, 0.0135], [0.013, 0.012], [0.0125, 0.0105]], 14, 2.2);
  }
  /* 238: Lóggicamatic — tubo Ø 25,4 que sai do prumo e inclina para a frente, com o corpo Ø 42 e o botão na ponta */
  function loggicamatic(mt) {
    var a = nrm([0, 0.80, 0.60]), h = [0, 0.166, 0.076];
    torno(mt, [[0.030, 0, 1], [0.030, 0.010, 1], [0.028, 0.012], [0.0127, 0.0125]], 28, { c: [0, 0, 0] });
    tubo(mt, [[0, 0.008, 0], [0, 0.066, 0], [h[0], h[1], h[2]]], 0.0127, 14, { rc: 0.040, up: [1, 0, 0] });
    torno(mt, [[0.0127, 0, 1], [0.021, 0.008, 1], [0.021, 0.046, 1], [0.018, 0.047, 1], [0.018, 0.051, 1], [0.021, 0.052, 1], [0.021, 0.066], [0.012, 0.068]], 24, { c: [h[0], h[1] - a[1] * 0.010, h[2] - a[2] * 0.010], eixo: a });
    torno(mt, [[0.0105, 0, 1], [0.0105, 0.012]], 12, { c: [0, 0.166, 0.100], eixo: nrm([0, -0.80, 0.60]) });
  }
  /* 239/240: PressMatic antivandalismo — o botão na canopla Ø 70 e a bica Ø 23,4 saindo da parede 75,5 abaixo */
  function pmVandal(mt, p) {
    flange(mt, [0, 0.0872, 0], [0, 0, 1], 0.035, 0.010, 36);
    torno(mt, [[0.021, 0, 1], [0.021, 0.010, 1], [0.015, 0.011, 1], [0.015, 0.020], [0.008, 0.022]], 28, { c: [0, 0.0872, 0.008], eixo: [0, 0, 1] });
    flange(mt, [0, 0.0117, 0], [0, 0, 1], 0.0160, 0.006, 24);
    haste(mt, [0, 0.0117, 0.004], [0, 0.0117, p - 0.012], 0.0117, 20);
    torno(mt, [[0.0117, 0, 1], [0.0117, 0.006, 1], [0.0085, 0.012], [0.002, 0.013]], 20, { c: [0, 0.0117, p - 0.013], eixo: [0, 0, 1] });
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.004]], 12, { c: [0, 0.003, p - 0.014], eixo: nrm([0, -0.94, 0.34]) });
  }
  /* 241: PressMatic Benefit — a alavanca de acionamento em L por cima, com a barra na ponta */
  function pmBenefit(mt) {
    torno(mt, [[0.0225, 0, 1], [0.0225, 0.004, 1], [0.019, 0.006, 1], [0.019, 0.090, 1], [0.014, 0.092, 1], [0.012, 0.104], [0.006, 0.106]], 28, { c: [0, 0, 0] });
    tubo(mt, [[0, 0.104, 0], [0, 0.146, 0.004], [0, 0.146, 0.106]], 0.0050, 10, { rc: 0.012, up: [1, 0, 0] });
    haste(mt, [-0.022, 0.146, 0.106], [0.022, 0.146, 0.106], 0.0055, 10);
    bica(mt, [[0, 0.052, 0.008], [0, 0.066, 0.050], [0, 0.072, 0.086], [0, 0.064, 0.101]], [[0.0135, 0.012], [0.0125, 0.0095], [0.0135, 0.0095], [0.011, 0.0065]], 14, 2.4);
    torno(mt, [[0.0085, 0, 1], [0.0085, 0.006]], 12, { c: [0, 0.062, 0.095], eixo: nrm([0, -0.9, 0.43]) });
  }
  function linhasMatic(n, mt, partes) {
    if (n === 222) galaxi(mt, partes); else if (n === 223) blink(mt, partes); else if (n === 224) formatta(mt, partes); else if (n === 225) zenitMesa(mt, partes);
    else if (n === 226) sensorGanso(mt, partes, 0.085, 0.024, 0.220, 0.1419, 0.1344); else if (n === 227) sensorGanso(mt, partes, 0.075, 0.0254, 0.360, 0.201, 0.257);
    else if (n <= 229) zenitParede(mt, partes, n === 229); else if (n === 230) embutida(mt, partes); else if (n === 231) pmMist(mt); else if (n === 232) pmParedeMist(mt, partes);
    else if (n === 233) pmBicaAlta(mt); else if (n === 234) pmMesa(mt, 0.093, 0.107, 0.046, 0.0805); else if (n === 235) pmMesa(mt, 0.075, 0.093, 0.032, 0.054);
    else if (n === 236) pm110(mt); else if (n === 237) pm120(mt); else if (n === 238) loggicamatic(mt); else if (n <= 240) pmVandal(mt, n === 239 ? 0.085 : 0.135);
    else pmBenefit(mt);
  }
  /* lote 38: as últimas torneiras e misturadores Docol (Fiesta págs. 265 e 271, saídas para filtro 269 a 271, Way 267 e 268,
     boia 253, termostáticos 198 e 199, bases DBC 202 e baseTec PPR 234) */
  /* Fiesta: "volante em bloco arredondado" — facetado, um pouco mais largo em cima, com a tampinha redonda */
  function fiestaVolante(m, c, eixo) {
    var a = nrm(eixo);
    torno(m, [[0.0112, 0, 1], [0.0098, 0.012, 1], [0.0076, 0.014, 1], [0.0076, 0.023]], 10, { c: c, eixo: a });
    torno(m, [[0.0130, 0.022, 1], [0.0158, 0.026, 1], [0.0170, 0.052, 1], [0.0140, 0.0565, 1], [0.006, 0.057]], 8, { c: c, eixo: a });
    torno(m, [[0.0075, 0.0562, 1], [0.0075, 0.059, 1], [0.0045, 0.0595]], 10, { c: c, eixo: a });
  }
  function fiestaJardim(mt) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.026, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.070], 0.0112, 14);
    bloco(mt, -0.0135, 0.0135, -0.0135, 0.0135, 0.050, 0.077, null, 0.008);
    fiestaVolante(mt, [0, 0.006, 0.063], [0, 1, 0]);
    bica(mt, [[0, 0, 0.071], [0, -0.005, 0.081], [0, -0.016, 0.0865], [0, -0.029, 0.087]], [[0.0125, 0.0125], [0.0115, 0.0115], [0.0108, 0.0108], [0.0108, 0.0108]], 12);
    brilhoEspiga(mt, [0, -0.028, 0.087], [0, -1, 0.364]);
  }
  /* 1158: volante a 121,6 da parede, topo 67,2 acima do eixo, a bica segue reta e vira para baixo na ponta (174,6) */
  function fiestaLonga(mt) {
    flange(mt, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 24);
    haste(mt, [0, 0, 0.010], [0, 0, 0.110], 0.0108, 14);
    bica(mt, [[0, 0, 0.108], [0, 0, 0.132], [0, -0.001, 0.150], [0, -0.006, 0.164], [0, -0.015, 0.1725], [0, -0.025, 0.173]],
      [[0.0128, 0.0128], [0.0132, 0.0132], [0.012, 0.012], [0.0105, 0.0105], [0.0088, 0.0088], [0.008, 0.008]], 14);
    fiestaVolante(mt, [0, 0.008, 0.1216], [0, 1, 0]);
  }
  /* a mesma cruzeta da Pertutti com menos faces: com duas delas, o segundo corpo e o ganso, a inteira passava de 2000 triângulos */
  function pertuttiVolanteLeve(m, c, eixo) {
    var a = nrm(eixo), b = baseDe(a), h = [c[0] + a[0] * 0.041, c[1] + a[1] * 0.041, c[2] + a[2] * 0.041];
    torno(m, [[0.0115, 0, 1], [0.0062, 0.018], [0.0062, 0.033, 1], [0.009, 0.0335], [0.009, 0.0465, 1], [0.004, 0.049]], 8, { c: c, eixo: a });
    [b[0], [-b[0][0], -b[0][1], -b[0][2]], b[1], [-b[1][0], -b[1][1], -b[1][2]]].forEach(function (d) {
      torno(m, [[0.0036, 0.004], [0.0064, 0.027, 1], [0.0035, 0.0295]], 5, { c: h, eixo: d });
    });
  }
  /* torneira de cozinha com saída para filtro: o segundo corpo leva o bico de 1/4" para cima, e a bica sai 58 mm à frente (na mesa)
     ou a 118 mm da parede. Os dois volantes ficam do mesmo lado: um reto e o da bica a 45° */
  function cozFiltro(mt, vol, parede) {
    var y = parede ? 0 : 0.0715, zf = parede ? 0.060 : 0, zb = parede ? 0.118 : 0.058;
    if (parede) {
      flange(mt, [0, 0, 0], [0, 0, 1], 0.0263, 0.012, 14);
      haste(mt, [0, 0, 0.010], [0, 0, zb], 0.0112, 12);
    } else {
      torno(mt, [[0.022, 0, 1], [0.022, 0.006, 1], [0.014, 0.018], [0.0112, 0.034], [0.0135, 0.064, 1], [0.0135, 0.070]], 12, { c: [0, 0, 0] });
      haste(mt, [0, y, 0], [0, y, zb], 0.0112, 12);
    }
    haste(mt, [0, y, zf - 0.014], [0, y, zf + 0.014], 0.0142, 8);   /* cubos de 8 lados: o bloco arredondado estourava o teto de 2000 triângulos da torneira */
    torno(mt, [[0.0092, 0, 1], [0.0092, 0.018, 1], [0.0062, 0.020, 1], [0.0062, 0.034, 1], [0.004, 0.038]], 8, { c: [0, y + 0.012, zf] });
    vol(mt, [0.008, y, zf], [1, 0, 0]);
    haste(mt, [0, y, zb - 0.013], [0, y, zb + 0.013], 0.0138, 8);
    vol(mt, [0.006, y, zb + 0.004], [0.707, 0, 0.707]);
    if (parede) bicaCozinha(mt, 0.014, zb, 0.209, 0.285, 0.155);
    else bicaCozinha(mt, y + 0.012, zb, 0.282, 0.225, 0.228);
  }
  /* Way: corpo que afina da base para o colar, a tampa que avança e a alavanca chata por cima; as bolinhas vermelha e azul na frente */
  function wayCorpo(mt, partes, alto, rBase, tampa) {
    torno(mt, [[rBase, 0, 1], [rBase, 0.006, 1], [rBase * 0.92, alto * 0.45], [rBase * 0.86, alto - 0.030, 1], [rBase * 0.90, alto - 0.028], [rBase * 0.90, alto - 0.012, 1], [rBase * 0.62, alto], [0.004, alto + 0.002]], 18, { c: [0, 0, 0] });
    if (tampa) [["Vermelho", -0.005], ["Azul", 0.005]].forEach(function (k) {
      var p = parte("ind" + k[0], "Indicador " + k[0].toLowerCase(), k[0], false);
      torno(p.m, [[0.0036, 0, 1], [0.0036, 0.0025, 1], [0.002, 0.003]], 8, { c: [k[1], alto - 0.020, rBase * 0.86], eixo: [0, 0, 1] });
      partes.push(p);
    });
  }
  function wayAlavanca(mt, y0, y1, comp) {
    /* a alavanca da Way é larga, quase um capuz sobre o corpo */
    bica(mt, [[0, y0 - 0.008, -0.006], [0, y0 + 0.002, 0.006], [0, y1 - 0.004, comp * 0.55], [0, y1 - 0.005, comp]],
      [[0.017, 0.010], [0.0182, 0.0075], [0.012, 0.0045], [0.012, 0.0042]], 12, 2.6);
  }
  function wayLav(mt, partes) {
    wayCorpo(mt, partes, 0.082, 0.0198, true);
    wayAlavanca(mt, 0.088, 0.103, 0.080);
    bica(mt, [[0, 0.036, 0.008], [0, 0.048, 0.040], [0, 0.056, 0.070], [0, 0.056, 0.092], [0, 0.052, 0.105]],
      [[0.019, 0.019], [0.0182, 0.0145], [0.0165, 0.0115], [0.0145, 0.010], [0.010, 0.0075]], 14, 2.6);
    torno(mt, [[0.0098, 0, 1], [0.0098, 0.009, 1], [0.007, 0.010]], 14, { c: [0, 0.050, 0.098], eixo: nrm([0, -1, 0.33]) });
  }
  function wayBide(mt, partes) {
    wayCorpo(mt, partes, 0.112, 0.0198, true);
    wayAlavanca(mt, 0.119, 0.136, 0.072);
    torno(mt, [[0.0055, 0, 1], [0.0055, 0.006, 1], [0.003, 0.008]], 10, { c: [0, 0.018, 0.018], eixo: [0, 0, 1] });
  }
  /* 00618306: bica giratória comprida subindo do pé do corpo até a cabeça do arejador, a 226 do eixo; topo 136, alavanca a 125 */
  function wayCozinha(mt, partes) {
    wayCorpo(mt, partes, 0.104, 0.0198, false);
    wayAlavanca(mt, 0.110, 0.126, 0.095);
    bica(mt, [[0, 0.022, 0.012], [0, 0.048, 0.060], [0, 0.086, 0.125], [0, 0.114, 0.170], [0, 0.126, 0.200], [0, 0.124, 0.232]],
      [[0.013, 0.013], [0.0115, 0.0115], [0.0108, 0.0108], [0.0112, 0.0112], [0.0125, 0.0115], [0.0105, 0.0085]], 14);
    torno(mt, [[0.0122, 0, 1], [0.0122, 0.010, 1], [0.0105, 0.011, 1], [0.0122, 0.013, 1], [0.0122, 0.022, 1], [0.008, 0.023]], 14, { c: [0, 0.118, 0.226], eixo: nrm([0, -1, 0.19]) });
  }
  /* boia de alta vazão: entrada com porca de união a 106 mm do corpo, mecanismo em cima, flutuador no tubo que desce 250 */
  function boiaAlta(mt, partes) {
    var azul = parte("regulagem", "Regulagem", "Azul", false);
    partes[0].material = BRANCO; partes[0].nome = "Torneira de boia";   /* a peça é de plástico, não de metal cromado */
    haste(mt, [0, 0, 0], [0, 0, 0.020], 0.0105, 12);
    torno(mt, [[0.019, 0, 1], [0.019, 0.016, 1], [0.012, 0.018]], 16, { c: [0, 0, 0.022], eixo: [0, 0, 1] });
    haste(mt, [0, 0, 0.036], [0, 0, 0.125], 0.012, 12);
    torno(mt, [[0.020, -0.040, 1], [0.020, -0.012, 1], [0.014, -0.008], [0.014, 0.018, 1], [0.010, 0.022]], 16, { c: [0, 0, 0.106] });
    bloco(mt, -0.011, 0.011, 0.012, 0.033, 0.094, 0.152, null, 0.006);
    torno(azul.m, [[0.019, 0, 1], [0.019, 0.0145, 1], [0.012, 0.0155]], 16, { c: [0, 0.004, 0.151], eixo: [0, 0, 1] });
    haste(mt, [0, -0.012, 0.106], [0, -0.062, 0.106], 0.022, 16);
    torno(mt, [[0.026, 0, 1], [0.036, 0.004, 1], [0.036, 0.086, 1], [0.026, 0.090]], 24, { c: [0.003, -0.152, 0.106] });
    haste(mt, [0, -0.146, 0.106], [0, -0.215, 0.106], 0.0185, 14);
    loft(mt, [[-0.213, 0], [-0.235, 0], [-0.250, 0.014]].map(function (s) {
      var an = [], j, t, z;
      for (j = 0; j < 14; j++) { t = TAU * j / 14; z = 0.0165 * Math.sin(t); an.push([0.0165 * Math.cos(t), s[1] ? s[0] + (z + 0.0165) * 0.5 : s[0], 0.106 + z]); }
      return an;
    }));
    partes.push(azul);
  }
  /* termostático: corpo de latão atrás, canopla Ø 160 a 62 do eixo do cano e o volante cromado com a trava vermelha até 134 */
  function termostatico(mt, partes, registro) {
    var latao = parte("base", "Base de latão", LATAO, false), trava = parte("trava", "Trava de segurança", "Vermelho", false), l = latao.m;
    var anel = parte("anel", "Anel do volante", "Preto", false);
    haste(l, [-0.066, 0, 0.022], [0.066, 0, 0.022], 0.019, 14);
    haste(l, [0, -0.040, 0.022], [0, 0.040, 0.022], 0.020, 14);
    haste(l, [0, 0, 0.022], [0, 0, 0.064], 0.026, 16);
    torno(mt, [[0.080, 0, 1], [0.080, 0.006, 1], [0.074, 0.012, 1], [0.034, 0.014]], 36, { c: [0, 0, 0.062], eixo: [0, 0, 1] });
    [-1, 1].forEach(function (s) { torno(mt, [[0.0055, 0, 1], [0.0055, 0.003, 1], [0.002, 0.004]], 10, { c: [s * 0.056, 0, 0.075], eixo: [0, 0, 1] }); });
    torno(mt, [[0.030, 0, 1], [0.030, 0.008, 1], [0.026, 0.010], [0.026, 0.052, 1], [0.022, 0.058, 1], [0.008, 0.0585]], 24, { c: [0, 0, 0.0755], eixo: [0, 0, 1] });
    bloco(trava.m, -0.006, 0.006, 0.022, 0.033, 0.090, 0.112, null, 0.003);
    torno(anel.m, [[0.0315, 0, 1], [0.0315, 0.009, 1], [0.0262, 0.0095]], 24, { c: [0, 0, 0.076], eixo: [0, 0, 1] });
    if (registro) {
      haste(l, [0, 0.038, 0.022], [0, 0.135, 0.022], 0.014, 14);
      torno(l, [[0.019, 0, 1], [0.019, 0.012, 1], [0.016, 0.014], [0.016, 0.052, 1], [0.011, 0.054, 1], [0.0132, 0.056, 1], [0.0132, 0.072]], 6, { c: [0, 0.134, 0.022] });
      haste(l, [0, 0.162, 0.022], [0, 0.162, 0.066], 0.017, 12);
      torno(l, [[0.022, 0, 1], [0.022, 0.012, 1], [0.012, 0.013], [0.012, 0.030, 1], [0.007, 0.032], [0.007, 0.046]], 12, { c: [0, 0.162, 0.064], eixo: [0, 0, 1] });
    }
    partes.push(latao, trava, anel);
  }
  /* registro de base embutida: castelo para a frente (+z), do corpo (z = 0) até a ponta da estria em `fim` */
  function fusoBase(m, x, fim) {
    torno(m, [[0.019, 0, 1], [0.019, 0.030, 1], [0.0155, 0.031], [0.0155, 0.045, 1], [0.010, 0.046], [0.010, fim - 0.030, 1], [0.0062, fim - 0.029], [0.0062, fim - 0.015]], 8, { c: [x, 0, 0.014], eixo: [0, 0, 1] });
  }
  /* DBC para banheira ou ducha higiênica (desenho da pág. 202, vista de cima): A entre os registros, B de ponta a ponta, C do fundo à ponta da
     estria, I do fundo à boca do meio. ⚠ I é PROFUNDIDADE, não altura: a altura não é cotada e sai de 2 x (I - E), o diâmetro das pontas */
  function baseDBC(mt, partes, A, B, C, I, H) {
    var l = mt, m2 = A / 2;
    partes[0].material = LATAO; partes[0].nome = "Base de latão";
    var R = H / 2;
    haste(l, [-m2 + 0.012, 0, 0.017], [m2 - 0.012, 0, 0.017], R * 0.72, 12);
    [-1, 1].forEach(function (s) {
      bloco(l, s * m2 - 0.018, s * m2 + 0.018, -R, R, 0, 0.036, null, 0.006);
      haste(l, [s * m2, 0, 0.018], [s * B / 2, 0, 0.018], R, 6);
      haste(l, [s * 0.045, 0, 0.017], [s * 0.056, 0, 0.017], R * 0.95, 12);
      fusoBase(l, s * m2, C);
    });
    bloco(l, -0.016, 0.016, -R, R, 0.002, 0.033, null, 0.006);
    haste(l, [0, 0, 0.020], [0, 0, I], R * 0.82, 14);
  }
  /* baseTec PPR: corpo verde com o anel vermelho e o castelo de latão; `sobe` = chuveiro (cano até 999 mm), senão ducha higiênica (100 abaixo) */
  function baseTecPPR(mt, partes, sobe, r, H) {
    var aneis = parte("aneis", "Anéis", "Vermelho", false), latao = parte("castelos", "Castelos", LATAO, false), v = mt;
    partes[0].material = "Polietileno verde"; partes[0].nome = "Base PPR";
    haste(v, [-0.076, 0, 0.022], [0.076, 0, 0.022], r + 0.003, 12);
    [-1, 1].forEach(function (s) {
      haste(v, [s * 0.095, 0, 0.004], [s * 0.095, 0, 0.044], 0.0235, 14);
      haste(v, [s * 0.090, 0, 0.022], [s * 0.133, 0, 0.022], r + 0.006, 12);
      torno(aneis.m, [[0.0255, 0, 1], [0.0255, 0.010, 1], [0.020, 0.012], [0.017, 0.030, 1], [0.011, 0.031]], 16, { c: [s * 0.095, 0, 0.042], eixo: [0, 0, 1] });
      torno(latao.m, [[0.011, 0, 1], [0.011, 0.022, 1], [0.0075, 0.023], [0.0075, 0.043]], 8, { c: [s * 0.095, 0, 0.0705], eixo: [0, 0, 1] });
    });
    if (sobe) {
      haste(v, [0, 0, 0.022], [0, H - 0.045, 0.022], r, 10);
      bloco(v, -0.019, 0.019, H - 0.064, H - 0.026, 0.001, 0.043, null, 0.012);
      haste(v, [0, H - 0.045, 0.022], [0, H - 0.045, 0.053], 0.019, 14);
      haste(latao.m, [0, H - 0.045, 0.050], [0, H - 0.045, 0.055], 0.0125, 12);
    } else {
      haste(v, [0, 0, 0.022], [0, -0.100, 0.022], r, 10);
      bloco(v, -0.017, 0.017, -0.117, -0.083, 0.004, 0.040, null, 0.012);
      haste(v, [0, -0.100, 0.022], [0, -0.100, 0.062], 0.0185, 14);
      haste(latao.m, [0, -0.100, 0.060], [0, -0.100, 0.064], 0.0125, 12);
    }
    partes.push(aneis, latao);
  }
  function linhasBasicas(n, mt, partes) {
    if (n === 242) brilhoMesa(mt, fiestaVolante);
    else if (n === 243) brilhoAlta(mt, fiestaVolante);
    else if (n === 244) brilhoMisturador(mt, fiestaVolante);
    else if (n === 245) brilhoTanque(mt, fiestaVolante);
    else if (n === 246) fiestaJardim(mt);
    else if (n === 247) fiestaLonga(mt);
    else if (n === 248) cozinhaTorneiraMesa(mt, fiestaVolante, brilhoPe);
    else if (n === 249) cozinhaTorneiraParede(mt, fiestaVolante);
    else if (n === 250) cozinhaPonteMesa(mt, fiestaVolante, brilhoPe, 0.042);
    else if (n === 251) cozinhaPonteParede(mt, fiestaVolante);
    else if (n <= 253) cozFiltro(mt, fiestaVolante, n === 253);
    else if (n <= 255) cozFiltro(mt, brilhoVolante, n === 255);
    else if (n <= 257) cozFiltro(mt, pertuttiVolanteLeve, n === 257);
    else if (n === 258) wayLav(mt, partes);
    else if (n === 259) wayBide(mt, partes);
    else if (n === 260) wayCozinha(mt, partes);
    else if (n === 261) boiaAlta(mt, partes);
    else if (n <= 263) termostatico(mt, partes, n === 263);
    else if (n === 264) baseDBC(mt, partes, 0.194, 0.252, 0.1058, 0.0555, 0.039);
    else if (n === 265) baseDBC(mt, partes, 0.190, 0.248, 0.1036, 0.0495, 0.025);
    else if (n === 266) baseTecPPR(mt, partes, false, 0.010, 0.1424);
    else if (n === 267) baseTecPPR(mt, partes, false, 0.0125, 0.1456);
    else baseTecPPR(mt, partes, true, 0.010, 1.0414);
  }
  function linhasLuxo(n, mt, partes) {
    if (n === 44) baixaStreet(mt, true);
    else if (n === 45) altaLado(mt, streetPe, streetVolante, 0.2077, 0.050, 0.1304);
    else if (n === 46) mistBaixa(mt, streetPe, streetVolante, 0.012, function (m) { baixaStreet(m, false); });
    else if (n === 47) mistAlta(mt, streetPe, streetVolante, 0.012, 0.1733, 0.064, 0.096);
    else if (n === 48) bideTres(mt, streetPe, streetVolante, 0.012);
    else if (n === 49) altaLado(mt, triplusPe, triplusVolante, 0.2003, 0.048, 0.1212);
    else if (n === 50) mistAlta(mt, triplusPe, triplusVolante, 0.012, 0.1828, 0.064, 0.105);
    else if (n === 51) paredeTriplus(mt);
    else if (n === 52) bideTres(mt, triplusPe, triplusVolante, 0.012);
    else if (n === 53) loggicaMesa(mt, 0.040, 0.107, 0.137);
    else if (n === 54) loggicaMesa(mt, 0.060, 0.1656, 0.308);
    else if (n === 55) loggica90(mt);
    else if (n === 56) loggicaParede(mt, 0.201, -0.010, false);
    else if (n === 57) loggicaParede(mt, 0.112, -0.030, true);
    else if (n === 58) nextMesa(mt);
    else if (n === 59) nextMisturador(mt);
    else if (n === 60) nextParede(mt);
    else if (n === 61) bideTres(mt, nextPe, function (m, c) { nextPaleta(m, c); }, 0.012);
    else if (n === 62) cityMesa(mt, partes, "");
    else if (n === 63) cityMisturador(mt);
    else if (n === 64) cityParedeTorneira(mt, partes, "");
    else if (n === 65) cityParedeMisturador(mt);
    else if (n === 66) bideTres(mt, cityPe, function (m, c, e) { cityVolante(m, c, e); }, 0.062);
    else if (n === 67 || n === 68) cityMesa(mt, partes, n === 67 ? "metal preto" : BRANCO);
    else if (n === 69 || n === 70) cityParedeTorneira(mt, partes, n === 69 ? "metal preto" : BRANCO);
    else if (n === 71) sqTorneiraMesa(mt, "sq", 0.283, 0.153, 0.213);
    else if (n === 72) sqMisturadorMesa(mt, "sq", 0.0697, 0.143, 0.170);
    else if (n === 73) sqBide(mt, "sq", 0.068);
    else if (n === 74) sqTorneiraMesa(mt, "edge", 0.263, 0.143, 0.178);
    else if (n === 75) sqParedeMisturador(mt, "edge");
    else if (n === 76) sqMisturadorMesa(mt, "edge", 0.0834, 0.143, 0.170);
    else if (n === 77) sqBide(mt, "edge", 0.0951);
    else if (n === 78) sqParedeTorneira(mt, "edge");
    else if (n === 79) sqTorneiraMesa(mt, "cross", 0.282, 0.153, 0.211);
    else if (n === 80) sqParedeMisturador(mt, "cross");
    else if (n === 81) sqMisturadorMesa(mt, "cross", 0.088, 0.1532, 0.192);
    else if (n === 82) sqBide(mt, "cross", 0.0872);
    else if (n === 83) sqParedeTorneira(mt, "cross");
    else if (n === 84) epicMono(mt);
    else if (n === 85) epicParede(mt);
    else if (n === 86) epicBide(mt);
    else if (n === 87) kiraTorneira(mt, 0.2793);
    else if (n === 88) kiraTorneira(mt, 0.1473);
    else if (n === 89) kiraMisturador(mt);
    else if (n === 90) kiraBide(mt);
    else if (n === 91) kiraParedeMisturador(mt);
    else if (n === 92) kiraParede(mt);
    else if (n === 93) prioriCorpo(mt, true);
    else if (n === 94) prioriMisturador(mt);
    else if (n === 95) prioriParede(mt);
    else if (n === 96) prioriParedeMisturador(mt);
    else if (n === 97) prioriBide(mt);
    else if (n === 98) provTorneira(mt);
    else if (n === 99) provMisturador(mt);
    else if (n === 100) provParedeMisturador(mt);
    else if (n === 101) provParede(mt);
    else if (n === 102) provBide(mt);
    else if (n === 103) astorParede(mt);
    else if (n === 104) astorTorneira(mt, 0.232);
    else if (n === 105) astorTorneira(mt, 0.081);
    else if (n === 106) astorMisturador(mt);
    else if (n === 107) astorBide(mt);
    else if (n === 108) matchTorneira(mt);
    else if (n === 109) matchMisturador(mt);
    else if (n === 110) matchParede(mt);
    else if (n === 111) matchBide(mt);
    else if (n === 112) adharaTorneira(mt);
    else if (n === 113) adharaMisturador(mt);
    else if (n === 114) adharaParede(mt);
    else if (n === 115) adharaParedeMisturador(mt);
    else if (n === 116) adharaBide(mt);
    else if (n === 117) stilloTorneira(mt, partes, true, "");
    else if (n === 118) stilloTorneira(mt, partes, false, "");
    else if (n === 119) stilloParede(mt, partes, "");
    else if (n === 120) stilloParedeMisturador(mt);
    else if (n === 121) stilloMisturador(mt);
    else if (n === 122) stilloBide(mt);
    else if (n === 123) stilloTorneira(mt, partes, true, BRANCO);
    else if (n === 124) stilloTorneira(mt, partes, true, "metal preto");
    else if (n === 125) stilloTorneira(mt, partes, false, BRANCO);
    else if (n === 126) stilloTorneira(mt, partes, false, "metal preto");
    else if (n === 127) stilloParede(mt, partes, BRANCO);
    else if (n === 128) stilloParede(mt, partes, "metal preto");
    else if (n === 129) unoMonobloco(mt);
    else if (n >= 130 && n <= 181) cozinhaDocol(n, mt);
    else if (n >= 182 && n <= 195) { engatesMono(partes); monoDocol(n, mt); }
    else if (n >= 196 && n <= 204) { if (n === 199 || n === 200) engatesMono(partes); cozinhaFecho(n, mt, partes); }
    else if (n >= 205 && n <= 221) { if (n === 214 || n === 217 || n === 219 || n === 221) engatesMono(partes); linhasTrioFlex(n, mt); }
    else if (n >= 222 && n <= 241) { if (n === 231) engatesMono(partes); linhasMatic(n, mt, partes); }
    else if (n >= 242 && n <= 268) { if (n >= 258 && n <= 260) engatesMono(partes); linhasBasicas(n, mt, partes); }
    else return false;
    return true;
  }
  function linhasEspecial(n, mt, partes) {
    if (n === 27) baixaItapema(mt, true);
    else if (n === 28) altaLado(mt, itapemaPe, itapemaVolante, 0.206, 0.045, 0.1285);
    else if (n === 29) mistBaixa(mt, itapemaPe, itapemaVolante, 0.010, function (m) { baixaItapema(m, false); });
    else if (n === 30) mistAlta(mt, itapemaPe, itapemaVolante, 0.010, 0.180, 0.064, 0.103);
    else if (n === 31) bideTres(mt, itapemaPe, itapemaVolante, 0.010);
    else if (n === 32) altaDelicatta(mt);
    else if (n === 33) mistAlta(mt, delicattaPe, delicattaVolante, 0.041, 0.1759, 0.070, 0.0996);
    else if (n === 34) bideTres(mt, delicattaPe, delicattaVolante, 0.041);
    else if (n === 35) baixaRiva(mt, true);
    else if (n === 36) altaLado(mt, rivaPe, rivaVolante, 0.2045, 0.045, 0.127);
    else if (n === 37) mistBaixa(mt, rivaPe, rivaVolante, 0.009, function (m) { baixaRiva(m, false); });
    else if (n === 38) mistAlta(mt, rivaPe, rivaVolante, 0.009, 0.200, 0.064, 0.107);
    else if (n === 39) bideTres(mt, rivaPe, rivaVolante, 0.009);
    else if (n === 40) baixaInova(mt);
    else if (n === 41) altaLado(mt, inovaPe, inovaVolante, 0.2045, 0.045, 0.127);
    else if (n === 42) mistAlta(mt, inovaPe, inovaVolante, 0.013, 0.181, 0.064, 0.103);
    else if (n === 43) bideTres(mt, inovaPe, inovaVolante, 0.013);
    else return linhasLuxo(n, mt, partes);
    return true;
  }
  /* monocomando de mesa: os dois engates descem de baixo da base, abrindo até os pontos da família (±40 mm, a conferir) */
  function engatesMono(partes) {
    var e = parte("engates", "Engates flexíveis", CROMO, true);
    [-1, 1].forEach(function (s) { tubo(e.m, [[s * 0.008, 0.004, 0], [s * 0.010, -0.028, 0], [s * 0.040, -0.062, 0]], 0.0058, 8, { rc: 0.016, arco: 3 }); });
    partes.push(e);
  }
  function geoLinha(n, mt, partes) {
    if (n === 4 || n === 5) engatesMono(partes);
    if (n === 1) squareParede(mt); else if (n === 2) squareMisturador(mt); else if (n === 3) epicTrio(mt);
    else if (n === 4) epicMono(mt); else if (n === 5) mangiare(mt, partes); else if (n === 6) cityParede(mt);
    else if (n === 7) brilhoLonga(mt); else if (n === 8) brilhoMesa(mt); else if (n === 9) brilhoAlta(mt);
    else if (n === 10) brilhoMisturador(mt); else if (n === 11) brilhoTanque(mt); else if (n === 12) brilhoJardim(mt); else if (n === 13) pertuttiLonga(mt); else if (n === 14) pertuttiMisturador(mt);
    else if (n === 15) brilhoAlta(mt, pertuttiVolante, pertuttiPe); else if (n === 16) brilhoTanque(mt, pertuttiVolante);
    else if (n === 17) brilhoJardim(mt, pertuttiVolante); else if (n === 18) brilhoMesa(mt, pertuttiVolante, pertuttiPe, 0.72);
    else if (n === 19) cozinhaTorneiraMesa(mt, brilhoVolante, brilhoPe); else if (n === 20) cozinhaTorneiraParede(mt, brilhoVolante);
    else if (n === 21) cozinhaPonteMesa(mt, brilhoVolante, brilhoPe, 0.042); else if (n === 22) cozinhaPonteParede(mt, brilhoVolante);
    else if (n === 23) cozinhaTorneiraMesa(mt, pertuttiVolante, pertuttiPe); else if (n === 24) cozinhaTorneiraParede(mt, pertuttiVolante);
    else if (n === 25) cozinhaPonteMesa(mt, pertuttiVolante, pertuttiPe, 0.039); else if (n === 26) cozinhaPonteParede(mt, pertuttiVolante); else return linhasEspecial(n, mt, partes);
    return true;
  }
  /* uso: 0 jardim/tanque · 1 lavatório de mesa · 2 mesa bica alta · 3 cozinha de mesa · 4 cozinha de parede · 5 parede longa · 6 fechamento automático
     · 7 fechamento automático inclinado; -1 = pelo modelo (parede ou mesa) */
  function geoTorneira(P, q) {
    var partes = [parte("metais", "Torneira", CROMO)], mt = partes[0].m, u = Math.round(num(P.uso, -1));
    if (geoLinha(Math.round(num(P.des, 0)), mt, partes)) return ajustar(partes, P.W, P.H, P.P);
    if (u < 0) u = Math.round(P.modelo) === 1 ? 1 : 0;
    if (u === 0) torneiraJardim(partes, q);
    else if (u === 1) torneiraTrio(mt, q);
    else if (u === 2) torneiraAlta(mt, q);
    else if (u === 3) cozinhaMesa(mt, q);
    else if (u === 4) cozinhaParede(mt, q);
    else if (u === 5) torneiraLonga(mt, q);
    else if (u === 7) pressaoInclinada(mt, q);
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
    if (geoLinha(Math.round(num(P.des, 0)), mt, partes)) return ajustar(partes, P.W, P.H, P.P);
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
  /* ------------------------------------------------------------ REGISTROS PELA FICHA (27/12/2026)
     Cada registro com o desenho cotado do próprio código ganha a forma da foto do fabricante (cotas em js/hidfichadesenho.js, REGISTROS):
     1 = Tigre VS (soldável/roscável: porca de união num lado, borboleta laranja em V), 2 = Tigre VS duas porcas (volante chato),
     3 = Tigre VS compacto, 4 = Tigre com borboleta (ponta de rosca, borboleta marrom), 5 = gaveta Docol de acionamento restrito (latão).
     Origem no eixo do tubo, tubo em X, alavanca para cima: o corpo vai até -P/2 e a alavanca fecha em H - P/2. `al` = largura da alavanca (cota C).
     ⚠ o que a ficha não cota (frisos, porca, diâmetro do cubo) é proporção do desenho, nunca medida: fica dentro da caixa do tipo. */
  function registroFicha(P, q) {
    var des = Math.round(num(P.des, 0)), C = P.C, H = P.H, Pp = P.P, al = num(P.al, 0), R = Pp / 2, topo = des === 5 || des === 6 ? H : H - R;   /* gaveta e chuveiro: a Altura é medida do eixo (a mesma convenção da caixa antiga) */
    var nn = 4 * Math.ceil(Math.max(8, q.n || 12) / 4), partes = [], i, a;
    function corpo(nome, mat) { var c = parte("corpo", nome, mat); partes.push(c); return c.m; }
    function acab(nome, mat) { var c = parte("acabamento", nome, mat, true); partes.push(c); return c.m; }
    function ao(m, perfil, lados) { torno(m, perfil, lados || nn, { c: [-C / 2, 0, 0], eixo: [1, 0, 0] }); }
    function emPe(m, perfil, lados) { torno(m, perfil, lados || nn, { c: [0, 0, 0], eixo: [0, 1, 0] }); }
    /* frisos de porca/bolsa: réguas ao longo do tubo, com a face de fora no raio r */
    function frisos(m, x0, x1, r, n) {
      var e = r * 0.055, k, t;
      for (k = 0; k < n; k++) { t = TAU * k / n; haste(m, [x0, (r - e) * Math.cos(t), (r - e) * Math.sin(t)], [x1, (r - e) * Math.cos(t), (r - e) * Math.sin(t)], e, 4); }
    }
    /* estação retangular de cantos redondos no plano YZ (asa de borboleta e volante chato) */
    function est(x, y0, y1, w) { return trocar(anelRR(x, 0, (y0 + y1) / 2, w / 2, (y1 - y0) / 2, Math.min(w, y1 - y0) * 0.22, 1), "x"); }
    if (des === 5) {
      var m = corpo("Corpo do registro", LATAO);
      ao(m, [[R * 0.62, 0, 1], [R * 0.99, C * 0.04], [R * 0.99, C * 0.24, 1], [R * 0.72, C * 0.27], [R * 0.72, C * 0.73, 1], [R * 0.99, C * 0.76], [R * 0.99, C * 0.96, 1], [R * 0.62, C]], 8);
      var y1 = topo * 0.55;
      emPe(m, [[R * 0.8, 0, 1], [R * 0.8, y1 * 0.82, 1], [R * 0.66, y1 * 0.86], [R * 0.66, y1, 1], [R * 0.36, y1 + topo * 0.02]]);
      var h = acab("Castelo e haste de acionamento restrito", LATAO);
      torno(h, [[R * 0.52, 0, 1], [R * 0.52, topo * 0.13, 1], [R * 0.3, topo * 0.14]], 6, { c: [0, y1, 0] });
      torno(h, [[R * 0.3, 0, 1], [R * 0.3, topo - y1 - topo * 0.13]], nn, { c: [0, y1 + topo * 0.13, 0] });
      caixaR(h, { x0: -R * 0.34, x1: R * 0.34, y0: topo * 0.82, y1: topo, z0: -R * 0.34, z1: R * 0.34, r: 0.0008, rad: 0.0015 }, q);
    } else if (des === 6) {
      /* REGISTRO CROMADO DE PVC (28/12/2026): "Registro de Gaveta Cromado" 27940510 e "Registro de Chuveiro Cromado" 27940102, Tigre, Catálogo Predial, pág. 21. A família desenhava
         uma base de latão com um cone; o produto é um corpo de PVC claro com as bolsas soldáveis, a canopla em prato e o volante em copo, com a tampa em duas águas. Comprimento,
         Ø da canopla e altura são a caixa do fabricante; o resto é a proporção da foto. Bolsa = o tubo que entra nela + 3,5 mm de parede. */
      var de6 = (num(P.dn, 25) || 25) / 1000, ri6 = de6 / 2 + 0.0002, rb6 = de6 / 2 + 0.0035, pb6 = C * 0.29, rp6 = Math.min(rb6 * 1.16, C * 0.24), yc6 = topo * 0.306, m6 = corpo("Corpo de PVC com as bolsas soldáveis", PVC);
      ao(m6, [[0, pb6], [ri6, pb6, 1], [ri6, 0.0012], [ri6 + 0.001, 0, 1], [rb6 - 0.0008, 0], [rb6, 0.0012], [rb6, pb6, 1], [rb6 * 0.93, pb6 + 0.0015], [rb6 * 0.93, C - pb6 - 0.0015], [rb6, C - pb6, 1], [rb6, C - 0.0012], [rb6 - 0.0008, C, 1], [ri6 + 0.001, C], [ri6, C - 0.0012], [ri6, C - pb6, 1], [0, C - pb6]]);
      frisos(m6, -C / 2 + pb6 * 0.66, -C / 2 + pb6 * 1.2, rb6 * 1.035, 6); frisos(m6, C / 2 - pb6 * 1.2, C / 2 - pb6 * 0.66, rb6 * 1.035, 6);
      emPe(m6, [[0, -rb6 * 0.96], [rp6 * 0.5, -rb6 * 0.95], [rp6 * 0.86, -rb6 * 0.72], [rp6, -rb6 * 0.3], [rp6, yc6 + 0.001, 1], [0, yc6 + 0.001]]);
      var c6 = acab("Canopla em prato", CROMO), v6 = acab("Volante em copo", CROMO), rv = R * 0.728, yv0 = yc6 + topo * 0.085, yo = topo * 0.905, N6 = 4 * Math.ceil(Math.max(12, q.N || 20) / 4);
      emPe(c6, [[R * 0.6, yc6 + 0.0025], [R - 0.0012, yc6, 1], [R, yc6 + 0.0008], [R * 0.985, yc6 + topo * 0.012], [R * 0.9, yc6 + topo * 0.036], [R * 0.76, yc6 + topo * 0.062], [R * 0.64, yc6 + topo * 0.08], [R * 0.6, yc6 + topo * 0.095, 1], [R * 0.5, yc6 + topo * 0.095], [R * 0.5, yc6 + 0.0025, 1], [R * 0.6, yc6 + 0.0025]], N6);
      /* o copo e a tampa são uma casca só: anéis de baixo para cima, e a tampa em duas águas que descem do vinco até a borda, que é plana */
      var rs6 = rv * 0.985, an6 = [];
      function ra6(r, y, quebra) { var o = [], t; for (t = 0; t < N6; t++) { var g = TAU * t / N6, x = Math.cos(g), z = Math.sin(g); o.push([x * r, typeof y === "function" ? y(x) : y, z * r]); } an6.push(quebra ? Q(o, true) : o); }
      [[0.5, -0.002, 1], [0.79, -0.002, 1], [0.8, 0], [0.8, 0.045], [0.86, 0.068], [0.97, 0.09], [1, 0.115]].forEach(function (p) { ra6(rv * p[0], yv0 + (p[1] < 0 ? p[1] : topo * p[1]), p[2]); });
      ra6(rv, yo - 0.0008); ra6(rs6, yo, 1);
      [0.86, 0.66, 0.42, 0.2, 0.04].forEach(function (k) { ra6(rs6 * k, function (x) { return yo + (topo - yo) * (1 - k * k) * (1 - 0.5 * Math.sqrt(k) * Math.abs(x)); }); });
      loft(v6, an6, { ini: true, fim: true });
    } else if (des === 2) {
      var m2 = corpo("Corpo e porcas de união", "PVC marrom"), rs = R * 0.66, ro = R * 0.72;
      ao(m2, [[rs * 0.78, C * 0.17, 1], [rs * 0.78, 0, 1], [rs * 0.97, 0, 1], [rs, C * 0.02], [rs, C * 0.11, 1], [ro, C * 0.12], [ro, C * 0.155, 1],
        [R * 0.95, C * 0.156], [R * 0.95, C * 0.356, 1], [ro, C * 0.357], [ro, C * 0.622, 1], [R * 0.95, C * 0.623], [R * 0.95, C * 0.83, 1],
        [ro, C * 0.845], [ro, C * 0.88, 1], [rs, C * 0.89], [rs, C * 0.98], [rs * 0.97, C, 1], [rs * 0.78, C, 1], [rs * 0.78, C * 0.83]]);
      frisos(m2, -C / 2 + C * 0.165, -C / 2 + C * 0.35, R, 16); frisos(m2, -C / 2 + C * 0.63, -C / 2 + C * 0.825, R, 16);
      frisos(m2, -C / 2 + C * 0.015, -C / 2 + C * 0.105, rs * 1.05, 10); frisos(m2, C / 2 - C * 0.105, C / 2 - C * 0.015, rs * 1.05, 10);
      var W = al > 0 ? al : C * 0.7, esp = topo * 0.22, yv = topo - esp;
      var cubo = acab("Cubo da alavanca", "Laranja");
      emPe(cubo, [[R * 0.3, R * 0.5], [R * 0.3, yv - topo * 0.07, 1], [R * 0.4, yv - topo * 0.06], [R * 0.4, yv + esp * 0.2]]);
      var v = acab("Alavanca (volante chato)", "Laranja");
      loft(v, [est(-W / 2, yv + esp * 0.16, topo - esp * 0.2, W * 0.21), est(-W * 0.44, yv, topo - esp * 0.1, W * 0.26), est(W * 0.44, yv, topo - esp * 0.1, W * 0.26), est(W / 2, yv + esp * 0.16, topo - esp * 0.2, W * 0.21)]);
      var fr = acab("Friso da alavanca", "PVC marrom");
      caixaR(fr, { x0: -W * 0.4, x1: W * 0.4, y0: topo - esp * 0.14, y1: topo, z0: -W * 0.055, z1: W * 0.055, r: 0.0005, rad: 0.001 }, q);   /* um pouco acima da alavanca (senão as faces coincidem e o friso some) */
    } else {
      var borb = des === 4, comp = des === 3, m3 = corpo(borb ? "Corpo do registro (pontas de rosca)" : (comp ? "Corpo compacto do registro" : "Corpo e porca de união"), "PVC marrom");
      if (des === 1) {
        var rb = R * 0.68, rc = R * 0.84;
        ao(m3, [[rb * 0.76, C * 0.2, 1], [rb * 0.76, 0, 1], [rb * 0.97, 0, 1], [rb, C * 0.03], [rb, C * 0.2, 1], [rc * 0.9, C * 0.24], [rc, C * 0.34], [rc, C * 0.56, 1],
          [rc * 0.88, C * 0.58], [R * 0.95, C * 0.585], [R * 0.95, C * 0.78, 1], [rb * 1.1, C * 0.79], [rb * 1.1, C * 0.82, 1], [rb, C * 0.83], [rb, C * 0.98], [rb * 0.97, C, 1], [rb * 0.76, C, 1], [rb * 0.76, C * 0.8]]);
        frisos(m3, -C / 2 + C * 0.595, -C / 2 + C * 0.775, R, 16); frisos(m3, -C / 2 + C * 0.02, -C / 2 + C * 0.17, rb * 1.06, 8); frisos(m3, C / 2 - C * 0.14, C / 2 - C * 0.015, rb * 1.06, 8);
      } else if (comp) {
        var rs3 = R * 0.83;
        ao(m3, [[rs3 * 0.76, C * 0.2, 1], [rs3 * 0.76, 0, 1], [rs3 * 0.97, 0, 1], [rs3, C * 0.03], [rs3, C * 0.22, 1], [rs3 * 0.86, C * 0.25], [R * 0.93, C * 0.36], [R, C * 0.5], [R * 0.93, C * 0.64],
          [rs3 * 0.86, C * 0.75], [rs3, C * 0.78], [rs3, C * 0.97], [rs3 * 0.97, C, 1], [rs3 * 0.76, C, 1], [rs3 * 0.76, C * 0.8]]);
        frisos(m3, -C / 2 + C * 0.02, -C / 2 + C * 0.19, rs3 * 1.06, 6); frisos(m3, C / 2 - C * 0.19, C / 2 - C * 0.02, rs3 * 1.06, 6);
      } else {
        var rr = R * 0.6, p4 = [[rr * 0.7, C * 0.2, 1], [rr * 0.7, 0, 1], [rr * 0.88, 0]], k, x;
        for (k = 0; k < 6; k++) { x = C * (0.012 + k * 0.034); p4.push([rr, x + C * 0.008]); p4.push([rr * 0.88, x + C * 0.03]); }
        p4.push([rr * 1.08, C * 0.23], [rr * 1.08, C * 0.27, 1], [R * 0.86, C * 0.34], [R, C * 0.5], [R * 0.86, C * 0.66], [rr * 1.08, C * 0.73], [rr * 1.08, C * 0.77, 1]);
        for (k = 0; k < 6; k++) { x = C * (0.788 + k * 0.034); p4.push([rr * 0.88, x]); p4.push([rr, x + C * 0.022]); }
        p4.push([rr * 0.88, C, 1], [rr * 0.7, C, 1], [rr * 0.7, C * 0.8]);
        ao(m3, p4);
      }
      var mat = borb ? "PVC marrom" : "Laranja", yb = R * 0.9;
      var cb = acab("Cubo da borboleta", mat);
      if (borb) {
        /* borboleta marrom: cubo cônico alto no meio e uma pá em pé de cada lado, frisada */
        var W4 = al > 0 ? al : C * 0.9, y0 = topo * 0.4;
        emPe(cb, [[R * 0.34, R * 0.6], [R * 0.34, y0, 1], [R * 0.6, y0 + topo * 0.02], [R * 0.42, topo * 0.95], [R * 0.3, topo]]);
        var pa = acab("Pás da borboleta", mat);
        [-1, 1].forEach(function (s) {
          loft(pa, [est(s * R * 0.34, y0 + topo * 0.02, topo * 0.92, Pp * 0.17), est(s * W4 * 0.36, y0 + topo * 0.02, topo * 0.9, Pp * 0.15), est(s * W4 / 2, y0 + topo * 0.02, y0 + topo * 0.12, Pp * 0.13)]);
          for (i = 0; i < 3; i++) { var xf = s * W4 * (0.24 + i * 0.05); haste(pa, [xf, y0 + topo * 0.16, Pp * 0.08], [xf, topo * 0.72, Pp * 0.08], Pp * 0.012, 4); haste(pa, [xf, y0 + topo * 0.16, -Pp * 0.08], [xf, topo * 0.72, -Pp * 0.08], Pp * 0.012, 4); }
        });
      } else {
        /* borboleta laranja: duas asas que saem do cubo e sobem até a ponta (o topo da ponta é a cota B / h) */
        var W1 = al > 0 ? al : C, alto = topo - yb, yc = yb + alto * (comp ? 0.5 : 0.36), e = alto * (comp ? 0.3 : 0.22);
        emPe(cb, [[R * 0.26, R * 0.6], [R * 0.26, yb + alto * 0.04, 1], [R * 0.4, yb + alto * 0.08], [R * 0.4, yc - e * 0.4, 1], [R * 0.46, yc], [R * 0.4, yc + e * 0.9], [R * 0.22, yc + e * 1.1]]);
        var asa = acab("Asas da borboleta", "Laranja");
        /* compacto: a borboleta é uma pá larga e chata (foto), que engorda para a ponta; a ponta fecha na altura h */
        if (comp) [-1, 1].forEach(function (s) {
          loft(asa, [est(s * R * 0.2, yc - e * 0.5, yc + e * 0.75, W1 * 0.26), est(s * W1 * 0.24, topo - alto * 0.36, topo - alto * 0.1, W1 * 0.26),
            est(s * W1 * 0.42, topo - alto * 0.22, topo, W1 * 0.34), est(s * W1 / 2, topo - alto * 0.22, topo - alto * 0.05, W1 * 0.3)]);
        });
        else [-1, 1].forEach(function (s) {
          loft(asa, [est(s * R * 0.2, yc - e * 0.6, yc + e * 0.8, W1 * 0.2), est(s * W1 * 0.2, yc - e * 0.2, yc + e, W1 * 0.15),
            est(s * W1 * 0.36, topo - e * 1.15, topo, W1 * 0.14), est(s * W1 / 2, topo - e * 1.05, topo - alto * 0.02, W1 * 0.15)]);
        });
      }
    }
    if (P.parede > 0.5) partes.forEach(function (p) {
      var v3 = p.m.v, k2, t2; for (k2 = 0; k2 + 2 < v3.length; k2 += 3) { t2 = v3[k2 + 1]; v3[k2 + 1] = v3[k2 + 2]; v3[k2 + 2] = t2; }
      var f = p.m.f; for (k2 = 0; k2 + 2 < f.length; k2 += 3) { t2 = f[k2 + 1]; f[k2 + 1] = f[k2 + 2]; f[k2 + 2] = t2; }
    });
    return partes;
  }
  /* ---------- registro (corpo em linha ao longo de X; castelo para fora da parede ou para cima) ---------- */
  function geoRegistro(P, q) {
    if (Math.round(num(P.des, 0)) > 0) return registroFicha(P, q);
    var C = P.C, H = P.H, Pp = P.P, tipo = Math.round(P.tipo || 0), parede = P.parede > 0.5, partes = [];
    var ax = parede ? [0, 0, 1] : [0, 1, 0], corpo = parte("corpo", "Corpo do registro", LATAO), rb = Math.min(Pp * 0.32, 0.022), lc = H - Pp / 2 - 0.035;
    if (tipo === 2 && P.dn > 0) {
      /* REGISTRO DE ESFERA = A MESMA FORMA DO ACESSÓRIO NO TUBO (pedido da coordenação, 16/11/2026): corpo de PVC marrom, porcas de união ranhuradas, bolsas,
         haste e alavanca vêm do HidGeo.registro (js/biminstgeo.js, a ponte geoRegistroTubo) e a peça é ESCALADA, eixo a eixo, para a caixa das cotas da família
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
          pt.material = pt.nome === "alavanca" ? REG_MAT.alavanca : (pt.nome === "anel" ? "Preto" : pt.foto ? REG_MAT.corpoRegistro : "PVC marrom"); pt.acessorio = pt.nome === "alavanca";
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
      /* ⚠ no acabamento fino (Slim 16 mm, Plus 18 mm) com a base pouco embutida, o mecanismo (haste, mola, plaqueta e parafuso) varava a placa e
         aparecia como um segundo botão com um ponto dourado, o que a foto não tem: nesse caso ele fica escondido atrás do acabamento */
      if (zr + 0.122 > A0.P) base = [cp, rosca, pn, orelhas[0], orelhas[1], cs];
      acabamentoHydra(partes, ac, A0, yc, q); partes = base.concat(partes);
      partes.forEach(function (pt) { if (pt.material === CROMO) pt.material = "Metal cromado acetinado"; });   /* FAMÍLIAS R2: a placa plana saía preta com o cromado polido (js/bim.js FAM_PBR) */
      /* a marca onde a foto do Catálogo Válvulas Hydra a mostra: "Deca" no pé da Slim, "Hydra" no pé das placas, na alavanca da Conforto, no
         botão da Retrô e na lateral da tecla (Max, Clean e Max Pro) */
      var marca = A0.marca || "Hydra", tinta = A0.tinta || "#6F747B", pl0 = A0.placa || (A0.P * 0.62), em, lw;
      if (A0.D) { em = [0, yc, A0.P - 0.0005]; lw = A0.D * 0.2; }
      else if (A0.bt === "alavanca") { em = [0, yc + A0.A / 2 - A0.alav + 0.016, A0.P - 0.0005]; lw = 0.018; }
      else if (A0.bt === "tecla") { em = [A0.L * 0.2, yc, pl0 + (A0.P - pl0) * 0.775 + 0.0007]; lw = A0.L * 0.2; }
      else { em = [0, yc - A0.A * 0.39, pl0 + 0.0002]; lw = A0.L * 0.2; }
      partes.push(decal("logo", marca, tinta, em, [0, 0, 1], [1, 0, 0], lw, lw * 0.28));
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
    "2553": { m: "Slim", L: 0.130, A: 0.130, P: 0.016, placa: 0.010, bt: "quadrado", kb: 0.23, marca: "Deca", tinta: "#B89B47", pag: 437 },
    "2545": { m: "Duo", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, pag: 438 },
    "2545PRO": { m: "Duo Pro", L: 0.112, A: 0.091, P: 0.032, bt: "meia", kb: 0.62, pag: 439 },
    "2545KD": { m: "Duo Kids", L: 0.110, A: 0.090, P: 0.034, bt: "duplo", kb: 0.58, placaCor: "Vermelho", botaoCor: "Azul marinho", tinta: "#F2F2F2", pag: 440 },
    "2565": { m: "Eco", L: 0.110, A: 0.090, P: 0.034, bt: "redondo", kb: 0.6, pag: 441 },
    "2565PRO": { m: "Eco Pro", L: 0.112, A: 0.090, P: 0.030, bt: "redondo", kb: 0.66, pag: 442 },
    "2565CONF": { m: "Eco Conforto", L: 0.112, A: 0.091, P: 0.035, bt: "alavanca", kb: 0.5, alav: 0.173, pag: 443 },
    "2525": { m: "Retrô", D: 0.100, P: 0.0395, bt: "retro", pag: 444 },
    "2555": { m: "Plus", L: 0.111, A: 0.111, P: 0.018, placa: 0.012, bt: "redondo", kb: 0.3, pag: 445 },
    "2550": { m: "Max", L: 0.107, A: 0.096, P: 0.048, bt: "tecla", tinta: "#B89B47", pag: 446 },
    "2590": { m: "Clean", L: 0.110, A: 0.112, P: 0.054, bt: "tecla", tinta: "#B89B47", pag: 447 },
    "2551": { m: "Max Pro", L: 0.111, A: 0.113, P: 0.054, bt: "tecla", pag: 448 }
  };
  function acabHydra(cod) {
    var c = String(cod || ""), mm = /^(\d{4})\./.exec(c); if (!mm) return null;
    var k = mm[1] + (/\.PRO$/.test(c) ? "PRO" : (/\.CONF$/.test(c) ? "CONF" : (/\.KD$/.test(c) ? "KD" : "")));
    return HYDRA[k] || HYDRA[mm[1]] || null;
  }
  /* risco escuro que acompanha a face abaulada do botão (Duo e Duo Pro: a divisão das duas descargas é uma CURVA na foto do catálogo; a
     barra reta que havia atravessava o botão e aparecia de lado). pts = [x, y] a partir do centro; zf(x, y) = altura da face ali */
  function riscoNoBotao(m, pts, larg, yc, zf) {
    var i, n = pts.length, f0 = m.f.length, v0 = m.v.length / 3, c, k;
    for (c = 0; c < 2; c++) for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * larg / 2, ny = dx / L * larg / 2;
      for (k = 1; k >= -1; k -= 2) { var x = pts[i][0] + k * nx, y = pts[i][1] + k * ny; m.v.push(x, yc + y, zf(x, y) + (c ? 0 : 0.0007)); }
    }
    var B = 2 * n;
    for (i = 0; i < n - 1; i++) {
      var t = v0 + 2 * i, u = t + B;
      m.f.push(t, t + 1, t + 2, t + 1, t + 3, t + 2, u, u + 2, u + 1, u + 1, u + 2, u + 3, t, t + 2, u, t + 2, u + 2, u, t + 1, u + 1, t + 3, t + 3, u + 1, u + 3);
    }
    var z = v0 + 2 * (n - 1);
    m.f.push(v0, v0 + B, v0 + 1, v0 + 1, v0 + B, v0 + B + 1, z, z + 1, z + B, z + 1, z + B + 1, z + B);
    orientar(m, f0);
  }
  function acabamentoHydra(partes, ac, A0, yc, q) {
    var bt = parte("botao", "Botão / tecla de acionamento", A0.botaoCor || CROMO), P = A0.P;
    if (A0.placaCor) ac.material = A0.placaCor;
    if (A0.D) {   /* Retrô: espelho redondo abaulado Ø D e o botão central com o anel de borda */
      var R = A0.D / 2;
      torno(ac.m, [[R, 0], [R, 0.004], [R * 0.96, 0.012], [R * 0.8, 0.022], [R * 0.5, 0.028], [R * 0.3, 0.029], [0, 0.029]], q.N, { c: [0, yc, 0], eixo: [0, 0, 1] });
      torno(bt.m, [[R * 0.32, 0], [R * 0.32, P - 0.029 - 0.003], [R * 0.28, P - 0.029 - 0.0006], [0, P - 0.029 - 0.0006]], q.N, { c: [0, yc, 0.029], eixo: [0, 0, 1] });
      partes.push(ac, bt); return;
    }
    var L = A0.L, A = A0.A, pl = A0.placa || P * 0.62, rad = Math.min(L, A) * (A0.placa ? 0.04 : 0.16);
    caixaRz(ac.m, { x0: -L / 2, x1: L / 2, y0: yc - A / 2, y1: yc + A / 2, z0: 0, z1: pl, r: Math.min(0.004, pl * 0.4), rad: rad }, q);
    var hb = P - pl, d = Math.min(L, A) * (A0.kb || 0.5);
    /* a folga escura em volta do botão (na foto do catálogo é o que separa o botão cromado da placa cromada) */
    if (A0.bt === "quadrado") { var gq = parte("folga", "Folga do botão", PRETO); partes.push(gq); caixaRz(gq.m, { x0: -d / 2 - 0.0012, x1: d / 2 + 0.0012, y0: yc - d / 2 - 0.0012, y1: yc + d / 2 + 0.0012, z0: pl - 0.0008, z1: pl + 0.0004, r: 0, rad: 0 }, q); }
    else if (A0.bt === "redondo" || A0.bt === "meia" || A0.bt === "duplo") { var gr0 = parte("folga", "Folga do botão", PRETO); partes.push(gr0); torno(gr0.m, [[d / 2 + 0.0012, 0], [d / 2 + 0.0012, 0.0012], [0, 0.0012]], q.n, { c: [0, yc, pl - 0.0008], eixo: [0, 0, 1] }); }
    if (A0.bt === "quadrado") caixaRz(bt.m, { x0: -d / 2, x1: d / 2, y0: yc - d / 2, y1: yc + d / 2, z0: pl - 0.001, z1: P, r: 0.0015, rad: 0.002 }, q);
    else if (A0.bt === "redondo") torno(bt.m, [[d / 2, 0], [d / 2, hb * 0.6], [d * 0.46, hb * 0.9], [d * 0.3, hb], [0, hb]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
    else if (A0.bt === "duplo" || A0.bt === "meia") {
      /* o risco fica 0,7 mm acima da face e o topo dele é o topo que o tipo já tinha: a profundidade do volume não muda */
      var topo = A0.bt === "duplo" ? P + 0.0004 : P - 0.001, h0 = topo - 0.0007 - (pl - 0.001), pts = [], j, u;
      torno(bt.m, [[d / 2, 0], [d / 2, h0 * 0.6], [d * 0.46, h0 * 0.9], [d * 0.3, h0], [0, h0]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
      var face = function (x, y) {
        var r = Math.hypot(x, y) / d;
        return pl - 0.001 + h0 * (r <= 0.3 ? 1 : (r <= 0.46 ? 1 - 0.1 * (r - 0.3) / 0.16 : 0.9 - 0.3 * Math.min(1, (r - 0.46) / 0.04)));
      };
      for (j = 0; j <= 10; j++) {
        u = j / 5 - 1;
        /* Duo: a meia-lua "1" fica à direita; Duo Pro: a meia-lua da descarga menor fica em cima */
        pts.push(A0.bt === "duplo" ? [d * (0.1 + 0.17 * u * u), d * 0.38 * u] : [d * 0.45 * u, d * (0.1 + 0.03 * u * u)]);
      }
      var fd = parte("fenda", "Divisão do botão duplo", PRETO); partes.push(fd);
      riscoNoBotao(fd.m, pts, 0.0014, yc, face);
    } else if (A0.bt === "alavanca") {   /* Conforto: o botão e a alavanca que desce até 173 mm do topo da placa */
      torno(bt.m, [[d / 2, 0], [d / 2, hb * 0.5], [0, hb * 0.6]], q.N, { c: [0, yc, pl - 0.001], eixo: [0, 0, 1] });
      var yT = yc + A / 2, yB = yT - A0.alav;
      caixaRz(bt.m, { x0: -0.012, x1: 0.012, y0: yB, y1: yc, z0: pl + hb * 0.3, z1: P - 0.0006, r: 0.003, rad: 0.012 }, q);
    } else {   /* tecla (Max, Clean, Max Pro): a tecla larga que se projeta mais embaixo (vista lateral do desenho) */
      var mg = Math.min(L, A) * 0.12, gt = parte("folga", "Folga da tecla", PRETO); partes.push(gt);
      caixaRz(gt.m, { x0: -L / 2 + mg - 0.0025, x1: L / 2 - mg + 0.0025, y0: yc - A / 2 + mg - 0.0025, y1: yc + A / 2 - mg + 0.0025, z0: pl - 0.0008, z1: pl + 0.0004, r: 0, rad: rad * 0.8 }, q);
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
  /* ------------------------------------------------------------ RALO LINEAR TIGRE PELA FICHA (27/12/2026)
     Cotas: Ficha Técnica "Ralo Linear e Ralo Invisível" (A 72 com a aba, canal B 41 ou 50,5, total C 50 ou 52, saída D 40, L 508,8/708,8/908,8)
     e grelha (ABS 48 × 11,5; inox 43,5 × 6). des: 1 branca, 2 cinza, 3 cromada (grelhas ABS de fendas em onda), 4 inox lisa, 5 invisível (bandeja que
     recebe o piso). Origem = piso acabado, centro do canal. ⚠ o que a ficha não cota (caimento desenhado, passo das fendas, abas) é proporção do desenho. */
  function geoRaloLinear(P, q) {
    var L = P.L, W = P.W, H = P.H, Hs = P.Hs, des = Math.round(num(P.des, 1)), partes = [], k, i;
    var corCorpo = des === 1 || des === 5 ? BRANCO : (des === 2 ? "PVC cinza tigre" : "Cinza claro"), canal = des === 5 ? 0.0505 : 0.041, xs = P.sp > 0.5 ? L / 2 - 0.05 : 0;
    function peca(id, nome, mat) { var c = parte(id, nome, mat); partes.push(c); return c.m; }
    function sec(x, y0, y1, w) { return trocar(anelRR(x, 0, (y0 + y1) / 2, w / 2, (y1 - y0) / 2, 0.003, 1), "x"); }
    var corpo = peca("corpo", "Canal com caimento", corCorpo), aba = peca("aba", "Aba do canal", corCorpo);
    var y0 = -H + 0.01 * Math.max(Math.abs(-L / 2 - xs), Math.abs(L / 2 - xs));   /* caimento de 1 % até a saída (a ficha) */
    loft(corpo, [sec(-L / 2 + 0.006, y0, -0.0084, canal), sec(xs, -H, -0.0084, canal), sec(L / 2 - 0.006, y0, -0.0084, canal)]);
    /* a aba fica 8,4 mm abaixo do piso (o revestimento a cobre) e a borda do canal sobe dela até o piso (desenho da ficha) */
    var ya = -0.0084, rw = des === 5 ? 0.0545 : 0.052, bw = (W - rw) / 2;
    [-1, 1].forEach(function (s) {
      caixaR(aba, { x0: -L / 2, x1: L / 2, y0: ya - 0.0022, y1: ya, z0: s > 0 ? rw / 2 - 0.0015 : -W / 2, z1: s > 0 ? W / 2 : -rw / 2 + 0.0015, r: 0, rad: 0.001 }, q);
      caixaR(aba, { x0: s > 0 ? L / 2 - 0.008 : -L / 2, x1: s > 0 ? L / 2 : -L / 2 + 0.008, y0: ya - 0.0023, y1: ya + 0.0001, z0: -W / 2 + 0.001, z1: W / 2 - 0.001, r: 0, rad: 0.001 }, q);
      caixaR(aba, { x0: -L / 2 + 0.006, x1: L / 2 - 0.006, y0: ya - 0.001, y1: -0.0002, z0: s * rw / 2 - (s > 0 ? 0.002 : 0), z1: s * rw / 2 + (s > 0 ? 0 : 0.002), r: 0, rad: 0.0005 }, q);
      caixaR(aba, { x0: s * (L / 2 - 0.006) - (s > 0 ? 0.002 : 0), x1: s * (L / 2 - 0.006) + (s > 0 ? 0 : 0.002), y0: ya - 0.001, y1: -0.0002, z0: -rw / 2, z1: rw / 2, r: 0, rad: 0.0005 }, q);
    });
    var sai = peca("saida", "Saída DN 40 (bolsa)", corCorpo);
    torno(sai, [[0.0185, 0, 1], [0.022, 0, 1], [0.022, Hs, 1], [0.0185, Hs, 1], [0.0185, 0.002]], q.N, { c: [xs, -H - Hs, 0] });
    torno(sai, [[0.028, 0, 1], [0.028, 0.004, 1], [0.019, 0.006]], q.N, { c: [xs, -H - 0.003, 0] });
    if (des === 5) {
      var band = peca("grelha", "Bandeja que recebe o piso", BRANCO), lg = L - 0.016, wg = canal;
      caixaR(band, { x0: -lg / 2, x1: lg / 2, y0: -0.012, y1: -0.0095, z0: -wg / 2, z1: wg / 2, r: 0.0005, rad: 0.001 }, q);
      [-1, 1].forEach(function (s) {
        caixaR(band, { x0: -lg / 2, x1: lg / 2, y0: -0.012, y1: 0, z0: s * wg / 2 - 0.0015, z1: s * wg / 2 + 0.0015, r: 0, rad: 0.0005 }, q);
        caixaR(band, { x0: s * lg / 2 - 0.0015, x1: s * lg / 2 + 0.0015, y0: -0.012, y1: 0, z0: -wg / 2, z1: wg / 2, r: 0, rad: 0.0005 }, q);
      });
    } else if (des === 4) {
      var inox = peca("grelha", "Grelha lisa de inox", "Inox");
      caixaR(inox, { x0: -L / 2 + 0.008, x1: L / 2 - 0.008, y0: -0.006, y1: 0, z0: -0.02175, z1: 0.02175, r: 0.001, rad: 0.0015 }, q);
    } else {
      var gr = peca("grelha", "Grelha de fendas em onda", des === 1 ? BRANCO : (des === 2 ? "PVC cinza tigre" : "Metal cromado"));
      caixaR(gr, { x0: -L / 2 + 0.008, x1: L / 2 - 0.008, y0: -0.0115, y1: -0.0006, z0: -0.024, z1: 0.024, r: 0.0008, rad: 0.002 }, q);   /* grelha ABS 48 x 11,5 da ficha */
      var fe = peca("fendas", "Fendas da grelha", des === 1 ? "Cinza escuro" : PRETO), n = Math.max(8, Math.round((L - 0.04) / 0.016)), passo = (L - 0.04) / n;   /* passo de desenho: cabe no teto de triângulos no 90 cm */
      for (k = 0; k < n; k++) {
        var x = -L / 2 + 0.02 + passo * (k + 0.5), onda = [];
        for (i = 0; i <= 3; i++) onda.push([x + (i % 2 ? 0.0028 : -0.0028), -0.0012, -0.018 + 0.012 * i]);
        tubo(fe, onda, 0.0012, 4, { rc: 0, arco: 1 });   /* um tubo por fenda (o mesmo S com um terço dos triângulos) */
      }
    }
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
  /* ------------------------------------------------------------ RALOS, GRELHAS E ACESSÓRIOS TIGRE PELO CATÁLOGO (28/12/2026)
     Cotas: "Catálogo técnico esgoto com cotas" 2016 (desenho cotado); cada tipo diz a página. A FORMA vem de js/hidralofoto.js, no padrão das caixas: fenda é furo
     de verdade, com as travessas embaixo, e os corpos seguem o corte em escala da ficha. Aqui ficam só as cotas do tipo e as posições das bocas (o conector manda).
     Parte "@" segue o parâmetro Material da peça (branca, cromada, inox…); o resto usa nomes que a biblioteca do render ao vivo reconhece. Origem = piso acabado. */
  /* ⚠ nome próprio: um segundo "var PLAST" neste arquivo sobrescrevia o "Plástico" do topo e a caixa de descarga embutida de projeto salvo saía preta */
  var PLAST_PT = "Plástico preto";
  function RF() { if (global.HidRaloFoto) return global.HidRaloFoto; if (typeof require === "function") { try { return require("./hidralofoto.js"); } catch (e) {} } return null; }
  function nivelTG(q) { return q && q.N <= 12 ? 2 : q && q.N <= 20 ? 1 : 0; }   /* NIVEIS: N 32 / 20 / 12 */
  function mmTG(P, ks) { var o = {}; Object.keys(ks).forEach(function (k) { o[k] = num(P[ks[k]], 0) * 1000; }); return o; }
  function matGrelha(g) { return g === 3 ? "Inox" : "Polietileno branco Tigre"; }   /* a grelha branca é de polietileno e o corpo, de PVC (ficha de caixas e ralos 2019, p. 1 e 2) */
  /* grelha posta numa boca: lado e C/e em mm; des 1 ecológica, 3 inox */
  function grelhaEm(pt, lado, ct, esp, red, des, mat, nv, giro, kf, kt, quina) { var r = RF().grelha({ lado: lado, ct: ct, esp: esp, red: red, des: des, y: 0, nivel: nv, giro: giro, kf: kf, kt: kt, quina: quina }); parteFoto(pt, "grelha", "Grelha", mat, r.placa); parteFoto(pt, "logo", "Marca em relevo", mat, r.logo); }
  function geoGrelhaTG(P, q) {
    var pt = [], des = Math.round(num(P.des, 1)), o = mmTG(P, { lado: "lado", ct: "ct", esp: "esp", enc: "enc" }), r; o.red = P.red > 0.5; o.des = des; o.nivel = nivelTG(q);
    r = RF().grelha(o); parteFoto(pt, "grelha", des === 0 ? "Tampa cega" : "Grelha", "@", r.placa); parteFoto(pt, "logo", "Marca em relevo", "@", r.logo); return pt;
  }
  /* porta-grelha: tipo 1 redondo, 2 quadrado com boca redonda, 3 quadrado com encaixe quadrado; a = aba, b = boca/encaixe, c = altura, e = espessura da aba */
  function geoPortaGrelhaTG(P, q) {
    var pt = [], o = mmTG(P, { aba: "aba", boca: "boca", ct: "ct", esp: "esp" }); o.tipo = Math.round(num(P.tipo, 1)); o.nivel = nivelTG(q);
    parteFoto(pt, "porta-grelha", "Porta-grelha", "@", RF().portaGrelha(o)); return pt;
  }
  /* ralos: forma 1 cônico, 2 cilíndrico (só corpo), 3 quadrado com saída lateral, 4 saída articulada; g = grelha (0 sem, 1 branca, 3 inox).
     A grelha de 100 redonda é a do catálogo (96,9 x 9 x 4), que entra na boca de 97,5; a do ralo quadrado preenche o encaixe (proporção da foto) */
  var BOCAL_CONICO = 0.26, RASGO_MONTADO = [1.15, 1.3];   /* proporções da foto dos ralos montados: comprimento do bocal ÷ diâmetro da aba; lábio do rasgo da grelha [largura, fundo] em mm */
  function geoRaloTG(P, q) {
    var pt = [], f = Math.round(num(P.forma, 1)), g = Math.round(num(P.g, 0)), nv = nivelTG(q), o = mmTG(P, { alt: "alt", boca: "boca", ext: "ext", colar: "colar", bolsa: "bolsa", d: "d", borda: "borda", saliencia: "saliencia", corpo: "corpo" }), r, dg = g === 3 ? 3 : 1; o.nivel = nv;
    if (f === 1 || f === 2) {
      if (f === 1) { o.bocal = o.ext * BOCAL_CONICO; o.posta = g > 0; }
      r = f === 1 ? RF().raloConico(o) : RF().raloCilindrico(o);
      parteFoto(pt, "corpo", "Corpo do ralo", "@", r.corpo); parteFoto(pt, "sino", "Sino do sifão", "@", r.sino);
      if (r.bocal) { parteFoto(pt, "bocal", "Bocal de saída", "@", r.bocal); pt[pt.length - 1].acessorio = true; }   /* fora da conta da altura: a cota A da ficha é a do corpo */
      if (g) grelhaEm(pt, o.boca - 0.6, 9, 4, true, dg, matGrelha(g), nv, 0, 0, 0, f === 1 ? RASGO_MONTADO : null);
    } else if (f === 3) {
      o.ys = -o.alt + o.d / 2 + 4; r = RF().raloQuadrado(o);   /* o mesmo eixo do conector da família */
      parteFoto(pt, "corpo", "Corpo do ralo", "@", r.corpo); parteFoto(pt, "saida", "Saída lateral", "@", r.saida);
      if (g) grelhaEm(pt, o.boca - 0.4, 8.5, 3.5, false, dg, matGrelha(g), nv, 1, 0.93, 0.5);   /* na foto as fendas ocupam menos da chapa e as travessas são mais finas que na grelha avulsa */
    } else {
      var m = null; if (g) { m = RF().portaGrelha({ tipo: 1, aba: 107, boca: 97.5, ct: 21.5, esp: 6.5, posta: true, nivel: nv }); }   /* o conjunto do corte leva o porta-grelha redondo de 100 (p. 47) */
      o.x = -o.boca * 0.38; o.aba = 6.5; r = RF().raloArticulado(o);
      parteFoto(pt, "corpo", "Corpo do ralo", "@", r.corpo); parteFoto(pt, "curva", "Saída articulada", "@", r.curva); parteFoto(pt, "porta-grelha", "Porta-grelha", "@", m);
      if (g) grelhaEm(pt, 96.9, 9, 4, true, dg, matGrelha(g), nv, 0, 0, 0, RASGO_MONTADO);
    }
    return pt;
  }
  /* caixa sifonada Girafácil: a saída no −X e as cinco entradas DN 40 no corpo de cima (giratório), nas pontas que a família dá aos conectores */
  var GIRA_ANG = [-90, -45, 0, 45, 90];
  function geoGirafacilTG(P, q) {
    var pt = [], nv = nivelTG(q), g = Math.round(num(P.g, 0)), o = mmTG(P, { diam: "diam", alt: "alt", d1: "d1", d2: "d2" }), red = P.red > 0.5, r; o.nivel = nv;
    o.topo = g ? P.pesp * 1000 : 0;   /* com o porta-grelha, o corpo começa embaixo da aba dele */
    o.saida = { r: o.diam / 2 + 36, y: -o.alt + P.hs * 1000, eixo: [-1, 0, 0] };
    o.entradas = GIRA_ANG.map(function (gr) { var a = gr * Math.PI / 180; return { r: o.diam / 2 + 22, y: -o.alt + P.he * 1000, eixo: [Math.cos(a), 0, Math.sin(a)] }; });
    r = RF().girafacil(o);
    parteFoto(pt, "corpo", "Corpo da caixa", "@", r.corpo); parteFoto(pt, "saida", "Bolsa de saída", "@", r.saida); parteFoto(pt, "entradas", "Entradas DN 40", "@", r.entradas); parteFoto(pt, "sifao", "Sifão removível (interno)", "Polipropileno branco", r.sifao);
    if (g) {
      parteFoto(pt, "porta-grelha", "Porta-grelha", "@", RF().portaGrelha({ tipo: red ? 1 : 3, aba: P.paba * 1000, boca: P.pboca * 1000, ct: P.pct * 1000, esp: P.pesp * 1000, nivel: nv }));
      grelhaEm(pt, P.lado * 1000, P.ct * 1000, P.esp * 1000, red, g === 3 ? 3 : 1, matGrelha(g), nv);
    }
    return pt;
  }
  /* antiespuma: o disco que vai dentro da caixa, com o bico que desce */
  function geoAntiespumaTG(P, q) {
    var pt = [], o = mmTG(P, { diam: "diam", larg: "larg", alt: "alt" }), r; o.nivel = nivelTG(q); r = RF().antiespuma(o);
    parteFoto(pt, "aro", "Aro", "@", r.aro); parteFoto(pt, "placa", "Placa com grelha", "Polipropileno cinza claro", r.placa); parteFoto(pt, "bico", "Bico sifonado", "@", r.bico); return pt;
  }
  /* anti-infiltração: aba larga embutida na impermeabilização, bolsa para cima (o prolongamento entra) e ponta para baixo */
  function geoAntiInfiltracaoTG(P, q) {
    var pt = [], o = mmTG(P, { aba: "aba", bolsa: "bolsa", ext: "ext", ct: "ct", acima: "acima" }), r; o.nivel = nivelTG(q); r = RF().antiInfiltracao(o);
    parteFoto(pt, "corpo", "Aba com bolsa e ponta", "@", r.corpo); parteFoto(pt, "cruz", "Travas internas", PLAST_PT, r.cruz); return pt;
  }
  /* luva simples com fixadores: tubo com o batente interno e quatro olhais na base para prender na laje/fôrma. h2 é medido do plano das orelhas até o batente (desenho cotado) */
  function geoLuvaFixTG(P, q) {
    var pt = [], o = mmTG(P, { diam: "diam", alt: "alt", h2: "h2" }), r; o.nivel = nivelTG(q); r = RF().luvaFixadores(o);
    parteFoto(pt, "corpo", "Luva", "@", r.corpo); parteFoto(pt, "orelhas", "Fixadores", "@", r.orelhas); return pt;
  }
  function geoProlongamentoTG(P, q) { var pt = [], o = mmTG(P, { ext: "ext", parede: "parede", alt: "alt" }); o.nivel = nivelTG(q); parteFoto(pt, "corpo", "Prolongamento", "@", RF().prolongamento(o).corpo); return pt; }
  /* adaptador do ralo linear para caixa sifonada: tampa que encaixa na caixa, com a bolsa DN 40 em cima */
  function geoAdaptadorLinearTG(P, q) { var pt = [], o = mmTG(P, { diam: "diam", d1: "d1", alt: "alt", h1: "h1" }); o.nivel = nivelTG(q); parteFoto(pt, "corpo", "Adaptador", "@", RF().adaptadorLinear(o).corpo); return pt; }
  /* alavanca do registro do adaptador de caixa d'água (desenho cotado do catálogo de água fria): pá chata afinando até a ponta, com o dente embaixo, e o cubo.
     xa..xb = vão em x, y = base, e = espessura, wa/wb = meia largura no cubo e na ponta, xv/rh = eixo e raio do cubo. Peça gerada porque a cor laranja só
     vale em malha (o material é "PVC", que o NativRender conhece; a cor vem do sólido) */
  function geoAlavancaRegistro(P, q) {
    var pl = parte("alavanca", "Alavanca e cubo", "@"), e = P.e, n = Math.max(8, Math.round(q.N / 8) * 4);   /* 16, 12 e 8: múltiplo de 4, o topo cai exato em y + e */
    function secao(x, cy, hy, hz) {
      var pts = [], j, t, c, s;
      for (j = 0; j < n; j++) { t = TAU * j / n; c = Math.cos(t); s = Math.sin(t); pts.push([x, cy + hy * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 0.5), hz * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 0.5)]); }
      return Q(pts, true);
    }
    var cy = P.y + e / 2;
    loft(pl.m, [secao(P.xa, cy, e / 2, P.wa), secao(P.xm, cy, e / 2, P.wa), secao(P.xb - e * 1.2, cy, e / 2, P.wb), secao(P.xb - e, P.y, e, P.wb), secao(P.xb, P.y, e, P.wb * 0.6)]);
    torno(pl.m, [[P.rh, P.y - e, 1], [P.rh, P.y + e * 0.8, 1], [P.rh * 0.8, P.y + e]], n + 4, { c: [P.xv, 0, 0] });
    return [pl];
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
  var REG_MAT = { vedacaoVermelha: "Vermelho", corpoBranco: BRANCO, cromadoAcetinado: "Metal cromado acetinado", fenda: ESCURO, latao: LATAO, latao_fundido: LATAO, volantePreto: "Preto", corpo: PVC, cromado: "Metal cromado", volante: "Vermelho", volanteAmarelo: "Amarelo", adaptador: MARROM, corpoRegistro: "PVC marrom polido", alavanca: "Alavanca laranja" };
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
      var pt = parte(q.papel + (i ? "-" + i : ""), q.papel, REG_MAT[q.acab || q.papel] || PVC, false);
      pt.m.v = q.malha.pos.slice(); pt.m.f = q.malha.idx.slice(); if (q.acab && PF()) pt.foto = true;   /* peça feita da foto: leva a sombra de contato (sombraDeContato) */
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
     348, E = 50) com a grelha de ondas. As bocas ficam a P.yb do topo do corpo.
     ⚠ SEM a palavra da marca na tampa (27/12/2026): nem a foto da gordura (ficha, p.1 e p.4) nem a da inspeção mostram texto ali; a malha o trazia, e de cabeça para baixo.
     ⚠ A letra C da ficha (55 mm, p.3) vai da base da aba ao eixo das bocas DN 50: 31 + 55 = 86 mm do alto da tampa (na foto, 87). A ficha NÃO cota o eixo da DN 100:
     ele segue o conector da família (100 mm); pela escala do desenho seriam ~109 e pela foto ~122. Mudar isso move o conector, e o traçado depende dele. */
  var CINZA_TIGRE = "PVC cinza Tigre", TAMPA_TIGRE = "Tampa preta Tigre", SOMBRA = "Sombra da peça";   /* SOMBRA: o fundo do sulco e da boca, que na foto é escuro e sem brilho */
  /* ⚠ A FORMA DA FOTO (27/12/2026, pedido do Rogério: "você pode replicar o que está lá, não está igual"): a tampa embutida na moldura, a aba com nervuras,
     os sulcos dentro do círculo, o corpo com rebaixos (gordura) ou em cruz (inspeção) e as bocas vazadas vêm de js/hidcaixafoto.js. Aqui ficam só as cotas do
     tipo e a posição das bocas (o conector manda). As duas caixas, a rede (js/hidcigeo.js) e a folha usam a mesma malha. */
  function CF() { if (global.HidCaixaFoto) return global.HidCaixaFoto; if (typeof require === "function") { try { return require("./hidcaixafoto.js"); } catch (e) {} } return null; }
  function PF() { if (global.HidPecaFoto) return global.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (e) {} } return null; }
  function parteFoto(pt, id, nome, mat, bruta, vinco) {
    if (!bruta || !bruta.f.length) return;
    var p = parte(id, nome, mat), k = PF().vincar(bruta, vinco || 34); p.m.v = k.pos; p.m.f = k.idx; p.foto = true; p.luz = k.luz; pt.push(p);
  }
  function tampaTigre(partes, Ft, Gt, Fpt, D, nervuras, nivel, girada) {
    var t = CF().tampa({ lado: Ft * 1000, aba: Fpt * 1000, esp: Gt * 1000, Rcol: D * 500 - 4.9, nervuras: nervuras, nivel: nivel, girada: girada, sulco: nervuras < 8 ? 1.5 : 1 });   /* na foto da gordura (6 nervuras por lado) o sulco é mais largo que na da inspeção */
    parteFoto(partes, "porta-tampa", "Porta-tampa", CINZA_TIGRE, t.porta); parteFoto(partes, "tampa", "Tampa reforçada", TAMPA_TIGRE, t.tampa); parteFoto(partes, "sulcos", "Sulcos da tampa", SOMBRA, t.sulcos);
  }
  /* a boca no conector da família; sem conector (as laterais, ou a peça antiga), na ponta que a cota da ficha dá */
  function bocaFoto(b, papel, dnPad, padrao) {
    var h = b ? Math.sqrt(b.dir[0] * b.dir[0] + b.dir[2] * b.dir[2]) : 0;
    if (!b || h < 0.5) return { papel: papel, dn: dnPad, ponta: esc(padrao, 1000), eixo: nrm([padrao[0], 0, padrao[2]]) };
    return { papel: papel, dn: b.dn > 0 ? b.dn : dnPad, ponta: [b.x * 1000, b.y * 1000, b.z * 1000], eixo: [b.dir[0] / h, 0, b.dir[2] / h] };
  }
  /* PROLONGADOR TIGRE (15/12/2026, pedido do Rogério: "tem que ter prolongador"): a tampa e o porta-tampa ficam no piso; o resto da caixa
     (corpo, bocais, anéis, sifão, cesto) desce Pl e, entre o porta-tampa e o corpo, entra o tubo do prolongador DN 300 (Ø externo 307 mm,
     o mesmo das caixas Amanco p.10) com a bolsa de encaixe embaixo. */
  function comProlongador(pt, Pl, Gt, q, o) {
    if (!(Pl > 0.001)) return pt;
    o = o || {};
    var fica = o.fica || { tampa: 1, "porta-tampa": 1, sulcos: 1, logo: 1 };
    pt.forEach(function (p) { if (fica[p.id] || !p.m || !p.m.v) return; for (var i = 1; i < p.m.v.length; i += 3) p.m.v[i] -= Pl; });
    var pr = parte("prolongador", o.raio ? "Prolongador" : "Prolongador DN 300", o.cor || CINZA_TIGRE), Rp = o.raio || 0.307 / 2, y0 = -Gt - Pl - 0.03, y1 = -Gt + (o.raio ? -0.004 : 0.005);
    torno(pr.m, [[Rp * 0.96, y0], [Rp * 1.03, y0], [Rp * 1.03, y0 + 0.05], [Rp, y0 + 0.06], [Rp, y1], [Rp * 0.96, y1]], q.N, { c: [0, 0, 0], fechado: true });
    pt.push(pr);
    return pt;
  }
  /* o bocal Tigre no CONECTOR: o ponto do conector é a ponta da bolsa (ficha p.1); o tubo nasce a 0,9 do raio do corpo e vai até lá (nunca menor que 30 mm).
     Sem conector na lista (chamada antiga) devolve false e o chamador desenha na cota de antes. */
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
      /* ⚠ CAIXA DE GORDURA TIGRE DN 100 (fotos e ficha: C 55, D 295, E 392, H 449, DN1 50 ×2, DN2 75, DN3 100). Por dentro (o Rogério: "tem que ter tudo, a
         sifonada tem o sifão dentro"): o SIFÃO da saída (a gordura fica em cima, a água sai por baixo) e o CESTO DE LIMPEZA pendurado sob a tampa. */
      var Rt = P.D / 2, yT = -P.Gt, BS = bocasDe(P), bSa = bocaDoPapel(BS, "saida"), bEn = bocaDoPapel(BS, "entrada"), yb = bSa ? bSa.y : yT - (P.yb > 0 ? P.yb : 0.05), Lt = Math.max(0.03, (P.Cx - P.D) / 2), nvG = NIVEIS.indexOf(q), pt = [];
      var g = CF().gordura({ D: P.D * 1000, topo: yT * 1000, base: (yT - P.H) * 1000, nivel: nvG, bocas: [
        bocaFoto(bSa, "saida", P.Dn, [Rt + Lt, yb, 0]), bocaFoto(bEn, "entrada", 75, [-Rt - Lt, yb, 0]),   /* DN3 100 e DN2 75 */
        bocaFoto(null, "lateral", 50, [0, yT - 0.035, Rt + Lt]), bocaFoto(null, "lateral", 50, [0, yT - 0.035, -Rt - Lt])] });   /* DN1 50, uma de cada lado */
      parteFoto(pt, "corpo", "Corpo", CINZA_TIGRE, g.corpo); parteFoto(pt, "bocais", "Bocais", CINZA_TIGRE, g.bocais); parteFoto(pt, "aneis", "Anéis de borracha", SOMBRA, g.aneis); parteFoto(pt, "furos", "Fundo das bocas", SOMBRA, g.furos);
      parteFoto(pt, "sifao", "Sifão da saída (interno)", CINZA_TIGRE, g.sifao); parteFoto(pt, "cesto", "Cesto de limpeza (interno)", ESCURO, g.cesto);
      tampaTigre(pt, P.Ft, P.Gt, P.Fpt > 0 ? P.Fpt : P.Ft * 1.11, P.D, 6, nvG);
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
      /* ⚠ CAIXA DE INSPEÇÃO TIGRE DN 100 (fotos e ficha: A 388 porta-tampa, C 458 nos bocais, D 300 corpo, H 249, 4 × DN 100): o corpo em cruz com a parede
         côncava entre as bocas e, por dentro, a CALHA (meia-cana) no fundo, de boca a boca, como no corte da ficha. */
      var Ri = P.D / 2, yTi = -P.Gt, BSi = bocasDe(P), bSi = bocaDoPapel(BSi, "saida"), bEi = bocaDoPapel(BSi, "entrada"), ybi = bSi ? bSi.y : yTi - (P.yb > 0 ? P.yb : P.H * 0.5), Lx = Math.max(0.03, (P.Cx - P.D) / 2), Lz = Math.max(0.03, (P.Cz - P.D) / 2), nvI = NIVEIS.indexOf(q), pi = [];
      var Fa = P.Fpt > 0 ? P.Fpt : P.Ft * 1.11;
      var ci = CF().inspecao({ D: P.D * 1000, topo: yTi * 1000, base: (yTi - P.H) * 1000, abaMeia: Fa * 500, nivel: nvI, bocas: [
        bocaFoto(bSi, "saida", P.Dn, [Ri + Lx, ybi, 0]), bocaFoto(bEi, "entrada", P.Dn, [-Ri - Lx, ybi, 0]), bocaFoto(null, "lateral", P.Dn, [0, ybi, Ri + Lz]), bocaFoto(null, "lateral", P.Dn, [0, ybi, -Ri - Lz])] });
      parteFoto(pi, "corpo", "Corpo", CINZA_TIGRE, ci.corpo); parteFoto(pi, "bocais", "Bocais", CINZA_TIGRE, ci.bocais); parteFoto(pi, "aneis", "Anéis de borracha", SOMBRA, ci.aneis); parteFoto(pi, "furos", "Fundo das bocas", SOMBRA, ci.furos);
      if (P.Pr > 0) { var ppr = parte("prolongador", "Prolongador DN 300", CINZA_TIGRE), yBi = yTi - P.H; torno(ppr.m, [[0.1535 * 0.98, yBi - P.Pr], [0.1535, yBi - P.Pr + 0.008], [0.1535, yBi + 0.01], [Ri * 0.88, yBi + 0.01]], q.N, { c: [0, 0, 0] }); pi.push(ppr); }   /* prolongador DN 300 por baixo (peça antiga) */
      tampaTigre(pi, P.Ft, P.Gt, Fa, P.D, 8, nvI, true);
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
  /* a cota da ENTRADA (28/12/2026, o Rogério: "o nível da caixa d'água está ficando muito baixo"): o manual técnico da caixa Fortlev desenha a entrada encostada na tampa, com a boia
     15 cm abaixo dela. O furo a 86 % do corpo roubava 5 cm de água na caixa de 1000 L. Agora: a borda do corpo menos o que a flange precisa, nunca menos de 5 cm. */
  function cotaEntrada(corpo, dn) { return Math.max(corpo * 0.86, corpo - Math.max(0.05, cotaFuro(dn))); }   // hid:ok m; 0,86 = a proporção antiga, que fica nas caixas em que ela já é mais alta
  /* no TANQUE a parede reta acaba a 78 % da altura e a entrada é furada na ALÇA, no alto da cúpula: 86 % da altura total, medido na figura 7 do Manual Técnico Tanque Fortlev (pág. 7) */
  function cotaEntradaTanque(altura, dn) { return Math.max(altura * 0.93 * 0.86, Math.min(altura * 0.857, altura - cotaFuro(dn))); }   // hid:ok proporção da figura; 0,93 × 0,86 = a altura antiga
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

  /* a marca colada na parede CURVA (o decal plano ficava com as pontas no ar: 3 cm na caixa de 1000 L). raio(y) = o raio da parede na cota y; o texto olha para +Z */
  function decalCurvo(id, texto, cor, raio, y, L, H) {
    var m = Malha(), uv = [], n = 10, i, k, r = raio(y), y0 = y - H / 2, y1 = y + H / 2, ra = raio(y0), rb = raio(y1);
    [0.0004, 0.0008].forEach(function (d) {
      for (i = 0; i <= n; i++) for (k = 0; k < 2; k++) { var t = (i / n - 0.5) * L / r, rr = (k ? rb : ra) + d; m.v.push(Math.sin(t) * rr, k ? y1 : y0, Math.cos(t) * rr); if (d > 0.0005) uv.push(i / n, k); else uv.push(0.002, 0.002); }   /* atrás = canto transparente da textura */
    });
    function q4(a, b, c, d) { m.f.push(a, b, c, a, c, d); }
    var o = 2 * (n + 1);
    for (i = 0; i < n; i++) { var a = 2 * i; q4(o + a, o + a + 2, o + a + 3, o + a + 1); q4(a, a + 1, a + 3, a + 2); q4(a, a + 2, o + a + 2, o + a); q4(a + 1, o + a + 1, o + a + 3, a + 3); }
    q4(0, o, o + 1, 1); q4(2 * n, 2 * n + 1, o + 2 * n + 1, o + 2 * n);
    m.uv = uv;
    return { id: id, nome: "Gravação " + texto, material: "gravação " + texto, acessorio: true, marca: { texto: texto, cor: cor, aspecto: L / H }, m: m };
  }
  /* ---------- TANQUE e CISTERNA de polietileno (27/12/2026) — a forma das fotos do Mini Catálogo Fortlev Rev. Out-25 (p. 6 e 22; img/hid-fotos/fortlev-tanque.jpg
     e fortlev-cisterna.jpg). ⚠ O corpo é LISO, com só DUAS cintas salientes: antes saía um cilindro com cinco gomos, e o corte da folha virava uma sanfona.
     Cotas da ficha: Ø total, altura total e Ø 600 da tampa. O resto é PROPORÇÃO lida na foto (fração da altura e do raio), com um acerto: o ombro começa a 78 % da
     altura (na foto do de 5000 L, 73 %) porque o volume nominal pede (310 L em Ø 1,00 = 41 cm de lâmina, 79 % da altura) e a entrada da família fica nessa cota.
     A tampa fica no centro nos tanques pequenos (foto do de 500 L) e entre duas alças nos grandes. Devolve o perfil da parede (o furo do adaptador assenta nele). */
  function tanqueFortlev(partes, co, P, q, R, H, N) {
    var perto = q.N > 20, medio = q.N > 14, Rt = P.Dt > 0 ? P.Dt / 2 : R * 0.33, meio = Rt > R * 0.45, d = R * 0.42, ct = meio ? [0, 0, 0] : [d, 0, -d], i, k;
    function cupula(r) { return H * (0.985 - 0.133 * r * r / (0.88 * 0.88 * R * R)); }
    function cinta(y) { return perto ? [[0.985, y, 1], [0.998, y + 0.003], [1, y + 0.008], [1, y + 0.05], [0.996, y + 0.058], [0.985, y + 0.066]] : [[0.985, y], [1, y + 0.006], [1, y + 0.05], [0.985, y + 0.066]]; }
    var pf = (perto ? [[0.9, 0], [0.945, 0.008], [0.97, 0.026], [0.982, 0.05], [0.985, 0.075]] : [[0.93, 0], [0.985, 0.06]]).concat(cinta(0.195), cinta(0.665),
      perto ? [[0.984, 0.775], [0.975, 0.802], [0.955, 0.822], [0.925, 0.839], [0.88, 0.852]] : [[0.975, 0.802], [0.88, 0.852]]).map(function (a) { return [a[0] * R, a[1] * H, a[2]]; });
    var corpo = pf.slice(), nc = perto ? 5 : 2, r1 = meio ? Rt * 0.97 : 0;
    for (i = 1; i <= nc; i++) { var r = 0.88 * R + (r1 - 0.88 * R) * i / nc; corpo.push([r, cupula(r)]); }
    if (meio) corpo[corpo.length - 1][2] = 1, corpo.push([r1, H * 0.972]);
    torno(co.m, corpo, N + (perto ? 12 : 0), { c: [0, 0, 0] });
    if (!meio) torno(co.m, [[Rt * 0.97, H * 0.87], [Rt * 0.97, H * 0.972]], N, { c: ct });   /* o gargalo da tampa de inspeção, fora do centro */
    /* as quatro ALÇAS de içamento: a viga que sai da cúpula até a borda, com a orelha na ponta */
    var al = parte("alcas", "Alças de içamento", POLI), r0 = meio ? Rt + R * 0.03 : R * 0.5;
    for (k = 0; k < 4; k++) {
      var c = Math.cos(TAU * k / 4), s = Math.sin(TAU * k / 4);
      var an = function (y, a, b, w) { return [[a, -w], [b, -w], [b, w], [a, w]].map(function (p) { return [p[0] * c - p[1] * s, y * H, p[0] * s + p[1] * c]; }); };
      loft(al.m, [an(0.82, r0, R * 0.935, R * 0.12), Q(an(0.928, r0, R * 0.928, R * 0.115), true), an(0.945, r0, R * 0.922, R * 0.092)]);
      loft(al.m, [an(0.9, R * 0.7, R * 0.926, R * 0.114), Q(an(0.945, R * 0.7, R * 0.925, R * 0.112), true), an(0.962, R * 0.755, R * 0.92, R * 0.085), Q(an(0.978, R * 0.8, R * 0.915, R * 0.042), true), an(1, R * 0.815, R * 0.905, R * 0.028)]);
    }
    /* as nervuras em arco da cúpula (só onde a tampa não ocupa o centro) */
    if (!meio && medio) [0, 1].forEach(function (e) {
      var cam = []; for (i = 0; i <= 8; i++) { var u = R * 0.68 * (i / 4 - 1), z = R * 0.56, y = cupula(Math.sqrt(u * u + z * z)) + 0.004; cam.push(e ? [-z, y, u] : [u, y, z]); }
      tubo(al.m, cam, R * 0.015, 6, { rc: 0 });
    });
    /* a tampa de inspeção: disco preto rosqueado, com o rebaixo e as pegas da foto */
    var tp = parte("tampa", "Tampa de inspeção", "Plástico preto"), y0 = H * 0.955, y1 = H * 0.985;
    torno(tp.m, [[Rt * 0.985, y0], [Rt, y0 + 0.002], [Rt, y1 - 0.004], [Rt * 0.985, y1, 1], [Rt * 0.86, y1 + (H - y1) * 0.25], [Rt * 0.8, y1 - 0.002], [0, y1 + (H - y1) * 0.3]], N, { c: ct });
    if (medio) [-1, 1].forEach(function (g) { caixaR(tp.m, { x0: ct[0] + g * Rt * 0.45 - Rt * 0.08, x1: ct[0] + g * Rt * 0.45 + Rt * 0.08, y0: y1 - 0.004, y1: H, z0: ct[2] - Rt * 0.42, z1: ct[2] + Rt * 0.42, r: 0.003, rad: 0.004 }, { k: 2, kv: 1 }); });
    partes.push(al, tp);
    return corpo.slice(0, pf.length);
  }

  /* ---------- MARCA FORTLEV em letra de verdade (28/12/2026) — o contorno vetorial do logotipo no próprio Mini Catálogo Fortlev Rev. Out-25 (rodapé), em milésimos da largura.
     ⚠ É MALHA, não textura: com a letra genérica na placa a marca saía em Arial, sumia na folha vetorial e virava borrão de perto. A letra é fatiada em tiras verticais
     (par-ímpar resolve o miolo do O e do R) e cada tira assenta na parede curva. raio(y) = raio da parede; o texto olha para +Z */
  var LOGO_FORTLEV = [[[0, 5], [0, 165], [107, 165], [107, 123], [58, 123], [58, 104], [101, 104], [101, 63], [57, 63], [57, 5]],
    [[201, 55], [211, 57], [219, 63], [224, 69], [227, 84], [223, 100], [219, 106], [211, 112], [201, 114], [190, 112], [182, 106], [178, 100], [175, 84], [178, 69], [182, 63], [190, 57]],
    [[286, 84], [283, 62], [274, 42], [261, 25], [243, 11], [223, 3], [201, 0], [179, 3], [158, 11], [133, 33], [122, 52], [116, 73], [116, 96], [122, 117], [133, 136], [149, 152], [158, 158], [179, 166], [201, 169], [223, 166], [243, 158], [261, 144], [274, 127], [283, 107]],
    [[302, 5], [302, 165], [372, 165], [395, 163], [416, 154], [432, 137], [438, 115], [434, 94], [423, 78], [407, 69], [447, 5], [383, 5], [356, 56], [356, 5]], [[356, 92], [372, 93], [382, 101], [383, 107], [382, 115], [372, 123], [356, 124]],
    [[479, 5], [536, 5], [536, 114], [569, 114], [569, 165], [447, 165], [447, 114], [479, 114]], [[556, 5], [599, 165], [642, 165], [607, 35], [674, 35], [666, 5]],
    [[683, 5], [726, 165], [842, 165], [834, 136], [761, 136], [752, 101], [818, 101], [811, 70], [744, 70], [734, 34], [807, 34], [799, 5]], [[868, 5], [850, 165], [889, 165], [903, 45], [959, 165], [1000, 165], [918, 5]]];
  function logoFortlev(partes, raio, y, L, q, giro, mapa) {   /* mapa(a, h, fundo) → ponto: a letra numa face que não é a parede redonda (a tampa do flutuador) */
    var p = parte("logo", "Marca Fortlev", BRANCO), m = p.m,   /* sem "acessório": assim ela não se junta à torneira de boia, que também é branca, e quem desenha pode separá-la (partes: ["logo"]) */
      xs = {}, s = L / 1000, longe = q.N <= 14, passo = q.N > 20 ? 40 : 100, i, k, x0, x1, tiras = [], lados = {};
    var lt = longe ? LOGO_FORTLEV.map(function (c) { return c.length > 14 ? c.filter(function (v, j) { return !(j % 3); }) : c; }) : LOGO_FORTLEV;
    lt.forEach(function (c) { c.forEach(function (v) { xs[v[0]] = 1; }); }); for (i = 0; i <= 1000; i += passo) xs[i] = 1;
    xs = Object.keys(xs).map(Number).sort(function (a, b) { return a - b; });
    function P3(x, h, fundo) { if (mapa) return mapa((x - 500) * s, (h - 84.5) * s, fundo); var yy = y + (h - 84.5) * s, r = raio(yy) + (fundo ? -0.001 : 0.0016), t = (x - 500) * s / r + (giro || 0); return [Math.sin(t) * r, yy, Math.cos(t) * r]; }
    for (i = 1; i < xs.length; i++) {
      x0 = xs[i - 1]; x1 = xs[i]; var cs = [];
      lt.forEach(function (c) { for (k = 0; k < c.length; k++) { var a = c[k], b = c[(k + 1) % c.length]; if (Math.min(a[0], b[0]) <= x0 && Math.max(a[0], b[0]) >= x1) { var g = (b[1] - a[1]) / (b[0] - a[0]); cs.push([a[1] + (x0 - a[0]) * g, a[1] + (x1 - a[0]) * g]); } } });
      cs.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
      for (k = 0; k + 1 < cs.length; k += 2) { var q4 = [x0, cs[k], x1, cs[k + 1]]; tiras.push(q4); [[x0, 0], [x1, 1]].forEach(function (e) { var ch = e[0] + "|" + q4[1][e[1]].toFixed(3) + "|" + q4[3][e[1]].toFixed(3); lados[ch] = (lados[ch] || 0) + 1; }); }
    }
    tiras.forEach(function (t) {   /* cada tira é uma placa de 2,6 mm com o fundo dentro da parede; o lado que encosta na tira vizinha não é desenhado: a letra é um sólido fechado só */
      var b0 = m.v.length / 3; [0, 1].forEach(function (z) { [P3(t[0], t[1][0], z), P3(t[2], t[1][1], z), P3(t[2], t[3][1], z), P3(t[0], t[3][0], z)].forEach(function (v) { m.v.push(v[0], v[1], v[2]); }); });
      m.f.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3, b0 + 4, b0 + 6, b0 + 5, b0 + 4, b0 + 7, b0 + 6);
      for (var j = 0; j < 4; j++) { var n = (j + 1) % 4, e = j === 1 ? 1 : 0; if ((j === 1 || j === 3) && lados[t[e * 2] + "|" + t[1][e].toFixed(3) + "|" + t[3][e].toFixed(3)] > 1) continue; m.f.push(b0 + j, b0 + 4 + j, b0 + 4 + n, b0 + j, b0 + 4 + n, b0 + n); }
    });
    partes.push(p); return p;
  }
  /* a malha de torno/loft (lista corrida, em metros) com o vinco e a sombra de contato das peças feitas da foto. Os anéis repetidos da aresta viva são soldados: quem decide a quina é o ângulo */
  function vincarParte(p, graus) {
    var m = p.m, v = [], f = [], ch = {}, de = [], i, k;
    for (i = 0; i < m.v.length; i += 3) { k = Math.round(m.v[i] * 1e5) + "," + Math.round(m.v[i + 1] * 1e5) + "," + Math.round(m.v[i + 2] * 1e5); if (ch[k] == null) { ch[k] = v.length; v.push([m.v[i] * 1000, m.v[i + 1] * 1000, m.v[i + 2] * 1000]); } de.push(ch[k]); }
    for (i = 0; i < m.f.length; i += 3) { var a = de[m.f[i]], b = de[m.f[i + 1]], c = de[m.f[i + 2]]; if (a !== b && b !== c && a !== c) f.push([a, b, c]); }
    k = PF().vincar({ v: v, f: f }, graus); p.m = { v: k.pos, f: k.idx }; p.foto = true;
  }
  /* ---------- CAIXA D'ÁGUA de polietileno Fortlev (28/12/2026, pedido 231: "está ficando feia demais, o que dá para fazer mais realista?") ----------
     COTAS da ficha (Mini Catálogo Rev. Out-25, p. 5): A altura com tampa, B sem tampa, C Ø com tampa, D Ø sem tampa, E Ø da base.
     FORMA: o desenho vetorial da mesma página (raios e nervuras, em fração de C/2), a foto dela e a da capa do manual técnico (alturas das três faixas), e a figura 8 do manual
     (a aba da tampa por fora da borda, com a trava).
     ⚠ D é o Ø da BORDA do corpo, que fica escondida debaixo da aba da tampa; a PAREDE é mais estreita (0,92 de C no desenho e nas duas fotos). Com a parede em D a caixa saía sem o
     beiral da tampa e com 8 a 11 % de água a mais. Medido nos 14 tamanhos (tools/test-hid-caixa-foto.js): até a borda cabem de 97 a 121 % do volume nominal; com a parede em D eram de 107 a 131 %.
     Devolve o perfil da parede de fora: os furos e a marca assentam nele. */
  var CXF = {
    parede: 0.92, y1: 0.25, y2: 0.785, r1a: 0.11, r1b: 0.29, r2a: 0.65, r2b: 0.85, h: 0.018, desce: 0.0395,   /* corpo: raio da parede, altura dos dois degraus (de B), raios antes e depois deles */
    aba: 0.052, abaTopo: 0.062, anel: 0.076,   /* tampa: a faixa a prumo da aba, a quina dela e o anel, acima da borda de baixo da aba (de C/2) */
    larg: 0.0365, miolo: 0.182, degrau: 0.175, nerv: 0.886, nervH: 0.3, pe: 0.947, calha: 0.3, saida: 7   /* nervura: meia largura; miolo plano; rebaixo do pano (da altura da tampa); fim do topo e altura ali; fim do corte; quanto o pano sobe para a nervura; saída do molde (graus) */
  };
  /* a TAMPA pelas superfícies de verdade, como a foto da capa do manual e o desenho da p. 5 mostram: o miolo e o topo das dez nervuras são planos e de quina viva; entre duas nervuras o pano é uma calha
     rasa, mais baixa; a ponta da nervura é cortada por um cone (a parte clara da foto) que morre no anel, e o encontro do cone com a calha é o arco que se abre no pé. Assim a quina sai igual na foto e no
     vetor da prancha, com menos triângulos que o torno com nervuras por cima, que ainda deixava a nervura arredondada. No setor, x anda do centro para fora no meio do pano e t é a distância desse meio. */
  function tampaFortlev(m, g, perto, medio) {
    var Rc = g.Rc, A = g.A, ya = g.ya, hd = A - ya, X = CXF, NS = perto ? 8 : 4, N = NS * 10, GA = Math.PI / 10, nc = perto ? 4 : medio ? 2 : 1, nr = perto ? 4 : medio ? 2 : 1, i, j, k, z;   /* 36° por setor: o torno tem NS lados em cada um, e a última fileira do cone cai nos vértices dele */
    function pt(x, y, w0) { m.v.push(x, y, w0); return m.v.length / 3 - 1; }
    function tri(a, b, c) { m.f.push(a, b, c); }
    function tira(p, q) { for (var n = 0; n + 1 < p.length; n++) { tri(p[n], p[n + 1], q[n + 1]); tri(p[n], q[n + 1], q[n]); } }
    var w = X.larg * Rc, cg = Math.cos(GA), sg = Math.sin(GA), hN = X.nervH * hd, rN = X.nerv * Rc, rP = X.pe * Rc, xM = X.miolo * Rc, tM = xM * sg / cg - w / cg;
    /* do fundo (escondido no corpo) até o anel: fundo, trava, aba, anel */
    var an = g.perfil.concat([[rP, ya]]).map(function (r) { var l = []; for (j = 0; j < N; j++) { var t = Math.PI / 2 + TAU * j / N; l.push(pt(r[0] * Math.cos(t), r[1], r[0] * Math.sin(t))); } return l; }), c0 = pt(0, g.perfil[0][1], 0), fora = an[an.length - 1];
    for (j = 0; j < N; j++) { k = (j + 1) % N; tri(c0, an[0][j], an[0][k]); for (i = 1; i < an.length; i++) { tri(an[i - 1][j], an[i][k], an[i - 1][k]); tri(an[i - 1][j], an[i][j], an[i][k]); } }
    function cone(r) { return ya + hN * (rP - r) / (rP - rN); }
    function pano(x, t) { var y0 = A - X.degrau * hd; return y0 - (y0 - ya) * (x - xM) / (rP - xM) + X.calha * (hd / (0.2136 * Rc)) * t * t / Rc; }
    function beira(s) { return [cg * s + sg * w, sg * s - cg * w]; }   /* a beira da nervura, à distância s do centro */
    function meia(fn, a0, b0) { for (var n = 0; n < 40; n++) { var c = (a0 + b0) / 2; if (fn(c) > 0) a0 = c; else b0 = c; } return (a0 + b0) / 2; }
    /* onde o cone encontra a calha: no pé da nervura (sP) e no arco, do pé ao meio do pano */
    var s0 = (xM - sg * w) / cg, s1 = Math.sqrt(rN * rN - w * w), sP = meia(function (s) { var p = beira(s); return cone(Math.sqrt(s * s + w * w)) - pano(p[0], p[1]); }, s1, Math.sqrt(rP * rP - w * w)), pP = beira(sP), fP = Math.atan2(pP[1], pP[0]), arco = [];
    for (j = 0; j <= nc; j++) (function (fi) { var r = j === 0 ? rP : j === nc ? Math.sqrt(sP * sP + w * w) : meia(function (r0) { return cone(r0) - pano(r0 * Math.cos(fi), r0 * Math.sin(fi)); }, rN, rP); arco.push([r * Math.cos(fi), r * Math.sin(fi), j === 0 ? ya : cone(r)]); })(fP * j / nc);
    var ro = nc > 1 ? Math.min(0.016 * Rc, tM * 0.8) : 0, tg = Math.tan(X.saida * Math.PI / 180), ch = perto ? 0.0032 * Rc : 0, col = [], setor = [];   /* de perto a quina tem um quebra-canto de 2,5 mm: é a linha clara da foto */
    for (j = -nc; j <= nc; j++) col.push({ v: (j < 0 ? -1 : 1) * arco[Math.abs(j)][1] / pP[1], x: arco[Math.abs(j)][0], y: arco[Math.abs(j)][2] });
    var n2 = col.length, s0r = s0 + ro / cg;
    function faz(k) {
      var be = Math.PI / 2 + GA * (2 * k + 1), cb = Math.cos(be), sb = Math.sin(be), S = { mi: [], ld: [[], []], fim: [] }, M2 = [], q1 = [], g0 = [], i, j;
      function P(x, t, y) { return pt(cb * x - sb * t, y, sb * x + cb * t); }
      /* a parede do miolo: em cima, no quebra-canto e embaixo (1ª fileira do pano) */
      col.forEach(function (c, z) {
        var t = c.v * tM, d = Math.max(0, Math.abs(t) - (tM - ro)), x = xM + (ro ? ro - Math.sqrt(Math.max(0, ro * ro - d * d)) : 0), nx = ro ? Math.sqrt(Math.max(0, ro * ro - d * d)) / ro : 1, nt = ro ? -(t < 0 ? -1 : 1) * d / ro : 0; if (z === 0 || z === n2 - 1) { nx = 0.7; nt = z ? -0.7 : 0.7; }
        var af = (A - ch - pano(x, t)) * tg, xb = x + nx * af, tb = t + nt * af;
        S.mi.push(P(x - nx * ch, t - nt * ch, A)); if (ch) q1.push(P(x, t, A - ch)); g0.push([xb, tb]);
      });
      /* as beiras das duas nervuras, em nr trechos, e o pano entre elas */
      var fila = [g0.map(function (p) { return P(p[0], p[1], pano(p[0], p[1])); })], qb = [[], []];
      for (i = 1; i <= nr; i++) {
        var l = [], sI = s0r + (sP - s0r) * i / nr, pI = beira(sI), yT = Math.min(A - (A - ya - hN) * (sI - s0r) / (s1 - s0r), cone(Math.sqrt(sI * sI + w * w))), hI = pano(pI[0], pI[1]), af = i < nr ? Math.max(0, yT - ch - hI) * tg : 0, pb = [pI[0] + sg * af, pI[1] - cg * af];
        for (j = 0; j < n2; j++) { var c = col[j]; if (i === nr) l.push(P(c.x, c.v * pP[1], c.y)); else { var t2 = c.v * pb[1], x2 = pb[0] + (c.x - pP[0]) * i / nr; l.push(P(x2, t2, pano(x2, t2))); } }
        if (i < nr) [1, -1].forEach(function (sn, L) { S.ld[L].push(P(pI[0] - sg * ch, sn * (pI[1] + cg * ch), yT)); if (ch) qb[L].push(P(pI[0], sn * pI[1], yT - ch)); });
        fila.push(l);
      }
      for (i = 1; i <= nr; i++) for (j = 0; j + 1 < n2; j++) { tri(fila[i - 1][j], fila[i - 1][j + 1], fila[i][j + 1]); tri(fila[i - 1][j], fila[i][j + 1], fila[i][j]); }
      /* o fim do topo da nervura (onde o cone começa) e o pé */
      [1, -1].forEach(function (sn, L) {
        var p1 = beira(s1), pe = L ? 0 : n2 - 1; S.ld[L].push(P(p1[0] - sg * ch, sn * (p1[1] + cg * ch), ya + hN)); var qf = ch ? P(p1[0], sn * p1[1], ya + hN - ch) : null, pePt = fila[nr][pe];
        var cima = [S.mi[pe]].concat(S.ld[L], [pePt]), quina = ch ? [q1[pe]].concat(qb[L], [qf, pePt]) : null, baixo = []; for (i = 0; i <= nr; i++) baixo.push(fila[i][pe]);
        function liga(p, q) { /* fileiras de cima para baixo, com um ponto a mais em cima (o fim do topo) */ var a = p, b = q; if (a.length > b.length) b = b.slice(0, -1).concat([b[b.length - 1], b[b.length - 1]]); for (var n = 0; n + 1 < a.length; n++) { var t1 = [a[n], a[n + 1], b[n + 1]], t2 = [a[n], b[n + 1], b[n]]; [t1, t2].forEach(function (t) { if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) { if (L) tri(t[0], t[2], t[1]); else tri(t[0], t[1], t[2]); } }); } }
        if (ch) { liga(cima, quina); liga(quina, baixo); } else liga(cima, baixo);
        S.topo = S.topo || []; S.topo[L] = cima.slice(0, -1);
      });
      if (ch) { for (j = 0; j + 1 < n2; j++) { tri(S.mi[j], S.mi[j + 1], q1[j + 1]); tri(S.mi[j], q1[j + 1], q1[j]); tri(q1[j], q1[j + 1], fila[0][j + 1]); tri(q1[j], fila[0][j + 1], fila[0][j]); } } else for (j = 0; j + 1 < n2; j++) { tri(S.mi[j], S.mi[j + 1], fila[0][j + 1]); tri(S.mi[j], fila[0][j + 1], fila[0][j]); }
      S.fim = fila[nr]; setor.push(S);
    }
    for (k = 0; k < 10; k++) faz(k);
    /* por cima: o miolo, o topo das nervuras e o cone da ponta, que termina nos vértices do anel */
    var cM = pt(0, A, 0), roda = []; setor.forEach(function (c) { roda = roda.concat(c.mi); });
    for (i = 0; i < roda.length; i++) tri(cM, roda[(i + 1) % roda.length], roda[i]);
    function nervura(k) {
      var a = setor[k], b = setor[(k + 1) % 10], an0 = Math.PI / 2 + GA * 2 * (k + 1), ta = a.topo[0], tb = b.topo[1], i, z, n = ta.length - 1;
      function ang(v) { var t = Math.atan2(m.v[v * 3 + 2], m.v[v * 3]) - an0; while (t < -Math.PI) t += TAU; while (t > Math.PI) t -= TAU; return t; }
      for (i = 0; i + 1 < n; i++) { tri(ta[i], tb[i], tb[i + 1]); tri(ta[i], tb[i + 1], ta[i + 1]); }
      var ant = null, lados = [[ta[n], tb[n]]]; for (j = nc; j >= 1; j--) lados.push([a.fim[nc + j], b.fim[nc - j]]);
      lados.forEach(function (d, h) {
        var l = [d[0]], p = d[0] * 3, q = d[1] * 3, r = Math.sqrt(m.v[p] * m.v[p] + m.v[p + 2] * m.v[p + 2]), t0 = ang(d[0]);
        for (z = 1; z < NS; z++) { var t = z / NS; if (!h) l.push(pt(m.v[p] * (1 - t) + m.v[q] * t, m.v[p + 1], m.v[p + 2] * (1 - t) + m.v[q + 2] * t)); else l.push(pt(Math.cos(an0 + t0 * (1 - 2 * t)) * r, m.v[p + 1], Math.sin(an0 + t0 * (1 - 2 * t)) * r)); }
        l.push(d[1]);
        if (!h) { for (z = 0; z < NS; z++) tri(ta[n - 1], l[z + 1], l[z]); tri(ta[n - 1], tb[n - 1], d[1]); } else tira(ant, l);
        ant = l;
      });
      var ult = []; for (z = 0; z <= NS; z++) ult.push(fora[(NS * (k + 0.5) + z) % N]); tira(ant, ult);
    }
    for (k = 0; k < 10; k++) nervura(k);
  }
  function caixaFortlev(co, ta, d, q) {
    var perto = q.N > 20, medio = q.N > 14, A = d.A, B = d.B, Rc = d.C / 2, Rl = Math.min(d.D / 2, Rc - 0.004), Rb = d.E / 2, u = Rc / 0.76, NC = perto ? 72 : medio ? 48 : 28, i, k;
    var rk = Math.max(Rc * CXF.parede, Rb * 1.04), dt = rk - Rb, rf = 0.026 * u, ys = B - CXF.desce * Rc;
    function R(f) { return Rb + dt * f; }
    /* as três faixas, cada uma saindo da de baixo por um degrau: a face de baixo do degrau é quase plana (é ela que faz a linha escura da foto) e a quina é arredondada */
    var pf = [[Rb - rf, 0]], na = perto ? 4 : medio ? 2 : 1;
    for (i = 1; i <= na; i++) { var a = Math.PI / 2 * i / na; pf.push([Rb - rf + rf * Math.sin(a), rf * (1 - Math.cos(a))]); }
    function degrau(y, fa, fb) {
      var r0 = R(fa), r1 = R(fb), h = CXF.h * u; pf.push([r0, y - h * 0.5]);
      if (perto) pf.push([r0 + (r1 - r0) * 0.7, y - h * 0.3], [r0 + (r1 - r0) * 0.93, y - h * 0.02], [r1, y + h * 0.5]); else if (medio) pf.push([r0 + (r1 - r0) * 0.8, y - h * 0.25], [r1, y + h * 0.4]); else pf.push([r1, y + h * 0.5]);
    }
    degrau(B * CXF.y1, CXF.r1a, CXF.r1b); degrau(B * CXF.y2, CXF.r2a, CXF.r2b); var parede = pf.concat([[rk, B]]);
    /* a borda: a parede vira para fora e desce num gancho curto, debaixo da aba da tampa (figura 8) */
    if (medio) pf.push([rk, B - 0.022 * u], [rk + 0.012 * u, B - 0.007], [Rl - 0.006, B - 0.007], [Rl - 0.005, ys + 0.008 * u], [Rl, ys + 0.008 * u], [Rl, B - 0.005], [Rl - 0.005, B], [0, B]); else pf.push([rk, B], [0, B]);
    torno(co, pf, NC, { c: [0, 0, 0] });
    /* a TAMPA: a aba desce por fora da borda, com a trava por dentro (o degrau que passa por baixo do gancho); depois o anel e, por cima, a tampaFortlev */
    var ya = ys + CXF.anel * Rc, yt = ys + CXF.abaTopo * Rc, yv = ys + CXF.aba * Rc, e = Math.min(0.004, (Rc - Rl) * 0.8), ri = Rc - e;
    var tp = medio ? [[Rl - 0.035 * u, B - 0.004], [Rl - 0.035 * u, ya - 0.012 * Rc - e], [Rc * 0.945, yt - e], [Rc * 0.97, yv + (yt - yv) * 0.6 - e], [ri, yv - 0.003], [ri, ys + 0.006 * u], [Math.min(ri, Rl - 0.003), ys + 0.004 * u], [ri, ys]] : [[Rl - 0.035 * u, B - 0.004], [Rc * 0.98, ys]];
    tp = tp.concat(perto ? [[Rc - 0.0015, ys], [Rc, ys + 0.003], [Rc * 0.998, yv], [Rc * 0.9955, yv + (yt - yv) * 0.7], [Rc * 0.988, yt]] : [[Rc, ys], [Rc * 0.998, yv], [Rc * 0.988, yt]]);
    tampaFortlev(ta, { perfil: tp, ya: ya, A: A, Rc: Rc }, perto, medio);
    return parede;
  }

  /* ---------- reservatório de polietileno — Fortlev caixa d'água 1000 L (Manual Técnico 2020, pág. 3) ----------
     Cotas da ficha: A altura com tampa, B sem tampa, C Ø com tampa, D Ø sem tampa, E Ø da base (1000 L: 0,97 / 0,76 / 1,52 / 1,51 / 1,16 m). A forma do corpo e da
     tampa é a caixaFortlev, acima. Sem as cotas B/D/E no tipo, valem as proporções do 1000 L (a conferir). */
  function geoReservatorio(P, q) {
    var C = P.D, A = P.H, B = P.Hc > 0 ? P.Hc : A * 0.784, D = P.Dc > 0 ? P.Dc : C * 0.993, E = P.Db > 0 ? P.Db : C * 0.763;
    var R = D / 2, Rb = E / 2, tipo = Math.round(P.tipo || 0), N = q.N + 8, partes = [], co = parte("corpo", "Reservatório", POLI), tp = parte("tampa", "Tampa", POLI), qc = P.cj > 0 && q.N > 20 ? NIVEIS[1] : q;   /* no conjunto com motobomba (P.cj) o corpo e a tampa usam a malha média: a forma é a mesma, sem o quebra-canto de 2,5 mm */
    var pf;
    if (tipo === 1 || tipo === 2) {
      B = P.Hc > 0 ? P.Hc : A * 0.93; R = C / 2;
      pf = tanqueFortlev(partes, co, P, q, R, A, N);
    } else {
      pf = caixaFortlev(co.m, tp.m, { A: A, B: B, C: C, D: D, E: E }, qc);
    }
    if (tipo === 1 || tipo === 2) partes.unshift(co); else partes.unshift(co, tp);
    var pfC = pf;   /* o perfil da parede: paredeEm() lê daqui, e a marca precisa dele antes dos furos */
    /* CAIXA PARAMÉTRICA (14/11/2026): a marca do FABRICANTE no corpo, como nas outras famílias da R2 (decal) — só na caixa d'água de
       polietileno (tipo 0; todos os tipos da família são da ficha Fortlev, Mini Catálogo Rev. Out-25 p.5) e quando a família pede (P.mc). */
    if (tipo === 0 && P.mc > 0) logoFortlev(partes, paredeEm, B * 0.557, C * 0.505, qc, P.lg > 0 ? Math.PI / 4 : 0);   // hid:ok posição e tamanho lidos na foto da p. 5
    if (tipo === 2 && P.mc > 0) logoFortlev(partes, paredeEm, A * 0.5, R * 0.95, q);   // hid:ok na foto do Tanque Fortlev a marca ocupa metade do Ø, a meia altura
    /* conexões: adaptador com flange na saída (embaixo, lado +X) e na entrada (em cima, lado −X) */
    /* N23 (26/10/2026, referências Fortlev/Tigre do Rogério: "o nosso está saindo com 50 ou 60 mm"): o adaptador era desenhado com
       Ø 52 mm fixo em qualquer caixa. Agora o corpo e a flange seguem o DN que o Traçar automaticamente (js/hidbarrilete.js) grava na
       instância (Ad_*; 0 = o DN 25 da entrada/saída padrão, e extravasor/limpeza/2ª saída não desenhados). A flange fica encostada na
       parede da caixa e o corpo sai até a face externa (onde o tubo começa). */
    var cn = parte("conexoes", "Adaptadores com flange", MARROM, true), cnA = parte("conexoes-anel", "Anéis de vedação dos adaptadores", BORRACHA, true);
    var cil = tipo === 1 || tipo === 2, rS = cil ? R * 0.96 : Rb * 1.03, rE = cil ? R * 0.96 : R * 0.97, Rext = C / 2 + 0.004;
    /* 24/12/2026: a peça do catálogo (adaptadorCaixa), com a flange por FORA. r0 = raio da parede na cota do furo; r1 = até onde o tubo vai (o
       conector). A parede do corpo é cônica e curva: o RESSALTO PLANO do furo (as caixas de polietileno têm a face plana moldada) dá o assento
       da flange — sem ele, meia flange entraria na parede. */
    function adapt(dn, ang, y, r0, r1) {
      var c = Math.cos(ang), s = -Math.sin(ang), k = cotasAdaptador(dn), rA = Math.max(k.od / 2000 * 1.08, Math.min(k.B / 2000, y)) + 0.004, rp = Math.max(paredeEm(y), tipo === 2 && ang === Math.PI && y > A * 0.83 ? R * 0.926 : 0), alto = Math.max(rp, paredeEm(y + rA * 0.8), paredeEm(Math.max(0.006, y - rA * 0.8)));
      r0 = rp;
      var fl = Math.min(0.02, alto - r0) + 0.0015, rt0 = Math.min(rA, y);   // hid:ok o ressalto cobre a inclinação da parede atrás da flange, no máximo 2 cm (desenho)
      var fundo = 0.01 + rA * rA / (2 * r0); if (cil) fundo = Math.max(fundo, r0 - paredeEm(y + rA) + 0.01);   /* no ombro do tanque a parede foge para dentro: o ressalto vai buscá-la */
      torno(co.m, [[rt0 + 0.008, -fundo], [rt0 + 0.0015, fl - 0.001], [rt0, fl]], q.n + 6, { c: [c * r0, y, s * r0], eixo: [c, 0, s] });
      adaptadorCaixa(cn, cnA, { c: [c * (r0 + fl), y, s * (r0 + fl)], eixo: [c, 0, s], dn: dn, ate: r1 - r0 - fl, esp: fl + 0.012, piso: y }, q);
    }
    /* raio da parede do corpo na cota y (o perfil desenhado): o furo da saída fica na base cônica, mais estreita que o meio do corpo */
    function paredeEm(y) {
      for (var i = 1; i < pfC.length; i++) if (pfC[i][1] >= y && pfC[i][1] > pfC[i - 1][1]) return pfC[i - 1][0] + (pfC[i][0] - pfC[i - 1][0]) * Math.max(0, y - pfC[i - 1][1]) / (pfC[i][1] - pfC[i - 1][1]);
      return R;
    }
    var lgs = tipo === 0 && P.lg > 0;   /* com as ligações modeladas, o adaptador é do DN da ligação — antes ficava DN 25 com o registro de 50 na frente */
    var dS = P.aS > 0 ? P.aS : (lgs && P.dS > 0 ? P.dS : (lgs ? 32 : 25)), dE = P.aE > 0 ? P.aE : (lgs && P.dE > 0 ? P.dE : 25);   // hid:ok DN 25 (3/4") = o padrão da entrada e da saída sem o Traçar
    /* ⚠ o tubo do modelo começa no CONECTOR da família (caixa d'água: R + 0,19 = a ponta do toco com registro; demais: R + 0,026). Sem as ligações
       modeladas o adaptador parava em R + 0,03 e sobrava um VÃO de 16 cm entre a caixa e o barrilete */
    var rSc = tipo === 0 && !lgs ? R + 0.192 : R + 0.03, yS = P.yS > 0 ? P.yS : 0.03;   // hid:ok 0,03 = a cota do conector "saida" (js/hidfamilias.js) sem o Traçar; P.yS = a que ele grava
    adapt(dS, 0, yS, rS, rSc);
    var yEnt = P.yE > 0 ? P.yE : B * 0.86;   /* hid:ok a cota do conector "entrada" (js/hidfamilias.js); P.yE = a que o Traçar grava */
    adapt(dE, Math.PI, yEnt, rE, rE + 0.06);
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
          { lod: q.N > 20 ? "medio" : "longe", frente: [0, 1, 0] });   /* a peça é pequena perto do tanque: a malha média, que é a mesma forma, segura o conjunto no orçamento */
        (o.partes || []).forEach(function (p) {
          var k = id + "-" + p.papel, pt = rg[k] || (rg[k] = parte(k, nome + " (" + p.papel + ")", REG_MAT[p.acab || p.papel] || LATAO, true)), b0 = pt.m.v.length / 3, i;
          for (i = 0; i < p.malha.pos.length; i++) pt.m.v.push(p.malha.pos[i]);
          for (i = 0; i < p.malha.idx.length; i++) pt.m.f.push(p.malha.idx[i] + b0);
        });
      };
      var Lr = 0.07;   // hid:ok comprimento face a face do registro de gaveta bruto (a ficha Deca dá por DN; este é o de reserva do desenho)
      /* ENTRADA — a torneira de boia por dentro: corpo horizontal saindo da parede para o centro, haste que desce e a boia esférica (a que
         flutua e fecha a água). A boia fica DENTRO da caixa (como na foto): o alcance cabe no raio da caixa (min com 0,35·R). */
      var pb = parte("lig-boia", "Torneira de boia (corpo e balão)", BRANCO, true), ph = parte("lig-boia-haste", "Torneira de boia (haste)", LATAO, true);
      var aE = Math.PI, yE = yEnt, lin = Math.min(0.26, R * 0.45), kE = cotasAdaptador(dE2), rPe = paredeEm(yE), fE = kE.B * kE.B / 8e6 / rPe + 0.02, rBo = rPe - fE - kE.A / 1000 * 0.6;   // hid:ok alcance interno máx. 26 cm; o bico entra na ponta roscada do adaptador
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
    if (tipo === 0 && PF()) { partes.forEach(function (p) { p.semSombra = p !== co && p !== tp; }); vincarParte(co, 30); vincarParte(tp, 30); }   /* no fim: os ressaltos dos furos entram na malha do corpo. A sombra de contato é só do corpo e da tampa: com os registros a conta ia de décimos a 5 s */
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
  /* TORNEIRA DE BOIA FORTLEV (28/12/2026, pedido 231): Mini Catálogo Rev. Out-25, p. 13. COTAS: A = altura entre a entrada e o nível da água (P.na = 0,15), B = comprimento instalada (P.L = 0,41),
     C = comprimento da haste (P.ch = 0,17). FORMA: o desenho vetorial da página (medidas tiradas em fração de B) e a foto dela. P.fv = 1: corpo branco e haste de alumínio; 2: toda em ABS azul, com a
     catraca de regulagem entre o corpo e a haste.
     ⚠ No desenho da ficha a linha do nível (fim da cota A) TANGENCIA o fundo do flutuador: é assim que a peça é posta aqui, e por isso o ponto mais baixo dela fica exatamente a P.na do eixo da entrada.
     O ângulo da haste e o tamanho do que vem depois dela não têm cota: saem das três cotas ao mesmo tempo (o fundo em A, a ponta em B, a haste com C). Origem = a ponta da rosca, no eixo; a boia vai para +X. */
  function geoBoiaFortlev(P, q) {
    var B = P.L, A = P.na, C = P.ch, k = B / 1044, abs = P.fv > 1.5, perto = q.N > 20, medio = q.N > 14, n = perto ? 28 : medio ? 16 : 8, partes = [], i, j;
    var CORPO = abs ? "ABS azul" : "ABS branco", co = parte("corpo", "Corpo da torneira", CORPO), ha = parte("haste", abs ? "Haste e catraca de regulagem" : "Haste", abs ? "ABS azul" : "Alumínio"), fl = parte("flutuador", "Flutuador", "Polipropileno azul"), te = parte("terminal", "Terminal da haste", CORPO);
    /* o corpo: rosca de 1/2", rosca de 3/4", flange, câmara e tampa, tudo no eixo da entrada */
    function rosca(x0, x1, r, passo) { var l = [[r * 0.93, x0], [r, x0 + 0.0012]], x; if (!perto) return l.concat([[r, x1]]); for (x = x0 + 0.0015; x + passo <= x1; x += passo) l.push([r, x + passo * 0.2], [r - 0.0009, x + passo * 0.7]); l.push([r, x1]); return l; }
    var pf = [[0.0072, 0.012], [0.0072, 0]].concat(rosca(0, 0.0165, 0.0102, 0.00181), [[0.0128, 0.0167]], rosca(0.0167, 0.033, 0.0132, 0.00181), [[0.0151, 0.0332], [0.0153, 0.0336], [0.0153, 0.0374], [0.0151, 0.0378], [0.0113, 0.038], [0.0113, 0.0575], [0.0098, 0.0585], [0.0098, 0.0775], [0.0108, 0.078], [0.0109, 0.0785], [0.0109, 0.0832], [0.0105, 0.0837], [0, 0.0837]]);
    torno(co.m, pf, n, { c: [0, 0, 0], eixo: [1, 0, 0] });   /* a boca é aberta: o furo entra 12 mm */
    torno(co.m, [[0.0065, 0], [0.0065, 0.0235], [0.0062, 0.024], [0.0046, 0.024], [0.0046, 0.015]], perto ? 20 : 10, { c: [0.047, 0, 0], eixo: [0, -1, 0] });   /* a saída, para baixo */
    var px = 0.0664, py = -0.0169;   /* o pino em que a haste gira, no pé da câmara */
    [-1, 1].forEach(function (s) { caixaR(co.m, { x0: px - 0.0068, x1: px + 0.0112, y0: py - 0.0058, y1: -0.006, z0: s * 0.0056 - 0.0014, z1: s * 0.0056 + 0.0014, r: 0.0006, rad: 0.0013 }, q); });
    torno(co.m, [[0.0021, -0.0078], [0.0021, 0.0078]], perto ? 12 : 6, { c: [px, py, 0], eixo: [0, 0, 1] });
    /* a haste: no ABS ela começa na catraca, um disco 34 mm abaixo do pino (foto) */
    var hx = px, hy = py, u0 = 0.019; if (abs) { hx = px + 0.0195; hy = py - 0.0278; u0 = 0.002; }
    /* contorno do flutuador no plano da haste (u ao longo dela, v para cima), do fundo ao topo: [v, meio comprimento, recuo da aba] */
    var W2 = P.W / 2, bp = perto ? 5 : medio ? 3 : 1, an = [], U = abs ? 0.0846 : 0.1021, L2 = 0.0673;   /* U = do fim da haste ao meio do flutuador; L2 = meia aba */
    function anel(v, hl) { an.push([v, hl, L2 - hl]); }
    for (i = 0; i <= bp; i++) { var a = Math.PI / 2 * i / bp; anel(-0.0541 + 0.0135 * (1 - Math.cos(a)), 0.0577 - 0.0135 * (1 - Math.sin(a))); }
    anel(-0.0018, 0.0622); if (medio) { anel(-0.0018, 0.0666); anel(-0.0011, 0.0673); anel(0.0042, 0.0673); anel(0.0049, 0.0666); } else { anel(-0.0018, 0.0673); anel(0.0049, 0.0673); }
    /* entre a aba e a tampa há um sulco fundo (o risco preto da foto) */
    if (medio) { anel(0.0049, 0.0634); anel(0.0018, 0.0628); anel(0.0018, 0.0608); }
    anel(0.0049, 0.0605); anel(0.0107, 0.0598); for (i = 1; i <= bp; i++) { a = Math.PI / 2 * i / bp; anel(0.0107 + 0.0155 * Math.sin(a), 0.0598 - 0.0155 * (1 - Math.cos(a))); }
    function extremos(t, e) { var c = Math.cos(t), s = Math.sin(t), y = 9, x = 0; an.forEach(function (r) { [-1, 1].forEach(function (z) { var u = u0 + C + (U + z * r[1]) * e, v = r[0] * e; y = Math.min(y, hy - s * u + c * v); x = Math.max(x, hx + c * u + s * v); }); }); return [x, y]; }
    var e = 1, t = 0.2; for (j = 0; j < 30; j++) { var t0 = -0.3, t1 = 0.9; for (i = 0; i < 40; i++) { t = (t0 + t1) / 2; if (extremos(t, e)[1] > -A) t0 = t; else t1 = t; } e = cl(e * (1 + (B - extremos(t, e)[0]) / 0.2), 0.5, 1.6); }
    var ct = Math.cos(t), st = Math.sin(t), uF = u0 + C; function M(u, v, w) { return [hx + ct * u + st * v, hy - st * u + ct * v, w]; } var d = [ct, -st, 0];
    var ns = perto ? 10 : medio ? 6 : 3, aneis = an.map(function (r) { var wf = W2 - r[2] * e; return anelRR(0, 0, 0, r[1] * e, wf, wf * 0.92, ns).map(function (p) { return M(uF + U * e + p[0], r[0] * e, p[2]); }); });
    loft(fl.m, aneis);
    if (perto) {   /* a marca em relevo, sobre a pastilha oval do alto da tampa (foto). Lê-se do fundo do flutuador para a haste */
      var ov = [[0.0259, 0], [0.02645, 0], [0.0266, -0.0004]].map(function (g) { var r = 0.0128 + g[1], l = 0.0272, p = [], z, h, b; for (z = -1; z < 2; z += 2) for (h = 0; h <= 8; h++) { b = Math.PI * h / 8 * z; p.push(M(uF + (U + z * (l + r * Math.sin(Math.PI * h / 8))) * e, g[0] * e, -r * Math.cos(b) * z * e)); } return p; });
      loft(fl.m, ov);
      logoFortlev(partes, null, 0, 0.064 * e, { N: 20 }, 0, function (a0, h, fundo) { return M(uF + U * e - a0, (0.0266 + (fundo ? -0.0004 : 0.0005)) * e, h); });
      partes[partes.length - 1].id = "relevo"; partes[partes.length - 1].nome = "Marca em relevo no flutuador"; partes[partes.length - 1].material = "Polipropileno azul";
    }
    /* o pescoço do flutuador, com o pino quadrado que prende a haste */
    function bloco(m, ua, ub, ha0, wa) { loft(m, [ua, ub].map(function (u) { return anelRR(0, 0, 0, ha0, wa, Math.min(ha0, wa) * 0.35, q.k).map(function (p) { return M(u, p[0], p[2]); }); })); }
    var uN = uF + (abs ? -0.004 : 0.0195 * e), uP = uF + (abs ? 0.0062 : 0.0278) * e; bloco(fl.m, uN, uF + (U - 0.058) * e, 0.0076 * e, 0.0062 * e); bloco(te.m, uP, uP + 0.0054 * e, 0.0028 * e, 0.0068 * e);
    if (!abs) {
      torno(ha.m, [[0.0032, -0.008], [0.0032, C + 0.006]], perto ? 16 : 8, { c: M(u0, 0, 0), eixo: d });
      torno(te.m, [[0.0066, 0], [0.0068, 0.0004], [0.0068, 0.0078 * e], [0.0082, 0.0086 * e], [0.0082, 0.0205 * e]], perto ? 20 : 10, { c: M(uF, 0, 0), eixo: d });
      torno(ha.m, [[0.0046, -0.0025], [0.0046, 0.0125]], perto ? 14 : 8, { c: M(0.0035, 0, 0), eixo: d });   /* o olhal da haste, dentro do garfo */
    } else {
      /* da frente (foto): o braço é um leque que nasce no pino e abraça a catraca, com a beira em relevo; atrás dele, o disco dentado da haste; no meio, o parafuso de fenda que solta a regulagem */
      var dl = Math.sqrt((hx - px) * (hx - px) + (hy - py) * (hy - py)), al = [(hx - px) / dl, (hy - py) / dl, 0], nl = [-al[1], al[0], 0], r1 = 0.0034, r2 = 0.0094, fi = Math.acos((r1 - r2) / dl);
      function leque(z, rec) {
        var l = [], g, h, k1 = perto ? 14 : medio ? 8 : 4, k0 = perto ? 8 : medio ? 4 : 2;
        for (h = 0; h <= k1; h++) { g = -fi + 2 * fi * h / k1; l.push([hx + (al[0] * Math.cos(g) + nl[0] * Math.sin(g)) * (r2 - rec), hy + (al[1] * Math.cos(g) + nl[1] * Math.sin(g)) * (r2 - rec), z]); }
        for (h = 0; h <= k0; h++) { g = fi + 2 * (Math.PI - fi) * h / k0; l.push([px + (al[0] * Math.cos(g) + nl[0] * Math.sin(g)) * (r1 - rec), py + (al[1] * Math.cos(g) + nl[1] * Math.sin(g)) * (r1 - rec), z]); }
        return l;
      }
      loft(ha.m, perto ? [leque(0.0004, 0), leque(-0.0066, 0), leque(-0.0066, 0.0011), leque(-0.0052, 0.0011)] : [leque(0.0004, 0), leque(-0.0066, 0)]);
      var dt = perto ? 20 : medio ? 12 : 9, disco = [0.0002, 0.0066].map(function (z) { var l = [], r; for (var h = 0; h < dt * 2; h++) { r = perto ? (h % 4 < 2 ? 0.0104 : 0.0097) : 0.0100; l.push([hx + Math.cos(TAU * h / dt / 2) * r, hy + Math.sin(TAU * h / dt / 2) * r, z]); } return l; }); loft(ha.m, disco);
      if (perto) [-1, 1].forEach(function (s) { loft(ha.m, [-0.0074, 0.0074].map(function (z) { var l = []; for (var h = 0; h <= 8; h++) { var g = -1.44 + 2.88 * h / 8, c = Math.cos(g) * 0.0064 * s, w = Math.sin(g) * 0.0064; l.push([hx + c * 0.80 - w * 0.60, hy + c * 0.60 + w * 0.80, z]); } return l; })); });
      else torno(ha.m, [[0.0064, -0.0074], [0.0064, 0.0074]], medio ? 10 : 6, { c: [hx, hy, 0], eixo: [0, 0, 1] });
      var cs = [[-0.0046, -0.0038], [-0.0030, -0.0038], [-0.0024, -0.0021], [0.0024, -0.0021], [0.0030, -0.0038], [0.0046, -0.0038], [0.0046, 0.0038], [0.0030, 0.0038], [0.0024, 0.0021], [-0.0024, 0.0021], [-0.0030, 0.0038], [-0.0046, 0.0038]];   /* seção em I deitado: duas abas e a alma */
      loft(ha.m, [0.004, uF - 0.002].map(function (u) { return cs.map(function (p) { return M(u, p[0], p[1]); }); }));
    }
    partes.push(co, ha, te, fl); if (PF()) partes.forEach(function (p) { if (p.id !== "relevo") vincarParte(p, 34); else p.semSombra = true; });
    return partes;
  }
  function geoBoia(P, q) {
    if (P.fv > 0.5) return geoBoiaFortlev(P, q);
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
  /* RESERVATÓRIO TÉRMICO SOLAR DE INOX (26/12/2026, lote 17): a foto e a ficha do fabricante — corpo de inox com grupos de frisos, tampas
     vermelhas de ABS (uma com a caixa da resistência), e, no deitado, cintas e pés vermelhos. Mesmas medidas e mesmas ligações do boiler:
     só a aparência muda. ⚠ No produto as ligações saem pelas tampas; a ficha não as cota, então ficam embaixo, onde o app já as liga. */
  function geoReservInox(P, q) {
    var R = P.D / 2, H = P.H, Lh = P.Lh > 0 ? P.Lh : P.D, hz = P.hz > 0.5, zc = R + 0.004, tp = Math.min(R * 0.22, 0.075), partes = [];
    var N = Math.min(q.N, 24), M = Math.min(q.n, 8);   /* orçamento de triângulos do boiler (2 600): menos lados que a louça */
    var co = parte("corpo", "Corpo de inox", "Inox polido"), ta = parte("tampas", "Tampas de ABS", "Vermelho"), cn = parte("ligacoes", "Ligações", INOX, true);
    var L = hz ? Lh : H, c0 = hz ? -L / 2 : 0, cc = hz ? { c: [0, R, zc], eixo: [1, 0, 0] } : { c: [0, 0, zc] }, a = c0 + tp, b = c0 + L - tp, meio = (a + b) / 2;
    /* os frisos saem no próprio perfil do casco (três pares de sulcos; três anéis por sulco, para caber no orçamento de triângulos) */
    var perfil = [[R * 0.9, a], [R * 0.982, a]];
    [a + 0.04, a + 0.075, meio - 0.02, meio + 0.015, b - 0.075, b - 0.04].forEach(function (y) { perfil.push([R * 0.982, y - 0.01], [R * 0.95, y], [R * 0.982, y + 0.01]); });
    perfil.push([R * 0.982, b], [R * 0.9, b]);
    torno(co.m, perfil, N, cc);
    /* tampas: aro um pouco maior que o corpo e a face bombeada */
    torno(ta.m, [[R * 0.9, a], [R, a - tp * 0.2], [R * 0.9, c0 + tp * 0.22], [R * 0.55, c0 + tp * 0.05], [0, c0]], N, cc);
    torno(ta.m, [[0, c0 + L], [R * 0.55, c0 + L - tp * 0.05], [R * 0.9, c0 + L - tp * 0.22], [R, b + tp * 0.2], [R * 0.9, b]], N, cc);
    if (hz) {
      var reto = function (x0, x1, y0, y1, z0, z1) { caixaR(ta.m, { x0: x0, x1: x1, y0: y0, y1: y1, z0: z0, z1: z1, r: 0, rad: 0.004 }, { kv: 0, k: 1 }); };
      /* caixa da resistência na tampa da direita */
      reto(L / 2 - tp * 0.25, L / 2 + 0.012, R * 0.82, R * 1.22, zc - R * 0.42, zc + R * 0.42);
      /* cintas e pés (do chão até o casco, dos dois lados, e a travessa) */
      [-L * 0.34, L * 0.34].forEach(function (x) {
        torno(ta.m, [[R * 0.98, x - 0.016], [R * 1.004, x - 0.012], [R * 1.004, x + 0.012], [R * 0.98, x + 0.016]], N, cc);
        [-1, 1].forEach(function (s) { reto(x - 0.012, x + 0.012, 0, R * 0.36, zc + s * R * 0.74 - 0.012, zc + s * R * 0.74 + 0.012); });
        reto(x - 0.012, x + 0.012, 0, 0.012, zc - R * 0.74, zc + R * 0.74);
      });
    }
    var xa = P.xa;
    [xa, -xa].forEach(function (x) { torno(cn.m, [[0.013, 0], [0.013, 0.03], [0.017, 0.032], [0.017, 0.045]], M, { c: [x, 0, zc], eixo: [0, -1, 0] }); });
    if (P.vs > 0.5 && P.vh > 0) {
      var vs = parte("valvula-seguranca", "Válvula de segurança (entrada de água fria)", LATAO, true), vh = P.vh;
      torno(vs.m, [[0.016, 0], [0.016, vh * 0.3], [0.024, vh * 0.35], [0.024, vh * 0.75], [0.016, vh * 0.8], [0.016, vh]], M, { c: [xa, -vh, zc], eixo: [0, 1, 0] });
      torno(vs.m, [[0.01, 0], [0.01, 0.04]], M, { c: [xa, -vh * 0.55, zc], eixo: [0, 0, 1] });
      partes.push(vs);
    }
    partes.unshift(co, ta); partes.push(cn);
    return partes;
  }

  function geoBoiler(P, q) {
    if (P.ix > 0.5) return geoReservInox(P, q);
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
        { lod: q.N > 20 ? "medio" : "longe", frente: fr });   /* medio: no conjunto há vários registros e ninguém olha um de perto (22 lados na esfera) */
      (o.partes || []).forEach(function (p) {
        var kk = id + "-" + p.papel, pp = P0(kk, nome + " (" + p.papel + ")", REG_MAT[p.acab || p.papel] || PVC, true), b0 = pp.m.v.length / 3, ii;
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
    var cx = geoReservatorio({ D: C, H: A, Hc: B, Dc: Dc, Db: E, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: P.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: P.lg > 0 ? 1 : 0, dE: P.dA, dS: P.dS, dX: P.dX, dL: P.dX, rs: 1, yS: cotaFuro(P.dS), cj: 1 }, q);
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
    var pt = {}, lodR = q.N > 20 ? "medio" : "longe";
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
    var cx = geoReservatorio({ D: C, H: A, Hc: B, Dc: Dc, Db: E, Dt: 0, tipo: 0, mc: 1, aS: 0, aE: P.dA, a2: 0, g2: 0, aX: 0, gX: 0, yX: 0, aL: 0, gL: 0, yL: 0, lg: P.lg > 0 ? 1 : 0, dE: P.dA, dS: P.dS, dX: P.dX, dL: P.dX, rs: 1, yS: cotaFuro(P.dS), cj: 1 }, q);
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
    valvula_descarga: geoValvula, caixa_descarga_embutida: geoCaixaEmbutida, caixa_sifonada: geoCaixaSifonada, ralo: geoRalo, ralo_linear: geoRaloLinear, caixa_cil: geoCaixaCil,
    caixa_gordura: geoCaixaGordura, caixa_inspecao: geoCaixaInspecao, registro_tubo: geoRegistroTubo,
    reservatorio: geoReservatorio, bomba: geoBomba, aquecedor: geoAquecedor, boiler: geoBoiler, base_caixa: geoBaseCaixa,
    hiwall: geoHiwall, condensadora: geoCondensadora, cassete: geoCassete, pisoteto: geoPisoteto,
    sumidouro_aneis: geoSumidouroAneis, camara_cil: geoCamaraCil, camara_ret: geoCamaraRet, reservatorio_ret: geoReservatorioRet, pressurizador: geoPressurizador, ducha_zagonel: geoDuchaZagonel, boia: geoBoia,
    porca_sextavada: geoPorcaSext, motobomba_bc: geoMotobombaBC, casa_reservatorios: geoCasaReservatorios, central_agua: geoCentralAgua,
    grelha_tg: geoGrelhaTG, porta_grelha_tg: geoPortaGrelhaTG, ralo_tg: geoRaloTG, girafacil_tg: geoGirafacilTG, antiespuma_tg: geoAntiespumaTG,
    anti_infiltracao_tg: geoAntiInfiltracaoTG, luva_fix_tg: geoLuvaFixTG, prolongamento_tg: geoProlongamentoTG, adaptador_linear_tg: geoAdaptadorLinearTG, alavanca_registro: geoAlavancaRegistro
  };
  /* ORÇAMENTO de triângulos do nível 0 (perto), por gerador — tools/test-hid-louca.js mede e reprova acima */
  var ORCAMENTO = {
    bacia_caixa: 7000, bacia_valvula: 6800, lavatorio: 7000,   /* 28/12/2026: a forma do próprio código (de perto 2 962 a 6 778; médio até 2 842; longe até 1 526) */ cuba: 7000,   /* 29/12/2026: idem, com a torneira, a válvula e o sifão; 30/12/2026: com a bancada de pedra ligada */ pia: 7000, tanque: 5500 /* 30/12/2026: a forma da ficha com a torneira na louça e os frisos (de perto até 5 250; médio 3 142; longe 1 974) */, mictorio: 4000 /* 30/12/2026: a forma da ficha 08280 (contornos curvos e a válvula) */,
    chuveiro: 3200, ducha_higienica: 3800, torneira: 2000, misturador: 3200,   /* 24/12/2026 (metais remodelados pelo catálogo: canopla e base com 32 lados, cruzeta de três braços, bica curva) */ registro: 7500,   /* 16/11/2026: a esfera usa a forma do acessório no tubo (porcas ranhuradas, borboleta: ~7000 triângulos no DN 60) */ valvula_descarga: 5600, caixa_descarga_embutida: 1400,   /* 15/11/2026: a base da ficha (orelhas com furo, mola espiral, porca recartilhada, sextavado, castelo) — antes 1250 com o cilindro e a placa */
    caixa_sifonada: 4200, ralo: 2200, ralo_linear: 7500, caixa_cil: 2300, caixa_gordura: 14000, caixa_inspecao: 14000,   /* 14/11/2026: a forma Tigre das fotos (aletas, ranhuras, bolsas com anel, sifão, cesto e calha internos) — o Rogério pediu realismo; nível longe reduz */ registro_tubo: 5000, reservatorio: 26500,   /* 28/12/2026 (pedido 231): 26.388 de perto com as ligações, eram 19.988: tampa de quina viva +3.500, degraus e gancho da borda +1.840, marca em malha +970; de longe, 7.562 (eram 6.770). 24/12/2026: adaptador com flange, boia e registro com volante como no catálogo — medido 20228 com as ligações (o registro remodelado pela ficha somou 2.448) e a metade depois do Traçar; é uma peça por casa */   /* 14/11/2026: a caixa d'água com as ligações modeladas — 2 registros de gaveta bruto (roscas e sextavados, ~4500 triângulos cada no nível perto), boia esférica, adaptadores e tubo descendente; medido 12100 na caixa de 1000 L (a de gordura Tigre tem 14000); nível longe reduz */ bomba: 6000, aquecedor: 1350, boiler: 2600, base_caixa: 9000,
    hiwall: 1400, condensadora: 4200, cassete: 2150, pisoteto: 1100,
    sumidouro_aneis: 3000, camara_cil: 900, camara_ret: 1500, reservatorio_ret: 400, pressurizador: 600, ducha_zagonel: 6000, boia: 7600,   /* 28/12/2026: a torneira de boia Fortlev de perto (roscas, marca em relevo, flutuador); de médio 2 500 e de longe 1 100. A Docol segue com 1 300 */
    porca_sextavada: 600, motobomba_bc: 7000, casa_reservatorios: 60000, central_agua: 102000,   /* 28/12/2026 (pedido 231): a caixa com a tampa, os degraus e a marca da foto Fortlev, em malha média no conjunto (medido 59020 e 100844; eram 54728 e 95360) */ /* 24/12/2026: as caixas com as conexões do catálogo e os registros de corpo fundido (medido 54728 e 95360; o registro sozinho 4560); o nível de longe cai a um terço */
    grelha_tg: 5000, porta_grelha_tg: 1800, ralo_tg: 7800, girafacil_tg: 12000, antiespuma_tg: 5000, anti_infiltracao_tg: 5000, luva_fix_tg: 2500, prolongamento_tg: 1300, adaptador_linear_tg: 2900, alavanca_registro: 700
  };
  /* chaves de cota de tamanho (têm de ser > 0); OPCIONAIS: 0 = "use a proporção do desenho de referência" */
  var POSITIVAS = ["L", "C", "Hb", "Ht", "Pc", "W", "P", "Hc", "H", "D", "E", "Rc", "Ft", "Gt", "Cx", "Cz", "Dn", "DN",
    /* divisores e passos de laço dos geradores de saneamento enterrado: 0, negativo ou NaN travavam o laço (revisão 1.2.253) */
    "Ha", "Hr", "eg", "Di", "Li", "Wi", "Lb", "Wb", "Lt", "Wt", "Pp"];
  var MINIMOS = { eg: 0.005 };   // passo mínimo entre barras da grade (m)
  var OPCIONAIS = { reservatorio: ["Hc"] };
  /* ⚠ só dos geradores de grelha/ralo (*_tg): em outros geradores "ct" é a chave liga/desliga "tem tampa" e vale 0 (caixas Amanco) */
  var POSITIVAS_TG = ["lado", "ct", "esp", "aba", "boca", "ext", "alt", "diam", "larg", "disco"];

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
  /* SOMBRA DE CONTATO das peças feitas da foto: a conta e a memória dela moram em js/hidpecafoto.js (`sombrear`), para a peça elétrica usar a mesma */
  function sombraDeContato(nivel, partes) { var H = PF(); if (H && H.oclusao) H.sombrear(nivel, partes, SOMBRA); }
  /* gera as partes do aparelho. P = {chave: número}; o.nivel 0|1|2. → { ok, erros, partes:[{id,nome,material,acessorio,v,f,volume}] } */
  function gerar(nome, P, o) {
    var g = GERADORES[nome];
    if (!g) return { ok: false, erros: ["gerador de forma \"" + nome + "\" não existe"], partes: [] };
    var nv = NIVEIS[Math.max(0, Math.min(NIVEIS.length - 1, (o && o.nivel) || 0))], erros = [];
    Object.keys(P || {}).forEach(function (k) { if (k !== "cod" && k !== "pedra" && k !== "pedraOutra" && (typeof P[k] !== "number" || !isFinite(P[k]))) erros.push("parâmetro " + k + " não é número"); });
    /* cota de tamanho tem de ser > 0 (a forma sairia do avesso ou sumiria calada) */
    Object.keys(P || {}).forEach(function (k) { if ((POSITIVAS.indexOf(k) >= 0 || (/_tg$/.test(nome) && POSITIVAS_TG.indexOf(k) >= 0)) && (OPCIONAIS[nome] || []).indexOf(k) < 0 && !(P[k] > 0)) erros.push("cota " + k + " ≤ 0 (" + P[k] + ")"); });
    Object.keys(MINIMOS).forEach(function (k) { if (P && typeof P[k] === "number" && P[k] < MINIMOS[k]) erros.push("cota " + k + " < " + MINIMOS[k] + " (" + P[k] + ")"); });
    if (erros.length) return { ok: false, erros: erros, partes: [] };
    var partes;
    try { partes = g(P, nv); } catch (e) { return { ok: false, erros: ["gerador \"" + nome + "\": " + e.message], partes: [] }; }
    var out = [];
    partes.forEach(function (p) {
      if (!p.m.f.length) return;
      var vol = limpar(p.m), bad = p.m.v.some(function (x) { return !isFinite(x); });
      if (bad) { erros.push("parte " + p.id + ": vértice não finito (cota fora do esperado?)"); return; }
      var o2 = { id: p.id, nome: p.nome, material: p.material, acessorio: p.acessorio, v: p.m.v, f: p.m.f, volume: vol }; if (p.luz) o2.luz = p.luz; if (p.semSombra) o2.semSombra = true;
      if (p.marca && p.m.uv && p.m.uv.length === p.m.v.length / 3 * 2) { o2.marca = p.marca; o2.uv = p.m.uv; }   /* FAMÍLIAS R2: a gravação do fabricante (decal) */
      out.push(o2);
    });
    if (!erros.length && partes.some(function (p) { return p.foto; })) sombraDeContato((o && o.nivel) || 0, out);
    var ret = { ok: !erros.length, erros: erros, partes: out };
    if (ret.ok && !(o && o.nivel) && COM_TRACADO[nome] && (P.des > 0 || P.pd > 0.5)) ret.caixaTracado = caixaDoTracado(g, P, nv);
    return ret;
  }
  /* ⚠ O VOLUME QUE O TRAÇADO DESVIA NÃO MUDA COM O DESENHO DA LOUÇA (28/12/2026). O js/biminst.js (volumesFamilias) tira dos caminhos a caixa envolvente do aparelho. Com a
     forma do próprio código essa caixa encolhia de 3 a 80 mm, o Traçar escolhia outro caminho e, no banheiro com válvula, a coluna de ventilação passou a encostar na bacia
     (tools/test-hid-af-louca.js). A forma nova é desenho: o volume continua o da forma geral com as mesmas cotas, e projeto salvo traça igual. */
  var COM_TRACADO = { bacia_caixa: 1, bacia_valvula: 1, lavatorio: 1, cuba: 1, pia: 1, tanque: 1, mictorio: 1 };
  function caixaDoTracado(g, P, nv) {
    var P2 = {}, b = { x0: 1e9, y0: 1e9, z0: 1e9, x1: -1e9, y1: -1e9, z1: -1e9 };
    /* a cuba leva junto os engates da forma geral (js/hidfamilias.js, engate-af-x e engate-sobe): com a torneira no lugar do desenho eles mudam de posição e saem da conta */
    if (g === geoCuba && !(P.parede > 0.5) && P.Dp > P.P / 2) {
      var em = Math.round(P.modelo) === 1, rE = num(P.Ed, 0) / 2, zE = em ? Math.max(-P.P / 2 - 0.05, -P.Dp + 0.03) : -P.P / 2 + Math.min(0.08, P.P * 0.2);
      b = { x0: Math.min(-rE, P.quente > 0.5 ? -P.Af / 2 : 0), x1: Math.max(rE, P.Af / 2), y0: -P.Ab - rE, y1: em ? 0 : P.Hc * (Math.round(P.modelo) === 2 ? 0.45 : 1), z0: zE - rE, z1: zE + rE };
    } Object.keys(P).forEach(function (k) { P2[k] = P[k]; }); P2.des = 0; P2.colDes = 0; P2.pd = 0;   /* a bancada de pedra também é desenho: o traçado continua desviando só o aparelho */
    try { g(P2, nv).forEach(function (p) { if (!p.m.f.length) return; limpar(p.m); var v = p.m.v, i; for (i = 0; i < v.length; i += 3) { b.x0 = Math.min(b.x0, v[i]); b.x1 = Math.max(b.x1, v[i]); b.y0 = Math.min(b.y0, v[i + 1]); b.y1 = Math.max(b.y1, v[i + 1]); b.z0 = Math.min(b.z0, v[i + 2]); b.z1 = Math.max(b.z1, v[i + 2]); } }); } catch (e) { return null; }
    return b.x1 > b.x0 ? b : null;
  }
  function existe(nome) { return !!GERADORES[nome]; }
  /* gerador de forma de uma família que mora em arquivo próprio (29/12/2026: js/hidmistfam.js, o misturador de embutir). Não troca gerador que já existe aqui */
  var DE_FORA = {};
  function acrescentar(nome, fn, teto) {
    if (typeof fn !== "function" || (GERADORES[nome] && !DE_FORA[nome])) return false;
    GERADORES[nome] = fn; ORCAMENTO[nome] = teto; DE_FORA[nome] = 1; return true;
  }
  function nomes() { return Object.keys(GERADORES); }

  /* hid:geometria-fim */
  var HidLouca = { gerar: gerar, cotaFuro: cotaFuro, cotaEntrada: cotaEntrada, cotaEntradaTanque: cotaEntradaTanque, cotasAdaptador: cotasAdaptador, existe: existe, nomes: nomes, acrescentar: acrescentar, ORCAMENTO: ORCAMENTO, acabHydra: acabHydra, HYDRA: HYDRA, NIVEIS: NIVEIS.length,
    /* ferramentas expostas para teste e para outras famílias */
    _f: { CXF: CXF, caixaFortlev: caixaFortlev, loft: loft, torno: torno, tubo: tubo, caixaR: caixaR, chaikin: chaikin, anelSup: anelSup, anelRR: anelRR, Malha: Malha, volume: function (m) { return volumeFaces(m, 0); } } };
  global.HidLouca = HidLouca;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLouca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
