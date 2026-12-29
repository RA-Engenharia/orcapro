/* =====================================================================
 * fundcorrida.js — SAPATA CORRIDA (sob parede), SAPATA DE DIVISA com VIGA DE EQUILÍBRIO e SAPATA ASSOCIADA (retangular).
 * Motor PURO (ES5). Cálculo de apoio — o engenheiro responsável confere e assina (ART).
 * Método: Bastos, "Sapatas de fundação" (UNESP, 2023) 1.7, 1.10 e 1.12 — conferido com os exemplos 6, 7, 8 e 9 da apostila
 * (tools/test-fund-corrida.js). Flexão/cortante de viga pelo js/concviga.js (NBR 6118, como o motor de vigas do app).
 *
 *   FundCorrida.calcular(e)  e.tipo = "corrida" | "divisa" | "associada"
 *   comum: solo:{sigmaAdm kPa}, mat:{fck, cob cm}, opc:{kmaj, gancho}
 *   corrida:   parede:{ap cm, phi mm}, cargas:{N kN/m}, geo:{A, h cm}, opc:{comportamento "auto"|"rigida"|"flexivel"}
 *   divisa:    p1:{ap, bp, N, phi}, p2:{ap, bp, N}, z (cm, eixo a eixo), folga (cm, face do P1 à divisa), geo:{B1, bw, h}
 *              ap = lado PARALELO à divisa; bp = lado PERPENDICULAR (na direção da viga)
 *   associada: p1:{ap, bp, N}, p2:{ap, bp, N}, z (cm), folga (vazio = P1 não é de divisa), geo:{A, B, h}, qSobre (kPa)
 *              ap = lado na direção do comprimento A (o que liga os pilares); bp = lado na direção da largura B
 *
 * MOMENTOS (característicos; opcionais, zero = como na apostila):
 *   corrida:   cargas.M (kN·m por metro, transversal à parede, na base); cargas.Mp (kN·m no plano da parede) com cargas.L (m)
 *   pilares:   p.M / p.H = momento e força na direção P1→P2 (+ empurra a resultante de P1 para P2);
 *              p.Mt / p.Ht = na direção transversal. H atua no topo da fundação (braço = h).
 * ⚠ Os momentos entram por estática (excentricidade da resultante); não são dos exemplos da apostila.
 *   associada aceita forma: "trapezoidal" (sobra1/sobra2 = sobras além das faces; geo B1/B2) e vr: true (viga de rigidez; geo bw/hv)
 * ⚠ Divisa sem viga de equilíbrio não é tratada. σadm é dado do laudo; recalque é a ferramenta própria (js/fundrecalque.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("FundDados", "./funddados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function NA() { return dep("NativArmadura", "./nativarmadura.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function cv(k, d) { var X = D(); return X ? X.v(k, d) : d; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function teto(v, p) { return Math.ceil(v / p - 1e-7) * p; }
  function areaBarra(phi) { return Math.PI * phi * phi / 400; }
  var BITOLAS = [6.3, 8, 10, 12.5, 16, 20, 25];
  var FONTE = "Bastos, Sapatas de fundação (UNESP, 2023)";

  /* barras por metro: a maior folga de espaçamento entre smin e smax que dá a área */
  function porMetro(As, phiMin, sMax) {
    var i, ult = null;
    for (i = 0; i < BITOLAS.length; i++) {
      var phi = BITOLAS[i]; if (phi < phiMin - 1e-9) continue;
      var s = Math.min(sMax, Math.floor(areaBarra(phi) * 100 / As + 1e-7)); if (!(s > 0)) continue;
      ult = { phi: phi, s: s, As: areaBarra(phi) * 100 / s };
      if (s >= cv("espacamentoMinCm", 10)) return ult;
    }
    return ult;
  }
  /* ⚠ ferro mínimo da armadura principal: 0,10 % de b·d (cm²). A sapata rígida é alta, a biela pede pouco ferro e sem o mínimo ela saía
     com menos da metade do que a mesma sapata tem no cálculo da fundação da alvenaria (js/alvfundacao.js). A NBR 6118 não fixa um mínimo
     para sapata: vale o dos dois cálculos que é mais seguro, e o memorial diz de onde vem */
  function asMinSapata(b, d) { return cv("asMinSapataFracao", 0.001) * b * d; }
  function premissaMinimo(res, calc, min, un, onde) {
    res.premissa("Armadura mínima" + onde, "0,10 % de b·d = " + fmt(min, 2) + " " + un + (min > calc ? " (manda: o cálculo pede " + fmt(calc, 2) + ")" : " (o cálculo manda: " + fmt(calc, 2) + ")"), "escolha do OrçaPRO; a NBR 6118 não fixa mínimo para sapata");
  }
  /* n barras numa largura */
  function emLargura(As, largura, cob, phiMin, sMax) {
    var i, ult = null;
    for (i = 0; i < BITOLAS.length; i++) {
      var phi = BITOLAS[i]; if (phi < phiMin - 1e-9) continue;
      var util = largura - 2 * cob - phi / 10, n = Math.max(2, Math.ceil(As / areaBarra(phi) - 1e-7), Math.ceil(util / sMax - 1e-7) + 1), s = util / (n - 1);
      ult = { phi: phi, n: n, s: s, As: n * areaBarra(phi) };
      if (s >= cv("espacamentoMinCm", 10) - 0.5) return ult;
    }
    return ult;
  }
  function material(fck) { var m = VG().material(fck, cv("fykMPa", 500), {}); return m && m.ok !== false ? m : null; }
  function tauRd2(m, fck) { return cv("tauRd2Coef", 0.27) * (1 - fck / cv("alphaV2Divisor", 250)) * m.fcd; } /* kN/cm² */
  function h0De(h) { return Math.min(h, teto(Math.max(h * cv("h0FracaoH", 1 / 3), cv("h0MinimoCm", 15)), 5)); }

  function cabecalho(res, e, fck, cob, sAdm) {
    res.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
    res.premissa("Tensão admissível do solo", fmt(sAdm, 0) + " kPa (informada: conferir com o laudo)", "projetista");
    res.premissa("Concreto e aço", "C" + fck + ", CA-50", "projetista");
    res.premissa("Cobrimento", fmt(cob, 1) + " cm", cob === cv("cobrimentoCm", 4.5) ? (D() ? D().fonteDe("cobrimentoCm") : "") : "projetista");
    res.premissa("γf, γc, γs", fmt(cv("gammaF", 1.4), 2) + " / " + fmt(cv("gammaC", 1.4), 2) + " / " + fmt(cv("gammaS", 1.15), 2), "NBR 6118 (citada pela apostila)");
    if (!(e.opc && e.opc.recalqueConferido)) res.pendencia("Recalque não calculado: conferir o estado-limite de serviço com o laudo.");
  }

  /* momento na base de um pilar (kN·m): o informado mais a força horizontal no braço h (cm) */
  /* ⚠ quem refaz o cálculo com a altura final guarda a entrada original em `_orig`: a assinatura é a dela, senão a janela
     dá o resultado como desatualizado e não deixa levar ao modelo */
  function mBase(p, k, kh, h) { return num(p[k], 0) + num(p[kh], 0) * h / 100; }
  /* menor lado a da base (perpendicular a b) para σmáx = P/(a·b)·(1 + 6e/a + fator) ≤ σ e e ≤ a/6 (unidades coerentes) */
  function ladoComExc(P, b, e, sig, fator) {
    var F = P * (1 + (fator || 0));
    return Math.max((F + Math.sqrt(F * F + 24 * sig * b * P * e)) / (2 * sig * b), 6 * e);
  }
  var PEND_PUNCAO_M = "Punção: a parcela do momento transferido (K·MSd/(Wp·d), NBR 6118 19.5.2.2) não foi somada.";

  /* ================================================================ CORRIDA */
  function corrida(e) {
    var N = NC(), par = e.parede || {}, cg = e.cargas || {}, solo = e.solo || {}, mat = e.mat || {}, geo = e.geo || {}, opc = e.opc || {};
    var ap = num(par.ap, 0), Nk = num(cg.N, 0), sAdm = num(solo.sigmaAdm, 0), fck = num(mat.fck, 25);
    if (!(ap > 0)) return N.invalido("corrida", "Informe a espessura da parede.");
    if (!(Nk > 0)) return N.invalido("corrida", "Informe a carga por metro de parede (kN/m).");
    if (!(sAdm > 0)) return N.invalido("corrida", "Informe a tensão admissível do solo (σadm, do laudo).");
    var m = material(fck); if (!m) return N.invalido("corrida", "fck fora do intervalo do motor (C20 a C50).");
    var cob = num(mat.cob, cv("cobrimentoCm", 4.5)), gf = cv("gammaF", 1.4), div = cv("rigidezDivisor", 3), tipo = opc.comportamento || "auto";
    var kmaj = num(opc.kmaj, cv("kmajFlexivel", 1.05)), phiMin = num(par.phiSapata, 8);
    /* momento no plano da parede: acréscimo de ponta 6·M/L² tomado para o trecho todo (a favor da segurança);
       momento transversal: σmáx = Ne/A·(1 + 6e/A), e a sapata é armada com a carga uniforme equivalente */
    var Mp = Math.abs(num(cg.Mp, 0)), Lp = num(cg.L, 0), dN = Mp > 0 && Lp > 0 ? 6 * Mp / (Lp * Lp) : 0, Ne = Nk + dN;
    var Mt = Math.abs(num(cg.M, 0)), eM = Mt / Ne * 100; /* cm */
    var A = num(geo.A, 0) || Math.max(teto(eM > 0 ? ladoComExc(kmaj * Ne, 100, eM, sAdm / 1e4, 0) : kmaj * Ne / sAdm * 100, 5), cv("dimensaoMinimaCm", 60));
    var fe = 1 + 6 * eM / A, Neq = Ne * fe;
    var c = (A - ap) / 2; if (!(c > 0)) return N.invalido("corrida", "A largura da sapata precisa ser maior que a parede.");
    var phiP = num(par.phi, 0), lb = phiP > 0 ? VG().ancoragemNecessaria(phiP, m, 1, 1, { gancho: opc.gancho !== false }).lbNec : 0;
    function calcH(h) {
      var d = h - cob - phiMin / 20 - 0.05, rig = h >= (A - ap) / div - 1e-9;
      var V = Neq / 2 * (1 - ap / A), M = Neq * (A - ap) / 800, As = rig ? gf * Neq * (A - ap) / (8 * d) / m.fyd : gf * M * 100 / (0.85 * d * m.fyd), AsCalc = As;
      As = Math.max(AsCalc, asMinSapata(100, d));
      var b = porMetro(Math.max(As, 0.1), phiMin, cv("espacamentoMaxCm", 20));
      var VRd1 = 0.25 * m.fctd * Math.max(1, 1.6 - d / 100) * (1.2 + 40 * Math.min(0.02, (b ? b.As : As) / (100 * d))) * 100 * d;
      return { h: h, d: d, rigida: rig, T: rig ? Neq * (A - ap) / (8 * d) : null, V: V, M: M, AsCalc: AsCalc, As: As, barras: b, VRd1: VRd1, VSd: gf * V };
    }
    var h = num(geo.h, 0), imposto = h > 0;
    if (!imposto) {
      var rigidaPedida = tipo !== "flexivel";
      h = rigidaPedida ? teto(Math.max((A - ap) / div, (A - ap) / 4 + cob + 1, lb + cob + 1, 20), 5) : teto(Math.max(c / 2, lb + cob + 1, 15), 5);
      if (tipo === "flexivel") while (calcH(h).VSd > calcH(h).VRd1 && h < 200) h += 5;
    }
    var k = calcH(h); if (!(k.d > 0)) return N.invalido("corrida", "Altura menor que o cobrimento.");
    var d = num(geo.d, k.d); if (num(geo.d, 0) > 0) { k = calcH(h); k.d = d; k.AsCalc = k.rigida ? gf * Neq * (A - ap) / (8 * d) / m.fyd : gf * k.M * 100 / (0.85 * d * m.fyd); k.As = Math.max(k.AsCalc, asMinSapata(100, d)); k.T = k.rigida ? Neq * (A - ap) / (8 * d) : null; k.barras = porMetro(k.As, phiMin, cv("espacamentoMaxCm", 20)); }
    var asDist = Math.max(0.2 * k.As, 0.9), dist = porMetro(asDist, 5, 33), h0 = num(geo.h0, 0) || h0De(h);
    var res = N.novo("corrida");
    cabecalho(res, e, fck, cob, sAdm);
    res.premissa("Faixa calculada", "1 m de comprimento de parede; carga centrada", FONTE);
    res.premissa("Peso próprio e solo (Kmaj)", fmt(kmaj, 2), FONTE);
    res.premissa("Comportamento", k.rigida ? "rígida (h ≥ (A − ap)/3): método das bielas" : "flexível: momento no eixo e cortante na face da parede", FONTE);
    var sMed = kmaj * Ne / (A / 100), sMax = sMed * fe;
    /* ⚠ 6·M/L² só vale com o comprimento todo comprimido (e ≤ L/6, ou seja ΔN ≤ N). Além disso a outra ponta levanta e a pressão
       real passa da calculada: com a resultante na ponta da sapata, a conta dava "atende" */
    if (dN > 0) res.ver("Momento no plano da parede: comprimento todo comprimido (6·M/L² ≤ N)", dN, Nk, "kN/m", { fonte: "e ≤ L/6 na direção da parede", obs: dN > Nk ? "a ponta da sapata levanta: aumente o comprimento ou a carga" : "" });
    if (Mp > 0 && !(Lp > 0)) res.ver("Momento no plano da parede sem o comprimento do trecho", 1, 0, "", { obs: "informe o comprimento L da parede" });
    if (dN > 0) res.premissa("Momento no plano da parede", "+" + fmt(dN, 1) + " kN/m (6·M/L², ponta do trecho, aplicado ao comprimento todo)", "estática");
    if (eM > 0) {
      res.premissa("Momento transversal", "e = " + fmt(eM, 1) + " cm; armadura com a pressão máxima uniforme (a favor da segurança)", "estática");
      /* no núcleo manda a ponta DESCARREGADA pelo momento no plano: menos carga, mais excentricidade */
      if (Nk > dN) res.ver("Excentricidade no núcleo (e ≤ A/6)", Mt / (Nk - dN) * 100, A / 6, "cm", { fonte: "base toda comprimida" + (dN > 0 ? ", na ponta com N − 6·M/L²" : "") });
    }
    res.ver("Tensão no solo", sMax, sAdm, "kPa", { fonte: eM > 0 ? "σmáx = Kmaj·N/A·(1 + 6e/A)" : "σ = Kmaj·N/A por metro" });
    res.ver("Largura mínima", cv("dimensaoMinimaCm", 60), A, "cm", { norma: "NBR 6122", item: "7.7.1" });
    if (k.rigida) res.ver("Bielas: altura útil mínima (A − ap)/4", (A - ap) / 4, d, "cm", { fonte: FONTE + " eq. 1.31" });
    res.ver("Armadura principal", k.As, k.barras ? k.barras.As : 0, "cm²/m", { fonte: k.As > k.AsCalc ? "mínimo de 0,10 % de b·d" : k.rigida ? "T = N(A − ap)/(8d)" : "As = Md/(0,85·d·fyd)" });
    premissaMinimo(res, k.AsCalc, asMinSapata(100, d), "cm²/m", "");
    res.ver("Armadura de distribuição", asDist, dist ? dist.As : 0, "cm²/m", { fonte: "0,9 cm²/m ou As/5" });
    var tau = gf * Neq / (2 * (ap + 100) * d), t2 = tauRd2(m, fck);
    res.ver("Compressão diagonal (contorno C)", tau * 10, t2 * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
    if (!k.rigida) res.ver("Cortante na face da parede (sem estribo)", k.VSd, k.VRd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", fonte: "VRd1 = τRd·k·(1,2 + 40ρ1)·bw·d" });
    if (phiP > 0) res.ver("Ancoragem das barras da parede", lb, d, "cm", { norma: "NBR 6118", item: "9.4.2" });
    else res.pendencia("Ancoragem das barras verticais da parede não conferida (informe a bitola).");
    var det = detCorrida({ A: A, h: h, h0: h0, d: d, ap: ap, cob: cob, b: k.barras, dist: dist });
    var vol = (A * h0 + (h - h0) * (A + ap + 6) / 2) / 1e4; /* m³ por metro */
    return res.fechar({ tipo: "corrida", assinatura: N.assinatura(e), rigida: k.rigida, dims: { A: A, h: h, h0: h0, d: d, ap: ap, c: c, cob: cob }, esforcos: { T: k.T, V: k.V, M: k.M, sMed: sMed, sMax: sMax, e: eM, Neq: Neq, tau: tau * 10 },
      As: k.As, AsCalc: k.AsCalc, barras: k.barras, AsDist: asDist, dist: dist, detalhe: det,
      quantitativos: { concretoM3m: vol, formaM2m: 2 * h0 / 100, acoKgm: det.tabela ? det.tabela.totalKg / 2 : null } });
  }
  function detCorrida(q) {
    var na = NA(), pos = [], L = 200, b = q.b, ds = q.dist, C = CD();
    var yA = q.cob + b.phi / 20, perna = Math.max(0, Math.min(q.h0 - 10, q.h0 - 2 * q.cob));
    var nA = Math.floor(L / b.s) || 1, cps = [], i;
    for (i = 0; i < nA; i++) cps.push([0, yA, -L / 2 + b.s / 2 + i * b.s]);
    pos.push(na.posicao({ id: "N1", elemento: "Sapata corrida", nome: "principal c/" + b.s + " (2 m)", phi: b.phi, pontos: na.barraComGanchos("x", q.A - 2 * q.cob, perna), copias: cps }));
    var util = q.A - 2 * q.cob - ds.phi / 10, nD = Math.max(2, Math.ceil(util / ds.s - 1e-7) + 1);
    pos.push(na.posicao({ id: "N2", elemento: "Sapata corrida", nome: "distribuição c/" + ds.s, phi: ds.phi, pontos: [[0, yA + b.phi / 20 + ds.phi / 20, -L / 2 + q.cob], [0, yA + b.phi / 20 + ds.phi / 20, L / 2 - q.cob]], copias: na.distribuir(nD, util).map(function (x) { return [x, 0, 0]; }) }));
    var a2 = q.ap + 6;
    var det = { posicoes: pos, tabela: C ? C.tabelaAco(pos) : null, comprimento: L };
    det.concreto = [{ tipo: "prisma", base: na.ret(q.A, L), y0: 0, y1: q.h0 }, { tipo: "prisma", base: na.ret(q.A, L), topo: na.ret(a2, L), y0: q.h0, y1: q.h }, { tipo: "prisma", base: na.ret(q.ap, L), y0: q.h, y1: q.h + 60, esboco: true }];
    return det;
  }

  /* ---------------- sapata sob um pilar de divisa, na direção A1 (paralela à divisa): CEB-70 a partir da face da viga */
  function sapataDivisa(res, q) {
    var m = q.m, gf = cv("gammaF", 1.4), d = q.h - q.cob - 0.5, xA = (q.A1 - q.bw) / 2 + cv("cebSecaoFracaoAp", 0.15) * q.bw;
    var R1 = q.Req || q.R1, p = R1 / (q.A1 * q.B1), M = p * xA * xA * q.B1 / 2, AsCalc = gf * M / (cv("cebBracoZ", 0.85) * d * m.fyd), As = Math.max(AsCalc, asMinSapata(q.B1, d));
    var b = emLargura(Math.max(As, 0.1), q.B1, q.cob, 8, cv("espacamentoMaxCm", 20));
    var asM = Math.max(0.2 * As / (q.B1 / 100), 0.9), dist = porMetro(asM, 5, 33);
    res.ver("Sapata P1: rígida (h ≥ (A1 − bw)/3)", (q.A1 - q.bw) / 3, q.h, "cm", { norma: "NBR 6118", item: "22.6.1", soAviso: true });
    res.ver("Sapata P1: armadura principal (paralela à divisa)", As, b.As, "cm²", { fonte: As > AsCalc ? "mínimo de 0,10 % de b·d" : FONTE + " 1.10.4" });
    premissaMinimo(res, AsCalc, asMinSapata(q.B1, d), "cm²", " da sapata P1");
    var tau = gf * R1 / (2 * q.B1 * d);
    res.ver("Sapata P1: compressão diagonal nas faces da viga", tau * 10, tauRd2(m, q.fck) * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1", fonte: "contorno = as duas faces da viga (adotado pelo OrçaPRO)" });
    return { d: d, xA: xA, M: M, AsCalc: AsCalc, As: As, barras: b, dist: dist, AsDist: asM };
  }

  /* ================================================================ DIVISA + VIGA DE EQUILÍBRIO */
  function divisa(e) {
    var N = NC(), p1 = e.p1 || {}, p2 = e.p2 || {}, solo = e.solo || {}, mat = e.mat || {}, geo = e.geo || {}, opc = e.opc || {};
    var ap1 = num(p1.ap, 0), bp1 = num(p1.bp, 0), N1 = num(p1.N, 0), ap2 = num(p2.ap, 0), bp2 = num(p2.bp, 0), N2 = num(p2.N, 0);
    var z = num(e.z, 0), f = num(e.folga, 2.5), sAdm = num(solo.sigmaAdm, 0), fck = num(mat.fck, 25);
    if (!(ap1 > 0 && bp1 > 0 && ap2 > 0 && bp2 > 0)) return N.invalido("divisa", "Informe os lados dos dois pilares.");
    if (!(N1 > 0 && N2 > 0)) return N.invalido("divisa", "Informe a carga vertical característica dos dois pilares.");
    if (!(z > 0)) return N.invalido("divisa", "Informe a distância entre os eixos dos pilares.");
    if (!(sAdm > 0)) return N.invalido("divisa", "Informe a tensão admissível do solo (σadm, do laudo).");
    var m = material(fck); if (!m) return N.invalido("divisa", "fck fora do intervalo do motor (C20 a C50).");
    var cob = num(mat.cob, 4), gf = cv("gammaF", 1.4), kmaj = num(opc.kmaj, cv("kmajRigida", 1.1)), sig = sAdm / 1e4; /* kN/cm² */
    /* momentos de P1 na base (kN·cm): na direção da viga (a viga absorve) e paralelo à divisa (fica na sapata) */
    var hm = num(opc.hMom, 0) || num(geo.h, 0) || 60, M1 = mBase(p1, "M", "H", hm) * 100, M1t = Math.abs(mBase(p1, "Mt", "Ht", hm)) * 100;
    function ladoA1(R, B) { var e = M1t / R; return e > 0 ? ladoComExc(kmaj * R, B, e, sig, 0) : kmaj * R / sig / B; }

    /* ---- pré-dimensionamento da sapata de divisa (Bastos 1.10.2): R1 = N1·z/(z − e1), tolerância de 5 % */
    var R = 1.2 * N1, B1 = num(geo.B1, 0), R1 = 0, e1 = 0, i;
    for (i = 0; i < 40; i++) {
      var Bt = num(geo.B1, 0) || teto(Math.sqrt(kmaj * R / sig / 2), 5);
      e1 = Bt / 2 - bp1 / 2 - f;
      if (!(z - e1 > 0)) return N.invalido("divisa", "Os pilares estão perto demais para uma viga de equilíbrio: use sapata associada.");
      var R2 = (N1 * z - M1) / (z - e1); B1 = Bt;
      if (!(R2 > 0)) return N.invalido("divisa", "O momento do pilar P1 passa do que o peso dele equilibra: revise as cargas.");
      if (R >= 0.95 * R2 - 1e-6 && R <= 1.05 * R2 + 1e-6) { R1 = R2; break; }
      R = R2;
    }
    if (!R1) return N.invalido("divisa", "A iteração da sapata de divisa não convergiu: informe o lado B1.");
    var A1 = teto(ladoA1(R1, B1), 5), e1t = M1t / R1, fe1 = 1 + 6 * e1t / A1;
    var bw = num(geo.bw, 0) || Math.max(25, teto(ap1 + 5, 5));
    var h = num(geo.h, 0) || teto(Math.max((A1 - bw) / 3, 40), 5), impostoH = num(geo.h, 0) > 0;

    /* ---- viga: diagramas (Bastos 1.10.1), x a partir da face do pilar de divisa */
    var p = R1 / B1, q1 = N1 / bp1, V1L = bp1 * (p - q1), M1L = bp1 * bp1 / 2 * (p - q1), V2L = p * B1 - q1 * bp1;
    var xm = q1 * bp1 / p, M2L = p * B1 * B1 / 2 - q1 * bp1 * (B1 - bp1 / 2);
    /* diagrama com o binário M1 aplicado no eixo do pilar (+ para o lado de P2); sem momento, o máximo é o da apostila */
    function Mx(x, depois) { var s = p * Math.pow(Math.min(x, B1), 2) / 2 - (x > B1 ? p * B1 * (B1 - x) : 0); s -= x < bp1 ? q1 * x * x / 2 : q1 * bp1 * (x - bp1 / 2); return s + (x > bp1 / 2 || (depois && x === bp1 / 2) ? M1 : 0); }
    var Mmax = xm <= B1 ? p * xm * xm / 2 - q1 * bp1 * (xm - bp1 / 2) : M2L, Mpos = 0, xmax = xm;
    if (M1) {
      Mmax = 0; [bp1 / 2, bp1, Math.min(xm, B1), B1].forEach(function (x) { [Mx(x, false), Mx(x, true)].forEach(function (mv) { if (mv < Mmax) { Mmax = mv; xmax = x; } if (mv > Mpos) Mpos = mv; }); });
    }
    var Md = gf * Math.abs(Mmax), Vsd1 = gf * Math.max(Math.abs(V1L), Math.abs(V2L)), phiP = num(p1.phi, 12.5); /* ⚠ o maior dos dois lados do trecho sobre a sapata: com pilar largo ou momento, o da ponta interna passa do da face */
    function viga(b, hh) {
      var d = hh - 5, sec = { bw: b, h: hh, d: d, dl: 5 }, fl = VG().flexao(sec, Math.max(Md, gf * Mpos), m), min = VG().asMin(sec, m), cs = VG().cisalhamento(sec, Vsd1, m);
      return { d: d, fl: fl, min: min, cs: cs, sec: sec };
    }
    var v = viga(bw, h), voltas = 0;
    while (voltas++ < 30 && !impostoH && (!v.fl.ok || v.fl.dupla || !v.cs.ok)) { if (!num(geo.bw, 0) && bw < h / 2) bw += 5; else h += 5; v = viga(bw, h); }
    if (!v.fl.ok) return N.invalido("divisa", "A viga de equilíbrio não comporta o momento: " + v.fl.motivo);
    /* momento favorável grande pode tracionar embaixo: a inferior cobre o Mpos */
    var flInf = Mpos > 0 ? VG().flexao(v.sec, gf * Mpos, m) : null, flSup = M1 ? VG().flexao(v.sec, Md, m) : v.fl;
    var d = v.d, asTop = Math.max(flSup.ok ? flSup.As : v.fl.As, v.min.As), asInf = Math.max(v.min.AsRho, flInf && flInf.ok ? flInf.As : 0), asCost = 0.4 * asTop;
    var pe = VG().pele(bw, h, d, h - 2 * 6);

    var res = N.novo("divisa");
    cabecalho(res, e, fck, cob, sAdm);
    res.premissa("Peso próprio e solo (Kmaj)", fmt(kmaj, 2), FONTE);
    res.premissa("Esquema", "viga de equilíbrio (alavanca) ligando o pilar de divisa P1 ao pilar interno P2; reação do solo uniforme na sapata de divisa", FONTE);
    if (M1 || M1t) {
      res.premissa("Momentos de P1 na base", "na direção da viga " + fmt(M1 / 100, 1) + " kN·m (entra em R1 e no diagrama); paralelo à divisa " + fmt(M1t / 100, 1) + " kN·m (excentricidade na sapata)", "estática");
      res.pendencia(PEND_PUNCAO_M);
    }
    if (M1t) res.ver("Sapata P1: excentricidade no núcleo (e ≤ A1/6)", e1t, A1 / 6, "cm", { fonte: "base toda comprimida" });
    res.ver("Tensão no solo sob a sapata de divisa", kmaj * R1 / (A1 * B1) * 1e4 * fe1, sAdm, "kPa", { fonte: M1t ? "σ = Kmaj·R1/(A1·B1)·(1 + 6e/A1)" : "σ = Kmaj·R1/(A1·B1)" });
    res.ver("Relação A1/B1", A1 / B1, 3, "", { soAviso: true, fonte: FONTE + " 1.10.2" });
    res.ver("Largura da viga (bw ≥ ap1 + 5 cm)", ap1 + 5, bw, "cm", { fonte: FONTE + " 1.10.3" });
    if (v.cs.ok) res.ver("Viga: biela comprimida (VSd ≤ VRd2)", Vsd1, v.cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
    else res.ver("Viga: biela comprimida (VSd ≤ VRd2)", Vsd1, v.cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: v.cs.motivo });
    res.ver("Viga: seção sem armadura dupla (x/d ≤ 0,45)", v.fl.dupla ? 1 : 0, 0, "", { soAviso: true });
    var lb = VG().ancoragemNecessaria(phiP, m, 1, 1, { gancho: opc.gancho !== false }).lbNec;
    res.ver("Ancoragem das barras do pilar na viga", lb, d, "cm", { norma: "NBR 6118", item: "9.4.2" });
    var barTop = emBarras(asTop, bw, cob, 10), barInf = emBarras(asInf, bw, cob, 10), barCost = emBarras(asCost, bw, cob, 8);
    res.ver("Viga: armadura superior", asTop, barTop.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
    res.ver("Viga: armadura inferior" + (flInf ? "" : " (mínima)"), asInf, barInf.As, "cm²", { norma: "NBR 6118", item: "17.3.5.2.1" });
    var est1 = v.cs.ok ? estribos(v.cs.AswS, bw, v.cs.smax, v.cs.stmax, cob) : null;
    var v2 = VG().cisalhamento(v.sec, gf * Math.abs(V2L), m), est2 = v2.ok ? estribos(v2.AswS, bw, v2.smax, v2.stmax, cob) : null;
    if (est1) res.ver("Viga: estribos sobre a sapata de divisa", v.cs.AswS, est1.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else res.ver("Viga: estribos sobre a sapata de divisa", v.cs.AswS || 1, 0, "cm²/m", { obs: "aumente a seção" });
    if (est2) res.ver("Viga: estribos no vão", v2.AswS, est2.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" });
    if (pe.necessaria) res.premissa("Armadura de pele", fmt(pe.AsFace, 2) + " cm² por face (h > 60 cm)", "NBR 6118 17.3.5.2.3");
    var s1 = sapataDivisa(res, { m: m, fck: fck, h: h, cob: cob, A1: A1, B1: B1, R1: R1, Req: R1 * fe1, bw: bw });

    /* ---- sapata do pilar interno: pode descontar metade do alívio (Bastos 1.10.7) */
    /* alívio (ΔN > 0) só pela metade; se o momento favorável reduz R1 abaixo de N1, P2 recebe a diferença inteira */
    var dN = R1 - N1, N2r = dN > 0 ? N2 - dN / 2 : N2 - dN, FS = dep("FundSapata", "./fundsapata.js");
    var s2 = FS.calcular({ pilar: { ap: ap2, bp: bp2, phi: phiP, gancho: opc.gancho !== false }, cargas: { N: N2r, MA: num(p2.M, 0), MB: num(p2.Mt, 0), HA: num(p2.H, 0), HB: num(p2.Ht, 0) }, solo: { sigmaAdm: sAdm }, mat: { fck: fck, cob: cob }, geo: {}, opc: { kmaj: kmaj, recalqueConferido: true } });
    res.premissa("Alívio do pilar interno", "N2 − ΔN/2 = " + fmt(N2r, 1) + " kN (ΔN = R1 − N1 = " + fmt(dN, 1) + " kN)", FONTE + " 1.10.7");
    if (!s2.ok) res.ver("Sapata P2", 1, 0, "", { obs: s2.motivo });
    else s2.verificacoes.forEach(function (x) { res.ver("Sapata P2: " + x.nome, x.solicitante, x.resistente, x.unidade, { norma: x.norma, item: x.item, fonte: x.fonte, obs: x.obs, soAviso: x.sit === "atencao", ressalva: x.sit === "atencao" }); });
    res.pendencia("Detalhe dos laços e cobrimento do diagrama de momentos da viga: conferir no projeto executivo.");
    /* a força horizontal usa a altura como braço: se a altura calculada mudou, refaz com ela */
    if (!opc.hMom && (num(p1.H, 0) || num(p1.Ht, 0)) && Math.abs(h - hm) > 0.5) { var o2 = {}, kk; for (kk in opc) o2[kk] = opc[kk]; o2.hMom = h; var e2 = {}; for (kk in e) e2[kk] = e[kk]; e2.opc = o2; e2._orig = e; return divisa(e2); }
    var det = detDivisa({ A1: A1, B1: B1, h: h, d: d, bw: bw, cob: cob, ap1: ap1, bp1: bp1, ap2: ap2, bp2: bp2, z: z, f: f, e1: e1, barTop: barTop, barInf: barInf, barCost: barCost, est1: est1, est2: est2, pele: pe, s1: s1, s2: s2 });
    var h0 = h0De(h), vol1 = (A1 * B1 * h) / 1e6, volV = bw * h * Math.max(0, z - (B1 - bp1 / 2 - f) - (s2.ok ? s2.dims.A / 2 : 0)) / 1e6;
    return res.fechar({ tipo: "divisa", assinatura: N.assinatura(e._orig || e), dims: { A1: A1, B1: B1, h: h, h0: h0, d: d, bw: bw, e1: e1, z: z, f: f, ap1: ap1, bp1: bp1, ap2: ap2, bp2: bp2, cob: cob }, R1: R1, dN: dN, N2r: N2r,
      esforcos: { V1L: V1L, M1L: M1L + M1, V2L: V2L, M2L: M2L + M1, xmax: xmax, Mmax: Mmax, Mpos: Mpos, M1: M1, p: p, q1: q1 },
      viga: { AsTop: asTop, AsInf: asInf, AsCost: asCost, Asw1: v.cs.ok ? v.cs.AswS : null, Asw2: v2.ok ? v2.AswS : null, top: barTop, inf: barInf, cost: barCost, est1: est1, est2: est2, pele: pe },
      sapata1: s1, sapata2: s2, detalhe: det,
      quantitativos: { concretoM3: vol1 + volV + (s2.ok ? s2.quantitativos.concretoM3 : 0), acoKg: det.tabela ? det.tabela.totalKg : null } });
  }
  function emBarras(As, b, cob, phiMin) {
    var i, util = b - 2 * cob - 1.3, out = null;
    for (i = 0; i < BITOLAS.length; i++) {
      var phi = BITOLAS[i]; if (phi < phiMin - 1e-9) continue;
      var n = Math.max(2, Math.ceil(As / areaBarra(phi) - 1e-7)), maxLinha = Math.max(2, Math.floor((util + 2) / (phi / 10 + 2)));
      out = { n: n, phi: phi, As: n * areaBarra(phi), camadas: Math.ceil(n / maxLinha) };
      if (n <= maxLinha) return out;
    }
    return out;
  }
  /* estribo com 2, 4 ou 6 ramos: o afastamento entre ramos (st) tem de respeitar stmáx */
  function estribos(AswS, bw, smax, stmax, cob) {
    var ramos, lista = [5, 6.3, 8, 10, 12.5], i;
    for (ramos = 2; ramos <= 12; ramos += 2) {
      var st = (bw - 2 * cob - 0.8) / (ramos - 1); if (st > stmax + 1e-9) continue;
      for (i = 0; i < lista.length; i++) {
        var phi = lista[i], s = Math.floor(Math.min(smax, ramos * areaBarra(phi) * 100 / AswS) * 2) / 2;
        if (s >= cv("estriboEspMinCm", 7)) return { ramos: ramos, phi: phi, s: s, AswS: ramos * areaBarra(phi) * 100 / s };
      }
    }
    return null;
  }
  function deslocar(p, dx, dy, dz) {
    var q = {}, k; for (k in p) q[k] = p[k];
    if (p.barras) q.barras = p.barras.map(function (b) { return b.map(function (v) { return [v[0] + dx, v[1] + dy, v[2] + dz]; }); });
    else q.copias = p.copias.map(function (c) { return [c[0] + dx, c[1] + dy, c[2] + dz]; });
    return q;
  }
  /* barras longitudinais (ao longo de x) e estribos de uma viga entre x0 e x1, seção bw × h, centrada em z */
  function armarViga(pos, q) {
    var na = NA(), L = q.x1 - q.x0 - 2 * q.cob, xm = (q.x0 + q.x1) / 2, a = q.bw / 2 - q.cob - 1.2;
    function linha(n, y) { return na.distribuir(n, 2 * a).map(function (z) { return [xm, y, z]; }); }
    function longit(id, nome, b, y, dy, perna) {
      var porLinha = Math.ceil(b.n / b.camadas), c, falta = b.n, cps = [];
      for (c = 0; c < b.camadas; c++) { var n = Math.min(porLinha, falta); falta -= n; cps = cps.concat(linha(n, y + c * dy)); }
      pos.push(na.posicao({ id: id, elemento: q.elemento, nome: nome, phi: b.phi, pontos: perna ? na.barraComGanchos("x", L, perna).map(function (v) { return [v[0], v[1] * (dy < 0 ? -1 : 1), v[2]]; }) : [[-L / 2, 0, 0], [L / 2, 0, 0]], copias: cps }));
    }
    longit("V1", "viga: superior " + q.top.n + "φ" + fmt(q.top.phi, 1), q.top, q.h - q.cob - 1.2, -(q.top.phi / 10 + 2), Math.min(30, q.h - 2 * q.cob - 6));
    longit("V2", "viga: inferior", q.inf, q.cob + 1.2, q.inf.phi / 10 + 2, 0);
    function estr(id, nome, est, de, ate) {
      if (!est || ate - de < 1) return;
      var n = Math.max(1, Math.floor((ate - de) / est.s) + 1), ys = [], i, larg = q.bw, r;
      var E = na.estriboRet(larg, q.h, q.cob, est.phi, "zy"), cps = [];
      for (i = 0; i < n; i++) cps.push([de + i * est.s, q.h / 2, 0]);
      pos.push(na.posicao({ id: id, elemento: q.elemento, nome: nome + " " + est.ramos + " ramos φ" + fmt(est.phi, 1) + " c/" + fmt(est.s, 1), phi: est.phi, pontos: E.pontos, comprimentoCm: E.comprimentoCm, copias: cps }));
      if (est.ramos > 2) {
        var zs = na.distribuir(est.ramos, q.bw - 2 * q.cob - 1).slice(1, -1); ys = [];
        for (i = 0; i < n; i++) for (r = 0; r < zs.length; r++) ys.push([de + i * est.s, 0, zs[r]]);
        pos.push(na.posicao({ id: id + "r", elemento: q.elemento, nome: "ramos internos", phi: est.phi, pontos: [[0, q.cob, 0], [0, q.h - q.cob, 0]], copias: ys }));
      }
    }
    estr("V3", "estribo sobre a sapata", q.est1, q.x0 + q.cob, q.xs);
    estr("V4", "estribo do vão", q.est2 || q.est1, q.xs + (q.est2 ? q.est2.s : 10), q.x1 - q.cob);
  }
  function detDivisa(q) {
    /* origem: eixo do pilar de divisa; x aponta para o pilar P2 */
    var na = NA(), C = CD(), pos = [], xDiv = -q.bp1 / 2 - q.f, xS1 = xDiv + q.B1 / 2, h0 = h0De(q.h);
    var s2A = q.s2 && q.s2.ok ? q.s2.dims.A : q.ap2 + 100, h2 = q.s2 && q.s2.ok ? q.s2.dims.h : q.h;
    /* sapata P1: barras principais ao longo de z (paralelas à divisa), distribuídas em B1; distribuição ao longo de x */
    var y1 = q.cob + q.s1.barras.phi / 20, perna = Math.max(0, h0 - 10);
    pos.push(na.posicao({ id: "N1", elemento: "Sapata P1", nome: "principal c/" + fmt(q.s1.barras.s, 1), phi: q.s1.barras.phi, pontos: na.barraComGanchos("z", q.A1 - 2 * q.cob, perna), copias: na.distribuir(q.s1.barras.n, q.B1 - 2 * q.cob - 1).map(function (x) { return [xS1 + x, y1, 0]; }) }));
    var nD = Math.max(2, Math.ceil((q.A1 - 2 * q.cob) / q.s1.dist.s) + 1);
    pos.push(na.posicao({ id: "N2", elemento: "Sapata P1", nome: "distribuição c/" + q.s1.dist.s, phi: q.s1.dist.phi, pontos: [[-(q.B1 / 2 - q.cob), 0, 0], [q.B1 / 2 - q.cob, 0, 0]], copias: na.distribuir(nD, q.A1 - 2 * q.cob - 1).map(function (z) { return [xS1, y1 + q.s1.barras.phi / 20 + q.s1.dist.phi / 20, z]; }) }));
    armarViga(pos, { elemento: "Viga de equilíbrio", x0: xDiv, x1: q.z + q.ap2 / 2, xs: xDiv + q.B1, bw: q.bw, h: q.h, cob: q.cob, top: q.barTop, inf: q.barInf, est1: q.est1, est2: q.est2 });
    if (q.pele.necessaria) {
      var n = q.pele.nPorFace || 3, ys = [], i;
      for (i = 1; i <= n; i++) ys.push(q.h * i / (n + 1));
      var cps = []; ys.forEach(function (y) { cps.push([(xDiv + q.z) / 2, y, -(q.bw / 2 - q.cob)], [(xDiv + q.z) / 2, y, q.bw / 2 - q.cob]); });
      var Lp = q.z - xDiv - 2 * q.cob;
      pos.push(na.posicao({ id: "V5", elemento: "Viga de equilíbrio", nome: "pele", phi: q.pele.phi || 8, pontos: [[-Lp / 2, 0, 0], [Lp / 2, 0, 0]], copias: cps }));
    }
    if (q.s2 && q.s2.ok) q.s2.detalhe.posicoes.forEach(function (p, i) { var m = deslocar(p, q.z, 0, 0); m.id = "P2-" + (p.id || i + 1); m.elemento = "Sapata P2"; pos.push(m); });
    var lastro = 5;
    var conc = [
      { tipo: "prisma", base: na.ret(q.B1, q.A1, xS1, 0), y0: 0, y1: h0 },
      { tipo: "prisma", base: na.ret(q.B1, q.A1, xS1, 0), topo: na.ret(q.B1, q.bw + 6, xS1, 0), y0: h0, y1: q.h },
      { tipo: "prisma", base: na.ret(q.z - (xDiv + q.B1), q.bw, (q.z + xDiv + q.B1) / 2, 0), y0: q.h - Math.min(q.h, h2), y1: q.h },
      { tipo: "prisma", base: na.ret(q.bp1, q.ap1, 0, 0), y0: q.h, y1: q.h + 50, esboco: true },
      { tipo: "prisma", base: na.ret(q.ap2, q.bp2, q.z, 0), y0: h2, y1: q.h + 50, esboco: true }
    ];
    if (q.s2 && q.s2.ok) q.s2.detalhe.concreto.slice(0, 2).forEach(function (s) { var c = {}, k; for (k in s) c[k] = s[k]; c.base = s.base.map(function (v) { return [v[0] + q.z, v[1]]; }); if (s.topo) c.topo = s.topo.map(function (v) { return [v[0] + q.z, v[1]]; }); conc.push(c); });
    return { posicoes: pos, tabela: C ? C.tabelaAco(pos) : null, concreto: conc, lastro: lastro, xS1: xS1, xDiv: xDiv, s2A: s2A, h2: h2 };
  }

  /* ================================================================ ASSOCIADA */
  /* x = eixo do pilar a partir da ponta da sapata; a = distância até o contorno C' (cm) */
  function folgaPonta(x, ap, A) { return Math.max(0, Math.min(x - ap / 2, A - x - ap / 2)); }
  function pertoDaPonta(x, ap, A, a) { return folgaPonta(x, ap, A) < a - 1e-9; }
  /* contorno C' aberto na ponta: o reduzido do pilar de borda (19.5.2.3) mais os dois trechos retos na folga c até a ponta.
     Com c = 0 é o próprio pilar de borda. O solo dentro do contorno que cabe na sapata alivia a força, como no pilar interno.
     ⚠ a norma só dá o pilar encostado na borda; os trechos retos na folga são extensão nossa (a mesma ideia do contorno
     aberto do Eurocode 2, 6.4.2) */
  function puncaoNaPonta(CPx, q, a, d, c, Fd, sigD, Md) {
    var gb = { forma: "ret", posicao: "borda", c1: q.ap, c2: q.bp }, ub = CPx.contorno(gb, a, d).u, u = ub + 2 * c;
    var area = q.ap * q.bp + 2 * a * q.ap + a * q.bp + Math.PI * a * a / 2 + c * (2 * a + q.bp), F = Math.max(0, Fd - sigD * area);
    /* ⚠ o momento soma inteiro, sem o alívio FSd·e* do contorno de borda: o sinal que alivia muda da ponta esquerda para a direita, e
       na direita um momento que empurra para fora da sapata estava ganhando desconto */
    var tau = F / (u * d);
    CPx.contorno(gb, a, d).termos[0].forEach(function (t) { tau += t.K * Math.abs(Md[t.eixo === "1" ? 0 : 1]) / (t.Wp * d); });
    return { tau: tau, u: u, F: F };
  }

  /* A forma permite os erros de punção que existiram desde a 1.2.637? Só pela geometria (cm), para achar no modelo as peças
     calculadas antes. Não diz que reprova: a carga não fica no modelo.
     ⚠ é TODA sapata flexível, não só a de pilar perto da ponta (o erro corrigido na 1.2.653): o contorno mais perto que 2d e a
     menor pressão do solo também reprovam pilar com folga na ponta. A rígida não tem essa conta e fica fora.
     q = { A, B, h, x1, x2, ap1, bp1, ap2, bp2 } */
  function associadaARever(q) {
    var c1 = q.x1 - q.ap1 / 2, c2 = q.A - q.x2 - q.ap2 / 2, cL = Math.max(c1, c2), cT = (q.B - Math.min(q.bp1, q.bp2)) / 2;
    return q.h > 0 && !(q.h >= 2 * cL / 3 - 0.1 && q.h >= 2 * cT / 3 - 0.1);
  }
  var CONFERENCIA = 3;   /* carimbo da peça levada ao modelo: mudou a conta da associada para mais exigente → sobe */

  /* TRAPEZOIDAL (Bastos 1.12.3): o trapézio tem o centro de gravidade no centro de carga —
     x = A/3·(B1 + 2B2)/(B1 + B2), com (B1 + B2)/2·A = S. Só existe para A/3 < x < 2A/3. */
  function trapezio(S, A, x) { return { B1: 2 * S / A * (2 - 3 * x / A), B2: 2 * S / A * (3 * x / A - 1) }; }
  /* centro e inércias da planta: xc a partir da ponta do P1; Ix no comprimento; It na largura */
  function plantaProps(A, B1, B2) {
    var S = A * (B1 + B2) / 2;
    return { S: S, xc: A * (B1 + 2 * B2) / (3 * (B1 + B2)), Ix: A * A * A * (B1 * B1 + 4 * B1 * B2 + B2 * B2) / (36 * (B1 + B2)), It: A * (B1 * B1 * B1 + B1 * B1 * B2 + B1 * B2 * B2 + B2 * B2 * B2) / 48 };
  }

  function associada(e) {
    var N = NC(), p1 = e.p1 || {}, p2 = e.p2 || {}, solo = e.solo || {}, mat = e.mat || {}, geo = e.geo || {}, opc = e.opc || {};
    var ap1 = num(p1.ap, 0), bp1 = num(p1.bp, 0), N1 = num(p1.N, 0), ap2 = num(p2.ap, 0), bp2 = num(p2.bp, 0), N2 = num(p2.N, 0);
    var z = num(e.z, 0), f = num(e.folga, NaN), divisaP1 = isFinite(f), sAdm = num(solo.sigmaAdm, 0), fck = num(mat.fck, 25), qSobre = num(e.qSobre, 0);
    var trap = e.forma === "trapezoidal", vr = !!e.vr;
    if (!(ap1 > 0 && bp1 > 0 && ap2 > 0 && bp2 > 0)) return N.invalido("associada", "Informe os lados dos dois pilares.");
    if (!(N1 > 0 && N2 > 0)) return N.invalido("associada", "Informe a carga vertical característica dos dois pilares.");
    if (!(z > 0)) return N.invalido("associada", "Informe a distância entre os eixos dos pilares.");
    if (!(sAdm > qSobre)) return N.invalido("associada", "Informe a tensão admissível do solo (maior que a sobrecarga sobre a sapata).");
    var m = material(fck); if (!m) return N.invalido("associada", "fck fora do intervalo do motor (C20 a C50).");
    var cob = num(mat.cob, 4), gf = cv("gammaF", 1.4), kmaj = qSobre > 0 ? 1 : num(opc.kmaj, cv("kmajRigida", 1.1));
    /* momentos na base (kN·cm): longitudinais deslocam a resultante; transversais dão excentricidade na largura B */
    var hm = num(opc.hMom, 0) || num(geo.h, 0) || 60, M1 = mBase(p1, "M", "H", hm) * 100, M2 = mBase(p2, "M", "H", hm) * 100;
    var M1t = Math.abs(mBase(p1, "Mt", "Ht", hm)) * 100, M2t = Math.abs(mBase(p2, "Mt", "Ht", hm)) * 100, Mtt = M1t + M2t;
    var R = N1 + N2, xR = (N2 * z + M1 + M2) / R, eB = Mtt / R; /* centro de carga a partir do eixo do P1 */
    var a1, A = num(geo.A, 0), B1, B2, pp, x1, x2, ec, sNet = (sAdm - qSobre) / 1e4;
    var bwMin = teto(Math.max(bp1, bp2) + 5, 5), bw = vr ? (num(geo.bw, 0) || bwMin) : 0;
    function sigMax(P) { return kmaj * (R / P.S + R * Math.abs(a1 + xR - P.xc) * Math.max(P.xc, A - P.xc) / P.Ix + Mtt * Math.max(P.B1, P.B2) / 2 / P.It); }
    function props(b1, b2) { var P = plantaProps(A, b1, b2); P.B1 = b1; P.B2 = b2; return P; }

    if (!trap) {
      a1 = divisaP1 ? f + ap1 / 2 : 0;
      if (!(A > 0)) {
        A = divisaP1 ? teto(2 * (a1 + xR), 5) : teto(Math.max(5 * z / 3, 2 * Math.max(xR + ap1 / 2 + 15, z - xR + ap2 / 2 + 15)), 5);
      }
      if (!divisaP1) a1 = A / 2 - xR;
      x1 = a1; x2 = a1 + z; ec = x1 + xR - A / 2;
      if (!(a1 >= ap1 / 2 - 1e-9 && x2 + ap2 / 2 <= A + 1e-9)) return N.invalido("associada", divisaP1 && !num(geo.A, 0) ? "Com o P1 na divisa, o retângulo centrado na resultante não alcança o P2 (o P2 precisa ser bem mais carregado): use a forma trapezoidal ou a viga de equilíbrio." : "O comprimento A não cobre os dois pilares.");
      var B = num(geo.B, 0) || teto(Math.max(eB > 0 ? ladoComExc(kmaj * R, A, eB, sNet, 6 * Math.abs(ec) / A) : kmaj * R / (sAdm - qSobre) * 1e4 / A * (1 + 6 * Math.abs(ec) / A), Math.max(bp1, bp2) + 20, bw ? bw + 20 : 0, 60), 5);
      B1 = B2 = B; pp = props(B, B);
    } else {
      var sob1 = divisaP1 ? f : num(e.sobra1, 40), sob2 = num(e.sobra2, NaN);
      a1 = sob1 + ap1 / 2;
      function razao(comp) { return (a1 + xR) / comp; }
      if (!(A > 0)) {
        /* a sobra além do P2: a informada, ou a que leva o centro de carga para dentro do terço médio */
        var cand = isFinite(sob2) ? [sob2] : [40, 30, 20, 15, 10, 50, 60, 80, 100, 130, 160, 200, 250, 300], i;
        for (i = 0; i < cand.length; i++) { var t = teto(a1 + z + ap2 / 2 + cand[i], 5); if (razao(t) >= 0.345 && razao(t) <= 0.655) { A = t; break; } }
        if (!(A > 0)) A = teto(a1 + z + ap2 / 2 + cand[0], 5);
      }
      x1 = a1; x2 = a1 + z;
      if (!(x2 + ap2 / 2 <= A + 1e-9)) return N.invalido("associada", "O comprimento A não cobre os dois pilares.");
      var x = a1 + xR, gB1 = num(geo.B1, 0), gB2 = num(geo.B2, 0);
      if (!(gB1 > 0 && gB2 > 0)) {
        if (!(x > A / 3 + 1e-9 && x < 2 * A / 3 - 1e-9)) return N.invalido("associada", "O centro de carga (a " + fmt(x, 0) + " cm da ponta do P1) caiu fora do terço médio do comprimento (" + fmt(A / 3, 0) + " a " + fmt(2 * A / 3, 0) + " cm): não existe trapézio. Mude o comprimento A ou as sobras, ou use a viga de equilíbrio.");
        var S = kmaj * R / sNet, volta = 0, t2;
        do {
          t2 = trapezio(S, A, x);
          B1 = gB1 || teto(Math.max(t2.B1, bp1 + 10, bw ? bw + 20 : 0), 5); B2 = gB2 || teto(Math.max(t2.B2, bp2 + 10, bw ? bw + 20 : 0), 5);
          pp = props(B1, B2); S *= 1.02;
        } while (sigMax(pp) > sNet + 1e-9 && ++volta < 200);
      } else { B1 = gB1; B2 = gB2; pp = props(B1, B2); }
      ec = x - pp.xc;
      if (!(Math.min(B1, B2) >= 0)) return N.invalido("associada", "Larguras inválidas.");
    }
    var kb = (B2 - B1) / A, Bx = function (s) { return B1 + kb * Math.max(0, Math.min(A, s)); }, Bmax = Math.max(B1, B2), Bmin = Math.min(B1, B2);
    if (vr && !(Bmin > bw)) return N.invalido("associada", "A viga de rigidez (" + fmt(bw, 0) + " cm) não cabe na largura da sapata (" + fmt(Bmin, 0) + " cm).");
    var c2 = A - x2 - ap2 / 2, c1 = x1 - ap1 / 2, cLong = Math.max(c1, c2), cTr = (Bmax - Math.min(bp1, bp2)) / 2;
    var h, d, rigida;
    if (vr) {
      h = num(geo.h, 0) || teto(Math.max((Bmax - bw) / 3, 25), 5); d = h - cob - 1;
      rigida = h >= (Bmax - bw) / 3 - 1e-9;
    } else {
      h = num(geo.h, 0) || teto(Math.max(2 * cLong / 3, 2 * cTr / 3, 40), 5); d = h - cob - 1;
      rigida = h >= 2 * cLong / 3 - 1e-9 && h >= 2 * cTr / 3 - 1e-9;
    }
    if (!(d > 0)) return N.invalido("associada", "Altura menor que o cobrimento.");

    /* pressão do solo sem o peso próprio (kN/cm²), linear ao longo de A; q(x) = p(x)·B(x) */
    var pa = R / pp.S - R * ec * pp.xc / pp.Ix, pk = R * ec / pp.Ix;
    var aa = pa * B1, bb = pa * kb + pk * B1, cc = pk * kb;
    function V(x, lado) { return aa * x + bb * x * x / 2 + cc * x * x * x / 3 - (x > x1 + (lado || 0) * 1e-6 ? N1 : 0) - (x > x2 + (lado || 0) * 1e-6 ? N2 : 0); }
    function M(x, lado) { return aa * x * x / 2 + bb * x * x * x / 6 + cc * x * x * x * x / 12 - N1 * Math.max(0, x - x1) - N2 * Math.max(0, x - x2) + (x > x1 + (lado || 0) * 1e-6 ? M1 : 0) + (x > x2 + (lado || 0) * 1e-6 ? M2 : 0); }
    var xs, Mneg = 0, Mpos = 0, Vmax = 0, xneg = null, passo = A / 2000, amostras = [];
    for (xs = 0; xs <= A + 1e-9; xs += passo) { var mm = M(xs); if (mm < Mneg) { Mneg = mm; xneg = xs; } if (mm > Mpos) Mpos = mm; }
    for (xs = 0; xs <= 200; xs++) amostras.push([A * xs / 200, M(A * xs / 200)]);
    var xCrit = x1, rCrit = 0;
    [x1, x2].forEach(function (x) {
      [x - 1e-6, x + 1e-6].forEach(function (s) { var v = Math.abs(V(s)); Vmax = Math.max(Vmax, v); if (v / Bx(s) > rCrit) { rCrit = v / Bx(s); xCrit = s; } });
      [M(x - 2e-6), M(x + 2e-6), M(x)].forEach(function (v) { Mpos = Math.max(Mpos, v); if (v < Mneg) { Mneg = v; xneg = x; } amostras.push([x, v]); });
    });
    for (xs = 0; xs <= A + 1e-9; xs += passo) if (xneg != null && Math.abs(xs - xneg) < passo) amostras.push([xs, M(xs)]);

    var res = N.novo("associada");
    cabecalho(res, e, fck, cob, sAdm);
    res.premissa("Planta", (trap ? "trapezoidal, B1 = " + fmt(B1, 0) + " cm na ponta do P1 e B2 = " + fmt(B2, 0) + " cm, centro de gravidade no centro de carga" : "retangular com o centro no centro de carga dos pilares") + (divisaP1 ? " (P1 na divisa)" : ""), FONTE + (trap ? " 1.12.3" : " 1.12.1"));
    res.premissa("Peso próprio e solo", qSobre > 0 ? "descontado " + fmt(qSobre, 1) + " kPa informado" : "Kmaj = " + fmt(kmaj, 2), "projetista");
    res.premissa("Momentos longitudinais", "pilares como cargas concentradas no eixo (a favor da segurança no momento negativo)", FONTE);
    var sMax = sigMax(pp) * 1e4 + qSobre;
    if (M1 || M2 || M1t || M2t) {
      res.premissa("Momentos na base", "longitudinais P1 " + fmt(M1 / 100, 1) + " e P2 " + fmt(M2 / 100, 1) + " kN·m (deslocam o centro de carga); transversais somados " + fmt(Mtt / 100, 1) + " kN·m", "estática");
      if (M1 || M2) res.pendencia("A sapata foi centrada com os momentos informados: se algum puder inverter (vento), conferir o outro sentido.");
      if (!trap) res.ver("Excentricidades no núcleo (6e/A + 6e/B ≤ 1)", 6 * Math.abs(ec) / A + 6 * eB / B1, 1, "", { fonte: "base toda comprimida" });
    }
    if (trap) {
      var pMin = Math.min(pa, pa + pk * A) - Mtt * Bmax / 2 / pp.It;
      res.ver("Base toda comprimida (tensão mínima ≥ 0)", Math.max(0, -pMin) * 1e4, 0, "kPa", { fonte: "σ = R/S ± R·e·x/I" });
      res.ver("Largura em cada ponta (B − pilar ≥ 10 cm)", 10, Math.min(B1 - bp1, B2 - bp2), "cm", { soAviso: true, fonte: "OrçaPRO" });
    }
    res.ver("Tensão no solo", sMax, sAdm, "kPa", { fonte: trap ? "σ = Kmaj·(R/S + R·e·x/Ix + Mt·y/It)" : (eB > 0 ? "σ = R/(A·B)·(1 + 6eA/A + 6eB/B)" : "σ = R/(A·B)·(1 + 6e/A)") });
    res.ver("Excentricidade da resultante (e ≤ A/30)", Math.abs(ec), A / 30, "cm", { soAviso: true, fonte: "centro de gravidade da sapata no centro de carga" });
    var comum = { A: A, B1: B1, B2: B2, Bx: Bx, h: h, d: d, cob: cob, x1: x1, x2: x2, ap1: ap1, bp1: bp1, ap2: ap2, bp2: bp2 };
    var base = { res: res, e: e, N: N, m: m, fck: fck, cob: cob, gf: gf, amostras: amostras, Vmax: Vmax, xCrit: xCrit, Mneg: Mneg, Mpos: Mpos, M: M, V: V, p: function (x) { return pa + pk * x; }, A: A, Bx: Bx, Bmax: Bmax, Bmin: Bmin, pNet: Math.max(pa, pa + pk * A) + Mtt * Bmax / 2 / pp.It };
    var parte = vr ? comViga(base, comum, { bw: bw, bwMin: bwMin, geo: geo, z: z, phiP: num(p1.phi, 12.5), gancho: opc.gancho !== false })
      : semViga(base, comum, { R: R, S: pp.S, M1: M1, M2: M2, M1t: M1t, M2t: M2t, N1: N1, N2: N2, f: f, divisaP1: divisaP1, rigida: rigida });
    res.pendencia("Cortes e traspasses das barras longitudinais pelo diagrama de momentos: conferir no projeto executivo.");
    if (trap) res.pendencia("Planta trapezoidal: barras transversais de comprimento variável; a tabela de aço usa o comprimento médio.");
    /* ⚠ H atua no TOPO da fundação: com viga de rigidez o braço é a altura da viga (hv), não a da sapata. Repete até o
       braço fechar, porque a altura da viga também depende do momento */
    var topoH = vr ? parte.vr.hv : h, voltaH = num(opc._voltaH, 0);
    if ((!opc.hMom || voltaH) && voltaH < 8 && (num(p1.H, 0) || num(p1.Ht, 0) || num(p2.H, 0) || num(p2.Ht, 0)) && (voltaH ? topoH > hm + 0.5 : Math.abs(topoH - hm) > 0.5)) { var o2 = {}, kk; for (kk in opc) o2[kk] = opc[kk]; o2.hMom = topoH; o2._voltaH = voltaH + 1; var e2 = {}; for (kk in e) e2[kk] = e[kk]; e2.opc = o2; e2._orig = e._orig || e; return associada(e2); }
    if (vr && Mtt > 0) res.pendencia("Torção na viga de rigidez pelo momento transversal dos pilares (" + fmt(Mtt / 100, 1) + " kN·m somados) NÃO verificada.");
    var det = detAssociada({ A: A, B1: B1, B2: B2, Bx: Bx, h: h, d: d, cob: cob, x1: x1, x2: x2, ap1: ap1, bp1: bp1, ap2: ap2, bp2: bp2, barTop: parte.barTop, barInf: parte.barInf, faixas: parte.faixas, dist: parte.dist, est: parte.est, vr: parte.vr });
    var S = pp.S, volVR = vr ? bw * A * Math.max(0, parte.vr.hv - h) : 0, per = vr ? 0 : null;
    var dims = { A: A, B: Bmax, B1: B1, B2: B2, h: h, h0: h, d: d, x1: x1, x2: x2, e: ec, eB: eB, ap1: ap1, bp1: bp1, ap2: ap2, bp2: bp2, cob: cob, z: z, S: S };
    if (vr) { dims.bw = bw; dims.hv = parte.vr.hv; }
    var lado = Math.sqrt(A * A + (B2 - B1) * (B2 - B1) / 4);
    return res.fechar({ tipo: "associada", forma: trap ? "trapezoidal" : "retangular", comVR: vr, assinatura: N.assinatura(e._orig || e), rigida: rigida, dims: dims,
      esforcos: { Mneg: Mneg, Mpos: Mpos, Vmax: Vmax, xneg: xneg, p: R / A, sMax: sMax, pa: pa, pk: pk, M1: M1, M2: M2, diagrama: diagrama(V, M, A, x1, x2) }, AsTop: parte.AsTop, AsInf: parte.AsInf, barTop: parte.barTop, barInf: parte.barInf, faixas: parte.faixas, estribo: parte.est, cisalhamento: parte.cs, puncao: parte.puncao, viga: parte.vr, detalhe: det,
      quantitativos: { concretoM3: (S * h + volVR) / 1e6, formaM2: ((B1 + B2 + 2 * lado) * h + (vr ? 2 * A * Math.max(0, parte.vr.hv - h) + 2 * bw * Math.max(0, parte.vr.hv - h) : 0)) / 1e4, acoKg: det.tabela ? det.tabela.totalKg : null } });
  }

  /* armadura longitudinal de uma faixa de largura variável: a maior necessidade entre as seções onde há aquele sinal */
  function flexaoLong(c, q, sinal, hsec, dsec, largura) {
    var ped = 0, falha = "", teve = false;
    c.amostras.forEach(function (s) {
      var mm = s[1] * sinal; if (!(mm > 1e-6)) return;
      var w = largura ? largura : c.Bx(s[0]), sec = { bw: w, h: hsec, d: dsec, dl: c.cob + 1 }, fl = VG().flexao(sec, c.gf * mm, c.m), min = VG().asMin(sec, c.m).As;
      teve = true;
      if (!fl.ok) { falha = fl.motivo; return; }
      ped = Math.max(ped, fl.As, min);
    });
    if (!teve) ped = VG().asMin({ bw: largura || c.Bmin, h: hsec, d: dsec, dl: c.cob + 1 }, c.m).As;
    return { As: falha ? NaN : ped, motivo: falha };
  }

  function semViga(c, g, q) {
    var res = c.res, m = c.m, fck = c.fck, cob = c.cob, gf = c.gf, h = g.h, d = g.d;
    var fn = flexaoLong(c, q, -1, h, d, 0), fp = flexaoLong(c, q, 1, h, d - 1.5, 0); /* embaixo a longitudinal fica por dentro da transversal */
    var asN = fn.As, asP = fp.As;
    if (fn.motivo) res.ver("Flexão longitudinal negativa", 1, 0, "", { obs: fn.motivo });
    if (fp.motivo) res.ver("Flexão longitudinal positiva", 1, 0, "", { obs: fp.motivo });
    var barTop = emLargura(asN || 0.1, c.Bmax, cob, 10, 20), barInf = emLargura(asP || 0.1, c.Bmax, cob, 10, 20);
    res.ver("Armadura longitudinal superior", asN, barTop.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
    res.ver("Armadura longitudinal inferior", asP, barInf.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });

    /* transversal: faixas sob cada pilar (Bastos 1.12.2); na trapezoidal, a maior largura dentro da faixa */
    var faixas = [{ n: "P1", Mt: q.M1t, N: q.N1, bp: g.bp1, w: q.divisaP1 ? q.f + g.ap1 + 0.5 * d : g.ap1 + d, x: g.x1 }, { n: "P2", Mt: q.M2t, N: q.N2, bp: g.bp2, w: g.ap2 + d, x: g.x2 }];
    faixas.forEach(function (fx) {
      fx.w = Math.min(fx.w, g.A); var Bf = Math.max(c.Bx(fx.x - fx.w / 2), c.Bx(fx.x + fx.w / 2)), vao = (Bf - fx.bp) / 2; fx.B = Bf; fx.M = fx.N * (1 + 6 * fx.Mt / fx.N / Bf) / Bf * vao * vao / 2;
      var fl = VG().flexao({ bw: fx.w, h: h, d: d - 1, dl: cob + 1 }, gf * fx.M, m), min = VG().asMin({ bw: fx.w, h: h, d: d - 1, dl: cob + 1 }, m).As;
      fx.AsCalc = fl.ok ? fl.As : NaN; fx.As = Math.max(fx.AsCalc, min); fx.porM = fx.As / (fx.w / 100); fx.barras = porMetro(fx.porM || 0.1, 8, 20);
      res.ver("Armadura transversal sob " + fx.n + " (faixa de " + fmt(fx.w, 1) + " cm)", fx.porM, fx.barras.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5" });
    });
    var dist = porMetro(VG().asMin({ bw: 100, h: h, d: d - 1, dl: cob + 1 }, m).As, 8, 20);

    /* cortante longitudinal: laje se B ≥ 5d, viga se B < 5d, na seção de maior V/B */
    var Bc = c.Bx(c.xCrit), Vc = Math.abs(c.V(c.xCrit)), Vsd = gf * Vc, comoViga = Bc < 5 * d, cs = null, est = null;
    var sec = { bw: Bc, h: h, d: d, dl: cob + 1 };
    if (comoViga) {
      cs = VG().cisalhamento(sec, Vsd, m);
      res.ver("Cortante longitudinal: biela (VSd ≤ VRd2)", Vsd, cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
      if (cs.ok) { est = estribos(cs.AswS, c.Bmax, cs.smax, cs.stmax, cob); if (est) res.ver("Estribos", cs.AswS, est.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else res.ver("Estribos", cs.AswS, 0, "cm²/m", { obs: "aumente h" }); }
    } else {
      var rho1 = Math.min(0.02, barTop.As * (Bc / c.Bmax) / (Bc * d)), VRd1 = 0.25 * m.fctd * Math.max(1, 1.6 - d / 100) * (1.2 + 40 * rho1) * Bc * d;
      res.ver("Cortante longitudinal (laje sem estribo)", Vsd, VRd1, "kN", { norma: "NBR 6118", item: "19.4.1" });
    }

    /* punção: diagonal no contorno C e, na flexível, contorno C' */
    var rhoX = barTop.As / (c.Bmax * h), rhoY = 0.0015, rho = Math.min(0.02, Math.sqrt(rhoX * rhoY));
    var puncao = [{ n: "P1", N: q.N1, ap: g.ap1, bp: g.bp1, x: g.x1, rho: rho, borda: q.divisaP1 ? q.f : null, M: [q.M1, q.M1t] }, { n: "P2", N: q.N2, ap: g.ap2, bp: g.bp2, x: g.x2, rho: rho, borda: null, M: [q.M2, q.M2t] }];
    var fcd2 = 0.6 * (1 - fck / 250) * m.fcd;
    puncao.forEach(function (p) {
      /* ⚠ perímetro reduzido na borda (19.5.2.3) e parcela K·MSd/(Wp·d) dos momentos (19.5.2.2), pelo mesmo motor da punção em
         laje; antes o momento ficava só como pendência e o pilar de divisa usava os lados inteiros */
      var CPx = dep("ConcPuncao", "./concpuncao.js"), gp = { forma: "ret", posicao: p.borda != null ? "borda" : "interno", c1: p.ap, c2: p.bp }, Md = [gf * p.M[0], gf * p.M[1]];
      var tau0 = CPx.tensao(gp, 0, d, gf * p.N, Md, 0).tau;
      res.ver("Compressão diagonal no " + p.n + " (contorno C)", tau0 * 10, tauRd2(m, fck) * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
      if (q.rigida) return;
      /* ⚠ o pior contorno pode estar mais perto que 2d: ali o solo alivia menos e o ganho 2d/a* não compensa. Até a junção 6 só o
         mais afastado era conferido (a sapata isolada já varria todos) */
      var aMax = Math.min(2 * d, (Math.min(c.Bx(p.x - p.ap / 2), c.Bx(p.x + p.ap / 2)) - p.bp) / 2), NA = 40, ia, pior = null;
      if (!(aMax > 0)) return;
      var ke = Math.min(2, 1 + Math.sqrt(20 / d)), kRd = 0.13 * ke * Math.pow(100 * p.rho * fck, 1 / 3) / 10;
      for (ia = 1; ia <= NA; ia++) {
        var a = aMax * ia / NA, u, FSd, naPonta = false;
        /* ⚠ o alívio usa a menor pressão do solo dentro do contorno, não a média da sapata: com carga excêntrica o pilar do lado
           descarregado recebia um desconto que o solo não dá */
        var sigD = Math.max(0, Math.min(c.p(Math.max(0, p.x - p.ap / 2 - a)), c.p(Math.min(c.A, p.x + p.ap / 2 + a))));
        if (p.borda != null) { u = CPx.contorno(gp, a, d).u; FSd = gf * p.N; }
        else { u = 2 * (p.ap + p.bp) + 2 * Math.PI * a; FSd = Math.max(0, gf * p.N - sigD * Math.min(p.ap * p.bp + 2 * (p.ap + p.bp) * a + Math.PI * a * a, q.S)); }
        var tau = CPx.tensao(gp, a, d, FSd, Md, 0).tau;
        /* ⚠ pilar perto da ponta: o contorno C' sai da sapata e o perímetro cheio não existe — até a 1.2.652 ele era contado
           inteiro e a punção passava sem poder */
        if (p.borda == null && pertoDaPonta(p.x, p.ap, c.A, a)) {
          var pt = puncaoNaPonta(CPx, p, a, d, folgaPonta(p.x, p.ap, c.A), gf * p.N, sigD, Md);
          if (pt.tau > tau) { tau = pt.tau; u = pt.u; naPonta = true; }
        }
        var tRd = Math.min(kRd * (2 * d / a), 0.5 * fcd2);
        if (!pior || tau / tRd > pior.tau / pior.tRd) pior = { a: a, u: u, tau: tau, tRd: tRd, naPonta: naPonta };
      }
      a = pior.a; u = pior.u; tau = pior.tau; tRd = pior.tRd; naPonta = pior.naPonta;
      p.a = a; p.u = u; p.tau = tau * 10; p.tauRd1 = tRd * 10;
      res.ver("Punção no " + p.n + " (contorno C', a* = " + fmt(a, 1) + " cm)", tau * 10, tRd * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.2", obs: (naPonta ? "o contorno passa da ponta da sapata: contado só o que cabe nela; " : "") + "sem armadura de punção: se reprovar, aumentar h" });
    });
    return { AsTop: asN, AsInf: asP, barTop: barTop, barInf: barInf, faixas: faixas, dist: dist, est: est, cs: cs, puncao: puncao, vr: null };
  }

  /* VIGA DE RIGIDEZ (Bastos 1.12.4): os diagramas longitudinais são os mesmos, resistidos pela viga (bw ≥ bp + 5); a
     sapata trabalha na transversal, em balanço a partir da viga, com a seção de referência S1 a 0,15·bw para dentro da
     face. A viga sozinha, retangular (sem contar a mesa da sapata), a favor da segurança. */
  function comViga(c, g, q) {
    var res = c.res, m = c.m, cob = c.cob, gf = c.gf, h = g.h, d = g.d, bw = q.bw, A = c.A;
    res.premissa("Viga de rigidez", fmt(bw, 0) + " cm de largura, recebe o V e o M longitudinais; a sapata é armada na transversal a partir dela", FONTE + " 1.12.4");
    res.premissa("Balanço transversal", "seção de referência S1 a 0,15·bw para dentro da face da viga; cortante a d/2 da face", FONTE + " 1.12.4 (CEB-70)");
    res.ver("Largura da viga (bw ≥ pilar + 5 cm)", q.bwMin, bw, "cm", { fonte: FONTE + " 1.12.4" });
    var lb = VG().ancoragemNecessaria(q.phiP, m, 1, 1, { gancho: q.gancho }).lbNec;
    var hv = num(q.geo.hv, 0), imposto = hv > 0;
    if (!imposto) hv = teto(Math.max(h, q.z / 8, lb + cob + 3, 40), 5);
    function viga(hh) {
      var dv = hh - cob - 1.5, fn = flexaoLong(c, q, -1, hh, dv, bw), fp = flexaoLong(c, q, 1, hh, dv - 0.5, bw), cs = VG().cisalhamento({ bw: bw, h: hh, d: dv, dl: cob + 1.5 }, gf * c.Vmax, m);
      var dupla = VG().flexao({ bw: bw, h: hh, d: dv, dl: cob + 1.5 }, gf * Math.max(Math.abs(c.Mneg), c.Mpos), m);
      return { d: dv, fn: fn, fp: fp, cs: cs, dupla: !dupla.ok || dupla.dupla };
    }
    var v = viga(hv), voltas = 0;
    while (!imposto && voltas++ < 60 && (v.fn.motivo || v.fp.motivo || v.dupla || !v.cs.ok) && hv < 300) { hv += 5; v = viga(hv); }
    if (v.fn.motivo || v.fp.motivo) res.ver("Viga: flexão longitudinal", 1, 0, "", { obs: v.fn.motivo || v.fp.motivo });
    res.ver("Viga: seção sem armadura dupla (x/d ≤ 0,45)", v.dupla ? 1 : 0, 0, "", { soAviso: true });
    var barTop = emBarras(v.fn.As || 0.1, bw, cob, 10), barInf = emBarras(v.fp.As || 0.1, bw, cob, 10);
    res.ver("Viga: armadura superior", v.fn.As, barTop.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
    res.ver("Viga: armadura inferior", v.fp.As, barInf.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
    var cs = v.cs, est = null;
    res.ver("Viga: biela comprimida (VSd ≤ VRd2)", gf * c.Vmax, cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: cs.ok ? "" : cs.motivo });
    if (cs.ok) { est = estribos(cs.AswS, bw, cs.smax, cs.stmax, cob); if (est) res.ver("Viga: estribos", cs.AswS, est.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else res.ver("Viga: estribos", cs.AswS, 0, "cm²/m", { obs: "aumente a viga" }); }
    res.ver("Ancoragem das barras do pilar na viga", lb, v.d, "cm", { norma: "NBR 6118", item: "9.4.2" });
    var pe = VG().pele(bw, hv, v.d, hv - 2 * 6);
    if (pe.necessaria) res.premissa("Armadura de pele", fmt(pe.AsFace, 2) + " cm² por face (h > 60 cm)", "NBR 6118 17.3.5.2.3");

    /* sapata: faixa de 1 m na transversal, na maior largura e maior pressão */
    var lbal = (c.Bmax - bw) / 2, lA = lbal + 0.15 * bw, p = c.pNet, Mt = p * lA * lA / 2 * 100; /* kN·cm por metro */
    var As = gf * Mt / (0.85 * d * m.fyd), AsCalc = As;
    As = Math.max(As, asMinSapata(100, d));
    var tr = porMetro(Math.max(As, 0.1), 8, 20), Vsd = gf * p * Math.max(0, lbal - d / 2) * 100;
    premissaMinimo(res, AsCalc, asMinSapata(100, d), "cm²/m", " transversal");
    res.ver("Sapata: armadura transversal (S1)", As, tr.As, "cm²/m", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
    var VRd1 = 0.25 * m.fctd * Math.max(1, 1.6 - d / 100) * (1.2 + 40 * Math.min(0.02, tr.As / (100 * d))) * 100 * d;
    res.ver("Sapata: cortante a d/2 da viga (sem estribo)", Vsd, VRd1, "kN", { norma: "NBR 6118", item: "19.4.1", obs: Vsd > VRd1 ? "aumente a altura da sapata" : "" });
    var dist = porMetro(Math.max(0.2 * tr.As, 0.9), 5, 33);
    var vr = { bw: bw, hv: hv, d: v.d, AsTop: v.fn.As, AsInf: v.fp.As, top: barTop, inf: barInf, est: est, pele: pe, AsTransv: As, transv: tr, dist: dist, lA: lA, Mt: Mt };
    return { AsTop: v.fn.As, AsInf: v.fp.As, barTop: barTop, barInf: barInf, faixas: [{ n: "transversal", barras: tr }, { n: "transversal", barras: tr }], dist: dist, est: est, cs: cs, puncao: [], vr: vr };
  }

  function diagrama(V, M, A, x1, x2) {
    var xs = [], i, n = 80, out;
    for (i = 0; i <= n; i++) xs.push(A * i / n);
    xs.push(x1 - 1e-6, x1 + 1e-6, x2 - 1e-6, x2 + 1e-6);
    xs.sort(function (a, b) { return a - b; });
    out = xs.map(function (x) { return { x: x, V: V(x), M: M(x) }; });
    return out;
  }
  /* posição com barras de comprimentos diferentes (planta trapezoidal): a tabela usa o comprimento médio */
  function variavel(id, elemento, nome, phi, barras) {
    var na = NA(), tot = 0;
    barras.forEach(function (b) { var i; for (i = 1; i < b.length; i++) tot += Math.sqrt(Math.pow(b[i][0] - b[i - 1][0], 2) + Math.pow(b[i][1] - b[i - 1][1], 2) + Math.pow(b[i][2] - b[i - 1][2], 2)); });
    var P = na.posicao({ id: id, elemento: elemento, nome: nome, phi: phi, pontos: barras[0], copias: barras.map(function () { return [0, 0, 0]; }), comprimentoCm: Math.round(tot / barras.length) });
    P.barras = barras; return P;
  }
  function detAssociada(q) {
    /* origem no meio do comprimento; x ao longo de A, z na largura (eixo da sapata) */
    var na = NA(), C = CD(), pos = [], x0 = -q.A / 2, yI = q.cob + 0.8, vr = q.vr, trap = Math.abs(q.B1 - q.B2) > 1e-6;
    function meia(x) { return q.Bx(x - x0) / 2; }
    function ganchoZ(x, y) { var m = meia(x) - q.cob, pr = Math.max(0, Math.min(q.h - 2 * q.cob - 3, 20)); return [[x, y + pr, -m], [x, y, -m], [x, y, m], [x, y + pr, m]]; }
    function leque(id, nome, b, y, sentido) {
      var n = b.n, i, barras = [], pr = Math.max(0, Math.min(q.h - 2 * q.cob - 3, 20)), xa = x0 + q.cob, xb = x0 + q.A - q.cob;
      for (i = 0; i < n; i++) {
        var t = n === 1 ? 0.5 : i / (n - 1), za = -(meia(xa) - q.cob - 0.75) + t * 2 * (meia(xa) - q.cob - 0.75), zb = -(meia(xb) - q.cob - 0.75) + t * 2 * (meia(xb) - q.cob - 0.75);
        barras.push([[xa, y + sentido * pr, za], [xa, y, za], [xb, y, zb], [xb, y + sentido * pr, zb]]);
      }
      pos.push(variavel(id, "Sapata associada", nome, b.phi, barras));
    }
    function longit(id, nome, b, y) { pos.push(na.posicao({ id: id, elemento: "Sapata associada", nome: nome + " c/" + fmt(b.s, 1), phi: b.phi, pontos: na.barraComGanchos("x", q.A - 2 * q.cob, Math.min(q.h - 2 * q.cob - 3, 20)).map(function (v) { return [v[0], id === "N2" ? -v[1] : v[1], v[2]]; }), copias: na.distribuir(b.n, q.B1 - 2 * q.cob - 1.5).map(function (z) { return [0, y, z]; }) })); }
    var x, i;
    if (vr) {
      /* transversal da sapata (embaixo) e distribuição longitudinal; a viga com suas barras e estribos */
      var bsT = [], s = vr.transv.s;
      for (x = q.cob + 1; x <= q.A - q.cob + 1e-9; x += s) bsT.push(ganchoZ(x0 + x, yI));
      pos.push(variavel("N1", "Sapata associada", "transversal c/" + s, vr.transv.phi, bsT));
      var nD = Math.max(2, Math.ceil((Math.min(q.B1, q.B2) - 2 * q.cob) / vr.dist.s) + 1);
      leque("N2", "distribuição c/" + vr.dist.s, { n: nD, phi: vr.dist.phi }, yI + vr.transv.phi / 20 + vr.dist.phi / 20, 0);
      armarViga(pos, { elemento: "Viga de rigidez", x0: x0, x1: x0 + q.A, xs: 0, bw: vr.bw, h: vr.hv, cob: q.cob, top: vr.top, inf: vr.inf, est1: vr.est, est2: vr.est });
      if (vr.pele.necessaria) {
        var n = vr.pele.nPorFace || 3, cps = [], k, Lp = q.A - 2 * q.cob;
        for (k = 1; k <= n; k++) cps.push([0, vr.hv * k / (n + 1), -(vr.bw / 2 - q.cob)], [0, vr.hv * k / (n + 1), vr.bw / 2 - q.cob]);
        pos.push(na.posicao({ id: "V5", elemento: "Viga de rigidez", nome: "pele", phi: vr.pele.phi || 8, pontos: [[-Lp / 2, 0, 0], [Lp / 2, 0, 0]], copias: cps }));
      }
    } else {
      if (trap) { leque("N1", "longitudinal inferior", q.barInf, yI + 1.6, 1); leque("N2", "longitudinal superior", q.barTop, q.h - q.cob - 1, -1); }
      else { longit("N1", "longitudinal inferior", q.barInf, yI + 1.6); longit("N2", "longitudinal superior", q.barTop, q.h - q.cob - 1); }
      /* transversais: nas faixas sob os pilares com a área calculada; fora delas, a mínima */
      var zonaDe = function (x) { var i; for (i = 0; i < q.faixas.length; i++) { var f = q.faixas[i], a = i === 0 && q.x1 - q.ap1 / 2 < q.d / 2 ? 0 : f.x - f.w / 2; if (x >= a - 1e-6 && x <= f.x + f.w / 2 + 1e-6) return i; } return -1; };
      var grupos = [[], [], []];
      x = q.cob + 1;
      while (x <= q.A - q.cob) { i = zonaDe(x); var s2 = i >= 0 ? q.faixas[i].barras.s : q.dist.s; grupos[i + 1].push([x0 + x, yI, 0]); x += s2; }
      var nomes = ["transversal fora das faixas", "transversal sob P1", "transversal sob P2"], bs = [q.dist, q.faixas[0].barras, q.faixas[1].barras];
      grupos.forEach(function (g, i) {
        if (!g.length) return;
        if (trap) pos.push(variavel("N" + (3 + i), "Sapata associada", nomes[i] + " c/" + bs[i].s, bs[i].phi, g.map(function (c) { return ganchoZ(c[0], c[1]); })));
        else pos.push(na.posicao({ id: "N" + (3 + i), elemento: "Sapata associada", nome: nomes[i] + " c/" + bs[i].s, phi: bs[i].phi, pontos: na.barraComGanchos("z", q.B1 - 2 * q.cob, Math.min(q.h - 2 * q.cob - 3, 20)), copias: g }));
      });
      if (q.est) {
        var cpsE = [];
        for (x = q.cob + q.est.s / 2; x <= q.A - q.cob; x += q.est.s) cpsE.push(x0 + x);
        if (trap) {
          var an = [];
          cpsE.forEach(function (xx) { var E = na.estriboRet(2 * meia(xx), q.h, q.cob, q.est.phi, "zy"); an.push(E.pontos.map(function (v) { return [v[0] + xx, v[1] + q.h / 2, v[2]]; })); });
          pos.push(variavel("N6", "Sapata associada", "estribo " + q.est.ramos + " ramos c/" + fmt(q.est.s, 1), q.est.phi, an));
        } else {
          var E2 = na.estriboRet(q.B1, q.h, q.cob, q.est.phi, "zy");
          pos.push(na.posicao({ id: "N6", elemento: "Sapata associada", nome: "estribo " + q.est.ramos + " ramos c/" + fmt(q.est.s, 1), phi: q.est.phi, pontos: E2.pontos, comprimentoCm: E2.comprimentoCm, copias: cpsE.map(function (xx) { return [xx, q.h / 2, 0]; }) }));
        }
        var rr = [];
        cpsE.forEach(function (xx) { na.distribuir(q.est.ramos, 2 * meia(xx) - 2 * q.cob - 1).slice(1, -1).forEach(function (z) { rr.push([xx, 0, z]); }); });
        if (rr.length) pos.push(na.posicao({ id: "N6r", elemento: "Sapata associada", nome: "ramos internos", phi: q.est.phi, pontos: [[0, q.cob, 0], [0, q.h - q.cob, 0]], copias: rr }));
      }
    }
    var planta = [[x0, -q.B1 / 2], [x0 + q.A, -q.B2 / 2], [x0 + q.A, q.B2 / 2], [x0, q.B1 / 2]];
    var topoP = vr ? Math.max(q.h, vr.hv) : q.h;
    var conc = [{ tipo: "prisma", base: planta, y0: 0, y1: q.h }];
    if (vr && vr.hv > q.h) conc.push({ tipo: "prisma", base: na.ret(q.A, vr.bw), y0: q.h, y1: vr.hv });
    conc.push({ tipo: "prisma", base: na.ret(q.ap1, q.bp1, x0 + q.x1, 0), y0: topoP, y1: topoP + 50, esboco: true },
      { tipo: "prisma", base: na.ret(q.ap2, q.bp2, x0 + q.x2, 0), y0: topoP, y1: topoP + 50, esboco: true });
    return { posicoes: pos, tabela: C ? C.tabelaAco(pos) : null, concreto: conc };
  }

  function calcular(e) {
    e = e || {};
    if (e.tipo === "divisa") return divisa(e);
    if (e.tipo === "associada") return associada(e);
    return corrida(e);
  }

  var FundCorrida = { calcular: calcular, associadaARever: associadaARever, CONFERENCIA: CONFERENCIA, porMetro: porMetro, estribos: estribos };
  global.FundCorrida = FundCorrida;
  if (typeof module !== "undefined" && module.exports) module.exports = FundCorrida;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
