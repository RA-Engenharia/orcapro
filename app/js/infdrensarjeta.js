/* =====================================================================
 * infdrensarjeta.js — SARJETA E BOCA DE LOBO (INF-6, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.
 *
 * FISICA (SI; Ku do HEC-22 em unidades SI; T = largura de alagamento = "spread", Sx = declividade transversal do pavimento, SL = longitudinal, n = Manning, W = largura da sarjeta rebaixada, a = rebaixo):
 *   SARJETA UNIFORME (Izzard):  Q = (Ku/n) Sx^(5/3) SL^(1/2) T^(8/3),  Ku = 0,376.            HEC-22 4a ed. eq. 5.2, p. 47 (os expoentes impressos 1,67 e 2,67 sao 5/3 e 8/3).
 *       O IPR-724 (eq. 6.01, p. 280) escreve o mesmo com Z = 1/Sx e y = Sx T:  Q = 0,375 y^(8/3) Z I^(1/2) / n  — identico (0,375 x 0,376).
 *   SARJETA COMPOSTA (rebaixada W, com Sw = Sx + a/W):  Q = Qs / (1 - Eo), Qs = Izzard com Ts = T - W, e a razao do fluxo na parte rebaixada
 *       Eo = 1 / (1 + (Sw/Sx) / ((1 + (Sw/Sx)/(T/W - 1))^(8/3) - 1)).       HEC-22 eq. 5.5 a 5.8, p. 48-49.  Aqui escrita na forma ESTAVEL (sem 0/0 em T = W):
 *       Q = c W^(8/3) [ (u + K)^(8/3) + (K - 1) u^(8/3) ] / K,   c = (Ku/n) Sx^(5/3) SL^(1/2),  K = Sw/Sx,  u = T/W - 1.    Em T <= W toda a agua esta no trecho rebaixado: Izzard com Sw.
 *   Profundidade no meio-fio: y = Sx T + a (T > W) ou Sw T (T <= W). Velocidade media: V = Q/A (A = area molhada; HEC-22 eq. 5.3, p. 47).
 *   BOCA DE LOBO EM DECLIVE (HEC-22 cap. 7, 4a ed.):
 *     grelha:  Eo = 1 - (1 - W/T)^(8/3) (eq. 7.3, p. 92; sarjeta composta usa a eq. 5.7);  Rf = 1 - Ku (V - Vo) <= 1, Ku = 0,295 (eq. 7.5, p. 92, SI);  Rs = 1/(1 + Ku V^1,8/(Sx L^2,3)), Ku = 0,0828 (eq. 7.6, p. 93, SI);
 *              E = Rf Eo + Rs (1 - Eo)  (eq. 7.7, p. 94).  Vo = velocidade de "splash-over" da grelha: Figura 7.8 (p. 93, GRAFICO): ENTRADA do projetista (js/infdrentabelas.js traz so os pontos conferidos nos exemplos).
 *     guia (abertura no meio-fio): LT = Ku Q^0,42 SL^0,3 (1/(n Se))^0,6, Ku = 0,817 (eq. 7.10-7.12, p. 96-97; Se = Sx + (a/W) Eo na sarjeta rebaixada, eq. 7.11);  E = 1 - (1 - L/LT)^1,8 se L < LT, senao 1 (eq. 7.13, p. 97).
 *     combinada de MESMO comprimento: capacidade da grelha sozinha (HEC-22 7.2.4, p. 100). A "sweeper" nao esta implementada.
 *     Capacidade adotada = eficiencia teorica x fator de reducao: IPR-724 Tabela 46 (p. 303): o fator e ENTRADA (padrao editavel em js/infdrentabelas.js).
 *   BOCA DE LOBO EM PONTO BAIXO (sag):  guia: vertedor Q/L = 1,703 y^1,5 para y/h <= 1 e orificio Q/L = 3,101 h^1,5 (y'/h)^0,5, y' = y - h/2, para y/h >= 2; entre 1 e 2 vale o MENOR dos dois (HEC-22 p. 105 e
 *       IPR-724 eq. 6.07-6.08, p. 285-287).  grelha: o menor entre vertedor Q = Cw raiz(2g) P d^1,5 (Cw 0,37; P = L + 2 W) e orificio Q = Co Ag raiz(2 g d) (Co 0,67) (HEC-22 eq. 7.14-7.15, p. 106).
 * ENTRADAS SEM FONTE LIDA (o motor recusa/pendencia): a IDF e o tempo de retorno, a largura de alagamento admissivel (Tabela 5.1 do HEC-22 e so exemplo), o Vo da grelha, o tempo de entrada (IPR-724 Tabela 48 e padrao editavel).
 * POSICIONAMENTO AUTOMATICO: caminha a sarjeta de montante para jusante acumulando a vazao (racional com a faixa de contribuicao), e SUGERE a boca onde o alagamento chega ao limite (a vazao e interpolada: a boca
 * fica EXATAMENTE onde T = limite). Nao aplica nada no desenho: devolve a lista. O desvio (vazao que passa) segue para a proxima boca; ponto baixo recebe boca obrigatoria.
 * SIMPLIFICACAO DECLARADA: a intensidade de chuva usa o tc de toda a sarjeta a montante (tc de entrada + tempo de percurso na sarjeta desde o topo do trecho) e a vazao de desvio entra congelada: e o lado conservador.
 * ===================================================================== */
(function (global) {
  "use strict";
  var KU = 0.376, G = 9.80665;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function D() { return global.InfDren || (typeof require === "function" ? require("./infdren.js") : null); }
  function TB() { return global.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }

  /* ---------------------------------------------------------------- sarjeta */
  /* g = { n, Sx, SL, W (m; 0 = uniforme), a (m; rebaixo) } */
  function Sw(g) { return num(g.W, 0) > 0 ? g.Sx + num(g.a, 0) / g.W : g.Sx; }
  function qUniforme(n, Sx, SL, T) { return KU / n * Math.pow(Sx, 5 / 3) * Math.sqrt(SL) * Math.pow(T, 8 / 3); }
  function composta(g) { return num(g.W, 0) > 0 && num(g.a, 0) > 1e-9; }
  function vazao(g, T) {
    if (!(T > 0)) return 0;
    if (!composta(g)) return qUniforme(g.n, g.Sx, g.SL, T);
    var W = g.W, sw = Sw(g);
    if (T <= W) return qUniforme(g.n, sw, g.SL, T);
    var K = sw / g.Sx, u = T / W - 1, c = KU / g.n * Math.pow(g.Sx, 5 / 3) * Math.sqrt(g.SL);
    return c * Math.pow(W, 8 / 3) * (Math.pow(u + K, 8 / 3) + (K - 1) * Math.pow(u, 8 / 3)) / K;
  }
  /* razao do fluxo na parte rebaixada (eq. 5.7 de HEC-22) */
  function eoComposta(g, T) {
    var W = g.W, K = Sw(g) / g.Sx; if (!(T > W)) return 1;
    var u = T / W - 1; return 1 / (1 + K / (Math.pow(1 + K / u, 8 / 3) - 1));
  }
  /* largura de alagamento para a vazao Q (bissecao: Q cresce com T) */
  function espalhamento(g, Q) {
    if (!(Q > 0)) return 0;
    var lo = 0, hi = 1, k; while (vazao(g, hi) < Q && hi < 1e4) hi *= 2;
    for (k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (vazao(g, m) < Q) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function profundidade(g, T) { return composta(g) ? (T <= g.W ? Sw(g) * T : g.Sx * T + num(g.a, 0)) : g.Sx * T; }
  function areaMolhada(g, T) {
    if (!(T > 0)) return 0;
    if (!composta(g)) return 0.5 * g.Sx * T * T;
    var W = g.W, sw = Sw(g); if (T <= W) return 0.5 * sw * T * T;
    var Ts = T - W, yj = g.Sx * Ts, yc = yj + sw * W; return 0.5 * Ts * yj + W * (yj + yc) / 2;
  }
  function estado(g, T) { var Q = vazao(g, T), A = areaMolhada(g, T); return { T: T, Q: Q, y: profundidade(g, T), A: A, V: A > 0 ? Q / A : 0 }; }
  /* largura maxima admitida: o menor entre o limite informado e o que enche o meio-fio (altura h) */
  function limiteT(g, Tadm, h) {
    var T = Tadm;
    if (num(h, null) != null && h > 0) {
      var lo = 0, hi = Math.max(T, 1) * 4, k; if (profundidade(g, hi) < h) return T;
      for (k = 0; k < 100; k++) { var m = (lo + hi) / 2; if (profundidade(g, m) < h) lo = m; else hi = m; }
      T = Math.min(T, (lo + hi) / 2);
    }
    return T;
  }

  /* ---------------------------------------------------------------- boca de lobo em declive */
  function eoGrelha(g, T, Wg) {
    if (composta(g) && Math.abs(Wg - g.W) < 1e-6) return eoComposta(g, T);
    return 1 - Math.pow(Math.max(0, 1 - Wg / T), 8 / 3);
  }
  function vo(b) { return num(b.Vo, null); }
  /* Retorna { E (teorica), fator (reducao), Ead (adotada), Qi, Qb, detalhe, pend } para a vazao Q na sarjeta g */
  function captura(b, g, Q, local) {
    var T = espalhamento(g, Q), e = estado(g, T), pend = [], E = 0, det = {}, tipo = b.tipo || "guia";
    if (!(Q > 0)) return { E: 0, Ead: 0, fator: 1, Qi: 0, Qb: 0, T: 0, V: 0, y: 0, detalhe: {}, pend: [] };
    if (tipo === "grelha" || tipo === "combinada") {
      var Wg = num(b.Wg, num(g.W, 0.6)), L = num(b.L, NaN), v0 = vo(b);
      if (!(L > 0)) pend.push("Informar o comprimento da grelha.");
      if (v0 == null) pend.push("Informar a velocidade de splash-over Vo da grelha (HEC-22 Figura 7.8, p. 93): sem Vo a eficiencia de grelha nao e calculada.");
      if (!pend.length) {
        var Eo = Wg >= T ? 1 : eoGrelha(g, T, Wg), Rf = Math.min(1, 1 - 0.295 * (e.V - v0)), Rs = 1 / (1 + 0.0828 * Math.pow(e.V, 1.8) / (g.Sx * Math.pow(L, 2.3)));
        if (Rf < 0) Rf = 0; E = Rf * Eo + Rs * (1 - Eo); det = { Eo: Eo, Rf: Rf, Rs: Rs, V: e.V, Vo: v0, L: L, Wg: Wg };
      }
    } else {
      var Lg = num(b.L, NaN); if (!(Lg > 0)) pend.push("Informar o comprimento da abertura (guia).");
      if (!pend.length) {
        var Se = composta(g) ? g.Sx + num(g.a, 0) / g.W * eoComposta(g, T) : g.Sx, LT = 0.817 * Math.pow(Q, 0.42) * Math.pow(g.SL, 0.3) * Math.pow(1 / (g.n * Se), 0.6);
        E = Lg >= LT ? 1 : 1 - Math.pow(1 - Lg / LT, 1.8); det = { LT: LT, Se: Se, L: Lg };
      }
    }
    var fator = num(b.reducao, null); if (fator == null) { var t = TB(); fator = t ? t.reducaoBL(local === "baixo" ? "baixo" : "intermediario", tipo) : null; if (fator == null) fator = 1; }
    var Ead = Math.min(1, E * fator);
    return { E: E, fator: fator, Ead: Ead, Qi: Ead * Q, Qb: Q - Ead * Q, T: T, V: e.V, y: e.y, detalhe: det, pend: pend };
  }

  /* ---------------------------------------------------------------- boca de lobo em ponto baixo */
  /* capacidade (m3/s) com a lamina y (m) no meio-fio / sobre a grelha */
  function capacidadeSag(b, y) {
    if (!(y > 0)) return 0; var tipo = b.tipo || "guia";
    if (tipo === "grelha" || tipo === "combinada") {
      var L = num(b.L, 0), Wg = num(b.Wg, 0.6), abert = num(b.abertura, 0.8), P = L + 2 * Wg, Ag = abert * L * Wg;
      var qw = 0.37 * Math.sqrt(2 * G) * P * Math.pow(y, 1.5), qo = 0.67 * Ag * Math.sqrt(2 * G * y); return Math.min(qw, qo);
    }
    var Lg = num(b.L, 0), h = num(b.h, 0.15), r = y / h, qwv = 1.703 * Lg * Math.pow(y, 1.5), yp = y - h / 2, qov = yp > 0 ? 3.101 * Lg * Math.pow(h, 1.5) * Math.sqrt(yp / h) : 0;
    if (r <= 1) return qwv; if (r >= 2) return qov; return Math.min(qwv, qov);
  }
  function profundidadeSag(b, Q) {
    if (!(Q > 0)) return 0; var lo = 0, hi = 0.05, k; while (capacidadeSag(b, hi) < Q && hi < 50) hi *= 2;
    for (k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (capacidadeSag(b, m) < Q) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  /* largura de alagamento para a lamina y no ponto baixo */
  function espalhamentoSag(g, y) {
    if (composta(g)) { var yg = Sw(g) * g.W; return y <= yg ? y / Sw(g) : g.W + (y - yg) / g.Sx; }
    return y / g.Sx;
  }
  function comprimentoSag(b, g, Q, Tlim) {   /* menor comprimento (m) que mantem o alagamento no limite no ponto baixo */
    var yLim = profundidade(g, Tlim), lo = 0.1, hi = 40, k; var f = function (L) { var bb = Object.assign({}, b, { L: L }); return capacidadeSag(bb, yLim); };
    if (f(hi) < Q) return null; for (k = 0; k < 100; k++) { var m = (lo + hi) / 2; if (f(m) < Q) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* ---------------------------------------------------------------- calha: caminho do fluxo ao longo da via */
  /* calha = { id, lado, pts:[{s,x,z,y}] (greide na borda; y = cota), Sx, W, a, n, h, largContrib (m), C, tEntrada (min) } */
  function posAt(pts, s) {
    var i; for (i = 0; i + 1 < pts.length; i++) if (s <= pts[i + 1].s + 1e-9) { var f = pts[i + 1].s > pts[i].s ? (s - pts[i].s) / (pts[i + 1].s - pts[i].s) : 0; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, z: pts[i].z + (pts[i + 1].z - pts[i].z) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f }; }
    var u = pts[pts.length - 1]; return { x: u.x, z: u.z, y: u.y };
  }
  function secoes(pts, slMin) {
    var segs = [], i, avisos = [];
    for (i = 0; i + 1 < pts.length; i++) {
      var ds = pts[i + 1].s - pts[i].s; if (!(ds > 1e-9)) continue; var sl = (pts[i].y - pts[i + 1].y) / ds, dir = sl > 0 ? 1 : -1, baixa = Math.abs(sl) < slMin;
      segs.push({ s0: pts[i].s, s1: pts[i + 1].s, SL: Math.max(Math.abs(sl), slMin), dir: dir, plana: baixa });
    }
    var out = [];
    segs.forEach(function (sg) { var u = out[out.length - 1]; if (u && u.dir === sg.dir) { u.segs.push(sg); u.s1 = sg.s1; } else out.push({ dir: sg.dir, s0: sg.s0, s1: sg.s1, segs: [sg] }); });
    return out;
  }

  /* varrer: percorre a calha. p = { idf, Tr, tcMin, Tadm, boca, bocasFixas:[{s,tipo,L,...}], colocar (true), passo (m, 0,5), slMin (0,0005), bocaNoFim (true), espMin (1) } */
  function varrer(calha, p) {
    p = p || {}; var avisos = [], pend = [], bocas = [], perfil = [], dren = D(), passo = Math.max(0.1, num(p.passo, 0.5)), slMin = num(p.slMin, 0.0005), espMin = num(p.espMin, 1);
    var Tadm = num(p.Tadm, NaN), pts = arr(calha.pts);
    if (pts.length < 2) return { ok: false, motivo: "Calha sem pontos.", avisos: avisos, pendencias: pend };
    if (!fin(Tadm) || !(Tadm > 0)) pend.push("Informar a largura de alagamento admissivel (m) para a sarjeta (norma municipal; a Tabela 5.1 do HEC-22 e so exemplo).");
    pend = pend.concat(dren.pendenciasChuva(p.idf, p.Tr));
    ["n", "Sx"].forEach(function (k) { if (!(num(calha[k], 0) > 0)) pend.push("Calha " + calha.id + ": informar " + (k === "n" ? "o Manning da sarjeta (HEC-22 Tabela 5.3, p. 47)" : "a declividade transversal Sx") + "."); });
    if (!(num(calha.largContrib, 0) > 0)) pend.push("Calha " + calha.id + ": informar a largura de contribuicao (m) ao longo da sarjeta.");
    if (!fin(num(calha.C, NaN))) pend.push("Calha " + calha.id + ": informar o coeficiente de escoamento C da faixa de contribuicao.");
    if (!fin(num(calha.tEntrada, NaN))) pend.push("Calha " + calha.id + ": informar o tempo de entrada (min) (IPR-724 Tabela 48, p. 303, e padrao editavel).");
    if (pend.length) return { ok: false, motivo: pend[0], avisos: avisos, pendencias: pend };
    var secs = secoes(pts, slMin), colocar = p.colocar !== false, tcMin = num(p.tcMin, 0), fixas = arr(p.bocasFixas).slice().sort(function (a, b) { return a.s - b.s; }), usadas = {};
    var bocaPad = p.boca || { tipo: "guia", L: 1.0, h: 0.15 };
    var sagQ = {};   /* vazao que chega a cada ponto baixo, por posicao */
    var viol = [], nId = 0, passagemTot = 0;
    function iEm(tc) { return dren.intensidade(p.idf, Number(p.Tr), Math.max(tc, tcMin, 0.01)); }
    function Qdesvio(frozen, C, i, A) { return frozen + C * i * (A / 1e4) / 360; }
    function gDe(sl) { return { n: calha.n, Sx: calha.Sx, SL: sl, W: num(calha.W, 0), a: num(calha.a, 0) }; }
    function criar(s, boca, local, qApp, g, motivo, ref) {
      var c = captura(boca, g, qApp, local), pos = posAt(pts, s);
      var b = { id: calha.id + "-BL" + (++nId), calha: calha.id, lado: calha.lado, s: s, x: pos.x, z: pos.z, y: pos.y, tipo: boca.tipo || "guia", L: num(boca.L, null), Wg: num(boca.Wg, null), h: num(boca.h, null), local: local, Qapp: qApp, E: c.E, fator: c.fator, Ead: c.Ead, Qi: c.Qi, Qb: c.Qb,
        T: c.T, V: c.V, y2: c.y, SL: g.SL, motivo: motivo, detalhe: c.detalhe, fixa: !!ref, pend: c.pend, g: { n: g.n, Sx: g.Sx, SL: g.SL, W: g.W, a: g.a } };   /* g: a sarjeta onde a boca fica, para a captacao em declive no acoplamento dinamico */
      c.pend.forEach(function (q) { if (pend.indexOf(q) < 0) pend.push(q); });
      bocas.push(b); return b;
    }
    secs.forEach(function (sec, si) {
      var dir = sec.dir, ini = dir > 0 ? sec.s0 : sec.s1, fim = dir > 0 ? sec.s1 : sec.s0;
      var Qb = 0, A = 0, tc = num(calha.tEntrada, 10), ult = -1e9, sa = ini, Qult = 0, guarda = 0;
      var proxSeg = function (s) { var r = sec.segs[0], q; for (q = 0; q < sec.segs.length; q++) if (s >= sec.segs[q].s0 - 1e-9 && s <= sec.segs[q].s1 + 1e-9) { r = sec.segs[q]; break; } return r; };
      while (Math.abs(fim - sa) > 1e-9 && guarda++ < 200000) {
        var pl = Math.min(passo, Math.abs(fim - sa)), sb = sa + dir * pl;
        var fx = fixas.filter(function (f) { return !usadas[f.s] && ((dir > 0 && f.s > sa + 1e-9 && f.s <= sb + 1e-9) || (dir < 0 && f.s < sa - 1e-9 && f.s >= sb - 1e-9)); })[0];
        if (fx) { sb = fx.s; pl = Math.abs(sb - sa); }
        var sm = (sa + sb) / 2, sg = proxSeg(sm), g = gDe(sg.SL), TL = limiteT(g, Tadm, calha.h), C = num(calha.C, 0.9);
        var dA = num(calha.largContrib, 0) * pl, i = iEm(tc), Qcap = vazao(g, TL), Q0 = Qdesvio(Qb, C, i, A), Qfim = Qdesvio(Qb, C, i, A + dA);
        function avancaTc(Qr) { tc += pl / Math.max(0.05, estado(g, espalhamento(g, Math.max(Qr, 1e-9))).V) / 60; }
        if (fx) {
          usadas[fx.s] = 1; var b0 = criar(fx.s, Object.assign({}, bocaPad, fx), "intermediario", Qfim, g, "boca existente (verificacao)", true);
          avancaTc(Qfim); Qb = b0.Qb; A = 0; ult = fx.s; sa = sb; Qult = Qb; continue;
        }
        if (Qfim > Qcap * (1 + 1e-9) && colocar && Math.abs(sa - ult) >= espMin - 1e-9) {
          /* a boca fica onde Q = Qcap (Q cresce linear com a area dentro do passo) */
          var fr = Qfim > Q0 ? Math.max(0, Math.min(1, (Qcap - Q0) / (Qfim - Q0))) : 0, sx = sa + dir * pl * fr;
          var bl = criar(sx, bocaPad, "intermediario", Qcap, g, "alagamento chegou ao limite de " + Tadm.toFixed(2) + " m", null);
          if (bl.Qb >= Qcap * (1 - 1e-6)) avisos.push("Boca " + bl.id + ": a eficiencia e tao baixa que o desvio ja enche a sarjeta; aumentar a abertura/comprimento ou a depressao (a boca atual nao fecha sozinha).");
          Qb = bl.Qb; A = num(calha.largContrib, 0) * Math.abs(sb - sx); ult = sx;
          Qult = Qdesvio(Qb, C, i, A); avancaTc(Qult); perfil.push({ s: sb, Q: Qult, T: espalhamento(g, Qult), V: 0 }); sa = sb; continue;
        }
        A += dA; var Qc = Qdesvio(Qb, C, i, A), Tc = espalhamento(g, Qc), est = estado(g, Tc);
        avancaTc(Qc); Qult = Qc;
        if (Tc > TL + 1e-9) { var uv = viol[viol.length - 1]; if (uv && Math.abs(uv.s1 - sa) < 1e-6) { uv.s1 = sb; uv.Tmax = Math.max(uv.Tmax, Tc); } else viol.push({ s0: Math.min(sa, sb), s1: Math.max(sa, sb), Tmax: Tc, limite: TL }); }
        perfil.push({ s: sb, Q: Qc, T: Tc, V: est.V }); sa = sb;
      }
      /* fim da secao: ponto baixo (a vizinha escoa para o mesmo ponto) ou fim do corredor */
      var viz = secs[si + dir], gF = gDe(proxSeg(fim).SL);
      if (viz && viz.dir === -dir) { var kq = fim.toFixed(3); sagQ[kq] = sagQ[kq] || { s: fim, Q: 0, g: gF }; sagQ[kq].Q += Qult; }
      else if (!viz) {
        if (Qult > 1e-6 && p.bocaNoFim !== false && colocar && Math.abs(fim - ult) >= espMin - 1e-9) { var bf = criar(fim, bocaPad, "fim", Qult, gF, "fim da sarjeta: ha vazao de passagem", null); Qult = bf.Qb; }
        passagemTot += Qult;
      }
    });
    /* pontos baixos */
    Object.keys(sagQ).forEach(function (kk) {
      var sq = sagQ[kk], boca = Object.assign({}, bocaPad); var fixa = fixas.filter(function (f) { return Math.abs(f.s - sq.s) < 1e-6; })[0]; if (fixa) boca = Object.assign(boca, fixa);
      var y = profundidadeSag(boca, sq.Q), T = espalhamentoSag(sq.g, y), pos = posAt(pts, sq.s), TL = limiteT(sq.g, Tadm, calha.h);
      var fatorSag = num(boca.reducao, null); if (fatorSag == null) { var tt = TB(); fatorSag = tt ? tt.reducaoBL("baixo", boca.tipo === "combinada" ? "combinada" : (boca.tipo || "guia")) : 1; if (fatorSag == null) fatorSag = 1; }
      var qNec = sq.Q / fatorSag;   /* a capacidade teorica precisa ser Q / fator para sobrar a margem da Tabela 46 */
      var ySag = profundidadeSag(boca, qNec), Tsag = espalhamentoSag(sq.g, ySag), Ln = comprimentoSag(boca, sq.g, qNec, TL);
      var b = { id: calha.id + "-BL" + (++nId), calha: calha.id, lado: calha.lado, s: sq.s, x: pos.x, z: pos.z, y: pos.y, tipo: boca.tipo || "guia", L: num(boca.L, null), Wg: num(boca.Wg, null), h: num(boca.h, null), local: "baixo", Qapp: sq.Q, E: 1, fator: fatorSag, Ead: 1, Qi: sq.Q, Qb: 0,
        T: Tsag, V: 0, y2: ySag, SL: sq.g.SL, motivo: "ponto baixo da sarjeta (boca obrigatoria)", detalhe: { y: ySag, yTeorica: y, T: Tsag, Lnecessario: Ln, yLimite: profundidade(sq.g, TL) }, fixa: !!fixa, pend: [] };
      if (Tsag > TL + 1e-9) { b.excede = true; avisos.push("Ponto baixo em s = " + sq.s.toFixed(1) + " m (" + calha.id + "): alagamento " + Tsag.toFixed(2) + " m acima do limite de " + TL.toFixed(2) + " m" + (Ln ? "; comprimento necessario " + Ln.toFixed(2) + " m" : "; nenhuma abertura de ate 40 m fecha: dobrar a boca ou usar bocas flanqueadoras (HEC-22 7.4.3)") + "."); }
      bocas.push(b);
    });
    bocas.sort(function (a, b2) { return a.s - b2.s; });
    var res = { ok: true, calha: calha.id, bocas: bocas, perfil: perfil, violacoes: viol, passagem: passagemTot, avisos: avisos, pendencias: pend, limiteT: Tadm,
      resumo: { n: bocas.length, nBaixo: bocas.filter(function (x) { return x.local === "baixo"; }).length, QcaptadoTotal: bocas.reduce(function (s, x) { return s + x.Qi; }, 0) } };
    return res;
  }

  var Sar = { VERSAO: 1, KU: KU, vazao: vazao, espalhamento: espalhamento, profundidade: profundidade, areaMolhada: areaMolhada, estado: estado, eoComposta: eoComposta, limiteT: limiteT, qUniforme: qUniforme, Sw: Sw,
    captura: captura, capacidadeSag: capacidadeSag, profundidadeSag: profundidadeSag, espalhamentoSag: espalhamentoSag, comprimentoSag: comprimentoSag, varrer: varrer, posAt: posAt, secoes: secoes };
  global.InfDrenSarjeta = Sar;
  if (typeof module !== "undefined" && module.exports) module.exports = Sar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
