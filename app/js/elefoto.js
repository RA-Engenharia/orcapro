/* =====================================================================
 * elefoto.js (EleFoto) — PEÇAS ELÉTRICAS COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as famílias de todas as disciplinas no MESMO padrão das caixas de esgoto do catálogo. É o mesmo motor
 * (js/hidpecafoto.js: malha soldada com vinco, chapa furada e sombra de contato) alimentado por outra ficha: peça nova = ficha nova, não motor novo.
 *
 * O QUE ESTAVA ERRADO NA TOMADA: a frente era um disco redondo com três quadradinhos pretos colados e o terra a 11 mm dos outros dois — lia como
 * tomada europeia. A tomada 2P+T brasileira tem REBAIXO HEXAGONAL, três furos com 19 mm entre fase e neutro e o terra 3 mm fora do eixo; a de 20 A
 * só difere da de 10 A no diâmetro do furo.
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   módulo da tomada  ficha DT-065-Rev.01 (Tramontina, módulos Liz): 42 × 22 × 35 mm, furo 4,30 mm (10 A) e 5,00 mm (20 A). Distância entre furos (19 mm),
 *                     desvio do terra (3 mm), flange e bornes: lidos no desenho em escala da mesma ficha; hexágono, funil dos furos e cantos: na foto dela.
 *   módulo da tecla   ficha DT-019-Rev.00: 42 × 22 × 35 mm (40,5 no intermediário e no bipolar); inclinação da tecla, traço e "I / 0" lidos no desenho.
 *   placa e suporte   ficha DT-003-Rev.01: perfil curvo de 9,5 mm, janela de 67,1 × 42,7 mm para três módulos (passo de 22,37 mm), duas janelas a 46 mm
 *                     na 4×4. O contorno da placa vem do TIPO da família.
 *   ⚠ a PROFUNDIDADE do rebaixo da tomada não é cotada em nenhuma ficha lida: 8,5 mm é proporção da foto, a conferir.
 *
 * ⚠ BOCAS: nada aqui decide posição de boca; o eletroduto chega onde a família põe o conector.
 *
 * SISTEMA: mm. Cada peça é montada deitada (planta x, z; y = para fora da parede) e no fim vira para a parede: x para a direita, y para cima, z para fora.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, raio de arredondamento e segmentos de malha; nenhum valor de norma */
  var TAU = Math.PI * 2, PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function R() { return F().chapa; }
  function CH() { return dep("EleFotoChao", "./elefotochao.js"); }   /* o que fica no chão: caixa de passagem, haste e caixa de aterramento */
  function PE() { return dep("EleFotoPadrao", "./elefotopadrao.js"); }   /* o padrão de entrada inteiro */
  function DI() { return dep("EleFotoDin", "./elefotodin.js"); }   /* disjuntor, DR e DPS de trilho */
  function QD() { return dep("EleFotoQuadro", "./elefotoquadro.js"); }   /* quadro de distribuição e barra de neutro ou de terra */
  function LU() { return dep("EleFotoLum", "./elefotolum.js"); }   /* luminárias */
  function CX() { return dep("EleFotoCaixa", "./elefotocaixa.js"); }   /* caixas de luz de embutir: 4×2, 4×4 e octogonal */
  function PL() { return dep("EleFotoPlaca", "./elefotoplaca.js"); }   /* placa avulsa com módulo cego e barramento pente */
  function TF() { return dep("EleFotoTerminal", "./elefototerminal.js"); }   /* terminal, anilha, etiqueta, abraçadeira e bloco de distribuição */
  function vizinhos() { return [CH(), PE(), DI(), QD(), LU(), CX(), PL(), TF()].filter(Boolean); }

  /* a peça montada deitada vira para a parede: planta (x, z) e altura y → x, −z para cima, y para fora */
  function naParede(m, yc) { var i, v; for (i = 0; i < m.v.length; i++) { v = m.v[i]; m.v[i] = [v[0], (yc || 0) - v[2], v[1], v[3] || 0]; } return m; }

  /* ------------------------------------------------------------------ CONTORNOS */
  /* polígono convexo recuado `d` para dentro e com os cantos arredondados (raio r, k trechos): a contagem não muda com o recuo, então os anéis ligam ponto a ponto */
  function poli(V, d, r, k) {
    var n = V.length, L = [], i, j, out = [], A = R().area(V) > 0 ? V : V.slice().reverse();
    for (i = 0; i < n; i++) { var a = A[i], b = A[(i + 1) % n], x = b[0] - a[0], z = b[1] - a[1], c = Math.sqrt(x * x + z * z); L.push({ p: [a[0] - z / c * d, a[1] + x / c * d], u: [x / c, z / c] }); }
    for (i = 0; i < n; i++) {
      var e = L[(i + n - 1) % n], f = L[i], den = e.u[0] * f.u[1] - e.u[1] * f.u[0], t = ((f.p[0] - e.p[0]) * f.u[1] - (f.p[1] - e.p[1]) * f.u[0]) / den, q = [e.p[0] + e.u[0] * t, e.p[1] + e.u[1] * t];
      var ang = Math.acos(Math.max(-1, Math.min(1, e.u[0] * f.u[0] + e.u[1] * f.u[1]))), s = r * Math.tan(ang / 2), ce = [q[0] - e.u[0] * s - e.u[1] * r, q[1] - e.u[1] * s + e.u[0] * r], a0 = Math.atan2(-e.u[0], e.u[1]);
      for (j = 0; j <= k; j++) { var w = a0 + ang * j / k; out.push([ce[0] + r * Math.cos(w), ce[1] + r * Math.sin(w)]); }
    }
    return out;
  }
  function ret(w, h) { return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]; }

  /* ------------------------------------------------------------------ PLACA (espelho)
   * perfil da ficha ao longo do comprimento: a ponta sobe reta 2,6 mm, dobra em curva até 7,15 mm a 7,5 mm da ponta e segue em arco até 9,5 mm no meio */
  var PERFIL = [[0, 2.6], [0.4, 3.6], [1.7, 5], [3.6, 6.2], [5.4, 6.85], [7.5, 7.15]], PLACA_Z = 9.5;
  function alturaPlaca(t, L) {
    var d = L / 2 - Math.abs(t), i, u; if (d >= 7.5) { u = t / (L / 2 - 7.5); return PLACA_Z - (PLACA_Z - 7.15) * u * u; }
    for (i = 1; i < PERFIL.length; i++) if (d <= PERFIL[i][0]) { u = (d - PERFIL[i - 1][0]) / (PERFIL[i][0] - PERFIL[i - 1][0]); return PERFIL[i - 1][1] + (PERFIL[i][1] - PERFIL[i - 1][1]) * u; }
    return PLACA_Z;
  }
  /* o = { L (o lado curvo, da ficha 120), W (o outro lado), deitada, janelas: [{ s0, s1, t0, t1, b0, b1 }] (abertura e o chanfro de cada lado em s), nivel } */
  function placa(o) {
    var H = F(), m = H.Bruta(), W = R().Obra(m), nv = o.nivel || 0, Lh = o.L / 2, Wh = o.W / 2, J = o.janelas, BT = 1.3, i, j;
    function pl(s, t) { return o.deitada ? [t, -s] : [s, -t]; }
    function st(x, z) { return o.deitada ? [-z, x] : [x, -z]; }
    function unico(l) { l.sort(function (a, b) { return a - b; }); return l.filter(function (x, k) { return !k || x - l[k - 1] > 0.02; }); }
    var T = [], S = [], dT = nv === 0 ? [0, 0.4, 1.7, 3.6, 5.4, 7.5] : nv === 1 ? [0, 1.7, 7.5] : [0, 5.4], dS = nv === 0 ? [0, 0.45, 1.6] : nv === 1 ? [0, 1] : [0];
    dT.forEach(function (d) { T.push(-Lh + d, Lh - d); }); dS.forEach(function (d) { S.push(-Wh + d, Wh - d); });
    J.forEach(function (q) { T.push(q.t0 - BT, q.t1 + BT); S.push(q.s0 - q.b0, q.s1 + q.b1); });
    if (nv === 0) [-0.62, -0.3, 0, 0.3, 0.62].forEach(function (k) { T.push(k * Lh); }); else if (nv === 1) T.push(0);
    T = unico(T); S = unico(S);
    /* a borda comprida tem um filete de 1,6 mm; nos cantos a planta fecha em arco de 2,4 mm (na foto) e a fileira INTEIRA encolhe junto: encolher só a ponta cruzava a grade */
    function topo(s, t) { var e = Wh - Math.abs(s), r = 1.6, q = e < r ? r - Math.sqrt(Math.max(0, r * r - (r - e) * (r - e))) : 0, y = alturaPlaca(t, o.L); return Math.max(y - q, Math.min(y, 1.8)); }
    function canto(s, t) { var d = Lh - Math.abs(t), r = 2.4; return nv < 2 && d < r ? s * (1 - (r - Math.sqrt(r * r - (r - d) * (r - d))) / Wh) : s; }
    H.abrir(m); m.luz = true;
    var id = T.map(function (t) { return S.map(function (s) { var p = pl(canto(s, t), t); m.v.push([p[0], topo(s, t), p[1], 0]); return m.v.length - 1; }); });
    function dentro(a, b) { return J.some(function (q) { return a > q.t0 - BT && a < q.t1 + BT && b > q.s0 - q.b0 && b < q.s1 + q.b1; }); }
    function paraFora(a, b, c, up) { var A = m.v[a], B = m.v[b], C = m.v[c], ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]); if ((ny > 0) === up) H.tri(m, a, b, c); else H.tri(m, a, c, b); }
    for (i = 0; i + 1 < T.length; i++) for (j = 0; j + 1 < S.length; j++) if (!dentro((T[i] + T[i + 1]) / 2, (S[j] + S[j + 1]) / 2)) { paraFora(id[i][j], id[i + 1][j], id[i + 1][j + 1], true); paraFora(id[i][j], id[i + 1][j + 1], id[i][j + 1], true); }
    /* parede de fora: a mesma volta da grade desce até a face da parede */
    var volta = []; for (j = 0; j < S.length; j++) volta.push([S[j], T[0]]); for (i = 1; i < T.length; i++) volta.push([S[S.length - 1], T[i]]); for (j = S.length - 2; j >= 0; j--) volta.push([S[j], T[T.length - 1]]); for (i = T.length - 2; i > 0; i--) volta.push([S[0], T[i]]);
    function alto(dy) { return function (x, z) { var q = st(x, z); return topo(q[0], q[1]) - dy; }; }
    var pv = volta.map(function (q) { return pl(canto(q[0], q[1]), q[1]); }); if (R().area(pv) < 0) { pv.reverse(); volta.reverse(); }
    var a0 = W.anel(pv, 0), a1 = W.anel(pv, 0), furos = []; volta.forEach(function (q, k) { m.v[a0.i + k][1] = topo(q[0], q[1]); }); W.faixa(a0, a1);
    J.forEach(function (q) {
      var s0 = q.s0 - q.b0, s1 = q.s1 + q.b1, t0 = q.t0 - BT, t1 = q.t1 + BT, ts = T.filter(function (t) { return t > t0 + 0.01 && t < t1 - 0.01; }), ss = S.filter(function (s) { return s > s0 + 0.01 && s < s1 - 0.01; }), fo = [[s0, t0]];
      ss.forEach(function (s) { fo.push([s, t0]); }); fo.push([s1, t0]); ts.forEach(function (t) { fo.push([s1, t]); }); fo.push([s1, t1]); ss.slice().reverse().forEach(function (s) { fo.push([s, t1]); }); fo.push([s0, t1]); ts.slice().reverse().forEach(function (t) { fo.push([s0, t]); });
      var de = fo.map(function (p) { return pl(p[0], p[1]); }), di = fo.map(function (p) { return pl(Math.max(q.s0, Math.min(q.s1, p[0])), Math.max(q.t0, Math.min(q.t1, p[1]))); });
      if (R().area(de) < 0) { de.reverse(); di.reverse(); }
      var u = W.anel(de, alto(0)), w = W.anel(di, alto(1.1), 0.1), x = W.anel(di, 0); W.faixa(u, w, true); W.faixa(w, x, true); furos.push(x);
    });
    W.regiao(a1, furos, false); H.fechar(m);
    return m;
  }

  /* ------------------------------------------------------------------ MÓDULOS. (u, v): u corre nos 42 mm, v nos 22 mm; põe(u, v) → planta */
  var MODULO = { u: 42, v: 22, frente: 9.6, fundo: 25.4 }, PASSO = 22.37, JANELA_U = 42.7, ENTRE = 46, REBAIXO = 8.5;
  /* hexágono do rebaixo: lados e cantos lidos na foto da ficha DT-065 (37,3 mm de ponta a ponta já com o canto de 3,4 mm, 19,2 mm entre os lados retos) */
  var HEXA = [[-20, 0], [-10.6, -9.6], [10.6, -9.6], [20, 0], [10.6, 9.6], [-10.6, 9.6]], HEXA_R = 3.4, FUROS = [[-9.5, 0], [9.5, 0], [0, 3]];
  /* parede do rebaixo, da borda ao fundo: [recuo, descida]; borda arredondada, parede quase reta e o encontro com o fundo em curva larga (a foto não mostra quina embaixo) */
  var PAREDE = [[[0, 0], [0.3, 0.13], [0.6, 0.5], [0.95, 1.7], [1.6, 5.6], [2, 7.4], [2.5, 8.2], [3.1, 8.5]], [[0, 0], [0.6, 0.5], [1.6, 5.6], [3.1, 8.5]], [[0, 0], [2.2, 8.5]]];
  function anelDe(W, p, poe, y, l) { return W.anel(p.map(function (q) { return poe(q[0], q[1]); }), y, l); }

  function moduloTomada(o, poe, G) {
    var H = F(), m = G.modulo, W = R().Obra(m), nv = o.nivel || 0, Fz = MODULO.frente, kc = nv === 0 ? 3 : 1, chao = Fz - REBAIXO, r = o.furo / 2, n = nv === 0 ? 16 : 8;
    H.abrir(m);
    var rr = function (d) { return nv === 2 ? poli(ret(MODULO.u, MODULO.v), d, 0.01, 1) : poli(ret(MODULO.u, MODULO.v), d, Math.max(0.1, 1.3 - d), kc); };
    var hx = function (d) { return nv === 2 ? poli(HEXA, d, 0.6, 1) : poli(HEXA, d, HEXA_R, nv === 0 ? 3 : 1); };
    /* uma casca só, da frente ao fundo do corpo: com o corpo em caixa separada, a face dele tampava os furos a 1 mm do rebaixo */
    var t = anelDe(W, rr(0.5), poe, Fz, 0.05), pe = [t, anelDe(W, rr(0), poe, Fz - 0.5), anelDe(W, rr(0), poe, 0)];
    if (nv < 2) { var cp = function (u, v) { return poli(ret(u, v), 0, 0.4, kc); }; pe.push(anelDe(W, cp(44.4, o.flange), poe, 0), anelDe(W, cp(44.4, o.flange), poe, -1.9), anelDe(W, cp(39, 21), poe, -1.9), anelDe(W, cp(39, 21), poe, -14.7)); }
    W.regiao(W.volta(pe), [], false);
    var pa = PAREDE[nv].map(function (q, i) { return anelDe(W, hx(q[0]), poe, Fz - q[1], i ? 0 : 0.05); }), h3 = pa[pa.length - 1];
    W.regiao(t, [pa[0]], true, "ele-tom" + nv + (o.vertical ? "v" : "h")); pa.forEach(function (q, i) { if (i) W.faixa(pa[i - 1], q, true); });
    var fs = [];
    FUROS.forEach(function (f) {
      function ci(ra) { return R().circulo(ra, n).map(function (q) { return [q[0] + f[0], q[1] + f[1]]; }); }
      if (nv === 2) { var e = W; void e; var z = R().Obra(G.escuro); H.abrir(G.escuro); var p0 = anelDe(z, R().circulo(r, 5).map(function (q) { return [q[0] + f[0], q[1] + f[1]]; }), poe, chao + 0.15), p1 = anelDe(z, R().circulo(r, 5).map(function (q) { return [q[0] + f[0], q[1] + f[1]]; }), poe, chao - 0.2); z.faixa(p0, p1); z.regiao(p0, [], true); z.regiao(p1, [], false); H.fechar(G.escuro); return; }
      /* a boca do furo abre em funil de 0,7 mm. O contato são duas lâminas de latão que descem e quase se encontram, deixando um vão em amêndoa com o escuro por trás
         (foto ampliada da ficha): deitado no fase e no neutro, em pé no terra */
      var a = anelDe(W, ci(r + 0.7), poe, chao), a1 = anelDe(W, ci(r), poe, chao - 0.45), a2 = anelDe(W, ci(r), poe, chao - 8.5); fs.push(a); W.faixa(a, a1, true); W.faixa(a1, a2, true); W.regiao(a2, [], true);
      var L = R().Obra(G.latao); H.abrir(G.latao);
      if (nv === 0) {
        var amendoa = R().circulo(1, n).map(function (q) { var x = f[1] ? q[1] : q[0], z = f[1] ? q[0] : q[1], w = 0.42 * r * z * Math.pow(Math.abs(z), 0.4), c = 0.94 * r * x; return f[1] ? [w + f[0], c + f[1]] : [c + f[0], w + f[1]]; });
        var c0 = anelDe(L, ci(r - 0.02), poe, chao - 0.9), c1 = anelDe(L, ci(r - 0.02), poe, chao - 1.3), am = anelDe(L, amendoa, poe, chao - 3.4); L.faixa(c0, c1); L.faixa(c0, am, true); L.faixa(am, c1, true);
        var E = R().Obra(G.escuro), ce = R().circulo(r - 0.1, 8).map(function (q) { return [q[0] + f[0], q[1] + f[1]]; }); H.abrir(G.escuro); var d0 = anelDe(E, ce, poe, chao - 5), d1 = anelDe(E, ce, poe, chao - 5.5); E.faixa(d0, d1); E.regiao(d0, [], true); E.regiao(d1, [], false); H.fechar(G.escuro);
      } else { var e0 = anelDe(L, ci(r - 0.02), poe, chao - 2), e1 = anelDe(L, ci(r - 0.02), poe, chao - 2.6); L.faixa(e0, e1); L.regiao(e0, [], true); L.regiao(e1, [], false); }
      H.fechar(G.latao);
    });
    W.regiao(h3, fs, true, "ele-fun" + nv + (o.vertical ? "v" : "h") + (nv < 2 ? r : "")); H.fechar(m);
    atras(o, poe, G, nv, [[13.1, 14.2, -23.6], [0.8, 11.4, -21.4], [-13.1, 14.2, -23.6]], true);
  }
  /* a tecla: plano inclinado (4,6 mm de diferença entre as pontas, desenho da ficha DT-019), pontas com raio de 1,6 e lados de 1 mm. esq: 1 simples (um traço), 2 paralelo e
     3 intermediário (dois traços), 5 bipolar ("I" e "0"). Na foto a ponta do traço é a que fica para fora */
  function moduloTecla(o, poe, G) {
    var H = F(), m = G.modulo, W = R().Obra(m), nv = o.nivel || 0, U = MODULO.u / 2, V = MODULO.v / 2 - 0.1, esq = o.esquema, kc = nv === 0 ? 2 : 1;
    function plano(u) { return 9.6 + 2.3 * u / U; }
    function an(du, dv, dy) { var p = nv === 2 ? ret(2 * (U - du), 2 * (V - dv)) : poli(ret(2 * (U - du), 2 * (V - dv)), 0, 0.7, kc), i = m.v.length, r = anelDe(W, p, poe, 0); var q = R().virado(p.map(function (z) { return poe(z[0], z[1]); })), us = p.slice(); if (R().area(p.map(function (z) { return poe(z[0], z[1]); })) < 0) us.reverse(); void q; us.forEach(function (z, j) { m.v[i + j][1] = dy === null ? 0.2 : plano(z[0]) - dy; }); return r; }
    H.abrir(m);
    var L = nv === 0 ? [an(1.6, 1, 0), an(0.75, 0.45, 0.2), an(0.2, 0.1, 0.75), an(0, 0, 1.6), an(0.1, 0, null)] : nv === 1 ? [an(1.2, 0.7, 0), an(0, 0, 1.2), an(0.1, 0, null)] : [an(0, 0, 0), an(0, 0, null)];
    W.regiao(L[0], [], true); W.volta(L); W.regiao(L[L.length - 1], [], false); H.fechar(m);
    function relevo(cont, dentro) {
      var a = m.v.length, us = cont.slice(), P = cont.map(function (z) { return poe(z[0], z[1]); }); if (R().area(P) < 0) us.reverse(); H.abrir(m);
      function sobe(r, dy) { us.forEach(function (z, j) { m.v[r.i + j][1] = plano(z[0]) + dy; }); return r; }
      var t = sobe(W.anel(P, 0, -0.06), 0.45), b = sobe(W.anel(P, 0), -0.3), fu = [], fb = []; W.faixa(t, b);
      if (dentro) { var ud = dentro.slice(), D = dentro.map(function (z) { return poe(z[0], z[1]); }); if (R().area(D) < 0) ud.reverse(); us = ud; var ti = sobe(W.anel(D, 0), 0.45), bi = sobe(W.anel(D, 0), -0.3); W.faixa(ti, bi, true); fu.push(ti); fb.push(bi); }
      W.regiao(t, fu, true); W.regiao(b, fb, false); H.fechar(m); void a;
    }
    function em(p, u) { return p.map(function (z) { return [z[0] + u, z[1]]; }); }
    if (nv < 2) {
      var tr = nv === 0 ? poli(ret(2, 8.6), 0, 0.95, 2) : ret(2, 8.6);
      if (esq === 1 || esq === 4) relevo(em(tr, 13.3)); else if (esq === 2 || esq === 3) { relevo(em(tr, 13.3)); relevo(em(tr, -13.3)); }
      else if (esq === 5) {
        relevo(em(ret(3.5, 0.7), 14.3)); var n = nv === 0 ? 12 : 8, ov = function (a, b) { return R().circulo(1, n).map(function (z) { return [z[0] * a - 12.2, z[1] * b]; }); }; relevo(ov(1.95, 1.3), ov(1.45, 0.8));
      }
    }
    atras(o, poe, G, nv, esq === 3 || esq === 5 ? [[4.4, 6.6, -29], [-4.4, 6.6, -29]] : [[5.4, 10.6, -23.4], [-5.6, 10.6, -23.4]]);
  }
  /* por trás: flange de encaixe, corpo e bornes (planta em u; altura no fundo) com o parafuso de cada um */
  function atras(o, poe, G, nv, bornes, soBornes) {
    if (nv === 2) return; var Q = R(), H = F();
    function cx(m, u, v, du, dv, y0, y1) { Q.caixinha(m, Q.virado(ret(du, dv).map(function (z) { return poe(z[0] + u, z[1] + v); })), y0, y1); }
    if (!soBornes) { cx(G.modulo, 0, 0, 44.4, o.flange, -1.9, 0); cx(G.corpo, 0, 0, 39, 21, -14.7, -1.9); }
    if (nv === 0) bornes.forEach(function (b) { cx(G.corpo, b[0], 0, b[1], 17, b[2], -14.7); var p = poe(b[0], 0), z = b[2] - 1.7; H.torno(G.metal, [[0, 2.6], [1.5, 2.6], [1.7, 2.2]], 8, { eixo: [0, -1, 0], c: [p[0], z + 1.7, p[1]] }); });
  }

  /* ------------------------------------------------------------------ SUPORTE E CAIXA DE EMBUTIR (atrás da placa) */
  function suporte(o, G) {
    var H = F(), nv = o.nivel || 0, m = G.suporte, W = R().Obra(m), Q = R(), Ls = o.L - 10, Ws = o.W - 11, k = nv === 0 ? 3 : 1; if (nv === 2) return;
    function pl(p) { return p.map(function (q) { return o.deitada ? [q[1], -q[0]] : [q[0], -q[1]]; }); }   /* (s, t) */
    function em(p, s, t) { return p.map(function (q) { return [q[0] + s, q[1] + t]; }); }
    var cols = o.quadrada ? [-ENTRE / 2, ENTRE / 2] : [0], f0 = [], f1 = [], fu = [];
    H.abrir(m);
    cols.forEach(function (s) { fu.push(em(ret(44.6, 68.4), s, 0)); [-1, 1].forEach(function (g) { fu.push(em(poli(ret(10, 4), 0, 1.9, nv === 0 ? 2 : 1), s, g * 41.75)); }); });
    var a = W.anel(pl(poli(ret(Ws, Ls), 0, 8, k)), -0.2), b = W.anel(pl(poli(ret(Ws, Ls), 0, 8, k)), -2); W.faixa(a, b);
    fu.forEach(function (p) { var x = W.anel(pl(p), -0.2), y = W.anel(pl(p), -2); W.faixa(x, y, true); f0.push(x); f1.push(y); });
    W.regiao(a, f0, true); W.regiao(b, f1, false); H.fechar(m);
    cols.forEach(function (s) {   /* o copo que segura os módulos: 22 mm no total */
      H.abrir(m); var e0 = W.anel(pl(em(ret(47, 70.8), s, 0)), -2), e1 = W.anel(pl(em(ret(47, 70.8), s, 0)), -22), i0 = W.anel(pl(em(ret(44.6, 68.4), s, 0)), -2), i1 = W.anel(pl(em(ret(44.6, 68.4), s, 0)), -22);
      W.faixa(e0, e1); W.faixa(i0, i1, true); W.regiao(e0, [i0], true); W.regiao(e1, [i1], false); H.fechar(m);
      if (nv === 0) [-1, 1].forEach(function (g) { var p = pl([[s, g * 41.75]])[0]; H.torno(G.parafuso, [[-16, 1.6], [-2, 1.75], [-0.3, 3.6], [0.6, 3.4], [1.2, 2]], 10, { eixo: [0, 1, 0], c: [p[0], 0, p[1]] }); });
    });
    void Q;
  }
  function caixaEmbutir(o, G) {
    var H = F(), nv = o.nivel || 0, m = G.caixa, W = R().Obra(m), k = nv === 0 ? 3 : 1, e = 2, y0 = -2, y1 = -o.prof; if (nv === 2) return;
    function p(d) { return poli(ret(o.cl, o.ca), d, Math.max(0.5, 5 - d), k); }
    H.abrir(m); var a = W.anel(p(0), y0), b = W.anel(p(0), y1 + 1.5), c = W.anel(p(1.5), y1), d = W.anel(p(e), y0), f = W.anel(p(e), y1 + e, 0.1);
    W.faixa(a, b); W.faixa(b, c); W.regiao(c, [], false); W.regiao(a, [d], true); W.faixa(d, f, true); W.regiao(f, [], true); H.fechar(m);
    if (nv === 0) H.torno(m, [[-0.8, 11.5], [0.6, 11.5], [0.6, 13.3], [-0.8, 13.3]], 20, { volta: true, eixo: [0, -1, 0], c: [0, y1, 0] });   /* o anel da entrada do eletroduto no fundo */
  }

  /* ------------------------------------------------------------------ CONJUNTO
   * o = { n (módulos), tipo "tomada" | "tecla", furo (mm), esquema, pl, pa (placa na posição de uso, mm), cl, ca (caixa), prof, yc (altura do centro, mm), nivel, semPlaca }
   * n = 1 a 3: placa em pé, módulos deitados e empilhados (o 1º em cima) · 4 a 6: placa 4×4, duas janelas de três módulos */
  function arranjo(n, deitada) {
    var P = [], J = [], i, q = n > 3, vert = !!deitada && n > 1 && !q;   /* placa 4×2 DEITADA (mais larga que alta), módulos em pé: a família do acervo não usa desde 28/12/2026, mas o projeto que gravou a medida antiga continua abrindo */
    if (!q) { for (i = 0; i < n; i++) P.push(vert ? [(i - (n - 1) / 2) * PASSO, 0] : [0, ((n - 1) / 2 - i) * PASSO]); J.push({ s0: -JANELA_U / 2, s1: JANELA_U / 2, t0: -(n * PASSO) / 2 - 0.1, t1: n * PASSO / 2 + 0.1, b0: 4.1, b1: 4.1 }); }
    else [[Math.ceil(n / 2), -ENTRE / 2], [Math.floor(n / 2), ENTRE / 2]].forEach(function (c, k) {
      for (i = 0; i < c[0]; i++) P.push([c[1], ((c[0] - 1) / 2 - i) * PASSO]);
      J.push({ s0: c[1] - JANELA_U / 2, s1: c[1] + JANELA_U / 2, t0: -c[0] * PASSO / 2 - 0.1, t1: c[0] * PASSO / 2 + 0.1, b0: k ? 0.6 : 4.1, b1: k ? 4.1 : 0.6 });
    });
    return { postos: P, janelas: J, vertical: vert, deitada: vert, quadrada: q };
  }
  function conjunto(o) {
    var H = F(), A = arranjo(o.n, o.pl > o.pa), G = {}, nv = o.nivel || 0; ["modulo", "corpo", "latao", "escuro", "metal", "suporte", "parafuso", "caixa"].forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; });
    var W = A.deitada ? o.pa : o.pl, L = A.deitada ? o.pl : o.pa, q = { L: L, W: W, deitada: A.deitada, quadrada: A.quadrada, janelas: A.janelas, nivel: nv, cl: o.cl, ca: o.ca, prof: o.prof };
    if (!o.semPlaca) { G.placa = placa(q); suporte(q, G); caixaEmbutir(q, G); }
    A.postos.forEach(function (p, i) {
      function poe(u, v) { return A.vertical ? [p[0] - v, -(p[1] + u)] : [p[0] + u, -(p[1] + v)]; }
      /* a aba do módulo fecha a folga de 0,4 mm em volta dele: sem ela a caixa amarela aparecia numa linha entre a tecla e a placa */
      var e = { nivel: nv, vertical: A.vertical, flange: o.n === 1 ? 23.6 : 22.3, furo: o.furo, esquema: Array.isArray(o.esquema) ? o.esquema[i] : o.esquema }; if (o.tipo === "tecla") moduloTecla(e, poe, G); else moduloTomada(e, poe, G);
    });
    Object.keys(G).forEach(function (k) { naParede(G[k], o.yc); });
    return G;
  }

  /* ------------------------------------------------------------------ GERADORES (forma "gerada" do js/familia.js, a mesma interface do js/hidlouca.js)
   * [papel, id, nome, material]. "@" = o parâmetro Material do tipo: quem troca a cor da placa na família troca placa e módulo juntos, como na linha comprada */
  var PARTES_PONTO = [["placa", "placa", "Espelho (placa)", "@"], ["modulo", "modulo", "Módulos", "@"], ["corpo", "corpo", "Corpo dos módulos, atrás da placa", "Plástico branco"],
    ["suporte", "sup", "Suporte", "Plástico branco"], ["latao", "contato", "Contatos de latão", "latão borne"], ["escuro", "fundo", "Fundo dos furos", "borracha preta"],
    ["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"], ["parafuso", "pf", "Parafusos do suporte", "aço zincado bicromatizado"], ["caixa", "cx", "Caixa de embutir", "pvc amarelo caixa"]];
  /* P: n (1 a 6 módulos), t (0 tomada, 1 tecla), furo (mm), esq (código do esquema), pl, pa, cl, ca, prof (placa, caixa e profundidade, em METROS, das fórmulas da família) */
  function pontoEletrico(P, nivel) {
    var n = Math.round(P.n), esq = Math.round(P.esq || 1);
    if (!(n >= 1 && n <= 6)) throw new Error("de 1 a 6 módulos (veio " + P.n + ")");
    ["pl", "pa", "cl", "ca", "prof"].forEach(function (k) { if (!(P[k] > 0.02)) throw new Error("cota " + k + " fora do esperado (" + P[k] + " m)"); });
    if (!P.t && !(P.furo > 2 && P.furo < 8)) throw new Error("furo da tomada fora do esperado (" + P.furo + " mm)");
    /* misto: a descrição do tipo na família diz "o geral em paralelo e os spots simples" */
    return [conjunto({ n: n, tipo: P.t ? "tecla" : "tomada", furo: P.furo, esquema: esq === 4 ? [2, 1, 1, 1, 1, 1] : esq, pl: P.pl * 1000, pa: P.pa * 1000, cl: P.cl * 1000, ca: P.ca * 1000, prof: P.prof * 1000, nivel: nivel }), PARTES_PONTO];
  }
  var GERADORES = { ele_ponto: pontoEletrico }, ORCAMENTO = { ele_ponto: 10500 };
  /* a mesma peça em alturas diferentes é a MESMA malha (a altura entra depois, no sólido): fica guardada por parâmetro e nível */
  var memo = {}, ordem = [];
  function geradorDe(nome) { var r = GERADORES[nome] || null; if (!r) vizinhos().forEach(function (c) { r = r || c.GERADORES[nome] || null; }); return r; }
  function gerar(nome, P, o) {
    var g = geradorDe(nome), nivel = Math.max(0, Math.min(2, (o && o.nivel) || 0)), erros = [], H = F();
    if (!g) return { ok: false, erros: ["gerador de forma \"" + nome + "\" não existe"], partes: [] };
    if (!H) return { ok: false, erros: ["o núcleo da malha (js/hidpecafoto.js) não carregou"], partes: [] };
    /* ⚠ só o gerador que DECLARA o parâmetro como texto (TEXTOS: circuito, fase, condutor) recebe texto; para os outros, texto é erro de fórmula */
    var txt = vizinhos().reduce(function (a, c) { return a || (c.TEXTOS && c.TEXTOS[nome]); }, null) || {};
    Object.keys(P || {}).forEach(function (k) { if (txt[k]) { if (typeof P[k] !== "string") erros.push("parâmetro " + k + " não é texto"); } else if (typeof P[k] !== "number" || !isFinite(P[k])) erros.push("parâmetro " + k + " não é número"); });
    if (erros.length) return { ok: false, erros: erros, partes: [] };
    var ch = nome + "|" + nivel + "|" + Object.keys(P).sort().map(function (k) { return k + "=" + JSON.stringify(P[k]); }).join(";"); if (memo[ch]) return memo[ch];
    var r, partes = [];
    try { r = g(P, nivel); } catch (e) { return { ok: false, erros: ["gerador \"" + nome + "\": " + e.message], partes: [] }; }
    r[1].forEach(function (d) {
      var b = r[0][d[0]]; if (!b || !b.f.length) return;
      var k = H.vincar(b, 34), v = k.pos.map(function (x) { return Math.round(x * 1e6) / 1e6; }), vol = 0, i, f = k.idx;
      for (i = 0; i + 2 < f.length; i += 3) { var A = f[i] * 3, B = f[i + 1] * 3, C = f[i + 2] * 3; vol += v[A] * (v[B + 1] * v[C + 2] - v[B + 2] * v[C + 1]) - v[A + 1] * (v[B] * v[C + 2] - v[B + 2] * v[C]) + v[A + 2] * (v[B] * v[C + 1] - v[B + 1] * v[C]); }
      if (v.some(function (x) { return !isFinite(x); })) { erros.push("parte " + d[1] + ": vértice não finito"); return; }
      partes.push({ id: d[1], nome: d[2], material: d[3], acessorio: false, v: v, f: f, volume: d[4] === "plana" ? 0 : vol / 6, luz: k.luz, plana: d[4] === "plana" });
      if (d[4] === "vidro") { partes[partes.length - 1].semSombra = true; partes[partes.length - 1].vidro = true; }   /* o que deixa passar a luz não faz nem recebe sombra de contato: a lâmpada atrás do vidro da arandela saía cinza-escura */
    });
    if (erros.length) return { ok: false, erros: erros, partes: [] };
    /* a gravação chapada (letra a 0,05 mm da face) fica fora da sombra de contato: escureceria a face inteira, e cada letra diferente refaria a conta */
    H.sombrear(nivel, partes.filter(function (p) { return !p.plana; }), "");
    var forca = vizinhos().reduce(function (a, c) { var s = c.SOMBRA && c.SOMBRA[nome]; return a || (typeof s === "function" ? s(P) : s) || 0; }, 0);   /* a foto de estúdio enche a sombra de luz: a peça pode dizer quanto dela sobra (o tom que o gerador pediu não muda) */
    /* ⚠ no vértice com tom pedido a sombra e o tom vêm multiplicados, e por isso ele ficava de fora: a sombra dali saía INTEIRA e o funil branco do spot virava cinza. TOM_A_PARTE = separa os dois, enche só a sombra e junta de novo.
       Fica por módulo porque os dispositivos DIN e o quadro já foram conferidos na foto com a conta antiga */
    var aparte = vizinhos().some(function (c) { return !!(c.TOM_A_PARTE && c.GERADORES[nome]); });
    if (forca) partes.forEach(function (p) { if (!p.plana && p.esc) p.esc = p.esc.map(function (x, j) { var l = (p.luz && p.luz[j]) || 0; if (l && !aparte) return x; return Math.round((1 - (1 - (1 - (1 - x) / (1 + l)) * forca) * (1 + l)) * 1000) / 1000; }); });
    partes.forEach(function (p) { if ((p.plana || p.vidro) && p.luz && p.luz.some(function (x) { return x < 0; })) p.esc = p.luz.map(function (x) { return x < 0 ? -x : 0; }); });   /* ela leva só o tom que o gerador pediu (sulco, letra em relevo da mesma cor) */
    r = { ok: true, erros: [], partes: partes };
    memo[ch] = r; ordem.push(ch); if (ordem.length > 120) delete memo[ordem.shift()];   /* 40 tipos × 3 níveis */
    return r;
  }

  /* A PEÇA DENTRO DE UMA FAMÍLIA MONTADA (`c` = a Cena do js/mobgeo.js): as partes entram com a sombra de contato e com os dois níveis de longe.
     o = { base: nível que vale de perto (0 a 2), escondida: de longe não se desenha (atrás de porta fechada), x, y, z: onde fica a origem da peça, mat: o material da parte "@" }.
     ⚠ Medida que o gerador recusa vira erro escrito na peça, não caixote no lugar dela. */
  function naCena(c, nome, P, o) {
    var r = [], k, base = Math.max(0, Math.min(2, (o && o.base) || 0)), x = (o && o.x) || 0, y = (o && o.y) || 0, z = (o && o.z) || 0;
    for (k = base; k <= 2; k++) { var g = gerar(nome, P, { nivel: k }); if (!g.ok) throw new Error(g.erros.join(" ")); r.push(g.partes); }
    while (r.length < 3) r.push(r[r.length - 1]);
    r[0].forEach(function (p) {
      function de(l) { var q = l.filter(function (w) { return w.id === p.id; })[0]; return q ? { v: q.v, f: q.f, esc: q.esc } : { v: [], f: [] }; }
      c._add(p.material === "@" && o && o.mat ? o.mat : p.material, p.v, p.f, { aberta: true, volume: p.volume, esc: p.esc, x: x, y: y, z: z, lod: [de(r[1]), o && o.escondida ? { v: [], f: [] } : de(r[2])] });
    });
  }

  var EleFoto = { VERSAO: 1, gerar: gerar, naCena: naCena, existe: function (n) { return !!geradorDe(n); }, nomes: function () { return vizinhos().reduce(function (a, c) { return a.concat(Object.keys(c.GERADORES)); }, Object.keys(GERADORES)); }, NIVEIS: 3, ORCAMENTO: ORCAMENTO, orcamento: function (n) { return vizinhos().reduce(function (a, c) { return a || c.ORCAMENTO[n] || 0; }, ORCAMENTO[n] || 0); }, conjunto: conjunto, placa: placa, alturaPlaca: alturaPlaca, suporte: suporte, arranjo: arranjo, naParede: naParede, poli: poli, ret: ret, MODULO: MODULO, PASSO: PASSO, JANELA_U: JANELA_U, ENTRE: ENTRE, FUROS: FUROS, HEXA: HEXA, REBAIXO: REBAIXO };
  /* hid:geometria-fim */
  global.EleFoto = EleFoto;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFoto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
