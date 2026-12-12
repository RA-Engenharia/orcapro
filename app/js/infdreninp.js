/* =====================================================================
 * infdreninp.js - EXPORTACAO DA GALERIA PARA O EPA SWMM 5.x (.inp)  (INF-6, NativBIM Infra).   Motor PURO, ES5, sem DOM, Node-testavel.   global InfDrenInp
 * Escreve o texto do arquivo de entrada do SWMM a partir do resultado de InfDrenGaleria.calcular: um JUNCTION por PV (cota de fundo = a menor entre o fundo de saida e os fundos de chegada),
 * um OUTFALL livre por exutorio, um CONDUIT por trecho (CIRCULAR ou RECT_CLOSED, Manning n do trecho, offsets de fundo em relacao ao PV) e a vazao de projeto de cada trecho como
 * vazao CONSTANTE (baseline) nos PVs: inflow do PV = Q do trecho de saida - soma dos Q dos trechos que chegam (a rede em regime permanente devolve, no SWMM, o mesmo Q de cada trecho).
 * ⚠ Onde o Q de saida for MENOR que a soma das chegadas (o tc maior do trecho de jusante baixa i), o inflow negativo seria truncado em zero: o arquivo avisa e o Q do SWMM nesse trecho
 *   passa a ser a soma das chegadas (maior que o do projeto). Nada e inventado: sem calculo, nao exporta.
 * FLOW_ROUTING KINWAVE com vazao constante (a lamina de cada trecho e a normal de Manning, o que o teste de paridade compara com o motor); o arquivo roda no SWMM 5.2 sem hietograma.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function f(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c); }
  function nome(id) { return String(id).replace(/[\s;]/g, "_"); }
  function exportar(res, op) {
    op = op || {}; var av = [];
    if (!res || !res.ok || !arr(res.listaTrechos).length) return { ok: false, motivo: "Sem calculo da galeria: calcule antes de exportar para o SWMM.", avisos: av };
    var tr = res.listaTrechos, nos = res.listaNos, elev = {}, sai = {}, ent = {};
    nos.forEach(function (n) { ent[n.id] = []; });
    tr.forEach(function (t) { sai[t.de] = t; ent[t.para].push(t); });
    nos.forEach(function (n) {
      var c = [], t = sai[n.id]; if (t) c.push(t.cotaFundoMont); ent[n.id].forEach(function (e) { c.push(e.cotaFundoJus); });
      if (!c.length) c.push(n.cotaFundoSaida); elev[n.id] = Math.min.apply(null, c);
    });
    var L = [];
    L.push("[TITLE]", ";;Galeria de aguas pluviais exportada pelo NativBIM Infra (INF-6): " + nome(op.nome || "galeria"), ";;Vazao de projeto de cada trecho aplicada como vazao constante; escoamento permanente por onda cinematica.", "");
    L.push("[OPTIONS]", "FLOW_UNITS             CMS", "INFILTRATION           HORTON", "FLOW_ROUTING           KINWAVE", "LINK_OFFSETS           DEPTH", "START_DATE             01/01/2026", "START_TIME             00:00:00", "REPORT_START_DATE      01/01/2026", "REPORT_START_TIME      00:00:00",
      "END_DATE               01/01/2026", "END_TIME               06:00:00", "SWEEP_START            01/01", "SWEEP_END              12/31", "DRY_DAYS               0", "REPORT_STEP            00:15:00", "WET_STEP               00:05:00", "DRY_STEP               01:00:00", "ROUTING_STEP           0:00:30", "ALLOW_PONDING          NO", "MIN_SLOPE              0", "");
    L.push("[JUNCTIONS]", ";;Name           Elevation  MaxDepth   InitDepth  SurDepth   Aponded");
    nos.forEach(function (n) { if (n.tipo === "exutorio") return; var prof = Math.max(0.01, n.cota - elev[n.id]); L.push(nome(n.id) + "  " + f(elev[n.id], 4) + "  " + f(prof, 4) + "  0  0  0"); });
    L.push("", "[OUTFALLS]", ";;Name           Elevation  Type       Stage Data       Gated");
    nos.forEach(function (n) { if (n.tipo === "exutorio") L.push(nome(n.id) + "  " + f(elev[n.id], 4) + "  FREE  " + "  NO"); });
    L.push("", "[CONDUITS]", ";;Name           From Node  To Node    Length     Roughness  InOffset   OutOffset  InitFlow   MaxFlow");
    tr.forEach(function (t) { L.push(nome(t.id) + "  " + nome(t.de) + "  " + nome(t.para) + "  " + f(t.comp, 3) + "  " + f(t.n, 4) + "  " + f(t.cotaFundoMont - elev[t.de], 4) + "  " + f(t.cotaFundoJus - elev[t.para], 4) + "  0  0"); });
    L.push("", "[XSECTIONS]", ";;Link           Shape        Geom1      Geom2      Geom3      Geom4      Barrels");
    tr.forEach(function (t) { if (t.forma === "retangular") L.push(nome(t.id) + "  RECT_CLOSED  " + f(t.diam / 1000, 4) + "  " + f(t.B, 4) + "  0  0  1"); else L.push(nome(t.id) + "  CIRCULAR  " + f(t.diam / 1000, 4) + "  0  0  0  1"); });
    L.push("", "[INFLOWS]", ";;Node           Constituent  Time Series  Type  Mfactor  Sfactor  Baseline  Pattern");
    var n0 = 0;
    nos.forEach(function (n) {
      if (n.tipo === "exutorio") return; var t = sai[n.id]; if (!t) return;
      var q = t.qIni != null ? t.qIni : t.qFim; ent[n.id].forEach(function (e) { q -= e.qFim; });
      if (q < -1e-9) { av.push("PV " + n.id + ": a vazao de projeto do trecho " + t.id + " (" + f(t.qIni != null ? t.qIni : t.qFim, 4) + " m3/s) e menor que a soma das chegadas: inflow truncado em zero, o SWMM leva a soma das chegadas."); q = 0; }
      if (q > 0) { L.push(nome(n.id) + "  FLOW  \"\"  FLOW  1.0  1.0  " + f(q, 6)); n0++; }
    });
    L.push("", "[REPORT]", "INPUT      NO", "CONTROLS   NO", "SUBCATCHMENTS NONE", "NODES ALL", "LINKS ALL", "", "[COORDINATES]", ";;Node           X-Coord            Y-Coord");
    nos.forEach(function (n) { L.push(nome(n.id) + "  " + f(n.x, 3) + "  " + f(n.z, 3)); });
    L.push("");   /* o SWMM nao tem secao [END]: com ela o arquivo e recusado (ERROR 205) */
    return { ok: true, inp: L.join("\r\n"), avisos: av, resumo: { nos: nos.length, trechos: tr.length, inflows: n0 } };
  }
  var API = { VERSAO: 1, exportar: exportar };
  global.InfDrenInp = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
