/* =====================================================================
 * escadaformas.js — AS FORMAS DE ESCADA QUE FALTAVAM (motor puro, ES5, sem DOM, Node-testável)
 *
 * O js/bimarq.js faz reta, L e U. Aqui: reta com patamar, três lances, leque, caracol e helicoidal, e o corpo LEVE (aço e madeira) de qualquer
 * escada de lances retos. A peça que sai é a MESMA caixa "escada" do BimArq (par, calc, lances, caminhos, medidas): quem lê escada continua lendo.
 *
 *   EscadaFormas.escada(BA, par, calc, W, t, base, exato) → caixa            (chamada pelo BimArq.escada quando par.forma é daqui)
 *   EscadaFormas.leve(caixa, exato)                      → troca o corpo de concreto por longarina + degrau + espelho (par.material "aco" | "madeira")
 *   EscadaFormas.curva(p, estreito)                      → { teta, ri, estreito }  a geometria do degrau em leque pela IT 08
 *   EscadaFormas.abertura(caixa)                         → [{x,z}] o contorno do vão da laje de cima  (par.abrirLaje = { esp, folga })
 *   EscadaFormas.malhaRampa(...)                         → faces fechadas do segmento de rampa em curva
 *
 * CAMPOS A MAIS em caixa.escada (quem desenha percorre; a escada antiga não ganha nenhum deles):
 *   prismas: [{ papel: "patamar"|"degrau"|"espelho"|"coluna"|"viga", pts:[{x,z}], y0, y1, n }]   sólidos de planta qualquer entre duas cotas
 *   pecas:   [{ papel, perfil, largura, x, z, ang, y }]                                          mesmo formato do lance; quando existe, SUBSTITUI os lances no desenho
 *
 * ⚠ DEGRAU EM LEQUE (IT 08 CBMMG, 5.7.3.1 c): o piso b é medido na linha de percurso, a 55 cm da borda de dentro, e a parte estreita tem mínimo de
 *   15 cm (7 cm na escada de acesso restrito, 5.7.5.1 f). Com o mesmo ângulo em todos: b = (ri + 0,55)·θ e estreito = ri·θ, logo θ = (b − estreito)/0,55
 *   e ri = b/θ − 0,55. Conferido com a própria norma: b = 32 cm dá bomba de 0,97 m e b = 27 cm dá 1,375 m, os dois números de 5.7.7.3.1. Não arredonde ri
 *   para baixo: o degrau perde o mínimo da parte estreita.
 * ===================================================================== */
(function (global) {
  "use strict";
  var LINHA = 0.55, H_LIVRE = 2.10;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function cm(v) { return (Math.round(v * 1000) / 10).toFixed(1).replace(".", ","); }
  function area(P) { var a = 0, i, p, q; for (i = 0; i < P.length; i++) { p = P[i]; q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; }
  function per(P) { var s = 0, i, p, q; for (i = 0; i < P.length; i++) { p = P[i]; q = P[(i + 1) % P.length]; s += Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); } return s; }
  function ob(q) { return { x: r6(q[0]), z: r6(q[1]) }; }

  var FORMAS = {
    retaP: "Reta com patamar",
    tres: "Três lances (dois patamares)",
    leque: "Em L com degraus em leque",
    caracol: "Caracol (coluna no centro)",
    helicoidal: "Helicoidal (vazio no centro)"
  };
  function curva(p, estreito) {
    var e = Math.max(0.05, Math.min(p - 0.02, num(estreito, 0.15))), th = (p - e) / LINHA;
    return { teta: th, ri: p / th - LINHA, estreito: e };
  }

  /* o acumulador: volume, forma, caixa envolvente */
  function Soma() {
    this.vol = 0; this.pisos = 0; this.fundo = 0; this.lateral = 0; this.aPiso = 0;
    this.bb = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
    this.lances = []; this.prismas = [];
  }
  Soma.prototype.pt = function (x, y, z) { var b = this.bb; if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (z < b.z0) b.z0 = z; if (z > b.z1) b.z1 = z; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y; };
  Soma.prototype.lance = function (BA, k, x0, z0, dir, y0, W, e, p, t) {
    var pf = BA.perfilLance(k, e, p, t), A = Math.abs(area(pf.pts)), r = [-dir[1], dir[0]], self = this;
    this.lances.push({ perfil: pf.pts.map(function (q) { return { u: r6(q[0]), y: r6(q[1]) }; }), largura: W, x: r6(x0), z: r6(z0), ang: r6(Math.atan2(dir[1], dir[0])), y: r6(y0), k: k, area: r6(A) });
    this.vol += A * W; this.pisos += k - 1; this.lateral += 2 * A; this.fundo += W * pf.fundo; this.aPiso += (k - 1) * p * W;
    pf.pts.forEach(function (q) { [-W / 2, W / 2].forEach(function (w) { self.pt(x0 + q[0] * dir[0] + w * r[0], y0 + q[1], z0 + q[0] * dir[1] + w * r[1]); }); });
  };
  Soma.prototype.prisma = function (papel, pts, y0, y1, n) {
    var A = Math.abs(area(pts)), h = y1 - y0, o = { papel: papel, pts: pts.map(ob), y0: r6(y0), y1: r6(y1) }, self = this; if (n != null) o.n = n;
    this.prismas.push(o); this.vol += A * h;
    if (papel === "patamar") { this.aPiso += A; this.fundo += A + per(pts) * h; }
    else if (papel === "degrau") { this.aPiso += A; this.fundo += A; this.pisos++; }
    pts.forEach(function (q) { self.pt(q[0], y0, q[1]); self.pt(q[0], y1, q[1]); });
    return o;
  };

  /* comprimento do patamar da escada reta: IT 08 5.7.3.3 a — p = (2h + b)·n + b, n inteiro; o menor que ainda dá `minimo` (NBR 9050 6.8.8: 1,20 m) */
  function patamarReto(e, p, minimo) {
    for (var n = 1; n <= 3; n++) { var L = (2 * e + p) * n + p; if (L >= minimo - 1e-6) return { valor: r4(L), n: n }; }
    return { valor: r4(Math.max(minimo, (2 * e + p) * 3 + p)), n: 3 };
  }
  function dividir(n, partes) { var o = [], i, r = n; for (i = 0; i < partes; i++) { var k = Math.ceil(r / (partes - i)); o.push(k); r -= k; } return o; }

  function escada(BA, par, calc, W, t, base, exato) {
    var n = calc.n, e = calc.e, p = calc.p, H = num(par.desnivel, 0), forma = par.forma, g = par.giro === "esquerda" ? -1 : 1, S = new Soma(), cams = {}, k = [n], avisos = [], X = {}, m = 0.05, h = W / 2 - m, i, comp;
    var d = [Math.cos(par.ang), Math.sin(par.ang)], r = [-d[1], d[0]], P0 = [num(par.x, 0), num(par.z, 0)];
    function em(O, D, u, w) { var R = [-D[1], D[0]]; return [O[0] + u * D[0] + w * R[0], O[1] + u * D[1] + w * R[1]]; }
    function c3(q, y) { return { x: r6(q[0]), y: r6(base + y), z: r6(q[1]) }; }
    function quadro(O, D, u0, u1, w0, w1) { return [em(O, D, u0, w0), em(O, D, u1, w0), em(O, D, u1, w1), em(O, D, u0, w1)]; }

    if (forma === "retaP") {
      /* um patamar a cada 3,20 m de desnível no máximo (NBR 9050 6.8.7); nunca menos que dois lances, senão a forma seria a reta */
      var nl = Math.max(2, Math.round(num(par.lancos, 0)) || Math.ceil(n / Math.max(1, Math.floor(3.2 / e + 1e-6)))), patMin = num(par.patamarMin, 1.20);
      if (n < 3 * nl) { nl = Math.max(2, Math.floor(n / 3)); }
      if (n < 6) return null;   /* IT 08 5.7.3.2: lanço com três degraus no mínimo */
      k = dividir(n, nl); var Pt = num(par.patamar, 0) >= 0.6 ? num(par.patamar, 0) : patamarReto(e, p, patMin).valor, O = P0.slice(), ac = 0; cams = { direita: [], esquerda: [] }; comp = 0;
      k.forEach(function (ki, j) {
        S.lance(BA, ki, O[0], O[1], d, base + ac * e, W, e, p, t);
        var uL = (ki - 1) * p; [["direita", h], ["esquerda", -h]].forEach(function (q) { cams[q[0]].push(c3(em(O, d, 0, q[1]), (ac + 1) * e), c3(em(O, d, uL, q[1]), (ac + ki) * e)); });
        ac += ki; comp += uL;
        if (j < nl - 1) { S.prisma("patamar", quadro(O, d, uL, uL + Pt, -W / 2, W / 2), base + ac * e - t, base + ac * e);
          [["direita", h], ["esquerda", -h]].forEach(function (q) { cams[q[0]].push(c3(em(O, d, uL + Pt, q[1]), ac * e)); }); comp += Pt; O = em(O, d, uL + Pt, 0); }
      });
      X.patamar = Pt; X.lancos = nl;
    } else if (forma === "tres") {
      /* três lances em torno de um vão: o do meio é o menor (é ele que dá a largura do poço) e os três têm três degraus ou mais */
      if (n < 9) return null;
      var k2 = Math.max(3, Math.min(n - 6, Math.round(num(par.k2, 0)) || Math.max(3, Math.round(n / 4)))), kr = dividir(n - k2, 2); k = [kr[0], k2, kr[1]];
      var D1 = [g * r[0], g * r[1]], D2 = [-d[0], -d[1]], u1 = (k[0] - 1) * p, u2 = (k2 - 1) * p, u3 = (k[2] - 1) * p, y1 = k[0] * e, y2 = (k[0] + k2) * e;
      S.lance(BA, k[0], P0[0], P0[1], d, base, W, e, p, t);
      S.prisma("patamar", quadro(P0, d, u1, u1 + W, -W / 2, W / 2), base + y1 - t, base + y1);
      var O1 = em(em(P0, d, u1 + W / 2, 0), D1, W / 2, 0); S.lance(BA, k2, O1[0], O1[1], D1, base + y1, W, e, p, t);
      var C2 = em(O1, D1, u2, 0); S.prisma("patamar", quadro(C2, D1, 0, W, -W / 2, W / 2), base + y2 - t, base + y2);
      var O2 = em(em(C2, D1, W / 2, 0), D2, W / 2, 0); S.lance(BA, k[2], O2[0], O2[1], D2, base + y2, W, e, p, t);
      cams.externo = [c3(em(P0, d, 0, -g * h), e), c3(em(P0, d, u1, -g * h), y1), c3(em(P0, d, u1 + W - m, -g * h), y1), c3(em(O1, D1, 0, -g * h), y1), c3(em(O1, D1, 0, -g * h), y1 + e), c3(em(O1, D1, u2, -g * h), y2), c3(em(O1, D1, u2 + W - m, -g * h), y2), c3(em(O2, D2, 0, -g * h), y2), c3(em(O2, D2, 0, -g * h), y2 + e), c3(em(O2, D2, u3, -g * h), H)];
      cams.interno = [c3(em(P0, d, 0, g * h), e), c3(em(P0, d, u1, g * h), y1), c3(em(O1, D1, 0, g * h), y1 + e), c3(em(O1, D1, u2, g * h), y2), c3(em(O2, D2, 0, g * h), y2 + e), c3(em(O2, D2, u3, g * h), H)];
      comp = u1 + W + u2 + W + u3; X.k2 = k2;
    } else {
      /* CURVAS: C = centro do giro; φ cresce no sentido da subida. O degrau j ocupa [φj, φj + θ] */
      var giroTot = forma === "leque" ? Math.PI / 2 : null, est = num(par.estreito, forma === "helicoidal" ? 0.15 : 0.07), cv = curva(p, est), th = cv.teta, ri = cv.ri, nw;
      if (forma === "leque") { nw = Math.max(3, Math.ceil(giroTot / th - 1e-9)); th = giroTot / nw; ri = p / th - LINHA; X.leque = nw; }
      if (forma === "helicoidal" && num(par.raio, 0) > ri) { ri = num(par.raio, 0); th = p / (ri + LINHA); X.raio = r6(ri); }
      if (forma === "caracol" && num(par.coluna, 0) > 0.03) { ri = num(par.coluna, 0) / 2; th = p / (ri + LINHA); X.coluna = r6(2 * ri); }
      if (W < LINHA + 0.05) avisos.push("Largura de " + cm(W) + " cm: a linha de percurso fica a 55 cm da borda de dentro (IT 08, 5.7.3.1 c).");
      if (ri * th < 0.07 - 1e-4) avisos.push("A parte estreita do degrau tem " + cm(ri * th) + " cm; o mínimo é 7 cm na escada de acesso restrito (IT 08, 5.7.5.1 f).");
      var re = ri + W, C, f0 = 0, setor = function (a0, a1, r0, r1) {
        var q = Math.max(1, Math.ceil((a1 - a0) / 0.105)), P = [], j, a;
        for (j = 0; j <= q; j++) { a = a0 + (a1 - a0) * j / q; P.push(pol(r1, a)); }
        if (r0 > 1e-4) for (j = q; j >= 0; j--) { a = a0 + (a1 - a0) * j / q; P.push(pol(r0, a)); } else P.push(C.slice());
        return P;
      }, pol = function (ro, a) { return [C[0] + ro * (Math.cos(a) * -g * r[0] + Math.sin(a) * d[0]), C[1] + ro * (Math.cos(a) * -g * r[1] + Math.sin(a) * d[1])]; };
      if (forma === "leque") {
        var livres = n - 1 - nw; if (livres < 2) return null;   /* os degraus do canto comem o desnível inteiro: use a caracol */
        var t1 = par.k1 != null && par.k1 >= 1 && par.k1 <= livres - 1 ? Math.round(par.k1) : Math.ceil(livres / 2), t2 = livres - t1, Op = em(P0, d, t1 * p, 0);
        C = em(Op, d, 0, g * (ri + W / 2)); k = [t1 + 1, nw - 1, t2 + 1];
        S.lance(BA, t1 + 1, P0[0], P0[1], d, base, W, e, p, t);
        for (i = 0; i < nw; i++) S.prisma("degrau", setor(i * th, (i + 1) * th, ri, re), base + (t1 + i) * e - t, base + (t1 + 1 + i) * e, t1 + 1 + i);
        /* ⚠ o 1º espelho do 2º lance é a face entre o último degrau do leque e o 1º piso reto: o lance parte da cota do último degrau, senão sobra um degrau de altura zero */
        var DL = [g * r[0], g * r[1]], OL = pol(ri + W / 2, giroTot); S.lance(BA, t2 + 1, OL[0], OL[1], DL, base + (t1 + nw) * e, W, e, p, t);
        cams = { externo: [], interno: [] }; [["externo", re - m, -g * h], ["interno", ri + m, g * h]].forEach(function (q) {
          var L = cams[q[0]]; L.push(c3(em(P0, d, 0, q[2]), e)); for (i = 0; i <= nw; i++) L.push(c3(pol(q[1], i * th), (t1 + 1 + i) * e)); L.push(c3(em(OL, DL, t2 * p, q[2]), H)); });
        comp = t1 * p + giroTot * (ri + LINHA) + t2 * p; X.giroTotal = 90;
      } else {
        C = em(P0, d, 0, g * (ri + W / 2)); f0 = 0; var fino = forma === "caracol" || par.material === "aco" || par.material === "madeira", ed = par.material === "madeira" ? 0.045 : 0.05, soma = th * (n - 1);
        for (i = 1; i < n; i++) {
          S.prisma("degrau", setor((i - 1) * th, i * th, forma === "caracol" ? ri * 0.96 : ri, re), base + i * e - (fino ? ed : (i === 1 ? e : e + t)), base + i * e, i);
          /* o caracol leve sai com o espelho aberto (é escada de acesso restrito); a helicoidal leve recebe o espelho fechado */
          if (fino && forma === "helicoidal") S.prisma("espelho", setor((i - 1) * th, (i - 1) * th + 0.02 / (ri + LINHA), ri, re), base + (i - 1) * e, base + i * e - ed, i);
        }
        if (fino && forma === "helicoidal") for (i = 1; i < n; i++) [[ri - 0.012, ri], [re, re + 0.012]].forEach(function (q) { S.prisma("viga", setor((i - 1) * th, i * th, q[0], q[1]), base + Math.max(0, (i - 1) * e - 0.10), base + i * e + 0.03); });
        if (forma === "caracol") { var col = [], q; for (q = 0; q < 24; q++) col.push(pol(ri, q * Math.PI / 12)); S.prisma("coluna", col, base, base + H + num(par.colunaAcima, 1.10)); }
        cams = forma === "caracol" ? { externo: [] } : { externo: [], interno: [] };
        Object.keys(cams).forEach(function (l) { for (i = 1; i <= n; i++) cams[l].push(c3(pol(l === "externo" ? re - m : ri + m, (i - 1) * th), i * e)); });
        comp = soma * (ri + LINHA); X.giroTotal = r4(soma * 180 / Math.PI);
        /* uma volta inteira passa por cima do começo: a altura livre entre voltas */
        var volta = 2 * Math.PI / th, livre = volta * e - (fino ? ed : e + t); if (n - 1 > volta) { X.alturaLivre = r4(livre); if (livre < H_LIVRE - 1e-6) avisos.push("Entre uma volta e outra a altura livre é de " + cm(livre) + " cm (critério RA: 210 cm)."); }
      }
      X.centro = ob(C); X.ri = r6(ri); X.re = r6(re); X.teta = r6(th); X.estreito = r4(ri * th);
    }

    var aEsp = n * e * W, bb = S.bb, forma2 = S.fundo + S.lateral + aEsp;
    var c = {
      tipo: "escada", ifc: "IFCSTAIR", b2: 1,
      cx: r6((bb.x0 + bb.x1) / 2), cz: r6((bb.z0 + bb.z1) / 2), cy: r6((bb.y0 + bb.y1) / 2),
      comprimento: r6(Math.max(0.01, bb.x1 - bb.x0)), espessura: r6(Math.max(0.01, bb.z1 - bb.z0)), altura: r6(Math.max(0.01, bb.y1 - bb.y0)), rotY: 0,
      escada: { par: parGravado(par, { x: P0[0], z: P0[1], base: base, desnivel: H, largura: W, espessura: t, forma: forma, giro: g < 0 ? "esquerda" : "direita", tipoId: calc.tipoId }), calc: calc, k: k, lances: S.lances, patamar: null, prismas: S.prismas, geo: X, caminhos: cams },
      area: r4(S.aPiso), volume: r6(S.vol),
      medidas: { volume: r6(S.vol), area: r4(S.aPiso), areaEspelho: r4(aEsp), areaForma: r4(forma2), comprimento: r4(comp), un: 1, espelhos: n, pisos: S.pisos }
    };
    if (avisos.length) c.escada.avisos = avisos;
    if (exato) exato(c, { area: S.aPiso, volume: S.vol, medidas: { volume: S.vol, area: S.aPiso, areaEspelho: aEsp, areaForma: forma2, comprimento: comp } });
    return c;
  }
  /* o par que se grava: os campos da escada de sempre + os das formas novas, só quando informados */
  var CAMPOS = ["ang", "emax", "n", "pmin", "piso", "larguraMin", "guarda", "regra", "k1", "k2", "lancos", "patamar", "patamarMin", "estreito", "raio", "coluna", "colunaAcima", "material", "abrirLaje", "modelo", "revPiso", "revEspelho", "matPiso", "matEspelho"];
  function parGravado(par, fixo) { CAMPOS.forEach(function (k) { if (par[k] != null && par[k] !== "") fixo[k] = JSON.parse(JSON.stringify(par[k])); }); if (fixo.guarda == null) fixo.guarda = "dois"; return fixo; }

  /* ------------------------------------------------------------ CORPO LEVE
   * Aço: longarina em perfil U dos dois lados, degrau de chapa dobrada e espelho de chapa. Madeira: longarina e tábuas.
   * ⚠ As bitolas são de PARTIDA para modelar e quantificar; quem dimensiona é o módulo Metálica/Madeira (o aviso vai junto da peça). */
  var LEVE = {
    aco: { rho: 7850, long: { h: 0.25, b: 0.07, tw: 0.0063, tf: 0.0095 }, degrau: 0.00475, dobra: 0.05, espelho: 0.003, pat: 0.00635, vigaPat: 0.20, nome: "Aço" },
    madeira: { rho: 850, long: { h: 0.28, b: 0.06 }, degrau: 0.04, espelho: 0.02, pat: 0.04, vigaPat: 0.20, nome: "Madeira" }
  };
  function leve(c, exato) {
    var E = c.escada, mat = E.par && E.par.material, L = LEVE[mat]; if (!L) return c;
    E.par.material = mat; var e = E.calc.e, p = E.calc.p, vol = 0, pec = [];
    if (E.lances.length) {
      E.lances.forEach(function (l, nl) {
        var W = l.largura, d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]], k = l.k, i, us = (k - 1) * p, s = e / p, hv = L.long.h * Math.sqrt(1 + s * s), livre = W - 2 * L.long.b;
        function peca(papel, perfil, larg, w) { var A = Math.abs(area(perfil)); pec.push({ papel: papel, lance: nl, perfil: perfil.map(function (q) { return { u: r6(q[0]), y: r6(q[1]) }; }), largura: r6(larg), x: r6(l.x + w * r[0]), z: r6(l.z + w * r[1]), ang: l.ang, y: l.y }); vol += A * larg; }
        function faixa(b, a) { /* faixa inclinada da longarina: de `b` abaixo a `a` abaixo da linha dos bocéis + 3 cm, cortada no piso de baixo */
          var top = function (u) { return e + u * s + 0.03; }, P = [], u0 = 0, y = function (u, q) { return top(u) - q; };
          if (y(0, b) >= 0) P = [[0, y(0, b)], [0, y(0, a)], [us, y(us, a)], [us, y(us, b)]];
          else { u0 = Math.min(us, -y(0, b) / s); P = []; if (y(0, a) > 0) P.push([0, 0], [0, y(0, a)]); else P.push([Math.min(us, -y(0, a) / s), 0]); P.push([us, y(us, a)], [us, Math.max(0, y(us, b))]); if (u0 < us - 1e-6) P.push([u0, 0]); }
          return P;
        }
        [-1, 1].forEach(function (lado) {
          var w = lado * (W / 2 - L.long.b / 2);
          if (mat === "aco") { peca("longarina", faixa(hv, 0), L.long.tw, lado * (W / 2 - L.long.tw / 2)); [[L.long.tf, 0], [hv, hv - L.long.tf]].forEach(function (f) { peca("longarina", faixa(f[0], f[1]), L.long.b, w); }); }
          else peca("longarina", faixa(hv, 0), L.long.b, w);
        });
        for (i = 1; i < k; i++) {
          peca("degrau", [[(i - 1) * p - 0.015, i * e - L.degrau], [i * p, i * e - L.degrau], [i * p, i * e], [(i - 1) * p - 0.015, i * e]], livre, 0);
          if (L.dobra) peca("degrau", [[(i - 1) * p - 0.015, i * e - L.dobra], [(i - 1) * p - 0.015 + L.degrau, i * e - L.dobra], [(i - 1) * p - 0.015 + L.degrau, i * e - L.degrau], [(i - 1) * p - 0.015, i * e - L.degrau]], livre, 0);
        }
        for (i = 1; i <= k; i++) peca("espelho", [[(i - 1) * p, (i - 1) * e], [(i - 1) * p + L.espelho, (i - 1) * e], [(i - 1) * p + L.espelho, i * e - (i < k ? L.degrau : 0)], [(i - 1) * p, i * e - (i < k ? L.degrau : 0)]], livre, 0);
      });
      E.pecas = pec;
      var pri = arr(E.prismas).slice(); if (E.patamar) pri.push({ papel: "patamar", pts: E.patamar.pts, y0: E.patamar.y0, y1: E.patamar.y1 });
      E.patamar = null; E.prismas = [];
      pri.forEach(function (q) {
        var P = q.pts.map(function (z) { return [z.x, z.z]; }), h = q.papel === "patamar" ? L.pat : q.y1 - q.y0; E.prismas.push({ papel: q.papel, pts: q.pts, y0: r6(q.papel === "patamar" ? q.y1 - h : q.y0), y1: q.y1, n: q.n }); vol += Math.abs(area(P)) * h;
        if (q.papel === "patamar") for (var j = 0; j < P.length; j++) {   /* o quadro de vigas embaixo da chapa do patamar */
          var a = P[j], b = P[(j + 1) % P.length], C = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), u = [(b[0] - a[0]) / C, (b[1] - a[1]) / C], s2 = area(P) > 0 ? 1 : -1, nn = [-u[1] * s2, u[0] * s2], bv = mat === "aco" ? 0.0063 : 0.06, y1 = q.y1 - h;
          var Q = [a, b, [b[0] + nn[0] * bv, b[1] + nn[1] * bv], [a[0] + nn[0] * bv, a[1] + nn[1] * bv]]; E.prismas.push({ papel: "viga", pts: Q.map(ob), y0: r6(y1 - L.vigaPat), y1: r6(y1) }); vol += C * bv * L.vigaPat;
        }
      });
    } else arr(E.prismas).forEach(function (q) {
      var P = q.pts.map(function (z) { return [z.x, z.z]; }), A = Math.abs(area(P)), h = q.y1 - q.y0;
      /* ⚠ em aço a peça é OCA e o desenho mostra o volume de fora: degrau = chapa + aba dobrada no contorno, coluna = tubo de parede 8 mm, espelho = chapa de
         3 mm. Pesar o sólido desenhado dava uma escada caracol de mais de três toneladas */
      if (mat === "aco") vol += q.papel === "degrau" ? A * L.degrau + per(P) * L.dobra * L.degrau : (q.papel === "coluna" ? per(P) * 0.008 * h : (q.papel === "espelho" ? A * h * L.espelho / 0.02 : A * h));
      else vol += A * h;
    });
    c.volume = r6(vol); c.medidas.volume = r6(vol); c.medidas.areaForma = 0; c.medidas.massa = r4(vol * L.rho); c.escada.avisos = arr(c.escada.avisos).concat("Corpo em " + L.nome.toLowerCase() + " com bitola de partida: dimensionar a estrutura antes de executar.");
    if (exato && c._exato) { c._exato.volume = vol; if (c._exato.medidas) { c._exato.medidas.volume = vol; c._exato.medidas.areaForma = 0; } }
    return c;
  }

  /* ------------------------------------------------------------ O VÃO DA LAJE DE CIMA
   * Abre onde a laje ficaria a menos de 2,10 m (critério RA) acima da linha dos bocéis; o resto da laje fica. par.abrirLaje = { esp: do piso acabado de
   * cima ao fundo da laje, folga: dos lados }. A borda da chegada coincide com o último espelho: folga ali seria um buraco no caminho. */
  function uniao(R) {   /* união de retângulos [x0,x1,y0,y1] → contorno de fora (o miolo fechado é preenchido: é o poço) */
    function cortes(a, b) { var v = []; R.forEach(function (q) { v.push(q[a], q[b]); }); v.sort(function (x, y) { return x - y; }); return v.filter(function (x, i) { return !i || x - v[i - 1] > 1e-6; }); }
    var X = cortes(0, 1), Y = cortes(2, 3), nx = X.length - 1, ny = Y.length - 1, G = {}, i, j;
    function ch(i, j) { return i + "," + j; }
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) { var x = (X[i] + X[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2; if (R.some(function (q) { return x > q[0] && x < q[1] && y > q[2] && y < q[3]; })) G[ch(i, j)] = 1; }
    /* vazio cercado: o que o lado de fora não alcança */
    var fora = {}, fila = []; for (i = -1; i <= nx; i++) for (j = -1; j <= ny; j++) if (i < 0 || j < 0 || i === nx || j === ny) { fora[ch(i, j)] = 1; fila.push([i, j]); }
    while (fila.length) { var q = fila.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = q[0] + d[0], b = q[1] + d[1]; if (a < 0 || b < 0 || a >= nx || b >= ny || G[ch(a, b)] || fora[ch(a, b)]) return; fora[ch(a, b)] = 1; fila.push([a, b]); }); }
    var seg = {}; function dentro(i, j) { return !fora[ch(i, j)]; }
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) if (dentro(i, j)) {
      if (!dentro(i, j - 1)) seg[ch(i, j)] = [i + 1, j]; if (!dentro(i + 1, j)) seg[ch(i + 1, j) + "d"] = [i + 1, j + 1]; if (!dentro(i, j + 1)) seg[ch(i + 1, j + 1) + "t"] = [i, j + 1]; if (!dentro(i - 1, j)) seg[ch(i, j + 1) + "e"] = [i, j];
    }
    var P = [], k = Object.keys(seg)[0], ini, at, guarda = 0; if (!k) return null; ini = k.replace(/[dte]$/, ""); at = ini;
    do { P.push(at.split(",").map(Number)); var pr = null; ["", "d", "t", "e"].some(function (s) { if (seg[at + s]) { pr = seg[at + s]; delete seg[at + s]; return true; } return false; }); if (!pr) return null; at = ch(pr[0], pr[1]); } while (at !== ini && guarda++ < 400);
    P = P.map(function (q) { return [X[q[0]], Y[q[1]]]; });
    return P.filter(function (q, i) { var a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length]; return Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > 1e-9; });
  }
  function abertura(c) {
    var E = c && c.escada, par = E && E.par, A = par && par.abrirLaje; if (!A || !E.calc) return null;
    var e = E.calc.e, p = E.calc.p, n = E.calc.n, H = num(par.desnivel, 0), folga = Math.max(0, num(A.folga, 0.02)), lim = H - num(A.esp, 0.15) - H_LIVRE + 1e-6, W = num(par.largura, 1), G = E.geo || {}, g = par.giro === "esquerda" ? -1 : 1;
    var d = [Math.cos(par.ang), Math.sin(par.ang)], r = [-d[1], d[0]], base = num(par.base, 0);
    function mundo(q) { return { x: r6(par.x + q[0] * d[0] + q[1] * r[0]), z: r6(par.z + q[0] * d[1] + q[1] * r[1]) }; }
    function local(x, z) { return [(x - par.x) * d[0] + (z - par.z) * d[1], (x - par.x) * r[0] + (z - par.z) * r[1]]; }
    if (par.forma === "caracol" || par.forma === "helicoidal") {
      var k0 = 1; while (k0 < n && k0 * e <= lim) k0++; var a1 = (n - 1) * G.teta, a0 = Math.max((k0 - 1) * G.teta, a1 - 2 * Math.PI + Math.PI / 3), C = [0, g * (G.ri + W / 2)], P = [], q = Math.ceil((a1 - a0) / 0.13), j, a, re = G.re + folga, cheio = a1 - a0 > Math.PI * 1.2;
      for (j = 0; j <= q; j++) { a = a0 + (a1 - a0) * j / q; P.push([C[0] + re * Math.sin(a), C[1] - g * re * Math.cos(a)]); }
      /* a chegada fica num setor de laje de 60° no mínimo; o miolo (coluna ou vazio) entra no vão */
      if (cheio || par.forma === "caracol") { var am = (a0 + a1) / 2 + Math.PI, rr = G.ri + 0.02; [a1, a1 + (am - a1) / 2, am, am + (a0 + 2 * Math.PI - am) / 2, a0 + 2 * Math.PI].forEach(function (z) { P.push([C[0] + rr * Math.sin(z), C[1] - g * rr * Math.cos(z)]); }); }
      else { for (j = q; j >= 0; j--) { a = a0 + (a1 - a0) * j / q; P.push([C[0] + (G.ri - folga) * Math.sin(a), C[1] - g * (G.ri - folga) * Math.cos(a)]); } }
      return P.map(mundo);
    }
    var R = [], nac = 0, ult = E.lances.length - 1;
    function ret(P) { var u = P.map(function (q) { return q[0]; }), w = P.map(function (q) { return q[1]; }); return [Math.min.apply(null, u), Math.max.apply(null, u), Math.min.apply(null, w), Math.max.apply(null, w)]; }
    if (par.forma === "leque") {   /* contorno pelo caminho de fora e volta pelo de dentro, a partir do primeiro degrau sem altura */
      var fo = [], de = [], off = W / 2 + folga, ex = E.caminhos.externo, it = E.caminhos.interno, i0 = 0, m = 0.05 + folga;
      while (i0 < ex.length - 2 && ex[i0 + 1].y - base <= lim) i0++;
      var trecho = function (cam, lado) { var o = [], i; for (i = i0; i < cam.length; i++) { var q = local(cam[i].x, cam[i].z), y = cam[i].y - base; if (i === i0 && cam[i + 1].y - cam[i].y > 1e-6 && y < lim) { var q2 = local(cam[i + 1].x, cam[i + 1].z), f = Math.min(1, (lim - y) / (cam[i + 1].y - cam[i].y)); q = [q[0] + (q2[0] - q[0]) * f, q[1] + (q2[1] - q[1]) * f]; }
          var Lc = local(G.centro.x, G.centro.z), curvo = i >= 1 && i <= cam.length - 2, nx, ny, D; if (curvo) { nx = q[0] - Lc[0]; ny = q[1] - Lc[1]; D = Math.sqrt(nx * nx + ny * ny); nx /= D; ny /= D; } else if (i === 0) { nx = 0; ny = -g; } else { nx = 1; ny = 0; } o.push([q[0] + nx * m * lado, q[1] + ny * m * lado]); } return o; };
      fo = trecho(ex, 1); de = trecho(it, -1); void off; return fo.concat(de.reverse()).map(mundo);
    }
    E.lances.forEach(function (l, li) {
      var D = [Math.cos(l.ang), Math.sin(l.ang)], Q = [-D[1], D[0]], k0 = 1; while (k0 < l.k && (nac + k0) * e <= lim) k0++;
      if (k0 < l.k) { var u0 = (k0 - 1) * p, u1 = (l.k - 1) * p, w = W / 2 + folga; void ult; void li;
        R.push(ret([[u0, -w], [u1, -w], [u1, w], [u0, w]].map(function (q) { return local(l.x + q[0] * D[0] + q[1] * Q[0], l.z + q[0] * D[1] + q[1] * Q[1]); }))); }
      nac += l.k;
    });
    arr(E.prismas).concat(E.patamar ? [{ papel: "patamar", pts: E.patamar.pts, y1: E.patamar.y1 }] : []).forEach(function (z) { if (z.papel !== "patamar" || z.y1 - base <= lim) return; var b = ret(z.pts.map(function (q) { return local(q.x, q.z); })); R.push([b[0] - folga, b[1] + folga, b[2] - folga, b[3] + folga]); });
    if (!R.length) return null;
    /* U e três lances: o vazio entre o lance de ida e o de volta entra no vão (uma língua de laje de 10 cm entre os dois não se executa) */
    if ((par.forma === "U" || par.forma === "tres") && R.length > 2) { var ida = R[0], volta = null, L3 = E.lances[E.lances.length - 1], v0 = local(L3.x, L3.z), uf = v0[0] - (L3.k - 1) * p, wm = v0[1]; if (E.lances.length > 1 && ida[1] - ida[0] > 0) { volta = [Math.max(uf, ida[0]), v0[0], Math.min(0, wm), Math.max(0, wm)]; if (volta[1] - volta[0] > 0.01) R.push(volta); } }
    /* ⚠ a folga do patamar não pode passar da borda da chegada (abriria um rasgo no piso onde se pisa ao sair do último degrau) */
    var P2 = uniao(R.map(function (q) { return q.map(function (v) { return Math.round(v * 1e5) / 1e5; }); })); return P2 ? P2.map(mundo) : null;
  }
  /* as bordas do vão que pedem guarda-corpo: todas, menos a da chegada. Cada uma vira um caminho hospedável ("vao1", "vao2"…) */
  function bordas(c, P) {
    var E = c.escada, par = E.par, base = num(par.base, 0), H = num(par.desnivel, 0), out = {}, n = 0, ch = chegada(c), i; if (!P || !ch) return out;
    for (i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, L = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)), du = (mx - ch.x) * ch.dx + (mz - ch.z) * ch.dz, dw = Math.abs(-(mx - ch.x) * ch.dz + (mz - ch.z) * ch.dx);
      var par0 = Math.abs((b.x - a.x) * ch.dx + (b.z - a.z) * ch.dz) / (L || 1);
      if (par0 < 0.2 && Math.abs(du) < 0.06 && dw < num(par.largura, 1) / 2 + 0.1 && L <= num(par.largura, 1) + 0.2) continue;   /* a chegada */
      if (par0 < 0.2 && Math.abs(du) < 0.06) { /* borda da chegada mais comprida que a escada (U, três lances): o guarda-corpo só no trecho que sobra */
        var W2 = num(par.largura, 1) / 2 + 0.02, wa = -(a.x - ch.x) * ch.dz + (a.z - ch.z) * ch.dx, wb = -(b.x - ch.x) * ch.dz + (b.z - ch.z) * ch.dx, lo = Math.min(wa, wb), hi = Math.max(wa, wb), du0 = du;
        [[lo, Math.min(hi, -W2)], [Math.max(lo, W2), hi]].forEach(function (t) { if (t[1] - t[0] < 0.15) return; var f = function (w) { return { x: r6(ch.x + du0 * ch.dx - w * ch.dz), y: r6(base + H), z: r6(ch.z + du0 * ch.dz + w * ch.dx) }; }; out["vao" + (++n)] = [f(t[0]), f(t[1])]; }); continue; }
      if (L < 0.05) continue; out["vao" + (++n)] = [{ x: a.x, y: r6(base + H), z: a.z }, { x: b.x, y: r6(base + H), z: b.z }];
    }
    /* bordas seguidas de um arco viram UM caminho só (24 guardas-corpos de 20 cm não é projeto) */
    if (E.par.forma === "caracol" || E.par.forma === "helicoidal" || E.par.forma === "leque") { var ks = Object.keys(out), J = {}, m2 = 0, cur = null; ks.forEach(function (k) { var q = out[k], u = cur && cur[cur.length - 1]; if (u && Math.abs(u.x - q[0].x) + Math.abs(u.z - q[0].z) < 1e-4) cur.push(q[1]); else { cur = q.slice(); J["vao" + (++m2)] = cur; } });
      if (E.par.forma === "caracol") Object.keys(J).forEach(function (k) { J[k] = J[k].filter(function (q, i, L) { function perto(z) { return Math.sqrt(Math.pow(z.x - E.geo.centro.x, 2) + Math.pow(z.z - E.geo.centro.z, 2)) < E.geo.re * 0.8; } return !perto(q) || i + 1 < L.length && !perto(L[i + 1]); }); if (J[k].length < 2) delete J[k]; });
      var K = Object.keys(J), a1, b1; if (K.length === 2) { a1 = J[K[0]]; b1 = J[K[1]]; var ub = b1[b1.length - 1]; if (Math.abs(ub.x - a1[0].x) + Math.abs(ub.z - a1[0].z) < 1e-4) J = { vao1: b1.concat(a1.slice(1)) }; } return J; }
    return out;
  }
  /* o último espelho: ponto do meio e a direção de quem sai */
  function chegada(c) {
    var E = c.escada, L = E.lances, p = E.calc.p, par = E.par, G = E.geo || {}, l = L[L.length - 1], g = par.giro === "esquerda" ? -1 : 1;
    if (l) { var d = [Math.cos(l.ang), Math.sin(l.ang)], u = (l.k - 1) * p; return { x: r6(l.x + u * d[0]), z: r6(l.z + u * d[1]), dx: d[0], dz: d[1] }; }
    if (!G.centro) return null; var a = (E.calc.n - 1) * G.teta, D = [Math.cos(par.ang), Math.sin(par.ang)], r = [-D[1], D[0]], R = G.ri + num(par.largura, 1) / 2;
    return { x: r6(G.centro.x + R * (Math.cos(a) * -g * r[0] + Math.sin(a) * D[0])), z: r6(G.centro.z + R * (Math.cos(a) * -g * r[1] + Math.sin(a) * D[1])), dx: -Math.sin(a) * -g * r[0] + Math.cos(a) * D[0], dz: -Math.sin(a) * -g * r[1] + Math.cos(a) * D[1] };
  }
  /* a linha de subida (planta e corte): do 1º ao último bocel */
  function eixo(c) {
    var E = c.escada, par = E.par, G = E.geo || {}, out = [], g = par.giro === "esquerda" ? -1 : 1, D = [Math.cos(par.ang), Math.sin(par.ang)], r = [-D[1], D[0]], n = E.calc.n, p = E.calc.p, i, j;
    function arco(a0, a1, R) { var q = Math.max(2, Math.ceil((a1 - a0) / 0.12)); for (j = 0; j <= q; j++) { var a = a0 + (a1 - a0) * j / q; out.push([G.centro.x + R * (Math.cos(a) * -g * r[0] + Math.sin(a) * D[0]), G.centro.z + R * (Math.cos(a) * -g * r[1] + Math.sin(a) * D[1])]); } }
    var W = num(par.largura, 1), R0 = G.ri + W / 2;
    if (par.forma === "caracol" || par.forma === "helicoidal") { arco(0, (n - 1) * G.teta, G.ri + Math.min(LINHA, W / 2)); return out; }
    if (par.forma === "leque") { var a = E.lances[0], b = E.lances[1], db = [Math.cos(b.ang), Math.sin(b.ang)]; out.push([a.x, a.z]); arco(0, Math.PI / 2, R0); out.push([b.x + db[0] * (b.k - 1) * p, b.z + db[1] * (b.k - 1) * p]); return out; }
    for (i = 0; i < E.lances.length; i++) { var l = E.lances[i], d = [Math.cos(l.ang), Math.sin(l.ang)], u = (l.k - 1) * p, q0; if (i && par.forma === "tres") { q0 = E.lances[i - 1]; var d0 = [Math.cos(q0.ang), Math.sin(q0.ang)], v = (q0.k - 1) * p + W / 2; out.push([q0.x + d0[0] * v, q0.z + d0[1] * v]); } out.push([l.x, l.z], [l.x + d[0] * u, l.z + d[1] * u]); }
    return out;
  }

  /* ------------------------------------------------------------ RAMPA EM CURVA
   * sólido fechado: faces de fora orientadas para fora ([[x,y,z],…] cada). Raio interno ≥ 3,00 m (NBR 9050 6.6.2.4) é conferido por quem chama */
  function malhaRampa(o) {
    var N = Math.max(2, Math.ceil(o.ang / 0.09)), F = [], T = [], i, cor = [];
    function P(R, a, y) { return [o.C[0] + R * (Math.cos(a) * o.ex[0] + Math.sin(a) * o.ey[0]), y, o.C[1] + R * (Math.cos(a) * o.ex[1] + Math.sin(a) * o.ey[1])]; }
    var hand = o.ex[0] * o.ey[1] - o.ex[1] * o.ey[0] > 0 ? 1 : -1;
    for (i = 0; i <= N; i++) { var f = i / N, a = o.a0 + o.ang * f, y = o.y0 + (o.y1 - o.y0) * f, yb = Math.max(o.y0, y - o.t); T.push([P(o.ri, a, y), P(o.re, a, y), P(o.re, a, yb), P(o.ri, a, yb)]); }
    function q(a, b, c, d) { var A = [a, b, c], B = [a, c, d]; [A, B].forEach(function (t) { var u = [t[1][0] - t[0][0], t[1][1] - t[0][1], t[1][2] - t[0][2]], w = [t[2][0] - t[0][0], t[2][1] - t[0][1], t[2][2] - t[0][2]], x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (x[0] * x[0] + x[1] * x[1] + x[2] * x[2] < 1e-14) return; F.push(hand > 0 ? [t[0], t[2], t[1]] : t); }); }
    for (i = 0; i < N; i++) { var A = T[i], B = T[i + 1]; q(A[0], A[1], B[1], B[0]); q(A[3], B[3], B[2], A[2]); q(A[1], A[2], B[2], B[1]); q(A[0], B[0], B[3], A[3]); }
    var Z = T[N]; q(Z[0], Z[1], Z[2], Z[3]); var I = T[0]; q(I[0], I[3], I[2], I[1]); void cor;
    return F;
  }
  function volumeMalha(F) { var v = 0; F.forEach(function (t) { var a = t[0], b = t[1], c = t[2]; v += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; }); return v; }

  function m2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  /* ------------------------------------------------------------ O DEGRAU
   * Vence H exato (NBR 9050:2020 6.8.2 e IT 08 CBMMG 5.7.3.1) com espelho de 16 a 18 cm, piso de 28 a 32 cm e 63 ≤ 2e + p ≤ 64 cm. Entre os números de degraus que servem, fica o espelho mais perto de
   * 17 cm (o meio da faixa) e que fecha em meio centímetro: medida quebrada a obra arredonda, e a diferença cai toda no último degrau. Empate: menos degraus. */
  function degraus(H, o) {
    o = o || {}; H = num(H, 0); var E = [0.16, 0.18], P = [0.28, 0.32], S = [0.63, 0.64], melhor = null, n;
    if (!(H >= E[0] * 2 - 1e-9)) return { ok: false, motivo: "O desnível de " + m2(H) + " m é menor que dois degraus: use rampa." };
    for (n = Math.max(2, Math.ceil(H / E[1] - 1e-9)); n <= Math.floor(H / E[0] + 1e-9); n++) {
      var e = H / n, p = Math.min(P[1], Math.floor((S[1] - 2 * e) * 200 + 1e-6) / 200); if (p < P[0] - 1e-9 || 2 * e + p < S[0] - 1e-6) continue;
      if (o.n && o.n !== n) continue; var cmE = e * 100, quebrado = Math.abs(cmE * 2 - Math.round(cmE * 2)) > 0.01 ? 1.5 : 0, custo = Math.abs(cmE - 17) + quebrado;
      if (!melhor || custo < melhor.custo - 1e-6) melhor = { ok: true, n: n, e: e, p: r4(p), soma: r4(2 * e + p), custo: custo };
    }
    if (melhor) return melhor;
    return { ok: false, motivo: "Nenhum número de degraus vence " + m2(H) + " m com espelho de 16 a 18 cm" + (o.n ? " em " + o.n + " espelhos" : "") + ". Mude a altura entre os pisos em alguns centímetros ou use rampa." };
  }

  /* começo e fim: ponto, direção de quem sobe */
  function pontas(c) {
    var E = c.escada || c.rampa, par = E.par, d = [Math.cos(par.ang), Math.sin(par.ang)], ini = { x: par.x, z: par.z, dx: d[0], dz: d[1] }, fim;
    if (c.escada) fim = chegada(c);
    else { var l = E.lances[E.lances.length - 1]; if (l.curvo) { var K = E.calc, a = l.a0 + l.da, R = K.raio + l.largura / 2; fim = { x: K.centro.x + R * (Math.cos(a) * K.ex[0] + Math.sin(a) * K.ey[0]), z: K.centro.z + R * (Math.cos(a) * K.ex[1] + Math.sin(a) * K.ey[1]), dx: -Math.sin(a) * K.ex[0] + Math.cos(a) * K.ey[0], dz: -Math.sin(a) * K.ex[1] + Math.cos(a) * K.ey[1] }; } else { var u = num(E.calc.comprimentoSegmento, 0); fim = { x: l.x + u * Math.cos(l.ang), z: l.z + u * Math.sin(l.ang), dx: Math.cos(l.ang), dz: Math.sin(l.ang) }; } }
    return { ini: ini, fim: fim };
  }
  /* o piso tátil (e o que mais tiver `segue`) anda com a escada: { id, ponta: "ini"|"fim", u, k } é a distância ao longo de quem sobe (u metros + k pisos). Peça movida à mão perde o `segue` (js/bimedit.js) */
  function seguir(estado) {
    var F = estado && estado.familias; if (!Array.isArray(F) || !F.some(function (f) { return f && f.segue; })) return; var por = {}; (estado.caixas || []).forEach(function (c) { if (c && (c.escada || c.rampa)) por[c.id] = c; });
    estado.familias = F.filter(function (f) {
      if (!f || !f.segue) return true; var c = por[f.segue.id]; if (!c) return false; var P = pontas(c)[f.segue.ponta === "fim" ? "fim" : "ini"], par = (c.escada || c.rampa).par, u = (Number(f.segue.u) || 0) + (c.escada ? (Number(f.segue.k) || 0) * c.escada.calc.p : 0);
      f.x = r4(P.x + u * P.dx); f.z = r4(P.z + u * P.dz); f.y = r4(par.base + (f.segue.ponta === "fim" ? par.desnivel : 0)); f.rotY = r4(Math.atan2(-P.dx, -P.dz)); return true;
    });
  }

  var EscadaFormas = { FORMAS: FORMAS, LINHA: LINHA, H_LIVRE: H_LIVRE, LEVE: LEVE, curva: curva, patamarReto: patamarReto, escada: escada, leve: leve, abertura: abertura, bordas: bordas, chegada: chegada, pontas: pontas, seguir: seguir, degraus: degraus, eixo: eixo, uniao: uniao, malhaRampa: malhaRampa, volumeMalha: volumeMalha };
  global.EscadaFormas = EscadaFormas;
  if (typeof module !== "undefined" && module.exports) module.exports = EscadaFormas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
