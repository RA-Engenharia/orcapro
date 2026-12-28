/* =====================================================================
 * ventdutos.js — REDE DE DUTOS em árvore e PRESSÃO DO VENTILADOR (27/12/2026). Motor PURO (ES5, sem DOM), contrato NativCalc.
 * Dimensiona pelo método da igual perda de carga, limitado pela velocidade máxima; o atrito é o do js/climrede.js
 * (ClimRede.fisica: Colebrook e Huebscher), para o programa ter uma conta só de atrito.
 *
 *   VentDutos.calcular({ trechos: [{ nome, pai ("" = sai do ventilador), q (m³/h da boca no FIM do trecho), L (m),
 *                                    c90, c45, derivacao, k (outros), dp (Pa da grelha/difusor, do catálogo) }],
 *                        uso, R (Pa/m), material, curva, forma: "redondo"|"retangular", altura (mm, retangular),
 *                        dpEquip (Pa: filtro, serpentina...), rendimento (%), fanQ (m³/h), fanP (Pa) })
 *
 * ⚠ A pressão é a do caminho mais difícil (não a soma de todos). As outras bocas sobram pressão e precisam de registro:
 *   a sobra de cada uma vai no resultado.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("VentDados", "./ventdados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v) { return dep("VentAr", "./ventar.js").num(v); }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  function f(v, c) { return v == null || !isFinite(v) ? "—" : v.toFixed(c == null ? 1 : c).replace(".", ","); }

  /* medida comercial para cima: 100, 125, 150, depois de 50 em 50 mm */
  function comercial(mm) { if (mm <= 100) return 100; if (mm <= 125) return 125; return Math.ceil(mm / 50 - 1e-9) * 50; }

  function montar(lista) {
    var T = [], por = {}, i;
    for (i = 0; i < lista.length; i++) {
      var x = lista[i], nome = String(x.nome == null ? "" : x.nome).trim() || ("T" + (i + 1));
      if (por["$" + nome]) return { erro: "Há dois trechos com o nome \"" + nome + "\"." };
      var t = { nome: nome, pai: String(x.pai == null ? "" : x.pai).trim(), filhos: [], x: x };
      por["$" + nome] = t; T.push(t);
    }
    var raizes = [];
    for (i = 0; i < T.length; i++) {
      if (!T[i].pai) { raizes.push(T[i]); continue; }
      var p = por["$" + T[i].pai];
      if (!p) return { erro: "O trecho \"" + T[i].nome + "\" sai de \"" + T[i].pai + "\", que não está na lista." };
      T[i].p = p; p.filhos.push(T[i]);
    }
    /* ⚠ quem não se alcança a partir do ventilador está num anel (A sai de B que sai de A): sem isto a soma não termina */
    var fila = raizes.slice(), ordem = [];
    while (fila.length) { var n = fila.shift(); ordem.push(n); fila = fila.concat(n.filhos); }
    if (ordem.length !== T.length) return { erro: "Há trechos que se alimentam em círculo e não chegam ao ventilador. Confira o campo \"Sai de\"." };
    return { ordem: ordem, raizes: raizes, lista: T };
  }

  function calcular(e) {
    e = e || {};
    var Dd = D().DUTO, F = D().FONTES, CR = dep("ClimRede", "./climrede.js"), motor = "vent-dutos";
    if (!CR || !CR.fisica) return NC().invalido(motor, "O cálculo de atrito não carregou. Recarregue a página.");
    var fis = CR.fisica, lista = arr(e.trechos);
    if (!lista.length) return NC().invalido(motor, "Acrescente pelo menos um trecho à rede.");
    var uso = e.uso || "publico", vm = Dd.vmax[uso];
    if (!vm) return NC().invalido(motor, "Tipo de prédio desconhecido.");
    var R = num(e.R); if (R == null) R = Dd.perdaUnit; if (!(R > 0)) return NC().invalido(motor, "A perda por metro tem de ser maior que zero.");
    var eps = Dd.rugosidade[e.material || "galvanizado"]; if (eps == null) return NC().invalido(motor, "Material do duto desconhecido.");
    var curva = e.curva || "raio", k90 = Dd.K.curva90[curva]; if (k90 == null) return NC().invalido(motor, "Tipo de curva desconhecido.");
    var k45 = curva === "viva" ? Dd.K.curva45.viva : Dd.K.curva45.raio;
    var ret = e.forma === "retangular", H = num(e.altura);
    if (ret && !(H >= 50)) return NC().invalido(motor, "Informe a altura do duto retangular (mm).");
    var arv = montar(lista); if (arv.erro) return NC().invalido(motor, arv.erro);

    /* vazões: de trás para a frente */
    var i, t, j;
    for (i = arv.ordem.length - 1; i >= 0; i--) {
      t = arv.ordem[i];
      var q = num(t.x.q); if (q == null) q = 0;
      var L = num(t.x.L);
      if (q < 0) return NC().invalido(motor, t.nome + ": vazão negativa.");
      if (L == null || L < 0) return NC().invalido(motor, t.nome + ": informe o comprimento (m).");
      t.boca = q; t.L = L; t.Q = q; for (j = 0; j < t.filhos.length; j++) t.Q += t.filhos[j].Q;
      if (!(t.Q > 0)) return NC().invalido(motor, t.nome + ": não passa ar por este trecho. Informe a vazão da boca no fim dele, ou ligue outro trecho nele.");
    }

    var B = NC().novo(motor), rho = fis.RHO_PADRAO, saida = [], semDp = [];
    for (i = 0; i < arv.ordem.length; i++) {
      t = arv.ordem[i];
      var Qs = t.Q / 3600, ramal = !!t.p && !t.filhos.length, vmax = ramal ? vm.ramal : vm.principal;
      var Dat = fis.diametroIgualPerda(Qs, R, eps / 1000, rho), Dv = Math.sqrt(4 * Qs / (Math.PI * vmax)), Dcalc = Math.max(Dat, Dv), De, w = null, area, medida;
      if (ret) {
        var alvo = Dcalc * 1000; w = 100;
        /* a largura tem de dar o diâmetro equivalente E respeitar a velocidade na área real (o retangular tem mais área) */
        while (w < 5000 && (fis.huebscher(w, H) < alvo - 1e-6 || Qs / (w * H / 1e6) > vmax + 1e-9)) w += 50;
        De = fis.huebscher(w, H) / 1000; area = w * H / 1e6; medida = w + " × " + H;
      } else { var dmm = comercial(Dcalc * 1000); De = dmm / 1000; area = Math.PI * De * De / 4; medida = "Ø " + dmm; }
      var v = Qs / area, r = fis.perdaUnit(Qs, De, eps / 1000, rho), pd = rho * v * v / 2;
      var c90 = num(t.x.c90) || 0, c45 = num(t.x.c45) || 0, kx = num(t.x.k) || 0;
      if (c90 < 0 || c45 < 0 || kx < 0) return NC().invalido(motor, t.nome + ": curvas e coeficientes não podem ser negativos.");
      var K = c90 * k90 + c45 * k45 + kx + (t.x.derivacao ? Dd.K.derivacao : 0);
      var dp = num(t.x.dp);
      if (dp != null && dp < 0) return NC().invalido(motor, t.nome + ": perda da boca negativa.");
      if (t.boca > 0 && dp == null) semDp.push(t.nome);
      t.dp = r * t.L + K * pd + (dp || 0);
      /* ⚠ a grelha da boca só pesa para o ar que sai por ela: quem segue adiante no tronco não a atravessa */
      var dpBoca = t.boca > 0 ? dp || 0 : 0;   /* sem boca, a perda digitada é de algo no meio do duto (registro): essa segue adiante */
      t.duto = t.dp - dpBoca + (t.p ? t.p.duto : 0);
      t.acum = t.duto + dpBoca;
      if (ret && Math.max(w / H, H / w) > 4) B.aviso(t.nome + ": retangular " + medida + " tem proporção acima de 4:1; aumente a altura.");
      B.ver(t.nome + ": velocidade no duto", v, vmax, "m/s", { soAviso: true, norma: "NBR 16401-1 (via fonte secundária)", fonte: F.duto, obs: (ramal ? "ramal" : "principal") + ", " + Dd.usos[uso].toLowerCase() });
      saida.push({ nome: t.nome, pai: t.pai, Q: t.Q, boca: t.boca, L: t.L, medida: medida, De_mm: De * 1000, w: w, h: ret ? H : null, v: v, r: r, K: K, dpBoca: dp, dp: t.dp, acum: t.acum, principal: !ramal });
    }

    /* caminho crítico e sobra de cada boca */
    var critico = null;
    for (i = 0; i < arv.ordem.length; i++) { t = arv.ordem[i]; if (t.boca > 0 && (!critico || t.acum > critico.acum)) critico = t; }
    var caminho = [], n = critico; while (n) { caminho.unshift(n.nome); n = n.p; }
    var bocas = arv.ordem.filter(function (x) { return x.boca > 0; }).map(function (x) { return { nome: x.nome, q: x.boca, acum: x.acum, sobra: critico.acum - x.acum }; });
    var dpEquip = num(e.dpEquip); if (dpEquip != null && dpEquip < 0) return NC().invalido(motor, "Perda dos equipamentos negativa.");
    var dpRede = critico.acum, dpTotal = dpRede + (dpEquip || 0), Qtot = 0;
    for (i = 0; i < arv.raizes.length; i++) Qtot += arv.raizes[i].Q;
    if (arv.raizes.length > 1) B.aviso("Há " + arv.raizes.length + " trechos saindo direto do ventilador: a ligação entre eles (caixa plenum) não está na conta.");
    if (semDp.length) B.pendencia("perda das grelhas ou difusores do catálogo (" + semDp.join(", ") + "): a pressão está sem elas");
    if (dpEquip == null) B.pendencia("perda de filtro, serpentina e acessórios no ventilador (informe 0 se não houver)");

    /* potência */
    var eta = num(e.rendimento), pAr = Qtot / 3600 * dpTotal, pEixo = null, motorCv = null;
    if (eta != null) {
      if (!(eta > 0 && eta <= 100)) return NC().invalido(motor, "O rendimento do ventilador vai de 1 a 100 %.");
      pEixo = pAr / (eta / 100);
      var precisa = pEixo * Dd.margemMotor / 735.5;
      for (i = 0; i < Dd.motoresCv.length; i++) if (Dd.motoresCv[i] >= precisa - 1e-9) { motorCv = Dd.motoresCv[i]; break; }
      if (motorCv == null) B.aviso("A potência passa da maior da série (30 cv): divida a rede ou confira os dados.");
      B.premissa("Motor", "potência no eixo × " + f(Dd.margemMotor, 1) + " de margem, arredondada para a série em cv", "");
    } else B.pendencia("rendimento do ventilador (do catálogo), para a potência do motor");

    var fanQ = num(e.fanQ), fanP = num(e.fanP);
    if (fanQ != null) B.ver("Vazão do ventilador escolhido", Qtot, fanQ, "m³/h", { fonte: "catálogo informado pelo usuário" });
    if (fanP != null) B.ver("Pressão do ventilador nessa vazão", dpTotal, fanP, "Pa", { fonte: "catálogo informado pelo usuário" });
    if (fanQ == null || fanP == null) B.pendencia("vazão e pressão do ventilador escolhido (para conferir o atendimento)");

    B.premissa("Dimensionamento", "igual perda de " + f(R, 2) + " Pa/m, limitada pela velocidade máxima; rugosidade " + f(eps, 2) + " mm", F.duto);
    B.premissa("Perdas localizadas", "curva 90° K = " + f(k90, 2) + ", 45° K = " + f(k45, 2) + ", derivação K = " + f(Dd.K.derivacao, 2) + "; reduções e transições entram em \"outros K\"", F.dutoK);
    B.premissa("Ar", "padrão: 1,204 kg/m³ (20 °C, nível do mar)", F.atrito);
    B.norma("ASHRAE Fundamentals, cap. 21");
    if (bocas.some(function (x) { return x.sobra > 0.5; })) B.aviso("As bocas fora do caminho mais difícil sobram pressão: preveja registro de regulagem (veja a sobra de cada uma).");

    return B.fechar({ modo: "dutos", forma: ret ? "retangular" : "redondo", trechos: saida, bocas: bocas, caminho: caminho, dpRede: dpRede, dpTotal: dpTotal, dpEquip: dpEquip,
      total_m3h: Qtot, potAr_W: pAr, potEixo_W: pEixo, motorCv: motorCv });
  }

  var VentDutos = { calcular: calcular, comercial: comercial };
  global.VentDutos = VentDutos;
  if (typeof module !== "undefined" && module.exports) module.exports = VentDutos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
