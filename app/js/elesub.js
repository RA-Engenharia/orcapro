/* =====================================================================
 * elesub.js — SUBESTAÇÃO DE MÉDIA TENSÃO DO CONSUMIDOR (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 *   EleSub.calcular(e) → resultado NativCalc: transformador, correntes, curto-circuito, proteção geral (relé 50/51 e 50N/51N
 *                        ou fusível), coordenograma, transformador de corrente, cabo de média tensão, lado de baixa e ventilação
 *   EleSub.tempoRele(curva, I, Ip, tms) → segundos (IEC 60255)    EleSub.ansi(S, z) → { mult, t }
 *
 * Fontes (o que não saiu de fonte lida fica dito):
 *   - NBR 14039: até 300 kVA a proteção geral pode ser chave seccionadora com fusível (com disjuntor geral na baixa) ou disjuntor
 *     com relés secundários; acima, disjuntor com relés 50/51 e 50N/51N (5.3.1) — lido em artigo técnico (O Setor Elétrico), não
 *     no texto da norma. A revisão da NBR 14039 estava prevista para 2026: conferir a edição vigente.
 *   - Curvas de tempo inverso: IEC 60255 (normal, muito, extremamente inversa e tempo longo).
 *   - Ponto ANSI e corrente de magnetização: IEEE C57.109 (categoria I: I²t = 1250; II: 2 s a 100/z × In); magnetização de
 *     8 a 12 × In por 0,1 s; no primário de Δ-estrela a falta fase-terra do secundário aparece com 58 % (guia SKM).
 *   - Impedância e perdas até 300 kVA: especificação Celesc E-313.0019 (tabela 4). Acima, informar os dados de placa.
 *   - Suportabilidade do cabo: S ≥ I·√t / K, K = 143 (cobre XLPE/EPR) e 94 (alumínio).
 *   - Ventilação natural da cabine: A = 1,8·10⁻⁴·P/√H (guia Schneider de subestações).
 * Teste: node tools/test-ele-sub.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { var n = typeof v === "string" ? Number(v.trim().replace(",", ".")) : Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f0(v) { return String(Math.round(v)); }
  var RAIZ3 = Math.sqrt(3);

  var KVA = [15, 30, 45, 75, 112.5, 150, 225, 300, 500, 750, 1000, 1500, 2000, 2500];
  /* Celesc E-313.0019, tabela 4: { classe de tensão: { kVA: [Z %, perdas totais W] } } */
  var CELESC = {
    "15": { 30: [3.5, 560], 45: [3.5, 760], 75: [3.5, 1125], 112.5: [3.5, 1525], 150: [3.5, 1880], 225: [4.5, 2630], 300: [4.5, 3275] },
    "24.2": { 30: [4.0, 590], 45: [4.0, 815], 75: [4.0, 1200], 112.5: [4.0, 1595], 150: [4.0, 2010], 225: [5.0, 2770], 300: [5.0, 3440] },
    "36.2": { 30: [4.0, 630], 45: [4.0, 875], 75: [4.0, 1285], 112.5: [4.0, 1665], 150: [4.0, 2145] }
  };
  function classe(kv) { return kv <= 15 ? "15" : (kv <= 24.2 ? "24.2" : (kv <= 36.2 ? "36.2" : null)); }
  function dadosTrafo(S, kv) { var c = CELESC[classe(kv)]; return c && c[S] ? { z: c[S][0], perdas: c[S][1] } : null; }

  var CURVAS = { NI: { k: 0.14, a: 0.02, nome: "normal inversa" }, MI: { k: 13.5, a: 1, nome: "muito inversa" }, EI: { k: 80, a: 2, nome: "extremamente inversa" }, TL: { k: 120, a: 1, nome: "tempo longo inversa" } };
  function tempoRele(curva, I, Ip, tms) {
    var c = CURVAS[curva] || CURVAS.MI, m = I / Ip;
    if (!(m > 1)) return Infinity;
    return tms * c.k / (Math.pow(m, c.a) - 1);
  }
  /* tms que faz o relé atuar no tempo t com a corrente I */
  function tmsPara(curva, I, Ip, t) { var c = CURVAS[curva] || CURVAS.MI, m = I / Ip; return m > 1 ? t * (Math.pow(m, c.a) - 1) / c.k : null; }
  /* ponto ANSI: múltiplo da corrente nominal e tempo */
  function ansi(S, z) {
    var mult = 100 / z;
    return { mult: mult, t: S <= 500 ? 1250 / (mult * mult) : 2 };
  }
  var TC = [10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200];
  var BT = [40, 50, 63, 70, 80, 100, 125, 160, 200, 225, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6300];
  /* fator de tensão da IEC 60909-0 na Icc máxima (o mesmo do js/elealim.js e do js/qibeletrica.js) e abertura do disjuntor de média */
  var C_MAX = 1.05, T_DISJ = 0.10;
  var K_MT = { "Cu": 143, "Al": 94 };

  var PADRAO = { fp: 0.92, crescimento: 20, carregMax: 100, V1: 13.8, V2: 380, trafoKVA: "auto", z: "", Scc: null, tipo: "abrigada", protecao: "auto",
    inrushK: 10, inrushT: 0.1, curva: "MI", curvaN: "MI", ventH: 1.5, cabo: "", caboMat: "Cu", caboIz: null, tCabo: 0.5 };

  function calcular(entrada) {
    var NativCalc = NC(), e = {};
    Object.keys(PADRAO).forEach(function (k) { e[k] = PADRAO[k]; });
    Object.keys(entrada || {}).forEach(function (k) { if (entrada[k] !== "" && entrada[k] != null) e[k] = entrada[k]; });
    var dem = num(e.dem, null), fp = num(e.fp, 0.92), g = num(e.crescimento, 0), V1 = num(e.V1, null), V2 = num(e.V2, null), Scc = num(e.Scc, null);
    if (!(dem > 0)) return NativCalc.invalido("ele-sub", "Informe a demanda prevista (kW).");
    if (!(fp > 0 && fp <= 1)) return NativCalc.invalido("ele-sub", "Fator de potência deve estar entre 0 e 1.");
    if (!(V1 > 1 && V1 <= 36.2)) return NativCalc.invalido("ele-sub", "Tensão de média entre 1 e 36,2 kV.");
    if (!(V2 >= 110 && V2 <= 1000)) return NativCalc.invalido("ele-sub", "Tensão do secundário entre 110 e 1000 V (tensão de linha).");
    var Sdem = dem / fp * (1 + g / 100), carreg = num(e.carregMax, 100) / 100;
    if (!(carreg > 0 && carreg <= 1.5)) return NativCalc.invalido("ele-sub", "Carregamento máximo entre 1 e 150 %.");
    var S = e.trafoKVA === "auto" ? null : num(e.trafoKVA, null);
    if (S == null) { for (var i = 0; i < KVA.length; i++) if (KVA[i] >= Sdem / carreg - 1e-9) { S = KVA[i]; break; } }
    if (S == null) return NativCalc.invalido("ele-sub", "Demanda acima de 2500 kVA: dividir em mais de um transformador.");

    var R = NativCalc.novo("ele-sub");
    var dt = dadosTrafo(S, V1), z = num(e.z, null), perdas = num(e.perdas, null), zFonte = "placa (informada)";
    if (z == null && dt) { z = dt.z; zFonte = "Celesc E-313.0019 (valor de referência — conferir a placa)"; }
    if (perdas == null && dt) perdas = dt.perdas;
    if (!(z > 0 && z < 15)) return NativCalc.invalido("ele-sub", "Informe a impedância Z% do transformador de " + S + " kVA (dado de placa).");

    var I1 = S / (RAIZ3 * V1), I2 = S * 1000 / (RAIZ3 * V2), Idem = Sdem / (RAIZ3 * V1);
    R.ver("Transformador ≥ demanda prevista", r2(Sdem), r2(S * carreg), "kVA", { norma: "critério de projeto", obs: "carregamento máximo de " + f0(carreg * 100) + " % de " + S + " kVA" });
    if (S > Sdem * 2.5 && S > 45) R.ver("Transformador sem folga excessiva", S, r2(Sdem * 2.5), "kVA", { soAviso: true, obs: "transformador muito grande para a demanda: perdas em vazio maiores" });
    if (dem <= 75) R.aviso("Demanda de " + f2(dem) + " kW: em muitas concessionárias até 75 kW o atendimento é em baixa tensão — confirmar a norma local antes de projetar a subestação.");

    /* ---- curto-circuito */
    var v2 = V2, Zt = z / 100 * v2 * v2 / (S * 1000), Zr = Scc > 0 ? C_MAX * v2 * v2 / (Scc * 1e6) : 0;
    var Icc2 = C_MAX * v2 / (RAIZ3 * (Zt + Zr));   /* A, no secundário */
    var Icc2p = Icc2 * V2 / (V1 * 1000);   /* a mesma falta vista pela média */
    var Icc1 = Scc > 0 ? Scc * 1000 / (RAIZ3 * V1) : null;   /* A, na média */
    if (!(Scc > 0)) R.pendencia("Potência de curto-circuito na média tensão não informada (a concessionária fornece): o curto do secundário foi calculado com rede infinita (lado conservador) e o curto da média não foi conferido.");

    var an = ansi(S, z), Iansi = an.mult * I1, Iinr = num(e.inrushK, 10) * I1, tInr = num(e.inrushT, 0.1);
    var protecao = e.protecao === "auto" ? (S > 300 ? "disjuntor" : "fusivel") : e.protecao;
    if (protecao === "fusivel") R.ver("Proteção por fusível permitida pela potência", S, 300, "kVA", { norma: "NBR 14039", item: "5.3.1", obs: "chave seccionadora com fusível só até 300 kVA, com disjuntor geral na baixa tensão" });
    else R.premissa("Proteção geral", "disjuntor de média com relés secundários 50/51 e 50N/51N", "NBR 14039 5.3.1");

    /* ---- relé (disjuntor) */
    var rele = null, aj = null;
    if (protecao === "disjuntor") {
      var ip51 = num(e.ip51, null) || r2(1.25 * I1);
      var i50Sug = Math.ceil(1.2 * Math.max(Icc2p, Iinr));
      var i50 = num(e.i50, null) || i50Sug;
      var curva = CURVAS[e.curva] ? e.curva : "MI";
      /* ajuste sugerido: 0,4 s para a falta no secundário, mas nunca mais de 70 % do tempo ANSI no ponto de 58 % */
      var tmsSug = tmsPara(curva, Icc2p, ip51, 0.4), tmsAnsi = tmsPara(curva, 0.58 * Iansi, ip51, 0.7 * an.t);
      if (tmsSug != null && tmsAnsi != null) tmsSug = Math.min(tmsSug, tmsAnsi);
      tmsSug = tmsSug != null ? Math.max(0.05, Math.floor(tmsSug * 100) / 100) : 0.1;
      var tms = num(e.tms, null) || tmsSug;
      var curvaN = CURVAS[e.curvaN] ? e.curvaN : "MI";
      var ip51n = num(e.ip51n, null) || r2(0.25 * ip51), tmsn = num(e.tmsn, null) || 0.1, i50n = num(e.i50n, null) || r2(4 * ip51n);
      aj = { curva: curva, ip51: ip51, tms: tms, i50: i50, curvaN: curvaN, ip51n: ip51n, tmsn: tmsn, i50n: i50n, sugerido: { tms: tmsSug, i50: i50Sug } };
      var t51 = function (I) { return I >= i50 ? 0.05 : tempoRele(curva, I, ip51, tms); };
      var t51n = function (I) { return I >= i50n ? 0.05 : tempoRele(curvaN, I, ip51n, tmsn); };
      rele = { t51: t51, t51n: t51n };
      R.ver("51: partida acima da corrente de demanda", r2(1.05 * Idem), ip51, "A", { norma: "critério de proteção", obs: "o relé não pode atuar em carga" });
      R.ver("51: atua abaixo do ponto ANSI (falta trifásica)", r2(t51(Iansi) + T_DISJ), r2(an.t), "s", { norma: "IEEE C57.109", obs: f0(Iansi) + " A no primário; relé + 0,10 s de abertura do disjuntor" });
      R.ver("51: protege o transformador na falta fase-terra do secundário (58 %)", r2(t51(0.58 * Iansi) + T_DISJ), r2(an.t), "s", { norma: "IEEE C57.109", obs: f0(0.58 * Iansi) + " A no primário (Δ-estrela); relé + 0,10 s de abertura do disjuntor" });
      R.ver("51: não desarma na magnetização", tInr, r2(t51(Iinr)) === Infinity ? 1000 : r2(t51(Iinr)), "s", { norma: "IEC 60255", obs: f0(Iinr) + " A por " + f2(tInr) + " s: o relé tem de demorar mais" });
      R.ver("50: acima da magnetização", r2(Iinr), i50, "A", { norma: "critério de proteção" });
      R.ver("50: não atua na falta do secundário", r2(Icc2p), i50, "A", { norma: "seletividade", obs: "a falta na baixa é do disjuntor geral BT" });
      if (Icc1) R.ver("50: atua no curto da média", i50, r2(0.8 * Icc1), "A", { norma: "critério de proteção", obs: "curto na média " + f0(Icc1) + " A" });
      R.ver("51N: partida abaixo da fase", ip51n, r2(0.5 * ip51), "A", { norma: "critério de proteção", obs: "usual de 10 a 33 % da partida de fase" });
      /* ⚠ proteção de terra que não enxerga a falta não protege: sem o curto fase-terra MÍNIMO da rede não há como afirmar que ela atua */
      var icc0 = num(e.Icc0, null);
      if (icc0 > 0) {
        R.ver("50N/51N: partida abaixo do curto fase-terra mínimo", ip51n, r2(0.5 * icc0), "A", { norma: "critério de proteção", obs: "metade do curto fase-terra mínimo informado (" + f0(icc0) + " A)" });
        R.ver("50N: atua no curto fase-terra mínimo", i50n, r2(0.8 * icc0), "A", { norma: "critério de proteção", soAviso: true, obs: "se não alcançar, a falta é do 51N em " + (t51n(icc0) === Infinity ? "tempo indefinido" : f2(t51n(icc0)) + " s") });
      } else R.pendencia("Curto fase-terra mínimo na média não informado (a concessionária fornece): a atuação do 50N/51N não foi conferida.");
      var iCon = num(e.concIp, null), tCon = num(e.concTms, null);
      if (iCon > 0 && tCon > 0) {
        var cc = CURVAS[e.concCurva] ? e.concCurva : "MI";
        [Icc2p, Icc1].forEach(function (I, k) {
          if (!I) return;
          var tu = tempoRele(cc, I, iCon, tCon), td = t51(I);
          if (tu === Infinity) return;
          R.ver("Seletividade com a concessionária (" + (k ? "curto na média" : "falta no secundário") + ")", r2(td + 0.3), r2(tu), "s", { norma: "critério: 0,3 s de intervalo de coordenação", obs: "relé a montante " + CURVAS[cc].nome + ", " + f2(iCon) + " A, TMS " + f2(tCon) });
        });
      } else R.pendencia("Ajustes do relé da concessionária não informados: seletividade a montante não conferida.");
      R.premissa("Ajustes 50/51", "51: " + CURVAS[curva].nome + ", partida " + f2(ip51) + " A, TMS " + f2(tms) + "; 50: " + f0(i50) + " A" + (num(e.tms, null) ? "" : " (ajuste sugerido)"), "IEC 60255");
      R.premissa("Ajustes 50N/51N", "51N: " + CURVAS[curvaN].nome + ", partida " + f2(ip51n) + " A, TMS " + f2(tmsn) + "; 50N: " + f2(i50n) + " A (valores de partida — confirmar com a concessionária)", "");
    } else {
      R.premissa("Proteção geral", "chave seccionadora (ou chave-fusível no poste) com fusíveis de média e disjuntor geral na baixa", "NBR 14039 5.3.1");
      R.pendencia("Elo/fusível de média: escolher pela tabela da concessionária ou do fabricante e conferir a curva contra a magnetização (" + f0(Iinr) + " A, " + f2(tInr) + " s) e o ponto ANSI (" + f0(Iansi) + " A, " + f2(an.t) + " s).");
    }

    /* ---- transformador de corrente */
    var rtc = null;
    if (protecao === "disjuntor") {
      var iccTC = Icc1 || Icc2p, min = Math.max(1.2 * I1, iccTC / 20);
      var prim = num(e.tcPrim, null);
      if (!prim) for (var j = 0; j < TC.length; j++) if (TC[j] >= min - 1e-9) { prim = TC[j]; break; }
      rtc = { prim: prim || null, sec: 5 };
      R.ver("TC: corrente primária ≥ 1,2 × nominal", r2(1.2 * I1), prim || 0, "A", { norma: "critério de proteção" });
      if (Icc1) R.ver("TC: não satura no curto (fator de sobrecorrente 20)", r2(iccTC), 20 * (prim || 0), "A", { norma: "TC 10P20", obs: "confirmar a classe de exatidão e a carga do secundário" });
      else R.pendencia("TC: saturação no curto da média não conferida sem a potência de curto-circuito; o TC escolhido só cobre a falta na baixa.");
    }

    /* ⚠ TC grande (escolhido para não saturar) com transformador pequeno deixa a partida em fração de ampère no secundário:
       muito relé não ajusta tão baixo, e o ajuste "calculado" não existiria no equipamento. */
    if (aj && rtc && rtc.prim) {
      var s51 = aj.ip51 * 5 / rtc.prim, s51n = aj.ip51n * 5 / rtc.prim;
      if (s51 < 0.5 || s51n < 0.25) R.aviso("Partida no secundário do TC muito baixa (51: " + f2(s51) + " A; 51N: " + f2(s51n) + " A): conferir se o relé alcança esse ajuste; se não, TC de relação menor com classe que não sature no curto.");
    }

    /* ---- cabo de média */
    var sec = num(e.cabo, null), K = K_MT[e.caboMat] || 143, tCabo = num(e.tCabo, 0.5);
    var iCurtoCabo = Icc1 || null, sMin = iCurtoCabo ? iCurtoCabo * Math.sqrt(tCabo) / K : null;
    if (sec > 0) {
      if (sMin != null) R.ver("Cabo de média: seção para o curto-circuito", r2(sMin), sec, "mm²", { norma: "I·√t / K (K = " + K + ")", obs: f0(iCurtoCabo) + " A por " + f2(tCabo) + " s" });
      else R.pendencia("Cabo de média: seção pelo curto não conferida sem a potência de curto-circuito.");
      var izMT = num(e.caboIz, null);
      if (izMT > 0) R.ver("Cabo de média: capacidade de condução", r2(I1), izMT, "A", { norma: "catálogo do fabricante (Iz informado)" });
      else R.pendencia("Informe a capacidade de condução do cabo de média (catálogo, no método instalado).");
    } else R.pendencia("Cabo de média não informado" + (sMin != null ? ": mínimo " + f2(sMin) + " mm² pelo curto (" + e.caboMat + " XLPE/EPR)." : "."));

    /* ---- baixa tensão */
    var InBT = null; for (var b = 0; b < BT.length; b++) if (BT[b] >= I2 - 1e-9) { InBT = BT[b]; break; }
    R.premissa("Disjuntor geral de baixa", (InBT || "?") + " A; capacidade de interrupção ≥ " + f2(Icc2 / 1000) + " kA; ajuste térmico até " + f2(I2) + " A para proteger o transformador da sobrecarga", "IEC 60947-2");
    R.aviso("Motores ligados no curto alimentam a falta por alguns ciclos (da ordem de 3 a 5 vezes a corrente nominal deles) e não entram no curto da baixa: com muitos motores, somar ao escolher o disjuntor geral BT.");
    if (num(e.icnBT, null) > 0) R.ver("Disjuntor geral BT: capacidade de interrupção", r2(Icc2 / 1000), num(e.icnBT, 0), "kA", { norma: "NBR 5410", item: "5.3.5.5.1" });
    else R.pendencia("Informe a capacidade de interrupção do disjuntor geral BT (exigido ≥ " + f2(Icc2 / 1000) + " kA).");

    /* ---- ventilação da cabine */
    var vent = null;
    if (e.tipo === "abrigada") {
      var H = num(e.ventH, 1.5);
      if (perdas > 0 && H > 0) {
        var Ain = 1.8e-4 * perdas / Math.sqrt(H);
        vent = { entrada: Ain, saida: 1.1 * Ain, H: H, perdas: perdas };
        R.premissa("Ventilação natural da cabine", "entrada " + f2(Ain) + " m², saída " + f2(1.1 * Ain) + " m² (áreas livres), desnível " + f2(H) + " m, perdas " + f0(perdas) + " W", "A = 1,8·10⁻⁴·P/√H");
      } else R.pendencia("Perdas do transformador não informadas: ventilação da cabine não calculada.");
    }

    R.premissa("Demanda", f2(dem) + " kW / fp " + f2(fp) + " × (1 + " + f0(g) + " %) = " + f2(Sdem) + " kVA", "");
    R.premissa("Transformador", S + " kVA, " + f2(V1) + " kV / " + f0(V2) + " V, Δ-estrela, Z " + f2(z) + " %", zFonte);
    R.premissa("Correntes nominais", "primário " + f2(I1) + " A; secundário " + f2(I2) + " A", "");
    R.premissa("Curto-circuito", "secundário " + f2(Icc2 / 1000) + " kA (" + f0(Icc2p) + " A no primário)" + (Icc1 ? "; média " + f2(Icc1 / 1000) + " kA" : ""), "rede + impedância do transformador (soma em módulo); fator de tensão 1,05 (IEC 60909-0)");
    R.premissa("Ponto ANSI e magnetização", f0(Iansi) + " A por " + f2(an.t) + " s; magnetização " + f0(Iinr) + " A por " + f2(tInr) + " s", "IEEE C57.109");
    R.aviso("Aterramento da subestação: calcular a malha na ferramenta \"Malha de aterramento\".");

    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, S: S, Sdem: Sdem, V1: V1, V2: V2, z: z, I1: I1, I2: I2, Icc2: Icc2, Icc2p: Icc2p, Icc1: Icc1, Iansi: Iansi, tAnsi: an.t, Iinr: Iinr, tInr: tInr,
      protecao: protecao, ajustes: aj, tc: rtc, caboMin: sMin, InBT: InBT, vent: vent, perdas: perdas, tipo: e.tipo, cabo: sec, inrushK: num(e.inrushK, 10) });
  }

  var EleSub = { calcular: calcular, tempoRele: tempoRele, tmsPara: tmsPara, ansi: ansi, dadosTrafo: dadosTrafo, KVA: KVA, CURVAS: CURVAS, TC: TC, PADRAO: PADRAO };
  global.EleSub = EleSub;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSub;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
