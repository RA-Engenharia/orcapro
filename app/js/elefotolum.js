/* =====================================================================
 * elefotolum.js (EleFotoLum) — LUMINÁRIAS COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças elétricas no mesmo padrão das caixas de esgoto do catálogo, porque a prancha mostra o detalhe real delas.
 * O plafon era uma chapa com outra chapa em cima e, no de sobrepor, o corpo subia para dentro da laje; o spot era um cilindro com um disco preto.
 * Mesmo núcleo das outras peças (js/hidpecafoto.js).
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   As cotas gerais (lado, diâmetro, altura, nicho) vêm do TIPO da família, com a página do produto escrita nele. O que a página não cota foi medido na
 *   foto de frente do mesmo produto e vale como PROPORÇÃO: moldura do plafon (0,075 do diâmetro no redondo de sobrepor, 0,067 no quadrado, 0,10 nos de embutir,
 *   0,08 no painel 62 × 62), rasgos de ventilação, furo, anel e lente do spot, golas e furos do bocal, barras da arandela, janela e placa de LED do refletor.
 *   A espessura da aba de embutir (3,6 mm), as molas e a caixa da fonte acima do forro não aparecem cotadas em lugar nenhum: forma usual.
 *
 * SISTEMA: mm, a peça olhada de FRENTE. x para a direita, y para cima, z = 0 na face de fixação (forro, laje ou parede) e z crescendo para o ambiente;
 *   z negativo = dentro do forro ou da parede. As peças de teto viram no fim (o que é frente vira para baixo). O refletor e o spot de trilho têm eixo próprio.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, chanfro e segmentos de malha; nenhum valor de norma */
  var PI = Math.PI, TAU = PI * 2, RAD = PI / 180;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function DI() { return dep("EleFotoDin", "./elefotodin.js"); }

  /* ------------------------------------------------------------------ CONTORNOS: função do recuo d para dentro, sempre com a mesma contagem de pontos */
  function fRet(w, h, r, k) {   /* rm = raio mínimo no recuo (o canto de dentro da moldura é redondo mesmo quando o de fora é vivo) */
    return function (d, rm) {
      var a = w / 2 - d, b = h / 2 - d, o = []; if (!k) return [[-a, -b], [a, -b], [a, b], [-a, b]];
      var q = Math.max(0.02, Math.min(Math.max(r - d, rm || 0), a - 0.02, b - 0.02));
      [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(function (c) { for (var i = 0; i <= k; i++) { var g = (c[2] + 90 * i / k) * RAD; o.push([c[0] * (a - q) + q * Math.cos(g), c[1] * (b - q) + q * Math.sin(g)]); } });
      return o;
    };
  }
  function fCirc(r, n, fase) { return function (d) { var o = [], i; for (i = 0; i < n; i++) { var a = TAU * i / n + (fase || 0); o.push([(r - d) * Math.cos(a), (r - d) * Math.sin(a)]); } return o; }; }
  function fOval(w, h, k) { return fRet(w, h, 1e6, k); }   /* lados retos e pontas em meio círculo */

  /* ------------------------------------------------------------------ PELE: anéis [forma, d, z, luz, rm] costurados um no outro, tampa nas duas pontas.
   * Anéis de contagem diferente no mesmo plano (a moldura quadrada com o furo redondo) são ligados por triangulação */
  function pele(m, L, o) {
    var H = F(), cx = (o && o.x) || 0, cy = (o && o.y) || 0, R; H.abrir(m); m.luz = true;
    R = L.map(function (l) { var p = l[0](l[1], l[4]); return { p: p, a: H.anel(m, p.map(function (q) { return [q[0] + cx, q[1] + cy, l[2], l[3] || 0]; })) }; });
    for (var i = 1; i < R.length; i++) {
      var A = R[i - 1], B = R[i]; if (A.p.length === B.p.length && !(o && o.tri === i)) { H.liga(m, A.a, B.a); continue; }
      (function (A, B) {
        var pts = A.p.concat(B.p), n = A.p.length;
        H.chapa.triangular(pts, A.p.map(function (q, j) { return j; }), [B.p.map(function (q, j) { return n + j; })]).forEach(function (t) { var v = t.map(function (x) { return x < n ? A.a.i + x : B.a.i + x - n; }); H.tri(m, v[0], v[1], v[2]); });
      })(A, B);
    }
    if (o && o.furo) {   /* vazada: em vez das tampas, a face de trás liga a borda de fora (a primeira) na do furo (a última), no mesmo plano */
      var P0 = R[0], P1 = R[R.length - 1], n0 = P0.p.length; H.chapa.triangular(P0.p.concat(P1.p), P0.p.map(function (q, j) { return j; }), [P1.p.map(function (q, j) { return n0 + j; })]).forEach(function (t) { var v = t.map(function (x) { return x < n0 ? P0.a.i + x : P1.a.i + x - n0; }); H.tri(m, v[0], v[2], v[1]); });
    } else { H.tampa(m, R[0].a, true); H.tampa(m, R[R.length - 1].a, false); }
    H.fechar(m);
  }
  function caixinha(m, x, y, w, h, z0, z1, ch, k) { var f = fRet(w, h, ch || 0, k || 0); pele(m, ch ? [[f, 0, z0], [f, 0, z1 - ch * 0.6], [f, ch * 0.6, z1]] : [[f, 0, z0], [f, 0, z1]], { x: x, y: y }); }
  function disco(m, x, y, r, z0, z1, n) { pele(m, [[fCirc(r, n), 0, z0], [fCirc(r, n), 0, z1]], { x: x, y: y }); }
  /* chapado (não entra na sombra de contato): polígono convexo na face `poe` */
  function chapado(m, P, poe, luz) { var i0 = m.v.length, i; P.forEach(function (q) { var p = poe(q[0], q[1]); m.v.push([p[0], p[1], p[2], luz || 0]); }); for (i = 1; i + 1 < P.length; i++) F().tri(m, i0, i0 + i, i0 + i + 1); m.luz = true; }
  function pil(x, y, w, h, k) { return fOval(w, h, k)(0).map(function (q) { return [q[0] + x, q[1] + y]; }); }
  function emZ(z) { return function (x, y) { return [x, y, z]; }; }

  /* CANO: seção redonda de raio r ao longo de um caminho; cima = direção fora do plano do caminho. volta = caminho fechado */
  function cano(m, P, r, n, cima, volta) {
    var H = F(), N = P.length, R = [], i, j; H.abrir(m); m.luz = true;
    function su(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function un(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
    for (i = 0; i < N; i++) {
      var t = un(su(P[volta ? (i + 1) % N : Math.min(N - 1, i + 1)], P[volta ? (i + N - 1) % N : Math.max(0, i - 1)])), s = un([cima[1] * t[2] - cima[2] * t[1], cima[2] * t[0] - cima[0] * t[2], cima[0] * t[1] - cima[1] * t[0]]), u = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], o = [];
      for (j = 0; j < n; j++) { var a = TAU * (j + 0.5) / n, c = Math.cos(a) * r, e = Math.sin(a) * r; o.push([P[i][0] + s[0] * c + u[0] * e, P[i][1] + s[1] * c + u[1] * e, P[i][2] + s[2] * c + u[2] * e, 0]); }
      R.push(H.anel(m, o));
    }
    for (i = 1; i < N; i++) H.liga(m, R[i - 1], R[i]);
    if (volta) H.liga(m, R[N - 1], R[0]); else { H.tampa(m, R[0], true); H.tampa(m, R[N - 1], false); }
    H.fechar(m);
  }
  function novas(l) { var G = {}, H = F(); l.forEach(function (d) { G[d[0]] = H.Bruta(); G[d[0]].luz = true; }); return G; }
  function cada(G, f) { Object.keys(G).forEach(function (k) { G[k].v = G[k].v.map(function (p) { var q = f(p); return [q[0], q[1], q[2], p[3] || 0]; }); }); return G; }
  function noTeto(G) { return cada(G, function (p) { return [p[0], -p[2], p[1]]; }); }   /* a frente vira para baixo; o y da foto vira +Z da planta */
  function mede(o) { Object.keys(o).forEach(function (k) { if (!(o[k][0] >= o[k][1] && o[k][0] <= o[k][2])) throw new Error("medida fora do esperado: " + k + " = " + Math.round(o[k][0] * 10) / 10 + " mm"); }); }

  /* a marca como está gravada na peça: as letras e a barra do T passando por cima de todas */
  function marca(m, xc, y, ht, poe) { var T = DI(), w = T.larguraTexto("TASCHIBRA", ht, 0.18); T.texto(m, "TASCHIBRA", xc, y, ht, poe, { alinha: "centro", peso: 0.24, esp: 0.18 }); chapado(m, [[xc - w / 2 - ht * 0.15, y + ht * 0.62], [xc + w / 2 + ht * 0.15, y + ht * 0.62], [xc + w / 2 + ht * 0.15, y + ht * 0.8], [xc - w / 2 - ht * 0.15, y + ht * 0.8]], poe); }
  /* cruz do parafuso Phillips */
  function cruz(m, x, y, r, z) { chapado(m, [[x - r, y - r * 0.2], [x + r, y - r * 0.2], [x + r, y + r * 0.2], [x - r, y + r * 0.2]], emZ(z)); chapado(m, [[x - r * 0.2, y - r], [x + r * 0.2, y - r], [x + r * 0.2, y + r], [x - r * 0.2, y + r]], emZ(z)); }

  /* ------------------------------------------------------------------ 1. PLAFON E PAINEL
   * P (m): { red 0|1, W (lado ou diâmetro), H (altura total do corpo), emb 0|1, nicho (recorte; embutir), b (largura da moldura) } */
  var MOLDURA = { sobrepor_redondo: 0.075, sobrepor_quadrado: 0.067, embutir_redondo: 0.1, embutir_quadrado: 0.1, painel_62: 0.08 }, ABA = 3.6, ACIMA = 30;
  var MAT_PLAFON = [["corpo", "corpo", "Corpo e moldura", "aço pintado branco"], ["difusor", "difusor", "Difusor", "difusor leitoso"], ["fonte", "fonte", "Fonte (driver) e molas", "Plástico branco"], ["metal", "metal", "Molas", "aço galvanizado estampado"], ["cabo", "cabo", "Cabo da fonte", "Borracha preta"], ["escuro", "rasgo", "Rasgos de ventilação", "borracha preta", "plana"]];
  function plafon(P, nv) {
    var G = novas(MAT_PLAFON), W = P.W * 1000, H = P.H * 1000, red = P.red === 1, emb = P.emb === 1, b = P.b * 1000, i;
    mede({ lado: [W, 40, 1600], altura: [H, 2, 300], moldura: [b, 1, W * 0.45] });
    var n = nv === 0 ? 56 : nv === 1 ? 24 : 12, k = nv === 0 ? 3 : nv === 1 ? 1 : 0, f = red ? fCirc(W / 2, n) : fRet(W, W, emb ? 0.9 : 5, k), ri = emb && !red ? Math.min(7, W * 0.03) : 0;
    if (!emb) {
      if (nv === 2) { pele(G.corpo, [[f, 0, 0], [f, 0, H - 0.4]]); pele(G.difusor, [[f, b, H - 1], [f, b, H]]); return [noTeto(G), MAT_PLAFON]; }
      pele(G.corpo, (nv === 0 ? [[f, 0.7, 0], [f, 0, 0.7], [f, 0, H - 2.6], [f, 0.7, H - 0.8, 0.12], [f, 2.6, H, 0.05]] : [[f, 0, 0], [f, 0, H - 2], [f, 2, H]]).concat([[f, b - 0.6, H], [f, b, H - 0.7, -0.12], [f, b + 0.2, H - 1.7, -0.22]]));
      pele(G.difusor, [[f, b + 0.4, H - 1.68], [f, b + 0.4, H - 1.1], [f, b + 3, H - 0.7]]);
      if (nv === 0) {   /* os rasgos num lado só: dois (ou três) finos, o oval da entrada do cabo no meio */
        var y0 = -W / 2 - 0.06, zc = H * 0.5, hz = Math.min(10, H * 0.42), R = W / 2 + 0.06, X = red ? [[-30, 2.4], [-21.5, 2.4], [0, 4.4], [21.5, 2.4], [30, 2.4]] : [[-31, 2.4], [-24.5, 2.4], [-18, 2.4], [0, 4.4], [18, 2.4], [24.5, 2.4], [31, 2.4]];
        X.forEach(function (q) { if (Math.abs(q[0]) + 4 < W / 2 - 6) chapado(G.escuro, pil(q[0], zc, q[1], hz, 3), function (u, v) { return red ? [R * Math.sin(u / R), -R * Math.cos(u / R), v] : [u, y0, v]; }); });
      }
      return [noTeto(G), MAT_PLAFON];
    }
    /* embutir: só a aba fica no ambiente; o corpo entra no recorte */
    var e = Math.min(ABA, Math.max(1.6, H * 0.45)), nic = P.nicho > 0 ? P.nicho * 1000 : W * 0.93, dn = Math.min(Math.max((W - nic) / 2 + 1, 1.5), b - 0.4), hc = Math.max(2, H - e);
    if (nv === 2) { pele(G.corpo, [[f, dn, -hc], [f, dn, 0], [f, 0, 0], [f, 0, e - 0.4]]); pele(G.difusor, [[f, b, e - 1], [f, b, e]]); return [noTeto(G), MAT_PLAFON]; }
    pele(G.corpo, (nv === 0 ? [[f, dn, -hc], [f, dn, 0], [f, 0.4, 0], [f, 0, 0.3], [f, 0, 0.8, 0.1], [f, 1.2, 1.5], [f, b * 0.7, e - 0.25]] : [[f, dn, -hc], [f, dn, 0], [f, 0, 0], [f, 0, 0.9]]).concat([[f, b - 1, e, 0, ri], [f, b - 0.2, e - 0.5, -0.16, ri], [f, b, e - 1.5, -0.24, ri]]));
    pele(G.difusor, [[f, b + 0.25, e - 1.48, 0, ri], [f, b + 0.25, e - 1, 0, ri], [f, b + 3, e - 0.6, 0, ri]]);
    /* a caixa da fonte vai solta sobre o forro, ligada por um cabo curto; aqui fica apoiada no corpo. Espessura: o que cabe até a caixa de ligação (30 mm) */
    var hd = Math.min(20, ACIMA - 0.5 - hc), wd = Math.min(86, W * 0.45), dd = Math.min(42, W * 0.22);
    if (hd >= 6) { caixinha(G.fonte, 0, -W * 0.12, wd, dd, -hc - hd, -hc + 0.2, 0, 0); if (nv === 0) cano(G.cabo, [[wd / 2 - 1, -W * 0.12, -hc - hd / 2], [wd / 2 + 7, -W * 0.12, -hc - hd / 2], [wd / 2 + 13, -W * 0.09, -hc - hd * 0.3], [wd / 2 + 13, -W * 0.03, -hc - 2], [wd / 2 + 13, W * 0.01, -hc + 0.6]], 2.1, 6, [0.3, 0.2, 1]); }
    if (nv === 0 && dn > 3.5) [-1, 1].forEach(function (s) {   /* mola de chapa dobrada: sai do corpo e aperta o forro por cima, sem passar da aba */
      var x0 = s * (W / 2 - dn), x1 = s * (W / 2 - 1); caixinha(G.metal, (x0 + x1) / 2 - s * 0.6, 0, Math.abs(x1 - x0) + 1.2, 14, -Math.min(hc - 0.4, 11.5) - 0.9, -Math.min(hc - 0.4, 11.5), 0, 0); });
    void i;
    return [noTeto(G), MAT_PLAFON];
  }

  /* ------------------------------------------------------------------ 2. SPOT DE EMBUTIR
   * P (m): { W, H (altura total), red, nicho, rec 0|1 } — rec 0: o de LED integrado, com o anel que gira rente à moldura; rec 1: o recuado de soquete, com a lâmpada no fundo */
  var MAT_SPOT = [["corpo", "corpo", "Moldura e corpo", "Plástico branco"], ["anel", "anel", "Anel móvel", "Plástico branco"], ["lente", "lente", "Lente e refletor", "alumínio facetado do refletor"], ["led", "led", "LED", "acrílico creme do led"], ["presilha", "presilha", "Presilhas", "plástico laranja da presilha"], ["escuro", "vao", "Vãos do anel", "borracha preta", "plana"]];
  /* a lente vista de frente: coroa de gomos em volta e a pastilha amarela no meio. R = raio da lente; os gomos são tom (na foto são riscos radiais), não relevo */
  function lente(G, R, z, nv, x, y, nl) {
    if (nv === 2) { disco(G.lente, x || 0, y || 0, R, z - 1, z, 10); disco(G.led, x || 0, y || 0, R * 0.3, z - 0.2, z + 0.15, 6); return; }
    var n = nv === 0 ? nl || 64 : 20, H = F(), m = G.lente, i, L; H.abrir(m);
    function an(r, zz, l0, l1) { var o = []; for (i = 0; i < n; i++) { var a = TAU * i / n; o.push([(x || 0) + r * Math.cos(a), (y || 0) + r * Math.sin(a), zz, i % 2 ? l1 : l0]); } return H.anel(m, o); }
    L = [an(R, z - 3, 0, 0), an(R, z - 0.4, 0, 0), an(R * 0.965, z, 0, 0), an(R * 0.93, z - 0.2, 0.02, -0.07), an(R * 0.74, z - 0.7, 0.02, -0.17), an(R * 0.55, z - 1.1, -0.04, -0.12), an(R * 0.52, z - 1, 0.02, 0.02)].concat(nv === 0 ? [an(R * 0.45, z - 0.95, -0.09, -0.09), an(R * 0.41, z - 0.9, 0.02, 0.02)] : [], [an(R * 0.34, z - 0.9, -0.1, -0.1)]);
    H.tampa(m, L[0], true); for (i = 1; i < L.length; i++) H.liga(m, L[i - 1], L[i]); H.tampa(m, L[L.length - 1], false); H.fechar(m);
    H.torno(G.led, [[z - 1.4, R * 0.3], [z - 0.35, R * 0.3], [z + 0.15, R * 0.24], [z + 0.3, R * 0.12]], nv === 0 ? 24 : 10, { eixo: [0, 0, 1], c: [x || 0, y || 0, 0] });
  }
  function aneis(m, sec, n) { F().torno(m, sec, n, { volta: true, eixo: [0, 0, 1] }); }
  function spot(P, nv) {
    var G = novas(MAT_SPOT), W = P.W * 1000, H = P.H * 1000, red = P.red === 1, rec = P.rec === 1, k = nv === 0 ? 3 : nv === 1 ? 1 : 0, n = nv === 0 ? 48 : nv === 1 ? 20 : 10, nic = P.nicho > 0 ? P.nicho * 1000 : W * 0.82;
    mede({ lado: [W, 30, 600], altura: [H, 8, 300], recorte: [nic, 15, W] });
    var f = red ? fCirc(W / 2, n) : fRet(W, W, 1.2, k), e = Math.min(3, H * 0.2), hc = H - e, rb = Math.min(nic / 2 - 1, W * 0.42);
    if (!rec) {
      /* em volta do anel a moldura desce numa concha rasa (raio 0,38 a 0,33 do lado, na foto de frente) e o vão do anel é um fio claro, escuro só nos três encaixes */
      var ra = W * 0.32, rl = W * 0.3, rc = Math.min(W * 0.385, W / 2 - 2.5), c = fCirc(rc, n), dc = rc - ra;
      pele(G.corpo, (nv === 2 ? [[f, 0, 0], [f, 0, e]] : [[f, 0, 0], [f, 0, e - 1.1], [f, 0.9, e, 0.08]]).concat(nv === 2 ? [[c, dc - 0.9, e], [c, dc - 0.7, e - 1.5, -0.1]] : [[c, 0, e, -0.02], [c, dc * 0.22, e - 0.5, -0.07], [c, dc * 0.6, e - 1.1, -0.02], [c, dc - 1, e - 1.4, 0.03], [c, dc - 0.7, e - 2, -0.12]]), { tri: nv === 2 ? 2 : 3 });
      disco(G.corpo, 0, 0, rb, -hc, 0.05, n);
      if (nv < 2) { aneis(G.anel, [[-1.2, ra], [e - 1.1, ra], [e - 0.4, ra - 0.6], [e - 0.5, rl + 0.1], [-1.2, rl + 0.1]], n);
        if (nv === 0) [[0, 1], [180, 1], [90, 0.45]].forEach(function (q) { var a0 = q[0] * RAD, da = q[1] * 0.17, r0 = ra + 0.1, r1 = ra + 0.75, zz = e - 1.02, i, m = G.escuro, i0 = m.v.length; for (i = 0; i <= 4; i++) { var a = a0 - da + 2 * da * i / 4; m.v.push([r0 * Math.cos(a), r0 * Math.sin(a), zz, 0], [r1 * Math.cos(a), r1 * Math.sin(a), zz, 0]); } for (i = 0; i < 4; i++) { F().tri(m, i0 + 2 * i, i0 + 2 * i + 1, i0 + 2 * i + 3); F().tri(m, i0 + 2 * i, i0 + 2 * i + 3, i0 + 2 * i + 2); } }); }
      lente(G, rl, e - 0.8, nv);
      if (nv < 2) [-1, 1].forEach(function (s) { caixinha(G.corpo, s * (W / 2 - 3 + W * 0.045), 0, W * 0.09 + 6, W * 0.2, -4.2, -2.4, 0, 0); });   /* as abas de mola, que na foto passam da moldura */
      return [noTeto(G), MAT_SPOT];
    }
    /* recuado: moldura quadrada, funil até o fundo e os dois anéis que inclinam a lâmpada */
    var b = W * 0.123, zp = -Math.min(18, hc * 0.55), r1 = Math.min(W * 0.362, W / 2 - b - 3.6), r2 = Math.min(W * 0.295, r1 - 2.4), r3 = W * 0.21, cf = fCirc(r1, n);
    pele(G.corpo, (nv === 2 ? [[f, b - 1.5, zp - 3], [f, b - 1.5, 0], [f, 0, 0], [f, 0, e]] : [[f, b - 1.5, zp - 3], [f, b - 1.5, 0], [f, 0, 0], [f, 0, e - 0.8], [f, 0.8, e, 0.06]]).concat([[f, b, e], [f, b + 0.4, e - 0.6, -0.05], [f, b + 2.6, zp, -0.08], [cf, 0, zp], [cf, 0.3, nv === 2 ? zp - 2.6 : zp - 3, -0.3]]), { tri: nv === 2 ? 7 : 8, furo: nv < 2 });   /* ⚠ vazada: com tampa o fundo cobria os anéis, a lente e o LED */
    if (nv === 2) { disco(G.lente, 0, 0, r3, zp - 2, zp - 1, n); return [noTeto(G), MAT_SPOT]; }
    aneis(G.anel, [[zp - 2.5, r1 - 0.9], [zp + 0.4, r1 - 0.9], [zp + 0.4, r2 + 0.5], [zp - 2.5, r2 + 0.5]], n); aneis(G.anel, [[zp - 8.5, r2], [zp + 0.7, r2], [zp + 0.7, r2 - 1.4], [zp - 7, r3 + 1.2], [zp - 8.5, r3], [zp - 9.5, r3]], n);
    aneis(G.corpo, [[-hc, r3 + 3], [zp - 2, r1], [zp - 2, r1 - 1.6], [-hc + 1.6, r3 + 1.4]], n);
    lente(G, r3 - 0.4, zp - 8.6, nv);
    [-1, 1].forEach(function (s) { caixinha(G.presilha, s * (W / 2 + W * 0.01), 0, W * 0.05, W * 0.115, -7.4, -0.6, 1.2, nv === 0 ? 2 : 0); });
    if (nv === 0) [35, 215].forEach(function (g) { var a = g * RAD, r = (r1 + r2) / 2 - 0.2; chapado(G.escuro, pil(0, 0, 5, 1.1, 2), function (u, v) { return [r * Math.cos(a) - u * Math.sin(a) + v * Math.cos(a), r * Math.sin(a) + u * Math.cos(a) + v * Math.sin(a), zp + 0.46]; }); });
    return [noTeto(G), MAT_SPOT];
  }

  /* ------------------------------------------------------------------ 3. ARANDELA TARTARUGA
   * P (m): { W, H, D (saliência), mod } — mod 0: corpo escuro, oval de barra na frente e quatro barras até a base; mod 1: corpo branco, seis barras atravessadas em U.
   * O lado comprido manda: W > H desenha deitada */
  function matsTart(mod) { var c = mod === 1 ? "aço pintado branco" : "alumínio pintado preto"; return [["corpo", "corpo", "Base", c], ["barra", "barra", "Grade", c], ["vidro", "vidro", "Vidro", "vidro fosco da arandela", "vidro"], ["friso", "friso", "Frisos do vidro", "vidro fosco da arandela", "plana"], ["lampada", "lampada", "Lâmpada", "difusor leitoso"], ["fundo", "refletor", "Refletor", mod === 1 ? "aço pintado branco" : "plástico cinza da marca", "plana"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "fenda", "Fendas e furos", "borracha preta", "plana"]]; }
  function tartaruga(P, nv) {
    var mod = P.mod === 1 ? 1 : 0, M = matsTart(mod), G = novas(M), dei = P.W > P.H, W = Math.min(P.W, P.H) * 1000, H = Math.max(P.W, P.H) * 1000, D = P.D * 1000, k = nv === 0 ? 14 : nv === 1 ? 5 : 2, f = fOval(W, H, k), u = W / 140;
    mede({ largura: [W, 40, 400], altura: [H, 60, 600], profundidade: [D, 25, 300] });
    var zb = D * 0.33, dg = W * (mod ? 0.18 : 0.15), zv = D * (mod ? 0.93 : 0.9);
    if (mod) pele(G.corpo, nv === 2 ? [[f, 0, 0], [f, W * 0.04, zb], [f, dg + 1, zb], [f, dg + 1, zb - 3]] : [[f, 0, 0], [f, 0, 1.6], [f, 1.6 * u, 6 * u, -0.05], [f, 2.4 * u, zb * 0.55], [f, 3.6 * u, zb * 0.82], [f, 7 * u, zb * 0.97, 0.06], [f, 11 * u, zb], [f, W * 0.118, zb], [f, W * 0.125, zb + 1.8 * u, 0.06], [f, dg - 1.2, zb + 1.8 * u], [f, dg - 0.6, zb - 9, -0.2]]);
    else pele(G.corpo, nv === 2 ? [[f, 0, 0], [f, 0, zb * 0.5], [f, dg, zb], [f, dg + 1, zb - 3]] : [[f, 0, 0], [f, 0, zb * 0.42], [f, 1.4 * u, zb * 0.52, 0.12], [f, dg * 0.62, zb * 0.82], [f, dg * 0.72, zb * 0.95, 0.08], [f, dg - 1, zb], [f, dg - 0.4, zb - 9, -0.2]]);
    var tf = mod ? -0.42 : 0;   /* o fundo atrás do vidro: cinza claro na branca, cinza médio na preta (amostrados na foto) */
    if (nv < 2) pele(G.fundo, [[f, dg - 0.2, zb - 9, tf], [f, dg - 0.2, zb - 6, tf]]);   /* chapado: a sombra de contato, que varia de ponto a ponto da borda, virava riscos até o centro. ⚠ 3 mm atrás do vidro, com o corpo aberto até ele: a tampa do corpo ficava no mesmo plano do vidro, as duas disputavam o lugar no 3D e apareciam faixas em leque */
    /* o vidro: laterais quase retas, ombro redondo e a frente levemente abaulada; os frisos verticais são tom alternado por ponto do contorno (a tampa da frente fica sem ele: o leque da tampa o espalharia em riscos até o centro). Atrás ele é aberto: com a tampa de trás eram duas camadas claras e o fundo sumia */
    var fr = mod ? 0.05 : 0.13, tv = mod ? -0.2 : -0.36, V = nv === 2 ? [[0, zb - 1.5], [0.6, zv * 0.8], [W * 0.09, zv]] : [[0, zb - 3], [0.8, zb + (zv - zb) * 0.45], [2.4 * u, zb + (zv - zb) * 0.7], [6.5 * u, zb + (zv - zb) * 0.88], [12.5 * u, zb + (zv - zb) * 0.975], [20 * u, zv], [20.6 * u, zv + 0.01]], nf = V.length - 1;
    (function () { var H0 = F(), m = G.vidro, R; H0.abrir(m); R = V.map(function (q) { return H0.anel(m, f(dg + q[0]).map(function (p, i) { return [p[0], p[1], q[1], tv + (nv === 0 && i % 2 && V.indexOf(q) > 0 && V.indexOf(q) < nf ? -fr : 0)]; })); }); if (nv === 2) H0.tampa(m, R[0], true); for (var i = 1; i < R.length; i++) H0.liga(m, R[i - 1], R[i]); H0.tampa(m, R[R.length - 1], false); m.v[m.v.length - 1][3] = tv; H0.fechar(m); })();
    if (nv === 0 && !mod) for (var iy = 0; iy < 22; iy++) {   /* na frente os frisos do vidro correm atravessados */
      var yy = -H / 2 + dg + 22 * u + iy * (H - 2 * dg - 44 * u) / 21, me = W / 2 - dg - 21 * u, dy = Math.max(0, Math.abs(yy) - (H / 2 - W / 2)), xx = Math.sqrt(Math.max(1, me * me - dy * dy)); chapado(G.friso, [[-xx, yy - 0.75 * u], [xx, yy - 0.75 * u], [xx, yy + 0.75 * u], [-xx, yy + 0.75 * u]], emZ(zv + 0.12)); }
    if (nv < 2) F().torno(G.lampada, bulbo(W * 0.19, H * 0.4, nv), nv === 0 ? 20 : 8, { eixo: [0, 1, 0], c: [0, -H * 0.17, zb + W * 0.19 + 3], u: [1, 0, 0] });
    var rb = 2.3 * u, ns = nv === 0 ? 8 : 4;
    if (nv < 2 && mod) [[0.13, 0.255, 0.8], [0.243, 0.32, 0.95], [0.325, 0.345, 1]].forEach(function (b) { [-1, 1].forEach(function (s) {   /* três de cada lado; a de fora nasce mais aberta e sai mais baixa */
      var y = s * H * (0.5 - b[0] - 0.045), a = W * b[1], zt = D * b[2] - rb, q = Math.min(16 * u, a * 0.4), y0 = s * (Math.abs(y) + (b[2] < 0.9 ? 6 * u : 0)), z0 = zb - 0.5, Q = [[-a, y0, z0], [-a, y, zt - q]], i, nn = nv === 0 ? 4 : 1;
      for (i = 1; i <= nn; i++) { var g = PI / 2 * i / nn; Q.push([-a + q * (1 - Math.cos(g)), y, zt - q + q * Math.sin(g)]); } Q = Q.concat(Q.slice().reverse().map(function (p) { return [-p[0], p[1], p[2]]; })); cano(G.barra, Q, rb, ns, [0, 1, 0]);
    }); });
    if (nv < 2 && !mod) {
      var dr = W * 0.27, zr = D - rb, O = f(dr).filter(function (p, i) { return nv === 0 ? i % 2 === 0 : i % 2 === 0; }).map(function (p) { return [p[0], p[1], zr]; }), yr = H / 2 - W / 2; cano(G.barra, O, rb, ns, [0, 0, 1], true);
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { var a = W / 2 - dr, c = W / 2 - dg + 1.2, y = s[1] * yr; cano(G.barra, [[s[0] * a, y, zr], [s[0] * (a + (c - a) * 0.55), y, zr - (zr - zb) * 0.13], [s[0] * (c - 0.4), y, zr - (zr - zb) * 0.42], [s[0] * (c + 0.8), y, zb - 0.5]], rb, ns, [0, 1, 0]); });
      [-1, 1].forEach(function (s) { cano(G.barra, [[0, s * (H / 2 - dr), zr], [0, s * (H / 2 - dg - 4 * u), zr - (zr - zb) * 0.16], [0, s * (H / 2 - dg + 1), zr - (zr - zb) * 0.5], [0, s * (H / 2 - dg + 1.6), zb - 0.5]], rb, ns, [1, 0, 0]); });
    }
    if (nv === 0) (mod ? [[0.32, 0.225], [-0.32, 0.225], [0.32, -0.225], [-0.32, -0.225]] : [[0.46, 0], [-0.46, 0]]).forEach(function (q) {
      var x = q[0] * W, y = q[1] * H, z = mod ? zb + 1.8 * u : zb * 0.62; F().torno(G.metal, [[z - 2, 3.4 * u], [z + 1.2, 3.4 * u], [z + 2.4, 2 * u]], 14, { eixo: [0, 0, 1], c: [x, y, 0] }); cruz(G.escuro, x, y, 2 * u, z + 2.45); });
    if (dei) cada(G, function (p) { return [-p[1], p[0], p[2]]; });
    return [G, M];
  }
  /* lâmpada bulbo: [s, r] do pescoço (s = 0) à ponta (s = alt). O corpo branco até perto do meio, o globo depois */
  function bulbo(R, alt, nv) {
    var o = [[0, R * 0.45], [alt * 0.12, R * 0.47], [alt * 0.3, R * 0.68], [alt * 0.46, R * 0.93]], n = nv === 0 ? 9 : 3, c = alt - R, i; for (i = 0; i <= n; i++) { var a = -0.12 + (PI / 2 + 0.12) * i / n; o.push([c + R * Math.sin(a), R * Math.cos(a)]); } o[o.length - 1][1] = 0; return o;
  }

  /* ------------------------------------------------------------------ 4. BOCAL DE TETO COM LÂMPADA
   * P (m): { D (diâmetro da base), H (altura até a boca), db (diâmetro do bulbo), hl (altura da lâmpada com a rosca) } */
  var MAT_BOCAL = [["corpo", "corpo", "Base e soquete", "Plástico branco"], ["casca", "casca", "Corpo da lâmpada", "Plástico branco"], ["globo", "globo", "Globo da lâmpada", "difusor leitoso"], ["metal", "rosca", "Rosca", "latão borne"], ["furo", "furo", "Furos de fixação", "Plástico branco", "plana"]];
  function bocal(P, nv) {
    var G = novas(MAT_BOCAL), R = P.D * 500, h = P.H * 1000, k = h / 45, u = R / 67.5, rb = P.db * 500, hl = P.hl * 1000 - 30, n = nv === 0 ? 48 : nv === 1 ? 20 : 10, H = F();
    mede({ base: [R, 20, 200], altura: [h, 20, 150], bulbo: [rb, 12, 90], "lâmpada": [hl, 25, 260] });
    var rs = Math.min(22, R * 0.62), S = nv === 2 ? [[0, R], [6 * k, R * 0.9], [12 * k, rs * 1.35], [h, rs]]
      : [[0, R], [2.4 * k, R], [5 * k, R - 1.6 * u], [6.8 * k, R - 5 * u], [8 * k, R - 12 * u], [9.6 * k, rs + (R - rs) * 0.42], [12.5 * k, rs + (R - rs) * 0.2], [17 * k, rs + (R - rs) * 0.09], [24 * k, rs + 1.4], [31 * k, rs - 0.2], [35.5 * k, rs - 0.4], [36 * k, rs + 1.6], [41.5 * k, rs + 1.6], [42 * k, rs - 0.6], [h - 0.8, rs - 0.8], [h, rs - 1.6], [h, 15], [h - 6, 14.4]];
    H.torno(G.corpo, S, n, { eixo: [0, 0, 1] });
    var B = bulbo(rb, hl, nv), c = nv === 2 ? 2 : 4; if (nv === 2) B = [[0, rb * 0.45], [hl * 0.46, rb], [hl * 0.75, rb * 0.95], [hl, 0]];
    function sobe(q) { return [q[0] + h, q[1]]; }
    H.torno(G.casca, B.slice(0, c).map(sobe), n, { eixo: [0, 0, 1] }); H.torno(G.globo, [[B[c - 1][0] - 1.2, B[c - 1][1] - 1.2]].concat(B.slice(c - 1)).map(sobe), n, { eixo: [0, 0, 1] });
    if (nv < 2) H.torno(G.metal, [[h - 6, 13.6], [h + 0.6, 13.6]], n, { eixo: [0, 0, 1] });
    if (nv === 0) [-1, 1].forEach(function (s) { var x = s * 45 * u, z = 8.7 * k; chapado(G.furo, pil(x, 0, 13 * u, 8 * u, 5), emZ(z), -0.34); chapado(G.furo, pil(x + s * 0.8 * u, 0, 9 * u, 5 * u, 4), emZ(z + 0.04), -0.55); });   /* na foto o oblongo é um rebaixo cinza, não um furo preto */
    return [noTeto(G), MAT_BOCAL];
  }

  /* ------------------------------------------------------------------ 5. CALHA DE TUBOS E LUMINÁRIA LINEAR
   * P (m): { L, W, H, n (tubos), al 1 = com as aletas de arame } */
  var MAT_CALHA = [["corpo", "corpo", "Corpo de chapa", "aço pintado branco"], ["ponta", "ponta", "Tampas das pontas", "aço pintado branco"], ["tubo", "tubo", "Tubos de LED", "difusor leitoso"], ["soquete", "soquete", "Soquetes", "Plástico branco"], ["metal", "metal", "Ponteiras dos tubos", "metal cromado"], ["aleta", "aleta", "Aletas", "aço galvanizado estampado"], ["escuro", "rasgo", "Rasgos das tampas", "borracha preta", "plana"]];
  function calha(P, nv) {
    var G = novas(MAT_CALHA), L = P.L * 1000, W = P.W * 1000, H = P.H * 1000, n = Math.round(P.n || 1), al = P.al === 1, i;
    mede({ comprimento: [L, 200, 3200], largura: [W, 25, 500], altura: [H, 18, 200], tubos: [n, 1, 4] });
    var B = DI().barra, t = 1.2, rt = 13, hc = Math.min(H * 0.55, H - 16), zt = Math.min(H - rt - 1, Math.max(rt + 5, H * 0.56)), V = F().chapa.virado, passo = n > 1 ? Math.min(W / n, 42) : 0, giro = function (z, y) { return [z, y]; };
    /* perfil: fundo, abas inclinadas para fora e a dobra da borda */
    var a = W / 2, c = W / 2 - Math.min(12, W * 0.14), pf = nv === 2 ? [[0, -c], [t + 0.5, -c], [hc, -a], [H * 0.62, -a], [H * 0.62, a], [hc, a], [t + 0.5, c], [0, c]] : [[0, -c], [2, -c - 0.6], [hc, -a], [hc + 1.4, -a], [hc + 1.4, -a + 4], [hc, -a + 4], [t + 2, -c + 2.4], [t + 2, c - 2.4], [hc, a - 4], [hc + 1.4, a - 4], [hc + 1.4, a], [hc, a], [2, c + 0.6], [0, c]];
    B(G.corpo, V(pf), -L / 2 + 2, L / 2 - 2, 0, giro);
    if (nv === 2) { [-1, 1].forEach(function (s) { caixinha(G.ponta, s * (L / 2 - 10), 0, 20, W, 0, H, 0, 0); }); caixinha(G.tubo, 0, 0, L - 60, n * 24, H * 0.6, H - 1, 0, 0); return [noTeto(G), MAT_CALHA]; }
    var lp = al ? 50 : 24, ch = nv === 0 ? 1 : 0; [-1, 1].forEach(function (s) { var x0 = s > 0 ? L / 2 - lp : -L / 2, x1 = x0 + lp; B(G.ponta, V([[0, -a], [H - 3, -a], [H, -a + 3], [H, a - 3], [H - 3, a], [0, a]]), x0, x1, ch, giro); });
    var seg = nv === 0 ? 16 : 8, X = L / 2 - lp;
    for (i = 0; i < n; i++) { var y = (i - (n - 1) / 2) * passo; F().torno(G.tubo, [[-X + 10, rt], [X - 10, rt]], seg, { eixo: [1, 0, 0], c: [0, y, zt] }); [-1, 1].forEach(function (s) { F().torno(G.metal, [[s * (X - 10.2), rt + 0.05], [s * (X - 1), rt + 0.05]], seg, { eixo: [1, 0, 0], c: [0, y, zt] }); caixinha(G.soquete, s * (X - 2.5), y, 7, 2 * rt + 1, t, zt + rt * 0.75, 0, 0); }); }
    if (nv === 0 && al) {   /* aletas de arame: um arco a cada 32 mm e a fita no meio */
      var na = Math.floor((2 * X - 40) / 32), w2 = a - 7; for (i = 0; i <= na; i++) { var x = -na * 16 + i * 32; cano(G.aleta, [[x, -w2, hc + 1], [x, -w2 * 0.8, H - 7], [x, -w2 * 0.45, H - 1.6], [x, 0, H - 9], [x, w2 * 0.45, H - 1.6], [x, w2 * 0.8, H - 7], [x, w2, hc + 1]], 0.9, 3, [1, 0, 0]); } caixinha(G.aleta, 0, 0, 2 * X - 8, 5, H - 10.4, H - 9.6, 0, 0);
    }
    if (nv === 0 && al) [-1, 1].forEach(function (s) { for (i = -2; i <= 2; i++) chapado(G.escuro, pil(i * W * 0.15, H * 0.42, 2.6, H * 0.5, 2).map(function (q) { return s > 0 ? q : [-q[0], q[1]]; }), function (u, v) { return [s * (L / 2 + 0.05), u, v]; }); });
    return [noTeto(G), MAT_CALHA];
  }
  /* linear de LED integrado: base de alumínio, difusor em meia cana e as duas tampas. P (m): { L, W, H, ip 1 = a vedada, com as presilhas } */
  var MAT_LINEAR = [["corpo", "corpo", "Base de alumínio", "alumínio natural da peça"], ["difusor", "difusor", "Difusor", "difusor leitoso"], ["ponta", "ponta", "Tampas", "Plástico branco"]];
  var MAT_VEDADA = [["corpo", "corpo", "Base", "Plástico branco"], MAT_LINEAR[1], ["ponta", "ponta", "Tampas e colares", "Plástico branco"]];   /* na foto da vedada não há metal à vista: base, colar e tampa são brancos */
  function linear(P, nv) {
    var ip = P.ip === 1, ML = ip ? MAT_VEDADA : MAT_LINEAR, G = novas(ML), L = P.L * 1000, W = P.W * 1000, H = P.H * 1000, V = F().chapa.virado, B = DI().barra, k = nv === 0 ? 14 : nv === 1 ? 7 : 3, i;
    mede({ comprimento: [L, 150, 3200], largura: [W, 20, 300], altura: [H, 10, 200] });
    function sec(d, z0) { var o = [[z0, W / 2 - d], [z0, -W / 2 + d]]; for (i = 0; i <= k; i++) { var a = -PI / 2 + PI * i / k; o.push([Math.max(z0 + 0.4, H * 0.3 + (H * 0.7 - d) * Math.cos(a)), (W / 2 - d) * Math.sin(a)]); } return V(o); }
    var lp = Math.min(L * 0.06, ip ? 62 : 48), hb = H * (ip ? 0.28 : 0.14);   /* de baixo, na foto, o alumínio da base quase não aparece */
    if (nv < 2) B(G.corpo, V([[0, -W / 2 + 2], [hb, -W / 2 + 1], [hb, W / 2 - 1], [0, W / 2 - 2]]), -L / 2 + 3, L / 2 - 3, 0);
    B(G.difusor, sec(nv === 2 ? 0 : 0.8, nv === 2 ? 0 : hb), -L / 2 + lp - 2, L / 2 - lp + 2, 0);
    [-1, 1].forEach(function (s) { B(G.ponta, sec(0, 0), s > 0 ? L / 2 - lp : -L / 2, s > 0 ? L / 2 : -L / 2 + lp, nv === 0 ? 0.8 : 0); });
    if (ip && nv === 0) [-1, 1].forEach(function (s) { var x = s * (L / 2 - lp - 5); B(G.ponta, sec(0.35, 0.2), x - 5, x + 5, 0.4); [-1, 1].forEach(function (q) { caixinha(G.ponta, x, q * (W / 2 - 3), 9, 5, 0, H * 0.24, 1, 1); }); });
    return [noTeto(G), ML];
  }

  /* ------------------------------------------------------------------ 6. EMERGÊNCIA
   * bloco de LEDs: P (m): { W, H, D, tele 1 = o portátil TLE-06, com a marca }. O lado comprido manda (na horizontal, os comandos ficam embaixo) */
  var MAT_EMERG = [["corpo", "corpo", "Corpo", "Plástico branco"], ["placa", "placa", "Refletor dos LEDs", "plástico branco azulado"], ["led", "led", "LEDs", "acrílico amarelo do led", "plana"], ["lente", "lente", "Lente", "lente cristal", "vidro"], ["costura", "grade", "Divisórias", "plástico branco azulado", "plana"], ["escuro", "gravacao", "Gravação e botão", "borracha preta", "plana"], ["verm", "carga", "Luz de carga", "manípulo vermelho", "plana"]];
  function emergencia(P, nv) {
    var G = novas(MAT_EMERG), dei = P.W > P.H, W = Math.min(P.W, P.H) * 1000, H = Math.max(P.W, P.H) * 1000, D = P.D * 1000, k = nv === 0 ? 3 : nv === 1 ? 1 : 0, r = Math.min(5, W * 0.12), f = fRet(W, H, r, k), i, j;
    mede({ largura: [W, 20, 300], altura: [H, 60, 900], profundidade: [D, 10, 200] });
    var b = W * 0.1, zl = D * 0.55, fi = fRet(W - 2 * b, H - 2 * b, r * 0.7, k), nl = 10, nc = 3, pw = (W - 2 * b - 1) / nc, ph = (H - 2 * b - 1) / nl, zp = D * 0.72;
    if (nv === 2) { pele(G.corpo, [[f, 0, 0], [f, 0, D * 0.9]]); pele(G.placa, [[f, b, D * 0.9 - 0.5], [f, b, D]]); if (dei) cada(G, function (p) { return [-p[1], p[0], p[2]]; }); return [G, MAT_EMERG]; }
    pele(G.corpo, [[f, 0.8, 0], [f, 0, 0.8], [f, 0, zl], [f, 1, zl + 0.2, -0.2], [f, 1.1, zl - 1]]);
    pele(G.placa, [[fi, 0, zl - 1], [fi, 0, zp - 1.2], [fi, 0.6, zp]]);
    /* a lente: cuba transparente que cobre a frente e desce pelos lados */
    pele(G.lente, [[f, 0.6, zl + 0.3], [f, 0.5, D - 2.4], [f, 1.2, D - 0.7, 0.2], [f, 3, D], [f, b * 0.8, D], [f, b * 0.9, D - 0.8, -0.1]]);
    if (nv === 0) for (i = 0; i <= nl; i++) { var yg = -nl / 2 * ph + i * ph; chapado(G.costura, [[-pw * nc / 2, yg - 0.5], [pw * nc / 2, yg - 0.5], [pw * nc / 2, yg + 0.5], [-pw * nc / 2, yg + 0.5]], emZ(zp + 0.06), -0.18); }
    if (nv === 0) for (j = 0; j <= nc; j++) { var xg = -nc / 2 * pw + j * pw; chapado(G.costura, [[xg - 0.4, -ph * nl / 2], [xg + 0.4, -ph * nl / 2], [xg + 0.4, ph * nl / 2], [xg - 0.4, ph * nl / 2]], emZ(zp + 0.06), -0.16); }
    var q = Math.min(pw, ph) * 0.17; for (i = 0; i < nl; i++) for (j = 0; j < nc; j++) { var x = (j - (nc - 1) / 2) * pw, y = (i - (nl - 1) / 2) * ph; chapado(G.led, [[x - q, y - q], [x + q, y - q], [x + q, y + q], [x - q, y + q]], emZ(zp + 0.12)); }
    if (nv === 0) {   /* o lado dos comandos (à esquerda; com a peça deitada fica embaixo): luz de carga, chave e botão de teste */
      var lado = function (u, v) { return [-W / 2 - 0.05, v, u]; }, zc = Math.min(zl - 4, D * 0.3), T = DI(); chapado(G.verm, pil(zc, -H * 0.06, 2.6, 2.6, 4), lado); chapado(G.escuro, pil(zc, -H * 0.38, 3, 3, 4), lado);
      chapado(G.costura, pil(zc, -H * 0.22, 5.4, H * 0.17, 4), lado, -0.14); for (i = 0; i < 6; i++) chapado(G.costura, pil(zc, -H * 0.255 + i * 2.6, 4, 0.7, 1), function (u, v) { return [-W / 2 - 0.09, v, u]; }, -0.32);
      if (P.tele === 1) marca(G.escuro, 0, 0, 5, function (u, v) { return [-W / 2 - 0.06, H * 0.3 - u, zc + v]; });
      [["CARGA", -0.06], ["MIN", -0.13], ["DESL", -0.21], ["MAX", -0.29], ["TESTE", -0.38]].forEach(function (t) { T.texto(G.escuro, t[0], 0, 0, 1.7, function (u, v) { return [-W / 2 - 0.06, H * t[1] - u, zc + 4.6 + v]; }, { alinha: "centro" }); });
    }
    if (dei) cada(G, function (p) { return [-p[1], p[0], p[2]]; });
    return [G, MAT_EMERG];
  }
  /* o cromado da foto reflete três faixas escuras do estúdio (à esquerda, embaixo e em cima à direita); no 3D de fundo claro ele sairia branco liso. É tom, por ângulo */
  function reflexo(m, i0, c) { m.luz = true; for (var i = i0; i < m.v.length; i++) { var p = m.v[i], a = Math.atan2(p[1] - c[1], p[0] - c[0]) / RAD, l = 0; [[180, 15, 0.6], [-88, 16, 0.62], [100, 14, 0.3], [20, 34, 0.26]].forEach(function (q) { var d = Math.abs(((a - q[0] + 540) % 360) - 180); l -= q[2] * Math.exp(-d * d / (2 * q[1] * q[1])); }); p[3] = Math.max(-0.7, l); } }
  /* bloco autônomo de dois faróis: P (m): { W, H (total, com os faróis), D } */
  var MAT_BLOCO = [["corpo", "corpo", "Corpo", "Plástico branco"], ["cromo", "refletor", "Refletores", "plástico metalizado do farol"], ["lente", "lente", "Lentes", "lente cristal", "vidro"], ["placa", "placa", "Placas de LED", "plástico branco azulado"], ["led", "led", "LEDs", "acrílico amarelo vivo do led", "plana"], ["costura", "relevo", "Relevos", "Plástico branco", "plana"], ["escuro", "gravacao", "Gravação e furos", "borracha preta", "plana"]];
  function blocoEmerg(P, nv) {
    var G = novas(MAT_BLOCO), W = P.W * 1000, H = P.H * 1000, D = P.D * 1000, k = nv === 0 ? 6 : nv === 1 ? 2 : 0, i, n = nv === 0 ? 32 : nv === 1 ? 14 : 8;
    mede({ largura: [W, 120, 600], altura: [H, 120, 600], profundidade: [D, 25, 250] });
    var hc = H * 0.545, yc = -H / 2 + hc / 2, f = fRet(W, hc, hc * 0.19, k), R = W * 0.19, yf = H / 2 - R, zf = D * 0.5;
    pele(G.corpo, nv === 2 ? [[f, 0, 0], [f, 0, D]] : [[f, 1.5, 0], [f, 0, 2], [f, 0, D * 0.34], [f, 0.9, D * 0.36, -0.25], [f, 0, D * 0.38], [f, 0, D - 10], [f, 3, D - 3, 0.05], [f, 9, D]], { y: yc });
    [-1, 1].forEach(function (s) {
      var x = s * W * 0.245, c = [x, yf, 0], e = { eixo: [0, 0, 1], c: c };
      F().torno(G.corpo, [[zf - 16, R * 0.45], [zf - 9, R * 0.85], [zf + 4, R], [zf + 6, R], [zf + 6, R * 0.94], [zf + 3, R * 0.94]], n, e);
      var i0 = G.cromo.v.length; F().torno(G.cromo, nv === 2 ? [[zf + 3, R * 0.93], [zf + 5.8, R * 0.93]] : [[zf + 2, R * 0.93], [zf + 5.8, R * 0.93], [zf + 5, R * 0.86], [zf + 3.4, R * 0.62], [zf + 3, R * 0.5]], n, e); if (nv === 0) reflexo(G.cromo, i0, c);
      disco(G.placa, x, yf, R * 0.47, zf + 2.6, zf + 5.2, n);
      if (nv < 2) { F().torno(G.lente, [[zf + 6, R * 0.95], [zf + 12, R * 0.93], [zf + 14, R * 0.86], [zf + 14, R * 0.8], [zf + 12.6, R * 0.8], [zf + 6.4, R * 0.88]], n, { volta: true, eixo: [0, 0, 1], c: c });
        [[16, 0.31], [8, 0.155]].forEach(function (a) { for (i = 0; i < a[0]; i++) { var g = TAU * i / a[0], u = x + R * a[1] * Math.cos(g), v = yf + R * a[1] * Math.sin(g), q = R * 0.034; chapado(G.led, [[u - q, v - q], [u + q, v - q], [u + q, v + q], [u - q, v + q]], emZ(zf + 5.3)); } }); }
      caixinha(G.corpo, x, (yc + hc / 2 + yf - R * 0.94) / 2, 12, Math.max(4, yf - R * 0.94 - yc - hc / 2 + 6), zf - 9, zf + 3, 1, nv === 0 ? 2 : 0);
      if (nv === 0) F().torno(G.cromo, [[6, 2.2], [8.4, 2.2], [9, 1.4]], 10, { eixo: [1, 0, 0], c: [x, (yc + hc / 2 + yf - R * 0.94) / 2, zf - 3] });   /* o parafuso que trava o farol */
    });
    if (nv < 2) caixinha(G.corpo, W * 0.355, yc + hc / 2 + 5, 4, 13, D * 0.45, D * 0.45 + 4, 1, 1);   /* a chavinha de cima */
    if (nv === 0) {
      var z = D + 0.05, y = yc + hc * 0.36, x0 = W * 0.13, T = DI(); marca(G.escuro, -W * 0.26, yc + hc * 0.32, 8.5, emZ(z));
      /* o relevo da frente: um trapézio de cantos redondos com a boca para cima */
      var tr = [[-0.275, 0.07], [-0.222, -0.31], [-0.2, -0.365], [-0.16, -0.385], [0.16, -0.385], [0.2, -0.365], [0.222, -0.31], [0.275, 0.07]].map(function (q) { return [q[0] * W, yc + q[1] * hc]; });
      for (i = 1; i < tr.length; i++) { var A = tr[i - 1], B = tr[i], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.sqrt(dx * dx + dy * dy), nx = dy / l * 0.8, ny = -dx / l * 0.8; chapado(G.costura, [[A[0] - nx, A[1] - ny], [A[0] + nx, A[1] + ny], [B[0] + nx, B[1] + ny], [B[0] - nx, B[1] - ny]], emZ(D + 0.03), -0.15); }
      chapado(G.costura, pil(x0 + 23, y, 62, 13, 5), emZ(z), -0.09); [x0, x0 + 11].forEach(function (x) { chapado(G.escuro, pil(x, y, 5.4, 5.4, 5), emZ(z + 0.06)); }); chapado(G.costura, pil(x0 + 21, y, 6, 6, 5), emZ(z + 0.06), -0.22); chapado(G.costura, pil(x0 + 39, y, 21, 7, 4), emZ(z + 0.06), -0.2); for (i = 0; i < 6; i++) chapado(G.costura, pil(x0 + 36 + i * 1.6, y, 0.7, 5, 1), emZ(z + 0.1), -0.42);
      [["CARREGANDO", -1], ["LIGADO", 11], ["TESTE", 21.5], ["DESLIGAR", 39]].forEach(function (t) { T.texto(G.escuro, t[0], x0 + t[1], y - 10.5, 1.8, emZ(z), { alinha: "centro", lx: 0.8 }); });
    }
    return [G, MAT_BLOCO];
  }

  /* ------------------------------------------------------------------ 7. REFLETOR
   * P (m): { W, H, D (espessura do corpo), g (inclinação para baixo, graus), mod } — mod 0: corpo preto, janela alta; mod 1: corpo branco com a marca.
   * Origem no apoio da parede, na altura do pivô */
  function matsRef(mod) { var c = mod === 1 ? "aço pintado branco" : "alumínio pintado preto"; return [["corpo", "corpo", "Carcaça", c], ["vidro", "face", "Vidro frontal pintado", mod === 1 ? "aço pintado branco" : "alumínio pintado preto"], ["funil", "refletor", "Refletor", "plástico branco azulado"], ["placa", "placa", "Placa de LED", "plástico branco azulado"], ["base", "base", "Base dos LEDs", "alumínio facetado do refletor", "plana"], ["led", "led", "LEDs", "acrílico amarelo do led", "plana"], ["suporte", "suporte", "Suporte em U", mod === 1 ? c : "metal preto"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "marca", "Marca e rasgos", mod === 1 ? "plástico cinza da marca" : "borracha preta", "plana"]]; }
  function refletor(P, nv) {
    var mod = P.mod === 1 ? 1 : 0, M = matsRef(mod), G = novas(M), S = novas(M), W = P.W * 1000, H = P.H * 1000, D = P.D * 1000, g = (P.g || 0) * RAD, k = nv === 0 ? 3 : nv === 1 ? 1 : 0, f = fRet(W, H, 3, k), i, j, u = W / 200;
    mede({ largura: [W, 60, 700], altura: [H, 50, 700], profundidade: [D, 12, 200], "inclinação": [P.g || 0, 0, 80] });
    var J = mod ? { x: 0, y: 0, w: 0.78, h: 0.745 } : { x: 0, y: 0.105, w: 0.81, h: 0.585 }, Q = mod ? { w: 0.55, h: 0.42, nx: 8, ny: 6 } : { w: 0.7, h: 0.47, nx: 11, ny: 8 }, jx = J.x * W, jy = J.y * H, jw = J.w * W, jh = J.h * H, fj = fRet(jw, jh, 2, k), cv = function (d, rm) { return fj(d, rm).map(function (p) { return [p[0] + jx, p[1] + jy]; }); }, qw = Q.w * W, qh = Q.h * H, zq = -D * 0.42, i0;
    if (nv === 2) { pele(G.corpo, [[f, 0, -D], [f, 0, -0.4]]); caixinha(G.funil, jx, jy, jw, jh, -1, 0, 0, 0); }
    else {
      pele(G.corpo, [[f, 7 * u, -D], [f, 1.5, -D * 0.6], [f, 0, -D * 0.5], [f, 0, -0.8], [f, 0.8, 0, 0.12], [f, 2.2, 0], [f, 2.5, -0.9, -0.2], [cv, -0.8, -0.95], [cv, -0.8, zq - 1.2]]);   /* ⚠ a carcaça é uma cuba aberta na janela: fechada na frente, ela tapava o funil e os LEDs */
      /* o vidro cobre a frente toda; pintado por trás menos na janela, por onde se vê o funil e a placa */
      F().abrir(G.vidro); (function () { var m = G.vidro, H0 = F(), A = f(2.5), Bj = fj(0).map(function (p) { return [p[0] + jx, p[1] + jy]; }), a = H0.anel(m, A.map(function (p) { return [p[0], p[1], -0.85, 0]; })), b = H0.anel(m, Bj.map(function (p) { return [p[0], p[1], -0.85, 0]; })), na = A.length; H0.chapa.triangular(A.concat(Bj), A.map(function (p, q) { return q; }), [Bj.map(function (p, q) { return na + q; })]).forEach(function (t) { var v = t.map(function (x) { return x < na ? a.i + x : b.i + x - na; }); H0.tri(m, v[0], v[1], v[2]); }); m.cascas = m.cascas || []; m.cascas.push([m.ini, m.f.length]); })();
      i0 = fRet(qw, qh, 4.6, k);   /* o canto precisa passar do maior recuo da placa (3,6): canto que fecha em zero deixa risco na folha de detalhes */
      (function () { var m = G.funil, H0 = F(); H0.abrir(m); var a = H0.anel(m, fj(-0.4).map(function (p) { return [p[0] + jx, p[1] + jy, -0.95, 0]; })), b = H0.anel(m, i0(0).map(function (p) { return [p[0] + jx, p[1] + jy, zq, -0.05]; })); H0.liga(m, a, b); m.cascas = m.cascas || []; m.cascas.push([m.ini, m.f.length]); })();
      pele(G.placa, [[i0, -0.3, zq - 1], [i0, -0.3, zq], [i0, 1.4, zq + 0.9, 0.05], [i0, 3, zq + 0.9], [i0, 3.6, zq + 0.3, -0.08]], { x: jx, y: jy });
      var px = (qw - 10) / Q.nx, py = (qh - 10) / Q.ny, lw = Math.min(px * 0.26, 2.6), lh = lw * 0.78, zl = zq + 0.6;
      for (i = 0; i < Q.nx; i++) for (j = 0; j < Q.ny; j++) { var x = jx + (i - (Q.nx - 1) / 2) * px, y = jy + (j - (Q.ny - 1) / 2) * py; if (nv === 0) chapado(G.base, [[x - lw * 1.25, y - lh], [x + lw * 1.25, y - lh], [x + lw * 1.25, y + lh], [x - lw * 1.25, y + lh]], emZ(zl), -0.12); chapado(G.led, [[x - lw * 0.9, y - lh * 0.8], [x + lw * 0.9, y - lh * 0.8], [x + lw * 0.9, y + lh * 0.8], [x - lw * 0.9, y + lh * 0.8]], emZ(zl + 0.06)); }
      if (nv === 0) for (i = 0; i < 9; i++) caixinha(G.corpo, (i - 4) * (W - 44 * u) / 8, 0, 2.6, H - 40 * u, -D - 4 * u, -D + 0.6, 0, 0);   /* as nervuras baixas do dissipador */
      if (nv === 0 && mod) { marca(G.escuro, 0, -H * 0.445, H * 0.055, emZ(-0.78)); }
    }
    /* o corpo gira no pivô: 0,63 da altura a partir de cima e meia espessura atrás da frente (foto) */
    var yp = -H * 0.13, zp = -D * 0.5, Z = H * 0.63 + 14, c = Math.cos(g), s = Math.sin(g), aw = W / 2 + 2.6, bw = 24 * Math.max(0.8, Math.min(1.5, u));
    cada(G, function (p) { var y = p[1] - yp, z = p[2] - zp; return [p[0], c * y - s * z, Z + s * y + c * z]; });
    /* suporte em U: a chapa na parede e os dois braços até o pivô */
    [-1, 1].forEach(function (q) { DI().barra(S.suporte, F().chapa.virado([[2.4, -bw / 2], [Z, -bw / 2], [Z + bw * 0.35, -bw * 0.35], [Z + bw / 2, 0], [Z + bw * 0.35, bw * 0.35], [Z, bw / 2], [2.4, bw / 2]]), q > 0 ? aw : -aw - 2.4, q > 0 ? aw + 2.4 : -aw, 0); if (nv < 2) { F().torno(S.metal, [[q * (aw - 3), 3], [q * (aw + 3.4), 3], [q * (aw + 3.4), 8.4], [q * (aw + 4.8), 8.4], [q * (aw + 4.8), 5.6], [q * (aw + 9), 5.6]], nv === 0 ? 12 : 6, { eixo: [1, 0, 0], c: [0, 0, Z] }); } });
    caixinha(S.suporte, 0, 0, 2 * aw + 4.8, bw, 0, 2.4, 0, 0); if (nv === 0) [-1, 0, 1].forEach(function (q) { chapado(S.escuro, pil(q * aw * 0.62, 0, q ? 16 * u : 9 * u, 6.5 * u, 4), emZ(2.46)); });
    Object.keys(G).forEach(function (a) { var m = G[a], b = S[a], n = m.v.length, nf = m.f.length; b.v.forEach(function (p) { m.v.push([p[0], p[1], p[2], p[3] || 0]); }); b.f.forEach(function (t) { m.f.push([t[0] + n, t[1] + n, t[2] + n]); }); if (b.cascas) m.cascas = (m.cascas || []).concat(b.cascas.map(function (z) { return [z[0] + nf, z[1] + nf]; })); });
    return [G, M];
  }

  /* ------------------------------------------------------------------ 8. BALIZADOR
   * P (m): { W, H, D, mod } — mod 0: moldura preta com a grade de aletas (a caixa atrás tem D); mod 1: placa 4 × 2 com a janela de aletas; mod 2: a mesma placa com o difusor liso;
   * mod 3: o de solo, corpo preto redondo com o anel de luz. No piso (o mod 3 e o mod 0 com piso = 1) a frente vira para cima */
  function matsBal(mod) { var c = mod === 0 || mod === 3 ? "alumínio pintado preto" : "Plástico branco"; return [["corpo", "corpo", "Moldura e corpo", c], ["aleta", "aleta", "Aletas", c], ["difusor", "difusor", "Difusor", mod === 0 || mod === 2 ? "acrílico leitoso cinza" : "difusor leitoso"], ["friso", "friso", "Sombra dos degraus", c, "plana"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "fenda", "Fendas", "borracha preta", "plana"]]; }
  function balizador(P, nv) {
    var mod = Math.round(P.mod || 0), M = matsBal(mod), G = novas(M), W = P.W * 1000, H = P.H * 1000, D = P.D * 1000, k = nv === 0 ? 3 : nv === 1 ? 1 : 0, i, piso = P.piso === 1 || mod === 3;
    mede({ largura: [W, 25, 600], altura: [H, 25, 600], profundidade: [D, 15, 400] });
    if (mod === 3) {
      var n = nv === 0 ? 40 : nv === 1 ? 18 : 10, R = W / 2, ha = Math.min(8, D * 0.09), ht = 2, rn = P.nicho > 0 ? P.nicho * 500 : R * 0.86, T = F().torno, z = { eixo: [0, 0, 1] };
      T(G.corpo, nv === 2 ? [[ha, R], [ha + ht, R]] : [[ha, R - 0.5], [ha + 0.4, R], [ha + ht - 0.7, R], [ha + ht, R - 0.8]], n, z); T(G.difusor, [[0, R - 1.2], [ha, R - 1.2]], n, z);
      var hb = D - ha - ht, hr = nv === 0 ? hb * 0.15 : 0; T(G.corpo, [[-hb + hr, rn], [0.2, rn]], n, z);
      if (hr) {   /* o pé tem o rasgo por onde o cabo sai: um anel aberto de 46 graus */
        var an = [], q0 = 205 * RAD + 23 * RAD, dq = TAU - 46 * RAD, ns = 34, Cb = F().Bruta(); for (i = 0; i <= ns; i++) an.push([rn * Math.cos(q0 + dq * i / ns), rn * Math.sin(q0 + dq * i / ns)]); for (i = ns; i >= 0; i--) an.push([(rn - 2.2) * Math.cos(q0 + dq * i / ns), (rn - 2.2) * Math.sin(q0 + dq * i / ns)]);
        DI().barra(Cb, F().chapa.virado(an), -hb, -hb + hr + 0.1, 0); var n0 = G.corpo.v.length, nf = G.corpo.f.length; Cb.v.forEach(function (p) { G.corpo.v.push([p[1], p[2], p[0], 0]); }); Cb.f.forEach(function (t) { G.corpo.f.push([t[0] + n0, t[1] + n0, t[2] + n0]); }); if (Cb.cascas) G.corpo.cascas = (G.corpo.cascas || []).concat(Cb.cascas.map(function (c) { return [c[0] + nf, c[1] + nf]; }));
      }
    } else if (mod === 0) {
      var e = Math.min(9, D * 0.14), b = Math.min(H * 0.15, 16), lx = W * 0.09, f = fRet(W, H, 2, k), jw = W - 2 * lx, jh = H - 2 * b, fj = fRet(jw, jh, 1.2, k), na = 5, pa = jh / (na + 1);
      if (nv === 2) { pele(G.corpo, [[f, 1, 0], [f, 0, D - 1]]); caixinha(G.difusor, 0, 0, jw, jh, D - 2, D - 0.4, 0, 0); for (i = 1; i <= na; i += 2) caixinha(G.aleta, 0, -jh / 2 + i * pa, jw, pa * 0.5, D - 1, D, 0, 0); }
      else {
        pele(G.corpo, [[f, 4, 0], [f, 4, D - e], [f, 0, D - e], [f, 0, D - e + 1.6], [f, Math.min(b, lx) * 0.55, D - 0.8, 0.05], [f, Math.min(b, lx) * 0.62, D], [fj, 0, D], [fj, 0, D - e * 0.9, -0.25]], { tri: 6 }); pele(G.difusor, [[fj, 0.2, D - e - 1], [fj, 0.2, D - e * 0.85]]);
        for (i = 1; i <= na; i++) DI().barra(G.aleta, F().chapa.virado([[D - e * 0.8, -jh / 2 + i * pa - pa * 0.05], [D - 1.2, -jh / 2 + i * pa - pa * 0.3], [D - 0.2, -jh / 2 + i * pa - pa * 0.24], [D - 0.2, -jh / 2 + i * pa + pa * 0.12], [D - e * 0.8, -jh / 2 + i * pa + pa * 0.2]]), -jw / 2 - 0.4, jw / 2 + 0.4, 0);
        if (nv === 0) [-1, 1].forEach(function (s) { var x = s * (W / 2 - lx * 0.52), z = D - 1; F().torno(G.metal, [[z - 1, 2.8], [z + 0.6, 2.8], [z + 1, 1.8]], 12, { eixo: [0, 0, 1], c: [x, 0, 0] }); cruz(G.escuro, x, 0, 1.6, z + 1.05); });
      }
    } else {
      /* a placa da foto: lados em arco (a barriga é 1,02 da largura das pontas) e a frente abaulada */
      var kk = nv === 0 ? 10 : nv === 1 ? 4 : 1, zf = 9.5, fp = function (d) { var o = [], a = W / 2 - d, y = H / 2 - d, q; for (q = 0; q <= kk; q++) { var v = -1 + 2 * q / kk; o.push([a * (1 - 0.055 * v * v), y * v]); } for (q = 0; q <= kk; q++) { var w = 1 - 2 * q / kk; o.push([-a * (1 - 0.055 * w * w), y * w]); } return o; }, jx = W * (mod === 1 ? 0.49 : 0.4), jy = H * (mod === 1 ? 0.36 : 0.465), yj = mod === 1 ? -H * 0.085 : 0, fw = fRet(jx, jy, 1.8, nv === 2 ? 0 : k);
      if (nv === 2) { pele(G.corpo, [[fp, 0, 0], [fp, 0, 3], [fp, 4, zf]]); caixinha(G.difusor, 0, yj, jx, jy, zf - 1, zf + 0.2, 0, 0); }
      else {
        pele(G.corpo, [[fp, 0.6, 0], [fp, 0, 0.8], [fp, 0.2, 3.2], [fp, 2.6, 6.2, 0.04], [fp, 8, 8.2], [fp, 15, zf], [function () { return fw(0).map(function (q) { return [q[0], q[1] + yj]; }); }, 0, zf], [function () { return fw(mod === 1 ? 0.3 : 1.6).map(function (q) { return [q[0], q[1] + yj]; }); }, 0, mod === 1 ? zf - 7 : zf - 2.6, -0.12]], { tri: 6 });
        if (mod === 2) pele(G.difusor, [[fw, 1.4, zf - 2.7], [fw, 1.4, zf - 2.2]], { y: yj });
        else {   /* a rampa de degraus: embaixo quase na face, em cima no fundo da janela. Uma peça só; a sombra de cada degrau é tom (com sulco de verdade a linha sumia e voltava conforme a distância) */
          var nb = nv === 0 ? 14 : 5, pb = jy / nb, Pr = [[zf - 7.2, yj - jy / 2 + 0.2]];
          for (i = 0; i < nb; i++) { var y0 = yj - jy / 2 + i * pb, zt = zf - 6.6 + 5.8 * (1 - (i + 0.5) / nb); Pr.push([zt, y0 + (i ? 0 : 0.2)], [zt - 0.1, y0 + pb - 0.02]);
            if (nv === 0) (function (a, b, z) { chapado(G.friso, [[-jx / 2 + 0.4, a], [jx / 2 - 0.4, a], [jx / 2 - 0.4, b], [-jx / 2 + 0.4, b]], emZ(z + 0.03), -0.13); })(y0 + pb * 0.68, y0 + pb - 0.05, zt); }
          Pr.push([zf - 7.2, yj + jy / 2 - 0.2]); DI().barra(G.aleta, F().chapa.virado(Pr), -jx / 2 + 0.35, jx / 2 - 0.35, 0);
        }
        caixinha(G.corpo, 0, 0, Math.min(W * 0.72, 52), H * 0.62, -(D - zf), 0.4, 2, nv === 0 ? 2 : 0);
      }
    }
    if (piso) cada(G, function (p) { return [p[0], p[2] - (mod === 0 ? D - 3 : 0), -p[1]]; });   /* a frente olha para cima; o da grade fica rente ao piso (3 mm) */
    return [G, M];
  }

  /* ------------------------------------------------------------------ 9. TRILHO E SPOT
   * trilho: P (m): { L }. Perfil de 30 × 25 mm com as duas canaletas dos condutores; tampa numa ponta, alimentação na outra (x negativo) */
  var MAT_TRILHO = [["corpo", "corpo", "Trilho", "aço pintado branco"], ["ponta", "ponta", "Tampas e alimentação", "Plástico branco"], ["metal", "metal", "Condutores", "cobre"], ["escuro", "vao", "Vão do trilho", "borracha preta", "plana"]];
  function trilho(P, nv) {
    var G = novas(MAT_TRILHO), L = P.L * 1000, B = DI().barra, V = F().chapa.virado; mede({ comprimento: [L, 150, 6000] });
    if (nv === 2) caixinha(G.corpo, 0, 0, L, 30, 0, 25, 0, 0);
    else { B(G.corpo, V([[0, -15], [25, -15], [25, -6.5], [21.5, -6.5], [21.5, -11], [4, -11], [4, 11], [21.5, 11], [21.5, 6.5], [25, 6.5], [25, 15], [0, 15]]), -L / 2 + 0.6, L / 2 - 0.6, 0); [-1, 1].forEach(function (s) { caixinha(G.metal, 0, s * 9.9, L - 8, 1.6, 11, 13, 0, 0); }); chapado(G.escuro, [[-L / 2 + 1, -10.8], [L / 2 - 1, -10.8], [L / 2 - 1, 10.8], [-L / 2 + 1, 10.8]], emZ(4.08)); }
    caixinha(G.ponta, L / 2 - 3, 0, 6, 32, 0, 26, nv === 0 ? 1 : 0, nv === 0 ? 2 : 0); caixinha(G.ponta, -L / 2 + 31, 0, 62, 32, 0, 26, nv === 0 ? 1 : 0, nv === 0 ? 2 : 0);
    return [noTeto(G), MAT_TRILHO];
  }
  /* spot de trilho: P (m): { D (diâmetro), L (comprimento do corpo), g (inclinação a partir da vertical), a (giro em planta), zt (onde o adaptador encosta: a boca do trilho, ou 0 na laje), leve (1 = vários spots no mesmo trilho: menos facetas em cada um), lat (1 = o do kit, preso pela lateral) }.
     O corpo é o cilindro de fundo redondo da foto; o adaptador (43 × 43 × 30 no corpo de Ø 59), a gola e o braço de Ø 20 foram medidos nas fotos de trás e de lado e crescem com o diâmetro */
  function pivo(D, noTrilho) { return D / 0.059 * (noTrilho ? 0.045 : 0.065); }   /* de onde o adaptador encosta até o ponto em que o corpo gira (m) */
  var MAT_CABECA = [["corpo", "corpo", "Corpo e braço", "Plástico branco"], ["adaptador", "adaptador", "Adaptador", "Plástico branco"], ["lente", "lente", "Lente e refletor", "alumínio facetado do refletor"], ["led", "led", "LED", "acrílico creme do led"]];
  function cabeca(P, nv) {
    var G = novas(MAT_CABECA), R = P.D * 500, L = P.L * 1000, z0 = (P.zt || 0) * 1000, g = (P.g || 0) * RAD, az = (P.a || 0) * RAD, leve = P.leve > 0, n = nv === 0 ? (leve ? 20 : 36) : nv === 1 ? 16 : 8, u = R / 29.5, i, H = F();
    mede({ "diâmetro": [R, 8, 200], comprimento: [L, 20, 700], "inclinação": [P.g || 0, 0, 90] });
    var S = [], q = nv === 0 ? (leve ? 5 : 7) : nv === 1 ? 3 : 2, rf = Math.min(R, L * 0.5); for (i = 0; i <= q; i++) { var a = PI / 2 * i / q; S.push([rf * (1 - Math.cos(a)) * 0.9, R * Math.sin(a)]); }
    S = S.concat(nv === 2 ? [[L, R]] : [[L - 0.8, R], [L, R - 0.8], [L, R * 0.86], [L - 0.7, R * 0.84], [L - 6 * u, R * 0.82]]);
    H.torno(G.corpo, S, n, { eixo: [0, 0, 1] }); lente(G, R * 0.82, nv === 2 ? L + 0.3 : L - 5 * u, nv, 0, 0, leve ? 24 : 64);
    /* o adaptador encosta no teto ou entra no trilho; o corpo inclina em volta do ponto de trás (o facho sai do pivô) e gira em planta */
    var lat = P.lat === 1, ha = lat ? 33 * u : z0 > 0 ? 20 * u : 30 * u, za = z0 + ha, py = z0 + 1000 * pivo(P.D, z0 > 0), cg = Math.cos(g), sg = Math.sin(g), ca = Math.cos(az), sa = Math.sin(az), y0 = 0, w0 = 0;
    if (lat) { y0 = R; w0 = -L * 0.3; py = za + 8 * u; }   /* o do kit prende pela lateral, a 0,3 do comprimento a partir do fundo */
    var rot = function (p) { var a = p[1] + y0, b = p[2] + w0, y = a * cg + b * sg, z = -a * sg + b * cg; if (lat) { y = -a * cg + b * sg; z = a * sg + b * cg; } return [p[0] * ca + y * sa, -p[0] * sa + y * ca, z + py]; };
    ["corpo", "lente", "led"].forEach(function (k) { G[k].v = G[k].v.map(function (p) { var q = rot(lat ? [-p[0], p[1], p[2]] : p); return [q[0], q[1], q[2], p[3] || 0]; }); });
    var wa = (lat ? 33 : 43) * u, d0 = z0 > 0 ? z0 - 0.2 : 0; caixinha(G.adaptador, 0, 0, wa, wa, d0, za, nv === 0 ? 3 : 0, nv === 0 ? 2 : 0);
    var ng = nv === 0 ? (leve ? 12 : 24) : 8; if (lat) disco(G.adaptador, 0, 0, 7 * u, za - 0.3, py + 1.2 * u, ng);
    else { var hg = (z0 > 0 ? 4 : 6) * u; H.torno(G.adaptador, nv === 2 ? [[za - 0.3, 10 * u], [py, 9 * u]] : [[za - 0.3, 16.5 * u], [za + hg * 0.45, 16 * u], [za + hg, 13.5 * u], [za + hg, 10.4 * u], [py - 2 * u, 9.6 * u], [py + 3 * u, 7.6 * u], [py + 5.5 * u, 3.6 * u]], ng, { eixo: [0, 0, 1] }); }
    return [noTeto(G), MAT_CABECA];
  }

  /* ------------------------------------------------------------------ a peça é branca e fica acesa: na foto a sombra de contato quase não aparece (0,35 dela); nas pretas ela não muda nada */
  function claro() { return 0.35; }
  var GERADORES = { ele_plafon: plafon, ele_spot: spot, ele_tartaruga: tartaruga, ele_bocal: bocal, ele_calha: calha, ele_linear: linear, ele_emergencia: emergencia, ele_bloco_emerg: blocoEmerg, ele_refletor: refletor, ele_balizador: balizador, ele_trilho: trilho, ele_spot_trilho: cabeca };
  var EleFotoLum = {
    VERSAO: 1, GERADORES: GERADORES, MOLDURA: MOLDURA, TOM_A_PARTE: true, pivoSpot: pivo,
    ORCAMENTO: { ele_plafon: 2200, ele_spot: 3600, ele_tartaruga: 5200, ele_bocal: 3600, ele_calha: 5200, ele_linear: 900, ele_emergencia: 3400, ele_bloco_emerg: 4600, ele_refletor: 3000, ele_balizador: 2600, ele_trilho: 700, ele_spot_trilho: 3200 },
    SOMBRA: { ele_plafon: claro, ele_spot: function (P) { return P.rec === 1 ? 0.22 : 0.4; }, ele_bocal: claro, ele_linear: claro, ele_calha: function () { return 0.5; }, ele_emergencia: claro, ele_bloco_emerg: function () { return 0.7; }, ele_trilho: function () { return 0.5; }, ele_spot_trilho: function () { return 0.5; }, ele_refletor: function () { return 0.14; }, ele_tartaruga: function (P) { return P.mod === 1 ? 0.75 : 0.35; }, ele_balizador: function (P) { return P.mod === 0 ? 0.6 : 0.4; } }
  };
  /* hid:geometria-fim */
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoLum;
  global.EleFotoLum = EleFotoLum;
})(typeof window !== "undefined" ? window : globalThis);
