/* =====================================================================
 * ventar.js — RENOVAÇÃO DE AR EXTERNO e EXAUSTÃO MECÂNICA (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável),
 * no contrato NativCalc. Tabelas em js/ventdados.js.
 *
 *   VentAr.renovacao({ metodo: "ashrae"|"re9"|"residencial", itens: [{nome, uso, area, altura, pessoas}], ez, atenderCO2,
 *                      equipamento (m³/h), areaRes, quartos })
 *   VentAr.exaustao({ itens: [{nome, tipo, qtd, area, altura, regime: "cont"|"inter", trocas, aberta}], equipamento })
 *
 * ⚠ O total do ar externo é a SOMA das zonas: vale para sistema dedicado (100 % ar de fora). Sistema central que
 *   recircula o mesmo ar para várias zonas precisa da eficiência do sistema (Ev), que este motor NÃO calcula, e a
 *   premissa diz isso.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("VentDados", "./ventdados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  /* número digitado em PT-BR ou EN; vazio = null (nunca zero calado) */
  function num(v) {
    if (typeof v === "number") return isFinite(v) ? v : null;
    var s = String(v == null ? "" : v).trim(); if (!s) return null;
    if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    var n = Number(s); return isFinite(n) ? n : null;
  }
  function f(v, c) { return v == null || !isFinite(v) ? "—" : v.toFixed(c == null ? 1 : c).replace(".", ","); }
  var LS_M3H = 3.6;   /* 1 L/s = 3,6 m³/h */

  /* ⚠ sem equipamento escolhido não há conferência nenhuma, e a base chama isso de "Sem cálculo" (cinza) — mas a vazão
     FOI calculada e está na tela. Vira laranja (tem pendência); nunca verde, porque nada foi conferido */
  function fechar(B, extra) {
    var out = B.fechar(extra), C = NC();
    if (out.status === "cinza" && out.pendencias.length && out.total_m3h > 0) { out.status = "laranja"; out.cor = C.COR.laranja; out.situacao = "Calculado, com pendência";   /* não "Atende": nada foi conferido */ }
    return out;
  }

  function renovacao(e) {
    e = e || {};
    var T = D(), metodo = e.metodo || "ashrae", motor = "vent-renovacao";
    if (metodo === "residencial") return residencial(e, T, motor);
    var itens = arr(e.itens);
    if (!itens.length) return NC().invalido(motor, "Acrescente pelo menos um ambiente à lista.");
    var ez = T.EZ[e.ez || "frio_teto"];
    if (!ez) return NC().invalido(motor, "Forma de distribuição do ar desconhecida.");
    var B = NC().novo(motor), co2 = e.atenderCO2 !== false, zonas = [], total = 0, pessoasT = 0, areaT = 0, i;
    for (i = 0; i < itens.length; i++) {
      var it = itens[i], nome = it.nome || ("Ambiente " + (i + 1)), u = T.USOS[it.uso], A = num(it.area), h = num(it.altura), P = num(it.pessoas), estimada = false;
      if (!u) return NC().invalido(motor, nome + ": escolha o uso do ambiente.");
      if (!(A > 0)) return NC().invalido(motor, nome + ": informe a área (m²).");
      if (P != null && P < 0) return NC().invalido(motor, nome + ": número de pessoas negativo.");
      if (P == null) {
        if (!u.dens) return NC().invalido(motor, nome + ": informe o número de pessoas (a tabela não traz densidade para " + u.nome.toLowerCase() + ").");
        P = Math.ceil(A * u.dens / 100 - 1e-9); estimada = true;
      }
      var vbz, passos;
      if (metodo === "re9") { vbz = P * T.RE9_M3H / LS_M3H; passos = f(P, 0) + " pessoa(s) × " + T.RE9_M3H + " m³/h"; }
      else { vbz = u.rp * P + u.ra * A; passos = "Vbz = " + f(u.rp, 1) + " × " + f(P, 0) + " + " + f(u.ra, 1) + " × " + f(A, 1) + " = " + f(vbz, 1) + " L/s"; }
      /* ⚠ o CO2 que a pessoa respira é o da zona de respiração, onde só chega voz × Ez (ar quente pelo teto: 0,8) */
      var efic = metodo === "re9" ? 1 : ez.v, gP = T.CO2.g * (u.met || T.CO2.met) / T.CO2.met, voz = vbz / efic, porCO2 = false;
      if (co2 && P > 0) {
        var minCO2 = P * gP * 1e6 / T.CO2.deltaMax / efic;
        if (minCO2 > voz + 1e-9) { voz = minCO2; porCO2 = true; }
      }
      var m3h = voz * LS_M3H, dco2 = P > 0 && voz > 0 ? P * gP / (voz * efic) * 1e6 : 0;
      var z = { nome: nome, uso: it.uso, usoNome: u.nome, exercicio: !!u.met, area: A, altura: h, pessoas: P, estimada: estimada, vbz: vbz, voz: voz, m3h: m3h,
                porPessoa: P > 0 ? m3h / P : null, trocas: h > 0 ? m3h / (A * h) : null, dco2: dco2, porCO2: porCO2, passos: passos };
      zonas.push(z); total += m3h; pessoasT += P; areaT += A;
      if (P > 0) B.ver(nome + ": CO2 acima do externo (ocupação contínua)", dco2, T.CO2.deltaMax, "ppm",
        { soAviso: true, norma: "ABNT NBR 17037:2023", fonte: T.FONTES.nbr17037, obs: f(m3h, 0) + " m³/h" + (porCO2 ? ", aumentada para atender o CO2" : "") + (estimada ? "; " + P + (P === 1 ? " pessoa estimada" : " pessoas estimadas") + " pela densidade" : "") });
    }
    var cap = num(e.equipamento);
    if (cap != null) B.ver("Capacidade do equipamento de ar externo", total, cap, "m³/h", { fonte: "vazão informada pelo usuário" });
    if (metodo === "re9") { B.premissa("Critério", "27 m³/h de ar externo por pessoa", T.FONTES.re9); B.aviso("A RE 9/2003 foi revogada pela RDC 886/2024: o valor vale como critério de projeto, não como exigência em vigor."); }
    else { B.premissa("Critério", "Vbz = Rp·P + Ra·A, por zona", T.FONTES.ashrae621); B.premissa("Eficiência da distribuição (Ez)", f(ez.v, 1) + " — " + ez.nome, T.FONTES.ashrae621); B.norma("ASHRAE 62.1-2022"); }
    B.premissa("Conferência do CO2", "regime permanente com " + f(T.CO2.g * 1000, 1) + " mL/s por pessoa em atividade leve" + (zonas.some(function (z) { return z.exercicio; }) ? " e " + f(T.CO2.g * 5 / T.CO2.met * 1000, 0) + " mL/s em exercício (5 met)" : "") + "; limite de " + T.CO2.deltaMax + " ppm acima do externo" + (co2 ? " (a vazão é aumentada até atender)" : " (só confere)"), T.FONTES.co2);
    B.premissa("Sistema", "ar externo dedicado: total = soma das zonas. Recirculação central multizona não calculada", "");
    B.norma("ABNT NBR 17037:2023");
    if (zonas.some(function (z) { return z.estimada; })) B.aviso("Há ambiente com número de pessoas estimado pela densidade da tabela: confirme a lotação real.");
    return fechar(B, { modo: "renovacao", metodo: metodo, zonas: zonas, total_m3h: total, pessoas: pessoasT, area: areaT, ez: ez.v });
  }

  /* residência: ASHRAE 62.2 — vazão da unidade toda, sem crédito de infiltração (lado seguro) */
  function residencial(e, T, motor) {
    var A = num(e.areaRes), q = num(e.quartos);
    if (!(A > 0)) return NC().invalido(motor, "Informe a área útil da residência (m²).");
    if (q == null || q < 0 || q !== Math.floor(q)) return NC().invalido(motor, "Informe o número de quartos (inteiro).");
    var B = NC().novo(motor), ls = T.RES.porArea * A + T.RES.porPessoa * (q + 1), m3h = ls * LS_M3H, cap = num(e.equipamento);
    if (cap != null) B.ver("Capacidade do equipamento de ar externo", m3h, cap, "m³/h", { fonte: "vazão informada pelo usuário" });
    else B.pendencia("vazão do equipamento de ar externo (para conferir o atendimento)");
    B.premissa("Critério", "Qtot = 0,15 × " + f(A, 1) + " + 3,5 × (" + q + " + 1) = " + f(ls, 1) + " L/s (sem crédito de infiltração)", T.FONTES.ashrae622);
    B.norma("ASHRAE 62.2");
    return fechar(B, { modo: "renovacao", metodo: "residencial", zonas: [], total_m3h: m3h, total_ls: ls, area: A, quartos: q });
  }

  function exaustao(e) {
    e = e || {};
    var T = D(), motor = "vent-exaustao", itens = arr(e.itens);
    if (!itens.length) return NC().invalido(motor, "Acrescente pelo menos um ambiente à lista.");
    var B = NC().novo(motor), linhas = [], total = 0, i;
    for (i = 0; i < itens.length; i++) {
      var it = itens[i], nome = it.nome || ("Ambiente " + (i + 1)), t = T.EXAUSTAO[it.tipo], regime = it.regime === "inter" ? "inter" : "cont";
      if (!t) return NC().invalido(motor, nome + ": escolha o tipo de ambiente.");
      var A = num(it.area), h = num(it.altura), n = num(it.qtd), trocas = num(it.trocas), taxa = t[regime], ls, passos;
      if (t.por === "un") {
        if (n == null) n = 1;
        if (!(n > 0) || n !== Math.floor(n)) return NC().invalido(motor, nome + ": a quantidade de " + t.unidade + " tem de ser um número inteiro maior que zero.");
        ls = n * taxa; passos = n + " × " + f(taxa, 1) + " L/s por " + t.unidade + (t.cont !== t.inter ? (regime === "inter" ? " (" + t.rotInter + ")" : " (contínuo)") : "");
      } else {
        if (!(A > 0)) return NC().invalido(motor, nome + ": informe a área (m²).");
        ls = A * taxa; passos = f(A, 1) + " m² × " + f(taxa, 1) + " L/s·m²";
      }
      /* garagem com dois lados ou mais pelo menos metade abertos não precisa de exaustão (nota da Tabela 6-2) */
      var dispensada = it.tipo === "garagem" && !!it.aberta;
      if (dispensada) { ls = 0; passos = "dispensada: dois ou mais lados com pelo menos 50 % abertos para fora"; }
      var m3h = ls * LS_M3H, porTrocas = false;
      if (!dispensada && trocas != null && trocas > 0) {
        if (!(A > 0 && h > 0)) return NC().invalido(motor, nome + ": para usar trocas por hora informe área e altura.");
        var q2 = trocas * A * h;
        if (q2 > m3h) { m3h = q2; porTrocas = true; passos += "; vale " + f(trocas, 1) + " trocas/h × " + f(A * h, 1) + " m³"; }
      }
      linhas.push({ nome: nome, tipo: it.tipo, tipoNome: t.nome, qtd: t.por === "un" ? n : null, area: A, altura: h, regime: regime, m3h: m3h, trocas: A > 0 && h > 0 ? m3h / (A * h) : null, porTrocas: porTrocas, dispensada: dispensada, passos: passos });
      total += m3h;
    }
    var cap = num(e.equipamento);
    if (cap != null) B.ver("Capacidade do exaustor", total, cap, "m³/h", { fonte: "vazão informada pelo usuário" });
    else if (total > 0) B.pendencia("vazão do exaustor escolhido (para conferir o atendimento)");
    B.premissa("Critério", "vazão mínima por peça ou por área; trocas por hora só quando informadas, valendo a maior", T.FONTES.ashrae621ex);
    B.premissa("Ar de reposição", f(total, 0) + " m³/h entrando por venezianas, frestas de porta ou insuflamento, com o ambiente exaurido em leve depressão", "");
    B.norma("ASHRAE 62.1-2022");
    B.aviso("Confira o Código de Obras do município: algumas cidades exigem trocas por hora próprias para banheiro sem janela e garagem. Informe-as na coluna de trocas.");
    if (linhas.some(function (l) { return l.tipo === "garagem" && !l.dispensada; })) B.aviso("Garagem: controle por sensor de CO reduz o consumo, mas não muda a vazão de projeto calculada aqui.");
    return fechar(B, { modo: "exaustao", linhas: linhas, total_m3h: total });
  }

  var VentAr = { renovacao: renovacao, exaustao: exaustao, num: num };
  global.VentAr = VentAr;
  if (typeof module !== "undefined" && module.exports) module.exports = VentAr;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
