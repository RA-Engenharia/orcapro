/* =====================================================================
 * estacagaiola.js — A GAIOLA DE FERRO DA ESTACA MOLDADA NO LOCAL (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026): "tem que sair a armação feita das estacas conforme são as armações. Geralmente estacas, elas são ou
 * hexagonal ou circular (...) o usuário ele pode escolher qual é o estilo que ele quer. Ela pode ser aquela helicoidal, que vai descendo,
 * um fio único de estribo descendo até lá embaixo."
 *
 *   espiral   fio único: C por volta = raiz((π·Dm)² + s²), mais volta e meia fechada em cada ponta
 *   aneis     estribos circulares soltos, com ganchos de 135°
 *   hexagonal estribo de seis lados, uma barra em cada canto (sempre 6 barras)
 *   soltas    só as barras, uma a uma. A NBR 6122:2022 permite na estaca que só leva arranque; armada inteira ela precisa de estribo.
 *
 * NBR 6122:2022, anexo G (Strauss): "os estribos podem ser individuais ou em espiral com passo entre 15 cm e 30 cm". Na estaca armada
 * inteira por causa da tensão manda também a NBR 6118, 18.4.3: passo até 20 cm, o lado menor e 12 bitolas.
 * Quem usa: js/alvfundacao.js (cálculo e quilos), js/alvfundacaodet.js (lista e 3D), js/alvarmacao.js (folha).
 * Teste: node tools/test-estacagaiola.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var TIPOS = [["espiral", "Em espiral (fio único)"], ["aneis", "Estribos circulares"], ["hexagonal", "Hexagonal (6 barras)"], ["soltas", "Barras soltas, sem estribo"]];
  var NOMES = { espiral: "espiral", aneis: "estribo circular", hexagonal: "estribo hexagonal" };
  /* ângulo da 1ª barra: o mesmo na folha e no 3D. Com 4 barras, em diagonal; com mais, uma no topo, e o hexágono sai em pé */
  function ini(n) { return n === 4 ? Math.PI / 4 : Math.PI / 2; }

  function tipo(t) { return TIPOS.some(function (q) { return q[0] === t; }) ? t : "espiral"; }
  /* raio do centro das barras (cm). D = diâmetro da estaca (cm); fe e f em mm. No hexágono a barra encosta nos dois lados do canto. */
  function raioBarra(g, D, cob, fe, f) { var r = D / 2 - cob; if (g === "soltas") return r - f / 20; return g === "hexagonal" ? r - (fe / 10 + f / 20) / Math.cos(Math.PI / 6) : r - fe / 10 - f / 20; }
  /* o estribo de uma estaca. H = altura da gaiola (cm), gancho = ponta do gancho de 135° (cm) → { tipo, qtd, C (cm), voltas, diam (de fora a fora), s } */
  function medida(g, D, cob, fe, s, H, gancho) {
    if (g === "soltas" || !(H > 0) || !(s > 0)) return null; var de = D - 2 * cob, dm = de - fe / 10, o = { tipo: g, diam: de, s: s, phi: fe };
    if (g === "espiral") { o.qtd = 1; o.voltas = H / s; o.C = o.voltas * Math.sqrt(Math.pow(Math.PI * dm, 2) + s * s) + 3 * Math.PI * dm; }
    else { o.qtd = Math.floor(H / s + 1e-6) + 1; o.C = (g === "hexagonal" ? 3 * de : Math.PI * de) + 2 * gancho; if (g === "hexagonal") o.lado = de / 2; }
    return o;
  }
  /* o estribo no 3D (js/bimarmadura.js): mm, eixo da estaca em (x0, 0), topo da gaiola em y0, descendo H.
     ⚠ A espiral vai como UMA volta repetida a cada passo. Ponto a ponto, uma estaca de 12 m passava do teto de texto da peça. */
  function itens(BA, m, x0, y0, H) {
    if (!BA || !m) return []; var f = m.phi, r = (m.diam * 10 - f) / 2, p = [], i, a, N = 24, l = [];
    if (m.tipo === "hexagonal") { r = m.diam * 5 - f / 2 / Math.cos(Math.PI / 6); for (i = 0; i <= 6; i++) { a = ini(6) + i * Math.PI / 3; p.push([x0 + Math.cos(a) * r, y0, Math.sin(a) * r]); } return [BA.item(f, "E", p, [[m.qtd, 0, -m.s * 10, 0]])]; }
    function volta(y, s) { var q = []; for (var j = 0; j <= N; j++) { var b = Math.PI / 4 + j * 2 * Math.PI / N; q.push([x0 + Math.cos(b) * r, y - s * j / N, Math.sin(b) * r]); } return q; }
    if (m.tipo === "aneis") return [BA.item(f, "E", volta(y0, 0), [[m.qtd, 0, -m.s * 10, 0]])];
    var n = Math.max(1, Math.floor(m.voltas + 1e-6)), resto = m.voltas - n; l.push(BA.item(f, "E", volta(y0, m.s * 10), [[n, 0, -m.s * 10, 0]])); l.push(BA.item(f, "E", volta(y0, 0), [])); l.push(BA.item(f, "E", volta(y0 - H * 10, 0), []));
    if (resto > 0.02) { p = volta(y0 - n * m.s * 10, m.s * 10); l.push(BA.item(f, "E", p.slice(0, Math.max(2, Math.ceil(N * resto) + 1)), [])); } return l;
  }

  /* ---------------------------------------------------------------- A FOLHA: a estaca em pé, o corte e as barras abertas.
     p = { nome, dE, cob, sobe, desce, n, phi, raio, gaiola, medida, posicoes, qtd, nomes } em cm */
  function desenha(D, p, x0, y0, U) {
    var T = D.E.T, g = U.fmtG, k = 0.5, kc = p.dE > 70 ? 0.5 : 1, m = p.medida, i, x = x0 + 14, y = y0 + 5, LIM = 210, tot = p.sobe + p.desce, corta = tot > LIM + 30, alto = corta ? LIM - 50 : tot, baixo = corta ? 50 : 0, vao = corta ? 7 : 0;
    var ls = [], at = ""; ("ESTACA " + (p.nomes.length > 1 ? "DOS BLOCOS " : "DO BLOCO ") + p.nomes.join(", ")).split(" ").forEach(function (t) { if ((at + " " + t).length > 40) { ls.push(at); at = t; } else at = at ? at + " " + t : t; }); ls.push(at);
    ls.forEach(function (t, q) { D.texto(x0, y + q * 5.4, t, 4, { peso: 0.18, attr: q ? "" : ' data-estaca-nome="' + p.nome + '"' }); }); y += ls.length * 5.4 - 1;
    D.texto(x0, y, "(" + p.qtd + "x) Ø " + Math.round(p.dE) + " cm · ESC 1:20", T.barra); y += 9;
    var W = p.dE * k, r = p.raio * k, cx = x + W / 2, yT = y, yA = y + p.sobe * k, yQ = y + alto * k, yR = yQ + vao, yF = yR + baixo * k, fundo = yF + 5, re = m ? m.diam / 2 * k : 0;
    function Y(c) { return c <= alto ? y + c * k : yR + (c - (tot - baixo)) * k; }   /* c = cm abaixo da ponta de cima do ferro */
    D.abreBloco(p.nome + "-ELEVACAO", 20, x - 12, y - 3, W + 30, fundo - y + 6);
    D.linha(x - 7, yA, x + W + 7, yA, "EST-OCULTA"); [x, x + W].forEach(function (q) { D.linha(q, yA, q, yQ, "EST-ARM-CONTORNO"); D.linha(q, yR, q, fundo, "EST-ARM-CONTORNO"); }); D.linha(x, fundo, x + W, fundo, "EST-ARM-CONTORNO");
    if (corta) [yQ, yR].forEach(function (q) { D.poli([[x - 3, q], [cx - 1.5, q], [cx - 0.7, q - 1.6], [cx + 0.7, q + 1.6], [cx + 1.5, q], [x + W + 3, q]], "EST-COTA", false); });
    var xs = {}; for (i = 0; i < p.n; i++) xs[(Math.cos(ini(p.n) + 2 * Math.PI * i / p.n) * r).toFixed(1)] = 1;
    D.bit(p.phi); Object.keys(xs).forEach(function (q) { q = cx + Number(q); D.linha(q, yT, q, yQ, "EST-ARM-LONG"); if (corta) D.linha(q, yR, q, yF, "EST-ARM-LONG"); });
    function dentro(a, b) { return a >= p.sobe - 0.01 && (b <= alto || a >= tot - baixo) && b <= tot + 0.01; }
    if (m) { D.bit(m.phi);
      if (m.tipo === "espiral") { D.linha(cx - re, Y(p.sobe) + 0.4, cx + re, Y(p.sobe) + 0.4, "EST-ARM-ESTRIBO"); D.linha(cx - re, yF, cx + re, yF, "EST-ARM-ESTRIBO"); for (i = 0; i * m.s / 2 < p.desce; i++) { var a = p.sobe + i * m.s / 2, b = Math.min(tot, a + m.s / 2); if (dentro(a, b)) D.linha(cx + (i % 2 ? re : -re), Y(a) + 0.4, cx + (i % 2 ? -re : re), Y(b), i % 2 ? "EST-ARM-LONG-ELEV" : "EST-ARM-ESTRIBO"); } }
      else for (i = 0; i < m.qtd; i++) { var c = p.sobe + i * m.s; if (dentro(c, c)) D.linha(cx - re, Y(c) + 0.4, cx + re, Y(c) + 0.4, "EST-ARM-ESTRIBO"); }
    }
    D.bit(); D.cota(x, yT, x, yA, -6, g(Math.round(p.sobe))); D.cota(x, yA, x, yF, -6, g(Math.round(p.desce))); D.fechaBloco();
    D.texto(x + W + 8, yA + 0.8, "topo da estaca", T.estriboTrecho, { cam: "EST-COTA" }); D.texto(cx, fundo + 5, "ELEVAÇÃO", T.barra, { al: "C", cam: "EST-TITULO" });
    /* corte */
    var R = p.dE / 2 * kc, xc = x + W + 34 + R, yc = y + R + 2, q; xc = Math.max(xc, x + W + 34 + 12); D.abreBloco(p.nome + "-CORTE", kc === 1 ? 10 : 20, xc - R - 3, yc - R - 3, 2 * R + 6, 2 * R + 6); D.circ(xc, yc, R, "EST-ARM-CONTORNO");
    function hexa(ox, oy, rr, cam) { var l = []; for (var j = 0; j < 6; j++) l.push([ox + Math.cos(ini(6) + j * Math.PI / 3) * rr, oy + Math.sin(ini(6) + j * Math.PI / 3) * rr]); D.poli(l, cam, true); }
    if (m) { D.bit(m.phi); if (m.tipo === "hexagonal") hexa(xc, yc, m.diam / 2 * kc, "EST-ARM-ESTRIBO"); else D.circ(xc, yc, m.diam / 2 * kc, "EST-ARM-ESTRIBO"); }
    D.bit(p.phi); for (i = 0; i < p.n; i++) { q = ini(p.n) + 2 * Math.PI * i / p.n; D.ponto(xc + Math.cos(q) * p.raio * kc, yc + Math.sin(q) * p.raio * kc, 0.7); }
    D.bit(); D.fechaBloco(); D.texto(xc, yc + R + 5, "CORTE", T.barra, { al: "C", cam: "EST-TITULO" }); D.texto(xc, yc + R + 8.5, "ESC 1:" + (kc === 1 ? 10 : 20) + ", cobrimento " + g(p.cob), T.estriboTrecho, { al: "C", cam: "EST-COTA" });
    /* barras abertas */
    var xb = x + W + 26, yb = yc + R + 18, wb = 0, kk = 0.3;
    p.posicoes.forEach(function (o) {
      var rot = Math.round(o.qtd) + " Ø " + g(o.phi) + " " + o.id + (o.s ? " C/" + g(o.s) : "") + " C=" + Math.round(o.comprimentoCm), w; D.texto(xb, yb, o.nome, T.estriboTrecho);
      D.texto(xb, yb + 3.8, rot, T.barra, { attr: ' data-pos="' + o.id + '" data-elem="' + U.esc(o.elemento) + '" data-qtd="' + o.qtd + '" data-phi="' + g(o.phi) + '" data-c="' + Math.round(o.comprimentoCm) + '"' }); yb += 7; D.bit(o.phi);
      if (o.tipo === "estaca") { w = Math.min(o.reto * kk, 48); D.linha(xb, yb, xb + w, yb, "EST-ARM-LONG"); D.texto(xb + w / 2, yb + 3, g(Math.round(o.reto)), T.estriboTrecho, { al: "C", cam: "EST-COTA" }); yb += 9; }
      else if (m.tipo === "espiral") {
        w = m.diam * kk; var nv = 4, ps = 3.2, j; D.linha(xb, yb, xb + w, yb, "EST-ARM-ESTRIBO"); for (j = 0; j < nv; j++) { D.linha(xb, yb + j * ps, xb + w, yb + (j + 0.5) * ps, "EST-ARM-ESTRIBO"); D.linha(xb + w, yb + (j + 0.5) * ps, xb, yb + (j + 1) * ps, "EST-ARM-LONG-ELEV"); } D.linha(xb, yb + nv * ps, xb + w, yb + nv * ps, "EST-ARM-ESTRIBO");
        ["Ø " + g(Math.round(m.diam)) + " por fora", "passo de " + g(m.s), (Math.round(m.voltas * 10) / 10 + " voltas").replace(".", ","), "e 1,5 volta fechada em cada ponta"].forEach(function (t, u) { D.texto(xb + w + 2, yb + 1.6 + u * 3.4, t, T.estriboTrecho, { cam: "EST-COTA" }); }); w += 2 + U.larguraRotulo(D.E, "e 1,5 volta fechada em cada ponta", T.estriboTrecho); yb += nv * ps + 7;
      } else { w = m.diam * kk; if (m.tipo === "hexagonal") hexa(xb + w / 2, yb + w / 2, w / 2, "EST-ARM-ESTRIBO"); else D.circ(xb + w / 2, yb + w / 2, w / 2, "EST-ARM-ESTRIBO"); D.texto(xb + w + 2, yb + w / 2 + 0.8, m.tipo === "hexagonal" ? "6 lados de " + g(Math.round(m.lado * 10) / 10) : "Ø " + g(Math.round(m.diam)) + " por fora", T.estriboTrecho, { cam: "EST-COTA" }); w += 24; yb += m.diam * kk + 7; }
      D.bit(); wb = Math.max(wb, w, U.larguraRotulo(D.E, rot, T.barra), U.larguraRotulo(D.E, o.nome, T.estriboTrecho));
    });
    var wt = Math.max.apply(null, ls.map(function (t) { return U.larguraRotulo(D.E, t, 4); })); return { w: Math.max(xb + wb + 4 - x0, xc + R + 6 - x0, wt + 4), h: Math.max(fundo + 8, yb) - y0 };
  }

  var X = { TIPOS: TIPOS, NOMES: NOMES, ini: ini, tipo: tipo, raioBarra: raioBarra, medida: medida, itens: itens, desenha: desenha };
  global.EstacaGaiola = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
