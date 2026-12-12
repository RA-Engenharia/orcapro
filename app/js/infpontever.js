/* =====================================================================
 * infpontever.js — VERIFICAÇÃO ELU/ELS DAS SEÇÕES DA PONTE (INF-14 parte 2 · 14C, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * REAPROVEITA o motor de concreto armado da casa (js/concviga.js: flexão, As,mín, cisalhamento modelo I, estádio II, abertura de fissura, escolha de barras; js/concdadoscalc.js: números da NBR 6118 com item e página).
 * O que este arquivo acrescenta (nada duplicado): a SEÇÃO DA LONGARINA (I pré-moldada + laje moldada no local, mesa colaborante da NBR 6118 14.6.2.2), o cisalhamento pelo MODELO II (17.4.2.3), as
 * propriedades da seção composta por polígono (Mr e Ic reais, com o bulbo inferior), a FLECHA com fluência pela seção real, a FADIGA da armadura (23.5, Tabela 23.2) e a LAJE do tabuleiro por faixa.
 *
 * ENTRADA: o elemento de InfPonte.resolver (com ._g e a envoltória de cada longarina por vão); premissas em el._g.P.arm (fck, CAA, aço, modelo de cisalhamento…).
 * SAÍDA: InfPonteVer.verificar(el) -> { ok, rotulo, premissas, vaos:[{ n, Lt, secao, flexao, cisalhamento, els:{wk,flecha}, fadiga, barras, estribos, ok }], laje, naoConferido[], fontes[] }
 * ⚠ HONESTIDADE: a NBR 7187/7188 NÃO estão na biblioteca; as ações já saem "não verificadas contra a norma". As verificações aqui são da NBR 6118 (edição lida na biblioteca; a fadiga e o modelo II da 6118:2014)
 *   e cada item diz de onde veio. Seção composta ÚNICA (sem fases construtivas). Laje: FAIXA SIMPLIFICADA declarada (Rüsch não está na biblioteca).
 * UNIDADES: dentro das contas, cm e kN (como o ConcViga); a saída traz também m / kN·m para o memorial.
 * Teste: node tools/test-infponte2ver.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function V() { return dep("ConcViga", "./concviga.js"); }
  function CD() { return dep("ConcDadosCalc", "./concdadoscalc.js"); }
  function DD() { return dep("InfPonteDados", "./infpontedados.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function cv(k, d) { var X = CD(); return X ? X.v(k, d) : d; }
  function fmt(v, n) { return fin(v) ? (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toString().replace(".", ",") : "—"; }
  function aBarra(phiMm) { return Math.PI * (phiMm / 10) * (phiMm / 10) / 4; }
  function fonteNum(k) { var X = CD(); return X ? X.fonteDe(k) : ""; }

  /* ---------- propriedades de uma seção por polígonos (cm): A, centroide e Ic em torno do centroide; y de cima para BAIXO ---------- */
  function propsPoly(polys) {
    var A = 0, S = 0, I0 = 0;
    polys.forEach(function (P) {
      var c2 = 0, sy = 0, ix = 0, j;
      for (j = 0; j < P.length; j++) { var p = P[j], q = P[(j + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; c2 += c; sy += (p[1] + q[1]) * c; ix += (p[1] * p[1] + p[1] * q[1] + q[1] * q[1]) * c; }
      var sg = c2 < 0 ? -1 : 1; A += sg * c2 / 2; S += sg * sy / 6; I0 += sg * ix / 12;   /* o sinal da orientação cancela: área, momento estático e inércia sempre positivos */
    });
    var yg = S / A, Ic = I0 - A * yg * yg;
    return { A: A, yg: yg, Ic: Ic };
  }
  /* seção composta da longarina em cm, y a partir do TOPO da laje: laje bf × hL e a viga I abaixo (o polígono sobe com o topo da mesa em y = hL) */
  function polysLongarina(v, hL, bf) {
    var cm = function (x) { return x * 100; }, hw = v.h - v.ts - v.ti, y0 = cm(hL), pv;
    pv = [[-cm(v.bs) / 2, y0], [cm(v.bs) / 2, y0], [cm(v.bs) / 2, y0 + cm(v.ts)], [cm(v.tw) / 2, y0 + cm(v.ts)], [cm(v.tw) / 2, y0 + cm(v.ts + hw)], [cm(v.bi) / 2, y0 + cm(v.ts + hw)], [cm(v.bi) / 2, y0 + cm(v.h)], [-cm(v.bi) / 2, y0 + cm(v.h)], [-cm(v.bi) / 2, y0 + cm(v.ts + hw)], [-cm(v.tw) / 2, y0 + cm(v.ts + hw)], [-cm(v.tw) / 2, y0 + cm(v.ts)], [-cm(v.bs) / 2, y0 + cm(v.ts)]];
    return [[[-bf / 2, 0], [bf / 2, 0], [bf / 2, cm(hL)], [-bf / 2, cm(hL)]], pv];
  }

  /* ---------- As,mín com a SEÇÃO REAL (17.3.5.2.1): W0 = Ic/yt do polígono composto (mesa da laje + bulbo); Md,mín = 0,8·W0·fctk,sup; ρmín·Ac com a área real ---------- */
  function asMinReal(sec, props, mat) {
    var Vx = V(), yt = sec.h - props.yg, W0 = props.Ic / yt, Mmin = cv("mdMinCoefW0", 0.8) * W0 * mat.fctkSup, fl = Vx.flexao({ bw: sec.bw, h: sec.h, d: sec.d, dl: sec.dl, bf: sec.bf, hf: sec.hf }, Mmin, mat), AsM = fl.ok ? fl.As : 0, rho = cv("taxaMinAbsolutaFlexao", 0.0015), AsR = rho * props.A, v = Math.max(AsM, AsR);
    return { As: v, AsMd: AsM, AsRho: AsR, Ac: props.A, Mmin: Mmin, W0: W0, passos: [{ id: "min.W0", nome: "Módulo de resistência da seção REAL (mesa + alma + bulbo), fibra tracionada", valor: W0, unidade: "cm³", formula: "W0 = Ic/yt", item: "NBR 6118 17.3.5.2.1" }, { id: "min.Mdmin", nome: "Momento mínimo", valor: Mmin, unidade: "kN·cm", formula: "Md,mín = 0,8·W0·fctk,sup", item: "NBR 6118 17.3.5.2.1" }, { id: "min.AsMd", nome: "Armadura que equilibra Md,mín", valor: AsM, unidade: "cm²", formula: "dimensionamento da seção T a Md,mín", item: "NBR 6118 17.3.5.2.1" }, { id: "min.AsRho", nome: "Armadura pela taxa mínima absoluta", valor: AsR, unidade: "cm²", formula: "ρmín·Ac = 0,15 % · " + fmt(props.A, 1) + " cm² (área real)", item: "NBR 6118 17.3.5.2.1" }, { id: "min.As", nome: "Armadura mínima de tração", valor: v, unidade: "cm²", formula: "As,mín = maior dos dois", item: "NBR 6118 17.3.5.2.1" }] };
  }

  /* ---------- envolvente: o máximo de cada grandeza entre TODAS as longarinas do vão, estação por estação (critério da parte 1) ---------- */
  function envolvente(ci) {
    var E = ci.envs, n = E[0].x.length, o = { x: E[0].x.slice(), Msd: [], Vsd: [], Mg: [], Mqk: [], Mfreq: [], Mqp: [], Vg: [], Vqk: [], Mrara: [] }, k, i;
    for (k = 0; k < n; k++) {
      var m = { Msd: -Infinity, Vsd: 0, Mg: -Infinity, Mqk: -Infinity, Mfreq: -Infinity, Mqp: -Infinity, Vg: 0, Vqk: 0, Mrara: -Infinity };
      for (i = 0; i < E.length; i++) {
        var e = E[i];
        m.Msd = Math.max(m.Msd, e.MsdELU[k]); m.Vsd = Math.max(m.Vsd, Math.abs(e.VsdELU[k]), Math.abs(e.VsdNeg[k])); m.Mg = Math.max(m.Mg, e.Mg[k]); m.Mqk = Math.max(m.Mqk, e.Mqk[k]);
        m.Mfreq = Math.max(m.Mfreq, e.MfreqELS[k]); m.Mqp = Math.max(m.Mqp, e.MqpELS[k]); m.Mrara = Math.max(m.Mrara, e.MraraELS[k]); m.Vg = Math.max(m.Vg, Math.abs(e.Vg[k])); m.Vqk = Math.max(m.Vqk, Math.abs(e.VqkMax[k]), Math.abs(e.VqkMin[k]));
      }
      Object.keys(m).forEach(function (kk) { o[kk].push(m[kk]); });
    }
    return o;
  }

  /* ---------- cisalhamento pelo MODELO II (NBR 6118:2014 17.4.2.3): θ livre entre 30° e 45°; reaproveita o Vc0 e as faixas de espaçamento do ConcViga.cisalhamento ---------- */
  function cisalhamentoII(sec, Vsd, mat, theta, opc) {
    var Vx = V(), th = theta * Math.PI / 180, base = Vx.cisalhamento(sec, Vsd, mat, opc || {});   /* base = modelo I (θ = 45°): traz VRd2 (I), Vc0, ρsw,mín, αv2, fywd e os espaçamentos máximos */
    var bw = sec.bw, d = sec.d, av2 = 1 - mat.fck / cv("alphaV2Divisor", 250), cot = 1 / Math.tan(th), sn = Math.sin(th);
    if (!(theta >= 30 - 1e-9 && theta <= 45 + 1e-9)) return { ok: false, motivo: "θ do modelo II fora de 30° a 45° (17.4.2.3)", modelo: "II" };
    var VRd2 = 0.54 * av2 * mat.fcd * bw * d * sn * sn * cot;
    var res = { ok: true, modelo: "II", theta: theta, VRd2: VRd2, Vsd: Vsd, passos: [], avisos: [] };
    if (Vsd > VRd2) { res.ok = false; res.motivo = "VSd > VRd2 (modelo II, θ = " + theta + "°): esmagamento da biela — aumente bw, h, fck ou θ"; res.razaoBiela = Vsd / VRd2; return res; }
    var Vc0 = base.Vc0 != null ? base.Vc0 : cv("vc0Coef", 0.6) * mat.fctd * bw * d, Vc1 = Vsd <= Vc0 ? Vc0 : Math.max(0, Vc0 * (VRd2 - Vsd) / (VRd2 - Vc0));
    var Vsw = Math.max(Vsd - Vc1, 0), fywd = base.fywd, AswS = Vsw / (cv("bracoZCoef", 0.9) * d * fywd * cot);   /* cm²/cm */
    res.Vc0 = Vc0; res.Vc = Vc1; res.Vsw = Vsw; res.fywd = fywd; res.AswSCalc = AswS * 100; res.AswSMin = base.AswSMin; res.AswS = Math.max(AswS * 100, base.AswSMin);
    res.governa = AswS * 100 >= base.AswSMin ? "cálculo" : "mínima"; res.alfa = base.alfa;
    /* ⚠ 18.3.3.2: os limiares 0,67·VRd2 e 0,20·VRd2 usam o VRd2 do PRÓPRIO modelo (II, menor que o do modelo I): com o do modelo I o espaçamento máximo saía frouxo demais */
    var altaII = Vsd > cv("estriboLimiarVd", 0.67) * VRd2, baixaII = Vsd <= cv("estriboStLimiarVd", 0.2) * VRd2;
    res.smax = altaII ? Math.min(cv("estriboSmaxFracaoD2", 0.3) * d, cv("estriboSmaxTeto2Mm", 200) / 10) : Math.min(cv("estriboSmaxFracaoD1", 0.6) * d, cv("estriboSmaxTeto1Mm", 300) / 10);
    res.stmax = baixaII ? Math.min(cv("estriboStMaxFracaoD1", 1) * d, cv("estriboStTeto1Mm", 800) / 10) : Math.min(cv("estriboStMaxFracaoD2", 0.6) * d, cv("estriboStTeto2Mm", 350) / 10);
    res.al = 0.5 * d * cot;   /* aℓ do 17.4.2.3-c: ≥ 0,5·d (α = 90°) */
    res.al = Math.max(res.al, 0.5 * d);
    return res;
  }

  /* ---------- ELS: abertura de fissura da longarina com a SEÇÃO REAL (bulbo inferior) ---------- */
  function wkLongarina(x, mat, As, barras, Mser, caa, cob, phiT) {
    var Vx = V(), props = x.props, lim = cv("wkLimiteCAAmm", [0.4, 0.3, 0.3, 0.2])[Math.max(1, Math.min(4, Math.round(caa))) - 1], aE = mat.alphaE;
    var alfaMr = cv("mrAlphaT", 1.2), yt = x.h - props.yg, Mr = alfaMr * mat.fctkInf * props.Ic / yt;
    if (Mser <= Mr) return { ok: true, fissurada: false, wk: 0, limite: lim, razao: 0, Mr: Mr, nota: "Mser ≤ Mr (estádio I): sem fissura" };
    var ii = Vx.estadioII({ bw: x.bw, d: x.d, dl: x.dl, bf: x.bf, hf: x.hf }, As, 0, aE), sig = Mser * (x.d - ii.x) * aE / ii.III;
    /* área de envolvimento no BULBO inferior: largura = bi, altura 7,5φ acima e abaixo do eixo da barra, até a linha neutra */
    var ae = Vx.areaEnvolvimento(x.bi, cob, phiT, { phi: barras.phi, n: barras.camadas[0] }, x.h, ii.x), rho = aBarra(barras.phi) / ae.Acr, w = Vx.abertura(barras.phi / 10, sig, rho, mat.fctm, mat.Es);
    return { ok: true, fissurada: true, wk: w.wk * 10, wk1: w.wk1 * 10, wk2: w.wk2 * 10, sigma: sig, xII: ii.x, III: ii.III, rho: rho, Acr: ae.Acr, Mr: Mr, limite: lim, razao: w.wk * 10 / lim };
  }
  /* ---------- ELS: flecha com fluência (17.3.2.1) pela seção composta real; a = 5·M·ℓ²/(48·EI) (carga uniforme equivalente ao diagrama parabólico) ---------- */
  function flechaLongarina(x, mat, As, Mqp, Lcm, tMeses, t0Meses, acid) {
    var Vx = V(), props = x.props, aE = mat.alphaE, yt = x.h - props.yg, Mr = cv("mrAlphaT", 1.2) * mat.fctm * props.Ic / yt, Ic = props.Ic, EcIc = mat.Ecs * Ic;
    var ii = Vx.estadioII({ bw: x.bw, d: x.d, dl: x.dl, bf: x.bf, hf: x.hf }, As, 0, aE), fis = Mqp > Mr, q3 = fis ? Math.pow(Mr / Mqp, 3) : 1;
    var EI = fis ? Math.min(mat.Ecs * (q3 * Ic + (1 - q3) * ii.III), EcIc) : EcIc;
    var ai = 5 * Mqp * Lcm * Lcm / (48 * EI), t = num(tMeses, 70), t0 = Math.max(0.1, num(t0Meses, 1)), dxi = Vx.xiTempo(t) - Vx.xiTempo(t0), af = dxi / 1;   /* sem armadura de compressão no cálculo (ρ' = 0): a favor da segurança */
    var at = ai * (1 + af), lim = Lcm / cv("flechaLimiteVisualDivisor", 250);
    var vib = null;
    if (acid && acid.Mqk > 0) {   /* vibração sentida (Tabela 13.3): deslocamento só da carga ACIDENTAL (Mqk) com a rigidez de Branson para o momento de serviço total (Mg + Mqk), ℓ/350 */
      var Ma = acid.Mtot > 0 ? acid.Mtot : acid.Mqk, fisA = Ma > Mr, q3a = fisA ? Math.pow(Mr / Ma, 3) : 1, EIa = fisA ? Math.min(mat.Ecs * (q3a * Ic + (1 - q3a) * ii.III), EcIc) : EcIc;
      var aq = 5 * acid.Mqk * Lcm * Lcm / (48 * EIa), limV = Lcm / cv("vibracaoLimiteDivisor", 350);
      vib = { ok: aq <= limV + 1e-9, a: aq, limite: limV, razao: aq / limV, Mqk: acid.Mqk, Ma: Ma, EI: EIa };
    }
    return { ok: true, fissurada: fis, Mr: Mr, EI: EI, Ic: Ic, III: ii.III, xII: ii.x, ai: ai, alphaF: af, at: at, limite: lim, razao: at / lim, t: t, t0: t0, vibracao: vib };
  }

  /* ---------- FADIGA da armadura (NBR 6118:2014 23.5): Δσ = αe·ψ1·ΔM·(d − xII)/III com αe = 10, γf = 1,0 ---------- */
  function dfsdDe(phi, tabela) { var ks = Object.keys(tabela).map(Number).sort(function (a, b) { return a - b; }), k, v = null; for (k = 0; k < ks.length; k++) { if (phi <= ks[k] + 1e-9) { v = tabela[String(ks[k])]; if (v == null) v = tabela[ks[k]]; break; } } if (v == null) { v = tabela[String(ks[ks.length - 1])]; if (v == null) v = tabela[ks[ks.length - 1]]; } return v; }
  function fadigaFlexao(x, mat, As, phi, dM, psi1, Ddados, caa) {
    var Vx = V(), aE = Ddados.alfaEFad.valor, ii = Vx.estadioII({ bw: x.bw, d: x.d, dl: x.dl, bf: x.bf, hf: x.hf }, As, 0, aE), dSig = aE * psi1 * dM * (x.d - ii.x) / ii.III * 10;   /* kN/cm² → MPa */
    var lim = Math.round(caa) === 4 ? Ddados.dfsdMarinhoIV.valor : dfsdDe(phi, Ddados.dfsdRetas.valor), g = Ddados.gammaFFad.valor;   /* CAA IV: Tabela 23.2 "ambiente marinho Classe IV" = 65 MPa em todas as bitolas */
    return { ok: g * dSig <= lim + 1e-9, dSigma: dSig, limite: lim, razao: g * dSig / lim, psi1: psi1, dM: dM, xII: ii.x, III: ii.III, alfaE: aE, gammaF: g, phi: phi, caa: caa };
  }
  function fadigaEstribo(x, mat, AswS, Vg, Vqk, Vc0, psi1, Ddados, caa, thetaGraus) {
    var d = x.d, fVc = Ddados.vcFadFator.valor, g = Ddados.gammaFFad.valor, br = cv("bracoZCoef", 0.9) * d;
    var cotCor = thetaGraus > 0 && thetaGraus < 45 - 1e-9 ? 1 / Math.sqrt(Math.tan(thetaGraus * Math.PI / 180)) : 1;   /* 23.5.3, modelo II: tg θcor = √tg θ (≤ 1); modelo I (θ = 45°): cotg = 1 */
    function sig(V0) { var Vsw = Math.max(0, V0 - fVc * Vc0); return AswS > 0 ? Vsw / (br * (AswS / 100) * cotCor) * 10 : Infinity; }   /* MPa: kN/cm² × 10 */
    var smax = sig(Vg + psi1 * Vqk), smin = sig(Vg), dS = smax - smin, lim = Math.round(caa) === 4 ? Ddados.dfsdMarinhoIV.valor : Ddados.dfsdEstribo.valor;
    return { ok: g * dS <= lim + 1e-9, dSigma: dS, sigmaMax: smax, sigmaMin: smin, limite: lim, razao: g * dS / lim, psi1: psi1, fVc: fVc, cotThetaCor: cotCor };
  }
  /* ---------- FADIGA do CONCRETO à compressão (23.5.4.1): ηc·γf·σc,máx ≤ 0,45·fcd; σc no estádio II (αe = 10); ηc = 1/(1,5 − 0,5·|σc1|/|σc2|), σc1 a 300 mm da face ---------- */
  function fadigaConcreto(x, mat, As, Mfad, Ddados) {
    var Vx = V(), aE = Ddados.alfaEFad.valor, ii = Vx.estadioII({ bw: x.bw, d: x.d, dl: x.dl, bf: x.bf, hf: x.hf }, As, 0, aE), s2 = Mfad * ii.x / ii.III * 10, r = Math.max(0, (ii.x - 30) / ii.x);   /* MPa; σc1/σc2 linear no estádio II */
    var eta = 1 / (1.5 - 0.5 * r), g = Ddados.gammaFFad.valor, lim = Ddados.fcdFadFator.valor * mat.fcd * 10;
    return { ok: eta * g * s2 <= lim + 1e-9, sigmaMax: s2, eta: eta, razaoSigma: r, limite: lim, razao: eta * g * s2 / lim, Mfad: Mfad, xII: ii.x, III: ii.III };
  }

  /* estribo da longarina: φ de 6,3 a 12,5 mm (φ ≤ bw/10), 2 ramos (4 ramos só com alma ≥ 30 cm: dois estribos lado a lado), s múltiplo de 0,5 cm entre o mínimo do produto e o smáx da 18.3.3.2 */
  function escolherEstriboPonte(AswSm, bw, smax) {
    var smin = cv("estriboEspMinCm", 7), lista = [6.3, 8, 10, 12.5].filter(function (p) { return p <= cv("estriboPhiMaxFracaoBw", 0.1) * bw * 10 + 1e-9; }), pernas = bw >= 30 ? [2, 4] : [2], i, j;
    for (j = 0; j < pernas.length; j++) for (i = 0; i < lista.length; i++) {
      var p = lista[i], n = pernas[j], sReq = n * aBarra(p) * 100 / AswSm, s = Math.floor(Math.min(sReq, smax) / 0.5) * 0.5;
      if (s >= smin) return { ok: true, phi: p, s: s, pernas: n, AswSEf: n * aBarra(p) * 100 / s, aco: "CA50" };
    }
    return { ok: false, motivo: "nenhuma bitola de estribo atende Asw/s = " + fmt(AswSm, 1) + " cm²/m com a alma de " + fmt(bw, 0) + " cm (φ ≤ bw/10; s ≥ " + smin + " cm): aumente a alma (bw), a altura ou o fck" };
  }

  /* ---------- a longarina de UM vão ---------- */
  function verificarVao(el, ci, P, prm, mat, Ddados, avisos) {
    var Vx = V(), v = P.viga, G = el._g.G, hL = G.hL, n = G.n, esp = G.esp, Lt = ci.vao.Lt, Lcm = Lt * 100;
    var h = (hL + v.h) * 100, bw = v.tw * 100, bi = v.bi * 100, hf = hL * 100, caa = prm.caa, cob = Vx.cobrimento(caa, mat.fck, prm.controleRigoroso), dmax = cv("dmaxAgregadoMm", 19);
    /* largura colaborante (14.6.2.2): a = 1,0·ℓ (biapoiada); a MENOR entre as longarinas é a que vale (a favor da segurança) */
    var bfMin = Infinity, bfInfo = null, i;
    for (i = 0; i < n; i++) {
      var xi = G.xs[i], esq = i === 0 ? { b4: (xi - G.xL - v.tw / 2) * 100 } : { b2: (esp - v.tw) * 100 }, dir = i === n - 1 ? { b4: (G.xR - xi - v.tw / 2) * 100 } : { b2: (esp - v.tw) * 100 };
      var lc = Vx.larguraColaborante(bw, Lcm, "biapoiado", [esq, dir]);
      if (lc.ok && lc.bf < bfMin) { bfMin = lc.bf; bfInfo = lc; }
    }
    var bf = Math.min(bfMin, (esp + 0) * 100);
    var env = envolvente(ci), N = env.x.length, k;
    var Mmax = Math.max.apply(null, env.Msd), kMax = env.Msd.indexOf(Mmax), Vmax = Math.max.apply(null, env.Vsd);
    var res = { n: ci.vao.n, Lt: Lt, ok: true, avisos: [], pendencias: [], env: env, secao: { h: h, bw: bw, bi: bi, bf: bf, hf: hf, cob: cob, bfInfo: bfInfo ? bfInfo.passos : [], bfLimitadoPorEsp: bf < bfMin - 1e-9 } };
    var Mkn = Mmax * 100;                                     /* kN·cm */
    var propsR = propsPoly(polysLongarina(v, hL, bf)), phiT = 8, dl0 = cob + phiT / 10 + 1.0, d = h - (cob + phiT / 10 + 3.0), bar = null, fl = null, mn = null, it;
    /* ⚠ iteração como no ConcViga.dimensionarTramo: o CG real das barras muda o d, e o d muda a armadura */
    for (it = 0; it < 8; it++) {
      fl = Vx.flexao({ bw: bw, h: h, d: d, dl: dl0, bf: bf, hf: hf }, Mkn, mat);
      if (!fl.ok) { res.ok = false; res.motivo = "Flexão: " + fl.motivo; return res; }
      mn = asMinReal({ bw: bw, h: h, d: d, dl: dl0, bf: bf, hf: hf }, propsR, mat);
      bar = Vx.escolherBarras(Math.max(fl.As, mn.As), bi, cob, phiT, dmax, { phiMin: 16, phiMax: 32 });
      if (!bar.ok) { res.ok = false; res.motivo = "Barras da longarina: " + bar.motivo; return res; }
      var dN = h - bar.acg; if (Math.abs(dN - d) < 0.05) { d = dN; break; } d = dN;
    }
    fl = Vx.flexao({ bw: bw, h: h, d: d, dl: dl0, bf: bf, hf: hf }, Mkn, mat);
    var AsReq = Math.max(fl.As, mn.As);
    if (bar.AsEf + 1e-9 < AsReq) { bar = Vx.escolherBarras(AsReq * 1.0001, bi, cob, phiT, dmax, { phiMin: 16, phiMax: 32 }); d = h - bar.acg; fl = Vx.flexao({ bw: bw, h: h, d: d, dl: dl0, bf: bf, hf: hf }, Mkn, mat); }
    var Mrd = Vx.resistente({ bw: bw, h: h, d: d, dl: dl0, bf: bf, hf: hf }, bar.AsEf, 0, mat);
    var aMax = Vx.asMax({ bw: bw, h: h, bf: bf, hf: hf }, { mesaComprimida: true });
    res.flexao = { Md: Mmax, As: fl.As, AsMin: mn.As, AsReq: Math.max(fl.As, mn.As), AsEf: bar.AsEf, dominio: fl.dominio, xd: fl.xd, modo: fl.modo, dupla: fl.dupla, d: d, dl: dl0, Mrd: Mrd.Mrd / 100, razao: Mmax / (Mrd.Mrd / 100), AsMax: aMax.valor, posX: ci.vao.Lt * kMax / (N - 1), passos: fl.passos, passosMin: mn.passos, ok: !fl.dupla && fl.dominio !== 4 && bar.AsEf >= AsReq - 1e-9 && Mmax <= Mrd.Mrd / 100 + 1e-6 && bar.AsEf <= aMax.valor };
    if (fl.dupla) res.avisos.push("Vão " + res.n + ": a flexão pede armadura dupla (x/d > 0,45): aumente a altura da viga ou o fck — não resolvido automaticamente.");
    if (fl.dominio === 4) res.avisos.push("Vão " + res.n + ": domínio 4 (superarmada): aumente a seção.");
    res.barras = { phi: bar.phi, n: bar.n, camadas: bar.camadas, AsEf: bar.AsEf, acg: bar.acg, ah: bar.ah, av: bar.av, texto: bar.texto };
    /* ---- cisalhamento por zona: apoio esq., meio, apoio dir. (sem a redução de 17.4.1.2.1, como o ConcViga: a favor da segurança) ---- */
    var dCis = d, zonas = [[0, 0.25], [0.25, 0.75], [0.75, 1]], cis = [], oc = true;
    zonas.forEach(function (z, iz) {
      var vz = 0, kk; for (kk = 0; kk < N; kk++) { var f = kk / (N - 1); if (f >= z[0] - 1e-9 && f <= z[1] + 1e-9 && env.Vsd[kk] > vz) vz = env.Vsd[kk]; }
      var c = prm.modeloCis === "II" ? cisalhamentoII({ bw: bw, d: dCis }, vz, mat, prm.theta, { fywkMPa: prm.fyk }) : Vx.cisalhamento({ bw: bw, d: dCis }, vz, mat, { fywkMPa: prm.fyk });
      if (!c.ok) { oc = false; cis.push({ zona: iz + 1, Vsd: vz, ok: false, motivo: c.motivo, razaoBiela: c.razaoBiela, x0: z[0] * Lt, x1: z[1] * Lt }); return; }
      /* ⚠ FADIGA DOS ESTRIBOS (6118:2014 23.5.3 e 23.5.5): Δσsw = (Vsw,máx − Vsw,mín)/(0,9·d·Asw/s) com Vc × 0,5; o Asw/s que fecha Δσsw ≤ Δfsd,fad entra na escolha do estribo — antes só se acusava o excesso */
      var kz = -1, vqz = 0, kk2; for (kk2 = 0; kk2 < N; kk2++) { var f2 = kk2 / (N - 1); if (f2 >= z[0] - 1e-9 && f2 <= z[1] + 1e-9 && env.Vqk[kk2] > vqz) { vqz = env.Vqk[kk2]; kz = kk2; } }
      var psi1V = Ddados.psi1FadViga.valor, fVc = Ddados.vcFadFator.valor, Vc0z = c.Vc, thz = c.theta || 45, cotCz = thz < 45 - 1e-9 ? 1 / Math.sqrt(Math.tan(thz * Math.PI / 180)) : 1, Vgz = kz >= 0 ? env.Vg[kz] : 0;   /* fadiga: Vc (= Vc1 no modelo II) × 0,5 e θcor (23.5.3) */
      var dVsw = Math.max(0, Vgz + psi1V * vqz - fVc * Vc0z) - Math.max(0, Vgz - fVc * Vc0z), AswFad = dVsw > 0 ? dVsw / (cv("bracoZCoef", 0.9) * dCis * cotCz * ((Math.round(caa) === 4 ? Ddados.dfsdMarinhoIV.valor : Ddados.dfsdEstribo.valor) / 10)) * 100 : 0;   /* cm²/m */
      var AswFin = Math.max(c.AswS, AswFad), es = escolherEstriboPonte(AswFin, bw, c.smax);
      if (!es.ok) { oc = false; cis.push({ zona: iz + 1, Vsd: vz, ok: false, motivo: es.motivo, x0: z[0] * Lt, x1: z[1] * Lt }); return; }
      cis.push({ zona: iz + 1, Vsd: vz, ok: true, modelo: c.modelo || "I", theta: c.theta || 45, VRd2: c.VRd2, Vc: c.Vc, Vsw: c.Vsw, AswS: AswFin, AswSELU: c.AswS, AswSFad: AswFad, AswSCalc: c.AswSCalc, AswSMin: c.AswSMin, governa: AswFad > c.AswS + 1e-9 ? "fadiga" : c.governa, smax: c.smax, stmax: c.stmax, phi: es.phi, s: es.s, AswSEf: es.AswSEf, pernas: es.pernas, al: c.al != null ? c.al : Vx.decalagem(vz, c.Vc, dCis, 90).a,   /* modelo I: aℓ = d·VSd/(2·(VSd − Vc)) (17.4.2.2), entre 0,5·d e d */
         x0: z[0] * Lt, x1: z[1] * Lt, Vc0: c.Vc0, Vg: Vgz, Vqk: vqz, passos: c.passos });
    });
    res.cisalhamento = { ok: oc, zonas: cis, modelo: prm.modeloCis === "II" ? "II" : "I", theta: prm.modeloCis === "II" ? prm.theta : 45, d: dCis };
    if (!oc) { res.ok = false; res.motivo = "Cisalhamento: " + cis.filter(function (c) { return !c.ok; }).map(function (c) { return "zona " + c.zona + ": " + c.motivo; }).join("; "); }
    /* ---- seção real (Ic, yg) para Mr e flecha ---- */
    var props = propsPoly(polysLongarina(v, hL, bf)), xS = { h: h, bw: bw, bi: bi, bf: bf, hf: hf, d: d, dl: dl0, props: props };
    res.secao.A = props.A; res.secao.Ic = props.Ic; res.secao.yg = props.yg;
    /* ---- ELS ---- */
    var Mfreq = Math.max.apply(null, env.Mfreq) * 100, Mqp = Math.max.apply(null, env.Mqp) * 100, phiTv = oc ? cis[0].phi : phiT;
    var wk = wkLongarina(xS, mat, bar.AsEf, bar, Mfreq, caa, cob, phiTv), fh = flechaLongarina(xS, mat, bar.AsEf, Mqp, Lcm, prm.tMeses, prm.t0Meses, { Mqk: Math.max.apply(null, env.Mqk) * 100, Mtot: Math.max.apply(null, env.Mg.map(function (m, i) { return m + env.Mqk[i]; })) * 100 });
    res.els = { wk: wk, flecha: fh, Mfreq: Mfreq / 100, Mqp: Mqp / 100, ok: wk.razao <= 1 + 1e-9 && fh.razao <= 1 + 1e-9 && (!fh.vibracao || fh.vibracao.ok) };
    if (!res.els.ok) res.avisos.push("Vão " + res.n + ": ELS " + (wk.razao > 1 ? "abertura de fissura wk = " + fmt(wk.wk, 3) + " mm > " + wk.limite + " mm" : "") + (fh.razao > 1 ? (wk.razao > 1 ? "; " : "") + "flecha " + fmt(fh.at, 2) + " cm > " + fmt(fh.limite, 2) + " cm" : "") + (fh.vibracao && !fh.vibracao.ok ? (wk.razao > 1 || fh.razao > 1 ? "; " : "") + "vibração (carga acidental) " + fmt(fh.vibracao.a, 2) + " cm > ℓ/350 = " + fmt(fh.vibracao.limite, 2) + " cm" : "") + ".");
    /* ---- fadiga (ΔM = ψ1·Mqk máximo; estribo na zona do apoio) ---- */
    var Mqkmax = Math.max.apply(null, env.Mqk) * 100, fadF = fadigaFlexao(xS, mat, bar.AsEf, bar.phi, Mqkmax, Ddados.psi1FadViga.valor, Ddados, caa);
    var fadE = null, fadZ = [];   /* a pior zona (maior Δσsw/limite); fadZ = todas as zonas */
    if (oc) cis.forEach(function (c) { var q = fadigaEstribo(xS, mat, c.AswSEf, c.Vg, c.Vqk, c.Vc, Ddados.psi1FadViga.valor, Ddados, caa, c.theta); q.zona = c.zona; fadZ.push({ zona: c.zona, dSigma: q.dSigma, razao: q.razao }); if (!fadE || q.razao > fadE.razao) fadE = q; });
    var Mfadmax = 0; for (k = 0; k < N; k++) Mfadmax = Math.max(Mfadmax, (env.Mg[k] + Ddados.psi1FadViga.valor * env.Mqk[k]) * 100);
    var fadC = fadigaConcreto(xS, mat, bar.AsEf, Mfadmax, Ddados);
    res.fadiga = { flexao: fadF, estribo: fadE, estriboPorZona: fadZ, concreto: fadC, ok: fadF.ok && (!fadE || fadE.ok) && fadC.ok };
    if (!fadC.ok) res.avisos.push("Vão " + res.n + ": fadiga do concreto à compressão: ηc·σc,máx = " + fmt(fadC.eta * fadC.sigmaMax, 2) + " MPa > 0,45·fcd = " + fmt(fadC.limite, 2) + " MPa (23.5.4.1).");
    if (!fadF.ok) res.avisos.push("Vão " + res.n + ": fadiga da armadura longitudinal: Δσs = " + fmt(fadF.dSigma, 1) + " MPa > " + fmt(fadF.limite, 0) + " MPa (NBR 6118:2014 Tabela 23.2).");
    if (fadE && !fadE.ok) res.avisos.push("Vão " + res.n + ": fadiga dos estribos: Δσsw = " + fmt(fadE.dSigma, 1) + " MPa > " + fmt(fadE.limite, 0) + " MPa.");
    /* ---- pele (17.3.5.2.3): h > 60 cm ---- */
    res.pele = Vx.pele(bw, h, d, h - bar.acg - 2 * cob);
    res.ok = res.ok && res.flexao.ok && oc && res.els.ok && res.fadiga.ok;
    return res;
  }

  /* ---------- a LAJE do tabuleiro: FAIXA SIMPLIFICADA declarada (Rüsch não está na biblioteca) ---------- */
  function escolherBarrasLaje(AsReq, hCm, d) {
    var sMaxF = cv("lajeEspacamentoMaxFracaoH", 2), sMaxAbs = cv("lajeEspacamentoMaxCm", 20), sMax = Math.min(sMaxAbs, sMaxF * hCm), i, best = null;
    var lista = [10, 12.5, 16, 20];   /* tabuleiro de ponte: bitolas de 10 mm para cima (decisão do projeto; as de 6,3 e 8 mm do prédio ficam fora) */
    for (i = 0; i < lista.length; i++) {
      var phi = lista[i], A1 = aBarra(phi), s = Math.floor(Math.min(100 * A1 / AsReq, sMax) / 2.5) * 2.5;
      if (s >= 10) { best = { phi: phi, s: s, AsEf: 100 * A1 / s, n1: Math.round(100 / s) }; break; }   /* s ≥ 10 cm: laje de ponte com malha mais fechada que isso não concreta direito */
    }
    return best;
  }

  /* uma FAIXA de 1 m da laje: flexão, As,mín, barras, MRd, fissura (frequente) e fadiga (ψ1 = 0,8) */
  function faixaLaje(nome, Md, Mfr, Mqpv, Mqkv, hCm, cobL, mat, prm, Ddados) {
    var Vx = V(), secL = { bw: 100, h: hCm, d: hCm - (cobL + 0.8), dl: 4 }, fl = Vx.flexao(secL, Md * 100, mat);
    if (!fl.ok) return { nome: nome, ok: false, motivo: fl.motivo };
    var mn = Vx.asMin(secL, mat, { mesaComprimida: false }), AsR = Math.max(fl.As, mn.As), bb = escolherBarrasLaje(AsR, hCm, secL.d);
    if (!bb) return { nome: nome, ok: false, motivo: "nenhuma bitola de laje fecha As = " + fmt(AsR, 2) + " cm²/m: aumente a espessura" };
    secL.d = hCm - (cobL + bb.phi / 20); fl = Vx.flexao(secL, Md * 100, mat); mn = Vx.asMin(secL, mat, { mesaComprimida: false }); AsR = Math.max(fl.As, mn.As); bb = escolherBarrasLaje(AsR, hCm, secL.d);
    if (!bb) return { nome: nome, ok: false, motivo: "nenhuma bitola de laje fecha As = " + fmt(AsR, 2) + " cm²/m: aumente a espessura" };
    var Mrd = Vx.resistente(secL, bb.AsEf, 0, mat).Mrd / 100, fis = Vx.fissuracao(secL, bb.AsEf, 0, Mfr * 100, mat, { phi: bb.phi, n1: bb.n1, AsEf: bb.AsEf }, prm.caa, cobL, 0);
    var fad = fadigaFlexao({ bw: 100, d: secL.d, dl: 4, bf: 0, hf: 0 }, mat, bb.AsEf, bb.phi, Mqkv * 100, Ddados.psi1FadLaje.valor, Ddados, prm.caa);
    return { nome: nome, ok: Md <= Mrd + 1e-6 && fis.razao <= 1 + 1e-9 && fad.ok && !fl.dupla, Md: Md, Mfreq: Mfr, Mqp: Mqpv, Mqk: Mqkv, As: fl.As, AsMin: mn.As, AsReq: AsR, phi: bb.phi, s: bb.s, AsEf: bb.AsEf, d: secL.d, Mrd: Mrd, razao: Md / Mrd, dominio: fl.dominio, dupla: fl.dupla, wk: fis, fadiga: fad, passos: fl.passos };
  }
  function verificarLaje(el, prm, mat, Ddados) {
    var P = el._g.P, G = el._g.G, tipo = el.op.tipo, hL = G.hL, hCm = hL * 100, Dd = DD(), pr = P.premissas, sec = P.secao, esp = G.esp, Ca = dep("InfPonteCarga", "./infpontecarga.js"), IPx = dep("InfPonte", "./infponte.js");
    var cobL = (cv("lajeCobrimentoCAAmm", [20, 25, 35, 45])[Math.max(1, Math.min(4, Math.round(prm.caa))) - 1]) / 10, res = { tipo: tipo, ok: true, avisos: [], cob: cobL, hCm: hCm };
    var prmCarga = el.op.carga || {}, Pr = num(prmCarga.P, Dd.VEICULO.cargaRoda.valor), cm = Dd.ARM_PREMISSAS;
    if (tipo === "laje") {
      /* pontilhão de laje maciça: o momento por metro é a MÉDIA da envoltória pela largura total (aviso da parte 1: não conservador para a roda); fator de concentração editável */
      var env = envolvente(el._g.cargaInterna[0]), kc = prm.kConcLaje, Msd = Math.max.apply(null, env.Msd) / G.B * kc, Mfr = Math.max.apply(null, env.Mfreq) / G.B * kc, Mqp = Math.max.apply(null, env.Mqp) / G.B * kc, Mqk = Math.max.apply(null, env.Mqk) / G.B * kc;
      res.principal = faixaLaje("Principal (longitudinal, por metro)", Msd, Mfr, Mqp, Mqk, hCm, cobL, mat, prm, Ddados); res.principal.kConc = kc; res.principal.Vsd = Math.max.apply(null, env.Vsd) / G.B * kc;
      res.distribuicao = { AsMin: Math.max(0.2 * (res.principal.AsEf || 0), cv("lajeDistribuicaoMinCm2PorM", 0.9)), s: cv("lajeEspacamentoMaxSecundariaCm", 33) };
      res.avisos.push("Pontilhão de laje maciça: o momento por metro é a MÉDIA pela largura total" + (kc === 1 ? " (fator de concentração = 1,0: NÃO conservador para a roda; informe um fator)" : " × " + fmt(kc, 2) + " (fator de concentração informado)") + ".");
      res.ok = !!res.principal.ok; return res;
    }
    /* ---- laje entre longarinas (vigas e mista): faixa de 1 m. vão efetivo 14.6.2.4: ℓef = ℓ0 + a1 + a2, a = menor de t/2 e 0,3h ---- */
    var tw = P.viga.tw, a1 = Math.min(tw / 2, 0.3 * hL), lef = esp - tw + 2 * a1, ePav = sec.ePav, gLaje = pr.gammaC * hL, gPav = pr.gammaPav * ePav + pr.recap, g = gLaje + gPav;
    var kCont = cm.lajeContinuidadePermanente.valor, civ = Ca.civ(lef, prmCarga).valor, cia = pr.cia !== false ? num(prmCarga.ciaValor, Dd.COEF.ciaConcreto.valor) : 1, coef = cm.lajeCoefContinuidade.valor;
    var bLong = 0.2 + 2 * (ePav + hL / 2), bef = prm.lajeBef > 0 ? prm.lajeBef : bLong + 0.5 * lef;
    var Mgk = g * lef * lef / kCont, Mq0 = Pr * lef / 4 / bef * coef, Mqk = Mq0 * civ * cia, gQ = Dd.COMB.gammaQ.valor, gG = Dd.COMB.gMoldadoLocal.valor, gC = Dd.COMB.gConstrutivos.valor;
    var Md = gG * gLaje * lef * lef / kCont + gC * gPav * lef * lef / kCont + gQ * Mqk, Mfr = Mgk + Dd.COMB.psi1.valor * Mqk, Mqp = Mgk + Dd.COMB.psi2.valor * Mqk;
    res.painel = { lef: lef, a1: a1, g: g, gLaje: gLaje, gPav: gPav, Mgk: Mgk, bLong: bLong, bef: bef, civ: civ, cia: cia, coef: coef, kCont: kCont, Mq0: Mq0, Mqk: Mqk, Md: Md, Mfreq: Mfr, Mqp: Mqp, P: Pr };
    res.vao = faixaLaje("Positiva (vão entre longarinas)", Md, Mfr, Mqp, Mqk, hCm, cobL, mat, prm, Ddados);
    res.apoio = faixaLaje("Negativa (sobre as longarinas)", Md, Mfr, Mqp, Mqk, hCm, cobL, mat, prm, Ddados);
    /* balanço: peso próprio + pavimento + barreira + roda a `lajeRodaBalanco` da face da barreira (premissa) */
    var Lb = G.balanco + (G.xs[0] - G.xL - G.balanco) + 0, wb = G.wb, pE = sec.passeioEsq, gBarr = el._g.barPoly ? IPx.areaPoly(el._g.barPoly) * pr.gammaC : 0;
    Lb = G.xs[0] - G.xL;   /* do eixo da longarina externa até a borda */
    var xBar = Lb - pE - wb / 2, braco = Math.max(0.1, Lb - pE - wb - cm.lajeRodaBalanco.valor), bBal = bLong + braco, Mqb = Pr * braco / bBal * civ * cia;
    var Mgb = (gLaje + gPav) * Lb * Lb / 2 + gBarr * xBar, Mdb = gG * (gLaje * Lb * Lb / 2 + gBarr * xBar) + gC * gPav * Lb * Lb / 2 + gQ * Mqb;
    res.balanco = faixaLaje("Negativa do balanço (engaste na longarina externa)", Mdb, Mgb + Dd.COMB.psi1.valor * Mqb, Mgb + Dd.COMB.psi2.valor * Mqb, Mqb, hCm, cobL, mat, prm, Ddados);
    res.balanco.L = Lb; res.balanco.braco = braco; res.balanco.Mgk = Mgb; res.balanco.Mqk = Mqb; res.balanco.gBarreira = gBarr;
    res.distribuicao = { AsMin: Math.max(0.2 * Math.max(res.vao.AsEf || 0, res.apoio.AsEf || 0, res.balanco.AsEf || 0), cv("lajeDistribuicaoMinCm2PorM", 0.9)), s: cv("lajeEspacamentoMaxSecundariaCm", 33) };
    res.ok = !!(res.vao.ok && res.apoio.ok && res.balanco.ok);
    if (!res.ok) res.avisos.push("Laje do tabuleiro: " + [res.vao, res.apoio, res.balanco].filter(function (x) { return x && !x.ok; }).map(function (x) { return x.nome + (x.motivo ? " (" + x.motivo + ")" : " não atende (MRd, fissura ou fadiga)"); }).join("; ") + ".");
    return res;
  }

  /* ---------- as premissas do bloco `arm` ---------- */
  function premissas(P) {
    var a = P.arm || {};
    return { fck: num(a.fck, 35), fyk: num(a.fyk, 500), caa: Math.max(1, Math.min(4, Math.round(num(a.caa, 3)))), controleRigoroso: !!a.controleRigoroso, modeloCis: a.modeloCis === "II" ? "II" : "I", theta: Math.max(30, Math.min(45, num(a.theta, 30))), tMeses: num(a.tMeses, 70), t0Meses: Math.max(0.1, num(a.t0Meses, 1)), kConcLaje: num(a.kConcLaje, 1) || 1, lajeBef: num(a.lajeBef, 0) };
  }

  function verificar(el, opc) {
    opc = opc || {}; var Vx = V(), Dd = DD();
    if (!el || !el._g || !Vx || !Dd) return { ok: false, motivo: "Sem ponte resolvida ou sem o motor de concreto (js/concviga.js).", vaos: [], naoConferido: [], fontes: [] };
    var P = el._g.P, prm = premissas(P), tipo = el.op.tipo, Ddados = Dd.ARM;
    /* o motor de fadiga lê tudo pelo mesmo objeto: acrescenta as premissas de laje como funções para não duplicar */
    var D2 = Ddados;
    var mat = Vx.material(prm.fck, prm.fyk, {});
    var out = { ok: true, rotulo: "Cálculo de apoio — o engenheiro responsável confere e assina (ART). NÃO VERIFICADO CONTRA A NBR 7187/7188 (fora da biblioteca).", premissas: prm, tipo: tipo, vaos: [], laje: null, avisos: [], pendencias: [], naoConferido: [], fontes: [] };
    if (!mat.ok) { out.ok = false; out.motivo = mat.motivo; return out; }
    out.mat = { fck: mat.fck, fyk: mat.fyk, fcd: mat.fcd, fyd: mat.fyd, fctm: mat.fctm, Ecs: mat.Ecs, alphaE: mat.alphaE };
    if (tipo === "vigas") {
      el._g.cargaInterna.forEach(function (ci) { var r; try { r = verificarVao(el, ci, P, prm, mat, D2, out.avisos); } catch (e) { r = { n: ci.vao.n, ok: false, motivo: "falha interna: " + (e && e.message ? e.message : e), avisos: [] }; } out.vaos.push(r); (r.avisos || []).forEach(function (a) { out.avisos.push(a); }); if (!r.ok) out.ok = false; });
    } else if (tipo === "mista") {
      out.pendencias.push("Ponte mista: a longarina é de AÇO e o aço NÃO é verificado neste módulo (só geometria e peso); a laje de concreto é verificada abaixo.");
    }
    try { out.laje = verificarLaje(el, prm, mat, D2, out.avisos); } catch (e2) { out.laje = { ok: false, motivo: "falha interna: " + (e2 && e2.message ? e2.message : e2) }; }
    if (out.laje) { (out.laje.avisos || []).forEach(function (a) { out.avisos.push(a); }); if (!out.laje.ok) out.ok = false; }
    /* o que não foi conferido contra a biblioteca */
    Object.keys(Dd.ARM_PREMISSAS).forEach(function (k) { out.naoConferido.push({ chave: k, item: Dd.ARM_PREMISSAS[k] }); });
    out.fontes = [
      { item: "Flexão (domínios), As,mín, As,máx, pele, cisalhamento modelo I, escolha de barras, estádio II, abertura de fissura, flecha com fluência", fonte: fonteNum("lambdaRetangulo") },
      { item: "Abertura de fissura: limite por classe de agressividade (Tabela 13.4)", fonte: fonteNum("wkLimiteCAAmm") },
      { item: "Flecha: limite ℓ/250 (Tabela 13.3) e fluência ξ(t)", fonte: fonteNum("flechaLimiteVisualDivisor") },
      { item: "Cobrimento por classe (Tabela 7.2)", fonte: fonteNum("cobrimentoVigaCAAmm") },
      { item: "Cisalhamento modelo II", fonte: Ddados.modeloII.fonte + ", " + Ddados.modeloII.pagina },
      { item: "Largura colaborante da mesa (14.6.2.2)", fonte: Ddados.larguraColaborante.fonte + ", " + Ddados.larguraColaborante.pagina },
      { item: "Vão efetivo da laje (14.6.2.4)", fonte: Ddados.vaoEfetivo.fonte + ", " + Ddados.vaoEfetivo.pagina },
      { item: "Fadiga: ψ1 por peça (0,5 vigas; 0,7 transversinas; 0,8 lajes)", fonte: Ddados.psi1FadViga.fonte + ", " + Ddados.psi1FadViga.pagina },
      { item: "Fadiga: Δfsd,fad (Tabela 23.2), αe = 10, γf = 1,0, Vc × 0,5", fonte: Ddados.dfsdRetas.fonte + ", " + Ddados.dfsdRetas.pagina + "; " + Ddados.gammaFFad.pagina }
    ];
    return out;
  }

  var InfPonteVer = { VERSAO: 1, verificar: verificar, verificarVao: verificarVao, verificarLaje: verificarLaje, cisalhamentoII: cisalhamentoII, wkLongarina: wkLongarina, flechaLongarina: flechaLongarina, fadigaFlexao: fadigaFlexao, fadigaEstribo: fadigaEstribo,
    fadigaConcreto: fadigaConcreto, asMinReal: asMinReal, propsPoly: propsPoly, polysLongarina: polysLongarina, envolvente: envolvente, premissas: premissas, dfsdDe: dfsdDe, escolherBarrasLaje: escolherBarrasLaje };
  global.InfPonteVer = InfPonteVer;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteVer;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
