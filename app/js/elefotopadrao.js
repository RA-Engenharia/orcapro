/* =====================================================================
 * elefotopadrao.js (EleFotoPadrao) — O PADRÃO DE ENTRADA DE ENERGIA, PEÇA POR PEÇA (motor puro, Node-testável, sem three.js; 28/12/2026).
 *
 * Quem chama é o js/elefoto.js (EleFoto.gerar). O gerador é um só, `ele_padrao_entrada`, com quatro montagens:
 *   POSTE (de aço ou de concreto, a caixa presa nele) · MURETA (a caixa embutida; com poste no ramal aéreo, sem poste no subterrâneo) ·
 *   PAREDE (fachada na divisa: roldana chumbada e curva) · PONTALETE (tubo de aço chumbado no alto da parede).
 * Cada uma leva a caixa de medição com medidor e disjuntor, os condutores, a saída para o quadro (com a caixa de passagem) e o aterramento
 * (a mesma haste e as mesmas caixas do js/elefotochao.js).
 *
 * ⚠ ORIGEM DAS MEDIDAS — norma de distribuição da concessionária de Minas Gerais, ND-5.1 (edição de março de 2026, pública):
 *   poste de aço, concreto e engastamento   desenhos 66 e 67 (comprimento, engaste, seção, massa)          base concretada   desenho 58
 *   caixa de aço CM-1 e CM-2                desenho 37                                                      altura da caixa   desenhos 5 e 13 (1,50 m ± 0,10)
 *   pontalete (6) e parede (7)              desenhos 6 e 7                                                  caixa do passeio  desenhos 50 e 52 (tipo ZA, 28 × 28 × 40)
 *   haste a no máximo 40 cm do padrão       item 7.4.5.5
 *   caixa de policarbonato CM-20 e CM-21    desenho 39 e a especificação 02.111-PE/EA-24c, desenhos 1 e 2 (visor 100 × 120, janela do disjuntor 81 × 45, furos Ø 49 a 160 mm)
 *   roldana 78 × 78, armação 125 × 100 × 50 desenhos 61 e 59        cabeçote   desenho 65        amarração: 3 de 8 voltas, arame 12 BWG (2,76 mm)   lista do desenho 5
 * PROPORÇÃO DO DESENHO (sem cota escrita): posição do visor, da janela e do lacre na caixa de aço, tamanho do medidor, folga da mureta, laço dos condutores,
 *   relevo e aro da tampa de ferro do passeio.
 * O medidor é da concessionária: está aqui para a caixa não sair vazia, e não entra no preço.
 *
 * SISTEMA: mm; y = 0 no piso; a rua (leitura) fica em +Z e o terreno em −Z. Origem: o eixo do poste; sem poste, o meio da caixa de medição, com z = 0 no
 * eixo da mureta ou na FACE da parede.      o.nivel: 0 = perto · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: cotas dos desenhos citados, proporção de forma e segmentos de malha */
  var TAU = Math.PI * 2, PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  function E() { return dep("EleFoto", "./elefoto.js"); }
  function CH() { return dep("EleFotoChao", "./elefotochao.js"); }
  function EG() { return dep("EleGeo", "./elegeo.js"); }
  function R() { return F().chapa; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function som(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  function pe(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vx(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nr(a) { var l = Math.sqrt(pe(a, a)); return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 0]; }

  /* junta `src` em `dst` passando cada vértice por fn */
  function juntar(dst, src, fn) { var i0 = dst.v.length; src.v.forEach(function (v) { var p = fn ? fn(v) : v; dst.v.push([p[0], p[1], p[2], v[3] || 0]); }); src.f.forEach(function (f) { dst.f.push([f[0] + i0, f[1] + i0, f[2] + i0]); }); dst.luz = true; }
  function caixa(m, x0, x1, y0, y1, z0, z1) { F().loft(m, [[[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]]); }
  /* linha quebrada com os cantos em arco de raio r (k trechos por canto) */
  function dobrado(P, r, k) {
    var o = [P[0]], i, j;
    for (i = 1; i < P.length - 1; i++) {
      var a = nr(sub(P[i - 1], P[i])), b = nr(sub(P[i + 1], P[i])), c = Math.max(-1, Math.min(1, pe(a, b))), an = Math.acos(c); if (an > PI - 0.02) { o.push(P[i]); continue; }
      var la = Math.sqrt(pe(sub(P[i - 1], P[i]), sub(P[i - 1], P[i]))), lb = Math.sqrt(pe(sub(P[i + 1], P[i]), sub(P[i + 1], P[i]))), t = Math.min(r / Math.tan(an / 2), la * 0.49, lb * 0.49), rr = t * Math.tan(an / 2), bi = nr([a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
      var ce = som(P[i], bi, rr / Math.sin(an / 2)), u = nr(sub(som(P[i], a, t), ce)), v0 = sub(som(P[i], b, t), ce), w = nr(som(v0, u, -pe(v0, u))), gi = PI - an;
      for (j = 0; j <= k; j++) { var g = gi * j / k; o.push([ce[0] + rr * (u[0] * Math.cos(g) + w[0] * Math.sin(g)), ce[1] + rr * (u[1] * Math.cos(g) + w[1] * Math.sin(g)), ce[2] + rr * (u[2] * Math.cos(g) + w[2] * Math.sin(g))]); }
    }
    o.push(P[P.length - 1]); return o;
  }
  /* tubo ao longo dos pontos, sem torcer a seção de um anel para o outro; ri > 0 = oco */
  function tubo(m, P, r, n, ri) {
    var T = P.map(function (p, i) { return nr(sub(P[Math.min(P.length - 1, i + 1)], P[Math.max(0, i - 1)])); }), u = Math.abs(T[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], U = [], i;
    for (i = 0; i < P.length; i++) { u = nr(som(u, T[i], -pe(u, T[i]))); U.push(u); }
    function an(i, q) { var w = vx(T[i], U[i]), o = [], j, a; for (j = 0; j < n; j++) { a = TAU * j / n; o.push([P[i][0] + q * (U[i][0] * Math.cos(a) + w[0] * Math.sin(a)), P[i][1] + q * (U[i][1] * Math.cos(a) + w[1] * Math.sin(a)), P[i][2] + q * (U[i][2] * Math.cos(a) + w[2] * Math.sin(a))]); } return o; }
    var L = P.map(function (p, i) { return an(i, r); }); if (ri > 0) for (i = P.length - 1; i >= 0; i--) L.push(an(i, ri));
    F().loft(m, L, ri > 0 ? { volta: true } : null);
  }
  /* retângulo de canto redondo no plano da frente da caixa, no nível z (origem no meio da largura e no topo) */
  function quadro(w, h, r, k, z, cx, cy) { return E().poli(E().ret(w, h), 0, Math.max(0.3, r), k).map(function (p) { return [p[0] + (cx || 0), p[1] + (cy || 0), z]; }); }

  /* ------------------------------------------------------------------ CAIXA DE MEDIÇÃO. Medidas locais: x a partir do meio, y do topo para baixo (negativo), z do fundo para a frente */
  function modeloCaixa(P) {
    var A = P.xl * 1000, B = P.xp * 1000, C = P.xh * 1000, aco = P.xm < 0.5;
    if (!(A > 150 && B > 90 && C > 200)) throw new Error("medida da caixa de medição fora do esperado");
    /* visor, janela do disjuntor e lacre: do desenho cotado na de policarbonato (tampa de 494 na de 520); na de aço, lidos no desenho 37 na escala dele */
    return aco ? { aco: true, A: A, B: B, C: C, frente: B, furo: [A / 2 - (A > 300 ? 50 : 40), A > 300 ? 55 : 60], visor: [-0.184 * A, -0.317 * C, 0.267 * A, 0.18 * C], janela: [0.35 * A, -0.535 * C, 0.155 * A, 0.2 * C], lacre: [0.007 * A, -0.822 * C] }
      : { aco: false, A: A, B: B, C: C, frente: B - 13, furo: [80, 80], visor: [0, -142, 100, 120], janela: [77, -417 + (520 - C), 81, 45], lacre: [1.5, -493 + (520 - C)] };
  }
  function caixaMedicao(G, q, P, nivel) {
    var H = F(), k = nivel === 0 ? 3 : 1, A = q.A, C = q.C, zf = q.frente, yc = -C / 2, m, i, nf = Math.max(1, Math.min(3, Math.round(P.nf)));
    function r4(w, h, r, z) { return quadro(w, h, r, k, z, 0, yc); }
    m = H.Bruta(); m.luz = true;
    /* corpo aberto na frente, com o lábio onde a tampa encaixa */
    H.loft(m, nivel === 2 ? [r4(A, C, 4, 0), r4(A, C, 4, zf)] : [r4(A, C, 6, 0), r4(A, C, 6, zf), r4(A - 14, C - 14, 4, zf), r4(A - 14, C - 14, 4, zf - 12), r4(A - 6, C - 6, 4, zf - 12), r4(A - 6, C - 6, 4, 3)]);
    juntar(q.aco ? G.aco : G.corpo, m);
    if (nivel === 2) return;
    /* tampa: na de policarbonato é transparente e deixa ver o medidor; na de aço é chapa, com o visor e a janela abertos */
    var v = q.visor, j = q.janela, z0 = zf - 6, z1 = q.aco ? zf + 3 : q.B;
    if (!q.aco) {
      m = H.Bruta(); m.luz = true; H.loft(m, [r4(A - 24, C - 34, 10, z1), r4(A - 16, C - 26, 12, z1 - 5), r4(A - 16, C - 26, 12, z0), r4(A - 21, C - 31, 10, z0), r4(A - 27, C - 37, 9, z1 - 2.6)]); juntar(G.transp, m);
      H.loft(G.vidro, [quadro(v[2], v[3], 2, 1, z1 - 1, v[0], v[1]), quadro(v[2], v[3], 2, 1, z1 + 1.4, v[0], v[1])]);
    } else {   /* montada deitada (planta x, profundidade) e virada para a frente */
      m = H.Bruta(); var W = R().Obra(m); H.abrir(m);
      var pl = function (w, h, r, cx, cy) { return E().poli(E().ret(w, h), 0, r, k).map(function (p) { return [p[0] + cx, p[1] - cy]; }); };
      var a = W.anel(pl(A - 4, C - 4, 6, 0, yc), z1 - 1.2), a1 = W.anel(pl(A - 6, C - 6, 5, 0, yc), z1), b = W.anel(pl(A - 4, C - 4, 6, 0, yc), zf + 0.4); W.faixa(a1, a); W.faixa(a, b);
      /* ⚠ o vão aberto na chapa fica ESCONDIDO sob a moldura (3 e 6 mm maior que o visor e a janela): no tamanho exato, a sombra da moldura caía nos cantos do vão e se
         espalhava em triângulos escuros pela porta inteira */
      var fu = [[v[2] + 3, v[3] + 3, 3, v[0], v[1]], [j[2] + 6, j[3] + 6, 3, j[0], j[1]]].map(function (f) { var t = W.anel(pl.apply(null, f), z1), u = W.anel(pl.apply(null, f), zf + 0.4), s = W.anel(pl(f[0] + 13, f[1] + 13, 6, f[3], f[4]), z1); W.faixa(t, u, true); W.faixa(s, t, true); return [s, u]; });   /* s: o anel que segura a sombra perto do vão */
      W.regiao(a1, [fu[0][0], fu[1][0]], true); W.regiao(b, [fu[0][1], fu[1][1]], false); H.fechar(m);
      juntar(G.aco, m, function (p) { return [p[0], -p[2], p[1]]; });
      H.loft(G.vidro, [quadro(v[2] + 8, v[3] + 8, 2, 1, zf - 1.5, v[0], v[1]), quadro(v[2] + 8, v[3] + 8, 2, 1, zf + 0.2, v[0], v[1])]);
    }
    /* moldura do visor, da janela do disjuntor e o lacre oval */
    function moldura(M, w, h, cx, cy, za, zb, l) { H.loft(M, [quadro(w + 2 * l, h + 2 * l, 4, k, za, cx, cy), quadro(w + 2 * l, h + 2 * l, 4, k, zb, cx, cy), quadro(w, h, 2, k, zb, cx, cy), quadro(w, h, 2, k, za, cx, cy)], { volta: true }); }
    moldura(G.preto, v[2], v[3], v[0], v[1], z1 - 0.5, z1 + 2, 3.5);
    moldura(q.aco ? G.aco : G.transp, j[2], j[3], j[0], j[1], z1 - 0.5, z1 + 5, 6);
    var lac = q.lacre, ne = nivel === 0 ? 24 : 12; function elip(a, b, z) { return R().circulo(1, ne).map(function (p) { return [lac[0] + p[0] * a, lac[1] + p[1] * b, z]; }); }
    H.loft(q.aco ? G.aco : G.transp, [elip(45, 34, z1 - 0.5), elip(45, 34, z1 + 4), elip(29, 15, z1 + 4), elip(29, 15, z1 - 0.5)], { volta: true });
    H.torno(G.latao, [[0, 5], [3, 5], [5, 3.2]], 10, { eixo: [0, 0, 1], c: [lac[0], lac[1] - 25, z1 + 3.5] }); H.torno(G.latao, [[0, 5], [3, 5], [5, 3.2]], 10, { eixo: [0, 0, 1], c: [lac[0], lac[1] + 25, z1 + 3.5] });
    /* DENTRO: suporte, medidor com o mostrador atrás do visor, disjuntor no trilho */
    var mw = Math.min(170, A * 0.62), mt = v[1] + 100, mb = Math.max(-C * 0.53, mt - 226), zm = Math.min(118, zf - 34), dy = j[1], dz = zf - 74;
    if (!q.aco || nivel === 0) {
      H.loft(G.medidor, [quadro(mw, mt - mb, 14, k, 14, v[0], (mt + mb) / 2), quadro(mw, mt - mb, 14, k, zm - 10, v[0], (mt + mb) / 2), quadro(mw - 12, mt - mb - 12, 12, k, zm, v[0], (mt + mb) / 2)]);
      H.loft(G.preto, [quadro(76, 28, 3, 1, zm - 1, v[0], v[1] + 14), quadro(76, 28, 3, 1, zm + 1.5, v[0], v[1] + 14)]);
      H.loft(G.preto, [quadro(mw - 20, 52, 6, 1, zm - 1, v[0], mb + 34), quadro(mw - 20, 52, 6, 1, zm + 3, v[0], mb + 34)]);
      if (nivel === 0) { caixa(G.metal, v[0] - A * 0.4, v[0] + A * 0.4, mb - 14, mb + 2, 3, 13); caixa(G.metal, j[0] - 40, j[0] + 40, dy - 17.5, dy + 17.5, dz - 7.5, dz); }
    }
    for (i = 0; i < nf; i++) {
      var x = j[0] + (i - (nf - 1) / 2) * 18;
      if (!q.aco || nivel === 0) H.loft(G.disj, [quadro(17.4, 85, 1.5, 1, dz, x, dy), quadro(17.4, 85, 1.5, 1, dz + 46, x, dy)]);
      H.loft(G.disj, [quadro(17.4, 45, 1, 1, dz + 40, x, dy), quadro(17.4, 45, 1, 1, zf - 8, x, dy)]); caixa(G.preto, x - 5, x + 5, dy - 2, dy + 11, zf - 9, zf + 4);
    }
    if (nivel === 0) H.torno(G.latao, [[0, 6], [5, 6], [5, 4], [14, 4], [14, 7], [18, 6]], 8, { eixo: [0, 0, 1], c: [-A / 2 + 63, -C + 55 - (q.aco ? 20 : 0), 3] });
    /* condutores: do furo de cima ao borne do medidor, do medidor ao disjuntor e do disjuntor ao furo de baixo; o de proteção sai do terminal de aterramento */
    if (!q.aco && nivel === 0) {
      tubo(G.verde, dobrado([[-A / 2 + 63, -C + 55, 18], [-A / 2 + 63, -C + 55, 34], [q.furo[0] - 14, -C + 46, 40], [q.furo[0] - 14, -C, q.furo[1] - 10]], 14, 2), Math.min(5.5, P.rf * 1000) * 0.9, 6);
      var rf = Math.min(5.5, P.rf * 1000), fx = q.furo[0], fz = q.furo[1], nn = nf + 1; for (i = 0; i < nn; i++) {
        var M = i < nf ? G.cabo : G.neutro, d = (i - (nn - 1) / 2) * 2.1 * rf, xb = v[0] - mw * 0.36 + mw * 0.2 * i;
        tubo(M, dobrado([[-fx + d, 0, fz], [-fx + d, -30, fz], [-A / 2 + 14 + rf, -70 - 8 * i, 60 + d], [-A / 2 + 14 + rf, mb - 40 - 9 * i, 60 + d], [xb, mb - 40 - 9 * i, 60], [xb, mb + 14, 60]], 26, 2), rf, 6);
        if (i < nf) tubo(M, dobrado([[xb + 12, mb + 14, 60], [xb + 12, mb - 24 - 9 * i, 52], [j[0] + (i - (nf - 1) / 2) * 18, mb - 24 - 9 * i, 52], [j[0] + (i - (nf - 1) / 2) * 18, dy + 40, dz + 20]], 20, 2), rf, 6);
        tubo(M, dobrado(i < nf ? [[j[0] + (i - (nf - 1) / 2) * 18, dy - 40, dz + 20], [j[0] + (i - (nf - 1) / 2) * 18, dy - 62, dz], [fx + d, -C + 38, fz], [fx + d, -C, fz]] : [[xb + 12, mb + 14, 60], [xb + 12, mb - 66, 40], [fx + d, -C + 60, fz], [fx + d, -C, fz]], 16, 2), rf, 6);
      }
    }
  }

  /* ------------------------------------------------------------------ AS PEÇAS DO POSTE */
  /* cabeçote do eletroduto (desenho 65): colar com o parafuso e a calota aberta para o lado, para a chuva não entrar. c = boca do eletroduto; lado = −1 abre para −X */
  function cabecote(m, c, dn, lado, nivel) {
    var H = F(), t = dn > 45 ? [66, 55, 50, 85] : dn > 34 ? [54, 44, 50, 85] : [38, 31, 20, 55], re = t[0] / 2, al = t[2], Rr = t[3], w = t[0] + 14, e = 5, n = nivel === 0 ? 12 : 6, y = c[1] + al * 0.45, i, L = [], x0 = c[0] - lado * (re + 6), ce = [x0 + lado * Rr, y, c[2]];
    H.torno(m, [[-al * 0.55, re], [al * 0.45, re], [al * 0.45, re + 5], [al * 0.45 + 4, re + 5]], nivel === 0 ? 20 : 10, { eixo: [0, 1, 0], c: c });
    /* a casca: um arco de 150° em volta do pino, e as duas bochechas que a fecham dos lados */
    for (i = 0; i <= n; i++) { var g = PI - (PI * 5 / 6) * i / n, s = Math.sin(g), rx = function (q) { return ce[0] + lado * Math.cos(g) * q; }; L.push([[rx(Rr), ce[1] + s * Rr, c[2] - w / 2], [rx(Rr), ce[1] + s * Rr, c[2] + w / 2], [rx(Rr - e), ce[1] + s * (Rr - e), c[2] + w / 2], [rx(Rr - e), ce[1] + s * (Rr - e), c[2] - w / 2]]); }
    H.loft(m, L);
    [-1, 1].forEach(function (d) {
      var pts = [], z = c[2] + d * (w / 2 - e); pts.push([ce[0], ce[1]]); for (i = 0; i <= n; i++) { g = PI - (PI * 5 / 6) * i / n; pts.push([ce[0] + lado * Math.cos(g) * (Rr - 1), ce[1] + Math.sin(g) * (Rr - 1)]); }
      H.loft(m, [pts.map(function (p) { return [p[0], p[1], z]; }), pts.map(function (p) { return [p[0], p[1], z + d * e]; })]);
    });
    if (nivel === 0) H.torno(m, [[0, 4], [22, 4], [22, 7], [27, 7]], 8, { eixo: [-lado, 0, 0], c: [c[0] - lado * re, c[1] - al * 0.2, c[2]] });
    return [ce[0] + lado * Rr * 0.35, ce[1] + 6, c[2]];   /* por onde os condutores saem */
  }
  /* armação secundária de um estribo com a roldana (desenhos 59 e 61), presa por cinta (no poste) ou por chumbador (na parede); z0 = face onde ela encosta, x = o meio dela */
  function armacao(G, x, y, z0, nivel) {
    var H = F(), e = 5, a = 50, gz = 100, p = 125, M = G.galv; caixa(M, x - a / 2, x + a / 2, y - gz / 2 - 20, y + gz / 2 + 20, z0, z0 + e); [-1, 1].forEach(function (s) { caixa(M, x - a / 2, x + a / 2, y + s * gz / 2 - e / 2, y + s * gz / 2 + e / 2, z0 + e, z0 + p); });
    var c = [x, y, z0 + p - 36], n = nivel === 0 ? 24 : 12;
    H.torno(G.porcelana, [[-39, 39], [-32, 39], [-27, 33], [-14, 25], [0, 22], [14, 25], [27, 33], [32, 39], [39, 39]], n, { eixo: [0, 1, 0], c: c });
    H.torno(M, [[-75, 8], [62, 8], [62, 13], [75, 13]], 10, { eixo: [0, 1, 0], c: [c[0], c[1], c[2]] }); if (nivel === 0) H.torno(M, [[52.8, 17], [55, 17]], 12, { eixo: [0, 1, 0], c: c });
    return [x, y, c[2] + 24];
  }
  /* tampa de ferro fundido da caixa do passeio (desenho 52, tipo ZA): aro, tampa com losangos em relevo e a alça. Topo no piso */
  function tampaFerro(m, cx, cz, li, prof, nivel) {
    var H = F(), a = li + 22, b = a + 66, k = nivel === 0 ? 3 : 1, i, j; function q(w, r, y) { return E().poli(E().ret(w, w), 0, r, k).map(function (p) { return [cx + p[0], y, cz - p[1]]; }); }
    H.loft(m, [q(b, 24, -prof), q(b, 24, 0), q(a + 26, 14, 0), q(a + 26, 14, -9), q(a + 6, 6, -9), q(a + 6, 6, -prof)], { volta: true });
    H.loft(m, [q(a + 22, 12, -14), q(a + 22, 12, -3), q(a + 18, 10, -1.5)]);
    if (nivel > 0) return;
    var px = 27, pz = 14.5, w = 9.5, h = 6, n = Math.floor((a - 14) / 2 / px), nz = Math.floor((a - 14) / 2 / pz);
    for (j = -nz; j <= nz; j++) for (i = -n; i <= n; i++) {
      var x = cx + (i + (Math.abs(j) % 2 ? 0.5 : 0)) * px, z = cz + j * pz; if (Math.abs(x - cx) > a / 2 - w || (Math.abs(x - cx) < 46 && Math.abs(z - cz + a * 0.27) < 24)) continue;
      H.loft(m, [[[x - w, -2.2, z], [x, -2.2, z + h], [x + w, -2.2, z], [x, -2.2, z - h]], [[x - w * 0.6, 0, z], [x, 0, z + h * 0.6], [x + w * 0.6, 0, z], [x, 0, z - h * 0.6]]]);
    }
    var za = cz - a * 0.27; H.loft(m, [[-34, 34], [-28, 28]].map(function (s, t) { return [[cx + s[0], t ? 0 : -2.2, za - 13 + t * 4], [cx + s[0], t ? 0 : -2.2, za + 13 - t * 4], [cx + s[1], t ? 0 : -2.2, za + 13 - t * 4], [cx + s[1], t ? 0 : -2.2, za - 13 + t * 4]]; }));
  }
  /* abraçadeira do eletroduto na parede: a cinta em volta e as duas orelhas com parafuso */
  function abracadeira(M, x, y, z, r, zp, nivel) {
    F().torno(M, [[-9, r + 0.2], [-9, r + 1.8], [9, r + 1.8], [9, r + 0.2]], nivel === 0 ? 16 : 8, { volta: true, eixo: [0, 1, 0], c: [x, y, z] });
    [-1, 1].forEach(function (s) { caixa(M, Math.min(x + s * (r + 1), x + s * (r + 20)), Math.max(x + s * (r + 1), x + s * (r + 20)), y - 9, y + 9, zp, zp + 2); if (nivel === 0) F().torno(M, [[0, 4], [2.5, 4], [4, 2]], 6, { eixo: [0, 0, 1], c: [x + s * (r + 12), y, zp + 2] }); });
  }
  /* cinta em volta do poste, no contorno dele */
  function cinta(m, cont, y, h, e) { function an(d, yy) { return cont(d).map(function (p) { return [p[0], yy, p[1]]; }); } F().loft(m, [an(0.2, y - h / 2), an(e, y - h / 2), an(e, y + h / 2), an(0.2, y + h / 2)], { volta: true }); }
  /* amarração: 8 voltas de arame 12 BWG em volta do poste e do eletroduto (o contorno esticado por fora dos dois) */
  function amarracao(m, pts, y, nivel) {
    var c = casco(pts), v = nivel === 0 ? 8 : 0, d = 2.76, h = 8 * d, L = [], i, j;
    function an(q, yy) { return c.map(function (p) { return [p[0] + p[2] * q, yy, p[1] + p[3] * q]; }); }
    L.push(an(0.1, y - h / 2)); if (v) for (i = 0; i < v; i++) for (j = 0; j < 3; j++) L.push(an(j === 1 ? d : d * 0.45, y - h / 2 + (i + (j + 0.5) / 3) * d)); else L.push(an(d, y - h / 2), an(d, y + h / 2)); L.push(an(0.1, y + h / 2));
    F().loft(m, L, { volta: true });
  }
  /* casco convexo com a normal de cada ponto: [x, z, nx, nz] */
  function casco(P) {
    var p = P.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), h = [], i, t;
    function cz(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    for (i = 0; i < p.length; i++) { while (h.length > 1 && cz(h[h.length - 2], h[h.length - 1], p[i]) <= 1e-9) h.pop(); h.push(p[i]); } t = h.length + 1;
    for (i = p.length - 2; i >= 0; i--) { while (h.length >= t && cz(h[h.length - 2], h[h.length - 1], p[i]) <= 1e-9) h.pop(); h.push(p[i]); } h.pop();
    return h.map(function (q, k) { var a = h[(k + h.length - 1) % h.length], b = h[(k + 1) % h.length], n1 = nr([q[1] - a[1], a[0] - q[0], 0]), n2 = nr([b[1] - q[1], q[0] - b[0], 0]), n = nr([n1[0] + n2[0], n1[1] + n2[1], 0]); return [q[0], q[1], n[0], n[1]]; });
  }

  /* ------------------------------------------------------------------ MURETA: a caixa fica no nicho e o poste no canal aberto para a frente ("deixar o poste visível para efeito de inspeção", desenho 5) */
  function mureta(G, o, nivel) {
    var H = F(), M = G.mureta, xa = o.x0, xb = o.x1;
    if (o.canal) { if (-o.canal - xa > 1) caixa(M, xa, -o.canal, 0, o.h, o.z0, o.z1); caixa(M, -o.canal, o.canal, 0, o.h, o.z0, o.zc); xa = o.canal; }
    if (nivel === 2) caixa(M, xa, xb, 0, o.h, o.z0, o.z1);
    else {
      var m = H.Bruta(), W = R().Obra(m), n = o.nicho; H.abrir(m); function rt(x0, x1, y0, y1) { return [[x0, -y0], [x1, -y0], [x1, -y1], [x0, -y1]]; }
      var a = W.anel(rt(xa, xb, 0, o.h), o.z1), b = W.anel(rt(xa, xb, 0, o.h), o.z0), c = W.anel(rt(n[0], n[1], n[2], n[3]), o.z1, 0), d = W.anel(rt(n[0], n[1], n[2], n[3]), n[4], 0.2);
      W.faixa(a, b); W.faixa(c, d, true); W.regiao(a, [c], true); W.regiao(b, [], false); W.regiao(d, [], true); H.fechar(m); juntar(M, m, function (p) { return [p[0], -p[2], p[1]]; });
    }
    var s = 30, t = 40; H.loft(G.pingadeira, [[[o.x0 - s, o.h, o.z0 - s], [o.x1 + s, o.h, o.z0 - s], [o.x1 + s, o.h, o.z1 + s], [o.x0 - s, o.h, o.z1 + s]], [[o.x0 - s, o.h + t * 0.6, o.z0 - s], [o.x1 + s, o.h + t * 0.6, o.z0 - s], [o.x1 + s, o.h + t * 0.6, o.z1 + s], [o.x0 - s, o.h + t * 0.6, o.z1 + s]],
      [[o.x0 - s, o.h + t, o.z0 + 60], [o.x1 + s, o.h + t, o.z0 + 60], [o.x1 + s, o.h + t, o.z1 - 60], [o.x0 - s, o.h + t, o.z1 - 60]]]);
  }

  /* ------------------------------------------------------------------ CONJUNTO
   * P (metros, salvo quando dito): mt (0 caixa no poste, 1 em mureta, 2 na parede da divisa, 3 com pontalete) · pt (0 aço redondo, 1 concreto quadrado, 2 sem poste: ramal subterrâneo)
   *   pl (comprimento), pe (engaste), pa e pb (seção na base e no topo), bc (1 = base concretada) · hr (altura da roldana na parede e no pontalete)
   *   xm (caixa: 0 aço, 1 policarbonato), xl, xp, xh (largura, profundidade, altura), yt (topo da caixa), sl (quanto a caixa sai da parede) · ml, mh, me (mureta)
   *   nf (fases), rf (raio do condutor), dn (Ø externo do eletroduto, mm), tc (0 cabeçote, 1 curva de 180°)
   *   SAÍDA: rc (do eixo do padrão ao centro da caixa de passagem) · cp (1 = com a caixa), ccx, cch, cpa, cte, cbr, cfb, cyb (medidas dela), cdn (DN das bocas), f0, f1, f3 (direita, esquerda, fundos), ab (1 = sem a tampa)
   *          ps (profundidade do eixo do duto que segue; com a caixa, ele sai dela mais raso e desce em S até aqui) · na parede: sd (0 desce, 1 sobe) e sc (comprimento)
   *   at (1 = com o aterramento), hd (mm), hl (haste), ad, ah (caixa do aterramento) */
  var ZA = { li: 280, par: 55, prof: 400, brita: 100, te: 50, folga: 300 };   /* caixa do passeio tipo ZA; parede e distância até a mureta na proporção do desenho */
  /* A DESCIDA EM S da boca da caixa (rasa) até a vala: dois arcos de raio R e, sobrando altura, uma reta a 45° no meio. em(s) = [avanço, altura, tangente] */
  function descida(D, R) {
    if (!(D > 0.5)) return { D: 0, av: 0, L: 0 };
    var c = Math.max(Math.SQRT1_2, 1 - D / (2 * R)), a = Math.acos(c), s = Math.sin(a), reta = Math.max(0, D - 2 * R * (1 - c)), La = R * a, Lr = reta * Math.SQRT2, L = 2 * La + Lr, av = 2 * R * s + reta;
    return { D: D, R: R, av: av, L: L, em: function (q) {
      var g; if (q <= La) { g = Math.max(0, q) / R; return [R * Math.sin(g), -R * (1 - Math.cos(g)), g]; }
      if (q >= La + Lr) { g = Math.max(0, L - q) / R; return [av - R * Math.sin(g), -D + R * (1 - Math.cos(g)), g]; }
      g = (q - La) * Math.SQRT1_2; return [R * s + g, -R * (1 - c) - g, a];
    } };
  }
  /* o duto de PEAD da descida, da face de dentro da caixa ao fim da curva, com a onda em hélice do js/elegeo.js (a do trecho traçado que continua dele) */
  function dutoDescida(m, o, S, dn, dentro, nivel, lados) {
    var d = o.desce, C = EG().cotas("elet_pead", dn), ro = C.de / 2, ri = C.di / 2, L = d.L + dentro, n = S.n, lado = [n[2], 0, -n[0]], p0 = [o.cx.x + n[0] * (o.cx.X - dentro), o.cx.y, o.cx.z + n[2] * (o.cx.X - dentro)], i;
    function em(s) { var q = s < dentro ? [s - dentro, 0, 0] : d.em(s - dentro), a = q[0] + dentro, t = [n[0] * Math.cos(q[2]), -Math.sin(q[2]), n[2] * Math.cos(q[2])]; return { p: [p0[0] + n[0] * a, p0[1] + q[1], p0[2] + n[2] * a], t: t, u: lado, v: vx(t, lado) }; }
    if (nivel > 0) { var P = [], k = nivel === 1 ? 14 : 6; for (i = 0; i <= k; i++) P.push(em(L * i / k).p); tubo(m, P, ro - 0.35 * C.altura, nivel === 1 ? 10 : 6, ri); return; }
    var M = new (EG().Malha)(), marcas = []; for (i = 1; i < 24; i++) marcas.push(L * i / 24);
    EG()._cascaHelice(M, { L: L, curvas: true, marcas: marcas, em: em }, L, { ro: ro, h: C.altura, e: C.e, ri: ri, passo: C.passo, segs: lados, nr: 3, jan: L, janInt: 0 });
    var b = { v: [], f: [] }; for (i = 0; i < M.pos.length; i += 3) b.v.push([M.pos[i], M.pos[i + 1], M.pos[i + 2]]); for (i = 0; i < M.idx.length; i += 3) b.f.push([M.idx[i], M.idx[i + 1], M.idx[i + 2]]); juntar(m, b);
  }
  function lugares(P) {   /* as posições que a família também usa nos conectores: uma conta só, conferida no teste */
    var q = modeloCaixa(P), m = Math.round(P.mt), par = m > 1, poste = m === 3 || (m < 2 && P.pt < 1.5), conc = m < 2 && P.pt > 0.5 && poste, L = P.pl * 1000, topo = m === 3 ? P.hr * 1000 + 100 : L - P.pe * 1000, base = topo - L, re = P.dn / 2, yt = P.yt * 1000, T = P.me * 1000, xc = 0, zb;
    function mei(y) { return (P.pa + (P.pb - P.pa) * (conc ? (y - base) / L : 0)) * 500; }
    var o = { q: q, m: m, par: par, poste: poste, conc: conc, topo: topo, base: base, mei: mei, re: re, yt: yt, yb: yt - q.C, px: 0, pz: 0 };
    if (m === 1) { o.zf = poste ? mei(0) + 2 * re + 24 : T / 2; o.z0 = o.zf - T; xc = poste ? mei(0) + 90 + q.A / 2 : 0; zb = o.zf - q.frente + 4; } else zb = par ? P.sl * 1000 - q.B : mei(yt - q.C) + 8;
    o.xc = xc; o.zb = zb; o.ent = [xc - q.furo[0], zb + q.furo[1]]; o.sai = [xc + q.furo[0], zb + q.furo[1]];
    /* sobe reto pela prumada; a caixa de sobrepor afasta o furo da parede e o eletroduto volta a encostar nela */
    if (par) o.zq = o.ent[1] > re + 4 ? re + 1.5 : o.ent[1];
    if (m === 3) { o.pz = o.zq - mei(0) - re - 1.5; o.px = o.ent[0] + Math.min(mei(0) * 0.35, 28); }
    o.yr = m === 2 ? P.hr * 1000 : topo - 100;
    /* pontos de ligação: p = posição, n = para onde o eletroduto segue */
    var cp = P.cp > 0.5 && !par, X = (P.ccx / 2 + P.cpa) * 1000, zc = -P.rc * 1000, ya = cp ? (P.cyb - P.cte - P.cch) * 1000 : -P.ps * 1000, sx = o.sai[0], d = o.desce = descida(cp ? ya + P.ps * 1000 : 0, 8 * CH().furoDe(P.cdn)), Xd = X + d.av, yd = ya - d.D;
    o.cp = cp; o.cx = { x: sx, z: zc, X: X, y: ya };
    o.saidas = par ? [{ lado: "parede", p: [sx, P.sd > 0.5 ? yt + P.sc * 1000 : o.yb - P.sc * 1000, o.sai[1]], n: [0, P.sd > 0.5 ? 1 : -1, 0] }]
      : cp ? [{ lado: "direita", f: 0, p: [sx + Xd, yd, zc], n: [1, 0, 0] }, { lado: "esquerda", f: 1, p: [sx - Xd, yd, zc], n: [-1, 0, 0] }, { lado: "fundos", f: 3, p: [sx, yd, zc - Xd], n: [0, 0, -1] }]
      : [{ lado: "duto", p: [sx, ya, zc], n: [0, 0, -1] }];
    o.za = m === 1 && !poste ? { x: o.ent[0], y: -(ZA.prof - ZA.brita - re - 45), z: o.zf + ZA.folga + ZA.li / 2 + ZA.par } : null;
    o.rede = o.za ? { p: [o.za.x, o.za.y, o.za.z + ZA.li / 2 + ZA.par], n: [0, 0, 1] } : { p: [m === 2 ? o.ent[0] - 300 : o.px, o.yr, (m === 2 ? 0 : o.pz + mei(o.yr) + 3) + 113], n: [0, 0, 1] };
    o.xt = par ? -330 : poste ? -(mei(0) + 330) : -(P.ml * 500 + 260); o.zt = par ? P.ad * 500 + 90 : poste ? o.ent[1] : o.zf + 160;
    o.terra = { p: [o.xt - P.ad * 500 - 3, -200, o.zt], n: [-1, 0, 0] };
    return o;
  }
  var GRUPOS = ["poste", "concreto", "base", "tampao", "galv", "porcelana", "eletro", "aco", "corpo", "transp", "vidro", "preto", "latao", "medidor", "metal", "disj", "cabo", "neutro", "verde", "mureta", "pingadeira", "haste", "grampo", "ccorpo", "ctampa", "pre", "ferro", "brita", "gola", "fofo", "pead"];
  function padraoEntrada(P, nivel) {
    var H = F(), G = {}, o, n = nivel === 0 ? 24 : nivel === 1 ? 14 : 8, i, ne = n > 14 ? 16 : 8;
    GRUPOS.forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; });
    ["xl", "xp", "xh", "yt", "dn", "rf"].forEach(function (k) { if (!(P[k] > 0.001)) throw new Error("cota " + k + " fora do esperado (" + P[k] + ")"); });
    o = lugares(P); var q = o.q, re = o.re, k4 = nivel === 0 ? 5 : 2, px = o.px, pz = o.pz;
    if (o.m === 0 && !o.poste) throw new Error("sem poste, a caixa de medição precisa ir em mureta ou na parede");
    if (o.poste && o.m < 2 && !(P.pl > P.pe + 2.5 && P.pe > 0.3)) throw new Error("poste de " + P.pl + " m com " + P.pe + " m enterrado não chega à altura do ramal");
    if (o.par && !(o.yr - 320 > o.yt + 400)) throw new Error("a roldana a " + P.hr + " m fica perto demais da caixa de medição");
    if (o.m === 3 && o.base < o.yt + 60) throw new Error("o pontalete de " + P.pl + " m com a roldana a " + P.hr + " m desce até a caixa de medição: suba a roldana ou use o pontalete menor");
    if (o.m === 1 && P.me * 1000 < q.frente + 40) throw new Error("a mureta de " + Math.round(P.me * 100) + " cm não abriga a caixa de " + Math.round(q.B) + " mm de profundidade");
    if (o.yb < 300) throw new Error("a caixa de medição ficou a menos de 30 cm do chão: confira a altura do topo");
    if (o.cp && o.cx.z + o.cx.X > (o.m === 1 ? o.z0 : -o.mei(0)) - 20) throw new Error("a caixa de passagem bate no padrão: aumente a distância dela");
    /* contorno do poste (planta) crescido de d, na altura y */
    function cont(y, d) { var a = o.mei(y); return (o.conc ? E().poli([[-a, -a], [a, -a], [a, a], [-a, a]], -d, 8 + d, nivel === 0 ? 3 : 1) : R().circulo(a + d, n)).map(function (p) { return [p[0] + px, p[1] + pz]; }); }
    function anel(y, d) { return cont(y, d).map(function (p) { return [p[0], y, p[1]]; }); }
    function luva(x, y, z) { if (nivel === 0) H.torno(G.eletro, [[-24, re + 0.2], [-24, re + 2.6], [24, re + 2.6], [24, re + 0.2]], 16, { volta: true, eixo: [0, 1, 0], c: [x, y, z] }); }
    function bucha(p, y, s) { if (nivel === 0) H.torno(G.metal, [[0, re + 0.2], [0, re + 9], [6, re + 9], [8, re + 5], [8, re + 0.2]], 8, { volta: true, eixo: [0, s, 0], c: [p[0], y, p[1]] }); }
    var rf = P.rf * 1000, nf = Math.max(1, Math.round(P.nf)), nn = nf + 1, xe = o.ent[0], ze0 = o.ent[1];
    /* ------ POSTE OU PONTALETE */
    if (o.poste) {
      if (o.conc) H.loft(G.concreto, [anel(o.base, 0), anel(0, 0), anel(o.topo - 6, 0), anel(o.topo, -6)]);
      else {
        var a0 = o.mei(0), cp0 = { eixo: [0, 1, 0], c: [px, 0, pz] }; H.torno(G.poste, [[o.base, a0], [o.topo, a0]], n, cp0);
        H.torno(G.tampao, [[o.topo - 28, a0 + 0.3], [o.topo - 28, a0 + 2.6], [o.topo - 3, a0 + 2.6], [o.topo, a0 + 9], [o.topo + 4, a0 + 9], [o.topo + 22, a0 * 0.86], [o.topo + 25, a0 * 0.6]], n, cp0);
      }
      if (P.bc > 0.5 && o.m < 2) {   /* base concretada do desenho 58: um bloco em cima e outro no pé, com terra compactada no meio */
        var gr = o.conc ? [200, 300, 200] : P.pa > 0.095 && P.pl > 6.5 ? [250, 500, 300] : [100, 300, 200]; if (!o.conc) gr[0] = Math.max(gr[0], o.mei(0) + 60);
        [[-4, -gr[1]], [o.base + gr[2] - 4, o.base - 60]].forEach(function (b) { H.torno(G.base, [[-b[0], gr[0]], [-b[1], gr[0]]], n, { eixo: [0, -1, 0] }); });
      }
    }
    /* ------ RAMAL AÉREO: roldana, ponta do eletroduto 30 cm abaixo dela no poste (0 a 30 cm na parede), prumada e condutores até a roldana */
    if (!o.za) {
      var yr = o.yr, yc = yr - 300, sai, desce, fio;
      if (o.poste) {
        var pc = armacao(G, px, yr, pz + o.mei(yr) + 3, nivel), ze = function (y) { return pz + o.mei(y) + re + 1.5; }, xs = px - Math.min(o.mei(0) * 0.35, 28), alto = [xs, yc, ze(yc)], yd;
        cinta(G.galv, function (d) { return cont(yr, d); }, yr, 32, 4);
        yd = o.m === 1 ? Math.min(P.mh * 1000 - 60, o.yt + 190) : o.yt + 420;
        desce = o.m === 1 ? [alto, [xs, yd, ze(yd)], [xe, yd, ze0], [xe, o.yt - 4, ze0]] : o.m === 0 ? [alto, [xs, yd, ze(yd)], [xe, yd - 210, ze0], [xe, o.yt - 4, ze0]] : Math.abs(o.zq - ze0) < 1 ? [alto, [xe, o.yt - 4, ze0]] : [alto, [xe, yd, o.zq], [xe, yd - 210, ze0], [xe, o.yt - 4, ze0]];
        if (P.tc > 0.5) {   /* curva de 180°: a boca vira para baixo */
          var rc = Math.max(48, 1.6 * P.dn), topoC = []; for (i = 0; i <= k4 * 3; i++) { var g = PI * i / (k4 * 3); topoC.push([xs - rc + rc * Math.cos(g), yc + rc * Math.sin(g), alto[2]]); } topoC.reverse(); topoC.unshift([topoC[0][0], yc - 40, alto[2]]);
          tubo(G.eletro, topoC.concat(dobrado(desce, 90, k4).slice(1)), re, ne, re * 0.84); sai = [topoC[0][0], yc - 40, alto[2]];
        } else { tubo(G.eletro, dobrado(desce, 90, k4), re, ne, re * 0.84); sai = cabecote(G.eletro, alto, P.dn, -1, nivel); }
        /* amarrações de arame: três no poste, entre a caixa e a ponta (a de baixo acima da curva); uma no pontalete */
        var yi = o.m === 1 ? P.mh * 1000 + 90 : yd + 110; if (nivel < 2) for (i = o.m === 3 ? 2 : 0; i < 3; i++) { var ya = yi + (yc - 130 - yi) * i / 2; amarracao(G.galv, cont(ya, 0.3).concat(R().circulo(re + 0.3, 12).map(function (p) { return [p[0] + xs, p[1] + ze(ya)]; })), ya, nivel); }
        if (o.m === 0 && nivel < 2) [o.yt - 90, o.yb + 90].forEach(function (y) { cinta(G.galv, function (d) { return cont(y, d); }, y, 30, 3.5); caixa(G.galv, -22, 22, y - 15, y + 15, o.mei(y) + 2, o.zb + 1); });
        luva(xs, yc - 1100, ze(yc - 1100));
        /* pingadouro: saem do cabeçote, descem em laço e sobem até a roldana, onde a concessionária liga o ramal */
        fio = function (dx, i) { var q0 = 150 + 26 * i; return [[sai[0], sai[1] + (P.tc > 0.5 ? 12 : 0), sai[2] + dx * 0.6], [sai[0] - 40, sai[1] - 30, sai[2] + dx * 0.8], [sai[0] - q0 * 0.7, sai[1] - q0 * 0.8, sai[2] + 50 + dx], [sai[0] - 60, sai[1] - q0 * 1.1, sai[2] + 130 + dx], [px + 40 + dx, yr - 190, pc[2] + 70 + 9 * i], [pc[0] + dx * 0.4, yr - 14 + 6 * i, pc[2] + 70 + 9 * i], [pc[0] + dx * 0.4, yr - 12 + 7 * i, pc[2] + 230]]; };
      } else {   /* parede: a prumada vai dentro dela e sai em curva de 90° e curva de 45° com bucha (desenho 7) */
        yc = yr - 200; pc = armacao(G, xe - 300, yr, 0, nivel); var z1 = 170, d1 = 62; yd = o.yt + 420;
        if (nivel === 0) [-52, 52].forEach(function (d) { H.torno(G.galv, [[0, 11], [4, 11], [4, 8], [13, 8], [14, 5]], 6, { eixo: [0, 0, 1], c: [xe - 300, yr + d, 5] }); });
        desce = [[xe, yc - d1, z1 + d1], [xe, yc, z1], [xe, yc, o.zq]].concat(Math.abs(o.zq - ze0) < 1 ? [] : [[xe, yd, o.zq], [xe, yd - 210, ze0]], [[xe, o.yt - 4, ze0]]);
        tubo(G.eletro, dobrado(desce, 75, k4), re, ne, re * 0.84); sai = [xe, yc - d1, z1 + d1]; luva(xe, yc - 1100, o.zq);
        if (nivel < 2) {
          H.torno(G.eletro, [[-10, re + 0.2], [-10, re + 4], [3, re + 4], [3, re + 0.2]], ne, { volta: true, eixo: nr([0, -1, 1]), c: sai });
          if (o.zq > re) [yc - 220, (yc + yd) / 2, yd + 120].forEach(function (y) { abracadeira(G.galv, xe, y, o.zq, re, 0, nivel); });
          /* chumbador olhal 30 cm abaixo da curva: é onde se prende a escada */
          var yo = yc - 300; H.torno(G.galv, [[-40, 6], [34, 6]], 8, { eixo: [0, 0, 1], c: [xe + 60, yo, 0] }); var cir = []; for (i = 0; i < 8; i++) cir.push([6 * Math.sin(TAU * i / 8), 28 + 6 * Math.cos(TAU * i / 8)]); H.torno(G.galv, cir, nivel === 0 ? 20 : 10, { volta: true, eixo: [1, 0, 0], c: [xe + 60, yo, 60] });
        }
        fio = function (dx, i) { var q0 = 120 + 24 * i; return [[sai[0] + dx * 0.6, sai[1] + 12, sai[2] - 12], [sai[0] + dx * 0.7, sai[1] - 30, sai[2] + 30], [sai[0] - 40 + dx, sai[1] - q0, sai[2] + 60 + 6 * i], [sai[0] - 150, sai[1] - q0 * 0.8, sai[2] + 60 + 9 * i], [pc[0] + 60 + dx, yr - 150, pc[2] + 70 + 9 * i], [pc[0] + dx * 0.4, yr - 14 + 6 * i, pc[2] + 70 + 9 * i], [pc[0] + dx * 0.4, yr - 12 + 7 * i, pc[2] + 230]]; };
      }
      if (nivel < 2) {
        for (i = 0; i < nn; i++) tubo(i < nf ? G.cabo : G.neutro, dobrado(fio((i - (nn - 1) / 2) * (2 * rf + 3), i), 60, nivel === 0 ? 4 : 2), rf, nivel === 0 ? 8 : 5);
        tubo(G.cabo, [[pc[0] - 60, yr, pc[2] + 40], [pc[0], yr, pc[2] + 2], [pc[0] + 60, yr, pc[2] + 40]], rf * 0.8, 6);
      }
      bucha(o.ent, o.yt, 1);
    } else {
      /* ------ RAMAL SUBTERRÂNEO: da caixa do passeio (tipo ZA) à caixa de medição, por dentro da mureta */
      var za = o.za; tubo(G.eletro, dobrado([[xe, o.yb + 6, ze0], [xe, za.y, ze0], [xe, za.y, za.z - ZA.li / 2 + 12]], 150, k4), re, ne, re * 0.84); bucha(o.ent, o.yb, -1);
      embutir(G, { cx: ZA.li / 1000, cz: ZA.li / 1000, ch: (ZA.prof - ZA.brita - ZA.te) / 1000, pa: ZA.par / 1000, te: ZA.te / 1000, br: ZA.brita / 1000, fb: 0.02, dn: P.dn, yb: (re + 45) / 1000, f0: 0, f1: 0, f2: 1, f3: 1, t: 0, ab: 1 }, za.x, za.z, nivel, true);
      tampaFerro(G.fofo, za.x, za.z, ZA.li, ZA.te, nivel);
    }
    /* ------ SAÍDA PARA O QUADRO: eletroduto rígido do mesmo diâmetro, pelo chão até a caixa de passagem, ou dentro da parede */
    var s0 = o.sai, S = o.saidas, cx = o.cx;
    if (o.par) { var sobe = P.sd > 0.5; tubo(G.eletro, [[s0[0], sobe ? o.yt - 4 : o.yb + 6, s0[1]], S[0].p], re, ne, re * 0.84); bucha(s0, sobe ? o.yt : o.yb, sobe ? 1 : -1); }
    else {
      var fim = o.cp ? cx.z + cx.X - P.cpa * 1000 - 12 : cx.z; tubo(G.eletro, dobrado([[s0[0], o.yb + 6, s0[1]], [s0[0], cx.y, s0[1]], [s0[0], cx.y, fim]], 150, k4), re, ne, re * 0.84); bucha(s0, o.yb, -1);
      if (o.cp) {
        embutir(G, { cx: P.ccx, cz: P.ccx, ch: P.cch, pa: P.cpa, te: P.cte, br: P.cbr, fb: P.cfb, dn: P.cdn, yb: P.cyb, f0: P.f0, f1: P.f1, f2: 1, f3: P.f3, t: 0, ab: P.ab }, cx.x, cx.z, nivel, !(P.ab > 0.5));
        var bocas = S.filter(function (s) { return P["f" + s.f] > 0.5; }); if (o.desce.L > 0) bocas.forEach(function (s) { dutoDescida(G.pead, o, s, Math.round(P.cdn), P.cpa * 1000 + 8, nivel, bocas.length > 2 ? 7 : 10); });
        /* a boca tem o furo do duto que segue; em volta do eletroduto menor, argamassa */
        var rb = (CH().furoDe(P.cdn) + 12) / 2; if (nivel < 2 && rb > re + 1) [[cx.z + cx.X, 1], [cx.z + cx.X - P.cpa * 1000, -1]].forEach(function (z) { H.torno(G.gola, [[-8, re], [0.5, re], [0.5, rb + 1], [-8, rb + 1]], n, { volta: true, eixo: [0, 0, z[1]], c: [cx.x, cx.y, z[0]] }); });
        if (P.ab > 0.5 && nivel < 2) S.forEach(function (s) {
          if (!(P["f" + s.f] > 0.5)) return; var li = cx.X - P.cpa * 1000 + 25;
          for (i = 0; i < nn + 1; i++) { var d = (i - nn / 2) * (2 * rf + 1.5), h = (i % 2 ? 1 : -1) * rf * 0.9, a = [cx.x + d * 0.5, cx.y + h, cx.z + li], b = [cx.x + s.n[0] * li + (s.n[0] ? 0 : d * 0.5), cx.y + h, cx.z + s.n[2] * li + (s.n[0] ? d * 0.5 : 0)];
            tubo(i < nf ? G.cabo : i === nf ? G.neutro : G.verde, dobrado([a, [a[0] + d * 0.8, a[1] + 6, cx.z + li * 0.45], [cx.x + d * 1.6 + s.n[0] * li * 0.2, cx.y - 20 + i * 3, cx.z + s.n[2] * li * 0.1 + (s.n[0] ? d : 0)], [cx.x + s.n[0] * li * 0.6 + (s.n[0] ? 0 : d * 1.2), b[1] + 4, cx.z + s.n[2] * li * 0.6 + (s.n[0] ? d * 1.2 : 0)], b], 45, nivel === 0 ? 4 : 2), rf, nivel === 0 ? 8 : 5); }
        });
      }
    }
    /* ------ CAIXA DE MEDIÇÃO e MURETA */
    var K = {}; GRUPOS.forEach(function (k) { K[k] = H.Bruta(); }); caixaMedicao(K, q, P, nivel); GRUPOS.forEach(function (k) { if (K[k].f.length) juntar(G[k], K[k], function (p) { return [p[0] + o.xc, p[1] + o.yt, p[2] + o.zb]; }); });
    if (o.m === 1 && P.mh > 0.1) { var W2 = P.ml * 1000, ca = o.poste ? o.mei(0) + 26 : 0, x1 = o.poste ? o.xc + q.A / 2 + 110 : W2 / 2; mureta(G, { x0: x1 - W2, x1: x1, h: P.mh * 1000, z0: o.z0, z1: o.zf, zc: -o.mei(0) - 6, canal: ca, nicho: [o.xc - q.A / 2 - 1, o.xc + q.A / 2 + 1, o.yb - 1, o.yt + 1, o.zb - 1] }, nivel); }
    /* ------ ATERRAMENTO: desce da caixa num eletroduto de 20 mm até a caixa de inspeção, com a haste dentro */
    if (P.at > 0.5) {
      var xt = o.xt, zt = o.zt, xg = o.xc - q.A / 2 + 63, C2 = CH().GERADORES, nd = P.ab > 0.5 ? nivel : Math.max(1, nivel), pc2 = { d: P.ad, h: P.ah, t: 0, ab: P.ab }, g1 = C2.ele_haste({ d: P.hd, l: P.hl, yt: 0.15, gr: 1, yg: 0.05 }, nd)[0], g2 = C2.ele_caixa_aterramento(pc2, nivel)[0], g3 = nd === nivel ? g2 : C2.ele_caixa_aterramento(pc2, nd)[0];
      function vai(p) { return [p[0] + xt, p[1], p[2] + zt]; } juntar(G.haste, g1.haste, vai); juntar(G.grampo, g1.grampo, vai); juntar(G.ccorpo, g3.corpo, vai); juntar(G.ctampa, g2.tampa, vai);
      if (nivel < 2) { var yq = -190, zg = o.zb + (q.aco ? 30 : 40), an = Math.atan2(zg - zt, xg - xt), cb = P.ad * 430; tubo(G.eletro, dobrado([[xg, o.yb + 5, zg], [xg, yq, zg], [xt + cb * Math.cos(an), yq, zt + cb * Math.sin(an)]], 60, k4), 10, 8, 8); tubo(G.latao, dobrado([[xt + (cb + 5) * Math.cos(an), yq, zt + (cb + 5) * Math.sin(an)], [xt + 40 * Math.cos(an), yq, zt + 40 * Math.sin(an)], [xt + 14, -196, zt]], 20, 2), 1.8, 6); }
    }
    return [G, [["poste", "poste", o.m === 3 ? "Pontalete de aço galvanizado" : "Poste de aço galvanizado", "aço galvanizado"], ["concreto", "poste-c", "Poste de concreto", "Concreto da peça"], ["base", "base", "Base concretada", "Concreto da peça"], ["tampao", "tampao", "Tampão do poste", "Alumínio natural da peça"], ["galv", "ferragem", "Ferragens e arame", "aço galvanizado"],
      ["porcelana", "roldana", "Isolador roldana", "Porcelana do isolador"], ["eletro", "eletroduto", "Eletroduto de PVC, cabeçote e curvas", "PVC preto do eletroduto"], ["aco", "caixa-aco", "Caixa de medição de aço", "Aço pintado da caixa"], ["corpo", "caixa-pc", "Caixa de medição de policarbonato", "Policarbonato cinza da caixa"],
      ["transp", "tampa-pc", "Tampa transparente", "Policarbonato transparente"], ["vidro", "visor", "Visor", "Vidro do visor"], ["preto", "preto", "Mostrador, moldura e alavancas", "Borracha da peça"], ["latao", "latao", "Lacre, terminal e cabo de cobre nu", "Bronze do conector"], ["medidor", "medidor", "Medidor da concessionária", "Plástico claro do medidor"],
      ["metal", "metal", "Trilho, suporte e buchas", "aço galvanizado estampado"], ["disj", "disjuntor", "Disjuntor", "Plástico cinza DIN"], ["cabo", "fase", "Condutores de fase", "Isolação preta"], ["neutro", "neutro", "Condutor neutro", "Isolação azul"], ["verde", "terra", "Condutor de proteção", "Isolação verde"], ["mureta", "mureta", "Mureta de alvenaria", "Argamassa da peça"],
      ["pingadeira", "pingadeira", "Pingadeira", "Concreto da peça"], ["haste", "haste", "Haste de aterramento", "Haste cobreada"], ["grampo", "grampo", "Grampo da haste", "Bronze do conector"], ["ccorpo", "cx-terra", "Caixa de inspeção do aterramento", "Polipropileno preto da caixa"], ["ctampa", "cx-terra-tampa", "Tampa da caixa do aterramento", "Polipropileno preto da caixa"],
      ["pre", "cx-pass", "Caixa de passagem de concreto", "Concreto da peça"], ["ferro", "alca", "Alça da tampa", "aço preto oxidado"], ["brita", "brita", "Fundo de brita", "Brita da peça"], ["gola", "gola", "Arremate dos eletrodutos", "Argamassa da peça"], ["fofo", "tampa-passeio", "Aro e tampa de ferro fundido", "ferro fundido"], ["pead", "duto-saida", "Duto corrugado de PEAD da saída", "PEAD preto do duto"]]];
  }
  /* a caixa enterrada do js/elefotochao.js, com o centro em (x, z). ⚠ TAMPADA, o que fica dentro dela vai no detalhe de baixo (só a tampa e a alça ficam no de perto):
     a brita e o grampo que ninguém vê levavam metade da conta da sombra de contato (1,8 s por peça) */
  function embutir(G, p, x, z, nivel, tampada) {
    var g = CH().GERADORES.ele_caixa_enterrada, c = g(p, nivel)[0], d = tampada && nivel === 0 ? g(p, 1)[0] : c;
    [["corpo", "pre", d], ["peca", "pre", d], ["tampa", "pre", c], ["ferro", "ferro", c], ["brita", "brita", d], ["gola", "gola", d]].forEach(function (k) { var b = k[2][k[0]]; if (b && b.f.length) juntar(G[k[1]], b, function (v) { return [v[0] + x, v[1], v[2] + z]; }); });
  }

  var GERADORES = { ele_padrao_entrada: padraoEntrada }, ORCAMENTO = { ele_padrao_entrada: 26000 };
  var EleFotoPadrao = { VERSAO: 1, GERADORES: GERADORES, ORCAMENTO: ORCAMENTO, lugares: lugares };
  /* hid:geometria-fim */
  global.EleFotoPadrao = EleFotoPadrao;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoPadrao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
