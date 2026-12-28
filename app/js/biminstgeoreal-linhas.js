/* =====================================================================
 * biminstgeoreal-linhas.js (HidGeoRealLinhas) — PEÇAS DE ESGOTO E ÁGUA FRIA COM A FORMA DA FICHA (motor PURO, ES5). 26/12/2026.
 *
 * Curva curta que saía como joelho, plug como cap, junção invertida como junção, joelho de visita sem a boca de visita, adaptador
 * do sifão que nem saía. Os números vêm de HidGeoDados.ft[material] (gerado por tools/gerar-hidgeo-dados.js a partir das fichas
 * Amanco, código por código); o externo da bolsa, quando o desenho da peça não cota, é o da ficha do mesmo DN. Onde a ficha não
 * fecha a geometria, a posição é forma de desenho e a peça diz isso em `cotas.nota` (e a origem vira "proporcao").
 *
 *   conexao(G, c, eixos, o) → { partes, portas, cotas } ou null (null = a construção de sempre segue)
 * ⚠ As PORTAS são as da construção de sempre, quando ela existe: projeto salvo não muda de metragem.
 * Teste: node tools/test-hid-geo-linhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  var Q = null, MM = 0.001, R45 = Math.SQRT1_2, BOCAS = [], LOD = "";
  function u() { if (!Q) Q = dep("HidGeoRealQuente", "./biminstgeoreal-quente.js").ferramentas; return Q; }
  function prod(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  /* o que muda entre as peças: a parede e o externo do tubo daquele DN */
  function tb(G, mat, dn) { var t = G.cotasTubo(mat, dn); return { mat: mat, dn: dn, de: t.de, e: t.e || Math.max(1.5, t.de * 0.03) }; }
  function mm(l) { return l.map(function (p) { return p.length > 2 ? [p[0] * MM, p[1] * MM, p[2], p[3]] : [p[0] * MM, p[1] * MM]; }); }
  function giro(G, F, d, laco, segs) { var m = new G.Malha(); G.varrer(m, G.reta(F, d), mm(laco), segs, true); return { papel: "corpo", malha: m }; }

  /* BOLSA na ponta de um ramo: a face fica em F e a peça segue em d por P mm. Esgoto: o ressalto do anel junto da boca, como na
     foto */
  /* A BOLSA DE JUNTA ELÁSTICA É A MESMA EM TODA PEÇA DO DN: a borda lisa, o ressalto do anel recuado e o corpo (contorno medido na luva simples, HidGeo._boca). Aqui a boca saía com o ressalto
     na própria borda, sem o lábio que aparece em toda foto da linha. Só a FORMA vem da medida: o maior raio continua o externo da ficha (rL) e a face e a profundidade não mudam. */
  function contorno(G, rL, P, T) {
    var rc = T.de / 2, ri = rc + 0.9;
    var bm = G._boca && T.mat !== "pvc_soldavel" && T.dn >= 50 ? G._boca.daLuva({ material: T.mat, dn: T.dn }) : null, mx = bm ? bm.pts.reduce(function (a, q) { return Math.max(a, q[1]); }, 0) : 0;
    if (!bm || !(mx > bm.rLabio + 1 && bm.pts[0][1] * rL / mx > ri + 0.8)) return null;
    /* ⚠ o 1º ponto vai para a FACE: em alguns DNs a medida começa a 0,25 mm (DN 75) ou 1 mm dela, e a boca encurtava esse tanto */
    var k = rL / mx, ex = bm.pts.map(function (q, i) { return [i ? q[0] : 0, q[1] * k]; }), rM = bm.rB * k, t0 = Math.min(rM - rc + 1, P - ex[ex.length - 1][0] - 2);
    if (!(t0 > 0.8)) return null;
    ex.push([P - t0, rM], [P, rc]); return ex;
  }
  /* a QUINA da bolsa a 45°: a cota de largura da junção vai até o canto mais saliente dela, que é o do lábio (o ressalto é mais largo, mas fica recuado). Devolve o raio que esse canto teria na face */
  function quina(G, rL, P, T) { var ex = contorno(G, rL, P, T); return ex ? ex.reduce(function (m, q) { return Math.max(m, q[1] - q[0]); }, 0) : rL; }
  function bolsa(G, F, d, rL, P, T, segs) {
    var U = u(), de = T.de, e = T.e, ri = de / 2 + 0.9, rc = de / 2, boca = { F: F, d: d, de: de }, ex = contorno(G, rL, P, T);
    BOCAS.push(boca);
    if (ex) {
      var mi = G._boca.comMiolo(ex, P, rc - e, { prof: P, rTubo: rc, parede: e }, null, LOD);
      if (mi.aloj[0]) boca.aloj = mi.aloj[0]; boca.rLabio = ex[0][1];
      if (mi.loop[0][1] === rc - e && mi.loop.length === ex.length + 2) mi.loop = [[0, ri]].concat(ex, [[P, rc - e], [P - 1, ri]]);   /* sem o acabamento (conta de longe e de colisão): a boca aberta no raio do tubo, como sempre */
      return giro(G, F, d, mi.loop, segs);
    }
    var rB = Math.max(ri + 1.2, Math.min(rL - 0.6, rc + e + 1.4));
    var w = Math.min(P * 0.42, Math.max(5, de * 0.16));
    var t = Math.min(P - w - 1.5, Math.max(1.5, rB - rc + 1));
    return U.parte(G, "corpo", F, d, [[0, rL - 0.9], [0.9, rL], [w, rL], [w + 1.2, rB], [P - t, rB], [P, rc]],
      [[0, ri + 0.5], [0.6, ri], [P - 1, ri], [P, rc - e]], segs);
  }
  /* o anel de borracha preto visível na boca (peças de anel labial): coroa de `ro` a `ri` recuada da face */
  function anel(G, F, d, ro, ri, segs) { return u().tubo(G, "anel", F, d, 1.2, 5, ro, ri, segs, 0.6); }

  /* corpo curvo entre a ponta A (direção dA, a zA mm do nó) e a ponta B (dB, zB), com raio de eixo Rc */
  function curvado(G, dA, dB, zA, zB, Rc, re, e, segs, chanfroA) {
    var del = Math.acos(Math.max(-1, Math.min(1, -prod(dA, dB))));
    var cam = G.cotovelo([0, 0, 0], dA, dB, zA * MM, zB * MM, Math.max(2, Rc) * MM, del / 18);
    var L = cam.L / MM, ri = re - e, m = new G.Malha();
    var ext = chanfroA ? [[0, re - 1.2], [1.2, re], [L, re]] : [[0, re], [L, re]];
    var laco = ext.concat([[L, ri], [0, ri]]);
    G.varrer(m, cam, laco.map(function (p) { return [p[0] * MM, p[1] * MM]; }), segs, true);
    return { papel: "corpo", malha: m };
  }
  /* o raio do eixo que cabe: a curva começa depois da ponta reta (C) e termina antes da bolsa */
  function raio(livreA, livreB, del) { return Math.max(4, Math.min(livreA, livreB)) / Math.tan(del / 2); }

  var F = {};
  /* curva/joelho com bolsa de um lado e ponta do outro: S = a ponta, B = a bolsa */
  F.curva_bp = function (G, t, e, D, segs) {
    var S = D.S, B = D.B, T = D.T, rL = t.odBolsa / 2, X = t.B - T.de / 2, H = t.A - rL;
    var Rc = raio(H - t.ponta, X - t.prof, Math.PI / 2);
    var partes = [curvado(G, S, B, H, X - t.prof, Rc, T.de / 2, T.e, segs, true)];
    partes.push(bolsa(G, u().mul(B, X * MM), u().mul(B, -1), rL, t.prof, T, segs));
    return { partes: partes, z: X, faces: { S: H, B: X }, L: t.A };
  };
  /* bolsa nas duas pontas */
  F.curva_bb = function (G, t, e, D, segs) {
    var S = D.S, B = D.B, T = D.T, rL = t.odBolsa / 2, X = t.A - rL, Rc = raio(X - t.prof, X - t.prof, Math.PI / 2);
    var partes = [curvado(G, S, B, X - t.prof, X - t.prof, Rc, T.de / 2, T.e, segs)];
    [S, B].forEach(function (d) { partes.push(bolsa(G, u().mul(d, X * MM), u().mul(d, -1), rL, t.prof, T, segs)); });
    return { partes: partes, z: X, faces: { S: X, B: X }, L: t.A };
  };
  F.curva45_bp = function (G, t, e, D, segs) {
    var S = D.S, B = D.B, T = D.T, r = T.de / 2, rL = t.odBolsa / 2;
    /* ⚠ na ficha do 45° curto A e E só fecham trocadas em relação ao desenho (com A na largura a bolsa não caberia) */
    var alt = Math.min(t.A, t.E), larg = Math.max(t.A, t.E);
    var Xp = (alt - rL - r * R45) / R45, Xs = larg - Xp * R45 - r * R45;
    var Rc = Math.max(4, Math.min(Xp - t.ponta, Xs - t.prof)) / Math.tan(Math.PI / 8);
    var partes = [curvado(G, S, B, Xp, Xs - t.prof, Rc, r, T.e, segs, true)];
    partes.push(bolsa(G, u().mul(B, Xs * MM), u().mul(B, -1), rL, t.prof, T, segs));
    return { partes: partes, z: Xs, faces: { S: Xp, B: Xs }, L: larg, nota: "No desenho da ficha as cotas A e E só fecham trocadas" };
  };
  /* joelho azul com o anel preto, do sifão: a ponta embaixo e a bolsa com anel */
  F.az_anel = function (G, t, e, D, segs) {
    var S = D.S, B = D.B, ri = t.bocaId / 2, r = t.de / 2, el = Math.max(1.8, D.T.e), X = t.C - r, Rc = raio(X - t.prof, X - t.prof, Math.PI / 2);
    var H = t.ponta + Math.max(4, X - t.prof), rL = t.A - H;
    if (!(rL > ri + 1)) return null;
    var partes = [curvado(G, S, B, H, X - t.prof, Rc, r, el, segs, true)], U = u(), face = U.mul(B, X * MM), d = U.mul(B, -1);
    partes.push(U.parte(G, "corpo", face, d, [[0, rL - 0.9], [0.9, rL], [t.prof * 0.42, rL], [t.prof * 0.42 + 1.2, rL - 1.6], [t.prof - 2, rL - 1.6], [t.prof, r]],
      [[0, ri], [t.prof - 1, ri], [t.prof, r - el]], segs));
    partes.push(anel(G, face, d, ri, ri - 3.2, segs));
    partes.forEach(function (p) { if (p.papel === "corpo") p.papel = "azulDescarga"; });
    return { partes: partes, z: X, faces: { S: H, B: X }, L: t.A };
  };
  /* joelho com visita: ponta embaixo, bolsa na horizontal e a boca menor continuando o eixo da ponta */
  F.visita = function (G, t, e, D, segs) {
    var S = D.S, B = D.B, T = D.T, rL = t.odBolsa / 2, X = t.E - T.de / 2, U = u();
    var Rc = Math.max(6, X - t.prof), H = t.ponta + Rc, TR = tb(G, D.mat, e.dn2), rR = (t.odRam || TR.de * 1.3) / 2, pR = t.profRam;
    var topo = t.A - H, nota = null;
    if (!(topo > rL + 2)) { topo = rL + pR; nota = "A cota A impressa na ficha não fecha com o desenho; a altura da boca de visita é de proporção"; }
    var partes = [curvado(G, S, B, H, X - t.prof, raio(Rc, X - t.prof, Math.PI / 2), T.de / 2, T.e, segs, true)];
    partes.push(bolsa(G, U.mul(B, X * MM), U.mul(B, -1), rL, t.prof, T, segs));
    var V = U.mul(S, -1);
    /* o ombro que liga a boca de visita ao corpo, como na foto */
    partes.push(U.parte(G, "corpo", [0, 0, 0], V, [[0, T.de / 2 - 0.3], [T.de * 0.4, T.de * 0.44], [T.de * 0.62, TR.de / 2]], [[0, T.de / 2 - T.e - 0.3], [T.de * 0.4, T.de * 0.44 - T.e], [T.de * 0.62, TR.de / 2 - TR.e]], segs));
    partes.push(U.tubo(G, "corpo", [0, 0, 0], V, 0, topo - pR + 0.5, TR.de / 2, TR.de / 2 - TR.e, segs, 0.3));
    partes.push(bolsa(G, U.mul(V, topo * MM), S, rR, pR, TR, segs));
    return { partes: partes, z: X, faces: { S: H, B: X, V: topo }, L: H + topo, nota: nota };
  };
  /* adaptador de saída de sifão: bolsa com anel labial de um lado, ponta do outro (S) */
  F.adapt_labial = function (G, t, e, D, segs) {
    var S = D.S, U = u(), L = t.L, r = t.de / 2, ri = t.bocaId / 2, rL = Math.max(ri + 4, t.odBolsa / 2 + 1.5), F0 = U.mul(S, -L / 2 * MM), el = Math.max(1.5, D.T.e);
    var partes = [U.parte(G, "corpo", F0, S, [[0, rL - 0.9], [0.9, rL], [t.prof * 0.4, rL], [t.prof * 0.4 + 1.2, rL - 1.8], [t.prof - 1.5, rL - 1.8], [t.prof + 2, r], [L - 1.2, r], [L, r - 1.2]],
      [[0, ri], [t.prof, ri], [t.prof + 2, r - el], [L, r - el]], segs)];
    partes.push(anel(G, F0, S, ri, ri - 3.5, segs));
    return { partes: partes, faces: { S: L / 2, B: L / 2 }, L: L };
  };
  /* bucha de esgoto: ponta grande (S) que entra na bolsa do tubo, ombro e a bolsinha menor (B) com o friso da boca */
  F.bucha_eg = function (G, t, e, D, segs) {
    var S = D.S, U = u(), L = t.L, r = t.de / 2, TP = tb(G, D.mat, e.dn2), ri = TP.de / 2 + 0.6, rb = ri + Math.max(1.6, TP.e), F0 = U.mul(S, -L / 2 * MM), P = t.prof, sh = L - t.ponta;
    var el = Math.max(1.5, D.T.e);
    var partes = [U.parte(G, "corpo", F0, S, [[0, rb + 2.2], [2.8, rb + 2.2], [3.4, rb], [Math.max(P, sh - (r - rb) * 0.9), rb], [sh, r], [L - 1.2, r], [L, r - 1.2]],
      [[0, ri], [P, ri], [P + 0.3, ri - 1.6], [Math.max(P + 0.6, sh - (r - rb) * 0.9), ri - 1.6], [sh + 1, r - el], [L, r - el]], segs)];
    return { partes: partes, faces: { S: L / 2, B: L / 2 }, L: L };
  };
  /* bucha longa soldável (água fria): ponta grande, cone e a bolsa pequena com o colar */
  F.bucha_longa = function (G, t, e, D, segs) {
    var S = D.S, U = u(), L = t.L, rP = t.espiga / 2, rC = t.colar / 2, rb = t.boca / 2, F0 = U.mul(S, -L / 2 * MM);
    var pB = D.pbP, pS = D.pbS, c = Math.min(6, pB * 0.3), a = pB + 1, z = Math.max(a + 3, L - pS - 1);
    var partes = [U.parte(G, "corpo", F0, S, [[0, rC - 0.7], [0.7, rC], [c, rC], [c + 1, rC - 1.4], [a, rC - 1.4], [z, rP], [L - 0.9, rP], [L, rP - 0.9]],
      [[0, rb + 0.4], [0.4, rb], [pB, rb], [pB + 0.3, rb - 1.5], [a, rb - 1.5], [z + 1, rP - 2.6], [L, rP - 2.6]], segs)];
    return { partes: partes, faces: { S: L / 2, B: L / 2 }, L: L };
  };
  /* o corpo reto da linha, da bolsa (a `zt` mm do cruzamento) à ponta (a `zs`), numa peça só. ⚠ Eram dois tubos encostados no cruzamento, cada um com o seu chanfro: aparecia um risco em volta
     do corpo, no meio da peça, que a foto não tem */
  function fuste(G, D, zs, zt, prof, segs) {
    var U = u(), r = D.T.de / 2, ri = r - D.T.e, a = zt - prof + 0.5, L = a + zs;
    return U.parte(G, "corpo", U.mul(D.S, -a * MM), D.S, [[0, r - 0.3], [0.3, r], [L - 1.2, r], [L, r - 1.2]], [[0, ri], [L, ri]], segs);
  }
  /* junção dupla 45°: a linha e um ramal para cada lado, todos com bolsa; embaixo a ponta */
  F.juncao_dupla = function (G, t, e, D, segs) {
    var U = u(), S = D.S, T = D.T, rL = t.odBolsa / 2, rQ = quina(G, rL, t.prof, T), Lb = (t.B / 2 - rQ * R45) / R45;
    var yJ = Math.min(t.A - Lb * R45 - rQ * R45, t.A * 0.29), top = t.A - yJ, V = U.mul(S, -1);
    var partes = [fuste(G, D, yJ, top, t.prof, segs)];
    partes.push(bolsa(G, U.mul(V, top * MM), S, rL, t.prof, T, segs));
    D.R.forEach(function (q) {
      partes.push(pescoco(G, D, q, T, Lb - t.prof + 0.5, yJ - 1.5, top - t.prof, segs));
      partes.push(bolsa(G, U.mul(q, Lb * MM), U.mul(q, -1), rL, t.prof, T, segs));
    });
    return { partes: partes, faces: { S: yJ, B: top, R: Lb }, zr: top, zb: Lb, L: t.A, nota: "A ficha não cota a altura do cruzamento dos ramais (lida do desenho)" };
  };
  /* junção invertida: a boca do ramal olha para baixo (para o lado da ponta) */
  F.juncao_inv = function (G, t, e, D, segs) {
    var U = u(), S = D.S, T = D.T, rL = t.odBolsa / 2, top = t.A * 0.3, yJ = t.A - top, V = U.mul(S, -1);
    var TR = tb(G, D.mat, e.dn2 || e.dn), rR = (t.odRam || t.odBolsa) / 2, pR = t.profRam || t.prof, Lb = t.A * 0.6, q = D.R[0];
    var partes = [fuste(G, D, yJ, top, t.prof, segs)];
    partes.push(bolsa(G, U.mul(V, top * MM), S, rL, t.prof, T, segs));
    partes.push(pescoco(G, D, q, TR, Lb - pR + 0.5, yJ - 1.5, top - t.prof, segs));
    partes.push(bolsa(G, U.mul(q, Lb * MM), U.mul(q, -1), rR, pR, TR, segs));
    return { partes: partes, faces: { S: yJ, B: top, R: Lb }, zr: top, zb: Lb, L: t.A, nota: "A ficha não cota a posição do ramal da junção invertida (lida do desenho)" };
  };
  /* plug: o corpo entra na bolsa, a aba fecha a boca e o puxador fica para fora */
  F.plug = function (G, t, e, D, segs) {
    /* uma casca só, como no corte da ficha: corpo oco, aba fina que sobe um pouco até o pescoço, pescoço levemente cônico e o
       puxador em cogumelo de topo abaulado. A, B, C e D são cota; o resto é lido em escala: no DN 75 do desenho da ficha (as razões
       A/D e C/D dele só fecham com o 75), pescoço 0,42 de D e puxador 0,61; no DN 50 da foto (gravado "DN 50" no pescoço), 0,55 e
       0,71. O 40 segue o 50 e do 100 em diante segue o 75. ⚠ s = 0 é a ponta que entra e s = corpo é a face que encosta. */
    var U = u(), d = D.S, V = U.mul(d, -1), T = D.T, r = T.de / 2 - 0.15, a = t.odAba, C = t.corpo, A = t.A, e1 = T.e;
    var ea = Math.max(1.6, a * 0.026), peq = e.dn < 60, n0 = a * (peq ? 0.275 : 0.21), n1 = n0 * 0.94, rp = a * (peq ? 0.355 : 0.305), bj = a * 0.033, hb = Math.min(a * 0.05, (A - C - ea) * 0.35), f = Math.min(a * 0.02, (A - C - ea) * 0.15);
    var sb = A - bj - hb, arco = function (s, rr, q, g0, g1, k) { var o = [], i, g; for (i = 0; i <= k; i++) { g = (g0 + (g1 - g0) * i / k) * Math.PI / 180; o.push([s + q * Math.sin(g), rr + q * Math.cos(g)]); } return o; };
    var ext = [[0, r - e1 * 0.55], [1.6, r], [C, r], [C, a / 2 - 0.5], [C + 0.5, a / 2], [C + ea - 0.7, a / 2], [C + ea, a / 2 - 0.7], [C + ea * 1.06, a / 2 - (a / 2 - n0) * 0.35], [C + ea * 1.15, a / 2 - (a / 2 - n0) * 0.65]]
      .concat(arco(C + ea * 1.25 + f, n0 + f, f, 270, 180, 3))
      .concat(arco(sb - f * 0.7, n1 + f * 0.7, f * 0.7, 180, 90, 2)).concat(arco(sb + hb / 2, rp - hb / 2, hb / 2, -90, 90, 5));
    for (var i = 1; i <= 4; i++) { var x = 1 - i / 4; ext.push([A - bj * x * x, Math.max(0.05, (rp - hb / 2) * x)]); }
    var int = [[0, r - e1 * 0.8], [1, r - e1], [C - 0.3, r - e1], [C + 0.2, n0 - e1], [A - bj - hb * 0.35, n1 - e1], [A - e1, 0.05]];
    var partes = [U.parte(G, "corpo", U.mul(d, C * MM), V, ext, int, segs)];
    return { partes: partes, faces: { S: C, B: A - C }, L: A };
  };

  /* a linha de uma derivação: ponta (S) de `zs` mm com chanfro e bolsa em cima (V) a `zt` mm do cruzamento */
  function linha(G, D, zs, zt, rL, prof, segs) {
    var U = u(), S = D.S, T = D.T, V = U.mul(S, -1);
    return [fuste(G, D, zs, zt, prof, segs), bolsa(G, U.mul(V, zt * MM), S, rL, prof, T, segs)];
  }
  /* o ramal nasce DENTRO da linha e encontra o corpo dela por um filete, como na peça injetada (o mesmo do tê medido, HidGeo.filete); zs e zt: até onde a linha é lisa de cada lado do cruzamento.
     ⚠ do mesmo raio da linha, ele fica 0,15 mm menor: rente, o começo dele furava a pele da frente */
  function pescoco(G, D, q, TR, ate, zs, zt, segs) {
    var rL = D.T.de / 2, r = TR.de / 2, ca = Math.abs(prod(D.S, q)), sa = Math.sqrt(Math.max(0.04, 1 - ca * ca)), par = r > rL * 0.985; if (par) r = rL - 0.15;
    /* ⚠ o começo do ramal tem de caber DENTRO da linha em toda a volta. Mais fino que ela: rL − 1 na quina de cima do disco. Do mesmo raio, a volta inteira só cabe a menos de √(rL² − r²) do eixo
       (uns 3 mm); a meio raio ela saía pela frente e aparecia um rasgo no cruzamento da junção */
    var s0 = par ? 0.9 * Math.sqrt(rL * rL - r * r) : Math.max(1, Math.min(rL * 0.5, (rL - 1 - r * ca) / sa));
    var ext = [[s0, r]], ri = TR.de / 2 - TR.e, n = LOD === "icone" ? Math.floor((ate - s0) / (0.22 * rL)) : 0, k;
    if (n > 1) ext.push([s0 + 0.6, r, 0, 1]); for (k = 1; k < n; k++) ext.push([s0 + (ate - s0) * k / n, r, 0, 1]);   /* na miniatura, voltas de vértices no pescoço: a sombra do canto fica no canto (com duas voltas só ela virava uma faixa chapada no ramal inteiro) */
    var o = giro(G, [0, 0, 0], q, ext.concat([[ate, r], [ate, ri], [s0, ri]]), segs);
    if (G.filete && LOD !== "longe") G.filete(o.malha, [0, 0, 0], D.S, q, rL, r, ate - 0.5, zs, zt, segs, 0, null, par ? s0 : 0);
    return o;
  }
  function ramal(G, D, q, TR, face, rR, pR, segs, zs, zt) {
    var U = u();
    return [pescoco(G, D, q, TR, face - pR + 0.5, zs - 1.5, zt, segs), bolsa(G, U.mul(q, face * MM), U.mul(q, -1), rR, pR, TR, segs)];
  }
  /* tê 90°: F da ficha é a ponta abaixo do ramal; B é da face da ponta lateral até a face do ramal */
  F.te = function (G, t, e, D, segs) {
    var TR = tb(G, D.mat, e.dn2 || e.dn), zs = t.ponta + TR.de / 2, zt = t.A - zs, zr = t.B - D.T.de / 2, rL = t.odBolsa / 2;
    var rR = (t.odRam || t.odBolsa) / 2, pR = t.profRam || t.prof;
    return { partes: linha(G, D, zs, zt, rL, t.prof, segs).concat(ramal(G, D, D.R[0], TR, zr, rR, pR, segs, zs, zt - t.prof)), faces: { S: zs, B: zt, R: zr }, zr: zr, zb: zr, L: t.A };
  };
  /* junção 45°: a parede de baixo do ramal encontra a linha a `ponta` mm da face; B é a largura total até a quina da bolsa do ramal */
  F.juncao = function (G, t, e, D, segs) {
    var TR = tb(G, D.mat, e.dn2 || e.dn), r = D.T.de / 2, zs = t.ponta - r + TR.de / 2 / R45, zt = t.A - zs, rR = (t.odRam || t.odBolsa) / 2, pR = t.profRam || t.prof, Lb = (t.B - r) / R45 - quina(G, rR, pR, TR);
    return { partes: linha(G, D, zs, zt, t.odBolsa / 2, t.prof, segs).concat(ramal(G, D, D.R[0], TR, Lb, rR, pR, segs, zs, zt - t.prof)), faces: { S: zs, B: zt, R: Lb }, zr: zt, zb: Lb, L: t.A };
  };
  /* tê de inspeção: a tampa redonda na lateral da linha */
  F.te_inspecao = function (G, t, e, D, segs) {
    var U = u(), zs = t.A * 0.51, zt = t.A - zs, q = U.perp(D.S), face = t.B - D.T.de / 2, ro = t.odTampa / 2;
    var partes = linha(G, D, zs, zt, t.odBolsa / 2, t.prof, segs);
    partes.push(U.tubo(G, "corpo", [0, 0, 0], q, 0, face - 8, ro * 0.82, 0, segs, 0.6));
    partes.push(U.tubo(G, "corpo", [0, 0, 0], q, face - 8.5, face, ro, 0, segs, 1.2));
    return { partes: partes, faces: { S: zs, B: zt, V: face }, L: t.A, nota: "A ficha não cota a altura da tampa de inspeção (lida do desenho)" };
  };
  /* cap: a bolsa envolve a ponta do tubo, que para no nó; o corpo é liso até o fundo, como na foto */
  F.cap = function (G, t, e, D, segs) {
    var U = u(), S = D.S, L = t.L, P = t.prof, rc = t.de / 2, ri = rc + 0.9, rL = t.odBolsa / 2, rB = Math.max(ri + 1.2, Math.min(rL - 0.6, rc + D.T.e + 1.4)), w = Math.min(P * 0.42, Math.max(5, t.de * 0.16));
    var partes = [U.parte(G, "corpo", U.mul(S, P * MM), U.mul(S, -1), [[0, rL - 0.9], [0.9, rL], [w, rL], [w + 1.2, rB], [L - 1.5, rB], [L, rB - 1.5]],
      [[0, ri + 0.5], [0.6, ri], [P - 0.5, ri], [P, 0.05], [L, 0.05]], segs)];
    BOCAS.push({ F: U.mul(S, P * MM), d: U.mul(S, -1), de: t.de });   /* a boca do cap leva o anel, como na construção de sempre */
    return { partes: partes, faces: { S: P, B: L - P }, L: L };
  };

  var BOLSA_DOS_DOIS = { curva_bb: 1 };
  /* a peça da ficha para este pedido: mesmo tipo, DN e (quando há) DN menor */
  function daFicha(G, c, eixos) {
    var T = (((G.dados ? G.dados() : {}).ft || {})[c.material]) || {}, U = u(), dn = U.n(c.dn), menor = dn, k, e;
    eixos.forEach(function (x) { var v = U.n(x.dn); if (v > 0 && v < menor) menor = v; });
    var dn2 = U.n(c.dn2) || (menor < dn ? menor : 0);
    for (k in T) {
      e = T[k];
      if (e.tipo !== String(c.tipo).replace(/^(te|juncao)_reducao$/, "$1") || e.dn !== dn) continue;
      if (dn2 && e.dn2 && e.dn2 !== dn2) continue;
      if (dn2 && !e.dn2 && dn2 !== dn) continue;
      if (!dn2 && e.dn2 && (e.forma === "bucha_eg" || e.forma === "bucha_longa" || e.forma === "juncao_inv" || e.forma === "te" || e.forma === "juncao")) continue;
      return { cod: k, e: e };
    }
    return null;
  }
  /* ⚠ O TRAÇADO CORTA O TUBO ONDE A CONSTRUÇÃO DE SEMPRE MANDAVA. Onde a peça da ficha é mais curta que a antiga, ficava um vão
     entre a boca e o tubo: o trecho que falta é o próprio tubo entrando na bolsa, desenhado aqui e marcado (`enche`) para o
     retrato da peça não o mostrar. A metragem não muda */
  function alcance(partes, d, raioMax) {
    var far = 0;
    partes.forEach(function (q) { var v = q.malha.pos, i, a, x, y, z;
      for (i = 0; i + 2 < v.length; i += 3) { x = v[i] / MM; y = v[i + 1] / MM; z = v[i + 2] / MM; a = x * d[0] + y * d[1] + z * d[2];
        if (a > far && x * x + y * y + z * z - a * a < raioMax * raioMax) far = a; } });
    return far;
  }
  function encher(G, c, e, portas, partes, segs) {
    var U = u(), out = [];
    portas.forEach(function (p) {
      var t = tb(G, c.material, p.dn || e.dn), d = U.nrmz(U.pv(p.dir)), face = alcance(partes, d, t.de * 0.9);
      var ate = p.recuo / MM, cobre = (p.bolsaAtras || 0) / MM;
      if (ate - cobre <= face + 0.5) return;
      var q = U.tubo(G, "corpo", [0, 0, 0], d, Math.max(0, face - 8), ate + 0.3, t.de / 2 - 0.15, t.de / 2 - t.e, segs, 0.3); q.enche = true; out.push(q);
    });
    return out;
  }
  /* quem é quem nos ramos: S = a ponta (ou o lado grande), B = a outra bolsa, R = os ramais */
  function papeis(c, e, eixos, velho) {
    var U = u(), dirs = eixos.map(function (x) { return U.nrmz(U.pv(x.dir)); });
    var D = { R: [] }, iS = -1, i;
    /* a ponta é a que a construção de sempre marcou; sem ela, o ramo que começa no nó (o esgoto escoa de p1 para p2) */
    ((velho && velho.portas) || []).forEach(function (p) { if (!p.ponta) return; eixos.forEach(function (x, j) { if (x.trecho === p.trecho && x.lado === p.lado) iS = j; }); });
    if (/^juncao|^te(_reducao)?$/.test(c.tipo)) {
      if (eixos.length !== (c.tipo === "juncao_dupla" ? 4 : 3)) return null;
      var par = null, best = 2, j;
      for (i = 0; i < dirs.length; i++) for (j = i + 1; j < dirs.length; j++) if (prod(dirs[i], dirs[j]) < best) { best = prod(dirs[i], dirs[j]); par = [i, j]; }
      var ram = dirs.filter(function (_, k) { return k !== par[0] && k !== par[1]; });
      if (iS !== par[0] && iS !== par[1]) {
        var comeca = par.filter(function (k) { return eixos[k].lado === 0; });
        if (comeca.length === 1) iS = comeca[0];
        /* sem sentido declarado: a junção comum abre o ramal para montante; a invertida, para a ponta */
        else iS = (prod(ram[0], dirs[par[0]]) > 0) === (c.tipo === "juncao_invertida") ? par[0] : par[1];
      }
      D.S = dirs[iS]; D.R = ram; return D;
    }
    var um = eixos.length === 1;
    if (e.forma === "plug" || e.forma === "adapt_labial" || e.forma === "cap") { if (um) { D.S = dirs[0]; return D; } }
    else if (eixos.length < 2) return null;
    if (e.dn2 && (e.forma === "bucha_eg" || e.forma === "bucha_longa" || e.forma === "adapt_labial")) {
      iS = U.n(eixos[0].dn) >= U.n(eixos[1].dn) ? 0 : 1;   /* o lado grande */
    } else if (iS < 0) iS = eixos[1].lado === 0 && eixos[0].lado !== 0 ? 1 : 0;
    D.S = dirs[iS]; D.B = dirs[iS ? 0 : 1];
    return D;
  }

  function conexao(G, c, eixos, o) {
    if (!c || !eixos || !eixos.length || !/^pvc_(esgoto|serie_r|soldavel)$/.test(c.material)) return null;
    var U = u(), a = daFicha(G, c, eixos); if (!a) return null;
    var e = a.e, t = e.det, oo = {}, velho = null;
    Object.keys(o || {}).forEach(function (k) { oo[k] = o[k]; }); oo.semReal = true;
    try { velho = G.conexao(c, eixos, oo); } catch (x) { velho = null; }
    var D = papeis(c, e, eixos, velho); if (!D) return null;
    /* curva de 90 ou de 45 só se o desenho tem esse ângulo */
    if (D.B && /^(curva|az_anel|visita)/.test(e.forma)) {
      var ang = Math.acos(Math.max(-1, Math.min(1, -prod(D.S, D.B)))) * 180 / Math.PI;
      if (Math.abs(ang - (e.forma === "curva45_bp" ? 45 : 90)) > 8) return null;
    }
    /* tê só com o ramal a 90°; junção só com o ramal a 45° aberto para a bolsa */
    if (e.forma === "te" && Math.abs(prod(D.R[0], D.S)) > 0.14) return null;
    if (e.forma === "juncao" && Math.abs(Math.acos(Math.max(-1, Math.min(1, -prod(D.R[0], D.S)))) * 180 / Math.PI - 45) > 8) return null;
    var lod = (o || {}).lod, segs = lod === "longe" ? 10 : (lod === "icone" ? 64 : (e.dn >= 75 ? 32 : 24));
    if (/^(visita|te|juncao|te_inspecao)$/.test(e.forma) && lod !== "icone" && lod !== "longe") segs = 24;   /* três bocas: com mais lados passa do teto */
    if (/^(te|juncao)$/.test(e.forma) && e.dn < 75 && lod !== "icone" && lod !== "longe") segs = 20;
    D.mat = c.material; D.T = tb(G, c.material, e.dn);
    var pbDe = function (dn) { return G.cotasConexao(c.material, "luva", dn).pb; };
    if (e.forma === "bucha_longa") { D.pbP = pbDe(e.dn2); D.pbS = pbDe(e.dn); }
    BOCAS = []; LOD = lod || "";
    var r = F[e.forma](G, t, e, D, segs); if (!r) return null;
    /* ⚠ toda bolsa de esgoto de junta elástica mostra o ANEL, como na construção de sempre (menos a série normal DN 40, soldável) */
    if (c.material !== "pvc_soldavel") BOCAS.forEach(function (b) {
      if (c.material === "pvc_esgoto" && Math.abs(b.de - tb(G, c.material, 40).de) < 0.5) return;
      if (b.rLabio) { var mA = new G.Malha(); G._boca.anel(mA, G.reta(b.F, b.d), 0, 1, { de: b.de, junta: "anel", rMaxAnel: b.rLabio - 1, aloj: b.aloj || null, material: "" }, Math.min(segs, 24)); r.partes.push({ papel: "anel", malha: mA }); return; }
      r.partes.push(anel(G, b.F, b.d, b.de / 2 + 0.9, b.de / 2 - 1.6, Math.min(segs, 24)));
    });
    /* ⚠ o que dizia de onde vinha o desenho antigo não vale para este: senão a peça Amanco saía como "medida Tigre" */
    var cq = {}, DO_ANTIGO = /^(codigoTigre|tigre|chaveTigre|origemFace|fonteReal|real|formaMedida|perfilMedido|divergencia|produto|R)$/;
    Object.keys((velho && velho.cotas) || {}).forEach(function (k) { if (!DO_ANTIGO.test(k)) cq[k] = velho.cotas[k]; });
    cq.tipo = c.tipo; cq.material = c.material; cq.dn = e.dn; if (e.dn2) cq.dn2 = e.dn2; cq.codigo = a.cod; cq.L = r.L; cq.junta = e.dn > 40 && c.material !== "pvc_soldavel" ? "anel" : "soldavel";
    if (t.odBolsa) cq.od = t.odBolsa; if (t.prof) cq.pb = t.prof;
    var og = { L: "catalogo", od: "catalogo", pb: "catalogo" };
    if (r.z) { cq.z = r.z; og.z = "catalogo"; }
    if (r.zr) { cq.zr = r.zr; cq.zb = r.zb; og.zr = og.zb = r.nota ? "proporcao" : "catalogo"; }
    cq.origem = og; cq.fontes = [e.f]; if (r.nota) cq.nota = r.nota;
    /* sem construção anterior (adaptador do sifão): a porta é a ponta; o plug não muda o tubo, como o cap */
    var portas = velho && velho.portas ? velho.portas : [];
    if (!velho && e.forma === "adapt_labial") eixos.forEach(function (x, i) {
      var d = U.nrmz(U.pv(x.dir)), ehS = prod(d, D.S) > 0.9, z = r.faces.S, p = U.porta(d, z, ehS ? 0 : t.prof, U.n(x.dn), false);
      p.trecho = x.trecho; p.lado = x.lado; portas.push(p);
    });
    /* toda forma daqui é da ficha Amanco, e a série reforçada dela é creme; o enchimento (abaixo) é o tubo da obra e fica na cor do tubo */
    if (c.material === "pvc_serie_r") r.partes.forEach(function (p) { if (p.papel === "corpo") p.papel = "corpoCreme"; });
    r.partes = r.partes.concat(encher(G, c, e, portas, r.partes, segs));
    /* ⚠ A FACE É A DA PEÇA DA FICHA (com o trecho de tubo, onde ela é mais curta); O CORTE DO TUBO (recuo) É O DE SEMPRE, então a metragem
       não muda. `z` é onde a boca fica e `pb` quanto o tubo entra nela. Do lado S a peça é ponta, não bolsa (menos curva de duas bolsas e cap) */
    portas = portas.map(function (p) {
      var d = U.nrmz(U.pv(p.dir)), face = alcance(r.partes, d, tb(G, c.material, p.dn || e.dn).de * 0.9) * MM;
      var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
      q.ponta = prod(d, D.S) > 0.9 && e.forma !== "curva_bb" && e.forma !== "cap";
      if (face >= p.recuo) { q.z = face; q.pb = face - p.recuo; }
      BOCAS.forEach(function (b) { if (b.rLabio && prod(b.d, d) < -0.99) q.rBoca = b.rLabio; });
      return q;
    });
    U.mover(r.partes, U.pv(c));
    return { partes: r.partes, portas: portas, cotas: cq, aConferir: !!(r.zr && r.nota), real: true, faces: r.faces };
  }

  var HidGeoRealLinhas = { VERSAO: 1, conexao: conexao };
  global.HidGeoRealLinhas = HidGeoRealLinhas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidGeoRealLinhas;
})(typeof window !== "undefined" ? window : this);
