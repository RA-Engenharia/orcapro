/* =====================================================================
 * hidcaixafoto.js (HidCaixaFoto) — CAIXAS DE GORDURA E DE INSPEÇÃO COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (27/12/2026): "ainda falta muito realismo aí nessas caixas de inspeção, caixa de gordura. Você tem a referência do catálogo,
 * você pode replicar o que está lá. Não está igual."
 * O que estava errado na malha antiga: a tampa era uma chapa alta apoiada em cima do porta-tampa, as aletas eram degraus soltos, as bocas eram
 * tampadas por um disco preto e o corpo era um tambor com costelas por fora. Na peça a tampa é EMBUTIDA na moldura, o corpo da gordura tem
 * REBAIXOS verticais (a planta do fundo é uma flor de cinco pétalas) e o da inspeção é uma cruz de quatro bocas com paredes côncavas entre elas.
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   Cota de ficha — chega por parâmetro, dos valores do TIPO da família: Ø do corpo, altura, lado da tampa e do porta-tampa, boca a boca.
 *   Proporção medida no desenho em escala e na foto da ficha: altura da moldura (31 dos 50 mm da tampa), aba de 16 mm, número de nervuras, colarinho,
 *   rebaixos (centro a 34° do eixo da boca DN 50), raio do fundo, placa em U das bocas da inspeção, espessura de parede. Estão em FORMA.
 *
 * ⚠ BOCAS: a ponta de cada bolsa cai no ponto que o gerador da família pede (o conector). Nada aqui decide posição de boca.
 *
 * Unidade: mm; y = 0 no topo da tampa, para cima positivo; X = eixo entrada→saída. Cada função enche malhas `HidPecaFoto.Bruta()`.
 *   HidCaixaFoto.tampa(o)     → { tampa, sulcos, porta }          HidCaixaFoto.gordura(o) → { corpo, bocais, aneis, furos, sifao, cesto }
 *   HidCaixaFoto.inspecao(o)  → { corpo, bocais, aneis, furos }   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, raio de arredondamento e segmentos de malha; nenhum valor de norma */
  var TAU = Math.PI * 2, PI = Math.PI;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function F() { return dep("HidPecaFoto", "./hidpecafoto.js"); }
  /* DETALHE: a miniatura e a folha são vistas de perto e pedem as bocas com 40 lados e todos os ressaltos; o 3D ao vivo usa a versão leve (até ~7 mil triângulos por
     caixa). Quem desenha a folha liga, gera e desliga (finally): é a mesma peça, só com mais lados. */
  var detalhe = false;
  function detalhar(fn) { var antes = detalhe; detalhe = true; try { return fn(); } finally { detalhe = antes; } }
  function suave(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  var FORMA = {
    parede: 3.5, moldura: 31, espMoldura: 3, espAba: 5, folgaTampa: 1.9, rebaixoTampa: 1, assento: 28,   /* porta-tampa: a altura de 31 é a "altura do porta-grelha" da ficha */
    sulcos: 12, raioSulcos: 149, passoSulco: 24.6, centroSulco: 3, ondaSulco: 6, periodoSulco: 290, faseSulco: 52, meioSulco: 1,   /* lidos na foto com a tampa retificada (as duas fotos dão a mesma curva) */
    entalhe: [7, 24, 2.4],   /* entalhe de abrir a tampa: do canto (mm), até onde, quanto entra */
    raioFundo: 18, conicidade: 2, rebaixoTopo: 14, rebaixoFundo: 19
  };

  /* ------------------------------------------------------------------ peças de apoio */
  /* contorno quadrado (meio lado h, canto rc) e o círculo com os MESMOS pontos: é o que liga a moldura quadrada ao colarinho redondo sem torcer a malha */
  function quadrado(h, rc, n, nCanto) {
    var p = [], k, i, a, c, s, x, z, q = h - rc;
    for (k = 0; k < 4; k++) {
      c = Math.round(Math.cos(k * PI / 2)); s = Math.round(Math.sin(k * PI / 2));
      for (i = 0; i <= nCanto; i++) { a = PI / 2 * i / nCanto; x = q + rc * Math.cos(a); z = q + rc * Math.sin(a); p.push([x * c - z * s, x * s + z * c]); }
      for (i = 1; i < n; i++) { x = q - 2 * q * i / n; z = h; p.push([x * c - z * s, x * s + z * c]); }
    }
    return p;
  }
  function circulo(R, ref) { return ref.map(function (q) { var L = Math.sqrt(q[0] * q[0] + q[1] * q[1]); return [q[0] / L * R, q[1] / L * R]; }); }
  function em3(p, y, l) { return p.map(function (q) { return [q[0], y, q[1], l || 0]; }); }
  function prisma(H, m, a, b) { H.loft(m, [a, b]); }   /* dois contornos convexos iguais em paralelo */
  function caixa(H, m, x0, x1, y0, y1, z0, z1) { prisma(H, m, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]); }

  /* ------------------------------------------------------------------ TAMPA E PORTA-TAMPA (as mesmas nas duas caixas)
   * o = { lado (348), aba (388), esp (50), Rcol (raio do colarinho que abraça o corpo), nervuras, nivel } */
  function tampa(o) {
    var H = F(), K = FORMA, nv = o.nivel || 0, pt = H.Bruta(), tp = H.Bruta(), su = H.Bruta(), h = o.lado / 2, hi = h + K.folgaTampa, he = hi + K.espMoldura, ha = o.aba / 2, i, j, k, s;
    var nl = nv === 0 && detalhe ? 5 : nv < 2 ? 3 : 2, nc = nv === 0 ? 2 : 1, yA = -K.moldura, yC = -o.esp - 2;
    /* moldura: parede em volta da tampa, aba na base (com o filete do encontro, que na foto é uma linha de luz), assento por dentro e o colarinho redondo. O colarinho
       entra POR DENTRO do corpo: por fora dele o corpo mostrava uma emenda horizontal embaixo da aba que a peça não tem */
    var ref = quadrado(he, 4, nl, nc), dentro = quadrado(hi, 2, nl, nc), fora = quadrado(ha, 5, nl, nc), esc = quadrado(he - 0.8, 4, nl, nc), yB = yA + K.espAba;
    var fio = o.girada ? 0.9 : 0.4, an = nv === 2 ? [em3(ref, 0), em3(ref, yB), em3(fora, yB), em3(fora, yA), em3(circulo(o.Rcol, ref), yA), em3(circulo(o.Rcol, ref), yC), em3(circulo(o.Rcol - K.espMoldura, ref), yC), em3(circulo(o.Rcol - K.espMoldura, ref), -K.assento), em3(dentro, -K.assento), em3(dentro, 0)]
      : [em3(esc, 0, fio), em3(ref, -0.8, fio), em3(ref, -2.2), em3(ref, yB + 1.8, -0.1), em3(quadrado(he + 1.8, 4, nl, nc), yB, 0.35), em3(quadrado(he + 3.4, 4, nl, nc), yB), em3(quadrado(ha - 1, 5, nl, nc), yB, 0.1), em3(fora, yB - 1, 0.3), em3(fora, yA, 0.1), em3(circulo(o.Rcol, ref), yA), em3(circulo(o.Rcol, ref), yC), em3(circulo(o.Rcol - K.espMoldura, ref), yC), em3(circulo(o.Rcol - K.espMoldura, ref), -K.assento), em3(dentro, -K.assento), em3(dentro, 0, fio)];   /* fio = a linha de luz na borda de cima (medida em cada foto) */
    pt.luz = true; H.loft(pt, an, { volta: true });
    /* nervuras: a cunha entre a parede e a aba, em toda a volta (a foto mostra uma perto de cada quina) */
    if (nv < 2) for (k = 0; k < 4; k++) {
      var c = Math.round(Math.cos(k * PI / 2)), sn = Math.round(Math.sin(k * PI / 2)), n = o.nervuras, e = 1.3;
      for (i = 0; i < n; i++) {
        var z = -h + o.lado * (n === 6 ? (i + 0.5) / n : (i + 1) / (n + 1)), tri3 = function (zz) { return [[he - 1, -1.6], [he - 1, yA + K.espAba - 1], [ha - 1.5, yA + K.espAba - 0.6]].map(function (q) { return [q[0] * c - zz * sn, q[1], q[0] * sn + zz * c]; }); };
        prisma(H, pt, tri3(z - e), tri3(z + e));
      }
      if (nv === 0) { var ps = function (zz) { return [[o.Rcol - 1, yA + 1], [o.Rcol - 1, yC + 4], [o.Rcol + 26, yA + 1]].map(function (q) { var a = PI / 4, x = q[0], r = x * Math.cos(a) - zz * Math.sin(a), w = x * Math.sin(a) + zz * Math.cos(a); return [r * c - w * sn, q[1], r * sn + w * c]; }); }; prisma(H, pt, ps(-0.9), ps(0.9)); }   /* embaixo da aba, em cada quina: a nervura que se vê descendo para o corpo */
    }
    /* ---- a tampa, embutida: placa com saia e nervuras por baixo */
    var yT = -K.rebaixoTampa, r2 = Math.SQRT1_2, nt = nv === 0 ? 3 : 1, qT = function (d, y) { return em3(quadrado(h - d, nv < 2 ? 2.5 : 1, nt, nc), y); };
    H.loft(tp, nv === 2 ? [qT(0, -K.assento + 1), qT(0, yT)] : [qT(3, yT - 4), qT(3, -K.assento + 1), qT(0, -K.assento + 1), qT(0, yT - 0.8), qT(0.8, yT)]);
    if (nv === 0) [-0.5, 0, 0.5].forEach(function (f) { caixa(H, tp, -h + 2, h - 2, -20, yT - 3, f * h - 1.3, f * h + 1.3); caixa(H, tp, f * h - 1.3, f * h + 1.3, -20, yT - 3, -h + 2, h - 2); });   /* nervuras por baixo da tampa (só o corte as mostra) */
    /* os SULCOS ondulados, dentro do círculo e na diagonal da tampa: na foto são linhas pretas contínuas, finas e da mesma largura de ponta a ponta. Fitas rentes à face
       (0,35 mm acima: rente demais elas brigavam em profundidade com a tampa e saíam tracejadas). Sulco escavado de verdade foi medido: custava 1.100 triângulos por
       tampa e, na foto e na folha, o que se lê é a linha. `girada` = a mesma tampa a 90° (é assim que a foto da gordura e a da inspeção diferem) */
    function fita(pares) { var ant = null; H.abrir(su); pares.forEach(function (q) { su.v.push(q[0], q[1]); var i1 = su.v.length - 2; if (ant != null) { H.tri(su, ant, i1, i1 + 1); H.tri(su, ant, i1 + 1, ant + 1); H.tri(su, ant, i1 + 1, i1); H.tri(su, ant, ant + 1, i1 + 1); } ant = i1; }); su.cascas = su.cascas || []; su.cascas.push([su.ini, su.f.length]); }
    if (nv < 2) {
      var nG = K.sulcos, nS = nv === 0 && detalhe ? 14 : 8, R = K.raioSulcos, yF = yT + 0.35, xz = function (s, q) { var x = (s + q) * r2, z = (s - q) * r2; return o.girada ? [z, yF, -x] : [x, yF, z]; };
      for (i = 0; i < nG; i++) {
        var qg = K.centroSulco + K.passoSulco * (i - (nG - 1) / 2), sm = Math.sqrt(R * R - qg * qg), par = [], linhaS = function (s) { return qg + K.ondaSulco * Math.cos(TAU * (s + K.faseSulco) / K.periodoSulco); };
        for (j = 0; j <= nS; j++) { var s = sm * (2 * j / nS - 1), w = K.meioSulco * (o.sulco || 1) * (j === 0 || j === nS ? 0.55 : 1), q0 = linhaS(s); par.push([xz(s, q0 - w), xz(s, q0 + w)]); }
        fita(par);
      }
      /* a JUNTA: o preto da folga entre a tampa e a moldura, contínuo na volta inteira, e os quatro ENTALHES de abrir (dois em cada um de dois lados opostos, junto do canto) */
      var hd = h - 0.4, hf = hi - 0.05; fita([[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]].map(function (q) { return [[q[0] * hd, yF, q[1] * hd], [q[0] * hf, yF, q[1] * hf]]; }));
      if (nv === 0) [-1, 1].forEach(function (lado) { [-1, 1].forEach(function (fim) {
        var E = K.entalhe, pe = [[E[0], 0.3], [E[0] + 1.5, 1], [E[1] - 1.5, 1], [E[1], 0.3]].map(function (q) { var a = fim * (h - q[0]), d0 = lado * (h + 0.2), d1 = lado * (h - 1 - E[2] * q[1]); return o.girada ? [[a, yF, d1], [a, yF, d0]] : [[d1, yF, a], [d0, yF, a]]; });
        fita(pe);
      }); });
    }
    return { tampa: tp, sulcos: su, porta: pt };
  }

  /* ------------------------------------------------------------------ BOCA, lida da foto de fora para dentro:
   *   lábio fino com chanfro · colar do anel (o relevo de fora do sulco) · degrau · bolsa · [inspeção: faixa e ranhura] · segundo degrau · pé arredondado no corpo;
   *   por dentro: sulco com o anel de borracha · [inspeção: nervura] · bolsa · batente · furo até dentro do corpo, com o fundo escuro.
   * o = { ponta:[x,y,z], eixo, dn, L (da parede à ponta), n, perto, tipo ("gordura"|"inspecao"), sup(v, w) = quanto a parede do corpo recua no ponto (v = horizontal, w = vertical) } */
  function raioBoca(dn) { return dn / 2 - 2.7; }
  function boca(m, an, fu, o) {
    var H = F(), e = o.eixo, u = [-e[2], 0, e[0]], L = o.L, ri = o.dn / 2 + 0.8, rb = raioBoca(o.dn), k = Math.min(1, 0.55 + o.dn / 220) * Math.min(1, L / 46), n = o.n, c = o.ponta, insp = o.tipo === "inspecao";
    /* anel de n pontos a t mm da ponta, no raio r (ou [r, quanto cresce para o lado de cima]); ks = quanto ele acompanha a curva do corpo (0 = plano, 1 = encostado na parede); l = fio de luz (+) ou canto escuro (−); SOB = a gola escurece só do lado de cima, debaixo da aba (medido na foto: 62 contra 82 de tom médio) */
    function P(t, r0, ks, l) { var pts = [], j, a, v, w, d, r; for (j = 0; j < n; j++) { a = TAU * (j + (o.fase || 0)) / n; r = r0.length ? r0[0] + r0[1] * Math.pow(Math.max(0, Math.sin(a)), 3) : r0; v = Math.cos(a) * r; w = Math.sin(a) * r; d = -t + (ks ? ks * o.sup(v, w) : 0); pts.push([c[0] + e[0] * d + u[0] * v, c[1] + w, c[2] + e[2] * d + u[2] * v, l === SOB ? -0.36 * Math.max(0, Math.sin(a)) : l || 0]); } return pts; }
    var pb = Math.min(46, L * 0.8), SOB = "sob", fora, dentro; m.luz = true;
    if (!o.perto) {
      fora = [P(0, ri + 2.2 * k), P(3 * k, ri + 5 * k), P(13 * k, ri + 5 * k), P(15 * k, ri + 2.6 * k), P(L - 8 * k, ri + 2 * k, 0.55), P(L + 1, ri + 8 * k, 1)];
      dentro = [P(L + 4, rb, 1, -0.6), P(pb, rb, 0, -0.5), P(pb, ri, 0, -0.3), P(0, ri)];
    } else if (insp && Math.abs(e[2]) > 0.5) {   /* as bocas ±Z: na foto o tubo é liso, sem faixa nem ranhura, e abre numa gola larga que sobe até perto da aba */
      fora = [P(0, ri + 1.4, 0, 0.35), P(1.8, ri + 4.2, 0, 0.1), P(4, ri + 5.2), P(13, ri + 5.2), P(16, ri + 3.2, 0, -0.1), P(L * 0.5, ri + 3, 0, SOB), P(L - 20, ri + 3.6, 0, SOB), P(L - 11, [ri + 4.6, 2], 0.45, SOB), P(L - 5, [ri + 7, 6], 0.85, SOB), P(L - 1.5, [ri + 10, 12], 1, SOB), P(L + 0.4, [ri + 14, 20], 1)];
      dentro = [P(L + 9.5, rb - 0.7, 0, -0.6), P(pb + 2, rb - 0.7, 0, -0.5), P(pb + 0.4, rb + 0.8, 0, 0.5), P(pb, ri, 0, -0.35), P(22, ri, 0, -0.3), P(21, ri - 1, 0, 0.3), P(19, ri - 1, 0, 0.1), P(18, ri, 0, -0.3), P(12, ri, 0, -0.2), P(11, ri + 2.2, 0, -0.4), P(4, ri + 2.2, 0, -0.4), P(3, ri, 0, 0.1), P(0, ri, 0, 0.35)];
      if (!detalhe) {   /* no 3D ao vivo os ressaltos finos não se veem: menos anéis, o mesmo contorno */
        fora = [fora[0], fora[2], fora[3], fora[4], fora[6], fora[8], fora[9], fora[10]]; dentro = [dentro[0], dentro[2], dentro[3], dentro[8], dentro[9], dentro[10], dentro[11], dentro[12]];
      }
    } else if (insp && detalhe) {   /* 71 mm da placa à ponta: colar de 15, faixa em relevo a 30–35 e a ranhura escura a 57 */
      fora = [P(0, ri + 1.4, 0, 0.35), P(1.8, ri + 4.2, 0, 0.1), P(4, ri + 5.2), P(14, ri + 5.2), P(15, ri + 5, 0, 0.15), P(17, ri + 2.8, 0, -0.15), P(29.5, ri + 2.8), P(30, ri + 3.2), P(35, ri + 3.2), P(35.5, ri + 2.8), P(L * 0.8, ri + 2.8), P(L * 0.8 + 0.4, ri + 1.4, 0, -0.35), P(L * 0.8 + 1.6, ri + 1.4, 0, -0.35), P(L * 0.8 + 2, ri + 3.2), P(L - 10, ri + 4, 0.75), P(L - 5.5, ri + 6, 0.92, SOB), P(L - 2, ri + 9.5, 1, SOB), P(L - 0.3, ri + 13.5, 1, SOB), P(L + 0.4, ri + 17.5, 1, SOB)];
      dentro = [P(L + 9.5, rb - 0.7, 0, -0.6), P(pb + 2, rb - 0.7, 0, -0.5), P(pb + 0.4, rb + 0.8, 0, 0.5), P(pb, ri, 0, -0.35), P(22, ri, 0, -0.3), P(21, ri - 1, 0, 0.3), P(19, ri - 1, 0, 0.1), P(18, ri, 0, -0.3), P(12, ri, 0, -0.2), P(11, ri + 2.2, 0, -0.4), P(4, ri + 2.2, 0, -0.4), P(3, ri, 0, 0.1), P(0, ri, 0, 0.35)];
    } else if (insp) {
      fora = [P(0, ri + 1.4, 0, 0.35), P(3, ri + 5.2, 0, 0.1), P(14.5, ri + 5.2), P(16.5, ri + 2.8), P(L * 0.8, ri + 2.8), P(L * 0.8 + 0.8, ri + 1.4, 0, -0.35), P(L * 0.8 + 2, ri + 3.2), P(L - 5, ri + 6, 0.92), P(L + 0.6, ri + 16, 1)];
      dentro = [P(L + 9.5, rb - 0.7, 0, -0.6), P(pb + 0.4, rb - 0.7, 0, 0.3), P(pb, ri, 0, -0.35), P(12, ri, 0, -0.2), P(11, ri + 2.2, 0, -0.4), P(4, ri + 2.2, 0, -0.4), P(3, ri, 0, 0.1), P(0, ri, 0, 0.35)];
    } else {
      fora = [P(0, ri + 1.4 * k, 0, 0.35), P(1.6 * k, ri + 3.4 * k, 0, 0.05), P(3.2 * k, ri + 4.8 * k, 0, 0.12), P(10.5 * k, ri + 4.8 * k, 0, 0.05), P(12.5 * k, ri + 2.6 * k, 0, -0.12), P(L * 0.56, ri + 2.6 * k), P(L * 0.56 + 1.6 * k, ri + 1.4 * k, 0, -0.1), P(L - 10 * k, ri + 1.4 * k, 0.45), P(L - 4 * k, ri + 3.4 * k, 0.9), P(L + 1, ri + 8 * k, 1)];
      if (detalhe) fora.splice(2, 0, P(2.2 * k, ri + 3.2 * k, 0, -0.2));
      dentro = [P(L + 4, rb - 0.7, 1, 1), P(pb + 2, rb - 0.7, 0, 0.4), P(pb + 0.4, rb + 0.8, 0, 0.5), P(pb, ri, 0, -0.25), P(11.5 * k, ri, 0, -0.1), P(10.5 * k, ri + 2 * k, 0, -0.4), P(3.8 * k, ri + 2 * k, 0, -0.4), P(2.8 * k, ri, 0, 0.05), P(0, ri, 0, 0.35)];
    }
    H.loft(m, fora.concat(dentro), { volta: true });
    if (an && o.perto) { var kz = insp ? 1 : k; H.loft(an, [P(4.2 * kz, ri + 2 * kz), P(10.2 * kz, ri + 2 * kz)].concat(detalhe ? [P(9 * kz, ri - 0.7), P(5.4 * kz, ri - 0.7)] : [P(7.2 * kz, ri - 0.8)]), { volta: true }); }   /* o anel de borracha, preto fosco, à vista no sulco da bolsa */
    if (fu) {   /* o fundo da boca fica LÁ DENTRO, no plano da parede do corpo (antes era um disco na ponta e a boca parecia tampada). A folha em corte não o desenha */
      var d0 = P(L + (insp ? 9 : 1.5), rb + 0.8, insp ? 0 : 1), ctr = [0, 0, 0], ini = fu.v.length, j; d0.forEach(function (q) { ctr[0] += q[0] / n; ctr[1] += q[1] / n; ctr[2] += q[2] / n; fu.v.push(q); }); fu.v.push(ctr); H.abrir(fu);
      for (j = 0; j < n; j++) { H.tri(fu, ini + n, ini + j, ini + (j + 1) % n); H.tri(fu, ini + n, ini + (j + 1) % n, ini + j); }
      fu.cascas = fu.cascas || []; fu.cascas.push([fu.ini, fu.f.length]);
    }
  }

  /* ------------------------------------------------------------------ CASCA com furos: parede fina de duas faces (fora e dentro), aberta em cima
   * fx(j, y, cam) dá o ponto da coluna j na altura y; ys0/ys1 = alturas de fora e de dentro; furos = [{ j0, j1, y0, y1, pt(a, cam) }] em colunas inteiras.
   * No furo a grade é retirada e o contorno que sobra é ligado, ponto a ponto, ao círculo da boca — a parede fica aberta de verdade. */
  function casca(H, m, nc, fx, ys, furos, fundo, soFora) {
    var cams = soFora ? [0] : [0, 1], topo = [], circ = []; H.abrir(m);
    cams.forEach(function (cam) {
      var Y = ys[cam], nr = Y.length, id = [], i, j, k;
      function dentroDoFuro(ii, jj) { return furos.some(function (f) { var a = (jj - f.j0 + nc) % nc; return a < f.j1 - f.j0 && Y[ii] <= f.y0 + 1e-6 && Y[ii + 1] >= f.y1 - 1e-6; }); }
      for (i = 0; i < nr; i++) { id.push([]); for (j = 0; j < nc; j++) { m.v.push(fx(j, Y[i], cam)); id[i].push(m.v.length - 1); } }
      function q4(a, b, c, d) { if (cam) { H.tri(m, a, c, b); H.tri(m, a, d, c); } else { H.tri(m, a, b, c); H.tri(m, a, c, d); } }
      for (i = 0; i + 1 < nr; i++) for (j = 0; j < nc; j++) if (!dentroDoFuro(i, j)) q4(id[i][j], id[i][(j + 1) % nc], id[i + 1][(j + 1) % nc], id[i + 1][j]);
      circ[cam] = furos.map(function (f) {
        var ia = Y.indexOf(f.y0), ib = Y.indexOf(f.y1), b = [], n = f.j1 - f.j0;
        for (k = 0; k < n; k++) b.push([id[ia][(f.j0 + k) % nc], f.j0 + k, f.y0]);
        for (k = ia; k < ib; k++) b.push([id[k][(f.j1) % nc], f.j1, Y[k]]);
        for (k = n; k > 0; k--) b.push([id[ib][(f.j0 + k) % nc], f.j0 + k, f.y1]);
        for (k = ib; k > ia; k--) b.push([id[k][f.j0 % nc], f.j0, Y[k]]);
        var cs = b.map(function (z) { m.v.push(f.pt(f.ang(z[1], z[2]), cam)); return m.v.length - 1; }), N = b.length;
        for (k = 0; k < N; k++) { var w = (k + 1) % N; q4(b[k][0], b[w][0], cs[w], cs[k]); }
        return cs;
      });
      topo.push(id[0]);
      if (fundo) fundo(m, id[nr - 1], Y[nr - 1], cam, q4);
    });
    if (soFora) { var ct = m.v.length; m.v.push(fx("centro", ys[0][0], 0)); for (var t = 0; t < nc; t++) H.tri(m, ct, topo[0][(t + 1) % nc], topo[0][t]); circ[0].forEach(function (cs, fi) { var c0 = m.v.length, q; m.v.push(furos[fi].centro); for (q = 0; q < cs.length; q++) H.tri(m, c0, cs[q], cs[(q + 1) % cs.length]); }); }
    else {
      for (var j2 = 0; j2 < nc; j2++) { var k2 = (j2 + 1) % nc; H.tri(m, topo[0][j2], topo[1][k2], topo[0][k2]); H.tri(m, topo[0][j2], topo[1][j2], topo[1][k2]); }
      circ[0].forEach(function (cs, fi) { var ds = circ[1][fi], q, w; for (q = 0; q < cs.length; q++) { w = (q + 1) % cs.length; H.tri(m, cs[q], cs[w], ds[w]); H.tri(m, cs[q], ds[w], ds[q]); } });
    }
    H.fechar(m);
  }
  function linhas(fixas, furos) {   /* junta as alturas, de cima para baixo, sem repetir */
    var h = [], l; furos.forEach(function (f) { h.push(f.y0, f.y1); });   /* perto de uma linha de furo quem sai é a fixa: sem a linha do furo a casca não fecha */
    l = fixas.filter(function (y) { return !h.some(function (z) { return z !== y && Math.abs(z - y) <= 0.5; }); }).concat(h);
    l.sort(function (a, b) { return b - a; }); return l.filter(function (y, i) { return !i || l[i - 1] - y > 0.5; });
  }

  /* ------------------------------------------------------------------ CAIXA DE GORDURA
   * o = { D, topo (y do topo do corpo), base (y do fundo), bocas:[{ponta, eixo, dn, papel}], nivel } */
  var DIPS = [59, 121, -59, -121];   /* centro dos rebaixos, em graus a partir da saída DN 100: 31° para cada lado das bocas DN 50 (medido na planta e na foto da ficha) */
  function gordura(o) {
    var H = F(), K = FORMA, nv = o.nivel || 0, co = H.Bruta(), bo = H.Bruta(), an = H.Bruta(), fu = H.Bruta(), R0 = o.D / 2, yR = o.topo + 14, yT = -K.moldura + 1, yB = o.base, alt = yR - yB, bocas = o.bocas;   /* o corpo sobe até a aba (sem emenda); yR = a referência dos rebaixos */
    var menor = bocas.reduce(function (s, b) { return Math.min(s, b.ponta[1] - b.dn / 2); }, 1e9), e75 = bocas.filter(function (b) { return b.papel === "entrada"; })[0];
    /* raio por fora: quase reto (afina 3,5 mm até o fundo), com os rebaixos que nascem em arco embaixo das bocas DN 50 (na foto o alto do corpo é liso) e vão até o fundo */
    var yA = bocas.reduce(function (s, b) { return b.papel === "lateral" ? Math.min(s, b.ponta[1] - b.dn / 2 - 14) : s; }, yR - 40);
    /* colunas da casca: a borda exata de cada furo, passos curtos na dobra dos rebaixos (com colunas iguais a dobra saía facetada em plano) e largos no resto */
    var ANG = [], fixo = {}; function col(g, f) { g = Math.round((((g % 360) + 360) % 360) * 100) / 100; if (f) fixo[g] = 1; ANG.push(g); }
    bocas.forEach(function (b) { var g0 = Math.atan2(b.eixo[2], b.eixo[0]) * 180 / PI, l = Math.asin((raioBoca(b.dn) + 5) / R0) * 180 / PI; col(g0 - l, 1); col(g0 + l, 1); col(g0, 1); if (nv < 2) { col(g0 - l / 2); col(g0 + l / 2); } });
    DIPS.forEach(function (c) { (nv === 0 && !detalhe ? [-24, -17, -11, -5.5, 0, 5.5, 11, 17, 24] : nv === 0 ? [-24, -19.5, -15.5, -12, -8, -4, 0, 4, 8, 12, 15.5, 19.5, 24] : nv === 1 ? [-23, -16, -9, 0, 9, 16, 23] : [-14, 14]).forEach(function (d) { col(c + d); }); });
    if (e75 && nv === 0) [-16, -9.5, 9.5, 16].forEach(function (d) { col(180 + d); });
    if (nv < 2) [28, -28, 152, -152].forEach(function (g) { col(g); });
    ANG.sort(function (a, b) { return a - b; }); var minimo = nv === 0 ? (detalhe ? 2.6 : 4) : 5;
    ANG = ANG.filter(function (g, i) { return fixo[g] ? ANG.indexOf(g) === i : !ANG.some(function (h, k) { var d = Math.abs(h - g); d = Math.min(d, 360 - d); return k !== i && d < minimo && (fixo[h] || k < i); }); }).map(function (g) { return g * PI / 180; });
    var N = ANG.length;
    function rebaixo(g, y) {
      var s = 0, f = Math.max(0, yR - y) / alt, d;
      DIPS.forEach(function (c) { d = Math.abs(((g - c + 540) % 360) - 180) / 24; if (d < 1) s += (K.rebaixoTopo + (K.rebaixoFundo - K.rebaixoTopo) * f) * suave((1 - d) / 0.8) * suave((yA - 12 * d * d - y) / 20); });   /* dobra em curva suave: na foto é uma faixa de luz e outra de sombra, sem quina */
      if (e75) { d = Math.abs(((g - 180 + 540) % 360) - 180) / 19; if (d < 1) s += 9 * suave((1 - d) / 0.6) * suave((menor - 6 - y) / 20); }
      return s;
    }
    function raio(g, y, cam) { return R0 - K.conicidade * Math.max(0, yR - y) / alt - rebaixo(g, y) - cam * K.parede; }
    function pr(a, y, cam) { var g = a * 180 / PI, r; r = raio(g, y, cam); return [Math.cos(a) * r, y, Math.sin(a) * r]; }
    function fx(j, y, cam) { if (j === "centro") return [0, y, 0]; return pr(ANG[j], y, cam); }
    var furos = bocas.map(function (b) {
      var rb = raioBoca(b.dn), a0 = Math.atan2(b.eixo[2], b.eixo[0]), l = Math.asin((rb + 5) / R0), yc = b.ponta[1], perto = function (a) { var m = 9, k = 0; ANG.forEach(function (h, i) { var d = Math.abs(Math.atan2(Math.sin(h - a), Math.cos(h - a))); if (d < m) { m = d; k = i; } }); return k; }, ja = perto(a0 - l), jb = perto(a0 + l); if (jb < ja) jb += N;
      return { j0: ja, j1: jb, y0: Math.min(yT - 3, yc + rb + 5), y1: yc - rb - 5, rb: rb, a0: a0, yc: yc,
        ang: function (j, y) { var da = ANG[j % N] - a0; da = Math.atan2(Math.sin(da), Math.cos(da)); return Math.atan2(y - yc, da * R0); },
        pt: function (a, cam) { var v = Math.cos(a) * (rb + 2); return pr(a0 + Math.asin(v / R0), yc + Math.sin(a) * (rb + 2), cam); }, centro: [Math.cos(a0) * (R0 - 1), yc, Math.sin(a0) * (R0 - 1)] };
    });
    var rf = K.raioFundo, yf = yB + rf, meio = nv === 0 && !detalhe ? [yT, -K.moldura - 3, yA, yA - 8, yA - 24, yf] : nv === 0 ? [yT, -K.moldura - 3, -K.moldura - 14, yA, yA - 8, yA - 18, yA - 32, (yA + yf) / 2, yf] : nv === 1 ? [yT, yA, yA - 20, yf] : [yT, yf], nf = nv === 0 && detalhe ? 3 : nv === 0 ? 2 : nv === 1 ? 2 : 1;
    var bf = furos.reduce(function (s, q) { return Math.min(s, q.y1); }, 1e9), fora = linhas(meio, furos),
      af = furos.reduce(function (s, q) { return Math.max(s, q.y0); }, -1e9), dentro = fora.filter(function (y) { return y === yT || (y >= bf - 0.1 && y <= af + 0.1) || y === yf || y === yA - 32 || y === yA - 24; });   /* na faixa das bocas as duas faces têm as mesmas linhas (o furo liga uma na outra) */
    function fundo(m, ult, y, cam, q4) {   /* raio grande no canto e o fundo plano */
      var rr = rf - cam * K.parede, i, j, ant = ult, a, r, novo;
      for (i = 1; i <= nf; i++) { a = PI / 2 * i / nf; novo = []; for (j = 0; j < N; j++) { var g = ANG[j], b0 = raio(g * 180 / PI, yf, cam); r = b0 - rr + rr * Math.cos(a); m.v.push([Math.cos(g) * r, yf - rr * Math.sin(a), Math.sin(g) * r]); novo.push(m.v.length - 1); } for (j = 0; j < N; j++) q4(ant[j], ant[(j + 1) % N], novo[(j + 1) % N], novo[j]); ant = novo; }
      m.v.push([0, yf - rr, 0]); var c = m.v.length - 1; for (j = 0; j < N; j++) q4(ant[j], ant[(j + 1) % N], c, c);
    }
    casca(H, co, N, fx, [fora, dentro], furos, fundo, nv > 0);
    bocas.forEach(function (b) {
      var d = Math.sqrt(b.ponta[0] * b.ponta[0] + b.ponta[2] * b.ponta[2]);
      boca(bo, nv === 0 ? an : null, fu, { ponta: b.ponta, eixo: b.eixo, dn: b.dn, L: d - R0, n: nv === 0 ? (detalhe ? (b.dn > 60 ? 40 : 30) : b.dn > 90 ? 18 : b.dn > 60 ? 16 : 12) : nv === 1 ? 14 : 8, perto: nv === 0, tipo: "gordura", sup: function (v) { return Math.sqrt(Math.max(0, R0 * R0 - v * v)) - R0; } });
    });
    var S = { corpo: co, bocais: bo, aneis: an, furos: fu, sifao: H.Bruta(), cesto: H.Bruta() }, sai = bocas.filter(function (b) { return b.papel === "saida"; })[0];
    if (sai) sifao(H, S.sifao, sai, R0, yB, nv); cesto(H, S.cesto, R0, o.topo, yB, nv, sai ? sai.eixo : [1, 0, 0]);
    return S;
  }
  /* o SIFÃO da saída: o tubo que desce da boca até perto do fundo (a gordura fica em cima, a água sai por baixo) — tubo oco, com a parede de verdade no corte */
  function sifao(H, m, b, R0, yB, nv) {
    var n = nv === 0 ? 14 : nv === 1 ? 10 : 8, nA = nv === 0 ? 3 : 2, re = b.dn / 2 + 1, ri = re - 3, rc = b.dn * 0.58, x0 = R0 - 7, xv = x0 - rc - 2, y = b.ponta[1], e = b.eixo, w = [-e[2], 0, e[0]], ps = [[x0, y, 0]], i, a;
    for (i = 0; i <= nA; i++) { a = PI / 2 * i / nA; ps.push([xv + rc * (1 - Math.sin(a)), y - rc * (1 - Math.cos(a)), a]); }
    ps.push([xv, yB + (y - yB) * 0.22, PI / 2]);
    function volta(p, r) { var o = [], j, t, v, h; for (j = 0; j < n; j++) { t = TAU * j / n; v = Math.cos(t) * r; h = Math.sin(t) * r; var x = p[0] - Math.sin(p[2]) * h, yy = p[1] + Math.cos(p[2]) * h; o.push([e[0] * x + w[0] * v, yy, e[2] * x + w[2] * v]); } return o; }
    H.loft(m, ps.map(function (p) { return volta(p, re); }).concat(ps.slice().reverse().map(function (p) { return volta(p, ri); })), { volta: true });
  }
  /* o CESTO de limpeza pendurado sob a tampa, do lado oposto à saída: aro, varetas chatas, aro do meio, fundo e alça */
  function cesto(H, m, R0, yT, yB, nv, e) {
    var n = nv === 0 ? 14 : nv === 1 ? 10 : 8, rc = R0 * 0.4, cx = -R0 * 0.42, c = [e[0] * cx, 0, e[2] * cx], y0 = yT - 8, y1 = yT - (yT - yB) * 0.52, ym = (y0 + y1) / 2, nb = nv === 0 ? 14 : nv === 1 ? 8 : 5, i;
    function tor(p) { H.torno(m, p, n, { c: c, eixo: [0, 1, 0], volta: true }); }
    tor([[y0 - 10, rc], [y0, rc + 3.5], [y0, rc - 2], [y0 - 10, rc - 2]]); if (nv === 0) tor([[ym - 3, rc * 0.955], [ym + 3, rc * 0.96], [ym + 3, rc * 0.93], [ym - 3, rc * 0.925]]);
    H.torno(m, [[y1, rc * 0.9], [y1 + 8, rc * 0.915], [y1 + 8, rc * 0.885], [y1 + 2.5, rc * 0.87], [y1 + 2.5, 0], [y1, 0]], n, { c: c, eixo: [0, 1, 0], aberto: true });
    for (i = 0; i < nb; i++) { var a = TAU * i / nb, ca = Math.cos(a), sa = Math.sin(a), pt = function (r, y, t) { return [c[0] + ca * r - sa * t, y, c[2] + sa * r + ca * t]; }, l = 3.4; H.loft(m, [[pt(rc - 1.8, y0 - 6, -l), pt(rc - 0.2, y0 - 6, -l), pt(rc - 0.2, y0 - 6, l), pt(rc - 1.8, y0 - 6, l)], [pt(rc * 0.9 - 1.8, y1 + 4, -l), pt(rc * 0.9 - 0.2, y1 + 4, -l), pt(rc * 0.9 - 0.2, y1 + 4, l), pt(rc * 0.9 - 1.8, y1 + 4, l)]]); }
  }

  /* ------------------------------------------------------------------ CAIXA DE INSPEÇÃO
   * o = { D, topo, base, bocas (4, nos eixos ±X e ±Z; a mesma cota), nivel }. Medido na foto (câmera paralela calibrada nos cantos da tampa): o corpo é um CILINDRO Ø D que
   * desce da aba até 190 mm da tampa, com um CHANFRO PLANO de topo arredondado entre as bocas (a 140 mm do eixo: 9 mm de fundo no meio, de 25° a 65°, de 110 a 171 mm da tampa); a faixa que
   * sobra embaixo dele é a "saia", que desce mais para o lado da saída (o caimento das canaletas). Em cada boca uma placa em U fina, a 140 mm do eixo, desce até o fundo. Por dentro, a MEIA-CANA de boca a boca. */
  function inspecao(o) {
    var H = F(), K = FORMA, nv = o.nivel || 0, co = H.Bruta(), bo = H.Bruta(), an = H.Bruta(), fu = H.Bruta(), b0 = o.bocas[0], yc = b0.ponta[1], dn = b0.dn, rb = raioBoca(dn), yT = -K.moldura + 1, yB = o.base, R0 = o.D / 2 - 1;
    var rF = rb + 2.5, wF = rb + 6, Xp = Math.sqrt(R0 * R0 - wF * wF), a0 = Math.asin(wF / R0), soFora = nv > 0, q, i, j, yS = yc - 31, yR1 = yc - 12, yR0 = yc + 45;   /* rF = o furo da parede, 2,5 mm maior que o da boca: com o mesmo raio as cordas do furo apareciam por dentro dela. Xp = a face do braço (onde ela encontra o cilindro); yS = borda de baixo do cilindro; yR0/yR1 = topo e base do recorte */
    /* metade da largura do braço (w) na altura y: reta no alto, meia-cana embaixo do eixo da boca. cam 1 = por dentro */
    function w(y, cam) { var r = wF - cam * K.parede; return y >= yc ? r : Math.sqrt(Math.max(0, r * r - (y - yc) * (y - yc))); }
    var CT = nv === 0 ? (detalhe ? [0, 0.085, 0.1, 0.12, 0.15, 0.2, 0.26, 0.33, 0.41, 0.5, 0.59, 0.67, 0.74, 0.8, 0.85, 0.88, 0.9, 0.915, 1] : [0, 0.085, 0.14, 0.3, 0.5, 0.7, 0.86, 0.915, 1]) : nv === 1 ? [0, 0.09, 0.3, 0.7, 0.91, 1] : [0, 0.5, 1], nw = CT.length - 1, nq = nw + 3, meioA = 0.415, cantoA = 46, Xd = 140;
    /* o recorte: topo na coluna t (canto redondo) e quanto a coluna está dentro dele */
    function arcoTopo(t, k) { var a = Math.min(1, Math.abs(t - 0.5) / meioA); if (((k === 3 || k === 1) && t > 0.5) || ((k === 0 || k === 2) && t < 0.5)) a *= 0.6; return yR0 - cantoA * (1 - Math.pow(1 - Math.pow(a, 2.5), 0.4)); }   /* do lado das bocas ±X o canto é reto (na foto o recorte encosta na placa) */
    /* quanto a beirada desce na coluna t do quadrante k: alta do lado das bocas ±Z e baixa do lado das ±X, nos quatro cantos (os dois cantos que a foto mostra) */
    function desce(k, t) { var p = k === 3 || k === 1 ? t : 1 - t; return nv === 2 ? 0 : 23 * suave((p - 0.22) / 0.72); }
    function parede(t, y, cam, dentro) {
      var e = cam * K.parede, ang, R, f, h;
      if (y >= yS - 0.01) { ang = a0 + (PI / 2 - 2 * a0) * t; R = (dentro && nv < 2 ? Math.min(R0, (Xd + dentro - 1) / Math.cos(ang - PI / 4)) : R0) - e; return [Math.cos(ang) * R, Math.sin(ang) * R]; }
      h = w(y, cam); f = Xp - e - h; ang = -PI / 2 - PI / 2 * t; return [Xp - e + f * Math.cos(ang), Xp - e + f * Math.sin(ang)];   /* embaixo da saia a parede volta para as canaletas (só o corte mostra) */
    }
    /* as linhas, de cima para baixo. iA = a borda de cima do recorte (a linha acompanha o arco); iB = a de baixo; depois o degrau da beirada e a borda da saia */
    var alto = nv === 0 ? [yT, -K.moldura - 3, -K.moldura - 16, yR0 + 7, yR0 + 0.5, yR0 - 2].concat(detalhe ? [yc + 29, yc + 16] : [], [yc + 4, yR1 + 1.5, yR1, yR1 - 1.4, yR1 - 3, yS, yS - 0.5]) : nv === 1 ? [yT, -K.moldura - 10, yR0 + 7, yR0 + 0.5, yR0 - 2, yR1 + 1.5, yR1, yR1 - 1.4, yR1 - 3, yS, yS - 0.5] : [yT, yR0 + 0.5, yS, yS - 0.5];
    var iA = alto.indexOf(yR0 + 0.5), iB = alto.indexOf(yR1);
    function ponto(quad, c, y, cam, i) {
      var x, z, p, e = cam * K.parede, t, at;
      if (c === 0) { x = Xp - e; z = w(y, cam); } else if (c === nw + 2) { x = w(y, cam); z = Xp - e; }
      else { t = CT[c - 1]; at = arcoTopo(t, quad); if (nv < 2 && t > 0 && t < 1) y = i === iA - 1 ? at + 7 : i === iA ? at + 0.5 : i === iA + 1 ? at - 2 : i > iA + 1 && i < iB - 1 ? Math.min(y, at - 2.2 - 0.3 * (i - iA - 2)) : i >= iB - 1 && i <= iB + 2 ? y - desce(quad, t) : i === iB + 3 || i === iB + 4 ? y - desce(quad, t) * 0.65 : y; p = parede(t, i <= iB + 3 ? Math.max(y, yS) : y, cam, i > iA && i <= iB ? 1 : i > iB && i <= iB + 3 ? 3 : 0); x = p[0]; z = p[1]; }
      var cs = [1, 0, -1, 0][quad], sn = [0, 1, 0, -1][quad]; return [x * cs - z * sn, y, x * sn + z * cs, (i === iB || i === iB + 1) && nv < 2 ? 0.55 : i > iB + 1 && i <= iB + 3 && nv < 2 ? -0.12 : 0];
    }
    var cana = nv === 0 ? [0.72, 0.92, 1] : [1];
    co.luz = true; H.abrir(co); var topo = [], circ = [];
    (soFora ? [0] : [0, 1]).forEach(function (cam) {
      var r = wF - cam * K.parede, Y = alto.concat(cana.map(function (s) { return yc - r * s; }).filter(function (y) { return y < yS - 1; })), nr = Y.length, id = [], k, c;
      function q4(a, b, c2, d) { if (cam) { H.tri(co, a, b, c2); H.tri(co, a, c2, d); } else { H.tri(co, a, c2, b); H.tri(co, a, d, c2); } }
      function face(z, y) { return y > yS ? Math.sqrt(Math.max(0, R0 * R0 - z * z)) - cam * K.parede : Xp - cam * K.parede; }   /* em cima da boca a face do braço acompanha o cilindro */
      for (i = 0; i < nr; i++) { id.push([]); for (k = 0; k < 4; k++) for (c = 0; c < nq; c++) { var ult = i === nr - 1; co.v.push(ponto(k, c, ult ? yc - r : Y[i], cam, i)); id[i].push(co.v.length - 1); } }
      for (i = 0; i + 1 < nr; i++) for (k = 0; k < 4; k++) for (c = 0; c + 1 < nq; c++) q4(id[i][k * nq + c], id[i + 1][k * nq + c], id[i + 1][k * nq + c + 1], id[i][k * nq + c + 1]);
      /* a face de cada braço, com o furo da boca: o contorno (lado de cá, por baixo, lado de lá, e a borda de cima) ligado ao círculo */
      circ[cam] = [0, 1, 2, 3].map(function (k) {
        var A = k * nq, B = ((k + 3) % 4) * nq + nq - 1, cont = [], cs = [1, 0, -1, 0][k], sn = [0, 1, 0, -1][k], nT = nv === 0 ? 6 : 2, z;
        function pf(zz, y) { var x = face(zz, y); co.v.push([x * cs - zz * sn, y, x * sn + zz * cs]); return co.v.length - 1; }
        for (i = 0; i < nr; i++) cont.push([id[i][A], w(i === nr - 1 ? yc - r : Y[i], cam), Y[i]]);
        for (i = nr - 2; i >= 0; i--) cont.push([id[i][B], -w(Y[i], cam), Y[i]]);
        for (i = 1; i < nT; i++) { z = -r + 2 * r * i / nT; cont.push([pf(z, Y[0]), z, Y[0], 1]); }
        var N = cont.length, ant = cont.map(function (p) { return p[0]; }), cc = null;
        (nv === 0 ? [0.5, 1] : [1]).forEach(function (f) {   /* um anel no meio do caminho: sem ele o abaulado de cima da boca saía em planos */
          cc = cont.map(function (p) { var a = Math.atan2(p[2] - yc, p[1]), z1 = Math.cos(a) * rF, y1 = yc + Math.sin(a) * rF; return pf(p[1] + (z1 - p[1]) * f, p[2] + (y1 - p[2]) * f); });
          for (i = 0; i < N; i++) { j = (i + 1) % N; q4(ant[i], cc[i], cc[j], ant[j]); } ant = cc;
        });
        return { c: cc, borda: cont.filter(function (p) { return p[3]; }).map(function (p) { return p[0]; }), xf: Xp, cs: cs, sn: sn };
      });
      /* o fundo: do círculo de paredes ao centro */
      co.v.push([0, yc - r, 0]); var ce = co.v.length - 1, U = id[nr - 1]; for (k = 0; k < 4; k++) for (c = 0; c + 1 < nq; c++) q4(U[k * nq + c], ce, ce, U[k * nq + c + 1]);
      /* a borda de cima, na ordem da volta: braço k (de −z a +z) e a parede do quadrante k */
      var vt = []; for (k = 0; k < 4; k++) { circ[cam][k].borda.forEach(function (v) { vt.push(v); }); for (c = 0; c < nq; c++) vt.push(id[0][k * nq + c]); } topo.push(vt);
    });
    if (soFora) { co.v.push([0, yT, 0]); var c9 = co.v.length - 1; for (i = 0; i < topo[0].length; i++) H.tri(co, c9, topo[0][(i + 1) % topo[0].length], topo[0][i]); circ[0].forEach(function (f) { co.v.push([f.xf * f.cs, yc, f.xf * f.sn]); var c8 = co.v.length - 1, N = f.c.length; for (i = 0; i < N; i++) H.tri(co, c8, f.c[i], f.c[(i + 1) % N]); }); }
    else {
      for (i = 0; i < topo[0].length; i++) { j = (i + 1) % topo[0].length; H.tri(co, topo[0][i], topo[1][j], topo[0][j]); H.tri(co, topo[0][i], topo[1][i], topo[1][j]); }
      circ[0].forEach(function (f, k) { var g = circ[1][k].c, N = f.c.length; for (i = 0; i < N; i++) { j = (i + 1) % N; H.tri(co, f.c[i], f.c[j], g[j]); H.tri(co, f.c[i], g[j], g[i]); } });
    }
    H.fechar(co);
    /* a PLACA EM U de cada boca: 4,5 mm, rente ao cilindro no alto (a aresta que se vê subindo até a aba) e 1,5 mm à frente dele embaixo; o pé é meia volta de raio 69 até o fundo */
    var wP = 69, yU = yB + wP, nU = nv === 0 ? (detalhe ? 20 : 10) : nv === 1 ? 6 : 3, contU = [], xT = Math.sqrt(R0 * R0 - 63 * 63) + 0.6, xE = Xp + 1.6; function xPl(y) { var t = q % 2 ? suave((yc - 8 - y) / 26) : Math.min(1, (yT - y) / (yT - yU)); return xT + ((q % 2 ? xE - 1.3 : xE) - xT) * t; }   /* nas ±Z ela só sai do cilindro embaixo da boca */
    contU.push([63, yT]); contU.push([wP - 1.5, yc + 4]); for (i = 0; i <= nU; i++) { var al = -PI * i / nU; contU.push([Math.cos(al) * wP, yU + Math.sin(al) * wP]); } contU.push([-wP + 1.5, yc + 4]); contU.push([-63, yT]); if (nv === 0) (detalhe ? [-42, -21, 0, 21, 42] : [0]).forEach(function (z) { contU.push([z, yT]); });
    var foot = function (v, h) { var y = yc + h, f = suave((y - (yS - 6)) / 22), xc = Math.sqrt(Math.max(0, R0 * R0 - v * v)), xp = xPl(y) - 0.4; return Math.max(xp, xp + (xc - xp) * f) - xE; };
    for (q = 0; q < 4; q++) {
      var cs = [1, 0, -1, 0][q], sn = [0, 1, 0, -1][q], gir = function (x, y, z) { return [x * cs - z * sn, y, x * sn + z * cs]; };
      var furo = contU.map(function (p) { var a = Math.atan2(p[1] - yc, p[0]); return [Math.cos(a) * rF, yc + Math.sin(a) * rF]; });
      /* ⚠ acima da saia o cilindro passa à FRENTE da placa no meio dela: ali ela corre dentro da parede dele (3,5 mm). Reta, ela sobrava 13 mm para dentro e o corte mostrava uma parede dupla com um vão preto que a peça não tem */
      var dl = function (p, tras) { var xp = xPl(p[1]), xc = p[1] > yS && Math.abs(p[0]) < 62 ? Math.sqrt(R0 * R0 - p[0] * p[0]) - 1.5 : 0; return gir(xc > xp ? xc - (tras ? 1.8 : 0) : xp - (tras ? 4.5 : 0), p[1], p[0]); };
      H.loft(co, [contU.map(function (p) { return dl(p, 1); }), contU.map(function (p) { return dl(p, 0); }), furo.map(function (p) { return dl(p, 0); }), furo.map(function (p) { return dl(p, 1); })], { volta: true });
      if (nv === 0) { var ny = yc + dn / 2 - 4, rn = R0 + 2.2;
        /* a borda grossa da placa, da aba até o meio da boca (a tira clara que se vê de lado): só nas bocas ±X; nas ±Z a foto mostra a placa rente, com uma costura fina */
        if (q % 2 === 0) [-1, 1].forEach(function (l) { var zz = function (f) { return l * f; }, yb0 = yc - 6, A = function (y, z) { return [gir(xPl(y) - 3, y, z), gir(xPl(y) + 1.2, y, z)]; }, a0 = A(yb0, zz(62)), a1 = A(yT, zz(59.5)), b0 = A(yb0, zz(67.4)), b1 = A(yT, zz(63.4)); prisma(H, co, [a0[0], a0[1], a1[1], a1[0]], [b0[0], b0[1], b1[1], b1[0]]); });
        prisma(H, co, [gir(R0 - 2, ny, -0.8), gir(rn, ny, -0.8), gir(rn, yT, -0.8), gir(R0 - 2, yT, -0.8)], [gir(R0 - 2, ny, 0.8), gir(rn, ny, 0.8), gir(rn, yT, 0.8), gir(R0 - 2, yT, 0.8)]); }   /* a nervura fina que desce da aba até a boca */
    }
    o.bocas.forEach(function (b) { var d = Math.sqrt(b.ponta[0] * b.ponta[0] + b.ponta[2] * b.ponta[2]); q = Math.abs(b.eixo[2]) > 0.5 ? 1 : 0; boca(bo, nv === 0 ? an : null, fu, { ponta: b.ponta, eixo: b.eixo, dn: b.dn, L: d - xE, n: nv === 0 ? (detalhe ? 40 : 18) : nv === 1 ? 14 : 8, perto: nv === 0, tipo: "inspecao", sup: foot }); });
    return { corpo: co, bocais: bo, aneis: an, furos: fu };
  }

  var HidCaixaFoto = { VERSAO: 1, detalhar: detalhar, emDetalhe: function () { return detalhe; }, FORMA: FORMA, tampa: tampa, gordura: gordura, inspecao: inspecao, boca: boca, raioBoca: raioBoca, quadrado: quadrado, circulo: circulo };
  /* hid:geometria-fim */
  global.HidCaixaFoto = HidCaixaFoto;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCaixaFoto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
