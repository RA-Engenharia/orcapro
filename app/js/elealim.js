/* =====================================================================
 * elealim.js — CIRCUITOS E ALIMENTADORES DE BAIXA TENSÃO (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 * O "Circuitos e quadro" (js/elecircuitos.js) é de residência por ambiente. Este motor atende o que ele não atende: circuito ou
 * alimentador de qualquer carga (comércio, indústria, motor), quadro com vários alimentadores, curto-circuito (capacidade de
 * interrupção, suportabilidade do cabo, disparo magnético no fim do circuito) e correção do fator de potência.
 *
 *   EleAlim.calcular(e)        → resultado NativCalc de UM circuito/alimentador (escolhe a seção e o disjuntor)
 *   EleAlim.quadro(e)          → { itens[], alimentador, unifilar } + verificações (cascata de queda e de curto-circuito)
 *   EleAlim.conferirModelo(o)  → curto-circuito dos circuitos já dimensionados no modelo (EleCircuitos.analisar)
 *   EleAlim.capacitor(e)       → banco de capacitores e ordem de ressonância com o transformador
 *
 * Tabelas: js/eletabelas.js (NBR 5410:2004, só PVC 70 °C em cobre — as tabelas de EPR/XLPE não foram transcritas: não há
 * cálculo para elas, em vez de usar número não conferido). Níveis como no eletabelas: N norma, C critério RA, X usual.
 * Teste: node tools/test-ele-alim.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { var n = typeof v === "string" ? Number(v.trim().replace(",", ".")) : Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  var RAIZ3 = Math.sqrt(3);

  /* correntes nominais usuais (série IEC 60898 / 60947) — escolha de disjuntor */
  var IN = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100, 125, 160, 200, 225, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600];
  /* seções de cobre com resistência conhecida (eletabelas RESISTENCIA vai até 300) */
  var SECOES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
  /* faixa magnética da NBR NM 60898 (múltiplos de In); usa-se o LIMITE SUPERIOR: é a corrente que garante o disparo instantâneo */
  var CURVAS = { B: 5, C: 10, D: 20 };
  var METODOS = { A1: "A1 — condutor isolado em eletroduto em parede isolante", A2: "A2 — cabo multipolar em eletroduto em parede isolante",
    B1: "B1 — condutor isolado em eletroduto (embutido ou aparente)", B2: "B2 — cabo multipolar em eletroduto", C: "C — cabo sobre parede ou bandeja não perfurada",
    D: "D — enterrado em eletroduto", E: "E — cabo multipolar em bandeja perfurada ou leito", F: "F — cabos unipolares em bandeja perfurada ou leito" };
  /* queda máxima do ponto de entrega ao ponto de utilização (6.2.7.1) */
  var LIMITE_TOTAL = { publica: 5, propria: 7 };
  /* ⚠ fator de tensão da IEC 60909-0 em baixa tensão, o mesmo do js/qibeletrica.js: 1,05 na Icc máxima (o que o disjuntor interrompe) e
     0,95 na mínima (a que tem de fazer o disjuntor disparar). Sem eles as duas contas saíam 5 % do lado inseguro. */
  var C_MAX = 1.05, C_MIN = 0.95;
  /* início da faixa magnética (múltiplos de In): a partida do motor acima disto PODE desarmar o disjuntor */
  var MAG_MIN = { B: 3, C: 5, D: 10 };
  /* solo ≠ 20 °C, PVC (NBR 5410 Tabela 40, parte do solo): 10, 30, 50 e 60 °C lidos no guia de dimensionamento da Prysmian (Tabela 11);
     as demais são as da mesma série da IEC 60364-5-52, e todas batem com √((70 − θ)/50) */
  var TSOLO = [[10, 1.10], [15, 1.05], [20, 1.00], [25, 0.95], [30, 0.89], [35, 0.84], [40, 0.77], [45, 0.71], [50, 0.63], [55, 0.55], [60, 0.45]];
  function fatorSolo(t) { for (var i = 0; i < TSOLO.length; i++) if (TSOLO[i][0] >= t - 1e-9) return TSOLO[i][1]; return null; }
  /* fase, neutro e carga trifásica com 3ª harmônica acima de 15 %: o neutro aquece junto (4 condutores carregados) — 6.2.5.6.1 */
  var F_HARM = 0.86;
  var HARM = { nao: 1, h15: F_HARM, h33: F_HARM };
  var K_PVC = 115;   /* NBR 5410 5.3.5.5.2 / Tabela 30: cobre, PVC, até 300 mm² (70 → 160 °C) */

  var PADRAO = { uso: "forca", potUn: "kW", fp: 0.92, rend: 1, fd: 1, sistema: "3FN", V: 220, ref: "B1", temp: 30, nAgrup: 1, L: 20,
    quedaMax: 4, quedaMontante: 0, origem: "propria", x: 0.10, curva: "C", tTermico: 0, i2t: 0, ipIn: 7, cosPartida: 0.3, secao: 0, harm: "nao" };

  function normalizar(e) {
    var o = {}; Object.keys(PADRAO).forEach(function (k) { o[k] = PADRAO[k]; });
    Object.keys(e || {}).forEach(function (k) { if (e[k] !== "" && e[k] != null) o[k] = e[k]; });
    ["pot", "fp", "rend", "fd", "V", "temp", "nAgrup", "L", "quedaMax", "quedaMontante", "x", "iccOrig", "icn", "tTermico", "i2t", "ipIn", "cosPartida", "secao", "quedaTotalMax", "zLaco", "quedaMontantePartida"].forEach(function (k) { if (o[k] != null) o[k] = num(o[k], k === "iccOrig" || k === "icn" || k === "pot" || k === "quedaTotalMax" || k === "zLaco" || k === "quedaMontantePartida" ? null : PADRAO[k]); });
    return o;
  }
  /* tensão de linha e fase-neutro do sistema informado (V = fase-neutro no FN; V de linha no FF e nos trifásicos) */
  function tensoes(e) {
    if (e.sistema === "FN") return { V: e.V, VFN: e.V, VLL: e.V * RAIZ3, fases: 1 };
    var f = e.sistema === "FF" ? 2 : 3;
    return { V: e.V, VFN: e.V / RAIZ3, VLL: e.V, fases: f };
  }
  /* corrente de projeto: a potência em kW/cv é a ÚTIL (motor: eixo); o rendimento só vale para motor */
  function correntes(e) {
    var t = tensoes(e), eta = e.uso === "motor" ? e.rend : 1, S;
    if (e.potUn === "A") S = e.pot * (e.sistema === "3F" || e.sistema === "3FN" ? RAIZ3 * t.V : t.V) / 1000;
    else if (e.potUn === "kVA") S = e.pot;
    else S = (e.potUn === "cv" ? 0.7355 * e.pot : e.pot) / (e.fp * eta);
    var In = S * 1000 / (e.sistema === "3F" || e.sistema === "3FN" ? RAIZ3 * t.V : t.V);
    return { S_kVA: S, Inom: In, Ib: In * e.fd, t: t };
  }
  function carregados(e) { return e.sistema === "3F" || e.sistema === "3FN" ? 3 : 2; }
  function iz(ref, nc, S) { var T = TB(); return ref === "E" || ref === "F" ? T.izEFG(ref, nc, S) : T.iz(ref, nc, S); }
  function r20min(S) { var r = TB().rCurto(S); return r ? r.min20 : null; }
  /* impedância da origem (mΩ → Ω) a partir da Icc trifásica; tratada como reatância (premissa) */
  function zOrigem(VLL, iccKA) { return iccKA > 0 ? VLL / (RAIZ3 * iccKA * 1000) : null; }

  /* curto-circuito de um trecho: máxima trifásica no fim (R a 20 °C) e mínima fase-terra/neutro no fim (R a 70 °C, soma em módulo).
     ⚠ zLaco (Ω) = laço fase-terra já existente a montante (rede + fase e PE do alimentador). A impedância tirada da Icc trifásica do
     quadro não tem o PE do alimentador: com ela só, o quadro com alimentador longo e fino dizia que o disjuntor disparava no fim do
     circuito quando não disparava. */
  function curto(e, S, n) {
    var t = tensoes(e), Zo = zOrigem(t.VLL, e.iccOrig); if (Zo == null) return null;
    var L = e.L / 1000, T = TB(), pe = T.secaoPE(S);
    var Rmax = r20min(S) * L / n, Xc = e.x * L / n;
    var icc3 = C_MAX * (t.VLL / RAIZ3) / Math.sqrt(Rmax * Rmax + Math.pow(C_MAX * Zo + Xc, 2)) / 1000;
    var Zf = Math.sqrt(Math.pow(T.r70(S) * L / n, 2) + Xc * Xc), Zpe = Math.sqrt(Math.pow(T.r70(pe) * L / n, 2) + Xc * Xc);
    var Zm = e.zLaco > 0 ? e.zLaco : Zo, iccMin = C_MIN * t.VFN / (Zm + Zf + Zpe) / 1000;
    return { icc3: icc3, iccMin: iccMin, zLaco: Zm + Zf + Zpe };
  }
  /* seção mínima para o curto (k²S² ≥ I²t). ⚠ A conta Icc²·t só vale de 0,1 s a 5 s. Disjuntor com disparo instantâneo abre
     em milissegundos e LIMITA a corrente: quem manda é a energia passante do catálogo. Sem ela, devolve null (não conferido) —
     adotar 0,1 s reprovava o cabo de 4 mm² de um chuveiro com 5 kA, o que está errado. */
  function secaoCurto(iccKA, t, i2t, n) {
    if (i2t > 0) return Math.sqrt(i2t) / K_PVC / n;
    if (t >= 0.1) return iccKA * 1000 * Math.sqrt(t) / K_PVC / n;
    return null;
  }
  function origemCurto(t, i2t) { return i2t > 0 ? "energia passante " + Math.round(i2t) + " A²s (catálogo)" : "t = " + f2(t) + " s (tempo de atuação informado)"; }
  function semEnergia(S) { return "energia passante do disjuntor não informada: o cabo de " + String(S).replace(".", ",") + " mm² suporta k²S² = " + Math.round(K_PVC * K_PVC * S * S) + " A²s — conferir no catálogo que o disjuntor deixa passar menos"; }
  function queda(e, S, n, I, cos) {
    var T = TB(), sen = Math.sqrt(Math.max(0, 1 - cos * cos)), k = e.sistema === "3F" || e.sistema === "3FN" ? RAIZ3 : 2;
    var t = tensoes(e);
    return k * I * (e.L / 1000) * (T.r70(S) * cos + e.x * sen) / n / t.V * 100;
  }
  function secaoMinima(e) { var T = TB(); return e.uso === "luz" ? T.T47.iluminacao : T.T47.forca; }
  /* avalia uma opção (seção, cabos em paralelo) sem escolher nada */
  function avaliar(e, c, S, n) {
    var T = TB(), nc = carregados(e), z0 = iz(e.ref, nc, S); if (z0 == null) return null;
    var ft = e.ref === "D" ? fatorSolo(e.temp) : T.fatorTemperatura(e.temp); if (ft == null) return null;
    /* cada cabo em paralelo conta como mais um circuito no agrupamento (lado conservador) */
    var fa = T.fatorAgrupamento(e.nAgrup * n), fh = carregados(e) === 3 && e.sistema === "3FN" ? (HARM[e.harm] || 1) : 1, izc = z0 * ft * fa * fh * n;
    var In = null; for (var i = 0; i < IN.length; i++) if (IN[i] >= c.Ib - 1e-9) { In = IN[i]; break; }
    var dv = queda(e, S, n, c.Ib, e.fp), dvT = dv + e.quedaMontante;
    /* ⚠ 10 % é nos TERMINAIS do dispositivo de partida, desde a origem da instalação: a queda a montante entra na soma */
    var dvP = e.uso === "motor" ? queda(e, S, n, e.ipIn * c.Inom, e.cosPartida) + (e.quedaMontantePartida != null ? e.quedaMontantePartida : e.quedaMontante) : null;
    var st = e.iccOrig > 0 ? secaoCurto(e.iccOrig, e.tTermico, e.i2t, n) : null;
    var cc = curto(e, S, n);
    return { S: S, n: n, iz: z0, ft: ft, fa: fa, fh: fh, izc: izc, In: In, dv: dv, dvTotal: dvT, dvPartida: dvP, sTerm: st, cc: cc };
  }
  function limiteTotal(e) { return e.quedaTotalMax > 0 ? e.quedaTotalMax : (LIMITE_TOTAL[e.origem] || 5); }
  /* ⚠ circuito terminal nunca passa de 4 % (6.2.7.2), mesmo que se peça mais; só o alimentador de quadro usa o limite informado */
  function limiteTrecho(e) { return e.uso === "alimentador" ? e.quedaMax : Math.min(e.quedaMax, TB().QUEDA.terminal_pct); }
  function atende(e, c, a) {
    return a && a.In != null && a.In <= a.izc + 1e-9 && a.S >= secaoMinima(e) - 1e-9 && a.dv <= limiteTrecho(e) + 1e-9 && a.dvTotal <= limiteTotal(e) + 1e-9 &&
      (a.dvPartida == null || a.dvPartida <= 10 + 1e-9) && (a.sTerm == null || a.S >= a.sTerm - 1e-9);
  }
  function escolher(e, c) {
    var n, i, a, ultimo = null;
    var forcada = num(e.secao, 0);
    for (n = 1; n <= 6; n++) {
      for (i = 0; i < SECOES.length; i++) {
        var S = SECOES[i];
        if (forcada > 0 && S !== forcada) continue;
        if (n > 1 && S < 50) continue;   /* critério RA: cabos em paralelo só a partir de 50 mm² */
        a = avaliar(e, c, S, n); if (!a) continue;
        ultimo = a;
        if (atende(e, c, a)) return a;
      }
      if (forcada > 0) break;
    }
    return ultimo;
  }

  function invalidoSe(e) {
    if (!(e.pot > 0)) return "Informe a potência (ou a corrente) da carga.";
    if (!(e.V > 0)) return "Informe a tensão.";
    if (!(e.fp > 0 && e.fp <= 1)) return "Fator de potência deve estar entre 0 e 1.";
    if (!(e.rend > 0 && e.rend <= 1)) return "Rendimento deve estar entre 0 e 1.";
    if (!(e.fd > 0 && e.fd <= 1)) return "Fator de demanda deve estar entre 0 e 1.";
    if (!(e.L >= 0)) return "Comprimento inválido.";
    if (!METODOS[e.ref]) return "Método de instalação não reconhecido.";
    if (e.tTermico > 5) return "Tempo de atuação acima de 5 s: a conta de suportabilidade do cabo (k²S²) só vale até 5 s.";
    if (!(e.quedaMontante >= 0)) return "Queda a montante inválida.";
    if (!(e.nAgrup >= 1)) return "O número de circuitos agrupados começa em 1.";
    return "";
  }

  function calcular(entrada) {
    var T = TB(), NativCalc = NC(), e = normalizar(entrada);
    var m = invalidoSe(e); if (m) return NativCalc.invalido("ele-alim", m);
    var c = correntes(e);
    if (c.Ib > IN[IN.length - 1]) return NativCalc.invalido("ele-alim", "Corrente de projeto de " + f2(c.Ib) + " A, acima do maior disjuntor da série (" + IN[IN.length - 1] + " A): divida a carga em mais de um alimentador.");
    var a = escolher(e, c);
    if (!a) return NativCalc.invalido("ele-alim", "Sem capacidade de condução tabelada para este método com esta temperatura (PVC vale até 60 °C).");
    var R = NativCalc.novo("ele-alim");
    var cit = function (it) { return T.n5410(it); };
    R.premissa("Carga", r2(c.S_kVA) + " kVA; corrente nominal " + f2(c.Inom) + " A" + (e.fd < 1 ? "; fator de demanda " + f2(e.fd) : ""), "");
    R.premissa("Sistema", e.sistema + " " + (e.sistema === "FN" ? e.V + " V fase-neutro" : e.V + " V") + "; fp " + f2(e.fp) + (e.uso === "motor" ? "; rendimento " + f2(e.rend) : ""), "");
    R.premissa("Instalação", METODOS[e.ref] + "; " + e.temp + " °C" + (e.ref === "D" ? " no solo" : "") + "; " + (e.nAgrup === 1 ? "1 circuito" : e.nAgrup + " circuitos agrupados") + "; " + f2(e.L) + " m", cit("Tabelas 33, 40 e 42"));
    R.premissa("Cabo", "cobre, PVC 70 °C (750 V ou 0,6/1 kV)", cit("Tabelas 36 e 38"));
    R.premissa("Reatância do cabo", f2(e.x) + " Ω/km (valor usual — conferir no catálogo do cabo)", "");
    R.ver("Disjuntor ≥ corrente de projeto", c.Ib, a.In, "A", { norma: cit("5.3.4.1 a)") });
    R.ver("Disjuntor ≤ capacidade do cabo (corrigida)", a.In, r2(a.izc), "A", { norma: cit("5.3.4.1 a)"), obs: "Iz " + a.iz + " A × fator temperatura " + f2(a.ft) + " × agrupamento " + f2(a.fa) + (a.fh < 1 ? " × neutro carregado " + f2(a.fh) : "") + (a.n > 1 ? " × " + a.n + " cabos por fase" : "") });
    R.ver("Seção mínima", secaoMinima(e), a.S, "mm²", { norma: cit("Tabela 47") });
    R.ver("Queda de tensão no trecho", r2(a.dv), limiteTrecho(e), "%", { norma: cit("6.2.7.2"), obs: e.uso === "alimentador" ? "critério do trecho" : "circuito terminal: nunca acima de 4 %" });
    R.ver("Queda acumulada desde o ponto de entrega", r2(a.dvTotal), limiteTotal(e), "%", { norma: cit("6.2.7.1"), obs: f2(e.quedaMontante) + " % a montante; limite " + (e.quedaTotalMax > 0 ? "informado" : (e.origem === "propria" ? "7 % (transformador próprio)" : "5 % (rede pública)")) });
    if (a.dvPartida != null) R.ver("Queda de tensão na partida do motor", r2(a.dvPartida), 10, "%", { norma: cit("6.5.1 (motores; item a conferir)"), obs: "Ip/In " + f2(e.ipIn) + "; fator de potência na partida " + f2(e.cosPartida) + "; inclui " + f2(e.quedaMontantePartida != null ? e.quedaMontantePartida : e.quedaMontante) + " % a montante" + (e.quedaMontantePartida != null ? " (com a corrente de partida no alimentador)" : " (em regime: na partida ela cresce — o Quadro de cargas faz essa conta)") });
    if (e.uso === "motor" && a.In != null && e.ipIn * c.Inom > MAG_MIN[e.curva] * a.In) R.aviso("Partida de " + f2(e.ipIn * c.Inom) + " A dentro da faixa magnética do disjuntor (curva " + e.curva + ", a partir de " + f2(MAG_MIN[e.curva] * a.In) + " A): pode desarmar ao ligar. Usar curva D, disjuntor-motor ou partida suave.");
    if (e.iccOrig > 0) {
      if (e.icn > 0) R.ver("Capacidade de interrupção do disjuntor", r2(e.iccOrig), e.icn, "kA", { norma: cit("5.3.5.5.1") });
      else R.pendencia("Informe a capacidade de interrupção (Icn/Icu) do disjuntor para conferir contra " + f2(e.iccOrig) + " kA.");
      if (a.sTerm != null) R.ver("Seção mínima para o curto (k²S² ≥ I²t)", r2(a.sTerm), a.S, "mm²", { norma: cit("5.3.5.5.2"), obs: "k = " + K_PVC + "; " + origemCurto(e.tTermico, e.i2t) });
      else R.pendencia("Cabo no curto: " + semEnergia(a.S) + ".");
      if (a.In != null) R.ver("Disparo magnético no curto mínimo (fim do circuito)", CURVAS[e.curva] * a.In, r2(a.cc.iccMin * 1000), "A", { norma: cit("5.1.2.2.4"), soAviso: true, obs: "curva " + e.curva + " (" + CURVAS[e.curva] + " × In); se não atender, conferir o tempo de seccionamento ou usar DR" });
    } else R.pendencia("Corrente de curto-circuito no ponto de origem não informada: capacidade de interrupção, suportabilidade do cabo e disparo não conferidos.");
    if (e.ref === "D") R.aviso("Enterrado: a temperatura informada vale como a do SOLO (referência 20 °C); solo com resistividade térmica de 2,5 K·m/W; o fator de agrupamento usado é o de feixe, mais severo que o de eletrodutos enterrados.");
    if ((e.ref === "E" || e.ref === "F") && e.nAgrup > 1) R.aviso("Bandeja com vários circuitos: usado o fator de feixe (Tabela 42, ref. 1), mais severo que os fatores de bandeja.");
    if (a.n > 1) R.aviso("Cabos em paralelo: mesma seção, mesmo comprimento e mesmo trajeto em todas as fases; cada cabo com a mesma quantidade no neutro e no PE (" + cit("6.2.5.7") + ").");
    if (e.sistema === "3FN" && e.harm === "h33") R.pendencia("Terceira harmônica acima de 33 %: a corrente do neutro passa da de fase — calcular a seção do neutro (" + cit("6.2.6.2") + "); aqui o neutro saiu igual à fase.");
    else if (e.sistema === "3FN" && a.fh === 1) R.aviso("Neutro igual à fase e carga com até 15 % de terceira harmônica. Com muito LED, informática ou inversor, informe a faixa de harmônica: a capacidade do cabo cai para 86 % (" + cit("6.2.5.6.1") + ").");
    var pe = T.secaoPE(a.S);
    R.premissa("Condutor de proteção", a.n + " × " + f2(pe) + " mm²", cit("Tabela 58"));
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, Ib: c.Ib, S_kVA: c.S_kVA, secao: a.S, nCabos: a.n, In: a.In, izc: a.izc, dv: a.dv, dvTotal: a.dvTotal, dvPartida: a.dvPartida, pe: pe,
      neutro: e.sistema === "FF" || e.sistema === "3F" ? 0 : a.S, iccFim: a.cc ? a.cc.icc3 : null, iccMin: a.cc ? a.cc.iccMin : null, zLaco: a.cc ? a.cc.zLaco : null, sTermica: a.sTerm,
      condutores: descreverCabos(e, a, pe) });
  }
  function descreverCabos(e, a, pe) {
    var fn = e.sistema === "FN" ? "F+N" : (e.sistema === "FF" ? "2F" : (e.sistema === "3F" ? "3F" : "3F+N"));
    return (a.n > 1 ? a.n + " × (" : "") + fn + " " + String(a.S).replace(".", ",") + " mm² + PE " + String(pe).replace(".", ",") + " mm²" + (a.n > 1 ? ")" : "");
  }

  /* --------------------------------------------------------------- QUADRO COM ALIMENTADORES
     e = { itens:[entrada de circuito + nome, sistema], alim:{ L, ref, temp, nAgrup, fd, quedaMax, curva, icn, tTermico }, V (linha), origem, iccOrig, fdGeral, quedaTotalMax } */
  function quadro(e) {
    var NativCalc = NC(), itens = arr(e && e.itens);
    if (!itens.length) return NativCalc.invalido("ele-quadro", "Adicione ao menos um circuito à lista do quadro.");
    var V = num(e.V, 220), VFN = V / RAIZ3, al = e.alim || {};
    var fases = { A: 0, B: 0, C: 0 }, ordem = itens.map(function (it, i) { var n = normalizar(it); n.V = n.sistema === "FN" ? VFN : V; return { it: it, e: n, i: i, c: correntes(n) }; });
    var erro = ""; ordem.forEach(function (o) { var m = invalidoSe(o.e); if (m && !erro) erro = (o.it.nome || "Circuito " + (o.i + 1)) + ": " + m; });
    if (erro) return NativCalc.invalido("ele-quadro", erro);
    /* divide as cargas monofásicas e bifásicas pelas fases (maior primeiro na fase mais leve) */
    ordem.slice().sort(function (a, b) { return b.c.S_kVA * b.e.fd - a.c.S_kVA * a.e.fd; }).forEach(function (o) {
      var S = o.c.S_kVA * o.e.fd, L = ["A", "B", "C"].sort(function (x, y) { return fases[x] - fases[y] || (x < y ? -1 : 1); });
      if (o.e.sistema === "FN") { o.fases = L[0]; fases[L[0]] += S; }
      else if (o.e.sistema === "FF") { o.fases = [L[0], L[1]].sort().join(""); fases[L[0]] += S / 2; fases[L[1]] += S / 2; }
      else { o.fases = "ABC"; ["A", "B", "C"].forEach(function (f) { fases[f] += S / 3; }); }
    });
    var fdG = num(e.fdGeral, 1); if (!(fdG > 0 && fdG <= 1)) return NativCalc.invalido("ele-quadro", "Fator de demanda geral deve estar entre 0 e 1.");
    /* ⚠ a corrente de cada fase é a soma VETORIAL. A carga fase-fase puxa S/VLL nas DUAS fases, a ±30° da fase-neutro: em kVA por fase isso
       é S/√3 (0,577·S), não S/2. Com a metade, um quadro com um chuveiro ou máquina 2F de um lado só saía com o alimentador até 15 % menor.
       Três cargas 2F iguais (AB, BC, CA) dão o mesmo S por fase das duas contas. */
    var corr = {};
    ["A", "B", "C"].forEach(function (f) {
      var re = 0, im = 0;
      ordem.forEach(function (o) {
        if (o.fases.indexOf(f) < 0) return;
        var S = o.c.S_kVA * o.e.fd, m = o.fases.length === 1 ? S : (o.fases.length === 2 ? S / RAIZ3 : S / 3), ang = -Math.acos(o.e.fp);
        if (o.fases.length === 2) ang += (({ A: "B", B: "C", C: "A" })[f] === o.fases.replace(f, "") ? 1 : -1) * Math.PI / 6;
        re += m * Math.cos(ang); im += m * Math.sin(ang);
      });
      corr[f] = Math.sqrt(re * re + im * im);
    });
    var maxF = Math.max(corr.A, corr.B, corr.C), somaS = fases.A + fases.B + fases.C;
    var sAlim = 3 * maxF * fdG;   /* o alimentador é dimensionado pela fase mais carregada */
    var fpMed = ordem.reduce(function (s, o) { return s + o.c.S_kVA * o.e.fd * o.e.fp; }, 0) / Math.max(somaS, 1e-9);
    var ea = { uso: "alimentador", pot: sAlim, potUn: "kVA", fp: r2(fpMed), sistema: "3FN", V: V, ref: al.ref || "B1", temp: al.temp, nAgrup: al.nAgrup, L: al.L, quedaMax: al.quedaMax != null && al.quedaMax !== "" ? al.quedaMax : 2,
      quedaMontante: 0, origem: e.origem || "propria", quedaTotalMax: e.quedaTotalMax, iccOrig: e.iccOrig, icn: al.icn, curva: al.curva, tTermico: al.tTermico, i2t: al.i2t, x: al.x, secao: al.secao, harm: al.harm };
    var alim = calcular(ea); if (!alim.ok) return alim;
    var iccQ = alim.iccFim;
    var R = NativCalc.novo("ele-quadro");
    var res = ordem.map(function (o) {
      var ei = {}; Object.keys(o.it).forEach(function (k) { ei[k] = o.it[k]; });
      ei.V = o.e.V; ei.quedaMontante = alim.dvTotal; ei.origem = e.origem || "propria"; ei.quedaTotalMax = e.quedaTotalMax;
      if (iccQ != null) { ei.iccOrig = r2(iccQ); ei.zLaco = alim.zLaco; }
      /* na partida o alimentador leva a corrente do quadro MAIS o acréscimo da partida */
      if (o.e.uso === "motor") ei.quedaMontantePartida = alim.dvTotal + queda({ sistema: o.e.sistema, V: o.e.V, L: alim.e.L, x: alim.e.x }, alim.secao, alim.nCabos, (Math.max(1, o.e.ipIn) - 1) * o.c.Inom, o.e.cosPartida);
      if (!(num(ei.i2t, 0) > 0)) ei.i2t = e.i2t;
      var r = calcular(ei); return { nome: o.it.nome || "Circuito " + (o.i + 1), fases: o.fases, r: r };
    });
    /* as verificações do quadro: cada circuito vira uma linha-resumo com o pior caso dele */
    alim.verificacoes.forEach(function (v) { var u = {}; Object.keys(v).forEach(function (k) { u[k] = v[k]; }); R.ver("Alimentador: " + v.nome, v.solicitante, v.resistente, v.unidade, { norma: u.norma, obs: u.obs, sit: u.sit, razao: u.razao }); });
    var semI2t = [];
    res.forEach(function (x) {
      if (!x.r.ok) { R.pendencia(x.nome + ": " + x.r.motivo); return; }
      var pior = null;
      x.r.verificacoes.forEach(function (v) { var peso = v.sit === "falha" ? 3 : (v.sit === "atencao" ? 2 : 1); var raz = v.razao == null ? 0 : v.razao; if (!pior || peso > pior.p || (peso === pior.p && raz > pior.raz)) pior = { p: peso, raz: raz, v: v }; });
      R.ver(x.nome + " — " + x.r.condutores + ", " + x.r.In + " A: " + pior.v.nome.toLowerCase(), pior.v.solicitante, pior.v.resistente, pior.v.unidade, { norma: pior.v.norma, sit: pior.v.sit, razao: pior.v.razao, obs: "fase(s) " + x.fases });
      x.r.pendencias.forEach(function (p) { if (/^Cabo no curto/.test(p)) semI2t.push(x.r.secao); else if (!/curto-circuito no ponto de origem/.test(p)) R.pendencia(x.nome + ": " + p); });
    });
    if (semI2t.length) R.pendencia("Cabos dos circuitos no curto: " + semEnergia(Math.min.apply(null, semI2t)) + " (vale para o menor cabo da lista).");
    var maiorF = Math.max(fases.A, fases.B, fases.C), deseq = maiorF > 0 ? (maiorF - Math.min(fases.A, fases.B, fases.C)) / maiorF * 100 : 0;
    R.premissa("Demanda", "soma " + f2(somaS) + " kVA; fator de demanda geral " + f2(fdG) + "; alimentador pela fase mais carregada (" + f2(sAlim) + " kVA)", "");
    R.premissa("Fases", "A " + f2(fases.A) + " kVA; B " + f2(fases.B) + " kVA; C " + f2(fases.C) + " kVA (desequilíbrio " + f2(deseq) + " %)", TB().n5410("4.2.5.6"));
    if (iccQ != null) R.premissa("Curto-circuito no quadro", f2(iccQ) + " kA (trifásico, após o alimentador)", "");
    else R.pendencia("Informe a corrente de curto-circuito no ponto de entrega para conferir os disjuntores.");
    if (deseq > 15) R.aviso("Desequilíbrio entre fases de " + f2(deseq) + " %: redistribua as cargas monofásicas (critério RA: até 15 %).");
    alim.avisos.forEach(function (a) { R.aviso("Alimentador: " + a); });
    /* ⚠ as pendências do alimentador sumiam: sem a capacidade de interrupção do GERAL o quadro podia sair verde */
    alim.pendencias.forEach(function (p) { if (!/ponto de origem não informada/.test(p)) R.pendencia("Alimentador: " + p); });
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, alimentador: alim, itens: res, fases: fases, fasesCorrente_kVA: corr, demanda_kVA: sAlim, iccQuadro: iccQ, V: V });
  }

  /* --------------------------------------------------------------- CURTO-CIRCUITO DOS CIRCUITOS DO MODELO
     o = { analise: EleCircuitos.analisar(...), iccEntrada (kA no ponto de entrega), icnGeral, icn (terminais), curva, tTermico } */
  function conferirModelo(o) {
    var NativCalc = NC(), T = TB(), A = o && o.analise;
    if (!A || !A.ok) return NativCalc.invalido("ele-curto", (A && A.motivo) || "Não há circuitos no modelo: lance os pontos e rode o \"Circuitos e quadro\".");
    var icc0 = num(o.iccEntrada, null); if (!(icc0 > 0)) return NativCalc.invalido("ele-curto", "Informe a corrente de curto-circuito no ponto de entrega (a concessionária fornece; kA).");
    var C = A.criterios, VFN = C.tensaoFN.valor, VLL = C.tensaoFF.valor, curva = CURVAS[o.curva] ? o.curva : "C", t = num(o.tTermico, 0), i2t = num(o.i2t, 0), i2tG = num(o.i2tGeral, 0), x = num(o.x, 0.10);
    var al = A.alimentador || {}, Zo = zOrigem(VLL, icc0), R = NativCalc.novo("ele-curto");
    if (!al.secao) R.pendencia("O alimentador não tem seção calculada: o curto no quadro foi tomado igual ao do ponto de entrega (lado conservador para os disjuntores).");
    var La = al.secao ? al.comprimento / 1000 : 0;
    var rAl = al.secao ? r20min(al.secao) * La : 0, xAl = x * La;
    var iccQ = al.secao ? C_MAX * (VLL / RAIZ3) / Math.sqrt(rAl * rAl + Math.pow(C_MAX * Zo + xAl, 2)) / 1000 : icc0;
    if (al.secao) {
      var st = secaoCurto(icc0, t, i2tG, 1);
      if (st != null) R.ver("Alimentador: seção para o curto", r2(st), al.secao, "mm²", { norma: T.n5410("5.3.5.5.2"), obs: "k = " + K_PVC + "; " + origemCurto(t, i2tG) });
      else R.pendencia("Alimentador no curto: " + semEnergia(al.secao) + ".");
    }
    var icnG = num(o.icnGeral, null);
    if (icnG > 0) R.ver("Disjuntor geral: capacidade de interrupção", r2(iccQ), icnG, "kA", { norma: T.n5410("5.3.5.5.1") });
    else R.pendencia("Informe a capacidade de interrupção do disjuntor geral (no quadro: " + f2(iccQ) + " kA).");
    var icn = num(o.icn, null), linhas = [], menor = null;
    if (!(icn > 0)) R.pendencia("Informe a capacidade de interrupção dos disjuntores dos circuitos.");
    arr(A.circuitos).forEach(function (c) {
      var S = c.dim && c.dim.secao, In = c.dim && c.dim.In; if (!S || !In) { R.pendencia(c.id + ": sem seção ou disjuntor."); return; }
      var L = num(c.Lmax, 0) / 1000, pe = c.dim.pe || T.secaoPE(S);
      var Zf = Math.sqrt(Math.pow(T.r70(S) * L, 2) + Math.pow(x * L, 2)), Zpe = Math.sqrt(Math.pow(T.r70(pe) * L, 2) + Math.pow(x * L, 2));
      var ZaF = al.secao ? Math.sqrt(Math.pow(T.r70(al.secao) * La, 2) + xAl * xAl) : 0;
      var iccMin = C_MIN * VFN / (Zo + ZaF + (al.pe ? Math.sqrt(Math.pow(T.r70(al.pe) * La, 2) + xAl * xAl) : ZaF) + Zf + Zpe) / 1000;
      var st2 = secaoCurto(iccQ, t, i2t, 1);
      var rot = c.id + " (" + c.nome + ")";
      if (icn > 0) R.ver(rot + ": capacidade de interrupção", r2(iccQ), icn, "kA", { norma: T.n5410("5.3.5.5.1") });
      if (st2 != null) R.ver(rot + ": seção para o curto", r2(st2), S, "mm²", { norma: T.n5410("5.3.5.5.2"), obs: origemCurto(t, i2t) });
      else menor = menor == null ? S : Math.min(menor, S);
      R.ver(rot + ": disparo magnético no fim do circuito", CURVAS[curva] * In, r2(iccMin * 1000), "A", { norma: T.n5410("5.1.2.2.4"), soAviso: true, obs: "curva " + curva + "; " + f2(num(c.Lmax, 0)) + " m" });
      linhas.push({ id: c.id, nome: c.nome, secao: S, In: In, L: num(c.Lmax, 0), iccMin: iccMin, ok: iccMin * 1000 >= CURVAS[curva] * In });
    });
    if (menor != null) R.pendencia("Cabos dos circuitos no curto: " + semEnergia(menor) + " (vale para o menor cabo).");
    R.premissa("Curto no ponto de entrega", f2(icc0) + " kA (informado)", "");
    R.premissa("Curto no quadro", f2(iccQ) + " kA (trifásico, após o alimentador de " + f2(al.comprimento || 0) + " m)", "");
    R.premissa("Curto fase-terra na entrada", "impedância da rede tomada igual à do curto trifásico; se a concessionária informar o fase-terra e ele for menor, o disparo no fim dos circuitos tem de ser refeito", "");
    R.premissa("Fator de tensão", "1,05 no curto máximo e 0,95 no mínimo", "IEC 60909-0");
    R.premissa("Curva dos disjuntores", curva + " (disparo garantido em " + CURVAS[curva] + " × In)", "NBR NM 60898");
    R.premissa("Reatância dos cabos", f2(x) + " Ω/km (valor usual — conferir)", "");
    if (al.provisorio) R.aviso("O comprimento do alimentador é o provisório: informe o real no \"Circuitos e quadro\".");
    return R.fechar({ assinatura: NativCalc.assinatura([o.iccEntrada, o.icnGeral, o.icn, o.curva, o.tTermico, o.i2t, o.i2tGeral, linhas]), iccEntrada: icc0, iccQuadro: iccQ, linhas: linhas, curva: curva });
  }

  /* --------------------------------------------------------------- CORREÇÃO DO FATOR DE POTÊNCIA
     Qc = P (tan φ1 − tan φ2); ordem de ressonância com o transformador h = √(Scc / Qc), Scc = S_trafo / z */
  var PASSOS = [2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 25, 30, 35, 40, 50, 60, 75, 80, 90, 100, 125, 150, 175, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];
  function capacitor(e) {
    var NativCalc = NC(), P = num(e.P, null), f1 = num(e.fp1, null), f2a = num(e.fpAlvo, 0.95), V = num(e.V, 380), S = num(e.trafo, null), z = num(e.z, null);
    if (!(P > 0)) return NativCalc.invalido("ele-capacitor", "Informe a potência ativa (kW) da instalação.");
    if (!(f1 > 0 && f1 < 1)) return NativCalc.invalido("ele-capacitor", "Informe o fator de potência atual (entre 0 e 1).");
    if (!(f2a > 0 && f2a <= 1) || f2a < f1) return NativCalc.invalido("ele-capacitor", "O fator de potência desejado deve ser maior que o atual e no máximo 1.");
    var R = NativCalc.novo("ele-capacitor");
    var tan = function (c) { return Math.tan(Math.acos(c)); };
    var qMin = P * (tan(f1) - tan(f2a)), banco = null;
    for (var i = 0; i < PASSOS.length; i++) if (PASSOS[i] >= qMin - 1e-9) { banco = PASSOS[i]; break; }
    if (banco == null) return NativCalc.invalido("ele-capacitor", "Banco acima de 1.000 kvar: dividir em mais de um ponto de correção.");
    var Q1 = P * tan(f1), Q2 = Q1 - banco, fpFinal = P / Math.sqrt(P * P + Q2 * Q2);
    var Ic = banco * 1000 / (RAIZ3 * V), Icab = 1.35 * Ic, In = null;
    for (i = 0; i < IN.length; i++) if (IN[i] >= Icab - 1e-9) { In = IN[i]; break; }
    R.ver("Fator de potência obtido", 0.92, r2(fpFinal * 1000) / 1000, "", { norma: "ANEEL, REN 1000/2021", item: "fator de potência de referência 0,92", obs: "com " + banco + " kvar" });
    if (Q2 < 0) R.ver("Sem excesso de capacitivo", banco, r2(Q1), "kvar", { soAviso: true, obs: "o banco passa a carga reativa: use estágios automáticos" });
    var h = null;
    if (S > 0 && z > 0) {
      h = Math.sqrt((S / (z / 100)) / banco);
      var perto = [3, 5, 7, 11, 13].filter(function (k) { return Math.abs(h - k) < 0.5; })[0];
      R.ver("Ressonância longe das harmônicas (3, 5, 7, 11, 13)", perto ? 1 : 0, perto ? 0.5 : 1, "", { soAviso: true, obs: "ordem de ressonância " + f2(h) + (perto ? " — perto da " + perto + "ª: usar reatores de dessintonia" : "") });
    } else R.pendencia("Informe o transformador (kVA e Z%) para calcular a ressonância.");
    R.premissa("Potência ativa e fp atual", f2(P) + " kW; fp " + f2(f1), "");
    R.premissa("Potência reativa a compensar", f2(qMin) + " kvar para fp " + f2(f2a) + " — banco comercial " + banco + " kvar", "Qc = P (tan φ1 − tan φ2)");
    R.premissa("Corrente do banco", f2(Ic) + " A em " + V + " V; condutores e proteção para 135 % = " + f2(Icab) + " A" + (In ? " (disjuntor " + In + " A)" : ""), "critério RA (tolerância e harmônicas dos capacitores; conferir o manual do fabricante)");
    R.aviso("Banco fixo só para carga constante; carga variável pede banco automático em estágios.");
    return R.fechar({ assinatura: NativCalc.assinatura([P, f1, f2a, V, S, z]), qMin: qMin, banco: banco, fpFinal: fpFinal, Ic: Ic, In: In, ressonancia: h, P: P, fp1: f1, fpAlvo: f2a, Q1: Q1, Q2: Q2, V: V });
  }

  var EleAlim = { calcular: calcular, quadro: quadro, conferirModelo: conferirModelo, capacitor: capacitor, correntes: correntes, normalizar: normalizar,
    IN: IN, SECOES: SECOES, CURVAS: CURVAS, METODOS: METODOS, fatorSolo: fatorSolo, PADRAO: PADRAO, K_PVC: K_PVC };
  global.EleAlim = EleAlim;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAlim;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
