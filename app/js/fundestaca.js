/* =====================================================================
 * fundestaca.js — ESTACA pelo SPT: cravada pré-moldada e MOLDADAS NO LOCAL (hélice contínua, escavada com e sem fluido,
 * Strauss, Franki, raiz): comprimento para a carga, capacidade por Aoki-Velloso e Décourt-Quaresma, concreto e armadura.
 * Motor PURO (ES5): as contas de capacidade são as do js/sondagem.js (o mesmo do simulador da Sondagem 3D), aqui no
 * contrato único NativCalc. Cálculo de apoio — o engenheiro responsável confere e assina (ART).
 *
 *   FundEstaca.calcular({ tipo (padrão "premoldada"), furo, d (cm), carga (kN), FS, L (m, vazio = calcular),
 *                         dBase (cm, só Franki), semPonta (bool), caa ("I-II" | "III-IV"), phi (mm), cob (cm) })
 *   FundEstaca.furoManual({ spt: "3 4 6 8", camadas: "0-3 argila; 3-10 areia", na }) → { ok, furo } | { ok:false, motivo }
 *
 * ⚠ O teto de N = 50, o critério do Décourt (PL/1,3 + PP/4) e o F1 por diâmetro moram no js/sondagem.js, que o simulador
 *   da Sondagem 3D também usa. Não refazer aqui: duas cópias já deram capacidades diferentes para a mesma estaca.
 * Fontes: F1 e F2 de Aoki-Velloso e α e β de Décourt-Quaresma (1996) como tabelados em trabalho da UFU ("Análise da
 * capacidade de carga...") e da UFPR; concreto e armadura mínima: NBR 6122:2022 Tabela 4 como reproduzida no caderno da
 * SUDECAP/PBH (conferida com o projeto de revisão de 2018). O texto publicado da NBR 6122 não foi lido.
 * ⚠ Rp ≤ Rl vale para as escavadas E para a hélice contínua (NBR 6122:2019 8.2.1.2): sem o limite, a hélice curta com
 *   ponta em areia compacta mostrava capacidade a mais.
 * ⚠ Strauss não tem fator próprio nessas tabelas: usa os da escavada (os menores) e vira pendência.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function SD() { return dep("Sondagem", "./sondagem.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }

  /* boletim digitado: "3 4 6 8" (N de 1 m, 2 m, …) e "0-3 argila; 3-10 areia_siltosa" */
  function furoManual(o) {
    var S = SD(), T = S.TIPOS, spt = String(o && o.spt || "").split(/[\s;,]+/).filter(Boolean).map(function (x) { return Number(x); });
    if (spt.length < 3 || spt.some(function (n) { return !isFinite(n) || n < 0 || n > 100; })) return { ok: false, motivo: "Informe o N-SPT de cada metro (pelo menos 3 números, ex.: 3 4 6 8 12)." };
    var camadas = [], ruim = null;
    String(o && o.camadas || "").split(/[;\n]+/).forEach(function (t) {
      t = t.trim(); if (!t) return;
      var m = t.match(/^([\d.,]+)\s*-\s*([\d.,]+)\s+(.+)$/);
      if (!m) { ruim = t; return; }
      var tipo = m[3].trim().toLowerCase().normalize ? m[3].trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : m[3].trim().toLowerCase();
      tipo = tipo.replace(/[\s-]+/g, "_");
      if (!T[tipo]) { ruim = t; return; }
      camadas.push({ de: num(m[1], null), ate: num(m[2], null), tipo: tipo, descricao: T[tipo].nome });
    });
    if (ruim) return { ok: false, motivo: "Não entendi a camada \"" + ruim + "\". Use: 0-3 argila_siltosa; 3-10 areia. Tipos: " + Object.keys(T).join(", ") + "." };
    if (!camadas.length) return { ok: false, motivo: "Informe as camadas de solo (ex.: 0-3 argila; 3-10 areia)." };
    var furo = S.normalizar({ furos: [{ id: "Digitado", camadas: camadas, na: o.na, fim: spt.length, spt: spt.map(function (n, i) { return { prof: i + 1, N: n }; }) }] }).furos[0];
    var cob = 0; furo.camadas.forEach(function (c) { if (c.de <= cob + 1e-9) cob = Math.max(cob, c.ate); });
    if (cob < furo.fim - 1e-9) return { ok: false, motivo: "As camadas não cobrem até " + fmt(furo.fim, 0) + " m (o fim do ensaio)." };
    return { ok: true, furo: furo };
  }

  var COB = 5, ESTR = 6.3, AS_MIN = 0.004, AS_MAX = 0.06, SIG_AS = 420;   /* SIG_AS: aço a 2 ‰ (compressão centrada), MPa */
  var ALFA_ESC = { argila: 0.85, intermediario: 0.60, areia: 0.50 };
  /* concreto: [CAA I-II], [CAA III-IV]; sig = tensão (MPa) até onde não precisa armar pelo cálculo; comp = comprimento mínimo da
     armadura (m), null = ao longo de toda a estaca */
  var PROC = {
    premoldada: { nome: "cravada, pré-moldada" },
    helice: { nome: "hélice contínua", F1: 2.0, alfa: { argila: 0.30, intermediario: 0.30, areia: 0.30 }, beta: { argila: 1, intermediario: 1, areia: 1 }, conc: [{ fck: 30, gc: 2.7 }, { fck: 40, gc: 3.6 }], sig: 6, comp: 4, limitaPonta: true, orient: true },
    escavada: { nome: "escavada sem fluido estabilizante", F1: 3.0, alfa: ALFA_ESC, beta: { argila: 0.80, intermediario: 0.65, areia: 0.50 }, conc: [{ fck: 25, gc: 3.1 }, { fck: 40, gc: 5.0 }], sig: 5, comp: 2, limitaPonta: true },
    escavada_fluido: { nome: "escavada com fluido estabilizante", F1: 3.0, alfa: ALFA_ESC, beta: { argila: 0.90, intermediario: 0.75, areia: 0.60 }, conc: [{ fck: 30, gc: 2.7 }, { fck: 40, gc: 3.6 }], sig: 6, comp: 4, limitaPonta: true },
    strauss: { nome: "Strauss", F1: 3.0, alfa: ALFA_ESC, beta: { argila: 0.80, intermediario: 0.65, areia: 0.50 }, conc: [{ fck: 20, gc: 2.5 }], sig: 5, comp: 2, limitaPonta: true, emprestado: true },
    franki: { nome: "Franki", F1: 2.5, alfa: { argila: 1, intermediario: 1, areia: 1 }, beta: { argila: 1, intermediario: 1, areia: 1 }, conc: [{ fck: 20, gc: 1.8 }], comCAA: true, comp: null },
    raiz: { nome: "raiz", F1: 2.0, alfa: ALFA_ESC, beta: { argila: 1.5, intermediario: 1.5, areia: 1.5 }, conc: [{ fck: 20, gc: 1.6 }], comCAA: true, comp: null, orient: true }
  };

  /* concreto e armadura do fuste moldado no local (compressão centrada, sem momento) */
  function armadura(res, P, tipo, d, carga, L, e) {
    var N = NC(), Ac = Math.PI * d * d / 4, iii = e.caa === "III-IV", c = iii && P.conc[1] ? P.conc[1] : P.conc[0];
    if (iii && !P.conc[1] && !P.comCAA) res.ver("Estaca " + P.nome + " em agressividade III ou IV", 1, 0, "", { obs: "a Tabela 4 só prevê CAA I e II para este tipo" });
    var fcd = c.fck / c.gc, gf = 1.4, sig = carga / Ac * 10, Nd = gf * carga;   /* MPa e kN */
    var acima = P.sig == null || sig > P.sig + 1e-9;
    /* Nrd = 0,85·fcd·(Ac − As) + 420·As (kN, com MPa·cm²/10) */
    var AsReq = Math.max(0, (Nd - 0.85 * fcd * Ac / 10) / ((SIG_AS - 0.85 * fcd) / 10)), As = Math.max(AS_MIN * Ac, acima ? AsReq : 0);
    var phi = num(e.phi, 12.5), cob = num(e.cob, COB), rb = d / 2 - cob - ESTR / 10 - phi / 20;
    if (!(rb > 2)) return { erro: "Diâmetro pequeno demais para a armadura com este cobrimento." };
    var A1 = Math.PI * phi * phi / 400, n = Math.max(6, Math.ceil(As / A1 - 1e-9)), livre = 2 * Math.PI * rb / n - phi / 10;
    var comp = acima || P.comp == null ? L : Math.min(P.comp, L);
    res.premissa("Concreto", "C" + c.fck + ", γc = " + fmt(c.gc, 1) + " (fcd = " + fmt(fcd, 2) + " MPa)", "NBR 6122, Tabela 4" + (iii && P.conc[1] ? " (CAA III e IV)" : ""));
    res.premissa("Tensão no fuste", fmt(sig, 2) + " MPa" + (P.sig == null ? "" : acima ? " (acima de " + fmt(P.sig, 1) + " MPa: armada pelo cálculo ao longo de todo o comprimento)" : " (até " + fmt(P.sig, 1) + " MPa: armadura mínima)"), "NBR 6122, Tabela 4");
    res.premissa("Armadura", "mínima 0,4 % do fuste" + (comp < L ? " nos primeiros " + fmt(comp, 1) + " m" : " em todo o comprimento") + "; γf = 1,4", "NBR 6122, Tabela 4");
    res.premissa("Cobrimento", fmt(cob, 1) + " cm, estribo circular Ø6,3 c/20", e.cob ? "projetista" : "escolha do OrçaPRO");
    var Nrd = (0.85 * fcd * (Ac - n * A1) + SIG_AS * n * A1) / 10;
    res.ver("Compressão do fuste (NSd ≤ NRd)", Nd, Nrd, "kN", { norma: "NBR 6118", fonte: "0,85·fcd·Ac + As·σs (2 ‰)" });
    res.ver("Taxa de armadura (≤ 6 %)", n * A1 / Ac * 100, AS_MAX * 100, "%", { norma: "NBR 6122", obs: n * A1 > AS_MAX * Ac ? "aumente o diâmetro" : "" });
    res.ver("Espaço livre entre barras (≥ 2 cm)", 2, livre, "cm", { fonte: "OrçaPRO", soAviso: true });
    if (comp > 12) res.pendencia("Barras com mais de 12 m: definir as emendas.");
    var NA = dep("NativArmadura", "./nativarmadura.js"), barras = [], k, i;
    for (i = 0; i < n; i++) { var a = 2 * Math.PI * i / n, px = rb * Math.cos(a), pz = rb * Math.sin(a); barras.push([[px, 40, pz], [px, -comp * 100 + cob, pz]]); }
    var anel = []; var re = rb + phi / 20 + ESTR / 20; for (k = 0; k <= 32; k++) { var t = 2 * Math.PI * k / 32; anel.push([re * Math.cos(t), 0, re * Math.sin(t)]); }
    var nE = Math.floor((comp * 100 - 10) / 20) + 1, cps = []; for (i = 0; i < nE; i++) cps.push([0, -5 - i * 20, 0]);
    var posicoes = [NA.posicao({ id: "N1", elemento: "Estaca", nome: "longitudinal", phi: phi, pontos: barras[0], copias: barras.map(function (b) { return [b[0][0] - barras[0][0][0], 0, b[0][2] - barras[0][0][2]]; }), comprimentoCm: Math.round(comp * 100 + 40 - cob) }),
      NA.posicao({ id: "N2", elemento: "Estaca", nome: "estribo circular c/20", phi: ESTR, pontos: anel, comprimentoCm: Math.round(2 * Math.PI * re + 30), copias: cps })];
    return { fck: c.fck, gc: c.gc, sig: sig, As: n * A1, AsReq: AsReq, n: n, phi: phi, comp: comp, Nrd: Nrd, armada: acima && P.sig != null,
      detalhe: { posicoes: posicoes, tabela: dep("ConcDetalhe", "./concdetalhe.js").tabelaAco(posicoes) } };
  }

  function calcular(e) {
    e = e || {};
    var S = SD(), N = NC(), f = e.furo, d = num(e.d, 0), carga = num(e.carga, 0), FS = num(e.FS, 2);
    var tipo = e.tipo || "premoldada", P = PROC[tipo], dBase = num(e.dBase, 0);
    if (!P) return N.invalido("estaca", "Tipo de estaca desconhecido.");
    if (!f || !(f.spt || []).length) return N.invalido("estaca", e.motivoFuro || "Escolha um furo de sondagem (ou digite o boletim).");
    if (!(d >= 10)) return N.invalido("estaca", "Informe o diâmetro da estaca.");
    if (!(carga > 0)) return N.invalido("estaca", "Informe a carga na estaca (característica).");
    if (!(FS >= 1)) return N.invalido("estaca", "Fator de segurança inválido.");
    /* F1 e F2: pré-moldada 1 + D/0,80 (mín. 1,75); F2 = 2·F1 */
    var F1 = tipo === "premoldada" ? Math.max(1.75, 1 + d / 100 / 0.8) : P.F1, cortou = f.spt.some(function (s) { return s.N > S.N_TETO; });
    var est = { dFuste: d / 100, dPonta: (tipo === "franki" && dBase > d ? dBase : d) / 100, ignorarTopo: 0.5 }, par = { FS: FS, F1: F1, F2: 2 * F1 }, ate = Math.max(2, Math.floor((f.fim || 10) - 1));
    if (tipo !== "premoldada") { par.alfa = P.alfa; par.beta = P.beta; par.pontaAteLateral = !!P.limitaPonta; }
    if (e.semPonta) par.semPonta = true;
    var nec = S.profundidadeNecessaria(f, carga, est, par, { de: 1, ate: ate });
    var L = num(e.L, 0) || nec.L;
    var res = N.novo("estaca");
    res.norma("ABNT NBR 6122 (estimativa semiempírica)").norma("ABNT NBR 6484 (sondagem)");
    res.premissa("Estaca", P.nome + ", Ø" + fmt(d, 0) + " cm" + (tipo === "franki" && dBase > d ? ", base Ø" + fmt(dBase, 0) + " cm" : " (ponta igual ao fuste)"), "projetista");
    res.premissa("Métodos", "Aoki-Velloso (1975, F1 = " + fmt(F1, 2) + " e F2 = " + fmt(2 * F1, 2) + ") e Décourt-Quaresma (1978/1996" + (tipo === "premoldada" ? "" : ", α por solo da ponta e β por camada") + "): vale o MENOR", "UFPR e UFU, tabelas dos dois métodos");
    if (P.limitaPonta && !e.semPonta) res.premissa("Ponta da estaca", "limitada ao atrito lateral (Rp ≤ Rl) e só com o contato da base com solo firme garantido na execução; sem isso, marque ponta desprezada", "NBR 6122:2019, 8.2.1.2, como reproduzida em trabalho da UFRJ");
    /* a seco não se concreta debaixo d'água: o furo desmorona e a base fica lavada */
    if ((tipo === "escavada" || tipo === "strauss") && f.na != null && L != null && L > f.na) res.aviso("A ponta fica abaixo do nível d'água (" + fmt(f.na, 1) + " m): estaca " + P.nome + " não é indicada nesta condição. Avalie hélice contínua ou escavada com fluido.");
    if (e.semPonta) res.premissa("Ponta da estaca", "desprezada (contato com o solo da base não garantido)", "projetista");
    if (P.emprestado) res.pendencia("Strauss sem fator próprio nas fontes: usados os F1, F2, α e β da escavada (os menores). A conferir.");
    if (P.orient) res.pendencia("Fatores α e β de " + P.nome + ": a fonte os dá como orientativos.");
    if (tipo === "franki" && !(dBase > d)) res.pendencia("Base alargada da Franki não informada: ponta calculada com o diâmetro do fuste (a favor da segurança).");
    res.premissa("Teto do N-SPT", "50" + (cortou ? " (há valores acima no furo, usados como 50)" : ""), "faixa de uso do método");
    res.premissa("Critério de Décourt", "lateral/1,3 + ponta/4, junto com o fator global: vale o menor", "UFPR, Capacidade de carga axial de fundações profundas");
    res.premissa("Fator de segurança global", fmt(FS, 1), "projetista (2,0 é o usual da NBR 6122 para método semiempírico)");
    res.premissa("Trecho ignorado no topo", "0,5 m", "OrçaPRO");
    res.pendencia("Capacidade estimada por SPT: confirmar com prova de carga" + (tipo === "premoldada" || tipo === "franki" ? " ou controle de cravação (nega/repique)." : " e controle da execução."));
    res.pendencia(tipo === "premoldada" ? "Capacidade estrutural da estaca (catálogo do fabricante), atrito negativo e efeito de grupo não conferidos." : "Atrito negativo, efeito de grupo e momento no topo da estaca não conferidos.");
    if (FS < 2) res.aviso("Fator de segurança menor que 2,0.");
    (f.camadas || []).length || res.pendencia("Boletim sem camadas de solo.");
    var curva = S.curva(f, est, par, { de: 1, ate: ate, passo: 0.5 });
    if (L == null) {
      var melhor = curva.reduce(function (m, p) { return !m || p.Qadm > m.Qadm ? p : m; }, null);
      res.ver("Capacidade admissível (melhor profundidade ensaiada)", carga, melhor ? melhor.Qadm : 0, "kN", { obs: nec.aviso });
      return res.fechar({ assinatura: N.assinatura(e), tipo: tipo, furo: f, d: d, carga: carga, L: null, cap: null, curva: curva, nec: nec, classes: S.classificar(f) });
    }
    /* ⚠ além do ensaio não há N: a conta repetiria o último valor para sempre. Reprova, não é ressalva */
    var fimUtil = S.fimUtil(f);
    res.ver("Ponta dentro do trecho ensaiado", L, fimUtil, "m", { norma: "NBR 6122", obs: L > fimUtil ? "não há ensaio nesta profundidade: aprofundar o furo ou encurtar a estaca" : "" });
    var c = S.capacidade(f, L, est, par);
    res.ver("Capacidade admissível na profundidade", carga, c.Qadm, "kN", { fonte: c.manda === "decourt-parcial" ? "Décourt: PL/1,3 + PP/4" : "menor dos dois métodos ÷ FS" });
    res.ver("Ponta fora de solo crítico", c.criticoPonta ? 1 : 0, 0, "", { obs: "ponta em " + (c.camadaPonta || "?") });
    if (nec.primeiroCritico != null && L > nec.primeiroCritico) res.aviso("A estaca atravessa solo crítico a partir de " + fmt(nec.primeiroCritico, 2) + " m.");
    var arm = null, quant = null;
    if (tipo !== "premoldada") {
      arm = armadura(res, P, tipo, d, carga, L, e);
      if (arm.erro) return N.invalido("estaca", arm.erro);
      quant = { concretoM3: Math.PI * d * d / 4 * L * 100 / 1e6, acoKg: arm.detalhe.tabela.totalKg };
    }
    return res.fechar({ assinatura: N.assinatura(e), tipo: tipo, furo: f, d: d, dBase: tipo === "franki" && dBase > d ? dBase : 0, carga: carga, L: L, Lauto: !num(e.L, 0), cap: c, curva: curva, nec: nec, classes: S.classificar(f), arm: arm, detalhe: arm ? arm.detalhe : null, quantitativos: quant });
  }

  var FundEstaca = { calcular: calcular, furoManual: furoManual, PROC: PROC };
  global.FundEstaca = FundEstaca;
  if (typeof module !== "undefined" && module.exports) module.exports = FundEstaca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
