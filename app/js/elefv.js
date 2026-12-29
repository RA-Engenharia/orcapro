/* =====================================================================
 * elefv.js — FOTOVOLTAICO conectado à rede (28/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 *   EleFv.calcular(e) → potência pelo consumo, arranjo (séries e strings dentro dos limites do inversor), tensões na
 *                       temperatura extrema, fusível de string, DPS e cabos CC, circuito CA (js/elealim.js), geração por mês,
 *                       o que cabe no telhado, peso e quantitativos.
 *
 * ⚠ Os dados do módulo e do inversor vêm da FOLHA DO FABRICANTE e a irradiação (HSP) do CRESESB SunData ou outra medição:
 *   nada disso é tabela deste arquivo. Sem a conferência marcada, o resultado sai com pendência.
 * ⚠ Regras da NBR 16690 (fusível de string, DPS com Uc ≥ 1,2 Voc, queda CC até 3 % como recomendação) conferidas em fontes
 *   secundárias (Canal Solar; trabalho da UFPE que analisa a norma), não no texto oficial: itens marcados "a conferir".
 * Teste: node tools/test-ele-fv.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function AL() { TB(); return dep("EleAlim", "./elealim.js"); }
  /* ⚠ "1.500" é mil e quinhentos em PT-BR (grupo de 3 casas que não começa por zero); "0.5" continua meio */
  function num(v, d) {
    var t = typeof v === "string" ? v.trim() : v;
    if (typeof t === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    var n = typeof t === "string" ? Number(t.replace(",", ".")) : Number(t); return v != null && v !== "" && isFinite(n) ? n : d;
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f0(v) { return String(Math.round(v)); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var RAIZ3 = Math.sqrt(3);
  var DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  /* resistência CC a 20 °C do condutor de cobre estanhado classe 5 (IEC 60228), Ω/km, e corrente de dois cabos solares encostados
     sobre superfície a 60 °C ambiente (EN 50618, tabela A.3 — conferir no catálogo do cabo usado) */
  var CABO_CC = { 4: { r20: 5.09, iz: 44 }, 6: { r20: 3.39, iz: 57 }, 10: { r20: 1.95, iz: 79 }, 16: { r20: 1.24, iz: 107 } };
  var T_CABO = 70;   /* temperatura de operação adotada para a queda no cabo CC */
  var FUSIVEIS = [8, 10, 12, 15, 16, 20, 25, 30, 32, 35, 40];
  var SISTEMAS_CA = { FN: { nome: "monofásico 220 V (fase-neutro)", sistema: "FN", V: 220, k: 1 }, FF: { nome: "bifásico 220 V (fase-fase)", sistema: "FF", V: 220, k: 1 },
    T220: { nome: "trifásico 220 V", sistema: "3F", V: 220, k: RAIZ3 }, T380: { nome: "trifásico 380 V", sistema: "3F", V: 380, k: RAIZ3 } };
  /* ⚠ valor mínimo faturável (REN ANEEL 1.000/2021, art. 291 — conferir): a compensação não baixa a conta abaixo dele */
  var DISP = { "0": 0, "30": 30, "50": 50, "100": 100 };

  var PADRAO = { consumo: 0, compensar: 100, disp: "30", hsp: 0, hsp12: "", pr: 0.75, tmin: 10, tmax: 70,
    pm: 0, voc: 0, vmp: 0, isc: 0, imp: 0, bvoc: -0.27, bpmax: -0.35, mcomp: 0, mlarg: 0, mpeso: 0, ifus: 0, vsis: 1000, confModulo: false,
    pac: 0, pdcmax: 0, vdcmax: 0, vmin: 0, vmax: 0, imppt: 0, iscmax: 0, nmppt: 0, iacmax: 0, confInversor: false,
    nmod: 0, ns: 0, nstr: 0,
    rl: 0, rw: 0, margem: 0.5, posicao: "retrato", telhado: "coplanar", beta: 10, lat: null, agrupcc: 0, origem: "publica",
    ldc: 20, secdc: "6", izdc: 0, ca: "FF", lac: 20, ref: "B1", tempca: 30, quedaca: 1.5, iccOrig: 0, icn: 0, spda: false };
  var NUMS = ["consumo", "compensar", "hsp", "pr", "tmin", "tmax", "pm", "voc", "vmp", "isc", "imp", "bvoc", "bpmax", "mcomp", "mlarg", "mpeso", "ifus", "vsis",
    "pac", "pdcmax", "vdcmax", "vmin", "vmax", "imppt", "iscmax", "nmppt", "iacmax", "nmod", "ns", "nstr", "rl", "rw", "margem", "beta", "lat", "agrupcc", "ldc", "izdc", "lac", "tempca", "quedaca", "iccOrig", "icn"];
  function normalizar(e) {
    var o = {}; Object.keys(PADRAO).forEach(function (k) { o[k] = PADRAO[k]; });
    Object.keys(e || {}).forEach(function (k) { if (e[k] !== "" && e[k] != null) o[k] = e[k]; });
    NUMS.forEach(function (k) { o[k] = num(o[k], PADRAO[k]); });
    return o;
  }

  /* 12 valores de HSP separados por ; ou espaço (vírgula é decimal) */
  function lista12(t) {
    var p = String(t || "").split(/[;\s]+/).filter(Boolean).map(function (x) { return num(x, NaN); });
    return p.length === 12 && p.every(function (x) { return x > 0 && x < 12; }) ? p : null;
  }
  /* tensões na temperatura de célula: Voc pelo coeficiente de Voc; Vmp aproximado pelo de Pmax (mais pessimista que o de Voc) */
  function tensao(v, coef, t) { return v * (1 + coef / 100 * (t - 25)); }

  /* escolhe séries (ns) e nº de strings: o que entrega pelo menos n módulos com a menor sobra e, empatando, menos strings.
     ⚠ a corrente do MPPT entra antes da sobra (até 2 módulos ou 15 %): sem isso 21 módulos saíam em 3 × 7, com o inversor
     cortando potência, quando 2 × 11 cabia na corrente */
  function arranjo(e, n, nsMin, nsMax, strMax) {
    var melhor = null, ns, nmppt = Math.round(e.nmppt);
    var ini = e.ns > 0 ? Math.round(e.ns) : nsMin, fim = e.ns > 0 ? Math.round(e.ns) : nsMax;
    function menor(a, b) { for (var i = 0; i < a.nota.length; i++) if (a.nota[i] !== b.nota[i]) return a.nota[i] < b.nota[i]; return false; }
    for (ns = ini; ns <= fim; ns++) {
      if (ns < 1) continue;
      var s = e.nstr > 0 ? Math.round(e.nstr) : Math.max(1, Math.ceil(n / ns - 1e-9)), tot = ns * s, sobra = tot - n;
      var corrente = Math.ceil(s / nmppt) * e.imp <= e.imppt + 1e-9 && Math.abs(sobra) <= Math.max(2, 0.15 * n);
      var cand = { ns: ns, nstr: s, total: tot, nota: [s <= strMax ? 0 : 1, corrente ? 0 : 1, Math.abs(sobra), sobra < 0 ? 1 : 0, s] };
      if (!melhor || menor(cand, melhor)) melhor = cand;
    }
    return melhor;
  }

  /* quantos módulos cabem no retângulo do telhado, e o passo entre fileiras */
  function telhado(e) {
    var mw = e.mlarg / 1000, mh = e.mcomp / 1000;
    if (!(mw > 0 && mh > 0 && e.rl > 0 && e.rw > 0)) return null;
    if (e.posicao === "paisagem") { var t = mw; mw = mh; mh = t; }
    var g = 0.02, L = e.rl - 2 * e.margem, W = e.rw - 2 * e.margem, inclinada = e.telhado === "laje", beta = inclinada ? e.beta * Math.PI / 180 : 0;
    var proj = mh * Math.cos(beta), passo = proj + g, alfa = null;
    if (inclinada && e.beta > 0 && e.lat != null) {
      /* sol do meio-dia no solstício de inverno: a fileira da frente não sombreia a de trás */
      alfa = 90 - Math.abs(e.lat) - 23.45;
      if (alfa > 0) passo = proj + mh * Math.sin(beta) / Math.tan(alfa * Math.PI / 180);
    }
    var cols = L >= mw ? Math.floor((L + g) / (mw + g) + 1e-9) : 0;
    var linhas = W >= proj ? (inclinada ? Math.floor((W - proj) / passo + 1e-9) + 1 : Math.floor((W + g) / (mh + g) + 1e-9)) : 0;
    return { mw: mw, mh: mh, gap: g, cols: cols, linhas: linhas, passo: inclinada ? passo : mh + g, proj: proj, alfa: alfa, capacidade: cols * linhas, beta: inclinada ? e.beta : 0 };
  }

  function calcular(entrada) {
    var NativCalc = NC(), e = normalizar(entrada);
    function inv(m) { return NativCalc.invalido("ele-fv", m); }
    if (!(e.nmod > 0) && !(e.consumo > 0) && !(e.ns > 0 && e.nstr > 0)) return inv("Informe o consumo médio mensal (kWh) ou o número de módulos.");
    var h12 = null;
    if (String(e.hsp12 || "").trim()) { h12 = lista12(e.hsp12); if (!h12) return inv("HSP mensal: informe os 12 valores, de janeiro a dezembro, separados por ponto e vírgula."); }
    var hsp = h12 ? h12.reduce(function (a, v, i) { return a + v * DIAS[i]; }, 0) / 365 : e.hsp;
    if (!(hsp > 0 && hsp < 12)) return inv("Informe a irradiação do local em HSP (kWh/m²·dia no plano dos módulos), do CRESESB SunData ou de outra medição.");
    if (!(e.pr > 0.4 && e.pr <= 1)) return inv("O desempenho (PR) é um número entre 0,4 e 1 (por exemplo, 0,75).");
    if (!(e.pm > 0 && e.voc > 0 && e.vmp > 0 && e.isc > 0 && e.imp > 0)) return inv("Informe os dados do módulo (potência, Voc, Vmp, Isc e Imp) da folha do fabricante.");
    if (!(e.vmp < e.voc && e.imp <= e.isc)) return inv("Confira o módulo: Vmp tem de ser menor que Voc e Imp não passa de Isc.");
    if (!(e.pac > 0 && e.vdcmax > 0 && e.vmin > 0 && e.vmax > e.vmin && e.imppt > 0 && e.iscmax > 0 && e.nmppt >= 1)) return inv("Informe os dados do inversor (potência CA, tensão CC máxima, faixa do MPPT, correntes por MPPT e número de MPPTs).");
    if (!(e.bvoc < 0 && e.bvoc > -1 && e.bpmax < 0 && e.bpmax > -1)) return inv("Os coeficientes de temperatura de Voc e Pmax são negativos, em %/°C (ex.: -0,27 e -0,35).");
    if (!(e.tmin >= -20 && e.tmin <= 40 && e.tmax >= 25 && e.tmax <= 90)) return inv("Temperaturas de célula fora do esperado: mínima entre -20 e 40 °C, máxima entre 25 e 90 °C.");
    var cab = CABO_CC[e.secdc], ca = SISTEMAS_CA[e.ca];
    if (!cab || !ca) return inv("Escolha a seção do cabo CC e o sistema do lado CA.");
    if (!(e.ldc >= 0 && e.lac >= 0)) return inv("Comprimento de cabo inválido.");
    if (!(e.margem >= 0)) return inv("A margem das bordas não pode ser negativa.");
    if (e.telhado === "laje" && !(e.beta >= 0 && e.beta <= 60)) return inv("Inclinação da estrutura na laje: entre 0 e 60 graus.");
    if (e.lat != null && !(Math.abs(e.lat) <= 60)) return inv("Latitude fora do esperado (graus, negativa no sul).");
    var iacNom = e.pac * 1000 / (ca.V * ca.k);
    /* ⚠ corrente CA digitada abaixo da física (5 kW em 220 V com "5 A") dimensionava disjuntor e cabo para um quarto da carga */
    if (e.iacmax > 0 && e.iacmax < 0.95 * iacNom) return inv("Corrente CA máxima de " + f1(e.iacmax) + " A é menor que a da potência do inversor (" + f1(iacNom) + " A): confira o valor e a ligação.");
    var R = NativCalc.novo("ele-fv"), i, P = "NBR 16690 (a conferir no texto oficial)";

    /* ---- potência necessária */
    /* ⚠ o mínimo faturável já fica coberto pela parte não compensada: só limita a compensação, não se desconta dela */
    var meta = Math.max(0, Math.min(e.consumo * e.compensar / 100, e.consumo - (DISP[e.disp] || 0)));
    var pNec = meta / (365 / 12 * hsp * e.pr);
    var nPed = e.nmod > 0 ? Math.round(e.nmod) : (e.ns > 0 && e.nstr > 0 ? Math.round(e.ns) * Math.round(e.nstr) : Math.ceil(pNec * 1000 / e.pm - 1e-9));
    if (!(nPed >= 1)) return inv("O consumo informado não passa do custo de disponibilidade: não há o que compensar.");
    if (nPed > 20000) return inv("Mais de 20.000 módulos: isto é usina, faça o projeto específico.");

    /* ---- limites de série e de strings */
    var vocFrio = tensao(e.voc, e.bvoc, e.tmin), vmpQuente = tensao(e.vmp, e.bpmax, e.tmax), vmpFrio = tensao(e.vmp, e.bpmax, e.tmin);
    var vlim = Math.min(e.vdcmax, e.vsis > 0 ? e.vsis : e.vdcmax);
    var nsMax = Math.floor(vlim / vocFrio + 1e-9), nsMin = Math.ceil(e.vmin / vmpQuente - 1e-9);
    var nmppt = Math.round(e.nmppt), npMax = Math.floor(e.iscmax / e.isc + 1e-9), strMax = Math.max(0, npMax) * nmppt;
    if (nsMax < 1) return inv("A tensão de um módulo no frio (" + f1(vocFrio) + " V) já passa da tensão CC máxima: confira o inversor ou o módulo.");
    var nsMinUsar = Math.min(Math.max(1, nsMin), nsMax);
    var a = arranjo(e, nPed, nsMinUsar, nsMax, Math.max(1, strMax));
    var ns = a.ns, nstr = a.nstr, n = a.total, np = Math.ceil(nstr / nmppt);
    if (n !== nPed) R.aviso("Arranjo com " + n + " módulos (" + nstr + " × " + ns + ") no lugar dos " + nPed + " pedidos, para fechar séries iguais.");
    var pdc = n * e.pm / 1000, vocS = ns * e.voc, vocSf = ns * vocFrio;
    R.ver("Potência do módulo coerente com Vmp × Imp", r2(Math.abs(e.pm - e.vmp * e.imp) / e.pm * 100), 5, "%", { norma: "folha do módulo", soAviso: true, obs: f1(e.vmp) + " V × " + f1(e.imp) + " A = " + f0(e.vmp * e.imp) + " W contra " + f0(e.pm) + " Wp" });

    /* ---- tensões */
    R.ver("Voc da série no frio ≤ tensão CC máxima do inversor", r2(vocSf), e.vdcmax, "V", { norma: P, obs: ns + " × " + f2(vocFrio) + " V a " + f0(e.tmin) + " °C de célula" });
    if (e.vsis > 0) R.ver("Voc da série no frio ≤ tensão máxima do sistema do módulo", r2(vocSf), e.vsis, "V", { norma: "folha do módulo" });
    R.ver("Vmp da série no calor ≥ início do MPPT", e.vmin, r2(ns * vmpQuente), "V", { norma: "folha do inversor", obs: "célula a " + f0(e.tmax) + " °C" });
    R.ver("Vmp da série no frio ≤ fim do MPPT", r2(ns * vmpFrio), e.vmax, "V", { norma: "folha do inversor", soAviso: true, obs: "acima da faixa o inversor deixa de seguir a máxima potência" });
    /* ---- correntes */
    R.ver("Isc das strings em paralelo ≤ corrente de curto do MPPT", r2(np * e.isc), e.iscmax, "A", { norma: "folha do inversor", obs: qtos(np, "string", "strings") + " por MPPT" });
    R.ver("1,25 × Isc (irradiância acima do padrão) ≤ corrente de curto do MPPT", r2(1.25 * np * e.isc), e.iscmax, "A", { norma: P, soAviso: true });
    R.ver("Imp das strings em paralelo ≤ corrente de operação do MPPT", r2(np * e.imp), e.imppt, "A", { norma: "folha do inversor", soAviso: true, obs: "acima disso o inversor limita a potência" });
    R.ver("Strings dentro dos MPPTs do inversor", nstr, strMax, "", { norma: "folha do inversor", obs: qtos(nmppt, "MPPT", "MPPTs") + ", até " + qtos(npMax, "string", "strings em paralelo") + " em cada um" });

    /* ---- potência CC × inversor */
    var fdi = pdc / e.pac;
    if (e.pdcmax > 0) R.ver("Potência CC ≤ máxima do inversor", r2(pdc), e.pdcmax, "kWp", { norma: "folha do inversor" });
    else R.pendencia("Informe a potência CC máxima do inversor (folha do fabricante).");
    R.premissa("Relação CC/CA", f2(fdi) + " (" + f2(pdc) + " kWp para " + f2(e.pac) + " kW)", "");
    if (fdi > 1.35) R.aviso("Relação CC/CA de " + f2(fdi) + ": acima do usual, conferir o limite e o corte de potência com o fabricante.");

    /* ---- fusível de string: a corrente das outras strings voltando por uma delas */
    var irev = (np - 1) * e.isc, fus = null, precisaFus = false;
    if (np >= 2 && !(e.ifus > 0)) R.pendencia("Informe o fusível de série máximo do módulo para saber se a string precisa de fusível.");
    if (e.ifus > 0 && irev > e.ifus + 1e-9) precisaFus = true;
    else if (!(e.ifus > 0) && np >= 3) precisaFus = true;
    if (precisaFus) {
      for (i = 0; i < FUSIVEIS.length; i++) if (FUSIVEIS[i] >= 1.5 * e.isc - 1e-9 && FUSIVEIS[i] <= 2.4 * e.isc + 1e-9 && (!(e.ifus > 0) || FUSIVEIS[i] <= e.ifus + 1e-9)) { fus = FUSIVEIS[i]; break; }
      if (fus) R.premissa("Fusível de string (gPV)", fus + " A em cada polo de cada string (1,5·Isc ≤ In ≤ 2,4·Isc e ≤ máximo do módulo)", P);
      else R.ver("Existe fusível gPV entre 1,5·Isc e o máximo do módulo", r2(1.5 * e.isc), e.ifus, "A", { norma: P, obs: "sem calibre que sirva: reduzir strings em paralelo" });
    } else R.premissa("Fusível de string", np < 2 ? "dispensado (uma string por MPPT)" : (e.ifus > 0 ? "dispensado: corrente reversa " + f1(irev) + " A ≤ " + f1(e.ifus) + " A do módulo" : "não verificado: falta o fusível de série máximo do módulo"), P);

    /* ---- cabo CC */
    var iproj = precisaFus && fus ? fus : 1.25 * e.isc * Math.max(1, np - 1);
    /* ⚠ strings no mesmo eletroduto aquecem umas às outras: sem o agrupamento, 10 strings em 4 mm² "atendiam" 25 A */
    var juntos = e.agrupcc >= 1 ? Math.round(e.agrupcc) : nstr, faCC = TB().fatorAgrupamento(juntos);
    var izc = (e.izdc > 0 ? e.izdc : cab.iz) * faCC;
    R.ver("Cabo CC: corrente de projeto ≤ capacidade", r2(iproj), r2(izc), "A", { norma: P, obs: (precisaFus && fus ? "calibre do fusível" : "1,25 × Isc" + (np > 2 ? " × " + (np - 1) + " strings" : "")) + "; capacidade " + (e.izdc > 0 ? "informada" : "EN 50618, 2 cabos a 60 °C (conferir no catálogo)") + " × " + f2(faCC) + " (" + (juntos === 1 ? "1 string sozinha" : juntos + " strings juntas") + ", NBR 5410 Tabela 42)" });
    var rT = cab.r20 * (1 + 0.00393 * (T_CABO - 20)) / 1000, dvdc = 2 * e.ldc * e.imp * rT / (ns * e.vmp) * 100;
    R.ver("Queda de tensão no lado CC", r2(dvdc), 3, "%", { norma: P, soAviso: true, obs: "2 × " + f1(e.ldc) + " m, " + e.secdc + " mm², recomendação de até 3 %" });
    var uc = Math.max(1.2 * vocS, vocSf);
    R.premissa("DPS CC (um por MPPT)", "classe " + (e.spda ? "I+II" : "II") + ", Uc ≥ " + f0(Math.ceil(uc)) + " V, In ≥ 5 kA, entre cada polo e a terra", P);
    var usados = Math.min(nstr, nmppt), dpsJunto = e.ldc > 10;
    if (dpsJunto) R.aviso("Cabo CC com mais de 10 m: prever DPS também junto aos módulos (caixa de strings), além do junto ao inversor (a conferir).");
    R.premissa("Seccionamento CC", "interruptor-seccionador CC para " + f0(Math.ceil(vocSf)) + " V e " + f1(1.25 * e.isc * np) + " A em cada MPPT usado (" + usados + "), sem unir os MPPTs, acessível junto ao inversor", P);
    if (e.spda) R.aviso("Edificação com SPDA: manter a distância de segurança entre os módulos e os condutores do SPDA (ferramenta SPDA) ou equipotencializar com DPS classe I.");
    R.aviso("Aterrar as molduras e a estrutura (equipotencialização) no mesmo barramento da instalação.");

    /* ---- lado CA pelo motor de baixa tensão */
    var iac = e.iacmax > 0 ? e.iacmax : iacNom;
    var A = AL(), rca = A.calcular({ uso: "alimentador", potUn: "A", pot: iac, fp: 1, fd: 1, sistema: ca.sistema, V: ca.V, L: e.lac, ref: e.ref, temp: e.tempca, quedaMax: e.quedaca, origem: e.origem === "propria" ? "propria" : "publica", iccOrig: e.iccOrig > 0 ? e.iccOrig : "", icn: e.icn > 0 ? e.icn : "" });
    if (!rca.ok) return inv("Lado CA: " + rca.motivo);
    rca.verificacoes.forEach(function (v) { R.ver("CA: " + v.nome, v.solicitante, v.resistente, v.unidade, { sit: v.sit, razao: v.razao, norma: v.norma, item: v.item, obs: v.obs }); });
    rca.pendencias.forEach(function (p) { R.pendencia("CA: " + p); });
    R.premissa("Saída do inversor", f1(iac) + " A, " + ca.nome + (e.iacmax > 0 ? "" : " (calculada pela potência: conferir a corrente máxima na folha)"), "");
    R.premissa("Circuito CA", rca.condutores + ", disjuntor " + rca.In + " A, " + f1(e.lac) + " m", "ABNT NBR 5410");
    R.premissa("DPS CA", "classe " + (e.spda ? "I+II" : "II") + " no quadro onde o inversor liga", "ABNT NBR 5410 6.3.5");

    /* ---- telhado e peso */
    var tl = telhado(e);
    if (tl) R.ver("Módulos cabem na área do telhado", n, tl.capacidade, "un", { norma: "geometria", obs: tl.cols + " por fileira × " + qtos(tl.linhas, "fileira", "fileiras") + ", " + (e.posicao === "paisagem" ? "paisagem" : "retrato") + ", margem " + f2(e.margem) + " m" + (tl.alfa != null ? "; passo " + f2(tl.passo) + " m pelo sol do meio-dia no inverno (" + f1(tl.alfa) + "°)" : "") });
    else R.pendencia("Informe as dimensões do módulo e do telhado para conferir se os módulos cabem.");
    if (e.telhado === "laje" && e.beta > 0 && !(tl && tl.alfa != null)) R.pendencia("Informe a latitude para espaçar as fileiras na laje sem sombra.");
    if (tl && tl.alfa != null) R.aviso("O espaçamento entre fileiras vale para o meio-dia: de manhã e à tarde no inverno há sombra parcial.");
    var peso = null;
    if (e.mpeso > 0 && e.mcomp > 0 && e.mlarg > 0) {
      peso = e.mpeso * n;
      R.premissa("Peso dos módulos", f0(peso) + " kg; " + f1(e.mpeso / (e.mcomp * e.mlarg / 1e6)) + " kg/m² de módulo, sem a estrutura de fixação", "folha do módulo");
    }
    R.pendencia("Confirmar que a estrutura do telhado aguenta o peso dos módulos e o arrancamento pelo vento (NBR 6120 e NBR 6123).");

    /* ---- geração */
    var mensal = DIAS.map(function (d, m) { return pdc * (h12 ? h12[m] : hsp) * d * e.pr; });
    var anual = mensal.reduce(function (s, v) { return s + v; }, 0);
    if (meta > 0) R.ver("Geração média mensal ≥ energia a compensar", r2(meta), r2(anual / 12), "kWh", { norma: "Lei 14.300/2022", soAviso: true, obs: f0(e.compensar) + " % de " + f0(e.consumo) + " kWh, sem passar do consumo menos " + (DISP[e.disp] || 0) + " kWh de disponibilidade" });
    R.premissa("Geração estimada", f0(anual) + " kWh/ano (" + f0(anual / 12) + " kWh/mês); HSP " + f2(hsp) + ", PR " + f2(e.pr), "E = P · HSP · dias · PR");
    var classe = e.pac <= 75 ? "microgeração" : (e.pac <= 3000 ? "minigeração" : "acima do limite de minigeração");
    if (e.pac > 3000) R.pendencia("Acima de 3 MW de fonte não despachável: fora da geração distribuída (Lei 14.300, art. 1º).");
    R.premissa("Enquadramento", classe + " (" + f2(e.pac) + " kW em corrente alternada)", "Lei 14.300/2022, art. 1º");
    R.premissa("Conexão", "solicitar o orçamento de conexão à distribuidora; módulos e inversor com registro no Inmetro", "REN ANEEL 1.000/2021 e Portaria Inmetro 140/2022 (conferir)");
    R.premissa("Comissionamento", "ensaios e documentação antes de ligar", "ABNT NBR 16274 (conferir)");
    if (!e.confModulo) R.pendencia("Dados do módulo sem conferência: confirmar com a folha do fabricante e marcar.");
    if (!e.confInversor) R.pendencia("Dados do inversor sem conferência: confirmar com a folha do fabricante e marcar.");

    /* ---- quantitativos */
    var q = { modulos: n, inversor: 1, strings: nstr, caboCC: 2 * e.ldc * nstr, secdc: e.secdc, fusiveis: precisaFus && fus ? 2 * nstr : 0, fusivel: fus,
      dpsCC: usados * (dpsJunto ? 2 : 1), seccionadoras: 1, mppts: usados, caboCA: e.lac, cabosCA: rca.condutores, disjuntorCA: rca.In, dpsCA: 1,
      trilho: tl ? Math.ceil(n / Math.max(1, tl.cols)) * 2 * (Math.min(tl.cols, n) * (tl.mw + tl.gap)) : 0, pesoKg: peso };
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, n: n, pedido: nPed, ns: ns, nstr: nstr, np: np, nsMin: nsMin, nsMax: nsMax, pdc: pdc, pac: e.pac, fdi: fdi, meta: meta, pNec: pNec,
      vocFrio: vocFrio, vmpQuente: vmpQuente, vmpFrio: vmpFrio, vocSerie: vocS, vocSerieFrio: vocSf, fusivel: fus, precisaFusivel: precisaFus, iproj: iproj, dvdc: dvdc, uc: uc,
      iac: iac, ca: rca, mppts: usados, telhado: tl, mensal: mensal, anual: anual, hsp: hsp, classe: classe, quant: q });
  }

  var EleFv = { calcular: calcular, telhado: telhado, tensao: tensao, lista12: lista12, CABO_CC: CABO_CC, SISTEMAS_CA: SISTEMAS_CA, MESES: MESES, DIAS: DIAS, PADRAO: PADRAO };
  global.EleFv = EleFv;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFv;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
