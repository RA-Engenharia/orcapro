/* =====================================================================
 * fundestaca.js — ESTACA CRAVADA pelo SPT: comprimento para a carga, capacidade por Aoki-Velloso e Décourt-Quaresma
 * e a tabela por profundidade. Motor PURO (ES5): as contas são as do js/sondagem.js (o mesmo do simulador da Sondagem 3D),
 * aqui no contrato único NativCalc. Cálculo de apoio — o engenheiro responsável confere e assina (ART).
 *
 *   FundEstaca.calcular({ furo (Sondagem.normalizar(...).furos[i]), d (cm), carga (kN), FS, L (m, vazio = calcular) })
 *   FundEstaca.furoManual({ spt: "3 4 6 8", camadas: "0-3 argila; 3-10 areia", na }) → { ok, furo } | { ok:false, motivo }
 *
 * ⚠ O teto de N = 50, o critério do Décourt (PL/1,3 + PP/4) e o F1 por diâmetro moram no js/sondagem.js, que o simulador
 *   da Sondagem 3D também usa. Não refazer aqui: duas cópias já deram capacidades diferentes para a mesma estaca.
 * ⚠ Os parâmetros do js/sondagem.js são de estaca CRAVADA (F1 = 1,75, F2 = 3,50): outro processo executivo muda os
 *   fatores e este motor não o calcula — o app diz isso em vez de usar o número errado.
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

  function calcular(e) {
    e = e || {};
    var S = SD(), N = NC(), f = e.furo, d = num(e.d, 0), carga = num(e.carga, 0), FS = num(e.FS, 2);
    if (!f || !(f.spt || []).length) return N.invalido("estaca", e.motivoFuro || "Escolha um furo de sondagem (ou digite o boletim).");
    if (!(d >= 10)) return N.invalido("estaca", "Informe o diâmetro da estaca.");
    if (!(carga > 0)) return N.invalido("estaca", "Informe a carga na estaca (característica).");
    if (!(FS >= 1)) return N.invalido("estaca", "Fator de segurança inválido.");
    /* F1 e F2 da pré-moldada: 1,75 e 3,50; acima de 60 cm, F1 = 1 + D/0,80 e F2 = 2·F1 */
    var F1 = Math.max(1.75, 1 + d / 100 / 0.8), cortou = f.spt.some(function (s) { return s.N > S.N_TETO; });
    var est = { dFuste: d / 100, dPonta: d / 100, ignorarTopo: 0.5 }, par = { FS: FS, F1: F1, F2: 2 * F1 }, ate = Math.max(2, Math.floor((f.fim || 10) - 1));
    var nec = S.profundidadeNecessaria(f, carga, est, par, { de: 1, ate: ate });
    var L = num(e.L, 0) || nec.L;
    var res = N.novo("estaca");
    res.norma("ABNT NBR 6122 (estimativa semiempírica)").norma("ABNT NBR 6484 (sondagem)");
    res.premissa("Estaca", "cravada, pré-moldada, Ø" + fmt(d, 0) + " cm (ponta igual ao fuste)", "projetista");
    res.premissa("Métodos", "Aoki-Velloso (1975, F1 = " + fmt(F1, 2) + " e F2 = " + fmt(2 * F1, 2) + ") e Décourt-Quaresma (1978/1996): vale o MENOR", "UFPR, Capacidade de carga axial de fundações profundas");
    res.premissa("Teto do N-SPT", "50" + (cortou ? " (há valores acima no furo, usados como 50)" : ""), "faixa de uso do método");
    res.premissa("Critério de Décourt", "lateral/1,3 + ponta/4, junto com o fator global: vale o menor", "UFPR, Capacidade de carga axial de fundações profundas");
    res.premissa("Fator de segurança global", fmt(FS, 1), "projetista (2,0 é o usual da NBR 6122 para método semiempírico)");
    res.premissa("Trecho ignorado no topo", "0,5 m", "OrçaPRO");
    res.pendencia("Capacidade estimada por SPT: confirmar com prova de carga ou controle de cravação (nega/repique).");
    res.pendencia("Capacidade estrutural da estaca, atrito negativo e efeito de grupo não conferidos.");
    if (FS < 2) res.aviso("Fator de segurança menor que 2,0.");
    (f.camadas || []).length || res.pendencia("Boletim sem camadas de solo.");
    var curva = S.curva(f, est, par, { de: 1, ate: ate, passo: 0.5 });
    if (L == null) {
      var melhor = curva.reduce(function (m, p) { return !m || p.Qadm > m.Qadm ? p : m; }, null);
      res.ver("Capacidade admissível (melhor profundidade ensaiada)", carga, melhor ? melhor.Qadm : 0, "kN", { obs: nec.aviso });
      return res.fechar({ assinatura: N.assinatura(e), furo: f, d: d, carga: carga, L: null, cap: null, curva: curva, nec: nec, classes: S.classificar(f) });
    }
    /* ⚠ além do ensaio não há N: a conta repetiria o último valor para sempre. Reprova, não é ressalva */
    var fimUtil = S.fimUtil(f);
    res.ver("Ponta dentro do trecho ensaiado", L, fimUtil, "m", { norma: "NBR 6122", obs: L > fimUtil ? "não há ensaio nesta profundidade: aprofundar o furo ou encurtar a estaca" : "" });
    var c = S.capacidade(f, L, est, par);
    res.ver("Capacidade admissível na profundidade", carga, c.Qadm, "kN", { fonte: c.manda === "decourt-parcial" ? "Décourt: PL/1,3 + PP/4" : "menor dos dois métodos ÷ FS" });
    res.ver("Ponta fora de solo crítico", c.criticoPonta ? 1 : 0, 0, "", { obs: "ponta em " + (c.camadaPonta || "?") });
    if (nec.primeiroCritico != null && L > nec.primeiroCritico) res.aviso("A estaca atravessa solo crítico a partir de " + fmt(nec.primeiroCritico, 2) + " m.");
    return res.fechar({ assinatura: N.assinatura(e), furo: f, d: d, carga: carga, L: L, Lauto: !num(e.L, 0), cap: c, curva: curva, nec: nec, classes: S.classificar(f) });
  }

  var FundEstaca = { calcular: calcular, furoManual: furoManual };
  global.FundEstaca = FundEstaca;
  if (typeof module !== "undefined" && module.exports) module.exports = FundEstaca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
