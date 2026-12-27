/* alvdetlaje.js — a folha "LAJE, CINTA E CANALETAS" do caderno de montagem da alvenaria estrutural (27/12/2026).
 *
 * Pedido do Rogério: "ficou faltando mostrar mais detalhamento no caderno de montagem, tipo detalhamento da canaleta J mostrando a laje e a junção de tudo isso
 * mostrando a ferragem". O detalhe 5 da folha de detalhes mostra só a J com a laje, pequeno; aqui a junção inteira sai em escala: parede de baixo, canaleta, cinta,
 * laje, espera do ferro e parede de cima, mais o canto e o T da cinta em planta, a perspectiva e a lista dos ferros.
 *
 * De onde vem cada número:
 *   · J, laje e bloco: do projeto (js/alvcaderno.js jDoProjeto). Sem laje no modelo, medida de exemplo — e a folha DIZ que é de exemplo.
 *   · emenda por transpasse: tabela EMENDA do js/alvenaria.js (× Ø, pelo graute), arredondada para cima de 5 em 5 cm. O quadro de aço usa a mesma função.
 *   · dobra: pino de 5 Ø e ponta reta de 8 Ø no ângulo reto — NBR 6118:2014, 9.4.2.3 e Tabela 9.1 (CA-50, até 16 mm).
 *   · ⚠ o ferro da laje NÃO tem bitola aqui: quem dá é o projeto da laje.
 *   · ⚠ canto da cinta: a barra que vem pela face de DENTRO de uma parede dobra na face de FORA da outra. Em L simples pela face de dentro a barra tracionada
 *     empurra o cantinho do bloco e arranca o cobrimento.
 */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v) { return String(Math.round(v * 10) / 10).replace(".", ","); }
  var AZUL = "#0F4FA3", VERM = "#c0392b", LAR = "#e07b00", CASCA = "#9a9a9a", TEAL = "#0fa3a3", GRA = "#8d8d8d", CONC = "#cfd4da", MASSA = "#d9d6cf";
  var FI_CINTA = 8;

  /* ================================================================ CONTAS (puras) */
  function fatorTabela(fgk) {
    var A = dep("Alvenaria", "./alvenaria.js"), T = (A && A.EMENDA) || { 15: 53, 20: 43.7, 25: 37.7 }, ks = Object.keys(T).map(Number).sort(function (a, b) { return a - b; }), f = T[ks[0]];
    ks.forEach(function (k) { if (fgk >= k) f = T[k]; }); return f;
  }
  /* transpasse em × Ø, um só para o caderno inteiro: o do graute mais fraco. ⚠ O ponto de graute traz fgk 20 de fábrica mesmo quando o cálculo pede graute de 15:
     vale o do cálculo, que é o que a obra vai comprar. Valor digitado pela pessoa manda. */
  function fator(d) {
    var m = 0; arr(d && d.pavs).forEach(function (p) {
      p.paredes.forEach(function (w) { var g = w.g && w.g.cfg; if (g && g.origem && g.origem.transpasse === "projeto" && g.transpasse > m) m = g.transpasse; else if (g && !p.bloco) m = Math.max(m, fatorTabela(g.fgk || 20)); });
      if (p.bloco && p.bloco.fgk) m = Math.max(m, fatorTabela(p.bloco.fgk));
    });
    return m || fatorTabela(20);
  }
  /* em cm, de 5 em 5 para cima (nunca menos de 20 cm nem de 15 Ø: NBR 6118:2014, 9.5.2.2.1) */
  function emenda(d, fi) { return Math.ceil(Math.max(20, 1.5 * fi, fator(d) * fi / 10) / 5 - 1e-6) * 5; }
  /* metros de barra Ø8 que a cinta leva além do comprimento da canaleta: dobras de canto (2 por canto = 1 por ponta de parede), de T (2 na parede que chega) e emendas de barra de 12 m */
  function acoCinta(d, w) {
    var e = emenda(d, FI_CINTA) / 100, n = 0; ["ini", "fim"].forEach(function (k) { var q = w.entrada && w.entrada[k], t = q && q.tipo; n += t === "L" ? 1 : (t === "T" ? 2 : 0); });
    return { barras: n, m: n * 2 * e + 2 * Math.max(0, Math.ceil(w.pag.L / 12 - 1e-6) - 1) * e };
  }
  function ferroDoPonto(d) {
    var m = null; arr(d.pavs).forEach(function (p) { p.paredes.forEach(function (w) { var g = w.g && w.g.cfg; if (g && arr(w.pts).length && (!m || g.bitola > m.fi)) m = { n: g.barras || 1, fi: g.bitola }; }); });
    return m || { n: 1, fi: 10 };
  }

  /* ================================================================ DESENHO */
  function folha(c, H) {
    var D = c.D, ar = c.geo.area, U = dep("AlvUnidades", "./alvunidades.js"), un = U.unidade(U.familia(c.fam).pecas.inteiro), t = Math.round(un.l * 1000) / 10, hb = Math.round(un.a * 1000) / 10;
    var pj = H.jDoProjeto(c.d), jj = pj.j || { alta: 19, baixa: 11, laje: 11, esp: 10 }, e8 = emenda(c.d, FI_CINTA), pt = ferroDoPonto(c.d), ept = emenda(c.d, pt.fi), fPt = pt.n + "Ø" + br(pt.fi), casca = 2.5, cob = 4.6;
    var nc = 3, g = 5, w = (ar.w - 4 - (nc - 1) * g) / nc, hs = [(ar.h - 18 - g) * 0.575, (ar.h - 18 - g) * 0.425];   /* os cortes são altos: a linha de cima é maior, para saírem em 1:5 */
    AP().tituloVista(D, ar.x + 4, ar.y + 2, "LAJE, CINTA E CANALETAS: JUNÇÃO E FERRAGEM", "MEDIDAS EM CENTÍMETROS");

    function Vis(ox, oy, k) {
      function p(x, y) { return [ox + x * k, oy - y * k]; }
      return { p: p, k: k,
        ret: function (x, y, a, b, f, op, pe) { var q = p(x, y + b); H.caixa(D, q[0], q[1], a * k, b * k, f, op, pe); },
        pol: function (l, f, op, pe, tinta) { H.poli(D, l.map(function (q) { return p(q[0], q[1]); }), f, op, pe, tinta); },
        lin: function (a, b, x, y, cam) { var q = p(a, b), r = p(x, y); D.linha(q[0], q[1], r[0], r[1], cam || "MET-SECUNDARIO"); },
        fe: function (l, cor, pe) { for (var i = 0; i + 1 < l.length; i++) { var a = p(l[i][0], l[i][1]), b = p(l[i + 1][0], l[i + 1][1]); H.ferro(D, a[0], a[1], b[0], b[1], pe || 0.6, cor); } },
        bola: function (x, y, r, cor) { var a = p(x, y); H.bola(D, a[0], a[1], r || 0.9, cor); },
        cota: function (a, b, x, y, off, s) { var q = p(a, b), r = p(x, y); D.cota(q[0], q[1], r[0], r[1], off, s); },
        quebra: function (x, y0, y1) { var a = p(x, y0), b = p(x, y1), m = (a[1] + b[1]) / 2; D.linha(a[0], a[1] + 2, a[0], m + 1.5, "MET-FINA"); D.linha(a[0], m + 1.5, a[0] - 1.5, m + 0.5, "MET-FINA"); D.linha(a[0] - 1.5, m + 0.5, a[0] + 1.5, m - 0.5, "MET-FINA"); D.linha(a[0] + 1.5, m - 0.5, a[0], m - 1.5, "MET-FINA"); D.linha(a[0], m - 1.5, a[0], b[1] - 2, "MET-FINA"); } };
    }
    /* chamadas numa coluna só, na ordem da altura do ponto: linha de chamada não cruza com linha de chamada, texto não encosta em texto */
    function chamadas(v, xt, y0, y1, l, naOrdem) {
      var it = l.map(function (q) { return { a: v.p(q[0], q[1]), ls: q[2] }; }); if (!naOrdem) it.sort(function (a, b) { return a.a[1] - b.a[1]; });
      var lh = 2.5 * 1.45, alt = it.map(function (q) { return q.ls.length * lh + 3; }), soma = alt.reduce(function (s, x) { return s + x; }, 0), folga = Math.max(0, (y1 - y0 - soma) / Math.max(1, it.length - 1)), y = y0;
      /* perto da altura do próprio ponto, sem passar por cima do vizinho nem estourar embaixo */
      var ys = []; it.forEach(function (q, i) { y = Math.max(y + alt[i], Math.min(q.a[1], y + alt[i] + folga * 2)); ys.push(y); });
      var lim = y1; for (var i = it.length - 1; i >= 0; i--) { if (ys[i] > lim) ys[i] = lim; lim = ys[i] - alt[i]; }
      it.forEach(function (q, i) { D.chamada(q.a[0], q.a[1], xt, ys[i], q.ls, { h: 2.5, dir: 1 }); });
    }
    function escala(W, Hh, aw, ah) { var es = [5, 7.5, 10, 12.5, 15, 20], i; for (i = 0; i < es.length; i++) if (W * 10 / es[i] <= aw && Hh * 10 / es[i] <= ah) break; return es[Math.min(i, es.length - 1)]; }
    /* bloco cortado no furo cheio de graute */
    function fiada(v, y, alt) { v.ret(0, y, t, 1, MASSA, 1, 0.1); v.ret(casca, y, t - 2 * casca, alt + 1, GRA, 0.35, 0.1); v.ret(0, y + 1, casca, alt, CASCA, 0.55, 0.25); v.ret(t - casca, y + 1, casca, alt, CASCA, 0.55, 0.25); }

    /* parede em corte: borda = canaleta J com a laje de um lado; senão, canaleta U com a laje dos dois */
    function corte(x, y, aw, ah, borda) {
      var alta = borda ? jj.alta : 19, ls = borda ? jj.laje : 19, topo = Math.max(ls + jj.esp, borda ? alta : 0), pe = -1 - (hb + 1) * 1.25, aL = borda ? 34 : 24, esq = borda ? 0 : 14, cima = ept + 16, W = t + aL + esq, Hh = topo + cima - pe, es = escala(W, Hh, aw - 88, ah - 6), k = 10 / es;
      var v = Vis(x + 16 + esq * k, y + 3 + (topo + cima) * k, k), i;
      /* parede de baixo */
      v.ret(casca, pe, t - 2 * casca, -1 - (hb + 1) - pe, GRA, 0.35, 0.1); v.ret(0, pe, casca, -(hb + 1) - pe - 1, CASCA, 0.55, 0.25); v.ret(t - casca, pe, casca, -(hb + 1) - pe - 1, CASCA, 0.55, 0.25); fiada(v, -(hb + 2), hb); v.ret(0, -1, t, 1, MASSA, 1, 0.1);
      /* canaleta: no ponto de graute o fundo é aberto para o ferro e o graute descerem */
      var ab = 2.2, bx = borda ? jj.baixa : 19;
      v.ret(casca, casca, t - 2 * casca, ls - casca, GRA, 0.55, 0.1); v.ret(t / 2 - ab, -1, 2 * ab, 1 + casca, GRA, 0.55, 0.1);
      v.ret(casca, 0, t / 2 - ab - casca, casca, TEAL, 0.55, 0.25); v.ret(t / 2 + ab, 0, t / 2 - ab - casca, casca, TEAL, 0.55, 0.25);
      v.ret(0, 0, casca, alta, TEAL, 0.55, 0.35); v.ret(t - casca, 0, casca, bx, TEAL, 0.55, 0.35);
      /* laje: entra por cima da cinta, até a aba alta da J */
      if (borda) v.ret(casca, ls, t - casca + aL, jj.esp, CONC, 0.9, 0.5); else v.ret(-esq, ls, t + aL + esq, jj.esp, CONC, 0.9, 0.5);
      v.quebra(t + aL, ls, ls + jj.esp); if (!borda) v.quebra(-esq, ls, ls + jj.esp);
      /* parede de cima */
      var yc = topo, n = Math.ceil((ept + 4) / (hb + 1)); if (topo > ls + jj.esp + 0.05) v.ret(casca, ls + jj.esp, t - casca, topo - ls - jj.esp, MASSA, 1, 0.1);
      for (i = 0; i < n; i++) { var a0 = yc + i * (hb + 1), al = Math.min(hb, topo + cima - 6 - a0 - 1); if (al > 1) fiada(v, a0, al); }
      v.ret(t - casca - 0.2, yc + 1, casca + 0.4, 10, LAR, 0.9, 0.25);
      /* ferragem da laje: desenhada sem bitola, é do projeto da laje */
      var fb = ls + 2, ft = ls + jj.esp - 2;
      if (borda) { v.fe([[4.2, fb], [t + aL - 3, fb]], AZUL, 0.45); v.fe([[4.2, casca + 3.4], [4.2, ft], [t + aL - 8, ft]], AZUL, 0.45); } else { v.fe([[-esq + 3, fb], [t + aL - 3, fb]], AZUL, 0.45); v.fe([[-esq + 6, ft], [t + aL - 8, ft]], AZUL, 0.45); }
      /* cinta e ferro do ponto */
      v.bola(cob + 0.8, casca + 2.6); v.bola(t - cob, casca + 2.6);
      v.fe([[t / 2 - 0.7, pe + 1], [t / 2 - 0.7, topo + ept]], VERM, 0.7); v.fe([[t / 2 + 0.7, topo + 1], [t / 2 + 0.7, topo + cima - 4]], VERM, 0.7);
      v.cota(0, topo, 0, topo + ept, borda ? 8 : 8, String(ept));
      if (borda) v.cota(0, 0, 0, alta, 8, br(alta)); else v.cota(-esq, ls, -esq, ls + jj.esp, 5, br(jj.esp));
      v.cota(0, pe, t, pe, -5, br(t));
      var L = [[t / 2 + 0.7, topo + cima - 9, ["FERRO DA PAREDE DE CIMA", fPt + " (VER PLANTA)"]], [t / 2 - 0.7, topo + ept - 4, ["N4: ESPERA " + fPt, "TRANSPASSE " + ept]], [t - 1, yc + 6, ["BOCA DE VISITA NA 1ª FIADA"]], [t + aL * 0.55, ft, ["FERRO DE CIMA DA LAJE", borda ? "DOBRADO DENTRO DA CINTA" : "PASSA SOBRE A PAREDE"]], [t + aL * 0.7, ls + jj.esp / 2, ["LAJE DE " + br(jj.esp)]], [t + aL * 0.4, fb, ["FERRO DE BAIXO DA LAJE", borda ? "ENTRA ATÉ A FACE DE FORA" : "PASSA SOBRE A PAREDE"]], [t - cob, casca + 2.6, ["N1: " + H.CONSTR + " CORRIDO", "EMENDA " + e8]],
        [t - 1, Math.min(bx, 19) * 0.22, borda ? ["CANALETA J " + br(t) + "×" + br(jj.alta) + "/" + br(jj.baixa)] : ["CANALETA U " + br(t) + "×19"]], [t / 2 + ab - 0.5, 0.6, ["FUNDO ABERTO NO PONTO", "DE GRAUTE"]], [t / 2 + 1.5, pe + 9, ["FURO CHEIO DE GRAUTE"]]];
      chamadas(v, x + aw - 58, y + 6, y + ah - 4, L);
      return es;
    }
    /* cinta em planta: canto em L ou encontro em T. y para baixo é negativo */
    function planta(x, y, aw, ah, tee) {
      var ab = e8 + 14, W = tee ? 2 * e8 + 14 + t : t + ab, Hh = t + ab, es = escala(W, Hh, aw - 34, ah - 22), k = 10 / es, cx = tee ? W / 2 - t / 2 : 0, v = Vis(x + (tee ? (aw - W * k) / 2 : 22), y + 18, k), i, x0 = tee ? 0 : 0;
      /* enchimento de graute das duas canaletas */
      v.pol(tee ? [[x0, 0], [W, 0], [W, -t], [cx + t, -t], [cx + t, -Hh], [cx, -Hh], [cx, -t], [x0, -t]] : [[0, 0], [W, 0], [W, -t], [t, -t], [t, -Hh], [0, -Hh]], GRA, 0.22, 0.1);
      function aba(a, b, c1, d1, f) { v.ret(a, b, c1, d1, f || TEAL, 0.55, 0.3); }
      /* aba de fora: inteira. Aba de dentro: aberta onde a outra parede chega */
      if (tee) { aba(x0, -casca, W, casca); aba(x0, -t, cx, casca); aba(cx + t, -t, W - cx - t, casca); aba(cx, -Hh, casca, Hh - t); aba(cx + t - casca, -Hh, casca, Hh - t); }
      else { aba(0, -casca, W, casca); aba(t, -t, W - t, casca); aba(0, -t, casca, t - casca, "#a9713d"); aba(0, -Hh, casca, Hh - t); aba(t - casca, -Hh, casca, Hh - t); }
      /* juntas da canaleta de 19 + 1 */
      for (i = 1; tee ? cx + t + i * 20 < W : t + i * 20 < W; i++) { var jx = (tee ? cx + t : t) + i * 20; v.lin(jx, 0, jx, -casca, "MET-FINA"); v.lin(jx, -t + casca, jx, -t, "MET-FINA"); if (tee) { v.lin(W - jx, 0, W - jx, -casca, "MET-FINA"); v.lin(W - jx, -t + casca, W - jx, -t, "MET-FINA"); } }
      for (i = 1; t + i * 20 < Hh; i++) { v.lin(cx, -t - i * 20, cx + casca, -t - i * 20, "MET-FINA"); v.lin(cx + t - casca, -t - i * 20, cx + t, -t - i * 20, "MET-FINA"); }
      var f = cob, dn = t - cob, o = Math.max(0.9, 1.3 / k), L = [];
      if (tee) {
        v.fe([[x0 + 1, -f], [W - 1, -f]]); v.fe([[x0 + 1, -dn], [W - 1, -dn]]); v.fe([[cx + f, -Hh + 1], [cx + f, -f - o]]); v.fe([[cx + dn, -Hh + 1], [cx + dn, -f - o]]);
        v.fe([[cx + f + o, -f - o - e8], [cx + f + o, -f - o], [cx + f + o - e8, -f - o]], AZUL, 0.8); v.fe([[cx + dn - o, -f - o - e8], [cx + dn - o, -f - o], [cx + dn - o + e8, -f - o]], AZUL, 0.8);
        v.cota(cx + dn - o, 0, cx + dn - o + e8, 0, 6, String(e8)); v.cota(cx + f + o - e8, 0, cx + f + o, 0, 6, String(e8)); v.bola(cx + t / 2, -t / 2, 1.1);
        L = [[cx + t + 11, -f - o, ["N3: 2Ø8, UMA PARA CADA LADO"]], [cx + t + 5, -dn, ["N1 DA PAREDE QUE PASSA", H.CONSTR]], [cx + t / 2, -t / 2, ["N4 NO FURO DO ENCONTRO"]], [cx + t - 0.6, -t - 4, ["ABA ABERTA ONDE A OUTRA", "PAREDE CHEGA"]], [cx + dn - o, -t - e8 * 0.45, ["N3: PERNA DE " + e8 + " AO LADO", "DO N1 QUE CHEGA"]], [cx + dn, -Hh + 5, ["N1 DA PAREDE QUE CHEGA", H.CONSTR]]];
        chamadas(v, v.p(cx + t + 14, 0)[0], v.p(0, -t)[1] + 5, y + ah - 4, L, true);
      } else {
        v.fe([[f, -f], [W - 1, -f]]); v.fe([[f, -dn], [W - 1, -dn]]); v.fe([[f, -f], [f, -Hh + 1]]); v.fe([[dn, -f], [dn, -Hh + 1]]);
        /* cada N2 liga a face de dentro de uma parede à face de fora da outra */
        v.fe([[f + e8, -dn + o], [f + o, -dn + o], [f + o, -dn + o - e8]], AZUL, 0.8); v.fe([[dn - o, -f - o - e8], [dn - o, -f - o], [dn - o + e8, -f - o]], AZUL, 0.8);
        v.cota(dn - o, 0, dn - o + e8, 0, 7, String(e8)); v.cota(0, -dn + o - e8, 0, -dn + o, 7, String(e8)); v.bola(t / 2, -t / 2, 1.1);
        L = [[t + 15, -f - o, ["N2: 2Ø8, UMA EM CADA SENTIDO"]], [t + 8, -dn, ["N1 DAS DUAS PAREDES", H.CONSTR]], [t / 2, -t / 2, ["N4 NO FURO DO CANTO"]], [t - 0.6, -t - 3, ["ABAS DE DENTRO ABERTAS", "PARA A BARRA PASSAR"]], [dn - o, -t - e8 * 0.4, ["N2: DA FACE DE DENTRO DE UMA", "PARA A FACE DE FORA DA OUTRA"]], [1.2, -Hh + 6, ["CANALETA (J OU U)"]]];
        chamadas(v, v.p(t + 18, 0)[0], v.p(0, -t)[1] + 5, y + ah - 4, L, true);
        var q = v.p(casca / 2, -t / 2); D.linha(q[0], q[1], q[0] - 8, q[1] - 14, "MET-FINA"); D.texto(q[0] - 9 - 8, q[1] - 15.2 - 3.6, "FORMA DE", 2.5, {}); D.texto(q[0] - 9 - 8, q[1] - 15.2, "MADEIRA", 2.5, {});
      }
      return es;
    }
    /* perspectiva: as camadas param cada uma num ponto, para ver a seguinte. x = espessura (laje à direita), y = altura, z = ao longo da parede */
    function perspectiva(x, y, aw, ah) {
      var ca = 0.62, sa = 0.36, Z = 84, aL = 34, topo = Math.max(jj.laje + jj.esp, jj.alta), cima = Math.max(ept + 6, 2 * (hb + 1) + 2), pe = -1 - 2 * (hb + 1), W = t + aL + Z * ca, Hh = topo + cima - pe + Z * sa, k = Math.min((aw - 76) / W, (ah - 10) / Hh), ox = x + 8, oy = y + 5 + (topo + cima + Z * sa) * k;
      function P(a, b, z) { return [ox + (a + z * ca) * k, oy - (b + z * sa) * k]; }
      function pol(l, f, pe2) { H.poli(D, l.map(function (q) { return P(q[0], q[1], q[2]); }), f, 1, pe2 || 0.25); }
      function lin(a, b) { var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); D.linha(p[0], p[1], q[0], q[1], "MET-FINA"); }
      function fe(a, b, cor) { var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); H.ferro(D, p[0], p[1], q[0], q[1], 0.8, cor); }
      function prisma(x0, x1, y0, y1, z0, z1, f) { pol([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], f[0]); pol([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], f[2]); pol([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], f[1]); }
      var cB = ["#d6d6d6", "#c6c6c6", "#b3b3b3"], cT = ["#a5dede", "#7fcaca", "#5bb3b3"], cG = ["#9b9b9b", "#868686", "#747474"], cC = ["#e8ebef", "#d3d8de", "#bcc3cb"], i, z;
      function parede(y0, n, z0, passo) {   /* n fiadas, cada uma recuada, com as juntas na face de dentro */
        for (var f = 0; f < n; f++) { var a0 = y0 + f * (hb + 1), zz = z0 + f * passo; prisma(0, t, a0, a0 + hb + 1, zz, Z, cB); for (z = (f % 2 ? 40 : 20); z < Z; z += 40) if (z > zz + 1) lin([t, a0 + 1, z], [t, a0 + hb + 1, z]); lin([t, a0 + 1, zz], [t, a0 + 1, Z]); lin([0, a0 + 1, zz], [t, a0 + 1, zz]); }
      }
      parede(pe + 1, 2, 0, 0);
      [t / 2].forEach(function (a) { fe([a, 0, 4], [a, 9, 4], VERM); });
      /* canaleta J vazia de z=10 a 30; graute de 30 em diante; laje de 46; parede de cima de 60 */
      var j0 = 10, g0 = 30, l0 = 46, p0 = 60;
      pol([[casca, casca, j0], [casca, jj.alta, j0], [casca, jj.alta, Z], [casca, casca, Z]], cT[2]); pol([[casca, casca, j0], [t - casca, casca, j0], [t - casca, casca, Z], [casca, casca, Z]], cT[0]);
      fe([cob + 0.8, casca + 2.6, j0 - 8], [cob + 0.8, casca + 2.6, g0], VERM); fe([t - cob, casca + 2.6, j0 - 8], [t - cob, casca + 2.6, g0], VERM);
      prisma(casca, t - casca, casca, jj.laje, g0, Z, cG);
      pol([[t - casca, jj.baixa, j0], [t, jj.baixa, j0], [t, jj.baixa, Z], [t - casca, jj.baixa, Z]], cT[0]); pol([[t, 0, j0], [t, 0, Z], [t, jj.baixa, Z], [t, jj.baixa, j0]], cT[2]); for (i = j0 + 20; i < Z; i += 20) lin([t, 0, i], [t, jj.baixa, i]);
      pol([[0, jj.alta, j0], [casca, jj.alta, j0], [casca, jj.alta, Z], [0, jj.alta, Z]], cT[0]);
      pol([[0, 0, j0], [t, 0, j0], [t, jj.baixa, j0], [t - casca, jj.baixa, j0], [t - casca, casca, j0], [casca, casca, j0], [casca, jj.alta, j0], [0, jj.alta, j0]], cT[1], 0.35);
      /* ferro da laje entrando na cinta, à vista antes do concreto */
      prisma(casca, t + aL, jj.laje, jj.laje + jj.esp, l0, Z, cC);
      if (topo > jj.laje + jj.esp + 0.05) prisma(casca, t, jj.laje + jj.esp, topo, l0, Z, cC);
      [l0 - 4, g0 + 5].forEach(function (zf) { fe([4.2, jj.laje - 7, zf], [4.2, jj.laje + jj.esp - 2, zf], AZUL); fe([4.2, jj.laje + jj.esp - 2, zf], [t + aL - 8, jj.laje + jj.esp - 2, zf], AZUL); fe([4.2, jj.laje + 2, zf], [t + aL - 4, jj.laje + 2, zf], AZUL); });
      parede(topo, 2, p0, 12); fe([t / 2, topo, l0 + 6], [t / 2, topo + ept, l0 + 6], VERM);   /* a espera está na frente da parede de cima: desenhar depois dela */
      var v = { p: function (a, b) { return P(a, b, arguments[2] || 0); } }, L = [];
      function ch(a, b, z2, ls) { var q = P(a, b, z2); L.push([q[0], q[1], ls]); }
      ch(t / 2, topo + ept - 3, l0 + 6, ["N4: ESPERA DO PONTO", "DE GRAUTE"]); ch(t, topo + 10, p0 + 16, ["PAREDE DE CIMA"]); ch(t + aL * 0.75, jj.laje + jj.esp, l0 + 14, ["LAJE"]); ch(t + aL * 0.6, jj.laje + 2, g0 + 5, ["FERRO DA LAJE", "DENTRO DA CINTA"]); ch(t - casca - 1.5, jj.laje, g0 + 3, ["GRAUTE DA CINTA"]); ch(t - cob, casca + 2.6, j0 - 6, ["N1: " + H.CONSTR + " CORRIDO"]); ch(t, 5, j0 + 9, ["CANALETA J, LADO BAIXO", "PARA A LAJE"]); ch(t, pe + 12, 12, ["PAREDE DE BAIXO"]);
      v.p = function (a, b) { return [a, b]; }; chamadas(v, x + aw - 54, y + 8, y + ah - 4, L);
    }
    /* lista dos ferros com o desenho da dobra, e a ordem do serviço */
    function lista(x, y, aw) {
      var cols = [{ t: "POS.", w: 14 }, { t: "FERRO", w: 24 }, { t: "FORMA", w: 48 }, { t: "MEDIDA", w: 46 }, { t: "ONDE", w: aw - 8 - 132 }], hl = 17, e2 = String(e8);
      var ln = [["N1", H.CONSTR, "", "CORRIDO", "TODA A CINTA"], ["N2", "2Ø8", "", e2 + " + " + e2, "2 EM CADA CANTO"], ["N3", "2Ø8", "", e2 + " + " + e2, "2 EM CADA ENCONTRO EM T"], ["N4", fPt, "", "ESPERA " + ept, pt.n + " POR PONTO DE GRAUTE"]];
      D.tabela(x + 4, y, cols, ln, { fs: 2.5, fsc: 2.5, hl: hl }); var hc = 2.5 * 1.3 + 2.4, X = x + 4 + 14 + 24, m = function (i) { return y + hc + (i + 0.5) * hl; };
      function f(a, b, c1, d1, cor) { H.ferro(D, a, b, c1, d1, 0.7, cor || VERM); }
      f(X + 5, m(0) - 1, X + 30, m(0) - 1); f(X + 18, m(0) + 1, X + 43, m(0) + 1); D.cota(X + 18, m(0) + 1, X + 30, m(0) + 1, -3.5, e2);
      [1, 2].forEach(function (i) { f(X + 12, m(i) - 5.5, X + 36, m(i) - 5.5, AZUL); f(X + 12, m(i) - 5.5, X + 12, m(i) + 6, AZUL); D.texto(X + 25, m(i) - 1.8, e2, 2.5, { al: "C" }); D.texto(X + 14, m(i) + 4.5, e2, 2.5, {}); });
      f(X + 12, m(3) + 6.5, X + 12, m(3) - 3); f(X + 13.6, m(3) + 2, X + 13.6, m(3) - 7); D.cota(X + 13.6, m(3) + 2, X + 13.6, m(3) - 3, -4, String(ept));
      return y + hc + 4 * hl;
    }

    var es1, es2, es3, es4, dobra = "Dobra do Ø8: pino de " + br(5 * FI_CINTA / 10) + " cm; ponta reta nunca menor que " + br(Math.ceil(8 * FI_CINTA / 5) * 0.5) + " cm (NBR 6118:2014, 9.4.2.3).";
    var cels = [
      ["PAREDE DE BORDA: CANALETA J, LAJE E PAREDE DE CIMA (CORTE)", function (x, y, aw, ah) { es1 = corte(x, y, aw, ah, true); return es1; }, ["Corte no ponto de graute. A aba alta da J é a forma da laje pelo lado de fora.", "A laje é concretada por cima da cinta, com o ferro dela já dentro da canaleta. Bitola, passo e comprimento do ferro da laje: projeto da laje.", "No último pavimento a espera não sobe: dobra dentro da cinta."].concat(pj.j ? [] : [pj.semJ ? "ATENÇÃO: não há canaleta J que feche a altura da laje deste projeto. Medidas de exemplo: conferir o arremate." : "SEM PAREDE DE BORDA COM LAJE NO MODELO: medidas de exemplo."])],
      ["PAREDE INTERNA: CANALETA U E LAJE DOS DOIS LADOS (CORTE)", function (x, y, aw, ah) { es2 = corte(x, y, aw, ah, false); return es2; }, ["Corte no ponto de graute. Encher a canaleta até a borda antes de apoiar a laje.", "Laje de vigota: a ponta da vigota e o ferro dela entram na cinta; capa e ferro de cima passam por cima da parede."]],
      ["JUNÇÃO EM PERSPECTIVA", function (x, y, aw, ah) { perspectiva(x, y, aw, ah); return 0; }, ["Cada camada foi recuada para mostrar a de dentro: bloco, canaleta J, N1, graute, ferro da laje, laje, espera e parede de cima."]],
      ["CANTO DA CINTA (PLANTA)", function (x, y, aw, ah) { es3 = planta(x, y, aw, ah, false); return es3; }, ["Barra da face de dentro dobra na face de fora da outra parede. Nunca dobrar pelo canto de dentro.", dobra]],
      ["ENCONTRO EM T DA CINTA (PLANTA)", function (x, y, aw, ah) { es4 = planta(x, y, aw, ah, true); return es4; }, ["As duas barras da parede que chega vão até a face oposta e dobram uma para cada lado.", "A cinta da parede que passa não é interrompida."]],
      ["LISTA DOS FERROS E ORDEM DO SERVIÇO", function (x, y, aw, ah) {
        var yy = lista(x, y + 3, aw) + 5; ["1. Assentar a última fiada em canaleta (J na borda, U por dentro) e abrir o fundo nos pontos de graute.", "2. Abrir as abas nos cantos e encontros e fechar as pontas com forma de madeira.", "3. Pôr o N1, com as emendas das duas barras desencontradas, e depois N2 e N3.", "4. Pôr o N4 no furo, com a espera para o pavimento de cima.", "5. Limpar, molhar e encher de graute os furos e a canaleta, até a altura em que a laje apoia.", "6. Montar a laje escorada, com o ferro dela dentro da canaleta, e concretar.", "7. Marcar a 1ª fiada de cima com a boca de visita em cada espera."].forEach(function (s) { yy += D.textos(x + 4, yy, [s], 2.5, { wmax: aw - 8, recuo: 3 }) + 0.8; });
        var gk = 0; c.d.pavs.forEach(function (p) { if (p.bloco && p.bloco.fgk) gk = gk ? Math.min(gk, p.bloco.fgk) : p.bloco.fgk; });
        yy += 2; ["Emenda = " + br(fator(c.d)) + " Ø" + (gk ? ", para graute de " + br(gk) + " MPa" : "") + ", arredondada para cima (Ø8: " + e8 + " cm; Ø" + br(pt.fi) + ": " + ept + " cm). Conferir no exemplar da NBR 16868-1:2020.", "Barra com outra bitola na planta: emenda na mesma proporção."].forEach(function (s) { yy += D.textos(x + 4, yy, [{ t: s, cor: VERM }], 2.5, { wmax: aw - 8 }) + 0.8; }); return 0; }, []]
    ];
    cels.forEach(function (d, i) {
      var x = ar.x + 2 + (i % nc) * (w + g), h = hs[i < nc ? 0 : 1], y = ar.y + 16 + (i < nc ? 0 : hs[0] + g), alt = 0; D.ret(x, y, w, h, "MET-FINA"); D.circ(x + 6, y + 6, 3.6, "MET-SECUNDARIO"); D.texto(x + 6, y + 6, String(i + 1), 3, { al: "C", meio: true });
      d[2].forEach(function (s) { alt += AP().quebrar(s, 2.5, w - 8).length * 2.5 * 1.45 + 0.6; });
      var es = d[1](x, y + 13, w, h - 13 - alt - 5), tit = AP().quebrar(d[0] + (es ? " - 1:" + br(es) : ""), 3, w - 16); tit.forEach(function (s, q) { D.texto(x + 12, y + 7 + q * 4.2, s, 3, { peso: 0.2 }); });
      var yy = y + h - 2.5 - alt; d[2].forEach(function (s) { yy += D.textos(x + 4, yy, [/^(ATEN|SEM PAREDE)/.test(s) ? { t: s, cor: VERM } : s], 2.5, { wmax: w - 8 }) + 0.6; });
    });
    return { escala: "INDICADA" };
  }

  var AlvDetLaje = { folha: folha, emenda: emenda, fator: fator, acoCinta: acoCinta, FI_CINTA: FI_CINTA };
  global.AlvDetLaje = AlvDetLaje;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvDetLaje;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
