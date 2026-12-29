/* =====================================================================
 * elefotoplaca.js (EleFotoPlaca) — A PLACA AVULSA (cega e com módulo cego) E O BARRAMENTO PENTE COMO NO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças elétricas no mesmo padrão das caixas de esgoto do catálogo. A placa avulsa era uma chapa de 2,5 mm com um retângulo preto por posto, e
 * com 2 e 3 postos ficava DEITADA: na linha comprada a 4×2 fica em pé, com os módulos deitados e empilhados. O pente era uma barra vermelha com dentes retos; o do catálogo é um
 * perfil cinza com um canal por fase, e o dente de cada fase dobra até todos ficarem no mesmo alinhamento.
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   placa          ficha Tramontina Liz DT-003-Rev.01 (perfil curvo de 9,5 mm, janela, suporte): a mesma do js/elefoto.js. Qual posto fica onde: foto de cada código na página do fabricante
 *                  (57106003 um posto em pé, 57106005 e 57106007 dois e três juntos, 57106006 dois afastados, 57106023 e 57106031 na 4×4). Na foto dos afastados os centros ficam a 44,7 mm,
 *                  dois passos de módulo. A marca em relevo tem 14 mm de largura, a 10 mm da ponta de baixo. ⚠ Placa 4×4 de 3, 4 e 5 postos não tem código na linha: a arrumação é derivada.
 *   módulo cego    ficha DT-019-Rev.01, p. 5 ("tampos cegos", cód. 57115090): 42 × 22 × 19 mm. Lido no desenho em escala: frente abaulada 0,4 mm, borda de 2 mm nas pontas e 1 mm nos lados,
 *                  três abas de 1,7 mm em cada ponta, garras de 7,4 mm. A nervura de dentro é da foto do anúncio no varejo.
 *   pente          ficha Steck FT-04/03, p. 8: comprimento, polos e 80 A. ⚠ Altura e profundidade NÃO estão na ficha: 30 mm de altura e 4,2 / 10,4 / 16,1 mm de profundidade (uma, duas e
 *                  três fases) são dos anúncios no varejo; daí saem as paredes e o passo entre canais. O corpo de 14,7 mm e o dente de 4,2 mm são proporção da foto do trifásico de 12 polos
 *                  (câmera ajustada pelos 210 mm da ficha: a conta deu 28,1 mm de altura e 14,6 de profundidade, perto do anúncio). A página da Steck do pente trifásico de 57 polos da
 *                  Schneider (EZ9X33357) dá 1,6 × 3 cm e 580 g: outra origem com a mesma seção.
 *
 * SISTEMA: mm. A placa é montada deitada e virada para a parede (js/elefoto.js). O pente nasce no lugar: x ao longo da barra, dentes para baixo (−y), y = 0 na face de onde o dente sai,
 *   z para a frente, com os dentes a 4 mm do fundo.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function EF() { return dep("EleFoto", "./elefoto.js"); }
  function DI() { return dep("EleFotoDin", "./elefotodin.js"); }

  /* ------------------------------------------------------------------ ONDE FICA CADA POSTO
   * → { postos: [[s, t, emPé]], janelas: [{ s0, s1, t0, t1, b0, b1 }], quadrada }: s corre na largura, t na altura (para cima) */
  function lugares(k, n, afastados) {
    var E = EF(), P = E.PASSO, U = E.JANELA_U, EN = E.ENTRE, L = [], J = [], i;
    if (k !== 1) {
      if (n === 1) return { postos: [[0, 0, 1]], janelas: [{ s0: -P / 2 - 0.1, s1: P / 2 + 0.1, t0: -U / 2, t1: U / 2, b0: 4.1, b1: 4.1 }], quadrada: false };
      if (n === 2 && afastados) { [1, -1].forEach(function (g) { L.push([0, g * P, 0]); J.push({ s0: -U / 2, s1: U / 2, t0: g * P - P / 2 - 0.1, t1: g * P + P / 2 + 0.1, b0: 4.1, b1: 4.1 }); }); return { postos: L, janelas: J, quadrada: false }; }
      if (n > 0) { var A = E.arranjo(n); return { postos: A.postos.map(function (p) { return [p[0], p[1], 0]; }), janelas: A.janelas, quadrada: false }; }
      return { postos: [], janelas: [], quadrada: false };
    }
    [[Math.ceil(n / 2), -EN / 2], [Math.floor(n / 2), EN / 2]].forEach(function (c, j) {
      if (!c[0]) return; for (i = 0; i < c[0]; i++) L.push([c[1], ((c[0] - 1) / 2 - i) * P, 0]);
      J.push({ s0: c[1] - U / 2, s1: c[1] + U / 2, t0: -c[0] * P / 2 - 0.1, t1: c[0] * P / 2 + 0.1, b0: j ? 0.6 : 4.1, b1: j ? 4.1 : 0.6 });
    });
    return { postos: L, janelas: J, quadrada: true };
  }

  /* o módulo cego: casca de frente abaulada, oca por trás, com a nervura do meio e as garras do suporte */
  function moduloCego(poe, G, nv, flange) {
    var E = EF(), H = F(), Q = H.chapa, m = G.modulo, W = Q.Obra(m), M = E.MODULO, kc = nv === 0 ? 3 : 1, z = M.frente;
    function an(du, dv, r, y) { return W.anel((nv === 2 ? E.ret(M.u - 2 * du, M.v - 2 * dv) : E.poli(E.ret(M.u - 2 * du, M.v - 2 * dv), 0, r, kc)).map(function (q) { return poe(q[0], q[1]); }), y); }
    function cx(b, u, v, du, dv, y0, y1) { Q.caixinha(b, Q.virado(E.ret(du, dv).map(function (q) { return poe(q[0] + u, q[1] + v); })), y0, y1); }
    H.abrir(m);
    var L = nv === 0 ? [an(9, 2, 0.8, z), an(2, 1, 0.8, z - 0.4), an(1, 0.5, 0.9, z - 0.65), an(0.3, 0.15, 1, z - 1.2), an(0, 0, 1, z - 2.1)] : nv === 1 ? [an(2, 1, 0.8, z - 0.2), an(0, 0, 1, z - 1.8)] : [an(0, 0, 0, z)];
    W.regiao(L[0], [], true); W.volta(L);
    if (nv === 2) { var f2 = an(0, 0, 0, 0.2); W.faixa(L[0], f2); W.regiao(f2, [], false); H.fechar(m); return; }
    var pe = an(0, 0, 1, -2), o0 = an(1.2, 1.2, 0.6, -2), o1 = an(1.4, 1.4, 0.6, z - 3.4);   /* ⚠ nada de dentro a menos de 3 mm da frente: a folha de detalhes mostra a aresta que está até 2,2 mm atrás da face, e a nervura do meio virava duas teclas */
    W.faixa(L[L.length - 1], pe); W.regiao(pe, [o0], false); W.faixa(o1, o0, true); W.regiao(o1, [], false); H.fechar(m);
    /* na 4×2 de um posto a janela é maior que o módulo: a régua fecha a folga do lado, para a parede não aparecer num risco */
    [-1, 1].forEach(function (g) { if (flange > M.v + 0.5) cx(m, 0, g * (M.v / 2 + (flange - M.v) / 4), M.u, (flange - M.v) / 2, -2, -0.3); });
    [-1, 1].forEach(function (g) { (nv === 0 ? [[-9.2, 3.5], [0, 7.4], [9.2, 3.5]] : [[0, M.v]]).forEach(function (a) { cx(m, g * 21.6, a[0], 1.2, a[1], -2, -0.3); }); });
    if (nv === 0) {
      cx(m, 0, 0, 1.2, M.v - 2.6, 0, z - 4);
      [-1, 1].forEach(function (g) { [-9.2, 9.2].forEach(function (v) { cx(m, g * 19.1, v, 3.6, 3.5, -9.4, -2); }); });
    }
  }

  /* P: k (0 = 4×2, 1 = 4×4), n (postos), af (1 = dois afastados), W e L (largura e altura da placa em pé, em METROS), cheio (1 = módulo cego no posto, 0 = janela aberta), marca (1 = a da foto) */
  var PARTES_PLACA = [["placa", "placa", "Placa (espelho)", "@"], ["modulo", "modulo", "Módulos cegos", "@"], ["escuro", "vao", "Janela aberta", "borracha preta"], ["marca", "marca", "Marca em relevo", "@", "plana"],
    ["suporte", "sup", "Suporte", "Plástico branco"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"]];
  function gPlaca(P, nv) {
    var E = EF(), H = F(), Q = H.chapa, k = Math.round(P.k), n = Math.round(P.n), G = {}, W = P.W * 1000, L = P.L * 1000, min = k === 1 ? [108, 100] : [70, 100];   /* menor que isso a placa não cobre a caixa, e o suporte da ficha (110 mm) já não cabe atrás dela */
    if (!(n >= 0 && n <= (k === 1 ? 6 : 3))) throw new Error("a placa " + (k === 1 ? "4×4 leva de 0 a 6" : "4×2 leva de 0 a 3") + " postos (veio " + P.n + ")");
    if (!(W >= min[0] && W <= 400 && L >= min[1] && L <= 400)) throw new Error("medida da placa fora do esperado (" + W + " × " + L + " mm)");
    ["modulo", "escuro", "marca", "suporte", "parafuso"].forEach(function (x) { G[x] = H.Bruta(); G[x].luz = true; });
    var A = lugares(k, n, Math.round(P.af) === 1), q = { L: L, W: W, deitada: false, quadrada: A.quadrada, janelas: A.janelas, nivel: nv };
    G.placa = E.placa(q); if (nv < 2) E.suporte(q, G);
    A.postos.forEach(function (p) {
      function poe(u, v) { return p[2] ? [p[0] - v, -(p[1] + u)] : [p[0] + u, -(p[1] + v)]; }
      if (Math.round(P.cheio) === 1) moduloCego(poe, G, nv, p[2] || A.quadrada && n < 3 || Math.round(P.af) === 1 ? 23.6 : 22.3);
      else Q.caixinha(G.escuro, Q.virado(E.ret(E.JANELA_U + 1.2, E.PASSO + (p[2] || n < 2 ? 1.2 : 0)).map(function (z) { return poe(z[0], z[1]); })), 0.15, 0.55);
    });
    if (Math.round(P.marca) === 1 && nv === 0) DI().texto(G.marca, "TRAMONTINA", W / 2 - 4.2, -L / 2 + 10.3, 1.55, function (x, y) { return [x, E.alturaPlaca(-y, L) + 0.05, -y]; }, { alinha: "direita", peso: 0.16, luz: -0.2 });
    Object.keys(G).forEach(function (x) { E.naParede(G[x], 0); });
    return [G, PARTES_PLACA];
  }

  /* ------------------------------------------------------------------ BARRAMENTO PENTE */
  /* corpo e total = alturas; dente = largura; canal, nervura e paredes dão 4,2 / 10,2 / 16,1 mm de profundidade; plano = do fundo da peça ao meio do dente */
  var PENTE = { corpo: 14.7, total: 30, dente: 4.2, canal: 1.7, nervura: 4.25, frente: 1.25, fundo: 1.25, plano: 4 };
  function canais(f) { var o = [], j; for (j = 0; j < f; j++) o.push(PENTE.plano + (f - 1 - j) * (PENTE.canal + PENTE.nervura)); return o; }   /* o centro de cada canal; o último é o do alinhamento dos dentes */
  function gPente(P, nv) {
    var H = F(), Q = H.chapa, f = Math.round(P.f), n = Math.round(P.n), L = P.L * 1000, e = P.e * 1000, G = {}, hc = PENTE.corpo, C = canais(f), i, j, w = PENTE.dente;
    if (!(f >= 1 && f <= 3)) throw new Error("o pente tem 1, 2 ou 3 fases (veio " + P.f + ")"); if (!(n >= 1 && n <= 80)) throw new Error("de 1 a 80 polos (veio " + P.n + ")");
    if (!(L >= 20 && L <= 3000)) throw new Error("comprimento fora do esperado (" + L + " mm)"); if (!(e >= 0.5 && e <= 1.65)) throw new Error("espessura do cobre fora do esperado (" + e + " mm): ela entra no canal de " + PENTE.canal + " mm");
    ["corpo", "cobre", "preto"].forEach(function (x) { G[x] = H.Bruta(); G[x].luz = true; });
    var zb = PENTE.plano - PENTE.canal / 2 - PENTE.fundo, zf = C[0] + PENTE.canal / 2 + PENTE.frente;
    /* a seção do perfil, no plano (z, y): por fora do fundo à frente e depois canal por canal, da frente para trás. O canal nasce escuro a 0,5 mm da boca: a peça comprida só tem vértice nas
       pontas e a sombra de contato, medida ali, deixava os canais claros no meio */
    var S = [], K = nv === 0 ? 3 : 1, r = 1.2;
    function pt(z, y, l) { S.push([z, y, l || 0]); }
    function canto(cz, cy, ra, a0, a1) { for (var t = 0; t <= K; t++) { var a = a0 + (a1 - a0) * t / K; pt(cz + ra * Math.cos(a), cy + ra * Math.sin(a)); } }
    if (nv === 2) { pt(zb, 0); pt(zb, hc); pt(zf, hc); pt(zf, 0); }
    else {
      canto(zb + 0.6, 0.6, 0.6, PI * 1.5, PI); canto(zb + 0.6, hc - 0.6, 0.6, PI, PI / 2); canto(zf - 0.6, hc - 0.6, 0.6, PI / 2, 0); pt(zf, 0.2); pt(zf - 0.2, 0);
      for (j = 0; j < f; j++) {
        var a = C[j] + PENTE.canal / 2, b = C[j] - PENTE.canal / 2, u = j < f - 1 ? C[j + 1] + PENTE.canal / 2 : 0;
        if (j === 0) pt(a, 0);
        pt(a, j ? r + 0.5 : 0.6, -0.6); pt(a, hc - 2.2, -0.6); pt(b, hc - 2.2, -0.6); pt(b, r + 0.5, -0.6);
        if (j < f - 1) { canto(b - r, r, r, 0, -PI / 2); canto(u + r, r, r, PI * 1.5, PI); } else pt(b, 0);
      }
    }
    extrusao(G.corpo, S, -L / 2, L / 2);
    /* a barra de cobre dentro de cada canal, 1,5 mm recolhida nas pontas, e os dentes que saem dela */
    /* ⚠ de perto a barra entra só nas pontas, onde aparece: a parede da frente tem 1,25 mm e a folha de detalhes mostrava a aresta da barra e o pé do dente através dela */
    if (nv < 2) C.forEach(function (z) { (nv ? [[-L / 2 + 1.5, L / 2 - 1.5]] : [[-L / 2 + 1.5, -L / 2 + 1.8], [L / 2 - 1.8, L / 2 - 1.5]]).forEach(function (t) { H.loft(G.cobre, t.map(function (x) { return [[x, 3.4, z + e / 2], [x, 3.4, z - e / 2], [x, hc - 2.4, z - e / 2], [x, hc - 2.4, z + e / 2]]; })); }); });
    /* ⚠ o passo do catálogo não cabe no comprimento da ficha com 19 polos (18 × 17,7 + o dente = 322,8 mm em 321): o passo encolhe até o último dente ficar dentro da barra */
    var ps = n > 1 ? Math.min(P.p * 1000, (L - w - 1) / (n - 1)) : 0, yb = -0.2 - e / 2, rb = 1.6, ponta = hc - PENTE.total, z0 = PENTE.plano;
    for (i = 0; i < n; i++) {
      var x0 = (i - (n - 1) / 2) * ps, zc = C[i % f], cam = [];
      if (nv === 2) cam = [[z0, 0.5], [z0, ponta]];
      else if (Math.abs(zc - z0) < 0.01) cam = [[z0, 0.9], [z0, ponta + 0.5], [z0, ponta]];
      else { var ka = nv === 0 && n <= 24 ? 2 : 1, t2; cam.push([zc, 0.9]); for (t2 = 0; t2 <= ka; t2++) { var g1 = PI / 2 * t2 / ka; cam.push([zc - rb + rb * Math.cos(g1), yb + rb - rb * Math.sin(g1)]); } for (t2 = 0; t2 <= ka; t2++) { var g2 = PI / 2 * t2 / ka; cam.push([z0 + rb - rb * Math.sin(g2), yb - rb + rb * Math.cos(g2)]); } if (nv === 0) cam.push([z0, ponta + 0.5]); cam.push([z0, ponta]); }
      fita(G.cobre, cam, x0, w, e, nv < 2 ? 0.45 : 0);
    }
    var ref = Math.round(P.ref || 0);
    /* dentro do quadro (rot = 1) a capa cinza some no meio dos disjuntores da mesma cor: o que é vai escrito nela (29/12/2026) */
    if (nv === 0 && Math.round(P.rot || 0) === 1) { var rt = L > 95 ? "BARRAMENTO DE FASE" : "FASE", hr = Math.min(6, (L - 8) / DI().larguraTexto(rt, 1, 0.3)); DI().texto(G.preto, rt, 0, hc / 2, hr, function (x, y) { return [x, y, zf + 0.3]; }, { alinha: "centro", peso: 0.17, esp: 0.3 }); }
    if (nv === 0 && ref > 0) {
      var D = DI(), vezes = Math.max(1, Math.min(4, Math.round(L / 70))), passoT = L / vezes, poe = function (x, y) { return [x, y, zf + 0.05]; }, l1 = D.larguraTexto("STECK", 5.2, 0.24);
      for (i = 0; i < vezes; i++) { var tx = -L / 2 + passoT * i + 9; D.texto(G.preto, "STECK", tx, 7.2, 5.2, poe, { peso: 0.24, esp: 0.24 }); D.texto(G.preto, "80A " + n + "P", tx + l1 + 3, 8.9, 2, poe, { peso: 0.15 }); D.texto(G.preto, "S" + f + "F" + ref + "B", tx + l1 + 3, 5.6, 2, poe, { peso: 0.15 }); }
    }
    return [G, [["corpo", "capa", "Capa isolante", "plástico cinza quente din"], ["cobre", "cobre", "Barras e dentes", "cobre do pente"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"]]];
  }
  /* seção [[z, y, luz]…] corrida em x, fechada nas duas pontas */
  function extrusao(m, S, x0, x1) {
    var H = F(), T = H.chapa.triangular, P = S.map(function (q) { return [q[0], q[1]]; }), n = S.length, i, a, b;
    if (H.chapa.area(P) < 0) { S = S.slice().reverse(); P.reverse(); }
    H.abrir(m); m.luz = true; a = m.v.length; [x0, x1].forEach(function (x) { S.forEach(function (q) { m.v.push([x, q[1], q[0], q[2] || 0]); }); }); b = a + n;
    for (i = 0; i < n; i++) { var j = (i + 1) % n; H.tri(m, a + i, b + i, a + j); H.tri(m, a + j, b + i, b + j); }
    var id = []; for (i = 0; i < n; i++) id.push(i);
    T(P, id, []).forEach(function (t) { var u = P[t[0]], v = P[t[1]], w = P[t[2]], s = (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]) > 0 ? t : [t[0], t[2], t[1]]; H.tri(m, a + s[0], a + s[1], a + s[2]); H.tri(m, b + s[0], b + s[2], b + s[1]); });
    H.fechar(m);
  }
  /* a tira de cobre dobrada: caminho [[z, y]…] no meio da espessura; a ponta fecha com um chanfro de 0,5 mm */
  function fita(m, cam, x, w, e, ch) {
    var H = F(), n = cam.length, A = cam.map(function (p, i) {
      var a = cam[Math.max(0, i - 1)], b = cam[Math.min(n - 1, i + 1)], dz = b[0] - a[0], dy = b[1] - a[1], c = Math.sqrt(dz * dz + dy * dy) || 1, k = i === n - 1 ? ch : 0, nz = -dy / c * (e / 2 - k * 0.6), ny = dz / c * (e / 2 - k * 0.6), hw = w / 2 - k;
      return [[x - hw, p[1] + ny, p[0] + nz], [x - hw, p[1] - ny, p[0] - nz], [x + hw, p[1] - ny, p[0] - nz], [x + hw, p[1] + ny, p[0] + nz]];
    });
    H.loft(m, A);
  }

  var EleFotoPlaca = { VERSAO: 1, GERADORES: { ele_placa: gPlaca, ele_pente: gPente }, ORCAMENTO: { ele_placa: 5000, ele_pente: 4000 },
    /* na foto dos dois postos afastados a borda da janela tem 0,95 do tom da frente e a parede de dentro 0,92; sem encher a sombra saíam 0,86 e 0,36, e a folga do módulo virava risco preto */
    SOMBRA: { ele_placa: 0.2, ele_pente: 0.5 }, TOM_A_PARTE: true, lugares: lugares, PENTE: PENTE, canais: canais };
  global.EleFotoPlaca = EleFotoPlaca;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoPlaca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
