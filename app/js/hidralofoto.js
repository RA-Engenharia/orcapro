/* =====================================================================
 * hidralofoto.js (HidRaloFoto) — RALOS, GRELHAS E ACESSÓRIOS DE CAIXA COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças do catálogo de esgoto no MESMO padrão da caixa de inspeção e da caixa de gordura.
 * O que estava errado na malha antiga: as fendas da grelha eram lâminas pretas coladas em cima de uma placa cheia (de perto liam como adesivo e, no corte,
 * a grelha saía maciça); os corpos eram tornos de cinco pontos, sem os ressaltos, os encaixes e o tubo de dentro que o corte da ficha mostra.
 *
 * O QUE TEM AQUI
 *   chapa furada — `regiao` triangula um contorno com furos de verdade; `faixa` liga os anéis. Fenda, boca e olhal são furo, não pintura.
 *   uma função por peça, em mm, y = 0 na face de cima (piso acabado), para cima positivo.
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   Cota de ficha: chega por parâmetro, dos valores do TIPO da família (js/hidcatalogotg.js).
 *   FENDAS: linha de centro e meia largura de cada fenda, em fração do meio lado, lidas do desenho em escala da ficha de caixas e ralos 2019 (ecológica) e da
 *   foto retificada (inox: elipse da placa → círculo). As dez fendas do desenho são simétricas a 180° com desvio menor que 1 %: a tabela guarda metade.
 *   ABRE: contorno das pás da abre e fecha, lido do desenho do catálogo de 2016, p. 45.
 *   Perfis dos ralos, da Girafácil, da luva e da anti-infiltração: lidos nos cortes em escala da ficha 2019, p. 6, 7, 9 e 10.
 *
 * ⚠ BOCAS: nada aqui decide posição de boca; a ponta da bolsa cai onde a família põe o conector.
 *
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, raio de arredondamento e segmentos de malha; nenhum valor de norma */
  var TAU = Math.PI * 2, PI = Math.PI, S45 = Math.SQRT1_2;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }

  /* ------------------------------------------------------------------ TABELAS LIDAS DO DESENHO
   * [ponta, ponta, centro em 9 estações, meia largura nas mesmas 9]: t corre ao longo da fenda, o atravessa, tudo dividido pelo meio lado da grelha */
  var ECOLOGICA = [
    [-0.407, 0.445, [-0.841, -0.850, -0.850, -0.843, -0.833, -0.823, -0.817, -0.817, -0.827], [0.024, 0.040, 0.048, 0.053, 0.055, 0.053, 0.047, 0.040, 0.023]],
    [-0.687, 0.700, [-0.649, -0.667, -0.674, -0.667, -0.646, -0.626, -0.619, -0.626, -0.644], [0.024, 0.039, 0.048, 0.054, 0.057, 0.055, 0.048, 0.039, 0.023]],
    [-0.827, 0.838, [-0.463, -0.487, -0.496, -0.487, -0.461, -0.435, -0.426, -0.433, -0.458], [0.023, 0.041, 0.050, 0.055, 0.057, 0.055, 0.050, 0.041, 0.023]],
    [-0.915, 0.919, [-0.277, -0.301, -0.311, -0.303, -0.277, -0.251, -0.242, -0.251, -0.276], [0.024, 0.042, 0.051, 0.057, 0.058, 0.057, 0.051, 0.042, 0.024]],
    [-0.953, 0.955, [-0.090, -0.113, -0.120, -0.113, -0.091, -0.069, -0.061, -0.069, -0.090], [0.024, 0.042, 0.053, 0.058, 0.060, 0.058, 0.053, 0.043, 0.024]]
  ];
  /* a redonda (branca e cromada) tem outra proporção: barra mais larga e fenda mais estreita. Foto da cromada redonda retificada (elipse da borda, simetria de 180°) */
  var REDONDA = [
    [-0.385, 0.400, [-0.776, -0.784, -0.785, -0.779, -0.770, -0.762, -0.758, -0.761, -0.771], [0.015, 0.021, 0.026, 0.028, 0.028, 0.027, 0.024, 0.020, 0.015]],
    [-0.630, 0.635, [-0.604, -0.619, -0.626, -0.619, -0.600, -0.581, -0.575, -0.584, -0.600], [0.013, 0.021, 0.026, 0.029, 0.031, 0.031, 0.027, 0.021, 0.013]],
    [-0.760, 0.760, [-0.427, -0.452, -0.460, -0.449, -0.428, -0.408, -0.400, -0.409, -0.431], [0.013, 0.025, 0.031, 0.033, 0.034, 0.033, 0.031, 0.025, 0.013]],
    [-0.840, 0.840, [-0.255, -0.279, -0.287, -0.278, -0.257, -0.236, -0.228, -0.238, -0.262], [0.013, 0.026, 0.032, 0.036, 0.037, 0.036, 0.032, 0.025, 0.013]],
    [-0.875, 0.880, [-0.084, -0.105, -0.113, -0.105, -0.086, -0.068, -0.061, -0.070, -0.090], [0.013, 0.027, 0.035, 0.038, 0.039, 0.038, 0.034, 0.026, 0.013]]
  ];
  var INOX = [
    [-0.330, 0.400, [-0.791, -0.810, -0.810, -0.802, -0.786, -0.762, -0.745, -0.738, -0.742], [0.018, 0.024, 0.031, 0.036, 0.039, 0.038, 0.034, 0.029, 0.018]],
    [-0.640, 0.660, [-0.572, -0.605, -0.617, -0.603, -0.572, -0.535, -0.514, -0.510, -0.529], [0.018, 0.030, 0.040, 0.045, 0.050, 0.049, 0.042, 0.030, 0.018]],
    [-0.780, 0.765, [-0.346, -0.385, -0.402, -0.391, -0.352, -0.306, -0.287, -0.299, -0.344], [0.018, 0.027, 0.036, 0.042, 0.047, 0.044, 0.037, 0.028, 0.018]],
    [-0.850, 0.835, [-0.073, -0.130, -0.153, -0.150, -0.116, -0.078, -0.064, -0.083, -0.129], [0.018, 0.029, 0.037, 0.045, 0.049, 0.043, 0.036, 0.027, 0.018]]
  ];
  /* travessas de baixo da ecológica e da cromada: três ondas que cruzam as fendas em t = 0 e t = ±(0,35 − 0,235·o²), com 0,092 de largura (medido fenda a fenda) */
  /* inox quadrada: oito fendas maiores que as da redonda, lidas da foto retificada pelos quatro cantos */
  var INOX_Q = [
    [-0.390, 0.375, [-0.806, -0.831, -0.842, -0.837, -0.820, -0.801, -0.788, -0.789, -0.801], [0.014, 0.018, 0.023, 0.028, 0.032, 0.033, 0.031, 0.025, 0.014]],
    [-0.680, 0.655, [-0.575, -0.608, -0.630, -0.626, -0.600, -0.570, -0.556, -0.569, -0.602], [0.013, 0.027, 0.036, 0.041, 0.042, 0.040, 0.035, 0.026, 0.013]],
    [-0.845, 0.785, [-0.303, -0.361, -0.397, -0.394, -0.363, -0.331, -0.324, -0.358, -0.423], [0.016, 0.025, 0.031, 0.035, 0.036, 0.035, 0.032, 0.026, 0.016]],
    [-0.895, 0.865, [-0.014, -0.088, -0.135, -0.141, -0.119, -0.093, -0.090, -0.129, -0.204], [0.013, 0.029, 0.036, 0.038, 0.037, 0.035, 0.030, 0.023, 0.013]]
  ];
  var TRAV = { a: 0.35, b: 0.235, meia: 0.046, centro: -0.012 }, TRAV_R = { a: 0.325, b: 0.278, meia: 0.042, centro: -0.008 };
  /* abre e fecha: dois feitios de pá alternados, seis de cada. [raio, graus] a partir do alto do desenho, sentido horário; esquerda e direita com a mesma contagem;
     `meio` = a borda do disco de baixo, que deixa a pá meio fechada (a segunda linha do desenho) */
  var ABRE = {
    raios: { miolo: 0.323, disco: 0.905, junta: 0.925 },
    A: { esq: [[0.327, -24.5], [0.422, -21.9], [0.532, -20.8], [0.622, -19.8], [0.722, -17.7], [0.784, -14.9], [0.834, -12.6], [0.863, -9.7], [0.878, -3], [0.888, 4]], ponta: [0.886, 9.6],
      dir: [[0.862, 9.2], [0.825, 6.6], [0.768, 1.8], [0.697, -3], [0.621, -7], [0.535, -9.2], [0.466, -11.6], [0.406, -15.5], [0.352, -19.6], [0.328, -23.5]],
      meio: [[0.328, -23.6], [0.410, -19.3], [0.482, -17], [0.558, -16.2], [0.644, -15.6], [0.712, -13.9], [0.780, -9.9], [0.832, -4.8], [0.852, 1.6], [0.868, 6]] },
    B: { esq: [[0.330, 6.5], [0.402, 8.4], [0.475, 10.4], [0.553, 10.5], [0.626, 11.2], [0.692, 13.1], [0.752, 16.6], [0.790, 20.6], [0.817, 23.8], [0.825, 28.4]], ponta: [0.824, 31.4],
      dir: [[0.806, 32], [0.778, 28.3], [0.732, 24.3], [0.674, 23.2], [0.606, 22.4], [0.530, 22.8], [0.470, 21.2], [0.424, 17.4], [0.375, 13.2], [0.336, 8.6]],
      meio: [[0.331, 7.8], [0.404, 11.6], [0.480, 15.8], [0.570, 15.7], [0.645, 16.6], [0.700, 20.4], [0.738, 23], [0.772, 26], [0.790, 28.6], [0.803, 31]] },
    folhas: [[[0.417, -1.7], [0.516, -4.6], [0.615, -3], [0.720, 4.9], [0.588, 6.5], [0.478, 5.6]], [[0.419, 28.5], [0.502, 24.1], [0.599, 26.5], [0.724, 35.2], [0.600, 36.2], [0.479, 35.9]]],
    dedos: [[0.790, 98.4], [0.790, 278.4]]
  };

  /* ------------------------------------------------------------------ CONTORNOS EM PLANTA ([x, z], área positiva) */
  /* a construção de chapa furada (contorno, triangulação, anéis, torno) mora em js/hidpecafoto.js (`chapa`): a peça elétrica usa a mesma, e o grupo do hidro não carrega em projeto só elétrico */
  function K() { return F().chapa; }
  function circulo(R, n, fase) { return K().circulo(R, n, fase); }
  function area(p) { return K().area(p); }
  function virado(p) { return K().virado(p); }
  function triangular(pts, fora, furos) { return K().triangular(pts, fora, furos); }
  function Obra(m) { return K().Obra(m); }
  function torno(m, sec, n, c) { return K().torno(m, sec, n, c); }
  function tornoEixo(m, sec, n, c, eixo) { return K().tornoEixo(m, sec, n, c, eixo); }
  function prisma(m, planta, y0, y1, recuo) { return K().prisma(m, planta, y0, y1, recuo); }
  function caixinha(m, q, y0, y1) { return K().caixinha(m, q, y0, y1); }
  /* círculo ou quadrado de canto redondo como função do recuo d: todos os recuos têm a mesma contagem e ligam ponto a ponto. dente = [meia largura, fundo] do entalhe de abrir (lado +X) */
  function borda(red, h, n, dente, canto) {
    return function (d) {
      var p = [], i, k, a, R = h - d, rc = Math.max(0.3, (canto == null ? h * 0.05 : canto) - d), q = h - d - rc, nc = n > 40 ? 3 : 1, b = dente ? dente[0] + d : 0;
      function entalhe(x) { p.push([x, -b], [h - dente[1] - d, -b], [h - dente[1] - d, b], [x, b]); }
      if (red) {
        if (dente) { var am = Math.asin(b / R); entalhe(Math.sqrt(R * R - b * b)); for (i = 1; i < n; i++) { a = am + (TAU - 2 * am) * i / n; p.push([R * Math.cos(a), R * Math.sin(a)]); } }
        else p = circulo(R, n);
      } else for (k = 0; k < 4; k++) {
        var c = Math.round(Math.cos(k * PI / 2)), s = Math.round(Math.sin(k * PI / 2));
        if (k === 0 && dente) entalhe(R);
        for (i = 0; i <= nc; i++) { a = PI / 2 * i / nc; var x = q + rc * Math.cos(a), z = q + rc * Math.sin(a); p.push([x * c - z * s, x * s + z * c]); }
      }
      return p;
    };
  }
  function polar(h, r, g) { var a = g * PI / 180; return [h * r * Math.sin(a), -h * r * Math.cos(a)]; }

  /* ------------------------------------------------------------------ FENDAS em planta */
  /* curva suave pelos nove pontos lidos (cúbica): em linha reta a onda da fenda saía quebrada, e na foto ela é uma curva só */
  function lerp9(T, a) {
    var x = (a + 1) * 4, i = Math.max(0, Math.min(7, Math.floor(x))), t = x - i, p1 = T[i], p2 = T[i + 1], p0 = i ? T[i - 1] : 2 * p1 - p2, p3 = i < 7 ? T[i + 2] : 2 * p2 - p1;
    return p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)));
  }
  function fendas(tab, h, n, folga) {
    var out = [];
    [1, -1].forEach(function (sg) { tab.forEach(function (f, k) {
      var t0 = f[0], t1 = f[1], g = (folga || 0) / h, A = [], B = [], i, a, t, c, w, ra = 0.012;
      for (i = 0; i < n; i++) { a = -1 + 2 * i / (n - 1); t = (t0 + t1) / 2 + a * ((t1 - t0) / 2 - ra); c = lerp9(f[2], a); w = Math.max(0.15 / h, lerp9(f[3], a) + g); A.push([t, c - w]); B.push([t, c + w]); }
      var c0 = f[2][0], c1 = f[2][8], w0 = Math.max(0.1 / h, f[3][0] + g) * 0.5, w1 = Math.max(0.1 / h, f[3][8] + g) * 0.5;
      var p = A.concat(n > 4 ? [[t1 + g, c1 - w1], [t1 + g, c1 + w1]] : [], B.reverse(), n > 4 ? [[t0 - g, c0 + w0], [t0 - g, c0 - w0]] : []);
      p = p.map(function (q) { var tt = q[0] * sg, oo = q[1] * sg; return [h * S45 * (tt + oo), h * S45 * (oo - tt)]; }); p.k = k; p.sg = sg; p.tab = f; out.push(virado(p));
      out[out.length - 1].tab = f; out[out.length - 1].sg = sg;
    }); });
    return out;
  }
  /* a pata do fabricante em relevo: quatro dedos e a almofada */
  function pata(m, cx, cz, tam, y, ang) {
    var c = Math.cos(ang || 0), s = Math.sin(ang || 0);
    function el(x, z, a, b, g, n) { var p = [], i, t, u, v, cg = Math.cos(g), sg = Math.sin(g); for (i = 0; i < n; i++) { t = TAU * i / n; u = a * Math.cos(t); v = b * Math.sin(t); u = [x + u * cg - v * sg, z + u * sg + v * cg]; p.push([cx + tam * (u[0] * c - u[1] * s), cz + tam * (u[0] * s + u[1] * c)]); } return p; }
    prisma(m, el(0, 0.22, 0.32, 0.26, 0, 9), y - 0.3, y + 0.25); prisma(m, el(-0.42, -0.08, 0.11, 0.17, -0.35, 6), y - 0.3, y + 0.25); prisma(m, el(-0.15, -0.33, 0.12, 0.19, -0.1, 6), y - 0.3, y + 0.25);
    prisma(m, el(0.18, -0.31, 0.12, 0.19, 0.2, 6), y - 0.3, y + 0.25); prisma(m, el(0.42, -0.03, 0.10, 0.15, 0.5, 6), y - 0.3, y + 0.25);
  }

  /* ================================================================== GRELHAS e TAMPA CEGA
   * o = { lado, ct (C), esp (e), red, des (0 tampa cega, 1 ecológica, 2 cromada, 3 inox, 4 abre e fecha), enc, y, nivel, giro (1 = um quarto de volta), kf (escala do desenho das fendas), kt (espessura das travessas),
   *     quina ([largura, fundo] do lábio arredondado do rasgo, em mm: na foto dos ralos montados o rasgo é um sulco de borda clara, bem mais aberto que na foto da grelha avulsa) } → { placa, logo } */
  function grelha(o) {
    var H = F(), nv = o.nivel || 0, h = o.lado / 2, y0 = o.y || 0, m = H.Bruta(), lg = H.Bruta(), red = !!o.red, n = nv === 0 ? 64 : nv === 1 ? 32 : 24, C = o.ct, e = o.esp, des = o.des, W = Obra(m), ch = "g" + des + (red ? "r" : "q") + nv + (o.kf || "") + "/" + (o.kt || "");
    H.abrir(m);
    if (des === 0) {   /* tampa cega: chapa lisa com o dente de abrir na borda e o anel de encaixe por baixo */
      var bt = borda(red, h, n, nv < 2 ? [4.6, 1.7] : null, red ? 0 : 2.4), topo = W.anel(bt(0.5), y0, 0.2), ult = W.volta(nv < 2 ? [topo, W.anel(bt(0), y0 - 0.5, 0.1), W.anel(bt(0), y0 - e + 0.3), W.anel(bt(0.3), y0 - e)] : [topo, W.anel(bt(0), y0 - e)]);
      W.regiao(topo, [], true, ch + "t"); W.regiao(ult, [], false, ch + "b"); H.fechar(m);
      var r = o.enc / 2; torno(m, [[r, y0 - e + 0.4], [r, y0 - C + 1], [r - 0.8, y0 - C], [r - 2.4, y0 - C], [r - 2.4, y0 - e + 0.4]], n);
      return { placa: m, logo: lg };
    }
    if (des === 4) return abreFecha(o, m, lg, W, H);
    var bo = borda(red, h, n, null, red ? 0 : 2.2), rec = h * 0.028, dome = (C - e) * 0.25, inox = des === 3, tab = inox ? (red ? INOX : INOX_Q) : red ? REDONDA : ECOLOGICA, TV = red ? TRAV_R : TRAV, kf = o.kf || 1, nf = nv === 0 ? (o.quina ? 9 : 11) : nv === 1 ? 6 : 3;
    /* a barriga: do rebordo de baixo até C no centro */
    var yB = inox ? function () { return y0 - 1.3; } : function (x, z) { var r = Math.min(1, Math.sqrt(x * x + z * z) / (h * 0.955)); return y0 - C + (C - e - dome) * r * r; };
    var T0 = W.anel(bo(inox ? 1.3 : 0.5), y0, inox ? 0 : 0.2), L = [T0];
    if (inox && nv < 2) L.push(W.anel(bo(0.4), y0 - 0.35, 0.25), W.anel(bo(0), y0 - 1.3, 0.1)); else if (nv < 2) L.push(W.anel(bo(0), y0 - 0.5, 0.1));
    L.push(W.anel(bo(0), y0 - e), W.anel(bo(rec), y0 - e), W.anel(bo(rec), inox ? y0 - C : y0 - e - dome));
    if (inox) L.push(W.anel(bo(rec + 1.4), y0 - C), W.anel(bo(rec + 1.4), y0 - 1.3));
    var baixo = W.volta(L), cima = [], fundo = [];
    var qn = !inox && nv < 2 ? o.quina : null, f0 = fendas(tab, h * kf, nf, inox ? 0.25 : qn ? 0.1 : 0.4), f1 = fendas(tab, h * kf, nf, qn ? -qn[0] : 0), fq = qn ? fendas(tab, h * kf, nf, -qn[0] * 0.3) : null;
    f1.forEach(function (p, i) {
      var a = nv < 2 ? W.anel(f0[i], y0, inox ? 0.2 : qn ? 0.1 : 0.35) : W.anel(p, y0), b = nv < 2 ? [a].concat(qn ? [W.anel(fq[i], y0 - qn[1] * 0.7, 0.75)] : [], [W.anel(p, y0 - (qn ? qn[1] : inox ? 0.3 : 0.45), qn ? 0.5 : 0)], qn ? [W.anel(p, y0 - qn[1] - 0.35, -0.6)] : []) : [a];
      b.push(W.anel(p, yB)); cima.push(a); fundo.push(W.volta(b, true));
    });
    /* anel de apoio um pouco para dentro da quina: a sombra do rebordo fica no rebordo e a chapa sai lisa até a beira */
    var Tc = T0; if (nv === 0) { Tc = W.anel(bo(inox ? 2.2 : 1.1), y0); W.faixa(T0, Tc, true); }
    W.regiao(Tc, cima, true, ch + "t"); W.regiao(baixo, fundo, false, ch + "b"); H.fechar(m);
    if (!inox && nv < 2) f1.forEach(function (p) {   /* travessas: só o trecho que aparece dentro da fenda */
      var f = p.tab, sg = p.sg, L0 = f[1] - f[0];
      function em(t, lado) { var a = Math.max(-1, Math.min(1, (t - (f[0] + f[1]) / 2) / (L0 / 2))); return lerp9(f[2], a) + lado * (lerp9(f[3], a) + 0.004); }
      [-1, 0, 1].forEach(function (s) {
        function ponto(lado, d) { var o0 = f[2][4], t = 0, i; for (i = 0; i < 2; i++) { t = s * (TV.a - TV.b * o0 * o0) + (s ? 0 : TV.centro); o0 = em(t, lado); } t += d * TV.meia * (o.kt || 1); return [t * sg, em(t, lado) * sg]; }
        var q = [ponto(-1, -1), ponto(-1, 1), ponto(1, 1), ponto(1, -1)].map(function (z) { return [h * kf * S45 * (z[0] + z[1]), h * kf * S45 * (z[1] - z[0])]; }), cx = (q[0][0] + q[2][0]) / 2, cz = (q[0][1] + q[2][1]) / 2;
        caixinha(m, q, yB(cx, cz) + 0.15, y0 - e * 0.92);
      });
    });
    if (nv === 0) { var rp = red ? 0.905 : 1.10; pata(lg, h * rp * S45, h * rp * S45, o.lado * 0.062, y0, 0.25); }
    if (o.giro) [m, lg].forEach(function (q) { q.v.forEach(function (p) { var x = p[0]; p[0] = p[2]; p[2] = -x; }); });   /* um quarto de volta: na foto do ralo quadrado a marca fica do lado da saída */
    return { placa: m, logo: lg };
  }
  /* abre e fecha: moldura, junta do disco giratório, doze pás em dois feitios, folhas em relevo entre elas, os dois dedos de girar e o disco de baixo, que deixa as pás meio abertas */
  function abreFecha(o, m, lg, W, H) {
    var nv = o.nivel || 0, h = o.lado / 2, y0 = o.y || 0, red = !!o.red, n = nv === 0 ? 64 : nv === 1 ? 32 : 24, C = o.ct, e = o.esp, R = ABRE.raios, ch = "g4" + (red ? "r" : "q") + nv, k;
    var bo = borda(red, h, n, nv < 2 ? [4.2, 1.5] : null, red ? 0 : 3), rec = h * 0.07, yF = y0 - Math.min(e + 0.2, C - 1.5);   /* o disco de baixo fica logo sob o de cima: na foto se vê o piso claro dele dentro das pás */
    function yD(x, z) { var r = Math.sqrt(x * x + z * z) / h; return y0 - 1 + 1.1 * (1 - r * r); }   /* o disco é levemente abaulado: o miolo é o ponto alto (na foto o brilho está nele) */
    var T0 = W.anel(bo(0.5), y0, 0.2), baixo = W.volta([T0].concat(nv < 2 ? [W.anel(bo(0), y0 - 0.5, 0.1)] : [], [W.anel(bo(0), y0 - e), W.anel(bo(rec), y0 - e), W.anel(bo(rec), y0 - C * 0.86)]));
    var g0 = W.anel(circulo(h * (R.junta + 0.004), n), y0, 0.2); W.regiao(T0, [g0], true, ch + "m");
    var disco = W.anel(circulo(h * R.disco, n), yD); W.volta([g0, W.anel(circulo(h * R.junta, n), y0 - 0.4), W.anel(circulo(h * R.junta, n), y0 - 2, -0.3), W.anel(circulo(h * (R.disco + 0.008), n), y0 - 2, -0.3), W.anel(circulo(h * (R.disco + 0.004), n), function (x, z) { return yD(x, z) - 0.4; }), disco], true);
    var cima = [], fundo = [], sel = nv === 0 ? null : nv === 1 ? [0, 2, 4, 6, 8, 9] : [0, 4, 9];
    function peg(L) { return sel ? sel.map(function (i) { return L[i]; }) : L; }
    function gira(L, g) { return L.map(function (q) { return polar(h, q[0], q[1] + g); }); }
    function abre(p, d) {   /* afasta o contorno d para fora (chanfro da boca) */
      p = virado(p); return p.map(function (q, i) { var a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], x = b[0] - a[0], z = b[1] - a[1], L = Math.sqrt(x * x + z * z) || 1; return [q[0] + z / L * d, q[1] - x / L * d]; });
    }
    for (k = 0; k < 6; k++) ["A", "B"].forEach(function (nome) {
      var T = ABRE[nome], g = 60 * k, dir = peg(T.dir).concat([]), pt = [T.ponta], todo = gira(peg(T.esq).concat(pt, dir), g), meio = gira(peg(T.meio).concat([[T.ponta[0] - 0.006, T.ponta[1] - 0.8]], dir.map(function (q) { return [q[0] - 0.002, q[1] - 0.6]; })), g);
      if (area(todo) < 0) { todo.reverse(); meio.reverse(); }
      var a = nv < 2 ? W.anel(abre(todo, 0.35), yD, 0.3) : W.anel(todo, yD), L = nv < 2 ? [a, W.anel(todo, function (x, z) { return yD(x, z) - 0.4; })] : [a];
      cima.push(a);
      /* ⚠ `meio` já vem no mesmo sentido de `todo`: o anel não pode ser virado de novo (viraria a pá ao contrário e a faixa sairia torcida) */
      function cru(p, y) { var i0 = m.v.length; p.forEach(function (q) { m.v.push([q[0], y, q[1], 0]); }); return { i: i0, n: p.length }; }
      L.push(cru(todo, yF), cru(meio, yF), cru(meio, y0 - C)); fundo.push(W.volta(L, true));
    });
    if (nv === 0) {
      for (k = 0; k < 6; k++) ABRE.folhas.forEach(function (T) {   /* a folha entre as pás: duas águas com a linha de cumeeira */
        var p = gira(T, 60 * k); var A = W.anel(p, yD, -0.15), v = m.v, i0 = v.length, par = area(p) >= 0, ix = function (i) { return A.i + (par ? i : 5 - i); };
        function med(a, b) { var q = [(v[ix(a)][0] + v[ix(b)][0]) / 2, 0, (v[ix(a)][2] + v[ix(b)][2]) / 2, 0.35]; q[1] = yD(q[0], q[2]) + 0.28; return q; }
        v.push(med(1, 5), med(2, 4)); cima.push(A);
        [[0, 1, -1], [1, 2, -2], [1, -2, -1], [2, 3, -2], [3, 4, -2], [4, 5, -1], [4, -1, -2], [5, 0, -1]].forEach(function (t) { var q = t.map(function (z) { return z < 0 ? i0 - z - 1 : ix(z); }); if (par) H.tri(m, q[0], q[2], q[1]); else H.tri(m, q[0], q[1], q[2]); });
      });
    }
    var mi = W.anel(circulo(h * (R.miolo - 0.012), nv === 0 ? 24 : 12), yD, 0.15), m2 = W.anel(circulo(h * R.miolo * 0.5, nv === 0 ? 24 : 12), yD); cima.push(mi); W.faixa(mi, m2, true); W.tampo(m2, y0 + 0.1, true);
    W.regiao(disco, cima, true, ch + "d"); W.regiao(baixo, fundo, false, ch + "b"); H.fechar(m);
    if (nv < 2) ABRE.dedos.forEach(function (d) { var c = polar(h, d[0], d[1]), g = (d[1] + 35) * PI / 180, p = [], i, a; for (i = 0; i < 12; i++) { a = TAU * i / 12; var x = h * 0.095 * Math.cos(a), z = h * 0.06 * Math.sin(a); p.push([c[0] + x * Math.cos(g) - z * Math.sin(g), c[1] + x * Math.sin(g) + z * Math.cos(g)]); } prisma(m, p, y0 - 1.6, y0 + 0.7, 0.6); });
    if (nv === 0) pata(lg, 0, 0, o.lado * 0.10, y0 + 0.1, 0);
    return { placa: m, logo: lg };
  }

  /* ================================================================== PORTA-GRELHA
   * tipo 1 redondo · 2 quadrado com boca redonda · 3 quadrado com encaixe quadrado; aba (DE/A), boca (d/B), ct (C), esp (e), assento = altura em que a grelha apoia */
  /* com a grelha posta, a fresta de 0,3 mm em volta dela é uma linha fina na foto; aberta até o assento ela saía como um risco preto. Fecha a 0,8 mm do topo (a boca B não muda) */
  function FRESTA(B, y, as) { return [[B - 0.26, y - as, -0.25], [B - 0.26, y - 0.9, 0.6], [B, y - 0.8, 0.6], [B, y - 0.25, 0.3]]; }
  function portaGrelha(o) {
    var H = F(), nv = o.nivel || 0, m = o.m || H.Bruta(), A = o.aba / 2, B = o.boca / 2, C = o.ct, e = o.esp, y0 = o.y || 0, n = nv === 0 ? (o.posta ? 48 : 64) : nv === 1 ? 32 : 16, as = o.assento || (o.tipo === 3 ? 3.6 : 4.2);
    if (o.tipo === 1) {   /* a saia entra no corpo da caixa: 3,4 mm para dentro da borda (100: Ø100,2 em 101,6; 150: Ø149,7 em 150,3) */
      var rs = A - 3.4, ri = rs - 2.8;
      torno(m, nv === 2 ? [[B, y0], [A, y0], [A, y0 - e], [rs, y0 - e], [rs, y0 - C], [ri, y0 - C], [ri, y0 - as], [B, y0 - as]]
        : o.posta ? [[B + 0.4, y0, 0.04], [A - 0.6, y0, 0.04], [A, y0 - 0.6, 0.15], [A, y0 - e, -0.1], [rs, y0 - e, -0.3], [rs, y0 - C + 2.6], [rs - 1.1, y0 - C], [ri, y0 - C], [ri, y0 - as]].concat(FRESTA(B, y0, as))   /* com a grelha por cima, o assento não se vê: sem a quina dele */
        : [[B + 0.4, y0, 0.2], [A - 0.6, y0, 0.2], [A, y0 - 0.6, 0.15], [A, y0 - e + 0.4], [A - 0.4, y0 - e, -0.1], [rs, y0 - e, -0.3], [rs, y0 - C + 2.6], [rs - 1.1, y0 - C], [ri, y0 - C], [ri, y0 - as - 0.4], [ri + 0.4, y0 - as, 0.15], [B, y0 - as, -0.25], [B, y0 - 0.4]], n);
      return m;
    }
    var W = Obra(m), bo = borda(false, A, n, null, o.tipo === 3 ? 3 : 2.2), T0, baixo, r1, r2, ch = "p" + o.tipo + nv; H.abrir(m);
    T0 = W.anel(bo(0.4), y0, 0.2); baixo = W.volta([T0, W.anel(bo(0), y0 - 0.4, 0.1), W.anel(bo(0), y0 - e)]);
    if (o.tipo === 2) {
      r1 = B + 2.5; r2 = B - 2.3; var a0 = W.anel(circulo(B + 0.4, n), y0, 0.25); W.regiao(T0, [a0], true, ch + "t");
      var f2 = W.volta([a0, W.anel(circulo(B, n), y0 - 0.4), W.anel(circulo(B, n), y0 - as, -0.25), W.anel(circulo(r2 + 0.4, n), y0 - as, 0.15), W.anel(circulo(r2, n), y0 - as - 0.4), W.anel(circulo(r2, n), y0 - C)], true);
      sai(r1, f2);
    } else {   /* a boca B é o encaixe quadrado; o piso do encaixe tem a boca redonda (0,884 do lado, no desenho) */
      r2 = A * 0.884; r1 = A - 1.9; var q = borda(false, B, n, null, 2.4), q0 = W.anel(q(-0.2), y0, 0.2), q2 = W.anel(q(0), y0 - as, -0.2); W.faixa(T0, q0, true); W.volta([q0, W.anel(q(0), y0 - 0.3), q2], true);
      var b0 = W.anel(circulo(r2 + 0.4, n), y0 - as, 0.2); W.regiao(q2, [b0], true, ch + "t"); sai(r1, W.volta([b0, W.anel(circulo(r2, n), y0 - as - 0.4), W.anel(circulo(r2, n), y0 - C)], true));
    }
    function sai(re, dentro) {   /* a saia redonda por baixo da aba, com o chanfro de entrada */
      var s0 = W.anel(circulo(re, n), y0 - e, -0.3); W.regiao(baixo, [s0], false, ch + "b");
      var f = W.volta([s0, W.anel(circulo(re, n), y0 - C + 2.2), W.anel(circulo(re - 1, n), y0 - C)]); W.faixa(f, dentro);
    }
    H.fechar(m); return m;
  }

  /* ================================================================== RALOS */
  function redondo(R, y, r, de, ate, n) { var p = [], i, a; for (i = 0; i <= n; i++) { a = de + (ate - de) * i / n; p.push([R + r * Math.cos(a), y + r * Math.sin(a)]); } return p; }
  /* cônico: corte da ficha 2019, p. 7 (em escala nas duas direções) */
  function raloConico(o) {
    var H = F(), nv = o.nivel || 0, m = H.Bruta(), n = nv === 0 ? 48 : nv === 1 ? 32 : 16, A = o.alt, R = o.boca / 2, E = o.ext / 2, d = o.d / 2, yl = -A + o.bolsa, b = E * 0.672, lz = o.posta ? 0.04 : 0.25;   /* na foto montada a aba tem o tom da grelha; o fio de luz é só na fresta */
    var sec = nv === 2 ? [[R, 0], [E, 0], [E, -5.9], [E * 0.897, -5.9], [b, -A], [d, -A], [d, yl], [d - 1, yl], [d - 1, yl + 2], [d + 2.4, yl + 2], [d + 2.4, -A + 2.3], [b - 2, -A + 2.3], [E * 0.87, -7.6], [R, -4.4]]
      : [[R + 0.3, 0, lz], [E - 0.5, 0, lz], [E, -0.5, 0.15], [E, -5.3], [E - 0.6, -5.9], [E * 0.93, -6.1, -0.3], [E * 0.897, -7, -0.25], [b + 1.2, -A + 3.2], [b + 0.1, -A + 1], [b - 2.2, -A], [d + 4.8, -A], [d + 2.2, -A + 0.1], [d + 2.1, -A + 8.4, -0.3], [d, -A + 8.6, -0.4], [d, yl, -0.5], [d - 1, yl, 0.1],
        [d - 1, yl + 2.2, 0.25], [d + 1.8, yl + 2.4, 0.2], [d + 2.4, yl + 1.8], [d + 2.4, -A + 11, -0.1], [d + 4.7, -A + 10.7, 0.1], [d + 5.2, -A + 10], [d + 5.2, -A + 3, -0.3], [d + 5.8, -A + 2.3, -0.3], [b - 3.4, -A + 2.3, -0.2], [b - 1.6, -A + 3.4], [E * 0.868, -8, 0.1], [E * 0.872, -4.9, 0.2], [E * 0.88, -4.4, 0.1], [R, -4.4, -0.3], [R, -0.3]];
    if (o.posta && nv < 2) sec = sec.slice(0, -2).concat(FRESTA(R, 0, 4.4));
    torno(m, sec, n);
    /* BOCAL de saída: a foto da peça montada mostra o cilindro embaixo do cone; os dois desenhos cotados (catálogo 2016 p. 48 e ficha 2019 p. 7) param no fundo do corpo, em A = 37, com a bolsa de d por
       dentro. Fica como ponta encaixada nessa bolsa: diâmetro = d menos a folga (o tubo de d do projeto, que começa na boca, cobre o bocal), comprimento = PROPORÇÃO da foto, sem cota.
       ⚠ é parte separada e acessória: a altura da peça e a boca de saída continuam em A. */
    var bc = null; if (o.bocal) { var re = d - 0.35, ri = d - 2.1, yb = -A - o.bocal; bc = H.Bruta(); torno(bc, nv === 2 ? [[re, yl], [re, yb], [ri, yb], [ri, yl]] : [[ri, yl], [re, yl], [re, -A + 0.4, -0.5], [re, -A - 1.2, -0.15], [re, yb + 0.8], [re - 0.8, yb, 0.15], [ri, yb, 0.1]], n); }
    return { corpo: m, bocal: bc };
  }
  /* cilíndrico: corte do catálogo 2016, p. 42; o sino por cima do tubo aparece na foto (o corte cotado mostra o corpo sem ele) */
  function raloCilindrico(o) {
    var H = F(), nv = o.nivel || 0, m = H.Bruta(), s = H.Bruta(), n = nv === 0 ? 64 : nv === 1 ? 32 : 16, A = o.alt, R = o.boca / 2, K = o.colar / 2, E = o.ext / 2, d = o.d / 2, yl = -A + o.bolsa, yc = -A * 0.355, ei = E - 2.6;
    torno(m, nv === 2 ? [[R, 0], [K, 0], [K, yc], [E, yc], [E, -A], [d, -A], [d, yl], [d - 1.2, yl], [d - 1.2, yl + 2.2], [d + 1.9, yl + 2.2], [d + 1.9, -A + 3], [ei, -A + 3], [ei, yc + 3], [R, yc + 4]]
      : [[R + 0.4, 0, 0.2], [K - 0.5, 0, 0.25], [K, -0.5, 0.15], [K, yc + 0.5], [K - 0.6, yc, -0.05], [E + 0.4, yc - 0.3, -0.35], [E, yc - 1.2, -0.25], [E, -A + 4.2], [E - 1.2, -A + 1.3], [E - 4.2, -A], [d + 4.7, -A], [d + 4.6, -A + 5, -0.3], [d, -A + 5.2, -0.4], [d, yl, -0.5], [d - 1.2, yl], [d - 1.2, yl + 2.2, 0.2], [d + 1.9, yl + 2.2, 0.2],
        [d + 1.9, -A + 6.4, -0.2], [d + 5.8, -A + 5.8, 0.1], [d + 6.6, -A + 5], [d + 6.8, -A + 3.4, -0.3], [ei - 3.4, -A + 3, -0.3], [ei - 0.9, -A + 4], [ei, -A + 6.4], [ei, yc + 3.4, 0.1], [R, yc + 4, 0.1], [R, -0.4]], n);
    if (nv < 2) {   /* sino: saia, cúpula e o disco da pega, com folga em volta do tubo */
      var r = R * 0.655, yt = -8.2, ns = nv === 0 ? 48 : 24;
torno(s, [[r, -A + 9], [r, yt - 17], [r - 0.7, yt - 12.5], [r - 2.6, yt - 8.4], [r - 6, yt - 4.8], [r - 10.6, yt - 2], [r * 0.45, yt - 0.4, -0.25], [r * 0.43, yt + 1.7, 0.1], [r * 0.4, yt + 2.2, 0.2], [0.01, yt + 2.2], [0.01, yt - 1.6], [r * 0.6, yt - 3.6], [r - 8, yt - 6.4], [r - 4.4, yt - 10], [r - 2.4, yt - 15], [r - 2.2, -A + 9]], ns);
    }
    return { corpo: m, sino: s };
  }
  /* bolsa ou ponta redonda ao longo de um eixo horizontal, com o pé acompanhando a parede cilíndrica de raio Rp (0 = parede plana) */
  function bocaLateral(m, eixo, c, sec, n, Rp) {
    var H = F(), j, u = [-eixo[2], 0, eixo[0]]; m.luz = true;
    var an = sec.map(function (q) { var p = [], a, v, w, s; for (j = 0; j < n; j++) { a = TAU * j / n; v = Math.cos(a) * q[1]; w = Math.sin(a) * q[1]; s = q[0]; if (Rp && q[3]) s -= q[3] * (Rp - Math.sqrt(Math.max(1, Rp * Rp - v * v))); p.push([c[0] + eixo[0] * s + u[0] * v, c[1] + w, c[2] + eixo[2] * s + u[2] * v, q[2] || 0]); } return p; });
    H.loft(m, an, { volta: true });
  }
  /* quadrado: corte da ficha 2019, p. 7; o joelho de dentro (a boca de saída vira para o fundo) também está no corte */
  function raloQuadrado(o) {
    var H = F(), nv = o.nivel || 0, m = H.Bruta(), s = H.Bruta(), A = o.alt, E = o.borda / 2, B = o.boca / 2, L = o.ext / 2, r = o.d / 2, n = nv === 0 ? 40 : nv === 1 ? 20 : 12, y = o.ys, xp = L + o.saliencia, W = Obra(m), nq = nv === 0 ? 64 : 24, ab = 7.9;
    var be = borda(false, E, nq, null, 4.5), bl = borda(false, L, nq, null, 4), bb = borda(false, B, nq, null, 2.6);
    /* casca aberta em cima: borda, corpo e fundo por fora; encaixe, parede e fundo por dentro */
    H.abrir(m);
    var t0 = W.anel(be(0.5), 0, 0.25), fora = [t0].concat(nv < 2 ? [W.anel(be(0), -0.6, 0.15), W.anel(be(0), -ab + 0.6), W.anel(be(0.6), -ab, -0.05)] : [W.anel(be(0), -ab)], [W.anel(bl(-0.2), -ab, -0.35), W.anel(bl(0), -ab - 1, -0.25), W.anel(bl(0), -A + 1.8)], nv < 2 ? [W.anel(bl(0.5), -A + 0.5)] : [], [W.anel(bl(1.8), -A)]);
    W.tampo(W.volta(fora), -A, false);
    var d0 = W.anel(bb(-0.3), 0, 0.2); W.faixa(t0, d0, true);
    var dentro = W.volta([d0, W.anel(bb(0), -0.3), W.anel(bb(0), -4.9, -0.25), W.anel(bl(2.6), -4.9, 0.2), W.anel(bl(2.9), -5.3), W.anel(bl(2.9), -A + 4, -0.2), W.anel(bl(4.4), -A + 2.4, -0.25)], true); W.tampo(dentro, -A + 2.4, true); H.fechar(m);
    /* saída: gola larga na parede, corpo levemente cônico e o chanfro de entrada na ponta. O furo passa pela parede: por dentro a boca é o joelho */
    var g = xp - L;
    bocaLateral(s, [1, 0, 0], [L, y, 0], nv === 2 ? [[g, r], [-1, r + 1.6], [-1, r - 2.2], [g, r - 2.2]]
      : [[g, r - 1.1, 0.25], [g - 2.6, r - 0.1, 0.05], [g * 0.36, r + 0.5], [g * 0.2, r + 1.1, -0.1], [g * 0.08, r + 2.4, -0.2], [-0.6, r + 3.8, -0.25], [-2.4, r + 0.6], [-2.4, r - 2.2, -0.4], [g * 0.4, r - 2.2, -0.2], [g, r - 2.2, 0.1]], n, 0);
    if (nv < 2) {   /* joelho de dentro, aberto para o fundo */
      var py = -A + 4.4, Rc = y - py, rj = Math.min(r - 0.4, Rc - 0.3), px = L - 3.4, jo = [], ji = [], i, a, ns = nv === 0 ? 6 : 3;
      function an(a, rr) { var p = [], j, t; for (j = 0; j < n; j++) { t = TAU * j / n; var q = Rc + rr * Math.sin(t); p.push([px - q * Math.sin(a), py + q * Math.cos(a), rr * Math.cos(t)]); } return p; }
      for (i = 0; i <= ns; i++) { a = PI / 2 * i / ns; jo.push(an(a, rj)); ji.push(an(a, rj - 2)); }
      H.loft(s, jo.concat(ji.reverse()), { volta: true });
    }
    return { corpo: m, saida: s };
  }
  /* contorno em D: corda vertical em x = xc e meia elipse para +X */
  function emD(xc, xr, zc, n) { var p = [], i, a; for (i = 0; i <= n; i++) { a = -PI / 2 + PI * i / n; p.push([xc + (xr - xc) * Math.cos(a), zc * Math.sin(a)]); } return p; }
  /* saída articulada: corte da ficha 2019, p. 7, e a planta do catálogo 2016, p. 48. O corpo é meia taça (em D) com a parede plana onde o joelho gira.
     ⚠ D = 101,6 é o ENCAIXE por dentro (o corpo recebe o porta-grelha de 107, desenhado em escala no corte): por fora a peça mede 107, não 101,6 */
  function raloArticulado(o) {
    var H = F(), nv = o.nivel || 0, m = H.Bruta(), c = H.Bruta(), D = o.boca / 2, Re = D + 2.2, y1 = -(o.aba + 0.2), yc = -o.colar, yh = -o.corpo, xs = o.x, yb = -o.alt + o.bolsa, d = o.d / 2, n = nv === 0 ? 48 : nv === 1 ? 32 : 24, nd = nv === 0 ? 18 : nv === 1 ? 10 : 6, W = Obra(m), xc = -14, i;
    H.abrir(m);
    /* a parede plana fecha em bico para baixo (na foto as beiradas dela correm em diagonal até perto do joelho), com o canto de baixo arredondado */
    function em(k, dd, y, l) { var xr = Re - 1 - dd + (22 - (Re - 1)) * k, z = 50 - dd - 27 * k - Math.max(0, k - 0.84) * 44; return W.anel(emD(xc + dd, xr, z, nd), y, l); }
    var c0 = W.anel(circulo(Re, n), y1, 0.1), c1 = W.anel(circulo(Re, n), yc + 0.6), c2 = W.anel(circulo(Re - 0.6, n), yc); W.volta([c0, c1, c2]);
    var h0 = em(0, 0, yc, -0.3), H0 = yh - yc; W.regiao(c2, [h0], false, "ab" + nv);
    var L = [h0]; [[0.04, 0.04], [0.5, 0.52], [0.86, 0.9]].forEach(function (q) { if (nv < 2 || q[0] === 0.5) L.push(em(q[0], 0, yc + H0 * q[1])); }); L.push(em(0.96, 0.4, yh + 1.6), em(1, 3, yh)); W.tampo(W.volta(L), yh, false);
    var b0 = W.anel(circulo(D, n), y1, 0.1), b1 = W.anel(circulo(D, n), yc + 2.4, -0.3); W.faixa(c0, b0, true); W.faixa(b0, b1, true);
    var i0 = em(0, 2.2, yc + 2.4, 0.1); W.regiao(b1, [i0], true, "ac" + nv); var Li = [i0]; if (nv < 2) Li.push(em(0.5, 2.2, yc + H0 * 0.52)); Li.push(em(0.9, 2.2, yh + 5), em(0.98, 5, yh + 2.4, -0.2)); W.tampo(W.volta(Li, true), yh + 2.4, true); H.fechar(m);
    if (nv === 0) prisma(m, [[-34, -13], [-30, -17], [-11, -17], [-7, -13], [-7, 13], [-11, 17], [-30, 17], [-34, 13]], yc + 1, yc + 13, 1.6);   /* o alojamento do joelho, que sobe por dentro do corpo (na foto do corpo aparece como um bloco) */
    /* joelho: nasce na parede plana, vira para baixo e termina na bolsa DN 40 (a ponta está no conector). O friso é a junta que gira */
    var ye = -45, Rb = Math.min(19.6, -xs - 16), re = d + 0.9, ri = d - 1.6, k, np = nv === 0 ? 7 : nv === 1 ? 4 : 2, nj = nv === 0 ? 32 : nv === 1 ? 18 : 10, passos = [[xc + 2, ye, 0], [xs + Rb, ye, 0]];
    ye = -Math.min(45, o.alt - o.bolsa - Rb - 1.5); passos = [[xc + 2, ye, 0]];
    for (k = 0; k <= np; k++) { var a = PI / 2 * k / np; passos.push([xs + Rb - Rb * Math.sin(a), ye - Rb + Rb * Math.cos(a), a]); }
    passos.push([xs, yb + 1.2, PI / 2]);
    function an(q, r, l, dy) { var p = [], j, t; for (j = 0; j < nj; j++) { t = TAU * j / nj; var u = Math.sin(t) * r; p.push([q[0] - Math.sin(q[2]) * u, q[1] + Math.cos(q[2]) * u - (dy || 0), Math.cos(t) * r, l || 0]); } return p; }
    var P0 = [xs, 0, PI / 2], fo = [], dn = [], yp = -o.alt; c.luz = true;
    if (nv === 0) fo.push(an([xc + 1, ye, 0], re + 2.6, -0.1), an([xc - 2.4, ye, 0], re + 2.6, 0.15), an([xc - 3, ye, 0], re, -0.3));   /* a gola do alojamento, encostada na parede do corpo */
    passos.forEach(function (q, z) { if (!(nv === 0 && z === 0)) fo.push(an(q, re)); dn.push(an(q, ri)); });
    function em2(y, r, l) { return an([P0[0], y, P0[2]], r, l); }
    if (nv < 2) fo.push(em2(yb + 1, re, -0.3), em2(yb + 0.7, d + 2.5, 0.2), em2(yb - 0.8, d + 2.5, 0.1), em2(yb - 1.1, d + 2.2, -0.15), em2(yp + 0.5, d + 2.2), em2(yp, d + 1.7, 0.2)); else fo.push(em2(yb, d + 2.2), em2(yp, d + 2.2));
    dn = [em2(yp, d + 0.4, 0.2), em2(yb, d, -0.4), em2(yb, ri, -0.3)].concat(dn.reverse());
    H.loft(c, fo.concat(dn), { volta: true });
    return { corpo: m, curva: c };
  }

  /* ================================================================== CAIXA SIFONADA GIRAFÁCIL: corte da ficha 2019, p. 6
   * corpo de cima (gira) com as cinco entradas, a faixa da trava rente a ele (como na foto; o desenho, sem escala entre as bitolas, a mostra saliente), o corpo de baixo mais estreito com a bolsa de saída; por dentro a chicana, o sifão com a alça e o tubo do fecho.
   * As entradas saem de fábrica FECHADAS pela parede do corpo (abrem-se na obra): por isso não são furo. o.saida / o.entradas = pontas e eixos dos conectores da família */
  function girafacil(o) {
    var H = F(), nv = o.nivel || 0, k = o.diam / 101.6, R = o.diam / 2, Re = R + 3, Ht = o.alt, yT = -Ht * 0.458, yt = yT - 9 * Math.min(1.2, k), Rb = R * 0.921, n = nv === 0 ? 54 : nv === 1 ? 32 : 16, co = H.Bruta(), sa = H.Bruta(), en = H.Bruta(), si = H.Bruta();
    if (o.saida.y + o.d1 / 2 + 8 > yt) yt = Math.min(yT - 5, o.saida.y + o.d1 / 2 + 8);
    var y1 = -(o.topo || 0);
    torno(co, nv === 2 ? [[R, y1], [Re, y1], [Re, yt], [Rb, yt], [Rb, -Ht], [0.01, -Ht], [0.01, -Ht + 3], [Rb - 3, -Ht + 3], [Rb - 3, yt], [R, yT]]
      : [[R + 0.3, y1, 0.2], [Re - 0.4, y1, 0.2], [Re, y1 - 0.4, 0.1], [Re, yt + 5.4], [Re + 0.6, yt + 4.9, 0.25], [Re + 0.6, yt + 0.8], [Re, yt + 0.1, -0.05], [Rb + 1.4, yt, -0.35], [Rb, yt - 1.4, -0.3], [Rb, -Ht + 4.4], [Rb - 1.2, -Ht + 1.3], [Rb - 4.2, -Ht], [0.01, -Ht], [0.01, -Ht + 3], [Rb - 5.6, -Ht + 3, -0.2], [Rb - 3, -Ht + 5.6], [Rb - 3, yt, -0.1], [R - 0.4, yT - 0.6, 0.1], [R, yT + 1], [R, y1 - 0.3]], n);
    /* bolsa de saída: lábio, colar com o canal do anel (a foto mostra o canal vazio) e o tubo, levemente cônico, que entra direto no corpo de baixo */
    var S = o.saida, L = S.r - Rb, r = o.d1 / 2, ns = nv === 0 ? 40 : nv === 1 ? 22 : 12, kc = Math.min(1.25, k), rc = Math.min(r + 7, Ht + S.y), ex = [S.eixo[0], 0, S.eixo[2]], cb = [ex[0] * Rb, S.y, ex[2] * Rb];
    bocaLateral(sa, ex, cb, nv === 2 ? [[L, r + 2.6], [L - 18, rc], [L - 20, r + 2.8], [-2, r + 2.8, 0, 1], [-2, r - 1, 0, 1], [L, r]]
      : [[L, r + 1.2, 0.3], [L - 0.6, r + 2.4, 0.15], [L - 4.2, r + 2.8, -0.05], [L - 5, rc - 0.6, 0.15], [L - 6.4, rc], [L - 17, rc], [L - 18.4, rc - 0.6, 0.1], [L - 19.2, r + 2.9, -0.2], [L * 0.4, r + 3.1], [0.4, r + 4.2 * kc, -0.15, 1], [-1.4, r + 4.4 * kc, -0.2, 1], [-2.6, r + 3, 0, 1], [-2.6, r - 1.6, -0.6, 1], [L * 0.3, r - 1.6, -0.5], [L * 0.3 + 0.6, r, -0.3], [L - 18, r, -0.2], [L - 17, rc - 2.4, -0.4], [L - 6.8, rc - 2.4, -0.4], [L - 5.6, r, -0.05], [L - 0.8, r + 0.3, 0.2]], ns, Rb);
    /* entradas: tubo curto levemente cônico, gola na parede; o fundo é a parede do corpo */
    var r2 = o.d2 / 2, ne = nv === 0 ? 28 : nv === 1 ? 16 : 8;
    o.entradas.forEach(function (E) {
      var g = E.r - Re, e2 = [E.eixo[0], 0, E.eixo[2]], c2 = [e2[0] * Re, E.y, e2[2] * Re];
      bocaLateral(en, e2, c2, nv === 2 ? [[g, r2 + 2.2], [-3, r2 + 2.8, 0, 1], [-3, r2, 0, 1], [g, r2]]
        : [[g, r2 + 1.7, 0.3], [g - 0.6, r2 + 2.3, 0.1], [g * 0.4, r2 + 2.5], [g * 0.14, r2 + 3.4, -0.1, 0.8], [-0.5, r2 + 5.4, -0.2, 1], [-2.4, r2 + 2.4, 0, 1], [-2.4, r2 - 0.4, -0.3, 1], [0.2, r2 - 0.4, -0.35, 1], [g * 0.5, r2, -0.1], [g, r2 + 0.3, 0.25]], ne, Re);
      /* a tampinha que o instalador corta: disco no fundo do tubo. Sem ela o fundo era a parede do corpo, que não tem vértice ali dentro, e a boca aparecia clara, sem sombra */
      if (nv < 2) tornoEixo(en, [[0.01, 0.5, -0.1], [r2 * 0.62, 0.5, -0.12], [r2 - 0.6, 0.5, -0.25], [0.01, -1]], nv ? 8 : 12, c2, e2);
    });
    if (nv === 0) {   /* por dentro: a chicana que segura a água, o sifão (tampa em D com o tubo que desce até perto do fundo) e a alça de puxar */
      var a = -9.2 * k, x1 = 9.6 * k, rr = Rb - 4.4, F0 = -Ht + 3, yS = yT + 4, W = Obra(si), i, z = Math.sqrt(Rb * Rb - a * a) - 3.2; caixinha(si, [[a - 1.3, -z], [a + 1.3, -z], [a + 1.3, z], [a - 1.3, z]], F0 - 0.5, F0 + 65 * Math.min(1, k));
      function planta(q) { var p = [], t0 = Math.acos((x1 - q) / (rr - q)), j; for (j = 0; j <= 18; j++) { t = t0 + (TAU - 2 * t0) * j / 18; p.push([(rr - q) * Math.cos(t), (rr - q) * Math.sin(t)]); } return p; } var t;
      var yb = function (x) { return x > x1 - 4 ? F0 + 10 : yT - 14 * k; }, yc = function (x) { return yS - 0.05 * (x + rr); };
      H.abrir(si); var o0 = W.anel(planta(1.2), yc, 0.1), o1 = W.anel(planta(0), function (x) { return yc(x) - 1.2; }), o2 = W.anel(planta(0), function (x) { return yb(x); }), i2 = W.anel(planta(2.6), function (x) { return yb(x + 2.6); }), i1 = W.anel(planta(2.6), function (x) { return yc(x) - 2.6; });
      W.regiao(o0, [], true); W.volta([o0, o1, o2]); W.faixa(o2, i2); W.faixa(i2, i1); W.regiao(i1, [], false); H.fechar(si);
      var al = [], xa = -26 * k, xb = -6 * k, q, u; for (i = 0; i <= 8; i++) { u = PI * i / 8; q = [(xa + xb) / 2 - (xb - xa) / 2 * Math.cos(u) * (1 - 0.12 * Math.sin(u)), yS + 15 * Math.pow(Math.sin(u), 0.6), 0]; var nx = -Math.cos(u), ny = Math.sin(u), p = []; [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (w) { p.push([q[0] + nx * 1.3 * w[0], q[1] - 0.8 + ny * 1.3 * w[0], w[1] * 6]); }); al.push(p); }
      H.loft(si, al);
    } else caixinha(si, [[-9.2 * k - 1.3, -R * 0.6], [-9.2 * k + 1.3, -R * 0.6], [-9.2 * k + 1.3, R * 0.6], [-9.2 * k - 1.3, R * 0.6]], -Ht + 2.5, -Ht + 68 * Math.min(1, k));   /* de longe fica só a chicana: a parte precisa existir em todos os níveis */
    return { corpo: co, saida: sa, entradas: en, sifao: si };
  }

  /* ================================================================== ACESSÓRIOS */
  /* antiespuma: corte e planta da ficha 2019, p. 10.
     ⚠ B = 6,3 é o número impresso nos dois catálogos, mas o desenho em escala e a foto mostram o disco com 15,6 mm de altura: a malha segue o desenho, a altura total H é a cota */
  /* um lobo da placa (os outros a 90°), lido da foto retificada: borda de fora concêntrica com o aro, braços finos da cruz, canto de saída bem mais aberto que o de entrada */
  function petala(Ro, g, n) {
    var p = [], i, a, c = [[-g, -g, 6, 6], [-g, -Ro, 12.5, 12.5], [-Ro, -g, 5, 5]], w0, w1;
    function bez(A, C, B, m) { for (var q = 0; q <= m; q++) { var u = q / m; p.push([A[0] * (1 - u) * (1 - u) + 2 * C[0] * u * (1 - u) + B[0] * u * u, A[1] * (1 - u) * (1 - u) + 2 * C[1] * u * (1 - u) + B[1] * u * u]); } }
    function arco(w) { return [-Ro * Math.sin(w), -Ro * Math.cos(w)]; }   /* w = 0 em −z, 90° em −x */
    w0 = 12.5 / Ro; w1 = PI / 2 - 5.5 / Ro;
    bez([-g - 6, -g], c[0], [-g, -g - 6], n); bez([-g, -Ro + 12.5], [-g - 0.4, -Ro + 0.8], arco(w0), n + 1);
    for (i = 1; i < 2 * n; i++) { a = w0 + (w1 - w0) * i / (2 * n); p.push(arco(a)); }
    bez(arco(w1), [-Ro + 0.4, -g - 0.2], [-Ro + 5, -g], n); return p;
  }
  function antiespuma(o) {
    var H = F(), nv = o.nivel || 0, k = o.diam / 91, R = o.diam / 2, n = nv === 0 ? 56 : nv === 1 ? 28 : 14, ar = H.Bruta(), pl = H.Bruta(), bi = H.Bruta(), Ht = o.alt, hd = 15.6, yt = -1.4, yf = -7.6 /* na foto o fundo dos lobos fica a uns 6 mm da face; a saia da placa é que desce até embaixo do aro */, W = Obra(pl), rg = 41 * k, cima = [], q;
    torno(ar, nv === 2 ? [[rg, 0], [R, 0], [R - 2.8, -10.6], [rg - 1, -10.6], [rg - 1, -hd], [rg - 3, -hd]] : [[rg + 0.2, -0.3, 0.1], [R - 0.8, 0, 0.35], [R, -0.8, 0.3], [R - 1.4, -9.8], [R - 2, -10.6, -0.1], [rg + 0.4, -10.8, -0.3], [rg - 0.6, -hd + 0.8], [rg - 1.4, -hd], [rg - 6, -hd], [rg - 6, -hd + 1.6], [rg - 1.6, -hd + 1.6], [rg, -6]], n);
    if (nv < 2) for (q = 0; q < 8; q++) { var a8 = TAU * q / 8, c8 = Math.cos(a8), s8 = Math.sin(a8); caixinha(ar, [[-1, -1.9], [1, -2.5], [1, 2.5], [-1, 1.9]].map(function (z) { var r = rg - 1.3 + z[0] * 1.9; return [r * c8 - z[1] * s8, r * s8 + z[1] * c8]; }), -2, -0.2); }
    H.abrir(pl);
    var P = petala(rg - 4.5, 1.5, nv === 0 ? 5 : nv === 1 ? 3 : 1);
    function gira(p, i) { return p.map(function (z) { var c = [1, 0, -1, 0][i], s = [0, 1, 0, -1][i]; return [z[0] * c - z[1] * s, z[0] * s + z[1] * c]; }); }
    function encolhe(p, d) { var c = [0, 0]; p.forEach(function (z) { c[0] += z[0] / p.length; c[1] += z[1] / p.length; }); return p.map(function (z) { var x = z[0] - c[0], w = z[1] - c[1], L = Math.sqrt(x * x + w * w); return [c[0] + x * (1 - d / L), c[1] + w * (1 - d / L)]; }); }
    var bordaT = W.anel(circulo(rg, n), yt, 0.1), fundos = [], i;
    for (i = 0; i < 4; i++) { var p0 = gira(P, i), a = W.anel(p0, yt, 0.35), b = W.volta([a, W.anel(encolhe(p0, 0.5), yt - 0.6), W.anel(encolhe(p0, 0.9), yf + 0.8), W.anel(encolhe(p0, 1.5), yf, -0.15)], true); cima.push(a); fundos.push([b, encolhe(p0, 1.5)]); }
    var baixo = [];
    fundos.forEach(function (f, j) {
      var fs = [];
      if (j > 1 && nv < 2) [[1.5, 0.75], [0.5, 1.75], [1.5, 1.75], [2.5, 1.75], [0.5, 2.75], [1.5, 2.75], [2.5, 2.75], [0.5, 3.75], [1.5, 3.75], [0.5, 4.75]].forEach(function (g) {   /* grade de quadrados de 5 mm a cada 6,2 */
        var cx = (j === 2 ? 1 : -1) * (g[0] * 6.2 + 1.9) * k, cz = g[1] * 6.2 * k, l = 2.4 * k, sq = [[cx - l, cz - l], [cx + l, cz - l], [cx + l, cz + l], [cx - l, cz + l]];
        if (!sq.every(function (z) { return dentroDe(f[1], z, 0.5); })) return;
        var u = W.anel(sq, yf, 0.2), w = W.anel(sq, yf - 1.6); W.faixa(u, w, true); fs.push(u); baixo.push(w);
      });
      if (fs.length) W.regiao(f[0], fs, true, "ae" + j + nv + "|" + (k > 1.2 ? 2 : 1)); else W.regiao(f[0], [], true, "ae" + j + nv);
    });
    W.regiao(bordaT, cima, true, "at" + nv); var bx = W.volta([bordaT, W.anel(circulo(rg, n), yf - 1.6)]); W.regiao(bx, baixo, false, "ab" + nv + baixo.length); H.fechar(pl);
    if (nv < 2) { var ov = []; for (i = 0; i < 24; i++) { var t = TAU * i / 24; ov.push([18 * Math.cos(t) * k, (-17 + 16.5 * Math.sin(t)) * k]); } prisma(pl, ov, yf - 0.5, yf + 3, 1.4); }
    torno(pl, [[rg - 2.2, yf - 1], [rg - 0.1, yf - 1], [rg - 0.1, -hd + 0.4], [rg - 2.2, -hd + 0.4]], n);   /* a pastilha oval que passa por baixo da divisória */
    /* bico: gargalo largo que achata até a fenda de baixo (L de largura, 3,5 mm de folga), fora do centro, do lado da grade */
    var cz = 13 * k, m2 = o.larg / 2, nb = nv === 0 ? 40 : nv === 1 ? 20 : 12, kg = Math.min(1, k); function sup(y, a, b, l) { var p = [], j; for (j = 0; j < nb; j++) { var t = TAU * j / nb, c = Math.cos(t), s = Math.sin(t); p.push([a * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 0.62), y, cz + b * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 0.62), l || 0]); } return p; }
    var a0 = 34.5 * kg, z0 = 14.7; if (a0 > rg - 6) a0 = rg - 6; bi.luz = true;
    var fb = [[yf - 1.2, a0, z0, 0], [-29.4, a0, z0, 0], [-30.4, a0 - 0.6, z0 - 0.6, 0.3], [-33, a0 - 2.4, z0 - 2.8, 0], [-38, a0 - 6.2, z0 - 7, 0], [-44, m2 + 1, z0 - 10, 0], [-52, m2, 3, 0], [-Ht, m2, 1.75, 0.25]];
    var di = fb.map(function (z) { return [z[0], z[1] - 1.5, Math.max(0.8, z[2] - 1.5), -0.3]; }).reverse(); if (nv === 2) { fb = [fb[0], fb[1], fb[5], fb[7]]; di = [di[0], di[2], di[6], di[7]]; }
    H.loft(bi, fb.concat(di).map(function (z) { return sup(z[0], z[1], z[2], z[3]); }), { volta: true });
    return { aro: ar, placa: pl, bico: bi };
  }
  function dentroDe(p, q, folga) { var i, s = area(p) > 0 ? 1 : -1; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], x = b[0] - a[0], z = b[1] - a[1], L = Math.sqrt(x * x + z * z); if (L < 1e-9) continue; if (s * (x * (q[1] - a[1]) - z * (q[0] - a[0])) / L < folga) return false; } return true; }

  /* anti-infiltração: corte da ficha 2019, p. 10, planta do catálogo 2016, p. 49. y = 0 no encontro da aba com o anel; a aba SOBE para fora (o cone que recebe a manta) */
  function antiInfiltracao(o) {
    var H = F(), nv = o.nivel || 0, co = H.Bruta(), cz = H.Bruta(), n = nv === 0 ? 72 : nv === 1 ? 36 : 18, Rb = o.bolsa / 2, Rx = Rb + 2.3, R = o.ext / 2, Ra = o.aba / 2, E = o.acima, yb = -(o.ct - o.acima), i, j, s1 = Rx + (Ra - Rx) * 0.24;
    torno(co, nv === 2 ? [[Rb, E], [Rx, E], [Rx, 4], [Ra, E - 8.4], [Ra, E - 10], [Rx, 0], [R, 0], [R, yb], [R - 2.2, yb], [R - 2.2, 0], [Rb, 4]]
      : [[Rb + 0.3, E, 0.2], [Rx - 0.4, E, 0.25], [Rx, E - 0.4, 0.1], [Rx, 5.4, -0.3], [Rx + 1, 4.8, -0.2], [Rx + 5, 4.8 + (E - 19) * 5 / (s1 - Rx) * 0.8], [s1, E - 14.2, 0.1], [s1 + 12, E - 14.2 + 5.8 * 12 / (Ra - 0.8 - s1)], [Ra - 0.8, E - 8.4, 0.05], [Ra, E - 8.9, 0.25], [Ra, E - 10], [s1, E - 16.2], [Rx + 1, 0.4], [R, 0, -0.2], [R, yb + 0.5], [R - 0.5, yb], [R - 2.2, yb], [R - 2.2, -4.2, -0.1], [R - 5, -4, 0], [R - 5, 6.6, 0.1], [R - 4.6, 7, 0.25], [Rb, 7.2, -0.2], [Rb, E - 0.3]], n);
    if (nv < 2) {
      for (i = 0; i < 8; i++) {   /* oito ressaltos em volta do anel, na aba */
        var a = TAU * i / 8, c = Math.cos(a), s = Math.sin(a), r0 = Rx + 13; caixinha(co, [[r0 - 1, -5], [r0 + 1, -5], [r0 + 1, 5], [r0 - 1, 5]].map(function (z) { return [z[0] * c - z[1] * s, z[0] * s + z[1] * c]; }), E - 14.5, E - 11.6);
      }
      if (nv === 0) for (i = 0; i < 4; i++) for (j = 0; j < 13; j++) {   /* ranhuras do anel: quatro grupos de treze frisos verticais, por fora */
        var g = PI / 4 + i * PI / 2 + (j - 6) * 0.052, cg = Math.cos(g), sg = Math.sin(g); caixinha(co, [[Rx - 0.4, -0.7], [Rx + 0.9, -0.5], [Rx + 0.9, 0.5], [Rx - 0.4, 0.7]].map(function (z) { return [z[0] * cg - z[1] * sg, z[0] * sg + z[1] * cg]; }), 4.6, E - 7);
      }
      /* trava preta: seis braços que descem do anel até o miolo, com o pino */
      var T = [[R - 3, 5, 4.2], [R - 6.5, 2.4, 4], [R - 11, -6, 3.2], [R - 17, -10.6, 2.8], [R * 0.4, -11.6, 3.8], [R * 0.2, -11.8, 6]];
      for (i = 0; i < 6; i++) { a = TAU * i / 6 + PI / 6; c = Math.cos(a); s = Math.sin(a); H.loft(cz, T.map(function (t, z) { var p = T[Math.max(0, z - 1)], q = T[Math.min(5, z + 1)], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L, ny = dx / L, e = 0.9; if (ny > 0) { nx = -nx; ny = -ny; } return [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(function (w) { var r = t[0] + nx * e * w[0], y = t[1] + ny * e * w[0], l = t[2] * w[1]; return [r * c - l * s, y, r * s + l * c]; }); })); }
      torno(cz, [[R * 0.3, -11, 0.2], [R * 0.3, -12.8], [0.01, -12.8], [0.01, -8.4], [1.8, -8.4, 0.2], [1.9, -10.8, -0.3]], nv === 0 ? 24 : 12);
    } else torno(cz, [[R * 0.3, -11], [R * 0.3, -12.8], [0.01, -12.8], [0.01, -11]], 8);   /* de longe, só o miolo da trava */
    return { corpo: co, cruz: cz };
  }

  /* luva com fixadores: corte da ficha 2019, p. 10, e a foto. y = 0 no plano dos olhais; o batente fica a h2 dele */
  function luvaFixadores(o) {
    var H = F(), nv = o.nivel || 0, co = H.Bruta(), or = H.Bruta(), n = nv === 0 ? 64 : nv === 1 ? 32 : 16, R = o.diam / 2, Ht = o.alt, h2 = o.h2, Re = R + 3.4, i;
    torno(co, nv === 2 ? [[R, 0], [Re, 0], [Re, Ht], [R, Ht], [R, h2 + 1.2], [R - 2.4, h2 + 1.2], [R - 2.4, h2 - 1.2], [R, h2 - 1.2]]
      : [[R + 0.4, 0], [Re, 0], [Re, Ht - 0.7], [Re - 0.7, Ht, 0.25], [R + 0.5, Ht, 0.25], [R, Ht - 0.5, 0.1], [R, h2 + 1.3, -0.3], [R - 2, h2 + 1.3, 0.2], [R - 2.4, h2 + 0.9, 0.2], [R - 2.4, h2 - 1.1], [R, h2 - 1.3, -0.3], [R, 0.4]], n);
    for (i = 0; i < 4; i++) {
      var a = TAU * i / 4 + PI / 4, c = Math.cos(a), s = Math.sin(a), pos = function (p) { return p.map(function (z) { return [z[0] * c - z[1] * s, z[0] * s + z[1] * c]; }); };
      /* olhal: base larga na parede que afina em curva até a orelha redonda com o furo do prego */
      var W = Obra(or), meia = [[Math.sqrt(Re * Re - 484) - 0.8, 22], [Math.sqrt(Re * Re - 484) + 3.4, 15.4], [Re + 2.6, 10.4], [Re + 6.4, 7], [Re + 10, 5.6], [Re + 13.6, 5.4], [Re + 16.6, 4.2], [R + 22, 1.7]]; if (nv === 2) meia = [meia[0], meia[3], meia[7]];
      var cont = meia.map(function (z) { return [z[0], -z[1]]; }).concat(meia.slice().reverse()); cont = virado(cont); H.abrir(or);
      function sobe(x, z) { var q = Math.max(0, 1 - (Math.sqrt(x * x + z * z) - Re) / 8); return 2.9 + 5.5 * q * q; }   /* a orelha sobe em curva até a parede */
      var t0 = W.anel(pos(cont), sobe, 0.15), b0 = W.anel(pos(cont), 0), fs = [], fb = []; W.faixa(t0, b0);
      if (nv < 2) { var fu = pos(circulo(1.7, 8).map(function (z) { return [z[0] + R + 17.6, z[1]]; })), u = W.anel(fu, 2.9), w = W.anel(fu, 0); W.faixa(u, w, true); fs.push(u); fb.push(w); }
      W.regiao(t0, fs, true); W.regiao(b0, fb, false); H.fechar(or);
      if (nv < 2) { /* friso externo em quatro arcos, com a folga em cima de cada olhal */
        var yf = o.diam > 120 ? 24.4 : 14.5, arc = [], na = nv === 0 ? 10 : 5, j; for (j = 0; j <= na; j++) { var g = a + PI / 4 + (j / na - 0.5) * 1.08; arc.push([[Re - 0.5, yf - 1.1], [Re + 1.9, yf - 1.1], [Re + 1.9, yf + 1.1], [Re - 0.5, yf + 2.1]].map(function (z) { return [z[0] * Math.cos(g), z[1], z[0] * Math.sin(g)]; })); } H.loft(co, arc); }
    }
    return { corpo: co, orelhas: or };
  }

  function prolongamento(o) {
    var m = F().Bruta(), nv = o.nivel || 0, n = nv === 0 ? 72 : nv === 1 ? 32 : 16, R = o.ext / 2, e = o.parede, H = o.alt;
    torno(m, nv === 2 ? [[R - e, 0], [R, 0], [R, H], [R - e, H]] : [[R - e + 0.2, 0], [R - 0.2, 0], [R, 0.3], [R, H - 0.3], [R - 0.3, H, 0.25], [R - e + 0.3, H, 0.25], [R - e, H - 0.4, 0.05], [R - e, 0.3]], n); return { corpo: m };
  }
  /* adaptador do ralo linear: corte do catálogo 2016, p. 57: a tampa com saia, a bolsa DN 40 em cima e o batente dela logo abaixo da chapa */
  function adaptadorLinear(o) {
    var m = F().Bruta(), nv = o.nivel || 0, n = nv === 0 ? 72 : nv === 1 ? 32 : 16, R = o.diam / 2, r = o.d1 / 2, H = o.alt, yp = H - o.h1;
    torno(m, nv === 2 ? [[R - 2.6, 0], [R, 0], [R, yp], [r + 2.4, yp], [r + 2.4, H], [r, H], [r, yp - 2.6], [R - 2.6, yp - 2.6]]
      : [[R - 2.2, 0], [R - 0.4, 0], [R, 0.4], [R, yp - 0.8, 0.05], [R - 0.8, yp, 0.2], [r + 9, yp], [r + 3.4, yp, -0.25], [r + 2.5, yp + 0.8, -0.2], [r + 2.4, H - 0.6], [r + 1.9, H, 0.3], [r + 0.4, H, 0.3], [r, H - 0.5, 0.1], [r, yp - 3.4, -0.3], [r - 2, yp - 3.4, 0.2], [r - 2, yp - 5.4], [r + 2.4, yp - 5.4], [r + 2.4, yp - 2.6], [R - 3.4, yp - 2.6], [R - 2.6, yp - 3.4], [R - 2.6, 0.4]], n); return { corpo: m };
  }

  var HidRaloFoto = { grelha: grelha, portaGrelha: portaGrelha, raloConico: raloConico, raloCilindrico: raloCilindrico, raloQuadrado: raloQuadrado, raloArticulado: raloArticulado, girafacil: girafacil,
    antiespuma: antiespuma, antiInfiltracao: antiInfiltracao, luvaFixadores: luvaFixadores, prolongamento: prolongamento, adaptadorLinear: adaptadorLinear, _f: { triangular: triangular, circulo: circulo, fendas: fendas, borda: borda, ECOLOGICA: ECOLOGICA, REDONDA: REDONDA, INOX: INOX, ABRE: ABRE } };
  /* hid:geometria-fim */
  global.HidRaloFoto = HidRaloFoto;
  if (typeof module !== "undefined" && module.exports) module.exports = HidRaloFoto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
