/* =====================================================================
 * elefototerminal.js (EleFotoTerminal) — TERMINAL, ANILHA, ETIQUETA, ABRAÇADEIRA E BLOCO DE DISTRIBUIÇÃO COMO NA FOTO DO CATÁLOGO
 * (motor puro, Node-testável, sem three.js).
 *
 * Pedido 255 do Rogério (29/12/2026): os terminais e a identificação do fio "modelados e com parâmetro que vai estar etiquetado de acordo com o
 * circuito", como peças avulsas do acervo. O quadro montado (js/elequadrofios.js) desenha a versão dele; aqui é a peça de perto.
 *
 * Quem chama é o js/elefoto.js (EleFoto.gerar), que procura aqui o gerador que ele não tem.
 *   ele_term_tubular   terminal tubular simples (luva na cor da seção, DIN 46228-4)
 *   ele_term_duplo     terminal tubular duplo (luva oval, dois cabos)
 *   ele_term_olhal     olhal de cobre estanhado de compressão
 *   ele_term_anel      olhal pré-isolado (anel)        ele_term_forquilha   forquilha pré-isolada        ele_term_pino   pino pré-isolado
 *   ele_anilha         um pedaço de cabo com uma anilha gravada por caractere
 *   ele_etiqueta       porta-etiqueta, autolaminada, bandeira, termoencolhível impressa e abraçadeira com placa
 *   ele_abracadeira    abraçadeira de nylon fechada em volta de um feixe
 *   ele_bloco_dist     bloco de distribuição de trilho DIN
 *
 * ⚠ ORIGEM DAS MEDIDAS: quem manda a medida é a família (js/elefamilias5.js), que leva a fonte em cada tipo. O que é só desenho (espessura de
 * parede, chanfro, comprimento do barril, cabeça da abraçadeira do fabricante que não a cota) é proporção da foto e está no Cotas_a_conferir.
 *
 * SISTEMA: mm; y = 0 é onde a peça pousa; o cabo corre em X; +Z é a frente (a gravação olha para lá). Sai em metros, como as outras.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe (sem gravação)
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, chanfro e segmentos de malha; as medidas de ficha chegam por parâmetro */
  var TAU = Math.PI * 2, PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function H() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function DIN() { return dep("EleFotoDin", "./elefotodin.js"); }
  function TE() { return dep("EleTerminais", "./eleterminais.js"); }

  var COND = { fase: "isolação vermelha", neutro: "isolação azul", terra: "isolação verde", retorno: "isolação preta" };
  function corCond(c) { return COND[String(c || "").toLowerCase()] || COND.fase; }
  function SEG(nv) { return nv === 0 ? 32 : nv === 1 ? 16 : 8; }
  function exige(P, ks) { ks.forEach(function (k) { if (!(P[k] > 0)) throw new Error("cota " + k + " fora do esperado (" + P[k] + ")"); }); }

  /* ------------------------------------------------------------------ MALHAS DE BASE
   * G = dicionário de malhas; parte(G, L, chave, nome, material, flag) cria a malha na primeira vez e a lista de partes na ordem */
  function Conj() {
    var G = {}, L = [];
    return { G: G, L: L, m: function (k, nome, material, flag) { if (!G[k]) { G[k] = H().Bruta(); G[k].luz = true; L.push([k, k, nome, material, flag]); } return G[k]; } };
  }
  /* contorno (u, v), anti-horário, com furos (também anti-horários), puxado de t0 a t1; poe(u, v, t) → [x, y, z] */
  function puxar(m, fora, furos, t0, t1, poe) {
    var h = H(), Q = h.chapa, pts = [], F = [], U = [], i, j;
    function lista(c) { var a = Q.area(c) < 0 ? c.slice().reverse() : c, o = [], k; for (k = 0; k < a.length; k++) { o.push(pts.length); pts.push(a[k]); } return o; }
    F = lista(fora); (furos || []).forEach(function (f) { U.push(lista(f)); });
    var tris = Q.triangular(pts, F, U);
    h.abrir(m); var i0 = m.v.length;
    for (i = 0; i < pts.length; i++) m.v.push(poe(pts[i][0], pts[i][1], t0));
    var i1 = m.v.length; for (i = 0; i < pts.length; i++) m.v.push(poe(pts[i][0], pts[i][1], t1));
    tris.forEach(function (t) { h.tri(m, i0 + t[0], i0 + t[2], i0 + t[1]); h.tri(m, i1 + t[0], i1 + t[1], i1 + t[2]); });
    function parede(ids, inv) { for (j = 0; j < ids.length; j++) { var a = ids[j], b = ids[(j + 1) % ids.length]; if (inv) { h.tri(m, i0 + a, i1 + b, i0 + b); h.tri(m, i0 + a, i1 + a, i1 + b); } else { h.tri(m, i0 + a, i0 + b, i1 + b); h.tri(m, i0 + a, i1 + b, i1 + a); } } }
    parede(F, false); U.forEach(function (f) { parede(f, true); });
    h.fechar(m);
  }
  function XY(u, v, t) { return [u, v, t]; }      /* face de frente: puxa em z */
  function XZ(u, v, t) { return [u, t, v]; }      /* chapa deitada: puxa em y */
  function ZY(u, v, t) { return [t, v, u]; }      /* perfil de lado: puxa em x */
  function caixa(m, x0, x1, y0, y1, z0, z1) { puxar(m, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [], z0, z1, XY); }
  /* retângulo de cantos arredondados (u, v), anti-horário */
  function rred(u0, u1, v0, v1, r, n) {
    var o = [], i, c = [[u1 - r, v0 + r, -90], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180]];
    c.forEach(function (q) { for (i = 0; i <= n; i++) { var a = (q[2] + 90 * i / n) * PI / 180; o.push([q[0] + r * Math.cos(a), q[1] + r * Math.sin(a)]); } });
    return o;
  }
  function arco(cu, cv, r, g0, g1, n) { var o = [], i; for (i = 0; i <= n; i++) { var a = (g0 + (g1 - g0) * i / n) * PI / 180; o.push([cu + r * Math.cos(a), cv + r * Math.sin(a)]); } return o; }
  /* torno em volta de um eixo paralelo a X, na altura yc: perfil [[x, raio]] fechado (peça vazada) */
  function tubo(m, perfil, yc, zc, n) { H().torno(m, perfil, n, { volta: true, eixo: [1, 0, 0], c: [0, yc, zc || 0] }); }
  function cilindro(m, x0, x1, r, yc, zc, n) { H().torno(m, [[x0, r], [x1, r]], n, { eixo: [1, 0, 0], c: [0, yc, zc || 0] }); }

  /* ------------------------------------------------------------------ CABO: a capa na cor do condutor e a alma de cobre aparecendo nas pontas */
  function cabo(C, cond, dc, sec, x0, x1, yc, zc, nv, chave) {
    var mat = corCond(cond), rc = Math.min(dc * 0.36, Math.sqrt(sec / PI) * 1.15), n = SEG(nv);
    tubo(C.m("capa_" + (chave || cond), "Capa do cabo", mat), [[x0, rc], [x0 + 0.25, dc / 2], [x1 - 0.25, dc / 2], [x1, rc]], yc, zc, n);
    cilindro(C.m("alma", "Alma do cabo (cobre)", "cobre"), x0, x1, rc, yc, zc, n);
  }

  /* ------------------------------------------------------------------ TEXTO: chato na face, ou enrolado no cilindro (o caractere acompanha a anilha) */
  function cabe(s, h, larg) { var n = String(s).length; if (!n) return h; return Math.min(h, larg / (n * 4 / 6 + (n - 1) * 0.32)); }
  function face(C, k, s, x, y, h, poe, material) {
    var D = DIN(); if (!D || !String(s).length) return;
    D.texto(C.m(k, "Gravação", material || "borracha preta", "plana"), s, x, y, h, poe, { alinha: "centro", peso: 0.16 });
  }
  /* cx = centro no eixo X; R = raio; g = ângulo do meio do texto (0 = frente, 90 = topo); atras = a mesma gravação na outra face */
  function enrolado(C, k, s, cx, yc, zc, R, h, g, atras, material, peso) {
    var D = DIN(); if (!D || !String(s).length) return;
    var p = { v: [], f: [] }, m = C.m(k, "Gravação", material || "borracha preta", "plana"), hb = H();
    D.texto(p, s, 0, 0, h, function (u, v) { return [u, v, 0]; }, { alinha: "centro", peso: peso || 0.16 });
    var tris = [], passo = Math.max(0.25, R * 0.22);
    function corta(a, b, c, n) {
      var l = [Math.abs(a[1] - b[1]), Math.abs(b[1] - c[1]), Math.abs(c[1] - a[1])], mx = Math.max(l[0], l[1], l[2]);
      if (mx <= passo || n > 6) { tris.push([a, b, c]); return; }
      var q = l[0] === mx ? [a, b, c] : l[1] === mx ? [b, c, a] : [c, a, b], md = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2];
      corta(q[0], md, q[2], n + 1); corta(md, q[1], q[2], n + 1);
    }
    p.f.forEach(function (t) { corta(p.v[t[0]], p.v[t[1]], p.v[t[2]], 0); });
    (atras ? [0, 1] : [0]).forEach(function (lado) {
      tris.forEach(function (t) {
        var ids = t.map(function (q) {
          var a = lado ? PI - g * PI / 180 - q[1] / R : g * PI / 180 + q[1] / R, u = lado ? -q[0] : q[0];
          m.v.push([cx + u, yc + R * Math.sin(a), zc + R * Math.cos(a), 0]); return m.v.length - 1;
        });
        hb.tri(m, ids[0], ids[1], ids[2]);
      });
    });
  }

  /* ------------------------------------------------------------------ TERMINAL TUBULAR: tubo de cobre estanhado com a boca aberta e a luva plástica
   * P: sec (mm²), L (total), tubo (ponta metálica), d (Ø do tubo), D (Ø da luva), cab (1 = com 40 mm de cabo), dc (Ø do cabo), cond */
  var CABO_MOSTRA = 40;
  function parede(d) { return Math.max(0.15, d * 0.045); }
  function termTubular(P, nv) {
    exige(P, ["sec", "L", "tubo", "d", "D", "dc"]);
    var C = Conj(), n = SEG(nv), L = P.L, ll = L - P.tubo, x0 = -L / 2, xl = x0 + ll, R = P.D / 2, r = P.d / 2, yc = R, w = parede(P.d), boca = Math.max(0.28, P.D * 0.07);
    if (!(ll > 1 && R > r)) throw new Error("luva fora do esperado");
    var luva = C.m("luva", "Luva isolante", "@"), met = C.m("tubo", "Ponta de cobre estanhado", "cobre estanhado");
    /* a luva: boca arredondada atrás, corpo reto e o colarinho que afina até o tubo */
    tubo(luva, [[x0, R - boca * 0.5], [x0 + 0.45, R], [x0 + ll * 0.6, R], [x0 + ll * 0.66, R * 0.97], [xl, r + 0.3], [xl, r - 0.02], [x0 + ll * 0.62, Math.max(r + 0.05, R - boca * 1.6)], [x0 + 0.35, R - boca], [x0, R - boca * 0.8]], yc, 0, n);
    tubo(met, [[x0 + ll * 0.55, r - w], [x0 + ll * 0.55, r], [L / 2 - 0.35, r], [L / 2, r - w * 0.55], [L / 2 - 0.04, r - w]], yc, 0, n);
    if (P.cab > 0.5) {
      var dc = Math.min(P.dc, 2 * (R - boca) - 0.04), rc = Math.min(dc * 0.36, r - w - 0.03), mat = corCond(P.cond);
      tubo(C.m("capa", "Capa do cabo", mat), [[x0 - CABO_MOSTRA, rc], [x0 - CABO_MOSTRA + 0.25, dc / 2], [x0 + ll * 0.3, dc / 2], [x0 + ll * 0.3 + 0.2, rc]], yc, 0, n);
      cilindro(C.m("alma", "Alma do cabo (cobre)", "cobre"), x0 - CABO_MOSTRA, L / 2 - 0.45, rc, yc, 0, n);
    }
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ TERMINAL DUPLO: a luva oval leva os dois cabos lado a lado e fecha num tubo só
   * P: a (menor, em y), b (maior, em z) da luva oval */
  function anelOval(x, yc, a, b, n) { var o = [], i; for (i = 0; i < n; i++) { var t = TAU * i / n, c = Math.cos(t), s = Math.sin(t); o.push([x, yc + a / 2 * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 0.75), b / 2 * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 0.62)]); } return o; }
  function anelRedondo(x, yc, r, n) { var o = [], i; for (i = 0; i < n; i++) { var t = TAU * i / n; o.push([x, yc + r * Math.sin(t), r * Math.cos(t)]); } return o; }
  function termDuplo(P, nv) {
    exige(P, ["sec", "L", "tubo", "d", "a", "b", "dc"]);
    var C = Conj(), n = SEG(nv), L = P.L, ll = L - P.tubo, x0 = -L / 2, xl = x0 + ll, a = P.a, b = P.b, r = P.d / 2, yc = a / 2, w = parede(P.d), e = Math.max(0.3, a * 0.09);
    if (!(ll > 1 && b > a && a > P.d)) throw new Error("luva oval fora do esperado");
    var luva = C.m("luva", "Luva isolante oval", "@"), met = C.m("tubo", "Ponta de cobre estanhado", "cobre estanhado"), hb = H();
    hb.loft(luva, [anelOval(x0, yc, a - 0.35, b - 0.35, n), anelOval(x0 + 0.4, yc, a, b, n), anelOval(x0 + ll * 0.55, yc, a, b, n), anelRedondo(xl, yc, Math.min(r + 0.35, a / 2), n),
      anelRedondo(xl, yc, r - 0.02, n), anelOval(x0 + ll * 0.55, yc, a - 2 * e, b - 2 * e, n), anelOval(x0, yc, a - 2 * e * 0.8, b - 2 * e * 0.8, n)], { volta: true });
    tubo(met, [[x0 + ll * 0.6, r - w], [x0 + ll * 0.6, r], [L / 2 - 0.4, r], [L / 2, r - w * 0.55], [L / 2 - 0.04, r - w]], yc, 0, n);
    if (P.cab > 0.5) {
      var dc = Math.min(P.dc, a - 2 * e - 0.04, (b - 2 * e) / 2 - 0.02), rc = Math.min(dc * 0.36, (r - w) * 0.55), mat = corCond(P.cond);
      [-1, 1].forEach(function (s) {
        var z = s * dc / 2;
        tubo(C.m("capa", "Capas dos dois cabos", mat), [[x0 - CABO_MOSTRA, rc], [x0 - CABO_MOSTRA + 0.25, dc / 2], [x0 + ll * 0.25, dc / 2], [x0 + ll * 0.25 + 0.2, rc]], yc, z, n);
        cilindro(C.m("alma", "Alma dos cabos (cobre)", "cobre"), x0 - CABO_MOSTRA, x0 + ll * 0.6, rc, yc, z, n);
      });
    }
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ OLHAL DE COMPRESSÃO: barril com a boca aberta, pescoço achatado e a língua furada
   * P: L, W (língua), F (furo), De e Di (barril, externo e interno) */
  function termOlhal(P, nv) {
    exige(P, ["L", "W", "F", "De", "Di"]);
    if (!(P.De > P.Di && P.W > P.F)) throw new Error("barril ou língua fora do esperado");
    var C = Conj(), n = SEG(nv), L = P.L, W = P.W, R = P.De / 2, x0 = -L / 2, xn = x0 + L * 0.42, xt = xn + Math.max(1.4, L * 0.09), th = P.De - P.Di, xc = L / 2 - W / 2, hb = H();
    var m = C.m("corpo", "Terminal de cobre estanhado", "cobre estanhado");
    tubo(m, [[x0, R], [x0 + Math.max(0.6, P.De * 0.12), R * 0.92], [xn, R * 0.92], [xn, P.Di / 2], [x0 + P.De * 0.3, P.Di / 2], [x0, P.Di / 2 + (R - P.Di / 2) * 0.6]], R, 0, n);
    function chato(x, k) { var o = [], i; for (i = 0; i < n; i++) { var t = TAU * i / n, c = Math.cos(t), s = Math.sin(t), pw = 1 - 0.55 * k; o.push([x, (1 - k) * (R + R * 0.92 * s) + k * (th / 2 + th / 2 * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 0.5)), ((1 - k) * R * 0.92 + k * W * 0.42) * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), pw)]); } return o; }
    hb.loft(m, [chato(xn - 0.3, 0), chato((xn + xt) / 2, 0.6), chato(xt, 1)]);
    var x1 = Math.min(xt + W * 0.18, xc - 0.1), o = [[xt - 0.4, -W * 0.42], [x1, -W / 2]].concat(arco(xc, 0, W / 2, -90, 90, nv === 0 ? 16 : 8)).concat([[x1, W / 2], [xt - 0.4, W * 0.42]]);
    puxar(m, o, nv === 2 ? [] : [H().chapa.circulo(P.F / 2, n).map(function (q) { return [q[0] + xc, q[1]]; })], 0, th, XZ);
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ PRÉ-ISOLADOS: a mesma luva atrás; muda a ponta (anel, forquilha ou pino)
   * P: L, W (língua), dp (furo, vão ou Ø do pino), D (Ø da luva), th (espessura da língua), X (comprimento do pino) */
  function luvaPre(C, x0, ls, D, n) {
    var R = D / 2;
    tubo(C.m("luva", "Luva isolante", "@"), [[x0, R - 0.25], [x0 + 0.5, R], [x0 + ls * 0.28, R * 0.9], [x0 + ls - 1, R * 0.86], [x0 + ls, R * 0.72], [x0 + ls, R * 0.6], [x0 + 0.8, R * 0.66], [x0, R * 0.8]], R, 0, n);
  }
  function termAnel(P, nv) {
    exige(P, ["L", "W", "dp", "D", "th"]);
    var C = Conj(), n = SEG(nv), L = P.L, W = P.W, x0 = -L / 2, xc = L / 2 - W / 2, xn = xc - W * 0.55, ls = Math.min(L * 0.5, xn - x0 - 0.8), rb = P.D * 0.3, yc = P.D / 2;
    if (!(ls > 2 && W > P.dp)) throw new Error("medidas do olhal fora do esperado");
    luvaPre(C, x0, ls, P.D, n);
    var m = C.m("metal", "Terminal de cobre estanhado", "cobre estanhado");
    cilindro(m, x0 + ls * 0.5, xn + 0.6, rb, yc, 0, n);
    puxar(m, [[xn, -rb]].concat(arco(xc, 0, W / 2, -142, 142, nv === 0 ? 28 : 12)).concat([[xn, rb]]), [H().chapa.circulo(P.dp / 2, n).map(function (q) { return [q[0] + xc, q[1]]; })], yc - P.th / 2, yc + P.th / 2, XZ);
    return [C.G, C.L];
  }
  function termForquilha(P, nv) {
    exige(P, ["L", "W", "dp", "D", "th"]);
    var C = Conj(), n = SEG(nv), L = P.L, W = P.W, x0 = -L / 2, s = Math.min(P.dp, W * 0.62), pw = (W - s) / 2, xa = L / 2 - W * 1.15, xn = Math.min(xa - 0.4, x0 + L * 0.56), ls = xn - x0 - 0.6, rb = P.D * 0.3, yc = P.D / 2, na = nv === 0 ? 8 : 4;
    var xs = Math.max(xa + 0.5 + s / 2, L / 2 - W * 0.8), xp = L / 2 - pw / 2;
    if (!(ls > 2 && s > 0.5 && xp > xs)) throw new Error("medidas da forquilha fora do esperado");
    luvaPre(C, x0, ls, P.D, n);
    var m = C.m("metal", "Terminal de cobre estanhado", "cobre estanhado");
    cilindro(m, x0 + ls * 0.5, xn + 0.6, rb, yc, 0, n);
    var o = [[xn, -rb], [xa, -W / 2]].concat(arco(xp, -(s / 2 + pw / 2), pw / 2, -90, 90, na)).concat([[xs, -s / 2]]);
    var i, q = []; for (i = 1; i < na * 2; i++) { var a = (-90 - 180 * i / (na * 2)) * PI / 180; q.push([xs + s / 2 * Math.cos(a), s / 2 * Math.sin(a)]); }
    o = o.concat(q).concat([[xs, s / 2]]).concat(arco(xp, s / 2 + pw / 2, pw / 2, -90, 90, na)).concat([[xa, W / 2], [xn, rb]]);
    puxar(m, o, [], yc - P.th / 2, yc + P.th / 2, XZ);
    return [C.G, C.L];
  }
  function termPino(P, nv) {
    exige(P, ["L", "X", "dp", "D"]);
    var C = Conj(), n = SEG(nv), L = P.L, x0 = -L / 2, ls = L - P.X, r = P.dp / 2, yc = P.D / 2;
    if (!(ls > 2 && P.D > P.dp)) throw new Error("medidas do pino fora do esperado");
    luvaPre(C, x0, ls, P.D, n);
    var m = C.m("metal", "Pino de cobre estanhado", "cobre estanhado");
    cilindro(m, x0 + ls * 0.5, x0 + ls + Math.min(1.2, P.X * 0.12), P.D * 0.3, yc, 0, n);
    H().torno(m, [[x0 + ls * 0.6, r], [L / 2 - r * 0.9, r], [L / 2, r * 0.45]], n, { eixo: [1, 0, 0], c: [0, yc, 0] });
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ ANILHA: um pedaço de cabo e uma anilha por caractere, lidas da esquerda para a direita
   * P: dc (Ø do cabo), D (Ø externo da anilha), l (comprimento de cada uma), sec, circ, fase, cores ("amarela" | "código de cores"), cond */
  var SOBRA = 7, MAX_ANILHAS = 14;
  function simbolos(circ, fase, cores) {
    var s = String(circ == null ? "" : circ).toUpperCase().replace(/\s+/g, ""), f = String(fase == null ? "" : fase).toUpperCase().replace(/\s+/g, ""), T = TE();
    if (f) s += (s ? "-" : "") + f;
    var porCod = String(cores || "").toLowerCase().indexOf("cores") >= 0;
    return s.split("").map(function (ch) { var k = T.corDe(ch, porCod); return { ch: ch, material: k.material, letra: k.letra }; });
  }
  /* fora da faixa da ficha a peça não abraça o cabo (cai) ou não entra: é erro escrito, não um desenho bonito e errado */
  function faixa(d, min, max, oque) { if ((min > 0 && d < min - 0.001) || (max > 0 && d > max + 0.001)) throw new Error(oque + " de " + String(Math.round(d * 10) / 10).replace(".", ",") + " mm de diâmetro fora da faixa da ficha (" + String(min).replace(".", ",") + " a " + String(max).replace(".", ",") + " mm)"); }
  function anilha(P, nv) {
    exige(P, ["dc", "D", "l", "sec"]);
    faixa(P.dc, P.dmin, P.dmax, "cabo");
    var x = simbolos(P.circ, P.fase, P.cores), C = Conj(), n = SEG(nv);
    if (x.length > MAX_ANILHAS) throw new Error("identificação com " + x.length + " caracteres: cabem " + MAX_ANILHAS + " anilhas na peça");
    var total = Math.max(1, x.length) * P.l, Lc = total + 2 * SOBRA, yc = P.D / 2, R = P.D / 2, ri = P.dc / 2;
    cabo(C, P.cond, P.dc, P.sec, -Lc / 2, Lc / 2, yc, 0, nv, "cabo");
    x.forEach(function (s, i) {
      var xa = -total / 2 + i * P.l, xb = xa + P.l, k = s.material.replace("anilha ", "");
      tubo(C.m("anilha_" + k, "Anilhas " + k + "s", s.material), [[xa + 0.12, ri], [xa + 0.12, R - 0.28], [xa + 0.4, R], [xb - 0.4, R], [xb - 0.12, R - 0.28], [xb - 0.12, ri]], yc, 0, n);
      if (nv < 2) enrolado(C, s.letra === "borracha preta" ? "numero_p" : "numero_b", s.ch, (xa + xb) / 2, yc, 0, R + 0.06, Math.min(3.2, P.D * 0.65, (P.l - 0.7) * 1.2), 24, true, s.letra, 0.14);   /* a fita da letra faz bico na quina viva: folga para o bico não sair do anel */
    });
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ FEIXE DE CABOS (7 fios iguais fazem um feixe redondo de diâmetro d) */
  function feixe(C, d, len, yc, nv) {
    var dc = d / 3, cores = ["neutro", "fase", "neutro", "terra", "retorno", "fase", "retorno"], n = nv === 0 ? 20 : nv === 1 ? 12 : 8, sec = Math.max(0.5, dc * dc * 0.18);
    cabo(C, cores[0], dc, sec, -len / 2, len / 2, yc, 0, nv === 2 ? 2 : 1, "neutro");
    var i; for (i = 0; i < 6; i++) { var a = TAU * i / 6 + 0.26, k = cores[i + 1]; cabo(C, k, dc, sec, -len / 2, len / 2, yc + dc * Math.sin(a), dc * Math.cos(a), nv === 0 ? 1 : nv, k); }
    void n;
  }
  /* cinta fechada de largura w e espessura e em volta do feixe, com a cabeça (k1 em x, k2 ao longo da volta, k3 de altura) a `ang` graus */
  function cinta(C, d, w, e, k1, k2, k3, ang, yc, nv, ponta, material) {
    var m = C.m("cinta", "Abraçadeira de nylon", material), n = nv === 0 ? 64 : nv === 1 ? 32 : 16, ri = d / 2, hb = H();
    hb.torno(m, [[-w / 2, ri], [-w / 2, ri + e - 0.2], [-w / 2 + 0.2, ri + e], [w / 2 - 0.2, ri + e], [w / 2, ri + e - 0.2], [w / 2, ri]], n, { volta: true, eixo: [1, 0, 0], c: [0, yc, 0] });
    var t = ang * PI / 180, ra = [Math.sin(t), Math.cos(t)], ta = [Math.cos(t), -Math.sin(t)];   /* (y, z): radial e tangente */
    function gira(u, v, x) { return [x, yc + ta[0] * u + ra[0] * v, ta[1] * u + ra[1] * v]; }   /* u = ao longo da volta, v = para fora */
    var v0 = ri - 0.05, v1 = ri + k3;
    puxar(m, rred(-k2 / 2, k2 / 2, v0, v1, Math.min(0.6, k2 * 0.14), nv === 0 ? 3 : 1), [], -k1 / 2, k1 / 2, gira);
    if (nv < 2) puxar(C.m("janela", "Janela da trava", "borracha preta", "plana"), [[-w / 2, v1 - e * 1.5], [w / 2, v1 - e * 1.5], [w / 2, v1 - e * 0.4], [-w / 2, v1 - e * 0.4]].map(function (q) { return [q[1], q[0]]; }), [], k2 / 2 + 0.02, k2 / 2 + 0.04, function (u, v, t2) { return gira(t2, u, v); });
    /* a ponta que sai da cabeça: cortada rente, ou inteira com os dentes */
    var u0 = k2 / 2, u1 = u0 + Math.max(0.6, ponta), va = ri + k3 * 0.55, vb = va + e * 0.85;
    puxar(m, [[u0 - 0.2, va], [u1 - (ponta > 6 ? 3 : 0.1), va], [u1, va + e * 0.3], [u1, vb - e * 0.3], [u1 - (ponta > 6 ? 3 : 0.1), vb], [u0 - 0.2, vb]], [], -w / 2 * 0.98, w / 2 * 0.98, gira);
    if (nv === 0 && ponta > 8) { var u; for (u = u0 + 2; u < u1 - 6; u += 1.4) puxar(m, [[u, vb - 0.05], [u + 0.9, vb - 0.05], [u + 0.25, vb + e * 0.28]], [], -w * 0.32, w * 0.32, gira); }
  }

  /* P: d (Ø do feixe), w, e, k1, k2, k3, comp (comprimento da cinta), cort (1 = ponta cortada) */
  function abracadeira(P, nv) {
    exige(P, ["d", "w", "e", "k1", "k2", "k3", "comp"]);
    faixa(P.d, 1.5, P.dmax, "feixe");
    var C = Conj(), yc = P.d / 2 + P.e, sobra = P.comp - PI * (P.d + P.e) - P.k2;
    if (sobra < 0) throw new Error("o feixe de " + P.d + " mm não fecha com a cinta de " + P.comp + " mm");
    cinta(C, P.d, P.w, P.e, P.k1, P.k2, P.k3, 52, yc, nv, P.cort > 0.5 ? 0.8 : sobra, String(P.cor).toLowerCase() === "preta" ? "plástico preto" : "plástico branco");
    feixe(C, P.d, Math.max(24, P.d * 2, P.w * 5), yc, nv);
    return [C.G, C.L];
  }

  /* ------------------------------------------------------------------ ETIQUETAS. t: 0 porta-etiqueta (luva com cartão) · 1 autolaminada · 2 bandeira ·
   * 3 termoencolhível impressa · 4 abraçadeira com placa. P: d (Ø do cabo ou do feixe), sec, W, H, H2, ct, wc, txt, cor, cond */
  function etiqueta(P, nv) {
    var t = Math.round(P.t), C = Conj(), n = nv === 0 ? 40 : nv === 1 ? 24 : 12, d = P.d, txt = String(P.txt == null ? "" : P.txt).toUpperCase(), qc = String(P.cor).toLowerCase();
    var fundo = qc === "amarela" ? "anilha amarela" : qc === "preta" ? "anilha preta" : "anilha branca", tinta = qc === "preta" ? "isolação branca" : "borracha preta";
    if (!(d > 0)) throw new Error("diâmetro do cabo fora do esperado (" + d + ")");
    faixa(d, P.dmin, P.dmax, t === 4 ? "feixe" : "cabo");
    if (t === 0) {   /* a luva transparente em C abraça o cabo e leva o cartão num bolso na frente */
      exige(P, ["ct"]);
      var ro = d / 2 + 0.6, ri = d / 2 + 0.02, yc = Math.max(ro, 2.65), ct = P.ct, na = nv === 0 ? 24 : 12;
      cabo(C, P.cond, d, P.sec, -ct / 2 - 8, ct / 2 + 8, yc, 0, nv, "cabo");
      puxar(C.m("luva", "Luva transparente", "policarbonato transparente", "vidro"), arco(0, yc, ro, -142, 142, na).concat(arco(0, yc, ri, 142, -142, na)), [], -ct / 2, ct / 2, function (u, v, x) { return [x, v, u]; });
      var zc = ro + 0.15;
      puxar(C.m("cartao", "Cartão impresso", fundo), rred(-ct / 2 + 0.6, ct / 2 - 0.6, yc - 2.15, yc + 2.15, 0.4, 2), [], zc - 0.25, zc, XY);
      caixa(C.m("bolso", "Bolso do cartão", "policarbonato transparente", "vidro"), -ct / 2, ct / 2, yc - 2.6, yc + 2.6, zc + 0.12, zc + 0.45);
      [-2.6, 2.15].forEach(function (y) { caixa(C.m("aba", "Abas do bolso", "policarbonato transparente", "vidro"), -ct / 2, ct / 2, yc + y, yc + y + 0.45, ro - 0.35, zc + 0.12); });
      if (nv < 2) face(C, "texto", txt, 0, yc, cabe(txt, 2.9, ct - 2.4), function (u, v) { return [u, v, zc + 0.04]; }, tinta);
      return [C.G, C.L];
    }
    if (t === 1) {   /* área branca impressa e o resto transparente dando a volta por cima */
      exige(P, ["W", "H", "H2"]);
      var W = P.W, r1 = d / 2 + 0.16, yc1 = d / 2 + 0.36, meia = Math.min(179, P.H / 2 / r1 * 180 / PI), g0 = 12, na1 = nv === 0 ? 36 : 16;
      cabo(C, P.cond, d, P.sec, -W / 2 - 8, W / 2 + 8, yc1, 0, nv, "cabo");
      puxar(C.m("branco", "Área impressa (branca)", "anilha branca"), arco(0, yc1, r1, g0 - meia, g0 + meia, na1).concat(arco(0, yc1, d / 2 + 0.01, g0 + meia, g0 - meia, na1)), [], -W / 2, W / 2, function (u, v, x) { return [x, v, u]; });
      tubo(C.m("filme", "Cobertura transparente", "policarbonato transparente", "vidro"), [[-W / 2, r1 + 0.06], [-W / 2, r1 + 0.2], [W / 2, r1 + 0.2], [W / 2, r1 + 0.06]], yc1, 0, n);
      if (nv < 2) enrolado(C, "texto", txt, 0, yc1, 0, r1 + 0.03, cabe(txt, Math.min(5, P.H * 0.55, d * 0.85), W - 2), g0 + 8, false);
      return [C.G, C.L];
    }
    if (t === 2) {   /* a cauda dá a volta no cabo e os dois painéis dobram um sobre o outro: a bandeira */
      exige(P, ["W", "H", "wc"]);
      var Wb = P.W, hb2 = P.H, yc2 = d / 2 + 0.45;
      cabo(C, P.cond, d, P.sec, -Wb / 2 - 8, Wb / 2 + 8, yc2, 0, nv, "cabo");
      tubo(C.m("cauda", "Cauda enrolada no cabo", "anilha branca"), [[-P.wc / 2, d / 2 + 0.01], [-P.wc / 2, d / 2 + 0.4], [P.wc / 2, d / 2 + 0.4], [P.wc / 2, d / 2 + 0.01]], yc2, 0, n);
      var y0 = yc2 + d / 2;
      puxar(C.m("bandeira", "Bandeira (dois painéis colados)", "anilha branca"), rred(-Wb / 2, Wb / 2, y0 + 0.15, y0 + hb2, 1.2, nv === 0 ? 4 : 2), [], -0.18, 0.18, XY);
      caixa(C.m("colo", "Cauda enrolada no cabo", "anilha branca"), -P.wc / 2, P.wc / 2, yc2 + d / 2 - 0.1, y0 + 0.5, -0.18, 0.18);
      if (nv < 2) {
        var h2 = cabe(txt, 6, Wb - 3), ym = y0 + hb2 * 0.55;
        face(C, "texto", txt, 0, ym, h2, function (u, v) { return [u, v, 0.21]; });
        face(C, "texto", txt, 0, ym, h2, function (u, v) { return [-u, v, -0.21]; });
      }
      return [C.G, C.L];
    }
    if (t === 3) {   /* o tubo encolhido no cabo, já impresso */
      exige(P, ["ct"]);
      var c3 = P.ct, r3 = d / 2 + 0.22, yc3 = r3;
      cabo(C, P.cond, d, P.sec, -c3 / 2 - 8, c3 / 2 + 8, yc3, 0, nv, "cabo");
      tubo(C.m("luva", "Luva termoencolhível impressa", fundo), [[-c3 / 2, d / 2 + 0.02], [-c3 / 2 + 0.15, r3], [c3 / 2 - 0.15, r3], [c3 / 2, d / 2 + 0.02]], yc3, 0, n);
      if (nv < 2) enrolado(C, "texto", txt, 0, yc3, 0, r3 + 0.03, cabe(txt, Math.min(4.5, d * 0.9), c3 - 0.8), 22, false, tinta);
      return [C.G, C.L];
    }
    if (t === 4) {   /* a placa é uma peça só com a cinta: fica na frente do feixe */
      exige(P, ["W", "H", "wc"]);
      var e = 1, yc4 = d / 2 + e, len = Math.max(P.W + 16, d * 2), zf = d / 2 + e, nylon = qc === "preta" ? "plástico preto" : "plástico branco";
      cinta(C, d, P.wc, e, P.wc * 1.8, P.wc * 1.7, P.wc * 1.45, 128, yc4, nv, 0.8, nylon);
      feixe(C, d, len, yc4, nv);
      puxar(C.m("placa", "Placa de identificação", qc === "amarela" ? "anilha amarela" : nylon), rred(-P.W / 2, P.W / 2, yc4 - P.H / 2, yc4 + P.H / 2, 1, nv === 0 ? 4 : 2), [], zf - 0.35, zf + 0.9, XY);
      if (nv < 2) face(C, "texto", txt, 0, yc4, cabe(txt, P.H * 0.55, P.W - 2.5), function (u, v) { return [u, v, zf + 0.93]; }, tinta);
      return [C.G, C.L];
    }
    throw new Error("tipo de etiqueta " + P.t + " não existe");
  }

  /* ------------------------------------------------------------------ BLOCO DE DISTRIBUIÇÃO de trilho DIN
   * P: L, A, Pr (mm), polos, m (0 Metaltex · 1 Siemens), furos / furosn ("3x4.5;1x8.5": bornes por polo), marca, cod, corr */
  function lerFuros(s) { var o = []; String(s || "").split(";").forEach(function (p) { var q = p.split("x"), i; if (q.length === 2) for (i = 0; i < +q[0]; i++) o.push(+q[1]); }); return o; }
  function parafuso(C, x, y, z, r, eixo, nv) {   /* cabeça com a fenda em cruz; eixo "z" (frente) ou "y" (topo) */
    var hb = H(), m = C.m("parafusos", "Parafusos dos bornes", "latão borne"), e = eixo === "y" ? [0, 1, 0] : [0, 0, 1];
    hb.torno(m, [[-1.4, r], [-0.35, r], [0, r * 0.78]], nv === 0 ? 14 : 8, { eixo: e, c: [x, y, z] });
    if (nv === 0) [[0.72, 0.15], [0.15, 0.72]].forEach(function (k) { puxar(C.m("fendas", "Fendas dos parafusos", "borracha preta", "plana"), [[-r * k[0], -r * k[1]], [r * k[0], -r * k[1]], [r * k[0], r * k[1]], [-r * k[0], r * k[1]]], [], 0.02, 0.04, eixo === "y" ? function (u, v, t) { return [x + u, y + t, z - v]; } : function (u, v, t) { return [x + u, y + v, z + t]; }); });
  }
  function disco(C, x, y, z, r, eixo, nv) {   /* a boca do borne: um disco escuro na face */
    var m = C.m("bocas", "Entradas dos cabos", "borracha preta"), e = eixo === "y" ? [0, 1, 0] : [0, 0, 1];
    H().torno(m, [[-0.3, r], [0.04, r]], nv === 0 ? 16 : 8, { eixo: e, c: [x, y, z] });
  }
  function bloco(P, nv) {
    exige(P, ["L", "A", "Pr", "polos"]);
    var C = Conj(), L = P.L, A = P.A, Pr = P.Pr, np = Math.round(P.polos), sie = P.m > 0.5, bz = Pr * 0.44, F0 = lerFuros(P.furos), FN = lerFuros(P.furosn), i;
    if (!F0.length) throw new Error("bloco sem a lista de bornes");
    var meioY = A / 2, trilho = Math.min(35, A - 8), tz = 7.5, cap = 2.2;
    /* a base cinza com o encaixe do trilho nas costas */
    puxar(C.m("base", "Base", "plástico cinza din"), [[0, 0], [bz, 0], [bz, A], [0, A], [0, meioY + trilho / 2], [tz, meioY + trilho / 2], [tz, meioY - trilho / 2], [0, meioY - trilho / 2]], [], -L / 2, L / 2, ZY);
    var rh = A / np;
    for (i = 0; i < np; i++) {
      var neutro = sie && np > 1 && i === 0, F = neutro && FN.length ? FN : F0, y1 = A - i * rh - (i ? 0.35 : 0), y0 = A - (i + 1) * rh + (i < np - 1 ? 0.35 : 0), ym = (y0 + y1) / 2;
      var zf = (np === 4 && (i === 0 || i === 3) ? Pr * 0.86 : Pr) - 0.03;   /* a gravação fica 0,03 à frente: a soma é a profundidade da ficha */
      var capa = neutro ? "policarbonato azul translúcido" : sie ? "policarbonato transparente" : "policarbonato laranja translúcido";
      /* o barramento de latão do polo */
      var alto = (y1 - y0) * 0.62, zb = zf - 2.6, bx = L / 2 - cap - 1.2;
      puxar(C.m("barra", "Barramentos de latão", "latão borne"), [[-bx, ym - alto / 2], [bx, ym - alto / 2], [bx, ym + alto / 2], [-bx, ym + alto / 2]], [], bz - 0.2, zb, XY);
      /* os bornes em uma ou duas fileiras, conforme a largura */
      var soma = F.reduce(function (a, q) { return a + q + 1.2; }, 0), util = 2 * bx - 1, fil = soma > util ? 2 : 1, porFil = Math.ceil(F.length / fil), k;
      for (k = 0; k < fil; k++) {
        var lote = F.slice(k * porFil, (k + 1) * porFil), tot = lote.reduce(function (a, q) { return a + q + 1.2; }, 0), esc = Math.min(1, util / tot), folga = (util - tot * esc) / lote.length, x = -util / 2;
        var yk = fil === 1 ? ym : ym + (k ? -1 : 1) * alto * 0.24;
        lote.forEach(function (d) {
          var passo = (d + 1.2) * esc + folga, cx = x + passo / 2, r = Math.min(d * 0.62, passo * 0.46, alto / fil * 0.42); x += passo;
          if (sie) { disco(C, cx, yk, zb, Math.min(d / 2, r), "z", nv); if (nv === 0) H().torno(C.m("aro_" + (neutro ? "n" : "f"), "Aros das entradas", capa, "vidro"), [[-0.3, r * 0.92], [0.02, r * 0.92], [0.02, r * 1.2], [-0.3, r * 1.2]], 16, { volta: true, eixo: [0, 0, 1], c: [cx, yk, zf] }); parafuso(C, cx, ym + alto / 2 + 1.3, (bz + zb) / 2, Math.min(r, (zb - bz) * 0.4), "y", nv === 0 ? 0 : 1); }
          else { parafuso(C, cx, yk, zb + 1.35, r, "z", nv); if (k === 0) disco(C, cx, ym + alto / 2, (bz + zb) / 2, Math.min(d / 2, (zb - bz) * 0.45), "y", nv); }
        });
      }
      /* a tampa do polo: translúcida, abraçando o barramento */
      caixa(C.m("capa_" + (neutro ? "n" : "f"), neutro ? "Tampa do neutro" : "Tampas", capa, "vidro"), -L / 2 + cap, L / 2 - cap, y0 + 0.2, y1 - 0.2, zf - 0.7, zf);
      caixa(C.m("aba_" + (neutro ? "n" : "f"), "Abas das tampas", capa, "vidro"), -L / 2 + cap, L / 2 - cap, y1 - 0.9, y1 - 0.2, bz, zf - 0.7);
      [-1, 1].forEach(function (s) { var a = s < 0 ? -L / 2 : L / 2 - cap; puxar(C.m("topos", "Laterais das tampas", "plástico branco din"), [[bz, y0 + 0.1], [zf - 1.6, y0 + 0.1], [zf, y0 + 1.7], [zf, y1 - 1.7], [zf - 1.6, y1 - 0.1], [bz, y1 - 0.1]], [], a, a + cap, ZY); });
      if (nv === 0 && i === (np === 1 ? 0 : np === 2 ? 0 : sie ? 0 : 1)) {
        var zt = zf + 0.03, tinta = sie ? "borracha preta" : "isolação branca", hm = Math.min(4.2, rh * 0.22);
        face(C, "gravacao", P.marca, -L * 0.18, ym + hm * 0.75, cabe(P.marca, hm, L * 0.44), function (u, v) { return [u, v, zt]; }, tinta);
        face(C, "gravacao", P.cod, -L * 0.18, ym - hm * 0.75, cabe(P.cod, hm * 0.9, L * 0.44), function (u, v) { return [u, v, zt]; }, tinta);
        face(C, "gravacao", P.corr, L * 0.24, ym, cabe(P.corr, hm * 0.8, L * 0.4), function (u, v) { return [u, v, zt]; }, tinta);
      }
    }
    return [C.G, C.L];
  }

  var GERADORES = { ele_term_tubular: termTubular, ele_term_duplo: termDuplo, ele_term_olhal: termOlhal, ele_term_anel: termAnel, ele_term_forquilha: termForquilha, ele_term_pino: termPino,
    ele_anilha: anilha, ele_etiqueta: etiqueta, ele_abracadeira: abracadeira, ele_bloco_dist: bloco };
  /* teto de triângulos do maior tipo de cada um, de perto */
  var ORCAMENTO = { ele_term_tubular: 2500, ele_term_duplo: 3200, ele_term_olhal: 2500, ele_term_anel: 2500, ele_term_forquilha: 2500, ele_term_pino: 1800,
    ele_anilha: 22000, ele_etiqueta: 16000, ele_abracadeira: 9000, ele_bloco_dist: 16000 };
  /* os parâmetros que são TEXTO (o resto é número, e o js/elefoto.js recusa o contrário) */
  var TEXTOS = { ele_term_tubular: { cond: 1 }, ele_term_duplo: { cond: 1 }, ele_anilha: { circ: 1, fase: 1, cores: 1, cond: 1 }, ele_etiqueta: { txt: 1, cor: 1, cond: 1 }, ele_abracadeira: { cor: 1 }, ele_bloco_dist: { furos: 1, furosn: 1, marca: 1, cod: 1, corr: 1 } };
  var EleFotoTerminal = { VERSAO: 1, GERADORES: GERADORES, ORCAMENTO: ORCAMENTO, TEXTOS: TEXTOS, simbolos: simbolos, lerFuros: lerFuros, CONDUTOR: COND, CABO_MOSTRA: CABO_MOSTRA, SOBRA: SOBRA };
  /* hid:geometria-fim */
  global.EleFotoTerminal = EleFotoTerminal;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoTerminal;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
