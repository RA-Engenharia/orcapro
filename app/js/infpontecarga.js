/* =====================================================================
 * infpontecarga.js — AÇÕES DA PONTE: TREM-TIPO, DISTRIBUIÇÃO TRANSVERSAL (COURBON/ENGESSER), LINHAS DE INFLUÊNCIA E ENVOLTÓRIAS (INF-14 parte 1, NativBIM Infra).
 * Motor PURO (ES5, Node-testável), sem tela. Os dados e suas fontes estão em js/infpontedados.js: a NBR 7188 e a NBR 7187 NÃO estão na biblioteca, então o trem-tipo, a multidão e os
 * coeficientes CIV/CNF/CIA são PREMISSAS (fonte secundária ou não conferida) e todo resultado daqui sai com o aviso "NÃO VERIFICADO CONTRA A NORMA".
 *
 * MÉTODO DECLARADO — distribuição transversal: ENGESSER-COURBON (transversinas de rigidez infinita, sem torção; vigas de mesma inércia por padrão, ou I informado).
 *   Reação da longarina i para a carga unitária em x0 (x medido da posição do CENTRO ELÁSTICO xc = Σ I·x / Σ I):  η_i(x0) = I_i/ΣI + (x0 − xc)·(x_i − xc)·I_i / Σ I_j (x_j − xc)²
 *   Exemplo resolvido de conferência: FROTA, L. E. C. (UnB, 2014), "Estudo comparativo entre o método de Courbon e modelos computacionais para análise de tabuleiros de pontes", pp. 29-30 e 44 (tools/test-infponteparidade.js).
 * LONGARINA: o trem-tipo da longarina i = 3 cargas concentradas Q_i = P·(η_i(roda esq.) + η_i(roda dir.)) nos eixos + multidão q1 (sob a faixa do veículo, com a largura do veículo descontada)
 *   e q2 (fora dele), aplicada só onde η_i > 0 (efeito desfavorável). A posição transversal do veículo é a que maximiza  J = Σ Q_i − p · ∫ η_i⁺ sob a faixa do veículo.
 * LONGITUDINAL: viga BIAPOIADA de vão L (teórico). Linhas de influência de M(x) e V(x) em forma fechada; a envoltória varre as posições do veículo pelos pontos de quebra e pelo vértice
 *   do trecho quadrático entre eles (a integral de q·LI com a fronteira da faixa do veículo se movendo é quadrática em c), logo o máximo é EXATO, sem malha.
 * COMBINAÇÕES (NBR 8681:2025, na biblioteca): ELU normal  Sd = Σ γg·G + γq·Qk ; ELS frequente  G + ψ1·Qk ; ELS quase permanente  G + ψ2·Qk ; Qk = Q · CIV · CNF · CIA.
 * Teste: node tools/test-infponte.js · node tools/test-infponteparidade.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function DD() { return dep("InfPonteDados", "./infpontedados.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  var AVISO_NORMA = "NÃO VERIFICADO CONTRA A NORMA: a NBR 7188 e a NBR 7187 não estão na biblioteca da RA; trem-tipo, multidão e coeficientes são premissas (fonte secundária ou não conferida).";

  /* ---------- coeficientes ---------- */
  function civ(L, prm) {
    prm = prm || {}; var D = DD().COEF, lim = num(prm.civLimite, D.civLimiteInf.valor), c0 = num(prm.civConstante, D.civConstante.valor), sup = num(prm.civLimiteSup, D.civLimiteSup.valor);
    L = num(L, NaN); if (!fin(L) || L <= 0) return { valor: NaN, formula: "vão inválido", aviso: "vão inválido" };
    if (L < lim) return { valor: c0, formula: "CIV = " + String(c0).replace(".", ",") + " (L < " + lim + " m)", aviso: "" };
    var v = 1 + 1.06 * (20 / (L + 50));
    return { valor: v, formula: "CIV = 1 + 1,06 · 20/(L + 50)", aviso: L > sup ? "vão acima de " + sup + " m: a norma pede estudo específico do impacto" : "" };
  }
  function cnf(n, prm) {
    prm = prm || {}; var min = num(prm.cnfMin, DD().COEF.cnfMin.valor); n = Math.max(0, Math.round(num(n, 2)));
    if (n <= 2) return { valor: 1, formula: "CNF = 1,00 (n ≤ 2)", n: n };
    return { valor: Math.max(min, 1 - 0.05 * (n - 2)), formula: "CNF = 1 − 0,05·(n − 2) ≥ " + String(min).replace(".", ","), n: n };
  }
  /* o CIA vale para a seção x do vão L quando ela está a menos de `dist` de uma extremidade com junta */
  function ciaEm(x, L, prm) {
    prm = prm || {}; if (prm.cia === false || prm.aplicarCIA === false) return 1;
    var D = DD().COEF, dist = num(prm.ciaDist, D.ciaDist.valor), v = num(prm.ciaValor, prm.estrutura === "aco" ? D.ciaAco.valor : D.ciaConcreto.valor);
    return (x <= dist + 1e-9 || L - x <= dist + 1e-9) ? v : 1;
  }

  /* ---------- Engesser-Courbon ---------- */
  /* xs: posições transversais das longarinas (m); I: inércias (opcional, iguais por padrão). Devolve a função de η_i e os coeficientes (a + b·x) */
  function courbonModelo(xs, I) {
    var n = xs.length, Ii = [], i, SI = 0, SIx = 0;
    for (i = 0; i < n; i++) { Ii.push(I && fin(I[i]) && I[i] > 0 ? I[i] : 1); SI += Ii[i]; SIx += Ii[i] * xs[i]; }
    var xc = SIx / SI, S2 = 0; for (i = 0; i < n; i++) S2 += Ii[i] * (xs[i] - xc) * (xs[i] - xc);
    return { n: n, xs: xs, I: Ii, SI: SI, xc: xc, S2: S2 };
  }
  /* η_i(x0) = a + b·x0 */
  function coefCourbon(M, i) {
    var di = M.xs[i] - M.xc, b = M.S2 > 0 ? M.I[i] * di / M.S2 : 0, a = M.I[i] / M.SI - b * M.xc;
    return { a: a, b: b };
  }
  function courbon(xs, x0, I) { var M = courbonModelo(xs, I); return xs.map(function (_, i) { var c = coefCourbon(M, i); return c.a + c.b * x0; }); }
  /* ∫ de max(η, 0) em [p, q], η = a + b·x (exato) */
  function intPos(c, p, q) {
    if (q <= p) return 0;
    var fp = c.a + c.b * p, fq = c.a + c.b * q;
    if (fp >= 0 && fq >= 0) return (fp + fq) / 2 * (q - p);
    if (fp <= 0 && fq <= 0) return 0;
    var xz = p + (q - p) * fp / (fp - fq);   /* raiz */
    return fp > 0 ? fp / 2 * (xz - p) : fq / 2 * (q - xz);
  }
  function inter(a0, a1, b0, b1) { return [Math.max(a0, b0), Math.min(a1, b1)]; }

  /* ---------- o trem-tipo da longarina i ----------
     sec = { xs[], I?[], pista:[x0,x1], passeios:[[a,b],…], }   prm = { P, entreRodas, entreEixos, nEixos, faixaLarg, faixaComp, pPista, pPasseio, passoVeiculo } */
  function parametros(prm) {
    var D = DD(), V = D.VEICULO, M = D.MULTIDAO; prm = prm || {};
    return { P: num(prm.P, V.cargaRoda.valor), entreRodas: num(prm.entreRodas, V.entreRodas.valor), entreEixos: num(prm.entreEixos, V.entreEixos.valor), nEixos: Math.max(1, Math.round(num(prm.nEixos, V.eixos.valor))),
      faixaLarg: num(prm.faixaLarg, V.faixaLarg.valor), faixaComp: num(prm.faixaComp, V.faixaComp.valor), pPista: num(prm.pPista, M.pista.valor), pPasseio: num(prm.pPasseio, M.passeio.valor) };
  }
  function tremTipoLongarina(sec, i, prm, modelo) {
    var p = parametros(prm), Mo = modelo || courbonModelo(sec.xs, sec.I), c = coefCourbon(Mo, i), pista = sec.pista, pas = arr(sec.passeios), R = p.entreRodas / 2, H = p.faixaLarg / 2, k;
    function eta(x) { return c.a + c.b * x; }
    /* multidão total aplicável à longarina (só onde η>0): pista e passeios */
    var qPista = p.pPista * intPos(c, pista[0], pista[1]), qPas = 0; pas.forEach(function (q) { qPas += p.pPasseio * intPos(c, q[0], q[1]); });
    var lo = pista[0] + H, hi = pista[1] - H;
    if (hi < lo) { lo = hi = (pista[0] + pista[1]) / 2; }   /* pista mais estreita que a faixa do veículo: centraliza */
    function perda(xv) { var b = inter(xv - H, xv + H, pista[0], pista[1]); return p.pPista * intPos(c, b[0], b[1]); }
    function Qeixo(xv) { return p.P * (eta(xv - R) + eta(xv + R)); }
    function J(xv) { return Qeixo(xv) * p.nEixos - perda(xv) * p.faixaComp; }
    var melhor = lo, jm = -Infinity, passo = 0.02, xv;
    for (xv = lo; xv <= hi + 1e-9; xv += passo) { var j = J(xv); if (j > jm + 1e-12) { jm = j; melhor = xv; } }
    var jh = J(hi); if (jh > jm + 1e-12) { jm = jh; melhor = hi; }
    var Q = Qeixo(melhor), a0 = -(p.nEixos - 1) / 2 * p.entreEixos, eixos = []; for (k = 0; k < p.nEixos; k++) eixos.push(a0 + k * p.entreEixos);
    return { i: i, xv: melhor, eta: c, etaRodas: [eta(melhor - R), eta(melhor + R)], Q: Q, eixos: eixos, qPas: qPas, q2: qPista + qPas, q1: qPista + qPas - perda(melhor), faixaComp: p.faixaComp, J: jm, P: p.P,
      etaPista: [eta(pista[0]), eta(pista[1])], prm: p };
  }
  function tremTipoTodas(sec, prm) { var Mo = courbonModelo(sec.xs, sec.I); return sec.xs.map(function (_, i) { return tremTipoLongarina(sec, i, prm, Mo); }); }

  /* ---------- linhas de influência da viga biapoiada ---------- */
  function liM(L, x, xi) { if (xi < 0 || xi > L) return 0; return xi <= x ? xi * (L - x) / L : x * (L - xi) / L; }
  function liV(L, x, xi) { if (xi < 0 || xi > L) return 0; return xi < x ? -xi / L : (L - xi) / L; }
  /* efeito do trem-tipo com o centro em c (kind "M" ou "V"; sinal +1 máximo, −1 mínimo); a multidão entra só onde a LI tem o sinal pedido */
  function efeito(L, x, tt, c, kind, sinal) {
    var LI = kind === "M" ? liM : liV, e = 0, j, h = tt.faixaComp / 2;
    for (j = 0; j < tt.eixos.length; j++) e += tt.Q * LI(L, x, c + tt.eixos[j]);
    var bp = [0, L, x, c - h, c + h].filter(function (v) { return v >= -1e-12 && v <= L + 1e-12; }).sort(function (a, b) { return a - b; }), k;
    for (k = 0; k + 1 < bp.length; k++) {
      var a = bp[k], b = bp[k + 1], len = b - a; if (len < 1e-12) continue;
      var mid = (a + b) / 2, q = (mid > c - h && mid < c + h) ? tt.q1 : tt.q2, ma, mb;
      if (kind === "V") { ma = mid < x ? -a / L : (L - a) / L; mb = mid < x ? -b / L : (L - b) / L; } else { ma = LI(L, x, a); mb = LI(L, x, b); }
      var area = (ma + mb) / 2 * len; if (sinal * area > 0) e += q * area;
    }
    return e;
  }
  /* máximo (sinal +1) ou mínimo (sinal −1) sobre c: exato por trechos quadráticos */
  function extremo(L, x, tt, kind, sinal) {
    var h = tt.faixaComp / 2, cand = [-h - 1, L + h + 1], j;
    function add(v) { if (v >= -h - 1 && v <= L + h + 1) cand.push(v); }
    for (j = 0; j < tt.eixos.length; j++) { add(x - tt.eixos[j]); add(-tt.eixos[j]); add(L - tt.eixos[j]); }
    [x, 0, L].forEach(function (v) { add(v - h); add(v + h); });
    cand.sort(function (a, b) { return a - b; });
    var melhor = null, k;
    function pega(c) { var f = sinal * efeito(L, x, tt, c, kind, sinal); if (!melhor || f > melhor.f + 1e-12) melhor = { f: f, c: c }; }
    for (k = 0; k < cand.length; k++) pega(cand[k]);
    for (k = 0; k + 1 < cand.length; k++) {
      var a = cand[k], b = cand[k + 1]; if (b - a < 1e-9) continue;
      var f0 = sinal * efeito(L, x, tt, a, kind, sinal), fm = sinal * efeito(L, x, tt, (a + b) / 2, kind, sinal), f1 = sinal * efeito(L, x, tt, b, kind, sinal), A = 2 * (f0 + f1 - 2 * fm), B = f1 - f0 - A;
      if (A < -1e-12) { var t = -B / (2 * A); if (t > 0 && t < 1) pega(a + t * (b - a)); }
    }
    return { valor: sinal * melhor.f, c: melhor.c };
  }

  /* ---------- envoltória do vão ----------
     g: [{ nome, g (kN/m), gamma (coef. ELU) }] permanentes na longarina; opcoes: { n (nº de trechos), civ, cnf, cia (objeto de prm), gammaQ, psi1, psi2, juntaIni, juntaFim } */
  function envoltoria(L, tt, g, opcoes) {
    opcoes = opcoes || {}; var D = DD(), N = Math.max(2, Math.min(200, Math.round(num(opcoes.n, 20)))), gq = num(opcoes.gammaQ, D.COMB.gammaQ.valor), ps1 = num(opcoes.psi1, D.COMB.psi1.valor), ps2 = num(opcoes.psi2, D.COMB.psi2.valor);
    var Civ = num(opcoes.civ, 1), Cnf = num(opcoes.cnf, 1), out = { L: L, x: [], Mg: [], Vg: [], MgELU: [], VgELU: [], Mq: [], VqMax: [], VqMin: [], cia: [], Mqk: [], VqkMax: [], VqkMin: [], MsdELU: [], VsdELU: [], VsdNeg: [], MfreqELS: [], MqpELS: [], MraraELS: [], posM: [], posVmax: [], posVmin: [] };
    var k, gs = arr(g), ponta = Math.max(0, num(opcoes.ponta, 0)), sumG = 0, sumGu = 0;
    gs.forEach(function (q) { sumG += q.g; sumGu += (q.gamma || 1) * q.g; });
    /* MULTIDÃO DO PASSEIO: por padrão entra no trem-tipo e é majorada por CIV·CNF·CIA junto com o veículo (premissa CONSERVADORA: a norma não é lida aqui; a multidão não sofre impacto).
       majorarPasseio === false: a parcela do passeio (uniforme em todo o vão, só onde η>0) entra SEM majorar, somada ao efeito do veículo + multidão da pista (exato: o efeito dela não depende da posição). */
    var semMaj = opcoes.majorarPasseio === false && tt.qPas > 0, ttv = tt;
    if (semMaj) { ttv = {}; Object.keys(tt).forEach(function (kk) { ttv[kk] = tt[kk]; }); ttv.q1 = tt.q1 - tt.qPas; ttv.q2 = tt.q2 - tt.qPas; }
    for (k = 0; k <= N; k++) {
      var x = L * k / N, mg = 0, vg = 0, mgu = 0, vgu = 0;
      gs.forEach(function (q) { var m = q.g * x * (L - x) / 2, v = q.g * (L / 2 - x); mg += m; vg += v; mgu += (q.gamma || 1) * m; vgu += (q.gamma || 1) * v; });
      var em = extremo(L, x, ttv, "M", 1), evx = extremo(L, x, ttv, "V", 1), evn = extremo(L, x, ttv, "V", -1), ci = ciaEm(x, L, opcoes.cia || {}), f = Civ * Cnf * ci, pM = 0, pVx = 0, pVn = 0;
      if (semMaj) { pM = tt.qPas * x * (L - x) / 2; pVx = tt.qPas * (L - x) * (L - x) / (2 * L); pVn = -tt.qPas * x * x / (2 * L); }   /* áreas das LI de M e de V × q do passeio */
      var kM = em.valor * f + pM, kVx = evx.valor * f + pVx, kVn = evn.valor * f + pVn;
      em = { valor: em.valor + pM, c: em.c }; evx = { valor: evx.valor + pVx, c: evx.c }; evn = { valor: evn.valor + pVn, c: evn.c };
      out.x.push(x); out.Mg.push(mg); out.Vg.push(vg); out.MgELU.push(mgu); out.VgELU.push(vgu); out.Mq.push(em.valor); out.VqMax.push(evx.valor); out.VqMin.push(evn.valor); out.cia.push(ci);
      out.Mqk.push(kM); out.VqkMax.push(kVx); out.VqkMin.push(kVn); out.posM.push(em.c); out.posVmax.push(evx.c); out.posVmin.push(evn.c);
      /* cortante: o permanente que ALIVIA o efeito da móvel entra com γ = 1,0 (favorável, NBR 8681:2025 Tab. 1); o que soma entra com o γg */
      out.MsdELU.push(mgu + gq * kM); out.VsdELU.push((vg >= 0 ? vgu : vg) + gq * kVx); out.VsdNeg.push((vg <= 0 ? vgu : vg) + gq * kVn);
      out.MfreqELS.push(mg + ps1 * kM); out.MqpELS.push(mg + ps2 * kM); out.MraraELS.push(mg + kM);
    }
    function mx(a) { var m = -Infinity; a.forEach(function (v) { if (v > m) m = v; }); return m; }
    out.resumo = { MsdMax: mx(out.MsdELU), VsdMax: Math.max(mx(out.VsdELU), -Math.min.apply(null, out.VsdNeg)), MgMax: mx(out.Mg), MqkMax: mx(out.Mqk), VqkMax: mx(out.VqkMax), Rg: out.Vg[0] + sumG * ponta, RqCar: out.VqMax[0], Rqk: out.VqkMax[0],   /* a reação inclui as PONTAS da viga além do aparelho (g × ponta de cada lado); o cortante dentro do vão não */
      Rsd: out.VsdELU[0] + sumGu * ponta, ponta: ponta, MfreqMax: mx(out.MfreqELS), MqpMax: mx(out.MqpELS), MraraMax: mx(out.MraraELS), civ: Civ, cnf: Cnf, gammaQ: gq, psi1: ps1, psi2: ps2 };
    return out;
  }

  /* os pontos das linhas de influência e da posição crítica do veículo, para os gráficos do memorial */
  function graficoLI(L, x, tt, kind) {
    var N = 80, i, pts = [], LI = kind === "M" ? liM : liV;
    for (i = 0; i <= N; i++) { var xi = L * i / N; if (kind === "V" && Math.abs(xi - x) < 1e-9) { pts.push([xi, LI(L, x, xi - 1e-9)]); pts.push([xi, LI(L, x, xi + 1e-9)]); } else pts.push([xi, LI(L, x, xi)]); }
    var e = extremo(L, x, tt, kind, 1);
    return { pontos: pts, c: e.c, valor: e.valor, eixos: tt.eixos.map(function (a) { return e.c + a; }) };
  }
  /* LI transversal da longarina i: pontos (x, η) na largura do tabuleiro */
  function graficoTransversal(sec, tt, x0, x1) {
    return { pontos: [[x0, tt.eta.a + tt.eta.b * x0], [x1, tt.eta.a + tt.eta.b * x1]], xv: tt.xv, rodas: [tt.xv - tt.prm.entreRodas / 2, tt.xv + tt.prm.entreRodas / 2], etaRodas: tt.etaRodas, Q: tt.Q };
  }

  var InfPonteCarga = { VERSAO: 1, AVISO_NORMA: AVISO_NORMA, civ: civ, cnf: cnf, ciaEm: ciaEm, courbonModelo: courbonModelo, coefCourbon: coefCourbon, courbon: courbon, intPos: intPos, parametros: parametros,
    tremTipoLongarina: tremTipoLongarina, tremTipoTodas: tremTipoTodas, liM: liM, liV: liV, efeito: efeito, extremo: extremo, envoltoria: envoltoria, graficoLI: graficoLI, graficoTransversal: graficoTransversal };
  global.InfPonteCarga = InfPonteCarga;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteCarga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
