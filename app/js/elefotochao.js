/* =====================================================================
 * elefotochao.js (EleFotoChao) — A PARTE ELÉTRICA QUE FICA NO CHÃO, COMO ELA É NA OBRA (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): nas pranchas elétricas, a caixa e a fiação que vão no chão com o detalhe real das famílias. Até aqui o
 * projeto elétrico usava a caixa de inspeção do ESGOTO no lugar da caixa de passagem, e a haste de aterramento não existia.
 *
 * É o mesmo motor das caixas de esgoto do catálogo (js/hidpecafoto.js e js/hidcaixafoto.js) com outras fichas. Quem chama é o js/elefoto.js
 * (EleFoto.gerar), que procura aqui o gerador que ele não tem.
 *
 *   ele_caixa_enterrada     caixa de passagem de concreto pré-moldado, tijolo maciço ou bloco de concreto, com tampa de concreto e fundo de brita
 *   ele_caixa_piso_pvc      caixa de passagem de PVC para piso, com a tampa preta de sulcos e o adaptador de borracha em degraus
 *   ele_haste               haste de aterramento cobreada, com o grampo olhal
 *   ele_caixa_aterramento   caixa de inspeção do aterramento (balde de polipropileno, tubo de PVC ou anel de concreto) com tampa
 *
 * ⚠ ORIGEM DAS MEDIDAS (as que não são cota ficam escritas como proporção; a família repete isso no parâmetro Cotas_a_conferir)
 *   caixa de concreto, tijolo e bloco   medidas internas: a descrição da composição SINAPI (97881 a 97894). Parede, tampa e brita: DERIVADAS dos
 *       coeficientes do analítico de 06/2026: volume da tampa ÷ 7 cm dá sempre um quadrado exato, a medida externa da caixa (0,0091 m³ → 0,36 m na de
 *       0,30 = parede de 3 cm; 0,0175 → 0,50 = 10 cm no tijolo); brita de 10 cm (0,036 m³ → 0,60 m de lado). Tijolo 5 × 10 × 20 e bloco 9 × 19 × 39
 *       são os insumos da mesma composição. Alça da tampa: prática de obra, a conferir.
 *   caixa de PVC de piso   Ø 300 e altura 311 mm (página do produto do fabricante) e a porta-tampa da mesma linha das caixas de inspeção; os degraus do
 *       adaptador são as oito bitolas de 3/4" a 4" que a página cita; a altura de cada degrau é proporção da foto.
 *   haste   Ø 14,3 (5/8") e 17,3 mm (3/4"), 2,40 e 3,00 m: ficha do fabricante. Ponta e chanfro: proporção.
 *   grampo  proporção da foto em cima do diâmetro da haste (nenhuma ficha lida traz as cotas).
 *   caixa de aterramento   diâmetro e altura: a descrição do insumo SINAPI (34643, 34641, 41480, 41475, 41474, 41476); espessura e tampa: proporção.
 *
 * ⚠ BOCAS: o furo da parede fica onde a família põe o conector; nada aqui decide posição de boca.
 *
 * SISTEMA: mm; y = 0 no piso acabado (topo da tampa), para baixo negativo; X e Z em planta, centro da caixa na origem.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, raio de arredondamento e segmentos de malha; nenhum valor de norma */
  var TAU = Math.PI * 2, PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function CF() { return dep("HidCaixaFoto", "./hidcaixafoto.js"); }
  function E() { return dep("EleFoto", "./elefoto.js"); }
  function R() { return F().chapa; }

  /* sorteio com semente: a pedra e a junta caem sempre no mesmo lugar (a malha é a mesma a cada desenho e o arquivo salvo não muda) */
  function sorte(s) { var x = s || 1; return function () { x = (x * 16807) % 2147483647; return x / 2147483647; }; }
  /* triângulo com a face virada para o lado n */
  function tri(m, a, b, c, n) {
    var A = m.v[a], B = m.v[b], C = m.v[c], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
    var k = (u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2];
    if (k >= 0) F().tri(m, a, b, c); else F().tri(m, a, c, b);
  }
  function cx(m, x0, x1, y0, y1, z0, z1) { var i = m.v.length; F().loft(m, [[[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]]); return i; }
  /* os quatro lados em planta: n = normal para fora, u = direção do comprimento */
  var LADOS = [{ n: [1, 0], u: [0, -1] }, { n: [-1, 0], u: [0, 1] }, { n: [0, 1], u: [1, 0] }, { n: [0, -1], u: [-1, 0] }];   /* +X, −X, +Z, −Z */
  function noLado(L, d, u, y) { return [L.n[0] * d + L.u[0] * u, y, L.n[1] * d + L.u[1] * u]; }

  /* ------------------------------------------------------------------ PAREDE EM VOLTA (concreto ou o miolo de argamassa da alvenaria): um corpo só, sem emenda
   * nos cantos, com o furo redondo do eletroduto atravessando a parede. o = { X, Z (meia medida externa), t (parede), y0, y1, furos: [r | 0 por lado], yf, n } */
  function volta(m, o) {
    var H = F(), T = R(), k, i, ids = {}, dx = [o.X, o.Z], nd = o.n >= 20 ? 3 : 1;   /* a beirada partida em três: sem os pontos do meio, a sombra de contato do canto se espalhava pela face inteira em triângulos */
    function vt(p, l) { var c = Math.round(p[0] * 100) + "," + Math.round(p[1] * 100) + "," + Math.round(p[2] * 100); if (ids[c] == null) { ids[c] = m.v.length; m.v.push([p[0], p[1], p[2], l || 0]); } return ids[c]; }
    function retf(ids4, n) { tri(m, ids4[0], ids4[1], ids4[2], n); tri(m, ids4[0], ids4[2], ids4[3], n); }
    function parte3(q) { var s = [], a, b, h; for (a = 0; a < q.length; a++) { b = q[(a + 1) % q.length]; for (h = 0; h < nd; h++) s.push([q[a][0] + (b[0] - q[a][0]) * h / nd, q[a][1] + (b[1] - q[a][1]) * h / nd]); } return s; }
    function conta(n0, n1) { var s = []; for (var h = n0; h < n1; h++) s.push(h); return s; }
    H.abrir(m); m.luz = true;
    LADOS.forEach(function (L, j) {
      var fora = L.n[0] ? dx[0] : dx[1], larg = L.n[0] ? dx[1] : dx[0], r = o.furos[j] || 0, aneis = [];
      [[fora, larg, 1], [fora - o.t, larg - o.t, -1]].forEach(function (f) {
        var n = [L.n[0] * f[2], 0, L.n[1] * f[2]], pts = parte3([[-f[1], o.y0], [f[1], o.y0], [f[1], o.y1], [-f[1], o.y1]]), nb = pts.length, id = pts.map(function (p) { return vt(noLado(L, f[0], p[0], p[1])); });
        if (!r && nd === 1) { retf(id, n); return; }
        if (!r) { T.triangular(pts, conta(0, nb), []).forEach(function (t) { tri(m, id[t[0]], id[t[1]], id[t[2]], n); }); return; }
        /* ⚠ o anel em volta do furo não é enfeite: sem ele a sombra do arremate se esticava do furo até a beirada em triângulos compridos, e a parede saía com uma estrela clara */
        var rz = Math.min(r + 34, larg - 6, o.y1 - o.yf - 3, o.yf - o.y0 - 3), ci = T.circulo(r, o.n).map(function (p) { return [p[0], o.yf + p[1]]; }), ic = ci.map(function (p) { return vt(noLado(L, f[0], p[0], p[1]), 0.05); });
        var fora2 = ic, cb = ci; if (rz > r + 4) {
          cb = T.circulo(rz, o.n).map(function (p) { return [p[0], o.yf + p[1]]; }); fora2 = cb.map(function (p) { return vt(noLado(L, f[0], p[0], p[1]), 0); });
          for (var h = 0; h < o.n; h++) retf([ic[h], ic[(h + 1) % o.n], fora2[(h + 1) % o.n], fora2[h]], n);
        }
        var todos = pts.concat(cb), tid = id.concat(fora2);
        T.triangular(todos, conta(0, nb), [conta(nb, nb + o.n)]).forEach(function (t) { tri(m, tid[t[0]], tid[t[1]], tid[t[2]], n); });
        aneis.push(ic);
      });
      if (r) for (i = 0; i < o.n; i++) {   /* o túnel do furo, virado para o eixo dele */
        k = (i + 1) % o.n; var a = (i + 0.5) / o.n * TAU, c = Math.cos(a), s = Math.sin(a), nn = [-L.u[0] * c, -s, -L.u[1] * c];
        tri(m, aneis[0][i], aneis[0][k], aneis[1][k], nn); tri(m, aneis[0][i], aneis[1][k], aneis[1][i], nn);
      }
    });
    [[o.y1, 1], [o.y0, -1]].forEach(function (f) {
      var q = [[1, 1], [-1, 1], [-1, -1], [1, -1]], topo = parte3(q.map(function (p) { return [p[0] * o.X, p[1] * o.Z]; })), base = parte3(q.map(function (p) { return [p[0] * (o.X - o.t), p[1] * (o.Z - o.t)]; }));
      topo = topo.map(function (p) { return vt([p[0], f[0], p[1]]); }); base = base.map(function (p) { return vt([p[0], f[0], p[1]]); });
      for (i = 0; i < topo.length; i++) { k = (i + 1) % topo.length; retf([topo[i], topo[k], base[k], base[i]], [0, f[1], 0]); }
    });
    H.fechar(m);
  }

  /* ------------------------------------------------------------------ TAMPA DE CONCRETO: placa com a quina quebrada e a alça de vergalhão no rebaixo */
  function tampaConcreto(G, X, Z, e, nv) {
    var H = F(), P = E(), m = G.tampa, W = R().Obra(m), k = nv === 0 ? 2 : 1, q = nv === 0 ? 5 : 0.01, grande = Math.min(X, Z) >= 400, al = nv < 2 ? (grande ? [-X * 0.52, X * 0.52] : [0]) : [];
    function an(d, y, l) { return W.anel(P.poli(P.ret(2 * X, 2 * Z), d, 4, k), y, l); }
    H.abrir(m);
    var t = nv === 0 ? an(q, 0, 0.05) : an(0, 0), b = an(nv === 0 ? 4 : 0, -e), L = nv === 0 ? [t, an(0, -q), an(0, -e + 4), b] : [t, b], fu = []; W.regiao(W.volta(L), [], false);
    al.forEach(function (x) {   /* rebaixo oblongo atravessado: 110 × 46 mm, 22 mm de fundo */
      var ob = P.poli(P.ret(46, 110), 0, 22.9, nv === 0 ? 4 : 2).map(function (p) { return [p[0] + x, p[1]]; }), fb = P.poli(P.ret(46, 110), 6, 16.9, nv === 0 ? 4 : 2).map(function (p) { return [p[0] + x, p[1]]; });
      var a = W.anel(ob, 0), c = W.anel(fb, -22); W.faixa(a, c, true); W.regiao(c, [], true); fu.push(a);
    });
    W.regiao(t, fu, true); H.fechar(m);
    al.forEach(function (x) {   /* a alça: vergalhão de 8 mm deitado no rebaixo, com as pontas dobradas para dentro do concreto */
      var cam = [[-49, -34], [-49, -14], [-43, -8], [43, -8], [49, -14], [49, -34]], n = nv === 0 ? 8 : 5, r = 4, ta = cam.map(function (p, i) { var a = cam[Math.max(0, i - 1)], c = cam[Math.min(cam.length - 1, i + 1)], z = c[0] - a[0], y = c[1] - a[1], l = Math.sqrt(z * z + y * y); return [z / l, y / l]; });
      H.loft(G.ferro, cam.map(function (p, i) { return R().circulo(r, n).map(function (c) { return [x + c[0], p[1] + c[1] * ta[i][0], p[0] - c[1] * ta[i][1]]; }); }));
    });
  }

  /* ------------------------------------------------------------------ ALVENARIA: fiadas assentadas em cata-vento (cada lado começa num canto; a fiada de cima, no outro),
   * com a junta 4 mm para dentro. O tijolo que o eletroduto corta é cortado no lugar, como o pedreiro faz.
   * o = { X, Z, t, y0, y1, c (comprimento da peça), h (altura da peça), junta, furos, yf, nivel } */
  function alvenaria(m, o) {
    var nf = Math.max(1, Math.round((o.y1 - o.y0) / (o.h + o.junta))), passo = (o.y1 - o.y0) / nf, hp = Math.min(o.h, passo - 4), f, j;
    if (o.nivel) { for (f = 0; f < nf; f++) { var y = o.y0 + f * passo + passo - hp, X = o.X, Z = o.Z, i0 = o.t - 6; volta(m, { X: X, Z: Z, t: i0, y0: y, y1: y + hp, furos: [0, 0, 0, 0], yf: 0, n: 0 }); } return; }
    for (f = 0; f < nf; f++) for (j = 0; j < 4; j++) {
      var L = LADOS[j], impar = f % 2, fora = L.n[0] ? o.X : o.Z, meio = L.n[0] ? o.Z : o.X, yb = o.y0 + f * passo + (passo - hp), a = -meio + (impar ? o.t + o.junta : 0), b = meio - (impar ? 0 : o.t + o.junta), cort = [];
      var comp = b - a, u = a, r = o.furos[j] ? o.furos[j] + 14 : 0, inv = impar ? 1 : 0;
      while (u < b - 1) { var v = Math.min(b, u + o.c); if (b - v < 45 && b - v > 0) v = Math.min(b, u + (b - u) * 0.5); cort.push([u, v]); u = v + o.junta; }
      if (inv) cort = cort.map(function (c) { return [a + b - c[1], a + b - c[0]]; });
      cort.forEach(function (c) {
        var ps = [c]; if (r && yb < o.yf + r && yb + hp > o.yf - r) { ps = []; if (c[0] < -r) ps.push([c[0], Math.min(c[1], -r)]); if (c[1] > r) ps.push([Math.max(c[0], r), c[1]]); }
        ps.forEach(function (p) { if (p[1] - p[0] < 12) return; var d0 = fora - (o.t - 6), q = [noLado(L, d0, p[0], 0), noLado(L, fora, p[1], 0)]; cx(m, Math.min(q[0][0], q[1][0]), Math.max(q[0][0], q[1][0]), yb, yb + hp, Math.min(q[0][2], q[1][2]), Math.max(q[0][2], q[1][2])); });
      });
      void comp;
    }
  }

  /* ------------------------------------------------------------------ BRITA: a camada e as pedras soltas por cima (dentro da caixa) e na beirada */
  function pedra(m, x, y, z, r, al) {   /* octaedro torto: oito faces */
    var H = F(), a = al() * TAU, p = [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]].map(function (q) { var k = r * (0.75 + 0.45 * al()), c = Math.cos(a), s = Math.sin(a); return [x + (q[0] * c - q[2] * s) * k, y + (al() - 0.5) * r * 0.5, z + (q[0] * s + q[2] * c) * k]; });
    H.abrir(m); var i = m.v.length; p.forEach(function (q) { m.v.push(q); }); m.v.push([x + (al() - 0.5) * r * 0.5, y + r * (0.6 + 0.3 * al()), z + (al() - 0.5) * r * 0.5], [x, y - r * 0.75, z]);
    for (var k = 0; k < 4; k++) { H.tri(m, i + k, i + 4, i + (k + 1) % 4); H.tri(m, i + (k + 1) % 4, i + 5, i + k); } H.fechar(m);
  }
  function brita(m, o) {   /* o = { X, Z (meia medida da camada), xi, zi (meia medida do vão da caixa), y0, y1, nivel } */
    var al = sorte(Math.round(o.X * 7 + o.xi)), i, j, px, pz, nx, nz; cx(m, -o.X, o.X, o.y0, o.y1 - (o.nivel ? 0 : 5), -o.Z, o.Z); if (o.nivel) return;
    px = Math.max(27, 2 * o.xi / 13); nx = Math.max(2, Math.floor(2 * o.xi / px)); pz = Math.max(27, 2 * o.zi / 13); nz = Math.max(2, Math.floor(2 * o.zi / pz));
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) { var r = 11 + 7 * al(); pedra(m, -o.xi + (i + 0.5 + (al() - 0.5) * 0.6) * 2 * o.xi / nx, o.y1 - 3, -o.zi + (j + 0.5 + (al() - 0.5) * 0.6) * 2 * o.zi / nz, r, al); }
    LADOS.forEach(function (L) { var fora = L.n[0] ? o.X : o.Z, meio = L.n[0] ? o.Z : o.X, n = Math.min(16, Math.round(2 * meio / 42)); for (i = 0; i < n; i++) for (j = 0; j < 3; j++) { var p = noLado(L, fora - 2, -meio + (i + 0.5 + (al() - 0.5) * 0.7) * 2 * meio / n, 0); pedra(m, p[0], o.y0 + (j + 0.5 + (al() - 0.5) * 0.5) * (o.y1 - o.y0) / 3, p[2], 11 + 8 * al(), al); } });
  }

  /* P (metros): cx, cz, ch (internas), pa (parede), te (tampa), br (brita), fb (quanto a brita passa da caixa), dn (mm, furo do eletroduto), yb (eixo das bocas acima do fundo),
     f0..f3 (1 = furo nos lados +X, −X, +Z, −Z), t (0 concreto, 1 tijolo, 2 bloco), ab (1 = sem a tampa, para mostrar por dentro) */
  /* ⚠ o furo é pelo diâmetro de FORA do duto, não pelo DN: o PEAD DN 100 tem 124,5 mm por fora (manual do fabricante) e atravessava a parede fechada quando
     o furo era DN + 12. PVC roscável pela tabela do catálogo; DN fora da tabela segue como estava. */
  var DE_DUTO = { 50: 56, 60: 59.1, 63: 63.4, 75: 74.9, 85: 87.6, 90: 89.5, 100: 124.5, 110: 112.7 };
  function furoDe(dn) { return DE_DUTO[Math.round(dn)] || dn; }
  function caixaEnterrada(P, nivel) {
    var H = F(), G = {}, k; ["corpo", "peca", "tampa", "ferro", "brita", "gola"].forEach(function (n) { G[n] = H.Bruta(); G[n].luz = true; });
    ["cx", "cz", "ch", "pa", "te", "br"].forEach(function (n) { if (!(P[n] > 0.01)) throw new Error("cota " + n + " fora do esperado (" + P[n] + " m)"); });
    var t = Math.round(P.t), e = P.pa * 1000, X = P.cx * 500 + e, Z = P.cz * 500 + e, te = P.te * 1000, y1 = -te, y0 = y1 - P.ch * 1000, yf = y0 + P.yb * 1000, r = (furoDe(P.dn) + 12) / 2, fr = [0, 1, 2, 3].map(function (i) { return P["f" + i] > 0.5 && nivel < 2 ? r : 0; });
    if (fr.some(function (q) { return q > 0; }) && (yf - r < y0 + 4 || yf + r > y1 - 4)) throw new Error("o furo de " + Math.round(2 * r) + " mm não cabe na altura da caixa: confira a altura das bocas");
    if (fr.some(function (q) { return q > 0; }) && r > Math.min(P.cx, P.cz) * 500 - 10) throw new Error("o eletroduto não cabe na largura da caixa");
    if (t === 0) volta(G.corpo, { X: X, Z: Z, t: e, y0: y0, y1: y1, furos: fr, yf: yf, n: nivel === 0 ? 24 : 12 });
    else {
      var d = nivel < 2 ? 4 : 0, bl = t === 2;   /* junta 4 mm para dentro da face da peça */
      volta(G.corpo, { X: X - d, Z: Z - d, t: e - d, y0: y0, y1: y1 - 1.5, furos: fr, yf: yf, n: nivel === 0 ? 24 : 12 });
      if (nivel < 2) alvenaria(G.peca, { X: X, Z: Z, t: e, y0: y0, y1: y1, c: bl ? 390 : 200, h: bl ? 190 : 50, junta: 10, furos: fr, yf: yf, nivel: nivel });
    }
    /* arremate de argamassa em volta do eletroduto */
    if (nivel === 0) LADOS.forEach(function (L, i) { if (fr[i]) { var f = L.n[0] ? X : Z; H.torno(G.gola, [[-6, r], [3, r], [3.5, r + 4], [1.5, r + 13], [-6, r + 17]], 24, { volta: true, eixo: [L.n[0], 0, L.n[1]], c: [L.n[0] * f, yf, L.n[1] * f] }); } });
    if (!(P.ab > 0.5)) tampaConcreto(G, X, Z, te, nivel);
    brita(G.brita, { X: X + P.fb * 1000, Z: Z + P.fb * 1000, xi: X - e, zi: Z - e, y0: y0 - P.br * 1000, y1: y0, nivel: nivel });
    k = t === 0 ? "Concreto da peça" : "Argamassa da peça";
    return [G, [["corpo", "corpo", t === 0 ? "Corpo de concreto pré-moldado" : "Junta e revestimento de argamassa", k], ["peca", "peca", t === 2 ? "Blocos de concreto 9 × 19 × 39" : "Tijolos maciços 5 × 10 × 20", t === 2 ? "Bloco de concreto da peça" : "Tijolo maciço da peça"],
      ["gola", "gola", "Arremate do eletroduto", "Argamassa da peça"], ["tampa", "tampa", "Tampa de concreto", "Concreto da peça"], ["ferro", "alca", "Alça de vergalhão", "aço preto oxidado"], ["brita", "brita", "Fundo de brita", "Brita da peça"]]];
  }

  /* ------------------------------------------------------------------ CAIXA DE PVC PARA PISO: a tampa preta com sulcos e a porta-tampa com nervuras (a mesma da caixa de inspeção
   * da linha), corpo liso com as marcas de corte redondas e o adaptador de borracha em degraus, um degrau para cada bitola */
  var DEGRAUS = [[110, 12], [85, 6], [75, 5.5], [60, 4.5], [50, 4], [40, 4], [32, 3.5], [25, 3.5]], MARCA = 57, ABA = 71;   /* [Ø do degrau, altura]; raio da marca de corte e da aba do adaptador: lidos na foto com a câmera ajustada (js não guarda a foto) */
  /* anel de raio `ra` em volta do eixo radial do lado L, encostado no cilindro de raio Rc (sai d mm dele) */
  function anelCil(L, Rc, y, ra, n, d) { return R().circulo(ra, n).map(function (q) { var u = q[0], w = Math.sqrt(Math.max(0, Rc * Rc - u * u)) + d; return noLado(L, w, u, y + q[1]); }); }
  function anelRto(L, w, y, ra, n) { return R().circulo(ra, n).map(function (q) { return noLado(L, w, q[0], y + q[1]); }); }
  function caixaPisoPvc(P, nivel) {
    var H = F(), T = R(), G = {}; ["corpo", "adapt"].forEach(function (n) { G[n] = H.Bruta(); G[n].luz = true; });
    ["d", "h", "lt", "la", "et", "yb"].forEach(function (n) { if (!(P[n] > 0.01)) throw new Error("cota " + n + " fora do esperado (" + P[n] + " m)"); });
    var Rc = P.d * 500, yb = -P.h * 1000, yf = -P.yb * 1000, n = nivel === 0 ? 48 : nivel === 1 ? 28 : 14, tp = CF().tampa({ lado: P.lt * 1000, aba: P.la * 1000, esp: P.et * 1000, Rcol: Rc - 4.9, nervuras: 8, nivel: nivel, girada: true, sulco: 1 }), e = 3.5, y1 = -34;
    G.tampa = tp.tampa; G.sulcos = tp.sulcos; G.porta = tp.porta;
    T.torno(G.corpo, nivel === 0 ? [[Rc, y1], [Rc, yb + 12], [Rc - 0.5, yb + 11], [Rc - 0.6, yb + 7], [Rc - 2.4, yb + 2.2], [Rc - 7, yb, 0.1], [0.5, yb], [0.5, yb + e], [Rc - 9, yb + e], [Rc - e, yb + 9], [Rc - e, y1]] : [[Rc, y1], [Rc, yb + 5], [Rc - 6, yb], [0.5, yb], [0.5, yb + e], [Rc - e, yb + e], [Rc - e, y1]], n);
    if (nivel < 2) LADOS.forEach(function (L, j) {
      var ns = nivel === 0 ? 32 : 18, w = Rc + 1.6, i;
      if (!(P["f" + j] > 0.5)) {   /* a marca de corte: cordão em volta do disco que se tira na obra */
        H.loft(G.corpo, [anelCil(L, Rc, yf, MARCA + 3, ns, -0.8), anelCil(L, Rc, yf, MARCA + 1.8, ns, 1.7), anelCil(L, Rc, yf, MARCA - 1.4, ns, 1.7), anelCil(L, Rc, yf, MARCA - 2.6, ns, -0.8)], { volta: true });
        if (nivel === 0) H.torno(G.corpo, [[-0.5, 1.4], [0.8, 1.2]], 6, { eixo: [L.n[0], 0, L.n[1]], c: noLado(L, Rc, 0, yf) }); return;
      }
      /* o adaptador: aba na curva do corpo e os degraus; na obra se corta no degrau da bitola do eletroduto, e é aí que ele acaba (dn) */
      var an = [anelCil(L, Rc, yf, ABA - 1, ns, -2), anelCil(L, Rc, yf, ABA, ns, 0), anelCil(L, Rc, yf, ABA, ns, 6), anelCil(L, Rc, yf, ABA - 1.5, ns, 7.5)], base = Rc + 5, ab = false;
      for (i = 0; i < DEGRAUS.length; i++) {
        var ra = DEGRAUS[i][0] / 2 + 2, al = DEGRAUS[i][1];
        if (!i) an.push(anelCil(L, Rc, yf, ra + 0.5, ns, 7.5));
        if (P.dn > DEGRAUS[i][0] + 1) { ab = true; break; }
        if (i) an.push(anelRto(L, base, yf, ra, ns));
        an.push(anelRto(L, base + al - 1.2, yf, ra, ns), anelRto(L, base + al, yf, ra - 1.2, ns)); base += al;
        if (P.dn >= DEGRAUS[i][0] - 3 || (DEGRAUS[i + 1] && P.dn > DEGRAUS[i + 1][0] + 1)) { ab = true; break; }
      }
      if (ab) { var rf = Math.min(P.dn, 110) / 2; an.push(anelRto(L, base, yf, rf, ns), anelRto(L, base - 10, yf, rf, ns)); }
      H.loft(G.adapt, an);   /* fechado nas duas pontas: a de dentro fica atrás da parede do corpo, a de fora é o fundo do corte */
      void w;
    });
    return [G, [["corpo", "corpo", "Corpo de PVC", "PVC azulado da caixa de piso"], ["porta", "porta-tampa", "Porta-tampa com nervuras", "PVC azulado da caixa de piso"], ["tampa", "tampa", "Tampa reforçada", "Tampa preta Tigre"], ["sulcos", "sulcos", "Sulcos da tampa", "Sombra da peça"], ["adapt", "adaptador", "Adaptador de borracha", "Borracha da peça"]]];
  }
  /* até onde o adaptador vai, do corpo para fora, para a bitola dada (é a cota do conector na família e o teste cobra que as duas sejam iguais) */
  function saidaAdaptador(dn) { var b = 5, i; for (i = 0; i < DEGRAUS.length; i++) { if (dn > DEGRAUS[i][0] + 1) break; b += DEGRAUS[i][1]; if (dn >= DEGRAUS[i][0] - 3 || (DEGRAUS[i + 1] && dn > DEGRAUS[i + 1][0] + 1)) break; } return b; }

  /* ------------------------------------------------------------------ HASTE E GRAMPO
   * P: d (Ø da haste, mm), l (comprimento), yt (topo da haste abaixo do piso), gr (1 = com grampo), yg (grampo abaixo do topo da haste), em metros */
  function grampo(G, d, y, nv) {
    var H = F(), T = R(), P = E(), k = d / 14.3, W = T.Obra(G.grampo), h = 6 * k, kc = nv === 0 ? 3 : 1;   /* meia altura da cinta; tudo em proporção da foto sobre a haste de 14,3 */
    function esc(p) { return p.map(function (q) { return [q[0] * k, q[1] * k]; }); }
    /* cinta fundida: por fora a ponta de um lado e o ressalto do parafuso do outro; por dentro a mesma forma, com o encosto da haste na ponta. A haste fica em (0, 0).
       As quinas saem arredondadas do molde (na foto são linhas de luz) */
    var FORA = esc([[-14, -3.6], [-5.4, -14], [15.2, -14], [24.2, -5.4], [24.2, 5.4], [15.2, 14], [-5.4, 14], [-14, 3.6]]), DENTRO = esc([[-9.8, 0], [-3.4, -9.6], [13.6, -9.6], [19.8, 0], [13.6, 9.6], [-3.4, 9.6]]), q = nv === 0 ? 0.9 * k : 0.01;
    function fo(d, yy) { return W.anel(P.poli(FORA, d, 3.6 * k - d, kc), yy); }
    function de(d, yy) { return W.anel(P.poli(DENTRO, -d, 3.6 * k + d, kc), yy); }
    H.abrir(G.grampo);
    var a = fo(q, y + h), b = fo(q, y - h), c = de(q, y + h), e = de(q, y - h); W.volta([a, fo(0, y + h - q), fo(0, y - h + q), b]); W.volta([c, de(0, y + h - q), de(0, y - h + q), e], true); W.regiao(a, [c], true); W.regiao(b, [e], false); H.fechar(G.grampo);
    /* o ressalto roscado */
    function oct(x, g) { return [[-7, -3.4], [-4.4, -6], [4.4, -6], [7, -3.4], [7, 3.4], [4.4, 6], [-4.4, 6], [-7, 3.4]].map(function (p) { return [x * k, y + p[1] * k * g, p[0] * k * g]; }); }
    H.loft(G.grampo, [oct(21, 0.97), oct(30.4, 0.97), oct(31.4, 0.86)]);
    /* parafuso: ponta encostada no cabo, rosca em anéis e a cabeça sextavada */
    var x0 = 9.5 * k, x1 = 38 * k, r = 5 * k, ps = 1.5 * k, pf = [[x0, r * 0.72]], s = x0 + 0.8 * k, ns = nv === 0 ? 14 : 7;
    if (nv === 0) while (s < x1 - ps) { pf.push([s, r * 0.84], [s + ps * 0.5, r]); s += ps; } else pf.push([s, r]);
    pf.push([x1, r * 0.9]); H.torno(G.grampo, pf, ns, { eixo: [1, 0, 0], c: [0, y, 0] });
    H.torno(G.grampo, [[x1, 7.2 * k], [x1 + 0.7 * k, 8.4 * k], [x1 + 6.2 * k, 8.4 * k], [x1 + 7 * k, 7.2 * k]], 6, { eixo: [1, 0, 0], c: [0, y, 0], fase: PI / 6 });
  }
  function haste(P, nivel) {
    var H = F(), G = { haste: H.Bruta(), grampo: H.Bruta() }, r = P.d / 2, yt = -P.yt * 1000, yb = yt - P.l * 1000, n = nivel === 0 ? 20 : nivel === 1 ? 10 : 6;
    if (!(P.d > 8 && P.d < 30)) throw new Error("diâmetro da haste fora do esperado (" + P.d + " mm)"); if (!(P.l > 0.5)) throw new Error("comprimento da haste fora do esperado (" + P.l + " m)");
    H.torno(G.haste, [[0, r - 1.2], [1.2, r], [P.l * 1000 - 28, r], [P.l * 1000 - 3, 1.8], [P.l * 1000, 0]], n, { eixo: [0, -1, 0], c: [0, yt, 0] }); void yb;
    if (P.gr > 0.5 && nivel < 2) grampo(G, P.d, yt - P.yg * 1000, nivel);
    return [G, [["haste", "haste", "Haste de aço cobreada", "Haste cobreada"], ["grampo", "grampo", "Grampo olhal", "Bronze do conector"]]];
  }

  /* ------------------------------------------------------------------ CAIXA DE INSPEÇÃO DO ATERRAMENTO
   * P: d (Ø interno), h (altura com a tampa), t (0 balde de polipropileno, 1 tubo de PVC com tampa de ferro fundido, 2 anel de concreto), fb (furo do cabo, mm; 0 = sem), yb, ab (1 = sem a tampa) */
  function caixaAterramento(P, nivel) {
    var H = F(), T = R(), G = {}, t = Math.round(P.t), r = P.d * 500, yb = -P.h * 1000, n = nivel === 0 ? 48 : nivel === 1 ? 24 : 12, i; ["corpo", "tampa", "relevo"].forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; });
    if (!(P.d > 0.1 && P.h > 0.1)) throw new Error("cota da caixa de aterramento fora do esperado");
    if (t === 0) {   /* balde cônico: aba dobrada em cima, fundo de canto redondo com a abertura da haste */
      var b = r * 0.86, e = 3, rb = 26, pf = [[r + e, -8], [r + 14, -8], [r + 14, -26], [r + 11.5, -26], [r + 11.5, -11.5], [r + e, -11.5]], k = nivel === 0 ? 5 : 2;
      for (i = 0; i <= k; i++) { var a = PI / 2 * i / k; pf.push([b + e - rb + rb * Math.cos(a), yb + rb - rb * Math.sin(a), 0.05]); }
      pf.push([60, yb], [60, yb + e]); for (i = k; i >= 0; i--) { a = PI / 2 * i / k; pf.push([b - rb + (rb - e) * Math.cos(a) + e * 0, yb + rb - (rb - e) * Math.sin(a)]); } pf.push([r, -11.5]);
      T.torno(G.corpo, pf, n);
    } else if (t === 1) T.torno(G.corpo, [[r + 4, -12], [r + 4, yb], [r, yb], [r, -12]], n);
    else T.torno(G.corpo, [[r + 30, -30], [r + 30, yb + 4], [r + 27, yb], [r + 3, yb], [r, yb + 4], [r, -30]], n);
    if (!(P.ab > 0.5)) {
      if (t === 0) {   /* tampa lisa encaixada na aba, com o anel de reforço e a pega */
        T.torno(G.tampa, [[r + 17, -2, 0.1], [r + 17.5, -4], [r + 17.5, -20], [r + 15, -20], [r + 15, -7.5], [0.5, -7.5], [0.5, 0], [r + 15.5, 0]], n);
        if (nivel === 0) [0.9, 0.62, 0.34].forEach(function (f) { T.torno(G.tampa, [[r * f, -1], [r * f + 1, 1.6], [r * f + 4, 1.6], [r * f + 5, -1]], n); });
      } else if (t === 1) {   /* ferro fundido: aro, tampa com a malha antiderrapante e os dois rasgos de levantar */
        T.torno(G.corpo, [[r + 22, -1], [r + 22, -13], [r - 6, -13], [r - 6, -9], [r + 7, -9], [r + 7, 0], [r + 21, 0]], n); T.torno(G.tampa, [[r + 5, -1], [r + 5, -8.5], [0.5, -8.5], [0.5, -0.5], [r + 4, -0.5]], n);
        if (nivel === 0) for (i = -5; i <= 5; i++) for (var j = -5; j <= 5; j++) { var x = i * r / 5.6, z = j * r / 5.6; if (x * x + z * z < (r - 12) * (r - 12) && !(Math.abs(j) === 4 && !i)) { var g = (i + j) % 2 ? 1 : 0, l = r / 13; cx(G.relevo, x - (g ? l : 3), x + (g ? l : 3), -1.5, 1.4, z - (g ? 3 : l), z + (g ? 3 : l)); } }
      } else {
        T.torno(G.tampa, [[r + 30, -5], [r + 30, -30], [0.5, -30], [0.5, 0], [r + 25, 0]], n);
        if (nivel === 0) H.loft(G.relevo, [[-46, -8], [-46, 14], [-38, 22], [38, 22], [46, 14], [46, -8]].map(function (p, q, L) { var a0 = L[Math.max(0, q - 1)], c0 = L[Math.min(5, q + 1)], dx = c0[0] - a0[0], dy = c0[1] - a0[1], l0 = Math.sqrt(dx * dx + dy * dy); return T.circulo(4, 8).map(function (c) { return [p[0] - c[1] * dy / l0, p[1] + c[1] * dx / l0, c[0]]; }); }));
      }
    }
    var M = [["Polipropileno preto da caixa", "Polipropileno preto da caixa", "Polipropileno preto da caixa"], ["pvc", "ferro fundido", "ferro fundido"], ["Concreto da peça", "Concreto da peça", "aço preto oxidado"]][t];
    return [G, [["corpo", "corpo", "Corpo da caixa", M[0]], ["tampa", "tampa", "Tampa", M[1]], ["relevo", "relevo", t === 2 ? "Alça da tampa" : "Relevo da tampa", M[2]]]];
  }

  var GERADORES = { ele_caixa_enterrada: caixaEnterrada, ele_caixa_piso_pvc: caixaPisoPvc, ele_haste: haste, ele_caixa_aterramento: caixaAterramento };
  var ORCAMENTO = { ele_caixa_enterrada: 9000, ele_caixa_piso_pvc: 9000, ele_haste: 2000, ele_caixa_aterramento: 4200 };
  var EleFotoChao = { VERSAO: 1, GERADORES: GERADORES, ORCAMENTO: ORCAMENTO, saidaAdaptador: saidaAdaptador, furoDe: furoDe, DEGRAUS: DEGRAUS, LADOS: LADOS };
  /* hid:geometria-fim */
  global.EleFotoChao = EleFotoChao;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoChao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
