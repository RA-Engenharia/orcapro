/* =====================================================================
 * esquadriareal.js — PORTA E JANELA DE VERDADE (24/12/2026) — motor puro
 *
 * Pedido do RT da RA: "quando eu clico em porta, ele já mostrar o desenho da porta mesmo, o mais real
 * possível; se tiver vidro, com o render do vidro; janela também" e, na planta, "a projeção dela
 * abrindo, certinho, com caixilho, tudo que tem ali. Hoje só mostra um quadradinho, feio".
 *
 * As famílias `ra-porta-*` e `ra-janela-*` (js/familiasra.js, js/familiasesq.js) são feitas de CAIXAS: é
 * delas que saem o vão, o quantitativo, a área que abre, o IFC e o orçamento — e isso NÃO muda aqui.
 * Este arquivo só troca o que se VÊ: para a mesma família avaliada devolve as malhas com o perfil da
 * peça (batente com encosto, guarnição com filete, folha com quina, dobradiça, roseta e alavanca,
 * canal de alumínio, borracha, vidro, peitoril com caimento) e o desenho da planta tirado delas.
 *
 *   serve(fam)            → o id da peça real desta família, ou "". ⚠ Só vale enquanto os sólidos da
 *                           família forem os da biblioteca: quem mudou a forma no Editor de família vê
 *                           a forma DELE, não a nossa por cima.
 *   solidos(av)           → [{ id, nome, forma:"malha", v, f, suave, linhas, material, parte, esq }]
 *                           no sistema local da família (X na parede, Y para cima, Z para fora), sempre
 *                           FECHADA: quem abre é a pose das partes móveis (js/partesmoveis.js).
 *   planta(av, inst)      → o desenho da planta em (x, z) local: { cortes, linhas, detalhes }.
 *
 * `linhas` = as arestas que o desenho mostra (a quina tem chanfro de 1,5 mm: pelo ângulo das faces
 * sairiam duas linhas coladas em cada canto, e de longe a porta virava um borrão preto).
 * Medida de perfil, folha e ferragem: prática de modelagem, dita na `Fonte_cota` da família. Nenhuma
 * delas entra em conta. Teste: node tools/test-esquadriareal.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ------------------------------------------------------------- malha */
  function nova() { return { v: [], f: [], l: [] }; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function pv(m, p) { m.v.push(p[0], p[1], p[2]); return m.v.length / 3 - 1; }
  function seg(m, a, b) { m.l.push(a[0], a[1], a[2], b[0], b[1], b[2]); }
  function poligono(m, pts) {   /* convexo, com vértices próprios (face plana), normal pela ordem */
    var i0 = -1, i;
    for (i = 0; i < pts.length; i++) { var k = pv(m, pts[i]); if (!i) i0 = k; }
    for (i = 1; i + 1 < pts.length; i++) m.f.push(i0, i0 + i, i0 + i + 1);
  }
  function paraFora(m, pts, c) {   /* a face de um sólido convexo de centro c, virada para fora */
    var n = cruz(sub(pts[1], pts[0]), sub(pts[2], pts[0])), g = [0, 0, 0];
    pts.forEach(function (p) { g[0] += p[0] / pts.length; g[1] += p[1] / pts.length; g[2] += p[2] / pts.length; });
    poligono(m, esc(n, sub(g, c)) < 0 ? pts.slice().reverse() : pts);
  }
  /* caixa com quina quebrada (c = o chanfro); as linhas ficam na quina de antes do chanfro */
  function caixa(m, x0, x1, y0, y1, z0, z1, c, semLinha) {
    var t, X = [Math.min(x0, x1), Math.max(x0, x1)], Y = [Math.min(y0, y1), Math.max(y0, y1)], Z = [Math.min(z0, z1), Math.max(z0, z1)];
    var ce = [(X[0] + X[1]) / 2, (Y[0] + Y[1]) / 2, (Z[0] + Z[1]) / 2], i, j;
    c = Math.max(0, Math.min(c || 0, (X[1] - X[0]) / 3, (Y[1] - Y[0]) / 3, (Z[1] - Z[0]) / 3));
    function s(k) { return k ? -1 : 1; }
    function px(a, b, d) { return [X[a], Y[b] + s(b) * c, Z[d] + s(d) * c]; }
    function py(a, b, d) { return [X[a] + s(a) * c, Y[b], Z[d] + s(d) * c]; }
    function pz(a, b, d) { return [X[a] + s(a) * c, Y[b] + s(b) * c, Z[d]]; }
    for (t = 0; t < 2; t++) {
      paraFora(m, [px(t, 0, 0), px(t, 1, 0), px(t, 1, 1), px(t, 0, 1)], ce);
      paraFora(m, [py(0, t, 0), py(1, t, 0), py(1, t, 1), py(0, t, 1)], ce);
      paraFora(m, [pz(0, 0, t), pz(1, 0, t), pz(1, 1, t), pz(0, 1, t)], ce);
    }
    if (c > 1e-6) for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
      paraFora(m, [py(0, i, j), py(1, i, j), pz(1, i, j), pz(0, i, j)], ce);
      paraFora(m, [px(i, 0, j), px(i, 1, j), pz(i, 1, j), pz(i, 0, j)], ce);
      paraFora(m, [px(i, j, 0), px(i, j, 1), py(i, j, 1), py(i, j, 0)], ce);
      for (t = 0; t < 2; t++) paraFora(m, [px(i, j, t), py(i, j, t), pz(i, j, t)], ce);
    }
    if (!semLinha) for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
      seg(m, [X[0], Y[i], Z[j]], [X[1], Y[i], Z[j]]); seg(m, [X[i], Y[0], Z[j]], [X[i], Y[1], Z[j]]); seg(m, [X[i], Y[j], Z[0]], [X[i], Y[j], Z[1]]);
    }
  }
  function area2(p) { var a = 0, i; for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; }
  function antihorario(p) { return area2(p) < 0 ? p.slice().reverse() : p.slice(); }
  /* triângulos de um polígono simples (corte de orelhas; perfil pequeno) */
  function orelhas(p) {
    var ix = p.map(function (_, i) { return i; }), out = [], guarda = 0;
    function lado(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    while (ix.length > 3 && guarda++ < 500) {
      var achou = false, i;
      for (i = 0; i < ix.length; i++) {
        var a = ix[(i + ix.length - 1) % ix.length], b = ix[i], c = ix[(i + 1) % ix.length];
        if (lado(p[a], p[b], p[c]) <= 1e-12) continue;
        var dentro = ix.some(function (k) { return k !== a && k !== b && k !== c && lado(p[a], p[b], p[k]) >= -1e-12 && lado(p[b], p[c], p[k]) >= -1e-12 && lado(p[c], p[a], p[k]) >= -1e-12; });
        if (dentro) continue;
        out.push([a, b, c]); ix.splice(i, 1); achou = true; break;
      }
      if (!achou) break;
    }
    if (ix.length === 3) out.push([ix[0], ix[1], ix[2]]);
    return out;
  }
  /* o vértice do perfil que é quina de verdade (> 25°): só dele sai linha */
  function quinas(p) {
    return p.map(function (q, i) {
      var a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length];
      var u = [q[0] - a[0], q[1] - a[1]], w = [b[0] - q[0], b[1] - q[1]], L = Math.sqrt((u[0] * u[0] + u[1] * u[1]) * (w[0] * w[0] + w[1] * w[1])) || 1;
      return (u[0] * w[0] + u[1] * w[1]) / L < 0.9;
    });
  }
  /* PERFIL CORRIDO por uma lista de estações: est[j](u, w) → ponto no espaço; fecha = volta ao começo */
  function corrido(m, perfil, est, fecha, op) {
    op = op || {};
    var p = antihorario(perfil), n = est.length, i, j, qn = op.semLinha ? null : quinas(p);
    for (j = 0; j < (fecha ? n : n - 1); j++) {
      var e0 = est[j], e1 = est[(j + 1) % n];
      for (i = 0; i < p.length; i++) {
        var a = p[i], b = p[(i + 1) % p.length];
        poligono(m, [e0(a[0], a[1]), e0(b[0], b[1]), e1(b[0], b[1]), e1(a[0], a[1])]);
        if (qn && qn[i]) seg(m, e0(a[0], a[1]), e1(a[0], a[1]));
      }
    }
    if (qn) for (j = 0; j < n; j++) {   /* a junta de cada canto (meia-esquadria) e o contorno das pontas */
      if (op.semJunta && (fecha || (j && j < n - 1))) continue;
      for (i = 0; i < p.length; i++) seg(m, est[j](p[i][0], p[i][1]), est[j](p[(i + 1) % p.length][0], p[(i + 1) % p.length][1]));
    }
    if (!fecha) {
      var tr = orelhas(p);
      tr.forEach(function (t) { poligono(m, [est[0](p[t[2]][0], p[t[2]][1]), est[0](p[t[1]][0], p[t[1]][1]), est[0](p[t[0]][0], p[t[0]][1])]); });
      tr.forEach(function (t) { poligono(m, [est[n - 1](p[t[0]][0], p[t[0]][1]), est[n - 1](p[t[1]][0], p[t[1]][1]), est[n - 1](p[t[2]][0], p[t[2]][1])]); });
    }
  }
  /* QUADRO: o perfil (u = para fora da abertura, w = z) corrido em volta do retângulo, com meia-esquadria.
     lados 4 = janela (fechado); 3 = porta (dois montantes e a travessa de cima, do piso y0) */
  function quadro(m, r, perfil, lados, op) {
    var est = lados === 3 ? [
      function (u, w) { return [r.x0 - u, r.y0, w]; }, function (u, w) { return [r.x0 - u, r.y1 + u, w]; },
      function (u, w) { return [r.x1 + u, r.y1 + u, w]; }, function (u, w) { return [r.x1 + u, r.y0, w]; }] : [
      function (u, w) { return [r.x0 - u, r.y0 - u, w]; }, function (u, w) { return [r.x0 - u, r.y1 + u, w]; },
      function (u, w) { return [r.x1 + u, r.y1 + u, w]; }, function (u, w) { return [r.x1 + u, r.y0 - u, w]; }];
    corrido(m, perfil, est, lados !== 3, op);
  }
  /* prisma: polígono nas outras duas coordenadas (x: y,z · y: z,x · z: x,y) corrido de a até b */
  function prisma(m, poli, eixo, a, b, op) {
    if (b < a) { var t = a; a = b; b = t; }
    function em(q) { return eixo === "x" ? function (u, w) { return [q, u, w]; } : eixo === "y" ? function (u, w) { return [w, q, u]; } : function (u, w) { return [u, w, q]; }; }
    corrido(m, poli, [em(a), em(b)], false, op);
  }
  var EIXOS = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
  function base(a) {   /* e1 × e2 = a */
    var t = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = cruz(t, a), L = Math.sqrt(esc(e1, e1)) || 1; e1 = [e1[0] / L, e1[1] / L, e1[2] / L];
    return [e1, cruz(a, e1)];
  }
  /* torno: perfil [[raio, altura]…] girado no eixo (d = ±1), liso em volta e com quina entre as faixas */
  function torno(m, o, eixo, d, perfil, n, comAro) {
    var a = EIXOS[eixo].map(function (q) { return q * (d < 0 ? -1 : 1); }), B = base(a), k, j;
    function p(r, h, i) { var t = 2 * Math.PI * i / n, c = Math.cos(t) * r, s = Math.sin(t) * r; return [o[0] + a[0] * h + B[0][0] * c + B[1][0] * s, o[1] + a[1] * h + B[0][1] * c + B[1][1] * s, o[2] + a[2] * h + B[0][2] * c + B[1][2] * s]; }
    for (k = 0; k + 1 < perfil.length; k++) {
      var A = perfil[k], C = perfil[k + 1], i0 = m.v.length / 3;
      for (j = 0; j < n; j++) pv(m, p(A[0], A[1], j));
      for (j = 0; j < n; j++) pv(m, p(C[0], C[1], j));
      for (j = 0; j < n; j++) { var q = (j + 1) % n; if (A[0] > 1e-6) m.f.push(i0 + j, i0 + q, i0 + n + q); if (C[0] > 1e-6) m.f.push(i0 + j, i0 + n + q, i0 + n + j); }
    }
    if (comAro != null) for (j = 0; j < n; j++) seg(m, p(perfil[comAro][0], perfil[comAro][1], j), p(perfil[comAro][0], perfil[comAro][1], j + 1));
  }
  /* tubo de raio r (ou oval: ra na vertical) por um caminho de pontos; pontas planas */
  function tubo(m, pts, r, ra, n) {
    var aneis = [], i, j;
    for (i = 0; i < pts.length; i++) {
      var t = sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]), L = Math.sqrt(esc(t, t)) || 1; t = [t[0] / L, t[1] / L, t[2] / L];
      var B = base(t), an = [];   /* e1 fica na horizontal, e2 na vertical: a alavanca é mais alta que funda */
      for (j = 0; j < n; j++) { var g = 2 * Math.PI * j / n, c = Math.cos(g) * r, s = Math.sin(g) * ra; an.push([pts[i][0] + B[0][0] * c + B[1][0] * s, pts[i][1] + B[0][1] * c + B[1][1] * s, pts[i][2] + B[0][2] * c + B[1][2] * s]); }
      aneis.push(an);
    }
    var i0 = m.v.length / 3; aneis.forEach(function (an) { an.forEach(function (q) { pv(m, q); }); });
    for (i = 0; i + 1 < aneis.length; i++) for (j = 0; j < n; j++) { var q2 = (j + 1) % n; m.f.push(i0 + i * n + j, i0 + i * n + q2, i0 + (i + 1) * n + q2, i0 + i * n + j, i0 + (i + 1) * n + q2, i0 + (i + 1) * n + j); }
    poligono(m, aneis[0].slice().reverse()); poligono(m, aneis[aneis.length - 1]);
  }
  /* `op.trato` diz o que a tela faz com o material da peça: "deitado" = a madeira com o veio no comprimento da palheta; "fresta" = o fundo do vão entre palhetas e
     entre ripas, que na peça de verdade fica na sombra. Sem o fundo escuro a porta ripada parecia lisa e a veneziana branca, uma chapa */
  function solido(id, nome, material, parte, m, op) {
    var s = { id: id, nome: nome, forma: "malha", x: 0, y: 0, z: 0, v: m.v, f: m.f, suave: true, linhas: m.l, material: material, cor: "", esq: true };
    if (parte) s.parte = parte;
    if (op) Object.keys(op).forEach(function (k) { s[k] = op[k]; });
    return s;
  }

  /* --------------------------------------------------- peças de madeira */
  var CROMADO = "Metal cromado", BORRACHA = "Borracha preta";
  /* batente com encosto (a folha entra no rebaixo de quem abre) e as guarnições dos dois lados */
  function batenteMadeira(m, L, H, B, E, ef, s, G, ge) {
    var enc = 0.012, zf = E / 2, zr = E / 2 - ef - 0.003, q = 0.0015;
    var pf = [[0, zf], [B, zf], [B, -zf], [-enc + q, -zf], [-enc, -zf + q], [-enc, zr - q], [-enc + q, zr], [0, zr]];
    quadro(m, { x0: -L / 2, x1: L / 2, y0: 0, y1: H }, pf.map(function (p) { return [p[0], p[1] * s]; }), 3, { semJunta: true });
    [1, -1].forEach(function (d) {
      var a = 0.006, z = E / 2;
      quadro(m, { x0: -L / 2, x1: L / 2, y0: 0, y1: H }, [[a, z], [a + G, z], [a + G, z + ge * 0.75], [a + G - 0.004, z + ge], [a + 0.013, z + ge], [a + 0.009, z + ge * 0.7], [a + 0.002, z + ge * 0.55], [a, z + ge * 0.35]].map(function (p) { return [p[0], p[1] * d]; }), 3);
    });
  }
  function dobradicas(m, xh, H, zf, s, m1) {
    [0.20, H / 2, H - 0.20].forEach(function (y) {
      torno(m, [xh, y - 0.044, zf + s * 0.004], "y", 1, [[0, 0], [0.006, 0], [0.006, 0.0285], [0.0053, 0.0285], [0.0053, 0.0295], [0.006, 0.0295], [0.006, 0.0585], [0.0053, 0.0585], [0.0053, 0.0595], [0.006, 0.0595], [0.006, 0.088], [0, 0.088]], 10);
      caixa(m, xh, xh + m1 * 0.0022, y - 0.044, y + 0.044, zf - s * 0.030, zf + s * 0.002, 0, true);   /* a aba no batente: aparece com a porta aberta */
    });
  }
  /* maçaneta de alavanca com rosetas, nas duas faces. dir = para onde a alavanca aponta (a dobradiça) */
  function macaneta(m, xm, ym, zA, zB, dir) {
    [[Math.max(zA, zB), 1], [Math.min(zA, zB), -1]].forEach(function (f) {
      var z = f[0], d = f[1], R = 0.026;
      torno(m, [xm, ym, z], "z", d, [[0, 0], [R, 0], [R, 0.005], [R - 0.003, 0.008], [0, 0.008]], 20, 2);
      torno(m, [xm, ym, z + d * 0.008], "z", d, [[0.0095, 0], [0.0085, 0.028]], 10);
      tubo(m, [[xm - dir * 0.010, ym, z + d * 0.044], [xm + dir * 0.004, ym, z + d * 0.045], [xm + dir * 0.060, ym, z + d * 0.047], [xm + dir * 0.112, ym, z + d * 0.045], [xm + dir * 0.124, ym, z + d * 0.041]], 0.0065, 0.0095, 8);
      torno(m, [xm, ym - 0.066, z], "z", d, [[0, 0], [R, 0], [R, 0.004], [R - 0.003, 0.007], [0, 0.007]], 20, 2);
      torno(m, [xm, ym - 0.063, z + d * 0.007], "z", d, [[0.0082, 0], [0.0082, 0.002], [0, 0.002]], 10, 1);
      caixa(m, xm - 0.0035, xm + 0.0035, ym - 0.082, ym - 0.066, z + d * 0.0068, z + d * 0.009, 0, true);
    });
  }
  function testeira(m, x, ym, z0, z1, d) { var zc = (z0 + z1) / 2; caixa(m, x, x + d * 0.0014, ym - 0.115, ym + 0.055, zc - 0.011, zc + 0.011, 0, true); }

  /* PALHETAS de veneziana na abertura `r`: a testa em pé (o que se vê de frente) e a face de cima caindo para o lado d, que é o de fora. A metade de trás dessa face,
     onde uma palheta entra por baixo da outra, vai em `fr`, na sombra. t = a altura da testa. As linhas são só as da testa: com o contorno inteiro de cada
     palheta a janela virava um bloco preto de longe */
  function palhetas(m, fr, r, zc, esp, d, passo, t) {
    var np = Math.max(2, Math.round((r.y1 - r.y0) / passo)), pa = (r.y1 - r.y0) / np, a = zc + d * esp / 2, b = zc - d * esp / 2, g = b - a, e = Math.min(0.007, pa * 0.2), k;
    for (k = 0; k < np; k++) {
      var y = r.y0 + k * pa, yt = y + Math.min(t, pa * 0.4), ya = Math.min(y + pa + e, r.y1), A = [yt, a + g * 0.04], B = [ya, b];
      prisma(m, [[y, a], [yt - 0.0012, a], A, B, [ya - e, b], [y, a + g * 0.16]], "x", r.x0 - 0.001, r.x1 + 0.001, { semLinha: true });
      seg(m, [r.x0, y, a], [r.x1, y, a]); seg(m, [r.x0, yt, a], [r.x1, yt, a]);
      if (k + 1 === np) break;
      var p = [A[0] + (B[0] - A[0]) * 0.5 + 0.0012, A[1] + (B[1] - A[1]) * 0.5], w = [B[0] - (B[0] - A[0]) * 0.03 + 0.0012, B[1] - (B[1] - A[1]) * 0.03], q = [[r.x0, p[0], p[1]], [r.x1, p[0], p[1]], [r.x1, w[0], w[1]], [r.x0, w[0], w[1]]];
      poligono(fr, d > 0 ? q : q.reverse());
    }
  }
  /* FOLHA DE MADEIRA. r = { x0, x1, y0, y1, z0, z1, fora = o lado da chuva na veneziana (na porta, o contrário do lado para onde ela abre) }; mod: 0 lisa · 1 frisada · 2 almofadada · 3 com vidro · 4 veneziana · 5 ripada */
  var MODELOS = ["Lisa", "Frisada", "Almofadada", "Com vidro", "Veneziana", "Ripada"];
  /* `x` = { palheta, fresta }: as malhas do que não leva o material da folha como ele é (ver `solido`) */
  function folhaMadeira(m, vidro, x, r, mod) {
    var X0 = r.x0, X1 = r.x1, Y0 = r.y0, Y1 = r.y1, Z0 = Math.min(r.z0, r.z1), Z1 = Math.max(r.z0, r.z1), zc = (Z0 + Z1) / 2, W = X1 - X0, H = Y1 - Y0, i;
    var c = 0.0015, mt = Math.min(0.11, W * 0.2);
    if (mod === 1) {   /* frisos horizontais: a alma mais fina atrás do rasgo em V */
      var n = 5, h = H / n;
      caixa(m, X0, X1, Y0, Y1, Z0 + 0.0032, Z1 - 0.0032, 0, true);
      for (i = 0; i < n; i++) caixa(m, X0, X1, Y0 + i * h + (i ? 0.0025 : 0), Y0 + (i + 1) * h - (i < n - 1 ? 0.0025 : 0), Z0, Z1, 0.003);
      return;
    }
    if (mod === 5) {   /* ripas em pé de 3,5 cm, com vão de 1,5 cm e o fundo na sombra */
      var nr = Math.max(4, Math.round((W + 0.015) / 0.05)), wr = (W + 0.015) / nr;
      caixa(x.fresta, X0 + 0.001, X1 - 0.001, Y0 + 0.001, Y1 - 0.001, Z0 + 0.009, Z1 - 0.009, 0, true);
      for (i = 0; i < nr; i++) caixa(m, X0 + i * wr, X0 + (i + 1) * wr - 0.015, Y0, Y1, Z0, Z1, 0.002);
      return;
    }
    if (mod === 2 || mod === 3 || mod === 4) {
      var tb = Math.min(0.20, H * 0.1), tt = mt, ym = Y0 + 0.98;   /* travessa de baixo, de cima e a do meio (na altura da fechadura) */
      caixa(m, X0, X0 + mt, Y0, Y1, Z0, Z1, c); caixa(m, X1 - mt, X1, Y0, Y1, Z0, Z1, c);
      caixa(m, X0 + mt, X1 - mt, Y0, Y0 + tb, Z0, Z1, c); caixa(m, X0 + mt, X1 - mt, Y1 - tt, Y1, Z0, Z1, c);
      if (mod !== 4 || H > 1.7) caixa(m, X0 + mt, X1 - mt, ym - 0.07, ym + 0.07, Z0, Z1, c);
      var x0 = X0 + mt, x1 = X1 - mt, vaos = [[Y0 + tb, ym - 0.07], [ym + 0.07, Y1 - tt]];
      if (mod === 4 && !(H > 1.7)) vaos = [[Y0 + tb, Y1 - tt]];
      if (mod === 4) {   /* palhetas inclinadas, a água escorre para fora */
        vaos.forEach(function (v) {
          palhetas(x.palheta, x.fresta, { x0: x0, x1: x1, y0: v[0], y1: v[1] }, zc, Z1 - Z0 - 0.006, r.fora < 0 ? -1 : 1, 0.044, 0.010);
        });
        return;
      }
      vaos.forEach(function (v, iv) {
        if (mod === 3 && iv === 1) {   /* vidro com baguete dos dois lados */
          caixa(vidro, x0, x1, v[0], v[1], zc - 0.002, zc + 0.002, 0);
          [1, -1].forEach(function (d) {
            var z = d > 0 ? Z1 : Z0;
            quadro(m, { x0: x0 + 0.014, x1: x1 - 0.014, y0: v[0] + 0.014, y1: v[1] - 0.014 }, [[0, zc + d * 0.002], [0.014, zc + d * 0.002], [0.014, z - d * 0.003], [0.009, z - d * 0.003]], 4);
          });
          return;
        }
        var col = x1 - x0 > 0.42 ? 2 : 1, w = (x1 - x0 - (col - 1) * 0.08) / col, k;
        if (col === 2) caixa(m, x0 + w, x0 + w + 0.08, v[0], v[1], Z0, Z1, c);
        for (k = 0; k < col; k++) almofada(m, x0 + k * (w + 0.08), x0 + k * (w + 0.08) + w, v[0], v[1], zc, 0.007, (Z1 - Z0) / 2 - 0.003, Math.min(0.045, w * 0.2));
      });
      return;
    }
    caixa(m, X0, X1, Y0, Y1, Z0, Z1, c);
  }
  /* almofada: chapa fina na borda, chanfro largo e o miolo saltado, igual nas duas faces */
  function almofada(m, x0, x1, y0, y1, zc, tb, tr, b) {
    var c = [(x0 + x1) / 2, (y0 + y1) / 2, zc];
    function q(d, e) { return [[x0 + d, y0 + d, e], [x1 - d, y0 + d, e], [x1 - d, y1 - d, e], [x0 + d, y1 - d, e]]; }
    [1, -1].forEach(function (d) {
      var A = q(0, zc + d * tb), P = q(b * 0.25, zc + d * tb), C = q(b, zc + d * tr), i;
      for (i = 0; i < 4; i++) { var j = (i + 1) % 4; paraFora(m, [A[i], A[j], P[j], P[i]], c); paraFora(m, [P[i], P[j], C[j], C[i]], c); seg(m, C[i], C[j]); seg(m, P[i], P[j]); }
      paraFora(m, C, c);
    });
    var F = q(0, zc + tb), T = q(0, zc - tb), k; for (k = 0; k < 4; k++) paraFora(m, [F[k], F[(k + 1) % 4], T[(k + 1) % 4], T[k]], c);
  }

  /* -------------------------------------------------- peças de alumínio */
  /* marco com canais (um por plano de folha), D = profundidade; ret = a luz do marco, M = a largura do perfil */
  function marcoCanais(m, r, M, D, planos, lados) {
    var a = 0.0022, pr = 0.014, p = [[M, -D / 2], [0, -D / 2]], w = D / planos, k;
    for (k = 0; k < planos; k++) {
      var z0 = -D / 2 + k * w + (k ? a / 2 : a), z1 = -D / 2 + (k + 1) * w - (k < planos - 1 ? a / 2 : a);
      p.push([0, z0], [pr, z0], [pr, z1], [0, z1]);
    }
    p.push([0, D / 2], [M, D / 2]);
    quadro(m, r, p, lados);
  }
  /* folha de alumínio com vidro: o quadro (perfil com aba), a borracha dos dois lados e o vidro */
  function folhaVidro(al, bo, vi, r, pf, zc, esp, ev, op) {
    op = op || {};
    var e = esp / 2, g = 0.0025, rr = { x0: r.x0 + pf, x1: r.x1 - pf, y0: r.y0 + (op.baixo || pf), y1: r.y1 - pf };
    quadro(al, { x0: r.x0 + pf, x1: r.x1 - pf, y0: r.y0 + pf, y1: r.y1 - pf }, [[0, zc - e + 0.002], [0.002, zc - e], [pf - 0.0008, zc - e], [pf, zc - e + 0.0008], [pf, zc + e - 0.0008], [pf - 0.0008, zc + e], [0.002, zc + e], [0, zc + e - 0.002]], 4);
    if (op.baixo > pf) caixa(al, r.x0 + pf, r.x1 - pf, r.y0 + pf - 0.001, r.y0 + op.baixo, zc - e + 0.001, zc + e - 0.001, 0.0008);
    if (op.meio) caixa(al, r.x0 + pf, r.x1 - pf, op.meio - pf / 2, op.meio + pf / 2, zc - e + 0.001, zc + e - 0.001, 0.0008);
    [1, -1].forEach(function (d) { quadro(bo, { x0: rr.x0 + g, x1: rr.x1 - g, y0: rr.y0 + g, y1: rr.y1 - g }, [[0, zc + d * ev / 2], [g, zc + d * ev / 2], [g, zc + d * (ev / 2 + 0.003)], [0, zc + d * (ev / 2 + 0.002)]], 4, { semLinha: true }); });
    caixa(vi, rr.x0, rr.x1, rr.y0, rr.y1, zc - ev / 2, zc + ev / 2, 0);
    return rr;
  }
  /* concha embutida (puxador de folha de correr) */
  function concha(m, bo, x, y, z, d, h) {
    caixa(m, x - 0.013, x + 0.013, y - h / 2, y + h / 2, z, z + d * 0.003, 0.0008);
    caixa(bo, x - 0.008, x + 0.008, y - h / 2 + 0.010, y + h / 2 - 0.010, z + d * 0.0026, z + d * 0.0034, 0, true);
  }
  /* fecho central da janela de correr: base e a língua */
  function fecho(m, x, y, z, d) {
    caixa(m, x - 0.011, x + 0.011, y - 0.035, y + 0.035, z, z + d * 0.007, 0.0015);
    caixa(m, x - 0.007, x + 0.007, y - 0.006, y + 0.026, z + d * 0.007, z + d * 0.016, 0.002);
  }
  /* peitoril de granito: atravessa a parede, cai 3 % para fora e passa dela com a pingadeira (rasgo por baixo) */
  function peitoril(m, L, yp, E, fora) {   /* fora = de que lado da parede ele pinga (+1 = z+, o de sempre) */
    var zi = -E / 2 - 0.012, ze = E / 2 + 0.030, t = 0.020, a = 0.003, b = a - (ze - zi) * 0.012, d = fora < 0 ? -1 : 1;
    prisma(m, [[yp - t, zi], [yp + a - 0.001, zi], [yp + a, zi + 0.001], [yp + b, ze - 0.002], [yp + b - 0.002, ze], [yp - t, ze], [yp - t, ze - 0.010], [yp - t + 0.005, ze - 0.010], [yp - t + 0.005, ze - 0.016], [yp - t, ze - 0.016]].map(function (q) { return [q[0], q[1] * d]; }), "x", -L / 2 - 0.02, L / 2 + 0.02);
  }

  /* a folha de madeira inteira na lista de sólidos: a folha e o que ela tiver de vidro, palheta e fresta. mais(malha) = o que soma nela (mata-junta) */
  function folhaDePau(out, p, id, nome, mf, parte, r, mod, mais) {
    var f = nova(), v = nova(), x = { palheta: nova(), fresta: nova() }, d = nome.replace(/^Folha/, "da folha");
    folhaMadeira(f, v, x, r, mod); if (mais) mais(f);
    out.push(solido(id, nome, mf, parte, f));
    if (v.f.length) out.push(solido("v" + id, "Vidro " + d, txtMat(p.Material_vidro, "Vidro"), parte, v));
    if (x.palheta.f.length) out.push(solido("p" + id, "Palhetas " + d, mf, parte, x.palheta, { trato: "deitado" }));
    if (x.fresta.f.length) out.push(solido("s" + id, "Fundo " + d, mf, parte, x.fresta, { trato: "fresta" }));
  }

  /* ------------------------------------------------------- AS PEÇAS */
  function n(v, d) { v = +v; return isFinite(v) ? v : d; }
  function sinal(v) { return +v < 0 ? -1 : 1; }
  function txtMat(v, d) { v = String(v == null ? "" : v).trim(); return v || d; }
  var PECAS = {
    "ra-porta-giro": function (p) {
      var L = n(p.Largura, 0.8), H = n(p.Altura, 2.1), ef = n(p.Espessura_folha, 0.035), B = n(p.Batente, 0.05), E = n(p.Espessura_parede, 0.15), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao);
      var mod = Math.round(n(p.Modelo_folha, 0)), mb = txtMat(p.Material_batente, "Madeira"), mf = txtMat(p.Material_folha, "Madeira"), zA = s * E / 2, zB = s * (E / 2 - ef);
      var b = nova(), d = nova(), a = nova(), out;
      batenteMadeira(b, L, H, B, E, ef, s, n(p.Guarnicao_larg, B), n(p.Guarnicao_esp, 0.012));
      dobradicas(d, -k * (L / 2 - 0.003), H, zA, s, -k);
      var mt = mod >= 2 && mod <= 4 ? Math.min(0.11, L * 0.2) / 2 : 0.065;
      macaneta(a, k * (L / 2 - 0.003 - mt), 1.05, zA, zB, -k); testeira(a, k * (L / 2 - 0.003), 1.05, zA, zB, k);
      out = [solido("be", "Batente e guarnição", mb, "", b)];
      folhaDePau(out, p, "fo", "Folha", mf, "folha", { x0: -L / 2 + 0.003, x1: L / 2 - 0.003, y0: 0.008, y1: H - 0.004, z0: zA, z1: zB, fora: -s }, mod);
      return out.concat([solido("dob0", "Dobradiças", CROMADO, "", d), solido("ma", "Maçaneta e fechadura", CROMADO, "folha", a)]);
    },
    "ra-porta-giro-2f": function (p) {
      var L = n(p.Largura, 1.4), H = n(p.Altura, 2.1), ef = n(p.Espessura_folha, 0.035), B = n(p.Batente, 0.05), E = n(p.Espessura_parede, 0.15), s = simnao(p.Abre_para_fora) ? 1 : -1;
      var mod = Math.round(n(p.Modelo_folha, 0)), mb = txtMat(p.Material_batente, "Madeira"), mf = txtMat(p.Material_folha, "Madeira"), zA = s * E / 2, zB = s * (E / 2 - ef), out, b = nova(), d = nova();
      batenteMadeira(b, L, H, B, E, ef, s, n(p.Guarnicao_larg, B), n(p.Guarnicao_esp, 0.012));
      dobradicas(d, -L / 2 + 0.003, H, zA, s, -1); dobradicas(d, L / 2 - 0.003, H, zA, s, 1);
      out = [solido("be", "Batente e guarnição", mb, "", b), solido("dobe0", "Dobradiças", CROMADO, "", d)];
      [["fe", "folha_e", "esquerda", -1, "mae"], ["fd", "folha_d", "direita", 1, "mad"]].forEach(function (c) {
        var a = nova(), k = c[3], x0 = k < 0 ? -L / 2 + 0.003 : 0.0015, x1 = k < 0 ? -0.0015 : L / 2 - 0.003, W = x1 - x0;
        folhaDePau(out, p, c[0], "Folha " + c[2], mf, c[1], { x0: x0, x1: x1, y0: 0.008, y1: H - 0.004, z0: zA, z1: zB, fora: -s }, mod, k < 0 ? function (f) { caixa(f, -0.020, 0.020, 0.008, H - 0.004, zA, zA + s * 0.010, 0.002); } : null);   /* mata-junta */
        var mt = mod >= 2 && mod <= 4 ? Math.min(0.11, W * 0.2) / 2 : 0.065;
        macaneta(a, k * (0.0015 + mt), 1.05, zA + (k < 0 ? 0 : 0), zB, k);
        out.push(solido(c[4], "Maçaneta da folha " + c[2], CROMADO, c[1], a));
      });
      return out;
    },
    "ra-porta-correr": function (p) {
      var L = n(p.Largura, 1.6), H = n(p.Altura, 2.1), M = n(p.Marco, 0.05), pf = Math.max(0.03, n(p.Perfil_folha, 0.04)), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), D = 0.096, zt = D / 4, esp = 0.030;
      var mm = txtMat(p.Material_marco, "Alumínio"), mf = txtMat(p.Material_folha, "Vidro"), a = nova(), out;
      marcoCanais(a, { x0: -L / 2 + M, x1: L / 2 - M, y0: 0, y1: H - M }, M, D, 2, 3);
      trilho(a, L - 2 * M, 0, D, 2);
      out = [solido("me", "Marco e trilho", mm, "", a)];
      var wf = (L - 2 * M) / 2 + 0.04 - 0.012;
      [["f1", "folha1", -k, s], ["f2", "", k, -s]].forEach(function (c, i) {
        var al = nova(), bo = nova(), vi = nova(), fe = nova(), xc = c[2] * (L - 2 * M) / 4, zc = c[3] * zt, r;
        xc = c[2] * ((L - 2 * M) / 2 - wf / 2 + 0.010);
        r = { x0: xc - wf / 2, x1: xc + wf / 2, y0: 0.014, y1: H - M + 0.010 };
        folhaVidro(al, bo, vi, r, pf, zc, esp, 0.006, { baixo: pf + 0.035 });
        [1, -1].forEach(function (d) { concha(fe, bo, c[2] > 0 ? r.x1 - pf / 2 - 0.004 : r.x0 + pf / 2 + 0.004, 1.02, zc + d * esp / 2, d, 0.17); });
        out.push(solido(c[0], "Folha " + (i + 1) + " (vidro)", mf, c[1], vi), solido("pe" + (i + 1), "Quadro da folha " + (i + 1), mm, c[1], al), solido("bo" + (i + 1), "Borracha da folha " + (i + 1), BORRACHA, c[1], bo), solido("pu" + (i + 1), "Puxador da folha " + (i + 1), CROMADO, c[1], fe));
      });
      return out;
    },
    "ra-janela-correr": function (p) {
      var L = n(p.Largura, 1.2), H = n(p.Altura, 1), y = n(p.Peitoril, 1.1), M = n(p.Marco, 0.045), E = n(p.Espessura_parede, 0.15), pf = Math.max(0.025, n(p.Perfil_folha, 0.03)) + 0.006, s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), D = 0.078, esp = 0.024, zt = D / 4;
      var mm = txtMat(p.Material_marco, "Alumínio"), mv = txtMat(p.Material_vidro, "Vidro"), a = nova(), out;
      marcoCanais(a, { x0: -L / 2 + M, x1: L / 2 - M, y0: y + M, y1: y + H - M }, M, D, 2, 4);
      out = [solido("mi", "Marco com trilhos", mm, "", a)];
      var li = L - 2 * M, wf = li / 2 + pf / 2 + 0.010;
      [["v1", "folha1", -k, s], ["v2", "", k, -s]].forEach(function (c, i) {
        var al = nova(), bo = nova(), vi = nova(), zc = c[3] * zt, xe = c[2] * (li / 2 + 0.010), r = { x0: Math.min(xe, xe - c[2] * wf), x1: Math.max(xe, xe - c[2] * wf), y0: y + M - 0.010, y1: y + H - M + 0.010 };
        folhaVidro(al, bo, vi, r, pf, zc, esp, 0.004);
        out.push(solido(c[0], "Folha " + (i + 1) + " (vidro)", mv, c[1], vi), solido("fe" + (i + 1), "Quadro da folha " + (i + 1), mm, c[1], al), solido("bo" + (i + 1), "Borracha da folha " + (i + 1), BORRACHA, c[1], bo));
        if (c[3] < 0) { var fc = nova(); fecho(fc, 0, y + H / 2, zc - esp / 2, -1); out.push(solido("fc", "Fecho", CROMADO, c[1], fc)); }   /* na folha de dentro */
      });
      if (simnao(p.Com_pingadeira)) { var g = nova(); peitoril(g, L, y, E); out.push(solido("pi", "Peitoril com pingadeira", "Granito", "", g)); }
      return out;
    },
    "ra-janela-basculante": function (p) {
      var L = n(p.Largura, 0.6), H = n(p.Altura, 0.6), y = n(p.Peitoril, 1.5), M = n(p.Marco, 0.04), E = n(p.Espessura_parede, 0.15), pf = Math.max(0.02, n(p.Perfil_folha, 0.025)), D = 0.062, esp = 0.022;
      var mm = txtMat(p.Material_marco, "Alumínio"), mv = txtMat(p.Material_vidro, "Vidro"), a = nova(), out, hb = (H - 2 * M) / 2, fc = nova();
      quadro(a, { x0: -L / 2 + M, x1: L / 2 - M, y0: y + M, y1: y + H - M }, [[0, -D / 2], [M, -D / 2], [M, D / 2], [0, D / 2], [0, D / 2 - 0.0025], [0.010, D / 2 - 0.0025], [0.010, esp / 2 + 0.002], [-0.006, esp / 2 + 0.002], [-0.006, esp / 2 - 0.0005], [0.010, esp / 2 - 0.0005], [0.010, -D / 2 + 0.0025], [0, -D / 2 + 0.0025]], 4);
      caixa(a, -L / 2 + M - 0.002, L / 2 - M + 0.002, y + H / 2 - 0.006, y + H / 2 + 0.006, -D / 2 + 0.006, D / 2 - 0.006, 0.001);
      out = [solido("mi", "Marco", mm, "", a)];
      [["v1", "folha_inf", y + M], ["v2", "folha_sup", y + H / 2]].forEach(function (c, i) {
        var al = nova(), bo = nova(), vi = nova(), r = { x0: -L / 2 + M + 0.002, x1: L / 2 - M - 0.002, y0: c[2] + (i ? 0.007 : 0.002), y1: c[2] + hb - (i ? 0.002 : 0.007) };
        folhaVidro(al, bo, vi, r, pf, -0.002, esp, 0.004);
        out.push(solido(c[0], "Folha " + (i ? "superior" : "inferior") + " (vidro)", mv, c[1], vi), solido("be" + (i + 1), "Quadro da folha " + (i ? "superior" : "inferior"), mm, c[1], al), solido("bo" + (i + 1), "Borracha da folha " + (i ? "superior" : "inferior"), BORRACHA, c[1], bo));
      });
      /* alavanca da haste, no lado de dentro (−Z) */
      caixa(fc, L / 2 - M - 0.020, L / 2 - M - 0.004, y + H / 2 - 0.045, y + H / 2 + 0.030, -D / 2 - 0.006, -D / 2 + 0.004, 0.0015);
      tubo(fc, [[L / 2 - M - 0.012, y + H / 2 + 0.010, -D / 2 - 0.004], [L / 2 - M - 0.012, y + H / 2 - 0.020, -D / 2 - 0.018], [L / 2 - M - 0.012, y + H / 2 - 0.075, -D / 2 - 0.022]], 0.004, 0.006, 8);
      out.push(solido("fe", "Alavanca", CROMADO, "", fc));
      /* a basculante de sempre não tem pingadeira nas peças dela: o corte executivo (js/arqmodelo.js) e a conta não a mostram, então o 3D também não inventa uma */
      if (simnao(p.Com_pingadeira)) { var g = nova(); peitoril(g, L, y, E); out.push(solido("pi", "Peitoril com pingadeira", "Granito", "", g)); }
      return out;
    }
  };
  /* trilho de piso: chapa com um friso por folha */
  function trilho(m, L, y, D, planos) {
    var w = D / planos, k; caixa(m, -L / 2, L / 2, y, y + 0.006, -D / 2, D / 2, 0.001);
    for (k = 0; k < planos; k++) { var z = -D / 2 + (k + 0.5) * w; caixa(m, -L / 2, L / 2, y + 0.006, y + 0.015, z - 0.002, z + 0.002, 0.0008); }
  }
  function simnao(v) { return v === true || v === 1 || v === "1" || /^(sim|true)$/i.test(String(v)); }

  /* ------------------------------------------------ a peça da família */
  var assinaturas = {};
  function assinatura(fam) { try { return JSON.stringify(fam.solidos); } catch (e) { return ""; } }
  function biblioteca() { return global.FamiliasRA || (typeof require === "function" ? (function () { try { return require("./familiasra.js"); } catch (e) { return null; } })() : null); }
  /* o que a biblioteca tem (e já teve) para o id: { sol: { texto: 1 }, partes: { texto: 1 }, hoje: as partes de hoje } */
  function daBiblioteca(id) {
    if (assinaturas[id]) return assinaturas[id];
    var RA = biblioteca(), b = RA && RA.obter ? RA.obter(id, true) : null, g = { sol: {}, partes: {}, hoje: null, temParam: {} };
    if (!b) return g;
    g.sol[assinatura(b)] = 1; g.hoje = b.partesMoveis || null;
    var L = RA.legado ? RA.legado(id) : null;
    if (L) { L.solidos.forEach(function (t) { g.sol[t] = 1; }); L.partes.forEach(function (t) { g.partes[t] = 1; }); }
    return (assinaturas[id] = g);
  }
  function candidatos(fam) { return [fam.esquadria, fam.id, fam.mob, fam.famBase].filter(function (x) { return x && PECAS[x]; }); }
  function serve(fam) {
    if (!fam || (fam.categoria !== "porta" && fam.categoria !== "janela") || fam.geometria) return "";
    var ids = candidatos(fam); if (!ids.length) return "";
    var meu = assinatura(fam);
    for (var i = 0; i < ids.length; i++) if (daBiblioteca(ids[i]).sol[meu]) return ids[i];
    return "";
  }
  /* a cópia da obra com as partes móveis de uma versão ANTERIOR da biblioteca → as de hoje, só com os sólidos que ela tem; null = deixar como está */
  function partesDeHoje(fam) {
    var id = serve(fam); if (!id) return null;
    var g = daBiblioteca(id), t; try { t = JSON.stringify(fam.partesMoveis); } catch (e) { return null; }
    if (!g.partes[t] || !g.hoje || t === JSON.stringify(g.hoje)) return null;
    var meus = {}; (fam.solidos || []).forEach(function (s) { meus[String(s.id)] = 1; });
    return JSON.parse(JSON.stringify(g.hoje)).map(function (p) { p.solidos = (p.solidos || []).filter(function (x) { return meus[String(x)]; }); return p; });
  }
  var guardado = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function f32(a) { return typeof Float32Array !== "undefined" ? new Float32Array(a) : a; }
  function solidos(av) {
    if (!av || !av.esquadria || !PECAS[av.esquadria]) return null;
    var g = guardado ? guardado.get(av) : av._esq; if (g) return g.solidos;
    var s;
    try { s = PECAS[av.esquadria](av.valores || {}); } catch (e) { s = null; }
    if (s) s = s.filter(function (q) { return q.f.length; });
    if (!s || !s.length || s.some(function (q) { return q.v.some(function (x) { return !isFinite(x); }); })) s = null;   /* medida impossível: fica a caixa da família */
    if (s) s.forEach(function (q) { q.linhas = f32(q.linhas); });
    g = { solidos: s, planta: null }; if (guardado) guardado.set(av, g); else av._esq = g;
    return s;
  }

  /* ------------------------------------------------------- A PLANTA */
  var ALTURA_CORTE = 1.21;   /* a altura usual do corte da planta; 1 cm acima de 1,20 para não cair em cima de uma face da peça */
  /* corta um sólido no plano y = h: os laços fechados em (x, z) */
  function cortar(s, h) {
    var segs = [], v = s.v, f = s.f, i, e;
    for (i = 0; i < f.length; i += 3) {
      var q = [], ix = [f[i], f[i + 1], f[i + 2]];
      for (e = 0; e < 3; e++) {
        var a = ix[e] * 3, b = ix[(e + 1) % 3] * 3, ya = v[a + 1] + s.y - h, yb = v[b + 1] + s.y - h;
        if ((ya > 0) === (yb > 0)) continue;
        var t = ya / (ya - yb); q.push([v[a] + (v[b] - v[a]) * t + s.x, v[a + 2] + (v[b + 2] - v[a + 2]) * t + s.z]);
      }
      if (q.length === 2 && (Math.abs(q[0][0] - q[1][0]) > 1e-7 || Math.abs(q[0][1] - q[1][1]) > 1e-7)) segs.push(q);
    }
    var K = function (p) { return Math.round(p[0] * 2e5) + "," + Math.round(p[1] * 2e5); }, no = {}, usado = [], lacos = [];
    segs.forEach(function (g, j) { [0, 1].forEach(function (w) { var k = K(g[w]); (no[k] = no[k] || []).push([j, w]); }); });
    segs.forEach(function (g, j) {
      if (usado[j]) return; usado[j] = 1;
      var l = [g[0], g[1]], ini = K(g[0]), guarda = 0;
      while (K(l[l.length - 1]) !== ini && guarda++ < 5000) {
        var prox = (no[K(l[l.length - 1])] || []).filter(function (c) { return !usado[c[0]]; })[0]; if (!prox) break;
        usado[prox[0]] = 1; l.push(segs[prox[0]][1 - prox[1]]);
      }
      if (l.length > 3 && K(l[l.length - 1]) === ini) { l.pop(); lacos.push(reto(l)); }
    });
    return lacos;
  }
  /* tira os pontos no meio de um trecho reto (a triangulação deixa) */
  function reto(l) {
    var o = l.filter(function (p, i) { var a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length]; return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) > 1e-8; });
    return o.length > 2 ? o : l;
  }
  /* a porta de FOLHA QUE GIRA em pé (giro, pivotante, temperado, corta-fogo): na planta a folha sai aberta, com o arco. A janela de abrir sai fechada */
  function deGiro(av) {
    return !(+(av.abertura || {}).peitoril > 0.05) && (av.partesMoveis || []).some(function (p) { return p.movimento === "rotacao" && p.eixoDir && Math.abs(p.eixoDir[1]) > 0.9; });
  }
  /* A PLANTA da peça FECHADA, em (x, z) local: porta de giro = o batente e a guarnição cortados (a folha aberta e o arco são do
     js/simboloporta.js, com a ferragem de `ferragemAberta`); correr e janela = tudo cortado à meia-altura da peça, que é como se
     desenha janela (cortada na altura da vista, a travessa de baixo cobriria a folha inteira) */
  function planta(av) {
    var s = solidos(av); if (!s) return null;
    var g = guardado ? guardado.get(av) : av._esq; if (g.planta) return g.planta;
    var ab = av.abertura || {}, y0 = +ab.peitoril || 0, h = y0 + (+ab.altura || 2.1) * (y0 > 0.05 ? 0.4 : 0.57), cortes = [], linhas = [], giro = deGiro(av);
    s.forEach(function (q) {
      if (q.material === BORRACHA || q.trato === "fresta" || (giro && q.parte)) return;
      if (ripada(av) && q.id === "fo") { var r = caixaDe(q); cortes.push({ pts: [[r[0], r[4]], [r[3], r[4]], [r[3], r[5]], [r[0], r[5]]], id: q.id, vidro: false }); return; }   /* cortada, a folha ripada vira 20 quadradinhos */
      if (q.id === "pi") {   /* o peitoril é visto de cima: as bordas de dentro e de fora */
        var b = caixaDe(q); linhas.push([b[0], b[4], b[3], b[4]], [b[0], b[5], b[3], b[5]], [b[0], b[4], b[0], b[5]], [b[3], b[4], b[3], b[5]]); return;
      }
      cortar(q, h).forEach(function (l) { cortes.push({ pts: l, id: q.id, vidro: /vidro/i.test(q.material) }); });
    });
    /* o trilho e o marco de baixo, vistos entre os montantes */
    if (!giro) { var L = +ab.largura || 0, D = 0; s.forEach(function (q) { if (/^(me|mi)$/.test(q.id)) { var b = caixaDe(q); D = Math.max(Math.abs(b[4]), Math.abs(b[5])); } }); if (L && D) [-D, 0, D].forEach(function (z) { linhas.push([-L / 2 + 0.02, z, L / 2 - 0.02, z]); }); }
    return (g.planta = { cortes: cortes, linhas: linhas, h: h });
  }
  /* A FERRAGEM DA FOLHA ABERTA, em (x, z) local: a maçaneta cortada na altura dela, o pino da dobradiça e, na folha de quadro (vidro, almofada, veneziana), o
     corte da própria folha. Tudo já girado na pose de aberta: cai em cima do retângulo da folha que o js/simboloporta.js desenha. */
  function girar(p, l) {
    var g = p.angulo * Math.PI / 180, c = Math.cos(g), s = Math.sin(g), e = p.eixoPonto;
    return l.map(function (q) { var x = q[0] - e[0], z = q[1] - e[2]; return [e[0] + x * c + z * s, e[2] - x * s + z * c]; });
  }
  function ripada(av) { return Math.round(+(av.valores || {}).Modelo_folha || 0) === 5; }
  /* a folha maciça (lisa, frisada, ripada) é o retângulo do símbolo; a de quadro (almofada, vidro, veneziana) e a de alumínio, vidro ou aço mostram o corte */
  function macica(av) { var m = (av.valores || {}).Modelo_folha; m = m == null ? (/^ra-porta-giro/.test(av.esquadria) ? 0 : 9) : Math.round(+m || 0); return m < 2 || m === 5; }
  function aberta(av) {
    var s = solidos(av); if (!s) return null;
    var g = guardado ? guardado.get(av) : av._esq; if (g.aberta) return g.aberta;
    var out = [], cheia = macica(av);
    (av.partesMoveis || []).forEach(function (p) {
      if (p.movimento !== "rotacao" || !p.eixoDir || Math.abs(p.eixoDir[1]) < 0.9) return;
      var e = p.eixoPonto, pino = [], i;
      for (i = 0; i < 8; i++) pino.push([e[0] + 0.0065 * Math.cos(i * Math.PI / 4), e[2] + 0.0065 * Math.sin(i * Math.PI / 4)]);
      out.push(pino);
      s.forEach(function (q) {
        if (q.parte !== p.id) return;
        if (/^ma/.test(q.id)) cortar(q, 1.052).forEach(function (l) { out.push(girar(p, l)); });   /* 2 mm fora do eixo: bem no eixo o corte cai nos vértices do pescoço e ele some */
        else if (q.material !== BORRACHA && !q.trato && !cheia) cortar(q, ALTURA_CORTE).forEach(function (l) { out.push(girar(p, l)); });
      });
    });
    return (g.aberta = out);
  }
  function caixaDe(s) {
    var b = [Infinity, Infinity, 0, -Infinity, Infinity, -Infinity], i;   /* x0, y0, –, x1, z0, z1 */
    for (i = 0; i < s.v.length; i += 3) { b[0] = Math.min(b[0], s.v[i]); b[3] = Math.max(b[3], s.v[i]); b[1] = Math.min(b[1], s.v[i + 1]); b[4] = Math.min(b[4], s.v[i + 2]); b[5] = Math.max(b[5], s.v[i + 2]); }
    return b;
  }

  /* OS MATERIAIS QUE A TROCA OFERECE, pela peça e pelo que está nela (24/12/2026). Propriedades oferecia a lista do mobiliário: tecido, couro e colchão para a folha da
     porta, e nem um alumínio. ⚠ Todo nome daqui tem o acabamento dele no 3D (ESQ_MAT, em js/bim.js): nome solto sai numa cor qualquer. O teste confere um por um */
  var MADEIRAS = ["Madeira", "Madeira clara", "Madeira freijó", "Madeira nogueira", "Madeira escura"], PINTADOS = ["Laca branca", "Laca grafite", "Aço pintado cinza"],
      ALUMINIOS = ["Alumínio", "Alumínio branco", "Alumínio preto", "Alumínio bronze"], VIDROS = ["Vidro", "Vidro temperado", "Vidro fumê", "Vidro verde", "Vidro jateado"],
      METAIS = ["Metal cromado", "Metal preto", "Latão"];
  function materiais(param, atual) {
    var p = String(param || "").toLowerCase(), a = String(atual || "").toLowerCase();
    if (/vidro/.test(p) || /vidro/.test(a)) return VIDROS.slice();
    if (/ferragem|puxador|trilho|ma[cç]aneta/.test(p)) return METAIS.concat(ALUMINIOS);
    if (/marco|perfil|persiana/.test(p)) return ALUMINIOS.concat(MADEIRAS, PINTADOS);
    return MADEIRAS.concat(PINTADOS, ALUMINIOS);
  }

  var EsquadriaReal = {
    materiais: materiais,
    serve: serve, partesDeHoje: partesDeHoje, solidos: solidos, planta: planta, aberta: aberta, cortar: cortar, MODELOS: MODELOS, PECAS: PECAS,
    _int: { nova: nova, caixa: caixa, quadro: quadro, prisma: prisma, torno: torno, tubo: tubo, solido: solido, marcoCanais: marcoCanais, folhaVidro: folhaVidro, palhetas: palhetas, folhaMadeira: folhaMadeira, folhaDePau: folhaDePau,
            batenteMadeira: batenteMadeira, dobradicas: dobradicas, macaneta: macaneta, testeira: testeira, concha: concha, fecho: fecho, peitoril: peitoril, trilho: trilho, n: n, sinal: sinal, txtMat: txtMat, simnao: simnao, CROMADO: CROMADO, BORRACHA: BORRACHA }
  };
  global.EsquadriaReal = EsquadriaReal;
  /* os modelos mais usados (24/12/2026, js/esquadriamodelos.js) entram na mesma tabela PECAS; no navegador o arquivo vem logo depois deste */
  if (typeof require === "function") { try { require("./esquadriamodelos.js"); } catch (eMod) { /* só as peças daqui */ } }
  if (typeof module !== "undefined" && module.exports) module.exports = EsquadriaReal;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
