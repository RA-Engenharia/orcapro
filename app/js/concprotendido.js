/* =====================================================================
 * concprotendido.js — VIGA e FAIXA DE LAJE protendidas, biapoiadas. Motor PURO (ES5). Cálculo de apoio — o engenheiro
 * responsável confere e assina (ART).
 *
 *   ConcProtendido.calcular({ tipo "viga"|"laje", forma "ret"|"T"|"I", bw, h, bf, hf, bi, hi (cm), L (m),
 *       g2, q (kN/m; na laje kN/m²), uso "res"|"com"|"dep", fck, fckj, aE, caa 1..4, prefab, sistema "pre"|"pos"|
 *       "engraxada", cord "9.5"|"12.7"|"15.2", n (vazio = o menor que passa), ycg, cob, bainha, ncabos, ancoras 1|2,
 *       escorr (mm), pista (m), horas, t0 (dias), umid (%), As, AsSup (cm²), phiT (mm), sigmaPi (MPa) })
 *
 * FONTE (⚠ não trocar número sem ela na mão): P. S. Bastos, "Fundamentos do Concreto Protendido", UNESP Bauru
 * (wwwp.feb.unesp.br/pbastos), que reproduz a NBR 6118 — o texto da norma não foi lido:
 *  - nível de protensão por CAA (Tabela 13.4); compressão em serviço 0,45/0,6 fck e tração 0,7 fctm (17.2.4.4);
 *  - estiramento 0,77 / 0,74 / 0,80 fptk (9.6.1.2); ato: γp 1,1, compressão ≤ 0,7 fckj, tração ≤ 1,2 fctm com
 *    armadura a 250 MPa (17.2.4.3.2);
 *  - atrito, encunhamento, encurtamento elástico, relaxação (Tabela 8.3), fluência e retração (Tabela 8.1), perdas
 *    progressivas (eq. 5.80 aderente; eq. 5.93, do EC2, na sem aderência);
 *  - MRd por compatibilidade (6.8) e cortante modelo I com Vc = Vc0·(1 + M0/MSd) (7.3).
 *  - espaços livres (Tabelas 18.1 e 18.2) e raio mínimo do cabo (18.6.1.2).
 * Fora (o app diz): vigas contínuas, lajes lisas, fretagem, comprimento de transferência e seção fissurada em serviço.
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var PI = Math.PI;

  /* cordoalhas de 7 fios CP-190 RB, sem engraxar: área MÍNIMA (a favor da segurança), massa e diâmetro (catálogo na fonte, Tabela 2.5) */
  var CORD = { "9.5": { A: 0.55, kgm: 0.441, d: 0.95 }, "12.7": { A: 0.99, kgm: 0.792, d: 1.27 }, "15.2": { A: 1.40, kgm: 1.126, d: 1.52 } };
  var FPTK = 1900, FPYK = 1710, EP = 200000, FYD = 500 / 1.15, ES = 210000;
  var PSI = { res: [0.4, 0.3], com: [0.6, 0.4], dep: [0.7, 0.6] };
  var LIM_PI = { pre: 0.77, pos: 0.74, engraxada: 0.80 };
  var COB = { viga: [3.0, 3.5, 4.5, 5.5], laje: [2.5, 3.0, 4.0, 5.0] };
  var FCK_MIN = [25, 30, 35, 40];
  var MU = { pre: 0, pos: 0.20, engraxada: 0.05 };

  /* espaço livre entre bainhas (Tabela 18.1) ou cordoalhas (Tabela 18.2), com brita de 19 mm: h = na camada, v = entre camadas (cm).
     ⚠ apertar aqui baixa o centro da armadura e aumenta a resistência de uma peça que não se consegue concretar */
  function espacos(sis, d) { return sis === "pos" ? { h: Math.max(4, d), v: Math.max(5, d) } : { h: Math.max(2, 2 * d, 2.28), v: Math.max(2, 2 * d, 2.28) }; }

  /* ------------------------------------------------ seção: faixas retangulares centradas, medidas de cima (cm) */
  function faixas(e) {
    var bw = num(e.bw, 0), h = num(e.h, 0), bf = num(e.bf, 0), hf = num(e.hf, 0), bi = num(e.bi, 0), hi = num(e.hi, 0);
    if (e.tipo === "laje") return [{ b: 100, y0: 0, y1: h }];
    if (e.forma === "T") return [{ b: bf, y0: 0, y1: hf }, { b: bw, y0: hf, y1: h }];
    if (e.forma === "I") return [{ b: bf, y0: 0, y1: hf }, { b: bw, y0: hf, y1: h - hi }, { b: bi, y0: h - hi, y1: h }];
    return [{ b: bw, y0: 0, y1: h }];
  }
  function area(f, y) {
    var A = 0, S = 0;
    f.forEach(function (r) { var a = Math.min(r.y1, y) - r.y0; if (a > 0) { A += r.b * a; S += r.b * a * (r.y0 + a / 2); } });
    return { A: A, S: S };
  }
  function propriedades(f, laje) {
    var h = f[f.length - 1].y1, t = area(f, h), yt = t.S / t.A, I = 0, u = f[0].b + f[f.length - 1].b + 2 * h;
    f.forEach(function (r, i) { var a = r.y1 - r.y0; I += r.b * a * a * a / 12 + r.b * a * Math.pow(r.y0 + a / 2 - yt, 2); if (i) u += Math.abs(r.b - f[i - 1].b); });
    /* na faixa de laje só as duas faces respiram: os lados são a própria laje */
    if (laje) u = 200;
    return { A: t.A, I: I, yt: yt, yb: h - yt, h: h, u: u, Wt: I / yt, Wb: I / (h - yt) };
  }

  function concreto(fck, aE) {
    var fctm = 0.3 * Math.pow(fck, 2 / 3), Eci = aE * 5600 * Math.sqrt(fck), ai = Math.min(1, 0.8 + 0.2 * fck / 80);
    return { fck: fck, fctm: fctm, Eci: Eci, Ecs: ai * Eci };
  }

  /* NBR 6118 Tabela 8.1 (valores finais; umidade 40/55/75/90 % × espessura fictícia 20/60 cm × t0 5/30/60 dias) */
  var T81 = {
    phi: { "5": [4.6, 3.8, 3.9, 3.3, 2.8, 2.4, 2.0, 1.9], "30": [3.4, 3.0, 2.9, 2.6, 2.2, 2.0, 1.6, 1.5], "60": [2.9, 2.7, 2.5, 2.3, 1.9, 1.8, 1.4, 1.4] },
    eps: { "5": [0.53, 0.47, 0.48, 0.43, 0.36, 0.32, 0.18, 0.15], "30": [0.44, 0.45, 0.41, 0.41, 0.33, 0.31, 0.17, 0.15], "60": [0.39, 0.43, 0.36, 0.40, 0.30, 0.31, 0.17, 0.15] }
  };
  function entre(xs, x) { var i; if (x <= xs[0]) return [0, 0, 0]; for (i = 1; i < xs.length; i++) if (x <= xs[i]) return [i - 1, i, (x - xs[i - 1]) / (xs[i] - xs[i - 1])]; return [xs.length - 1, xs.length - 1, 0]; }
  function tabela81(qual, t0, umid, esp) {
    var T = [5, 30, 60], it = entre(T, t0), iu = entre([40, 55, 75, 90], umid), ie = entre([20, 60], esp);
    function v(i) { var l = T81[qual][String(T[i])]; function u(j) { return l[2 * j + ie[0]] * (1 - ie[2]) + l[2 * j + ie[1]] * ie[2]; } return u(iu[0]) * (1 - iu[2]) + u(iu[1]) * iu[2]; }
    return v(it[0]) * (1 - it[2]) + v(it[1]) * it[2];
  }
  /* NBR 6118 Tabela 8.3, cordoalha RB (% em 1000 h), interpolação linear */
  function psi1000(r) { var x = [0.5, 0.6, 0.7, 0.8], y = [0, 1.3, 2.5, 3.5], i = entre(x, r); return (y[i[0]] * (1 - i[2]) + y[i[1]] * i[2]) / 100; }

  /* ------------------------------------------------ perdas (tensões em MPa, forças em kN) */
  function perdaAtrito(P, mu, alfa, k, x) { return P * (1 - Math.exp(-(mu * alfa + k * x))); }
  /* encurtamento na pré-tração (eq. 5.59): Pa kN, A cm², I cm⁴, ep cm, Mg kN·m → MPa */
  function encurtamento(q) {
    var sc = q.Pa / q.A + q.Pa * q.ep * q.ep / q.I - q.Mg * 100 * q.ep / q.I;
    return q.Ep / q.Eci * Math.max(0, sc) * 10;
  }
  /* encunhamento na pós-tração: tensão perdida a x (m) da ancoragem; comp = comprimento que o escorregamento pode alcançar (m) */
  function encunhamento(q) {
    var lam = Math.max(q.lambda, 1e-7), X = Math.sqrt(q.delta / 1000 * q.Ep / (q.sigmaPi * lam)), comp = q.comp;
    if (X <= comp) return { X: X, em: function (x) { return x < X ? 2 * q.sigmaPi * lam * (X - x) : 0; } };
    return { X: X, em: function (x) { return Math.max(0, q.delta / 1000 * q.Ep / comp + q.sigmaPi * lam * (comp - 2 * x)); } };
  }

  /* diagrama simplificado do aço de protensão (6.8): reta até fpyd = 0,9·fptd, depois até fptd em 35 ‰ */
  function sigmaAtivo(eps, Ep) {
    var fptd = FPTK / 1.15, fpyd = 0.9 * fptd, ey = fpyd / Ep;
    if (eps <= 0) return 0;
    if (eps <= ey) return Ep * eps;
    return Math.min(fptd, fpyd + (fptd - fpyd) * (eps - ey) / (0.035 - ey));
  }
  /* MRd (kN·cm) de uma seção em faixas. q: { faixas, A, I, ep, dp, Ap, Pd (kN), Ep, Ecs (MPa), fck, gc, As, d, AsC, dC, aderente } */
  function mrd(q) {
    var f = q.faixas, h = f[f.length - 1].y1, fcd = q.fck / q.gc / 10, ec = q.fck > 40 ? Math.pow(40 / q.fck, 1 / 3) : 1, scd = 0.85 * ec * fcd;
    var fyd = FYD / 10, As = q.As || 0, AsC = q.AsC || 0, d = q.d || q.dp, dC = q.dC || 4, Ap = q.Ap;
    var ePre = q.Pd / (q.Ep / 10 * Ap) + (q.aderente ? (q.Pd / q.A + q.Pd * q.ep * q.ep / q.I) / (q.Ecs / 10) : 0);
    function passivo(e) { var s = e * ES / 10; return s > fyd ? fyd : (s < -fyd ? -fyd : s); }
    function estado(x) {
      var dmax = Math.max(q.dp, As > 0 ? d : 0), eps = 0.0035, dom = 3;
      if (eps * (dmax - x) / x > 0.010) { eps = 0.010 * x / (dmax - x); dom = 2; }
      var c = area(f, Math.min(h, 0.8 * x)), Rc = scd * c.A;
      var dp = eps * (q.dp - x) / x, sp = (q.aderente ? sigmaAtivo(ePre + dp, q.Ep) : Math.min(sigmaAtivo(ePre, q.Ep), 0.9 * FPTK / 1.15)) / 10;
      var ss = passivo(eps * (d - x) / x), sc = passivo(eps * (x - dC) / x);
      return { N: Rc + AsC * sc - Ap * sp - As * ss, c: c, Rc: Rc, sp: sp, ss: ss, sc: sc, eps: eps, dEp: dp, dom: dom };
    }
    var a = 1e-4, b = (Math.max(q.dp, d)) - 1e-4, i, s;
    for (i = 0; i < 80; i++) { var m = (a + b) / 2; if (estado(m).N > 0) b = m; else a = m; }
    var x = (a + b) / 2; s = estado(x);
    var M = Ap * s.sp * q.dp + As * s.ss * d - s.sc * AsC * dC - scd * s.c.S;
    var T = Ap * s.sp + As * Math.max(0, s.ss), dt = T > 0 ? (Ap * s.sp * q.dp + As * Math.max(0, s.ss) * d) / T : q.dp;
    return { MRd: M, x: x, d: dt, xd: x / dt, sigmaP: s.sp * 10, preAlongamento: ePre, dominio: s.dom, fechou: Math.abs(s.N) < 0.01 * (Math.abs(T) + 1) };
  }

  /* cortante, modelo I (7.3): kN, cm; Pd já com γp 0,9 */
  function cortante(q) {
    var fcd = q.fck / q.gc / 10, fctm = 0.3 * Math.pow(q.fck, 2 / 3), fctd = 0.7 * fctm / q.gc / 10;
    var VRd2 = 0.27 * (1 - q.fck / 250) * fcd * q.bw * q.d, Vc0 = 0.6 * fctd * q.bw * q.d;
    var M0 = q.Pd * (q.W / q.A + q.ep), Vc = Math.min(2 * Vc0, Vc0 * (1 + Math.max(0, M0) / q.MSd));
    var Vsw = Math.max(0, q.VSd - Vc), Asw = Vsw / (0.9 * q.d * 43.5) * 100, AswMin = 20 * (fctm / 10) / 50 * q.bw;
    return { VRd2: VRd2, Vc0: Vc0, M0: M0, Vc: Vc, Vsw: Vsw, Asw: Asw, AswMin: AswMin };
  }

  /* ------------------------------------------------ o cálculo para um número de cordoalhas */
  function lerEntrada(e) {
    var t = e.tipo === "laje" ? "laje" : "viga", sis = e.sistema === "pos" || e.sistema === "engraxada" ? e.sistema : "pre";
    var o = {
      tipo: t, forma: t === "laje" ? "ret" : (e.forma === "T" || e.forma === "I" ? e.forma : "ret"), bw: num(e.bw, 0), h: num(e.h, 0), bf: num(e.bf, 0), hf: num(e.hf, 0), bi: num(e.bi, 0), hi: num(e.hi, 0),
      L: num(e.L, 0), g2: num(e.g2, 0), q: num(e.q, 0), uso: PSI[e.uso] ? e.uso : "res", fck: num(e.fck, 40), aE: num(e.aE, 1), caa: Math.max(1, Math.min(4, Math.round(num(e.caa, 2)))), prefab: e.prefab === true || e.prefab === "sim",
      sistema: sis, cord: CORD[String(e.cord)] ? String(e.cord) : "12.7", n: Math.round(num(e.n, 0)), ycg: num(e.ycg, 0), cob: num(e.cob, 0), bainha: num(e.bainha, 7), ncabos: Math.round(num(e.ncabos, 0)), ancoras: num(e.ancoras, 1) === 2 ? 2 : 1,
      escorr: num(e.escorr, 6), pista: num(e.pista, 0), horas: num(e.horas, 24), t0: num(e.t0, 0), umid: num(e.umid, 75), As: Math.max(0, num(e.As, 0)), AsAuto: e.As == null || e.As === "", AsSupAuto: e.AsSup == null || e.AsSup === "", AsSup: Math.max(0, num(e.AsSup, 0)), phiT: num(e.phiT, t === "laje" ? 0 : 6.3), sigmaPi: num(e.sigmaPi, 0), fckj: num(e.fckj, 0)
    };
    return o;
  }
  function problema(o) {
    var laje = o.tipo === "laje";
    if (!(o.h > 0)) return laje ? "Informe a espessura da laje." : "Informe a altura da viga.";
    if (!laje && !(o.bw > 0)) return "Informe a largura (alma) da viga.";
    if (o.forma !== "ret" && !(o.bf > o.bw && o.hf > 0 && o.hf < o.h)) return "Informe a mesa de cima: largura maior que a alma e espessura menor que a altura.";
    if (o.forma === "I" && !(o.bi > o.bw && o.hi > 0 && o.hf + o.hi < o.h)) return "Informe a mesa de baixo: largura maior que a alma, e as duas mesas menores que a altura.";
    if (!(o.L >= 2 && o.L <= 60)) return "Informe o vão entre 2 e 60 m.";
    if (!(o.g2 >= 0 && o.q >= 0 && o.g2 + o.q > 0)) return "Informe as cargas além do peso próprio.";
    if (!(o.fck >= 25 && o.fck <= 50)) return "fck fora do intervalo do motor (C25 a C50).";
    if (o.fckj && !(o.fckj >= 15 && o.fckj <= o.fck)) return "A resistência no dia da protensão (fckj) precisa ficar entre 15 MPa e o fck.";
    if (!(o.aE >= 0.7 && o.aE <= 1.2)) return "O coeficiente da brita (αE) precisa ficar entre 0,7 e 1,2.";
    if (o.escorr < 0 || o.pista < 0 || o.horas < 0 || o.t0 < 0 || o.cob < 0 || o.sigmaPi < 0) return "Escorregamento, pista, horas, idade, cobrimento e tensão não podem ser negativos.";
    if (!(o.umid > 0 && o.umid <= 100)) return "Informe a umidade do ambiente entre 1 e 100 %.";
    if (o.sistema === "pos" && !(o.bainha >= 2 && o.bainha <= 20)) return "Informe o diâmetro da bainha entre 2 e 20 cm.";
    if (laje && o.sistema === "pos") return "Faixa de laje: use pré-tração ou cordoalha engraxada.";
    return "";
  }

  function caso(o, n, sobe, reserva) {
    var laje = o.tipo === "laje", f = faixas(o), P = propriedades(f, laje), cd = CORD[o.cord], Ap = n * cd.A, L = o.L, gc = o.prefab ? 1.3 : 1.4;
    var cob = o.cob || COB[o.tipo][o.caa - 1], fckj = o.fckj || Math.round(0.75 * o.fck), ci = concreto(o.fck, o.aE), cj = concreto(fckj, o.aE);
    var psi = PSI[o.uso], nivel = o.sistema === "pre" ? (o.caa === 1 ? 1 : (o.caa === 2 ? 2 : 3)) : (o.caa <= 2 ? 1 : 2);
    var g1 = P.A / 1e4 * 25, g2 = o.g2, q = o.q, M = function (w) { return w * L * L / 8 * 100; };   /* kN·cm */
    /* posição da armadura */
    var wInf = (o.forma === "I" ? o.bi : (laje ? 100 : o.bw)) - 2 * (cob + o.phiT / 10), dc = o.sistema === "pos" ? o.bainha : cd.d, gap = espacos(o.sistema, dc);
    var nCabos = o.sistema === "pos" ? Math.max(1, o.ncabos || 2) : n, itens = o.sistema === "pos" ? nCabos : n, porCamada = Math.max(0, Math.floor((wInf + gap.h) / (dc + gap.h))), camadas = porCamada ? Math.ceil(itens / porCamada) : 99;
    var media = 0, i; for (i = 0; i < itens; i++) media += Math.floor(i / Math.max(1, porCamada)) * (dc + gap.v); media /= itens;
    /* ⚠ o cabo assenta ACIMA da camada de barras comuns (reserva de 1 cm, ou a bitola escolhida): sem isso a barra do canto caía dentro da bainha */
    var folga = reserva || 1, ycg = o.ycg || (cob + o.phiT / 10 + folga + dc / 2 + media + (sobe || 0)), ep = P.yb - ycg, dp = P.h - ycg;
    if (!(ep > 0)) return { erro: "A armadura fica acima do centro de gravidade: aumente a altura ou informe a posição dela." };

    /* traçado: reto na pré-tração; parábola com as ancoragens no centro de gravidade na pós-tração */
    var reto = o.sistema === "pre", eA = reto ? ep : 0, fl = (ep - eA) / 100;
    function exc(x) { return reto ? ep : ep * 4 * x * (L - x) / (L * L); }
    function ang(x) { return reto ? 0 : 8 * fl * x / (L * L); }
    var mu = MU[o.sistema], k = 0.01 * mu;

    var lim = LIM_PI[o.sistema] * FPTK, spi = o.sigmaPi || lim, Pi = Ap * spi / 10;
    var t0 = o.t0 || (reto ? 5 : 7);
    /* perdas imediatas ao longo do vão */
    var xs = [], NX = 20; for (i = 0; i <= NX; i++) xs.push(L * i / NX);
    var pista = o.pista || 50, aloc = o.ancoras === 2 ? L / 2 : L;
    var lambda = reto ? 0 : mu * 8 * fl / (L * L) + k;
    var enc0 = reto ? null : encunhamento({ delta: o.escorr, Ep: EP, sigmaPi: spi, lambda: lambda, comp: aloc });
    var ancPre = reto ? o.escorr / 1000 * EP / pista : 0, relPre = reto ? psi1000(spi / FPTK) * Math.pow(o.horas / 1000, 0.15) * spi : 0;
    function atritoEm(x) { var xa = o.ancoras === 2 ? Math.min(x, L - x) : x; return reto ? 0 : perdaAtrito(spi, mu, ang(xa), k, xa); }
    function encunha(x) { return reto ? 0 : enc0.em(o.ancoras === 2 ? Math.min(x, L - x) : x); }
    /* encurtamento elástico: calculado com a força que chega na seção, no meio do vão e na extremidade */
    function encurta(x) {
      var s = spi - ancPre - relPre - atritoEm(x) - encunha(x), fator = o.sistema === "pre" ? 1 : (nCabos - 1) / (2 * nCabos);
      var Mg = g1 * x * (L - x) / 2;
      return fator * encurtamento({ Pa: Ap * s / 10, A: P.A, I: P.I, ep: exc(x), Mg: Mg, Ep: EP, Eci: cj.Eci });
    }
    var s0 = xs.map(function (x) { return spi - ancPre - relPre - atritoEm(x) - encunha(x) - encurta(x); });
    var meio = NX / 2, sm = s0[meio];
    if (!(sm > 0)) return { erro: "As perdas imediatas consomem toda a protensão: revise o escorregamento e o comprimento da pista." };

    /* perdas progressivas */
    var esp = 2 * P.A / P.u, phi = tabela81("phi", t0, o.umid, esp), ecs = tabela81("eps", t0, o.umid, esp) / 1000;
    var alfap = EP / ci.Eci, rho = Ap / P.A, eta = 1 + ep * ep * P.A / P.I;
    /* ⚠ só o peso próprio alivia o concreto na data da protensão (σc,pog, 9.6.3.4.2): a permanente que vem depois não pode descontar a fluência */
    function sigmaC(x, s) { var F = Ap * s / 10, e = exc(x), Mg = g1 * x * (L - x) / 2 * 100; return (F / P.A + F * e * e / P.I - Mg * e / P.I) * 10; }   /* MPa, + compressão */
    var aderente = o.sistema !== "engraxada", sc, dprog, psi8 = 2.5 * psi1000(sm / FPTK);
    if (aderente) {
      sc = sigmaC(L / 2, sm);
      var chi = -Math.log(1 - psi8);
      dprog = (ecs * EP + alfap * Math.max(0, sc) * phi + sm * chi) / ((1 + chi) + (1 + 0.5 * phi) * alfap * eta * rho);
    } else {
      sc = 0; for (i = 0; i <= NX; i++) sc += sigmaC(xs[i], s0[i]) * (i === 0 || i === NX ? 0.5 : 1); sc /= NX;
      var etaM = 0; for (i = 0; i <= NX; i++) etaM += (1 + exc(xs[i]) * exc(xs[i]) * P.A / P.I) * (i === 0 || i === NX ? 0.5 : 1); etaM /= NX;
      dprog = (ecs * EP + alfap * Math.max(0, sc) * phi + 0.8 * psi8 * sm) / (1 + alfap * rho * etaM * (1 + 0.8 * phi));
    }
    var sinf = sm - dprog, Pinf = Ap * sinf / 10, P0m = Ap * sm / 10;
    var perdas = [];
    function pd(nome, v) { if (v > 1e-9) perdas.push({ nome: nome, MPa: v, pct: v / spi * 100 }); }
    pd("Escorregamento na ancoragem", reto ? ancPre : encunha(L / 2)); pd("Relaxação até a transferência", relPre); pd("Atrito", atritoEm(L / 2)); pd("Encurtamento elástico", encurta(L / 2)); pd("Fluência, retração e relaxação", dprog);

    var res = NC().novo("protendido"), lidas = [];
    var verOriginal = res.ver; res.ver = function () { var v = verOriginal.apply(res, arguments); lidas.push(v); return v; };
    res.verificacoesAtuais = function () { return lidas; };
    res.norma("ABNT NBR 6118 (9, 13.4 e 17)");
    res.premissa("Sistema", o.sistema === "pre" ? "pré-tração em pista, cabos retos" : (o.sistema === "pos" ? "pós-tração com aderência, cabo parabólico" : "cordoalha engraxada (sem aderência), cabo parabólico"), "projetista");
    res.premissa("Concreto", "C" + o.fck + " (na protensão, fckj = " + fmt(fckj, 0) + " MPa" + (o.fckj ? "" : ", adotado 0,75·fck") + "), αE " + fmt(o.aE, 1) + ", γc " + fmt(gc, 1), "NBR 6118");
    res.premissa("Cordoalha", "CP-190 RB " + fmt(Number(o.cord), 1) + " mm, área " + fmt(cd.A, 2) + " cm², Ep 200 GPa", "catálogo (área mínima)");
    res.premissa("Ações", "peso próprio " + fmt(g1, 2) + " kN/m; ψ1 " + fmt(psi[0], 1) + " / ψ2 " + fmt(psi[1], 1) + "; γg = γq = 1,4", "NBR 6118 Tabela 11.2");
    res.premissa("Nível de protensão", "nível " + nivel + " (CAA " + ["I", "II", "III", "IV"][o.caa - 1] + ")", "NBR 6118 Tabela 13.4");
    res.premissa("Ambiente", "umidade " + fmt(o.umid, 0) + " %, protensão aos " + fmt(t0, 0) + " dias: φ = " + fmt(phi, 2) + ", retração " + fmt(ecs * 1000, 2) + " ‰", "NBR 6118 Tabela 8.1");
    if (reto) { res.premissa("Pista", fmt(pista, 0) + " m, escorregamento " + fmt(o.escorr, 0) + " mm", o.pista ? "projetista" : "adotado"); if (!o.pista) res.pendencia("Informar o comprimento da pista da fábrica (adotado 50 m)."); }
    else res.premissa("Cabos", qtos(nCabos, "cabo", "cabos") + ", até " + qtos(Math.ceil(n / nCabos), "cordoalha", "cordoalhas") + " por bainha de " + fmt(o.bainha, 1) + " cm (o fabricante da ancoragem confirma o diâmetro), estirados " + (o.ancoras === 2 ? "pelas duas pontas" : "por uma ponta") + ", μ " + fmt(mu, 2) + ", k " + fmt(k, 4) + " /m, encunhamento " + fmt(o.escorr, 0) + " mm", "fonte; o fabricante da ancoragem confirma");

    /* materiais e estiramento */
    res.ver("fck mínimo do protendido na classe de agressividade", FCK_MIN[o.caa - 1], o.fck, "MPa", { norma: "NBR 6118", item: "Tabela 7.1" });
    res.ver("Tensão no estiramento σpi", spi, lim, "MPa", { norma: "NBR 6118", item: "9.6.1.2" });
    var s0max = Math.max.apply(null, s0);
    res.ver("Tensão após as perdas imediatas σp0", s0max, 0.74 * FPTK, "MPa", { norma: "NBR 6118", item: "9.6.1.2.2" });

    /* tensões (MPa, + tração) */
    function tens(F, e, Mom, S) { S = S || P; return { t: (-F / S.A + F * e * S.yt / S.I - Mom * S.yt / S.I) * 10, b: (-F / S.A - F * e * S.yb / S.I + Mom * S.yb / S.I) * 10 }; }
    /* ⚠ no ato da pós-tração a bainha ainda não foi injetada: a seção é a bruta menos os furos */
    function comFuros(e) {
      if (o.sistema !== "pos") return P;
      var Af = nCabos * PI * dc * dc / 4, A = P.A - Af, sobeCG = Af * e / A, I = P.I - Af * e * e - A * sobeCG * sobeCG;
      return { A: A, I: I, yt: P.yt - sobeCG, yb: P.yb + sobeCG, de: sobeCG };
    }
    var Ato = 0.7 * fckj, Ttr = 1.2 * cj.fctm, AsTopo = 0, ato = [];
    [{ x: L / 2, i: meio, nome: "meio do vão" }, { x: 0, i: 0, nome: "apoio" }].forEach(function (s) {
      var F = 1.1 * Ap * s0[s.i] / 10, Sv = comFuros(exc(s.x)), v = tens(F, exc(s.x) + (Sv.de || 0), g1 * s.x * (L - s.x) / 2 * 100, Sv);
      ato.push({ onde: s.nome, topo: v.t, base: v.b });
      var comp = Math.max(-v.t, -v.b, 0), tra = Math.max(v.t, v.b, 0);
      res.ver("Ato da protensão, " + s.nome + ": compressão", comp, Ato, "MPa", { norma: "NBR 6118", item: "17.2.4.3.2" });
      res.ver("Ato da protensão, " + s.nome + ": tração", tra, Ttr, "MPa", { norma: "NBR 6118", item: "17.2.4.3.2" });
      if (tra > 1e-6) {
        /* força = resultante da zona tracionada no estádio I, a 250 MPa (barra nervurada) */
        var topo = v.t > v.b, xt = P.h * tra / (tra - Math.min(v.t, v.b)), N = 0, j, NJ = 60;
        for (j = 0; j < NJ; j++) { var yy = (j + 0.5) * xt / NJ, ym = topo ? yy : P.h - yy, larg = 0; f.forEach(function (r) { if (ym >= r.y0 && ym < r.y1) larg = r.b; }); N += tra * (1 - yy / xt) / 10 * larg * xt / NJ; }
        var as = N / 25; if (topo && as > AsTopo) AsTopo = as;
        if (!topo) res.pendencia("Tração na base no ato (" + s.nome + "): dispor " + fmt(as, 2) + " cm² na face inferior.");
      }
    });
    if (AsTopo > 0) res.ver("Armadura de cima para a tração no ato", AsTopo, o.AsSup > 0 ? o.AsSup : AsTopo, "cm²", { norma: "NBR 6118", item: "17.2.4.3.2-c", obs: o.AsSup > 0 ? "" : "adotada a necessária" });

    /* serviço, meio do vão */
    var Mg = M(g1 + g2), Mq = M(q), comb = { qp: Mg + psi[1] * Mq, freq: Mg + psi[0] * Mq, rara: Mg + Mq }, serv = {};
    Object.keys(comb).forEach(function (c) { serv[c] = tens(Pinf, ep, comb[c]); });
    var trac = 0.7 * ci.fctm, nomeC = { qp: "quase permanente", freq: "frequente", rara: "rara" };
    function compr(c, fator) { res.ver("Compressão em serviço, comb. " + nomeC[c], Math.max(0, -serv[c].t, -serv[c].b), fator * o.fck, "MPa", { norma: "NBR 6118", item: "17.2.4.4.1" }); }
    function tracao(nome, c, limite) { res.ver(nome + ", comb. " + nomeC[c] + " (tração)", Math.max(0, serv[c].b, serv[c].t), limite, "MPa", { norma: "NBR 6118", item: "13.4.2 e 17.2.4.4.2" }); }
    compr("qp", 0.45); compr("freq", 0.6);
    if (nivel === 3) { compr("rara", 0.6); tracao("ELS-F", "rara", trac); tracao("ELS-D", "freq", 0); }
    else if (nivel === 2) { tracao("ELS-F", "freq", trac); tracao("ELS-D", "qp", 0); }
    else {
      /* ⚠ a abertura de fissura da seção protendida (estádio II) não está no motor: nível 1 só passa sem fissurar */
      tracao("ELS-W (sem fissura)", "freq", trac);
      res.premissa("Fissuração no nível 1", "o motor exige seção sem fissura na combinação frequente (wk = 0 ≤ 0,2 mm)", "OrçaPRO, a favor da segurança");
    }

    /* ELU: flexão */
    var dS = P.h - (cob + o.phiT / 10 + 0.63), PdE = 0.9 * Pinf, MSd = 1.4 * (Mg + Mq), Mdmin = 0.8 * P.Wb * 1.3 * ci.fctm / 10;
    /* a armadura de cima do ato também comprime no ELU: baixa a linha neutra */
    var AsC = Math.max(o.AsSup, AsTopo), As = o.As;
    function flex(a) { return mrd({ faixas: f, A: P.A, I: P.I, ep: ep, dp: dp, Ap: Ap, Pd: PdE, Ep: EP, Ecs: ci.Ecs, fck: o.fck, gc: gc, As: a, d: dS, AsC: AsC, dC: cob + o.phiT / 10 + 0.63, aderente: aderente }); }
    var R = flex(As), alvo = Math.max(MSd, Mdmin);
    /* As em branco: a menor armadura passiva de baixo que fecha o momento (até 2 % da seção) */
    if (o.AsAuto && R.MRd < alvo && flex(0.02 * P.A).MRd >= alvo) {
      var a0 = 0, a1 = 0.02 * P.A, j3; for (j3 = 0; j3 < 40; j3++) { var am = (a0 + a1) / 2; if (flex(am).MRd < alvo) a0 = am; else a1 = am; }
      As = Math.ceil(a1 * 10 - 1e-6) / 10; R = flex(As);
    }
    /* ductilidade: em branco, a armadura de cima cresce (até 1 % da seção) para baixar a linha neutra */
    if (o.AsSupAuto && R.xd > 0.45) {
      var baseC = AsC, teto = baseC + 0.01 * P.A;
      AsC = teto; if (flex(As).xd <= 0.45) { var c0 = baseC, c1 = teto, j5; for (j5 = 0; j5 < 40; j5++) { var cm = (c0 + c1) / 2; AsC = cm; if (flex(As).xd > 0.45) c0 = cm; else c1 = cm; } AsC = Math.ceil(c1 * 10 - 1e-6) / 10; } else AsC = baseC;
      R = flex(As);
    }
    res.ver("Momento de cálculo (ELU)", MSd / 100, R.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17" });
    res.ver("Ductilidade x/d", R.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3" });
    res.ver("Momento mínimo 0,8·W·fctk,sup", Mdmin / 100, R.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17.3.5.2.1" });
    if (As > 0) res.premissa("Armadura passiva de baixo", fmt(As, 2) + " cm²" + (o.AsAuto ? " (a necessária para o momento de cálculo)" : " (informada)"), "ELU");
    if (!aderente) { res.premissa("Sem aderência", "não se conta acréscimo de tensão na cordoalha no ELU", "a favor da segurança"); res.pendencia("Armadura passiva mínima da protensão sem aderência: a conferir na NBR 6118."); }

    /* ELU: cortante, seção a d/2 do apoio */
    var dv = Math.max(dp, 0.8 * P.h), bwv = laje ? 100 : o.bw, xv = dv / 200;
    /* a componente do cabo usa a menor força das duas pontas (na ponta presa chega menos força que no meio) */
    var pPonta = Math.min(1, s0[0] / sm, s0[NX] / sm), Vp0 = reto ? 0 : PdE * pPonta * 4 * fl / L;
    var Vd = 1.4 * (g1 + g2 + q) * (L / 2 - xv), Vp = Vp0 * (1 - 2 * xv / L), VSd = Math.max(0, Vd - Vp), VSdFace = Math.max(0, 1.4 * (g1 + g2 + q) * L / 2 - Vp0);
    /* ⚠ bainha injetada maior que bw/8 desconta metade da soma dos diâmetros na mesma altura da alma (17.4.2.2) */
    if (o.sistema === "pos" && dc > bwv / 8) {
      bwv = o.bw - 0.5 * Math.min(nCabos, Math.max(1, porCamada)) * dc;
      if (!(bwv > 0)) return { erro: "As bainhas ocupam a alma inteira: aumente a largura ou use bainha menor." };
      res.premissa("Alma no cortante", fmt(bwv, 1) + " cm (descontada metade das bainhas lado a lado)", "NBR 6118 17.4.2.2");
    }
    var C = cortante({ bw: bwv, d: dv, fck: o.fck, gc: gc, VSd: VSd, Pd: PdE, MSd: MSd, A: P.A, W: P.Wb, ep: ep }), estr = null;
    if (Vp > 0) res.ver("Armadura no apoio para contar com a componente do cabo", VSd, Ap * 0.9 * FPTK / 1.15 / 10 + As * FYD / 10, "kN", { norma: "NBR 6118", item: "17.4.1.2.2" });
    /* ⚠ a biela se confere com a cortante da face do apoio, sem a redução de d/2 (17.4.1.2.1 vale só para a armadura) */
    res.ver("Cortante: biela comprimida VRd2 (face do apoio)", VSdFace, C.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
    if (laje) {
      var tRd = 0.25 * 0.7 * ci.fctm / gc / 10, kk = Math.max(1, 1.6 - dp / 100), rho1 = Math.min(0.02, As / (100 * dp)), scp = reto ? 0 : PdE * pPonta / P.A;
      /* ⚠ junto ao apoio a cordoalha da pré-tração ainda não transferiu a força, e a engraxada não adere: nem uma nem outra conta como armadura ancorada; a compressão só vale com ancoragem na ponta */
      var VRd1 = (tRd * kk * (1.2 + 40 * rho1) + 0.15 * scp) * 100 * dp;
      res.ver("Cortante da laje sem estribo VRd1", VSd, VRd1, "kN", { norma: "NBR 6118", item: "19.4.1", obs: reto ? "sem contar a protensão, que ainda não se transferiu junto ao apoio" : "" });
    } else {
      var Asw = Math.max(C.Asw, C.AswMin), forte = VSdFace > 0.67 * C.VRd2, smax = forte ? Math.min(0.3 * dv, 20) : Math.min(0.6 * dv, 30), lista = [6.3, 8, 10], j2;
      for (j2 = 0; j2 < lista.length; j2++) {
        var a2 = 2 * PI * lista[j2] * lista[j2] / 400, s = Math.min(smax, Math.floor(a2 / Asw * 100));
        estr = { phi: lista[j2], s: Math.floor(s), Asw: Asw, AswEf: a2 / Math.floor(s) * 100 };
        if (s >= 8) break;
      }
      res.ver("Estribos (2 ramos): espaçamento possível", 7, estr.s, "cm", { obs: estr.s < 7 ? "aumente a largura da alma" : "" });
      res.premissa("Estribos", "Ø" + fmt(estr.phi, estr.phi % 1 ? 1 : 0) + " a cada " + estr.s + " cm (Asw = " + fmt(Asw, 2) + " cm²/m)", "NBR 6118 17.4");
    }

    /* flecha, seção não fissurada */
    var EI = ci.Ecs / 10 * P.I, Lc = L * 100, dCarga = 5 * (g1 + psi[1] * q + g2) / 100 * Math.pow(Lc, 4) / (384 * EI);
    var dProt = reto ? Pinf * ep * Lc * Lc / (8 * EI) : 5 * Pinf * ep * Lc * Lc / (48 * EI), total = (dCarga - dProt) * (1 + phi);
    var P0f = P0m, dProt0 = reto ? P0f * ep * Lc * Lc / (8 * cj.Ecs / 10 * P.I) : 5 * P0f * ep * Lc * Lc / (48 * cj.Ecs / 10 * P.I), inicial = 5 * g1 / 100 * Math.pow(Lc, 4) / (384 * cj.Ecs / 10 * P.I) - dProt0;
    res.ver("Flecha final (quase permanente, com fluência)", Math.max(0, total), Lc / 250, "cm", { norma: "NBR 6118", item: "Tabela 13.3" });
    if (total < 0) res.ver("Contraflecha final", -total, Lc / 250, "cm", { soAviso: true, obs: "contraflecha grande: reduza a protensão ou a excentricidade" });

    /* cabe na seção */
    if (!reto) res.ver("Raio de curvatura do cabo (mínimo 12 m)", 12, L * L / (8 * fl), "m", { norma: "NBR 6118", item: "18.6.1.2" });
    if (o.ycg) res.ver("Cobrimento da armadura mais baixa", cob + o.phiT / 10, Math.max(0, ycg - media - dc / 2), "cm", { norma: "NBR 6118", item: "Tabela 7.2", obs: "a altura informada deixa o cabo perto demais da face" });
    if (camadas > 1) { var longe = Math.max(media, (camadas - 1) * (dc + gap.v) - media); res.ver("Camadas afastadas do centro da armadura (10 % de h)", longe, 0.1 * P.h, "cm", { norma: "NBR 6118", item: "17.2.4.1", soAviso: true, obs: longe > 0.1 * P.h ? "a conta concentra as camadas no centro: confira camada por camada" : "" }); }
    if (o.sistema === "pos") { var enche = Math.ceil(n / nCabos) * cd.A / (PI * dc * dc / 4); res.ver("Bainha cheia de cordoalha (regra prática: até 45 %)", enche * 100, 45, "%", { soAviso: true, obs: enche > 0.45 ? "use mais cabos ou bainha maior, pelo catálogo da ancoragem" : "" }); }
    res.ver("Armadura cabe na largura (camadas)", camadas, 3, "", { obs: camadas > 3 ? "aumente a largura da mesa de baixo ou use cordoalha maior" : "" });
    if (laje) res.ver("Espaçamento entre cordoalhas", 100 / n, Math.min(6 * o.h, 120), "cm", { soAviso: true, obs: "limite de 6·h e 120 cm — a conferir" });
    res.pendencia("Fretagem das ancoragens e da região de transferência não está calculada.");
    if (reto) res.pendencia("Comprimento de transferência e ancoragem das cordoalhas no apoio não verificados: nas pontas a força ainda não é a cheia.");
    else res.pendencia("Trecho reto do cabo junto às ancoragens (1 m; engraxada 0,5 m) não está no traçado: ajustar com o fabricante.");
    if (o.sistema === "engraxada" && o.caa >= 3) res.pendencia("Classe III ou IV: a cordoalha engraxada pede proteção especial na região das ancoragens.");
    res.pendencia("Este cálculo vale só para peça biapoiada. Não faz " + (laje ? "laje contínua, laje lisa, laje em duas direções nem punção." : "viga contínua, balanço nem pórtico."));
    if (o.prefab) res.pendencia("Içamento, transporte e tombamento da peça de fábrica não estão calculados.");
    res.pendencia("Flecha conferida só pelo limite visual (vão/250); com parede ou forro em cima, conferir também vão/500 depois de montados.");
    res.pendencia("Texto da NBR 6118 não lido: fórmulas pela apostila da UNESP.");

    /* as barras comuns: na laje, bitola e espaçamento por metro; na viga, o mesmo escolhedor das vigas */
    function barras(as, larg) {
      if (!(as > 0)) return null;
      var bit = [6.3, 8, 10, 12.5, 16, 20], j4;
      if (laje) { for (j4 = 0; j4 < bit.length; j4++) { var s4 = Math.floor(PI * bit[j4] * bit[j4] / 400 / as * 100); if (s4 >= 10 || j4 === bit.length - 1) { s4 = Math.min(20, Math.max(5, s4)); return { phi: bit[j4], s: s4, texto: "Ø" + fmt(bit[j4], bit[j4] % 1 ? 1 : 0) + " c/ " + s4 + " cm", As: PI * bit[j4] * bit[j4] / 400 * 100 / s4 }; } } }
      var B = dep("ConcViga", "./concviga.js").escolherBarras(as, larg, cob, o.phiT, 19, { nMin: 2, phiMin: 8 });
      if (!B.ok) { res.ver("Armadura passiva cabe na seção", as, 0, "cm²", { obs: B.motivo || "não há arranjo de barras" }); return null; }
      return { phi: B.phi, n: B.n, texto: B.n + " Ø" + fmt(B.phi, B.phi % 1 ? 1 : 0), As: B.AsEf, camadas: B.camadas.length };
    }
    var barrasInf = barras(As, o.forma === "I" ? o.bi : o.bw), barrasSup = barras(AsC, laje ? 100 : (o.forma === "ret" ? o.bw : o.bf));
    if (!o.ycg && barrasInf && barrasInf.phi / 10 > folga + 1e-9) return caso(o, n, sobe, barrasInf.phi / 10);
    if (o.ycg && barrasInf && o.ycg - dc / 2 < cob + o.phiT / 10 + barrasInf.phi / 10 - 1e-9) res.aviso("Na altura informada, o cabo disputa o lugar com as barras comuns de baixo: confira a seção ou deixe a altura em branco.");

    /* traçado do cabo: altura do CG da armadura a partir da face de baixo, a cada décimo do vão */
    var tracado = []; for (i = 0; i <= 10; i++) { var xx = L * i / 10; tracado.push({ x: xx, y: P.yb - exc(xx) }); }
    var compCabo = reto ? L : (L + 8 * fl * fl / (3 * L)) + 2 * 0.6 * o.ancoras / 2 + 0.6 * (2 - o.ancoras);
    var kgCord = n * compCabo * cd.kgm, volume = P.A / 1e4 * L;
    return {
      res: res, extra: {
        tipo: o.tipo, forma: o.forma, sistema: o.sistema, n: n, cord: o.cord, nCabos: reto || o.sistema === "engraxada" ? n : nCabos, Ap: Ap, ycg: ycg, ep: ep, dp: dp, cob: cob, camadas: camadas, porCamada: porCamada, bainha: o.bainha, larguraUtil: wInf,
        secao: { faixas: f, A: P.A, I: P.I, yt: P.yt, yb: P.yb, h: P.h, bw: laje ? 100 : o.bw }, L: L, tracado: tracado, forcas: { spi: spi, sigma0: sm, sigmaInf: sinf, Pi: Pi, P0: P0m, Pinf: Pinf, alongamento: (spi - (reto ? 0 : atritoEm(o.ancoras === 2 ? L / 2 : L) / 2)) / EP * (reto ? pista : L) * 1000 },
        perdas: perdas, ato: ato, servico: serv, flexao: { MSd: MSd / 100, MRd: R.MRd / 100, x: R.x, xd: R.xd, sigmaP: R.sigmaP }, cisalhamento: { VSd: VSd, VSdFace: VSdFace, bw: bwv, Vp: Vp, Vc: C.Vc, VRd2: C.VRd2, estribo: estr }, flecha: { inicial: inicial, final: total },
        AsTopo: AsTopo, As: As, AsSup: AsC, barrasInf: barrasInf, barrasSup: barrasSup, quantitativos: { concretoM3: volume, cordoalhaKg: kgCord, cordoalhaM: n * compCabo }
      }
    };
  }

  /* ⚠ com o número de cordoalhas vazio, procura o menor que não reprova; para cada número (informado ou procurado), a armadura começa o mais baixo possível e SOBE de 2,5 em 2,5 cm
     (cabo reto nas pontas traciona o topo: muitas vezes só passa com menos excentricidade). Sem nenhum que passe, mostra o mais perto, nunca o último testado */
  function calcular(e) {
    var C = NC(), o = lerEntrada(e || {}), motivo = problema(o);
    if (motivo) return C.invalido("protendido", motivo);
    var r = null, melhor = null, nota = Infinity, erro = "", max = o.tipo === "laje" ? 20 : 60, n, p;
    function avaliar(c) {
      if (c.erro) { erro = c.erro; return false; }
      var falhas = c.res.verificacoesAtuais().filter(function (v) { return v.sit === "falha"; }), pior = 0;
      falhas.forEach(function (v) { pior = Math.max(pior, v.razao == null ? 99 : v.razao); });
      var t = falhas.length * 100 + pior; if (t < nota) { nota = t; melhor = c; }
      return !falhas.length;
    }
    /* com o número informado, só a altura é procurada */
    var min = o.n > 0 ? o.n : 2;
    if (o.n > 0) max = o.n;
    for (n = min; n <= max && !r; n++) {
      for (p = 0; p <= 24 && !r; p++) {
        var c = caso(o, n, p * 2.5);
        if (c.erro) { erro = c.erro; break; }
        if (avaliar(c)) r = c;
        if (o.ycg) break;
      }
    }
    r = r || melhor;
    if (!r) return C.invalido("protendido", erro || "Não foi possível montar a seção protendida.");
    var x = r.extra; x.automatico = !(o.n > 0);
    if (x.automatico && r.res.temFalha()) r.res.aviso("Nenhuma quantidade de cordoalhas até " + max + " passa em tudo: mude a seção, o concreto ou o sistema. Abaixo, a mais próxima de passar.");
    x.assinatura = C.assinatura(e); x.entrada = o;
    return r.res.fechar(x);
  }

  /* Onde fica cada cordoalha na seção, com o centro do conjunto na altura yc (cm da face de baixo). Desenho e 3D saem daqui, com a mesma
     conta de camadas do cálculo. ⚠ na pós-tração com aderência o que se posiciona é a BAINHA: as cordoalhas vão juntas dentro dela. */
  function posicoes(r, yc) {
    var pos = r.sistema === "pos", cd = CORD[r.cord], itens = pos ? r.nCabos : r.n, d = pos ? r.bainha : cd.d, gap = espacos(r.sistema, d).v;
    var porC = Math.max(1, Math.min(itens, r.porCamada || itens)), media = 0, i, j, saida = { cordoalhas: [], bainhas: [] };
    for (i = 0; i < itens; i++) media += Math.floor(i / porC) * (d + gap);
    media /= itens;
    for (i = 0; i < itens; i++) {
      var cam = Math.floor(i / porC), nc = Math.min(porC, itens - cam * porC), util = Math.max(0, r.larguraUtil - d);
      var z = nc === 1 ? 0 : -util / 2 + util * (i - cam * porC) / (nc - 1), y = yc + cam * (d + gap) - media;
      if (!pos) { saida.cordoalhas.push({ y: y, z: z }); continue; }
      var q = Math.floor(r.n / itens) + (i < r.n % itens ? 1 : 0), anel = q > 6 ? q - 1 : q, raio = q > 1 ? 0.3 * d : 0;
      saida.bainhas.push({ y: y, z: z, d: d, q: q });
      if (q > 6) saida.cordoalhas.push({ y: y, z: z });
      for (j = 0; j < anel; j++) saida.cordoalhas.push({ y: y + raio * Math.sin(2 * Math.PI * j / anel), z: z + raio * Math.cos(2 * Math.PI * j / anel) });
    }
    return saida;
  }
  var ConcProtendido = { posicoes: posicoes, calcular: calcular, CORD: CORD, faixas: faixas, propriedades: propriedades, tabela81: tabela81, psi1000: psi1000, perdaAtrito: perdaAtrito, encurtamento: encurtamento, encunhamento: encunhamento, mrd: mrd, cortante: cortante, espacos: espacos, sigmaAtivo: sigmaAtivo };
  global.ConcProtendido = ConcProtendido;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcProtendido;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
