/* =====================================================================
 * elefotoquadro.js (EleFotoQuadro) — O QUADRO DE DISTRIBUIÇÃO E A BARRA DE NEUTRO/TERRA COMO NO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças elétricas no mesmo padrão das caixas de esgoto do catálogo, porque a prancha mostra o detalhe real delas.
 * O quadro era uma caixa com o espelho em tiras, o fundo aberto entre as fileiras e as barras à vista; no produto a frente cobre tudo e só os
 * disjuntores aparecem, na janela. Mesmo núcleo das outras peças (js/hidpecafoto.js).
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   modelo 0, porta em faixa    ficha técnica Amanco Wavin FTC000021, p. 3 a 6: altura, largura, 100 de profundidade e 22 da FRENTE (a letra D é a
 *                               espessura da frente que fica para fora da parede, e não uma aba em volta, como o sistema lia até aqui); alojamento das
 *                               barras nas laterais, em cima e embaixo, torres do trilho, discos de 25 e 32 mm, travas de um quarto de volta.
 *                               Lido no desenho em escala: porta de 89 mm de altura, passo de 133 mm entre fileiras, frente 24 mm maior que a caixa de cada lado.
 *   modelo 1, porta basculante  catálogo WEG QDW 50161036, p. 2 e 5: porta de 127 mm que abre para cima, 34 mm de frente abaulada, caixa de 56 a 66 mm.
 *   modelo 3, porta inteira     ficha Schneider Easy9 EZ9E3408 (8 módulos, porta fumê: 210 × 208 × 96,3) e EZ9E3312 (caixa de 61 mm na parede): frente abaulada branca com a
 *                               porta fumê de lado a lado no meio, dobradiça lateral, caixa verde. Altura da porta (0,675 da frente) e das faixas: proporção da foto da ficha.
 *   modelo 2, chapa de aço      sem ficha lida: caixa, espelho inteiro e porta de chapa com fecho de fenda (forma usual; as medidas vêm da família).
 *   barra de neutro/terra       mesma ficha Wavin, p. 7 e 8: 9,6 × 6,3 mm, furos de 3,3 e dois de 5,5 mm; passo dos furos lido no desenho.
 *
 * SISTEMA: mm. x para a direita, y para cima (0 = meio do quadro), z = 0 no fundo da caixa e D na frente da porta fechada.
 *   o.nivel: 0 = perto (e folha) · 1 = médio · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI, TAU = PI * 2;
  function F() { if (global.HidPecaFoto) return global.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (e) { return null; } } return null; }
  function DI() { if (global.EleFotoDin) return global.EleFotoDin; if (typeof require === "function") { try { return require("./elefotodin.js"); } catch (e) { return null; } } return null; }

  /* ------------------------------------------------------------------ PLACA: contorno no plano (x, y) com furos, puxado em z. Casca fechada */
  function ret(x, y, w, h) { return [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]; }
  function redondo(x, y, w, h, r, k) {   /* retângulo de canto redondo, anti-horário */
    r = Math.min(r, w / 2 - 0.01, h / 2 - 0.01); if (!(r > 0.05) || !k) return ret(x, y, w, h); var o = [];
    [[1, -1, -PI / 2], [1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI]].forEach(function (c) { for (var i = 0; i <= k; i++) { var a = c[2] + PI / 2 * i / k; o.push([x + c[0] * (w / 2 - r) + r * Math.cos(a), y + c[1] * (h / 2 - r) + r * Math.sin(a)]); } }); return o;
  }
  /* rec = retângulo recuado, só na face da frente: a sombra de contato é por vértice, e sem um anel de pontos perto da borda o escuro do canto se
     espalhava pela face inteira (a chapa branca saía com um degradê até o meio) */
  function placa(m, C, furos, z0, z1, rec) {
    var H = F(), pts = [], fo, fs = []; furos = furos || [];
    function poe(L) { var a = pts.length; L.forEach(function (p) { pts.push(p); }); return L.map(function (p, i) { return a + i; }); }
    fo = poe(C); furos.forEach(function (f) { fs.push(poe(f)); });
    var T = H.chapa.triangular(pts, fo, fs); H.abrir(m);
    var f = m.v.length, t = f + pts.length; pts.forEach(function (p) { m.v.push([p[0], p[1], z0, 0]); }); pts.forEach(function (p) { m.v.push([p[0], p[1], z1, 0]); });
    T.forEach(function (q) { if (!rec) H.tri(m, t + q[0], t + q[1], t + q[2]); H.tri(m, f + q[0], f + q[2], f + q[1]); });
    if (rec) { var i0 = m.v.length, P2 = pts.concat(rec), rr = rec.map(function (p, i) { m.v.push([p[0], p[1], z1, 0]); return pts.length + i; }); void i0; H.chapa.triangular(P2, fo, [rr]).concat(H.chapa.triangular(P2, rr, fs)).forEach(function (q) { H.tri(m, t + q[0], t + q[1], t + q[2]); }); }
    function lado(L, vira) { for (var i = 0; i < L.length; i++) { var a = L[i], b = L[(i + 1) % L.length]; if (vira) { var c = a; a = b; b = c; } H.tri(m, f + a, f + b, t + b); H.tri(m, f + a, t + b, t + a); } }
    lado(fo, false); fs.forEach(function (L) { lado(L, true); }); H.fechar(m);
  }
  function cilindro(m, x, y, r, z0, z1, n) { placa(m, F().chapa.circulo(r, n).map(function (p) { return [x + p[0], y + p[1]]; }), [], z0, z1); }
  function tubo(m, x, y, sec, n) { F().torno(m, sec, n, { volta: true, eixo: [0, 0, 1], c: [x, y, 0] }); }   /* sec = [[z, r]…], seção fechada */

  /* ------------------------------------------------------------------ RISCO E GRAVAÇÃO (chapados; não entram na sombra de contato) */
  function anelRisco(m, poe, R, w, n, luz, pontes) {   /* círculo riscado: o contorno do disco de eletroduto; pontes = as quatro ligações que se quebram com o dedo */
    var H = F(), i, k = m.v.length; for (i = 0; i < n; i++) { var a = TAU * i / n; [R - w, R + w].forEach(function (r) { var p = poe(r * Math.cos(a), r * Math.sin(a)); m.v.push([p[0], p[1], p[2], luz]); }); }
    for (i = 0; i < n; i++) { if (pontes && i % (n / 4) === 1) continue; var j = (i + 1) % n; H.tri(m, k + 2 * i, k + 2 * i + 1, k + 2 * j + 1); H.tri(m, k + 2 * i, k + 2 * j + 1, k + 2 * j); }
  }
  function faixa(m, poe, x0, x1, y0, y1, luz) { var i = m.v.length; [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(function (q) { var p = poe(q[0], q[1]); m.v.push([p[0], p[1], p[2], luz || 0]); }); F().tri(m, i, i + 1, i + 2); F().tri(m, i, i + 2, i + 3); }

  /* ------------------------------------------------------------------ AS POSIÇÕES: o quadro montado (js/elefamiliasgeo.js) usa as mesmas */
  /* P em metros (o da família) → as cotas em mm: linhas (y das fileiras), zd (fundo do dispositivo), zp (frente do painel), janela, porta */
  function lugares(P) {
    var mod = Math.round(P.mod || 0), W = P.W * 1000, H = P.H * 1000, D = P.D * 1000, n = Math.max(1, Math.round(P.rows || 1)), cap = Math.max(1, Math.round(P.cap || 12)), i, y = [], q = {};
    q.mudo = P.mudo === 1; q.mod = mod; q.W = W; q.H = H; q.D = D; q.rows = n; q.cap = cap; q.df = mod === 2 ? 3 : Math.min(P.df > 0 ? P.df * 1000 : 22, D * 0.5); q.sob = Math.max(0, P.sob * 1000 || 0); q.t = Math.max(0.8, P.t * 1000 || 2.5);
    /* o fundo do dispositivo: a alavanca vai a 78,5 mm dele e tem de sobrar a porta (2,5) e uma folga (4). O painel fica 2,5 mm atrás da face do disjuntor (66,5) */
    q.zd = Math.min(20, Math.max(4, D - 85)); q.zp = q.zd + 64; q.zb = D - q.df;
    /* medida trocada à mão (mais fileiras na mesma altura): encosta as bordas antes de pôr um disjuntor em cima do outro (92 mm = o DPS, o mais alto deles) */
    var fol = n > 1 ? (H - (mod === 2 ? 185 : mod === 1 || mod === 3 ? 190 : 110)) / (n - 1) : 0; if (n > 1 && fol < 96) fol = Math.min(96, (H - 100) / (n - 1)); q.aperto = n > 1 && fol < 92;
    var passo = n > 1 ? Math.min(mod === 0 ? 133 : mod === 1 || mod === 3 ? 139 : 115, fol) : 0, sobe = mod === 2 ? Math.min(18, Math.max(0, H / 2 - 60 - passo * (n - 1) / 2) * 0.35) : 0;
    for (i = 0; i < n; i++) y.push(sobe + passo * (n - 1) / 2 - i * passo); q.y = y; q.passo = passo;
    q.jw = Math.min(cap * 17.7 + 6, W - 2 * q.sob - 2 * q.t - 8); q.jh = 48.5; q.dh = Math.min(mod === 1 ? 127 : mod === 3 ? H * 0.675 : 89.6, H - 30, n > 1 ? passo - 6 : 1e9); q.dw = mod === 1 ? Math.min(cap * 17.7 + 9, W - 32) : W;
    q.bw = W - 2 * q.sob; q.bh = H - 2 * q.sob; q.et = mod === 2 ? -34 : 34;   /* centro da etiqueta do circuito, a partir do eixo da fileira: na faixa do adesivo, acima da janela; na chapa, embaixo */
    q.ct = Math.min(cap * 17.7 / 2 + 11, q.bw / 2 - q.t - 15.6); q.av = mod === 0 && q.sob >= 11 && q.zb >= 45 ? Math.min(17, q.sob - 5) : 0;   /* meia distância entre as torres; quanto o alojamento da barra sai da caixa */
    if (!(W > 100 && H > 100 && D > 50 && q.bw > 90 && q.bh > 90)) throw new Error("medida fora do esperado (largura " + W + ", altura " + H + ", profundidade " + D + " mm)");
    return q;
  }
  /* as barras de neutro (à esquerda) e de terra: no PVC em faixa, em pé nos alojamentos laterais; nos outros, deitadas no pé da caixa, e em pé ao lado do trilho quando as duas não cabem na largura. Meio da barra, mm */
  function barras(q, L) {
    if (q.av > 6) return { vert: 1, x: q.bw / 2 + q.av - q.t - 6, y: 0, z: Math.max(q.t + 6, q.zb - 28) + 0.2 };
    if (2 * L + 30 <= q.bw - 2 * q.t) return { vert: 0, x: Math.min(q.bw / 2 - q.t - 10 - L / 2, q.bw * 0.24), y: -(q.bh / 2 - q.t - 11), z: q.t };
    return { vert: 1, x: q.bw / 2 - q.t - 6.5, y: 0, z: q.t };
  }

  /* ------------------------------------------------------------------ A CAIXA (dentro da parede) */
  function novas() { var G = {}, H = F(); ["corpo", "frente", "torre", "vidro", "fecho", "metal", "escuro", "costura", "marca", "pino"].forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; }); return G; }
  /* a caixa de PVC com o alojamento das barras no meio de cada lado: a parte da frente é mais larga ali. Uma casca só, sem face dentro de face */
  function caixaPvc(m, q, comAloj) {
    var bw = q.bw / 2, bh = q.bh / 2, t = q.t, zb = q.zb, zs = Math.max(t + 6, zb - 28), av = q.av, a = 38.5; if (!comAloj || av < 6) { bandeja(m, q.bw, q.bh, t, zb); return; }
    var hx = Math.min(a, bw - 24), hy = Math.min(Math.max(43, a * q.rows * 0.95), bh - 24), H = F();   /* a barra de 77 mm do quadro de 12 tem de caber de pé no alojamento lateral: com 38,5 a ponta dela aparecia do lado de fora */
    /* contorno com os pontos onde cada alojamento começa, para as duas alturas terem os mesmos vértices na emenda */
    function rt(d, e) { var x = bw - d, y = bh - d, kx = hx - e, ky = hy - e; return [[-x, -y], [-kx, -y], [kx, -y], [x, -y], [x, -ky], [x, ky], [x, y], [kx, y], [-kx, y], [-x, y], [-x, ky], [-x, -ky]]; }
    function al(d, e) { var x = bw - d, y = bh - d, kx = hx - e, ky = hy - e, s = av; return [[-x, -y], [-kx, -y], [-kx, -y - s], [kx, -y - s], [kx, -y], [x, -y], [x, -ky], [x + s, -ky], [x + s, ky], [x, ky], [x, y], [kx, y], [kx, y + s], [-kx, y + s], [-kx, y], [-x, y], [-x, ky], [-x - s, ky], [-x - s, -ky], [-x, -ky]]; }
    H.abrir(m);
    function anelZ(L, z) { var i0 = m.v.length; L.forEach(function (p) { m.v.push([p[0], p[1], z, 0]); }); return { i: i0, n: L.length }; }
    function parede(A, B, dentro) { for (var i = 0; i < A.n; i++) { var j = (i + 1) % A.n; if (dentro) { H.tri(m, A.i + j, A.i + i, B.i + i); H.tri(m, A.i + j, B.i + i, B.i + j); } else { H.tri(m, A.i + i, A.i + j, B.i + j); H.tri(m, A.i + i, B.i + j, B.i + i); } } }
    function chao(L, A, cima) { H.chapa.triangular(L, L.map(function (p, i) { return i; }), []).forEach(function (k) { if (cima) H.tri(m, A.i + k[0], A.i + k[1], A.i + k[2]); else H.tri(m, A.i + k[0], A.i + k[2], A.i + k[1]); }); }
    function chaoAnel(L, A) {   /* o fundo por dentro, com o anel que segura a sombra do canto (ver placa) */
      var e = Math.min(34, bw * 0.4), Q = ret(0, 0, 2 * (bw - e), 2 * (bh - e)), q0 = m.v.length, P2 = L.concat(Q), rr = Q.map(function (p, i) { m.v.push([p[0], p[1], t, 0]); return L.length + i; });
      H.chapa.triangular(P2, L.map(function (p, i) { return i; }), [rr]).forEach(function (k) { var v = k.map(function (x) { return x < L.length ? A.i + x : q0 + x - L.length; }); H.tri(m, v[0], v[1], v[2]); }); H.tri(m, q0, q0 + 1, q0 + 2); H.tri(m, q0, q0 + 2, q0 + 3);
    }
    var RO = rt(0, 0), RI = rt(t, t), AO = al(0, 0), AI = al(t, t), a0 = anelZ(RO, 0), a1 = anelZ(RO, zs - t), b0 = anelZ(AO, zs - t), b1 = anelZ(AO, zb), c0 = anelZ(RI, t), c1 = anelZ(RI, zs), d0 = anelZ(AI, zs), d1 = anelZ(AI, zb);
    chao(RO, a0, false); parede(a0, a1, false); parede(b0, b1, false); chaoAnel(RI, c0); parede(c0, c1, true); parede(d0, d1, true);
    /* os degraus dos alojamentos: por fora olhando para trás, por dentro olhando para a frente */
    [[1, 2, 3, 4], [6, 7, 8, 9], [11, 12, 13, 14], [16, 17, 18, 19]].forEach(function (p) {
      H.tri(m, b0.i + p[0], b0.i + p[2], b0.i + p[1]); H.tri(m, b0.i + p[0], b0.i + p[3], b0.i + p[2]); H.tri(m, d0.i + p[0], d0.i + p[1], d0.i + p[2]); H.tri(m, d0.i + p[0], d0.i + p[2], d0.i + p[3]);
    });
    /* a borda da frente */
    var T = H.chapa.triangular(AO.concat(AI), AO.map(function (p, i) { return i; }), [AI.map(function (p, i) { return AO.length + i; })]);
    T.forEach(function (k) { var v = k.map(function (x) { return x < AO.length ? b1.i + x : d1.i + x - AO.length; }); H.tri(m, v[0], v[1], v[2]); });
    H.fechar(m);
  }
  /* bandeja simples: caixa aberta na frente, parede t */
  function bandeja(m, w, h, t, z1, r, k) {
    var H = F(), O = redondo(0, 0, w, h, r || 0, k || 0), I = redondo(0, 0, w - 2 * t, h - 2 * t, r ? Math.max(0.3, r - t) : 0, k || 0); H.abrir(m);
    function an(L, z) { return H.anel(m, L.map(function (p) { return [p[0], p[1], z, 0]; })); }
    var a = an(O, 0), b = an(O, z1), c = an(I, z1), d = an(I, t), n = O.length, i, T = H.chapa.triangular(O, O.map(function (p, j) { return j; }), []);
    H.liga(m, a, b); H.liga(m, b, c); H.liga(m, c, d); T.forEach(function (q) { H.tri(m, a.i + q[0], a.i + q[2], a.i + q[1]); H.tri(m, d.i + q[0], d.i + q[1], d.i + q[2]); }); H.fechar(m);
  }
  function caixa(G, q, nv) {
    var chapa = q.mod === 2, i; if (chapa) bandeja(G.corpo, q.bw, q.bh, q.t, q.zb + (q.sob ? 0 : q.df)); else caixaPvc(G.corpo, q, q.mod === 0 && nv < 2);
    if (nv === 2) return;
    var bw = q.bw / 2, bh = q.bh / 2, zm = q.zb * 0.46, n = nv === 0 ? 24 : 12, w = nv === 0 ? 0.35 : 0.5, L = -0.5;
    /* os discos de eletroduto que se tiram com o dedo: 25 e 32 mm no PVC (ficha); na chapa, o furo com o tampão. Riscados por fora e por dentro */
    function disco(R, fora, dentro) { anelRisco(G.costura, fora, R, w, n, L, true); if (nv === 0) anelRisco(G.costura, dentro, R, w, n, L, true); }
    var lat = q.rows > 1 ? [[-108.5, 14.5], [-65, 11.6], [-22, 14.5], [22, 14.5], [65, 11.6], [108.5, 14.5]] : [[-Math.min(58, bh - 18), 14.5], [-19, 11.6], [19, 11.6], [Math.min(58, bh - 18), 14.5]], e = 0.05, t = q.t;
    if (q.mod === 0) lat = lat.filter(function (d) { return Math.abs(d[0]) < bh - 15; });
    [-1, 1].forEach(function (s) {
      lat.forEach(function (d) { disco(d[1], function (u, v) { return [s * (bw + e), d[0] + v, zm + (s > 0 ? -u : u)]; }, function (u, v) { return [s * (bw - t - e), d[0] + v, zm + (s > 0 ? u : -u)]; }); });
      [[bw - 20, 11.6], [bw - 61, 14.5], [-(bw - 61), 14.5], [-(bw - 20), 11.6]].forEach(function (d) { if (Math.abs(d[0]) < 12 && d[0] < 0 || bw < 60 && d[1] > 12) return; disco(d[1], function (u, v) { return [d[0] + u, s * (bh + e), zm + (s > 0 ? -v : v)]; }, function (u, v) { return [d[0] + u, s * (bh - t - e), zm + (s > 0 ? v : -v)]; }); if (!chapa) disco(d[1], function (u, v) { return [d[0] - u, s * (bh - 21.6) + v, -e]; }, function (u, v) { return [d[0] + u, s * (bh - 21.6) + v, t + e]; }); });
    });
    if (q.mod === 0 && nv === 0) { marcaAmanco(G.costura, 0, 0, 42, frenteDe(t), -0.3); }
    /* as torres que seguram o trilho e deixam a altura ajustável; na chapa, dois calços */
    var zt = q.zd + 5.5 - 7.5, ct = q.ct; if (zt > t + 1.5) q.y.forEach(function (y) { [-1, 1].forEach(function (s) {
      var x = s * ct; if (chapa || zt < 8) { placa(G.torre, ret(x, y, 14, 22), [], t - 0.2, zt); return; }
      var ro = Math.min(23, bw - t - 0.6 - ct); tubo(G.torre, x, y, [[t - 0.2, ro], [zt - 2.5, Math.min(14, ro - 1)], [zt - 2.5, Math.min(11.6, ro - 3)], [t - 0.2, ro - 2.4]], nv === 0 ? 28 : 12); placa(G.torre, ret(x, y, 16, 20), [], t - 0.2, zt);
      if (nv === 0) [-1, 1].forEach(function (c) { placa(G.torre, ret(x + s * 6.5, y + c * 13.4, 5, 5), [], zt - 6, zt + 5.5); });
    }); });
    /* as quatro orelhas de parafuso, na altura da borda */
    if (q.mod === 0 && nv === 0 && q.sob > 14) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
      var c = [s[0] * (bw + 8.5), s[1] * (bh + 8.5)];   /* o braço sai do canto da caixa em diagonal */
      cilindro(G.corpo, c[0], c[1], 6.6, q.zb - 5, q.zb - 0.4, 14); placa(G.corpo, F().chapa.virado([[c[0] - s[0] * 17, c[1] - s[1] * 8.4], [c[0] - s[0] * 8.4, c[1] - s[1] * 17], [c[0] - s[0] * 8.4, c[1] - s[1] * 13], [c[0] + s[0] * 4.6, c[1] - s[1] * 4.6], [c[0] - s[0] * 4.6, c[1] + s[1] * 4.6], [c[0] - s[0] * 13, c[1] - s[1] * 8.4]]), [], q.zb - 4.9, q.zb - 0.5);
      placa(G.escuro, F().chapa.circulo(2.4, 10).map(function (p) { return [c[0] + p[0], c[1] + p[1]]; }), [], q.zb - 0.42, q.zb - 0.34);
    });
  }

  /* a marca da linha do catálogo: as três curvas que afinam nas pontas e o nome. `larg` = largura total */
  function marcaAmanco(m, x, y, larg, poe, luz) {
    var k = larg / 38, i, j, n = 8, H = F(), x0 = x - larg / 2;
    [[0, 6.4, 7.6, 0.75], [2.7, 5.6, 6.6, 0.65], [5.1, 4.4, 5.6, 0.55]].forEach(function (c) {
      var a = m.v.length; for (i = 0; i <= n; i++) { var u = i / n, e = c[3] * Math.sin(PI * Math.max(0.03, Math.min(0.97, u))), px = c[0] + c[1] * u * u, py = c[2] * (u - 0.5), dx = 2 * c[1] * u, dy = c[2], l = Math.sqrt(dx * dx + dy * dy); [-1, 1].forEach(function (s) { var p = poe(x0 + k * (px + s * e * dy / l), y + k * (py - s * e * dx / l)); m.v.push([p[0], p[1], p[2], luz || 0]); }); }
      for (j = 0; j < n; j++) { H.tri(m, a + 2 * j, a + 2 * j + 1, a + 2 * j + 3); H.tri(m, a + 2 * j, a + 2 * j + 3, a + 2 * j + 2); }
    });
    DI().texto(m, "AMANCO", x0 + 11 * k, y - 0.4 * k, 4.9 * k, poe, { luz: luz, peso: 0.17, esp: 0.24 });
  }
  /* a marca da outra linha é toda de traço reto: o quadro aberto em volta e as três letras dentro */
  function marcaWeg(m, x, y, a, poe) {
    [[0, 1, 0.93, 1], [0, 0.08, 0.3, 1], [0, 1, 0, 0.07], [0.92, 1, 0, 0.72], [0.14, 0.21, 0.3, 0.72], [0.28, 0.35, 0.3, 0.72], [0, 0.35, 0.3, 0.37], [0.43, 0.5, 0.3, 0.72], [0.43, 0.64, 0.65, 0.72], [0.43, 0.64, 0.3, 0.37], [0.5, 0.64, 0.47, 0.54], [0.57, 0.64, 0.47, 0.72], [0.72, 0.79, 0.3, 0.72], [0.72, 1, 0.65, 0.72], [0.72, 1, 0.3, 0.37]]
      .forEach(function (r) { faixa(m, poe, x + a * r[0], x + a * r[1], y + a * 0.92 * r[2], y + a * 0.92 * r[3]); });
  }

  /* ------------------------------------------------------------------ A FRENTE */
  function frenteDe(z) { return function (x, y) { return [x, y, z + 0.05]; }; }
  function trava(G, x, y, z, nv) {   /* o fecho de um quarto de volta, com a fenda em cruz e as duas posições escritas */
    if (nv === 2) return; var n = nv === 0 ? 28 : 12, f = frenteDe(z + 0.8), t = DI();
    cilindro(G.fecho, x, y, 10.4, z - 0.4, z + 0.8, n); anelRisco(G.costura, function (u, v) { return [x + u, y + v, z + 0.05]; }, 12.2, 0.35, n, -0.45);
    faixa(G.escuro, f, x - 5.2, x + 5.2, y - 0.7, y + 0.7); faixa(G.escuro, f, x - 0.7, x + 0.7, y - 5.2, y + 5.2);
    /* a palavra de lado fica sempre para FORA da janela (na esquerda lê de baixo para cima, na direita de cima para baixo) */
    if (nv === 0 && t) { var s = x < 0 ? -1 : 1; t.texto(G.escuro, "ABERTO", x, y + 13.8, 2.3, frenteDe(z), { alinha: "centro", peso: 0.14 }); t.texto(G.escuro, "TRAVADO", 0, 0, 2.3, function (u, v) { return [x + s * (16.6 + v), y - s * u, z + 0.05]; }, { alinha: "centro", peso: 0.14 }); }
  }
  function nasFileiras(q, f) { q.y.forEach(function (y, i) { f(y, i); }); }
  /* modelo 0: faixa fixa em cima, embaixo e entre as fileiras; no lugar de cada porta, o painel recuado com a janela dos disjuntores */
  function frenteFaixa(G, q, nv) {
    var W = q.W, H = q.H, D = q.D, k = nv === 0 ? 3 : 0, cortes = [H / 2], i, ch = nv === 2 ? 0 : 0.8;
    nasFileiras(q, function (y) { cortes.push(y + q.dh / 2, y - q.dh / 2); }); cortes.push(-H / 2);
    for (i = 0; i < cortes.length; i += 2) { var y1 = cortes[i], y0 = cortes[i + 1]; if (y1 - y0 < 1) continue;
      DI().barra(G.frente, F().chapa.virado(ch ? [[q.zb, y0], [D - ch, y0], [D, y0 + ch], [D, y1 - ch], [D - ch, y1], [q.zb, y1]] : [[q.zb, y0], [D, y0], [D, y1], [q.zb, y1]]), -W / 2, W / 2, ch); }
    nasFileiras(q, function (y, j) {
      placa(G.frente, ret(0, y, W - 0.6, q.dh), [redondo(0, y, q.jw, q.jh, 1.5, k ? 2 : 0)], q.zp - 2.5, q.zp, nv < 2 ? ret(0, y, W - 14, q.jh + (q.dh - q.jh) * 0.5) : null);
      if (nv === 2) return;
      [-1, 1].forEach(function (s) { placa(G.frente, ret(s * (W / 2 - 1.5), y, 2.4, q.dh), [], q.zb, q.zp + 4); if (W / 2 - q.jw / 2 > 46) placa(G.frente, ret(s * (W / 2 - 23.5 - 9.7), y, 19.5, q.dh), [], q.zp - 0.4, q.zp + 1.2); });
      /* a faixa do adesivo de identificação, acima da janela */
      if (q.dh > 84) { var L = -0.3, f = frenteDe(q.zp), x = q.jw / 2, a = y + q.et - 9.5, b = a + 19; if (b < y + q.dh / 2 - 0.5) [[-x, x, a - 0.2, a + 0.2], [-x, x, b - 0.2, b + 0.2], [-x - 0.2, -x + 0.2, a, b], [x - 0.2, x + 0.2, a, b]].forEach(function (r) { faixa(G.costura, f, r[0], r[1], r[2], r[3], L); }); }
      var xt = q.jw / 2 + 13.8; if (xt + 12 < W / 2 - 4) [-1, 1].forEach(function (s) { trava(G, s * xt, y, q.zp, nv); });
    });
    if (nv === 0) marcaAmanco(G.costura, 0, -H / 2 + (H / 2 - q.dh / 2 + q.y[q.rows - 1]) * 0.58, 42, frenteDe(D), -0.2);
  }
  /* modelo 1: a frente abaulada. z da superfície em y, com a barriga no eixo da porta */
  function arco(q) { var z0 = q.zb + 9, z1 = q.D - 9; return function (y) { var u = y / (q.H / 2); return z1 - (z1 - z0) * u * u; }; }
  function curva(q, y0, y1, k, esp, z) {   /* perfil (z, y) de um trecho da frente, com a espessura para dentro; k = divisões ou a lista de alturas */
    var a = [], b = [], i, f = z || arco(q), Y = Array.isArray(k) ? k.filter(function (y) { return y > y0 - 0.01 && y < y1 + 0.01; }) : null; if (!Y) { Y = []; for (i = 0; i <= k; i++) Y.push(y0 + (y1 - y0) * i / k); }
    Y.forEach(function (y) { a.push([f(y), y]); b.unshift([f(y) - esp, y]); }); return F().chapa.virado(a.concat(b));
  }
  /* as alturas onde a frente dobra: as MESMAS na lateral e nas faixas do meio, senão a emenda entre elas aparece como um risco */
  function alturas(q, k) {
    var Y = [-q.H / 2, q.H / 2], i, u, n; q.y.forEach(function (y) { Y.push(y - q.dh / 2, y + q.dh / 2); }); n = Y.length;   /* as bordas da porta mandam: divisão a menos de 2 mm delas não entra */
    for (i = 1; i < k; i++) { u = -q.H / 2 + q.H * i / k; if (!Y.slice(0, n).some(function (y) { return Math.abs(y - u) < 2; })) Y.push(u); } return Y.sort(function (a, b) { return a - b; });
  }
  function frenteJanela(G, q, nv) {
    var W = q.W, H = q.H, k = nv === 0 ? 14 : nv === 1 ? 6 : 2, z = arco(q), B = DI().barra, lw = (W - q.dw) / 2, yA = q.y[0] + q.dh / 2, yB = q.y[q.rows - 1] - q.dh / 2, i, Y = alturas(q, k);
    if (lw > 0.5) [-1, 1].forEach(function (s) { var a = s < 0 ? -W / 2 : W / 2 - lw; B(G.frente, curva(q, -H / 2, H / 2, Y, 2.5), a, a + lw, 0); });
    B(G.frente, curva(q, yA, H / 2, Y, 2.5), -q.dw / 2, q.dw / 2, 0); B(G.frente, curva(q, -H / 2, yB, Y, 2.5), -q.dw / 2, q.dw / 2, 0);
    for (i = 1; i < q.rows; i++) B(G.frente, curva(q, q.y[i] + q.dh / 2, q.y[i - 1] - q.dh / 2, Y, 2.5), -q.dw / 2, q.dw / 2, 0);
    /* a saia, da borda da frente até a parede */
    if (nv < 2) { [-1, 1].forEach(function (s) { placa(G.frente, ret(0, s * (H / 2 - 1.25), W, 2.5), [], q.zb, z(H / 2) - 1); B(G.frente, F().chapa.virado(perfilSaia(q, nv === 0 ? 10 : 4)), s < 0 ? -W / 2 : W / 2 - 2.5, s < 0 ? -W / 2 + 2.5 : W / 2, 0); }); }
    nasFileiras(q, function (y, j) {
      var inteira = q.mod === 3, pw = inteira ? W - 5.4 : q.dw + 3; placa(G.frente, ret(0, y, pw, q.dh + 3), [redondo(0, y, q.jw, q.jh, 1.2, nv === 0 ? 2 : 0)], q.zp - 2.5, q.zp, nv < 2 ? ret(0, y, (q.jw + q.dw) / 2, q.jh + (q.dh - q.jh) * 0.6) : null);
      if (nv === 2) return;
      /* as paredes do vão da porta */
      [-1, 1].forEach(function (s) { if (!inteira) placa(G.frente, ret(s * (q.dw / 2 + 0.75), y, 1.5, q.dh), [], q.zp - 2, z(Math.abs(y) + q.dh / 2) - 0.6); placa(G.frente, ret(0, y + s * (q.dh / 2 + 0.75), pw, 1.5), [], q.zp - 2, z(Math.abs(y + s * q.dh / 2)) - 0.9); });
      if (inteira) { [-1, 1].forEach(function (s) { cilindro(G.fecho, s * (W / 2 - 13), y, 5, q.zp - 0.2, q.zp + 1.4, nv === 0 ? 20 : 10); if (nv === 0) faixa(G.escuro, frenteDe(q.zp + 1.4), s * (W / 2 - 13) - 3.4, s * (W / 2 - 13) + 3.4, y - 0.6, y + 0.6); }); return; }   /* os dois parafusos do painel, que se veem atrás da porta */
      /* o rebaixo para o dedo, embaixo da porta */
      var yb = y - q.dh / 2 - 0.4, r = Math.min(30, q.dw * 0.37), fd = Math.min(11, j < q.rows - 1 ? q.passo - q.dh - 1.5 : 11), P = [], n; if (yb - 14 > -H / 2) { P = redondo(0, yb, 2 * r, 2 * fd, fd * 0.9, nv === 0 ? 5 : 3).filter(function (p) { return p[1] <= yb + 0.01; }).sort(function (a, b) { return a[0] - b[0]; }); P.unshift([-r, yb]); P.push([r, yb]); n = P.length - 1;
        for (i = 0; i < n; i++) { var c = [P[i], P[i + 1]], v0 = G.costura.v.length; [[0, yb], c[0], c[1]].forEach(function (p, h) { G.costura.v.push([p[0], p[1], z(p[1]) + 0.06, h ? -0.3 : -0.1]); }); F().tri(G.costura, v0, v0 + 1, v0 + 2); } }
      if (nv === 0) { faixa(G.costura, frenteDe(q.zp), -q.jw / 2, q.jw / 2, y + 44, y + 44.4, -0.3); if (!j && !q.mudo) DI().texto(G.marca, "QDW02-" + q.cap * q.rows, -q.jw / 2 + 2, y + 52, 4.6, frenteDe(q.zp), { peso: 0.2 }); }
    });
    if (nv === 0 && q.mod === 3 && !q.mudo) DI().texto(G.costura, "Easy9", -W / 2 + 12, H / 2 - Math.min(24, (H / 2 - yA) * 0.55), 6, function (x, y) { return [x, y, z(y) + 0.08]; }, { peso: 0.16 });
    if (nv === 0 && q.mod === 1 && !q.mudo) marcaWeg(G.marca, -W / 2 + 16, H / 2 - Math.min(30, (H / 2 - yA) * 0.5) - 5, 14, function (x, y) { return [x, y, z(y) + 0.08]; });
  }
  function perfilSaia(q, k) { var z = arco(q), a = [], i; for (i = 0; i <= k; i++) { var y = -q.H / 2 + q.H * i / k; a.push([z(y) - 1, y]); } a.push([q.zb, q.H / 2], [q.zb, -q.H / 2]); return a; }
  /* modelo 2: o espelho inteiro de chapa, com uma janela por fileira, preso por quatro parafusos; e a moldura, no de embutir */
  function frenteChapa(G, q, nv) {
    var w = q.bw - 2 * q.t - 3, h = q.bh - 2 * q.t - 3, n = nv === 0 ? 14 : 8;
    placa(G.frente, ret(0, 0, w, h), q.y.map(function (y) { return ret(0, y, q.jw, q.jh); }), q.zp - 1.2, q.zp, nv < 2 ? ret(0, 0, Math.max(w - 36, (w + q.jw) / 2), h - 36) : null);
    if (q.sob > 0.5) placa(G.corpo, ret(0, 0, q.W, q.H), [ret(0, 0, q.bw - 2 * q.t, q.bh - 2 * q.t)], q.D - 4.6, q.D - 3.4);
    if (nv < 2) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { var x = s[0] * (w / 2 - 9), y = s[1] * (h / 2 - 9); cilindro(G.metal, x, y, 4, q.zp - 0.2, q.zp + 1.6, n); faixa(G.escuro, frenteDe(q.zp + 1.6), x - 3, x + 3, y - 0.5, y + 0.5); });
  }

  /* ------------------------------------------------------------------ A PORTA (na posição dela: a conta da dobradiça é feita aqui) */
  /* gira em volta do eixo vertical em (x0, z0) ou do horizontal em (y0, z0), só os vértices postos a partir de `de` */
  function girar(m, de, vertical, a0, z0, ang) {
    var c = Math.cos(ang), s = Math.sin(ang); for (var i = de; i < m.v.length; i++) { var p = m.v[i], u = (vertical ? p[0] : p[1]) - a0, z = p[2] - z0, u2 = u * c + z * s, z2 = -u * s + z * c; if (vertical) p[0] = a0 + u2; else p[1] = a0 + u2; p[2] = z0 + z2; }
  }
  /* onde a porta gira e para onde abre; o diagrama colado nela e a parte móvel do 3D (js/elefamiliasgeo.js) usam a mesma conta.
     ⚠ 29/12/2026 (pedido 251): abria a 100° e 105°, e de frente o diagrama colado por dentro ficava de lado, sem dar para ler. A 150° e 130° quem está na frente do quadro lê os circuitos */
  var ABRE_CIMA = 150, ABRE_LADO = 130;
  function dobradica(q) {
    if (q.mod === 3) return { vertical: true, x: -q.W / 2, z: q.D - 14, ang: -PI * ABRE_LADO / 180 };
    if (q.mod === 1) return { vertical: false, z: q.D - 14, ang: PI * ABRE_CIMA / 180 };
    return { vertical: true, x: q.mod === 2 ? -(q.sob ? q.bw / 2 + 4 : q.W / 2) : -q.W / 2, z: q.D - 1, ang: -PI * ABRE_LADO / 180 };
  }
  function curvaPorta(q, y) {   /* z da face de fora da porta basculante na fileira de eixo y */
    var zi = arco(q)(Math.abs(y) + q.dh / 2) + 1.6, h2 = q.dh / 2 - 0.4; return { h2: h2, zi: zi, z: function (v) { var u = (v - y) / h2; return q.D - (q.D - zi) * u * u; } };
  }
  /* fil = só a porta dessa fileira (cada uma abre sozinha no 3D); sem ele, todas */
  function portas(G, q, nv, fume, aberta, fil) {
    var marcas = {}, k; function nasPortas(fn) { nasFileiras(q, function (y, i) { if (fil == null || fil === i) fn(y, i); }); } for (k in G) marcas[k] = G[k].v.length;
    function abre(y) { var d = dobradica(q); for (var g in G) { if (aberta) girar(G[g], marcas[g], d.vertical, d.vertical ? d.x : y + q.dh / 2, d.z, d.ang); marcas[g] = G[g].v.length; } }
    if (q.mod === 0) nasPortas(function (y) {
      var w = q.W, h = q.dh - 1.2, z1 = q.D, ab = 13;
      /* a tampa: frente de 2 mm com as duas laterais dobradas para trás */
      if (fume) { placa(G.frente, ret(0, y, w, h), [redondo(0, y, w - 30, h - 24, 3, nv === 0 ? 3 : 0)], z1 - 2, z1); placa(G.vidro, ret(0, y, w - 29, h - 23), [], z1 - 1.8, z1 - 0.6); }
      else placa(G.frente, ret(0, y, w, h), [], z1 - 2, z1);
      if (nv < 2) { [-1, 1].forEach(function (s) { placa(G.frente, ret(s * (w / 2 - 1), y, 2, h), [], z1 - ab, z1 - 1.9); }); [-1, 1].forEach(function (s) { placa(G.frente, ret(0, y + s * (h / 2 - 0.8), w - 4, 1.6), [], z1 - 5, z1 - 1.9); });
        [-1, 1].forEach(function (s) { faixa(G.costura, frenteDe(z1 - 0.45), -w / 2, w / 2, y + s * (h / 2 + 0.3) - 0.45, y + s * (h / 2 + 0.3) + 0.45, -0.72); }); }   /* o vão entre a porta e a frente: na foto é uma linha escura em volta da porta */
      abre(y);
    });
    else if (q.mod === 1 || q.mod === 3) nasPortas(function (y) {
      var cp = curvaPorta(q, y), zi = cp.zi, sup = cp.z, h2 = cp.h2, k2 = nv === 0 ? 12 : nv === 1 ? 6 : 3, m = fume ? G.vidro : G.frente, w = q.dw - 0.8;
      DI().barra(m, curva(q, y - h2, y + h2, k2, 2.2, sup), -w / 2, w / 2, 0);
      if (nv < 2) [-1, 1].forEach(function (s) { var a = [], i; for (i = 0; i <= k2; i++) { var v = y - h2 + 2 * h2 * i / k2; a.push([sup(v) - 1.5, v]); } a.push([zi - 5, y + h2], [zi - 5, y - h2]); DI().barra(m, F().chapa.virado(a), s < 0 ? -w / 2 : w / 2 - 2, s < 0 ? -w / 2 + 2 : w / 2, 0); });
      if (nv === 0 && q.mod === 3) {   /* a pega: o rebaixo em meia-lua da borda direita (foto) */
        var rm = Math.min(46, h2 * 0.72), pa = [], pb = [], i0 = G.escuro.v.length, na = 14, ia; for (ia = 0; ia <= na; ia++) { var g = -1 + 2 * ia / na, ye = y + rm * g, xe = w / 2 - 2 - 9 * (1 - g * g); pa.push([xe, ye]); pb.push([xe - 1.1, ye]); }
        pa.concat(pb).forEach(function (p) { G.escuro.v.push([p[0], p[1], sup(p[1]) + 0.06, 0]); }); for (ia = 0; ia < na; ia++) { F().tri(G.escuro, i0 + ia, i0 + ia + 1, i0 + na + 1 + ia); F().tri(G.escuro, i0 + ia + 1, i0 + na + 2 + ia, i0 + na + 1 + ia); }
      }
      abre(y);
    });
    else {
      var emb = q.sob > 0.5, pw = emb ? q.bw + 8 : q.W, ph = emb ? q.bh + 8 : q.H, xf = pw / 2 - 16, zf = q.D;
      placa(G.frente, redondo(0, 0, pw, ph, 2, nv === 0 ? 2 : 0), [], zf - 1.2, zf);
      if (nv < 2) { [-1, 1].forEach(function (s) { placa(G.frente, ret(s * (pw / 2 - 0.7), 0, 1.2, ph - 1), [], zf - (emb ? 3.2 : 12), zf - 1.1); placa(G.frente, ret(0, s * (ph / 2 - 0.7), pw - 3, 1.2), [], zf - (emb ? 3.2 : 12), zf - 1.1); });
        cilindro(G.metal, xf, 0, 9, zf - 0.2, zf + 1.4, nv === 0 ? 24 : 12); cilindro(G.metal, xf, 0, 6.4, zf + 1.3, zf + 2.6, nv === 0 ? 24 : 12); faixa(G.escuro, frenteDe(zf + 2.6), xf - 5, xf + 5, -0.8, 0.8);
        if (nv === 0) placa(G.metal, ret(xf, -9, 9, 30), [], zf - 6, zf - 3.5); }
      abre(0);
    }
  }

  /* ------------------------------------------------------------------ O QUE O PROJETO ESCREVE NO QUADRO (chapado; muda com o projeto e por isso não entra na malha guardada) */
  function pronta(m, material, nome) {   /* Bruta → { v (m), f } */
    var k = F().vincar(m, 34); return { material: material, nome: nome, v: k.pos.map(function (x) { return Math.round(x * 1e6) / 1e6; }), f: k.idx };
  }
  /* a etiqueta de cada dispositivo, na faixa do adesivo do espelho. itens: [{ fileira, coluna, modulos, etiqueta }] (a coluna em módulos) */
  function etiquetas(P, itens) {
    var q = lugares(P), H = F(), b = H.Bruta(), e = H.Bruta(), D = DI(), z = q.zp + 0.12; itens.forEach(function (it) {
      if (!it.etiqueta || q.y[it.fileira] == null) return; var x = (-q.cap / 2 + it.coluna + it.modulos / 2) * 17.7, y = q.y[it.fileira] + q.et, w = it.modulos * 17.7 - 1.2, h = 4.4, l = D.larguraTexto(it.etiqueta, h), lx = 1;
      w = Math.min(w, Math.max(16.5, l + 5)); if (l > w - 1.6) { h = Math.max(2.6, h * (w - 1.6) / l); l = D.larguraTexto(it.etiqueta, h); if (l > w - 1.6) lx = Math.max(0.5, 1 - (l - w + 1.6) / (it.etiqueta.length * h * 4 / 6)); }
      faixa(b, function (u, v) { return [x + u, y + v, z]; }, -w / 2, w / 2, -4.6, 4.6); D.texto(e, it.etiqueta, x, y, h, function (u, v) { return [u, v, z + 0.08]; }, { alinha: "centro", peso: 0.17, lx: lx });
    });
    return b.f.length ? [pronta(b, "isolação branca", "Etiquetas"), pronta(e, "borracha preta", "Texto das etiquetas")] : [];
  }
  /* o DIAGRAMA colado na face de DENTRO da porta (28/12/2026), só com ela aberta. No quadro de uma porta por fileira, cada porta leva os circuitos da fileira dela.
   * dg: { titulo, linhas: [{ id, rotulo, secao, nome, dr, fileira }] }. Nenhum número é calculado aqui: é o projeto gravado.
   * ⚠ Quem olha por dentro vê o x ao contrário (sem isso o texto sai espelhado); e a porta que abre para CIMA é lida por baixo, com o pé do texto na dobradiça. */
  function diagrama(P, dg, fil) {   /* P.ab = 0: na porta fechada (a parte móvel gira os dois juntos). fil = só a porta dessa fileira */
    var q = lugares(P), H = F(), b = H.Bruta(), e = H.Bruta(), d = dobradica(q), uma = q.mod === 2;
    (uma ? [0] : q.y).forEach(function (y, k) {
      if (fil != null && fil !== k) return; var L = dg.linhas.filter(function (l) { return uma || (l.fileira || 0) === k; }); if (!L.length && k) return;
      var sw = uma ? (q.sob > 0.5 ? q.bw + 8 : q.W) - 44 : q.mod === 1 ? q.dw - 14 : q.W - 24, sh = uma ? (q.sob > 0.5 ? q.bh + 8 : q.H) - 44 : q.mod === 1 ? q.dh - 22 : q.dh - 13; if (sw < 50 || sh < 35) return;
      var cp = q.mod === 1 ? curvaPorta(q, y) : null, b0 = b.v.length, e0 = e.v.length;
      function poe(alt) { return function (u, v) { return q.mod === 1 ? [-sw / 2 + u, y - v, cp.z(y - v) - 2.35 - alt] : [sw / 2 - u, y + v, q.D - (uma ? 1.35 : 2.15) - alt]; }; }
      folha(b, e, sw, sh, poe(0), poe(0.08), (uma || !k ? dg.titulo : "DIAGRAMA DO QUADRO") + (!uma && q.rows > 1 ? " - FILEIRA " + (k + 1) : ""), L, q.mod === 1);
      if (P.ab !== 0) [[b, b0], [e, e0]].forEach(function (g) { girar(g[0], g[1], d.vertical, d.vertical ? d.x : y + q.dh / 2, d.z, d.ang); });
    });
    return b.f.length ? [pronta(b, "isolação branca", "Diagrama da porta"), pronta(e, "borracha preta", "Texto do diagrama")] : [];
  }
  function folha(b, e, sw, sh, pb, pe, titulo, L, curva) {
    var D = DI(), i, n = curva ? 10 : 1, hm = 7.5; for (i = 0; i < n; i++) faixa(b, pb, 0, sw, -sh / 2 + sh * i / n, -sh / 2 + sh * (i + 1) / n);
    function cabe(s, h, w) { var a = h * (0.85 * 4 / 6 + 0.28), m = Math.max(0, Math.floor((w + h * 0.28) / a)); return s.length > m ? s.slice(0, m) : s; }
    function esc(s, x, y, h, w) { D.texto(e, cabe(String(s == null ? "" : s), h, w), x, y, h, pe, { lx: 0.85, esp: 0.28, peso: 0.18 }); }
    function risca(x0, x1, y0, y1) { var k = curva ? Math.max(1, Math.ceil((y1 - y0) / 8)) : 1, j; for (j = 0; j < k; j++) faixa(e, pe, x0, x1, y0 + (y1 - y0) * j / k, y0 + (y1 - y0) * (j + 1) / k); }
    esc(titulo, 4, sh / 2 - 5, Math.min(4.4, sw / 40), sw - 8); risca(4, sw - 4, sh / 2 - 8.6, sh / 2 - 8.1);
    if (!L.length) return;
    var util = sh - 10 - hm, nc = Math.max(1, Math.ceil(L.length * 4.6 / util)); if (sw > 2.4 * sh && L.length > 5) nc = Math.max(nc, 2); var lin = Math.ceil(L.length / nc), passo = Math.min(9.5, util / lin), h = Math.max(2.5, Math.min(4.2, passo * 0.56)), wc = (sw - 6) / nc, a = h * 0.847, c;
    for (c = 0; c < nc; c++) {
      var G = L.slice(c * lin, (c + 1) * lin); if (!G.length) continue; var x = 4 + c * wc, y0 = sh / 2 - 10 - hm, hc = Math.min(2.6, h), X = [x + 11, x + 11 + 4.2 * a, x + 11 + 9 * a, x + 11 + 14 * a], fim = x + wc - 5, temDr = G.some(function (l) { return l.dr; }), xd = temDr ? fim - 4.4 * a : fim;
      [["CIRC", X[0], X[1]], ["DISJ", X[1], X[2]], ["MM2", X[2], X[3]], ["USO", X[3], xd]].concat(temDr ? [["DR", xd, fim]] : []).forEach(function (t) { esc(t[0], t[1], y0 + 3.4, hc, t[2] - t[1] - 0.6); });
      risca(x, x + 0.9, y0 - (G.length - 0.5) * passo - 0.3, y0 + 0.5);   /* o barramento */
      G.forEach(function (l, j) {
        var y = y0 - (j + 0.5) * passo; risca(x + 0.9, x + 3.6, y - 0.22, y + 0.22); risca(x + 6.6, x + 9.4, y - 0.22, y + 0.22);
        var v0 = e.v.length; [[3.6, -0.22], [3.6, 0.22], [6.5, 1.9], [6.7, 1.5]].forEach(function (t) { var s = pe(x + t[0], y + t[1]); e.v.push([s[0], s[1], s[2], 0]); }); F().tri(e, v0, v0 + 3, v0 + 2); F().tri(e, v0, v0 + 2, v0 + 1);   /* o contato aberto do disjuntor no unifilar */
        esc(l.id, X[0], y, h, X[1] - X[0] - 0.6); esc(l.rotulo, X[1], y, h, X[2] - X[1] - 0.6); esc(l.secao, X[2], y, h, X[3] - X[2] - 0.6); esc(l.nome, X[3], y, h, xd - X[3] - 1); if (l.dr) esc(l.dr, xd, y, h, fim - xd);
      });
    }
  }

  /* ------------------------------------------------------------------ GERADOR DO QUADRO
   * P (metros): { mod, W, H, D, df, sob, t, rows, cap, parte (0 caixa e frente · 1 só as portas), frente (1 = com a frente; 0 = só a caixa, para ver as torres e as barras), fume, ab } */
  function cores(mod, fume) {
    var c = mod === 2 ? "chapa pintada" : "plástico branco din";   /* o branco neutro medido na foto do quadro (236/238/240); o outro puxa para o creme */
    return [["corpo", "caixa", "Caixa", mod === 3 ? "plástico verde da caixa" : c], ["torre", "torre", "Suportes do trilho", c], ["frente", "frente", "Frente", c], ["fecho", "fecho", "Fecho", c], ["metal", "metal", "Fecho e parafusos", "metal cromado"], ["vidro", "vidro", "Porta fumê", mod === 3 ? "policarbonato fumê escuro" : "policarbonato fumê"],
      ["costura", "costura", "Riscos e relevos", c, "plana"], ["escuro", "gravacao", "Fendas e gravação", "borracha preta", "plana"], ["marca", "marca", "Marca", "isolação azul", "plana"]];
  }
  function quadro(P, nivel) {
    var q = lugares(P), G = novas(); if (!DI()) throw new Error("as letras e os perfis (js/elefotodin.js) não carregaram");
    if (P.parte === 1) { if (P.frente !== 0 || q.mod === 2) portas(G, q, nivel, P.fume === 1, P.ab === 1, P.fil); }
    else { caixa(G, q, nivel); if (P.frente !== 0) (q.mod === 0 ? frenteFaixa : q.mod === 2 ? frenteChapa : frenteJanela)(G, q, nivel); }
    return [G, cores(q.mod, P.fume)];
  }

  /* ------------------------------------------------------------------ O QUADRO CHEIO (ra-quadro-distribuicao)
   * O quadro fechado numa peça só: caixa, frente, porta, trilho e um disjuntor por posição. P = o do quadro mais { nd (disjuntores), mudo (1 = sem marca: tipo genérico da SINAPI) }.
   * Sem projeto gravado o disjuntor vai sem corrente escrita. Atrás da porta de chapa ninguém os vê: não entram na malha (posicoes() diz onde ficam). */
  var DISJ = { tp: 0, n: 1, W: 0.0177, alt: 0.0828, Dc: 0.044, Dt: 0.0745, Hf: 0.045, "in": 0, cv: 0, ka: 0, lig: 1, vm: 0 };
  function posicoes(P) {
    var q = lugares(P), nd = Math.max(0, Math.min(Math.round(P.nd || 0), q.cap * q.rows)), o = [], i; for (i = 0; i < nd; i++) { var l = Math.floor(i / q.cap), nl = Math.min(q.cap, nd - l * q.cap); o.push({ x: (i - l * q.cap - (nl - 1) / 2) * 17.7, y: q.y[l], z: q.zd, fileira: l }); } return o;
  }
  function soma(d, s, x, y, z) {
    var n = d.v.length, nf = d.f.length; s.v.forEach(function (p) { d.v.push([p[0] + x, p[1] + y, p[2] + z, p[3] || 0]); }); s.f.forEach(function (t) { d.f.push([t[0] + n, t[1] + n, t[2] + n]); });
    if (s.cascas) d.cascas = (d.cascas || []).concat(s.cascas.map(function (c) { return [c[0] + nf, c[1] + nf]; }));
  }
  function cheio(P, nivel) {
    var q = lugares(P), a = quadro({ mod: P.mod, W: P.W, H: P.H, D: P.D, df: P.df, sob: P.sob, t: P.t, rows: P.rows, cap: P.cap, mudo: P.mudo, parte: 0 }, nivel), b = quadro({ mod: P.mod, W: P.W, H: P.H, D: P.D, df: P.df, sob: P.sob, t: P.t, rows: P.rows, cap: P.cap, mudo: P.mudo, parte: 1, fume: P.fume }, nivel), G = a[0], M = a[1].slice(), k;
    for (k in b[0]) soma(G[k], b[0][k], 0, 0, 0);
    if (q.mod === 2) M[0] = ["corpo", "caixa", "Caixa", "@"];   /* a caixa de chapa leva o material do tipo (galvanizado); a frente e a porta são pintadas */
    if (P.fume === 1 && q.mod !== 2 && nivel < 2) {
      G.trilho = F().Bruta(); q.y.forEach(function (y) { placa(G.trilho, ret(0, y, 2 * (q.ct + 7), 35), [], q.zd - 1, q.zd); }); M.push(["trilho", "trilho", "Trilho DIN", "aço galvanizado estampado"]);
      var d = DI().GERADORES.ele_din(DISJ, nivel + 1); d[1].forEach(function (m) { if (!d[0][m[0]]) return; var c = "dj_" + m[0]; G[c] = F().Bruta(); G[c].luz = true; M.push([c, "disjuntor_" + m[1], "Disjuntores", m[3], m[4]]); });
      posicoes(P).forEach(function (o) { for (var c in d[0]) if (G["dj_" + c]) soma(G["dj_" + c], d[0][c], o.x, o.y, o.z); });
    }
    return [G, M];
  }

  /* ------------------------------------------------------------------ BARRA DE NEUTRO OU TERRA
   * P (metros): { L, B (9,6), C (6,3), D (5,5: os dois furos grandes), E (3,3: os pequenos), cor (0 azul = neutro, 1 verde = terra), vert (1 = de pé) }. O suporte isolante das pontas leva a cor da função
   * (NBR 5410: azul-claro no neutro, verde no terra); no kit do catálogo ele vem sem cor e é a etiqueta que identifica. Fundo do suporte em z = 0. */
  function barraNT(P, nivel) {
    var L = P.L * 1000, B = P.B * 1000, C = P.C * 1000, D = P.D * 1000, E = P.E * 1000, nv = nivel, H = F(), G = novas(), vert = P.vert === 1, ps = 4.4, z0 = 5, i, x, Q = [];
    if (!(L > 30 && L < 600 && B > 5 && B < 40 && C > 3 && C < 40 && D < C && E > 1 && E < C)) throw new Error("medida fora do esperado (comprimento " + L + ", seção " + B + " × " + C + " mm)");
    var np = Math.max(1, Math.floor((L - 24.5 - 12.9) / ps) + 1), xp = -L / 2 + 12; for (i = 0; i < np; i++) Q.push([xp + i * ps, E]); xp = L / 2 - 12.5; Q.unshift.apply(Q, []); Q.push([xp - 6.5, D], [xp, D]);
    /* a barra é deitada: a face dos furos (B) olha para cima (y) e os parafusos para a frente (z) */
    var g0 = G.corpo.v.length;
    DI().barra(G.metal, H.chapa.virado(nv === 2 ? [[z0, -C / 2], [z0 + B, -C / 2], [z0 + B, C / 2], [z0, C / 2]] : [[z0, -C / 2], [z0 + B, -C / 2], [z0 + B, C / 2], [z0, C / 2]]), -L / 2 + 0.2, L / 2 - 0.2, nv === 0 ? 0.3 : 0);
    if (nv < 2) Q.forEach(function (c) {
      var r = c[1] / 2, n = nv === 0 ? 12 : 6, zc = z0 + B * 0.5; x = c[0];
      [-1, 1].forEach(function (s) { placaCirc(G.escuro, x, s * (C / 2 + 0.05), zc, r, n, s); });
      var rc = c[1] === D ? 2.75 : 1.95, zc0 = z0 + B + (c[1] === D ? 2.4 : 1.6); if (nv === 0) cilindro(G.metal, x, 0, rc * 0.68, z0 + B - 0.2, zc0 + 0.1, 8); cilindro(G.metal, x, 0, rc, nv === 0 ? zc0 : z0 + B - 0.2, zc0 + 2.6, n); if (nv === 0) faixa(G.escuro, frenteDe(zc0 + 2.6), x - rc * 0.8, x + rc * 0.8, -0.35, 0.35);
    });
    [-1, 1].forEach(function (s) { placa(G.corpo, ret(s * (L / 2 - 3.6), 0, 7.4, C + 5), [], 0, z0 + B + 1.6); });
    if (vert) for (var k in G) G[k].v.forEach(function (p) { var a = p[0]; p[0] = -p[1]; p[1] = a; });
    return [G, [["corpo", "suporte", "Suportes isolantes", P.cor === 1 ? "isolação verde-amarela" : "isolação azul"], ["metal", "barra", "Barra e parafusos", "latão borne"], ["escuro", "vao", "Furos e fendas", "borracha preta", "plana"]]];
  }
  function placaCirc(m, x, y, z, r, n, s) { var H = F(), k = m.v.length, i; m.v.push([x, y, z, 0]); for (i = 0; i < n; i++) m.v.push([x + r * Math.cos(TAU * i / n), y, z + r * Math.sin(TAU * i / n), 0]); for (i = 0; i < n; i++) { var a = k + 1 + i, b = k + 1 + (i + 1) % n; if (s > 0) H.tri(m, k, b, a); else H.tri(m, k, a, b); } }

  var EleFotoQuadro = { VERSAO: 1, GERADORES: { ele_quadro: quadro, ele_quadro_cheio: cheio, ele_barra_nt: barraNT }, posicoes: posicoes, ORCAMENTO: { ele_quadro: 9000, ele_quadro_cheio: 16000, ele_barra_nt: 4000 },
    SOMBRA: { ele_quadro_cheio: 0.32, ele_quadro: function (P) { return P.frente === 0 ? 0.7 : 0.32; } },   /* na foto o painel, no fundo do vão da porta, tem 0,94 do tom da frente (222 contra 236) */ lugares: lugares, barras: barras, dobradica: dobradica, etiquetas: etiquetas, diagrama: diagrama, placa: placa };
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoQuadro;
  global.EleFotoQuadro = EleFotoQuadro;
})(typeof window !== "undefined" ? window : globalThis);
