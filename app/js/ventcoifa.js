/* =====================================================================
 * ventcoifa.js — COIFA DE COZINHA PROFISSIONAL (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável), contrato NativCalc.
 * Tabelas e fórmulas em js/ventdados.js, com a fonte de cada uma.
 *
 *   VentCoifa.calcular({ metodo: "I"|"II", coifa (método I), tipo + severidade (método II), L, b, h (m), bocas,
 *                        La, ba (bloco de equipamentos, m, opcional), duto: "redondo"|"retangular", d, dl, da (mm),
 *                        equipamento (m³/h) })
 *
 * ⚠ As duas formas de calcular dão números diferentes para a mesma coifa (uma é pela geometria, outra pela severidade).
 *   O motor NÃO escolhe a menor: usa a que o usuário pediu e, quando dá para calcular as duas, mostra a outra.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("VentDados", "./ventdados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v) { return dep("VentAr", "./ventar.js").num(v); }
  function f(v, c) { return v == null || !isFinite(v) ? "—" : v.toFixed(c == null ? 1 : c).replace(".", ","); }

  /* a coifa da lista do método I que corresponde a um tipo do método II (e o contrário), só onde é a mesma peça */
  var PAR = { parede: "parede", ilha: "ilha", forno: "forno", prateleira: "prateleira" };
  function usa(c, k) { return !c.usa ? (k === "L" || k === "b" || k === "h") : !!c.usa[k]; }

  function vazao2(T, tipo, sev, L) { var t = T.COIFA2[tipo]; return t && t[sev] != null ? t[sev] * (t.lados || 1) * L : null; }

  function calcular(e) {
    e = e || {};
    var T = D(), K = T.COZINHA, motor = "vent-coifa", metodo = e.metodo === "II" ? "II" : "I";
    var L = num(e.L), b = num(e.b), h = num(e.h), bocas = num(e.bocas), q, chave, nomeCoifa, passos, c1 = null, t2 = null;
    if (!(L > 0)) return NC().invalido(motor, "Informe o comprimento da coifa (m).");
    if (bocas == null) bocas = 1;
    if (metodo === "I") {
      chave = e.coifa || "parede"; c1 = T.COIFA1[chave];
      if (!c1) return NC().invalido(motor, "Tipo de coifa desconhecido.");
      if (usa(c1, "b") && !(b > 0)) return NC().invalido(motor, "Informe a largura da coifa (m).");
      if (usa(c1, "h") && !(h > 0)) return NC().invalido(motor, chave === "lavaloucas" ? "Informe a altura da boca da lava-louça (m)." : "Informe a altura da borda da coifa até a superfície de cocção (m).");
      if (c1.usa && c1.usa.bocas && !(bocas > 0 && bocas === Math.floor(bocas))) return NC().invalido(motor, "A quantidade de bocas tem de ser um número inteiro maior que zero.");
      q = c1.q(L, b, h, bocas) * 3600; nomeCoifa = c1.nome;
      passos = c1.txt + " = " + f(q / 3600, 3) + " m³/s";
    } else {
      chave = e.tipo || "parede"; t2 = T.COIFA2[chave];
      if (!t2) return NC().invalido(motor, "Tipo de coifa desconhecido.");
      var sev = e.severidade || "moderado";
      if (!T.SEVERIDADE[sev]) return NC().invalido(motor, "Severidade da cocção desconhecida.");
      if (t2[sev] == null) return NC().invalido(motor, "A tabela não admite coifa \"" + t2.nome.toLowerCase() + "\" para cocção " + (sev === "solido" ? "com combustível sólido" : "severa") + ". Escolha outro tipo de coifa.");
      q = vazao2(T, chave, sev, L); nomeCoifa = t2.nome;
      passos = t2[sev] + " m³/h por metro" + (t2.lados ? " de cada lado × " + t2.lados + " lados" : "") + " × " + f(L, 2) + " m";
    }
    var B = NC().novo(motor), norma = metodo === "I" ? "ABNT NBR 14518:2000" : "Projeto NBR 14518 (2019)", fonte = metodo === "I" ? T.FONTES.nbr14518 : T.FONTES.nbr14518p;
    B.norma(norma);
    B.premissa("Vazão de exaustão", passos, fonte);

    /* a outra conta, quando a mesma coifa existe nas duas (só informação: não decide nada) */
    var outra = null;
    if (metodo === "I" && PAR[chave] && e.severidade) { var q2 = vazao2(T, chave, e.severidade, L); if (q2 != null) outra = { metodo: "II", m3h: q2 }; }
    if (metodo === "II" && PAR[chave] && b > 0 && (h > 0 || !usa(T.COIFA1[chave], "h"))) outra = { metodo: "I", m3h: T.COIFA1[chave].q(L, b, h, 1) * 3600 };
    if (outra) B.premissa("Para comparar, pelo método " + outra.metodo, f(outra.m3h, 0) + " m³/h (não usado)", outra.metodo === "I" ? T.FONTES.nbr14518 : T.FONTES.nbr14518p);

    /* altura e beirais */
    var fechada = chave === "lavaloucas" || chave === "prateleira";
    /* ⚠ tipo que não usa a altura (forno e grelha no método I) não mostra o campo, mas a tela manda o valor padrão (1 m) escondido:
       conferir ou imprimir esse 1 m seria inventar medida. Forno tem regra própria: coifa a no máximo 15 cm e 30 cm de borda na frente, onde a porta solta o calor (nas laterais valem os 15 cm gerais) */
    var forno = chave === "forno", hLim = forno ? K.fornoHMax : K.hMax, bMin = forno ? K.fornoBeiral : K.beiralMin, fBeiral = forno ? T.FONTES.nbr14518f : T.FONTES.nbr14518;
    if (metodo === "I" && !usa(c1, "h")) h = null;
    if (h > 0 && !fechada) B.ver("Altura da coifa até " + (forno ? "o forno" : "a superfície de cocção"), h, hLim, "m", { soAviso: true, norma: forno ? "ABNT NBR 14518:2000" : "Projeto NBR 14518 (2019)", fonte: forno ? fBeiral : T.FONTES.nbr14518p });
    if (forno && metodo === "I") B.aviso("Coifa de forno: a borda fica a no máximo 15 cm acima do forno (NBR 14518:2000).");
    var La = num(e.La), ba = num(e.ba), beiral = null;
    if (!fechada && La > 0 && L > 0) {
      var ilha = chave === "ilha" || chave === "ilha_dupla";
      /* três lados fechados: não há lateral aberta para sobrar beiral; de canto sobra de um lado só */
      beiral = {};
      if (chave !== "tres") {
        beiral.lado = chave === "canto" ? L - La : (L - La) / 2;
        B.ver("Beiral nas laterais (mínimo)", K.beiralMin, Math.max(0, beiral.lado), "m", { norma: "ABNT NBR 14518", fonte: T.FONTES.nbr14518 });
      }
      if (ba > 0 && b > 0) {
        var frente = ilha ? (b - ba) / 2 : b - ba;
        B.ver("Beiral na frente (mínimo)", bMin, Math.max(0, frente), "m", { norma: "ABNT NBR 14518", fonte: fBeiral });
        beiral.frente = frente;
      }
    } else if (!fechada) B.pendencia("medidas do bloco de equipamentos (para conferir o beiral da coifa)");

    /* duto de exaustão */
    var qs = q / 3600, forma = e.duto === "retangular" ? "retangular" : "redondo", d = num(e.d), dl = num(e.dl), da = num(e.da), area = null, v = null;
    var dSug = Math.ceil(Math.sqrt(4 * qs / (Math.PI * K.vSugerida)) * 1000 / 50) * 50;
    if (forma === "redondo" && d > 0) area = Math.PI * d * d / 4e6;
    if (forma === "retangular" && dl > 0 && da > 0) area = dl * da / 1e6;
    if (area) {
      v = qs / area;
      B.ver("Velocidade no duto (máxima)", v, K.vMax, "m/s", { soAviso: true, norma: "Projeto NBR 14518 (2019)", fonte: T.FONTES.nbr14518p, obs: "a edição de 2000 pedia pelo menos 7,5 m/s" });
      B.ver("Velocidade no duto (mínima)", K.vMin, v, "m/s", { soAviso: true, norma: "Projeto NBR 14518 (2019)", fonte: T.FONTES.nbr14518p });
    } else B.pendencia("medida do duto (sugestão: redondo de " + dSug + " mm, a " + f(qs / (Math.PI * dSug * dSug / 4e6), 1) + " m/s)");

    var cap = num(e.equipamento);
    if (cap != null) B.ver("Capacidade do exaustor", q, cap, "m³/h", { fonte: "vazão informada pelo usuário" });
    else B.pendencia("vazão do exaustor escolhido, na pressão do sistema (para conferir o atendimento)");

    if (t2 && t2.lados) B.premissa("Ilha dupla", "a vazão da tabela é por lado: conta os dois", T.FONTES.imc507);
    B.aviso("Some todas as coifas: a NBR 14518:2000 pede pelo menos 60 renovações por hora do volume da área de cocção.");
    B.premissa("Ar de reposição", "de " + f(q * K.repMin, 0) + " a " + f(q * K.repMax, 0) + " m³/h (80 a 90 % do exaurido), com a cozinha em depressão de pelo menos " + K.depressaoPa + " Pa", T.FONTES.nbr14518p);
    B.premissa("Duto", "aço carbono de 1,37 mm ou mais, ou inox de 1,09 mm ou mais, estanque e com portas de inspeção", T.FONTES.nbr14518p);
    B.aviso("Cozinha profissional tem exigências próprias de filtro de gordura, extinção de incêndio, descarga e tratamento do ar: confira a NBR 14518 em vigor, o Corpo de Bombeiros e a prefeitura.");
    if (chave === "carvao" || e.severidade === "solido" && metodo === "II") B.aviso("Combustível sólido pede duto e exaustor separados das demais coifas.");

    return B.fechar({ modo: "coifa", metodo: metodo, coifa: chave, nomeCoifa: nomeCoifa, severidade: metodo === "II" ? (e.severidade || "moderado") : null,
      L: L, b: b > 0 ? b : null, h: h > 0 ? h : null, La: La > 0 ? La : null, ba: ba > 0 ? ba : null, bocas: bocas, total_m3h: q, m3s: qs, reposicao: [q * K.repMin, q * K.repMax],
      duto: { forma: forma, d: forma === "redondo" && d > 0 ? d : null, dl: forma === "retangular" && area ? dl : null, da: forma === "retangular" && area ? da : null, v: v, dSugerido: dSug }, outra: outra, beiral: beiral, passos: passos });
  }

  var VentCoifa = { calcular: calcular };
  global.VentCoifa = VentCoifa;
  if (typeof module !== "undefined" && module.exports) module.exports = VentCoifa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
