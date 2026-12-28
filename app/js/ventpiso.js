/* =====================================================================
 * ventpiso.js — PISO RADIANTE com água (27/12/2026). Motor PURO (ES5, sem DOM), contrato NativCalc.
 *
 *   VentPiso.calcular({ ambientes: [{ nome, area (m²), carga (W), zona: "ocupada"|"periferica"|"banheiro", dist (m) }],
 *                       passo (cm), sigma (K), dint (mm), perdas (% para baixo), compMax (m, do fabricante do tubo) })
 *
 * ⚠ A TEMPERATURA DE IDA da água NÃO sai daqui: depende do contrapiso, do revestimento e do tubo, pela tabela do sistema
 *   (ou pelos coeficientes da EN 1264-2, que este motor não tem). O motor diz isso no resultado.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("VentDados", "./ventdados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v) { return dep("VentAr", "./ventar.js").num(v); }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  function f(v, c) { return v == null || !isFinite(v) ? "—" : v.toFixed(c == null ? 1 : c).replace(".", ","); }

  function calcular(e) {
    e = e || {};
    var P = D().PISO, F = D().FONTES, CR = dep("ClimRede", "./climrede.js"), motor = "vent-piso", lista = arr(e.ambientes);
    if (!CR || !CR.fisica) return NC().invalido(motor, "O cálculo de atrito não carregou. Recarregue a página.");
    if (!lista.length) return NC().invalido(motor, "Acrescente pelo menos um ambiente à lista.");
    var passo = num(e.passo); if (passo == null) passo = 20; if (!(passo >= 5 && passo <= 45)) return NC().invalido(motor, "O passo entre tubos vai de 5 a 45 cm.");
    var sigma = num(e.sigma); if (sigma == null) sigma = P.sigmaMax; if (!(sigma > 0 && sigma <= P.sigmaMax)) return NC().invalido(motor, "A queda de temperatura da água vai até " + P.sigmaMax + " K.");
    var dint = num(e.dint); if (dint == null) dint = 12; if (!(dint >= 6 && dint <= 30)) return NC().invalido(motor, "Informe o diâmetro interno do tubo (6 a 30 mm).");
    var perdas = num(e.perdas); if (perdas != null && !(perdas >= 0 && perdas <= 100)) return NC().invalido(motor, "As perdas para baixo vão de 0 a 100 %.");
    var compMax = num(e.compMax); if (compMax != null && !(compMax > 0)) return NC().invalido(motor, "Comprimento máximo do circuito inválido.");

    var B = NC().novo(motor), ambientes = [], totalW = 0, totalL = 0, totalM = 0, pior = 0, nCirc = 0, i;
    var d = dint / 1000, A = Math.PI * d * d / 4;
    for (i = 0; i < lista.length; i++) {
      var x = lista[i], nome = x.nome || ("Ambiente " + (i + 1)), z = P.zonas[x.zona || "ocupada"], area = num(x.area), carga = num(x.carga), dist = num(x.dist);
      if (!z) return NC().invalido(motor, nome + ": tipo de área desconhecido.");
      if (!(area > 0)) return NC().invalido(motor, nome + ": informe a área aquecida (m²).");
      if (!(carga > 0)) return NC().invalido(motor, nome + ": informe a carga térmica de aquecimento (W).");
      if (dist == null) dist = 0; if (dist < 0) return NC().invalido(motor, nome + ": distância ao coletor negativa.");
      var q = carga / area, qLim = P.curvaC * Math.pow(z.dT, P.curvaN), tPiso = z.ti + Math.pow(q / P.curvaC, 1 / P.curvaN);
      var serp = area / (passo / 100), n = 1;
      if (compMax != null) {
        if (!(compMax > 2 * dist)) return NC().invalido(motor, nome + ": o coletor está longe demais para o comprimento máximo do circuito.");
        n = Math.max(1, Math.ceil(serp / (compMax - 2 * dist) - 1e-9));
      }
      var L = serp / n + 2 * dist, qw = carga * (1 + (perdas || 0) / 100) / n, m = qw / (P.agua.cp * sigma), v = m / P.agua.rho / A, Re = P.agua.rho * v * d / P.agua.mu;
      var dp = CR.fisica.colebrook(Re, P.eps / dint) * L / d * P.agua.rho * v * v / 2;
      B.ver(nome + ": calor por m² de piso", q, qLim, "W/m²", { norma: "EN 1264", fonte: F.en1264, obs: "piso a " + f(tPiso, 1) + " °C com o ambiente a " + z.ti + " °C; o que passar precisa de outro aquecimento" });
      ambientes.push({ nome: nome, zona: x.zona || "ocupada", zonaNome: z.nome, area: area, carga: carga, ti: z.ti, q: q, qLim: qLim, tPiso: tPiso, circuitos: n, comprimento: L, vazao_lh: m / P.agua.rho * 3600000, v: v, dp_kPa: dp / 1000, dist: dist });
      totalW += carga * (1 + (perdas || 0) / 100); totalL += L * n; totalM += m * n; nCirc += n; pior = Math.max(pior, dp / 1000);
    }
    if (perdas == null) B.pendencia("perdas de calor para baixo da laje (dependem do isolamento): a vazão está sem elas");
    if (compMax == null) B.pendencia("comprimento máximo do circuito, do fabricante do tubo (para dividir os circuitos)");
    B.premissa("Calor no piso", "q = carga ÷ área; temperatura do piso = ambiente + (q ÷ 8,92)^(1/1,1)", F.en1264);
    B.premissa("Limite", "conferido na temperatura MÉDIA do piso; entre tubos afastados há pontos mais quentes, e o limite do sistema (tabela do fabricante) pode ser menor", F.en1264);
    B.premissa("Água", "queda de " + f(sigma, 1) + " K entre ida e volta; passo de " + f(passo, 0) + " cm; tubo de " + f(dint, 1) + " mm por dentro", F.agua);
    B.premissa("Comprimento", "área ÷ passo, mais ida e volta até o coletor; as curvas e o coletor não entram na perda", "");
    B.norma("EN 1264");
    B.aviso("Temperatura de ida da água: tire da tabela do fabricante do sistema, pelo contrapiso e revestimento. Este cálculo não a determina.");
    B.aviso("A bomba precisa vencer a perda do circuito mais difícil (" + f(pior, 1) + " kPa) mais o coletor, as válvulas e o aquecedor.");

    return B.fechar({ modo: "piso", ambientes: ambientes, passo: passo, sigma: sigma, total_W: totalW, total_m: totalL, total_lh: totalM / P.agua.rho * 3600000, circuitos: nCirc, dp_kPa: pior });
  }

  var VentPiso = { calcular: calcular };
  global.VentPiso = VentPiso;
  if (typeof module !== "undefined" && module.exports) module.exports = VentPiso;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
