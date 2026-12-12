/* =====================================================================
 * infviaorc.js — ORÇAMENTO DA VIA (INF-4/INF-R, NativBIM Infra). Motor PURO (ES5, Node-testável).
 * Do resultado do corredor (InfViaCorredor.calcular) e das famílias tira as MEDIDAS com CHAVE ESTÁVEL — a mesma ideia do transporte da terraplenagem
 * (js/orcmodelo.js, linhasTerraExtra): cada linha sai PENDENTE com a quantidade; os candidatos vêm da base SINAPI carregada pelo MESMO caminho do
 * MOV_TERRA (regex por medida, só filtra). NUNCA se escolhe código sozinho, nem quando há um só candidato: quem escolhe é o orçamentista.
 *   chaves: pav_camada {material} m³ · revestimento {tipo} m² · meio_fio m · sarjeta m · calcada m² · piso_tatil m² · boca_lobo {profundidade_m} un ·
 *           pv {altura_m} un · terraplenagem do corredor: corte m³ / aterro m³ / areaTalude m² · (INF-9) pav_cbuq_t {tipo} t = volume da camada "rev" × densidade INFORMADA
 *           (extras.densidadeCBUQ; sem densidade a linha sai com quantidade 0 e a pendência — nunca uma densidade "de cabeça"), e área por camada em `atributos.areaM2` das linhas pav_camada.
 * Teste: node tools/test-infviaorc.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function slug(t) { return String(t == null ? "" : t).toLowerCase().normalize ? String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") : String(t); }
  /* regras de candidatos (SÓ filtram a base carregada; descrições do SINAPI em maiúsculas, sem garantia de existir na base da UF/competência) */
  var REGRAS = {
    pav_camada: { rotulo: "Camada de pavimento", unidade: "M3", re: /^(EXECU[ÇC][ÃA]O DE (SUB-?BASE|BASE)|BASE|SUB-?BASE|SUBLEITO)\b/ },
    revestimento: { rotulo: "Revestimento da pista", unidade: "M2", re: /^(REVESTIMENTO|PAVIMENTA[ÇC][ÃA]O|CONCRETO BETUMINOSO|CONCRETO ASF[ÁA]LTICO|PISO INTERTRAVADO|PAVIMENTO)/ },
    meio_fio: { rotulo: "Meio-fio (guia)", unidade: "M", re: /^(MEIO[- ]FIO|GUIA)/ },
    sarjeta: { rotulo: "Sarjeta", unidade: "M", re: /^SARJETA/ },
    calcada: { rotulo: "Calçada (passeio)", unidade: "M2", re: /^(PASSEIO|CAL[ÇC]ADA|EXECU[ÇC][ÃA]O DE PASSEIO)/ },
    piso_tatil: { rotulo: "Piso tátil", unidade: "M2", re: /^PISO T[ÁA]TIL/ },
    boca_lobo: { rotulo: "Boca de lobo", unidade: "UN", re: /^BOCA DE LOBO/ },
    pv: { rotulo: "Poço de visita", unidade: "UN", re: /^(PO[ÇC]O DE VISITA|POCO DE VISITA)/ },
    corte: { rotulo: "Corte do corredor", unidade: "M3", re: /^ESCAVA[ÇC][ÃA]O\b/ },
    aterro: { rotulo: "Aterro do corredor", unidade: "M3", re: /^(ATERRO|REATERRO)/ },
    pav_cbuq: { rotulo: "CBUQ em toneladas", unidade: "T", re: /^(CONCRETO BETUMINOSO|CONCRETO ASF[ÁA]LTICO|CBUQ|USINAGEM DE CONCRETO)/ },
    areaTalude: { rotulo: "Proteção do talude do corredor", unidade: "M2", re: /^(PLANTIO DE GRAMA [^.]*EM PLACAS|REVESTIMENTO VEGETAL)/ }
  };
  /* linhas(res, extras) → [{ chave, medida, descricao, unidade, quantidade, atributos, avisos, status: "pendente" }]
     res: resultado de InfViaCorredor.calcular; extras: { bocasLobo: [{ profundidade_m, quantidade? }], pvs: [{ altura_m }], pisoTatilM2 } */
  /* B2: um só critério de "revestimento betuminoso" (o mesmo do quadro de camadas, js/infpavaplic.js): CBUQ, betuminoso, concreto asfáltico, pré-misturado, penetração */
  var BETUMINOSO = /CBUQ|BETUMIN|CONCRETO ASF|PR[ÉE]-?MISTURADO|PENETRA[ÇC][ÃA]O/i;
  function linhas(res, extras) {
    extras = extras || {}; var out = [], t = (res && res.totais) || {};
    var esc = "escolha a composição entre os candidatos da base SINAPI carregada — sem composição, pendente";
    function add(medida, chave, atr, desc, un, q, av) { if (!(q > 1e-9)) return; out.push({ codigo: "", medida: medida, chave: chave, atributos: atr || {}, descricao: desc, unidade: "", unidadeQto: un, quantidade: r4(q), avisos: (av || []).concat([esc]), status: "pendente", servico: medida }); }
    var porMat = {}, porArea = {}, idsMat = {};
    Object.keys(t.camadas || {}).forEach(function (id) { var c = t.camadas[id]; if (id === "rev") return; var m = c.material || id; (idsMat[m] = idsMat[m] || {})[id.split("~")[0]] = 1; porMat[m] = (porMat[m] || 0) + c.volume; if (num(c.espessura, 0) > 1e-9) porArea[m] = (porArea[m] || 0) + c.volume / c.espessura; });
    Object.keys(t.camadasCalcada || {}).forEach(function (id) { var c = t.camadasCalcada[id]; var m = (c.material || id) + " (calçada)"; porMat[m] = (porMat[m] || 0) + c.volume; if (num(c.espessura, 0) > 1e-9) porArea[m] = (porArea[m] || 0) + c.volume / c.espessura; });
    var sp = arr(extras.sobrelarguraPendente).map(String);
    Object.keys(porMat).sort().forEach(function (m) {
      var semSobre = Object.keys(idsMat[m] || {}).filter(function (i) { return sp.indexOf(i) >= 0; }).length > 0;
      add("pav_camada", "pav_camada:" + slug(m), porArea[m] > 0 ? { material: m, areaM2: r4(porArea[m]) } : { material: m }, "Via: camada de pavimento — " + m + " (volume)", "m3", porMat[m], semSobre ? ["SOBRELARGURA da camada NÃO informada no pavimento: a quantidade usa 0 de sobrelargura e pode estar SUBESTIMADA (informe a sobrelargura por lado)"] : []);
    });
    var rev = (t.camadas && t.camadas.rev) || null, tipoRev = rev ? rev.material : (extras.tipoRevestimento || "revestimento");
    var cb = extras.cbuq, avRev = [];
    if (rev && BETUMINOSO.test(String(rev.material))) {
      if (cb) { if (cb.volSemDens > 1e-9) avRev = ["quantidade em toneladas PENDENTE: " + fmt(cb.volSemDens, 2) + " m³ de revestimento sem densidade informada (a densidade é do pavimento aplicado à via)"]; }
      else if (!(num(extras.densidadeCBUQ, 0) > 0)) avRev = ["quantidade em toneladas PENDENTE: densidade do CBUQ não informada (informe no pavimento)"];
    }
    add("revestimento", "revestimento:" + slug(tipoRev), { tipo: tipoRev }, "Via: revestimento da pista — " + tipoRev + " (área)", "m2", num(t.revestimento, 0), avRev);
    /* INF-9: toneladas = Σ (volume do revestimento de cada via × a densidade INFORMADA do pavimento DESSA via); via sem densidade não entra (aviso acima) */
    if (cb) {
      if (rev && cb.t > 1e-9) { var dd = Object.keys(cb.densidades).map(Number).sort(); add("pav_cbuq", "pav_cbuq_t:" + slug(cb.material || rev.material), { tipo: cb.material || rev.material, densidade_t_m3: dd.length === 1 ? dd[0] : dd, volume_m3: r4(cb.volComDens) }, "Via: " + (cb.material || rev.material) + " em toneladas (volume × densidade " + dd.map(function (x) { return fmt(x, 2); }).join(" / ") + " t/m³)", "t", cb.t, cb.volSemDens > 1e-9 ? ["parte do revestimento (" + fmt(cb.volSemDens, 2) + " m³) está em via SEM densidade informada e NÃO entra nesta quantidade"] : []); }
    }
    else if (rev && num(extras.densidadeCBUQ, 0) > 0 && BETUMINOSO.test(String(rev.material))) add("pav_cbuq", "pav_cbuq_t:" + slug(rev.material), { tipo: rev.material, densidade_t_m3: num(extras.densidadeCBUQ, 0), volume_m3: r4(num(rev.volume, 0)) }, "Via: " + rev.material + " em toneladas (volume × densidade " + fmt(num(extras.densidadeCBUQ, 0), 3) + " t/m³)", "t", num(rev.volume, 0) * num(extras.densidadeCBUQ, 0), ["conferir a densidade e a perda de usinagem/aplicação com o projeto da mistura"]);
    add("meio_fio", "meio_fio", {}, "Via: meio-fio (comprimento)", "m", num(t.meioFioM, 0), ["inclui os dois lados; os rebaixos e a esquina entram pela família"]);
    add("sarjeta", "sarjeta", {}, "Via: sarjeta (comprimento)", "m", num(t.sarjetaM, 0));
    add("calcada", "calcada", {}, "Via: calçada (área)", "m2", num(t.calcada, 0));
    add("piso_tatil", "piso_tatil", {}, "Via: piso tátil (área)", "m2", num(extras.pisoTatilM2, 0), ["faixas de alerta e direcional das rampas (NBR 16537)"]);
    var bl = {}; arr(extras.bocasLobo).forEach(function (b) { var k = fmt(num(b.profundidade_m, 1), 2); bl[k] = (bl[k] || 0) + num(b.quantidade, 1); });
    Object.keys(bl).sort().forEach(function (k) { add("boca_lobo", "boca_lobo:" + k.replace(",", "_"), { profundidade_m: Number(k.replace(",", ".")) }, "Via: boca de lobo, profundidade " + k + " m", "un", bl[k]); });
    var pv = {}; arr(extras.pvs).forEach(function (b) { var k = fmt(num(b.altura_m, 1.3), 2); pv[k] = (pv[k] || 0) + num(b.quantidade, 1); });
    Object.keys(pv).sort().forEach(function (k) { add("pv", "pv:" + k.replace(",", "_"), { altura_m: Number(k.replace(",", ".")) }, "Via: poço de visita, altura " + k + " m", "un", pv[k]); });
    add("corte", "corredor_corte", {}, "Via: corte do corredor (plataforma e talude)", "m3", num(res && res.volCorte, 0));
    add("aterro", "corredor_aterro", {}, "Via: aterro do corredor (plataforma e talude)", "m3", num(res && res.volAterro, 0));
    add("areaTalude", "corredor_talude", {}, "Via: proteção do talude do corredor (área)", "m2", num(t.taludeArea, 0));
    return out;
  }
  /* candidatos(lista, medida): lista [{codigo, descricao, unidade, grupo}] → os que a regra separa. Só filtra, na ordem do código. */
  function candidatos(lista, medida) {
    var R = REGRAS[medida]; if (!R) return [];
    return arr(lista).filter(function (c) { return c && String(c.unidade || "").toUpperCase().replace("³", "3").replace("²", "2") === R.unidade && R.re.test(String(c.descricao || "").toUpperCase()); })
      .map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: String(c.unidade || ""), grupo: String(c.grupo || "") }; })
      .sort(function (a, b) { return Number(a.codigo) - Number(b.codigo); });
  }
  /* anexa os candidatos às linhas; a linha continua PENDENTE (inclusive com um só candidato) */
  function comCandidatos(ls, base) { return ls.map(function (l) { var c = candidatos(base, l.medida); var o = {}; Object.keys(l).forEach(function (k) { o[k] = l[k]; }); o.candidatos = c; o.status = "pendente"; o.codigo = ""; if (!c.length) o.avisos = o.avisos.concat(["sem candidato na base carregada"]); return o; }); }
  var InfViaOrc = { VERSAO: 1, BETUMINOSO: BETUMINOSO, REGRAS: REGRAS, linhas: linhas, candidatos: candidatos, comCandidatos: comCandidatos };
  global.InfViaOrc = InfViaOrc;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaOrc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
