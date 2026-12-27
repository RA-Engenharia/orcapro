/* =====================================================================
 * nativarmadura.js — FAMÍLIAS PARAMÉTRICAS de armadura de concreto armado (barras, ganchos, estribos, hélice, arranques)
 * e das peças que as usam (pilar, viga, laje, estaca). Motor PURO (ES5, sem DOM, Node-testável).
 *
 * Unidades: cm nas coordenadas e comprimentos, mm na bitola. Eixos: x = lado A, y = para cima, z = lado B.
 * Saída de uma família = { concreto: [sólidos], posicoes: [ {id, elemento, nome, aco, phi, qtd, comprimentoCm,
 *   pontos: [[x,y,z]…] (eixo da barra), copias: [[dx,dy,dz]…]} ], tabela (ConcDetalhe.tabelaAco), volumeM3, taxaKgM3 }
 * sólidos: { tipo:"prisma", base:[[x,z]…], topo?:[[x,z]…], y0, y1 } | { tipo:"cilindro", cx, cz, r, y0, y1 }
 *
 * ⚠ Comprimento = soma dos trechos retos do eixo (convenção do detalhamento do app: sem acréscimo de curva).
 * ⚠ qtd é sempre o número de cópias desenhadas: o que está no 3D é o que está na tabela de aço.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }

  function compr(pontos) {
    var s = 0, i;
    for (i = 1; i < pontos.length; i++) { var a = pontos[i - 1], b = pontos[i]; s += Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2) + Math.pow(b[2] - a[2], 2)); }
    return s;
  }
  function acoDe(phi) { var C = CD(); return C ? C.acoDe(phi) : (phi <= 5 ? "CA-60" : "CA-50"); }
  function ganchoTracao(phi, ang) { var C = CD(); return C ? C.ganchoTracao(phi, ang) : (ang === 180 ? 2 : (ang === 45 ? 4 : 8)) * phi / 10; }
  function ganchoEstribo(phi, ang) { var C = CD(); return C ? C.ganchoEstribo(phi, ang) : Math.max(5 * phi / 10, 5); }

  /* posições das n barras entre -L/2 e +L/2 (extremas nas pontas) */
  function distribuir(n, largura) {
    var out = [], i;
    if (n <= 1) return [0];
    for (i = 0; i < n; i++) out.push(-largura / 2 + i * largura / (n - 1));
    return out;
  }
  /* número de barras para cobrir `largura` com espaçamento ≤ passo (as duas extremas contam) */
  function quantasNoPasso(largura, passo) { return largura <= 0 ? 1 : Math.ceil(largura / passo - 1e-9) + 1; }

  function posicao(o) {
    var c = o.copias || [[0, 0, 0]];
    return { id: o.id, elemento: o.elemento || "", nome: o.nome || o.id, aco: o.aco || acoDe(o.phi), phi: o.phi, qtd: c.length, comprimentoCm: r2(o.comprimentoCm != null ? o.comprimentoCm : compr(o.pontos)), pontos: o.pontos, copias: c };
  }

  /* barra reta no eixo x ou z, com pernas verticais (para cima) nas pontas e, se preciso, um RETORNO para dentro no topo da perna.
   * ⚠ O retorno é horizontal de propósito: inclinado, as barras junto às bordas furavam a face inclinada da sapata. */
  function barraComGanchos(eixo, comprimentoReto, perna, retorno) {
    var h = comprimentoReto / 2, pv = Math.max(0, num(perna, 0)), inc = Math.min(Math.max(0, num(retorno, 0)), comprimentoReto / 2), p = [];
    function pt(u, y) { return eixo === "z" ? [0, y, u] : [u, y, 0]; }
    if (inc > 0 && pv > 0) p.push(pt(-h + inc, pv));
    if (pv > 0) p.push(pt(-h, pv));
    p.push(pt(-h, 0), pt(h, 0));
    if (pv > 0) p.push(pt(h, pv));
    if (inc > 0 && pv > 0) p.push(pt(h - inc, pv));
    return p;
  }

  /* estribo retangular fechado no plano horizontal (pilar) ou vertical (viga) com ganchos a 135°; `plano`: "xz" | "zy" */
  function estriboRet(largura, altura, cob, phi, plano) {
    var a = largura / 2 - cob - phi / 20, b = altura / 2 - cob - phi / 20, g = ganchoEstribo(phi, 135), k = g * 0.7071;
    function pt(u, v) { return plano === "zy" ? [0, v, u] : [u, 0, v]; }
    var pontos = [pt(-a + k, b - k), pt(-a, b), pt(a, b), pt(a, -b), pt(-a, -b), pt(-a, b), pt(-a + k, b - k)];
    var C = CD(), L = C ? C.comprimentoEstribo(largura, altura, cob, phi, 135) : 2 * ((largura - 2 * cob) + (altura - 2 * cob)) + 2 * g;
    return { pontos: pontos, comprimentoCm: L };
  }
  function circulo(cx, y, cz, r, n) { var p = [], i; for (i = 0; i <= n; i++) { var t = 2 * Math.PI * i / n; p.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]); } return p; }
  /* estribo circular: perímetro pelo eixo + trespasse */
  function estriboCirc(diam, cob, phi, trespasse) {
    var r = diam / 2 - cob - phi / 20, t = num(trespasse, Math.max(10, 2 * ganchoEstribo(phi, 135)));
    return { pontos: circulo(0, 0, 0, r, 32), comprimentoCm: 2 * Math.PI * r + t };
  }
  function helice(diam, cob, phi, passo, y0, y1) {
    var r = diam / 2 - cob - phi / 20, voltas = (y1 - y0) / passo, n = Math.max(8, Math.ceil(voltas * 16)), p = [], i;
    for (i = 0; i <= n; i++) { var f = i / n, t = 2 * Math.PI * voltas * f; p.push([r * Math.cos(t), y0 + (y1 - y0) * f, r * Math.sin(t)]); }
    var porVolta = Math.sqrt(Math.pow(2 * Math.PI * r, 2) + passo * passo);
    return { pontos: p, comprimentoCm: porVolta * voltas + 2 * 2 * Math.PI * r };   /* uma volta extra de arremate em cada ponta */
  }

  function ret(a, b, x, z) { x = x || 0; z = z || 0; return [[x - a / 2, z - b / 2], [x + a / 2, z - b / 2], [x + a / 2, z + b / 2], [x - a / 2, z + b / 2]]; }

  function fechar(concreto, posicoes, volumeCm3, avisos) {
    var C = CD(), tabela = C ? C.tabelaAco(posicoes) : null, vol = volumeCm3 / 1e6;
    return { concreto: concreto, posicoes: posicoes, tabela: tabela, volumeM3: vol, taxaKgM3: tabela && vol > 0 ? tabela.totalKg / vol : null, avisos: avisos || [] };
  }

  /* ------------------------------------------------------------ pilar retangular */
  /* e = {b, h, altura (cm), cob, phi, nx, nz (barras por face, com os cantos), phiT, s, arranqueCm (espera no topo)} */
  function pilar(e) {
    var b = num(e.b, 20), h = num(e.h, 40), H = num(e.altura, 280), cob = num(e.cob, 2.5), phi = num(e.phi, 12.5), phiT = num(e.phiT, 5), s = num(e.s, Math.min(20, b, 12 * phi / 10));
    var nx = Math.max(2, Math.round(num(e.nx, 2))), nz = Math.max(2, Math.round(num(e.nz, 3))), esp = num(e.arranqueCm, 0);
    var a = b / 2 - cob - phiT / 10 - phi / 20, c = h / 2 - cob - phiT / 10 - phi / 20, pos = [], cop = [];
    var xs = distribuir(nx, 2 * a), zs = distribuir(nz, 2 * c);
    xs.forEach(function (x) { cop.push([x, 0, -c], [x, 0, c]); });
    zs.slice(1, -1).forEach(function (z) { cop.push([-a, 0, z], [a, 0, z]); });
    pos.push(posicao({ id: "N1", elemento: "Pilar", nome: "longitudinal", phi: phi, pontos: [[0, 0, 0], [0, H + esp, 0]], copias: cop }));
    var ne = Math.max(2, Math.floor((H - 5) / s) + 1), est = estriboRet(b, h, cob, phiT, "xz"), ce = [], i;
    for (i = 0; i < ne; i++) ce.push([0, 2.5 + i * s, 0]);
    pos.push(posicao({ id: "N2", elemento: "Pilar", nome: "estribo c/" + r2(s), phi: phiT, pontos: est.pontos, comprimentoCm: est.comprimentoCm, copias: ce }));
    return fechar([{ tipo: "prisma", base: ret(b, h), y0: 0, y1: H }], pos, b * h * H);
  }

  /* ------------------------------------------------------------ viga retangular (vão livre + apoios) */
  /* e = {bw, h, vao (cm, entre faces), apoio (cm em cada ponta), cob, nInf, phiInf, nSup, phiSup, phiT, s} */
  function viga(e) {
    var bw = num(e.bw, 14), h = num(e.h, 40), L = num(e.vao, 400), ap = num(e.apoio, 14), cob = num(e.cob, 2.5);
    var nI = Math.max(2, Math.round(num(e.nInf, 2))), phiI = num(e.phiInf, 10), nS = Math.max(2, Math.round(num(e.nSup, 2))), phiS = num(e.phiSup, 6.3);
    var phiT = num(e.phiT, 5), s = num(e.s, Math.min(30, 0.6 * (h - cob - 1))), T = L + 2 * ap, pos = [];
    function faixa(n, phi) { var a = bw / 2 - cob - phiT / 10 - phi / 20; return distribuir(n, 2 * a); }
    var yI = cob + phiT / 10 + phiI / 20, yS = h - cob - phiT / 10 - phiS / 20, perna = Math.max(0, Math.min(h - 2 * cob - 2, ganchoTracao(phiI, 90) + 10));
    var reto = T - 2 * cob;
    pos.push(posicao({ id: "N1", elemento: "Viga", nome: "inferior", phi: phiI, pontos: barraComGanchos("x", reto, perna), copias: faixa(nI, phiI).map(function (z) { return [0, yI, z]; }) }));
    pos.push(posicao({ id: "N2", elemento: "Viga", nome: "superior", phi: phiS, pontos: [[-reto / 2, 0, 0], [reto / 2, 0, 0]], copias: faixa(nS, phiS).map(function (z) { return [0, yS, z]; }) }));
    var ne = Math.max(2, Math.floor((L - 5) / s) + 1), est = estriboRet(bw, h, cob, phiT, "zy"), ce = [], i;
    for (i = 0; i < ne; i++) ce.push([-L / 2 + 2.5 + i * s, h / 2, 0]);
    pos.push(posicao({ id: "N3", elemento: "Viga", nome: "estribo c/" + r2(s), phi: phiT, pontos: est.pontos, comprimentoCm: est.comprimentoCm, copias: ce }));
    return fechar([{ tipo: "prisma", base: ret(T, bw), y0: 0, y1: h }], pos, bw * h * T);
  }

  /* ------------------------------------------------------------ laje maciça retangular (malha inferior) */
  /* e = {lx, ly (cm), h, cob, phiX, sX, phiY, sY} — barras X correm em x; barras Y correm em z */
  function laje(e) {
    var lx = num(e.lx, 400), ly = num(e.ly, 500), h = num(e.h, 10), cob = num(e.cob, 2), pX = num(e.phiX, 6.3), sX = num(e.sX, 15), pY = num(e.phiY, 6.3), sY = num(e.sY, 15), pos = [];
    var nX = quantasNoPasso(ly - 2 * cob, sX), nY = quantasNoPasso(lx - 2 * cob, sY), yX = cob + pX / 20, yY = cob + pX / 10 + pY / 20;
    pos.push(posicao({ id: "N1", elemento: "Laje", nome: "inferior x c/" + r2(sX), phi: pX, pontos: barraComGanchos("x", lx - 2 * cob, h - 2 * cob - 1), copias: distribuir(nX, ly - 2 * cob).map(function (z) { return [0, yX, z]; }) }));
    pos.push(posicao({ id: "N2", elemento: "Laje", nome: "inferior y c/" + r2(sY), phi: pY, pontos: barraComGanchos("z", ly - 2 * cob, h - 2 * cob - 1), copias: distribuir(nY, lx - 2 * cob).map(function (x) { return [x, yY, 0]; }) }));
    return fechar([{ tipo: "prisma", base: ret(lx, ly), y0: 0, y1: h }], pos, lx * ly * h);
  }

  /* ------------------------------------------------------------ estaca circular */
  /* e = {d, comp (cm), cob, nBarras, phi, compArmado, arranque (acima do topo, para dentro do bloco), phiT, passo, helice(bool)} */
  function estaca(e) {
    var d = num(e.d, 30), L = num(e.comp, 800), cob = num(e.cob, 3), n = Math.max(4, Math.round(num(e.nBarras, 6))), phi = num(e.phi, 12.5);
    var La = Math.min(L, num(e.compArmado, L)), arr = num(e.arranque, 40), phiT = num(e.phiT, 6.3), passo = num(e.passo, 20), pos = [];
    var r = d / 2 - cob - phiT / 10 - phi / 20, cop = [], i;
    for (i = 0; i < n; i++) { var t = 2 * Math.PI * i / n; cop.push([r * Math.cos(t), 0, r * Math.sin(t)]); }
    pos.push(posicao({ id: "N1", elemento: "Estaca", nome: "longitudinal", phi: phi, pontos: [[0, L - La, 0], [0, L + arr, 0]], copias: cop }));
    if (e.helice === false) {
      var est = estriboCirc(d, cob, phiT), ne = Math.floor(La / passo) + 1, ce = [];
      for (i = 0; i < ne; i++) ce.push([0, L - i * passo - 2, 0]);
      pos.push(posicao({ id: "N2", elemento: "Estaca", nome: "estribo c/" + r2(passo), phi: phiT, pontos: est.pontos, comprimentoCm: est.comprimentoCm, copias: ce }));
    } else {
      var hz = helice(d, cob, phiT, passo, L - La, L);
      pos.push(posicao({ id: "N2", elemento: "Estaca", nome: "hélice passo " + r2(passo), phi: phiT, pontos: hz.pontos, comprimentoCm: hz.comprimentoCm }));
    }
    return fechar([{ tipo: "cilindro", cx: 0, cz: 0, r: d / 2, y0: 0, y1: L }], pos, Math.PI * d * d / 4 * L);
  }

  /* ------------------------------------------------------------ esperas (arranques) do pilar numa fundação */
  /* q = {ap, bp, nx, nz, n (total, se nx/nz não vierem), phi (pilar), yb (cota do trecho dobrado), alto (ponta de cima),
         ys (cotas dos estribos), elemento, traspasse (cm, só para o nome)} → [N3, N4] ou [] sem número de barras */
  function esperas(q) {
    var C = CD(), nx = Math.round(num(q.nx, 0)), nz = Math.round(num(q.nz, 0)), n = Math.round(num(q.n, 0));
    if (!(nx >= 2 && nz >= 2) && n >= 4) { nx = 2; nz = Math.round((n - 4) / 2) + 2; }
    if (!(nx >= 2 && nz >= 2 && C)) return [];
    var cobP = 2.5, phiT = 5, a = q.ap / 2 - cobP - phiT / 10 - q.phi / 20, b = q.bp / 2 - cobP - phiT / 10 - q.phi / 20, cps = [];
    var xs = distribuir(nx, 2 * a), zs = distribuir(nz, 2 * b), dobra = Math.max(25, C.ganchoTracao(q.phi, 90) + 10), yb = q.yb, alto = q.alto;
    function espera(x, z) { var sx = x > 0 ? 1 : (x < 0 ? -1 : 0), sz = z > 0 ? 1 : (z < 0 ? -1 : 0); if (!sx) sz = sz || 1; return posicao({ id: "", elemento: q.elemento, phi: q.phi, pontos: sx ? [[x + sx * dobra, yb, z], [x, yb, z], [x, alto, z]] : [[x, yb, z + sz * dobra], [x, yb, z], [x, alto, z]] }); }
    xs.forEach(function (x) { cps.push(espera(x, -b), espera(x, b)); });
    zs.slice(1, -1).forEach(function (z) { cps.push(espera(-a, z), espera(a, z)); });
    var base = cps[0], est = estriboRet(q.ap, q.bp, cobP, phiT, "xz");
    return [{ id: "N3", elemento: q.elemento, nome: "espera do pilar (traspasse " + q.traspasse + " cm)", aco: base.aco, phi: q.phi, qtd: cps.length, comprimentoCm: base.comprimentoCm, pontos: null, copias: [], barras: cps.map(function (p) { return p.pontos; }) },
      posicao({ id: "N4", elemento: q.elemento, nome: "estribo das esperas", phi: phiT, pontos: est.pontos, comprimentoCm: est.comprimentoCm, copias: q.ys.map(function (y) { return [0, y, 0]; }) })];
  }

  var NativArmadura = { esperas: esperas, distribuir: distribuir, quantasNoPasso: quantasNoPasso, posicao: posicao, barraComGanchos: barraComGanchos, estriboRet: estriboRet, estriboCirc: estriboCirc, helice: helice,
    circulo: circulo, ret: ret, comprimentoPolilinha: compr, fechar: fechar, pilar: pilar, viga: viga, laje: laje, estaca: estaca };
  global.NativArmadura = NativArmadura;
  if (typeof module !== "undefined" && module.exports) module.exports = NativArmadura;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
