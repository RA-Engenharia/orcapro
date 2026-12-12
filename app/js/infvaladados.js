/* =====================================================================
 * infvaladados.js — DADOS DE VALA DA NBR 17015:2023 (NativBIM Infra). Dados puros, ES5, sem DOM, Node-testavel.
 * FONTE: NBR 17015:2023 (obras lineares com tubos; exemplar com a Emenda 1), copia de CONSULTA, NAO licenciada a RA, na biblioteca de normas; so numero e citacao, o texto da norma NAO entra no programa.
 *   - 4.2.6.1: escavacao com mais de 1,25 m de profundidade deve ser escorada (a mesma regra aparece no item de escoramento, "obrigatorio o escoramento das valas com profundidades superiores a 1,25 m").
 *   - Anexo B (normativo), Tabela B.1 (obra de ESGOTO: largura da vala por DN, cota de corte h em faixas de 2 m ate 8 m e tipo de escoramento) e Tabela B.2 (obra de AGUA: por DN, h 0 a 2 m ou > 2 m).
 *   - 4.2.10.3 (reaterro final: camadas de no maximo 0,20 m; solo da vala com grau de compactacao >= 95 % do proctor normal, NBR 7182) e 5.6.1 (ligacao predial: reaterro em camadas de no maximo 0,20 m, GC >= 95 %).
 * TIPOS de escoramento (colunas das tabelas): pontaletes | continuo (continuo e descontinuo) | especial | metalico (metalico-madeira).
 * CELULAS SEM VALOR NO TEXTO: "-" (metalico-madeira com h < 2 m na B.1; DN 1200 ou mais na B.2 so tem metalico-madeira) = null: o calculo cai em DN + folga COM AVISO.
 * CELULA DUVIDOSA (transcrita como esta impressa, com marca): B.1, DN 1000, 2 <= h < 4, escoramento ESPECIAL: o exemplar traz "2,0" (as vizinhas seguem 2,10 / 2,20 / 2,50): fica null com aviso, nao se inventa.
 * LEITURA DA B.2 (conferir no exemplar antes de assinar): a tabela imprime o DN em celulas separadas (50 a 75 / 100 a 150, 300 / 350, 400 / 450) com a coluna metalico-madeira mesclada pelas duas linhas; aqui os pares sao lidos como UM GRUPO
 *   de DN com as duas faixas de h (0 a 2 e > 2), o unico arranjo em que os valores crescem de forma monotona com o DN e com h.
 * ===================================================================== */
(function (global) {
  "use strict";
  var ESCORAR_A_PARTIR = 1.25;
  var TIPOS = [{ id: "pontaletes", rotulo: "Pontaletes" }, { id: "continuo", rotulo: "Contínuo e descontínuo" }, { id: "especial", rotulo: "Especial" }, { id: "metalico", rotulo: "Metálico-madeira" }];
  var COL = { pontaletes: 0, continuo: 1, especial: 2, metalico: 3 };
  var FONTE = "NBR 17015:2023, Anexo B, ";
  var RESSALVA = "valor conferido no texto da NBR 17015:2023 (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar)";
  var REATERRO = { camadaMaxM: 0.20, grauMinPct: 95, item: "4.2.10.3 e 5.6.1", texto: "reaterro em camadas de no máximo 0,20 m, com grau de compactação ≥ 95 % do proctor normal (NBR 7182; a cópia de consulta é de 2016, a edição vigente é a de 02/2025) — NBR 17015:2023 itens 4.2.10.3 e 5.6.1" };

  /* B.1: [DNs do grupo, [[h0, h1, [pont, cont, esp, met]], ...]] ; null = "-" */
  var B1 = [
    { dn: [100, 150], f: [[0, 2, [0.65, 0.65, 0.75, null]], [2, 4, [0.75, 0.85, 1.05, null]], [4, 6, [0.85, 1.05, 1.35, null]], [6, 8, [0.95, 1.25, 1.65, null]]] },
    { dn: [200], f: [[0, 2, [0.70, 0.70, 0.80, null]], [2, 4, [0.80, 0.90, 1.10, 1.75]], [4, 6, [0.90, 1.10, 1.40, 1.90]], [6, 8, [1.00, 1.30, 1.70, 2.05]]] },
    { dn: [250, 300], f: [[0, 2, [0.80, 0.80, 0.90, null]], [2, 4, [0.90, 1.00, 1.20, 1.85]], [4, 6, [1.00, 1.20, 1.50, 2.00]], [6, 8, [1.10, 1.40, 1.80, 2.15]]] },
    { dn: [350, 400], f: [[0, 2, [0.90, 1.10, 1.20, null]], [2, 4, [1.00, 1.30, 1.50, 2.15]], [4, 6, [1.10, 1.50, 1.80, 2.30]], [6, 8, [1.20, 1.70, 2.10, 2.45]]] },
    { dn: [450], f: [[0, 2, [1.00, 1.15, 1.25, null]], [2, 4, [1.10, 1.35, 1.55, 2.25]], [4, 6, [1.20, 1.55, 1.85, 2.40]], [6, 8, [1.30, 1.75, 2.15, 2.55]]] },
    { dn: [500], f: [[0, 2, [1.10, 1.30, 1.40, null]], [2, 4, [1.20, 1.50, 1.70, 2.35]], [4, 6, [1.30, 1.70, 2.00, 2.50]], [6, 8, [1.40, 1.90, 2.30, 2.65]]] },
    { dn: [600], f: [[0, 2, [1.20, 1.40, 1.50, null]], [2, 4, [1.30, 1.60, 1.80, 2.45]], [4, 6, [1.40, 1.80, 2.10, 2.60]], [6, 8, [1.50, 2.00, 2.40, 2.75]]] },
    { dn: [700], f: [[0, 2, [1.30, 1.50, 1.60, null]], [2, 4, [1.40, 1.70, 1.90, 2.55]], [4, 6, [1.50, 1.90, 2.20, 2.70]], [6, 8, [1.60, 2.10, 2.50, 2.85]]] },
    { dn: [800], f: [[0, 2, [1.40, 1.60, 1.70, null]], [2, 4, [1.50, 1.80, 2.00, 2.65]], [4, 6, [1.60, 2.00, 2.30, 2.80]], [6, 8, [1.70, 2.20, 2.60, 2.90]]] },
    { dn: [900], f: [[0, 2, [1.50, 1.70, 1.80, null]], [2, 4, [1.60, 1.90, 2.10, 2.75]], [4, 6, [1.70, 2.10, 2.40, 2.90]], [6, 8, [1.80, 2.30, 2.70, 3.05]]] },
    { dn: [1000], f: [[0, 2, [1.60, 1.80, 1.90, null]], [2, 4, [1.70, 2.00, null, 2.85]], [4, 6, [1.80, 2.20, 2.50, 3.00]], [6, 8, [1.90, 2.40, 2.80, 3.15]]] }
  ];
  /* B.2: faixas h "0 a 2" e "> 2"; a coluna metalico-madeira vale para as duas (celula mesclada) */
  function b2(dn, a, b, m) { return { dn: dn, f: [[0, 2, [a[0], a[1], a[2], m]], [2, Infinity, [b[0], b[1], b[2], m]]] }; }
  var B2 = [
    b2([50, 75, 100, 150], [0.65, 0.70, 0.80], [0.75, 0.85, 0.95], 1.30), b2([200], [0.70, 0.75, 0.85], [0.80, 0.90, 1.00], 1.35), b2([250], [0.75, 0.80, 0.90], [0.85, 0.95, 1.15], 1.40),
    b2([300, 350], [0.80, 0.85, 0.95], [0.90, 1.10, 1.20], 1.45), b2([400, 450], [0.90, 1.00, 1.10], [1.00, 1.20, 1.30], 1.60), b2([500], [1.00, 1.15, 1.25], [1.20, 1.30, 1.45], 1.75),
    b2([600], [1.15, 1.25, 1.35], [1.30, 1.45, 1.65], 1.85), b2([700], [1.30, 1.50, 1.60], [1.40, 1.70, 1.90], 2.05), b2([800], [1.40, 1.60, 1.70], [1.50, 1.80, 2.00], 2.15),
    { dn: [900], f: [[2, Infinity, [1.60, 1.90, 2.05, 2.25]]] }
  ];

  /* largura(sistema "esgoto"|"agua", DN (mm), profundidade (m), tipo) -> { ok, largura, fonte } | { ok:false, motivo } ; o chamador cai em DN + folga e acrescenta o AVISO do motivo */
  function largura(sistema, dn, h, tipo) {
    var tb = sistema === "agua" ? B2 : B1, nome = sistema === "agua" ? "B.2 (obra de agua)" : "B.1 (obra de esgoto)", c = COL[tipo], dnr = Math.round(Number(dn));
    if (c == null) return { ok: false, motivo: "tipo de escoramento nao informado" };
    if (!(Number(h) >= 0)) return { ok: false, motivo: "profundidade invalida" };
    var g = null, i, j;
    for (i = 0; i < tb.length && !g; i++) if (tb[i].dn.indexOf(dnr) >= 0) g = tb[i];
    if (!g) return { ok: false, motivo: "DN " + dnr + " fora da tabela " + nome + " da NBR 17015:2023" };
    for (j = 0; j < g.f.length; j++) {
      var f = g.f[j];
      if (h >= f[0] && h < f[1]) {
        var v = f[2][c];
        if (v == null) return { ok: false, motivo: "a tabela " + nome + " da NBR 17015:2023 nao traz valor para DN " + dnr + ", h " + f[0] + " a " + (f[1] === Infinity ? "mais de 2" : f[1]) + " m e escoramento " + tipo + " (celula '-' ou duvidosa no exemplar)" };
        return { ok: true, largura: v, fonte: FONTE + "Tabela " + nome.split(" ")[0] + ", DN " + dnr + ", h " + f[0] + (f[1] === Infinity ? " (> 2 m)" : " a " + f[1] + " m") + ", " + tipo };
      }
    }
    return { ok: false, motivo: "profundidade " + (Math.round(h * 100) / 100) + " m fora das faixas da tabela " + nome + " da NBR 17015:2023 (ate 8 m na B.1; sem valor para h < 2 m do DN " + dnr + " na B.2)" };
  }
  var D = { VERSAO: 1, ESCORAR_A_PARTIR: ESCORAR_A_PARTIR, FONTE_ESCORAMENTO: "NBR 17015:2023 item 4.2.6.1 (escavacao com mais de 1,25 m escorada); " + RESSALVA, TIPOS: TIPOS, B1: B1, B2: B2, REATERRO: REATERRO, RESSALVA: RESSALVA, largura: largura };
  global.InfValaDados = D;
  if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
